(() => {
  'use strict';

  const scriptEl = document.currentScript;
  const LIB_BASE = scriptEl ? new URL('./', scriptEl.src).href : 'lib/';
  const BS_CSS = new URL('vendor/bootstrap.min.css', LIB_BASE).href;
  const BS_JS = new URL('vendor/bootstrap.bundle.min.js', LIB_BASE).href;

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

  function renderRich(text) {
    const frag = document.createDocumentFragment();
    for (const part of String(text || '').split(/(`[^`]+`)/g)) {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        frag.append(el('code', '', part.slice(1, -1)));
      } else if (part) {
        frag.append(document.createTextNode(part));
      }
    }
    return frag;
  }

  const BS_DOCS_BASE = 'https://getbootstrap.com/docs/5.3/';

  const BS_SECTIONS = [
    {
      id: 'starter',
      cat: 'Grid & Layout',
      lesson: 'U12 · L1',
      title: '1. Official Starter Template & CDN (v5.3.3)',
      docsPath: 'getting-started/introduction/',
      summary: 'Minimal HTML5 starter from the official Bootstrap v5.3 docs: viewport meta tag, CSS in `<head>`, and `bootstrap.bundle.min.js` (includes Popper, zero jQuery) before `</body>`.',
      classes: ['viewport', 'bootstrap.min.css', 'bootstrap.bundle.min.js'],
      note: 'Bootstrap 5 removed jQuery completely. Always place the CSS `<link>` in `<head>` and `bootstrap.bundle.min.js` right before `</body>`.',
      codeOnly: true,
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap 5.3 Starter</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  </head>
  <body>
    <div class="container py-4">
      <h1 class="display-6 fw-bold">Hello, Bootstrap 5.3!</h1>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>
  </body>
</html>`,
    },
    {
      id: 'breakpoints',
      cat: 'Grid & Layout',
      lesson: 'U12 · L1 & L2',
      title: '2. Six Breakpoints & Container Widths',
      docsPath: 'layout/containers/',
      summary: 'Official Bootstrap 5.3 responsive container tiers (`sm` to `xxl`) vs `.container-fluid` (always 100% width).',
      classes: ['.container', '.container-fluid', '.container-md', 'xs..xxl'],
      note: 'xs <576px | sm >=576px (540px) | md >=768px (720px) | lg >=992px (960px) | xl >=1200px (1140px) | xxl >=1400px (1320px).',
      previewHeight: 175,
      code: `<div class="container bg-primary-subtle border border-primary rounded p-2 mb-2 text-center fw-semibold">
  .container (Centered fixed max-width per breakpoint)
</div>
<div class="container-fluid bg-success-subtle border border-success rounded p-2 text-center fw-semibold">
  .container-fluid (Always 100% full width)
</div>`,
    },
    {
      id: 'grid',
      cat: 'Grid & Layout',
      lesson: 'U12 · L2',
      title: '3. 12-Column Flexbox Grid, Gutters & Nesting',
      docsPath: 'layout/grid/',
      summary: 'Wrap `.col-*` tracks inside `.row` inside `.container`. Use `.g-3` for gutters and nest a fresh 12-col `.row` inside any column.',
      classes: ['.row', '.col', '.col-md-4', '.g-3'],
      note: 'Never put `.col-*` directly inside `.container` without `.row` — `.row` provides negative margins matching container padding.',
      previewHeight: 205,
      code: `<div class="container">
  <div class="row g-2 mb-2 text-center">
    <div class="col-md-4"><div class="p-2 bg-primary text-white rounded">.col-md-4</div></div>
    <div class="col-md-4"><div class="p-2 bg-primary text-white rounded">.col-md-4</div></div>
    <div class="col-md-4"><div class="p-2 bg-primary text-white rounded">.col-md-4</div></div>
  </div>
  <div class="row g-2 text-center">
    <div class="col"><div class="p-2 bg-dark text-white rounded">.col (auto)</div></div>
    <div class="col-6"><div class="p-2 bg-secondary text-white rounded">.col-6</div></div>
    <div class="col"><div class="p-2 bg-dark text-white rounded">.col (auto)</div></div>
  </div>
</div>`,
    },
    {
      id: 'offset-order',
      cat: 'Grid & Layout',
      lesson: 'U12 · L2',
      title: '4. Offsets (.offset-*) & Column Ordering (.order-*)',
      docsPath: 'layout/columns/',
      summary: 'Push columns right with `.offset-*` or rearrange visual order per screen size using `.order-1`..`.order-5` without changing HTML.',
      classes: ['.offset-3', '.offset-md-2', '.order-1', '.order-2'],
      note: 'Visual ordering (`.order-*`) changes visual layout only; screen readers and keyboard Tab still follow HTML DOM order.',
      previewHeight: 165,
      code: `<div class="container text-center">
  <div class="row g-2 mb-2">
    <div class="col-6 offset-3 bg-info-subtle border border-info rounded p-2 fw-semibold">.col-6 .offset-3</div>
  </div>
  <div class="row g-2">
    <div class="col order-2 bg-light border rounded p-2">1st in HTML (.order-2)</div>
    <div class="col order-1 bg-warning-subtle border border-warning rounded p-2 fw-semibold">2nd in HTML (.order-1)</div>
  </div>
</div>`,
    },
    {
      id: 'typography',
      cat: 'Utilities & Colors',
      lesson: 'U12 · L1',
      title: '5. Display Headings, Lead & Text Utilities',
      docsPath: 'content/typography/',
      summary: 'Editorial scale classes from Bootstrap v5.3 Typography docs for hero headings, lead paragraphs, weight, and alignment.',
      classes: ['.display-6', '.lead', '.fw-bold', '.text-body-secondary'],
      note: 'Use semantic heading levels (`<h1>`..`<h3>`) for outline hierarchy, and `.display-*` or `.fs-*` when you want larger visual size.',
      previewHeight: 160,
      code: `<h1 class="display-6 fw-bold mb-1">Display Heading (.display-6)</h1>
<p class="lead text-body-secondary mb-1">Stand-out intro paragraph using <code>.lead</code>.</p>
<p class="small text-uppercase fw-semibold text-primary mb-0">Uppercase Semibold Label</p>`,
    },
    {
      id: 'utilities',
      cat: 'Utilities & Colors',
      lesson: 'U12 · L1 & L5',
      title: '6. Theme Colors, text-bg-* & Spacing (m-*, p-*)',
      docsPath: 'utilities/spacing/',
      summary: 'Official spacing scale (`0`–`5`, `auto`) on sides (`t, b, s, e, x, y`) plus Bootstrap 5.3 `.text-bg-*` accessible contrast helpers.',
      classes: ['.p-3', '.mb-2', '.gap-2', '.text-bg-primary', '.rounded-3'],
      note: 'Spacing values: `0 = 0`, `1 = 0.25rem`, `2 = 0.5rem`, `3 = 1rem`, `4 = 1.5rem`, `5 = 3rem`. Use `.text-bg-*` so text contrasts automatically.',
      previewHeight: 145,
      code: `<div class="d-flex flex-wrap gap-2">
  <span class="p-2 px-3 rounded-3 text-bg-primary">.text-bg-primary</span>
  <span class="p-2 px-3 rounded-3 text-bg-success">.text-bg-success</span>
  <span class="p-2 px-3 rounded-3 text-bg-warning">.text-bg-warning</span>
  <span class="p-2 px-3 rounded-3 text-bg-dark">.text-bg-dark</span>
</div>`,
    },
    {
      id: 'tables',
      cat: 'Forms & Tables',
      lesson: 'U12 · L3',
      title: '7. Tables & Contextual Row Variants',
      docsPath: 'content/tables/',
      summary: 'Opt-in responsive tables with zebra striping, hover highlights, borders, and contextual coloring.',
      classes: ['.table', '.table-striped', '.table-hover', '.table-responsive', '.table-success'],
      note: 'Always wrap wide tables inside `<div class="table-responsive">` so mobile users scroll inside the table instead of breaking the page.',
      previewHeight: 185,
      code: `<div class="table-responsive">
  <table class="table table-striped table-hover table-bordered align-middle mb-0">
    <thead class="table-dark">
      <tr><th>Unit</th><th>Topic</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td>Unit 9</td><td>HTML5 &amp; Box Model</td><td>Core</td></tr>
      <tr class="table-success"><td>Unit 12</td><td>Bootstrap 5 Grid</td><td>Active</td></tr>
    </tbody>
  </table>
</div>`,
    },
    {
      id: 'list-group',
      cat: 'Forms & Tables',
      lesson: 'U12 · L3',
      title: '8. List Groups & Active States',
      docsPath: 'components/list-group/',
      summary: 'Flexible vertical lists for sidebar category links, notification badges, and clickable items.',
      classes: ['.list-group', '.list-group-item', '.list-group-item-action', '.active'],
      note: 'Pair `.list-group-item-action` with `<a>` or `<button>` for clean hover/focus styling.',
      previewHeight: 175,
      code: `<div class="list-group">
  <a href="#" onclick="return false" class="list-group-item list-group-item-action active d-flex justify-content-between align-items-center">
    Unit 12 · Bootstrap 5 <span class="badge text-bg-light">28 topics</span>
  </a>
  <a href="#" onclick="return false" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
    Unit 10 · Flexbox &amp; Grid <span class="badge text-bg-secondary">24 topics</span>
  </a>
</div>`,
    },
    {
      id: 'forms',
      cat: 'Forms & Tables',
      lesson: 'U12 · L3',
      title: '9. Forms: Controls, Select, Switches & Input Groups',
      docsPath: 'forms/overview/',
      summary: 'Accessible Bootstrap v5.3 form controls using `.form-label`, `.form-control`, `.form-select`, `.input-group`, and `.form-switch`.',
      classes: ['.form-label', '.form-control', '.form-select', '.input-group', '.form-switch'],
      note: 'Every input needs a matching `<label class="form-label" for="id">` or `aria-label` for accessibility.',
      previewHeight: 225,
      code: `<form onsubmit="return false">
  <div class="mb-2">
    <label for="stEmail" class="form-label fw-semibold">Student Email</label>
    <div class="input-group">
      <span class="input-group-text">@</span>
      <input id="stEmail" type="email" class="form-control" placeholder="name@we.edu.eg">
    </div>
  </div>
  <div class="row g-2 align-items-center">
    <div class="col-sm-7">
      <select class="form-select" aria-label="Track">
        <option selected>Web &amp; Programming Track</option>
        <option>Network &amp; Security</option>
      </select>
    </div>
    <div class="col-sm-5">
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" id="darkSw" checked>
        <label class="form-check-label" for="darkSw">Notifications</label>
      </div>
    </div>
  </div>
</form>`,
    },
    {
      id: 'buttons',
      cat: 'Components',
      lesson: 'U12 · L3',
      title: '10. Buttons, Outline Variants, Sizes & Groups',
      docsPath: 'components/buttons/',
      summary: 'Solid semantic buttons, transparent `.btn-outline-*` variants, `.btn-sm`/`.btn-lg`, and `.btn-group` clusters.',
      classes: ['.btn', '.btn-primary', '.btn-outline-success', '.btn-sm', '.btn-group'],
      note: 'Use `<button type="button">` for JS actions and `<a class="btn ...">` only when navigating to a URL.',
      previewHeight: 155,
      code: `<div class="d-flex flex-wrap gap-2 mb-2">
  <button type="button" class="btn btn-primary">Primary</button>
  <button type="button" class="btn btn-outline-success">Outline Success</button>
  <button type="button" class="btn btn-dark btn-sm">Small Dark</button>
</div>
<div class="btn-group" role="group" aria-label="View group">
  <button type="button" class="btn btn-outline-primary active">Left</button>
  <button type="button" class="btn btn-outline-primary">Middle</button>
  <button type="button" class="btn btn-outline-primary">Right</button>
</div>`,
    },
    {
      id: 'cards',
      cat: 'Components',
      lesson: 'U12 · L3',
      title: '11. Cards & Responsive Images (.img-fluid)',
      docsPath: 'components/card/',
      summary: 'Flexible card containers with optional `.card-header`, `.card-body`, `.card-footer`, and responsive `.img-fluid` (`max-width: 100%; height: auto;`).',
      classes: ['.card', '.card-header', '.card-body', '.card-title', '.img-fluid'],
      note: 'Use `.img-fluid` on photos inside grids or cards so large images never overflow mobile viewports.',
      previewHeight: 200,
      code: `<div class="card shadow-sm" style="max-width: 24rem;">
  <div class="card-header fw-semibold">Featured Lesson</div>
  <div class="card-body">
    <h5 class="card-title">Bootstrap 5 Cards</h5>
    <p class="card-text text-body-secondary">Clean card layout with padded body and action button.</p>
    <a href="#" onclick="return false" class="btn btn-primary btn-sm">Read More</a>
  </div>
</div>`,
    },
    {
      id: 'alerts-badges',
      cat: 'Components',
      lesson: 'U12 · L3',
      title: '12. Dismissible Alerts & Badges',
      docsPath: 'components/alerts/',
      summary: 'Contextual feedback alerts with optional `.btn-close` dismiss button (`data-bs-dismiss="alert"`) and `.badge.text-bg-*` status counters.',
      classes: ['.alert', '.alert-info', '.alert-dismissible', '.btn-close', '.badge'],
      note: 'Notice in BS5 close buttons use `.btn-close` (no `&times;` text inside) and `data-bs-dismiss="alert"`.',
      previewHeight: 165,
      code: `<div class="alert alert-info alert-dismissible fade show" role="alert">
  <strong>Tip!</strong> Click the close button on the right to dismiss this alert.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
<div class="d-flex gap-2">
  <span class="badge text-bg-primary">HTML5</span>
  <span class="badge rounded-pill text-bg-success">BS 5.3</span>
</div>`,
    },
    {
      id: 'navbar',
      cat: 'Components',
      lesson: 'U12 · L3 & L5',
      title: '13. Responsive Collapsible Navbar',
      docsPath: 'components/navbar/',
      summary: 'Official Bootstrap v5.3 responsive header that expands on large screens (`navbar-expand-lg`) and toggles a hamburger menu on phones.',
      classes: ['.navbar', '.navbar-expand-lg', '.navbar-brand', '.navbar-toggler', '.navbar-collapse'],
      note: 'Ensure `.navbar-toggler` `data-bs-target="#mainNav"` matches the exact `#id` of `.collapse.navbar-collapse`.',
      previewHeight: 180,
      code: `<nav class="navbar navbar-expand-sm bg-body-tertiary rounded border px-3">
  <a class="navbar-brand fw-bold" href="#" onclick="return false">WebDev G2</a>
  <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#demoNav" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="demoNav">
    <ul class="navbar-nav ms-auto">
      <li class="nav-item"><a class="nav-link active" href="#" onclick="return false">Home</a></li>
      <li class="nav-item"><a class="nav-link" href="#" onclick="return false">Lessons</a></li>
    </ul>
  </div>
</nav>`,
    },
    {
      id: 'modal',
      cat: 'JS Plugins & Data API',
      lesson: 'U12 · L4',
      title: '14. Modal Dialog (Data API)',
      docsPath: 'components/modal/',
      summary: 'Interactive dialog triggered cleanly via `data-bs-toggle="modal"` and `data-bs-target="#myModal"` with zero custom JS.',
      classes: ['data-bs-toggle="modal"', 'data-bs-target', '.modal.fade', '.modal-dialog', 'data-bs-dismiss="modal"'],
      note: 'Click "Launch Live Modal" in the preview below to test real Bootstrap 5.3.3 modal opening & closing.',
      previewHeight: 240,
      code: `<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#docsModal">
  Launch Live Modal
</button>

<div class="modal fade" id="docsModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog modal-sm">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Bootstrap Modal</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">Triggered by Bootstrap 5.3 Data API!</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>`,
    },
    {
      id: 'accordion-dropdown',
      cat: 'JS Plugins & Data API',
      lesson: 'U12 · L4',
      title: '15. Accordion & Dropdown Plugins',
      docsPath: 'components/accordion/',
      summary: 'Collapsible Q&A accordion panels (`data-bs-parent`) and Popper-powered `.dropdown` menus using `data-bs-toggle`.',
      classes: ['.accordion', '.accordion-button', 'data-bs-toggle="collapse"', '.dropdown-toggle', 'data-bs-toggle="dropdown"'],
      note: 'Add `data-bs-parent="#accId"` on `.accordion-collapse` so opening one item closes siblings automatically.',
      previewHeight: 250,
      code: `<div class="dropdown mb-2">
  <button class="btn btn-outline-dark btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown">
    Quick Jump
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#" onclick="return false">Unit 12 Grid</a></li>
    <li><a class="dropdown-item" href="#" onclick="return false">Data API</a></li>
  </ul>
</div>
<div class="accordion" id="docsAcc">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button py-2" type="button" data-bs-toggle="collapse" data-bs-target="#acc1">
        Question 1: Does BS5 need jQuery?
      </button>
    </h2>
    <div id="acc1" class="accordion-collapse collapse show" data-bs-parent="#docsAcc">
      <div class="accordion-body py-2 small">No — BS5 uses vanilla JS (<code>bootstrap.bundle.min.js</code>).</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed py-2" type="button" data-bs-toggle="collapse" data-bs-target="#acc2">
        Question 2: How are modals wired?
      </button>
    </h2>
    <div id="acc2" class="accordion-collapse collapse" data-bs-parent="#docsAcc">
      <div class="accordion-body py-2 small">Via <code>data-bs-toggle="modal"</code> and <code>data-bs-target="#id"</code>.</div>
    </div>
  </div>
</div>`,
    },
    {
      id: 'carousel',
      cat: 'JS Plugins & Data API',
      lesson: 'U12 · L4 & L5',
      title: '16. Carousel Slideshow Controls',
      docsPath: 'components/carousel/',
      summary: 'Accessible slide cycling with `.carousel.slide`, `.carousel-indicators`, `.carousel-item.active`, and `data-bs-slide="prev/next"`.',
      classes: ['.carousel.slide', '.carousel-item.active', 'data-bs-ride="carousel"', 'data-bs-slide="prev/next"'],
      note: 'CRITICAL: Exactly one `.carousel-item` MUST include `.active` initially, otherwise the carousel appears completely empty!',
      previewHeight: 195,
      code: `<div id="docsCar" class="carousel slide rounded overflow-hidden" data-bs-ride="carousel">
  <div class="carousel-inner text-white text-center">
    <div class="carousel-item active bg-primary p-4"><strong>Slide 1:</strong> Mobile-First Grid</div>
    <div class="carousel-item bg-success p-4"><strong>Slide 2:</strong> Cards &amp; Forms</div>
    <div class="carousel-item bg-dark p-4"><strong>Slide 3:</strong> Data API Plugins</div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#docsCar" data-bs-slide="prev" aria-label="Previous">
    <span class="carousel-control-prev-icon"></span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#docsCar" data-bs-slide="next" aria-label="Next">
    <span class="carousel-control-next-icon"></span>
  </button>
</div>`,
    },
  ];

  const BS_CODE_AR = {
    starter: 'يبدأ القالب بـ `<!doctype html>` ووسم `viewport` للتجاوب، ثم يربط ملف `bootstrap.min.css` في `<head>` وملف `bootstrap.bundle.min.js` (يحتوي على Popper بدون jQuery) قبل نهاية `<body>`.',
    breakpoints: '`.container` يوسّط المحتوى بعرض ثابت يتغير عند كل نقطة كسر، بينما `.container-fluid` يمتد بعرض الشاشة `100%` دائماً.',
    grid: 'الصف الأول يقسّم الـ 12 عموداً إلى 3 أعمدة متساوية `.col-md-4` مع فراغ `.g-2`، والصف الثاني يثبّت عموداً بالمنتصف `.col-6` ويترك `.col` يتقاسمان المساحة المتبقية تلقائياً.',
    'offset-order': '`.offset-3` يزيح العمود 3 أعمدة لليمين لتوسيطه، و`.order-1` ينقل العنصر الثاني في HTML ليظهر أولاً بصرياً.',
    typography: '`.display-6` يعطي عنواناً بارزاً كبيراً، و`.lead` يبرز الفقرة التمهيدية، و`.text-uppercase` و`.fw-semibold` يضبطان حالة الأحرف والسمك.',
    utilities: 'حاوية `d-flex flex-wrap gap-2` ترتب العناصر بمرونة، وكل شارة تستخدم `.p-2` للمسافة الداخلية و`.rounded-3` للحواف و`.text-bg-*` لضمان تباين النص مع الخلفية.',
    tables: '`.table-responsive` يمنع خروج الجدول عن شاشة الموبايل، و`.table-striped` و`.table-hover` و`.table-bordered` يضيفون خطوطاً وتظليلاً عند التمرير، و`.table-success` يبرز الصف الأخضر.',
    'list-group': 'حاوية `.list-group` تجمع روابط `.list-group-item-action` بتأثير Hover و`.active` لتمييز العنصر النشط مع `.d-flex justify-content-between` لدفع الشارة للطرف.',
    forms: '`.input-group` يدمج رمز `@` مع حقل `.form-control`، و`.form-select` ينسق القائمة المنسدلة، و`.form-check.form-switch` يحوّل مربع الاختيار لمفتاح تبديل أنيق.',
    buttons: 'يعرض أزراراً ممتلئة (`.btn-primary`) ومفرغة (`.btn-outline-success`) وصغيرة (`.btn-sm`)، ثم `.btn-group` لدمج عدة أزرار متلاصقة معاً.',
    cards: '`.card` مع `.shadow-sm` تبني البطاقة، و`.card-header` للرأس، و`.card-body` للمحتوى الداخلي مع `.card-title` و`.card-text` وزر `.btn-sm`.',
    'alerts-badges': '`.alert-dismissible` مع زر `.btn-close` وسمة `data-bs-dismiss="alert"` يتيح إغلاق الرسالة بنقرة، وتحتها شارات `.badge` بخلفيات `.text-bg-*`.',
    navbar: '`.navbar-expand-sm` يبقي الروابط ظاهرة على الشاشات الأكبر ويحولها لقائمة قابلة للفتح عبر `.navbar-toggler` المرتبط بـ `#demoNav` عبر `data-bs-toggle="collapse"`.',
    modal: 'الزر يفتح النافذة عبر `data-bs-toggle="modal"` و`data-bs-target="#docsModal"`، والنافذة تتبع الهيكل القياسي `.modal > .modal-dialog > .modal-content` وتُغلق بـ `data-bs-dismiss="modal"`.',
    'accordion-dropdown': 'القائمة المنسدلة تعمل بـ `data-bs-toggle="dropdown"`، والأكورديون يربط كل زر `.accordion-button` بالإجابة عبر `data-bs-target` و`data-bs-parent="#docsAcc"` لإغلاق باقي العناصر تلقائياً.',
    carousel: '`.carousel.slide` مع `data-bs-ride="carousel"` يشغل العرض، وأول شريحة تحمل `.active` لتظهر فوراً، وأزرار السابق والتالي ترتبط عبر `data-bs-target="#docsCar"` و`data-bs-slide`.',
  };

  function buildBsCodeArToggle(text) {
    if (!text) return null;
    let open = false;
    const wrap = el('div', 'ar-wrap');
    const btn = el('button', 'ar-tgl', 'شرح الكود بالعربي');
    btn.type = 'button';
    btn.setAttribute('aria-pressed', 'false');
    const box = el('div', 'ar-box');
    box.dir = 'rtl';
    box.lang = 'ar';
    box.hidden = true;
    box.append(el('p', 'ar-text', renderRich(text)));
    btn.onclick = () => {
      open = !open;
      box.hidden = !open;
      btn.classList.toggle('on', open);
      btn.setAttribute('aria-pressed', String(open));
      btn.textContent = open ? 'إخفاء الشرح العربي' : 'شرح الكود بالعربي';
    };
    wrap.append(btn, box);
    return wrap;
  }

  function buildBsPreviewDoc(htmlSnippet) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${BS_CSS}">
<style>body{padding:12px;margin:0;background:#ffffff;font-family:system-ui,-apple-system,sans-serif;}</style>
</head>
<body>
${htmlSnippet}
<script src="${BS_JS}"><\/script>
</body>
</html>`;
  }

  function renderBootstrapDocsPage() {
    const wrap = el('div', 'wrap');

    const studioBtn = el('a', 'btn small', 'Open Bootstrap 5 Studio in Compiler ↗');
    studioBtn.href = 'playground.html?preset=3';

    const offDocsBtn = el('a', 'btn ghost small', 'getbootstrap.com/docs/5.3 ↗');
    offDocsBtn.href = BS_DOCS_BASE;
    offDocsBtn.target = '_blank';
    offDocsBtn.rel = 'noopener noreferrer';

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'OFFICIAL BOOTSTRAP v5.3.3 REFERENCE · UNIT 12'),
      el('h1', '', 'Bootstrap 5 Official Docs Cheat Sheet'),
      el('p', 'lede', 'Every official Bootstrap v5.3.3 class, component, and Data API pattern needed for Unit 12 — rendered offline using the bundled Bootstrap 5.3.3 CSS & JS so examples work interactively even without internet.'),
      el('div', 'hero-actions', [studioBtn, offDocsBtn]),
    ]);

    const searchInp = document.createElement('input');
    searchInp.type = 'search';
    searchInp.className = 'search';
    searchInp.placeholder = 'Search classes or components (e.g. col-md, modal, accordion, form-control)...';
    searchInp.setAttribute('aria-label', 'Search Bootstrap 5 docs');

    const cats = ['All', 'Grid & Layout', 'Forms & Tables', 'Components', 'JS Plugins & Data API', 'Utilities & Colors'];
    let curCat = 'All';
    let q = '';
    const seg = el('div', 'seg seg-compact');
    seg.style.marginTop = '12px';

    const listHost = el('div', 'bs-docs-list');

    function drawList() {
      const term = q.trim().toLowerCase();
      const filtered = BS_SECTIONS.filter(s => {
        if (curCat !== 'All' && s.cat !== curCat) return false;
        if (!term) return true;
        return (
          s.title.toLowerCase().includes(term) ||
          s.summary.toLowerCase().includes(term) ||
          s.classes.join(' ').toLowerCase().includes(term) ||
          s.code.toLowerCase().includes(term)
        );
      });

      if (!filtered.length) {
        listHost.replaceChildren(el('div', 'card sub', `No Bootstrap 5 reference entries match "${q}".`));
        return;
      }

      const cards = filtered.map(s => {
        const extLink = el('a', 'btn ghost small', 'Official Docs ↗');
        extLink.href = BS_DOCS_BASE + s.docsPath;
        extLink.target = '_blank';
        extLink.rel = 'noopener noreferrer';

        const copyBtn = el('button', 'btn ghost small', 'Copy Snippet');
        copyBtn.type = 'button';
        copyBtn.onclick = () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(s.code).catch(() => {});
          }
          copyBtn.textContent = 'Copied ✓';
          setTimeout(() => { copyBtn.textContent = 'Copy Snippet'; }, 1200);
        };

        const head = el('div', 'bs-doc-head', [
          el('div', '', [
            el('div', 'kicker', `${s.lesson} · ${s.cat}`),
            el('h2', '', s.title),
          ]),
          el('div', 'bs-doc-actions', [copyBtn, extLink]),
        ]);

        const chips = el('div', 'bs-doc-chips', s.classes.map(c => el('code', '', c)));
        const bodyParts = [head, el('p', 'sub', renderRich(s.summary)), chips];

        if (!s.codeOnly) {
          const ifr = document.createElement('iframe');
          ifr.className = 'bs-doc-iframe';
          ifr.title = `Live Bootstrap 5.3 preview: ${s.title}`;
          ifr.style.height = `${s.previewHeight || 180}px`;
          ifr.setAttribute('sandbox', 'allow-scripts allow-same-origin');
          ifr.srcdoc = buildBsPreviewDoc(s.code);
          bodyParts.push(el('div', 'bs-doc-prev-wrap', ifr));
        }

        const pre = el('pre', 'syntax-pre bs-doc-pre', s.code);
        bodyParts.push(el('div', 'code-card', [el('div', 'code-card-head', el('span', '', 'OFFICIAL BOOTSTRAP 5.3 HTML')), pre]));
        const arToggle = buildBsCodeArToggle(BS_CODE_AR[s.id]);
        if (arToggle) bodyParts.push(arToggle);

        if (s.note) {
          bodyParts.push(el('div', 'note watch-callout', [el('b', '', 'Docs Note'), renderRich(s.note)]));
        }

        const sec = el('section', 'block bs-doc-card', bodyParts);
        sec.dataset.bsId = s.id;
        return sec;
      });

      listHost.replaceChildren(...cards);
    }

    cats.forEach(c => {
      const count = c === 'All' ? BS_SECTIONS.length : BS_SECTIONS.filter(x => x.cat === c).length;
      const b = el('button', c === curCat ? 'on' : '', `${c} (${count})`);
      b.type = 'button';
      b.onclick = () => {
        curCat = c;
        seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawList();
      };
      seg.append(b);
    });

    searchInp.addEventListener('input', () => {
      q = searchInp.value;
      drawList();
    });

    drawList();
    wrap.append(
      hero,
      el('div', 'card', [searchInp, seg]),
      listHost,
      el('footer', '', 'WebDev G2 · Bundled with Official Bootstrap v5.3.3 (MIT License)')
    );
    return wrap;
  }

  window.BootstrapDocsModule = {
    renderBootstrapDocsPage,
    count: BS_SECTIONS.length,
  };
})();
