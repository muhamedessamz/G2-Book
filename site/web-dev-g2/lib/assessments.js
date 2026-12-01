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

  function shuffleOrder(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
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
    {
      id: 'dbg9', unit: 9, title: 'Bug 9: Broken HTML Tag & Unclosed Anchor',
      symptom: 'The link swallows the paragraph below it because the closing </a> tag is missing!',
      html: '<p><a href="https://we.edu.eg">Visit WE Portal</p>\n<p class="after">This should be plain text, not inside the link.</p>',
      css: '', js: '', defaultTab: 'html',
      checks: ['.after is outside <a>', 'Has valid <a href>'],
      hint: 'Close the anchor tag with </a> right after "Visit WE Portal" before </p>.',
      solution: { html: '<p><a href="https://we.edu.eg">Visit WE Portal</a></p>\n<p class="after">This should be plain text, not inside the link.</p>' },
      verify: ({ doc }) => {
        const a = doc && doc.querySelector('a[href]');
        const after = doc && doc.querySelector('.after');
        const c1 = !!(a && after && !a.contains(after) && !after.closest('a'));
        const c2 = !!(a && a.textContent.includes('Visit WE Portal'));
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean! Closing </a> prevents the link from spilling downward.' : 'Add </a> before </p> so .after stays outside <a>.' };
      },
    },
    {
      id: 'dbg10', unit: 9, title: 'Bug 10: Specificity Override Conflict (.card p vs .note)',
      symptom: '.note wants teal (#0f766e), but .card p forces gray (#64748b)!',
      html: '<div class="card"><p class="note">Highlighted Notice</p></div>',
      css: '.card p { color: #64748b; }\n.note { color: #0f766e; }',
      js: '', defaultTab: 'css',
      checks: ['.note color is NOT gray'],
      hint: 'Match or beat .card p specificity by writing .card .note { color: #0f766e; }.',
      solution: { css: '.card p { color: #64748b; }\n.card .note { color: #0f766e; font-weight: 700; }' },
      verify: ({ doc, win }) => {
        const p = doc && doc.querySelector('.note');
        const col = p && win ? win.getComputedStyle(p).color : '';
        const ok = col && col !== 'rgb(100, 116, 139)';
        return { ok: !!ok, checks: [!!ok], msg: ok ? 'Specificity resolved cleanly!' : 'Override .card p using .card .note { color: #0f766e; }.' };
      },
    },
    {
      id: 'dbg11', unit: 9, title: 'Bug 11: Reversed Media Query Breakpoint',
      symptom: 'The rule uses min-width instead of max-width so narrow mobile rules fire on wide desktop!',
      html: '<div class="wrap"><div class="box">A</div><div class="box">B</div></div>',
      css: '.wrap { display: flex; gap: 8px; }\n.box { flex: 1; padding: 12px; background: #dbeafe; }\n@media (min-width: 560px) { .wrap { flex-direction: column; } }',
      js: '', defaultTab: 'css',
      checks: ['Uses @media (max-width: ...)', 'Stacks column inside max-width'],
      hint: 'Switch min-width to max-width: 560px inside @media.',
      solution: { css: '.wrap { display: flex; gap: 8px; }\n.box { flex: 1; padding: 12px; background: #dbeafe; }\n@media (max-width: 560px) { .wrap { flex-direction: column; } }' },
      verify: ({ css }) => {
        const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
        const c1 = /@media\s*\(\s*max-width\s*:/i.test(clean);
        const c2 = /flex-direction\s*:\s*column/i.test(clean);
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Media query fixed for mobile widths!' : 'Use @media (max-width: 560px) instead of min-width.' };
      },
    },
    {
      id: 'dbg12', unit: 9, title: 'Bug 12: Floated Sidebar Pulls Footer Beside It',
      symptom: 'The green footer sits cramped beside the floated sidebar instead of full-width underneath!',
      html: '<aside class="side">Sidebar</aside>\n<footer class="foot">Page Footer</footer>',
      css: '.side { float: left; width: 120px; padding: 16px; background: #fde68a; }\n.foot { padding: 12px; background: #bbf7d0; }',
      js: '', defaultTab: 'css',
      checks: ['.foot has clear: both'],
      hint: 'Add clear: both; to .foot.',
      solution: { css: '.side { float: left; width: 120px; padding: 16px; background: #fde68a; }\n.foot { clear: both; padding: 12px; background: #bbf7d0; }' },
      verify: ({ doc, win }) => {
        const f = doc && doc.querySelector('.foot');
        const c1 = !!(f && win && win.getComputedStyle(f).clear === 'both');
        return { ok: c1, checks: [c1], msg: c1 ? 'Footer cleared cleanly below the float!' : 'Add clear: both; to .foot.' };
      },
    },
    {
      id: 'dbg13', unit: 9, title: 'Bug 13: Radio Group Lets User Pick Multiple Answers',
      symptom: 'Both Morning and Evening radio buttons stay checked together because their names differ!',
      html: '<form>\n  <label><input type="radio" name="opt1" checked> Morning</label>\n  <label><input type="radio" name="opt2"> Evening</label>\n</form>',
      css: '', js: '', defaultTab: 'html',
      checks: ['At least 2 radios', 'All share same name'],
      hint: 'Give both <input type="radio"> tags the exact same name="shift".',
      solution: { html: '<form>\n  <label><input type="radio" name="shift" checked> Morning</label>\n  <label><input type="radio" name="shift"> Evening</label>\n</form>' },
      verify: ({ doc }) => {
        const rs = doc ? Array.from(doc.querySelectorAll('input[type="radio"]')) : [];
        const c1 = rs.length >= 2;
        const c2 = c1 && rs.every(r => r.name && r.name === rs[0].name);
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Shared radio name makes selection mutually exclusive!' : 'Give both radio inputs the exact same name attribute.' };
      },
    },
    {
      id: 'dbg14', unit: 10, title: 'Bug 14: Flexbox Items Overflow Instead of Wrapping',
      symptom: 'Four 140px boxes squish horizontally inside a 320px box instead of wrapping cleanly!',
      html: '<div class="row"><div>1</div><div>2</div><div>3</div><div>4</div></div>',
      css: '.row { display: flex; width: 300px; border: 2px solid #8b5cf6; padding: 6px; gap: 6px; }\n.row div { width: 120px; padding: 10px; background: #bfdbfe; text-align: center; }',
      js: '', defaultTab: 'css',
      checks: ['flex-wrap: wrap'],
      hint: 'Add flex-wrap: wrap; on .row.',
      solution: { css: '.row { display: flex; flex-wrap: wrap; width: 300px; border: 2px solid #8b5cf6; padding: 6px; gap: 6px; }\n.row div { width: 120px; padding: 10px; background: #bfdbfe; text-align: center; }' },
      verify: ({ doc, win }) => {
        const r = doc && doc.querySelector('.row');
        const ok = !!(r && win && win.getComputedStyle(r).flexWrap === 'wrap');
        return { ok, checks: [ok], msg: ok ? 'Items now wrap smoothly onto new flex lines!' : 'Set flex-wrap: wrap; on .row.' };
      },
    },
    {
      id: 'dbg15', unit: 10, title: 'Bug 15: CSS Transition Shows Zero Smoothness',
      symptom: 'Changing hover background snaps instantly because duration has no unit (0.3 instead of 0.3s)!',
      html: '<button class="cta">Hover Me</button>',
      css: '.cta { padding: 10px 20px; background: #2563eb; color: #fff; border: 0; transition: all 0.3; }\n.cta:hover { background: #16a34a; transform: scale(1.06); }',
      js: '', defaultTab: 'css',
      checks: ['Valid duration unit (s or ms)'],
      hint: 'Transitions need a time unit like 0.3s or 300ms.',
      solution: { css: '.cta { padding: 10px 20px; background: #2563eb; color: #fff; border: 0; border-radius: 8px; transition: all 0.3s ease; }\n.cta:hover { background: #16a34a; transform: scale(1.06); }' },
      verify: ({ css }) => {
        const ok = /transition\s*:[^;]*(0?\.\d+s|\d+m?s)/i.test(css);
        return { ok, checks: [ok], msg: ok ? 'Valid transition timing unit applied!' : 'Add a time unit like 0.3s to transition.' };
      },
    },
    {
      id: 'dbg16', unit: 10, title: 'Bug 16: Missing CSS Variable Double-Dash (--)',
      symptom: 'The variable in :root lacks `--`, so var(--accent) evaluates empty!',
      html: '<h2 class="brand">Themed Title</h2>',
      css: ':root { accent: #7c3aed; }\n.brand { color: var(--accent); }',
      js: '', defaultTab: 'css',
      checks: ['--accent defined in :root'],
      hint: 'Rename `accent: #7c3aed;` to `--accent: #7c3aed;`.',
      solution: { css: ':root { --accent: #7c3aed; }\n.brand { color: var(--accent); }' },
      verify: ({ doc, win }) => {
        const val = doc && win ? win.getComputedStyle(doc.documentElement).getPropertyValue('--accent').trim() : '';
        const ok = val.length > 0;
        return { ok, checks: [ok], msg: ok ? 'CSS custom property --accent active!' : 'Declare --accent inside :root.' };
      },
    },
    {
      id: 'dbg17', unit: 11, title: 'Bug 17: Const Variable Reassignment TypeError',
      symptom: 'Using `const` for a counter causes a TypeError when incrementing!',
      html: '<p id="cnt">0</p>',
      css: '',
      js: 'const hits = 0;\nhits = hits + 1;\ndocument.getElementById("cnt").textContent = hits;',
      showConsole: true, defaultTab: 'js',
      checks: ['Uses let hits', '#cnt displays 1'],
      hint: 'Change `const hits = 0;` to `let hits = 0;`.',
      solution: { js: 'let hits = 0;\nhits = hits + 1;\ndocument.getElementById("cnt").textContent = hits;\nconsole.log("Hits:", hits);' },
      verify: ({ js, doc }) => {
        const c1 = /\blet\s+hits\b/.test(js);
        const c2 = (doc ? doc.getElementById('cnt')?.textContent.trim() : '') === '1';
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Counter incremented cleanly with let!' : 'Change const to let for mutable variables.' };
      },
    },
    {
      id: 'dbg18', unit: 11, title: 'Bug 18: Passing # Hash into getElementById()',
      symptom: 'document.getElementById("#msg") returns null so text never updates!',
      html: '<p id="msg">Waiting...</p>',
      css: '',
      js: 'const el = document.getElementById("#msg");\nel.textContent = "Loaded!";',
      showConsole: true, defaultTab: 'js',
      checks: ['Removes # from getElementById', '#msg reads Loaded!'],
      hint: 'getElementById takes `"msg"` without `#` (only querySelector uses `#`).',
      solution: { js: 'const el = document.getElementById("msg");\nel.textContent = "Loaded!";' },
      verify: ({ doc }) => {
        const ok = (doc ? doc.getElementById('msg')?.textContent.trim() : '') === 'Loaded!';
        return { ok, checks: [ok], msg: ok ? 'DOM element updated cleanly!' : 'Pass "msg" (no #) to getElementById().' };
      },
    },
    {
      id: 'dbg19', unit: 11, title: 'Bug 19: Event Listener Calls Function Immediately',
      symptom: 'Because of `greet()` parentheses, the message prints before anyone clicks the button!',
      html: '<button id="go">Click</button><p id="out">Idle</p>',
      css: '',
      js: 'function greet() {\n  document.getElementById("out").textContent = "Clicked!";\n}\ndocument.getElementById("go").addEventListener("click", greet());',
      showConsole: true, defaultTab: 'js',
      checks: ['Starts as Idle', 'Updates to Clicked! on click'],
      hint: 'Remove `()` after greet -> pass function reference `greet` instead of calling it now!',
      solution: { js: 'function greet() {\n  document.getElementById("out").textContent = "Clicked!";\n}\ndocument.getElementById("go").addEventListener("click", greet);' },
      verify: ({ js, doc }) => {
        const out = doc && doc.getElementById('out');
        const btn = doc && doc.getElementById('go');
        if (!out || !btn) return { ok: false, checks: [false, false], msg: 'Missing elements.' };
        const c1 = !/addEventListener\([^,]+,\s*greet\s*\(\s*\)/.test(js) && out.textContent === 'Idle';
        btn.click();
        const c2 = out.textContent === 'Clicked!';
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Click triggers greet only when clicked!' : 'Pass `greet` without parentheses to addEventListener.' };
      },
    },
    {
      id: 'dbg20', unit: 11, title: 'Bug 20: Unintended Text Rendering as HTML (XSS Risk)',
      symptom: 'A user string `<b>Hi</b>` should display literally with textContent instead of rendering bold HTML!',
      html: '<div id="bio"></div>',
      css: '',
      js: 'const raw = "<b>User Input</b>";\ndocument.getElementById("bio").innerHTML = raw;',
      defaultTab: 'js',
      checks: ['Uses textContent', 'No <b> inside #bio'],
      hint: 'Switch `.innerHTML` to `.textContent`.',
      solution: { js: 'const raw = "<b>User Input</b>";\ndocument.getElementById("bio").textContent = raw;' },
      verify: ({ js, doc }) => {
        const c1 = /\.textContent\s*=/.test(js);
        const c2 = !!(doc && !doc.querySelector('#bio b') && (doc.getElementById('bio')?.textContent || '').includes('User Input'));
        return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Safe plain-text rendering with textContent!' : 'Replace innerHTML with textContent.' };
      },
    },
    {
      id: 'dbg21', unit: 12, title: 'Bug 21: Bootstrap Columns Exceed 12 Per Row',
      symptom: 'Two `.col-7` columns add up to 14, wrapping the 2nd column onto a second line!',
      bootstrap: true,
      html: '<div class="container p-2"><div class="row g-2">\n  <div class="col-7 bg-primary text-white p-2">Col A</div>\n  <div class="col-7 bg-success text-white p-2">Col B</div>\n</div></div>',
      css: '', js: '', defaultTab: 'html',
      checks: ['Columns sum <= 12'],
      hint: 'Update columns to `.col-6` and `.col-6` (6 + 6 = 12) so they fit on one row!',
      solution: { html: '<div class="container p-2"><div class="row g-2">\n  <div class="col-6 bg-primary text-white p-2">Col A</div>\n  <div class="col-6 bg-success text-white p-2">Col B</div>\n</div></div>' },
      verify: ({ doc }) => {
        const c = doc ? doc.querySelectorAll('.row .col-6, .row .col-5, .row .col-4').length >= 2 : false;
        const bad = doc ? doc.querySelectorAll('.row .col-7').length >= 2 : true;
        const ok = c && !bad;
        return { ok, checks: [ok], msg: ok ? 'Columns fit cleanly within the 12-track row!' : 'Keep column sizes summing to 12 (e.g. two .col-6).' };
      },
    },
    {
      id: 'dbg22', unit: 12, title: 'Bug 22: Accordion Targets Wrong Panel ID',
      symptom: 'Clicking the Accordion header does nothing because data-bs-target does not match `#ans1`!',
      bootstrap: true,
      html: '<div class="accordion" id="acc"><div class="accordion-item">\n  <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#wrongId">Question 1</button></h2>\n  <div id="ans1" class="accordion-collapse collapse"><div class="accordion-body">Answer inside!</div></div>\n</div></div>',
      css: '', js: '', defaultTab: 'html',
      checks: ['data-bs-target="#ans1"'],
      hint: 'Change `data-bs-target="#wrongId"` to `data-bs-target="#ans1"`.',
      solution: { html: '<div class="accordion" id="acc"><div class="accordion-item">\n  <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#ans1">Question 1</button></h2>\n  <div id="ans1" class="accordion-collapse collapse"><div class="accordion-body">Answer inside!</div></div>\n</div></div>' },
      verify: ({ doc }) => {
        const btn = doc && doc.querySelector('[data-bs-toggle="collapse"]');
        const ok = !!(btn && btn.getAttribute('data-bs-target') === '#ans1');
        return { ok, checks: [ok], msg: ok ? 'Accordion button now opens #ans1 cleanly!' : 'Match data-bs-target="#ans1" to the collapse panel id.' };
      },
    },
  ];

  // ==================== 2. PREDICT THE OUTPUT (20 CHALLENGES) ====================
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
    {
      id: 'pr7', unit: 9,
      code: '.box {\n  width: 150px;\n  padding: 10px 20px;\n  border: 2px solid navy;\n  /* default box-sizing: content-box */\n}',
      q: 'What is the rendered total width of .box under content-box?',
      options: ['150px', '174px', '194px', '214px'],
      answer: 2,
      why: 'width 150 + left/right padding (20 + 20 = 40) + left/right border (2 + 2 = 4) = 194px.',
    },
    {
      id: 'pr8', unit: 9,
      code: '/* CSS applied to <div class="hero"><p id="lead" class="txt">Hi</p></div> */\n.hero p { color: green; }\n#lead { color: blue; }\np.txt { color: red; }',
      q: 'What text color appears on #lead?',
      options: ['green', 'blue', 'red', 'black'],
      answer: 1,
      why: 'An ID selector (#lead) has higher CSS specificity than class + element combinations.',
    },
    {
      id: 'pr9', unit: 10,
      code: '.row {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n}',
      q: 'In this column container, which direction does justify-content push the items?',
      options: ['Vertically to the bottom', 'Horizontally to the right', 'Horizontally centered', 'Stacks items backward diagonally'],
      answer: 0,
      why: 'When flex-direction is column, the Main Axis runs vertically top-to-bottom, so justify-content aligns vertically.',
    },
    {
      id: 'pr10', unit: 10,
      code: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 100px);\n}\n.item1 { grid-column: 1 / 3; }',
      q: 'How many columns wide does .item1 stretch across?',
      options: ['1 column (100px)', '2 columns (200px)', '3 columns (300px)', '4 columns (400px)'],
      answer: 1,
      why: 'Lines 1 / 3 span from column line 1 to line 3 (tracks 1 and 2 = 2 columns).',
    },
    {
      id: 'pr11', unit: 10,
      code: 'div + p { color: orange; }\n/* HTML: <section><div>A</div><p>P1</p><p>P2</p></section> */',
      q: 'Which paragraph(s) turn orange?',
      options: ['Only P1', 'Only P2', 'Both P1 and P2', 'Neither paragraph'],
      answer: 0,
      why: 'The adjacent sibling combinator (+) matches ONLY the immediate next sibling element (P1).',
    },
    {
      id: 'pr12', unit: 11,
      code: 'console.log(5 == "5", 5 === "5");',
      q: 'What boolean values are printed?',
      options: ['true true', 'true false', 'false true', 'false false'],
      answer: 1,
      why: 'Loose == coerces "5" to number 5 (true), whereas strict === compares both type and value (false).',
    },
    {
      id: 'pr13', unit: 11,
      code: 'const scores = [10, 20, 30];\nconst sum = scores.reduce((acc, n) => acc + n, 100);\nconsole.log(sum);',
      q: 'What does console.log(sum) output?',
      options: ['60', '100', '160', '[110, 120, 130]'],
      answer: 2,
      why: 'Initial accumulator is 100, then 100 + 10 + 20 + 30 = 160.',
    },
    {
      id: 'pr14', unit: 11,
      code: 'let name = "Nour";\nfunction test() {\n  let name = "Omar";\n  return name;\n}\nconsole.log(test(), name);',
      q: 'What is logged to the console?',
      options: ['"Omar" "Omar"', '"Nour" "Omar"', '"Omar" "Nour"', '"Nour" "Nour"'],
      answer: 2,
      why: 'Inside test(), local let name shadows the outer variable without modifying outer name ("Nour").',
    },
    {
      id: 'pr15', unit: 11,
      code: 'const a = ["HTML", "CSS", "JS", "PHP"];\na.splice(1, 2, "React");\nconsole.log(a);',
      q: 'What does array a hold after splice()?',
      options: ['["HTML", "React", "PHP"]', '["HTML", "CSS", "React"]', '["React", "JS", "PHP"]', '["HTML", "React", "CSS", "JS", "PHP"]'],
      answer: 0,
      why: 'splice(1, 2, "React") starts at index 1, removes 2 elements ("CSS", "JS"), and inserts "React".',
    },
    {
      id: 'pr16', unit: 11,
      code: 'const obj = { track: "Web", grade: 2 };\nconst s = JSON.stringify(obj);\nconsole.log(typeof s);',
      q: 'What does typeof s return?',
      options: ['"object"', '"string"', '"json"', '"array"'],
      answer: 1,
      why: 'JSON.stringify() serializes a JavaScript object into a JSON string.',
    },
    {
      id: 'pr17', unit: 11,
      code: 'const el = document.createElement("p");\nel.textContent = "<em>Hi</em>";\nconsole.log(el.innerHTML);',
      q: 'What is printed for el.innerHTML?',
      options: ['"<em>Hi</em>"', '"&lt;em&gt;Hi&lt;/em&gt;"', '"Hi"', '""'],
      answer: 1,
      why: 'Assigning via textContent escapes angle brackets as entities (&lt;em&gt;) so raw tags appear as plain text.',
    },
    {
      id: 'pr18', unit: 12,
      code: '<div class="row">\n  <div class="col-12 col-md-4 col-lg-3">Card</div>\n  <!-- Repeated 4 times, viewed at 1050px Desktop -->\n</div>',
      q: 'At 1050px screen width, how many cards sit per row?',
      options: ['1 card per row', '3 cards per row', '4 cards per row', '12 cards per row'],
      answer: 2,
      why: 'At 1050px (>=992px), .col-lg-3 applies: 12 / 3 = 4 cards side-by-side.',
    },
    {
      id: 'pr19', unit: 12,
      code: '<div class="row">\n  <div class="col-md-6 offset-md-3">Centered</div>\n</div>',
      q: 'At 800px width, how many empty grid columns appear to the right of the centered box?',
      options: ['0 columns', '3 columns', '6 columns', '9 columns'],
      answer: 1,
      why: '3 offset left + 6 width = 9 used out of 12, leaving 3 symmetric columns on the right.',
    },
    {
      id: 'pr20', unit: 12,
      code: '<div class="row">\n  <div class="col-6 order-2">First HTML</div>\n  <div class="col-6 order-1">Second HTML</div>\n</div>',
      q: 'Which column visually renders on the LEFT?',
      options: ['First HTML', 'Second HTML', 'Both stack vertically', 'Neither renders'],
      answer: 1,
      why: 'Lower order number renders earlier: order-1 moves Second HTML to the left side.',
    },
  ];

  // ==================== 3. UNIT 9–12 MASTERY EXAMS (BALANCED T/F + MATCHING + MCQS) ====================
  const UNIT_EXAMS = {
    9: {
      title: 'Unit 9 Mastery Exam — HTML5 & CSS3 Foundations',
      outcomes: 'TPK 14 · TPK 15 · TPC 4.1',
      tf: [
        ['<!DOCTYPE html> tells the browser to render the document in HTML5 standards mode.', true],
        ['An element with position: static respects top, left, and z-index offsets.', false],
        ['An ID selector (#header) is meant to be reused on dozens of elements on the same page.', false],
        ['Semantic tags like <main>, <article>, and <nav> help SEO and screen readers.', true],
        ['CSS @media queries allow styles to change dynamically based on viewport width.', true],
        ['Using padding: 0 auto centers a fixed-width block horizontally.', false],
      ],
      matchPairs: [
        ['colspan', 'Merges table cells horizontally across columns'],
        ['padding', 'Space inside the border around element content'],
        ['box-sizing: border-box', 'Keeps padding and border inside declared width'],
        ['<iframe title="...">', 'Embeds an external document or video inside a page'],
        ['clear: both', 'Forces an element below earlier left/right floated blocks'],
      ],
      mcqs: [
        { q: 'Which section of an HTML5 page holds `<meta charset="UTF-8">` and `<title>`?', options: ['`<head>`', '`<body>`', '`<footer>`', '`<nav>`'], answer: 0, why: 'Page metadata stays inside `<head>`.' },
        { q: 'Which `<video>` attribute allows modern browsers to autoplay reliably without blocking sound?', options: ['`loop`', '`muted`', '`placeholder`', '`border`'], answer: 1, why: 'Browsers permit autoplay cleanly when `muted` is present.' },
        { q: 'Which `background-size` scales an image until it covers the full box with zero empty edges?', options: ['`contain`', '`no-repeat`', '`cover`', '`scroll`'], answer: 2, why: '`cover` fills every pixel of the container cleanly.' },
        { q: 'Which planning diagram traces visitor navigation steps from landing page to checkout?', options: ['Wireframe', 'User Flow', 'Domain Registrar', 'CSS Reset'], answer: 1, why: 'User Flow plans the step-by-step path visitors follow.' },
        { q: 'Which tag draws a horizontal dividing line without needing a closing tag?', options: ['`<line>`', '`<br>`', '`<hr>`', '`<del>`'], answer: 2, why: '`<hr>` creates a horizontal rule.' },
        { q: 'Which `margin` value represents the LEFT edge in `margin: 10px 20px 30px 40px;`?', options: ['`10px`', '`20px`', '`30px`', '`40px`'], answer: 3, why: 'Clockwise order: Top (`10px`), Right (`20px`), Bottom (`30px`), Left (`40px`).' },
        { q: 'When clicking an internal anchor `<a href="#faq">`, what attribute must exist on the destination section?', options: ['`class="faq"`', '`name="faq"`', '`id="faq"`', '`src="faq"`'], answer: 2, why: '`#faq` jumps directly to the unique `id="faq"` target.' },
        { q: 'Which Chrome DevTools panel displays final resolved CSS pixel measurements after inheritance?', options: ['Network', 'Computed Styles', 'Local Storage', 'Audio'], answer: 1, why: 'Computed Styles reveals every final calculated property.' },
      ],
      fills: [
        { q: 'Complete the HTML5 doctype declaration at line 1:', code: '<!________ html>', answer: 'DOCTYPE', accepts: ['doctype'], why: '`<!DOCTYPE html>` puts every browser in modern HTML5 standards mode.' },
        { q: 'Make padding & border stay inside `width: 300px`:', code: '.card { width: 300px; padding: 20px; box-sizing: ________; }', answer: 'border-box', why: '`box-sizing: border-box` prevents padding from inflating element width.' },
        { q: 'Attach an external stylesheet safely inside `<head>`:', code: '<link rel="________" href="style.css">', answer: 'stylesheet', why: '`rel="stylesheet"` loads external CSS rules.' },
      ],
    },
    10: {
      title: 'Unit 10 Mastery Exam — Flexbox, Grid, Transforms & Hosting',
      outcomes: 'TPK 14 · TPC 4.1 · TPC 4.5',
      tf: [
        ['justify-content aligns items along the Flexbox Main Axis.', true],
        ['CSS Grid is strictly 1-dimensional and cannot control rows and columns together.', false],
        ['The fr unit distributes remaining Grid track space proportionally.', true],
        ['CSS Variables declared with :root --name can only be read inside JavaScript, never in CSS.', false],
        ['GitHub Pages can host static HTML, CSS, and JavaScript websites directly from a repository.', true],
        ['In Flexbox, setting order: -1 moves the actual HTML tag earlier inside the DOM tree.', false],
      ],
      matchPairs: [
        ['flex-wrap: wrap', 'Allows flex items to move onto new lines when space runs out'],
        ['grid-template-areas', 'Names rectangular grid layout regions with string rows'],
        ['@keyframes', 'Defines multi-step CSS animations'],
        ['::before / ::after', 'Inserts generated CSS content with the content property'],
        ['minmax(180px, 1fr)', 'Sets a flexible minimum width floor and equal growth cap'],
      ],
      mcqs: [
        { q: 'Which Grid value automatically fits as many columns as space allows while expanding remaining items?', options: ['`auto-fit`', '`space-around`', '`stretch`', '`inline-grid`'], answer: 0, why: '`auto-fit` collapses empty tracks so filled cards stretch cleanly.' },
        { q: 'Which CSS combinator matches ONLY direct children one nesting level down?', options: ['Space (`div p`)', '`>` (`ul > li`)', '`+` (`h1 + p`)', '`~` (`h1 ~ p`)'], answer: 1, why: 'Child combinator `>` stops after immediate children.' },
        { q: 'Which CSS pseudo-class activates while the visitor holds the pointer/keyboard click down on a button?', options: ['`:hover`', '`:active`', '`:first-child`', '`::before`'], answer: 1, why: '`:active` styles the pressed state.' },
        { q: 'In shorthand `flex: 2 0 180px;`, what does `0` configure?', options: ['`flex-grow`', '`flex-shrink`', '`flex-basis`', '`order`'], answer: 1, why: 'Shorthand order is always `grow shrink basis`.' },
        { q: 'Which `git` command creates a local copy of a remote GitHub repository onto your laptop?', options: ['`git fork`', '`git clone`', '`git merge`', '`git branch -d`'], answer: 1, why: '`git clone URL` downloads the repo locally.' },
        { q: 'What is REQUIRED inside CSS `::before` or `::after` so the pseudo-element renders?', options: ['`display: flex;`', '`content: "";`', '`position: fixed;`', '`clear: both;`'], answer: 1, why: 'Without `content`, pseudo-elements never appear.' },
        { q: 'How many grid lines exist in a 4-column CSS Grid layout?', options: ['3 lines', '4 lines', '5 lines', '8 lines'], answer: 2, why: '4 tracks have 5 boundary lines numbered 1 through 5.' },
        { q: 'Which CSS keyword overrides cascade specificity conflicts immediately (use sparingly)?', options: ['`!important`', '`var(--force)`', '`z-index: top`', '`content: force`'], answer: 0, why: '`!important` elevates a single declaration above normal specificity.' },
      ],
      fills: [
        { q: 'Center flex items vertically along the Cross Axis (when direction is row):', code: '.nav { display: flex; align-items: ________; }', answer: 'center', why: '`align-items: center` aligns items along the cross axis.' },
        { q: 'Create 3 equal responsive grid columns:', code: '.gallery { display: grid; grid-template-columns: ________; }', answer: 'repeat(3, 1fr)', accepts: ['repeat(3,1fr)', 'repeat(3, 1fr)'], why: '`repeat(3, 1fr)` builds 3 proportional flexible columns.' },
        { q: 'Read a CSS variable declared in `:root`:', code: 'color: ________(--accent);', answer: 'var', why: 'CSS variables are referenced with `var(--name)`.' },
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
        ['getElementById("#header") requires a # hash before the ID string.', false],
      ],
      matchPairs: [
        ['textContent', 'Safely sets or reads plain text without parsing HTML'],
        ['classList.toggle()', 'Adds a class if missing or removes it if already present'],
        ['Array.filter()', 'Creates a new array with items passing a boolean test'],
        ['export / import', 'Shares functions and classes across ES6 modules'],
        ['JSON.parse()', 'Converts a JSON text string back into a JS object'],
      ],
      mcqs: [
        { q: 'What does `typeof [1, 2, 3]` return in JavaScript?', options: ['`"array"`', '`"list"`', '`"object"`', '`"undefined"`'], answer: 2, why: 'In JavaScript, arrays are special objects (`typeof [] === "object"`); use `Array.isArray()`.' },
        { q: 'Which loop always executes its body at least ONCE before checking the condition?', options: ['`for`', '`while`', '`do...while`', '`for...of`'], answer: 2, why: '`do...while` evaluates the condition after the first iteration.' },
        { q: 'Which array method returns the FIRST item matching a test callback (or `undefined`)?', options: ['`.filter()`', '`.find()`', '`.map()`', '`.reduce()`'], answer: 1, why: '`.find()` returns the first match element rather than a new array.' },
        { q: 'Which method merges two arrays cleanly into a new array without mutating the originals?', options: ['`.push()`', '`.concat()`', '`.pop()`', '`.shift()`'], answer: 1, why: '`.concat()` joins arrays immutably into a new array.' },
        { q: 'How can `removeEventListener("click", handler)` cleanly detach a click listener later?', options: ['Pass an anonymous arrow function twice', 'Pass the exact same named `handler` function reference', 'Call `preventDefault()`', 'Set `disabled = false`'], answer: 1, why: 'Event removal matches function identity by reference.' },
        { q: 'Which event method prevents a child click from triggering parent element listeners upward?', options: ['`event.stopPropagation()`', '`event.preventDefault()`', '`event.target.blur()`', '`classList.remove()`'], answer: 0, why: '`stopPropagation()` halts DOM event bubbling up ancestor nodes.' },
        { q: 'What does `[10, 20, 30].splice(1, 1, 99)` leave inside the original array?', options: ['`[10, 99, 30]`', '`[99, 20, 30]`', '`[10, 20, 99]`', '`[10, 30]`'], answer: 0, why: 'Replaces 1 element at index 1 (`20`) with `99`.' },
        { q: 'Why are ES6 Template Literals (backticks) useful when rendering DOM HTML or console messages?', options: ['They avoid manual `+` string concatenation via `${expr}` interpolation', 'They replace CSS stylesheets', 'They work only inside CSS files', 'They freeze arrays automatically'], answer: 0, why: 'Backtick strings support clean multi-line strings and `${variable}` expressions.' },
      ],
      fills: [
        { q: 'Compare both value AND type cleanly in JS:', code: 'if (score ________ 100) { console.log("Max"); }', answer: '===', why: '`===` performs strict equality comparison without type coercion.' },
        { q: 'Prevent form submission from reloading the page:', code: 'form.addEventListener("submit", (e) => { e.________(); });', answer: 'preventDefault', why: '`e.preventDefault()` cancels the default HTML form reload.' },
        { q: 'Create a transformed array without mutating the original array:', code: 'const doubled = nums.________(n => n * 2);', answer: 'map', why: '`.map()` returns a brand-new array of transformed elements.' },
      ],
    },
    12: {
      title: 'Unit 12 Mastery Exam — Bootstrap 5 Responsive Framework',
      outcomes: 'TPK 14 · TPC 4.2 · PC 4.1',
      tf: [
        ['Bootstrap 5 uses a mobile-first 12-column grid built on Flexbox.', true],
        ['.container-fluid spans 100% of the viewport width at every breakpoint.', true],
        ['In Bootstrap 5, column classes like .col-md-6 work cleanly without a parent .row.', false],
        ['Bootstrap 5 still requires importing the external jQuery library before its plugins work.', false],
        ['The class .img-fluid makes an image scale responsively with max-width: 100%.', true],
        ['Adding data-bs-toggle="modal" requires writing custom click JS just to open a basic modal.', false],
      ],
      matchPairs: [
        ['.container', 'Responsive fixed-width centered wrapper'],
        ['.col-lg-3', 'Spans 3 of 12 columns (4 cards per row) on >=992px screens'],
        ['.btn-outline-primary', 'Creates a transparent bordered button with hover fill'],
        ['data-bs-dismiss="modal"', 'Closes an open Bootstrap 5 modal when clicked'],
        ['.offset-md-3', 'Pushes a column right by 3 empty tracks on >=768px screens'],
      ],
      mcqs: [
        { q: 'What was Bootstrap originally named when created internally at Twitter in 2010?', options: ['Twitter Blueprint', 'Twitter React', 'GridEngine 1', 'Foundation UI'], answer: 0, why: 'Mark Otto and Jacob Thornton initially created Twitter Blueprint.' },
        { q: 'Which breakpoint infix targets screens `>= 768px` such as tablets?', options: ['`sm`', '`md`', '`lg`', '`xxl`'], answer: 1, why: '`sm >= 576px`, `md >= 768px`, `lg >= 992px`, `xl >= 1200px`, `xxl >= 1400px`.' },
        { q: 'What is the minimum JavaScript file needed for Bootstrap 5 Dropdowns, Tooltips, and Modals?', options: ['`jquery.min.js`', '`bootstrap.bundle.min.js` (includes Popper)', '`react-dom.js`', '`reset.css`'], answer: 1, why: 'Bootstrap 5 removed jQuery and ships `bootstrap.bundle.min.js` with Popper bundled.' },
        { q: 'Which class applies Bootstrap styling and 100% responsive input width to an `<input type="email">`?', options: ['`.form-control`', '`.form-label`', '`.list-group`', '`.btn-primary`'], answer: 0, why: '`.form-control` styles text/email/password inputs and textareas.' },
        { q: 'In a Bootstrap `.card`, which class wraps the main padded title, text paragraph, and CTA button?', options: ['`.card-body`', '`.table-body`', '`.modal-content`', '`.navbar-nav`'], answer: 0, why: '`.card-body` adds internal spacing inside `.card`.' },
        { q: 'When nesting a new `.row` inside a `.col-md-8` column, how many sub-columns exist inside the nested row?', options: ['8 columns', '12 columns', '4 columns', '6 columns'], answer: 1, why: 'Every `.row` resets to a fresh 12-column Flexbox track grid.' },
        { q: 'How do Bootstrap 5 Data API attributes connect a toggle button to `#faqModal`?', options: ['`data-bs-toggle="modal"` + `data-bs-target="#faqModal"`', '`data-toggle="modal"` + `href="faqModal"`', '`id="modal"` only', '`onclick="css()"`'], answer: 0, why: 'Bootstrap 5 prefixes Data API attributes with `data-bs-*`.' },
        { q: 'How do two `<div class="col-md-6">` boxes behave on a `390px` smartphone?', options: ['Stacked vertically at full 100% width each', 'Squeezed 50/50 side-by-side', 'Hidden with `display: none`', 'Overflowing right off screen'], answer: 0, why: 'Below `768px` (`md`), `.col-md-6` falls back to 100% full-width vertical stacking.' },
      ],
      fills: [
        { q: 'Wrap columns in Bootstrap Flexbox track wrapper:', code: '<div class="container"><div class="________"><div class="col-md-6">A</div></div></div>', answer: 'row', why: '`.col-*` classes must always be direct children of `.row`.' },
        { q: 'Fix Bootstrap 5 modal trigger attribute:', code: '<button data-________-toggle="modal" data-bs-target="#m">Open</button>', answer: 'bs', why: 'Bootstrap 5 namespaced all Data API attributes with `data-bs-*`.' },
        { q: 'Ensure an image never overflows its responsive Bootstrap card:', code: '<img src="pic.jpg" class="________" alt="Demo">', answer: 'img-fluid', why: '`.img-fluid` applies `max-width: 100%; height: auto;`.' },
      ],
    },
  };

  function renderExamsAndDebugPage(compInsts) {
    const wrap = el('div', 'wrap');
    let mode = 'exams'; // 'exams' | 'debug' | 'predict' | 'assign'
    let examUnit = 9;

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'PRACTICE EXAMS · DEBUGGING · OUTPUT PREDICTION'),
      el('h1', '', 'Exams, Bug Hunt & Predict Output'),
      el('p', 'lede', 'Practice with Unit 9–12 True/False & Matching checks, fix realistic HTML/CSS/JS/Bootstrap bugs live, and trace JavaScript & CSS outputs.'),
    ]);

    const modeSeg = el('div', 'seg seg-tabs');
    const host = el('div');

    function drawContent() {
      compInsts.forEach(c => c.cleanup());
      compInsts.length = 0;

      if (mode === 'assign') {
        const blocks = UNIT_ASSIGNMENTS.map(a => {
          const sec = el('section', 'block');
          sec.append(el('div', 'ft-head', [
            el('div', '', [el('div', 'kicker', `UNIT ${a.unit} ASSIGNMENT · ELZERO-STYLE PRACTICE`), el('h2', '', a.title), el('p', 'sub small', a.prompt)]),
            el('span', 'ft-badge', `Unit ${a.unit}`),
          ]));
          const inst = window.LiveCompiler.createCompilerUI({
            kicker: `Assignment · Unit ${a.unit}`,
            prompt: a.prompt,
            html: a.html, css: a.css, js: a.js,
            bootstrap: !!a.bootstrap, showConsole: !!a.showConsole, defaultTab: a.defaultTab,
            checks: a.checks, hint: a.hint, solution: a.solution, verify: a.verify,
          });
          compInsts.push(inst);
          sec.append(inst.el);
          return sec;
        });
        host.replaceChildren(...blocks);
        return;
      }

      if (mode === 'debug') {
        const blocks = DEBUG_LABS.map(d => {
          const sec = el('section', 'block');
          const badge = el('span', 'ft-badge', `Unit ${d.unit} Bug`);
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
            verify: d.verify,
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
          fb.setAttribute('role', 'status');
          const order = shuffleOrder(item.options.length);
          order.forEach(origIdx => {
            const b = el('button', 'opt mono', item.options[origIdx]);
            b.type = 'button';
            b.onclick = () => {
              opts.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
              if (origIdx === item.answer) {
                b.classList.add('right');
                fb.className = 'fb show good';
                fb.textContent = `✓ Correct! ${item.why}`;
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
        const b = el('button', un === examUnit ? 'on' : '', `Unit ${un} Practice`);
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

      // Part A: True/False (randomized order)
      examWrap.append(el('h3', '', 'Part A · True or False'));
      shuffleOrder(ex.tf.length).forEach((origIdx, ti) => {
        const [stmt, ans] = ex.tf[origIdx];
        const q = el('div', 'q', [el('div', 'qn', `TRUE / FALSE · ${ti + 1}`), el('div', 'qt', stmt)]);
        const row = el('div', 'tf-row');
        const fb = el('div', 'fb');
        fb.setAttribute('role', 'status');
        [true, false].forEach(v => {
          const b = el('button', 'opt', v ? 'True' : 'False');
          b.type = 'button';
          b.onclick = () => {
            row.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
            if (v === ans) {
              b.classList.add('right'); fb.className = 'fb show good'; fb.textContent = '✓ Correct!';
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
      shuffleOrder(ex.matchPairs.length).forEach((origIdx, mi) => {
        const [term, expectedRole] = ex.matchPairs[origIdx];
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
      matchFb.setAttribute('role', 'status');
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

      // Part C: Randomized Unit Multiple Choice
      if (ex.mcqs && ex.mcqs.length) {
        examWrap.append(el('h3', '', 'Part C · Multiple Choice Mastery'));
        shuffleOrder(ex.mcqs.length).forEach((origQIdx, qi) => {
          const qObj = ex.mcqs[origQIdx];
          const qCard = el('div', 'q', [el('div', 'qn', `MCQ · ${qi + 1}`), el('div', 'qt', qObj.q)]);
          const opts = el('div', 'opts');
          const fb = el('div', 'fb');
          fb.setAttribute('role', 'status');
          const exBtn = el('button', 'opt-explain-btn', 'Explain it to me');
          exBtn.type = 'button';
          exBtn.onclick = () => { fb.className = 'fb show good'; fb.textContent = qObj.why; };
          shuffleOrder(qObj.options.length).forEach(origOpt => {
            const ob = el('button', 'opt', qObj.options[origOpt]);
            ob.type = 'button';
            ob.onclick = () => {
              opts.querySelectorAll('.opt').forEach(x => x.classList.remove('right', 'wrong'));
              if (origOpt === qObj.answer) {
                ob.classList.add('right'); fb.className = 'fb show good'; fb.textContent = `✓ ${qObj.why}`;
              } else {
                ob.classList.add('wrong'); fb.className = 'fb show bad'; fb.textContent = '✗ Try another option or click "Explain it to me".';
              }
            };
            opts.append(ob);
          });
          qCard.append(opts, exBtn, fb);
          examWrap.append(qCard);
        });
      }

      // Part D: Complete the Code
      if (ex.fills && ex.fills.length) {
        examWrap.append(el('h3', '', 'Part D · Complete the Syntax'));
        ex.fills.forEach((fq, fi) => {
          const card = el('div', 'q', [el('div', 'qn', `CODE FILL · ${fi + 1}`), el('div', 'qt', fq.q)]);
          const parts = fq.code.split('________');
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.className = 'fill-inp mono';
          inp.placeholder = '...';
          inp.setAttribute('aria-label', fq.q);
          const line = el('div', 'fill-code mono', [parts[0] || '', inp, parts[1] || '']);
          const chk = el('button', 'btn small', 'Check');
          chk.type = 'button';
          const shw = el('button', 'btn ghost small', 'Show Answer');
          shw.type = 'button';
          const fb = el('div', 'fb');
          fb.setAttribute('role', 'status');
          const norm = s => String(s || '').trim().replace(/\s+/g, ' ').toLowerCase();
          const okList = [fq.answer, ...(fq.accepts || [])].map(norm);
          chk.onclick = () => {
            const ok = okList.includes(norm(inp.value));
            inp.classList.toggle('right', ok);
            inp.classList.toggle('wrong', !ok);
            fb.className = `fb show ${ok ? 'good' : 'bad'}`;
            fb.textContent = ok ? `✓ ${fq.why}` : '✗ Check syntax spelling and try again.';
          };
          shw.onclick = () => {
            inp.value = fq.answer;
            inp.classList.remove('wrong'); inp.classList.add('right');
            fb.className = 'fb show good';
            fb.textContent = `Answer: ${fq.answer} — ${fq.why}`;
          };
          card.append(line, el('div', 'q-foot fill-actions', [chk, shw]), fb);
          examWrap.append(card);
        });
      }

      const reshuffle = el('button', 'btn sec', '↻ Shuffle Question Order');
      reshuffle.type = 'button';
      reshuffle.style.marginTop = '12px';
      reshuffle.onclick = () => drawContent();
      examWrap.append(reshuffle);

      host.replaceChildren(unitPicker, examWrap);
    }

    const UNIT_ASSIGNMENTS = [
      {
        id: 'asg9_1', unit: 9, title: 'Assignment 1 (Unit 9): Personal Profile Card',
        prompt: 'Build an accessible semantic card with `<header>`, `<img>` (`alt` text), `<p>`, and `box-sizing: border-box`.',
        html: '<header>\n  <h2>Student Bio</h2>\n</header>\n<!-- Add an <img> with alt and a <p class="bio"> -->',
        css: '.bio { width: 260px; padding: 14px; border: 2px solid #2563eb; border-radius: 10px; /* Add box-sizing: border-box */ }',
        js: '', defaultTab: 'html',
        checks: ['Has <header>', '<img> has alt', '.bio box-sizing: border-box'],
        hint: 'Add <img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'/%3E" alt="Avatar"> and <p class="bio">...</p> plus box-sizing: border-box; in CSS.',
        solution: { html: '<header><h2>Student Bio</h2></header>\n<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'/%3E" alt="Avatar">\n<p class="bio">Building semantic HTML5 websites!</p>', css: '.bio { width: 260px; box-sizing: border-box; padding: 14px; border: 2px solid #2563eb; border-radius: 10px; }' },
        verify: ({ doc, win }) => {
          const img = doc && doc.querySelector('img');
          const bio = doc && doc.querySelector('.bio');
          const c1 = !!(doc && doc.querySelector('header'));
          const c2 = !!(img && (img.getAttribute('alt') || '').trim());
          const c3 = !!(bio && win && win.getComputedStyle(bio).boxSizing === 'border-box');
          return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Assignment 1 verified!' : 'Check header, img alt, and .bio border-box.' };
        },
      },
      {
        id: 'asg9_2', unit: 9, title: 'Assignment 2 (Unit 9): Feedback Table & Media Frame',
        prompt: 'Build a `<table>` with `<caption>` and `<th colspan="2">` plus a `<video controls muted>` element.',
        html: '<table>\n  <!-- Add caption and th colspan="2" -->\n  <tr><td>Topic</td><td>Done</td></tr>\n</table>\n<video width="220" controls></video>',
        css: 'table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #94a3b8; padding: 6px; }',
        js: '', defaultTab: 'html',
        checks: ['table caption', 'th[colspan="2"]', 'video[controls][muted]'],
        hint: 'Place <caption>Feedback</caption><tr><th colspan="2">Summary</th></tr> inside <table> and add muted to <video>.',
        solution: { html: '<table>\n  <caption>Feedback</caption>\n  <tr><th colspan="2">Summary</th></tr>\n  <tr><td>Topic</td><td>Done</td></tr>\n</table>\n<video width="220" controls muted></video>' },
        verify: ({ doc }) => {
          const c1 = !!(doc && doc.querySelector('table caption'));
          const c2 = !!(doc && doc.querySelector('table th[colspan="2"]'));
          const c3 = !!(doc && doc.querySelector('video[controls][muted]'));
          return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Assignment 2 verified!' : 'Add caption, th colspan="2", and muted video.' };
        },
      },
      {
        id: 'asg10_1', unit: 10, title: 'Assignment 3 (Unit 10): Flexbox Centered Toolbar',
        prompt: 'Lay out `.bar` horizontally with `justify-content: space-between; align-items: center;` and custom `:root --accent` color.',
        html: '<div class="bar"><b>WE Labs</b><button>Start</button></div>',
        css: ':root { /* Define --accent: #04AA6D; */ }\n.bar { display: flex; padding: 10px 14px; background: #0f172a; color: #fff; border-radius: 8px; }\nbutton { border: 0; color: #fff; padding: 6px 12px; border-radius: 6px; background: var(--accent, #64748b); }',
        js: '', defaultTab: 'css',
        checks: ['space-between', 'align-items: center', '--accent defined'],
        hint: 'Define --accent: #04AA6D; in :root and add justify-content: space-between; align-items: center; in .bar.',
        solution: { css: ':root { --accent: #04AA6D; }\n.bar { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: #0f172a; color: #fff; border-radius: 8px; }\nbutton { border: 0; color: #fff; padding: 6px 12px; border-radius: 6px; background: var(--accent); }' },
        verify: ({ doc, win }) => {
          const b = doc && doc.querySelector('.bar');
          const cs = b && win ? win.getComputedStyle(b) : null;
          const acc = doc && win ? win.getComputedStyle(doc.documentElement).getPropertyValue('--accent').trim() : '';
          const c1 = !!(cs && cs.justifyContent === 'space-between');
          const c2 = !!(cs && cs.alignItems === 'center');
          const c3 = acc.length > 0;
          return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Assignment 3 verified!' : 'Define --accent and set space-between + center.' };
        },
      },
      {
        id: 'asg10_2', unit: 10, title: 'Assignment 4 (Unit 10): Responsive Auto-Fit Portfolio Grid',
        prompt: 'Make `.grid` wrap cleanly with `repeat(auto-fit, minmax(120px, 1fr))` and `gap: 12px;`.',
        html: '<div class="grid"><div class="c">1</div><div class="c">2</div><div class="c">3</div><div class="c">4</div></div>',
        css: '.grid { display: grid; grid-template-columns: 1fr; }\n.c { background: #ddd6fe; padding: 14px; border-radius: 8px; text-align: center; font-weight: 700; }',
        js: '', defaultTab: 'css',
        checks: ['repeat(auto-fit, minmax(...))', 'gap >= 10px'],
        hint: 'Set grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px;.',
        solution: { css: '.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }\n.c { background: #ddd6fe; padding: 14px; border-radius: 8px; text-align: center; font-weight: 700; }' },
        verify: ({ css, doc, win }) => {
          const cl = css.replace(/\/\*[\s\S]*?\*\//g, '');
          const g = doc && doc.querySelector('.grid');
          const c1 = /repeat\s*\(\s*auto-fit\s*,\s*minmax/.test(cl);
          const c2 = !!(g && win && parseFloat(win.getComputedStyle(g).gap) >= 10);
          return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Assignment 4 verified!' : 'Use repeat(auto-fit, minmax(...)) with gap >= 10px.' };
        },
      },
      {
        id: 'asg11_1', unit: 11, title: 'Assignment 5 (Unit 11): Array Filter, Map & Total Reduce',
        prompt: 'Take `prices = [50, 120, 80, 200]`, filter items `>= 80`, add `10` tax to each via `.map()`, and sum via `.reduce()`. Render sum in `#tot`.',
        html: '<p id="tot"></p>',
        css: '',
        js: 'const prices = [50, 120, 80, 200];\n// Calculate total of (>=80 with +10 tax) and set #tot.textContent',
        defaultTab: 'js', showConsole: true,
        checks: ['Uses filter, map, reduce', '#tot shows 430'],
        hint: 'const total = prices.filter(p => p >= 80).map(p => p + 10).reduce((a, b) => a + b, 0); document.getElementById("tot").textContent = total;',
        solution: { js: 'const prices = [50, 120, 80, 200];\nconst total = prices.filter(p => p >= 80).map(p => p + 10).reduce((a, b) => a + b, 0);\ndocument.getElementById("tot").textContent = total;\nconsole.log("Total:", total);' },
        verify: ({ js, doc }) => {
          const c1 = /\.filter\s*\(/.test(js) && /\.map\s*\(/.test(js) && /\.reduce\s*\(/.test(js);
          const c2 = (doc ? doc.getElementById('tot')?.textContent.trim() : '') === '430';
          return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Assignment 5 verified! (130+90+210 = 430)' : 'Chain .filter(), .map(), .reduce() and show 430 in #tot.' };
        },
      },
      {
        id: 'asg11_2', unit: 11, title: 'Assignment 6 (Unit 11): Safe Live DOM Counter',
        prompt: 'Wire `#inc` click button to increment `count` (`let`) and display it cleanly via `#val.textContent`.',
        html: '<span id="val">0</span> <button id="inc">+1</button>',
        css: '',
        js: 'let count = 0;\n// Wire #inc click listener updating #val.textContent',
        defaultTab: 'js',
        checks: ['Updates #val on click'],
        hint: 'document.getElementById("inc").addEventListener("click", () => { count++; document.getElementById("val").textContent = count; });',
        solution: { js: 'let count = 0;\ndocument.getElementById("inc").addEventListener("click", () => {\n  count += 1;\n  document.getElementById("val").textContent = count;\n});' },
        verify: ({ doc }) => {
          const btn = doc && doc.getElementById('inc');
          const v = doc && doc.getElementById('val');
          if (!btn || !v) return { ok: false, checks: [false], msg: 'Missing elements.' };
          const before = +v.textContent;
          btn.click();
          const after = +v.textContent;
          return { ok: after === before + 1, checks: [after === before + 1], msg: after === before + 1 ? 'Assignment 6 verified!' : 'Increment count and update #val on click.' };
        },
      },
      {
        id: 'asg12_1', unit: 12, title: 'Assignment 7 (Unit 12): Bootstrap 5 Feature Strip',
        prompt: 'Create `.container > .row` with 3 responsive `.col-md-4` columns each holding a `.card.p-3`.',
        bootstrap: true,
        html: '<div class="container py-3">\n  <!-- Add .row with 3 .col-md-4 > .card.p-3 -->\n</div>',
        css: '', js: '', defaultTab: 'html',
        checks: ['.container .row', '3 .col-md-4 cards'],
        hint: '<div class="row g-2"><div class="col-md-4"><div class="card p-3">1</div></div>...</div>',
        solution: { html: '<div class="container py-3"><div class="row g-2">\n  <div class="col-md-4"><div class="card p-3">Fast</div></div>\n  <div class="col-md-4"><div class="card p-3">Clean</div></div>\n  <div class="col-md-4"><div class="card p-3">Responsive</div></div>\n</div></div>' },
        verify: ({ doc }) => {
          const c1 = !!(doc && doc.querySelector('.container .row'));
          const c2 = (doc ? doc.querySelectorAll('.row .col-md-4 .card').length : 0) >= 3;
          return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Assignment 7 verified!' : 'Add 3 .col-md-4 > .card inside .container .row.' };
        },
      },
      {
        id: 'asg12_2', unit: 12, title: 'Assignment 8 (Unit 12): Accessible Collapse Card',
        prompt: 'Connect `<button data-bs-toggle="collapse" data-bs-target="#det">` to `<div id="det" class="collapse">`.',
        bootstrap: true,
        html: '<div class="container py-3">\n  <button class="btn btn-primary">Toggle Details</button>\n  <div id="det" class="mt-2 card p-3">Details inside!</div>\n</div>',
        css: '', js: '', defaultTab: 'html',
        checks: ['data-bs-toggle="collapse"', 'data-bs-target="#det"', '#det.collapse'],
        hint: 'Add data-bs-toggle="collapse" data-bs-target="#det" on button and class="collapse mt-2 card p-3" on #det.',
        solution: { html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#det">Toggle Details</button>\n  <div id="det" class="collapse mt-2 card p-3">Details inside!</div>\n</div>' },
        verify: ({ doc }) => {
          const b = doc && doc.querySelector('button[data-bs-toggle="collapse"][data-bs-target="#det"]');
          const d = doc && doc.querySelector('#det.collapse');
          return { ok: !!(b && d), checks: [!!b, !!d], msg: (b && d) ? 'Assignment 8 verified!' : 'Wire Data API attributes and .collapse class.' };
        },
      },
    ];

    [['Unit Mastery Exams (4)', 'exams'], [`Spot & Fix the Bug (${DEBUG_LABS.length})`, 'debug'], [`Predict the Output (${PREDICT_ITEMS.length})`, 'predict'], [`Unit Assignments (${UNIT_ASSIGNMENTS.length})`, 'assign']].forEach(([lbl, k]) => {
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
