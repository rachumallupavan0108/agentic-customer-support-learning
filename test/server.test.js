const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {createServer,triage,retrieve,seedTickets}=require("../server");

async function withServer(run){
  const server=createServer();
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const address=server.address();
  try{return await run("http://127.0.0.1:"+address.port);}
  finally{
    await new Promise(resolve=>server.close(resolve));
    fs.writeFileSync(path.join(__dirname,"../data/tickets.json"),JSON.stringify(seedTickets,null,2));
  }
}
async function request(base,method,path,body,token){
  const headers={"Content-Type":"application/json"};
  if(token)headers.Authorization="Bearer "+token;
  const response=await fetch(base+path,{method,headers,body:body?JSON.stringify(body):undefined});
  return {status:response.status,data:await response.json()};
}

test("triage identifies outage, integration, and general cases",()=>{
  assert.equal(triage("Production invoice page blank for all users").priority,"P1");
  assert.equal(triage("Webhook delivery is retried twice").category,"Integrations");
  assert.equal(triage("Question about account settings").category,"Account access");
});

test("retrieval returns a relevant knowledge article",()=>{
  const articles=retrieve("password reset email never arrives");
  assert.ok(articles.length>0);
  assert.equal(articles[0].id,"KB-AUTH-01");
});

test("authentication, ticket API, and role enforcement work end to end",async()=>{
  await withServer(async base=>{
    const health=await request(base,"GET","/api/health");
    assert.equal(health.status,200);
    assert.equal(health.data.status,"healthy");

    const denied=await request(base,"GET","/api/tickets");
    assert.equal(denied.status,401);

    const login=await request(base,"POST","/api/auth/login",{username:"agent",password:"agent123"});
    assert.equal(login.status,200);
    const token=login.data.token;

    const created=await request(base,"POST","/api/tickets",{customer:"Test User",subject:"Production webhook outage",summary:"All users see webhook delivery failures",channel:"API",plan:"Enterprise"},token);
    assert.equal(created.status,201);
    assert.equal(created.data.ticket.priority,"P1");

    const run=await request(base,"POST","/api/tickets/"+created.data.ticket.id+"/run-agents",{},token);
    assert.equal(run.status,200);
    assert.ok(run.data.ticket.citations.length>0);

    const approval=await request(base,"PATCH","/api/tickets/"+created.data.ticket.id,{approved:true,resolution:"Escalate to Incident Response.",status:"Resolved"},token);
    assert.equal(approval.status,403);

    const reviewer=await request(base,"POST","/api/auth/login",{username:"reviewer",password:"reviewer123"});
    const approved=await request(base,"PATCH","/api/tickets/"+created.data.ticket.id,{approved:true,resolution:"Escalate to Incident Response."},reviewer.data.token);
    assert.equal(approved.status,200);
    assert.equal(approved.data.ticket.status,"Resolved");
  });
});
