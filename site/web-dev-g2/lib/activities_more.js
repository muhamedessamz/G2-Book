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

  window.ExtraActivities = {
    SEL_COUNT: SEL_LEVELS.length,
    BOT_COUNT: BOT_LEVELS.length,
    BS_COUNT: BS_LEVELS.length,
    renderSelectorGame,
    renderBotMaze,
    renderBootstrapBuilder,
    renderFixPageGame,
  };
})();
