(() => {
  'use strict';

  // Enriches UNIT_9..UNIT_12 topics with Quick Reference tables, Accessibility/WatchOut callouts,
  // per-option targeted MCQ hints (hintByOption), and inline Fill-in-the-Code drills (fillQuestions).
  const TOPIC_EXTRAS = {
    // ================= UNIT 9: HTML5 & CSS3 =================
    'u9l1:0': {
      quickRef: [
        ['Browser', 'Requests & renders HTML, CSS, JS on screen', 'Chrome, Edge, Firefox'],
        ['Web Server', 'Always-on machine hosting website files', 'Returns 200 OK + index.html'],
        ['HTML / CSS / JS', 'Structure / Styling / Interactivity', 'Three core frontend languages'],
      ],
      watchOut: 'Wait before blaming your code: verify you opened the saved `.html` file in a browser (via Live Server) and saved changes (`Ctrl+S`) before refreshing.',
      fillQuestions: [
        { prompt: 'Which markup language defines the structure and headings of a web page?', codeBefore: '// Core languages: CSS, JavaScript, and ', placeholder: '____', codeAfter: '', answer: 'HTML', accepts: ['html', 'html5'], why: 'HTML (Hypertext Markup Language) builds page structure, while CSS styles it and JS adds behavior.' },
      ],
    },
    'u9l1:2': {
      quickRef: [
        ['<!DOCTYPE html>', 'Enables modern HTML5 standards mode', 'Always line 1'],
        ['<html lang="en">', 'Root container + language hint', 'Helps screen readers'],
        ['<head> vs <body>', 'Metadata vs visible page content', '<title> stays in <head>'],
      ],
      watchOut: 'Never place visible paragraphs (`<p>`) or headings (`<h1>`) inside `<head>`, and always include `<meta name="viewport" content="width=device-width, initial-scale=1">` so mobile browsers do not shrink your page.',
      fillQuestions: [
        { prompt: 'Complete the character encoding meta tag inside `<head>`:', codeBefore: '<meta ', placeholder: 'charset="UTF-8"', codeAfter: '>', answer: 'charset="UTF-8"', accepts: ['charset="utf-8"', "charset='utf-8'"], why: '`charset="UTF-8"` ensures Arabic, English, and special symbols display cleanly without corrupted characters.' },
      ],
    },
    'u9l1:4': {
      quickRef: [
        ['<ul>', 'Unordered bulleted list', '<ul><li>Item</li></ul>'],
        ['<ol>', 'Ordered numbered steps (`1, 2, 3`)', '<ol type="A"><li>Step</li></ol>'],
        ['<dl> / <dt> / <dd>', 'Description term & definition list', '<dt>DOM</dt><dd>Tree</dd>'],
      ],
      watchOut: 'Only put `<li>` as direct children of `<ul>` or `<ol>` — to make a nested sub-list, place the inner `<ul>` *inside* an `<li>`, never directly between `<li>` siblings.',
    },
    'u9l1:5': {
      quickRef: [
        ['<a href="...">', 'Clickable link (URL, page, or `#id`)', '<a href="#top">Top</a>'],
        ['target="_blank"', 'Opens link in a new browser tab', 'Pair with rel="noopener noreferrer"'],
        ['<strong> vs <em>', 'Semantic importance vs emphasis', 'Better for screen readers than <b>/<i>'],
      ],
      watchOut: 'When opening external links with `target="_blank"`, add `rel="noopener noreferrer"` for security, and write descriptive link text instead of generic "click here".',
      fillQuestions: [
        { prompt: 'Complete the anchor attribute that opens a link in a new browser tab:', codeBefore: '<a href="https://we.edu.eg" target="', placeholder: '_blank', codeAfter: '" rel="noopener noreferrer">Portal</a>', answer: '_blank', why: '`target="_blank"` instructs the browser to open the destination URL in a new tab.' },
      ],
    },
    'u9l2:1': {
      quickRef: [
        ['type="radio"', 'Single choice inside shared `name` group', '<input type="radio" name="track">'],
        ['type="checkbox"', 'Multiple independent selections', '<input type="checkbox" name="skills">'],
        ['<select> + <option>', 'Compact dropdown choice list', '<option value="g2">Grade 2</option>'],
      ],
      watchOut: 'Radio buttons ONLY mutually exclude each other when all options in the group share the exact same `name="..."` attribute.',
    },
    'u9l2:2': {
      quickRef: [
        ['<thead> / <tbody>', 'Groups header rows vs data rows', 'Clean semantic structure'],
        ['colspan="N"', 'Spans a cell horizontally across N columns', '<th colspan="2">Summary</th>'],
        ['rowspan="N"', 'Spans a cell vertically across N rows', '<td rowspan="2">G2</td>'],
      ],
      watchOut: 'Always use `<th scope="col">` (or `scope="row"`) for table headings and `<caption>` for the table title — never use HTML `<table>` just to lay out columns on a page (use Flexbox or Grid instead).',
      fillQuestions: [
        { prompt: 'Which attribute merges one table cell horizontally across 3 columns?', codeBefore: '<th ', placeholder: 'colspan="3"', codeAfter: '>Full Term</th>', answer: 'colspan="3"', accepts: ['colspan=3', 'colspan="3"', "colspan='3'"], why: '`colspan` stretches a cell across multiple columns; `rowspan` stretches vertically across rows.' },
      ],
    },
    'u9l2:3': {
      quickRef: [
        ['<video controls>', 'Native video player with play/volume', '<source src="clip.mp4" type="video/mp4">'],
        ['<audio controls>', 'Native audio player', 'Include fallback text inside tag'],
        ['<iframe src="...">', 'Embeds another page cleanly', 'Always add descriptive `title="..."`'],
      ],
      watchOut: 'Never set `autoplay` without `muted` (`<video autoplay muted playsinline>`): modern browsers block unmuted autoplay videos by default, and always add `title="..."` on `<iframe>` for screen readers.',
    },
    'u9l3:0': {
      quickRef: [
        ['External CSS', '`<link rel="stylesheet" href="style.css">`', 'Best for multi-page projects'],
        ['Internal CSS', '`<style>...</style>` inside `<head>`', 'Single-page overrides'],
        ['Inline CSS', '`style="color: red;"` on one element', 'Highest specificity — use sparingly'],
      ],
      watchOut: 'Avoid scattering inline `style="..."` across dozens of tags — updating a brand color becomes painful compared to editing a single `.css` stylesheet.',
      fillQuestions: [
        { prompt: 'Complete the `<link>` relationship value to attach an external CSS file:', codeBefore: '<link rel="', placeholder: 'stylesheet', codeAfter: '" href="style.css">', answer: 'stylesheet', why: '`rel="stylesheet"` tells the browser the linked file contains CSS rules.' },
      ],
    },
    'u9l3:1': {
      quickRef: [
        ['HEX (`#0071e3`)', '6-digit RRGGBB shorthand color', 'Easy to copy from design tools'],
        ['rgba(r, g, b, a)', 'RGB + alpha transparency (`0..1`)', 'rgba(15, 23, 42, 0.8)'],
        ['hsl(h, s%, l%)', 'Hue (`0-360`), Saturation, Lightness', 'Great for color variations'],
      ],
      watchOut: 'Maintain strong text-to-background contrast (at least `4.5:1` for normal body text) in both light and dark themes so students can read comfortably.',
    },
    'u9l3:2': {
      quickRef: [
        ['font-family', 'Ordered fallback font stack', 'font-family: "Cairo", sans-serif;'],
        ['font-size / line-height', 'Text scale & vertical breathing room', 'line-height: 1.6 for body'],
        ['rem vs px', 'Relative to root `<html>` size vs fixed', '1.5rem = 24px (if root 16px)'],
      ],
      watchOut: 'Avoid setting fixed `px` for `line-height` when fonts scale — unitless values like `line-height: 1.6` scale proportionally with any `font-size`.',
    },
    'u9l4:0': {
      quickRef: [
        ['.class', 'Reusable style applied to multiple tags', '.card { padding: 16px; }'],
        ['#id', 'Unique identifier for 1 element (`(0,1,0,0)`)', '#mainHeader { ... }'],
        ['linear-gradient()', 'Smooth color transition background', 'linear-gradient(135deg, #0284c7, #04AA6D)'],
      ],
      watchOut: 'Style with `.classes` rather than `#id` selectors so rules stay easy to reuse and override without specificity battles.',
    },
    'u9l4:1': {
      quickRef: [
        ['display: block', 'Full row width, honors width/height', '<div>, <p>, <section>'],
        ['display: inline-block', 'Sits side-by-side AND honors padding/height', 'Buttons, badges'],
        ['clear: both', 'Drops below floated left/right siblings', 'Prevents footer collapse'],
      ],
      watchOut: '`display: inline` ignores `width`, `height`, and top/bottom `margin` — use `inline-block` or `flex` when building button bars or cards.',
    },
    'u9l4:2': {
      quickRef: [
        ['position: relative', 'Anchor for inner absolute kids + self-offset', 'Keeps space in normal flow'],
        ['position: absolute', 'Pinned to nearest positioned ancestor', 'Dropdowns, corner badges'],
        ['z-index', 'Stacking order (requires non-static position)', 'Navbar z-index: 60'],
      ],
      watchOut: '`z-index` does NOTHING on default `position: static` elements — always set `position: relative` (or `absolute`/`fixed`/`sticky`) first.',
      fillQuestions: [
        { prompt: 'Which CSS property sets vertical stacking order ONLY on positioned elements?', codeBefore: '.badge { position: relative; ', placeholder: 'z-index', codeAfter: ': 10; }', answer: 'z-index', why: '`z-index` controls overlap priority when `position` is not `static`.' },
      ],
    },
    'u9l5:2': {
      quickRef: [
        ['@media (max-width: 768px)', 'Applies styles when viewport <= 768px', 'Desktop-first override'],
        ['@media (min-width: 768px)', 'Applies styles when viewport >= 768px', 'Mobile-first pattern'],
        ['<meta name="viewport">', 'Required for accurate mobile CSS widths', 'width=device-width, initial-scale=1'],
      ],
      watchOut: 'Remember CSS cascade order: with mobile-first `min-width` queries, write small mobile rules FIRST and larger `min-width` breakpoints BELOW them.',
    },

    // ================= UNIT 10: FLEXBOX, GRID & GIT =================
    'u10l1:0': {
      quickRef: [
        ['display: flex', 'Turns container into 1D Flex parent', 'Direct children become flex items'],
        ['Main Axis', 'Direction items flow (`row` or `column`)', 'Controlled by `flex-direction`'],
        ['Cross Axis', 'Perpendicular to Main Axis', 'Aligned by `align-items`'],
      ],
      watchOut: 'Flexbox only controls **direct children** of the flex container — grandchildren inside a nested `<div>` stay normal unless that inner `<div>` also has `display: flex`.',
      fillQuestions: [
        { prompt: 'Enable Flexbox layout on the parent navbar container:', codeBefore: '.navbar { display: ', placeholder: 'flex', codeAfter: '; }', answer: 'flex', why: '`display: flex;` initializes a Flexbox formatting context for all direct children.' },
      ],
    },
    'u10l1:1': {
      quickRef: [
        ['flex-direction', '`row` (horizontal) | `column` (vertical)', 'Swaps Main & Cross axes'],
        ['justify-content', '`flex-start`, `center`, `space-between`, `gap`', 'Distributes space along Main Axis'],
        ['gap: 12px', 'Clean gutter ONLY between items', 'No extra outer margin math'],
      ],
      watchOut: 'When switching `flex-direction: column`, `justify-content` becomes VERTICAL alignment and `align-items` becomes HORIZONTAL alignment!',
    },
    'u10l1:2': {
      quickRef: [
        ['align-items', 'Aligns items across Cross Axis', 'stretch | center | flex-start | flex-end'],
        ['flex-wrap: wrap', 'Allows overflowing items onto new lines', 'Essential on narrow phones'],
        ['align-content', 'Aligns multiple wrapped rows together', 'Only active when `flex-wrap: wrap`'],
      ],
      watchOut: 'Without `flex-wrap: wrap`, 6 wide cards inside one flex row shrink awkwardly or overflow horizontally on `390px` screens.',
    },
    'u10l1:4': {
      quickRef: [
        ['flex-grow', 'How much extra space an item absorbs', 'flex-grow: 1'],
        ['flex-shrink', 'Allow item to shrink when crowded (`0` locks)', 'flex-shrink: 0 for icons'],
        ['flex: 1', 'Shorthand `flex: 1 1 0` for equal columns', 'Ideal for equal nav cards'],
      ],
      watchOut: 'Always put `flex-shrink: 0` on small fixed-size icons or badges inside flex rows so long text siblings never squash them into ovals.',
    },
    'u10l2:1': {
      quickRef: [
        ['Grid Lines', 'Horizontal & vertical numbered dividers (`1..N+1`)', '3 cols have lines 1, 2, 3, 4'],
        ['Grid Track', 'A single row or column strip between 2 lines', 'Sized with `fr`, `px`, `minmax()`'],
        ['Grid Area', 'Rectangular group of 1+ grid cells', 'Named in `grid-template-areas`'],
      ],
      watchOut: 'Counting confusion: a 3-column Grid has **4** vertical grid lines (1 at the left edge, 4 at the far right edge).',
    },
    'u10l2:2': {
      quickRef: [
        ['repeat(3, 1fr)', 'Creates 3 equal flexible fractional columns', 'Better than repeating `1fr 1fr 1fr`'],
        ['fr unit', 'Fraction of remaining available space', 'Adapts automatically with `gap`'],
        ['gap: 16px', 'Spacing between Grid tracks', 'Replaces `grid-gap`'],
      ],
      watchOut: 'Avoid `width: 33.33%` on Grid children when using `1fr` + `gap` — percentage widths collide with gaps and cause horizontal scrollbars.',
      fillQuestions: [
        { prompt: 'Create 4 equal columns cleanly using CSS Grid shorthand:', codeBefore: '.grid { display: grid; grid-template-columns: ', placeholder: 'repeat(4, 1fr)', codeAfter: '; }', answer: 'repeat(4, 1fr)', accepts: ['repeat(4,1fr)', 'repeat(4, 1fr)'], why: '`repeat(4, 1fr)` avoids writing `1fr 1fr 1fr 1fr` and respects container `gap` automatically.' },
      ],
    },
    'u10l2:3': {
      quickRef: [
        ['minmax(220px, 1fr)', 'Track never narrower than 220px, grows to 1fr', 'Prevents squished cards'],
        ['auto-fit', 'Collapses empty extra tracks so items stretch', 'Great for responsive galleries'],
        ['auto-fill', 'Keeps empty tracks reserved on wide rows', 'Consistent grid alignment'],
      ],
      watchOut: 'Use `minmax(min(240px, 100%), 1fr)` if cards might render on ultra-narrow `< 260px` panes so the minimum width never exceeds the container.',
    },
    'u10l3:0': {
      quickRef: [
        ['grid-column: 1 / 3', 'Starts at vertical line 1, ends at line 3', 'Spans 2 columns'],
        ['grid-column: 1 / -1', 'Spans full width regardless of column count', 'Great for hero banners/footers'],
        ['span 2', 'Relative span without counting end line', 'grid-column: span 2'],
      ],
      watchOut: '`grid-column: 1 / -1` only stretches across **explicit** columns defined in `grid-template-columns` (not implicit auto columns).',
    },
    'u10l4:2': {
      quickRef: [
        ['transition', 'Smoothly animates state change (e.g. `:hover`)', 'transition: transform 0.2s ease;'],
        ['@keyframes', 'Multi-step timeline (`0%`, `50%`, `100%`)', 'Runs without hover trigger'],
        ['prefers-reduced-motion', 'Media query disabling motion for sensitive users', 'Accessibility best practice'],
      ],
      watchOut: 'Animate `transform` and `opacity` instead of `width`, `left`, or `top` — GPU compositing keeps animations buttery smooth at 60fps.',
      fillQuestions: [
        { prompt: 'Define a reusable CSS animation keyframe block named `fadeIn`:', codeBefore: '', placeholder: '@keyframes', codeAfter: ' fadeIn { from { opacity: 0; } to { opacity: 1; } }', answer: '@keyframes', why: '`@keyframes <name>` declares animation stops (`from/to` or `0%..100%`).' },
      ],
    },
    'u10l4:4': {
      quickRef: [
        [':root { --accent: ... }', 'Declares global reusable CSS variable', 'Supports dark-mode overrides'],
        ['var(--accent, #0071e3)', 'Reads variable with safe fallback value', 'Works inside any CSS rule'],
      ],
      watchOut: 'CSS Custom Properties are case-sensitive (`--Brand` !== `--brand`) and always start with double hyphens (`--`).',
    },
    'u10l5:2': {
      quickRef: [
        ['git status / add / commit', 'Inspect -> Stage -> Save local snapshot', 'git commit -m "Message"'],
        ['git branch / switch', 'Create & move to isolated feature branch', 'Keeps `main` safe'],
        ['Clone vs Fork', 'Local download vs Remote GitHub account copy', 'PR proposes merging changes'],
      ],
      watchOut: 'Write descriptive commit messages (`Fix mobile navbar overflow`) instead of `update` or `test1`, and never commit node_modules or secret API keys.',
      fillQuestions: [
        { prompt: 'Upload your committed local `main` branch to the remote repository `origin`:', codeBefore: 'git ', placeholder: 'push', codeAfter: ' origin main', answer: 'push', why: '`git push <remote> <branch>` uploads local commits; `git pull` downloads teammate commits.' },
      ],
    },

    // ================= UNIT 11: JAVASCRIPT & DOM =================
    'u11l1:6': {
      quickRef: [
        ['const', 'Block-scoped, cannot reassign reference', 'Default choice for most variables'],
        ['let', 'Block-scoped, can be reassigned (`count++`)', 'Counters, loop indices'],
        ['var', 'Legacy function-scoped — avoid in modern JS', 'Can leak outside `if` blocks'],
      ],
      watchOut: '`const` prevents reassigning the variable (`arr = []`), NOT mutating properties/items inside an object or array (`arr.push("JS")` still works!).',
      fillQuestions: [
        { prompt: 'Declare a constant variable `TAX_RATE` that should never be reassigned:', codeBefore: '', placeholder: 'const', codeAfter: ' TAX_RATE = 0.14;', answer: 'const', why: 'Use `const` whenever a variable reference does not need reassignment; use `let` when it does.' },
      ],
    },
    'u11l1:8': {
      quickRef: [
        ['=== vs ==', 'Strict equality (type + value) vs loose coercion', '`5 === "5"` is `false`'],
        ['!==', 'Strict inequality operator', 'Always prefer over `!=`'],
        ['&& / || / !', 'Logical AND, OR, NOT', 'Used in multi-condition checks'],
      ],
      watchOut: 'Two classic JS bugs: writing `=` (assignment) instead of `===` inside `if (...)`, and relying on `==` where `0 == ""` evaluates to `true`.',
      fillQuestions: [
        { prompt: 'Use strict equality so `"5"` and `5` are NOT considered equal:', codeBefore: 'if (input ', placeholder: '===', codeAfter: ' 5) { ... }', answer: '===', why: '`===` compares both value AND data type, avoiding silent type coercion bugs.' },
      ],
    },
    'u11l2:0': {
      quickRef: [
        ['if / else if / else', 'Evaluates conditions top-to-bottom', 'First truthy branch runs'],
        ['Truthy / Falsy', 'Falsy: `false, 0, "", null, undefined, NaN`', 'Everything else is truthy'],
      ],
      watchOut: 'Order range checks from most specific/highest threshold downward (`score >= 90` before `score >= 50`), otherwise `score = 95` hits `>= 50` first!',
    },
    'u11l2:4': {
      quickRef: [
        ['for (let i=0; i<n; i++)', 'Fixed-count loop with index `i`', 'Classic counter loop'],
        ['break', 'Exits the entire loop immediately', 'Stops searching once found'],
        ['continue', 'Skips current iteration and moves to next', 'Skips invalid items cleanly'],
      ],
      watchOut: 'Check your `while` / `for` exit condition carefully (`i++`) — forgetting to update the loop variable creates an infinite loop that freezes the browser tab.',
    },
    'u11l2:5': {
      quickRef: [
        ['function name(a, b) {}', 'Hoisted reusable function declaration', 'Ends execution on `return`'],
        ['(a, b) => a + b', 'Concise ES6 arrow function expression', 'Implicit return when single expr'],
        ['Parameters vs Arguments', 'Placeholders in definition vs passed values', 'greet(name) vs greet("Sara")'],
      ],
      watchOut: '`console.log()` only prints for developers and returns `undefined` — functions must `return` a value if another calculation needs the result!',
      fillQuestions: [
        { prompt: 'Return the product of `a` and `b` from the function:', codeBefore: 'function multiply(a, b) {\n  ', placeholder: 'return', codeAfter: ' a * b;\n}', answer: 'return', why: '`return` sends the computed value back to the caller and ends the function immediately.' },
      ],
    },
    'u11l3:1': {
      quickRef: [
        ['push() / pop()', 'Add / remove item at the END of array', 'Fast & mutates array'],
        ['unshift() / shift()', 'Add / remove item at index `0` (START)', 'Shifts all other indices'],
        ['splice(idx, del, ...items)', 'Remove or insert anywhere in place', 'arr.splice(1, 1)'],
      ],
      watchOut: 'Watch out: `splice()` mutates the original array directly, whereas `slice()` and `concat()` return a brand-new copy without changing the original.',
    },
    'u11l3:2': {
      quickRef: [
        ['obj.key / obj["key"]', 'Read or update an object property', 'Bracket notation accepts variables'],
        ['JSON.stringify(obj)', 'Converts JS object into a JSON string', 'For `localStorage` & APIs'],
        ['JSON.parse(str)', 'Parses valid JSON string back into JS object', 'Keys in JSON must use `"quotes"`'],
      ],
      watchOut: 'Valid JSON strictly requires double quotes (`"name": "Ali"`), no trailing commas, and no comments or functions.',
      fillQuestions: [
        { prompt: 'Convert a JSON text string `raw` back into a live JavaScript object:', codeBefore: 'const user = JSON.', placeholder: 'parse', codeAfter: '(raw);', answer: 'parse', why: '`JSON.parse(str)` turns JSON text into a JS object/array; `JSON.stringify(obj)` does the reverse.' },
      ],
    },
    'u11l4:0': {
      quickRef: [
        ['querySelector(css)', 'Returns FIRST matching Element (or `null`)', 'document.querySelector(".card")'],
        ['querySelectorAll(css)', 'Returns static `NodeList` of ALL matches', 'Can loop with `.forEach()`'],
        ['getElementById(id)', 'Fastest lookup by exact ID without `#`', 'document.getElementById("btn")'],
      ],
      watchOut: 'Include `#` or `.` inside `querySelector("#btn")` / `querySelector(".card")`, whereas `getElementById("btn")` takes the plain ID string WITHOUT `#`.',
      fillQuestions: [
        { prompt: 'Select the first element matching class `.alert-box` using modern DOM API:', codeBefore: 'const box = document.', placeholder: 'querySelector', codeAfter: '(".alert-box");', answer: 'querySelector', why: '`querySelector()` accepts any CSS selector and returns the first match or `null`.' },
      ],
    },
    'u11l4:5': {
      quickRef: [
        ['addEventListener(type, fn)', 'Attaches multiple safe listeners cleanly', 'click, input, submit, keydown'],
        ['e.preventDefault()', 'Stops default browser behavior (form reload)', 'Essential on `<form>` submit'],
        ['e.stopPropagation()', 'Stops event from bubbling up to parents', 'Prevents double parent triggers'],
      ],
      watchOut: 'Always pass the function reference (`btn.addEventListener("click", handleSave)`) rather than calling it immediately (`handleSave()`).',
    },
    'u11l5:2': {
      quickRef: [
        ['.map(x => ...)', 'Transforms each item -> same-length new array', '[1,2].map(n => n*2) -> [2,4]'],
        ['.filter(x => cond)', 'Keeps only items matching boolean condition', 'Returns shorter/equal array'],
        ['.reduce((acc, x) => ..., init)', 'Combines all items into 1 single value', 'Sum prices -> total number'],
      ],
      watchOut: '`map()`, `filter()`, and `reduce()` do NOT mutate the original array — remember to store the returned result in a `const` variable!',
      fillQuestions: [
        { prompt: 'Keep only scores `>= 50` using the non-mutating array method:', codeBefore: 'const passed = scores.', placeholder: 'filter', codeAfter: '(s => s >= 50);', answer: 'filter', why: '`Array.prototype.filter()` returns a new array containing only elements where the callback returns truthy.' },
      ],
    },
    'u11l5:4': {
      quickRef: [
        ['class Name { constructor(){} }', 'Blueprint defining properties & methods', 'Class names start Capitalized'],
        ['new Student("Omar")', 'Creates a fresh instance from blueprint', '`this` refers to new instance'],
        ['extends / super()', 'Subclass inherits & extends parent class', 'Call `super()` before `this`'],
      ],
      watchOut: 'In a child class with `extends`, forgetting to call `super(...)` inside `constructor()` before referencing `this` throws a `ReferenceError`.',
    },

    // ================= UNIT 12: BOOTSTRAP 5 =================
    'u12l1:2': {
      quickRef: [
        ['Library (e.g. jQuery / utilities)', 'YOU call specific helper functions when needed', 'Your code stays in control'],
        ['Framework (e.g. Bootstrap)', 'Provides full layout grid & conventions', 'Structure follows its classes'],
      ],
      watchOut: 'Don’t blindly override Bootstrap component padding/margins with `!important` hacks — check Bootstrap utility classes (`p-3`, `mt-2`, `g-3`) first.',
    },
    'u12l1:4': {
      quickRef: [
        ['xs (<576px) / sm (>=576px)', 'Phones -> Small portrait tablets', 'Default classes apply mobile-up'],
        ['md (>=768px) / lg (>=992px)', 'Tablets -> Standard laptops', '.col-md-6, .col-lg-4'],
        ['xl (>=1200px) / xxl (>=1400px)', 'Desktop monitors -> Wide screens', 'Bootstrap 5 added `xxl`'],
      ],
      watchOut: 'Bootstrap 5 is **mobile-first**: writing `.col-md-6` alone makes columns stack 100% wide on phones (`<768px`) automatically without needing `.col-12`!',
    },
    'u12l2:0': {
      quickRef: [
        ['.container', 'Centered with responsive fixed `max-width`', 'Great for readable articles & grids'],
        ['.container-fluid', 'Always `width: 100%` across every viewport', 'Great for full-width dashboards'],
        ['.container-{bp}', '100% wide below breakpoint `bp`, fixed above', '.container-md'],
      ],
      watchOut: 'Always wrap `.row` inside a `.container` or `.container-fluid` — `.row` has negative horizontal margins designed to cancel `.container` padding!',
      fillQuestions: [
        { prompt: 'Make a full-bleed 100%-width Bootstrap container across all viewport sizes:', codeBefore: '<div class="', placeholder: 'container-fluid', codeAfter: '">...</div>', answer: 'container-fluid', why: '`.container-fluid` spans `width: 100%` at every breakpoint.' },
      ],
    },
    'u12l2:1': {
      quickRef: [
        ['.row', 'Flexbox wrapper holding 12-column tracks', 'Use `g-3` for clean gutters'],
        ['.col-md-4', '4 of 12 columns (>=768px) -> 3 per row', '12 / 4 = 3 columns'],
        ['.col-lg-3', '3 of 12 columns (>=992px) -> 4 per row', 'Auto-wraps if sum > 12'],
      ],
      watchOut: 'Never place `.col-*` elements directly inside `.container` without `.row` between them, and never put custom horizontal margin on `.col-*` directly.',
      fillQuestions: [
        { prompt: 'Create 2 equal side-by-side columns on medium (`md >= 768px`) screens and wider:', codeBefore: '<div class="row"><div class="', placeholder: 'col-md-6', codeAfter: '">Left</div><div class="col-md-6">Right</div></div>', answer: 'col-md-6', why: 'Because Bootstrap has 12 columns per `.row`, `12 / 2 = 6` -> `.col-md-6`.' },
      ],
    },
    'u12l3:2': {
      quickRef: [
        ['.form-label + .form-control', 'Styled label + full-width input/select box', '<input class="form-control">'],
        ['.form-select', 'Bootstrap-styled dropdown `<select>`', 'Clean custom arrow'],
        ['.form-check-input', 'Checkboxes, radios, and `.form-switch`', 'Pair with `.form-check-label`'],
      ],
      watchOut: 'Always link every `.form-label` to its `.form-control` via matching `for="..."` and `id="..."` attributes for accessibility and larger click targets.',
    },
    'u12l3:4': {
      quickRef: [
        ['.card > .card-body', 'Structured border container + internal padding', 'Supports `.card-header` / `.card-footer`'],
        ['.img-fluid', 'Applies `max-width: 100%; height: auto;`', 'Prevents image horizontal overflow'],
        ['.card-img-top', 'Rounds top image corners inside `.card`', 'Clean blog/product card hero'],
      ],
      watchOut: 'Without `.img-fluid` (or `max-width: 100%`), large high-resolution photos burst past `.col-*` and `.card` edges on mobile screens.',
      fillQuestions: [
        { prompt: 'Make a card photo scale cleanly to its parent width without stretching height:', codeBefore: '<img src="lab.jpg" class="', placeholder: 'img-fluid', codeAfter: '" alt="Lab">', answer: 'img-fluid', why: '`.img-fluid` sets `max-width: 100%; height: auto;` in Bootstrap 5.' },
      ],
    },
    'u12l3:5': {
      quickRef: [
        ['.navbar.navbar-expand-lg', 'Responsive header collapsing on `<992px`', 'Needs `.navbar-toggler` + `.collapse`'],
        ['.alert.alert-success', 'Contextual feedback banner', 'Add `.alert-dismissible` to close'],
        ['.badge.text-bg-primary', 'Compact status/counter pill in BS 5.3+', 'High contrast foreground/bg'],
      ],
      watchOut: 'On `.navbar-toggler`, always check that `data-bs-target` matches the exact `#id` of `.navbar-collapse`, otherwise the mobile hamburger button does nothing!',
    },
    'u12l4:0': {
      quickRef: [
        ['bootstrap.bundle.min.js', 'Includes Bootstrap JS + Popper.js', 'No jQuery in Bootstrap 5!'],
        ['data-bs-toggle', 'Defines behavior (`modal`, `collapse`, `dropdown`)', 'Notice `-bs-` infix in BS5'],
        ['data-bs-target', 'CSS selector (`#id`) of controlled element', 'Replaces BS4 `data-target`'],
      ],
      watchOut: 'Old Bootstrap 4 tutorials use `data-toggle` and `data-target` — in Bootstrap 5 you MUST write `data-bs-toggle` and `data-bs-target`!',
      fillQuestions: [
        { prompt: 'Fix the Bootstrap 5 attribute name that triggers a modal or collapse component:', codeBefore: '<button ', placeholder: 'data-bs-toggle', codeAfter: '="modal" data-bs-target="#info">Open</button>', answer: 'data-bs-toggle', why: 'Bootstrap 5 namespaced all Data API attributes with `-bs-` (`data-bs-toggle`, `data-bs-target`, `data-bs-dismiss`).' },
      ],
    },
    'u12l4:3': {
      quickRef: [
        ['.accordion > .accordion-item', 'Stacked collapsible Q&A panels', 'Uses `data-bs-toggle="collapse"`'],
        ['data-bs-parent="#accId"', 'Auto-closes other open accordion panels', 'Omit to allow multiple open'],
      ],
      watchOut: 'Each `.accordion-collapse` needs a unique `id`, and its header button `data-bs-target="#thatId"` + `aria-controls="thatId"` must match cleanly.',
    },
    'u12l4:4': {
      quickRef: [
        ['.carousel.slide', 'Slideshow wrapper (`data-bs-ride="carousel"`)', 'Needs unique `#id`'],
        ['.carousel-item.active', 'Marks ONE visible starting slide', 'Only 1 item starts `.active`'],
        ['data-bs-slide="prev/next"', 'Prev/Next arrow button controls', 'Linked via `data-bs-target="#id"`'],
      ],
      watchOut: 'If you forget `.active` on the very first `.carousel-item`, the entire carousel renders blank with zero visible slides!',
      fillQuestions: [
        { prompt: 'Which class MUST be on exactly one `.carousel-item` so the carousel shows an initial slide?', codeBefore: '<div class="carousel-item ', placeholder: 'active', codeAfter: '">...</div>', answer: 'active', why: 'Bootstrap hides `.carousel-item` elements by default until `.active` marks the visible slide.' },
      ],
    },
  };

  function buildWrongHint(q, optIdx) {
    if (q.hintByOption && q.hintByOption[optIdx]) return q.hintByOption[optIdx];
    const picked = String(q.options[optIdx] || '').replace(/`/g, '');
    return `Choice "${picked}" is not right here — ${q.hint || q.why}`;
  }

  function applyTopicEnrichments(units) {
    if (!Array.isArray(units)) return;
    units.forEach(u => {
      (u.lessons || []).forEach(l => {
        (l.topics || []).forEach((tp, ti) => {
          const key = `${l.id}:${ti}`;
          const ex = TOPIC_EXTRAS[key];
          if (ex) {
            if (ex.quickRef && !tp.quickRef) tp.quickRef = ex.quickRef;
            if (ex.watchOut && !tp.watchOut) tp.watchOut = ex.watchOut;
            if (ex.fillQuestions && !tp.fillQuestions) tp.fillQuestions = ex.fillQuestions;
          }
          // Populate option-specific wrong-answer hints cleanly for every MCQ if missing or empty
          [...(tp.theoryQuestions || []), ...(tp.practicalQuestions || [])].forEach(q => {
            if ((!q.hintByOption || !q.hintByOption.length) && Array.isArray(q.options)) {
              q.hintByOption = q.options.map((_, oi) => (oi === q.answer ? '' : buildWrongHint(q, oi)));
            }
          });
        });
      });
    });
  }

  window.CurriculumExtras = {
    apply: applyTopicEnrichments,
  };
})();
