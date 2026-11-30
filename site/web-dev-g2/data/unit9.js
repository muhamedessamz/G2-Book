window.UNIT_9 = {
  id: 'unit9',
  number: 9,
  title: 'Introduction to Web Development',
  color: '#f0b45a',
  description: 'How websites work, website planning stages, HTML5 structure, forms, tables, media, CSS3 styling, Box Model, DevTools debugging, semantic HTML5, and media queries.',
  lessons: [
    {
      id: 'u9l1',
      lessonNumber: 1,
      chapterNumber: 1,
      title: 'The Web and HTML',
      summary: 'Web architecture, 7 planning stages, HTML5 document skeleton, headings, lists, anchor links & formatting.',
      filmHref: 'ch01/',
      topics: [
        {
          title: '1. How Websites Work & Web Components',
          explanation: 'The World Wide Web is a connected library of pages accessed over the internet. Three core pieces make it work together: the Browser, the Web Server, and HTML, written using Code Editors like VS Code, Sublime Text, or Atom.',
          analogy: 'Think of a restaurant: You are the customer placing an order. The Web Browser (Chrome, Edge, Firefox) is the waiter carrying your request to the kitchen (the Web Server), which stores website files and sends back the plated meal (HTML page).',
          points: [
            '`Browser`: Software used to request and render websites (Chrome, Edge, Firefox, Safari).',
            '`Server`: A computer that stores website files and delivers them when requested.',
            '`HTML` (Hypertext Markup Language): The markup language that defines page structure.',
            '`Code Editors`: Tools like `VS Code`, `Sublime Text`, and `Atom` help you write clean code.',
          ],
          syntax: 'User -> Browser (Request) -> Web Server (Files) -> Browser Renders HTML',
          code: {
            html: '<h1>Hello from the Web Server!</h1>\n<p>Your browser read this HTML and rendered it on screen.</p>',
            css: 'h1 { color: #1f6fc5; }\np { font-size: 17px; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 1 Practical · First Webpage',
            prompt: 'Edit the heading and paragraph so the browser renders a welcome message for your school.',
            tasks: ['Include an `<h1>` heading', 'Include a `<p>` paragraph explaining what a browser does'],
            checks: ['Has <h1>', 'Has <p>'],
            verify: ({ doc }) => {
              const h1 = doc && doc.querySelector('h1');
              const p = doc && doc.querySelector('p');
              const c1 = !!h1 && h1.textContent.trim().length > 0;
              const c2 = !!p && p.textContent.trim().length > 0;
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Nice! Your browser rendered both elements.' : 'Add non-empty <h1> and <p> tags.' };
            },
            hint: 'Keep both <h1>...</h1> and <p>...</p> with text inside.',
            solution: { html: '<h1>WE Applied Technology School</h1>\n<p>The browser requests HTML files from the server and displays them.</p>' },
          },
          theoryQuestions: [
            {
              q: 'In the restaurant analogy, which component acts as the "kitchen" storing website files?',
              options: ['The Web Server', 'The Web Browser', 'The Code Editor'],
              answer: 0,
              why: 'The web server stores website files and sends them back when a browser requests them.',
              hint: 'The browser is the waiter; the server is the kitchen.',
            },
            {
              q: 'Which tool is a popular modern code editor used by web developers?',
              options: ['Microsoft Paint', 'Visual Studio Code (VS Code)', 'Windows Calculator'],
              answer: 1,
              why: 'VS Code, Sublime Text, and Atom are dedicated code editors for writing HTML, CSS, and JS.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If you open an `.html` file in Google Chrome, what does Chrome do?',
              options: ['Compiles C++ binaries', 'Parses the HTML tags and renders the visual webpage', 'Uploads it to a database automatically'],
              answer: 1,
              why: 'Browsers interpret HTML markup and render headings, paragraphs, images, and links visually.',
            },
          ],
        },
        {
          title: '2. Seven Website Planning Stages',
          explanation: 'Professional websites are planned before a single line of HTML is written. Following seven structured stages prevents messy layouts and unclear navigation.',
          points: [
            'Stage 1 `Define Goals & Audience`: Decide your site purpose (sell, inform, portfolio) and who visits it.',
            'Stage 2 `Research & Competitive Analysis`: Study similar sites and modern UX trends.',
            'Stage 3 `Structure & Navigation`: Build a `Sitemap` (page hierarchy) and `User Flow` (visitor journey).',
            'Stage 4 `Content Planning`: Prepare text, images, videos, and update schedules.',
            'Stage 5 `Design & UI`: Sketch `Wireframes` / `Mockups` and align branding (colors, fonts, logo).',
            'Stage 6 `Technical Choices`: Pick a `Domain Name`, `Web Hosting`, or a `CMS` like WordPress.',
            'Stage 7 `Launch & Maintenance`: Run cross-browser QA tests, fix bugs, and update content.',
          ],
          syntax: '1.Goals -> 2.Research -> 3.Sitemap -> 4.Content -> 5.Wireframe -> 6.Hosting -> 7.Launch',
          code: {
            html: '<header><h1>Site Plan: School Portal</h1></header>\n<nav>Home | Courses | Contact</nav>\n<main><p>Wireframe blueprint ready before coding!</p></main>',
            css: 'header, nav, main { padding: 10px; margin-bottom: 8px; border: 1px dashed #64748b; border-radius: 6px; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 2 Practical · Sitemap List',
            prompt: 'Create a simple HTML sitemap outline using an `<h1>` and a `<ul>` with at least 3 pages (e.g., Home, Courses, Contact).',
            tasks: ['Add an `<h1>` title', 'Add a `<ul>` with at least 3 `<li>` page names'],
            checks: ['Has <h1>', '<ul> with 3+ <li>'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('h1'));
              const c2 = !!(doc && doc.querySelectorAll('ul li').length >= 3);
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Clean sitemap structure!' : 'Make sure you have <h1> and <ul> with 3 <li> items.' };
            },
            hint: 'Use <ul><li>Home</li><li>Courses</li><li>Contact</li></ul>.',
            solution: { html: '<h1>School Website Sitemap</h1>\n<ul>\n  <li>Home</li>\n  <li>Courses</li>\n  <li>Contact</li>\n</ul>' },
          },
          theoryQuestions: [
            {
              q: 'Which planning tool is a visual blueprint of a webpage layout drawn before coding?',
              options: ['Wireframe / Mockup', 'Hosting server', 'Domain extension'],
              answer: 0,
              why: 'Wireframes and mockups visualize layout and UI structure before writing code.',
            },
          ],
          practicalQuestions: [
            {
              q: 'You want to manage blog posts without coding from scratch. Which tool from Stage 6 fits best?',
              options: ['A CMS like WordPress', 'A hardware router', 'Subscript tags'],
              answer: 0,
              why: 'A Content Management System (CMS) lets teams manage site content without deep coding.',
            },
          ],
        },
        {
          title: '3. HTML Document Structure',
          explanation: 'HTML is a markup language (not a programming language) that uses tags to describe content. Every HTML5 document follows one standard root skeleton.',
          points: [
            '`<!DOCTYPE html>`: Tells the browser to render in HTML5 standards mode.',
            '`<html>`: The root container wrapping the entire page.',
            '`<head>`: Holds hidden metadata (`<meta charset="UTF-8">`, `<title>`, CSS links).',
            '`<body>`: Holds everything the visitor sees on screen (headings, paragraphs, images, links).',
          ],
          syntax: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Visible Content</h1>\n</body>\n</html>',
          code: {
            html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>WE School</title>\n</head>\n<body>\n  <h1>Document Skeleton</h1>\n  <p>Everything here is inside &lt;body&gt;.</p>\n</body>\n</html>',
            css: '',
            js: '',
            tabs: ['html'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 3 Practical · Full HTML5 Skeleton',
            prompt: 'Write a valid HTML5 page containing `<head>` with `<title>` and `<body>` with an `<h1>` and `<p>`.',
            tasks: ['Include `<title>` inside `<head>`', 'Include `<h1>` and `<p>` inside `<body>`'],
            checks: ['Has <title>', 'Has <body><h1>', 'Has <body><p>'],
            verify: ({ html, doc }) => {
              const c1 = !!(doc && doc.querySelector('title') && doc.querySelector('title').textContent.trim() && /<head>/i.test(html));
              const c2 = !!(doc && doc.querySelector('h1') && /<body>/i.test(html));
              const c3 = !!(doc && doc.querySelector('p'));
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Valid HTML5 document structure!' : 'Check <head><title> and <body> elements.' };
            },
            hint: 'Wrap <title> in <head> and <h1>/<p> in <body>.',
            solution: { html: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My First HTML5 Page</title>\n</head>\n<body>\n  <h1>Welcome!</h1>\n  <p>Built with clean HTML5 structure.</p>\n</body>\n</html>' },
          },
          theoryQuestions: [
            {
              q: 'Which section of an HTML document holds `<meta charset="UTF-8">` and `<title>`?',
              options: ['<body>', '<head>', '<footer>'],
              answer: 1,
              why: 'Metadata that is not directly drawn on the page belongs inside <head>.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Where does the text inside `<title>WE School</title>` appear?',
              options: ['At the top of the browser tab', 'As a giant heading inside the page body', 'Hidden in the footer'],
              answer: 0,
              why: '<title> sets the browser tab and bookmark title.',
            },
          ],
        },
        {
          title: '4. Headings, Paragraphs & Self-Closing Tags',
          explanation: 'HTML gives six heading sizes (`<h1>` largest to `<h6>` smallest), `<p>` for paragraphs, and self-closing tags (`<br>`, `<hr>`, `<img>`) that need no closing tag.',
          points: [
            '`<h1>` to `<h6>`: Six heading levels (`<h1>` is the main page title).',
            '`<p>`: Wraps blocks of paragraph text.',
            '`<br>`: Self-closing tag that forces a line break (like pressing Enter).',
            '`<hr>`: Self-closing tag that draws a horizontal divider line (`size`, `width`, `color`).',
            '`<img>`: Self-closing tag using `src` (image URL), `alt` (accessible text), `width`, and `height`.',
          ],
          syntax: '<h1>Title</h1>\n<p>Line 1<br>Line 2</p>\n<hr>\n<img src="logo.png" alt="School Logo" width="140">',
          code: {
            html: '<h1>WE SCHOOL</h1>\n<h2>Programming Track</h2>\n<p>Learning together.<br>Building real websites.</p>\n<hr>\n<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'150\' height=\'60\'%3E%3Crect width=\'150\' height=\'60\' fill=\'%231f6fc5\' rx=\'8\'/%3E%3Ctext x=\'75\' y=\'37\' text-anchor=\'middle\' fill=\'white\' font-family=\'sans-serif\' font-size=\'18\'%3EWE ATS%3C/text%3E%3C/svg%3E" alt="WE ATS Logo">',
            css: '',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 4 Practical · Headings, <br>, <hr> & <img>',
            prompt: 'Ensure the page has `<h1>`, `<p>` containing `<br>`, `<hr>`, and `<img>` with non-empty `alt` text.',
            tasks: ['Include `<h1>`', 'Put `<br>` inside `<p>`', 'Add `<hr>`', 'Include `<img>` with `alt="..."`'],
            checks: ['<h1>', '<p> with <br>', '<hr>', '<img> with alt'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('h1'));
              const c2 = !!(doc && doc.querySelector('p br'));
              const c3 = !!(doc && doc.querySelector('hr'));
              const img = doc && doc.querySelector('img');
              const c4 = !!(img && (img.getAttribute('alt') || '').trim());
              return { ok: c1 && c2 && c3 && c4, checks: [c1, c2, c3, c4], msg: c1 && c2 && c3 && c4 ? 'All core tags verified!' : 'Check any unchecked tag above.' };
            },
            hint: 'Add <br> inside <p>, add <hr>, and make sure <img> has alt="description".',
            solution: { html: '<h1>WE SCHOOL</h1>\n<p>Welcome to Grade 2.<br>HTML5 is fun!</p>\n<hr>\n<img src="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'150\' height=\'60\'%3E%3Crect width=\'150\' height=\'60\' fill=\'%231f6fc5\' rx=\'8\'/%3E%3Ctext x=\'75\' y=\'37\' text-anchor=\'middle\' fill=\'white\' font-family=\'sans-serif\' font-size=\'18\'%3EWE ATS%3C/text%3E%3C/svg%3E" alt="WE ATS Logo">' },
          },
          theoryQuestions: [
            {
              q: 'Why is the `alt` attribute important on `<img>`?',
              options: ['It changes the image resolution', 'It provides text for screen readers and displays if the image fails to load', 'It loops animated images'],
              answer: 1,
              why: 'alt text improves accessibility for visually impaired users and acts as fallback text.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which tag creates a horizontal line across the page without needing a closing tag?',
              options: ['<br>', '<hr>', '<line>'],
              answer: 1,
              why: '<hr> stands for horizontal rule and is self-closing.',
            },
          ],
        },
        {
          title: '5. HTML Lists (ul, ol, nested, dl)',
          explanation: 'HTML provides three list types to organize items cleanly: Unordered Lists (`<ul>`), Ordered Lists (`<ol>`), and Description Lists (`<dl>`). Lists can also be nested inside each other.',
          points: [
            '`<ul>` (Unordered List): Bulleted items with `type="disc"` (default), `"square"`, `"circle"`, or `"none"`.',
            '`<ol>` (Ordered List): Numbered items with `type="1"`, `"a"`, `"A"`, `"i"`, or `"I"`.',
            '`Nested List`: Put an `<ul>` or `<ol>` inside an `<li>` of another list.',
            '`<dl>` (Description List): Wraps `<dt>` (bold term) and `<dd>` (definition).',
          ],
          syntax: '<ol type="A">\n  <li>Web Dev\n    <ul type="square"><li>HTML</li><li>CSS</li></ul>\n  </li>\n</ol>\n<dl><dt>HTML</dt><dd>Page Structure</dd></dl>',
          code: {
            html: '<h2>Today\'s Menu</h2>\n<ul type="square">\n  <li>Greek Salad</li>\n  <li>Avocado Salad</li>\n</ul>\n<h2>Steps</h2>\n<ol type="A">\n  <li>Plan site</li>\n  <li>Write HTML</li>\n</ol>\n<dl>\n  <dt>URL</dt>\n  <dd>Web page address</dd>\n</dl>',
            css: '',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 5 Practical · Lists',
            prompt: 'Create an ordered list `<ol>` with at least 2 `<li>` items AND a description list `<dl>` with `<dt>` and `<dd>`.',
            tasks: ['Add `<ol>` with 2+ `<li>`', 'Add `<dl>` with `<dt>` and `<dd>`'],
            checks: ['<ol> with 2+ <li>', '<dl> with <dt> and <dd>'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelectorAll('ol li').length >= 2);
              const c2 = !!(doc && doc.querySelector('dl dt') && doc.querySelector('dl dd'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Great! Both <ol> and <dl> rendered cleanly.' : 'Check <ol><li> and <dl><dt><dd>.' };
            },
            hint: 'Add <ol><li>Step 1</li><li>Step 2</li></ol> and <dl><dt>Term</dt><dd>Meaning</dd></dl>.',
            solution: { html: '<ol type="1">\n  <li>Design wireframe</li>\n  <li>Write HTML5</li>\n</ol>\n<dl>\n  <dt>HTML</dt>\n  <dd>Hypertext Markup Language</dd>\n</dl>' },
          },
          theoryQuestions: [
            {
              q: 'Which list tags define a glossary term and its definition?',
              options: ['<ul> and <li>', '<dl>, <dt>, and <dd>', '<ol> and <th>'],
              answer: 1,
              why: 'Description lists use <dl> for the container, <dt> for the term, and <dd> for the description.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How will `<ol type="I"><li>One</li><li>Two</li></ol>` number its items?',
              options: ['1, 2', 'a, b', 'I, II'],
              answer: 2,
              why: 'type="I" uses uppercase Roman numerals (I, II, III...).',
            },
          ],
        },
        {
          title: '6. Anchor Tags, Text Formatting & Comments',
          explanation: 'Anchor tags (`<a>`) create clickable hyperlinks to external websites or internal `#id` sections. Text formatting tags emphasize words, while HTML comments guide developers without showing on screen.',
          points: [
            '`<a href="..." target="_blank" title="...">`: `href` sets the URL, `target="_blank"` opens a new tab, `title` adds a hover tooltip.',
            'Internal links: `<a href="#contact">` jumps to `<section id="contact">`.',
            'Basic text tags: `<b>` (bold), `<i>` (italic), `<u>` (underline), `<mark>` (highlight).',
            'Fun/scientific tags: `<sup>` (`E=mc²`), `<sub>` (`H₂O`), `<del>` (strikethrough).',
            'HTML Comments: hidden notes ignored by browsers.',
          ],
          syntax: '<p>Water is <b>H<sub>2</sub>O</b> and <mark>essential</mark>.</p>\n<a href="https://developer.mozilla.org" target="_blank" title="MDN">Docs</a>',
          code: {
            html: '<p><b>Dinosaurs</b> are <i>awesome</i>! <mark>Science:</mark> Water is H<sub>2</sub>O and E = mc<sup>2</sup>. <del>Old text</del></p>\n<a href="https://developer.mozilla.org" target="_blank" title="Open MDN in new tab">Visit MDN Docs</a>',
            css: 'a { color: #1f6fc5; font-weight: 700; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 6 Practical · Links & Formatting',
            prompt: 'Add an `<a href="..." target="_blank">` link, at least one `<sub>` or `<sup>` tag, and an HTML comment.',
            tasks: ['`<a>` with `href` and `target="_blank"`', 'Use `<sub>` or `<sup>`', 'Include an HTML comment'],
            checks: ['<a> target="_blank"', '<sub> or <sup>', 'HTML comment'],
            verify: ({ html, doc }) => {
              const a = doc && doc.querySelector('a[href][target="_blank"]');
              const c1 = !!(a && (a.getAttribute('href') || '').trim());
              const c2 = !!(doc && doc.querySelector('sub, sup'));
              const c3 = new RegExp('<' + '!--[\\s\\S]*?--' + '>').test(html);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Awesome! Link, formatting, and comment verified.' : 'Check target="_blank", <sub>/<sup>, and comment.' };
            },
            hint: 'Example: <a href="https://example.com" target="_blank">Link</a> and H<sub>2</sub>O.',
            solution: { html: '<' + '!-- Student notes --' + '>\n<p>Water is <b>H<sub>2</sub>O</b> and <mark>clean</mark>.</p>\n<a href="https://developer.mozilla.org" target="_blank">Explore MDN</a>' },
          },
          theoryQuestions: [
            {
              q: 'Which `target` attribute value opens a hyperlink in a new browser tab?',
              options: ['target="_self"', 'target="_blank"', 'target="_newtab"'],
              answer: 1,
              why: 'target="_blank" opens the link in a new tab or window.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which HTML renders `E = mc²` correctly?',
              options: ['E = mc<sub>2</sub>', 'E = mc<sup>2</sup>', 'E = mc<mark>2</mark>'],
              answer: 1,
              why: '<sup> raises text as superscript.',
            },
          ],
        },
      ],
    },
    {
      id: 'u9l2',
      lessonNumber: 2,
      chapterNumber: 2,
      title: 'HTML Forms, Tables & Media',
      summary: 'Forms, input controls, validation attributes, structured tables with colspan/rowspan, video, audio & YouTube iframes.',
      filmHref: 'ch02/',
      topics: [
        {
          title: '1. Forms, Inputs, Textarea & Core Attributes',
          explanation: 'HTML `<form>` collects user data and sends it to a server. Inside `<form>`, `<input>` changes type using its `type` attribute, while `<textarea>` handles multi-line comments.',
          points: [
            '`<form>`: Container for interactive form controls.',
            '`<input type="text">` / `"password"`: Single-line text and masked password fields.',
            '`<textarea>`: Multi-line input for reviews or long messages.',
            '`<label>`, `name`, `placeholder`, `required`: Describe fields, name server keys, show hints, and enforce required values.',
          ],
          syntax: '<form>\n  <label for="u">Username:</label>\n  <input id="u" type="text" name="username" placeholder="Ali" required>\n  <textarea name="notes" rows="3"></textarea>\n</form>',
          code: {
            html: '<form>\n  <label for="u">Username:</label><br>\n  <input id="u" type="text" name="username" placeholder="Enter username" required><br><br>\n  <label for="p">Password:</label><br>\n  <input id="p" type="password" name="pw" required><br><br>\n  <label for="m">Bio:</label><br>\n  <textarea id="m" name="bio" rows="2" placeholder="Write a short bio"></textarea>\n</form>',
            css: 'input, textarea { padding: 6px 10px; margin-top: 4px; width: 240px; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 1 Practical · Login Form Inputs',
            prompt: 'Create a `<form>` containing a required `<input name="...">` with `placeholder` and a `<textarea>`.',
            tasks: ['Wrap in `<form>`', 'Add `required` input with `name`', 'Include `<textarea>`'],
            checks: ['Has <form>', 'Required input + name', 'Has <textarea>'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('form'));
              const c2 = !!(doc && doc.querySelector('form input[required][name]'));
              const c3 = !!(doc && doc.querySelector('form textarea'));
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Form inputs verified!' : 'Check <form>, required input, and <textarea>.' };
            },
            hint: 'Make sure <input> has both name="..." and required.',
            solution: { html: '<form>\n  <label>Name:</label><br>\n  <input type="text" name="user" placeholder="Student" required><br><br>\n  <label>Comment:</label><br>\n  <textarea name="comment" rows="3"></textarea>\n</form>' },
          },
          theoryQuestions: [
            {
              q: 'Why does every form input need a `name` attribute?',
              options: ['To change its font size', 'So the server can identify the field data when submitted', 'To hide the input'],
              answer: 1,
              why: 'The name attribute acts as the key for the submitted form value.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which element lets users type multi-line feedback without stripping line breaks?',
              options: ['<input type="text">', '<textarea>', '<input type="hidden">'],
              answer: 1,
              why: '<textarea> is built for multi-line text.',
            },
          ],
        },
        {
          title: '2. Radio Buttons, Checkboxes, Select & Buttons',
          explanation: 'Forms use `radio` for single-choice options, `checkbox` for multi-choice options, `<select>` for long dropdown lists, and `<button>` or `<input type="submit">` to submit.',
          points: [
            '`type="radio"`: Pick ONE option (share the same `name` attribute; `checked` sets default).',
            '`type="checkbox"`: Pick multiple options (e.g., pizza toppings).',
            '`<select>` + `<option>`: Compact dropdown menu ideal for long lists like countries.',
            '`<button>` vs `<input type="submit">`: `<button>` is a container tag so it can include icons or formatted text.',
          ],
          syntax: '<select name="city">\n  <option>Cairo</option>\n  <option>Giza</option>\n</select>\n<button type="submit">Send</button>',
          code: {
            html: '<form>\n  <p>Delivery: <label><input type="radio" name="del" checked> Home</label> <label><input type="radio" name="del"> Pickup</label></p>\n  <p>Toppings: <label><input type="checkbox" checked> Cheese</label> <label><input type="checkbox"> Olives</label></p>\n  <p>Country: <select name="country"><option>Egypt</option><option>UAE</option><option>Jordan</option></select></p>\n  <button type="submit">Order Now</button>\n</form>',
            css: 'button { padding: 8px 16px; background: #1f6fc5; color: white; border: 0; border-radius: 6px; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 2 Practical · Selection Controls',
            prompt: 'Build a form with 2 radio buttons, 1 `<select>` with at least 2 `<option>`s, and a `<button type="submit">`.',
            tasks: ['2+ radio buttons', '`<select>` with 2+ `<option>`s', '`<button type="submit">`'],
            checks: ['2+ radio inputs', '<select> 2+ options', '<button> submit'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelectorAll('input[type="radio"]').length >= 2);
              const c2 = !!(doc && doc.querySelectorAll('select option').length >= 2);
              const c3 = !!(doc && doc.querySelector('button'));
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Selection controls verified!' : 'Check radio buttons, select options, and button.' };
            },
            hint: 'Add <input type="radio" name="g"> twice, <select><option>A</option><option>B</option></select>, and <button type="submit">Go</button>.',
            solution: { html: '<form>\n  <label><input type="radio" name="track" checked> Web</label>\n  <label><input type="radio" name="track"> Networks</label><br><br>\n  <select name="year"><option>Grade 1</option><option>Grade 2</option></select><br><br>\n  <button type="submit">Save</button>\n</form>' },
          },
          theoryQuestions: [
            {
              q: 'Which attribute pre-selects a checkbox or radio button when the page loads?',
              options: ['selected', 'checked', 'active'],
              answer: 1,
              why: 'Use checked on radio/checkbox inputs (selected is used on <option>).',
            },
          ],
          practicalQuestions: [
            {
              q: 'When offering 195 countries to choose from, which control keeps the form compact?',
              options: ['195 radio buttons', '<select> dropdown with <option> tags', '<textarea>'],
              answer: 1,
              why: '<select> keeps large single-choice lists clean and compact.',
            },
          ],
        },
        {
          title: '3. HTML Tables, Captions & Merging Cells',
          explanation: 'HTML tables arrange data neatly into rows and columns. You build them with `<table>`, `<tr>` rows, `<th>` header cells, `<td>` data cells, and `<caption>` titles.',
          points: [
            '`<table>`: Wraps the entire table.',
            '`<caption>`: Adds a title directly inside `<table>`.',
            '`<tr>`: Defines one horizontal Table Row.',
            '`<th>` vs `<td>`: `<th>` renders bold, centered headers; `<td>` holds standard data cells.',
            '`colspan` & `rowspan`: Merge cells across columns (`colspan="2"`) or rows (`rowspan="2"`).',
          ],
          syntax: '<table border="1">\n  <caption>Class Schedule</caption>\n  <tr><th colspan="2">Morning Labs</th></tr>\n  <tr><td rowspan="2">HTML</td><td>9:00 AM</td></tr>\n  <tr><td>10:30 AM</td></tr>\n</table>',
          code: {
            html: '<table>\n  <caption>Grade 2 Lab Schedule</caption>\n  <tr><th colspan="2">Web Development Labs</th></tr>\n  <tr><td rowspan="2">Unit 9</td><td>HTML Forms</td></tr>\n  <tr><td>HTML Tables</td></tr>\n</table>',
            css: 'table { border-collapse: collapse; width: 100%; }\nth, td { border: 1px solid #94a3b8; padding: 8px 12px; }\nth { background: #dbeafe; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 3 Practical · Merged Table',
            prompt: 'Create a `<table>` with `<caption>`, a `<th>` using `colspan="2"`, and at least 2 `<td>` cells.',
            tasks: ['`<table>` with `<caption>`', '`<th>` with `colspan="2"`', 'At least 2 `<td>` cells'],
            checks: ['<caption>', '<th colspan="2">', '2+ <td> cells'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('table caption'));
              const c2 = !!(doc && doc.querySelector('table th[colspan="2"]'));
              const c3 = !!(doc && doc.querySelectorAll('table td').length >= 2);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Table structure & colspan verified!' : 'Check <caption>, <th colspan="2">, and <td> cells.' };
            },
            hint: 'Place <caption>Title</caption> right after <table>, then <tr><th colspan="2">Header</th></tr>.',
            solution: { html: '<table border="1">\n  <caption>Workshop Hours</caption>\n  <tr><th colspan="2">Semester 1</th></tr>\n  <tr><td>HTML</td><td>4 hrs</td></tr>\n</table>' },
          },
          theoryQuestions: [
            {
              q: 'How do you merge two vertical rows into one cell?',
              options: ['colspan="2"', 'rowspan="2"', 'merge="2"'],
              answer: 1,
              why: 'rowspan merges vertically across rows; colspan merges horizontally across columns.',
            },
          ],
          practicalQuestions: [
            {
              q: 'By default in browsers, how is text inside `<th>` displayed compared to `<td>`?',
              options: ['Italic and right-aligned', 'Bold and centered', 'Hidden until clicked'],
              answer: 1,
              why: 'Table headers (<th>) render bold and centered by default.',
            },
          ],
        },
        {
          title: '4. HTML Media (<video>, <audio> & <iframe>)',
          explanation: 'HTML5 embeds video and audio natively without external plugins, and uses `<iframe>` to embed external players such as YouTube videos.',
          points: [
            '`<video>`: Uses `src` (or `<source>`), `width`, `height`, `controls`, `autoplay`, and `muted` (remember closing `</video>`!).',
            '`<audio>`: Supports `controls`, `autoplay`, `loop`, `muted`, and `src`.',
            '`<iframe>`: Embeds an external YouTube share link (`autoplay=1&mute=1`).',
          ],
          syntax: '<video width="320" controls muted autoplay>\n  <source src="demo.mp4" type="video/mp4">\n</video>\n<audio src="track.mp3" controls loop></audio>',
          code: {
            html: '<h3>Audio Player</h3>\n<audio controls loop src=""></audio>\n<h3>Video Player</h3>\n<video width="280" height="150" controls muted></video>',
            css: '',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 4 Practical · Media Elements',
            prompt: 'Add an `<audio>` element with `controls` and `loop`, plus a `<video>` element with `controls` and `muted`.',
            tasks: ['`<audio controls loop>`', '`<video controls muted>`'],
            checks: ['<audio controls loop>', '<video controls muted>'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('audio[controls][loop]'));
              const c2 = !!(doc && doc.querySelector('video[controls][muted]'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Media attributes verified!' : 'Make sure <audio> has controls+loop and <video> has controls+muted.' };
            },
            hint: 'Write <audio controls loop></audio> and <video controls muted width="260"></video>.',
            solution: { html: '<audio controls loop src=""></audio>\n<br>\n<video controls muted width="280" height="160"></video>' },
          },
          theoryQuestions: [
            {
              q: 'Which attribute should pair with `autoplay` on a `<video>` so browsers allow automatic playback?',
              options: ['muted', 'hidden', 'disabled'],
              answer: 0,
              why: 'Modern browsers allow autoplay reliably when muted is set.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which HTML element embeds a YouTube video using its Share embed URL?',
              options: ['<youtube>', '<iframe>', '<embed-video>'],
              answer: 1,
              why: '<iframe> embeds external web pages and YouTube players.',
            },
          ],
        },
      ],
    },
    {
      id: 'u9l3',
      lessonNumber: 3,
      chapterNumber: 3,
      title: 'Styling with CSS',
      summary: 'CSS rule syntax, linking methods, backgrounds, HEX/RGB/RGBA colors, font/text properties, and the CSS Box Model.',
      filmHref: 'ch03/',
      topics: [
        {
          title: '1. CSS Syntax & Three Ways to Apply CSS',
          explanation: 'CSS (Cascading Style Sheets) controls the look and feel of HTML. Every CSS rule consists of a Selector and a Declaration Block (`{ property: value; }`).',
          points: [
            '`External Stylesheet`: Separate `.css` file linked in `<head>` via `<link rel="stylesheet" href="style.css">` (best for whole sites).',
            '`Internal Stylesheet`: `<style>` tag inside `<head>` for one page.',
            '`Inline Styling`: `style="..."` attribute directly on one tag.',
          ],
          syntax: 'p {\n  color: blue;\n  font-size: 18px;\n}',
          code: {
            html: '<h1>Styled Heading</h1>\n<p>CSS separates presentation from HTML structure.</p>',
            css: 'h1 { color: #1f6fc5; }\np { color: #334155; font-size: 18px; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · First CSS Rule',
            prompt: 'Write a CSS rule targeting `p` to change its `color` and `font-size`.',
            tasks: ['Style `h1` or `p` with a custom `color`', 'Set `font-size` on `p`'],
            checks: ['<p> color styled', '<p> font-size >= 18px'],
            verify: ({ doc, win }) => {
              const p = doc && doc.querySelector('p');
              if (!p || !win) return { ok: false, checks: [false, false], msg: 'Missing <p>.' };
              const cs = win.getComputedStyle(p);
              const c1 = cs.color !== 'rgb(27, 36, 32)';
              const c2 = parseFloat(cs.fontSize) >= 18;
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'CSS rule applied!' : 'Change p color and set font-size: 20px;.' };
            },
            hint: 'Try p { color: #0f766e; font-size: 20px; }',
            solution: { css: 'h1 { color: #1f6fc5; }\np { color: #0f766e; font-size: 20px; }' },
          },
          theoryQuestions: [
            {
              q: 'Which method applies consistent CSS across an entire multi-page website using one file?',
              options: ['Inline style attribute', 'External .css stylesheet', 'HTML comments'],
              answer: 1,
              why: 'External stylesheets let every HTML page share one design file.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `h1 { color: navy; }`, what is `color` called?',
              options: ['Selector', 'Property', 'Value'],
              answer: 1,
              why: 'h1 is the selector, color is the property, and navy is the value.',
            },
          ],
        },
        {
          title: '2. CSS Backgrounds & Colors (HEX, RGB, RGBA)',
          explanation: 'CSS controls element backgrounds and supports four color notations: Color Names (`red`), HEX (`#F8DB46`), RGB (`rgb(248, 219, 70)`), and RGBA (`rgba(255, 0, 0, 0.5)` with transparency).',
          points: [
            '`background-color` & `background-image`: Solid colors or `url(...)` backdrops.',
            '`background-repeat`: `repeat`, `repeat-x`, `repeat-y`, or `no-repeat`.',
            '`background-attachment`: `scroll` or `fixed`; `background-position`: `top`, `center`, etc.',
            '`background-size`: `contain` (fit whole image inside) vs `cover` (fill container completely).',
          ],
          syntax: '.hero {\n  background-color: rgba(31, 111, 197, 0.9);\n  background-repeat: no-repeat;\n  background-size: cover;\n}',
          code: {
            html: '<div class="hero">\n  <h2>Background &amp; RGBA</h2>\n  <p>Transparent overlays make text readable!</p>\n</div>',
            css: '.hero {\n  background-color: rgba(31, 111, 197, 0.85);\n  color: white;\n  padding: 24px;\n  border-radius: 12px;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · RGBA Background',
            prompt: 'Set `.hero` `background-color` using an `rgba(...)` or `#HEX` value and white text.',
            tasks: ['Set `.hero` `background-color`', 'Keep text contrast clear'],
            checks: ['background-color applied', 'color is light'],
            verify: ({ doc, win }) => {
              const el = doc && doc.querySelector('.hero');
              if (!el || !win) return { ok: false, checks: [false, false], msg: 'Missing .hero.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent';
              const c2 = cs.color === 'rgb(255, 255, 255)';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Background color verified!' : 'Set background-color and color: white; on .hero.' };
            },
            hint: 'Keep background-color: rgba(...) and color: white;.',
            solution: { css: '.hero {\n  background-color: rgba(15, 118, 110, 0.9);\n  color: white;\n  padding: 24px;\n  border-radius: 12px;\n}' },
          },
          theoryQuestions: [
            {
              q: 'Which `background-size` value scales an image to fill the entire container without leaving gaps?',
              options: ['contain', 'cover', 'no-repeat'],
              answer: 1,
              why: 'cover scales the image until it fills the entire container; contain fits the whole image inside.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does the `0.5` represent in `rgba(255, 0, 0, 0.5)`?',
              options: ['50% transparency (alpha channel)', 'Border thickness', 'Green intensity'],
              answer: 0,
              why: 'The fourth number in rgba() is alpha opacity from 0.0 (transparent) to 1.0 (solid).',
            },
          ],
        },
        {
          title: '3. CSS Font & Text Properties',
          explanation: 'Font properties choose the typeface and size (`font-family`, `font-size`, `font-weight`, `font-style`, `line-height`), while Text properties control color, alignment, casing, and spacing.',
          points: [
            'Font properties: `font-family` (with fallbacks), `font-size`, `font-weight`, `font-style`, `line-height`.',
            'Text properties: `color`, `text-align`, `text-decoration`, `text-transform` (`uppercase`, `lowercase`, `capitalize`), `letter-spacing`, `word-spacing`.',
          ],
          syntax: 'h2 {\n  font-family: "Segoe UI", Arial, sans-serif;\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n}',
          code: {
            html: '<h2 class="title">Typography Demo</h2>\n<p class="copy">Clear line-height and letter-spacing make reading effortless.</p>',
            css: '.title {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 2px;\n  color: #1e3a8a;\n}\n.copy {\n  line-height: 1.6;\n  word-spacing: 4px;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Typography Rules',
            prompt: 'Center `.title`, apply `text-transform: uppercase`, and add `letter-spacing` greater than 0.',
            tasks: ['`text-align: center`', '`text-transform: uppercase`', '`letter-spacing > 0`'],
            checks: ['text-align: center', 'uppercase', 'letter-spacing > 0'],
            verify: ({ doc, win }) => {
              const el = doc && doc.querySelector('.title');
              if (!el || !win) return { ok: false, checks: [false, false, false], msg: 'Missing .title.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.textAlign === 'center';
              const c2 = cs.textTransform === 'uppercase';
              const c3 = parseFloat(cs.letterSpacing) > 0;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Typography verified!' : 'Check .title CSS rules.' };
            },
            hint: 'Set text-align: center; text-transform: uppercase; letter-spacing: 2px;.',
            solution: { css: '.title {\n  text-align: center;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  color: #1e3a8a;\n}\n.copy { line-height: 1.6; }' },
          },
          theoryQuestions: [
            {
              q: 'Which property adjusts the vertical space between lines of text?',
              options: ['letter-spacing', 'line-height', 'word-spacing'],
              answer: 1,
              why: 'line-height controls spacing between lines of text.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which property changes `"hello world"` to `"HELLO WORLD"` visually without editing HTML?',
              options: ['text-decoration: uppercase;', 'text-transform: uppercase;', 'font-style: uppercase;'],
              answer: 1,
              why: 'text-transform handles uppercase, lowercase, and capitalize.',
            },
          ],
        },
        {
          title: '4. CSS Box Model & box-sizing',
          explanation: 'CSS treats every HTML element as a rectangular box of four layers: Content -> Padding -> Border -> Margin. Using `box-sizing: border-box` keeps total width predictable.',
          points: [
            '`Content`: Inner text or media (`width` and `height`).',
            '`Padding`: Inner cushion between content and border (`padding-top/right/bottom/left`).',
            '`Border`: Frame around padding (`border: 3px solid #2563eb;`, plus `border-radius`).',
            '`Margin`: Outer space outside the border (`margin: 0 auto` centers horizontally).',
            '`box-sizing: border-box`: Includes padding and border inside `width` and `height`.',
          ],
          syntax: '.card {\n  width: 280px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  border-radius: 12px;\n  margin: 16px auto;\n}',
          code: {
            html: '<div class="box-card">Exact 280px Box Model Card</div>',
            css: '.box-card {\n  width: 280px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  border-radius: 12px;\n  margin: 20px auto;\n  background: #eff6ff;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 4 Practical · Box Model Card',
            prompt: 'Configure `.box-card` with `width: 280px`, `box-sizing: border-box`, `padding`, `border`, and `border-radius`.',
            tasks: ['`box-sizing: border-box`', 'Rendered width exactly `280px`', 'Visible border + rounded corners'],
            checks: ['border-box', 'width === 280px', 'border + radius'],
            verify: ({ doc, win }) => {
              const el = doc && doc.querySelector('.box-card');
              if (!el || !win) return { ok: false, checks: [false, false, false], msg: 'Missing .box-card.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.boxSizing === 'border-box';
              const c2 = Math.round(el.getBoundingClientRect().width) === 280;
              const c3 = parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderTopLeftRadius) > 0;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Exact 280px border-box verified!' : 'Check box-sizing, border, and border-radius.' };
            },
            hint: 'Ensure width: 280px; box-sizing: border-box; padding: 20px; border: 3px solid ...; border-radius: 12px;.',
            solution: { css: '.box-card {\n  width: 280px;\n  box-sizing: border-box;\n  padding: 20px;\n  border: 3px solid #2563eb;\n  border-radius: 12px;\n  margin: 20px auto;\n  background: #eff6ff;\n}' },
          },
          theoryQuestions: [
            {
              q: 'What is the clockwise shorthand order for `margin: 10px 20px 30px 40px;`?',
              options: ['top, right, bottom, left', 'left, right, top, bottom', 'bottom, top, left, right'],
              answer: 0,
              why: 'CSS four-value shorthand always goes clockwise: Top, Right, Bottom, Left.',
            },
          ],
          practicalQuestions: [
            {
              q: 'A `div` has `width: 200px; padding: 20px; border: 5px solid black;` and `box-sizing: content-box`. What is its rendered total width?',
              options: ['200px', '225px', '250px'],
              answer: 2,
              why: '200 + (20*2 padding) + (5*2 border) = 250px with content-box.',
            },
          ],
        },
      ],
    },
    {
      id: 'u9l4',
      lessonNumber: 4,
      chapterNumber: 4,
      title: 'DevTools & CSS Layout Properties',
      summary: 'Classes vs IDs, CSS list styling, linear/radial gradients, display modes, float/clear, position & z-index.',
      filmHref: 'ch04/',
      topics: [
        {
          title: '1. Classes, IDs, CSS Lists & Gradients',
          explanation: 'Classes (`.name`) reuse styles across many elements, while IDs (`#name`) uniquely target one element. CSS also styles list markers and creates smooth linear or radial color gradients.',
          points: [
            '`.className` vs `#idName`: Classes are reusable; IDs should be unique per page.',
            '`list-style-type`, `list-style-image`, `list-style-position`: Customize bullets/numbers (`square`, `upper-roman`, `none`, `inside`).',
            '`linear-gradient(...)` & `radial-gradient(...)`: Smooth multi-color transitions.',
          ],
          syntax: '#banner { background: linear-gradient(90deg, #1d4ed8, #0f766e); }\nul.nav { list-style-type: none; }',
          code: {
            html: '<div id="banner" class="box">\n  <h2>Gradient Banner</h2>\n  <ul class="steps"><li>Classes</li><li>IDs</li><li>Gradients</li></ul>\n</div>',
            css: '#banner { background: linear-gradient(135deg, #1d4ed8, #0f766e); color: white; padding: 20px; border-radius: 10px; }\n.steps { list-style-type: square; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · Gradient & Custom List',
            prompt: 'Apply a `linear-gradient` to `#banner` and set `list-style-type: square` on `.steps`.',
            tasks: ['`#banner` has gradient', '`.steps` uses `square`'],
            checks: ['#banner gradient', '.steps square'],
            verify: ({ doc, win }) => {
              const b = doc && doc.getElementById('banner');
              const s = doc && doc.querySelector('.steps');
              if (!b || !s || !win) return { ok: false, checks: [false, false], msg: 'Missing elements.' };
              const c1 = win.getComputedStyle(b).backgroundImage.includes('gradient');
              const c2 = win.getComputedStyle(s).listStyleType === 'square';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Gradient & list style verified!' : 'Check #banner gradient and .steps list-style-type.' };
            },
            hint: 'Use background: linear-gradient(...); and list-style-type: square;.',
            solution: { css: '#banner { background: linear-gradient(135deg, #1d4ed8, #0f766e); color: white; padding: 20px; border-radius: 10px; }\n.steps { list-style-type: square; }' },
          },
          theoryQuestions: [
            {
              q: 'Which gradient transitions colors outward from a center point in a circle or ellipse?',
              options: ['linear-gradient', 'radial-gradient', 'angle-gradient'],
              answer: 1,
              why: 'radial-gradient radiates from the center outward.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which selector correctly targets `<button id="saveBtn" class="btn">` uniquely?',
              options: ['.saveBtn', '#saveBtn', 'saveBtn'],
              answer: 1,
              why: 'IDs are selected with a hash (#saveBtn).',
            },
          ],
        },
        {
          title: '2. CSS Display, Float & Clear',
          explanation: '`display` decides whether an element takes full width (`block`), flows inline (`inline`), combines both (`inline-block`), or disappears (`none`). `float` and `clear` manage older side-by-side layouts.',
          points: [
            '`block` (`div`, `p`): Starts on a new line and spans full width.',
            '`inline` (`span`, `a`, `img`): Flows inside text; ignores width/height.',
            '`inline-block`: Stays inline while accepting width, height, and vertical padding.',
            '`none`: Hides the element completely.',
            '`float: left/right` & `clear: both`: Wraps content and prevents footer overlap.',
          ],
          syntax: '.nav-btn { display: inline-block; padding: 8px 16px; }\nfooter { clear: both; }',
          code: {
            html: '<a class="nav-btn" href="#">Home</a>\n<a class="nav-btn" href="#">Labs</a>\n<div class="sidebar">Floated Left</div>\n<footer class="foot">Cleared Footer</footer>',
            css: '.nav-btn { display: inline-block; padding: 8px 16px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; margin-bottom: 12px; }\n.sidebar { float: left; width: 140px; padding: 16px; background: #dbeafe; }\n.foot { clear: both; padding: 10px; background: #dcfce7; margin-top: 8px; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · inline-block & clear',
            prompt: 'Set `.nav-btn` to `display: inline-block` and set `.foot` to `clear: both`.',
            tasks: ['`.nav-btn` is `inline-block`', '`.foot` uses `clear: both`'],
            checks: ['inline-block', 'clear: both'],
            verify: ({ doc, win }) => {
              const btn = doc && doc.querySelector('.nav-btn');
              const ft = doc && doc.querySelector('.foot');
              if (!btn || !ft || !win) return { ok: false, checks: [false, false], msg: 'Missing elements.' };
              const c1 = win.getComputedStyle(btn).display === 'inline-block';
              const c2 = win.getComputedStyle(ft).clear === 'both';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Display & clear verified!' : 'Check display: inline-block and clear: both.' };
            },
            hint: 'Set display: inline-block; on .nav-btn and clear: both; on .foot.',
            solution: { css: '.nav-btn { display: inline-block; padding: 8px 16px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; }\n.sidebar { float: left; width: 140px; padding: 16px; background: #dbeafe; }\n.foot { clear: both; padding: 10px; background: #dcfce7; }' },
          },
          theoryQuestions: [
            {
              q: 'Which `display` value hides an element completely without leaving empty space?',
              options: ['display: hidden;', 'display: none;', 'display: inline;'],
              answer: 1,
              why: 'display: none removes the element from visual layout.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why does a footer sometimes climb up beside a floated sidebar?',
              options: ['Missing `clear: both;` on the footer', 'Too much font-size', 'Using `<!DOCTYPE html>`'],
              answer: 0,
              why: 'clear: both forces the footer below any preceding left/right floated elements.',
            },
          ],
        },
        {
          title: '3. CSS Positioning & z-index',
          explanation: 'The `position` property places elements using five modes (`static`, `relative`, `absolute`, `fixed`, `sticky`), while `z-index` controls front-to-back depth.',
          points: [
            '`static` (default): Normal flow; ignores `top`/`left`/`z-index`.',
            '`relative`: Offsets from original spot while reserving its original space.',
            '`absolute`: Anchors to nearest positioned ancestor (removed from flow).',
            '`fixed`: Locked to the viewport even on scroll.',
            '`sticky`: Acts relative until scroll threshold, then sticks.',
            '`z-index`: Higher numbers appear in front of lower numbers.',
          ],
          syntax: '.card { position: relative; }\n.badge { position: absolute; top: 10px; right: 10px; z-index: 10; }',
          code: {
            html: '<div class="card">\n  <span class="badge">NEW</span>\n  <h3>Course Card</h3>\n  <p>The badge sits in the top-right corner.</p>\n</div>',
            css: '.card { position: relative; padding: 20px; border: 2px solid #94a3b8; border-radius: 10px; width: 280px; }\n.badge { position: absolute; top: 10px; right: 10px; background: #f59e0b; padding: 3px 10px; border-radius: 999px; font-weight: 700; z-index: 5; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Relative Parent + Absolute Badge',
            prompt: 'Make `.card` `position: relative` and `.badge` `position: absolute` with `z-index` >= 5.',
            tasks: ['`.card` is `relative`', '`.badge` is `absolute`', '`.badge` `z-index >= 5`'],
            checks: ['.card relative', '.badge absolute', 'z-index >= 5'],
            verify: ({ doc, win }) => {
              const c = doc && doc.querySelector('.card');
              const b = doc && doc.querySelector('.badge');
              if (!c || !b || !win) return { ok: false, checks: [false, false, false], msg: 'Missing elements.' };
              const c1 = win.getComputedStyle(c).position === 'relative';
              const bcs = win.getComputedStyle(b);
              const c2 = bcs.position === 'absolute';
              const c3 = (parseInt(bcs.zIndex, 10) || 0) >= 5;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Positioning and z-index verified!' : 'Check position and z-index values.' };
            },
            hint: 'Set position: relative; on .card and position: absolute; z-index: 5; on .badge.',
            solution: { css: '.card { position: relative; padding: 20px; border: 2px solid #94a3b8; border-radius: 10px; width: 280px; }\n.badge { position: absolute; top: 10px; right: 10px; background: #f59e0b; padding: 3px 10px; border-radius: 999px; font-weight: 700; z-index: 5; }' },
          },
          theoryQuestions: [
            {
              q: 'Which `position` value switches from normal flow to fixed when the user scrolls past an offset?',
              options: ['static', 'sticky', 'absolute'],
              answer: 1,
              why: 'sticky combines relative and fixed behavior based on scroll position.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Box A has `position: absolute; z-index: 2;` and Box B has `position: absolute; z-index: 10;`. Which box appears on top?',
              options: ['Box A', 'Box B', 'Neither — z-index is ignored'],
              answer: 1,
              why: 'Higher z-index values sit in front of lower values.',
            },
          ],
        },
      ],
    },
    {
      id: 'u9l5',
      lessonNumber: 5,
      chapterNumber: 5,
      title: 'Debugging CSS, Semantic HTML5 & Media Queries',
      summary: 'Systematic CSS debugging, Chrome/Edge DevTools (F12), HTML5 semantic tags, and responsive @media queries.',
      filmHref: 'ch05/',
      topics: [
        {
          title: '1. Troubleshooting CSS & Browser DevTools (F12)',
          explanation: 'Debugging CSS starts with defining expected vs actual behavior and isolating the broken element. Browser DevTools (F12 or Right-Click -> Inspect) let you inspect computed styles, toggle rules, and edit CSS live.',
          points: [
            'Step 1: Define what is expected vs what actually renders, and isolate element/browser/screen size.',
            'Step 2: Open DevTools (`F12` or `Inspect`).',
            'Inspect `Computed Styles`, toggle checkboxes to test disabling rules, edit values live, and view the live Box Model.',
          ],
          syntax: '/* Debug tip: add a temporary outline to see element boxes */\n* { outline: 1px solid rgba(255, 0, 0, 0.25); }',
          code: {
            html: '<div class="debug-card">\n  <h3>Broken Color Bug</h3>\n  <p class="note">Why is this text gray instead of blue?</p>\n</div>',
            css: '.debug-card p { color: #64748b; }\n/* Fix specificity or override color below */\n.note { color: #64748b; }',
            js: 'console.log("Inspecting .note color:", getComputedStyle(document.querySelector(".note")).color);',
            tabs: ['css', 'html', 'js'],
            defaultTab: 'css',
            showConsole: true,
          },
          lab: {
            kicker: 'Topic 1 Practical · Fix CSS Specificity Bug',
            prompt: 'Fix `.debug-card .note` so the paragraph actually turns blue (`#1f6fc5` or `blue`).',
            tasks: ['Override `.debug-card p` specificity', 'Make `.note` blue'],
            checks: ['.note color is blue'],
            verify: ({ doc, win }) => {
              const p = doc && doc.querySelector('.note');
              if (!p || !win) return { ok: false, checks: [false], msg: 'Missing .note.' };
              const col = win.getComputedStyle(p).color;
              const c1 = col !== 'rgb(100, 116, 139)';
              return { ok: c1, checks: [c1], msg: c1 ? 'Bug fixed! Specificity resolved cleanly.' : 'Hint: .debug-card p beats .note alone — use .debug-card .note { color: #1f6fc5; }!' };
            },
            hint: 'Use selector .debug-card .note { color: #1f6fc5; } to beat .debug-card p.',
            solution: { css: '.debug-card p { color: #64748b; }\n.debug-card .note { color: #1f6fc5; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'Which DevTools feature shows the final CSS values applied after all rules and inheritance calculate?',
              options: ['Computed Styles', 'Network Speed', 'Local Storage'],
              answer: 0,
              why: 'Computed Styles displays the final resolved property values for the selected element.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What is the very first step when troubleshooting a CSS layout bug?',
              options: ['Delete the entire stylesheet', 'Clearly define expected vs actual behavior and isolate the issue', 'Rename index.html'],
              answer: 1,
              why: 'Defining and isolating the issue prevents random trial-and-error edits.',
            },
          ],
        },
        {
          title: '2. Semantic HTML5 Elements',
          explanation: 'Semantic HTML tags describe the meaning of page sections to browsers, search engines (SEO), screen readers (Accessibility), and other developers.',
          points: [
            '`<header>` & `<nav>`: Top banner and navigation links.',
            '`<main>`, `<section>`, `<article>`: Primary content, thematic groups, and self-contained posts.',
            '`<aside>` & `<footer>`: Sidebar content and bottom footer.',
            'Benefits: Better `SEO`, stronger `Accessibility`, cleaner code readability, and clearer UX.',
          ],
          syntax: '<header>...</header>\n<nav>...</nav>\n<main>\n  <article>...</article>\n  <aside>...</aside>\n</main>\n<footer>...</footer>',
          code: {
            html: '<header><h1>Tech Portal</h1></header>\n<nav><a href="#">Home</a> · <a href="#">Guides</a></nav>\n<main>\n  <article><h2>Semantic HTML5</h2><p>Meaningful tags boost SEO and screen readers.</p></article>\n  <aside><h3>Sidebar</h3><p>Related links</p></aside>\n</main>\n<footer>Copyright 2026</footer>',
            css: 'header, nav, article, aside, footer { padding: 10px 14px; margin-bottom: 8px; border-radius: 8px; border: 1px solid #cbd5e1; }\nheader, footer { background: #1e293b; color: white; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 2 Practical · Semantic Page Structure',
            prompt: 'Ensure your page uses `<header>`, `<nav>`, `<main>` with `<article>` and `<aside>`, plus `<footer>`.',
            tasks: ['`<header>` and `<nav>`', '`<main>` with `<article>` + `<aside>`', '`<footer>`'],
            checks: ['header + nav', 'main > article + aside', 'footer'],
            verify: ({ doc }) => {
              const c1 = !!(doc && doc.querySelector('header') && doc.querySelector('nav'));
              const c2 = !!(doc && doc.querySelector('main article') && doc.querySelector('main aside'));
              const c3 = !!(doc && doc.querySelector('footer'));
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Full semantic HTML5 landmark structure!' : 'Make sure all 6 semantic tags are present.' };
            },
            hint: 'Wrap <article> and <aside> inside <main>, and include <header>, <nav>, and <footer>.',
            solution: { html: '<header><h1>Tech Portal</h1></header>\n<nav><a href="#">Home</a></nav>\n<main>\n  <article><h2>Main Article</h2></article>\n  <aside>Sidebar</aside>\n</main>\n<footer>2026 WE ATS</footer>' },
          },
          theoryQuestions: [
            {
              q: 'Which of these is NOT a semantic HTML5 tag?',
              options: ['<article>', '<div>', '<aside>'],
              answer: 1,
              why: '<div> is a generic non-semantic container.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which semantic tag best wraps a site’s primary navigation menu?',
              options: ['<nav>', '<aside>', '<section>'],
              answer: 0,
              why: '<nav> explicitly identifies navigation links.',
            },
          ],
        },
        {
          title: '3. CSS3 Media Queries (Responsive Design)',
          explanation: 'Media Queries apply CSS rules conditionally based on device viewport width, height, or portrait/landscape orientation — making one website adapt smoothly from desktops to phones.',
          points: [
            '`@media (max-width: 600px) { ... }`: Applies styles when the viewport is 600px wide or narrower.',
            'Can test `min-width`, `max-width`, `height`, and `orientation: portrait | landscape`.',
            'Try clicking the **Desktop / Mobile** buttons in the preview bar above to see `@media` respond live!',
          ],
          syntax: '.cols { display: flex; gap: 12px; }\n@media (max-width: 550px) {\n  .cols { flex-direction: column; }\n}',
          code: {
            html: '<div class="cols">\n  <div class="col">Column A</div>\n  <div class="col">Column B</div>\n</div>',
            css: '.cols { display: flex; gap: 12px; }\n.col { flex: 1; padding: 20px; background: #dbeafe; border: 2px solid #3b82f6; border-radius: 8px; text-align: center; font-weight: 700; }\n@media (max-width: 550px) {\n  .cols { flex-direction: column; }\n  .col { background: #fef3c7; }\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Responsive @media Query',
            prompt: 'Write an `@media (max-width: 550px)` block that changes `.cols` to `flex-direction: column;` and test it with the Mobile toggle!',
            tasks: ['CSS includes `@media` width condition', 'Sets `flex-direction: column` inside `@media`'],
            checks: ['Has @media width rule', 'Stacks flex-direction: column'],
            verify: ({ css }) => {
              const c1 = /@media\s*\([^)]*width/i.test(css);
              const c2 = /flex-direction\s*:\s*column/i.test(css);
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Responsive @media query ready! Click Mobile above to watch it stack.' : 'Add @media (max-width: 550px) { .cols { flex-direction: column; } }.' };
            },
            hint: 'Add @media (max-width: 550px) { .cols { flex-direction: column; } }.',
            solution: { css: '.cols { display: flex; gap: 12px; }\n.col { flex: 1; padding: 20px; background: #dbeafe; border-radius: 8px; }\n@media (max-width: 550px) {\n  .cols { flex-direction: column; }\n}' },
          },
          theoryQuestions: [
            {
              q: 'True or False: CSS Media Queries can only check screen width, never orientation.',
              options: ['True', 'False — they can check width, height, and portrait/landscape orientation'],
              answer: 1,
              why: 'Media queries support orientation: portrait/landscape, height, width, and more.',
            },
          ],
          practicalQuestions: [
            {
              q: 'When viewing on a 375px phone, does `@media (max-width: 600px)` match?',
              options: ['Yes, because 375px <= 600px', 'No, because 375px is smaller than 600px'],
              answer: 0,
              why: 'max-width: 600px means "up to 600px wide", so 375px matches.',
            },
          ],
        },
      ],
    },
  ],
};
