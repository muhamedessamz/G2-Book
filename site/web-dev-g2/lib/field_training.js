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

  // ==================== BUILD IT · 10 PRACTICAL GUIDE GUIDED PROJECTS (5 STEPS EACH) ====================
  const BUILD_PROJECTS = [
    {
      id: 'proj_login', title: '1. Login Form', unit: 9, summary: 'Build a clean centered HTML5 + CSS3 student login box step by step.',
      steps: [
        {
          title: 'Step 1: Heading & Form Wrapper',
          instruction: 'Create `<form class="login-card">` containing an `<h2>Student Login</h2>`.',
          targetHtml: '<div style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;max-width:260px;"><h2 style="margin:0;font-size:18px;">Student Login</h2></div>',
          html: '<div class="wrap">\n  <!-- Add <form class="login-card"> with <h2>Student Login</h2> -->\n</div>',
          css: '.wrap { font-family: sans-serif; padding: 16px; }',
          checks: ['Has form.login-card', 'Has <h2> inside form'],
          hint: 'Wrap <h2>Student Login</h2> inside <form class="login-card">...</form>.',
          solution: { html: '<form class="login-card">\n  <h2>Student Login</h2>\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form.login-card'));
            const c2 = !!(doc && doc.querySelector('form.login-card h2'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Step 1 ready!' : 'Add <form class="login-card"> with <h2>.' };
          },
        },
        {
          title: 'Step 2: Label & Required Email Input',
          instruction: 'Add a `<label for="em">Email</label>` and `<input id="em" type="email" name="email" required>`.',
          targetHtml: '<div style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;max-width:260px;"><h2 style="margin:0 0 8px;font-size:18px;">Student Login</h2><label style="font-size:13px;font-weight:700;">Email</label><input type="email" placeholder="ali@we.edu" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;margin-top:4px;"></div>',
          html: '<form class="login-card">\n  <h2>Student Login</h2>\n  <!-- Step 2: Add <label> and required email input -->\n</form>',
          css: '.login-card { font-family: sans-serif; max-width: 280px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; }',
          checks: ['Has label', 'Has required input[type="email"][name]'],
          hint: 'Add <label for="em">Email</label><input id="em" type="email" name="email" required placeholder="student@we.edu">',
          solution: { html: '<form class="login-card">\n  <h2>Student Login</h2>\n  <label for="em">Email</label>\n  <input id="em" type="email" name="email" required placeholder="student@we.edu">\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form.login-card label'));
            const c2 = !!(doc && doc.querySelector('form.login-card input[type="email"][required][name]'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Email field added!' : 'Include <label> and required email <input name="...">.' };
          },
        },
        {
          title: 'Step 3: Password Field & Submit Button',
          instruction: 'Add `<input type="password" name="pw" required>` and `<button type="submit">Sign In</button>`.',
          targetHtml: '<div style="padding:12px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;max-width:260px;"><h2 style="margin:0 0 8px;font-size:16px;">Student Login</h2><input placeholder="Email" style="width:100%;margin-bottom:6px;padding:5px;"><input type="password" placeholder="Password" style="width:100%;margin-bottom:8px;padding:5px;"><button style="width:100%;padding:7px;background:#1d4ed8;color:#fff;border:0;border-radius:6px;">Sign In</button></div>',
          html: '<form class="login-card">\n  <h2>Student Login</h2>\n  <label for="em">Email</label>\n  <input id="em" type="email" name="email" required placeholder="student@we.edu">\n  <!-- Step 3: Add password input and submit button -->\n</form>',
          css: '.login-card { font-family: sans-serif; max-width: 280px; padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px; }',
          checks: ['Has required password input', 'Has <button type="submit">'],
          hint: 'Add <input type="password" name="pw" required> and <button type="submit">Sign In</button>.',
          solution: { html: '<form class="login-card">\n  <h2>Student Login</h2>\n  <label for="em">Email</label>\n  <input id="em" type="email" name="email" required placeholder="student@we.edu">\n  <label for="pw">Password</label>\n  <input id="pw" type="password" name="pw" required placeholder="Password">\n  <button type="submit">Sign In</button>\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form.login-card input[type="password"][required]'));
            const c2 = !!(doc && doc.querySelector('form.login-card button[type="submit"]'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Controls complete!' : 'Add password input and submit button.' };
          },
        },
        {
          title: 'Step 4: Box-Sizing & Spacing Polish',
          instruction: 'Apply `box-sizing: border-box;` on `.login-card input` and `margin: 16px auto;` to center `.login-card`.',
          targetHtml: '<div style="margin:0 auto;max-width:260px;padding:14px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;box-shadow:0 6px 14px rgba(15,23,42,.08);text-align:center;font-weight:700;">Centered Polishes!</div>',
          html: '<form class="login-card">\n  <h2>Student Login</h2>\n  <label for="em">Email</label>\n  <input id="em" type="email" name="email" required>\n  <label for="pw">Password</label>\n  <input id="pw" type="password" name="pw" required>\n  <button type="submit">Sign In</button>\n</form>',
          css: '.login-card { font-family: sans-serif; max-width: 280px; padding: 18px; border: 1px solid #cbd5e1; border-radius: 12px; }\n.login-card input { width: 100%; padding: 8px; margin: 6px 0 12px; }\n/* Add box-sizing: border-box and margin: 16px auto */',
          defaultTab: 'css',
          checks: ['input has box-sizing: border-box', '.login-card centered'],
          hint: 'Set box-sizing: border-box; on .login-card input and margin: 16px auto; on .login-card.',
          solution: { css: '.login-card { font-family: sans-serif; max-width: 280px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 12px; box-shadow: 0 8px 20px rgba(15,23,42,.06); }\n.login-card input { box-sizing: border-box; width: 100%; padding: 8px; margin: 6px 0 12px; border: 1px solid #94a3b8; border-radius: 6px; }\n.login-card button { width: 100%; padding: 10px; background: #1d4ed8; color: #fff; border: 0; border-radius: 8px; font-weight: 700; }' },
          verify: ({ css, doc, win }) => {
            const inp = doc && doc.querySelector('.login-card input');
            const c1 = !!(inp && win && win.getComputedStyle(inp).boxSizing === 'border-box');
            const c2 = /margin\s*:\s*[^;]*auto/i.test(css.replace(/\/\*[\s\S]*?\*\//g, ''));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Cleanly sized and centered!' : 'Add box-sizing: border-box and margin: 16px auto.' };
          },
        },
        {
          title: 'Step 5: Final Brand Button & Welcome Feedback',
          instruction: 'Add a subtle submit listener in JS calling `e.preventDefault()` and logging `"Login submitted"`.',
          targetHtml: '<div style="padding:12px;background:#dcfce7;border:1px solid #16a34a;border-radius:10px;color:#14532d;font-weight:700;">✓ Complete Login Form with JS Feedback</div>',
          html: '<form id="lf" class="login-card">\n  <h2>Student Login</h2>\n  <label for="em">Email</label>\n  <input id="em" type="email" name="email" value="ali@we.edu" required>\n  <label for="pw">Password</label>\n  <input id="pw" type="password" name="pw" value="123456" required>\n  <button type="submit">Sign In</button>\n</form>',
          css: '.login-card { font-family: sans-serif; max-width: 280px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 12px; }\n.login-card input { box-sizing: border-box; width: 100%; padding: 8px; margin: 6px 0 12px; border: 1px solid #94a3b8; border-radius: 6px; }\n.login-card button { width: 100%; padding: 10px; background: #04AA6D; color: #fff; border: 0; border-radius: 8px; font-weight: 700; }',
          js: '// Add submit handler with e.preventDefault() and console.log("Login submitted")',
          defaultTab: 'js', showConsole: true,
          checks: ['Uses preventDefault()', 'Logs Login submitted'],
          hint: 'document.getElementById("lf").addEventListener("submit", e => { e.preventDefault(); console.log("Login submitted"); });',
          solution: { js: 'document.getElementById("lf").addEventListener("submit", e => {\n  e.preventDefault();\n  console.log("Login submitted");\n});' },
          verify: ({ js, doc, logs }) => {
            const c1 = /\.preventDefault\s*\(\s*\)/.test(js);
            doc && doc.getElementById('lf')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            const c2 = (logs || []).some(l => l.text.includes('Login submitted'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Project 1 Complete!' : 'Attach submit listener calling preventDefault() and logging Login submitted.' };
          },
        },
      ],
    },
    {
      id: 'proj_reg', title: '2. Registration Form', unit: 9, summary: 'Multi-field sign-up form with radio track, checkbox terms, and select city.',
      steps: [
        {
          title: 'Step 1: Full Name & Email Inputs',
          instruction: 'Create `<form>` with `<input type="text" name="fullname" required>` and `<input type="email" name="email" required>`.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;"><b>Name + Email</b></div>',
          html: '<form>\n  <!-- Step 1: Add text name input and email input -->\n</form>',
          css: 'form { display: grid; gap: 8px; max-width: 280px; } input, select { padding: 6px; }',
          checks: ['Has fullname input', 'Has email input'],
          hint: 'Add both required text and email inputs inside <form>.',
          solution: { html: '<form>\n  <input type="text" name="fullname" placeholder="Full Name" required>\n  <input type="email" name="email" placeholder="Email" required>\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form input[type="text"][required]'));
            const c2 = !!(doc && doc.querySelector('form input[type="email"][required]'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Text and email ready!' : 'Include required text and email inputs.' };
          },
        },
        {
          title: 'Step 2: Track Radio Buttons',
          instruction: 'Add 2 `<input type="radio" name="track">` options (`Frontend` and `Backend`).',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;">◉ Frontend &nbsp; ○ Backend</div>',
          html: '<form>\n  <input type="text" name="fullname" required>\n  <input type="email" name="email" required>\n  <!-- Step 2: Add 2 radio buttons with name="track" -->\n</form>',
          css: 'form { display: grid; gap: 8px; max-width: 280px; }',
          checks: ['2+ radio buttons sharing name'],
          hint: 'Use <input type="radio" name="track" checked> and a second <input type="radio" name="track">.',
          solution: { html: '<form>\n  <input type="text" name="fullname" required>\n  <input type="email" name="email" required>\n  <label><input type="radio" name="track" checked> Frontend</label>\n  <label><input type="radio" name="track"> Backend</label>\n</form>' },
          verify: ({ doc }) => {
            const rs = doc ? Array.from(doc.querySelectorAll('input[type="radio"][name]')) : [];
            const ok = rs.length >= 2 && rs.every(r => r.name === rs[0].name);
            return { ok, checks: [ok], msg: ok ? 'Exclusive radio group active!' : 'Add 2+ radio buttons sharing the same name.' };
          },
        },
        {
          title: 'Step 3: City Dropdown (<select>)',
          instruction: 'Add `<select name="city">` with at least 3 `<option>` choices.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;">Select City: [ Cairo ▾ ]</div>',
          html: '<form>\n  <input type="text" name="fullname" required>\n  <label><input type="radio" name="track" checked> Frontend</label>\n  <label><input type="radio" name="track"> Backend</label>\n  <!-- Step 3: Add <select name="city"> with 3 options -->\n</form>',
          css: 'form { display: grid; gap: 8px; max-width: 280px; }',
          checks: ['<select> has 3+ options'],
          hint: '<select name="city"><option>Cairo</option><option>Giza</option><option>Alex</option></select>',
          solution: { html: '<form>\n  <input type="text" name="fullname" required>\n  <label><input type="radio" name="track" checked> Frontend</label>\n  <label><input type="radio" name="track"> Backend</label>\n  <select name="city"><option>Cairo</option><option>Giza</option><option>Alexandria</option></select>\n</form>' },
          verify: ({ doc }) => {
            const ok = (doc ? doc.querySelectorAll('form select option').length : 0) >= 3;
            return { ok, checks: [ok], msg: ok ? 'City dropdown added!' : 'Add <select> with at least 3 <option> tags.' };
          },
        },
        {
          title: 'Step 4: Terms Checkbox & Register Button',
          instruction: 'Add `<input type="checkbox" required>` for terms and `<button type="submit">Register</button>`.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;">☑ Agree Terms &rarr; [ Register ]</div>',
          html: '<form>\n  <input type="text" name="fullname" required>\n  <select name="city"><option>Cairo</option><option>Giza</option></select>\n  <!-- Step 4: Add required checkbox + submit button -->\n</form>',
          css: 'form { display: grid; gap: 8px; max-width: 280px; }',
          checks: ['Has required checkbox', 'Has submit button'],
          hint: 'Include <input type="checkbox" required> and <button type="submit">Register</button>.',
          solution: { html: '<form>\n  <input type="text" name="fullname" required>\n  <select name="city"><option>Cairo</option><option>Giza</option></select>\n  <label><input type="checkbox" required> I agree to terms</label>\n  <button type="submit">Register</button>\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form input[type="checkbox"][required]'));
            const c2 = !!(doc && doc.querySelector('form button[type="submit"]'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Final controls ready!' : 'Add required checkbox and submit button.' };
          },
        },
        {
          title: 'Step 5: Styled Card Finish',
          instruction: 'Style `<form>` with `background: #f8fafc;`, `padding: 16px;`, and `border-radius: 12px;`.',
          targetHtml: '<div style="padding:12px;background:#dcfce7;border-radius:10px;color:#14532d;font-weight:700;">✓ Complete Registration Form!</div>',
          html: '<form>\n  <h3>Register</h3>\n  <input type="text" name="fullname" placeholder="Full Name" required>\n  <select name="city"><option>Cairo</option><option>Giza</option></select>\n  <label><input type="checkbox" required> Agree to terms</label>\n  <button type="submit">Register</button>\n</form>',
          css: 'form {\n  display: grid; gap: 8px; max-width: 280px;\n  /* Step 5: Add background, padding: 16px, and border-radius */\n}',
          defaultTab: 'css',
          checks: ['Has padding >= 16px', 'Has border-radius'],
          hint: 'Add background: #f8fafc; padding: 16px; border-radius: 12px; border: 1px solid #cbd5e1;.',
          solution: { css: 'form { display: grid; gap: 8px; max-width: 280px; background: #f8fafc; padding: 16px; border: 1px solid #cbd5e1; border-radius: 12px; }\nbutton { background: #2563eb; color: #fff; border: 0; padding: 8px; border-radius: 6px; }' },
          verify: ({ doc, win }) => {
            const f = doc && doc.querySelector('form');
            const cs = f && win ? win.getComputedStyle(f) : null;
            const c1 = !!(cs && parseFloat(cs.paddingTop) >= 16);
            const c2 = !!(cs && parseFloat(cs.borderTopLeftRadius) > 0);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Project 2 Complete!' : 'Set padding: 16px and border-radius on form.' };
          },
        },
      ],
    },
    {
      id: 'proj_hotel', title: '3. Hotel Booking Form', unit: 9, summary: 'Reservation form with date pickers, guest counter, room type select, and special requests.',
      steps: [
        {
          title: 'Step 1: Check-In & Check-Out Date Inputs',
          instruction: 'Add two `<input type="date">` elements inside `<form class="booking">`.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;">Check-in [📅] &rarr; Check-out [📅]</div>',
          html: '<form class="booking">\n  <h3>Hotel Booking</h3>\n  <!-- Add 2 date inputs -->\n</form>',
          css: '.booking { display: grid; gap: 8px; max-width: 300px; font-family: sans-serif; }',
          checks: ['2+ date inputs'],
          hint: 'Add <input type="date" name="checkin" required> and checkout.',
          solution: { html: '<form class="booking">\n  <h3>Hotel Booking</h3>\n  <label>Check-in <input type="date" name="checkin" required></label>\n  <label>Check-out <input type="date" name="checkout" required></label>\n</form>' },
          verify: ({ doc }) => {
            const ok = (doc ? doc.querySelectorAll('form.booking input[type="date"]').length : 0) >= 2;
            return { ok, checks: [ok], msg: ok ? 'Date inputs added!' : 'Include 2 <input type="date"> fields.' };
          },
        },
        {
          title: 'Step 2: Guest Count (<input type="number">)',
          instruction: 'Add `<input type="number" min="1" max="6" value="2">` for number of guests.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;">Guests: [ 2 ] (1–6)</div>',
          html: '<form class="booking">\n  <input type="date" name="checkin">\n  <!-- Add number input min="1" max="6" -->\n</form>',
          css: '.booking { display: grid; gap: 8px; max-width: 300px; }',
          checks: ['Has input[type="number"][min]'],
          hint: '<input type="number" min="1" max="6" value="2" name="guests">',
          solution: { html: '<form class="booking">\n  <input type="date" name="checkin">\n  <label>Guests <input type="number" name="guests" min="1" max="6" value="2"></label>\n</form>' },
          verify: ({ doc }) => {
            const ok = !!(doc && doc.querySelector('form.booking input[type="number"][min]'));
            return { ok, checks: [ok], msg: ok ? 'Guest count constrained cleanly!' : 'Add <input type="number" min="1" ...>.' };
          },
        },
        {
          title: 'Step 3: Room Suite Select & Special Notes Textarea',
          instruction: 'Add `<select>` with room choices and a `<textarea>` for special requests.',
          targetHtml: '<div style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;">Suite ▾ | Notes box</div>',
          html: '<form class="booking">\n  <input type="number" min="1" value="2">\n  <!-- Add <select> + <textarea> -->\n</form>',
          css: '.booking { display: grid; gap: 8px; max-width: 300px; }',
          checks: ['Has <select>', 'Has <textarea>'],
          hint: 'Add <select><option>Single</option><option>Double</option></select> and <textarea placeholder="Sea view"></textarea>.',
          solution: { html: '<form class="booking">\n  <input type="number" min="1" value="2">\n  <select name="room"><option>Single</option><option>Double</option><option>Suite</option></select>\n  <textarea name="notes" rows="2" placeholder="Special requests"></textarea>\n</form>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('form.booking select option'));
            const c2 = !!(doc && doc.querySelector('form.booking textarea'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Room & notes added!' : 'Include <select> and <textarea>.' };
          },
        },
        {
          title: 'Step 4: Responsive Grid Styling',
          instruction: 'Display `.row2` fields side by side with `display: grid; grid-template-columns: 1fr 1fr; gap: 10px;`.',
          targetHtml: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:260px;"><div style="background:#e0f2fe;padding:6px;">In</div><div style="background:#e0f2fe;padding:6px;">Out</div></div>',
          html: '<form class="booking">\n  <div class="row2"><input type="date"><input type="date"></div>\n  <button type="submit">Book Now</button>\n</form>',
          css: '.row2 { /* Step 4: grid 1fr 1fr with gap: 10px */ }',
          defaultTab: 'css',
          checks: ['display: grid', '2 equal columns'],
          hint: 'Add display: grid; grid-template-columns: 1fr 1fr; gap: 10px; in .row2.',
          solution: { css: '.booking { display: grid; gap: 10px; max-width: 320px; }\n.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\nbutton { background: #0f766e; color: #fff; padding: 10px; border: 0; border-radius: 6px; }' },
          verify: ({ doc, win }) => {
            const r = doc && doc.querySelector('.row2');
            const cs = r && win ? win.getComputedStyle(r) : null;
            const c1 = !!(cs && cs.display === 'grid');
            const c2 = !!(cs && cs.gridTemplateColumns.trim().split(/\s+/).length === 2);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean 2-column date row!' : 'Set display: grid and grid-template-columns: 1fr 1fr on .row2.' };
          },
        },
        {
          title: 'Step 5: Booking Summary Alert',
          instruction: 'When `#bk` submits, prevent reload and show confirmation text inside `#conf`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Booking Confirmed Summary!</div>',
          html: '<form id="bk" class="booking"><input id="rm" value="Suite"><button type="submit">Reserve</button></form><p id="conf"></p>',
          css: 'button { padding: 8px 14px; background: #0f766e; color: #fff; border: 0; border-radius: 6px; }',
          js: '// On submit, e.preventDefault() and set #conf.textContent = "Booked: " + rm.value',
          defaultTab: 'js', showConsole: true,
          checks: ['preventDefault()', 'Updates #conf on submit'],
          hint: 'document.getElementById("bk").addEventListener("submit", e => { e.preventDefault(); document.getElementById("conf").textContent = "Booked: " + document.getElementById("rm").value; });',
          solution: { js: 'document.getElementById("bk").addEventListener("submit", e => {\n  e.preventDefault();\n  document.getElementById("conf").textContent = "Booked: " + document.getElementById("rm").value;\n});' },
          verify: ({ js, doc }) => {
            const c1 = /\.preventDefault\s*\(\s*\)/.test(js);
            doc && doc.getElementById('bk')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
            const c2 = (doc ? doc.getElementById('conf')?.textContent : '').includes('Suite');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Project 3 Complete!' : 'Handle submit cleanly and display confirmation in #conf.' };
          },
        },
      ],
    },
    {
      id: 'proj_banner', title: '4. Tech Store Banner', unit: 10, summary: 'Gradient hero banner with centered call-to-action button & subtle entrance transform.',
      steps: [
        {
          title: 'Step 1: Semantic Banner & CTA Markup',
          instruction: 'Create `<section class="banner">` containing `<h1>`, `<p>`, and `<a class="cta">Shop Now</a>`.',
          targetHtml: '<div style="padding:14px;background:#1e293b;color:#fff;border-radius:8px;"><b>Tech Store</b> &rarr; [ Shop Now ]</div>',
          html: '<!-- Build <section class="banner"> with h1, p, and a.cta -->',
          css: '',
          checks: ['Has section.banner', 'Has h1, p, a.cta'],
          hint: 'Wrap <h1>Tech Store</h1>, <p>...</p>, and <a href="#" class="cta">Shop Now</a> inside <section class="banner">.',
          solution: { html: '<section class="banner">\n  <h1>WE Tech Store</h1>\n  <p>Laptops &amp; accessories for Grade 2 builders.</p>\n  <a href="#" class="cta">Shop Now</a>\n</section>' },
          verify: ({ doc }) => {
            const b = doc && doc.querySelector('section.banner');
            const ok = !!(b && b.querySelector('h1') && b.querySelector('p') && b.querySelector('a.cta'));
            return { ok, checks: [ok], msg: ok ? 'Banner markup built!' : 'Include section.banner with h1, p, and a.cta.' };
          },
        },
        {
          title: 'Step 2: Linear Gradient Backdrop',
          instruction: 'Style `.banner` with `background: linear-gradient(135deg, #1d4ed8, #7c3aed);`, white text, and `padding: 36px;`.',
          targetHtml: '<div style="padding:18px;background:linear-gradient(135deg,#1d4ed8,#7c3aed);color:#fff;border-radius:12px;text-align:center;">Gradient Tech Banner</div>',
          html: '<section class="banner"><h1>WE Tech Store</h1><p>Grade 2 Deals</p><a href="#" class="cta">Shop Now</a></section>',
          css: '.banner { color: white; border-radius: 12px; text-align: center; /* Add linear-gradient and padding: 36px */ }',
          defaultTab: 'css',
          checks: ['Has gradient', 'Has padding >= 30px'],
          hint: 'Add background: linear-gradient(135deg, #1d4ed8, #7c3aed); padding: 36px;.',
          solution: { css: '.banner { background: linear-gradient(135deg, #1d4ed8, #7c3aed); color: white; padding: 36px; border-radius: 12px; text-align: center; }' },
          verify: ({ doc, win }) => {
            const b = doc && doc.querySelector('.banner');
            const cs = b && win ? win.getComputedStyle(b) : null;
            const c1 = !!(cs && cs.backgroundImage.includes('gradient'));
            const c2 = !!(cs && parseFloat(cs.paddingTop) >= 30);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Gradient backdrop glowing!' : 'Add linear-gradient and padding >= 30px to .banner.' };
          },
        },
        {
          title: 'Step 3: Pill CTA Button',
          instruction: 'Style `.cta` with `display: inline-block;`, `padding: 10px 22px;`, and `border-radius: 999px;`.',
          targetHtml: '<div style="text-align:center;"><span style="display:inline-block;padding:8px 20px;border-radius:999px;background:#f59e0b;color:#0f172a;font-weight:700;">Shop Now</span></div>',
          html: '<section class="banner"><h1>WE Tech Store</h1><a href="#" class="cta">Shop Now</a></section>',
          css: '.banner { background: linear-gradient(135deg, #1d4ed8, #7c3aed); color: white; padding: 28px; border-radius: 12px; text-align: center; }\n.cta { background: #f59e0b; color: #0f172a; text-decoration: none; font-weight: 700; /* Add display & radius */ }',
          defaultTab: 'css',
          checks: ['inline-block', 'border-radius pill'],
          hint: 'Set display: inline-block; padding: 10px 22px; border-radius: 999px; on .cta.',
          solution: { css: '.banner { background: linear-gradient(135deg, #1d4ed8, #7c3aed); color: white; padding: 28px; border-radius: 12px; text-align: center; }\n.cta { display: inline-block; padding: 10px 22px; border-radius: 999px; background: #f59e0b; color: #0f172a; text-decoration: none; font-weight: 700; }' },
          verify: ({ doc, win }) => {
            const c = doc && doc.querySelector('.cta');
            const cs = c && win ? win.getComputedStyle(c) : null;
            const c1 = !!(cs && cs.display === 'inline-block');
            const c2 = !!(cs && parseFloat(cs.borderTopLeftRadius) >= 20);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Crisp pill CTA ready!' : 'Set display: inline-block and large border-radius on .cta.' };
          },
        },
        {
          title: 'Step 4: Smooth Hover Scale Transition',
          instruction: 'Add `transition: transform 0.25s;` to `.cta` and `.cta:hover { transform: scale(1.06); }`.',
          targetHtml: '<div style="padding:10px;background:#fef3c7;border-radius:8px;text-align:center;font-weight:700;">Smooth Hover Zoom ✓</div>',
          html: '<section class="banner"><a href="#" class="cta">Hover Me</a></section>',
          css: '.cta { display: inline-block; padding: 10px 22px; border-radius: 999px; background: #f59e0b; color: #0f172a; font-weight: 700; text-decoration: none; }\n/* Add transition + :hover scale */',
          defaultTab: 'css',
          checks: ['Has transition', 'Has :hover transform scale'],
          hint: 'Add transition: transform 0.25s; on .cta and .cta:hover { transform: scale(1.06); }.',
          solution: { css: '.cta { display: inline-block; padding: 10px 22px; border-radius: 999px; background: #f59e0b; color: #0f172a; font-weight: 700; text-decoration: none; transition: transform 0.25s; }\n.cta:hover { transform: scale(1.06); }' },
          verify: ({ css }) => {
            const cl = css.replace(/\/\*[\s\S]*?\*\//g, '');
            const c1 = /transition\s*:/.test(cl);
            const c2 = /\.cta:hover[\s\S]*transform\s*:\s*scale/.test(cl);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Interactive hover animation active!' : 'Add transition and .cta:hover scale().' };
          },
        },
        {
          title: 'Step 5: Promo Badge With ::before',
          instruction: 'Add a `::before` pseudo-element with `content: "★ NEW ";` inside `.banner h1::before`.',
          targetHtml: '<div style="padding:12px;background:#dcfce7;border-radius:10px;font-weight:700;">✓ Tech Store Banner with ::before Badge!</div>',
          html: '<section class="banner"><h1>Tech Store</h1><a href="#" class="cta">Shop</a></section>',
          css: '.banner { background: linear-gradient(135deg,#1d4ed8,#7c3aed); color: white; padding: 24px; border-radius: 12px; text-align: center; }\n/* Add .banner h1::before with content */',
          defaultTab: 'css',
          checks: ['Uses ::before + content'],
          hint: '.banner h1::before { content: "★ NEW "; color: #fde68a; }',
          solution: { css: '.banner { background: linear-gradient(135deg,#1d4ed8,#7c3aed); color: white; padding: 24px; border-radius: 12px; text-align: center; }\n.banner h1::before { content: "★ NEW "; color: #fde68a; font-size: 16px; }' },
          verify: ({ css }) => {
            const cl = css.replace(/\/\*[\s\S]*?\*\//g, '');
            const ok = /::before[\s\S]*content\s*:/.test(cl);
            return { ok, checks: [ok], msg: ok ? 'Project 4 Complete!' : 'Add ::before rule with a content string.' };
          },
        },
      ],
    },
    {
      id: 'proj_cards', title: '5. Card Layout', unit: 10, summary: 'Responsive multi-card row with Flexbox/Grid and positioned price badge.',
      steps: [
        {
          title: 'Step 1: Three Card Containers',
          instruction: 'Create `<div class="deck">` wrapping 3 `<article class="card">` elements.',
          targetHtml: '<div style="display:flex;gap:6px;"><div style="flex:1;border:1px solid #cbd5e1;padding:8px;border-radius:6px;">Card 1</div><div style="flex:1;border:1px solid #cbd5e1;padding:8px;border-radius:6px;">Card 2</div><div style="flex:1;border:1px solid #cbd5e1;padding:8px;border-radius:6px;">Card 3</div></div>',
          html: '<div class="deck">\n  <!-- Add 3 <article class="card"> elements -->\n</div>',
          css: '.card { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }',
          checks: ['3+ .card inside .deck'],
          hint: 'Place 3 <article class="card"><h3>Course</h3></article> elements inside .deck.',
          solution: { html: '<div class="deck">\n  <article class="card"><h3>HTML5</h3></article>\n  <article class="card"><h3>CSS3</h3></article>\n  <article class="card"><h3>JavaScript</h3></article>\n</div>' },
          verify: ({ doc }) => {
            const ok = (doc ? doc.querySelectorAll('.deck .card').length : 0) >= 3;
            return { ok, checks: [ok], msg: ok ? '3 cards ready!' : 'Add 3 .card elements inside .deck.' };
          },
        },
        {
          title: 'Step 2: Flex Row With Equal Growth',
          instruction: 'Make `.deck` `display: flex; gap: 12px;` and `.card` `flex: 1;`.',
          targetHtml: '<div style="display:flex;gap:8px;"><div style="flex:1;background:#eff6ff;padding:8px;border-radius:6px;">1:1</div><div style="flex:1;background:#eff6ff;padding:8px;border-radius:6px;">1:1</div><div style="flex:1;background:#eff6ff;padding:8px;border-radius:6px;">1:1</div></div>',
          html: '<div class="deck"><article class="card">HTML</article><article class="card">CSS</article><article class="card">JS</article></div>',
          css: '.deck { /* Add display: flex and gap */ }\n.card { border: 1px solid #94a3b8; padding: 14px; border-radius: 8px; /* Add flex: 1 */ }',
          defaultTab: 'css',
          checks: ['display: flex', '.card flex-grow: 1'],
          hint: '.deck { display: flex; gap: 12px; } and .card { flex: 1; ... }',
          solution: { css: '.deck { display: flex; gap: 12px; }\n.card { flex: 1; border: 1px solid #94a3b8; padding: 14px; border-radius: 8px; background: #fff; }' },
          verify: ({ doc, win }) => {
            const d = doc && doc.querySelector('.deck');
            const c = doc && doc.querySelector('.card');
            const c1 = !!(d && win && win.getComputedStyle(d).display === 'flex');
            const c2 = !!(c && win && win.getComputedStyle(c).flexGrow === '1');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Equal flex cards!' : 'Set display: flex on .deck and flex: 1 on .card.' };
          },
        },
        {
          title: 'Step 3: Corner Tag Badge (relative + absolute)',
          instruction: 'Set `.card { position: relative; }` and `.tag { position: absolute; top: 8px; right: 8px; }`.',
          targetHtml: '<div style="position:relative;border:1px solid #94a3b8;padding:16px;border-radius:8px;max-width:180px;"><span style="position:absolute;top:6px;right:6px;background:#f59e0b;font-size:11px;padding:2px 6px;border-radius:999px;font-weight:700;">PRO</span>Card</div>',
          html: '<div class="deck"><article class="card"><span class="tag">PRO</span><h4>Flex Card</h4></article></div>',
          css: '.card { border: 1px solid #94a3b8; padding: 18px; border-radius: 10px; }\n.tag { background: #fde68a; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; }',
          defaultTab: 'css',
          checks: ['.card relative', '.tag absolute'],
          hint: 'Add position: relative; to .card and position: absolute; top: 8px; right: 8px; to .tag.',
          solution: { css: '.card { position: relative; border: 1px solid #94a3b8; padding: 18px; border-radius: 10px; max-width: 240px; }\n.tag { position: absolute; top: 8px; right: 8px; background: #fde68a; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; }' },
          verify: ({ doc, win }) => {
            const c = doc && doc.querySelector('.card');
            const t = doc && doc.querySelector('.tag');
            const c1 = !!(c && win && win.getComputedStyle(c).position === 'relative');
            const c2 = !!(t && win && win.getComputedStyle(t).position === 'absolute');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Badge anchored to card corner!' : 'Set .card relative and .tag absolute.' };
          },
        },
        {
          title: 'Step 4: Hover Card Elevation',
          instruction: 'Add `.card:hover { transform: translateY(-4px); }` with `transition`.',
          targetHtml: '<div style="padding:10px;border-radius:8px;box-shadow:0 10px 20px rgba(0,0,0,.1);font-weight:700;">Lifted Card on Hover!</div>',
          html: '<div class="deck"><article class="card"><h4>Interactive Card</h4></article></div>',
          css: '.card { border: 1px solid #cbd5e1; padding: 16px; border-radius: 10px; max-width: 220px; }\n/* Add transition and :hover translateY(-4px) */',
          defaultTab: 'css',
          checks: ['Has transition', 'Has :hover translateY'],
          hint: 'transition: transform .2s; and .card:hover { transform: translateY(-4px); }',
          solution: { css: '.card { border: 1px solid #cbd5e1; padding: 16px; border-radius: 10px; max-width: 220px; transition: transform .2s; }\n.card:hover { transform: translateY(-4px); box-shadow: 0 10px 22px rgba(15,23,42,.1); }' },
          verify: ({ css }) => {
            const cl = css.replace(/\/\*[\s\S]*?\*\//g, '');
            const c1 = /transition\s*:/.test(cl);
            const c2 = /\.card:hover[\s\S]*translateY/.test(cl);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Hover lift active!' : 'Add transition and .card:hover translateY.' };
          },
        },
        {
          title: 'Step 5: Responsive Mobile Stack',
          instruction: 'Add `@media (max-width: 550px) { .deck { flex-direction: column; } }`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Complete Responsive Card Deck!</div>',
          html: '<div class="deck"><article class="card">1</article><article class="card">2</article><article class="card">3</article></div>',
          css: '.deck { display: flex; gap: 10px; }\n.card { flex: 1; padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; }\n/* Add mobile @media query */',
          defaultTab: 'css',
          checks: ['Has @media width', 'Stacks flex-direction: column'],
          hint: '@media (max-width: 550px) { .deck { flex-direction: column; } }',
          solution: { css: '.deck { display: flex; gap: 10px; }\n.card { flex: 1; padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; }\n@media (max-width: 550px) { .deck { flex-direction: column; } }' },
          verify: ({ css }) => {
            const cl = css.replace(/\/\*[\s\S]*?\*\//g, '');
            const ok = /@media\s*\([^)]*width/i.test(cl) && /flex-direction\s*:\s*column/i.test(cl);
            return { ok, checks: [ok], msg: ok ? 'Project 5 Complete!' : 'Add @media query with flex-direction: column.' };
          },
        },
      ],
    },
    {
      id: 'proj_nav', title: '6. Navbar', unit: 10, summary: 'Semantic header navigation bar using Flexbox space-between and active hover pill.',
      steps: [
        {
          title: 'Step 1: Semantic <nav> Structure',
          instruction: 'Create `<nav class="navbar">` with a brand `<span class="logo">` and a `<ul class="links">` containing 3 `<li><a>` items.',
          targetHtml: '<div style="background:#0f172a;color:#fff;padding:10px;border-radius:8px;"><b>WE</b> &middot; Home · Labs · Contact</div>',
          html: '<nav class="navbar">\n  <!-- Add .logo and ul.links with 3 <li><a> items -->\n</nav>',
          css: '.navbar { background: #0f172a; color: #fff; padding: 10px 14px; border-radius: 8px; } a { color: #e2e8f0; }',
          checks: ['nav.navbar .logo', '3+ links'],
          hint: '<span class="logo">WE</span><ul class="links"><li><a href="#">Home</a></li>...</ul>',
          solution: { html: '<nav class="navbar">\n  <span class="logo">WE ATS</span>\n  <ul class="links"><li><a href="#">Home</a></li><li><a href="#">Labs</a></li><li><a href="#">Docs</a></li></ul>\n</nav>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('nav.navbar .logo'));
            const c2 = (doc ? doc.querySelectorAll('nav.navbar ul.links li a').length : 0) >= 3;
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Navbar markup ready!' : 'Include .logo and ul.links with 3 links.' };
          },
        },
        {
          title: 'Step 2: Flex Space-Between Layout',
          instruction: 'Set `.navbar` to `display: flex; justify-content: space-between; align-items: center;`.',
          targetHtml: '<div style="display:flex;justify-content:space-between;align-items:center;background:#0f172a;color:#fff;padding:10px;border-radius:8px;"><b>Logo</b><span>Links →</span></div>',
          html: '<nav class="navbar"><span class="logo">WE ATS</span><ul class="links"><li><a href="#">Home</a></li><li><a href="#">Labs</a></li><li><a href="#">Docs</a></li></ul></nav>',
          css: '.navbar { background: #0f172a; color: #fff; padding: 10px 14px; border-radius: 8px; }\na { color: #e2e8f0; }',
          defaultTab: 'css',
          checks: ['display: flex', 'justify-content: space-between'],
          hint: 'Add display: flex; justify-content: space-between; align-items: center; on .navbar.',
          solution: { css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; border-radius: 8px; }\na { color: #e2e8f0; }' },
          verify: ({ doc, win }) => {
            const n = doc && doc.querySelector('.navbar');
            const cs = n && win ? win.getComputedStyle(n) : null;
            const c1 = !!(cs && cs.display === 'flex');
            const c2 = !!(cs && cs.justifyContent === 'space-between');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Logo left, links right!' : 'Apply display: flex and space-between.' };
          },
        },
        {
          title: 'Step 3: Clean Horizontal List Links',
          instruction: 'Make `.links` `display: flex; list-style: none; gap: 14px;` and remove link underlines (`text-decoration: none`).',
          targetHtml: '<div style="display:flex;justify-content:space-between;background:#0f172a;color:#fff;padding:10px;border-radius:8px;"><b>WE</b><span>Home &nbsp; Labs &nbsp; Docs</span></div>',
          html: '<nav class="navbar"><span class="logo">WE ATS</span><ul class="links"><li><a href="#">Home</a></li><li><a href="#">Labs</a></li><li><a href="#">Docs</a></li></ul></nav>',
          css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; }\n.links { margin: 0; padding: 0; /* Add flex, list-style: none, gap */ }\n.links a { color: #fff; /* text-decoration: none */ }',
          defaultTab: 'css',
          checks: ['.links list-style none + flex', 'a text-decoration none'],
          hint: '.links { display: flex; list-style: none; gap: 14px; } and .links a { text-decoration: none; }',
          solution: { css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; border-radius: 8px; }\n.links { display: flex; list-style: none; gap: 14px; margin: 0; padding: 0; }\n.links a { color: #fff; text-decoration: none; font-weight: 600; }' },
          verify: ({ doc, win }) => {
            const ul = doc && doc.querySelector('.links');
            const a = doc && doc.querySelector('.links a');
            const c1 = !!(ul && win && win.getComputedStyle(ul).display === 'flex' && win.getComputedStyle(ul).listStyleType === 'none');
            const c2 = !!(a && win && win.getComputedStyle(a).textDecorationLine === 'none');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean bullet-free horizontal links!' : 'Set display: flex, list-style: none on .links and text-decoration: none on .links a.' };
          },
        },
        {
          title: 'Step 4: Active Pill Hover State',
          instruction: 'Add `.links a:hover { background: #04AA6D; }` with `padding` and `border-radius`.',
          targetHtml: '<div style="background:#0f172a;color:#fff;padding:10px;border-radius:8px;"><b>WE</b> &nbsp; <span style="background:#04AA6D;padding:3px 9px;border-radius:6px;">Home</span></div>',
          html: '<nav class="navbar"><span class="logo">WE ATS</span><ul class="links"><li><a href="#">Home</a></li><li><a href="#">Labs</a></li></ul></nav>',
          css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; }\n.links { display: flex; list-style: none; gap: 12px; margin: 0; padding: 0; }\n.links a { color: #fff; text-decoration: none; padding: 6px 10px; border-radius: 6px; }\n/* Add .links a:hover */',
          defaultTab: 'css',
          checks: ['Has .links a:hover'],
          hint: '.links a:hover { background: #04AA6D; color: #fff; }',
          solution: { css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; }\n.links { display: flex; list-style: none; gap: 12px; margin: 0; padding: 0; }\n.links a { color: #fff; text-decoration: none; padding: 6px 10px; border-radius: 6px; transition: background .2s; }\n.links a:hover { background: #04AA6D; }' },
          verify: ({ css }) => {
            const ok = /\.links\s+a:hover[\s\S]*background/.test(css.replace(/\/\*[\s\S]*?\*\//g, ''));
            return { ok, checks: [ok], msg: ok ? 'Hover highlight works!' : 'Add .links a:hover background rule.' };
          },
        },
        {
          title: 'Step 5: Sticky Top Bar + Responsive Stack',
          instruction: 'Set `position: sticky; top: 0;` on `.navbar`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Sticky Flexbox Navbar Complete!</div>',
          html: '<nav class="navbar"><span class="logo">WE ATS</span><ul class="links"><li><a href="#">Home</a></li><li><a href="#">Labs</a></li></ul></nav>',
          css: '.navbar { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; }\n.links { display: flex; list-style: none; gap: 12px; margin: 0; }\n.links a { color: #fff; text-decoration: none; }',
          defaultTab: 'css',
          checks: ['position: sticky'],
          hint: 'Add position: sticky; top: 0; inside .navbar { ... }.',
          solution: { css: '.navbar { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 10px 14px; }\n.links { display: flex; list-style: none; gap: 12px; margin: 0; }\n.links a { color: #fff; text-decoration: none; }' },
          verify: ({ doc, win }) => {
            const n = doc && doc.querySelector('.navbar');
            const ok = !!(n && win && win.getComputedStyle(n).position === 'sticky');
            return { ok, checks: [ok], msg: ok ? 'Project 6 Complete!' : 'Set position: sticky; top: 0; on .navbar.' };
          },
        },
      ],
    },
    {
      id: 'proj_landing', title: '7. WE School Landing Page (Flexbox)', unit: 10, summary: 'Complete school portal layout with sticky footer flex column and centered feature boxes.',
      steps: [
        {
          title: 'Step 1: Full Semantic Shell',
          instruction: 'Build `<header>`, `<main>`, and `<footer>` landmarks inside HTML.',
          targetHtml: '<div style="border:1px solid #cbd5e1;padding:8px;border-radius:8px;">&lt;header&gt; · &lt;main&gt; · &lt;footer&gt;</div>',
          html: '<!-- Add header, main, and footer -->',
          css: 'header, main, footer { padding: 10px; border-bottom: 1px solid #e2e8f0; }',
          checks: ['header', 'main', 'footer'],
          hint: '<header>WE ATS</header><main>Content</main><footer>2026</footer>',
          solution: { html: '<header><h1>WE ATS Portal</h1></header>\n<main><section class="tracks"></section></main>\n<footer>&copy; 2026 WE Schools</footer>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('header'));
            const c2 = !!(doc && doc.querySelector('main'));
            const c3 = !!(doc && doc.querySelector('footer'));
            return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Landmarks ready!' : 'Include <header>, <main>, and <footer>.' };
          },
        },
        {
          title: 'Step 2: Flex Column Sticky Footer Layout',
          instruction: 'Give `body` `display: flex; flex-direction: column; min-height: 100vh;` and `main { flex: 1; }`.',
          targetHtml: '<div style="border:1px solid #cbd5e1;height:70px;display:flex;flex-direction:column;justify-content:space-between;padding:4px;"><div style="background:#0f172a;color:#fff;font-size:11px;padding:2px;">Header</div><div style="background:#334155;color:#fff;font-size:11px;padding:2px;">Sticky Footer</div></div>',
          html: '<header>WE ATS</header><main>Welcome to Grade 2 Web Track</main><footer>WE 2026</footer>',
          css: 'body { margin: 0; /* Step 2: flex column 100vh */ }\nheader, footer { background: #0f172a; color: #fff; padding: 10px; }',
          defaultTab: 'css',
          checks: ['body flex column', 'main flex-grow 1'],
          hint: 'body { display: flex; flex-direction: column; min-height: 100vh; } main { flex: 1; padding: 12px; }',
          solution: { css: 'body { margin: 0; display: flex; flex-direction: column; min-height: 100vh; }\nmain { flex: 1; padding: 14px; }\nheader, footer { background: #0f172a; color: #fff; padding: 10px; text-align: center; }' },
          verify: ({ doc, win }) => {
            const b = doc && doc.body;
            const m = doc && doc.querySelector('main');
            const c1 = !!(b && win && win.getComputedStyle(b).display === 'flex' && win.getComputedStyle(b).flexDirection === 'column');
            const c2 = !!(m && win && win.getComputedStyle(m).flexGrow === '1');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Sticky footer pinned bottom!' : 'Add flex-direction: column on body and flex: 1 on main.' };
          },
        },
        {
          title: 'Step 3: Track Pillars (.tracks)',
          instruction: 'Add 3 `.track` cards inside `<section class="tracks">` and lay them out with `display: flex; flex-wrap: wrap; gap: 10px;`.',
          targetHtml: '<div style="display:flex;gap:6px;"><div style="flex:1;background:#dbeafe;padding:6px;">Web</div><div style="flex:1;background:#dbeafe;padding:6px;">Telecom</div><div style="flex:1;background:#dbeafe;padding:6px;">Networks</div></div>',
          html: '<main><section class="tracks"><div class="track">Web Dev</div><div class="track">Networks</div><div class="track">Telecom</div></section></main>',
          css: '.tracks { /* display: flex; flex-wrap: wrap; gap: 10px; */ }\n.track { flex: 1 1 120px; background: #dbeafe; padding: 12px; border-radius: 8px; text-align: center; font-weight: 700; }',
          defaultTab: 'css',
          checks: ['display: flex', 'flex-wrap: wrap'],
          hint: '.tracks { display: flex; flex-wrap: wrap; gap: 10px; }',
          solution: { css: '.tracks { display: flex; flex-wrap: wrap; gap: 10px; }\n.track { flex: 1 1 120px; background: #dbeafe; padding: 12px; border-radius: 8px; text-align: center; font-weight: 700; }' },
          verify: ({ doc, win }) => {
            const t = doc && doc.querySelector('.tracks');
            const cs = t && win ? win.getComputedStyle(t) : null;
            const ok = !!(cs && cs.display === 'flex' && cs.flexWrap === 'wrap');
            return { ok, checks: [ok], msg: ok ? 'Responsive flex tracks active!' : 'Add display: flex; flex-wrap: wrap; on .tracks.' };
          },
        },
        {
          title: 'Step 4: Highlight Center Card',
          instruction: 'Use `.track.featured { border: 2px solid #04AA6D; background: #ecfdf5; }`.',
          targetHtml: '<div style="border:2px solid #04AA6D;background:#ecfdf5;padding:8px;border-radius:8px;font-weight:700;text-align:center;">Featured Web Track</div>',
          html: '<section class="tracks"><div class="track">Networks</div><div class="track featured">Web Dev ★</div><div class="track">Telecom</div></section>',
          css: '.tracks { display: flex; gap: 10px; }\n.track { flex: 1; padding: 12px; background: #f1f5f9; border-radius: 8px; text-align: center; }\n/* Style .track.featured */',
          defaultTab: 'css',
          checks: ['.track.featured styled'],
          hint: '.track.featured { border: 2px solid #04AA6D; background: #ecfdf5; font-weight: 700; }',
          solution: { css: '.tracks { display: flex; gap: 10px; }\n.track { flex: 1; padding: 12px; background: #f1f5f9; border-radius: 8px; text-align: center; }\n.track.featured { border: 2px solid #04AA6D; background: #ecfdf5; font-weight: 700; }' },
          verify: ({ doc, win }) => {
            const f = doc && doc.querySelector('.track.featured');
            const ok = !!(f && win && parseFloat(win.getComputedStyle(f).borderTopWidth) >= 2);
            return { ok, checks: [ok], msg: ok ? 'Featured pillar highlighted!' : 'Add border on .track.featured.' };
          },
        },
        {
          title: 'Step 5: Hero Contrast Polish',
          instruction: 'Add a linear-gradient hero header above `<section class="tracks">`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Complete WE Landing Page!</div>',
          html: '<header class="hero"><h1>WE Applied Tech School</h1></header><main><p>Empowering Egypt Tech Builders</p></main>',
          css: '.hero { padding: 24px; color: #fff; text-align: center; /* Add linear-gradient */ }',
          defaultTab: 'css',
          checks: ['.hero uses gradient'],
          hint: 'background: linear-gradient(135deg, #1d4ed8, #04AA6D);',
          solution: { css: '.hero { background: linear-gradient(135deg, #1d4ed8, #04AA6D); padding: 24px; color: #fff; text-align: center; border-radius: 10px; }' },
          verify: ({ doc, win }) => {
            const h = doc && doc.querySelector('.hero');
            const ok = !!(h && win && win.getComputedStyle(h).backgroundImage.includes('gradient'));
            return { ok, checks: [ok], msg: ok ? 'Project 7 Complete!' : 'Add a linear-gradient background to .hero.' };
          },
        },
      ],
    },
    {
      id: 'proj_gallery', title: '8. Photo Gallery (CSS Grid)', unit: 10, summary: 'Auto-fit responsive gallery with featured spanning hero tile.',
      steps: [
        {
          title: 'Step 1: Six Gallery Tiles',
          instruction: 'Create `<div class="gallery">` with 6 `<div class="tile">` blocks.',
          targetHtml: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;"><div style="background:#bae6fd;padding:6px;">1</div><div style="background:#bae6fd;padding:6px;">2</div><div style="background:#bae6fd;padding:6px;">3</div></div>',
          html: '<div class="gallery">\n  <!-- Add 6 .tile divs -->\n</div>',
          css: '.tile { background: #bae6fd; padding: 18px; border-radius: 8px; text-align: center; font-weight: 700; }',
          checks: ['6+ .tile items inside .gallery'],
          hint: 'Repeat <div class="tile">Photo</div> six times inside .gallery.',
          solution: { html: '<div class="gallery">\n  <div class="tile hero-tile">1 (Wide)</div><div class="tile">2</div><div class="tile">3</div>\n  <div class="tile">4</div><div class="tile">5</div><div class="tile">6</div>\n</div>' },
          verify: ({ doc }) => {
            const ok = (doc ? doc.querySelectorAll('.gallery .tile').length : 0) >= 6;
            return { ok, checks: [ok], msg: ok ? '6 tiles created!' : 'Include 6 .tile children in .gallery.' };
          },
        },
        {
          title: 'Step 2: Responsive Auto-Fit Grid',
          instruction: 'Apply `display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px;` on `.gallery`.',
          targetHtml: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><div style="background:#ddd6fe;padding:8px;">Auto</div><div style="background:#ddd6fe;padding:8px;">Fit</div><div style="background:#ddd6fe;padding:8px;">Grid</div></div>',
          html: '<div class="gallery"><div class="tile">1</div><div class="tile">2</div><div class="tile">3</div><div class="tile">4</div><div class="tile">5</div><div class="tile">6</div></div>',
          css: '.gallery { /* Add display: grid + repeat(auto-fit, minmax(110px, 1fr)) + gap */ }\n.tile { background: #ddd6fe; padding: 16px; border-radius: 8px; text-align: center; font-weight: 700; }',
          defaultTab: 'css',
          checks: ['Uses repeat(auto-fit, minmax(...))', 'display: grid'],
          hint: '.gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }',
          solution: { css: '.gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }\n.tile { background: #ddd6fe; padding: 16px; border-radius: 8px; text-align: center; font-weight: 700; }' },
          verify: ({ css, doc, win }) => {
            const g = doc && doc.querySelector('.gallery');
            const c1 = !!(g && win && win.getComputedStyle(g).display === 'grid');
            const c2 = /repeat\s*\(\s*auto-fit\s*,\s*minmax/.test(css.replace(/\/\*[\s\S]*?\*\//g, ''));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Auto-fit responsive gallery works!' : 'Use display: grid and repeat(auto-fit, minmax(110px, 1fr)).' };
          },
        },
        {
          title: 'Step 3: Feature First Tile With span 2',
          instruction: 'Make `.tile:first-child { grid-column: span 2; background: #fde68a; }`.',
          targetHtml: '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;"><div style="grid-column:span 2;background:#fde68a;padding:8px;font-weight:700;">span 2</div><div style="background:#ddd6fe;padding:8px;">2</div></div>',
          html: '<div class="gallery"><div class="tile">Lead</div><div class="tile">2</div><div class="tile">3</div><div class="tile">4</div></div>',
          css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.tile { background: #ddd6fe; padding: 16px; border-radius: 8px; text-align: center; }\n/* Add .tile:first-child span 2 */',
          defaultTab: 'css',
          checks: ['First tile spans 2 columns'],
          hint: '.tile:first-child { grid-column: span 2; background: #fde68a; font-weight: 700; }',
          solution: { css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.tile { background: #ddd6fe; padding: 16px; border-radius: 8px; text-align: center; }\n.tile:first-child { grid-column: span 2; background: #fde68a; font-weight: 700; }' },
          verify: ({ css }) => {
            const ok = /:first-child[\s\S]*span\s+2/.test(css.replace(/\/\*[\s\S]*?\*\//g, ''));
            return { ok, checks: [ok], msg: ok ? 'Lead photo spans 2 columns!' : 'Add .tile:first-child { grid-column: span 2; }.' };
          },
        },
        {
          title: 'Step 4: Consistent Tile Height (grid-auto-rows)',
          instruction: 'Set `grid-auto-rows: 90px;` on `.gallery` so every row stays uniform.',
          targetHtml: '<div style="background:#e0f2fe;padding:10px;border-radius:8px;font-weight:700;text-align:center;">Uniform 90px Grid Rows!</div>',
          html: '<div class="gallery"><div class="tile">1</div><div class="tile">2</div><div class="tile">3</div></div>',
          css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.tile { background: #ddd6fe; display: grid; place-items: center; border-radius: 8px; }',
          defaultTab: 'css',
          checks: ['grid-auto-rows: 90px'],
          hint: 'Add grid-auto-rows: 90px; inside .gallery { ... }.',
          solution: { css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 90px; gap: 8px; }\n.tile { background: #ddd6fe; display: grid; place-items: center; border-radius: 8px; font-weight: 700; }' },
          verify: ({ doc, win }) => {
            const g = doc && doc.querySelector('.gallery');
            const ok = !!(g && win && win.getComputedStyle(g).gridAutoRows === '90px');
            return { ok, checks: [ok], msg: ok ? 'Rows locked at 90px!' : 'Add grid-auto-rows: 90px to .gallery.' };
          },
        },
        {
          title: 'Step 5: Hover Zoom Tiles',
          instruction: 'Add `.tile:hover { transform: scale(1.03); }` with `transition: transform .2s;`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ CSS Grid Photo Gallery Complete!</div>',
          html: '<div class="gallery"><div class="tile">1</div><div class="tile">2</div><div class="tile">3</div></div>',
          css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; gap: 8px; }\n.tile { background: #ddd6fe; display: grid; place-items: center; border-radius: 8px; }',
          defaultTab: 'css',
          checks: ['Has :hover scale'],
          hint: '.tile { transition: transform .2s; } .tile:hover { transform: scale(1.03); }',
          solution: { css: '.gallery { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 80px; gap: 8px; }\n.tile { background: #ddd6fe; display: grid; place-items: center; border-radius: 8px; transition: transform .2s; }\n.tile:hover { transform: scale(1.03); }' },
          verify: ({ css }) => {
            const ok = /\.tile:hover[\s\S]*scale/.test(css.replace(/\/\*[\s\S]*?\*\//g, ''));
            return { ok, checks: [ok], msg: ok ? 'Project 8 Complete!' : 'Add .tile:hover transform: scale(...).' };
          },
        },
      ],
    },
    {
      id: 'proj_portfolio', title: '9. Student Portfolio', unit: 11, summary: 'Dynamic developer portfolio using JS arrays, skill filter buttons, and theme switcher.',
      steps: [
        {
          title: 'Step 1: Bio Section & Theme Switch',
          instruction: 'Create `<section id="bio">` and `<button id="darkBtn">Toggle Dark</button>`.',
          targetHtml: '<div style="padding:10px;background:#1e293b;color:#fff;border-radius:8px;">Portfolio · [ Toggle Dark ]</div>',
          html: '<section id="bio"><h2>Salma — Web Builder</h2></section>\n<!-- Add #darkBtn button -->',
          css: '#bio { padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; } .dark { background: #0f172a; color: #fff; }',
          checks: ['Has #bio', 'Has #darkBtn'],
          hint: 'Add <button id="darkBtn">Toggle Dark</button>.',
          solution: { html: '<section id="bio"><h2>Salma — Web Builder</h2><button id="darkBtn">Toggle Dark</button></section>' },
          verify: ({ doc }) => {
            const ok = !!(doc && doc.getElementById('bio') && doc.getElementById('darkBtn'));
            return { ok, checks: [ok], msg: ok ? 'Profile container ready!' : 'Include #bio and #darkBtn.' };
          },
        },
        {
          title: 'Step 2: Wire JS Theme Toggle (classList.toggle)',
          instruction: 'Clicking `#darkBtn` should call `document.getElementById("bio").classList.toggle("dark")`.',
          targetHtml: '<div style="padding:10px;background:#0f172a;color:#38bdf8;border-radius:8px;font-weight:700;">🌙 Dark Mode Active!</div>',
          html: '<section id="bio"><h2>Salma Portfolio</h2><button id="darkBtn">Switch Theme</button></section>',
          css: '#bio { padding: 14px; border: 1px solid #cbd5e1; border-radius: 8px; } .dark { background: #0f172a; color: #38bdf8; }',
          js: '// Attach click listener on #darkBtn calling classList.toggle("dark") on #bio',
          defaultTab: 'js',
          checks: ['Toggles .dark on click'],
          hint: 'document.getElementById("darkBtn").addEventListener("click", () => document.getElementById("bio").classList.toggle("dark"));',
          solution: { js: 'document.getElementById("darkBtn").addEventListener("click", () => {\n  document.getElementById("bio").classList.toggle("dark");\n});' },
          verify: ({ doc }) => {
            const b = doc && doc.getElementById('bio');
            const btn = doc && doc.getElementById('darkBtn');
            if (!b || !btn) return { ok: false, checks: [false], msg: 'Missing elements.' };
            const s0 = b.classList.contains('dark');
            btn.click();
            const s1 = b.classList.contains('dark');
            return { ok: s0 !== s1, checks: [s0 !== s1], msg: s0 !== s1 ? 'Theme toggle switches live!' : 'Wire classList.toggle("dark") inside #darkBtn click handler.' };
          },
        },
        {
          title: 'Step 3: Render Projects From a JS Array',
          instruction: 'Use `.map()` to render the 3 projects inside `#projList`.',
          targetHtml: '<div style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;">• Grid App &nbsp; • Quiz &nbsp; • Store</div>',
          html: '<ul id="projList"></ul>',
          css: '',
          js: 'const projs = ["Grid Gallery", "Quiz App", "Tech Store"];\n// Render 3 <li> tags inside #projList using projs.map(...).join("")',
          defaultTab: 'js',
          checks: ['3 <li> rendered', 'Uses .map('],
          hint: 'document.getElementById("projList").innerHTML = projs.map(p => `<li>${p}</li>`).join("");',
          solution: { js: 'const projs = ["Grid Gallery", "Quiz App", "Tech Store"];\ndocument.getElementById("projList").innerHTML = projs.map(p => `<li>${p}</li>`).join("");' },
          verify: ({ doc, js }) => {
            const c1 = (doc ? doc.querySelectorAll('#projList li').length : 0) >= 3;
            const c2 = /\.map\s*\(/.test(js);
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Array rendered to DOM!' : 'Use projs.map() to populate #projList.' };
          },
        },
        {
          title: 'Step 4: Skill Filter With .filter()',
          instruction: 'Filter `skills` (`>= 80`) and render matching skills to `#skills`.',
          targetHtml: '<div style="padding:8px;background:#eff6ff;border-radius:8px;">HTML (95%) · CSS (90%)</div>',
          html: '<p id="skills"></p>',
          css: '',
          js: 'const skills = [{n:"HTML",s:95},{n:"CSS",s:90},{n:"SQL",s:65}];\n// Use .filter(x => x.s >= 80) and set #skills.textContent',
          defaultTab: 'js',
          checks: ['Uses .filter(', 'Displays HTML and CSS only'],
          hint: 'const top = skills.filter(x => x.s >= 80).map(x => x.n).join(", "); document.getElementById("skills").textContent = top;',
          solution: { js: 'const skills = [{n:"HTML",s:95},{n:"CSS",s:90},{n:"SQL",s:65}];\nconst top = skills.filter(x => x.s >= 80).map(x => x.n).join(", ");\ndocument.getElementById("skills").textContent = top;' },
          verify: ({ js, doc }) => {
            const txt = doc ? doc.getElementById('skills')?.textContent || '' : '';
            const c1 = /\.filter\s*\(/.test(js);
            const c2 = txt.includes('HTML') && txt.includes('CSS') && !txt.includes('SQL');
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Top skills filtered cleanly!' : 'Filter x.s >= 80 into #skills.' };
          },
        },
        {
          title: 'Step 5: Dynamic Project Counter',
          instruction: 'Log total project count using `console.log("Total projects:", projs.length)`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Dynamic JS Portfolio Complete!</div>',
          html: '<p id="stat"></p>',
          css: '',
          js: 'const projs = ["A", "B", "C", "D"];\n// Update #stat and log count',
          defaultTab: 'js', showConsole: true,
          checks: ['Logs Total projects: 4'],
          hint: 'document.getElementById("stat").textContent = projs.length; console.log("Total projects:", projs.length);',
          solution: { js: 'const projs = ["A", "B", "C", "D"];\ndocument.getElementById("stat").textContent = "Projects: " + projs.length;\nconsole.log("Total projects:", projs.length);' },
          verify: ({ logs }) => {
            const ok = (logs || []).some(l => l.text.includes('Total projects') && l.text.includes('4'));
            return { ok, checks: [ok], msg: ok ? 'Project 9 Complete!' : 'Log Total projects: 4 to console.' };
          },
        },
      ],
    },
    {
      id: 'proj_blog', title: '10. Bootstrap 5 Blog Layout', unit: 12, summary: 'Responsive two-column blog with Bootstrap .col-md-8 articles, .col-md-4 sidebar, and modal subscribe.',
      steps: [
        {
          title: 'Step 1: Container & 8+4 Grid Split',
          instruction: 'Create `.container > .row` with `<div class="col-md-8">` and `<div class="col-md-4">`.',
          targetHtml: '<div style="display:flex;gap:6px;"><div style="flex:2;background:#dbeafe;padding:8px;">col-md-8</div><div style="flex:1;background:#fde68a;padding:8px;">col-md-4</div></div>',
          bootstrap: true,
          html: '<div class="container py-3">\n  <!-- Add .row with .col-md-8 and .col-md-4 -->\n</div>',
          css: '',
          checks: ['Has .container .row', 'Has .col-md-8 & .col-md-4'],
          hint: '<div class="row g-3"><div class="col-md-8">Posts</div><div class="col-md-4">Sidebar</div></div>',
          solution: { html: '<div class="container py-3">\n  <div class="row g-3">\n    <div class="col-md-8">Main Blog Articles</div>\n    <div class="col-md-4">Sidebar</div>\n  </div>\n</div>' },
          verify: ({ doc }) => {
            const c1 = !!(doc && doc.querySelector('.container .row'));
            const c2 = !!(doc && doc.querySelector('.row .col-md-8') && doc.querySelector('.row .col-md-4'));
            return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? '8+4 Bootstrap split ready!' : 'Add .col-md-8 and .col-md-4 inside .container > .row.' };
          },
        },
        {
          title: 'Step 2: Article .card Post',
          instruction: 'Inside `.col-md-8`, place a `<div class="card">` with `.card-body`, `.card-title`, and `.card-text`.',
          targetHtml: '<div style="border:1px solid #cbd5e1;padding:10px;border-radius:8px;background:#fff;"><b>Article Title</b><br><span style="font-size:12px;">Card body text...</span></div>',
          bootstrap: true,
          html: '<div class="container py-3"><div class="row"><div class="col-md-8">\n  <!-- Add .card > .card-body > .card-title + .card-text -->\n</div></div></div>',
          css: '',
          checks: ['.card .card-body', '.card-title + .card-text'],
          hint: '<div class="card"><div class="card-body"><h5 class="card-title">Post</h5><p class="card-text">Summary...</p></div></div>',
          solution: { html: '<div class="container py-3"><div class="row"><div class="col-md-8">\n  <div class="card"><div class="card-body"><h5 class="card-title">Why Learn CSS Grid</h5><p class="card-text">2D layouts made simple.</p></div></div>\n</div></div></div>' },
          verify: ({ doc }) => {
            const ok = !!(doc && doc.querySelector('.card .card-body .card-title') && doc.querySelector('.card .card-body .card-text'));
            return { ok, checks: [ok], msg: ok ? 'Article card formatted!' : 'Add .card > .card-body with .card-title and .card-text.' };
          },
        },
        {
          title: 'Step 3: Category .list-group Sidebar',
          instruction: 'Inside `.col-md-4`, build `<ul class="list-group">` with 3 `.list-group-item` categories.',
          targetHtml: '<div style="border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;"><div style="background:#0d6efd;color:#fff;padding:5px 8px;">HTML5</div><div style="padding:5px 8px;">CSS3</div></div>',
          bootstrap: true,
          html: '<div class="container py-3"><div class="row"><div class="col-md-4">\n  <!-- Add ul.list-group with 3 items -->\n</div></div></div>',
          css: '',
          checks: ['3+ .list-group-item'],
          hint: '<ul class="list-group"><li class="list-group-item active">HTML5</li><li class="list-group-item">CSS3</li><li class="list-group-item">Bootstrap</li></ul>',
          solution: { html: '<div class="container py-3"><div class="row"><div class="col-md-4">\n  <ul class="list-group"><li class="list-group-item active">HTML5</li><li class="list-group-item">CSS3</li><li class="list-group-item">Bootstrap 5</li></ul>\n</div></div></div>' },
          verify: ({ doc }) => {
            const ok = (doc ? doc.querySelectorAll('.list-group .list-group-item').length : 0) >= 3;
            return { ok, checks: [ok], msg: ok ? 'Sidebar categories built!' : 'Add 3+ .list-group-item elements inside .list-group.' };
          },
        },
        {
          title: 'Step 4: Bootstrap Alert Info Banner',
          instruction: 'Add `<div class="alert alert-info">` announcing `"New Grade 2 Posts Weekly!"`.',
          targetHtml: '<div style="background:#cff4fc;color:#055160;padding:8px;border-radius:6px;">ℹ New Grade 2 Posts Weekly!</div>',
          bootstrap: true,
          html: '<div class="container py-3">\n  <!-- Add .alert.alert-info -->\n</div>',
          css: '',
          checks: ['Has .alert.alert-info'],
          hint: '<div class="alert alert-info">New Grade 2 Posts Weekly!</div>',
          solution: { html: '<div class="container py-3">\n  <div class="alert alert-info" role="alert">New Grade 2 Posts Weekly!</div>\n</div>' },
          verify: ({ doc }) => {
            const ok = !!(doc && doc.querySelector('.alert.alert-info'));
            return { ok, checks: [ok], msg: ok ? 'Bootstrap alert added!' : 'Include .alert.alert-info element.' };
          },
        },
        {
          title: 'Step 5: Newsletter Subscribe Modal Trigger',
          instruction: 'Add a button with `data-bs-toggle="modal"` and `data-bs-target="#subModal"` opening `#subModal`.',
          targetHtml: '<div style="padding:10px;background:#dcfce7;border-radius:8px;font-weight:700;">✓ Complete Bootstrap 5 Blog Layout!</div>',
          bootstrap: true,
          html: '<div class="container py-3">\n  <button class="btn btn-primary">Subscribe</button>\n  <div class="modal fade" id="subModal"><div class="modal-dialog"><div class="modal-content p-3">Subscribed!</div></div></div>\n</div>',
          css: '',
          checks: ['data-bs-toggle="modal"', 'data-bs-target="#subModal"'],
          hint: 'Add data-bs-toggle="modal" data-bs-target="#subModal" to the button.',
          solution: { html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#subModal">Subscribe</button>\n  <div class="modal fade" id="subModal"><div class="modal-dialog"><div class="modal-content p-3">Subscribed to Blog Updates!</div></div></div>\n</div>' },
          verify: ({ doc }) => {
            const btn = doc && doc.querySelector('[data-bs-toggle="modal"][data-bs-target="#subModal"]');
            return { ok: !!btn, checks: [!!btn], msg: btn ? 'Project 10 Complete! All 10 Practical Guide builds mastered!' : 'Add data-bs-toggle="modal" and data-bs-target="#subModal".' };
          },
        },
      ],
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
    const wrap = el('div', 'wrap');
    let pageMode = 'ft'; // 'ft' | 'build'
    let unitFilter = 'all';
    let projIdx = 0;
    let stepIdx = 0;

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'FIELD TRAINING & PRACTICAL GUIDE · GUIDED PROJECTS'),
      el('h1', '', 'Field Training & Build-It Projects'),
      el('p', 'lede', 'Hands-on Computer Lab sessions aligned with the Grade 2 Field Training Guide (Units 9–12), plus 10 step-by-step guided Practical Guide mini-projects.'),
    ]);

    const topModeSeg = el('div', 'seg');
    topModeSeg.style.marginTop = '14px';
    const pageHost = el('div');

    function drawMain() {
      compInsts.forEach(c => c.cleanup());
      compInsts.length = 0;

      if (pageMode === 'build') {
        const projPicker = el('div', 'seg');
        projPicker.style.marginTop = '10px';
        BUILD_PROJECTS.forEach((p, idx) => {
          const b = el('button', idx === projIdx ? 'on' : '', p.title);
          b.type = 'button';
          b.onclick = () => { projIdx = idx; stepIdx = 0; drawMain(); };
          projPicker.append(b);
        });

        const proj = BUILD_PROJECTS[projIdx];
        const st = proj.steps[stepIdx];
        const stepPills = el('div', 'act-lvl-pills');
        proj.steps.forEach((s, si) => {
          const sb = el('button', `act-lvl-btn ${si === stepIdx ? 'on' : ''}`.trim(), `Step ${si + 1}`);
          sb.type = 'button';
          sb.onclick = () => { stepIdx = si; drawMain(); };
          stepPills.append(sb);
        });

        const sec = el('section', 'block');
        const targetCard = el('div', 'exp');
        targetCard.innerHTML = `<div class="exp-head"><span class="tag">TARGET LOOK</span><h4>${st.title}</h4></div>`;
        const tgtBox = el('div', 'vis-stage');
        tgtBox.innerHTML = st.targetHtml;
        targetCard.append(tgtBox);

        const inst = window.LiveCompiler.createCompilerUI({
          kicker: `Build It · ${proj.title} · Step ${stepIdx + 1}/${proj.steps.length}`,
          prompt: st.instruction,
          html: st.html, css: st.css || '', js: st.js || '',
          bootstrap: !!(st.bootstrap || proj.unit === 12),
          showConsole: !!st.showConsole,
          defaultTab: st.defaultTab || 'html',
          checks: st.checks, hint: st.hint, solution: st.solution, verify: st.verify,
        });
        compInsts.push(inst);

        const navRow = el('div', 'act-btn-row');
        navRow.style.marginTop = '12px';
        const prevBtn = el('button', 'btn ghost', '← Previous Step');
        prevBtn.type = 'button';
        prevBtn.onclick = () => { stepIdx = Math.max(0, stepIdx - 1); drawMain(); };
        const nextBtn = el('button', 'btn', stepIdx < proj.steps.length - 1 ? 'Next Step →' : 'Next Project →');
        nextBtn.type = 'button';
        nextBtn.onclick = () => {
          if (stepIdx < proj.steps.length - 1) stepIdx++;
          else { projIdx = (projIdx + 1) % BUILD_PROJECTS.length; stepIdx = 0; }
          drawMain();
        };
        navRow.append(prevBtn, nextBtn);

        sec.append(
          el('div', 'ft-head', [
            el('div', '', [el('div', 'kicker', `PRACTICAL GUIDE · UNIT ${proj.unit}`), el('h2', '', proj.title), el('p', 'sub small', proj.summary)]),
            stepPills,
          ]),
          targetCard,
          inst.el,
          navRow
        );
        pageHost.replaceChildren(
          el('div', 'picker-label', 'Select a Practical Guide Guided Project (All 10 Open)'),
          projPicker,
          sec
        );
        return;
      }

      const seg = el('div', 'seg');
      const host = el('div');

      function drawSessions() {
        compInsts.forEach(c => c.cleanup());
        compInsts.length = 0;

        const list = SESSIONS.filter(s => unitFilter === 'all' || s.unit === unitFilter);
        const blocks = list.map(s => {
          const sec = el('section', 'block');
          const badge = el('span', 'ft-badge', `${s.tc} · ${s.time}`);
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
            verify: s.verify,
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
      pageHost.replaceChildren(
        el('section', 'block', [renderGitSimulator()]),
        el('div', 'picker-label', 'Filter Field Training Labs by Unit'),
        seg,
        host
      );
    }

    [['12 Field Training Sessions', 'ft'], ['Build It · 10 Guided Projects', 'build']].forEach(([lbl, k]) => {
      const b = el('button', pageMode === k ? 'on' : '', lbl);
      b.type = 'button';
      b.onclick = () => {
        pageMode = k;
        topModeSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawMain();
      };
      topModeSeg.append(b);
    });

    drawMain();

    wrap.append(
      hero,
      topModeSeg,
      pageHost,
      el('footer', '', 'Web & Programming Development · Grade 2 · Field Training & Build-It Projects')
    );
    return wrap;
  }

  window.FieldTrainingModule = {
    SESSION_COUNT: SESSIONS.length,
    renderFieldTrainingPage,
  };
})();
