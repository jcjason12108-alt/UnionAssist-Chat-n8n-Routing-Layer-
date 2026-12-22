const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require('node:path').join(__dirname, '../assets/chat-widget.js'), 'utf8');
const start = source.indexOf('  let pendingChatRequests = 0;');
const end = source.indexOf('  function isLatestWebsiteNewsQuestion', start);
assert(start !== -1 && end > start, 'chat delivery functions exist');

class TestFormData {
  constructor() { this.values = new Map(); }
  append(key, value) { this.values.set(key, value); }
  get(key) { return this.values.get(key); }
}

function response(status, data) {
  return { status, ok: status >= 200 && status < 300, json: async () => data };
}

function setup(fetch) {
  const context = {
    window: { crypto: { randomUUID: () => '123e4567-e89b-12d3-a456-426614174000' } },
    N8nUnionChat: { ajax_url: '/wp-admin/admin-ajax.php', nonce: 'test-nonce' },
    visitorId: 'visitor_test',
    visitorToken: 'test-token',
    FormData: TestFormData,
    fetch,
    setTimeout: resolve => resolve(),
  };
  vm.createContext(context);
  vm.runInContext(source.slice(start, end) + '\nthis.sendChatPayload = sendChatPayload; this.pendingCount = () => pendingChatRequests;', context);
  return context;
}

async function main() {
  const calls = [];
  const recovered = setup(async (_url, options) => {
    calls.push(options.body);
    if (!options.body.get('lookup_only')) return response(503, null);
    return calls.length === 2
      ? response(200, { success: true, data: { pending: true } })
      : response(200, { success: true, data: { reply: 'Recovered answer' } });
  });
  const answer = await recovered.sendChatPayload({ chatInput: 'Hello' });
  assert.equal(answer.reply, 'Recovered answer');
  assert.equal(calls.filter(body => !body.get('lookup_only')).length, 1, 'recovery never sends a second n8n request');
  assert.equal(calls[0].get('request_id'), calls[2].get('request_id'), 'lookup uses the same request ID');
  assert.equal(recovered.pendingCount(), 0, 'pending state clears after recovery');

  let authCalls = 0;
  const rejected = setup(async () => {
    authCalls++;
    return response(403, { success: false, data: { message: 'Invalid visitor session' } });
  });
  await assert.rejects(rejected.sendChatPayload({ chatInput: 'Hello' }), /Invalid visitor session/);
  assert.equal(authCalls, 1, 'authorization failures are not retried');

  console.log('PASS: chat response recovery and safe failure handling');
}

main().catch(error => { console.error(error); process.exitCode = 1; });
