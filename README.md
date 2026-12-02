# AGENTICS — Company Operating System

**A human-controlled AI workspace that helps individuals and teams turn goals into organised, reviewable work.**

AGENTICS is designed for everyday usefulness across learning, personal projects, research, creative work, small businesses, and team coordination. A user sets an objective; an AI coordinator can shape it into a proposed plan and present the work for human review.

## Current milestone: MVP foundation

This repository contains a front-end prototype with:

- **Command Center** — founder overview of the company workspace.
- **AI CEO planning preview** — submit an objective and review a proposed three-workstream plan.
- **Agent Workforce** — Research, Strategy, and Engineering specialist roles.
- **Task Board** — inspect tasks and mark demo tasks complete.
- **Approval gate** — approve or request changes to a proposed plan.
- **Activity Log** — session-level visibility into founder actions.
- **Company Memory concept** — placeholder for future approved, searchable context.
- **Quick-start workflows** — starting points for learning, planning, creating, researching, organising, and business growth.\n- **Workflow engine** — validated plan schema, specialist role suggestions, task dependencies, and guarded task-state transitions.\n- **Local workspace persistence** — saves demo state in this browser using versioned local storage.

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a modern browser.\n\nTo run the workflow-engine tests with Node.js:\n\n```bash\nnode --test workflow-engine.test.js\n```

Or run a local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Prototype limitations

This is a **front-end demo**, not yet a production AI agent platform.

- AI CEO plans are simulated in the browser; no model API is connected.
- Agent roles are interface representations, not autonomous background workers.
- Demo state is stored in this browser only; it is not synced, backed up, encrypted by AGENTICS, or shared across devices. Clearing browser storage removes it.
- There is no authentication, database, multi-user collaboration, or server-side audit log.
- No external actions, purchases, messages, or deployments are executed.

These limitations are explicit by design. The next milestone is a secure backend with real model orchestration, persistent company memory, permission boundaries, and auditable human approvals.

## Product principles

1. **Human authority:** agents propose; people approve consequential actions.
2. **Visible work:** tasks, ownership, status, and outputs should be inspectable.
3. **Least privilege:** agents should receive only the tools and access required for a task.
4. **Auditability:** important decisions and actions should be attributable and reviewable.
5. **Model flexibility:** orchestration should not be permanently coupled to one model provider.

## Roadmap

- [x] Establish product identity and repository.
- [x] Build the first interactive Command Center prototype.
- [x] Add initial automated tests for plan validation and workflow transitions.\n- [ ] Complete accessibility review.
- [ ] Design backend architecture and data model.
- [ ] Implement secure authentication and workspace isolation.
- [ ] Add model-provider abstraction and real AI CEO planning.
- [ ] Implement agent orchestration, task persistence, and approval policies.
- [ ] Add audit events, rate limits, and cost controls.
- [ ] Deploy a private alpha and gather user feedback.

## Contributing

Issues and focused pull requests are welcome. For substantial changes, open an issue describing the user problem, proposed solution, and security implications first.

---

**AGENTICS** · Human-led intelligence for everyday work · Prototype v0.2
