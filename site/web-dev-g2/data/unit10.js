window.UNIT_10 = {
  id: 'unit10',
  number: 10,
  title: 'CSS3 Layout, Animation & Web Hosting',
  color: '#86c9e8',
  description: 'Master 1D layouts with Flexbox, 2D layouts with CSS Grid, line placement and template areas, interactive pseudo-classes, transitions, @keyframes animations, transforms, CSS variables, combinators, and deploying a styled blog website to GitHub Pages.',
  lessons: [
    {
      id: 'u10l1',
      lessonNumber: 1,
      chapterNumber: 6,
      title: 'Introducing Flexbox',
      summary: 'Flexbox axes, display: flex vs inline-flex, flex-direction, justify-content, align-items, flex-wrap, and child sizing.',
      filmHref: 'ch06/',
      topics: [
        {
          title: '1. What is Flexbox & Architecture (Axes & Display)',
          explanation: 'Flexbox is a one-dimensional CSS layout model designed to align and distribute space among items in a container without fragile floats or manual positioning. Setting `display: flex` or `display: inline-flex` on a parent turns its direct children into flex items arranged along two perpendicular axes: the Main Axis and the Cross Axis.',
          analogy: 'Think of beads strung along a straight wire: the wire is your Main Axis (`main-start` to `main-end`), and the vertical space above and below the wire is your Cross Axis (`cross-start` to `cross-end`).',
          points: [
            '`Flex Container`: The parent element with `display: flex` (block-level, full width) or `display: inline-flex` (inline-level, shrinks to content).',
            '`Flex Items`: The immediate direct children inside the flex container.',
            '`Main Axis`: Primary direction items flow (`main-start` → `main-end`), controlled by `flex-direction`.',
            '`Cross Axis`: Always perpendicular to the Main Axis (`cross-start` → `cross-end`).',
            '`Main-Size` & `Cross-Size`: Width or height along the respective axis.',
          ],
          syntax: '.main { display: flex; }  /* or display: inline-flex; */',
          code: {
            html: '<div class="main">\n  <div class="box">Item 1</div>\n  <div class="box">Item 2</div>\n  <div class="box">Item 3</div>\n</div>',
            css: '.main {\n  padding: 12px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n  border-radius: 10px;\n  /* Try adding display: flex; and gap: 10px; */\n}\n.box {\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 16px 22px;\n  border-radius: 8px;\n  font-weight: 700;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · Create a Flex Container',
            prompt: 'Turn `.main` into a flex container and add a `12px` gap between its direct children.',
            tasks: ['Set `display: flex` on `.main`', 'Add `gap: 12px` for clean spacing'],
            checks: ['display: flex', 'gap >= 10px'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.main');
              if (!el) return { ok: false, checks: [false, false], msg: 'Missing .main element.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.display === 'flex' || cs.display === 'inline-flex';
              const c2 = parseFloat(cs.columnGap) >= 10 || parseFloat(cs.gap) >= 10;
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Great! Your items now sit side-by-side in a Flex Container.' : 'Add display: flex; and gap: 12px; inside .main.' };
            },
            hint: 'Inside `.main { ... }` add `display: flex;` and `gap: 12px;`.',
            solution: { css: '.main {\n  display: flex;\n  gap: 12px;\n  padding: 12px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n  border-radius: 10px;\n}\n.box {\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 16px 22px;\n  border-radius: 8px;\n  font-weight: 700;\n}' },
          },
          theoryQuestions: [
            {
              q: 'What is the main difference between `display: flex` and `display: inline-flex`?',
              options: [
                '`display: flex` creates a block-level container (full width), while `inline-flex` creates an inline-level container',
                '`inline-flex` hides child items',
                '`display: flex` stacks items vertically by default',
              ],
              answer: 0,
              why: 'Both create flex containers, but `flex` behaves like a block element and `inline-flex` shrinks to fit its content inline.',
              hint: 'Think of block vs inline element width behavior.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If a flex container has a `<div class="box">` that holds a `<span>`, which element is the Flex Item?',
              options: ['Only `.box` (the immediate child of the flex container)', 'Only the `<span>` inside `.box`', 'The parent container itself'],
              answer: 0,
              why: 'Only immediate (direct) children of a flex container become flex items.',
            },
          ],
        },
        {
          title: '2. Parent Properties: flex-direction & justify-content',
          explanation: '`flex-direction` chooses which way the Main Axis points (`row`, `row-reverse`, `column`, or `column-reverse`). Once the Main Axis is set, `justify-content` distributes items along that Main Axis.',
          points: [
            '`flex-direction: row` (default): Left to right; `row-reverse`: Right to left.',
            '`flex-direction: column`: Top to bottom (Main Axis becomes vertical); `column-reverse`: Bottom to top.',
            '`justify-content` values: `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`.',
            'When `flex-direction` is `column`, `justify-content` distributes items vertically along the vertical Main Axis.',
          ],
          syntax: '.main {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n}',
          code: {
            html: '<div class="main">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n</div>',
            css: '.main {\n  display: flex;\n  flex-direction: row;\n  justify-content: flex-start;\n  height: 180px;\n  padding: 12px;\n  background: #ede9fe;\n  border-radius: 10px;\n}\n.box {\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 18px 24px;\n  border-radius: 8px;\n  font-weight: 700;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · Main-Axis Distribution',
            prompt: 'Spread the three boxes evenly across the row using `justify-content: space-between;` (or try `column` + `center`).',
            tasks: ['Keep `display: flex` and `flex-direction: row`', 'Set `justify-content: space-between`'],
            checks: ['flex-direction: row', 'justify-content: space-between'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.main');
              if (!el) return { ok: false, checks: [false, false], msg: 'Missing .main.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.flexDirection === 'row';
              const c2 = cs.justifyContent === 'space-between';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Awesome! Extra space now sits cleanly between the items.' : 'Set justify-content: space-between; on .main.' };
            },
            hint: 'Change `justify-content: flex-start;` to `justify-content: space-between;`.',
            solution: { css: '.main {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  height: 180px;\n  padding: 12px;\n  background: #ede9fe;\n  border-radius: 10px;\n}\n.box {\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 18px 24px;\n  border-radius: 8px;\n  font-weight: 700;\n}' },
          },
          theoryQuestions: [
            {
              q: 'When `flex-direction: column` is set, which axis does `justify-content` control?',
              options: ['The vertical Main Axis', 'The horizontal Cross Axis', 'Neither axis'],
              answer: 0,
              why: '`justify-content` always works along the Main Axis, which becomes vertical when `flex-direction: column` is active.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which `justify-content` value puts the first item at the left edge, the last item at the right edge, and equal gaps between items?',
              options: ['`space-between`', '`space-around`', '`center`'],
              answer: 0,
              why: '`space-between` pushes outer items to the edges and divides the remaining space evenly between items.',
            },
          ],
        },
        {
          title: '3. Parent Properties: align-items, flex-wrap & align-content',
          explanation: '`align-items` aligns flex items along the Cross Axis (`stretch` by default, `flex-start`, `flex-end`, `center`, or `baseline`). When items exceed the container width, `flex-wrap: wrap` lets them flow onto multiple lines, and `align-content` aligns those wrapped lines together.',
          points: [
            '`align-items`: Cross-Axis alignment (`stretch` default, `flex-start`, `flex-end`, `center`, `baseline`).',
            '`flex-wrap`: `nowrap` (default — single line, may overflow), `wrap` (multi-line), `wrap-reverse`.',
            '`align-content`: Aligns multiple wrapped lines along the Cross Axis (only takes effect when `flex-wrap: wrap` creates 2+ lines).',
          ],
          syntax: '.main {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  align-content: center;\n  gap: 10px;\n}',
          code: {
            html: '<div class="main">\n  <div class="box">Box 1</div>\n  <div class="box">Box 2</div>\n  <div class="box">Box 3</div>\n  <div class="box">Box 4</div>\n  <div class="box">Box 5</div>\n</div>',
            css: '.main {\n  display: flex;\n  gap: 10px;\n  height: 220px;\n  padding: 12px;\n  background: #ede9fe;\n  border-radius: 10px;\n  /* Add flex-wrap: wrap; align-items: center; align-content: center; */\n}\n.box {\n  width: 120px;\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 14px;\n  text-align: center;\n  border-radius: 8px;\n  font-weight: 700;\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Wrapping & Cross-Axis Alignment',
            prompt: 'Enable multi-line wrapping with `flex-wrap: wrap;`, center items with `align-items: center;`, and center the wrapped lines with `align-content: center;`.',
            tasks: ['Set `flex-wrap: wrap`', 'Set `align-items: center`', 'Set `align-content: center`'],
            checks: ['flex-wrap: wrap', 'align-items: center', 'align-content: center'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.main');
              if (!el) return { ok: false, checks: [false, false, false], msg: 'Missing .main.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.flexWrap === 'wrap';
              const c2 = cs.alignItems === 'center';
              const c3 = cs.alignContent === 'center';
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Nice! Switch to Mobile preview to see items wrap smoothly.' : 'Add flex-wrap: wrap, align-items: center, and align-content: center.' };
            },
            hint: 'Add `flex-wrap: wrap; align-items: center; align-content: center;` inside `.main`.',
            solution: { css: '.main {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  align-content: center;\n  gap: 10px;\n  height: 220px;\n  padding: 12px;\n  background: #ede9fe;\n  border-radius: 10px;\n}\n.box {\n  width: 120px;\n  background: #bfdbfe;\n  border: 1px solid #3b82f6;\n  padding: 14px;\n  text-align: center;\n  border-radius: 8px;\n  font-weight: 700;\n}' },
          },
          theoryQuestions: [
            {
              q: 'What is the default value of `align-items` on a new flex container?',
              options: ['`stretch`', '`center`', '`flex-start`'],
              answer: 0,
              why: 'By default, `align-items: stretch` stretches flex items across the Cross Axis unless they have a fixed size.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If 6 wide boxes overflow past the right edge of a narrow flex container, which property fixes it?',
              options: ['`flex-wrap: wrap;`', '`flex-wrap: nowrap;`', '`order: 0;`'],
              answer: 0,
              why: '`flex-wrap: wrap;` allows overflowing items to wrap onto new lines cleanly.',
            },
          ],
        },
        {
          title: '4. Child Properties: align-self & order',
          explanation: 'Child properties apply directly to individual flex items. `align-self` overrides the parent\'s `align-items` for just one item, while `order` changes the visual position of an item without editing HTML.',
          points: [
            '`align-self`: Values are `auto`, `flex-start`, `flex-end`, `center`, `baseline`, `stretch`.',
            '`order`: Default is `0`. Lower numbers (including negatives like `-1`) appear first.',
            '`order` only changes visual rendering order—the actual HTML DOM order stays untouched.',
          ],
          syntax: '.box1 { align-self: flex-end; }\n.box3 { order: -1; }',
          code: {
            html: '<div class="main">\n  <div class="box box1">Box 1</div>\n  <div class="box box2">Box 2</div>\n  <div class="box box3">Box 3 (First!)</div>\n</div>',
            css: '.main {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  height: 180px;\n  padding: 12px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; border-radius: 8px; font-weight: 700; }\n.box1 { /* align-self: flex-end; */ }\n.box3 { /* order: -1; */ }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 4 Practical · Override One Item',
            prompt: 'Move `.box1` to the bottom using `align-self: flex-end;` and move `.box3` to the very front using `order: -1;`.',
            tasks: ['Give `.box1` `align-self: flex-end`', 'Give `.box3` `order: -1`'],
            checks: ['.box1 align-self: flex-end', '.box3 order: -1'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const b1 = doc.querySelector('.box1');
              const b3 = doc.querySelector('.box3');
              if (!b1 || !b3) return { ok: false, checks: [false, false], msg: 'Missing boxes.' };
              const c1 = ['flex-end', 'end', 'flow-end'].includes(win.getComputedStyle(b1).alignSelf);
              const c2 = win.getComputedStyle(b3).order === '-1';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Box 3 jumped to first and Box 1 dropped to the bottom!' : 'Check align-self on .box1 and order on .box3.' };
            },
            hint: 'Set `.box1 { align-self: flex-end; }` and `.box3 { order: -1; }`.',
            solution: { css: '.main {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  height: 180px;\n  padding: 12px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; border-radius: 8px; font-weight: 700; }\n.box1 { align-self: flex-end; }\n.box3 { order: -1; }' },
          },
          theoryQuestions: [
            {
              q: 'Does setting `order: -1` rewrite the HTML DOM structure?',
              options: ['No, it only changes the visual order on screen', 'Yes, it moves the HTML tag in the DOM'],
              answer: 0,
              why: 'CSS `order` only affects visual display; screen readers and HTML DOM order remain unchanged.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Three boxes have `order: 2`, `order: 0` (default), and `order: -1`. Which one renders first?',
              options: ['The box with `order: -1`', 'The box with `order: 0`', 'The box with `order: 2`'],
              answer: 0,
              why: 'Lower `order` numbers always appear first, so `-1` comes before `0` and `2`.',
            },
          ],
        },
        {
          title: '5. Child Sizing: flex-grow, flex-basis, flex-shrink & flex',
          explanation: 'Flexbox controls how individual items expand, start, and shrink inside remaining space. `flex-grow` shares extra space proportionally, `flex-basis` sets the starting size before distribution, and `flex-shrink: 0` stops an item from squishing below its basis.',
          points: [
            '`flex-grow` (default `0`): Ratio of extra free space an item absorbs (`1`, `2`, `4`).',
            '`flex-basis` (default `auto`): Initial size before free space is distributed (e.g. `200px`).',
            '`flex-shrink` (default `1`): Controls shrinking when tight; `0` locks size against shrinking.',
            'Shorthand `flex: grow shrink basis;` — e.g. `flex: 2 0 200px;`.',
          ],
          syntax: '.box1 { flex-grow: 2; }\n.box2 { flex: 1 0 180px; }',
          code: {
            html: '<div class="main">\n  <div class="box box1">Grow 2</div>\n  <div class="box box2">No Shrink (180px)</div>\n</div>',
            css: '.main { display: flex; gap: 10px; padding: 12px; background: #ede9fe; }\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; border-radius: 8px; font-weight: 700; }\n.box1 { /* flex-grow: 2; */ }\n.box2 { /* flex-basis: 180px; flex-shrink: 0; */ }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 5 Practical · Flexible Item Sizing',
            prompt: 'Give `.box1` `flex-grow: 2;` and lock `.box2` at `flex-basis: 180px; flex-shrink: 0;`.',
            tasks: ['Set `flex-grow: 2` on `.box1`', 'Set `flex-basis: 180px` and `flex-shrink: 0` on `.box2`'],
            checks: ['.box1 flex-grow: 2', '.box2 flex-basis: 180px', '.box2 flex-shrink: 0'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const b1 = doc.querySelector('.box1');
              const b2 = doc.querySelector('.box2');
              if (!b1 || !b2) return { ok: false, checks: [false, false, false], msg: 'Missing boxes.' };
              const s1 = win.getComputedStyle(b1);
              const s2 = win.getComputedStyle(b2);
              const c1 = s1.flexGrow === '2';
              const c2 = s2.flexBasis === '180px';
              const c3 = s2.flexShrink === '0';
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Perfect! Box 1 grows into extra space while Box 2 refuses to shrink below 180px.' : 'Check flex-grow on .box1 and flex-basis / flex-shrink on .box2.' };
            },
            hint: 'Write `.box1 { flex-grow: 2; }` and `.box2 { flex-basis: 180px; flex-shrink: 0; }`.',
            solution: { css: '.main { display: flex; gap: 10px; padding: 12px; background: #ede9fe; }\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; border-radius: 8px; font-weight: 700; }\n.box1 { flex-grow: 2; }\n.box2 { flex-basis: 180px; flex-shrink: 0; }' },
          },
          theoryQuestions: [
            {
              q: 'Which setting prevents a flex item from shrinking smaller than its `flex-basis`?',
              options: ['`flex-shrink: 0;`', '`flex-grow: 0;`', '`flex-wrap: nowrap;`'],
              answer: 0,
              why: '`flex-shrink` defaults to `1`; setting it to `0` disables shrinking.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `.box2 { flex: 2 0 200px; }`, what does each number represent?',
              options: ['`flex-grow: 2`, `flex-shrink: 0`, `flex-basis: 200px`', '`order: 2`, `gap: 0`, `width: 200px`'],
              answer: 0,
              why: 'The `flex` shorthand follows the exact order: `grow shrink basis`.',
            },
          ],
        },
      ],
    },

    {
      id: 'u10l2',
      lessonNumber: 2,
      chapterNumber: 7,
      title: 'CSS Grid Fundamentals',
      summary: '2D layouts vs floats, display: grid vs inline-grid, anatomy, grid-template-columns, rows, gaps, and alignment.',
      filmHref: 'ch07/',
      topics: [
        {
          title: '1. What is CSS Grid, Float Fixes & display: grid vs inline-grid',
          explanation: 'CSS Grid is a two-dimensional (2D) layout system that controls both columns and rows simultaneously—unlike Flexbox, which is primarily 1D. It replaces old float-based hacks with clean, predictable containers created via `display: grid` or `display: inline-grid`.',
          analogy: 'Flexbox is like arranging books on a single shelf; CSS Grid is like designing a whole bookshelf with both horizontal shelves (rows) and vertical dividers (columns).',
          points: [
            'Solves float problems: No more clearfix hacks, no collapsing parent elements, no unexpected wrapping, and exact item placement.',
            '`display: grid`: Creates a block-level grid container (takes 100% available width).',
            '`display: inline-grid`: Creates an inline-level grid container (takes only the width its content needs).',
          ],
          syntax: '.grid { display: grid; }\n.inline { display: inline-grid; }',
          code: {
            html: '<div class="grid">\n  <div class="box">A</div>\n  <div class="box">B</div>\n  <div class="box">C</div>\n</div>\n<p>Notice how inline-grid sits inline!</p>',
            css: '.grid {\n  grid-template-columns: 100px 100px 100px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n  /* Try display: grid; vs display: inline-grid; */\n}\n.box { background: #bfdbfe; padding: 14px; text-align: center; border-radius: 6px; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · Inline-Grid Container',
            prompt: 'Set `display: inline-grid;` on `.grid` and watch it shrink tightly to its 300px columns.',
            tasks: ['Set `display: inline-grid` on `.grid`'],
            checks: ['display: inline-grid'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.grid');
              const ok = !!el && win.getComputedStyle(el).display === 'inline-grid';
              return { ok, checks: [ok], msg: ok ? 'Awesome! Notice the purple container hugs the 3 columns instead of stretching full width.' : 'Add display: inline-grid; to .grid.' };
            },
            hint: 'Add `display: inline-grid;` inside `.grid`.',
            solution: { css: '.grid {\n  display: inline-grid;\n  grid-template-columns: 100px 100px 100px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n}\n.box { background: #bfdbfe; padding: 14px; text-align: center; border-radius: 6px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'What is a primary advantage of CSS Grid over old float-based layouts?',
              options: ['It eliminates clearfix hacks and collapsing parent containers', 'It only works inside tables', 'It requires JavaScript'],
              answer: 0,
              why: 'CSS Grid natively manages 2D rows and columns without float collapse or clearfix workarounds.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which property creates an inline-level grid container that only takes the width of its tracks?',
              options: ['`display: inline-grid;`', '`display: grid;`', '`display: inline-flex;`'],
              answer: 0,
              why: '`display: inline-grid` behaves inline while arranging its children in a 2D grid.',
            },
          ],
        },
        {
          title: '2. CSS Grid Anatomy (Lines, Tracks, Cells, Areas & Axes)',
          explanation: 'Every CSS Grid shares clear structural terminology: Grid Lines divide rows and columns, Grid Tracks sit between adjacent lines, Grid Cells are single boxes, Grid Areas combine multiple cells, and everything sits along the Inline and Block axes.',
          points: [
            '`Grid Lines`: Horizontal row lines and vertical column lines forming boundaries (numbered starting from `1`).',
            '`Grid Track`: The space between two adjacent lines—a vertical `Column Track` or horizontal `Row Track`.',
            '`Grid Cell`: A single unit where one column track and one row track intersect.',
            '`Grid Area`: A rectangular group of multiple grid cells combined together.',
            '`Inline Axis`: Horizontal direction (left to right in LTR). `Block Axis`: Vertical direction (top to bottom).',
          ],
          syntax: 'Inline Axis (left → right)  |  Block Axis (top → bottom)\nGrid Lines (1, 2, 3...) surround Grid Tracks (Columns & Rows)',
          code: {
            html: '<div class="grid">\n  <div class="box">Cell 1</div>\n  <div class="box">Cell 2</div>\n  <div class="box">Cell 3</div>\n  <div class="box">Cell 4</div>\n</div>',
            css: '.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-rows: 80px 80px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 2px dashed #3b82f6; display: grid; place-items: center; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · 2x2 Grid Cells',
            prompt: 'Verify how 2 column tracks and 2 row tracks intersect into 4 cells—try adding a 3rd column `1fr` and 2 more boxes in HTML!',
            tasks: ['Change `grid-template-columns` to `1fr 1fr 1fr`', 'Ensure `.grid` uses `display: grid`'],
            checks: ['display: grid', '3 column tracks'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.grid');
              if (!el) return { ok: false, checks: [false, false], msg: 'Missing .grid.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.display === 'grid';
              const c2 = cs.gridTemplateColumns.trim().split(/\s+/).length === 3;
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Nice! 3 column tracks now form 3 cells per row.' : 'Update grid-template-columns to 1fr 1fr 1fr.' };
            },
            hint: 'Set `grid-template-columns: 1fr 1fr 1fr;` in `.grid`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-template-rows: 80px 80px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 2px dashed #3b82f6; display: grid; place-items: center; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'What does the term "Grid Tracks" refer to?',
              options: ['Both grid columns and grid rows (spaces between adjacent grid lines)', 'Only horizontal rows', 'Only the gaps between boxes'],
              answer: 0,
              why: 'Grid tracks are the spaces between two adjacent grid lines—either column tracks or row tracks.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In CSS Grid, which direction does the Inline Axis run?',
              options: ['Horizontally (left to right)', 'Vertically (top to bottom)', 'Diagonally'],
              answer: 0,
              why: 'The inline axis runs horizontally (left to right in LTR languages), while the block axis runs vertically.',
            },
          ],
        },
        {
          title: '3. grid-template-columns: px, auto, repeat() & fr',
          explanation: '`grid-template-columns` defines the number and width of columns in your grid. You can mix fixed pixels (`px`), content-aware `auto`, fractional units (`fr`), and the `repeat()` function for concise patterns.',
          points: [
            'Fixed `px`: `grid-template-columns: 100px 150px 200px;` creates 3 exact-width columns.',
            '`auto`: Lets the browser size columns from content or take remaining space (`100px auto 200px` or `auto auto auto`).',
            '`repeat()`: Concise shorthand like `repeat(3, auto)` or `repeat(3, 1fr)`.',
            '`fr` (Fractional Unit): Splits available free space proportionally—e.g. `1fr 2fr` gives column 2 twice the space of column 1.',
          ],
          syntax: 'grid-template-columns: 100px 150px 200px;\ngrid-template-columns: 1fr 2fr;\ngrid-template-columns: repeat(3, 1fr);',
          code: {
            html: '<div class="grid">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n  <div class="box">4</div>\n  <div class="box">5</div>\n  <div class="box">6</div>\n</div>',
            css: '.grid {\n  display: grid;\n  /* Try changing this to repeat(3, 1fr) or 1fr 2fr 1fr */\n  grid-template-columns: 100px 150px 200px;\n  gap: 10px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; text-align: center; border-radius: 6px; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Equal Fractional Columns',
            prompt: 'Replace the fixed `px` column widths with `repeat(3, 1fr)` so all 3 columns share space equally.',
            tasks: ['Use `grid-template-columns: repeat(3, 1fr)` on `.grid`'],
            checks: ['3 equal flexible columns'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.grid');
              if (!el) return { ok: false, checks: [false], msg: 'Missing .grid.' };
              const cols = win.getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).map(parseFloat);
              const ok = cols.length === 3 && Math.abs(cols[0] - cols[1]) < 2 && /repeat\s*\(\s*3\s*,\s*1fr\s*\)/.test(css);
              return { ok, checks: [ok], msg: ok ? 'Clean! All three columns now adapt equally to any screen width.' : 'Use grid-template-columns: repeat(3, 1fr); inside .grid.' };
            },
            hint: 'Write `grid-template-columns: repeat(3, 1fr);`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; text-align: center; border-radius: 6px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'What does the `fr` unit stand for in CSS Grid?',
              options: ['Fraction (fractional unit of available space)', 'Frame rate', 'Font-relative'],
              answer: 0,
              why: '`fr` distributes available space proportionally (e.g. `1fr 2fr` splits space into 1/3 and 2/3).',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `grid-template-columns: 100px auto 200px;`, how wide is the middle column?',
              options: ['It takes the remaining available space between 100px and 200px', 'Exactly 150px always', '0px'],
              answer: 0,
              why: 'The `auto` column expands or shrinks to fill the leftover space after subtracting `100px` and `200px`.',
            },
          ],
        },
        {
          title: '4. Responsive Grids: minmax() with auto-fit & auto-fill',
          explanation: 'Combining `repeat()`, `minmax()`, and `auto-fit` or `auto-fill` lets your grid automatically change column counts as the screen resizes—with zero media queries!',
          points: [
            '`minmax(200px, 1fr)`: Columns are at least `200px` wide and can stretch up to `1fr` to fill leftover space.',
            '`auto-fit`: Collapses empty tracks and stretches filled columns to fill the entire row.',
            '`auto-fill`: Keeps track sizes and preserves empty column slots even if fewer items exist.',
          ],
          syntax: 'grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));',
          code: {
            html: '<div class="grid">\n  <div class="box">Card 1</div>\n  <div class="box">Card 2</div>\n  <div class="box">Card 3</div>\n  <div class="box">Card 4</div>\n</div>',
            css: '.grid {\n  display: grid;\n  /* Try repeat(auto-fit, minmax(180px, 1fr)); */\n  grid-template-columns: 1fr 1fr;\n  gap: 12px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 20px; text-align: center; border-radius: 8px; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 4 Practical · Media-Query-Free Responsive Grid',
            prompt: 'Update `.grid` to `grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));` and test Desktop vs Mobile preview!',
            tasks: ['Use `repeat(auto-fit, minmax(160px, 1fr))` in `.grid`'],
            checks: ['Uses repeat(auto-fit, minmax(...))'],
            verify: ({ css }) => {
              const ok = /repeat\s*\(\s*auto-(fit|fill)\s*,\s*minmax\s*\(/.test(css);
              return { ok, checks: [ok], msg: ok ? 'Awesome! Switch between Desktop, Tablet, and Mobile above to watch columns adapt.' : 'Use repeat(auto-fit, minmax(160px, 1fr)); in .grid.' };
            },
            hint: 'Replace `1fr 1fr` with `repeat(auto-fit, minmax(160px, 1fr))`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 12px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 20px; text-align: center; border-radius: 8px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'How do `auto-fit` and `auto-fill` differ when there is extra space and fewer items?',
              options: [
                '`auto-fit` stretches filled tracks to fill the space, while `auto-fill` preserves empty track slots',
                '`auto-fill` deletes empty items from HTML',
                'They behave identically in every case',
              ],
              answer: 0,
              why: '`auto-fit` collapses empty tracks so existing items stretch; `auto-fill` keeps the empty column tracks reserved.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `minmax(200px, 1fr)` guarantee for each column?',
              options: ['At least 200px wide, growing equally up to 1fr if extra space exists', 'Exactly 200px wide forever', 'Maximum 200px wide'],
              answer: 0,
              why: 'The first value (`200px`) is the minimum size and the second (`1fr`) is the maximum flexible share.',
            },
          ],
        },
        {
          title: '5. grid-template-rows, grid-auto-rows & gap',
          explanation: '`grid-template-rows` explicitly sets the heights of planned rows. When you have more items than explicit rows, the browser creates implicit rows—whose height you control with `grid-auto-rows`. Use `row-gap`, `column-gap`, or `gap` for spacing between cells.',
          points: [
            '`Explicit Grid`: Rows defined directly by `grid-template-rows` (e.g. `60px 100px`).',
            '`Implicit Grid`: Extra overflow rows sized automatically by `grid-auto-rows` (e.g. `50px`).',
            '`column-gap` sets horizontal space between columns; `row-gap` sets vertical space between rows.',
            '`gap: 20px 10px;` is shorthand for `row-gap: 20px; column-gap: 10px;` (row first, column second).',
          ],
          syntax: 'grid-template-rows: 60px 100px;\ngrid-auto-rows: 50px;\ngap: 20px 10px; /* row-gap column-gap */',
          code: {
            html: '<div class="grid">\n  <div class="box">1 (Row 1)</div>\n  <div class="box">2 (Row 1)</div>\n  <div class="box">3 (Row 2)</div>\n  <div class="box">4 (Row 2)</div>\n  <div class="box">5 (Implicit)</div>\n  <div class="box">6 (Implicit)</div>\n</div>',
            css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  /* Add grid-template-rows, grid-auto-rows, row-gap, column-gap */\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 5 Practical · Explicit vs Implicit Rows + Gaps',
            prompt: 'Set `grid-template-rows: 55px 95px;`, `grid-auto-rows: 45px;`, `row-gap: 16px;`, and `column-gap: 10px;`.',
            tasks: ['Explicit rows `55px 95px`', 'Implicit `grid-auto-rows: 45px`', '`row-gap: 16px` & `column-gap: 10px`'],
            checks: ['grid-template-rows set', 'grid-auto-rows: 45px', 'row-gap 16px & column-gap 10px'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.grid');
              if (!el) return { ok: false, checks: [false, false, false], msg: 'Missing .grid.' };
              const cs = win.getComputedStyle(el);
              const rows = cs.gridTemplateRows.trim().split(/\s+/).map(parseFloat);
              const c1 = rows.length >= 2 && Math.abs(rows[0] - 55) < 2 && Math.abs(rows[1] - 95) < 2;
              const c2 = cs.gridAutoRows === '45px';
              const c3 = parseFloat(cs.rowGap) === 16 && parseFloat(cs.columnGap) === 10;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Spot on! Row 3 automatically took the 45px implicit height.' : 'Check grid-template-rows, grid-auto-rows, row-gap, and column-gap.' };
            },
            hint: 'Add `grid-template-rows: 55px 95px; grid-auto-rows: 45px; row-gap: 16px; column-gap: 10px;`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  grid-template-rows: 55px 95px;\n  grid-auto-rows: 45px;\n  row-gap: 16px;\n  column-gap: 10px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'What does `grid-auto-rows: 100px;` control?',
              options: ['The height of implicitly created overflow rows', 'The height of only the first row', 'The width of columns'],
              answer: 0,
              why: '`grid-auto-rows` sizes any extra rows created automatically when items overflow `grid-template-rows`.',
            },
          ],
          practicalQuestions: [
            {
              q: 'To set a `10px` gap between rows and a `20px` gap between columns, which shorthand is correct?',
              options: ['`gap: 10px 20px;`', '`gap: 20px 10px;`', '`gap: 10px;`'],
              answer: 0,
              why: '`gap` shorthand takes `row-gap` first and `column-gap` second.',
            },
          ],
        },
        {
          title: '6. Container Alignment: justify-content & align-content',
          explanation: '`justify-content` aligns the entire grid along the horizontal inline axis, and `align-content` aligns the entire grid along the vertical block axis. Both only show a visible effect when the grid container has extra unused space!',
          points: [
            '`justify-content` (inline axis): `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.',
            '`align-content` (block axis): Same 6 values, aligning rows vertically.',
            'Important: If you use `1fr` columns, they fill 100% width so `justify-content` has no spare space to move!',
            'To see `align-content` in action, set an explicit `height` on `.grid` (e.g. `height: 260px;`).',
          ],
          syntax: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 110px);\n  height: 260px;\n  justify-content: center;\n  align-content: center;\n}',
          code: {
            html: '<div class="grid">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n  <div class="box">4</div>\n  <div class="box">5</div>\n  <div class="box">6</div>\n</div>',
            css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 100px);\n  height: 240px;\n  gap: 10px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n  /* Add justify-content: center; and align-content: center; */\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 14px; text-align: center; border-radius: 6px; font-weight: 700; }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 6 Practical · Center the Whole Grid',
            prompt: 'Center the entire 3x2 grid both horizontally and vertically inside `.grid` using `justify-content: center;` and `align-content: center;`.',
            tasks: ['Set `justify-content: center`', 'Set `align-content: center`'],
            checks: ['justify-content: center', 'align-content: center'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const el = doc.querySelector('.grid');
              if (!el) return { ok: false, checks: [false, false], msg: 'Missing .grid.' };
              const cs = win.getComputedStyle(el);
              const c1 = cs.justifyContent === 'center';
              const c2 = cs.alignContent === 'center';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Nicely centered! Try space-between or space-evenly too.' : 'Add justify-content: center; and align-content: center; to .grid.' };
            },
            hint: 'Inside `.grid` add `justify-content: center;` and `align-content: center;`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 100px);\n  height: 240px;\n  gap: 10px;\n  background: #ede9fe;\n  border: 2px solid #8b5cf6;\n  justify-content: center;\n  align-content: center;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 14px; text-align: center; border-radius: 6px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'Why might `justify-content: center` appear to have no effect on a CSS Grid?',
              options: ['Because the columns use `1fr` and already fill 100% of the container width', 'Because `justify-content` only works in HTML tables', 'Because `gap` disables alignment'],
              answer: 0,
              why: 'When columns fill 100% width with `1fr`, there is no extra horizontal space left to distribute.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which property aligns the entire grid vertically along the block axis?',
              options: ['`align-content`', '`justify-content`', '`text-align`'],
              answer: 0,
              why: '`align-content` positions the whole grid along the vertical block axis when container height exceeds track height.',
            },
          ],
        },
      ],
    },

    {
      id: 'u10l3',
      lessonNumber: 3,
      chapterNumber: 8,
      title: 'CSS Grid Placement, Span & Template Areas',
      summary: 'Line-based placement, start/end shorthand, span keyword with :first-child & :nth-child(), and grid-template-areas.',
      filmHref: 'ch08/',
      topics: [
        {
          title: '1. Grid Line-Based Placement & Slash Shorthand',
          explanation: 'Every CSS Grid automatically numbers its horizontal row lines and vertical column lines starting from `1`. You can place any grid item at exact line numbers using `grid-column-start`/`end` and `grid-row-start`/`end`, or their concise slash shorthand `start / end`.',
          analogy: 'Think of battleship coordinates: column lines mark vertical fences (1, 2, 3, 4, 5) and row lines mark horizontal fences (1, 2, 3, 4). Saying `1 / 5` stretches from fence 1 to fence 5!',
          points: [
            'Grid lines ALWAYS start counting from `1` (never `0`). A 4-column grid has 5 column lines.',
            'Explicit properties: `grid-column-start`, `grid-column-end`, `grid-row-start`, `grid-row-end`.',
            'Shorthand: `grid-column: 1 / 5;` (all 4 columns), `grid-row: 1 / 3;` (first 2 rows).',
            'Negative `-1` means the very last line: `grid-column: 1 / -1;` spans the entire row.',
          ],
          syntax: '#item2 {\n  grid-row: 2 / 4;\n  grid-column: 2 / 4;\n}',
          code: {
            html: '<div class="grid">\n  <div class="box box1">Box 1</div>\n  <div class="box box2">Box 2</div>\n  <div class="box">3</div>\n  <div class="box">4</div>\n  <div class="box">5</div>\n</div>',
            css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 70px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }\n.box1 { background: #fde68a; /* grid-column: 1 / 5; */ }\n.box2 { background: #bbf7d0; /* grid-column: 2 / 4; grid-row: 2 / 4; */ }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · Position by Grid Lines',
            prompt: 'Make `.box1` span across all 4 columns (`grid-column: 1 / 5;`) and place `.box2` at `grid-column: 2 / 4;` and `grid-row: 2 / 4;`.',
            tasks: ['Set `.box1 { grid-column: 1 / 5; }`', 'Set `.box2 { grid-column: 2 / 4; grid-row: 2 / 4; }`'],
            checks: ['.box1 grid-column: 1 / 5', '.box2 grid-column: 2 / 4', '.box2 grid-row: 2 / 4'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const b1 = doc.querySelector('.box1');
              const b2 = doc.querySelector('.box2');
              if (!b1 || !b2) return { ok: false, checks: [false, false, false], msg: 'Missing boxes.' };
              const s1 = win.getComputedStyle(b1);
              const s2 = win.getComputedStyle(b2);
              const c1 = s1.gridColumnStart === '1' && s1.gridColumnEnd === '5';
              const c2 = s2.gridColumnStart === '2' && s2.gridColumnEnd === '4';
              const c3 = s2.gridRowStart === '2' && s2.gridRowEnd === '4';
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Great placement! Both items snapped to exact grid lines.' : 'Check grid-column and grid-row values on .box1 and .box2.' };
            },
            hint: 'Add `grid-column: 1 / 5;` in `.box1` and `grid-column: 2 / 4; grid-row: 2 / 4;` in `.box2`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 70px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }\n.box1 { background: #fde68a; grid-column: 1 / 5; }\n.box2 { background: #bbf7d0; grid-column: 2 / 4; grid-row: 2 / 4; }' },
          },
          theoryQuestions: [
            {
              q: 'True or False: CSS Grid line numbers start at 0.',
              options: ['False — Grid lines are numbered starting from 1', 'True — Grid lines start at 0'],
              answer: 0,
              why: 'Positive CSS Grid line numbers always begin at `1` on the top and left edges.',
            },
          ],
          practicalQuestions: [
            {
              q: 'How would you place an item to span from row line 2 to row line 4?',
              options: ['`grid-row: 2 / 4;`', '`grid-column: 2 / 4;`', '`grid-line: 2-4;`'],
              answer: 0,
              why: '`grid-row: 2 / 4;` sets `grid-row-start: 2` and `grid-row-end: 4`.',
            },
          ],
        },
        {
          title: '2. CSS Grid Span with :first-child & :nth-child()',
          explanation: 'Instead of calculating the end line number manually, use the `span` keyword to tell an item how many tracks to stretch across (`start / span count` or just `span count`). Pair this with `:first-child` and `:nth-child(n)` to target any box cleanly without extra classes.',
          points: [
            '`grid-column: 1 / span 3;`: Starts at line 1 and spans 3 column tracks.',
            '`grid-row: 1 / span 2;`: Starts at line 1 and spans 2 row tracks.',
            'Offset span: `grid-column: 2 / span 3;` starts at column line 2 and spans 3 columns.',
            '`:first-child` targets the first box; `:nth-child(5)` targets the 5th box.',
          ],
          syntax: '.box:first-child { grid-column: 1 / span 3; grid-row: 1 / span 2; }\n.box:nth-child(5) { grid-column: 2 / span 3; }',
          code: {
            html: '<div class="grid">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n  <div class="box">4</div>\n  <div class="box">5</div>\n  <div class="box">6</div>\n</div>',
            css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 65px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }\n.box:first-child {\n  background: #fde68a;\n  /* grid-column: 1 / span 3; grid-row: 1 / span 2; */\n}\n.box:nth-child(5) {\n  background: #ddd6fe;\n  /* grid-column: 2 / span 3; */\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · Span & Pseudo-Class Targeting',
            prompt: 'Make `.box:first-child` span 3 columns and 2 rows (`1 / span 3`, `1 / span 2`), and make `.box:nth-child(5)` start at column 2 and span 3 columns (`2 / span 3`).',
            tasks: ['.box:first-child spans 3 cols & 2 rows', '.box:nth-child(5) uses `2 / span 3`'],
            checks: [':first-child spans 3 cols', ':first-child spans 2 rows', ':nth-child(5) at col 2 spans 3'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const b1 = doc.querySelector('.box:first-child');
              const b5 = doc.querySelector('.box:nth-child(5)');
              if (!b1 || !b5) return { ok: false, checks: [false, false, false], msg: 'Missing boxes.' };
              const s1 = win.getComputedStyle(b1);
              const s5 = win.getComputedStyle(b5);
              const c1 = s1.gridColumnStart === '1' && (s1.gridColumnEnd === 'span 3' || s1.gridColumnEnd === '4');
              const c2 = s1.gridRowStart === '1' && (s1.gridRowEnd === 'span 2' || s1.gridRowEnd === '3');
              const c3 = s5.gridColumnStart === '2' && (s5.gridColumnEnd === 'span 3' || s5.gridColumnEnd === '5');
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Awesome! Bento-style spans created without adding extra classes.' : 'Check grid-column and grid-row on :first-child and :nth-child(5).' };
            },
            hint: 'Add `grid-column: 1 / span 3; grid-row: 1 / span 2;` to `.box:first-child` and `grid-column: 2 / span 3;` to `.box:nth-child(5)`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  grid-auto-rows: 65px;\n  gap: 8px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; display: grid; place-items: center; border-radius: 6px; font-weight: 700; }\n.box:first-child {\n  background: #fde68a;\n  grid-column: 1 / span 3;\n  grid-row: 1 / span 2;\n}\n.box:nth-child(5) {\n  background: #ddd6fe;\n  grid-column: 2 / span 3;\n}' },
          },
          theoryQuestions: [
            {
              q: 'What does `grid-row: span 2;` do?',
              options: ['Spans the item vertically across 2 rows', 'Spans the item across 2 columns', 'Moves the item 2 rows downward'],
              answer: 0,
              why: '`grid-row: span 2;` stretches the item across 2 row tracks.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In a 4-column grid, which selector targets the 7th grid item without adding an ID?',
              options: ['`.box:nth-child(7)`', '`.box:first-child(7)`', '`.box::after(7)`'],
              answer: 0,
              why: '`:nth-child(7)` matches the 7th direct child element of the container.',
            },
          ],
        },
        {
          title: '3. CSS Grid Template Areas & Full-Page Layouts',
          explanation: '`grid-template-areas` lets you draw your webpage layout visually right inside CSS using quoted strings—one string per row. Repeat an area name to span across cells, use a dot (`.`) for an empty cell, and connect each HTML element with `grid-area`.',
          analogy: 'It works just like drawing a floor plan on graph paper: write `"header header header"` across the top row, and any child tagged `grid-area: header;` snaps right into that whole top room.',
          points: [
            'Each quoted string in `grid-template-areas` represents one horizontal row (no commas between strings!).',
            'Repeating a name (e.g. `"header header header"`) merges those cells into one area.',
            'A single period `.` marks an empty grid cell.',
            'Assign each child item using `grid-area: areaName;` (like `header`, `about`, `programming`, `networking`, `communication`, `footer`).',
          ],
          syntax: '.container {\n  display: grid;\n  grid-template-areas:\n    "header header header"\n    "about about about"\n    "programming networking communication"\n    "footer footer footer";\n}\n.header { grid-area: header; }',
          code: {
            html: '<div class="container">\n  <header class="header">We School</header>\n  <section class="about">About</section>\n  <article class="programming">Programming</article>\n  <article class="networking">Networking</article>\n  <article class="communication">Communication</article>\n  <footer class="footer">Footer</footer>\n</div>',
            css: '.container {\n  display: grid;\n  gap: 8px;\n  /* Define grid-template-areas here */\n}\n.header { background: #540242; color: #fff; padding: 12px; text-align: center; /* grid-area: header; */ }\n.about { grid-area: about; background: #fef3c7; padding: 12px; }\n.programming { grid-area: programming; background: #dbeafe; padding: 12px; }\n.networking { grid-area: networking; background: #fee2e2; padding: 12px; }\n.communication { grid-area: communication; background: #dcfce7; padding: 12px; }\n.footer { background: #540242; color: #fff; padding: 12px; text-align: center; /* grid-area: footer; */ }',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Full-Page Template Areas',
            prompt: 'Complete `grid-template-areas` on `.container` and assign `grid-area: header;` and `grid-area: footer;`. Then try changing row 3 to `"programming programming programming"`!',
            tasks: ['Add the 4-row `grid-template-areas` map', 'Add `grid-area: header` & `grid-area: footer`'],
            checks: ['grid-template-areas defined', '.header assigned', '.footer assigned'],
            verify: ({ doc, win }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const cont = doc.querySelector('.container');
              const hdr = doc.querySelector('.header');
              const ftr = doc.querySelector('.footer');
              if (!cont || !hdr || !ftr) return { ok: false, checks: [false, false, false], msg: 'Missing page sections.' };
              const sc = win.getComputedStyle(cont);
              const c1 = sc.gridTemplateAreas && sc.gridTemplateAreas.includes('header') && sc.gridTemplateAreas.includes('programming');
              const c2 = win.getComputedStyle(hdr).gridRowStart === 'header' || hdr.getBoundingClientRect().width > 240;
              const c3 = win.getComputedStyle(ftr).gridRowStart === 'footer' || ftr.getBoundingClientRect().width > 240;
              return { ok: Boolean(c1 && c2 && c3), checks: [Boolean(c1), c2, c3], msg: c1 && c2 && c3 ? 'Full semantic page layout assembled!' : 'Define grid-template-areas on .container and grid-area on .header and .footer.' };
            },
            hint: 'Add `grid-template-areas: "header header header" "about about about" "programming networking communication" "footer footer footer";` to `.container`.',
            solution: { css: '.container {\n  display: grid;\n  gap: 8px;\n  grid-template-areas:\n    "header header header"\n    "about about about"\n    "programming networking communication"\n    "footer footer footer";\n}\n.header { grid-area: header; background: #540242; color: #fff; padding: 12px; text-align: center; }\n.about { grid-area: about; background: #fef3c7; padding: 12px; }\n.programming { grid-area: programming; background: #dbeafe; padding: 12px; }\n.networking { grid-area: networking; background: #fee2e2; padding: 12px; }\n.communication { grid-area: communication; background: #dcfce7; padding: 12px; }\n.footer { grid-area: footer; background: #540242; color: #fff; padding: 12px; text-align: center; }' },
          },
          theoryQuestions: [
            {
              q: 'How do you represent an empty cell in `grid-template-areas`?',
              options: ['`.` (a single dot)', '`empty`', '`null`'],
              answer: 0,
              why: 'A period `.` tells CSS Grid to leave that cell empty without assigning a named area.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What grid dimensions does `grid-template-areas: "a b c" "d e f";` create?',
              options: ['A 2-row by 3-column grid (2x3) with 6 named areas', 'A 3-row by 2-column grid', 'A 6-row grid'],
              answer: 0,
              why: 'Each quoted string is one row (2 rows), and each row contains 3 column names.',
            },
          ],
        },
      ],
    },

    {
      id: 'u10l4',
      lessonNumber: 4,
      chapterNumber: 9,
      title: 'Pseudo-classes, Animations, Variables & Combinators',
      summary: 'Pseudo-classes, pseudo-elements, transition vs @keyframes, transform functions, :root CSS variables, and combinators.',
      filmHref: 'ch09/',
      topics: [
        {
          title: '1. CSS Pseudo-Classes (:hover, :focus, :active, Form & Child States)',
          explanation: 'A pseudo-class is a single-colon keyword attached to a selector to style an element only when it enters a special dynamic state—such as hovering, clicking, focusing an input, ticking a checkbox, or being the nth child.',
          points: [
            '`:hover`: Matches when the user\'s mouse pointer hovers over an element.',
            '`:focus`: Matches an element (like `<input>`) that currently has keyboard/typing focus.',
            '`:active`: Matches a link or button while it is actively being clicked.',
            '`:checked`, `:enabled`, `:disabled`: Style interactive form controls based on checked or enabled/disabled state.',
            '`:first-child` & `:nth-child(n)`: Style elements by position (`n` can be a number, keyword like `odd`/`even`, or formula like `2n`).',
          ],
          syntax: 'button:hover { background: orange; }\ninput:focus { outline: 3px solid #2563eb; }\nli:nth-child(2) { font-weight: 700; }',
          code: {
            html: '<button class="btn">Hover / Click Me</button>\n<input type="text" placeholder="Click to focus...">\n<ul>\n  <li>First item</li>\n  <li>Second item</li>\n  <li>Third item</li>\n</ul>',
            css: '.btn { background: #2563eb; color: #fff; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; }\n/* Add .btn:hover, input:focus, and li:first-child */\n',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 1 Practical · Dynamic State Styling',
            prompt: 'Add `.btn:hover` (orange background), `input:focus` (blue border), and `li:first-child` (bold green text).',
            tasks: ['Style `.btn:hover`', 'Style `input:focus`', 'Style `li:first-child`'],
            checks: ['.btn:hover rule present', 'input:focus rule present', 'li:first-child styled'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const li = doc.querySelector('li:first-child');
              const c1 = /\.btn:hover/.test(css);
              const c2 = /input:focus/.test(css);
              const c3 = !!li && /li:first-child/.test(css) && parseInt(win.getComputedStyle(li).fontWeight, 10) >= 600;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Great! Hover the button and click the input in preview to test.' : 'Add .btn:hover, input:focus, and li:first-child { font-weight: 700; }.' };
            },
            hint: 'Add `.btn:hover { background: orange; }`, `input:focus { border: 2px solid #2563eb; }`, and `li:first-child { font-weight: 700; color: green; }`.',
            solution: { css: '.btn { background: #2563eb; color: #fff; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; }\n.btn:hover { background: orange; }\ninput:focus { border: 2px solid #2563eb; outline: none; }\nli:first-child { font-weight: 700; color: #15803d; }' },
          },
          theoryQuestions: [
            {
              q: 'Which pseudo-class styles a link or button while it is being clicked?',
              options: ['`:active`', '`:hover`', '`:focus`'],
              answer: 0,
              why: '`:active` applies during the press/click moment; `:hover` applies on pointer over.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which selector styles every checked checkbox `<input type="checkbox">`?',
              options: ['`input:checked`', '`input:enabled`', '`input::selection`'],
              answer: 0,
              why: '`:checked` matches any radio button or checkbox that is currently checked.',
            },
          ],
        },
        {
          title: '2. CSS Pseudo-Elements (::before, ::after & ::selection)',
          explanation: 'Unlike pseudo-classes (single `:`), pseudo-elements use a double colon (`::`) to style specific parts of an element or insert virtual decorative content without adding extra HTML tags.',
          points: [
            '`::before`: Inserts virtual content right before an element\'s content (requires the `content` property).',
            '`::after`: Inserts virtual content as the last child inside the element (requires `content`).',
            '`::selection`: Styles whatever part of the page text the user highlights with their cursor.',
          ],
          syntax: 'h2::before { content: "★ "; }\na::after { content: " →"; }\np::selection { background: #fde047; color: #111; }',
          code: {
            html: '<h2>Featured Article</h2>\n<p>Select this text with your mouse to test ::selection!</p>\n<a href="#/">Read More</a>',
            css: '/* Add h2::before, a::after, and p::selection */\n',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · Virtual Content & Selection',
            prompt: 'Add a star before `h2` using `h2::before { content: "★ "; }`, an arrow after `a` using `a::after { content: " →"; }`, and yellow highlight on `p::selection`.',
            tasks: ['`h2::before` with `content`', '`a::after` with `content`', '`p::selection` highlight'],
            checks: ['h2::before has content', 'a::after has content', 'p::selection styled'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const h2 = doc.querySelector('h2');
              const a = doc.querySelector('a');
              const c1 = !!h2 && win.getComputedStyle(h2, '::before').content !== 'none';
              const c2 = !!a && win.getComputedStyle(a, '::after').content !== 'none';
              const c3 = /::selection/.test(css);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Awesome! Virtual icons and custom text selection are live.' : 'Ensure h2::before and a::after both set content: "..." and p::selection is defined.' };
            },
            hint: 'Write `h2::before { content: "★ "; color: gold; }`, `a::after { content: " →"; }`, and `p::selection { background: #fde047; }`.',
            solution: { css: 'h2::before { content: "★ "; color: #eab308; }\na::after { content: " →"; }\np::selection { background: #fde047; color: #111827; }' },
          },
          theoryQuestions: [
            {
              q: 'Which CSS property is required inside `::before` and `::after` for generated content to appear?',
              options: ['`content`', '`text`', '`display`'],
              answer: 0,
              why: 'Without the `content` property (e.g. `content: "★ ";`), `::before` and `::after` render nothing.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which pseudo-element changes the background color of text when a user drags to highlight it?',
              options: ['`::selection`', '`::before`', '`::after`'],
              answer: 0,
              why: '`::selection` targets user-highlighted document text.',
            },
          ],
        },
        {
          title: '3. CSS Transition vs @keyframes Animation',
          explanation: 'Both transitions and animations create smooth motion, but they work differently. A CSS `transition` smoothly animates a property change when triggered (like `:hover`), whereas a CSS `@keyframes` `animation` runs automatically across multiple stages and can loop forever.',
          points: [
            '`CSS Transition`: Needs a trigger (`:hover`, `:focus`, JS); moves smoothly between start and end state (`transition: background-color 0.5s ease;`).',
            '`CSS Animation`: Runs automatically without a trigger; uses `@keyframes` stages (`0%` to `100%`) and supports `infinite` & `alternate` looping.',
          ],
          syntax: '/* Transition */\ndiv { transition: background-color 0.5s ease; }\ndiv:hover { background-color: orange; }\n\n/* Keyframes Animation */\n@keyframes moveRight { 0% { left: 0; } 100% { left: 100px; } }\n.mover { position: relative; animation: moveRight 2s infinite alternate; }',
          code: {
            html: '<button class="tr-btn">Hover Transition</button>\n<div class="mover">Auto @keyframes</div>',
            css: '.tr-btn {\n  background: #2563eb;\n  color: #fff;\n  padding: 10px 18px;\n  border: none;\n  border-radius: 8px;\n  /* transition: background-color 0.5s ease; */\n}\n.tr-btn:hover { background-color: orange; }\n\n@keyframes moveRight {\n  0% { left: 0; }\n  100% { left: 100px; }\n}\n.mover {\n  position: relative;\n  margin-top: 16px;\n  width: 140px;\n  padding: 10px;\n  background: #bbf7d0;\n  border-radius: 8px;\n  font-weight: 700;\n  /* animation: moveRight 2s infinite alternate; */\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 3 Practical · Transition & Keyframes Loop',
            prompt: 'Enable `transition: background-color 0.5s ease;` on `.tr-btn` and `animation: moveRight 2s infinite alternate;` on `.mover`.',
            tasks: ['Add `transition` to `.tr-btn`', 'Add `animation: moveRight 2s infinite alternate` to `.mover`'],
            checks: ['.tr-btn has transition', '.mover runs moveRight animation'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const mv = doc.querySelector('.mover');
              const c1 = /transition\s*:/.test(css);
              const c2 = !!mv && win.getComputedStyle(mv).animationName === 'moveRight';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Awesome! Hover the button for the transition while the green box glides automatically!' : 'Uncomment/add transition on .tr-btn and animation on .mover.' };
            },
            hint: 'Add `transition: background-color 0.5s ease;` in `.tr-btn` and `animation: moveRight 2s infinite alternate;` in `.mover`.',
            solution: { css: '.tr-btn {\n  background: #2563eb;\n  color: #fff;\n  padding: 10px 18px;\n  border: none;\n  border-radius: 8px;\n  transition: background-color 0.5s ease;\n}\n.tr-btn:hover { background-color: orange; }\n\n@keyframes moveRight {\n  0% { left: 0; }\n  100% { left: 100px; }\n}\n.mover {\n  position: relative;\n  margin-top: 16px;\n  width: 140px;\n  padding: 10px;\n  background: #bbf7d0;\n  border-radius: 8px;\n  font-weight: 700;\n  animation: moveRight 2s infinite alternate;\n}' },
          },
          theoryQuestions: [
            {
              q: 'Which statement accurately contrasts CSS Animations and CSS Transitions?',
              options: [
                'Animations run automatically with multi-stage `@keyframes`, while Transitions require a trigger like `:hover`',
                'Transitions loop infinitely by default while Animations run only once on click',
                'Neither supports duration timing',
              ],
              answer: 0,
              why: 'Transitions wait for a state change trigger; `@keyframes` animations run automatically and support looping and multiple keyframes.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which `@keyframes` syntax is valid in CSS?',
              options: [
                '`@keyframes move { 0% { left: 0; } 100% { left: 100px; } }`',
                '`@animation move { from: 0; to: 100px; }`',
                '`keyframes move { start: 0; end: 100px; }`',
              ],
              answer: 0,
              why: '`@keyframes` uses percentage stages (`0%`, `100%`) or `from`/`to` blocks with property declarations.',
            },
          ],
        },
        {
          title: '4. CSS Transform Property (translate, rotate, scale, skew, matrix)',
          explanation: 'The `transform` property visually moves, rotates, resizes, or tilts elements in 2D space without pushing or shifting other elements in the HTML document flow.',
          points: [
            '`translate(x, y)`: Moves an element horizontally and vertically (`transform: translate(50px, 20px);`).',
            '`rotate(angle)`: Spins an element clockwise or counterclockwise (`transform: rotate(45deg);`).',
            '`scale(x, y)`: Resizes an element proportionally (`transform: scale(1.5);`).',
            '`skew(x, y)`: Tilts/skews an element along the X and/or Y axis (`transform: skew(20deg, 10deg);`).',
            '`matrix()`: Combines translate, rotate, scale, and skew into a single 6-value matrix function.',
          ],
          syntax: 'transform: translate(50px, 20px);\ntransform: rotate(15deg) scale(1.2);',
          code: {
            html: '<div class="card">Transform Me!</div>',
            css: '.card {\n  width: 150px;\n  margin: 40px;\n  padding: 20px;\n  background: #fde68a;\n  border: 2px solid #d97706;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  transition: transform 0.35s ease;\n}\n.card:hover {\n  /* Try translate, rotate, scale, or skew */\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 4 Practical · Combine Transform Functions',
            prompt: 'Inside `.card:hover`, apply `transform: translate(20px, -10px) rotate(6deg) scale(1.1);` and hover over the card!',
            tasks: ['Use `transform` on `.card:hover` with `translate` and `scale` or `rotate`'],
            checks: ['Uses transform with translate/rotate/scale'],
            verify: ({ css }) => {
              const ok = /\.card:hover[\s\S]*transform\s*:/.test(css) && /(translate|rotate|scale|skew|matrix)\s*\(/.test(css);
              return { ok, checks: [ok], msg: ok ? 'Awesome! Hover the yellow card to watch it lift, tilt, and zoom without shifting layout.' : 'Add a transform function inside .card:hover.' };
            },
            hint: 'Inside `.card:hover` write `transform: translate(20px, -10px) rotate(6deg) scale(1.1);`.',
            solution: { css: '.card {\n  width: 150px;\n  margin: 40px;\n  padding: 20px;\n  background: #fde68a;\n  border: 2px solid #d97706;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  transition: transform 0.35s ease;\n}\n.card:hover {\n  transform: translate(20px, -10px) rotate(6deg) scale(1.1);\n}' },
          },
          theoryQuestions: [
            {
              q: 'Which `transform` function combines translate, rotate, scale, and skew into a single call?',
              options: ['`matrix()`', '`combine()`', '`group()`'],
              answer: 0,
              why: '`matrix(a, b, c, d, tx, ty)` packs all 2D transformations into one mathematical function.',
            },
          ],
          practicalQuestions: [
            {
              q: 'What does `transform: translate(50px, 20px);` do?',
              options: ['Moves the element 50px right and 20px down', 'Rotates the element 50 degrees', 'Scales the element to 50px'],
              answer: 0,
              why: 'The first value of `translate(x, y)` shifts horizontally (`50px` right) and the second shifts vertically (`20px` down).',
            },
          ],
        },
        {
          title: '5. CSS Variables (:root --var & var())',
          explanation: 'CSS Variables (Custom Properties) let you store reusable values like brand colors, padding sizes, and fonts in one central place—usually inside `:root`—and reuse them anywhere with `var()`. Changing the value once updates your entire site automatically.',
          points: [
            'Declare variables with a double dash (`--`) inside `:root`: `:root { --main-color: #2563eb; }`.',
            'Read variables anywhere using `var(--main-color)`.',
            'Keeps stylesheets cleaner, consistent across components, and easy to re-theme.',
          ],
          syntax: ':root {\n  --main-color: #2563eb;\n}\n.btn { background: var(--main-color); }\nh1 { color: var(--main-color); }',
          code: {
            html: '<h1>CSS Variables Demo</h1>\n<button class="btn">Primary Button</button>',
            css: ':root {\n  /* Define --main-color: #16a34a; */\n}\nh1 { /* color: var(--main-color); */ }\n.btn {\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  border-radius: 8px;\n  /* background: var(--main-color); */\n}',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 5 Practical · Theme with CSS Variables',
            prompt: 'Declare `--main-color: #16a34a;` in `:root`, then apply `var(--main-color)` to both `h1` (`color`) and `.btn` (`background`).',
            tasks: ['Declare `--main-color` in `:root`', 'Use `var(--main-color)` in `h1` and `.btn`'],
            checks: [':root defines --main-color', 'var(--main-color) used twice'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const val = win.getComputedStyle(doc.documentElement).getPropertyValue('--main-color').trim();
              const uses = (css.match(/var\s*\(\s*--main-color\s*\)/g) || []).length >= 2;
              return { ok: val.length > 0 && uses, checks: [val.length > 0, uses], msg: val.length > 0 && uses ? 'Theme updated! Change --main-color once to recolor both elements.' : 'Define --main-color in :root and use var(--main-color) in h1 and .btn.' };
            },
            hint: 'Add `--main-color: #16a34a;` in `:root`, `color: var(--main-color);` in `h1`, and `background: var(--main-color);` in `.btn`.',
            solution: { css: ':root {\n  --main-color: #16a34a;\n}\nh1 { color: var(--main-color); }\n.btn {\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  border-radius: 8px;\n  background: var(--main-color);\n}' },
          },
          theoryQuestions: [
            {
              q: 'Why do developers store brand colors inside `:root` CSS variables?',
              options: ['To reuse values consistently and update themes from one single place', 'Because browsers forbid hex colors without variables', 'To convert CSS into Python'],
              answer: 0,
              why: 'CSS variables eliminate duplicate magic values and make theming and maintenance effortless.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which syntax correctly declares a CSS variable?',
              options: ['`--main-color: red;`', '`$main-color: red;`', '`var(--main-color): red;`'],
              answer: 0,
              why: 'Standard CSS custom properties always start with `--`; `var()` is only used to read them.',
            },
          ],
        },
        {
          title: '6. CSS Combinators (Space, >, +, ~)',
          explanation: 'CSS Combinators define the HTML family relationship between two selectors so you can target elements precisely without adding extra classes everywhere.',
          points: [
            '1. `Descendant Selector (space)` (`article p`): Selects ALL `<p>` elements inside `<article>`, no matter how deeply nested.',
            '2. `Child Selector (>)` (`ul > li`): Selects ONLY direct `<li>` children of `<ul>` (not deeper nested ones).',
            '3. `Adjacent Sibling Selector (+)` (`h1 + p`): Selects ONLY the first `<p>` immediately following `<h1>`.',
            '4. `General Sibling Selector (~)` (`h1 ~ p`): Selects ALL `<p>` siblings that appear after `<h1>`.',
          ],
          syntax: 'article p { ... }   /* descendant */\nul > li   { ... }   /* direct child */\nh1 + p    { ... }   /* next sibling */\nh1 ~ p    { ... }   /* all following siblings */',
          code: {
            html: '<article>\n  <h1>Title</h1>\n  <p>Immediate next sibling (+ and ~)</p>\n  <p>Second sibling (~ only)</p>\n  <ul>\n    <li>Direct child (&gt;)</li>\n  </ul>\n</article>',
            css: '/* 1. Direct child: ul > li */\n/* 2. Immediate next sibling: h1 + p */\n/* 3. All following siblings: h1 ~ p */\n',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 6 Practical · Target Family Relationships',
            prompt: 'Write rules using `ul > li` (green bold), `h1 + p` (orange text), and `h1 ~ p` (light yellow background `#fef3c7`).',
            tasks: ['Style `ul > li`', 'Style `h1 + p`', 'Style `h1 ~ p`'],
            checks: ['ul > li rule', 'h1 + p rule', 'h1 ~ p rule'],
            verify: ({ css }) => {
              const c1 = /ul\s*>\s*li/.test(css);
              const c2 = /h1\s*\+\s*p/.test(css);
              const c3 = /h1\s*~\s*p/.test(css);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Notice how + hits only the 1st paragraph while ~ hits both sibling paragraphs!' : 'Add rules for ul > li, h1 + p, and h1 ~ p.' };
            },
            hint: 'Add `ul > li { color: green; font-weight: 700; }`, `h1 + p { color: orange; }`, and `h1 ~ p { background: #fef3c7; }`.',
            solution: { css: 'ul > li { color: #15803d; font-weight: 700; }\nh1 + p { color: #ea580c; font-weight: 700; }\nh1 ~ p { background: #fef3c7; padding: 6px; }' },
          },
          theoryQuestions: [
            {
              q: 'Which combinator selects ONLY direct children and ignores deeper nested elements?',
              options: ['`>` (Child selector)', 'Space (Descendant selector)', '`~` (General sibling)'],
              answer: 0,
              why: 'The child combinator `>` stops after one level of nesting.',
            },
          ],
          practicalQuestions: [
            {
              q: 'If an `<h1>` is followed by three `<p>` tags, how many paragraphs does `h1 + p` select?',
              options: ['Only the first `<p>` immediately after `<h1>`', 'All three `<p>` tags', 'None'],
              answer: 0,
              why: 'The adjacent sibling combinator `+` matches only the single immediate next sibling.',
            },
          ],
        },
      ],
    },

    {
      id: 'u10l5',
      lessonNumber: 5,
      chapterNumber: 10,
      title: 'Project: Styled Blog Website & GitHub Pages',
      summary: 'Build interactive HTML & CSS blog post cards, learn Git & GitHub workflows, and deploy static websites to GitHub Pages.',
      filmHref: 'ch10/',
      topics: [
        {
          title: '1. Styled Blog HTML Structure (Container, Cards & Read More Row)',
          explanation: 'In Steps 1 and 2 of the project, we build a clean semantic HTML skeleton for a blog showcase. A `.container` wrapper centers a heading and `.blogs-container`, which holds clickable `<a class="post">` blog post cards.',
          points: [
            '`.container` wraps `<h1>Our latest blog posts</h1>` and `.blogs-container`.',
            'Each card is a clickable `<a href="#/" class="post">` link.',
            'Inside each `.post`: an `<img>` thumbnail, `<small>` category badge, `<h2>` title, `<p class="description">`, and `<div class="more">` containing `<p>Read</p>` and an arrow icon.',
          ],
          syntax: '<div class="blogs-container">\n  <a href="#/" class="post">\n    <img src="image1.jpg" alt="Blog post">\n    <small>Category</small>\n    <h2>Blog Post Title</h2>\n    <p class="description">Short preview...</p>\n    <div class="more"><p>Read</p><span>→</span></div>\n  </a>\n</div>',
          code: {
            html: '<div class="container">\n  <h1>Our latest blog posts</h1>\n  <div class="blogs-container">\n    <!-- Add a clickable <a href="#/" class="post"> card here -->\n  </div>\n</div>',
            css: '.container { padding: 16px; background: #edf2f4; font-family: sans-serif; }\n.blogs-container { display: flex; gap: 16px; }\n.post { background: #fff; padding: 14px; border-radius: 8px; text-decoration: none; color: #2b2d42; width: 220px; }\n.post small { background: #2b2d42; color: #fff; padding: 2px 8px; border-radius: 10px; }\n.post .more { display: flex; justify-content: space-between; align-items: center; color: cornflowerblue; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 1 Practical · Build a Blog Card in HTML',
            prompt: 'Inside `.blogs-container`, add an `<a href="#/" class="post">` card containing `<small>`, `<h2>`, `<p class="description">`, and `<div class="more"><p>Read</p><span>→</span></div>`.',
            tasks: ['Add `<a class="post">` inside `.blogs-container`', 'Include `<small>`, `<h2>`, `.description`, and `.more`'],
            checks: ['.post card inside .blogs-container', 'Has <small> & <h2>', 'Has .description & .more'],
            verify: ({ doc }) => {
              if (!doc) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const post = doc.querySelector('.blogs-container a.post');
              const c1 = !!post;
              const c2 = !!post && !!post.querySelector('small') && !!post.querySelector('h2');
              const c3 = !!post && !!post.querySelector('.description') && !!post.querySelector('.more');
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Card HTML structure complete!' : 'Add <a href="#/" class="post"> with small, h2, .description, and .more.' };
            },
            hint: 'Copy the `<a href="#/" class="post">...</a>` block from the Syntax box into `.blogs-container`.',
            solution: { html: '<div class="container">\n  <h1>Our latest blog posts</h1>\n  <div class="blogs-container">\n    <a href="#/" class="post">\n      <small>CSS</small>\n      <h2>CSS Grid &amp; Flexbox</h2>\n      <p class="description">Learn modern 1D and 2D CSS layouts.</p>\n      <div class="more"><p>Read</p><span>→</span></div>\n    </a>\n  </div>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'Why is each blog post card wrapped in an `<a href="#/" class="post">` tag?',
              options: ['So the entire card acts as one clickable link', 'Because `<div>` cannot hold text', 'To center text automatically'],
              answer: 0,
              why: 'Wrapping the card in an anchor `<a>` makes the whole card clickable for visitors.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which class inside `.post` holds the "Read" text and arrow icon?',
              options: ['`.more`', '`.description`', '`.container`'],
              answer: 0,
              why: '`<div class="more">` groups the "Read" label and arrow icon at the bottom of the card.',
            },
          ],
        },
        {
          title: '2. Styled Blog CSS (:root, Flexbox, :hover Scale/Shadow & Badges)',
          explanation: 'In Steps 3 through 9, we polish the blog cards using a `:root` CSS variable (`--dark: #2b2d42`), Flexbox centering, smooth hover lift (`transition` + `transform: scale(1.05)` + `box-shadow`), `object-fit: cover` for crisp images, a pill `<small>` badge, and a responsive mobile media query.',
          points: [
            '`:root { --dark: #2b2d42; }` stores the main dark theme color.',
            '`.post` uses `display: flex; flex-direction: column; transition: all 0.3s ease;`.',
            '`.post:hover` applies `transform: scale(1.05);` and `box-shadow: 0 10px 5px rgba(0, 0, 0, 0.3);`.',
            '`.post small` uses `border-radius: 10px; width: fit-content;` for a pill category tag.',
            '`.post .more` uses `display: flex; justify-content: space-between; align-items: center;`.',
          ],
          syntax: '.post:hover {\n  transform: scale(1.05);\n  box-shadow: 0 10px 5px rgba(0, 0, 0, 0.3);\n}\n.post .more { display: flex; justify-content: space-between; align-items: center; }',
          code: {
            html: '<div class="container">\n  <h1>Our latest blog posts</h1>\n  <div class="blogs-container">\n    <a href="#/" class="post">\n      <small>Design</small>\n      <h2>Blog Card Hover</h2>\n      <p class="description">Smooth scale + shadow on hover.</p>\n      <div class="more"><p>Read</p><span>→</span></div>\n    </a>\n    <a href="#/" class="post">\n      <small>Web</small>\n      <h2>Mobile Stack</h2>\n      <p class="description">Stack cards vertically on narrow screens.</p>\n      <div class="more"><p>Read</p><span>→</span></div>\n    </a>\n  </div>\n</div>',
            css: ':root { --dark: #2b2d42; }\n.container { padding: 16px; background: #edf2f4; text-align: center; }\n.blogs-container { display: flex; justify-content: center; gap: 16px; }\n.post { background: #fff; width: 200px; padding: 14px; display: flex; flex-direction: column; text-align: left; text-decoration: none; color: var(--dark); border-radius: 8px; transition: all 0.3s ease; }\n.post small { background: var(--dark); color: #fff; padding: 3px 10px; border-radius: 10px; width: fit-content; }\n/* Add .post:hover scale+shadow, .post .more flex space-between, and @media (max-width: 600px) */\n',
            js: '',
            tabs: ['css', 'html'],
            defaultTab: 'css',
          },
          lab: {
            kicker: 'Topic 2 Practical · Polish Blog Card Interactions',
            prompt: 'Add `.post:hover` (`transform: scale(1.05); box-shadow: 0 10px 12px rgba(0,0,0,0.25);`), `.post .more` (`display: flex; justify-content: space-between; align-items: center; color: cornflowerblue;`), and `@media (max-width: 600px)` stacking `.blogs-container` vertically.',
            tasks: ['`.post:hover` scale + shadow', '`.post .more` flex space-between', '`@media (max-width: 600px)` column stack'],
            checks: ['.post:hover scale & shadow', '.post .more flex space-between', '@media mobile stack'],
            verify: ({ doc, win, css }) => {
              if (!doc || !win) return { ok: false, checks: [false, false, false], msg: 'Preview not ready.' };
              const more = doc.querySelector('.post .more');
              const c1 = /\.post:hover[\s\S]*scale\s*\(\s*1\.05\s*\)/.test(css) && /box-shadow\s*:/.test(css);
              const c2 = !!more && win.getComputedStyle(more).display === 'flex' && win.getComputedStyle(more).justifyContent === 'space-between';
              const c3 = /@media\s*\(\s*max-width\s*:\s*600px\s*\)/.test(css) && /flex-direction\s*:\s*column/.test(css);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Blog cards polished and mobile-ready!' : 'Check .post:hover, .post .more, and @media (max-width: 600px).' };
            },
            hint: 'Add `.post:hover { transform: scale(1.05); box-shadow: 0 10px 12px rgba(0,0,0,0.25); }`, `.post .more { display: flex; justify-content: space-between; align-items: center; color: cornflowerblue; }`, and `@media (max-width: 600px) { .blogs-container { flex-direction: column; align-items: center; } }`.',
            solution: { css: ':root { --dark: #2b2d42; }\n.container { padding: 16px; background: #edf2f4; text-align: center; }\n.blogs-container { display: flex; justify-content: center; gap: 16px; }\n.post { background: #fff; width: 200px; padding: 14px; display: flex; flex-direction: column; text-align: left; text-decoration: none; color: var(--dark); border-radius: 8px; transition: all 0.3s ease; }\n.post small { background: var(--dark); color: #fff; padding: 3px 10px; border-radius: 10px; width: fit-content; }\n.post:hover { transform: scale(1.05); box-shadow: 0 10px 12px rgba(0,0,0,0.25); }\n.post .more { display: flex; justify-content: space-between; align-items: center; color: cornflowerblue; }\n@media (max-width: 600px) { .blogs-container { flex-direction: column; align-items: center; } }' },
          },
          theoryQuestions: [
            {
              q: 'What does `object-fit: cover;` do on `.post img`?',
              options: ['Scales the image to fill its container cleanly without squishing aspect ratio', 'Hides the image on mobile', 'Adds a rounded border'],
              answer: 0,
              why: '`object-fit: cover;` crops excess edges if needed so photos fill fixed-size boxes without distortion.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Why do we add `width: fit-content;` to `.post small` inside a flex column card?',
              options: ['So the dark category pill wraps tightly around its word instead of stretching full card width', 'To hide the badge on hover', 'To center the heading'],
              answer: 0,
              why: 'Flex column children stretch full width by default; `width: fit-content` shrinks the pill badge to its text.',
            },
          ],
        },
        {
          title: '3. GitHub Concepts: Repo, Commit, Push, Branch, PR & Fork vs Clone',
          explanation: 'GitHub is a cloud platform built on top of the Git version control system for storing, managing, and collaborating on code. It gives developers safe cloud backup, team collaboration, open-source contributions, portfolio showcasing, and learning.',
          analogy: 'Think of a `Repository` like a shared Google Drive folder with a time machine: every `commit` saves a named snapshot, a `branch` lets you experiment without breaking the main copy, and a `pull request` asks teammates to review and merge your work.',
          points: [
            '`Repository (repo)`: A project folder containing all files and full revision history.',
            '`Commit`: A saved snapshot/change in your project history.',
            '`Push`: Uploading your local commits up to GitHub.',
            '`Branch`: A parallel version of a repository for developing features safely.',
            '`Pull Request (PR)`: A request to review and merge changes from one branch (or fork) into another.',
            '`Fork` vs `Clone`: `Fork` copies someone else\'s repo to your GitHub account in the cloud; `Clone` downloads a repo to your local computer.',
          ],
          syntax: 'Fork (Cloud Copy) -> Clone (Local PC) -> Branch -> Commit -> Push -> Pull Request',
          code: {
            html: '<div class="git-card">\n  <h2>GitHub Workflow Cheat-Sheet</h2>\n  <ul class="steps">\n    <li><strong>Repo:</strong> Project folder + history</li>\n    <li><strong>Commit:</strong> Save a snapshot</li>\n    <!-- Add Push, Branch, and Fork vs Clone items -->\n  </ul>\n</div>',
            css: '.git-card { background: #1e293b; color: #f8fafc; padding: 16px; border-radius: 10px; font-family: sans-serif; }\n.git-card h2 { color: #38bdf8; margin-top: 0; }\n.steps li { margin: 8px 0; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 3 Practical · Complete the GitHub Workflow Card',
            prompt: 'Add at least 3 more `<li>` items inside `.steps` documenting `Push`, `Branch`, and `Fork vs Clone` in your HTML cheat-sheet.',
            tasks: ['Add `<li>` items so `.steps` has at least 5 items covering Push, Branch, and Fork/Clone'],
            checks: ['5+ <li> steps in .steps', 'Mentions push, branch, fork/clone'],
            verify: ({ doc }) => {
              if (!doc) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const items = Array.from(doc.querySelectorAll('.steps li'));
              const txt = items.map(i => i.textContent.toLowerCase()).join(' ');
              const c1 = items.length >= 5;
              const c2 = txt.includes('push') && txt.includes('branch') && (txt.includes('fork') || txt.includes('clone'));
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Awesome GitHub reference card!' : 'Add <li> items explaining Push, Branch, and Fork vs Clone.' };
            },
            hint: 'Add `<li><strong>Push:</strong> Upload commits</li><li><strong>Branch:</strong> Parallel version</li><li><strong>Fork vs Clone:</strong> Cloud copy vs local PC download</li>`.',
            solution: { html: '<div class="git-card">\n  <h2>GitHub Workflow Cheat-Sheet</h2>\n  <ul class="steps">\n    <li><strong>Repo:</strong> Project folder + history</li>\n    <li><strong>Commit:</strong> Save a snapshot</li>\n    <li><strong>Push:</strong> Upload local commits to GitHub</li>\n    <li><strong>Branch:</strong> Safe parallel version</li>\n    <li><strong>Fork vs Clone:</strong> Cloud account copy vs local computer download</li>\n  </ul>\n</div>' },
          },
          theoryQuestions: [
            {
              q: 'What is the difference between `forking` and `cloning` a repository?',
              options: [
                'Forking copies the repo to your GitHub account online; cloning downloads a repo to your local computer',
                'Cloning deletes the online repository',
                'They mean the exact same thing',
              ],
              answer: 0,
              why: 'A fork lives in your GitHub account on the web, whereas `git clone` downloads a working copy onto your computer.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which GitHub feature lets teammates review your branch changes before merging them into `main`?',
              options: ['Pull Request', 'Git Init', 'Drag and Drop'],
              answer: 0,
              why: 'A Pull Request opens a discussion and code review before merging branches.',
            },
          ],
        },
        {
          title: '4. Deploying Static Sites to GitHub Pages',
          explanation: 'GitHub Pages is a free service that hosts static websites (`HTML`, `CSS`, and `JavaScript`) directly from a public GitHub repository. Follow four steps to publish your blog website live on the internet.',
          points: [
            'Supports ONLY static sites (`HTML`, `CSS`, `JavaScript`)—not dynamic server-side databases.',
            'Step 1 (Create Public Repo): Name it `username.github.io` for your personal site, or any name like `my-website` for a project site.',
            'Step 2 (Upload Files): Use Drag & Drop or Git CLI: `git init`, `git add .`, `git commit -m "Initial website upload"`, `git remote add origin <url>`, `git push -u origin main`.',
            'Step 3 (Enable Pages): Open `Settings` → `Pages` → Source Branch `main`, Folder `/ (root)` → Click `Save`.',
            'Step 4 (Access Live): Visit `https://username.github.io` or `https://username.github.io/repo-name`.',
          ],
          syntax: 'git init\ngit add .\ngit commit -m "Initial website upload"\ngit remote add origin https://github.com/user/username.github.io.git\ngit push -u origin main',
          code: {
            html: '<section class="deploy-box">\n  <h2>GitHub Pages Launch Plan</h2>\n  <p class="url">Live URL: https://username.github.io</p>\n  <ol class="steps">\n    <li>Create Public Repo: <code>username.github.io</code></li>\n    <!-- Add Step 2 (git add/commit/push) and Step 3 (Settings -> Pages) -->\n  </ol>\n</section>',
            css: '.deploy-box { background: #ecfdf5; border: 2px solid #10b981; padding: 16px; border-radius: 10px; font-family: sans-serif; }\n.url { background: #065f46; color: #fff; padding: 6px 12px; border-radius: 6px; display: inline-block; font-family: monospace; }',
            js: '',
            tabs: ['html', 'css'],
            defaultTab: 'html',
          },
          lab: {
            kicker: 'Topic 4 Practical · GitHub Pages Deployment Checklist',
            prompt: 'Complete the `<ol class="steps">` checklist with steps for uploading via `git push` and enabling `Settings -> Pages`.',
            tasks: ['Include at least 3 `<li>` steps in `<ol class="steps">`', 'Mention `git` upload and `Settings` → `Pages`'],
            checks: ['3+ deployment steps', 'Mentions git push & Settings Pages'],
            verify: ({ doc }) => {
              if (!doc) return { ok: false, checks: [false, false], msg: 'Preview not ready.' };
              const items = Array.from(doc.querySelectorAll('.steps li'));
              const txt = items.map(i => i.textContent.toLowerCase()).join(' ');
              const c1 = items.length >= 3;
              const c2 = txt.includes('git') && txt.includes('settings') && txt.includes('pages');
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Launch checklist ready! You know how to publish any HTML/CSS/JS site for free.' : 'Add <li> steps covering git upload and Settings -> Pages.' };
            },
            hint: 'Add `<li>Run git init, git add ., git commit, and git push</li><li>Open Settings -> Pages, select branch main, and Save</li>`.',
            solution: { html: '<section class="deploy-box">\n  <h2>GitHub Pages Launch Plan</h2>\n  <p class="url">Live URL: https://username.github.io</p>\n  <ol class="steps">\n    <li>Create Public Repo: <code>username.github.io</code></li>\n    <li>Upload files with <code>git init</code>, <code>git add .</code>, <code>git commit</code>, and <code>git push</code></li>\n    <li>Open <strong>Settings → Pages</strong>, choose branch <code>main</code>, and click Save</li>\n  </ol>\n</section>' },
          },
          theoryQuestions: [
            {
              q: 'For a personal GitHub Pages site, what must you name your public repository?',
              options: ['`username.github.io`', '`username.github.com`', '`pages-username`'],
              answer: 0,
              why: 'Personal or organization GitHub Pages sites require the exact naming format `username.github.io`.',
            },
            {
              q: 'Where in your GitHub repository do you turn on GitHub Pages hosting?',
              options: ['`Settings` tab → `Pages`', '`Issues` tab', '`Pull requests` tab'],
              answer: 0,
              why: 'Pages hosting is configured under the repository\'s `Settings` tab → `Pages` sidebar item.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Which command stages all changed files before committing them to Git?',
              options: ['`git add .`', '`git init`', '`git push`'],
              answer: 0,
              why: '`git add .` adds all new and modified files in the folder to the staging area.',
            },
          ],
        },
      ],
    },
  ],
};
