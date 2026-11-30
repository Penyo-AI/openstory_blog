// node --test scripts/test-pp-analytics.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync('public/pp-analytics.js', 'utf8');

function setup({ href = 'https://plotparty.ai/blog/example?utm_source=google&utm_medium=cpc', referrer = 'https://www.google.com/', cookie = '', storage = {} } = {}) {
  const listeners = new Map();
  const on = target => ({ addEventListener(name, fn) { listeners.set(`${target}:${name}`, [...(listeners.get(`${target}:${name}`) || []), fn]); } });
  const cookies = [];
  let jar = cookie;
  const document = {
    ...on('document'), title: 'Example', referrer, visibilityState: 'visible',
    documentElement: { scrollHeight: 2000 }, body: { scrollHeight: 2000 },
    get cookie() { return jar; },
    set cookie(value) { cookies.push(value); jar = jar ? `${jar}; ${value.split(';')[0]}` : value.split(';')[0]; }
  };
  const local = { ...storage };
  const localStorage = { getItem: k => local[k] ?? null, setItem: (k, v) => { local[k] = String(v); } };
  const requests = [];
  const window = {
    ...on('window'), location: new URL(href), innerWidth: 1280, innerHeight: 800, scrollY: 0,
    screen: { width: 1920, height: 1080 }, devicePixelRatio: 2, crypto: require('node:crypto')
  };
  const context = vm.createContext({
    window, document, localStorage, URL, Blob, Intl, JSON, Math, Date,
    navigator: { language: 'en-US', hardwareConcurrency: 8 },
    fetch: (url, init) => { requests.push({ url, body: JSON.parse(init.body) }); return Promise.resolve(); },
    setInterval: () => 0
  });
  vm.runInContext(source, context);
  const emit = (target, name, event = {}) => (listeners.get(`${target}:${name}`) || []).forEach(fn => fn(event));
  return { requests, cookies, local, emit, window };
}

test('records a blog page view with the main-site endpoint and payload shape', () => {
  const env = setup({ storage: { os_visitor_uuid: 'visitor-1' } });
  assert.equal(env.requests.length, 1);
  const { url, body } = env.requests[0];
  assert.equal(url, 'https://plotparty.ai/openstory_analytics/v1/track');
  assert.equal(body.context.visitor_id, 'visitor-1');
  assert.equal(body.context.session.landing_url, 'https://plotparty.ai/blog/example?utm_source=google&utm_medium=cpc');
  assert.equal(body.context.session.referrer, 'https://www.google.com/');
  assert.equal(body.context.first_touch.referrer, 'https://www.google.com/');
  assert.deepEqual(body.events.map(e => e.event), ['session_start', 'page_view']);
  const view = body.events[1];
  assert.equal(view.path, '/blog/example');
  assert.equal(view.type, 'page_view');
  assert.equal(body.context.session_id, JSON.parse(env.local.pp_session).id);
});

test('reuses the visitor cookie when localStorage has no id, else creates one', () => {
  assert.equal(setup({ cookie: 'os_visitor_uuid=from-cookie' }).requests[0].body.context.visitor_id, 'from-cookie');
  const fresh = setup();
  assert.match(fresh.local.os_visitor_uuid, /^[0-9a-f-]{36}$/);
});

test('sets the shared pp_first_touch cookie only when absent', () => {
  const env = setup();
  const written = env.cookies.find(c => c.startsWith('pp_first_touch='));
  assert(written, 'cookie written');
  assert(written.includes('Domain=.plotparty.ai') && written.includes('Max-Age=2592000') && written.includes('Path=/'));
  const value = JSON.parse(decodeURIComponent(written.split(';')[0].slice('pp_first_touch='.length)));
  assert.equal(value.landing_path, '/blog/example');
  assert.equal(value.utm_source, 'google');
  assert.equal(value.utm_medium, 'cpc');
  assert(!('utm_campaign' in value), 'empty utm keys omitted, like the main site');
  assert.equal(value.referrer, 'https://www.google.com/');
  assert.equal(typeof value.ts, 'number');
  const existing = setup({ cookie: 'pp_first_touch=' + encodeURIComponent(JSON.stringify({ landing_path: '/blog/x', ts: Date.now() })) });
  assert(!existing.cookies.some(c => c.startsWith('pp_first_touch=')), 'existing cookie kept');
});

test('page leave is sent on pagehide', () => {
  const env = setup();
  env.emit('window', 'pagehide');
  const events = env.requests.flatMap(r => r.body.events);
  assert(events.some(e => e.event === 'page_leave' && typeof e.duration_ms === 'number'));
});

test('does nothing on local previews', () => {
  assert.equal(setup({ href: 'http://localhost:3001/blog/example' }).requests.length, 0);
});

test('strips credential params from every URL sent', () => {
  const env = setup({ href: 'https://plotparty.ai/blog/example?utm_source=x&token=secret&code=abc&state=s' });
  const body = env.requests[0].body;
  const urls = [body.context.session.landing_url, body.context.first_touch.landing_url, ...body.events.map(e => e.url)];
  assert(urls.every(u => !/token|code=|state=/.test(u)), urls.join(' '));
  assert(urls.every(u => u.includes('utm_source=x')));
});

test('an earlier shared first touch from the main site wins and is not rewritten', () => {
  const cookie = 'pp_first_touch=' + encodeURIComponent(JSON.stringify({ landing_path: '/microdrama', utm_source: 'google', referrer: 'https://www.google.com/', ts: 1700000000000 }));
  const env = setup({ cookie });
  const ft = env.requests[0].body.context.first_touch;
  assert.equal(ft.landing_url, 'https://plotparty.ai/microdrama?utm_source=google');
  assert.equal(ft.ts, 1700000000000);
  assert(!env.cookies.some(c => c.startsWith('pp_first_touch=')));
});

test('never sets app_version to guf', () => {
  assert.notEqual(setup().requests[0].body.context.app_version, 'guf');
});
