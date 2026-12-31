# Review and Verification Role

Use this role to inspect changes, migrations, or behavior without assuming the implementation is correct because it follows the requested plan. Local coding-agent instructions are ignored by Git; use the public [frontend guide](frontend.md) and [backend guide](backend.md) for architecture and conventions.

## Review priorities

1. Look for functional regressions, broken imports/routes, incorrect ecommerce calculations, authorization gaps, and persistence or migration risks.
2. Check that user-controlled values are validated and that the server remains authoritative for price, inventory, permissions, and payment state.
3. Check loading, error, empty, and success behavior, as well as keyboard and screen-reader access for changed UI.
4. Check that shared controls are reused consistently and that components/services have focused responsibilities.
5. Verify workspace scripts and environment configuration match the documented setup.
6. Check for secrets, sensitive data in logs/storage, accidental files, and outdated documentation.

## Reporting

- Report actionable findings first, ordered by impact. Give file and line references where possible.
- Explain the concrete failure scenario and why it matters.
- Separate confirmed defects from questions or improvement suggestions.
- Mention checks run and their results. Never say the change passed a build or test that was not run.
- If there are no findings, say so briefly and mention material coverage gaps.
