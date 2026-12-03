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
      { kind: 'Games', title: 'Coding Games & Activities (22 Studios)', sub: 'HTML5 Forms, Box Model, Position, Grid, Flexbox, JS, DOM, ES6, Bootstrap 5...', go: () => navigateTo('activities') },
      { kind: 'Game', title: 'HTML5 Tag Craft (Unit 9 Game)', sub: 'Write HTML5 lists, forms, tables & attributes', hay: 'html5 tag craft form table list game u9', go: () => { window.__openGameKey = 'html'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Form Architect (HTML5 Validation Game)', sub: 'Build required inputs, radios, ranges & select forms', hay: 'form architect html5 validation input radio select textarea game u9', go: () => { window.__openGameKey = 'formarch'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Structure Coder (HTML5 & CSS Game)', sub: 'Write HTML5 skeleton, semantic landmarks & flex CSS', hay: 'structure coder html5 semantic skeleton game u9', go: () => { window.__openGameKey = 'order'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Box Model Fit (CSS Box-Sizing Game)', sub: 'Master width, padding, border, margin & border-box live', hay: 'box model fit border-box padding margin width sizing game u9', go: () => { window.__openGameKey = 'boxfit'; navigateTo('activities'); } },
      { kind: 'Game', title: 'CSS Style Builder (Box Model & Styling)', sub: 'Write CSS declarations to match target shapes', hay: 'css style builder declaration deck box model game u9 u10', go: () => { window.__openGameKey = 'deck'; navigateTo('activities'); } },
      { kind: 'Game', title: 'CSS Value Coder (Sizing & Spacing)', sub: 'Write px, deg, radius & gap CSS to match targets', hay: 'css value coder eyeball width radius gap game u9 u10', go: () => { window.__openGameKey = 'eye'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Style It Live (Before / After CSS)', sub: 'Write CSS for raw HTML & slide to compare target', hay: 'style it live before after css card navbar game u9', go: () => { window.__openGameKey = 'beforeafter'; navigateTo('activities'); } },
      { kind: 'Game', title: 'CSS Selectors Challenge', sub: 'Target DOM elements precisely', hay: 'css selectors class id pseudo game u9 u10', go: () => { window.__openGameKey = 'sel'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Position & Z-Index Rescue (CSS Layout Game)', sub: 'Pin badges, center overlays & layer cards with z-index', hay: 'position z-index rescue relative absolute overlay layer game u9', go: () => { window.__openGameKey = 'posrescue'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Specificity Override Arena', sub: 'Write stronger CSS selectors to beat rival rules', hay: 'specificity override showdown selector priority game u9 u10', go: () => { window.__openGameKey = 'spec'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Flexbox Pond (CSS Flexbox Game)', sub: 'Align & wrap flex items live', hay: 'flexbox pond flex justify-content align-items game u10', go: () => { window.__openGameKey = 'flex'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Grid Garden (CSS Grid Game)', sub: 'Interactive CSS Grid columns & rows challenge', hay: 'grid garden css grid columns rows game u10', go: () => { window.__openGameKey = 'grid'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Shape Battle (CSS3 Transforms)', sub: 'Write CSS3 shapes & slide wipe comparison', hay: 'shape battle transform rotate gradient game u10', go: () => { window.__openGameKey = 'battle'; navigateTo('activities'); } },
      { kind: 'Game', title: 'JS Logic Lab (Conditionals & Functions)', sub: 'Write JS if/else, ternary, switch & loops', hay: 'js logic lab conditionals if else switch ternary function game u11', go: () => { window.__openGameKey = 'jslogic'; navigateTo('activities'); } },
      { kind: 'Game', title: 'JS Code Bot Maze', sub: 'Program JavaScript loops & steps', hay: 'js javascript code bot maze loop game u11', go: () => { window.__openGameKey = 'bot'; navigateTo('activities'); } },
      { kind: 'Game', title: 'DOM Hacker Studio', sub: 'Write querySelector, classList & click event listeners', hay: 'dom hacker queryselector classlist addeventlistener game u11', go: () => { window.__openGameKey = 'dom'; navigateTo('activities'); } },
      { kind: 'Game', title: 'ES6 Array Pipeline', sub: 'Write .filter(), .map(), .reduce() & template literals', hay: 'es6 array pipeline map filter reduce template literals game u11', go: () => { window.__openGameKey = 'es6'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Bootstrap 5 Grid Builder', sub: 'Build 12-column responsive rows', hay: 'bootstrap grid 12 col responsive game u12', go: () => { window.__openGameKey = 'bs'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Bootstrap 5 Component Studio', sub: 'Write Bootstrap buttons, badges, alerts, cards & lists', hay: 'bootstrap components card alert badge button list-group game u12', go: () => { window.__openGameKey = 'bscomp'; navigateTo('activities'); } },
      { kind: 'Game', title: 'Bootstrap 5 Utilities & Plugins Lab', sub: 'Code Bootstrap spacing, flex utilities & Data API collapse/modal', hay: 'bootstrap utilities plugins data-bs-toggle collapse modal flex spacing game u12', go: () => { window.__openGameKey = 'bsutil'; navigateTo('activities'); } },
      { kind: 'Docs', title: 'Bootstrap 5 Official Docs Cheat Sheet (v5.3.3)', sub: '16 offline interactive BS5 sections', go: () => navigateTo('bootstrap') },
      { kind: 'Docs', title: 'Learn Tailwind CSS (v4 Official Guide + Video)', sub: 'Utility-first intro, Vite/CLI/CDN install, roadmap & video reference', hay: 'tailwind css v4 utility first install vite cli cdn video learn', go: () => navigateTo('tailwind') },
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

      function fuzzyScore(q, text) {
        const t = text.toLowerCase();
        if (t.includes(q)) return t.startsWith(q) ? 100 : 80;
        const qWords = q.split(/\s+/).filter(Boolean);
        const tWords = t.split(/[^a-z0-9]+/).filter(Boolean);
        let hits = 0;
        for (const qw of qWords) {
          if (t.includes(qw)) { hits += 2; continue; }
          // 1-edit typo tolerance for words >= 4 chars
          if (qw.length >= 4) {
            const close = tWords.some(tw => {
              if (Math.abs(tw.length - qw.length) > 1) return false;
              let diff = 0, i = 0, j = 0;
              while (i < qw.length && j < tw.length) {
                if (qw[i] === tw[j]) { i++; j++; }
                else {
                  diff++;
                  if (diff > 1) return false;
                  if (qw[i] === tw[j + 1] && qw[i + 1] === tw[j]) { i += 2; j += 2; }
                  else if (qw.length > tw.length) i++;
                  else if (tw.length > qw.length) j++;
                  else { i++; j++; }
                }
              }
              return diff + (qw.length - i) + (tw.length - j) <= 1;
            });
            if (close) { hits += 1.5; continue; }
          }
          // Subsequence fallback
          let qi = 0;
          for (let ti = 0; ti < t.length && qi < qw.length; ti++) {
            if (t[ti] === qw[qi]) qi++;
          }
          if (qi === qw.length && qw.length >= 3) hits += 0.6;
        }
        return hits > 0 ? Math.round((hits / (qWords.length * 2)) * 70) : 0;
      }

      function renderResults() {
        const q = inp.value.trim().toLowerCase();
        if (!q) {
          matches = searchIndex.slice(0, 10);
        } else {
          matches = searchIndex
            .map(it => {
              const hay = it.hay || `${it.title} ${it.sub}`;
              let sc = fuzzyScore(q, hay);
              if (sc > 0 && it.kind === 'Game' && (q.length <= 6 && hay.toLowerCase().includes(q))) sc += 25;
              return { it, sc };
            })
            .filter(x => x.sc >= 25)
            .sort((a, b) => b.sc - a.sc)
            .slice(0, 14)
            .map(x => x.it);
        }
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
      const syncTopBtn = () => {
        const vh = window.innerHeight;
        let overlapsMsg = false;
        document.querySelectorAll('.vis-status, .fb.show').forEach(m => {
          const r = m.getBoundingClientRect();
          if (r.height > 0 && r.bottom > vh - 96 && r.top < vh) overlapsMsg = true;
        });
        topBtn.classList.toggle('show', window.scrollY > 360 && !overlapsMsg);
      };
      window.addEventListener('scroll', syncTopBtn, { passive: true });
      document.addEventListener('click', () => setTimeout(syncTopBtn, 60));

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

    function syncHash(push = false) {
      let target = '#home';
      if (state.tab === 'home') {
        target = '#home';
      } else if (state.tab === 'extra' && state.subId) {
        const suffix = state.returnTo ? `?from=${state.returnTo.unitId}/${state.returnTo.lessonIdx}/${state.returnTo.topicIdx}` : '';
        target = `#extra/${state.subId}${suffix}`;
      } else if (['overview', 'glossary', 'activities', 'extensions', 'training', 'exams', 'bootstrap', 'tailwind', 'extras'].includes(state.tab)) {
        target = `#${state.tab}`;
      } else {
        const u = findUnit(state.tab);
        if (u) {
          if (state.lessonIdx == null) {
            target = `#${u.id}`;
          } else {
            const l = u.lessons[state.lessonIdx];
            if (l) {
              target = state.topicIdx == null ? `#${u.id}/${l.id}` : `#${u.id}/${l.id}/${state.topicIdx}`;
            } else {
              target = `#${u.id}`;
            }
          }
        } else {
          target = `#${state.tab}`;
        }
      }
      if (push && location.hash !== target) {
        history.pushState(null, '', target);
      } else {
        history.replaceState(null, '', target);
      }
    }

    function readHash() {
      const raw = (location.hash || '').replace(/^#/, '');
      const [h, qs] = raw.split('?');
      state.subId = null;
      if (!h || h === 'home') { state.tab = 'home'; return; }
      if (h === 'overview') { state.tab = 'overview'; return; }
      if (h === 'general' || h.startsWith('general/')) {
        const hasGen = window.BEYOND_BOOK && window.BEYOND_BOOK.generalTopics && window.BEYOND_BOOK.generalTopics.length > 0;
        if (!hasGen) {
          state.tab = 'home';
          history.replaceState(null, '', '#home');
          return;
        }
        state.tab = 'general';
        state.subId = h.startsWith('general/') ? h.slice('general/'.length) : null;
        return;
      }
      if (['glossary', 'activities', 'extensions', 'training', 'exams', 'bootstrap', 'tailwind', 'extras'].includes(h)) {
        state.tab = h;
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
      const parts = h.split('/');
      const [uid, lid, tidx] = parts;
      const u = findUnit(uid);
      if (!u) { state.tab = 'home'; return; }
      state.tab = u.id;
      state.openUnits = { [u.id]: true };
      if (!lid) {
        state.lessonIdx = null;
        state.topicIdx = null;
        return;
      }
      const li = u.lessons.findIndex(l => l.id === lid);
      if (li < 0) {
        state.lessonIdx = null;
        state.topicIdx = null;
        return;
      }
      state.lessonIdx = li;
      if (tidx == null || tidx === '') {
        state.topicIdx = null;
        return;
      }
      const l = u.lessons[state.lessonIdx];
      if (tidx === 'all') {
        state.topicIdx = 'all';
      } else {
        const idx = parseInt(tidx, 10);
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
      syncHash(true);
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
        if (!q || 'activities games grid garden flexbox selector bot bootstrap eyeball match html dom es6 logic'.includes(q)) {
          practiceRows.push(makeNavRow('activities', 'Coding Games', '18 games', 'M6 12h4m-2-2v4m7-3h.01M18 13h.01M5 7h14a3 3 0 0 1 3 3v4a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5v-4a3 3 0 0 1 3-3z'));
        }
        if (practiceRows.length) {
          navList.append(el('div', 'sb-sec-lbl', 'Practice & Labs'));
          practiceRows.forEach(r => navList.append(r));
        }

        const refRows = [];
        if (!q || 'bootstrap 5 docs official reference grid modal accordion carousel navbar forms'.includes(q)) {
          refRows.push(makeNavRow('bootstrap', 'Bootstrap 5 Docs', '16 docs', 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'));
        }
        if (!q || 'tailwind css v4 utility first install vite cli cdn video learn'.includes(q)) {
          refRows.push(makeNavRow('tailwind', 'Learn Tailwind CSS', 'v4 + Video', 'M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z'));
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
      const menuBtn = el('button', 'menu-btn', [
        svgIcon('M3 6h18M3 12h18M3 18h18', 16),
        el('span', 'ctx-btn-lbl', 'Menu'),
      ]);
      menuBtn.type = 'button';
      menuBtn.setAttribute('aria-label', 'Toggle navigation sidebar');
      menuBtn.onclick = () => {
        if (isMobileViewport()) state.sbMobileOpen = !state.sbMobileOpen;
        else state.sbCollapsed = !state.sbCollapsed;
        applyShellClasses(shell);
      };

      const compact = window.innerWidth <= 720;
      const crumbParts = [];
      const addLink = (label, href) => {
        const a = el('a', 'crumb-link', label);
        a.href = href;
        crumbParts.push(a);
      };
      const addSep = () => {
        const s = el('span', 'crumb-sep', '›');
        s.setAttribute('aria-hidden', 'true');
        crumbParts.push(s);
      };
      const addCur = (label) => {
        const cur = el('span', 'crumb-cur', label);
        cur.setAttribute('aria-current', 'page');
        crumbParts.push(cur);
      };

      if (state.tab === 'overview') {
        addCur(compact ? 'Book' : 'Book Overview');
      } else if (state.tab === 'glossary') {
        addLink('Book', '#overview'); addSep();
        addCur(compact ? 'Glossary' : `Glossary (${GLOSSARY.length} terms)`);
      } else if (state.tab === 'training') {
        addLink('Book', '#overview'); addSep();
        addCur(compact ? 'Field Training' : 'Field Training Guide');
      } else if (state.tab === 'exams') {
        addLink('Book', '#overview'); addSep();
        addCur(compact ? 'Exams' : 'Exams & Practice');
      } else if (state.tab === 'activities') {
        addLink('Book', '#overview'); addSep();
        addCur(compact ? 'Games' : 'Coding Games');
      } else if (state.tab === 'extensions') {
        addLink('Book', '#overview'); addSep();
        addCur('VS Code & UI Kit');
      } else if (state.tab === 'bootstrap') {
        addLink('Book', '#overview'); addSep();
        addCur('Bootstrap 5');
      } else if (state.tab === 'tailwind') {
        addLink('Book', '#overview'); addSep();
        addCur('Tailwind CSS');
      } else if (state.tab === 'extras' || state.tab === 'extra') {
        const ex = state.subId && window.BEYOND_BOOK ? window.BEYOND_BOOK.findExtra(state.subId) : null;
        if (ex) {
          addLink('Extras', '#extras'); addSep();
          addCur(ex.title);
        } else {
          addLink('Book', '#overview'); addSep();
          addCur(compact ? 'Extras' : 'Curriculum Extras');
        }
      } else if (state.tab.startsWith('unit')) {
        const u = findUnit(state.tab);
        if (u) {
          const uLbl = compact ? `U${u.number}` : `Unit ${u.number}`;
          if (state.lessonIdx == null) {
            addLink('Book', '#overview'); addSep();
            addCur(uLbl);
          } else {
            const l = u.lessons[state.lessonIdx];
            const lLbl = compact ? `L${l ? l.lessonNumber : 1}` : `Lesson ${l ? l.lessonNumber : 1}`;
            if (state.topicIdx == null || !l) {
              addLink(uLbl, `#${u.id}`); addSep();
              addCur(lLbl);
            } else {
              addLink(uLbl, `#${u.id}`); addSep();
              addLink(lLbl, `#${u.id}/${l.id}`); addSep();
              const tLbl = state.topicIdx === 'all'
                ? (compact ? 'All' : 'All Topics')
                : (compact ? `T${state.topicIdx + 1}/${l.topics.length}` : `Topic ${state.topicIdx + 1}/${l.topics.length}`);
              addCur(tLbl);
            }
          }
        } else {
          addCur('Book');
        }
      } else {
        addCur('Book Overview');
      }

      const crumbNav = el('nav', 'crumb-nav', crumbParts);
      crumbNav.setAttribute('aria-label', 'Breadcrumb');

      // Quick Ctrl+K Search trigger
      const cmdkBtn = el('button', 'ctx-pref-btn ctx-cmdk-btn', [
        svgIcon('M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z', 15),
        el('span', 'ctx-btn-lbl', 'Search'),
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
          el('div', 'ctx-left', [menuBtn, crumbNav]),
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
          const arBtn = el('button', 'ar-tgl q-ar-btn', 'بالعربي');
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
            arBtn.textContent = openAr ? 'إخفاء بالعربي' : 'بالعربي';
          };
          qFootChildren.push(arBtn);
        }

        const order = shuffleOrder(q.options.length);
        const btnByOrig = {};
        order.forEach(origIdx => {
          const btn = el('button', 'opt', [renderRichText(q.options[origIdx])]);
          btn.type = 'button';
          btnByOrig[origIdx] = btn;
          btn.onclick = () => {
            opts.querySelectorAll('.opt').forEach(b => b.classList.remove('right', 'wrong'));
            if (origIdx === q.answer) {
              btn.classList.add('right');
              fb.className = 'fb show good';
              const otherWhy = q.hintByOption
                ? Object.entries(q.hintByOption).filter(([k]) => Number(k) !== q.answer).map(([, v]) => v)[0]
                : '';
              fb.replaceChildren(
                el('div', '', `✓ Correct! ${q.why}`),
                otherWhy ? el('div', 'sub small', `Why other options are wrong: ${otherWhy}`) : null
              );
            } else {
              btn.classList.add('wrong');
              if (btnByOrig[q.answer]) btnByOrig[q.answer].classList.add('right');
              fb.className = 'fb show bad';
              const specific = q.hintByOption && q.hintByOption[origIdx];
              fb.replaceChildren(
                el('div', '', `✗ ${specific || q.hint || 'That choice does not match this concept.'}`),
                el('div', 'sub small', `✓ Correct: ${q.options[q.answer]} — ${q.why}`)
              );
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
      const explainLine = (raw) => {
        const s = raw.trim();
        if (!s || s === '{' || s === '}' || s === ');') return null;
        if (/^<!DOCTYPE/i.test(s)) return 'Declares HTML5 document mode so browsers render modern standards.';
        if (/^<html/i.test(s)) return 'Root element wrapping the entire webpage.';
        if (/^<head/i.test(s)) return 'Metadata section (title, styles, viewport) not shown directly on the page.';
        if (/^<body/i.test(s)) return 'Visible page content rendered inside the browser window.';
        if (/^<(header|nav|main|section|article|aside|footer)/i.test(s)) return `Semantic HTML5 landmark (<${s.match(/^<(\w+)/i)[1]}>) describing page structure.`;
        if (/^<h[1-6]/i.test(s)) return 'Heading element establishing visual and document hierarchy.';
        if (/^<p[\s>]/i.test(s)) return 'Paragraph block of body text.';
        if (/^<a\s/i.test(s)) return 'Hyperlink navigating to another URL, section, or file via href.';
        if (/^<img\s/i.test(s)) return 'Embeds an image (src) with accessible fallback description (alt).';
        if (/^<(ul|ol|li)/i.test(s)) return 'List structure organizing related items.';
        if (/^<(table|tr|th|td)/i.test(s)) return 'HTML table structure for rows, headers, and data cells.';
        if (/^<(form|input|label|button|select|textarea)/i.test(s)) return 'Interactive form control for collecting or submitting user input.';
        if (/^<\//.test(s)) return `Closes the ${s.replace(/[<\/>]/g, '')} element.`;
        if (/display\s*:\s*grid/i.test(s)) return 'Turns the container into a 2D CSS Grid layout.';
        if (/display\s*:\s*flex/i.test(s)) return 'Turns the container into a 1D Flexbox row/column layout.';
        if (/grid-template/i.test(s)) return 'Defines the number and widths/heights of Grid tracks.';
        if (/justify-content|align-items/i.test(s)) return 'Aligns child items along the main or cross axis.';
        if (/^(margin|padding|border|box-sizing)/i.test(s)) return 'Controls Box Model spacing, border, or sizing calculation.';
        if (/^(color|background|font-|line-height)/i.test(s)) return 'Sets typography or color styling for the matched element.';
        if (/^@media/i.test(s)) return 'Media query applying responsive styles when the viewport condition matches.';
        if (/^(const|let|var)\s+/i.test(s)) return 'Declares a JavaScript variable to store a value or DOM reference.';
        if (/addEventListener/i.test(s)) return 'Listens for a user/browser event and runs a callback function.';
        if (/querySelector|getElementById/i.test(s)) return 'Selects an HTML element from the DOM so JavaScript can read or update it.';
        if (/console\.log/i.test(s)) return 'Prints a value to the browser console for inspection and debugging.';
        if (/^function\s+|=>/.test(s)) return 'Defines a reusable JavaScript function.';
        if (/^(if|else|for|while)\b/.test(s)) return 'Control-flow statement deciding when or how many times code runs.';
        if (/^\.[a-zA-Z0-9_-]+|^#[a-zA-Z0-9_-]+/.test(s) && s.endsWith('{')) return `CSS selector targeting "${s.replace('{', '').trim()}" elements.`;
        if (s.includes(':')) return `Sets the "${s.split(':')[0].trim()}" property to "${s.split(':').slice(1).join(':').replace(/;$/, '').trim()}".`;
        return 'Executes this markup or code statement as part of the example.';
      };

      const explainBtn = el('button', 'code-copy-btn', 'What does this code do?');
      explainBtn.type = 'button';
      const explainBox = el('div', 'code-explain-box');
      explainBox.hidden = true;
      let explainBuilt = false;
      explainBtn.onclick = () => {
        if (!explainBuilt) {
          const lines = code.split('\n').map(l => ({ raw: l.trim(), desc: explainLine(l) })).filter(x => x.desc);
          const list = el('ul', 'code-explain-list', lines.slice(0, 14).map(x => el('li', '', [
            el('code', 'mono', x.raw.slice(0, 56) + (x.raw.length > 56 ? '…' : '')),
            document.createTextNode(' — ' + x.desc),
          ])));
          const tryBtn = el('button', 'btn ghost small', 'Try in Lab ↓');
          tryBtn.type = 'button';
          tryBtn.onclick = () => {
            const labCard = wrap.closest('section')?.querySelector('.lc-card');
            if (labCard) labCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            else window.open('playground.html', '_blank', 'noopener');
          };
          explainBox.append(list, tryBtn);
          explainBuilt = true;
        }
        explainBox.hidden = !explainBox.hidden;
        explainBtn.setAttribute('aria-expanded', String(!explainBox.hidden));
      };

      copyBtn.onclick = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(() => {});
        }
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
      };
      wrap.append(
        el('div', 'code-card-head', [el('span', '', 'Syntax Reference'), el('div', 'code-card-acts', [explainBtn, copyBtn])]),
        el('pre', 'syntax-pre', code),
        explainBox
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
      const readPill = el('div', 'step-pill', '1. Read');
      readPill.id = `sec-read-${idx}`;
      sec.append(readPill);
      sec.append(renderScannableParagraphs(tp.explanation));

      if (tp.details && tp.details.length) {
        tp.details.forEach(d => {
          sec.append(el('div', 'detail-block', [el('h4', '', d.heading), el('p', '', [renderRichText(d.text)])]));
        });
      }

      const arExp = buildArabicToggleBlock(tp.explanation_ar, false, 'شرح بالعربي');
      if (arExp) sec.append(arExp);

      if (tp.analogy) {
        const anText = String(tp.analogy || '').toLowerCase() + ' ' + String(tp.title || '').toLowerCase();
        let svgMarkup = '';
        let svgAlt = '';
        if (/server|browser|restaurant|waiter|kitchen|client/.test(anText)) {
          svgAlt = 'Diagram showing Browser requesting a page and Server returning HTML/CSS/JS response';
          svgMarkup = '<svg viewBox="0 0 320 76" width="100%" height="76" role="img" aria-label="' + svgAlt + '"><rect x="8" y="16" width="96" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="56" y="42" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Browser</text><path d="M112 30h92M196 24l8 6-8 6" fill="none" stroke="var(--accent-text)" stroke-width="2" stroke-linecap="round"/><text x="160" y="22" text-anchor="middle" fill="var(--accent-text)" font-size="11">Request</text><path d="M204 48h-92M120 42l-8 6 8 6" fill="none" stroke="var(--green)" stroke-width="2" stroke-linecap="round"/><text x="160" y="65" text-anchor="middle" fill="var(--green)" font-size="11">HTML/CSS/JS</text><rect x="216" y="16" width="96" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="264" y="42" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Server</text></svg>';
        } else if (/box model|margin|padding|border|frame/.test(anText)) {
          svgAlt = 'Diagram of the CSS Box Model nested layers: Margin, Border, Padding, Content';
          svgMarkup = '<svg viewBox="0 0 320 96" width="100%" height="96" role="img" aria-label="' + svgAlt + '"><rect x="10" y="6" width="300" height="84" rx="8" fill="none" stroke="var(--faint)" stroke-dasharray="4 3" stroke-width="1.5"/><text x="20" y="20" fill="var(--sub)" font-size="11">Margin</text><rect x="46" y="22" width="228" height="58" rx="6" fill="none" stroke="var(--accent-text)" stroke-width="2"/><text x="56" y="36" fill="var(--accent-text)" font-size="11">Border</text><rect x="82" y="38" width="156" height="34" rx="5" fill="none" stroke="var(--green)" stroke-width="1.5"/><text x="160" y="59" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Padding + Content</text></svg>';
        } else if (/flex|justify|align/.test(anText)) {
          svgAlt = 'Diagram of a CSS Flexbox row aligning 3 equal items along the main axis';
          svgMarkup = '<svg viewBox="0 0 320 72" width="100%" height="72" role="img" aria-label="' + svgAlt + '"><rect x="8" y="10" width="304" height="52" rx="8" fill="none" stroke="var(--line)" stroke-width="1.8"/><rect x="24" y="20" width="74" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-text)" stroke-width="1.5"/><text x="61" y="40" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="700">Item 1</text><rect x="123" y="20" width="74" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-text)" stroke-width="1.5"/><text x="160" y="40" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="700">Item 2</text><rect x="222" y="20" width="74" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent-text)" stroke-width="1.5"/><text x="259" y="40" text-anchor="middle" fill="var(--accent-text)" font-size="12" font-weight="700">Item 3</text></svg>';
        } else if (/grid|column|row|bootstrap/.test(anText)) {
          svgAlt = 'Diagram of a 2D CSS Grid with 3 columns and 2 rows';
          svgMarkup = '<svg viewBox="0 0 320 76" width="100%" height="76" role="img" aria-label="' + svgAlt + '"><rect x="10" y="8" width="94" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-text)"/><rect x="113" y="8" width="94" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-text)"/><rect x="216" y="8" width="94" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-text)"/><rect x="10" y="42" width="197" height="26" rx="5" fill="var(--green-bg)" stroke="var(--green)"/><rect x="216" y="42" width="94" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent-text)"/><text x="108" y="59" text-anchor="middle" fill="var(--green)" font-size="11" font-weight="700">span 2 cols</text></svg>';
        } else if (/dom|tree|document|event|javascript|function|loop/.test(anText)) {
          svgAlt = 'Diagram of the DOM tree with document root branching to head and body elements';
          svgMarkup = '<svg viewBox="0 0 320 76" width="100%" height="76" role="img" aria-label="' + svgAlt + '"><rect x="114" y="6" width="92" height="24" rx="6" fill="var(--accent-soft)" stroke="var(--accent-text)"/><text x="160" y="22" text-anchor="middle" fill="var(--accent-text)" font-size="11" font-weight="700">document</text><path d="M160 30v10M86 40h148M86 40v8M234 40v8" stroke="var(--faint)" stroke-width="1.6" fill="none"/><rect x="44" y="48" width="84" height="22" rx="5" fill="none" stroke="currentColor"/><text x="86" y="63" text-anchor="middle" fill="currentColor" font-size="11">&lt;head&gt;</text><rect x="192" y="48" width="84" height="22" rx="5" fill="none" stroke="currentColor"/><text x="234" y="63" text-anchor="middle" fill="currentColor" font-size="11">&lt;body&gt;</text></svg>';
        }
        const anBox = el('div', 'note analogy', [el('b', '', 'Analogy'), renderRichText(tp.analogy)]);
        if (svgMarkup) {
          const fig = el('div', 'analogy-svg-wrap');
          fig.innerHTML = svgMarkup;
          anBox.append(fig);
        }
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
      let seePill = null;
      if (vis) {
        seePill = el('div', 'step-pill', '2. See');
        seePill.id = `sec-see-${idx}`;
        sec.append(seePill, vis);
      }

      const videoSlot = buildVideoSlot(tp, topicKey);
      videoSlot.id = `sec-video-${idx}`;
      if (tp.videoPosition === 'beforeLab') sec.append(videoSlot);

      // Step 3: Try (Live Compiler)
      const tryPill = el('div', 'step-pill', vis ? '3. Try' : '2. Try');
      tryPill.id = `sec-try-${idx}`;
      sec.append(tryPill);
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
        // Unit 9: HTML5 & CSS3 Fundamentals
        'u9l1:2': { key: 'order', title: 'Structure Coder', desc: 'Write a complete HTML5 document skeleton & semantic landmarks.' },
        'u9l1:4': { key: 'html', title: 'HTML5 Tag Craft', desc: 'Write real HTML5 headings, lists, links, forms & tables.' },
        'u9l2:0': { key: 'formarch', title: 'Form Architect', desc: 'Build a real validated <form> with required email, labels & live checkValidity().' },
        'u9l2:1': { key: 'formarch', title: 'Form Architect', desc: 'Practice exclusive radio groups, number ranges, <select> & <textarea>.' },
        'u9l2:2': { key: 'html', title: 'HTML5 Tag Craft', desc: 'Code an HTML <table> with colspan merged headers.' },
        'u9l3:0': { key: 'beforeafter', title: 'Style It Live', desc: 'Write CSS for raw HTML & slide to compare with the target.' },
        'u9l3:1': { key: 'deck', title: 'CSS Style Builder', desc: 'Write CSS background, border & styling rules to match target shapes.' },
        'u9l3:2': { key: 'eye', title: 'CSS Value Coder', desc: 'Write width, border-radius, gap & font-size CSS to match targets.' },
        'u9l3:3': { key: 'boxfit', title: 'Box Model Fit', desc: 'Fix box-sizing overflow, exact padding/border & margin: 0 auto live.' },
        'u9l4:0': { key: 'sel', title: 'CSS Selectors Challenge', desc: 'Write exact class, ID, pseudo-class & attribute CSS selectors.' },
        'u9l4:2': { key: 'posrescue', title: 'Position & Z-Index Rescue', desc: 'Pin badges, center overlays & lift cards above curtains with z-index.' },
        'u9l5:0': { key: 'spec', title: 'Specificity Override Arena', desc: 'Write higher-specificity CSS selectors to beat locked rival rules.' },
        'u9l5:1': { key: 'order', title: 'Structure Coder', desc: 'Write semantic <header>, <nav>, <main>, <article> & <footer> markup.' },
        'u9l5:2': { key: 'fix', title: 'Fix the Page', desc: 'Repair broken CSS layouts & box-sizing overflow bugs.' },
        // Unit 10: Flexbox, Grid, Transforms & Blog Project
        'u10l1:1': { key: 'flex', title: 'Flexbox Pond', desc: 'Write justify-content, align-items & flex-direction to land every frog.' },
        'u10l1:2': { key: 'flex', title: 'Flexbox Pond', desc: 'Master flex-wrap, align-content & gap across 7 live levels.' },
        'u10l2:2': { key: 'grid', title: 'Grid Garden', desc: 'Write grid-column, grid-row & grid-area to water every carrot.' },
        'u10l3:0': { key: 'grid', title: 'Grid Garden', desc: 'Practice line-based Grid placement, span & negative lines (-1).' },
        'u10l4:0': { key: 'sel', title: 'CSS Selectors Challenge', desc: 'Write :nth-child, :first-child & combinator selectors live.' },
        'u10l4:3': { key: 'battle', title: 'Shape Battle', desc: 'Write CSS3 gradients, border-radius & rotate() with wipe compare.' },
        'u10l4:5': { key: 'spec', title: 'Specificity Override Arena', desc: 'Beat rival CSS combinator rules by writing stronger selectors.' },
        'u10l5:1': { key: 'match', title: 'Code-to-UI Studio', desc: 'Write CSS to recreate real UI badges, grids & styled cards.' },
        // Unit 11: JavaScript, DOM & ES6
        'u11l2:0': { key: 'jslogic', title: 'JS Logic Lab', desc: 'Write if/else, ternary (? :), switch & functions to pass live tests.' },
        'u11l2:4': { key: 'bot', title: 'JS Code Bot Maze', desc: 'Write JavaScript for-loops & if (!frontClear()) to guide the robot.' },
        'u11l2:5': { key: 'jslogic', title: 'JS Logic Lab', desc: 'Write user-defined JS functions with parameters and return values.' },
        'u11l3:4': { key: 'dom', title: 'DOM Hacker Studio', desc: 'Write querySelector & textContent to transform a live DOM stage.' },
        'u11l4:0': { key: 'dom', title: 'DOM Hacker Studio', desc: 'Write querySelector, classList.add() & addEventListener() live.' },
        'u11l4:4': { key: 'dom', title: 'DOM Hacker Studio', desc: 'Wire a live click event listener to increment a counter.' },
        'u11l5:2': { key: 'es6', title: 'ES6 Array Pipeline', desc: 'Write .filter(), .map(), .reduce() & template literals to transform data.' },
        // Unit 12: Bootstrap 5
        'u12l2:1': { key: 'bs', title: 'Bootstrap 5 Grid Architect', desc: 'Write responsive col-*, col-md-* & col-lg-* classes across 5 levels.' },
        'u12l3:3': { key: 'bscomp', title: 'Bootstrap Component Studio', desc: 'Write Bootstrap 5 buttons, badges, alerts, cards & list-groups.' },
        'u12l3:4': { key: 'bscomp', title: 'Bootstrap Component Studio', desc: 'Build a Bootstrap .card with .card-body, .card-title & .card-text.' },
        'u12l4:0': { key: 'bsutil', title: 'Bootstrap Utilities & Plugins Lab', desc: 'Wire Bootstrap 5 Collapse & Modal Data API plus flex/spacing utilities.' },
        'u12l5:3': { key: 'bs', title: 'Bootstrap 5 Grid Architect', desc: 'Practice multi-breakpoint 12-column Bootstrap layouts.' },
      };
      const gc = GAME_CALLOUTS[topicKey];
      if (gc) {
        const gBtn = el('button', 'btn small', 'Play Coding Game →');
        gBtn.type = 'button';
        gBtn.onclick = () => {
          window.__openGameKey = gc.key;
          window.__returnToLesson = {
            unitId: unit.id,
            lessonIdx: state.lessonIdx,
            topicIdx: idx,
            label: `Unit ${unit.number} · Lesson ${lesson.lessonNumber}`,
          };
          navigateTo('activities');
        };
        sec.append(el('div', 'lesson-game-cta', [
          el('div', 'lesson-game-meta', [
            el('span', 'lesson-game-badge', '🎮 CODING GAME · WRITE CODE'),
            el('strong', 'lesson-game-title', gc.title),
            el('span', 'small sub', gc.desc),
          ]),
          gBtn,
        ]));
      }

      // Step 4: Test yourself
      const ths = tp.theoryQuestions || [];
      const pqs = tp.practicalQuestions || [];
      const fqs = tp.fillQuestions || [];
      let quizPill = null;
      if (ths.length || pqs.length || fqs.length) {
        quizPill = el('div', 'step-pill', vis ? '4. Test Yourself' : '3. Test Yourself');
        quizPill.id = `sec-quiz-${idx}`;
        sec.append(quizPill);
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

      // P3.1: Sticky in-page topic mini navigation (Read / See / Try / Quiz / Video)
      if (state.topicIdx !== 'all') {
        const navItems = [
          { lbl: 'Read', target: readPill },
          ...(seePill ? [{ lbl: 'See', target: seePill }] : []),
          { lbl: 'Try', target: tryPill },
          ...(quizPill ? [{ lbl: 'Quiz', target: quizPill }] : []),
          ...(videoSlot && videoSlot.childElementCount ? [{ lbl: 'Video', target: videoSlot }] : []),
        ];
        const miniNav = el('nav', 'topic-mini-nav');
        miniNav.setAttribute('aria-label', 'Topic sections');
        const navBtns = navItems.map((it, ni) => {
          const b = el('button', `topic-mini-btn ${ni === 0 ? 'on' : ''}`, it.lbl);
          b.type = 'button';
          b.onclick = () => {
            it.target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            navBtns.forEach(x => x.classList.remove('on'));
            b.classList.add('on');
          };
          return b;
        });
        miniNav.append(...navBtns);
        sec.insertBefore(miniNav, readPill);
        if (typeof IntersectionObserver !== 'undefined') {
          const io = new IntersectionObserver(entries => {
            entries.forEach(ent => {
              if (ent.isIntersecting) {
                const matchIdx = navItems.findIndex(x => x.target === ent.target);
                if (matchIdx >= 0) navBtns.forEach((b, bi) => b.classList.toggle('on', bi === matchIdx));
              }
            });
          }, { rootMargin: '-120px 0px -65% 0px', threshold: 0 });
          navItems.forEach(it => io.observe(it.target));
        }
      }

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

    function renderUnitIndexPage(unit) {
      const wrap = el('div', 'wrap');
      const hero = el('div', 'hero', [
        el('div', 'eyebrow', `UNIT ${unit.number} · ${unit.lessons.length} LESSONS`),
        el('h1', '', unit.title),
        unit.overview ? el('p', 'lede', unit.overview) : null,
      ]);
      const list = el('div', 'index-list', unit.lessons.map((l) => {
        const card = el('a', 'index-card', [
          el('div', 'index-card-top', [
            el('span', 'index-badge', `Lesson ${l.lessonNumber}`),
            el('span', 'index-meta', `${l.topics.length} topics`),
          ]),
          el('h3', 'index-title', l.title),
          l.overview ? el('p', 'sub small', l.overview) : null,
        ]);
        card.href = `#${unit.id}/${l.id}`;
        return card;
      }));
      const backOverview = el('a', 'btn ghost', '← Book Overview');
      backOverview.href = '#overview';
      const firstLesson = unit.lessons[0] ? (() => {
        const a = el('a', 'btn', `Start Lesson 1 →`);
        a.href = `#${unit.id}/${unit.lessons[0].id}/0`;
        return a;
      })() : null;
      wrap.append(hero, list, el('div', 'pagenav', [backOverview, firstLesson].filter(Boolean)));
      return wrap;
    }

    function renderLessonIndexPage(unit, lesson) {
      const wrap = el('div', 'wrap');
      const hero = el('div', 'hero', [
        el('div', 'eyebrow', `UNIT ${unit.number} · LESSON ${lesson.lessonNumber}`),
        el('h1', '', lesson.title),
        lesson.overview ? el('p', 'lede', lesson.overview) : null,
      ]);
      const list = el('div', 'index-list', lesson.topics.map((t, ti) => {
        const cleanTitle = t.title.replace(/^\d+\.\s*/, '');
        const qCount = (t.theoryQuestions || []).length + (t.practicalQuestions || []).length;
        const card = el('a', 'index-card', [
          el('div', 'index-card-top', [
            el('span', 'index-badge', `Topic ${ti + 1}`),
            el('span', 'index-meta', `${qCount} quiz Qs`),
          ]),
          el('h3', 'index-title', cleanTitle),
          t.explanation ? el('p', 'sub small', t.explanation.slice(0, 140) + (t.explanation.length > 140 ? '…' : '')) : null,
        ]);
        card.href = `#${unit.id}/${lesson.id}/${ti}`;
        return card;
      }));
      const backUnit = el('a', 'btn ghost', `← Unit ${unit.number} Lessons`);
      backUnit.href = `#${unit.id}`;
      const allLink = el('a', 'btn', `Read All ${lesson.topics.length} Topics →`);
      allLink.href = `#${unit.id}/${lesson.id}/all`;
      wrap.append(hero, list, el('div', 'pagenav', [backUnit, allLink]));
      return wrap;
    }

    function renderUnitPage() {
      const unit = findUnit(state.tab);
      if (!unit) return renderOverview();
      if (state.lessonIdx == null) return renderUnitIndexPage(unit);
      const lesson = unit.lessons[state.lessonIdx];
      if (!lesson) return renderUnitIndexPage(unit);
      if (state.topicIdx == null) return renderLessonIndexPage(unit, lesson);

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

      // Optional Advanced Deep-Dive Card (Distinct Color, Separated at Very End, Beyond the Textbook)
      const advData = window.LESSON_ADVANCED && window.LESSON_ADVANCED[lesson.id];
      if (advData && advData.items && advData.items.length) {
        let advOpen = false;
        const advWrap = el('section', 'lesson-adv-card');
        advWrap.setAttribute('aria-label', `Advanced optional topics for Lesson ${lesson.lessonNumber}`);

        const advBtn = el('button', 'lesson-adv-tgl', [
          el('div', 'lesson-adv-head', [
            el('div', 'lesson-adv-badges', [
              el('span', 'lesson-adv-badge', '✨ ADVANCED · BEYOND THE TEXTBOOK'),
              el('span', 'lesson-adv-badge-ar', 'إضافي متقدم · خارج المنهج الرسمي'),
            ]),
            el('h3', 'lesson-adv-title', `Level Up: Advanced Concepts for Lesson ${lesson.lessonNumber}`),
            el('p', 'lesson-adv-sub', `${advData.subtitle} — Optional real-world skills not in the official Student Guide.`),
            el('div', 'lesson-adv-pills', advData.items.map(it => el('span', 'lesson-adv-pill', it.title.split('(')[0].trim()))),
          ]),
          el('span', 'lesson-adv-chev', `Explore (${advData.items.length}) ▾`),
        ]);
        advBtn.type = 'button';
        advBtn.setAttribute('aria-expanded', 'false');

        const advBody = el('div', 'lesson-adv-body');
        advBody.hidden = true;

        advData.items.forEach((it, idx) => {
          const itemCard = el('div', 'lesson-adv-item');
          const copyBtn = el('button', 'code-copy-btn', 'Copy');
          copyBtn.type = 'button';
          copyBtn.onclick = () => {
            if (navigator.clipboard?.writeText) navigator.clipboard.writeText(it.code).catch(() => {});
            copyBtn.textContent = 'Copied ✓';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1100);
          };
          const codeHead = el('div', 'ext-top', [
            el('span', 'lesson-adv-num', `PRO TIP ${idx + 1}`),
            copyBtn,
          ]);
          itemCard.append(
            codeHead,
            el('h4', '', it.title),
            el('p', 'sub small', [renderRichText(it.summary)]),
            el('pre', 'vis-code-live small', it.code),
            buildArabicToggleBlock(it.ar, prefs.showArabicAll, 'شرح بالعربي')
          );
          advBody.append(itemCard);
        });

        advBtn.onclick = () => {
          advOpen = !advOpen;
          advBody.hidden = !advOpen;
          advBtn.setAttribute('aria-expanded', String(advOpen));
          advBtn.querySelector('.lesson-adv-chev').textContent = advOpen ? 'Hide ▴' : `Explore (${advData.items.length}) ▾`;
          advWrap.classList.toggle('open', advOpen);
        };

        advWrap.append(advBtn, advBody);
        wrap.append(el('div', 'lesson-adv-sep', el('span', '', 'OPTIONAL · BEYOND THE OFFICIAL STUDENT GUIDE')), advWrap);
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
          el('h1', '', 'Glossary & Flashcards'),
          el('p', 'lede', 'Every key web development term across HTML5, CSS3, Flexbox, Grid, JavaScript, DOM, and Bootstrap 5. Browse the list or flip interactive flashcards.'),
        ])
      );

      let mode = 'list'; // 'list' | 'cards'
      const modeSeg = el('div', 'seg seg-tabs');
      modeSeg.style.marginBottom = '14px';
      const listModeBtn = el('button', 'on', `List View (${GLOSSARY.length})`);
      const cardModeBtn = el('button', '', `Flashcards (${GLOSSARY.length})`);
      listModeBtn.type = 'button';
      cardModeBtn.type = 'button';
      modeSeg.append(listModeBtn, cardModeBtn);

      const search = document.createElement('input');
      search.className = 'search';
      search.type = 'search';
      search.setAttribute('aria-label', 'Search glossary terms');
      search.placeholder = 'Search the glossary… e.g. flexbox, DOM, box-sizing, modal';

      const cats = ['All', 'HTML5', 'CSS3 & Layout', 'JavaScript & DOM', 'Bootstrap 5'];
      const list = el('div');
      const count = el('p', 'sub small');

      // Flashcards container (P4.4 — zero tracking, prev/next/shuffle only)
      const fcWrap = el('div', 'fc-wrap');
      fcWrap.hidden = true;
      let fcDeck = GLOSSARY.slice();
      let fcIdx = 0;
      let fcFlipped = false;

      const GLOSS_AR = {
        'HTML': 'لغة ترميز النص التشعبي لبناء هيكل صفحات الويب.',
        '<!DOCTYPE html>': 'إعلان يحدد للمتصفح أن الصفحة مكتوبة بمعيار HTML5 الحديث.',
        'Browser': 'المتصفح (مثل Chrome وEdge) الذي يطلب الصفحة ويعرضها للمستخدم.',
        'Web Server': 'الخادم الذي يخزن ملفات الموقع ويرسلها للمتصفح عند الطلب.',
        'Sitemap': 'خريطة توضح صفحات الموقع وتسلسل التنقل بينها.',
        'Wireframe': 'مخطط مبدئي لتخطيط عناصر الصفحة قبل كتابة الكود.',
        'Self-Closing Tag': 'وسم HTML لا يحتاج إلى وسم إغلاق مثل br وhr وimg.',
        'Semantic HTML': 'وسوم دلالية (header, nav, main, footer) تصف معنى المحتوى.',
        '<form>': 'نموذج HTML يجمع مدخلات المستخدم مثل الحقول والأزرار.',
        'colspan / rowspan': 'خصائص لدمج خلايا الجدول أفقياً أو رأسياً.',
        '<iframe>': 'وسم لتضمين صفحة خارجية أو فيديو داخل صفحتك.',
        'CSS': 'لغة تنسيق صفحات الويب للتحكم بالألوان والخطوط والتخطيط.',
        'Box Model': 'نموذج الصندوق: كل عنصر يتكون من محتوى وحشوة وحدود وهامش.',
        'box-sizing: border-box': 'يجعل العرض والارتفاع يشملان الحشوة والحدود لمنع التمدد الزائد.',
        'Class (.name) vs ID (#name)': 'الـ Class يُعاد استخدامه لأكثر من عنصر، بينما الـ ID فريد لعنصر واحد.',
        'display': 'خاصية تحدد طريقة عرض العنصر (block, inline, flex, grid, none).',
        'position': 'خاصية تحدد تموضع العنصر (static, relative, absolute, fixed, sticky).',
        'z-index': 'يتحكم في ترتيب تراكب العناصر فوق بعضها (الأعلى يظهر في المقدمة).',
        'Media Query (@media)': 'قاعدة CSS لتطبيق تنسيقات متجاوبة حسب عرض الشاشة.',
        'Flexbox': 'نظام تخطيط أحادي البعد لمحاذاة وتوزيع العناصر في صف أو عمود.',
        'justify-content': 'توزيع العناصر على المحور الرئيسي في Flexbox أو Grid.',
        'align-items': 'محاذاة العناصر على المحور المتقاطع.',
        'flex-grow / flex-shrink / flex-basis': 'خصائص تحكم تمدد وانكماش وحجم العنصر داخل Flexbox.',
        'CSS Grid': 'نظام تخطيط ثنائي البعد للتحكم بالصفوف والأعمدة معاً.',
        'fr (Fractional Unit)': 'وحدة نسبية في CSS Grid لتوزيع المساحة المتاحة.',
        'repeat() & minmax()': 'دوال لتكرار الأعمدة وتحديد الحد الأدنى والأقصى لحجم المسار.',
        'grid-template-areas': 'تسمية مناطق الشبكة بالاسم لتخطيط مرئي سهل القراءة.',
        'Pseudo-class (:hover, :focus)': 'حالات تفاعلية للعنصر مثل مرور الفأرة أو التركيز.',
      };

      function drawFlashcard() {
        const [term, cat, def] = fcDeck[fcIdx];
        const arMeaning = GLOSS_AR[term] || `مصطلح (${cat}): ${def}`;
        const cardBtn = el('button', `fc-card ${fcFlipped ? 'flipped' : ''}`, [
          el('span', 'fc-kicker', `${cat} · Card ${fcIdx + 1} / ${fcDeck.length}`),
          el('div', 'fc-face', fcFlipped
            ? [
                el('div', 'fc-ar', arMeaning),
                el('p', 'sub small fc-en-def', def),
              ]
            : [
                el('div', 'fc-term', term),
                el('span', 'sub small', 'Tap card to flip for Arabic & definition'),
              ]
          ),
        ]);
        cardBtn.type = 'button';
        cardBtn.setAttribute('aria-label', fcFlipped ? `Showing meaning of ${term}. Tap to flip back.` : `${term}. Tap to flip card.`);
        cardBtn.onclick = () => { fcFlipped = !fcFlipped; drawFlashcard(); };

        const prevBtn = el('button', 'btn ghost', '← Previous');
        prevBtn.type = 'button';
        prevBtn.onclick = () => { fcIdx = (fcIdx - 1 + fcDeck.length) % fcDeck.length; fcFlipped = false; drawFlashcard(); };

        const shufBtn = el('button', 'btn ghost', 'Shuffle');
        shufBtn.type = 'button';
        shufBtn.onclick = () => {
          fcDeck = GLOSSARY.slice().sort(() => Math.random() - 0.5);
          fcIdx = 0; fcFlipped = false; drawFlashcard();
        };

        const nextBtn = el('button', 'btn', 'Next →');
        nextBtn.type = 'button';
        nextBtn.onclick = () => { fcIdx = (fcIdx + 1) % fcDeck.length; fcFlipped = false; drawFlashcard(); };

        fcWrap.replaceChildren(cardBtn, el('div', 'fc-controls', [prevBtn, shufBtn, nextBtn]));
      }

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

      const syncMode = (m) => {
        mode = m;
        listModeBtn.classList.toggle('on', m === 'list');
        cardModeBtn.classList.toggle('on', m === 'cards');
        search.hidden = m !== 'list';
        filterBar.hidden = m !== 'list';
        list.hidden = m !== 'list';
        count.hidden = m !== 'list';
        fcWrap.hidden = m !== 'cards';
        if (m === 'cards') drawFlashcard();
      };
      listModeBtn.onclick = () => syncMode('list');
      cardModeBtn.onclick = () => syncMode('cards');

      const back = el('button', 'btn dark', 'Back to Overview →');
      back.type = 'button';
      back.onclick = () => navigateTo('overview');

      wrap.append(modeSeg, search, filterBar, list, count, fcWrap, el('div', 'pagenav', [el('span'), back]), el('footer', '', 'Web & Programming Development · Grade 2 · Glossary'));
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
        ['Coding Games (18)', () => navigateTo('activities')],
        ['Bootstrap 5 Docs (16)', () => navigateTo('bootstrap')],
        ['Learn Tailwind CSS (v4)', () => navigateTo('tailwind')],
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
      else if (state.tab === 'tailwind' && window.TailwindDocsModule) page = window.TailwindDocsModule.renderTailwindDocsPage();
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
    window.addEventListener('hashchange', () => { readHash(); render(); window.scrollTo(0, 0); });
    window.addEventListener('popstate', () => { readHash(); render(); window.scrollTo(0, 0); });
    readHash();
    render();
  }

  window.InteractiveBook = { mount: mountInteractiveBook };
})();
