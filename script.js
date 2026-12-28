/* =========================================================
   林深 LIN SHEN — 作品集交互
   纯原生 JS：主题切换 / 移动导航 / 滚动显隐 / 作品筛选 / 案例弹窗
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------------------------------------------------------
     1. 主题切换（浅色 / 深色）
     --------------------------------------------------------- */
  var THEME_KEY = 'portfolio-theme';
  var themeToggle = document.querySelector('[data-theme-toggle]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#12110f' : '#f3eee4');
    }
    if (themeToggle) {
      var isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? '切换到浅色模式' : '切换到深色模式');
    }
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) { /* 忽略隐私模式下的存储错误 */ }
    });
  }

  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemThemeChange = function (event) {
    if (!getStoredTheme()) {
      applyTheme(event.matches ? 'dark' : 'light');
    }
  };
  if (typeof systemTheme.addEventListener === 'function') {
    systemTheme.addEventListener('change', onSystemThemeChange);
  } else if (typeof systemTheme.addListener === 'function') {
    systemTheme.addListener(onSystemThemeChange);
  }

  /* ---------------------------------------------------------
     2. 顶部导航：滚动状态 / 移动端菜单 / 当前区块高亮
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
      if (window.innerWidth > 960 && primaryNav.classList.contains('is-open')) {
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

  if ('IntersectionObserver' in window && navSections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    );
    navSections.forEach(function (section) {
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
     3. 滚动显隐动画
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
     4. 作品筛选
     --------------------------------------------------------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var workGrid = document.getElementById('work-grid');
  var projectCards = workGrid
    ? Array.prototype.slice.call(workGrid.querySelectorAll('.project-card'))
    : [];
  var filterStatus = document.getElementById('filter-status');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.dataset.filter || 'all';
      var visibleCount = 0;

      filterButtons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn === button));
      });

      projectCards.forEach(function (card) {
        var categories = (card.dataset.categories || '').split(/\s+/);
        var show = filter === 'all' || categories.indexOf(filter) !== -1;
        card.hidden = !show;

        if (show) {
          visibleCount += 1;
          if (
            card.classList.contains('is-visible') &&
            !reduceMotion.matches &&
            typeof card.animate === 'function'
          ) {
            card.animate(
              [
                { opacity: 0, transform: 'translateY(20px)' },
                { opacity: 1, transform: 'none' }
              ],
              {
                duration: 560,
                delay: Math.min(visibleCount - 1, 3) * 70,
                easing: 'cubic-bezier(.22, 1, .36, 1)',
                fill: 'backwards'
              }
            );
          }
        }
      });

      if (workGrid) {
        workGrid.classList.toggle('is-filtered', filter !== 'all');
        workGrid.classList.toggle('is-single', visibleCount === 1);
      }
      if (filterStatus) {
        filterStatus.textContent = '已显示 ' + visibleCount + ' 个项目';
      }
    });
  });

  /* ---------------------------------------------------------
     5. 案例详情弹窗
     --------------------------------------------------------- */
  var PROJECTS = {
    shanye: {
      index: '01',
      ratio: 'wide',
      meta: '品牌视觉 · 数据可视化 — 2026',
      title: '山野气象',
      en: 'Shanye Weather — 气候数据平台',
      lead: '把 40 年的气象观测记录，变成每个人都能读懂的天气。为独立气象研究团队重塑品牌，并设计一套会讲故事的数据可视化语言。',
      facts: [
        ['角色', '品牌设计 / 视觉开发'],
        ['周期', '8 周 · 2026'],
        ['领域', '气候研究 · 公共信息'],
        ['交付', '品牌识别 / 数据可视化 / 官网']
      ],
      challenge: '团队积累了 40 年、超过 120 万条观测数据，但公众看到的只是一张密密麻麻的表格。他们需要的不只是「好看一点」，而是一套能把专业信息翻译成日常语言的视觉系统，同时让研究人员自己也能高效维护。',
      approach: '我们从「山野里的一天」出发，把日出、云层和地形抽象成太阳、等高线与层叠山脊，构成可延展的品牌图形。数据层则建立了一套模块化图表规范：同一套颜色与层级，可以覆盖实时观测、历史趋势和极端天气预警。',
      results: [
        ['+68%', '网站平均停留时长'],
        ['12 套', '可复用数据图表组件'],
        ['3.2 万', '上线首月独立访问']
      ]
    },
    form: {
      index: '02',
      ratio: 'tall',
      meta: '产品体验 · 移动应用 — 2026',
      title: '浮光 FORM',
      en: 'FORM — 为独立创作者而生的日程与灵感工具',
      lead: '一款为独立创作者设计的日程与灵感捕捉工具。用克制的界面和有温度的动效，让专注重新变得轻盈。',
      facts: [
        ['角色', '产品设计 / 动效原型'],
        ['周期', '12 周 · 2026'],
        ['领域', '效率工具 · 创作者经济'],
        ['交付', '用户研究 / 信息架构 / 动效']
      ],
      challenge: '市面上的效率工具越做越重：任务、看板、打卡、番茄钟全部挤在一个屏幕里，反而制造了更多焦虑。团队希望做一款「有呼吸感」的工具，让创作者愿意每天打开，却不会被功能淹没。',
      approach: '我们把核心体验收敛为三个动作：捕捉、专注、回顾。首页只保留当下最重要的一个专注目标和两条待办；灵感通过一个轻量入口随时收集，不打断当前节奏。动效全部服务于空间关系——卡片如何让位、状态如何过渡，而不是为了炫技。',
      results: [
        ['4.9', 'App Store 用户评分'],
        ['12 万+', '上线半年下载量'],
        ['+38%', '次日留存提升']
      ]
    },
    zili: {
      index: '03',
      ratio: 'tall',
      meta: '编辑设计 · 网站开发 — 2025',
      title: '字里行间',
      en: 'Between the Lines — 城市独立书店的线上阅读空间',
      lead: '为城市独立书店打造的线上阅读空间，用纸张般的层次与动态排版，让每一次翻页都像一次停留。',
      facts: [
        ['角色', '艺术指导 / 前端开发'],
        ['周期', '6 周 · 2025'],
        ['领域', '文化零售 · 独立书店'],
        ['交付', '编辑系统 / 视觉识别 / 网站开发']
      ],
      challenge: '这家开了七年的独立书店想做线上书店，但不想做成又一个商品列表。他们希望网站延续店里那种「可以慢慢逛」的气质，同时让读者能顺畅地发现新书、查看书摘并完成购买。',
      approach: '视觉上以「纸、字、印章」为线索：暖纸色打底，巨大的汉字作为每一期的视觉主角，红色印章用来标记栏目与期数。排版系统支持丰富的编辑专题；技术上用手写的响应式布局与细腻的滚动节奏，让长页面读起来有呼吸。',
      results: [
        ['2.4×', '线上购书转化率'],
        ['18 家', '设计与文化媒体报道'],
        ['0.8s', '移动端首屏加载']
      ]
    },
    n30: {
      index: '04',
      ratio: 'wide',
      meta: '创意开发 · 交互叙事 — 2025',
      title: '北纬 30°',
      en: 'N30° Journey — 沿纬线展开的数字地理志',
      lead: '沿北纬 30° 展开的数字地理志，以滚动叙事串联 12 座城市的声景、影像与口述记忆。',
      facts: [
        ['角色', '创意开发 / 视觉设计'],
        ['周期', '10 周 · 2025'],
        ['领域', '数字人文 · 文化展览'],
        ['交付', '概念策划 / 交互叙事 / 前端开发']
      ],
      challenge: '北纬 30° 横跨四大文明古国，也穿过高原、沙漠与盆地。策展团队收集了大量口述史与现场录音，需要一个线上载体，把这些碎片织成一条可探索的路径，而不是做成堆满内容的电子画册。',
      approach: '我们以一张「会呼吸的地图」作为主界面：等高线随滚动缓慢漂移，橙色虚线将城市节点依次点亮。每到一个章节，环境声景、摄影与口述文字按节奏浮现；在移动端则改为纵向漫游，保证触屏上的叙事连贯。',
      results: [
        ['50 万+', '上线首月页面浏览'],
        ['12 座', '城市章节与声景档案'],
        ['9 国', '主要访问来源地区']
      ]
    }
  };

  var dialog = document.getElementById('project-dialog');
  var lastTrigger = null;
  var suppressFocusRestore = false;

  function openProjectDialog(id, trigger) {
    if (!dialog) return;
    var data = PROJECTS[id];
    if (!data) return;

    lastTrigger = trigger || null;
    suppressFocusRestore = false;

    var indexEl = dialog.querySelector('#dialog-index');
    var metaEl = dialog.querySelector('#dialog-meta');
    var titleEl = dialog.querySelector('#dialog-title');
    var enEl = dialog.querySelector('#dialog-en');
    var leadEl = dialog.querySelector('#dialog-lead');
    var factsEl = dialog.querySelector('#dialog-facts');
    var challengeEl = dialog.querySelector('#dialog-challenge');
    var approachEl = dialog.querySelector('#dialog-approach');
    var resultsEl = dialog.querySelector('#dialog-results');
    var visualEl = dialog.querySelector('[data-dialog-visual]');

    if (indexEl) indexEl.textContent = data.index;
    if (metaEl) metaEl.textContent = data.meta;
    if (titleEl) titleEl.textContent = data.title;
    if (enEl) enEl.textContent = data.en;
    if (leadEl) leadEl.textContent = data.lead;
    if (challengeEl) challengeEl.textContent = data.challenge;
    if (approachEl) approachEl.textContent = data.approach;

    if (visualEl) {
      visualEl.replaceChildren();
      visualEl.dataset.ratio = data.ratio || 'wide';
      var sourceSvg = trigger && trigger.closest
        ? trigger.closest('.project-card').querySelector('.project-cover svg')
        : null;
      if (sourceSvg) {
        var cloned = sourceSvg.cloneNode(true);
        cloned.removeAttribute('role');
        cloned.removeAttribute('aria-label');
        cloned.setAttribute('aria-hidden', 'true');
        cloned.setAttribute('focusable', 'false');
        visualEl.appendChild(cloned);
      }
    }

    if (factsEl) {
      factsEl.replaceChildren();
      data.facts.forEach(function (fact) {
        var wrap = document.createElement('div');
        wrap.className = 'dialog-fact';
        var dt = document.createElement('dt');
        var dd = document.createElement('dd');
        dt.textContent = fact[0];
        dd.textContent = fact[1];
        wrap.appendChild(dt);
        wrap.appendChild(dd);
        factsEl.appendChild(wrap);
      });
    }

    if (resultsEl) {
      resultsEl.replaceChildren();
      data.results.forEach(function (item) {
        var li = document.createElement('li');
        var strong = document.createElement('strong');
        var span = document.createElement('span');
        strong.textContent = item[0];
        span.textContent = item[1];
        li.appendChild(strong);
        li.appendChild(span);
        resultsEl.appendChild(li);
      });
    }

    var scroller = dialog.querySelector('.dialog-scroll');
    if (scroller) scroller.scrollTop = 0;

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    root.classList.add('dialog-open');
  }

  function closeProjectDialog(options) {
    if (!dialog || !dialog.open) return;
    if (options && options.restoreFocus === false) {
      suppressFocusRestore = true;
    }
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      handleDialogClosed();
    }
  }

  function handleDialogClosed() {
    root.classList.remove('dialog-open');
    if (!suppressFocusRestore && lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
    suppressFocusRestore = false;
  }

  if (dialog) {
    document.querySelectorAll('[data-project-open]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        openProjectDialog(link.dataset.projectOpen, link);
      });
    });

    dialog.querySelectorAll('[data-dialog-close]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeProjectDialog();
      });
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        closeProjectDialog();
      }
    });

    dialog.addEventListener('close', handleDialogClosed);

    var dialogContactBtn = dialog.querySelector('[data-dialog-contact]');
    if (dialogContactBtn) {
      dialogContactBtn.addEventListener('click', function () {
        var contactSection = document.getElementById('contact');
        closeProjectDialog({ restoreFocus: false });
        if (contactSection) {
          window.setTimeout(function () {
            contactSection.scrollIntoView({
              behavior: reduceMotion.matches ? 'auto' : 'smooth',
              block: 'start'
            });
          }, 60);
        }
      });
    }
  }

  /* ---------------------------------------------------------
     6. 复制邮箱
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
     7. 页脚年份
     --------------------------------------------------------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
