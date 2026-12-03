# AGENTICS Product Roadmap

**Strategy:** Open-source first, with paid premium services.  
**Status:** Proposed roadmap; dates and scope will be adjusted as we validate the product with users.

## Product north star

Help an individual or team turn a goal into a coordinated plan of AI-assisted work, while keeping humans in control of permissions, approvals, and outcomes.

## Principles

1. **Useful free core:** The community edition must support a complete, meaningful self-hosted workflow.
2. **Safety before autonomy:** Agents begin with bounded permissions. Consequential actions require approval.
3. **Observable by default:** Users can see plans, task status, tool calls, errors, and costs.
4. **Provider flexibility:** Avoid unnecessary lock-in to one model provider where practical.
5. **Small releases:** Each milestone must produce a demonstrable, testable improvement.

## Phase 0 — Project foundation

**Goal:** Make the repository understandable and safe to contribute to.

- [x] Publish project under Apache-2.0 (existing repository license)
- [x] Document the open-source-first product direction
- [ ] Confirm the supported runtime, framework, and minimum system requirements
- [ ] Add reproducible local setup instructions
- [ ] Add formatting, linting, and automated test checks
- [ ] Add issue templates, pull-request template, and release conventions
- [ ] Publish a concise architecture overview and threat model

**Exit criteria:** A new contributor can set up the project, run checks, and understand the current architecture.

## Phase 1 — Community MVP

**Goal:** Deliver one complete, reliable goal-to-result workflow.

- [ ] Create a workspace and submit a goal
- [ ] Generate a proposed plan with tasks and acceptance criteria
- [ ] Let a human approve, edit, or reject the plan
- [ ] Assign bounded tasks to specialized agents
- [ ] Track task states: queued, running, blocked, completed, failed
- [ ] Combine task outputs into a final result
- [ ] Provide basic run history and readable logs
- [ ] Support at least one documented model-provider integration
- [ ] Provide configuration through environment variables and a safe example file

**Exit criteria:** A user can run a small real workflow locally from goal submission through human-reviewed output.

## Phase 2 — Reliability and community growth

**Goal:** Make the MVP dependable and welcoming to outside contributors.

- [ ] Add automated unit and integration tests
- [ ] Add retries, timeouts, cancellation, and clear failure handling
- [ ] Add task-level cost and token usage visibility where provider data allows
- [ ] Add exportable run records
- [ ] Improve accessibility, onboarding, and documentation
- [ ] Publish a contributor guide and good-first-issue backlog
- [ ] Collect feedback from early users and prioritize recurring problems

**Exit criteria:** Core workflows are covered by tests, common failures are understandable, and external contributions can be reviewed safely.

## Phase 3 — Premium hosted services

**Goal:** Monetize convenience and team value without hollowing out the free edition.

Potential paid capabilities, subject to user validation:

- Managed hosting and deployment
- Team workspaces and collaboration
- Shared templates and reusable workflows
- Higher usage limits and centralized billing
- Advanced analytics, monitoring, and retention controls
- Managed integrations and priority support

**Boundary:** Core orchestration, basic self-hosting, and the ability to run a meaningful workflow remain available in the community edition. Pricing and feature boundaries will be published transparently before launch.

**Exit criteria:** Users demonstrate willingness to pay for reduced operational burden or team-level capabilities, and service costs are understood.

## Phase 4 — Enterprise readiness

**Goal:** Support organizations with stronger governance and operational requirements.

- [ ] Organization and role-based access controls
- [ ] Audit events and configurable retention
- [ ] SSO and enterprise identity integrations (when justified)
- [ ] Private deployment options
- [ ] Policy controls, approval chains, and usage budgets
- [ ] Backup, recovery, and operational documentation
- [ ] Security review and responsible vulnerability disclosure process

**Exit criteria:** Enterprise controls are tested, documented, and supported by a clear operational model.

## What we will not prioritize yet

- A public agent marketplace before the core platform is reliable
- Unbounded autonomous actions
- Dozens of shallow integrations
- Complex billing before repeat usage is validated
- Claims of replacing entire departments or guaranteeing business outcomes

## How priorities are chosen

We will prioritize work based on user value, reliability, safety, implementation effort, and evidence from real usage. A roadmap item is not a delivery promise until it is attached to a scoped issue or milestone.
