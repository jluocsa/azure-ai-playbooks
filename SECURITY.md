# Security & Confidentiality Policy

## Scope

This repository contains public, sanitized enterprise architecture playbooks, interactive static calculators, and zero-dependency MIT release gates (`pcr_lint.py`, KQL queries, and `action.yml`).

Please report either of the following privately:

1. **Security vulnerabilities** in repository tooling, scripts, GitHub Actions (`action.yml`), VitePress components, or `docs/public/kits/pcr_lint.py`.
2. **Sanitization or confidentiality leaks** (any accidentally committed customer name, tenant/subscription GUID, internal email, credential, or un-cleared IP disclosure that bypassed `npm run check:sanitized`).

## How to Report Privately

**Please do not open a public Issue for security vulnerabilities or confidentiality leaks.**

Instead, report privately using GitHub's native private vulnerability reporting:

- Open a private report at [GitHub Security Advisories](https://github.com/jluocsa/azure-ai-playbooks/security/advisories/new).

Include:

- Affected file path, commit SHA, or release tag
- Clear reproduction steps or pattern details
- Suggested remediation (if known)

## Response Expectations

- **Initial acknowledgment:** Within 2 business days
- **Sanitization / secret remediation:** Prioritized immediately upon confirmation, including adding regression patterns to `scripts/check-sanitized.mjs`
- **Tooling vulnerability fixes:** Addressed via a patched release and documented in `CHANGELOG.md`
