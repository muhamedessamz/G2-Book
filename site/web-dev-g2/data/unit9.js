window.UNIT_9 = {
  "id": "unit9",
  "number": 9,
  "title": "Introduction to Web Development",
  "color": "#f0b45a",
  "description": "How websites work, website planning stages, HTML5 structure, forms, tables, media, CSS3 styling, Box Model, DevTools debugging, semantic HTML5, and media queries.",
  "lessons": [
    {
      "id": "u9l1",
      "lessonNumber": 1,
      "chapterNumber": 1,
      "title": "The Web and HTML",
      "summary": "Web architecture, 7 planning stages, HTML5 document skeleton, headings, lists, anchor links & formatting.",
      "filmHref": "ch01/",
      "topics": [
        {
          "title": "1. How Websites Work & Web Components",
          "explanation": "The World Wide Web is a huge, interconnected library of pages and files you reach over the internet by following links. Three core components work together every time you open a site: your Browser, a remote Web Server, and HTML written inside a Code Editor.",
          "explanation_ar": "الويب (`World Wide Web`) عامل زي مكتبة ضخمة متوصلة ببعضها على الإنترنت. علشان أي موقع يفتح قدّامك، لازم تلات حاجات يشتغلوا مع بعض: المتصفح (`Browser`) بتاعك، والسيرفر (`Web Server`) اللي شايل الملفات، وكود الـ `HTML` اللي المبرمج كتبه جوه محرر الأكواد (`Code Editor`).",
          "analogy": "Think of a restaurant: You (the user) are the customer placing an order. The Web Browser (Chrome, Edge, Firefox, Safari) is the waiter carrying your request to the kitchen (the Web Server), which stores the website files, prepares the response, and hands back the finished dish (rendered HTML page).",
          "analogy_ar": "تخيل نفسك في مطعم: إنت الزبون اللي بيطلب الأوردر، والـ `Browser` (زي `Chrome` أو `Firefox`) هو الجرسون اللي بياخد طلبك يودّيه المطبخ (`Web Server`). السيرفر بيجهّز ملفات الموقع ويرجّعهالك طبق جاهز على الشاشة.",
          "commonMistake": "Confusing the internet with the Web or thinking a browser stores every website on your laptop—each time you visit a link, your browser requests fresh files from a server.",
          "details": [
            {
              "heading": "Browser vs. Server",
              "text": "Your Web Browser interprets HTML, CSS, and JavaScript files visually. The Web Server is an always-on computer storing those site files and answering browser requests over the network."
            },
            {
              "heading": "Modern Code Editors",
              "text": "Professional developers write code in editors such as Visual Studio Code (`VS Code`) or `Sublime Text`. Earlier textbooks also mention `Atom` (note: Atom was officially retired in 2022 and is no longer maintained—use VS Code today)."
            }
          ],
          "points": [
            "`Browser`: Software used to request and render websites (`Chrome`, `Edge`, `Firefox`, `Safari`).",
            "`Server`: A remote computer storing website files and delivering them when requested.",
            "`HTML` (Hypertext Markup Language): Standard markup language describing webpage structure.",
            "`Code Editors`: `VS Code`, `Sublime Text`, or `Atom` (no longer maintained — use `VS Code`)."
          ],
          "points_ar": [
            "الـ `Browser`: البرنامج اللي بيطلب صفحات الويب ويعرضها قدّامك زي `Chrome` و`Edge` و`Firefox` و`Safari`.",
            "الـ `Server`: جهاز كمبيوتر شغّال دايمًا، متخزّنة عليه ملفات الموقع وبيبعتها لأي متصفح يطلبها.",
            "لغة `HTML`: اختصار `Hypertext Markup Language`، وهي لغة الترميز المسؤولة عن هيكل ومحتوى الصفحة.",
            "محررات الأكواد (`Code Editors`): زي `VS Code` و`Sublime Text`. (كتاب المدرسة بيذكر كمان `Atom` بس ده وقف دعمه رسميًا من 2022 والأفضل تشتغل بـ `VS Code`)."
          ],
          "syntax": "User -> Browser (Request) -> Web Server (Files) -> Browser Renders HTML",
          "code": {
            "html": "<h1>Hello from the Web Server!</h1>\n<!-- TODO: Add a <p> paragraph explaining what a web browser does -->",
            "css": "h1 { color: #1f6fc5; }\np { font-size: 17px; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 1 Practical · First Webpage",
            "prompt": "Edit the heading and paragraph so the browser renders a welcome message for your school.",
            "tasks": [
              "Include an `<h1>` heading",
              "Include a `<p>` paragraph explaining what a browser does"
            ],
            "checks": [
              "Has <h1>",
              "Has <p>"
            ],
            "hint": "Keep both <h1>...</h1> and <p>...</p> with text inside.",
            "solution": {
              "html": "<h1>WE Applied Technology School</h1>\n<p>The browser requests HTML files from the server and displays them.</p>"
            }
          },
          "theoryQuestions": [
            {
              "q": "In the restaurant analogy, which component acts as the \"kitchen\" storing website files?",
              "difficulty": "Easy",
              "options": [
                "The Web Server",
                "The Web Browser",
                "The Code Editor",
                "The Wi-Fi Cable"
              ],
              "hintByOption": {
                "1": "The browser is the \"waiter\" carrying requests and displaying the response.",
                "2": "A code editor is where developers write files before uploading them.",
                "3": "Cables carry network traffic, but do not store or serve website files."
              },
              "answer": 0,
              "why": "The web server stores website files and sends them back when a browser requests them."
            },
            {
              "q": "Which tool is the actively maintained modern code editor recommended for writing web code today?",
              "difficulty": "Easy",
              "options": [
                "Microsoft Paint",
                "Visual Studio Code (VS Code)",
                "Windows Calculator",
                "Atom (retired in 2022) (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "MS Paint is a raster drawing app, not a code editor.",
                "2": "Calculator performs math operations only.",
                "3": "Atom is mentioned in older editions of the book, but was retired in 2022—use VS Code instead."
              },
              "answer": 1,
              "why": "VS Code is the modern, actively maintained editor for HTML, CSS, and JavaScript."
            },
            {
              "q": "What is HTML primarily used for on the Web?",
              "difficulty": "Easy",
              "options": [
                "Compiling desktop games into machine binary (applies to a different web development task)",
                "Managing server hardware fans",
                "Structuring and describing webpage content with elements like headings and paragraphs",
                "Storing bank passwords in a SQL database"
              ],
              "hintByOption": {
                "0": "HTML is a markup language, not a compiled programming language.",
                "1": "HTML runs inside the browser to organize page structure.",
                "3": "Databases handle server-side storage; HTML structures browser content."
              },
              "answer": 2,
              "why": "HTML stands for Hypertext Markup Language and defines page content structure."
            }
          ],
          "practicalQuestions": [
            {
              "q": "If you open an `.html` file in Google Chrome, what does Chrome do?",
              "difficulty": "Easy",
              "options": [
                "Compiles C++ binaries",
                "Translates every tag into Arabic text",
                "Uploads it to a SQL database automatically (applies to a different web development task)",
                "Parses the HTML tags and renders the visual webpage on screen"
              ],
              "hintByOption": {
                "0": "Chrome does not compile C++; it renders web languages (HTML/CSS/JS).",
                "1": "Browsers display the exact text you wrote inside your HTML.",
                "2": "Opening a local file displays it locally without uploading anywhere."
              },
              "answer": 3,
              "why": "Browsers interpret HTML markup and render headings, paragraphs, images, and links visually."
            },
            {
              "q": "A teammate types CSS inside Microsoft Word and wonders why tags appear as plain text. What did they forget?",
              "difficulty": "Medium",
              "options": [
                "Word adds hidden styling formatting—they should use a code editor like VS Code and save as `.html`",
                "They forgot to buy a domain name first",
                "HTML files only work in Safari",
                "CSS must be printed before Chrome opens it"
              ],
              "hintByOption": {
                "1": "Browsers open local `.html` files fine without buying a domain.",
                "2": "HTML/CSS work across Chrome, Edge, Firefox, and Safari.",
                "3": "Web code is read digitally by browsers, never printed first."
              },
              "answer": 0,
              "why": "Plain-text code editors (like VS Code) save clean `.html` source code without rich-text formatting."
            }
          ]
        },
        {
          "title": "2. Seven Website Planning Stages",
          "explanation": "Professional websites are carefully planned before writing a single line of HTML. Following seven structured stages helps you define your target audience, sketch clear sitemaps and wireframes, pick hosting/CMS tools, and launch bug-free.",
          "explanation_ar": "المواقع الاحترافية مش بتتكتب بالكود على طول! المبرمج والمصمم بيمشوا على 7 خطوات تخطيط من أول تحديد الهدف والجمهور، لرسم خريطة الموقع (`Sitemap`) والتصميم المبدئي (`Wireframe`)، لحد اختيار الـ `Domain` والـ `Hosting` والإطلاق.",
          "analogy": "Building a website without planning is like constructing an apartment building with zero architectural blueprints—you will tear walls down halfway through because rooms do not connect.",
          "analogy_ar": "إنك تبدأ تكتب كود موقع من غير تخطيط عامل زي اللي بيبني عمارة من غير رسم هندسي—هتلاقي الأوض مش واصلة ببعض وتضطر تهد وتبني من جديد.",
          "commonMistake": "Jumping straight into HTML/CSS without planning a sitemap or target audience—you end up redesigning navigation menus and rewriting content later.",
          "details": [
            {
              "heading": "Stages 1–3: Purpose, Research & Sitemap",
              "text": "First clarify why the site exists and who uses it (Target Audience). Next study competitors and UX trends. Then map page hierarchy with a Sitemap and map visitor journeys with User Flow."
            },
            {
              "heading": "Stages 4–7: Content, UI, Hosting & Launch",
              "text": "Plan text, photos (royalty-free banks like Unsplash/Freepik), and update schedules. Sketch Wireframes/Mockups using mind-mapping tools (`Miro`/`XMind`), pick a Domain Name, Hosting or a CMS (`WordPress`, `Wix`), test across browsers, and maintain after launch."
            }
          ],
          "points": [
            "Stage 1 `Define Goals & Audience`: Clarify site purpose and visitor needs/behavior.",
            "Stage 2 `Research & Analysis`: Inspect competitor strengths/weaknesses and UX trends.",
            "Stage 3 `Structure & Navigation`: Create a `Sitemap` (hierarchy) and `User Flow` (visitor path).",
            "Stage 4 `Content Planning`: Prepare copy, visuals (`Unsplash`/`Freepik`), and update cadence.",
            "Stage 5 `Design & UI`: Build `Wireframes`/`Mockups` and unify colors, fonts, and logo.",
            "Stage 6 `Technical Choices`: Choose a `Domain Name`, `Web Hosting`, or a `CMS` (`WordPress`, `Wix`).",
            "Stage 7 `Launch & Maintenance`: QA-test across browsers/devices, fix bugs, and keep content fresh."
          ],
          "points_ar": [
            "المرحلة 1 تحديد الهدف والجمهور (`Goals & Audience`): الموقع ده ليه (بيع، تعليم، بورتفوليو) ومين هيدخل عليه.",
            "المرحلة 2 البحث والمنافسين (`Competitive Analysis`): تشوف مواقع مشابهة نقاط قوتها وضعفها وتعرف ترندات الـ `UX`.",
            "المرحلة 3 الهيكل والتنقل (`Sitemap & User Flow`): ترسم خريطة الصفحات ومسار المستخدم جوه الموقع.",
            "المرحلة 4 تخطيط المحتوى (`Content Planning`): تجهيز النصوص والصور (من مواقع مجانية زي `Unsplash`) وخطة التحديث.",
            "المرحلة 5 التصميم (`Wireframes & UI`): تعمل مخطط للشاشات (`Wireframe`) وتثبّت ألوان وخطوط البراند.",
            "المرحلة 6 التجهيز التقني (`Domain, Hosting, CMS`): تختار عنوان الموقع واستضافة، أو تستعمل نظام جاهز زي `WordPress`.",
            "المرحلة 7 الإطلاق والصيانة (`Launch & QA`): تجربه على موبايلات ومتصفحات مختلفة وتصلح أي أخطاء أول بأول."
          ],
          "syntax": "1.Goals -> 2.Research -> 3.Sitemap -> 4.Content -> 5.Wireframe -> 6.Hosting -> 7.Launch",
          "code": {
            "html": "<header><h1>Site Plan: School Portal</h1></header>\n<nav>Home | Courses | Contact</nav>\n<main><p>Wireframe blueprint ready before coding!</p></main>",
            "css": "header, nav, main { padding: 10px; margin-bottom: 8px; border: 1px dashed #64748b; border-radius: 6px; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 2 Practical · Sitemap List",
            "prompt": "Create a simple HTML sitemap outline using an `<h1>` and a `<ul>` with at least 3 pages (e.g., Home, Courses, Contact).",
            "tasks": [
              "Add an `<h1>` title",
              "Add a `<ul>` with at least 3 `<li>` page names"
            ],
            "checks": [
              "Has <h1>",
              "<ul> with 3+ <li>"
            ],
            "hint": "Use <ul><li>Home</li><li>Courses</li><li>Contact</li></ul>.",
            "solution": {
              "html": "<h1>School Website Sitemap</h1>\n<ul>\n  <li>Home</li>\n  <li>Courses</li>\n  <li>Contact</li>\n</ul>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which planning artifact is a blueprint of a webpage layout drawn before coding?",
              "difficulty": "Easy",
              "options": [
                "Hosting server",
                "Wireframe / Mockup",
                "Domain extension (applies to a different web development task)",
                "Audio track"
              ],
              "hintByOption": {
                "0": "Hosting stores files online after/during development.",
                "2": "A domain is the site web address like example.com.",
                "3": "Audio tracks are media assets, not page layout plans."
              },
              "answer": 1,
              "why": "Wireframes and mockups visualize layout and UI structure before writing code."
            },
            {
              "q": "What is the difference between a Sitemap and a User Flow in Stage 3?",
              "difficulty": "Medium",
              "options": [
                "User Flow buys the domain name automatically",
                "A Sitemap is CSS code and User Flow is JavaScript (applies to a different web development task)",
                "A Sitemap shows the site page hierarchy, while User Flow traces the steps a visitor takes to complete a goal",
                "They are two names for visual brand colors"
              ],
              "hintByOption": {
                "0": "Domains belong to Stage 6 Technical Considerations.",
                "1": "Both are Stage 3 planning diagrams made before coding.",
                "3": "Colors and logos belong to Stage 5 Branding."
              },
              "answer": 2,
              "why": "A sitemap organizes all pages in a hierarchy, while user flow shows the path visitors follow."
            }
          ],
          "practicalQuestions": [
            {
              "q": "You want to manage blog posts without coding from scratch. Which tool from Stage 6 fits best?",
              "difficulty": "Easy",
              "options": [
                "Subscript tags",
                "An HTML comment (applies to a different web development task)",
                "A Wi-Fi router",
                "A CMS like WordPress"
              ],
              "hintByOption": {
                "0": "`<sub>` formats subscript characters like H₂O.",
                "1": "Comments are developer notes inside HTML files.",
                "2": "A router forwards network packets, not web content."
              },
              "answer": 3,
              "why": "A Content Management System (CMS) lets teams manage site content without deep coding."
            },
            {
              "q": "Before launching your school portal publicly, you open it on Chrome desktop and Safari iPhone to catch layout bugs. Which stage is this?",
              "difficulty": "Medium",
              "options": [
                "Stage 7: Testing and Quality Assurance (QA)",
                "Stage 2: Research",
                "Stage 1: Define Goals",
                "Stage 4: Stock Photo Search"
              ],
              "hintByOption": {
                "1": "Stage 2 studies competitor sites before building.",
                "2": "Stage 1 happens before any page is built.",
                "3": "Stage 4 prepares images and text content."
              },
              "answer": 0,
              "why": "Testing across devices and browsers is part of Stage 7 Website Launch and Maintenance."
            }
          ]
        },
        {
          "title": "3. HTML Document Structure",
          "explanation": "HTML is a markup language (not a programming language) that uses elements to describe text, links, images, and media. Every standard HTML5 file follows the exact root skeleton containing `<!DOCTYPE html>`, `<html>`, `<head>`, and `<body>`.",
          "explanation_ar": "لغة `HTML` هي لغة ترميز (`Markup Language`) مش لغة برمجة، بتوصف هيكل الصفحة للمتصفح. أي ملف `HTML5` لازم يمشي على نفس الهيكل الأساسي: `<!DOCTYPE html>` وجواه `<html>` متقسم اتنين: `<head>` و`<body>`.",
          "analogy": "Think of writing an essay or exam paper: the cover sheet with your name, class, and title is the `<head>` (info about the page), while the actual written pages inside are the `<body>` (what readers see).",
          "analogy_ar": "زي ورقة الامتحان أو البحث: الغلاف اللي مكتوب عليه اسمك والعنوان والمادة ده الـ `<head>` (معلومات عن الورقة)، والصفحات اللي جواها الأسئلة والإجابات دي الـ `<body>` (اللي الناس بتقراه).",
          "commonMistake": "Putting visible headings like `<h1>` inside `<head>` or forgetting `<meta charset=\"UTF-8\">` so Arabic or special characters appear garbled.",
          "details": [
            {
              "heading": "Declaration & Root Element",
              "text": "`<!DOCTYPE html>` sits at line 1 to switch browsers into modern HTML5 standards mode. Immediately after it, `<html>` wraps the entire document as the root parent."
            },
            {
              "heading": "Metadata (<head>) vs. Visible Page (<body>)",
              "text": "Inside `<head>`, put `<title>` (browser tab text), `<meta charset=\"UTF-8\">` (supports English, Arabic, and emoji cleanly), and stylesheet links. Everything the user sees—headings, paragraphs, forms, images—goes inside `<body>`."
            }
          ],
          "points": [
            "`<!DOCTYPE html>`: Tells the browser to render in HTML5 standards mode.",
            "`<html>`: The root container wrapping the entire page.",
            "`<head>`: Holds hidden metadata (`<meta charset=\"UTF-8\">`, `<title>`, CSS links).",
            "`<body>`: Holds everything the visitor sees on screen (headings, paragraphs, images, links)."
          ],
          "points_ar": [
            "`<!DOCTYPE html>`: سطر أولاني بيعرّف المتصفح إن الصفحة دي `HTML5`.",
            "`<html>`: الوسم الجذري (`Root Element`) اللي بيضم الصفحة كلها من أولها لآخرها.",
            "`<head>`: شايل إعدادات الصفحة اللي مش بتبان جوه الشاشة زي `<meta charset=\"UTF-8\">` و`<title>` وملفات الـ `CSS`.",
            "`<body>`: شايل كل المحتوى اللي بيظهر قدام المستخدم على الشاشة (عناوين، فقرات، صور، زراير)."
          ],
          "syntax": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Visible Content</h1>\n</body>\n</html>",
          "code": {
            "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <!-- TODO: Add <title>My Page</title> inside <head> -->\n</head>\n<body>\n  <h1>Document Skeleton</h1>\n  <!-- TODO: Add a <p> element inside <body> -->\n</body>\n</html>",
            "css": "",
            "js": "",
            "tabs": [
              "html"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 3 Practical · Full HTML5 Skeleton",
            "prompt": "Write a valid HTML5 page containing `<head>` with `<title>` and `<body>` with an `<h1>` and `<p>`.",
            "tasks": [
              "Include `<title>` inside `<head>`",
              "Include `<h1>` and `<p>` inside `<body>`"
            ],
            "checks": [
              "Has <title>",
              "Has <body><h1>",
              "Has <body><p>"
            ],
            "hint": "Wrap <title> in <head> and <h1>/<p> in <body>.",
            "solution": {
              "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First HTML5 Page</title>\n</head>\n<body>\n  <h1>Welcome!</h1>\n  <p>Built with clean HTML5 structure.</p>\n</body>\n</html>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which section of an HTML document holds `<meta charset=\"UTF-8\">` and `<title>`?",
              "difficulty": "Easy",
              "options": [
                "`<body>`",
                "`<head>`",
                "`<footer>`",
                "`<nav>`"
              ],
              "hintByOption": {
                "0": "`<body>` is only for visible content rendered inside the viewport.",
                "2": "`<footer>` sits at the bottom of visible `<body>` content.",
                "3": "`<nav>` holds visible navigation links inside `<body>`."
              },
              "answer": 1,
              "why": "Metadata that is not directly drawn on the page belongs inside `<head>`."
            },
            {
              "q": "Why should `<!DOCTYPE html>` be placed on line 1 of every HTML5 file?",
              "difficulty": "Medium",
              "options": [
                "It links external CSS stylesheets automatically (applies to a different web development task)",
                "It centers all headings horizontally",
                "It tells the browser which HTML version standards mode to use",
                "It hides HTML comments from Chrome DevTools"
              ],
              "hintByOption": {
                "0": "Stylesheets are linked using `<link rel=\"stylesheet\">` inside `<head>`.",
                "1": "Layout and alignment require CSS, not DOCTYPE.",
                "3": "DevTools always shows HTML comments inside Elements panel."
              },
              "answer": 2,
              "why": "`<!DOCTYPE html>` triggers strict HTML5 standards mode instead of legacy quirks mode."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Where does the text inside `<title>WE School</title>` appear?",
              "difficulty": "Easy",
              "options": [
                "Inside CSS comments",
                "As a giant heading inside the page body (applies to a different web development task)",
                "Hidden in the footer",
                "At the top of the browser tab and bookmarks"
              ],
              "hintByOption": {
                "0": "`<title>` is an active HTML tag parsed by the browser UI.",
                "1": "Giant body headings come from `<h1>` inside `<body>`.",
                "2": "`<footer>` only shows elements inside `<body>`."
              },
              "answer": 3,
              "why": "`<title>` sets the browser tab and bookmark title."
            },
            {
              "q": "Spot the bug: A student writes `<!DOCTYPE html><meta charset=\"UTF-8\"><h1>Hi</h1>` without `<head>` or `<body>`. What is the cleaner structure?",
              "difficulty": "Medium",
              "options": [
                "Place `<meta>` and `<title>` inside `<head>`, and wrap `<h1>` inside `<body>`, all inside `<html>`",
                "Put `<h1>` inside `<head>` so it loads faster",
                "Remove `<!DOCTYPE html>` so the tags render larger",
                "Put `<body>` before `<head>` inside `<title>`"
              ],
              "hintByOption": {
                "1": "`<head>` is strictly for non-visual metadata.",
                "2": "`<!DOCTYPE html>` is essential for HTML5 standards mode.",
                "3": "`<title>` belongs inside `<head>`, and `<head>` always precedes `<body>`."
              },
              "answer": 0,
              "why": "Standard HTML5 nests `<head>` (metadata) and `<body>` (visible content) inside root `<html>`."
            }
          ]
        },
        {
          "title": "4. Headings, Paragraphs & Self-Closing Tags",
          "explanation": "HTML provides six heading levels (`<h1>` largest down to `<h6>` smallest) for clear hierarchy, `<p>` for paragraphs, and self-closing (empty) tags (`<br>`, `<hr>`, `<img>`) that work on their own without needing a closing tag.",
          "explanation_ar": "الـ `HTML` بيدّينا 6 مستويات للعناوين من `<h1>` (الأكبر والأهم) لحد `<h6>` (الأصغر)، ومعاهم `<p>` للفقرات. كمان فيه وسوم بتقفل لوحدها (`Self-Closing Tags`) من غير `</tag>` زي `<br>` و`<hr>` و`<img>`.",
          "analogy": "Headings (`<h1>`–`<h6>`) are like book chapter titles and sub-headers, `<br>` is pressing Enter on your keyboard, and `<hr>` is taking a ruler and drawing a clean divider line across your notebook.",
          "analogy_ar": "العناوين من `<h1>` لـ `<h6>` زي عناوين الفصول والفقرات الفرعية في الكتاب، و`<br>` كأنك دوست `Enter` ونزلت سطر، و`<hr>` كأنك مسكت المسطرة وشدّيت خط فاصل في الكراسة.",
          "commonMistake": "Choosing heading tags (`<h1>`..`<h6>`) only by visual font size instead of document outline hierarchy, or leaving `alt=\"\"` blank on informative images.",
          "watchOut": "Never skip heading levels (`<h1>` straight to `<h4>`) just for smaller font size—screen readers jump between heading levels as a page outline, and `alt` must describe meaningful photos concisely.",
          "quickRef": [
            [
              "`<h1>`..`<h6>`",
              "Structured section titles (largest to smallest)",
              "`<h1>School Portal</h1>`"
            ],
            [
              "`<br>`",
              "Self-closing single line break inside text",
              "`Line 1<br>Line 2`"
            ],
            [
              "`<hr>`",
              "Self-closing horizontal divider rule",
              "`<hr>`"
            ],
            [
              "`<img src alt>`",
              "Embeds image with screen-reader description",
              "`<img src=\"logo.png\" alt=\"Logo\">`"
            ]
          ],
          "details": [
            {
              "heading": "Horizontal Rule (<hr>) Attributes & Images (<img>)",
              "text": "In classic HTML, `<hr>` accepted attributes like `size=\"3\"`, `width=\"50%\"`, `color=\"red\"`, and `align=\"left\"` (though modern sites style dividers with CSS). For `<img>`, always provide `src` (file path/URL) and descriptive `alt` text for screen readers and broken-link fallback, plus optional `width` and `height`."
            }
          ],
          "points": [
            "`<h1>` to `<h6>`: Six semantic heading levels (`<h1>` is main page title, `<h6>` smallest sub-heading).",
            "`<p>`: Wraps readable blocks of paragraph text.",
            "`<br>`: Empty/self-closing tag that forces a single line break inside text.",
            "`<hr>`: Empty tag that draws a horizontal divider line (`size`, `width`, `color`, or CSS borders).",
            "`<img>`: Self-closing image tag using `src` (URL), `alt` (accessible text), `width`, and `height`."
          ],
          "points_ar": [
            "`<h1>` لـ `<h6>`: 6 درجات عناوين لترتيب أهمية الكلام، ودايمًا `<h1>` للعنوان الرئيسي.",
            "`<p>`: لحصر فقرات الكلام وتنسيقها بعيد عن بعض.",
            "`<br>`: وسم فردي بيعمل سطر جديد جوه الفقرة (زي `Enter`).",
            "`<hr>`: وسم فردي بيرسم خط أفقي فاصل، وممكن كان ياخد خصائص زي `size` و`width` و`color` (والأفضل حاليًا ننسّقه بالـ `CSS`).",
            "`<img>`: لعرض الصور، وأهم خصائصه `src` (مسار الصورة) و`alt` (وصف الصورة لو محمّلتش أو لقارئ الشاشة) مع `width` و`height`."
          ],
          "syntax": "<h1>Title</h1>\n<p>Line 1<br>Line 2</p>\n<hr>\n<img src=\"logo.png\" alt=\"School Logo\" width=\"140\">",
          "code": {
            "html": "<h1>WE SCHOOL</h1>\n<h2>Programming Track</h2>\n<p>Learning together. Building real websites.</p>\n<!-- TODO: Add <br> inside <p>, add <hr>, and add alt=\"WE ATS Logo\" to <img> -->\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='60'%3E%3Crect width='150' height='60' fill='%231f6fc5' rx='8'/%3E%3Ctext x='75' y='37' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18'%3EWE ATS%3C/text%3E%3C/svg%3E\">",
            "css": "",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 4 Practical · Headings, <br>, <hr> & <img>",
            "prompt": "Ensure the page has `<h1>`, `<p>` containing `<br>`, `<hr>`, and `<img>` with non-empty `alt` text.",
            "tasks": [
              "Include `<h1>`",
              "Put `<br>` inside `<p>`",
              "Add `<hr>`",
              "Include `<img>` with `alt=\"...\"`"
            ],
            "checks": [
              "<h1>",
              "<p> with <br>",
              "<hr>",
              "<img> with alt"
            ],
            "hint": "Add <br> inside <p>, add <hr>, and make sure <img> has alt=\"description\".",
            "solution": {
              "html": "<h1>WE SCHOOL</h1>\n<p>Welcome to Grade 2.<br>HTML5 is fun!</p>\n<hr>\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='60'%3E%3Crect width='150' height='60' fill='%231f6fc5' rx='8'/%3E%3Ctext x='75' y='37' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18'%3EWE ATS%3C/text%3E%3C/svg%3E\" alt=\"WE ATS Logo\">"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why is the `alt` attribute important on `<img>`?",
              "difficulty": "Easy",
              "options": [
                "It changes the image file resolution to 4K (applies to a different web development task)",
                "It provides accessible description for screen readers and displays if the image fails to load",
                "It loops animated GIF images automatically",
                "It hides the image from desktop browsers"
              ],
              "hintByOption": {
                "0": "`alt` is plain descriptive text and never alters image resolution.",
                "2": "`alt` has nothing to do with GIF looping.",
                "3": "The image still displays normally; `alt` shows as fallback or reads aloud."
              },
              "answer": 1,
              "why": "`alt` text improves accessibility for visually impaired users and acts as fallback text."
            },
            {
              "q": "Between `<h1>` and `<h6>`, which tag represents the smallest sub-heading level?",
              "difficulty": "Easy",
              "options": [
                "`<h1>`",
                "`<h3>`",
                "`<h6>`",
                "`<h0>`"
              ],
              "hintByOption": {
                "0": "`<h1>` is the largest main heading.",
                "1": "`<h3>` is a medium sub-heading.",
                "3": "HTML only defines `<h1>` through `<h6>`; `<h0>` does not exist."
              },
              "answer": 2,
              "why": "Heading importance and default size descend from `<h1>` (largest) down to `<h6>` (smallest)."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which tag creates a horizontal line across the page without needing a closing tag?",
              "difficulty": "Easy",
              "options": [
                "`<br>`",
                "`<break>`",
                "`<line>`",
                "`<hr>`"
              ],
              "hintByOption": {
                "0": "`<br>` forces a line break without drawing a visible line.",
                "1": "`<break>` is not an HTML tag.",
                "2": "`<line>` is an SVG shape tag, not an HTML divider."
              },
              "answer": 3,
              "why": "`<hr>` stands for horizontal rule and is self-closing."
            },
            {
              "q": "Spot the bug: `<img src=\"campus.jpg\" School Building>` fails to set alt text properly. What is fixed code?",
              "difficulty": "Medium",
              "options": [
                "`<img src=\"campus.jpg\" alt=\"School Building\">`",
                "`<img href=\"campus.jpg\" alt=\"School Building\"></img>`",
                "`<image src=\"campus.jpg\" title=\"School Building\">`",
                "`<img src=\"School Building\" alt=\"campus.jpg\">`"
              ],
              "hintByOption": {
                "1": "`<img>` uses `src` (not `href`) and is self-closing (no `</img>`).",
                "2": "The HTML tag name is `<img>`, not `<image>`.",
                "3": "`src` holds the file URL and `alt` holds the human-readable description."
              },
              "answer": 0,
              "why": "Attributes require `name=\"value\"` pairs, so `alt=\"School Building\"` belongs inside `<img>`."
            }
          ]
        },
        {
          "title": "5. HTML Lists (ul, ol, nested, dl)",
          "explanation": "HTML provides three list types to organize items neatly just like in a notebook: Unordered Lists (`<ul>` with bullets), Ordered Lists (`<ol>` with numbers or letters), and Description Lists (`<dl>` for terms and definitions). You can also nest one list inside another.",
          "explanation_ar": "القوائم في الـ `HTML` بتنظم الكلام زي الكراسة بالظبط، وعندنا تلات أنواع: قائمة نقطية غير مرتبة (`<ul>`)، وقائمة مرقمة (`<ol>`) لو الترتيب مهم، وقائمة تعريفات (`<dl>`) للمصطلح وشرحه. وكمان ينفع تحط قائمة جوه قائمة تانية (`Nested List`).",
          "analogy": "A restaurant menu uses `<ul>` for salad options (any order works), a recipe uses `<ol>` for steps 1, 2, 3 (sequence matters), and a book glossary uses `<dl>` for term -> definition pairs.",
          "analogy_ar": "منيو الأكل بيتكتب بـ `<ul>` عشان أي ترتيب ينفع، وطريقة طبخ أكلة بتتكتب بـ `<ol>` عشان الخطوات بالترتيب، والقاموس آخر الكتاب بيتعمل بـ `<dl>` (الكلمة ومعناها).",
          "commonMistake": "Putting a nested `<ul>` directly between `<li>` tags instead of *inside* a parent `<li>...</li>`, or putting plain text outside `<li>` inside `<ul>`.",
          "details": [
            {
              "heading": "Marker Types & Nesting",
              "text": "For `<ul>`, `type` accepts `disc` (default), `circle`, `square`, or `none`. For `<ol>`, `type` accepts `1` (default), `a`, `A`, `i`, or `I`. When nesting lists, place the inner `<ul>` or `<ol>` cleanly inside one `<li>` of the outer list before its `</li>`."
            }
          ],
          "points": [
            "`<ul>` (Unordered List): Bulleted items with `type=\"disc\"` (default), `\"square\"`, `\"circle\"`, or `\"none\"`.",
            "`<ol>` (Ordered List): Numbered items with `type=\"1\"`, `\"a\"`, `\"A\"`, `\"i\"`, or `\"I\"`.",
            "`Nested List`: Place an inner `<ul>` or `<ol>` inside an `<li>` of the parent list.",
            "`<dl>` (Description List): Wraps `<dt>` (bold term) and `<dd>` (indented definition)."
          ],
          "points_ar": [
            "`<ul>` (قائمة نقطية): للعناصر اللي مش محتاجة ترتيب، وممكن تغير شكل النقطة بـ `type=\"disc\"` أو `\"square\"` أو `\"circle\"` أو `\"none\"`.",
            "`<ol>` (قائمة مرقمة): بترقّم العناصر بـ `1` أو حروف `a`/`A` أو أرقام روماني `i`/`I`.",
            "`Nested List`: قائمة متداخلة بتتحط جوه الـ `<li>` بتاع القائمة الكبيرة قبل قفلتها `</li>`.",
            "`<dl>` (قائمة تعريفات): جواها `<dt>` للمصطلح و`<dd>` للتعريف بتاعه."
          ],
          "syntax": "<ol type=\"A\">\n  <li>Web Dev\n    <ul type=\"square\"><li>HTML</li><li>CSS</li></ul>\n  </li>\n</ol>\n<dl><dt>HTML</dt><dd>Page Structure</dd></dl>",
          "code": {
            "html": "<h2>Today's Menu</h2>\n<ul type=\"square\">\n  <li>Greek Salad</li>\n  <li>Avocado Salad</li>\n</ul>\n<!-- TODO: Add an <ol> with 2+ <li> steps and a <dl> with <dt> and <dd> -->",
            "css": "",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 5 Practical · Lists",
            "prompt": "Create an ordered list `<ol>` with at least 2 `<li>` items AND a description list `<dl>` with `<dt>` and `<dd>`.",
            "tasks": [
              "Add `<ol>` with 2+ `<li>`",
              "Add `<dl>` with `<dt>` and `<dd>`"
            ],
            "checks": [
              "<ol> with 2+ <li>",
              "<dl> with <dt> and <dd>"
            ],
            "hint": "Add <ol><li>Step 1</li><li>Step 2</li></ol> and <dl><dt>Term</dt><dd>Meaning</dd></dl>.",
            "solution": {
              "html": "<ol type=\"1\">\n  <li>Design wireframe</li>\n  <li>Write HTML5</li>\n</ol>\n<dl>\n  <dt>HTML</dt>\n  <dd>Hypertext Markup Language</dd>\n</dl>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which HTML tags work together to display a glossary term and its definition?",
              "difficulty": "Easy",
              "options": [
                "`<ul>` and `<li>`",
                "`<dl>`, `<dt>`, and `<dd>`",
                "`<ol>` and `<th>`",
                "`<table>` and `<p>` (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "`<ul>` is for unordered bullet points without term/definition pairing.",
                "2": "`<th>` is a table header cell, not a list element.",
                "3": "`<table>` displays grid rows and columns, not description lists."
              },
              "answer": 1,
              "why": "Description lists use `<dl>` for the container, `<dt>` for the term, and `<dd>` for the description."
            },
            {
              "q": "When nesting a sub-list inside an ordered list, where should the child `<ul>` sit in valid HTML?",
              "difficulty": "Medium",
              "options": [
                "Outside the closing `</ol>` tag (applies to a different web development task)",
                "Inside `<head>`",
                "Inside the parent `<li>` element right after its label text",
                "Between `<tr>` and `<td>`"
              ],
              "hintByOption": {
                "0": "Putting it outside creates two separate lists rather than a nested sub-list.",
                "1": "`<head>` is reserved for document metadata.",
                "3": "`<tr>`/`<td>` belong strictly to `<table>` elements."
              },
              "answer": 2,
              "why": "Only `<li>` elements may be direct children of `<ul>` or `<ol>`, so nested lists go inside an `<li>`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "How will `<ol type=\"I\"><li>One</li><li>Two</li></ol>` number its items?",
              "difficulty": "Easy",
              "options": [
                "`1, 2` (used for a different purpose in this context)",
                "`a, b`",
                "`●, ●`",
                "`I, II`"
              ],
              "hintByOption": {
                "0": "Arabic numbers `1, 2` use default `type=\"1\"`.",
                "1": "Lowercase letters `a, b` use `type=\"a\"`.",
                "2": "Bullets belong to `<ul>`, not `<ol>`."
              },
              "answer": 3,
              "why": "`type=\"I\"` uses uppercase Roman numerals (`I`, `II`, `III`...)."
            },
            {
              "q": "Which `<ul>` attribute removes default bullet dots completely so navigation links look clean?",
              "difficulty": "Medium",
              "options": [
                "`type=\"none\"`",
                "`type=\"square\"`",
                "`type=\"1\"`",
                "`bullet=\"off\"`"
              ],
              "hintByOption": {
                "1": "`square` changes dots to filled squares.",
                "2": "`type=\"1\"` is an ordered list option.",
                "3": "`bullet` is not a standard HTML attribute on `<ul>`."
              },
              "answer": 0,
              "why": "`type=\"none\"` (or CSS `list-style: none;`) removes bullet markers."
            }
          ]
        },
        {
          "title": "6. Anchor Tags, Text Formatting & Comments",
          "explanation": "Anchor tags (`<a>`) build clickable hyperlinks to external URLs, downloadable files, emails, or internal `#id` sections on the same page. HTML text formatting tags add visual emphasis (`<b>`, `<i>`, `<u>`, `<mark>`, `<sup>`, `<sub>`, `<del>`), while HTML comments document code without displaying anything in the browser.",
          "explanation_ar": "وسم الرابط `<a>` (Anchor Tag) بيعمل لينكات توديك لمواقع تانية أو لأقسام جوه نفس الصفحة عن طريق الـ `#id`. كمان عندنا وسوم تنسيق النصوص زي التخين (`<b>`) والمايل (`<i>`) والتظليل (`<mark>`) والأسس (`<sup>`/`<sub>`)، وتعليقات الـ `HTML` اللي المتصفح بيتجاهلها ومش بتظهر على الشاشة.",
          "analogy": "Think of textbook study notes: `<mark>` is your neon yellow highlighter, `<a>` is a sticky tab jumping straight to another chapter, and HTML comments are quiet pencil notes in the margin meant only for the author.",
          "analogy_ar": "وسم `<mark>` زي قلم الفوسفور الأصفر اللي بتعلّم بيه في الكتاب، و`<a>` زي الفهرس اللي بينقلك لصفحة تانية في ثانية، وتعليقات الـ `HTML` زي ملاحظات بالرصاص في الهامش للمبرمج بس.",
          "commonMistake": "Writing `<a href=\"contact\">` without `#` when linking to `<section id=\"contact\">`, or forgetting `target=\"_blank\"` when linking externally.",
          "details": [
            {
              "heading": "Internal Anchor Links & Tooltips",
              "text": "Add `target=\"_blank\"` to open external pages in a new tab (`target=\"_self\"` stays in the current tab), and `title=\"...\"` for a hover tooltip. For jumping inside the same page, assign an `id=\"contact\"` to a section and link with `<a href=\"#contact\">Jump to Contact</a>`."
            }
          ],
          "points": [
            "`<a href=\"...\" target=\"_blank\" title=\"...\">`: Sets target URL, opens new tab (`_blank` vs `_self`), and adds hover tooltip.",
            "Internal links: `<a href=\"#contact\">` scrolls to `<section id=\"contact\">`.",
            "Basic formatting: `<b>` (bold), `<i>` (italic), `<u>` (underline), `<mark>` (highlight).",
            "Science & edit tags: `<sup>` (`E=mc²`), `<sub>` (`H₂O`), `<del>` (strikethrough).",
            "HTML Comments (`<!-- ... -->`): Ignored by browsers; document structure for developers."
          ],
          "points_ar": [
            "وسم `<a href=\"...\" target=\"_blank\" title=\"...\">`: `href` للرابط، و`target=\"_blank\"` يفتحه في تاب جديد، و`title` تلميح لما تقف بالماوس.",
            "اللينكات الداخلية: `<a href=\"#contact\">` بتنزلك لقسم واخد `id=\"contact\"` في نفس الصفحة.",
            "تنسيقات أساسية: `<b>` خط تخين، `<i>` خط مايل، `<u>` تحته خط، و`<mark>` تظليل أصفر.",
            "تنسيقات علمية وتعديلات: `<sup>` للأس فوق السطر (`E=mc²`)، و`<sub>` تحت السطر (`H₂O`)، و`<del>` خط مشطوب.",
            "التعليقات (`<!-- ... -->`): ملاحظات في الكود للمبرمج بس ومش بتظهر للمستخدم."
          ],
          "syntax": "<p>Water is <b>H<sub>2</sub>O</b> and <mark>essential</mark>.</p>\n<a href=\"https://developer.mozilla.org\" target=\"_blank\" title=\"MDN\">Docs</a>",
          "code": {
            "html": "<p><b>Dinosaurs</b> are <i>awesome</i>! <mark>Science:</mark> Water is H<sub>2</sub>O and E = mc<sup>2</sup>. <del>Old text</del></p>\n<a href=\"https://developer.mozilla.org\" target=\"_blank\" title=\"Open MDN in new tab\">Visit MDN Docs</a>",
            "css": "a { color: #1f6fc5; font-weight: 700; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 6 Practical · Links & Formatting",
            "prompt": "Add an `<a href=\"...\" target=\"_blank\">` link, at least one `<sub>` or `<sup>` tag, and an HTML comment.",
            "tasks": [
              "`<a>` with `href` and `target=\"_blank\"`",
              "Use `<sub>` or `<sup>`",
              "Include an HTML comment"
            ],
            "checks": [
              "<a> target=\"_blank\"",
              "<sub> or <sup>",
              "HTML comment"
            ],
            "hint": "Example: <a href=\"https://example.com\" target=\"_blank\">Link</a> and H<sub>2</sub>O.",
            "solution": {
              "html": "<!-- Student notes -->\n<p>Water is <b>H<sub>2</sub>O</b> and <mark>clean</mark>.</p>\n<a href=\"https://developer.mozilla.org\" target=\"_blank\">Explore MDN</a>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which `target` attribute value opens a hyperlink in a new browser tab?",
              "difficulty": "Easy",
              "options": [
                "`target=\"_self\"`",
                "`target=\"_blank\"`",
                "`target=\"_newtab\"`",
                "`target=\"_window\"`"
              ],
              "hintByOption": {
                "0": "`_self` is the default and loads inside the current tab.",
                "2": "`_newtab` is not a valid HTML `target` value.",
                "3": "`_window` is not a standard keyword; browsers recognize `_blank`."
              },
              "answer": 1,
              "why": "`target=\"_blank\"` opens the link in a new tab or window."
            },
            {
              "q": "How do you link to a `<section id=\"contact\">` lower down on the exact same webpage?",
              "difficulty": "Medium",
              "options": [
                "`<a href=\"contact\">` (used for a different purpose in this context)",
                "`<a id=\"contact\">`",
                "`<a href=\"#contact\">`",
                "`<a src=\"#contact\">`"
              ],
              "hintByOption": {
                "0": "Without `#`, the browser looks for a file/page named `contact`.",
                "1": "`id=\"contact\"` marks the destination element, while `href=\"#contact\"` triggers the jump.",
                "3": "Anchor tags use `href`, not `src`."
              },
              "answer": 2,
              "why": "Prefixing the target ID with `#` (`href=\"#contact\"`) scrolls to that element on the same page."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which HTML renders `E = mc²` correctly?",
              "difficulty": "Easy",
              "options": [
                "`E = mc<sub>2</sub>`",
                "`E = mc<u>2</u>`",
                "`E = mc<mark>2</mark>`",
                "`E = mc<sup>2</sup>`"
              ],
              "hintByOption": {
                "0": "`<sub>` drops text below the baseline like `H₂O`.",
                "1": "`<u>` underlines text without raising it.",
                "2": "`<mark>` highlights text with a background color."
              },
              "answer": 3,
              "why": "`<sup>` raises text as superscript (`mc²`)."
            },
            {
              "q": "What will a visitor see on the rendered webpage if your HTML includes `<!-- Update header color -->`?",
              "difficulty": "Easy",
              "options": [
                "Nothing—HTML comments are ignored by the browser renderer",
                "Bold yellow warning banner",
                "The literal angle brackets on screen",
                "A popup alert box"
              ],
              "hintByOption": {
                "1": "Only `<mark>` or CSS styles create yellow banners.",
                "2": "Browsers parse HTML comment syntax and omit it from visual rendering.",
                "3": "Popups come from JavaScript `alert()`, never HTML comments."
              },
              "answer": 0,
              "why": "HTML comments only help developers reading the source code; browsers never render them."
            }
          ]
        }
      ]
    },
    {
      "id": "u9l2",
      "lessonNumber": 2,
      "chapterNumber": 2,
      "title": "HTML Forms, Tables & Media",
      "summary": "Forms, input controls, validation attributes, structured tables with colspan/rowspan, video, audio & YouTube iframes.",
      "filmHref": "ch02/",
      "topics": [
        {
          "title": "1. Forms, Inputs, Textarea & Core Attributes",
          "explanation": "HTML `<form>` sections collect user data such as names, emails, and passwords and send it to a server for processing. Every control lives inside `<form>`: changing `type` on `<input>` swaps between text, email, and password boxes, while `<textarea>` accepts multi-line messages without stripping line breaks.",
          "explanation_ar": "النماذج (`<form>`) هي اللي بتجمّع بيانات المستخدم زي الاسم والإيميل والباسورد وتبعتها للسيرفر. جوه الـ `<form>` بنستخدم `<input>` اللي شكله بيتغير حسب `type` (نص، إيميل، باسورد)، و`<textarea>` لو محتاجين كلام طويل على كذا سطر.",
          "analogy": "A `<form>` is like a printed school registration sheet: each `<label>` tells you what to fill in, `<input placeholder=\"...\">` gives a faint hint inside the blank box, and `required` acts like a red star meaning \"do not leave this empty.\"",
          "analogy_ar": "الـ `<form>` عامل زي استمارة التقديم الورقية: الـ `<label>` بيقولك تكتب إيه في الخانة، والـ `placeholder` مثال خفيف جوه الخانة، و`required` زي النجمة الحمرا اللي مش هتخليك تسلّم الورقة وإنت سايبها فاضية.",
          "commonMistake": "Leaving out the `name` attribute on `<input>` or `<textarea>`—without `name`, the browser has no field key to identify the value when submitting to a server.",
          "watchOut": "Never use `placeholder` instead of `<label>`! Screen readers announce `<label for=\"...\">` cleanly and placeholders vanish as soon as the student starts typing.",
          "quickRef": [
            [
              "`<label for=\"...\">`",
              "Visible field caption linked to input ID",
              "`<label for=\"em\">Email</label>`"
            ],
            [
              "`name=\"...\"`",
              "Key name sent to server on submission",
              "`<input name=\"email\">`"
            ],
            [
              "`placeholder`",
              "Gray example hint inside empty input",
              "`placeholder=\"ali@we.edu\"`"
            ],
            [
              "`required`",
              "Blocks blank submission automatically",
              "`<input type=\"email\" required>`"
            ]
          ],
          "details": [
            {
              "heading": "Control Types & Core Attributes",
              "text": "Use `<input type=\"text\">` only for short one-line strings; prefer `<input type=\"email\">` or `<input type=\"password\">` when collecting emails or secrets. Always link `<label for=\"id\">` to an input ID, include `name=\"...\"` for server identification, use `placeholder` for input hints, and add `required` to block empty submissions."
            }
          ],
          "points": [
            "`<form>`: Container holding interactive controls (`input`, `textarea`, `select`, `button`).",
            "`<input type=\"text\">` / `\"email\"` / `\"password\"`: Single-line inputs (HTML5 strips line breaks here).",
            "`<textarea>`: Multi-line text field preserving line breaks for comments or reviews.",
            "`<label>`, `name`, `placeholder`, `required`: Identify inputs for humans, servers, examples, and browser validation."
          ],
          "points_ar": [
            "`<form>`: الحاوية اللي بتلم كل عناصر الإدخال وتبعتهم مع بعض.",
            "`<input type=\"text\" | \"email\" | \"password\">`: خانات لسطر واحد فقط (لو كتبت `Enter` بيتشال).",
            "`<textarea>`: صندوق نص لكذا سطر عشان التعليقات أو الرسائل الطويلة.",
            "`<label>` و`name` و`placeholder` و`required`: بتوصف الخانة، وتديها اسم للسيرفر، وتظهر تلميح، وتمنع الإرسال لو فاضية."
          ],
          "syntax": "<form>\n  <label for=\"u\">Username:</label>\n  <input id=\"u\" type=\"text\" name=\"username\" placeholder=\"Ali\" required>\n  <textarea name=\"notes\" rows=\"3\"></textarea>\n</form>",
          "code": {
            "html": "<form>\n  <label for=\"u\">Username:</label><br>\n  <input id=\"u\" type=\"text\" placeholder=\"Enter username\"><br><br>\n  <!-- TODO: Add name and required attributes to input, and add a <textarea> -->\n</form>",
            "css": "input, textarea { padding: 6px 10px; margin-top: 4px; width: 240px; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 1 Practical · Login Form Inputs",
            "prompt": "Create a `<form>` containing a required `<input name=\"...\">` with `placeholder` and a `<textarea>`.",
            "tasks": [
              "Wrap in `<form>`",
              "Add `required` input with `name`",
              "Include `<textarea>`"
            ],
            "checks": [
              "Has <form>",
              "Required input + name",
              "Has <textarea>"
            ],
            "hint": "Make sure <input> has both name=\"...\" and required.",
            "solution": {
              "html": "<form>\n  <label>Name:</label><br>\n  <input type=\"text\" name=\"user\" placeholder=\"Student\" required><br><br>\n  <label>Comment:</label><br>\n  <textarea name=\"comment\" rows=\"3\"></textarea>\n</form>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Why does every form input need a `name` attribute when submitting data to a server?",
              "difficulty": "Easy",
              "options": [
                "To change its font size automatically",
                "So the server can identify which field each submitted value belongs to",
                "To mask characters like a password field (applies to a different web development task)",
                "To hide the input from users"
              ],
              "hintByOption": {
                "0": "Font size is controlled via CSS.",
                "2": "Password masking comes from `type=\"password\"`.",
                "3": "Hidden fields use `type=\"hidden\"`."
              },
              "answer": 1,
              "why": "The `name` attribute acts as the key pairing with the entered value in a form submission."
            },
            {
              "q": "Which attribute prevents a user from submitting a form while leaving a mandatory box empty?",
              "difficulty": "Easy",
              "options": [
                "`placeholder`",
                "`name`",
                "`required`",
                "`type`"
              ],
              "hintByOption": {
                "0": "`placeholder` shows gray hint text only; users can still submit blank.",
                "1": "`name` labels the server key, not validation rules.",
                "3": "`type` sets the input kind (text, email, password), not emptiness checking."
              },
              "answer": 2,
              "why": "Adding `required` triggers native browser validation if the field has no value."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which element lets users type multi-line feedback without stripping line breaks?",
              "difficulty": "Easy",
              "options": [
                "`<input type=\"text\">`",
                "`<label>`",
                "`<input type=\"hidden\">`",
                "`<textarea>`"
              ],
              "hintByOption": {
                "0": "`<input type=\"text\">` strips line breaks into a single line.",
                "1": "`<label>` displays static text describing an input.",
                "2": "`type=\"hidden\"` is invisible and not typed by the user."
              },
              "answer": 3,
              "why": "`<textarea>` is built specifically for multi-line text input."
            },
            {
              "q": "A form displays `\"e.g. ali@we.edu\"` inside an empty email box that disappears as soon as the student types. Which attribute created that hint?",
              "difficulty": "Medium",
              "options": [
                "`placeholder=\"e.g. ali@we.edu\"`",
                "`value=\"e.g. ali@we.edu\"`",
                "`title=\"e.g. ali@we.edu\"`",
                "`name=\"email\"`"
              ],
              "hintByOption": {
                "1": "`value` pre-fills real editable text that gets submitted unless cleared.",
                "2": "`title` only shows as a mouse-hover tooltip, not inside the box.",
                "3": "`name` is invisible on screen."
              },
              "answer": 0,
              "why": "`placeholder` shows an example hint inside empty `text`, `email`, `search`, `url`, `tel`, or `password` inputs."
            }
          ]
        },
        {
          "title": "2. Radio Buttons, Checkboxes, Select & Buttons",
          "explanation": "Forms choose the right picker for each kind of decision: `<input type=\"radio\">` when the user picks strictly ONE choice (like payment or delivery method), `<input type=\"checkbox\">` when picking ONE OR MULTIPLE choices (like pizza toppings), `<select>` dropdown menus when options are long (like 195+ countries), and `<button>` or `<input type=\"submit\">` to send the form.",
          "explanation_ar": "كل نوع اختيار ليه أداة مناسبة في الـ `<form>`: الـ `radio` لو المستخدم هيختار إجابة واحدة بس (زي طريقة الدفع)، والـ `checkbox` لو يقدر يختار أكتر من حاجة (زي إضافات البيتزا)، والـ `<select>` كقائمة منسدلة لو الاختيارات كتيرة جدًا زي الدول، وفي الآخر `<button>` للإرسال.",
          "analogy": "Radio buttons work like old car radio presets—pressing one pops all others out so only one station plays. Checkboxes are like ticking items off a shopping list where multiple boxes can be checked together.",
          "analogy_ar": "الـ `radio` زي أزرار الراديو القديمة: لما تدوس على محطة التانية بتفصل. أما الـ `checkbox` زي ورقة الطلبات: تقدر تعلّم على أكتر من اختيار في نفس الوقت.",
          "commonMistake": "Giving radio buttons in the same question different `name` attributes—then the browser lets users click ALL of them at once instead of enforcing a single pick! Also mixing up `checked` (for radio/checkbox) with `selected` (for `<option>`).",
          "details": [
            {
              "heading": "<button> vs. <input type=\"submit\">",
              "text": "While `<input type=\"submit\" value=\"Send\">` is a void (null) element that accepts plain text only, `<button type=\"submit\">` is a full container tag—meaning you can place SVG icons, bold text, or spans inside it and style it much more easily with CSS."
            }
          ],
          "points": [
            "`type=\"radio\"`: Pick ONE choice from a group (share identical `name`; pre-check with `checked`).",
            "`type=\"checkbox\"`: Pick zero, one, or multiple independent options (`checked` pre-selects).",
            "`<select>` + `<option>`: Compact single-choice dropdown (uses `selected` for default option).",
            "`<button>` vs `<input type=\"submit\">`: `<button>` is a container tag supporting nested icons/markup."
          ],
          "points_ar": [
            "`type=\"radio\"`: اختيار واحد فقط—لازم كلهم ياخدوا نفس الـ `name` وبتحدد الافتراضي بـ `checked`.",
            "`type=\"checkbox\"`: اختيار متعدد—ينفع تعلّم على أكتر من مربع مع بعض.",
            "`<select>` + `<option>`: قائمة منسدلة منظمة بدل زحمة اختيارات كتير (الافتراضي بيتحدد بـ `selected`).",
            "`<button>` قصاد `<input type=\"submit\">`: الـ `<button>` وسم حاوية تقدر تحط جواه أيقونات وتنسّقه بالـ `CSS` بسهولة."
          ],
          "syntax": "<select name=\"city\">\n  <option>Cairo</option>\n  <option>Giza</option>\n</select>\n<button type=\"submit\">Send</button>",
          "code": {
            "html": "<form>\n  <p>Toppings: <label><input type=\"checkbox\" checked> Cheese</label> <label><input type=\"checkbox\"> Olives</label></p>\n  <!-- TODO: Add 2+ radio inputs, a <select> with 2+ <option>s, and <button type=\"submit\"> -->\n</form>",
            "css": "button { padding: 8px 16px; background: #1f6fc5; color: white; border: 0; border-radius: 6px; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 2 Practical · Selection Controls",
            "prompt": "Build a form with 2 radio buttons, 1 `<select>` with at least 2 `<option>`s, and a `<button type=\"submit\">`.",
            "tasks": [
              "2+ radio buttons",
              "`<select>` with 2+ `<option>`s",
              "`<button type=\"submit\">`"
            ],
            "checks": [
              "2+ radio inputs",
              "<select> 2+ options",
              "<button> submit"
            ],
            "hint": "Add <input type=\"radio\" name=\"g\"> twice, <select><option>A</option><option>B</option></select>, and <button type=\"submit\">Go</button>.",
            "solution": {
              "html": "<form>\n  <label><input type=\"radio\" name=\"track\" checked> Web</label>\n  <label><input type=\"radio\" name=\"track\"> Networks</label><br><br>\n  <select name=\"year\"><option>Grade 1</option><option>Grade 2</option></select><br><br>\n  <button type=\"submit\">Save</button>\n</form>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which attribute pre-selects a checkbox or radio button when the page loads?",
              "difficulty": "Easy",
              "options": [
                "`selected`",
                "`checked`",
                "`active`",
                "`default`"
              ],
              "hintByOption": {
                "0": "`selected` only works on `<option>` inside `<select>`.",
                "2": "`:active` is a CSS pseudo-class while pressing the mouse, not an HTML pre-check attribute.",
                "3": "`default` is not an HTML form input attribute."
              },
              "answer": 1,
              "why": "Use `checked` on radio/checkbox inputs (`selected` is used on `<option>`)."
            },
            {
              "q": "Why is `<button type=\"submit\">` often preferred over `<input type=\"submit\">`?",
              "difficulty": "Medium",
              "options": [
                "`<button>` works without CSS styling anywhere",
                "`<input type=\"submit\">` cannot submit `<form>` data (applies to a different web development task)",
                "`<button>` is a container tag so you can nest icons, spans, and formatted markup inside it",
                "`<button>` requires zero HTML closing tag"
              ],
              "hintByOption": {
                "0": "Default browser button styling works on both; CSS styles both.",
                "1": "Both `<input type=\"submit\">` and `<button type=\"submit\">` submit the enclosing form.",
                "3": "`<button>` is a paired container requiring `</button>`, whereas `<input>` is self-closing."
              },
              "answer": 2,
              "why": "Because `<button>...</button>` wraps inner HTML content, icons and custom spans fit cleanly inside it."
            }
          ],
          "practicalQuestions": [
            {
              "q": "When offering 195 countries to choose from, which control keeps the form compact?",
              "difficulty": "Easy",
              "options": [
                "195 separate radio buttons (applies to a different web development task)",
                "A borderless `<table>`",
                "`<textarea rows=\"195\">`",
                "`<select>` dropdown with `<option>` tags"
              ],
              "hintByOption": {
                "0": "195 radio buttons would clutter the whole webpage vertically.",
                "1": "`<table>` displays data grids, not form dropdown controls.",
                "2": "`<textarea>` lets users type freely rather than picking validated country choices."
              },
              "answer": 3,
              "why": "`<select>` keeps large single-choice lists clean and compact."
            },
            {
              "q": "Spot the bug: Both `\"Cash\"` and `\"Card\"` radio buttons stay selected at the same time in a payment form. Why?",
              "difficulty": "Medium",
              "options": [
                "They were given different `name` attributes instead of sharing one `name`",
                "Radio buttons require `<textarea>` to group them",
                "The `checked` attribute only works in CSS",
                "Radio buttons must sit inside `<table>`"
              ],
              "hintByOption": {
                "1": "`<textarea>` is for multi-line text, unrelated to radio grouping.",
                "2": "`checked` is a standard HTML boolean attribute.",
                "3": "Radio inputs belong anywhere inside `<form>`."
              },
              "answer": 0,
              "why": "Radio buttons belong to an exclusive group only when they share the exact same `name=\"...\"`."
            }
          ]
        },
        {
          "title": "3. HTML Tables, Captions & Merging Cells",
          "explanation": "HTML tables organize structured data clearly into horizontal rows and vertical columns. Inside `<table>`, `<caption>` adds the table title, `<tr>` defines each Table Row, `<th>` marks bold centered header cells, and `<td>` holds standard Table Data cells. You can merge cells horizontally with `colspan` or vertically with `rowspan`.",
          "explanation_ar": "الجداول (`<table>`) بترتّب البيانات في صفوف وأعمدة واضحة. جوه الجدول بنحط `<caption>` عنوان الجدول، وكل صف بيتعمل بـ `<tr>` (Table Row)، وجواه خلايا العناوين `<th>` (بتظهر تقيلة وفي النص أوتوماتيك) وخلايا البيانات العادية `<td>`. ولو عاوز تدمج خلايا بالعرض تستخدم `colspan`، ولو بالطول تستخدم `rowspan`.",
          "analogy": "Think of an Excel sheet or school timetable: `<tr>` is a horizontal row across the schedule, and when one double-period lab covers two hours vertically, that is `rowspan=\"2\"`.",
          "analogy_ar": "تخيل جدول الحصص في المدرسة: كل صف أفقي هو `<tr>`، ولما يكون فيه حصة عملي واخدة ساعتين ورا بعض بالطول في عمود واحد، ده بالظبط `rowspan=\"2\"`.",
          "commonMistake": "Forgetting to remove extra `<td>` cells from the next row when using `rowspan=\"2\"`, which pushes cells one column too far right and breaks alignment.",
          "details": [
            {
              "heading": "Caption Placement & Merging Math",
              "text": "Place `<caption>` immediately after the opening `<table>` tag. If row 1 uses `<td rowspan=\"2\">Unit 9</td><td>Forms</td>`, then row 2 only needs ONE `<td>Tables</td>` because column 1 is still occupied by the spanned cell from row 1!"
            }
          ],
          "points": [
            "`<table>` & `<caption>`: Outer table container and its descriptive title placed right after `<table>`.",
            "`<tr>`: Defines a single horizontal Table Row.",
            "`<th>` vs `<td>`: `<th>` centers and bolds header labels automatically; `<td>` holds data cells inside `<tr>`.",
            "`colspan` & `rowspan`: Span a cell horizontally across columns (`colspan=\"2\"`) or vertically down rows (`rowspan=\"2\"`)."
          ],
          "points_ar": [
            "`<table>` و`<caption>`: حاوية الجدول كلها، وعنوانه بيتحط بعد `<table>` مباشرة.",
            "`<tr>`: صف أفقي جوه الجدول.",
            "`<th>` قصاد `<td>`: خلايا العناوين `<th>` خطها تقيل ومحاذاة في النص افتراضيًا، أما `<td>` لبيانات الجدول العادية.",
            "`colspan` و`rowspan`: لدمج خليتين أو أكتر بالعرض (`colspan`) أو بالطول (`rowspan`)."
          ],
          "syntax": "<table border=\"1\">\n  <caption>Class Schedule</caption>\n  <tr><th colspan=\"2\">Morning Labs</th></tr>\n  <tr><td rowspan=\"2\">HTML</td><td>9:00 AM</td></tr>\n  <tr><td>10:30 AM</td></tr>\n</table>",
          "code": {
            "html": "<table>\n  <!-- TODO: Add <caption> and <th colspan=\"2\"> -->\n  <tr><td>Unit 9</td><td>HTML Forms</td></tr>\n  <tr><td>Unit 9</td><td>HTML Tables</td></tr>\n</table>",
            "css": "table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #94a3b8; padding: 8px 12px; }\nth { background: #dbeafe; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 3 Practical · Merged Table",
            "prompt": "Create a `<table>` with `<caption>`, a `<th>` using `colspan=\"2\"`, and at least 2 `<td>` cells.",
            "tasks": [
              "`<table>` with `<caption>`",
              "`<th>` with `colspan=\"2\"`",
              "At least 2 `<td>` cells"
            ],
            "checks": [
              "<caption>",
              "<th colspan=\"2\">",
              "2+ <td> cells"
            ],
            "hint": "Place <caption>Title</caption> right after <table>, then <tr><th colspan=\"2\">Header</th></tr>.",
            "solution": {
              "html": "<table border=\"1\">\n  <caption>Workshop Hours</caption>\n  <tr><th colspan=\"2\">Semester 1</th></tr>\n  <tr><td>HTML</td><td>4 hrs</td></tr>\n</table>"
            }
          },
          "theoryQuestions": [
            {
              "q": "How do you merge two vertical rows into one tall cell?",
              "difficulty": "Easy",
              "options": [
                "`colspan=\"2\"`",
                "`rowspan=\"2\"`",
                "`merge=\"2\"`",
                "`span=\"vertical\"`"
              ],
              "hintByOption": {
                "0": "`colspan` merges horizontally across columns, not vertically down rows.",
                "2": "`merge` is not a valid HTML table attribute.",
                "3": "Table cells accept numeric counts on `rowspan` / `colspan`."
              },
              "answer": 1,
              "why": "`rowspan` merges vertically across rows; `colspan` merges horizontally across columns."
            },
            {
              "q": "Where should the `<caption>` tag be placed inside a `<table>`?",
              "difficulty": "Easy",
              "options": [
                "Inside the last `<td>`",
                "Inside `<head>`",
                "Immediately after the opening `<table>` tag",
                "Outside `</table>` after the closing tag (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "`<caption>` labels the entire table, not a single cell.",
                "1": "`<caption>` is visible table content inside `<body>`, not `<head>`.",
                "3": "A caption must be the first child inside `<table>`."
              },
              "answer": 2,
              "why": "HTML places `<caption>` right after opening `<table>` to title the table."
            }
          ],
          "practicalQuestions": [
            {
              "q": "By default in browsers, how is text inside `<th>` displayed compared to `<td>`?",
              "difficulty": "Easy",
              "options": [
                "Italic and right-aligned",
                "Subscripted",
                "Hidden until clicked",
                "Bold and centered"
              ],
              "hintByOption": {
                "0": "Default headers are bold and centered, not italic/right.",
                "1": "Subscript belongs to `<sub>`.",
                "2": "`<th>` headings are always visible at the top/side of tables."
              },
              "answer": 3,
              "why": "Table headers (`<th>`) render bold and centered by default."
            },
            {
              "q": "Predict table structure: Row 1 has `<th colspan=\"3\">Grades</th>`. Row 2 uses `<td>`. How many `<td>` cells belong in Row 2 to match Row 1 width?",
              "difficulty": "Medium",
              "options": [
                "`3` cells",
                "`2` cells",
                "`1` cell",
                "`6` cells"
              ],
              "hintByOption": {
                "1": "Two `<td>` cells leave the 3rd column empty.",
                "2": "One `<td>` without `colspan` only spans 1 column out of 3.",
                "3": "Six cells would double the columns to 6."
              },
              "answer": 0,
              "why": "Because `<th colspan=\"3\">` spans 3 columns, a full matching row needs 3 standard `<td>` cells."
            }
          ]
        },
        {
          "title": "4. HTML Media (<video>, <audio> & <iframe>)",
          "explanation": "HTML5 embeds video and audio directly inside web pages with `<video>` and `<audio>`—unlike `<img>`, both require start AND closing tags (`</video>`, `</audio>`). To embed external players such as YouTube videos cleanly, use an `<iframe>` copying the YouTube Share -> Embed URL.",
          "explanation_ar": "في `HTML5` نقدر نحط فيديوهات وصوتيات جوه الصفحة مباشرة بوسم `<video>` و`<audio>` (وعكس `<img>` لازم ليهم قفلة `</video>` و`</audio>`). ولو عاوز تحط فيديو من يوتيوب، بتستخدم `<iframe>` وتحط رابط الـ `Embed` من زرار `Share`.",
          "analogy": "`<audio>` and `<video>` act like built-in media players right on your page with play/pause knobs (`controls`), while `<iframe>` is like cutting a rectangular TV window in your page showing YouTube live inside it.",
          "analogy_ar": "`<audio>` و`<video>` زي مشغل أغاني أو فيديو متركّب في الصفحة بزرايره (`controls`)، أما `<iframe>` فكأنك فاتح شباك صغير جوه صفحتك بيعرض شاشة يوتيوب جواها.",
          "commonMistake": "Expecting `autoplay` video with sound to start automatically—modern Chrome, Edge, and Safari block unmuted autoplay unless you pair `autoplay` with `muted`.",
          "details": [
            {
              "heading": "Media Attributes & YouTube Query Params",
              "text": "For `<video>` and `<audio>`, `controls` renders play/pause/volume bars, `loop` restarts when finished, `muted` starts silently, and `autoplay` auto-starts (works reliably when `muted` is present). On YouTube `<iframe>` embeds, adding `?autoplay=1&mute=1` achieves the same effect."
            }
          ],
          "points": [
            "`<video>` (needs closing `</video>`): Uses `src`/`<source>`, `width`, `height`, `controls`, `autoplay`, and `muted`.",
            "`<audio>` (needs closing `</audio>`): Embeds sound using `controls`, `autoplay`, `loop`, `muted`, and `src`.",
            "`<iframe>`: Displays external pages or YouTube Share embed URLs (`autoplay=1&mute=1` + `title`)."
          ],
          "points_ar": [
            "`<video>` (بيحتاج قفلة `</video>`): بياخد `src` و`width` و`height` و`controls` لإظهار الزراير و`autoplay` مع `muted`.",
            "`<audio>` (بيحتاج قفلة `</audio>`): لتشغيل الصوت مع خصائص `controls` و`loop` و`muted` و`src`.",
            "`<iframe>`: لعرض صفحة خارجية أو فيديو يوتيوب برابط الـ `Embed` مع إضافة `title` عشان سهولة الوصول."
          ],
          "syntax": "<video width=\"320\" controls muted autoplay>\n  <source src=\"demo.mp4\" type=\"video/mp4\">\n</video>\n<audio src=\"track.mp3\" controls loop></audio>",
          "code": {
            "html": "<h3>Audio Player</h3>\n<audio controls src=\"\"></audio>\n<h3>Video Player</h3>\n<video width=\"280\" height=\"150\" controls></video>\n<!-- TODO: Add loop to <audio> and muted to <video> -->",
            "css": "",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 4 Practical · Media Elements",
            "prompt": "Add an `<audio>` element with `controls` and `loop`, plus a `<video>` element with `controls` and `muted`.",
            "tasks": [
              "`<audio controls loop>`",
              "`<video controls muted>`"
            ],
            "checks": [
              "<audio controls loop>",
              "<video controls muted>"
            ],
            "hint": "Write <audio controls loop></audio> and <video controls muted width=\"260\"></video>.",
            "solution": {
              "html": "<audio controls loop src=\"\"></audio>\n<br>\n<video controls muted width=\"280\" height=\"160\"></video>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which attribute should pair with `autoplay` on a `<video>` so browsers allow automatic playback?",
              "difficulty": "Easy",
              "options": [
                "`hidden`",
                "`muted`",
                "`disabled`",
                "`placeholder`"
              ],
              "hintByOption": {
                "0": "`hidden` conceals the player completely.",
                "2": "`disabled` belongs to form buttons/inputs, not `<video>`.",
                "3": "`placeholder` is for text inputs."
              },
              "answer": 1,
              "why": "Modern browsers allow autoplay reliably when `muted` is set."
            },
            {
              "q": "Unlike self-closing `<img>`, how are `<video>` and `<audio>` written in HTML5?",
              "difficulty": "Easy",
              "options": [
                "Only inside CSS files",
                "Without opening angle brackets (applies to a different web development task)",
                "With both an opening tag and a closing tag (`</video>`, `</audio>`)",
                "Inside `<title>`"
              ],
              "hintByOption": {
                "0": "CSS handles styling, not media embedding.",
                "1": "Every HTML element uses `<tag>` syntax.",
                "3": "`<title>` only sets browser tab plain text."
              },
              "answer": 2,
              "why": "`<video>` and `<audio>` require opening and closing tags so `<source>` or fallback text can sit inside."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which HTML element embeds a YouTube video using its Share embed URL?",
              "difficulty": "Easy",
              "options": [
                "`<youtube>`",
                "`<dl>`",
                "`<embed-video>`",
                "`<iframe>`"
              ],
              "hintByOption": {
                "0": "There is no `<youtube>` tag in standard HTML.",
                "1": "`<dl>` creates a description list.",
                "2": "`<embed-video>` is not a valid HTML tag."
              },
              "answer": 3,
              "why": "`<iframe>` embeds external web pages and YouTube players."
            },
            {
              "q": "Spot the problem: A student writes `<audio src=\"beep.mp3\" loop></audio>` and complains visitors see nothing on screen to click Play. Why?",
              "difficulty": "Medium",
              "options": [
                "They forgot the `controls` attribute, so the browser rendered an invisible audio box",
                "Audio only plays inside `<table>`",
                "`loop` deletes audio controls",
                "`.mp3` files need `colspan=\"2\"`"
              ],
              "hintByOption": {
                "1": "Audio plays anywhere in `<body>`.",
                "2": "`loop` repeats playback cleanly alongside `controls`.",
                "3": "`colspan` is an HTML table attribute."
              },
              "answer": 0,
              "why": "Adding `controls` makes play, pause, progress, and volume buttons visible."
            }
          ]
        }
      ]
    },
    {
      "id": "u9l3",
      "lessonNumber": 3,
      "chapterNumber": 3,
      "title": "Styling with CSS",
      "summary": "CSS rule syntax, linking methods, backgrounds, HEX/RGB/RGBA colors, font/text properties, and the CSS Box Model.",
      "filmHref": "ch03/",
      "topics": [
        {
          "title": "1. CSS Syntax & Three Ways to Apply CSS",
          "explanation": "CSS (Cascading Style Sheets) controls the presentation of an HTML document—colors, fonts, sizes, spacing, and layout. Even though HTML and CSS are separate languages, they always work hand in hand. Every CSS rule has two parts: a Selector targeting HTML element(s), and a Declaration Block containing `property: value;` pairs.",
          "explanation_ar": "لغة الـ `CSS` (اختصار `Cascading Style Sheets`) هي المسؤولة عن الشكل والألوان والخطوط وتنسيق الصفحة. الـ `HTML` هو المبنى، والـ `CSS` هو الدهان والديكور. كل قاعدة `CSS` بتتكوّن من حاجتين: الـ `Selector` اللي بيختار العنصر، وجوه الأقواس `{ }` الخصائص والقيم (`property: value;`).",
          "analogy": "If HTML is the skeleton and bricks of a house, CSS is the paint, tiles, lighting, and furniture deciding how every room looks and feels.",
          "analogy_ar": "لو الـ `HTML` هو الطوب والعمدان بتاعة البيت، فالـ `CSS` هو الدهان والسيراميك والديكور اللي بيخلي شكله حلو ومريح للعين.",
          "commonMistake": "Forgetting the semicolon `;` after a CSS declaration—the browser fails to read that declaration or breaks the rule below it! Also mixing up `selector` with `property`.",
          "details": [
            {
              "heading": "External vs. Internal vs. Inline CSS",
              "text": "1) External stylesheet (`<link rel=\"stylesheet\" href=\"style.css\">` inside `<head>`): one standalone `.css` file can style an entire multi-page website consistently. 2) Internal stylesheet (`<style>...</style>` in `<head>`): styles a single page only. 3) Inline styling (`style=\"...\"` attribute on an element): overrides just that one tag and gets hard to maintain on large sites."
            }
          ],
          "points": [
            "CSS Rule anatomy: `Selector { property: value; }` (semicolon `;` separates each declaration).",
            "`External Stylesheet`: `<link rel=\"stylesheet\" href=\"style.css\">` inside `<head>` (best for whole sites).",
            "`Internal Stylesheet`: `<style>` element inside `<head>` affecting one HTML file only.",
            "`Inline Styling`: `style=\"...\"` attribute applied directly to a single tag."
          ],
          "points_ar": [
            "تركيب القاعدة: `Selector { property: value; }` (ومتنساش الفاصلة المنقوطة `;` بعد كل سطر).",
            "ملف خارجي (`External`): بتربط ملف `.css` بوسم `<link>` جوه `<head>` وده أفضل حل عشان تنسّق بيه الموقع كله من ملف واحد.",
            "تنسيق داخلي (`Internal`): وسم `<style>` جوه `<head>` وده بيشتغل على الصفحة دي بس.",
            "تنسيق على السطر (`Inline`): خاصية `style=\"...\"` جوه الوسم نفسه ومناسب لتعديل سريع لعنصر واحد فقط."
          ],
          "syntax": "p {\n  color: blue;\n  font-size: 18px;\n}",
          "code": {
            "html": "<h1>Styled Heading</h1>\n<p>CSS separates presentation from HTML structure.</p>",
            "css": "h1 { color: #1f6fc5; }\n/* TODO: Add a rule for p with a custom color and font-size >= 18px */",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 1 Practical · First CSS Rule",
            "prompt": "Write a CSS rule targeting `p` to change its `color` and `font-size`.",
            "tasks": [
              "Style `h1` or `p` with a custom `color`",
              "Set `font-size` on `p`"
            ],
            "checks": [
              "<p> color styled",
              "<p> font-size >= 18px"
            ],
            "hint": "Try p { color: #0f766e; font-size: 20px; }",
            "solution": {
              "css": "h1 { color: #1f6fc5; }\np { color: #0f766e; font-size: 20px; }"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which method applies consistent CSS across an entire multi-page website using one file?",
              "difficulty": "Easy",
              "options": [
                "Inline `style` attribute",
                "External `.css` stylesheet linked in `<head>`",
                "HTML comments",
                "Putting CSS inside `<body>` text (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "Inline `style` only styles a single HTML element on one page.",
                "2": "HTML comments are completely ignored by browsers.",
                "3": "CSS typed as normal paragraph text renders literally on screen."
              },
              "answer": 1,
              "why": "External stylesheets let every HTML page share one design file."
            },
            {
              "q": "Where in the HTML document do you place `<link rel=\"stylesheet\" href=\"style.css\">`?",
              "difficulty": "Easy",
              "options": [
                "Inside `<footer>`",
                "Inside `<table>`",
                "Inside `<head>`",
                "After `</html>`"
              ],
              "hintByOption": {
                "0": "`<footer>` is visible page content, not metadata.",
                "1": "`<table>` displays row/column data.",
                "3": "Nothing should sit outside the closing `</html>` root tag."
              },
              "answer": 2,
              "why": "Stylesheet `<link>` tags live inside `<head>` so styling loads before `<body>` renders."
            }
          ],
          "practicalQuestions": [
            {
              "q": "In `h1 { color: navy; }`, what is `color` called?",
              "difficulty": "Easy",
              "options": [
                "Selector",
                "Tag",
                "Value",
                "Property"
              ],
              "hintByOption": {
                "0": "`h1` is the selector targeting heading elements.",
                "1": "HTML has tags; CSS rules use selectors, properties, and values.",
                "2": "`navy` is the value assigned to the property."
              },
              "answer": 3,
              "why": "`h1` is the selector, `color` is the property, and `navy` is the value."
            },
            {
              "q": "Spot the bug: In `p { color: red font-size: 18px; }`, why do both declarations fail?",
              "difficulty": "Medium",
              "options": [
                "Missing semicolon `;` between `red` and `font-size`",
                "`p` cannot have a font size in CSS",
                "`color` must always come after `font-size`",
                "`red` must be written in ALL CAPS"
              ],
              "hintByOption": {
                "1": "CSS `font-size` works on paragraphs and almost any text element.",
                "2": "CSS property order inside `{ }` does not break syntax.",
                "3": "CSS color names are case-insensitive."
              },
              "answer": 0,
              "why": "Every CSS declaration inside `{ }` must end with `;` so the parser knows where the next property starts."
            }
          ]
        },
        {
          "title": "2. CSS Backgrounds & Colors (HEX, RGB, RGBA, HSL)",
          "explanation": "Backgrounds play a key role in both visual design and text readability. CSS lets you paint `background-color` or place `background-image: url(...)` and fine-tune tiling (`background-repeat`), scrolling (`background-attachment`), alignment (`background-position`), and scaling (`background-size`). CSS supports Color Names, HEX (`#F8DB46`), RGB (`rgb(255, 0, 0)`), RGBA (`rgba(255, 0, 0, 0.5)`), and HSL (`hsl(hue, sat%, light%)` / `hsla()`).",
          "explanation_ar": "الخلفيات والألوان في الـ `CSS` مهمين جدًا لجمال الصفحة ووضوح الكلام. نقدر نلوّن أي عنصر بـ `background-color` أو نحط صورة بـ `background-image` ونتحكم في تكرارها ومقاسها (`cover` أو `contain`). وكمان نقدر نكتب الألوان بأسماء جاهزة أو كود `HEX` أو `RGB` / `RGBA` للشفافية أو `HSL`.",
          "analogy": "`background-size: cover` is like stretching wallpaper so it covers the whole wall with zero white edges, whereas `contain` frames an entire poster inside the wall without cropping any corner.",
          "analogy_ar": "خاصية `background-size: cover` زي ما تفرد ورق حائط يغطي الحيطة كلها من غير أي فراغ (حتى لو اتقص طرفه)، أما `contain` فزي برواز صورة بتتأكد إنه كله باين جوه المساحة من غير قص.",
          "commonMistake": "Choosing low contrast text on top of bright backgrounds or hero images—pair readable text colors (like white on dark `rgba(...)` overlays) and stop unwanted tiny tile repeats with `background-repeat: no-repeat;`.",
          "details": [
            {
              "heading": "Five Color Formats in CSS",
              "text": "Use predefined color names (`red`, `white`), 6-digit HEX (`#FF0000` for red), RGB (`rgb(255, 0, 0)`), RGBA adding an alpha opacity from `0` to `1` (`rgba(255, 0, 0, 0.5)`), or HSL/HSLA (`hsl(210, 90%, 50%)` where Hue is 0–360°, Saturation is %, and Lightness is %)."
            }
          ],
          "points": [
            "`background-color` & `background-image`: Solid colors or `url(...)` backdrops.",
            "`background-repeat`: `repeat` (both axes), `repeat-x` (horizontal), `repeat-y` (vertical), or `no-repeat`.",
            "`background-attachment` & `background-position`: `scroll` vs `fixed`; `top`, `center`, `px`, or `%`.",
            "`background-size`: `contain` (fits full image cleanly) vs `cover` (fills container edge-to-edge).",
            "Color notations: Named (`red`), `HEX` (`#F8DB46`), `RGB`, `RGBA` (with alpha transparency), and `HSL`/`HSLA`."
          ],
          "points_ar": [
            "`background-color` و`background-image`: لتحديد لون خلفية أو صورة بالـ `url(...)`.",
            "`background-repeat`: بتحدد الصورة تتكرر بالعرض `repeat-x` ولا بالطول `repeat-y` ولا تتمنع التكرار بـ `no-repeat`.",
            "`background-attachment` و`background-position`: تثبّت الخلفية `fixed` أو تتحرك مع السكرول `scroll` وتحدد مكانها.",
            "`background-size`: `contain` بيعرض الصورة كلها كاملة جوه الإطار، و`cover` بيكبّرها تملى المساحة كلها.",
            "صيغ الألوان: أسماء جاهزة، أو `HEX` زي `#F8DB46`، أو `RGB` / `RGBA` للشفافية، أو `HSL` / `HSLA`."
          ],
          "syntax": ".hero {\n  background-color: rgba(31, 111, 197, 0.9);\n  background-repeat: no-repeat;\n  background-size: cover;\n}",
          "code": {
            "html": "<div class=\"hero\">\n  <h2>Background &amp; RGBA</h2>\n  <p>Transparent overlays make text readable!</p>\n</div>",
            "css": ".hero {\n  padding: 24px;\n  border-radius: 12px;\n  /* TODO: Add background-color and color: white; */\n}",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 2 Practical · RGBA Background",
            "prompt": "Set `.hero` `background-color` using an `rgba(...)` or `#HEX` value and white text.",
            "tasks": [
              "Set `.hero` `background-color`",
              "Keep text contrast clear"
            ],
            "checks": [
              "background-color applied",
              "color is light"
            ],
            "hint": "Keep background-color: rgba(...) and color: white;.",
            "solution": {
              "css": ".hero {\n  background-color: rgba(15, 118, 110, 0.9);\n  color: white;\n  padding: 24px;\n  border-radius: 12px;\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which `background-size` value scales an image to fill the entire container without leaving empty gaps?",
              "difficulty": "Easy",
              "options": [
                "`contain`",
                "`cover`",
                "`no-repeat`",
                "`scroll`"
              ],
              "hintByOption": {
                "0": "`contain` keeps the entire image visible even if empty gaps stay on the sides.",
                "2": "`no-repeat` prevents tiling, not scaling.",
                "3": "`scroll` belongs to `background-attachment`."
              },
              "answer": 1,
              "why": "`cover` scales the image until it fills the entire container; `contain` fits the whole image inside."
            },
            {
              "q": "How can you make a background picture repeat horizontally across the top without repeating downward?",
              "difficulty": "Medium",
              "options": [
                "`background-repeat: repeat-y;`",
                "`background-repeat: no-repeat;`",
                "`background-repeat: repeat-x;`",
                "`background-position: fixed;`"
              ],
              "hintByOption": {
                "0": "`repeat-y` repeats vertically along the Y axis.",
                "1": "`no-repeat` draws the image only once.",
                "3": "`fixed` belongs to `background-attachment`, not `background-position` or repetition."
              },
              "answer": 2,
              "why": "`repeat-x` repeats along the horizontal X axis only."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What does the `0.5` represent in `rgba(255, 0, 0, 0.5)`?",
              "difficulty": "Easy",
              "options": [
                "Image zoom",
                "Border thickness in pixels (applies to a different web development task)",
                "Green intensity",
                "50% transparency (alpha opacity channel)"
              ],
              "hintByOption": {
                "0": "`rgba()` only describes color and opacity.",
                "1": "Borders use `border-width`.",
                "2": "The second value (`0`) is Green; the fourth is Alpha."
              },
              "answer": 3,
              "why": "The fourth number in `rgba()` is alpha opacity from `0.0` (invisible) to `1.0` (solid)."
            },
            {
              "q": "Which `hsl()` value gives a pure bright color at `100%` saturation and `50%` balanced lightness?",
              "difficulty": "Medium",
              "options": [
                "`hsl(210, 100%, 50%)`",
                "`hsl(210, 0%, 0%)`",
                "`hsl(210px, 50, 100)`",
                "`rgb(210, 100%, 50%)`"
              ],
              "hintByOption": {
                "1": "`0%` lightness is pure pitch black.",
                "2": "Hue is unitless degrees (`0–360`), and saturation/lightness require `%`.",
                "3": "`rgb()` takes `0–255` channels, not hue degrees."
              },
              "answer": 0,
              "why": "`hsl(hue, saturation%, lightness%)` measures color cleanly on a 360-degree color wheel."
            }
          ]
        },
        {
          "title": "3. CSS Font & Text Properties",
          "explanation": "CSS separates typography into two clean groups: Font properties (controlling the typeface itself: `font-family` with fallback fonts, `font-size`, `font-weight`, `font-style`, `line-height`, and `font` shorthand) and Text properties (controlling layout and styling: `color`, `text-align`, `text-decoration`, `text-transform`, `letter-spacing`, and `word-spacing`).",
          "explanation_ar": "الـ `CSS` بيقسم تنسيق الكتابة لمجموعتين: خصائص الـ `Font` اللي بتتحكم في نوع الخط وحجمه وتخنه وارتفاع السطر (`font-family`, `font-size`, `font-weight`, `line-height`)، وخصائص الـ `Text` اللي بتتحكم في لون الكلام ومحاذاته وحالة الحروف والمسافات (`color`, `text-align`, `text-transform`, `letter-spacing`, `word-spacing`).",
          "analogy": "`Font` properties pick which pen and nib thickness you hold, while `Text` properties decide how cleanly you align words on the page and space lines apart.",
          "analogy_ar": "خصائص الـ `Font` زي ما تختار نوع القلم وحجم سنه، أما خصائص الـ `Text` هي ترتيب السطور والمحاذاة والمسافات بين الحروف والكلمات.",
          "commonMistake": "Confusing `letter-spacing` (space between characters) with `word-spacing` (space between words), or writing `font-transform` instead of `text-transform`!",
          "details": [
            {
              "heading": "Typography Polish Tips",
              "text": "Always provide fallback fonts in `font-family: \"Segoe UI\", Arial, sans-serif;` so if one font is missing on a user device, the next loads cleanly. Use `line-height: 1.5` to `1.7` for easy paragraph reading, and `text-transform: uppercase | lowercase | capitalize` instead of retyping HTML text in ALL CAPS."
            }
          ],
          "points": [
            "Font properties: `font-family` (list fallbacks), `font-size`, `font-weight`, `font-style` (`italic`/`normal`), `line-height`.",
            "Text properties: `color`, `text-align`, `text-decoration` (`underline`/`none`), `text-transform` (`uppercase`/`lowercase`/`capitalize`).",
            "Spacing: `letter-spacing` adjusts gaps between characters; `word-spacing` adjusts gaps between words."
          ],
          "points_ar": [
            "خصائص الخط (`Font`): `font-family` (مع خطوط بديلة احتياطي)، `font-size`، `font-weight`، `font-style` (مايل/عادي)، و`line-height` لتوسيع المسافة بين السطور.",
            "خصائص النص (`Text`): `color`، `text-align`، `text-decoration` (زي شيل الخط من تحت اللينكات بـ `none`)، و`text-transform` لتحويل الحروف (`uppercase`/`capitalize`).",
            "المسافات: `letter-spacing` بين الحروف وبعضها، و`word-spacing` بين الكلمات."
          ],
          "syntax": "h2 {\n  font-family: \"Segoe UI\", Arial, sans-serif;\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n}",
          "code": {
            "html": "<h2 class=\"title\">Typography Demo</h2>\n<p class=\"copy\">Clear line-height and letter-spacing make reading effortless.</p>",
            "css": ".title {\n  color: #1e3a8a;\n  /* TODO: Add text-align: center; text-transform: uppercase; letter-spacing: 2px; */\n}\n.copy {\n  line-height: 1.6;\n  word-spacing: 4px;\n}",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 3 Practical · Typography Rules",
            "prompt": "Center `.title`, apply `text-transform: uppercase`, and add `letter-spacing` greater than 0.",
            "tasks": [
              "`text-align: center`",
              "`text-transform: uppercase`",
              "`letter-spacing > 0`"
            ],
            "checks": [
              "text-align: center",
              "uppercase",
              "letter-spacing > 0"
            ],
            "hint": "Set text-align: center; text-transform: uppercase; letter-spacing: 2px;.",
            "solution": {
              "css": ".title {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  color: #1e3a8a;\n}\n.copy { line-height: 1.6; }"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which property adjusts the vertical space between lines of text?",
              "difficulty": "Easy",
              "options": [
                "`letter-spacing`",
                "`line-height`",
                "`word-spacing`",
                "`font-style`"
              ],
              "hintByOption": {
                "0": "`letter-spacing` adds horizontal gap between individual letters.",
                "2": "`word-spacing` adds horizontal gap between whole words.",
                "3": "`font-style` switches between normal and italic."
              },
              "answer": 1,
              "why": "`line-height` controls vertical spacing between lines of text."
            },
            {
              "q": "Why should `font-family` list more than one font (e.g., `\"Segoe UI\", Arial, sans-serif`)?",
              "difficulty": "Medium",
              "options": [
                "Browsers forbid single-font declarations",
                "It mixes all three fonts onto every letter at once",
                "If the first font is missing on a visitor device, the browser falls back to the next font in the list",
                "It doubles rendering speed only when 3 names appear (applies to a different web development task)"
              ],
              "hintByOption": {
                "0": "Single fonts work syntactically, though a generic fallback like `sans-serif` is safer.",
                "1": "Only the first installed/available font in the list gets applied.",
                "3": "Font fallbacks are for device compatibility, not doubling speed."
              },
              "answer": 2,
              "why": "Fallback font stacks prevent unexpected system defaults when a custom font is absent."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which property changes `\"hello world\"` to `\"HELLO WORLD\"` visually without editing HTML?",
              "difficulty": "Easy",
              "options": [
                "`text-decoration: uppercase;`",
                "`letter-transform: all;`",
                "`font-style: uppercase;`",
                "`text-transform: uppercase;`"
              ],
              "hintByOption": {
                "0": "`text-decoration` draws lines (underline/line-through/none).",
                "1": "`letter-transform` is not a real CSS property.",
                "2": "`font-style` toggles italic or normal."
              },
              "answer": 3,
              "why": "`text-transform` handles `uppercase`, `lowercase`, and `capitalize`."
            },
            {
              "q": "A designer wants `<h3>` navigation links without any blue underline. Which rule removes the default link underline?",
              "difficulty": "Easy",
              "options": [
                "`text-decoration: none;`",
                "`text-transform: none;`",
                "`font-weight: normal;`",
                "`word-spacing: 0;`"
              ],
              "hintByOption": {
                "1": "`text-transform` only controls letter capitalization.",
                "2": "`font-weight` changes stroke boldness.",
                "3": "`word-spacing` only changes gaps between words."
              },
              "answer": 0,
              "why": "`text-decoration: none;` strips the default anchor underline cleanly."
            }
          ]
        },
        {
          "title": "4. CSS Box Model & box-sizing",
          "explanation": "The CSS Box Model treats every HTML element as a rectangular box made of four concentric layers from inside out: Content (`width`/`height`) -> Padding (inner cushion around content) -> Border (edge around padding with `border-width`, `border-style`, `border-color`, `border-radius`) -> Margin (outer gap separating elements). Setting `box-sizing: border-box;` keeps total rendered width predictable.",
          "explanation_ar": "الـ `Box Model` هي قاعدة أساسية في الـ `CSS` بتعامل كل عنصر كأنه صندوق متكون من 4 طبقات من جوه لبره: المحتوى (`Content`) -> الحشوة الداخلية (`Padding`) -> الإطار (`Border`) -> المسافة الخارجية (`Margin`). وخاصية `box-sizing: border-box;` بتخلي مقاس `width` شامل الحشوة والإطار عشان التصميم ميبوظش منك.",
          "analogy": "Think of framing a painting to hang on a wall: the canvas is `Content`, the soft white mat around it is `Padding`, the wooden frame is `Border`, and the empty wall space separating it from the next picture is `Margin`.",
          "analogy_ar": "تخيل برواز لوحة على الحيطة: اللوحة نفسها هي الـ `Content`، والورق الفاضي جوه البرواز هو الـ `Padding`، والبرواز الخشب هو الـ `Border`، والمسافة الفاضية بين اللوحة دي واللي جنبها على الحيطة هي الـ `Margin`.",
          "commonMistake": "Leaving `box-sizing` at default `content-box`, setting `width: 50%` plus `padding: 20px`, and wondering why two 50% cards overflow horizontally!",
          "watchOut": "Setting `* { box-sizing: border-box; }` at the top of modern stylesheets prevents surprise width growth when buttons or cards receive extra padding or borders.",
          "quickRef": [
            [
              "`padding`",
              "Inner spacing between text and border",
              "`padding: 16px 20px;`"
            ],
            [
              "`border-style`",
              "Stroke look: `solid`, `dashed`, `dotted`, `none`",
              "`border: 2px dashed #2563eb;`"
            ],
            [
              "`margin: 0 auto;`",
              "Centers fixed-width block horizontally",
              "`max-width: 960px; margin: 0 auto;`"
            ],
            [
              "`border-box`",
              "Includes padding + border inside `width`",
              "`box-sizing: border-box;`"
            ]
          ],
          "details": [
            {
              "heading": "Border Properties & Shorthand Directions",
              "text": "`border-width` (`thin`, `medium`, `thick`, `2px`), `border-style` (`solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`, `hidden`), and `border-color` combine into shorthand `border: 4px solid black;`. You can also target `border-top/right/bottom/left` or round corners with `border-radius`. Notice `margin` and `padding` 4-value shorthand ALWAYS goes clockwise (`top right bottom left`), and `margin: 0 auto` centers block boxes horizontally (note: `padding` never accepts `auto`)."
            }
          ],
          "points": [
            "`Content`: Inner text or image (`width` & `height`).",
            "`Padding`: Inner cushion inside the box (`padding-top/right/bottom/left`; cannot use `auto`).",
            "`Border`: Line around padding—`border-style` accepts `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`, `hidden` (`border-radius` rounds corners).",
            "`Margin`: Outer space outside border (`top right bottom left` clockwise; `margin: 0 auto` centers horizontally).",
            "`box-sizing: border-box` vs `content-box`: `border-box` folds `padding` + `border` inside `width`."
          ],
          "points_ar": [
            "`Content`: المحتوى الفعلي (كلام أو صورة) ومقاسه `width` و`height`.",
            "`Padding`: المسافة الداخلية بين المحتوى والبرواز (ومينفعش ياخد `auto`).",
            "`Border`: الإطار اللي بره—قيم `border-style` ممكن تبقى `solid` أو `dashed` أو `dotted` أو `double` أو `groove` أو `none`، و`border-radius` بتدوّر الزوايا.",
            "`Margin`: المسافة الخارجية بين العنصر واللي جنبه، ولو كتبت 4 قيم بيمشي مع عقارب الساعة (فوق، يمين، تحت، شمال)، و`margin: 0 auto` بيوسّط العنصر بالعرض.",
            "`box-sizing: border-box`: بيمنع الـ `padding` والـ `border` إنهم يزوّدوا العرض الكلي فوق الـ `width`."
          ],
          "syntax": ".card {\n  width: 280px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  border-radius: 12px;\n  margin: 16px auto;\n}",
          "code": {
            "html": "<div class=\"box-card\">Exact 280px Box Model Card</div>",
            "css": ".box-card {\n  width: 280px;\n  padding: 20px;\n  margin: 20px auto;\n  background: #eff6ff;\n  /* TODO: Add box-sizing: border-box; plus border and border-radius */\n}",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 4 Practical · Box Model Card",
            "prompt": "Configure `.box-card` with `width: 280px`, `box-sizing: border-box`, `padding`, `border`, and `border-radius`.",
            "tasks": [
              "`box-sizing: border-box`",
              "Rendered width exactly `280px`",
              "Visible border + rounded corners"
            ],
            "checks": [
              "border-box",
              "width === 280px",
              "border + radius"
            ],
            "hint": "Ensure width: 280px; box-sizing: border-box; padding: 20px; border: 3px solid ...; border-radius: 12px;.",
            "solution": {
              "css": ".box-card {\n  width: 280px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  border-radius: 12px;\n  margin: 20px auto;\n  background: #eff6ff;\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "What is the clockwise shorthand order for `margin: 10px 20px 30px 40px;`?",
              "difficulty": "Easy",
              "options": [
                "`left, right, top, bottom`",
                "`top, right, bottom, left`",
                "`bottom, top, left, right`",
                "`right, top, left, bottom`"
              ],
              "hintByOption": {
                "0": "Think of a clock starting at 12 o'clock (`top`) and moving clockwise.",
                "2": "`top` is always the first number.",
                "3": "12 o'clock (`top`) comes first, then 3 (`right`), 6 (`bottom`), 9 (`left`)."
              },
              "answer": 1,
              "why": "CSS four-value shorthand always goes clockwise: Top, Right, Bottom, Left."
            },
            {
              "q": "Which `border-style` renders a pattern of small round dots around the element?",
              "difficulty": "Easy",
              "options": [
                "`dashed`",
                "`solid`",
                "`dotted`",
                "`none`"
              ],
              "hintByOption": {
                "0": "`dashed` draws short rectangular dashes rather than dots.",
                "1": "`solid` draws a continuous straight line.",
                "3": "`none` hides the border completely."
              },
              "answer": 2,
              "why": "`border-style` values include `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`, and `hidden`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "A `div` has `width: 200px; padding: 20px; border: 5px solid black;` and `box-sizing: content-box`. What is its rendered total width?",
              "difficulty": "Challenge",
              "options": [
                "`200px`",
                "`225px`",
                "`290px`",
                "`250px`"
              ],
              "hintByOption": {
                "0": "That would only happen with `box-sizing: border-box`.",
                "1": "Remember both LEFT and RIGHT sides each add padding (`20+20`) and border (`5+5`).",
                "2": "`margin` (even if set) does not count inside rendered box width, only content + padding + border."
              },
              "answer": 3,
              "why": "`200 + (20*2 padding) + (5*2 border) = 250px` under default `content-box`."
            },
            {
              "q": "How do you center a `600px`-wide `<div class=\"container\">` horizontally inside the page?",
              "difficulty": "Medium",
              "options": [
                "`margin: 0 auto;`",
                "`padding: 0 auto;`",
                "`border: auto;`",
                "`text-align: center-box;`"
              ],
              "hintByOption": {
                "1": "`padding` never accepts `auto` in CSS.",
                "2": "`border` sets line thickness/style/color, not alignment.",
                "3": "`text-align` centers inline text inside a block, not the block itself."
              },
              "answer": 0,
              "why": "`margin: 0 auto;` divides left and right outer space evenly when width is smaller than the container."
            }
          ]
        }
      ]
    },
    {
      "id": "u9l4",
      "lessonNumber": 4,
      "chapterNumber": 4,
      "title": "DevTools & CSS Layout Properties",
      "summary": "Classes vs IDs, CSS list styling, linear/radial gradients, display modes, float/clear, position & z-index.",
      "filmHref": "ch04/",
      "topics": [
        {
          "title": "1. Classes, IDs, CSS Lists & Gradients",
          "explanation": "HTML `class` and `id` attributes give CSS precision targets: Classes (`.name`) can style dozens of similar elements across a page, while IDs (`#name`) identify one unique landmark element. CSS also styles `<ul>`/`<ol>` markers and renders smooth `linear-gradient` or `radial-gradient` backgrounds.",
          "explanation_ar": "الـ `class` والـ `id` هما الطريقتين الأساسيتين لاختيار العناصر بدقة في الـ `CSS`: الـ `class` (نستخدم قبله نقطة `.`) ينفع يتكرر على عناصر كتير، إنما الـ `id` (نستخدم قبله شباك `#`) لازم يكون مميز لعنصر واحد فقط في الصفحة. كمان نقدر نغير شكل نقط القوائم ونعمل خلفيات متدرجة (`linear-gradient` و`radial-gradient`).",
          "analogy": "A `class` is like a school uniform shared by 30 students in one class (`.student`), while an `id` is your national ID number belonging uniquely to you alone (`#student-104`).",
          "analogy_ar": "الـ `class` زي اليونيفورم اللي بيلبسه كل طلبة الفصل، إنما الـ `id` زي رقم البطاقة الشخصي بتاعك لوحدك وميتكررش.",
          "commonMistake": "Forgetting the dot `.` before a class selector or the hash `#` before an ID selector, or giving five different cards the exact same `id=\"...\"`.",
          "details": [
            {
              "heading": "Lists & Two Gradient Types",
              "text": "`list-style-type` swaps unordered bullets (`disc`, `circle`, `square`, `none`) and ordered numbers (`decimal`, `lower-alpha`, `upper-alpha`, `lower-roman`, `upper-roman`). `list-style-image` uses a custom image marker, and `list-style-position` toggles `inside` vs `outside`. Meanwhile, `linear-gradient(...)` transitions colors along a straight line/angle, and `radial-gradient(...)` spreads outward from a center circle or ellipse."
            }
          ],
          "points": [
            "`.className` vs `#idName`: Reusable group classes vs. unique single-element IDs.",
            "`<ul>` / `<ol>` CSS markers: `list-style-type` (`square`, `upper-roman`, `none`), `list-style-image`, `list-style-position` (`inside`/`outside`).",
            "`linear-gradient(...)` & `radial-gradient(...)`: Smooth color stops along a line or from a center point."
          ],
          "points_ar": [
            "`.className` قصاد `#idName`: الـ `class` لإعادة الاستخدام على كذا عنصر، والـ `id` لعنصر واحد مميز فقط.",
            "تنسيق القوائم: `list-style-type` يغير النقط أو الأرقام (`square`, `upper-roman`, `none`)، و`list-style-position` يحط العلامة جوه أو بره.",
            "التدرجات اللونية: `linear-gradient` تدرج في خط مستقيم، و`radial-gradient` تدرج دائري من المنتصف للخارج."
          ],
          "syntax": "#banner { background: linear-gradient(90deg, #1d4ed8, #0f766e); }\nul.nav { list-style-type: none; }",
          "code": {
            "html": "<div id=\"banner\" class=\"box\">\n  <h2>Gradient Banner</h2>\n  <ul class=\"steps\"><li>Classes</li><li>IDs</li><li>Gradients</li></ul>\n</div>",
            "css": "#banner { background: #1d4ed8; color: white; padding: 20px; border-radius: 10px; /* TODO: Change background to linear-gradient(...) */ }\n.steps { /* TODO: Add list-style-type: square; */ }",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 1 Practical · Gradient & Custom List",
            "prompt": "Apply a `linear-gradient` to `#banner` and set `list-style-type: square` on `.steps`.",
            "tasks": [
              "`#banner` has gradient",
              "`.steps` uses `square`"
            ],
            "checks": [
              "#banner gradient",
              ".steps square"
            ],
            "hint": "Use background: linear-gradient(...); and list-style-type: square;.",
            "solution": {
              "css": "#banner { background: linear-gradient(135deg, #1d4ed8, #0f766e); color: white; padding: 20px; border-radius: 10px; }\n.steps { list-style-type: square; }"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which gradient transitions colors outward from a center point in a circle or ellipse?",
              "difficulty": "Easy",
              "options": [
                "`linear-gradient`",
                "`radial-gradient`",
                "`angle-gradient`",
                "`square-gradient`"
              ],
              "hintByOption": {
                "0": "`linear-gradient` moves colors along a straight line or angle.",
                "2": "`angle-gradient` is not a CSS function.",
                "3": "`square-gradient` does not exist in CSS."
              },
              "answer": 1,
              "why": "`radial-gradient` radiates from the center outward in a circle or ellipse."
            },
            {
              "q": "Why should an `id` value appear only once on an HTML page, whereas `class` can repeat everywhere?",
              "difficulty": "Easy",
              "options": [
                "`class` cannot set `background` colors (applies to a different web development task)",
                "`id` only accepts numeric digits",
                "`id` uniquely identifies a single element (for CSS, internal `#anchor` links, and `getElementById`), while `class` shares styles across groups",
                "`id` only works inside `<table>`"
              ],
              "hintByOption": {
                "0": "`.class` supports every CSS property.",
                "1": "ID names are text identifiers (typically starting with a letter).",
                "3": "Both `id` and `class` work on any HTML body element."
              },
              "answer": 2,
              "why": "IDs are unique document identifiers; classes are built for reusable styling."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which selector correctly targets `<button id=\"saveBtn\" class=\"btn\">` uniquely?",
              "difficulty": "Easy",
              "options": [
                "`.saveBtn`",
                "`*saveBtn`",
                "`saveBtn`",
                "`#saveBtn`"
              ],
              "hintByOption": {
                "0": "`.` targets `class=\"...\"` attributes, not `id=\"...\"`.",
                "1": "`*` is the universal wildcard selector.",
                "2": "Bare names without `.` or `#` look for an HTML `<saveBtn>` tag name."
              },
              "answer": 3,
              "why": "IDs are always selected with a hash (`#saveBtn`)."
            },
            {
              "q": "Which CSS property puts a custom image icon in front of each `<li>` bullet instead of a plain circle?",
              "difficulty": "Medium",
              "options": [
                "`list-style-image`",
                "`list-style-type`",
                "`list-style-position`",
                "`background-repeat`"
              ],
              "hintByOption": {
                "1": "`list-style-type` switches preset markers like `square`, `disc`, or `upper-roman`.",
                "2": "`list-style-position` toggles `inside` vs `outside` alignment.",
                "3": "`background-repeat` controls background image tiling."
              },
              "answer": 0,
              "why": "`list-style-image: url(...)` lets you replace bullets with a custom image."
            }
          ]
        },
        {
          "title": "2. CSS Display, Float & Clear",
          "explanation": "The `display` property controls what box type CSS generates for an element: `block` (`div`, `p`, `header`), `inline` (`span`, `a`, `img`), `inline-block`, or `none`. `float` (`left`, `right`, `none`) pushes elements sideways so text wraps around them, while `clear` prevents subsequent blocks like `<footer>` from sliding up beside a float.",
          "explanation_ar": "خاصية `display` بتحدد إزاي العنصر بيتعرض في الصفحة: `block` (بياخد السطر كله زي `div` و`p`)، أو `inline` (بيمشي جوه الكلام زي `span` و`a` بس مبياخدش `width`/`height`)، أو `inline-block` (بيجمع الاتنين)، أو `none` (يخفيه تمامًا). أما `float` فبتعوّم العنصر يمين أو شمال، ولازم بعدها نعمل `clear: both` عشان الفوتر ميتلخبطش ويطلع فوق.",
          "analogy": "`block` items are moving trucks that reserve the whole lane from curb to curb; `inline` items are pedestrians stepping alongside words; `inline-block` is a compact scooter sharing the line while keeping fixed height and width.",
          "analogy_ar": "عنصر الـ `block` زي عربية نقل واخدة الحارة كلها بالعرض، والـ `inline` زي شخص ماشي على الرصيف وسط الكلام، والـ `inline-block` زي موتوسيكل صغير بيمشي جنب غيره على نفس السطر بس ليه مقاس ثابت.",
          "commonMistake": "Trying to set `width` or `height` on an `inline` `<a>` or `<span>` tag—browsers ignore dimensions on `inline` until you set `display: inline-block;` (or switch to Flexbox/Grid!).",
          "details": [
            {
              "heading": "Float & Clear Best Practices",
              "text": "When placing a sidebar with `float: left;`, a following `<footer>` may climb beside the sidebar into remaining space. Setting `clear: both;` on `footer` drops it cleanly below all left and right floats. Note that modern layouts prefer Flexbox and CSS Grid over `float` for full-page structures."
            }
          ],
          "points": [
            "`block` (`div`, `p`, `header`, `footer`): Starts on a new line and fills available width.",
            "`inline` (`span`, `a`, `img`, `strong`): Stays inline with text; ignores custom `width`/`height`.",
            "`inline-block`: Sits side-by-side without a newline AND honors `width`/`height`/`vertical-align`.",
            "`none`: Completely removes the element from layout.",
            "`float: left | right | none` & `clear: both`: Wraps content and prevents footer collapse; modern pages prefer Flexbox/Grid."
          ],
          "points_ar": [
            "`block`: بيبدأ في سطر جديد ويملى العرض كله (`div`, `p`, `header`).",
            "`inline`: بيكمل في نفس السطر مع النص ومينفعش تديله `width` و`height` (`span`, `a`).",
            "`inline-block`: بيفضل في نفس السطر مع غيره وفي نفس الوقت يقبل `width` و`height`.",
            "`none`: بيخفي العنصر خالص كأنه مش موجود.",
            "`float` و`clear: both`: بتعوّم العنصر جنب النص، و`clear: both` بترجّع العناصر اللي بعدها تحت بشكل سليم (والأحدث حالياً نستخدم `Flexbox` و`Grid`)."
          ],
          "syntax": ".nav-btn { display: inline-block; padding: 8px 16px; }\nfooter { clear: both; }",
          "code": {
            "html": "<a class=\"nav-btn\" href=\"#\">Home</a>\n<a class=\"nav-btn\" href=\"#\">Labs</a>\n<div class=\"sidebar\">Floated Left</div>\n<footer class=\"foot\">Cleared Footer</footer>",
            "css": ".nav-btn { /* TODO: display: inline-block; */ padding: 8px 16px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; margin-bottom: 12px; }\n.sidebar { float: left; width: 140px; padding: 16px; background: #dbeafe; }\n.foot { /* TODO: clear: both; */ padding: 10px; background: #dcfce7; margin-top: 8px; }",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 2 Practical · inline-block & clear",
            "prompt": "Set `.nav-btn` to `display: inline-block` and set `.foot` to `clear: both`.",
            "tasks": [
              "`.nav-btn` is `inline-block`",
              "`.foot` uses `clear: both`"
            ],
            "checks": [
              "inline-block",
              "clear: both"
            ],
            "hint": "Set display: inline-block; on .nav-btn and clear: both; on .foot.",
            "solution": {
              "css": ".nav-btn { display: inline-block; padding: 8px 16px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; }\n.sidebar { float: left; width: 140px; padding: 16px; background: #dbeafe; }\n.foot { clear: both; padding: 10px; background: #dcfce7; }"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which `display` value hides an element completely without leaving empty space behind?",
              "difficulty": "Easy",
              "options": [
                "`display: hidden;`",
                "`display: none;`",
                "`display: inline;`",
                "`display: empty;`"
              ],
              "hintByOption": {
                "0": "`hidden` belongs to `visibility: hidden` (which still reserves empty space!), not `display`.",
                "2": "`inline` keeps elements visible inline.",
                "3": "`empty` is not a valid `display` value."
              },
              "answer": 1,
              "why": "`display: none` removes the element completely from visual layout."
            },
            {
              "q": "Why do developers convert `<a class=\"btn\">` buttons to `display: inline-block;`?",
              "difficulty": "Medium",
              "options": [
                "To float links automatically to the bottom footer (applies to a different web development task)",
                "Because `<a>` is a block element by default",
                "So multiple buttons can sit side by side AND still accept `width`, `height`, and vertical padding cleanly",
                "To turn links into bullet lists"
              ],
              "hintByOption": {
                "0": "Floating requires `float`, not `inline-block`.",
                "1": "`<a>` is `inline` by default, which is why top/bottom padding/height feel restricted.",
                "3": "Lists use `<ul>`/`<li>`."
              },
              "answer": 2,
              "why": "`inline-block` merges inline side-by-side flow with full box dimensions."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Why does a footer sometimes climb up beside a floated sidebar?",
              "difficulty": "Easy",
              "options": [
                "Setting a border color",
                "Too large a `font-size`",
                "Using `<!DOCTYPE html>` at line 1 (applies to a different web development task)",
                "Missing `clear: both;` on the footer"
              ],
              "hintByOption": {
                "0": "Borders do not clear floats.",
                "1": "Font size affects text scale, not float wrapping.",
                "2": "HTML5 DOCTYPE is always recommended."
              },
              "answer": 3,
              "why": "`clear: both` forces the footer below any preceding left/right floated elements."
            },
            {
              "q": "When creating modern multi-column navigation and cards today, what does the guide recommend instead of `float`?",
              "difficulty": "Easy",
              "options": [
                "CSS Flexbox and Grid layouts",
                "`<table border=\"1\">` everywhere",
                "`margin: 999px` hacks",
                "Self-closing `<hr>` tags"
              ],
              "hintByOption": {
                "1": "HTML tables are meant for tabular data, not overall page layouts.",
                "2": "Giant margins break across screen sizes.",
                "3": "`<hr>` only draws horizontal lines."
              },
              "answer": 0,
              "why": "Flexbox and CSS Grid avoid float collapsing and adapt cleanly across viewports."
            }
          ]
        },
        {
          "title": "3. CSS Positioning & z-index",
          "explanation": "CSS `position` controls how an element sits on screen via five modes: `static` (normal flow), `relative`, `absolute`, `fixed`, and `sticky`. Whenever boxes overlap, `z-index` adds 3D depth like layers in Photoshop so higher stack numbers paint on top of lower ones.",
          "explanation_ar": "خاصية `position` بتتحكم في مكان العنصر بـ 5 أوضاع: `static` (الوضع العادي)، و`relative`، و`absolute`، و`fixed`، و`sticky`. ولما عناصر تتراكب فوق بعض، خاصية `z-index` بتضيف بُعد تالت (زي طبقات الفوتوشوب `Layers`)—الرقم الأكبر هو اللي بيظهر فوق قدام.",
          "analogy": "Imagine sticky notes on a desk: `static` sits neatly in line; `relative` slides a card 5cm while keeping its reserved spot; `absolute` pins a badge right to the corner of its `relative` folder; `fixed` glues a button to your monitor glass even as the page scrolls.",
          "analogy_ar": "تخيل أوراق على مكتبك: `static` محطوط في دوره الطبيعي، و`relative` بتزحزحه سنة ومكانه الأصلي لسه محجوز، و`absolute` بتثبته في زاوية الكارت الأب بتاعه، و`fixed` كأنك لزقت ورقة على إزاز الشاشة نفسه فهيفضل ثابت حتى وإنت بتعمل سكرول.",
          "commonMistake": "Putting `position: absolute;` on a badge WITHOUT putting `position: relative;` on its parent card—then the badge flies all the way up to the top-right corner of the whole browser viewport! Also trying to use `z-index` on a `position: static` element (static ignores `z-index`).",
          "details": [
            {
              "heading": "All 5 Position Values & z-index Rules",
              "text": "`static` (default) ignores `top`/`right`/`bottom`/`left`/`z-index`. `relative` shifts from its normal spot while preserving its original empty space. `absolute` detaches from flow and aligns to its nearest non-static ancestor (or the viewport if none exists). `fixed` locks relative to the browser window regardless of scrolling. `sticky` acts relative until scrolled past an offset (must specify e.g. `top: 0;`), then stays fixed. Unspecified `z-index` defaults to `0`, and `z-index` only applies on positioned (non-static) elements."
            }
          ],
          "points": [
            "`static` (default): Normal flow; ignores `top`/`left`/`z-index`.",
            "`relative`: Offsets from original spot while maintaining its reserved flow space.",
            "`absolute`: Anchors to nearest non-static positioned ancestor (removed from normal flow).",
            "`fixed`: Locked relative to the browser viewport even while scrolling.",
            "`sticky`: Acts relative until crossing e.g. `top: 0;`, then sticks like fixed.",
            "`z-index`: Controls Photoshop-style stack depth on positioned elements (higher wins; defaults to `0`)."
          ],
          "points_ar": [
            "`static` (الافتراضي): ماشي في التدفق العادي ومش بيستجيب لـ `top`/`left`/`z-index`.",
            "`relative`: بيتحرك نسبةً لمكانه الأصلي مع الاحتفاظ بمكانه القديم محجوز.",
            "`absolute`: بيتشال من التدفق العادي ويتثبت جوه أقرب أب واخد `position` غير `static` (زي `relative`).",
            "`fixed`: ثابت على شاشة المتصفح حتى لما المستخدم يعمل `Scroll`.",
            "`sticky`: بيتحرك عادي لحد ما يوصل لقيمة زي `top: 0` وبعدها يلزق.",
            "`z-index`: بيحدد مين فوق التاني لما يتراكبوا (القيمة الأعلى بتطلع قدّام، ولازم يكون العنصر واخد `position` غير `static`)."
          ],
          "syntax": ".card { position: relative; }\n.badge { position: absolute; top: 10px; right: 10px; z-index: 10; }",
          "code": {
            "html": "<div class=\"card\">\n  <span class=\"badge\">NEW</span>\n  <h3>Course Card</h3>\n  <p>The badge sits in the top-right corner.</p>\n</div>",
            "css": ".card { /* TODO: position: relative; */ padding: 20px; border: 2px solid #94a3b8; border-radius: 10px; width: 280px; }\n.badge { /* TODO: position: absolute; top: 10px; right: 10px; z-index: 5; */ background: #f59e0b; padding: 3px 10px; border-radius: 999px; font-weight: 700; }",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 3 Practical · Relative Parent + Absolute Badge",
            "prompt": "Make `.card` `position: relative` and `.badge` `position: absolute` with `z-index` >= 5.",
            "tasks": [
              "`.card` is `relative`",
              "`.badge` is `absolute`",
              "`.badge` `z-index >= 5`"
            ],
            "checks": [
              ".card relative",
              ".badge absolute",
              "z-index >= 5"
            ],
            "hint": "Set position: relative; on .card and position: absolute; z-index: 5; on .badge.",
            "solution": {
              "css": ".card { position: relative; padding: 20px; border: 2px solid #94a3b8; border-radius: 10px; width: 280px; }\n.badge { position: absolute; top: 10px; right: 10px; background: #f59e0b; padding: 3px 10px; border-radius: 999px; font-weight: 700; z-index: 5; }"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which `position` value acts normally until the user scrolls past a `top` offset, then sticks in place?",
              "difficulty": "Easy",
              "options": [
                "`static`",
                "`sticky`",
                "`absolute`",
                "`inline`"
              ],
              "hintByOption": {
                "0": "`static` ignores scroll offsets completely.",
                "2": "`absolute` scrolls away with the document unless inside a fixed parent.",
                "3": "`inline` is a `display` value, not `position`."
              },
              "answer": 1,
              "why": "`sticky` combines relative and fixed behavior based on scroll position (requires e.g. `top: 0`)."
            },
            {
              "q": "If you give an element `position: static; z-index: 999;`, what happens?",
              "difficulty": "Medium",
              "options": [
                "It jumps in front of every element on screen (applies to a different web development task)",
                "It turns invisible",
                "Nothing changes—`z-index` only works on positioned elements (`relative`, `absolute`, `fixed`, `sticky`)",
                "It converts the box into Flexbox"
              ],
              "hintByOption": {
                "0": "`static` elements ignore `z-index` (except Grid/Flex items).",
                "1": "`z-index` does not hide elements.",
                "3": "Flexbox uses `display: flex;`."
              },
              "answer": 2,
              "why": "To stack elements cleanly with `z-index` in normal document positioning, set `position` to `relative`, `absolute`, `fixed`, or `sticky`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Box A has `position: absolute; z-index: 2;` and Box B has `position: absolute; z-index: 10;`. Which box appears on top?",
              "difficulty": "Easy",
              "options": [
                "Box A",
                "Both become hidden",
                "Neither — `z-index` requires negative values",
                "Box B"
              ],
              "hintByOption": {
                "0": "Higher `z-index` (`10`) beats lower (`2`).",
                "1": "Both stay rendered; Box B sits in front.",
                "2": "`z-index` works with positive integers too (default is `0`)."
              },
              "answer": 3,
              "why": "Higher `z-index` values sit in front of lower values."
            },
            {
              "q": "Spot the bug: `.badge { position: absolute; top: 8px; right: 8px; }` appears at the top-right of the entire browser window instead of its `.card` parent. Why?",
              "difficulty": "Challenge",
              "options": [
                "`.card` is missing `position: relative;` (so `.badge` anchored to the viewport instead)",
                "`.badge` needs `clear: both;`",
                "`top` must be a negative percentage",
                "`.card` needs `display: inline;`"
              ],
              "hintByOption": {
                "1": "`clear` only affects `float`, not `position: absolute`.",
                "2": "`top: 8px` offsets `8px` cleanly inside a positioned parent.",
                "3": "Changing display to `inline` does not create a positioning context."
              },
              "answer": 0,
              "why": "An `absolute` child anchors to its nearest non-static ancestor—always put `position: relative;` on the parent container!"
            }
          ]
        }
      ]
    },
    {
      "id": "u9l5",
      "lessonNumber": 5,
      "chapterNumber": 5,
      "title": "Debugging CSS, Semantic HTML5 & Media Queries",
      "summary": "Systematic CSS debugging, Chrome/Edge DevTools (F12), HTML5 semantic tags, and responsive @media queries.",
      "filmHref": "ch05/",
      "topics": [
        {
          "title": "1. Troubleshooting CSS & Browser DevTools (F12)",
          "extra": true,
          "explanation": "Debugging CSS starts systematically: define what SHOULD happen versus what is ACTUALLY happening, and isolate whether the bug is specific to one element, browser, or viewport size. Browser Developer Tools (`F12` or Right-Click -> `Inspect`) let you examine `Computed Styles`, toggle rules off/on, edit CSS live, and inspect the interactive Box Model diagram. (Specificity override practice below is an extra developer skill beyond the printed book.)",
          "explanation_ar": "حل مشاكل الـ `CSS` (`Debugging`) بيبدأ بخطوتين: الأول تحدد إيه المفروض يحصل وإيه اللي بيحصل فعلاً، وبعدين تعزل المشكلة هل هي في عنصر معين ولا مقاس شاشة معين. أدوات المطور (`DevTools` — زرار `F12` أو كليك يمين -> `Inspect`) بتخليك تشوف الـ `Computed Styles` النهائية، وتجرب تقفل وتفتح كل قاعدة وتعدل القيم لايف وتشوف الـ `Box Model`. (جزء الـ `Specificity` في التمرين إضافة عملية خارج الكتاب عشان تفهم ليه قاعدة بتغلب التانية).",
          "analogy": "Browser DevTools (`F12`) work like a mechanic opening the hood of a car while the engine runs—you can temporarily unplug wires (checkbox CSS rules) or tweak settings live without saving until you find the exact cause.",
          "analogy_ar": "أدوات المطور (`F12`) زي الميكانيكي اللي بيفتح كبوت العربية وهي دايرة: بتختبر كل قاعدة (`Check/Uncheck`) وتعدل القيم قدامك مباشرة لحد ما تمسك السبب الحقيقي وتروح تصلحه في الكود.",
          "commonMistake": "Editing styles for 10 minutes inside Chrome DevTools and refreshing the page before copying those winning edits back into your `.css` file—DevTools live tweaks reset on reload!",
          "details": [
            {
              "heading": "DevTools Workflow Checklist",
              "text": "1) Right-click element -> `Inspect` (or press `F12`). 2) Check `Styles` for crossed-out (overridden) declarations and check `Computed` for final rendered pixel values. 3) Toggle checkboxes to isolate conflicts. 4) Inspect the colored Box Model diagram to verify margin, border, and padding. (Extra beyond book: `.parent .child` beats `.child` because higher selector specificity wins in the CSS cascade.)"
            }
          ],
          "points": [
            "Step 1: Define expected vs. actual output clearly, then isolate element/browser/viewport.",
            "Step 2: Open DevTools (`F12` or `Inspect`) to examine DOM elements and rules.",
            "Inspect `Computed Styles`, toggle rule checkboxes live, tweak values, and read the Box Model.",
            "Extra: Crossed-out rules in DevTools mean another rule matched with higher `specificity` or `!important`."
          ],
          "points_ar": [
            "الخطوة 1: حدد المتوقع قصاد اللي ظاهر فعلاً، واعزل العنصر أو مقاس الشاشة اللي فيه العطل.",
            "الخطوة 2: افتح `DevTools` بالزرار `F12` أو كليك يمين -> `Inspect`.",
            "بص على `Computed Styles` عشان تعرف القيمة النهائية، وجرب توقف وتشغل القواعد لايف وتشوف أبعاد الـ `Box Model`.",
            "إضافة عملية: أي سطر عليه خط مشطوب في `DevTools` معناه إنه اتغلب بقاعدة أقوى منه في الـ `Specificity` أو `Important`."
          ],
          "syntax": "/* Debug tip: add a temporary outline to see element boxes */\n* { outline: 1px solid rgba(255, 0, 0, 0.25); }",
          "code": {
            "html": "<div class=\"debug-card\">\n  <h3>Broken Color Bug</h3>\n  <p class=\"note\">Why is this text gray instead of blue?</p>\n</div>",
            "css": ".debug-card p { color: #64748b; }\n/* Fix specificity or override color below */\n.note { color: #64748b; }",
            "js": "console.log(\"Inspecting .note color:\", getComputedStyle(document.querySelector(\".note\")).color);",
            "tabs": [
              "css",
              "html",
              "js"
            ],
            "defaultTab": "css",
            "showConsole": true
          },
          "lab": {
            "kicker": "Topic 1 Practical · Fix CSS Specificity Bug",
            "prompt": "Fix `.debug-card .note` so the paragraph actually turns blue (`#1f6fc5` or `blue`).",
            "tasks": [
              "Override `.debug-card p` specificity",
              "Make `.note` blue"
            ],
            "checks": [
              ".note color is blue"
            ],
            "hint": "Use selector .debug-card .note { color: #1f6fc5; } to beat .debug-card p.",
            "solution": {
              "css": ".debug-card p { color: #64748b; }\n.debug-card .note { color: #1f6fc5; font-weight: 700; }",
              "js": "console.log(\"Resolved .note color:\", getComputedStyle(document.querySelector(\".note\")).color);"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which DevTools panel shows the final CSS values applied after all rules and inheritance calculate?",
              "difficulty": "Easy",
              "options": [
                "Network Speed",
                "Computed Styles",
                "Local Storage",
                "Application Cache"
              ],
              "hintByOption": {
                "0": "Network tab traces asset downloads and HTTP timing.",
                "2": "Local Storage inside Application tab stores key/value data.",
                "3": "Cache manages saved files, not resolved CSS styling."
              },
              "answer": 1,
              "why": "`Computed Styles` displays the final resolved property values for the selected element."
            },
            {
              "q": "What does a horizontal strikethrough line on a CSS property inside DevTools `Styles` panel tell you?",
              "difficulty": "Medium",
              "options": [
                "HTML `<del>` tag wrapped the stylesheet",
                "The browser deleted the `.css` file from disk (applies to a different web development task)",
                "That property was overridden by another rule with higher specificity or `!important`",
                "Only JavaScript can use that rule"
              ],
              "hintByOption": {
                "0": "`<del>` is an HTML body tag, unrelated to CSS DevTools inspection.",
                "1": "DevTools never deletes files on disk.",
                "3": "It is a CSS rule priority conflict, not JS restriction."
              },
              "answer": 2,
              "why": "Strikethrough marks overridden CSS rules so you can quickly trace which stronger selector won."
            }
          ],
          "practicalQuestions": [
            {
              "q": "What is the very first step when troubleshooting a CSS layout bug?",
              "difficulty": "Easy",
              "options": [
                "Delete the entire stylesheet and rewrite from scratch (applies to a different web development task)",
                "Wrap everything in `<marquee>`",
                "Rename `index.html` to `page2.html`",
                "Clearly define expected vs. actual behavior and isolate which element or viewport breaks"
              ],
              "hintByOption": {
                "0": "Deleting everything wastes working code without finding the root cause.",
                "1": "`<marquee>` is deprecated and unrelated to debugging.",
                "2": "Renaming HTML does not inspect styling logic."
              },
              "answer": 3,
              "why": "Defining and isolating the issue prevents random trial-and-error edits."
            },
            {
              "q": "Why does `.note { color: blue; }` lose against `.card p { color: gray; }` on `<div class=\"card\"><p class=\"note\">`?",
              "difficulty": "Challenge",
              "options": [
                "`.card p` combines a class + tag, giving higher CSS specificity than `.note` alone",
                "Blue is forbidden inside `.card`",
                "Paragraph tags ignore class attributes",
                "Gray always overrides blue alphabetically"
              ],
              "hintByOption": {
                "1": "Any valid CSS color works inside `.card`.",
                "2": "`<p>` supports classes just like every HTML element.",
                "3": "CSS never resolves conflicts alphabetically."
              },
              "answer": 0,
              "why": "`.card p` (1 class + 1 tag) beats `.note` (1 class); use `.card .note` (2 classes) to override cleanly."
            }
          ]
        },
        {
          "title": "2. Semantic HTML5 Elements",
          "explanation": "Semantic HTML5 elements describe the meaning and role of each section clearly to humans AND machines instead of wrapping everything in meaningless `<div>` tags. Core semantic landmarks include `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`, directly improving SEO, screen-reader Accessibility, code readability, and User Experience.",
          "explanation_ar": "وسوم الـ `HTML5` الدلالية (`Semantic Tags`) بتوصف وظيفة كل حتة في الصفحة بالاسم الصحيح بدل ما نحط كل حاجة في `<div>`. زي `<header>` للرأس، و`<nav>` لقائمة التنقل، و`<main>` للمحتوى الأساسي، و`<article>` و`<section>` للمقالات والأقسام، و`<aside>` للشريط الجانبي، و`<footer>` للتذييل. ده بيحسّن ترتيبك في جوجل (`SEO`) ويساعد قارئات الشاشة (`Accessibility`).",
          "analogy": "Imagine moving apartments where every box simply says \"STUFF\" (`<div>`) versus clear labels reading \"KITCHEN DISHES\", \"BOOKS\", and \"WINTER COATS\" (`<nav>`, `<article>`, `<footer>`)—both movers (search engines) and readers immediately know what belongs where.",
          "analogy_ar": "لو بتنقل شقتك وحطيت كل الكراتين مكتوب عليها \"أغراض\" (`<div>`)، غير لما تكتب على كل كرتونة اسمها الحقيقي \"المطبخ\"، \"الكتب\"، \"الهدوم\" (`<nav>`, `<article>`, `<footer>`). محركات البحث وقارئ الشاشة بيفهموا صفحتك أسرع بكتير.",
          "commonMistake": "Nesting `<nav>`, `<main>`, or `<footer>` lazily inside `<div>` soup instead of using genuine landmarks—remember `<main>` should wrap primary unique page content once per page.",
          "watchOut": "Screen readers expose a \"Landmarks Menu\" letting keyboard users jump straight to `<nav>` or `<main>`—if everything is `<div class=\"nav\">`, assistive users have to tab through every element sequentially.",
          "quickRef": [
            [
              "`<header>` / `<nav>`",
              "Intro banner & main site navigation",
              "`<nav><a href=\"#\">Home</a></nav>`"
            ],
            [
              "`<main>`",
              "Unique central document content (once)",
              "`<main><article>...</article></main>`"
            ],
            [
              "`<article>` / `<aside>`",
              "Standalone post & complementary sidebar",
              "`<aside>Related Links</aside>`"
            ]
          ],
          "details": [
            {
              "heading": "7 Key Landmarks & Four Benefits",
              "text": "`<header>` introduces a page/section, `<nav>` holds main navigation links, `<main>` frames unique primary content containing thematic `<section>` blocks and self-contained `<article>` posts, `<aside>` holds sidebars/related boxes, and `<footer>` closes with copyright/links. Together they deliver: 1) Better SEO rankings, 2) Enhanced Accessibility for assistive tech, 3) Self-explanatory readable code, 4) Clearer visual UX."
            }
          ],
          "points": [
            "`<header>` & `<nav>`: Introductory banner and site navigation links.",
            "`<main>`, `<section>`, `<article>`: Primary content container, thematic groups, and standalone posts.",
            "`<aside>` & `<footer>`: Complementary sidebars/widgets and bottom copyright/links.",
            "Four key benefits: Improved `SEO`, Enhanced `Accessibility`, Readable Code, and Clear UX."
          ],
          "points_ar": [
            "`<header>` و`<nav>`: الجزء العلوي الترحيبي وقائمة روابط التنقل.",
            "`<main>` و`<section>` و`<article>`: المحتوى الرئيسي، وتقسيماته الموضوعية، والمقالات المستقلة.",
            "`<aside>` و`<footer>`: الشريط الجانبي والجزء السفلي من الصفحة.",
            "4 فوائد أساسية: تحسين نتائج البحث (`SEO`)، وسهولة الوصول لذوي الهمم (`Accessibility`)، وكود منظم سهل القراية، وتجربة مستخدم أوضح."
          ],
          "syntax": "<header>...</header>\n<nav>...</nav>\n<main>\n  <article>...</article>\n  <aside>...</aside>\n</main>\n<footer>...</footer>",
          "code": {
            "html": "<div class=\"hdr\"><h1>Tech Portal</h1></div>\n<main>\n  <article><h2>Semantic HTML5</h2><p>Replace generic divs with real HTML5 landmarks!</p></article>\n</main>\n<!-- TODO: Add <header>, <nav>, <aside> inside <main>, and <footer> -->",
            "css": "header, nav, article, aside, footer { padding: 10px 14px; margin-bottom: 8px; border-radius: 8px; border: 1px solid #cbd5e1; }\nheader, footer { background: #1e293b; color: white; }",
            "js": "",
            "tabs": [
              "html",
              "css"
            ],
            "defaultTab": "html"
          },
          "lab": {
            "kicker": "Topic 2 Practical · Semantic Page Structure",
            "prompt": "Ensure your page uses `<header>`, `<nav>`, `<main>` with `<article>` and `<aside>`, plus `<footer>`.",
            "tasks": [
              "`<header>` and `<nav>`",
              "`<main>` with `<article>` + `<aside>`",
              "`<footer>`"
            ],
            "checks": [
              "header + nav",
              "main > article + aside",
              "footer"
            ],
            "hint": "Wrap <article> and <aside> inside <main>, and include <header>, <nav>, and <footer>.",
            "solution": {
              "html": "<header><h1>Tech Portal</h1></header>\n<nav><a href=\"#\">Home</a></nav>\n<main>\n  <article><h2>Main Article</h2></article>\n  <aside>Sidebar</aside>\n</main>\n<footer>2026 WE ATS</footer>"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which of these is NOT a semantic HTML5 tag?",
              "difficulty": "Easy",
              "options": [
                "`<article>`",
                "`<div>`",
                "`<aside>`",
                "`<main>`"
              ],
              "hintByOption": {
                "0": "`<article>` semantically marks standalone posts or cards.",
                "2": "`<aside>` semantically marks complementary sidebar content.",
                "3": "`<main>` semantically identifies primary document content."
              },
              "answer": 1,
              "why": "`<div>` is a generic non-semantic container with zero meaning by itself."
            },
            {
              "q": "How does replacing `<div>` tags with semantic `<nav>`, `<main>`, and `<article>` tags help search engines and screen readers?",
              "difficulty": "Medium",
              "options": [
                "It automatically generates CSS gradients (applies to a different web development task)",
                "It increases file compression by 90%",
                "It clearly communicates page structure and meaning, boosting SEO and assistive navigation",
                "It encrypts HTTP traffic into HTTPS"
              ],
              "hintByOption": {
                "0": "Gradients still require explicit CSS rules.",
                "1": "Semantic tags describe structure, not binary file compression.",
                "3": "HTTPS requires server TLS certificates, not HTML tags."
              },
              "answer": 2,
              "why": "Semantic landmarks improve both SEO indexing and screen-reader landmark jumping."
            }
          ],
          "practicalQuestions": [
            {
              "q": "Which semantic tag best wraps a site’s primary navigation menu?",
              "difficulty": "Easy",
              "options": [
                "`<footer>`",
                "`<aside>`",
                "`<section>`",
                "`<nav>`"
              ],
              "hintByOption": {
                "0": "`<footer>` marks bottom closing metadata.",
                "1": "`<aside>` is meant for supplementary sidebar boxes, not primary site navigation.",
                "2": "`<section>` groups thematic content chapters."
              },
              "answer": 3,
              "why": "`<nav>` explicitly identifies main navigation blocks."
            },
            {
              "q": "Which semantic element is ideal for an independent blog post or news story card that makes sense on its own?",
              "difficulty": "Medium",
              "options": [
                "`<article>`",
                "`<footer>`",
                "`<hr>`",
                "`<nav>`"
              ],
              "hintByOption": {
                "1": "`<footer>` closes a page or section.",
                "2": "`<hr>` renders only a visual horizontal rule.",
                "3": "`<nav>` holds menus of links."
              },
              "answer": 0,
              "why": "`<article>` represents self-contained, distributable content units."
            }
          ]
        },
        {
          "title": "3. CSS3 Media Queries (Responsive Design)",
          "explanation": "CSS3 Media Queries power Responsive Web Design by letting your stylesheet adapt layout rules conditionally based on device viewport width, height, or screen orientation (`portrait` vs `landscape`). Inside `@media (...) { ... }`, rules activate ONLY when the media condition matches, turning desktop multi-column rows cleanly into mobile stacks.",
          "explanation_ar": "الـ `Media Queries` في `CSS3` هي أساس التصميم المتجاوب (`Responsive Design`) عشان نفس الموقع يفتح مظبوط على الكمبيوتر والتابلت والموبايل. بتكتب شرط جوه `@media (...)` زي عرض الشاشة (`max-width`) أو اتجاه الموبايل (`orientation`)، والتنسيقات اللي جواها بتشتغل فقط لما الشرط يتحقق.",
          "analogy": "Think of adjustable water-saving car mirrors or smart eyeglasses—as you move from bright sunlight (desktop monitor) into a narrow hallway (smartphone viewport), `@media` switches settings automatically to fit the space.",
          "analogy_ar": "الـ `@media` زي تكييف أوتوماتيك بيظبط برودته لوحده حسب مساحة الأوضة: على شاشة الكمبيوتر الكبيرة يعرض الأعمدة جنب بعض، وأول ما يلاقي شاشة الموبايل ضاقت يرصهم تحت بعض أوتوماتيك.",
          "commonMistake": "Confusing `max-width` (\"at or below this width\") with `min-width` (\"at or above this width\"), or testing responsive queries inside HTML without `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`.",
          "details": [
            {
              "heading": "Common Breakpoints & Viewport Meta",
              "text": "Mobile-first CSS starts with stacked 1-column mobile layout rules and adds `@media (min-width: 768px)` for tablets or `992px` for laptops. Desktop-first CSS adds `@media (max-width: 550px)` to stack columns down on narrow screens. Always pair media queries with `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` in `<head>`."
            }
          ],
          "points": [
            "`@media (max-width: 600px) { ... }`: Matches viewports `600px` wide or narrower (great for phones).",
            "`@media (min-width: 768px) { ... }`: Matches tablets/desktops `768px` and wider.",
            "Conditions tested: `width`, `height`, `orientation: portrait | landscape`, and `prefers-reduced-motion`.",
            "Interactive check: Click **Desktop / Tablet / Mobile** in the compiler bar below to watch `@media` trigger live!"
          ],
          "points_ar": [
            "`@media (max-width: 600px)`: بتشتغل لما عرض الشاشة يكون `600px` أو أقل (ممتاز للموبايل).",
            "`@media (min-width: 768px)`: بتشتغل لما العرض يكون `768px` أو أكبر (للتابلت والكمبيوتر).",
            "الشروط المتاحة: العرض والارتفاع، واتجاه الشاشة `orientation` (`portrait` بالطول أو `landscape` بالعرض).",
            "جرب بنفسك: اضغط على زرار **Desktop / Tablet / Mobile** فوق المعاينة عشان تشوف الـ `@media` شغال لايف!"
          ],
          "syntax": ".cols { display: flex; gap: 12px; }\n@media (max-width: 550px) {\n  .cols { flex-direction: column; }\n}",
          "code": {
            "html": "<div class=\"cols\">\n  <div class=\"col\">Column A</div>\n  <div class=\"col\">Column B</div>\n</div>",
            "css": ".cols { display: flex; gap: 12px; }\n.col { flex: 1; padding: 20px; background: #dbeafe; border: 2px solid #3b82f6; border-radius: 8px; text-align: center; font-weight: 700; }\n/* TODO: Add @media (max-width: 550px) { .cols { flex-direction: column; } } */",
            "js": "",
            "tabs": [
              "css",
              "html"
            ],
            "defaultTab": "css"
          },
          "lab": {
            "kicker": "Topic 3 Practical · Responsive @media Query",
            "prompt": "Write an `@media (max-width: 550px)` block that changes `.cols` to `flex-direction: column;` and test it with the Mobile toggle!",
            "tasks": [
              "CSS includes `@media` width condition",
              "Sets `flex-direction: column` inside `@media`"
            ],
            "checks": [
              "Has @media width rule",
              "Stacks flex-direction: column"
            ],
            "hint": "Add @media (max-width: 550px) { .cols { flex-direction: column; } }.",
            "solution": {
              "css": ".cols { display: flex; gap: 12px; }\n.col { flex: 1; padding: 20px; background: #dbeafe; border-radius: 8px; }\n@media (max-width: 550px) {\n  .cols { flex-direction: column; }\n}"
            }
          },
          "theoryQuestions": [
            {
              "q": "Which statement about CSS `@media` queries is accurate?",
              "difficulty": "Easy",
              "options": [
                "They can only check screen width in pixels and nothing else",
                "They can inspect viewport width, height, and device orientation (`portrait`/`landscape`)",
                "They require JavaScript plugins before running in the browser (applies to a different web development task)",
                "They only work on printed pages, never screens"
              ],
              "hintByOption": {
                "0": "Media queries support `min-width`, `max-width`, `height`, `orientation`, and `prefers-reduced-motion`.",
                "2": "`@media` is native CSS built into every modern browser with zero JS.",
                "3": "`@media screen` and default `@media (...)` target screen viewports too."
              },
              "answer": 1,
              "why": "Media queries support `orientation: portrait/landscape`, height, width, and more."
            },
            {
              "q": "Why must an HTML page include `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` for mobile `@media` queries?",
              "difficulty": "Medium",
              "options": [
                "It installs Chrome on Android devices",
                "Because without it, CSS `color` stops working (applies to a different web development task)",
                "So phones report their true physical CSS pixel width instead of zooming out a fake 980px desktop width",
                "It deletes all desktop rules"
              ],
              "hintByOption": {
                "0": "Meta tags configure browser rendering, never installing apps.",
                "1": "CSS colors always work with or without viewport meta.",
                "3": "Desktop rules continue working normally on wide screens."
              },
              "answer": 2,
              "why": "Without `width=device-width`, mobile browsers simulate ~980px desktop viewports and fail `@media (max-width: 600px)`."
            }
          ],
          "practicalQuestions": [
            {
              "q": "When viewing a page on a `375px`-wide phone, how does `@media (max-width: 600px)` behave?",
              "difficulty": "Easy",
              "options": [
                "It forces the phone screen to zoom out to `600px` wide",
                "It is ignored because `max-width` only matches screens wider than `600px` (applies to a different web development task)",
                "It only triggers at the exact width of `600px`",
                "It matches and applies its CSS rules because `375px` is less than or equal to `600px`"
              ],
              "hintByOption": {
                "0": "Media queries apply CSS rules conditionally; `<meta name=\"viewport\">` handles zoom/width.",
                "1": "`max-width: 600px` means \"up to 600px wide\" (anything <= 600px matches).",
                "2": "`max-width` specifies a range (`0` to `600px`), not a single exact pixel."
              },
              "answer": 3,
              "why": "`max-width: 600px` means \"up to 600px wide\", so `375px` matches."
            },
            {
              "q": "Spot the reversed query bug: A mobile navigation stays stacked side-by-side awkwardly at `420px` because the author wrote `@media (min-width: 600px) { .cols { flex-direction: column; } }`. How do you fix it?",
              "difficulty": "Challenge",
              "options": [
                "Change `min-width: 600px` to `max-width: 600px` so column stacking happens at `<= 600px`",
                "Change `column` to `row` on phones",
                "Delete `@media` completely",
                "Use `position: static` inside `.cols`"
              ],
              "hintByOption": {
                "1": "`row` stays horizontal side-by-side rather than stacking vertically.",
                "2": "Removing `@media` keeps desktop and mobile locked into the same direction.",
                "3": "`position` does not control flex direction."
              },
              "answer": 0,
              "why": "`min-width: 600px` applies on screens 600px AND WIDER—use `max-width: 600px` to target narrow phone screens!"
            }
          ]
        }
      ]
    }
  ]
};
