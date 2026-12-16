"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(ROOT, "data");
const TICKET_FILE = path.join(DATA_DIR, "tickets.json");
const EVAL_FILE = path.join(DATA_DIR, "evaluations.json");

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive:true });

const seedTickets = [
  { id:"TKT-1048", customer:"Maya Chen", subject:"Production billing page is not loading", summary:"The invoice page returns a blank screen for all users in the finance team.", channel:"Email", plan:"Enterprise", impact:"All users", urgency:"High", status:"New", assignee:"Unassigned", created:"2026-12-15T09:12:00Z", category:"Billing", priority:"P1", owner:"Incident Response", sla:"1 hour", resolution:"", citations:[], audit:[{at:"2026-12-15T09:12:00Z", action:"Ticket created"}] },
  { id:"TKT-1047", customer:"Noah Williams", subject:"Webhook retries after successful delivery", summary:"The order event webhook appears twice even after the destination returned 200.", channel:"API", plan:"Pro", impact:"Multiple users", urgency:"Medium", status:"In progress", assignee:"Priya S.", created:"2026-12-15T08:46:00Z", category:"Integrations", priority:"P2", owner:"Platform", sla:"4 hours", resolution:"Verify webhook deduplication and delivery logs before retrying the event.", citations:["KB-API-01"], audit:[{at:"2026-12-15T08:46:00Z", action:"Ticket created"},{at:"2026-12-15T09:05:00Z", action:"Assigned to Priya S."}] },
  { id:"TKT-1046", customer:"Elena Garcia", subject:"Password reset email never arrives", summary:"Reset email is missing after several requests; the account email is confirmed.", channel:"Chat", plan:"Standard", impact:"One user", urgency:"Medium", status:"Waiting", assignee:"Jordan K.", created:"2026-12-15T07:31:00Z", category:"Account access", priority:"P3", owner:"Identity", sla:"8 hours", resolution:"Check the account's email delivery status and confirm sender allowlisting.", citations:["KB-AUTH-01"], audit:[{at:"2026-12-15T07:31:00Z", action:"Ticket created"},{at:"2026-12-15T07:44:00Z", action:"Assigned to Jordan K."}] },
  { id:"TKT-1045", customer:"Oliver Jones", subject:"CSV export is missing archived records", summary:"A quarterly export excludes records marked archived in the previous year.", channel:"Web", plan:"Pro", impact:"Multiple users", urgency:"Low", status:"New", assignee:"Unassigned", created:"2026-12-14T16:20:00Z", category:"Data", priority:"P3", owner:"Core Product", sla:"1 business day", resolution:"", citations:[], audit:[{at:"2026-12-14T16:20:00Z", action:"Ticket created"}] },
  { id:"TKT-1044", customer:"Aisha Patel", subject:"Unable to invite new team members", summary:"The invitation endpoint rejects valid work email addresses with a validation error.", channel:"Email", plan:"Standard", impact:"One user", urgency:"Low", status:"Resolved", assignee:"Sam R.", created:"2026-12-14T14:08:00Z", category:"Account access", priority:"P3", owner:"Identity", sla:"1 business day", resolution:"The member limit was reached. Remove an inactive seat or add a seat, then retry the invitation.", citations:["KB-AUTH-02"], approved:true, audit:[{at:"2026-12-14T14:08:00Z", action:"Ticket created"},{at:"2026-12-14T14:32:00Z", action:"Resolution approved"}] }
];

function readJsonFile(file, fallback) {
  try { return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,"utf8")) : fallback; }
  catch { return fallback; }
}
function writeJsonFile(file, value) {
  fs.writeFileSync(file,JSON.stringify(value,null,2));
}

let tickets=readJsonFile(TICKET_FILE,seedTickets);
let evaluationRuns=readJsonFile(EVAL_FILE,[]);

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff" });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  const chunks=[]; let size=0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 16*1024) { const error=new Error("Request is too large."); error.statusCode=413; throw error; }
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { const error=new Error("Request body must be valid JSON."); error.statusCode=400; throw error; }
}

const knowledgeBase=[
  {id:"KB-AUTH-01",title:"Password reset email troubleshooting",category:"Account access",keywords:"password reset email login account allowlist",body:"Confirm the account email, inspect delivery or allowlist status, verify sender domain, and ask the customer to check spam filters. Never request passwords or reset codes."},
  {id:"KB-AUTH-02",title:"Member invitations and seat limits",category:"Account access",keywords:"invite team member seat limit invitation email",body:"For a rejected invitation, inspect available seats and inactive members. Explain seat options, remove an inactive seat only with administrator approval, and retry once capacity is available."},
  {id:"KB-API-01",title:"Webhook duplicate delivery diagnosis",category:"Integrations",keywords:"webhook retry duplicate delivery api event 200",body:"Check delivery logs and request IDs. Verify idempotency keys and duplicate suppression. Retry only from the dead-letter or replay tool after confirming the destination received the event."},
  {id:"KB-BILL-01",title:"Billing invoice page outage",category:"Billing",keywords:"billing invoice payment charge refund blank page outage",body:"Check billing service health, browser and API errors, impacted plans, and recent releases. Escalate P1 outages to Incident Response and preserve request IDs and timestamps."},
  {id:"KB-DATA-01",title:"CSV exports and archived records",category:"Data",keywords:"csv export archived records data download",body:"Confirm export filters and archive retention settings. Explain whether archived records are excluded by the selected scope, then generate a scoped export for review."}
];

const users={
  agent:{password:"agent123",role:"agent"},
  reviewer:{password:"reviewer123",role:"reviewer"},
  admin:{password:"admin123",role:"admin"}
};
const sessions=new Map();
const metrics={requests:0,triageRuns:0,approvals:0,errors:0};

function persistTickets(){ writeJsonFile(TICKET_FILE,tickets); }
function triage(text){
  const value=text.toLowerCase();
  let category="General",owner="Customer Success",priority="P3",sla="1 business day";
  if (/bill|invoice|payment|charge|refund/.test(value)){category="Billing";owner="Billing Operations";priority="P2";sla="4 hours";}
  if (/password|login|sign in|account|invite|email/.test(value)){category="Account access";owner="Identity";priority="P2";sla="4 hours";}
  if (/api|webhook|integration|sync/.test(value)){category="Integrations";owner="Platform";priority="P2";sla="4 hours";}
  if (/crash|down|outage|blank|all users|cannot access/.test(value)){priority="P1";sla="1 hour";owner="Incident Response";}
  return {category,priority,owner,sla};
}
function tokenize(text){return text.toLowerCase().replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);}
function retrieve(query,limit=3){
  const terms=new Set(tokenize(query));
  return knowledgeBase.map(article=>{
    const words=new Set(tokenize(`${article.title} ${article.keywords} ${article.body}`));
    let score=0; terms.forEach(term=>{if(words.has(term))score++;});
    return {...article,score};
  }).filter(article=>article.score>0).sort((a,b)=>b.score-a.score).slice(0,limit);
}
function requireAuth(request){
  const authorization=request.headers.authorization||"";
  const token=authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  return sessions.get(token)||null;
}
function requireRole(session,roles,response){
  if(!session){sendJson(response,401,{error:"Authentication required."});return false;}
  if(!roles.includes(session.role)){sendJson(response,403,{error:"You do not have permission for this action."});return false;}
  return true;
}
function logEvent(requestId,event,details={}){
  console.log(JSON.stringify({timestamp:new Date().toISOString(),requestId,event,...details}));
}
function runAgents(ticket){
  const start=process.hrtime.bigint();
  const triageResult=triage(`${ticket.subject} ${ticket.summary}`);
  const retrieved=retrieve(`${ticket.subject} ${ticket.summary} ${triageResult.category}`);
  const grounding=retrieved[0];
  let resolution="";
  if(grounding) resolution=`Review this ticket using ${grounding.title}. ${grounding.body}`;
  const sensitive=/password|reset code|credit card|bank|ssn|secret/i.test(ticket.summary);
  const policy={approvedDraft:!sensitive,reason:sensitive?"Sensitive information detected; require specialist review":"Draft can proceed to human review"};
  ticket.category=triageResult.category;ticket.priority=triageResult.priority;ticket.owner=triageResult.owner;ticket.sla=triageResult.sla;
  ticket.resolution=resolution;ticket.citations=retrieved.map(article=>article.id);
  ticket.agentRun={status:"completed",policy,usedArticles:retrieved.map(article=>({id:article.id,title:article.title,score:article.score})),durationMs:Number(process.hrtime.bigint()-start)/1e6};
  ticket.audit.push({at:new Date().toISOString(),action:`Agent workflow completed: ${triageResult.priority}, ${triageResult.category}`});
  metrics.triageRuns++;
  persistTickets();
  return ticket;
}

function createServer(){
  return http.createServer(async(request,response)=>{
    const requestId=request.headers["x-request-id"]||crypto.randomUUID();
    response.setHeader("X-Request-ID",requestId);
    metrics.requests++;
    const started=process.hrtime.bigint();
    const url=new URL(request.url,`http://${request.headers.host||"localhost"}`);
    try{
      if(request.method==="GET"&&(url.pathname==="/"||url.pathname==="/index.html")){
        response.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'"});
        response.end(fs.readFileSync(path.join(ROOT,"index.html")));return;
      }
      if(request.method==="GET"&&url.pathname=== "/api/health"){
        sendJson(response,200,{status:"healthy",service:"customer-support-agent",timestamp:new Date().toISOString(),tickets:tickets.length,uptimeSeconds:Math.round(process.uptime())});return;
      }
      if(request.method==="GET"&&url.pathname=== "/api/metrics"){
        if(!requireRole(requireAuth(request),["admin","reviewer"],response))return;
        sendJson(response,200,{...metrics,uptimeSeconds:Math.round(process.uptime())});return;
      }
      if(request.method==="POST"&&url.pathname=== "/api/auth/login"){
        const body=await readJson(request);
        const account=users[body.username];
        if(!account||account.password!==body.password){sendJson(response,401,{error:"Invalid username or password."});return;}
        const token=crypto.randomBytes(24).toString("hex");
        const session={token,username:String(body.username),role:account.role};
        sessions.set(token,session);
        sendJson(response,200,session);return;
      }
      if(request.method==="POST"&&url.pathname=== "/api/auth/logout"){
        const session=requireAuth(request);if(session)sessions.delete(session.token);
        sendJson(response,200,{loggedOut:true});return;
      }
      if(request.method==="GET"&&url.pathname=== "/api/knowledge"){
        if(!requireAuth(request)){sendJson(response,401,{error:"Authentication required."});return;}
        const query=(url.searchParams.get("q")||"").toLowerCase();
        const articles=query?knowledgeBase.filter(article=>`${article.title} ${article.keywords} ${article.body}`.toLowerCase().includes(query)):knowledgeBase;
        sendJson(response,200,{articles});return;
      }
      if(request.method==="GET"&&url.pathname=== "/api/tickets"){
        if(!requireAuth(request)){sendJson(response,401,{error:"Authentication required."});return;}
        const priority={P1:0,P2:1,P3:2,P4:3};
        sendJson(response,200,{tickets:[...tickets].sort((a,b)=>priority[a.priority]-priority[b.priority]||new Date(b.created)-new Date(a.created))});return;
      }
      if(request.method==="POST"&&url.pathname=== "/api/tickets"){
        const session=requireAuth(request);if(!requireRole(session,["agent","reviewer","admin"],response))return;
        const body=await readJson(request);
        if(!body.customer||!body.subject||!body.summary){sendJson(response,400,{error:"Customer, subject, and summary are required."});return;}
        const result=triage(`${body.subject} ${body.summary}`);
        const ticket={id:`TKT-${1049+tickets.length}`,customer:String(body.customer).slice(0,100),subject:String(body.subject).slice(0,150),summary:String(body.summary).slice(0,1000),channel:String(body.channel||"Web").slice(0,30),plan:String(body.plan||"Standard").slice(0,30),impact:"One user",urgency:result.priority==="P1"?"High":"Medium",status:"New",assignee:"Unassigned",created:new Date().toISOString(),...result,resolution:"",citations:[],audit:[{at:new Date().toISOString(),action:`Ticket created by ${session.username}`}]};
        tickets.unshift(ticket);persistTickets();
        sendJson(response,201,{ticket});return;
      }
      if(request.method==="POST"&&/^\/api\/tickets\/[^/]+\/run-agents$/.test(url.pathname)){
        const session=requireAuth(request);if(!requireRole(session,["agent","reviewer","admin"],response))return;
        const id=url.pathname.split("/")[3];const ticket=tickets.find(item=>item.id===id);
        if(!ticket){sendJson(response,404,{error:"Ticket not found."});return;}
        sendJson(response,200,{ticket:runAgents(ticket)});return;
      }
      if(request.method==="POST"&&url.pathname=== "/api/evaluations/run"){
        const session=requireAuth(request);if(!requireRole(session,["admin","reviewer"],response))return;
        const cases=[
          {name:"P1 billing outage",input:"Production invoice page blank for all users",expectedPriority:"P1"},
          {name:"Webhook duplicate",input:"Webhook is retried twice after 200 response",expectedPriority:"P2"},
          {name:"Password reset",input:"Password reset email never arrives",expectedPriority:"P2"},
          {name:"Export archive",input:"CSV export missing archived records",expectedPriority:"P3"}
        ];
        const results=cases.map(test=>{
          const actual=triage(test.input);const passed=actual.priority===test.expectedPriority;
          return {...test,actualPriority:actual.priority,category:actual.category,passed};
        });
        const result={id:crypto.randomUUID(),at:new Date().toISOString(),passed:results.filter(item=>item.passed).length,failed:results.filter(item=>!item.passed).length,total:results.length,results};
        evaluationRuns.unshift(result);writeJsonFile(EVAL_FILE,evaluationRuns.slice(0,100));
        sendJson(response,200,result);return;
      }
      if(request.method==="GET"&&url.pathname=== "/api/evaluations"){
        const session=requireAuth(request);if(!requireRole(session,["admin","reviewer"],response))return;
        sendJson(response,200,{runs:evaluationRuns});return;
      }
      if(request.method==="PATCH"&&url.pathname.startsWith("/api/tickets/")){
        const session=requireAuth(request);if(!requireRole(session,["agent","reviewer","admin"],response))return;
        const id=url.pathname.split("/").pop();const ticket=tickets.find(item=>item.id===id);
        if(!ticket){sendJson(response,404,{error:"Ticket not found."});return;}
        const body=await readJson(request);
        if(body.assignee!==undefined)ticket.assignee=String(body.assignee).slice(0,100);
        if(body.status)ticket.status=["New","In progress","Waiting","Resolved","Closed"].includes(body.status)?body.status:ticket.status;
        if(body.resolution!==undefined)ticket.resolution=String(body.resolution).slice(0,2000);
        if(body.approved===true){
          if(!requireRole(session,["reviewer","admin"],response))return;
          if(!ticket.resolution.trim()){sendJson(response,400,{error:"Add a resolution before approval."});return;}
          ticket.approved=true;ticket.status="Resolved";
          ticket.audit.push({at:new Date().toISOString(),action:`Resolution approved by ${session.username}`});
          metrics.approvals++;
        }else{
          ticket.audit.push({at:new Date().toISOString(),action:`Updated by ${session.username}: ${body.status||"ticket fields"}`});
        }
        persistTickets();sendJson(response,200,{ticket});return;
      }
      sendJson(response,404,{error:"Not found."});
    }catch(error){
      metrics.errors++;logEvent(requestId,"request_error",{method:request.method,path:url.pathname,message:error.message});
      sendJson(response,error.statusCode||500,{error:error.message||"Internal server error."});
    }finally{
      logEvent(requestId,"request_complete",{method:request.method,path:url.pathname,status:response.statusCode||200,durationMs:Number(process.hrtime.bigint()-started)/1e6});
    }
  });
}

if(require.main===module){
  const server=createServer();
  server.listen(PORT,"127.0.0.1",()=>{
    console.log(JSON.stringify({event:"server_started",url:`http://127.0.0.1:${PORT}`}));
  });
}

module.exports={createServer,triage,retrieve,runAgents,seedTickets};
