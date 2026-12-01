(() => {
  'use strict';

  const EX_KEY = 'webdev-g2-assessments-v1';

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

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(EX_KEY) || '{}'); } catch { return {}; }
  }
  function saveStore(s) {
    try { localStorage.setItem(EX_KEY, JSON.stringify(s)); } catch {}
  }

  // ==================== 1. SPOT & FIX THE BUG (8 LIVE DEBUG LABS) ====================
  const DEBUG_LABS = [
    {
      id: 'dbg1', unit: 9, title: 'Bug 1: z-index Is Ignored on Static Element',
      symptom: 'Badge should overlap the card with z-index: 10, but it stays hidden behind!',
      html: '<div class="wrap"><div class="badge">TOP</div><div class="box">Card</div></div>',
      css: '.wrap { position: relative; }\n.badge {\n  z-index: 10;\n  background: #04AA6D; color: #fff; padding: 6px 12px;\n}\n.box { position: relative; top: -18px; z-index: 2; background: #0f172a; color: #fff; padding: 18px; }',
      js: '', defaultTab: 'css',
      checks: ['.badge is positioned', 'z-index > 2'],
      hint: 'z-index only works on positioned elements! Add position: relative; to .badge.',
      solution: { css: '.wrap { position: relative; }\n.badge {\n  position: relative;\n  z-index: 10;\n  background: #04AA6D; color: #fff; padding: 6px 12px;\n}\n.box { position: relative; top: -18px; z-index: 2; background: #0f172a; color: #fff; padding: 18px; }' },
      verify: ({ doc, win }) => {
        const b = doc && doc.querySelector('.badge');
        const st = b && win.getComputedStyle(b);
        const c1 = !!(st && st.position !== 'static');
        const c2 = !!(st && parseInt(st.zIndex, 10) > 2);
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Bug fixed! Non-static position unlocked z-index.' : 'Set position: relative on .badge so z-index: 10 applies.' };
      },
    },
    {
      id: 'dbg2', unit: 9, title: 'Bug 2: Padding Causes Horizontal Box Overflow',
      symptom: 'The 100%-width box has padding: 20px and overflows its parent!',
      html: '<div class="parent"><div class="child">Fits cleanly?</div></div>',
      css: '.parent { width: 260px; border: 2px solid #0f172a; }\n.child {\n  width: 100%;\n  padding: 20px;\n  border: 4px solid #04AA6D;\n  background: #ecfdf5;\n}',
      js: '', defaultTab: 'css',
      checks: ['box-sizing: border-box', 'Total width == 256px'],
      hint: 'Add box-sizing: border-box; to .child so padding and border fit inside width: 100%.',
      solution: { css: '.parent { width: 260px; border: 2px solid #0f172a; }\n.child {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 20px;\n  border: 4px solid #04AA6D;\n  background: #ecfdf5;\n}' },
      verify: ({ doc, win }) => {
        const ch = doc && doc.querySelector('.child');
        const st = ch && win.getComputedStyle(ch);
        const c1 = !!(st && st.boxSizing === 'border-box');
        const c2 = !!(ch && ch.offsetWidth <= 260);
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Box fits cleanly without overflow!' : 'Add box-sizing: border-box to .child.' };
      },
    },
    {
      id: 'dbg3', unit: 10, title: 'Bug 3: Flexbox Navbar Stacked Vertically',
      symptom: 'Items inside .nav should sit horizontally in a row with space-between, not stacked!',
      html: '<nav class="nav"><b>Logo</b><div><a href="#">Docs</a> <a href="#">Labs</a></div></nav>',
      css: '.nav {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 12px; background: #0f172a; color: #fff;\n}\na { color: #38bdf8; margin-left: 10px; }',
      js: '', defaultTab: 'css',
      checks: ['flex-direction: row', 'justify-content: space-between'],
      hint: 'Change flex-direction: column; to flex-direction: row;.',
      solution: { css: '.nav {\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px; background: #0f172a; color: #fff;\n}\na { color: #38bdf8; margin-left: 10px; }' },
      verify: ({ doc, win }) => {
        const n = doc && doc.querySelector('.nav');
        const st = n && win.getComputedStyle(n);
        const c1 = !!(st && st.flexDirection === 'row');
        const c2 = !!(st && st.justifyContent === 'space-between');
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Flex axis fixed!' : 'Change flex-direction to row.' };
      },
    },
    {
      id: 'dbg4', unit: 10, title: 'Bug 4: CSS Grid Columns Never Render Side-by-Side',
      symptom: 'Three cards stay in 1 column because grid-template-columns is missing!',
      html: '<div class="cards"><div>1</div><div>2</div><div>3</div></div>',
      css: '.cards {\n  display: grid;\n  gap: 10px;\n}\n.cards div { padding: 14px; background: #ede9fe; text-align: center; font-weight: 700; }',
      js: '', defaultTab: 'css',
      checks: ['3 columns defined', 'Has gap'],
      hint: 'Add grid-template-columns: repeat(3, 1fr); inside .cards.',
      solution: { css: '.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n.cards div { padding: 14px; background: #ede9fe; text-align: center; font-weight: 700; }' },
      verify: ({ css, doc, win }) => {
        const g = doc && doc.querySelector('.cards');
        const cols = g ? win.getComputedStyle(g).gridTemplateColumns.trim().split(/\s+/).length : 0;
        const c1 = cols === 3;
        const c2 = /gap\s*:/.test(css);
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Grid renders 3 equal columns!' : 'Add grid-template-columns: repeat(3, 1fr).' };
      },
    },
    {
      id: 'dbg5', unit: 11, title: 'Bug 5: Assignment (=) Instead of Comparison (===)',
      symptom: 'Even when score is 40, the condition treats it as a passing score of 50!',
      html: '<p id="out"></p>',
      css: '',
      js: 'let score = 40;\nlet msg = "";\nif (score = 50) {\n  msg = "Passed (50)";\n} else {\n  msg = "Keep practicing";\n}\ndocument.getElementById("out").textContent = msg;\nconsole.log("Score is:", score, "| Msg:", msg);',
      showConsole: true, defaultTab: 'js',
      checks: ['Uses === or >=', 'Score remains 40', 'Output says Keep practicing'],
      hint: 'Replace if (score = 50) with if (score >= 50) or if (score === 50).',
      solution: { js: 'let score = 40;\nlet msg = "";\nif (score >= 50) {\n  msg = "Passed (50)";\n} else {\n  msg = "Keep practicing";\n}\ndocument.getElementById("out").textContent = msg;\nconsole.log("Score is:", score, "| Msg:", msg);' },
      verify: ({ js, doc }) => {
        const c1 = /===|>=/.test(js) && !/if\s*\(\s*score\s*=\s*50/.test(js);
        const txt = doc ? doc.getElementById('out')?.textContent : '';
        const c2 = txt === 'Keep practicing';
        return { ok: c1 && c2, checks: [c1, c2, c2], msg: c1 && c2 ? 'Condition bug squashed! = assigns, === compares.' : 'Replace = with >= or === in the if condition.' };
      },
    },
    {
      id: 'dbg6', unit: 11, title: 'Bug 6: Form Submit Reloads Page Before Showing Message',
      symptom: 'Submitting the form reloads the iframe instead of printing to #status!',
      html: '<form id="f"><input id="nm" value="Sara"><button type="submit">Save</button></form><p id="status"></p>',
      css: '',
      js: 'document.getElementById("f").addEventListener("submit", (e) => {\n  // Missing preventDefault()!\n  document.getElementById("status").textContent = "Saved " + document.getElementById("nm").value;\n});',
      showConsole: true, defaultTab: 'js',
      checks: ['Calls e.preventDefault()', 'Updates #status'],
      hint: 'Add e.preventDefault(); on the first line inside the submit callback.',
      solution: { js: 'document.getElementById("f").addEventListener("submit", (e) => {\n  e.preventDefault();\n  document.getElementById("status").textContent = "Saved " + document.getElementById("nm").value;\n  console.log("Saved without reload!");\n});' },
      verify: ({ js, doc }) => {
        const c1 = /\.preventDefault\s*\(\s*\)/.test(js);
        doc && doc.getElementById('f')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        const c2 = !!(doc && doc.getElementById('status')?.textContent.includes('Sara'));
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'preventDefault() stopped page reload cleanly!' : 'Call e.preventDefault() inside the submit listener.' };
      },
    },
    {
      id: 'dbg7', unit: 12, title: 'Bug 7: Bootstrap Columns Missing .row Wrapper',
      symptom: 'Two .col-6 columns stack vertically instead of sitting side-by-side!',
      bootstrap: true,
      html: '<div class="container p-2">\n  <div class="col-6 bg-primary text-white p-2">Left</div>\n  <div class="col-6 bg-success text-white p-2">Right</div>\n</div>',
      css: '', js: '', defaultTab: 'html',
      checks: ['Wrapped in .row', 'Has two .col-6'],
      hint: 'Wrap both <div class="col-6 ..."> inside <div class="row">...</div>.',
      solution: { html: '<div class="container p-2">\n  <div class="row">\n    <div class="col-6 bg-primary text-white p-2">Left</div>\n    <div class="col-6 bg-success text-white p-2">Right</div>\n  </div>\n</div>' },
      verify: ({ doc }) => {
        const c1 = !!(doc && doc.querySelector('.row'));
        const c2 = (doc ? doc.querySelectorAll('.row .col-6').length : 0) >= 2;
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Bootstrap Flexbox .row fixed the columns!' : 'Wrap both .col-6 divs inside <div class="row">.' };
      },
    },
    {
      id: 'dbg8', unit: 12, title: 'Bug 8: Bootstrap Modal Button Has Wrong Data API Attribute',
      symptom: 'Clicking the button does not open #infoModal because Bootstrap 5 uses data-bs-toggle!',
      bootstrap: true,
      html: '<button class="btn btn-primary" data-toggle="modal" data-target="#infoModal">Open Modal</button>\n<div class="modal fade" id="infoModal"><div class="modal-dialog"><div class="modal-content p-3">Modal Works!</div></div></div>',
      css: '', js: '', defaultTab: 'html',
      checks: ['Uses data-bs-toggle="modal"', 'Uses data-bs-target="#infoModal"'],
      hint: 'Bootstrap 5 renamed data-toggle to data-bs-toggle and data-target to data-bs-target.',
      solution: { html: '<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#infoModal">Open Modal</button>\n<div class="modal fade" id="infoModal"><div class="modal-dialog"><div class="modal-content p-3">Modal Works!</div></div></div>' },
      verify: ({ doc }) => {
        const btn = doc && doc.querySelector('button');
        const c1 = !!(btn && btn.getAttribute('data-bs-toggle') === 'modal');
        const c2 = !!(btn && btn.getAttribute('data-bs-target') === '#infoModal');
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Bootstrap 5 Data API attributes fixed!' : 'Update attributes to data-bs-toggle and data-bs-target.' };
      },
    },
  ];

  // ==================== 2. PREDICT THE OUTPUT (6 CHALLENGES) ====================
  const PREDICT_ITEMS = [
    {
      id: 'pr1', unit: 11,
      code: 'let a = "5";\nlet b = 2;\nconsole.log(a + b, a * b);',
      q: 'What does console.log print?',
      options: ['"7" 10', '"52" 10', '"52" "55"', '7 10'],
      answer: 1,
      why: 'In JS, + concatenates when one side is a string ("5" + 2 = "52"), whereas * converts to numbers ("5" * 2 = 10).',
    },
    {
      id: 'pr2', unit: 11,
      code: 'const nums = [10, 20, 30, 40];\nconst res = nums.filter(n => n > 15).map(n => n / 10);\nconsole.log(res);',
      q: 'What is the final logged array?',
      options: ['[1, 2, 3, 4]', '[2, 3, 4]', '[20, 30, 40]', '[10, 20]'],
      answer: 1,
      why: 'filter(n => n > 15) keeps [20, 30, 40], then map(n => n / 10) produces [2, 3, 4].',
    },
    {
      id: 'pr3', unit: 11,
      code: 'let x = 1;\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) continue;\n  if (i === 5) break;\n  x += i;\n}\nconsole.log(x);',
      q: 'What is the value of x?',
      options: ['8', '11', '12', '7'],
      answer: 0,
      why: 'Start x=1. i=1 -> x=2. i=2 -> x=4. i=3 skipped. i=4 -> x=8. i=5 breaks loop. Final x = 8.',
    },
    {
      id: 'pr4', unit: 11,
      code: 'const arr = ["A", "B"];\narr.push("C");\narr.shift();\nconsole.log(arr);',
      q: 'What does arr contain at the end?',
      options: ['["A", "B"]', '["B", "C"]', '["C"]', '["A", "C"]'],
      answer: 1,
      why: 'push("C") gives ["A", "B", "C"]; shift() removes the first element ("A"), leaving ["B", "C"].',
    },
    {
      id: 'pr5', unit: 9,
      code: '.card {\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #000;\n  box-sizing: border-box;\n}',
      q: 'What is the rendered outer width of .card (excluding margin)?',
      options: ['240px', '230px', '200px', '220px'],
      answer: 2,
      why: 'Because box-sizing: border-box includes padding and border inside width: 200px, total rendered width stays 200px.',
    },
    {
      id: 'pr6', unit: 10,
      code: '.grid {\n  display: grid;\n  width: 320px;\n  gap: 20px;\n  grid-template-columns: 1fr 2fr;\n}',
      q: 'How wide are the 1st and 2nd columns respectively?',
      options: ['100px and 200px', '106px and 213px', '110px and 220px', '160px and 160px'],
      answer: 0,
      why: 'Available track space = 320px - 20px gap = 300px. Split into 3 parts (1fr + 2fr): 100px and 200px.',
    },
  ];

  // ==================== 3. UNIT 9–12 MASTERY EXAMS (T/F + MATCHING) ====================
  const UNIT_EXAMS = {
    9: {
      title: 'Unit 9 Mastery Exam — HTML5 & CSS3 Foundations',
      outcomes: 'TPK 14 · TPK 15 · TPC 4.1',
      tf: [
        ['<!DOCTYPE html> tells the browser to render the document in HTML5 standards mode.', true],
        ['An element with position: static respects top, left, and z-index offsets.', false],
        ['An ID selector (#header) should uniquely identify one element per HTML page.', true],
        ['Semantic tags like <main>, <article>, and <nav> help SEO and screen readers.', true],
        ['CSS @media queries allow styles to change dynamically based on viewport width.', true],
      ],
      matchPairs: [
        ['colspan', 'Merges table cells horizontally across columns'],
        ['padding', 'Space inside the border around element content'],
        ['box-sizing: border-box', 'Keeps padding and border inside declared width'],
        ['<iframe title="...">', 'Embeds an external document or video inside a page'],
      ],
    },
    10: {
      title: 'Unit 10 Mastery Exam — Flexbox, Grid, Transforms & Hosting',
      outcomes: 'TPK 14 · TPC 4.1 · TPC 4.5',
      tf: [
        ['justify-content aligns items along the Flexbox Main Axis.', true],
        ['CSS Grid is strictly 1-dimensional and cannot control rows and columns together.', false],
        ['The fr unit distributes remaining Grid track space proportionally.', true],
        ['CSS Custom Properties are declared inside :root as --name and read with var(--name).', true],
        ['GitHub Pages can host static HTML, CSS, and JavaScript websites directly from a repository.', true],
      ],
      matchPairs: [
        ['flex-wrap: wrap', 'Allows flex items to move onto new lines when space runs out'],
        ['grid-template-areas', 'Names rectangular grid layout regions with string rows'],
        ['@keyframes', 'Defines multi-step CSS animations'],
        ['::before / ::after', 'Inserts generated CSS content with the content property'],
      ],
    },
    11: {
      title: 'Unit 11 Mastery Exam — JavaScript, DOM, ES6 & OOP',
      outcomes: 'TPK 20 · TPC 4.3 · TPC 4.6',
      tf: [
        ['Variables declared with const cannot be reassigned to a new value.', true],
        ['Strict equality (===) ignores data types and performs type coercion.', false],
        ['array.map() mutates the original array in place without returning a new array.', false],
        ['event.preventDefault() stops default browser actions such as form submission reload.', true],
        ['In ES6 OOP, a subclass uses extends and calls super() inside its constructor.', true],
      ],
      matchPairs: [
        ['textContent', 'Safely sets or reads plain text without parsing HTML'],
        ['classList.toggle()', 'Adds a class if missing or removes it if already present'],
        ['Array.filter()', 'Creates a new array with items passing a boolean test'],
        ['export / import', 'Shares functions and classes across ES6 modules'],
      ],
    },
    12: {
      title: 'Unit 12 Mastery Exam — Bootstrap 5 Responsive Framework',
      outcomes: 'TPK 14 · TPC 4.2 · PC 4.1',
      tf: [
        ['Bootstrap 5 uses a mobile-first 12-column grid built on Flexbox.', true],
        ['.container-fluid spans 100% of the viewport width at every breakpoint.', true],
        ['In Bootstrap 5, column classes like .col-md-6 work cleanly without a parent .row.', false],
        ['Data API attributes like data-bs-toggle="modal" work without writing custom JS.', true],
        ['The class .img-fluid makes an image scale responsively with max-width: 100%.', true],
      ],
      matchPairs: [
        ['.container', 'Responsive fixed-width centered wrapper'],
        ['.col-lg-3', 'Spans 3 of 12 columns (4 cards per row) on >=992px screens'],
        ['.btn-outline-primary', 'Creates a transparent bordered button with hover fill'],
        ['data-bs-dismiss="modal"', 'Closes an open Bootstrap 5 modal when clicked'],
      ],
    },
  };

  function renderExamsAndDebugPage(compInsts) {
    const store = loadStore();
    const wrap = el('div', 'wrap');
    let mode = 'exams'; // 'exams' | 'debug' | 'predict'
    let examUnit = 9;

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'ASSESSMENTS · DEBUGGING · OUTPUT PREDICTION'),
      el('h1', '', 'Exams, Bug Hunt & Predict Output'),
      el('p', 'lede', 'Test your mastery with Unit 9–12 Mastery Exams (True/False & Matching), fix 8 realistic HTML/CSS/JS/Bootstrap bugs live, and predict JavaScript & CSS outputs.'),
    ]);

    const modeSeg = el('div', 'seg');
    const host = el('div');

    function drawContent() {
      compInsts.forEach(c => c.cleanup());
      compInsts.length = 0;

      if (mode === 'debug') {
        const blocks = DEBUG_LABS.map(d => {
          const sec = el('section', 'block');
          const badge = el('span', `ft-badge ${store[d.id] ? 'done' : ''}`, store[d.id] ? '✓ Fixed' : `Unit ${d.unit} Bug`);
          sec.append(el('div', 'ft-head', [
            el('div', '', [el('div', 'kicker', `SPOT & FIX · UNIT ${d.unit}`), el('h2', '', d.title), el('p', 'sub small', d.symptom)]),
            badge,
          ]));
          const inst = window.LiveCompiler.createCompilerUI({
            kicker: `Debug Challenge · Unit ${d.unit}`,
            prompt: d.symptom,
            html: d.html, css: d.css, js: d.js,
            bootstrap: !!d.bootstrap, showConsole: !!d.showConsole, defaultTab: d.defaultTab,
            checks: d.checks, hint: d.hint, solution: d.solution,
            verify: (ctx) => {
              const res = d.verify(ctx);
              if (res && res.ok) {
                store[d.id] = true; saveStore(store);
                badge.className = 'ft-badge done'; badge.textContent = '✓ Fixed';
              }
              return res;
            },
          });
          compInsts.push(inst);
          sec.append(inst.el);
          return sec;
        });
        host.replaceChildren(...blocks);
        return;
      }

      if (mode === 'predict') {
        const blocks = PREDICT_ITEMS.map((item, idx) => {
          const box = el('div', 'q');
          box.append(
            el('div', 'qn', `PREDICT OUTPUT ${idx + 1} · UNIT ${item.unit}`),
            el('pre', 'vis-code-live', item.code),
            el('div', 'qt', item.q)
          );
          box.querySelector('.qt').style.marginTop = '10px';
          const opts = el('div', 'opts');
          const fb = el('div', 'fb');
          if (store[item.id]) {
            fb.className = 'fb show good';
            fb.textContent = `✓ ${item.why}`;
          }
          item.options.forEach((optTxt, oi) => {
            const b = el('button', 'opt mono', optTxt);
            b.type = 'button';
            if (store[item.id] && oi === item.answer) b.classList.add('right');
            b.onclick = () => {
              opts.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
              if (oi === item.answer) {
                b.classList.add('right');
                fb.className = 'fb show good';
                fb.textContent = `✓ Correct! ${item.why}`;
                store[item.id] = true; saveStore(store);
              } else {
                b.classList.add('wrong');
                fb.className = 'fb show bad';
                fb.textContent = '✗ Trace each line step by step and try again.';
              }
            };
            opts.append(b);
          });
          box.append(opts, fb);
          return box;
        });
        host.replaceChildren(el('section', 'block', [
          el('div', 'kicker', 'MENTAL TRACE PRACTICE'),
          el('h2', '', 'Predict the Code & Layout Output'),
          ...blocks,
        ]));
        return;
      }

      // UNIT MASTERY EXAMS
      const unitPicker = el('div', 'seg');
      unitPicker.style.marginTop = '14px';
      [9, 10, 11, 12].forEach(un => {
        const b = el('button', un === examUnit ? 'on' : '', `Unit ${un} Exam`);
        b.type = 'button';
        b.onclick = () => { examUnit = un; drawContent(); };
        unitPicker.append(b);
      });

      const ex = UNIT_EXAMS[examUnit];
      const examWrap = el('section', 'block');
      examWrap.append(
        el('div', 'kicker', ex.outcomes),
        el('h2', '', ex.title)
      );

      // Part A: True/False
      examWrap.append(el('h3', '', 'Part A · True or False'));
      ex.tf.forEach(([stmt, ans], ti) => {
        const k = `ex_${examUnit}_tf_${ti}`;
        const q = el('div', 'q', [el('div', 'qn', `TRUE / FALSE · ${ti + 1}`), el('div', 'qt', stmt)]);
        const row = el('div', 'tf-row');
        const fb = el('div', 'fb');
        if (store[k]) { fb.className = 'fb show good'; fb.textContent = `✓ Answer: ${ans ? 'True' : 'False'}`; }
        [true, false].forEach(v => {
          const b = el('button', 'opt', v ? 'True' : 'False');
          b.type = 'button';
          if (store[k] && v === ans) b.classList.add('right');
          b.onclick = () => {
            row.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
            if (v === ans) {
              b.classList.add('right'); fb.className = 'fb show good'; fb.textContent = '✓ Correct!';
              store[k] = true; saveStore(store);
            } else {
              b.classList.add('wrong'); fb.className = 'fb show bad'; fb.textContent = '✗ Not quite — review this unit concept.';
            }
          };
          row.append(b);
        });
        q.append(row, fb);
        examWrap.append(q);
      });

      // Part B: Concept Matching
      examWrap.append(el('h3', '', 'Part B · Match Each Concept to Its Role'));
      const mBox = el('div', 'q');
      const roles = ex.matchPairs.map(p => p[1]).slice().sort();
      const selects = [];
      ex.matchPairs.forEach(([term, expectedRole], mi) => {
        const row = el('div', 'match-row');
        const sel = document.createElement('select');
        sel.className = 'match-sel';
        sel.innerHTML = '<option value="">— select matching role —</option>' + roles.map(r => `<option>${r}</option>`).join('');
        const mark = el('span', 'match-mark');
        selects.push({ sel, expectedRole, mark });
        row.append(el('span', 'match-term mono', `${mi + 1}. ${term}`), sel, mark);
        mBox.append(row);
      });
      const checkMatchBtn = el('button', 'btn', 'Check Matches ✓');
      checkMatchBtn.type = 'button';
      checkMatchBtn.style.marginTop = '10px';
      const matchFb = el('div', 'fb');
      checkMatchBtn.onclick = () => {
        let right = 0;
        selects.forEach(({ sel, expectedRole, mark }) => {
          const ok = sel.value === expectedRole;
          if (ok) right++;
          mark.textContent = ok ? '✓' : `✗ -> ${expectedRole}`;
          mark.style.color = ok ? 'var(--green)' : 'var(--red)';
        });
        matchFb.className = `fb show ${right === selects.length ? 'good' : 'bad'}`;
        matchFb.textContent = `${right} / ${selects.length} matched correctly.`;
      };
      mBox.append(checkMatchBtn, matchFb);
      examWrap.append(mBox);

      host.replaceChildren(unitPicker, examWrap);
    }

    [['Unit Mastery Exams (4)', 'exams'], ['Spot & Fix the Bug (8)', 'debug'], ['Predict the Output (6)', 'predict']].forEach(([lbl, k]) => {
      const b = el('button', k === mode ? 'on' : '', lbl);
      b.type = 'button';
      b.onclick = () => {
        mode = k;
        modeSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawContent();
      };
      modeSeg.append(b);
    });
    modeSeg.style.marginTop = '14px';
    drawContent();

    wrap.append(hero, modeSeg, host, el('footer', '', 'Web & Programming Development · Grade 2 · Assessments & Debugging'));
    return wrap;
  }

  window.AssessmentsModule = {
    renderExamsAndDebugPage,
  };
})();
