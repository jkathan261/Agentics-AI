# Contributing to AGENTICS

Thank you for considering a contribution.

AGENTICS is an early-stage open-source project. Contributions that improve reliability, clarity, safety, accessibility, and the first end-to-end workflow are especially valuable.

## Before starting

1. Read the README and current roadmap.
2. Search existing issues to avoid duplicate work.
3. For a large feature or architecture change, open an issue first to discuss the approach.
4. Do not include secrets, API keys, private data, or real customer information in issues, commits, screenshots, or tests.

## Contribution workflow

1. Fork the repository.
2. Create a focused branch from the default branch.
3. Make a small, clearly scoped change.
4. Add or update tests and documentation where relevant.
5. Run the available project checks locally.
6. Open a pull request describing the problem, solution, tests, and any trade-offs.

## Pull request expectations

- Explain what changed and why.
- Link related issues.
- Include reproduction steps for bug fixes.
- Include tests for behavior changes where practical.
- Keep unrelated refactors out of the pull request.
- Call out security, privacy, permission, or cost implications.

## Safety expectations

Agent execution must remain bounded and observable. Do not introduce code that silently performs external, destructive, financial, or otherwise high-impact actions. Such actions need explicit authorization and an auditable record.

Never commit credentials. Use environment variables and provide placeholder-only examples.

## Conduct

Be respectful, constructive, and welcoming. Critique ideas and code, not people. Harassment and discriminatory behavior are not acceptable.

## Questions

Open an issue for a reproducible bug or a focused proposal. Use a discussion space for broader design questions if GitHub Discussions is enabled.
