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
      check: (cs, raw, elNode) => cs.boxSizing === 'border-box' && /box-sizing\s*:\s*border-box/i.test(raw.replace(/\/\*[\s\S]*?\*\//g, '')) && Math.round(elNode.getBoundingClientRect().width) <= 222,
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
        const baseFixCss = lv.id === 'fix2' ? '.fix-scope2 .promo { box-sizing: content-box; }\n' : '';
        liveStyle.textContent = baseFixCss + ta.value.replace(/(^|\n)\s*(\.[a-zA-Z0-9_-]+)/g, `$1${scope}$2`);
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

  // ==================== 5. CSS STYLE BUILDER (WRITE CSS DECLARATIONS — 5 LEVELS) ====================
  const DECK_LEVELS = [
    {
      id: 'dk1',
      title: 'Level 1: Emerald Circle Pill (border-radius)',
      prompt: 'Write CSS declarations inside `.box { ... }` to turn the square into a centered green circle (`#04AA6D`).',
      hint: 'Write: background: #04AA6D; border-radius: 50%; color: #ffffff; display: grid; place-items: center;',
      propsRef: ['background', 'border-radius', 'color', 'display', 'place-items'],
      innerText: '★',
      prefill: 'background: #cbd5e1;\n/* Make it a #04AA6D circle with centered white star */',
      solution: 'background: #04AA6D;\nborder-radius: 50%;\ncolor: #ffffff;\ndisplay: grid;\nplace-items: center;',
      targetStyle: 'background: #04AA6D; border-radius: 50%; color: #ffffff; display: grid; place-items: center;',
      check: (cs, raw) => {
        const clean = raw.replace(/\/\*[\s\S]*?\*\//g, '');
        const isCircle = cs.borderTopLeftRadius === '50%' || parseFloat(cs.borderTopLeftRadius) >= 55;
        const isGreen = /#04aa6d|rgb\(\s*4\s*,\s*170\s*,\s*109\s*\)/i.test(clean) || cs.backgroundColor === 'rgb(4, 170, 109)';
        const isCentered = (cs.display === 'grid' && /place-items\s*:\s*center/i.test(clean)) || (cs.display === 'flex' && cs.justifyContent === 'center' && cs.alignItems === 'center');
        return isCircle && isGreen && isCentered;
      },
    },
    {
      id: 'dk2',
      title: 'Level 2: Gradient Pill Badge (Linear Gradient)',
      prompt: 'Write CSS to style `.box` with `linear-gradient(135deg, #2563eb, #7c3aed)`, `border-radius: 18px`, white text, and `padding: 14px`.',
      hint: 'background: linear-gradient(135deg, #2563eb, #7c3aed); border-radius: 18px; color: #ffffff; box-sizing: border-box; padding: 14px;',
      propsRef: ['background', 'border-radius', 'color', 'box-sizing', 'padding'],
      innerText: 'CSS3',
      prefill: 'background: #2563eb;\n/* Add linear-gradient, border-radius: 18px, white color, and padding */',
      solution: 'background: linear-gradient(135deg, #2563eb, #7c3aed);\nborder-radius: 18px;\ncolor: #ffffff;\nbox-sizing: border-box;\npadding: 14px;',
      targetStyle: 'background: linear-gradient(135deg, #2563eb, #7c3aed); border-radius: 18px; color: #ffffff; box-sizing: border-box; padding: 14px;',
      check: (cs) => cs.backgroundImage.includes('gradient') && parseFloat(cs.borderTopLeftRadius) >= 14 && parseFloat(cs.paddingTop) >= 10 && cs.color === 'rgb(255, 255, 255)',
    },
    {
      id: 'dk3',
      title: 'Level 3: Flexbox Dead-Center Box',
      prompt: 'Write Flexbox CSS to center the child badge horizontally & vertically inside `.box` with `#1e293b` background and `#38bdf8` text.',
      hint: 'display: flex; justify-content: center; align-items: center; background: #1e293b; color: #38bdf8; border-radius: 14px;',
      propsRef: ['display', 'justify-content', 'align-items', 'background', 'color', 'border-radius'],
      innerHtml: '<span style="padding:6px 10px;border:2px solid currentColor;border-radius:8px;">CENTER</span>',
      prefill: 'background: #1e293b;\ncolor: #38bdf8;\n/* Center the badge using Flexbox + border-radius: 14px */',
      solution: 'display: flex;\njustify-content: center;\nalign-items: center;\nbackground: #1e293b;\ncolor: #38bdf8;\nborder-radius: 14px;',
      targetStyle: 'display: flex; justify-content: center; align-items: center; background: #1e293b; color: #38bdf8; border-radius: 14px;',
      check: (cs) => cs.display === 'flex' && cs.justifyContent === 'center' && cs.alignItems === 'center' && parseFloat(cs.borderTopLeftRadius) >= 10,
    },
    {
      id: 'dk4',
      title: 'Level 4: Rotated Transform Diamond',
      prompt: 'Write CSS to rotate `.box` 45 degrees (`rotate(45deg)`), scale to `0.78`, color it `#f59e0b`, and round corners to `14px`.',
      hint: 'transform: rotate(45deg) scale(0.78); background: #f59e0b; border-radius: 14px; box-shadow: 0 10px 20px rgba(245, 158, 11, 0.35);',
      propsRef: ['transform', 'background', 'border-radius', 'box-shadow'],
      innerText: '',
      prefill: 'background: #f59e0b;\n/* Add transform: rotate(45deg) scale(0.78); and border-radius: 14px; */',
      solution: 'transform: rotate(45deg) scale(0.78);\nbackground: #f59e0b;\nborder-radius: 14px;\nbox-shadow: 0 10px 20px rgba(245, 158, 11, 0.35);',
      targetStyle: 'transform: rotate(45deg) scale(0.78); background: #f59e0b; border-radius: 14px; box-shadow: 0 10px 20px rgba(245, 158, 11, 0.35);',
      check: (cs, raw) => cs.transform !== 'none' && /rotate\s*\(\s*45deg/i.test(raw) && parseFloat(cs.borderTopLeftRadius) >= 10,
    },
    {
      id: 'dk5',
      title: 'Level 5: Box Model Dashed Card',
      prompt: 'Write CSS for `box-sizing: border-box`, a `4px dashed #0f766e` border, `16px` radius, and `#ccfbf1` background.',
      hint: 'box-sizing: border-box; border: 4px dashed #0f766e; border-radius: 16px; background: #ccfbf1; color: #0f766e;',
      propsRef: ['box-sizing', 'border', 'border-radius', 'background', 'color'],
      innerText: 'BOX',
      prefill: 'background: #ccfbf1;\ncolor: #0f766e;\n/* Add box-sizing, 4px dashed #0f766e border, and border-radius: 16px */',
      solution: 'box-sizing: border-box;\nborder: 4px dashed #0f766e;\nborder-radius: 16px;\nbackground: #ccfbf1;\ncolor: #0f766e;',
      targetStyle: 'box-sizing: border-box; border: 4px dashed #0f766e; border-radius: 16px; background: #ccfbf1; color: #0f766e;',
      check: (cs) => cs.boxSizing === 'border-box' && cs.borderTopStyle === 'dashed' && parseFloat(cs.borderTopWidth) >= 3 && parseFloat(cs.borderTopLeftRadius) >= 12,
    },
  ];

  function renderDeclarationDeckGame() {
    let lvlIdx = 0;
    const card = el('div', 'act-card');

    function drawLevel() {
      const lv = DECK_LEVELS[lvlIdx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'CSS STYLE BUILDER · WRITE DECLARATIONS (U9–10)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', DECK_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === lvlIdx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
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
      targetBox.setAttribute('style', lv.targetStyle);
      targetHost.append(targetBox);
      userHost.append(userBox);

      compareRow.append(
        el('div', '', [el('div', 'picker-label', 'Target Shape'), targetHost]),
        el('div', '', [el('div', 'picker-label', 'Your Box Live'), userHost])
      );

      const propsBar = el('div', 'deck-cards-grid', lv.propsRef.map(p => el('span', 'gh-badge mono', p)));
      const preBefore = el('pre', 'gg-code-ro', '.box {');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 5;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'CSS Style Builder code input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Type CSS declarations inside .box { ... } to match the Target Shape.');
      status.setAttribute('role', 'status');

      function evaluate() {
        const cleanCss = ta.value.replace(/\/\*[\s\S]*?\*\//g, '');
        userBox.setAttribute('style', cleanCss);
        requestAnimationFrame(() => {
          const ok = lv.check(getComputedStyle(userBox), ta.value);
          if (ok) {
            status.className = 'vis-status on';
            status.textContent = '✓ Great CSS! Your .box matches the Target Shape!';
          } else {
            status.className = 'vis-status';
            status.textContent = 'Keep writing CSS rules inside .box { ... } until it matches the Target.';
          }
        });
      }

      ta.addEventListener('input', evaluate);

      const clearBtn = el('button', 'btn ghost', 'Reset');
      clearBtn.type = 'button';
      clearBtn.onclick = () => { ta.value = lv.prefill; evaluate(); };
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };
      const nextBtn = el('button', 'btn', lvlIdx < DECK_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { lvlIdx = lvlIdx < DECK_LEVELS.length - 1 ? lvlIdx + 1 : 0; drawLevel(); };

      card.append(
        header,
        el('div', 'act-split', [
          el('div', 'gg-editor', [
            el('div', 'picker-label', 'Useful CSS Properties'),
            propsBar,
            preBefore, ta, preAfter,
            status,
            el('div', 'act-btn-row', [clearBtn, hintBtn, solBtn, nextBtn]),
          ]),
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

  // ==================== 7. SPECIFICITY OVERRIDE ARENA (WRITE STRONGER SELECTORS — 5 ROUNDS) ====================
  const SPEC_ROUNDS = [
    {
      id: 'sp1',
      title: 'Round 1: Beat a Single Class Selector',
      prompt: 'The rival rule `.lead` colors `<p>` red. Write a CSS selector (NO `!important`) with higher specificity to turn `<p class="lead">` green (`#04AA6D`).',
      hint: 'Combine parent and child: .card .lead or #hero p',
      html: '<div id="hero" class="card"><p class="lead" data-probe="1">Hello CSS Specificity!</p></div>',
      rivalSelector: '.lead',
      rivalCss: '.lead { color: #dc2626; }',
      solution: '.card .lead',
      why: 'Adding a parent class (`.card .lead` = 0,2,0) or ID (`#hero p` = 1,0,1) beats `.lead` (0,1,0).',
    },
    {
      id: 'sp2',
      title: 'Round 2: Beat Two Stacked Classes',
      prompt: 'The rival rule `.btn.primary` (0,2,0) makes the button red. Write a selector that beats it without `!important`.',
      hint: 'Use the ID selector: #saveBtn (1,0,0) beats any number of classes!',
      html: '<div class="bar"><button id="saveBtn" class="btn primary" data-probe="1">Save Changes</button></div>',
      rivalSelector: '.btn.primary',
      rivalCss: '.btn.primary { color: #dc2626; }',
      solution: '#saveBtn',
      why: 'An ID selector `#saveBtn` (1,0,0) ALWAYS outranks stacked classes like `.btn.primary` (0,2,0).',
    },
    {
      id: 'sp3',
      title: 'Round 3: Beat an ID + Tag Selector',
      prompt: 'The rival rule `#main span` (1,0,1) colors the alert red. Write a selector with HIGHER specificity to override it!',
      hint: 'Combine the ID with a class: #main .note (1,1,0) beats #main span (1,0,1).',
      html: '<div id="main" class="box"><span class="note" data-probe="1">System Alert!</span></div>',
      rivalSelector: '#main span',
      rivalCss: '#main span { color: #dc2626; }',
      solution: '#main .note',
      why: '`#main .note` scores (1,1,0), beating `#main span` which scores (1,0,1).',
    },
    {
      id: 'sp4',
      title: 'Round 4: Beat Class + Tag Combo',
      prompt: 'The rival rule `ul li.active` (0,1,2) colors the active item red. Override it with a higher-specificity selector!',
      hint: 'Use two classes: .menu .active (0,2,0) or .menu .item.active (0,3,0).',
      html: '<ul class="menu"><li class="item active" data-probe="1">Home Link</li></ul>',
      rivalSelector: 'ul li.active',
      rivalCss: 'ul li.active { color: #dc2626; }',
      solution: '.menu .item.active',
      why: 'Two or more classes (0,2,0+) always beat one class plus any number of element tags (0,1,2).',
    },
    {
      id: 'sp5',
      title: 'Round 5: Beat Tag + Pseudo-class',
      prompt: 'The rival rule `article p:first-child` (0,1,2) colors the text red. Override it using class or ID specificity!',
      hint: 'Use #post .intro or .post .intro (0,2,0+).',
      html: '<article id="post" class="post"><p class="intro" data-probe="1">Featured Article Lead</p></article>',
      rivalSelector: 'article p:first-child',
      rivalCss: 'article p:first-child { color: #dc2626; }',
      solution: '#post .intro',
      why: '`#post .intro` (1,1,0) easily outranks `article p:first-child` (0,1,2).',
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
          el('span', 'eyebrow', 'SPECIFICITY OVERRIDE ARENA · WRITE CSS SELECTORS (U9–10)'),
          el('h2', '', r.title),
          el('p', 'sub small', r.prompt),
        ]),
        el('div', 'act-lvl-pills', SPEC_ROUNDS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; drawRound(); };
          return b;
        })),
      ]);

      const scopeCls = `sp-scope-${r.id}`;
      const editorCard = el('div', 'gg-editor');
      const rivalBox = el('pre', 'gg-code-ro', `/* Locked Rival Rule (comes AFTER yours in CSS!) */\n${r.rivalCss}`);
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'gg-input mono';
      inp.placeholder = 'Write a stronger selector… e.g. #hero .lead';
      inp.setAttribute('aria-label', 'Specificity override CSS selector');
      const rulePreview = el('pre', 'gg-code-ro', '/* Your rule: */\n<your-selector> {\n  color: #04AA6D;\n}');

      const status = el('div', 'vis-status', 'Write a selector strong enough to override the Rival Rule (even though Rival Rule is placed AFTER yours!).');
      status.setAttribute('role', 'status');

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < SPEC_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < SPEC_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      editorCard.append(
        el('div', 'picker-label', 'Your Winning Selector'),
        inp,
        rulePreview,
        rivalBox,
        status,
        el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn])
      );

      const preview = el('div', 'vis-stage');
      const styleTag = document.createElement('style');
      const liveHost = el('div', scopeCls);
      liveHost.style.padding = '12px';
      liveHost.style.fontWeight = '700';
      liveHost.style.fontSize = '1.05rem';
      liveHost.innerHTML = r.html;
      const htmlCode = el('pre', 'gg-code-ro', r.html.replace(' data-probe="1"', ''));
      preview.append(el('div', 'picker-label', 'HTML DOM'), htmlCode, el('div', 'picker-label', 'Live Color Result (Must Turn Green #04AA6D)'), styleTag, liveHost);

      function evaluate() {
        const q = inp.value.trim();
        rulePreview.textContent = `/* Your rule: */\n${q || '<your-selector>'} {\n  color: #04AA6D;\n}`;
        if (!q) {
          styleTag.textContent = `.${scopeCls} ${r.rivalSelector} { color: #dc2626; }`;
          status.className = 'vis-status';
          status.textContent = 'Type a CSS selector above to override the red Rival Rule.';
          return;
        }
        if (/!important|[{};]/i.test(q)) {
          status.className = 'vis-status bad';
          status.textContent = 'Write ONLY a clean CSS selector — no !important or braces { } allowed!';
          return;
        }
        try {
          liveHost.querySelectorAll(q);
        } catch {
          status.className = 'vis-status bad';
          status.textContent = 'Invalid CSS selector syntax — keep typing.';
          return;
        }
        // Put user rule BEFORE rival rule so equal specificity loses to cascade!
        styleTag.textContent = `.${scopeCls} ${q} { color: #04AA6D; }\n.${scopeCls} ${r.rivalSelector} { color: #dc2626; }`;
        requestAnimationFrame(() => {
          const probe = liveHost.querySelector('[data-probe="1"]');
          const col = probe ? getComputedStyle(probe).color : '';
          if (col === 'rgb(4, 170, 109)') {
            status.className = 'vis-status on';
            status.textContent = `✓ Your selector won! ${r.why}`;
          } else {
            const matched = Array.from(liveHost.querySelectorAll(q)).includes(probe);
            status.className = 'vis-status warn';
            status.textContent = matched
              ? 'Your selector matched the element, but its specificity is NOT higher than the Rival Rule!'
              : 'Your selector did not match the target element — check the HTML tags, classes, and IDs.';
          }
        });
      }

      inp.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${r.hint}`; };
      solBtn.onclick = () => { inp.value = r.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, preview]));
      evaluate();
    }

    drawRound();
    return card;
  }

  // ==================== 8. CSS VALUE CODER (WRITE EXACT CSS VALUES — 5 ROUNDS) ====================
  const EYEBALL_ROUNDS = [
    {
      id: 'eye1',
      title: 'Round 1: Match the Card Width with CSS',
      prompt: 'Look at the dashed Target Card above. Write the `width` CSS rule inside `.card { ... }` so your blue card matches its width!',
      hint: 'Try width: 140px; (within ±12px of 140px passes!).',
      prop: 'width', unit: 'px', targetVal: 140, tolerance: 12,
      prefill: 'width: 80px;',
      solution: 'width: 140px;',
      renderTarget: () => '<div style="width:140px;height:44px;background:rgba(37,99,235,.22);border:2px dashed #1d4ed8;color:#1e3a8a;border-radius:8px;display:grid;place-items:center;font-weight:700;">Target Card</div>',
      renderUser: (css) => `<div class="eye-probe" style="height:44px;background:#2563eb;color:#fff;border-radius:8px;display:grid;place-items:center;font-weight:700;${css}">Your Card</div>`,
      measure: (probe) => Math.round(probe.getBoundingClientRect().width),
    },
    {
      id: 'eye2',
      title: 'Round 2: Match the Rotation Angle with CSS',
      prompt: 'Write `transform: rotate(...deg);` inside `.badge { ... }` to tilt your amber badge to match the Target Ghost.',
      hint: 'Try transform: rotate(35deg); (within ±6deg passes!).',
      prop: 'transform', unit: 'deg', targetVal: 35, tolerance: 6,
      prefill: 'transform: rotate(0deg);',
      solution: 'transform: rotate(35deg);',
      renderTarget: () => '<div style="width:92px;height:52px;margin:18px auto;background:rgba(217,119,6,.2);border:2px dashed #b45309;color:#78350f;border-radius:10px;display:grid;place-items:center;font-weight:700;transform:rotate(35deg);">Target</div>',
      renderUser: (css) => `<div class="eye-probe" style="width:92px;height:52px;margin:18px auto;background:#f59e0b;color:#0f172a;border-radius:10px;display:grid;place-items:center;font-weight:700;${css}">Yours</div>`,
      measure: (probe, raw) => {
        const m = raw.match(/rotate\(\s*(-?\d+(?:\.\d+)?)deg\s*\)/i);
        return m ? Math.round(parseFloat(m[1])) : NaN;
      },
    },
    {
      id: 'eye3',
      title: 'Round 3: Match Corner border-radius with CSS',
      prompt: 'Write `border-radius: ...px;` inside `.box { ... }` so your green box matches the Target rounded corners.',
      hint: 'Try border-radius: 24px; (within ±6px passes!).',
      prop: 'border-radius', unit: 'px', targetVal: 24, tolerance: 6,
      prefill: 'border-radius: 0px;',
      solution: 'border-radius: 24px;',
      renderTarget: () => '<div style="width:120px;height:120px;margin:0 auto;background:rgba(4,170,109,.18);border:2px dashed #047857;color:#065f46;border-radius:24px;display:grid;place-items:center;font-weight:700;">Target</div>',
      renderUser: (css) => `<div class="eye-probe" style="width:120px;height:120px;margin:0 auto;background:#04AA6D;color:#fff;display:grid;place-items:center;font-weight:700;${css}">Yours</div>`,
      measure: (probe) => Math.round(parseFloat(getComputedStyle(probe).borderTopLeftRadius)),
    },
    {
      id: 'eye4',
      title: 'Round 4: Match Flexbox gap with CSS',
      prompt: 'Write `gap: ...px;` inside `.row { display: flex; ... }` to space the 3 pills like the Target Ghost.',
      hint: 'Try gap: 22px; (within ±4px passes!).',
      prop: 'gap', unit: 'px', targetVal: 22, tolerance: 4,
      prefill: 'gap: 4px;',
      solution: 'gap: 22px;',
      renderTarget: () => `<div style="display:flex;justify-content:center;gap:22px;padding:10px;border-radius:8px;border:1.5px dashed #7c3aed;">${[1, 2, 3].map(n => `<span style="padding:8px 14px;border-radius:8px;background:rgba(124,58,237,.2);color:#4c1d95;font-weight:700;">${n}</span>`).join('')}</div>`,
      renderUser: (css) => `<div class="eye-probe" style="display:flex;justify-content:center;padding:10px;border-radius:8px;${css}">${[1, 2, 3].map(n => `<span style="padding:8px 14px;border-radius:8px;background:#7c3aed;color:#fff;font-weight:700;">${n}</span>`).join('')}</div>`,
      measure: (probe) => Math.round(parseFloat(getComputedStyle(probe).columnGap || getComputedStyle(probe).gap || '0')),
    },
    {
      id: 'eye5',
      title: 'Round 5: Match Heading font-size with CSS',
      prompt: 'Write `font-size: ...px;` inside `.heading { ... }` so your text matches the Target heading size.',
      hint: 'Try font-size: 28px; (within ±4px passes!).',
      prop: 'font-size', unit: 'px', targetVal: 28, tolerance: 4,
      prefill: 'font-size: 14px;',
      solution: 'font-size: 28px;',
      renderTarget: () => '<div style="font-size:28px;font-weight:800;text-align:center;color:rgba(15,23,42,.35);">Target Heading</div>',
      renderUser: (css) => `<div class="eye-probe" style="font-weight:800;text-align:center;color:#0f172a;${css}">Your Heading</div>`,
      measure: (probe) => Math.round(parseFloat(getComputedStyle(probe).fontSize)),
    },
  ];

  function renderEyeballGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function drawRound() {
      const r = EYEBALL_ROUNDS[idx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'CSS VALUE CODER · WRITE CSS TO MATCH TARGET (U9–10)'),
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

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', '.card {');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 3;
      ta.spellcheck = false;
      ta.value = r.prefill;
      ta.setAttribute('aria-label', `Write CSS for ${r.prop}`);
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', `Write CSS using "${r.prop}" until your card below matches the Target Ghost.`);
      status.setAttribute('role', 'status');

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < EYEBALL_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < EYEBALL_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      editorCard.append(el('div', 'picker-label', 'Write CSS Rule'), preBefore, ta, preAfter, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const stage = el('div', 'vis-stage');
      const targetSlot = el('div', 'eye-ruler');
      targetSlot.innerHTML = r.renderTarget();
      const userSlot = el('div', 'eye-ruler');
      userSlot.style.marginTop = '10px';
      stage.append(el('div', 'picker-label', 'Target Ghost'), targetSlot, el('div', 'picker-label', 'Your Live Preview (from your CSS)'), userSlot);

      function evaluate() {
        const cleanCss = ta.value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/[<>]/g, '');
        userSlot.innerHTML = r.renderUser(cleanCss);
        requestAnimationFrame(() => {
          const probe = userSlot.querySelector('.eye-probe');
          if (!probe) return;
          const val = r.measure(probe, cleanCss);
          if (Number.isNaN(val)) {
            status.className = 'vis-status bad';
            status.textContent = `Check your CSS syntax — write a valid "${r.prop}" value (e.g. ${r.prefill}).`;
            return;
          }
          const diff = Math.abs(val - r.targetVal);
          if (diff <= r.tolerance) {
            status.className = 'vis-status on';
            status.textContent = `✓ Matched! Your CSS produced ${val}${r.unit} (Target: ${r.targetVal}${r.unit}, within ±${r.tolerance}${r.unit}).`;
          } else {
            status.className = 'vis-status';
            status.textContent = `Current value: ${val}${r.unit} — keep adjusting your CSS until it matches the Target Ghost above!`;
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${r.hint}`; };
      solBtn.onclick = () => { ta.value = r.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, stage]));
      evaluate();
    }

    drawRound();
    return card;
  }

  // ==================== 9. CODE-TO-UI RECREATOR (WRITE CSS / BOOTSTRAP TO MATCH — 4 ROUNDS) ====================
  const MATCH_ROUNDS = [
    {
      id: 'rm1',
      title: 'Round 1: Recreate the Pill Badge (CSS)',
      prompt: 'Write CSS inside `.target` to turn the plain box into a glowing gradient pill (`linear-gradient(90deg, #2563eb, #04AA6D)`, `border-radius: 999px`, `padding: 8px 20px`, white text).',
      hint: 'background: linear-gradient(90deg, #2563eb, #04AA6D); color: #fff; padding: 8px 20px; border-radius: 999px; font-weight: 700;',
      mode: 'css',
      targetHtml: '<span style="display:inline-block;background:linear-gradient(90deg,#2563eb,#04AA6D);color:#fff;padding:8px 20px;border-radius:999px;font-weight:700;">LIVE BADGE</span>',
      userHtml: '<span class="target" style="display:inline-block;">LIVE BADGE</span>',
      prefill: 'background: #cbd5e1;\ncolor: #0f172a;\npadding: 4px 8px;',
      solution: 'background: linear-gradient(90deg, #2563eb, #04AA6D);\ncolor: #ffffff;\npadding: 8px 20px;\nborder-radius: 999px;\nfont-weight: 700;',
      check: (cs) => cs.backgroundImage.includes('gradient') && parseFloat(cs.borderTopLeftRadius) >= 20 && parseFloat(cs.paddingLeft) >= 16,
    },
    {
      id: 'rm2',
      title: 'Round 2: Recreate a 3-Column CSS Grid Strip',
      prompt: 'Write CSS inside `.target` to arrange the 3 cards into 3 equal columns (`repeat(3, 1fr)`) with `gap: 8px`.',
      hint: 'display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;',
      mode: 'css',
      targetHtml: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;"><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">1</span><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">2</span><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">3</span></div>',
      userHtml: '<div class="target" style="width:100%;"><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">1</span><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">2</span><span style="background:#16a34a;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">3</span></div>',
      prefill: 'display: block;\n/* Make it a 3-column CSS Grid with gap: 8px */',
      solution: 'display: grid;\ngrid-template-columns: repeat(3, 1fr);\ngap: 8px;',
      check: (cs) => cs.display === 'grid' && cs.gridTemplateColumns.split(' ').length === 3 && parseFloat(cs.columnGap || cs.gap) >= 6,
    },
    {
      id: 'rm3',
      title: 'Round 3: Recreate a Flex Space-Between Bar',
      prompt: 'Write CSS inside `.target` so the two blue squares sit on opposite left and right edges using Flexbox.',
      hint: 'display: flex; justify-content: space-between; align-items: center;',
      mode: 'css',
      targetHtml: '<div style="display:flex;justify-content:space-between;align-items:center;width:100%;background:#f1f5f9;padding:10px;border-radius:8px;"><span style="background:#2563eb;width:28px;height:28px;border-radius:6px;"></span><span style="background:#2563eb;width:28px;height:28px;border-radius:6px;"></span></div>',
      userHtml: '<div class="target" style="width:100%;background:#f1f5f9;padding:10px;border-radius:8px;"><span style="background:#2563eb;width:28px;height:28px;border-radius:6px;display:inline-block;"></span><span style="background:#2563eb;width:28px;height:28px;border-radius:6px;display:inline-block;"></span></div>',
      prefill: 'display: flex;\njustify-content: flex-start;',
      solution: 'display: flex;\njustify-content: space-between;\nalign-items: center;',
      check: (cs) => cs.display === 'flex' && cs.justifyContent === 'space-between',
    },
    {
      id: 'rm4',
      title: 'Round 4: Recreate a Rotated Dashed Card',
      prompt: 'Write CSS inside `.target` for a `3px dashed #dc2626` border, `border-radius: 12px`, and `transform: rotate(-6deg);`.',
      hint: 'border: 3px dashed #dc2626; border-radius: 12px; transform: rotate(-6deg); padding: 12px 18px;',
      mode: 'css',
      targetHtml: '<div style="border:3px dashed #dc2626;border-radius:12px;transform:rotate(-6deg);padding:12px 18px;font-weight:700;color:#dc2626;">URGENT</div>',
      userHtml: '<div class="target" style="padding:12px 18px;font-weight:700;color:#dc2626;">URGENT</div>',
      prefill: 'border: 1px solid #94a3b8;\n/* Add 3px dashed #dc2626, border-radius: 12px, rotate(-6deg) */',
      solution: 'border: 3px dashed #dc2626;\nborder-radius: 12px;\ntransform: rotate(-6deg);',
      check: (cs, raw) => cs.borderTopStyle === 'dashed' && parseFloat(cs.borderTopWidth) >= 2.5 && parseFloat(cs.borderTopLeftRadius) >= 8 && /rotate\s*\(\s*-?\d+deg/i.test(raw),
    },
  ];

  function renderMatchGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function drawRound() {
      const r = MATCH_ROUNDS[idx];
      card.replaceChildren();

      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'CODE-TO-UI STUDIO · WRITE CSS TO RECREATE UI (U9–12)'),
          el('h2', '', r.title),
          el('p', 'sub small', r.prompt),
        ]),
        el('div', 'act-lvl-pills', MATCH_ROUNDS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; drawRound(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', '.target {');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 4;
      ta.spellcheck = false;
      ta.value = r.prefill;
      ta.setAttribute('aria-label', 'Code-to-UI CSS input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Write CSS rules inside .target { ... } to recreate the Target UI.');
      status.setAttribute('role', 'status');

      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < MATCH_ROUNDS.length - 1 ? 'Next Round →' : '↺ Round 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < MATCH_ROUNDS.length - 1 ? idx + 1 : 0; drawRound(); };

      editorCard.append(preBefore, ta, preAfter, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const stage = el('div', 'vis-stage');
      const targetBox = el('div', 'eye-ruler');
      targetBox.style.display = 'grid';
      targetBox.style.placeItems = 'center';
      targetBox.style.minHeight = '80px';
      targetBox.innerHTML = r.targetHtml;

      const userBox = el('div', 'eye-ruler');
      userBox.style.display = 'grid';
      userBox.style.placeItems = 'center';
      userBox.style.minHeight = '80px';
      userBox.style.marginTop = '10px';
      userBox.innerHTML = r.userHtml;

      stage.append(el('div', 'picker-label', 'Target UI Render'), targetBox, el('div', 'picker-label', 'Your Live Render'), userBox);

      function evaluate() {
        const cleanCss = ta.value.replace(/\/\*[\s\S]*?\*\//g, '').replace(/[<>]/g, '');
        const probe = userBox.querySelector('.target');
        if (!probe) return;
        const base = r.id === 'rm1' ? 'display:inline-block;'
          : r.id === 'rm2' ? 'width:100%;'
            : r.id === 'rm3' ? 'width:100%;background:#f1f5f9;padding:10px;border-radius:8px;'
              : 'padding:12px 18px;font-weight:700;color:#dc2626;';
        probe.setAttribute('style', `${base} ${cleanCss}`);
        requestAnimationFrame(() => {
          const ok = r.check(getComputedStyle(probe), cleanCss);
          if (ok) {
            status.className = 'vis-status on';
            status.textContent = '✓ UI Recreated! Your CSS matches the Target Render cleanly.';
          } else {
            status.className = 'vis-status';
            status.textContent = 'Keep editing your CSS inside .target { ... } until it matches the Target Render.';
          }
        });
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${r.hint}`; };
      solBtn.onclick = () => { ta.value = r.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, stage]));
      evaluate();
    }

    drawRound();
    return card;
  }

  // ==================== 10. HTML TAG CRAFT (UNIT 9 L1–L2 — 4 LEVELS) ====================
  const HTML_CRAFT_LEVELS = [
    {
      id: 'ht1',
      title: 'Level 1: Heading & Unordered List',
      prompt: 'Write an `<h2>` heading followed by a `<ul>` containing at least 3 `<li>` items (e.g. HTML, CSS, JS).',
      hint: '<h2>Web Skills</h2><ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>',
      prefill: '<h2>Web Skills</h2>\n<!-- Add a <ul> with 3 <li> items -->',
      solution: '<h2>Web Skills</h2>\n<ul>\n  <li>HTML5</li>\n  <li>CSS3</li>\n  <li>JavaScript</li>\n</ul>',
      check: (host) => !!host.querySelector('h2') && host.querySelectorAll('ul > li').length >= 3,
    },
    {
      id: 'ht2',
      title: 'Level 2: Interactive Signup Form',
      prompt: 'Build a `<form>` containing an `<input type="email" required>` and a `<button type="submit">` inside it.',
      hint: '<form><input type="email" required placeholder="Email"><button type="submit">Join</button></form>',
      prefill: '<form>\n  <!-- Add email input (required) and submit button -->\n</form>',
      solution: '<form>\n  <input type="email" required placeholder="student@school.edu">\n  <button type="submit">Subscribe</button>\n</form>',
      check: (host) => {
        const inp = host.querySelector('form input[type="email"]');
        const btn = host.querySelector('form button[type="submit"], form input[type="submit"]');
        return !!(inp && inp.hasAttribute('required') && btn);
      },
    },
    {
      id: 'ht3',
      title: 'Level 3: HTML Table with Merged Header (colspan)',
      prompt: 'Create a `<table>` with a `<th>` cell using `colspan="2"` and at least 2 `<td>` data cells in a second `<tr>`.',
      hint: '<table><tr><th colspan="2">Grades</th></tr><tr><td>Ali</td><td>95</td></tr></table>',
      prefill: '<table>\n  <tr><th colspan="2">Student Scores</th></tr>\n  <!-- Add a <tr> with two <td> cells -->\n</table>',
      solution: '<table>\n  <tr><th colspan="2">Student Scores</th></tr>\n  <tr><td>Sara</td><td>98</td></tr>\n</table>',
      check: (host) => {
        const th = host.querySelector('table th[colspan="2"]');
        const tds = host.querySelectorAll('table tr td');
        return !!(th && tds.length >= 2);
      },
    },
    {
      id: 'ht4',
      title: 'Level 4: Link + Formatting + Image Alt',
      prompt: 'Write an `<a href="https://example.com" target="_blank">` link with `<strong>` text inside, plus an `<img>` tag with a non-empty `alt` attribute.',
      hint: '<a href="https://example.com" target="_blank"><strong>Visit Portal</strong></a><img src="img/logo.svg" alt="Portal Logo" width="40">',
      prefill: '<a href="https://example.com">Visit Portal</a>\n<!-- Make it target="_blank" with <strong> inside, and add an <img> with alt -->',
      solution: '<a href="https://example.com" target="_blank"><strong>Visit Portal</strong></a>\n<img src="img/logo.svg" alt="WE Logo" width="40">',
      check: (host) => {
        const a = host.querySelector('a[href][target="_blank"]');
        const img = host.querySelector('img[alt]');
        return !!(a && a.querySelector('strong') && img && img.getAttribute('alt').trim().length > 0);
      },
    },
  ];

  function renderHtmlCraftGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = HTML_CRAFT_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'HTML5 TAG CRAFT · WRITE SEMANTIC HTML (UNIT 9)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', HTML_CRAFT_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 6;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'HTML5 Tag Craft code input');

      const status = el('div', 'vis-status', 'Write clean HTML5 markup above — live preview updates as you type.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < HTML_CRAFT_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < HTML_CRAFT_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', 'Write HTML5 Code'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const liveHost = el('div', 'eye-ruler');
      liveHost.style.minHeight = '140px';
      const styleEl = document.createElement('style');
      styleEl.textContent = '.ht-prev table{border-collapse:collapse;width:100%}.ht-prev th,.ht-prev td{border:1px solid #94a3b8;padding:6px 10px}.ht-prev th{background:#eff6ff}.ht-prev input{padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px;margin-right:6px}.ht-prev button{padding:6px 12px;background:#04AA6D;color:#fff;border:0;border-radius:6px;font-weight:700}';
      previewStage.append(el('div', 'picker-label', 'Live HTML Output'), styleEl, liveHost);

      function evaluate() {
        const safeHtml = ta.value.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+\s*=/gi, ' data-blocked=');
        liveHost.innerHTML = `<div class="ht-prev">${safeHtml}</div>`;
        liveHost.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
        const ok = lv.check(liveHost);
        if (ok) {
          status.className = 'vis-status on';
          status.textContent = '✓ Valid HTML5! All required elements and attributes are present.';
        } else {
          status.className = 'vis-status';
          status.textContent = 'Keep writing HTML5 tags until all level requirements are met.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    draw();
    return card;
  }

  // ==================== 11. JS LOGIC LAB (UNIT 11 L1–L2 — 4 LEVELS) ====================
  const JS_LOGIC_LEVELS = [
    {
      id: 'jsl1',
      title: 'Level 1: Grade Checker (if / else if)',
      prompt: 'Complete `getGrade(score)` so it returns `"A"` for `>= 90`, `"B"` for `>= 75`, and `"C"` otherwise.',
      hint: 'if (score >= 90) return "A"; if (score >= 75) return "B"; return "C";',
      fnName: 'getGrade',
      prefill: 'function getGrade(score) {\n  // Return "A" (>=90), "B" (>=75), or "C"\n  return "C";\n}',
      solution: 'function getGrade(score) {\n  if (score >= 90) return "A";\n  if (score >= 75) return "B";\n  return "C";\n}',
      tests: [
        { label: 'getGrade(95) === "A"', run: fn => fn(95) === 'A' },
        { label: 'getGrade(80) === "B"', run: fn => fn(80) === 'B' },
        { label: 'getGrade(60) === "C"', run: fn => fn(60) === 'C' },
      ],
    },
    {
      id: 'jsl2',
      title: 'Level 2: Even or Odd (Ternary Operator ? :)',
      prompt: 'Complete `checkEven(n)` using the modulo `%` and ternary operator `? :` to return `"Even"` or `"Odd"`.',
      hint: 'return n % 2 === 0 ? "Even" : "Odd";',
      fnName: 'checkEven',
      prefill: 'function checkEven(n) {\n  // Use n % 2 === 0 ? "Even" : "Odd"\n  return "";\n}',
      solution: 'function checkEven(n) {\n  return n % 2 === 0 ? "Even" : "Odd";\n}',
      tests: [
        { label: 'checkEven(8) === "Even"', run: fn => fn(8) === 'Even' },
        { label: 'checkEven(7) === "Odd"', run: fn => fn(7) === 'Odd' },
        { label: 'checkEven(0) === "Even"', run: fn => fn(0) === 'Even' },
      ],
    },
    {
      id: 'jsl3',
      title: 'Level 3: Traffic Light (switch Statement)',
      prompt: 'Complete `signalAction(color)` using `switch` to return `"Go"` for `"green"`, `"Slow"` for `"yellow"`, `"Stop"` for `"red"`, and `"Unknown"` for `default`.',
      hint: 'switch (color) { case "green": return "Go"; case "yellow": return "Slow"; case "red": return "Stop"; default: return "Unknown"; }',
      fnName: 'signalAction',
      prefill: 'function signalAction(color) {\n  switch (color) {\n    case "green": return "Go";\n    // Add yellow, red, and default\n  }\n}',
      solution: 'function signalAction(color) {\n  switch (color) {\n    case "green": return "Go";\n    case "yellow": return "Slow";\n    case "red": return "Stop";\n    default: return "Unknown";\n  }\n}',
      tests: [
        { label: 'signalAction("green") === "Go"', run: fn => fn('green') === 'Go' },
        { label: 'signalAction("yellow") === "Slow"', run: fn => fn('yellow') === 'Slow' },
        { label: 'signalAction("red") === "Stop"', run: fn => fn('red') === 'Stop' },
        { label: 'signalAction("blue") === "Unknown"', run: fn => fn('blue') === 'Unknown' },
      ],
    },
    {
      id: 'jsl4',
      title: 'Level 4: Sum 1 to N (for Loop + Return)',
      prompt: 'Complete `sumTo(n)` using a `for` loop to return the sum `1 + 2 + ... + n`.',
      hint: 'let total = 0; for (let i = 1; i <= n; i++) total += i; return total;',
      fnName: 'sumTo',
      prefill: 'function sumTo(n) {\n  let total = 0;\n  // Loop from 1 to n and add to total\n  return total;\n}',
      solution: 'function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) total += i;\n  return total;\n}',
      tests: [
        { label: 'sumTo(1) === 1', run: fn => fn(1) === 1 },
        { label: 'sumTo(5) === 15', run: fn => fn(5) === 15 },
        { label: 'sumTo(10) === 55', run: fn => fn(10) === 55 },
      ],
    },
  ];

  function renderJsLogicGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = JS_LOGIC_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'JS LOGIC LAB · CONDITIONALS, LOOPS & FUNCTIONS (UNIT 11)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', JS_LOGIC_LEVELS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 7;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'JS Logic Lab code input');

      const status = el('div', 'vis-status', 'Write your JavaScript function and click Run Tests ❯.');
      status.setAttribute('role', 'status');
      const runBtn = el('button', 'btn', 'Run Tests ❯');
      runBtn.type = 'button';
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn ghost', idx < JS_LOGIC_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < JS_LOGIC_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', 'Write JavaScript Function'), ta, status, el('div', 'act-btn-row', [runBtn, hintBtn, solBtn, nextBtn]));

      const testStage = el('div', 'vis-stage');
      const testList = el('div', '');
      testStage.append(el('div', 'picker-label', 'Live Test Cases'), testList);

      function renderTests(results) {
        testList.replaceChildren(...lv.tests.map((t, i) => {
          const state = results ? (results[i] ? '✓ PASS' : '✗ FAIL') : '• Pending';
          const cls = results ? (results[i] ? 'vis-status on' : 'vis-status bad') : 'vis-status';
          const row = el('div', cls, `${state} — ${t.label}`);
          row.style.marginBottom = '8px';
          return row;
        }));
      }

      function execute() {
        try {
          const fn = new Function(`${ta.value}\nreturn typeof ${lv.fnName} === "function" ? ${lv.fnName} : null;`)();
          if (!fn) {
            status.className = 'vis-status bad';
            status.textContent = `Could not find function ${lv.fnName}(). Keep the function name intact!`;
            return;
          }
          const results = lv.tests.map(t => {
            try { return !!t.run(fn); } catch { return false; }
          });
          renderTests(results);
          const passed = results.filter(Boolean).length;
          if (passed === lv.tests.length) {
            status.className = 'vis-status on';
            status.textContent = `✓ All ${passed}/${lv.tests.length} JavaScript tests passed!`;
          } else {
            status.className = 'vis-status warn';
            status.textContent = `Passed ${passed}/${lv.tests.length} tests — check the failing case(s) on the right.`;
          }
        } catch (err) {
          status.className = 'vis-status bad';
          status.textContent = `JS Syntax Error: ${err.message}`;
        }
      }

      runBtn.onclick = execute;
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; execute(); };

      renderTests(null);
      card.append(header, el('div', 'act-split', [editorCard, testStage]));
    }

    draw();
    return card;
  }

  // ==================== 12. DOM HACKER STUDIO (UNIT 11 L3–L4 — 4 LEVELS) ====================
  const DOM_HACKER_LEVELS = [
    {
      id: 'dom1',
      title: 'Level 1: Update Text with querySelector & textContent',
      prompt: 'Select `#title` inside `stage` and change its `textContent` to `"Welcome to DOM!"`.',
      hint: 'stage.querySelector("#title").textContent = "Welcome to DOM!";',
      html: '<h3 id="title" style="margin:0;">Old Heading</h3><p class="sub small">Ready to hack the DOM...</p>',
      prefill: 'const h = stage.querySelector("#title");\n// Update h.textContent to "Welcome to DOM!"',
      solution: 'const h = stage.querySelector("#title");\nh.textContent = "Welcome to DOM!";',
      check: (stage) => stage.querySelector('#title')?.textContent.trim() === 'Welcome to DOM!',
    },
    {
      id: 'dom2',
      title: 'Level 2: Toggle CSS Class with classList.add()',
      prompt: 'Add the `"active"` class to `#card` using `classList.add("active")` so it lights up emerald green.',
      hint: 'stage.querySelector("#card").classList.add("active");',
      html: '<style>.dom-card{padding:14px;border-radius:10px;border:2px solid #cbd5e1;font-weight:700;transition:.2s}.dom-card.active{background:#ecfdf5;border-color:#04AA6D;color:#065f46}</style><div id="card" class="dom-card">Status Card (Inactive)</div>',
      prefill: 'const card = stage.querySelector("#card");\n// Add class "active" using classList',
      solution: 'const card = stage.querySelector("#card");\ncard.classList.add("active");\ncard.textContent = "Status Card (Active!)";',
      check: (stage) => stage.querySelector('#card')?.classList.contains('active'),
    },
    {
      id: 'dom3',
      title: 'Level 3: Loop & Style Multiple Elements (querySelectorAll)',
      prompt: 'Use `stage.querySelectorAll(".pill")` and `forEach` to set every pill\'s `style.background = "#2563eb"` and `style.color = "white"`.',
      hint: 'stage.querySelectorAll(".pill").forEach(p => { p.style.background = "#2563eb"; p.style.color = "white"; });',
      html: '<div style="display:flex;gap:8px;flex-wrap:wrap;"><span class="pill" style="padding:6px 12px;border-radius:999px;background:#e2e8f0;">HTML</span><span class="pill" style="padding:6px 12px;border-radius:999px;background:#e2e8f0;">CSS</span><span class="pill" style="padding:6px 12px;border-radius:999px;background:#e2e8f0;">JS</span></div>',
      prefill: 'const pills = stage.querySelectorAll(".pill");\n// Loop over pills and set background "#2563eb" and color "white"',
      solution: 'const pills = stage.querySelectorAll(".pill");\npills.forEach(p => {\n  p.style.background = "#2563eb";\n  p.style.color = "white";\n});',
      check: (stage) => {
        const pills = Array.from(stage.querySelectorAll('.pill'));
        return pills.length === 3 && pills.every(p => getComputedStyle(p).backgroundColor === 'rgb(37, 99, 235)');
      },
    },
    {
      id: 'dom4',
      title: 'Level 4: Wire a Click Event Listener',
      prompt: 'Attach a `"click"` event listener to `#incBtn` so clicking it increments `#count` from `0` to `1` (and beyond). We will auto-click it to verify!',
      hint: 'const btn = stage.querySelector("#incBtn"); const out = stage.querySelector("#count"); btn.addEventListener("click", () => { out.textContent = Number(out.textContent) + 1; });',
      html: '<div style="display:flex;align-items:center;gap:12px;"><button id="incBtn" class="btn small" type="button">+1 Click</button><span style="font-weight:800;font-size:1.1rem;">Count: <span id="count">0</span></span></div>',
      prefill: 'const btn = stage.querySelector("#incBtn");\nconst out = stage.querySelector("#count");\n// Add a click listener that increments out.textContent',
      solution: 'const btn = stage.querySelector("#incBtn");\nconst out = stage.querySelector("#count");\nbtn.addEventListener("click", () => {\n  out.textContent = Number(out.textContent) + 1;\n});',
      autoClick: '#incBtn',
      check: (stage) => Number(stage.querySelector('#count')?.textContent.trim()) >= 1,
    },
  ];

  function renderDomHackerGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = DOM_HACKER_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'DOM HACKER STUDIO · WRITE JAVASCRIPT DOM CODE (UNIT 11)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', DOM_HACKER_LEVELS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const apiNote = el('div', 'small mono sub', 'Use `stage.querySelector(...)` and `stage.querySelectorAll(...)`');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 6;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'DOM Hacker JS input');

      const status = el('div', 'vis-status', 'Write DOM JavaScript above and click Run DOM Script ❯.');
      status.setAttribute('role', 'status');
      const runBtn = el('button', 'btn', 'Run DOM Script ❯');
      runBtn.type = 'button';
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn ghost', idx < DOM_HACKER_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < DOM_HACKER_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(apiNote, ta, status, el('div', 'act-btn-row', [runBtn, hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const stageBox = el('div', 'eye-ruler');
      stageBox.style.minHeight = '100px';
      stageBox.innerHTML = lv.html;
      const htmlPre = el('pre', 'gg-code-ro', lv.html.replace(/<style>[\s\S]*?<\/style>/, '').trim());
      previewStage.append(el('div', 'picker-label', 'Live DOM Stage'), stageBox, el('div', 'picker-label', 'Stage HTML'), htmlPre);

      function execute() {
        stageBox.innerHTML = lv.html;
        try {
          const fn = new Function('stage', ta.value);
          fn(stageBox);
          if (lv.autoClick) {
            const btn = stageBox.querySelector(lv.autoClick);
            if (btn) btn.click();
          }
          if (lv.check(stageBox)) {
            status.className = 'vis-status on';
            status.textContent = '✓ DOM Updated Successfully! Level Passed.';
          } else {
            status.className = 'vis-status warn';
            status.textContent = 'Script ran without errors, but the DOM stage does not match the goal yet.';
          }
        } catch (err) {
          status.className = 'vis-status bad';
          status.textContent = `JS Error: ${err.message}`;
        }
      }

      runBtn.onclick = execute;
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; execute(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
    }

    draw();
    return card;
  }

  // ==================== 13. ES6 ARRAY PIPELINE (UNIT 11 L5 — 4 LEVELS) ====================
  const ES6_LEVELS = [
    {
      id: 'es1',
      title: 'Level 1: Filter Passing Scores (.filter)',
      prompt: 'Use `.filter()` on `scores` to return only scores `>= 60`.',
      hint: 'return scores.filter(s => s >= 60);',
      inputLabel: 'scores = [45, 82, 59, 91, 60]',
      inputVal: [45, 82, 59, 91, 60],
      argName: 'scores',
      prefill: 'return scores; // Replace with scores.filter(...)',
      solution: 'return scores.filter(s => s >= 60);',
      expected: [82, 91, 60],
    },
    {
      id: 'es2',
      title: 'Level 2: Double Prices (.map)',
      prompt: 'Use `.map()` on `nums` to return a new array where every number is doubled (`n * 2`).',
      hint: 'return nums.map(n => n * 2);',
      inputLabel: 'nums = [5, 10, 15]',
      inputVal: [5, 10, 15],
      argName: 'nums',
      prefill: 'return nums; // Replace with nums.map(...)',
      solution: 'return nums.map(n => n * 2);',
      expected: [10, 20, 30],
    },
    {
      id: 'es3',
      title: 'Level 3: Total Cart Sum (.reduce)',
      prompt: 'Use `.reduce()` on `prices` to compute the single numeric total sum.',
      hint: 'return prices.reduce((acc, p) => acc + p, 0);',
      inputLabel: 'prices = [20, 35, 45]',
      inputVal: [20, 35, 45],
      argName: 'prices',
      prefill: 'return 0; // Use prices.reduce((acc, p) => ..., 0)',
      solution: 'return prices.reduce((acc, p) => acc + p, 0);',
      expected: 100,
    },
    {
      id: 'es4',
      title: 'Level 4: Format User Tags (Template Literals + .map)',
      prompt: 'Use `.map()` and template literals (`` `@${name}` ``) to turn `["ali", "sara"]` into `["@ali", "@sara"]`.',
      hint: 'return names.map(name => `@${name}`);',
      inputLabel: 'names = ["ali", "sara"]',
      inputVal: ['ali', 'sara'],
      argName: 'names',
      prefill: 'return names; // Map each name to `@${name}`',
      solution: 'return names.map(name => `@${name}`);',
      expected: ['@ali', '@sara'],
    },
  ];

  function renderEs6PipelineGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = ES6_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'ES6 ARRAY PIPELINE · MAP, FILTER, REDUCE (UNIT 11 L5)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', ES6_LEVELS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', `const ${lv.inputLabel};\nfunction transform(${lv.argName}) {`);
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 3;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'ES6 Pipeline code input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Write your ES6 expression and click Run Pipeline ❯.');
      status.setAttribute('role', 'status');
      const runBtn = el('button', 'btn', 'Run Pipeline ❯');
      runBtn.type = 'button';
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn ghost', idx < ES6_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < ES6_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(preBefore, ta, preAfter, status, el('div', 'act-btn-row', [runBtn, hintBtn, solBtn, nextBtn]));

      const outStage = el('div', 'vis-stage');
      const expPre = el('pre', 'gg-code-ro', JSON.stringify(lv.expected));
      const gotPre = el('pre', 'gg-code-ro', 'Click Run Pipeline ❯ to see output');
      outStage.append(el('div', 'picker-label', 'Expected Output'), expPre, el('div', 'picker-label', 'Your Output'), gotPre);

      function execute() {
        try {
          const fn = new Function(lv.argName, ta.value);
          const out = fn(JSON.parse(JSON.stringify(lv.inputVal)));
          gotPre.textContent = JSON.stringify(out);
          if (JSON.stringify(out) === JSON.stringify(lv.expected)) {
            status.className = 'vis-status on';
            status.textContent = '✓ Pipeline Matched! Clean ES6 transformation.';
          } else {
            status.className = 'vis-status warn';
            status.textContent = 'Output does not match Expected Output yet — check your callback!';
          }
        } catch (err) {
          status.className = 'vis-status bad';
          status.textContent = `JS Error: ${err.message}`;
        }
      }

      runBtn.onclick = execute;
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; execute(); };

      card.append(header, el('div', 'act-split', [editorCard, outStage]));
    }

    draw();
    return card;
  }

  // ==================== 14. BOOTSTRAP COMPONENT STUDIO (UNIT 12 L3–L4 — 4 LEVELS) ====================
  const BS_COMP_LEVELS = [
    {
      id: 'bsc1',
      title: 'Level 1: Outline Primary Button & Pill Badge',
      prompt: 'Write Bootstrap 5 HTML for a `<button class="btn btn-outline-primary">` with a `<span class="badge rounded-pill bg-success">NEW</span>` inside or next to it.',
      hint: '<button class="btn btn-outline-primary">Courses <span class="badge rounded-pill bg-success">NEW</span></button>',
      prefill: '<button class="btn">Courses</button>',
      solution: '<button class="btn btn-outline-primary">Courses <span class="badge rounded-pill bg-success">NEW</span></button>',
      check: (host) => !!host.querySelector('.btn.btn-outline-primary') && !!host.querySelector('.badge.rounded-pill.bg-success'),
    },
    {
      id: 'bsc2',
      title: 'Level 2: Bootstrap Warning Alert Box',
      prompt: 'Create a Bootstrap 5 warning alert `<div class="alert alert-warning" role="alert">` with a message inside.',
      hint: '<div class="alert alert-warning" role="alert">Submission closes Friday!</div>',
      prefill: '<div class="alert">Submission closes Friday!</div>',
      solution: '<div class="alert alert-warning" role="alert">Submission closes Friday!</div>',
      check: (host) => !!host.querySelector('.alert.alert-warning[role="alert"]'),
    },
    {
      id: 'bsc3',
      title: 'Level 3: Bootstrap Card Component',
      prompt: 'Build a `<div class="card">` containing `<div class="card-body">`, `<h5 class="card-title">`, and `<p class="card-text">`.',
      hint: '<div class="card"><div class="card-body"><h5 class="card-title">Unit 12</h5><p class="card-text">Bootstrap 5</p></div></div>',
      prefill: '<div class="card">\n  <!-- Add .card-body with .card-title and .card-text -->\n</div>',
      solution: '<div class="card">\n  <div class="card-body">\n    <h5 class="card-title">Unit 12</h5>\n    <p class="card-text">Responsive Bootstrap 5 components.</p>\n  </div>\n</div>',
      check: (host) => !!host.querySelector('.card .card-body .card-title') && !!host.querySelector('.card .card-body .card-text'),
    },
    {
      id: 'bsc4',
      title: 'Level 4: Bootstrap List Group with Active Item',
      prompt: 'Write a `<ul class="list-group">` with at least 2 `<li class="list-group-item">` items where one has the `"active"` class.',
      hint: '<ul class="list-group"><li class="list-group-item active">HTML5</li><li class="list-group-item">Bootstrap 5</li></ul>',
      prefill: '<ul class="list-group">\n  <li class="list-group-item">HTML5</li>\n  <!-- Add active class + second item -->\n</ul>',
      solution: '<ul class="list-group">\n  <li class="list-group-item active">HTML5</li>\n  <li class="list-group-item">Bootstrap 5</li>\n</ul>',
      check: (host) => host.querySelectorAll('.list-group .list-group-item').length >= 2 && !!host.querySelector('.list-group .list-group-item.active'),
    },
  ];

  function renderBsComponentGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = BS_COMP_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'BOOTSTRAP 5 COMPONENT STUDIO · WRITE BS5 HTML (UNIT 12)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BS_COMP_LEVELS.map((_, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 6;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Bootstrap Component HTML input');

      const status = el('div', 'vis-status', 'Write Bootstrap 5 HTML classes above and inspect the live preview.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < BS_COMP_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < BS_COMP_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', 'Write Bootstrap 5 HTML'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const liveHost = el('div', 'eye-ruler bs-comp-prev');
      liveHost.style.minHeight = '120px';
      const styleEl = document.createElement('style');
      styleEl.textContent = '.bs-comp-prev .btn{display:inline-block;padding:6px 14px;border-radius:6px;font-weight:600;border:1.5px solid #94a3b8;background:#fff;cursor:pointer}.bs-comp-prev .btn-outline-primary{color:#0d6efd;border-color:#0d6efd}.bs-comp-prev .badge{display:inline-block;padding:3px 9px;font-size:12px;font-weight:700;color:#fff;background:#6c757d;border-radius:6px}.bs-comp-prev .rounded-pill{border-radius:999px}.bs-comp-prev .bg-success{background:#198754}.bs-comp-prev .alert{padding:10px 14px;border-radius:8px;border:1px solid #cbd5e1}.bs-comp-prev .alert-warning{background:#fff3cd;border-color:#ffecb5;color:#664d03}.bs-comp-prev .card{border:1px solid #cbd5e1;border-radius:10px;background:#fff;overflow:hidden}.bs-comp-prev .card-body{padding:14px}.bs-comp-prev .card-title{margin:0 0 6px;font-size:1rem;font-weight:700}.bs-comp-prev .card-text{margin:0;color:#475569;font-size:14px}.bs-comp-prev .list-group{list-style:none;padding:0;margin:0;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden}.bs-comp-prev .list-group-item{padding:8px 14px;border-bottom:1px solid #e2e8f0;background:#fff}.bs-comp-prev .list-group-item:last-child{border-bottom:0}.bs-comp-prev .list-group-item.active{background:#0d6efd;color:#fff;font-weight:700}';
      previewStage.append(el('div', 'picker-label', 'Live Bootstrap 5 Preview'), styleEl, liveHost);

      function evaluate() {
        const safeHtml = ta.value.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+\s*=/gi, ' data-blocked=');
        liveHost.innerHTML = safeHtml;
        if (lv.check(liveHost)) {
          status.className = 'vis-status on';
          status.textContent = '✓ Bootstrap 5 Component Built Cleanly!';
        } else {
          status.className = 'vis-status';
          status.textContent = 'Keep adding the required Bootstrap 5 classes and structure.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    draw();
    return card;
  }

  // ==================== 15. FORM ARCHITECT (UNIT 9 L2 — HTML FORMS & VALIDATION — 5 LEVELS) ====================
  const FORM_ARCH_LEVELS = [
    {
      id: 'fa1',
      title: 'Level 1: Accessible Required Email Input',
      prompt: 'Build a `<form>` containing a `<label for="studentEmail">` linked to `<input id="studentEmail" type="email" required>` and a `<button type="submit">`.',
      hint: '<form><label for="studentEmail">Email</label><input id="studentEmail" type="email" required><button type="submit">Send</button></form>',
      prefill: '<form>\n  <label>Email</label>\n  <input type="text">\n  <button type="submit">Send</button>\n</form>',
      solution: '<form>\n  <label for="studentEmail">Email</label>\n  <input id="studentEmail" type="email" required placeholder="ali@school.edu">\n  <button type="submit">Send</button>\n</form>',
      verify: (host) => {
        const form = host.querySelector('form');
        const label = form && form.querySelector('label[for]');
        const inp = form && form.querySelector('input[type="email"]');
        const btn = form && form.querySelector('button[type="submit"], input[type="submit"]');
        const linked = !!(label && inp && inp.id && label.getAttribute('for') === inp.id);
        let validCheck = false;
        if (inp && inp.required) {
          const prev = inp.value;
          inp.value = '';
          const emptyBad = !inp.checkValidity();
          inp.value = 'not-an-email';
          const badEmail = !inp.checkValidity();
          inp.value = 'ali@school.edu';
          const goodEmail = inp.checkValidity();
          inp.value = prev;
          validCheck = emptyBad && badEmail && goodEmail;
        }
        return [
          { ok: !!form, label: 'Has <form> container' },
          { ok: !!inp, label: 'Has <input type="email">' },
          { ok: linked, label: '<label for="..."> matches input id' },
          { ok: validCheck, label: 'HTML5 required + email validation passes live test' },
          { ok: !!btn, label: 'Has submit button' },
        ];
      },
    },
    {
      id: 'fa2',
      title: 'Level 2: Exclusive Radio Group (Same name)',
      prompt: 'Create a `<form>` with at least 2 `<input type="radio">` buttons sharing the exact same `name="track"` (so only one can be picked at a time) plus labels and a submit button.',
      hint: '<input type="radio" name="track" value="web" checked> Web  and  <input type="radio" name="track" value="mobile"> Mobile',
      prefill: '<form>\n  <label><input type="radio" name="opt1" value="web"> Web Dev</label>\n  <label><input type="radio" name="opt2" value="mobile"> Mobile</label>\n  <button type="submit">Choose</button>\n</form>',
      solution: '<form>\n  <label><input type="radio" name="track" value="web" checked> Web Dev</label>\n  <label><input type="radio" name="track" value="mobile"> Mobile</label>\n  <button type="submit">Choose</button>\n</form>',
      verify: (host) => {
        const form = host.querySelector('form');
        const radios = form ? Array.from(form.querySelectorAll('input[type="radio"]')) : [];
        const sameName = radios.length >= 2 && radios.every(r => r.name === 'track');
        const hasValues = radios.length >= 2 && radios.every(r => (r.getAttribute('value') || '').trim().length > 0);
        const btn = form && form.querySelector('button[type="submit"], input[type="submit"]');
        return [
          { ok: radios.length >= 2, label: 'At least 2 <input type="radio"> controls' },
          { ok: sameName, label: 'All radios share name="track"' },
          { ok: hasValues, label: 'Each radio has a non-empty value attribute' },
          { ok: !!btn, label: 'Has submit button' },
        ];
      },
    },
    {
      id: 'fa3',
      title: 'Level 3: Numeric Range Validation (min & max)',
      prompt: 'Create a `<form>` with `<input type="number" min="1" max="100" required>` so values outside 1–100 are automatically rejected by the browser.',
      hint: '<input type="number" min="1" max="100" required placeholder="Score (1-100)">',
      prefill: '<form>\n  <label for="score">Exam Score</label>\n  <input id="score" type="number">\n  <button type="submit">Save</button>\n</form>',
      solution: '<form>\n  <label for="score">Exam Score</label>\n  <input id="score" type="number" min="1" max="100" required placeholder="1–100">\n  <button type="submit">Save</button>\n</form>',
      verify: (host) => {
        const form = host.querySelector('form');
        const inp = form && form.querySelector('input[type="number"]');
        let rangeOk = false;
        if (inp) {
          const prev = inp.value;
          inp.value = '0';
          const lowBad = !inp.checkValidity();
          inp.value = '150';
          const highBad = !inp.checkValidity();
          inp.value = '85';
          const midGood = inp.checkValidity();
          inp.value = prev;
          rangeOk = lowBad && highBad && midGood;
        }
        return [
          { ok: !!inp, label: 'Has <input type="number">' },
          { ok: !!(inp && inp.required), label: 'Has required attribute' },
          { ok: !!(inp && inp.min === '1' && inp.max === '100'), label: 'Sets min="1" and max="100"' },
          { ok: rangeOk, label: 'Rejects 0 & 150, accepts 85 via checkValidity()' },
        ];
      },
    },
    {
      id: 'fa4',
      title: 'Level 4: Select Dropdown & Textarea',
      prompt: 'Build a feedback `<form>` with a `<select name="grade">` containing at least 3 `<option>` choices AND a `<textarea rows="3">` for comments.',
      hint: '<select name="grade"><option value="g1">Grade 1</option><option value="g2">Grade 2</option><option value="g3">Grade 3</option></select><textarea rows="3"></textarea>',
      prefill: '<form>\n  <select name="grade">\n    <option value="g2">Grade 2</option>\n  </select>\n  <!-- Add 2 more options + a <textarea rows="3"> -->\n</form>',
      solution: '<form>\n  <label for="grade">Grade</label>\n  <select id="grade" name="grade">\n    <option value="g1">Grade 1</option>\n    <option value="g2" selected>Grade 2</option>\n    <option value="g3">Grade 3</option>\n  </select>\n  <label for="notes">Notes</label>\n  <textarea id="notes" rows="3" placeholder="Your feedback..."></textarea>\n</form>',
      verify: (host) => {
        const form = host.querySelector('form');
        const sel = form && form.querySelector('select[name="grade"]');
        const opts = sel ? sel.querySelectorAll('option').length : 0;
        const ta = form && form.querySelector('textarea');
        const rowsOk = !!(ta && parseInt(ta.getAttribute('rows') || '0', 10) >= 2);
        return [
          { ok: !!sel, label: 'Has <select name="grade">' },
          { ok: opts >= 3, label: `Has at least 3 <option> items (currently ${opts})` },
          { ok: !!ta, label: 'Has <textarea> element' },
          { ok: rowsOk, label: '<textarea> specifies rows attribute' },
        ];
      },
    },
    {
      id: 'fa5',
      title: 'Level 5: Complete Signup Form',
      prompt: 'Create a complete signup `<form>` with: required username (`type="text"`, `minlength="3"`), required password (`type="password"`, `minlength="6"`), a required terms checkbox (`type="checkbox"`), and a submit button.',
      hint: 'Include <input type="text" required minlength="3">, <input type="password" required minlength="6">, <input type="checkbox" required>, and <button type="submit">.',
      prefill: '<form>\n  <input type="text" placeholder="Username">\n  <input type="password" placeholder="Password">\n  <label><input type="checkbox"> I agree</label>\n  <button type="submit">Create Account</button>\n</form>',
      solution: '<form>\n  <input type="text" required minlength="3" placeholder="Username">\n  <input type="password" required minlength="6" placeholder="Password">\n  <label><input type="checkbox" required> I agree to terms</label>\n  <button type="submit">Create Account</button>\n</form>',
      verify: (host) => {
        const form = host.querySelector('form');
        const user = form && form.querySelector('input[type="text"]');
        const pass = form && form.querySelector('input[type="password"]');
        const chk = form && form.querySelector('input[type="checkbox"]');
        const btn = form && form.querySelector('button[type="submit"], input[type="submit"]');
        return [
          { ok: !!(user && user.required && user.minLength >= 3), label: 'Username: type="text" required minlength >= 3' },
          { ok: !!(pass && pass.required && pass.minLength >= 6), label: 'Password: type="password" required minlength >= 6' },
          { ok: !!(chk && chk.required), label: 'Terms: <input type="checkbox" required>' },
          { ok: !!btn, label: 'Has submit button' },
        ];
      },
    },
  ];

  function renderFormArchitectGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = FORM_ARCH_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'FORM ARCHITECT · HTML5 FORMS & VALIDATION (UNIT 9 · LESSON 2)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', FORM_ARCH_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 7;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Form Architect HTML input');

      const status = el('div', 'vis-status', 'Edit the HTML form above — validation checks run live.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < FORM_ARCH_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < FORM_ARCH_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', 'Write HTML5 Form Code'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const styleEl = document.createElement('style');
      styleEl.textContent = '.fa-prev form{display:flex;flex-direction:column;gap:8px;max-width:340px}.fa-prev label{font-size:13px;font-weight:600;color:#1e293b;display:flex;align-items:center;gap:6px}.fa-prev input:not([type="radio"]):not([type="checkbox"]),.fa-prev select,.fa-prev textarea{padding:7px 10px;border:1.5px solid #cbd5e1;border-radius:8px;font:13px/1.4 inherit;background:#fff;color:#0f172a}.fa-prev button[type="submit"],.fa-prev input[type="submit"]{padding:8px 14px;border:0;border-radius:8px;background:#04AA6D;color:#fff;font-weight:700;cursor:pointer;align-self:flex-start}.fa-checks{display:grid;gap:5px;margin-top:10px}.fa-chk{font-size:12.5px;padding:5px 9px;border-radius:7px;background:#f8fafc;border:1px solid #e2e8f0;color:#475569}.fa-chk.ok{background:#ecfdf5;border-color:#86efac;color:#065f46;font-weight:600}';
      const liveHost = el('div', 'eye-ruler fa-prev');
      liveHost.style.minHeight = '120px';
      const checksBox = el('div', 'fa-checks');
      previewStage.append(el('div', 'picker-label', 'Live Interactive Form Preview'), styleEl, liveHost, el('div', 'picker-label', 'Automated Validation Checks'), checksBox);

      function evaluate() {
        const safeHtml = ta.value.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+\s*=/gi, ' data-blocked=');
        liveHost.innerHTML = safeHtml;
        liveHost.querySelectorAll('form').forEach(f => {
          f.addEventListener('submit', e => {
            e.preventDefault();
            status.className = 'vis-status on';
            status.textContent = '✓ Form submitted validly in preview (reload prevented)!';
          });
        });
        const results = lv.verify(liveHost);
        checksBox.replaceChildren(...results.map(r => el('div', `fa-chk ${r.ok ? 'ok' : ''}`.trim(), `${r.ok ? '✓' : '○'} ${r.label}`)));
        const allOk = results.every(r => r.ok);
        if (allOk) {
          status.className = 'vis-status on';
          status.textContent = `✓ All ${results.length}/${results.length} form & validation checks passed!`;
        } else {
          const passed = results.filter(r => r.ok).length;
          status.className = 'vis-status';
          status.textContent = `${passed}/${results.length} checks passed — complete the remaining items.`;
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    draw();
    return card;
  }

  // ==================== 16. POSITION & Z-INDEX RESCUE (UNIT 9 L4 — 5 LEVELS) ====================
  const POS_RESCUE_LEVELS = [
    {
      id: 'pr1',
      title: 'Level 1: Pin Badge to Top-Right Corner',
      prompt: 'The card container has `position: relative;`. Position the red `.badge` into the dashed top-right target box using `position: absolute; top: 10px; right: 10px;`.',
      hint: 'position: absolute;\ntop: 10px;\nright: 10px;',
      selector: '.pr-item',
      prefill: 'position: static;',
      solution: 'position: absolute;\ntop: 10px;\nright: 10px;',
      stageHtml: '<div class="pr-card"><div class="pr-target" style="position:absolute;top:10px;right:10px;width:64px;height:28px;"></div><div class="pr-item" style="width:64px;height:28px;background:#ef4444;color:#fff;border-radius:999px;display:grid;place-items:center;font-size:12px;font-weight:800;">NEW</div><div class="pr-copy"><strong>Course Card</strong><span>HTML5 & CSS3</span></div></div>',
      verify: (stage, item, target) => {
        const cs = getComputedStyle(item);
        const ir = item.getBoundingClientRect();
        const tr = target.getBoundingClientRect();
        const aligned = Math.abs(ir.left - tr.left) <= 6 && Math.abs(ir.top - tr.top) <= 6;
        return cs.position === 'absolute' && aligned;
      },
    },
    {
      id: 'pr2',
      title: 'Level 2: Rescue Card Above the Overlay (z-index)',
      prompt: 'The dark curtain has `z-index: 10` and covers `.pr-item`. Give `.pr-item` a non-static `position` (e.g. `relative`) AND a `z-index` higher than `10`!',
      hint: 'position: relative;\nz-index: 20;',
      selector: '.pr-item',
      prefill: 'z-index: 20;',
      solution: 'position: relative;\nz-index: 20;',
      stageHtml: '<div class="pr-card" style="display:grid;place-items:center;"><div style="position:absolute;inset:14px;background:rgba(15,23,42,.78);color:#94a3b8;border-radius:10px;z-index:10;display:flex;align-items:flex-end;justify-content:center;padding:8px;font-size:11px;font-weight:700;">Overlay (z-index: 10)</div><div class="pr-item" style="padding:14px 22px;background:#10b981;color:#fff;border-radius:10px;font-weight:800;box-shadow:0 6px 16px rgba(0,0,0,.2);">🎉 Unlocked Card!</div></div>',
      verify: (stage, item) => {
        const cs = getComputedStyle(item);
        const z = parseInt(cs.zIndex, 10);
        return cs.position !== 'static' && Number.isFinite(z) && z > 10;
      },
    },
    {
      id: 'pr3',
      title: 'Level 3: Bottom-Left Photo Caption',
      prompt: 'Pin the `.pr-item` caption pill to the bottom-left corner (`bottom: 12px; left: 12px;`) inside the relative frame.',
      hint: 'position: absolute;\nbottom: 12px;\nleft: 12px;',
      selector: '.pr-item',
      prefill: 'position: absolute;\ntop: 12px;\nleft: 12px;',
      solution: 'position: absolute;\nbottom: 12px;\nleft: 12px;',
      stageHtml: '<div class="pr-card" style="background:linear-gradient(135deg,#dbeafe,#ede9fe);"><div class="pr-target" style="position:absolute;bottom:12px;left:12px;width:128px;height:30px;"></div><div class="pr-item" style="width:128px;height:30px;background:#0f172a;color:#fff;border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:700;">📷 Cairo Lab</div></div>',
      verify: (stage, item, target) => {
        const cs = getComputedStyle(item);
        const ir = item.getBoundingClientRect();
        const tr = target.getBoundingClientRect();
        return cs.position === 'absolute' && Math.abs(ir.left - tr.left) <= 6 && Math.abs(ir.bottom - tr.bottom) <= 6;
      },
    },
    {
      id: 'pr4',
      title: 'Level 4: Dead-Center Play Button',
      prompt: 'Center the play button `.pr-item` right on the crosshair target using `position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);`.',
      hint: 'position: absolute;\ntop: 50%;\nleft: 50%;\ntransform: translate(-50%, -50%);',
      selector: '.pr-item',
      prefill: 'position: absolute;\ntop: 50%;\nleft: 50%;',
      solution: 'position: absolute;\ntop: 50%;\nleft: 50%;\ntransform: translate(-50%, -50%);',
      stageHtml: '<div class="pr-card" style="background:#0f172a;"><div class="pr-target" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;"></div><div class="pr-item" style="width:54px;height:54px;border-radius:50%;background:#2563eb;color:#fff;display:grid;place-items:center;font-size:20px;font-weight:800;">▶</div></div>',
      verify: (stage, item, target) => {
        const cs = getComputedStyle(item);
        const ir = item.getBoundingClientRect();
        const tr = target.getBoundingClientRect();
        const cx = Math.abs((ir.left + ir.width / 2) - (tr.left + tr.width / 2));
        const cy = Math.abs((ir.top + ir.height / 2) - (tr.top + tr.height / 2));
        return cs.position === 'absolute' && cx <= 5 && cy <= 5;
      },
    },
    {
      id: 'pr5',
      title: 'Level 5: Lift VIP Layer Over Both Cards',
      prompt: 'Raise the gold `.pr-item` above Layer B (`z-index: 15`) AND shift it up by `-18px` using `position: relative; top: -18px; z-index: 20;`.',
      hint: 'position: relative;\ntop: -18px;\nz-index: 20;',
      selector: '.pr-item',
      prefill: 'position: relative;\ntop: 0;\nz-index: 1;',
      solution: 'position: relative;\ntop: -18px;\nz-index: 20;',
      stageHtml: '<div class="pr-card" style="display:flex;align-items:center;justify-content:center;gap:0;"><div style="width:92px;height:78px;background:#cbd5e1;color:#334155;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:700;position:relative;z-index:5;margin-right:-24px;">Layer A (5)</div><div class="pr-item" style="width:104px;height:84px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border-radius:10px;display:grid;place-items:center;font-size:13px;font-weight:800;box-shadow:0 8px 20px rgba(217,119,6,.35);">★ VIP Card</div><div style="width:92px;height:78px;background:#334155;color:#fff;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:700;position:relative;z-index:15;margin-left:-24px;">Layer B (15)</div></div>',
      verify: (stage, item) => {
        const cs = getComputedStyle(item);
        const z = parseInt(cs.zIndex, 10);
        const topVal = parseFloat(cs.top);
        return cs.position === 'relative' && Number.isFinite(z) && z > 15 && Number.isFinite(topVal) && topVal <= -10;
      },
    },
  ];

  function renderPositionRescueGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = POS_RESCUE_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'POSITION & Z-INDEX RESCUE · CSS LAYOUT (UNIT 9 · LESSON 4)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', POS_RESCUE_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', `${lv.selector} {`);
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 4;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Position Rescue CSS input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Write CSS position & z-index declarations to land on target!');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < POS_RESCUE_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < POS_RESCUE_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(preBefore, ta, preAfter, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const styleEl = document.createElement('style');
      styleEl.textContent = '.pr-stage .pr-card{position:relative;height:185px;border-radius:12px;border:1.5px solid #cbd5e1;background:#f8fafc;padding:16px;overflow:hidden}.pr-stage .pr-target{border:2.5px dashed #10b981;background:rgba(16,185,129,.12);border-radius:10px;pointer-events:none;z-index:2}.pr-stage .pr-copy{display:flex;flex-direction:column;gap:4px;margin-top:40px;color:#334155;font-size:13px}';
      const stageWrap = el('div', 'pr-stage');
      stageWrap.innerHTML = lv.stageHtml;
      const readout = el('div', 'small sub mono');
      readout.style.marginTop = '8px';
      previewStage.append(el('div', 'picker-label', 'Live Positioning Stage (parent: position: relative)'), styleEl, stageWrap, readout);

      const item = stageWrap.querySelector('.pr-item');
      const baseStyle = item ? item.getAttribute('style') || '' : '';
      const target = stageWrap.querySelector('.pr-target');

      function evaluate() {
        if (!item) return;
        const cleanCss = ta.value.replace(/[{}]/g, '');
        item.setAttribute('style', `${baseStyle};${cleanCss}`);
        const cs = getComputedStyle(item);
        readout.textContent = `Computed → position: ${cs.position} | z-index: ${cs.zIndex} | top: ${cs.top} | left: ${cs.left}`;
        if (lv.verify(stageWrap, item, target)) {
          status.className = 'vis-status on';
          status.textContent = '✓ Rescued! Element is positioned & layered accurately.';
        } else {
          status.className = 'vis-status';
          status.textContent = 'Keep adjusting position, offsets, or z-index to match the goal.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint.replace(/\n/g, ' ')}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      requestAnimationFrame(evaluate);
    }

    draw();
    return card;
  }

  // ==================== 17. BOX MODEL FIT (UNIT 9 L3 — BOX MODEL & BOX-SIZING — 5 LEVELS) ====================
  const BOX_FIT_LEVELS = [
    {
      id: 'bf1',
      title: 'Level 1: Fix Box Overflow with box-sizing',
      prompt: 'The box has `width: 220px; padding: 20px; border: 5px solid #2563eb;` — so its total rendered width is `270px` (overflowing the `220px` slot!). Add `box-sizing: border-box;` so total width equals **220px**.',
      hint: 'Add: box-sizing: border-box;',
      targetWidth: 220,
      prefill: 'width: 220px;\npadding: 20px;\nborder: 5px solid #2563eb;',
      solution: 'width: 220px;\npadding: 20px;\nborder: 5px solid #2563eb;\nbox-sizing: border-box;',
      verify: (box, cs) => cs.boxSizing === 'border-box' && Math.round(box.offsetWidth) === 220 && parseFloat(cs.paddingLeft) >= 18 && parseFloat(cs.borderLeftWidth) >= 4,
    },
    {
      id: 'bf2',
      title: 'Level 2: Exact 240px Card with Padding & Border',
      prompt: 'Make the box have a total rendered width of **240px**, `padding: 16px`, and a `4px` solid border (`border: 4px solid #04AA6D;`).',
      hint: 'width: 240px; padding: 16px; border: 4px solid #04AA6D; box-sizing: border-box;',
      targetWidth: 240,
      prefill: 'width: 200px;\npadding: 8px;\nborder: 1px solid #04AA6D;',
      solution: 'width: 240px;\npadding: 16px;\nborder: 4px solid #04AA6D;\nbox-sizing: border-box;',
      verify: (box, cs) => Math.round(box.offsetWidth) === 240 && Math.round(parseFloat(cs.paddingTop)) === 16 && Math.round(parseFloat(cs.paddingLeft)) === 16 && Math.round(parseFloat(cs.borderTopWidth)) === 4,
    },
    {
      id: 'bf3',
      title: 'Level 3: Center a 180px Box with margin: 0 auto',
      prompt: 'Set `width: 180px; box-sizing: border-box;` and center the block horizontally inside the stage using `margin: 0 auto;`.',
      hint: 'width: 180px;\nbox-sizing: border-box;\nmargin: 0 auto;',
      targetWidth: 180,
      prefill: 'width: 180px;\nbox-sizing: border-box;\nmargin: 0;',
      solution: 'width: 180px;\nbox-sizing: border-box;\nmargin: 0 auto;',
      verify: (box, cs, stage) => {
        const br = box.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        const leftGap = br.left - sr.left;
        const rightGap = sr.right - br.right;
        return Math.round(box.offsetWidth) === 180 && leftGap > 15 && Math.abs(leftGap - rightGap) <= 4;
      },
    },
    {
      id: 'bf4',
      title: 'Level 4: Shorthand Padding (Vertical / Horizontal)',
      prompt: 'Style the box as a comfortable pill with `padding: 12px 28px;` (`12px` top/bottom and `28px` left/right) and `border-radius: 999px;`.',
      hint: 'padding: 12px 28px;\nborder-radius: 999px;',
      targetWidth: null,
      prefill: 'padding: 4px;\nborder-radius: 4px;\nwidth: fit-content;',
      solution: 'padding: 12px 28px;\nborder-radius: 999px;\nwidth: fit-content;',
      verify: (box, cs) => Math.round(parseFloat(cs.paddingTop)) === 12 && Math.round(parseFloat(cs.paddingBottom)) === 12 && Math.round(parseFloat(cs.paddingLeft)) === 28 && Math.round(parseFloat(cs.paddingRight)) === 28 && parseFloat(cs.borderTopLeftRadius) >= 20,
    },
    {
      id: 'bf5',
      title: 'Level 5: Full Box Model Combo',
      prompt: 'Combine all 4 Box Model layers: `box-sizing: border-box;`, `width: 240px;`, `padding: 20px;`, `border: 2px solid #7c3aed;`, and `margin: 16px auto;`.',
      hint: 'box-sizing: border-box; width: 240px; padding: 20px; border: 2px solid #7c3aed; margin: 16px auto;',
      targetWidth: 240,
      prefill: 'width: 240px;\npadding: 10px;\nborder: 2px solid #7c3aed;',
      solution: 'box-sizing: border-box;\nwidth: 240px;\npadding: 20px;\nborder: 2px solid #7c3aed;\nmargin: 16px auto;',
      verify: (box, cs, stage) => {
        const br = box.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        const centered = Math.abs((br.left - sr.left) - (sr.right - br.right)) <= 4;
        return cs.boxSizing === 'border-box' && Math.round(box.offsetWidth) === 240 && Math.round(parseFloat(cs.paddingTop)) === 20 && Math.round(parseFloat(cs.borderTopWidth)) === 2 && Math.round(parseFloat(cs.marginTop)) === 16 && centered;
      },
    },
  ];

  function renderBoxModelFitGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = BOX_FIT_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'BOX MODEL FIT · WIDTH, PADDING, BORDER & BOX-SIZING (UNIT 9 · LESSON 3)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BOX_FIT_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const preBefore = el('pre', 'gg-code-ro', '.card-box {');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 5;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Box Model Fit CSS input');
      const preAfter = el('pre', 'gg-code-ro', '}');

      const status = el('div', 'vis-status', 'Adjust Box Model properties and watch the live pixel ruler!');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < BOX_FIT_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < BOX_FIT_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(preBefore, ta, preAfter, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const stageBox = el('div', 'eye-ruler');
      stageBox.style.cssText = 'position:relative;min-height:140px;padding:12px 0;background:#f8fafc;border:1.5px dashed #cbd5e1;border-radius:10px;overflow:auto;';
      const rulerBar = lv.targetWidth ? el('div', '', `Target Slot: ${lv.targetWidth}px`) : null;
      if (rulerBar) {
        rulerBar.style.cssText = `width:${lv.targetWidth}px;margin:0 0 8px;border-bottom:2px dashed #10b981;color:#047857;font-size:11px;font-weight:700;text-align:center;padding-bottom:2px;`;
        stageBox.append(rulerBar);
      }
      const box = el('div', '', 'Card Box');
      const baseBoxCss = 'box-sizing:content-box;background:#dbeafe;color:#1e3a8a;font-weight:700;text-align:center;border-radius:8px;';
      stageBox.append(box);
      const metrics = el('div', 'small sub mono');
      metrics.style.marginTop = '8px';
      previewStage.append(el('div', 'picker-label', 'Live Box Model Ruler'), stageBox, metrics);

      function evaluate() {
        const cleanCss = ta.value.replace(/[{}]/g, '');
        box.setAttribute('style', `${baseBoxCss}${cleanCss}`);
        const cs = getComputedStyle(box);
        const totalW = Math.round(box.offsetWidth);
        const padT = Math.round(parseFloat(cs.paddingTop) || 0);
        const padL = Math.round(parseFloat(cs.paddingLeft) || 0);
        const brd = Math.round(parseFloat(cs.borderLeftWidth) || 0);
        const mTop = Math.round(parseFloat(cs.marginTop) || 0);
        metrics.textContent = `Total Width: ${totalW}px | box-sizing: ${cs.boxSizing} | padding: ${padT}px ${padL}px | border: ${brd}px | margin-top: ${mTop}px`;
        if (lv.verify(box, cs, stageBox)) {
          status.className = 'vis-status on';
          status.textContent = `✓ Exact Box Model Fit! (${totalW}px rendered cleanly)`;
        } else {
          status.className = 'vis-status';
          status.textContent = lv.targetWidth ? `Current total width is ${totalW}px — target requires ${lv.targetWidth}px with the requested layers.` : 'Adjust padding & border-radius to match the level goal.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      requestAnimationFrame(evaluate);
    }

    draw();
    return card;
  }

  // ==================== 18. BOOTSTRAP 5 UTILITIES & PLUGINS LAB (UNIT 12 L1, L3–L4 — 5 LEVELS) ====================
  const BS_UTIL_LEVELS = [
    {
      id: 'bsu1',
      title: 'Level 1: Spacing, Rounded & Shadow Utility Card',
      prompt: 'Style a `<div class="p-4 mb-3 bg-light rounded-3 shadow-sm">` utility box with an `<h5>` title and `<p class="mb-0">` text.',
      hint: '<div class="p-4 mb-3 bg-light rounded-3 shadow-sm"><h5>Announcement</h5><p class="mb-0">Lab opens at 9 AM.</p></div>',
      prefill: '<div class="bg-light">\n  <h5>Announcement</h5>\n  <p>Lab opens at 9 AM.</p>\n</div>',
      solution: '<div class="p-4 mb-3 bg-light rounded-3 shadow-sm">\n  <h5>Announcement</h5>\n  <p class="mb-0">Lab opens at 9 AM.</p>\n</div>',
      check: (host) => !!host.querySelector('.p-4.mb-3.bg-light.rounded-3.shadow-sm') && !!host.querySelector('p.mb-0'),
    },
    {
      id: 'bsu2',
      title: 'Level 2: Bootstrap 5 Flex Utility Navbar',
      prompt: 'Turn the header into a horizontal bar using Bootstrap flex utilities: `d-flex justify-content-between align-items-center gap-2 p-3 bg-dark text-white rounded-3`.',
      hint: '<div class="d-flex justify-content-between align-items-center gap-2 p-3 bg-dark text-white rounded-3">...</div>',
      prefill: '<div class="bg-dark text-white p-3">\n  <strong>WebDev G2</strong>\n  <a class="text-white" href="#">Units</a>\n</div>',
      solution: '<div class="d-flex justify-content-between align-items-center gap-2 p-3 bg-dark text-white rounded-3">\n  <strong>WebDev G2</strong>\n  <a class="text-white" href="#">Units</a>\n</div>',
      check: (host) => !!host.querySelector('.d-flex.justify-content-between.align-items-center.bg-dark.text-white'),
    },
    {
      id: 'bsu3',
      title: 'Level 3: Collapse Plugin (Data API)',
      prompt: 'Wire a Bootstrap 5 Collapse button using `data-bs-toggle="collapse"` and `data-bs-target="#faq1"`, paired with `<div id="faq1" class="collapse">` (click the button in preview to test it live!).',
      hint: '<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#faq1">Toggle Answer</button><div id="faq1" class="collapse mt-2 p-3 bg-light rounded-3">Bootstrap Data API needs zero JS!</div>',
      prefill: '<button class="btn btn-primary">Toggle Answer</button>\n<div id="faq1" class="mt-2 p-3 bg-light rounded-3">\n  Bootstrap Data API needs zero JS!\n</div>',
      solution: '<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#faq1">Toggle Answer</button>\n<div id="faq1" class="collapse mt-2 p-3 bg-light rounded-3">\n  Bootstrap Data API needs zero JS!\n</div>',
      check: (host) => !!host.querySelector('[data-bs-toggle="collapse"][data-bs-target="#faq1"]') && !!host.querySelector('#faq1.collapse'),
    },
    {
      id: 'bsu4',
      title: 'Level 4: Modal Trigger & Dismiss (Data API)',
      prompt: 'Build a Modal trigger button (`data-bs-toggle="modal"` `data-bs-target="#infoModal"`) and a `<div class="modal" id="infoModal">` containing a close button with `data-bs-dismiss="modal"`.',
      hint: '<button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#infoModal">Open Modal</button><div class="modal" id="infoModal"><div class="modal-content p-3"><h5>Saved!</h5><button class="btn btn-secondary" data-bs-dismiss="modal">Close</button></div></div>',
      prefill: '<button class="btn btn-success">Open Modal</button>\n<div class="modal" id="infoModal">\n  <div class="modal-content p-3">\n    <h5>Saved!</h5>\n    <button class="btn btn-secondary">Close</button>\n  </div>\n</div>',
      solution: '<button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#infoModal">Open Modal</button>\n<div class="modal" id="infoModal">\n  <div class="modal-content p-3">\n    <h5>Saved!</h5>\n    <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>\n  </div>\n</div>',
      check: (host) => !!host.querySelector('[data-bs-toggle="modal"][data-bs-target="#infoModal"]') && !!host.querySelector('.modal#infoModal [data-bs-dismiss="modal"]'),
    },
    {
      id: 'bsu5',
      title: 'Level 5: Responsive Stack-to-Row Utility Banner',
      prompt: 'Make a responsive container that stacks vertically on mobile (`d-flex flex-column`) and switches to a row on medium screens (`flex-md-row`), with `gap-3`, `text-center`, and `text-md-start`.',
      hint: '<div class="d-flex flex-column flex-md-row gap-3 text-center text-md-start p-3 bg-light rounded-3">...</div>',
      prefill: '<div class="p-3 bg-light rounded-3">\n  <div><strong>Unit 12 Project</strong></div>\n  <div>Responsive with Bootstrap 5 utilities</div>\n</div>',
      solution: '<div class="d-flex flex-column flex-md-row gap-3 text-center text-md-start p-3 bg-light rounded-3">\n  <div><strong>Unit 12 Project</strong></div>\n  <div>Responsive with Bootstrap 5 utilities</div>\n</div>',
      check: (host) => !!host.querySelector('.d-flex.flex-column.flex-md-row.gap-3.text-center.text-md-start'),
    },
  ];

  function renderBsUtilitiesGame() {
    let idx = 0;
    const card = el('div', 'act-card');

    function draw() {
      const lv = BS_UTIL_LEVELS[idx];
      card.replaceChildren();
      const header = el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'BOOTSTRAP 5 UTILITIES & PLUGINS · DATA API & FLEX (UNIT 12)'),
          el('h2', '', lv.title),
          el('p', 'sub small', lv.prompt),
        ]),
        el('div', 'act-lvl-pills', BS_UTIL_LEVELS.map((l, i) => {
          const b = el('button', `act-lvl-btn ${i === idx ? 'on' : ''}`.trim(), String(i + 1));
          b.type = 'button';
          b.title = l.title;
          b.onclick = () => { idx = i; draw(); };
          return b;
        })),
      ]);

      const editorCard = el('div', 'gg-editor');
      const ta = document.createElement('textarea');
      ta.className = 'gg-input mono';
      ta.rows = 6;
      ta.spellcheck = false;
      ta.value = lv.prefill;
      ta.setAttribute('aria-label', 'Bootstrap Utilities & Plugins HTML input');

      const status = el('div', 'vis-status', 'Write Bootstrap 5 utility classes or Data API attributes above.');
      status.setAttribute('role', 'status');
      const hintBtn = el('button', 'btn ghost', '💡 Hint');
      hintBtn.type = 'button';
      const solBtn = el('button', 'btn ghost', 'Show Solution');
      solBtn.type = 'button';
      const nextBtn = el('button', 'btn', idx < BS_UTIL_LEVELS.length - 1 ? 'Next Level →' : '↺ Level 1');
      nextBtn.type = 'button';
      nextBtn.onclick = () => { idx = idx < BS_UTIL_LEVELS.length - 1 ? idx + 1 : 0; draw(); };

      editorCard.append(el('div', 'picker-label', 'Write Bootstrap 5 HTML'), ta, status, el('div', 'act-btn-row', [hintBtn, solBtn, nextBtn]));

      const previewStage = el('div', 'vis-stage');
      const styleEl = document.createElement('style');
      styleEl.textContent = '.bsu-prev .p-3{padding:12px}.bsu-prev .p-4{padding:18px}.bsu-prev .mb-0{margin-bottom:0}.bsu-prev .mb-3{margin-bottom:14px}.bsu-prev .mt-2{margin-top:8px}.bsu-prev .bg-light{background:#f8fafc;border:1px solid #e2e8f0}.bsu-prev .bg-dark{background:#0f172a}.bsu-prev .text-white{color:#fff}.bsu-prev .rounded-3{border-radius:10px}.bsu-prev .shadow-sm{box-shadow:0 4px 12px rgba(15,23,42,.1)}.bsu-prev .d-flex{display:flex}.bsu-prev .flex-column{flex-direction:column}.bsu-prev .flex-md-row{flex-direction:row}.bsu-prev .justify-content-between{justify-content:space-between}.bsu-prev .align-items-center{align-items:center}.bsu-prev .gap-2{gap:8px}.bsu-prev .gap-3{gap:14px}.bsu-prev .text-center{text-align:center}.bsu-prev .text-md-start{text-align:left}.bsu-prev .btn{display:inline-block;padding:6px 14px;border-radius:6px;font-weight:600;border:0;cursor:pointer}.bsu-prev .btn-primary{background:#0d6efd;color:#fff}.bsu-prev .btn-success{background:#198754;color:#fff}.bsu-prev .btn-secondary{background:#6c757d;color:#fff}.bsu-prev .collapse{display:none}.bsu-prev .collapse.show{display:block}.bsu-prev .modal{display:none;margin-top:10px;border:1.5px solid #94a3b8;border-radius:10px;background:#fff;box-shadow:0 10px 24px rgba(15,23,42,.16)}.bsu-prev .modal.show{display:block}';
      const liveHost = el('div', 'eye-ruler bsu-prev');
      liveHost.style.minHeight = '130px';
      previewStage.append(el('div', 'picker-label', 'Live Interactive Bootstrap 5 Preview'), styleEl, liveHost);

      function evaluate() {
        const safeHtml = ta.value.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+\s*=/gi, ' data-blocked=');
        liveHost.innerHTML = safeHtml;
        // Wire live Collapse & Modal Data API behavior in preview
        liveHost.querySelectorAll('[data-bs-toggle="collapse"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const sel = btn.getAttribute('data-bs-target');
            const tgt = sel && liveHost.querySelector(sel);
            if (tgt) tgt.classList.toggle('show');
          });
        });
        liveHost.querySelectorAll('[data-bs-toggle="modal"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const sel = btn.getAttribute('data-bs-target');
            const tgt = sel && liveHost.querySelector(sel);
            if (tgt) tgt.classList.add('show');
          });
        });
        liveHost.querySelectorAll('[data-bs-dismiss="modal"]').forEach(btn => {
          btn.addEventListener('click', () => {
            const m = btn.closest('.modal');
            if (m) m.classList.remove('show');
          });
        });

        if (lv.check(liveHost)) {
          status.className = 'vis-status on';
          status.textContent = '✓ Bootstrap 5 Utilities & Data API wired cleanly! Try clicking interactive buttons in the preview.';
        } else {
          status.className = 'vis-status';
          status.textContent = 'Keep adding the required Bootstrap 5 utility classes or Data API attributes.';
        }
      }

      ta.addEventListener('input', evaluate);
      hintBtn.onclick = () => { status.className = 'vis-status warn'; status.textContent = `💡 Hint: ${lv.hint}`; };
      solBtn.onclick = () => { ta.value = lv.solution; evaluate(); };

      card.append(header, el('div', 'act-split', [editorCard, previewStage]));
      evaluate();
    }

    draw();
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
    renderHtmlCraftGame,
    renderJsLogicGame,
    renderDomHackerGame,
    renderEs6PipelineGame,
    renderBsComponentGame,
    renderFormArchitectGame,
    renderPositionRescueGame,
    renderBoxModelFitGame,
    renderBsUtilitiesGame,
  };
})();
