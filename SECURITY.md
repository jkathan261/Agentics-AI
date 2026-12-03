# Security Policy

AGENTICS is an early-stage project. We take security reports seriously and appreciate responsible disclosure.

## Reporting a vulnerability

Please do not publish exploitable vulnerability details in a public issue.

Use GitHub's **Report a vulnerability** feature in the repository's Security tab, if enabled. If that option is unavailable, contact the repository maintainer privately through a verified contact channel listed on the maintainer's GitHub profile.

Include:
- A concise description and potential impact
- Affected version, commit, or component
- Reproduction steps or a proof of concept that does not access other users' data
- Any suggested mitigation

Do not include real credentials, personal data, or other users' information.

## Security design priorities

As the product develops, we intend to prioritize:
- Secret management and prevention of credential leakage
- Least-privilege tool permissions
- Human approval for consequential actions
- Sandboxing and isolation for untrusted code or tool execution
- Rate limits, usage budgets, and abuse prevention
- Auditability of agent actions
- Dependency and vulnerability checks

These are development priorities, not claims that every control is currently implemented.

## Supported versions

Until formal release support is established, security fixes will target the latest development version on the default branch.
