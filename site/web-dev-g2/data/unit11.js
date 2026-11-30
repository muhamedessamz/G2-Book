window.UNIT_11 = {
  id: 'unit11',
  number: 11,
  title: 'JavaScript and the DOM',
  color: '#8fd6b0',
  description: 'Client and server-side JavaScript, variables, operators, conditionals, loops, functions, arrays, objects, DOM manipulation, browser events, ES6 syntax, OOP classes, and ES6 modules.',
  lessons: [
    {
      id: 'u11l1',
      lessonNumber: 1,
      chapterNumber: 11,
      title: 'JavaScript Syntax, Fundamentals & Operators',
      summary: 'Car analogy, client vs. server, compiled vs. interpreted, 3 ways to embed JS, let/var/const, data types & operators.',
      filmHref: 'ch11/',
      topics: [
        {
          title: '1. What is JavaScript? (Car Analogy & Client vs. Server)',
          explanation: 'JavaScript is the programming language that makes web pages interactive. Alongside HTML and CSS, it powers animations, button clicks, live form checks, games, and full web applications.',
          analogy: 'Imagine a web page like a Car: HTML is the car body, chassis, wheels, and doors (structure); CSS is the paint and exterior design (style); and JavaScript is the engine that gives the car movement and power.',
          points: [
            '`Interactive Web Pages`: Respond to user clicks or form inputs, animate elements, and build simple games.',
            '`Client-Side JS`: Runs inside the browser (`Chrome`, `Edge`, `Firefox`) to update content without refreshing the page.',
            '`Server-Side JS`: Runs via `Node.js` on a backend server to manage databases, files, and networks.',
          ],
          syntax: 'HTML (Structure / Body) + CSS (Style / Paint) + JavaScript (Interactivity / Engine)',
          code: {
            html: '<h3>Web Car Dashboard</h3>\n<p id="status">Engine: Off</p>',
            css: '#status { font-weight: 700; color: #0f766e; }',
            js: '// Start the JavaScript engine!\nconst mode = "Client-Side Browser";\nconsole.log("Running in:", mode);\ndocument.getElementById("status").textContent = "Engine: Running (" + mode + ")";',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Start the JS Engine',
            prompt: 'Update `#status` textContent using JavaScript so it includes `"Engine: Active"` and log `"Engine started"` to the console.',
            tasks: [
              'Update `#status` textContent to include `"Engine: Active"`',
              'Call `console.log("Engine started")`',
            ],
            checks: ['#status includes "Engine: Active"', 'Console logs "Engine started"'],
            verify: ({ doc, logs }) => {
              const st = (doc && doc.getElementById('status')?.textContent) || '';
              const lg = logs.map(l => l.text).join(' | ');
              const c1 = st.includes('Engine: Active');
              const c2 = lg.includes('Engine started');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Engine running! You updated the page and logged to console.' : 'Update #status textContent to "Engine: Active" and log "Engine started".' };
            },
            hint: 'Use document.getElementById("status").textContent = "Engine: Active"; and console.log("Engine started");',
            solution: { js: 'document.getElementById("status").textContent = "Engine: Active";\nconsole.log("Engine started");' },
          },
          theoryQuestions: [
            {
              q: 'In the car analogy for web development, what does `JavaScript` represent?',
              options: ['The engine that provides movement and power', 'The chassis and doors', 'The paint color'],
              answer: 0,
              why: 'HTML builds the body/structure, CSS adds paint/styling, and JavaScript is the engine powering interactivity.',
              hint: 'Which car part makes the car actually move and respond?',
            },
            {
              q: 'Which runtime lets JavaScript run on the server side to manage databases and files?',
              options: ['Node.js', 'HTML5', 'CSS Grid'],
              answer: 0,
              why: 'Node.js executes JavaScript outside the browser on backend servers.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `document.getElementById("status").textContent = "Ready";` do when run in a browser?',
              options: ['Reloads the whole website from the server', 'Updates the text inside #status immediately without refreshing the page', 'Deletes the CSS stylesheet'],
              answer: 1,
              why: 'Client-side JavaScript updates DOM content dynamically without forcing a full page reload.',
            },
          ],
        },
        {
          title: '2. Compiled vs. Interpreted Languages',
          explanation: 'Languages differ in how computers translate human-readable source code into instructions the CPU can execute. JavaScript was designed to run immediately in browsers without a manual compile step.',
          analogy: 'Think of translating a speech: a compiled language translates the whole book before going on stage (fast delivery), while an interpreted language translates sentence by sentence live as you speak.',
          points: [
            '`Compiled`: Source code is converted into machine language before execution (`C`, `C++`, `Java`). This makes execution very fast.',
            '`Interpreted`: Code runs directly line-by-line at runtime without being pre-compiled (`JavaScript`). Easier to test and run, though typically slower than compiled code.',
          ],
          syntax: 'Compiled: Source -> Compiler -> Machine Code -> Run\nInterpreted: Source -> Interpreter reads & runs line by line',
          code: {
            html: '<p>Watch line-by-line execution order in the Console Output.</p>',
            css: '',
            js: 'console.log("Line 1 executes first");\nconsole.log("Line 2 executes second");\nconsole.log("Line 3 executes third");',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Line-by-Line Execution',
            prompt: 'Log two messages in order: `"Step 1: Read"` first, then `"Step 2: Run"`.',
            tasks: [
              'Log `"Step 1: Read"` on the first line',
              'Log `"Step 2: Run"` on the second line',
            ],
            checks: ['Logs "Step 1: Read"', 'Logs "Step 2: Run" after Step 1'],
            verify: ({ logs }) => {
              const arr = logs.map(l => l.text);
              const i1 = arr.findIndex(t => t.includes('Step 1: Read'));
              const i2 = arr.findIndex(t => t.includes('Step 2: Run'));
              const c1 = i1 !== -1;
              const c2 = i2 > i1;
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Exact sequential execution verified!' : 'Log "Step 1: Read" followed by "Step 2: Run".' };
            },
            hint: 'Put console.log("Step 1: Read"); before console.log("Step 2: Run");.',
            solution: { js: 'console.log("Step 1: Read");\nconsole.log("Step 2: Run");' },
          },
          theoryQuestions: [
            {
              q: 'How does an `interpreted` language execute code?',
              options: ['It converts the entire program to a binary executable first', 'It runs code directly line-by-line at runtime', 'It only renders static HTML tags'],
              answer: 1,
              why: 'Interpreted code is executed line-by-line at runtime without pre-compiling.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why can you edit a `.js` file, refresh your browser, and see results right away without running a compiler command?',
              options: ['Because browsers interpret JavaScript directly at runtime', 'Because JavaScript is a CSS rule', 'Because HTML skips JavaScript'],
              answer: 0,
              why: 'Browsers contain a JavaScript engine that reads and runs JS directly on load.',
            },
          ],
        },
        {
          title: '3. Markup vs. Scripting vs. Programming Languages',
          explanation: 'Web developers combine different categories of languages, each built for a clear purpose, execution model, and level of complexity.',
          points: [
            '`Markup Language`: Defines structure and presentation (`HTML`). Directly rendered by the browser; simpler complexity.',
            '`Scripting Language`: Automates tasks and controls program flow (`JavaScript`, `Python`, `PHP`). Interpreted or compiled; intermediate complexity.',
            '`Programming Language`: Builds full standalone software (`C`, `C++`, `Java`, `C#`). Compiled; higher complexity.',
          ],
          syntax: 'Markup (HTML) -> Structure\nScripting (JavaScript, Python) -> Automation & Flow\nProgramming (C++, Java, C#) -> Compiled Software',
          code: {
            html: '<div id="compare"></div>',
            css: '',
            js: 'const langs = { markup: "HTML", scripting: "JavaScript", compiled: "C++" };\nconsole.log("Markup:", langs.markup);\nconsole.log("Scripting:", langs.scripting);\ndocument.getElementById("compare").textContent = langs.markup + " + " + langs.scripting;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Language Categories',
            prompt: 'Log `"Markup: HTML"` and `"Scripting: JavaScript"` to the console.',
            tasks: ['Log `"Markup: HTML"`', 'Log `"Scripting: JavaScript"`'],
            checks: ['Logs "Markup: HTML"', 'Logs "Scripting: JavaScript"'],
            verify: ({ logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = txt.includes('Markup: HTML');
              const c2 = txt.includes('Scripting: JavaScript');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Both language roles logged clearly!' : 'Log both "Markup: HTML" and "Scripting: JavaScript".' };
            },
            hint: 'Use console.log("Markup: HTML"); and console.log("Scripting: JavaScript");.',
            solution: { js: 'console.log("Markup: HTML");\nconsole.log("Scripting: JavaScript");' },
          },
          theoryQuestions: [
            {
              q: 'Which category does `HTML` belong to?',
              options: ['Markup Language', 'Compiled Programming Language', 'Scripting Language'],
              answer: 0,
              why: 'HTML is a markup language used to structure web content.',
            },
            {
              q: 'Which pair lists examples of `scripting languages`?',
              options: ['HTML and CSS', 'JavaScript, Python, and PHP', 'C++ and C#'],
              answer: 1,
              why: 'JavaScript, Python, and PHP are scripting languages used for automation and control flow.',
            },
          ],
          practicalQuestions: [
            {
              q: 'You need to build a button that checks user input and updates the page. Which language category handles that logic?',
              options: ['Markup Language (HTML)', 'Scripting Language (JavaScript)', 'Image format (PNG)'],
              answer: 1,
              why: 'JavaScript handles automation, conditions, and dynamic behavior.',
            },
          ],
        },
        {
          title: '4. Why Is JavaScript So Popular?',
          explanation: 'JavaScript is the most widely used language in web development because it combines universal browser support with full-stack versatility.',
          points: [
            '`Easy to Learn` & `Fast to Run`: Familiar C-like syntax and no manual compile step.',
            '`Universal Browser Support`: Runs natively in all major web browsers.',
            '`Frontend + Backend`: Powers interactive UIs in the browser AND backend APIs via `Node.js`.',
            '`Versatile & Evolving`: Used for websites, mobile apps, desktop apps, and games, backed by a huge community.',
          ],
          syntax: 'Frontend (Browser) + Backend (Node.js) + Mobile + Desktop + Games = JavaScript Everywhere',
          code: {
            html: '<ul id="reasons"></ul>',
            css: '',
            js: 'const reasons = ["All Browsers", "Frontend + Backend", "Versatile", "Big Community"];\nreasons.forEach(r => console.log("JS Benefit:", r));\ndocument.getElementById("reasons").innerHTML = reasons.map(r => "<li>" + r + "</li>").join("");',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · JS Superpowers',
            prompt: 'Add `"Fast to Run"` to the `reasons` list or log `"Full-Stack JS"` to the console.',
            tasks: ['Include `"Full-Stack JS"` in a `console.log()`'],
            checks: ['Logs "Full-Stack JS"'],
            verify: ({ logs }) => {
              const c1 = logs.some(l => l.text.includes('Full-Stack JS'));
              return { ok: c1, checks: [c1], msg: c1 ? 'Great! JavaScript truly runs across the full stack.' : 'Add console.log("Full-Stack JS");' };
            },
            hint: 'Add console.log("Full-Stack JS"); at the bottom of the JS tab.',
            solution: { js: 'const reasons = ["All Browsers", "Frontend + Backend", "Versatile", "Big Community"];\nreasons.forEach(r => console.log("JS Benefit:", r));\nconsole.log("Full-Stack JS");' },
          },
          theoryQuestions: [
            {
              q: 'Why can one developer build both the frontend and backend of an app using only JavaScript?',
              options: ['Because JavaScript runs in browsers (frontend) and Node.js (backend)', 'Because CSS runs databases', 'Because HTML compiles to machine code'],
              answer: 0,
              why: 'JavaScript works client-side in every browser and server-side with Node.js.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which statement about JavaScript popularity is FALSE?',
              options: ['It works in all major browsers', 'It can only be used for static text styling', 'It has a large developer community'],
              answer: 1,
              why: 'JavaScript powers interactivity, apps, games, and backend services—far beyond static styling.',
            },
          ],
        },
        {
          title: '5. Three Ways to Use JavaScript (<script>, Inline, External .js)',
          explanation: 'You can connect JavaScript to HTML in three ways depending on project size: embedded `<script>` tags, inline event attributes, or external `.js` files.',
          points: [
            '`Embedded <script>`: Code placed directly inside `<script>...</script>` in `<head>` or `<body>`. Handy for tiny demos.',
            '`Inline Event Attributes`: Code inside HTML attributes like `<button onclick="alert(\'Hi\')">`. Simple, but mixes HTML & JS.',
            '`External .js File`: Separate `script.js` linked via `<script src="script.js"></script>`. Best practice for organized, large projects.',
          ],
          syntax: '<!-- Embedded -->\n<script>console.log("Embedded");<\/script>\n\n<!-- Inline -->\n<button onclick="console.log(\'Clicked\')">Click</button>\n\n<!-- External (Best for real projects) -->\n<script src="script.js"><\/script>',
          code: {
            html: '<button id="inlineBtn" onclick="console.log(\'Inline attribute ran!\')">Inline Click</button>\n<p id="extMsg">JS tab simulates external script.js</p>',
            css: 'button { padding: 8px 14px; border-radius: 6px; border: none; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }',
            js: 'console.log("External/script tab loaded cleanly!");\ndocument.getElementById("extMsg").textContent = "Loaded from JS tab!";',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Embedded/External & Inline Click',
            prompt: 'Write JS that logs `"External JS ready"` and updates `#extMsg` textContent to `"Clean Separation"`.',
            tasks: [
              'Log `"External JS ready"`',
              'Set `#extMsg` textContent to `"Clean Separation"`',
            ],
            checks: ['Logs "External JS ready"', '#extMsg equals "Clean Separation"'],
            verify: ({ doc, logs }) => {
              const c1 = logs.some(l => l.text.includes('External JS ready'));
              const c2 = (doc && doc.getElementById('extMsg')?.textContent.trim()) === 'Clean Separation';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean! External JS keeps HTML and behavior separated.' : 'Check your console.log and #extMsg textContent.' };
            },
            hint: 'Use console.log("External JS ready"); and document.getElementById("extMsg").textContent = "Clean Separation";',
            solution: { js: 'console.log("External JS ready");\ndocument.getElementById("extMsg").textContent = "Clean Separation";' },
          },
          theoryQuestions: [
            {
              q: 'Which way of using JavaScript is best for large, maintainable web projects?',
              options: ['External .js files linked with <script src="script.js">', 'Inline onclick attributes on every tag', 'Putting all code inside HTML title tags'],
              answer: 0,
              why: 'External .js files keep HTML structure and JS logic separate, reusable, and easier to debug.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Must the `<script>` tag always be placed inside `<head>`?',
              options: ['Yes, placing it in <body> is invalid HTML', 'No, <script> can be placed in <head> or at the end of <body>', 'Only inline scripts go in <body>'],
              answer: 1,
              why: 'Placing `<script>` near the bottom of `<body>` (or using defer) ensures HTML elements exist before JS runs.',
            },
          ],
        },
        {
          title: '6. Starting JavaScript: Editors & DevTools Console',
          explanation: 'To write and test JavaScript efficiently, developers pair a dedicated code editor with the browser Developer Console (`F12`).',
          points: [
            '`Code Editors`: `VS Code`, `Sublime Text`, and `Atom` provide syntax highlighting and autocomplete.',
            '`File Extension`: Save standalone JavaScript files with the `.js` extension (e.g., `script.js`).',
            '`Browser Console`: Press `F12` in Chrome/Firefox to inspect errors and print debug values with `console.log()`.',
          ],
          syntax: '// In script.js\nconsole.log("Hello, world!");',
          code: {
            html: '<h3>DevTools Console Practice</h3>\n<p>Check the Console Output panel below the preview.</p>',
            css: '',
            js: 'console.log("Hello, world!");\nconsole.warn("Sample warning message");',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · First Console Output',
            prompt: 'Print `"Hello, world!"` and `"Debugging works!"` using `console.log()`.',
            tasks: ['Log `"Hello, world!"`', 'Log `"Debugging works!"`'],
            checks: ['Logs "Hello, world!"', 'Logs "Debugging works!"'],
            verify: ({ logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = txt.includes('Hello, world!');
              const c2 = txt.includes('Debugging works!');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Console output verified!' : 'Log both exact messages with console.log().' };
            },
            hint: 'Write console.log("Hello, world!"); and console.log("Debugging works!");',
            solution: { js: 'console.log("Hello, world!");\nconsole.log("Debugging works!");' },
          },
          theoryQuestions: [
            {
              q: 'Which built-in browser tool (`F12`) displays `console.log()` messages and JavaScript errors?',
              options: ['Developer Console', 'Bookmarks Bar', 'Print Preview'],
              answer: 0,
              why: 'The browser Developer Tools Console displays console.log output and runtime errors.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `console.log(10 + 5);` print in the browser console?',
              options: ['"10 + 5"', '15', 'Nothing'],
              answer: 1,
              why: 'JavaScript evaluates the expression 10 + 5 first, then logs the result 15.',
            },
          ],
        },
        {
          title: '7. Variables & Constants (let vs. var & const)',
          explanation: 'A variable is a named memory container for storing data temporarily. Modern JavaScript prefers `let` and `const` over the older `var` keyword.',
          analogy: 'Think of `let` as a labeled whiteboard you can erase and rewrite inside one room (block scope), `const` as an engraved plaque locked after creation, and `var` as an old sticky note that leaks across rooms.',
          points: [
            '`Declaration & Initialization`: `let age;` declares a variable; `age = 22;` stores a value in it.',
            '`let vs. var (Scope)`: `let` is block-scoped (stays inside `{ }` braces), whereas `var` is function-scoped and leaks out of `if`/`for` blocks.',
            '`let vs. var (Redeclaration)`: `var` lets you accidentally redeclare the same name in the same scope; `let` prevents this bug.',
            '`const`: Declares a fixed constant that cannot be reassigned (`const myBirthday = "3rd August";`).',
          ],
          syntax: 'let age = 22;           // Reassignable, block-scoped\nconst PI = 3.14;        // Fixed, cannot be reassigned\nvar legacy = "old";     // Function-scoped (avoid)',
          code: {
            html: '<p id="varOut">Check Console Output</p>',
            css: '',
            js: 'const school = "WE ATS";\nlet score = 80;\nscore = 92; // Reassigning let is allowed\nconsole.log(school, "Score:", score);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 7 Practical · let & const',
            prompt: 'Declare `const city = "Cairo"` and `let year = 2025`, update `year` to `2026`, and log both.',
            tasks: ['Use `const city = "Cairo"`', 'Declare `let year = 2025` and reassign to `2026`', 'Log `city` and `year`'],
            checks: ['Uses const city', 'Uses let year & reassigns 2026', 'Logs Cairo & 2026'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\bconst\s+city\b/.test(js);
              const c2 = /\blet\s+year\b/.test(js) && txt.includes('2026');
              const c3 = txt.includes('Cairo') && txt.includes('2026');
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Awesome! You used const and let properly.' : 'Check const city, let year reassigned to 2026, and console.log.' };
            },
            hint: 'const city = "Cairo"; let year = 2025; year = 2026; console.log(city, year);',
            solution: { js: 'const city = "Cairo";\nlet year = 2025;\nyear = 2026;\nconsole.log(city, year);' },
          },
          theoryQuestions: [
            {
              q: 'Which statement accurately compares `var` and `let`?',
              options: ['Both are block-scoped', 'var is function-scoped and allows redeclaration; let is block-scoped and forbids redeclaration in the same scope', 'let cannot be reassigned'],
              answer: 1,
              why: 'let fixes two classic var pitfalls: block scoping and disallowing duplicate declarations in the same scope.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What happens if you run `const PI = 3.14; PI = 3.15;`?',
              options: ['PI updates to 3.15', 'JavaScript throws a TypeError because const cannot be reassigned', 'PI becomes undefined'],
              answer: 1,
              why: 'Constants declared with const cannot be reassigned after initialization.',
            },
          ],
        },
        {
          title: '8. Data Types (Primitive vs. Reference & typeof)',
          explanation: 'JavaScript groups values into two main categories: simple Primitive types (worked with directly by value) and complex Reference types (collections accessed by memory reference).',
          points: [
            '`Primitive Types` (Single values): `Number` (`5`, `3.14`), `String` (`"Hello"`), `Boolean` (`true`, `false`), `Null` (intentional empty), `Undefined` (declared, no value yet).',
            '`Reference Types` (Collections): `Object` (`{ name: "Asmaa", age: 21 }`) and `Array` (`[1, 2, 3]`).',
            '`typeof` Operator: Inspects the type of a variable (`typeof 42` -> `"number"`, `typeof "Hi"` -> `"string"`).',
          ],
          syntax: 'let count = 5;                // Number (Primitive)\nlet user = "Asmaa";           // String (Primitive)\nlet passed = true;            // Boolean (Primitive)\nlet empty = null;             // Null\nlet pending;                  // Undefined\nlet list = [1, 2, 3];         // Array (Reference)',
          code: {
            html: '<p>Inspect data types with typeof in the Console Output.</p>',
            css: '',
            js: 'let age = 21;\nlet name = "Asmaa";\nlet active = true;\nlet missing;\nlet nums = [1, 2, 3];\nconsole.log(typeof age, typeof name, typeof active, typeof missing, typeof nums);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 8 Practical · Inspecting Types with typeof',
            prompt: 'Create a string `topic = "JS"`, a number `grade = 100`, a boolean `ok = true`, and an array `items = [10, 20]`, then log `typeof topic`, `typeof grade`, and `typeof ok`.',
            tasks: ['Declare string, number, boolean, and array variables', 'Log `typeof` results to console'],
            checks: ['Uses typeof', 'Logs "string"', 'Logs "number"', 'Logs "boolean"'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\btypeof\b/.test(js);
              const c2 = txt.includes('string');
              const c3 = txt.includes('number');
              const c4 = txt.includes('boolean');
              return { ok: c1 && c2 && c3 && c4, checks: [c1, c2, c3, c4], msg: c1 && c2 && c3 && c4 ? 'All primitive types identified!' : 'Log typeof for your string, number, and boolean variables.' };
            },
            hint: 'console.log(typeof topic, typeof grade, typeof ok);',
            solution: { js: 'const topic = "JS";\nconst grade = 100;\nconst ok = true;\nconst items = [10, 20];\nconsole.log(typeof topic, typeof grade, typeof ok, Array.isArray(items));' },
          },
          theoryQuestions: [
            {
              q: 'Which of the following is a `Reference` data type rather than a Primitive type?',
              options: ['Boolean (true)', 'Array ([1, 2, 3])', 'Undefined'],
              answer: 1,
              why: 'Arrays and Objects are reference data types that hold multiple items via a memory reference.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `let score; console.log(typeof score);` output?',
              options: ['"null"', '"undefined"', '"number"'],
              answer: 1,
              why: 'A declared variable with no assigned value holds undefined.',
            },
          ],
        },
        {
          title: '9. JavaScript Operators (Arithmetic, Assignment, Comparison & Logical)',
          explanation: 'Operators combine or compare operands (values) to produce new results. In `4 + 5`, `4` and `5` are operands and `+` is the operator.',
          points: [
            '`Arithmetic`: `+` (add), `-` (subtract), `*` (multiply), `/` (divide), `%` (remainder), `++` (add 1), `--` (subtract 1).',
            '`Assignment`: `=`, `+=`, `-=`, `*=`, `/=`, `%=` (`a += 10` means `a = a + 10`).',
            '`Comparison`: `==` (loose equal with type coercion), `===` (strict equal: same value AND same type), `!=`, `!==`, `>`, `>=`, `<`, `<=`.',
            '`Logical`: `&&` (AND: both true), `||` (OR: at least one true), `!` (NOT: flips true/false).',
          ],
          syntax: 'let a = 20; a += 10;        // 30\n20 % 6                      // 2 (remainder)\n5 === "5"                   // false (strict type check)\n(10 < 20 && 5 === 5)        // true',
          code: {
            html: '<p id="opRes">Waiting...</p>',
            css: '',
            js: 'let total = 50;\ntotal += 25;\nconst exactMatch = (75 === "75");\nconst canPass = (total >= 60 && !exactMatch);\nconsole.log("Total:", total, "Strict:", exactMatch, "Pass:", canPass);\ndocument.getElementById("opRes").textContent = "Total: " + total + " | Pass: " + canPass;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 9 Practical · Operators Challenge',
            prompt: 'Start with `let points = 40;`, add `30` with `+=`, compute `let rem = points % 6;`, check `let passed = points >= 60 && rem === 4;`, and log `points`, `rem`, and `passed`.',
            tasks: ['Use `+=` to update `points` to 70', 'Use `%` for remainder (`70 % 6` = 4)', 'Use `===` and `&&` for `passed` (true)', 'Log `points`, `rem`, and `passed`'],
            checks: ['Uses +=', 'Uses % and === and &&', 'Logs 70, 4, true'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\+=/.test(js);
              const c2 = /%/.test(js) && /===/.test(js) && /&&/.test(js);
              const c3 = txt.includes('70') && txt.includes('4') && txt.includes('true');
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Operators mastered! 70 % 6 is 4 and passed is true.' : 'Use +=, %, ===, && and log points, rem, and passed.' };
            },
            hint: 'let points = 40; points += 30; let rem = points % 6; let passed = points >= 60 && rem === 4; console.log(points, rem, passed);',
            solution: { js: 'let points = 40;\npoints += 30;\nlet rem = points % 6;\nlet passed = points >= 60 && rem === 4;\nconsole.log(points, rem, passed);' },
          },
          theoryQuestions: [
            {
              q: 'What is the key difference between `==` and `===`?',
              options: ['There is no difference', '=== checks both value AND data type without type coercion, while == coerces types', '== only works on strings'],
              answer: 1,
              why: '5 == "5" is true after type coercion, whereas 5 === "5" is false because number !== string.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `!(10 === 20) && (5 > 2)` evaluate to?',
              options: ['true', 'false', 'undefined'],
              answer: 0,
              why: '!(false) is true, and 5 > 2 is true, so true && true evaluates to true.',
            },
          ],
        },
      ],
    },
    {
      id: 'u11l2',
      lessonNumber: 2,
      chapterNumber: 12,
      title: 'Conditionals, Loops & Functions',
      summary: 'if/else/else if, ternary ? :, switch-case-break-default, while/do-while/for loops, functions, arrows & built-ins.',
      filmHref: 'ch12/',
      topics: [
        {
          title: '1. Conditional Statements: if, else & else if',
          explanation: 'Conditional statements steer program execution based on true/false checks. Chain `if`, `else if`, and `else` to test multiple cases in order.',
          points: [
            '`if (condition)`: Executes its `{ }` block only when the condition is true.',
            '`else`: Runs as the fallback when the `if` condition is false.',
            '`else if`: Checks additional conditions sequentially, stopping at the first true branch.',
          ],
          syntax: 'if (score >= 85) {\n  console.log("Excellent");\n} else if (score >= 60) {\n  console.log("Pass");\n} else {\n  console.log("Try again");\n}',
          code: {
            html: '<p id="gradeOut">Pending...</p>',
            css: '',
            js: 'let score = 78;\nlet label = "";\nif (score >= 85) { label = "Excellent"; }\nelse if (score >= 60) { label = "Pass"; }\nelse { label = "Review"; }\nconsole.log("Grade:", label);\ndocument.getElementById("gradeOut").textContent = label;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Temperature Check',
            prompt: 'Write an `if / else if / else` on `temp = 32`: log `"Hot"` if `>= 30`, `"Warm"` if `>= 20`, else `"Cool"`.',
            tasks: ['Use `if`, `else if`, and `else`', 'Log `"Hot"` for `temp = 32`'],
            checks: ['Uses if / else if / else', 'Logs "Hot"'],
            verify: ({ js, logs }) => {
              const c1 = /\bif\b/.test(js) && /\belse\s+if\b/.test(js) && /\belse\b/.test(js);
              const c2 = logs.some(l => l.text.includes('Hot'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Conditionals branched cleanly!' : 'Check your if / else if / else branches and console.log.' };
            },
            hint: 'let temp = 32; if (temp >= 30) console.log("Hot"); else if (temp >= 20) console.log("Warm"); else console.log("Cool");',
            solution: { js: 'let temp = 32;\nif (temp >= 30) {\n  console.log("Hot");\n} else if (temp >= 20) {\n  console.log("Warm");\n} else {\n  console.log("Cool");\n}' },
          },
          theoryQuestions: [
            {
              q: 'In an `if / else if / else` chain, what happens once one `else if` condition evaluates to `true`?',
              options: ['Its block runs and the remaining else if / else blocks are skipped', 'All remaining blocks also run', 'The script restarts'],
              answer: 0,
              why: 'JavaScript executes only the first matching branch and skips the rest of the chain.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `let score = 55; if (score >= 60) { console.log("Pass"); } else { console.log("Failed"); }` print?',
              options: ['"Pass"', '"Failed"', 'undefined'],
              answer: 1,
              why: '55 >= 60 is false, so execution jumps to the else block and logs "Failed".',
            },
          ],
        },
        {
          title: '2. Ternary Operator (? :)',
          explanation: 'The ternary operator is a compact one-line shorthand for `if...else` that evaluates a condition and directly returns one of two values.',
          points: [
            'Syntax: `condition ? expressionIfTrue : expressionIfFalse`.',
            'Returns `expression1` when `condition` is true, or `expression2` when false.',
            'Ideal for assigning short conditional values cleanly.',
          ],
          syntax: 'let marks = 75;\nlet result = (marks >= 40) ? "pass" : "fail";\nconsole.log(`You ${result} the exam.`);',
          code: {
            html: '<p id="badge">Status</p>',
            css: '',
            js: 'let marks = 75;\nlet result = (marks >= 40) ? "pass" : "fail";\nconsole.log("Result:", result);\ndocument.getElementById("badge").textContent = result;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Ternary Shorthand',
            prompt: 'Use a ternary operator `? :` on `age = 19` to assign `"Adult"` (`>= 18`) or `"Minor"` to `role`, then log `role`.',
            tasks: ['Use `? :` ternary expression', 'Log `"Adult"`'],
            checks: ['Uses ? : ternary', 'Logs "Adult"'],
            verify: ({ js, logs }) => {
              const c1 = /\?[\s\S]*:/.test(js);
              const c2 = logs.some(l => l.text.includes('Adult'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean one-line ternary!' : 'Use condition ? "Adult" : "Minor" and log it.' };
            },
            hint: 'const age = 19; const role = age >= 18 ? "Adult" : "Minor"; console.log(role);',
            solution: { js: 'const age = 19;\nconst role = age >= 18 ? "Adult" : "Minor";\nconsole.log(role);' },
          },
          theoryQuestions: [
            {
              q: 'How many operands (parts) does the ternary operator `cond ? a : b` take?',
              options: ['Two', 'Three (condition, true value, false value)', 'Four'],
              answer: 1,
              why: '"Ternary" means three parts: the condition before ?, the true result, and the false result after :.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What is `let msg = 12 % 2 === 0 ? "Even" : "Odd";`?',
              options: ['"Even"', '"Odd"', '0'],
              answer: 0,
              why: '12 % 2 equals 0, so the condition is true and "Even" is returned.',
            },
          ],
        },
        {
          title: '3. Switch Statement (switch, case, break, default)',
          explanation: 'A `switch` statement evaluates an expression once and compares it against multiple `case` options, running the matching block.',
          points: [
            '`switch (expression)`: Evaluates `expression` once and checks matching `case` values.',
            '`break`: Stops execution inside the `switch` so it does not fall through into the next `case`.',
            '`default`: Optional fallback block that runs when none of the `case` values match.',
          ],
          syntax: 'switch (game) {\n  case "throwball":\n    console.log("Throwball");\n    break;\n  case "football":\n    console.log("I love football!");\n    break;\n  default:\n    console.log("Other game");\n}',
          code: {
            html: '<p id="swOut">Sport</p>',
            css: '',
            js: 'let game = "football";\nswitch (game) {\n  case "cricket": console.log("Cricket fan!"); break;\n  case "football": console.log("I love football!"); break;\n  default: console.log("Other games");\n}',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Switch Day Picker',
            prompt: 'Write a `switch` on `day = "Fri"` with cases `"Mon"`, `"Fri"` (logging `"Weekend!"` + `break`), and `default`.',
            tasks: ['Use `switch`, `case`, `break`, and `default`', 'Log `"Weekend!"`'],
            checks: ['Uses switch/case/break/default', 'Logs "Weekend!"'],
            verify: ({ js, logs }) => {
              const c1 = /\bswitch\b/.test(js) && /\bcase\b/.test(js) && /\bbreak\b/.test(js) && /\bdefault\b/.test(js);
              const c2 = logs.some(l => l.text.includes('Weekend!'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Switch statement matched and broke cleanly!' : 'Check switch, case "Fri", break, default, and log "Weekend!".' };
            },
            hint: 'switch (day) { case "Mon": ... break; case "Fri": console.log("Weekend!"); break; default: ... }',
            solution: { js: 'const day = "Fri";\nswitch (day) {\n  case "Mon":\n    console.log("Workday");\n    break;\n  case "Fri":\n    console.log("Weekend!");\n    break;\n  default:\n    console.log("Regular day");\n}' },
          },
          theoryQuestions: [
            {
              q: 'Why do we put `break;` at the end of each `case` inside a `switch`?',
              options: ['To exit the switch so later cases do not run accidentally', 'To restart the switch loop', 'To declare a variable'],
              answer: 0,
              why: 'Without break, JavaScript "falls through" and executes subsequent case blocks.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If `let tier = "Gold";` and `switch (tier)` has cases `"Bronze"`, `"Silver"`, and `default`, what runs?',
              options: ['"Bronze"', 'The default block', 'An infinite loop'],
              answer: 1,
              why: 'When no case matches the expression, the default block executes.',
            },
          ],
        },
        {
          title: '4. While & Do...While Loops',
          explanation: 'Loops repeat a block of code as long as a condition holds true. The key difference between `while` and `do...while` is when the condition is checked.',
          points: [
            '`while (condition)`: Checks the condition BEFORE each run. If false at the start, it runs 0 times.',
            '`do { ... } while (condition);`: Runs the body FIRST, then checks the condition—guaranteeing at least ONE execution even if the condition is false.',
            'Always update your counter (e.g. `i++`) inside the loop to avoid an infinite loop!',
          ],
          syntax: 'let i = 0;\nwhile (i < 5) { console.log(i); i++; }\n\nlet j = 10;\ndo { console.log(j); j++; } while (j < 5); // Runs once!',
          code: {
            html: '<p>Check Console Output for while vs do...while.</p>',
            css: '',
            js: 'let i = 0;\nwhile (i < 3) {\n  console.log("while:", i);\n  i++;\n}\nlet x = 5;\ndo {\n  console.log("do...while ran once with x =", x);\n  x++;\n} while (x < 5);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Countdown with while',
            prompt: 'Use a `while` loop starting at `let n = 3` that logs `n` down to `1` (`3`, `2`, `1`), decrementing with `n--`.',
            tasks: ['Use a `while` loop', 'Log `3`, `2`, and `1`'],
            checks: ['Uses while loop', 'Logs 3, 2, 1'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text.trim());
              const c1 = /\bwhile\b/.test(js);
              const c2 = ['3', '2', '1'].every(v => txt.includes(v));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Countdown complete!' : 'Write a while loop logging 3, 2, 1.' };
            },
            hint: 'let n = 3; while (n >= 1) { console.log(n); n--; }',
            solution: { js: 'let n = 3;\nwhile (n >= 1) {\n  console.log(n);\n  n--;\n}' },
          },
          theoryQuestions: [
            {
              q: 'Which loop is guaranteed to execute its code block AT LEAST ONCE even if the condition starts out false?',
              options: ['while', 'do...while', 'for'],
              answer: 1,
              why: 'do...while runs the loop body first and checks the condition afterward.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `let i = 3; while (i < 3) { console.log(i); i++; }` output?',
              options: ['0, 1, 2', '3', 'Nothing'],
              answer: 2,
              why: '3 < 3 is immediately false, so the while loop body never executes.',
            },
          ],
        },
        {
          title: '5. For Loop, break & continue',
          explanation: 'A `for` loop combines initialization, stopping condition, and step increment in one tidy header. Inside any loop, `break` and `continue` give fine-grained control.',
          points: [
            '`for (begin; condition; step)`: `begin` runs once; `condition` checks before each pass; `step` runs after each pass.',
            '`break`: Exits the loop immediately and skips all remaining iterations.',
            '`continue`: Skips ONLY the current iteration and jumps straight to the next step.',
          ],
          syntax: 'for (let i = 0; i < 6; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 5) break;    // stop at 5\n  console.log(i);        // 0, 1, 3, 4\n}',
          code: {
            html: '<p>Check Console Output for break and continue.</p>',
            css: '',
            js: 'for (let i = 0; i < 6; i++) {\n  if (i === 2) continue;\n  if (i === 5) break;\n  console.log(i);\n}',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Skip & Stop',
            prompt: 'Write a `for` loop from `i = 1` to `6`: skip `i === 3` with `continue`, stop at `i === 6` with `break`, and log each kept number (`1, 2, 4, 5`).',
            tasks: ['Use `for`, `continue`, and `break`', 'Log `1`, `2`, `4`, `5` (skipping `3` and `6`)'],
            checks: ['Uses for + continue + break', 'Logs 1,2,4,5 without 3 or 6'],
            verify: ({ js, logs }) => {
              const arr = logs.map(l => l.text.trim());
              const c1 = /\bfor\b/.test(js) && /\bcontinue\b/.test(js) && /\bbreak\b/.test(js);
              const c2 = ['1', '2', '4', '5'].every(x => arr.includes(x)) && !arr.includes('3') && !arr.includes('6');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Loop control mastered!' : 'Use continue on 3, break on 6, and log 1, 2, 4, 5.' };
            },
            hint: 'for (let i = 1; i <= 6; i++) { if (i === 3) continue; if (i === 6) break; console.log(i); }',
            solution: { js: 'for (let i = 1; i <= 6; i++) {\n  if (i === 3) continue;\n  if (i === 6) break;\n  console.log(i);\n}' },
          },
          theoryQuestions: [
            {
              q: 'What is the difference between `break` and `continue` in a loop?',
              options: ['break exits the loop completely; continue skips only the current iteration', 'Both exit the loop completely', 'continue exits the program'],
              answer: 0,
              why: 'break terminates the entire loop; continue jumps to the next loop step.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How many times does `for (let i = 0; i < 5; i++) { console.log(i); }` run?',
              options: ['4 times', '5 times (0, 1, 2, 3, 4)', '6 times'],
              answer: 1,
              why: 'i takes values 0, 1, 2, 3, and 4—a total of 5 iterations.',
            },
          ],
        },
        {
          title: '6. User-Defined Functions, Parameters, return & Arrow Functions',
          explanation: 'A function is a reusable block of code that performs a specific task. You can define functions with `function` declarations, function expressions, or concise ES6 arrow functions (`=>`).',
          points: [
            '`Parameters vs. Arguments`: Parameters are placeholder names in the definition (`function add(a, b)`); arguments are the real values passed on call (`add(3, 4)`).',
            '`return`: Sends a value back to the caller. Without `return`, a function implicitly returns `undefined`.',
            '`Function Expression`: `const mul = function(x, y) { return x * y; };`',
            '`ES6 Arrow Function`: `const mul = (x, y) => x * y;` (concise `=>` syntax with implicit return for single expressions).',
          ],
          syntax: 'function add(a, b) { return a + b; }\nconst mul = (x, y) => x * y;\nconsole.log(add(3, 4), mul(3, 4)); // 7, 12',
          code: {
            html: '<p id="fnRes">Result</p>',
            css: '',
            js: 'function greet(name) {\n  return "Hello, " + name + "!";\n}\nconst double = n => n * 2;\nconsole.log(greet("Asmaa"));\nconsole.log("Double 6:", double(6));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Arrow Function & Return',
            prompt: 'Create an arrow function `area = (w, h) => w * h`, call `area(5, 8)`, and log the returned result (`40`).',
            tasks: ['Define arrow function `area` with `=>`', 'Log `area(5, 8)` (`40`)'],
            checks: ['Uses => arrow syntax', 'Logs 40'],
            verify: ({ js, logs }) => {
              const c1 = /=>/.test(js);
              const c2 = logs.some(l => l.text.includes('40'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Arrow function returned 40!' : 'Define const area = (w, h) => w * h and console.log(area(5, 8)).' };
            },
            hint: 'const area = (w, h) => w * h; console.log(area(5, 8));',
            solution: { js: 'const area = (w, h) => w * h;\nconsole.log(area(5, 8));' },
          },
          theoryQuestions: [
            {
              q: 'What does a JavaScript function return if it has NO `return` statement?',
              options: ['0', 'undefined', 'null'],
              answer: 1,
              why: 'Any function that finishes without executing a return statement implicitly returns undefined.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `const greet = name => "Hi " + name; console.log(greet("Alice"));` log?',
              options: ['"Hi name"', '"Hi Alice"', 'undefined'],
              answer: 1,
              why: 'The argument "Alice" fills the name parameter and returns "Hi Alice".',
            },
          ],
        },
        {
          title: '7. Function Scope (Global vs. Local)',
          explanation: 'Scope defines where variables are visible and accessible in your program, preventing name collisions between functions.',
          points: [
            '`Global Scope`: Variables declared outside any function are accessible everywhere in the script.',
            '`Local Scope`: Variables declared inside a function (or block with `let`/`const`) are private to that function.',
          ],
          syntax: 'const appName = "WE Portal"; // Global scope\nfunction show() {\n  const secret = 123;        // Local scope only\n  console.log(appName, secret);\n}',
          code: {
            html: '<p>Check Console Output for Global vs Local scope.</p>',
            css: '',
            js: 'const site = "WE School"; // Global\nfunction testScope() {\n  const msg = "Local message";\n  console.log(site, "-", msg);\n}\ntestScope();\nconsole.log("Outside:", site);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 7 Practical · Scope Isolation',
            prompt: 'Declare a global `const course = "JS"`, write a function `showCourse()` with a local variable `const unit = 11`, and log both inside `showCourse()`.',
            tasks: ['Declare global `course`', 'Declare local `unit = 11` inside `showCourse`', 'Call `showCourse()` to log `"JS 11"`'],
            checks: ['Defines showCourse()', 'Logs JS and 11'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /function\s+showCourse|const\s+showCourse/.test(js);
              const c2 = txt.includes('JS') && txt.includes('11');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Scope example verified!' : 'Define showCourse() with local unit = 11 and call it.' };
            },
            hint: 'const course = "JS"; function showCourse() { const unit = 11; console.log(course, unit); } showCourse();',
            solution: { js: 'const course = "JS";\nfunction showCourse() {\n  const unit = 11;\n  console.log(course, unit);\n}\nshowCourse();' },
          },
          theoryQuestions: [
            {
              q: 'Where is a variable declared inside a function accessible?',
              options: ['Globally across every file', 'Locally inside that function only', 'Only inside CSS'],
              answer: 1,
              why: 'Variables declared inside a function have local scope and cannot be accessed outside it.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If `function demo() { let x = 5; }` runs and then you run `console.log(x);` outside `demo`, what happens?',
              options: ['Logs 5', 'Throws a ReferenceError because x is local to demo', 'Logs 0'],
              answer: 1,
              why: 'x only exists inside demo(), so referencing x outside throws a ReferenceError.',
            },
          ],
        },
        {
          title: '8. Built-in Math, Conversion & Dialog Functions',
          explanation: 'JavaScript includes built-in global objects and functions for math calculations, converting text to numbers, and logging or prompting users.',
          points: [
            '`Math`: `Math.abs(x)`, `Math.ceil(x)` (round up), `Math.floor(x)` (round down), `Math.round(x)` (nearest), `Math.random()` (`0` to `<1`), `Math.max(...)`, `Math.min(...)`.',
            '`Type Conversion`: `parseInt("42px")` -> `42`, `parseFloat("3.14")` -> `3.14`, `Number("99")` -> `99`, `String(99)` -> `"99"`.',
            '`Dialogs & Output`: `console.log()` prints to DevTools, `alert()` shows a popup notice, `prompt()` asks the user for text.',
          ],
          syntax: 'Math.floor(4.9)    // 4\nMath.ceil(4.1)     // 5\nparseInt("25px")   // 25\nparseFloat("9.75") // 9.75',
          code: {
            html: '<p>Check Console Output for Math & conversions.</p>',
            css: '',
            js: 'console.log("floor(4.9):", Math.floor(4.9));\nconsole.log("ceil(4.1):", Math.ceil(4.1));\nconsole.log("max:", Math.max(12, 45, 7));\nconsole.log("parseFloat:", parseFloat("19.5kg"));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 8 Practical · Math & Parsing',
            prompt: 'Parse `"14.8"` with `parseFloat()`, round it up with `Math.ceil()`, and log the result (`15`).',
            tasks: ['Use `parseFloat()` and `Math.ceil()`', 'Log `15`'],
            checks: ['Uses parseFloat & Math.ceil', 'Logs 15'],
            verify: ({ js, logs }) => {
              const c1 = /parseFloat/.test(js) && /Math\.ceil/.test(js);
              const c2 = logs.some(l => l.text.includes('15'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Math.ceil(parseFloat("14.8")) -> 15!' : 'Combine Math.ceil(parseFloat("14.8")) and log it.' };
            },
            hint: 'console.log(Math.ceil(parseFloat("14.8")));',
            solution: { js: 'const num = Math.ceil(parseFloat("14.8"));\nconsole.log(num);' },
          },
          theoryQuestions: [
            {
              q: 'What range of numbers does `Math.random()` return?',
              options: ['From 1 to 100 inclusive', 'From 0 (inclusive) up to 1 (exclusive)', 'Only integers'],
              answer: 1,
              why: 'Math.random() generates a floating-point number in [0, 1).',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `Math.floor(4.9)` return?',
              options: ['4', '5', '4.5'],
              answer: 0,
              why: 'Math.floor() always rounds down to the nearest whole integer (4).',
            },
          ],
        },
        {
          title: '9. Built-in String & Date Functions',
          explanation: 'JavaScript strings and `Date` objects come packed with built-in properties and methods for inspecting text and reading current calendar values.',
          points: [
            '`String Methods`: `.length`, `.toUpperCase()`, `.toLowerCase()`, `.indexOf(sub)`, `.substring(start, end)`, `.trim()`.',
            '`Date Object`: `const d = new Date();` with `getFullYear()`, `getMonth()` (0-indexed: Jan=0), `getDate()` (1-31), `getDay()` (0=Sun..6=Sat), `Date.now()`.',
          ],
          syntax: 'const txt = "Hello World";\ntxt.indexOf("World")      // 6\ntxt.substring(6, 11)    // "World"\nnew Date().getFullYear() // e.g. 2026',
          code: {
            html: '<p>Check Console Output for String & Date helpers.</p>',
            css: '',
            js: 'const text = "  Hello World  ";\nconsole.log("Trimmed:", text.trim());\nconsole.log("Upper:", text.trim().toUpperCase());\nconsole.log("indexOf World:", text.trim().indexOf("World"));\nconst today = new Date();\nconsole.log("Year:", today.getFullYear(), "Month(0-11):", today.getMonth());',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 9 Practical · String Extract & Year',
            prompt: 'Given `const s = "  JavaScript  ";`, use `.trim()`, `.toUpperCase()`, and `.substring(0, 4)` to log `"JAVA"` plus `new Date().getFullYear()`.',
            tasks: ['Use `.trim()` and `.toUpperCase()` / `.substring()`', 'Log `"JAVA"` and current year via `getFullYear()`'],
            checks: ['Uses trim & getFullYear', 'Logs "JAVA"', 'Logs 4-digit year'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\.trim\s*\(/.test(js) && /getFullYear\s*\(/.test(js);
              const c2 = txt.includes('JAVA');
              const c3 = /\b20\d{2}\b/.test(txt);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'String and Date methods verified!' : 'Trim s, extract "JAVA", and log new Date().getFullYear().' };
            },
            hint: 'const s = "  JavaScript  "; console.log(s.trim().toUpperCase().substring(0, 4), new Date().getFullYear());',
            solution: { js: 'const s = "  JavaScript  ";\nconsole.log(s.trim().toUpperCase().substring(0, 4));\nconsole.log(new Date().getFullYear());' },
          },
          theoryQuestions: [
            {
              q: 'Why does `new Date().getMonth()` return `5` for June?',
              options: ['Because JavaScript months are 0-indexed (0 = January, 5 = June)', 'Because June has 5 weeks', 'It is a browser bug'],
              answer: 0,
              why: 'In JavaScript Date, getMonth() returns 0 for January through 11 for December.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `"Hello".substring(1, 3)` return?',
              options: ['"Hel"', '"el"', '"llo"'],
              answer: 1,
              why: 'substring(1, 3) takes index 1 ("e") up to—but not including—index 3 ("l"), returning "el".',
            },
          ],
        },
      ],
    },
    {
      id: 'u11l3',
      lessonNumber: 3,
      chapterNumber: 13,
      title: 'Arrays, Objects & Introduction to the DOM',
      summary: '0-indexed arrays, length, reverse, sort, push/pop/shift/unshift, objects, array/object loops, DOM tree & browser events.',
      filmHref: 'ch13/',
      topics: [
        {
          title: '1. JavaScript Arrays, 0-Indexing, length, reverse() & sort()',
          explanation: 'An array stores multiple values inside one variable using square brackets `[ ]`. Positions are numbered starting from `0`.',
          points: [
            '`0-Indexed Access`: `subjects[0]` accesses the FIRST item; `subjects[subjects.length - 1]` accesses the last item.',
            '`.length`: Returns the total count of elements in the array.',
            '`.reverse()`: Reverses the array elements in place.',
            '`.sort()`: Arranges items alphabetically (for strings) or via a compare function.',
          ],
          syntax: 'let subjects = ["English", "Math", "Physics"];\nsubjects[0]        // "English"\nsubjects.length    // 3\nsubjects.reverse() // ["Physics", "Math", "English"]',
          code: {
            html: '<p id="arrOut">Array info</p>',
            css: '',
            js: 'let subjects = ["English", "Math", "Physics", "Arabic"];\nconsole.log("First:", subjects[0], "Length:", subjects.length);\nconsole.log("Sorted:", [...subjects].sort());\nconsole.log("Reversed:", subjects.reverse());',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Indexing & Sorting',
            prompt: 'Create `let colors = ["Red", "Blue", "Green"];`, log `colors[0]`, `colors.length`, and `colors.sort()`.',
            tasks: ['Access `colors[0]`', 'Log `colors.length` (`3`)', 'Call `colors.sort()` and log it'],
            checks: ['Logs "Red" & 3', 'Calls .sort() -> ["Blue","Green","Red"]'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = txt.includes('Red') && txt.includes('3');
              const c2 = /\.sort\s*\(/.test(js) && txt.includes('Blue');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Array indexing, length, and sort() verified!' : 'Log colors[0], colors.length, and colors.sort().' };
            },
            hint: 'let colors = ["Red", "Blue", "Green"]; console.log(colors[0], colors.length); console.log(colors.sort());',
            solution: { js: 'let colors = ["Red", "Blue", "Green"];\nconsole.log(colors[0], colors.length);\nconsole.log(colors.sort());' },
          },
          theoryQuestions: [
            {
              q: 'If `let items = ["A", "B", "C"];`, what is `items.length` vs. the last valid index?',
              options: ['length is 3, last index is 2', 'length is 2, last index is 3', 'Both are 3'],
              answer: 0,
              why: 'Because indexing starts at 0, an array of length 3 has indexes 0, 1, and 2.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `["c", "a", "b"].sort()` return?',
              options: ['["a", "b", "c"]', '["c", "b", "a"]', '3'],
              answer: 0,
              why: 'sort() arranges string elements alphabetically in ascending order.',
            },
          ],
        },
        {
          title: '2. Mutating Arrays: push(), pop(), shift() & unshift()',
          explanation: 'Arrays can dynamically grow or shrink at the end (`push`/`pop`) or at the beginning (`unshift`/`shift`).',
          points: [
            '`push(item)`: Adds one or more items to the END and returns the new length.',
            '`pop()`: Removes and returns the LAST item.',
            '`unshift(item)`: Adds one or more items to the BEGINNING and returns the new length.',
            '`shift()`: Removes and returns the FIRST item.',
          ],
          syntax: 'const arr = ["HTML", "CSS"];\narr.push("JS");      // ["HTML", "CSS", "JS"]\narr.unshift("Plan"); // ["Plan", "HTML", "CSS", "JS"]\narr.pop();           // removes "JS"\narr.shift();         // removes "Plan"',
          code: {
            html: '<p>Check Console Output for push/pop/shift/unshift.</p>',
            css: '',
            js: 'let list = ["CSS", "JS"];\nlist.unshift("HTML");\nlist.push("DOM");\nconsole.log("After adds:", list);\nconst last = list.pop();\nconst first = list.shift();\nconsole.log("Removed:", first, "and", last, "| Remaining:", list);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Queue & Stack Operations',
            prompt: 'Start with `let queue = ["B", "C"];`, use `unshift("A")`, `push("D")`, then `pop()` once and log `queue` (`["A", "B", "C"]`).',
            tasks: ['Call `unshift("A")` and `push("D")`', 'Call `pop()`', 'Log `queue`'],
            checks: ['Uses unshift, push, pop', 'Logs ["A","B","C"]'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\.unshift\s*\(/.test(js) && /\.push\s*\(/.test(js) && /\.pop\s*\(/.test(js);
              const c2 = txt.includes('A') && txt.includes('B') && txt.includes('C') && !txt.includes('"D"');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Array mutated cleanly from both ends!' : 'Use unshift("A"), push("D"), pop(), and console.log(queue).' };
            },
            hint: 'let queue = ["B", "C"]; queue.unshift("A"); queue.push("D"); queue.pop(); console.log(queue);',
            solution: { js: 'let queue = ["B", "C"];\nqueue.unshift("A");\nqueue.push("D");\nqueue.pop();\nconsole.log(queue);' },
          },
          theoryQuestions: [
            {
              q: 'Which pair of methods removes an element from an array?',
              options: ['push() and unshift()', 'pop() and shift()', 'sort() and reverse()'],
              answer: 1,
              why: 'pop() removes the last item and shift() removes the first item.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `const a = ["x", "y"]; console.log(a.push("z"));` log?',
              options: ['"z"', '3 (the new array length)', '["x", "y", "z"]'],
              answer: 1,
              why: 'push() returns the updated length of the array (3), not the array itself.',
            },
          ],
        },
        {
          title: '3. Objects in JavaScript (Key-Value Properties)',
          explanation: 'An object represents a standalone entity with named `key: value` properties, just like describing a real-world person, car, or product.',
          points: [
            'Syntax: Curly braces `{ key: value, ... }` group related properties in one variable.',
            'Dot notation (`girl.name`) or bracket notation (`girl["age"]`) reads or updates properties.',
          ],
          syntax: 'let girl = {\n  name: "Yosra",\n  age: 22,\n  eyeColor: "Brown"\n};\nconsole.log(girl.name); // "Yosra"',
          code: {
            html: '<p id="card">Student Info</p>',
            css: '',
            js: 'const girl = { name: "Yosra", age: 22, eyeColor: "Brown" };\nconsole.log(girl.name, girl.age, girl.eyeColor);\ndocument.getElementById("card").textContent = girl.name + " (" + girl.age + ")";',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Model a Laptop Object',
            prompt: 'Create an object `laptop` with `brand: "Lenovo"`, `ram: 16`, and `ssd: true`, then log `laptop.brand` and `laptop.ram`.',
            tasks: ['Create `laptop` object with `brand`, `ram`, `ssd`', 'Log `laptop.brand` and `laptop.ram`'],
            checks: ['Creates object with key:value', 'Logs Lenovo and 16'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\{[\s\S]*brand[\s\S]*ram[\s\S]*\}/.test(js);
              const c2 = txt.includes('Lenovo') && txt.includes('16');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Object properties created and accessed!' : 'Define laptop = { brand: "Lenovo", ram: 16, ssd: true } and log its properties.' };
            },
            hint: 'const laptop = { brand: "Lenovo", ram: 16, ssd: true }; console.log(laptop.brand, laptop.ram);',
            solution: { js: 'const laptop = { brand: "Lenovo", ram: 16, ssd: true };\nconsole.log(laptop.brand, laptop.ram);' },
          },
          theoryQuestions: [
            {
              q: 'How does an object store data?',
              options: ['As numbered 0-indexed slots only', 'As key: value property pairs inside curly braces { }', 'As HTML attributes'],
              answer: 1,
              why: 'JavaScript objects group named key-value pairs inside { }.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Given `const book = { title: "JS", pages: 200 };`, how do you access `200`?',
              options: ['book[1]', 'book.pages', 'book(pages)'],
              answer: 1,
              why: 'Use dot notation (book.pages) or bracket notation (book["pages"]) to read an object property.',
            },
          ],
        },
        {
          title: '4. Loops with Arrays & Objects (for, for...in, for...of, map, forEach)',
          explanation: 'JavaScript provides specialized loops and array methods depending on whether you need indexes, object keys, array values, or a transformed new array.',
          points: [
            '`for` loop: Classic index-based iteration (`i = 0; i < arr.length; i++`).',
            '`for...in`: Iterates over the property KEYS of an object (`for (let key in person)`).',
            '`for...of`: Iterates directly over the VALUES of an iterable like an array or string (`for (let item of fruits)`).',
            '`map()`: Transforms each element and returns a BRAND-NEW array.',
            '`forEach()`: Runs a callback once per element (does NOT return a new array).',
          ],
          syntax: 'for (let key in person) console.log(key, person[key]);\nfor (let f of fruits) console.log(f);\nconst doubled = [1, 2, 3].map(n => n * 2); // [2, 4, 6]\nfruits.forEach(f => console.log(f));',
          code: {
            html: '<p>Check Console Output for all 5 iteration styles.</p>',
            css: '',
            js: 'const person = { name: "Yosra", track: "Web" };\nfor (let k in person) { console.log("key:", k, "->", person[k]); }\nconst nums = [1, 2, 3];\nconst sq = nums.map(n => n * n);\nconsole.log("map squares:", sq);\nsq.forEach(v => console.log("forEach:", v));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · for...in & map()',
            prompt: 'Loop over `const user = { name: "Omar", role: "Dev" }` with `for...in`, and use `.map()` on `[2, 4, 6]` to create `tripled` (`[6, 12, 18]`) and log it.',
            tasks: ['Use `for...in` on `user`', 'Use `.map()` to triple `[2, 4, 6]` and log it'],
            checks: ['Uses for...in', 'Uses .map() -> [6,12,18]'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\bfor\s*\([^)]*\bin\b/.test(js) && txt.includes('Omar');
              const c2 = /\.map\s*\(/.test(js) && txt.includes('6') && txt.includes('12') && txt.includes('18');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Object keys and array map() verified!' : 'Use for...in on user and .map(n => n * 3) on [2, 4, 6].' };
            },
            hint: 'for (let k in user) console.log(k, user[k]); const tripled = [2, 4, 6].map(n => n * 3); console.log(tripled);',
            solution: { js: 'const user = { name: "Omar", role: "Dev" };\nfor (let k in user) {\n  console.log(k, user[k]);\n}\nconst tripled = [2, 4, 6].map(n => n * 3);\nconsole.log(tripled);' },
          },
          theoryQuestions: [
            {
              q: 'Which statement compares `map()` and `forEach()` accurately?',
              options: ['forEach() returns a new array; map() returns undefined', 'map() returns a new transformed array; forEach() returns undefined', 'Both mutate the original array into a string'],
              answer: 1,
              why: 'map() builds and returns a new array of transformed values, while forEach() only executes side effects.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which loop is designed specifically for iterating over the property keys of an object?',
              options: ['for...in', 'for...of', 'map()'],
              answer: 0,
              why: 'for...in visits each enumerable property key in an object.',
            },
          ],
        },
        {
          title: '5. Introduction to the Document Object Model (DOM)',
          explanation: 'The DOM (Document Object Model) represents an HTML webpage as a live tree of objects. Through the DOM API, JavaScript can read and modify HTML elements, attributes, styles, and events.',
          points: [
            '`Entry & Root`: Starts at the `document` object (provided by `window`), with `<html>` as the root element and `<head>` and `<body>` as its child elements.',
            '`Elements as Objects`: Every HTML tag becomes an object node with `properties` (like `textContent`), `methods`, and `events`.',
            '`Dynamic HTML`: Using the DOM API, JavaScript can add, update, or remove elements, attributes, and CSS styles live.',
          ],
          syntax: 'window -> document (Entry) -> <html> (Root)\n  ├── <head> -> <title>\n  └── <body> -> <h1>, <p>, <img>',
          code: {
            html: '<h1 id="domH1">Original Heading</h1>\n<p id="domP">Original Paragraph</p>',
            css: '',
            js: 'console.log("Root tag:", document.documentElement.tagName);\nconsole.log("Body children:", document.body.children.length);\ndocument.getElementById("domH1").textContent = "Updated via DOM!";',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Exploring the DOM Tree',
            prompt: 'Update `#domP` textContent to `"DOM Tree Updated"` and log `document.documentElement.tagName` (`"HTML"`).',
            tasks: ['Change `#domP` textContent to `"DOM Tree Updated"`', 'Log `document.documentElement.tagName`'],
            checks: ['#domP updated', 'Logs "HTML"'],
            verify: ({ doc, logs }) => {
              const c1 = (doc && doc.getElementById('domP')?.textContent.trim()) === 'DOM Tree Updated';
              const c2 = logs.some(l => l.text.includes('HTML'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'You navigated and updated the DOM tree!' : 'Update #domP textContent and log document.documentElement.tagName.' };
            },
            hint: 'document.getElementById("domP").textContent = "DOM Tree Updated"; console.log(document.documentElement.tagName);',
            solution: { js: 'document.getElementById("domP").textContent = "DOM Tree Updated";\nconsole.log(document.documentElement.tagName);' },
          },
          theoryQuestions: [
            {
              q: 'What is the entry-point object to the DOM tree, and which tag is the root HTML element?',
              options: ['document is the entry point; <html> is the root element', '<body> is the entry point; <head> is the root', '<title> is the root element'],
              answer: 0,
              why: 'JavaScript accesses the DOM via document, whose root HTML element is <html>.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which of the following is a `Node` in the DOM tree?',
              options: ['HTML elements, text inside tags, and attributes', 'Only CSS comments', 'Only external .js filenames'],
              answer: 0,
              why: 'Every element, text piece, and attribute in the DOM tree is represented as a node.',
            },
          ],
        },
        {
          title: '6. Browser Events Introduction',
          explanation: 'Browser events are actions or occurrences—like clicking a button, pressing a key, or submitting a form—that JavaScript can listen for and respond to.',
          points: [
            '`Common Event Types`: `click`, `mouseover`, `mouseout`, `keydown`, `keyup`, `submit`, `load`, `resize`.',
            '`Inline Handlers`: `<button onclick="myFunction()">` works for simple demos, though mixing HTML and JS is discouraged in large projects.',
          ],
          syntax: '<button onclick="runTask()">Click me</button>\n<script>\n  function runTask() { console.log("Clicked!"); }\n<\/script>',
          code: {
            html: '<button id="demoBtn">Click or Hover Me</button>\n<p id="evMsg">Waiting for event...</p>',
            css: 'button { padding: 8px 14px; border-radius: 8px; border: none; background: #0f766e; color: #fff; font-weight: 700; cursor: pointer; }',
            js: 'const btn = document.getElementById("demoBtn");\nbtn.onclick = () => {\n  document.getElementById("evMsg").textContent = "Click event fired!";\n  console.log("Button clicked!");\n};',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Respond to a Button Click',
            prompt: 'Wire `btn.onclick` so clicking `#demoBtn` sets `#evMsg` textContent to `"Hello Event!"` and logs `"Clicked!"`.',
            tasks: ['Attach click handler to `#demoBtn`', 'Update `#evMsg` to `"Hello Event!"` and log `"Clicked!"`'],
            checks: ['Click updates #evMsg to "Hello Event!"', 'Click logs "Clicked!"'],
            verify: ({ doc, logs }) => {
              const btn = doc && doc.getElementById('demoBtn');
              const msg = doc && doc.getElementById('evMsg');
              if (!btn || !msg) return { ok: false, checks: [false, false], msg: 'Missing button or paragraph.' };
              btn.click();
              const c1 = msg.textContent.trim() === 'Hello Event!';
              const c2 = logs.some(l => l.text.includes('Clicked!'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Click event handled live!' : 'Ensure btn.onclick updates #evMsg to "Hello Event!" and logs "Clicked!".' };
            },
            hint: 'document.getElementById("demoBtn").onclick = () => { document.getElementById("evMsg").textContent = "Hello Event!"; console.log("Clicked!"); };',
            solution: { js: 'document.getElementById("demoBtn").onclick = () => {\n  document.getElementById("evMsg").textContent = "Hello Event!";\n  console.log("Clicked!");\n};' },
          },
          theoryQuestions: [
            {
              q: 'Why is attaching inline `onclick="..."` directly inside HTML tags generally discouraged for large apps?',
              options: ['It does not work in Chrome', 'It mixes JavaScript with HTML markup, making code harder to maintain', 'It disables CSS'],
              answer: 1,
              why: 'Mixing JS inside HTML attributes clutters markup; keeping JS in external scripts with listeners is cleaner.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which browser event fires when a user presses a key on the keyboard?',
              options: ['mouseover', 'keydown', 'resize'],
              answer: 1,
              why: 'keydown fires when a keyboard key is pressed down (and keyup when released).',
            },
          ],
        },
      ],
    },
    {
      id: 'u11l4',
      lessonNumber: 4,
      chapterNumber: 14,
      title: 'DOM Manipulation & Browser Events',
      summary: 'Selecting elements (6 methods), textContent vs. innerHTML, style & classList toggle, addEventListener, event object & preventDefault.',
      filmHref: 'ch14/',
      topics: [
        {
          title: '1. Selecting Elements in the DOM',
          explanation: 'Before changing any element on a page, JavaScript must select it. The DOM offers six core selector methods returning either one element, a live `HTMLCollection`, or a `NodeList`.',
          points: [
            '`getElementById("id")`: Returns ONE unique element (or `null` if not found).',
            '`getElementsByClassName("cls")` & `getElementsByTagName("li")`: Return a LIVE `HTMLCollection` that auto-updates when the DOM changes.',
            '`getElementsByName("sub")`: Selects form inputs by `name` attribute (returns a `NodeList`).',
            '`querySelector(".box p")`: Selects the FIRST match for any CSS selector.',
            '`querySelectorAll("a")`: Selects ALL CSS matches as a static `NodeList` (supports `.forEach()`).',
          ],
          syntax: 'document.getElementById("main-header");\ndocument.querySelector(".content p");\ndocument.querySelectorAll("a").forEach(a => console.log(a.href));',
          code: {
            html: '<h2 id="hdr">Welcome</h2>\n<ul class="nav">\n  <li class="item">HTML</li>\n  <li class="item">CSS</li>\n  <li class="item">JS</li>\n</ul>',
            css: '',
            js: 'const hdr = document.getElementById("hdr");\nconst firstItem = document.querySelector(".nav .item");\nconst allItems = document.querySelectorAll(".item");\nconsole.log("Header:", hdr.textContent);\nconsole.log("First:", firstItem.textContent, "| Total:", allItems.length);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Select & Count',
            prompt: 'Select `#hdr` with `getElementById` and all `.item` elements with `querySelectorAll(".item")`, then log `hdr.textContent` and `items.length` (`3`).',
            tasks: ['Use `getElementById("hdr")`', 'Use `querySelectorAll(".item")`', 'Log header text and count `3`'],
            checks: ['Uses getElementById & querySelectorAll', 'Logs Welcome and 3'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /getElementById/.test(js) && /querySelectorAll/.test(js);
              const c2 = txt.includes('Welcome') && txt.includes('3');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Both DOM selector types verified!' : 'Use getElementById("hdr") and querySelectorAll(".item") and log their values.' };
            },
            hint: 'const h = document.getElementById("hdr"); const items = document.querySelectorAll(".item"); console.log(h.textContent, items.length);',
            solution: { js: 'const h = document.getElementById("hdr");\nconst items = document.querySelectorAll(".item");\nconsole.log(h.textContent, items.length);' },
          },
          theoryQuestions: [
            {
              q: 'What does `document.getElementById("missing")` return when no matching element exists?',
              options: ['0', 'null', 'An empty array'],
              answer: 1,
              why: 'getElementById returns null if no element with that ID exists in the document.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `document.querySelector(".content p")` select?',
              options: ['All <p> elements on the page', 'Only the FIRST <p> inside .content', 'All elements with class .content'],
              answer: 1,
              why: 'querySelector returns only the first element matching the CSS selector.',
            },
          ],
        },
        {
          title: '2. Modifying Content & Attributes (textContent vs. innerHTML)',
          explanation: 'Once you select an element, you can change its text, insert HTML markup, or update element attributes like `src`, `href`, and `alt`.',
          points: [
            '`textContent`: Updates plain text ONLY and ignores HTML tags (safer against HTML injection / XSS).',
            '`innerHTML`: Updates content AND parses/renders HTML tags like `<strong>` or `<a>`.',
            '`Attributes`: Update attributes via `el.setAttribute("alt", "...")` or properties like `img.src` and `link.href`.',
          ],
          syntax: 'header.textContent = "Welcome!";\nbox.innerHTML = "<strong>Success!</strong> Loaded.";\nimg.setAttribute("alt", "WE Logo");',
          code: {
            html: '<h3 id="plain">Loading...</h3>\n<div id="rich">Waiting...</div>',
            css: '',
            js: 'document.getElementById("plain").textContent = "<b>Plain Text Only</b>";\ndocument.getElementById("rich").innerHTML = "<strong>Success!</strong> HTML rendered.";',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · textContent vs. innerHTML',
            prompt: 'Set `#plain` `textContent` to `"Safe Text"` and `#rich` `innerHTML` to `"<strong>Bold</strong> Ready"`.',
            tasks: ['Set `#plain` `textContent` to `"Safe Text"`', 'Set `#rich` `innerHTML` with a `<strong>` tag'],
            checks: ['#plain is "Safe Text"', '#rich contains <strong>'],
            verify: ({ doc }) => {
              const c1 = (doc && doc.getElementById('plain')?.textContent.trim()) === 'Safe Text';
              const c2 = !!(doc && doc.querySelector('#rich strong'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Both plain text and HTML updates verified!' : 'Update #plain.textContent and #rich.innerHTML with <strong>.' };
            },
            hint: 'document.getElementById("plain").textContent = "Safe Text"; document.getElementById("rich").innerHTML = "<strong>Bold</strong> Ready";',
            solution: { js: 'document.getElementById("plain").textContent = "Safe Text";\ndocument.getElementById("rich").innerHTML = "<strong>Bold</strong> Ready";' },
          },
          theoryQuestions: [
            {
              q: 'Which property updates an element’s text WITHOUT parsing HTML tags?',
              options: ['innerHTML', 'textContent', 'outerHTML'],
              answer: 1,
              why: 'textContent inserts raw text literally and ignores HTML markup.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If you run `div.textContent = "<em>Hi</em>";`, what appears on screen?',
              options: ['Italicized Hi', 'The literal characters <em>Hi</em>', 'Nothing'],
              answer: 1,
              why: 'textContent does not parse HTML tags, so <em> appears literally.',
            },
          ],
        },
        {
          title: '3. Manipulating Styles, className & classList',
          explanation: 'JavaScript can style elements directly with `element.style` or manage CSS classes cleanly using `classList`.',
          points: [
            '`element.style`: Sets inline CSS using camelCase property names (`backgroundColor`, `fontSize`, `borderRadius`).',
            '`className`: Gets or sets the ENTIRE class string at once (overwrites existing classes).',
            '`classList`: Safer API with `.add()`, `.remove()`, `.toggle()`, and `.contains()` without erasing other classes.',
          ],
          syntax: 'btn.style.backgroundColor = "blue";\nbtn.style.fontSize = "18px";\nbtn.classList.add("active");\nbtn.classList.remove("disabled");\nbtn.classList.contains("active"); // true',
          code: {
            html: '<button id="myBtn" class="btn">Styled Button</button>',
            css: '.btn { padding: 8px 16px; border: 2px solid #94a3b8; border-radius: 6px; }\n.active { background: #1d4ed8; color: #fff; border-color: #1e40af; }',
            js: 'const btn = document.getElementById("myBtn");\nbtn.style.fontSize = "18px";\nbtn.classList.add("active");\nconsole.log("Has active?", btn.classList.contains("active"));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Inline Style & classList',
            prompt: 'Set `#myBtn` `style.borderRadius = "14px"` and add the `"active"` class using `classList.add("active")`.',
            tasks: ['Set `style.borderRadius` to `"14px"`', 'Call `classList.add("active")`'],
            checks: ['style.borderRadius set', 'Has class "active"'],
            verify: ({ doc }) => {
              const btn = doc && doc.getElementById('myBtn');
              const c1 = !!(btn && btn.style.borderRadius === '14px');
              const c2 = !!(btn && btn.classList.contains('active'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Style and classList updated cleanly!' : 'Set btn.style.borderRadius = "14px" and btn.classList.add("active").' };
            },
            hint: 'const btn = document.getElementById("myBtn"); btn.style.borderRadius = "14px"; btn.classList.add("active");',
            solution: { js: 'const btn = document.getElementById("myBtn");\nbtn.style.borderRadius = "14px";\nbtn.classList.add("active");' },
          },
          theoryQuestions: [
            {
              q: 'Why is `classList.add("active")` generally safer than `className = "active"`?',
              options: ['className overwrites all existing classes on the element, whereas classList keeps other classes intact', 'className does not work in modern browsers', 'classList changes HTML tag names'],
              answer: 0,
              why: 'classList modifies only the specified class while preserving any other classes on the element.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How do you set `font-size: 20px` on an element via `element.style`?',
              options: ['element.style.font-size = "20px"', 'element.style.fontSize = "20px"', 'element.fontSize = "20px"'],
              answer: 1,
              why: 'Hyphenated CSS properties convert to camelCase in JavaScript: fontSize.',
            },
          ],
        },
        {
          title: '4. Toggling Classes for Interactive UI States',
          explanation: '`classList.toggle("className")` acts like an on/off switch: if the class is missing, it adds it; if already present, it removes it.',
          points: [
            'One call replaces an `if (contains) remove else add` block.',
            'Common uses: Dark/light mode switches, collapsible menus, starred/active buttons.',
          ],
          syntax: 'div.addEventListener("click", () => {\n  div.classList.toggle("dark-mode");\n});',
          code: {
            html: '<div id="toggleCard" class="card">\n  <p>Click the button to toggle Dark Mode!</p>\n  <button id="modeBtn">Switch Theme</button>\n</div>',
            css: '.card { padding: 14px; border: 2px solid #cbd5e1; border-radius: 10px; }\n.dark-mode { background: #1e293b; color: #f8fafc; border-color: #38bdf8; }',
            js: 'const card = document.getElementById("toggleCard");\ndocument.getElementById("modeBtn").addEventListener("click", () => {\n  card.classList.toggle("dark-mode");\n  console.log("Dark mode:", card.classList.contains("dark-mode"));\n});',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Dark Mode Switch',
            prompt: 'Ensure clicking `#modeBtn` toggles `"dark-mode"` on `#toggleCard`.',
            tasks: ['Call `card.classList.toggle("dark-mode")` inside `#modeBtn` click listener'],
            checks: ['Click toggles "dark-mode" ON and OFF'],
            verify: ({ doc }) => {
              const card = doc && doc.getElementById('toggleCard');
              const btn = doc && doc.getElementById('modeBtn');
              if (!card || !btn) return { ok: false, checks: [false], msg: 'Missing card or button.' };
              const before = card.classList.contains('dark-mode');
              btn.click();
              const mid = card.classList.contains('dark-mode');
              btn.click();
              const after = card.classList.contains('dark-mode');
              const ok = before !== mid && after === before;
              return { ok, checks: [ok], msg: ok ? 'Toggle switch works in both directions!' : 'Use classList.toggle("dark-mode") inside the click listener.' };
            },
            hint: 'modeBtn.addEventListener("click", () => card.classList.toggle("dark-mode"));',
            solution: { js: 'const card = document.getElementById("toggleCard");\ndocument.getElementById("modeBtn").addEventListener("click", () => {\n  card.classList.toggle("dark-mode");\n});' },
          },
          theoryQuestions: [
            {
              q: 'What does `el.classList.toggle("open")` do when `"open"` is NOT currently on `el`?',
              options: ['Removes "open"', 'Adds "open"', 'Throws an error'],
              answer: 1,
              why: 'toggle() adds the class if it is absent, and removes it if it is already present.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Starting with no classes, if you call `box.classList.toggle("on")` three times in a row, is `"on"` present?',
              options: ['Yes (add -> remove -> add)', 'No', 'It appears three times'],
              answer: 0,
              why: '1st call adds it, 2nd removes it, 3rd adds it back.',
            },
          ],
        },
        {
          title: '5. Adding & Removing Event Listeners + The Event Object',
          explanation: '`addEventListener()` attaches JavaScript callbacks to DOM elements without touching HTML markup. Each triggered event passes an `event` object packed with useful details.',
          points: [
            '`addEventListener(type, fn)`: Supports multiple listeners on the same element cleanly.',
            '`Event Object`: Passed to the callback as `(event) => { ... }`, containing `event.type`, `event.target`, mouse coordinates, or `event.key`.',
            '`removeEventListener(type, fn)`: Removes a listener—must pass the EXACT same named function reference.',
          ],
          syntax: 'function onClick(event) {\n  console.log(event.type, event.target.id);\n}\nbtn.addEventListener("click", onClick);\nbtn.removeEventListener("click", onClick);',
          code: {
            html: '<button id="actBtn">Trigger Listener</button>\n<button id="offBtn">Remove Listener</button>',
            css: 'button { padding: 8px 12px; margin-right: 6px; border-radius: 6px; border: 1px solid #94a3b8; cursor: pointer; }',
            js: 'const act = document.getElementById("actBtn");\nfunction handle(event) {\n  console.log("Fired:", event.type, "on", event.target.id);\n}\nact.addEventListener("click", handle);\ndocument.getElementById("offBtn").addEventListener("click", () => {\n  act.removeEventListener("click", handle);\n  console.log("Listener removed!");\n});',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Event Object & Listener',
            prompt: 'Attach a `"click"` listener to `#actBtn` that logs `event.type` and `event.target.id`.',
            tasks: ['Use `addEventListener("click", ...)`', 'Log `event.type` and `event.target.id`'],
            checks: ['Uses addEventListener', 'Click logs "click" & "actBtn"'],
            verify: ({ js, doc, logs }) => {
              const btn = doc && doc.getElementById('actBtn');
              if (!btn) return { ok: false, checks: [false, false], msg: 'Missing #actBtn.' };
              btn.click();
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /addEventListener/.test(js);
              const c2 = txt.includes('click') && txt.includes('actBtn');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Event object inspected!' : 'Log event.type and event.target.id inside addEventListener.' };
            },
            hint: 'document.getElementById("actBtn").addEventListener("click", (event) => { console.log(event.type, event.target.id); });',
            solution: { js: 'document.getElementById("actBtn").addEventListener("click", (event) => {\n  console.log(event.type, event.target.id);\n});' },
          },
          theoryQuestions: [
            {
              q: 'What requirement must be met for `removeEventListener()` to detach a handler?',
              options: ['You must pass the exact same named function reference used in addEventListener', 'You pass "remove" as the third argument', 'It only works with anonymous arrow functions'],
              answer: 0,
              why: 'Anonymous functions create new references each time, so removeEventListener requires a shared named function.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Inside `btn.addEventListener("click", (e) => { console.log(e.type); })`, what is logged on click?',
              options: ['"btn"', '"click"', 'undefined'],
              answer: 1,
              why: 'event.type holds the string name of the triggered event ("click").',
            },
          ],
        },
        {
          title: '6. Handling Browser Events, preventDefault() & Event Bubbling',
          explanation: 'Interactive apps handle clicks, hover (`mouseover`), keyboard input (`keydown`), and form `submit` events—while controlling default browser behavior and event propagation.',
          points: [
            '`click` / `mouseover` / `keydown`: React to pointer clicks, hover entry, and `event.key` presses.',
            '`submit` & `event.preventDefault()`: Stops a form submission from reloading the webpage so JS can process the input.',
            '`Event Bubbling`: An event triggered on a child element bubbles upward to its parent elements unless stopped with `event.stopPropagation()`.',
          ],
          syntax: 'form.addEventListener("submit", (event) => {\n  event.preventDefault(); // Stop page reload\n  console.log("Submitted!");\n});',
          code: {
            html: '<form id="signup">\n  <input id="nameBox" type="text" value="Yosra" placeholder="Enter name">\n  <button type="submit">Submit</button>\n</form>\n<p id="formMsg">Waiting...</p>',
            css: 'form { display: flex; gap: 8px; }',
            js: 'const form = document.getElementById("signup");\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const val = document.getElementById("nameBox").value;\n  document.getElementById("formMsg").textContent = "Saved: " + val;\n  console.log("Form submitted:", val);\n});',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Form Submit & preventDefault()',
            prompt: 'Handle `#signup` `"submit"` event using `event.preventDefault()`, set `#formMsg` textContent to `"Hello, " + name`, and log it.',
            tasks: ['Call `event.preventDefault()`', 'Update `#formMsg` to `"Hello, Yosra"` on submit'],
            checks: ['Calls preventDefault()', 'Submit updates #formMsg with "Hello, Yosra"'],
            verify: ({ js, doc, win }) => {
              const form = doc && doc.getElementById('signup');
              const msg = doc && doc.getElementById('formMsg');
              if (!form || !msg || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const c1 = /preventDefault\s*\(/.test(js);
              form.dispatchEvent(new win.Event('submit', { bubbles: true, cancelable: true }));
              const c2 = msg.textContent.includes('Hello') && msg.textContent.includes('Yosra');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Form submitted smoothly without reloading!' : 'Call event.preventDefault() and set #formMsg to "Hello, " + val.' };
            },
            hint: 'form.addEventListener("submit", (event) => { event.preventDefault(); const v = document.getElementById("nameBox").value; document.getElementById("formMsg").textContent = "Hello, " + v; });',
            solution: { js: 'const form = document.getElementById("signup");\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const val = document.getElementById("nameBox").value;\n  document.getElementById("formMsg").textContent = "Hello, " + val;\n  console.log("Hello,", val);\n});' },
          },
          theoryQuestions: [
            {
              q: 'What does `event.preventDefault()` do inside a form `submit` listener?',
              options: ['Cancels the browser’s default page reload on form submission', 'Deletes the input value', 'Stops CSS animations'],
              answer: 0,
              why: 'Forms reload the page by default on submit; preventDefault() prevents that reload.',
            },
          ],
          practicalQuestions: [
            {
              q: 'When you click a `<button>` inside a `<div>`, and both have click listeners, which fires first during `event bubbling`?',
              options: ['The inner <button> fires first, then bubbles up to the outer <div>', 'Only the <div> fires', 'Neither fires'],
              answer: 0,
              why: 'In standard bubbling propagation, events fire on the innermost target first and bubble outward to ancestors.',
            },
          ],
        },
      ],
    },
    {
      id: 'u11l5',
      lessonNumber: 5,
      chapterNumber: 15,
      title: 'Methods (match/split/trim/join), ES6, OOP & Modules',
      summary: 'String methods, template literals, map/filter/reduce, destructuring/spread, ES6 classes, inheritance (extends/super) & ES6 modules.',
      filmHref: 'ch15/',
      topics: [
        {
          title: '1. String & Array Methods: trim(), split(), join() & match()',
          explanation: 'Real-world web apps constantly clean messy user input, convert between text and arrays, and extract text patterns.',
          points: [
            '`trim()`: Removes whitespace from both the start and end of a string.',
            '`split(separator)`: Divides a string into an array of substrings.',
            '`join(separator)`: Combines array elements back into a single string.',
            '`match(regex)`: Searches a string for regular expression pattern matches.',
          ],
          syntax: 'const cleaned = "  HTML,CSS,JS  ".trim();\nconst arr = cleaned.split(",");     // ["HTML", "CSS", "JS"]\nconst out = arr.join(" | ");        // "HTML | CSS | JS"\n"Order #42".match(/\\d+/);           // ["42"]',
          code: {
            html: '<p id="strOut">Result</p>',
            css: '',
            js: 'const raw = "  HTML,CSS,JS  ";\nconst formatted = raw.trim().split(",").join(" | ");\nconst digits = "Room 204".match(/\\d+/);\nconsole.log("Formatted:", formatted);\nconsole.log("Matched digits:", digits[0]);\ndocument.getElementById("strOut").textContent = formatted;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Clean, Split & Join',
            prompt: 'Clean `"  a-b-c  "` using `.trim()`, `.split("-")`, and `.join(" / ")`, and log `"a / b / c"`. Also match digits from `"Code 99"` with `.match(/\\d+/)`.',
            tasks: ['Use `.trim()`, `.split("-")`, and `.join(" / ")`', 'Use `.match(/\\d+/)` on `"Code 99"`', 'Log `"a / b / c"` and `"99"`'],
            checks: ['Uses trim/split/join/match', 'Logs "a / b / c" & "99"'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\.trim\s*\(/.test(js) && /\.split\s*\(/.test(js) && /\.join\s*\(/.test(js) && /\.match\s*\(/.test(js);
              const c2 = txt.includes('a / b / c') && txt.includes('99');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'All 4 methods worked seamlessly!' : 'Use trim(), split("-"), join(" / "), and match(/\\d+/) and log both results.' };
            },
            hint: 'console.log("  a-b-c  ".trim().split("-").join(" / ")); console.log("Code 99".match(/\\d+/)[0]);',
            solution: { js: 'const out = "  a-b-c  ".trim().split("-").join(" / ");\nconst num = "Code 99".match(/\\d+/)[0];\nconsole.log(out);\nconsole.log(num);' },
          },
          theoryQuestions: [
            {
              q: 'How do `split()` and `join()` differ?',
              options: ['split() turns a string into an array; join() turns an array into a string', 'Both return arrays', 'Both remove whitespace'],
              answer: 0,
              why: 'split() divides a string into an array, whereas join() merges array elements into one string.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `["2026", "11", "30"].join("-")` return?',
              options: ['"2026-11-30"', '["2026-11-30"]', '2026'],
              answer: 0,
              why: 'join("-") joins all elements with "-" between them into a single string.',
            },
          ],
        },
        {
          title: '2. ES6 Template Literals (`${}`) & Multiline Strings',
          explanation: 'Introduced in ES6 (ECMAScript 2015), template literals wrap strings in backticks (`` ` ``) so you can embed variables/expressions directly and span multiple lines cleanly.',
          points: [
            'Use backticks `` `...` `` instead of single or double quotes.',
            '`String Interpolation`: Embed variables or math expressions with `${expression}`.',
            '`Multiline Strings`: Hit Enter inside backticks without needing `+` or `\\n`.',
          ],
          syntax: 'const product = "Smartphone";\nconst price = 1200;\nconsole.log(`Product: ${product}, Price: ${price} USD`);',
          code: {
            html: '<pre id="tplOut"></pre>',
            css: '',
            js: 'const product = "Smartphone";\nconst price = 1200;\nconst msg = `Product: ${product}\nPrice: ${price} USD`;\nconsole.log(msg);\ndocument.getElementById("tplOut").textContent = msg;',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 2 Practical · Template Literal Card',
            prompt: 'Using backticks and `${}`, log `` `Student: ${name}, Total: ${a + b}` `` for `name = "Asmaa"`, `a = 40`, `b = 55`.',
            tasks: ['Use backticks and `${...}` interpolation', 'Log `"Student: Asmaa, Total: 95"`'],
            checks: ['Uses template literal `${}`', 'Logs "Student: Asmaa, Total: 95"'],
            verify: ({ js, logs }) => {
              const c1 = /`[\s\S]*\$\{[\s\S]*\}[\s\S]*`/.test(js);
              const c2 = logs.some(l => l.text.includes('Student: Asmaa, Total: 95'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Template literal interpolated cleanly!' : 'Use backticks and `${}` to log "Student: Asmaa, Total: 95".' };
            },
            hint: 'const name = "Asmaa", a = 40, b = 55; console.log(`Student: ${name}, Total: ${a + b}`);',
            solution: { js: 'const name = "Asmaa";\nconst a = 40;\nconst b = 55;\nconsole.log(`Student: ${name}, Total: ${a + b}`);' },
          },
          theoryQuestions: [
            {
              q: 'Which characters wrap an ES6 template literal?',
              options: ['Single quotes \' \'', 'Backticks ` `', 'Square brackets [ ]'],
              answer: 1,
              why: 'Template literals use backticks (`) and ${...} for interpolation.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `const x = 5; console.log(\`Value: ${x * 2}\`);` log?',
              options: ['"Value: ${x * 2}"', '"Value: 10"', '"Value: 5 * 2"'],
              answer: 1,
              why: '${x * 2} evaluates to 10 inside backticks.',
            },
          ],
        },
        {
          title: '3. ES6 Array Methods: map(), filter() & reduce()',
          explanation: 'ES6 functional array methods process lists without manual loops or mutating the original array.',
          points: [
            '`map()`: Transforms each element into a new array of the same length.',
            '`filter()`: Keeps only elements that satisfy a condition, returning a new array.',
            '`reduce((acc, cur) => ..., init)`: Aggregates all elements into a single value (e.g., sum).',
          ],
          syntax: 'const prices = [100, 200, 300, 400];\nconst disc = prices.map(p => p * 0.9);          // [90, 180, 270, 360]\nconst cheap = prices.filter(p => p < 300);      // [100, 200]\nconst total = prices.reduce((s, p) => s + p, 0); // 1000',
          code: {
            html: '<p>Check Console Output for map, filter, and reduce.</p>',
            css: '',
            js: 'const prices = [100, 200, 300, 400];\nconsole.log("10% off:", prices.map(p => p * 0.9));\nconsole.log("Under 300:", prices.filter(p => p < 300));\nconsole.log("Total:", prices.reduce((sum, p) => sum + p, 0));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 3 Practical · Filter & Reduce Cart',
            prompt: 'Given `const nums = [5, 12, 8, 20];`, use `filter(n => n >= 10)` and `reduce((s, n) => s + n, 0)` to log `32`.',
            tasks: ['Filter values `>= 10` (`[12, 20]`)', 'Reduce to sum `32` and log it'],
            checks: ['Uses filter & reduce', 'Logs 32'],
            verify: ({ js, logs }) => {
              const c1 = /\.filter\s*\(/.test(js) && /\.reduce\s*\(/.test(js);
              const c2 = logs.some(l => l.text.includes('32'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Pipeline returned 32!' : 'Filter nums >= 10, reduce to their sum, and console.log(32).' };
            },
            hint: 'const sum = [5, 12, 8, 20].filter(n => n >= 10).reduce((s, n) => s + n, 0); console.log(sum);',
            solution: { js: 'const nums = [5, 12, 8, 20];\nconst sum = nums.filter(n => n >= 10).reduce((s, n) => s + n, 0);\nconsole.log(sum);' },
          },
          theoryQuestions: [
            {
              q: 'Does `prices.map(...)` modify the original `prices` array?',
              options: ['Yes, it overwrites prices', 'No, map() returns a brand-new array and leaves prices unchanged', 'It deletes prices'],
              answer: 1,
              why: 'map() and filter() are non-mutating: they create and return new arrays.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `[10, 20, 30].reduce((sum, x) => sum + x, 0)` return?',
              options: ['[10, 20, 30]', '60', '3'],
              answer: 1,
              why: 'reduce() accumulates 0 + 10 + 20 + 30 = 60.',
            },
          ],
        },
        {
          title: '4. ES6 Destructuring, Spread (...) & Arrow Functions',
          explanation: 'Destructuring unpacks values from arrays or objects into variables in one line, while the spread operator (`...`) expands elements cleanly.',
          points: [
            '`Array Destructuring`: `const [first, second] = ["HTML", "CSS", "JS"];`',
            '`Object Destructuring`: `const { name, age } = student;`',
            '`Spread Operator (...)`: `const combined = [...arr1, ...arr2];` copies and merges arrays or objects.',
          ],
          syntax: 'const [a, b] = [10, 20];\nconst { name } = { name: "Yosra", age: 22 };\nconst all = [...[1, 2], 3, 4]; // [1, 2, 3, 4]',
          code: {
            html: '<p>Check Console Output for Destructuring & Spread.</p>',
            css: '',
            js: 'const stack = ["HTML", "CSS", "JS"];\nconst [first, second] = stack;\nconst user = { name: "Yosra", track: "Web" };\nconst { name } = user;\nconst extended = [...stack, "DOM"];\nconsole.log(first, second, name, extended);',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 4 Practical · Unpack & Spread',
            prompt: 'Destructure `const { brand } = { brand: "Dell", year: 2026 };`, spread `[1, 2]` with `3` into `[1, 2, 3]`, and log `brand` and the merged array.',
            tasks: ['Use object destructuring `{ brand }`', 'Use spread `[...arr, 3]`', 'Log `"Dell"` and `[1, 2, 3]`'],
            checks: ['Uses destructuring & spread (...)', 'Logs Dell and 1, 2, 3'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /const\s*\{\s*brand\s*\}/.test(js) && /\.\.\./.test(js);
              const c2 = txt.includes('Dell') && txt.includes('1') && txt.includes('3');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Destructuring & spread verified!' : 'Destructure { brand } and use [...base, 3], then log both.' };
            },
            hint: 'const { brand } = { brand: "Dell", year: 2026 }; const nums = [...[1, 2], 3]; console.log(brand, nums);',
            solution: { js: 'const { brand } = { brand: "Dell", year: 2026 };\nconst base = [1, 2];\nconst merged = [...base, 3];\nconsole.log(brand, merged);' },
          },
          theoryQuestions: [
            {
              q: 'What is `Array Destructuring` used for?',
              options: ['Deleting an array from memory', 'Unpacking array elements directly into individual variables', 'Sorting numbers'],
              answer: 1,
              why: 'const [a, b] = arr unpacks the first two array items into variables a and b.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `const res = [...[10, 20], 30];` produce?',
              options: ['[[10, 20], 30]', '[10, 20, 30]', '60'],
              answer: 1,
              why: 'The spread operator ... unpacks 10 and 20 directly into the new array.',
            },
          ],
        },
        {
          title: '5. Modern OOP: Classes, Constructors & Instances (new)',
          explanation: 'Object-Oriented Programming (OOP) organizes code into objects combining properties (data) and methods (functions). ES6 introduces `class` as a clean blueprint.',
          points: [
            '`class`: A blueprint defining properties and methods.',
            '`constructor(...)`: Special method called automatically when an object is created to initialize `this.property` values.',
            '`new ClassName(...)`: Creates an actual object instance from the class blueprint.',
          ],
          syntax: 'class Car {\n  constructor(brand, model) {\n    this.brand = brand;\n    this.model = model;\n  }\n  drive() { console.log(`Driving a ${this.brand} ${this.model}`); }\n}\nlet myCar = new Car("Toyota", "Camry");',
          code: {
            html: '<p id="oopOut">OOP Output</p>',
            css: '',
            js: 'class Product {\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n  display() {\n    return `Product: ${this.name}, Price: ${this.price}`;\n  }\n}\nconst phone = new Product("Smartphone", 1500);\nconsole.log(phone.display());\ndocument.getElementById("oopOut").textContent = phone.display();',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 5 Practical · Build a Person Class',
            prompt: 'Define `class Person` with `constructor(name, age)` and `greet()` returning `` `Hello, I\'m ${this.name}` ``. Create `new Person("Yosra", 25)` and log `greet()`.',
            tasks: ['Define `class Person` with `constructor` & `greet()`', 'Instantiate with `new Person("Yosra", 25)`', 'Log `"Hello, I\'m Yosra"`'],
            checks: ['Uses class, constructor & new', 'Logs "Hello, I\'m Yosra"'],
            verify: ({ js, logs }) => {
              const c1 = /\bclass\s+Person\b/.test(js) && /\bconstructor\b/.test(js) && /\bnew\s+Person\b/.test(js);
              const c2 = logs.some(l => l.text.includes("Hello, I'm Yosra"));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Class blueprint and instance verified!' : 'Define class Person, instantiate with new Person("Yosra", 25), and log greet().' };
            },
            hint: 'class Person { constructor(name, age) { this.name = name; this.age = age; } greet() { return `Hello, I\'m ${this.name}`; } }',
            solution: { js: 'class Person {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n  greet() {\n    return `Hello, I\'m ${this.name}`;\n  }\n}\nconst p1 = new Person("Yosra", 25);\nconsole.log(p1.greet());' },
          },
          theoryQuestions: [
            {
              q: 'When does a class’s `constructor()` method run?',
              options: ['Automatically when a new object instance is created using new', 'Only when the browser closes', 'Never'],
              answer: 0,
              why: 'new ClassName(...) allocates the object and immediately invokes constructor().',
            },
          ],
          practicalQuestions: [
            {
              q: 'How do you create an instance from `class Car { constructor(b) { this.b = b; } }`?',
              options: ['Car("Toyota")', 'let myCar = new Car("Toyota");', 'Car.new("Toyota")'],
              answer: 1,
              why: 'Always use the new keyword before the class name to create an instance.',
            },
          ],
        },
        {
          title: '6. OOP Inheritance: extends & super()',
          explanation: 'Inheritance lets a specialized child class reuse all properties and methods from a parent class using `extends` and `super()`.',
          points: [
            '`extends ParentClass`: Creates a subclass inheriting parent properties and methods.',
            '`super(...)`: Calls the parent class constructor inside the child `constructor()` before setting child-only properties (`this.range`).',
          ],
          syntax: 'class ElectricCar extends Car {\n  constructor(brand, model, range) {\n    super(brand, model);\n    this.range = range;\n  }\n}',
          code: {
            html: '<p id="inhOut">Inheritance Output</p>',
            css: '',
            js: 'class Vehicle {\n  constructor(brand) { this.brand = brand; }\n  info() { return `Brand: ${this.brand}`; }\n}\nclass EV extends Vehicle {\n  constructor(brand, range) {\n    super(brand);\n    this.range = range;\n  }\n  summary() { return `${this.info()} | Range: ${this.range}km`; }\n}\nconst ev = new EV("BYD", 550);\nconsole.log(ev.summary());\ndocument.getElementById("inhOut").textContent = ev.summary();',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 6 Practical · Subclass with extends & super()',
            prompt: 'Extend `Vehicle` with `class Bike extends Vehicle` adding `gears` via `super(brand)` and logging `new Bike("Trek", 21)` brand & gears.',
            tasks: ['Use `extends Vehicle` and `super(brand)`', 'Instantiate `new Bike("Trek", 21)` and log `"Trek"` & `21`'],
            checks: ['Uses extends & super', 'Logs Trek & 21'],
            verify: ({ js, logs }) => {
              const txt = logs.map(l => l.text).join(' | ');
              const c1 = /\bextends\s+Vehicle\b/.test(js) && /\bsuper\s*\(/.test(js) && /\bnew\s+Bike\b/.test(js);
              const c2 = txt.includes('Trek') && txt.includes('21');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Inheritance with extends and super() verified!' : 'Define class Bike extends Vehicle, call super(brand), instantiate, and log.' };
            },
            hint: 'class Bike extends Vehicle { constructor(brand, gears) { super(brand); this.gears = gears; } }',
            solution: { js: 'class Vehicle {\n  constructor(brand) { this.brand = brand; }\n}\nclass Bike extends Vehicle {\n  constructor(brand, gears) {\n    super(brand);\n    this.gears = gears;\n  }\n}\nconst b = new Bike("Trek", 21);\nconsole.log(b.brand, b.gears);' },
          },
          theoryQuestions: [
            {
              q: 'Inside a child class `constructor()`, what must you call before accessing `this`?',
              options: ['super(...)', 'return this', 'export default'],
              answer: 0,
              why: 'super(...) calls the parent constructor and initializes `this` for the subclass.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If `Dog extends Animal` and `Animal` defines `eat()`, can a `new Dog()` instance call `dog.eat()`?',
              options: ['Yes, because Dog inherits methods from Animal', 'No, methods are never inherited', 'Only if eat() is renamed'],
              answer: 0,
              why: 'Subclasses inherit all methods defined on the parent class.',
            },
          ],
        },
        {
          title: '7. ES6 Modules: export, import & type="module"',
          explanation: 'ES6 Modules split large JavaScript programs into separate, maintainable files that share constants, functions, or classes via `export` and `import`.',
          points: [
            '`export`: Makes variables, functions, or classes available outside the file (`export const PI = 3.14;`).',
            '`import`: Brings exported items into another file (`import { PI, add } from "./math.js";`).',
            '`export default`: Exports one primary item per file that can be imported without curly braces `{ }`.',
            '`<script type="module" src="main.js">`: Required in HTML so the browser enables ES6 module imports natively.',
          ],
          syntax: '// math.js\nexport const PI = 3.14;\nexport function add(a, b) { return a + b; }\n\n// main.js\nimport { PI, add } from "./math.js";\n\n// index.html\n<script type="module" src="main.js"><\/script>',
          code: {
            html: '<h3>ES6 Module Pattern</h3>\n<p id="modOut">Simulated math.js -> main.js</p>',
            css: '',
            js: '// Simulating math.js exports + main.js import in single-file sandbox:\nconst mathModule = { PI: 3.14, add: (a, b) => a + b };\nconst { PI, add } = mathModule;\nconsole.log("PI:", PI, "| add(2, 3):", add(2, 3));',
            tabs: ['js', 'html', 'css'],
            defaultTab: 'js',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 7 Practical · HTML type="module" & Module Usage',
            prompt: 'In the HTML tab, add `<script type="module" src="main.js"><\/script>` (or a comment showing it) AND in the JS tab log `add(10, 15)` (`25`).',
            tasks: ['Include `type="module"` in the HTML tab', 'Log `25` in the JS tab'],
            checks: ['HTML contains type="module"', 'Console logs 25'],
            verify: ({ html, logs }) => {
              const c1 = /type\s*=\s*["']module["']/.test(html);
              const c2 = logs.some(l => l.text.includes('25'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Module script attribute and module helper verified!' : 'Add type="module" in HTML and log add(10, 15) in JS.' };
            },
            hint: 'Add <script type="module" src="main.js"><\/script> in HTML and console.log(add(10, 15)); in JS.',
            solution: {
              html: '<h3>ES6 Module Pattern</h3>\n<p id="modOut">Module enabled</p>\n<!-- <script type="module" src="main.js"></script> -->',
              js: 'const mathModule = { PI: 3.14, add: (a, b) => a + b };\nconst { PI, add } = mathModule;\nconsole.log(add(10, 15));',
            },
          },
          theoryQuestions: [
            {
              q: 'Which `<script>` attribute must be present in `index.html` for a browser to support ES6 `import` and `export`?',
              options: ['type="module"', 'async="import"', 'rel="script"'],
              answer: 0,
              why: 'Browsers require <script type="module"> to treat a file as an ES6 module.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If `utils.js` uses `export function greet() {}` (a named export), how do you import it in `main.js`?',
              options: ['import { greet } from "./utils.js";', 'import greet from "./utils.js";', 'require("./utils.js").all'],
              answer: 0,
              why: 'Named exports must be imported inside curly braces { greet }.',
            },
          ],
        },
      ],
    },
  ],
};
