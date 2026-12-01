(() => {
  'use strict';

  const FT_KEY = 'webdev-g2-field-training-v1';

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

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(FT_KEY) || '{}'); } catch { return {}; }
  }
  function saveDone(m) {
    try { localStorage.setItem(FT_KEY, JSON.stringify(m)); } catch {}
  }

  // All 12 Sessions directly from "Web and Programming Development Field Training Guide G2 S1"
  const SESSIONS = [
    // UNIT 9
    {
      id: 'ft9_1', unit: 9, session: 1, time: '2–3 Hours', tc: 'TC 4.1',
      title: 'Building Structural Layouts & Core HTML Pages',
      skills: ['Folder hierarchy (assets/, css/, js/)', 'HTML5 semantic page skeleton', 'Accessible headings & navigation'],
      html: '<header>\n  <h1>WE School Portfolio</h1>\n  <nav><a href="#about">About</a></nav>\n</header>\n<main id="about">\n  <!-- Add a <section> with an <h2> heading -->\n</main>',
      css: 'body { font-family: sans-serif; }\nheader { border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }',
      js: '',
      checks: ['Has <header>', 'Has <main>', 'Has <section> + <h2>'],
      hint: 'Inside <main>, add <section><h2>My Track</h2><p>Web Development</p></section>.',
      solution: {
        html: '<header>\n  <h1>WE School Portfolio</h1>\n  <nav><a href="#about">About</a></nav>\n</header>\n<main id="about">\n  <section>\n    <h2>My Track</h2>\n    <p>Grade 2 Web &amp; Programming Development.</p>\n  </section>\n</main>',
      },
      verify: ({ doc }) => {
        const c1 = !!(doc && doc.querySelector('header'));
        const c2 = !!(doc && doc.querySelector('main'));
        const c3 = !!(doc && doc.querySelector('main section h2'));
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Session 9.1 structural layout verified!' : 'Ensure <header>, <main>, and a <section> containing <h2> exist.' };
      },
    },
    {
      id: 'ft9_2', unit: 9, session: 2, time: '4 Hours', tc: 'TPC 4.1',
      title: 'Forms, Borderless Tables & User Data Collection',
      skills: ['Form design with labels & required fields', 'Dropdown <select> menus', 'Clean aligned data table'],
      html: '<form>\n  <label>Track: <select name="track"><option>Frontend</option><option>Backend</option></select></label>\n  <!-- Add an email <input type="email" required> and submit button -->\n</form>\n<table>\n  <thead><tr><th>Lab</th><th>Hours</th></tr></thead>\n  <tbody><tr><td>Session 2</td><td>4</td></tr></tbody>\n</table>',
      css: 'table { border-collapse: collapse; margin-top: 12px; width: 100%; }\nth, td { padding: 8px; border-bottom: 1px solid #cbd5e1; text-align: left; }',
      js: '',
      checks: ['Has <select>', 'Has email input', 'Has <table> with <thead>'],
      hint: 'Add <input type="email" required placeholder="student@we.edu"> and <button type="submit">Send</button>.',
      solution: {
        html: '<form>\n  <label>Track: <select name="track"><option>Frontend</option><option>Backend</option></select></label>\n  <input type="email" required placeholder="student@we.edu">\n  <button type="submit">Submit</button>\n</form>\n<table>\n  <thead><tr><th>Lab</th><th>Hours</th></tr></thead>\n  <tbody><tr><td>Session 2</td><td>4</td></tr></tbody>\n</table>',
      },
      verify: ({ doc }) => {
        const c1 = !!(doc && doc.querySelector('form select'));
        const c2 = !!(doc && doc.querySelector('form input[type="email"]'));
        const c3 = !!(doc && doc.querySelector('table thead'));
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Session 9.2 form & borderless table passed!' : 'Include <select>, <input type="email">, and <table> with <thead>.' };
      },
    },
    {
      id: 'ft9_3', unit: 9, session: 3, time: '3 Hours', tc: 'TPC 4.1',
      title: 'Inline Text Formatting, Media Embeds & W3C Validation',
      skills: ['Semantic inline markup (<strong>, <em>, <mark>)', 'Media <iframe> with title attribute', 'W3C accessible alt/title attributes'],
      html: '<article>\n  <p>Always use <strong>semantic tags</strong> and <em>accessible attributes</em>.</p>\n  <!-- Add an <iframe> with a non-empty title attribute -->\n</article>',
      css: 'iframe { border: 1px solid #cbd5e1; border-radius: 8px; max-width: 100%; }',
      js: '',
      checks: ['Uses <strong> & <em>', 'Has <iframe>', 'Iframe has title'],
      hint: 'Add <iframe width="320" height="160" title="Lab Preview" srcdoc="<h3>Embedded Preview</h3>"></iframe>.',
      solution: {
        html: '<article>\n  <p>Always use <strong>semantic tags</strong> and <em>accessible attributes</em>.</p>\n  <iframe width="320" height="160" title="Lab Preview" srcdoc="<h3>W3C Valid Embed</h3>"></iframe>\n</article>',
      },
      verify: ({ doc }) => {
        const c1 = !!(doc && doc.querySelector('strong') && doc.querySelector('em'));
        const ifr = doc && doc.querySelector('iframe');
        const c2 = !!ifr;
        const c3 = !!(ifr && ifr.getAttribute('title') && ifr.getAttribute('title').trim());
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'W3C validation-ready embed verified!' : 'Add <strong>, <em>, and <iframe> with a title attribute.' };
      },
    },

    // UNIT 10
    {
      id: 'ft10_1', unit: 10, session: 1, time: '14 Hours', tc: 'TC 4.1 · TC 4.5',
      title: 'Unified External Styling, :root Variables & @keyframes Hero',
      skills: ['CSS :root custom properties', 'Global box-sizing reset', '@keyframes fadeIn animation'],
      html: '<section class="hero">\n  <h1>Modern CSS Architecture</h1>\n  <p>Built with :root variables and fadeIn keyframes.</p>\n</section>',
      css: ':root {\n  --brand: #6d28d9;\n}\n* { box-sizing: border-box; }\n.hero {\n  padding: 24px;\n  color: #fff;\n  border-radius: 12px;\n  background: var(--brand);\n  /* Add animation: fadeIn 0.8s ease; */\n}\n/* Define @keyframes fadeIn */',
      js: '',
      checks: ['Uses :root var(--brand)', 'Has box-sizing: border-box', 'Has @keyframes fadeIn'],
      hint: 'Add @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } } and animation: fadeIn 0.8s ease;',
      solution: {
        css: ':root {\n  --brand: #6d28d9;\n}\n* { box-sizing: border-box; }\n.hero {\n  padding: 24px;\n  color: #fff;\n  border-radius: 12px;\n  background: var(--brand);\n  animation: fadeIn 0.8s ease;\n}\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(8px); }\n  to { opacity: 1; transform: translateY(0); }\n}',
      },
      verify: ({ css }) => {
        const c1 = /:root/.test(css) && /var\(--brand\)/.test(css);
        const c2 = /border-box/.test(css);
        const c3 = /@keyframes\s+fadeIn/.test(css);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'CSS architecture & fadeIn keyframe verified!' : 'Keep :root var(--brand), border-box, and @keyframes fadeIn.' };
      },
    },
    {
      id: 'ft10_2', unit: 10, session: 2, time: '4 Hours', tc: 'TPC 4.1 · TPC 4.5',
      title: 'Flexbox Navbar & Multi-Column CSS Grid Cards',
      skills: ['Flexbox container (display: flex; gap: 20px)', 'Multi-column Grid (display: grid)', 'Blog & staff card layout'],
      html: '<nav class="top-nav">\n  <b>WE Blog</b>\n  <div class="links"><a href="#">Home</a><a href="#">Staff</a></div>\n</nav>\n<div class="blog-grid">\n  <article class="card">Post 1</article>\n  <article class="card">Post 2</article>\n  <article class="card">Post 3</article>\n</div>',
      css: '.top-nav { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 12px; background: #0f172a; color: #fff; border-radius: 8px; }\n.links { display: flex; gap: 14px; }\n.links a { color: #93c5fd; text-decoration: none; }\n.blog-grid {\n  margin-top: 14px;\n  /* Set display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; */\n}\n.card { padding: 16px; background: #f1f5f9; border-radius: 8px; text-align: center; font-weight: 600; }',
      js: '',
      checks: ['Navbar is flex', '.blog-grid is grid', 'Uses gap spacing'],
      hint: 'Inside .blog-grid, add display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;',
      solution: {
        css: '.top-nav { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 12px; background: #0f172a; color: #fff; border-radius: 8px; }\n.links { display: flex; gap: 14px; }\n.links a { color: #93c5fd; text-decoration: none; }\n.blog-grid {\n  margin-top: 14px;\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n.card { padding: 16px; background: #f1f5f9; border-radius: 8px; text-align: center; font-weight: 600; }',
      },
      verify: ({ doc, win }) => {
        const nav = doc && doc.querySelector('.top-nav');
        const grid = doc && doc.querySelector('.blog-grid');
        const c1 = !!(nav && win.getComputedStyle(nav).display === 'flex');
        const c2 = !!(grid && win.getComputedStyle(grid).display === 'grid');
        const c3 = !!(grid && parseFloat(win.getComputedStyle(grid).columnGap || win.getComputedStyle(grid).gap) > 0);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Flexbox + Grid layout verified!' : 'Ensure .top-nav uses flex and .blog-grid uses grid with gap.' };
      },
    },
    {
      id: 'ft10_3', unit: 10, session: 3, time: '3 Hours', tc: 'TC 4.1 · TC 4.5',
      title: 'Responsive Media Queries & :hover / :focus States',
      skills: ['@media (max-width: 768px) mobile stacking', 'Booking/contact form grid', 'Interactive :hover and :focus feedback'],
      html: '<form class="contact-grid">\n  <input placeholder="Your Name">\n  <input placeholder="Email Address">\n  <button type="button" class="send-btn">Book Session</button>\n</form>',
      css: '.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.contact-grid input { padding: 8px; border: 1.5px solid #cbd5e1; border-radius: 6px; }\n.send-btn { grid-column: 1 / -1; padding: 10px; background: #04AA6D; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }\n/* Add input:focus and @media (max-width: 768px) stacking rule */',
      js: '',
      checks: ['Has @media (max-width: 768px)', 'Has :focus state', 'Has :hover or transition'],
      hint: 'Add input:focus { border-color: #04AA6D; outline: none; } .send-btn:hover { opacity: 0.9; } and @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } }.',
      solution: {
        css: '.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.contact-grid input { padding: 8px; border: 1.5px solid #cbd5e1; border-radius: 6px; }\n.contact-grid input:focus { border-color: #04AA6D; outline: none; }\n.send-btn { grid-column: 1 / -1; padding: 10px; background: #04AA6D; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #059862; }\n@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } }',
      },
      verify: ({ css }) => {
        const c1 = /@media\s*\(\s*max-width\s*:\s*768px\s*\)/.test(css);
        const c2 = /:focus/.test(css);
        const c3 = /:hover/.test(css);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Responsive query & interactive states verified!' : 'Add @media (max-width: 768px), :focus, and :hover rules.' };
      },
    },

    // UNIT 11
    {
      id: 'ft11_1', unit: 11, session: 1, time: '4 Hours', tc: 'TC 4.3 · TC 4.5',
      title: 'DOM Setup, Smooth Scroll & Header Overlay',
      skills: ['scroll-behavior: smooth', 'Hero overlay gradient', 'DOM click handler'],
      html: '<header class="hero-ov">\n  <h1>Bistro Lab</h1>\n  <button id="scrollBtn">Explore Menu</button>\n</header>\n<section id="menu" style="margin-top:260px;padding:16px;background:#f8fafc;"><h2>Menu Ready</h2></section>',
      css: 'html { scroll-behavior: smooth; }\n.hero-ov { padding: 28px; border-radius: 12px; color: #fff; background: linear-gradient(rgba(15,23,42,.75), rgba(15,23,42,.55)); }',
      js: 'const btn = document.getElementById("scrollBtn");\n// Scroll #menu into view on click using scrollIntoView({ behavior: "smooth" })',
      showConsole: true,
      defaultTab: 'js',
      checks: ['Has scroll-behavior: smooth', 'Button triggers click handler', 'Logs action'],
      hint: 'btn.addEventListener("click", () => { document.getElementById("menu").scrollIntoView({ behavior: "smooth" }); console.log("Scrolled!"); });',
      solution: {
        js: 'const btn = document.getElementById("scrollBtn");\nbtn.addEventListener("click", () => {\n  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });\n  console.log("Smooth scroll triggered!");\n});',
      },
      verify: ({ css, js, doc, logs }) => {
        const c1 = /scroll-behavior\s*:\s*smooth/.test(css);
        const c2 = /addEventListener/.test(js);
        doc && doc.getElementById('scrollBtn')?.click();
        const c3 = (logs || []).length > 0 || /scrollIntoView/.test(js);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'DOM smooth scroll session passed!' : 'Wire #scrollBtn click listener + scrollIntoView + console.log.' };
      },
    },
    {
      id: 'ft11_2', unit: 11, session: 2, time: '4 Hours', tc: 'TC 4.3 · TC 4.5',
      title: 'Dynamic Menu Rendering from JS Data Array',
      skills: ['Multi-column menu layout', 'Array.map() to DOM cards', 'Price & category rendering'],
      html: '<h3>Today Menu</h3>\n<div id="menuGrid" class="menu-cols"></div>',
      css: '.menu-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.dish { padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; display: flex; justify-content: space-between; }',
      js: 'const dishes = [\n  { name: "Pasta", price: "$9" },\n  { name: "Salad", price: "$6" },\n  { name: "Juice", price: "$4" }\n];\nconst grid = document.getElementById("menuGrid");\n// Render dishes inside #menuGrid',
      showConsole: true,
      defaultTab: 'js',
      checks: ['Renders 3 .dish cards', 'Includes prices', 'Uses template literals'],
      hint: 'grid.innerHTML = dishes.map(d => `<div class="dish"><b>${d.name}</b><span>${d.price}</span></div>`).join("");',
      solution: {
        js: 'const dishes = [\n  { name: "Pasta", price: "$9" },\n  { name: "Salad", price: "$6" },\n  { name: "Juice", price: "$4" }\n];\nconst grid = document.getElementById("menuGrid");\ngrid.innerHTML = dishes.map(d => `<div class="dish"><b>${d.name}</b><span>${d.price}</span></div>`).join("");\nconsole.log("Rendered dishes:", dishes.length);',
      },
      verify: ({ doc, js }) => {
        const cards = doc ? doc.querySelectorAll('#menuGrid .dish').length : 0;
        const c1 = cards >= 3;
        const c2 = /\$9/.test(doc ? doc.body.textContent : '');
        const c3 = /`/.test(js);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Dynamic array rendering verified!' : 'Render all 3 .dish items inside #menuGrid using template literals.' };
      },
    },
    {
      id: 'ft11_3', unit: 11, session: 3, time: '3 Hours', tc: 'TC 4.3 · TC 4.5',
      title: 'Category Filter & Form Validation Logic',
      skills: ['Dynamic category filter (.filter)', 'event.preventDefault()', 'Inline form validation message'],
      html: '<button data-cat="all">All</button> <button data-cat="hot">Hot</button>\n<ul id="items"></ul>\n<form id="f" style="margin-top:10px;">\n  <input id="em" placeholder="Email">\n  <button type="submit">Validate</button>\n  <span id="msg"></span>\n</form>',
      css: 'li { padding: 4px 0; }',
      js: 'const data = [{ t: "Tea", c: "hot" }, { t: "Iced Coffee", c: "cold" }];\nfunction show(cat) {\n  const list = cat === "all" ? data : data.filter(x => x.c === cat);\n  document.getElementById("items").innerHTML = list.map(x => `<li>${x.t}</li>`).join("");\n}\nshow("all");\ndocument.querySelectorAll("button[data-cat]").forEach(b => b.onclick = () => show(b.dataset.cat));\n// Add submit validation preventing reload on #f',
      showConsole: true,
      defaultTab: 'js',
      checks: ['Filter buttons work', 'Uses preventDefault()', 'Shows #msg validation'],
      hint: 'document.getElementById("f").addEventListener("submit", e => { e.preventDefault(); const ok = document.getElementById("em").value.includes("@"); document.getElementById("msg").textContent = ok ? "Valid!" : "Invalid email"; });',
      solution: {
        js: 'const data = [{ t: "Tea", c: "hot" }, { t: "Iced Coffee", c: "cold" }];\nfunction show(cat) {\n  const list = cat === "all" ? data : data.filter(x => x.c === cat);\n  document.getElementById("items").innerHTML = list.map(x => `<li>${x.t}</li>`).join("");\n}\nshow("all");\ndocument.querySelectorAll("button[data-cat]").forEach(b => b.onclick = () => show(b.dataset.cat));\ndocument.getElementById("f").addEventListener("submit", e => {\n  e.preventDefault();\n  const ok = document.getElementById("em").value.includes("@");\n  document.getElementById("msg").textContent = ok ? "Valid email!" : "Enter a valid @ email";\n  console.log("Validation:", ok);\n});',
      },
      verify: ({ doc, js }) => {
        const c1 = (doc ? doc.querySelectorAll('#items li').length : 0) >= 2;
        const c2 = /preventDefault\s*\(\s*\)/.test(js);
        const c3 = /#?msg|getElementById\(['"]msg['"]\)/.test(js);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Filter & form validation verified!' : 'Implement submit preventDefault() and update #msg.' };
      },
    },

    // UNIT 12
    {
      id: 'ft12_1', unit: 12, session: 1, time: '4 Hours', tc: 'PC 4.1 · PC 4.5',
      title: 'Bootstrap 5 Sticky Navbar, Hero & Grid Architecture',
      skills: ['Sticky .navbar.sticky-top', 'Bootstrap .container + .row', 'Responsive .col-md-6 columns'],
      bootstrap: true,
      html: '<nav class="navbar navbar-dark bg-dark sticky-top px-3 rounded">\n  <span class="navbar-brand">WE Tech</span>\n</nav>\n<div class="container py-3">\n  <div class="row g-2">\n    <!-- Add two .col-md-6 columns with cards -->\n  </div>\n</div>',
      css: '',
      js: '',
      checks: ['Has sticky-top navbar', 'Has .container + .row', 'Has 2 .col-md-6'],
      hint: 'Inside .row add <div class="col-md-6"><div class="card p-3">Feature 1</div></div> twice.',
      solution: {
        html: '<nav class="navbar navbar-dark bg-dark sticky-top px-3 rounded">\n  <span class="navbar-brand">WE Tech</span>\n</nav>\n<div class="container py-3">\n  <div class="row g-2">\n    <div class="col-md-6"><div class="card p-3">Feature 1</div></div>\n    <div class="col-md-6"><div class="card p-3">Feature 2</div></div>\n  </div>\n</div>',
      },
      verify: ({ doc }) => {
        const c1 = !!(doc && doc.querySelector('.navbar.sticky-top'));
        const c2 = !!(doc && doc.querySelector('.container .row'));
        const c3 = (doc ? doc.querySelectorAll('.col-md-6').length : 0) >= 2;
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Bootstrap sticky navbar & grid verified!' : 'Add .navbar.sticky-top and two .col-md-6 inside .container .row.' };
      },
    },
    {
      id: 'ft12_2', unit: 12, session: 2, time: '4 Hours', tc: 'PC 4.1 · PC 4.5',
      title: 'Bootstrap Cards, Badges & Custom Gradient Utilities',
      skills: ['Custom CSS gradient utility', 'Bootstrap .card + .badge', 'Hover elevation card effect'],
      bootstrap: true,
      html: '<div class="p-4 text-white rounded hero-grad mb-3">\n  <h4>Featured Bootcamp</h4>\n  <span class="badge bg-light text-dark">Grade 2</span>\n</div>',
      css: ':root { --primary-color: #188ef4; }\n.hero-grad {\n  background: linear-gradient(135deg, #188ef4, #316ce8);\n  transition: transform 0.2s;\n}\n/* Add .hero-grad:hover { transform: translateY(-3px); } */',
      js: '',
      checks: ['Has .card or .badge', 'Uses --primary-color', 'Has hover lift'],
      hint: 'Add .hero-grad:hover { transform: translateY(-3px); }',
      solution: {
        css: ':root { --primary-color: #188ef4; }\n.hero-grad {\n  background: linear-gradient(135deg, var(--primary-color), #316ce8);\n  transition: transform 0.2s;\n}\n.hero-grad:hover { transform: translateY(-3px); }',
      },
      verify: ({ doc, css }) => {
        const c1 = !!(doc && doc.querySelector('.badge'));
        const c2 = /--primary-color/.test(css);
        const c3 = /:hover/.test(css);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Bootstrap gradient card & badge verified!' : 'Keep .badge, --primary-color, and :hover transition.' };
      },
    },
    {
      id: 'ft12_3', unit: 12, session: 3, time: '3 Hours', tc: 'PC 4.1 · PC 4.5',
      title: 'Back-to-Top Floating Button & Form Feedback',
      skills: ['Floating back-to-top button', 'Bootstrap alert feedback on submit', 'Open Graph SEO awareness'],
      bootstrap: true,
      html: '<form id="regForm" class="p-3 border rounded">\n  <input id="uname" class="form-control mb-2" placeholder="Full Name">\n  <button class="btn btn-success" type="submit">Register</button>\n  <div id="fb" class="alert alert-success mt-2 d-none">Registered!</div>\n</form>\n<button id="topBtn" class="btn btn-dark btn-sm mt-3">↑ Back to Top</button>',
      css: '',
      js: 'document.getElementById("regForm").addEventListener("submit", e => {\n  e.preventDefault();\n  document.getElementById("fb").classList.remove("d-none");\n});\n// Add click listener on #topBtn scrolling window to top',
      showConsole: true,
      defaultTab: 'js',
      checks: ['Shows #fb alert on submit', 'Has #topBtn click handler', 'Calls scrollTo'],
      hint: 'document.getElementById("topBtn").addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); console.log("Back to top"); });',
      solution: {
        js: 'document.getElementById("regForm").addEventListener("submit", e => {\n  e.preventDefault();\n  document.getElementById("fb").classList.remove("d-none");\n  console.log("Form submitted!");\n});\ndocument.getElementById("topBtn").addEventListener("click", () => {\n  window.scrollTo({ top: 0, behavior: "smooth" });\n  console.log("Scrolled to top");\n});',
      },
      verify: ({ js, doc }) => {
        const c1 = !!(doc && doc.getElementById('fb'));
        const c2 = /topBtn/.test(js) && /addEventListener/.test(js);
        const c3 = /scrollTo/.test(js);
        return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Session 12.3 interactivity & alert verified!' : 'Wire #topBtn click handler with window.scrollTo({ top: 0, behavior: "smooth" }).' };
      },
    },
  ];

  function renderGitSimulator() {
    const steps = [
      { cmd: 'git init', stage: 'Working Tree (Untracked)', desc: 'Initializes an empty local .git repository in your project folder.', files: 'index.html (U) · style.css (U)' },
      { cmd: 'git add .', stage: 'Staging Area (Index)', desc: 'Snapshots all modified & new files ready for the next commit.', files: 'index.html (A) · style.css (A)' },
      { cmd: 'git commit -m "Build site"', stage: 'Local Repository (main)', desc: 'Permanently saves a versioned commit snapshot (hash e.g. a4f19c2).', files: 'HEAD -> main [a4f19c2]' },
      { cmd: 'git push -u origin main', stage: 'GitHub Remote (origin/main)', desc: 'Uploads local commits to your GitHub repository.', files: 'github.com/student/portfolio' },
      { cmd: 'Enable GitHub Pages', stage: 'Live Public URL', desc: 'Settings -> Pages -> Deploy from branch main renders your static HTML/CSS/JS live!', files: 'https://student.github.io/portfolio/' },
    ];
    let step = 0;
    const card = el('div', 'exp');
    card.append(
      el('div', 'exp-head', [el('span', 'tag', 'GIT & GITHUB PAGES'), el('h4', '', 'Interactive Git Deployment Pipeline Simulator')]),
      el('p', 'sub small', 'Click each Git command in order to trace how a student website moves from VS Code to a live GitHub Pages URL.')
    );

    const flow = el('div', 'req-flow');
    const nodes = steps.map((s, i) => {
      const b = el('button', `req-node ${i === 0 ? 'active' : ''}`, `${i + 1}. ${s.cmd}`);
      b.type = 'button';
      b.onclick = () => { step = i; draw(); };
      return b;
    });
    nodes.forEach((n, i) => {
      flow.append(n);
      if (i < nodes.length - 1) flow.append(el('span', 'req-arrow', '→'));
    });

    const status = el('div', 'vis-status on');
    const code = el('pre', 'vis-code-live');
    const nextBtn = el('button', 'btn', 'Run Next Git Step →');
    nextBtn.type = 'button';
    nextBtn.onclick = () => { step = (step + 1) % steps.length; draw(); };

    function draw() {
      const cur = steps[step];
      nodes.forEach((n, i) => n.classList.toggle('active', i === step));
      status.textContent = `Stage: ${cur.stage} — ${cur.desc}`;
      code.textContent = `$ ${cur.cmd}\n# State: ${cur.files}`;
    }
    draw();
    card.append(el('div', 'vis-stage', flow), status, nextBtn, code);
    return card;
  }

  function renderFieldTrainingPage(compInsts) {
    const doneMap = loadDone();
    const wrap = el('div', 'wrap');
    let unitFilter = 'all';

    const countEl = el('span', 'ctx-chip');
    const syncCount = () => {
      const n = SESSIONS.filter(s => doneMap[s.id]).length;
      countEl.textContent = `${n} / ${SESSIONS.length} Field Labs Completed`;
    };
    syncCount();

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'FIELD TRAINING GUIDE · 12 COMPUTER LAB SESSIONS'),
      el('h1', '', 'Field Training & Deployment Labs'),
      el('p', 'lede', 'Hands-on Computer Lab sessions aligned with the Grade 2 Field Training Guide (Units 9–12), plus an interactive Git & GitHub Pages workflow simulator.'),
      el('div', 'hero-actions', countEl),
    ]);

    const seg = el('div', 'seg');
    const host = el('div');

    function drawSessions() {
      compInsts.forEach(c => c.cleanup());
      compInsts.length = 0;

      const list = SESSIONS.filter(s => unitFilter === 'all' || s.unit === unitFilter);
      const blocks = list.map(s => {
        const sec = el('section', 'block');
        const badge = el('span', `ft-badge ${doneMap[s.id] ? 'done' : ''}`, doneMap[s.id] ? '✓ Passed' : `${s.tc} · ${s.time}`);
        sec.append(
          el('div', 'ft-head', [
            el('div', '', [
              el('div', 'kicker', `UNIT ${s.unit} · SESSION ${s.session}`),
              el('h2', '', s.title),
            ]),
            badge,
          ]),
          el('div', 'grid g3', s.skills.map((sk, i) => el('div', 'point-card', [el('span', 'point-num', String(i + 1)), el('span', 'small', sk)])))
        );

        const inst = window.LiveCompiler.createCompilerUI({
          kicker: `Field Lab · Unit ${s.unit} Session ${s.session}`,
          prompt: `Complete the lab requirements for "${s.title}" and click ✓ Check Code.`,
          html: s.html,
          css: s.css,
          js: s.js,
          bootstrap: !!s.bootstrap,
          showConsole: !!s.showConsole,
          defaultTab: s.defaultTab || 'html',
          checks: s.checks,
          hint: s.hint,
          solution: s.solution,
          verify: (ctx) => {
            const res = s.verify(ctx);
            if (res && res.ok) {
              doneMap[s.id] = true;
              saveDone(doneMap);
              badge.className = 'ft-badge done';
              badge.textContent = '✓ Passed';
              syncCount();
            }
            return res;
          },
        });
        compInsts.push(inst);
        sec.append(inst.el);
        return sec;
      });

      host.replaceChildren(...blocks);
    }

    [['All 12 Sessions', 'all'], ['Unit 9 (HTML5)', 9], ['Unit 10 (CSS3)', 10], ['Unit 11 (JS & DOM)', 11], ['Unit 12 (Bootstrap)', 12]].forEach(([lbl, val]) => {
      const b = el('button', val === unitFilter ? 'on' : '', lbl);
      b.type = 'button';
      b.onclick = () => {
        unitFilter = val;
        seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawSessions();
      };
      seg.append(b);
    });

    drawSessions();

    wrap.append(
      hero,
      el('section', 'block', [renderGitSimulator()]),
      el('div', 'picker-label', 'Filter Field Training Labs by Unit'),
      seg,
      host,
      el('footer', '', 'Web & Programming Development · Grade 2 · Field Training Guide')
    );
    return wrap;
  }

  window.FieldTrainingModule = {
    SESSION_COUNT: SESSIONS.length,
    renderFieldTrainingPage,
  };
})();
