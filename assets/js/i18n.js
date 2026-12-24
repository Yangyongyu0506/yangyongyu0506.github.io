/* ---------------------------------------------------------
   Language switching: zh / en / de
   Chinese is the default and is captured from the static HTML.
   English and German come from assets/js/i18n-data.js.
   --------------------------------------------------------- */
(function () {
  'use strict';

  var root = document.documentElement;
  var data = window.YY_I18N || {};
  var dom = { en: data.en || {}, de: data.de || {} };
  var ui = data.ui || { zh: {}, en: {}, de: {} };
  var supported = ['zh', 'en', 'de'];

  var current = root.dataset.lang;
  if (supported.indexOf(current) === -1) {
    try {
      var stored = localStorage.getItem('yy-lang');
      if (supported.indexOf(stored) !== -1) current = stored;
    } catch (err) { /* private mode */ }
  }
  if (supported.indexOf(current) === -1) current = 'zh';

  var zhDom = {};
  var zhAria = {};
  var zhTitle = {};
  var zhContent = {};
  var menuOpen = false;
  var langButton = document.getElementById('lang-button');
  var langMenu = document.getElementById('lang-menu');

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function capture() {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      if (!key || has(zhDom, key)) continue;
      zhDom[key] = el.tagName === 'TITLE' ? el.textContent : el.innerHTML;
    }
    var attrs = [
      ['data-i18n-aria-label', zhAria, 'aria-label'],
      ['data-i18n-title', zhTitle, 'title'],
      ['data-i18n-content', zhContent, 'content'],
    ];
    attrs.forEach(function (group) {
      var list = document.querySelectorAll('[' + group[0] + ']');
      for (var j = 0; j < list.length; j++) {
        var node = list[j];
        var k = node.getAttribute(group[0]);
        if (!k || has(group[1], k)) continue;
        group[1][k] = node.getAttribute(group[2]) || '';
      }
    });
  }

  function lookup(key, lang) {
    if (lang === 'zh') {
      if (has(zhDom, key)) return zhDom[key];
      if (ui.zh && has(ui.zh, key)) return ui.zh[key];
      return undefined;
    }
    if (dom[lang] && has(dom[lang], key)) return dom[lang][key];
    if (ui[lang] && has(ui[lang], key)) return ui[lang][key];
    return undefined;
  }

  function lookupAttribute(key, lang, source) {
    if (lang === 'zh') return has(source, key) ? source[key] : undefined;
    if (dom[lang] && has(dom[lang], key)) return dom[lang][key];
    if (ui[lang] && has(ui[lang], key)) return ui[lang][key];
    return has(source, key) ? source[key] : undefined;
  }

  function replaceVars(value, vars) {
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, function (match, name) {
      return has(vars, name) ? vars[name] : match;
    });
  }

  function t(key, vars) {
    var value = lookup(key, current);
    if (value === undefined) return '';
    return replaceVars(value, vars);
  }

  function setCurrent(lang) {
    current = lang;
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : lang;
  }

  function applyLanguage(lang) {
    if (supported.indexOf(lang) === -1) return;
    setCurrent(lang);

    // The display name switches between the Chinese and Latin forms.
    var names = document.querySelectorAll('[data-name]');
    for (var n = 0; n < names.length; n++) {
      names[n].lang = lang === 'zh' ? 'zh-CN' : lang;
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      var value = lookup(key, lang);
      if (value === undefined) continue;
      if (el.tagName === 'TITLE') el.textContent = value;
      else el.innerHTML = value;
    }

    var attrs = [
      ['data-i18n-aria-label', zhAria, 'aria-label'],
      ['data-i18n-title', zhTitle, 'title'],
      ['data-i18n-content', zhContent, 'content'],
    ];
    attrs.forEach(function (group) {
      var list = document.querySelectorAll('[' + group[0] + ']');
      for (var j = 0; j < list.length; j++) {
        var node = list[j];
        var k = node.getAttribute(group[0]);
        var v = lookupAttribute(k, lang, group[1]);
        if (v === undefined) continue;
        node.setAttribute(group[2], v);
      }
    });

    var code = { zh: '中', en: 'EN', de: 'DE' }[lang];
    var codeEl = document.getElementById('lang-current');
    if (codeEl) codeEl.textContent = code;
    if (langButton) {
      var label = t('ui.lang.change', { code: code }) || '语言';
      langButton.setAttribute('aria-label', label);
      langButton.setAttribute('title', label);
      langButton.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    }

    var options = document.querySelectorAll('button[data-lang]');
    for (var o = 0; o < options.length; o++) {
      options[o].setAttribute('aria-current', options[o].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute('aria-current', buttons[b].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }

    root.removeAttribute('data-lang-pending');
    document.dispatchEvent(new CustomEvent('yy:languagechange', { detail: { lang: lang } }));
  }

  function closeMenu(focusButton) {
    if (!langButton || !langMenu) return;
    menuOpen = false;
    langMenu.hidden = true;
    langButton.setAttribute('aria-expanded', 'false');
    if (focusButton) langButton.focus();
  }

  function openMenu() {
    if (!langButton || !langMenu) return;
    menuOpen = true;
    langMenu.hidden = false;
    langButton.setAttribute('aria-expanded', 'true');
  }

  function toggleMenu() {
    if (menuOpen) closeMenu(false);
    else openMenu();
  }

  function setLanguage(lang) {
    if (supported.indexOf(lang) === -1) return;
    try {
      localStorage.setItem('yy-lang', lang);
    } catch (err) { /* private mode */ }
    applyLanguage(lang);
    if (menuOpen) closeMenu(true);
  }

  if (langButton && langMenu) {
    langButton.addEventListener('click', function () {
      toggleMenu();
    });
    langMenu.addEventListener('click', function (event) {
      var option = event.target.closest('button[data-lang]');
      if (option) setLanguage(option.getAttribute('data-lang'));
    });
    document.addEventListener('click', function (event) {
      if (!menuOpen) return;
      if (langMenu.contains(event.target) || langButton.contains(event.target)) return;
      closeMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuOpen) {
        closeMenu(true);
      }
    });
  }

  var plainButtons = document.querySelectorAll('[data-set-lang]');
  for (var i = 0; i < plainButtons.length; i++) {
    (function (button) {
      button.addEventListener('click', function () {
        setLanguage(button.getAttribute('data-set-lang'));
      });
    })(plainButtons[i]);
  }

  capture();
  applyLanguage(current);

  window.YYI18N = {
    t: t,
    getLang: function () { return current; },
    setLang: setLanguage,
    apply: applyLanguage
  };
})();
