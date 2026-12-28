/* =========================================================
   产品与 UI 设计作品集 · 交互
   原生 JS：导航 / 滚动显隐 / 复制邮箱 / 页脚年份
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------
     1. 顶部导航：滚动状态 / 移动端菜单 / 当前区块高亮
     --------------------------------------------------------- */
  var header = document.getElementById('site-header');
  var primaryNav = document.getElementById('primary-nav');
  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function setMenu(open) {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    document.body.classList.toggle('nav-open', open);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      setMenu(!primaryNav.classList.contains('is-open'));
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('click', function (event) {
      if (
        primaryNav.classList.contains('is-open') &&
        !event.target.closest('.primary-nav') &&
        !event.target.closest('.menu-toggle')
      ) {
        setMenu(false);
      }
    });

    window.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && primaryNav.classList.contains('is-open')) {
        setMenu(false);
      }
    });
  }

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var active = Boolean(id) && link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var navSections = navLinks
    .map(function (link) {
      var selector = link.getAttribute('href');
      return selector && selector.charAt(0) === '#' ? document.querySelector(selector) : null;
    })
    .filter(Boolean);

  var observedSections = navSections.slice();
  Array.prototype.slice.call(document.querySelectorAll('[data-nav]')).forEach(function (el) {
    if (observedSections.indexOf(el) === -1) {
      observedSections.push(el);
    }
  });

  if ('IntersectionObserver' in window && observedSections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.dataset.nav || entry.target.id);
          }
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    observedSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    if (window.scrollY < window.innerHeight * 0.45) {
      setActiveNav('');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     2. 滚动显隐
     --------------------------------------------------------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------
     3. 复制邮箱
     --------------------------------------------------------- */
  var copyBtn = document.querySelector('[data-copy-email]');
  var copyTimer = null;

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-1000px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    textarea.remove();
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.dataset.copyEmail || '';
      var label = copyBtn.querySelector('.copy-label');

      function finish(ok) {
        if (label) label.textContent = ok ? '已复制' : '复制失败，请手动复制';
        copyBtn.classList.toggle('is-copied', ok);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          if (label) label.textContent = '复制邮箱';
          copyBtn.classList.remove('is-copied');
        }, 2200);
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(
          function () { finish(true); },
          function () { finish(fallbackCopy(email)); }
        );
      } else {
        finish(fallbackCopy(email));
      }
    });
  }

  /* ---------------------------------------------------------
     4. 页脚年份
     --------------------------------------------------------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
