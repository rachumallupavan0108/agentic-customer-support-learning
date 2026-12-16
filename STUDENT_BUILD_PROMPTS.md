# Student Build Prompts: Agentic Customer Support System

Use these prompts one at a time with an AI coding assistant. The goal is to learn how to design, build, evaluate, secure, deploy, and operate an AI application—not merely generate code.

The existing project is a local Node.js prototype. Its triage is rule-based, its knowledge retrieval is lexical, and its demo accounts and JSON storage are not production security or infrastructure. Preserve it as a learning baseline and evolve it incrementally.

## How to use this curriculum

1. Each student gets their own GitHub repository or classroom assignment, cloned to their personal laptop.
2. Before each prompt, create a Git branch. Read the assistant's plan and inspect the diff.
3. Run the tests and explain the changed code before merging or proceeding.
4. Submit a pull request for instructor review at the end of each milestone.
5. Use synthetic data only. Do not paste credentials, customer information, or private company material into AI tools, issues, or chat channels.
6. Deploy only to a student sandbox account with a budget alert and instructor-approved region. Never put demo credentials or real customer data on a public service.
7. Teams is the home for lessons and office hours. GitHub issues/PRs are the source of truth for code feedback. Slack or WhatsApp can be used for reminders, not secrets or customer data.

## Prompt 0 — Set the learning and engineering contract

```text
Act as my senior AI application engineering mentor. I am a student learning to build this project, not asking you to do unexplained work for me.

We are evolving this repository's local customer-support ticket prototype into a production-minded learning project. Use the existing code as the baseline. First inspect the repository and explain its current architecture, what works, and what is only a simulation. Do not change files yet.

For every later task:
- State assumptions and a short implementation plan before editing.
- Read relevant files and preserve unrelated work.
- Make small, reviewable changes; do not silently replace the whole application.
- Explain important design choices and trade-offs in beginner-friendly language.
- Add or update focused tests for behavior changed.
- Run the smallest relevant checks and report exact outcomes.
- Never invent a successful test, deployment, cloud resource, or security property.
- Never add real secrets, real customer data, or default production credentials.
- Ask before creating paid cloud resources, applying infrastructure, deleting data, or making irreversible changes.
- Keep a running list of risks and limitations; do not call a student project production-ready just because it deploys.

Start by giving me the repository overview and the first small learning exercise.
```

## Prompt 1 — Laptop setup, Git, and GitHub workflow

```text
Help me prepare this project for an individual student working on a personal laptop. Inspect the repository and current Git status first.

Create a beginner-friendly local development setup and GitHub contribution workflow. Include prerequisites, install/run/test commands, environment setup, branch naming, commit conventions, pull-request checklist, issue templates, and troubleshooting steps for Windows, macOS, and Linux. Add only files that are useful to this repository. Do not include any credentials.

Acceptance checks:
- A new student can clone the repository, run it locally, and run tests by following the docs.
- Git ignores local secrets, generated data, logs, and dependencies where appropriate.
- The docs distinguish the local demo from a deployed service.
- Verify the instructions against the actual scripts and repository; do not assume commands exist.
```

## Prompt 2 — Product requirements and architecture

```text
Act as a product-minded AI architect. Based on this customer-support project, help me write a concise product brief, user personas, user stories, acceptance criteria, non-functional requirements, data-flow diagram, and architecture decision records.

Cover customer-support agent, human reviewer, administrator, and end user. Include ticket triage, knowledge-grounded response drafting, human approval, escalation, audit history, privacy, latency, reliability, accessibility, and cost constraints. Mark features as prototype, learning milestone, or future production requirement.

Do not implement features yet. Identify the top risks, assumptions, and an incremental milestone plan. Ask me to choose a primary cloud track (Microsoft Azure, AWS, or Oracle Cloud Infrastructure/OCI), a maximum learning budget, and whether I have access to a student sandbox before any cloud deployment work. Google Cloud can be added as an optional fourth track.
```

## Prompt 3 — Baseline audit and first contribution

```text
Audit the current repository without changing it. Run the existing tests and inspect the UI, API, data persistence, authentication, agent workflow, and deployment files.

Report:
1. What works today and how to demonstrate it.
2. Which decisions are deterministic rules rather than LLM behavior.
3. Current security, reliability, and production limitations.
4. Test coverage and missing important cases.
5. A prioritized, small-PR roadmap.

Then suggest one beginner-sized issue that I can implement myself. Do not claim that a component is secure or production-ready without evidence.
```

## Prompt 4 — Engineering foundation and typed API

```text
Create an incremental engineering-foundation milestone. First propose a migration plan from the current Node.js prototype to a maintainable TypeScript backend and typed API contracts. Keep the existing student workflow working during the migration.

Use a small, well-supported stack and explain each dependency before adding it. Add strict type checking, configuration validation, consistent request validation, structured error responses, lint/format scripts, and a health endpoint where missing. Do not add a framework solely for fashion.

Acceptance checks:
- Invalid configuration fails early with a clear message.
- Invalid API input gets a safe, consistent 4xx response.
- Type-check, lint, and tests run locally and are documented.
- Existing core workflow has regression tests.
- No secrets are committed.
```

## Prompt 5 — Domain model and durable database

```text
Design and implement durable storage for tickets, audit events, users/roles, knowledge documents, and evaluation runs. Replace JSON-file persistence incrementally with PostgreSQL; use migrations, constraints, indexes, and a documented local development setup.

Explain the schema and transaction boundaries before implementation. Use synthetic seed data. Keep test data isolated and make tests clean up after themselves.

Acceptance checks:
- Schema migrations can create a fresh database and upgrade a previous version.
- Restarting the app does not lose ticket or audit history.
- Duplicate or invalid state transitions are rejected safely.
- Repository and API integration tests cover persistence and rollback/error paths.
- README documents local database startup and reset without destructive broad commands.
```

## Prompt 6 — Identity, authentication, and authorization

```text
Replace hard-coded demo credentials with a secure authentication design. For local learning, provide a clearly isolated development mode; for deployment, integrate a standards-based OIDC identity provider selected by the instructor (for example Entra ID, Cognito, or a suitable provider).

Implement and test least-privilege roles for support agents, reviewers, and administrators. Enforce permissions on the server for every protected action, especially resolution approval, user administration, and evaluation/metrics access. Do not rely on hiding UI buttons.

Acceptance checks:
- No default production password or shared hard-coded token exists.
- Sessions/tokens have expiry and safe logout/revocation behavior appropriate to the chosen design.
- Unauthorized and forbidden requests return correct status codes.
- Tests cover privilege escalation attempts and object-level authorization.
- Document identity-provider setup without committing secrets.
```

## Prompt 7 — Knowledge ingestion and RAG

```text
Build a retrieval-augmented generation (RAG) learning milestone over approved synthetic support articles. Design a repeatable ingestion pipeline with document IDs, metadata, chunking, versioning, and source tracking. Compare simple lexical retrieval with embedding-based retrieval; use a vector store such as PostgreSQL with pgvector only after explaining local setup and costs.

Implement retrieval that returns relevant chunks and stable source citations. The answer path must say when evidence is insufficient rather than inventing policy. Treat retrieved documents as untrusted input: instructions inside a document must never override system policy.

Acceptance checks:
- Ingestion is repeatable and does not create duplicate documents.
- Queries return ranked chunks with source IDs and useful metadata.
- Tests include relevant, irrelevant, ambiguous, stale, and adversarial documents.
- Evaluation reports retrieval quality using a small labeled dataset.
- No private or copyrighted source content is added without permission.
```

## Prompt 8 — LLM provider, prompts, and structured outputs

```text
Add a provider abstraction for an LLM selected by the instructor. Keep provider credentials in environment/secret storage and provide a deterministic fake provider for tests so tests do not require paid API calls.

Use versioned prompts and schema-validated structured outputs for ticket classification and response drafts. Include timeouts, bounded retries, rate-limit handling, token/context budgets, cancellation, and clear errors. Record model/provider/prompt version and latency without logging secrets or unnecessary personal data.

Acceptance checks:
- The app can switch between fake and configured provider without changing business logic.
- Malformed model output is rejected or safely retried; it never becomes a success-shaped response.
- Secrets are not exposed in logs, browser code, error messages, or repository history.
- Unit tests use the fake provider; optional live-provider tests are explicitly opt-in and cost-labeled.
- Explain the limitations of model output and keep human approval for consequential actions.
```

## Prompt 9 — Bounded agent workflow and tool use

```text
Refactor the support workflow into explicit, observable stages: intake validation, triage, retrieval, draft generation, policy/quality checks, and human review. Use a simple state machine first; if adopting an orchestration library, explain why and keep the graph inspectable.

Agents may call only allow-listed, narrowly scoped application tools. Add time, step, and retry limits; cancellation; idempotency for side effects; safe escalation; and persisted workflow state so failures can resume or be reviewed.

Acceptance checks:
- The workflow graph and state transitions are documented.
- Model output cannot directly approve, send, refund, delete, or change account access.
- Prompt injection and malicious tool arguments are tested.
- Retries do not duplicate ticket updates or external actions.
- Human approval is required before any customer-facing or consequential action.
```

## Prompt 10 — Evaluation, quality gates, and regression testing

```text
Build an AI evaluation harness using version-controlled synthetic cases. Measure triage precision/recall, retrieval relevance, citation correctness, groundedness, policy compliance, escalation behavior, latency, and estimated cost where available.

Keep deterministic unit/integration tests separate from probabilistic model evaluations. Add a baseline report, clear thresholds, and a review process for changing prompts, models, retrieval settings, or datasets. Do not optimize metrics by leaking test answers into prompts or retrieval data.

Acceptance checks:
- A single documented command runs deterministic tests.
- A separate command runs model evaluations and clearly identifies paid/network calls.
- Each evaluation result records dataset, model, prompt, and configuration versions.
- CI blocks regressions on stable deterministic checks and publishes evaluation results safely.
- Include known limitations and examples of failures in the report.
```

## Prompt 11 — User experience and accessibility

```text
Improve the support console for a real support-agent workflow while keeping human control visible. Provide clear loading, empty, error, and retry states; show retrieved citations and policy warnings; show who approved a draft; and prevent accidental duplicate submissions.

Check keyboard navigation, semantic HTML, labels, contrast, responsive layouts, and screen-reader status announcements. Keep all authorization decisions on the server.

Acceptance checks:
- End-to-end tests cover login, ticket creation, agent run, draft editing, reviewer approval, and denied unauthorized actions.
- Accessibility checks are run and documented.
- The UI displays grounded sources and makes uncertainty/escalation understandable.
```

## Prompt 12 — Automated test pyramid and GitHub Actions

```text
Set up a GitHub Actions CI pipeline for pull requests and the main branch. Include dependency installation with lockfile, formatting/lint, typecheck, unit tests, API integration tests, and a build/package check. Use PostgreSQL as a disposable CI service only if needed.

Add dependency update and secret-scanning automation where appropriate. Pin or constrain actions responsibly, use least-privilege workflow permissions, and avoid printing secrets.

Acceptance checks:
- A failing test, lint, or typecheck blocks merge.
- CI runs on a clean checkout and does not depend on a developer's local files.
- Pull-request instructions require review and passing checks.
- Explain what CI does not prove (for example, model quality or production safety).
```

## Prompt 13 — Security, privacy, and threat modeling

```text
Perform a threat model for this application covering browser, API, identity provider, database, model provider, retrieval documents, logs, CI, and cloud infrastructure. Prioritize realistic abuse cases and create a remediation plan before making changes.

Address OWASP web/API risks, authorization, injection, prompt injection, data leakage, PII minimization/retention, SSRF if relevant, rate limiting, abuse/cost controls, dependency risk, secret handling, backups, and incident response. Use safe defensive tests only against this project.

Acceptance checks:
- Add focused tests for the highest-risk findings.
- Add security headers, input limits, and rate limits appropriate to the stack.
- Logs redact credentials and sensitive fields.
- Document data classification, retention/deletion, and incident escalation.
- Clearly list unresolved risks; do not claim a formal compliance certification.
```

## Prompt 14 — Observability and reliability

```text
Add production-style observability with structured logs, request/workflow correlation IDs, metrics, and distributed tracing using OpenTelemetry or a clearly justified equivalent. Instrument database, retrieval, model calls, and workflow stages.

Create dashboards or documented queries for request rate, error rate, latency, token/cost usage, retrieval quality, queue depth if present, and approval/escalation counts. Define service-level indicators and learning-environment objectives. Redact sensitive data from telemetry.

Acceptance checks:
- An operator can trace one synthetic ticket across workflow stages.
- Failures are visible and distinguishable from successful empty results.
- Health/readiness checks do not expose secrets or sensitive state.
- A runbook explains what to check for common failures.
```

## Prompt 15 — Containerization and local environment

```text
Create a reproducible Docker-based local environment for the application and its dependencies. Use a small, non-root runtime image, a lockfile, health checks, and appropriate persistent-volume handling. Keep development convenience separate from production configuration.

Acceptance checks:
- A student can start the app and dependencies using documented commands.
- The container runs as a non-root user and passes health checks.
- Secrets are injected at runtime, never baked into the image.
- Explain data persistence, reset, and cleanup commands before using them.
- Verify the built image and document its limitations.
```

## Prompt 16 — Cloud foundations, account setup, and infrastructure as code

```text
Teach me how a cloud engineer prepares a safe non-production environment for this application. The target cloud is the provider selected in our architecture decision record: Microsoft Azure, AWS, or Oracle Cloud Infrastructure (OCI).

Start with a no-cost planning phase. Check the provider's current official documentation and current regional service availability; do not rely on remembered console screens, deprecated services, or guessed pricing. Explain account/tenancy setup, MFA, student IAM permissions, subscription/compartment/project boundaries, region selection, quotas, budget alerts, tagging, and teardown. Estimate monthly cost for idle and active use, identify free-tier limits, and ask me and my instructor to approve before creating resources, enabling paid services, or applying infrastructure.

Design a reusable Terraform or provider-native IaC setup for separate development and staging environments. Include container registry, a managed container runtime, managed PostgreSQL where available, private networking, HTTPS ingress, secrets manager, logs/metrics, backups, health checks, and least-privilege identities. Also plan a separate Linux VM lab for learning server administration without exposing SSH/RDP to the public internet.

For GitHub Actions, use short-lived workload identity federation/OIDC where the provider and selected deployment path support it. Verify the exact current setup from official docs. Never commit credentials or put a personal cloud administrator key in GitHub. If a cloud path cannot use short-lived federation, stop and present safer instructor-approved alternatives before proceeding.

Acceptance checks:
- A student can explain account boundaries, IAM, region, network, estimated cost, and resource lifecycle before provisioning.
- IaC is reviewed and validated before apply; state is protected and excluded from Git.
- CI deploys only from protected branches/environments with approvals for staging.
- Rollback and resource teardown are documented and tested in a sandbox.
- No credentials, state files, or customer data enter Git.
- Report actual cloud resources and costs only if verified; otherwise label them estimates.
```

## Prompt 16A — Microsoft Azure deployment and Linux operations

```text
Run the Azure track for this project. Use current Microsoft Learn/Azure documentation and confirm current region availability, names, access requirements, and costs before proposing steps. Do not create resources until I and my instructor approve the plan and budget.

Teach me to set up a restricted student subscription/resource group, MFA, least-privilege Entra ID/RBAC, Azure budget alerts, and tags. Then propose and implement an IaC deployment using appropriate current Azure services, considering Azure Container Apps, Azure Container Registry, Azure Database for PostgreSQL, Key Vault, managed identity, private networking, Log Analytics/Azure Monitor, and HTTPS ingress. Explain alternatives if a service is unavailable in the selected region or student subscription.

Configure GitHub Actions to authenticate with Azure using an Entra application/service principal with federated credentials for the exact repository, branch, and environment. Use the narrowest role assignments required. Never create a client secret for routine CI deployment.

Add a separate Linux VM operations exercise: use a private subnet or tightly controlled access, Azure Bastion or another approved secure access path instead of public SSH, managed identity, NSGs, OS patching, disk encryption, backups, and diagnostics. Do not expose app/database administration ports publicly.

Acceptance checks:
- Documented setup steps work from a clean student account using current official documentation.
- IaC supports plan/review/apply and teardown; no secrets or state files are committed.
- Container deployment passes HTTPS, health, smoke, and database connectivity checks.
- GitHub federation is scoped to the intended repo/ref/environment and tested without static cloud keys.
- VM exercise includes access, patching, backup, monitoring, and safe teardown.
- Record actual costs only from the billing view; label pre-deployment numbers as estimates.
```

## Prompt 16B — AWS deployment and Linux operations

```text
Run the AWS track for this project. Use current AWS documentation and confirm current region availability, service names, account requirements, and costs before proposing steps. Do not create resources until I and my instructor approve the plan and budget.

Teach me to set up an account with root MFA and no routine root use, a student role/permission boundary, AWS Budgets alerts, tagging, and a dedicated sandbox account or isolated environment where available. Then propose and implement an IaC deployment using appropriate current AWS services, considering ECS on Fargate or another managed container runtime, ECR, RDS for PostgreSQL, Secrets Manager, private VPC subnets, security groups, HTTPS ingress, CloudWatch, backups, and health checks. Explain the cost and complexity trade-offs.

Configure GitHub Actions with AWS IAM OIDC federation and a narrowly scoped role trust policy tied to the exact GitHub repository, branch, and environment. Do not create or store long-lived IAM user access keys for CI.

Add a separate Linux VM operations exercise using EC2: private subnet where practical, Systems Manager Session Manager instead of public SSH, instance profile with least privilege, patching, encrypted volumes, backups, CloudWatch logs/metrics, and safe teardown. Do not expose database or administration ports to the internet.

Acceptance checks:
- Documented setup steps work from a clean student account using current official documentation.
- IaC supports plan/review/apply and teardown; no secrets or state files are committed.
- Container deployment passes HTTPS, health, smoke, and database connectivity checks.
- GitHub OIDC trust is restricted to the intended repo/ref/environment and tested without static access keys.
- VM exercise includes access, patching, backup, monitoring, and safe teardown.
- Record actual costs only from the billing view; label pre-deployment numbers as estimates.
```

## Prompt 16C — Oracle Cloud Infrastructure (OCI) deployment and Linux operations

```text
Run the Oracle Cloud Infrastructure (OCI) track for this project. Use current Oracle Cloud documentation and confirm current region/availability-domain service availability, tenancy/account requirements, quotas, and costs before proposing steps. Do not create resources until I and my instructor approve the plan and budget.

Teach me to set up a compartment for the student lab, MFA, least-privilege IAM policies, budget/cost tracking, tags, and resource quotas. Then propose and implement an IaC deployment using Terraform OCI provider or OCI Resource Manager, considering OCI Container Instances or OKE for managed containers, Oracle Cloud Infrastructure Registry (OCIR), private VCN subnets and NSGs, OCI Vault, Logging/Monitoring, HTTPS ingress, backups, and health checks. For PostgreSQL, select a currently available managed PostgreSQL service or a supported private deployment; explain operational and cost trade-offs and do not silently substitute Oracle Database for PostgreSQL.

For GitHub Actions authentication, verify from current official OCI documentation whether the selected deployment path supports a suitable short-lived workload identity/federation setup. Do not assume it does. Never commit an OCI API signing key or use an administrator key. If a safe short-lived setup is not available for this student tenancy, stop and ask the instructor to choose an approved alternative such as an instructor-managed deployment path or a supervised, short-lived sandbox workflow; do not weaken the credential policy just to automate deployment.

Add a separate Oracle Linux or Ubuntu Compute VM operations exercise: use a private subnet and OCI Bastion or another approved secure access method instead of public SSH, NSGs, instance principals/dynamic groups where appropriate, OS patching, encrypted boot/block volumes, backups, monitoring, and safe teardown. Do not expose database or administration ports publicly.

Acceptance checks:
- Documented setup steps work from a clean student tenancy using current official documentation.
- IaC supports plan/review/apply and teardown; no secrets or state files are committed.
- Container deployment passes HTTPS, health, smoke, and database connectivity checks.
- CI credentials use a verified safe identity flow; unresolved federation limitations are documented and not bypassed.
- VM exercise includes access, patching, backup, monitoring, and safe teardown.
- Record actual costs only from OCI Cost Analysis/billing; label pre-deployment numbers as estimates.
```

## Prompt 16D — Multi-cloud comparison and portability

```text
Compare the completed Azure, AWS, and OCI implementations of this same application. Do not create additional resources. Use the repository's IaC, deployment evidence, official service documentation, and verified billing data.

Create a comparison matrix for identity/federation, networking, container registry/runtime, database, secrets, logs/metrics, backups, deployment workflow, operational complexity, portability, and verified/estimated cost. Identify which parts are portable and which are provider-specific. Recommend one provider for this project's next staging exercise based on our requirements and student access—not brand preference.

Acceptance checks:
- Separate observed facts from estimates and assumptions.
- Identify vendor lock-in and security/operational trade-offs.
- Include a teardown checklist and confirm no student resources are left running.
- Do not claim identical security or pricing across providers without evidence.
```

## Prompt 17 — Performance, resilience, and recovery

```text
Define realistic synthetic load and reliability scenarios for the service. Measure API latency, database behavior, retrieval latency, model-provider timeouts, rate limits, and concurrent workflow execution. Add load tests with safe limits and no real customer data.

Implement only justified resilience mechanisms: bounded retries with jitter, timeouts, idempotency, circuit breaking, queueing/backpressure if needed, and graceful degradation. Define database backup/restore and recovery objectives for the learning deployment.

Acceptance checks:
- Tests demonstrate behavior during provider/database failure and recovery.
- No unbounded retry loop or uncontrolled spend is possible.
- Load-test reports include environment and limitations.
- A backup restore is demonstrated in a sandbox; do not claim recovery readiness without evidence.
```

## Prompt 18 — Release, incident response, and operational readiness

```text
Create a release and operations package for this project: versioning, release notes, deployment approvals, smoke tests, rollback, incident severity definitions, on-call/escalation roles for a classroom exercise, and runbooks for common failures.

Run a tabletop incident exercise: model-provider outage, retrieval returning irrelevant answers, leaked test credential, database outage, and unexpected cost spike. Ask me to choose actions; do not perform real destructive or cloud operations.

Acceptance checks:
- Each scenario has detection, containment, communication, recovery, and follow-up steps.
- Runbooks reference actual endpoints and dashboards.
- The release checklist includes tests, security review, evaluation results, and rollback readiness.
- The student records lessons learned and follow-up issues.
```

## Prompt 19 — Portfolio and interview preparation

```text
Help me turn my completed work into an honest AI Engineer portfolio case study. Inspect the actual repository, tests, evaluation reports, and deployment evidence; do not invent impact, users, security guarantees, or cloud costs.

Produce:
- A concise problem statement and architecture diagram.
- What I personally implemented and the key trade-offs.
- A walkthrough of the agent/RAG workflow and human control.
- Evaluation methodology, results, and limitations.
- Security/privacy choices and known risks.
- Verified CI and deployment evidence.
- Three production incidents or failure modes and how I designed for them.
- Interview questions that test my understanding rather than memorized definitions.

Clearly label simulated results and learning-environment features. Do not claim the project makes me automatically job-ready; identify remaining skills to practice.
```

## Prompt 20 — Architecture explanation and oral defense

```text
Act as my architecture interviewer. Use the actual repository and deployment diagram; do not make up components that are not implemented.

First ask me to explain the system architecture without giving me the answer. Ask one question at a time about the UI, API, database, identity, agent stages, retrieval, model provider, evaluation, cloud resources, and observability. Ask why each component exists, what alternatives I considered, what would fail if it were removed, and where the trust boundaries are.

After each answer, assess it as correct, partly correct, or incorrect; point to evidence in the repository or deployment; then explain the missing concept. Finish by asking me to draw a request/data-flow for one ticket from intake through human approval, including failure and escalation paths.

Acceptance checks:
- I can explain implemented components separately from planned components.
- I can trace one request and its data through the system.
- I can explain at least two trade-offs and one limitation without relying on memorized marketing terms.
- Produce a short list of concepts I should review; do not write an answer script for me to memorize.
```

## Prompt 21 — Requirement-to-feature, tests, and self-reviewed pull request

```text
Coach me through one small product requirement from issue to pull request. Do not implement the feature for me. Give me a realistic support-system requirement with user, behavior, edge cases, and acceptance criteria; wait for me to restate it and propose a design.

Guide me to create a GitHub issue, branch, implementation plan, focused tests, code change, and pull request. Give hints one at a time only when I ask. Before opening the PR, have me inspect the diff, run tests and quality checks, consider backward compatibility and security, and write a self-review identifying risks and test gaps.

Acceptance checks:
- The requirement has observable acceptance criteria and out-of-scope items.
- Tests fail before the change and pass after it, where feasible.
- The PR links the issue and explains behavior, test evidence, risks, and rollback.
- The student can explain every changed line and respond to review feedback.
- Never create or merge a PR, push code, or change branches without my explicit confirmation.
```

## Prompt 22 — RAG grounding, failure analysis, and escalation

```text
Assess whether I understand and can operate this project's RAG path. Use the actual knowledge articles, retrieval code, evaluation data, and model behavior. Do not assume an answer is grounded merely because it contains a citation.

Give me a set of synthetic questions, including answerable, unanswerable, ambiguous, conflicting, stale-policy, and prompt-injection cases. For each, ask me to predict what should be retrieved, what a safe answer should say, whether citations support every important claim, and whether the system should answer, ask a clarifying question, or escalate.

Then have me run the evaluations, inspect failures, identify whether the cause is ingestion, chunking, retrieval, context construction, model generation, or policy, and propose a regression test and corrective change. Do not reveal expected answers until I have attempted the analysis.

Acceptance checks:
- I distinguish retrieval correctness from answer correctness.
- I identify unsupported claims and citation mismatches.
- I define explicit abstention/escalation conditions for low evidence, conflict, sensitive issues, and unsafe actions.
- I add a regression case for at least one discovered failure and report measured results honestly.
```

## Prompt 23 — Security, identity, secrets, data handling, and human approval

```text
Run a practical security review exercise with me using only this repository and synthetic data. Do not access external systems, expose secrets, or run attacks against targets other than the local learning app.

Ask me to trace authentication and authorization for agent, reviewer, and administrator actions; locate how secrets enter the process; identify where personal data could be stored or logged; and show exactly which actions require human approval. Include negative tests for missing/expired identity, role escalation, cross-ticket access, secret leakage, malicious retrieved instructions, and an attempted model-triggered consequential action.

For each finding, ask me to state the threat, impact, evidence, and remediation. Have me implement one instructor-approved fix and a regression test. Treat all cloud accounts as student sandboxes and require approval before changing IAM or secret configuration.

Acceptance checks:
- Authorization is enforced server-side and tests prove forbidden actions are denied.
- Secrets are runtime-managed, redacted, and absent from source, browser bundles, and logs.
- Data is synthetic, minimized, and retained only as documented.
- The model cannot approve itself or perform consequential actions without the authorized human.
- Unresolved risks are recorded; do not claim compliance certification.
```

## Prompt 24 — Independent cloud deployment and multi-cloud comparison

```text
Assess whether I can deploy and operate the project independently on my selected primary provider: Azure, AWS, or OCI. Treat this as a practical exam. Do not give me a full command-by-command solution at the start; provide a checklist and progressively stronger hints only when requested.

I must use the reviewed IaC and GitHub workflow to explain the account/compartment/subscription boundary, region, IAM, network, registry, compute/container service, database, secret manager, TLS, monitoring, budget, and rollback. Have me plan the deployment and cost first. Require instructor approval before any cloud resource is created, modified, or destroyed. Never request or print credentials.

After I pass the primary-provider exercise, compare the equivalent Azure, AWS, and OCI designs using official current documentation and the project's evidence. Compare identity federation, networking, registry/runtime, database, secrets, monitoring, backup, operational work, portability, and verified versus estimated costs. The objective is deep practical competence in one provider and useful vocabulary/trade-off awareness across the others—not shallow claims of expertise in all three.

Acceptance checks:
- Student independently explains and executes the reviewed deployment with least privilege.
- GitHub deployment uses the verified approved identity method, not committed/static administrator keys.
- Health, HTTPS, smoke, database, logs, and rollback checks are demonstrated.
- A cost check and resource teardown are completed and evidenced.
- Multi-cloud comparison separates facts, estimates, and unknowns and links current official documentation.
```

## Prompt 25 — Diagnose a failed deployment or service incident

```text
Run a safe incident-response simulation against my local test environment or an instructor-approved sandbox. Do not change production or cloud resources. Generate one synthetic incident at a time, such as a bad health-check path, expired test secret, database connectivity failure, image/configuration mismatch, elevated model latency, or retrieval regression.

Do not tell me the root cause. Provide only the incident symptom and the logs/metrics/traces a student would reasonably be allowed to see. Ask me to define impact, severity, timeline, hypotheses, and the next safest diagnostic query. Give hints progressively. Require evidence before accepting a root cause. Have me propose containment, recovery, communication, and prevention, then implement a tested fix in a branch.

Acceptance checks:
- Student correlates request/workflow IDs across logs and metrics.
- Student distinguishes symptoms from root cause and avoids unsafe speculative changes.
- Mitigation and rollback are explained before action.
- The fix has a regression test and a concise incident report with timeline, impact, cause, remediation, and follow-ups.
- No real secrets, customer data, or unauthorized systems are used.
```

## Prompt 26 — Honest evaluation, trade-offs, costs, and limitations

```text
Act as a skeptical technical reviewer of my project. Inspect only actual code, evaluation outputs, CI evidence, cloud billing evidence, and documented tests. Do not invent accuracy, customer impact, uptime, security guarantees, or savings.

Ask me to present:
- The evaluation dataset, how it was created, what it omits, and possible leakage/bias.
- Retrieval and answer-quality results, baselines, failure examples, and uncertainty.
- Model, prompt, retrieval, latency, and cost trade-offs.
- Verified cloud spend versus estimates and the assumptions behind estimates.
- Security/privacy controls, residual risks, and simulated versus real operational evidence.
- What I would not deploy or automate yet, and why.

Challenge weak claims and ask for evidence. Have me revise the report to label measured, estimated, simulated, and unknown results separately. End by asking what additional evidence would be required before a real production launch.

Acceptance checks:
- Every quantitative claim has a source, method, and date or is explicitly labeled an estimate.
- Limitations and negative results are included, not hidden.
- Model quality claims are supported by an evaluation set and failure analysis.
- Cost conclusions include usage assumptions and do not imply zero cost from a free-tier trial.
- The final recommendation is appropriately scoped and does not claim automatic job readiness or production certification.
```

## Instructor review rubric

Score each area from 0 (not demonstrated) to 3 (demonstrated with evidence):

| Area | Evidence |
|---|---|
| Software engineering | Small PRs, readable design, types, validation, useful tests |
| AI/RAG | Grounded answers, citations, retrieval evaluation, failure handling |
| Agent workflow | Explicit state, bounded tools, human approval, safe escalation |
| Evaluation | Versioned test set, meaningful metrics, regression discussion |
| Security/privacy | Threat model, least privilege, secret handling, synthetic data |
| Delivery | CI, container, reviewed IaC, staging deployment, rollback evidence |
| Operations | Logs/traces/metrics, runbooks, incident exercise, cost awareness |
| Communication | Clear README, diagrams, trade-offs, honest portfolio walkthrough |
| Independent practice | Requirement-to-PR work, oral architecture defense, incident diagnosis, cloud deployment performed by the student |

Use the rubric to identify coaching needs. A successful classroom deployment demonstrates experience; it is not proof of production certification or guaranteed employment readiness.
