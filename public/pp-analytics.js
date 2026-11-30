/* Plot Party first-party analytics for /blog/* (openstory_analytics).
 *
 * Mirrors openstory_frontend_v2 src/lib/plotparty-analytics.ts so blog visits
 * land in the same backend reports (/admin/reports/seo) as main-site visits:
 * - same endpoint and payload shape: POST <endpoint>/v1/track, text/plain JSON
 *   { sent_at, context: { visitor_id, session_id, session, first_touch, ... }, events }
 * - same same-origin localStorage keys: os_visitor_uuid (visitor id, falls back
 *   to the existing cookie of that name), pp_session, pp_first_touch, pp_seen, pp_user_id
 * - first-party like the main SDK, so it does not wait for the GA consent banner.
 *   The only cookie written is the shared first-touch attribution cookie
 *   pp_first_touch (set only when absent; see ensureFirstTouch).
 * - token/code/state style credentials are stripped from every URL sent.
 * A plain deferred script is intentional: VitePress runs in MPA mode.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__plotPartyFirstPartyAnalytics) return;
  window.__plotPartyFirstPartyAnalytics = true;

  var host = window.location.hostname;
  var onPlotParty = host === 'plotparty.ai' || /\.plotparty\.ai$/.test(host);
  // Local previews must not write production data.
  if (!onPlotParty) return;

  var ENDPOINT = 'https://plotparty.ai/openstory_analytics';
  var SDK_VERSION = 'blog-1.0.0';
  var SESSION_TIMEOUT_MS = 30 * 60 * 1000;
  var FLUSH_INTERVAL_MS = 5000;
  var MAX_QUEUE = 20;
  var VISITOR_KEY = 'os_visitor_uuid';
  var SESSION_KEY = 'pp_session';
  var FIRST_TOUCH_KEY = 'pp_first_touch';
  var USER_KEY = 'pp_user_id';
  var SEEN_KEY = 'pp_seen';
  var FIRST_TOUCH_COOKIE = 'pp_first_touch';
  var FIRST_TOUCH_COOKIE_MAX_AGE = 30 * 24 * 60 * 60;
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  // Same as the main SDK / openstory_analytics CALLBACK_PATH_PATTERN: never a landing page.
  var AUTH_ROUTE = /^\/(?:(?:ja|ko|es)\/)?(?:auth|login|oauth)(?:\/|$)/;
  // Credentials that must never reach the analytics store.
  var SECRET_PARAMS = ['token', 'login_token', 'access_token', 'id_token', 'code', 'state'];
  var CAMPAIGN_PARAMS = UTM_KEYS.concat([
    'via', 'invitation_code', 'ref', 'aff', 'inviter', 'mc',
    'gclid', 'gbraid', 'wbraid', 'msclkid', 'ttclid', 'fbclid', 'twclid', 'li_fat_id'
  ]);

  var queue = [];
  var page = null;
  var userId = '';

  function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  }

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    if (!match) return '';
    try { return decodeURIComponent(match[1]); } catch (e) { return match[1]; }
  }

  // Same rules as getAnalyticsVisitorId(): localStorage first, then the existing
  // cookie (read only), otherwise a new id stored in localStorage only.
  function visitorId() {
    try {
      var stored = (localStorage.getItem(VISITOR_KEY) || '').trim();
      if (stored) return stored;
      var id = getCookie(VISITOR_KEY).trim() || uuid();
      localStorage.setItem(VISITOR_KEY, id);
      return id;
    } catch (e) { return ''; }
  }

  function scrubUrl(url) {
    try {
      var u = new URL(url);
      var changed = false;
      SECRET_PARAMS.forEach(function (k) { if (u.searchParams.has(k)) { u.searchParams.delete(k); changed = true; } });
      return changed ? u.toString() : url;
    } catch (e) { return url; }
  }

  function currentUrl() { return scrubUrl(window.location.href); }

  function isAuthRoute(pathname) { return AUTH_ROUTE.test(pathname || ''); }

  function landingPathOf(url) {
    try { return new URL(url).pathname; } catch (e) { return ''; }
  }

  function externalReferrer() {
    var ref = document.referrer;
    if (!ref) return '';
    try { return new URL(ref).host === window.location.host ? '' : ref; } catch (e) { return ''; }
  }

  function params(url) {
    try { return new URL(url).searchParams; } catch (e) { return null; }
  }

  function campaignKey(url) {
    var p = params(url);
    if (!p) return '';
    return CAMPAIGN_PARAMS.map(function (k) { return k + '=' + (p.get(k) || ''); }).join('&');
  }

  function hasCampaign(url) {
    var p = params(url);
    return !!p && CAMPAIGN_PARAMS.some(function (k) { return p.get(k); });
  }

  // Shared first-touch attribution cookie, identical to the main SDK
  // (openstory_frontend_v2 src/lib/plotparty-analytics.ts): URI-encoded JSON
  // { landing_path, utm_source?, utm_medium?, utm_campaign?, utm_term?, utm_content?,
  //   referrer, ts (epoch ms) }, Domain=.plotparty.ai on plotparty hosts (host-only
  // elsewhere), 30 days, Path=/, SameSite=Lax, Secure on https. Written only when
  // absent and never on /auth, /login or /oauth routes, so OAuth never overwrites it.
  function readFirstTouchCookie() {
    try {
      var raw = getCookie(FIRST_TOUCH_COOKIE);
      if (!raw) return null;
      var v = JSON.parse(raw);
      if (!v || typeof v.landing_path !== 'string' || v.landing_path.charAt(0) !== '/' || !Number(v.ts)) return null;
      return isAuthRoute(v.landing_path) ? null : v;
    } catch (e) { return null; }
  }

  function writeFirstTouchCookie(ft) {
    try {
      var u = new URL(ft.landing_url);
      var value = { landing_path: u.pathname || '/', referrer: ft.referrer, ts: ft.ts };
      UTM_KEYS.forEach(function (k) {
        var v = u.searchParams.get(k);
        if (v) value[k] = v.slice(0, 200);
      });
      var domain = /(^|\.)plotparty\.ai$/.test(host) ? '; Domain=.plotparty.ai' : '';
      var secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = FIRST_TOUCH_COOKIE + '=' + encodeURIComponent(JSON.stringify(value)) +
        '; Max-Age=' + FIRST_TOUCH_COOKIE_MAX_AGE + '; Path=/; SameSite=Lax' + domain + secure;
    } catch (e) { /* cookies unavailable: localStorage only */ }
  }

  function fromCookie(c) {
    var u = new URL(c.landing_path, window.location.origin);
    UTM_KEYS.forEach(function (k) { if (c[k]) u.searchParams.set(k, String(c[k])); });
    var ts = Number(c.ts);
    return { landing_url: u.toString(), referrer: c.referrer || '', ts: ts < 1e12 ? ts * 1000 : ts };
  }

  // localStorage (full URL, this origin) + shared cookie: the earlier one wins.
  function ensureFirstTouch() {
    var onAuth = isAuthRoute(window.location.pathname);
    var local = read(FIRST_TOUCH_KEY);
    if (!local || !local.ts || isAuthRoute(landingPathOf(local.landing_url))) local = null;
    var cookie = readFirstTouchCookie();
    var shared = cookie ? fromCookie(cookie) : null;
    var ft = local;
    if (shared && (!local || shared.ts < local.ts)) ft = shared;
    if (!ft && !onAuth) ft = { landing_url: currentUrl(), referrer: externalReferrer(), ts: Date.now() };
    if (ft && ft !== local) write(FIRST_TOUCH_KEY, ft);
    if (!ft) { try { localStorage.removeItem(FIRST_TOUCH_KEY); } catch (e) { /* ignore */ } }
    if (ft && !cookie && !onAuth) writeFirstTouchCookie(ft);
    return ft;
  }

  function resolveSession(isPageLoad) {
    var now = Date.now();
    var current = read(SESSION_KEY);
    var url = currentUrl();
    var onAuth = isAuthRoute(window.location.pathname);
    var ref = isPageLoad && !onAuth ? externalReferrer() : '';
    var expired = !current || now - current.last > SESSION_TIMEOUT_MS;
    var newSource = isPageLoad && current && (
      (!onAuth && hasCampaign(url) && campaignKey(url) !== campaignKey(current.landing_url)) ||
      (ref !== '' && ref !== current.referrer)
    );
    if (!expired && !newSource && current) return current;
    var session = {
      id: uuid(), started_at: now, last: now, seq: 0,
      landing_url: url, referrer: ref, is_new_visitor: !read(SEEN_KEY)
    };
    write(SEEN_KEY, true);
    write(SESSION_KEY, session);
    enqueue('session_start', 'session_start', {}, session);
    return session;
  }

  function enqueue(event, type, fields, session) {
    var s = session || resolveSession(false);
    s.last = Date.now();
    s.seq += 1;
    write(SESSION_KEY, s);
    var item = {
      event_id: uuid(), event: event, type: type, ts: Date.now(), seq: s.seq,
      url: currentUrl(), path: window.location.pathname, title: document.title,
      page_view_id: page ? page.id : ''
    };
    if (userId) item.user_id = userId;
    for (var k in fields) if (Object.prototype.hasOwnProperty.call(fields, k)) item[k] = fields[k];
    queue.push(item);
    if (queue.length >= MAX_QUEUE) flush(false);
  }

  function payload(events) {
    var session = read(SESSION_KEY);
    var firstTouch = read(FIRST_TOUCH_KEY);
    var nav = navigator;
    return JSON.stringify({
      sent_at: Date.now(),
      context: {
        screen_width: window.screen && window.screen.width,
        screen_height: window.screen && window.screen.height,
        pixel_ratio: window.devicePixelRatio,
        language: nav.language,
        timezone: (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return ''; } }()),
        connection_type: (nav.connection && nav.connection.effectiveType) || '',
        cpu_cores: nav.hardwareConcurrency,
        device_memory: nav.deviceMemory,
        touch_points: nav.maxTouchPoints,
        app_version: '', // never 'guf' (reserved for the GUF client)
        sdk_version: SDK_VERSION,
        visitor_id: visitorId(),
        session_id: session ? session.id : '',
        user_id: userId,
        is_new_visitor: session ? !!session.is_new_visitor : false,
        viewport_width: window.innerWidth,
        viewport_height: window.innerHeight,
        color_scheme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
        session: session ? { landing_url: session.landing_url, referrer: session.referrer, started_at: session.started_at } : undefined,
        first_touch: firstTouch || undefined
      },
      events: events
    });
  }

  function flush(useBeacon) {
    if (!queue.length) return;
    var body = payload(queue.splice(0, queue.length));
    var url = ENDPOINT + '/v1/track';
    // text/plain avoids a CORS preflight and is the only type sendBeacon allows.
    if (useBeacon && navigator.sendBeacon) {
      try { if (navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }))) return; } catch (e) { /* fall back to fetch */ }
    }
    if (typeof fetch !== 'function') return;
    fetch(url, {
      method: 'POST', body: body, keepalive: body.length < 60000,
      headers: { 'Content-Type': 'text/plain' }, credentials: 'omit'
    }).catch(function () { /* analytics must never affect reading */ });
  }

  function scrollDepth() {
    var doc = document.documentElement;
    var height = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0);
    if (height <= window.innerHeight) return 100;
    return Math.min(100, Math.round(((window.scrollY + window.innerHeight) / height) * 100));
  }

  function startPage() {
    var now = Date.now();
    page = {
      id: uuid(), path: window.location.pathname, url: currentUrl(), title: document.title,
      startedAt: now, visibleMs: 0, visibleSince: document.visibilityState === 'visible' ? now : null,
      maxScroll: 0, ended: false
    };
    var prev = '';
    try {
      var ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.host === window.location.host) prev = ref.pathname;
    } catch (e) { /* ignore */ }
    enqueue('page_view', 'page_view', { prev_path: prev, page_view_id: page.id });
  }

  function endPage() {
    if (!page || page.ended) return;
    var now = Date.now();
    page.ended = true;
    enqueue('page_leave', 'page_leave', {
      url: page.url, path: page.path, title: page.title, page_view_id: page.id,
      duration_ms: now - page.startedAt,
      engaged_ms: page.visibleMs + (page.visibleSince !== null ? now - page.visibleSince : 0),
      scroll_depth: Math.max(page.maxScroll, scrollDepth())
    });
  }

  function onClick(event) {
    var target = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!target) return;
    var href = target.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || /^javascript:/i.test(href)) return;
    var full = '';
    var outbound = false;
    try {
      var u = new URL(href, window.location.href);
      full = u.origin + u.pathname;
      outbound = /^https?:$/.test(u.protocol) && u.host !== window.location.host;
    } catch (e) { return; }
    var text = (target.getAttribute('aria-label') || target.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    enqueue(outbound ? 'outbound_click' : 'click', 'click', {
      element_tag: 'a', element_text: /@|\d{6,}/.test(text) ? '' : text,
      element_id: target.id || '', element_selector: '', element_href: full,
      is_outbound: outbound ? 1 : 0, track_id: (target.dataset && target.dataset.track) || ''
    });
  }

  userId = read(USER_KEY) || '';
  ensureFirstTouch();
  resolveSession(true);
  startPage();

  document.addEventListener('click', onClick, true);
  window.addEventListener('scroll', function () {
    if (page) page.maxScroll = Math.max(page.maxScroll, scrollDepth());
  }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    if (!page) return;
    if (document.visibilityState === 'hidden') {
      if (page.visibleSince !== null) page.visibleMs += Date.now() - page.visibleSince;
      page.visibleSince = null;
      flush(true);
    } else {
      page.visibleSince = Date.now();
      resolveSession(false);
    }
  });
  window.addEventListener('pagehide', function () { endPage(); flush(true); });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) { resolveSession(true); startPage(); }
  });
  setInterval(function () { flush(false); }, FLUSH_INTERVAL_MS);
  // Send the landing page view promptly so short visits are still counted.
  flush(false);
}());
