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

## Run

1. Install Node.js 18 or newer.
2. Run `npm start`.
3. Open <http://127.0.0.1:3000>.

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
