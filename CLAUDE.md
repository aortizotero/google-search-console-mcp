# CLAUDE.md

Setup guides for connecting Google's hosted Search Console MCP server to Claude. All content in this repository is in English.

## Conventions

- This repository does not implement an MCP server. Google hosts it.
- Keep `scripts/check-endpoint.js` free of dependencies and credentials.
- If the check fails, update the script and the guides together.
- State clearly what has been tested. Real sign-in works for Option 2 (2026-12-23) and is still untested for Option 1.
- Never read, print or commit OAuth client secrets.

## Architecture layers

| Layer | Status | Notes |
|---|---|---|
| 1 Front end | N/A | Documentation only |
| 2 APIs and backend | N/A | Hosted by Google |
| 3 Database and storage | N/A | No state |
| 4 Auth and permissions | Applies | OAuth client owned by the user; read-only in Option 1, broader in Option 2 |
| 5 Hosting and deployment | N/A | Nothing to deploy |
| 6 Cloud and compute | N/A | Nothing to run |
| 7 CI/CD and version control | Pending | Git only; the endpoint check runs manually |
| 8 Security | Applies | Secrets stay out of the repository |
| 9 Rate limiting | N/A | Enforced by Google |
| 10 Caching and CDN | N/A | No content served |
| 11 Load balancing and scaling | N/A | Hosted by Google |
| 12 Error tracking and logs | N/A | No running service |
| 13 Availability and recovery | Applies | Endpoint may change without notice; run `npm run check` |
