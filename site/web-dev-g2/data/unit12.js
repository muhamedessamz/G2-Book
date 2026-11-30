window.UNIT_12 = {
  id: 'unit12',
  number: 12,
  title: 'Bootstrap 5 Framework',
  color: '#bba8ee',
  description: 'Front-end Bootstrap 5 framework: CDN/local setup, 6 breakpoints, typography, 12-column Flexbox grid, components (tables, forms, buttons, cards, badges, alerts), Data API plug-ins (modals, dropdowns, accordions, carousels), and a complete capstone website.',
  lessons: [
    {
      id: 'u12l1',
      lessonNumber: 1,
      chapterNumber: 16,
      title: 'Introduction to Bootstrap',
      summary: 'Twitter Blueprint origins, Bootstrap 5 features, 6 advantages, framework vs. library, CDN/local setup, breakpoints & typography.',
      filmHref: 'ch16/',
      topics: [
        {
          title: '1. What is Bootstrap? (Twitter Blueprint & Versions)',
          explanation: 'Bootstrap is a powerful front-end framework designed to make web development faster and easier. Originally built by a designer and developer at Twitter in mid-2010 under the name Twitter Blueprint, it was later released as an open-source project. Today Bootstrap 5 is the modern version and uses pure JavaScript instead of jQuery.',
          analogy: 'Instead of building furniture from raw lumber every time, Bootstrap gives you pre-cut, factory-tested building blocks that snap together cleanly.',
          points: [
            'Bootstrap is a `front-end framework` containing HTML, CSS, and JavaScript design templates.',
            'Created at `Twitter` in mid-2010; originally named `Twitter Blueprint`.',
            'Major versions: `Bootstrap 3`, `Bootstrap 4`, and `Bootstrap 5` (versions 1 and 2 are retired).',
            '`Bootstrap 5` dropped `jQuery` completely and runs on pure modern JavaScript.',
          ],
          syntax: 'Twitter Blueprint (2010) -> Open Source Bootstrap -> Bootstrap 5 (No jQuery)',
          code: {
            html: '<div class="container py-3">\n  <h1 class="text-primary">Hello, Bootstrap 5!</h1>\n  <p class="lead">Built faster with ready-made front-end templates.</p>\n</div>',
            css: '',
            js: 'console.log("Bootstrap 5 loaded without jQuery!");',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · First Bootstrap Greeting',
            prompt: 'Create a `.container` div containing an `<h1>` with `.text-primary` and a `<p>` with `.lead` describing Bootstrap 5.',
            tasks: ['Wrap content in `<div class="container">`', 'Add `<h1 class="text-primary">`', 'Add `<p class="lead">`'],
            checks: ['Has .container', 'Has h1.text-primary', 'Has p.lead'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container'));
              const c2 = !!(doc && doc.querySelector('h1.text-primary'));
              const c3 = !!(doc && doc.querySelector('p.lead'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great! Your first Bootstrap 5 page is styled cleanly.' : 'Make sure .container, h1.text-primary, and p.lead are all present.' };
            },
            hint: 'Use <div class="container"><h1 class="text-primary">...</h1><p class="lead">...</p></div>.',
            solution: { html: '<div class="container py-3">\n  <h1 class="text-primary">Bootstrap 5</h1>\n  <p class="lead">Fast, responsive front-end development.</p>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What was Bootstrap originally called when it was created at Twitter in mid-2010?',
              options: ['Twitter Blueprint', 'Twitter jQuery', 'Bootstrap Grid 1.0'],
              answer: 0,
              why: 'Bootstrap started inside Twitter in 2010 as Twitter Blueprint before becoming open source.',
              hint: 'Think of an architectural plan word.',
            },
            {
              q: 'Which Bootstrap version removed the jQuery dependency in favor of pure JavaScript?',
              options: ['Bootstrap 3', 'Bootstrap 4', 'Bootstrap 5'],
              answer: 2,
              why: 'Bootstrap 5 replaced jQuery with pure modern JavaScript.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If you add `class="text-primary"` to an `<h1>` in a Bootstrap 5 page, what happens?',
              options: ['The browser throws a JavaScript error', 'The heading text turns Bootstrap primary blue automatically', 'The heading disappears on mobile'],
              answer: 1,
              why: 'Bootstrap provides prebuilt CSS utility classes like .text-primary that style elements immediately.',
            },
          ],
        },
        {
          title: '2. What You Can Build & 6 Advantages',
          explanation: 'Bootstrap lets you build responsive sites, multi-column grids, forms, navbars, accordions, modals, dynamic tabs, tooltips, popovers, carousels, and alerts—often without writing any custom JavaScript. It is popular because of six core advantages.',
          points: [
            'Build `responsive websites`, `multi-column grids`, `form layouts`, `navbars`, `carousels`, `alerts`, `tabs`, `tooltips`, and `modals`.',
            'Advantage 1 — `Save lots of time`: Predefined design templates and utility classes eliminate repetitive CSS.',
            'Advantage 2 — `Responsive features`: Layouts adapt across phones, tablets, and desktops without rewriting HTML.',
            'Advantage 3 — `Consistent design`: Every component shares one central style library.',
            'Advantage 4 — `Easy to use`: Anyone with basic HTML, CSS, and JS can start immediately.',
            'Advantage 5 — `Browser-compatible`: Works across Chrome, Firefox, Safari, and Edge.',
            'Advantage 6 — `Open source`: Completely free to download, use, and customize.',
          ],
          syntax: 'class="btn btn-primary"  |  class="alert alert-success"  |  data-bs-toggle="modal"',
          code: {
            html: '<div class="container py-3">\n  <div class="alert alert-success">Consistent, responsive UI in seconds!</div>\n  <button class="btn btn-primary">Primary Action</button>\n  <button class="btn btn-outline-dark">Secondary Action</button>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Instant Alert & Buttons',
            prompt: 'Build a quick status section with a `.alert.alert-info` box and a `.btn.btn-success` button.',
            tasks: ['Add `<div class="alert alert-info">`', 'Add `<button class="btn btn-success">`'],
            checks: ['Has .alert.alert-info', 'Has .btn.btn-success'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.alert.alert-info'));
              const c2 = !!(doc && doc.querySelector('.btn.btn-success'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Awesome! Consistent Bootstrap components rendered with zero custom CSS.' : 'Add both .alert.alert-info and .btn.btn-success.' };
            },
            hint: 'Add <div class="alert alert-info">Message</div> and <button class="btn btn-success">Save</button>.',
            solution: { html: '<div class="container py-3">\n  <div class="alert alert-info">Bootstrap saves development time!</div>\n  <button class="btn btn-success">Continue</button>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Why do all components on a Bootstrap website share a uniform, professional look?',
              options: ['Because Bootstrap uses a central library of shared templates and styles', 'Because browsers invent the colors randomly', 'Because Bootstrap forbids HTML headings'],
              answer: 0,
              why: 'Consistent design comes from all components sharing Bootstrap\'s central design library.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `<div class="alert alert-success">Saved!</div>` render when Bootstrap CSS is loaded?',
              options: ['A plain unstyled paragraph', 'A green padded notification banner with rounded corners', 'A popup modal window'],
              answer: 1,
              why: '.alert.alert-success styles a green notification box automatically.',
            },
          ],
        },
        {
          title: '3. Framework vs. Library',
          explanation: 'Both libraries and frameworks speed up software development, but they differ in who controls the flow, how easily parts can be replaced, and how big a scope they cover.',
          analogy: 'A library is like a toolbox—you pick up a hammer whenever you want. A framework is like a pre-framed house—it defines the layout and tells you where the doors and windows go.',
          points: [
            '`Inversion of Control`: In a `library`, your code calls the library. In a `framework`, the framework controls the flow and calls your code.',
            '`Extensibility`: `Libraries` are easy to swap or replace; `frameworks` are more opinionated and provide a comprehensive app structure.',
            '`Size & Scope`: `Libraries` are smaller and focused on one task (like `jQuery`); `frameworks` are larger and provide complete UI infrastructure (like `Bootstrap`).',
          ],
          syntax: 'Library: Your Code -> calls -> Library  |  Framework: Framework -> calls -> Your Code',
          code: {
            html: '<div class="container py-3">\n  <div class="card p-3">\n    <h5>Framework vs. Library</h5>\n    <p id="out" class="mb-2">Click the button to test calling a JS helper function.</p>\n    <button id="btn" class="btn btn-primary btn-sm">Call Helper</button>\n  </div>\n</div>',
            css: '',
            js: 'function formatBadge(txt) { return "[Lib] " + txt; }\ndocument.getElementById("btn").addEventListener("click", () => {\n  document.getElementById("out").textContent = formatBadge("Your code called the helper!");\n});',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'js',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Compare Framework & Library',
            prompt: 'Create a Bootstrap two-column comparison card or list showing one fact about a Framework and one fact about a Library inside `.card`.',
            tasks: ['Include a `.card` element', 'Include at least two `<li class="list-group-item">` items comparing Framework vs Library'],
            checks: ['Has .card', 'Has 2+ .list-group-item'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.card'));
              const c2 = !!(doc && doc.querySelectorAll('.list-group-item').length >= 2);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Clear comparison! You used Bootstrap\'s card and list-group structure.' : 'Include a .card and at least 2 .list-group-item elements.' };
            },
            hint: 'Put <ul class="list-group"><li class="list-group-item">...</li><li class="list-group-item">...</li></ul> inside <div class="card">.',
            solution: { html: '<div class="container py-3">\n  <div class="card">\n    <div class="card-header fw-bold">Framework vs. Library</div>\n    <ul class="list-group list-group-flush">\n      <li class="list-group-item">Framework: Inversion of Control (calls your code)</li>\n      <li class="list-group-item">Library: Focused &amp; replaceable (your code calls it)</li>\n    </ul>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What does "Inversion of Control" mean in a framework?',
              options: ['Your code calls small functions manually', 'The framework dictates the overall flow and calls your code', 'The browser turns off JavaScript'],
              answer: 1,
              why: 'Inversion of Control means the framework owns the flow and invokes your code at the right points.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which statement accurately describes `Bootstrap` vs `jQuery`?',
              options: ['Bootstrap is a front-end framework; jQuery is a focused DOM library', 'Both are back-end SQL databases', 'jQuery is larger than Bootstrap and provides a grid system'],
              answer: 0,
              why: 'Bootstrap provides a full front-end UI structure (framework), while jQuery focuses on DOM/JS helpers (library).',
            },
          ],
        },
        {
          title: '4. Including Bootstrap: CDN vs. Manual Download',
          explanation: 'There are two main ways to install Bootstrap 5 in an HTML project: linking a CDN (Content Delivery Network) for instant setup, or downloading the compiled CSS and JS files locally for offline or self-hosted use.',
          points: [
            'Always include `<meta name="viewport" content="width=device-width, initial-scale=1">` in `<head>` for mobile scaling.',
            '`CDN Method`: Link Bootstrap CSS in `<head>` and place the `bootstrap.bundle.min.js` script (which includes `Popper`) before `</body>`.',
            '`Manual Download`: Download the compiled zip from `getbootstrap.com`, extract into your project folder, and link local `css/bootstrap.min.css` and `js/bootstrap.bundle.min.js`.',
            '`CDN` delivers files from geographically nearby servers for fast caching with zero build steps.',
          ],
          syntax: '<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <link rel="stylesheet" href="css/bootstrap.min.css">\n</head>\n<body>\n  ...\n  <script src="js/bootstrap.bundle.min.js"></script>\n</body>',
          code: {
            html: '<div class="container py-3">\n  <div class="alert alert-primary">Bootstrap CSS in &lt;head&gt; + JS Bundle before &lt;/body&gt;!</div>\n  <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#info">Test Bundle JS</button>\n  <div id="info" class="collapse mt-2"><div class="card card-body">Popper &amp; Collapse JS active!</div></div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Verify Bootstrap Bundle',
            prompt: 'Write a short HTML snippet demonstrating an interactive `data-bs-toggle="collapse"` button targeting `#setupTip` so you verify both Bootstrap CSS and the JS bundle work together.',
            tasks: ['Add a `<button>` with `data-bs-toggle="collapse"` and `data-bs-target="#setupTip"`', 'Add `<div id="setupTip" class="collapse">` with setup notes inside'],
            checks: ['Button has data-bs-toggle="collapse"', 'Has #setupTip.collapse'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('button[data-bs-toggle="collapse"][data-bs-target="#setupTip"]'));
              const c2 = !!(doc && doc.querySelector('#setupTip.collapse'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Works! Click the button in the preview to toggle #setupTip.' : 'Ensure the button targets #setupTip and the div has class="collapse" and id="setupTip".' };
            },
            hint: '<button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#setupTip">Show</button><div id="setupTip" class="collapse">...</div>',
            solution: { html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#setupTip">Show Setup Tip</button>\n  <div id="setupTip" class="collapse mt-2">\n    <div class="card card-body">CSS goes in &lt;head&gt;, JS bundle goes before &lt;/body&gt;.</div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Why does Bootstrap recommend using `bootstrap.bundle.min.js`?',
              options: ['It already includes Popper for positioning dropdowns and tooltips', 'It replaces HTML5 entirely', 'It automatically writes your CSS grid'],
              answer: 0,
              why: 'The Bootstrap bundle includes Popper so interactive components like dropdowns and tooltips position accurately.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If your Bootstrap styles load, but clicking dropdowns and modals does nothing, what did you most likely forget?',
              options: ['The `<script>` tag for `bootstrap.bundle.min.js` before `</body>`', 'The `<h1>` tag', 'The `font-family` property'],
              answer: 0,
              why: 'Bootstrap CSS styles components, while `bootstrap.bundle.min.js` powers interactive clicks.',
            },
          ],
        },
        {
          title: '5. Responsive Breakpoints & Mobile-First Design',
          explanation: 'Breakpoints are customizable screen widths that control when your layout adapts across phones, tablets, laptops, and large monitors. Bootstrap uses a mobile-first strategy with `min-width` CSS media queries and six default tiers.',
          points: [
            '`Mobile-first`: Base styles target extra-small mobile screens first, then `min-width` media queries layer styles for larger devices.',
            '`xs` (no infix): `< 576px` — portrait mobile phones.',
            '`sm`: `≥ 576px` — landscape mobile phones.',
            '`md`: `≥ 768px` — tablets.',
            '`lg`: `≥ 992px` — small laptops.',
            '`xl`: `≥ 1200px` — desktops.',
            '`xxl`: `≥ 1400px` — extra large desktop screens.',
          ],
          syntax: 'xs (<576px) | sm (>=576px) | md (>=768px) | lg (>=992px) | xl (>=1200px) | xxl (>=1400px)',
          code: {
            html: '<div class="container py-3">\n  <p class="text-start text-md-center text-lg-end fw-bold bg-light p-3 rounded">\n    Resize Desktop / Tablet / Mobile preview to watch my alignment shift!\n  </p>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Responsive Text Alignment',
            prompt: 'Create a `<p>` element that is left-aligned on mobile (`.text-start`) and centered on medium+ screens (`.text-md-center`).',
            tasks: ['Add a `<p>` element', 'Apply both `.text-start` and `.text-md-center`'],
            checks: ['Has p.text-start.text-md-center'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('p.text-start.text-md-center'));
              return { ok: c1, checks: [c1], msg: c1 ? 'Nice! Switch between Mobile and Desktop in the preview bar to see the breakpoint change.' : 'Add both text-start and text-md-center classes to your <p> element.' };
            },
            hint: '<p class="text-start text-md-center">Responsive text!</p>',
            solution: { html: '<div class="container py-3">\n  <p class="text-start text-md-center bg-light p-3 rounded">Left on mobile, centered at md (&ge;768px)!</p>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which breakpoint infix applies to medium devices (≥768px) such as tablets?',
              options: ['sm', 'md', 'xxl'],
              answer: 1,
              why: 'md targets ≥768px, sm targets ≥576px, and xxl targets ≥1400px.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In mobile-first Bootstrap CSS, what kind of media query does the `md` tier use?',
              options: ['@media (min-width: 768px)', '@media (max-width: 200px)', '@media (orientation: print)'],
              answer: 0,
              why: 'Bootstrap uses min-width media queries to progressively layer styles as screens get wider.',
            },
          ],
        },
        {
          title: '6. Bootstrap Typography & Color Utilities',
          explanation: 'Bootstrap styles headings, paragraphs, text alignment, capitalization, and semantic colors out of the box. Its global default font-size is `1rem` (16px) with a comfortable `1.5` line-height.',
          points: [
            'Headings: Use `<h1>`–`<h6>` or apply `.h1`–`.h6` to any element; use `<small class="text-muted">` for lighter secondary text.',
            'Display Headings: `.display-1` through `.display-6` create extra-large, lighter-weight hero titles.',
            'Paragraphs: Default `1rem` (`16px`), `line-height: 1.5`, `margin-bottom: 1rem`; add `.lead` to make an intro paragraph stand out.',
            'Alignment & Transform: `.text-start`, `.text-center`, `.text-end`, `.text-uppercase`, `.text-lowercase`, `.text-capitalize`.',
            'Colors: `.text-primary`, `.text-success` (green), `.text-danger` (red), `.text-warning`, `.text-muted`.',
          ],
          syntax: '<h1 class="display-5 text-primary">Title</h1>\n<p class="lead text-center">Standout intro</p>\n<p class="text-uppercase text-success">status ok</p>',
          code: {
            html: '<div class="container py-3 text-center">\n  <h1 class="display-5">Display Title <small class="text-muted fs-4">Subtext</small></h1>\n  <p class="lead">Default body is 1rem (16px) with 1.5 line-height.</p>\n  <p class="text-uppercase text-success fw-bold">all caps green text</p>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Typography Showcase',
            prompt: 'Style a mini article header using `.display-6`, a `.lead` subtitle, and an uppercase `.text-uppercase.text-danger` warning line.',
            tasks: ['Use `.display-6` on a heading', 'Use `.lead` on a paragraph', 'Use `.text-uppercase` and `.text-danger` on a notice'],
            checks: ['Has .display-6', 'Has .lead', 'Has .text-uppercase.text-danger'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.display-6'));
              const c2 = !!(doc && doc.querySelector('.lead'));
              const c3 = !!(doc && doc.querySelector('.text-uppercase.text-danger'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great typography styling!' : 'Check that .display-6, .lead, and .text-uppercase.text-danger are present.' };
            },
            hint: 'Add class="display-6" to <h1>, class="lead" to <p>, and class="text-uppercase text-danger" to another <p>.',
            solution: { html: '<div class="container py-3">\n  <h1 class="display-6">Breaking News</h1>\n  <p class="lead">Bootstrap typography makes reading effortless.</p>\n  <p class="text-uppercase text-danger fw-bold">urgent update</p>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What does `1rem` equal in most browsers by default in Bootstrap typography?',
              options: ['16px (the root <html> font size)', '4px', '100px'],
              answer: 0,
              why: 'rem stands for root em, and the default root <html> font size is 16px.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which class makes an introductory paragraph stand out with larger font size and lighter weight?',
              options: ['.lead', '.text-muted', '.h6'],
              answer: 0,
              why: '.lead increases font size and lightness to emphasize lead paragraphs.',
            },
          ],
        },
      ],
    },
    {
      id: 'u12l2',
      lessonNumber: 2,
      chapterNumber: 17,
      title: 'Bootstrap Grid System',
      summary: 'Fixed vs. fluid containers, 12-column mobile-first Flexbox grid, 6 tiers, 2-col/3-col layouts, wrapping, nesting, offsets & ordering.',
      filmHref: 'ch17/',
      topics: [
        {
          title: '1. Containers (.container vs. .container-fluid)',
          explanation: 'Containers are the most basic layout element in Bootstrap and are required for the default grid system. They wrap, pad, and optionally center your page content.',
          analogy: '`.container` is like a framed picture centered on a wall with clean margins; `.container-fluid` is like wallpaper covering the wall edge to edge.',
          points: [
            '`.container`: Responsive fixed-width container centered horizontally with side margins on larger screens.',
            '`.container-fluid`: Full-width container spanning `100%` of the viewport at every screen size.',
            'Responsive container tip: `.container-lg` stays `100%` wide below `992px`, then switches to fixed max-width at large screens.',
          ],
          syntax: '<div class="container">Fixed centered</div>\n<div class="container-fluid">100% full width</div>',
          code: {
            html: '<div class="container bg-primary text-white p-3 mb-3 rounded">Fixed-width .container</div>\n<div class="container-fluid bg-success text-white p-3">Full-width .container-fluid</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Compare Containers',
            prompt: 'Render both a `.container` block and a `.container-fluid` block so you can see the difference in side margins.',
            tasks: ['Create a `<div class="container">`', 'Create a `<div class="container-fluid">`'],
            checks: ['Has .container', 'Has .container-fluid'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container'));
              const c2 = !!(doc && doc.querySelector('.container-fluid'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Perfect! Compare both widths in Desktop vs Mobile preview.' : 'Include both .container and .container-fluid divs.' };
            },
            hint: 'Add <div class="container bg-light p-3 mb-2">...</div> and <div class="container-fluid bg-info p-3">...</div>.',
            solution: { html: '<div class="container bg-primary text-white p-3 mb-2">Centered .container</div>\n<div class="container-fluid bg-dark text-white p-3">Full-width .container-fluid</div>' },
          },
          theoryQuestions: [
            {
              q: 'When should you choose `.container-fluid` over `.container`?',
              options: ['When you want a full-width layout spanning 100% of the viewport, like an admin dashboard', 'When you want wide side margins centered on the page', 'When you do not want to use Bootstrap at all'],
              answer: 0,
              why: '.container-fluid spans the entire viewport width, ideal for dashboards and full-bleed sections.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `.container-lg` do on a mobile screen (`400px` wide)?',
              options: ['Spans 100% of the available width until the viewport reaches 992px', 'Hides the container completely', 'Fixes the width at 1400px with horizontal scrollbars'],
              answer: 0,
              why: '.container-lg stays 100% wide below 992px so smaller screens use all available space.',
            },
          ],
        },
        {
          title: '2. 12-Column Flexbox Grid & 6 Responsive Tiers',
          explanation: 'Bootstrap\'s grid system is built with Flexbox using a mobile-first approach. Every `.row` divides into 12 equal columns across six responsive breakpoints.',
          points: [
            'Powered by `CSS Flexbox` with `12` columns available per `.row`.',
            '`.col-*` — Extra small (`<576px`, portrait phones).',
            '`.col-sm-*` — Small (`≥576px`, landscape phones).',
            '`.col-md-*` — Medium (`≥768px`, tablets).',
            '`.col-lg-*` — Large (`≥992px`, small laptops).',
            '`.col-xl-*` — Extra large (`≥1200px`, desktops).',
            '`.col-xxl-*` — Extra extra large (`≥1400px`, large monitors).',
            'Cascading rule: `.col-md-*` applies to medium screens AND larger unless overridden by `.col-lg-*`, `.col-xl-*`, or `.col-xxl-*`.',
          ],
          syntax: '<div class="container">\n  <div class="row">\n    <div class="col-md-4">4/12</div>\n    <div class="col-md-8">8/12</div>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-md-4"><div class="p-3 bg-primary text-white rounded">col-md-4</div></div>\n    <div class="col-md-8"><div class="p-3 bg-success text-white rounded">col-md-8</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · 12-Column Split',
            prompt: 'Create a `.container` > `.row` with a sidebar `.col-md-3` and a main panel `.col-md-9` (3 + 9 = 12).',
            tasks: ['Wrap in `.container` and `.row`', 'Add `.col-md-3`', 'Add `.col-md-9`'],
            checks: ['Has .container > .row', 'Has .col-md-3', 'Has .col-md-9'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container .row'));
              const c2 = !!(doc && doc.querySelector('.row .col-md-3'));
              const c3 = !!(doc && doc.querySelector('.row .col-md-9'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome! 3 + 9 = 12 columns!' : 'Check .container, .row, .col-md-3, and .col-md-9.' };
            },
            hint: '<div class="container"><div class="row"><div class="col-md-3">Sidebar</div><div class="col-md-9">Main</div></div></div>',
            solution: { html: '<div class="container py-3">\n  <div class="row g-2">\n    <div class="col-md-3"><div class="p-3 bg-dark text-white rounded">Sidebar (3)</div></div>\n    <div class="col-md-9"><div class="p-3 bg-light border rounded">Main Content (9)</div></div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'How many columns per `.row` does Bootstrap\'s grid system use?',
              options: ['12 columns', '10 columns', '6 columns'],
              answer: 0,
              why: 'Bootstrap uses a 12-column grid because 12 divides evenly by 2, 3, 4, and 6.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If a column has ONLY `class="col-sm-6"`, how wide is it on an extra-large (`1300px`) desktop?',
              options: ['6 of 12 columns (50%), because .col-sm-* cascades upward unless overridden', '12 columns (100%)', '0px (hidden)'],
              answer: 0,
              why: 'Grid tiers cascade up: .col-sm-6 applies to sm, md, lg, xl, and xxl unless a larger tier class overrides it.',
            },
          ],
        },
        {
          title: '3. Creating 2-Column & 3-Column Responsive Layouts',
          explanation: 'To build a 2-column layout on tablets and desktops, use two `.col-md-6` elements (`6 + 6 = 12`). To build a 3-column layout on laptops and desktops, use three `.col-lg-4` elements (`4 + 4 + 4 = 12`). On narrow mobile phones, both automatically stack into clean vertical rows.',
          points: [
            'Always follow the hierarchy: `.container` (or `.container-fluid`) -> `.row` -> `.col-*`.',
            'Never place content directly inside `.row` without a `.col-*` wrapper.',
            '2-column layout: Two `.col-md-6` columns sit side by side at `≥768px` and stack on `<768px`.',
            '3-column layout: Three `.col-lg-4` columns sit side by side at `≥992px` and stack on smaller portrait devices.',
          ],
          syntax: '<div class="row">\n  <div class="col-lg-4">Col 1</div>\n  <div class="col-lg-4">Col 2</div>\n  <div class="col-lg-4">Col 3</div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2 mb-3">\n    <div class="col-md-6"><div class="p-3 bg-info text-white rounded">2-Col A</div></div>\n    <div class="col-md-6"><div class="p-3 bg-info text-white rounded">2-Col B</div></div>\n  </div>\n  <div class="row g-2">\n    <div class="col-lg-4"><div class="p-3 bg-warning rounded">3-Col 1</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-warning rounded">3-Col 2</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-warning rounded">3-Col 3</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · 3-Column Row',
            prompt: 'Build a `.container` with a `.row` containing three equal `.col-lg-4` columns.',
            tasks: ['Create `.container` > `.row`', 'Add 3 `.col-lg-4` columns inside the `.row`'],
            checks: ['Has .container .row', 'Has 3+ .col-lg-4'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container .row'));
              const c2 = !!(doc && doc.querySelectorAll('.row .col-lg-4').length >= 3);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Great 3-column responsive row!' : 'Make sure you have 3 .col-lg-4 elements inside .container > .row.' };
            },
            hint: 'Add three <div class="col-lg-4">...</div> inside <div class="row">.',
            solution: { html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">One</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">Two</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">Three</div></div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Where must column content be placed inside a Bootstrap `.row`?',
              options: ['Inside `.col-*` elements inside the `.row`', 'Directly inside `.row` without any column class', 'Outside `.container`'],
              answer: 0,
              why: 'Content should always sit inside column (.col-*) wrappers inside a .row.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How will two `<div class="col-md-6">` elements appear on a `375px` mobile phone?',
              options: ['Stacked vertically as 2 rows of 1 full-width column each', 'Side by side as tiny 187px boxes', 'Hidden from the screen'],
              answer: 0,
              why: 'Below 768px (md), .col-md-6 defaults to full 100% width so the two columns stack vertically.',
            },
          ],
        },
        {
          title: '4. Auto-Layout Columns (.col) & Column Wrapping',
          explanation: 'If you just use `.col` without a number, Bootstrap divides the row equally among all columns. And if numbered columns inside a single `.row` add up to more than 12, the overflowing columns automatically wrap onto a new line.',
          points: [
            '`.col` (no number): Creates equal-width columns across all screen sizes.',
            'Mixed auto-layout: Give one column a fixed size (e.g. `.col-6`) and sibling `.col` elements resize equally around it.',
            '`Column Wrapping`: If column numbers sum `> 12` (for example `3 + 9 + 12 = 24`), the extra column wraps cleanly onto a new line.',
          ],
          syntax: '<div class="row">\n  <div class="col">Equal</div>\n  <div class="col-6">Half</div>\n  <div class="col">Equal</div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2 mb-3">\n    <div class="col"><div class="p-2 bg-primary text-white rounded">.col</div></div>\n    <div class="col-6"><div class="p-2 bg-dark text-white rounded">.col-6</div></div>\n    <div class="col"><div class="p-2 bg-primary text-white rounded">.col</div></div>\n  </div>\n  <div class="row g-2">\n    <div class="col-md-3"><div class="p-2 bg-warning rounded">3</div></div>\n    <div class="col-md-9"><div class="p-2 bg-warning rounded">9</div></div>\n    <div class="col-md-12"><div class="p-2 bg-danger text-white rounded">12 (wrapped!)</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Auto-Layout Row',
            prompt: 'Create a `.row` with three equal auto-layout `.col` items (no column numbers).',
            tasks: ['Add a `.row`', 'Add 3+ `.col` elements inside it'],
            checks: ['Has .row', 'Has 3+ .col'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.row'));
              const c2 = !!(doc && doc.querySelectorAll('.row > .col').length >= 3);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Awesome! Equal-width auto-layout columns work cleanly.' : 'Add at least 3 <div class="col"> elements directly inside .row.' };
            },
            hint: '<div class="container"><div class="row"><div class="col">A</div><div class="col">B</div><div class="col">C</div></div></div>',
            solution: { html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 1</div></div>\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 2</div></div>\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 3</div></div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What happens if columns inside a single `.row` add up to more than 12?',
              options: ['The extra column(s) wrap onto a new line', 'The extra column is deleted from HTML', 'The browser throws a CSS syntax error'],
              answer: 0,
              why: 'Because Bootstrap\'s grid uses Flexbox with flex-wrap, columns exceeding 12 wrap onto a new row.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `<div class="row"><div class="col">A</div><div class="col-6">B</div><div class="col">C</div></div>`, what width do `A` and `C` each get?',
              options: ['3 columns each (splitting the remaining 6 columns equally)', '6 columns each', '1 column each'],
              answer: 0,
              why: '12 - 6 = 6 remaining columns, divided equally between the two .col siblings (3 each).',
            },
          ],
        },
        {
          title: '5. Multi-Column Responsive Grids & Nesting',
          explanation: 'You can combine multiple breakpoint classes on the same column (like `col-12 col-md-6 col-lg-4 col-xl-3`) so a 12-card gallery adapts from 1 column on phones to 2 on tablets, 3 on laptops, and 4 on large desktops. You can also nest a `.row` inside any column to create a fresh 12-column sub-grid.',
          points: [
            'Combine tiers on one element: `col-12 col-md-6 col-lg-4 col-xl-3`.',
            '`Nesting`: Place a new `<div class="row">` inside an existing `.col-*` element.',
            'Every nested `.row` still divides into `12` fresh sub-columns inside its parent column.',
          ],
          syntax: '<div class="col-md-8">\n  <div class="row">\n    <div class="col-6">Sub 1</div>\n    <div class="col-6">Sub 2</div>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-md-8 p-2 bg-light border rounded">\n      Parent .col-md-8\n      <div class="row g-2 mt-1">\n        <div class="col-6"><div class="p-2 bg-success text-white rounded">Nested 6</div></div>\n        <div class="col-6"><div class="p-2 bg-success text-white rounded">Nested 6</div></div>\n      </div>\n    </div>\n    <div class="col-md-4"><div class="p-3 bg-secondary text-white rounded">Sidebar .col-md-4</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Nested 12-Column Row',
            prompt: 'Inside a `.col-md-8` column, nest a new `.row` with two `.col-6` sub-columns.',
            tasks: ['Create `.col-md-8` inside `.row`', 'Nest a `.row` inside `.col-md-8`', 'Add 2 `.col-6` divs inside the nested row'],
            checks: ['Has .col-md-8', 'Nested .row inside .col-md-8', '2+ .col-6 inside nested .row'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.col-md-8'));
              const c2 = !!(doc && doc.querySelector('.col-md-8 .row'));
              const c3 = !!(doc && doc.querySelectorAll('.col-md-8 .row .col-6').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Nested grid verified!' : 'Nest a .row with two .col-6 children inside .col-md-8.' };
            },
            hint: '<div class="col-md-8"><div class="row"><div class="col-6">1</div><div class="col-6">2</div></div></div>',
            solution: { html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-md-8 p-2 bg-light border rounded">\n      <div class="row g-2">\n        <div class="col-6"><div class="p-2 bg-primary text-white rounded">Sub 1</div></div>\n        <div class="col-6"><div class="p-2 bg-primary text-white rounded">Sub 2</div></div>\n      </div>\n    </div>\n    <div class="col-md-4"><div class="p-3 bg-dark text-white rounded">Side</div></div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'When you nest a `.row` inside a `.col-md-6`, how many columns are available inside that nested row?',
              options: ['12 sub-columns', '6 sub-columns', '3 sub-columns'],
              answer: 0,
              why: 'Every Bootstrap .row—even a nested one—resets to a 12-column grid.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How many columns per row will `<div class="col-12 col-md-6 col-xl-3">` display on a `1280px` desktop?',
              options: ['4 columns per row (12 / 3 = 4)', '2 columns per row', '1 column per row'],
              answer: 0,
              why: 'At ≥1200px, .col-xl-3 takes effect, fitting 4 columns (3 × 4 = 12) per row.',
            },
          ],
        },
        {
          title: '6. Offsets (.offset-*) & Column Ordering (.order-*)',
          explanation: 'Bootstrap lets you shift columns to the right using offset classes and visually reorder columns across screen sizes using Flexbox order classes—without modifying your HTML structure.',
          points: [
            '`Offsets`: `.offset-md-3` or `.offset-md-4` increases a column\'s left margin by that many grid columns.',
            'Centering shortcut: `.col-md-6.offset-md-3` leaves 3 empty columns on the left and 3 on the right.',
            '`Ordering`: `.order-1` through `.order-5`, `.order-md-first`, and `.order-md-last` change visual display order at chosen breakpoints.',
          ],
          syntax: '<div class="col-md-6 offset-md-3">Centered</div>\n<div class="col-md-4 order-md-first">Shown 1st on md+</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row mb-3">\n    <div class="col-md-6 offset-md-3 p-3 bg-primary text-white rounded">Centered (.offset-md-3)</div>\n  </div>\n  <div class="row g-2">\n    <div class="col-md-6 order-md-2"><div class="p-3 bg-secondary text-white rounded">HTML 1st -> order-md-2</div></div>\n    <div class="col-md-6 order-md-1"><div class="p-3 bg-warning rounded">HTML 2nd -> order-md-1</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Offset & Order',
            prompt: 'Center a `.col-md-6` block using `.offset-md-3`, and add a row with at least one `.order-*` class.',
            tasks: ['Use `.col-md-6.offset-md-3`', 'Use `.order-1` or `.order-md-first` on a column'],
            checks: ['Has .col-md-6.offset-md-3', 'Uses .order-* class'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.col-md-6.offset-md-3'));
              const c2 = !!(doc && doc.querySelector('[class*="order-"]'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Great! Offset and Flexbox ordering verified.' : 'Add .col-md-6.offset-md-3 and an .order-* class.' };
            },
            hint: 'Use <div class="col-md-6 offset-md-3">...</div> and <div class="col-md-6 order-md-1">...</div>.',
            solution: { html: '<div class="container py-3 text-center">\n  <div class="row mb-3">\n    <div class="col-md-6 offset-md-3 p-3 bg-primary text-white rounded">Centered with offset-md-3</div>\n  </div>\n  <div class="row g-2">\n    <div class="col-md-6 order-md-2"><div class="p-3 bg-light border rounded">HTML 1st</div></div>\n    <div class="col-md-6 order-md-1"><div class="p-3 bg-warning rounded">HTML 2nd (Shown 1st!)</div></div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'How does `.offset-md-4` move a column to the right?',
              options: ['By increasing the column\'s left margin by 4 grid columns', 'By deleting columns before it', 'By changing the font size'],
              answer: 0,
              why: 'Offset classes shift columns right by adding responsive left margin equal to the specified column count.',
            },
          ],
          practicalQuestions: [
            {
              q: 'To center a `.col-md-8` column inside a 12-column row on medium+ screens, which offset class should you pair with it?',
              options: ['.offset-md-2 (2 + 8 + 2 = 12)', '.offset-md-6', '.offset-md-10'],
              answer: 0,
              why: 'Leaving 2 columns on the left (.offset-md-2) and 2 on the right centers an 8-column block.',
            },
          ],
        },
      ],
    },
    {
      id: 'u12l3',
      lessonNumber: 3,
      chapterNumber: 18,
      title: 'Bootstrap Components',
      summary: 'Tables, list groups, vertical/horizontal/inline forms, buttons & button groups, responsive images, cards, navbars, badges & alerts.',
      filmHref: 'ch18/',
      topics: [
        {
          title: '1. Bootstrap Tables & Contextual Classes',
          explanation: 'Adding `.table` to any HTML `<table>` adds clean horizontal dividers and 8px cell padding. Bootstrap also includes contextual color classes to highlight whole tables, rows, or individual cells.',
          points: [
            'Base class: `<table class="table">` (add `.table-striped`, `.table-bordered`, `.table-hover` for extras).',
            'Contextual classes: `.table-primary`, `.table-secondary`, `.table-success`, `.table-danger`, `.table-warning`, `.table-info`, `.table-light`, `.table-dark`.',
            'Apply contextual classes on `<table>`, `<thead>`, `<tr>`, or `<td>`.',
          ],
          syntax: '<table class="table">\n  <thead class="table-dark">...</thead>\n  <tr class="table-success">...</tr>\n</table>',
          code: {
            html: '<div class="container py-3">\n  <table class="table table-bordered">\n    <thead class="table-dark"><tr><th>Student</th><th>Score</th></tr></thead>\n    <tbody>\n      <tr class="table-success"><td>Sara</td><td>98%</td></tr>\n      <tr class="table-primary"><td>Omar</td><td>95%</td></tr>\n      <tr class="table-warning"><td>Nour</td><td>78%</td></tr>\n    </tbody>\n  </table>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Contextual Table',
            prompt: 'Create a `.table` with a `.table-dark` header row and at least one `.table-primary` or `.table-success` body row.',
            tasks: ['Add `<table class="table">`', 'Add `.table-dark` on `<thead>` or `<tr>`', 'Add `.table-primary` or `.table-success` on a `<tr>`'],
            checks: ['Has table.table', 'Has .table-dark', 'Has .table-primary or .table-success'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('table.table'));
              const c2 = !!(doc && doc.querySelector('.table-dark'));
              const c3 = !!(doc && doc.querySelector('.table-primary, .table-success'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean contextual Bootstrap table!' : 'Check table.table, .table-dark, and .table-primary / .table-success.' };
            },
            hint: '<table class="table"><thead class="table-dark"><tr><th>Item</th></tr></thead><tbody><tr class="table-success"><td>Done</td></tr></tbody></table>',
            solution: { html: '<div class="container py-3">\n  <table class="table">\n    <thead class="table-dark"><tr><th>Topic</th><th>Status</th></tr></thead>\n    <tbody>\n      <tr class="table-success"><td>Grid</td><td>Complete</td></tr>\n      <tr class="table-primary"><td>Tables</td><td>Active</td></tr>\n    </tbody>\n  </table>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which Bootstrap class gives an HTML `<table>` horizontal dividers and default 8px cell padding?',
              options: ['.table', '.list-group', '.card-body'],
              answer: 0,
              why: 'Adding .table to <table> applies Bootstrap\'s base table padding and border styling.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `<tr class="table-danger">` do inside a Bootstrap table?',
              options: ['Colors that row light red to highlight an error or warning state', 'Deletes the row', 'Centers the table on the page'],
              answer: 0,
              why: '.table-danger applies Bootstrap\'s red semantic danger tint to the table row.',
            },
          ],
        },
        {
          title: '2. Bootstrap List Groups (.list-group)',
          explanation: 'List groups display lists of items—such as menus, notifications, or task checklists—in a clean bordered box. Add `.list-group` to `<ul>` and `.list-group-item` to each `<li>`.',
          points: [
            'Base markup: `<ul class="list-group">` with `<li class="list-group-item">`.',
            'Add `.active` to highlight the selected item or `.disabled` to dim an unavailable item.',
            'Contextual item colors: `.list-group-item-success`, `.list-group-item-warning`, `.list-group-item-primary`.',
          ],
          syntax: '<ul class="list-group">\n  <li class="list-group-item active">Item 1</li>\n  <li class="list-group-item">Item 2</li>\n</ul>',
          code: {
            html: '<div class="container py-3">\n  <ul class="list-group">\n    <li class="list-group-item active">Lesson 1: Intro</li>\n    <li class="list-group-item">Lesson 2: Grid System</li>\n    <li class="list-group-item list-group-item-success">Lesson 3: Components</li>\n  </ul>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Styled List Group',
            prompt: 'Build a `.list-group` with at least 3 `.list-group-item` elements and mark one as `.active`.',
            tasks: ['Create `<ul class="list-group">`', 'Add 3+ `.list-group-item` items', 'Add `.active` to one item'],
            checks: ['Has .list-group', 'Has 3+ .list-group-item', 'One item has .active'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.list-group'));
              const c2 = !!(doc && doc.querySelectorAll('.list-group .list-group-item').length >= 3);
              const c3 = !!(doc && doc.querySelector('.list-group-item.active'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great list group!' : 'Check .list-group, 3+ .list-group-item elements, and .active.' };
            },
            hint: '<ul class="list-group"><li class="list-group-item active">One</li><li class="list-group-item">Two</li><li class="list-group-item">Three</li></ul>',
            solution: { html: '<div class="container py-3">\n  <ul class="list-group">\n    <li class="list-group-item active">HTML5</li>\n    <li class="list-group-item">CSS3</li>\n    <li class="list-group-item">Bootstrap 5</li>\n  </ul>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which two classes form a basic Bootstrap List Group?',
              options: ['.list-group on <ul> and .list-group-item on <li>', '.table on <ul> and .col on <li>', '.card on <ul> and .btn on <li>'],
              answer: 0,
              why: 'A basic list group wraps .list-group-item elements inside a .list-group container.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What visual effect does adding `.active` to a `.list-group-item` produce?',
              options: ['Highlights the item with a solid blue background and white text', 'Removes its border completely', 'Converts it into a table'],
              answer: 0,
              why: '.active indicates the currently selected list group item with Bootstrap\'s primary blue fill.',
            },
          ],
        },
        {
          title: '3. Bootstrap Forms (Vertical, Horizontal & Inline)',
          explanation: 'Bootstrap replaces tedious manual form CSS with `.form-label`, `.form-control`, and `.form-select`. It supports three form layouts: Vertical (default), Horizontal (label and input side by side in grid columns), and Inline (compact single-line controls).',
          points: [
            '`.form-label`: Clean spacing on `<label>`.',
            '`.form-control`: Full-width rounded inputs and `<textarea>` fields with focus highlights.',
            '`Vertical Form` (default): Stack `<label>` above `<input>` inside `.mb-3` wrappers.',
            '`Horizontal Form`: Use `.row.mb-3` with `.col-sm-3.col-form-label` and `.col-sm-9`.',
            '`Inline Form`: Use `.row.row-cols-lg-auto.g-3.align-items-center` to align fields on one line.',
          ],
          syntax: '<div class="mb-3">\n  <label class="form-label">Email</label>\n  <input type="email" class="form-control">\n</div>',
          code: {
            html: '<div class="container py-3">\n  <form>\n    <div class="mb-3">\n      <label class="form-label">Email Address</label>\n      <input type="email" class="form-control" placeholder="name@example.com">\n    </div>\n    <div class="row mb-3">\n      <label class="col-sm-3 col-form-label">Role</label>\n      <div class="col-sm-9"><select class="form-select"><option>Student</option><option>Instructor</option></select></div>\n    </div>\n    <button type="submit" class="btn btn-primary">Submit</button>\n  </form>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Vertical Login Form',
            prompt: 'Build a Bootstrap Vertical Form with `.mb-3`, `.form-label`, `.form-control` (email + password), and a `.btn.btn-primary` button.',
            tasks: ['Use `.form-label` and `.form-control` inside `.mb-3`', 'Include a `.btn.btn-primary` submit button'],
            checks: ['Has .form-label', 'Has .form-control', 'Has .btn.btn-primary'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.form-label'));
              const c2 = !!(doc && doc.querySelector('.form-control'));
              const c3 = !!(doc && doc.querySelector('.btn.btn-primary'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean Bootstrap form!' : 'Include .form-label, .form-control, and .btn.btn-primary.' };
            },
            hint: 'Wrap <label class="form-label"> and <input class="form-control"> in <div class="mb-3"> and add <button class="btn btn-primary">Sign In</button>.',
            solution: { html: '<div class="container py-3">\n  <form>\n    <div class="mb-3">\n      <label class="form-label">Email</label>\n      <input type="email" class="form-control" placeholder="student@school.edu">\n    </div>\n    <div class="mb-3">\n      <label class="form-label">Password</label>\n      <input type="password" class="form-control">\n    </div>\n    <button type="submit" class="btn btn-primary">Sign In</button>\n  </form>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which three form layouts does Bootstrap support?',
              options: ['Vertical (default), Horizontal, and Inline', 'Circular, Diagonal, and 3D', 'Modal, Carousel, and Tooltip'],
              answer: 0,
              why: 'Bootstrap forms support Vertical (stacked), Horizontal (grid row), and Inline (single-line) layouts.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What class must you add to `<input type="text">` so it stretches cleanly with Bootstrap padding and focus styles?',
              options: ['.form-control', '.btn-control', '.table-control'],
              answer: 0,
              why: '.form-control styles text inputs, email fields, password fields, and textareas.',
            },
          ],
        },
        {
          title: '4. Buttons, Outline Variants, Sizes & Groups',
          explanation: 'Bootstrap buttons use `.btn` plus semantic color classes on `<button>`, `<a>`, or `<input>`. You can create outline buttons, scale them up or down, stretch them full width, or join them into a button group.',
          points: [
            'Solid buttons: `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-danger`, `.btn-warning`, `.btn-info`, `.btn-dark`.',
            'Outline buttons: `.btn-outline-primary`, `.btn-outline-success`, `.btn-outline-danger`, etc.',
            'Sizes: `.btn-lg` (large) and `.btn-sm` (small).',
            'Block (full-width) button: Wrap inside `<div class="d-grid">`.',
            'Button group: Wrap buttons inside `<div class="btn-group">` and add `.active` to the selected button.',
          ],
          syntax: '<button class="btn btn-primary btn-lg">Big</button>\n<button class="btn btn-outline-danger btn-sm">Small</button>\n<div class="btn-group">...</div>',
          code: {
            html: '<div class="container py-3">\n  <button class="btn btn-primary btn-lg">Large Primary</button>\n  <button class="btn btn-outline-success btn-sm">Small Outline</button>\n  <div class="btn-group mt-3 d-block">\n    <button class="btn btn-dark active">Day</button>\n    <button class="btn btn-dark">Week</button>\n    <button class="btn btn-dark">Month</button>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Buttons & Button Group',
            prompt: 'Create a `.btn.btn-primary.btn-lg` button, a `.btn.btn-outline-danger.btn-sm` button, and a `.btn-group` containing at least 2 `.btn` buttons.',
            tasks: ['Add `.btn.btn-primary.btn-lg`', 'Add `.btn.btn-outline-danger.btn-sm`', 'Add `.btn-group` with 2+ `.btn` buttons'],
            checks: ['Has .btn-primary.btn-lg', 'Has .btn-outline-danger.btn-sm', 'Has .btn-group with 2+ .btn'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.btn.btn-primary.btn-lg'));
              const c2 = !!(doc && doc.querySelector('.btn.btn-outline-danger.btn-sm'));
              const c3 = !!(doc && doc.querySelectorAll('.btn-group .btn').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome button styling!' : 'Check all three button requirements.' };
            },
            hint: 'Add both standalone buttons and <div class="btn-group"><button class="btn btn-secondary">1</button><button class="btn btn-secondary">2</button></div>.',
            solution: { html: '<div class="container py-3">\n  <button class="btn btn-primary btn-lg">Save</button>\n  <button class="btn btn-outline-danger btn-sm">Delete</button>\n  <div class="btn-group ms-2">\n    <button class="btn btn-dark active">Left</button>\n    <button class="btn btn-dark">Right</button>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which class makes a Bootstrap button larger than normal?',
              options: ['.btn-lg', '.btn-sm', '.btn-outline-primary'],
              answer: 0,
              why: '.btn-lg scales a button larger, while .btn-sm makes it smaller.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How do you style a clickable link `<a>` so it looks like a green outline button?',
              options: ['`<a href="#" class="btn btn-outline-success">Click</a>`', '`<a href="#" class="table-success">Click</a>`', '`<a href="#" class="form-control">Click</a>`'],
              answer: 0,
              why: 'Button classes (.btn + .btn-outline-success) work directly on <a>, <button>, and <input> elements.',
            },
          ],
        },
        {
          title: '5. Responsive Images (.img-fluid) & Cards (.card)',
          explanation: 'Bootstrap makes images responsive with `.img-fluid` (`max-width: 100%; height: auto;`) and gives you flexible `.card` containers for combining images, headers, text, and action buttons.',
          points: [
            '`.img-fluid`: Prevents oversized images from overflowing their parent container.',
            'Image shapes: `.rounded`, `.rounded-circle`, `.img-thumbnail`.',
            '`.card` structure: `.card-header`, `.card-img-top`, `.card-body` (with `.card-title` and `.card-text`), and `.card-footer`.',
            'Bootstrap 5 replaced the old Media Object with Flexbox + spacing utilities (`d-flex`, `me-3`).',
          ],
          syntax: '<div class="card" style="width: 18rem;">\n  <img src="..." class="card-img-top img-fluid">\n  <div class="card-body">\n    <h5 class="card-title">Title</h5>\n    <p class="card-text">Details</p>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="card" style="max-width: 22rem;">\n    <div class="card-header fw-bold">Featured Course</div>\n    <div class="card-body">\n      <h5 class="card-title">Bootstrap Cards</h5>\n      <p class="card-text">Cards group titles, text, and buttons cleanly.</p>\n      <a href="#" class="btn btn-primary">Open</a>\n    </div>\n    <div class="card-footer text-muted">Updated Today</div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Build a Bootstrap Card',
            prompt: 'Create a `.card` with a `.card-body`, a `.card-title`, a `.card-text`, and a `.btn.btn-primary` link/button inside.',
            tasks: ['Add `.card` > `.card-body`', 'Add `.card-title` and `.card-text`', 'Add `.btn.btn-primary`'],
            checks: ['Has .card > .card-body', 'Has .card-title & .card-text', 'Has .btn.btn-primary'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.card .card-body'));
              const c2 = !!(doc && doc.querySelector('.card .card-title') && doc.querySelector('.card .card-text'));
              const c3 = !!(doc && doc.querySelector('.card .btn.btn-primary'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean Bootstrap Card built!' : 'Ensure .card > .card-body contains .card-title, .card-text, and .btn.btn-primary.' };
            },
            hint: '<div class="card"><div class="card-body"><h5 class="card-title">...</h5><p class="card-text">...</p><a class="btn btn-primary">Go</a></div></div>',
            solution: { html: '<div class="container py-3">\n  <div class="card" style="max-width: 22rem;">\n    <div class="card-body">\n      <h5 class="card-title">Web Design Card</h5>\n      <p class="card-text">Flexible content container in Bootstrap 5.</p>\n      <a href="#" class="btn btn-primary">Read More</a>\n    </div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which two CSS rules does `.img-fluid` apply to make images responsive?',
              options: ['max-width: 100%; and height: auto;', 'width: 2000px; and height: 50px;', 'display: none;'],
              answer: 0,
              why: 'max-width: 100% and height: auto keep images inside their container while preserving aspect ratio.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which class wraps the padded main text and button area inside a `.card`?',
              options: ['.card-body', '.table-body', '.modal-dialog'],
              answer: 0,
              why: '.card-body provides clean internal padding for card titles, paragraphs, and buttons.',
            },
          ],
        },
        {
          title: '6. Navbar, Badges & Alert Messages',
          explanation: 'Navbars create responsive top navigation headers that collapse on small devices. Badges highlight counters or status labels inline, and Alerts display eight contextual feedback banners—including dismissible alerts with a close button.',
          points: [
            '`.navbar`: Responsive header (`navbar-expand-lg`) with `.navbar-brand` (text or height-sized logo `<img>`) and `.navbar-nav`.',
            '`.badge`: Inline tag or counter paired with background utilities like `.bg-primary`, `.bg-success`, `.bg-danger`, `.rounded-pill`.',
            '`.alert`: Attention boxes in 8 variants (`.alert-success`, `.alert-danger`, `.alert-warning`, `.alert-info`, etc.); add `.alert-dismissible` + `.btn-close` (`data-bs-dismiss="alert"`).',
          ],
          syntax: '<span class="badge bg-primary">New</span>\n<div class="alert alert-warning alert-dismissible fade show">Warning!<button class="btn-close" data-bs-dismiss="alert"></button></div>',
          code: {
            html: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-3">\n  <div class="container">\n    <a class="navbar-brand" href="#">WE School <span class="badge bg-warning text-dark">v5</span></a>\n  </div>\n</nav>\n<div class="container">\n  <div class="alert alert-success alert-dismissible fade show">\n    All components ready! Click &times; to dismiss.\n    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Navbar, Badge & Dismissible Alert',
            prompt: 'Create a `.navbar` containing a `.navbar-brand` with a `.badge`, plus a dismissible `.alert.alert-warning.alert-dismissible` with a `.btn-close` button.',
            tasks: ['Add `.navbar` with `.navbar-brand` and `.badge`', 'Add `.alert.alert-warning.alert-dismissible` with `.btn-close`'],
            checks: ['Has .navbar .navbar-brand .badge', 'Has .alert-warning.alert-dismissible', 'Has .btn-close'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.navbar .navbar-brand') && doc.querySelector('.badge'));
              const c2 = !!(doc && doc.querySelector('.alert.alert-warning.alert-dismissible'));
              const c3 = !!(doc && doc.querySelector('.alert .btn-close'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great! Try clicking the × close button on your alert!' : 'Check .navbar/.badge, .alert-warning.alert-dismissible, and .btn-close.' };
            },
            hint: 'Add <nav class="navbar bg-dark navbar-dark"><div class="container"><a class="navbar-brand">Brand <span class="badge bg-primary">1</span></a></div></nav> and a dismissible alert.',
            solution: { html: '<nav class="navbar navbar-dark bg-dark mb-3">\n  <div class="container">\n    <a class="navbar-brand" href="#">Portal <span class="badge bg-info text-dark">New</span></a>\n  </div>\n</nav>\n<div class="container">\n  <div class="alert alert-warning alert-dismissible fade show">\n    Check your work before submitting!\n    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'How does Bootstrap\'s `.navbar` behave on small mobile screens when `.navbar-expand-lg` is used?',
              options: ['It collapses into a compact toggle menu and expands horizontally on larger screens', 'It disappears permanently', 'It turns into a table'],
              answer: 0,
              why: 'Responsive navbars collapse on small viewports and expand horizontally on medium/large screens.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `data-bs-dismiss="alert"` on `.btn-close` inside `.alert-dismissible` allow the user to do?',
              options: ['Close and remove the alert banner when clicked', 'Submit an HTML form', 'Open a carousel'],
              answer: 0,
              why: 'data-bs-dismiss="alert" hooks into Bootstrap\'s alert plug-in to dismiss the alert on click.',
            },
          ],
        },
      ],
    },
    {
      id: 'u12l4',
      lessonNumber: 4,
      chapterNumber: 19,
      title: 'Bootstrap Plug-ins',
      summary: 'Bootstrap JS + Popper & the HTML Data API, Modals, Dropdowns, Accordion / Collapse, and Carousels.',
      filmHref: 'ch19/',
      topics: [
        {
          title: '1. Bootstrap JS, Popper & the Data API',
          explanation: 'Bootstrap\'s optional JavaScript bundle (`bootstrap.bundle.min.js`, which includes `Popper`) brings interactive plug-ins to life. Using Bootstrap\'s **Data API**, you can activate most plug-ins directly from HTML attributes without writing a single line of JavaScript.',
          analogy: 'Data attributes (`data-bs-toggle`, `data-bs-target`) act like remote-control stickers on HTML buttons—Bootstrap\'s JS listens automatically and knows which component to open.',
          points: [
            '`Data API`: Activate plug-ins in HTML using `data-bs-toggle` (plug-in name) and `data-bs-target` (target ID).',
            '`Zero custom JS needed` for standard Modals, Dropdowns, Collapse/Accordions, and Carousels.',
            '`Popper` is bundled inside `bootstrap.bundle.min.js` to position dropdowns, tooltips, and popovers.',
            '`Framework note`: Because Bootstrap JS modifies the DOM directly, it is not fully compatible with virtual-DOM frameworks like React, Vue, or Angular.',
          ],
          syntax: '<button data-bs-toggle="collapse" data-bs-target="#panel">Toggle</button>',
          code: {
            html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#demoPanel">Toggle with Data API</button>\n  <div id="demoPanel" class="collapse mt-2">\n    <div class="card card-body">Activated using data-bs-toggle and data-bs-target — zero JS written!</div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Data API Toggle',
            prompt: 'Create a button with `data-bs-toggle="collapse"` and `data-bs-target="#apiNote"` controlling a `<div id="apiNote" class="collapse">`.',
            tasks: ['Button has `data-bs-toggle="collapse"` and `data-bs-target="#apiNote"`', 'Div has `id="apiNote"` and class `collapse`'],
            checks: ['Trigger button valid', 'Has #apiNote.collapse'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('[data-bs-toggle="collapse"][data-bs-target="#apiNote"]'));
              const c2 = !!(doc && doc.querySelector('#apiNote.collapse'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Data API toggle works! Click the button in the preview.' : 'Check data-bs-toggle, data-bs-target="#apiNote", and #apiNote.collapse.' };
            },
            hint: '<button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#apiNote">Toggle</button><div id="apiNote" class="collapse">Hello</div>',
            solution: { html: '<div class="container py-3">\n  <button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#apiNote">Read Note</button>\n  <div id="apiNote" class="collapse mt-2"><div class="card card-body">Bootstrap Data API requires zero custom JS!</div></div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'How can you activate most Bootstrap plug-ins without writing JavaScript?',
              options: ['By using Bootstrap\'s Data API (`data-bs-toggle` and `data-bs-target`) in HTML', 'By installing jQuery 1.0', 'By writing SQL queries'],
              answer: 0,
              why: 'The Data API lets HTML data attributes trigger Bootstrap JavaScript plug-ins automatically.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why is Bootstrap\'s JavaScript not recommended for direct use inside React, Vue, or Angular?',
              options: ['Because Bootstrap JS mutates the DOM directly, conflicting with virtual-DOM frameworks', 'Because React cannot load CSS files', 'Because Bootstrap only works in Firefox'],
              answer: 0,
              why: 'React, Vue, and Angular manage the DOM themselves and conflict with Bootstrap\'s direct DOM manipulation.',
            },
          ],
        },
        {
          title: '2. Bootstrap Modals (.modal)',
          explanation: 'A Modal is a dialog box or popup window displayed over the page for important alerts, session warnings, or confirmations before critical actions like saving or deleting data.',
          points: [
            'Required hierarchy: `.modal.fade` -> `.modal-dialog` -> `.modal-content`.',
            'Inside `.modal-content`: `.modal-header`, `.modal-body`, and `.modal-footer`.',
            'Trigger button: `data-bs-toggle="modal"` and `data-bs-target="#myModal"`.',
            'Close button: `data-bs-dismiss="modal"` on the header `.btn-close` or footer Close button.',
          ],
          syntax: '<button data-bs-toggle="modal" data-bs-target="#m1">Open</button>\n<div class="modal fade" id="m1"><div class="modal-dialog"><div class="modal-content">...</div></div></div>',
          code: {
            html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#saveModal">Open Confirmation Modal</button>\n  <div class="modal fade" id="saveModal" tabindex="-1">\n    <div class="modal-dialog">\n      <div class="modal-content">\n        <div class="modal-header">\n          <h5 class="modal-title">Save Changes?</h5>\n          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>\n        </div>\n        <div class="modal-body">Are you sure you want to save your project?</div>\n        <div class="modal-footer">\n          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>\n          <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Confirm</button>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Working Modal Dialog',
            prompt: 'Build a complete Modal (`#myModal`) with `.modal-dialog`, `.modal-content`, `.modal-header`, `.modal-body`, `.modal-footer`, and a trigger button.',
            tasks: ['Add trigger button with `data-bs-toggle="modal"` and `data-bs-target="#myModal"`', 'Add `#myModal.modal` > `.modal-dialog` > `.modal-content`', 'Include `.modal-header`, `.modal-body`, and `.modal-footer`'],
            checks: ['Trigger button valid', '.modal-dialog > .modal-content', 'Header, body & footer'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('[data-bs-toggle="modal"][data-bs-target="#myModal"]'));
              const c2 = !!(doc && doc.querySelector('#myModal.modal .modal-dialog .modal-content'));
              const c3 = !!(doc && doc.querySelector('#myModal .modal-header') && doc.querySelector('#myModal .modal-body') && doc.querySelector('#myModal .modal-footer'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Click your button in the preview to launch the Modal!' : 'Check #myModal structure and trigger attributes.' };
            },
            hint: 'Wrap .modal-header, .modal-body, and .modal-footer inside .modal-content inside .modal-dialog inside #myModal.modal.',
            solution: { html: '<div class="container py-3">\n  <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#myModal">Launch Modal</button>\n  <div class="modal fade" id="myModal" tabindex="-1">\n    <div class="modal-dialog">\n      <div class="modal-content">\n        <div class="modal-header"><h5 class="modal-title">Hello Modal</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>\n        <div class="modal-body">Important message inside dialog!</div>\n        <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button></div>\n      </div>\n    </div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What are the three structural sections inside `.modal-content`?',
              options: ['.modal-header, .modal-body, and .modal-footer', '.card-top, .card-mid, and .card-end', '.row, .col, and .container'],
              answer: 0,
              why: 'Modals contain .modal-header (title/close), .modal-body (message), and .modal-footer (action buttons).',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which attribute on a button inside a modal closes the dialog without writing JavaScript?',
              options: ['data-bs-dismiss="modal"', 'data-bs-ride="carousel"', 'href="close"'],
              answer: 0,
              why: 'data-bs-dismiss="modal" instructs Bootstrap\'s Modal plug-in to close the active modal.',
            },
          ],
        },
        {
          title: '3. Bootstrap Dropdowns (.dropdown)',
          explanation: 'Dropdowns display a toggleable menu of links or actions when a user clicks a button or link—powered by Popper and the Data API.',
          points: [
            'Wrapper: `<div class="dropdown">`.',
            'Trigger: `<button class="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">`.',
            'Menu: `<ul class="dropdown-menu">` containing `<li><a class="dropdown-item" href="#">...</a></li>`.',
          ],
          syntax: '<div class="dropdown">\n  <button class="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">Menu</button>\n  <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Link</a></li></ul>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="dropdown">\n    <button class="btn btn-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">Choose Unit</button>\n    <ul class="dropdown-menu">\n      <li><a class="dropdown-item" href="#">Unit 9: HTML &amp; CSS</a></li>\n      <li><a class="dropdown-item" href="#">Unit 12: Bootstrap 5</a></li>\n    </ul>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Dropdown Menu',
            prompt: 'Build a `.dropdown` with a `.dropdown-toggle` button (`data-bs-toggle="dropdown"`) and a `.dropdown-menu` with at least 2 `.dropdown-item` links.',
            tasks: ['Add `.dropdown` > `.dropdown-toggle[data-bs-toggle="dropdown"]`', 'Add `.dropdown-menu` with 2+ `.dropdown-item` links'],
            checks: ['Has .dropdown-toggle', 'Has .dropdown-menu with 2+ .dropdown-item'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.dropdown .dropdown-toggle[data-bs-toggle="dropdown"]'));
              const c2 = !!(doc && doc.querySelectorAll('.dropdown .dropdown-menu .dropdown-item').length >= 2);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Click your dropdown button in the preview!' : 'Include .dropdown-toggle[data-bs-toggle="dropdown"] and .dropdown-menu with 2+ .dropdown-item elements.' };
            },
            hint: '<div class="dropdown"><button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Options</button><ul class="dropdown-menu"><li><a class="dropdown-item" href="#">One</a></li><li><a class="dropdown-item" href="#">Two</a></li></ul></div>',
            solution: { html: '<div class="container py-3">\n  <div class="dropdown">\n    <button class="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">Actions</button>\n    <ul class="dropdown-menu">\n      <li><a class="dropdown-item" href="#">Edit</a></li>\n      <li><a class="dropdown-item" href="#">Share</a></li>\n    </ul>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which class must be applied to the `<ul>` holding dropdown options?',
              options: ['.dropdown-menu', '.dropdown-toggle', '.list-group'],
              answer: 0,
              why: '.dropdown-menu wraps the floating list of .dropdown-item links.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why does a Bootstrap Dropdown need `bootstrap.bundle.min.js`?',
              options: ['Because Bootstrap\'s JS + Popper open and position the dropdown menu on click', 'Because HTML cannot render `<ul>` without JS', 'Because CSS cannot color buttons'],
              answer: 0,
              why: 'Popper calculates menu placement and Bootstrap JS toggles the open state via data-bs-toggle="dropdown".',
            },
          ],
        },
        {
          title: '4. Accordion & Collapse Plug-in',
          explanation: 'An Accordion is a stack of collapsible panels used to organize large amounts of FAQ or navigation content inside a compact area. It is powered by Bootstrap\'s **Collapse** plug-in without writing any JavaScript.',
          points: [
            'Container: `<div class="accordion" id="myAcc">` holding `.accordion-item` panels.',
            'Header button: `<button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#panel1">`.',
            'Body wrapper: `<div id="panel1" class="accordion-collapse collapse show" data-bs-parent="#myAcc">` > `.accordion-body`.',
            'Use `.show` on the panel that should start expanded, and `data-bs-parent` so opening one panel closes the others.',
          ],
          syntax: '<div class="accordion" id="acc">\n  <div class="accordion-item">\n    <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#c1">Q1</button></h2>\n    <div id="c1" class="accordion-collapse collapse show"><div class="accordion-body">A1</div></div>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="accordion" id="faqAcc">\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#q1">What is Collapse?</button></h2>\n      <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faqAcc"><div class="accordion-body">A plug-in to show and hide content!</div></div>\n    </div>\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q2">Need custom JS?</button></h2>\n      <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAcc"><div class="accordion-body">No! Data API handles it.</div></div>\n    </div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · 2-Panel Accordion',
            prompt: 'Build an `.accordion` with at least 2 `.accordion-item` panels using `.accordion-button` (`data-bs-toggle="collapse"`) and `.accordion-collapse`.',
            tasks: ['Create `.accordion` with 2+ `.accordion-item` panels', 'Include `.accordion-collapse.collapse` and `.accordion-body`'],
            checks: ['Has 2+ .accordion-item', 'Has .accordion-collapse.collapse', 'Has data-bs-toggle="collapse"'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelectorAll('.accordion .accordion-item').length >= 2);
              const c2 = !!(doc && doc.querySelector('.accordion .accordion-collapse.collapse'));
              const c3 = !!(doc && doc.querySelector('.accordion [data-bs-toggle="collapse"]'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great Accordion! Click the headers in the preview to expand and collapse.' : 'Check 2+ .accordion-item panels, .accordion-collapse.collapse, and data-bs-toggle="collapse".' };
            },
            hint: 'Add two .accordion-item blocks inside .accordion with unique target IDs like #p1 and #p2.',
            solution: { html: '<div class="container py-3">\n  <div class="accordion" id="accDemo">\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#p1">Section 1</button></h2>\n      <div id="p1" class="accordion-collapse collapse show" data-bs-parent="#accDemo"><div class="accordion-body">First panel content.</div></div>\n    </div>\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p2">Section 2</button></h2>\n      <div id="p2" class="accordion-collapse collapse" data-bs-parent="#accDemo"><div class="accordion-body">Second panel content.</div></div>\n    </div>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Which Bootstrap plug-in powers the Accordion component?',
              options: ['The Collapse plug-in', 'The Carousel plug-in', 'The Table plug-in'],
              answer: 0,
              why: 'Accordions are built using Bootstrap\'s Collapse plug-in.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `class="accordion-collapse collapse show"` do on the first accordion panel?',
              options: ['Starts that panel expanded/visible when the page loads', 'Hides it permanently', 'Turns it into a modal'],
              answer: 0,
              why: 'Adding .show makes a collapsible panel open by default on initial page load.',
            },
          ],
        },
        {
          title: '5. Bootstrap Carousel (.carousel)',
          explanation: 'The Carousel—also called a slideshow or image slider—cycles through images, text, or cards inside a compact space with optional slide indicators and Previous/Next navigation controls.',
          points: [
            'Outer wrapper: `<div id="mySlide" class="carousel slide" data-bs-ride="carousel">`.',
            '`.carousel-inner` holds the slides, each with `.carousel-item`.',
            'Important rule: Exactly one `.carousel-item` must have `.active` so the slideshow knows which slide to show first.',
            'Navigation controls: `.carousel-control-prev` (`data-bs-slide="prev"`) and `.carousel-control-next` (`data-bs-slide="next"`).',
          ],
          syntax: '<div id="c1" class="carousel slide">\n  <div class="carousel-inner">\n    <div class="carousel-item active">Slide 1</div>\n    <div class="carousel-item">Slide 2</div>\n  </div>\n  <button class="carousel-control-prev" data-bs-target="#c1" data-bs-slide="prev">...</button>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div id="heroCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner rounded">\n      <div class="carousel-item active bg-primary text-white p-5 text-center"><h4>Slide 1: Welcome</h4></div>\n      <div class="carousel-item bg-success text-white p-5 text-center"><h4>Slide 2: Bootstrap 5</h4></div>\n    </div>\n    <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n    <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Interactive Carousel',
            prompt: 'Build a `#myCarousel.carousel.slide` with `.carousel-inner`, at least 2 `.carousel-item` slides (one `.active`), and `.carousel-control-prev` / `.carousel-control-next` buttons.',
            tasks: ['Create `#myCarousel.carousel.slide`', 'Add `.carousel-inner` with 2+ `.carousel-item` (one `.active`)', 'Add `.carousel-control-prev` and `.carousel-control-next`'],
            checks: ['Has #myCarousel.carousel', '2+ .carousel-item (1 .active)', 'Prev & Next controls'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('#myCarousel.carousel'));
              const c2 = !!(doc && doc.querySelectorAll('#myCarousel .carousel-inner .carousel-item').length >= 2 && doc.querySelector('#myCarousel .carousel-item.active'));
              const c3 = !!(doc && doc.querySelector('#myCarousel .carousel-control-prev') && doc.querySelector('#myCarousel .carousel-control-next'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome Carousel! Click the left/right arrows in the preview.' : 'Check #myCarousel, 2+ .carousel-item (.active on one), and prev/next buttons.' };
            },
            hint: 'Make sure the prev/next buttons have data-bs-target="#myCarousel" and data-bs-slide="prev" / "next".',
            solution: { html: '<div class="container py-3">\n  <div id="myCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner rounded">\n      <div class="carousel-item active bg-dark text-white p-5 text-center"><h4>Slide 1</h4></div>\n      <div class="carousel-item bg-primary text-white p-5 text-center"><h4>Slide 2</h4></div>\n    </div>\n    <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n    <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What happens if you forget to add `.active` to one of the `.carousel-item` slides?',
              options: ['The carousel will not display any initial slide', 'All slides show stacked vertically', 'The browser deletes the carousel'],
              answer: 0,
              why: 'Bootstrap requires .active on one .carousel-item so the carousel knows which slide is initially visible.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Can a Bootstrap Carousel display text headings and cards instead of only images?',
              options: ['Yes — any HTML content (images, text, or cards) can live inside `.carousel-item`', 'No — only `.jpg` images are allowed', 'Only inside `<table>` elements'],
              answer: 0,
              why: 'A Carousel can showcase images, text, or combined HTML content.',
            },
          ],
        },
      ],
    },
    {
      id: 'u12l5',
      lessonNumber: 5,
      chapterNumber: 20,
      title: 'Project: HTML, CSS & Bootstrap Website',
      summary: 'Full capstone website combining semantic HTML5, custom CSS gradients/Flexbox, Bootstrap Navbar, Hero, 4-col Features Grid, Carousel, Footer & JS bundle.',
      filmHref: 'ch20/',
      topics: [
        {
          title: '1. Project Document Structure & Flex Gradient Body',
          explanation: 'Our capstone website blends semantic HTML5, Bootstrap 5 classes, and custom CSS. The `<body>` uses a purple-to-blue `linear-gradient` background, white text, and a vertical Flexbox column (`min-height: 100vh`) so the footer stays anchored at the bottom.',
          points: [
            '`background: linear-gradient(to right, #6a11cb, #2575fc);` creates the purple-to-blue gradient.',
            '`color: white;` ensures crisp contrast over the dark gradient.',
            '`display: flex; flex-direction: column; min-height: 100vh;` arranges page sections vertically across the full viewport height.',
          ],
          syntax: 'body {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}',
          code: {
            html: '<div class="container py-5 text-center">\n  <h1>Gradient Flex Page</h1>\n  <p class="lead">Vertical Flexbox + linear-gradient(to right, #6a11cb, #2575fc)</p>\n</div>',
            css: 'body {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  padding: 0;\n}',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'css',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Gradient Flex Body',
            prompt: 'Style `body` in the CSS tab with `linear-gradient(to right, #6a11cb, #2575fc)`, `display: flex`, `flex-direction: column`, and `min-height: 100vh`.',
            tasks: ['Set `background: linear-gradient(...)` on `body`', 'Set `display: flex` and `flex-direction: column` on `body`'],
            checks: ['Body has linear-gradient', 'Body display: flex', 'Body flex-direction: column'],
            bootstrap: true,
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const cs = win.getComputedStyle(doc.body);
              const c1 = (cs.backgroundImage || '').includes('linear-gradient');
              const c2 = cs.display === 'flex';
              const c3 = cs.flexDirection === 'column';
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome gradient & vertical flex layout!' : 'Check body CSS for linear-gradient, display: flex, and flex-direction: column.' };
            },
            hint: 'In the CSS tab write: body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; display: flex; flex-direction: column; min-height: 100vh; }',
            solution: { css: 'body {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  padding: 0;\n}' },
          },
          theoryQuestions: [
            {
              q: 'Why does the project set `display: flex; flex-direction: column; min-height: 100vh;` on `<body>`?',
              options: ['To arrange page sections vertically and keep the footer at the bottom of the screen', 'To turn all text purple', 'To create a 4-column grid inside body'],
              answer: 0,
              why: 'A vertical flex column with min-height: 100vh ensures the footer naturally sits at the bottom of the viewport.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which CSS function creates the smooth transition from `#6a11cb` to `#2575fc`?',
              options: ['linear-gradient(...)', 'background-color', 'border-radius'],
              answer: 0,
              why: 'linear-gradient() generates a smooth directional color blend for background images.',
            },
          ],
        },
        {
          title: '2. Responsive Navigation Bar (<nav>)',
          explanation: 'The top `<nav>` element uses Bootstrap\'s `.navbar` component with `.navbar-brand` for the website logo/title and `.navbar-nav` containing `.nav-item` links.',
          points: [
            '`<nav class="navbar navbar-expand-lg ...">`: Collapses on mobile and displays horizontally on desktop.',
            '`<a class="navbar-brand">`: Highlights the website brand/logo and links to home.',
            '`<ul class="navbar-nav">` and `<li class="nav-item">`: Wrap navigation `<a class="nav-link">` links.',
          ],
          syntax: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">MySite</a>\n    <ul class="navbar-nav ms-auto"><li class="nav-item"><a class="nav-link" href="#">Home</a></li></ul>\n  </div>\n</nav>',
          code: {
            html: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">MyProject</a>\n    <ul class="navbar-nav ms-auto">\n      <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>\n      <li class="nav-item"><a class="nav-link" href="#">Features</a></li>\n      <li class="nav-item"><a class="nav-link" href="#">Gallery</a></li>\n    </ul>\n  </div>\n</nav>',
            css: 'body { padding: 0; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Project Navbar',
            prompt: 'Build a `<nav class="navbar ...">` with a `.navbar-brand` and a `.navbar-nav` list containing at least 2 `.nav-item` links.',
            tasks: ['Use `<nav class="navbar ...">`', 'Add `.navbar-brand`', 'Add `.navbar-nav` with 2+ `.nav-item` elements'],
            checks: ['Has nav.navbar', 'Has .navbar-brand', 'Has .navbar-nav with 2+ .nav-item'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('nav.navbar'));
              const c2 = !!(doc && doc.querySelector('nav.navbar .navbar-brand'));
              const c3 = !!(doc && doc.querySelectorAll('nav.navbar .navbar-nav .nav-item').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean project navbar!' : 'Check nav.navbar, .navbar-brand, and 2+ .nav-item items.' };
            },
            hint: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark"><div class="container"><a class="navbar-brand">Brand</a><ul class="navbar-nav"><li class="nav-item"><a class="nav-link">Home</a></li><li class="nav-item"><a class="nav-link">About</a></li></ul></div></nav>',
            solution: { html: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">WE Project</a>\n    <ul class="navbar-nav ms-auto">\n      <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>\n      <li class="nav-item"><a class="nav-link" href="#">Features</a></li>\n    </ul>\n  </div>\n</nav>' },
          },
          theoryQuestions: [
            {
              q: 'Which HTML tag defines the navigation bar in the project?',
              options: ['`<nav>`', '`<footer>`', '`<table>`'],
              answer: 0,
              why: '<nav> semantically defines the website\'s navigation bar.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In the project navbar, which tag wraps each individual navigation link inside `<ul class="navbar-nav">`?',
              options: ['`<li class="nav-item">`', '`<p class="lead">`', '`<div class="modal">`'],
              answer: 0,
              why: 'Each navigation link sits inside an <li class="nav-item"> list item.',
            },
          ],
        },
        {
          title: '3. Hero Section & Large CTA Button',
          explanation: 'The Hero section sits right below the navbar to present the website\'s main headline (`<h1>`), brief summary (`<p>`), and a prominent call-to-action button styled with `.btn.btn-primary.btn-lg`.',
          points: [
            'HTML structure: `<div class="hero">` with `<h1>`, `<p>`, and `<a class="btn btn-primary btn-lg">`.',
            'Custom CSS: `.hero { padding: 100px 0; text-align: center; }` gives generous vertical breathing room and centered text.',
          ],
          syntax: '.hero { padding: 100px 0; text-align: center; }\n<div class="hero"><h1>Title</h1><p>Info</p><a class="btn btn-primary btn-lg">Start</a></div>',
          code: {
            html: '<div class="hero">\n  <h1>Welcome to Our Project</h1>\n  <p class="lead">Combining HTML5, Custom CSS, and Bootstrap 5.</p>\n  <a href="#features" class="btn btn-primary btn-lg">Explore Features</a>\n</div>',
            css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; }\n.hero { padding: 80px 0; text-align: center; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Hero Banner',
            prompt: 'Create a `.hero` section with an `<h1>`, a `<p>`, and an `<a class="btn btn-primary btn-lg">` button, styled with `text-align: center` in CSS.',
            tasks: ['Add `.hero` with `<h1>` and `<p>`', 'Add `.btn.btn-primary.btn-lg` inside `.hero`', 'Center `.hero` with CSS `text-align: center`'],
            checks: ['Has .hero with h1 & p', 'Has .btn.btn-primary.btn-lg', '.hero text-align: center'],
            bootstrap: true,
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const hero = doc.querySelector('.hero');
              const c1 = !!(hero && hero.querySelector('h1') && hero.querySelector('p'));
              const c2 = !!(hero && hero.querySelector('.btn.btn-primary.btn-lg'));
              const c3 = !!(hero && win.getComputedStyle(hero).textAlign === 'center');
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great Hero banner!' : 'Check .hero HTML elements and text-align: center CSS.' };
            },
            hint: 'Add <div class="hero"><h1>...</h1><p>...</p><a class="btn btn-primary btn-lg">...</a></div> and .hero { padding: 80px 0; text-align: center; }.',
            solution: { html: '<div class="hero">\n  <h1>Build Fast Websites</h1>\n  <p>HTML5 + CSS3 + Bootstrap 5</p>\n  <a href="#" class="btn btn-primary btn-lg">Get Started</a>\n</div>', css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; }\n.hero { padding: 80px 0; text-align: center; }' },
          },
          theoryQuestions: [
            {
              q: 'What is the main purpose of the `.hero` section on a landing page?',
              options: ['To highlight the main message and primary call-to-action at the top of the page', 'To hold copyright notices at the bottom', 'To store hidden JavaScript variables'],
              answer: 0,
              why: 'The Hero section introduces the site\'s purpose with a bold headline and action button.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which Bootstrap classes style the Hero\'s large blue call-to-action button?',
              options: ['.btn .btn-primary .btn-lg', '.table .table-primary', '.alert .alert-lg'],
              answer: 0,
              why: '.btn gives button shape, .btn-primary makes it blue, and .btn-lg enlarges it.',
            },
          ],
        },
        {
          title: '4. Four-Column Features Grid (.col-md-3)',
          explanation: 'Below the Hero sits the Features section built with Bootstrap\'s grid: four `.col-md-3.feature` columns inside a `.row`. Because `3 × 4 = 12`, they sit in 4 columns on medium+ screens and stack cleanly on mobile phones.',
          points: [
            'Grid structure: `<div class="container"><div class="row">` with four `<div class="col-md-3 feature">`.',
            'Custom CSS: `.feature { text-align: center; margin: 20px 0; }` spaces and centers each card.',
            'Icon styling: `.feature-icon { font-size: 50px; margin-bottom: 20px; }` makes feature icons stand out.',
          ],
          syntax: '<div class="container">\n  <div class="row">\n    <div class="col-md-3 feature"><div class="feature-icon">★</div><h5>Title</h5></div>\n    ... (4 columns total)\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="row">\n    <div class="col-md-3 feature"><div class="feature-icon">⚡</div><h5>Fast</h5><p>Quick templates</p></div>\n    <div class="col-md-3 feature"><div class="feature-icon">📱</div><h5>Responsive</h5><p>Mobile-first</p></div>\n    <div class="col-md-3 feature"><div class="feature-icon">🎨</div><h5>Styled</h5><p>Custom CSS</p></div>\n    <div class="col-md-3 feature"><div class="feature-icon">🚀</div><h5>Interactive</h5><p>JS Plug-ins</p></div>\n  </div>\n</div>',
            css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; }\n.feature { text-align: center; margin: 20px 0; }\n.feature-icon { font-size: 50px; margin-bottom: 20px; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · 4-Column Features',
            prompt: 'Build a `.container` > `.row` containing 4 `.col-md-3.feature` blocks with centered icons or headings.',
            tasks: ['Create `.container` > `.row`', 'Add 4 `.col-md-3.feature` columns'],
            checks: ['Has .container > .row', 'Has 4 .col-md-3.feature columns'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container .row'));
              const c2 = !!(doc && doc.querySelectorAll('.row .col-md-3.feature').length >= 4);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Great 4-column Features grid!' : 'Include 4 <div class="col-md-3 feature"> elements inside .container > .row.' };
            },
            hint: 'Add four <div class="col-md-3 feature"><h5>Feature</h5></div> inside <div class="row">.',
            solution: { html: '<div class="container py-3">\n  <div class="row">\n    <div class="col-md-3 feature"><h5>1. Fast</h5></div>\n    <div class="col-md-3 feature"><h5>2. Responsive</h5></div>\n    <div class="col-md-3 feature"><h5>3. Clean</h5></div>\n    <div class="col-md-3 feature"><h5>4. Interactive</h5></div>\n  </div>\n</div>', css: '.feature { text-align: center; margin: 20px 0; }' },
          },
          theoryQuestions: [
            {
              q: 'Which system creates the responsive 4-column layout in the Features section?',
              options: ['Bootstrap grid system (`.row` + four `.col-md-3`)', 'HTML `<table>` borders', 'Media queries only without classes'],
              answer: 0,
              why: 'Four .col-md-3 columns inside a Bootstrap .row form a responsive 4-column grid.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why does `.feature-icon { font-size: 50px; margin-bottom: 20px; }` add `margin-bottom`?',
              options: ['To create clean vertical space between the icon and the feature heading below it', 'To rotate the icon 50 degrees', 'To hide the icon on phones'],
              answer: 0,
              why: 'margin-bottom: 20px separates the large 50px icon from the feature title underneath.',
            },
          ],
        },
        {
          title: '5. Carousel Showcase, Sticky Footer & JS Bundle',
          explanation: 'The final steps add an `#imageCarousel` slideshow framed with a `5px solid #6a11cb` border, a full-width blue `<footer>` (`#1860dd`) at the bottom, and the Bootstrap JavaScript bundle before `</body>` so the Carousel and mobile Navbar work smoothly.',
          points: [
            '`#imageCarousel`: `<div id="imageCarousel" class="carousel slide">` styled with `border: 5px solid #6a11cb; border-radius: 5px;`.',
            '`<footer>`: Styled with `background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%;` (and `margin-top: auto` in flex body).',
            '`Bootstrap JS Bundle`: `<script src="...bootstrap.bundle.min.js">` enables Carousel slides and responsive Navbar toggles.',
          ],
          syntax: '#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }\nfooter { background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%; }',
          code: {
            html: '<div class="container my-4">\n  <div id="imageCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner">\n      <div class="carousel-item active bg-dark p-5 text-center"><h4>Showcase Slide 1</h4></div>\n      <div class="carousel-item bg-success p-5 text-center"><h4>Showcase Slide 2</h4></div>\n    </div>\n    <button class="carousel-control-prev" type="button" data-bs-target="#imageCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n    <button class="carousel-control-next" type="button" data-bs-target="#imageCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n  </div>\n</div>\n<footer><p class="mb-0">&copy; 2026 My Bootstrap Project</p></footer>',
            css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; display: flex; flex-direction: column; min-height: 100vh; padding: 0; }\n#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }\nfooter { background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%; margin-top: auto; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Complete Showcase & Footer',
            prompt: 'Combine `#imageCarousel.carousel.slide` (with 2 slides and prev/next controls) and a blue-styled `<footer>` at the bottom.',
            tasks: ['Add `#imageCarousel.carousel.slide` with 2 `.carousel-item` (one `.active`)', 'Add `.carousel-control-prev` and `.carousel-control-next`', 'Add a `<footer>` element'],
            checks: ['#imageCarousel with 2+ slides', 'Prev & Next controls', 'Has <footer>'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('#imageCarousel.carousel .carousel-item.active') && doc.querySelectorAll('#imageCarousel .carousel-item').length >= 2);
              const c2 = !!(doc && doc.querySelector('#imageCarousel .carousel-control-prev') && doc.querySelector('#imageCarousel .carousel-control-next'));
              const c3 = !!(doc && doc.querySelector('footer'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Congratulations! Complete Unit 12 project showcase & footer verified!' : 'Check #imageCarousel slides, prev/next controls, and <footer>.' };
            },
            hint: 'Add #imageCarousel with .carousel-inner, two .carousel-item slides (one .active), prev/next buttons, and <footer>...</footer> below.',
            solution: {
              html: '<div class="container my-4">\n  <div id="imageCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner">\n      <div class="carousel-item active bg-dark p-5 text-center"><h4>Project Slide 1</h4></div>\n      <div class="carousel-item bg-success p-5 text-center"><h4>Project Slide 2</h4></div>\n    </div>\n    <button class="carousel-control-prev" type="button" data-bs-target="#imageCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n    <button class="carousel-control-next" type="button" data-bs-target="#imageCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n  </div>\n</div>\n<footer><p class="mb-0">&copy; 2026 Grade 2 Bootstrap Website</p></footer>',
              css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; display: flex; flex-direction: column; min-height: 100vh; padding: 0; }\n#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }\nfooter { background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%; margin-top: auto; }',
            },
          },
          theoryQuestions: [
            {
              q: 'What is added at the end of `<body>` in the project to make the Carousel and responsive Navbar interactive?',
              options: ['The Bootstrap JavaScript bundle', 'An HTML `<footer>` tag', 'A second `<head>` tag'],
              answer: 0,
              why: 'The Bootstrap JavaScript bundle activates Carousel sliding, dropdowns, modals, and mobile navbar toggling.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What visual change does `#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }` make?',
              options: ['Wraps the carousel in a 5px solid purple border with softly rounded corners', 'Hides the carousel arrows', 'Moves the carousel into the footer'],
              answer: 0,
              why: 'border adds the 5px purple outline and border-radius rounds its corners.',
            },
          ],
        },
      ],
    },
  ],
};
