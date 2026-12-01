(() => {
  'use strict';

  const PREFS_KEY = 'webdev-g2-prefs-v1';

  // [Term, Category, Definition]
  const GLOSSARY = [
    ['HTML', 'HTML5', 'Hypertext Markup Language — the standard markup language used to structure web pages.'],
    ['<!DOCTYPE html>', 'HTML5', 'The declaration at the top of an HTML5 file telling the browser to render in standards mode.'],
    ['Browser', 'HTML5', 'Software (Chrome, Edge, Firefox, Safari) that requests, parses, and displays web pages.'],
    ['Web Server', 'HTML5', 'A computer that stores website files and delivers them to browsers upon request.'],
    ['Sitemap', 'HTML5', 'A visual outline showing a website’s pages and navigation hierarchy.'],
    ['Wireframe', 'HTML5', 'A visual blueprint of a webpage layout drawn before writing code.'],
    ['Self-Closing Tag', 'HTML5', 'An HTML element such as <br>, <hr>, or <img> that requires no closing tag.'],
    ['Semantic HTML', 'HTML5', 'HTML5 elements (<header>, <nav>, <main>, <article>, <aside>, <footer>) that describe meaning for SEO and accessibility.'],
    ['<form>', 'HTML5', 'An HTML container holding interactive controls (<input>, <textarea>, <select>, <button>) to collect user data.'],
    ['colspan / rowspan', 'HTML5', 'HTML table attributes that merge cells horizontally across columns or vertically across rows.'],
    ['<iframe>', 'HTML5', 'An HTML element that embeds an external webpage or video player inside a page.'],
    ['CSS', 'CSS3 & Layout', 'Cascading Style Sheets — controls colors, typography, spacing, backgrounds, and page layout.'],
    ['Box Model', 'CSS3 & Layout', 'Every HTML element is a rectangular box made of Content, Padding, Border, and Margin.'],
    ['box-sizing: border-box', 'CSS3 & Layout', 'Makes width and height include padding and border so layouts stay predictable without overflow.'],
    ['Class (.name) vs ID (#name)', 'CSS3 & Layout', 'Classes are reusable across multiple elements; IDs uniquely identify one element per page.'],
    ['display', 'CSS3 & Layout', 'Controls whether an element renders as block, inline, inline-block, flex, grid, or none.'],
    ['position', 'CSS3 & Layout', 'Controls element placement: static, relative, absolute, fixed, or sticky.'],
    ['z-index', 'CSS3 & Layout', 'Sets front-to-back stacking depth for positioned elements (higher numbers appear in front).'],
    ['Media Query (@media)', 'CSS3 & Layout', 'CSS3 rule that applies styles conditionally based on viewport width, height, or orientation.'],
    ['Flexbox', 'CSS3 & Layout', 'A 1D CSS layout model aligning items along a Main Axis and perpendicular Cross Axis.'],
    ['justify-content', 'CSS3 & Layout', 'Distributes flex or grid content along the main/inline axis (center, space-between, space-around).'],
    ['align-items', 'CSS3 & Layout', 'Aligns flex items along the perpendicular cross axis (stretch, center, flex-start, flex-end).'],
    ['flex-grow / flex-shrink / flex-basis', 'CSS3 & Layout', 'Child flex properties controlling how items grow, shrink, and size initially.'],
    ['CSS Grid', 'CSS3 & Layout', 'A 2D CSS layout system controlling both columns and rows simultaneously.'],
    ['fr (Fractional Unit)', 'CSS3 & Layout', 'A CSS Grid unit distributing available track space proportionally (e.g., 1fr 2fr).'],
    ['repeat() & minmax()', 'CSS3 & Layout', 'Grid helpers for defining repeating tracks and responsive min/max size ranges with auto-fit/auto-fill.'],
    ['grid-template-areas', 'CSS3 & Layout', 'Names rectangular grid regions visually using string rows in CSS.'],
    ['Pseudo-class (:hover, :focus)', 'CSS3 & Layout', 'Targets an element in a dynamic state such as hover, focus, active, checked, or nth-child.'],
    ['Pseudo-element (::before, ::after)', 'CSS3 & Layout', 'Styles specific parts of an element or inserts generated content via the content property.'],
    ['CSS Transition vs Animation', 'CSS3 & Layout', 'Transitions animate smoothly between two states on a trigger; @keyframes animations run multi-step loops automatically.'],
    ['CSS Variables (--name)', 'CSS3 & Layout', 'Reusable custom properties defined on :root and read with var(--name).'],
    ['Combinators (space, >, +, ~)', 'CSS3 & Layout', 'Define selector relationships: descendant, direct child, adjacent sibling, and general sibling.'],
    ['GitHub Pages', 'CSS3 & Layout', 'Free static website hosting directly from a GitHub repository.'],
    ['JavaScript', 'JavaScript & DOM', 'A client-side and server-side (Node.js) scripting language that makes web pages interactive.'],
    ['let / const / var', 'JavaScript & DOM', 'Variable declarations: let and const are block-scoped (const cannot be reassigned); var is function-scoped.'],
    ['Ternary Operator (? :)', 'JavaScript & DOM', 'Shorthand conditional expression: condition ? exprIfTrue : exprIfFalse.'],
    ['Loops (for, while, do...while)', 'JavaScript & DOM', 'Control structures that repeat code blocks while a condition holds true.'],
    ['Array', 'JavaScript & DOM', 'An ordered, 0-indexed list storing multiple values with methods like push, pop, shift, unshift, map, filter, reduce.'],
    ['Object', 'JavaScript & DOM', 'A collection of key: value properties and methods representing an entity.'],
    ['DOM (Document Object Model)', 'JavaScript & DOM', 'Tree representation of an HTML page allowing JavaScript to read and update elements, styles, and events.'],
    ['querySelector / getElementById', 'JavaScript & DOM', 'DOM methods for selecting HTML elements using CSS selectors or unique IDs.'],
    ['textContent vs innerHTML', 'JavaScript & DOM', 'textContent sets/reads safe plain text; innerHTML parses HTML markup inside an element.'],
    ['classList.toggle()', 'JavaScript & DOM', 'Adds a CSS class if absent or removes it if already present on an element.'],
    ['addEventListener()', 'JavaScript & DOM', 'Attaches an event handler (click, keydown, submit, mouseover) cleanly without overwriting other listeners.'],
    ['event.preventDefault()', 'JavaScript & DOM', 'Stops a browser default behavior such as form submission reloading the page.'],
    ['Event Bubbling', 'JavaScript & DOM', 'Events propagate upward from the target child element through its ancestor elements.'],
    ['ES6 Template Literals (`...`)', 'JavaScript & DOM', 'Backtick strings supporting multi-line text and ${expression} interpolation.'],
    ['map() / filter() / reduce()', 'JavaScript & DOM', 'Immutable ES6 array methods to transform items, keep matching items, or aggregate into one value.'],
    ['Class & Inheritance (extends)', 'JavaScript & DOM', 'ES6 OOP syntax using class, constructor(), super(), and extends to share blueprints.'],
    ['ES6 Modules (import / export)', 'JavaScript & DOM', 'Splits JavaScript into reusable files loaded with <script type="module">.'],
    ['Bootstrap 5', 'Bootstrap 5', 'Open-source mobile-first front-end framework providing a 12-column grid, components, and JS plugins.'],
    ['.container vs .container-fluid', 'Bootstrap 5', 'Fixed-width centered Bootstrap wrapper vs full-viewport 100%-width wrapper.'],
    ['Bootstrap 12-Column Grid', 'Bootstrap 5', 'Responsive Flexbox grid using .row and .col-* / .col-sm-* / .col-md-* / .col-lg-* / .col-xl-* / .col-xxl-*.'],
    ['Bootstrap Data API', 'Bootstrap 5', 'HTML attributes (data-bs-toggle, data-bs-target) activating modals, dropdowns, accordions, and carousels without JS code.'],
  ];

  // Display preferences & last opened navigation location ONLY (no progress tracking!)
  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      const fs = Number(raw.fontScale);
      return {
        lastLoc: raw.lastLoc || null,
        showArabicAll: !!raw.showArabicAll,
        darkMode: !!raw.darkMode,
        fontScale: [0.9, 1, 1.12].includes(fs) ? fs : 1,
      };
    } catch {
      return { lastLoc: null, showArabicAll: false, darkMode: false, fontScale: 1 };
    }
  }

  function savePrefs(prefs) {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch {}
  }

  function el(tag, cls, children) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (children != null) {
      for (const c of [].concat(children)) {
        if (c == null) continue;
        node.append(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  function svgIcon(d, size = 15) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    svg.append(p);
    return svg;
  }

  function renderRichText(str, wrapBdi = false) {
    const span = document.createElement('span');
    const parts = String(str).split(/(`[^`]+`)/g);
    for (const p of parts) {
      if (p.startsWith('`') && p.endsWith('`') && p.length >= 2) {
        const c = document.createElement('code');
        c.textContent = p.slice(1, -1);
        if (wrapBdi) {
          const bdi = document.createElement('bdi');
          bdi.dir = 'ltr';
          bdi.append(c);
          span.append(bdi);
        } else {
          span.append(c);
        }
      } else {
        span.append(document.createTextNode(p));
      }
    }
    return span;
  }

  function renderScannableParagraphs(str) {
    const frag = document.createDocumentFragment();
    const s = String(str || '').trim();
    if (!s) return frag;
    if (s.length <= 250) {
      frag.append(el('p', '', [renderRichText(s)]));
      return frag;
    }
    const sentences = s.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g) || [s];
    if (sentences.length <= 2) {
      frag.append(el('p', '', [renderRichText(s)]));
      return frag;
    }
    const mid = Math.ceil(sentences.length / 2);
    const p1 = sentences.slice(0, mid).join('').trim();
    const p2 = sentences.slice(mid).join('').trim();
    if (p1) frag.append(el('p', '', [renderRichText(p1)]));
    if (p2) frag.append(el('p', '', [renderRichText(p2)]));
    return frag;
  }

  function shuffleOrder(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function countBookTotals(units) {
    let totalTopics = 0;
    let totalQuestions = 0;
    units.forEach(u => u.lessons.forEach(l => {
      totalTopics += l.topics.length;
      l.topics.forEach(tp => {
        totalQuestions += (tp.theoryQuestions || []).length + (tp.practicalQuestions || []).length;
      });
    }));
    return { totalTopics, totalQuestions };
  }

  function makeSegGroup(options, current, onPick) {
    const seg = el('div', 'seg');
    options.forEach(opt => {
      const label = Array.isArray(opt) ? opt[0] : opt;
      const val = Array.isArray(opt) ? opt[1] : opt;
      const btn = el('button', val === current ? 'on' : '', label);
      btn.type = 'button';
      btn.onclick = () => {
        seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        btn.classList.add('on');
        onPick(val);
      };
      seg.append(btn);
    });
    return seg;
  }

  function buildArabicToggleBlock(arContent, globalOpen, labelText = 'شرح بالعربي') {
    if (!arContent) return null;
    let isOpen = !!globalOpen;
    const wrap = el('div', 'ar-wrap');
    const tgl = el('button', `ar-tgl ${isOpen ? 'on' : ''}`, isOpen ? 'إخفاء الشرح العربي' : labelText);
    tgl.type = 'button';
    tgl.setAttribute('aria-pressed', String(isOpen));

    const box = el('div', 'ar-box');
    box.dir = 'rtl';
    box.lang = 'ar';
    box.hidden = !isOpen;
    box.setAttribute('aria-live', 'polite');

    if (Array.isArray(arContent)) {
      const ul = el('ul', 'ar-list', arContent.map(line => el('li', '', [renderRichText(line, true)])));
      box.append(ul);
    } else {
      box.append(el('p', 'ar-text', [renderRichText(arContent, true)]));
    }

    tgl.onclick = () => {
      isOpen = !isOpen;
      box.hidden = !isOpen;
      tgl.classList.toggle('on', isOpen);
      tgl.setAttribute('aria-pressed', String(isOpen));
      tgl.textContent = isOpen ? 'إخفاء الشرح العربي' : labelText;
    };

    wrap.append(tgl, box);
    return wrap;
  }

  function buildVideoSlot(tp, topicKey) {
    const mapped = (window.TOPIC_VIDEOS && topicKey && window.TOPIC_VIDEOS[topicKey]) || [];
    const customId = tp.youtubeId ? String(tp.youtubeId).trim() : '';
    const list = [];
    if (customId) list.push({ instructor: 'Lesson Video', id: customId, title: tp.title });
    mapped.forEach(v => {
      if (v && v.id && !list.some(x => x.id === v.id)) list.push(v);
    });

    const slot = el('section', 'video-slot');
    slot.dataset.videoId = list[0] ? list[0].id : '';
    if (!list.length) {
      slot.hidden = true;
      return slot;
    }

    let curIdx = 0;
    const headRow = el('div', 'vid-head', [
      el('div', '', [
        el('div', 'kicker', 'VIDEO EXPLANATION · ARABIC'),
        el('h3', '', `Watch: ${tp.title}`),
      ]),
    ]);

    const titleEl = el('div', 'vid-title sub small');
    const ytLink = el('a', 'btn ghost small', 'Watch on YouTube ↗');
    ytLink.target = '_blank';
    ytLink.rel = 'noopener noreferrer';

    const frameWrap = el('div', 'video-16x9');
    const ifr = document.createElement('iframe');
    ifr.loading = 'lazy';
    ifr.referrerPolicy = 'strict-origin-when-cross-origin';
    ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    ifr.allowFullscreen = true;
    frameWrap.append(ifr);

    const tabsWrap = el('div', 'seg seg-compact vid-tabs');
    const tabBtns = [];

    function selectVideo(i) {
      curIdx = i;
      const v = list[curIdx];
      slot.dataset.videoId = v.id;
      ifr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0`;
      ifr.title = `${v.instructor}: ${v.title}`;
      titleEl.textContent = `${v.instructor} — ${v.title}`;
      ytLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
      tabBtns.forEach((b, bi) => b.classList.toggle('on', bi === curIdx));
    }

    if (list.length > 1) {
      list.forEach((v, i) => {
        const b = el('button', i === 0 ? 'on' : '', v.instructor);
        b.type = 'button';
        b.onclick = () => selectVideo(i);
        tabBtns.push(b);
        tabsWrap.append(b);
      });
    }

    selectVideo(0);
    const metaBar = el('div', 'vid-meta-bar', [titleEl, ytLink]);
    slot.append(headRow, list.length > 1 ? tabsWrap : null, metaBar, frameWrap);
    return slot;
  }

  function buildVisualWidget(lessonId, topicIdx) {
    return window.InteractiveLabs ? window.InteractiveLabs.build(lessonId, topicIdx) : null;
  }

  function mountInteractiveBook(BOOK) {
    if (window.CurriculumExtras) window.CurriculumExtras.apply(BOOK.units);
    const root = document.getElementById('app');
    const prefs = loadPrefs();
    const totals = countBookTotals(BOOK.units);

    if (prefs.darkMode) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    document.documentElement.style.setProperty('--read-scale', String(prefs.fontScale || 1));

    // Build global search index for Ctrl+K Command Palette
    const searchIndex = [
      { kind: 'Home', title: 'Landing Page', sub: 'Choose Textbook, General Topics, or Curriculum Extras', go: () => navigateTo('home') },
      { kind: 'Page', title: 'Book Overview', sub: 'Official Textbook · Units 9–12', go: () => navigateTo('overview') },
      ...(window.BEYOND_BOOK && window.BEYOND_BOOK.generalTopics.length ? [{ kind: 'General', title: 'General Web & Programming Topics', sub: 'Beyond the Book', go: () => navigateTo('general') }] : []),
      { kind: 'Extras', title: 'Curriculum Extra Topics (12)', sub: 'Optional Deep-Dives Extending Units 9–12', go: () => navigateTo('extras') },
      { kind: 'Page', title: 'Field Training & Build It (10 Projects)', sub: '12 Lab Sessions + Git Simulator', go: () => navigateTo('training') },
      { kind: 'Page', title: 'Exams, Bug Hunt (22) & Predict Output (20)', sub: 'Unit 9–12 Assessments & Assignments', go: () => navigateTo('exams') },
      { kind: 'Games', title: 'Coding Games & Activities (11 Studios)', sub: 'Selectors, Grid Garden, Flexbox Pond, Shape Battle, JS Bot...', go: () => navigateTo('activities') },
      { kind: 'Docs', title: 'Bootstrap 5 Official Docs Cheat Sheet (v5.3.3)', sub: '16 offline interactive BS5 sections', go: () => navigateTo('bootstrap') },
      { kind: 'Tools', title: 'VS Code Extensions, Emmet & UI Component Kit', sub: '10 extensions + 4 starter UI cards', go: () => navigateTo('extensions') },
      { kind: 'Ref', title: `Glossary (${GLOSSARY.length} Terms)`, sub: 'Quick web development definitions', go: () => navigateTo('glossary') },
      { kind: 'Studio', title: 'WebDev G2 Studio · Free Code Compiler', sub: 'HTML · CSS · JS · Bootstrap 5 sandbox', go: () => { location.href = 'playground.html'; } },
    ];
    if (window.BEYOND_BOOK) {
      window.BEYOND_BOOK.generalTopics.forEach(g => {
        searchIndex.push({
          kind: 'General',
          title: g.title,
          sub: `${g.category} · ${g.arTitle}`,
          hay: `${g.title} ${g.arTitle} ${g.category} ${g.summary}`.toLowerCase(),
          go: () => openGeneralTopic(g.id),
        });
      });
      window.BEYOND_BOOK.curriculumExtras.forEach(x => {
        searchIndex.push({
          kind: `Extra U${x.unitNumber}`,
          title: x.title,
          sub: `Extends ${x.parentRoute.label}`,
          hay: `${x.title} ${x.arTitle} ${x.summary} ${x.parentRoute.label}`.toLowerCase(),
          go: () => openExtraTopic(x.id, null),
        });
      });
    }
    BOOK.units.forEach(u => {
      u.lessons.forEach((l, li) => {
        l.topics.forEach((tp, ti) => {
          searchIndex.push({
            kind: `Unit ${u.number}`,
            title: tp.title.replace(/^\d+\.\s*/, ''),
            sub: `L${l.lessonNumber} · ${l.title}`,
            hay: `${tp.title} ${l.title} ${tp.explanation || ''}`.toLowerCase(),
            go: () => navigateTo(u.id, li, ti),
          });
        });
      });
    });
    GLOSSARY.forEach(([term, cat, def]) => {
      searchIndex.push({
        kind: 'Glossary',
        title: term,
        sub: `${cat} — ${def.slice(0, 72)}`,
        hay: `${term} ${cat} ${def}`.toLowerCase(),
        go: () => navigateTo('glossary'),
      });
    });

    let cmdkEl = null;
    let cmdkCleanupVv = null;
    function closeCommandPalette() {
      if (cmdkCleanupVv) { cmdkCleanupVv(); cmdkCleanupVv = null; }
      if (cmdkEl) { cmdkEl.remove(); cmdkEl = null; }
    }
    function openCommandPalette() {
      if (cmdkEl) { closeCommandPalette(); return; }
      const overlay = el('div', 'cmdk-overlay');
      const modal = el('div', 'cmdk-modal');
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Quick Search Command Palette');

      const syncViewport = () => {
        const vv = window.visualViewport;
        if (!vv) return;
        overlay.style.top = `${vv.offsetTop}px`;
        overlay.style.height = `${vv.height}px`;
        overlay.style.bottom = 'auto';
        modal.style.maxHeight = `${Math.max(200, vv.height - 24)}px`;
      };
      if (window.visualViewport) {
        syncViewport();
        window.visualViewport.addEventListener('resize', syncViewport);
        window.visualViewport.addEventListener('scroll', syncViewport);
        cmdkCleanupVv = () => {
          window.visualViewport.removeEventListener('resize', syncViewport);
          window.visualViewport.removeEventListener('scroll', syncViewport);
        };
      }

      const inp = document.createElement('input');
      inp.type = 'search';
      inp.className = 'cmdk-input';
      inp.placeholder = 'Search lessons, CSS/JS topics, Bootstrap docs, games, or glossary...';
      inp.setAttribute('aria-label', 'Quick search');

      const listEl = el('div', 'cmdk-list');
      let matches = [];
      let activeIdx = 0;

      function renderResults() {
        const q = inp.value.trim().toLowerCase();
        matches = (q
          ? searchIndex.filter(it => (it.hay || `${it.title} ${it.sub}`).toLowerCase().includes(q))
          : searchIndex.slice(0, 10)
        ).slice(0, 14);
        activeIdx = 0;
        if (!matches.length) {
          listEl.replaceChildren(el('div', 'cmdk-empty', `No results for "${inp.value.trim()}"`));
          return;
        }
        listEl.replaceChildren(...matches.map((it, idx) => {
          const b = el('button', `cmdk-item ${idx === 0 ? 'on' : ''}`, [
            el('span', 'cmdk-kind', it.kind),
            el('span', 'cmdk-meta', [el('b', '', it.title), el('span', 'sub small', it.sub)]),
          ]);
          b.type = 'button';
          b.onclick = () => { closeCommandPalette(); it.go(); };
          return b;
        }));
      }

      inp.addEventListener('input', renderResults);
      inp.addEventListener('keydown', e => {
        if (e.key === 'Escape') { e.preventDefault(); closeCommandPalette(); return; }
        if (!matches.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % matches.length;
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + matches.length) % matches.length;
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const pick = matches[activeIdx];
          if (pick) { closeCommandPalette(); pick.go(); }
          return;
        } else return;
        listEl.querySelectorAll('.cmdk-item').forEach((x, xi) => x.classList.toggle('on', xi === activeIdx));
      });

      const foot = el('div', 'cmdk-foot', '↑↓ Navigate · Enter Open · Esc Close');
      modal.append(inp, listEl, foot);
      overlay.append(modal);
      overlay.onclick = e => { if (e.target === overlay) closeCommandPalette(); };
      document.body.append(overlay);
      cmdkEl = overlay;
      renderResults();
      inp.focus();
    }

    // Subtle floating Back-to-Top button
    let topBtn = document.querySelector('.back-top-btn');
    if (!topBtn) {
      topBtn = el('button', 'back-top-btn', [svgIcon('M12 19V5M5 12l7-7 7 7', 18)]);
      topBtn.type = 'button';
      topBtn.setAttribute('aria-label', 'Back to top');
      topBtn.title = 'Back to top';
      topBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
      document.body.append(topBtn);
      window.addEventListener('scroll', () => {
        topBtn.classList.toggle('show', window.scrollY > 360);
      }, { passive: true });

      const syncKbOpen = () => {
        const ae = document.activeElement;
        const isInput = ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && ae.type !== 'range' && ae.type !== 'checkbox'));
        const vv = window.visualViewport;
        const smallVv = vv && vv.height < window.innerHeight * 0.78;
        document.body.classList.toggle('kb-open', Boolean(isInput || smallVv));
      };
      document.addEventListener('focusin', syncKbOpen);
      document.addEventListener('focusout', () => setTimeout(syncKbOpen, 80));
      if (window.visualViewport) window.visualViewport.addEventListener('resize', syncKbOpen);
    }

    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
    });

    const state = {
      tab: 'home',
      subId: null,
      returnTo: null,
      genCat: 'All',
      extraUnit: 'All',
      lessonIdx: 0,
      topicIdx: 0,
      glossCat: 'All',
      sbQuery: '',
      sbCollapsed: false,
      sbMobileOpen: false,
      openUnits: { unit9: true },
      compInsts: [],
    };

    function findUnit(id) { return BOOK.units.find(u => u.id === id); }

    function destroyCompilers() {
      state.compInsts.forEach(c => c.cleanup());
      state.compInsts = [];
    }

    function syncHash() {
      if (state.tab === 'home') {
        history.replaceState(null, '', '#home');
      } else if (state.tab === 'general' && state.subId) {
        history.replaceState(null, '', `#general/${state.subId}`);
      } else if (state.tab === 'extra' && state.subId) {
        const suffix = state.returnTo ? `?from=${state.returnTo.unitId}/${state.returnTo.lessonIdx}/${state.returnTo.topicIdx}` : '';
        history.replaceState(null, '', `#extra/${state.subId}${suffix}`);
      } else if (['overview', 'glossary', 'activities', 'extensions', 'training', 'exams', 'bootstrap', 'general', 'extras'].includes(state.tab)) {
        history.replaceState(null, '', `#${state.tab}`);
      } else {
        const u = findUnit(state.tab);
        const l = u && u.lessons[state.lessonIdx];
        if (u && l) {
          history.replaceState(null, '', `#${u.id}/${l.id}/${state.topicIdx}`);
          prefs.lastLoc = { unitId: u.id, lessonIdx: state.lessonIdx, topicIdx: state.topicIdx, label: `Unit ${u.number} · Lesson ${l.lessonNumber}` };
          savePrefs(prefs);
        } else {
          history.replaceState(null, '', `#${state.tab}`);
        }
      }
    }

    function readHash() {
      const raw = (location.hash || '').replace(/^#/, '');
      const [h, qs] = raw.split('?');
      state.subId = null;
      if (!h || h === 'home') { state.tab = 'home'; return; }
      if (h === 'overview') { state.tab = 'overview'; return; }
      if (['glossary', 'activities', 'extensions', 'training', 'exams', 'bootstrap', 'general', 'extras'].includes(h)) {
        state.tab = h;
        return;
      }
      if (h.startsWith('general/')) {
        state.tab = 'general';
        state.subId = h.slice('general/'.length);
        return;
      }
      if (h.startsWith('extra/')) {
        state.tab = 'extra';
        state.subId = h.slice('extra/'.length);
        if (qs && qs.startsWith('from=')) {
          const [fUid, fLi, fTi] = qs.slice(5).split('/');
          const fu = findUnit(fUid);
          const li = parseInt(fLi || '0', 10);
          const ti = parseInt(fTi || '0', 10);
          if (fu && fu.lessons[li] && fu.lessons[li].topics[ti]) {
            state.returnTo = {
              unitId: fu.id,
              lessonIdx: li,
              topicIdx: ti,
              label: `Unit ${fu.number} · L${fu.lessons[li].lessonNumber} · ${fu.lessons[li].topics[ti].title.replace(/^\d+\.\s*/, '')}`,
            };
          }
        }
        return;
      }
      const [uid, lid, tidx] = h.split('/');
      const u = findUnit(uid);
      if (!u) { state.tab = 'home'; return; }
      state.tab = u.id;
      state.openUnits = { [u.id]: true };
      const li = lid ? u.lessons.findIndex(l => l.id === lid) : 0;
      state.lessonIdx = li >= 0 ? li : 0;
      const l = u.lessons[state.lessonIdx];
      if (tidx === 'all') {
        state.topicIdx = 'all';
      } else {
        const idx = parseInt(tidx || '0', 10);
        state.topicIdx = Number.isFinite(idx) && idx >= 0 && idx < l.topics.length ? idx : 0;
      }
    }

    function navigateTo(tab, lessonIdx = 0, topicIdx = 0) {
      state.tab = tab;
      state.subId = null;
      state.lessonIdx = lessonIdx;
      state.topicIdx = topicIdx;
      if (tab.startsWith('unit')) state.openUnits = { [tab]: true };
      state.sbMobileOpen = false;
      syncHash();
      render();
      window.scrollTo(0, 0);
    }

    function openGeneralTopic(id) {
      state.tab = 'general';
      state.subId = id;
      state.sbMobileOpen = false;
      syncHash();
      render();
      window.scrollTo(0, 0);
    }

    function openExtraTopic(id, returnTo) {
      state.tab = 'extra';
      state.subId = id;
      state.returnTo = returnTo || null;
      state.sbMobileOpen = false;
      syncHash();
      render();
      window.scrollTo(0, 0);
    }

    function sbIcon(pathD) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('class', 'sb-ico');
      svg.setAttribute('aria-hidden', 'true');
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', pathD);
      svg.append(p);
      return svg;
    }

    function isMobileViewport() {
      return window.innerWidth < 1024;
    }

    function applyShellClasses(shell) {
      shell.classList.toggle('sb-collapsed', !isMobileViewport() && state.sbCollapsed);
      shell.classList.toggle('sb-open-mobile', isMobileViewport() && state.sbMobileOpen);
    }

    function brandLogoMark(size = 32) {
      const img = document.createElement('img');
      img.src = 'img/logo.svg?v=22';
      img.alt = '';
      img.width = size;
      img.height = size;
      img.className = 'brand-svg';
      return img;
    }

    function renderSidebar(shell) {
      const sb = el('aside', 'sidebar');
      sb.setAttribute('aria-label', 'Book Navigation');

      const brand = el('button', 'sb-brand', [
        el('span', 'sb-logo', brandLogoMark(32)),
        el('span', 'sb-brand-txt', [
          el('b', '', [document.createTextNode('WebDev '), el('span', 'sb-brand-pill', 'G2')]),
          el('span', '', 'Interactive Textbook · U9–12'),
        ]),
      ]);
      brand.type = 'button';
      brand.onclick = () => navigateTo('home');

      const closeBtn = el('button', 'sb-close-btn', '✕');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Hide sidebar');
      closeBtn.onclick = () => {
        if (isMobileViewport()) state.sbMobileOpen = false;
        else state.sbCollapsed = true;
        applyShellClasses(shell);
      };

      const searchInp = document.createElement('input');
      searchInp.className = 'sb-search';
      searchInp.type = 'search';
      searchInp.placeholder = 'Search lessons & topics…';
      searchInp.setAttribute('aria-label', 'Search lessons and topics');
      searchInp.value = state.sbQuery;

      const searchClear = el('button', 'sb-search-clear', '✕');
      searchClear.type = 'button';
      searchClear.setAttribute('aria-label', 'Clear search');
      searchClear.hidden = !state.sbQuery;
      searchClear.onclick = () => {
        state.sbQuery = '';
        searchInp.value = '';
        searchClear.hidden = true;
        drawNavTree();
        searchInp.focus();
      };

      const searchWrap = el('div', 'sb-search-wrap', [
        el('span', 'sb-search-ico', sbIcon('M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z')),
        searchInp,
        searchClear,
      ]);

      const head = el('div', 'sb-head', [
        el('div', 'sb-brand-row', [brand, closeBtn]),
        searchWrap,
      ]);

      const navList = el('nav', 'sb-nav');

      function makeNavRow(id, label, countText, iconPath) {
        const isCur = state.tab === id;
        const b = el('button', `sb-item ${isCur ? 'on' : ''}`, [
          el('span', 'sb-item-l', [sbIcon(iconPath), el('span', 'sb-item-txt', label)]),
          countText ? el('span', 'sb-cnt-pill', countText) : null,
        ]);
        b.type = 'button';
        if (isCur) b.setAttribute('aria-current', 'page');
        b.onclick = () => navigateTo(id);
        return b;
      }

      function drawNavTree() {
        const q = state.sbQuery.trim().toLowerCase();
        navList.replaceChildren();

        if (!q || 'home landing start'.includes(q)) {
          navList.append(makeNavRow('home', 'Home', '', 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'));
        }
        if (!q || 'overview book units'.includes(q)) {
          navList.append(makeNavRow('overview', 'Book Overview', 'U9–12', 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z'));
        }

        const unitMatches = [];
        BOOK.units.forEach(u => {
          const uMatches = !q || u.title.toLowerCase().includes(q) || `unit ${u.number}`.includes(q);
          const matchingLessons = u.lessons.filter(l => {
            if (uMatches || l.title.toLowerCase().includes(q)) return true;
            return l.topics.some(t =>
              t.title.toLowerCase().includes(q) ||
              (t.explanation && t.explanation.toLowerCase().includes(q))
            );
          });
          if (matchingLessons.length) unitMatches.push({ u, uMatches, matchingLessons });
        });

        if (unitMatches.length) {
          navList.append(el('div', 'sb-sec-lbl', 'Curriculum · Units 9–12'));
          unitMatches.forEach(({ u, uMatches, matchingLessons }) => {
            const isActiveUnit = state.tab === u.id;
            const isOpen = q ? true : !!state.openUnits[u.id];
            const grp = el('div', `sb-unit-group ${isOpen ? 'open' : ''} ${isActiveUnit ? 'current' : ''}`.trim());
            grp.dataset.unit = String(u.number);

            const chevSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            chevSvg.setAttribute('viewBox', '0 0 24 24');
            chevSvg.setAttribute('width', '14');
            chevSvg.setAttribute('height', '14');
            chevSvg.setAttribute('fill', 'none');
            chevSvg.setAttribute('stroke', 'currentColor');
            chevSvg.setAttribute('stroke-width', '2.4');
            chevSvg.setAttribute('stroke-linecap', 'round');
            chevSvg.setAttribute('stroke-linejoin', 'round');
            chevSvg.setAttribute('aria-hidden', 'true');
            const chevPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            chevPath.setAttribute('d', 'M9 6l6 6-6 6');
            chevSvg.append(chevPath);
            const chevWrap = el('span', 'sb-chev', [chevSvg]);

            const uBtn = el('button', `sb-unit-btn ${isActiveUnit ? 'active' : ''}`, [
              el('span', 'sb-unit-badge', `U${u.number}`),
              el('span', 'sb-unit-meta', [
                el('span', 'sb-unit-title', u.title),
                el('span', 'sb-unit-sub', `${u.lessons.length} lessons`),
              ]),
              chevWrap,
            ]);
            uBtn.type = 'button';
            uBtn.setAttribute('aria-expanded', String(isOpen));
            uBtn.onclick = () => {
              if (state.tab !== u.id) {
                navigateTo(u.id, 0, 0);
              } else {
                state.openUnits[u.id] = !state.openUnits[u.id];
                drawNavTree();
              }
            };
            grp.append(uBtn);

            const lessonsBox = el('div', 'sb-lessons');
            matchingLessons.forEach(l => {
              const li = u.lessons.indexOf(l);
              const isActiveLesson = isActiveUnit && state.lessonIdx === li;
              const lBtn = el('button', `sb-lesson-btn ${isActiveLesson ? 'on' : ''}`, [
                el('span', 'sb-lesson-num', `L${l.lessonNumber}`),
                el('span', 'sb-lesson-title', l.title),
                el('span', 'sb-l-cnt', String(l.topics.length)),
              ]);
              lBtn.type = 'button';
              lBtn.onclick = () => navigateTo(u.id, li, 0);
              lessonsBox.append(lBtn);

              if (isActiveLesson || q) {
                const tList = el('div', 'sb-topics');
                l.topics.forEach((tp, ti) => {
                  if (
                    q &&
                    !uMatches &&
                    !l.title.toLowerCase().includes(q) &&
                    !tp.title.toLowerCase().includes(q) &&
                    !(tp.explanation && tp.explanation.toLowerCase().includes(q))
                  ) return;
                  const on = isActiveLesson && state.topicIdx === ti;
                  const cleanTitle = tp.title.replace(/^\d+\.\s*/, '');
                  const tBtn = el('button', `sb-topic-btn ${on ? 'on' : ''}`.trim(), [
                    el('span', 'sb-t-num', String(ti + 1)),
                    el('span', 'sb-t-title', cleanTitle),
                  ]);
                  tBtn.type = 'button';
                  tBtn.title = tp.title;
                  if (on) tBtn.setAttribute('aria-current', 'page');
                  tBtn.onclick = () => navigateTo(u.id, li, ti);
                  tList.append(tBtn);
                });
                if (tList.childElementCount) lessonsBox.append(tList);
              }
            });
            grp.append(lessonsBox);
            navList.append(grp);
          });
        }

        const beyondRows = [];
        if (window.BEYOND_BOOK) {
          const gCnt = window.BEYOND_BOOK.generalTopics.length;
          if (gCnt > 0 && (!q || 'general topics beyond'.includes(q))) {
            beyondRows.push(makeNavRow('general', 'General Topics', String(gCnt), 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 6v4l3 3'));
          }
          if (!q || 'extra curriculum deep dives clamp fetch localstorage container offcanvas'.includes(q)) {
            beyondRows.push(makeNavRow('extras', 'Curriculum Extras', String(window.BEYOND_BOOK.curriculumExtras.length), 'M13 2L3 14h9l-1 8 10-12h-9l1-8z'));
          }
        }
        if (beyondRows.length) {
          navList.append(el('div', 'sb-sec-lbl', 'Beyond the Book'));
          beyondRows.forEach(r => navList.append(r));
        }

        const practiceRows = [];
        if (!q || 'field training labs sessions git deployment projects'.includes(q)) {
          practiceRows.push(makeNavRow('training', 'Field Training', '12 labs', 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3'));
        }
        if (!q || 'exams debug bug output true false match assignments'.includes(q)) {
          practiceRows.push(makeNavRow('exams', 'Exams & Bug Hunt', '4 units', 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'));
        }
        if (!q || 'activities games grid garden flexbox selector bot bootstrap eyeball match'.includes(q)) {
          practiceRows.push(makeNavRow('activities', 'Coding Games', '11 games', 'M6 12h4m-2-2v4m7-3h.01M18 13h.01M5 7h14a3 3 0 0 1 3 3v4a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5v-4a3 3 0 0 1 3-3z'));
        }
        if (practiceRows.length) {
          navList.append(el('div', 'sb-sec-lbl', 'Practice & Labs'));
          practiceRows.forEach(r => navList.append(r));
        }

        const refRows = [];
        if (!q || 'bootstrap 5 docs official reference grid modal accordion carousel navbar forms'.includes(q)) {
          refRows.push(makeNavRow('bootstrap', 'Bootstrap 5 Docs', '16 docs', 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'));
        }
        if (!q || 'extensions vscode emmet live server prettier ui kit components'.includes(q)) {
          refRows.push(makeNavRow('extensions', 'VS Code & UI Kit', '10 tools', 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'));
        }
        if (!q || 'glossary terms definitions'.includes(q)) {
          refRows.push(makeNavRow('glossary', 'Glossary', String(GLOSSARY.length), 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z'));
        }
        if (refRows.length) {
          navList.append(el('div', 'sb-sec-lbl', 'Tools & Reference'));
          refRows.forEach(r => navList.append(r));
        }

        if (q && !navList.childElementCount) {
          navList.append(el('div', 'sb-empty', `No lessons match "${state.sbQuery.trim()}"`));
        }
      }

      searchInp.addEventListener('input', () => {
        state.sbQuery = searchInp.value;
        searchClear.hidden = !state.sbQuery;
        drawNavTree();
      });
      drawNavTree();

      const compLink = el('a', 'sb-compiler-link', '</> Free Code Compiler');
      compLink.href = 'playground.html';
      const foot = el('div', 'sb-foot', compLink);

      sb.append(head, navList, foot);
      return sb;
    }

    function renderCtxBar(shell) {
      const menuBtn = el('button', 'menu-btn', [svgIcon('M3 6h18M3 12h18M3 18h18', 15), document.createTextNode(' Menu')]);
      menuBtn.type = 'button';
      menuBtn.setAttribute('aria-label', 'Toggle navigation sidebar');
      menuBtn.onclick = () => {
        if (isMobileViewport()) state.sbMobileOpen = !state.sbMobileOpen;
        else state.sbCollapsed = !state.sbCollapsed;
        applyShellClasses(shell);
      };

      const compact = window.innerWidth <= 720;
      let crumbText = 'Book Overview';
      if (state.tab === 'glossary') {
        crumbText = compact ? `Glossary (${GLOSSARY.length})` : `Glossary (${GLOSSARY.length} terms)`;
      } else if (state.tab === 'training') {
        crumbText = compact ? 'Field Training' : 'Field Training Guide (12 Lab Sessions + Git)';
      } else if (state.tab === 'exams') {
        crumbText = compact ? 'Exams & Practice' : 'Unit Practice, Spot & Fix Bugs & Predict Output';
      } else if (state.tab === 'activities') {
        crumbText = compact ? 'Coding Games' : 'Coding Games & Activities';
      } else if (state.tab === 'extensions') {
        crumbText = compact ? 'VS Code & UI Kit' : 'Useful VS Code Extensions & Emmet';
      } else if (state.tab === 'bootstrap') {
        crumbText = compact ? 'Bootstrap 5' : 'Bootstrap 5 Official Docs Cheat Sheet (v5.3.3)';
      } else if (state.tab === 'general') {
        const g = state.subId && window.BEYOND_BOOK ? window.BEYOND_BOOK.findGeneral(state.subId) : null;
        crumbText = g ? `General › ${g.title}` : 'General Topics';
      } else if (state.tab === 'extras' || state.tab === 'extra') {
        const ex = state.subId && window.BEYOND_BOOK ? window.BEYOND_BOOK.findExtra(state.subId) : null;
        crumbText = ex ? `Extras › ${ex.title}` : (compact ? 'Curriculum Extras' : 'Beyond the Book › Curriculum Extras');
      } else if (state.tab.startsWith('unit')) {
        const u = findUnit(state.tab);
        const l = u && u.lessons[state.lessonIdx];
        if (u && l) {
          if (compact) {
            crumbText = state.topicIdx === 'all'
              ? `U${u.number} · L${l.lessonNumber} (All)`
              : `U${u.number} · L${l.lessonNumber} (${state.topicIdx + 1}/${l.topics.length})`;
          } else {
            crumbText = state.topicIdx === 'all'
              ? `Unit ${u.number} › Lesson ${l.lessonNumber} › All Topics`
              : `Unit ${u.number} › Lesson ${l.lessonNumber} › Topic ${state.topicIdx + 1}/${l.topics.length}`;
          }
        }
      }

      // Quick Ctrl+K Search trigger
      const cmdkBtn = el('button', 'ctx-pref-btn ctx-cmdk-btn', [
        document.createTextNode('Search '),
        el('kbd', 'ctx-kbd', 'Ctrl K'),
      ]);
      cmdkBtn.type = 'button';
      cmdkBtn.setAttribute('aria-label', 'Open quick search (Ctrl+K)');
      cmdkBtn.onclick = () => openCommandPalette();

      // Reading Font Size A- / A+
      const scales = [0.9, 1, 1.12];
      const setFontStep = delta => {
        const idx = scales.indexOf(prefs.fontScale);
        const cur = idx >= 0 ? idx : 1;
        const next = Math.max(0, Math.min(scales.length - 1, cur + delta));
        prefs.fontScale = scales[next];
        document.documentElement.style.setProperty('--read-scale', String(prefs.fontScale));
        savePrefs(prefs);
      };
      const fontDec = el('button', 'ctx-font-btn', 'A-');
      fontDec.type = 'button';
      fontDec.setAttribute('aria-label', 'Decrease reading font size');
      fontDec.onclick = () => setFontStep(-1);
      const fontInc = el('button', 'ctx-font-btn', 'A+');
      fontInc.type = 'button';
      fontInc.setAttribute('aria-label', 'Increase reading font size');
      fontInc.onclick = () => setFontStep(1);
      const fontGrp = el('div', 'ctx-font-grp', [fontDec, fontInc]);

      // Dark mode preference toggle
      const themeIcon = prefs.darkMode
        ? svgIcon('M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 14)
        : svgIcon('M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z', 14);
      const themeBtn = el('button', `ctx-pref-btn ${prefs.darkMode ? 'on' : ''}`, [themeIcon, document.createTextNode(prefs.darkMode ? ' Light' : ' Dark')]);
      themeBtn.type = 'button';
      themeBtn.setAttribute('aria-pressed', String(prefs.darkMode));
      themeBtn.setAttribute('aria-label', 'Toggle dark theme');
      themeBtn.onclick = () => {
        prefs.darkMode = !prefs.darkMode;
        if (prefs.darkMode) document.documentElement.dataset.theme = 'dark';
        else delete document.documentElement.dataset.theme;
        savePrefs(prefs);
        render();
      };

      const sbLink = el('a', 'ctx-sandbox', '</> Compiler');
      sbLink.href = 'playground.html';

      return el('header', 'ctxbar', [
        el('div', 'ctxbar-in', [
          el('div', 'ctx-left', [menuBtn, el('span', 'crumb', crumbText)]),
          el('div', 'ctx-right', [cmdkBtn, fontGrp, themeBtn, sbLink]),
        ]),
      ]);
    }

    function renderOverview() {
      const wrap = el('div', 'wrap');
      const bookMeta = BOOK.book || {};

      const startBtn = el('button', 'btn', 'Start Unit 9: HTML5 & CSS →');
      startBtn.type = 'button';
      startBtn.onclick = () => navigateTo('unit9', 0, 0);

      const heroActs = [startBtn];
      if (prefs.lastLoc && findUnit(prefs.lastLoc.unitId)) {
        const resBtn = el('button', 'btn ghost', `Open Last Read: ${prefs.lastLoc.label} →`);
        resBtn.type = 'button';
        resBtn.onclick = () => navigateTo(prefs.lastLoc.unitId, prefs.lastLoc.lessonIdx || 0, prefs.lastLoc.topicIdx ?? 0);
        heroActs.push(resBtn);
      }
      const ftBtn = el('button', 'btn ghost', 'Field Training (12 Labs) →');
      ftBtn.type = 'button';
      ftBtn.onclick = () => navigateTo('training');
      const actBtn = el('button', 'btn ghost', 'Coding Games →');
      actBtn.type = 'button';
      actBtn.onclick = () => navigateTo('activities');
      heroActs.push(ftBtn, actBtn);

      const spectrum = el('div', 'brand-spectrum', [
        el('span', 'bs-u9'),
        el('span', 'bs-u10'),
        el('span', 'bs-u11'),
        el('span', 'bs-u12'),
      ]);

      const brandBar = el('div', 'hero-brand-bar', [
        brandLogoMark(42),
        el('div', 'hero-brand-meta', [
          el('div', 'hero-brand-name', [document.createTextNode('WebDev '), el('span', '', 'G2')]),
          el('div', 'eyebrow', bookMeta.subtitle || 'WE Applied Technology Schools · Grade 2 · Semester 1'),
        ]),
      ]);

      const hero = el('div', 'hero-card', [
        brandBar,
        el('h1', '', (bookMeta.title || 'Web & Programming Development').replace(/Grade 2$/, 'Grade\u00A02')),
        el('p', 'lede', 'Your open interactive Grade\u00A02 reference & learning book. Browse any Unit, Lesson, or Topic freely, switch on Arabic explanations whenever you want, experiment in the live compiler, and practice with real coding games.'),
        el('div', 'hero-actions', heroActs),
        spectrum,
        el('div', 'stats-row', [
          ['4 Units', 'HTML5 · CSS3 · JS · Bootstrap\u00A05'],
          ['20 Lessons', 'Step-by-step guided chapters'],
          [`${totals.totalTopics} Topics`, 'Open reference + live labs'],
          [`${totals.totalQuestions} Questions`, 'Theory & practical practice'],
        ].map(([num, lbl]) => el('div', 'stat-card', [el('div', 'stat-num', num), el('div', 'stat-lbl', lbl)]))),
      ]);

      const purpose = el('section', 'block', [
        el('div', 'kicker', 'COURSE PURPOSE'),
        el('h2', '', 'What this interactive book covers'),
        el('p', '', 'This interactive course takes you step by step from how websites work on the internet and building clean HTML5 pages, through CSS3 styling, Flexbox, CSS Grid, and responsive design, into JavaScript DOM programming and Bootstrap 5 responsive components.'),
        el('h3', '', 'By the end of this book, you will be able to:'),
        el('div', 'grid g2', [
          'Explain how browsers, servers, HTML, CSS, and JavaScript work together.',
          'Build accessible HTML5 pages with headings, lists, forms, tables, media, and semantic tags.',
          'Style webpages with backgrounds, colors, typography, Box Model, gradients, and positioning.',
          'Create modern responsive layouts using Flexbox, CSS Grid, and CSS Media Queries.',
          'Add interactivity with JavaScript variables, loops, functions, arrays, objects, and DOM events.',
          'Use ES6 syntax (template literals, map/filter/reduce), OOP classes, and ES6 modules.',
          'Rapidly build responsive interfaces using Bootstrap 5 containers, 12-col grid, and plugins.',
          'Publish static websites to GitHub Pages and verify live code directly in the built-in compiler.',
        ].map((txt, i) => el('div', 'point-card', [el('span', 'point-num', String(i + 1)), el('span', '', txt)]))),
      ]);

      const outcomes = el('section', 'block', [
        el('div', 'kicker', 'LEARNING OUTCOMES'),
        el('h2', '', 'Knowledge & skills'),
        el('div', 'grid g3', [
          ['TPK 14', 'Key components of website architecture, responsive grids, and layout frameworks.'],
          ['TPK 15', 'Various types of web languages (HTML5, CSS3, JavaScript, Bootstrap) used to build pages.'],
          ['TPK 20', 'Writing modular, interactive, and event-driven JavaScript code in the browser.'],
          ['TPC 4.1', 'Create, style, debug, and maintain responsive websites with HTML5 & CSS3.'],
          ['TPC 4.2', 'Integrate and customize Bootstrap 5 grids, components, and Data-API plug-ins.'],
          ['TPC 4.3 · 4.5 · 4.6', 'Control layouts with Flexbox/Grid and dynamically update DOM content & events with JS.'],
        ].map(([code, desc]) => el('div', 'card white', [el('h4', '', code), el('p', 'sub small', desc)]))),
      ]);

      const contents = el('section', 'block', [
        el('div', 'kicker', `CONTENTS · 4 UNITS · 20 LESSONS · ${totals.totalTopics} TOPICS`),
        el('h2', '', 'Choose a Unit to open'),
        el('div', 'grid g2', BOOK.units.map(u => {
          const uTopics = u.lessons.reduce((s, l) => s + l.topics.length, 0);
          const card = el('div', 'card white unit-card');
          card.dataset.unit = String(u.number);

          const btn = el('button', 'btn', `Open Unit ${u.number} →`);
          btn.type = 'button';
          btn.onclick = () => navigateTo(u.id, 0, 0);

          const ul = el('ul', 'tight sub small', u.lessons.map(l => el('li', '', `Lesson ${l.lessonNumber}: ${l.title} (${l.topics.length} topics)`)));
          card.append(
            el('div', 'kicker', `UNIT ${u.number} · ${u.lessons.length} LESSONS · ${uTopics} TOPICS`),
            el('h4', '', u.title),
            el('p', 'sub small', u.description),
            ul,
            el('div', 'unit-actions', btn)
          );
          return card;
        })),
      ]);

      wrap.append(hero, purpose, outcomes, contents, el('footer', '', 'Web & Programming Development · Grade 2 · WE Applied Technology Schools · Interactive Reference'));
      return wrap;
    }

    function renderQuestionList(items, qLabel, arContext) {
      const frag = document.createDocumentFragment();
      items.forEach((q, qi) => {
        const diff = q.difficulty || (qi === 0 ? 'Easy' : 'Medium');
        const box = el('div', 'q');
        box.append(
          el('div', 'q-head-row', [
            el('span', 'qn', `${qLabel} ${qi + 1}`),
            el('span', `diff-badge diff-${diff.toLowerCase()}`, diff),
          ]),
          el('div', 'qt', [renderRichText(q.q)])
        );

        const opts = el('div', 'opts');
        const fb = el('div', 'fb');
        fb.setAttribute('role', 'status');

        const explainBtn = el('button', 'btn ghost small explain-btn', 'Explain it to me');
        explainBtn.type = 'button';
        explainBtn.onclick = () => {
          fb.className = 'fb show good';
          fb.replaceChildren(document.createTextNode(`Explanation: ${q.why}`));
        };

        const qFootChildren = [explainBtn];
        let arHelpBox = null;
        if (q.why_ar || arContext) {
          const arBtn = el('button', 'ar-tgl q-ar-btn', 'توضيح الفكرة بالعربي');
          arBtn.type = 'button';
          let openAr = false;
          arHelpBox = el('div', 'ar-box');
          arHelpBox.dir = 'rtl';
          arHelpBox.lang = 'ar';
          arHelpBox.hidden = true;
          const arSrc = q.why_ar || arContext;
          if (Array.isArray(arSrc)) {
            arHelpBox.append(el('ul', 'ar-list', arSrc.slice(0, 3).map(line => el('li', '', [renderRichText(line, true)]))));
          } else {
            arHelpBox.append(el('p', 'ar-text', [renderRichText(arSrc, true)]));
          }
          arBtn.onclick = () => {
            openAr = !openAr;
            arHelpBox.hidden = !openAr;
            arBtn.classList.toggle('on', openAr);
            arBtn.textContent = openAr ? 'إخفاء التوضيح' : 'توضيح الفكرة بالعربي';
          };
          qFootChildren.push(arBtn);
        }

        const order = shuffleOrder(q.options.length);
        order.forEach(origIdx => {
          const btn = el('button', 'opt', [renderRichText(q.options[origIdx])]);
          btn.type = 'button';
          btn.onclick = () => {
            opts.querySelectorAll('.opt').forEach(b => b.classList.remove('right', 'wrong'));
            if (origIdx === q.answer) {
              btn.classList.add('right');
              fb.className = 'fb show good';
              fb.textContent = `✓ Correct! ${q.why}`;
            } else {
              btn.classList.add('wrong');
              fb.className = 'fb show bad';
              const specific = q.hintByOption && q.hintByOption[origIdx];
              fb.textContent = `✗ ${specific || q.hint || 'Not quite — try another option or review the reading above.'}`;
            }
          };
          opts.append(btn);
        });
        box.append(opts, el('div', 'q-foot', qFootChildren), fb, arHelpBox);
        frag.append(box);
      });
      return frag;
    }

    function renderFillQuestions(fqs) {
      const frag = document.createDocumentFragment();
      fqs.forEach((fq, fi) => {
        const box = el('div', 'q');
        box.append(
          el('div', 'q-head-row', [
            el('span', 'qn', `CODE COMPLETION ${fi + 1}`),
            el('span', 'diff-badge diff-medium', 'Practice'),
          ]),
          el('div', 'qt', [renderRichText(fq.prompt)])
        );
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.className = 'fill-inp mono';
        inp.placeholder = fq.placeholder || 'Type code...';
        inp.setAttribute('aria-label', fq.prompt);

        const codeLine = el('div', 'fill-code mono', [
          fq.codeBefore ? document.createTextNode(fq.codeBefore) : null,
          inp,
          fq.codeAfter ? document.createTextNode(fq.codeAfter) : null,
        ]);

        const chkBtn = el('button', 'btn small', 'Check Answer');
        chkBtn.type = 'button';
        const showBtn = el('button', 'btn ghost small', 'Show Answer');
        showBtn.type = 'button';
        const fb = el('div', 'fb');
        fb.setAttribute('role', 'status');

        const norm = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
        const accepted = [fq.answer, ...(fq.accepts || [])].map(norm);

        function check() {
          const val = norm(inp.value);
          if (!val) {
            fb.className = 'fb show bad';
            fb.textContent = 'Type the missing syntax in the box first.';
            return;
          }
          const ok = accepted.includes(val);
          inp.classList.toggle('right', ok);
          inp.classList.toggle('wrong', !ok);
          fb.className = `fb show ${ok ? 'good' : 'bad'}`;
          fb.textContent = ok ? `✓ Exact match! ${fq.why}` : `✗ Not quite — check spelling, quotes, or brackets and try again.`;
        }
        chkBtn.onclick = check;
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
        showBtn.onclick = () => {
          inp.value = fq.answer;
          inp.classList.remove('wrong');
          inp.classList.add('right');
          fb.className = 'fb show good';
          fb.textContent = `Answer: ${fq.answer} — ${fq.why}`;
        };

        box.append(codeLine, el('div', 'q-foot fill-actions', [chkBtn, showBtn]), fb);
        frag.append(box);
      });
      return frag;
    }

    function buildSyntaxBlock(code) {
      const wrap = el('div', 'code-card');
      const copyBtn = el('button', 'code-copy-btn', 'Copy');
      copyBtn.type = 'button';
      copyBtn.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
      };
      wrap.append(
        el('div', 'code-card-head', [el('span', '', 'Syntax Reference'), copyBtn]),
        el('pre', 'syntax-pre', code)
      );
      return wrap;
    }

    function renderTopicBlock(unit, lesson, tp, idx) {
      const topicKey = `${lesson.id}:${idx}`;
      const sec = el('section', 'block');
      sec.id = `topic-${idx}`;

      const badges = [el('div', 'kicker', `UNIT ${unit.number} · LESSON ${lesson.lessonNumber} · TOPIC ${idx + 1} OF ${lesson.topics.length}`)];
      if (tp.extra) badges.push(el('span', 'extra-badge', 'Extra Beyond Book'));

      sec.append(
        el('div', 'topic-top-row', badges),
        el('h2', '', tp.title)
      );

      // Step 1: Read
      sec.append(el('div', 'step-pill', '1. Read'));
      sec.append(renderScannableParagraphs(tp.explanation));

      if (tp.details && tp.details.length) {
        tp.details.forEach(d => {
          sec.append(el('div', 'detail-block', [el('h4', '', d.heading), el('p', '', [renderRichText(d.text)])]));
        });
      }

      const arExp = buildArabicToggleBlock(tp.explanation_ar, false, 'شرح بالعربي');
      if (arExp) sec.append(arExp);

      if (tp.analogy) {
        const anBox = el('div', 'note analogy', [el('b', '', 'Analogy'), renderRichText(tp.analogy)]);
        const arAn = buildArabicToggleBlock(tp.analogy_ar, false, 'مثال بالعربي');
        if (arAn) anBox.append(arAn);
        sec.append(anBox);
      }

      if (tp.commonMistake) {
        sec.append(el('div', 'note mistake', [el('b', '', 'Common Mistake'), renderRichText(tp.commonMistake)]));
      }

      if (tp.watchOut) {
        sec.append(el('div', 'note watch-callout', [el('b', '', 'Accessibility & Watch Out'), renderRichText(tp.watchOut)]));
      }

      if (tp.points && tp.points.length) {
        const cards = el('div', 'grid g2', tp.points.map((pt, pi) =>
          el('div', 'point-card', [el('span', 'point-num', String(pi + 1)), el('span', '', [renderRichText(pt)])])
        ));
        sec.append(cards);
        const arPts = buildArabicToggleBlock(tp.points_ar, false, 'النقاط الأساسية بالعربي');
        if (arPts) sec.append(arPts);
      }

      if (Array.isArray(tp.quickRef) && tp.quickRef.length) {
        const tblWrap = el('div', 'quick-ref-wrap');
        tblWrap.append(el('div', 'picker-label', 'Quick Reference Table (At a Glance)'));
        const tbl = document.createElement('table');
        tbl.className = 'quick-ref-tbl';
        tbl.innerHTML = '<thead><tr><th>Concept / Syntax</th><th>What It Does</th><th>Quick Example</th></tr></thead>';
        const tb = document.createElement('tbody');
        tp.quickRef.forEach(([concept, role, example]) => {
          const tr = document.createElement('tr');
          const td1 = el('td', 'mono', [renderRichText(concept)]);
          const td2 = el('td', '', [renderRichText(role)]);
          const td3 = el('td', 'mono small', [renderRichText(example)]);
          tr.append(td1, td2, td3);
          tb.append(tr);
        });
        tbl.append(tb);
        tblWrap.append(tbl);
        sec.append(tblWrap);
      }

      if (tp.syntax) {
        sec.append(buildSyntaxBlock(tp.syntax));
        const codeAr = tp.syntax_ar || (window.CODE_EXPLANATIONS_AR && window.CODE_EXPLANATIONS_AR[topicKey]);
        const arCodeBlock = buildArabicToggleBlock(codeAr, false, 'شرح الكود بالعربي');
        if (arCodeBlock) sec.append(arCodeBlock);
      }

      // Step 2: See (visual / animation)
      const vis = buildVisualWidget(lesson.id, idx);
      if (vis) {
        sec.append(el('div', 'step-pill', '2. See'), vis);
      }

      const videoSlot = buildVideoSlot(tp, topicKey);
      if (tp.videoPosition === 'beforeLab') sec.append(videoSlot);

      // Step 3: Try (Live Compiler)
      sec.append(el('div', 'step-pill', vis ? '3. Try' : '2. Try'));
      const lab = tp.lab || {};
      const tryBrief = el('div', 'try-brief', [
        el('h4', 'try-title', lab.kicker || `Practice: ${tp.title}`),
      ]);
      if (lab.tasks && lab.tasks.length) {
        tryBrief.append(el('ul', 'tight sub small', lab.tasks.map(t => el('li', '', [renderRichText(t)]))));
      } else if (lab.prompt) {
        tryBrief.append(el('p', 'sub small', [renderRichText(lab.prompt)]));
      }
      sec.append(tryBrief);

      const compInst = LiveCompiler.createCompilerUI({
        kicker: lab.kicker || `Live Compiler · Topic ${idx + 1}`,
        hideKicker: true,
        hidePrompt: true,
        prompt: lab.prompt || `Edit and run the code for "${tp.title}".`,
        html: lab.html ?? tp.code?.html ?? '<h2>Try it live!</h2>',
        css: lab.css ?? tp.code?.css ?? '',
        js: lab.js ?? tp.code?.js ?? '',
        tabs: lab.tabs || tp.code?.tabs || ['html', 'css', 'js'],
        defaultTab: lab.defaultTab || tp.code?.defaultTab || 'html',
        bootstrap: !!(lab.bootstrap || tp.code?.bootstrap || unit.number === 12),
        showConsole: !!(lab.showConsole || tp.code?.showConsole || unit.number === 11),
        snippets: lab.snippets || [],
        hint: lab.hint || '',
        solution: lab.solution || null,
        checks: lab.checks || [],
        verify: lab.verify || null,
      });
      state.compInsts.push(compInst);
      sec.append(compInst.el);

      const GAME_CALLOUTS = {
        'u9l3:3': ['Practice Box Model & Borders in Declaration Deck Game →', 'activities'],
        'u9l4:0': ['Practice Selectors & Specificity Showdown →', 'activities'],
        'u9l5:0': ['Test Rule Priority in Specificity Showdown Game →', 'activities'],
        'u10l1:1': ['Practice Flexbox in Flexbox Pond Game →', 'activities'],
        'u10l2:2': ['Practice CSS Grid in Grid Garden Game →', 'activities'],
        'u10l4:3': ['Practice Transforms & Visual Targets in Shape Battle →', 'activities'],
        'u11l2:4': ['Practice JS Loops in Code Bot Maze →', 'activities'],
        'u12l2:1': ['Practice Responsive Grid in Bootstrap Architect →', 'activities'],
      };
      const gc = GAME_CALLOUTS[topicKey];
      if (gc) {
        const gBtn = el('button', 'btn small', gc[0]);
        gBtn.type = 'button';
        gBtn.onclick = () => navigateTo(gc[1]);
        sec.append(el('div', 'lesson-game-cta', [
          el('span', 'small sub', 'Practice this concept in Coding Games:'),
          gBtn,
        ]));
      }

      // Step 4: Test yourself
      const ths = tp.theoryQuestions || [];
      const pqs = tp.practicalQuestions || [];
      const fqs = tp.fillQuestions || [];
      if (ths.length || pqs.length || fqs.length) {
        sec.append(el('div', 'step-pill', vis ? '4. Test Yourself' : '3. Test Yourself'));
        sec.append(el('h3', '', 'Check Your Understanding (Theory & Practical)'));
        if (ths.length) sec.append(renderQuestionList(ths, 'THEORY CHECK', tp.explanation_ar));
        if (pqs.length) sec.append(renderQuestionList(pqs, 'PRACTICAL CHECK', tp.points_ar || tp.explanation_ar));
        if (fqs.length) sec.append(renderFillQuestions(fqs));
      }

      // W3Schools verified external practice link (Unit 9, 10, 11 only — never Bootstrap)
      const w3Map = {
        9: 'https://www.w3schools.com/html/html_exercises.asp',
        10: 'https://www.w3schools.com/css/css_exercises.asp',
        11: 'https://www.w3schools.com/js/js_exercises.asp',
      };
      if (w3Map[unit.number] && idx === lesson.topics.length - 1) {
        const ext = el('a', 'btn ghost small', `Practice more Unit ${unit.number} exercises on W3Schools ↗`);
        ext.href = w3Map[unit.number];
        ext.target = '_blank';
        ext.rel = 'noopener noreferrer';
        sec.append(el('div', 'w3-ext-row', ext));
      }

      if (tp.videoPosition !== 'beforeLab') sec.append(videoSlot);

      // Subtle optional "Beyond the Book" card linking to related Curriculum Extra topic(s)
      const linkedExtras = window.BEYOND_BOOK ? window.BEYOND_BOOK.getExtrasForTopic(topicKey) : [];
      linkedExtras.forEach(ex => {
        const goBtn = el('button', 'btn ghost small', 'Explore Extra Topic →');
        goBtn.type = 'button';
        goBtn.onclick = () => openExtraTopic(ex.id, {
          unitId: unit.id,
          lessonIdx: state.lessonIdx,
          topicIdx: idx,
          label: `Unit ${unit.number} · L${lesson.lessonNumber} · ${tp.title.replace(/^\d+\.\s*/, '')}`,
        });
        const card = el('aside', 'extra-link-card', [
          el('div', 'elc-body', [
            el('div', 'elc-kicker', 'BEYOND THE BOOK · OPTIONAL EXTRA · خارج المنهج'),
            el('b', 'elc-title', ex.title),
            el('p', 'elc-sub sub small', ex.summary),
          ]),
          goBtn,
        ]);
        sec.append(card);
      });

      return sec;
    }

    function renderUnitPage() {
      const unit = findUnit(state.tab);
      if (!unit) return renderOverview();
      const lesson = unit.lessons[state.lessonIdx] || unit.lessons[0];

      const wrap = el('div', 'wrap');
      wrap.dataset.unit = String(unit.number);

      const bsRefBtn = unit.number === 12 ? el('button', 'btn ghost small', 'Open Bootstrap 5.3 Official Reference →') : null;
      if (bsRefBtn) {
        bsRefBtn.type = 'button';
        bsRefBtn.style.marginTop = '8px';
        bsRefBtn.onclick = () => navigateTo('bootstrap');
      }

      const hero = el('div', 'hero', [
        el('div', 'eyebrow', `UNIT ${unit.number} · ${unit.title}`),
        el('h1', '', `Lesson ${lesson.lessonNumber}: ${lesson.title}`),
        el('p', 'lede', lesson.summary),
        bsRefBtn,
      ]);

      const picker = el('div', 'picker-box');
      picker.append(el('div', 'picker-label', [
        el('span', '', `Lesson ${lesson.lessonNumber} Topics`),
        el('span', '', `${lesson.topics.length} topics`),
      ]));

      const tPills = el('div', 'topic-pills');
      const allBtn = el('button', `topic-pill ${state.topicIdx === 'all' ? 'on' : ''}`, `All ${lesson.topics.length} Topics`);
      allBtn.type = 'button';
      allBtn.onclick = () => navigateTo(unit.id, state.lessonIdx, 'all');
      tPills.append(allBtn);

      lesson.topics.forEach((tp, ti) => {
        const cls = `topic-pill ${state.topicIdx === ti ? 'on' : ''}`.trim();
        const b = el('button', cls, tp.title);
        b.type = 'button';
        b.onclick = () => navigateTo(unit.id, state.lessonIdx, ti);
        tPills.append(b);
      });
      picker.append(tPills);

      wrap.append(hero, picker);

      const bt = window.BOOK_THEORY && window.BOOK_THEORY[lesson.id];
      if (bt && bt.sections && bt.sections.length) {
        let openTheory = false;
        const btCard = el('section', 'book-theory-card');
        const btBtn = el('button', 'book-theory-tgl', [
          el('span', 'bt-tgl-l', [
            el('span', 'bt-pill', 'TEXTBOOK THEORY'),
            el('b', '', `Official Student Guide — Lesson ${lesson.lessonNumber} (${bt.pages})`),
          ]),
          el('span', 'bt-chev', 'Show ▾'),
        ]);
        btBtn.type = 'button';
        btBtn.setAttribute('aria-expanded', 'false');

        const btBody = el('div', 'book-theory-body');
        btBody.hidden = true;

        const secsWrap = el('div', 'bt-sections');
        bt.sections.forEach(s => {
          const secEl = el('div', 'bt-sec');
          if (s.heading) secEl.append(el('h4', 'bt-sec-h', s.heading));
          (s.blocks || []).forEach(b => {
            if (b.type === 'p') {
              secEl.append(el('p', 'bt-sec-p', [renderRichText(b.text)]));
            } else if (b.type === 'ul') {
              secEl.append(el('ul', 'tight bt-sec-ul', (b.items || []).map(it => el('li', '', [renderRichText(it)]))));
            }
          });
          secsWrap.append(secEl);
        });

        btBody.append(secsWrap);
        const btAr = buildArabicToggleBlock(bt.arabic, false, 'شرح النظري بالعربي');
        if (btAr) btBody.append(el('div', 'bt-ar-wrap', btAr));

        btBtn.onclick = () => {
          openTheory = !openTheory;
          btBody.hidden = !openTheory;
          btBtn.setAttribute('aria-expanded', String(openTheory));
          btBtn.querySelector('.bt-chev').textContent = openTheory ? 'Hide ▴' : 'Show ▾';
          btCard.classList.toggle('open', openTheory);
        };

        btCard.append(btBtn, btBody);
        wrap.append(btCard);
      }

      if (state.topicIdx === 'all') {
        const jump = el('div', 'jump-index', [
          el('b', 'small', 'Quick Topic Index: '),
          ...lesson.topics.map((tp, ti) => {
            const a = el('a', 'jump-link', tp.title);
            a.href = `#topic-${ti}`;
            a.onclick = (e) => {
              e.preventDefault();
              document.getElementById(`topic-${ti}`)?.scrollIntoView({ behavior: 'smooth' });
            };
            return a;
          }),
        ]);
        wrap.append(jump);
        lesson.topics.forEach((tp, ti) => {
          wrap.append(renderTopicBlock(unit, lesson, tp, ti));
        });
      } else {
        const ti = Math.min(state.topicIdx, lesson.topics.length - 1);
        wrap.append(renderTopicBlock(unit, lesson, lesson.topics[ti], ti));
      }

      const pnav = el('div', 'pagenav');
      if (state.topicIdx !== 'all' && state.topicIdx > 0) {
        const prevT = el('button', 'btn ghost', `← Topic ${state.topicIdx}`);
        prevT.type = 'button';
        prevT.onclick = () => navigateTo(unit.id, state.lessonIdx, state.topicIdx - 1);
        pnav.append(prevT);
      } else if (state.lessonIdx > 0) {
        const prevL = el('button', 'btn ghost', `← Lesson ${unit.lessons[state.lessonIdx - 1].lessonNumber}`);
        prevL.type = 'button';
        prevL.onclick = () => navigateTo(unit.id, state.lessonIdx - 1, 0);
        pnav.append(prevL);
      } else {
        pnav.append(el('span'));
      }

      if (state.topicIdx !== 'all' && state.topicIdx < lesson.topics.length - 1) {
        const nextT = el('button', 'btn dark', `Next Topic (${state.topicIdx + 2}/${lesson.topics.length}) →`);
        nextT.type = 'button';
        nextT.onclick = () => navigateTo(unit.id, state.lessonIdx, state.topicIdx + 1);
        pnav.append(nextT);
      } else if (state.lessonIdx < unit.lessons.length - 1) {
        const nextL = el('button', 'btn dark', `Next: Lesson ${unit.lessons[state.lessonIdx + 1].lessonNumber} →`);
        nextL.type = 'button';
        nextL.onclick = () => navigateTo(unit.id, state.lessonIdx + 1, 0);
        pnav.append(nextL);
      } else {
        const uIdx = BOOK.units.findIndex(x => x.id === unit.id);
        if (uIdx < BOOK.units.length - 1) {
          const nextU = BOOK.units[uIdx + 1];
          const btnU = el('button', 'btn dark', `Next: Unit ${nextU.number} — ${nextU.title} →`);
          btnU.type = 'button';
          btnU.onclick = () => navigateTo(nextU.id, 0, 0);
          pnav.append(btnU);
        } else {
          const btnG = el('button', 'btn dark', 'Terminology Glossary →');
          btnG.type = 'button';
          btnG.onclick = () => navigateTo('glossary');
          pnav.append(btnG);
        }
      }

      wrap.append(pnav, el('footer', '', `Unit ${unit.number} · ${unit.title} — WE Applied Technology Schools · Grade 2`));
      return wrap;
    }

    function renderGlossary() {
      const wrap = el('div', 'wrap');
      wrap.append(
        el('div', 'hero', [
          el('div', 'eyebrow', 'UNITS 9–12 TERMINOLOGY'),
          el('h1', '', 'Glossary'),
          el('p', 'lede', 'Every key web development term across HTML5, CSS3, Flexbox, Grid, JavaScript, DOM, and Bootstrap 5. Search or filter by category below.'),
        ])
      );
      const search = document.createElement('input');
      search.className = 'search';
      search.type = 'search';
      search.setAttribute('aria-label', 'Search glossary terms');
      search.placeholder = 'Search the glossary… e.g. flexbox, DOM, box-sizing, modal';

      const cats = ['All', 'HTML5', 'CSS3 & Layout', 'JavaScript & DOM', 'Bootstrap 5'];
      const list = el('div');
      const count = el('p', 'sub small');

      const draw = () => {
        const ql = search.value.trim().toLowerCase();
        const items = GLOSSARY.filter(([t, cat, d]) =>
          (state.glossCat === 'All' || cat === state.glossCat) &&
          (!ql || (t + ' ' + cat + ' ' + d).toLowerCase().includes(ql))
        );
        list.replaceChildren(...(items.length
          ? items.map(([t, cat, d]) => el('div', 'gitem', [el('div', 'gitem-head', [el('b', '', t), el('span', 'gitem-cat', cat)]), el('p', '', d)]))
          : [el('p', 'sub', 'No term matches your filter.')]));
        count.textContent = `${items.length} of ${GLOSSARY.length} terms`;
      };

      const filterBar = el('div', 'gloss-filters', makeSegGroup(cats, state.glossCat, c => { state.glossCat = c; draw(); }));
      search.addEventListener('input', draw);
      draw();

      const back = el('button', 'btn dark', 'Back to Overview →');
      back.type = 'button';
      back.onclick = () => navigateTo('overview');

      wrap.append(search, filterBar, list, count, el('div', 'pagenav', [el('span'), back]), el('footer', '', 'Web & Programming Development · Grade 2 · Glossary'));
      return wrap;
    }

    function renderLandingPage() {
      const page = el('div', 'landing-shell');

      // Lightweight top bar
      const cmdkBtn = el('button', 'ctx-pref-btn ctx-cmdk-btn', [
        document.createTextNode('Search '),
        el('kbd', 'ctx-kbd', 'Ctrl K'),
      ]);
      cmdkBtn.type = 'button';
      cmdkBtn.onclick = () => openCommandPalette();

      const themeIcon = prefs.darkMode
        ? svgIcon('M12 3v2M12 19v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M3 12h2M19 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 14)
        : svgIcon('M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z', 14);
      const themeBtn = el('button', 'ctx-pref-btn', [themeIcon, document.createTextNode(prefs.darkMode ? ' Light' : ' Dark')]);
      themeBtn.type = 'button';
      themeBtn.setAttribute('aria-label', 'Toggle dark theme');
      themeBtn.onclick = () => {
        prefs.darkMode = !prefs.darkMode;
        if (prefs.darkMode) document.documentElement.dataset.theme = 'dark';
        else delete document.documentElement.dataset.theme;
        savePrefs(prefs);
        render();
      };

      const openBookBtn = el('button', 'btn small', 'Open Textbook →');
      openBookBtn.type = 'button';
      openBookBtn.onclick = () => navigateTo('overview');

      const nav = el('header', 'landing-nav', [
        el('div', 'landing-nav-in', [
          el('div', 'landing-brand', [
            brandLogoMark(34),
            el('div', '', [
              el('b', 'landing-brand-name', [document.createTextNode('WebDev '), el('span', 'sb-brand-pill', 'G2')]),
              el('div', 'sub small', 'Grade 2 Interactive Reference'),
            ]),
          ]),
          el('div', 'landing-nav-r', [cmdkBtn, themeBtn, openBookBtn]),
        ]),
      ]);

      // Calm hero
      const startBtn = el('button', 'btn', 'Open Official Textbook (Units 9–12) →');
      startBtn.type = 'button';
      startBtn.onclick = () => navigateTo('overview');

      const compBtn = el('a', 'btn ghost', 'Live Code Compiler ↗');
      compBtn.href = 'playground.html';

      const heroActions = [startBtn, compBtn];
      if (prefs.lastLoc) {
        const contBtn = el('button', 'btn ghost', `Continue: ${prefs.lastLoc.label} →`);
        contBtn.type = 'button';
        contBtn.onclick = () => navigateTo(prefs.lastLoc.unitId, prefs.lastLoc.lessonIdx, prefs.lastLoc.topicIdx);
        heroActions.push(contBtn);
      }

      const hero = el('section', 'landing-hero', [
        el('span', 'landing-pill', 'APPLIED TECHNOLOGY SCHOOLS · GRADE 2 · UNITS 9–12'),
        el('h1', '', 'Web & Programming Development — Grade 2'),
        el('p', 'landing-lede', 'Choose your learning track: study the official Grade 2 textbook with Arabic explanations and live labs, explore general web topics beyond the book, or dive into optional curriculum extensions.'),
        el('p', 'landing-ar', 'اختر مسارك بكل هدوء: المنهج الرسمي الكامل (الوحدات 9–12)، أو مواضيع عامة مجمّعة في البرمجة والويب، أو إضافات اختيارية مكملة لدروس الكتاب.'),
        el('div', 'landing-cta-row', heroActions),
      ]);
      hero.querySelector('.landing-ar').dir = 'rtl';
      hero.querySelector('.landing-ar').lang = 'ar';

      const genCount = window.BEYOND_BOOK ? window.BEYOND_BOOK.generalTopics.length : 0;
      const exCount = window.BEYOND_BOOK ? window.BEYOND_BOOK.curriculumExtras.length : 0;

      // 3 Primary Pathway Cards
      const makePathCard = (kicker, title, arSub, desc, meta, btnLabel, onClick, accentCls) => {
        const b = el('button', 'btn ghost small lp-btn', btnLabel);
        b.type = 'button';
        b.onclick = onClick;
        const arEl = el('div', 'lp-ar', arSub);
        arEl.dir = 'rtl';
        arEl.lang = 'ar';
        const c = el('article', `lp-card ${accentCls || ''}`, [
          el('div', 'lp-kicker', kicker),
          el('h2', '', title),
          arEl,
          el('p', 'sub small', desc),
          el('div', 'lp-foot', [el('span', 'lp-meta', meta), b]),
        ]);
        c.onclick = e => { if (e.target.tagName !== 'BUTTON') onClick(); };
        return c;
      };

      const paths = el('section', 'landing-paths', [
        makePathCard(
          'OFFICIAL CURRICULUM',
          'Grade 2 Textbook',
          'المنهج الدراسي الرسمي (الوحدات 9–12)',
          'All 20 lessons & 109 topics with Student Guide theory, Arabic explanations, embedded videos, visual labs, and live code compiler.',
          `4 Units · ${totals.totalTopics} Topics · ${totals.totalQuestions} Qs`,
          'Enter Textbook →',
          () => navigateTo('overview'),
          'lp-primary'
        ),
        ...(genCount > 0 ? [makePathCard(
          'BEYOND THE BOOK · PART 1',
          'General Web Topics',
          'مواضيع عامة مجمّعة في البرمجة والويب',
          'Essential developer knowledge outside the textbook with Arabic explanations and live examples.',
          `${genCount} General Topics · Arabic + Live Code`,
          'Explore General →',
          () => navigateTo('general'),
          'lp-general'
        )] : []),
        makePathCard(
          'BEYOND THE BOOK · PART 2',
          'Curriculum Extra Topics',
          'مواضيع إضافية مكملة لدروس المنهج',
          'Optional deep-dives extending specific lessons without cluttering the book: CSS variables, clamp(), @container, fetch(), localStorage, and BS5 Dark Mode.',
          `${exCount} Extra Deep-Dives · Linked to Units 9–12`,
          'Browse Extras →',
          () => navigateTo('extras'),
          'lp-extras'
        ),
      ]);

      // Quick tools strip
      const quickLinks = [
        ['Coding Games (11)', () => navigateTo('activities')],
        ['Bootstrap 5 Docs (16)', () => navigateTo('bootstrap')],
        ['Field Training (12 Labs)', () => navigateTo('training')],
        ['Exams & Bug Hunt', () => navigateTo('exams')],
        [`Glossary (${GLOSSARY.length})`, () => navigateTo('glossary')],
      ].map(([lbl, fn]) => {
        const b = el('button', 'landing-qchip', lbl);
        b.type = 'button';
        b.onclick = fn;
        return b;
      });

      const quickSec = el('section', 'landing-quick', [
        el('div', 'landing-quick-lbl', 'Quick Practice & Reference'),
        el('div', 'landing-quick-row', quickLinks),
      ]);

      const main = el('main', 'landing-main', [
        hero,
        paths,
        quickSec,
        el('footer', '', 'Web & Programming Development · Grade 2 — Applied Technology Schools'),
      ]);

      page.append(nav, main);
      return page;
    }

    function renderBeyondDetailPage(item, isExtra) {
      const wrap = el('div', 'wrap');
      const backTarget = isExtra
        ? (state.returnTo || item.parentRoute)
        : null;

      const makeReturnBar = () => {
        const bar = el('div', 'return-bar');
        const primaryBack = el('button', 'btn small', isExtra
          ? `← Back to ${backTarget.label}`
          : '← Back to General Topics');
        primaryBack.type = 'button';
        primaryBack.onclick = () => {
          if (isExtra && backTarget) {
            navigateTo(backTarget.unitId, backTarget.lessonIdx, backTarget.topicIdx);
          } else {
            navigateTo('general');
          }
        };
        bar.append(primaryBack);

        if (isExtra) {
          const allEx = el('button', 'btn ghost small', 'All Curriculum Extras');
          allEx.type = 'button';
          allEx.onclick = () => navigateTo('extras');
          bar.append(allEx);
        } else {
          const homeBtn = el('button', 'btn ghost small', 'Home');
          homeBtn.type = 'button';
          homeBtn.onclick = () => navigateTo('home');
          bar.append(homeBtn);
        }
        return bar;
      };

      const arTitleEl = el('p', 'beyond-ar-title', item.arTitle);
      arTitleEl.dir = 'rtl';
      arTitleEl.lang = 'ar';

      const hero = el('div', 'hero', [
        el('div', 'eyebrow', isExtra
          ? `CURRICULUM EXTRA · EXTENDS UNIT ${item.unitNumber} · خارج المنهج`
          : `GENERAL TOPIC · ${item.category.toUpperCase()} · خارج الكتاب`),
        el('h1', '', item.title),
        arTitleEl,
        el('p', 'lede', item.summary),
      ]);

      const sec = el('section', 'block');
      sec.append(
        el('div', 'step-pill', '1. Learn'),
        renderScannableParagraphs(item.explanation)
      );
      const arExp = buildArabicToggleBlock(item.arExplanation, prefs.showArabicAll, 'شرح بالعربي');
      if (arExp) sec.append(arExp);

      if (item.keyPoints && item.keyPoints.length) {
        sec.append(
          el('h4', '', 'Key Takeaways'),
          el('ul', 'tight', item.keyPoints.map(k => el('li', '', [renderRichText(k)])))
        );
        const arPts = buildArabicToggleBlock(item.arKeyPoints, prefs.showArabicAll, 'ملخص النقاط بالعربي');
        if (arPts) sec.append(arPts);
      }

      if (item.code) {
        sec.append(el('div', 'step-pill', '2. Try It Live'));
        const compInst = LiveCompiler.createCompilerUI({
          kicker: `Live Example · ${item.title}`,
          hideKicker: true,
          hidePrompt: true,
          html: item.code.html || '',
          css: item.code.css || '',
          js: item.code.js || '',
          tabs: item.code.tabs || ['html', 'css', 'js'],
          defaultTab: item.code.defaultTab || 'html',
          bootstrap: !!item.code.bootstrap,
          showConsole: !!item.code.showConsole,
        });
        state.compInsts.push(compInst);
        sec.append(compInst.el);
        const arCode = buildArabicToggleBlock(item.arCode, prefs.showArabicAll, 'شرح الكود بالعربي');
        if (arCode) sec.append(arCode);
      }

      if (item.tip) {
        sec.append(el('div', 'note watch-callout', [el('b', '', 'Pro Tip: '), renderRichText(item.tip)]));
      }

      wrap.append(
        makeReturnBar(),
        hero,
        sec,
        makeReturnBar(),
        el('footer', '', 'Beyond the Book · WebDev G2 Interactive Reference')
      );
      return wrap;
    }

    function renderGeneralHub() {
      if (!window.BEYOND_BOOK) return renderOverview();
      if (state.subId) {
        const found = window.BEYOND_BOOK.findGeneral(state.subId);
        if (found) return renderBeyondDetailPage(found, false);
      }
      const list = window.BEYOND_BOOK.generalTopics;
      const wrap = el('div', 'wrap');

      if (!list.length) {
        const arNote = el('p', 'beyond-ar-title', 'قريباً — جاري تجهيز مجموعة المواضيع العامة المختارة خارج الكتاب الدراسي.');
        arNote.dir = 'rtl';
        arNote.lang = 'ar';

        const backHome = el('button', 'btn ghost', '← Back to Home');
        backHome.type = 'button';
        backHome.onclick = () => navigateTo('home');
        const toExtras = el('button', 'btn', 'Explore Curriculum Extras (12) →');
        toExtras.type = 'button';
        toExtras.onclick = () => navigateTo('extras');
        const toBook = el('button', 'btn ghost', 'Open Official Textbook →');
        toBook.type = 'button';
        toBook.onclick = () => navigateTo('overview');

        const csCard = el('section', 'coming-soon-card', [
          el('span', 'landing-pill', 'COMING SOON · قريباً'),
          el('h1', '', 'General Web & Programming Topics'),
          arNote,
          el('p', 'lede', 'This section will gather curated general programming and web development topics beyond the Grade 2 textbook. Stay tuned — topics are on the way!'),
          el('div', 'landing-cta-row', [toExtras, toBook, backHome]),
        ]);
        wrap.append(csCard, el('footer', '', 'Beyond the Book · General Topics · WebDev G2'));
        return wrap;
      }

      const cats = ['All', ...Array.from(new Set(list.map(g => g.category)))];

      const arIntro = el('p', 'beyond-ar-title', 'مجموعة مواضيع عامة مهمة لأي مطور ويب — خارج إطار الكتاب الدراسي لتوسيع مداركك.');
      arIntro.dir = 'rtl';
      arIntro.lang = 'ar';

      wrap.append(el('div', 'hero', [
        el('div', 'eyebrow', 'BEYOND THE BOOK · PART 1'),
        el('h1', '', `General Web & Programming Topics (${list.length})`),
        arIntro,
        el('p', 'lede', 'Standalone practical topics every web developer should know: DNS & HTTPS, Git & GitHub, Accessibility, SEO, Free Deployment, Clean Code, and DevTools.'),
      ]));

      const grid = el('div', 'beyond-grid');
      const draw = () => {
        const filtered = state.genCat === 'All' ? list : list.filter(g => g.category === state.genCat);
        grid.replaceChildren(...filtered.map(g => {
          const arT = el('div', 'bc-ar', g.arTitle);
          arT.dir = 'rtl';
          arT.lang = 'ar';
          const btn = el('button', 'btn ghost small', 'Open Topic →');
          btn.type = 'button';
          btn.onclick = () => openGeneralTopic(g.id);
          const card = el('article', 'beyond-card', [
            el('span', 'gh-badge', g.category),
            el('h3', '', g.title),
            arT,
            el('p', 'sub small', g.summary),
            el('div', 'bc-foot', btn),
          ]);
          card.onclick = e => { if (e.target.tagName !== 'BUTTON') openGeneralTopic(g.id); };
          return card;
        }));
      };
      const filterBar = el('div', 'gloss-filters', makeSegGroup(cats, state.genCat, c => { state.genCat = c; draw(); }));
      draw();

      const backHome = el('button', 'btn ghost', '← Back to Home');
      backHome.type = 'button';
      backHome.onclick = () => navigateTo('home');
      const toExtras = el('button', 'btn dark', 'Explore Curriculum Extras →');
      toExtras.type = 'button';
      toExtras.onclick = () => navigateTo('extras');

      wrap.append(filterBar, grid, el('div', 'pagenav', [backHome, toExtras]), el('footer', '', 'Beyond the Book · General Topics · WebDev G2'));
      return wrap;
    }

    function renderExtrasHub() {
      if (!window.BEYOND_BOOK) return renderOverview();
      if (state.tab === 'extra' && state.subId) {
        const found = window.BEYOND_BOOK.findExtra(state.subId);
        if (found) return renderBeyondDetailPage(found, true);
      }
      const list = window.BEYOND_BOOK.curriculumExtras;
      const units = ['All', 'Unit 9', 'Unit 10', 'Unit 11', 'Unit 12'];
      const wrap = el('div', 'wrap');

      const arIntro = el('p', 'beyond-ar-title', 'مواضيع إضافية مكملة لدروس المنهج (خارج الكتاب) — مربوطة مباشرة بنهاية الدروس المرتبطة بها بدون تشتيت.');
      arIntro.dir = 'rtl';
      arIntro.lang = 'ar';

      wrap.append(el('div', 'hero', [
        el('div', 'eyebrow', 'BEYOND THE BOOK · PART 2'),
        el('h1', '', `Curriculum Extra Topics (${list.length})`),
        arIntro,
        el('p', 'lede', 'Optional modern extensions to Units 9–12. Each extra topic also appears as a subtle card at the bottom of its matching textbook topic, with a one-click return button.'),
      ]));

      const grid = el('div', 'beyond-grid');
      const draw = () => {
        const filtered = state.extraUnit === 'All'
          ? list
          : list.filter(x => `Unit ${x.unitNumber}` === state.extraUnit);
        grid.replaceChildren(...filtered.map(x => {
          const arT = el('div', 'bc-ar', x.arTitle);
          arT.dir = 'rtl';
          arT.lang = 'ar';
          const openBtn = el('button', 'btn ghost small', 'Explore Extra →');
          openBtn.type = 'button';
          openBtn.onclick = () => openExtraTopic(x.id, null);
          const card = el('article', 'beyond-card', [
            el('div', 'bc-top', [
              el('span', 'gh-badge', `Extends Unit ${x.unitNumber}`),
              el('span', 'sub small', x.parentRoute.label.split('·').slice(1).join('·').trim()),
            ]),
            el('h3', '', x.title),
            arT,
            el('p', 'sub small', x.summary),
            el('div', 'bc-foot', openBtn),
          ]);
          card.onclick = e => { if (e.target.tagName !== 'BUTTON') openExtraTopic(x.id, null); };
          return card;
        }));
      };
      const filterBar = el('div', 'gloss-filters', makeSegGroup(units, state.extraUnit, u => { state.extraUnit = u; draw(); }));
      draw();

      const backHome = el('button', 'btn ghost', '← Back to Home');
      backHome.type = 'button';
      backHome.onclick = () => navigateTo('home');
      const toBook = el('button', 'btn dark', 'Open Official Textbook →');
      toBook.type = 'button';
      toBook.onclick = () => navigateTo('overview');

      wrap.append(filterBar, grid, el('div', 'pagenav', [backHome, toBook]), el('footer', '', 'Beyond the Book · Curriculum Extras · WebDev G2'));
      return wrap;
    }

    function render() {
      destroyCompilers();

      if (state.tab === 'home') {
        root.replaceChildren(renderLandingPage());
        return;
      }

      const shell = el('div', 'shell');
      if (state.tab.startsWith('unit')) {
        const u = findUnit(state.tab);
        if (u) shell.dataset.unit = String(u.number);
      }

      const sb = renderSidebar(shell);
      const backdrop = el('div', 'sb-backdrop');
      backdrop.onclick = () => {
        state.sbMobileOpen = false;
        applyShellClasses(shell);
      };

      const ctxbar = renderCtxBar(shell);
      let page;
      if (state.tab === 'glossary') page = renderGlossary();
      else if (state.tab === 'general') page = renderGeneralHub();
      else if (state.tab === 'extras' || state.tab === 'extra') page = renderExtrasHub();
      else if (state.tab === 'training' && window.FieldTrainingModule) page = window.FieldTrainingModule.renderFieldTrainingPage(state.compInsts);
      else if (state.tab === 'exams' && window.AssessmentsModule) page = window.AssessmentsModule.renderExamsAndDebugPage(state.compInsts);
      else if (state.tab === 'activities' && window.InteractiveActivities) page = window.InteractiveActivities.renderActivitiesPage(navigateTo);
      else if (state.tab === 'extensions' && window.InteractiveActivities) page = window.InteractiveActivities.renderExtensionsPage();
      else if (state.tab === 'bootstrap' && window.BootstrapDocsModule) page = window.BootstrapDocsModule.renderBootstrapDocsPage();
      else if (state.tab.startsWith('unit')) page = renderUnitPage();
      else page = renderOverview();

      const mainCol = el('div', 'main-col', [ctxbar, page]);
      shell.append(sb, backdrop, mainCol);
      applyShellClasses(shell);
      root.replaceChildren(shell);
    }

    window.addEventListener('resize', () => {
      const shell = root.querySelector('.shell');
      if (shell) applyShellClasses(shell);
    });
    window.addEventListener('hashchange', () => { readHash(); render(); });
    readHash();
    render();
  }

  window.InteractiveBook = { mount: mountInteractiveBook };
})();
