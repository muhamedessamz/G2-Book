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
          explanation: 'Bootstrap is an open-source front-end framework that makes building modern, responsive websites dramatically faster and cleaner. Instead of writing hundreds of lines of raw CSS from scratch for every button, navbar, or grid, Bootstrap provides ready-made HTML and CSS templates plus JavaScript plug-ins. Created inside Twitter in mid-2010 by a designer and a developer under the internal name Twitter Blueprint, it was open-sourced so anyone could build consistent user interfaces. Today, Bootstrap 5 is the current release, completely dropping jQuery in favor of pure modern JavaScript.',
          explanation_ar: 'الـ `Bootstrap` عبارة عن `front-end framework` مفتوح المصدر بيخليك تبني مواقع متجاوبة (`responsive`) بشكل أسرع وأنظف بكتير. بدل ما تكتب مئات سطور الـ `CSS` من الصفر لكل زرار أو `navbar`، هو بيديك قوالب `HTML` و`CSS` و`JavaScript` جاهزة. بدأ في شركة `Twitter` سنة 2010 باسم `Twitter Blueprint` وبعدين بقى مجاني للجميع، والنسخة الحالية `Bootstrap 5` استغنت تمامًا عن `jQuery` وبقت شغالة بـ `JavaScript` حديثة.',
          analogy: 'Think of Bootstrap like a standardized Lego architecture kit: instead of molding every plastic brick yourself, you snap together pre-engineered, tested blocks to assemble a polished structure in a fraction of the time.',
          analogy_ar: 'تخيل الـ `Bootstrap` زي طقم `Lego` احترافي: بدل ما تصنّع كل طوبة بنفسك من الصفر، إنت بتركّب قطع متصممة ومتجرّبة على طول فتطلع شكل متناسق في وقت قياسي.',
          commonMistake: 'Thinking Bootstrap is a back-end server language or still requires jQuery—Bootstrap 5 runs purely in the browser with HTML, CSS, and vanilla JavaScript.',
          details: [
            {
              heading: 'From Twitter Blueprint to Bootstrap 5',
              text: 'In 2010, engineers at Twitter built Twitter Blueprint to unify internal tool designs. After open-sourcing it as Bootstrap, versions 3 and 4 relied on `jQuery`. Bootstrap 5 retired versions 1–2, removed `jQuery`, and adopted pure JavaScript and modern CSS.',
            },
            {
              heading: 'Front-End Scope',
              text: 'Bootstrap focuses strictly on front-end presentation and UI interactivity (`forms`, `buttons`, `navbars`, `modals`, `grids`), leaving database and server logic to back-end tools.',
            },
          ],
          points: [
            '`Front-end framework`: Bundles HTML, CSS, and JS templates for common UI components.',
            '`Origin`: Built at `Twitter` in mid-2010, originally named `Twitter Blueprint`.',
            '`Versions`: `Bootstrap 3`, `4`, and `5` exist; versions 1 and 2 are no longer used.',
            '`Bootstrap 5`: Current release that dropped `jQuery` for pure modern JavaScript.',
          ],
          points_ar: [
            'الـ `Bootstrap` هو `front-end framework` بيجمع قوالب `HTML` و`CSS` و`JS` جاهزة لواجهات المواقع.',
            'اتعمل في `Twitter` سنة 2010 وكان اسمه في الأول `Twitter Blueprint`.',
            'الإصدارات الأساسية هي `Bootstrap 3` و`4` و`5` (أما 1 و2 فخلاص بطلوا استخدام).',
            'نسخة `Bootstrap 5` الحديثة شالت `jQuery` نهائيًا واعتمدت على `JavaScript` صافية.',
          ],
          syntax: 'Twitter Blueprint (2010) -> Open Source Bootstrap -> Bootstrap 5 (No jQuery)',
          code: {
            html: '<div class="container py-3">\n  <h1>Hello, Bootstrap 5!</h1>\n  <!-- TODO: Add class="text-primary" on h1 and <p class="lead">...</p> below -->\n</div>',
            css: '',
            js: 'console.log("Bootstrap 5 loaded without jQuery!");',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · First Bootstrap Greeting',
            prompt: 'Create a `.container` div containing an `<h1>` with `.text-primary` and a `<p>` with `.lead` describing Bootstrap 5.',
            tasks: [
              'Wrap content in `<div class="container">`',
              'Add `<h1 class="text-primary">`',
              'Add `<p class="lead">`',
            ],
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
            solution: {
              html: '<div class="container py-3">\n  <h1 class="text-primary">Bootstrap 5</h1>\n  <p class="lead">Fast, responsive front-end development.</p>\n</div>',
              js: 'console.log("Bootstrap 5 loaded without jQuery!");',
            },
          },
          theoryQuestions: [
            {
              q: 'What was Bootstrap originally called when created at Twitter in mid-2010?',
              difficulty: 'Easy',
              options: [
                'Twitter jQuery',
                'Twitter Blueprint',
                'Bootstrap Grid 1.0',
                'Twitter CSS Kit',
              ],
              hintByOption: {
                0: 'jQuery was a separate library used by earlier Bootstrap versions, not its original name.',
                2: 'The grid system is just one feature inside Bootstrap.',
                3: 'Bootstrap started as an internal UI blueprint, not "Twitter CSS Kit".',
              },
              answer: 1,
              why: 'Bootstrap was originally created at Twitter in mid-2010 under the name Twitter Blueprint.',
            },
            {
              q: 'Which key technical change distinguishes `Bootstrap 5` from Bootstrap 3 and 4?',
              difficulty: 'Medium',
              options: [
                'It removed responsive breakpoints',
                'It became a back-end database framework',
                'It dropped jQuery and switched to pure modern JavaScript',
                'It only supports Internet Explorer 6',
              ],
              hintByOption: {
                0: 'Bootstrap 5 actually expanded breakpoints from 5 to 6 tiers by adding xxl.',
                1: 'Bootstrap is always a front-end framework, never a server database.',
                3: 'Bootstrap 5 targets modern browsers and dropped legacy IE support.',
              },
              answer: 2,
              why: 'Bootstrap 5 eliminated the jQuery dependency in favor of pure modern JavaScript.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What happens in the browser when you add `class="text-primary"` to an `<h1>` in a Bootstrap 5 page?',
              difficulty: 'Easy',
              options: [
                'The heading text turns Bootstrap primary blue automatically',
                'The browser throws a JavaScript error',
                'The heading hides on mobile viewports',
                'The text converts to uppercase automatically',
              ],
              hintByOption: {
                1: 'Bootstrap utility classes are pure CSS rules and do not throw JS errors.',
                2: 'Hiding elements requires display utilities like d-none, not color utilities.',
                3: 'Uppercasing requires text-uppercase, whereas text-primary only sets color.',
              },
              answer: 0,
              why: 'Bootstrap utility classes like .text-primary apply prebuilt CSS styles immediately.',
            },
            {
              q: 'A classmate includes `jquery.min.js` before `bootstrap.bundle.min.js` in a new Bootstrap 5 project because an old 2016 tutorial said so. Is jQuery needed?',
              difficulty: 'Medium',
              options: [
                'Yes, Bootstrap 5 crashes without jQuery',
                'Yes, jQuery is required for Bootstrap CSS colors',
                'Only when using `.container`',
                'No — Bootstrap 5 dropped jQuery completely and runs on pure JavaScript',
              ],
              hintByOption: {
                0: 'Bootstrap 5 was rewritten in vanilla JS and works without jQuery.',
                1: 'Bootstrap CSS styling never depends on JavaScript or jQuery.',
                2: 'Containers are pure CSS layout classes.',
              },
              answer: 3,
              why: 'Bootstrap 5 no longer requires jQuery; its bundle runs on pure JavaScript.',
            },
          ],
        },
        {
          title: '2. What You Can Build & 6 Advantages',
          explanation: 'With Bootstrap, you can build responsive websites, multi-column layouts, varied forms, collapsible navbars, dynamic tabs, tooltips, popovers, carousels, alerts, and interactive modals—many without writing a single line of JavaScript. Developers choose Bootstrap for six major advantages: saving time, built-in responsiveness, consistent design, ease of use, modern browser compatibility, and an open-source license.',
          explanation_ar: 'بـ `Bootstrap` تقدر تبني مواقع `responsive`، تخطيطات متعددة الأعمدة، `forms` بأشكال مختلفة، `navbars`، `tabs`، `carousels`، رسائل `alerts`، وكمان `modals` و`accordions` من غير ما تكتب سطر `JavaScript` واحد! وده بيديك 6 مميزات قوية: توفير الوقت، التجاوب مع كل الشاشات، تصميم متناسق، سهولة الاستخدام، التوافق مع كل المتصفحات، وإنه مجاني ومفتوح المصدر (`open-source`).',
          analogy: 'Buying a fully furnished smart apartment saves you months compared to crafting every chair and wiring every switch yourself—and every room matches the same clean theme.',
          analogy_ar: 'زي ما تشتري شقة متشطبة ومفروشة على ذوق واحد: بتوفّر شهور من التعب، وكل أوضة شكلها لايق على التانية ومتظبطة لكل الظروف.',
          commonMistake: 'Writing hundreds of custom CSS rules for standard buttons, forms, or alerts before checking if Bootstrap already provides a ready-made utility or component class.',
          details: [
            {
              heading: 'UI Components You Can Build',
              text: 'Bootstrap ships with templates for `navbars`, `dropdowns`, `alerts`, `modals`, `accordions`, `carousels`, `tooltips`, `popovers`, and `forms`. Many interactive behaviors activate purely via HTML data attributes.',
            },
            {
              heading: 'The 6 Core Advantages',
              text: '1) Saves time via predefined classes. 2) Responsive across screen sizes without markup changes. 3) Consistent shared styling. 4) Easy for anyone knowing basic HTML/CSS/JS. 5) Compatible with Chrome, Firefox, Safari, Edge. 6) 100% free and open-source.',
            },
          ],
          points: [
            'Build `responsive sites`, `multi-column grids`, `forms`, `navbars`, `tabs`, `tooltips`, `carousels`, `alerts`, and `modals`.',
            '1. `Time-saving`: Predefined templates let you focus on core app logic.',
            '2. `Responsive`: Adapts across phones, tablets, and desktops without rewriting HTML.',
            '3. `Consistent`: Central style library keeps every component visually unified.',
            '4. `Easy to use` & `5. Browser-compatible`: Basic HTML/CSS/JS knowledge works across modern browsers.',
            '6. `Open source`: Completely free to download, use, and customize.',
          ],
          points_ar: [
            'تقدر تبني `responsive sites` وأعمدة متعددة و`forms` و`navbars` و`carousels` و`alerts` و`modals` بسهولة.',
            '1. توفير الوقت (`Time-saving`): قوالب جاهزة بتخلّيك تركّز في منطق الموقع.',
            '2. التجاوب (`Responsive`): الموقع بيتظبط على الموبايل والتابلت والكمبيوتر من غير ما تغير الـ `HTML`.',
            '3. تناسق التصميم (`Consistent`): كل العناصر واخدة نفس الهوية البصرية من مكتبة واحدة.',
            '4. سهل الاستخدام و5. متوافق مع المتصفحات (`Chrome` و`Firefox` و`Safari` و`Edge`).',
            '6. مفتوح المصدر (`Open source`): مجاني تمامًا للتحميل والتعديل.',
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
            tasks: [
              'Add `<div class="alert alert-info">`',
              'Add `<button class="btn btn-success">`',
            ],
            checks: ['Has .alert.alert-info', 'Has .btn.btn-success'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.alert.alert-info'));
              const c2 = !!(doc && doc.querySelector('.btn.btn-success'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Awesome! Consistent Bootstrap components rendered with zero custom CSS.' : 'Add both .alert.alert-info and .btn.btn-success.' };
            },
            hint: 'Add <div class="alert alert-info">Message</div> and <button class="btn btn-success">Save</button>.',
            solution: {
              html: '<div class="container py-3">\n  <div class="alert alert-info">Bootstrap saves development time!</div>\n  <button class="btn btn-success">Continue</button>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which of the following is one of Bootstrap\'s 6 main advantages?',
              difficulty: 'Easy',
              options: [
                'It keeps all components consistent through a shared central style library',
                'It hides websites from Chrome and Firefox',
                'It requires paid monthly licensing per page',
                'It forces you to rewrite separate HTML files for phones and PCs',
              ],
              hintByOption: {
                1: 'Bootstrap is designed specifically for cross-browser compatibility.',
                2: 'Bootstrap is completely free and open source.',
                3: 'Bootstrap makes one HTML file responsive across devices.',
              },
              answer: 0,
              why: 'All Bootstrap components share a central style library, guaranteeing visual consistency.',
            },
            {
              q: 'Which statement about interactive components like modals and accordions in Bootstrap is TRUE?',
              difficulty: 'Medium',
              options: [
                'They only work on desktop computers',
                'They require writing a back-end Python server',
                'They can be created easily without writing any custom JavaScript code',
                'They cannot be styled with Bootstrap classes',
              ],
              hintByOption: {
                0: 'Bootstrap components are responsive on mobile and desktop alike.',
                1: 'Modals and accordions run completely in the browser front end.',
                3: 'Bootstrap gives every component dedicated CSS classes.',
              },
              answer: 2,
              why: 'Bootstrap\'s HTML Data API lets you create modals, accordions, and dropdowns without writing custom JS.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `<div class="alert alert-success">Saved!</div>` display when Bootstrap CSS is loaded?',
              difficulty: 'Easy',
              options: [
                'A plain unstyled text line',
                'A green padded alert banner with rounded corners',
                'A full-screen popup dialog',
                'A collapsible navigation bar',
              ],
              hintByOption: {
                0: 'Bootstrap styles .alert.alert-success with green background, border, and padding.',
                2: 'Popup dialogs use the .modal component, not .alert.',
                3: 'Navigation bars use .navbar.',
              },
              answer: 1,
              why: '.alert combined with .alert-success produces a green confirmation alert banner.',
            },
            {
              q: 'Spot the missing class: `<button class="btn-success">Save</button>` renders without button padding or rounded corners. What is missing?',
              difficulty: 'Medium',
              options: [
                'The `.table` base class',
                'The `.container` class on the button',
                'The `.btn` base class before `.btn-success`',
                'An inline `<script>` tag',
              ],
              hintByOption: {
                0: '.table is only for HTML tables.',
                1: '.container wraps page layout sections, not individual button styling.',
                3: 'Button appearance comes from CSS classes, not scripts.',
              },
              answer: 2,
              why: 'Color modifiers like .btn-success must always be paired with the .btn base class.',
            },
          ],
        },
        {
          title: '3. Framework vs. Library',
          explanation: 'Both libraries and frameworks accelerate software development, yet they differ fundamentally in control flow, flexibility, and project scope. Understanding when you are calling a small helper library versus plugging into a structured framework helps you pick the right architecture for any web project.',
          explanation_ar: 'المكتبات (`Libraries`) وأطر العمل (`Frameworks`) الاتنين بيسرّعوا البرمجة، بس الفرق الجوهري بينهم في مين اللي بيتحكم في سير الكود، ومدى سهولة التبديل، وحجم المشروع. فهم الفرق ده بيخلّيك تختار الأداة الصح لشغلك.',
          analogy: 'A library is like a kitchen toolbox—you pick up the blender whenever you choose. A framework is like a commercial restaurant kitchen layout—the workflow is already wired, and your recipes plug into its stations.',
          analogy_ar: 'الـ `Library` زي شنطة عدة في إيدك: إنت اللي بتمد إيدك وتنده للأداة وقت ما تحتاجها. أما الـ `Framework` فزي خط إنتاج جاهز: هو اللي راسم النظام وبيستدعي كودك في الأماكن المحددة.',
          commonMistake: 'Calling Bootstrap a "JavaScript library" like jQuery—Bootstrap is a full front-end framework defining layout and UI conventions, while jQuery is a focused DOM helper library.',
          details: [
            {
              heading: 'Inversion of Control (IoC)',
              text: 'With a `library`, YOUR code is in charge and calls library functions when needed. With a `framework`, control is inverted: the framework owns the lifecycle and structure, calling your code where appropriate.',
            },
            {
              heading: 'Extensibility & Scope',
              text: 'Libraries are smaller, focused on one task, and easily swappable. Frameworks are larger, more opinionated, and deliver comprehensive infrastructure across layout, typography, components, and interactivity.',
            },
          ],
          points: [
            '`Inversion of Control`: Library = you call it; Framework = it structures the flow and calls your code.',
            '`Extensibility`: `Libraries` are easy to replace; `frameworks` are opinionated with a complete architecture.',
            '`Size & Scope`: `Libraries` stay small and task-specific (`jQuery`); `frameworks` cover full UI infrastructure (`Bootstrap`).',
          ],
          points_ar: [
            'عكس التحكم (`Inversion of Control`): في الـ `Library` كودك بينده للمكتبة؛ في الـ `Framework` الإطار هو اللي بينظّم السير ويستدعي كودك.',
            'قابلية الاستبدال (`Extensibility`): الـ `Libraries` سهل تبدّلها، بينما الـ `Frameworks` بتفرض هيكل متكامل للمشروع.',
            'الحجم والنطاق (`Size & Scope`): الـ `Library` صغيرة ومخصصة لمهمة معينة (زي `jQuery`)، والـ `Framework` أوسع وبيغطي البنية كلها (زي `Bootstrap`).',
          ],
          syntax: 'Library: Your Code -> calls -> Library  |  Framework: Framework -> calls -> Your Code',
          code: {
            html: '<div class="container py-3">\n  <div class="card p-3">\n    <h5>Framework vs. Library</h5>\n    <p id="out" class="mb-2">Click the button to test calling a JS helper function.</p>\n    <button id="btn" class="btn btn-primary btn-sm">Call Helper</button>\n  </div>\n</div>',
            css: '',
            js: 'function formatBadge(txt) { return "[Lib] " + txt; }\ndocument.getElementById("btn")?.addEventListener("click", () => {\n  const out = document.getElementById("out");\n  if (out) out.textContent = formatBadge("Your code called the helper!");\n});',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'js',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Compare Framework & Library',
            prompt: 'Create a Bootstrap two-column comparison card or list showing one fact about a Framework and one fact about a Library inside `.card`.',
            tasks: [
              'Include a `.card` element',
              'Include at least two `<li class="list-group-item">` items comparing Framework vs Library',
            ],
            checks: ['Has .card', 'Has 2+ .list-group-item'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.card'));
              const c2 = !!(doc && doc.querySelectorAll('.list-group-item').length >= 2);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Clear comparison! You used Bootstrap\'s card and list-group structure.' : 'Include a .card and at least 2 .list-group-item elements.' };
            },
            hint: 'Put <ul class="list-group"><li class="list-group-item">...</li><li class="list-group-item">...</li></ul> inside <div class="card">.',
            solution: {
              html: '<div class="container py-3">\n  <div class="card">\n    <div class="card-header fw-bold">Framework vs. Library</div>\n    <ul class="list-group list-group-flush">\n      <li class="list-group-item">Framework: Inversion of Control (calls your code)</li>\n      <li class="list-group-item">Library: Focused &amp; replaceable (your code calls it)</li>\n    </ul>\n  </div>\n</div>',
              js: '',
            },
          },
          theoryQuestions: [
            {
              q: 'What does "Inversion of Control" mean when comparing a framework to a library?',
              difficulty: 'Medium',
              options: [
                'The developer deletes all CSS files',
                'The browser reverses text direction automatically',
                'The framework dictates the overall structure and calls the developer\'s code',
                'Every function runs backwards from bottom to top',
              ],
              hintByOption: {
                0: 'Inversion of Control refers to who calls whose code, not deleting files.',
                1: 'Text direction is controlled by HTML dir="rtl", not IoC.',
                3: 'Execution order still runs normally inside functions.',
              },
              answer: 2,
              why: 'In a framework, control flow is inverted: the framework orchestrates the structure and invokes your code.',
            },
            {
              q: 'Which aspect describes a library compared to a framework?',
              difficulty: 'Easy',
              options: [
                'Smaller, focused on specific tasks, and easier to swap out',
                'Always forces an entire full-page layout system',
                'Cannot be called from JavaScript',
                'Must include a 12-column grid by definition',
              ],
              hintByOption: {
                1: 'Providing an opinionated whole-app layout is a framework trait.',
                2: 'Developers call libraries directly from their JavaScript code.',
                3: 'Only UI frameworks like Bootstrap include a 12-column grid.',
              },
              answer: 0,
              why: 'Libraries are smaller, task-focused, and easily replaceable compared to full frameworks.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Look at the code: `formatBadge("Done")` is written by you and called whenever your button click runs. Which pattern does this represent?',
              difficulty: 'Easy',
              options: [
                'Your code calling a helper function / library',
                'A database migration script',
                'Inversion of Control inside a back-end router',
                'A Bootstrap CSS media query',
              ],
              hintByOption: {
                1: 'This runs purely in browser JS with no database.',
                2: 'When your code directly calls a helper, you control the call.',
                3: 'Media queries are CSS width rules, not JS function calls.',
              },
              answer: 0,
              why: 'When your application code explicitly invokes a helper function on demand, it follows the library pattern.',
            },
            {
              q: 'Which pairing correctly classifies `Bootstrap` vs. `jQuery`?',
              difficulty: 'Medium',
              options: [
                'Both are CSS-only color libraries',
                'Bootstrap is a focused utility library; jQuery is a full UI framework',
                'Both are server-side SQL engines',
                'Bootstrap is a front-end framework; jQuery is a focused JavaScript library',
              ],
              hintByOption: {
                0: 'Bootstrap includes JS plug-ins too, and jQuery is a JS library.',
                1: 'It is the reverse: Bootstrap is the comprehensive UI framework.',
                2: 'Both run in the browser on the client side.',
              },
              answer: 3,
              why: 'Bootstrap provides complete front-end UI infrastructure (framework), whereas jQuery focuses on DOM helper tasks (library).',
            },
          ],
        },
        {
          title: '4. Including Bootstrap: CDN vs. Manual Download',
          explanation: 'There are two ways to add Bootstrap 5 to a web page: linking a Content Delivery Network (CDN) for instant setup without local files, or downloading the compiled CSS and JavaScript files manually from getbootstrap.com for offline or self-hosted projects. In both cases, always include the responsive viewport meta tag, place the CSS link in `<head>`, and place `bootstrap.bundle.min.js` right before `</body>`.',
          explanation_ar: 'عندك طريقتين أساسيتين تضيف بيهم `Bootstrap 5` لمشروعك: يا إما عن طريق الـ `CDN` (`Content Delivery Network`) وده أسرع من غير تحميل ملفات، أو التحميل اليدوي (`Manual Download`) من موقع `getbootstrap.com` وتستدعي الملفات محليًا. في الحالتين متنساش الـ `viewport` ميتا تاج، ولينك الـ `CSS` جوه الـ `head`، وسكريبت `bootstrap.bundle.min.js` (اللي جواه `Popper`) قبل قفلة الـ `body`.',
          analogy: 'Using a CDN is like streaming music from cloud servers nearby; Manual Download is like saving the MP3 files directly onto your laptop so they play even offline.',
          analogy_ar: 'الـ `CDN` عامل زي ما تسمع أغنية أونلاين من أقرب سيرفر ليك بسرعة، أما التحميل اليدوي فزي ما تحمّل الملفات على جهازك عشان تشتغل حتى من غير إنترنت.',
          commonMistake: 'Linking only `bootstrap.min.css` and forgetting `bootstrap.bundle.min.js` (which includes Popper)—your page will look styled, but dropdowns, modals, and accordions will fail to open.',
          details: [
            {
              heading: 'CDN vs. Manual Download',
              text: 'A `CDN` delivers Bootstrap files from geographically distributed servers for fast caching with zero downloads. `Manual Download` lets you extract `css/bootstrap.min.css` and `js/bootstrap.bundle.min.js` into your project folder for offline control.',
            },
            {
              heading: 'Correct HTML Placement',
              text: 'Include `<meta name="viewport" content="width=device-width, initial-scale=1">` and `<link rel="stylesheet" href="...">` in `<head>`. Place `<script src="...bootstrap.bundle.min.js">` (which bundles `Popper`) right before `</body>`.',
            },
          ],
          points: [
            'Always add `<meta name="viewport" content="width=device-width, initial-scale=1">` for mobile responsiveness.',
            '`CDN`: Fast integration via remote server links without downloading files.',
            '`Manual Download`: Extract compiled CSS/JS from `getbootstrap.com` into your local project directory.',
            'CSS `<link>` goes inside `<head>`; `bootstrap.bundle.min.js` (including `Popper`) goes before `</body>`.',
          ],
          points_ar: [
            'لازم تضيف `<meta name="viewport" content="width=device-width, initial-scale=1">` عشان الموبايل يعرض المقاسات صح.',
            'طريقة `CDN`: ربط سريع من سيرفرات موزعة جغرافيًا من غير ما تحمّل ملفات.',
            'طريقة `Manual Download`: تحمّل الملفات من `getbootstrap.com` وتستدعي `bootstrap.min.css` و`bootstrap.bundle.min.js` محليًا.',
            'لينك الـ `CSS` بيتحط جوه `head`، وملف `bootstrap.bundle.min.js` (اللي شامل `Popper`) قبل قفلة `body`.',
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
            tasks: [
              'Add a `<button>` with `data-bs-toggle="collapse"` and `data-bs-target="#setupTip"`',
              'Add `<div id="setupTip" class="collapse">` with setup notes inside',
            ],
            checks: ['Button has data-bs-toggle="collapse"', 'Has #setupTip.collapse'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('button[data-bs-toggle="collapse"][data-bs-target="#setupTip"]'));
              const c2 = !!(doc && doc.querySelector('#setupTip.collapse'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Works! Click the button in the preview to toggle #setupTip.' : 'Ensure the button targets #setupTip and the div has class="collapse" and id="setupTip".' };
            },
            hint: '<button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#setupTip">Show</button><div id="setupTip" class="collapse">...</div>',
            solution: {
              html: '<div class="container py-3">\n  <button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#setupTip">Show Setup Tip</button>\n  <div id="setupTip" class="collapse mt-2">\n    <div class="card card-body">CSS goes in &lt;head&gt;, JS bundle goes before &lt;/body&gt;.</div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'What does a CDN (Content Delivery Network) do when you use it for Bootstrap?',
              difficulty: 'Easy',
              options: [
                'Delivers Bootstrap CSS and JS files from servers based on geographic location for faster loading',
                'Converts HTML into Python automatically',
                'Hosts your private SQL database passwords',
                'Deletes unused images from your hard drive',
              ],
              hintByOption: {
                1: 'A CDN serves static assets like CSS/JS, not language compilation.',
                2: 'CDNs serve public front-end assets, never private databases.',
                3: 'CDNs do not touch files on your local drive.',
              },
              answer: 0,
              why: 'A CDN serves cached Bootstrap files from nearby servers to speed up page loading without local downloads.',
            },
            {
              q: 'Where should `bootstrap.bundle.min.js` (which includes Popper) be placed in `index.html`?',
              difficulty: 'Medium',
              options: [
                'Inside `<title>`',
                'After the closing `</html>` tag',
                'Inside `<style>`',
                'Right before the closing `</body>` tag',
              ],
              hintByOption: {
                0: '<title> only accepts plain tab title text.',
                1: 'HTML tags and scripts should stay inside <body> or <head>, never outside </html>.',
                2: '<style> holds CSS rules, not external JS <script> tags.',
              },
              answer: 3,
              why: 'Placing the Bootstrap JS bundle right before </body> ensures the HTML DOM loads first before scripts attach.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: A student\'s buttons and cards look great, but clicking a dropdown button does nothing. What is missing?',
              difficulty: 'Easy',
              options: [
                'The `bootstrap.bundle.min.js` script tag',
                'The `<h1>` tag on the page',
                'A `<footer>` element',
                'The `text-uppercase` class',
              ],
              hintByOption: {
                1: 'Headings are optional and do not power JavaScript interactions.',
                2: 'Footers are unrelated to dropdown clicks.',
                3: 'text-uppercase only transforms letter casing.',
              },
              answer: 0,
              why: 'Bootstrap CSS handles visual styling, while bootstrap.bundle.min.js (with Popper) powers interactive clicks.',
            },
            {
              q: 'Which `<meta>` tag is essential inside `<head>` so Bootstrap layouts scale properly on mobile phones?',
              difficulty: 'Medium',
              options: [
                '`<meta name="author" content="Admin">`',
                '`<meta name="viewport" content="width=device-width, initial-scale=1">`',
                '`<meta http-equiv="refresh" content="5">`',
                '`<meta name="robots" content="noindex">`',
              ],
              hintByOption: {
                0: 'author metadata does not affect mobile screen scaling.',
                2: 'refresh reloads the page every 5 seconds.',
                3: 'robots controls search engine indexing, not viewport width.',
              },
              answer: 1,
              why: 'The viewport meta tag tells mobile browsers to match CSS pixels to the device screen width.',
            },
          ],
        },
        {
          title: '5. Responsive Breakpoints & Mobile-First Design',
          explanation: 'Breakpoints are the building blocks of responsive web design—specific viewport width thresholds where your layout adapts across phones, tablets, laptops, and large monitors. Bootstrap follows a mobile-first philosophy using `min-width` CSS media queries across six default grid tiers: Extra small (no infix), `sm`, `md`, `lg`, `xl`, and `xxl`.',
          explanation_ar: 'نقط التوقف (`Breakpoints`) هي أساس التصميم المتجاوب (`Responsive Design`)—وهي مقاسات عرض شاشة محددة بيتغير عندها شكل الصفحة عشان يناسب الموبايل أو التابلت أو اللاب توب. الـ `Bootstrap` ماشي بنظام `Mobile-first` باستخدام `min-width` `media queries` وعنده 6 مستويات: بدون اختصار للشاشات الصغيرة جدًا، ثم `sm` و`md` و`lg` و`xl` و`xxl`.',
          analogy: 'Think of breakpoints like adjustable shelves in a bookcase: at narrow widths items stack in one vertical column, and as the shelf gets wider, extra rooms open up for side-by-side layout.',
          analogy_ar: 'تخيل الـ `Breakpoints` زي رفوف قابلة للتوسيع: في المساحة الضيقة بتحط الكتب فوق بعض، وكل ما الرف يعرض بتفردهم جنب بعض.',
          commonMistake: 'Using `max-width` mental math instead of `min-width`—in Bootstrap, `md` means `≥768px` (medium AND everything wider), not "medium only".',
          details: [
            {
              heading: 'Mobile-First Media Queries',
              text: 'Bootstrap applies minimal styles for extra-small mobile screens (`<576px`) by default, then layers styles upward via `min-width` media queries as screens grow—optimizing CSS size and rendering speed.',
            },
            {
              heading: 'The 6 Breakpoint Dimensions',
              text: 'Extra small (none): `<576px` | Small (`sm`): `≥576px` | Medium (`md`): `≥768px` | Large (`lg`): `≥992px` | Extra large (`xl`): `≥1200px` | Extra extra large (`xxl`): `≥1400px`. All hold containers divisible by 12.',
            },
          ],
          points: [
            '`Mobile-first`: Base rules target smallest screens; `min-width` media queries adjust larger screens.',
            '`xs` (none): `<576px` | `sm`: `≥576px` | `md`: `≥768px`.',
            '`lg`: `≥992px` | `xl`: `≥1200px` | `xxl`: `≥1400px`.',
            'Utilities like `.text-md-center` also reuse these exact same 6 breakpoints.',
          ],
          points_ar: [
            'نهج `Mobile-first`: التنسيقات الأساسية بتبدأ من أصغر شاشة، وبعدين `min-width` `media queries` بتظبط الشاشات الأكبر.',
            '`xs` (بدون اختصار): أقل من `576px` | `sm`: `≥576px` | `md`: `≥768px`.',
            '`lg`: `≥992px` | `xl`: `≥1200px` | `xxl`: `≥1400px`.',
            'كلاسات الأدوات زي `.text-md-center` بتستخدم نفس الـ 6 `breakpoints` دول بالظبط.',
          ],
          syntax: 'xs (<576px) | sm (>=576px) | md (>=768px) | lg (>=992px) | xl (>=1200px) | xxl (>=1400px)',
          code: {
            html: '<div class="container py-3">\n  <p class="fw-bold bg-light p-3 rounded">\n    <!-- TODO: Add text-start and text-md-center classes to this <p> -->\n    Watch alignment change across Desktop / Tablet / Mobile preview!\n  </p>\n</div>',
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
            solution: {
              html: '<div class="container py-3">\n  <p class="text-start text-md-center bg-light p-3 rounded">Left on mobile, centered at md (&ge;768px)!</p>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which breakpoint infix and width threshold represent Medium (`md`) devices such as tablets?',
              difficulty: 'Easy',
              options: ['`sm` (≥576px)', '`md` (≥768px)', '`lg` (≥992px)', '`xxl` (≥1400px)'],
              hintByOption: {
                0: 'sm is Small (≥576px) for landscape phones.',
                2: 'lg is Large (≥992px) for small laptops.',
                3: 'xxl is Extra extra large (≥1400px) for huge monitors.',
              },
              answer: 1,
              why: 'The Medium (md) tier triggers at viewport widths ≥768px.',
            },
            {
              q: 'Why does Bootstrap use a mobile-first CSS architecture?',
              difficulty: 'Medium',
              options: [
                'It applies minimal base styles for small screens first and layers adjustments upward, optimizing CSS and rendering speed',
                'It blocks desktop browsers from loading images',
                'It disables CSS Grid and Flexbox on phones',
                'It prevents using any media queries',
              ],
              hintByOption: {
                1: 'Desktop browsers load full assets and enhanced layouts.',
                2: 'Bootstrap grid is literally powered by mobile-first Flexbox.',
                3: 'Mobile-first relies directly on min-width media queries.',
              },
              answer: 0,
              why: 'Mobile-first starts with bare-minimum mobile styles and layers min-width overrides for larger screens.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `<p class="text-start text-md-center">` do across devices?',
              difficulty: 'Medium',
              options: [
                'Centers text on phones and aligns left on laptops',
                'Hides the paragraph on tablets',
                'Aligns text left on screens `<768px` and centers it at `≥768px`',
                'Aligns text right at every screen size',
              ],
              hintByOption: {
                0: 'text-start applies at <768px, and text-md-center takes over at ≥768px.',
                1: 'Text alignment utilities never hide elements.',
                3: 'Right alignment is text-end, not text-start.',
              },
              answer: 2,
              why: 'Base .text-start aligns left on small screens, while .text-md-center overrides it from 768px upward.',
            },
            {
              q: 'Which class infix is used for the Extra Extra Large (`≥1400px`) tier introduced in Bootstrap 5?',
              difficulty: 'Easy',
              options: ['`xxs`', '`lg`', '`xl`', '`xxl`'],
              hintByOption: {
                0: 'There is no xxs infix in Bootstrap 5.',
                1: 'lg starts at ≥992px.',
                2: 'xl starts at ≥1200px.',
              },
              answer: 3,
              why: 'Bootstrap 5 added xxl for screens ≥1400px.',
            },
          ],
        },
        {
          title: '6. Bootstrap Typography & Color Utilities',
          explanation: 'Bootstrap Typography standardizes headings, display titles, paragraphs, alignment, text casing, and semantic emphasis colors. By default, Bootstrap sets the global `<body>` and `<p>` font size to `1rem` (typically `16px`), line-height to `1.5` (`24px`), and paragraph `margin-bottom` to `1rem` so text stays readable on every device.',
          explanation_ar: 'الـ `Typography` في `Bootstrap` بتنسّق العناوين والفقرات والمحاذاة وحالة الحروف والألوان بشكل مريح للعين. افتراضيًا، حجم الخط العام في `body` و`p` بيكون `1rem` (يعني `16px`) مع `line-height` يساوي `1.5` ومسافة سفلية `1rem` تحت كل فقرة.',
          analogy: 'Think of Bootstrap typography like a magazine style sheet: headlines, sub-captions, lead intros, and color highlights are pre-calibrated so every article looks balanced automatically.',
          analogy_ar: 'فكّر فيها زي تنسيق جورنال أو مجلة محترفة: العناوين الكبيرة والفقرات الافتتاحية والألوان التحذيرية كلهم مقاساتهم مظبوطة جاهزة عشان القراءة تبقى مريحة.',
          commonMistake: 'Confusing `<h1>`–`<h6>` with `.display-1`–`.display-6` or forgetting that `1rem` refers to the root `<html>` font size (16px), not the immediate parent element.',
          details: [
            {
              heading: 'Headings, Display & Lead Text',
              text: 'Use `<h1>`–`<h6>` or `.h1`–`.h6` classes on any element, plus `<small class="text-muted">` for lighter secondary text. For hero-sized banners, `.display-1` to `.display-6` give larger, lighter-weight titles, and `.lead` makes intro paragraphs stand out.',
            },
            {
              heading: 'Alignment, Transform & Colors',
              text: 'Align text with `.text-start`, `.text-center`, `.text-end` (plus responsive `.text-md-center`). Transform casing with `.text-lowercase`, `.text-uppercase`, `.text-capitalize`. Convey meaning with `.text-primary`, `.text-success`, `.text-danger`, `.text-warning`, `.text-muted`.',
            },
          ],
          points: [
            'Global defaults: `font-size: 1rem` (`16px`), `line-height: 1.5`, `margin-bottom: 1rem` on `<p>`.',
            'Headings: `<h1>`–`<h6>` or `.h1`–`.h6`; add `<small class="text-muted">` for secondary subtext.',
            'Standout text: `.display-1` to `.display-6` for large titles; `.lead` for standout paragraphs.',
            'Utilities: `.text-center`, `.text-uppercase`, `.text-capitalize`, `.text-primary`, `.text-success`, `.text-danger`.',
          ],
          points_ar: [
            'الإعداد الافتراضي للـ `<body>` و`<p>`: حجم خط `1rem` (`16px`) و`line-height` `1.5` و`margin-bottom` `1rem`.',
            'العناوين: `<h1>`–`<h6>` أو كلاسات `.h1`–`.h6`، ومعاهم `<small class="text-muted">` للنص الثانوي الباهت.',
            'نصوص بارزة: `.display-1` لحد `.display-6` للعناوين الضخمة، و`.lead` للفقرات التمهيدية.',
            'أدوات النص: `.text-center` للمحاذاة، `.text-uppercase` للحروف الكبيرة، و`.text-success` / `.text-danger` للألوان.',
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
            tasks: [
              'Use `.display-6` on a heading',
              'Use `.lead` on a paragraph',
              'Use `.text-uppercase` and `.text-danger` on a notice',
            ],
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
            solution: {
              html: '<div class="container py-3">\n  <h1 class="display-6">Breaking News</h1>\n  <p class="lead">Bootstrap typography makes reading effortless.</p>\n  <p class="text-uppercase text-danger fw-bold">urgent update</p>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'In CSS and Bootstrap typography, what does `1rem` stand for and typically equal?',
              difficulty: 'Easy',
              options: [
                '"root em" — equal to the `<html>` element\'s font size (`16px` by default)',
                '"responsive em" — always `100px` on desktops',
                '"row margin" — `1%` of the container width',
                '"right margin" — `8px` of table padding',
              ],
              hintByOption: {
                1: 'rem scales from the root <html> font size, which defaults to 16px.',
                2: 'rem is a typography unit, not a percentage of container width.',
                3: 'rem is not related to table cell padding.',
              },
              answer: 0,
              why: 'rem means root em, referencing the root <html> font size (16px in most browsers by default).',
            },
            {
              q: 'How do Bootstrap `.display-1` through `.display-6` classes differ from standard `<h1>`–`<h6>`?',
              difficulty: 'Medium',
              options: [
                'Display headings are smaller and boldest',
                'Display headings render in larger font sizes with lighter font-weight to stand out',
                'Display headings hide text on mobile phones',
                'Display headings automatically turn text green',
              ],
              hintByOption: {
                0: 'Display headings are actually larger than regular headings, with lighter weight.',
                2: 'They remain visible on all devices.',
                3: 'Text color requires color utilities like text-success.',
              },
              answer: 1,
              why: 'Bootstrap display headings (.display-1 to .display-6) feature larger font sizes and lighter weights for standout headers.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which classes turn `<p>hello bootstrap</p>` into `"HELLO BOOTSTRAP"` in green?',
              difficulty: 'Easy',
              options: [
                '`text-lowercase text-danger`',
                '`text-capitalize text-muted`',
                '`text-uppercase text-success`',
                '`display-6 text-start`',
              ],
              hintByOption: {
                0: 'text-lowercase makes all letters lowercase and text-danger turns text red.',
                1: 'text-capitalize only capitalizes the first letter of each word.',
                3: 'display-6 enlarges font size without uppercasing or coloring green.',
              },
              answer: 2,
              why: '.text-uppercase transforms text to all caps and .text-success applies Bootstrap green.',
            },
            {
              q: 'You want a `<span>` tag to look visually identical to an `<h2>` heading without changing HTML semantics. Which Bootstrap class works?',
              difficulty: 'Medium',
              options: ['`.lead`', '`.text-muted`', '`.small`', '`.h2`'],
              hintByOption: {
                0: '.lead styles paragraphs, not h2 headings.',
                1: '.text-muted dims text color only.',
                2: '.small shrinks text size.',
              },
              answer: 3,
              why: 'Bootstrap provides .h1 through .h6 classes so any element can match heading typography.',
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
          explanation: 'Containers are the foundational layout wrapper in Bootstrap and are required when using the default grid system. They contain, pad, and optionally center page content horizontally. Bootstrap gives you `.container` for responsive fixed-width centered layouts, `.container-fluid` for 100% full-width layouts, and responsive variants like `.container-lg`.',
          explanation_ar: 'الـ `Containers` هي العنصر الأساسي اللي بيلمّ صفحة الـ `Bootstrap` ولازم تستخدمه مع الـ `Grid System`. وظيفته إنه يدي مسافة أمان (`padding`) للمحتوى ويوسّطه. عندك `.container` لعرض ثابت متوسّط في نص الشاشة، و`.container-fluid` اللي بياخد عرض الشاشة بالكامل `100%`.',
          analogy: '`.container` is like framing a poster centered on a wall with balanced left and right breathing space; `.container-fluid` is like a mural stretching edge to edge across the entire wall.',
          analogy_ar: 'الـ `.container` عامل زي برواز صورة متوسّط في نص الحيطة وحواليه هامش فاضي، أما `.container-fluid` فزي لوحة جدارية واخدة الحيطة من الحرف للحرف.',
          commonMistake: 'Nesting a `.container` directly inside another `.container`—Bootstrap grids only need one outer container wrapping your `.row` elements.',
          details: [
            {
              heading: 'Fixed-Width vs. Fluid Containers',
              text: '`.container` sets a responsive `max-width` at each breakpoint so content stays comfortably readable and centered on wide monitors. `.container-fluid` always spans `100%` of the viewport width—ideal for full-width admin dashboards or edge-to-edge banners.',
            },
            {
              heading: 'Responsive Container Variants',
              text: 'Classes like `.container-lg` remain `100%` wide whenever the screen is narrower than `992px`, then lock into a fixed `max-width` on large desktops—maximizing space on tablets and phones.',
            },
          ],
          points: [
            'Required outer wrapper for Bootstrap\'s default grid system (`.container > .row > .col-*`).',
            '`.container`: Responsive fixed-width layout ideal for centered articles and landing pages.',
            '`.container-fluid`: Full-width (`100%` viewport) layout great for admin screens and full-bleed apps.',
            '`.container-lg`: `100%` wide when `<992px`, fixed-width at `≥992px`.',
          ],
          points_ar: [
            'لازم تغلف الـ `Grid` جوه حاوية (`.container > .row > .col-*`).',
            '`.container`: عرض ثابت ومتوسّط، مثالي لصفحات الهبوط والمقالات.',
            '`.container-fluid`: بياخد `100%` من عرض الشاشة دايمًا، ممتاز للوحات التحكم (`admin dashboards`).',
            '`.container-lg`: بياخد `100%` من العرض أقل من `992px` وبعدها بيبقى ثابت العرض.',
          ],
          syntax: '<div class="container">Fixed centered</div>\n<div class="container-fluid">100% full width</div>',
          code: {
            html: '<div class="container bg-primary text-white p-3 mb-3 rounded">Fixed-width .container</div>\n<!-- TODO: Add a <div class="container-fluid ..."> below -->',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Compare Containers',
            prompt: 'Render both a `.container` block and a `.container-fluid` block so you can see the difference in side margins.',
            tasks: [
              'Create a `<div class="container">`',
              'Create a `<div class="container-fluid">`',
            ],
            checks: ['Has .container', 'Has .container-fluid'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container'));
              const c2 = !!(doc && doc.querySelector('.container-fluid'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Perfect! Compare both widths in Desktop vs Mobile preview.' : 'Include both .container and .container-fluid divs.' };
            },
            hint: 'Add <div class="container bg-light p-3 mb-2">...</div> and <div class="container-fluid bg-info p-3">...</div>.',
            solution: {
              html: '<div class="container bg-primary text-white p-3 mb-2">Centered .container</div>\n<div class="container-fluid bg-dark text-white p-3">Full-width .container-fluid</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which Bootstrap container class is best suited for an admin dashboard that needs to span the entire viewport width?',
              difficulty: 'Easy',
              options: ['`.container`', '`.container-fluid`', '`.row-fluid`', '`.col-12-fixed`'],
              hintByOption: {
                0: '.container leaves side margins on wide monitors instead of spanning 100%.',
                2: '.row-fluid is not a Bootstrap 5 class.',
                3: '.col-12-fixed is not a valid Bootstrap class.',
              },
              answer: 1,
              why: '.container-fluid spans 100% of the viewport width at every screen size.',
            },
            {
              q: 'True or False: `.container` creates a centered, fixed-width layout at responsive breakpoints.',
              difficulty: 'Easy',
              options: [
                'True — `.container` centers content with responsive fixed max-widths',
                'False — `.container` is always 100% full-bleed',
                'False — `.container` only works inside `<table>`',
                'False — `.container` removes all padding',
              ],
              hintByOption: {
                1: 'Full-bleed 100% width is .container-fluid, not .container.',
                2: 'Containers are div wrappers for page layouts, not tables.',
                3: 'Containers add horizontal padding automatically.',
              },
              answer: 0,
              why: '.container provides a centered fixed-width wrapper with built-in horizontal padding.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How wide is `<div class="container-lg">` on a `768px` tablet?',
              difficulty: 'Medium',
              options: [
                '720px fixed width',
                '0px (collapsed)',
                '100% of the viewport width',
                '1400px with horizontal scroll',
              ],
              hintByOption: {
                0: '720px happens for standard .container at md, not .container-lg.',
                1: 'Containers never collapse to 0px.',
                3: 'Bootstrap avoids horizontal overflow.',
              },
              answer: 2,
              why: '.container-lg stays 100% wide on viewports narrower than 992px.',
            },
            {
              q: 'You put `<div class="row">` directly inside `<body>` without any `.container` or `.container-fluid`. What visual issue often occurs?',
              difficulty: 'Medium',
              options: [
                'Negative `.row` margins push content against or slightly past the screen edges, causing horizontal scrollbar glitches',
                'All text turns invisible white',
                'Bootstrap JavaScript stops running',
                'The page switches to RTL automatically',
              ],
              hintByOption: {
                1: 'Containers affect horizontal alignment and padding, not text color.',
                2: 'Grid layout is pure CSS and does not stop JS.',
                3: 'Text direction depends on dir="rtl", not containers.',
              },
              answer: 0,
              why: 'Rows carry negative horizontal margins designed to align inside a padded .container or .container-fluid.',
            },
          ],
        },
        {
          title: '2. 12-Column Flexbox Grid & 6 Responsive Tiers',
          explanation: 'Bootstrap\'s grid system provides a powerful way to build responsive layouts of every shape and size. Built with CSS Flexbox and a mobile-first approach, it divides every `.row` into 12 columns and provides six responsive breakpoint tiers: `.col-*`, `.col-sm-*`, `.col-md-*`, `.col-lg-*`, `.col-xl-*`, and `.col-xxl-*`.',
          explanation_ar: 'نظام الشبكة (`Grid System`) في `Bootstrap` مبني باستخدام `Flexbox` وبمنهج `mobile-first`. كل صف (`.row`) متقسم لـ `12` عمود تقدر تقسّمهم بأي نسب تحبها عبر 6 مستويات شاشات: `.col-*` للموبايل، `.col-sm-*`، `.col-md-*` للتابلت، `.col-lg-*` للاب توب، `.col-xl-*` و`.col-xxl-*` للشاشات الكبيرة.',
          analogy: 'Think of a `.row` like a 12-hour clock or a chocolate bar with 12 squares: you can break it into two 6-square halves, three 4-square thirds, or a 3-square sidebar plus 9-square main panel.',
          analogy_ar: 'تخيل الصف (`.row`) زي لوح شوكولاتة متقسم `12` مكعب: تقدر تقسّمه نصّين (6 و6)، أو تلاتة (4 و4 و4)، أو قائمة جانبية (3) ومحتوى أساسي (9).',
          commonMistake: 'Thinking `.col-md-6` ONLY affects medium tablets—in mobile-first CSS, `.col-md-6` applies to medium (`≥768px`) AND all larger screens (`lg`, `xl`, `xxl`) unless overridden.',
          details: [
            {
              heading: 'Why 12 Columns & Flexbox?',
              text: 'Because `12` is divisible by `1, 2, 3, 4, 6`, and `12`, a single row handles halves, thirds, quarters, and asymmetrical sidebars effortlessly. Flexbox makes columns equal-height and responsive automatically.',
            },
            {
              heading: 'Cascading Grid Class Behavior',
              text: 'Applying `.col-sm-*` affects small devices and larger (`≥576px`) unless overridden by `.col-md-*`, `.col-lg-*`, `.col-xl-*`, or `.col-xxl-*`. Likewise, `.col-md-*` applies to `≥768px` and upward until overridden.',
            },
          ],
          points: [
            'Built with `Flexbox` using a `mobile-first` strategy and `12 columns` per `.row`.',
            '`.col-*`: Extra small (`<576px`, portrait phones) | `.col-sm-*`: Small (`≥576px`, landscape phones).',
            '`.col-md-*`: Medium (`≥768px`, tablets) | `.col-lg-*`: Large (`≥992px`, small laptops).',
            '`.col-xl-*`: Extra large (`≥1200px`, desktops) | `.col-xxl-*`: XXL (`≥1400px`, large monitors).',
            'Classes cascade upward unless overridden by a larger breakpoint class.',
          ],
          points_ar: [
            'النظام مبني بـ `Flexbox` وبمنهج `mobile-first` مع `12` عمود في كل `.row`.',
            '`.col-*`: موبايل رأسي (`<576px`) | `.col-sm-*`: موبايل أفقي (`≥576px`).',
            '`.col-md-*`: تابلت (`≥768px`) | `.col-lg-*`: لاب توب صغير (`≥992px`).',
            '`.col-xl-*`: ديسكتوب (`≥1200px`) | `.col-xxl-*`: شاشات عملاقة (`≥1400px`).',
            'أي كلاس بيكمّل تأثيره على الشاشات الأكبر منه إلا لو كتبت كلاس تاني يغيّره.',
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
            solution: {
              html: '<div class="container py-3">\n  <div class="row g-2">\n    <div class="col-md-3"><div class="p-3 bg-dark text-white rounded">Sidebar (3)</div></div>\n    <div class="col-md-9"><div class="p-3 bg-light border rounded">Main Content (9)</div></div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which CSS layout engine powers Bootstrap 5\'s 12-column grid system?',
              difficulty: 'Easy',
              options: [
                'HTML `<table>` layout',
                'Legacy CSS `float: left`',
                'CSS Flexbox',
                'Absolute positioning',
              ],
              hintByOption: {
                0: 'HTML tables are for data, not responsive page grids.',
                1: 'Bootstrap 3 used floats, while Bootstrap 4 and 5 use Flexbox.',
                3: 'Absolute positioning removes elements from responsive document flow.',
              },
              answer: 2,
              why: 'Bootstrap\'s modern 12-column grid is built with CSS Flexbox and a mobile-first approach.',
            },
            {
              q: 'If you apply `.col-md-4` to a column with no `.col-lg-*` or `.col-xl-*` classes, which screens get the 4-column width?',
              difficulty: 'Medium',
              options: [
                'Medium screens (`≥768px`) ONLY — it resets to 12 on laptops',
                'Medium screens AND all larger tiers (`md`, `lg`, `xl`, `xxl`)',
                'Portrait mobile phones (`<576px`) ONLY',
                'No screens at all unless `.col-12` is removed',
              ],
              hintByOption: {
                0: 'Mobile-first min-width media queries cascade upward to larger screens.',
                2: 'Portrait phones below 768px fall back to 100% stacked width.',
                3: '.col-md-4 works standalone without .col-12.',
              },
              answer: 1,
              why: 'Every grid class applies at its breakpoint and all wider screens unless overridden by a larger tier.',
            },
          ],
          practicalQuestions: [
            {
              q: 'A column has `class="col-12 col-sm-6 col-lg-3"`. How many columns wide is it on a `1024px` laptop?',
              difficulty: 'Challenge',
              options: ['12 columns', '6 columns', '4 columns', '3 columns (25% width)'],
              hintByOption: {
                0: 'col-12 only applies below 576px before col-sm-6 overrides it.',
                1: 'col-sm-6 applies from 576px to 991px, then col-lg-3 takes over at ≥992px.',
                2: 'There is no col-*-4 class on this element.',
              },
              answer: 3,
              why: '1024px is ≥992px (lg), so .col-lg-3 applies (3 of 12 columns = 25%).',
            },
            {
              q: 'You want a sidebar that takes 3 columns and a main area taking the rest of the row on medium+ screens. Which pair sums cleanly to 12?',
              difficulty: 'Easy',
              options: [
                '`.col-md-3` and `.col-md-9`',
                '`.col-md-3` and `.col-md-10`',
                '`.col-md-3` and `.col-md-3`',
                '`.col-md-6` and `.col-md-8`',
              ],
              hintByOption: {
                1: '3 + 10 = 13, which exceeds 12 and wraps to a second line.',
                2: '3 + 3 = 6, leaving half the row empty.',
                3: '6 + 8 = 14, which exceeds 12 and wraps.',
              },
              answer: 0,
              why: '3 + 9 = 12, filling one complete row cleanly.',
            },
          ],
        },
        {
          title: '3. Creating 2-Column & 3-Column Responsive Layouts',
          explanation: 'Every Bootstrap grid follows a strict three-step structure: create a Container (`.container` or `.container-fluid`), add Rows (`.row`), and place Columns (`.col-*`, `.col-md-*`, `.col-lg-*`) inside the row. Using two `.col-md-6` divs builds a 2-column layout on tablets and desktops while automatically stacking vertically on phones; three `.col-lg-4` divs create a 3-column desktop/laptop grid.',
          explanation_ar: 'عشان تعمل شبكة في `Bootstrap` لازم تمشي على الترتيب ده بالظبط: 1) `Container` (`.container` أو `.container-fluid`)، 2) صفوف (`.row`)، 3) أعمدة (`.col-*`) جوه الصف. عمودين `.col-md-6` يعملوا عمودين جنب بعض من أول التابلت وتحت بعض في الموبايل، وتلات أعمدة `.col-lg-4` يعملوا 3 أعمدة في اللاب توب.',
          analogy: 'Think of a `.container` as a filing cabinet, `.row` as a drawer, and `.col-*` as folders inside the drawer—you never drop loose papers directly into the cabinet frame without a folder.',
          analogy_ar: 'الـ `.container` زي الدولاب، والـ `.row` زي الدرج، والـ `.col-*` زي الفولدرات جوه الدرج—عمرك ما بتحط الورق جوه هيكل الدرج مباشرة من غير فولدر.',
          commonMistake: 'Putting text or cards directly inside `<div class="row">` without wrapping them in `<div class="col-*">`, or putting `.col-*` directly inside `.container` without a `.row`.',
          details: [
            {
              heading: '2-Column Responsive Pattern',
              text: 'Two `<div class="col-md-6">` columns share `6 + 6 = 12` tracks on medium, large, and extra-large devices (`≥768px`). On mobile screens (`<768px`), they automatically become stacked (`2 rows, 1 column`).',
            },
            {
              heading: '3-Column Responsive Pattern',
              text: 'Three `<div class="col-lg-4">` columns share `4 + 4 + 4 = 12` tracks on laptops, desktops, and landscape tablets (`≥992px`), while stacking neatly in portrait phone/tablet modes.',
            },
          ],
          points: [
            'Step 1: `.container` or `.container-fluid` -> Step 2: `.row` -> Step 3: `.col-*` containing content.',
            '2-Column layout: Two `.col-md-6` columns (`6 + 6 = 12`) side by side at `≥768px`.',
            '3-Column layout: Three `.col-lg-4` columns (`4 + 4 + 4 = 12`) side by side at `≥992px`.',
            'Below their breakpoint, columns automatically stack vertically at `100%` width.',
          ],
          points_ar: [
            'الترتيب الإلزامي: `.container` (أو `.container-fluid`) جواه `.row` وجواه `.col-*` شايلة المحتوى.',
            'تخطيط عمودين: اتنين `.col-md-6` (`6 + 6 = 12`) جنب بعض من أول `768px`.',
            'تخطيط 3 أعمدة: تلاتة `.col-lg-4` (`4 + 4 + 4 = 12`) جنب بعض من أول `992px`.',
            'في الشاشات الأصغر من نقطة التوقف، الأعمدة بترص تحت بعض تلقائيًا بعرض `100%`.',
          ],
          syntax: '<div class="row">\n  <div class="col-lg-4">Col 1</div>\n  <div class="col-lg-4">Col 2</div>\n  <div class="col-lg-4">Col 3</div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2 mb-3">\n    <div class="col-md-6"><div class="p-3 bg-info text-white rounded">2-Col A</div></div>\n    <div class="col-md-6"><div class="p-3 bg-info text-white rounded">2-Col B</div></div>\n  </div>\n  <!-- TODO: Add another .row with 3 .col-lg-4 columns -->\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · 3-Column Row',
            prompt: 'Build a `.container` with a `.row` containing three equal `.col-lg-4` columns.',
            tasks: [
              'Create `.container` > `.row`',
              'Add 3 `.col-lg-4` columns inside the `.row`',
            ],
            checks: ['Has .container .row', 'Has 3+ .col-lg-4'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.container .row'));
              const c2 = !!(doc && doc.querySelectorAll('.row .col-lg-4').length >= 3);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Great 3-column responsive row!' : 'Make sure you have 3 .col-lg-4 elements inside .container > .row.' };
            },
            hint: 'Add three <div class="col-lg-4">...</div> inside <div class="row">.',
            solution: {
              html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">One</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">Two</div></div>\n    <div class="col-lg-4"><div class="p-3 bg-primary text-white rounded">Three</div></div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'What is the correct 3-level hierarchy for creating a Bootstrap grid layout?',
              difficulty: 'Easy',
              options: [
                '`.row` -> `.container` -> `.col-*`',
                '`.col-*` -> `.row` -> `.container`',
                '`.container` -> `.row` -> `.col-*`',
                '`.container` -> `.col-*` -> `.row`',
              ],
              hintByOption: {
                0: 'A container wraps rows, not the other way around.',
                1: 'Columns live inside rows, which live inside containers.',
                3: 'Columns must sit inside .row so negative margins and flex wrapping work.',
              },
              answer: 2,
              why: 'Containers wrap .row elements, and .row elements wrap .col-* columns holding your content.',
            },
            {
              q: 'At what viewport width do three `.col-lg-4` columns sit side by side in one horizontal row?',
              difficulty: 'Medium',
              options: [
                'At `≥992px` (small laptops, desktops, and landscape iPads)',
                'Only below `576px`',
                'At `576px` (`sm`)',
                'Only at `≥1400px`',
              ],
              hintByOption: {
                1: 'Below 992px, .col-lg-4 stacks vertically at full width.',
                2: '576px triggers .col-sm-*, not .col-lg-*.',
                3: '1400px is xxl; lg already activates at 992px.',
              },
              answer: 0,
              why: 'The lg breakpoint starts at ≥992px, placing three 4-column items across the 12-column row.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How will `<div class="row"><div class="col-md-6">A</div><div class="col-md-6">B</div></div>` render on a `390px` smartphone?',
              difficulty: 'Easy',
              options: [
                'Side by side in 2 narrow columns',
                'Stacked vertically as 2 full-width rows (A above B)',
                'Only column A displays',
                'Column B overlaps column A',
              ],
              hintByOption: {
                0: '390px is below the 768px md threshold, so columns do not sit side by side.',
                2: 'Both columns remain visible, just stacked.',
                3: 'Flexbox stacking prevents overlap.',
              },
              answer: 1,
              why: 'Below 768px, .col-md-6 stacks vertically so each column spans 100% width.',
            },
            {
              q: 'Spot the bug: `<div class="container"><div class="col-lg-4">1</div><div class="col-lg-4">2</div><div class="col-lg-4">3</div></div>` shows the 3 divs stacked vertically even on a 1400px desktop! Why?',
              difficulty: 'Medium',
              options: [
                'Missing `.row` wrapper around the `.col-lg-4` elements',
                'Missing `bootstrap.bundle.min.js`',
                '4 + 4 + 4 exceeds 12',
                '`.container` cannot hold `.col-lg-4`',
              ],
              hintByOption: {
                1: 'The grid uses pure CSS, not JavaScript.',
                2: '4 + 4 + 4 equals 12, which fits one row.',
                3: '.container holds rows, which hold .col-lg-4.',
              },
              answer: 0,
              why: 'Without a parent .row (which applies display: flex), .col-* elements behave like normal stacked block divs.',
            },
          ],
        },
        {
          title: '4. Auto-Layout Columns (.col) & Column Wrapping',
          explanation: 'Bootstrap supports automatic equal-width columns when you use `.col` without a number—for example, three `.col` divs automatically share one-third each across every device. You can also size one column (like `.col-6`) and let `.col` siblings split the remaining space. Whenever numbered columns in a single `.row` sum to more than 12, the extra columns wrap onto a new line.',
          explanation_ar: 'لو كتبت `.col` بس من غير رقم، `Bootstrap` بيقسّم المساحة بالتساوي بين الأعمدة أوتوماتيك على كل الشاشات (`auto-layout`). كمان تقدر تحدّد مقاس عمود واحد زي `.col-6` وتسيب إخواته `.col` يتقسموا الباقي بالتساوي. ولو مجموع أرقام الأعمدة في نفس الـ `.row` زاد عن `12`، الأعمدة الزيادة بتنزل سطر جديد أوتوماتيك (`Column Wrapping`).',
          analogy: 'Auto-layout `.col` is like splitting a pizza evenly among whoever sits at the table—3 friends get 1/3 each, 4 get 1/4 each. Column wrapping is like a second table opening when more than 12 seats are booked.',
          analogy_ar: 'الـ `.col` الأوتوماتيك عامل زي ما تقسّم بيتزا بالتساوي على عدد اللي قاعدين؛ وقاعدة الـ `wrapping` زي ما تفتح ترابيزة تانية أول ما العدد يعدي 12 كرسي.',
          commonMistake: 'Expecting columns totaling 14 or 24 inside one `.row` to squeeze onto one line—Bootstrap Flexbox wraps overflowing columns as a unit onto the next line.',
          details: [
            {
              heading: 'Auto-Layout & Mixed Widths',
              text: 'Plain `.col` gives equal width at every breakpoint (`xs` through `xxl`). Pair a numbered column like `.col-6` with two `.col` siblings and Flexbox automatically gives the siblings `3` columns each (`3 + 6 + 3 = 12`).',
            },
            {
              heading: 'Column Wrapping (>12 Rule)',
              text: 'For example, with `.col-md-3`, `.col-md-9`, and `.col-md-12` in one `.row` (`3 + 9 + 12 = 24 > 12`), the first two fill row 1 (`3 + 9 = 12`) and `.col-md-12` wraps onto a new line underneath.',
            },
          ],
          points: [
            '`.col` (no number): Auto equal-width columns across all 6 screen tiers.',
            'Mixed sizing: Fix one column (`.col-6`) and sibling `.col` items split the remaining space equally.',
            '`Column wrapping`: When column widths in one `.row` sum `> 12`, extra columns wrap to a new line.',
          ],
          points_ar: [
            'كلاس `.col` لوحده بيعمل أعمدة متساوية العرض تلقائيًا على كل المقاسات.',
            'تقدر تثبّت عمود برقم (`.col-6`) وتسيب باقي الإخوة بـ `.col` يتقسموا المساحة الباقية بالتساوي.',
            'قاعدة الـ `Wrapping`: لو مجموع الأعمدة في `.row` واحد عدى `12`، الزيادة بتنزل سطر جديد لوحدها.',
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
            solution: {
              html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 1</div></div>\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 2</div></div>\n    <div class="col"><div class="p-3 bg-success text-white rounded">Auto 3</div></div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'What does using `.col` without any number or breakpoint do inside a `.row`?',
              difficulty: 'Easy',
              options: [
                'Hides the column on desktops',
                'Creates equal-width auto-layout columns across all screen sizes',
                'Forces each column to always be 12 columns wide',
                'Creates a 1-pixel border around the page',
              ],
              hintByOption: {
                0: '.col remains visible at every breakpoint.',
                2: '100% width is .col-12; .col shares row space equally among siblings.',
                3: 'Grid classes control width, not borders.',
              },
              answer: 1,
              why: 'Plain .col triggers Flexbox flex-grow so all .col siblings share the row equally.',
            },
            {
              q: 'In `<div class="row"><div class="col-md-3">A</div><div class="col-md-9">B</div><div class="col-md-12">C</div></div>`, why does C move to a new line on medium screens?',
              difficulty: 'Medium',
              options: [
                'Because `3 + 9 + 12 = 24`, exceeding the 12-column row limit and triggering column wrapping',
                'Because `.col-md-12` is an invalid class',
                'Because C must be placed inside a `<footer>`',
                'Because `.col-md-3` cannot sit beside `.col-md-9`',
              ],
              hintByOption: {
                1: '.col-md-12 is completely valid.',
                2: 'Grid columns work anywhere inside .container > .row.',
                3: '3 + 9 = 12, so A and B fit together on the first line.',
              },
              answer: 0,
              why: 'A and B fill all 12 columns of line 1, so C wraps cleanly onto a second line.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `<div class="row"><div class="col">1</div><div class="col-6">2</div><div class="col">3</div></div>`, what fraction of the row does column `1` occupy?',
              difficulty: 'Medium',
              options: ['1/2 (6 of 12)', '1/3 (4 of 12)', '1/4 (3 of 12)', '1/12 (1 of 12)'],
              hintByOption: {
                0: 'Column 2 already takes 6 of 12 (half), leaving 6 columns to split.',
                1: 'Remaining 6 columns split between two .col items equals 3 each, not 4.',
                3: '24 columns would be needed for 1/12; here 6 / 2 = 3 of 12.',
              },
              answer: 2,
              why: '12 - 6 = 6 remaining columns, divided equally between columns 1 and 3 (3/12 = 1/4 each).',
            },
            {
              q: 'Four `<div class="col">` elements sit in one `.row`. What percentage width does each get?',
              difficulty: 'Easy',
              options: ['50%', '33.3%', '100%', '25%'],
              hintByOption: {
                0: '50% would be 2 columns per row.',
                1: '33.3% would be 3 columns per row.',
                2: '100% would be 1 column per row.',
              },
              answer: 3,
              why: '100% divided equally across 4 auto-layout .col items equals 25% each.',
            },
          ],
        },
        {
          title: '5. Multi-Column Responsive Grids & Nesting',
          explanation: 'Real websites often change column counts across four device categories—for instance, showing 12 cards as 1 column on phones, 2 columns on tablets, 3 on laptops, and 4 on large desktops. You can also nest a brand-new `.row` inside any existing column; inside that nested row, you get a fresh 12-column grid to subdivide content further.',
          explanation_ar: 'في المواقع الحقيقية تقدر تدمج أكتر من كلاس على نفس العمود عشان نفس الـ 12 كارت يتعرضوا عمود واحد على الموبايل، وعمودين على التابلت، و3 على اللاب، و4 على الديسكتوب! وكمان تقدر تعمل تداخل (`Nesting`) إنك تحط `.row` جديدة جوه أي عمود، والصف المتداخل ده بيكون جواه `12` عمود فرعيين من أول وجديد.',
          analogy: 'Nesting a grid is like placing a smaller divided bento box inside one compartment of a larger tray—the compartment itself still divides cleanly into 12 sub-parts.',
          analogy_ar: 'الـ `Nesting` عامل زي ما تحط علبة متقسمة 12 خانة صغيرة جوه خانة واحدة كبيرة في صينية الأكل—بتقدر تقسّم الجزء اللي جوه بمرونة كاملة.',
          commonMistake: 'Assuming a nested `.row` inside a `.col-md-8` only has 8 sub-columns—every `.row` in Bootstrap always resets to 12 columns internally.',
          details: [
            {
              heading: 'Multi-Breakpoint Gallery Pattern',
              text: 'Combine classes like `col-12 col-md-6 col-lg-4 col-xl-3` on cards: 1×12 on phones, 2×6 on tablets (`md`), 3×4 on laptops (`lg`), and 4×3 on desktops (`xl`).',
            },
            {
              heading: 'Nesting Formula',
              text: 'Place `<div class="row">` inside `<div class="col-md-8">`. Inside that nested row, the sum of sub-columns (such as `.col-6` + `.col-6`) should still equal `12` or less.',
            },
          ],
          points: [
            'Stack multiple tier classes: `col-12 col-md-6 col-lg-4 col-xl-3`.',
            '`Nesting`: Place a child `.row` inside any `.col-*` element.',
            'Inside a nested `.row`, columns still add up to `12` relative to the parent column\'s width.',
          ],
          points_ar: [
            'اجمع أكتر من مستوى على نفس العنصر: `col-12 col-md-6 col-lg-4 col-xl-3`.',
            'التداخل (`Nesting`): حط `.row` جديدة جوه أي عمود `.col-*`.',
            'جوه الـ `.row` المتداخلة، مجموع الأعمدة برضه بيتحسب على `12` بالنسبة لعرض العمود الأب.',
          ],
          syntax: '<div class="col-md-8">\n  <div class="row">\n    <div class="col-6">Sub 1</div>\n    <div class="col-6">Sub 2</div>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-md-8 p-2 bg-light border rounded">\n      Parent .col-md-8\n      <!-- TODO: Nest a .row here with two .col-6 child divs -->\n    </div>\n    <div class="col-md-4"><div class="p-3 bg-secondary text-white rounded">Sidebar .col-md-4</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Nested 12-Column Row',
            prompt: 'Inside a `.col-md-8` column, nest a new `.row` with two `.col-6` sub-columns.',
            tasks: [
              'Create `.col-md-8` inside `.row`',
              'Nest a `.row` inside `.col-md-8`',
              'Add 2 `.col-6` divs inside the nested row',
            ],
            checks: [
              'Has .col-md-8',
              'Nested .row inside .col-md-8',
              '2+ .col-6 inside nested .row',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.col-md-8'));
              const c2 = !!(doc && doc.querySelector('.col-md-8 .row'));
              const c3 = !!(doc && doc.querySelectorAll('.col-md-8 .row .col-6').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Nested grid verified!' : 'Nest a .row with two .col-6 children inside .col-md-8.' };
            },
            hint: '<div class="col-md-8"><div class="row"><div class="col-6">1</div><div class="col-6">2</div></div></div>',
            solution: {
              html: '<div class="container py-3 text-center">\n  <div class="row g-2">\n    <div class="col-md-8 p-2 bg-light border rounded">\n      <div class="row g-2">\n        <div class="col-6"><div class="p-2 bg-primary text-white rounded">Sub 1</div></div>\n        <div class="col-6"><div class="p-2 bg-primary text-white rounded">Sub 2</div></div>\n      </div>\n    </div>\n    <div class="col-md-4"><div class="p-3 bg-dark text-white rounded">Side</div></div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'If you nest a `<div class="row">` inside a `<div class="col-md-6">`, how many total sub-columns can fit across that nested row before wrapping?',
              difficulty: 'Medium',
              options: ['6 columns', '12 columns', '24 columns', '3 columns'],
              hintByOption: {
                0: 'The parent column is 6/12 of the outer row, but the inner .row resets to 12.',
                2: '24 exceeds 12 and would wrap onto a second line.',
                3: 'A nested row always provides 12 sub-columns, not 3.',
              },
              answer: 1,
              why: 'Every Bootstrap .row—including nested rows—follows the same 12-column formula.',
            },
            {
              q: 'Why do developers combine `col-12 col-md-6 col-lg-4 col-xl-3` on card items?',
              difficulty: 'Easy',
              options: [
                'To automatically adapt the number of columns per row across phone, tablet, laptop, and desktop widths',
                'To duplicate the HTML cards 4 times',
                'To disable Flexbox on tablets',
                'To force horizontal scrolling on mobile',
              ],
              hintByOption: {
                1: 'One HTML element adapts across breakpoints without duplicating markup.',
                2: 'Flexbox remains active across all breakpoints.',
                3: 'col-12 keeps mobile cards full width with zero horizontal overflow.',
              },
              answer: 0,
              why: 'Stacking breakpoint classes adapts one set of HTML cards cleanly from 1 column up to 4 columns.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How many rows and columns do 12 cards with `class="col-12 col-md-6 col-lg-4 col-xl-3"` form on a `1280px` desktop?',
              difficulty: 'Challenge',
              options: [
                '1 column × 12 rows',
                '2 columns × 6 rows',
                '4 columns × 3 rows',
                '6 columns × 2 rows',
              ],
              hintByOption: {
                0: '1 × 12 happens on mobile (<768px).',
                1: '2 × 6 happens on medium tablets (768px–991px).',
                3: 'col-xl-3 takes 3/12 per card, which fits 4 cards per row, not 6.',
              },
              answer: 2,
              why: 'At 1280px (xl ≥1200px), .col-xl-3 gives 4 columns per row (12 / 3 = 4), creating 4 columns × 3 rows.',
            },
            {
              q: 'Spot the nesting bug: Inside `.col-md-8`, a student places two `.col-6` divs directly without adding a `<div class="row">` between them. What happens?',
              difficulty: 'Medium',
              options: [
                'The two `.col-6` blocks stack vertically instead of sitting side-by-side inside `.col-md-8`',
                'Bootstrap throws a JavaScript exception',
                'They jump outside the `.container`',
                'They double in height automatically',
              ],
              hintByOption: {
                1: 'Grid bugs cause CSS layout issues, not JS exceptions.',
                2: 'They remain inside .col-md-8.',
                3: 'Height stays determined by content.',
              },
              answer: 0,
              why: 'Nested columns require a nested .row wrapper to activate Flexbox row layout.',
            },
          ],
        },
        {
          title: '6. Offsets (.offset-*) & Column Ordering (.order-*)',
          explanation: 'Bootstrap lets you shift columns to the right for alignment using `.offset-*` classes and visually rearrange column order across screen sizes using `.order-*` classes—without touching your underlying HTML markup.',
          explanation_ar: 'تقدر تزقّ الأعمدة ناحية اليمين عشان تظبط المحاذاة بكلاسات `.offset-*` (زي `.offset-md-3` أو `.offset-md-4`)، وكمان تقدر تغيّر ترتيب ظهور الأعمدة على الشاشة بكلاسات `.order-*` أو `.order-md-first` من غير ما تغير ترتيب الـ `HTML` خالص.',
          analogy: 'An `.offset-*` is like leaving empty seats to your left in a theater row; `.order-*` is like asking actors to swap places on stage at desktop width while keeping the original script order on mobile.',
          analogy_ar: 'الـ `.offset-*` زي ما تسيب كراسي فاضية على شمالك عشان تقعد في النص، والـ `.order-*` زي ما تبدّل أماكن الظهور على المسرح حسب حجم الشاشة من غير ما تعيد كتابة السيناريو (`HTML`).',
          commonMistake: 'Forgetting that `.offset-md-4` counts toward the 12-column row budget—pairing `.offset-md-4` with `.col-md-10` equals 14 and forces wrapping.',
          details: [
            {
              heading: 'Offsetting Columns (.offset-*)',
              text: 'Classes like `.offset-sm-*`, `.offset-md-*`, and `.offset-lg-*` push a column right by increasing its left margin by that number of columns. For example, `.col-md-8.offset-md-4` shifts an 8-column block over 4 empty columns (`4 + 8 = 12`), and `.col-md-6.offset-md-3` centers a 6-column block.',
            },
            {
              heading: 'Visual Reordering (.order-*)',
              text: 'Because the grid uses Flexbox, `.order-1` through `.order-5`, `.order-md-first`, and `.order-md-last` alter visual order at specific breakpoints while preserving accessible HTML reading order.',
            },
          ],
          points: [
            '`.offset-md-*`: Shifts a column right by adding left margin equal to `*` columns.',
            'Center a column: `.col-md-6.offset-md-3` (`3 + 6 + 3 = 12`).',
            '`.order-1`–`.order-5`, `.order-md-first`, `.order-md-last`: Reorder visually at chosen breakpoints without editing HTML.',
          ],
          points_ar: [
            '`.offset-md-*`: بيزق العمود لليمين بزيادة الـ `margin-left` بعدد الأعمدة المطلوب.',
            'توسيط عمود: `.col-md-6.offset-md-3` (3 فاضي شمال + 6 عمود + 3 فاضي يمين = 12).',
            '`.order-1`–`.order-5` و`.order-md-first` / `.order-md-last`: يبدّلوا الترتيب البصري على الشاشة من غير تعديل الـ `HTML`.',
          ],
          syntax: '<div class="col-md-6 offset-md-3">Centered</div>\n<div class="col-md-4 order-md-first">Shown 1st on md+</div>',
          code: {
            html: '<div class="container py-3 text-center">\n  <div class="row mb-3">\n    <div class="col-md-6 p-3 bg-primary text-white rounded">TODO: Add offset-md-3</div>\n  </div>\n  <div class="row g-2">\n    <div class="col-md-6"><div class="p-3 bg-secondary text-white rounded">HTML 1st</div></div>\n    <div class="col-md-6"><div class="p-3 bg-warning rounded">HTML 2nd (TODO: add order-md-1)</div></div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Offset & Order',
            prompt: 'Center a `.col-md-6` block using `.offset-md-3`, and add a row with at least one `.order-*` class.',
            tasks: [
              'Use `.col-md-6.offset-md-3`',
              'Use `.order-1` or `.order-md-first` on a column',
            ],
            checks: ['Has .col-md-6.offset-md-3', 'Uses .order-* class'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.col-md-6.offset-md-3'));
              const c2 = !!(doc && doc.querySelector('[class*="order-"]'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Great! Offset and Flexbox ordering verified.' : 'Add .col-md-6.offset-md-3 and an .order-* class.' };
            },
            hint: 'Use <div class="col-md-6 offset-md-3">...</div> and <div class="col-md-6 order-md-1">...</div>.',
            solution: {
              html: '<div class="container py-3 text-center">\n  <div class="row mb-3">\n    <div class="col-md-6 offset-md-3 p-3 bg-primary text-white rounded">Centered with offset-md-3</div>\n  </div>\n  <div class="row g-2">\n    <div class="col-md-6 order-md-2"><div class="p-3 bg-light border rounded">HTML 1st</div></div>\n    <div class="col-md-6 order-md-1"><div class="p-3 bg-warning rounded">HTML 2nd (Shown 1st!)</div></div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'How does Bootstrap\'s `.offset-md-4` class shift a column to the right?',
              difficulty: 'Easy',
              options: [
                'By inserting empty `<div>` spacers with JavaScript',
                'By increasing the column\'s left margin by 4 grid columns at `md` (`≥768px`) and up',
                'By floating the entire page right',
                'By shrinking the font size by 4px',
              ],
              hintByOption: {
                0: 'Offsets are pure CSS margin rules—no extra HTML divs or JS.',
                2: 'Bootstrap grid uses Flexbox and margins, not floats.',
                3: 'Offsets affect column margin position, not font size.',
              },
              answer: 1,
              why: 'Offset classes increase a column\'s left margin by the specified fraction of the 12-column grid.',
            },
            {
              q: 'Does using `.order-md-1` change the order of elements inside the HTML DOM?',
              difficulty: 'Medium',
              options: [
                'Yes, Bootstrap rewrites the HTML source file',
                'Yes, it moves tags inside DevTools Elements',
                'No — CSS Flexbox `order` only changes visual display order on screen',
                'Yes, but only on mobile screens',
              ],
              hintByOption: {
                0: 'CSS never rewrites HTML files.',
                1: 'The DOM tree order stays identical in Elements.',
                3: 'CSS order never alters DOM order on any device.',
              },
              answer: 2,
              why: 'Flexbox order changes visual presentation only; the HTML DOM order remains intact.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which class centers a `<div class="col-md-4">` horizontally inside a 12-column row on medium+ screens?',
              difficulty: 'Challenge',
              options: [
                '`.offset-md-2`',
                '`.offset-md-8`',
                '`.offset-md-4` (`4 + 4 + 4 = 12`)',
                '`.order-md-1`',
              ],
              hintByOption: {
                0: '2 + 4 = 6, leaving 6 empty columns on the right (off-center).',
                1: '8 + 4 = 12, pushing the column all the way to the right edge.',
                3: 'order rearranges siblings; it does not add left margin.',
              },
              answer: 2,
              why: 'A 4-column block needs 4 empty columns on the left (.offset-md-4) and 4 on the right to sit dead center.',
            },
            {
              q: 'Spot the wrapping bug: `<div class="row"><div class="col-md-4">A</div><div class="col-md-6 offset-md-4">B</div></div>`. What happens on medium screens?',
              difficulty: 'Medium',
              options: [
                'B wraps to a new line because `4 + 4 + 6 = 14 > 12`',
                'A and B sit side by side cleanly',
                'A disappears behind B',
                'The offset is ignored by Bootstrap',
              ],
              hintByOption: {
                1: 'A takes 4, offset adds 4, and B needs 6 — totaling 14 columns.',
                2: 'Flexbox wraps overflowing columns instead of overlapping them.',
                3: 'Offsets are always applied at their breakpoint.',
              },
              answer: 0,
              why: 'Offsets consume row space: 4 (A) + 4 (offset) + 6 (B) = 14 > 12, so B wraps onto the next row.',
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
          explanation: 'Plain HTML tables look cramped with zero borders or padding. Adding Bootstrap\'s `.table` class to `<table>` immediately gives it clean horizontal dividers and 8px default cell padding. On top of that, Bootstrap provides eight contextual color classes—like `.table-primary`, `.table-success`, `.table-danger`, `.table-warning`, and `.table-dark`—to highlight whole tables, rows, or individual cells.',
          explanation_ar: 'جداول الـ `HTML` العادية شكلها بيكون لازق في بعضه من غير مسافات أو خطوط فاصلة. مجرد ما تزوّد كلاس `.table` على تاج `<table>`، الـ `Bootstrap` بيديه فواصل أفقية مريحة ومسافة داخلية (`padding`) `8px` للخلايا. وكمان عندك كلاسات ألوان دلالية (`contextual classes`) زي `.table-primary` و`.table-success` و`.table-danger` و`.table-dark` تلوّن بيها الجدول أو صف أو خلية.',
          analogy: 'Adding `.table` is like taking raw spreadsheet numbers and turning on clean gridlines, row shading, and color-coded status rows so patterns pop out immediately.',
          analogy_ar: 'إضافة `.table` عاملة زي ما تحط بيانات جدول خام جوه شيت منسّق بخطوط فاصلة وألوان دلالية (أخضر للناجح وأحمر للتحذير) عشان العين تقرا الأرقام بسرعة.',
          commonMistake: 'Writing `.table-primary` or `.table-dark` alone on `<table>` without the base `.table` class—always include `.table` first so padding, alignment, and borders apply.',
          details: [
            {
              heading: 'Base .table & Modifiers',
              text: 'Adding `.table` gives `<table>` horizontal dividers and `8px` cell padding by default. Pair it with `.table-striped`, `.table-bordered`, or `.table-hover` for zebra stripes, full borders, or hover highlights.',
            },
            {
              heading: '8 Contextual Table Classes',
              text: 'Color tables, `<thead>`, `<tr>`, or `<td>` using `.table-primary`, `.table-secondary`, `.table-success`, `.table-danger`, `.table-warning`, `.table-info`, `.table-light`, and `.table-dark`.',
            },
          ],
          points: [
            'Base class: `<table class="table">` adds horizontal dividers and `8px` cell padding.',
            'Optional variants: `.table-striped`, `.table-bordered`, `.table-hover`.',
            'Contextual classes: `.table-primary`, `.table-secondary`, `.table-success`, `.table-danger`, `.table-warning`, `.table-info`, `.table-light`, `.table-dark`.',
          ],
          points_ar: [
            'الكلاس الأساسي `<table class="table">` بيدي فواصل أفقية ومسافة داخلية `8px` للخلايا.',
            'إضافات جاهزة: `.table-striped` للتظليل المتبادل، `.table-bordered` للحدود، و`.table-hover` عند مرور الماوس.',
            'الألوان الدلالية: `.table-primary` و`.table-success` و`.table-danger` و`.table-warning` و`.table-dark` وغيرها.',
          ],
          syntax: '<table class="table">\n  <thead class="table-dark">...</thead>\n  <tr class="table-success">...</tr>\n</table>',
          code: {
            html: '<div class="container py-3">\n  <table class="table table-bordered">\n    <thead><tr><th>Student</th><th>Score</th></tr></thead>\n    <tbody>\n      <tr><td>Sara</td><td>98%</td></tr>\n      <tr><td>Omar</td><td>95%</td></tr>\n    </tbody>\n  </table>\n  <!-- TODO: Add .table-dark on <thead> and .table-success or .table-primary on a <tr> -->\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Contextual Table',
            prompt: 'Create a `.table` with a `.table-dark` header row and at least one `.table-primary` or `.table-success` body row.',
            tasks: [
              'Add `<table class="table">`',
              'Add `.table-dark` on `<thead>` or `<tr>`',
              'Add `.table-primary` or `.table-success` on a `<tr>`',
            ],
            checks: [
              'Has table.table',
              'Has .table-dark',
              'Has .table-primary or .table-success',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('table.table'));
              const c2 = !!(doc && doc.querySelector('.table-dark'));
              const c3 = !!(doc && doc.querySelector('.table-primary, .table-success'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean contextual Bootstrap table!' : 'Check table.table, .table-dark, and .table-primary / .table-success.' };
            },
            hint: '<table class="table"><thead class="table-dark"><tr><th>Item</th></tr></thead><tbody><tr class="table-success"><td>Done</td></tr></tbody></table>',
            solution: {
              html: '<div class="container py-3">\n  <table class="table">\n    <thead class="table-dark"><tr><th>Topic</th><th>Status</th></tr></thead>\n    <tbody>\n      <tr class="table-success"><td>Grid</td><td>Complete</td></tr>\n      <tr class="table-primary"><td>Tables</td><td>Active</td></tr>\n    </tbody>\n  </table>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'What default cell padding does Bootstrap\'s `.table` class apply to table cells?',
              difficulty: 'Easy',
              options: ['`0px`', '`8px`', '`32px`', '`100px`'],
              hintByOption: {
                0: 'Plain HTML tables have ~1px/0px padding; Bootstrap .table adds generous spacing.',
                2: '32px would make table rows overly tall.',
                3: '100px is hero-section padding, not table cell padding.',
              },
              answer: 1,
              why: 'Bootstrap\'s .table class gives table cells horizontal dividers and 8px default cell padding.',
            },
            {
              q: 'Which contextual class colors a table header or row with Bootstrap\'s dark theme?',
              difficulty: 'Easy',
              options: ['`.table-black`', '`.table-shadow`', '`.table-dark`', '`.dark-row`'],
              hintByOption: {
                0: 'Bootstrap uses -dark, not -black.',
                1: '.table-shadow is not a Bootstrap contextual class.',
                3: 'Contextual table classes always start with .table-.',
              },
              answer: 2,
              why: '.table-dark applies dark background and crisp light text to tables, headers, rows, or cells.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: `<table class="table-bordered">...</table>` renders without Bootstrap\'s table spacing or full width. What is missing?',
              difficulty: 'Medium',
              options: [
                'The base `.table` class before `.table-bordered`',
                'The `bootstrap.bundle.min.js` script',
                'A `<form>` wrapper around the table',
                'The `.btn-lg` class',
              ],
              hintByOption: {
                1: 'Tables are styled with pure CSS, not JavaScript.',
                2: 'Tables do not need to be wrapped in <form>.',
                3: '.btn-lg is for buttons.',
              },
              answer: 0,
              why: 'Modifier classes like .table-bordered and .table-striped require the .table base class.',
            },
            {
              q: 'You want one failed exam row `<tr>` to stand out in red. Which class should you add to that `<tr>`?',
              difficulty: 'Easy',
              options: [
                '`class="alert-red"`',
                '`class="btn-danger"`',
                '`class="text-bg-fail"`',
                '`class="table-danger"`',
              ],
              hintByOption: {
                0: 'Alerts use .alert-danger; table rows use .table-*.',
                1: '.btn-danger styles buttons, not table rows.',
                2: '.text-bg-fail does not exist in Bootstrap.',
              },
              answer: 3,
              why: '.table-danger is Bootstrap\'s contextual red highlight class for tables, rows, and cells.',
            },
          ],
        },
        {
          title: '2. Bootstrap List Groups (.list-group)',
          explanation: 'List groups are flexible components for displaying lists of navigation links, tasks, notifications, or menu options cleanly. In its simplest form, a list group is an unordered list `<ul>` with class `.list-group` whose `<li>` items carry class `.list-group-item`. You can highlight the current item with `.active`, dim unavailable ones with `.disabled`, or color items contextually.',
          explanation_ar: 'مجموعات القوائم (`List Groups`) طريقة أنيقة جدًا لعرض قوائم المهام أو التنبيهات أو الروابط. أبسط شكل ليها إنك تدي الـ `<ul>` كلاس `.list-group` وتدي كل `<li>` جواه كلاس `.list-group-item`. وكمان تقدر تميّز العنصر المختار بكلاس `.active` أو تعطل عنصر بكلاس `.disabled`.',
          analogy: 'A `.list-group` looks like a clean smartphone settings menu—each `.list-group-item` sits in its own crisp bordered row with optional active highlighting.',
          analogy_ar: 'الـ `.list-group` شبه قائمة الإعدادات في موبايلك—كل سطر (`.list-group-item`) واخد حدود نضيفة ومسافات مريحة، والعنصر المختار منوّر بـ `.active`.',
          commonMistake: 'Applying `.list-group` without adding `.list-group-item` to every `<li>` child—the list keeps default bullet points and loses item borders.',
          details: [
            {
              heading: 'Core Structure & States',
              text: 'Wrap `<li class="list-group-item">` elements inside `<ul class="list-group">`. Add `.active` to mark the active selection with primary blue fill, or `.disabled` to gray out an unavailable item.',
            },
            {
              heading: 'Contextual & Flush Variants',
              text: 'Use `.list-group-item-success`, `.list-group-item-warning`, or `.list-group-item-danger` for status lists, or `.list-group-flush` when embedding a list group cleanly inside a `.card`.',
            },
          ],
          points: [
            'Wrapper: `<ul class="list-group">` | Items: `<li class="list-group-item">`.',
            'State classes: `.active` (highlighted current item) and `.disabled` (dimmed item).',
            'Contextual variants: `.list-group-item-primary`, `.list-group-item-success`, `.list-group-item-danger`.',
          ],
          points_ar: [
            'الغلاف الخارجي `<ul class="list-group">` وكل عنصر جواه `<li class="list-group-item">`.',
            'حالات العناصر: `.active` لتمييز العنصر الحالي و`.disabled` لتعطيله.',
            'ألوان دلالية: `.list-group-item-primary` و`.list-group-item-success` و`.list-group-item-danger`.',
          ],
          syntax: '<ul class="list-group">\n  <li class="list-group-item active">Item 1</li>\n  <li class="list-group-item">Item 2</li>\n</ul>',
          code: {
            html: '<div class="container py-3">\n  <ul class="list-group">\n    <li class="list-group-item">Lesson 1: Intro (TODO: add .active)</li>\n    <li class="list-group-item">Lesson 2: Grid System</li>\n  </ul>\n  <!-- TODO: Add a 3rd .list-group-item and mark one item .active -->\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Styled List Group',
            prompt: 'Build a `.list-group` with at least 3 `.list-group-item` elements and mark one as `.active`.',
            tasks: [
              'Create `<ul class="list-group">`',
              'Add 3+ `.list-group-item` items',
              'Add `.active` to one item',
            ],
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
            solution: {
              html: '<div class="container py-3">\n  <ul class="list-group">\n    <li class="list-group-item active">HTML5</li>\n    <li class="list-group-item">CSS3</li>\n    <li class="list-group-item">Bootstrap 5</li>\n  </ul>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which two classes create a basic Bootstrap List Group?',
              difficulty: 'Easy',
              options: [
                '`.list-group` on `<ul>` and `.list-group-item` on each `<li>`',
                '`.ul-group` on `<ul>` and `.li-item` on each `<li>`',
                '`.table` on `<ul>` and `.row` on each `<li>`',
                '`.card` on `<ul>` and `.badge` on each `<li>`',
              ],
              hintByOption: {
                1: '.ul-group and .li-item are not Bootstrap classes.',
                2: '.table and .row belong to tables and the grid system.',
                3: '.card and .badge are separate UI components.',
              },
              answer: 0,
              why: 'A Bootstrap list group pairs .list-group on the parent list with .list-group-item on each item.',
            },
            {
              q: 'What does adding `.active` to a `.list-group-item` indicate?',
              difficulty: 'Easy',
              options: [
                'Deletes the item when hovered',
                'Highlights that item as the currently active selection',
                'Turns the list into a horizontal carousel',
                'Disables clicking on the whole page',
              ],
              hintByOption: {
                0: '.active styles the item visually and never deletes HTML.',
                2: 'Carousels use .carousel, not .list-group.',
                3: 'Disabling uses .disabled, not .active.',
              },
              answer: 1,
              why: '.active visually highlights the selected list group item with Bootstrap primary color.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: `<ul class="list-group"><li>Home</li><li>About</li></ul>` still shows round bullets and no item borders. Why?',
              difficulty: 'Medium',
              options: [
                'The `<li>` elements are missing `class="list-group-item"`',
                'The `<ul>` must be a `<table>` instead',
                'Bootstrap only supports `<ol>` for list groups',
                'Missing `data-bs-toggle="list"` attribute',
              ],
              hintByOption: {
                1: 'List groups use <ul> (or <div> for linked lists), never <table>.',
                2: '<ul> is the standard wrapper for basic list groups.',
                3: 'Basic list groups need CSS classes only, no JS toggle attribute.',
              },
              answer: 0,
              why: 'Without .list-group-item on each <li>, Bootstrap leaves default list bullets and omits row borders.',
            },
            {
              q: 'Which class removes outer side borders when placing a list group edge-to-edge inside a `.card`?',
              difficulty: 'Challenge',
              options: [
                '`.list-group-empty`',
                '`.list-group-clean`',
                '`.list-group-flush`',
                '`.list-group-inline`',
              ],
              hintByOption: {
                0: '.list-group-empty does not exist.',
                1: '.list-group-clean does not exist.',
                3: 'Horizontal lists use .list-group-horizontal, not -inline.',
              },
              answer: 2,
              why: '.list-group-flush removes outer borders and rounded corners so items fit flush inside a parent .card.',
            },
          ],
        },
        {
          title: '3. Bootstrap Forms (Vertical, Horizontal & Inline)',
          explanation: 'Styling raw HTML forms manually across browsers can be tedious. Bootstrap automates spacing, rounded borders, focus glows, and alignment for `<label>`, `<input>`, `<select>`, `<textarea>`, and checkboxes using classes like `.form-label`, `.form-control`, `.form-select`, and `.form-check-input`. It supports three form layouts: Vertical (default), Horizontal, and Inline.',
          explanation_ar: 'تنسيق الفورمات (`Forms`) يدويًا بالـ `CSS` بياخد وقت ومجهود، عشان كده `Bootstrap` بيوفّرلك كلاسات جاهزة زي `.form-label` للعناوين، و`.form-control` لخانات الكتابة، و`.form-select` للقوائم المنسدلة. وعنده 3 طرق لترتيب الفورم: العمودي (`Vertical` وده الافتراضي)، والأفقي (`Horizontal`) باستخدام `Grid`، والسطر الواحد (`Inline`).',
          analogy: 'Bootstrap forms work like standardized printed application sheets—labels, text boxes, dropdowns, and buttons line up automatically instead of drifting unevenly.',
          analogy_ar: 'الفورم في `Bootstrap` عامل زي استمارة مطبوعة باحترافية: كل عنوان فوق خانته مظبوط بالمللي، ولما تضغط على أي خانة بتنور بإطار أزرق ناعم.',
          commonMistake: 'Forgetting `.form-control` on `<input>` or `<textarea>`—the field renders with narrow 1990s browser styling instead of full-width Bootstrap padding and focus rings.',
          details: [
            {
              heading: 'Core Form Control Classes',
              text: 'Use `.form-label` on `<label>`, `.form-control` on text/email/password `<input>` and `<textarea>`, `.form-select` on `<select>`, and `.form-check-input` on checkboxes/radios.',
            },
            {
              heading: 'Vertical, Horizontal & Inline Layouts',
              text: 'Vertical Form (default) stacks labels above inputs using `.mb-3` spacing. Horizontal Form pairs `.row.mb-3` with `.col-sm-3.col-form-label` and `.col-sm-9`. Inline Form aligns compact fields side-by-side via `.row.row-cols-lg-auto.g-3`.',
            },
          ],
          points: [
            '`.form-label` + `.form-control` (inputs/textareas) + `.form-select` (dropdowns).',
            '1. `Vertical Form` (default): Labels stacked above controls using `.mb-3`.',
            '2. `Horizontal Form`: Label beside input using `.row`, `.col-sm-3.col-form-label`, `.col-sm-9`.',
            '3. `Inline Form`: Compact controls in one line using `.row.row-cols-lg-auto.g-3`.',
          ],
          points_ar: [
            'الكلاسات الأساسية: `.form-label` للتسميات و`.form-control` لحقول الإدخال و`.form-select` للقوائم.',
            '1. الفورم العمودي (`Vertical Form` الافتراضي): اللابل فوق الخانة مع مسافة `.mb-3`.',
            '2. الفورم الأفقي (`Horizontal Form`): اللابل جنب الخانة باستخدام `.row` و`.col-sm-3.col-form-label` و`.col-sm-9`.',
            '3. الفورم في سطر واحد (`Inline Form`): عناصر متراصة جنب بعض بـ `.row.row-cols-lg-auto.g-3`.',
          ],
          syntax: '<div class="mb-3">\n  <label class="form-label">Email</label>\n  <input type="email" class="form-control">\n</div>',
          code: {
            html: '<div class="container py-3">\n  <form>\n    <!-- TODO: Add .mb-3 with .form-label and .form-control, plus a .btn.btn-primary submit button -->\n  </form>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Vertical Login Form',
            prompt: 'Build a Bootstrap Vertical Form with `.mb-3`, `.form-label`, `.form-control` (email + password), and a `.btn.btn-primary` button.',
            tasks: [
              'Use `.form-label` and `.form-control` inside `.mb-3`',
              'Include a `.btn.btn-primary` submit button',
            ],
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
            solution: {
              html: '<div class="container py-3">\n  <form>\n    <div class="mb-3">\n      <label class="form-label">Email</label>\n      <input type="email" class="form-control" placeholder="student@school.edu">\n    </div>\n    <div class="mb-3">\n      <label class="form-label">Password</label>\n      <input type="password" class="form-control">\n    </div>\n    <button type="submit" class="btn btn-primary">Sign In</button>\n  </form>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which three form layout types does Bootstrap provide?',
              difficulty: 'Easy',
              options: [
                'Vertical Form (default), Horizontal Form, and Inline Form',
                'Static Form, Modal Form, and Alert Form',
                'Fixed Form, Absolute Form, and Sticky Form',
                'Grid Form, Table Form, and Carousel Form',
              ],
              hintByOption: {
                1: 'Modal and alert are separate plug-in/feedback components.',
                2: 'Fixed, absolute, and sticky are CSS position values.',
                3: 'Tables and carousels are not form layout modes.',
              },
              answer: 0,
              why: 'Bootstrap supports Vertical (default), Horizontal, and Inline form layouts.',
            },
            {
              q: 'In a Bootstrap Horizontal Form, which class vertically aligns a `<label>` inside a grid `.row` alongside its input?',
              difficulty: 'Medium',
              options: [
                '`.form-control`',
                '`.btn-label`',
                '`.col-form-label`',
                '`.list-group-item`',
              ],
              hintByOption: {
                0: '.form-control goes on the <input>, not the <label>.',
                1: '.btn-label is not a Bootstrap class.',
                3: '.list-group-item is for list groups.',
              },
              answer: 2,
              why: '.col-form-label matches vertical padding so the label aligns neatly with its sibling .form-control input.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the missing class: `<label class="form-label">Name</label><input type="text">` looks tiny and cramped instead of spanning full width. What is missing on `<input>`?',
              difficulty: 'Easy',
              options: ['`.form-select`', '`.form-control`', '`.btn-primary`', '`.mb-3`'],
              hintByOption: {
                0: '.form-select is for <select> dropdowns, not text <input> elements.',
                2: '.btn-primary styles buttons.',
                3: '.mb-3 only adds bottom margin on the wrapper div.',
              },
              answer: 1,
              why: 'Adding class="form-control" styles text inputs with full width, padding, border, and focus highlight.',
            },
            {
              q: 'Why does a Bootstrap Vertical Form wrap each label + input pair inside `<div class="mb-3">`?',
              difficulty: 'Medium',
              options: [
                'To add `1rem` (`16px`) of bottom margin spacing between stacked form groups',
                'To encrypt the password automatically',
                'To convert the vertical form into a table',
                'To center the text inside the input',
              ],
              hintByOption: {
                1: 'CSS spacing utilities never encrypt data.',
                2: 'mb-3 is a margin utility, not a table class.',
                3: 'mb-3 stands for margin-bottom level 3, not text alignment.',
              },
              answer: 0,
              why: '.mb-3 is a Bootstrap margin-bottom utility that separates stacked form fields cleanly.',
            },
          ],
        },
        {
          title: '4. Buttons, Outline Variants, Sizes & Groups',
          explanation: 'Buttons trigger actions such as submitting forms, opening modals, or navigating pages. Bootstrap styles buttons consistently on `<button>`, `<a>`, and `<input>` elements using the `.btn` base class paired with semantic solid colors (`.btn-primary`, `.btn-success`, `.btn-danger`), outline variants (`.btn-outline-*`), size modifiers (`.btn-lg`, `.btn-sm`), full-width wrappers (`.d-grid`), and `.btn-group`.',
          explanation_ar: 'الأزرار (`Buttons`) أساس التفاعل في أي موقع. في `Bootstrap` بتستخدم الكلاس الأساسي `.btn` مع لون دلالي زي `.btn-primary` أو `.btn-success` أو `.btn-danger` سواء على `<button>` أو `<a>` أو `<input>`. وتقدر تعمل أزرار مفرغة (`.btn-outline-*`)، وتكبرها بـ `.btn-lg` أو تصغرها بـ `.btn-sm`، أو تلمّ كذا زرار جنب بعض في `.btn-group`.',
          analogy: 'Think of `.btn` as the shape of a traffic sign, while `.btn-primary`, `.btn-danger`, or `.btn-outline-success` paints the color and meaning—blue for go, red for delete/danger, green for confirm.',
          analogy_ar: 'كلاس `.btn` هو قالب الزرار نفسه، واللون زي `.btn-primary` أو `.btn-danger` أو `.btn-outline-success` هو اللي بيدي المعنى (أزرق للأساسي، أحمر للحذف، أخضر للتأكيد).',
          commonMistake: 'Using `.btn-block` from older Bootstrap 4 tutorials in Bootstrap 5—Bootstrap 5 replaced `.btn-block` with display utilities like wrapping buttons inside `<div class="d-grid">`.',
          details: [
            {
              heading: 'Solid, Outline & Size Variants',
              text: 'Semantic solid buttons include `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-danger`, `.btn-warning`, `.btn-info`, `.btn-light`, and `.btn-dark`. Swap `btn-` for `btn-outline-` for transparent bordered buttons, and scale with `.btn-lg` or `.btn-sm`.',
            },
            {
              heading: 'Full-Width Buttons & Button Groups',
              extra: true,
              text: 'In Bootstrap 5, wrap a button in `<div class="d-grid">` to span 100% of its parent width (older Bootstrap 4 used `.btn-block`, which was retired in v5). Group related buttons tightly using `<div class="btn-group">` and highlight the selected one with `.active`.',
            },
          ],
          points: [
            'Works best on `<button>`, `<a>`, and `<input>` with base `.btn` + color class.',
            'Solid: `.btn-primary`, `.btn-success`, `.btn-danger`, `.btn-warning`, `.btn-dark`, etc.',
            'Outline: `.btn-outline-primary`, `.btn-outline-success`, `.btn-outline-danger`, etc.',
            'Sizes & Layout: `.btn-lg`, `.btn-sm`, `<div class="d-grid">` (full-width in v5), and `<div class="btn-group">`.',
          ],
          points_ar: [
            'بيشتغل على `<button>` و`<a>` و`<input>` بالكلاس الأساسي `.btn` + كلاس اللون.',
            'الأزرار المليانة: `.btn-primary` و`.btn-success` و`.btn-danger` و`.btn-warning` و`.btn-dark`.',
            'الأزرار المفرغة (`Outline`): `.btn-outline-primary` و`.btn-outline-success` و`.btn-outline-danger`.',
            'المقاسات والتجميع: `.btn-lg` للكبير و`.btn-sm` للصغير، و`.d-grid` للعرض الكامل، و`.btn-group` لدمج الأزرار.',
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
            tasks: [
              'Add `.btn.btn-primary.btn-lg`',
              'Add `.btn.btn-outline-danger.btn-sm`',
              'Add `.btn-group` with 2+ `.btn` buttons',
            ],
            checks: [
              'Has .btn-primary.btn-lg',
              'Has .btn-outline-danger.btn-sm',
              'Has .btn-group with 2+ .btn',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.btn.btn-primary.btn-lg'));
              const c2 = !!(doc && doc.querySelector('.btn.btn-outline-danger.btn-sm'));
              const c3 = !!(doc && doc.querySelectorAll('.btn-group .btn').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome button styling!' : 'Check all three button requirements.' };
            },
            hint: 'Add both standalone buttons and <div class="btn-group"><button class="btn btn-secondary">1</button><button class="btn btn-secondary">2</button></div>.',
            solution: {
              html: '<div class="container py-3">\n  <button class="btn btn-primary btn-lg">Save</button>\n  <button class="btn btn-outline-danger btn-sm">Delete</button>\n  <div class="btn-group ms-2">\n    <button class="btn btn-dark active">Left</button>\n    <button class="btn btn-dark">Right</button>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which classes create a small red outline button in Bootstrap 5?',
              difficulty: 'Easy',
              options: [
                '`.btn .btn-danger .btn-lg`',
                '`.btn .btn-outline-danger .btn-sm`',
                '`.outline-red .small-btn`',
                '`.table-danger .btn-sm`',
              ],
              hintByOption: {
                0: '.btn-danger is solid (not outline) and .btn-lg makes it large.',
                2: '.outline-red and .small-btn are not Bootstrap classes.',
                3: '.table-danger is for tables, not buttons.',
              },
              answer: 1,
              why: 'Combine .btn with .btn-outline-danger (red border) and .btn-sm (small size).',
            },
            {
              q: 'How do you connect multiple buttons side-by-side into one joined toolbar with no gaps between them?',
              difficulty: 'Medium',
              options: [
                'Wrap them in `<div class="btn-group">`',
                'Wrap them in `<table class="table">`',
                'Add `.offset-md-3` to every button',
                'Use `<ul class="list-group">`',
              ],
              hintByOption: {
                1: 'Tables are for tabular data, not joined button toolbars.',
                2: 'Offsets push grid columns right.',
                3: 'List groups render vertical stacked lists.',
              },
              answer: 0,
              why: 'Wrapping .btn elements inside <div class="btn-group"> joins them into one cohesive bar.',
            },
          ],
          practicalQuestions: [
            {
              q: 'You want an `<a href="signup.html">` link to look like a large green button. Which markup is right?',
              difficulty: 'Easy',
              options: [
                '`<a href="signup.html" class="alert alert-success">Sign Up</a>`',
                '`<a href="signup.html" class="badge bg-success">Sign Up</a>`',
                '`<a href="signup.html" class="btn btn-success btn-lg">Sign Up</a>`',
                '`<a href="signup.html" class="form-control">Sign Up</a>`',
              ],
              hintByOption: {
                0: '.alert creates a static alert box, not a button.',
                1: '.badge creates a tiny inline label, not a large button.',
                3: '.form-control styles form input fields.',
              },
              answer: 2,
              why: 'Bootstrap button classes (.btn .btn-success .btn-lg) apply cleanly to <a> tags as well as <button>.',
            },
            {
              q: 'In Bootstrap 5, how do you make a button stretch across the full 100% width of its parent container?',
              difficulty: 'Challenge',
              options: [
                'Wrap the `.btn` inside `<div class="d-grid">`',
                'Add `.btn-100` to the button',
                'Place the button inside `<small>`',
                'Add `.img-fluid` to the button',
              ],
              hintByOption: {
                1: '.btn-100 is not a Bootstrap class.',
                2: '<small> shrinks text inside headings.',
                3: '.img-fluid makes images responsive, not buttons full-width.',
              },
              answer: 0,
              why: 'Bootstrap 5 uses display/gap utility wrappers like <div class="d-grid"> to create full-width block buttons.',
            },
          ],
        },
        {
          title: '5. Responsive Images (.img-fluid) & Cards (.card)',
          explanation: 'Images and Cards work hand-in-hand in modern UI design. Adding `.img-fluid` to `<img>` applies `max-width: 100%; height: auto;` so images never overflow narrow mobile screens. Bootstrap Cards (`.card`) provide a flexible, bordered container with `.card-header`, `.card-img-top`, `.card-body`, `.card-title`, `.card-text`, and `.card-footer`.',
          explanation_ar: 'الصور والكروت (`Cards`) هم أساس تصميم صفحات العرض والمنتجات. كلاس `.img-fluid` على أي صورة بيطبق `max-width: 100%` و`height: auto` عشان الصورة تصغر وتكبر بنعومة من غير ما تبوّظ عرض الموبايل. أما الكارت (`.card`) فبيجمعلك صورة وعنوان ونص وزرار جوه برواز مرتب باستخدام `.card-body` و`.card-title` و`.card-text`.',
          analogy: 'A Bootstrap `.card` is like a trading card or product tile—a neat frame holding a top image, a bold title, a short description, and an action button.',
          analogy_ar: 'الـ `.card` في `Bootstrap` عامل زي كارت منتج أو بوست في سوشيال ميديا: صورة فوق، عنوان تقيل، سطرين وصف، وزرار في الآخر جوه إطار واحد.',
          commonMistake: 'Putting card text directly inside `<div class="card">` without wrapping it in `<div class="card-body">`—the text touches the outer card border with zero padding.',
          details: [
            {
              heading: 'Responsive Images & Shapes',
              text: '`.img-fluid` scales images proportionally inside any parent column. You can also round corners with `.rounded`, create circular avatars with `.rounded-circle`, or frame photos with `.img-thumbnail`.',
            },
            {
              heading: 'Card Structure & Media Layout',
              text: 'Wrap card content in `.card` > `.card-body` (with `.card-title` and `.card-text`), plus optional `.card-header`, `.card-footer`, and `.card-img-top`. Note: Bootstrap 5 discontinued the old Media Object class—build side-by-side image+text blocks using Flexbox utilities (`d-flex`, `me-3`) instead.',
            },
          ],
          points: [
            '`.img-fluid`: Applies `max-width: 100%; height: auto;` so images scale cleanly.',
            'Image utilities: `.rounded`, `.rounded-circle`, `.img-thumbnail`.',
            '`.card` structure: `.card-header`, `.card-img-top`, `.card-body` (`.card-title`, `.card-text`), `.card-footer`.',
            'Media Object discontinued in Bootstrap 5 — use `d-flex` + spacing utilities instead.',
          ],
          points_ar: [
            '`.img-fluid`: بيطبّق `max-width: 100%` و`height: auto` عشان الصورة تفضل متجاوبة جوه العمود.',
            'أشكال الصور: `.rounded` للحواف الدائرية، `.rounded-circle` للصورة الدايرة، و`.img-thumbnail`.',
            'هيكل الكارت (`.card`): `.card-header` و`.card-img-top` و`.card-body` (وجواه `.card-title` و`.card-text`) و`.card-footer`.',
            'تم إيقاف `Media Object` في `Bootstrap 5` واستبدالها بأدوات `d-flex` والمسافات.',
          ],
          syntax: '<div class="card" style="width: 18rem;">\n  <img src="..." class="card-img-top img-fluid">\n  <div class="card-body">\n    <h5 class="card-title">Title</h5>\n    <p class="card-text">Details</p>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="card" style="max-width: 22rem;">\n    <div class="card-body">\n      <h5 class="card-title">Bootstrap Cards</h5>\n      <!-- TODO: Add <p class="card-text"> and <a class="btn btn-primary"> -->\n    </div>\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Build a Bootstrap Card',
            prompt: 'Create a `.card` with a `.card-body`, a `.card-title`, a `.card-text`, and a `.btn.btn-primary` link/button inside.',
            tasks: [
              'Add `.card` > `.card-body`',
              'Add `.card-title` and `.card-text`',
              'Add `.btn.btn-primary`',
            ],
            checks: [
              'Has .card > .card-body',
              'Has .card-title & .card-text',
              'Has .btn.btn-primary',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.card .card-body'));
              const c2 = !!(doc && doc.querySelector('.card .card-title') && doc.querySelector('.card .card-text'));
              const c3 = !!(doc && doc.querySelector('.card .btn.btn-primary'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean Bootstrap Card built!' : 'Ensure .card > .card-body contains .card-title, .card-text, and .btn.btn-primary.' };
            },
            hint: '<div class="card"><div class="card-body"><h5 class="card-title">...</h5><p class="card-text">...</p><a class="btn btn-primary">Go</a></div></div>',
            solution: {
              html: '<div class="container py-3">\n  <div class="card" style="max-width: 22rem;">\n    <div class="card-body">\n      <h5 class="card-title">Web Design Card</h5>\n      <p class="card-text">Flexible content container in Bootstrap 5.</p>\n      <a href="#" class="btn btn-primary">Read More</a>\n    </div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which two CSS properties does Bootstrap\'s `.img-fluid` apply to make an image responsive?',
              difficulty: 'Easy',
              options: [
                '`width: 100vw; height: 100vh;`',
                '`max-width: 100%; height: auto;`',
                '`display: flex; flex-wrap: wrap;`',
                '`border-radius: 50%;`',
              ],
              hintByOption: {
                0: '100vw/100vh would stretch images to fill the whole screen and distort proportions.',
                2: 'display: flex belongs to flex containers, not .img-fluid.',
                3: 'border-radius: 50% is .rounded-circle, not .img-fluid.',
              },
              answer: 1,
              why: '.img-fluid sets max-width: 100% and height: auto so images shrink to fit containers without distortion.',
            },
            {
              q: 'What happened to the old Bootstrap Media Object component in Bootstrap 5?',
              difficulty: 'Medium',
              options: [
                'It was discontinued in Bootstrap 5; developers use Flexbox and spacing utilities (`d-flex`) instead',
                'It became mandatory inside every `<table>`',
                'It was renamed `.carousel-media`',
                'It requires jQuery 2.0',
              ],
              hintByOption: {
                1: 'Media objects were never part of tables.',
                2: 'Carousels are slideshows, not media-object replacements.',
                3: 'Bootstrap 5 removed jQuery completely.',
              },
              answer: 0,
              why: 'Bootstrap 5 retired the Media Object class because Flexbox utilities (d-flex) handle image+text layouts more flexibly.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the missing wrapper: `<div class="card"><h5 class="card-title">Title</h5><p class="card-text">Info</p></div>` has text pressed right against the card border! What is missing?',
              difficulty: 'Easy',
              options: [
                'A `<div class="card-body">` wrapping the title and paragraph',
                'A `<div class="modal-dialog">` wrapper',
                'The `.table-bordered` class',
                'The `.img-fluid` class on the `<h5>`',
              ],
              hintByOption: {
                1: '.modal-dialog is for popup modals.',
                2: '.table-bordered is for tables.',
                3: '.img-fluid is for <img> tags.',
              },
              answer: 0,
              why: '.card-body provides the internal padding that gives .card-title and .card-text breathing room.',
            },
            {
              q: 'Which class turns a square user profile `<img>` into a perfect circle in Bootstrap?',
              difficulty: 'Medium',
              options: ['`.img-fluid`', '`.card-img-top`', '`.rounded-circle`', '`.text-center`'],
              hintByOption: {
                0: '.img-fluid scales width responsively without making the image circular.',
                1: '.card-img-top only rounds the top corners inside a card.',
                3: '.text-center aligns inline content horizontally.',
              },
              answer: 2,
              why: '.rounded-circle sets border-radius: 50%, turning a square image into a circle.',
            },
          ],
        },
        {
          title: '6. Navbar, Badges & Alert Messages',
          explanation: 'Bootstrap\'s `.navbar` builds responsive site headers that automatically collapse into a toggle menu on small phones and expand horizontally on laptops and desktops. Alongside navbars, `.badge` adds inline status counters or tags, and `.alert` provides eight contextual notification boxes (with optional `.alert-dismissible` close buttons).',
          explanation_ar: 'شريط التنقل (`.navbar`) بيعمل هيدر متجاوب بيضمّ اللينكات في زرار قائمة على الموبايل ويتفرد أفقيًا على اللاب توب. ومعاه عندنا الشارات (`.badge`) لإظهار الأرقام والحالات زي `New`، ورسائل التنبيه (`.alert`) بـ 8 ألوان مختلفة للنجاح والتحذير والخطأ مع إمكانية قفل الرسالة بزرار `×`.',
          analogy: 'Think of `.navbar` as a store\'s reception sign, `.badge` as the little red notification dot showing unread counts, and `.alert` as an announcement banner pinned across the top of the board.',
          analogy_ar: 'الـ `.navbar` زي يافطة المحل وأقسامه، والـ `.badge` زي علامة العدد الحمراء فوق الإشعارات، والـ `.alert` زي إعلان مهم متعلّق في وش الشاشة.',
          commonMistake: 'Putting a huge raw `<img>` logo inside `.navbar-brand` without setting its `height`—Bootstrap notes that navbar logo images must have an explicit height set manually so they fit cleanly inside the bar.',
          details: [
            {
              heading: 'Responsive Navbars & Logos',
              text: 'Navbars are fluid by default (`navbar-expand-lg`). Use `.navbar-brand` for your site name or logo image (remember to set an explicit height on logo `<img>` elements so they do not stretch the navbar vertically).',
            },
            {
              heading: 'Badges & 8 Alert Variants',
              text: 'Combine `.badge` with background colors (`.bg-primary`, `.bg-success`, `.bg-danger`, `.rounded-pill`). For important messages, Bootstrap provides 8 alert styles (`.alert-success`, `.alert-danger`, `.alert-warning`, `.alert-info`, etc.) and supports `.alert-dismissible` with `.btn-close` (`data-bs-dismiss="alert"`).',
            },
          ],
          points: [
            '`.navbar`: Collapses on small screens and expands horizontally on larger viewports.',
            'Navbar logos: Put logo `<img>` inside `.navbar-brand` and set its height manually.',
            '`.badge`: Inline tags/counters using `.bg-primary`, `.bg-success`, `.rounded-pill`.',
            '`.alert`: 8 contextual alert styles + optional `.alert-dismissible` with `<button class="btn-close" data-bs-dismiss="alert">`.',
          ],
          points_ar: [
            '`.navbar`: بيتلمّ على الشاشات الصغيرة وبيتفرد أفقيًا على الشاشات الكبيرة.',
            'لوجو الـ `Navbar`: لو حطيت صورة `<img>` جوه `.navbar-brand` لازم تحدد لها ارتفاع (`height`) يدويًا.',
            '`.badge`: شارات صغيرة مع `.bg-primary` أو `.bg-success` أو `.rounded-pill`.',
            '`.alert`: 8 ألوان تنبيه مختلفة، ومع `.alert-dismissible` وزرار `.btn-close` يقدر المستخدم يقفلها.',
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
            tasks: [
              'Add `.navbar` with `.navbar-brand` and `.badge`',
              'Add `.alert.alert-warning.alert-dismissible` with `.btn-close`',
            ],
            checks: [
              'Has .navbar .navbar-brand .badge',
              'Has .alert-warning.alert-dismissible',
              'Has .btn-close',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.navbar .navbar-brand') && doc.querySelector('.badge'));
              const c2 = !!(doc && doc.querySelector('.alert.alert-warning.alert-dismissible'));
              const c3 = !!(doc && doc.querySelector('.alert .btn-close'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great! Try clicking the × close button on your alert!' : 'Check .navbar/.badge, .alert-warning.alert-dismissible, and .btn-close.' };
            },
            hint: 'Add <nav class="navbar bg-dark navbar-dark"><div class="container"><a class="navbar-brand">Brand <span class="badge bg-primary">1</span></a></div></nav> and a dismissible alert.',
            solution: {
              html: '<nav class="navbar navbar-dark bg-dark mb-3">\n  <div class="container">\n    <a class="navbar-brand" href="#">Portal <span class="badge bg-info text-dark">New</span></a>\n  </div>\n</nav>\n<div class="container">\n  <div class="alert alert-warning alert-dismissible fade show">\n    Check your work before submitting!\n    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'How does Bootstrap\'s responsive `.navbar` behave on small mobile viewports compared to desktops?',
              difficulty: 'Easy',
              options: [
                'It collapses on small screens (expanding on toggle click) and renders horizontally on larger screens',
                'It deletes all links on mobile phones',
                'It turns into a 4-column table',
                'It stays 1200px wide causing horizontal scroll',
              ],
              hintByOption: {
                1: 'Links remain accessible inside the collapsed mobile menu.',
                2: 'Navbars use flex lists, never tables.',
                3: 'Navbars adapt responsively without horizontal overflow.',
              },
              answer: 0,
              why: 'Responsive navbars collapse on small viewports and display horizontally at their expand breakpoint.',
            },
            {
              q: 'When adding a logo `<img>` inside `.navbar-brand`, what must the developer manually configure?',
              difficulty: 'Medium',
              options: [
                'The `data-bs-ride="carousel"` attribute',
                'The logo image height so it fits properly inside the navbar',
                'A `<table class="table">` around the image',
                'A `modal-footer` wrapper',
              ],
              hintByOption: {
                0: 'data-bs-ride is for Carousel slideshows.',
                2: 'Logo images sit inside <a class="navbar-brand">, not tables.',
                3: 'modal-footer belongs to Modal dialogs.',
              },
              answer: 1,
              why: 'Bootstrap notes you must set a logo image\'s height manually so it sizes properly inside the navbar.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which classes create a dismissible yellow warning banner with a close (`×`) button?',
              difficulty: 'Medium',
              options: [
                '`.badge .bg-warning` with `.btn-sm`',
                '`.alert .alert-success` without any button',
                '`.alert .alert-warning .alert-dismissible` containing `<button class="btn-close" data-bs-dismiss="alert">`',
                '`.card .card-warning` with `.dropdown-toggle`',
              ],
              hintByOption: {
                0: 'Badges are inline labels, not dismissible alert banners.',
                1: '.alert-success is green and lacks a dismiss button.',
                3: '.card-warning and .dropdown-toggle do not create dismissible alerts.',
              },
              answer: 2,
              why: '.alert-warning colors the alert yellow, .alert-dismissible adds close padding, and data-bs-dismiss="alert" closes it.',
            },
            {
              q: 'How do you display an inline pill counter showing `5` next to a heading `Inbox`?',
              difficulty: 'Easy',
              options: [
                '`<h4>Inbox <span class="table-primary">5</span></h4>`',
                '`<h4>Inbox <span class="col-5">5</span></h4>`',
                '`<h4>Inbox <span class="modal-body">5</span></h4>`',
                '`<h4>Inbox <span class="badge bg-danger rounded-pill">5</span></h4>`',
              ],
              hintByOption: {
                0: '.table-primary styles table cells.',
                1: '.col-5 is a grid column class.',
                2: '.modal-body is for dialog popups.',
              },
              answer: 3,
              why: '.badge with a background color (.bg-danger) and .rounded-pill creates a pill-shaped inline counter.',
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
          explanation: 'Bootstrap\'s optional JavaScript plug-ins bring interactive components like modals, dropdowns, tooltips, accordions, and carousels to life. With `bootstrap.bundle.min.js` (which includes `Popper`), you can activate most plug-ins without writing a single line of JavaScript by using Bootstrap\'s **Data API** (`data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`) directly in HTML.',
          explanation_ar: 'إضافات الجافاسكريبت (`Bootstrap Plug-ins`) هي اللي بتدي الروح والحركة لعناصر زي الـ `Modal` والـ `Dropdown` والـ `Accordion` والـ `Carousel`. ملف `bootstrap.bundle.min.js` بيجي معاه `Popper`، والأجمل إنك تقدر تشغّل أغلب الإضافات دي من غير ما تكتب سطر `JavaScript` واحد عن طريق الـ `Data API` باستخدام خصائص `HTML` زي `data-bs-toggle` و`data-bs-target`.',
          analogy: 'Think of the Data API like smart TV remote buttons printed right on your HTML tags—when a user clicks, Bootstrap\'s JS + Popper read `data-bs-toggle` and `data-bs-target` and perform the animation automatically.',
          analogy_ar: 'الـ `Data API` عامل زي أزرار ريموت مدمجة جوه تاجات الـ `HTML` نفسها—أول ما المستخدم يضغط، `Bootstrap JS` و`Popper` بيقروا `data-bs-toggle` و`data-bs-target` ويشغّلوا التفاعل أوتوماتيك.',
          commonMistake: 'Writing a typo in `data-bs-target="#myId"` (forgetting the `#` or mismatching the target element\'s `id`)—clicking the button does nothing because Bootstrap cannot find the target element.',
          details: [
            {
              heading: 'Data API & Popper Bundle',
              text: 'Add `data-bs-toggle` (plug-in type like `modal`, `dropdown`, `collapse`) and `data-bs-target="#id"` to any trigger button. `Popper` inside `bootstrap.bundle.min.js` handles dynamic screen positioning for dropdowns, tooltips, and popovers.',
            },
            {
              heading: 'Framework Compatibility (React / Vue / Angular)',
              text: 'While Bootstrap CSS works anywhere, Bootstrap\'s JavaScript plug-ins modify the DOM directly and are NOT fully compatible with JavaScript frameworks like React, Vue, or Angular that manage their own virtual DOM.',
            },
          ],
          points: [
            '`Data API`: Activate plug-ins directly in HTML via `data-bs-toggle` and `data-bs-target` (no JS needed).',
            '`Popper`: Bundled inside `bootstrap.bundle.min.js` for positioning dropdowns, popovers, and tooltips.',
            '`DOM warning`: Bootstrap JS is NOT fully compatible with React, Vue, or Angular because both want full DOM control.',
          ],
          points_ar: [
            'الـ `Data API`: شغّل الإضافات مباشرة من الـ `HTML` بـ `data-bs-toggle` و`data-bs-target` من غير كتابة `JS`.',
            '`Popper`: مدمج جوه `bootstrap.bundle.min.js` عشان يحسب مكان الـ `dropdowns` والـ `tooltips` بدقة.',
            'ملاحظة مهمة: `Bootstrap JS` مش متوافق بالكامل مع `React` أو `Vue` أو `Angular` عشان كلهم بيتحكموا في الـ `DOM` مباشرة.',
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
            tasks: [
              'Button has `data-bs-toggle="collapse"` and `data-bs-target="#apiNote"`',
              'Div has `id="apiNote"` and class `collapse`',
            ],
            checks: ['Trigger button valid', 'Has #apiNote.collapse'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('[data-bs-toggle="collapse"][data-bs-target="#apiNote"]'));
              const c2 = !!(doc && doc.querySelector('#apiNote.collapse'));
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Data API toggle works! Click the button in the preview.' : 'Check data-bs-toggle, data-bs-target="#apiNote", and #apiNote.collapse.' };
            },
            hint: '<button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#apiNote">Toggle</button><div id="apiNote" class="collapse">Hello</div>',
            solution: {
              html: '<div class="container py-3">\n  <button class="btn btn-info" data-bs-toggle="collapse" data-bs-target="#apiNote">Read Note</button>\n  <div id="apiNote" class="collapse mt-2"><div class="card card-body">Bootstrap Data API requires zero custom JS!</div></div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'How does Bootstrap\'s Data API let you trigger plug-ins without writing custom JavaScript?',
              difficulty: 'Easy',
              options: [
                'By adding `data-bs-*` attributes such as `data-bs-toggle` and `data-bs-target` in HTML',
                'By renaming `.html` files to `.bs`',
                'By placing CSS rules inside `<title>`',
                'By installing jQuery 1.0',
              ],
              hintByOption: {
                1: 'Pages always stay .html.',
                2: '<title> only holds the browser tab name.',
                3: 'Bootstrap 5 runs without jQuery.',
              },
              answer: 0,
              why: 'The Data API uses HTML data attributes (data-bs-toggle, data-bs-target) to wire plug-ins automatically.',
            },
            {
              q: 'True or False: Bootstrap\'s JavaScript plug-ins are fully compatible out-of-the-box with React, Vue, and Angular.',
              difficulty: 'Medium',
              options: [
                'True — Bootstrap JS integrates natively with React\'s virtual DOM',
                'False — Bootstrap CSS works everywhere, but Bootstrap JS mutates the DOM directly and conflicts with React/Vue/Angular',
                'True — React requires `bootstrap.bundle.min.js` to compile JSX',
                'False — Bootstrap has no CSS or JS at all',
              ],
              hintByOption: {
                0: 'React, Vue, and Angular assume full ownership of the DOM.',
                2: 'JSX compilation is unrelated to Bootstrap.',
                3: 'Bootstrap includes both CSS and optional JS plug-ins.',
              },
              answer: 1,
              why: 'The textbook explicitly notes Bootstrap JS is not fully compatible with React, Vue, and Angular because they assume full control of the DOM.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: `<button data-bs-toggle="collapse" data-bs-target="apiNote">Toggle</button><div id="apiNote" class="collapse">Hi</div>`. Clicking does nothing—why?',
              difficulty: 'Medium',
              options: [
                '`data-bs-target` is missing the `#` ID selector prefix (`data-bs-target="#apiNote"`)',
                'Buttons cannot toggle `<div>` elements',
                '`class="collapse"` must be `class="modal"`',
                'The `<button>` needs `type="submit"`',
              ],
              hintByOption: {
                1: 'Buttons toggle collapsible divs cleanly once the target selector matches.',
                2: 'Collapse panels use .collapse, not .modal.',
                3: 'type="submit" submits forms rather than toggling collapse.',
              },
              answer: 0,
              why: 'data-bs-target expects a CSS selector, so targeting an id requires the # prefix (#apiNote).',
            },
            {
              q: 'Why does `<button data-bs-toggle="dropdown">` require `bootstrap.bundle.min.js` instead of `bootstrap.min.js` alone?',
              difficulty: 'Challenge',
              options: [
                'Because `bootstrap.bundle.min.js` includes `Popper`, which dropdowns need for menu positioning',
                'Because `bootstrap.min.js` contains CSS only',
                'Because `bundle` adds SQL database support',
                'Because buttons only work inside `<nav>` with bundle',
              ],
              hintByOption: {
                1: 'bootstrap.min.js is JS without Popper; CSS is bootstrap.min.css.',
                2: 'Bootstrap is strictly front-end.',
                3: 'Dropdowns work anywhere on the page.',
              },
              answer: 0,
              why: 'Dropdowns, tooltips, and popovers rely on Popper, which is already packaged inside bootstrap.bundle.min.js.',
            },
          ],
        },
        {
          title: '2. Bootstrap Modals (.modal)',
          explanation: 'A Modal is a dialog box or popup window layered above your webpage to display urgent information or request user confirmation before critical actions—such as saving changes, deleting data, or warning about a session timeout. Bootstrap modals follow a clean nested structure with a header, body, and footer.',
          explanation_ar: 'الـ `Modal` هو نافذة حوارية منبثقة (`dialog box` / `popup`) بتطلع فوق الصفحة عشان تعرض تنبيه مهم أو تاخد تأكيد من المستخدم قبل خطوة حساسة زي الحفظ أو الحذف. تركيبها ثابت ومرتب: `.modal` جواها `.modal-dialog` جواها `.modal-content` متقسمة لـ `.modal-header` و`.modal-body` و`.modal-footer`.',
          analogy: 'A Modal is like a polite confirmation counter popping up in front of your desk: "Are you sure you want to delete this file?"—you confirm or cancel before continuing.',
          analogy_ar: 'الـ `Modal` عامل زي شباك تأكيد بيظهر قدّامك في لعبة أو تطبيق يسألك: "متأكد إنك عايز تحفظ أو تمسح؟" فتختار موافق أو إلغاء قبل ما تكمل.',
          commonMistake: 'Leaving out `.modal-dialog` or `.modal-content` and putting `.modal-header` directly inside `.modal`—the popup sizing, centering, and white dialog card break.',
          watchOut: 'Always keep `.btn-close` paired with `aria-label="Close"` and include `bootstrap.bundle.min.js` so Escape key and focus trapping work out of the box inside Bootstrap modals.',
          quickRef: [
            ['`data-bs-toggle="modal"`', 'Links trigger button to Modal Data API', '`<button data-bs-toggle="modal">`'],
            ['`data-bs-target="#id"`', 'Selects which `.modal` element ID opens', '`data-bs-target="#loginModal"`'],
            ['`data-bs-dismiss="modal"`', 'Closes open modal cleanly without custom JS', '`<button class="btn-close" data-bs-dismiss="modal">`'],
          ],
          details: [
            {
              heading: 'Modal DOM Hierarchy',
              text: 'Nest four layers carefully: `<div class="modal fade" id="myModal">` -> `<div class="modal-dialog">` -> `<div class="modal-content">`, which holds `.modal-header` (title + `.btn-close`), `.modal-body` (message/form), and `.modal-footer` (action buttons).',
            },
            {
              heading: 'Opening & Closing via Data API',
              text: 'Open a modal using `<button data-bs-toggle="modal" data-bs-target="#myModal">` and close it with `data-bs-dismiss="modal"` on the header close icon or Cancel button—zero custom JavaScript needed.',
            },
          ],
          points: [
            'Used for important warnings, session timeouts, or final confirmation dialogs.',
            'Nesting: `.modal.fade` -> `.modal-dialog` -> `.modal-content`.',
            'Inside `.modal-content`: `.modal-header`, `.modal-body`, and `.modal-footer`.',
            'Trigger with `data-bs-toggle="modal"` + `data-bs-target="#id"`; close with `data-bs-dismiss="modal"`.',
          ],
          points_ar: [
            'بيستخدم للتنبيهات المهمة أو تأكيد الحفظ والحذف قبل التنفيذ.',
            'الهيكل المتداخل: `.modal.fade` -> `.modal-dialog` -> `.modal-content`.',
            'أقسام المحتوى: `.modal-header` (العنوان وزر القفل)، `.modal-body` (المحتوى)، و`.modal-footer` (أزرار الإجراء).',
            'الفتح بـ `data-bs-toggle="modal"` و`data-bs-target="#id"`، والقفل بـ `data-bs-dismiss="modal"`.',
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
            tasks: [
              'Add trigger button with `data-bs-toggle="modal"` and `data-bs-target="#myModal"`',
              'Add `#myModal.modal` > `.modal-dialog` > `.modal-content`',
              'Include `.modal-header`, `.modal-body`, and `.modal-footer`',
            ],
            checks: [
              'Trigger button valid',
              '.modal-dialog > .modal-content',
              'Header, body & footer',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('[data-bs-toggle="modal"][data-bs-target="#myModal"]'));
              const c2 = !!(doc && doc.querySelector('#myModal.modal .modal-dialog .modal-content'));
              const c3 = !!(doc && doc.querySelector('#myModal .modal-header') && doc.querySelector('#myModal .modal-body') && doc.querySelector('#myModal .modal-footer'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Click your button in the preview to launch the Modal!' : 'Check #myModal structure and trigger attributes.' };
            },
            hint: 'Wrap .modal-header, .modal-body, and .modal-footer inside .modal-content inside .modal-dialog inside #myModal.modal.',
            solution: {
              html: '<div class="container py-3">\n  <button class="btn btn-success" data-bs-toggle="modal" data-bs-target="#myModal">Launch Modal</button>\n  <div class="modal fade" id="myModal" tabindex="-1">\n    <div class="modal-dialog">\n      <div class="modal-content">\n        <div class="modal-header"><h5 class="modal-title">Hello Modal</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>\n        <div class="modal-body">Important message inside dialog!</div>\n        <div class="modal-footer"><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button></div>\n      </div>\n    </div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'True or False: Bootstrap Modals can ONLY be opened by writing custom JavaScript event listeners.',
              difficulty: 'Easy',
              options: [
                'True — HTML attributes cannot open modals',
                'True — modals require React hooks',
                'False — Modals open directly via HTML Data API attributes (`data-bs-toggle="modal"` and `data-bs-target`)',
                'False — Modals open automatically with `<alert>`',
              ],
              hintByOption: {
                0: 'Bootstrap\'s Data API opens modals directly from HTML attributes.',
                1: 'Bootstrap modals need zero React or custom JS.',
                3: 'Alerts (.alert) are inline banners, not modal popups.',
              },
              answer: 2,
              why: 'You can trigger any Bootstrap Modal purely with data-bs-toggle="modal" and data-bs-target="#modalId".',
            },
            {
              q: 'What is the main difference between a Bootstrap `.alert` and a Bootstrap `.modal`?',
              difficulty: 'Medium',
              options: [
                'An `.alert` is an inline page banner; a `.modal` is an overlay dialog popup prompting the user before moving on',
                '`.alert` requires JavaScript while `.modal` uses HTML tables',
                'They are identical names for the exact same class',
                '`.modal` can only display images, never text or buttons',
              ],
              hintByOption: {
                1: 'Basic .alert banners work in pure CSS; .modal uses BS JS + overlay dialog markup.',
                2: 'Alerts and modals serve distinct UI roles.',
                3: 'Modals commonly display titles, confirmation text, forms, and action buttons.',
              },
              answer: 0,
              why: 'Alerts display inline feedback messages on the page, while Modals open a focused overlay dialog box.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which attribute on `<button class="btn btn-secondary">` inside `.modal-footer` closes the modal on click?',
              difficulty: 'Easy',
              options: [
                '`data-bs-close="true"`',
                '`data-bs-dismiss="modal"`',
                '`data-bs-hide="dialog"`',
                '`data-bs-ride="modal"`',
              ],
              hintByOption: {
                0: 'Bootstrap uses data-bs-dismiss, not data-bs-close.',
                2: 'data-bs-hide is not a valid Bootstrap Data API attribute.',
                3: 'data-bs-ride is for Carousels.',
              },
              answer: 1,
              why: 'data-bs-dismiss="modal" tells Bootstrap\'s modal plug-in to close the current modal.',
            },
            {
              q: 'Spot the structural bug: `<div class="modal fade" id="m1"><div class="modal-content"><div class="modal-body">Hi</div></div></div>`. Which required wrapper layer between `.modal` and `.modal-content` was skipped?',
              difficulty: 'Medium',
              options: [
                '`.modal-dialog`',
                '`.modal-footer`',
                '`.carousel-inner`',
                '`.accordion-item`',
              ],
              hintByOption: {
                1: '.modal-footer goes inside .modal-content, not around it.',
                2: '.carousel-inner is for Carousels.',
                3: '.accordion-item is for Accordions.',
              },
              answer: 0,
              why: 'Bootstrap Modals require .modal > .modal-dialog > .modal-content for proper width, centering, and scroll behavior.',
            },
          ],
        },
        {
          title: '3. Bootstrap Dropdowns (.dropdown)',
          explanation: 'Dropdowns give users a clean, toggleable menu of options or navigation links when they click a button or hyperlink. Powered by Bootstrap\'s Data API and Popper, dropdowns automatically position their `.dropdown-menu` cleanly without overlapping off-screen edges.',
          explanation_ar: 'القائمة المنسدلة (`Dropdown`) بتفتح قائمة اختيارات أو روابط أول ما المستخدم يضغط على زرار أو لينك. وبتشتغل بـ `Data API` مع `Popper` عشان تظبط مكان القائمة (`.dropdown-menu`) من غير ما تطلع بره حدود الشاشة.',
          analogy: 'A `.dropdown` is like a compact restaurant menu folder on a button—closed while unused to save screen space, and opening cleanly when clicked.',
          analogy_ar: 'الـ `.dropdown` زي منيو مطوي جوه زرار واحد: مش واخد مساحة من الشاشة، وأول ما تضغط عليه بيفتحلك كل الاختيارات تحتيه.',
          commonMistake: 'Adding `.dropdown-toggle` to the button for the little downward arrow, while forgetting `data-bs-toggle="dropdown"`—the arrow shows up, but clicking does not open the menu.',
          details: [
            {
              heading: 'Minimum Dropdown Markup',
              text: 'Wrap the trigger and list in `<div class="dropdown">`. Give the button or link `.dropdown-toggle` plus `data-bs-toggle="dropdown"`, followed by `<ul class="dropdown-menu">` containing `<li><a class="dropdown-item" href="#">...</a></li>`.',
            },
            {
              heading: 'Dividers & Navbar Integration',
              text: 'Dropdowns work standalone on buttons, inside `.btn-group`, or inside `.navbar-nav` (`<li class="nav-item dropdown">`), and support `<hr class="dropdown-divider">` to separate option groups.',
            },
          ],
          points: [
            'Outer wrapper: `<div class="dropdown">`.',
            'Trigger: `.dropdown-toggle` + `data-bs-toggle="dropdown"` on `<button>` or `<a>`.',
            'Menu: `<ul class="dropdown-menu">` containing `<a class="dropdown-item">` links.',
            'Requires `bootstrap.bundle.min.js` (Popper) to open and position.',
          ],
          points_ar: [
            'الغلاف: `<div class="dropdown">`.',
            'زر التشغيل: `.dropdown-toggle` مع `data-bs-toggle="dropdown"` على `<button>` أو `<a>`.',
            'القائمة: `<ul class="dropdown-menu">` وجواها روابط `<a class="dropdown-item">`.',
            'محتاج `bootstrap.bundle.min.js` (`Popper`) عشان يفتح ويحسب مكانه صح.',
          ],
          syntax: '<div class="dropdown">\n  <button class="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">Menu</button>\n  <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Link</a></li></ul>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="dropdown">\n    <button class="btn btn-primary dropdown-toggle" type="button">Choose Unit (TODO: add data-bs-toggle="dropdown")</button>\n    <!-- TODO: Add <ul class="dropdown-menu"> with 2+ <a class="dropdown-item"> items -->\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Dropdown Menu',
            prompt: 'Build a `.dropdown` with a `.dropdown-toggle` button (`data-bs-toggle="dropdown"`) and a `.dropdown-menu` with at least 2 `.dropdown-item` links.',
            tasks: [
              'Add `.dropdown` > `.dropdown-toggle[data-bs-toggle="dropdown"]`',
              'Add `.dropdown-menu` with 2+ `.dropdown-item` links',
            ],
            checks: ['Has .dropdown-toggle', 'Has .dropdown-menu with 2+ .dropdown-item'],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('.dropdown .dropdown-toggle[data-bs-toggle="dropdown"]'));
              const c2 = !!(doc && doc.querySelectorAll('.dropdown .dropdown-menu .dropdown-item').length >= 2);
              const ok = c1 && c2;
              return { ok, checks: [c1, c2], msg: ok ? 'Click your dropdown button in the preview!' : 'Include .dropdown-toggle[data-bs-toggle="dropdown"] and .dropdown-menu with 2+ .dropdown-item elements.' };
            },
            hint: '<div class="dropdown"><button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Options</button><ul class="dropdown-menu"><li><a class="dropdown-item" href="#">One</a></li><li><a class="dropdown-item" href="#">Two</a></li></ul></div>',
            solution: {
              html: '<div class="container py-3">\n  <div class="dropdown">\n    <button class="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown">Actions</button>\n    <ul class="dropdown-menu">\n      <li><a class="dropdown-item" href="#">Edit</a></li>\n      <li><a class="dropdown-item" href="#">Share</a></li>\n    </ul>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which class gives the clickable links inside a `.dropdown-menu` proper padding and hover highlight?',
              difficulty: 'Easy',
              options: ['`.dropdown-item`', '`.list-group-item`', '`.nav-brand`', '`.modal-body`'],
              hintByOption: {
                1: '.list-group-item is for .list-group lists.',
                2: '.navbar-brand is for navbar titles.',
                3: '.modal-body is for dialog boxes.',
              },
              answer: 0,
              why: 'Links and buttons inside .dropdown-menu use .dropdown-item for clean vertical padding and hover styling.',
            },
            {
              q: 'Can Bootstrap dropdown menus be triggered purely by HTML data attributes inside a `.navbar`?',
              difficulty: 'Easy',
              options: [
                'No — navbar dropdowns always require custom JS',
                'No — Bootstrap navbars do not support dropdowns',
                'Yes — adding `data-bs-toggle="dropdown"` triggers the menu automatically',
                'Only if jQuery UI is installed',
              ],
              hintByOption: {
                0: 'The Data API handles dropdown toggles with zero custom JS.',
                1: 'Bootstrap navbars natively support dropdown menus.',
                3: 'Bootstrap 5 uses pure JS + Popper, not jQuery UI.',
              },
              answer: 2,
              why: 'Dropdown menus work both standalone and inside navbars using data-bs-toggle="dropdown".',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: `<div class="dropdown"><button class="btn btn-primary dropdown-toggle">Menu</button><ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Edit</a></li></ul></div>`. Clicking Menu does nothing—what attribute is missing?',
              difficulty: 'Medium',
              options: [
                '`data-bs-ride="carousel"` on the button',
                '`data-bs-toggle="dropdown"` on the button',
                '`class="collapse"` on the button',
                '`type="email"` on the `<ul>`',
              ],
              hintByOption: {
                0: 'data-bs-ride is for Carousels.',
                2: 'Adding .collapse would hide the button itself.',
                3: '<ul> does not accept an input type attribute.',
              },
              answer: 1,
              why: '.dropdown-toggle only draws the caret arrow; data-bs-toggle="dropdown" activates the interactive menu.',
            },
            {
              q: 'Why does `<ul class="dropdown-menu">` stay hidden initially until the user clicks the `.dropdown-toggle` trigger?',
              difficulty: 'Medium',
              options: [
                'Bootstrap CSS hides `.dropdown-menu` by default and Bootstrap JS toggles `.show` when clicked',
                'Because `<ul>` tags are invisible in HTML5',
                'Because `.dropdown-item` deletes the `<ul>` on load',
                'Because Popper hides all lists on mobile',
              ],
              hintByOption: {
                1: 'Standard <ul> elements are visible unless CSS hides them.',
                2: '.dropdown-item styles the links inside the menu.',
                3: 'Dropdown menus start closed on all devices until toggled.',
              },
              answer: 0,
              why: '.dropdown-menu defaults to display: none in CSS until Bootstrap\'s JS plug-in adds the .show class on click.',
            },
          ],
        },
        {
          title: '4. Accordion & Collapse Plug-in',
          explanation: 'An Accordion is a vertical stack of collapsible panels that lets users expand and hide large sections of FAQs, lessons, or menus inside a compact vertical space. Under the hood, Bootstrap Accordions are powered by the **Collapse** plug-in using HTML Data API attributes—zero custom JavaScript required.',
          explanation_ar: 'الأكورديون (`Accordion`) عبارة عن مجموعة لوحات متراصة فوق بعض بتفتح وتتقفل عشان تنظم كمية محتوى كبيرة (زي الأسئلة الشائعة `FAQ` أو القوائم) في مساحة صغيرة. وتحت الكواليس، الـ `Accordion` بيشتغل بإضافة `Collapse` في `Bootstrap` عن طريق `Data API` من غير ما تكتب أي كود `JS`.',
          analogy: 'Think of an Accordion like a musical accordion or a stack of expandable file folders—click a folder tab to open its notes, and click another to fold the previous one neatly away.',
          analogy_ar: 'الـ `Accordion` عامل زي آلة الأكورديون أو دوسيهات متراصة: بتضغط على عنوان السؤال يتفتح تقرا الإجابة، وتضغط على غيره يتقفل الأولاني عشان الصفحة متبقاش طويلة أوي.',
          commonMistake: 'Giving every `.accordion-item` the same `id` (like `#collapseOne`)—every panel needs its own unique `id` matching its header button\'s `data-bs-target`.',
          details: [
            {
              heading: 'Accordion & Collapse Structure',
              text: 'Wrap panels in `<div class="accordion" id="accId">`. Each `.accordion-item` holds an `.accordion-header` containing `<button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#panel1">`, paired with `<div id="panel1" class="accordion-collapse collapse" data-bs-parent="#accId">` > `.accordion-body`.',
            },
            {
              heading: 'Initial Open State & Auto-Closing',
              extra: true,
              text: 'Add `.show` to the panel that should start open (and omit `.collapsed` on its button). Adding `data-bs-parent="#accId"` automatically closes other panels whenever a new panel opens.',
            },
          ],
          points: [
            'Powered by Bootstrap\'s `Collapse` plug-in without custom JavaScript.',
            'Outer container: `.accordion` -> `.accordion-item` panels.',
            'Trigger: `.accordion-button` with `data-bs-toggle="collapse"` and `data-bs-target="#uniqueId"`.',
            'Content: `.accordion-collapse.collapse` (add `.show` to start open) > `.accordion-body`.',
          ],
          points_ar: [
            'بيشتغل بإضافة `Collapse` في `Bootstrap` من غير كتابة `JS`.',
            'الهيكل: `.accordion` وجواه وحدات `.accordion-item`.',
            'زرار الفتح: `.accordion-button` مع `data-bs-toggle="collapse"` و`data-bs-target="#uniqueId"`.',
            'المحتوى: `.accordion-collapse.collapse` (زود `.show` لو عايزه مفتوح من الأول) وجواه `.accordion-body`.',
          ],
          syntax: '<div class="accordion" id="acc">\n  <div class="accordion-item">\n    <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#c1">Q1</button></h2>\n    <div id="c1" class="accordion-collapse collapse show"><div class="accordion-body">A1</div></div>\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="accordion" id="faqAcc">\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button" type="button">What is Collapse?</button></h2>\n    </div>\n    <!-- TODO: Add a 2nd .accordion-item, data-bs-toggle="collapse", and .accordion-collapse.collapse panels -->\n  </div>\n</div>',
            css: '',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · 2-Panel Accordion',
            prompt: 'Build an `.accordion` with at least 2 `.accordion-item` panels using `.accordion-button` (`data-bs-toggle="collapse"`) and `.accordion-collapse`.',
            tasks: [
              'Create `.accordion` with 2+ `.accordion-item` panels',
              'Include `.accordion-collapse.collapse` and `.accordion-body`',
            ],
            checks: [
              'Has 2+ .accordion-item',
              'Has .accordion-collapse.collapse',
              'Has data-bs-toggle="collapse"',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelectorAll('.accordion .accordion-item').length >= 2);
              const c2 = !!(doc && doc.querySelector('.accordion .accordion-collapse.collapse'));
              const c3 = !!(doc && doc.querySelector('.accordion [data-bs-toggle="collapse"]'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Great Accordion! Click the headers in the preview to expand and collapse.' : 'Check 2+ .accordion-item panels, .accordion-collapse.collapse, and data-bs-toggle="collapse".' };
            },
            hint: 'Add two .accordion-item blocks inside .accordion with unique target IDs like #p1 and #p2.',
            solution: {
              html: '<div class="container py-3">\n  <div class="accordion" id="accDemo">\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#p1">Section 1</button></h2>\n      <div id="p1" class="accordion-collapse collapse show" data-bs-parent="#accDemo"><div class="accordion-body">First panel content.</div></div>\n    </div>\n    <div class="accordion-item">\n      <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#p2">Section 2</button></h2>\n      <div id="p2" class="accordion-collapse collapse" data-bs-parent="#accDemo"><div class="accordion-body">Second panel content.</div></div>\n    </div>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'Which Bootstrap plug-in powers the Accordion component?',
              difficulty: 'Easy',
              options: [
                'The Modal plug-in',
                'The Carousel plug-in',
                'The Collapse plug-in',
                'The Grid plug-in',
              ],
              hintByOption: {
                0: 'Modals open overlay dialog boxes.',
                1: 'Carousels cycle horizontal slides.',
                3: 'Grid is a CSS Flexbox layout system, not a JS plug-in.',
              },
              answer: 2,
              why: 'Bootstrap Accordions use the Collapse plug-in to toggle panels between hidden and visible states.',
            },
            {
              q: 'What is the main purpose of an Accordion in web design?',
              difficulty: 'Easy',
              options: [
                'To create a 12-column responsive layout',
                'To organize large amounts of content inside a compact space using expandable panels',
                'To style `<table>` borders',
                'To add gradient backgrounds to `<body>`',
              ],
              hintByOption: {
                0: 'Responsive multi-column layouts use .row and .col-*.',
                2: 'Tables are styled with .table.',
                3: 'Gradients use CSS linear-gradient().',
              },
              answer: 1,
              why: 'Accordions pack large FAQs or content sections cleanly into stacked, toggleable panels.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Two accordion items in your FAQ both open and close at the same time when you click the first button! What bug caused this?',
              difficulty: 'Medium',
              options: [
                'Both panels share the same `id` and `data-bs-target` instead of having unique IDs like `#q1` and `#q2`',
                'Missing `.table-dark` on the accordion',
                'Using `<h2>` for `.accordion-header`',
                'Adding `.accordion-body` inside `.accordion-collapse`',
              ],
              hintByOption: {
                1: '.table-dark is for tables only.',
                2: '<h2> is the standard semantic wrapper for .accordion-header.',
                3: '.accordion-body is required inside .accordion-collapse.',
              },
              answer: 0,
              why: 'If two collapse panels share the same id, data-bs-target toggles both simultaneously—every panel needs a unique id.',
            },
            {
              q: 'What does `data-bs-parent="#faqAcc"` on `.accordion-collapse` do when a user clicks Panel 2 while Panel 1 is open?',
              difficulty: 'Challenge',
              options: [
                'Automatically collapses Panel 1 as Panel 2 expands',
                'Deletes Panel 1 from the DOM',
                'Opens a modal confirmation box',
                'Disables Panel 2 permanently',
              ],
              hintByOption: {
                1: 'Panels remain in the DOM and can be reopened anytime.',
                2: 'data-bs-parent coordinates accordion panels without opening modals.',
                3: 'Panel 2 opens normally when clicked.',
              },
              answer: 0,
              why: 'data-bs-parent groups accordion panels together so opening one collapses its siblings.',
            },
          ],
        },
        {
          title: '5. Bootstrap Carousel (.carousel)',
          explanation: 'The Bootstrap Carousel—also known as a slideshow or image slider—is a dynamic way to cycle through multiple images, text captions, or cards inside a single container. It uses `.carousel.slide`, `.carousel-inner`, `.carousel-item` (with `.active` on the starting slide), plus optional indicators and Previous/Next arrow buttons.',
          explanation_ar: 'الـ `Carousel` (المعروف باسم `slideshow` أو `image slider`) بيعرض سلسلة من الصور أو الكروت أو النصوص بالتناوب جوه مساحة واحدة أنيقة. بيتبني بـ `.carousel.slide` وجواها `.carousel-inner` شايلة الشرايح (`.carousel-item`)، مع شرط مهم جدًا: لازم شريحة واحدة بس تاخد `.active` في البداية، ومعاها أزرار السابق والتالي.',
          analogy: 'Think of a Carousel like a digital billboard or photo frame: multiple slides wait offstage inside `.carousel-inner`, `.active` marks the slide currently in view, and Prev/Next arrows flip smoothly between them.',
          analogy_ar: 'الـ `Carousel` عامل زي برواز ديجيتال أو لوحة إعلانات بتلفّ: الشرايح كلها مستخبية جوه `.carousel-inner`، والشريحة اللي عليها `.active` هي اللي معروضة دلوقتي، وأزرار `Prev`/`Next` بتقلب بينهم.',
          commonMistake: 'Forgetting `.active` on the first `.carousel-item` (or putting `.active` on ALL slides)—without exactly one `.active` slide, the carousel starts blank.',
          details: [
            {
              heading: 'Carousel Structure & Active Slide',
              text: 'Create `<div id="mySlide" class="carousel slide" data-bs-ride="carousel">`. Put slides inside `<div class="carousel-inner">` using `<div class="carousel-item">`, and add `.active` to the first slide.',
            },
            {
              heading: 'Controls, Indicators & Content',
              text: 'Add Previous/Next navigation buttons (`.carousel-control-prev` and `.carousel-control-next`) with `data-bs-target="#mySlide"` and `data-bs-slide="prev"` / `"next"`. Carousels can display images, text, or both.',
            },
          ],
          points: [
            'Wrapper: `<div id="slideId" class="carousel slide" data-bs-ride="carousel">`.',
            'Slides: `.carousel-inner` > `.carousel-item` (exactly ONE item starts with `.active`).',
            'Navigation: `.carousel-control-prev` (`data-bs-slide="prev"`) and `.carousel-control-next` (`data-bs-slide="next"`).',
            'Can display images, text headings, or both inside `.carousel-item`.',
          ],
          points_ar: [
            'الغلاف الخارجي: `<div id="slideId" class="carousel slide" data-bs-ride="carousel">`.',
            'الشرايح: `.carousel-inner` وجواها `.carousel-item` (شريحة واحدة بس في البداية تاخد `.active`).',
            'أزرار التنقل: `.carousel-control-prev` (`data-bs-slide="prev"`) و`.carousel-control-next` (`data-bs-slide="next"`).',
            'يقدر يعرض صور أو نصوص أو الاتنين مع بعض جوه `.carousel-item`.',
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
            tasks: [
              'Create `#myCarousel.carousel.slide`',
              'Add `.carousel-inner` with 2+ `.carousel-item` (one `.active`)',
              'Add `.carousel-control-prev` and `.carousel-control-next`',
            ],
            checks: [
              'Has #myCarousel.carousel',
              '2+ .carousel-item (1 .active)',
              'Prev & Next controls',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('#myCarousel.carousel'));
              const c2 = !!(doc && doc.querySelectorAll('#myCarousel .carousel-inner .carousel-item').length >= 2 && doc.querySelector('#myCarousel .carousel-item.active'));
              const c3 = !!(doc && doc.querySelector('#myCarousel .carousel-control-prev') && doc.querySelector('#myCarousel .carousel-control-next'));
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Awesome Carousel! Click the left/right arrows in the preview.' : 'Check #myCarousel, 2+ .carousel-item (.active on one), and prev/next buttons.' };
            },
            hint: 'Make sure the prev/next buttons have data-bs-target="#myCarousel" and data-bs-slide="prev" / "next".',
            solution: {
              html: '<div class="container py-3">\n  <div id="myCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner rounded">\n      <div class="carousel-item active bg-dark text-white p-5 text-center"><h4>Slide 1</h4></div>\n      <div class="carousel-item bg-primary text-white p-5 text-center"><h4>Slide 2</h4></div>\n    </div>\n    <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span></button>\n    <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next"><span class="carousel-control-next-icon"></span></button>\n  </div>\n</div>',
            },
          },
          theoryQuestions: [
            {
              q: 'True or False: A Bootstrap Carousel can ONLY display images and cannot contain text headings or buttons.',
              difficulty: 'Easy',
              options: [
                'True — `.carousel-item` accepts `<img>` tags only',
                'True — text inside a carousel breaks Bootstrap JS',
                'False — Carousels can showcase images, text content, or a combination of both',
                'False — Carousels are only for `<form>` inputs',
              ],
              hintByOption: {
                0: 'Carousels routinely display captions, headings, cards, and images.',
                1: 'Text content renders cleanly inside .carousel-item.',
                3: 'Carousels are presentation slideshows, not form controls.',
              },
              answer: 2,
              why: 'Bootstrap Carousels can cycle through images, text, cards, or combined HTML content.',
            },
            {
              q: 'What is the purpose of `.carousel-control-prev` and `.carousel-control-next`?',
              difficulty: 'Easy',
              options: [
                'They provide Previous and Next buttons so users can manually navigate between slides',
                'They delete slides after 5 seconds',
                'They turn the carousel into an accordion',
                'They center the page footer',
              ],
              hintByOption: {
                1: 'Controls switch slides without deleting anything.',
                2: 'Accordions use .accordion and Collapse.',
                3: 'Footers are separate <footer> elements.',
              },
              answer: 0,
              why: 'Prev and Next controls let visitors cycle backward and forward through carousel slides.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: A student builds a 3-slide `#myCarousel` with `.carousel-inner` and 3 `.carousel-item` divs, yet the carousel area appears completely empty on load! What class is missing?',
              difficulty: 'Medium',
              options: [
                '`.show` on `.carousel-inner`',
                '`.active` on one of the `.carousel-item` slides',
                '`.modal-dialog` around the carousel',
                '`.table-primary` on the first slide',
              ],
              hintByOption: {
                0: '.carousel-inner does not take .show; individual slides use .active.',
                2: 'Carousels do not sit inside .modal-dialog unless placed in a popup.',
                3: '.table-primary is for tables.',
              },
              answer: 1,
              why: 'Bootstrap hides every .carousel-item unless one starting slide carries the .active class.',
            },
            {
              q: 'Your `#heroCarousel` shows Slide 1, but clicking `.carousel-control-next` does not move to Slide 2. Looking at `<button class="carousel-control-next" data-bs-target="#mySlide" data-bs-slide="next">`, what is wrong?',
              difficulty: 'Challenge',
              options: [
                '`data-bs-target` points to `#mySlide` instead of matching the carousel\'s actual id `#heroCarousel`',
                'The button must use `data-bs-slide="forward"`',
                'Carousels require at least 5 slides to work',
                '`.carousel-control-next` must sit outside `.carousel`',
              ],
              hintByOption: {
                1: 'Bootstrap uses "prev" and "next", not "forward".',
                2: '2 slides are enough for a working carousel.',
                3: 'Control buttons belong inside the .carousel container.',
              },
              answer: 0,
              why: 'data-bs-target on prev/next controls must match the exact id of the parent .carousel element (#heroCarousel).',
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
          explanation: 'Lesson 5 brings HTML5, custom CSS, and Bootstrap 5 together into one complete website. At the foundation, the `<body>` uses a custom purple-to-blue `linear-gradient` background (`#6a11cb` to `#2575fc`), crisp white text, and a full-viewport vertical Flexbox layout (`display: flex; flex-direction: column; min-height: 100vh;`) so all page sections stack neatly and the footer sits cleanly at the bottom.',
          explanation_ar: 'الدرس الخامس بيجمع كل اللي اتعلمته في `HTML5` و`CSS` و`Bootstrap 5` في مشروع موقع متكامل! في الأساس، تاج الـ `body` بياخد خلفية متدرجة (`linear-gradient`) من البنفسجي `#6a11cb` للأزرق `#2575fc` مع نص أبيض، وتخطيط `Flexbox` عمودي (`flex-direction: column` و`min-height: 100vh`) عشان أقسام الموقع تترتب فوق بعض والفوتر يفضل ثابت تحت.',
          analogy: 'Setting `display: flex; flex-direction: column; min-height: 100vh;` on `<body>` is like giving your webpage a sturdy full-height spine—header at the top, content in the middle, and footer anchored at the bottom.',
          analogy_ar: 'إعطاء الـ `body` خصائص `flex-direction: column` و`min-height: 100vh` عامل زي العمود الفقري للموقع: الناف بار فوق، المحتوى في النص، والفوتر ماسك آخر الشاشة.',
          commonMistake: 'Writing `background-color: linear-gradient(...)` instead of `background: linear-gradient(...)` (or `background-image`)—gradients are CSS images, so `background-color` ignores them completely.',
          details: [
            {
              heading: 'HTML5 Skeleton & Head Setup',
              text: 'Every project begins with `<!DOCTYPE html>`, `<html lang="en">`, `<head>` (meta charset, responsive viewport, Bootstrap CSS link, custom CSS), and `<body>` holding the visible sections plus Bootstrap JS bundle before `</body>`.',
            },
            {
              heading: 'Body Gradient & Sticky-Footer Flexbox',
              text: 'Custom body rules apply `background: linear-gradient(to right, #6a11cb, #2575fc);`, `color: white;`, `display: flex;`, `flex-direction: column;`, and `min-height: 100vh;` so even short pages fill the entire screen.',
            },
          ],
          points: [
            '`background: linear-gradient(to right, #6a11cb, #2575fc);` creates the purple-to-blue gradient.',
            '`color: white;` ensures readable contrast over the gradient.',
            '`display: flex; flex-direction: column; min-height: 100vh;` stacks sections vertically across 100% viewport height.',
          ],
          points_ar: [
            '`background: linear-gradient(to right, #6a11cb, #2575fc);` بيعمل التدرج اللوني من البنفسجي للأزرق.',
            '`color: white;` بيضمن وضوح الكلام على الخلفية الغامقة.',
            '`display: flex; flex-direction: column; min-height: 100vh;` بيرص الأقسام عموديًا على ارتفاع الشاشة كله.',
          ],
          syntax: 'body {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n}',
          code: {
            html: '<div class="container py-5 text-center">\n  <h1>Gradient Flex Page</h1>\n  <p class="lead">Vertical Flexbox + linear-gradient(to right, #6a11cb, #2575fc)</p>\n</div>',
            css: 'body {\n  color: white;\n  padding: 0;\n  /* TODO: Add background: linear-gradient(...), display: flex, and flex-direction: column */\n}',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'css',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Gradient Flex Body',
            prompt: 'Style `body` in the CSS tab with `linear-gradient(to right, #6a11cb, #2575fc)`, `display: flex`, `flex-direction: column`, and `min-height: 100vh`.',
            tasks: [
              'Set `background: linear-gradient(...)` on `body`',
              'Set `display: flex` and `flex-direction: column` on `body`',
            ],
            checks: [
              'Body has linear-gradient',
              'Body display: flex',
              'Body flex-direction: column',
            ],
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
            solution: {
              css: 'body {\n  background: linear-gradient(to right, #6a11cb, #2575fc);\n  color: white;\n  display: flex;\n  flex-direction: column;\n  min-height: 100vh;\n  padding: 0;\n}',
            },
          },
          theoryQuestions: [
            {
              q: 'Which CSS function creates the left-to-right purple-to-blue gradient background on `<body>` in the Lesson 5 project?',
              difficulty: 'Easy',
              options: [
                '`background-color`',
                '`linear-gradient`',
                '`border-radius`',
                '`text-align`',
              ],
              hintByOption: {
                0: 'background-color only supports a single solid color, not a multi-stop gradient.',
                2: 'border-radius rounds corners.',
                3: 'text-align aligns inline text horizontally.',
              },
              answer: 1,
              why: 'linear-gradient(to right, #6a11cb, #2575fc) transitions smoothly between two colors.',
            },
            {
              q: 'Why does the project apply `display: flex; flex-direction: column; min-height: 100vh;` to `<body>`?',
              difficulty: 'Medium',
              options: [
                'To arrange page sections vertically and ensure the body spans at least the full viewport height',
                'To place the navbar and footer side-by-side horizontally',
                'To shrink the page height to 100 pixels',
                'To disable Bootstrap grid columns',
              ],
              hintByOption: {
                1: 'flex-direction: column stacks sections vertically, not side-by-side.',
                2: '100vh means 100% of the viewport height, not 100px.',
                3: 'Body flexbox layout works cleanly with Bootstrap grids inside.',
              },
              answer: 0,
              why: 'Vertical Flexbox with min-height: 100vh structures sections top-to-bottom and keeps the footer pinned at the bottom.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the CSS bug: `body { background-color: linear-gradient(to right, #6a11cb, #2575fc); }` displays a plain white background! Why?',
              difficulty: 'Medium',
              options: [
                'Gradients are CSS background images—use `background:` or `background-image:` instead of `background-color:`',
                'Hex color `#6a11cb` is invalid in CSS3',
                'Bootstrap forbids gradients on `<body>`',
                'Missing `padding: 100px`',
              ],
              hintByOption: {
                1: '#6a11cb and #2575fc are valid 6-digit hex colors.',
                2: 'Custom CSS overrides Bootstrap body background cleanly when using background or background-image.',
                3: 'Padding does not enable gradients.',
              },
              answer: 0,
              why: 'linear-gradient() produces a CSS image value, so it must be assigned to background or background-image, not background-color.',
            },
            {
              q: 'If you forget `min-height: 100vh;` on `<body>` when the page only has a short Hero, what happens to the `<footer>`?',
              difficulty: 'Challenge',
              options: [
                'The footer floats up in the middle of the screen instead of sitting at the bottom of the viewport',
                'The footer stretches to 500px tall',
                'The navbar turns invisible',
                'The gradient flips upside down',
              ],
              hintByOption: {
                1: 'Footer height stays determined by its padding and text.',
                2: 'Navbar styling is unaffected.',
                3: 'Left-to-right gradient direction does not flip.',
              },
              answer: 0,
              why: 'Without min-height: 100vh, body shrinks to its content height so a short page leaves empty space below the footer.',
            },
          ],
        },
        {
          title: '2. Responsive Navigation Bar (<nav>)',
          explanation: 'At the top of the project page sits a responsive Bootstrap Navigation Bar built with the semantic `<nav>` tag. It pairs `.navbar-brand` for the website logo/home link with a `<ul class="navbar-nav">` list of `<li class="nav-item">` links—collapsing neatly into a menu toggle on phones and expanding horizontally on desktops.',
          explanation_ar: 'في أعلى الصفحة بنبني شريط التنقل (`Navigation Bar`) بتاج `<nav>` الدلالي وكلاسات `Bootstrap`. بنحط اسم الموقع أو اللوجو في `<a class="navbar-brand">`, وقائمة الصفحات في `<ul class="navbar-nav">` جواها عناصر `<li class="nav-item">`. على الشاشات الكبيرة بتظهر أفقيًا وعلى الموبايل بتتلم في زرار منيو.',
          analogy: 'The `<nav>` bar is like the directory sign at the entrance of a campus—`.navbar-brand` tells visitors where they are, and `.navbar-nav` links take them straight to every section.',
          analogy_ar: 'الـ `<nav>` عامل زي لوحة الإرشاد على باب أي مكان: الـ `.navbar-brand` بيعرّفك اسم الموقع، وقائمة `.navbar-nav` بتوصّلك لأي قسم بضغطة.',
          commonMistake: 'Using a plain `<div>` instead of `<nav>` or placing bare `<a>` tags without `.nav-item` / `.nav-link`—losing semantic accessibility and Bootstrap navbar spacing.',
          details: [
            {
              heading: 'Semantic <nav> & Brand',
              text: 'Wrap the header navigation in `<nav class="navbar navbar-expand-lg ...">`. Inside its `.container`, `<a class="navbar-brand" href="#">` displays the site name and links back to the homepage.',
            },
            {
              heading: 'Navigation List Structure',
              text: 'Use `<ul class="navbar-nav">` to group links, wrapping each `<a class="nav-link">` inside `<li class="nav-item">` (add `.ms-auto` to push links neatly to the right).',
            },
          ],
          points: [
            '`<nav>`: Semantic HTML5 tag defining the navigation bar.',
            '`.navbar-brand`: Website brand name/logo linking to the homepage.',
            '`.navbar-nav` > `.nav-item` > `.nav-link`: Structured navigation link list.',
          ],
          points_ar: [
            '`<nav>`: التاج الدلالي في `HTML5` اللي بيعرّف شريط التنقل.',
            '`.navbar-brand`: اسم الموقع أو اللوجو وبيرجع للصفحة الرئيسية.',
            '`.navbar-nav` وجواه `.nav-item` وجواه `.nav-link`: الترتيب القياسي لروابط الـ `Navbar`.',
          ],
          syntax: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">MySite</a>\n    <ul class="navbar-nav ms-auto"><li class="nav-item"><a class="nav-link" href="#">Home</a></li></ul>\n  </div>\n</nav>',
          code: {
            html: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">MyProject</a>\n    <!-- TODO: Add <ul class="navbar-nav"> with 2+ <li class="nav-item"> links -->\n  </div>\n</nav>',
            css: 'body { padding: 0; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Project Navbar',
            prompt: 'Build a `<nav class="navbar ...">` with a `.navbar-brand` and a `.navbar-nav` list containing at least 2 `.nav-item` links.',
            tasks: [
              'Use `<nav class="navbar ...">`',
              'Add `.navbar-brand`',
              'Add `.navbar-nav` with 2+ `.nav-item` elements',
            ],
            checks: [
              'Has nav.navbar',
              'Has .navbar-brand',
              'Has .navbar-nav with 2+ .nav-item',
            ],
            bootstrap: true,
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('nav.navbar'));
              const c2 = !!(doc && doc.querySelector('nav.navbar .navbar-brand'));
              const c3 = !!(doc && doc.querySelectorAll('nav.navbar .navbar-nav .nav-item').length >= 2);
              const ok = c1 && c2 && c3;
              return { ok, checks: [c1, c2, c3], msg: ok ? 'Clean project navbar!' : 'Check nav.navbar, .navbar-brand, and 2+ .nav-item items.' };
            },
            hint: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark"><div class="container"><a class="navbar-brand">Brand</a><ul class="navbar-nav"><li class="nav-item"><a class="nav-link">Home</a></li><li class="nav-item"><a class="nav-link">About</a></li></ul></div></nav>',
            solution: {
              html: '<nav class="navbar navbar-expand-lg navbar-dark bg-dark">\n  <div class="container">\n    <a class="navbar-brand" href="#">WE Project</a>\n    <ul class="navbar-nav ms-auto">\n      <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>\n      <li class="nav-item"><a class="nav-link" href="#">Features</a></li>\n    </ul>\n  </div>\n</nav>',
            },
          },
          theoryQuestions: [
            {
              q: 'What is the purpose of the `<nav>` tag in the Lesson 5 project?',
              difficulty: 'Easy',
              options: [
                'To create a bottom copyright footer',
                'To define a navigation bar',
                'To display an image slideshow',
                'To create a 4-column features grid',
              ],
              hintByOption: {
                0: 'Footers use the <footer> tag.',
                2: 'Slideshows use #imageCarousel.',
                3: 'Features use .row > .col-md-3.',
              },
              answer: 1,
              why: 'The HTML5 <nav> tag semantically defines the website\'s navigation bar.',
            },
            {
              q: 'Which Bootstrap class styles the website\'s brand name or logo link at the start of the navbar?',
              difficulty: 'Easy',
              options: ['`.navbar-brand`', '`.nav-item`', '`.hero`', '`.feature-icon`'],
              hintByOption: {
                1: '.nav-item wraps individual navigation links inside .navbar-nav.',
                2: '.hero styles the main banner below the navbar.',
                3: '.feature-icon styles icons in the 4-column grid.',
              },
              answer: 0,
              why: '<a class="navbar-brand"> highlights the website brand name and links to the homepage.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In the project navbar, which HTML tag wraps each individual navigation link inside `<ul class="navbar-nav">`?',
              difficulty: 'Easy',
              options: ['`<div>`', '`<span>`', '`<li>` (`class="nav-item"`)', '`<footer>`'],
              hintByOption: {
                0: '<ul> elements should contain <li> children, not raw <div> tags.',
                1: '<span> is an inline text wrapper, not a valid direct child of <ul>.',
                3: '<footer> belongs at the bottom of the page.',
              },
              answer: 2,
              why: 'Each navigation link sits inside an <li class="nav-item"> list item inside <ul class="navbar-nav">.',
            },
            {
              q: 'You want the `.navbar-nav` links pushed to the far right side of the navbar container on desktop. Which Bootstrap spacing utility achieves this?',
              difficulty: 'Challenge',
              options: [
                '`.ms-auto` (margin-start: auto)',
                '`.p-5`',
                '`.text-uppercase`',
                '`.btn-lg`',
              ],
              hintByOption: {
                1: '.p-5 adds padding on all sides instead of pushing links right.',
                2: '.text-uppercase changes letter casing only.',
                3: '.btn-lg resizes buttons.',
              },
              answer: 0,
              why: 'In Bootstrap 5 Flexbox navbars, .ms-auto (margin-left: auto in LTR) pushes the link list to the right edge.',
            },
          ],
        },
        {
          title: '3. Hero Section & Large CTA Button',
          explanation: 'Right below the navbar sits the Hero Section (`<div class="hero">`), designed to capture visitor attention immediately. It pairs an `<h1>` headline, supporting `<p>` text, and a large blue `<a class="btn btn-primary btn-lg">` call-to-action button, centered with generous `100px` top and bottom vertical padding.',
          explanation_ar: 'تحت الـ `Navbar` على طول بنعمل قسم البداية (`Hero Section`) جوه `<div class="hero">` عشان يلفت نظر الزائر من أول ثانية. بيكون فيه عنوان رئيسي `<h1>` وفقرة شرح `<p>` وزرار كبير واضح بكلاسات `.btn.btn-primary.btn-lg`، وندّيله `padding: 100px 0` و`text-align: center` في الـ `CSS`.',
          analogy: 'The Hero section is like a movie poster or store window display—big clear title, one-line pitch, and a bright button inviting the visitor to step inside.',
          analogy_ar: 'قسم الـ `Hero` زي بوستر فيلم أو واجهة محل شيك: عنوان ضخم واضح، سطر تعريفي، وزرار كبير يشجّع الزائر يبدأ فورًا.',
          commonMistake: 'Leaving out `.btn` when writing `class="btn-primary btn-lg"`—without `.btn`, the `<a>` link looks like a plain underlined link instead of a pill-like Bootstrap button.',
          details: [
            {
              heading: 'Hero HTML Structure',
              text: 'Inside `<div class="hero">`, place an `<h1>` main heading, a `<p>` summary paragraph, and an `<a class="btn btn-primary btn-lg">` call-to-action button linking to your features or signup.',
            },
            {
              heading: 'Hero CSS Styling',
              text: 'Custom CSS `.hero { padding: 100px 0; text-align: center; }` adds 100px vertical breathing room above and below while centering all Hero text and buttons horizontally.',
            },
          ],
          points: [
            '`<div class="hero">`: Highlights the website\'s core message and purpose.',
            'Contains `<h1>`, `<p>`, and `<a class="btn btn-primary btn-lg">`.',
            'Custom CSS: `padding: 100px 0;` and `text-align: center;`.',
          ],
          points_ar: [
            '`<div class="hero">`: القسم اللي بيقدّم الرسالة الأساسية للموقع.',
            'مكوناته: `<h1>` و`<p>` وزرار `<a class="btn btn-primary btn-lg">`.',
            'تنسيق الـ `CSS`: `padding: 100px 0;` للمساحة الرأسية و`text-align: center;` للتوسيط.',
          ],
          syntax: '.hero { padding: 100px 0; text-align: center; }\n<div class="hero"><h1>Title</h1><p>Info</p><a class="btn btn-primary btn-lg">Start</a></div>',
          code: {
            html: '<div class="hero">\n  <h1>Welcome to Our Project</h1>\n  <!-- TODO: Add <p class="lead">, .btn.btn-primary.btn-lg, and text-align: center on .hero -->\n</div>',
            css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; }\n.hero { padding: 80px 0; /* TODO: text-align: center; */ }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Hero Banner',
            prompt: 'Create a `.hero` section with an `<h1>`, a `<p>`, and an `<a class="btn btn-primary btn-lg">` button, styled with `text-align: center` in CSS.',
            tasks: [
              'Add `.hero` with `<h1>` and `<p>`',
              'Add `.btn.btn-primary.btn-lg` inside `.hero`',
              'Center `.hero` with CSS `text-align: center`',
            ],
            checks: [
              'Has .hero with h1 & p',
              'Has .btn.btn-primary.btn-lg',
              '.hero text-align: center',
            ],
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
            solution: {
              html: '<div class="hero">\n  <h1>Build Fast Websites</h1>\n  <p>HTML5 + CSS3 + Bootstrap 5</p>\n  <a href="#" class="btn btn-primary btn-lg">Get Started</a>\n</div>',
              css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; }\n.hero { padding: 80px 0; text-align: center; }',
            },
          },
          theoryQuestions: [
            {
              q: 'What does `padding: 100px 0;` on `.hero` apply?',
              difficulty: 'Easy',
              options: [
                '100px padding on top and bottom, and 0px on left and right',
                '100px padding on left and right, and 0px on top and bottom',
                '100px outer margin on the footer',
                '100px font size on `<p>`',
              ],
              hintByOption: {
                1: 'In CSS 2-value shorthand, the first value is top/bottom and the second is left/right.',
                2: 'padding adds inner spacing on .hero, not outer margin on footer.',
                3: 'Font size is controlled by font-size, not padding.',
              },
              answer: 0,
              why: 'The two-value padding shorthand sets 100px vertical (top/bottom) and 0px horizontal (left/right) padding.',
            },
            {
              q: 'Which Bootstrap classes style the large primary action button inside `.hero`?',
              difficulty: 'Easy',
              options: [
                '`.btn .btn-primary .btn-lg`',
                '`.hero-btn .large`',
                '`.table .table-primary`',
                '`.navbar-brand .btn-sm`',
              ],
              hintByOption: {
                1: '.hero-btn and .large are not Bootstrap classes.',
                2: '.table-primary is for table styling.',
                3: '.btn-sm makes a button small, not large.',
              },
              answer: 0,
              why: '.btn provides button structure, .btn-primary adds blue styling, and .btn-lg enlarges it.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the bug: `<div class="hero"><h1>Welcome</h1><a href="#" class="btn-primary btn-lg">Start</a></div>` shows `Start` as a blue background strip with underlined link text and no button padding. What is missing?',
              difficulty: 'Medium',
              options: [
                'The `.btn` base class on the `<a>` element (`class="btn btn-primary btn-lg"`)',
                'The `<footer>` tag',
                'The `col-md-3` class on `<h1>`',
                'The `bootstrap.bundle.min.js` script',
              ],
              hintByOption: {
                1: 'Footers do not affect hero button styling.',
                2: '<h1> inside .hero does not need a grid column class.',
                3: 'Button styling is pure CSS via .btn.',
              },
              answer: 0,
              why: '.btn-primary and .btn-lg only style colors and sizing; the base .btn class supplies button padding, border-radius, and removes link underlining.',
            },
            {
              q: 'If a designer changes `.hero` CSS from `text-align: center;` to `text-align: left;`, what visibly changes?',
              difficulty: 'Easy',
              options: [
                'The `<h1>`, `<p>`, and `.btn` inside `.hero` align to the left edge instead of centering',
                'The Hero disappears from mobile screens',
                'The body gradient turns solid black',
                'The 100px vertical padding is removed',
              ],
              hintByOption: {
                1: 'text-align never hides elements.',
                2: 'Background gradients come from body CSS.',
                3: 'padding: 100px 0 remains intact.',
              },
              answer: 0,
              why: 'text-align controls horizontal alignment of text and inline/inline-block children like .btn.',
            },
          ],
        },
        {
          title: '4. Four-Column Features Grid (.col-md-3)',
          explanation: 'Below the Hero, the Features Section showcases four key highlights using Bootstrap\'s 12-column grid. Placing four `<div class="col-md-3 feature">` elements inside `<div class="container"><div class="row">` gives four equal columns on tablets and desktops (`3 × 4 = 12`), while stacking vertically on narrow mobile phones. Custom CSS centers each block and enlarges the `.feature-icon` to `50px`.',
          explanation_ar: 'بعد الـ `Hero` بنعرض 4 مميزات للموقع باستخدام شبكة الـ `Bootstrap`. بنحط 4 عناصر `<div class="col-md-3 feature">` جوه `.container` > `.row`، وبما إن `3 × 4 = 12` هيظهروا 4 أعمدة متساوية من أول التابلت، وعلى الموبايل يرصّوا تحت بعض. وبنضيف `CSS` لتوسيط الكلام ووضع `font-size: 50px` للأيقونات.',
          analogy: 'Four `.col-md-3` blocks inside a 12-column `.row` work like a 4-seat bench on desktops that smoothly folds into 4 stacked chairs when the hallway gets narrow on a phone.',
          analogy_ar: 'أربع أعمدة `.col-md-3` جوه صف `12` عمود عاملين زي 4 كراسي جنب بعض في الصالة الواسعة، ولما الممر يضيق على الموبايل بيتحولوا 4 كراسي ورا بعض.',
          commonMistake: 'Putting `.col-md-4` on 4 feature columns—`4 × 4 = 16 > 12`, which forces the 4th feature card onto a lonely second row instead of fitting all 4 across one row.',
          details: [
            {
              heading: 'Responsive 4-Column Grid Math',
              text: 'Each `.col-md-3` spans 3 of 12 columns (`25%` width) on medium (`≥768px`) and larger devices, fitting 4 features per row. Below `768px`, each stacks cleanly at full `100%` width.',
            },
            {
              heading: 'Feature Block & Icon CSS',
              text: 'Custom CSS sets `.feature { text-align: center; margin: 20px 0; }` for vertical spacing and centered text, plus `.feature-icon { font-size: 50px; margin-bottom: 20px; }` for bold, separated icons.',
            },
          ],
          points: [
            'Grid markup: `<div class="container"><div class="row">` with four `<div class="col-md-3 feature">`.',
            'Feature CSS: `text-align: center; margin: 20px 0;`.',
            'Feature Icon CSS: `font-size: 50px; margin-bottom: 20px;`.',
          ],
          points_ar: [
            'كود الشبكة: `<div class="container"><div class="row">` وجواه 4 أعمدة `<div class="col-md-3 feature">`.',
            'تنسيق `.feature`: `text-align: center; margin: 20px 0;`.',
            'تنسيق الأيقونة `.feature-icon`: `font-size: 50px; margin-bottom: 20px;`.',
          ],
          syntax: '<div class="container">\n  <div class="row">\n    <div class="col-md-3 feature"><div class="feature-icon">★</div><h5>Title</h5></div>\n    ... (4 columns total)\n  </div>\n</div>',
          code: {
            html: '<div class="container py-3">\n  <div class="row">\n    <div class="col-md-3 feature"><div class="feature-icon">⚡</div><h5>Fast</h5><p>Quick templates</p></div>\n    <!-- TODO: Add 3 more .col-md-3.feature columns (4 total) -->\n  </div>\n</div>',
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
            solution: {
              html: '<div class="container py-3">\n  <div class="row">\n    <div class="col-md-3 feature"><h5>1. Fast</h5></div>\n    <div class="col-md-3 feature"><h5>2. Responsive</h5></div>\n    <div class="col-md-3 feature"><h5>3. Clean</h5></div>\n    <div class="col-md-3 feature"><h5>4. Interactive</h5></div>\n  </div>\n</div>',
              css: '.feature { text-align: center; margin: 20px 0; }',
            },
          },
          theoryQuestions: [
            {
              q: 'What is used to create the responsive 4-column layout in the Features section?',
              difficulty: 'Easy',
              options: [
                'CSS Grid only',
                'HTML `<table>` rows',
                'Bootstrap grid system (`.row` and `.col-md-3`)',
                'Media queries only without Bootstrap',
              ],
              hintByOption: {
                0: 'The project uses Bootstrap\'s Flexbox grid (.row > .col-md-3), not raw CSS Grid.',
                1: 'Tables are for tabular data, not responsive feature cards.',
                3: 'Bootstrap classes handle the breakpoints automatically.',
              },
              answer: 2,
              why: 'The Features section uses Bootstrap\'s grid system (.row with four .col-md-3 columns).',
            },
            {
              q: 'Why does `.feature-icon` set `margin-bottom: 20px;` alongside `font-size: 50px;`?',
              difficulty: 'Easy',
              options: [
                'To add 20px of space below the large icon, separating it cleanly from the feature title',
                'To shrink the icon to 20px',
                'To float the icon to the bottom footer',
                'To add a 20px solid border',
              ],
              hintByOption: {
                1: 'font-size: 50px controls icon size; margin-bottom only adds spacing below.',
                2: 'margin-bottom does not float elements.',
                3: 'Borders use the border property, not margin-bottom.',
              },
              answer: 0,
              why: 'margin-bottom: 20px creates clean breathing space between the 50px icon and the heading below it.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the math bug: A student wants 4 equal feature columns in one row on tablets/desktops, so they write four `<div class="col-md-4 feature">` blocks. What goes wrong?',
              difficulty: 'Medium',
              options: [
                'Only 3 fit on row 1 (`4 + 4 + 4 = 12`) and the 4th feature wraps onto a second row alone—they should use `.col-md-3`',
                'All 4 squeeze onto one line cleanly',
                'Bootstrap throws a JavaScript error',
                'The icons shrink to 3px',
              ],
              hintByOption: {
                1: '4 * 4 = 16 exceeds the 12-column row limit.',
                2: 'Grid overflow wraps in CSS without JS errors.',
                3: 'Grid width never alters icon font-size.',
              },
              answer: 0,
              why: '12 / 4 = 3, so 4 columns in one row require .col-md-3, not .col-md-4.',
            },
            {
              q: 'How do the four `.col-md-3 feature` columns render on a `390px` smartphone screen?',
              difficulty: 'Medium',
              options: [
                '4 columns squeezed side-by-side',
                '2 columns × 2 rows',
                'Hidden below the footer',
                'Stacked vertically as 1 column × 4 full-width rows',
              ],
              hintByOption: {
                0: 'Below 768px (md), .col-md-3 stacks rather than staying side by side.',
                1: 'Without .col-6, it stacks into 1 column below md.',
                2: 'Columns remain visible in document order.',
              },
              answer: 3,
              why: 'At <768px, .col-md-3 defaults to 100% width so each feature stacks vertically.',
            },
          ],
        },
        {
          title: '5. Carousel Showcase, Sticky Footer & JS Bundle',
          explanation: 'To complete the website, we add `#imageCarousel` (a Bootstrap Carousel slideshow framed with a `5px solid #6a11cb` border and `5px` border-radius), a full-width blue `<footer>` (`#1860dd`) displaying copyright info, and the Bootstrap JavaScript bundle `<script>` before `</body>` so the Carousel and mobile Navbar toggle come alive.',
          explanation_ar: 'في آخر خطوات المشروع بنضيف قسم الـ `Carousel` (`#imageCarousel`) بإطار بنفسجي سمكه `5px` وحواف ناعمة، وبعده تاج `<footer>` بخلفية زرقاء `#1860dd` ونص أبيض متوسّط في أسفل الصفحة. وأخيرًا، لازم نضيف سكريبت `bootstrap.bundle.min.js` قبل قفلة `</body>` عشان أزرار السلايدر وقائمة الموبايل يشتغلوا بتفاعل كامل.',
          analogy: 'Adding `bootstrap.bundle.min.js` at the bottom of `<body>` is like plugging in the power cord after assembling a lamp—the HTML and CSS build the frame, and the JS bundle switches on the interactive motion.',
          analogy_ar: 'إضافة `bootstrap.bundle.min.js` في آخر الـ `body` عاملة زي ما توصل فيشة الكهرباء بعد ما ركّبت النجفة: الـ `HTML` والـ `CSS` بنوا الشكل، والـ `JS bundle` هي اللي بتشغّل الحركة والتفاعل.',
          commonMistake: 'Setting `.carousel-item img { height: 20%; }` or forgetting `bootstrap.bundle.min.js`—the book warns percentage heights can distort images with varying aspect ratios, and omitting the JS bundle freezes the Carousel controls.',
          details: [
            {
              heading: 'Carousel & Footer Custom CSS',
              text: 'Frame `#imageCarousel` with `border: 5px solid #6a11cb; border-radius: 5px;` and `.carousel-item img { width: 100%; }` (note: setting fixed distorted `%` heights can stretch uneven image ratios). Style `<footer>` with `background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%;`.',
            },
            {
              heading: 'Enabling Interactivity via JS Bundle',
              text: 'Include the Bootstrap JavaScript bundle `<script>` right before `</body>` to activate `.carousel-control-prev` / `.carousel-control-next` sliding and responsive navbar collapsing.',
            },
          ],
          points: [
            '`#imageCarousel`: `.carousel.slide` > `.carousel-inner` > `.carousel-item.active` + prev/next controls (`5px solid #6a11cb` border).',
            '`<footer>`: Full-width blue bar (`#1860dd`), white centered copyright text, `padding: 10px 0`.',
            '`Bootstrap JS bundle`: Required before `</body>` to power the Carousel and responsive Navbar.',
          ],
          points_ar: [
            '`#imageCarousel`: `.carousel.slide` جواه `.carousel-inner` و`.carousel-item.active` وأزرار `prev`/`next` مع برواز `5px solid #6a11cb`.',
            '`<footer>`: شريط سفلي بعرض `100%` ولون `#1860dd` ونص أبيض متوسّط.',
            '`Bootstrap JS bundle`: ضروري قبل `</body>` عشان السلايدر وقائمة الموبايل يشتغلوا.',
          ],
          syntax: '#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }\nfooter { background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%; }',
          code: {
            html: '<div class="container my-4">\n  <div id="imageCarousel" class="carousel slide" data-bs-ride="carousel">\n    <div class="carousel-inner">\n      <div class="carousel-item active bg-dark p-5 text-center"><h4>Showcase Slide 1</h4></div>\n    </div>\n    <!-- TODO: Add a 2nd .carousel-item, .carousel-control-prev, .carousel-control-next, and <footer> below -->\n  </div>\n</div>',
            css: 'body { background: linear-gradient(to right, #6a11cb, #2575fc); color: white; display: flex; flex-direction: column; min-height: 100vh; padding: 0; }\n#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }\nfooter { background-color: #1860dd; color: white; text-align: center; padding: 10px 0; width: 100%; margin-top: auto; }',
            js: '',
            tabs: ['html', 'css', 'js'],
            defaultTab: 'html',
            bootstrap: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Complete Showcase & Footer',
            prompt: 'Combine `#imageCarousel.carousel.slide` (with 2 slides and prev/next controls) and a blue-styled `<footer>` at the bottom.',
            tasks: [
              'Add `#imageCarousel.carousel.slide` with 2 `.carousel-item` (one `.active`)',
              'Add `.carousel-control-prev` and `.carousel-control-next`',
              'Add a `<footer>` element',
            ],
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
              q: 'What is added to the project before `</body>` to enable interactive components like the Carousel and mobile Navbar?',
              difficulty: 'Easy',
              options: [
                'An external CSS file only',
                'The Bootstrap JavaScript bundle (`bootstrap.bundle.min.js`)',
                'A Flexbox `<table>`',
                'A second `<head>` section',
              ],
              hintByOption: {
                0: 'CSS styles elements visually, but cannot handle click/slide interactivity alone.',
                2: 'Tables are for data, not interactive JS behavior.',
                3: 'An HTML document has only one <head>.',
              },
              answer: 1,
              why: 'The Bootstrap JavaScript bundle activates Carousel sliding, dropdowns, modals, and navbar toggling.',
            },
            {
              q: 'True or False: The `<footer>` tag is used to define the main hero headline of the webpage.',
              difficulty: 'Easy',
              options: [
                'True — `<footer>` always sits above `<nav>`',
                'True — `<footer>` holds the Hero CTA button',
                'False — `<footer>` defines the bottom footer (typically copyright/links), while `.hero` highlights the main message',
                'False — `<footer>` is used for dropdown menus',
              ],
              hintByOption: {
                0: '<footer> goes at the bottom of the page, below main content.',
                1: 'The Hero CTA belongs in <div class="hero">.',
                3: 'Dropdown menus use .dropdown.',
              },
              answer: 2,
              why: '<footer> defines the bottom section of a webpage (such as copyright info), not the main hero content.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What visual effect does `#imageCarousel { border: 5px solid #6a11cb; border-radius: 5px; }` create?',
              difficulty: 'Easy',
              options: [
                'Wraps the carousel in a 5px solid purple border with softly rounded corners',
                'Removes the carousel navigation arrows',
                'Changes the footer background to purple',
                'Makes the carousel 5 pixels wide',
              ],
              hintByOption: {
                1: 'Borders frame the container without removing child control buttons.',
                2: 'The #imageCarousel selector targets only the carousel, not <footer>.',
                3: '5px is the border thickness, not the carousel width.',
              },
              answer: 0,
              why: 'border: 5px solid #6a11cb draws a 5px purple outline and border-radius: 5px rounds its corners.',
            },
            {
              q: 'Spot the missing pieces: Your `#imageCarousel` displays Slide 1, yet clicking `.carousel-control-next` never switches to Slide 2. Which two checks fix this?',
              difficulty: 'Challenge',
              options: [
                'Verify `bootstrap.bundle.min.js` is loaded AND `data-bs-target="#imageCarousel"` on the buttons matches the carousel id',
                'Change `<footer>` to `<header>` and remove `.active`',
                'Replace `.carousel-item` with `.table-primary`',
                'Add `margin-top: 100vh` to `.carousel-inner`',
              ],
              hintByOption: {
                1: 'Removing .active breaks initial slide display, and <footer> is unrelated.',
                2: '.table-primary styles tables, not carousel slides.',
                3: 'margin-top: 100vh would push slides off-screen.',
              },
              answer: 0,
              why: 'Carousel controls need both the Bootstrap JS bundle and a matching data-bs-target="#imageCarousel" selector.',
            },
          ],
        },
      ],
    },
  ],
};
