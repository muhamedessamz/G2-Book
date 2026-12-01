(() => {
  'use strict';

  const STORAGE_KEY = 'webdev-g2-ibook-progress-v3';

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

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        topicsDone: raw.topicsDone || {},
        theoryDone: raw.theoryDone || {},
        labsDone: raw.labsDone || {},
        lastLoc: raw.lastLoc || null,
      };
    } catch {
      return { topicsDone: {}, theoryDone: {}, labsDone: {}, lastLoc: null };
    }
  }

  function saveProgress(prog) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prog)); } catch {}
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

  function renderRichText(str) {
    const span = document.createElement('span');
    const parts = String(str).split(/(`[^`]+`)/g);
    for (const p of parts) {
      if (p.startsWith('`') && p.endsWith('`') && p.length >= 2) {
        const c = document.createElement('code');
        c.textContent = p.slice(1, -1);
        span.append(c);
      } else {
        span.append(document.createTextNode(p));
      }
    }
    return span;
  }

  function countTotals(units) {
    let totalTopics = 0;
    let totalChecks = 0;
    units.forEach(u => u.lessons.forEach(l => {
      totalTopics += l.topics.length;
      l.topics.forEach(tp => {
        totalChecks += (tp.theoryQuestions || []).length + (tp.practicalQuestions || []).length + (tp.lab && tp.lab.verify ? 1 : 0);
      });
    }));
    return { totalTopics, totalChecks };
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

  function buildVisualWidget(lessonId, topicIdx) {
    return window.InteractiveLabs ? window.InteractiveLabs.build(lessonId, topicIdx) : null;
  }

  function mountInteractiveBook(BOOK) {
    const root = document.getElementById('app');
    const prog = loadProgress();
    const totals = countTotals(BOOK.units);

    const state = {
      tab: 'overview',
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
      if (['overview', 'glossary', 'activities', 'extensions', 'training', 'exams'].includes(state.tab)) {
        history.replaceState(null, '', `#${state.tab}`);
      } else {
        const u = findUnit(state.tab);
        const l = u && u.lessons[state.lessonIdx];
        if (u && l) {
          history.replaceState(null, '', `#${u.id}/${l.id}/${state.topicIdx}`);
          prog.lastLoc = { unitId: u.id, lessonIdx: state.lessonIdx, topicIdx: state.topicIdx, label: `Unit ${u.number} · Lesson ${l.lessonNumber}` };
          saveProgress(prog);
        } else {
          history.replaceState(null, '', `#${state.tab}`);
        }
      }
    }

    function readHash() {
      const h = (location.hash || '').replace(/^#/, '');
      if (!h || h === 'overview') { state.tab = 'overview'; return; }
      if (['glossary', 'activities', 'extensions', 'training', 'exams'].includes(h)) { state.tab = h; return; }
      const [uid, lid, tidx] = h.split('/');
      const u = findUnit(uid);
      if (!u) { state.tab = 'overview'; return; }
      state.tab = u.id;
      state.openUnits[u.id] = true;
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

    function computeLessonScore(lesson) {
      let right = 0, total = 0;
      lesson.topics.forEach((tp, idx) => {
        (tp.theoryQuestions || []).forEach((_, qi) => {
          total++;
          if (prog.theoryDone[`th:${lesson.id}:${idx}:${qi}`]) right++;
        });
        (tp.practicalQuestions || []).forEach((_, qi) => {
          total++;
          if (prog.labsDone[`pq:${lesson.id}:${idx}:${qi}`]) right++;
        });
        if (tp.lab && tp.lab.verify) {
          total++;
          if (prog.labsDone[`${lesson.id}:${idx}`]) right++;
        }
      });
      return { right, total };
    }

    function computeDoneChecks() {
      return Object.keys(prog.theoryDone).length + Object.keys(prog.labsDone).length;
    }

    function navigateTo(tab, lessonIdx = 0, topicIdx = 0) {
      state.tab = tab;
      state.lessonIdx = lessonIdx;
      state.topicIdx = topicIdx;
      if (tab.startsWith('unit')) state.openUnits = { [tab]: true };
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

    function renderSidebar(shell) {
      const sb = el('aside', 'sidebar');
      sb.setAttribute('aria-label', 'Book Navigation');

      const brand = el('button', 'sb-brand', [
        el('span', 'sb-logo', '</>'),
        el('span', 'sb-brand-txt', [
          el('b', '', 'Web & Programming'),
          el('span', '', 'Grade 2 · Interactive Book'),
        ]),
      ]);
      brand.type = 'button';
      brand.onclick = () => navigateTo('overview');

      const closeBtn = el('button', 'sb-close-btn', '✕');
      closeBtn.type = 'button';
      closeBtn.title = 'Hide sidebar';
      closeBtn.onclick = () => {
        if (isMobileViewport()) state.sbMobileOpen = false;
        else state.sbCollapsed = true;
        applyShellClasses(shell);
      };

      const searchInp = document.createElement('input');
      searchInp.className = 'sb-search';
      searchInp.type = 'search';
      searchInp.placeholder = 'Search lessons & topics…';
      searchInp.value = state.sbQuery;

      const searchWrap = el('div', 'sb-search-wrap', [
        el('span', 'sb-search-ico', sbIcon('M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z')),
        searchInp,
      ]);

      const head = el('div', 'sb-head', [
        el('div', 'sb-brand-row', [brand, closeBtn]),
        searchWrap,
      ]);

      const navList = el('nav', 'sb-nav');

      function makeNavRow(id, label, countText, iconPath) {
        const b = el('button', `sb-item ${state.tab === id ? 'on' : ''}`, [
          el('span', 'sb-item-l', [sbIcon(iconPath), el('span', '', label)]),
          countText ? el('span', 'sb-l-cnt', countText) : null,
        ]);
        b.type = 'button';
        b.onclick = () => navigateTo(id);
        return b;
      }

      function drawNavTree() {
        const q = state.sbQuery.trim().toLowerCase();
        navList.replaceChildren();

        if (!q) navList.append(el('div', 'sb-sec-lbl', 'Explore'));
        if (!q || 'overview home'.includes(q)) {
          navList.append(makeNavRow('overview', 'Book Overview', '', 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'));
        }
        if (!q || 'field training labs sessions git deployment'.includes(q)) {
          navList.append(makeNavRow('training', 'Field Training', '12 labs', 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3'));
        }
        if (!q || 'exams debug bug output true false match'.includes(q)) {
          navList.append(makeNavRow('exams', 'Exams & Bug Hunt', '4 exams', 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'));
        }
        if (!q || 'activities games grid garden flexbox selector bot bootstrap'.includes(q)) {
          navList.append(makeNavRow('activities', 'Coding Games', '20 lvls', 'M6 12h4m-2-2v4m7-3h.01M18 13h.01M5 7h14a3 3 0 0 1 3 3v4a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5v-4a3 3 0 0 1 3-3z'));
        }
        if (!q || 'extensions vscode emmet live server prettier'.includes(q)) {
          navList.append(makeNavRow('extensions', 'VS Code Extensions', '10', 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z'));
        }
        if (!q || 'glossary'.includes(q)) {
          navList.append(makeNavRow('glossary', 'Glossary', String(GLOSSARY.length), 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z'));
        }

        navList.append(el('div', 'sb-sec-lbl', 'Curriculum'));

        BOOK.units.forEach(u => {
          const uMatches = !q || u.title.toLowerCase().includes(q) || `unit ${u.number}`.includes(q);
          const matchingLessons = u.lessons.filter(l => {
            if (uMatches || l.title.toLowerCase().includes(q)) return true;
            return l.topics.some(t => t.title.toLowerCase().includes(q));
          });
          if (!matchingLessons.length) return;

          const isOpen = q ? true : !!state.openUnits[u.id];
          const grp = el('div', `sb-unit-group ${isOpen ? 'open' : ''}`);
          grp.dataset.unit = String(u.number);

          const uDone = u.lessons.reduce((s, l) => s + l.topics.filter((_, ti) => prog.topicsDone[`${l.id}:${ti}`]).length, 0);
          const uTotal = u.lessons.reduce((s, l) => s + l.topics.length, 0);

          const uBtn = el('button', `sb-unit-btn ${state.tab === u.id ? 'active' : ''}`, [
            el('span', 'sb-unit-dot'),
            el('span', 'sb-unit-meta', [
              el('span', 'sb-unit-kicker', [el('span', '', `Unit ${u.number}`), el('span', 'sb-l-cnt', `${uDone}/${uTotal}`)]),
              el('span', 'sb-unit-title', u.title),
            ]),
            el('span', 'sb-chev', '▸'),
          ]);
          uBtn.type = 'button';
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
            const isActiveLesson = state.tab === u.id && state.lessonIdx === li;
            const lBtn = el('button', `sb-lesson-btn ${isActiveLesson ? 'on' : ''}`, [
              el('span', '', `${l.lessonNumber}. ${l.title}`),
              el('span', 'sb-l-cnt', `${l.topics.length}`),
            ]);
            lBtn.type = 'button';
            lBtn.onclick = () => navigateTo(u.id, li, 0);
            lessonsBox.append(lBtn);

            if (isActiveLesson || q) {
              const tList = el('div', 'sb-topics');
              l.topics.forEach((tp, ti) => {
                if (q && !uMatches && !l.title.toLowerCase().includes(q) && !tp.title.toLowerCase().includes(q)) return;
                const done = !!prog.topicsDone[`${l.id}:${ti}`];
                const on = isActiveLesson && state.topicIdx === ti;
                const tBtn = el('button', `sb-topic-btn ${on ? 'on' : ''} ${done ? 'done' : ''}`.trim(), [
                  el('span', 'sb-t-dot', done ? '✓' : '·'),
                  el('span', '', tp.title),
                ]);
                tBtn.type = 'button';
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

      searchInp.addEventListener('input', () => {
        state.sbQuery = searchInp.value;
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
      const doneTopics = Object.keys(prog.topicsDone).length;
      const pct = totals.totalTopics ? Math.round((doneTopics / totals.totalTopics) * 100) : 0;

      const menuBtn = el('button', 'menu-btn', '☰ Menu');
      menuBtn.type = 'button';
      menuBtn.onclick = () => {
        if (isMobileViewport()) state.sbMobileOpen = !state.sbMobileOpen;
        else state.sbCollapsed = !state.sbCollapsed;
        applyShellClasses(shell);
      };

      let crumbText = 'Book Overview';
      let rightChipText = `${pct}% Complete`;
      if (state.tab === 'glossary') {
        crumbText = `Glossary (${GLOSSARY.length} terms)`;
      } else if (state.tab === 'training') {
        crumbText = 'Field Training Guide (12 Lab Sessions + Git)';
      } else if (state.tab === 'exams') {
        crumbText = 'Unit Exams, Spot & Fix Bugs & Predict Output';
      } else if (state.tab === 'activities') {
        crumbText = 'Coding Games & Activities (5 Games · 20 Levels)';
      } else if (state.tab === 'extensions') {
        crumbText = 'Useful VS Code Extensions & Emmet';
      } else if (state.tab.startsWith('unit')) {
        const u = findUnit(state.tab);
        const l = u && u.lessons[state.lessonIdx];
        if (u && l) {
          crumbText = state.topicIdx === 'all'
            ? `Unit ${u.number} › Lesson ${l.lessonNumber} › All Topics`
            : `Unit ${u.number} › Lesson ${l.lessonNumber} › Topic ${state.topicIdx + 1}/${l.topics.length}`;
          const sc = computeLessonScore(l);
          rightChipText = `${sc.right}/${sc.total} Passed`;
        }
      }

      const sbLink = el('a', 'ctx-sandbox', '</> Compiler');
      sbLink.href = 'playground.html';

      const barFill = el('i');
      barFill.style.width = `${pct}%`;

      return el('header', 'ctxbar', [
        el('div', 'ctxbar-in', [
          el('div', 'ctx-left', [menuBtn, el('span', 'crumb', crumbText)]),
          el('div', 'ctx-right', [el('span', 'ctx-chip', rightChipText), sbLink]),
        ]),
        el('div', 'progressline', barFill),
      ]);
    }

    function renderOverview() {
      const wrap = el('div', 'wrap');
      const doneTopics = Object.keys(prog.topicsDone).length;
      const doneChecks = computeDoneChecks();

      const startBtn = el('button', 'btn', 'Start Unit 9: HTML5 & CSS →');
      startBtn.type = 'button';
      startBtn.onclick = () => navigateTo('unit9', 0, 0);

      const heroActs = [startBtn];
      if (prog.lastLoc && findUnit(prog.lastLoc.unitId)) {
        const resBtn = el('button', 'btn ghost', `Resume: ${prog.lastLoc.label} →`);
        resBtn.type = 'button';
        resBtn.onclick = () => navigateTo(prog.lastLoc.unitId, prog.lastLoc.lessonIdx || 0, prog.lastLoc.topicIdx ?? 0);
        heroActs.push(resBtn);
      }
      const ftBtn = el('button', 'btn ghost', 'Field Training (12 Labs) →');
      ftBtn.type = 'button';
      ftBtn.onclick = () => navigateTo('training');
      const exBtn = el('button', 'btn ghost', 'Exams & Bug Hunt →');
      exBtn.type = 'button';
      exBtn.onclick = () => navigateTo('exams');
      const actBtn = el('button', 'btn ghost', 'Coding Games (20 lvls) →');
      actBtn.type = 'button';
      actBtn.onclick = () => navigateTo('activities');
      heroActs.push(ftBtn, exBtn, actBtn);

      const hero = el('div', 'hero-card', [
        el('div', 'eyebrow', 'WE Applied Technology Schools · Grade 2 · Semester 1'),
        el('h1', '', 'Web & Programming Development'),
        el('p', 'lede', 'Your interactive Grade 2 theory & practical textbook. Browse Units, Lessons, and Topics in the sidebar, experiment with live HTML/CSS/JS/Bootstrap code in the built-in compiler, and test your knowledge.'),
        el('div', 'hero-actions', heroActs),
        el('div', 'stats-row', [
          ['4 Units', 'HTML5 · CSS3 · JS · Bootstrap 5'],
          ['20 Lessons', 'Step-by-step guided chapters'],
          [`${doneTopics} / ${totals.totalTopics}`, 'Topics explored'],
          [`${doneChecks} / ${totals.totalChecks}`, 'Checks & labs passed'],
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
        el('h2', '', 'Choose a Unit to begin'),
        el('div', 'grid g2', BOOK.units.map(u => {
          const uTopics = u.lessons.reduce((s, l) => s + l.topics.length, 0);
          const uDone = u.lessons.reduce((s, l) => s + l.topics.filter((_, i) => prog.topicsDone[`${l.id}:${i}`]).length, 0);
          const uPct = uTopics ? Math.round((uDone / uTopics) * 100) : 0;

          const card = el('div', 'card white unit-card');
          card.dataset.unit = String(u.number);

          const barFill = el('i');
          barFill.style.width = `${uPct}%`;

          const btn = el('button', 'btn', `Open Unit ${u.number} →`);
          btn.type = 'button';
          btn.onclick = () => navigateTo(u.id, 0, 0);

          const ul = el('ul', 'tight sub small', u.lessons.map(l => el('li', '', `Lesson ${l.lessonNumber}: ${l.title} (${l.topics.length} topics)`)));
          card.append(
            el('div', 'kicker', `UNIT ${u.number} · ${u.lessons.length} LESSONS · ${uDone}/${uTopics} TOPICS`),
            el('h4', '', u.title),
            el('p', 'sub small', u.description),
            el('div', 'unit-bar', barFill),
            ul,
            el('div', 'unit-actions', btn)
          );
          return card;
        })),
      ]);

      wrap.append(hero, purpose, outcomes, contents, el('footer', '', 'Web & Programming Development · Grade 2 · WE Applied Technology Schools · Interactive Book'));
      return wrap;
    }

    function renderQuestionList(items, storageMap, prefix, qLabel) {
      const frag = document.createDocumentFragment();
      items.forEach((q, qi) => {
        const key = `${prefix}:${qi}`;
        const box = el('div', 'q');
        box.append(
          el('div', 'qn', `${qLabel} ${qi + 1}`),
          el('div', 'qt', [renderRichText(q.q)])
        );
        const opts = el('div', 'opts');
        const fb = el('div', 'fb');
        if (storageMap[key]) {
          fb.className = 'fb show good';
          fb.textContent = `✓ ${q.why}`;
        }
        q.options.forEach((optText, oi) => {
          const btn = el('button', 'opt', [renderRichText(optText)]);
          btn.type = 'button';
          if (storageMap[key] && oi === q.answer) btn.classList.add('right');
          btn.onclick = () => {
            opts.querySelectorAll('.opt').forEach(b => b.classList.remove('right', 'wrong'));
            if (oi === q.answer) {
              btn.classList.add('right');
              fb.className = 'fb show good';
              fb.textContent = `✓ Correct! ${q.why}`;
              storageMap[key] = true;
              saveProgress(prog);
              refreshScorebar();
            } else {
              btn.classList.add('wrong');
              fb.className = 'fb show bad';
              fb.textContent = `✗ Not quite. ${q.hint || 'Check the explanation and syntax above, then try again.'}`;
            }
          };
          opts.append(btn);
        });
        box.append(opts, fb);
        frag.append(box);
      });
      return frag;
    }

    let scorebarEl = null;
    function refreshScorebar() {
      if (!scorebarEl) return;
      const u = findUnit(state.tab);
      const l = u && u.lessons[state.lessonIdx];
      if (!l) return;
      const sc = computeLessonScore(l);
      scorebarEl.querySelector('.sc-val').textContent = `${sc.right} / ${sc.total}`;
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
      if (!prog.topicsDone[topicKey]) {
        prog.topicsDone[topicKey] = true;
        saveProgress(prog);
      }

      const sec = el('section', 'block');
      sec.id = `topic-${idx}`;
      sec.append(
        el('div', 'kicker', `UNIT ${unit.number} · LESSON ${lesson.lessonNumber} · TOPIC ${idx + 1} OF ${lesson.topics.length}`),
        el('h2', '', tp.title),
        el('p', '', [renderRichText(tp.explanation)])
      );

      if (tp.analogy) {
        sec.append(el('div', 'note analogy', [el('b', '', '💡 Analogy: '), renderRichText(tp.analogy)]));
      }

      if (tp.points && tp.points.length) {
        const cards = el('div', 'grid g2', tp.points.map((pt, pi) =>
          el('div', 'point-card', [el('span', 'point-num', String(pi + 1)), el('span', '', [renderRichText(pt)])])
        ));
        sec.append(cards);
      }

      if (tp.syntax) {
        sec.append(buildSyntaxBlock(tp.syntax));
      }

      const vis = buildVisualWidget(lesson.id, idx);
      if (vis) sec.append(vis);

      const GAME_CALLOUTS = {
        'u9l4:0': ['Practice CSS Selectors in Selector Target Game →', 'activities'],
        'u10l1:1': ['Practice Flexbox in Flexbox Pond Game →', 'activities'],
        'u10l2:2': ['Practice CSS Grid in Grid Garden Game →', 'activities'],
        'u11l2:4': ['Practice JS Loops in Code Bot Maze →', 'activities'],
        'u12l2:1': ['Practice Responsive Grid in Bootstrap Architect →', 'activities'],
      };
      const gc = GAME_CALLOUTS[topicKey];
      if (gc) {
        const gBtn = el('button', 'btn small', gc[0]);
        gBtn.type = 'button';
        gBtn.onclick = () => navigateTo(gc[1]);
        sec.append(el('div', 'lesson-game-cta', [
          el('span', 'small sub', 'Want a hands-on level challenge for this topic?'),
          gBtn,
        ]));
      }

      const lab = tp.lab || {};
      const exp = el('div', 'exp');
      exp.append(
        el('div', 'exp-head', [
          el('span', 'tag', 'TRY IT'),
          el('h4', '', lab.kicker || `Live Code Compiler — ${tp.title}`),
        ])
      );
      if (lab.tasks && lab.tasks.length) {
        const ul = el('ul', 'tight sub small', lab.tasks.map(t => el('li', '', [renderRichText(t)])));
        exp.append(ul);
      }

      const verifyFn = lab.verify
        ? (ctx) => {
            const res = lab.verify(ctx);
            if (res && res.ok) {
              prog.labsDone[topicKey] = true;
              saveProgress(prog);
              refreshScorebar();
            }
            return res;
          }
        : null;

      const compInst = LiveCompiler.createCompilerUI({
        kicker: lab.kicker || `Live Compiler · Topic ${idx + 1}`,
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
        verify: verifyFn,
      });
      state.compInsts.push(compInst);
      exp.append(compInst.el);
      sec.append(exp);

      const ths = tp.theoryQuestions || [];
      const pqs = tp.practicalQuestions || [];
      if (ths.length || pqs.length) {
        sec.append(el('h3', '', 'Check Your Understanding (Theory & Practical)'));
        if (ths.length) sec.append(renderQuestionList(ths, prog.theoryDone, `th:${topicKey}`, 'THEORY CHECK'));
        if (pqs.length) sec.append(renderQuestionList(pqs, prog.labsDone, `pq:${topicKey}`, 'PRACTICAL CHECK'));
      }

      return sec;
    }

    function renderUnitPage() {
      const unit = findUnit(state.tab);
      if (!unit) return renderOverview();
      const lesson = unit.lessons[state.lessonIdx] || unit.lessons[0];

      const wrap = el('div', 'wrap');
      wrap.dataset.unit = String(unit.number);

      const hero = el('div', 'hero', [
        el('div', 'eyebrow', `UNIT ${unit.number} · ${unit.title}`),
        el('h1', '', `Lesson ${lesson.lessonNumber}: ${lesson.title}`),
        el('p', 'lede', lesson.summary),
      ]);

      // Quick inline Topic Switcher bar (complements the Sidebar tree)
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
        const done = !!prog.topicsDone[`${lesson.id}:${ti}`];
        const cls = `topic-pill ${state.topicIdx === ti ? 'on' : ''} ${done ? 'done' : ''}`.trim();
        const b = el('button', cls, `${done ? '✓ ' : ''}${tp.title}`);
        b.type = 'button';
        b.onclick = () => navigateTo(unit.id, state.lessonIdx, ti);
        tPills.append(b);
      });
      picker.append(tPills);

      const sc = computeLessonScore(lesson);
      const resetLessonBtn = el('button', 'scorebar-reset', '↺ Reset Lesson Score');
      resetLessonBtn.type = 'button';
      resetLessonBtn.onclick = () => {
        lesson.topics.forEach((_, ti) => {
          delete prog.labsDone[`${lesson.id}:${ti}`];
          Object.keys(prog.theoryDone).forEach(k => { if (k.startsWith(`th:${lesson.id}:${ti}:`)) delete prog.theoryDone[k]; });
          Object.keys(prog.labsDone).forEach(k => { if (k.startsWith(`pq:${lesson.id}:${ti}:`)) delete prog.labsDone[k]; });
        });
        saveProgress(prog);
        render();
      };

      scorebarEl = el('div', 'scorebar', [
        el('div', 'scorebar-left', [
          el('span', 'sub small', `Lesson ${lesson.lessonNumber} Mastery:`),
          el('b', 'sc-val', `${sc.right} / ${sc.total}`),
          el('span', 'sub small', 'checks & labs passed'),
        ]),
        resetLessonBtn,
      ]);

      wrap.append(hero, picker, scorebarEl);

      if (state.topicIdx === 'all') {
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

    function render() {
      destroyCompilers();
      scorebarEl = null;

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
      else if (state.tab === 'training' && window.FieldTrainingModule) page = window.FieldTrainingModule.renderFieldTrainingPage(state.compInsts);
      else if (state.tab === 'exams' && window.AssessmentsModule) page = window.AssessmentsModule.renderExamsAndDebugPage(state.compInsts);
      else if (state.tab === 'activities' && window.InteractiveActivities) page = window.InteractiveActivities.renderActivitiesPage(navigateTo);
      else if (state.tab === 'extensions' && window.InteractiveActivities) page = window.InteractiveActivities.renderExtensionsPage();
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
