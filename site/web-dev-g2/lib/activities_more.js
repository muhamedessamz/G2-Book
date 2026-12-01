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

  // ==================== 1. CSS SELECTOR SNIPER (4 LEVELS) ====================
  const SEL_LEVELS = [
    {
      id: 'sel1',
      title: 'Level 1: Target by Class & ID',
      prompt: 'Target ONLY the two ".badge.hot" tags without selecting the normal ".badge".',
      hint: 'Combine two classes without a space: .badge.hot',
      solution: '.badge.hot',
      html: '<div class="card-row">\n  <span class="badge">HTML</span>\n  <span class="badge hot" data-target="1">JS ★</span>\n  <span class="badge hot" data-target="1">Grid ★</span>\n</div>',
    },
    {
      id: 'sel2',
      title: 'Level 2: Direct Child Combinator (>)',
      prompt: 'Select ONLY the direct <a> links inside <nav class="top">, NOT the <a> inside <div class="sub">.',
      hint: 'Use the direct child combinator >: nav.top > a',
      solution: 'nav.top > a',
      html: '<nav class="top">\n  <a href="#" data-target="1">Home</a>\n  <a href="#" data-target="1">Units</a>\n  <div class="sub">\n    <a href="#">Nested Link</a>\n  </div>\n</nav>',
    },
    {
      id: 'sel3',
      title: 'Level 3: :nth-child() & Pseudo-classes',
      prompt: 'Select ONLY the 2nd and 4th <li> items (even rows) in the leaderboard list.',
      hint: 'Use li:nth-child(even) or li:nth-child(2n)',
      solution: 'li:nth-child(even)',
      html: '<ul class="board">\n  <li>1. HTML5</li>\n  <li data-target="1">2. CSS Grid</li>\n  <li>3. Flexbox</li>\n  <li data-target="1">4. JavaScript</li>\n</ul>',
    },
    {
      id: 'sel4',
      title: 'Level 4: Attribute Selector',
      prompt: 'Select ONLY inputs that have type="email" using a CSS attribute selector.',
      hint: 'Wrap the attribute in square brackets: input[type="email"]',
      solution: 'input[type="email"]',
      html: '<form class="mini-form">\n  <input type="text" value="Name">\n  <input type="email" value="ali@school.edu" data-target="1">\n  <input type="password" value="1234">\n</form>',
    },
    {
      id: 'sel5',
      title: 'Level 5: Adjacent Sibling (+)',
      prompt: 'Select ONLY the paragraph immediately following <h2>.',
      hint: 'Use the + combinator: h2 + p',
      solution: 'h2 + p',
      html: '<article>\n  <h2>Notice</h2>\n  <p data-target="1">First paragraph after heading</p>\n  <p>Second paragraph</p>\n</article>',
    },
    {
      id: 'sel6',
      title: 'Level 6: General Sibling (~)',
      prompt: 'Select ALL <p> siblings appearing after <h3> (without selecting <p> before it).',
      hint: 'Use ~ (tilde): h3 ~ p',
      solution: 'h3 ~ p',
      html: '<section>\n  <p>Before heading</p>\n  <h3>Section Title</h3>\n  <p data-target="1">Sibling A</p>\n  <p data-target="1">Sibling B</p>\n</section>',
    },
    {
      id: 'sel7',
      title: 'Level 7: First Child Pseudo-class',
      prompt: 'Target ONLY the very first <li> inside <ol class="steps">.',
      hint: 'Use :first-child -> .steps li:first-child',
      solution: '.steps li:first-child',
      html: '<ol class="steps">\n  <li data-target="1">Plan</li>\n  <li>Code</li>\n  <li>Deploy</li>\n</ol>',
    },
    {
      id: 'sel8',
      title: 'Level 8: Grouped Selectors',
      prompt: 'Target BOTH #saveBtn AND .alt-link in a single comma-separated CSS selector.',
      hint: 'Separate selectors with a comma: #saveBtn, .alt-link',
      solution: '#saveBtn, .alt-link',
      html: '<div class="bar">\n  <button id="saveBtn" data-target="1">Save</button>\n  <button class="cancel">Cancel</button>\n  <a class="alt-link" href="#" data-target="1">Help</a>\n</div>',
    },
  ];

  function renderSelectorGame() {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = SEL_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'CSS SELECTOR TARGET · UNITS 9–10'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', SEL_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'gg-input mono';
      inp.placeholder = 'Type CSS selector… e.g. .badge.hot';
      inp.setAttribute('aria-label', 'CSS Selector input');

      const domPre = el('pre', 'gg-code-ro', lv.html);
      domPre.style.marginTop = '8px';
      const status = el('div', 'vis-status', 'Target elements glow with dashed green outline. Match them all!');
      status.setAttribute('role', 'status');
      const nextBtn = el('button', 'btn', lvlIdx < SEL_LEVELS.length - 1 ? 'Next Level →' : '↺ Back to Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < SEL_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      const hintBtn = el('button', 'btn ghost', '💡 Show Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';

      editorCard.append(el('div', 'picker-label', 'Write CSS Selector'), inp, el('div', 'picker-label', 'HTML DOM'), domPre, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'sel-stage');
      previewStage.innerHTML = lv.html;
      const allTargets = Array.from(previewStage.querySelectorAll('[data-target="1"]'));
      allTargets.forEach(t => t.classList.add('sel-target'));

      function evaluate() {
        previewStage.querySelectorAll('.sel-hit').forEach(x => x.classList.remove('sel-hit'));
        const q = inp.value.trim();
        if (!q) {
          status.className = 'vis-status';
          status.textContent = `0 selected · ${allTargets.length} target(s) needed.`;
          return;
        }
        let hits = [];
        try {
          hits = Array.from(previewStage.querySelectorAll(q));
        } catch {
          status.className = 'vis-status bad';
          status.textContent = 'Invalid CSS selector syntax — keep typing.';
          return;
        }
        hits.forEach(h => h.classList.add('sel-hit'));
        const exact = hits.length === allTargets.length && allTargets.every(t => hits.includes(t));
        if (exact) {
          status.className = 'vis-status on';
          status.textContent = `✓ Exact Match! Selected all ${allTargets.length} target element(s) cleanly.`;
        } else {
          status.className = 'vis-status';
          status.textContent = `Matched ${hits.length} element(s) — target requires ${allTargets.length} exact element(s).`;
        }
      }

      inp.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { inp.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    drawLevel();
    return card;
  }

  // ==================== 2. JS CODE BOT MAZE (3 LEVELS) ====================
  // Grid 5x5: rows 0..4, cols 0..4. Dir: 0=Right, 1=Down, 2=Left, 3=Up
  const BOT_LEVELS = [
    {
      id: 'bot1',
      title: 'Level 1: Repeat with a for Loop',
      prompt: 'Guide the Robot 🤖 4 steps right to reach the Goal 🏁 using a for loop instead of 4 separate lines.',
      hint: 'Write: for (let i = 0; i < 4; i++) { move(); }',
      start: { r: 2, c: 0, dir: 0 },
      goal: { r: 2, c: 4 },
      walls: ['1,2', '3,2'],
      prefill: 'for (let i = 0; i < 2; i++) {\n  move();\n}',
      solution: 'for (let i = 0; i < 4; i++) {\n  move();\n}',
    },
    {
      id: 'bot2',
      title: 'Level 2: Loops + turnRight()',
      prompt: 'Go 3 steps forward, call turnRight(), then go 3 steps down to reach 🏁.',
      hint: 'Combine two loops: loop 3× move(), then turnRight(), then loop 3× move().',
      start: { r: 1, c: 1, dir: 0 },
      goal: { r: 4, c: 4 },
      walls: ['2,1', '2,2', '2,3', '1,0'],
      prefill: 'for (let i = 0; i < 3; i++) move();\n// Add turnRight() and second loop',
      solution: 'for (let i = 0; i < 3; i++) move();\nturnRight();\nfor (let i = 0; i < 3; i++) move();',
    },
    {
      id: 'bot3',
      title: 'Level 3: Smart Navigation with if (!frontClear())',
      prompt: 'Use while/for + if (!frontClear()) turnRight(); to navigate around the wall to 🏁.',
      hint: 'Try: for (let step = 0; step < 10; step++) { if (!frontClear()) { turnRight(); } move(); }',
      start: { r: 0, c: 0, dir: 0 },
      goal: { r: 4, c: 4 },
      walls: ['1,0', '1,1', '1,2', '1,3', '2,3'],
      prefill: 'for (let s = 0; s < 8; s++) {\n  if (!frontClear()) turnRight();\n  move();\n}',
      solution: 'for (let s = 0; s < 8; s++) {\n  if (!frontClear()) turnRight();\n  move();\n}',
    },
    {
      id: 'bot4',
      title: 'Level 4: Turn Left & Zigzag Corridor',
      prompt: 'Navigate around two opposing walls using turnLeft() and turnRight() to reach 🏁.',
      hint: 'for (let i=0;i<2;i++) move(); turnRight(); for (let i=0;i<2;i++) move(); turnLeft(); for (let i=0;i<2;i++) move();',
      start: { r: 0, c: 0, dir: 0 },
      goal: { r: 2, c: 4 },
      walls: ['0,3', '1,0', '1,1', '3,2'],
      prefill: 'move();',
      solution: 'for (let i = 0; i < 2; i++) move();\nturnRight();\nfor (let i = 0; i < 2; i++) move();\nturnLeft();\nfor (let i = 0; i < 2; i++) move();',
    },
    {
      id: 'bot5',
      title: 'Level 5: Bottom Perimeter Patroller',
      prompt: 'Walk all the way around the central block using a loop + if (!frontClear()) turnRight();.',
      hint: 'for (let k = 0; k < 12; k++) { if (!frontClear()) turnRight(); move(); }',
      start: { r: 4, c: 0, dir: 3 },
      goal: { r: 4, c: 4 },
      walls: ['1,1', '1,2', '1,3', '2,1', '2,3', '3,1', '3,2', '3,3'],
      prefill: 'for (let k = 0; k < 4; k++) {\n  if (!frontClear()) turnRight();\n  move();\n}',
      solution: 'for (let k = 0; k < 12; k++) {\n  if (!frontClear()) turnRight();\n  move();\n}',
    },
  ];

  function renderBotMaze() {
    let lvlIdx = 0;
    let animTimer = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      clearInterval(animTimer);
      const lv = BOT_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'JS CODE BOT · LOOPS & CONDITIONALS (UNIT 11)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BOT_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const apiNote = el('div', 'small mono sub', 'Available API: move() · turnRight() · turnLeft() · frontClear()');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 5;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'JS Bot code');

      const status = el('div', 'vis-status', 'Write your JS code and click Run Bot ❯.');
      status.setAttribute('role', 'status');
      const runBtn = el('button', 'btn', 'Run Bot ❯');
      runBtn.type = 'button';
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn ghost', lvlIdx < BOT_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < BOT_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      editorCard.append(apiNote, ta, status, el('div', 'act-btn-row', [runBtn, solBtn, hintBtn, nextBtn]));

      const board = el('div', 'bot-board');
      const cells = [];
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const isWall = lv.walls.includes(`${r},${c}`);
          const isGoal = lv.goal.r === r && lv.goal.c === c;
          const cell = el('div', `bot-cell ${isWall ? 'wall' : ''} ${isGoal ? 'goal' : ''}`.trim(), isWall ? '🧱' : isGoal ? '🏁' : '');
          board.append(cell);
          cells.push(cell);
        }
      }

      const arrows = ['🤖→', '🤖↓', '🤖←', '🤖↑'];
      function renderBot(pos) {
        cells.forEach(c => {
          const b = c.querySelector('.bot-unit');
          if (b) b.remove();
        });
        const idx = pos.r * 5 + pos.c;
        if (cells[idx]) cells[idx].append(el('span', 'bot-unit', arrows[pos.dir]));
      }
      renderBot(lv.start);

      function execute() {
        clearInterval(animTimer);
        const pos = { ...lv.start };
        const frames = [{ ...pos }];
        const deltas = [[0, 1], [1, 0], [0, -1], [-1, 0]];
        let crashed = false;
        let ops = 0;

        const frontClear = () => {
          const [dr, dc] = deltas[pos.dir];
          const nr = pos.r + dr, nc = pos.c + dc;
          return nr >= 0 && nr < 5 && nc >= 0 && nc < 5 && !lv.walls.includes(`${nr},${nc}`);
        };
        const move = () => {
          if (++ops > 40) throw new Error('Max 40 steps reached (check for infinite loops)');
          if (crashed) return;
          const [dr, dc] = deltas[pos.dir];
          const nr = pos.r + dr, nc = pos.c + dc;
          if (nr < 0 || nr >= 5 || nc < 0 || nc >= 5 || lv.walls.includes(`${nr},${nc}`)) {
            crashed = true;
            return;
          }
          pos.r = nr; pos.c = nc;
          frames.push({ ...pos });
        };
        const turnRight = () => {
          if (++ops > 40) throw new Error('Max 40 steps reached');
          pos.dir = (pos.dir + 1) % 4;
          frames.push({ ...pos });
        };
        const turnLeft = () => {
          if (++ops > 40) throw new Error('Max 40 steps reached');
          pos.dir = (pos.dir + 3) % 4;
          frames.push({ ...pos });
        };

        try {
          const fn = new Function('move', 'turnRight', 'turnLeft', 'frontClear', ta.value);
          fn(move, turnRight, turnLeft, frontClear);
        } catch (err) {
          status.className = 'vis-status bad';
          status.textContent = `JS Error: ${err.message}`;
          return;
        }

        let fi = 0;
        renderBot(frames[0]);
        animTimer = setInterval(() => {
          fi++;
          if (fi >= frames.length) {
            clearInterval(animTimer);
            const reached = !crashed && pos.r === lv.goal.r && pos.c === lv.goal.c;
            if (reached) {
              status.className = 'vis-status on';
              status.textContent = `✓ Goal Reached in ${frames.length - 1} action(s)!`;
            } else if (crashed) {
              status.className = 'vis-status bad';
              status.textContent = 'Crashed into a wall or boundary! Check your loop count or turn.';
            } else {
              status.className = 'vis-status warn';
              status.textContent = `Stopped at row ${pos.r}, col ${pos.c} — keep going to reach 🏁 (${lv.goal.r}, ${lv.goal.c}).`;
            }
            return;
          }
          renderBot(frames[fi]);
        }, 140);
      }

      runBtn.onclick = execute;
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; execute(); };

      card.append(header, el('div', 'act-split', [editorCard, board]));
    }

    drawLevel();
    return card;
  }

  // ==================== 3. BOOTSTRAP 5 GRID ARCHITECT (3 LEVELS) ====================
  const BS_LEVELS = [
    {
      id: 'bs1',
      title: 'Level 1: Responsive 3-Device Card Grid',
      prompt: 'Make 4 equal cards stack 1-per-row on Mobile (xs), 2-per-row on Tablet (md), and 4-per-row on Desktop (lg).',
      hint: 'In a 12-column grid: 1/row = col-12, 2/row = col-md-6, 4/row = col-lg-3.',
      cards: 4,
      prefill: 'col-12 col-md-12 col-lg-6',
      solution: 'col-12 col-md-6 col-lg-3',
      expected: { xs: 12, md: 6, lg: 3 },
    },
    {
      id: 'bs2',
      title: 'Level 2: Product Gallery Layout',
      prompt: 'Show 2 cards per row on Mobile (xs), 3 per row on Tablet (md), and 4 per row on Desktop (lg).',
      hint: '12 ÷ 2 = col-6 · 12 ÷ 3 = col-md-4 · 12 ÷ 4 = col-lg-3',
      cards: 6,
      prefill: 'col-12 col-md-6 col-lg-4',
      solution: 'col-6 col-md-4 col-lg-3',
      expected: { xs: 6, md: 4, lg: 3 },
    },
    {
      id: 'bs3',
      title: 'Level 3: Tablet-First Trio',
      prompt: 'Stack 1-per-row on Mobile (xs), then jump directly to 3 equal columns from Tablet (md) upwards.',
      hint: 'Use col-12 col-md-4 (lg automatically inherits md=4 when omitted!).',
      cards: 3,
      prefill: 'col-12 col-md-6',
      solution: 'col-12 col-md-4',
      expected: { xs: 12, md: 4, lg: 4 },
    },
    {
      id: 'bs4',
      title: 'Level 4: Six-Column Desktop Showcase',
      prompt: 'Make 6 feature cards show 1 per row on Mobile (xs), 3 per row on Tablet (md), and all 6 on Desktop (lg).',
      hint: '12÷1 = col-12, 12÷3 = col-md-4, 12÷6 = col-lg-2',
      cards: 6,
      prefill: 'col-12 col-md-6 col-lg-4',
      solution: 'col-12 col-md-4 col-lg-2',
      expected: { xs: 12, md: 4, lg: 2 },
    },
    {
      id: 'bs5',
      title: 'Level 5: Compact Mobile Pairs -> Large Triple',
      prompt: 'Keep 2 per row across BOTH Mobile (xs) and Tablet (md), then split into 3 per row on Desktop (lg).',
      hint: 'Start with col-6 (inherited by md!) and change at lg with col-lg-4.',
      cards: 6,
      prefill: 'col-12 col-lg-6',
      solution: 'col-6 col-lg-4',
      expected: { xs: 6, md: 6, lg: 4 },
    },
  ];

  function parseBsSpans(clsStr) {
    const tokens = clsStr.trim().split(/\s+/);
    let xs = 12, md = null, lg = null;
    for (const t of tokens) {
      let m = t.match(/^col-(\d+)$/);
      if (m) xs = Math.max(1, Math.min(12, +m[1]));
      m = t.match(/^col-md-(\d+)$/);
      if (m) md = Math.max(1, Math.min(12, +m[1]));
      m = t.match(/^col-lg-(\d+)$/);
      if (m) lg = Math.max(1, Math.min(12, +m[1]));
    }
    const effMd = md ?? xs;
    const effLg = lg ?? effMd;
    return { xs, md: effMd, lg: effLg };
  }

  function renderBootstrapBuilder() {
    let lvlIdx = 0;
    let vp = 'lg';
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = BS_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'BOOTSTRAP 5 GRID ARCHITECT · UNIT 12'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BS_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'gg-input mono';
      inp.value = lv.prefill;
      inp.setAttribute('aria-label', 'Bootstrap column classes');

      const status = el('div', 'vis-status', 'Type Bootstrap col-* classes to match ALL 3 breakpoints.');
      status.setAttribute('role', 'status');
      const nextBtn = el('button', 'btn', lvlIdx < BS_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < BS_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';

      const vpSeg = el('div', 'seg');
      [['Mobile (xs)', 'xs'], ['Tablet (md)', 'md'], ['Desktop (lg)', 'lg']].forEach(([lbl, k]) => {
        const b = el('button', vp === k ? 'on' : '', lbl);
        b.type = 'button';
        b.onclick = () => {
          vp = k;
          vpSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
          b.classList.add('on');
          evaluate();
        };
        vpSeg.append(b);
      });

      editorCard.append(el('div', 'picker-label', '<div class="row"> child class=""'), inp, el('div', 'picker-label', 'Preview Screen Size'), vpSeg, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const bsGrid = el('div', 'bs-sim-row');
      previewStage.append(bsGrid);

      function evaluate() {
        const spans = parseBsSpans(inp.value);
        const curSpan = spans[vp];
        bsGrid.replaceChildren();
        for (let i = 1; i <= lv.cards; i++) {
          const col = el('div', 'bs-sim-col', `Card ${i} (${curSpan}/12)`);
          col.style.gridColumn = `span ${curSpan}`;
          bsGrid.append(col);
        }
        const won = spans.xs === lv.expected.xs && spans.md === lv.expected.md && spans.lg === lv.expected.lg;
        if (won) {
          status.className = 'vis-status on';
          status.textContent = `✓ Responsive Grid Perfect! xs=${spans.xs}/12 · md=${spans.md}/12 · lg=${spans.lg}/12`;
        } else {
          status.className = 'vis-status';
          status.textContent = `Your spans -> xs:${spans.xs} · md:${spans.md} · lg:${spans.lg} (Target: xs:${lv.expected.xs} · md:${lv.expected.md} · lg:${lv.expected.lg})`;
        }
      }

      inp.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { inp.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    drawLevel();
    return card;
  }

  // ==================== 4. FIX THE BROKEN PAGE GAME (3 LEVELS) ====================
  const FIX_LEVELS = [
    {
      id: 'fix1',
      title: 'Level 1: Repair the Semantic Navigation Card',
      prompt: 'Edit the broken CSS rule below so all nav links sit neatly in a horizontal Flex row centered vertically with gap: 12px.',
      hint: 'Inside .top-nav add display: flex; align-items: center; gap: 12px;',
      targetPreview: '<div style="display:flex;align-items:center;gap:12px;background:#0f172a;color:#fff;padding:10px 14px;border-radius:8px;"><b>WE Portal</b><span style="background:#04AA6D;padding:4px 10px;border-radius:6px;">Home</span><span style="background:#334155;padding:4px 10px;border-radius:6px;">Courses</span></div>',
      prefill: '.top-nav {\n  /* Fix me: lay items horizontally with gap: 12px */\n  background: #0f172a;\n  color: #fff;\n  padding: 10px 14px;\n  border-radius: 8px;\n}',
      solution: '.top-nav {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: #0f172a;\n  color: #fff;\n  padding: 10px 14px;\n  border-radius: 8px;\n}',
      check: (cs, raw) => cs.display === 'flex' && /gap\s*:\s*12px/.test(raw.replace(/\/\*[\s\S]*?\*\//g, '')),
    },
    {
      id: 'fix2',
      title: 'Level 2: Fix Card Box-Sizing & Padding Overflow',
      prompt: 'Fix `.promo` so its width stays locked at `220px` instead of swelling wider with padding and borders.',
      hint: 'Add box-sizing: border-box; inside .promo { ... }.',
      targetPreview: '<div style="width:220px;box-sizing:border-box;padding:18px;border:4px solid #6d28d9;border-radius:10px;background:#f5f3ff;font-weight:700;text-align:center;">Locked 220px Promo Card</div>',
      prefill: '.promo {\n  width: 220px;\n  padding: 18px;\n  border: 4px solid #6d28d9;\n  border-radius: 10px;\n  background: #f5f3ff;\n  font-weight: 700;\n  text-align: center;\n  /* Fix overflow! */\n}',
      solution: '.promo {\n  width: 220px;\n  box-sizing: border-box;\n  padding: 18px;\n  border: 4px solid #6d28d9;\n  border-radius: 10px;\n  background: #f5f3ff;\n  font-weight: 700;\n  text-align: center;\n}',
      check: (cs, raw, elNode) => cs.boxSizing === 'border-box' && Math.round(elNode.getBoundingClientRect().width) <= 222,
    },
    {
      id: 'fix3',
      title: 'Level 3: Center Hero Content with CSS Grid',
      prompt: 'Fix `.hero-box` so text sits centered horizontally and vertically inside the `130px`-tall banner.',
      hint: 'Add display: grid; place-items: center; inside .hero-box { ... }.',
      targetPreview: '<div style="display:grid;place-items:center;height:130px;background:linear-gradient(135deg,#1d4ed8,#04AA6D);color:#fff;border-radius:10px;font-weight:700;">Centered Hero Target</div>',
      prefill: '.hero-box {\n  height: 130px;\n  background: linear-gradient(135deg, #1d4ed8, #04AA6D);\n  color: #fff;\n  border-radius: 10px;\n  font-weight: 700;\n  /* Center perfectly! */\n}',
      solution: '.hero-box {\n  display: grid;\n  place-items: center;\n  height: 130px;\n  background: linear-gradient(135deg, #1d4ed8, #04AA6D);\n  color: #fff;\n  border-radius: 10px;\n  font-weight: 700;\n}',
      check: (cs, raw) => cs.display === 'grid' && /place-items\s*:\s*center/.test(raw.replace(/\/\*[\s\S]*?\*\//g, '')),
    },
  ];

  function renderFixPageGame() {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = FIX_LEVELS[lvlIdx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'FIX THE BROKEN PAGE · LAYOUT MATCHER'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', FIX_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 7;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Fix the page CSS input');

      const status = el('div', 'vis-status', 'Edit CSS so your Live Page matches Target Look.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', lvlIdx < FIX_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < FIX_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };
      editorCard.append(el('div', 'picker-label', 'Repair CSS Rules'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const targetBox = el('div', '');
      targetBox.innerHTML = lv.targetPreview;
      const liveWrap = el('div', '');
      liveWrap.style.marginTop = '12px';
      const liveStyle = document.createElement('style');
      const liveMarkup = el('div', '');
      liveMarkup.innerHTML = lv.id === 'fix1'
        ? '<div class="fix-scope1"><div class="top-nav"><b>WE Portal</b><span style="background:#04AA6D;padding:4px 10px;border-radius:6px;">Home</span><span style="background:#334155;padding:4px 10px;border-radius:6px;">Courses</span></div></div>'
        : lv.id === 'fix2'
          ? '<div class="fix-scope2"><div class="promo">Locked 220px Promo Card</div></div>'
          : '<div class="fix-scope3"><div class="hero-box">Centered Hero Target</div></div>';
      liveWrap.append(liveStyle, liveMarkup);
      previewStage.append(el('div', 'picker-label', 'Target Look'), targetBox, el('div', 'picker-label', 'Your Live Page'), liveWrap);

      function evaluate() {
        const scope = lv.id === 'fix1' ? '.fix-scope1 ' : lv.id === 'fix2' ? '.fix-scope2 ' : '.fix-scope3 ';
        liveStyle.textContent = ta.value.replace(/(^|\n)\s*(\.[a-zA-Z0-9_-]+)/g, `$1${scope}$2`);
        const probe = liveMarkup.querySelector('.top-nav, .promo, .hero-box');
        requestAnimationFrame(() => {
          const ok = probe && lv.check(getComputedStyle(probe), ta.value, probe);
          if (ok) {
            status.className = 'vis-status on';
            status.textContent = '✓ Page Fixed & Matched Target!';
          } else {
            status.className = 'vis-status';
            status.textContent = 'Keep repairing CSS until your Live Page matches Target Look.';
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };
      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    drawLevel();
    return card;
  }

  // ==================== 5. DECLARATION DECK (CSS CARD COMPOSER — 5 LEVELS) ====================
  const DECK_LEVELS = [
    {
      id: 'dk1',
      title: 'Level 1: Emerald Circle Pill (border-radius)',
      prompt: 'Pick the matching CSS declaration cards below to turn your square `.box` into a centered green circle.',
      hint: 'Pick background: #04AA6D; and border-radius: 50%; (plus box-shadow for depth if shown in target).',
      innerText: '★',
      cards: [
        'background: #04AA6D;',
        'border-radius: 50%;',
        'color: #ffffff;',
        'display: grid; place-items: center;',
        'border-radius: 0px;',
        'background: #dc2626;',
      ],
      solutionCards: ['background: #04AA6D;', 'border-radius: 50%;', 'color: #ffffff;', 'display: grid; place-items: center;'],
    },
    {
      id: 'dk2',
      title: 'Level 2: Gradient Pill Badge (Linear Gradient)',
      prompt: 'Combine gradient colors, rounded corners, white text, and border-box padding.',
      hint: 'Pick linear-gradient(#2563eb, #7c3aed), border-radius: 18px, color: #ffffff, and padding: 14px.',
      innerText: 'CSS3',
      cards: [
        'background: linear-gradient(135deg, #2563eb, #7c3aed);',
        'border-radius: 18px;',
        'color: #ffffff;',
        'box-sizing: border-box; padding: 14px;',
        'border: 4px dashed #000000;',
        'transform: rotate(45deg);',
      ],
      solutionCards: [
        'background: linear-gradient(135deg, #2563eb, #7c3aed);',
        'border-radius: 18px;',
        'color: #ffffff;',
        'box-sizing: border-box; padding: 14px;',
      ],
    },
    {
      id: 'dk3',
      title: 'Level 3: Flexbox Dead-Center Box',
      prompt: 'Arrange the child badge dead-center horizontally & vertically inside the `.box` using Flexbox cards.',
      hint: 'Use display: flex; justify-content: center; align-items: center; plus background: #1e293b; color: #38bdf8;.',
      innerHtml: '<span style="padding:6px 10px;border:2px solid currentColor;border-radius:8px;">CENTER</span>',
      cards: [
        'display: flex;',
        'justify-content: center;',
        'align-items: center;',
        'background: #1e293b; color: #38bdf8;',
        'border-radius: 14px;',
        'justify-content: flex-start;',
      ],
      solutionCards: [
        'display: flex;',
        'justify-content: center;',
        'align-items: center;',
        'background: #1e293b; color: #38bdf8;',
        'border-radius: 14px;',
      ],
    },
    {
      id: 'dk4',
      title: 'Level 4: Rotated Transform Diamond',
      prompt: 'Rotate `.box` 45 degrees and scale to 0.78 with amber highlight.',
      hint: 'Pick transform: rotate(45deg) scale(0.78);, background: #f59e0b;, and border-radius: 14px;.',
      innerText: '',
      cards: [
        'transform: rotate(45deg) scale(0.78);',
        'background: #f59e0b;',
        'border-radius: 14px;',
        'box-shadow: 0 10px 20px rgba(245, 158, 11, 0.35);',
        'transform: skewX(25deg);',
        'opacity: 0.25;',
      ],
      solutionCards: [
        'transform: rotate(45deg) scale(0.78);',
        'background: #f59e0b;',
        'border-radius: 14px;',
        'box-shadow: 0 10px 20px rgba(245, 158, 11, 0.35);',
      ],
    },
    {
      id: 'dk5',
      title: 'Level 5: Box Model Dashed Card',
      prompt: 'Apply border-box sizing, a 4px dashed teal border, rounded corners, and soft mint backdrop.',
      hint: 'Select box-sizing: border-box;, border: 4px dashed #0f766e;, border-radius: 16px;, background: #ccfbf1;.',
      innerText: 'BOX',
      cards: [
        'box-sizing: border-box;',
        'border: 4px dashed #0f766e;',
        'border-radius: 16px;',
        'background: #ccfbf1;',
        'border: 4px solid #dc2626;',
        'color: #0f766e;',
      ],
      solutionCards: [
        'box-sizing: border-box;',
        'border: 4px dashed #0f766e;',
        'border-radius: 16px;',
        'background: #ccfbf1;',
        'color: #0f766e;',
      ],
    },
  ];

  function renderDeclarationDeckGame() {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = DECK_LEVELS[lvlIdx];
      const chosen = new Set();
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'DECLARATION DECK · VISUAL CSS COMPOSER (U9–10)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', DECK_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const compareRow = el('div', 'deck-compare-row');
      const targetHost = el('div', 'deck-box-host');
      const userHost = el('div', 'deck-box-host');
      const targetBox = el('div', 'deck-target-box');
      const userBox = el('div', 'deck-user-box');
      if (lv.innerHtml) {
        targetBox.innerHTML = lv.innerHtml;
        userBox.innerHTML = lv.innerHtml;
      } else {
        targetBox.textContent = lv.innerText;
        userBox.textContent = lv.innerText;
      }
      targetBox.setAttribute('style', lv.solutionCards.join(' '));
      targetHost.append(targetBox);
      userHost.append(userBox);

      compareRow.append(
        el('div', '', [el('div', 'picker-label', 'Target Shape'), targetHost]),
        el('div', '', [el('div', 'picker-label', 'Your Box Live'), userHost])
      );

      const codePreview = el('pre', 'vis-code-live', '.box {\n  /* Select declaration cards below */\n}');
      const status = el('div', 'vis-status', 'Click CSS property cards below to build .box.');
      status.setAttribute('role', 'status');

      const deckRow = el('div', 'deck-cards-grid');
      const pillEls = [];

      function evaluate() {
        const pickedList = lv.cards.filter(c => chosen.has(c));
        userBox.setAttribute('style', pickedList.join(' '));
        codePreview.textContent = `.box {\n${pickedList.length ? pickedList.map(c => '  ' + c).join('\n') : '  /* pick cards below */'}\n}`;
        pillEls.forEach(({ btn, rule }) => btn.classList.toggle('picked', chosen.has(rule)));

        const exactMatch = pickedList.length === lv.solutionCards.length &&
          lv.solutionCards.every(s => chosen.has(s));
        if (exactMatch) {
          status.className = 'vis-status on';
          status.textContent = '✓ Declaration Deck Matched Target!';
        } else {
          status.className = 'vis-status';
          status.textContent = `Selected ${pickedList.length} / ${lv.solutionCards.length} matching properties.`;
        }
      }

      lv.cards.forEach(rule => {
        const b = el('button', 'deck-pill', rule);
        b.type = 'button';
        b.onclick = () => {
          if (chosen.has(rule)) chosen.delete(rule);
          else chosen.add(rule);
          evaluate();
        };
        pillEls.push({ btn: b, rule });
        deckRow.append(b);
      });

      const clearBtn = el('button', 'btn ghost', 'Clear');
      clearBtn.type = 'button';
      clearBtn.onclick = () => { chosen.clear(); evaluate(); };
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      solBtn.onclick = () => {
        chosen.clear();
        lv.solutionCards.forEach(r => chosen.add(r));
        evaluate();
      };
      const nextBtn = el('button', 'btn', lvlIdx < DECK_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < DECK_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      card.append(
        header,
        el('div', 'act-split', [
          el('div', 'gg-editor', [el('div', 'picker-label', 'Pick CSS Declarations'), deckRow, codePreview, status, el('div', 'act-btn-row', [clearBtn, hintBtn, solBtn, nextBtn])]),
          compareRow,
        ])
      );
      evaluate();
    }

    drawLevel();
    return card;
  }

  // ==================== 6. SHAPE BATTLE + SLIDE & COMPARE (4 LEVELS) ====================
  const BATTLE_LEVELS = [
    {
      id: 'sb1',
      title: 'Level 1: Concentric Target Ring',
      prompt: 'Style `.shape` centered (`width: 110px; height: 110px; border-radius: 50%;`) with `#04AA6D` fill and a `#1d4ed8` ring.',
      hint: 'Set width: 110px; height: 110px; background: #04AA6D; border: 14px solid #1d4ed8; border-radius: 50%;',
      swatches: ['#04AA6D', '#1d4ed8', '#f8fafc'],
      targetHtml: '<div style="width:260px;height:180px;display:grid;place-items:center;background:#f8fafc;"><div style="width:110px;height:110px;box-sizing:border-box;background:#04AA6D;border:14px solid #1d4ed8;border-radius:50%;"></div></div>',
      prefill: '.shape {\n  width: 90px;\n  height: 90px;\n  background: #04AA6D;\n  /* Set border: 14px solid #1d4ed8; width/height 110px; border-radius: 50%; */\n}',
      solution: '.shape {\n  width: 110px;\n  height: 110px;\n  box-sizing: border-box;\n  background: #04AA6D;\n  border: 14px solid #1d4ed8;\n  border-radius: 50%;\n}',
      check: (cs, raw) => cs.borderRadius === '50%' && parseFloat(cs.borderTopWidth) >= 12 && parseFloat(cs.width) >= 100,
    },
    {
      id: 'sb2',
      title: 'Level 2: Pill Arch Gateway',
      prompt: 'Create a sunset arch (`border-radius: 80px 80px 0 0;`) using `linear-gradient(#f59e0b, #dc2626)`.',
      hint: 'background: linear-gradient(#f59e0b, #dc2626); border-radius: 80px 80px 0 0; width: 120px; height: 120px;',
      swatches: ['#f59e0b', '#dc2626', '#1e293b'],
      targetHtml: '<div style="width:260px;height:180px;display:grid;place-items:center;background:#1e293b;"><div style="width:120px;height:120px;background:linear-gradient(#f59e0b,#dc2626);border-radius:80px 80px 0 0;"></div></div>',
      stageBg: '#1e293b',
      prefill: '.shape {\n  width: 120px;\n  height: 120px;\n  background: #f59e0b;\n  /* Add linear-gradient and border-radius: 80px 80px 0 0; */\n}',
      solution: '.shape {\n  width: 120px;\n  height: 120px;\n  background: linear-gradient(#f59e0b, #dc2626);\n  border-radius: 80px 80px 0 0;\n}',
      check: (cs) => cs.backgroundImage.includes('gradient') && parseFloat(cs.borderTopLeftRadius) >= 60 && parseFloat(cs.borderBottomLeftRadius) === 0,
    },
    {
      id: 'sb3',
      title: 'Level 3: Diamond Emblem (Transform Rotate)',
      prompt: 'Turn `.shape` (`100px × 100px`, `#7c3aed`) into a crisp rotated diamond (`transform: rotate(45deg); border-radius: 16px;`).',
      hint: 'Set background: #7c3aed; border-radius: 16px; transform: rotate(45deg);',
      swatches: ['#7c3aed', '#ede9fe'],
      targetHtml: '<div style="width:260px;height:180px;display:grid;place-items:center;background:#ede9fe;"><div style="width:100px;height:100px;background:#7c3aed;border-radius:16px;transform:rotate(45deg);"></div></div>',
      stageBg: '#ede9fe',
      prefill: '.shape {\n  width: 100px;\n  height: 100px;\n  background: #7c3aed;\n  /* Add border-radius: 16px and transform: rotate(45deg); */\n}',
      solution: '.shape {\n  width: 100px;\n  height: 100px;\n  background: #7c3aed;\n  border-radius: 16px;\n  transform: rotate(45deg);\n}',
      check: (cs, raw) => cs.transform !== 'none' && parseFloat(cs.borderTopLeftRadius) >= 12 && /rotate\s*\(\s*45deg/.test(raw),
    },
    {
      id: 'sb4',
      title: 'Level 4: Dual-Corner Leaf (Asymmetric Radius)',
      prompt: 'Build a sharp-diagonal leaf with `border-radius: 0 70px 0 70px;` and emerald fill `#059669`.',
      hint: 'Set width: 120px; height: 120px; background: #059669; border-radius: 0 70px 0 70px;',
      swatches: ['#059669', '#ecfdf5'],
      targetHtml: '<div style="width:260px;height:180px;display:grid;place-items:center;background:#ecfdf5;"><div style="width:120px;height:120px;background:#059669;border-radius:0 70px 0 70px;"></div></div>',
      stageBg: '#ecfdf5',
      prefill: '.shape {\n  width: 120px;\n  height: 120px;\n  background: #059669;\n  /* Set border-radius: 0 70px 0 70px; */\n}',
      solution: '.shape {\n  width: 120px;\n  height: 120px;\n  background: #059669;\n  border-radius: 0 70px 0 70px;\n}',
      check: (cs) => parseFloat(cs.borderTopLeftRadius) === 0 && parseFloat(cs.borderTopRightRadius) >= 60 && parseFloat(cs.borderBottomLeftRadius) >= 60,
    },
  ];

  function renderShapeBattleGame() {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = BATTLE_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'SHAPE BATTLE · SLIDE & COMPARE (CSS3 STUDIO)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BATTLE_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { lvlIdx = i; drawLevel(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const swatches = el('div', 'sb-swatches', lv.swatches.map(hex => {
        const sw = el('button', 'sb-swatch', [
          Object.assign(document.createElement('span'), { className: 'sb-swatch-dot', style: `background:${hex}` }),
          document.createTextNode(hex),
        ]);
        sw.type = 'button';
        sw.title = `Click to copy ${hex}`;
        sw.onclick = () => {
          if (navigator.clipboard?.writeText) navigator.clipboard.writeText(hex).catch(() => {});
          sw.lastChild.textContent = `${hex} ✓`;
          setTimeout(() => { sw.lastChild.textContent = hex; }, 900);
        };
        return sw;
      }));

      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 7;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Shape Battle CSS input');

      const status = el('div', 'vis-status', 'Match the Target Shape and slide red wipe bar to inspect alignment.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', lvlIdx < BATTLE_LEVELS.length - 1 ? 'Next Target →' : '↺ Target 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < BATTLE_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      editorCard.append(el('div', 'picker-label', 'Colors (Click to Copy)'), swatches, el('div', 'picker-label', 'Write Shape CSS'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const stageWrap = el('div', 'vis-stage');
      const cmpStage = el('div', 'sb-compare-stage');
      const targetLayer = el('div', 'sb-layer');
      targetLayer.innerHTML = lv.targetHtml;
      const userLayer = el('div', 'sb-layer');
      const scopeStyle = document.createElement('style');
      const userInner = el('div', `sb-scope-${lv.id}`);
      userInner.innerHTML = `<div style="width:260px;height:180px;display:grid;place-items:center;background:${lv.stageBg || '#f8fafc'}"><div class="shape"></div></div>`;
      userLayer.append(scopeStyle, userInner);
      const divider = el('div', 'sb-divider');
      cmpStage.append(targetLayer, userLayer, divider);

      const cmpSliderRow = el('div', 'slider-row');
      cmpSliderRow.style.marginTop = '10px';
      const cmpVal = el('span', 'val mono', '50%');
      const cmpRange = document.createElement('input');
      cmpRange.type = 'range';
      cmpRange.min = '0';
      cmpRange.max = '100';
      cmpRange.value = '50';
      cmpRange.setAttribute('aria-label', 'Slide and compare split wipe');
      function updateWipe() {
        const pct = +cmpRange.value;
        cmpVal.textContent = `${pct}%`;
        userLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        divider.style.left = `${pct}%`;
      }
      cmpRange.oninput = updateWipe;
      cmpSliderRow.append(el('label', '', 'Slide & Compare'), cmpRange, cmpVal);

      stageWrap.append(
        el('div', 'small sub', 'Left side = Your CSS | Red line | Right side = Target Shape'),
        cmpStage,
        cmpSliderRow
      );

      function evaluate() {
        const cleanCss = ta.value.replace(/\/\*[\s\S]*?\*\//g, '');
        scopeStyle.textContent = ta.value.replace(/(^|\n)\s*(\.shape)/g, `$1.sb-scope-${lv.id} $2`);
        const probe = userInner.querySelector('.shape');
        requestAnimationFrame(() => {
          const ok = probe && lv.check(getComputedStyle(probe), cleanCss);
          if (ok) {
            status.className = 'vis-status on';
            status.textContent = '✓ Shape Matched Target! Slide wipe across 0%–100% to verify.';
          } else {
            status.className = 'vis-status';
            status.textContent = 'Adjust .shape CSS rules until both halves align cleanly.';
          }
        });
      }

      updateWipe();
      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };
      card.append(header, el('div', 'act-split', [editorCard, stageWrap]));
      evaluate();
    }

    drawLevel();
    return card;
  }

  // ==================== 7. SPECIFICITY SHOWDOWN (6 ROUNDS) ====================
  const SPEC_ROUNDS = [
    {
      html: '<div id="hero" class="card"><p class="lead">Hello CSS!</p></div>',
      ruleA: '.card p { color: #2563eb; }',
      ruleB: '.lead { color: #dc2626; }',
      winner: 'A',
      winningColor: '#2563eb',
      why: '`.card p` has specificity `(0, 1, 1)` (1 class + 1 tag), beating `.lead` which has `(0, 1, 0)`.',
    },
    {
      html: '<button id="saveBtn" class="btn primary">Save</button>',
      ruleA: '.btn.primary { color: #0f766e; }',
      ruleB: '#saveBtn { color: #9333ea; }',
      winner: 'B',
      winningColor: '#9333ea',
      why: 'An ID selector `#saveBtn` (`1, 0, 0`) ALWAYS outranks any number of stacked classes like `.btn.primary` (`0, 2, 0`).',
    },
    {
      html: '<p class="tag">Matched by both rules in equal weight</p>',
      ruleA: '.tag { color: #16a34a; }',
      ruleB: '.tag { color: #ea580c; }',
      winner: 'B',
      winningColor: '#ea580c',
      why: 'When both rules share the exact same specificity `(0, 1, 0)`, the Cascade picks the rule written LAST (Rule B).',
    },
    {
      html: '<div id="main" class="box"><span class="note">Alert!</span></div>',
      ruleA: '#main span { color: #1d4ed8; }',
      ruleB: '.box .note { color: #dc2626 !important; }',
      winner: 'B',
      winningColor: '#dc2626',
      why: '`!important` overrides normal selector specificity—even against an ID selector `#main` (use sparingly in real projects!).',
    },
    {
      html: '<ul class="menu"><li class="item active">Home</li></ul>',
      ruleA: 'ul li.active { color: #7c3aed; }',
      ruleB: '.menu .item.active { color: #04AA6D; }',
      winner: 'B',
      winningColor: '#04AA6D',
      why: '`.menu .item.active` scores `(0, 3, 0)` (3 classes), beating `ul li.active` which scores `(0, 1, 2)`.',
    },
    {
      html: '<article class="post"><p style="color: #0284c7;">Inline text</p></article>',
      ruleA: '#post p { color: #dc2626; }',
      ruleB: 'Inline style="color: #0284c7;" on <p>',
      winner: 'B',
      winningColor: '#0284c7',
      why: 'Inline `style="..."` (`1, 0, 0, 0`) beats normal ID and class stylesheet selectors unless `!important` is used.',
    },
  ];

  function renderSpecificityShowdownGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function drawRound() {
      const r = SPEC_ROUNDS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'SPECIFICITY SHOWDOWN · DEBUGGING MENTAL MODEL (U9–10)'),
          el('h2', '', `Round ${idx + 1} of ${SPEC_ROUNDS.length}: Which CSS Rule Wins?`),
          el('p', 'sub small', 'Pick whichever rule takes effect on the HTML element below.'),
        ]),
        el('div', 'act-lvl-pills', SPEC_ROUNDS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; drawRound(); };
          return b;
        })),
      ]);

      const preview = el('div', 'vis-stage');
      const liveText = el('div', '', 'Target Element Output Color');
      Object.assign(liveText.style, { fontWeight: '700', fontSize: '1.05rem', marginBottom: '6px' });
      const htmlCode = el('pre', 'gg-code-ro', r.html);
      preview.append(el('div', 'picker-label', 'HTML Element'), htmlCode, liveText);

      const arena = el('div', 'spec-arena');
      const status = el('div', 'vis-status', 'Click Rule A or Rule B below to predict the winner!');
      status.setAttribute('role', 'status');

      const btnA = el('button', 'spec-rule-btn', [el('div', 'kicker', 'RULE A'), el('div', 'mono small', r.ruleA)]);
      const btnB = el('button', 'spec-rule-btn', [el('div', 'kicker', 'RULE B'), el('div', 'mono small', r.ruleB)]);
      btnA.type = 'button';
      btnB.type = 'button';

      function pick(side) {
        btnA.classList.remove('right', 'wrong');
        btnB.classList.remove('right', 'wrong');
        const chosenBtn = side === 'A' ? btnA : btnB;
        if (side === r.winner) {
          chosenBtn.classList.add('right');
          liveText.style.color = r.winningColor;
          status.className = 'vis-status on';
          status.textContent = `✓ Rule ${r.winner} wins! ${r.why}`;
        } else {
          chosenBtn.classList.add('wrong');
          status.className = 'vis-status warn';
          status.textContent = `Not Rule ${side} — compare #ID vs .class vs element count (and check !important / order)!`;
        }
      }
      btnA.onclick = () => pick('A');
      btnB.onclick = () => pick('B');
      arena.append(btnA, btnB);

      const nextBtn = el('button', 'btn', idx < SPEC_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < SPEC_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      card.append(header, preview, arena, status, el('div', 'act-btn-row', [nextBtn]));
    }

    drawRound();
    return card;
  }

  // ==================== 8. EYEBALL ESTIMATOR (CSS INTUITION — 5 ROUNDS) ====================
  const EYEBALL_ROUNDS = [
    {
      id: 'eye1',
      title: 'Round 1: Estimate Pixel Width',
      prompt: 'Look closely at the blue block below inside its 240px ruler frame. Slide your estimate of its exact `width` in `px`.',
      prop: 'width', unit: 'px', min: 40, max: 220, targetVal: 140, tolerance: 12,
      renderBox: (val, isTarget) => `<div style="width:${val}px;height:44px;background:${isTarget ? 'rgba(37,99,235,.22)' : '#2563eb'};border:${isTarget ? '2px dashed #1d4ed8' : '0'};color:#fff;border-radius:8px;display:grid;place-items:center;font-weight:700;">${isTarget ? 'Target' : val + 'px'}</div>`,
    },
    {
      id: 'eye2',
      title: 'Round 2: Estimate Rotation Angle',
      prompt: 'Estimate the `transform: rotate(?deg)` angle of the amber badge below.',
      prop: 'rotate', unit: 'deg', min: 0, max: 90, targetVal: 35, tolerance: 6,
      renderBox: (val, isTarget) => `<div style="width:92px;height:52px;margin:18px auto;background:${isTarget ? 'rgba(217,119,6,.2)' : '#f59e0b'};border:${isTarget ? '2px dashed #b45309' : '0'};color:#0f172a;border-radius:10px;display:grid;place-items:center;font-weight:700;transform:rotate(${val}deg);">${isTarget ? 'Target' : val + '°'}</div>`,
    },
    {
      id: 'eye3',
      title: 'Round 3: Estimate Corner border-radius',
      prompt: 'Estimate the rounded corner `border-radius` in pixels (`0px` square to `60px` circle on a 120px card).',
      prop: 'border-radius', unit: 'px', min: 0, max: 60, targetVal: 24, tolerance: 6,
      renderBox: (val, isTarget) => `<div style="width:120px;height:120px;margin:0 auto;background:${isTarget ? 'rgba(4,170,109,.18)' : '#04AA6D'};border:${isTarget ? '2px dashed #047857' : '0'};color:#fff;border-radius:${val}px;display:grid;place-items:center;font-weight:700;">${isTarget ? 'Target' : val + 'px'}</div>`,
    },
    {
      id: 'eye4',
      title: 'Round 4: Estimate Flexbox gap',
      prompt: 'Look at the spacing between these 3 Flexbox pills and estimate the container `gap` in pixels.',
      prop: 'gap', unit: 'px', min: 0, max: 40, targetVal: 22, tolerance: 4,
      renderBox: (val, isTarget) => `<div style="display:flex;justify-content:center;gap:${val}px;padding:10px;border-radius:8px;${isTarget ? 'border:1.5px dashed #7c3aed;' : ''}">${[1, 2, 3].map(n => `<span style="padding:8px 14px;border-radius:8px;background:${isTarget ? 'rgba(124,58,237,.2)' : '#7c3aed'};color:${isTarget ? '#4c1d95' : '#fff'};font-weight:700;">${n}</span>`).join('')}</div>`,
    },
    {
      id: 'eye5',
      title: 'Round 5: Estimate Font Size',
      prompt: 'How large is this heading `font-size` in pixels?',
      prop: 'font-size', unit: 'px', min: 12, max: 44, targetVal: 28, tolerance: 4,
      renderBox: (val, isTarget) => `<div style="font-size:${val}px;font-weight:800;text-align:center;color:${isTarget ? 'rgba(15,23,42,.35)' : '#0f172a'};">${isTarget ? 'Sample (Target)' : 'Sample (' + val + 'px)'}</div>`,
    },
  ];

  function renderEyeballGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function drawRound() {
      const r = EYEBALL_ROUNDS[idx];
      let guess = Math.round((r.min + r.max) / 2);
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'EYEBALL ESTIMATOR · CSS INTUITION STUDIO (U9–10)'),
          el('h2', '', r.title),
          el('p', 'sub small', r.prompt),
        ]),
        el('div', 'act-lvl-pills', EYEBALL_ROUNDS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; drawRound(); };
          return b;
        })),
      ]);

      const stage = el('div', 'vis-stage');
      const targetSlot = el('div', 'eye-ruler');
      targetSlot.innerHTML = r.renderBox(r.targetVal, true);
      const userSlot = el('div', 'eye-ruler');
      userSlot.style.marginTop = '10px';
      const valBadge = el('span', 'val mono', `${guess}${r.unit}`);
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = String(r.min);
      slider.max = String(r.max);
      slider.value = String(guess);
      slider.setAttribute('aria-label', `Estimate ${r.prop}`);

      const status = el('div', 'vis-status', 'Move the slider so Your Preview matches Target Ghost above, then click Check Estimate.');
      status.setAttribute('role', 'status');

      function updatePreview() {
        guess = +slider.value;
        valBadge.textContent = `${guess}${r.unit}`;
        userSlot.innerHTML = r.renderBox(guess, false);
      }
      slider.oninput = updatePreview;

      const checkBtn = el('button', 'btn', 'Check Estimate');
      checkBtn.type = 'button';
      checkBtn.onclick = () => {
        const diff = Math.abs(guess - r.targetVal);
        if (diff <= r.tolerance) {
          status.className = 'vis-status on';
          status.textContent = `✓ Eyeball Matched! Your estimate ${guess}${r.unit} is within ±${diff}${r.unit} of ${r.targetVal}${r.unit}.`;
        } else {
          status.className = 'vis-status warn';
          status.textContent = `Off by ${diff}${r.unit} — compare visually against the dashed target and adjust!`;
        }
      };

      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      solBtn.onclick = () => {
        slider.value = String(r.targetVal);
        updatePreview();
        status.className = 'vis-status on';
        status.textContent = `✓ Exact Target = ${r.prop}: ${r.targetVal}${r.unit} (Matched!)`;
      };

      const nextBtn = el('button', 'btn ghost', idx < EYEBALL_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < EYEBALL_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      stage.append(el('div', 'picker-label', 'Target Ghost'), targetSlot, el('div', 'picker-label', 'Your Live Preview'), userSlot);
      const sRow = el('div', 'slider-row', [el('label', '', r.prop), slider, valBadge]);
      updatePreview();

      card.append(header, stage, sRow, status, el('div', 'act-btn-row', [checkBtn, solBtn, nextBtn]));
    }

    drawRound();
    return card;
  }

  // ==================== 9. RENDER MATCH (CSS/BOOTSTRAP CODE-TO-UI PAIRING — 3 ROUNDS) ====================
  const MATCH_ROUNDS = [
    {
      id: 'rm1',
      title: 'Round 1: CSS Layout & Visual Shapes',
      pairs: [
        { id: 'a', code: 'border-radius: 50%;', preview: '<div style="width:44px;height:44px;border-radius:50%;background:#04AA6D;margin:0 auto;"></div>' },
        { id: 'b', code: 'border: 3px dashed #dc2626;', preview: '<div style="width:68px;height:36px;border:3px dashed #dc2626;margin:0 auto;"></div>' },
        { id: 'c', code: 'transform: rotate(25deg);', preview: '<div style="width:46px;height:32px;background:#7c3aed;transform:rotate(25deg);margin:6px auto;border-radius:6px;"></div>' },
        { id: 'd', code: 'linear-gradient(90deg,#2563eb,#04AA6D)', preview: '<div style="width:82px;height:36px;background:linear-gradient(90deg,#2563eb,#04AA6D);border-radius:8px;margin:0 auto;"></div>' },
      ],
    },
    {
      id: 'rm2',
      title: 'Round 2: Flexbox & CSS Grid Patterns',
      pairs: [
        { id: 'a', code: 'justify-content: space-between;', preview: '<div style="display:flex;justify-content:space-between;background:#f1f5f9;padding:6px;border-radius:6px;"><span style="background:#2563eb;width:16px;height:16px;border-radius:4px;"></span><span style="background:#2563eb;width:16px;height:16px;border-radius:4px;"></span></div>' },
        { id: 'b', code: 'flex-direction: column;', preview: '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;"><span style="background:#f59e0b;width:36px;height:10px;border-radius:3px;"></span><span style="background:#f59e0b;width:36px;height:10px;border-radius:3px;"></span></div>' },
        { id: 'c', code: 'grid-template-columns: repeat(3, 1fr);', preview: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;"><span style="background:#16a34a;height:20px;"></span><span style="background:#16a34a;height:20px;"></span><span style="background:#16a34a;height:20px;"></span></div>' },
        { id: 'd', code: 'grid-column: 1 / -1; (span full row)', preview: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"><span style="grid-column:1 / -1;background:#9333ea;height:16px;"></span><span style="background:#ddd6fe;height:12px;"></span><span style="background:#ddd6fe;height:12px;"></span></div>' },
      ],
    },
    {
      id: 'rm3',
      title: 'Round 3: Bootstrap 5 Classes & Grid',
      pairs: [
        { id: 'a', code: 'class="btn btn-outline-primary"', preview: '<span style="display:inline-block;padding:4px 12px;border:1.5px solid #0d6efd;color:#0d6efd;border-radius:6px;font-weight:700;">Button</span>' },
        { id: 'b', code: 'class="badge rounded-pill bg-success"', preview: '<span style="display:inline-block;padding:3px 12px;background:#198754;color:#fff;border-radius:999px;font-size:12px;font-weight:700;">NEW</span>' },
        { id: 'c', code: 'class="col-md-6 offset-md-3"', preview: '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;"><span style="grid-column:2/4;background:#0d6efd;height:20px;border-radius:3px;"></span></div>' },
        { id: 'd', code: 'class="alert alert-warning"', preview: '<div style="background:#fff3cd;border:1px solid #ffecb5;color:#664d03;padding:4px 8px;border-radius:6px;font-size:12px;font-weight:600;">⚠ Notice</div>' },
      ],
    },
  ];

  function renderMatchGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function drawRound() {
      const r = MATCH_ROUNDS[idx];
      let pickedCode = null;
      const solved = new Set();
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'RENDER MATCH · CODE-TO-UI MEMORY PAIRING (U9–12)'),
          el('h2', '', r.title),
          el('p', 'sub small', 'Select a CSS/Bootstrap snippet on the left, then click its matching live render on the right.'),
        ]),
        el('div', 'act-lvl-pills', MATCH_ROUNDS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; drawRound(); };
          return b;
        })),
      ]);

      const cols = el('div', 'rm-cols');
      const leftCol = el('div', '', [el('div', 'picker-label', 'Code Snippets')]);
      const rightCol = el('div', '', [el('div', 'picker-label', 'Live Visual Renders')]);
      const status = el('div', 'vis-status', 'Pair all 4 snippets with their visual outputs.');
      status.setAttribute('role', 'status');

      const codeBtns = {};
      const prevBtns = {};
      const orderPrev = [r.pairs[2], r.pairs[0], r.pairs[3], r.pairs[1]];

      r.pairs.forEach(p => {
        const b = el('button', 'rm-card mono small', p.code);
        b.type = 'button';
        b.onclick = () => {
          if (solved.has(p.id)) return;
          pickedCode = p.id;
          Object.values(codeBtns).forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          status.className = 'vis-status';
          status.textContent = `Selected "${p.code}" — now click its matching preview on the right!`;
        };
        codeBtns[p.id] = b;
        leftCol.append(b);
      });

      orderPrev.forEach(p => {
        const b = el('button', 'rm-card rm-prev-btn', '');
        b.type = 'button';
        b.innerHTML = p.preview;
        b.onclick = () => {
          if (solved.has(p.id)) return;
          if (!pickedCode) {
            status.className = 'vis-status warn';
            status.textContent = 'First pick a code snippet on the left column!';
            return;
          }
          if (pickedCode === p.id) {
            solved.add(p.id);
            codeBtns[p.id].classList.remove('active');
            codeBtns[p.id].classList.add('matched');
            b.classList.add('matched');
            pickedCode = null;
            if (solved.size === r.pairs.length) {
              status.className = 'vis-status on';
              status.textContent = '✓ All 4 pairs matched cleanly!';
            } else {
              status.className = 'vis-status on';
              status.textContent = `✓ Match! ${solved.size} / ${r.pairs.length} paired.`;
            }
          } else {
            status.className = 'vis-status warn';
            status.textContent = 'Not quite — inspect that visual shape closely and try another preview!';
          }
        };
        prevBtns[p.id] = b;
        rightCol.append(b);
      });

      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      solBtn.onclick = () => {
        r.pairs.forEach(p => {
          solved.add(p.id);
          codeBtns[p.id].classList.remove('active');
          codeBtns[p.id].classList.add('matched');
          prevBtns[p.id].classList.add('matched');
        });
        status.className = 'vis-status on';
        status.textContent = '✓ All 4 pairs matched cleanly!';
      };
      const nextBtn = el('button', 'btn', idx < MATCH_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < MATCH_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      cols.append(leftCol, rightCol);
      card.append(header, cols, status, el('div', 'act-btn-row', [solBtn, nextBtn]));
    }

    drawRound();
    return card;
  }

  window.ExtraActivities = {
    SEL_COUNT: SEL_LEVELS.length,
    BOT_COUNT: BOT_LEVELS.length,
    BS_COUNT: BS_LEVELS.length,
    renderSelectorGame,
    renderBotMaze,
    renderBootstrapBuilder,
    renderFixPageGame,
    renderDeclarationDeckGame,
    renderShapeBattleGame,
    renderSpecificityShowdownGame,
    renderEyeballGame,
    renderMatchGame,
  };
})();
