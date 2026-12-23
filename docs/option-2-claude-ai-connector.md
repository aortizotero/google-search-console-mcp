# Option 2: claude.ai connector

Adds the server to your Claude account, so it is available on the web, in Claude Desktop, on mobile and in Claude Code.

**Before you start:** complete the [Google Cloud setup](google-cloud-setup.md) with a **Web application** client that has this redirect URI:

```text
https://claude.ai/api/mcp/auth_callback
```

## Understand the permission

Claude's documentation says it requests every scope that a server advertises. This server advertises `webmasters`, which allows changes to Search Console, as well as `webmasters.readonly`. We found no documented way to restrict scopes in claude.ai.

The current tools only read data, but the token itself can do more. If that is not acceptable, use [Option 1](option-1-claude-code.md).

## 1. Add the connector

These steps are for individual plans. On Team and Enterprise plans, an owner adds the connector for the organization first.

1. In a web browser, open [claude.ai connectors](https://claude.ai/customize/connectors).
2. Add a custom connector with the URL `https://searchconsole.googleapis.com/mcp`.
3. Under **Sign-in method > OAuth**, choose **Your own OAuth client**.
4. Enter the client ID and client secret.

`claude mcp add --web` is not suitable here because it does not accept OAuth client credentials.

## 2. Sign in

Click **Connect** and sign in with the Google account that has access to your properties. The server only requires sign-in when a tool is called, so Claude may show **Connect** inside a conversation instead.

Review the requested permissions before you accept.

## 3. Verify

Start a new conversation with the connector enabled and ask:

1. "List my Search Console properties."
2. "Show total clicks and impressions for `<property>` over the last 28 days."

Compare the second answer with the Performance report in Search Console, using the same dates and search type.

To use the connector in Claude Code, sign in there with the same claude.ai account. Connectors do not load when Claude Code uses an API key.

## Troubleshooting

| Problem | What to try |
|---|---|
| `redirect_uri_mismatch` | Check that the redirect URI matches the one above exactly, with no trailing slash. |
| `access_denied` | Add your account as a test user, or publish the app. |
| API disabled or not used error | Enable the Search Console API in the project that owns the OAuth client. |
| Wrong client ID or secret | Remove the connector and add it again. Authentication settings cannot be edited. |
| Connector missing in Claude Code | Check that you are signed in with your claude.ai account, then start a new session. |
| Repeated requests to reconnect | See [Testing or production?](google-cloud-setup.md#testing-or-production) Token refresh with a custom Google client has not been tested. |

## Remove

Remove the connector in claude.ai, then revoke the app from [your Google Account connections](https://myaccount.google.com/connections).

## References

- [Custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Connector authentication](https://claude.com/docs/connectors/building/authentication)
- [Sign-in on demand](https://claude.com/docs/connectors/building/lazy-authentication.md)
