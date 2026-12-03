# AGENTICS

**An open-source AI workforce workspace for turning goals into coordinated, human-supervised work.**

AGENTICS helps an individual or team turn an objective into a proposed plan, assign workstreams to specialist roles, and review progress from one command center.

**Status: MVP v1 development branch.** This release is a goal-planning and task-tracking prototype, not an autonomous multi-agent production system. See docs/PRODUCT-BOUNDARIES.md for implemented and planned capabilities.

## Run locally

Requirements: Node.js 20 or newer.

1. Clone this repository.
2. Run `npm start`.
3. Open http://localhost:3000.
4. Enter a goal and generate a proposed plan.
5. Approve, dismiss, or mark tasks complete from the workspace.

No npm packages are required at runtime.

## Optional AI model connection

Without provider settings, AGENTICS uses a clearly labelled demo planner. To enable goal-specific planning, set these environment variables on the server:

- `MODEL_BASE_URL`: base URL for an OpenAI-compatible API (for example, a provider's /v1 endpoint).
- `MODEL_API_KEY`: secret API key, stored only on the server.
- `MODEL_NAME`: model identifier accepted by that provider.

See .env.example. Never commit real credentials or put secrets in browser code. Model usage may incur provider charges.

## What works in this MVP

- Responsive Command Center, Workforce, Tasks, and Activity views.
- Goal submission and structured work-plan generation.
- Demo mode without a model provider.
- Optional server-side model-provider integration.
- Local task approval, dismissal, and completion tracking.
- Local activity history in the browser.

## Not implemented yet

Independent agent execution, external tool integrations, user accounts, shared cloud workspaces, billing, and enterprise administration are not part of this MVP.

## Project docs

- [Product roadmap](ROADMAP.md)
- [Architecture and production gaps](docs/ARCHITECTURE.md)
- [Product boundaries](docs/PRODUCT-BOUNDARIES.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Community and license

AGENTICS is open-source under Apache-2.0. Contributions, bug reports, and thoughtful product feedback are welcome. The community edition is intended to remain useful for self-hosters; future paid services may focus on managed hosting, collaboration, governance, and support.

The AGENTICS name and branding are not granted by the software license.
