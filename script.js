/* =========================================================
   产品与 UI 设计作品集 · 交互
   原生 JS：导航 / 滚动显隐 / 项目筛选 / 项目介绍弹窗 / 复制邮箱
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
     3. 项目筛选
     --------------------------------------------------------- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var workGrid = document.getElementById('work-grid');
  var projectCards = workGrid
    ? Array.prototype.slice.call(workGrid.querySelectorAll('.project'))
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
                { opacity: 0, transform: 'translateY(18px)' },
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
     4. 项目介绍弹窗
     --------------------------------------------------------- */
  var PROJECTS = {
    habitat: {
      index: '01',
      ratio: '16 / 9',
      meta: '移动应用 · 智能家居 — 2026',
      title: '栖居',
      titleEn: 'Habitat',
      en: 'A calmer way to live with your home.',
      lead: '让全屋设备隐入日常的智能家居 App。我们把 12 类设备的控制，收进三个简单动作里，让家安静地回应用户的生活节奏。',
      facts: [
        ['角色', '产品设计 / UI 设计'],
        ['周期', '10 周 · 2026'],
        ['领域', '智能家居 · 消费科技'],
        ['交付', '用户研究 / 信息架构 / UI 与动效']
      ],
      challenge: '团队此前把设备控制做成一个功能平铺的「遥控器」：设备越多，首页越拥挤，新用户第一次使用时常常找不到想用的功能。我们的目标，是让控制感退到生活后面，让家看起来安静、有序。',
      approach: '我们把首页从「设备列表」改为「生活场景」：回家、离家、观影、睡眠四个场景，配合一块可旋转的温控与灯光卡片。视觉上采用暖白、鼠尾草绿与低对比，减少屏幕在夜晚对眼睛的打扰；动效只用来表达状态变化，而不是装饰。',
      results: [
        ['3.2×', '场景功能使用率'],
        ['+41%', '新用户首周留存'],
        ['4.8', 'App Store 用户评分']
      ]
    },
    moment: {
      index: '02',
      ratio: '4 / 3',
      meta: '网页体验 · 影像管理 — 2025',
      title: '拾光',
      titleEn: 'Moment',
      en: 'A gentle place for the memories you keep.',
      lead: '一个帮家庭整理与重温照片的线上空间，让上万张散落的影像，重新变成可以讲述的记忆。',
      facts: [
        ['角色', 'UI / UX 设计'],
        ['周期', '8 周 · 2025'],
        ['领域', '影像工具 · 家庭用户'],
        ['交付', '用户访谈 / 信息架构 / 响应式设计']
      ],
      challenge: '用户并不缺存照片的地方，缺的是「重新看见」它们的理由。旧方案按日期平铺缩略图，信息过载，用户很少再次翻看。我们需要设计一种更温和的浏览与整理方式，让照片重新成为家庭对话的入口。',
      approach: '我们以「时间线 + 主题相册 + 人物关系」三层结构重组内容，首页只展示一个「今日回忆」与一条可继续整理的时间线。浏览界面采用杂志式留白与大幅影像，弱化工具栏；上传与整理则做成轻量的分步流程，降低操作压力。',
      results: [
        ['+52%', '相册回访率'],
        ['2.1×', '单次浏览时长'],
        ['4.7', '用户满意度评分']
      ]
    },
    qinghe: {
      index: '03',
      ratio: '4 / 5',
      meta: '品牌与网页 · 健康生活方式 — 2025',
      title: '青禾',
      titleEn: 'Qinghe',
      en: 'A gentler rhythm for every day.',
      lead: '为新生活方式品牌「青禾」打造的品牌视觉与官网，把「回归日常节奏」的理念，落到每一次浏览与呼吸之间。',
      facts: [
        ['角色', '视觉设计 / 网页设计'],
        ['周期', '6 周 · 2025'],
        ['领域', '健康生活 · 新消费品牌'],
        ['交付', '品牌识别 / 编辑系统 / 官网设计']
      ],
      challenge: '品牌原有视觉偏向强调功效，与「温和、日常、可持续」的产品理念脱节。官网需要在没有大量产品图的情况下，依然让人感受到品牌的节奏与信任感。',
      approach: '视觉以禾本科植物的生长线条与留白为灵感，选用低饱和的草木绿与米纸色；标题使用克制的衬线字体，正文保持疏朗行距。官网采用章节式滚动，把理念、成分与日常练习分成三段节奏，避免传统电商式的密集陈列。',
      results: [
        ['+64%', '官网平均阅读时长'],
        ['3.4×', '品牌搜索量'],
        ['12 家', '生活方式媒体报道']
      ]
    },
    flow: {
      index: '04',
      ratio: '16 / 10',
      meta: '设计系统 · 协作工具 — 2024',
      title: 'FLOW',
      titleEn: 'Design System',
      en: 'One language for every page and every handoff.',
      lead: '为团队协作产品 FLOW 建立的一套跨平台设计系统，让 40 多个页面拥有一致的语言与更快的交付节奏。',
      facts: [
        ['角色', '设计系统负责人'],
        ['周期', '12 周 · 2024'],
        ['领域', '企业服务 · 团队协作'],
        ['交付', '设计语言 / 组件规范 / 协作流程']
      ],
      challenge: '产品快速扩张后，不同模块的按钮、表单与间距各自为政：同一个操作在不同页面长得不一样，新成员也很难判断该用哪个样式。设计系统需要统一体验，但不能牺牲各业务线的效率。',
      approach: '从色彩、字体、间距、圆角与层级建立最小可用的基础规范，再梳理出 32 个核心组件与 6 种典型页面模板。与研发团队共同制定命名与交付规则，并通过真实业务页面反过来校验组件的覆盖度，而不是做一个孤立的组件库。',
      results: [
        ['32 个', '核心组件与模板'],
        ['−46%', '界面走查问题'],
        ['1.8×', '设计交付速度']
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
    if (titleEl) {
      titleEl.textContent = data.title;
      var titleEn = document.createElement('span');
      titleEn.className = 'en';
      titleEn.textContent = data.titleEn;
      titleEl.appendChild(titleEn);
    }
    if (enEl) enEl.textContent = data.en;
    if (leadEl) leadEl.textContent = data.lead;
    if (challengeEl) challengeEl.textContent = data.challenge;
    if (approachEl) approachEl.textContent = data.approach;

    if (visualEl) {
      visualEl.replaceChildren();
      visualEl.style.aspectRatio = data.ratio || '16 / 9';
      visualEl.classList.toggle('is-portrait', data.ratio === '4 / 5');

      var sourceSvg = trigger && trigger.closest
        ? trigger.closest('.project').querySelector('.project-media svg')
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
        wrap.className = 'case-fact';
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
     5. 复制邮箱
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
     6. 页脚年份
     --------------------------------------------------------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
