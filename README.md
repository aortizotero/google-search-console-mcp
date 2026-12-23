# Google Search Console MCP for Claude

Connect Google Search Console to Claude through the MCP server that Google hosts at `https://searchconsole.googleapis.com/mcp`, then ask questions such as "Which queries lost the most clicks this month?"

There is no server to build or host. This repository contains setup guides for two ways to connect, and a script that checks whether the endpoint still behaves as described here.

> **Status (2026-12-23):** the endpoint, its OAuth metadata and the Claude Code registration command have been tested. Option 2 has been tested with a real Google account: both tools returned data in Claude Code through the claude.ai connector. Signing in with Option 1 has **not** been tested yet. We found no official Google documentation for this endpoint, so it may change without notice.

## Choose an option

| | [Option 1: Claude Code](docs/option-1-claude-code.md) | [Option 2: claude.ai connector](docs/option-2-claude-ai-connector.md) |
|---|---|---|
| Works in | Claude Code on one machine | claude.ai, Claude Desktop, mobile and Claude Code |
| Access requested | Read-only | Read and write |
| Google OAuth client type | Desktop app | Web application |
| Setup | One command | Web form |

**Use Option 1** if you only need Claude Code. It is the safer default because you can limit the token to read-only access.

**Use Option 2** if you need Search Console on the web or on your phone, and you accept the broader permission.

Both options start with the same [Google Cloud setup](docs/google-cloud-setup.md).

## Available tools

| Tool | What it does |
|---|---|
| `sites_list` | Lists your verified properties and your permission level on each |
| `query` | Returns clicks, impressions, CTR and average position, with filters and dimensions such as date, query, page, country and device |

Google marks both tools as read-only. The server does not offer URL inspection or sitemap management.

## Check the endpoint

Requires Node.js 18 or later. The script needs no credentials and has no dependencies.

```bash
npm run check
```

It exits with code 1 if the tools, the sign-in behavior or the OAuth metadata differ from what these guides expect.

## Example prompts

- "List my Search Console properties."
- "Show the top 20 queries for `sc-domain:example.com` over the last 28 days."
- "Compare mobile and desktop clicks for this month and last month."
- "Find pages with many impressions and a CTR below 1%."

Search Console data is delayed, so the most recent days may be missing or incomplete.

## Security

- Never commit an OAuth client secret or a downloaded `client_secret_*.json` file. `.gitignore` covers the usual file names.
- Enter the secret only in the Claude Code prompt or the claude.ai connector form. Do not paste it into a chat.
- You can revoke access at any time from [your Google Account connections](https://myaccount.google.com/connections).
