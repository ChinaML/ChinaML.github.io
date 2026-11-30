(function () {
  var STORAGE_KEY = '9x16_manual_lang';

  function getLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'zh' ? 'zh' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function applyLang(lang, persist) {
    var normalized = lang === 'zh' ? 'zh' : 'en';
    if (normalized === 'zh') {
      document.documentElement.setAttribute('data-lang', 'zh');
      document.documentElement.setAttribute('lang', 'zh-CN');
    } else {
      document.documentElement.removeAttribute('data-lang');
      document.documentElement.setAttribute('lang', 'en');
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {}
    }

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var isTarget = btn.getAttribute('data-set-lang') === normalized;
      btn.classList.toggle('active', isTarget);
      btn.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
    }

    window.dispatchEvent(new CustomEvent('9x16:langchange', { detail: { lang: normalized } }));
  }

  // Apply only if user previously clicked the manual switcher; default is strictly English
  applyLang(getLang(), false);

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(getLang(), false);

    document.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-set-lang]');
      if (!btn) return;
      applyLang(btn.getAttribute('data-set-lang'), true);
    });
  });

  window.__getSiteLang = getLang;
})();
