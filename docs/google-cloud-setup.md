# Google Cloud setup

Both options need an OAuth client that you own. Google's authorization server does not advertise dynamic client registration, so Claude cannot create one for you.

Labels in the Google Cloud console may differ slightly from the ones below.

## 1. Create a project and enable the API

1. Open the [Google Cloud console](https://console.cloud.google.com/) and create or select a project.
2. Enable the [Google Search Console API](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com).

## 2. Configure the consent screen

1. Open [Google Auth Platform](https://console.cloud.google.com/auth/overview) and complete the app name and contact details.
2. Under **Audience**, choose **External** unless every user belongs to your Google Workspace organization.
3. While the app is in **Testing**, add your Google account as a test user.
4. Under **Data access**, add the scope for your option:

| Option | Scope |
|---|---|
| Option 1 | `https://www.googleapis.com/auth/webmasters.readonly` |
| Option 2 | `https://www.googleapis.com/auth/webmasters.readonly` and `https://www.googleapis.com/auth/webmasters` |

### Testing or production?

For an external app in **Testing**, Google [expires refresh tokens after 7 days](https://developers.google.com/identity/protocols/oauth2#expiration), so you would need to sign in again each week. Publishing the app avoids that limit, but Google may show an "unverified app" warning when you sign in.

## 3. Create the OAuth client

Under **Clients**, create a client of the type your option needs:

| Option | Application type | Authorized redirect URI |
|---|---|---|
| Option 1 | Desktop app | None to enter |
| Option 2 | Web application | `https://claude.ai/api/mcp/auth_callback` |

Save the client ID and client secret in a password manager. If you use both options, create one client for each.

## Next step

- [Option 1: Claude Code](option-1-claude-code.md)
- [Option 2: claude.ai connector](option-2-claude-ai-connector.md)
