# AGENTICS MVP Architecture

## Implemented in this branch

- Node.js 20+ built-in HTTP server; no runtime package dependencies.
- Responsive static browser application.
- GET /api/health reports server and model configuration status.
- POST /api/plan validates a goal and returns a structured task plan.
- Optional OpenAI-compatible chat-completions provider configured through server environment variables.
- Clearly labelled deterministic demo planning when no model is configured.
- Browser-local task status and activity history.

## Current limitations

This is a goal-planning and human-reviewed task-tracking MVP. It does not yet execute independent agents, call external tools, provide authentication, sync workspaces across devices, or process payments. Task data is stored in local browser storage. Do not use it for sensitive or production business data.

## Required before public production

Add authentication, tenant isolation, a secured database, rate limiting, quotas, CSRF/origin protections, structured provider validation, safe error redaction, secrets management, tool sandboxing, approval enforcement, automated tests, monitoring, backup/recovery, dependency scanning, and a security review.
