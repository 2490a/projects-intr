/* =========================================================
   个人作品集 · 公共交互
   吸顶导航 / 移动端菜单 / 滚动显隐 / 项目页目录高亮 / 图片预览 / 复制邮箱 / 页脚年份
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 1. 顶部导航与移动端菜单 ---------- */
  var header = document.getElementById('site-header');
  var primaryNav = document.getElementById('primary-nav');
  var menuToggle = document.querySelector('.menu-toggle');

  function setMenu(open) {
    if (!primaryNav || !menuToggle) return;
    primaryNav.classList.toggle('is-open', open);
    if (header) header.classList.toggle('menu-open', open);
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

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    updateTocActive();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. 滚动显隐 ---------- */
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

  /* ---------- 2.1 项目页目录高亮 ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.project-toc a'));
  var tocSections = tocLinks
    .map(function (link) {
      var href = link.getAttribute('href') || '';
      return href.charAt(0) === '#' ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  function setTocActive(id) {
    tocLinks.forEach(function (link) {
      var active = Boolean(id) && link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateTocActive() {
    if (!tocLinks || !tocLinks.length || !tocSections || !tocSections.length) return;

    if (window.scrollY < 180) {
      setTocActive('');
      return;
    }

    var marker = window.innerHeight * 0.34;
    var activeId = '';

    tocSections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) {
        activeId = section.id;
      }
    });

    setTocActive(activeId);
  }

  updateTocActive();

  /* ---------- 2.2 项目页图片点击预览 ---------- */
  var zoomTriggers = Array.prototype.slice.call(document.querySelectorAll('.plate-zoom'));
  var supportsDialog =
    typeof HTMLDialogElement === 'function' &&
    typeof HTMLDialogElement.prototype.showModal === 'function';

  if (zoomTriggers.length && supportsDialog) {
    var gallery = zoomTriggers
      .map(function (trigger) {
        var img = trigger.querySelector('img');
        var figure = trigger.closest('figure');
        var captionEl = figure ? figure.querySelector('figcaption') : null;
        var captionText = captionEl ? captionEl.textContent.replace(/\s+/g, ' ').trim() : '';
        if (!captionText && img) captionText = img.getAttribute('alt') || '';
        return {
          trigger: trigger,
          src: img ? img.getAttribute('src') : '',
          alt: img ? img.getAttribute('alt') || '' : '',
          caption: captionText
        };
      })
      .filter(function (item) {
        return Boolean(item.src);
      });

    if (gallery.length) {
      var lightbox = document.createElement('dialog');
      lightbox.className = 'lightbox';
      lightbox.setAttribute('aria-label', '图片预览');
      lightbox.innerHTML =
        '<div class="lightbox-shell">' +
          '<div class="lightbox-bar">' +
            '<p class="lightbox-count" aria-live="polite"></p>' +
            '<button class="lightbox-close" type="button" aria-label="关闭预览">×</button>' +
          '</div>' +
          '<div class="lightbox-stage">' +
            '<img class="lightbox-image" alt="">' +
          '</div>' +
          '<div class="lightbox-foot">' +
            '<p class="lightbox-caption"></p>' +
            '<div class="lightbox-nav">' +
              '<button class="lightbox-prev" type="button" aria-label="上一张">← 上一张</button>' +
              '<button class="lightbox-next" type="button" aria-label="下一张">下一张 →</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(lightbox);

      var lbImage = lightbox.querySelector('.lightbox-image');
      var lbCaption = lightbox.querySelector('.lightbox-caption');
      var lbCount = lightbox.querySelector('.lightbox-count');
      var lbClose = lightbox.querySelector('.lightbox-close');
      var lbPrev = lightbox.querySelector('.lightbox-prev');
      var lbNext = lightbox.querySelector('.lightbox-next');
      var lbIndex = 0;
      var lastTrigger = null;

      if (gallery.length < 2) lightbox.classList.add('is-single');

      function renderLightbox() {
        var item = gallery[lbIndex];
        lbImage.src = item.src;
        lbImage.alt = item.alt;
        lbCaption.textContent = item.caption;
        lbCount.textContent = lbIndex + 1 + ' / ' + gallery.length;
      }

      function closeLightbox() {
        if (lightbox.open) lightbox.close();
      }

      function stepLightbox(delta) {
        if (gallery.length < 2) return;
        lbIndex = (lbIndex + delta + gallery.length) % gallery.length;
        renderLightbox();
      }

      gallery.forEach(function (item, index) {
        item.trigger.addEventListener('click', function () {
          lbIndex = index;
          lastTrigger = item.trigger;
          renderLightbox();
          lightbox.showModal();
          document.documentElement.classList.add('lightbox-open');
          lbClose.focus();
        });
      });

      lbClose.addEventListener('click', closeLightbox);
      lbPrev.addEventListener('click', function () {
        stepLightbox(-1);
      });
      lbNext.addEventListener('click', function () {
        stepLightbox(1);
      });

      lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
      });

      lightbox.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepLightbox(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepLightbox(1);
        }
      });

      lightbox.addEventListener('close', function () {
        document.documentElement.classList.remove('lightbox-open');
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus();
        }
      });
    }
  }

  /* ---------- 3. 复制邮箱 ---------- */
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

  /* ---------- 4. 页脚年份 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
