/* =========================================================
   产品与 UI 设计作品集 · 交互
   原生 JS：导航 / 滚动显隐 / 项目介绍弹窗 / 复制邮箱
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
     3. 项目介绍弹窗
     --------------------------------------------------------- */
  var PROJECTS = {
    zhiyu: {
      index: '01',
      meta: '知识管理 · AI 应用 — 2026',
      title: '知屿',
      titleEn: 'Zhiyu',
      en: 'A personal knowledge workspace, with an AI companion.',
      lead: '一套面向个人知识管理与内容创作的全栈平台。文章、书籍、思维导图、文件与 AI 智能问答共享同一套知识体系，从资料沉淀、目录整理、内容检索到专注写作与智能辅助，形成连贯的工作流。',
      facts: [
        ['角色', '产品设计 / 界面设计'],
        ['时间', '2026 · 持续迭代'],
        ['领域', '个人知识管理 · AI 应用'],
        ['组成', '前台工作台 / 管理后台 / 智能体服务']
      ],
      cover: {
        src: 'assets/projects/zhiyu/home.png',
        alt: '知屿首页工作台界面：快捷入口、内容统计、最近更新与本周活跃'
      },
      gallery: [
        {
          src: 'assets/projects/zhiyu/directories.png',
          alt: '知屿知识库界面：左侧目录树与右侧内容卡片',
          caption: '知识库 — 按层级展开目录树，统一管理文章、书籍、思维导图与文件。'
        },
        {
          src: 'assets/projects/zhiyu/article-editor.png',
          alt: '知屿文章工作台界面：正文编辑、大纲与版本记录',
          caption: '文章工作台 — 正文编辑、大纲定位与版本记录，提供专注的写作环境。'
        },
        {
          src: 'assets/projects/zhiyu/ai.png',
          alt: '知屿知识问答界面：回答附带引用来源与检索信息',
          caption: '知识问答 — 基于个人知识库的 RAG 回答，附带可追溯的引用来源。'
        }
      ],
      challenge: '知识常常散落在文章、书籍、文件和导图里，工具之间彼此割裂：记录了很多，却很难在需要时被重新找到、理解和继续使用。知屿想解决的，是让资料从「存下来」真正走向「用起来」，同时保持 AI 写操作的可控与可追溯。',
      approach: '以统一知识库为底座，把文章、书籍、思维导图、文件与知识问答放进同一个工作流。首页提供快捷入口与内容总览，知识库用目录树和统一卡片组织内容，写作工作台支持专注编辑、版本与大纲；AI 侧通过 RAG 检索并展示引用来源，把修改类操作做成「待确认产物」，由用户决定应用或丢弃，避免静默修改知识库。',
      results: [
        ['4 类', '知识内容统一管理'],
        ['5 类', '专用智能体与助手'],
        ['3 端', '前台 / 后台 / 智能体服务']
      ],
      repo: 'https://gitee.com/xinshan/zhiyu.git'
    },
    'easy-agent': {
      index: '02',
      meta: 'AI 编程工具 · Agent Runtime — 2026',
      title: 'easy-agent',
      titleEn: 'AI Coding Agent',
      en: 'A terminal-first coding agent, built for real engineering tasks.',
      lead: '终端里的 AI 编程 Agent：在全屏 TUI 中读写代码、执行命令、运行测试，并在敏感操作前请求确认；同时提供服务化的 Agent Runtime 服务池与内部管理台。',
      facts: [
        ['角色', '产品设计 / 界面设计'],
        ['时间', '2026 · 持续迭代'],
        ['领域', 'AI 编程工具 · Agent Runtime'],
        ['形态', '终端 TUI / Runtime 服务池 / Web 管理台']
      ],
      cover: {
        src: 'assets/projects/easy-agent/cover.svg',
        alt: 'easy-agent 项目封面：任务对话、权限审批、Agent Runtime 服务池与管理台示意'
      },
      gallery: [
        {
          src: 'assets/projects/easy-agent/tui-preview.svg',
          alt: 'easy-agent 全屏 TUI 界面示意：对话、工具卡片、审批与提问面板',
          caption: '全屏 TUI — 流式对话、工具卡片、推理折叠，以及审批与提问面板。'
        },
        {
          src: 'assets/projects/easy-agent/admin-console.svg',
          alt: 'easy-agent 内部管理台示意：任务列表、审批与事件流',
          caption: '内部管理台 — 任务提交与追踪、审批处理、运行时状态与事件流。'
        }
      ],
      challenge: '通用对话模型能给出代码，却很难可靠地完成真实的软件工程任务：它需要理解项目上下文、按步骤使用工具、在改动文件前获得许可，并让长任务的过程可追踪、可恢复。',
      approach: '把执行过程拆成清晰可控的回合：模型规划、工具调用、权限评估与用户确认。提供 build / plan / yolo 三种模式，敏感操作先请求确认；通过子代理并行、上下文自动压缩与旧工具输出裁剪支撑长任务。同一执行内核既运行在本地全屏 TUI，也以无状态 Runtime 服务池对外提供 HTTP/SSE 接口，并配有 Web 管理台查看任务、审批与运行状态。',
      results: [
        ['3 种', '执行模式：build / plan / yolo'],
        ['1 套', '执行内核，TUI 与 Runtime 共享'],
        ['全链路', '会话、审批与 Trace 可观测']
      ],
      repo: 'https://gitee.com/xinshan/easy-agent.git'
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
    var visualEl = dialog.querySelector('#dialog-visual');
    var galleryEl = dialog.querySelector('#dialog-gallery');
    var repoEl = dialog.querySelector('#dialog-repo');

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
      var coverImg = document.createElement('img');
      coverImg.src = data.cover.src;
      coverImg.alt = data.cover.alt;
      coverImg.loading = 'lazy';
      visualEl.appendChild(coverImg);
    }

    if (galleryEl) {
      galleryEl.replaceChildren();
      data.gallery.forEach(function (item) {
        var figure = document.createElement('figure');
        figure.className = 'gallery-item';
        var img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt;
        img.loading = 'lazy';
        var caption = document.createElement('figcaption');
        caption.textContent = item.caption;
        figure.appendChild(img);
        figure.appendChild(caption);
        galleryEl.appendChild(figure);
      });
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

    if (repoEl) {
      repoEl.href = data.repo || '#';
      repoEl.hidden = !data.repo;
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
     4. 复制邮箱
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
     5. 页脚年份
     --------------------------------------------------------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
