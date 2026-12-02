window.LESSON_ADVANCED = {
  // ==================== UNIT 9 ====================
  u9l1: {
    subtitle: 'Modern Web Architecture & Native HTML5 Features Beyond the Textbook',
    items: [
      {
        title: 'Native <dialog> & <details> (Zero-JS Modals & Accordions)',
        summary: 'Modern HTML5 ships built-in interactive elements like `<details>/<summary>` for accordions and `<dialog>` with `.showModal()` for accessible modals without writing custom JavaScript overlays.',
        code: `<details>\n  <summary>Click to expand FAQ</summary>\n  <p>Works natively with zero JavaScript!</p>\n</details>`,
        ar: 'عناصر HTML5 حديثة زي `<details>` و `<dialog>` بتعملك قوائم منسدلة ونوافذ Modal أصلية في المتصفح بدون أي كود JavaScript إضافي.',
      },
      {
        title: 'Open Graph & SEO Meta Tags',
        summary: 'When you share a link on WhatsApp, LinkedIn, or X, platforms read `<meta property="og:title">` and `<meta property="og:image">` to render rich preview cards.',
        code: `<meta property="og:title" content="WE Grade 2 Portfolio">\n<meta property="og:description" content="Built with HTML5 & CSS3">\n<meta property="og:image" content="https://example.com/preview.png">`,
        ar: 'وسوم Open Graph بتتحكم في الصورة والعنوان والوصف اللي بيظهروا لما تشير رابط موقعك على واتساب أو فيسبوك أو لينكدإن.',
      },
      {
        title: 'HTTP/3, DNS Prefetch & Core Web Vitals (LCP, CLS, INP)',
        summary: 'Production sites measure speed using Google Core Web Vitals: Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and Interaction to Next Paint (INP).',
        code: `<link rel="preconnect" href="https://fonts.googleapis.com">\n<img src="hero.webp" width="1200" height="600" alt="Hero">`,
        ar: 'المواقع الاحترافية بتقيس سرعتها بمؤشرات Core Web Vitals، وتحديد `width` و `height` للصور يمنع اهتزاز الصفحة أثناء التحميل (CLS).',
      },
    ],
  },
  u9l2: {
    subtitle: 'Production Forms, Responsive Media & Accessible Tables',
    items: [
      {
        title: 'HTML5 Constraint Validation & Regex pattern Attribute',
        summary: 'Validate complex formats like phone numbers or usernames right in HTML using `pattern`, `minlength`, and `autocomplete` before JavaScript even runs.',
        code: `<input type="text" name="username" required\n  pattern="[A-Za-z0-9_]{3,16}"\n  title="3-16 letters, numbers, or underscores">`,
        ar: 'خاصية `pattern` بتسمحلك تتحقق من صيغة المدخلات (زي اسم المستخدم أو رقم التليفون) باستخدام Regex مباشرة في HTML قبل ما السيرفر أو JS يتدخل.',
      },
      {
        title: 'Responsive Images (<picture>, srcset & loading="lazy")',
        summary: 'Serve smaller images to phones and modern `.avif`/`.webp` formats with `<picture>`, and defer off-screen images using `loading="lazy"` for faster page loads.',
        code: `<picture>\n  <source srcset="banner.avif" type="image/avif">\n  <img src="banner.jpg" alt="Banner" loading="lazy">\n</picture>`,
        ar: 'عنصر `<picture>` بيخلي المتصفح يحمّل صيغ صور حديثة وخفيفة زي AVIF/WebP، و `loading="lazy"` بتأجل تحميل الصور البعيدة لحد ما المستخدم ينزل عندها.',
      },
      {
        title: 'Accessible Data Tables (scope & Scroll Wrapper)',
        summary: 'Use `scope="col"` / `scope="row"` on `<th>` so screen readers announce cell headers, and wrap wide tables in `overflow-x: auto` so mobile layouts never break.',
        code: `<div style="overflow-x: auto">\n  <table>\n    <thead><tr><th scope="col">Name</th><th scope="col">Score</th></tr></thead>\n  </table>\n</div>`,
        ar: 'إضافة `scope="col"` بتساعد قارئات الشاشة تفهم عناوين الجدول، وتغليف الجدول بـ `overflow-x: auto` يمنع كسر تصميم الموبايل.',
      },
    ],
  },
  u9l3: {
    subtitle: 'Modern CSS Functions, Color Spaces & RTL-Ready Spacing',
    items: [
      {
        title: 'Fluid Typography & Sizing with clamp()',
        summary: 'Instead of writing 4 media queries for font sizes, `clamp(min, preferred, max)` scales text smoothly across every viewport width in one line.',
        code: `h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}`,
        ar: 'دالة `clamp()` بتخلي حجم الخط يكبر ويصغر بسلاسة تلقائيًا حسب عرض الشاشة بين حد أدنى وحد أقصى في سطر واحد بدون Media Queries.',
      },
      {
        title: 'CSS Logical Properties for Arabic (RTL) & English (LTR)',
        summary: 'Replace `margin-left` / `padding-right` with `margin-inline-start` / `padding-inline-end` so your layout flips automatically when `dir="rtl"` is set.',
        code: `.badge {\n  padding-inline: 16px;\n  margin-inline-start: 8px;\n}`,
        ar: 'الخصائص المنطقية زي `padding-inline` و `margin-inline-start` بتتقلب تلقائيًا بين العربي (RTL) والإنجليزي (LTR) بدون ما تكتب ملف CSS تاني.',
      },
      {
        title: 'Modern CSS Color Mixing with color-mix() & oklch()',
        summary: 'Generate lighter/darker brand shades directly in CSS without Sass or hex calculators using `color-mix(in oklch, ...)`.',
        code: `.btn:hover {\n  background: color-mix(in oklch, #04AA6D 85%, black);\n}`,
        ar: 'دالة `color-mix()` بتخلط الألوان وتطلعلك درجات أغمق أو أفتح للـ hover مباشرة داخل CSS بدون برامج خارجية.',
      },
    ],
  },
  u9l4: {
    subtitle: 'Stacking Contexts, Aspect Ratios & Scroll Mechanics',
    items: [
      {
        title: 'CSS Stacking Contexts & isolation: isolate',
        summary: 'Why does `z-index: 9999` sometimes fail? Because `opacity < 1`, `transform`, or `isolation: isolate` creates a new stacking context that traps child z-index values.',
        code: `.card {\n  position: relative;\n  isolation: isolate; /* Contains child z-index cleanly */\n}`,
        ar: 'أحيانًا `z-index: 9999` مبيشتغلش بسبب الـ Stacking Context؛ استخدام `isolation: isolate` بيحصر طبقات الـ z-index جوه العنصر بنظافة.',
      },
      {
        title: 'aspect-ratio & object-fit for Distortion-Free Media',
        summary: 'Lock any card thumbnail or video container to `16 / 9` or `1 / 1` using `aspect-ratio`, and crop images cleanly with `object-fit: cover`.',
        code: `.thumb {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n}`,
        ar: 'خاصية `aspect-ratio` بتثبت أبعاد الكارد أو الصورة (مثل 16/9) و `object-fit: cover` بتمنع تمطيط الصورة أو تشوهها.',
      },
      {
        title: 'Native CSS Carousels with Scroll Snap',
        summary: 'Create smooth horizontal swipeable card sliders with zero JavaScript using `scroll-snap-type` and `scroll-snap-align`.',
        code: `.carousel {\n  display: flex; overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n.slide { scroll-snap-align: start; flex: 0 0 100%; }`,
        ar: 'خصائص `scroll-snap` بتعملك سلايدر كروت سلس للموبايل والديسكتوب بالـ CSS فقط بدون أي مكتبة JavaScript.',
      },
    ],
  },
  u9l5: {
    subtitle: 'Next-Gen Responsive CSS & Cascade Control',
    items: [
      {
        title: 'CSS Container Queries (@container)',
        summary: 'Media queries check the whole screen width, but `@container` lets a reusable card adapt to its OWN parent container width (e.g., sidebar vs main grid)!',
        code: `.card-wrap { container-type: inline-size; }\n@container (min-width: 420px) {\n  .card { display: flex; gap: 16px; }\n}`,
        ar: 'الـ `@container` بتخلي الكارد يغير تصميمه حسب عرض الحاوية اللي هو جواها مش عرض الشاشة كلها — وده مستقبل تصميم الـ Components.',
      },
      {
        title: 'User Preference Queries (prefers-color-scheme & prefers-reduced-motion)',
        summary: 'Respect the user’s OS dark mode and accessibility motion settings automatically using media features.',
        code: `@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; transition: none !important; }\n}`,
        ar: 'تقدر تحترم إعدادات جهاز المستخدم تلقائيًا زي الوضع الداكن (`prefers-color-scheme`) أو تقليل الحركة (`prefers-reduced-motion`).',
      },
      {
        title: 'CSS Cascade Layers (@layer)',
        summary: 'Eliminate specificity wars in large projects by declaring explicit layer priority: `@layer reset, base, components, utilities;`.',
        code: `@layer reset, components, utilities;\n@layer utilities { .hidden { display: none; } }`,
        ar: 'ميزة `@layer` بترتب أولوية مجموعات الـ CSS بشكل صريح ومنظم عشان تتخلص من مشاكل `!important` في المشاريع الكبيرة.',
      },
    ],
  },

  // ==================== UNIT 10 ====================
  u10l1: {
    subtitle: 'Pro Flexbox Patterns Used in Production UIs',
    items: [
      {
        title: 'The min-width: 0 Overflow Fix in Flex Children',
        summary: 'By default, flex items have `min-width: auto`, which stops long text or `<pre>` blocks from shrinking and breaks layouts. Adding `min-width: 0` fixes it instantly.',
        code: `.flex-col {\n  flex: 1;\n  min-width: 0; /* Allows text-overflow: ellipsis to work */\n}`,
        ar: 'معلومة إنقاذ حقيقية: لو نص طويل أو كود كسر عرض عنصر جوه Flexbox، حط له `min-width: 0` وهيتظبط فورًا.',
      },
      {
        title: 'Split Navigation Bars with margin-inline-start: auto',
        summary: 'Push a single flex item (like a Login button) to the far opposite edge without wrapping extra `<div>` groups.',
        code: `.nav { display: flex; gap: 16px; align-items: center; }\n.nav .login-btn { margin-inline-start: auto; }`,
        ar: 'تقدر تزق زر واحد (زي تسجيل الدخول) لآخر الـ Navbar بـ `margin-inline-start: auto` بدون ما تضطر تعمل `<div>` إضافية.',
      },
      {
        title: 'Sticky Footer Pattern with min-height: 100dvh',
        summary: 'Use `100dvh` (dynamic viewport height, mobile-safe) + `display: flex; flex-direction: column;` and `main { flex: 1; }` to pin footers cleanly.',
        code: `body { min-height: 100dvh; display: flex; flex-direction: column; }\nmain { flex: 1; }`,
        ar: 'استخدام `100dvh` بدل `100vh` بيحل مشكلة شريط العنوان في الموبايل، ومع `main { flex: 1; }` الـ Footer بيفضل ثابت تحت دايمًا.',
      },
    ],
  },
  u10l2: {
    subtitle: 'Advanced CSS Grid Techniques for Real-World Layouts',
    items: [
      {
        title: 'CSS Subgrid (Aligning Nested Card Headers & Footers)',
        summary: 'With `grid-template-rows: subgrid`, child elements inside different cards align to the exact same row tracks across the whole grid!',
        code: `.card {\n  display: grid;\n  grid-row: span 3;\n  grid-template-rows: subgrid;\n}`,
        ar: 'ميزة `subgrid` بتخلي عناوين وأزرار الكروت المختلفة تتساوى على نفس الخط بالضبط حتى لو طول النص مختلف بين الكروت.',
      },
      {
        title: 'Overflow-Proof Auto-Fit with min()',
        summary: 'Using `minmax(280px, 1fr)` overflows on 260px narrow panes. Wrap it with `min()`: `minmax(min(280px, 100%), 1fr)` so it never overflows!',
        code: `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));\n  gap: 16px;\n}`,
        ar: 'استخدام `min(280px, 100%)` جوه `minmax()` بيمنع الـ Grid إنها تخرج بره الشاشة على الموبايلات الصغيرة جدًا.',
      },
      {
        title: 'Masonry-Like Auto-Packing with grid-auto-flow: dense',
        summary: 'When some cards span 2 columns, empty holes can appear. `grid-auto-flow: dense` automatically backfills smaller items into those gaps.',
        code: `.gallery {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-flow: dense;\n}`,
        ar: 'خاصية `grid-auto-flow: dense` بتملى الفراغات الفاضية في معارض الصور تلقائيًا بعناصر أصغر.',
      },
    ],
  },
  u10l3: {
    subtitle: 'Layering, Named Lines & Dynamic Grid Architectures',
    items: [
      {
        title: 'Overlapping Elements with CSS Grid (Zero position: absolute)',
        summary: 'Place an image and a text overlay in the exact same grid cell (`grid-area: 1 / 1`) to stack them cleanly while preserving document flow height.',
        code: `.hero { display: grid; }\n.hero > img, .hero > .overlay { grid-area: 1 / 1; }`,
        ar: 'تقدر تحط نص فوق صورة بوضع الاتنين في `grid-area: 1 / 1` بدون ما تحتاج `position: absolute` وبدون ما تفقد ارتفاع العنصر.',
      },
      {
        title: 'Named Grid Lines ([full-start] / [content-start])',
        summary: 'Build "full-bleed" blog layouts where images break out to 100% viewport width while text stays centered in a readable column.',
        code: `.article {\n  display: grid;\n  grid-template-columns: [full-start] 1fr [content-start] min(65ch, 100%) [content-end] 1fr [full-end];\n}`,
        ar: 'تسمية خطوط الـ Grid بتسمحلك تخلي نص المقال في النص بعرض مريح للقراءة وفي نفس الوقت صور معينة تمتد لعرض الشاشة بالكامل.',
      },
      {
        title: 'Combining Grid Template Areas with CSS Custom Properties',
        summary: 'Swap entire dashboard layouts between mobile, tablet, and desktop just by reassigning `grid-template-areas` inside `@media` or `@container`.',
        code: `.shell { display: grid; grid-template-areas: "head" "main" "side"; }\n@media (min-width: 900px) {\n  .shell { grid-template-areas: "head head" "side main"; }\n}`,
        ar: 'تقدر تغير هيكل لوحة تحكم كاملة بين الموبايل والكمبيوتر بتعديل سطر `grid-template-areas` فقط بدون لمس الـ HTML.',
      },
    ],
  },
  u10l4: {
    subtitle: 'Cutting-Edge Modern CSS Selectors & Animations',
    items: [
      {
        title: 'The CSS :has() Parent Selector',
        summary: 'Style a parent `.card` based on what it contains (e.g., if it has a checked checkbox or an invalid input) — previously impossible without JavaScript!',
        code: `.card:has(input:checked) {\n  border-color: #04AA6D;\n  background: #ecfdf5;\n}`,
        ar: 'الـ `:has()` بيسموه "محدد الأب": تقدر تغير ستايل الكارد كله لو جواه checkbox متعلم عليه أو input فيه خطأ بدون سطر JS واحد.',
      },
      {
        title: 'Native CSS Nesting & Zero-Specificity :where()',
        summary: 'Write nested rules directly in standard CSS (no Sass needed!), and use `:where()` to group selectors with `0` specificity.',
        code: `.card {\n  padding: 16px;\n  &:hover { transform: translateY(-2px); }\n}`,
        ar: 'الـ CSS الحديثة بقت تدعم الـ Nesting (كتابة قواعد جوه بعض) بشكل أصلي في المتصفحات بدون Sass.',
      },
      {
        title: 'Scroll-Driven Animations (animation-timeline: view())',
        summary: 'Animate elements smoothly as the user scrolls them into view using pure CSS — running on the GPU at 60fps with zero scroll event listeners.',
        code: `@keyframes reveal { from { opacity: 0; transform: translateY(20px); } }\n.reveal {\n  animation: reveal linear both;\n  animation-timeline: view();\n}`,
        ar: 'الأنيميشن المرتبط بالـ Scroll بقى يتعمل بـ CSS نقي عبر `animation-timeline: view()` وبأداء فائق 60fps.',
      },
    ],
  },
  u10l5: {
    subtitle: 'Professional Git Workflows, CI/CD & Performance Audits',
    items: [
      {
        title: 'Automated Deployments with GitHub Actions (CI/CD)',
        summary: 'Add a `.github/workflows/deploy.yml` file so every `git push` automatically runs tests, builds your site, and deploys it to GitHub Pages.',
        code: `on:\n  push:\n    branches: ["main"]\njobs:\n  deploy:\n    runs-on: ubuntu-latest`,
        ar: 'ميزة GitHub Actions بتخلي أي `git push` يشغل اختباراتك ويرفع موقعك تلقائيًا (CI/CD) زي شركات البرمجة الحقيقية.',
      },
      {
        title: 'Conventional Commits & .gitignore Best Practices',
        summary: 'Professional teams prefix commits (`feat:`, `fix:`, `docs:`, `refactor:`) and ignore `node_modules/` and `.env` secrets in `.gitignore`.',
        code: `git commit -m "feat(blog): add dark mode toggle"\ngit commit -m "fix(nav): resolve mobile menu overflow"`,
        ar: 'الالتزام بصيغة Conventional Commits (`feat:`, `fix:`) بيخلي تاريخ مشروعك على GitHub احترافي وسهل التتبع لأي فريق.',
      },
      {
        title: 'Chrome Lighthouse Audits (Performance, Accessibility, SEO)',
        summary: 'Open DevTools → Lighthouse to score any deployed website out of 100 across Performance, Accessibility, Best Practices, and SEO.',
        code: `/* Goal: 90+ across all 4 Lighthouse rings:\n   Performance · Accessibility · Best Practices · SEO */`,
        ar: 'أداة Lighthouse جوه Chrome DevTools بتقيّم موقعك من 100 في السرعة وإتاحة الوصول والـ SEO وتقولك إزاي تحسّنه.',
      },
    ],
  },

  // ==================== UNIT 11 ====================
  u11l1: {
    subtitle: 'Modern JavaScript Operators & Engine Mechanics',
    items: [
      {
        title: 'Nullish Coalescing (??) vs Logical OR (||)',
        summary: '`||` treats `0` and `""` as falsy, which causes bugs with scores or empty text. `??` ONLY falls back when the left side is `null` or `undefined`.',
        code: `const score = 0;\nconsole.log(score || 100); // 100 (bug!)\nconsole.log(score ?? 100); // 0 (correct!)`,
        ar: 'معامل `??` أذكى من `||` لأنه بيستخدم القيمة البديلة فقط لو القيمة `null` أو `undefined`، فمبيبوظش الرقم `0` أو النص الفاضي.',
      },
      {
        title: 'Optional Chaining (?.) to Prevent TypeError Crashes',
        summary: 'Safely read deeply nested properties without crashing when an intermediate object is `null` or `undefined`.',
        code: `const city = student?.address?.city ?? "Unknown";`,
        ar: 'الـ Optional Chaining (`?.`) بيحمي كودك من خطأ `Cannot read properties of undefined` لما تقرأ خصائص متداخلة.',
      },
      {
        title: 'Temporal Dead Zone (TDZ) & "use strict"',
        summary: '`let` and `const` are hoisted but uninitialized until their declaration line (the TDZ), preventing accidental use-before-declare bugs that `var` allowed.',
        code: `"use strict";\n// ReferenceError instead of silent undefined:\n// console.log(x); let x = 5;`,
        ar: 'تفعيل `"use strict"` وفهم الـ Temporal Dead Zone بيساعدك تكتشف أخطاء المتغيرات مبكرًا بدل ما تطلعلك `undefined` بصمت.',
      },
    ],
  },
  u11l2: {
    subtitle: 'Closures, Higher-Order Functions & Functional Patterns',
    items: [
      {
        title: 'JavaScript Closures (Private State Without Classes)',
        summary: 'A closure happens when an inner function remembers variables from its outer function even after the outer function has finished running.',
        code: `function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = createCounter();\nnext(); // 1, next(); // 2`,
        ar: 'الـ Closure من أهم مفاهيم JavaScript في الإنترفيوهات: دالة داخلية بتحتفظ بمتغيرات الدالة اللي براها وتعملك بيانات خاصة (Private State).',
      },
      {
        title: 'Higher-Order Functions & Rest Parameters (...args)',
        summary: 'Functions in JS are first-class values: you can pass functions as arguments, return them, and accept unlimited arguments with `...args`.',
        code: `const sumAll = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(sumAll(10, 20, 30, 40)); // 100`,
        ar: 'معامل Rest (`...nums`) بيسمح للدالة تستقبل أي عدد من المدخلات كمصفوفة، وتقدر تمرر دوال كـ Arguments لدوال تانية.',
      },
      {
        title: 'Recursion & Memoization (Caching Results)',
        summary: 'A function can call itself to solve tree or math problems, and caching previous inputs (memoization) turns slow exponential recursion into instant lookups.',
        code: `const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1));\nconsole.log(factorial(5)); // 120`,
        ar: 'الـ Recursion (استدعاء الدالة لنفسها) مع الـ Memoization (حفظ النتائج المحسوبة) أساس حل مسائل الخوارزميات وهياكل البيانات.',
      },
    ],
  },
  u11l3: {
    subtitle: 'Modern Data Structures & Browser Storage',
    items: [
      {
        title: 'Set & Map (Deduplication & Fast O(1) Lookups)',
        summary: 'Use `new Set(arr)` to remove duplicates in one line, and `new Map()` when you need fast key-value storage with any key type.',
        code: `const tags = ["css", "js", "css", "html"];\nconst unique = [...new Set(tags)]; // ["css", "js", "html"]`,
        ar: 'استخدام `Set` بيشيل التكرار من أي Array في سطر واحد، و `Map` أسرع وأنظف من الـ Object في تخزين البيانات المتغيرة بكثرة.',
      },
      {
        title: 'Deep Cloning Objects with structuredClone()',
        summary: 'Spread `{ ...obj }` only makes a shallow copy (nested objects stay linked!). Modern JS provides `structuredClone(obj)` for safe deep copies.',
        code: `const user = { name: "Ali", scores: [90, 95] };\nconst copy = structuredClone(user);\ncopy.scores.push(100); // user.scores stays [90, 95]`,
        ar: 'دالة `structuredClone()` بتعمل نسخة عميقة مستقلة تمامًا من أي Object متداخل بدون ما التعديل فيها يبوظ الأصل.',
      },
      {
        title: 'Persisting Data Offline with localStorage + JSON',
        summary: 'Save user preferences or todo lists across browser refreshes by serializing arrays/objects with `JSON.stringify()` and reading back with `JSON.parse()`.',
        code: `localStorage.setItem("tasks", JSON.stringify(["Study JS"]));\nconst tasks = JSON.parse(localStorage.getItem("tasks") || "[]");`,
        ar: 'الدمج بين `localStorage` و `JSON.stringify/parse` بيخلي تطبيقك يحفظ بيانات المستخدم حتى بعد ما يقفل المتصفح.',
      },
    ],
  },
  u11l4: {
    subtitle: 'High-Performance DOM & Event Architecture',
    items: [
      {
        title: 'Event Delegation (One Listener for Dynamic Lists)',
        summary: 'Instead of attaching 100 click listeners to 100 buttons, attach ONE listener to their parent container and inspect `e.target.closest("button")`.',
        code: `listEl.addEventListener("click", (e) => {\n  const btn = e.target.closest("button.delete");\n  if (btn) btn.closest("li").remove();\n});`,
        ar: 'نمط Event Delegation بيخليك تحط Event Listener واحد بس على الأب بدل 100 عنصر، وبيشتغل تلقائيًا حتى على العناصر اللي بتتضاف لاحقًا.',
      },
      {
        title: 'Debouncing Search Inputs for Smooth Performance',
        summary: 'Prevent firing an API call on every single keystroke by waiting 250ms after the user stops typing using `setTimeout` + `clearTimeout`.',
        code: `let timer;\ninput.addEventListener("input", (e) => {\n  clearTimeout(timer);\n  timer = setTimeout(() => search(e.target.value), 250);\n});`,
        ar: 'الـ Debouncing بيستنى المستخدم يخلص كتابة ربع ثانية قبل ما ينفذ البحث، وده بيوفر موارد الجهاز والسيرفر بشكل ضخم.',
      },
      {
        title: 'IntersectionObserver (Detecting Elements Entering Screen)',
        summary: 'Efficiently trigger lazy loading, infinite scroll, or active table-of-contents highlights without slow `window.onscroll` listeners.',
        code: `const obs = new IntersectionObserver(entries => {\n  entries.forEach(e => e.target.classList.toggle("visible", e.isIntersecting));\n});\nobs.observe(document.querySelector(".card"));`,
        ar: 'الـ `IntersectionObserver` بيراقب ظهور العناصر على الشاشة بأداء عالي جدًا عشان تعمل Lazy Loading أو أنيميشن عند الوصول للعنصر.',
      },
    ],
  },
  u11l5: {
    subtitle: 'Async JavaScript, APIs & Modern OOP Encapsulation',
    items: [
      {
        title: 'Async / Await & Fetching Real APIs (fetch)',
        summary: 'Real web apps load live JSON data from servers using `async/await`, `fetch()`, and `try/catch` error handling.',
        code: `async function loadUser(id) {\n  const res = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);\n  if (!res.ok) throw new Error("Network error");\n  return res.json();\n}`,
        ar: 'استخدام `async/await` مع `fetch()` هو الطريقة الأساسية لجلب البيانات الحقيقية من أي API وربط الواجهة بالـ Backend.',
      },
      {
        title: 'True Private Class Fields (#field) in ES2022+',
        summary: 'Prefix class properties with `#` so external code cannot read or tamper with sensitive internal state directly.',
        code: `class BankAccount {\n  #balance = 0;\n  deposit(amt) { if (amt > 0) this.#balance += amt; }\n  get balance() { return this.#balance; }\n}`,
        ar: 'إضافة `#` قبل اسم الخاصية جوه الـ `class` بتخليها Private حقيقي محدش يقدر يعدلها من بره الكلاس.',
      },
      {
        title: 'Dynamic import() for On-Demand Code Splitting',
        summary: 'Load heavy JavaScript modules only when the user actually clicks a feature, keeping initial page load super fast.',
        code: `chartBtn.addEventListener("click", async () => {\n  const { renderChart } = await import("./chart.js");\n  renderChart();\n});`,
        ar: 'الـ Dynamic `import()` بيحمّل ملفات الجافاسكريبت التقيلة بس لما المستخدم يضغط على الزر، وده بيسرّع فتح الموقع جدًا.',
      },
    ],
  },

  // ==================== UNIT 12 ====================
  u12l1: {
    subtitle: 'Customizing Bootstrap 5 Like a Pro Team',
    items: [
      {
        title: 'Built-In Dark Mode with data-bs-theme="dark"',
        summary: 'Bootstrap 5.3+ supports instant dark mode on the whole page or even a single card/navbar simply by adding `data-bs-theme="dark"`.',
        code: `<html lang="en" data-bs-theme="dark">\n<!-- Or scope dark mode to just one card: -->\n<div class="card" data-bs-theme="dark">...</div>`,
        ar: 'في Bootstrap 5.3 تقدر تفعل الوضع الداكن للموقع كله أو لكارد واحد فقط بإضافة `data-bs-theme="dark"` بدون كتابة CSS إضافي.',
      },
      {
        title: 'Overriding Bootstrap Theme via CSS Variables (--bs-*)',
        summary: 'Customize Bootstrap brand colors, border radii, and fonts at runtime without recompiling Sass using `--bs-*` custom properties.',
        code: `:root {\n  --bs-primary: #04AA6D;\n  --bs-border-radius: 0.75rem;\n}`,
        ar: 'تقدر تغير ألوان وحواف Bootstrap الأساسية بسهولة عن طريق تعديل متغيرات `--bs-*` في ملف الـ CSS الخاص بيك.',
      },
      {
        title: 'Custom Sass Builds & Tree-Shaking',
        summary: 'In production, teams import only the Bootstrap Sass partials they use (`grid`, `buttons`, `cards`) instead of the full bundle to cut CSS size by 60%+.',
        code: `@import "bootstrap/scss/functions";\n$primary: #04AA6D;\n@import "bootstrap/scss/variables";\n@import "bootstrap/scss/grid";`,
        ar: 'في المشاريع الكبيرة بنستورد بس الأجزاء اللي محتاجينها من Bootstrap بـ Sass عشان نقلل حجم ملف الـ CSS لأكتر من النص.',
      },
    ],
  },
  u12l2: {
    subtitle: 'Bootstrap CSS Grid Opt-In & Advanced Gutter Control',
    items: [
      {
        title: 'Bootstrap 5 Experimental CSS Grid Mode (.grid & .g-col-*)',
        summary: 'Beyond the default Flexbox `.row`, Bootstrap 5 includes an opt-in native CSS Grid system using `.grid` and `.g-col-md-4` with `--bs-gap`.',
        code: `<div class="grid text-center" style="--bs-gap: 1rem;">\n  <div class="g-col-12 g-col-md-6">Half</div>\n  <div class="g-col-12 g-col-md-6">Half</div>\n</div>`,
        ar: 'Bootstrap 5 فيه نظام CSS Grid اختياري (`.grid` و `.g-col-*`) بيديك قوة الـ CSS Grid الحقيقية بجانب النظام التقليدي.',
      },
      {
        title: 'Separate Horizontal & Vertical Gutters (gx-* & gy-*)',
        summary: 'Control column spacing (`gx-4`) independently from stacked row spacing (`gy-3`) so mobile stacked cards breathe cleanly.',
        code: `<div class="row gx-4 gy-3">\n  <div class="col-md-6">...</div>\n  <div class="col-md-6">...</div>\n</div>`,
        ar: 'استخدام `gx-*` و `gy-*` بيفصل المسافة الأفقية عن الرأسية، وبيخلي الكروت لما تنزل تحت بعض في الموبايل متلزقش في بعض.',
      },
      {
        title: 'Equal-Height Cards in Any Row with .h-100',
        summary: 'Add `.h-100` to `.card` inside Bootstrap columns and `.mt-auto` on the card button to keep every card height and CTA button perfectly aligned.',
        code: `<div class="col-md-4">\n  <div class="card h-100 d-flex flex-column">\n    <div class="card-body d-flex flex-column">\n      <a class="btn btn-primary mt-auto">Open</a>\n    </div>\n  </div>\n</div>`,
        ar: 'إضافة `.h-100` للكارد و `.mt-auto` للزر بتخلي كل الكروت في الصف بنفس الارتفاع وكل الأزرار على خط واحد بالضبط.',
      },
    ],
  },
  u12l3: {
    subtitle: 'Modern Bootstrap 5 Forms, Drawers & Accessibility',
    items: [
      {
        title: 'Floating Form Labels (.form-floating)',
        summary: 'Upgrade standard inputs into sleek Material-style floating labels where the placeholder smoothly shrinks above the text as you type.',
        code: `<div class="form-floating">\n  <input type="email" class="form-control" id="em" placeholder="a@b.com">\n  <label for="em">Email address</label>\n</div>`,
        ar: 'كلاس `.form-floating` بيحول حقول الإدخال لتصميم عصري بيطلع فيه اسم الحقل لفوق بسلاسة أول ما الطالب يبدأ يكتب.',
      },
      {
        title: 'Slide-In Offcanvas Drawers & Live Toasts',
        summary: 'Use `.offcanvas` for mobile navigation drawers and `.toast` for non-blocking notifications instead of intrusive `alert()` popups.',
        code: `<div class="toast show" role="status">\n  <div class="toast-body">Saved successfully!</div>\n</div>`,
        ar: 'مكونات `.offcanvas` (القائمة الجانبية المنزلقة) و `.toast` (الإشعارات المؤقتة) بتدي موقعك إحساس التطبيقات الحديثة.',
      },
      {
        title: 'Accessibility Helpers (.visually-hidden & aria-label)',
        summary: 'Hide descriptive text visually while keeping it readable for screen readers on icon-only buttons using `.visually-hidden`.',
        code: `<button class="btn btn-dark">\n  🔍 <span class="visually-hidden">Search lessons</span>\n</button>`,
        ar: 'كلاس `.visually-hidden` بيخفي النص عن العين بس بيخليه مقروء لقارئات الشاشة عشان الأزرار اللي فيها أيقونات بس تكون متاحة للجميع.',
      },
    ],
  },
  u12l4: {
    subtitle: 'Programmatic Bootstrap JS API & Lifecycle Events',
    items: [
      {
        title: 'Controlling Modals & Toasts Programmatically in JS',
        summary: 'Instead of relying only on `data-bs-toggle`, instantiate `bootstrap.Modal.getOrCreateInstance(el)` to open/close modals after form validation or API calls.',
        code: `const modal = bootstrap.Modal.getOrCreateInstance('#welcomeModal');\nmodal.show();\n// Later: modal.hide();`,
        ar: 'تقدر تتحكم في فتح وقفل الـ Modal أو الـ Toast من كود JavaScript مباشرة بعد التحقق من فورم أو استجابة API.',
      },
      {
        title: 'Listening to Bootstrap Custom Lifecycle Events',
        summary: 'Bootstrap dispatches custom events like `shown.bs.modal` (after animation finishes) so you can auto-focus an input cleanly.',
        code: `myModalEl.addEventListener('shown.bs.modal', () => {\n  myModalEl.querySelector('input').focus();\n});`,
        ar: 'أحداث Bootstrap زي `shown.bs.modal` بتسمحلك تنفذ كود (زي عمل Focus على حقل بحث) فور اكتمال فتح النافذة.',
      },
      {
        title: 'Native HTML Popover API (Zero-JS Tooltips & Menus)',
        summary: 'Modern browsers now support `popover` and `popovertarget` attributes natively in HTML — a lightweight alternative for simple popups.',
        code: `<button popovertarget="infoBox">Info</button>\n<div id="infoBox" popover>Native browser popover!</div>`,
        ar: 'ميزة `popover` الجديدة في HTML بتعمل قوائم وتلميحات منبثقة أصلية في المتصفح بدون أي مكتبة JS.',
      },
    ],
  },
  u12l5: {
    subtitle: 'Shipping Production Websites: Performance, PWA & Custom Domains',
    items: [
      {
        title: 'Script Loading Strategy: defer vs async',
        summary: 'Always add `defer` to `<script src="...">` in `<head>` so scripts download in parallel without blocking HTML parsing and execute in order.',
        code: `<script src="app.js" defer></script>`,
        ar: 'إضافة `defer` لملفات الجافاسكريبت بتمنع تعطيل تحميل الصفحة وتخلي الموقع يفتح أسرع بكتير.',
      },
      {
        title: 'Turning Your Site into an Installable PWA (manifest.json)',
        summary: 'Add a `manifest.json` with app name, theme color, and icons so students can install your web project onto their phone home screen.',
        code: `{\n  "name": "WE Web Studio",\n  "display": "standalone",\n  "theme_color": "#04AA6D"\n}`,
        ar: 'ملف `manifest.json` بيخلي موقعك قابل للتثبيت على شاشة الموبايل زي التطبيقات (Progressive Web App).',
      },
      {
        title: 'Custom Domains, HTTPS & 404 Pages on Static Hosts',
        summary: 'When publishing to GitHub Pages, Vercel, or Netlify, add a friendly `404.html` page and automatic HTTPS certificates for a production finish.',
        code: `<!-- Always include a custom 404.html with a link back to index.html -->`,
        ar: 'في المواقع الحقيقية بنضيف صفحة `404.html` مخصصة ونتأكد من تفعيل HTTPS ليكون الموقع آمن واحترافي.',
      },
    ],
  },
};
