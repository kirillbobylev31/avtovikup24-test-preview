/* Invisible Yandex SmartCaptcha glue. Loaded only when keys are configured (see footer.php).
   - every real <form> that has the lg_t field gets a fresh token (field "smart-token") before it is submitted;
   - fetch() to /send_application.php and $.ajax() to /calculator/ajax*.php get the token automatically. */
(function () {
  var KEY = window.LG_SMART_KEY;
  if (!KEY) return;
  var wid = null, pending = null, holder = null, ready = false, waiters = [];

  window.lgSmartReady = function () { ready = true; init(); };

  function init() {
    if (wid !== null || !window.smartCaptcha || !document.body) return;
    holder = document.createElement('div');
    holder.style.cssText = 'position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;';
    document.body.appendChild(holder);
    wid = window.smartCaptcha.render(holder, {
      sitekey: KEY, invisible: true, hl: 'ru', hideShield: true,
      callback: function (token) { var cb = pending; pending = null; if (cb) cb(token); }
    });
    try {
      window.smartCaptcha.subscribe(wid, 'challenge-hidden', function () {
        setTimeout(function () { var cb = pending; pending = null; if (cb) cb(null); }, 600);
      });
    } catch (e) {}
    var w = waiters; waiters = []; for (var i = 0; i < w.length; i++) getToken(w[i]);
  }

  function getToken(cb) {
    if (wid === null) {
      if (window.smartCaptcha && document.body) { init(); }
      if (wid === null) {
        waiters.push(cb);
        setTimeout(function () { var k = waiters.indexOf(cb); if (k !== -1) { waiters.splice(k, 1); cb('', 'load'); } }, 10000);
        return;
      }
    }
    var done = false;
    pending = function (t) { if (!done) { done = true; cb(t); } };
    setTimeout(function () { if (!done) { done = true; pending = null; cb('', 'timeout'); } }, 60000);
    try { window.smartCaptcha.reset(wid); } catch (e) {}
    window.smartCaptcha.execute(wid);
  }
  window.lgSmartToken = getToken;

  function addNotes() {
    var forms = document.querySelectorAll('form');
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      if (f.__lgNote || !f.querySelector('input[name="lg_t"]')) continue;
      f.__lgNote = true;
      var d = document.createElement('div');
      d.className = 'lg-smart-note';
      d.style.cssText = 'font-size:11px;line-height:1.3;opacity:.6;margin:8px 0 0;clear:both;';
      d.innerHTML = '\u0417\u0430\u0449\u0438\u0449\u0435\u043d\u043e Yandex SmartCaptcha. <a href="https://yandex.ru/legal/smartcaptcha_notice/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;">\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0438 \u0434\u0430\u043d\u043d\u044b\u0445</a>';
      f.appendChild(d);
    }
  }
  document.addEventListener('DOMContentLoaded', addNotes);
  window.addEventListener('load', addNotes);
  setInterval(addNotes, 3000);

  function setField(f, tok, name) {
    name = name || 'smart-token';
    var i = f.querySelector('input[name="' + name + '"]');
    if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = name; f.appendChild(i); }
    i.value = tok;
  }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.querySelector || !f.querySelector('input[name="lg_t"]')) return;
    if (f.__lgPass) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (f.__lgWait) return; /* LMAC-14: token is already being fetched, ignore repeated taps (no 9 duplicate POSTs) */
    f.__lgWait = true;
    var btn = f.querySelector('[type="submit"]');
    var wasDis = btn ? btn.disabled : false;
    if (btn) btn.disabled = true;
    getToken(function (tok, why) {
      f.__lgWait = false;
      if (btn) btn.disabled = wasDis;
      if (tok === null) return; /* challenge dismissed: stay on the form, user can retry */
      setField(f, tok);
      setField(f, why || '', 'smart-fail'); /* 'load'/'timeout' only when the captcha script did not load / answer */
      f.__lgPass = true;
      if (btn && btn.click) btn.click(); else if (f.requestSubmit) f.requestSubmit(); else f.submit();
      setTimeout(function () { f.__lgPass = false; }, 800);
    });
  }, true);

  var of = window.fetch;
  if (of) {
    window.fetch = function (u, o) {
      if (typeof u === 'string' && u.indexOf('/send_application.php') !== -1 && o && window.FormData && o.body instanceof FormData && !o.body.get('smart-token')) {
        return new Promise(function (res, rej) { getToken(function (t, why) { if (t === null) { rej(new Error('captcha dismissed')); return; } o.body.append('smart-token', t); if (why) o.body.append('smart-fail', why); of(u, o).then(res, rej); }); });
      }
      return of.apply(this, arguments);
    };
  }

  function patchJq() {
    var $ = window.jQuery;
    if (!$ || $.__lgSmart) return;
    $.__lgSmart = 1;
    var oa = $.ajax;
    $.ajax = function (a) {
      if (a && typeof a === 'object' && a.url && /\/calculator\/ajax1?\.php/.test(a.url) && a.data && typeof a.data === 'object' && !a.data['smart-token']) {
        var self = this, args = arguments;
        getToken(function (t, why) { if (t === null) { if (a.error) { try { a.error.call(a.context || a, {}, 'error', 'captcha dismissed'); } catch (e) {} } return; } a.data['smart-token'] = t; if (why) a.data['smart-fail'] = why; oa.apply(self, args); });
        return {};
      }
      return oa.apply(this, arguments);
    };
  }
  patchJq();
  document.addEventListener('DOMContentLoaded', patchJq);
  window.addEventListener('load', patchJq);
  if (window.smartCaptcha) init();
})();
