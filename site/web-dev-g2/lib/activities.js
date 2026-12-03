(() => {
  'use strict';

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
    {
      id: 'gg7',
      title: 'Level 7: Full Bottom Strip',
      hint: 'Stretch across all columns along row 5: grid-row: 5; grid-column: 1 / -1;',
      prompt: 'Water the entire bottom row (row 5, all 5 columns) using grid-row and negative line -1.',
      prefill: 'grid-row: 1;\ngrid-column: 1 / 3;',
      solution: 'grid-row: 5;\ngrid-column: 1 / -1;',
      targets: [{ col: '1', row: '5' }, { col: '2', row: '5' }, { col: '3', row: '5' }, { col: '4', row: '5' }, { col: '5', row: '5' }],
    },
    {
      id: 'gg8',
      title: 'Level 8: Reverse Vertical Span',
      hint: 'Start from line -3 downward or count rows 3 / 6: grid-column: 5; grid-row: 3 / 6;',
      prompt: 'Water the bottom-right column strip (column 5, rows 3 through 5).',
      prefill: 'grid-column: 5;\ngrid-row: 1 / 3;',
      solution: 'grid-column: 5;\ngrid-row: 3 / 6;',
      targets: [{ col: '5', row: '3' }, { col: '5', row: '4' }, { col: '5', row: '5' }],
    },
    {
      id: 'gg9',
      title: 'Level 9: Corner-to-Center Patch with grid-area',
      hint: 'grid-area: row-start / col-start / row-end / col-end -> grid-area: 3 / 1 / 6 / 4;',
      prompt: 'Water the bottom-left 3×3 block covering rows 3–5 and columns 1–3 using grid-area.',
      prefill: 'grid-area: 1 / 1 / 3 / 3;',
      solution: 'grid-area: 3 / 1 / 6 / 4;',
      targets: [
        { col: '1', row: '3' }, { col: '2', row: '3' }, { col: '3', row: '3' },
        { col: '1', row: '4' }, { col: '2', row: '4' }, { col: '3', row: '4' },
        { col: '1', row: '5' }, { col: '2', row: '5' }, { col: '3', row: '5' },
      ],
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
    {
      id: 'fx5',
      title: 'Level 5: Reverse Row Order',
      hint: 'Flip horizontal order with flex-direction: row-reverse; align-items: center;',
      prompt: 'Place the 3 frogs vertically centered and reversed from right to left.',
      frogs: 3,
      prefill: 'flex-direction: row;\nalign-items: flex-start;',
      solution: 'flex-direction: row-reverse;\nalign-items: center;',
      targetCss: 'flex-direction: row-reverse; align-items: center;',
    },
    {
      id: 'fx6',
      title: 'Level 6: Multi-Line Wrap & Centered Rows',
      hint: 'Enable wrapping and center the wrapped lines vertically: flex-wrap: wrap; justify-content: center; align-content: center; gap: 10px;',
      prompt: 'Wrap 6 frogs neatly across rows, centered horizontally and vertically inside the pond.',
      frogs: 6,
      prefill: 'flex-wrap: nowrap;\njustify-content: flex-start;',
      solution: 'flex-wrap: wrap;\njustify-content: center;\nalign-content: center;\ngap: 10px;',
      targetCss: 'flex-wrap: wrap; justify-content: center; align-content: center; gap: 10px;',
    },
    {
      id: 'fx7',
      title: 'Level 7: Space Evenly Along Cross End',
      hint: 'Use justify-content: space-evenly; align-items: flex-end;',
      prompt: 'Spread all 4 frogs along the bottom edge with equal outer and inner margins.',
      frogs: 4,
      prefill: 'justify-content: flex-start;\nalign-items: center;',
      solution: 'justify-content: space-evenly;\nalign-items: flex-end;',
      targetCss: 'justify-content: space-evenly; align-items: flex-end;',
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

  function renderGridGarden() {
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
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.setAttribute('aria-label', `Grid Garden ${l.title}`);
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
      status.setAttribute('role', 'status');
      const nextBtn = el('button', 'btn', lvlIdx < GRID_LEVELS.length - 1 ? 'Next Level →' : '↺ Back to Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => {
        lvlIdx = lvlIdx < GRID_LEVELS.length - 1 ? lvlIdx + 1 : 0;
        drawLevel();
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
            status.className = 'vis-status on';
            status.textContent = '✓ Water covers every carrot cleanly!';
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

  function renderFlexboxPond() {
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
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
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
      status.setAttribute('role', 'status');
      const nextBtn = el('button', 'btn', lvlIdx < FLEX_LEVELS.length - 1 ? 'Next Level →' : '↺ Back to Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => {
        lvlIdx = lvlIdx < FLEX_LEVELS.length - 1 ? lvlIdx + 1 : 0;
        drawLevel();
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
            status.className = 'vis-status on';
            status.textContent = '✓ Every frog landed cleanly on its lilypad!';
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

  // ==================== P4.1: HTML5 & CSS STRUCTURE CODER (WRITE CODE) ====================
  function renderOrderBuilder() {
    const PUZZLES = [
      {
        title: 'Level 1: HTML5 Document Skeleton',
        prompt: 'Write a valid HTML5 document containing `<!DOCTYPE html>`, `<html>`, `<head>` with `<title>`, and `<body>` with an `<h1>` heading.',
        hint: 'Include <!DOCTYPE html>, <html>, <head><title>My Page</title></head>, and <body><h1>Hello World</h1></body>.',
        prefill: '<!DOCTYPE html>\n<html lang="en">\n  <!-- Add <head> with <title> and <body> with <h1> -->\n</html>',
        solution: '<!DOCTYPE html>\n<html lang="en">\n  <head><title>My Page</title></head>\n  <body><h1>Hello World</h1></body>\n</html>',
        check: (raw) => {
          const s = raw.replace(/<!--[\s\S]*?-->/g, '');
          return /<!doctype\s+html>/i.test(s) && /<html[\s>]/i.test(s) && /<head>[\s\S]*?<title>[\s\S]+?<\/title>[\s\S]*?<\/head>/i.test(s) && /<body>[\s\S]*?<h1>[\s\S]+?<\/h1>[\s\S]*?<\/body>/i.test(s);
        },
        preview: (raw) => {
          const m = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
          return m ? m[1] : raw.replace(/<!doctype[^>]*>|<\/?(html|head|title|body)[^>]*>/gi, '');
        },
      },
      {
        title: 'Level 2: Semantic HTML5 Page Landmarks',
        prompt: 'Write semantic HTML5 landmarks in order: `<header>`, `<nav>` with an `<a>`, `<main>` with `<article>`, and `<footer>`.',
        hint: 'Write <header>...</header>, <nav><a href="#">Home</a></nav>, <main><article>...</article></main>, and <footer>...</footer>.',
        prefill: '<header>WE Grade 2</header>\n<!-- Add <nav> with <a>, <main> with <article>, and <footer> -->',
        solution: '<header>WE Grade 2</header>\n<nav><a href="#home">Home</a></nav>\n<main><article>Lesson Content</article></main>\n<footer>© 2026 WE Grade 2</footer>',
        check: (raw) => {
          const s = raw.replace(/<!--[\s\S]*?-->/g, '');
          const h = s.search(/<header[\s>]/i);
          const n = s.search(/<nav[\s>]/i);
          const m = s.search(/<main[\s>]/i);
          const f = s.search(/<footer[\s>]/i);
          return h >= 0 && n > h && m > n && f > m && /<a[\s>]/i.test(s) && /<article[\s>]/i.test(s);
        },
        preview: (raw) => raw,
      },
      {
        title: 'Level 3: Flexbox Centered Card CSS',
        prompt: 'Write a CSS rule for `.card-row` using `display: flex;`, `justify-content: center;`, and `align-items: center;`.',
        hint: '.card-row { display: flex; justify-content: center; align-items: center; }',
        prefill: '.card-row {\n  /* Center items along both Flexbox axes */\n}',
        solution: '.card-row {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
        isCss: true,
        check: (raw) => {
          const s = raw.replace(/\/\*[\s\S]*?\*\//g, '');
          return /\.card-row\s*\{[\s\S]*display\s*:\s*flex/i.test(s) && /justify-content\s*:\s*center/i.test(s) && /align-items\s*:\s*center/i.test(s);
        },
      },
    ];
    let pIdx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const puz = PUZZLES[pIdx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'STRUCTURE CODER · WRITE HTML5 & CSS (U9–10)'),
          el('h2', '', puz.title),
          el('p', 'sub small', puz.prompt),
        ]),
        el('div', 'act-lvl-pills', PUZZLES.map((p, i) => {
          const b = el('button', `act-lvl-btn ${i === pIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = p.title;
          b.onclick = () => { pIdx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 6;
      ta.spellcheck = false;
      ta.value = puz.prefill;
      ta.setAttribute('aria-label', 'Structure Coder input');

      const status = el('div', 'vis-status', 'Write the required HTML5 / CSS structure above.');
      status.setAttribute('role', 'status');

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', pIdx < PUZZLES.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { pIdx = pIdx < PUZZLES.length - 1 ? pIdx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', puz.isCss ? 'Write CSS Code' : 'Write HTML5 Code'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const liveBox = el('div', 'eye-ruler');
      liveBox.style.minHeight = '130px';
      const styleEl = document.createElement('style');
      previewStage.append(el('div', 'picker-label', 'Live Rendered Preview'), styleEl, liveBox);

      function evaluate() {
        const raw = ta.value;
        if (puz.isCss) {
          styleEl.textContent = raw.replace(/(^|\n)\s*(\.card-row)/g, '$1.ord-scope $2');
          liveBox.innerHTML = '<div class="ord-scope"><div class="card-row" style="min-height:110px;background:#f1f5f9;border-radius:8px;padding:8px;"><span style="background:#04AA6D;color:#fff;padding:8px 14px;border-radius:8px;font-weight:700;">Centered Card</span></div></div>';
        } else {
          styleEl.textContent = '.ord-html header,.ord-html nav,.ord-html main,.ord-html article,.ord-html footer{padding:6px 10px;margin:4px 0;border-radius:6px;border:1px solid #cbd5e1;font-size:13px}.ord-html header{background:#eff6ff}.ord-html nav{background:#ecfdf5}.ord-html main{background:#f8fafc}.ord-html footer{background:#f1f5f9}';
          const safe = (puz.preview(raw) || '').replace(/<script[\s\S]*?<\/script>/gi, '');
          liveBox.innerHTML = `<div class="ord-html">${safe}</div>`;
        }
        const ok = puz.check(raw);
        if (ok) {
          status.className = 'vis-status on';
          status.textContent = '✓ Valid Structure! Your code passed all checks.';
        } else {
          status.className = 'vis-status';
          status.textContent = 'Keep typing your code until all required tags/properties are in place.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${puz.hint}`; };
      solBtn.onclick = () => { ta.value = puz.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    draw();
    return card;
  }

  // ==================== P4.3: STYLE IT LIVE (BEFORE / AFTER CSS CODING CHALLENGE) ====================
  function renderBeforeAfterCss() {
    const DEMOS = [
      {
        id: 'ba1',
        title: 'Level 1: Style a Raw HTML Card',
        prompt: 'Write CSS for `.ba-card` so it has `padding: 18px`, `border-radius: 12px`, `border: 1px solid #cbd5e1`, and a `#ffffff` background — then slide the wipe bar to compare with the Target!',
        hint: '.ba-card { background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid #cbd5e1; box-shadow: 0 8px 20px rgba(15,23,42,.08); }',
        targetCss: '.ba-t1 .ba-card{background:#ffffff;color:#0f172a;padding:18px;border-radius:12px;border:1px solid #cbd5e1;box-shadow:0 8px 20px rgba(15,23,42,.08);font-family:sans-serif}.ba-t1 .ba-card h3{margin:0 0 6px;color:#0062c4}.ba-t1 .ba-card p{margin:0 0 12px;color:#475569;line-height:1.5}.ba-t1 .ba-card a{display:inline-block;padding:8px 14px;background:#047857;color:#fff;border-radius:8px;text-decoration:none;font-weight:700}',
        html: '<div class="ba-card"><h3>WE Grade 2 Portal</h3><p>Clean spacing, contrast, and hierarchy turn plain HTML into a readable UI card.</p><a href="javascript:void(0)">Open Lesson</a></div>',
        prefill: '.ba-card {\n  /* Add background: #ffffff; padding: 18px; border-radius: 12px; border: 1px solid #cbd5e1; */\n}',
        solution: '.ba-card {\n  background: #ffffff;\n  color: #0f172a;\n  padding: 18px;\n  border-radius: 12px;\n  border: 1px solid #cbd5e1;\n  box-shadow: 0 8px 20px rgba(15,23,42,.08);\n}\n.ba-card a {\n  display: inline-block;\n  padding: 8px 14px;\n  background: #047857;\n  color: #fff;\n  border-radius: 8px;\n  text-decoration: none;\n}',
        check: (cs) => parseFloat(cs.paddingTop) >= 14 && parseFloat(cs.borderTopLeftRadius) >= 10 && parseFloat(cs.borderTopWidth) >= 1,
      },
      {
        id: 'ba2',
        title: 'Level 2: Turn Stacked Divs into a Flexbox Navbar',
        prompt: 'Write CSS for `.ba-nav` and `.ba-links` using `display: flex;`, `justify-content: space-between;`, `align-items: center;`, and dark background `#0f172a`.',
        hint: '.ba-nav { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #0f172a; color: #f8fafc; border-radius: 10px; } .ba-links { display: flex; gap: 12px; }',
        targetCss: '.ba-t2 .ba-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 16px;background:#0f172a;color:#f8fafc;border-radius:10px;font-family:sans-serif}.ba-t2 .ba-links{display:flex;gap:12px}.ba-t2 .ba-nav a{color:#93c5fd;text-decoration:none;font-weight:600}',
        html: '<div class="ba-nav"><b>WebDev G2</b><div class="ba-links"><a href="javascript:void(0)">HTML</a><a href="javascript:void(0)">CSS</a><a href="javascript:void(0)">JS</a></div></div>',
        prefill: '.ba-nav {\n  /* Add display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 12px 16px; */\n}\n.ba-links {\n  /* Add display: flex; gap: 12px; */\n}',
        solution: '.ba-nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  background: #0f172a;\n  color: #f8fafc;\n  border-radius: 10px;\n}\n.ba-links {\n  display: flex;\n  gap: 12px;\n}\n.ba-nav a {\n  color: #93c5fd;\n  text-decoration: none;\n}',
        check: (cs, linksCs) => cs.display === 'flex' && cs.justifyContent === 'space-between' && linksCs && linksCs.display === 'flex',
      },
    ];
    let dIdx = 0;
    let pct = 50;
    const card = el('div', 'act-card');

    function draw() {
      const demo = DEMOS[dIdx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'STYLE IT LIVE · WRITE CSS & COMPARE (U9–10)'),
          el('h2', '', demo.title),
          el('p', 'sub small', demo.prompt),
        ]),
        el('div', 'act-lvl-pills', DEMOS.map((d, i) => {
          const b = el('button', `act-lvl-btn ${i === dIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { dIdx = i; pct = 50; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 7;
      ta.spellcheck = false;
      ta.value = demo.prefill;
      ta.setAttribute('aria-label', 'Style It Live CSS input');

      const status = el('div', 'vis-status', 'Write CSS above to style the raw HTML, then slide the wipe bar to compare with Target.');
      status.setAttribute('role', 'status');

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', dIdx < DEMOS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { dIdx = dIdx < DEMOS.length - 1 ? dIdx + 1 : 0; pct = 50; draw(); };
      editorCard.append(el('div', 'picker-label', 'Write Your CSS'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const stageWrap = el('div', 'vis-stage');
      const stage = el('div', 'ba-stage');
      const userStyle = document.createElement('style');
      const scopeCls = `ba-u${dIdx + 1}`;
      const targetCls = `ba-t${dIdx + 1}`;

      const userPane = el('div', `ba-pane ba-before ${scopeCls}`);
      userPane.innerHTML = `<div class="ba-label">Your Live CSS</div><div>${demo.html}</div>`;

      const targetPane = el('div', `ba-pane ba-after ${targetCls}`);
      targetPane.style.clipPath = `inset(0 0 0 ${pct}%)`;
      targetPane.innerHTML = `<style>${demo.targetCss}</style><div class="ba-label ba-label-r">Target CSS</div><div>${demo.html}</div>`;

      const divider = el('div', 'ba-divider');
      divider.style.left = `${pct}%`;
      stage.append(userStyle, userPane, targetPane, divider);

      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(pct);
      slider.className = 'ba-range';
      slider.setAttribute('aria-label', 'Compare your CSS with target CSS');
      slider.oninput = () => {
        pct = Number(slider.value);
        targetPane.style.clipPath = `inset(0 0 0 ${pct}%)`;
        divider.style.left = `${pct}%`;
      };

      stageWrap.append(el('div', 'small sub', 'Left = Your CSS | Slide to inspect against Target CSS on right'), stage, slider);

      function evaluate() {
        userStyle.textContent = ta.value.replace(/(^|\n)\s*(\.[a-zA-Z0-9_-]+)/g, `$1.${scopeCls} $2`);
        requestAnimationFrame(() => {
          const probe = userPane.querySelector('.ba-card, .ba-nav');
          const links = userPane.querySelector('.ba-links');
          const ok = probe && demo.check(getComputedStyle(probe), links ? getComputedStyle(links) : null);
          if (ok) {
            status.className = 'vis-status on';
            status.textContent = '✓ Styled! Slide the divider across to compare your CSS with the Target.';
          } else {
            status.className = 'vis-status';
            status.textContent = 'Keep writing CSS rules until your live component matches the Target.';
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${demo.hint}`; };
      solBtn.onclick = () => { ta.value = demo.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, stageWrap]));
      evaluate();
    }

    draw();
    return card;
  }

  const GAME_DEFS = [
    { key: 'html', name: 'HTML5 Tag Craft', unit: 'U9 L1–2', cat: 'css', desc: 'Write HTML5 lists, forms, tables & attributes', lesson: { unitId: 'unit9', lessonIdx: 0, topicIdx: 3, label: 'Unit 9 · Lesson 1–2 (HTML5 & Forms)' } },
    { key: 'formarch', name: 'Form Architect', unit: 'U9 L2', cat: 'css', desc: 'Build validated HTML5 forms, radios, ranges & selects', lesson: { unitId: 'unit9', lessonIdx: 1, topicIdx: 1, label: 'Unit 9 · Lesson 2 (HTML Forms & Validation)' } },
    { key: 'order', name: 'Structure Coder', unit: 'U9 L1 & L5', cat: 'css', desc: 'Write HTML5 skeleton, semantic tags & flex CSS', lesson: { unitId: 'unit9', lessonIdx: 0, topicIdx: 2, label: 'Unit 9 · Lesson 1 & 5 (Structure & Semantics)' } },
    { key: 'boxfit', name: 'Box Model Fit', unit: 'U9 L3', cat: 'css', desc: 'Master width, padding, border & box-sizing live', lesson: { unitId: 'unit9', lessonIdx: 2, topicIdx: 3, label: 'Unit 9 · Lesson 3 (CSS Box Model)' } },
    { key: 'deck', name: 'CSS Style Builder', unit: 'U9 L3', cat: 'css', desc: 'Write CSS declarations to match target shapes', lesson: { unitId: 'unit9', lessonIdx: 2, topicIdx: 1, label: 'Unit 9 · Lesson 3 (CSS Colors & Styling)' } },
    { key: 'eye', name: 'CSS Value Coder', unit: 'U9 L3', cat: 'css', desc: 'Write px, deg, radius & gap CSS to match targets', lesson: { unitId: 'unit9', lessonIdx: 2, topicIdx: 2, label: 'Unit 9 · Lesson 3 (CSS Sizing & Typography)' } },
    { key: 'beforeafter', name: 'Style It Live', unit: 'U9 L3–4', cat: 'css', desc: 'Write CSS for raw HTML & slide to compare target', lesson: { unitId: 'unit9', lessonIdx: 2, topicIdx: 0, label: 'Unit 9 · Lesson 3 (Styling with CSS)' } },
    { key: 'sel', name: 'CSS Selectors', unit: 'U9 L4 & U10 L4', cat: 'css', desc: 'Write CSS selectors & combinators to hit targets', lesson: { unitId: 'unit9', lessonIdx: 3, topicIdx: 0, label: 'Unit 9 · Lesson 4 (Classes, IDs & Selectors)' } },
    { key: 'posrescue', name: 'Position & Z-Index Rescue', unit: 'U9 L4', cat: 'css', desc: 'Pin badges, center overlays & layer cards with z-index', lesson: { unitId: 'unit9', lessonIdx: 3, topicIdx: 2, label: 'Unit 9 · Lesson 4 (CSS Positioning & z-index)' } },
    { key: 'spec', name: 'Specificity Override', unit: 'U9 L5 & U10 L4', cat: 'css', desc: 'Write stronger CSS selectors to beat rival rules', lesson: { unitId: 'unit9', lessonIdx: 4, topicIdx: 0, label: 'Unit 9 · Lesson 5 (Debugging CSS & Specificity)' } },
    { key: 'flex', name: 'Flexbox Pond', unit: 'U10 L1', cat: 'css', desc: 'Write Flexbox CSS to align & wrap frogs live', lesson: { unitId: 'unit10', lessonIdx: 0, topicIdx: 1, label: 'Unit 10 · Lesson 1 (Flexbox)' } },
    { key: 'grid', name: 'Grid Garden', unit: 'U10 L2–3', cat: 'css', desc: 'Write CSS Grid columns, rows & areas to water', lesson: { unitId: 'unit10', lessonIdx: 1, topicIdx: 2, label: 'Unit 10 · Lesson 2–3 (CSS Grid)' } },
    { key: 'battle', name: 'Shape Battle', unit: 'U10 L4', cat: 'css', desc: 'Write CSS3 gradients, radii & transforms + wipe', lesson: { unitId: 'unit10', lessonIdx: 3, topicIdx: 3, label: 'Unit 10 · Lesson 4 (CSS3 Transforms)' } },
    { key: 'jslogic', name: 'JS Logic Lab', unit: 'U11 L1–2', cat: 'js', desc: 'Write JS if/else, ternary, switch & functions', lesson: { unitId: 'unit11', lessonIdx: 1, topicIdx: 0, label: 'Unit 11 · Lesson 2 (Conditionals & Functions)' } },
    { key: 'bot', name: 'JS Code Bot', unit: 'U11 L2', cat: 'js', desc: 'Write JS loops & conditionals to guide the robot', lesson: { unitId: 'unit11', lessonIdx: 1, topicIdx: 4, label: 'Unit 11 · Lesson 2 (JS Loops)' } },
    { key: 'dom', name: 'DOM Hacker Studio', unit: 'U11 L3–4', cat: 'js', desc: 'Write querySelector, classList & event listeners', lesson: { unitId: 'unit11', lessonIdx: 3, topicIdx: 0, label: 'Unit 11 · Lesson 4 (DOM & Events)' } },
    { key: 'es6', name: 'ES6 Array Pipeline', unit: 'U11 L5', cat: 'js', desc: 'Write .filter(), .map(), .reduce() & templates', lesson: { unitId: 'unit11', lessonIdx: 4, topicIdx: 2, label: 'Unit 11 · Lesson 5 (ES6 Methods)' } },
    { key: 'bs', name: 'Bootstrap Grid', unit: 'U12 L2', cat: 'bs', desc: 'Write Bootstrap 12-col responsive grid classes', lesson: { unitId: 'unit12', lessonIdx: 1, topicIdx: 1, label: 'Unit 12 · Lesson 2 (Bootstrap Grid)' } },
    { key: 'bscomp', name: 'Bootstrap Components', unit: 'U12 L3–4', cat: 'bs', desc: 'Write Bootstrap buttons, alerts, cards & lists', lesson: { unitId: 'unit12', lessonIdx: 2, topicIdx: 3, label: 'Unit 12 · Lesson 3 (Bootstrap Components)' } },
    { key: 'bsutil', name: 'Bootstrap Utilities & Plugins', unit: 'U12 L1 & L4', cat: 'bs', desc: 'Code Bootstrap spacing, flex utilities & Data API plugins', lesson: { unitId: 'unit12', lessonIdx: 3, topicIdx: 0, label: 'Unit 12 · Lesson 4 (Bootstrap Plug-ins)' } },
    { key: 'fix', name: 'Fix the Page', unit: 'U9–12', cat: 'mixed', desc: 'Repair broken CSS layouts & box-sizing bugs', lesson: { unitId: 'unit9', lessonIdx: 4, topicIdx: 0, label: 'Unit 9 · Lesson 5 (Troubleshooting CSS)' } },
    { key: 'match', name: 'Code-to-UI Studio', unit: 'U9–12', cat: 'mixed', desc: 'Write CSS to recreate live UI target components', lesson: { unitId: 'unit10', lessonIdx: 0, topicIdx: 0, label: 'Unit 10 · CSS3 Layouts' } },
  ];

  function renderActivitiesPage(onNavUnit) {
    const wrap = el('div', 'wrap');
    const ex = window.ExtraActivities || null;

    const returnLoc = window.__returnToLesson || null;
    window.__returnToLesson = null;

    const progressLine = el('div', 'hero-actions');
    if (returnLoc) {
      const backLessonBtn = el('button', 'btn', `← Back to ${returnLoc.label}`);
      backLessonBtn.type = 'button';
      backLessonBtn.onclick = () => onNavUnit && onNavUnit(returnLoc.unitId, returnLoc.lessonIdx, returnLoc.topicIdx);
      progressLine.append(backLessonBtn);
    } else {
      const goGridLesson = el('button', 'btn ghost', 'Study Unit 10 (CSS Grid) →');
      goGridLesson.type = 'button';
      goGridLesson.onclick = () => onNavUnit && onNavUnit('unit10', 1, 0);
      progressLine.append(goGridLesson);
    }

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'INTERACTIVE CODING GAMES · WRITE REAL CODE · UNITS 9–12'),
      el('h1', '', 'Coding Games & Challenges'),
      el('p', 'lede', `${GAME_DEFS.length} hands-on coding games where you write real HTML5, CSS3, JavaScript, DOM, ES6, and Bootstrap 5 code to solve every level — directly linked to your textbook lessons.`),
      progressLine,
    ]);

    const gamesList = el('div');
    const countCat = c => GAME_DEFS.filter(g => g.cat === c).length;
    const cats = [
      [`All (${GAME_DEFS.length})`, 'all'],
      [`HTML & CSS (${countCat('css')})`, 'css'],
      [`JavaScript & DOM (${countCat('js')})`, 'js'],
      [`Bootstrap 5 (${countCat('bs')})`, 'bs'],
      [`Mixed Challenges (${countCat('mixed')})`, 'mixed'],
    ];
    let curFilter = window.__openGameKey || 'all';
    window.__openGameKey = null;
    const filterSeg = el('div', 'seg seg-tabs');
    filterSeg.style.marginTop = '16px';
    const hubGrid = el('div', 'games-hub-grid');

    function drawGames() {
      const show = key => {
        if (curFilter === 'all') return true;
        if (['css', 'js', 'bs', 'mixed'].includes(curFilter)) {
          const d = GAME_DEFS.find(g => g.key === key);
          return d && d.cat === curFilter;
        }
        return curFilter === key;
      };
      const blocks = [];
      if (show('html') && ex && ex.renderHtmlCraftGame) blocks.push(el('section', 'block', [ex.renderHtmlCraftGame()]));
      if (show('formarch') && ex && ex.renderFormArchitectGame) blocks.push(el('section', 'block', [ex.renderFormArchitectGame()]));
      if (show('order')) blocks.push(el('section', 'block', [renderOrderBuilder()]));
      if (show('boxfit') && ex && ex.renderBoxModelFitGame) blocks.push(el('section', 'block', [ex.renderBoxModelFitGame()]));
      if (show('deck') && ex && ex.renderDeclarationDeckGame) blocks.push(el('section', 'block', [ex.renderDeclarationDeckGame()]));
      if (show('eye') && ex && ex.renderEyeballGame) blocks.push(el('section', 'block', [ex.renderEyeballGame()]));
      if (show('beforeafter')) blocks.push(el('section', 'block', [renderBeforeAfterCss()]));
      if (show('sel') && ex) blocks.push(el('section', 'block', [ex.renderSelectorGame()]));
      if (show('posrescue') && ex && ex.renderPositionRescueGame) blocks.push(el('section', 'block', [ex.renderPositionRescueGame()]));
      if (show('spec') && ex && ex.renderSpecificityShowdownGame) blocks.push(el('section', 'block', [ex.renderSpecificityShowdownGame()]));
      if (show('flex')) blocks.push(el('section', 'block', [renderFlexboxPond()]));
      if (show('grid')) blocks.push(el('section', 'block', [renderGridGarden()]));
      if (show('battle') && ex && ex.renderShapeBattleGame) blocks.push(el('section', 'block', [ex.renderShapeBattleGame()]));
      if (show('jslogic') && ex && ex.renderJsLogicGame) blocks.push(el('section', 'block', [ex.renderJsLogicGame()]));
      if (show('bot') && ex) blocks.push(el('section', 'block', [ex.renderBotMaze()]));
      if (show('dom') && ex && ex.renderDomHackerGame) blocks.push(el('section', 'block', [ex.renderDomHackerGame()]));
      if (show('es6') && ex && ex.renderEs6PipelineGame) blocks.push(el('section', 'block', [ex.renderEs6PipelineGame()]));
      if (show('bs') && ex) blocks.push(el('section', 'block', [ex.renderBootstrapBuilder()]));
      if (show('bscomp') && ex && ex.renderBsComponentGame) blocks.push(el('section', 'block', [ex.renderBsComponentGame()]));
      if (show('bsutil') && ex && ex.renderBsUtilitiesGame) blocks.push(el('section', 'block', [ex.renderBsUtilitiesGame()]));
      if (show('fix') && ex && ex.renderFixPageGame) blocks.push(el('section', 'block', [ex.renderFixPageGame()]));
      if (show('match') && ex && ex.renderMatchGame) blocks.push(el('section', 'block', [ex.renderMatchGame()]));
      const singleDef = GAME_DEFS.find(g => g.key === curFilter);
      const isSingleGame = !!singleDef;
      hubGrid.hidden = isSingleGame;
      filterSeg.hidden = isSingleGame;
      if (isSingleGame) {
        const navBar = el('div', 'act-btn-row');
        navBar.style.marginBottom = '12px';
        if (returnLoc) {
          const backL = el('button', 'btn', `← Back to ${returnLoc.label}`);
          backL.type = 'button';
          backL.onclick = () => onNavUnit && onNavUnit(returnLoc.unitId, returnLoc.lessonIdx, returnLoc.topicIdx);
          navBar.append(backL);
        } else if (singleDef.lesson && onNavUnit) {
          const studyBtn = el('button', 'btn ghost', `📖 Study ${singleDef.lesson.label} →`);
          studyBtn.type = 'button';
          studyBtn.onclick = () => onNavUnit(singleDef.lesson.unitId, singleDef.lesson.lessonIdx, singleDef.lesson.topicIdx);
          navBar.append(studyBtn);
        }
        const backAll = el('button', 'btn ghost', `← All Coding Games (${GAME_DEFS.length})`);
        backAll.type = 'button';
        backAll.onclick = () => {
          curFilter = 'all';
          filterSeg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.textContent.startsWith('All')));
          drawGames();
        };
        navBar.append(backAll);
        blocks.unshift(navBar);
      }
      gamesList.replaceChildren(...blocks);
      hubGrid.querySelectorAll('.game-hub-card').forEach(c => c.classList.toggle('on', c.dataset.gkey === curFilter));
    }

    cats.forEach(([lbl, key]) => {
      const b = el('button', key === curFilter ? 'on' : '', lbl);
      b.type = 'button';
      b.onclick = () => {
        curFilter = key;
        filterSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawGames();
      };
      filterSeg.append(b);
    });

    GAME_DEFS.forEach(g => {
      const c = el('button', 'game-hub-card', [
        el('span', 'gh-top', [el('b', '', g.name), el('span', 'gh-badge', g.unit)]),
        el('span', 'gh-desc', g.desc),
      ]);
      c.type = 'button';
      c.dataset.gkey = g.key;
      c.onclick = () => {
        curFilter = curFilter === g.key ? 'all' : g.key;
        filterSeg.querySelectorAll('button').forEach(x => x.classList.toggle('on', curFilter === 'all' && x.textContent.startsWith('All')));
        drawGames();
        if (curFilter !== 'all') gamesList.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      hubGrid.append(c);
    });
    drawGames();

    wrap.append(
      hero,
      filterSeg,
      hubGrid,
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

    // Uiverse-inspired Copyable Starter UI Component Kit
    const UI_KIT = [
      {
        title: 'Gradient CTA Pill Button',
        cat: 'Unit 9–10 · CSS3',
        preview: '<button style="padding:10px 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#2563eb,#04AA6D);color:#fff;font-weight:700;cursor:pointer;">Start Learning →</button>',
        code: '<button class="cta-pill">Start Learning</button>\n<style>\n.cta-pill {\n  padding: 10px 22px; border: 0; border-radius: 999px;\n  background: linear-gradient(135deg, #2563eb, #04AA6D);\n  color: #fff; font-weight: 700;\n}\n</style>',
      },
      {
        title: 'Border-Box Pricing / Course Card',
        cat: 'Unit 9 · Box Model',
        preview: '<div style="box-sizing:border-box;max-width:210px;padding:14px;border:2px solid #04AA6D;border-radius:12px;background:#ecfdf5;color:#065f46;font-weight:700;">★ Web Track Card</div>',
        code: '<div class="course-card">★ Web Track Card</div>\n<style>\n.course-card {\n  box-sizing: border-box; max-width: 240px; padding: 14px;\n  border: 2px solid #04AA6D; border-radius: 12px;\n  background: #ecfdf5; color: #065f46; font-weight: 700;\n}\n</style>',
      },
      {
        title: 'Flexbox Sticky Top Navbar',
        cat: 'Unit 10 · Flexbox',
        preview: '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-radius:8px;background:#0f172a;color:#fff;"><b>WE Portal</b><span style="font-size:13px;">Home · Labs</span></div>',
        code: '<nav class="flex-nav"><b>WE Portal</b><div><a href="#">Home</a> <a href="#">Labs</a></div></nav>\n<style>\n.flex-nav { display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; background: #0f172a; color: #fff; }\n</style>',
      },
      {
        title: 'Responsive Bootstrap Alert + Badge',
        cat: 'Unit 12 · Bootstrap 5',
        preview: '<div style="padding:10px 14px;border-radius:8px;background:#cff4fc;color:#055160;font-weight:600;"><span style="background:#055160;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;margin-right:6px;">NEW</span> Responsive Ready!</div>',
        code: '<div class="alert alert-info d-flex align-items-center gap-2">\n  <span class="badge rounded-pill bg-dark">NEW</span>\n  <span>Responsive Ready!</span>\n</div>',
      },
    ];

    const kitGrid = el('div', 'uikit-grid', UI_KIT.map(item => {
      const box = el('div', 'card white uikit-card');
      const prev = el('div', 'uikit-prev');
      prev.innerHTML = item.preview;
      const copyCodeBtn = el('button', 'code-copy-btn', 'Copy Starter Code');
      copyCodeBtn.type = 'button';
      copyCodeBtn.onclick = () => {
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(item.code).catch(() => {});
        copyCodeBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyCodeBtn.textContent = 'Copy Starter Code'; }, 1100);
      };
      box.append(
        el('div', 'kicker', item.cat),
        el('h4', '', item.title),
        prev,
        el('pre', 'vis-code-live small', item.code),
        copyCodeBtn
      );
      return box;
    }));

    wrap.append(
      hero,
      el('section', 'block', [
        el('div', 'kicker', 'RECOMMENDED VS CODE EXTENSIONS'),
        el('h2', '', 'Filter by workflow'),
        seg,
        grid,
      ]),
      el('section', 'block', [emmetCard]),
      el('section', 'block', [
        el('div', 'kicker', 'UIVERSE-STYLE STARTER SNIPPETS'),
        el('h2', '', 'Starter UI Component Library'),
        el('p', 'sub small', 'Preview ready-to-adapt HTML5, CSS3, Flexbox, and Bootstrap 5 components and copy clean starter code straight into VS Code.'),
        kitGrid,
      ]),
      el('footer', '', 'Web & Programming Development · Grade 2 · Extensions & Productivity')
    );
    return wrap;
  }

  window.InteractiveActivities = {
    GAMES: GAME_DEFS,
    renderActivitiesPage,
    renderExtensionsPage,
  };
})();
