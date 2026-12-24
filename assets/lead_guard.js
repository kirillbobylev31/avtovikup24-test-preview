/* Antispam helper for static/legacy forms: adds a honeypot field and a signed time token to every POST form. */
(function () {
  function addFields(token) {
    var forms = document.getElementsByTagName('form');
    for (var i = 0; i < forms.length; i++) {
      var f = forms[i];
      if (!f.method || f.method.toLowerCase() !== 'post') continue;
      if (f.getAttribute('data-lg') === '1') continue;
      f.setAttribute('data-lg', '1');
      var box = document.createElement('div');
      box.setAttribute('aria-hidden', 'true');
      box.style.cssText = 'position:absolute!important;left:-9999px!important;top:auto!important;width:1px!important;height:1px!important;overflow:hidden!important;';
      var hp = document.createElement('input');
      hp.type = 'text'; hp.name = 'lg_hp'; hp.value = ''; hp.tabIndex = -1; hp.setAttribute('autocomplete', 'off');
      box.appendChild(hp);
      var t = document.createElement('input');
      t.type = 'hidden'; t.name = 'lg_t'; t.value = token;
      f.appendChild(box); f.appendChild(t);
    }
  }
  function run() {
    var x = new XMLHttpRequest();
    x.open('GET', '/lead_token.php?_=' + new Date().getTime(), true);
    x.onreadystatechange = function () {
      if (x.readyState === 4 && x.status === 200) {
        var tok = (x.responseText || '').replace(/\s+/g, '');
        if (/^\d{9,11}\.[0-9a-f]{24}$/.test(tok)) {
          addFields(tok);
          // forms that are cloned/created later (modal windows)
          setTimeout(function () { addFields(tok); }, 1500);
          setTimeout(function () { addFields(tok); }, 5000);
        }
      }
    };
    x.send(null);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
