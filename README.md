# Agentic Customer Support Operations

A portfolio-grade learning project for designing, evaluating, securing, and operating an Agentic AI support workflow. It runs locally with Node.js and no external API key.

## Learning outcomes

- Understand AI task decomposition and a deterministic agent pipeline.
- Build a RAG-style knowledge retrieval layer.
- Separate triage, retrieval, drafting, and policy stages.
- Implement human approval and role-based authorization.
- Persist operational state and audit actions.
- Expose health, metrics, evaluation, and request tracing.
- Test an AI application through the HTTP boundary.

## Architecture

- **Triage agent:** infers category, priority, owner, and SLA.
- **Retrieval agent:** uses local lexical ranking over a knowledge base.
- **Resolution agent:** creates a citation-grounded draft.
- **Policy agent:** identifies sensitive requests and requires specialist review.
- **Human reviewer:** edits and approves resolutions.
- **REST API:** exposes workflows and operational controls.
- **Durable data:** stores tickets and evaluation runs in `data/*.json`.

This intentionally local implementation is a foundation for replacing retrieval with embeddings and replacing the rules with an LLM provider.

## Student setup: prerequisites and clone

Complete this setup before opening the app or starting Prompt 0.

### Required

- A laptop running Windows, macOS, or Linux.
- Git.
- Node.js 18 or newer (npm is included with Node.js).
- A modern browser.
- Access to GitHub and an AI coding assistant approved by the instructor.
- Internet access to clone the repository.

VS Code is recommended. Docker, a cloud account, a model-provider API key, and cloud CLI tools are **not required** for the initial local milestones. Obtain those only when the relevant prompt requires them and the instructor has approved the account and budget.

### Get your own working copy

For code submissions, fork this repository in GitHub or use the individual repository created by GitHub Classroom. Clone your own copy—not the instructor's upstream repository—so you can push branches and open pull requests.

```powershell
git clone https://github.com/rachumallupavan0108/agentic-customer-support-learning.git
cd agentic-customer-support-learning
```

If GitHub Classroom gave you a different URL, use that URL instead. On macOS/Linux, run the same commands in Terminal. If you only want to explore the project without submitting changes, you can clone the public repository directly.

### Branch and approval policy

The `main` branch is protected. Students must make changes on a separate branch and open a pull request; do not commit or push directly to `main`. Request review from the repository owner, [@rachumallupavan0108](https://github.com/rachumallupavan0108), and wait for approval before merging. Only the repository owner should merge student pull requests.

```powershell
git switch -c student-username/milestone-0
# Make and test your changes, then:
git add .
git commit -m "Describe your change"
git push -u origin student-username/milestone-0
```

Open a pull request from your branch to `main` and leave it unmerged until the owner approves. If you are working from a fork, push to your fork and create the pull request from that fork. The owner will review, approve, and merge it.

Check the tools are installed:

```powershell
git --version
node --version
npm --version
```

Node must report version 18 or newer. This project has no third-party npm dependencies, so `npm install` is not needed for the starter version.

### Verify and open the local app

Run these commands from the cloned project directory:

```powershell
npm test
npm start
```

Keep the terminal running. When the server reports `server_started` and the local URL, open <http://127.0.0.1:3000> in a browser **on that same laptop**. Verify the API is responding at <http://127.0.0.1:3000/api/health>.

`127.0.0.1` means “this computer”; it is not a shared website. Opening that address from Teams, a phone, or another student's laptop will not access your running app. GitHub hosts the source code, not this application.

If port 3000 is already in use, start on port 3001:

```powershell
$env:PORT=3001
npm start
```

Then open <http://127.0.0.1:3001>. In macOS/Linux Terminal, use `PORT=3001 npm start`.

### Start learning safely

1. Run the existing tests and app before making changes; record any errors.
2. Create a branch in your fork for each milestone; never commit directly to `main`:

   ```powershell
   git switch -c student-username/milestone-0
   ```

3. Use one prompt at a time from [STUDENT_BUILD_PROMPTS.md](./STUDENT_BUILD_PROMPTS.md). Review every change, run the relevant checks, and open a pull request. The repository owner must approve it; students must not merge their own pull requests.
4. Use synthetic data only. Do not put credentials, real customer information, or private company content in prompts, commits, issues, or chat.
5. Do not configure a model-provider key until the model integration milestone. Do not create cloud resources until the cloud milestone, cost review, and instructor approval.

### Troubleshooting

- **Browser says it cannot connect:** confirm `npm start` is still running in the terminal and that the browser is on the same laptop.
- **`node` or `npm` is not recognized:** install Node.js 18+ and reopen the terminal.
- **Port already in use:** set `PORT=3001` as shown above and use port 3001 in the browser.
- **Tests fail:** copy the complete terminal output into a GitHub issue after removing usernames, paths, tokens, or other private information.

## Run (quick reference)

From the cloned repository:

```powershell
npm test
npm start
```

Then open <http://127.0.0.1:3000> on the same laptop.

## Demo accounts

> **Local learning only:** these demo passwords are hard-coded and public. The server binds to localhost by default; do not deploy this demo configuration to a public service or use real customer data.

| Role | Username | Password | Permissions |
|---|---|---|---|
| Agent | `agent` | `agent123` | Create tickets, run agents, edit drafts |
| Reviewer | `reviewer` | `reviewer123` | All agent actions plus human approval and evaluations |
| Administrator | `admin` | `admin123` | All operations plus metrics |

## Workflow

1. Sign in and create or select a synthetic ticket.
2. Run the agent workflow.
3. Inspect retrieved knowledge and policy status.
4. Edit the resolution draft.
5. A reviewer or administrator approves the resolution.
6. Review the persistent audit trail.

## API

- `GET /api/health` — service health.
- `POST /api/auth/login` — create a demo session.
- `GET /api/tickets` — list tickets.
- `POST /api/tickets` — create and triage a ticket.
- `POST /api/tickets/:id/run-agents` — execute the agent workflow.
- `PATCH /api/tickets/:id` — update assignment, status, or resolution.
- `GET /api/knowledge?q=...` — search local knowledge articles.
- `POST /api/evaluations/run` — run synthetic regression cases.
- `GET /api/evaluations` — read evaluation history.
- `GET /api/metrics` — inspect operational counters.

Send `Authorization: Bearer <token>` for protected requests.

## Test

Run `npm test` or `npm run check`.

The tests cover triage decisions, retrieval relevance, authentication, role enforcement, agent execution, and human approval.

## Production migration guide

Before real use, replace or extend:

- Demo credentials with an identity provider and passwordless or OIDC login.
- Lexical retrieval with embeddings, vector search, reranking, and source citations.
- Rule-based triage with a versioned model and structured output schemas.
- JSON persistence with PostgreSQL and migrations.
- In-memory sessions with signed short-lived tokens or server-side sessions.
- Console logs with OpenTelemetry, centralized logging, metrics, and alerts.
- Local HTTP hosting with HTTPS, Docker, CI/CD, secrets management, and a managed platform.
- Synthetic evaluation cases with versioned golden datasets and human-reviewed quality metrics.

## Safety

The project uses fictional data and a local knowledge base. It does not call external services or make real customer-support changes. Sensitive-data protection is a demonstration policy only and must be hardened before production use.
