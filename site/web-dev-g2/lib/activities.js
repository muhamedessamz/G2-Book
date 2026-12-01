(() => {
  'use strict';

  const ACT_STORAGE = 'webdev-g2-activities-v1';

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

  function loadCleared() {
    try { return JSON.parse(localStorage.getItem(ACT_STORAGE) || '{}'); }
    catch { return {}; }
  }

  function saveCleared(map) {
    try { localStorage.setItem(ACT_STORAGE, JSON.stringify(map)); } catch {}
  }

  // ==================== 1. CSS GRID GARDEN (6 LEVELS) ====================
  const GRID_LEVELS = [
    {
      id: 'gg1',
      title: 'Level 1: Water the 3rd Column',
      hint: 'Use grid-column-start: 3; (or grid-column: 3;) inside #water { ... } to water column 3.',
      prompt: 'Your garden has 5 columns and 5 rows. Move the water tile onto column 3 to water the carrot.',
      prefill: 'grid-column-start: 1;',
      solution: 'grid-column-start: 3;',
      targets: [{ col: '3', row: '1' }],
    },
    {
      id: 'gg2',
      title: 'Level 2: Stretch Across Columns 1–3',
      hint: 'Grid lines start at 1 on the left edge. Try grid-column: 1 / 4; to span columns 1, 2, and 3.',
      prompt: 'Water the row of 3 carrots from column line 1 up to line 4 using grid-column.',
      prefill: 'grid-column: 1 / 2;',
      solution: 'grid-column: 1 / 4;',
      targets: [{ col: '1', row: '1' }, { col: '2', row: '1' }, { col: '3', row: '1' }],
    },
    {
      id: 'gg3',
      title: 'Level 3: Use the span Keyword',
      hint: 'Combine start line and span count: grid-column: 2 / span 3;',
      prompt: 'Start at column 2 and span 3 columns rightwards using the span keyword.',
      prefill: 'grid-column: 2 / span 1;',
      solution: 'grid-column: 2 / span 3;',
      targets: [{ col: '2', row: '1' }, { col: '3', row: '1' }, { col: '4', row: '1' }],
    },
    {
      id: 'gg4',
      title: 'Level 4: Vertical Watering with grid-row',
      hint: 'Combine grid-column: 2; with grid-row: 2 / 5;',
      prompt: 'Water the 3 stacked carrots down column 2 across rows 2, 3, and 4.',
      prefill: 'grid-column: 2;\ngrid-row: 1;',
      solution: 'grid-column: 2;\ngrid-row: 2 / 5;',
      targets: [{ col: '2', row: '2' }, { col: '2', row: '3' }, { col: '2', row: '4' }],
    },
    {
      id: 'gg5',
      title: 'Level 5: 2D Patch with grid-area',
      hint: 'grid-area order is: row-start / col-start / row-end / col-end -> grid-area: 2 / 2 / 4 / 5;',
      prompt: 'Water the 2×3 carrot bed covering rows 2–3 and columns 2–4 using grid-area.',
      prefill: 'grid-area: 1 / 1 / 2 / 2;',
      solution: 'grid-area: 2 / 2 / 4 / 5;',
      targets: [
        { col: '2', row: '2' }, { col: '3', row: '2' }, { col: '4', row: '2' },
        { col: '2', row: '3' }, { col: '3', row: '3' }, { col: '4', row: '3' },
      ],
    },
    {
      id: 'gg6',
      title: 'Level 6: Negative Grid Lines',
      hint: 'Line -1 is the right edge and -2 is one column from the right. Try grid-column: 2 / -2; grid-row: 3;',
      prompt: 'Water row 3 from column line 2 to line -2 (leaving the first and last column dry).',
      prefill: 'grid-column: 1 / -1;\ngrid-row: 3;',
      solution: 'grid-column: 2 / -2;\ngrid-row: 3;',
      targets: [{ col: '2', row: '3' }, { col: '3', row: '3' }, { col: '4', row: '3' }],
    },
  ];

  // ==================== 2. FLEXBOX POND (4 LEVELS) ====================
  const FLEX_LEVELS = [
    {
      id: 'fx1',
      title: 'Level 1: Guide the Frog Right',
      hint: 'Use justify-content: flex-end; on the pond container.',
      prompt: 'Align the frog 🐸 onto the lilypad 🪷 on the far right using justify-content.',
      frogs: 1,
      prefill: 'justify-content: flex-start;',
      solution: 'justify-content: flex-end;',
      targetCss: 'justify-content: flex-end;',
    },
    {
      id: 'fx2',
      title: 'Level 2: Dead Center',
      hint: 'Center along both axes: justify-content: center; align-items: center;',
      prompt: 'Move the frog to the exact center of the pond using both Main and Cross Axis alignment.',
      frogs: 1,
      prefill: 'justify-content: center;\nalign-items: flex-start;',
      solution: 'justify-content: center;\nalign-items: center;',
      targetCss: 'justify-content: center; align-items: center;',
    },
    {
      id: 'fx3',
      title: 'Level 3: Spread Along Bottom Edge',
      hint: 'Use justify-content: space-between; align-items: flex-end;',
      prompt: 'Place the 3 frogs along the bottom edge with equal space between them.',
      frogs: 3,
      prefill: 'justify-content: flex-start;\nalign-items: flex-start;',
      solution: 'justify-content: space-between;\nalign-items: flex-end;',
      targetCss: 'justify-content: space-between; align-items: flex-end;',
    },
    {
      id: 'fx4',
      title: 'Level 4: Column Stack',
      hint: 'Switch axis with flex-direction: column; justify-content: space-between; align-items: center;',
      prompt: 'Stack the 3 frogs vertically in the horizontal center, spread from top to bottom.',
      frogs: 3,
      prefill: 'flex-direction: row;\njustify-content: center;',
      solution: 'flex-direction: column;\njustify-content: space-between;\nalign-items: center;',
      targetCss: 'flex-direction: column; justify-content: space-between; align-items: center;',
    },
  ];

  // ==================== 3. VS CODE EXTENSIONS & EMMET ====================
  const EXTENSIONS = [
    {
      name: 'Live Server',
      id: 'ritwickdey.LiveServer',
      cat: 'Productivity',
      badge: 'Must Have',
      desc: 'Launches a local development server with instant browser auto-reload whenever you save HTML, CSS, or JS files.',
    },
    {
      name: 'Prettier - Code formatter',
      id: 'esbenp.prettier-vscode',
      cat: 'Productivity',
      badge: 'Formatting',
      desc: 'Automatically formats indentation, quotes, and semicolons cleanly across HTML5, CSS3, and JavaScript on save.',
    },
    {
      name: 'Auto Rename Tag',
      id: 'formulahendry.auto-rename-tag',
      cat: 'HTML & CSS',
      badge: 'HTML5',
      desc: 'Renames the matching closing </tag> automatically whenever you edit an opening HTML tag.',
    },
    {
      name: 'HTML CSS Support',
      id: 'ecmel.vscode-html-css',
      cat: 'HTML & CSS',
      badge: 'CSS3',
      desc: 'Adds class and ID autocomplete inside HTML documents reading directly from your linked .css stylesheets.',
    },
    {
      name: 'IntelliSense for CSS class names',
      id: 'Zignd.html-css-class-completion',
      cat: 'HTML & CSS',
      badge: 'Autocomplete',
      desc: 'Suggests CSS class names from local stylesheets and frameworks like Bootstrap while typing class="...".',
    },
    {
      name: 'Color Highlight',
      id: 'naumovs.color-highlight',
      cat: 'HTML & CSS',
      badge: 'Visual',
      desc: 'Highlights HEX, RGB, and RGBA colors directly in your CSS code so you can visually verify color palettes.',
    },
    {
      name: 'ESLint',
      id: 'dbaeumer.vscode-eslint',
      cat: 'JavaScript',
      badge: 'Linting',
      desc: 'Detects unused variables, missing references, and JavaScript bugs before you even open the browser DevTools.',
    },
    {
      name: 'Error Lens',
      id: 'usernamehw.errorlens',
      cat: 'JavaScript',
      badge: 'Diagnostics',
      desc: 'Displays syntax errors and warnings inline right next to the code line instead of hiding them in the Problems tab.',
    },
    {
      name: 'Bootstrap 5 Quick Snippets',
      id: 'AnbuselvanRocky.bootstrap5-vscode',
      cat: 'Bootstrap 5',
      badge: 'Framework',
      desc: 'Fast abbreviations (bs5-navbar, bs5-card, bs5-modal, bs5-grid) to scaffold Bootstrap 5 components in seconds.',
    },
    {
      name: 'Path Intellisense',
      id: 'christian-kohler.path-intellisense',
      cat: 'Productivity',
      badge: 'Files',
      desc: 'Autocompletes folder and file paths in <img src="...">, <link href="...">, and <script src="...">. ',
    },
  ];

  const EMMET_DEMOS = {
    '!': '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Document</title>\n</head>\n<body>\n  \n</body>\n</html>',
    'ul>li*3': '<ul>\n  <li></li>\n  <li></li>\n  <li></li>\n</ul>',
    'div.card>h3+p': '<div class="card">\n  <h3></h3>\n  <p></p>\n</div>',
    '.row>.col-md-6*2': '<div class="row">\n  <div class="col-md-6"></div>\n  <div class="col-md-6"></div>\n</div>',
  };

  // Bounding-box check helpers so ANY valid CSS layout wins
  function boxesClose(r1, r2, tol = 8) {
    return (
      Math.abs(r1.left - r2.left) <= tol &&
      Math.abs(r1.top - r2.top) <= tol &&
      Math.abs(r1.right - r2.right) <= tol &&
      Math.abs(r1.bottom - r2.bottom) <= tol
    );
  }

  function renderGridGarden(clearedMap, onWinUpdate) {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = GRID_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'CSS GRID GARDEN · INTERACTIVE GAME'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', GRID_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''} ${clearedMap[l.id] ? 'done' : ''}`.trim(), `${clearedMap[l.id] ? '✓ ' : ''}${i + 1}`);
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      // Code editor column
      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', '#garden {\n  display: grid;\n  grid-template-columns: repeat(5, 20%);\n  grid-template-rows: repeat(5, 20%);\n}\n\n#water {');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input';
      ta.spellcheck = false;
      ta.rows = 3;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Grid Garden CSS input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Type your CSS rule above to guide the water onto every carrot.');
      const nextBtn = el('button', 'btn', lvlIdx < GRID_LEVELS.length - 1 ? 'Next Level →' : 'All Levels Cleared! ★');
      nextBtn.type = 'button';
      nextBtn.disabled = !clearedMap[lv.id];
      nextBtn.onclick = () => {
        if (lvlIdx < GRID_LEVELS.length - 1) { lvlIdx++; drawLevel(); }
      };

      const hintBtn = el('button', 'btn ghost', '💡 Show Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';

      const btnRow = el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]);
      editorCard.append(preBefore, ta, preAfter, status, btnRow);

      // Garden 5x5 board (soil + targets layer + water overlay layer)
      const board = el('div', 'gg-board');
      const soil = el('div', 'gg-soil');
      for (let i = 0; i < 25; i++) soil.append(el('div', 'gg-cell'));

      const targetLayer = el('div', 'gg-layer');
      const targetEls = lv.targets.map(t => {
        const c = el('div', 'gg-carrot', '🥕');
        c.style.gridColumn = t.col;
        c.style.gridRow = t.row;
        targetLayer.append(c);
        return c;
      });

      const waterLayer = el('div', 'gg-layer');
      const waterEl = el('div', 'gg-water', '💧 Water');
      waterLayer.append(waterEl);

      board.append(soil, targetLayer, waterLayer);

      function evaluate() {
        waterEl.setAttribute('style', ta.value);
        // Force layout read after style applied
        requestAnimationFrame(() => {
          const wr = waterEl.getBoundingClientRect();
          if (wr.width < 10 || wr.height < 10) {
            status.className = 'vis-status bad';
            status.textContent = 'Check your CSS syntax — #water collapsed or invalid property.';
            return;
          }
          const rects = targetEls.map(t => t.getBoundingClientRect());
          const minL = Math.min(...rects.map(r => r.left));
          const minT = Math.min(...rects.map(r => r.top));
          const maxR = Math.max(...rects.map(r => r.right));
          const maxB = Math.max(...rects.map(r => r.bottom));
          const targetBox = { left: minL, top: minT, right: maxR, bottom: maxB };

          const won = boxesClose(wr, targetBox, 10);
          waterEl.classList.toggle('won', won);
          if (won) {
            clearedMap[lv.id] = true;
            saveCleared(clearedMap);
            status.className = 'vis-status on';
            status.textContent = `✓ Level Cleared! Every carrot is watered cleanly.`;
            nextBtn.disabled = false;
            header.querySelectorAll('.act-lvl-btn')[lvlIdx].classList.add('done');
            header.querySelectorAll('.act-lvl-btn')[lvlIdx].textContent = `✓ ${lvlIdx + 1}`;
            onWinUpdate && onWinUpdate();
          } else {
            status.className = 'vis-status';
            status.textContent = 'Water moved — keep adjusting your CSS until it covers all carrots.';
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => {
        status.className = 'vis-status warn';
        status.textContent = `💡 Hint: ${lv.hint}`;
      };
      solBtn.onclick = () => {
        ta.value = lv.solution;
        evaluate();
      };

      const split = el('div', 'act-split', [editorCard, board]);
      card.append(header, split);
      evaluate();
    }

    drawLevel();
    return card;
  }

  function renderFlexboxPond(clearedMap, onWinUpdate) {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = FLEX_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'FLEXBOX POND · INTERACTIVE GAME'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', FLEX_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''} ${clearedMap[l.id] ? 'done' : ''}`.trim(), `${clearedMap[l.id] ? '✓ ' : ''}${i + 1}`);
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', '#pond {\n  display: flex;');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input';
      ta.spellcheck = false;
      ta.rows = 3;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Flexbox Pond CSS input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Write Flexbox properties above to hop each frog onto its lilypad.');
      const nextBtn = el('button', 'btn', lvlIdx < FLEX_LEVELS.length - 1 ? 'Next Level →' : 'All Pond Levels Cleared! ★');
      nextBtn.type = 'button';
      nextBtn.disabled = !clearedMap[lv.id];
      nextBtn.onclick = () => {
        if (lvlIdx < FLEX_LEVELS.length - 1) { lvlIdx++; drawLevel(); }
      };

      const hintBtn = el('button', 'btn ghost', '💡 Show Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      editorCard.append(preBefore, ta, preAfter, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const pondWrap = el('div', 'fx-board');
      const padsLayer = el('div', 'fx-layer');
      padsLayer.setAttribute('style', `display:flex; ${lv.targetCss}`);
      const frogsLayer = el('div', 'fx-layer');

      const pads = [];
      const frogs = [];
      for (let i = 0; i < lv.frogs; i++) {
        const p = el('div', 'fx-pad', '🪷');
        const f = el('div', 'fx-frog', '🐸');
        pads.push(p);
        frogs.push(f);
        padsLayer.append(p);
        frogsLayer.append(f);
      }
      pondWrap.append(padsLayer, frogsLayer);

      function evaluate() {
        frogsLayer.setAttribute('style', `display:flex; ${ta.value}`);
        requestAnimationFrame(() => {
          const won = frogs.every((f, idx) => boxesClose(f.getBoundingClientRect(), pads[idx].getBoundingClientRect(), 12));
          frogs.forEach(f => f.classList.toggle('won', won));
          if (won) {
            clearedMap[lv.id] = true;
            saveCleared(clearedMap);
            status.className = 'vis-status on';
            status.textContent = '✓ Level Cleared! Every frog landed on its lilypad!';
            nextBtn.disabled = false;
            header.querySelectorAll('.act-lvl-btn')[lvlIdx].classList.add('done');
            header.querySelectorAll('.act-lvl-btn')[lvlIdx].textContent = `✓ ${lvlIdx + 1}`;
            onWinUpdate && onWinUpdate();
          } else {
            status.className = 'vis-status';
            status.textContent = 'Keep adjusting Flexbox properties until frogs match the lilypads.';
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      pondWrap.style.minHeight = '260px';
      card.append(header, el('div', 'act-split', [editorCard, pondWrap]));
      evaluate();
    }

    drawLevel();
    return card;
  }

  function renderActivitiesPage(onNavUnit) {
    const clearedMap = loadCleared();
    const wrap = el('div', 'wrap');
    const ex = window.ExtraActivities || null;

    const totalLevels = GRID_LEVELS.length + FLEX_LEVELS.length + (ex ? (ex.SEL_COUNT + ex.BOT_COUNT + ex.BS_COUNT) : 0);
    const countWon = () => Object.keys(clearedMap).filter(k => clearedMap[k]).length;

    const progressLine = el('div', 'hero-actions');
    const progPill = el('span', 'ctx-chip', `${countWon()} / ${totalLevels} Levels Cleared`);
    const goGridLesson = el('button', 'btn ghost', 'Study Unit 10 (CSS Grid) →');
    goGridLesson.type = 'button';
    goGridLesson.onclick = () => onNavUnit && onNavUnit('unit10', 1, 0);
    progressLine.append(progPill, goGridLesson);

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'INTERACTIVE CHALLENGES · UNITS 9–12'),
      el('h1', '', 'Coding Games & Activities'),
      el('p', 'lede', 'Hands-on visual challenges for CSS Selectors, Grid Garden, Flexbox Pond, JavaScript Loops & Logic Bot, and Bootstrap 5 Responsive Grids.'),
      progressLine,
    ]);

    const updateCount = () => {
      progPill.textContent = `${countWon()} / ${totalLevels} Levels Cleared`;
    };

    const gamesList = el('div');
    const tabs = [
      ['All (5 Games)', 'all'],
      ['CSS Selectors (U9–10)', 'sel'],
      ['Grid Garden (U10)', 'grid'],
      ['Flexbox Pond (U10)', 'flex'],
      ['JS Code Bot (U11)', 'bot'],
      ['Bootstrap Grid (U12)', 'bs'],
    ];
    let curTab = 'all';
    const filterSeg = el('div', 'seg');
    filterSeg.style.marginTop = '16px';

    function drawGames() {
      const blocks = [];
      if ((curTab === 'all' || curTab === 'sel') && ex) blocks.push(el('section', 'block', [ex.renderSelectorGame(clearedMap, saveCleared, updateCount)]));
      if (curTab === 'all' || curTab === 'grid') blocks.push(el('section', 'block', [renderGridGarden(clearedMap, updateCount)]));
      if (curTab === 'all' || curTab === 'flex') blocks.push(el('section', 'block', [renderFlexboxPond(clearedMap, updateCount)]));
      if ((curTab === 'all' || curTab === 'bot') && ex) blocks.push(el('section', 'block', [ex.renderBotMaze(clearedMap, saveCleared, updateCount)]));
      if ((curTab === 'all' || curTab === 'bs') && ex) blocks.push(el('section', 'block', [ex.renderBootstrapBuilder(clearedMap, saveCleared, updateCount)]));
      gamesList.replaceChildren(...blocks);
    }

    tabs.forEach(([lbl, key]) => {
      const b = el('button', key === curTab ? 'on' : '', lbl);
      b.type = 'button';
      b.onclick = () => {
        curTab = key;
        filterSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawGames();
      };
      filterSeg.append(b);
    });
    drawGames();

    wrap.append(
      hero,
      filterSeg,
      gamesList,
      el('footer', '', 'Web & Programming Development · Grade 2 · Interactive Activities')
    );
    return wrap;
  }

  function renderExtensionsPage() {
    const wrap = el('div', 'wrap');
    let activeCat = 'All';

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'DEVELOPER TOOLKIT · VS CODE & BROWSER'),
      el('h1', '', 'Useful VS Code Extensions'),
      el('p', 'lede', 'Supercharge VS Code for HTML5, CSS3, JavaScript, and Bootstrap 5. Install these free extensions or try built-in Emmet abbreviations below.'),
    ]);

    // Filterable Extensions Grid
    const cats = ['All', 'HTML & CSS', 'JavaScript', 'Bootstrap 5', 'Productivity'];
    const seg = el('div', 'seg');
    const grid = el('div', 'grid g2');

    function drawGrid() {
      const items = EXTENSIONS.filter(ex => activeCat === 'All' || ex.cat === activeCat);
      grid.replaceChildren(...items.map(ex => {
        const card = el('div', 'card white ext-card');
        const cmd = `code --install-extension ${ex.id}`;
        const copyBtn = el('button', 'code-copy-btn', 'Copy Install Cmd');
        copyBtn.type = 'button';
        copyBtn.onclick = () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cmd).catch(() => {});
          }
          copyBtn.textContent = 'Copied ✓';
          setTimeout(() => { copyBtn.textContent = 'Copy Install Cmd'; }, 1200);
        };
        const mktLink = el('a', 'btn ghost small', 'VS Marketplace ↗');
        mktLink.href = `https://marketplace.visualstudio.com/items?itemName=${ex.id}`;
        mktLink.target = '_blank';
        mktLink.rel = 'noopener noreferrer';

        card.append(
          el('div', 'ext-top', [
            el('h4', '', ex.name),
            el('span', 'ext-badge', ex.badge),
          ]),
          el('div', 'small mono sub', ex.id),
          el('p', 'sub small', ex.desc),
          el('div', 'ext-actions', [copyBtn, mktLink])
        );
        return card;
      }));
    }

    cats.forEach(c => {
      const b = el('button', c === activeCat ? 'on' : '', c);
      b.type = 'button';
      b.onclick = () => {
        activeCat = c;
        seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawGrid();
      };
      seg.append(b);
    });
    drawGrid();

    // Built-in Emmet Interactive Tester
    const emmetCard = el('div', 'exp');
    emmetCard.append(
      el('div', 'exp-head', [el('span', 'tag', 'BUILT-IN TOOL'), el('h4', '', 'Emmet Abbreviation Expander (Zero Extension Needed!)')]),
      el('p', 'sub small', 'VS Code includes Emmet out of the box. Pick any abbreviation below to see how one line expands into full HTML:')
    );
    const emOut = el('pre', 'vis-code-live', EMMET_DEMOS['!']);
    const emSeg = el('div', 'seg');
    Object.keys(EMMET_DEMOS).forEach((abbr, idx) => {
      const b = el('button', idx === 0 ? 'on' : '', abbr);
      b.type = 'button';
      b.onclick = () => {
        emSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        emOut.textContent = EMMET_DEMOS[abbr];
      };
      emSeg.append(b);
    });
    emmetCard.append(emSeg, emOut);

    wrap.append(
      hero,
      el('section', 'block', [
        el('div', 'kicker', 'RECOMMENDED VS CODE EXTENSIONS'),
        el('h2', '', 'Filter by workflow'),
        seg,
        grid,
      ]),
      el('section', 'block', [emmetCard]),
      el('footer', '', 'Web & Programming Development · Grade 2 · Extensions & Productivity')
    );
    return wrap;
  }

  window.InteractiveActivities = {
    renderActivitiesPage,
    renderExtensionsPage,
  };
})();
