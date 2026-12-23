# Option 1: Claude Code

Registers the server in Claude Code with read-only access.

**Before you start:** complete the [Google Cloud setup](google-cloud-setup.md) with a **Desktop app** client. The registration command was tested in PowerShell 7 with Claude Code 2.1.334. Sign-in and removal have not been tested yet.

## 1. Register the server

Replace `YOUR_CLIENT_ID`, then run the command. The quoting suits PowerShell 7 and Bash. The command prompts for the client secret.

```powershell
claude mcp add-json search-console '{"type":"http","url":"https://searchconsole.googleapis.com/mcp","oauth":{"clientId":"YOUR_CLIENT_ID","callbackPort":8080,"scopes":"https://www.googleapis.com/auth/webmasters.readonly"}}' --scope user --client-secret
```

- `--scope user` makes the server available in all your projects.
- `oauth.scopes` limits the request to read-only access. Without it, Claude Code uses the scopes that the server advertises, which include write access.
- `callbackPort` is the local port that receives the sign-in response. If 8080 is in use, choose another port.
- Claude Code stores the secret separately from the server configuration.

## 2. Sign in

```powershell
claude mcp login search-console
```

Use the Google account that has access to your Search Console properties. Confirm that the consent screen asks only to **view** Search Console data.

## 3. Verify

```powershell
claude mcp get search-console
```

Then start a new Claude Code session and ask:

1. "List my Search Console properties."
2. "Show total clicks and impressions for `<property>` over the last 28 days."

Compare the second answer with the Performance report in Search Console, using the same dates and search type.

## Troubleshooting

| Problem | What to try |
|---|---|
| `redirect_uri_mismatch` | Check that the client type is **Desktop app**. For a Web application client, register `http://localhost:8080/callback`. |
| `access_denied` | Add your account as a test user, or publish the app. |
| API disabled or not used error | Enable the Search Console API in the project that owns the OAuth client. |
| Port already in use | Remove the server and register it again with another `callbackPort`. |
| No properties returned | Sign in with the Google account that has access to them. |
| Sign-in expires every week | See [Testing or production?](google-cloud-setup.md#testing-or-production) |
| Sign-in expires after about an hour | Claude Code may not have received a refresh token. This has not been tested with Google; run the login command again and open an issue. |

## Remove

```powershell
claude mcp logout search-console
```

```powershell
claude mcp remove search-console --scope user
```
