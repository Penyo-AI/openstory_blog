/* Plot Party News "Production Kit" card (/page/news/<issue>).
 *
 * VitePress runs in MPA mode (no hydration), so this plain deferred script
 * - loads the issue's kit into the hidden card when news.ts has none:
 *   GET /api/v2/studio/templates/by-issue/<slug> (openstory_backend
 *   app_v2/api/studio_template), which falls back to the default kit;
 * - opens the Studio from the card's button and reports `news_cta_click`.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__plotPartyNewsKit) return;
  window.__plotPartyNewsKit = true;

  function bind(card) {
    var button = card.querySelector('button');
    button.addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'news_cta_click', {
          cta: 'production_kit',
          issue_slug: card.getAttribute('data-issue'),
          template: button.getAttribute('data-template'),
          transport_type: 'beacon'
        });
      }
      window.location.href = button.getAttribute('data-href');
    });
  }

  function show(card, kit) {
    card.querySelector('.news-production-kit__badge').textContent = kit.badge;
    card.querySelector('h2').textContent = kit.title;
    card.querySelector('.news-production-kit__description').textContent = kit.description;
    var list = card.querySelector('ul');
    kit.bullets.forEach(function (text) {
      var item = document.createElement('li');
      item.textContent = text;
      list.appendChild(item);
    });
    var button = card.querySelector('button');
    button.textContent = kit.ctaText;
    button.setAttribute('data-template', kit.slug);
    // Same link as productionKitHref() in .vitepress/theme/data/news.ts.
    button.setAttribute('data-href', '/studio?' + new URLSearchParams({
      template: kit.slug,
      utm_source: 'news_page',
      utm_medium: 'web',
      utm_campaign: card.getAttribute('data-issue')
    }));
    // The card replaces the generic Studio link in "Related".
    document.querySelectorAll('.news-related a[href$="plotparty.ai/home"]').forEach(function (link) {
      link.parentNode.hidden = true;
    });
    card.hidden = false;
  }

  function init() {
    var card = document.querySelector('[data-production-kit]');
    if (!card) return;
    bind(card);
    var api = card.getAttribute('data-api');
    if (!api) return;
    fetch(api)
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (body) {
        var kit = body && body.data;
        if (kit && kit.slug && Array.isArray(kit.bullets)) show(card, kit);
      })
      .catch(function () { /* No card: the page is complete without it. */ });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
