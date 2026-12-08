/* Plot Party News email signup (/page/news, issues and topic pages).
 *
 * VitePress runs in MPA mode (no hydration), so this plain deferred script
 * submits every form[data-news-subscribe] as JSON to
 * POST /api/v2/newsletter/subscribe (openstory_backend app_v2/api/newsletter)
 * and shows success / already-subscribed / error inline.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__plotPartyNewsSubscribe) return;
  window.__plotPartyNewsSubscribe = true;

  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  function setStatus(el, state, text) {
    if (!el) return;
    el.hidden = false;
    el.setAttribute('data-state', state);
    el.textContent = text;
  }

  function bind(form) {
    var status = form.parentNode && form.parentNode.querySelector('.news-subscribe__status');
    var button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var email = (form.elements.email.value || '').trim();
      if (!EMAIL_RE.test(email)) {
        setStatus(status, 'error', 'Please enter a valid email address.');
        form.elements.email.focus();
        return;
      }
      button.disabled = true;
      setStatus(status, 'pending', 'Subscribing…');
      fetch(form.getAttribute('action'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          source: form.getAttribute('data-source') || 'news',
          page_url: window.location.href.split('#')[0],
          website: form.elements.website ? form.elements.website.value : ''
        })
      })
        .then(function (res) {
          return res.json().catch(function () { return null; }).then(function (body) {
            return { ok: res.ok, body: body };
          });
        })
        .then(function (result) {
          var body = result.body || {};
          if (!result.ok || body.code !== 200) {
            setStatus(status, 'error', body.msg || body.message || 'Something went wrong. Please try again.');
            return;
          }
          if (body.data && body.data.status === 'already_subscribed') {
            setStatus(status, 'success', 'You’re already subscribed — see you in your inbox.');
          } else {
            setStatus(status, 'success', 'You’re in. The next Plot Party News lands in your inbox.');
            form.reset();
          }
        })
        .catch(function () {
          setStatus(status, 'error', 'Network error. Please try again.');
        })
        .then(function () {
          button.disabled = false;
        });
    });
  }

  function init() {
    var forms = document.querySelectorAll('form[data-news-subscribe]');
    for (var i = 0; i < forms.length; i++) bind(forms[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
