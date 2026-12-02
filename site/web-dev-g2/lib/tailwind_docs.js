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

  function makeCopyCodeBlock(code, label = 'Copy') {
    const wrap = el('div', 'tw-code-wrap');
    const pre = el('pre', 'vis-code-live', code);
    const btn = el('button', 'code-copy-btn', label);
    btn.type = 'button';
    btn.onclick = () => {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).catch(() => {});
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = label; }, 1200);
    };
    const bar = el('div', 'act-btn-row', [btn]);
    bar.style.marginTop = '6px';
    wrap.append(pre, bar);
    return wrap;
  }

  function buildArBox(text) {
    let open = false;
    const wrap = el('div', 'ar-wrap');
    const tgl = el('button', 'ar-tgl', 'شرح بالعربي');
    tgl.type = 'button';
    const box = el('div', 'ar-box');
    box.dir = 'rtl';
    box.lang = 'ar';
    box.hidden = true;
    box.append(el('p', 'ar-text', [renderRich(text)]));
    tgl.onclick = () => {
      open = !open;
      box.hidden = !open;
      tgl.classList.toggle('on', open);
      tgl.textContent = open ? 'إخفاء الشرح العربي' : 'شرح بالعربي';
    };
    wrap.append(tgl, box);
    return wrap;
  }

  const TW_DOCS = 'https://tailwindcss.com/docs/';
  const REF_VIDEO_ID = 'Pk3hhCJG2Dk';
  const REF_VIDEO_URL = 'https://youtu.be/Pk3hhCJG2Dk?si=6XpnT1BeX3l2jVKq';

  const INSTALL_METHODS = [
    {
      id: 'cdn',
      label: '1. Play CDN (Fastest Start)',
      badge: 'Zero Setup · Learning & Prototyping',
      docsUrl: `${TW_DOCS}installation/play-cdn`,
      summary: 'Try Tailwind CSS v4 directly in any HTML file without Node.js or a build tool. Just add the official Play CDN script in `<head>` and start writing utility classes immediately.',
      ar: 'أسرع طريقة تبدأ بيها تتعلم وتجرب Tailwind CSS فورًا بدون Node.js ولا تسطيب: بتضيف سطر سكريبت واحد جوه `<head>` وتبدأ تكتب كلاسات Tailwind مباشرة. (مناسبة للتعلم والتجربة، أما للمشاريع الحقيقية فبنستخدم Vite أو CLI).',
      steps: [
        {
          title: 'Add the official Tailwind v4 Play CDN script to index.html',
          code: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body class="bg-slate-100 p-8">
  <div class="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6">
    <h1 class="text-2xl font-bold text-sky-600">Hello Tailwind v4!</h1>
    <p class="mt-2 text-slate-600">Styled completely with utility classes.</p>
  </div>
</body>
</html>`,
        },
      ],
    },
    {
      id: 'vite',
      label: '2. Using Vite (Recommended)',
      badge: 'Production Ready · Modern Apps',
      docsUrl: `${TW_DOCS}installation/using-vite`,
      summary: 'The recommended way to use Tailwind CSS v4 in real web projects (Vanilla JS, React, Vue, Svelte, Laravel). Tailwind compiles only the utility classes you actually use.',
      ar: 'الطريقة الرسمية المُوصى بها للمشاريع الحقيقية مع Vite: بتسطب الحزمتين وتضيف الـ plugin في `vite.config.js` وتستدعي `@import "tailwindcss";` في ملف الـ CSS الرئيسي، وبيطلعلك ملف CSS خفيف جدًا فيه الكلاسات اللي استخدمتها فقط.',
      steps: [
        {
          title: 'Step 1 — Install tailwindcss and the Vite plugin',
          code: 'npm install tailwindcss @tailwindcss/vite',
        },
        {
          title: 'Step 2 — Configure the Vite plugin (vite.config.js)',
          code: `import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})`,
        },
        {
          title: 'Step 3 — Import Tailwind in your main CSS (src/style.css)',
          code: '@import "tailwindcss";',
        },
        {
          title: 'Step 4 — Run the dev server',
          code: 'npm run dev',
        },
      ],
    },
    {
      id: 'cli',
      label: '3. Tailwind CLI (Standalone)',
      badge: 'No Framework Needed · Static Sites',
      docsUrl: `${TW_DOCS}installation/tailwind-cli`,
      summary: 'Compile Tailwind CSS v4 from the terminal for plain HTML/CSS projects without needing a frontend framework or bundler.',
      ar: 'لو بتبني موقع HTML و CSS عادي بدون Framework وعايز نسخة إنتاج سريعة، استخدم Tailwind CLI: بياخد ملف `input.css` ويطلعلك `output.css` جاهز تربطه بصفحة الـ HTML.',
      steps: [
        {
          title: 'Step 1 — Install Tailwind CLI via npm',
          code: 'npm install tailwindcss @tailwindcss/cli',
        },
        {
          title: 'Step 2 — Create src/input.css and import Tailwind',
          code: '@import "tailwindcss";',
        },
        {
          title: 'Step 3 — Start the CLI watcher to build output.css',
          code: 'npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch',
        },
        {
          title: 'Step 4 — Link src/output.css in your HTML <head>',
          code: '<link href="./src/output.css" rel="stylesheet">',
        },
      ],
    },
  ];

  const ROADMAP_TOPICS = [
    {
      id: 'utility',
      cat: 'Core',
      title: '1. Utility-First Fundamentals',
      docsPath: 'styling-with-utility-classes',
      summary: 'Build any design directly in HTML by composing single-purpose utility classes (`p-6`, `bg-white`, `rounded-xl`, `shadow-lg`) instead of inventing custom CSS class names for every box.',
      ar: 'الفكرة الأساسية في Tailwind: بدل ما تكتب كلاس مخصص لكل عنصر في ملف CSS منفصل، بتجمع كلاسات صغيرة جاهزة كل واحد بيعمل وظيفة واحدة (`p-6` للـ padding، `rounded-xl` للحواف الدائرية، `shadow-lg` للظل).',
      classes: ['p-6', 'mx-auto', 'bg-white', 'rounded-xl', 'shadow-md', 'border'],
      code: `<div class="max-w-sm mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200">
  <h3 class="text-lg font-bold text-slate-900">Utility-First Card</h3>
  <p class="mt-1 text-sm text-slate-600">Zero custom CSS files required.</p>
</div>`,
    },
    {
      id: 'spacing-colors',
      cat: 'Core',
      title: '2. Spacing Scale, Colors & Typography',
      docsPath: 'padding',
      summary: 'Tailwind uses a consistent spacing scale (`1` unit = `0.25rem` = `4px`, so `p-4` = `16px`), a rich color palette (`sky-500`, `emerald-600`, `slate-900`), and clean font utilities (`text-xl`, `font-bold`).',
      ar: 'مقياس المسافات ثابت وسهل الحفظ: كل وحدة = `4px` (يعني `p-4` = `16px` و `gap-6` = `24px`)، مع لوحة ألوان احترافية بدرجات من 50 لـ 950 وخصائص جاهزة للخطوط.',
      classes: ['p-4', 'px-6', 'py-3', 'mt-2', 'text-2xl', 'font-bold', 'text-sky-600'],
      code: `<article class="p-6 space-y-3 bg-slate-50 rounded-xl">
  <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Lesson 1</span>
  <h2 class="text-2xl font-extrabold text-slate-900">Typography &amp; Colors</h2>
  <p class="text-slate-600 leading-relaxed">Consistent scale keeps every UI balanced.</p>
</article>`,
    },
    {
      id: 'layout',
      cat: 'Layout',
      title: '3. Flexbox & CSS Grid Utilities',
      docsPath: 'flex',
      summary: 'Everything you learned in Unit 10 (Flexbox & Grid) translates 1-to-1 into short classes: `flex`, `items-center`, `justify-between`, `grid`, `grid-cols-3`, and `gap-4`.',
      ar: 'كل اللي اتعلمته في Unit 10 عن Flexbox و CSS Grid موجود بكلاسات مختصرة جدًا: `flex`، `justify-between`، `items-center`، و `grid grid-cols-3 gap-4`.',
      classes: ['flex', 'items-center', 'justify-between', 'grid', 'grid-cols-3', 'gap-4'],
      code: `<nav class="flex items-center justify-between px-6 py-3 bg-slate-900 text-white rounded-xl">
  <span class="font-bold">WE Portal</span>
  <div class="flex gap-4 text-sm">
    <a href="#" class="hover:text-sky-400">HTML</a>
    <a href="#" class="hover:text-sky-400">Tailwind</a>
  </div>
</nav>`,
    },
    {
      id: 'states',
      cat: 'Interactive',
      title: '4. Hover, Focus & Active States',
      docsPath: 'hover-focus-and-other-states',
      summary: 'Prefix any utility with a state modifier like `hover:`, `focus:`, `active:`, or `disabled:` to style interactive UI without writing pseudo-class blocks.',
      ar: 'لإضافة تأثيرات التفاعل (زي `:hover` و `:focus`)، بس حط prefix قبل أي كلاس زي `hover:bg-sky-700` أو `focus:ring-2` أو `active:scale-95`.',
      classes: ['hover:bg-sky-700', 'focus:outline-none', 'focus:ring-2', 'active:scale-95', 'transition'],
      code: `<button class="px-5 py-2.5 bg-sky-600 text-white font-semibold rounded-lg
  hover:bg-sky-700 focus:ring-4 focus:ring-sky-300 active:scale-95 transition">
  Save Changes
</button>`,
    },
    {
      id: 'responsive',
      cat: 'Layout',
      title: '5. Mobile-First Responsive Design',
      docsPath: 'responsive-design',
      summary: 'Unprefixed utilities apply to all screens (mobile first). Add `sm:` (640px), `md:` (768px), `lg:` (1024px), `xl:` (1280px), or `2xl:` (1536px) to adapt layouts at larger breakpoints.',
      ar: 'التصميم في Tailwind بيبدأ بالموبايل (Mobile-First): الكلاس العادي بيشتغل على كل الشاشات، ولما تضيف `md:` أو `lg:` بيطبق من أول الشاشة المتوسطة أو الكبيرة وطالع.',
      classes: ['grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4', 'md:flex-row'],
      code: `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  <div class="p-4 bg-white rounded-lg shadow">Card 1</div>
  <div class="p-4 bg-white rounded-lg shadow">Card 2</div>
  <div class="p-4 bg-white rounded-lg shadow">Card 3</div>
  <div class="p-4 bg-white rounded-lg shadow">Card 4</div>
</div>`,
    },
    {
      id: 'dark-theme',
      cat: 'Modern v4',
      title: '6. Dark Mode & CSS-First @theme (v4)',
      docsPath: 'theme',
      summary: 'Style dark mode inline with `dark:` (`dark:bg-slate-900 dark:text-white`). In Tailwind v4, customize brand colors and fonts directly in CSS using `@theme` instead of a JS config file.',
      ar: 'الوضع الليلي بيتعمل ببساطة بـ `dark:` قبل أي كلاس. وفي Tailwind v4 تقدر تعرّف ألوان وخطوط مشروعك مباشرة في ملف الـ CSS باستخدام `@theme` بدل ملف `tailwind.config.js`.',
      classes: ['dark:bg-slate-900', 'dark:text-white', '@theme', '--color-brand'],
      code: `/* In your main CSS file (Tailwind v4) */
@import "tailwindcss";

@theme {
  --color-brand: #04AA6D;
  --font-display: "Plus Jakarta Sans", sans-serif;
}

/* Now use bg-brand & text-brand anywhere in HTML! */`,
    },
  ];

  const PLAYGROUND_PRESETS = [
    {
      name: 'Profile Card',
      html: `<div class="max-w-sm mx-auto p-6 bg-white rounded-2xl shadow-lg border border-slate-200 flex items-center gap-4">
  <div class="w-12 h-12 rounded-full bg-sky-600 text-white font-bold grid place-items-center text-lg">W2</div>
  <div>
    <h3 class="text-lg font-bold text-slate-900">Grade 2 Developer</h3>
    <p class="text-sm text-slate-500">Building fast UIs with Tailwind CSS v4</p>
  </div>
</div>`,
    },
    {
      name: 'Interactive Button',
      html: `<div class="flex gap-3 justify-center items-center p-4">
  <button class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow transition">
    Primary CTA
  </button>
  <button class="px-5 py-2.5 border-2 border-sky-600 text-sky-600 hover:bg-sky-50 font-semibold rounded-xl transition">
    Outline Button
  </button>
</div>`,
    },
    {
      name: 'Responsive 3-Col Grid',
      html: `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
  <div class="p-4 bg-sky-100 text-sky-900 rounded-xl font-bold text-center">Column 1</div>
  <div class="p-4 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-center">Column 2</div>
  <div class="p-4 bg-violet-100 text-violet-900 rounded-xl font-bold text-center">Column 3</div>
</div>`,
    },
  ];

  function renderTailwindDocsPage() {
    const wrap = el('div', 'wrap');

    // 1. Hero
    const docsBtn = el('a', 'btn ghost', 'Official Tailwind Docs ↗');
    docsBtn.href = `${TW_DOCS}installation/using-vite`;
    docsBtn.target = '_blank';
    docsBtn.rel = 'noopener noreferrer';

    const jumpVideoBtn = el('button', 'btn', '▶ Jump to Reference Video');
    jumpVideoBtn.type = 'button';

    const hero = el('div', 'hero', [
      el('div', 'eyebrow', 'TAILWIND CSS v4 · OFFICIAL DOCUMENTATION GUIDE'),
      el('h1', '', 'Learn Tailwind CSS'),
      el('p', 'lede', 'Understand Utility-First CSS from the official Tailwind CSS v4 documentation, install it step-by-step (Play CDN, Vite, or CLI), master the core roadmap, practice live, and watch the full reference video at the end.'),
      el('div', 'hero-actions', [jumpVideoBtn, docsBtn]),
    ]);

    // 2. What is Tailwind CSS? (Intro + Comparison)
    const introCard = el('section', 'block', [
      el('div', 'kicker', 'STEP 1 · UNDERSTAND TAILWIND CSS'),
      el('h2', '', 'What is Tailwind CSS & Why Utility-First?'),
      el('p', 'sub', [renderRich('According to the official documentation, Tailwind CSS is a **utility-first CSS framework** packed with classes like `flex`, `pt-4`, `text-center`, and `rotate-90` that can be composed directly in your HTML to build any custom design rapidly.')]),
      buildArBox('تيلويند (Tailwind CSS) هو إطار عمل CSS يعتمد على مبدأ Utility-First: بدل ما تكتب ملفات CSS طويلة وتخترع أسماء كلاسات لكل عنصر، أو تعتمد على مكونات شكلها ثابت زي Bootstrap، تيلويند بيديك كلاسات صغيرة جاهزة لكل خاصية CSS تكتبها مباشرة في الـ HTML وتصمم بيها أي شكل بحرية كاملة وبسرعة رهيبة.'),
      el('div', 'grid g2', [
        el('div', 'card white', [
          el('div', 'kicker', 'PLAIN CSS / COMPONENT FRAMEWORKS'),
          el('h4', '', 'Traditional Approach'),
          el('p', 'sub small', 'You switch back and forth between HTML and CSS files, invent class names like `.hero-card-wrapper`, and often accumulate dead CSS over time.'),
          el('pre', 'vis-code-live small', `.card {\n  display: flex;\n  padding: 24px;\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0,0,0,.1);\n}`),
        ]),
        el('div', 'card white', [
          el('div', 'kicker', 'TAILWIND CSS (UTILITY-FIRST)'),
          el('h4', '', 'Tailwind Approach'),
          el('p', 'sub small', 'Compose small utilities right in HTML. Responsive breakpoints (`md:`) and states (`hover:`) live right on the element, and unused CSS is stripped automatically.'),
          el('pre', 'vis-code-live small', `<div class="flex p-6 bg-white\n  rounded-xl shadow-md\n  hover:shadow-lg transition">\n  ...\n</div>`),
        ]),
      ]),
    ]);

    // 3. Installation & Getting Started (Official v4 Tabs)
    let activeInstall = 'cdn';
    const installSeg = el('div', 'seg');
    const installBody = el('div', 'act-card');
    installBody.style.marginTop = '12px';

    function drawInstall() {
      const m = INSTALL_METHODS.find(x => x.id === activeInstall) || INSTALL_METHODS[0];
      installBody.replaceChildren();
      const docLink = el('a', 'btn ghost small', 'Official Install Guide ↗');
      docLink.href = m.docsUrl;
      docLink.target = '_blank';
      docLink.rel = 'noopener noreferrer';

      installBody.append(
        el('div', 'act-head', [
          el('div', '', [
            el('span', 'eyebrow', m.badge),
            el('h3', '', m.label),
            el('p', 'sub small', [renderRich(m.summary)]),
          ]),
          docLink,
        ]),
        buildArBox(m.ar)
      );

      m.steps.forEach(st => {
        const block = el('div', '');
        block.style.marginTop = '12px';
        block.append(el('div', 'picker-label', st.title), makeCopyCodeBlock(st.code));
        installBody.append(block);
      });
    }

    INSTALL_METHODS.forEach(m => {
      const b = el('button', m.id === activeInstall ? 'on' : '', m.label);
      b.type = 'button';
      b.onclick = () => {
        activeInstall = m.id;
        installSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawInstall();
      };
      installSeg.append(b);
    });
    drawInstall();

    const installSec = el('section', 'block', [
      el('div', 'kicker', 'STEP 2 · INSTALLATION & SETUP (OFFICIAL v4)'),
      el('h2', '', 'How to Install & Start with Tailwind CSS'),
      el('p', 'sub small', 'Choose Play CDN to start practicing in 10 seconds, or use Vite / Tailwind CLI for production projects.'),
      installSeg,
      installBody,
    ]);

    // 4. What You Will Learn (Roadmap Cards)
    let activeCat = 'All';
    const catSeg = el('div', 'seg');
    const roadmapGrid = el('div', 'grid g2');
    roadmapGrid.style.marginTop = '14px';

    function drawRoadmap() {
      const items = ROADMAP_TOPICS.filter(t => activeCat === 'All' || t.cat === activeCat);
      roadmapGrid.replaceChildren(...items.map(t => {
        const dLink = el('a', 'btn ghost small', 'Docs ↗');
        dLink.href = `${TW_DOCS}${t.docsPath}`;
        dLink.target = '_blank';
        dLink.rel = 'noopener noreferrer';

        const chips = el('div', 'deck-cards-grid', t.classes.map(c => el('span', 'gh-badge mono', c)));
        return el('div', 'card white', [
          el('div', 'ext-top', [el('h4', '', t.title), dLink]),
          el('p', 'sub small', [renderRich(t.summary)]),
          chips,
          makeCopyCodeBlock(t.code, 'Copy Example'),
          buildArBox(t.ar),
        ]);
      }));
    }

    ['All', 'Core', 'Layout', 'Interactive', 'Modern v4'].forEach(c => {
      const b = el('button', c === activeCat ? 'on' : '', c);
      b.type = 'button';
      b.onclick = () => {
        activeCat = c;
        catSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        drawRoadmap();
      };
      catSeg.append(b);
    });
    drawRoadmap();

    const roadmapSec = el('section', 'block', [
      el('div', 'kicker', 'STEP 3 · WHAT YOU WILL LEARN'),
      el('h2', '', 'Tailwind CSS Learning Roadmap'),
      el('p', 'sub small', 'Master these 6 official core areas in order to build responsive, modern UIs with confidence.'),
      catSeg,
      roadmapGrid,
    ]);

    // 5. Mini Interactive Tailwind Live Sandbox
    const playCard = el('div', 'act-card');
    const ta = document.createElement('textarea');
    ta.className = 'gg-input mono';
    ta.rows = 8;
    ta.spellcheck = false;
    ta.value = PLAYGROUND_PRESETS[0].html;
    ta.setAttribute('aria-label', 'Tailwind CSS Live HTML Playground');

    const ifr = document.createElement('iframe');
    ifr.title = 'Tailwind CSS Live Preview';
    ifr.sandbox = 'allow-scripts';
    ifr.style.width = '100%';
    ifr.style.minHeight = '210px';
    ifr.style.border = '1px solid var(--line)';
    ifr.style.borderRadius = '12px';
    ifr.style.background = '#f8fafc';

    function runTailwindPreview() {
      ifr.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"><\/script></head><body class="p-4 bg-slate-50 font-sans">${ta.value}</body></html>`;
    }

    const presetSeg = el('div', 'seg');
    PLAYGROUND_PRESETS.forEach((p, idx) => {
      const b = el('button', idx === 0 ? 'on' : '', p.name);
      b.type = 'button';
      b.onclick = () => {
        presetSeg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        b.classList.add('on');
        ta.value = p.html;
        runTailwindPreview();
      };
      presetSeg.append(b);
    });

    const runBtn = el('button', 'btn', 'Run Preview ❯');
    runBtn.type = 'button';
    runBtn.onclick = runTailwindPreview;

    playCard.append(
      el('div', 'act-head', [
        el('div', '', [
          el('span', 'eyebrow', 'STEP 4 · TRY IT LIVE'),
          el('h2', '', 'Tailwind CSS Live Sandbox'),
          el('p', 'sub small', 'Edit utility classes directly (requires internet for Play CDN) and click Run Preview ❯.'),
        ]),
      ]),
      presetSeg,
      el('div', 'act-split', [
        el('div', 'gg-editor', [
          el('div', 'picker-label', 'Edit HTML + Tailwind Classes'),
          ta,
          el('div', 'act-btn-row', [runBtn]),
        ]),
        el('div', 'vis-stage', [
          el('div', 'picker-label', 'Live Tailwind Output'),
          ifr,
        ]),
      ])
    );
    runTailwindPreview();

    // 6. Reference Video at the Very End
    const ytLink = el('a', 'btn ghost small', 'Watch on YouTube ↗');
    ytLink.href = REF_VIDEO_URL;
    ytLink.target = '_blank';
    ytLink.rel = 'noopener noreferrer';

    const videoFrameWrap = el('div', 'video-16x9');
    const vidIframe = document.createElement('iframe');
    vidIframe.loading = 'lazy';
    vidIframe.referrerPolicy = 'strict-origin-when-cross-origin';
    vidIframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    vidIframe.allowFullscreen = true;
    vidIframe.title = 'Tailwind CSS Complete Reference Video';
    vidIframe.src = `https://www.youtube-nocookie.com/embed/${REF_VIDEO_ID}?rel=0`;
    videoFrameWrap.append(vidIframe);

    const videoSec = el('section', 'block video-slot');
    videoSec.id = 'tailwind-ref-video';
    videoSec.append(
      el('div', 'vid-head', [
        el('div', '', [
          el('div', 'kicker', 'STEP 5 · REFERENCE VIDEO · الفيديو المرجع'),
          el('h2', '', 'Learn Tailwind CSS — Full Reference Video'),
          el('p', 'sub small', 'After reading the official setup and core concepts above, watch this complete video reference to practice Tailwind CSS step-by-step.'),
        ]),
      ]),
      el('div', 'vid-meta-bar', [
        el('div', 'vid-title sub small', 'Reference Course Video · Tailwind CSS'),
        ytLink,
      ]),
      videoFrameWrap
    );

    jumpVideoBtn.onclick = () => videoSec.scrollIntoView({ behavior: 'smooth', block: 'start' });

    wrap.append(
      hero,
      introCard,
      installSec,
      roadmapSec,
      el('section', 'block', [playCard]),
      videoSec,
      el('footer', '', 'Web & Programming Development · Grade 2 · Tailwind CSS v4 Official Guide')
    );
    return wrap;
  }

  window.TailwindDocsModule = {
    renderTailwindDocsPage,
  };
})();
