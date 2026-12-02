window.UNIT_11 = {
  "id": "unit11",
  "number": 11,
  "title": "JavaScript and the DOM",
  "color": "#8fd6b0",
  "description": "Client and server-side JavaScript, variables, operators, conditionals, loops, functions, arrays, objects, JSON, DOM manipulation, browser events, ES6 syntax, OOP classes, and ES6 modules.",
  "lessons": [
    {
      "id": "u11l1",
      "lessonNumber": 1,
      "chapterNumber": 11,
      "title": "JavaScript Syntax, Fundamentals & Operators",
      "summary": "Car analogy, client vs. server, compiled vs. interpreted, 3 ways to embed JS, let/var/const, data types & operators.",
      "filmHref": "ch11/",
      "topics": [
        {
          "title": "1. What is JavaScript? (Car Analogy & Client vs. Server)",
          "explanation": "JavaScript is the programming language that turns static web pages into live, interactive experiences. Alongside HTML and CSS, it powers animations, click responses, form validation, browser games, and full web apps—both in the user’s browser and on backend servers.",
          "explanation_ar": "لغة `JavaScript` هي اللي بتدي الصفحة روح وتخليها تتفاعل مع المستخدم بدل ما تكون مجرد ورقة ثابتة. مع `HTML` و`CSS`، بتشغّل الزراير، الأنيميشن، التحقق من الفورم، الألعاب، وحتى السيرفرات.",
          "analogy": "Imagine a web page like a Car: HTML is the car body, chassis, wheels, and doors (structure); CSS is the paint and exterior design (style); and JavaScript is the engine that gives the car movement and power.",
          "analogy_ar": "تخيل الموقع زي العربية: الـ `HTML` هو الهيكل والبيبان والعجل، والـ `CSS` هو الدهان والشكل الحلو، أما الـ `JavaScript` فهي الموتور اللي بيحرّك العربية ويديها القوة.",
          "commonMistake": "Thinking JavaScript only runs inside browsers—modern `Node.js` lets JavaScript power backend servers, files, and databases too.",
          "details": [
            {
              "heading": "Client-Side vs. Server-Side",
              "text": "On the client side, JavaScript runs directly inside browsers (`Chrome`, `Edge`, `Firefox`) to update the page without refreshing. On the server side, `Node.js` runs JavaScript on backend machines to manage databases, files, and network APIs."
            },
            {
              "heading": "Interactive Web Applications",
              "text": "With JavaScript you can react to user clicks or form inputs, trigger smooth animations, validate login forms, and fetch live updates dynamically."
            }
          ],
          "points": [
            "`Interactive Web Pages`: Respond to user clicks, form inputs, animations, and games.",
            "`Client-Side JS`: Runs inside the browser to update content without reloading the page.",
            "`Server-Side JS`: Runs via `Node.js` on backend servers for databases, files, and networks."
          ],
          "points_ar": [
            "صفحات تفاعلية: الـ `JavaScript` بترد على ضغطات الماوس والكتابة وتعمل أنيميشن وألعاب.",
            "على المتصفح (`Client-Side`): الكود بيشتغل جوه متصفح المستخدم ويحدّث الصفحة من غير ما يعمل `Refresh`.",
            "على السيرفر (`Server-Side`): عن طريق `Node.js` تقدر تدير قواعد البيانات والملفات والشبكات."
          ],
          "syntax": "HTML (Structure / Body) + CSS (Style / Paint) + JavaScript (Interactivity / Engine)",
          "code": {
            "html": "<h3>Web Car Dashboard</h3>\n<p id=\"status\">Engine: Off</p>",
            "css": "#status { font-weight: 700; color: #0f766e; }",
            "js": "// TODO: Update #status textContent to include \"Engine: Active\" and log \"Engine started\"\nconst mode = \"Client-Side Browser\";\nconsole.log(\"Mode:\", mode);",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Start the JS Engine",
            "prompt": "Update `#status` textContent using JavaScript so it includes `\"Engine: Active\"` and log `\"Engine started\"` to the console.",
            "tasks": [
              "Update `#status` textContent to include `\"Engine: Active\"`",
              "Call `console.log(\"Engine started\")`"
            ],
            "checks": [
              "#status includes \"Engine: Active\"",
              "Console logs \"Engine started\""
            ],
            "hint": "Use document.getElementById(\"status\").textContent = \"Engine: Active\"; and console.log(\"Engine started\");",
            "solution": {
              "js": "document.getElementById(\"status\").textContent = \"Engine: Active\";\nconsole.log(\"Engine started\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "In the car analogy for web development, what role does `JavaScript` play?",
              "difficulty": "Easy",
              "options": [
                "The paint color and interior fabric",
                "The engine that gives the car movement and power",
                "The chassis and doors that form the static frame",
                "The garage storing spare tires"
              ],
              "hintByOption": {
                "0": "CSS handles the paint, colors, and visual design.",
                "2": "HTML builds the body, chassis, and structure.",
                "3": "A web server stores website files like a warehouse."
              },
              "answer": 1,
              "why": "HTML builds the body, CSS adds the paint/style, and JavaScript is the engine powering movement and interactivity."
            },
            {
              "q": "Which runtime environment allows JavaScript to run on the server side to manage databases and files?",
              "difficulty": "Easy",
              "options": [
                "HTML5",
                "CSS Grid",
                "Node.js",
                "Bootstrap 5"
              ],
              "hintByOption": {
                "0": "HTML5 is a browser markup language for page structure.",
                "1": "CSS Grid is a 2D stylesheet layout system.",
                "3": "Bootstrap 5 is a front-end CSS/JS UI framework."
              },
              "answer": 2,
              "why": "Node.js executes JavaScript on backend servers outside the browser."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What happens in the browser when you run `document.getElementById(\"status\").textContent = \"Engine: Active\";`?",
              "difficulty": "Easy",
              "options": [
                "It opens a new browser window",
                "It reloads the entire HTML file from the server (applies to a different web development task)",
                "It deletes the CSS stylesheet",
                "It updates the text inside #status immediately without refreshing the page"
              ],
              "hintByOption": {
                "0": "Opening a new window requires window.open(), not textContent.",
                "1": "Client-side JS modifies the live DOM directly with zero page reload.",
                "2": "Changing textContent only edits text inside that element."
              },
              "answer": 3,
              "why": "Client-side JavaScript updates DOM content dynamically without forcing a full page refresh."
            },
            {
              "q": "You want to update a live shopping cart counter when the user clicks \"Add\". Where should that instant update code run?",
              "difficulty": "Medium",
              "options": [
                "As client-side JavaScript running in the browser",
                "Inside an HTML comment",
                "Inside a printed PDF manual",
                "Only inside a CSS hover rule"
              ],
              "hintByOption": {
                "1": "HTML comments are ignored by browsers.",
                "2": "Static files cannot react to user clicks.",
                "3": "CSS cannot increment counters in JavaScript memory or handle data logic."
              },
              "answer": 0,
              "why": "Client-side JavaScript responds instantly to clicks and updates the cart UI in the browser."
            }
          ]
        },
        {
          "title": "2. Compiled vs. Interpreted Languages",
          "explanation": "Programming languages differ in how human-written source code is translated for the computer’s processor. Knowing whether a language is compiled or interpreted explains why JavaScript starts up so quickly during web development.",
          "explanation_ar": "لغات البرمجة بتختلف في طريقة ترجمة الكود عشان الكمبيوتر يفهمه. فهم الفرق بين الـ `Compiled` والـ `Interpreted` بيوضحلك ليه الـ `JavaScript` بتشتغل بسرعة في التطوير على المتصفح.",
          "analogy": "Think of translating a speech: a compiled language translates the entire book before walking on stage (super fast delivery), while an interpreted language translates sentence by sentence live as you speak.",
          "analogy_ar": "زي الترجمة الفورية: الـ `Compiled` بيترجم الكتاب كله قبل ما يطلع على المسرح فيبقى سريع جدًا، أما الـ `Interpreted` فبيترجم جملة بجملة وقت الكلام مباشرة.",
          "commonMistake": "Assuming interpreted languages never check syntax—JavaScript still throws a `SyntaxError` immediately if brackets or quotes are broken.",
          "details": [
            {
              "heading": "Compiled Execution",
              "text": "A compiler translates the whole program into machine language before it runs (e.g., `C`, `C++`, `Java`). Because translation happens ahead of time, compiled binaries execute very fast."
            },
            {
              "heading": "Interpreted Execution",
              "text": "An interpreter reads and executes code directly line-by-line at runtime without a manual compile step (e.g., `JavaScript`). It is easier to test and edit on the fly, though generally slower than pre-compiled machine code."
            }
          ],
          "points": [
            "`Compiled`: Converted to machine code before running (`C`, `C++`, `Java`) -> very fast runtime.",
            "`Interpreted`: Executed directly line-by-line at runtime (`JavaScript`) -> easier to write and test immediately."
          ],
          "points_ar": [
            "لغات `Compiled`: الكود بيتحوّل للغة الآلة قبل التشغيل (`C`, `C++`, `Java`) وده بيخلي التنفيذ سريع جدًا.",
            "لغات `Interpreted`: الكود بيتقرأ ويتنفذ سطر بسطر وقت التشغيل (`JavaScript`)، أسهل في التجربة والتعديل بس أبطأ نسبيًا."
          ],
          "syntax": "Compiled: Source -> Compiler -> Machine Code -> Run\nInterpreted: Source -> Interpreter reads & runs line by line",
          "code": {
            "html": "<p>Watch line-by-line execution order in the Console Output.</p>",
            "css": "",
            "js": "// TODO: Log \"Step 1: Read\" first, then \"Step 2: Run\" on the next line\nconsole.log(\"Waiting for steps...\");",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 2 Practical · Line-by-Line Execution",
            "prompt": "Log two messages in order: `\"Step 1: Read\"` first, then `\"Step 2: Run\"`.",
            "tasks": [
              "Log `\"Step 1: Read\"` on the first line",
              "Log `\"Step 2: Run\"` on the second line"
            ],
            "checks": [
              "Logs \"Step 1: Read\"",
              "Logs \"Step 2: Run\" after Step 1"
            ],
            "hint": "Put console.log(\"Step 1: Read\"); before console.log(\"Step 2: Run\");.",
            "solution": {
              "js": "console.log(\"Step 1: Read\");\nconsole.log(\"Step 2: Run\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "How does an `interpreted` language execute code?",
              "difficulty": "Easy",
              "options": [
                "It converts the entire program into a binary `.exe` file before running",
                "It runs code directly line-by-line at runtime without pre-compilation",
                "It only checks CSS properties",
                "It skips functions until the file is deleted"
              ],
              "hintByOption": {
                "0": "Compiling to machine binary ahead of time describes compiled languages like C++.",
                "2": "Interpreters execute programming/scripting statements, not just CSS.",
                "3": "Functions run whenever they are called during execution."
              },
              "answer": 1,
              "why": "Interpreted code executes line-by-line at runtime without being pre-compiled."
            },
            {
              "q": "Which statement comparing compiled and interpreted languages is TRUE?",
              "difficulty": "Medium",
              "options": [
                "Compiled code is usually slower than interpreted code",
                "JavaScript must be compiled to C++ manually by the student before opening Chrome (applies to a different web development task)",
                "Compiled code is converted to machine language beforehand, making it faster at runtime",
                "Interpreted languages cannot run inside web browsers"
              ],
              "hintByOption": {
                "0": "Compiled code runs directly as machine instructions, so it is typically faster.",
                "1": "Browsers run JavaScript directly—no manual compile step is required.",
                "3": "JavaScript is the primary interpreted language built into every browser."
              },
              "answer": 2,
              "why": "Pre-compiling to machine code avoids runtime translation overhead, making compiled programs faster."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What does this script print in order?\n`console.log(\"A\");`\n`console.log(\"B\");`",
              "difficulty": "Easy",
              "options": [
                "B then A",
                "Nothing",
                "AB on one error line",
                "A then B"
              ],
              "hintByOption": {
                "0": "Top-to-bottom execution runs line 1 before line 2.",
                "1": "Both statements execute immediately.",
                "2": "Each console.log() prints its own log entry without throwing an error."
              },
              "answer": 3,
              "why": "JavaScript executes statements sequentially from top to bottom: \"A\" then \"B\"."
            },
            {
              "q": "Why can you edit a `.js` file, refresh Chrome, and test changes instantly without running a build compiler?",
              "difficulty": "Medium",
              "options": [
                "Because the browser’s JS engine interprets and runs JavaScript directly at runtime",
                "Because HTML skips JavaScript completely",
                "Because browsers ignore syntax errors",
                "Because Chrome treats `.js` files as plain images"
              ],
              "hintByOption": {
                "1": "Browsers execute `<script>` files on page load.",
                "2": "Browsers report syntax errors in the DevTools Console.",
                "3": "Browsers parse and run `.js` files as executable code."
              },
              "answer": 0,
              "why": "Web browsers embed a JavaScript engine that interprets and executes scripts directly."
            }
          ]
        },
        {
          "title": "3. Markup vs. Scripting vs. Programming Languages",
          "explanation": "Building modern software uses three distinct language families—Markup, Scripting, and Programming—each optimized for structure, automation, or heavy standalone applications.",
          "explanation_ar": "في عالم البرمجة والتطوير عندنا 3 أنواع رئيسية من اللغات: لغات الترميز (`Markup`)، ولغات السكربت (`Scripting`)، ولغات البرمجة الكاملة (`Programming`). كل نوع ليه دوره ومميزاته.",
          "analogy": "Think of a theater show: Markup (`HTML`) builds the stage and props, Scripting (`JavaScript`) cues the lights and doors dynamically during the show, and compiled Programming (`C++`) builds the stadium machinery.",
          "analogy_ar": "تخيل مسرحية: لغة الـ `Markup` (`HTML`) بتبني الديكور والمسرح، لغة الـ `Scripting` (`JavaScript`) بتتحكم في الإضاءة والستارة وقت العرض، ولغة الـ `Programming` (`C++`) هي اللي بتبني ماكينات المسرح نفسها.",
          "commonMistake": "Calling HTML a programming language—HTML is a **Markup Language** with no variables, loops, or `if` conditions.",
          "details": [
            {
              "heading": "Purpose & Execution",
              "text": "Markup languages (`HTML`) focus on structure and presentation, directly rendered by the browser with simpler rules. Scripting languages (`JavaScript`, `Python`, `PHP`) automate tasks and control flow at intermediate complexity."
            },
            {
              "heading": "Full Programming Languages",
              "text": "Compiled programming languages (`C`, `C++`, `Java`, `C#`) target complex software creation with strict types and ahead-of-time compilation."
            }
          ],
          "points": [
            "`Markup Language`: Structure & presentation (`HTML`) — directly rendered, simpler.",
            "`Scripting Language`: Automation & control flow (`JavaScript`, `Python`, `PHP`) — interpreted/compiled, intermediate.",
            "`Programming Language`: Complex software creation (`C`, `C++`, `Java`, `C#`) — compiled, higher complexity."
          ],
          "points_ar": [
            "لغة `Markup` (`HTML`): لتنظيم هيكل الصفحة وعرضها، بسيطة وبتتعرض مباشرة في المتصفح.",
            "لغة `Scripting` (`JavaScript`, `Python`, `PHP`): لأتمتة المهام والتحكم في سير الكود (`if` و`loops`).",
            "لغة `Programming` (`C`, `C++`, `Java`, `C#`): لبناء برامج ضخمة ومعقدة وبتعملها `Compile` الأول."
          ],
          "syntax": "Markup (HTML) -> Structure\nScripting (JavaScript, Python) -> Automation & Flow\nProgramming (C++, Java, C#) -> Compiled Software",
          "code": {
            "html": "<div id=\"compare\"></div>",
            "css": "",
            "js": "const langs = { markup: \"HTML\", scripting: \"JavaScript\", compiled: \"C++\" };\n// TODO: Log \"Markup: HTML\" and \"Scripting: JavaScript\" with console.log()\ndocument.getElementById(\"compare\").textContent = langs.markup + \" + \" + langs.scripting;",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 3 Practical · Language Categories",
            "prompt": "Log `\"Markup: HTML\"` and `\"Scripting: JavaScript\"` to the console.",
            "tasks": [
              "Log `\"Markup: HTML\"`",
              "Log `\"Scripting: JavaScript\"`"
            ],
            "checks": [
              "Logs \"Markup: HTML\"",
              "Logs \"Scripting: JavaScript\""
            ],
            "hint": "Use console.log(\"Markup: HTML\"); and console.log(\"Scripting: JavaScript\");.",
            "solution": {
              "js": "console.log(\"Markup: HTML\");\nconsole.log(\"Scripting: JavaScript\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which category does `HTML` belong to?",
              "difficulty": "Easy",
              "options": [
                "Compiled Programming Language",
                "Markup Language",
                "Scripting Language",
                "Database Query Language"
              ],
              "hintByOption": {
                "0": "HTML is not compiled into machine code.",
                "2": "Scripting languages like JS add logic and control flow; HTML defines tags and structure.",
                "3": "SQL is a database query language, not HTML."
              },
              "answer": 1,
              "why": "HTML (Hypertext Markup Language) is a markup language used to structure webpage content."
            },
            {
              "q": "Which group lists ONLY scripting languages from the curriculum table?",
              "difficulty": "Medium",
              "options": [
                "HTML and CSS",
                "C, C++, and C# (applies to a different web development task)",
                "JavaScript, Python, and PHP",
                "PNG and SVG"
              ],
              "hintByOption": {
                "0": "HTML is markup and CSS is styling.",
                "1": "C, C++, and C# are compiled programming languages.",
                "3": "PNG and SVG are image formats."
              },
              "answer": 2,
              "why": "JavaScript, Python, and PHP are scripting languages used for automation and control flow."
            }
          ],
          "practicalQuestions": [
            {
              "q": "You need a page to check whether a user’s age is >= 18 before submitting a form. Which language handles that decision?",
              "difficulty": "Easy",
              "options": [
                "Image format (JPEG)",
                "Markup Language (HTML only) (applies to a different web development task)",
                "Stylesheet (CSS only)",
                "Scripting Language (JavaScript)"
              ],
              "hintByOption": {
                "0": "JPEG is a photo format.",
                "1": "HTML alone cannot run conditional if/else logic.",
                "2": "CSS styles appearance; it cannot run form logic."
              },
              "answer": 3,
              "why": "JavaScript handles automation, conditions, and dynamic validation."
            },
            {
              "q": "True or False: Scripting languages are typically MORE complex than low-level compiled programming languages like C++.",
              "difficulty": "Medium",
              "options": [
                "False — scripting languages sit at intermediate complexity, simpler than C/C++",
                "True — scripting languages are hardest",
                "True — HTML is the hardest of all",
                "Neither has any rules"
              ],
              "hintByOption": {
                "1": "C and C++ require manual memory/type compilation and are classified as more complex.",
                "2": "HTML markup has the simplest complexity of the three.",
                "3": "Every language has formal syntax rules."
              },
              "answer": 0,
              "why": "Markup is simpler, scripting (JS/Python) is intermediate, and compiled languages (C/C++/Java) are more complex."
            }
          ]
        },
        {
          "title": "4. Why Is JavaScript So Popular?",
          "explanation": "JavaScript consistently ranks as the most-used language in web development. Its popularity comes from running inside every browser while expanding into mobile apps, desktop software, games, and backend servers.",
          "explanation_ar": "الـ `JavaScript` هي أكتر لغة منتشرة في تطوير الويب، وده مش صدفة: بتشتغل على كل المتصفحات من غير إضافات، وممكن تبني بيها واجهة الموقع والسيرفر وحتى تطبيقات الموبايل والألعاب.",
          "analogy": "JavaScript is like English at an international airport—every browser understands it natively, so learning it unlocks doors across frontend, backend, mobile, and games.",
          "analogy_ar": "الـ `JavaScript` زي اللغة الإنجليزية في السفر—أينما تروح (متصفح، سيرفر `Node.js`، موبايل، ألعاب) الكل بيفهمها وشغّالة معاك.",
          "commonMistake": "Thinking JavaScript is \"only for small website buttons\"—modern frameworks power full apps like Gmail, Netflix UIs, and Node.js servers.",
          "details": [
            {
              "heading": "Universal & Full-Stack",
              "text": "JavaScript runs natively in every major browser, pairs seamlessly with HTML and CSS, and powers backend APIs through `Node.js`. One language covers both frontend and backend."
            },
            {
              "heading": "Beginner-Friendly & Evolving",
              "text": "Its curly-brace syntax resembles `Java` and `C++` while avoiding manual compilation. A massive global developer community continuously releases new ES updates and libraries."
            }
          ],
          "points": [
            "`Easy & Fast to Run`: Familiar syntax (`Java`/`C++` style) with instant execution—no compile step.",
            "`All Major Browsers`: Built into Chrome, Edge, Firefox, and Safari.",
            "`Frontend + Backend`: Build full-stack apps using `JavaScript` + `Node.js`.",
            "`Versatile & Evolving`: Web, mobile, desktop apps, games, plus a massive developer community."
          ],
          "points_ar": [
            "سهلة وسريعة في التجربة: شكل الكود قريب من `Java` و`C++` ومش محتاج خطوة `Compile`.",
            "دعم كل المتصفحات: شغّالة جاهزة جوه `Chrome` و`Edge` و`Firefox` و`Safari`.",
            "`Frontend + Backend`: لغة واحدة تبني بيها الواجهة والسيرفر (`Node.js`).",
            "مرنة ومتطورة دايمًا: بتدخل في المواقع والموبايل والديسكتوب والألعاب وليها مجتمع ضخم."
          ],
          "syntax": "Frontend (Browser) + Backend (Node.js) + Mobile + Desktop + Games = JavaScript Everywhere",
          "code": {
            "html": "<ul id=\"reasons\"></ul>",
            "css": "",
            "js": "const reasons = [\"All Browsers\", \"Frontend + Backend\", \"Versatile\", \"Big Community\"];\nreasons.forEach(r => console.log(\"JS Benefit:\", r));\n// TODO: Log \"Full-Stack JS\" to the console\ndocument.getElementById(\"reasons\").innerHTML = reasons.map(r => \"<li>\" + r + \"</li>\").join(\"\");",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 4 Practical · JS Superpowers",
            "prompt": "Add a `console.log(\"Full-Stack JS\")` statement so the console displays `\"Full-Stack JS\"`.",
            "tasks": [
              "Include `\"Full-Stack JS\"` in a `console.log()`"
            ],
            "checks": [
              "Logs \"Full-Stack JS\""
            ],
            "hint": "Add console.log(\"Full-Stack JS\"); at the bottom of the JS tab.",
            "solution": {
              "js": "const reasons = [\"All Browsers\", \"Frontend + Backend\", \"Versatile\", \"Big Community\"];\nreasons.forEach(r => console.log(\"JS Benefit:\", r));\nconsole.log(\"Full-Stack JS\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why can a single developer build both the frontend and backend of a web app using only JavaScript?",
              "difficulty": "Easy",
              "options": [
                "Because CSS manages SQL databases",
                "Because JavaScript runs in browsers (frontend) and Node.js (backend)",
                "Because HTML compiles into C++",
                "Because browsers only support Python (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "CSS only controls visual presentation.",
                "2": "HTML is a markup language, not a compiler.",
                "3": "Browsers run JavaScript natively, not Python."
              },
              "answer": 1,
              "why": "JavaScript runs client-side in browsers and server-side on Node.js."
            },
            {
              "q": "Which factor does NOT explain JavaScript’s popularity?",
              "difficulty": "Medium",
              "options": [
                "It works in all major web browsers",
                "It works easily alongside HTML and CSS",
                "It requires buying an expensive compiler license to run",
                "It has a huge developer community and regular updates (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "Universal browser support is a major reason JS dominates the web.",
                "1": "Seamless integration with HTML/CSS is one of JS’s core strengths.",
                "3": "Its big community and ongoing ES updates keep JS thriving."
              },
              "answer": 2,
              "why": "JavaScript is free, open, and runs directly in any browser with zero license fees."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Spot the false claim about JavaScript use cases:",
              "difficulty": "Easy",
              "options": [
                "JavaScript can power simple browser games",
                "JavaScript can build mobile and desktop apps",
                "JavaScript can run backend APIs with Node.js (applies to a different web development task)",
                "JavaScript can only change background colors and nothing else"
              ],
              "hintByOption": {
                "0": "Canvas and DOM animations make JS great for browser games.",
                "1": "Tools like React Native and Electron use JS for mobile and desktop.",
                "2": "Node.js is specifically for server-side JavaScript."
              },
              "answer": 3,
              "why": "JavaScript powers full interactive logic, apps, games, and servers—far beyond simple colors."
            },
            {
              "q": "What does this snippet output to `#reasons`?\n`const a = [\"Fast\", \"Web\"];`\n`console.log(a.length);`",
              "difficulty": "Easy",
              "options": [
                "2",
                "\"Fast\"",
                "0",
                "undefined"
              ],
              "hintByOption": {
                "1": "a.length returns the count of items, not the first string.",
                "2": "There are two strings inside the array.",
                "3": "Arrays always have a numeric .length property."
              },
              "answer": 0,
              "why": "The array holds 2 elements, so a.length logs 2."
            }
          ]
        },
        {
          "title": "5. Three Ways to Use JavaScript (<script>, Inline, External .js)",
          "explanation": "You can connect JavaScript to an HTML page in three ways: embedded inside `<script>` tags, attached as inline HTML event attributes, or linked cleanly from an external `.js` file.",
          "explanation_ar": "تقدر تربط كود الـ `JavaScript` بصفحة الـ `HTML` بـ 3 طرق: يا إما تكتبه جوه تاج `<script>` في نفس الصفحة، أو `Inline` جوه زرار زي `onclick`، أو في ملف خارجي `.js` وده أنضف حل للمشاريع الكبيرة.",
          "analogy": "Think of writing notes: inline JS is scribbling on the margins of a book, embedded `<script>` is taping a sticky note inside the cover, and an external `.js` file is keeping a neat, organized notebook.",
          "analogy_ar": "زي المذاكرة: الـ `Inline` كأنك بتشخبط على هامش الكتاب، الـ `Embedded` زي ورقة ملزوقة جوه الصفحة، أما الملف الخارجي `.js` فده كشكول منظم لوحده.",
          "commonMistake": "Writing `<script src=\"script.js\">console.log(\"Hi\");</script>`—when `src` is present, the browser ignores code placed inside the tag body!",
          "details": [
            {
              "heading": "Embedded vs. Inline JS",
              "text": "Embedded `<script>...</script>` works for small single-page tests. Inline attributes (`<button onclick=\"alert('Clicked')\">`) mix JS directly inside HTML, making large pages messy and hard to maintain."
            },
            {
              "heading": "External `.js` Best Practice",
              "text": "Placing code in `script.js` and linking `<script src=\"script.js\"></script>` keeps HTML clean, lets browsers cache the script, and scales smoothly across big projects. Note: `<script>` can go in `<head>` or at the end of `<body>`."
            }
          ],
          "points": [
            "`Embedded <script>`: Inside `<script>...</script>` in `<head>` or `<body>` for small scripts.",
            "`Inline Event Attributes`: Inside tags like `<button onclick=\"...\">` — simple, but mixes HTML & JS.",
            "`External .js File`: Separate `script.js` linked via `<script src=\"script.js\"></script>` — best for big projects."
          ],
          "points_ar": [
            "كود مدمج (`Embedded`): جوه `<script>...</script>` في الـ `<head>` أو الـ `<body>` للسكربتات الصغيرة.",
            "كود سطري (`Inline`): جوه التاج نفسه زي `onclick=\"...\"` — سهل بس بيبوظ تنظيم الكود.",
            "ملف خارجي (`External .js`): بتربطه بـ `<script src=\"script.js\"></script>` — ده الأفضل في أي مشروع حقيقي."
          ],
          "syntax": "<!-- Embedded -->\n<script>console.log(\"Embedded\");</script>\n\n<!-- Inline -->\n<button onclick=\"console.log('Clicked')\">Click</button>\n\n<!-- External (Best for real projects) -->\n<script src=\"script.js\"></script>",
          "code": {
            "html": "<button id=\"inlineBtn\" onclick=\"console.log('Inline attribute ran!')\">Inline Click</button>\n<p id=\"extMsg\">Waiting for external JS...</p>",
            "css": "button { padding: 8px 14px; border-radius: 6px; border: none; background: #2563eb; color: #fff; font-weight: 600; cursor: pointer; }",
            "js": "// TODO: Log \"External JS ready\" and update #extMsg textContent to \"Clean Separation\"",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 5 Practical · Embedded/External & Inline Click",
            "prompt": "Write JS that logs `\"External JS ready\"` and updates `#extMsg` textContent to `\"Clean Separation\"`.",
            "tasks": [
              "Log `\"External JS ready\"`",
              "Set `#extMsg` textContent to `\"Clean Separation\"`"
            ],
            "checks": [
              "Logs \"External JS ready\"",
              "#extMsg equals \"Clean Separation\""
            ],
            "hint": "Use console.log(\"External JS ready\"); and document.getElementById(\"extMsg\").textContent = \"Clean Separation\";",
            "solution": {
              "js": "console.log(\"External JS ready\");\ndocument.getElementById(\"extMsg\").textContent = \"Clean Separation\";"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which method of adding JavaScript is recommended for large, multi-page web projects?",
              "difficulty": "Easy",
              "options": [
                "Inline onclick attributes on every button (applies to a different web development task)",
                "External .js files linked with <script src=\"script.js\">",
                "Writing JavaScript inside CSS comments",
                "Putting all code inside <title> tags"
              ],
              "hintByOption": {
                "0": "Inline attributes mix JS with HTML and become hard to maintain at scale.",
                "2": "CSS comments are ignored and cannot execute JS.",
                "3": "`<title>` only sets the browser tab text."
              },
              "answer": 1,
              "why": "External .js files keep HTML structure and JS behavior cleanly separated and reusable."
            },
            {
              "q": "Must the `<script>` tag ALWAYS be placed inside `<head>`?",
              "difficulty": "Medium",
              "options": [
                "Yes, placing <script> in <body> causes a browser crash (applies to a different web development task)",
                "Yes, browsers block <script> outside <head>",
                "No, <script> can go in <head> or at the bottom of <body>",
                "Only inline events work in <body>"
              ],
              "hintByOption": {
                "0": "Putting `<script>` right before `</body>` is actually a common best practice.",
                "1": "Browsers run `<script>` tags in both `<head>` and `<body>`.",
                "3": "Both embedded and external `<script>` tags work inside `<body>`."
              },
              "answer": 2,
              "why": "`<script>` works in `<head>` or `<body>`; placing it at the end of `<body>` ensures DOM elements load first."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Spot the bug: `<script src=\"app.js\">console.log(\"Hi\");</script>` does NOT log `\"Hi\"`. Why?",
              "difficulty": "Challenge",
              "options": [
                "Because console.log cannot run inside <script> (applies to a different web development task)",
                "Because strings need single quotes",
                "Because app.js must end in .html",
                "Because when src is present, browsers load the external file and ignore inline code inside the same <script> tag"
              ],
              "hintByOption": {
                "0": "console.log works fine inside an embedded `<script>` without `src`.",
                "1": "Both single and double quotes are valid in JavaScript.",
                "2": "JavaScript files use the `.js` extension."
              },
              "answer": 3,
              "why": "Use separate `<script src=\"app.js\"></script>` and `<script>...</script>` tags rather than mixing both in one tag."
            },
            {
              "q": "Which attribute attaches inline JavaScript directly to an HTML button click?",
              "difficulty": "Easy",
              "options": [
                "onclick",
                "src",
                "alt",
                "href"
              ],
              "hintByOption": {
                "1": "src points to an external file or image source.",
                "2": "alt provides descriptive fallback text for images.",
                "3": "href defines the URL destination of an `<a>` link."
              },
              "answer": 0,
              "why": "`onclick=\"...\"` attaches an inline JavaScript handler directly on an HTML element."
            }
          ]
        },
        {
          "title": "6. Starting JavaScript: Editors & DevTools Console",
          "explanation": "Setting up a smooth JavaScript workflow takes two tools: a code editor for writing `.js` files and the browser’s Developer Console (`F12`) for inspecting outputs and catching errors.",
          "explanation_ar": "عشان تبدأ تكتب `JavaScript` صح، محتاج حاجتين: محرر أكواد (`Code Editor`) تكتب فيه ملف الـ `.js`، والـ `Developer Console` جوه المتصفح (`F12`) عشان تشوف نتائج `console.log()` وتكتشف الأخطاء بسرعة.",
          "analogy": "The browser Console (`F12`) is like a car mechanic’s diagnostic scanner—plugging it in reveals hidden warning lights and exact error lines instantly.",
          "analogy_ar": "الـ `Console` في المتصفح (`F12`) عامل زي جهاز كشف الأعطال عند الميكانيكي—بيوريك كل رسالة وخطأ بالظبط في سطر كام.",
          "commonMistake": "Searching the main webpage for `console.log()` text—`console.log()` prints ONLY in the DevTools Console, not inside the webpage HTML.",
          "details": [
            {
              "heading": "Choosing a Code Editor",
              "text": "Write clean `.js` files in `VS Code` or `Sublime Text` (older guides also list `Atom`, which was retired in 2022). Save scripts with the `.js` extension like `script.js`."
            },
            {
              "heading": "Running & Debugging in the Browser",
              "text": "Link `script.js` from `index.html`, open the page in Chrome or Firefox, and press `F12` (or right-click -> Inspect -> Console) to read `console.log()` output and stack traces."
            }
          ],
          "points": [
            "`Code Editors`: `VS Code`, `Sublime Text` (or legacy `Atom`, retired in 2022).",
            "`.js Extension`: Save standalone JavaScript files as `script.js`.",
            "`DevTools Console (F12)`: Displays `console.log()`, warnings, and runtime errors."
          ],
          "points_ar": [
            "محررات الأكواد: `VS Code` أو `Sublime Text` (و`Atom` اتذكر في المنهج بس دعمه وقف سنة 2022).",
            "امتداد `.js`: احفظ ملفات الجافاسكربت باسم زي `script.js`.",
            "شاشة الـ `Console` (`F12`): بتعرض نتايج `console.log()` وأي أخطاء في الكود."
          ],
          "syntax": "// In script.js\nconsole.log(\"Hello, world!\");",
          "code": {
            "html": "<h3>DevTools Console Practice</h3>\n<p>Check the Console Output panel below the preview.</p>",
            "css": "",
            "js": "// TODO: Log \"Hello, world!\" and \"Debugging works!\" using console.log()\nconsole.warn(\"Sample warning message\");",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 6 Practical · First Console Output",
            "prompt": "Print `\"Hello, world!\"` and `\"Debugging works!\"` using `console.log()`.",
            "tasks": [
              "Log `\"Hello, world!\"`",
              "Log `\"Debugging works!\"`"
            ],
            "checks": [
              "Logs \"Hello, world!\"",
              "Logs \"Debugging works!\""
            ],
            "hint": "Write console.log(\"Hello, world!\"); and console.log(\"Debugging works!\");",
            "solution": {
              "js": "console.log(\"Hello, world!\");\nconsole.log(\"Debugging works!\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which built-in browser panel (often opened with `F12`) displays `console.log()` output and runtime errors?",
              "difficulty": "Easy",
              "options": [
                "Bookmarks Manager",
                "Developer Console",
                "History Tab",
                "Print Preview"
              ],
              "hintByOption": {
                "0": "Bookmarks save website URLs only.",
                "2": "History lists previously visited pages.",
                "3": "Print Preview formats the page for paper printing."
              },
              "answer": 1,
              "why": "The browser Developer Console (F12) displays console.log messages, warnings, and JS errors."
            },
            {
              "q": "Which file extension is used for an external JavaScript file?",
              "difficulty": "Easy",
              "options": [
                ".css",
                ".html",
                ".js",
                ".jsonx"
              ],
              "hintByOption": {
                "0": "`.css` is for stylesheets.",
                "1": "`.html` is for webpage markup.",
                "3": "`.jsonx` is not a standard JavaScript extension."
              },
              "answer": 2,
              "why": "JavaScript files always use the `.js` extension (e.g., `script.js`)."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What does `console.log(10 + 5);` display in the Console?",
              "difficulty": "Easy",
              "options": [
                "Error",
                "\"10 + 5\"",
                "105",
                "15"
              ],
              "hintByOption": {
                "0": "The syntax is completely valid.",
                "1": "Without quotes around 10 + 5, JS calculates the math expression first.",
                "2": "Both 10 and 5 are numbers, so + adds them numerically instead of joining text."
              },
              "answer": 3,
              "why": "JavaScript evaluates `10 + 5` to `15` and prints `15` to the Console."
            },
            {
              "q": "A student writes `console.log(\"Hi\");` and looks at the white webpage preview wondering where `\"Hi\"` went. Where should they look?",
              "difficulty": "Medium",
              "options": [
                "Inside the DevTools Console (`F12`)",
                "Inside the browser `<title>` bar",
                "Inside the CSS file",
                "Nowhere—console.log deletes strings"
              ],
              "hintByOption": {
                "1": "The title bar shows `<title>` text, not console logs.",
                "2": "CSS files do not receive runtime JS output.",
                "3": "console.log prints to the developer console for debugging."
              },
              "answer": 0,
              "why": "console.log() writes exclusively to the Developer Console, not the visible webpage DOM."
            }
          ]
        },
        {
          "title": "7. Variables & Constants (let vs. var & const)",
          "explanation": "A variable is a named memory container for storing data temporarily. JavaScript offers `let`, `var`, and `const`—and choosing between them determines whether values can change and where names are visible.",
          "explanation_ar": "المتغير (`Variable`) هو مكان محفوظ في الذاكرة بتخزن فيه قيمة مؤقتة. في الجافاسكربت عندنا `let` و`var` و`const`—والكود الحديث بيستخدم `const` للثوابت و`let` للمتغيرات وبيبعد عن `var`.",
          "analogy": "Think of `let` as a whiteboard locked inside one classroom (`block scope`) that you can erase and rewrite, `const` as an engraved plaque fixed forever, and `var` as a sticky note that leaks out into the whole hallway (`function scope`).",
          "analogy_ar": "تخيل `let` زي سبورة جوه أوضة واحدة (`Block Scope`) تقدر تمسحها وتكتب غيرها، و`const` زي لوحة محفورة مينفعش تتغير، أما `var` فزي ورقة بتقع بره الأوضة في الطرقة كلها (`Function Scope`).",
          "commonMistake": "Using `var` everywhere or trying to reassign a `const` variable—`const` throws a `TypeError` on reassignment, and `var` allows accidental duplicate declarations.",
          "details": [
            {
              "heading": "Declaration vs. Initialization",
              "text": "Writing `let age;` declares a reserved memory name (initially `undefined`). Writing `age = 22;` initializes it with a value. You can combine both: `let age = 22;`."
            },
            {
              "heading": "Scope & Redeclaration: let vs. var",
              "text": "`var` is function-scoped and allows redeclaring the same variable in the same scope, causing silent bugs. `let` is block-scoped (`{ }`) and throws an error if redeclared in the same scope. Use `const` for fixed values like `const PI = 3.14;`."
            }
          ],
          "points": [
            "`Declaration & Initialization`: `let age;` reserves the name; `age = 22;` stores the value.",
            "`let` (Modern): Block-scoped (`{ }`), reassignable, blocks duplicate redeclaration.",
            "`var` (Legacy): Function-scoped, allows redeclaring same name -> prone to bugs.",
            "`const` (Constant): Block-scoped and immutable binding—cannot be reassigned."
          ],
          "points_ar": [
            "التعريف والتخزين: `let age;` بتحجز الاسم، و`age = 22;` بتحط فيه القيمة.",
            "`let` (الحديثة): شغالة جوه الـ `{ }` (`Block Scope`) ومبتسمحش بتكرار نفس الاسم في نفس النطاق.",
            "`var` (القديمة): شغالة على مستوى الدالة كلها وبتسمح بتكرار الاسم وده بيسبب أخطاء.",
            "`const` (ثابت): قيمة ثابتة مينفعش تعيد تعيينها بعد تعريفها زي `const PI = 3.14;`."
          ],
          "syntax": "let age = 22;           // Reassignable, block-scoped\nconst PI = 3.14;        // Fixed, cannot be reassigned\nvar legacy = \"old\";     // Function-scoped (avoid)",
          "code": {
            "html": "<p id=\"varOut\">Check Console Output</p>",
            "css": "",
            "js": "const school = \"WE ATS\";\nlet score = 80;\nscore = 92; // Reassigning let is allowed\nconsole.log(school, \"Score:\", score);",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 7 Practical · let & const",
            "prompt": "Declare `const city = \"Cairo\"` and `let year = 2025`, update `year` to `2026`, and log both.",
            "tasks": [
              "Use `const city = \"Cairo\"`",
              "Declare `let year = 2025` and reassign to `2026`",
              "Log `city` and `year`"
            ],
            "checks": [
              "Uses const city",
              "Uses let year & reassigns 2026",
              "Logs Cairo & 2026"
            ],
            "hint": "const city = \"Cairo\"; let year = 2025; year = 2026; console.log(city, year);",
            "solution": {
              "js": "const city = \"Cairo\";\nlet year = 2025;\nyear = 2026;\nconsole.log(city, year);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which difference between `var` and `let` is accurate?",
              "difficulty": "Medium",
              "options": [
                "var is block-scoped while let is global only",
                "let is block-scoped and forbids redeclaration in the same scope; var is function-scoped and allows redeclaration",
                "let values can never be changed after creation (applies to a different web development task)",
                "var can only store numbers"
              ],
              "hintByOption": {
                "0": "It is the reverse: let is block-scoped, var is function-scoped.",
                "2": "const prevents reassignment; let allows reassignment.",
                "3": "All JS variables can store any data type."
              },
              "answer": 1,
              "why": "let restricts scope to `{ }` blocks and prevents accidental duplicate declarations in the same scope."
            },
            {
              "q": "Which keyword should you use for a value like `PI = 3.14` that must NEVER be reassigned?",
              "difficulty": "Easy",
              "options": [
                "var",
                "let",
                "const",
                "static"
              ],
              "hintByOption": {
                "0": "var allows reassignment and redeclaration.",
                "1": "let allows reassignment.",
                "3": "static is for class properties, not standard variable constants."
              },
              "answer": 2,
              "why": "const creates a constant binding that cannot be reassigned."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the result of running:\n`const rate = 5;`\n`rate = 10;`",
              "difficulty": "Easy",
              "options": [
                "rate becomes 10",
                "rate becomes \"510\"",
                "rate becomes undefined (applies to a different web development task)",
                "TypeError: Assignment to constant variable"
              ],
              "hintByOption": {
                "0": "Reassigning a const is forbidden in JavaScript.",
                "1": "No string concatenation occurs here.",
                "2": "JS throws a runtime TypeError instead of clearing the value."
              },
              "answer": 3,
              "why": "Attempting to reassign a `const` variable throws a TypeError."
            },
            {
              "q": "Spot the bug:\n`let name = \"Ali\";`\n`let name = \"Omar\";`",
              "difficulty": "Medium",
              "options": [
                "SyntaxError: Identifier `name` has already been declared",
                "Valid code—prints Omar",
                "Logs undefined",
                "Converts Ali to uppercase"
              ],
              "hintByOption": {
                "1": "That only happens with var, not let.",
                "2": "It fails to parse before running.",
                "3": "No string method is called."
              },
              "answer": 0,
              "why": "`let` does not allow redeclaring the same variable name in the same scope."
            }
          ]
        },
        {
          "title": "8. Data Types (Primitive vs. Reference & typeof)",
          "explanation": "JavaScript values fall into two categories: Primitive types that hold a single direct value, and Reference types (objects and arrays) that store collections accessed by memory address.",
          "explanation_ar": "البيانات في الجافاسكربت نوعين: `Primitive` يعني قيمة واحدة بسيطة مباشرة زي الرقم والنص، و`Reference` يعني حاجة مجمّعة جواها بيانات كتير زي الـ `Object` والـ `Array`.",
          "analogy": "A Primitive value is like carrying a $20 bill directly in your pocket, while a Reference value is like carrying a locker key that points to a shared box holding multiple items.",
          "analogy_ar": "الـ `Primitive` زي ما يكون معاك ورقة بـ 20 جنيه في جيبك مباشرة، إنما الـ `Reference` زي مفتاح خزنة جواها حاجات كتير بتشاور على مكانها في الذاكرة.",
          "commonMistake": "Checking `typeof null` or `typeof [1, 2]` and getting surprised—both return `\"object\"` in JavaScript (use `Array.isArray(arr)` to check arrays).",
          "details": [
            {
              "heading": "Five Core Primitive Types",
              "text": "Primitives are single, direct values: `Number` (`5`, `3.14`), `String` (`\"Hello\"`), `Boolean` (`true`, `false`), `null` (intentional empty value), and `undefined` (declared without an assigned value)."
            },
            {
              "heading": "Reference Types & typeof",
              "text": "`Object` (`{ name: \"Asmaa\", age: 21 }`) and `Array` (`[1, 2, 3]`) store structured data by reference. Use `typeof value` to inspect primitive types like `\"number\"`, `\"string\"`, or `\"boolean\"`."
            }
          ],
          "points": [
            "`Primitive Types`: `Number`, `String`, `Boolean`, `null`, `undefined` (direct single values).",
            "`Reference Types`: `Object` (`{ name: \"Asmaa\" }`) and `Array` (`[1, 2, 3]`) (memory address reference).",
            "`typeof` Operator: Returns a type string (`\"number\"`, `\"string\"`, `\"boolean\"`, `\"undefined\"`)."
          ],
          "points_ar": [
            "أنواع `Primitive`: رقم (`Number`)، نص (`String`)، صح/غلط (`Boolean`)، قيمة فاضية (`null`)، أو لسه متعرّف من غير قيمة (`undefined`).",
            "أنواع `Reference`: الكائن (`Object`) والمصفوفة (`Array`) ودول بيتعاملوا بعنوانهم في الذاكرة.",
            "معامل `typeof`: بيكشفلك نوع أي متغير زي `typeof 42` -> `\"number\"`."
          ],
          "syntax": "let count = 5;                // Number (Primitive)\nlet user = \"Asmaa\";           // String (Primitive)\nlet passed = true;            // Boolean (Primitive)\nlet empty = null;             // Null\nlet pending;                  // Undefined\nlet list = [1, 2, 3];         // Array (Reference)",
          "code": {
            "html": "<p>Inspect data types with typeof in the Console Output.</p>",
            "css": "",
            "js": "let age = 21;\nlet name = \"Asmaa\";\nlet active = true;\nlet nums = [1, 2, 3];\n// TODO: Log typeof age, typeof name, and typeof active using console.log()",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 8 Practical · Inspecting Types with typeof",
            "prompt": "Create a string `topic = \"JS\"`, a number `grade = 100`, a boolean `ok = true`, and an array `items = [10, 20]`, then log `typeof topic`, `typeof grade`, and `typeof ok`.",
            "tasks": [
              "Declare string, number, boolean, and array variables",
              "Log `typeof` results to console"
            ],
            "checks": [
              "Uses typeof",
              "Logs \"string\"",
              "Logs \"number\"",
              "Logs \"boolean\""
            ],
            "hint": "console.log(typeof topic, typeof grade, typeof ok);",
            "solution": {
              "js": "const topic = \"JS\";\nconst grade = 100;\nconst ok = true;\nconst items = [10, 20];\nconsole.log(typeof topic, typeof grade, typeof ok, Array.isArray(items));"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which of these is a `Reference` data type rather than a Primitive type?",
              "difficulty": "Easy",
              "options": [
                "Number (3.14)",
                "Array ([1, 2, 3])",
                "Boolean (false) (applies to a different web development task)",
                "Undefined"
              ],
              "hintByOption": {
                "0": "Numbers are primitive direct values.",
                "2": "Booleans (true/false) are primitive types.",
                "3": "undefined is a primitive type."
              },
              "answer": 1,
              "why": "Arrays and Objects are Reference types stored and passed by memory reference."
            },
            {
              "q": "What is the difference between `null` and `undefined`?",
              "difficulty": "Medium",
              "options": [
                "undefined means 0 while null means false",
                "null is a number and undefined is a string (applies to a different web development task)",
                "null means intentionally empty (\"no value\"); undefined means a variable was declared without being assigned yet",
                "They cannot be stored in variables"
              ],
              "hintByOption": {
                "0": "0 is a Number and false is a Boolean.",
                "1": "Neither is a number or string; both are special primitive types.",
                "3": "Both can be held by JavaScript variables."
              },
              "answer": 2,
              "why": "null represents an intentional absence of value; undefined indicates an uninitialized variable."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`let score;`\n`console.log(typeof score);`",
              "difficulty": "Easy",
              "options": [
                "\"null\"",
                "\"object\"",
                "\"number\" (applies to a different web development task)",
                "\"undefined\""
              ],
              "hintByOption": {
                "0": "score was never assigned null.",
                "1": "Uninitialized variables are not objects.",
                "2": "No number was assigned to score."
              },
              "answer": 3,
              "why": "A declared variable with no assigned value holds `undefined`, so `typeof score` logs `\"undefined\"`."
            },
            {
              "q": "What does `console.log(typeof \"100\");` print?",
              "difficulty": "Easy",
              "options": [
                "\"string\"",
                "\"boolean\"",
                "\"number\"",
                "\"array\""
              ],
              "hintByOption": {
                "1": "Booleans are true or false without quotes.",
                "2": "Even though 100 looks numeric, the quotes make it a string.",
                "3": "Arrays use square brackets `[ ]`."
              },
              "answer": 0,
              "why": "Anything wrapped in quotes (`\"100\"`) is a String in JavaScript."
            }
          ]
        },
        {
          "title": "9. JavaScript Operators (Arithmetic, Assignment, Comparison & Logical)",
          "explanation": "Operators perform math, assign values, compare data, and combine true/false logic. In `4 + 5 = 9`, `4` and `5` are operands and `+` is the operator.",
          "explanation_ar": "المعاملات (`Operators`) هي الأدوات اللي بتحسب وتقارن وتخزن القيم: عمليات حسابية (`+`, `%`, `++`)، تعيين (`+=`)، مقارنة (`==` مقابل `===`)، ومنطقية (`&&`, `||`, `!`).",
          "analogy": "Think of `==` as a relaxed security guard who lets `\"5\"` pass as `5`, while `===` is a strict guard who checks BOTH your ID number AND its exact type.",
          "analogy_ar": "تخيل `==` زي أمن متساهل بيعدي `\"5\"` على إنها `5`، أما `===` فزي أمن دقيق بيتأكد إن القيمة ونوع البيانات الاتنين متطابقين.",
          "commonMistake": "Writing `if (x = 5)` instead of `if (x === 5)`—a single `=` assigns a value instead of comparing!",
          "details": [
            {
              "heading": "Arithmetic & Assignment",
              "text": "Arithmetic uses `+`, `-`, `*`, `/`, `%` (modulo remainder), `++`, and `--`. Assignment operators (`=`, `+=`, `-=`, `*=`, `/=`, `%=`) update variables cleanly (`a += 10` means `a = a + 10`)."
            },
            {
              "heading": "Comparison & Logical",
              "text": "Comparison (`==`, `===`, `!=`, `!==`, `>`, `>=`, `<`, `<=`) always returns a Boolean; prefer `===` to prevent silent type coercion bugs. Logical `&&` (AND) requires both sides true, `||` (OR) needs one side true, and `!` flips true/false."
            }
          ],
          "points": [
            "`Arithmetic`: `+`, `-`, `*`, `/`, `%` (remainder), `++`, `--`.",
            "`Assignment`: `=`, `+=`, `-=`, `*=`, `/=`, `%=` (`a += 10` adds 10 to `a`).",
            "`Comparison`: `==` (loose, coerces types) vs. `===` (strict: value AND type!).",
            "`Logical`: `&&` (AND), `||` (OR), `!` (NOT)."
          ],
          "points_ar": [
            "حسابية (`Arithmetic`): الجمع والطرح والضرب والقسمة وباقي القسمة (`%`) والزيادة/النقصان (`++`, `--`).",
            "التعيين (`Assignment`): زي `+=` و`-=` اللي بتحدّث قيمة المتغير وتخزنها فيه.",
            "المقارنة (`Comparison`): `===` بتقارن القيمة والنوع مع بعض، عكس `==` اللي ممكن تحول الأنواع.",
            "المنطقية (`Logical`): `&&` (لازم الاتنين صح)، `||` (واحد يكفي)، و`!` (يعكس النتيجة)."
          ],
          "syntax": "let a = 20; a += 10;        // 30\n20 % 6                      // 2 (remainder)\n5 === \"5\"                   // false (strict type check)\n(10 < 20 && 5 === 5)        // true",
          "code": {
            "html": "<p id=\"opRes\">Waiting...</p>",
            "css": "",
            "js": "let points = 40;\n// TODO: Add 30 with +=, compute rem = points % 6, check passed = points >= 60 && rem === 4, and log all three",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 9 Practical · Operators Challenge",
            "prompt": "Start with `let points = 40;`, add `30` with `+=`, compute `let rem = points % 6;`, check `let passed = points >= 60 && rem === 4;`, and log `points`, `rem`, and `passed`.",
            "tasks": [
              "Use `+=` to update `points` to 70",
              "Use `%` for remainder (`70 % 6` = 4)",
              "Use `===` and `&&` for `passed` (true)",
              "Log `points`, `rem`, and `passed`"
            ],
            "checks": [
              "Uses +=",
              "Uses % and === and &&",
              "Logs 70, 4, true"
            ],
            "hint": "let points = 40; points += 30; let rem = points % 6; let passed = points >= 60 && rem === 4; console.log(points, rem, passed);",
            "solution": {
              "js": "let points = 40;\npoints += 30;\nlet rem = points % 6;\nlet passed = points >= 60 && rem === 4;\nconsole.log(points, rem, passed);"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is the main difference between `==` and `===` in JavaScript?",
              "difficulty": "Easy",
              "options": [
                "== only compares strings while === only compares numbers (applies to a different web development task)",
                "=== checks both value AND data type, whereas == performs type coercion first",
                "They behave identically in every case",
                "=== assigns a value to a variable"
              ],
              "hintByOption": {
                "0": "Both work on any type.",
                "2": "For example, 5 == \"5\" is true, but 5 === \"5\" is false.",
                "3": "Single `=` assigns a value; `===` compares."
              },
              "answer": 1,
              "why": "Strict equality (`===`) avoids subtle coercion bugs by verifying both value and type."
            },
            {
              "q": "When does the logical AND (`&&`) expression `A && B` return `true`?",
              "difficulty": "Easy",
              "options": [
                "Only when both A and B are false",
                "Whenever either A or B is true",
                "Only when BOTH A and B are true",
                "Whenever A is a string"
              ],
              "hintByOption": {
                "0": "False && false returns false.",
                "1": "That describes logical OR (`||`).",
                "3": "Logical operators test truthiness of both operands."
              },
              "answer": 2,
              "why": "Logical AND (`&&`) returns true only if both conditions evaluate to true."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`let a = 20; a %= 6; console.log(a);`",
              "difficulty": "Medium",
              "options": [
                "3",
                "14",
                "26",
                "2"
              ],
              "hintByOption": {
                "0": "3 is the integer quotient of 20 / 6, not the remainder.",
                "1": "14 would be 20 - 6 (`-=`), not `%=`.",
                "2": "26 would be 20 + 6 (`+=`)."
              },
              "answer": 3,
              "why": "20 divided by 6 is 3 with remainder 2, so `a %= 6` assigns `2`."
            },
            {
              "q": "Spot the bug: `let x = 10; if (x = 5) { console.log(\"Equal\"); }` always logs `\"Equal\"`. Why?",
              "difficulty": "Challenge",
              "options": [
                "Because `=` is assignment (setting x to 5, which is truthy) instead of comparison `===`",
                "Because 10 equals 5 in JavaScript",
                "Because `if` needs a semicolon before `{`",
                "Because `let` variables cannot be compared"
              ],
              "hintByOption": {
                "1": "10 === 5 is false.",
                "2": "Never put a semicolon before the `if` `{ }` block.",
                "3": "All variables can be compared with `===`."
              },
              "answer": 0,
              "why": "Using single `=` inside `if (...)` assigns `5` to `x`; always use `===` to compare."
            }
          ]
        }
      ]
    },
    {
      "id": "u11l2",
      "lessonNumber": 2,
      "chapterNumber": 12,
      "title": "Conditionals, Loops & Functions",
      "summary": "if/else/else if, ternary ? :, switch-case-break-default, while/do-while/for loops, functions, arrows & built-ins.",
      "filmHref": "ch12/",
      "topics": [
        {
          "title": "1. Conditional Statements: if, else & else if",
          "explanation": "Conditional statements let your program make decisions and run different code blocks based on whether conditions evaluate to `true` or `false`. Chaining `if`, `else if`, and `else` handles multiple ranges cleanly.",
          "explanation_ar": "جمل الشرط (`Conditionals`) هي اللي بتخلي الكود يختار الطريق الصح حسب النتيجة: لو الشرط صح نفّذ `if`، ولو فيه شروط تانية جرب `else if`، ولو ولا شرط اتحقق نفّذ `else`.",
          "analogy": "Think of a traffic checkpoint: if your score is 85+ you enter the honors lane, else if 60+ you take the pass lane, else you take the review lane—each car takes only ONE matching lane.",
          "analogy_ar": "عامل زي بوابة المرور: لو درجتك 85+ بتدخل حارة الامتياز، غير كده لو 60+ تدخل حارة النجاح، غير كده خالص تدخل المراجعة—وكل طالب بيمشي في مسار واحد بس.",
          "commonMistake": "Ordering conditions from smallest to largest (`if (score >= 50)` before `if (score >= 85)`)—90 would match `>= 50` first and never reach `>= 85`!",
          "details": [
            {
              "heading": "if & else",
              "text": "An `if (condition) { ... }` block executes only when its condition is true. Adding `else { ... }` guarantees an alternate block runs whenever the condition is false."
            },
            {
              "heading": "Chaining else if",
              "text": "When checking multiple conditions (`else if (condition2)`), JavaScript evaluates top-to-bottom and stops as soon as the first true branch matches."
            }
          ],
          "points": [
            "`if (condition)`: Runs its `{ }` block only when `condition` is true.",
            "`else`: Fallback block executed when `if` is false.",
            "`else if`: Checks additional conditions in order, stopping at the first true match."
          ],
          "points_ar": [
            "`if (condition)`: بتنفذ الكود اللي جواها لو الشرط `true` بس.",
            "`else`: بتشتغل لو الشرط بتاع الـ `if` طلع `false`.",
            "`else if`: بتختبر شروط متتالية بالترتيب وبتقف عند أول شرط يتحقق."
          ],
          "syntax": "if (score >= 85) {\n  console.log(\"Excellent\");\n} else if (score >= 60) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Try again\");\n}",
          "code": {
            "html": "<p id=\"gradeOut\">Pending...</p>",
            "css": "",
            "js": "let temp = 32;\n// TODO: Write if (temp >= 30) -> \"Hot\", else if (temp >= 20) -> \"Warm\", else -> \"Cool\"",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Temperature Check",
            "prompt": "Write an `if / else if / else` on `temp = 32`: log `\"Hot\"` if `>= 30`, `\"Warm\"` if `>= 20`, else `\"Cool\"`.",
            "tasks": [
              "Use `if`, `else if`, and `else`",
              "Log `\"Hot\"` for `temp = 32`"
            ],
            "checks": [
              "Uses if / else if / else",
              "Logs \"Hot\""
            ],
            "hint": "let temp = 32; if (temp >= 30) console.log(\"Hot\"); else if (temp >= 20) console.log(\"Warm\"); else console.log(\"Cool\");",
            "solution": {
              "js": "let temp = 32;\nif (temp >= 30) {\n  console.log(\"Hot\");\n} else if (temp >= 20) {\n  console.log(\"Warm\");\n} else {\n  console.log(\"Cool\");\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which keyword checks additional conditions sequentially after an initial `if` statement?",
              "difficulty": "Easy",
              "options": [
                "else",
                "else if",
                "loop",
                "continue"
              ],
              "hintByOption": {
                "0": "else is a catch-all fallback with no condition.",
                "2": "loop is not a conditional keyword in JS.",
                "3": "continue skips one loop iteration."
              },
              "answer": 1,
              "why": "else if tests another condition when the previous if/else if conditions were false."
            },
            {
              "q": "In an `if / else if / else` chain, what happens once the first matching `else if` runs?",
              "difficulty": "Medium",
              "options": [
                "All conditions are re-checked backwards (applies to a different web development task)",
                "The else block still runs right after",
                "Remaining else if and else blocks are skipped",
                "The browser reloads"
              ],
              "hintByOption": {
                "0": "JavaScript always moves forward out of the chain.",
                "1": "Only one branch in an if/else if/else chain executes.",
                "3": "Conditionals do not reload pages."
              },
              "answer": 2,
              "why": "Once one branch matches, the rest of the conditional chain is skipped."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`let score = 55;`\n`if (score >= 60) { console.log(\"Pass\"); } else { console.log(\"Failed\"); }`",
              "difficulty": "Easy",
              "options": [
                "\"Pass\"",
                "undefined",
                "55",
                "\"Failed\""
              ],
              "hintByOption": {
                "0": "55 >= 60 is false.",
                "1": "The else block executes cleanly.",
                "2": "console.log prints the string inside the matching branch, not score."
              },
              "answer": 3,
              "why": "Since 55 >= 60 is false, the else branch runs and logs \"Failed\"."
            },
            {
              "q": "Spot the bug: for `score = 92`, why does `if (score >= 50) msg=\"Pass\"; else if (score >= 85) msg=\"Honor\";` set `\"Pass\"` instead of `\"Honor\"`?",
              "difficulty": "Challenge",
              "options": [
                "Because `92 >= 50` matched first, skipping `else if (score >= 85)`—check the highest threshold first!",
                "Because `>=` does not work on numbers",
                "Because `else if` is missing a semicolon",
                "Because `msg` needs `const`"
              ],
              "hintByOption": {
                "1": "`>=` works normally on numbers.",
                "2": "Missing semicolons would not make the wrong branch run.",
                "3": "Using const inside branches wouldn’t fix the condition order."
              },
              "answer": 0,
              "why": "Always put the strictest/highest threshold (`>= 85`) before lower thresholds (`>= 50`)."
            }
          ]
        },
        {
          "title": "2. Ternary Operator (? :)",
          "explanation": "The ternary operator (`? :`) is a compact one-line shorthand for `if...else`. Because it is an expression that returns a value directly, it is ideal for assigning variables or inserting into template literals.",
          "explanation_ar": "المعامل الثلاثي (`Ternary Operator`) هو اختصار شيك لـ `if...else` في سطر واحد بس: بتكتب الشرط، وبعده `?` النتيجة لو صح، وبعده `:` النتيجة لو غلط.",
          "analogy": "Think of a coin-flip label machine: ask one quick yes/no question (`marks >= 40`), and it immediately stamps either `\"pass\"` or `\"fail\"` onto your variable.",
          "analogy_ar": "زي سؤال سريع إجابته آه أو لأ: تسأل `marks >= 40`؟ لو آه يطبع `\"pass\"`، لو لأ يطبع `\"fail\"` في لحظتها.",
          "commonMistake": "Nesting 3 or 4 ternary operators inside each other—that makes code unreadable; use `if / else if` or `switch` for multiple branches.",
          "details": [
            {
              "heading": "Three Parts of ? :",
              "text": "Syntax is `condition ? expr1 : expr2`. `condition` evaluates to true or false; `expr1` returns when true, and `expr2` returns when false."
            },
            {
              "heading": "Expression vs. Statement",
              "text": "Unlike an `if` statement, a ternary expression produces a value you can store directly (`let status = age >= 18 ? \"Adult\" : \"Minor\";`)."
            }
          ],
          "points": [
            "Syntax: `condition ? expressionIfTrue : expressionIfFalse`.",
            "Evaluates `condition` and returns `expr1` if true or `expr2` if false.",
            "Great for short assignments and `${...}` template strings."
          ],
          "points_ar": [
            "الصيغة: `condition ? trueValue : falseValue`.",
            "بيختبر الشرط: لو `true` يرجّع القيمة الأولى، ولو `false` يرجّع القيمة التانية.",
            "ممتاز في التعيين السريع أو جوه `${...}` في النصوص."
          ],
          "syntax": "let marks = 75;\nlet result = (marks >= 40) ? \"pass\" : \"fail\";\nconsole.log(`You ${result} the exam.`);",
          "code": {
            "html": "<p id=\"badge\">Status</p>",
            "css": "",
            "js": "const age = 19;\n// TODO: Use ternary ? : to assign \"Adult\" (>= 18) or \"Minor\" to role, then console.log(role)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 2 Practical · Ternary Shorthand",
            "prompt": "Use a ternary operator `? :` on `age = 19` to assign `\"Adult\"` (`>= 18`) or `\"Minor\"` to `role`, then log `role`.",
            "tasks": [
              "Use `? :` ternary expression",
              "Log `\"Adult\"`"
            ],
            "checks": [
              "Uses ? : ternary",
              "Logs \"Adult\""
            ],
            "hint": "const age = 19; const role = age >= 18 ? \"Adult\" : \"Minor\"; console.log(role);",
            "solution": {
              "js": "const age = 19;\nconst role = age >= 18 ? \"Adult\" : \"Minor\";\nconsole.log(role);"
            }
          },
          "theoryQuestions": [
            {
              "q": "How many parts (operands) does the ternary operator `condition ? a : b` take?",
              "difficulty": "Easy",
              "options": [
                "Two",
                "Three (condition, true expression, false expression)",
                "Four (applies to a different web development task)",
                "One"
              ],
              "hintByOption": {
                "0": "Binary operators take two; \"ternary\" means three.",
                "2": "There are only three parts separated by `?` and `:`.",
                "3": "Unary operators like `!` take one."
              },
              "answer": 1,
              "why": "\"Ternary\" means three: condition, value when true, and value when false."
            },
            {
              "q": "When should you prefer `if / else if / else` over a ternary operator?",
              "difficulty": "Medium",
              "options": [
                "Never—ternaries replace all loops too",
                "Whenever you want to return a single string (applies to a different web development task)",
                "When you have multiple conditions or multi-line statements to run",
                "Only when using var"
              ],
              "hintByOption": {
                "0": "Ternary is a conditional expression, not a loop.",
                "1": "Short two-way value picks are where ternary shines.",
                "3": "Ternary works identically with let, const, and var."
              },
              "answer": 2,
              "why": "Multi-branch logic and multi-line code blocks stay much cleaner in `if / else if / else`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`let score = 75;`\n`let res = score >= 60 ? \"Pass\" : \"Fail\";`\n`console.log(res);`",
              "difficulty": "Easy",
              "options": [
                "\"Fail\"",
                "true",
                "75",
                "\"Pass\""
              ],
              "hintByOption": {
                "0": "75 >= 60 is true, not false.",
                "1": "The condition evaluates to true, so the first string \"Pass\" is returned.",
                "2": "The ternary returns \"Pass\" or \"Fail\", not score."
              },
              "answer": 3,
              "why": "Because 75 >= 60 is true, the ternary returns `\"Pass\"`."
            },
            {
              "q": "Fill in the missing symbol:\n`let tag = isVip ___ \"Gold\" : \"Standard\";`",
              "difficulty": "Easy",
              "options": [
                "?",
                "===",
                "&&",
                "=>"
              ],
              "hintByOption": {
                "1": "`===` is strict equality comparison.",
                "2": "`&&` is logical AND, not ternary.",
                "3": "`=>` defines arrow functions."
              },
              "answer": 0,
              "why": "The ternary operator uses `?` after the condition and `:` between the two outcomes."
            }
          ]
        },
        {
          "title": "3. Switch Statement (switch, case, break, default)",
          "explanation": "When you want to compare a single expression against many exact values, `switch` is cleaner and easier to scan than a long `else if` ladder.",
          "explanation_ar": "لما تكون بتقارن متغير واحد بقيم محددة كتير (زي أيام الأسبوع أو أسماء ألعاب)، جملة `switch` بتكون أنضف وأرتب من سلسلة `else if` الطويلة.",
          "analogy": "Think of a hotel keycard elevator: you insert your floor number once (`switch(floor)`), the elevator jumps straight to that matching `case`, stops with `break`, or goes to the lobby (`default`) if the floor is invalid.",
          "analogy_ar": "زي الأسانسير: بتدوس على رقم الدور مرة واحدة (`switch`)، بينزلك عند الـ `case` المطابقة ويقف بالـ `break`، ولو الدور مش موجود ينزلك اللوبي (`default`).",
          "commonMistake": "Forgetting `break;` at the end of a `case`—execution \"falls through\" and runs the next case block too!",
          "details": [
            {
              "heading": "How switch Works",
              "text": "`switch(expression)` evaluates the expression once and compares it strictly (`===`) against each `case` value until a match is found."
            },
            {
              "heading": "break & default",
              "text": "`break;` exits the `switch` block cleanly after the matched code runs. `default:` runs when none of the cases match."
            }
          ],
          "points": [
            "`switch (expr)`: Evaluates `expr` once and compares against each `case`.",
            "`break;`: Stops fall-through into following cases.",
            "`default:`: Runs when no `case` matches."
          ],
          "points_ar": [
            "`switch (expr)`: بتحسب القيمة مرة واحدة وتقارنها مع كل `case`.",
            "`break;`: ضرورية عشان تخرج من الـ `switch` ومينفذش الحالات اللي بعدها.",
            "`default:`: بتشتغل لو مفيش ولا `case` اتطابقت مع القيمة."
          ],
          "syntax": "switch (game) {\n  case \"throwball\":\n    console.log(\"Throwball\");\n    break;\n  case \"football\":\n    console.log(\"I love football!\");\n    break;\n  default:\n    console.log(\"Other game\");\n}",
          "code": {
            "html": "<p id=\"swOut\">Sport</p>",
            "css": "",
            "js": "const day = \"Fri\";\n// TODO: Write switch(day) with cases \"Mon\", \"Fri\" (log \"Weekend!\" + break), and default",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 3 Practical · Switch Day Picker",
            "prompt": "Write a `switch` on `day = \"Fri\"` with cases `\"Mon\"`, `\"Fri\"` (logging `\"Weekend!\"` + `break`), and `default`.",
            "tasks": [
              "Use `switch`, `case`, `break`, and `default`",
              "Log `\"Weekend!\"`"
            ],
            "checks": [
              "Uses switch/case/break/default",
              "Logs \"Weekend!\""
            ],
            "hint": "switch (day) { case \"Mon\": ... break; case \"Fri\": console.log(\"Weekend!\"); break; default: ... }",
            "solution": {
              "js": "const day = \"Fri\";\nswitch (day) {\n  case \"Mon\":\n    console.log(\"Workday\");\n    break;\n  case \"Fri\":\n    console.log(\"Weekend!\");\n    break;\n  default:\n    console.log(\"Regular day\");\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why is `break;` placed at the end of a `case` inside a `switch` statement?",
              "difficulty": "Easy",
              "options": [
                "To repeat the same case forever",
                "To exit the switch immediately so subsequent cases do not run",
                "To convert numbers into strings",
                "To jump back to line 1 of the file (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "switch is a conditional selector, not a loop.",
                "2": "break does not perform type conversion.",
                "3": "break only exits the enclosing switch or loop."
              },
              "answer": 1,
              "why": "Without `break;`, execution falls through into the next `case` block."
            },
            {
              "q": "What happens in a `switch` statement when NO `case` matches the expression?",
              "difficulty": "Easy",
              "options": [
                "The program crashes with a SyntaxError (applies to a different web development task)",
                "It loops indefinitely",
                "The `default` block executes (if provided)",
                "It runs the first case anyway"
              ],
              "hintByOption": {
                "0": "No error is thrown if no case matches.",
                "1": "switch never loops.",
                "3": "Unmatched cases are skipped."
              },
              "answer": 2,
              "why": "`default` acts as the fallback branch when none of the `case` labels match."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Spot the bug: what does this print if `let x = 1;`?\n`switch (x) { case 1: console.log(\"One\"); case 2: console.log(\"Two\"); break; }`",
              "difficulty": "Challenge",
              "options": [
                "\"One\" only (applies to a different web development task)",
                "\"Two\" only",
                "Nothing",
                "Both \"One\" AND \"Two\" (because case 1 is missing break!)"
              ],
              "hintByOption": {
                "0": "Because case 1 lacks `break;`, execution falls through into case 2!",
                "1": "case 1 matches first and prints \"One\".",
                "2": "x === 1 matches case 1."
              },
              "answer": 3,
              "why": "Missing `break;` after `case 1` causes fall-through, running `case 2` as well."
            },
            {
              "q": "What does `switch (\"cricket\")` log when `\"cricket\"` has `console.log(\"Cricket fan!\"); break;`?",
              "difficulty": "Easy",
              "options": [
                "\"Cricket fan!\"",
                "\"Throwball\"",
                "\"Other games\"",
                "undefined"
              ],
              "hintByOption": {
                "1": "throwball does not match \"cricket\".",
                "2": "default only runs if no case matches.",
                "3": "The matching case logs \"Cricket fan!\"."
              },
              "answer": 0,
              "why": "switch matches case `\"cricket\"`, logs `\"Cricket fan!\"`, and stops at `break;`."
            }
          ]
        },
        {
          "title": "4. While & Do...While Loops",
          "explanation": "Loops automate repetitive tasks until a stopping condition becomes false. JavaScript’s `while` and `do...while` loops differ in whether they test the condition before or after running the loop body.",
          "explanation_ar": "الـ `Loops` بتكرر نفس الكود لحد ما شرط التوقف يتحقق. الفرق الأساسي بين `while` و`do...while`: الـ `while` بتسأل الأول قبل ما تشتغل، أما `do...while` بتنفذ مرة واحدة على الأقل وبعدين تسأل.",
          "analogy": "`while` is checking if a pool has water BEFORE jumping in; `do...while` is jumping in once FIRST and checking after.",
          "analogy_ar": "`while` زي ما تتأكد إن فيه ميه في البسين قبل ما تنط، أما `do...while` بتنط أول مرة وبعدين تتأكد لو هتكمل ولا لأ.",
          "commonMistake": "Forgetting to increment or decrement the counter (`i++` / `n--`) inside a `while` loop—creating an infinite loop that freezes the browser tab!",
          "details": [
            {
              "heading": "Pre-Test while Loop",
              "text": "`while (condition) { ... }` checks `condition` BEFORE every iteration. If `condition` is false on the very first check, the body executes zero times."
            },
            {
              "heading": "Post-Test do...while Loop",
              "text": "`do { ... } while (condition);` runs the code block once first, then evaluates `condition`—guaranteeing at least one run even when `condition` starts false."
            }
          ],
          "points": [
            "`while`: Pre-test loop — may run 0 times if condition starts false.",
            "`do...while`: Post-test loop — ALWAYS runs at least ONCE.",
            "Always update your counter variable inside the loop to reach the exit condition."
          ],
          "points_ar": [
            "`while`: بتختبر الشرط الأول—ممكن متشتغلش ولا مرة لو الشرط غلط من البداية.",
            "`do...while`: بتنفذ الكود مرة واحدة الأول وبعدين تختبر الشرط—مضمون تشتغل مرة على الأقل.",
            "اوعى تنسى تحدّث العداد (`i++` أو `n--`) عشان متدخلش في `Infinite Loop`."
          ],
          "syntax": "let i = 0;\nwhile (i < 5) { console.log(i); i++; }\n\nlet j = 10;\ndo { console.log(j); j++; } while (j < 5); // Runs once!",
          "code": {
            "html": "<p>Check Console Output for while countdown.</p>",
            "css": "",
            "js": "let n = 3;\n// TODO: Write a while loop that logs 3, 2, 1 and decrements n--",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 4 Practical · Countdown with while",
            "prompt": "Use a `while` loop starting at `let n = 3` that logs `n` down to `1` (`3`, `2`, `1`), decrementing with `n--`.",
            "tasks": [
              "Use a `while` loop",
              "Log `3`, `2`, and `1`"
            ],
            "checks": [
              "Uses while loop",
              "Logs 3, 2, 1"
            ],
            "hint": "let n = 3; while (n >= 1) { console.log(n); n--; }",
            "solution": {
              "js": "let n = 3;\nwhile (n >= 1) {\n  console.log(n);\n  n--;\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which loop executes its code block AT LEAST ONCE even if the condition is initially false?",
              "difficulty": "Easy",
              "options": [
                "while",
                "do...while",
                "for",
                "forEach (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "while checks its condition before entering the body.",
                "2": "for checks its condition before each pass.",
                "3": "forEach skips empty arrays (0 runs)."
              },
              "answer": 1,
              "why": "do...while executes the body first and tests the condition at the bottom."
            },
            {
              "q": "What causes an infinite loop in a `while` statement?",
              "difficulty": "Medium",
              "options": [
                "Using console.log inside the loop (applies to a different web development task)",
                "Using `let` instead of `var`",
                "Forgetting to update the condition variable so the condition stays true forever",
                "Running fewer than 5 iterations"
              ],
              "hintByOption": {
                "0": "console.log prints normally and does not trap the loop.",
                "1": "let and var both work in loops.",
                "3": "Finite counts terminate cleanly."
              },
              "answer": 2,
              "why": "If the loop variable never changes toward making the condition false, the loop never exits."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`let i = 3;`\n`while (i < 3) { console.log(i); i++; }`",
              "difficulty": "Easy",
              "options": [
                "0, 1, 2",
                "3",
                "Infinite loop",
                "Nothing"
              ],
              "hintByOption": {
                "0": "i starts at 3, not 0.",
                "1": "while checks 3 < 3 before entering—unlike do...while.",
                "2": "Since the condition is immediately false, the loop exits right away."
              },
              "answer": 3,
              "why": "Because `3 < 3` is false at the start, the `while` loop never executes."
            },
            {
              "q": "Predict the output:\n`let k = 10;`\n`do { console.log(k); k++; } while (k < 5);`",
              "difficulty": "Medium",
              "options": [
                "10",
                "Nothing",
                "10, 11, 12",
                "5"
              ],
              "hintByOption": {
                "1": "do...while always runs the body once before checking `k < 5`.",
                "2": "After logging 10, k becomes 11 and `11 < 5` is false, so it stops.",
                "3": "k starts at 10, not 5."
              },
              "answer": 0,
              "why": "The `do` block logs `10`, increments `k` to `11`, checks `11 < 5` (false), and stops."
            }
          ]
        },
        {
          "title": "5. For Loop, break & continue",
          "explanation": "A `for` loop packs initialization, condition, and step increment into one compact header. Inside any loop, `break` exits completely while `continue` skips just one iteration.",
          "explanation_ar": "الـ `for` loop بتجمع البداية والشرط والزيادة في سطر واحد منظم. وجوه أي لووب، كلمة `break` بتوقّف اللووب خالص وتخرج منه، أما `continue` بتعدّي اللفة الحالية بس وتكمّل اللي بعدها.",
          "analogy": "Imagine skipping tracks in a playlist: `continue` hits \"Next Song\" to skip one track you dislike, while `break` hits \"Stop\" and turns off the music player.",
          "analogy_ar": "زي ما بتسمع أغاني: `continue` بتعمل \"تخطي\" للأغنية دي وتسمع اللي بعدها، أما `break` بتدوس \"إيقاف\" وتقفل المشغل خالص.",
          "commonMistake": "Writing `<= 5` when iterating from `0` over a 5-item array (`0..4`)—that off-by-one bug accesses `arr[5]` which is `undefined`!",
          "details": [
            {
              "heading": "for (begin; condition; step)",
              "text": "`begin` (`let i = 0`) runs once before the loop starts. `condition` (`i < 5`) is checked before every pass. `step` (`i++`) runs after each iteration finishes."
            },
            {
              "heading": "break vs. continue",
              "text": "`break` exits the loop immediately (great when you found what you searched for). `continue` skips only the remainder of the current pass and jumps to the next step."
            }
          ],
          "points": [
            "`for (begin; condition; step)`: Initialization, pre-check condition, and post-step in one line.",
            "`break`: Exits the loop entirely.",
            "`continue`: Skips the current iteration and continues to the next one."
          ],
          "points_ar": [
            "`for (begin; condition; step)`: البداية بتتنفذ مرة، الشرط بيتفحص قبل كل لفة، والخطوة بعد كل لفة.",
            "`break`: بتخرج من اللووب فورًا ومبتكملش باقي اللفات.",
            "`continue`: بتتخطى اللفة دي بس وترجع للفة اللي بعدها."
          ],
          "syntax": "for (let i = 0; i < 6; i++) {\n  if (i === 2) continue; // skip 2\n  if (i === 5) break;    // stop at 5\n  console.log(i);        // 0, 1, 3, 4\n}",
          "code": {
            "html": "<p>Check Console Output for break and continue.</p>",
            "css": "",
            "js": "// TODO: Write for (let i = 1; i <= 6; i++) skipping 3 with continue and stopping at 6 with break",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 5 Practical · Skip & Stop",
            "prompt": "Write a `for` loop from `i = 1` to `6`: skip `i === 3` with `continue`, stop at `i === 6` with `break`, and log each kept number (`1, 2, 4, 5`).",
            "tasks": [
              "Use `for`, `continue`, and `break`",
              "Log `1`, `2`, `4`, `5` (skipping `3` and `6`)"
            ],
            "checks": [
              "Uses for + continue + break",
              "Logs 1,2,4,5 without 3 or 6"
            ],
            "hint": "for (let i = 1; i <= 6; i++) { if (i === 3) continue; if (i === 6) break; console.log(i); }",
            "solution": {
              "js": "for (let i = 1; i <= 6; i++) {\n  if (i === 3) continue;\n  if (i === 6) break;\n  console.log(i);\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "In `for (begin; condition; step)`, when does the `begin` statement execute?",
              "difficulty": "Easy",
              "options": [
                "After every single iteration",
                "Once before the loop starts",
                "Only when `break` is called",
                "Only when the condition is false"
              ],
              "hintByOption": {
                "0": "That is the `step` expression (e.g., `i++`).",
                "2": "`break` exits the loop immediately.",
                "3": "Initialization happens before the first condition check."
              },
              "answer": 1,
              "why": "The `begin` expression runs exactly once before the loop begins."
            },
            {
              "q": "What does `continue` do inside a `for` loop?",
              "difficulty": "Easy",
              "options": [
                "Exits the loop completely (applies to a different web development task)",
                "Restarts the browser",
                "Skips the current iteration and moves to the next step",
                "Deletes the loop counter"
              ],
              "hintByOption": {
                "0": "That is what `break` does.",
                "1": "Loop statements never restart browsers.",
                "3": "The step expression still updates the loop counter."
              },
              "answer": 2,
              "why": "continue skips only the rest of the current iteration and proceeds to the next step."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`for (let i = 0; i < 5; i++) { if (i === 2) continue; console.log(i); }`",
              "difficulty": "Medium",
              "options": [
                "0, 1, 2, 3, 4",
                "2",
                "1, 3, 5",
                "0, 1, 3, 4"
              ],
              "hintByOption": {
                "0": "2 is skipped by continue.",
                "1": "All values EXCEPT 2 are logged.",
                "2": "Only i === 2 is skipped, not 0 and 4."
              },
              "answer": 3,
              "why": "When i === 2, `continue` skips `console.log(i)`, printing `0, 1, 3, 4`."
            },
            {
              "q": "How many times does `for (let i = 0; i < 5; i++)` run?",
              "difficulty": "Easy",
              "options": [
                "5 times (i = 0, 1, 2, 3, 4)",
                "6 times",
                "0 times",
                "4 times"
              ],
              "hintByOption": {
                "1": "i < 5 stops before 5.",
                "2": "0 < 5 is true.",
                "3": "Count carefully: 0, 1, 2, 3, 4 is five numbers."
              },
              "answer": 0,
              "why": "Starting at 0 while `i < 5` executes 5 times (0 through 4)."
            }
          ]
        },
        {
          "title": "6. User-Defined Functions, Parameters, return & Arrow Functions",
          "explanation": "Functions package reusable logic under a name so you write a task once and call it anytime with different inputs. ES6 also introduced compact arrow functions (`=>`) alongside classic `function` declarations.",
          "explanation_ar": "الدالة (`Function`) هي بلوك كود بتكتبه مرة واحدة وتناديه في أي وقت ببيانات مختلفة. تقدر تعرفها بـ `function` أو `Function Expression` أو بالطريقة الحديثة المختصرة `Arrow Function` (`=>`).",
          "analogy": "A function is like a blender: parameters (`num1, num2`) are the empty slots on top, arguments (`3, 4`) are the actual fruits you drop in, and `return` pours out the finished smoothie.",
          "analogy_ar": "الدالة زي الخلاط: الـ `Parameters` هي فتحة الخلاط، الـ `Arguments` هي الفاكهة الحقيقية اللي بتحطها جواه، والـ `return` هي العصير اللي بيطلعلك في الآخر.",
          "commonMistake": "Logging inside a function instead of using `return`—then wondering why `let res = add(2, 3);` stores `undefined`!",
          "details": [
            {
              "heading": "Parameters, Arguments & return",
              "text": "Parameters are placeholder variables in `function add(a, b)`. Arguments are the real values passed in `add(3, 4)`. `return` sends the output back; omitting `return` returns `undefined`."
            },
            {
              "heading": "Expressions vs. Arrow Functions",
              "text": "A Function Expression assigns a function to a variable (`const mul = function(x, y) { return x * y; };`). An ES6 Arrow Function simplifies it (`const mul = (x, y) => x * y;`) with implicit return on single expressions."
            }
          ],
          "points": [
            "`Parameters vs. Arguments`: Placeholders in definition vs. actual values passed on call.",
            "`return`: Exits function and returns a value (implicit `undefined` if omitted).",
            "`Arrow Function (=>)`: Concise ES6 syntax (`const sq = n => n * n;`)."
          ],
          "points_ar": [
            "الـ `Parameters` vs `Arguments`: أسماء مؤقتة في التعريف مقابل القيم الحقيقية وقت الاستدعاء.",
            "`return`: بترجع الناتج للي نادى الدالة—ولو مكتبتهاش الدالة بترجع `undefined`.",
            "`Arrow Function (=>)`: صيغة ES6 مختصرة زي `const mul = (x, y) => x * y;`."
          ],
          "syntax": "function add(a, b) { return a + b; }\nconst mul = (x, y) => x * y;\nconsole.log(add(3, 4), mul(3, 4)); // 7, 12",
          "code": {
            "html": "<p id=\"fnRes\">Result</p>",
            "css": "",
            "js": "// TODO: Define arrow function area = (w, h) => w * h and console.log(area(5, 8))",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 6 Practical · Arrow Function & Return",
            "prompt": "Create an arrow function `area = (w, h) => w * h`, call `area(5, 8)`, and log the returned result (`40`).",
            "tasks": [
              "Define arrow function `area` with `=>`",
              "Log `area(5, 8)` (`40`)"
            ],
            "checks": [
              "Uses => arrow syntax",
              "Logs 40"
            ],
            "hint": "const area = (w, h) => w * h; console.log(area(5, 8));",
            "solution": {
              "js": "const area = (w, h) => w * h;\nconsole.log(area(5, 8));"
            }
          },
          "theoryQuestions": [
            {
              "q": "What does a JavaScript function return if it has NO `return` statement?",
              "difficulty": "Easy",
              "options": [
                "0",
                "undefined",
                "false (applies to a different web development task)",
                "null"
              ],
              "hintByOption": {
                "0": "Only math returning 0 produces 0.",
                "2": "false must be returned explicitly.",
                "3": "null must be returned explicitly."
              },
              "answer": 1,
              "why": "Functions without a return statement implicitly return `undefined`."
            },
            {
              "q": "Which syntax is a valid ES6 arrow function?",
              "difficulty": "Easy",
              "options": [
                "() -> {}",
                "[] => {}",
                "() => {}",
                "function => () {}"
              ],
              "hintByOption": {
                "0": "JavaScript uses `=>` (fat arrow), not `->`.",
                "1": "Parameters use parentheses `()`, not square brackets `[]`.",
                "3": "Arrow functions omit the `function` keyword."
              },
              "answer": 2,
              "why": "ES6 arrow functions use `(...) => ...`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const greet = name => `Hello, ${name}!`;`\n`console.log(greet(\"Alice\"));`",
              "difficulty": "Easy",
              "options": [
                "SyntaxError (applies to a different web development task)",
                "\"name\"",
                "undefined",
                "Hello, Alice!"
              ],
              "hintByOption": {
                "0": "Single-parameter arrow functions do not require parentheses around `name`.",
                "1": "Template literal `${name}` substitutes the passed argument \"Alice\".",
                "2": "Single-expression arrow functions return their value automatically."
              },
              "answer": 3,
              "why": "The arrow function interpolates \"Alice\" and returns `\"Hello, Alice!\"`."
            },
            {
              "q": "Spot the bug:\n`function add(a, b) { a + b; }`\n`console.log(add(2, 3));` prints `undefined` instead of `5`. Why?",
              "difficulty": "Medium",
              "options": [
                "Because `return` is missing before `a + b`",
                "Because `a` and `b` must be strings",
                "Because function declarations cannot add numbers",
                "Because `console.log` cannot call functions"
              ],
              "hintByOption": {
                "1": "Numbers add cleanly with `+`.",
                "2": "Functions can compute any math.",
                "3": "Passing function return values to console.log is standard."
              },
              "answer": 0,
              "why": "Regular `{ ... }` function blocks need an explicit `return a + b;` statement."
            }
          ]
        },
        {
          "title": "7. Function Scope (Global vs. Local)",
          "explanation": "Scope controls where variables live and which parts of your code can read or modify them. Understanding Global vs. Local scope keeps independent functions from accidentally overwriting each other’s data.",
          "explanation_ar": "الـ `Scope` هو النطاق اللي المتغير بيكون متشاف وشغال فيه. المتغير اللي بره الدوال بيكون `Global` الكل شايفه، أما اللي جوه الدالة بيكون `Local` خاص بيها ومحدش يقدر يوصله من بره.",
          "analogy": "Global variables are like a school loudspeaker announcement everyone hears; local variables inside a function are like private notes inside one classroom.",
          "analogy_ar": "المتغير الـ `Global` زي إذاعة المدرسة الكل سامعها، أما المتغير الـ `Local` زي ورقة مذاكرة جوه فصل معين محدش بره الفصل يشوفها.",
          "commonMistake": "Assigning to a variable name without `let`/`const` inside a function—in non-strict mode that silently creates an accidental global variable!",
          "details": [
            {
              "heading": "Global Scope",
              "text": "Variables declared at the top level outside any function or `{ }` block belong to Global Scope and can be read anywhere in the script."
            },
            {
              "heading": "Local Scope",
              "text": "Variables declared inside a function exist only while that function runs and cannot be accessed from outside—preventing name collisions across functions."
            }
          ],
          "points": [
            "`Global Scope`: Declared outside functions — accessible everywhere.",
            "`Local Scope`: Declared inside a function — accessible ONLY inside that function."
          ],
          "points_ar": [
            "النطاق العام (`Global Scope`): متعرف بره الدوال ومتشاف في الكود كله.",
            "النطاق المحلي (`Local Scope`): متعرف جوه الدالة ومش متاح غير جواها بس."
          ],
          "syntax": "const appName = \"WE Portal\"; // Global scope\nfunction show() {\n  const secret = 123;        // Local scope only\n  console.log(appName, secret);\n}",
          "code": {
            "html": "<p>Check Console Output for Global vs Local scope.</p>",
            "css": "",
            "js": "const course = \"JS\";\n// TODO: Create function showCourse() with local const unit = 11, log both, and call showCourse()",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 7 Practical · Scope Isolation",
            "prompt": "Declare a global `const course = \"JS\"`, write a function `showCourse()` with a local variable `const unit = 11`, and log both inside `showCourse()`.",
            "tasks": [
              "Declare global `course`",
              "Declare local `unit = 11` inside `showCourse`",
              "Call `showCourse()` to log `\"JS 11\"`"
            ],
            "checks": [
              "Defines showCourse()",
              "Logs JS and 11"
            ],
            "hint": "const course = \"JS\"; function showCourse() { const unit = 11; console.log(course, unit); } showCourse();",
            "solution": {
              "js": "const course = \"JS\";\nfunction showCourse() {\n  const unit = 11;\n  console.log(course, unit);\n}\nshowCourse();"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is the scope of a variable declared inside a JavaScript function?",
              "difficulty": "Easy",
              "options": [
                "Global across the whole page",
                "Local to that function only",
                "Shared with CSS files",
                "Saved permanently on disk"
              ],
              "hintByOption": {
                "0": "Only variables declared outside functions are global.",
                "2": "JS variables are not shared with CSS.",
                "3": "Memory variables clear when the page closes."
              },
              "answer": 1,
              "why": "Variables declared inside a function have local scope and cannot be read from outside."
            },
            {
              "q": "Why is keeping variables in Local Scope a good programming practice?",
              "difficulty": "Medium",
              "options": [
                "It disables the DevTools Console",
                "It makes functions run without parameters (applies to a different web development task)",
                "It prevents functions from accidentally overwriting each other’s variable names",
                "It converts strings into numbers"
              ],
              "hintByOption": {
                "0": "Console debugging works normally.",
                "1": "Parameters are still used for passing inputs.",
                "3": "Scope controls visibility, not data types."
              },
              "answer": 2,
              "why": "Local scope isolates function data so variables do not collide across your program."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the result:\n`function test() { let secret = 42; }`\n`test();`\n`console.log(secret);`",
              "difficulty": "Medium",
              "options": [
                "42",
                "undefined (applies to a different web development task)",
                "0",
                "ReferenceError: secret is not defined"
              ],
              "hintByOption": {
                "0": "`secret` is local to `test()` and invisible outside.",
                "1": "Accessing an undeclared outer identifier throws a ReferenceError.",
                "2": "It throws an error instead of printing 0."
              },
              "answer": 3,
              "why": "Because `secret` is local to `test()`, referencing it outside throws a ReferenceError."
            },
            {
              "q": "Predict the output:\n`const msg = \"Global\";`\n`function print() { const msg = \"Local\"; console.log(msg); }`\n`print();`",
              "difficulty": "Challenge",
              "options": [
                "\"Local\"",
                "\"Global\"",
                "SyntaxError",
                "undefined"
              ],
              "hintByOption": {
                "1": "The inner local variable shadows the outer global one inside `print()`.",
                "2": "Declaring a variable with the same name in an inner scope is completely valid.",
                "3": "msg inside print() is initialized to \"Local\"."
              },
              "answer": 0,
              "why": "Inside `print()`, the local `msg` takes precedence over the outer global `msg`."
            }
          ]
        },
        {
          "title": "8. Built-in Math, Conversion & Dialog Functions",
          "explanation": "JavaScript includes core built-in functions and the `Math` object so you can round decimals, generate random numbers, convert text into numbers, and interact with users without reinventing math helpers.",
          "explanation_ar": "الجافاسكربت جاهزة بدوال مبنية جواها: مكتبة `Math` للتقريب والأرقام العشوائية، ودوال تحويل النصوص لأرقام زي `parseInt()` و`parseFloat()`، مع `alert()` و`prompt()` و`console.log()`.",
          "analogy": "Think of built-in functions like a Swiss Army knife built into the language—you already have a ruler (`Math.round`), random dice (`Math.random`), and unit converters (`parseFloat`) ready to use.",
          "analogy_ar": "الدوال الجاهزة عاملة زي شنطة عدة مدمجة في اللغة—فيها مسطرة للتقريب (`Math.round`) وزهر عشوائي (`Math.random`) ومحولات (`parseFloat`) جاهزين للشغل.",
          "commonMistake": "Thinking `Math.random()` returns whole numbers like `1..10`—it returns a decimal from `0` (inclusive) to `< 1`; multiply and `Math.floor()` to get integers.",
          "details": [
            {
              "heading": "Math Methods",
              "text": "`Math.abs(x)` gives positive distance; `Math.ceil(x)` always rounds up; `Math.floor(x)` always rounds down; `Math.round(x)` rounds to nearest; `Math.random()` gives `[0, 1)`; `Math.max()` / `Math.min()` find extremes."
            },
            {
              "heading": "Type Conversion & Browser Dialogs",
              "text": "`parseInt(\"42px\")` extracts integer `42`, `parseFloat(\"3.5\")` extracts decimals, `Number()` / `String()` convert types, while `console.log()`, `alert()`, and `prompt()` handle output and user input."
            }
          ],
          "points": [
            "`Math`: `abs`, `ceil` (up), `floor` (down), `round` (nearest), `random` (`0..<1`), `max`, `min`.",
            "`Conversion`: `parseInt()`, `parseFloat()`, `Number()`, `String()`.",
            "`Dialogs & Logs`: `console.log()`, `alert()`, `prompt()`."
          ],
          "points_ar": [
            "مكتبة `Math`: `abs` للقيمة المطلقة، `ceil` تقريب لأعلى، `floor` تقريب لأسفل، `round` لأقرب عدد صحيح، `random` عشوائي، و`max`/`min`.",
            "تحويل الأنواع: `parseInt()` لعدد صحيح، `parseFloat()` لعدد عشري، و`Number()` / `String()`.",
            "الرسائل: `console.log()` في الـ Console، و`alert()` تنبيه، و`prompt()` لأخذ إدخال من المستخدم."
          ],
          "syntax": "Math.floor(4.9)    // 4\nMath.ceil(4.1)     // 5\nparseInt(\"25px\")   // 25\nparseFloat(\"9.75\") // 9.75",
          "code": {
            "html": "<p>Check Console Output for Math & conversions.</p>",
            "css": "",
            "js": "const raw = \"14.8\";\n// TODO: Parse raw with parseFloat(), round UP with Math.ceil(), and console.log the result (15)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 8 Practical · Math & Parsing",
            "prompt": "Parse `\"14.8\"` with `parseFloat()`, round it up with `Math.ceil()`, and log the result (`15`).",
            "tasks": [
              "Use `parseFloat()` and `Math.ceil()`",
              "Log `15`"
            ],
            "checks": [
              "Uses parseFloat & Math.ceil",
              "Logs 15"
            ],
            "hint": "console.log(Math.ceil(parseFloat(\"14.8\")));",
            "solution": {
              "js": "const num = Math.ceil(parseFloat(\"14.8\"));\nconsole.log(num);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which `Math` method ALWAYS rounds a decimal DOWN to the nearest whole integer?",
              "difficulty": "Easy",
              "options": [
                "Math.ceil()",
                "Math.floor()",
                "Math.random()",
                "Math.abs()"
              ],
              "hintByOption": {
                "0": "Math.ceil() rounds UP.",
                "2": "Math.random() generates a random decimal between 0 and 1.",
                "3": "Math.abs() returns the positive absolute value."
              },
              "answer": 1,
              "why": "`Math.floor(4.9)` rounds down to `4`."
            },
            {
              "q": "What range of numbers does `Math.random()` return?",
              "difficulty": "Medium",
              "options": [
                "Integers from 1 to 100",
                "Negative and positive integers (applies to a different web development task)",
                "From 0 (inclusive) up to 1 (exclusive)",
                "Only 0 or 1"
              ],
              "hintByOption": {
                "0": "To get 1..100 you must multiply and floor.",
                "1": "Math.random() never returns negative numbers.",
                "3": "It returns floating-point decimals like 0.4829."
              },
              "answer": 2,
              "why": "Math.random() returns a floating-point number in `[0, 1)`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`console.log(Math.floor(4.9), Math.ceil(4.1));`",
              "difficulty": "Easy",
              "options": [
                "5 4",
                "5 5",
                "4.9 4.1",
                "4 5"
              ],
              "hintByOption": {
                "0": "floor rounds down (4), ceil rounds up (5).",
                "1": "floor(4.9) is 4, not 5.",
                "2": "Both return integers."
              },
              "answer": 3,
              "why": "Math.floor(4.9) is `4` and Math.ceil(4.1) is `5`."
            },
            {
              "q": "What does `parseInt(\"25px\") + 5` evaluate to?",
              "difficulty": "Medium",
              "options": [
                "30",
                "NaN",
                "\"25px5\"",
                "25"
              ],
              "hintByOption": {
                "1": "parseInt reads leading digits until it hits \"px\".",
                "2": "parseInt parses the leading number 25 before adding 5.",
                "3": "Don’t forget `+ 5`!"
              },
              "answer": 0,
              "why": "parseInt(\"25px\") extracts `25`, and `25 + 5` equals `30`."
            }
          ]
        },
        {
          "title": "9. Built-in String & Date Functions",
          "explanation": "Strings and `Date` objects include essential built-in helpers for measuring text, searching substrings, changing case, joining strings with `concat()`, and reading calendar dates.",
          "explanation_ar": "النصوص (`String`) والتواريخ (`Date`) في الجافاسكربت ليهم دوال جاهزة مهمة: تعرف طول النص أو تحوّله حروف كبيرة وصغيرة أو تدمجهم بـ `concat()`، وكمان تجيب السنة والشهر واليوم بدقة.",
          "analogy": "String methods are like text-editor tools (trim spaces, highlight, find word position), while `new Date()` is a digital calendar that starts counting months at `0` for January.",
          "analogy_ar": "دوال النصوص زي أدوات الوورد (تقص المسافات أو تدور على كلمة)، أما `new Date()` فده تقويم رقمي بس خليك فاكر إنه بيعد الشهور من `0` (يناير = 0).",
          "commonMistake": "Expecting `new Date().getMonth()` to return `1` for January—JavaScript months are `0`-indexed (`0` = Jan, `5` = June, `11` = Dec)!",
          "details": [
            {
              "heading": "String Helpers & concat()",
              "text": "Use `.length`, `.toUpperCase()`, `.toLowerCase()`, `.indexOf(sub, from)`, `.substring(start, end)`, `.trim()`, and `.concat(str2)` to inspect, clean, slice, and combine strings."
            },
            {
              "heading": "Date Methods",
              "text": "`const d = new Date();` gives current time. Call `.getFullYear()` (4-digit year), `.getMonth()` (`0–11`), `.getDate()` (day `1–31`), `.getDay()` (weekday `0=Sun..6=Sat`), or `Date.now()` (ms since Jan 1, 1970)."
            }
          ],
          "points": [
            "`String`: `.length`, `.toUpperCase()`, `.toLowerCase()`, `.indexOf()`, `.substring()`, `.trim()`, `.concat()`.",
            "`Date`: `new Date()`, `getFullYear()`, `getMonth()` (`0–11`), `getDate()` (`1–31`), `getDay()` (`0–6`)."
          ],
          "points_ar": [
            "دوال النصوص: `.length` للطول، `toUpperCase()`/`toLowerCase()`، `indexOf()`، `substring()`، `trim()`، و`concat()`.",
            "دوال التاريخ: `getFullYear()` للسنة، `getMonth()` (`0-11`)، `getDate()` (`1-31`)، و`getDay()` لليوم في الأسبوع (`0`=الأحد)."
          ],
          "syntax": "const txt = \"Hello World\";\ntxt.indexOf(\"World\")       // 6\ntxt.substring(6, 11)     // \"World\"\n\"Hi \".concat(\"Asmaa\")     // \"Hi Asmaa\"\nnew Date().getFullYear() // e.g. 2026",
          "code": {
            "html": "<p>Check Console Output for String & Date helpers.</p>",
            "css": "",
            "js": "const s = \"  JavaScript  \";\n// TODO: Trim s, convert to uppercase, extract \"JAVA\" with substring(0, 4), and log it with new Date().getFullYear()",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 9 Practical · String Extract & Year",
            "prompt": "Given `const s = \"  JavaScript  \";`, use `.trim()`, `.toUpperCase()`, and `.substring(0, 4)` to log `\"JAVA\"` plus `new Date().getFullYear()`.",
            "tasks": [
              "Use `.trim()` and `.toUpperCase()` / `.substring()`",
              "Log `\"JAVA\"` and current year via `getFullYear()`"
            ],
            "checks": [
              "Uses trim & getFullYear",
              "Logs \"JAVA\"",
              "Logs 4-digit year"
            ],
            "hint": "const s = \"  JavaScript  \"; console.log(s.trim().toUpperCase().substring(0, 4), new Date().getFullYear());",
            "solution": {
              "js": "const s = \"  JavaScript  \";\nconsole.log(s.trim().toUpperCase().substring(0, 4));\nconsole.log(new Date().getFullYear());"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why does `new Date().getMonth()` return `5` for the month of June?",
              "difficulty": "Medium",
              "options": [
                "Because June has 5 weeks",
                "Because JavaScript months are 0-indexed (0 = January, 5 = June)",
                "Because getMonth() counts backwards from December (applies to a different web development task)",
                "It is a typo in Chrome"
              ],
              "hintByOption": {
                "0": "Week count is unrelated.",
                "2": "It counts forward starting at 0 for January.",
                "3": "This is part of the official ECMAScript Date specification."
              },
              "answer": 1,
              "why": "Date.getMonth() is 0-indexed: January is 0 and June is 5."
            },
            {
              "q": "Which `Date` method returns the day of the week (`0` for Sunday through `6` for Saturday)?",
              "difficulty": "Medium",
              "options": [
                "getDate()",
                "getFullYear()",
                "getDay()",
                "getMonth()"
              ],
              "hintByOption": {
                "0": "getDate() returns the day of the month (1-31).",
                "1": "getFullYear() returns the 4-digit year.",
                "3": "getMonth() returns the month (0-11)."
              },
              "answer": 2,
              "why": "getDay() returns the weekday index (0 = Sunday to 6 = Saturday)."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`console.log(\"Hello\".substring(1, 3));`",
              "difficulty": "Medium",
              "options": [
                "\"Hel\"",
                "\"llo\"",
                "\"He\"",
                "\"el\""
              ],
              "hintByOption": {
                "0": "\"Hel\" would be substring(0, 3).",
                "1": "\"llo\" would be substring(2).",
                "2": "\"He\" would be substring(0, 2)."
              },
              "answer": 3,
              "why": "substring(1, 3) starts at index 1 (\"e\") and stops before index 3 (\"l\"), returning `\"el\"`."
            },
            {
              "q": "Predict the output:\n`console.log(\"Hello World\".indexOf(\"World\"));`",
              "difficulty": "Easy",
              "options": [
                "6",
                "5",
                "7",
                "-1"
              ],
              "hintByOption": {
                "1": "Index 5 is the space character between Hello and World.",
                "2": "Index 7 is the letter \"o\" inside World.",
                "3": "-1 is only returned when the substring is NOT found."
              },
              "answer": 0,
              "why": "H(0) e(1) l(2) l(3) o(4) space(5) W(6)—so \"World\" starts at index `6`."
            }
          ]
        }
      ]
    },
    {
      "id": "u11l3",
      "lessonNumber": 3,
      "chapterNumber": 13,
      "title": "Arrays, Objects & Introduction to the DOM",
      "summary": "0-indexed arrays, length, reverse, sort, concat, push/pop/shift/unshift/splice, objects & JSON, loops, DOM tree & events.",
      "filmHref": "ch13/",
      "topics": [
        {
          "title": "1. JavaScript Arrays, 0-Indexing, length, reverse(), sort() & concat()",
          "explanation": "An array is a data structure that stores multiple values inside a single variable using square brackets `[ ]`. Elements are numbered from index `0`, and built-in helpers let you measure, reverse, sort, and combine lists.",
          "explanation_ar": "الـ `Array` عبارة عن قايمة بتخزّن جواها أكتر من قيمة في متغير واحد بين أقواس مربعة `[ ]`. العد فيها دايمًا بيبدأ من `0`، وعندك دوال جاهزة زي `length` و`reverse()` و`sort()` و`concat()`.",
          "analogy": "Think of a row of numbered lockers starting at Locker `0`: `.length` counts how many lockers exist, `.reverse()` flips the order, and `.concat()` joins two rows into a new combined list.",
          "analogy_ar": "الـ `Array` زي صف دولاب مرقّم بيبدأ من رقم `0`: الـ `length` بتعد كام خانة موجودة، و`reverse()` بتشقلب الترتيب، و`concat()` بتضم صفيّن في قايمة جديدة.",
          "commonMistake": "Calling `[10, 2, 1].sort()` expecting numerical sorting—default `sort()` compares as strings (`\"10\"` comes before `\"2\"`), so pass `(a, b) => a - b` for numbers!",
          "details": [
            {
              "heading": "0-Based Indexing & length",
              "text": "`shopping[0]` gets the first element, while `shopping[shopping.length - 1]` gets the last. Notice `.length` is NOT the last index—it is one greater than the last index."
            },
            {
              "heading": "reverse(), sort() & concat()",
              "text": "`reverse()` flips the array in place. `sort()` arranges items alphabetically in place. `concat(otherArr)` merges two or more arrays into a brand-new array without modifying the originals."
            }
          ],
          "points": [
            "`0-Indexed`: First item is `arr[0]`; last item is `arr[arr.length - 1]`.",
            "`.length`: Total number of elements in the array.",
            "`.reverse()` & `.sort()`: Flip or sort elements in place (pass `(a, b) => a - b` for numbers).",
            "`.concat(arr2)`: Joins arrays into a new merged array without mutating originals."
          ],
          "points_ar": [
            "العد من `0`: أول عنصر هو `arr[0]` وآخر عنصر هو `arr[arr.length - 1]`.",
            "`.length`: بترجّع عدد العناصر في الـ `Array` (مش آخر index).",
            "`.reverse()` و`.sort()`: بتعكس أو ترتب العناصر، ولو أرقام ابعت `(a, b) => a - b`.",
            "`.concat(arr2)`: بتدمج مصفوفتين في مصفوفة جديدة من غير ما تعدّل الأصل."
          ],
          "syntax": "let subjects = [\"English\", \"Math\", \"Physics\"];\nsubjects[0]                // \"English\"\nsubjects.length            // 3\nsubjects.concat([\"Art\"])   // [\"English\", \"Math\", \"Physics\", \"Art\"]",
          "code": {
            "html": "<p id=\"arrOut\">Array info</p>",
            "css": "",
            "js": "let colors = [\"Red\", \"Blue\", \"Green\"];\n// TODO: Log colors[0], colors.length, and colors.sort()",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Indexing & Sorting",
            "prompt": "Using `let colors = [\"Red\", \"Blue\", \"Green\"];`, log `colors[0]`, `colors.length`, and `colors.sort()`.",
            "tasks": [
              "Access `colors[0]`",
              "Log `colors.length` (`3`)",
              "Call `colors.sort()` and log it"
            ],
            "checks": [
              "Logs \"Red\" & 3",
              "Calls .sort() -> [\"Blue\",\"Green\",\"Red\"]"
            ],
            "hint": "let colors = [\"Red\", \"Blue\", \"Green\"]; console.log(colors[0], colors.length); console.log(colors.sort());",
            "solution": {
              "js": "let colors = [\"Red\", \"Blue\", \"Green\"];\nconsole.log(colors[0], colors.length);\nconsole.log(colors.sort());"
            }
          },
          "theoryQuestions": [
            {
              "q": "If `let items = [\"A\", \"B\", \"C\"];`, what is `items.length` vs. the last valid index?",
              "difficulty": "Easy",
              "options": [
                "length is 2 and last index is 3",
                "length is 3 and last index is 2",
                "Both are 3",
                "length is 4 and last index is 3"
              ],
              "hintByOption": {
                "0": "length counts total items (3), while indexes start at 0 (0, 1, 2).",
                "2": "items[3] is undefined because indexing starts at 0.",
                "3": "There are only 3 items in the array."
              },
              "answer": 1,
              "why": "Because arrays are 0-indexed, 3 items occupy indexes `0`, `1`, and `2`."
            },
            {
              "q": "Which statement about `sort()` and `concat()` is TRUE?",
              "difficulty": "Medium",
              "options": [
                "sort() always sorts numbers numerically without a compare function (applies to a different web development task)",
                "reverse() returns a new array and leaves the original untouched",
                "concat() returns a new combined array without modifying the original arrays",
                "Arrays can only store strings and numbers"
              ],
              "hintByOption": {
                "0": "By default, `sort()` converts items to strings, so `[10, 2].sort()` puts `10` first!",
                "1": "`reverse()` mutates the original array in place.",
                "3": "JS arrays can hold mixed types: strings, numbers, booleans, objects, and arrays."
              },
              "answer": 2,
              "why": "`concat()` creates a new merged array safely without changing the originals."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`console.log([1, 2].concat([3, 4]));`",
              "difficulty": "Easy",
              "options": [
                "[[1, 2], [3, 4]]",
                "4",
                "Error",
                "[1, 2, 3, 4]"
              ],
              "hintByOption": {
                "0": "concat() flattens one level into a single merged array.",
                "1": "concat() returns the new array, not its length.",
                "2": "Array.prototype.concat() is standard valid JS."
              },
              "answer": 3,
              "why": "`concat()` merges `[1, 2]` and `[3, 4]` into `[1, 2, 3, 4]`."
            },
            {
              "q": "Spot the bug: why does `[10, 2, 30].sort()` return `[10, 2, 30]` instead of `[2, 10, 30]`?",
              "difficulty": "Challenge",
              "options": [
                "Because sort() sorts alphabetically by string order (`\"10\"` < `\"2\"`) unless given `(a, b) => a - b`",
                "Because 2 is already at the end",
                "Because arrays with 3 items cannot be sorted",
                "Because sort() only works on `let` arrays"
              ],
              "hintByOption": {
                "1": "2 is at index 1, and numerically belongs at index 0.",
                "2": "sort() works on arrays of any length.",
                "3": "sort() works on both let and const arrays."
              },
              "answer": 0,
              "why": "Default `sort()` compares UTF-16 strings (`\"10\"` comes before `\"2\"`); pass `(a, b) => a - b` for numeric sorting."
            }
          ]
        },
        {
          "title": "2. Mutating Arrays: push(), pop(), shift(), unshift() & splice()",
          "explanation": "Arrays grow, shrink, or edit items in place using five core mutating methods—at the end (`push`/`pop`), at the beginning (`unshift`/`shift`), or anywhere in the middle (`splice`).",
          "explanation_ar": "تقدر تضيف أو تمسح عناصر من أي مكان في الـ `Array`: من الآخر بـ `push()` و`pop()`، من الأول بـ `unshift()` و`shift()`، ومن النص بـ `splice()`.",
          "analogy": "Think of a line of students: `push`/`pop` add or remove the person at the back of the line, `unshift`/`shift` add or remove the person at the front, and `splice()` lets someone cut in or step out from the middle.",
          "analogy_ar": "تخيل طابور طلبة: `push` و`pop` بيدخّلوا أو يخرجوا من آخر الطابور، `unshift` و`shift` من أول الطابور، و`splice()` بتبدّل أو تشيل حد من نص الطابور.",
          "commonMistake": "Thinking `push()` returns the updated array—`push()` and `unshift()` return the **new array length**, while `pop()` and `shift()` return the **removed item**!",
          "details": [
            {
              "heading": "End & Start Operations",
              "text": "`push(item)` adds to the end (returns new length); `pop()` removes and returns the last item. `unshift(item)` adds to index `0` (returns new length); `shift()` removes and returns the first item."
            },
            {
              "heading": "Middle Edits with splice()",
              "text": "`arr.splice(start, deleteCount, ...newItems)` removes `deleteCount` items beginning at `start` and optionally inserts `newItems` in place (e.g. `arr.splice(1, 1, \"React\")`)."
            }
          ],
          "points": [
            "`push()` / `pop()`: Add to end (returns new length) / remove & return last item.",
            "`unshift()` / `shift()`: Add to start (returns new length) / remove & return first item.",
            "`splice(start, deleteCount, ...items)`: Insert, replace, or remove elements anywhere in the array."
          ],
          "points_ar": [
            "`push()` و`pop()`: إضافة لآخر المصفوفة (ترجّع الطول الجديد) / حذف آخر عنصر وإرجاعه.",
            "`unshift()` و`shift()`: إضافة لأول المصفوفة / حذف أول عنصر وإرجاعه.",
            "`splice(start, count, ...items)`: تعديل أو حذف أو إضافة عناصر من أي `index` في النص."
          ],
          "syntax": "const arr = [\"HTML\", \"CSS\"];\narr.push(\"JS\");              // [\"HTML\", \"CSS\", \"JS\"]\narr.unshift(\"Plan\");         // [\"Plan\", \"HTML\", \"CSS\", \"JS\"]\narr.splice(2, 1, \"SASS\");    // replaces \"CSS\" with \"SASS\"",
          "code": {
            "html": "<p>Check Console Output for push/pop/shift/unshift/splice.</p>",
            "css": "",
            "js": "let queue = [\"B\", \"C\"];\n// TODO: Use unshift(\"A\"), push(\"D\"), then pop() once and console.log(queue)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 2 Practical · Queue & Stack Operations",
            "prompt": "Start with `let queue = [\"B\", \"C\"];`, use `unshift(\"A\")`, `push(\"D\")`, then `pop()` once and log `queue` (`[\"A\", \"B\", \"C\"]`).",
            "tasks": [
              "Call `unshift(\"A\")` and `push(\"D\")`",
              "Call `pop()`",
              "Log `queue`"
            ],
            "checks": [
              "Uses unshift, push, pop",
              "Logs [\"A\",\"B\",\"C\"]"
            ],
            "hint": "let queue = [\"B\", \"C\"]; queue.unshift(\"A\"); queue.push(\"D\"); queue.pop(); console.log(queue);",
            "solution": {
              "js": "let queue = [\"B\", \"C\"];\nqueue.unshift(\"A\");\nqueue.push(\"D\");\nqueue.pop();\nconsole.log(queue);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which pair of array methods REMOVES elements (one from the end, one from the start)?",
              "difficulty": "Easy",
              "options": [
                "push() and unshift()",
                "pop() and shift()",
                "sort() and concat()",
                "reverse() and join()"
              ],
              "hintByOption": {
                "0": "push() and unshift() ADD elements.",
                "2": "sort() sorts and concat() merges.",
                "3": "reverse() flips order and join() creates a string."
              },
              "answer": 1,
              "why": "`pop()` removes the last element and `shift()` removes the first element."
            },
            {
              "q": "Which method lets you remove OR insert elements at ANY specific index in the middle of an array?",
              "difficulty": "Medium",
              "options": [
                "pop()",
                "shift() (applies to a different web development task)",
                "splice()",
                "length"
              ],
              "hintByOption": {
                "0": "pop() only removes from the very end.",
                "1": "shift() only removes from index 0.",
                "3": "length is a numeric property, not an insertion method."
              },
              "answer": 2,
              "why": "`splice(start, deleteCount, ...items)` edits elements at any index in place."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const a = [\"x\", \"y\"];`\n`console.log(a.push(\"z\"));`",
              "difficulty": "Medium",
              "options": [
                "\"z\"",
                "[\"x\", \"y\", \"z\"]",
                "2",
                "3"
              ],
              "hintByOption": {
                "0": "push() returns the new length, not the pushed item.",
                "1": "console.log(a) would print the array; console.log(a.push(\"z\")) prints push’s return value.",
                "2": "After adding \"z\", the length becomes 3."
              },
              "answer": 3,
              "why": "`push()` adds `\"z\"` to the end and returns the new array length `3`."
            },
            {
              "q": "Predict the output:\n`let nums = [10, 20, 30, 40];`\n`nums.splice(1, 2);`\n`console.log(nums);`",
              "difficulty": "Challenge",
              "options": [
                "[10, 40]",
                "[20, 30]",
                "[10, 30, 40]",
                "[10, 20, 40]"
              ],
              "hintByOption": {
                "1": "[20, 30] are the REMOVED items returned by splice, not what remains in nums.",
                "2": "deleteCount is 2, so two items starting at index 1 (20 and 30) are removed.",
                "3": "Index 1 is 20 and index 2 is 30."
              },
              "answer": 0,
              "why": "Starting at index 1, `splice(1, 2)` removes 2 items (`20` and `30`), leaving `[10, 40]`."
            }
          ]
        },
        {
          "title": "3. Objects in JavaScript (Key-Value Properties & JSON)",
          "explanation": "An object is a standalone entity with named `key: value` properties representing real-world things like a student or product. When sending objects over the web or saving to `localStorage`, JavaScript converts them to and from `JSON` text.",
          "explanation_ar": "الـ `Object` بيمثّل كيان حقيقي بخصائص `key: value` جوه أقواس `{ }` زي بيانات طالب أو منتج. ولما نبعته عبر الإنترنت أو نخزّنه في `localStorage` بنحوّله لصيغة `JSON`.",
          "analogy": "An Object is like a student ID card with labeled fields (`name: \"Yosra\"`, `age: 22`), and `JSON.stringify()` folds that card into a plain text envelope ready to send over the network.",
          "analogy_ar": "الـ `Object` زي بطاقة الطالب عليها خانات مسمّاة (`name`, `age`)، و`JSON.stringify()` بتحول البطاقة دي لنص جاهز يتبعت في رسالة على الشبكة.",
          "commonMistake": "Writing `JSON.parse()` on an object that is already a JS object (instead of a JSON string), or forgetting double quotes inside raw JSON text!",
          "details": [
            {
              "heading": "Object Properties",
              "text": "Declare objects with `{ key: value }`, read/update values via dot notation (`girl.name`) or bracket notation (`girl[\"eyeColor\"]`)."
            },
            {
              "heading": "Working with JSON",
              "text": "`JSON` (JavaScript Object Notation) is the universal text format for APIs and `localStorage`. `JSON.stringify(obj)` converts an object to a JSON string; `JSON.parse(str)` turns a JSON string back into a live JS object."
            }
          ],
          "points": [
            "`Object`: `{ key: value }` pairs accessed via `obj.key` or `obj[\"key\"]`.",
            "`JSON.stringify(obj)`: Converts a JS object/array into a JSON text string.",
            "`JSON.parse(str)`: Converts a valid JSON string back into a JS object/array."
          ],
          "points_ar": [
            "الـ `Object`: أزواج `key: value` بتقراها بـ `obj.key` أو `obj[\"key\"]`.",
            "`JSON.stringify(obj)`: بتحوّل الـ `Object` لنص `JSON` عشان التخزين أو الإرسال.",
            "`JSON.parse(str)`: بتحوّل نص الـ `JSON` تاني لـ `Object` شغّال في الجافاسكربت."
          ],
          "syntax": "let girl = { name: \"Yosra\", age: 22, eyeColor: \"Brown\" };\nconst jsonStr = JSON.stringify(girl);\nconst parsed = JSON.parse(jsonStr);",
          "code": {
            "html": "<p id=\"card\">Student Info</p>",
            "css": "",
            "js": "// TODO: Create laptop = { brand: \"Lenovo\", ram: 16, ssd: true } and console.log(laptop.brand, laptop.ram)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 3 Practical · Model a Laptop Object",
            "prompt": "Create an object `laptop` with `brand: \"Lenovo\"`, `ram: 16`, and `ssd: true`, then log `laptop.brand` and `laptop.ram`.",
            "tasks": [
              "Create `laptop` object with `brand`, `ram`, `ssd`",
              "Log `laptop.brand` and `laptop.ram`"
            ],
            "checks": [
              "Creates object with key:value",
              "Logs Lenovo and 16"
            ],
            "hint": "const laptop = { brand: \"Lenovo\", ram: 16, ssd: true }; console.log(laptop.brand, laptop.ram);",
            "solution": {
              "js": "const laptop = { brand: \"Lenovo\", ram: 16, ssd: true };\nconsole.log(laptop.brand, laptop.ram);"
            }
          },
          "theoryQuestions": [
            {
              "q": "How does a JavaScript `Object` organize its data?",
              "difficulty": "Easy",
              "options": [
                "As 0-indexed positions only (applies to a different web development task)",
                "As named key: value property pairs inside curly braces { }",
                "As HTML tag attributes",
                "As CSS declarations"
              ],
              "hintByOption": {
                "0": "0-indexed slots belong to Arrays.",
                "2": "HTML tags live in the markup/DOM.",
                "3": "CSS declarations style elements."
              },
              "answer": 1,
              "why": "Objects store related properties as `key: value` pairs inside `{ }`."
            },
            {
              "q": "Which method converts a JavaScript object into a JSON string for `localStorage` or APIs?",
              "difficulty": "Medium",
              "options": [
                "JSON.parse()",
                "Array.join()",
                "JSON.stringify()",
                "Object.sort() (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "JSON.parse() does the reverse: string -> object.",
                "1": "join() is for arrays, not full nested objects.",
                "3": "Object.sort() does not exist."
              },
              "answer": 2,
              "why": "`JSON.stringify(obj)` serializes a JS object into a JSON-formatted string."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Given `const book = { title: \"JS\", pages: 200 };`, how do you read `200`?",
              "difficulty": "Easy",
              "options": [
                "book[1]",
                "book->pages",
                "book(pages)",
                "book.pages"
              ],
              "hintByOption": {
                "0": "Objects use property keys, not numeric array indexes.",
                "1": "`->` is not JavaScript property syntax.",
                "2": "Parentheses call functions, not read properties."
              },
              "answer": 3,
              "why": "Use dot notation (`book.pages`) or bracket notation (`book[\"pages\"]`)."
            },
            {
              "q": "Predict the output:\n`const obj = JSON.parse('{\"score\": 95}');`\n`console.log(obj.score + 5);`",
              "difficulty": "Medium",
              "options": [
                "100",
                "SyntaxError",
                "\"955\"",
                "undefined"
              ],
              "hintByOption": {
                "1": "The JSON syntax uses proper double quotes around \"score\".",
                "2": "Inside the JSON, 95 is a number, not a string.",
                "3": "obj.score exists and equals 95."
              },
              "answer": 0,
              "why": "JSON.parse creates `{ score: 95 }`, and `95 + 5` equals `100`."
            }
          ]
        },
        {
          "title": "4. Loops with Arrays & Objects (for, for...in, for...of, map, forEach)",
          "explanation": "JavaScript offers five specialized ways to loop through arrays and objects depending on whether you need numeric indexes, object keys, iterable values, side effects, or a transformed new array.",
          "explanation_ar": "عشان تلف على الـ `Array` أو الـ `Object` عندك 5 طرق حسب اللي محتاجه: الـ `for` بالعدّاد، `for...in` لمفاتيح الـ `Object`، `for...of` للقيم، `forEach()` للتنفيذ، و`map()` لما تعوز مصفوفة جديدة معدّلة.",
          "analogy": "Think of checking a class roster: `for...in` reads the label names on folder tabs (object keys), `for...of` reads each student card directly, `forEach` signs every card, and `map` prints a brand-new upgraded set of cards.",
          "analogy_ar": "`for...in` بتقرا أسماء الخانات (مفاتيح الـ `Object`)، و`for...of` بتقرا القيم نفسها، و`forEach` بتنفذ أمر على كل عنصر، أما `map` فبتطلعلك نسخة جديدة معدّلة من غير ما تبوّظ الأصل.",
          "commonMistake": "Using `for...in` to loop over arrays or expecting `forEach()` to return a new array—use `for...of` for array values and `map()` when you want a new transformed array.",
          "details": [
            {
              "heading": "for, for...in & for...of",
              "text": "Classic `for` tracks numeric index `i`. `for (let key in person)` visits property keys of an object (`person[key]`). `for (let item of fruits)` visits values of iterables like arrays and strings."
            },
            {
              "heading": "map() vs. forEach()",
              "text": "`map()` transforms every element and returns a NEW array without changing the original. `forEach()` executes a callback once per item and always returns `undefined`."
            }
          ],
          "points": [
            "`for`: Index-based loop (`for (let i = 0; i < arr.length; i++)`).",
            "`for...in`: Loops over `Object` property keys.",
            "`for...of`: Loops over values of arrays and strings.",
            "`map()` vs. `forEach()`: `map()` returns a NEW array; `forEach()` returns `undefined`."
          ],
          "points_ar": [
            "`for`: لووب بالـ `index` (وينفع يمشي بالعكس كمان).",
            "`for...in`: مخصص للـ `Object` عشان تجيب المفاتيح (`keys`).",
            "`for...of`: بيلف على قيم الـ `Array` أو الـ `String` مباشرة.",
            "`map()` vs `forEach()`: `map()` بترجّع مصفوفة جديدة، إنما `forEach()` مبتعملش مصفوفة جديدة."
          ],
          "syntax": "for (let key in person) console.log(key, person[key]);\nfor (let f of fruits) console.log(f);\nconst doubled = [1, 2, 3].map(n => n * 2); // [2, 4, 6]\nfruits.forEach(f => console.log(f));",
          "code": {
            "html": "<p>Check Console Output for for...in and map().</p>",
            "css": "",
            "js": "const user = { name: \"Omar\", role: \"Dev\" };\n// TODO: Loop user with for...in, and use [2, 4, 6].map(n => n * 3) to log [6, 12, 18]",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 4 Practical · for...in & map()",
            "prompt": "Loop over `const user = { name: \"Omar\", role: \"Dev\" }` with `for...in`, and use `.map()` on `[2, 4, 6]` to create `tripled` (`[6, 12, 18]`) and log it.",
            "tasks": [
              "Use `for...in` on `user`",
              "Use `.map()` to triple `[2, 4, 6]` and log it"
            ],
            "checks": [
              "Uses for...in",
              "Uses .map() -> [6,12,18]"
            ],
            "hint": "for (let k in user) console.log(k, user[k]); const tripled = [2, 4, 6].map(n => n * 3); console.log(tripled);",
            "solution": {
              "js": "const user = { name: \"Omar\", role: \"Dev\" };\nfor (let k in user) {\n  console.log(k, user[k]);\n}\nconst tripled = [2, 4, 6].map(n => n * 3);\nconsole.log(tripled);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which statement accurately compares `map()` and `forEach()`?",
              "difficulty": "Medium",
              "options": [
                "forEach() returns a new array while map() returns undefined (applies to a different web development task)",
                "map() returns a new transformed array while forEach() returns undefined",
                "map() modifies the original array in place",
                "Both only work on objects"
              ],
              "hintByOption": {
                "0": "It is the exact opposite.",
                "2": "map() leaves the original array intact and creates a new one.",
                "3": "Both are Array methods."
              },
              "answer": 1,
              "why": "`map()` builds and returns a new array; `forEach()` executes a function per element with no return array."
            },
            {
              "q": "Which loop is preferred for iterating over the property keys of an `Object`?",
              "difficulty": "Easy",
              "options": [
                "do...while",
                "for...of",
                "for...in",
                "map()"
              ],
              "hintByOption": {
                "0": "do...while needs a numeric/boolean condition.",
                "1": "Plain objects are not directly iterable with `for...of`.",
                "3": "map() is an Array method."
              },
              "answer": 2,
              "why": "`for...in` iterates over enumerable property keys of an object."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const res = [1, 2, 3].forEach(x => x * 2);`\n`console.log(res);`",
              "difficulty": "Challenge",
              "options": [
                "[2, 4, 6]",
                "[1, 2, 3]",
                "6",
                "undefined"
              ],
              "hintByOption": {
                "0": "Only `map()` returns `[2, 4, 6]`, not `forEach()`.",
                "1": "forEach always returns undefined.",
                "2": "forEach does not sum numbers."
              },
              "answer": 3,
              "why": "Because `forEach()` never returns a new array, `res` is `undefined` (use `.map()` instead!)."
            },
            {
              "q": "Which loop prints each character `\"J\"`, `\"S\"` from `const s = \"JS\";`?",
              "difficulty": "Easy",
              "options": [
                "for (let ch of s) console.log(ch);",
                "s.push()",
                "s.pop()",
                "JSON.parse(s)"
              ],
              "hintByOption": {
                "1": "push() is an array method.",
                "2": "pop() is an array method.",
                "3": "\"JS\" is not valid JSON syntax."
              },
              "answer": 0,
              "why": "`for...of` works on any iterable, including both arrays and strings."
            }
          ]
        },
        {
          "title": "5. Introduction to the Document Object Model (DOM)",
          "explanation": "The Document Object Model (DOM) represents an HTML webpage as a live tree of objects in memory. Through the DOM API, JavaScript can read, add, update, or remove HTML elements, attributes, styles, and events dynamically.",
          "explanation_ar": "الـ `DOM` (اختصار `Document Object Model`) هو الشجرة اللي المتصفح بيبنيها لصفحة الـ `HTML` في الذاكرة. عن طريقها تقدر الـ `JavaScript` تغير نصوص أو ألوان أو تضيف وتمسح عناصر في اللحظة.",
          "analogy": "Think of the DOM as a family tree diagram: `document` is the front gate, `<html>` is the root trunk, `<head>` and `<body>` are the two main branches, and every `<h1>`, `<p>`, and `<img>` is a leaf object you can inspect or repaint.",
          "analogy_ar": "تخيل الـ `DOM` زي شجرة العيلة: `document` هي البوابة، `<html>` هي الجذر الأساسي، بيتفرع منها `<head>` و`<body>`، وكل تاج زي `<h1>` و`<p>` ده ورقة شجر تقدر تعدلها بالكود.",
          "commonMistake": "Confusing the entry object (`document`) with the root HTML tag (`<html>`)—`document` is the JS entry point, while `<html>` is the root element inside it.",
          "details": [
            {
              "heading": "DOM Tree Hierarchy",
              "text": "Provided by the browser `window`, the DOM starts at `document`, with `<html>` as the Root Element, `<head>` (holding `<title>`) and `<body>` (holding `<h1>`, `<p>`, `<img>`) as Child Elements. Every element, text piece, and attribute is a Node."
            },
            {
              "heading": "Elements as Objects",
              "text": "The DOM exposes HTML elements as objects with Properties (like `textContent` or `src`), Methods (like `getElementById()`), and Events—allowing dynamic HTML updates without page reloads."
            }
          ],
          "points": [
            "`DOM`: Tree of objects representing a loaded webpage.",
            "`document` & `<html>`: `document` is the entry object; `<html>` is the root element.",
            "`DOM API`: Lets JS add, change, or remove elements, attributes, CSS styles, and events."
          ],
          "points_ar": [
            "الـ `DOM`: تمثيل شجري لصفحة الويب في شكل `Objects`.",
            "`document` و`<html>`: `document` هي نقطة الدخول، و`<html>` هو العنصر الجذري (`Root Element`).",
            "`DOM API`: بتسمحلك تضيف أو تعدّل أو تحذف عناصر وخصائص وستايلات وأحداث."
          ],
          "syntax": "window -> document (Entry) -> <html> (Root)\n  ├── <head> -> <title>\n  └── <body> -> <h1>, <p>, <img>",
          "code": {
            "html": "<h1 id=\"domH1\">Original Heading</h1>\n<p id=\"domP\">Original Paragraph</p>",
            "css": "",
            "js": "console.log(\"Body children:\", document.body.children.length);\n// TODO: Update #domP textContent to \"DOM Tree Updated\" and log document.documentElement.tagName",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 5 Practical · Exploring the DOM Tree",
            "prompt": "Update `#domP` textContent to `\"DOM Tree Updated\"` and log `document.documentElement.tagName` (`\"HTML\"`).",
            "tasks": [
              "Change `#domP` textContent to `\"DOM Tree Updated\"`",
              "Log `document.documentElement.tagName`"
            ],
            "checks": [
              "#domP updated",
              "Logs \"HTML\""
            ],
            "hint": "document.getElementById(\"domP\").textContent = \"DOM Tree Updated\"; console.log(document.documentElement.tagName);",
            "solution": {
              "js": "document.getElementById(\"domP\").textContent = \"DOM Tree Updated\";\nconsole.log(document.documentElement.tagName);"
            }
          },
          "theoryQuestions": [
            {
              "q": "What does `DOM` stand for?",
              "difficulty": "Easy",
              "options": [
                "Data Output Machine",
                "Document Object Model",
                "Dynamic Order Markup",
                "Desktop Object Manager"
              ],
              "hintByOption": {
                "0": "DOM models the HTML document as objects.",
                "2": "It is Document Object Model.",
                "3": "DOM lives inside browser documents."
              },
              "answer": 1,
              "why": "DOM stands for Document Object Model."
            },
            {
              "q": "In the DOM tree, which object is the entry point and which tag is the root HTML element?",
              "difficulty": "Easy",
              "options": [
                "<body> is the entry point; <head> is root (applies to a different web development task)",
                "<title> is the entry point; <h1> is root",
                "document is the entry point; <html> is the root element",
                "CSS is the entry point; <p> is root"
              ],
              "hintByOption": {
                "0": "<body> and <head> are children of <html>.",
                "1": "<title> is a child inside <head>.",
                "3": "CSS is separate from the HTML root element."
              },
              "answer": 2,
              "why": "JavaScript enters the DOM via `document`, and `<html>` is the root element."
            }
          ],
          "practicalQuestions": [
            {
              "q": "In a standard HTML page `<html><head><title>Hi</title></head><body><h1>Main</h1></body></html>`, what is the direct child of `<head>`?",
              "difficulty": "Easy",
              "options": [
                "<h1>",
                "<body> (used for a different purpose in this context)",
                "<img>",
                "<title>"
              ],
              "hintByOption": {
                "0": "<h1> lives inside <body>.",
                "1": "<body> is a sibling of <head>, both inside <html>.",
                "2": "<img> lives inside <body>."
              },
              "answer": 3,
              "why": "`<title>` is nested directly inside `<head>`."
            },
            {
              "q": "What can JavaScript manipulate through the DOM API?",
              "difficulty": "Easy",
              "options": [
                "HTML elements, attributes, CSS styles, and browser events",
                "Only <title> text",
                "Only local files on C:\\ drive",
                "Only CSS background colors"
              ],
              "hintByOption": {
                "1": "JavaScript can edit the whole body and head.",
                "2": "Browser JS cannot arbitrarily browse local drives.",
                "3": "The DOM API goes far beyond just colors."
              },
              "answer": 0,
              "why": "The DOM API gives JS full control over elements, attributes, styles, and events."
            }
          ]
        },
        {
          "title": "6. Browser Events Introduction",
          "explanation": "Browser events are actions or occurrences in the browser—like clicking a button, moving the mouse, pressing a key, or submitting a form—that trigger JavaScript event handlers to make apps interactive.",
          "explanation_ar": "الأحداث (`Browser Events`) هي الحاجات اللي بتحصل في الصفحة زي ضغطة زرار (`click`) أو حركة ماوس (`mouseover`) أو ضغطة كيبورد (`keydown`) أو إرسال فورم (`submit`)، والـ `JavaScript` بترد عليها.",
          "analogy": "Events are like a doorbell: the user pressing the button is the `click` event, and the chime ringing inside is your JavaScript event handler function.",
          "analogy_ar": "الـ `Event` عامل زي جرس الباب: ضغطة الزائر هي الـ `click`، وصوت الجرس هو دالة الـ `JavaScript` اللي بتشتغل أول ما الحدث يحصل.",
          "commonMistake": "Attaching `onclick=\"...\"` inline inside dozens of HTML buttons—mixing JS inside HTML makes code messy and harder to maintain as projects grow.",
          "details": [
            {
              "heading": "Common Event Categories",
              "text": "Mouse events: `click`, `mouseover`, `mouseout`. Keyboard events: `keydown`, `keyup`. Form & page events: `submit`, `load` (page finished loading), `resize` (browser window resized)."
            },
            {
              "heading": "Inline vs. Clean Handlers",
              "text": "Writing `<button onclick=\"myFunction()\">` works for tiny demos, but separating JS via `btn.onclick` or `addEventListener()` keeps HTML clean and maintainable."
            }
          ],
          "points": [
            "`Mouse`: `click`, `mouseover`, `mouseout`.",
            "`Keyboard`: `keydown`, `keyup`.",
            "`Form & Window`: `submit`, `load`, `resize`.",
            "`Inline onclick`: Quick to demo, but discouraged because it mixes JS with HTML."
          ],
          "points_ar": [
            "أحداث الماوس: `click`، و`mouseover` لما تقف على العنصر، و`mouseout` لما تسيبه.",
            "أحداث الكيبورد: `keydown` وقت الضغط و`keyup` وقت ما تسيب الزرار.",
            "الفورم والصفحة: `submit`، و`load` لما الصفحة تخلص تحميل، و`resize` عند تغيير حجم النافذة.",
            "تجنّب الـ `onclick` جوه التاج في المشاريع الكبيرة عشان الكود يفضل نضيف."
          ],
          "syntax": "<button onclick=\"runTask()\">Click me</button>\n<script>\n  function runTask() { console.log(\"Clicked!\"); }\n</script>",
          "code": {
            "html": "<button id=\"demoBtn\">Click or Hover Me</button>\n<p id=\"evMsg\">Waiting for event...</p>",
            "css": "button { padding: 8px 14px; border-radius: 8px; border: none; background: #0f766e; color: #fff; font-weight: 700; cursor: pointer; }",
            "js": "const btn = document.getElementById(\"demoBtn\");\n// TODO: Attach btn.onclick to update #evMsg to \"Hello Event!\" and log \"Clicked!\"",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 6 Practical · Respond to a Button Click",
            "prompt": "Wire `btn.onclick` so clicking `#demoBtn` sets `#evMsg` textContent to `\"Hello Event!\"` and logs `\"Clicked!\"`.",
            "tasks": [
              "Attach click handler to `#demoBtn`",
              "Update `#evMsg` to `\"Hello Event!\"` and log `\"Clicked!\"`"
            ],
            "checks": [
              "Click updates #evMsg to \"Hello Event!\"",
              "Click logs \"Clicked!\""
            ],
            "hint": "document.getElementById(\"demoBtn\").onclick = () => { document.getElementById(\"evMsg\").textContent = \"Hello Event!\"; console.log(\"Clicked!\"); };",
            "solution": {
              "js": "document.getElementById(\"demoBtn\").onclick = () => {\n  document.getElementById(\"evMsg\").textContent = \"Hello Event!\";\n  console.log(\"Clicked!\");\n};"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why is inline `onclick=\"...\"` inside HTML tags discouraged in real-world projects?",
              "difficulty": "Easy",
              "options": [
                "It fails completely in Firefox",
                "It mixes JavaScript with HTML markup, making code harder to maintain",
                "It disables all CSS rules on the button (applies to a different web development task)",
                "It deletes the button after one click"
              ],
              "hintByOption": {
                "0": "Browsers still support onclick, though it is bad practice.",
                "2": "CSS still applies normally.",
                "3": "Clicking does not remove the button."
              },
              "answer": 1,
              "why": "Mixing JS inside HTML attributes reduces readability and maintainability."
            },
            {
              "q": "Which browser event fires when the webpage finishes loading all resources?",
              "difficulty": "Easy",
              "options": [
                "resize",
                "mouseover",
                "load",
                "keyup"
              ],
              "hintByOption": {
                "0": "resize fires when the browser window dimensions change.",
                "1": "mouseover fires when the pointer enters an element.",
                "3": "keyup fires when a keyboard key is released."
              },
              "answer": 2,
              "why": "The `load` event triggers once the page has finished loading."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which event triggers the moment a user presses down a key on the keyboard?",
              "difficulty": "Easy",
              "options": [
                "click",
                "mouseout",
                "submit",
                "keydown"
              ],
              "hintByOption": {
                "0": "click fires on mouse/button activation.",
                "1": "mouseout is a pointer/mouse event.",
                "2": "submit fires on form submission."
              },
              "answer": 3,
              "why": "`keydown` triggers as soon as a keyboard key is pressed."
            },
            {
              "q": "Spot the bug: `<button onclick=\"sayHi\">Hi</button>` does NOT run `sayHi()` when clicked. Why?",
              "difficulty": "Medium",
              "options": [
                "Inline onclick strings must call the function with parentheses: `onclick=\"sayHi()\"`",
                "Buttons cannot use onclick",
                "sayHi must be uppercase",
                "You must put it inside <head>"
              ],
              "hintByOption": {
                "1": "Buttons support inline onclick strings (though addEventListener is better).",
                "2": "JS function names are case-sensitive, not forced uppercase.",
                "3": "Buttons belong in <body>."
              },
              "answer": 0,
              "why": "An HTML `onclick=\"...\"` attribute evaluates as JS code, so it needs `sayHi()` with parentheses."
            }
          ]
        }
      ]
    },
    {
      "id": "u11l4",
      "lessonNumber": 4,
      "chapterNumber": 14,
      "title": "DOM Manipulation & Browser Events",
      "summary": "Selecting elements (6 methods), textContent vs. innerHTML, style & classList toggle, addEventListener, event object & preventDefault.",
      "filmHref": "ch14/",
      "topics": [
        {
          "title": "1. Selecting Elements in the DOM",
          "explanation": "To read or change any element on a page, JavaScript must first select it. The DOM provides six selector methods that return either a single Element, a live `HTMLCollection`, or a `NodeList`.",
          "explanation_ar": "عشان تعدل أي عنصر في الصفحة لازم تمسكه الأول! الـ `DOM` فيه 6 طرق للاختيار: زي `getElementById()` لعنصر واحد، أو `querySelector()` لأول تطابق، أو `querySelectorAll()` لكل التطابقات.",
          "analogy": "Think of `getElementById` as calling one student by national ID, `querySelector` as grabbing the first person wearing a blue jacket, and `querySelectorAll` as taking a static photo of everyone wearing blue.",
          "analogy_ar": "`getElementById` زي ما تنده طالب بالرقم القومي (واحد بس)، و`querySelector` زي أول واحد لابس جاكيت أزرق، أما `querySelectorAll` فزي ما تاخد صورة ثابتة لكل اللي لابسين أزرق.",
          "commonMistake": "Forgetting the `#` or `.` inside `querySelector(\"#hdr\")` or `querySelectorAll(\".item\")`—unlike `getElementById(\"hdr\")`, `querySelector` requires CSS selector prefixes!",
          "details": [
            {
              "heading": "Single vs. Multiple Selectors",
              "text": "`getElementById(\"id\")` and `querySelector(\"css\")` return a single Element (or `null` if missing). `querySelectorAll(\"css\")` returns a static `NodeList` supporting `.forEach()`."
            },
            {
              "heading": "Live vs. Static Collections",
              "text": "`getElementsByClassName()` and `getElementsByTagName()` return a LIVE `HTMLCollection` that updates automatically as elements are added/removed. `getElementsByName()` returns a `NodeList` for radio/checkbox groups."
            }
          ],
          "points": [
            "`getElementById(\"id\")`: Returns ONE element (or `null`).",
            "`getElementsByClassName()` / `getElementsByTagName()`: Return a LIVE `HTMLCollection`.",
            "`getElementsByName()`: Returns a `NodeList` for form controls.",
            "`querySelector()` / `querySelectorAll()`: First match vs. static `NodeList` of all CSS matches."
          ],
          "points_ar": [
            "`getElementById(\"id\")`: بتمسك عنصر واحد بالـ `id` أو ترجّع `null`.",
            "`getElementsByClassName()` و`getElementsByTagName()`: بيرجّعوا `HTMLCollection` حي بيتحدّث تلقائيًا.",
            "`getElementsByName()`: لاختيار عناصر الفورم اللي ليها نفس الـ `name`.",
            "`querySelector()` و`querySelectorAll()`: بيشتغلوا بأي `CSS selector` (الأول فقط أو `NodeList` ثابتة للكل)."
          ],
          "syntax": "document.getElementById(\"main-header\");\ndocument.querySelector(\".content p\");\ndocument.querySelectorAll(\"a\").forEach(a => console.log(a.href));",
          "code": {
            "html": "<h2 id=\"hdr\">Welcome</h2>\n<ul class=\"nav\">\n  <li class=\"item\">HTML</li>\n  <li class=\"item\">CSS</li>\n  <li class=\"item\">JS</li>\n</ul>",
            "css": "",
            "js": "const hdr = document.getElementById(\"hdr\");\n// TODO: Select all .item elements with document.querySelectorAll(\".item\") and log hdr.textContent and items.length",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Select & Count",
            "prompt": "Select `#hdr` with `getElementById` and all `.item` elements with `querySelectorAll(\".item\")`, then log `hdr.textContent` and `items.length` (`3`).",
            "tasks": [
              "Use `getElementById(\"hdr\")`",
              "Use `querySelectorAll(\".item\")`",
              "Log header text and count `3`"
            ],
            "checks": [
              "Uses getElementById & querySelectorAll",
              "Logs Welcome and 3"
            ],
            "hint": "const h = document.getElementById(\"hdr\"); const items = document.querySelectorAll(\".item\"); console.log(h.textContent, items.length);",
            "solution": {
              "js": "const h = document.getElementById(\"hdr\");\nconst items = document.querySelectorAll(\".item\");\nconsole.log(h.textContent, items.length);"
            }
          },
          "theoryQuestions": [
            {
              "q": "What does `document.getElementById(\"missing-id\")` return if no element has that ID?",
              "difficulty": "Easy",
              "options": [
                "undefined",
                "null",
                "0",
                "An empty string \"\""
              ],
              "hintByOption": {
                "0": "DOM lookup methods return null, not undefined, when nothing matches.",
                "2": "It returns an object/null, never 0.",
                "3": "Missing elements return null."
              },
              "answer": 1,
              "why": "`getElementById()` returns `null` when no matching element is found."
            },
            {
              "q": "What is the key difference between a Live `HTMLCollection` and a Static `NodeList` (from `querySelectorAll`)?",
              "difficulty": "Medium",
              "options": [
                "HTMLCollection only works on <img> tags",
                "A Static NodeList updates faster on every click (applies to a different web development task)",
                "A Live HTMLCollection updates automatically when DOM elements are added/removed; a Static NodeList does not",
                "NodeList cannot be looped with forEach()"
              ],
              "hintByOption": {
                "0": "HTMLCollection works for any class or tag name.",
                "1": "Static NodeLists stay as a snapshot from the moment you called querySelectorAll.",
                "3": "NodeList actually has built-in `.forEach()`, unlike HTMLCollection."
              },
              "answer": 2,
              "why": "Live collections reflect subsequent DOM changes automatically; static NodeLists are snapshots."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What does `document.querySelector(\".content p\")` select?",
              "difficulty": "Easy",
              "options": [
                "All <p> elements anywhere on the page",
                "All elements with class .content",
                "The LAST <p> element in the document",
                "The FIRST <p> element inside .content"
              ],
              "hintByOption": {
                "0": "querySelectorAll selects all matches; querySelector returns only the first.",
                "1": "The space + p targets `<p>` descendants inside `.content`.",
                "2": "It stops at the very first match in document order."
              },
              "answer": 3,
              "why": "`querySelector()` returns the first element matching the CSS selector `.content p`."
            },
            {
              "q": "Spot the bug: `document.querySelector(\"hdr\")` returns `null` for `<h2 id=\"hdr\">Hi</h2>`. Why?",
              "difficulty": "Medium",
              "options": [
                "querySelector needs `#hdr` (CSS ID syntax) instead of `\"hdr\"`",
                "querySelector cannot select <h2> tags",
                "getElementById also requires `#hdr`",
                "The tag must be <h1>"
              ],
              "hintByOption": {
                "1": "querySelector works with any valid CSS selector.",
                "2": "getElementById takes the raw ID `\"hdr\"` WITHOUT `#`.",
                "3": "Any tag can have an id."
              },
              "answer": 0,
              "why": "Without `#`, `querySelector(\"hdr\")` looks for an `<hdr>` tag instead of `id=\"hdr\"`."
            }
          ]
        },
        {
          "title": "2. Modifying Content & Attributes (textContent vs. innerHTML)",
          "explanation": "After selecting an element, JavaScript can swap plain text safely with `textContent`, inject rendered markup with `innerHTML`, or update HTML attributes like `src`, `href`, and `alt`.",
          "explanation_ar": "بعد ما تمسك العنصر، تقدر تغيّر كلامه بأمان بـ `textContent` (نص صافي من غير تاجات)، أو تحط جواه تاجات `HTML` تتنفذ بـ `innerHTML`، أو تغيّر خصائص زي `src` و`alt`.",
          "analogy": "`textContent` is typing into Notepad (angle brackets stay plain text); `innerHTML` is pasting into an HTML browser page where `<strong>` renders bold.",
          "analogy_ar": "`textContent` زي ما تكتب في الـ Notepad (أي علامة بتطلع نص زي ما هي)، أما `innerHTML` فزي المتصفح يقرأ تاج `<strong>` وينفذه بخط تقيل.",
          "commonMistake": "Passing untrusted user input directly into `innerHTML`—that opens Cross-Site Scripting (XSS) security holes; always use `textContent` for plain user text!",
          "watchOut": "When dynamically updating alerts or status text via JS, add `role=\"status\"` or `aria-live=\"polite\"` on the container so screen readers announce updates automatically without stealing focus.",
          "quickRef": [
            [
              "`el.textContent`",
              "Reads/sets safe plain text (ignores HTML tags)",
              "`title.textContent = userText;`"
            ],
            [
              "`el.innerHTML`",
              "Parses & renders HTML markup string inside",
              "`box.innerHTML = \"<b>OK</b>\";`"
            ],
            [
              "`el.setAttribute()`",
              "Sets HTML attributes dynamically (`alt`, `src`)",
              "`img.setAttribute(\"alt\", \"Logo\");`"
            ]
          ],
          "details": [
            {
              "heading": "textContent vs. innerHTML",
              "text": "`element.textContent` sets or reads plain text and ignores HTML tags. `element.innerHTML` parses HTML markup and renders child tags."
            },
            {
              "heading": "Attributes & Properties",
              "text": "Modify element attributes with `el.setAttribute(\"alt\", \"WE Logo\")` or direct properties like `img.src = \"pic.png\"` and `link.href = \"...\"`."
            }
          ],
          "points": [
            "`textContent`: Plain text only — ignores HTML tags (XSS-safe).",
            "`innerHTML`: Parses and renders HTML tags (`<strong>`, `<a>`, `<li>`).",
            "`Attributes`: `el.setAttribute(name, val)` or `el.src`, `el.href`, `el.value`."
          ],
          "points_ar": [
            "`textContent`: بيغير النص فقط ويتجاهل أي تاجات `HTML` (آمن ضد ثغرات الـ `XSS`).",
            "`innerHTML`: بيقرأ تاجات الـ `HTML` ويعرضها منسّقة جوه الصفحة.",
            "تعديل الخصائص: `setAttribute()` أو مباشرة زي `img.src` و`link.href`."
          ],
          "syntax": "header.textContent = \"Welcome!\";\nbox.innerHTML = \"<strong>Success!</strong> Loaded.\";\nimg.setAttribute(\"alt\", \"WE Logo\");",
          "code": {
            "html": "<h3 id=\"plain\">Loading...</h3>\n<div id=\"rich\">Waiting...</div>",
            "css": "",
            "js": "document.getElementById(\"plain\").textContent = \"<b>Plain Text Only</b>\";\n// TODO: Set #plain textContent to \"Safe Text\" and #rich innerHTML to \"<strong>Bold</strong> Ready\"",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 2 Practical · textContent vs. innerHTML",
            "prompt": "Set `#plain` `textContent` to `\"Safe Text\"` and `#rich` `innerHTML` to `\"<strong>Bold</strong> Ready\"`.",
            "tasks": [
              "Set `#plain` `textContent` to `\"Safe Text\"`",
              "Set `#rich` `innerHTML` with a `<strong>` tag"
            ],
            "checks": [
              "#plain is \"Safe Text\"",
              "#rich contains <strong>"
            ],
            "hint": "document.getElementById(\"plain\").textContent = \"Safe Text\"; document.getElementById(\"rich\").innerHTML = \"<strong>Bold</strong> Ready\";",
            "solution": {
              "js": "document.getElementById(\"plain\").textContent = \"Safe Text\";\ndocument.getElementById(\"rich\").innerHTML = \"<strong>Bold</strong> Ready\";"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which property updates an element’s content WITHOUT parsing HTML tags?",
              "difficulty": "Easy",
              "options": [
                "innerHTML",
                "textContent",
                "outerHTML",
                "insertAdjacentHTML"
              ],
              "hintByOption": {
                "0": "innerHTML parses HTML tags.",
                "2": "outerHTML replaces the element itself with parsed HTML.",
                "3": "insertAdjacentHTML parses HTML markup."
              },
              "answer": 1,
              "why": "`textContent` treats all characters as literal plain text."
            },
            {
              "q": "Why should you prefer `textContent` over `innerHTML` when displaying text typed by a user?",
              "difficulty": "Medium",
              "options": [
                "textContent automatically translates text (applies to a different web development task)",
                "innerHTML only works on <h1> tags",
                "textContent prevents malicious `<script>` or HTML injection (XSS)",
                "textContent deletes whitespace"
              ],
              "hintByOption": {
                "0": "textContent displays the exact characters without translation.",
                "1": "innerHTML works on container elements too, not just headings.",
                "3": "textContent preserves internal spaces."
              },
              "answer": 2,
              "why": "Using `textContent` neutralizes injected HTML/script tags safely."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict what renders on screen after:\n`div.textContent = \"<em>Hi</em>\";`",
              "difficulty": "Easy",
              "options": [
                "Italicized Hi (applies to a different web development task)",
                "Bold Hi",
                "Nothing",
                "The literal characters <em>Hi</em>"
              ],
              "hintByOption": {
                "0": "Only innerHTML would render `<em>` as italic.",
                "1": "Bold is `<strong>` or `<b>` via innerHTML.",
                "2": "textContent displays the literal string."
              },
              "answer": 3,
              "why": "Because `textContent` does not parse HTML, `<em>Hi</em>` appears as literal text."
            },
            {
              "q": "What does `contentDiv.innerHTML = \"<strong>Success!</strong> Page loaded.\";` allow?",
              "difficulty": "Easy",
              "options": [
                "Both text and rendered HTML markup like bold <strong>",
                "Only plain text without formatting",
                "Only CSS style sheets",
                "Only numbers"
              ],
              "hintByOption": {
                "1": "That describes `textContent`.",
                "2": "CSS rules use `.style` or stylesheets.",
                "3": "Strings of HTML markup are rendered."
              },
              "answer": 0,
              "why": "`innerHTML` parses HTML markup so `<strong>` renders bold inside the page."
            }
          ]
        },
        {
          "title": "3. Manipulating Styles, className & classList",
          "explanation": "JavaScript can update visual styles inline via `element.style` or manage reusable CSS classes via `className` and `classList`. Using `classList` is cleaner because it updates single classes without wiping out existing ones.",
          "explanation_ar": "تقدر تعدل الشكل بالـ `JavaScript` بطريقتين: تعديل مباشر بـ `element.style` (بس باسامي `camelCase` زي `backgroundColor`)، أو الأفضل تتحكم في الكلاسات بـ `classList` (`add`, `remove`, `contains`).",
          "analogy": "`className` is repainting the entire whiteboard from scratch (erasing old notes), while `classList.add()` / `remove()` adds or erases just one specific sticky note without touching the rest.",
          "analogy_ar": "`className` بتمسح كل الكلاسات القديمة وتكتب من الأول، أما `classList.add()` و`remove()` بتضيف أو تشيل كلاس واحد بس من غير ما تبوّظ الباقي.",
          "commonMistake": "Writing `btn.style.background-color = \"blue\";`—hyphens are minus signs in JavaScript, so CSS properties MUST use camelCase (`backgroundColor`, `fontSize`)!",
          "details": [
            {
              "heading": "Inline Styles (element.style)",
              "text": "CSS properties with hyphens convert to camelCase: `background-color` -> `backgroundColor`, `font-size` -> `fontSize`, `border-radius` -> `borderRadius`. Always include CSS units like `\"18px\"`."
            },
            {
              "heading": "className vs. classList",
              "text": "`el.className = \"box highlight\"` replaces ALL existing classes. `el.classList` provides `.add()`, `.remove()`, `.toggle()`, and `.contains()` to control individual classes safely."
            }
          ],
          "points": [
            "`element.style`: Uses camelCase (`backgroundColor`, `fontSize`, `margin`).",
            "`className`: Overwrites the entire class string.",
            "`classList`: Precise `.add()`, `.remove()`, `.toggle()`, and `.contains()`."
          ],
          "points_ar": [
            "`element.style`: لازم تكتب الأسامي `camelCase` زي `fontSize` و`backgroundColor`.",
            "`className`: بتستبدل كل الكلاسات الموجودة بنص واحد جديد.",
            "`classList`: آمنة ودقيقة مع `add()` و`remove()` و`toggle()` و`contains()`."
          ],
          "syntax": "btn.style.backgroundColor = \"blue\";\nbtn.style.fontSize = \"18px\";\nbtn.classList.add(\"active\");\nbtn.classList.remove(\"disabled\");\nbtn.classList.contains(\"active\"); // true",
          "code": {
            "html": "<button id=\"myBtn\" class=\"btn\">Styled Button</button>",
            "css": ".btn { padding: 8px 16px; border: 2px solid #94a3b8; border-radius: 6px; }\n.active { background: #1d4ed8; color: #fff; border-color: #1e40af; }",
            "js": "const btn = document.getElementById(\"myBtn\");\n// TODO: Set btn.style.borderRadius = \"14px\" and call btn.classList.add(\"active\")",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 3 Practical · Inline Style & classList",
            "prompt": "Set `#myBtn` `style.borderRadius = \"14px\"` and add the `\"active\"` class using `classList.add(\"active\")`.",
            "tasks": [
              "Set `style.borderRadius` to `\"14px\"`",
              "Call `classList.add(\"active\")`"
            ],
            "checks": [
              "style.borderRadius set",
              "Has class \"active\""
            ],
            "hint": "const btn = document.getElementById(\"myBtn\"); btn.style.borderRadius = \"14px\"; btn.classList.add(\"active\");",
            "solution": {
              "js": "const btn = document.getElementById(\"myBtn\");\nbtn.style.borderRadius = \"14px\";\nbtn.classList.add(\"active\");"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why is `classList.add(\"active\")` safer than `className = \"active\"`?",
              "difficulty": "Easy",
              "options": [
                "className only works on <div> tags",
                "className overwrites all existing classes on the element, whereas classList keeps other classes intact",
                "classList automatically writes CSS files (applies to a different web development task)",
                "className cannot accept spaces"
              ],
              "hintByOption": {
                "0": "className works on any HTML element.",
                "2": "classList only updates the class attribute on the DOM element.",
                "3": "className accepts space-separated classes like `\"box highlight\"`."
              },
              "answer": 1,
              "why": "`classList.add()` appends a single class without erasing other classes already on the element."
            },
            {
              "q": "Which `classList` method returns `true` or `false` to check if an element currently has a class?",
              "difficulty": "Easy",
              "options": [
                "add()",
                "remove() (applies to a different web development task)",
                "contains()",
                "style()"
              ],
              "hintByOption": {
                "0": "add() adds a class.",
                "1": "remove() deletes a class.",
                "3": "style is a property, not a classList method."
              },
              "answer": 2,
              "why": "`element.classList.contains(\"active\")` returns a boolean indicating whether `\"active\"` is present."
            }
          ],
          "practicalQuestions": [
            {
              "q": "How do you set CSS `font-size: 20px` on an element via JavaScript?",
              "difficulty": "Easy",
              "options": [
                "element.style.font-size = \"20px\"",
                "element.setFontSize(\"20px\")",
                "element.fontSize = \"20px\"",
                "element.style.fontSize = \"20px\""
              ],
              "hintByOption": {
                "0": "Hyphens are subtraction operators in JavaScript.",
                "1": "There is no built-in `setFontSize()` method on DOM elements.",
                "2": "Inline styles live inside `element.style`, not directly on `element`."
              },
              "answer": 3,
              "why": "CSS properties convert from kebab-case (`font-size`) to camelCase (`fontSize`) on `element.style`."
            },
            {
              "q": "Spot the bug: `<div id=\"d\" class=\"card\"></div>` runs `d.className = \"active\";` and loses its `.card` styling. How do you fix it?",
              "difficulty": "Medium",
              "options": [
                "Use `d.classList.add(\"active\")` instead of overwriting `className`",
                "Use `d.style.class = \"active\"`",
                "Use `d.innerHTML = \"active\"`",
                "Use `d.id = \"active\"`"
              ],
              "hintByOption": {
                "1": "`style.class` does not exist.",
                "2": "`innerHTML` changes inner markup, not CSS classes.",
                "3": "Changing `id` breaks `#d` selection and doesn’t add a class."
              },
              "answer": 0,
              "why": "`classList.add(\"active\")` keeps `\"card\"` and adds `\"active\"`."
            }
          ]
        },
        {
          "title": "4. Toggling Classes for Interactive UI States",
          "explanation": "`classList.toggle(\"className\")` switches a CSS class on or off with a single method call. It powers dark-mode themes, mobile nav menus, accordions, and active/starred states cleanly.",
          "explanation_ar": "دالة `classList.toggle()` هي زرار النور بتاع الواجهة: لو الكلاس موجود بتشيله، ولو مش موجود بتحطه—مثالية لوضع الـ `Dark Mode` أو فتح وقفل القوايم.",
          "analogy": "Think of a light switch on the wall: one tap flips the room dark (`add`), and the next tap flips the light back on (`remove`).",
          "analogy_ar": "زي مفتاح النور: ضغطة تنور الكلاس (`add`)، والضغطة اللي بعدها تطفيه (`remove`) بنفس السطر.",
          "commonMistake": "Writing a 6-line `if (el.classList.contains(\"on\")) { el.classList.remove(\"on\"); } else { el.classList.add(\"on\"); }` when `el.classList.toggle(\"on\")` does the exact same thing in one line!",
          "details": [
            {
              "heading": "How toggle() Works",
              "text": "If `\"dark-mode\"` is already in `el.classList`, `toggle(\"dark-mode\")` removes it and returns `false`. If missing, it adds it and returns `true`."
            },
            {
              "heading": "Common UI Use Cases",
              "text": "Dark/light mode toggles, dropdown menus (`open`), accordion panels (`expanded`), and interactive cards (`selected` / `starred`)."
            }
          ],
          "points": [
            "If class exists -> removes it; if missing -> adds it.",
            "Replaces verbose `if/else` class checks with one clean call.",
            "Powers dark mode, show/hide drawers, and active UI toggles."
          ],
          "points_ar": [
            "لو الكلاس موجود -> بتشيله، لو مش موجود -> بتضيفه.",
            "بتختصر كود `if/else` طويل في سطر واحد.",
            "بتستخدم في الـ `Dark Mode`، والقوائم، وحالات الأزرار التفاعلية."
          ],
          "syntax": "div.addEventListener(\"click\", () => {\n  div.classList.toggle(\"dark-mode\");\n});",
          "code": {
            "html": "<div id=\"toggleCard\" class=\"card\">\n  <p>Click the button to toggle Dark Mode!</p>\n  <button id=\"modeBtn\">Switch Theme</button>\n</div>",
            "css": ".card { padding: 14px; border: 2px solid #cbd5e1; border-radius: 10px; }\n.dark-mode { background: #1e293b; color: #f8fafc; border-color: #38bdf8; }",
            "js": "const card = document.getElementById(\"toggleCard\");\ndocument.getElementById(\"modeBtn\").addEventListener(\"click\", () => {\n  // TODO: Call card.classList.toggle(\"dark-mode\")\n});",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 4 Practical · Dark Mode Switch",
            "prompt": "Ensure clicking `#modeBtn` toggles `\"dark-mode\"` on `#toggleCard`.",
            "tasks": [
              "Call `card.classList.toggle(\"dark-mode\")` inside `#modeBtn` click listener"
            ],
            "checks": [
              "Click toggles \"dark-mode\" ON and OFF"
            ],
            "hint": "modeBtn.addEventListener(\"click\", () => card.classList.toggle(\"dark-mode\"));",
            "solution": {
              "js": "const card = document.getElementById(\"toggleCard\");\ndocument.getElementById(\"modeBtn\").addEventListener(\"click\", () => {\n  card.classList.toggle(\"dark-mode\");\n});"
            }
          },
          "theoryQuestions": [
            {
              "q": "What does `el.classList.toggle(\"open\")` do when `\"open\"` is NOT currently on `el`?",
              "difficulty": "Easy",
              "options": [
                "Removes \"open\"",
                "Adds \"open\"",
                "Throws an error",
                "Clears all other classes"
              ],
              "hintByOption": {
                "0": "It removes \"open\" only if \"open\" is already present.",
                "2": "toggle() safely handles both present and absent classes.",
                "3": "classList never erases unrelated classes."
              },
              "answer": 1,
              "why": "When `\"open\"` is missing, `toggle(\"open\")` adds it."
            },
            {
              "q": "Which real-world feature is the classic use case for `classList.toggle(\"dark-mode\")`?",
              "difficulty": "Easy",
              "options": [
                "Converting JSON into a string (applies to a different web development task)",
                "Sorting an array of numbers",
                "Switching between Dark and Light UI themes on button click",
                "Declaring ES6 modules"
              ],
              "hintByOption": {
                "0": "Converting to JSON uses `JSON.stringify()`.",
                "1": "Sorting arrays uses `Array.sort()`.",
                "3": "Modules use `export` and `import`."
              },
              "answer": 2,
              "why": "Flipping CSS theme classes on click is one of `classList.toggle()`’s most common uses."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Starting with no classes, if you run `box.classList.toggle(\"on\")` three times in a row, is `\"on\"` present?",
              "difficulty": "Medium",
              "options": [
                "No",
                "SyntaxError",
                "It adds \"on\" three times (applies to a different web development task)",
                "Yes (add -> remove -> add)"
              ],
              "hintByOption": {
                "0": "Trace step by step: 1st adds, 2nd removes, 3rd adds.",
                "1": "Calling toggle() multiple times is valid JS.",
                "2": "classList never duplicates the same class name."
              },
              "answer": 3,
              "why": "Odd calls add the class; even calls remove it—so after 3 calls `\"on\"` is present."
            },
            {
              "q": "Predict the console output:\n`div.className = \"card dark-mode\";`\n`console.log(div.classList.toggle(\"dark-mode\"));`",
              "difficulty": "Challenge",
              "options": [
                "false (because toggle removed it)",
                "true",
                "\"card\"",
                "undefined"
              ],
              "hintByOption": {
                "1": "Since \"dark-mode\" was already present, toggle REMOVES it and returns false.",
                "2": "toggle() returns a boolean indicating whether the class is now present.",
                "3": "toggle() always returns true or false."
              },
              "answer": 0,
              "why": "Because `\"dark-mode\"` already existed, `toggle()` removes it and returns `false`."
            }
          ]
        },
        {
          "title": "5. Adding & Removing Event Listeners + The Event Object",
          "explanation": "`addEventListener()` attaches JavaScript callbacks to DOM elements without cluttering HTML, and allows multiple listeners on one element. Whenever an event fires, the browser passes an `event` object packed with details.",
          "explanation_ar": "دالة `addEventListener()` هي الطريقة الاحترافية لربط الأحداث بالعناصر من غير ما تلمس الـ `HTML`. ولما الحدث يحصل، المتصفح بيبعتلك `event object` فيه كل التفاصيل زي نوع الحدث والعنصر اللي اتضغط عليه.",
          "analogy": "Think of `event` as an incident report automatically handed to your callback function: it tells you `event.type` (\"what happened\"), `event.target` (\"which element triggered it\"), and mouse/key details.",
          "analogy_ar": "الـ `event object` زي محضر فوري بيوصلك جوه الدالة: بيقولك `event.type` إيه اللي حصل (`click`) و`event.target` أنهي عنصر بالظبط.",
          "commonMistake": "Calling `btn.removeEventListener(\"click\", () => {})` with a fresh arrow function—you MUST pass the exact same named function reference used in `addEventListener`!",
          "details": [
            {
              "heading": "addEventListener & The Event Object",
              "text": "`btn.addEventListener(\"click\", (event) => { ... })` keeps HTML clean and lets multiple listeners share one element. Inspect `event.type`, `event.target`, mouse `clientX`/`clientY`, or `event.key`."
            },
            {
              "heading": "Removing Listeners",
              "text": "`btn.removeEventListener(\"click\", myHandler)` detaches a listener later—only works when `myHandler` is the exact same named function passed to `addEventListener`."
            }
          ],
          "points": [
            "`addEventListener(type, fn)`: Cleanly attaches one or more listeners.",
            "`Event Object`: Exposes `event.type`, `event.target`, coordinates, and `event.key`.",
            "`removeEventListener(type, fn)`: Requires the exact same named function reference."
          ],
          "points_ar": [
            "`addEventListener(type, fn)`: بتربط أكتر من دالة بنفس العنصر بشكل نضيف.",
            "كائن الـ `event`: جواه `event.type` و`event.target` ومكان الماوس أو زرار الكيبورد.",
            "`removeEventListener(type, fn)`: لازم تبعت نفس مرجع الدالة بالاسم عشان تتلغي."
          ],
          "syntax": "function onClick(event) {\n  console.log(event.type, event.target.id);\n}\nbtn.addEventListener(\"click\", onClick);\nbtn.removeEventListener(\"click\", onClick);",
          "code": {
            "html": "<button id=\"actBtn\">Trigger Listener</button>\n<button id=\"offBtn\">Remove Listener</button>",
            "css": "button { padding: 8px 12px; margin-right: 6px; border-radius: 6px; border: 1px solid #94a3b8; cursor: pointer; }",
            "js": "const act = document.getElementById(\"actBtn\");\n// TODO: Attach a \"click\" listener with addEventListener that logs event.type and event.target.id",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 5 Practical · Event Object & Listener",
            "prompt": "Attach a `\"click\"` listener to `#actBtn` that logs `event.type` and `event.target.id`.",
            "tasks": [
              "Use `addEventListener(\"click\", ...)`",
              "Log `event.type` and `event.target.id`"
            ],
            "checks": [
              "Uses addEventListener",
              "Click logs \"click\" & \"actBtn\""
            ],
            "hint": "document.getElementById(\"actBtn\").addEventListener(\"click\", (event) => { console.log(event.type, event.target.id); });",
            "solution": {
              "js": "document.getElementById(\"actBtn\").addEventListener(\"click\", (event) => {\n  console.log(event.type, event.target.id);\n});"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is required for `removeEventListener()` to successfully detach an event listener?",
              "difficulty": "Medium",
              "options": [
                "Passing a brand-new anonymous arrow function (applies to a different web development task)",
                "Passing the exact same named function reference that was passed to addEventListener()",
                "Passing `null` as the second argument",
                "Removing the HTML element from CSS"
              ],
              "hintByOption": {
                "0": "A new anonymous arrow function creates a different object reference in memory.",
                "2": "Passing null will not match the registered callback.",
                "3": "CSS cannot remove JS event listeners."
              },
              "answer": 1,
              "why": "Both `addEventListener` and `removeEventListener` must receive the identical function reference."
            },
            {
              "q": "What information does the `event` object provide inside a listener callback?",
              "difficulty": "Easy",
              "options": [
                "Only CSS margin rules",
                "The server’s database password (applies to a different web development task)",
                "Details like event.type, event.target, mouse coordinates, or pressed key",
                "The user’s browser bookmarks"
              ],
              "hintByOption": {
                "0": "CSS styles live on `element.style`, not the event object.",
                "1": "Browser events never expose server secrets.",
                "3": "Bookmarks are private browser data."
              },
              "answer": 2,
              "why": "The browser populates the `event` object with type, target element, pointer coordinates, and key info."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output when `<button id=\"saveBtn\">Save</button>` is clicked:\n`btn.addEventListener(\"click\", (e) => { console.log(e.type, e.target.id); });`",
              "difficulty": "Easy",
              "options": [
                "Save click",
                "Error",
                "button undefined",
                "click saveBtn"
              ],
              "hintByOption": {
                "0": "e.type is `\"click\"`, and e.target.id is `\"saveBtn\"`, not its text.",
                "1": "The syntax is completely valid.",
                "2": "Both e.type and e.target.id are defined."
              },
              "answer": 3,
              "why": "`e.type` is `\"click\"` and `e.target.id` is `\"saveBtn\"`."
            },
            {
              "q": "Spot the bug: `btn.addEventListener(\"click\", onRun());` runs `onRun` immediately on page load and NEVER on click. Why?",
              "difficulty": "Challenge",
              "options": [
                "Adding `()` calls `onRun()` right away instead of passing the function reference `onRun`",
                "addEventListener only accepts arrow functions",
                "The event name must be `\"onclick\"`",
                "You must use `var` for btn"
              ],
              "hintByOption": {
                "1": "Named function references work great in addEventListener.",
                "2": "addEventListener uses `\"click\"`, NOT `\"onclick\"`.",
                "3": "const/let work cleanly."
              },
              "answer": 0,
              "why": "Pass `onRun` (without parentheses) so the browser calls it only when the click happens."
            }
          ]
        },
        {
          "title": "6. Handling Browser Events, preventDefault() & Event Bubbling",
          "explanation": "Real web apps handle clicks, hover (`mouseover`), keyboard input (`keydown`), and form `submit` events—stopping unwanted browser reloads with `event.preventDefault()` and understanding how events bubble up the DOM tree.",
          "explanation_ar": "في المواقع الحقيقية بنتعامل مع `click` و`mouseover` و`keydown` و`submit`. في الفورم لازم نستخدم `event.preventDefault()` عشان الصفحة متعملش `Refresh`، وكمان نفهم إن الأحداث بتطلع لفوق في الشجرة (`Event Bubbling`).",
          "analogy": "Event Bubbling is like ripples rising from a pebble dropped at the bottom of a pond: clicking a `<button>` inside a `<div>` triggers the button first, then bubbles up to its parent `<div>` and `<body>`.",
          "analogy_ar": "الـ `Event Bubbling` زي فقاعة ميه بتطلع من القاع للسطح: لما تدوس على `<button>` جوه `<div>`، الحدث بيتنفذ على الزرار الأول وبعدين يطلع للأب `<div>` ثم الـ `<body>`.",
          "commonMistake": "Forgetting `event.preventDefault()` inside a form’s `submit` listener—the browser immediately reloads the page and wipes out your JavaScript output!",
          "details": [
            {
              "heading": "Form submit & preventDefault()",
              "text": "By default, submitting an HTML `<form>` sends a page reload. Calling `event.preventDefault()` cancels that reload so JS can read `input.value` and update the DOM smoothly."
            },
            {
              "heading": "Event Bubbling & stopPropagation()",
              "text": "When a child element is clicked, the event fires on the target and bubbles upward through ancestor containers (`button -> div -> body -> document`). Call `event.stopPropagation()` if you need to halt bubbling."
            }
          ],
          "points": [
            "`click` / `mouseover` / `keydown` / `submit`: Core interactive browser events.",
            "`event.preventDefault()`: Stops default browser behavior (e.g., form reload).",
            "`Event Bubbling`: Events propagate from target child upward to parent elements (`stopPropagation()` halts it)."
          ],
          "points_ar": [
            "`click`, `mouseover`, `keydown`, `submit`: أهم أحداث التفاعل في المتصفح.",
            "`event.preventDefault()`: بتوقف التصرف الافتراضي زي إعادة تحميل الصفحة وقت الـ `submit`.",
            "`Event Bubbling`: الحدث بيصعد من الابن للأب، وتقدر توقفه بـ `event.stopPropagation()`."
          ],
          "syntax": "form.addEventListener(\"submit\", (event) => {\n  event.preventDefault(); // Stop page reload\n  console.log(\"Submitted!\");\n});",
          "code": {
            "html": "<form id=\"signup\">\n  <input id=\"nameBox\" type=\"text\" value=\"Yosra\" placeholder=\"Enter name\">\n  <button type=\"submit\">Submit</button>\n</form>\n<p id=\"formMsg\">Waiting...</p>",
            "css": "form { display: flex; gap: 8px; }",
            "js": "const form = document.getElementById(\"signup\");\n// TODO: Attach \"submit\" listener, call event.preventDefault(), update #formMsg to \"Hello, \" + name, and log it",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 6 Practical · Form Submit & preventDefault()",
            "prompt": "Handle `#signup` `\"submit\"` event using `event.preventDefault()`, set `#formMsg` textContent to `\"Hello, \" + name`, and log it.",
            "tasks": [
              "Call `event.preventDefault()`",
              "Update `#formMsg` to `\"Hello, Yosra\"` on submit"
            ],
            "checks": [
              "Calls preventDefault()",
              "Submit updates #formMsg with \"Hello, Yosra\""
            ],
            "hint": "form.addEventListener(\"submit\", (event) => { event.preventDefault(); const v = document.getElementById(\"nameBox\").value; document.getElementById(\"formMsg\").textContent = \"Hello, \" + v; });",
            "solution": {
              "js": "const form = document.getElementById(\"signup\");\nform.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const val = document.getElementById(\"nameBox\").value;\n  document.getElementById(\"formMsg\").textContent = \"Hello, \" + val;\n  console.log(\"Hello,\", val);\n});"
            }
          },
          "theoryQuestions": [
            {
              "q": "What does `event.preventDefault()` do inside a `<form>` `submit` event listener?",
              "difficulty": "Easy",
              "options": [
                "Deletes all `<input>` fields in the form (applies to a different web development task)",
                "Stops the browser from reloading the page on submit",
                "Disables JavaScript execution",
                "Clears the DevTools Console"
              ],
              "hintByOption": {
                "0": "All inputs remain intact so JS can read `.value`.",
                "2": "Your JS handler continues running smoothly.",
                "3": "Console logs remain visible."
              },
              "answer": 1,
              "why": "`event.preventDefault()` cancels the default page reload triggered by form submission."
            },
            {
              "q": "Which method stops an event from bubbling upward from a child button to its parent container?",
              "difficulty": "Medium",
              "options": [
                "event.preventDefault() (applies to a different web development task)",
                "removeEventListener()",
                "event.stopPropagation()",
                "classList.remove()"
              ],
              "hintByOption": {
                "0": "preventDefault() stops default browser actions (like form reload), not bubbling.",
                "1": "removeEventListener() unregisters a listener permanently.",
                "3": "classList.remove() removes a CSS class."
              },
              "answer": 2,
              "why": "`event.stopPropagation()` stops the event from bubbling up to ancestor elements."
            }
          ],
          "practicalQuestions": [
            {
              "q": "When a user clicks a `<button>` inside a `<div>`, and both have click listeners, which runs FIRST during normal bubbling?",
              "difficulty": "Medium",
              "options": [
                "Only the <div> runs",
                "The <div> runs first, then the <button> (applies to a different web development task)",
                "Neither runs",
                "The inner <button> runs first, then the event bubbles up to the <div>"
              ],
              "hintByOption": {
                "0": "Both listeners fire as the event bubbles.",
                "1": "Bubbling goes bottom-up (target -> parent), not top-down.",
                "2": "Both click listeners fire normally."
              },
              "answer": 3,
              "why": "Bubbling triggers the innermost clicked element first and propagates upward through ancestors."
            },
            {
              "q": "Fill in the missing property to read the pressed key inside `input.addEventListener(\"keydown\", e => { console.log(e.___); });`:",
              "difficulty": "Easy",
              "options": [
                "key",
                "value",
                "href",
                "src"
              ],
              "hintByOption": {
                "1": "`.value` belongs to `<input>` elements, not the KeyboardEvent `e`.",
                "2": "`.href` is for `<a>` links.",
                "3": "`.src` is for `<img>` or `<script>`."
              },
              "answer": 0,
              "why": "`event.key` contains the character or key name pressed (e.g., `\"a\"` or `\"Enter\"`)."
            }
          ]
        }
      ]
    },
    {
      "id": "u11l5",
      "lessonNumber": 5,
      "chapterNumber": 15,
      "title": "Methods (match/split/trim/join), ES6, OOP & Modules",
      "summary": "String methods, template literals, map/filter/reduce, destructuring/spread, ES6 classes, inheritance (extends/super) & ES6 modules.",
      "filmHref": "ch15/",
      "topics": [
        {
          "title": "1. String & Array Methods: trim(), split(), join() & match()",
          "explanation": "Real web applications constantly clean messy user inputs, convert between comma-separated strings and arrays, and extract text patterns using `trim()`, `split()`, `join()`, and `match()`.",
          "explanation_ar": "في المواقع الحقيقية دايمًا بننظّف نصوص المستخدم أو نحولها لقوائم: `trim()` تشيل المسافات الزيادة من الطرفين، `split()` تقطّع النص لـ `Array`، `join()` تجمّعها تاني لنص، و`match()` تطلّع أنماط معينة بالـ `RegExp`.",
          "analogy": "Imagine preparing ingredients: `trim()` peels off extra outer spaces, `split()` chops a string into array pieces, `join()` skewers those pieces back together, and `match()` picks out only digits or patterns.",
          "analogy_ar": "زي تجهيز الأكل: `trim()` بتقشّر المسافات اللي على الحرف، `split()` بتقطّع النص لحتت في `Array`، `join()` بترجع تجمّعهم بنوع فاصل جديد، و`match()` بتلقط الأرقام أو الكلمات المطابقة.",
          "commonMistake": "Forgetting that `trim()` only strips spaces from the START and END of a string—it keeps single or multiple spaces in the middle untouched.",
          "details": [
            {
              "heading": "trim(), split() & join()",
              "text": "`str.trim()` removes leading and trailing whitespace. `str.split(sep)` divides a string into an array of substrings. `arr.join(sep)` combines array items back into one formatted string."
            },
            {
              "heading": "Pattern Matching with match()",
              "text": "`str.match(/regex/)` searches a string against a regular expression (such as `/\\d+/` for digits) and returns an array of matches (or `null` if none found)."
            }
          ],
          "points": [
            "`trim()`: Removes whitespace from both ends of a string.",
            "`split(sep)`: Divides a string into an `Array`.",
            "`join(sep)`: Combines an `Array` into a `String`.",
            "`match(regex)`: Extracts pattern matches from text (returns array or `null`)."
          ],
          "points_ar": [
            "`trim()`: بتشيل المسافات الفاضية من بداية ونهاية النص.",
            "`split(sep)`: بتقسّم النص إلى `Array` حسب الفاصل.",
            "`join(sep)`: بتدمج عناصر الـ `Array` في نص واحد بفاصل معين.",
            "`match(regex)`: بتبحث عن نمط (`RegExp`) جوه النص وترجّع المطابقات."
          ],
          "syntax": "const cleaned = \"  HTML,CSS,JS  \".trim();\nconst arr = cleaned.split(\",\");     // [\"HTML\", \"CSS\", \"JS\"]\nconst out = arr.join(\" | \");        // \"HTML | CSS | JS\"\n\"Order #42\".match(/\\d+/);           // [\"42\"]",
          "code": {
            "html": "<p id=\"strOut\">Result</p>",
            "css": "",
            "js": "const raw = \"  a-b-c  \";\n// TODO: Clean raw with trim(), split(\"-\"), join(\" / \") and match digits from \"Code 99\" with match(/\\d+/), then log both",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Clean, Split & Join",
            "prompt": "Clean `\"  a-b-c  \"` using `.trim()`, `.split(\"-\")`, and `.join(\" / \")`, and log `\"a / b / c\"`. Also match digits from `\"Code 99\"` with `.match(/\\d+/)`.",
            "tasks": [
              "Use `.trim()`, `.split(\"-\")`, and `.join(\" / \")`",
              "Use `.match(/\\d+/)` on `\"Code 99\"`",
              "Log `\"a / b / c\"` and `\"99\"`"
            ],
            "checks": [
              "Uses trim/split/join/match",
              "Logs \"a / b / c\" & \"99\""
            ],
            "hint": "console.log(\"  a-b-c  \".trim().split(\"-\").join(\" / \")); console.log(\"Code 99\".match(/\\d+/)[0]);",
            "solution": {
              "js": "const out = \"  a-b-c  \".trim().split(\"-\").join(\" / \");\nconst num = \"Code 99\".match(/\\d+/)[0];\nconsole.log(out);\nconsole.log(num);"
            }
          },
          "theoryQuestions": [
            {
              "q": "How do `split()` and `join()` differ when transforming strings and arrays?",
              "difficulty": "Easy",
              "options": [
                "Both always return numbers",
                "split() converts a string into an array; join() converts an array into a string",
                "split() strips spaces while join() sorts alphabetically (applies to a different web development task)",
                "Both modify arrays in place only"
              ],
              "hintByOption": {
                "0": "split() returns an array and join() returns a string.",
                "2": "Stripping spaces is `trim()`, and sorting is `sort()`.",
                "3": "split() is a String method."
              },
              "answer": 1,
              "why": "`split()` divides a string into an array; `join()` combines array items into a string."
            },
            {
              "q": "What does `trim()` remove from `\"   Hello World   \"`?",
              "difficulty": "Easy",
              "options": [
                "All spaces, including the space between Hello and World (applies to a different web development task)",
                "Only trailing spaces at the end",
                "Whitespace from BOTH the start and end, leaving \"Hello World\"",
                "All vowels"
              ],
              "hintByOption": {
                "0": "Spaces in the middle of the string are preserved.",
                "1": "trim() removes spaces from both start and end.",
                "3": "trim() only removes whitespace characters."
              },
              "answer": 2,
              "why": "`trim()` strips leading and trailing whitespace without touching internal spaces."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`console.log([\"2026\", \"11\", \"30\"].join(\"-\"));`",
              "difficulty": "Easy",
              "options": [
                "[\"2026-11-30\"]",
                "\"20261130\"",
                "2026",
                "\"2026-11-30\""
              ],
              "hintByOption": {
                "0": "join() returns a string, not an array.",
                "1": "The separator `\"-\"` is placed between each item.",
                "2": "join() combines all elements."
              },
              "answer": 3,
              "why": "`join(\"-\")` inserts `\"-\"` between elements and returns `\"2026-11-30\"`."
            },
            {
              "q": "Predict the output:\n`console.log(\"Room 204\".match(/\\d+/)[0]);`",
              "difficulty": "Medium",
              "options": [
                "\"204\"",
                "null",
                "\"Room\"",
                "\"2\""
              ],
              "hintByOption": {
                "1": "\"204\" matches `\\d+`, so it does not return null.",
                "2": "`\\d+` matches digits, not letters.",
                "3": "The `+` quantifier matches one or more consecutive digits (`\"204\"`)."
              },
              "answer": 0,
              "why": "`/\\d+/` matches the full digit sequence `\"204\"`."
            }
          ]
        },
        {
          "title": "2. ES6 Template Literals (`${}`) & Multiline Strings",
          "explanation": "ES6 (ECMAScript 2015) modernized strings with Template Literals wrapped in backticks (`` ` ``). They eliminate awkward `+` concatenation and let you embed variables, expressions, and line breaks directly.",
          "explanation_ar": "في تحديث `ES6` (سنة 2015) ظهرت الـ `Template Literals` بالـ `backticks` (`` ` ``). بدل ما تقعد تجمع النصوص بـ `+` وعلامات تنصيص، بتحط أي متغير أو عملية حسابية جوه `${}` بكل سهولة وتقدر تنزل سطر جديد عادي.",
          "analogy": "Think of old `+` quotes like gluing cut-out words together, while template literals are a fill-in-the-blank form where `${product}` and `${price}` drop right into place.",
          "analogy_ar": "الطريقة القديمة بالـ `+` زي ما تقص وتلزق ورق، إنما الـ `Template Literals` زي استمارة جاهزة بتحط المتغيرات جوه خانات `${...}` في نفس السطر.",
          "commonMistake": "Writing `${name}` inside regular single (`'...`) or double (`\"...\"`) quotes—interpolation ONLY works inside backticks (`` ` ``)!",
          "details": [
            {
              "heading": "String Interpolation",
              "text": "Inside backticks `` ` ``, any valid JavaScript expression inside `${...}` (variables, math like `${a + b}`, ternary expressions, or function calls) is evaluated and inserted into the string."
            },
            {
              "heading": "Multiline Strings",
              "text": "Pressing Enter inside backticks preserves newlines cleanly without needing `+` or `\\n` escapes."
            }
          ],
          "points": [
            "Wrapped in backticks `` `...` `` (NOT single or double quotes).",
            "`${expression}` embeds variables, math, or function calls cleanly.",
            "Supports multiline strings directly without `+` concatenation."
          ],
          "points_ar": [
            "بتتكتب جوه علامات `` `...` `` (الـ `Backticks`، مش علامات تنصيص عادية).",
            "`${expression}` بتعوض عن المتغيرات والعمليات الحسابية جوه النص.",
            "بتدعم النزول لسطر جديد مباشرة من غير `+`."
          ],
          "syntax": "const product = \"Smartphone\";\nconst price = 1200;\nconsole.log(`Product: ${product}, Price: ${price} USD`);",
          "code": {
            "html": "<pre id=\"tplOut\"></pre>",
            "css": "",
            "js": "const name = \"Asmaa\";\nconst a = 40;\nconst b = 55;\n// TODO: Use backticks and ${} to console.log(\"Student: Asmaa, Total: 95\")",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 2 Practical · Template Literal Card",
            "prompt": "Using backticks and `${}`, log `` `Student: ${name}, Total: ${a + b}` `` for `name = \"Asmaa\"`, `a = 40`, `b = 55`.",
            "tasks": [
              "Use backticks and `${...}` interpolation",
              "Log `\"Student: Asmaa, Total: 95\"`"
            ],
            "checks": [
              "Uses template literal `${}`",
              "Logs \"Student: Asmaa, Total: 95\""
            ],
            "hint": "const name = \"Asmaa\", a = 40, b = 55; console.log(`Student: ${name}, Total: ${a + b}`);",
            "solution": {
              "js": "const name = \"Asmaa\";\nconst a = 40;\nconst b = 55;\nconsole.log(`Student: ${name}, Total: ${a + b}`);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which statement about ES6 Template Literals is TRUE?",
              "difficulty": "Easy",
              "options": [
                "They use single quotes (' ') for interpolation",
                "They use backticks (` `) and allow embedding variables, expressions, and multiple lines cleanly",
                "They only allow arithmetic inside ${} and not variables (applies to a different web development task)",
                "They still require `+` for every line break"
              ],
              "hintByOption": {
                "0": "Single quotes never interpolate `${}`.",
                "2": "Variables, ternary expressions, and function calls all work inside `${}`.",
                "3": "Multiline backtick strings need no `+` operator."
              },
              "answer": 1,
              "why": "ES6 Template Literals use backticks (`` ` ``) for `${}` interpolation and multiline strings."
            },
            {
              "q": "What does `ES6` stand for and in which year was it standardized?",
              "difficulty": "Medium",
              "options": [
                "Edge Syntax 2020",
                "External Script 6 in 2009",
                "ECMAScript 2015",
                "Easy Strings 2005"
              ],
              "hintByOption": {
                "0": "It is ECMAScript 2015.",
                "1": "ES5 was standardized in 2009; ES6 is ECMAScript 2015.",
                "3": "ES6 was released in 2015."
              },
              "answer": 2,
              "why": "ES6 is officially ECMAScript 2015, the major update after ES5 (2009)."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const x = 5;`\n`console.log(`Value: ${x * 2}`);`",
              "difficulty": "Easy",
              "options": [
                "Value: ${x * 2}",
                "Value: 5 * 2",
                "SyntaxError",
                "Value: 10"
              ],
              "hintByOption": {
                "0": "Backticks evaluate `${x * 2}` rather than printing it literally.",
                "1": "The multiplication `5 * 2` executes inside `${}`.",
                "2": "The syntax is completely valid."
              },
              "answer": 3,
              "why": "Inside backticks, `${x * 2}` evaluates to `10`."
            },
            {
              "q": "Spot the bug: `const user = \"Ali\"; console.log(\"Hi ${user}\");` prints `\"Hi ${user}\"` instead of `\"Hi Ali\"`. Why?",
              "difficulty": "Medium",
              "options": [
                "It used double quotes `\"...\"` instead of backticks `` `...` ``",
                "The variable must be `let` instead of `const`",
                "Template literals use `#{}` instead of `${}`",
                "console.log does not support strings"
              ],
              "hintByOption": {
                "1": "const works fine in template literals.",
                "2": "JavaScript template literals use `${}`.",
                "3": "console.log prints strings normally."
              },
              "answer": 0,
              "why": "String interpolation `${...}` only works inside backticks `` `...` ``."
            }
          ]
        },
        {
          "title": "3. ES6 Array Methods: map(), filter() & reduce()",
          "explanation": "ES6 array methods `map()`, `filter()`, and `reduce()` let you transform, filter, and summarize lists cleanly with arrow functions—without mutating the original array.",
          "explanation_ar": "دوال المصفوفات في `ES6` (`map` و`filter` و`reduce`) بتخليك تعالج البيانات من غير `for` loops معقدة ومن غير ما تعدّل المصفوفة الأصلية: `map()` تعدّل كل عنصر، `filter()` تصفي اللي يحقق الشرط، و`reduce()` تجمّع الكل في قيمة واحدة.",
          "analogy": "Think of an online store checkout: `map()` applies a 10% discount to every price tag, `filter()` keeps only items under 300 EGP, and `reduce()` adds them up into one final receipt total.",
          "analogy_ar": "تخيل كاشير أونلاين: `map()` بتعمل خصم 10% على كل منتج، `filter()` بتسيب الحاجات الأقل من 300 جنيه بس، و`reduce()` بتجمع الفاتورة كلها في رقم واحد.",
          "commonMistake": "Forgetting the initial value `0` in `prices.reduce((sum, p) => sum + p, 0)`—on an empty array without `0`, `reduce()` throws a `TypeError`!",
          "details": [
            {
              "heading": "map() & filter()",
              "text": "`map(fn)` applies `fn` to every item and returns a new array of the same length. `filter(fn)` returns a new array containing only items where `fn` returns `true`."
            },
            {
              "heading": "reduce()",
              "text": "`reduce((accumulator, item) => ..., initialValue)` folds all elements into a single result (such as a sum, product, or maximum value). None of the three mutate the original array."
            }
          ],
          "points": [
            "`map()`: Transforms every element -> returns a new array.",
            "`filter()`: Keeps elements passing a condition -> returns a new array.",
            "`reduce()`: Aggregates all elements -> returns ONE single value."
          ],
          "points_ar": [
            "`map()`: بتعدّل كل عنصر وترجّع مصفوفة جديدة بنفس الطول.",
            "`filter()`: بترجّع مصفوفة جديدة فيها العناصر اللي حققت الشرط بس.",
            "`reduce()`: بتدمج كل العناصر في قيمة واحدة نهائية زي المجموع الكلي."
          ],
          "syntax": "const prices = [100, 200, 300, 400];\nconst disc = prices.map(p => p * 0.9);          // [90, 180, 270, 360]\nconst cheap = prices.filter(p => p < 300);      // [100, 200]\nconst total = prices.reduce((s, p) => s + p, 0); // 1000",
          "code": {
            "html": "<p>Check Console Output for filter() and reduce().</p>",
            "css": "",
            "js": "const nums = [5, 12, 8, 20];\n// TODO: Filter nums >= 10, sum them with reduce((s, n) => s + n, 0), and console.log(32)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 3 Practical · Filter & Reduce Cart",
            "prompt": "Given `const nums = [5, 12, 8, 20];`, use `filter(n => n >= 10)` and `reduce((s, n) => s + n, 0)` to log `32`.",
            "tasks": [
              "Filter values `>= 10` (`[12, 20]`)",
              "Reduce to sum `32` and log it"
            ],
            "checks": [
              "Uses filter & reduce",
              "Logs 32"
            ],
            "hint": "const sum = [5, 12, 8, 20].filter(n => n >= 10).reduce((s, n) => s + n, 0); console.log(sum);",
            "solution": {
              "js": "const nums = [5, 12, 8, 20];\nconst sum = nums.filter(n => n >= 10).reduce((s, n) => s + n, 0);\nconsole.log(sum);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which statement about `map()`, `filter()`, and `reduce()` is TRUE?",
              "difficulty": "Easy",
              "options": [
                "map() modifies the original array directly (applies to a different web development task)",
                "filter() keeps elements matching a condition and returns a new array",
                "reduce() always returns an array",
                "None of them accept arrow functions"
              ],
              "hintByOption": {
                "0": "map() returns a brand-new array and leaves the original unchanged.",
                "2": "reduce() folds an array down to a single aggregated value.",
                "3": "All three are commonly paired with arrow functions."
              },
              "answer": 1,
              "why": "`filter()` returns a new array containing only elements that satisfy the test callback."
            },
            {
              "q": "Which ES6 array method aggregates an array of item prices into one total cart sum?",
              "difficulty": "Easy",
              "options": [
                "map()",
                "filter()",
                "reduce()",
                "split()"
              ],
              "hintByOption": {
                "0": "map() returns an array of transformed prices.",
                "1": "filter() returns a subset array.",
                "3": "split() is a String method."
              },
              "answer": 2,
              "why": "`reduce((sum, price) => sum + price, 0)` combines all prices into one single sum."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const nums = [100, 200, 300, 400];`\n`console.log(nums.filter(p => p < 250));`",
              "difficulty": "Easy",
              "options": [
                "[300, 400]",
                "[90, 180]",
                "300",
                "[100, 200]"
              ],
              "hintByOption": {
                "0": "Those are `>= 250`, not `< 250`.",
                "1": "filter() keeps original values without multiplying by 0.9.",
                "2": "filter() returns an array, not a single number."
              },
              "answer": 3,
              "why": "Only `100` and `200` satisfy `p < 250`."
            },
            {
              "q": "Predict the output:\n`console.log([2, 4, 6].map(n => n * 2).reduce((a, b) => a + b, 0));`",
              "difficulty": "Challenge",
              "options": [
                "24",
                "12",
                "[4, 8, 12]",
                "48"
              ],
              "hintByOption": {
                "1": "12 is the sum BEFORE doubling with `.map(n => n * 2)`.",
                "2": "`.reduce()` folds `[4, 8, 12]` into a single number.",
                "3": "Check arithmetic: 4 + 8 + 12 = 24."
              },
              "answer": 0,
              "why": "`.map()` produces `[4, 8, 12]`, then `.reduce()` sums `4 + 8 + 12 = 24`."
            }
          ]
        },
        {
          "title": "4. ES6 Destructuring, Spread (...) & Arrow Functions",
          "explanation": "ES6 destructuring unpacks values from arrays or objects directly into variables, while the spread operator (`...`) expands elements to copy or combine arrays and objects cleanly.",
          "explanation_ar": "الـ `Destructuring` بيفرّغ عناصر الـ `Array` أو خصائص الـ `Object` في متغيرات بسطر واحد، والـ `Spread Operator` (`...`) بيفرد العناصر عشان تنسخ أو تدمج مصفوفات وكائنات بنضافة.",
          "analogy": "Destructuring is unpacking a suitcase directly into labeled dresser drawers (`const [first, second] = bag`), while Spread (`...`) pours all items from two bags into one larger bag.",
          "analogy_ar": "الـ `Destructuring` زي ما تفضّي شنطة السفر في الأدراج مباشرة، والـ `Spread` (`...`) زي ما تصب محتويات شنطتين جوه شنطة واحدة كبيرة.",
          "commonMistake": "Writing `const { title } = arr` on an array or `const [a] = obj` on a plain object—arrays destructure with `[ ]` by position, while objects destructure with `{ }` by exact property key!",
          "details": [
            {
              "heading": "Array & Object Destructuring",
              "text": "`const [first, second] = [\"HTML\", \"CSS\", \"JS\"];` unpacks by index. `const { name, age } = student;` unpacks matching property names from an object."
            },
            {
              "heading": "Spread Operator (...)",
              "text": "`const merged = [...arr1, ...arr2];` copies elements into a new array without mutating `arr1` or `arr2`. It also copies/merges object properties: `{ ...user, role: \"Admin\" }`."
            }
          ],
          "points": [
            "`Array Destructuring`: `const [a, b] = arr;` (unpacks by position).",
            "`Object Destructuring`: `const { name } = user;` (unpacks by property key).",
            "`Spread (...)`: Copies and merges arrays/objects cleanly without mutation."
          ],
          "points_ar": [
            "تفكيك المصفوفات: `const [a, b] = arr;` بتاخد بالترتيب.",
            "تفكيك الكائنات: `const { name } = user;` بتاخد بنفس اسم الخاصية.",
            "الـ `Spread (...)`: بتنسخ وتدمج المصفوفات والكائنات من غير ما تعدّل الأصل."
          ],
          "syntax": "const [a, b] = [10, 20];\nconst { name } = { name: \"Yosra\", age: 22 };\nconst all = [...[1, 2], 3, 4]; // [1, 2, 3, 4]",
          "code": {
            "html": "<p>Check Console Output for Destructuring & Spread.</p>",
            "css": "",
            "js": "const device = { brand: \"Dell\", year: 2026 };\nconst base = [1, 2];\n// TODO: Destructure { brand } from device, spread base with 3 into merged, and log brand and merged",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 4 Practical · Unpack & Spread",
            "prompt": "Destructure `const { brand } = { brand: \"Dell\", year: 2026 };`, spread `[1, 2]` with `3` into `[1, 2, 3]`, and log `brand` and the merged array.",
            "tasks": [
              "Use object destructuring `{ brand }`",
              "Use spread `[...arr, 3]`",
              "Log `\"Dell\"` and `[1, 2, 3]`"
            ],
            "checks": [
              "Uses destructuring & spread (...)",
              "Logs Dell and 1, 2, 3"
            ],
            "hint": "const { brand } = { brand: \"Dell\", year: 2026 }; const nums = [...[1, 2], 3]; console.log(brand, nums);",
            "solution": {
              "js": "const { brand } = { brand: \"Dell\", year: 2026 };\nconst base = [1, 2];\nconst merged = [...base, 3];\nconsole.log(brand, merged);"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is `Array Destructuring` used for in ES6?",
              "difficulty": "Easy",
              "options": [
                "Deleting every item from an array",
                "Unpacking array elements directly into individual variables",
                "Sorting array elements alphabetically (applies to a different web development task)",
                "Converting an array into an HTML tag"
              ],
              "hintByOption": {
                "0": "Destructuring reads values without deleting the source array.",
                "2": "Sorting uses `.sort()`.",
                "3": "DOM rendering creates HTML elements."
              },
              "answer": 1,
              "why": "`const [first, second] = arr;` unpacks array items into individual variables cleanly."
            },
            {
              "q": "What does the `...` spread operator do in `const copy = [...items, \"New\"];`?",
              "difficulty": "Medium",
              "options": [
                "Creates an infinite loop",
                "Divides every number by 3",
                "Expands all elements of items into the new array without mutating items",
                "Converts items into a JSON error (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "Spread evaluates once in place.",
                "1": "Three dots `...` is spread/rest syntax, not division.",
                "3": "Spread is valid ES6 JavaScript syntax."
              },
              "answer": 2,
              "why": "Spread unpacks the existing elements of `items` into a fresh array alongside `\"New\"`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Predict the output:\n`const [a, , c] = [\"HTML\", \"CSS\", \"JS\"];`\n`console.log(a, c);`",
              "difficulty": "Medium",
              "options": [
                "HTML CSS",
                "CSS JS",
                "undefined JS",
                "HTML JS"
              ],
              "hintByOption": {
                "0": "The extra comma `, ,` skips index 1 (\"CSS\").",
                "1": "`a` takes index 0 (\"HTML\").",
                "2": "`a` gets `\"HTML\"` at index 0."
              },
              "answer": 3,
              "why": "Array destructuring skips the second slot via `, ,` and assigns `a = \"HTML\"` and `c = \"JS\"`."
            },
            {
              "q": "Predict the output:\n`const { age } = { name: \"Yosra\", age: 22 };`\n`console.log(age);`",
              "difficulty": "Easy",
              "options": [
                "22",
                "\"Yosra\"",
                "undefined",
                "SyntaxError"
              ],
              "hintByOption": {
                "1": "Object destructuring matches by key name (`age`), not position.",
                "2": "The key `age` exists and equals 22.",
                "3": "Object destructuring syntax is valid ES6."
              },
              "answer": 0,
              "why": "`const { age }` extracts the matching `age` property (`22`)."
            }
          ]
        },
        {
          "title": "5. Modern OOP: Classes, Constructors & Instances (new)",
          "explanation": "Object-Oriented Programming (OOP) organizes software around objects combining properties (data) and methods (actions). ES6 introduces `class` as a clean blueprint for stamping out object instances with `new`.",
          "explanation_ar": "البرمجة الكائنية (`OOP`) بتنظم الكود في شكل كائنات ليها خصائص (`Properties`) وأفعال (`Methods`). في `ES6` بنعمل قالب موحّد اسمه `class` وجواه `constructor()` بيتندى تلقائي أول ما نعمل نسخة جديدة بكلمة `new`.",
          "analogy": "A `class` is an architect’s house blueprint, `constructor()` builds the foundation and sets room colors when construction starts, and `new Car(...)` builds real cars you can actually drive.",
          "analogy_ar": "الـ `class` زي الرسم الهندسي للعربية، والـ `constructor()` هو اللي بيركّب الماركة والموديل أول ما تتصنع، و`new Car(...)` بتطلع عربية حقيقية تمشي بيها.",
          "commonMistake": "Calling a class without `new` (`Car(\"Toyota\")`) or writing methods inside `constructor()` instead of directly in the `class` body.",
          "details": [
            {
              "heading": "class & constructor()",
              "text": "A class can have at most ONE `constructor()` method (optional if no setup is needed). It runs automatically when `new ClassName(...)` executes to assign properties on `this`."
            },
            {
              "heading": "Class Methods & Instances",
              "text": "Methods like `drive()`, `greet()`, or `display()` are defined inside the `class` body outside the constructor and shared by every instance created with `new`."
            }
          ],
          "points": [
            "`OOP`: Organizes code into objects with properties (data) and methods (behavior).",
            "`class`: ES6 blueprint for creating uniform objects.",
            "`constructor()`: Runs automatically on `new` to initialize `this` properties.",
            "`new ClassName(...)`: Instantiates a new object instance from the class."
          ],
          "points_ar": [
            "`OOP`: أسلوب برمجة بينظّم الكود في كائنات بخصائص ودوال.",
            "`class`: القالب الأساسي اللي بنبني منه الكائنات.",
            "`constructor()`: دالة خاصة بتشتغل تلقائي أول ما تنفذ `new` لتجهيز الخصائص.",
            "`new ClassName(...)`: بتنشئ نسخة حقيقية (`Instance`) من القالب."
          ],
          "syntax": "class Car {\n  constructor(brand, model) {\n    this.brand = brand;\n    this.model = model;\n  }\n  drive() { console.log(`Driving a ${this.brand} ${this.model}`); }\n}\nlet myCar = new Car(\"Toyota\", \"Camry\");",
          "code": {
            "html": "<p id=\"oopOut\">OOP Output</p>",
            "css": "",
            "js": "// TODO: Define class Person with constructor(name, age) and greet() returning `Hello, I'm ${this.name}`, then log new Person(\"Yosra\", 25).greet()",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 5 Practical · Build a Person Class",
            "prompt": "Define `class Person` with `constructor(name, age)` and `greet()` returning `` `Hello, I'm ${this.name}` ``. Create `new Person(\"Yosra\", 25)` and log `greet()`.",
            "tasks": [
              "Define `class Person` with `constructor` & `greet()`",
              "Instantiate with `new Person(\"Yosra\", 25)`",
              "Log `\"Hello, I'm Yosra\"`"
            ],
            "checks": [
              "Uses class, constructor & new",
              "Logs \"Hello, I'm Yosra\""
            ],
            "hint": "class Person { constructor(name, age) { this.name = name; this.age = age; } greet() { return `Hello, I'm ${this.name}`; } }",
            "solution": {
              "js": "class Person {\n  constructor(name, age) {\n    this.name = name;\n    this.age = age;\n  }\n  greet() {\n    return `Hello, I'm ${this.name}`;\n  }\n}\nconst p1 = new Person(\"Yosra\", 25);\nconsole.log(p1.greet());"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is the main purpose of a `constructor()` inside an ES6 class?",
              "difficulty": "Easy",
              "options": [
                "To destroy objects when a page closes (applies to a different web development task)",
                "To initialize object properties automatically when a new instance is created",
                "To export modules across files",
                "To create database schemas"
              ],
              "hintByOption": {
                "0": "Constructors run at creation, not destruction.",
                "2": "Modules use `export` and `import`.",
                "3": "Classes model objects in memory, not SQL schemas."
              },
              "answer": 1,
              "why": "`constructor()` executes automatically when `new ClassName()` runs to initialize properties."
            },
            {
              "q": "Which statement about ES6 classes is TRUE?",
              "difficulty": "Medium",
              "options": [
                "A class can have multiple constructors with the same name (applies to a different web development task)",
                "All class methods must be written inside constructor()",
                "A class can have at most ONE constructor, and the constructor is optional",
                "Objects are created using Class.create()"
              ],
              "hintByOption": {
                "0": "Having more than one `constructor` throws a SyntaxError.",
                "1": "Methods belong directly inside the class body, outside `constructor()`.",
                "3": "Instances are created using the `new` keyword."
              },
              "answer": 2,
              "why": "ES6 classes allow at most one optional `constructor()`, with methods defined directly in the class body."
            }
          ],
          "practicalQuestions": [
            {
              "q": "How do you create an object instance from:\n`class Car { constructor(brand) { this.brand = brand; } }`?",
              "difficulty": "Easy",
              "options": [
                "Car(\"Toyota\");",
                "Car.new(\"Toyota\");",
                "let myCar = Car.create(\"Toyota\");",
                "let myCar = new Car(\"Toyota\");"
              ],
              "hintByOption": {
                "0": "Calling a class without `new` throws a TypeError.",
                "1": "JavaScript uses `new Car(...)`, not `Car.new(...)`.",
                "2": "Classes have no built-in `.create()` method."
              },
              "answer": 3,
              "why": "Always use the `new` keyword: `let myCar = new Car(\"Toyota\");`."
            },
            {
              "q": "Predict the output:\n`class Box { constructor(v) { this.v = v; } show() { return this.v * 2; } }`\n`console.log(new Box(7).show());`",
              "difficulty": "Medium",
              "options": [
                "14",
                "7",
                "undefined",
                "TypeError"
              ],
              "hintByOption": {
                "1": "`show()` multiplies `this.v` by 2.",
                "2": "`show()` includes a `return` statement.",
                "3": "`new Box(7)` creates a valid instance and calls `.show()`."
              },
              "answer": 0,
              "why": "`new Box(7)` sets `this.v = 7`, and `.show()` returns `7 * 2 = 14`."
            }
          ]
        },
        {
          "title": "6. OOP Inheritance: extends & super()",
          "extra": true,
          "explanation": "Inheritance (an extra OOP concept beyond the printed Unit 11 booklet) lets a child class reuse all properties and methods from a parent class using `extends` and initialize parent state with `super()`.",
          "explanation_ar": "الوراثة (`Inheritance`) مفهوم متقدم ومفيد جدًا في الـ `OOP`: بتخلي كلاس جديد (`Child`) يورث كل خصائص ودوال كلاس قديم (`Parent`) باستخدام `extends`، وينادي `constructor` الأب بكلمة `super()`.",
          "analogy": "Think of `Vehicle` as the base blueprint (brand + wheels) and `ElectricCar extends Vehicle` as upgrading that blueprint with a battery range—you don’t redesign the wheels from scratch.",
          "analogy_ar": "تخيل كلاس `Vehicle` فيه الأساسيات زي الماركة، وكلاس `ElectricCar extends Vehicle` بيورث الأساسيات دي ويضيف عليها سعة البطارية من غير ما يعيد الكتابة من الصفر.",
          "commonMistake": "Accessing `this.range = range;` inside a subclass `constructor()` BEFORE calling `super(...)`—JavaScript throws a `ReferenceError` until `super()` runs!",
          "details": [
            {
              "heading": "extends & super()",
              "text": "`class Child extends Parent` inherits all parent methods automatically. Inside `Child`’s `constructor()`, calling `super(args)` invokes the parent constructor so `this` is initialized before adding child-specific properties."
            },
            {
              "heading": "Overriding & Reusing Parent Methods",
              "text": "A subclass can define new methods or override a parent method while still calling `super.methodName()` to extend its behavior."
            }
          ],
          "points": [
            "`extends`: Creates a child class inheriting properties and methods from a parent class.",
            "`super(...)`: Calls the parent constructor—MUST run before using `this` in a subclass.",
            "Subclasses can add specialized properties or override parent methods cleanly."
          ],
          "points_ar": [
            "`extends`: بتنشئ كلاس ابن يورث كل خصائص ودوال الكلاس الأب.",
            "`super(...)`: بتنادي `constructor` الأب—ولازم تتكتب قبل استخدام `this`.",
            "الابن يقدر يضيف خصائص جديدة أو يعدّل دالة ورثها من الأب."
          ],
          "syntax": "class ElectricCar extends Car {\n  constructor(brand, model, range) {\n    super(brand, model);\n    this.range = range;\n  }\n}",
          "code": {
            "html": "<p id=\"inhOut\">Inheritance Output</p>",
            "css": "",
            "js": "class Vehicle {\n  constructor(brand) { this.brand = brand; }\n}\n// TODO: Create class Bike extends Vehicle with constructor(brand, gears) calling super(brand), then log new Bike(\"Trek\", 21) brand and gears",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 6 Practical · Subclass with extends & super()",
            "prompt": "Extend `Vehicle` with `class Bike extends Vehicle` adding `gears` via `super(brand)` and logging `new Bike(\"Trek\", 21)` brand & gears.",
            "tasks": [
              "Use `extends Vehicle` and `super(brand)`",
              "Instantiate `new Bike(\"Trek\", 21)` and log `\"Trek\"` & `21`"
            ],
            "checks": [
              "Uses extends & super",
              "Logs Trek & 21"
            ],
            "hint": "class Bike extends Vehicle { constructor(brand, gears) { super(brand); this.gears = gears; } }",
            "solution": {
              "js": "class Vehicle {\n  constructor(brand) { this.brand = brand; }\n}\nclass Bike extends Vehicle {\n  constructor(brand, gears) {\n    super(brand);\n    this.gears = gears;\n  }\n}\nconst b = new Bike(\"Trek\", 21);\nconsole.log(b.brand, b.gears);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Inside a child class `constructor()`, what MUST you call before assigning `this.prop`?",
              "difficulty": "Easy",
              "options": [
                "return this",
                "super(...)",
                "export default",
                "new Parent()"
              ],
              "hintByOption": {
                "0": "Constructors implicitly return `this`; returning early skips setup.",
                "2": "export default is for ES6 modules.",
                "3": "Creating a separate parent instance does not initialize `this` in the subclass."
              },
              "answer": 1,
              "why": "`super(...)` runs the parent constructor and initializes `this` for the child instance."
            },
            {
              "q": "Which keyword creates a subclass that inherits methods from a parent class?",
              "difficulty": "Easy",
              "options": [
                "implements",
                "inherits",
                "extends",
                "imports"
              ],
              "hintByOption": {
                "0": "`implements` is not a JavaScript runtime keyword.",
                "1": "`inherits` is not valid ES6 class syntax.",
                "3": "`import` loads modules, not class inheritance."
              },
              "answer": 2,
              "why": "`class Child extends Parent` establishes class inheritance in ES6."
            }
          ],
          "practicalQuestions": [
            {
              "q": "If `Dog extends Animal` and `Animal` defines `eat() { return \"Eating\"; }`, what does `new Dog().eat()` return?",
              "difficulty": "Easy",
              "options": [
                "null",
                "undefined",
                "TypeError",
                "\"Eating\""
              ],
              "hintByOption": {
                "0": "eat() returns `\"Eating\"`.",
                "1": "eat() returns `\"Eating\"` and Dog inherits eat().",
                "2": "Subclasses inherit parent methods automatically."
              },
              "answer": 3,
              "why": "`Dog` inherits all methods from `Animal`, so `new Dog().eat()` returns `\"Eating\"`."
            },
            {
              "q": "Spot the bug:\n`class EV extends Car { constructor(b, r) { this.r = r; super(b); } }` throws a `ReferenceError`. Why?",
              "difficulty": "Challenge",
              "options": [
                "Because `super(b)` MUST be called BEFORE accessing `this`",
                "Because `EV` needs two constructors",
                "Because `this.r` is too short",
                "Because classes cannot extend `Car`"
              ],
              "hintByOption": {
                "1": "A class can only have one constructor.",
                "2": "Property name length does not matter.",
                "3": "Any class can be extended with `extends`."
              },
              "answer": 0,
              "why": "Calling `this` before `super()` throws `ReferenceError: Must call super constructor in derived class before accessing this`."
            }
          ]
        },
        {
          "title": "7. ES6 Modules: export, import & type=\"module\"",
          "explanation": "ES6 Modules let you split large JavaScript applications into focused, reusable files. One file shares constants, functions, or classes with `export`, and another brings them in with `import`—running natively in modern browsers when `<script type=\"module\">` is set.",
          "explanation_ar": "الـ `ES6 Modules` بتخلّيك تقسّم كود المشروع الكبير لملفات صغيرة ومنظمة: ملف يصدّر الدوال أو الثوابت بـ `export`، والتاني يستوردهم بـ `import`، ولازم في الـ `HTML` تحط `type=\"module\"` في تاج الـ `<script>`.",
          "analogy": "Modules are like kitchen appliances: `math.js` exports a blender and a toaster, `main.js` imports only what it needs, and `<script type=\"module\">` plugs the power strip into the HTML page.",
          "analogy_ar": "الـ `Modules` زي وحدات جاهزة: ملف `math.js` بيصدّر الدوال بـ `export`، وملف `main.js` بيطلب اللي محتاجه بـ `import`، وتاج `<script type=\"module\">` هو الفيشة اللي بتشغّلهم في المتصفح.",
          "commonMistake": "Writing `import { add } from \"./math.js\"` while forgetting `type=\"module\"` on the `<script>` tag in `index.html`—browsers reject `import` statements without `type=\"module\"`!",
          "details": [
            {
              "heading": "Named vs. Default Exports",
              "text": "A file can have multiple named exports (`export const PI = 3.14; export function add(a, b) {}`), imported with curly braces (`import { PI, add } from \"./math.js\";`—you can import only what you need). `export default` exports one main item imported without `{ }`."
            },
            {
              "heading": "Native Browser Support",
              "text": "Modern browsers support ES6 modules natively without bundlers as long as the HTML entry script uses `<script type=\"module\" src=\"main.js\"></script>`."
            }
          ],
          "points": [
            "`export`: Shares constants, functions, or classes from a module file.",
            "`import { x } from \"./file.js\"`: Imports named exports (or without `{ }` for `export default`).",
            "`<script type=\"module\" src=\"main.js\">`: Required in HTML for native browser modules."
          ],
          "points_ar": [
            "`export`: بتسمح بمشاركة المتغيرات والدوال بره الملف (وتقدر تصدّر أكتر من حاجة).",
            "`import { x } from \"./file.js\"`: استيراد العناصر المسمّاة بأقواس `{ }`، أو من غيرها لو `export default`.",
            "`<script type=\"module\" src=\"main.js\">`: شرط أساسي في الـ `HTML` عشان المتصفح يشغل الـ `Modules`."
          ],
          "syntax": "// math.js\nexport const PI = 3.14;\nexport function add(a, b) { return a + b; }\n\n// main.js\nimport { PI, add } from \"./math.js\";\n\n// index.html\n<script type=\"module\" src=\"main.js\"></script>",
          "code": {
            "html": "<h3>ES6 Module Pattern</h3>\n<p id=\"modOut\">Simulated math.js -> main.js</p>",
            "css": "",
            "js": "// Simulating math.js exports + main.js import in single-file sandbox:\nconst mathModule = { PI: 3.14, add: (a, b) => a + b };\nconst { PI, add } = mathModule;\nconsole.log(\"PI:\", PI);\n// TODO: Also add type=\"module\" in HTML tab and log add(10, 15)",
            "tabs": [
              "js",
              "html",
              "css"
            ],
            "defaultTab": "js",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 7 Practical · HTML type=\"module\" & Module Usage",
            "prompt": "In the HTML tab, add `<script type=\"module\" src=\"main.js\"></script>` (or a comment showing it) AND in the JS tab log `add(10, 15)` (`25`).",
            "tasks": [
              "Include `type=\"module\"` in the HTML tab",
              "Log `25` in the JS tab"
            ],
            "checks": [
              "HTML contains type=\"module\"",
              "Console logs 25"
            ],
            "hint": "Add <!-- <script type=\"module\" src=\"main.js\"></script> --> in HTML and console.log(add(10, 15)); in JS.",
            "solution": {
              "html": "<h3>ES6 Module Pattern</h3>\n<p id=\"modOut\">Module enabled</p>\n<!-- <script type=\"module\" src=\"main.js\"></script> -->",
              "js": "const mathModule = { PI: 3.14, add: (a, b) => a + b };\nconst { PI, add } = mathModule;\nconsole.log(add(10, 15));"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which attribute MUST be added to `<script>` in `index.html` so browsers support ES6 `import` and `export`?",
              "difficulty": "Easy",
              "options": [
                "rel=\"module\"",
                "type=\"module\"",
                "async=\"import\"",
                "data-es6=\"true\""
              ],
              "hintByOption": {
                "0": "`rel` is used on `<link>` tags, not `<script>`.",
                "2": "`async` is a boolean loading attribute, not a module flag.",
                "3": "Browsers specifically look for `type=\"module\"`."
              },
              "answer": 1,
              "why": "`<script type=\"module\" src=\"main.js\">` enables native ES6 modules in browsers."
            },
            {
              "q": "Which statement about `export` and `import` is TRUE?",
              "difficulty": "Medium",
              "options": [
                "A file can have only one export statement total",
                "You must always import every single export from a file (applies to a different web development task)",
                "export default allows importing without curly braces { }",
                "ES6 modules never work in browsers without Node.js"
              ],
              "hintByOption": {
                "0": "A module can contain multiple named `export` statements.",
                "1": "You can import only the specific exports you need.",
                "3": "Modern browsers run ES6 modules natively via `type=\"module\"`."
              },
              "answer": 2,
              "why": "`export default` exports one primary binding imported without `{ }`, whereas named exports use `{ }`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "If `product.js` defines `export function showProduct() {}` (a named export), how do you import it in `main.js`?",
              "difficulty": "Easy",
              "options": [
                "import showProduct from \"./product.js\"; (applies to a different web development task)",
                "<link src=\"product.js\">",
                "include(\"./product.js\");",
                "import { showProduct } from \"./product.js\";"
              ],
              "hintByOption": {
                "0": "Importing without `{ }` only works for `export default`.",
                "1": "`<link>` is for HTML stylesheets/icons, not JS module imports.",
                "2": "JavaScript does not use PHP’s `include()`."
              },
              "answer": 3,
              "why": "Named exports must be imported inside curly braces: `import { showProduct } from \"./product.js\";`."
            },
            {
              "q": "Spot the bug: a student writes `import { PI } from \"./math.js\";` in `main.js` and gets `SyntaxError: Cannot use import statement outside a module`. What is missing in `index.html`?",
              "difficulty": "Medium",
              "options": [
                "type=\"module\" on the <script> tag loading main.js",
                "Changing .js to .css",
                "Wrapping import inside console.log()",
                "Replacing export with var"
              ],
              "hintByOption": {
                "1": "JS files must keep the `.js` extension.",
                "2": "`import` statements must sit at top level of a module.",
                "3": "Modules require `export` and `<script type=\"module\">`."
              },
              "answer": 0,
              "why": "Without `<script type=\"module\" src=\"main.js\">`, the browser treats `main.js` as a classic non-module script."
            }
          ]
        }
      ]
    }
  ]
};
