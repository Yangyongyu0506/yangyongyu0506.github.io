/* ---------------------------------------------------------
   杨涌玉 · 个人主页
   Theme, navigation, scroll reveal, copy-to-clipboard.
   No dependencies.
   --------------------------------------------------------- */
(function () {
  'use strict';

  function tr(key, fallback) {
    try {
      if (window.YYI18N && typeof window.YYI18N.t === 'function') {
        var value = window.YYI18N.t(key);
        if (value) return value;
      }
    } catch (err) { /* translation unavailable */ }
    return fallback;
  }

  var root = document.documentElement;
  var main = document.getElementById('main');
  var header = document.getElementById('site-header');
  var themeButton = document.getElementById('theme-toggle');
  var menuButton = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');
  var toTop = document.getElementById('to-top');
  var progress = document.querySelector('.scroll-progress span');
  var toast = document.getElementById('toast');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  function readStoredTheme() {
    try {
      var value = localStorage.getItem('yy-theme');
      return value === 'dark' || value === 'light' ? value : null;
    } catch (err) {
      return null;
    }
  }

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeButton) {
      var label = theme === 'dark'
        ? tr('ui.theme.toLight', '切换到浅色模式')
        : tr('ui.theme.toDark', '切换到深色模式');
      themeButton.setAttribute('aria-label', label);
      themeButton.setAttribute('title', label);
    }
    if (persist) {
      try {
        localStorage.setItem('yy-theme', theme);
      } catch (err) { /* private mode */ }
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  if (window.matchMedia) {
    var scheme = window.matchMedia('(prefers-color-scheme: dark)');
    var onSchemeChange = function (event) {
      if (!readStoredTheme()) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (scheme.addEventListener) {
      scheme.addEventListener('change', onSchemeChange);
    } else if (scheme.addListener) {
      scheme.addListener(onSchemeChange);
    }
  }

  /* ---------- Mobile navigation ---------- */
  function setMenu(open) {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuButton.setAttribute('aria-label', open
      ? tr('ui.menu.close', '关闭导航菜单')
      : tr('ui.menu.open', '打开导航菜单'));
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileNav.toggleAttribute('inert', !open);
    if (main) main.inert = open;
    if (toTop) toTop.inert = open;
    document.body.classList.toggle('nav-open', open);
  }

  if (menuButton && mobileNav) {
    menuButton.setAttribute('aria-label', menuButton.getAttribute('aria-expanded') === 'true'
      ? tr('ui.menu.close', '关闭导航菜单')
      : tr('ui.menu.open', '打开导航菜单'));
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 1041px)');
    var onDesktop = function (event) {
      if (event.matches) setMenu(false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
    else if (desktop.addListener) desktop.addListener(onDesktop);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
  }

  /* ---------- Scroll state: header, progress, active section ---------- */
  var sectionIds = ['research', 'work', 'open-source', 'experience', 'stack', 'interests', 'contact'];
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav a'));
  var ticking = false;

  function updateScroll() {
    var y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle('is-scrolled', y > 24);

    if (progress) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      doc.style.setProperty('--scroll', ratio.toFixed(4));
    }

    var offset = (header ? header.offsetHeight : 68) + 90;
    var activeId = '';
    for (var i = 0; i < sectionIds.length; i++) {
      var section = document.getElementById(sectionIds[i]);
      if (section && section.getBoundingClientRect().top <= offset) activeId = sectionIds[i];
    }
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
    });

    if (toTop) toTop.classList.toggle('is-visible', y > 760);
    ticking = false;
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  updateScroll();

  /* ---------- Back to top ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Refresh labels after a language change ---------- */
  document.addEventListener('yy:languagechange', function () {
    if (themeButton) applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
    if (menuButton) {
      var open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-label', open
        ? tr('ui.menu.close', '关闭导航菜单')
        : tr('ui.menu.open', '打开导航菜单'));
    }
  });

  /* ---------- Copy email ---------- */
  var copyButton = document.getElementById('copy-email');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var email = copyButton.getAttribute('data-email') || '';
      copyText(email).then(function (ok) {
        if (!ok) {
          showToast(tr('ui.copy.failed', '复制失败，请手动选择邮箱地址'));
          return;
        }
        copyButton.classList.add('is-copied');
        showToast(tr('ui.copy.done', '邮箱已复制'));
        window.setTimeout(function () {
          copyButton.classList.remove('is-copied');
        }, 1800);
      });
    });
  }
})();
