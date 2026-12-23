// Checks that Google's Search Console MCP endpoint still matches the docs in this repo.
// Sends no credentials. Exits with code 1 on any difference.
const ENDPOINT = 'https://searchconsole.googleapis.com/mcp';
const METADATA = 'https://searchconsole.googleapis.com/.well-known/oauth-protected-resource/mcp';
const TOOLS = ['query', 'sites_list'];
const SCOPES = [
  'https://www.googleapis.com/auth/webmasters',
  'https://www.googleapis.com/auth/webmasters.readonly',
];

const request = (url, options) => fetch(url, { ...options, signal: AbortSignal.timeout(20_000) });

const rpc = (method, params = {}) =>
  request(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });

const sameSet = (actual, expected) =>
  JSON.stringify([...new Set(actual)].sort()) === JSON.stringify([...expected].sort());

async function check(name, run) {
  try {
    const problem = await run();
    console.log(`${problem ? 'FAIL' : 'ok  '} ${name}${problem ? `: ${problem}` : ''}`);
    if (problem) process.exitCode = 1;
  } catch (error) {
    console.log(`FAIL ${name}: ${error.message}`);
    process.exitCode = 1;
  }
}

await check('server responds to initialize', async () => {
  const res = await rpc('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'endpoint-check', version: '1.0.0' },
  });
  const { result } = await res.json();
  return result?.serverInfo ? null : `unexpected response (HTTP ${res.status})`;
});

await check('tools match the docs and are read-only', async () => {
  const { result } = await (await rpc('tools/list')).json();
  const names = result.tools.map((tool) => tool.name);
  if (!sameSet(names, TOOLS)) return `found ${names.join(', ')}`;
  const writable = result.tools.filter((tool) => !tool.annotations?.readOnlyHint);
  return writable.length ? `not read-only: ${writable.map((tool) => tool.name).join(', ')}` : null;
});

await check('tool calls require sign-in', async () => {
  const res = await rpc('tools/call', { name: 'sites_list', arguments: {} });
  const header = res.headers.get('www-authenticate') ?? '';
  return res.status === 401 && header.includes('resource_metadata=')
    ? null
    : `HTTP ${res.status}, WWW-Authenticate: ${header || 'missing'}`;
});

await check('OAuth metadata matches the docs', async () => {
  const metadata = await (await request(METADATA)).json();
  if (metadata.resource !== ENDPOINT) return `resource is ${metadata.resource}`;
  return sameSet(metadata.scopes_supported, SCOPES)
    ? null
    : `scopes are ${metadata.scopes_supported.join(', ')}`;
});
