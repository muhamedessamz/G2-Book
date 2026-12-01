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
          explanation: 'Flexbox is a one-dimensional CSS layout model designed to align and distribute space among elements cleanly without relying on older float hacks or manual positioning. When you set `display: flex` or `display: inline-flex` on a parent element, it becomes a Flex Container and its immediate children automatically become Flex Items laid out along two perpendicular axes.',
          explanation_ar: 'الـ `Flexbox` ده نظام تخطيط أحادي البُعد (`1-dimensional`) في `CSS` بيساعدك ترتب العناصر وتوزّع المسافات بينها بسهولة من غير مشاكل الـ `floats`. أول ما تحط `display: flex` أو `display: inline-flex` على العنصر الأب (`Flex Container`)، كل أولاده المباشرين بيتحولوا لعناصر مرنة (`Flex Items`) ماشية على محورين عموديين على بعض.',
          analogy: 'Think of beads strung along a straight wire: the wire is your Main Axis (`main-start` to `main-end`), and the perpendicular space above and below the wire is your Cross Axis (`cross-start` to `cross-end`).',
          analogy_ar: 'تخيل خرز مربوط على سلك مستقيم: السلك نفسه هو الـ `Main Axis` (من `main-start` لـ `main-end`)، والمساحة اللي فوق وتحت السلك عمودية عليه ودي الـ `Cross Axis`.',
          commonMistake: 'Applying Flexbox properties like `justify-content` to a grandchild element or forgetting that only immediate direct children of `display: flex` become Flex Items.',
          details: [
            { heading: 'Main Axis vs. Cross Axis', text: 'Unlike `inline` or `inline-block` elements that only flow left to right, Flexbox uses a `Main Axis` (`main-start` to `main-end`, `Main-Size`) that can be horizontal or vertical depending on `flex-direction`, paired with a perpendicular `Cross Axis` (`cross-start` to `cross-end`, `Cross-Size`).' },
            { heading: 'Block vs. Inline Flex Containers', text: 'Applying `display: flex` creates a block-level flex container that stretches across the full available width, whereas `display: inline-flex` creates an inline-level flex container that shrinks tightly around its child items.' },
          ],
          points: [
            '`Flex Container`: The parent element with `display: flex` (block-level) or `display: inline-flex` (inline-level).',
            '`Flex Items`: Only the immediate direct children inside the flex container.',
            '`Main Axis`: Primary direction items flow (`main-start` → `main-end`), set by `flex-direction`.',
            '`Cross Axis`: Always perpendicular to the Main Axis (`cross-start` → `cross-end`).',
            '`Main-Size` & `Cross-Size`: Width or height along the respective axis.',
          ],
          points_ar: [
            'الـ `Flex Container`: العنصر الأب اللي واخد `display: flex` (بياخد العرض كامل) أو `display: inline-flex` (على قد محتواه بس).',
            'الـ `Flex Items`: الأولاد المباشرين بس جوه الـ `Flex Container`.',
            'الـ `Main Axis`: المحور الأساسي اللي العناصر بتترص عليه (`main-start` ← `main-end`) وبيحدده `flex-direction`.',
            'الـ `Cross Axis`: المحور العمودي دايمًا على الـ `Main Axis` (`cross-start` ← `cross-end`).',
            'الـ `Main-Size` والـ `Cross-Size`: العرض أو الارتفاع على كل محور منهم.',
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
              difficulty: 'Easy',
              options: [
                '`inline-flex` hides all child elements until hovered',
                '`display: flex` creates a block-level container (full width), while `inline-flex` creates an inline-level container',
                '`display: flex` always stacks items vertically by default',
                'There is no difference; both take 100% width',
              ],
              hintByOption: {
                0: 'Neither value hides child elements—both display children as flex items.',
                2: '`display: flex` defaults to `flex-direction: row` (horizontal), not vertical.',
                3: '`flex` behaves like a block container (full width) while `inline-flex` shrinks to content width.',
              },
              answer: 1,
              why: 'Both create flex containers, but `flex` behaves like a block element and `inline-flex` shrinks to fit its content inline.',
            },
            {
              q: 'Which statement accurately describes the Cross Axis in Flexbox?',
              difficulty: 'Medium',
              options: [
                'It is always horizontal from left to right',
                'It only exists when `flex-wrap: wrap` is enabled',
                'It is always perpendicular to the Main Axis',
                'It is controlled by the `order` property',
              ],
              hintByOption: {
                0: 'When `flex-direction: column` makes the Main Axis vertical, the Cross Axis becomes horizontal.',
                1: 'Every flex container always has both a Main Axis and a Cross Axis.',
                3: '`order` changes visual item rank, not the axes.',
              },
              answer: 2,
              why: 'The Cross Axis is always perpendicular (90 degrees) to whichever direction the Main Axis points.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Structure: `<div class="main">` has `display: flex`. Inside it is `<div class="box"><span>Hi</span></div>`. Which element is the Flex Item?',
              difficulty: 'Easy',
              options: [
                'Only the `<span>` inside `.box`',
                'Both `.box` and `<span>` equally',
                'Only `.box` (the immediate child of `.main`)',
                '`.main` itself',
              ],
              hintByOption: {
                0: '`<span>` is a grandchild of `.main`, not an immediate child.',
                1: 'Flexbox only turns direct children into flex items unless `.box` also sets `display: flex`.',
                3: '`.main` is the Flex Container (parent), not the Flex Item.',
              },
              answer: 2,
              why: 'Only immediate (direct) children of a flex container become flex items.',
            },
            {
              q: 'Spot the Bug: A student writes `.box { display: flex; }` instead of `.nav { display: flex; }`, and wonders why the `.box` cards inside `.nav` stay stacked vertically. What went wrong?',
              difficulty: 'Medium',
              options: [
                '`display: flex` must be placed on the parent container (`.nav`), not only on the child cards',
                'Flexbox requires at least 5 items before activating',
                '`.box` elements cannot sit side by side unless `float: left` is also set',
                'CSS class names cannot start with `.nav`',
              ],
              hintByOption: {
                1: 'Flexbox works with 1, 2, 3, or any number of items.',
                2: 'Flexbox replaces floats completely—never combine them on flex items.',
                3: '`.nav` is a completely valid CSS class selector.',
              },
              answer: 0,
              why: 'Flexbox uses a Parent–Child relationship: `display: flex` goes on the parent container so its direct children flow as flex items.',
            },
          ],
        },
        {
          title: '2. Parent Properties: flex-direction & justify-content',
          explanation: '`flex-direction` sets the direction of your Main Axis (`row`, `row-reverse`, `column`, or `column-reverse`). Once the Main Axis direction is chosen, `justify-content` controls how flex items are distributed along that Main Axis.',
          explanation_ar: 'خاصية `flex-direction` هي اللي بتحدد اتجاه الـ `Main Axis` (أفقي `row` ولا رأسي `column` ولا معكوس). وبعد ما تحدد المحور، خاصية `justify-content` بتتحكم في توزيع العناصر على طول الـ `Main Axis` ده.',
          analogy: 'Imagine sliding train cars along a track: `flex-direction` lays the track either East–West (`row`) or North–South (`column`), and `justify-content` parks the cars at the start, end, middle, or spaced evenly along that track.',
          analogy_ar: 'تخيل عربيات قطر على شريط: `flex-direction` بيحدد الشريط ماشي بالعرض (`row`) ولا بالطول (`column`)، و`justify-content` بيوقف العربيات في الأول، في الآخر، في النص، أو بمسافات متساوية بينهم.',
          commonMistake: 'Assuming `justify-content` always moves items horizontally—when `flex-direction: column` is active, `justify-content` aligns items vertically!',
          details: [
            { heading: 'Four Directions of flex-direction', text: '`row` (default) places items left to right; `row-reverse` flips them right to left. `column` stacks items top to bottom; `column-reverse` stacks them bottom to top.' },
            { heading: 'Six Distribution Values of justify-content', text: '`flex-start` packs items at main-start, `flex-end` at main-end, `center` in the middle, `space-between` puts equal gaps between items only, `space-around` adds half-size outer margins, and `space-evenly` gives equal gaps everywhere including edges.' },
          ],
          points: [
            '`flex-direction: row` (default) / `row-reverse` keeps the Main Axis horizontal.',
            '`flex-direction: column` / `column-reverse` flips the Main Axis vertical.',
            '`justify-content` aligns items along the Main Axis (`flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly`).',
            'When `flex-direction: column` is set, `justify-content: center` centers items vertically.',
          ],
          points_ar: [
            '`flex-direction: row` (الافتراضي) أو `row-reverse` بيخلي الـ `Main Axis` أفقي.',
            '`flex-direction: column` أو `column-reverse` بيقلب الـ `Main Axis` رأسي.',
            '`justify-content` بتوزّع العناصر على الـ `Main Axis` بقيم زي `flex-start` و`flex-end` و`center` و`space-between` و`space-around` و`space-evenly`.',
            'لو عملت `flex-direction: column`، وقتها `justify-content: center` بتوسّط العناصر رأسيًا.',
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
              difficulty: 'Easy',
              options: [
                'The horizontal Cross Axis',
                'The vertical Main Axis',
                'Both axes simultaneously',
                'Neither axis—it is ignored in column mode',
              ],
              hintByOption: {
                0: '`align-items` controls the horizontal Cross Axis when `flex-direction` is `column`.',
                2: '`justify-content` only controls the Main Axis.',
                3: '`justify-content` works in `column` mode too, distributing items top-to-bottom.',
              },
              answer: 1,
              why: '`justify-content` always works along the Main Axis, which becomes vertical when `flex-direction: column` is active.',
            },
            {
              q: 'What is the visual order of items `[1, 2, 3]` when `flex-direction: row-reverse` is applied?',
              difficulty: 'Easy',
              options: [
                '1, 2, 3 aligned on the left',
                '1, 2, 3 stacked vertically',
                '3, 2, 1 aligned from right to left',
                '2, 1, 3 centered',
              ],
              hintByOption: {
                0: 'That is `flex-direction: row` (the default).',
                1: 'Vertical stacking requires `column` or `column-reverse`.',
                3: '`row-reverse` reverses the entire sequence from right to left.',
              },
              answer: 2,
              why: '`flex-direction: row-reverse` reverses the Main Axis so items start from the right edge (`3, 2, 1` left-to-right visually).',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: You want the first navbar item touching the left edge, the last item touching the right edge, and equal space between items. Which value completes `justify-content: _____;`?',
              difficulty: 'Easy',
              options: ['`space-around`', '`center`', '`flex-end`', '`space-between`'],
              hintByOption: {
                0: '`space-around` also puts space before the first item and after the last item.',
                1: '`center` bunches all items together in the middle.',
                2: '`flex-end` packs all items against the right edge.',
              },
              answer: 3,
              why: '`space-between` pushes outer items to the edges and divides the remaining space evenly between items.',
            },
            {
              q: 'Predict Output: `.main { display: flex; flex-direction: column; height: 300px; justify-content: flex-end; }` places three 40px boxes where?',
              difficulty: 'Challenge',
              options: [
                'Packed together at the bottom of the container',
                'Packed together at the right edge of the container',
                'Stretched to fill the full 300px height',
                'Spread from top to bottom with gaps',
              ],
              hintByOption: {
                1: 'Because `flex-direction` is `column`, `main-end` is the bottom, not the right edge.',
                2: '`justify-content` does not stretch items.',
                3: 'Spreading from top to bottom would require `space-between`.',
              },
              answer: 0,
              why: 'In `column` mode, the Main Axis runs top to bottom, so `justify-content: flex-end` moves all items to the bottom.',
            },
          ],
        },
        {
          title: '3. Parent Properties: align-items, flex-wrap & align-content',
          explanation: 'While `justify-content` aligns items along the Main Axis, `align-items` aligns them across the perpendicular Cross Axis (`stretch` by default). When flex items exceed the container width, `flex-wrap: wrap` allows them to wrap onto multiple lines, and `align-content` distributes those wrapped lines.',
          explanation_ar: 'زي ما `justify-content` بتظبط الـ `Main Axis`، خاصية `align-items` بتظبط المحاذاة على الـ `Cross Axis` (وقيمتها الافتراضية `stretch`). ولو العناصر كبرت وطلعت بره الصندوق، `flex-wrap: wrap` بتخليها تنزل سطر جديد، ووقتها `align-content` بتتحكم في توزيع السطور دي مع بعض.',
          analogy: 'Think of writing words in a notebook: `flex-wrap: nowrap` keeps writing right off the edge of the paper on one giant line, while `flex-wrap: wrap` cleanly wraps to the next line when you run out of room.',
          analogy_ar: 'زي الكتابة في كراسة: `flex-wrap: nowrap` بتخليك تكتب في سطر واحد وتطلع بره الورقة، إنما `flex-wrap: wrap` بتنزل الكلام سطر جديد أول ما السطر يتملي.',
          commonMistake: 'Using `align-content` on a single-line flex container (`flex-wrap: nowrap`)—`align-content` only works when there are two or more wrapped lines!',
          details: [
            { heading: 'Cross-Axis Values of align-items', text: '`stretch` (default) pulls items across the full cross-size if they have no fixed height/width. `flex-start`, `flex-end`, and `center` align items without stretching, while `baseline` aligns items by their text baseline.' },
            { heading: 'Wrapping Lines & Multi-Line Alignment', text: '`flex-wrap: nowrap` (default) forces all items onto a single line (risking overflow). `flex-wrap: wrap` wraps overflow onto new rows, `wrap-reverse` reverses the wrap direction, and `align-content` (`center`, `space-between`, etc.) aligns those multiple rows.' },
          ],
          points: [
            '`align-items`: Cross-Axis alignment (`stretch` default, `flex-start`, `flex-end`, `center`, `baseline`).',
            '`flex-wrap`: `nowrap` (default — single line, may overflow), `wrap` (multi-line), `wrap-reverse`.',
            '`align-content`: Aligns multiple wrapped lines along the Cross Axis (requires `flex-wrap: wrap`).',
            '`gap`: Adds clean spacing between flex items without extra margins.',
          ],
          points_ar: [
            '`align-items`: محاذاة على الـ `Cross Axis` (`stretch` الافتراضية، و`flex-start` و`flex-end` و`center` و`baseline`).',
            '`flex-wrap`: `nowrap` (الافتراضية — سطر واحد وممكن يخرج بره)، `wrap` (ينزل سطر جديد)، `wrap-reverse` (يعكس ترتيب السطور).',
            '`align-content`: بتنسّق السطور المتعددة مع بعض (لازم يكون فيه `flex-wrap: wrap`).',
            '`gap`: بتضيف مسافات منتظمة بين العناصر.',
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
              difficulty: 'Easy',
              options: ['`flex-start`', '`center`', '`stretch`', '`baseline`'],
              hintByOption: {
                0: '`flex-start` packs items at the top without stretching them.',
                1: '`center` must be set explicitly.',
                3: '`baseline` aligns items by text baseline only when requested.',
              },
              answer: 2,
              why: 'By default, `align-items: stretch` stretches flex items across the Cross Axis unless they have a fixed size.',
            },
            {
              q: 'Which statement about `flex-wrap: nowrap` is true?',
              difficulty: 'Medium',
              options: [
                'It prevents items from overflowing by shrinking container padding',
                'It keeps all items on a single line even if they overflow the container',
                'It automatically wraps items onto two rows',
                'It reverses the HTML DOM order',
              ],
              hintByOption: {
                0: '`nowrap` does not stop items from overflowing when they cannot shrink enough.',
                2: 'Wrapping onto multiple rows requires `flex-wrap: wrap`.',
                3: '`nowrap` never alters HTML DOM order.',
              },
              answer: 1,
              why: '`flex-wrap: nowrap` (the default) forces all items onto one line, which can cause overflow on narrow screens.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the Bug: A developer writes `.main { display: flex; align-content: space-between; height: 400px; }` for 3 small boxes, but nothing moves vertically. Why?',
              difficulty: 'Challenge',
              options: [
                '`align-content` only distributes multiple wrapped lines—`flex-wrap: wrap` is missing (or use `align-items` for 1 line)',
                '`align-content` only works on `<p>` tags',
                '`height: 400px` is too tall for Flexbox',
                '`space-between` is only valid in `grid-template-columns`',
              ],
              hintByOption: {
                1: 'Flexbox works on any container element.',
                2: 'Extra height is actually required to see vertical alignment.',
                3: '`space-between` is a standard `align-content` and `justify-content` value.',
              },
              answer: 0,
              why: '`align-content` aligns multiple flex lines along the Cross Axis, so it has no effect on a single unwrapped line.',
            },
            {
              q: 'Missing Code: Six 120px cards overflow past the right edge of a 400px flex row. Which rule makes them wrap cleanly onto a second row?',
              difficulty: 'Easy',
              options: ['`flex-wrap: wrap;`', '`flex-wrap: nowrap;`', '`align-items: baseline;`', '`order: 0;`'],
              hintByOption: {
                1: '`nowrap` is the default that causes single-line overflow.',
                2: '`baseline` aligns text baselines on the Cross Axis without wrapping.',
                3: '`order` reorders items visually without enabling wrapping.',
              },
              answer: 0,
              why: '`flex-wrap: wrap;` allows overflowing items to wrap onto new lines cleanly.',
            },
          ],
        },
        {
          title: '4. Child Properties: align-self & order',
          explanation: 'While parent properties control the whole group, Flexbox child properties target individual items. `align-self` lets a single flex item override the parent container\'s `align-items`, and `order` changes an item\'s visual rank without touching the HTML.',
          explanation_ar: 'بعد خصائص الأب، فيه خصائص بتتحط على الـ `Flex Item` نفسه عشان تتحكم فيه لوحده. خاصية `align-self` بتخلي عنصر واحد يكسر قاعدة `align-items` بتاعة الأب، وخاصية `order` بتغير ترتيبه على الشاشة من غير ما تعدّل سطر واحد في الـ `HTML`.',
          analogy: 'Imagine a class standing in a straight line against the front wall (`align-items: flex-start`), except one student steps to the back wall (`align-self: flex-end`), and another student with ticket `-1` (`order: -1`) moves to the front of the queue.',
          analogy_ar: 'زي طابور الفصل: الكل واقف قدام (`align-items: flex-start`) ما عدا طالب واحد راح وقف في آخر الطابور (`align-self: flex-end`)، وطالب تاني معاه رقم `-1` (`order: -1`) طلع يقف أول واحد في الصف.',
          commonMistake: 'Thinking `order` rewrites the HTML DOM order or screen-reader order—it only changes visual display order on screen, and items default to `order: 0`.',
          watchOut: 'CSS `order` and `row-reverse` disconnect visual reading order from Keyboard Tab order (`Tab` still follows original HTML source order). Never use `order` to fix broken HTML logical sequence.',
          quickRef: [
            ['`align-self`', 'Overrides parent `align-items` on one child', '`.box1 { align-self: flex-end; }`'],
            ['`order`', 'Moves visual slot (default `0`, `-1` jumps first)', '`.box3 { order: -1; }`'],
          ],
          details: [
            { heading: 'Overriding Cross-Axis Alignment with align-self', text: '`align-self` accepts `auto` (inherits from parent `align-items`), `flex-start`, `flex-end`, `center`, `baseline`, and `stretch` (default) to position one specific child differently.' },
            { heading: 'Visual Reordering with order', text: 'Every flex item starts with `order: 0`. Lower numbers appear earlier—so setting `.box5 { order: -1; }` pulls Box 5 ahead of all `0`-ordered siblings, and `.box1 { order: 6; }` sends Box 1 to the end.' },
          ],
          points: [
            '`align-self`: Overrides `align-items` for one item (`auto`, `flex-start`, `flex-end`, `center`, `baseline`, `stretch`).',
            '`order`: Default is `0`; lower numbers (including negative values like `-1`) appear first.',
            '`order` changes visual rendering order ONLY—the HTML DOM structure stays unchanged.',
          ],
          points_ar: [
            '`align-self`: بتغيّر محاذاة عنصر واحد على الـ `Cross Axis` (`auto` أو `flex-start` أو `flex-end` أو `center` أو `baseline` أو `stretch`).',
            '`order`: قيمتها الافتراضية `0`؛ الأرقام الأصغر (حتى السالب زي `-1`) بتظهر الأول.',
            '`order` بتغيّر الشكل الظاهر بس من غير ما تعدّل ترتيب عناصر الـ `HTML` في الـ `DOM`.',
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
              difficulty: 'Easy',
              options: [
                'No — it only changes the visual order on screen while keeping DOM order unchanged',
                'Yes — the browser moves the HTML tag to the top of the parent element',
                'Yes — JavaScript re-sorts `childNodes` automatically when `order` is set',
                'Only inside CSS Grid containers, never in Flexbox',
              ],
              hintByOption: {
                1: '`order` never alters the HTML DOM tree or tab/screen-reader order.',
                2: '`order` is pure CSS visual positioning, not DOM mutation.',
                3: '`order` works in both Flexbox and Grid as visual layout only.',
              },
              answer: 0,
              why: 'CSS `order` only affects visual display; screen readers and HTML DOM order remain unchanged.',
            },
            {
              q: 'Which property overrides `align-items` for a single flex child item?',
              difficulty: 'Easy',
              options: ['`justify-self`', '`align-self`', '`align-content`', '`flex-order`'],
              hintByOption: {
                0: '`justify-self` is ignored on Flexbox items (used in CSS Grid).',
                2: '`align-content` is a parent property for multiple wrapped lines.',
                3: 'There is no `flex-order` property; the property is simply `order`.',
              },
              answer: 1,
              why: '`align-self` overrides the parent container\'s `align-items` for that individual child.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Output: Three flex items have `order: 2`, no `order` set (default), and `order: -1`. In what order do they appear visually?',
              difficulty: 'Medium',
              options: [
                'The `order: 2` item, then default, then `-1`',
                'The default (`0`) item first, then `2`, then `-1`',
                'The `order: -1` item first, then the default (`0`) item, then `order: 2`',
                'All three stack on top of each other',
              ],
              hintByOption: {
                0: 'Higher `order` numbers appear later, not first.',
                1: 'Negative numbers are lower than the default `0`, so `-1` comes before `0`.',
                3: '`order` places items sequentially along the Main Axis without overlapping.',
              },
              answer: 2,
              why: 'Items sort from lowest `order` to highest: `-1` → `0` (default) → `2`.',
            },
            {
              q: 'Spot the Bug: A student puts `.main { align-self: center; }` on the parent flex container to center one specific card, and it fails. What is the bug?',
              difficulty: 'Medium',
              options: [
                '`align-self` belongs on the child flex item (e.g. `.box2`), not the parent `.main` container',
                '`align-self` only accepts pixel values like `20px`',
                '`.main` needs `position: absolute` first',
                '`align-self` only works when `flex-wrap: wrap` is set',
              ],
              hintByOption: {
                1: '`align-self` takes alignment keywords (`center`, `flex-start`, `flex-end`, `stretch`, `baseline`, `auto`).',
                2: 'Flex items do not need `position: absolute`.',
                3: '`align-self` works on single-line and multi-line flex containers alike.',
              },
              answer: 0,
              why: '`align-self` is a Child Property and must be declared on the individual flex item.',
            },
          ],
        },
        {
          title: '5. Child Sizing: flex-grow, flex-basis, flex-shrink & flex',
          explanation: 'Flexbox lets individual items expand, start at a chosen size, or refuse to shrink when space gets tight. `flex-grow` controls how leftover space is shared, `flex-basis` sets the initial size before space distribution, and `flex-shrink` controls how items compress when the container narrows.',
          explanation_ar: 'الـ `Flexbox` بيديك تحكم كامل في مقاسات كل عنصر جوه الصندوق: `flex-grow` بتحدد العنصر ياخد قد إيه من المساحة الفاضية الزيادة، و`flex-basis` بتحدد مقاسه المبدئي قبل التوزيع، و`flex-shrink` بتتحكم في انكماشه لو المكان ضاق.',
          analogy: 'Think of splitting a pizza (`flex-container`): `flex-basis` is the starting slice everyone is promised (`200px`), `flex-grow` is how many extra leftover slices each person claims (`1`, `2`, `4`), and `flex-shrink: 0` means "do not shrink my slice even if the box is small!"',
          analogy_ar: 'تخيل بتقسموا بيتزا: `flex-basis` ده الحجم الأساسي اللي كل واحد بيبدأ بيه، و`flex-grow` ده نصيب كل واحد في القطع الزيادة، ولو حطيت `flex-shrink: 0` يعني بتقول "محدش يصغّر حتتي مهما الصندوق ضاق!".',
          commonMistake: 'Writing `flex: 1` thinking it sets `flex-shrink: 0`—`flex: 1` actually sets `flex-grow: 1`, `flex-shrink: 1`, `flex-basis: 0%` (allowing shrinking). Use `flex: 1 0 200px` or `flex-shrink: 0` to lock minimum size.',
          details: [
            { heading: 'flex-grow & flex-basis', text: '`flex-grow` defaults to `0` (items do not expand). Setting `1` shares extra space evenly, while higher numbers like `2` or `4` take proportionally larger shares. `flex-basis` (default `auto`) sets an item\'s initial main-size (like `200px`) before free space is distributed.' },
            { heading: 'flex-shrink & the flex Shorthand', text: '`flex-shrink` defaults to `1` (items shrink when space runs short). Setting `flex-shrink: 0` stops an item from shrinking below its `flex-basis`. All three combine in one shorthand: `flex: grow shrink basis;` (for example `flex: 2 0 200px;`).' },
          ],
          points: [
            '`flex-grow` (default `0`): Growth ratio when extra free space exists (`1`, `2`, `4`).',
            '`flex-basis` (default `auto`): Initial size before remaining space is distributed (e.g. `200px`).',
            '`flex-shrink` (default `1`): Shrink ratio when tight; `0` prevents shrinking.',
            'Shorthand `flex: grow shrink basis;` — e.g. `flex: 2 0 200px;`.',
          ],
          points_ar: [
            '`flex-grow` (الافتراضي `0`): نسبة تمدد العنصر لو فيه مساحة فاضية (`1` أو `2` أو `4`).',
            '`flex-basis` (الافتراضي `auto`): المقاس المبدئي للعنصر قبل توزيع المساحة الباقية (زي `200px`).',
            '`flex-shrink` (الافتراضي `1`): نسبة الانكماش لو المكان ضاق؛ `0` بتمنع الانكماش تمامًا.',
            'الاختصار `flex: grow shrink basis;` — زي `flex: 2 0 200px;`.',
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
              difficulty: 'Easy',
              options: ['`flex-grow: 0;`', '`flex-wrap: nowrap;`', '`flex-shrink: 0;`', '`order: 0;`'],
              hintByOption: {
                0: '`flex-grow: 0` stops an item from expanding into extra space, not from shrinking.',
                1: '`flex-wrap: nowrap` keeps items on one line, which actually forces shrinking when space runs out.',
                3: '`order: 0` only controls visual order.',
              },
              answer: 2,
              why: '`flex-shrink` defaults to `1`; setting it to `0` disables shrinking.',
            },
            {
              q: 'True or False: `flex-basis` sets the maximum width of a flex item.',
              difficulty: 'Medium',
              options: [
                'True — items can never grow larger than `flex-basis`',
                'False — `flex-basis` sets the initial size before free space is distributed',
                'True — unless `order` is negative',
                'False — `flex-basis` sets the gap between items',
              ],
              hintByOption: {
                0: 'Items with `flex-grow > 0` can grow larger than their `flex-basis`.',
                2: '`order` has no effect on `flex-basis`.',
                3: '`gap` sets spacing between items; `flex-basis` sets an item\'s initial size.',
              },
              answer: 1,
              why: '`flex-basis` defines the initial starting size of a flex item before `flex-grow` or `flex-shrink` adjusts it.',
            },
          ],
          practicalQuestions: [
            {
              q: 'In `.box2 { flex: 2 0 200px; }`, what does each value represent?',
              difficulty: 'Medium',
              options: [
                '`order: 2`, `gap: 0`, `width: 200px`',
                '`flex-grow: 2`, `flex-shrink: 0`, `flex-basis: 200px`',
                '`flex-shrink: 2`, `flex-grow: 0`, `min-width: 200px`',
                '`columns: 2`, `flex-basis: 0`, `max-width: 200px`',
              ],
              hintByOption: {
                0: 'The `flex` shorthand does not set `order` or `gap`.',
                2: 'Grow always comes BEFORE shrink in the `flex` shorthand (`grow shrink basis`).',
                3: '`flex` controls grow, shrink, and basis — not columns or max-width.',
              },
              answer: 1,
              why: 'The `flex` shorthand follows the exact order: `grow shrink basis`.',
            },
            {
              q: 'Predict Output: A 400px flex row has `.a { flex-grow: 1; }` and `.b { flex-grow: 3; }` (both starting at 0px content). How much width does `.b` receive?',
              difficulty: 'Challenge',
              options: ['100px (1/4 of 400px)', '200px (half)', '300px (3/4 of 400px)', '400px (full width)'],
              hintByOption: {
                0: '100px goes to `.a` (`1` part out of `1 + 3 = 4` total parts).',
                1: 'Equal halves would require both items to have the same `flex-grow` value.',
                3: 'Both items share the 400px proportionally; `.b` cannot take 100% alone.',
              },
              answer: 2,
              why: 'Total grow parts = `1 + 3 = 4`. `.b` receives `3/4` of `400px` = `300px`.',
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
          explanation: 'CSS Grid is a two-dimensional (2D) layout system that lets you control both columns and rows at the same time—unlike Flexbox, which is mainly a one-dimensional system. Before CSS Grid, developers relied on CSS floats for page layouts, which caused fragile bugs that Grid eliminates cleanly.',
          explanation_ar: 'الـ `CSS Grid` ده نظام تخطيط ثنائي الأبعاد (`2-dimensional`) بيتحكم في الأعمدة والصفوف مع بعض في نفس الوقت—على عكس الـ `Flexbox` اللي بيركز على بُعد واحد. قبل الـ `Grid`، المبرمجين كانوا بيستخدموا الـ `floats` ودي كانت بتعمل مشاكل كتير اختفت تمامًا مع الـ `CSS Grid`.',
          analogy: 'Flexbox is like arranging books along a single shelf; CSS Grid is like building a full bookcase where you control every vertical divider (column) and horizontal shelf (row) together.',
          analogy_ar: 'الـ `Flexbox` زي رص الكتب على رف واحد، إنما الـ `CSS Grid` زي تصميم مكتبة كاملة بتتحكم فيها في الصفوف والأعمدة مع بعض في نفس اللحظة.',
          commonMistake: 'Thinking CSS Grid replaces Flexbox completely—in real projects, developers often use CSS Grid for the outer 2D page layout and Flexbox inside individual cards or navbars.',
          quickRef: [
            ['`display: grid;`', 'Full-width 2D grid container', '`.layout { display: grid; }`'],
            ['`display: inline-grid;`', 'Shrink-to-fit inline grid container', '`.badge-grid { display: inline-grid; }`'],
            ['`1fr` / `repeat()`', 'Fractional track sizing & repetition helper', '`repeat(3, 1fr)`'],
          ],
          details: [
            { heading: 'Four Float Problems Solved by Grid', text: 'Using CSS Grid removes the need for `clearfix` hacks, prevents parent elements from collapsing to zero height, avoids unexpected wrapping behavior, and gives you exact control over item placement.' },
            { heading: 'display: grid vs. display: inline-grid', text: '`display: grid` creates a block-level grid container that expands to fill 100% of available width. `display: inline-grid` creates an inline-level grid container that only takes the width required by its tracks and sits inline with adjacent content.' },
          ],
          points: [
            'Two-dimensional layout system controlling both columns and rows simultaneously.',
            'Eliminates float problems: no clearfix hacks, no collapsing parents, no surprise wrapping, exact placement.',
            '`display: grid`: Creates a block-level grid container (takes full available width).',
            '`display: inline-grid`: Creates an inline-level grid container (takes only necessary width).',
          ],
          points_ar: [
            'نظام تخطيط ثنائي الأبعاد (`2D`) بيتحكم في الأعمدة والصفوف في وقت واحد.',
            'حل مشاكل الـ `floats`: مفيش `clearfix` ولا انهيار ارتفاع الأب (`collapsing parent`) ولا التفاف مفاجئ.',
            '`display: grid`: بيعمل حاوية `block-level` بتاخد العرض المتاح كله.',
            '`display: inline-grid`: بيعمل حاوية `inline-level` بتاخد العرض اللازم للمحتوى بس.',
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
              q: 'What is a primary advantage of CSS Grid over float-based layouts?',
              difficulty: 'Easy',
              options: [
                'It allows 3D hardware-accelerated gaming physics',
                'It eliminates clearfix hacks and collapsing parent containers',
                'It requires JavaScript to draw columns',
                'It only works inside HTML `<table>` tags',
              ],
              hintByOption: {
                0: 'CSS Grid is a 2D page layout system, not a 3D physics engine.',
                2: 'CSS Grid is pure CSS with zero JavaScript required.',
                3: 'CSS Grid works on any HTML container like `<div>`, `<section>`, or `<main>`.',
              },
              answer: 1,
              why: 'CSS Grid natively manages 2D rows and columns without float collapse or clearfix workarounds.',
            },
            {
              q: 'CSS Grid is best described as a:',
              difficulty: 'Easy',
              options: [
                'One-dimensional layout system',
                'JavaScript DOM framework',
                'Two-dimensional layout system',
                'Browser debugging extension',
              ],
              hintByOption: {
                0: 'Flexbox is 1D; CSS Grid controls both columns and rows (2D).',
                1: 'CSS Grid is built directly into CSS3, not JavaScript.',
                3: 'DevTools (`F12`) is the debugging tool; CSS Grid is a layout specification.',
              },
              answer: 2,
              why: 'CSS Grid handles both columns and rows at the same time, making it a 2D layout system.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: You want a compact 3-column badge grid that does NOT stretch to 100% page width. Which declaration should you use?',
              difficulty: 'Medium',
              options: [
                '`display: grid;`',
                '`display: block;`',
                '`display: inline-grid;`',
                '`float: none;`',
              ],
              hintByOption: {
                0: '`display: grid` creates a block-level container that takes 100% available width.',
                1: '`display: block` does not activate CSS Grid tracks.',
                3: '`float: none` disables floating without creating a grid.',
              },
              answer: 2,
              why: '`display: inline-grid` behaves inline while arranging its children in a 2D grid.',
            },
            {
              q: 'Spot the Bug: A developer sets `grid-template-columns: 100px 100px;` on `.box-wrap`, but the boxes stay stacked vertically with no columns. What is missing?',
              difficulty: 'Easy',
              options: [
                '`display: grid;` (or `inline-grid`) on `.box-wrap`',
                '`clearfix: both;`',
                '`box-sizing: content-box;`',
                '`margin: auto;` on every box',
              ],
              hintByOption: {
                1: '`clearfix` is an old float hack and not even a CSS property.',
                2: '`box-sizing` changes padding/border math, not grid activation.',
                3: '`margin: auto` centers blocks without turning on CSS Grid.',
              },
              answer: 0,
              why: 'Grid properties like `grid-template-columns` only take effect when `display: grid` or `display: inline-grid` is set on the container.',
            },
          ],
        },
        {
          title: '2. CSS Grid Anatomy (Lines, Tracks, Cells, Areas & Axes)',
          explanation: 'Every CSS Grid shares five clear structural parts: Grid Lines divide the grid into rows and columns, Grid Tracks are the spaces between adjacent lines, Grid Cells are individual units, Grid Areas combine multiple cells, and everything sits along the Inline and Block axes.',
          explanation_ar: 'أي `CSS Grid` بيتكون من 5 مصطلحات أساسية لازم تفرق بينهم: `Grid Lines` (الخطوط الفاصلة)، `Grid Tracks` (الصف أو العمود اللي بين خطين)، `Grid Cell` (الخلية الواحدة)، `Grid Area` (مجموعة خلايا مدموجة)، والمحورين `Inline Axis` و`Block Axis`.',
          analogy: 'Think of a spreadsheet like Excel: the dotted grid dividers are Grid Lines, an entire vertical column or horizontal row is a Grid Track, one single box like B2 is a Grid Cell, and dragging to highlight a big block of cells makes a Grid Area.',
          analogy_ar: 'تخيل شيت إكسيل: الخطوط الرفيعة دي هي الـ `Grid Lines`، والعمود الكامل أو الصف الكامل اسمه `Grid Track`، والمربع الواحد هو `Grid Cell`، ولما تظلل كذا مربع مع بعض بتعمل `Grid Area`.',
          commonMistake: 'Confusing a Grid Track with a Grid Gap—a Track is the column or row holding your items, whereas a Gap is the empty spacing between tracks.',
          details: [
            { heading: 'Lines, Tracks, Cells & Areas', text: 'Grid Lines are the horizontal (Row Lines) and vertical (Column Lines) boundaries. A Grid Track is the strip between two adjacent lines (a vertical Column Track or horizontal Row Track). A Grid Cell is one single intersection unit, while a Grid Area merges multiple adjacent cells into one larger rectangle.' },
            { heading: 'Inline Axis vs. Block Axis', text: 'In left-to-right (LTR) languages, the `Inline Axis` runs horizontally from left to right, and the `Block Axis` runs vertically from top to bottom. Knowing these two axes makes `justify-*` and `align-*` effortless.' },
          ],
          points: [
            '`Grid Lines`: Horizontal row lines and vertical column lines forming boundaries (numbered from `1`).',
            '`Grid Track`: Space between two adjacent lines — either a vertical `Column Track` or horizontal `Row Track`.',
            '`Grid Cell`: A single unit where one column and one row intersect.',
            '`Grid Area`: A rectangular space formed by combining multiple grid cells.',
            '`Inline Axis` = horizontal (left to right); `Block Axis` = vertical (top to bottom).',
          ],
          points_ar: [
            '`Grid Lines`: الخطوط الفاصلة الأفقية والرأسية اللي بتقسّم الشبكة (بتبدأ ترقيم من `1`).',
            '`Grid Track`: المساحة بين خطين متجاورين — إما `Column Track` (عمود) أو `Row Track` (صف).',
            '`Grid Cell`: خلية واحدة ناتجة عن تقاطع صف مع عمود.',
            '`Grid Area`: مساحة مستطيلة أكبر مكونة من كذا خلية مع بعض.',
            '`Inline Axis`: أفقي (من الشمال لليمين)؛ `Block Axis`: رأسي (من فوق لتحت).',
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
            prompt: 'Verify how column tracks and row tracks intersect into cells—change `grid-template-columns` to `1fr 1fr 1fr` to create 3 column tracks!',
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
              difficulty: 'Easy',
              options: [
                'Only horizontal rows',
                'Only the empty gap between cells',
                'Both grid columns and grid rows (spaces between adjacent grid lines)',
                'Only the outer border of the page',
              ],
              hintByOption: {
                0: 'Tracks include columns as well as rows.',
                1: 'Spaces between tracks are controlled by `gap`, not called tracks.',
                3: 'Tracks are the columns and rows inside the grid.',
              },
              answer: 2,
              why: 'Grid tracks are the spaces between two adjacent grid lines—either column tracks or row tracks.',
            },
            {
              q: 'What is the difference between a Grid Cell and a Grid Area?',
              difficulty: 'Medium',
              options: [
                'A Grid Cell is a single unit, whereas a Grid Area is a rectangular group of combined cells',
                'A Grid Area is always smaller than a Grid Cell',
                'Grid Cells only exist in Flexbox',
                'They are two identical words for a Grid Line',
              ],
              hintByOption: {
                1: 'A Grid Area combines multiple cells, so it is larger than (or equal to) a single cell.',
                2: 'Cells belong to CSS Grid.',
                3: 'Lines are the dividers; cells and areas are the regions inside.',
              },
              answer: 0,
              why: 'A single intersection of one row and one column is a cell; merging multiple cells forms a grid area.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Structure: In CSS Grid (for LTR languages like English), which direction does the Inline Axis run?',
              difficulty: 'Easy',
              options: [
                'Horizontally (left to right)',
                'Vertically (top to bottom)',
                'Diagonally across cells',
                'Counterclockwise around the container',
              ],
              hintByOption: {
                1: 'Top to bottom is the Block Axis.',
                2: 'CSS Grid axes are strictly horizontal and vertical.',
                3: 'Layout axes are straight, never circular.',
              },
              answer: 0,
              why: 'The inline axis runs horizontally (left to right in LTR languages), while the block axis runs vertically.',
            },
            {
              q: 'Predict Count: If you draw a grid with 3 vertical column tracks and 2 horizontal row tracks, how many individual Grid Cells are created?',
              difficulty: 'Medium',
              options: ['5 cells', '6 cells', '12 cells', '3 cells'],
              hintByOption: {
                0: 'Multiply columns × rows (`3 × 2`), do not add them (`3 + 2`).',
                2: 'That would be `4 × 3` (which is the number of grid lines, not tracks).',
                3: 'Each of the 2 rows holds 3 cells.',
              },
              answer: 1,
              why: '3 columns × 2 rows = 6 individual Grid Cells.',
            },
          ],
        },
        {
          title: '3. grid-template-columns: px, auto, repeat() & fr',
          explanation: '`grid-template-columns` defines both the number of columns and their widths inside your grid container. You can choose fixed pixel sizes (`px`), content-aware `auto`, flexible fractional units (`fr`), or the concise `repeat()` function.',
          explanation_ar: 'خاصية `grid-template-columns` هي اللي بتحدد عدد الأعمدة وعرض كل عمود في الشبكة. عندك كذا وحدة مرنة تقدر تستخدمها: مقاسات ثابتة بالـ `px`، أو كلمة `auto`، أو وحدة الكسور `fr`، وكمان دالة `repeat()` عشان متكررش الكود.',
          analogy: 'Think of slicing a cake across a tray: `100px 150px 200px` uses a ruler for exact centimeter slices, while `1fr 2fr` says "cut whatever cake is left into 3 equal shares—give the first person 1 share and the second person 2 shares."',
          analogy_ar: 'تخيل بتقطع تورتة: `100px 150px 200px` زي ما تقيس بالمسطرة مقاسات ثابتة، إنما `1fr 2fr` يعني اقسم الباقي 3 أجزاء متساوية، الأول ياخد جزء والتاني ياخد جزئين مهما كان حجم الصينية.',
          commonMistake: 'Writing `repeat(3 1fr)` without a comma—`repeat()` requires a comma between the count and track size: `repeat(3, 1fr)`.',
          details: [
            { heading: 'Absolute px & auto Sizing', text: '`grid-template-columns: 100px 150px 200px;` builds 3 exact columns. Using `auto` lets the browser size columns from content or leftover space (`100px auto 200px` fills the middle; `auto auto auto` shares space equally).' },
            { heading: 'Fractional Unit (fr) & repeat()', text: '`fr` distributes available space proportionally (`1fr 1fr 1fr` creates 3 equal columns; `1fr 2fr` splits space 1/3 and 2/3). `repeat()` avoids repetition—write `repeat(3, auto)` or `repeat(3, 1fr)` instead of typing the value three times.' },
          ],
          points: [
            'Fixed `px`: `grid-template-columns: 100px 150px 200px;` sets 3 exact pixel widths.',
            '`auto`: Browser determines width from content and available space (`100px auto 200px`).',
            '`repeat(count, size)`: Concise shorthand like `repeat(3, auto)` or `repeat(3, 1fr)`.',
            '`fr` (Fraction): Splits available space proportionally (`1fr 2fr` = 1 part vs 2 parts).',
          ],
          points_ar: [
            'وحدات `px` ثابتة: `100px 150px 200px` بتعمل 3 أعمدة بمقاسات محددة بالبيكسل.',
            '`auto`: المتصفح بيحدد عرض العمود تلقائي حسب المحتوى والمساحة الفاضية (`100px auto 200px`).',
            '`repeat(count, size)`: اختصار لتكرار الأعمدة زي `repeat(3, auto)` أو `repeat(3, 1fr)`.',
            'وحدة `fr` (`Fraction`): بتوزّع المساحة الفاضية بنسب متناسبة زي `1fr 2fr`.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const ok = cols.length === 3 && Math.abs(cols[0] - cols[1]) < 2 && /repeat\s*\(\s*3\s*,\s*1fr\s*\)/.test(clean);
              return { ok, checks: [ok], msg: ok ? 'Clean! All three columns now adapt equally to any screen width.' : 'Use grid-template-columns: repeat(3, 1fr); inside .grid.' };
            },
            hint: 'Write `grid-template-columns: repeat(3, 1fr);`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 16px; text-align: center; border-radius: 6px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'What does the `fr` unit stand for in CSS Grid?',
              difficulty: 'Easy',
              options: ['Frame', 'Font-relative', 'Fixed ratio', 'Fraction'],
              hintByOption: {
                0: '`fr` stands for Fraction, not Frame.',
                1: 'Font-relative units are `em` and `rem`.',
                2: '`fr` is flexible, not fixed.',
              },
              answer: 3,
              why: '`fr` stands for Fraction and distributes available free space proportionally.',
            },
            {
              q: 'What does `grid-template-columns: 100px 200px 300px;` create?',
              difficulty: 'Easy',
              options: [
                'Three columns with widths 100px, 200px, and 300px',
                'Three rows with heights 100px, 200px, and 300px',
                'Three equal-width columns',
                'A single 600px gap',
              ],
              hintByOption: {
                1: 'Row heights are set by `grid-template-rows`, not `grid-template-columns`.',
                2: '100px, 200px, and 300px are three different widths.',
                3: 'Spaces are set by `gap`, not `grid-template-columns`.',
              },
              answer: 0,
              why: 'Each space-separated value in `grid-template-columns` defines the width of one column.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Width: In a `600px` wide grid with `gap: 0;` and `grid-template-columns: 100px auto 200px;`, how wide is the middle `auto` column?',
              difficulty: 'Medium',
              options: ['150px', '300px', '100px', '600px'],
              hintByOption: {
                0: 'Subtract both `100px` and `200px` from `600px`.',
                2: '100px is the first column, leaving `600 - 100 - 200` for the middle.',
                3: '600px is the total width of all three columns combined.',
              },
              answer: 1,
              why: '`600px - 100px - 200px = 300px`, which the `auto` middle column expands to fill.',
            },
            {
              q: 'Spot the Bug: A student writes `grid-template-columns: repeat(4 1fr);` and the grid refuses to show 4 columns. Why?',
              difficulty: 'Medium',
              options: [
                '`repeat()` requires a comma between count and track size: `repeat(4, 1fr)`',
                '`1fr` cannot be used inside `repeat()`',
                '`repeat()` only works up to 3 columns',
                'You must write `4px` instead of `4`',
              ],
              hintByOption: {
                1: '`repeat(3, 1fr)` and `repeat(4, 1fr)` are among the most common Grid patterns.',
                2: '`repeat()` accepts any positive integer count.',
                3: 'The repeat count is a plain number (`4`), not pixels.',
              },
              answer: 0,
              why: 'CSS function arguments inside `repeat(count, track)` must be separated by a comma.',
            },
          ],
        },
        {
          title: '4. Responsive Grids: minmax() with auto-fit & auto-fill',
          explanation: 'Combining `repeat()`, `minmax()`, and `auto-fit` or `auto-fill` lets your grid automatically change how many columns fit per row as the browser window resizes—building responsive card grids without writing a single media query.',
          explanation_ar: 'لما تجمع `repeat()` مع `minmax()` وكلمة `auto-fit` أو `auto-fill`، المتصفح لوحده بيزوّد أو ينقّص عدد الأعمدة في الصف حسب مقاس الشاشة—يعني تقدر تعمل `responsive grid` من غير ما تكتب أي `media query`.',
          analogy: 'Imagine parking cars (`minmax(300px, 1fr)`) in a parking lot: each space must be at least 300px wide so a car fits safely, and as the lot gets wider, `auto-fit` adds more spots in the same row and lets cars stretch into leftover space.',
          analogy_ar: 'تخيل بتركن عربيات في جراج: كل باكية لازم متقلش عن `300px` عشان العربية تدخل (`minmax`)، ولو الجراج وسع، `auto-fit` بتفتح باكية جديدة في نفس الصف وبتفرش العربيات تاخد أي مساحة زيادة.',
          commonMistake: 'Writing `minmax(1fr, 300px)` backwards—the minimum value must always come FIRST and the maximum (`1fr`) second!',
          details: [
            { heading: 'How minmax(min, max) Works', text: '`minmax(300px, 1fr)` sets a size range for each column track: it will never shrink smaller than `300px` (preventing squished cards), and when extra space exists, it expands up to `1fr` to fill the row evenly.' },
            { heading: 'auto-fit vs. auto-fill', text: 'Both keywords automatically fit as many columns as possible in the container. `auto-fit` collapses empty unused tracks and stretches filled tracks to fill the row, while `auto-fill` preserves empty track sizes even if there are not enough items to fill them.' },
          ],
          points: [
            '`minmax(300px, 1fr)`: Columns are at least `300px` wide and can grow up to `1fr`.',
            '`auto-fit` & `auto-fill`: Used inside `repeat()` to calculate column counts dynamically.',
            '`auto-fit`: Collapses empty tracks and stretches existing items to fill available width.',
            '`auto-fill`: Preserves empty track slots even when fewer items are present.',
          ],
          points_ar: [
            '`minmax(300px, 1fr)`: العمود ميقلش عن `300px` ويقدر يكبر لحد `1fr` لو فيه مساحة.',
            '`auto-fit` و`auto-fill`: بيتكتبوا جوه `repeat()` عشان عدد الأعمدة يتغير أوتوماتيك حسب عرض الشاشة.',
            '`auto-fit`: بتقفل الأماكن الفاضية وتشد الأعمدة الموجودة تملا الصف كله.',
            '`auto-fill`: بتحافظ على مقاس الأماكن الفاضية في الصف حتى لو مفيش عناصر فيها.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const ok = /repeat\s*\(\s*auto-(fit|fill)\s*,\s*minmax\s*\(/.test(clean);
              return { ok, checks: [ok], msg: ok ? 'Awesome! Switch between Desktop, Tablet, and Mobile above to watch columns adapt.' : 'Use repeat(auto-fit, minmax(160px, 1fr)); in .grid.' };
            },
            hint: 'Replace `1fr 1fr` with `repeat(auto-fit, minmax(160px, 1fr))`.',
            solution: { css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  gap: 12px;\n  padding: 10px;\n  background: #ede9fe;\n}\n.box { background: #bfdbfe; border: 1px solid #3b82f6; padding: 20px; text-align: center; border-radius: 8px; font-weight: 700; }' },
          },
          theoryQuestions: [
            {
              q: 'How do `auto-fit` and `auto-fill` differ when there is extra space and fewer items?',
              difficulty: 'Medium',
              options: [
                '`auto-fill` deletes HTML items that do not fit on row 1',
                'They behave identically in every layout',
                '`auto-fit` stretches filled tracks to fill space, while `auto-fill` preserves empty track slots',
                '`auto-fit` only works on `grid-template-rows`',
              ],
              hintByOption: {
                0: 'CSS never deletes HTML elements; extra items wrap onto new rows.',
                1: 'Their behavior differs specifically when a row has fewer items than total possible tracks.',
                3: 'Both are commonly used inside `grid-template-columns`.',
              },
              answer: 2,
              why: '`auto-fit` collapses empty tracks so existing items stretch; `auto-fill` keeps the empty column tracks reserved.',
            },
            {
              q: '`auto-fit` and `auto-fill` are designed to be used together with which CSS Grid helpers?',
              difficulty: 'Easy',
              options: [
                '`grid-template-rows` only',
                '`repeat()` and `minmax()`',
                '`flex-wrap` and `order`',
                '`gap` only',
              ],
              hintByOption: {
                0: 'They are typically paired inside `grid-template-columns: repeat(...)`.',
                2: '`flex-wrap` and `order` are Flexbox properties.',
                3: '`gap` only sets spacing between cells.',
              },
              answer: 1,
              why: 'Responsive grids combine `repeat(auto-fit, minmax(200px, 1fr))` inside `grid-template-columns`.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Behavior: What does `minmax(200px, 1fr)` guarantee for each column?',
              difficulty: 'Easy',
              options: [
                'Columns are locked at exactly 200px forever',
                'Columns are at most 200px wide',
                'Columns alternate between 200px and 1fr',
                'Columns are at least 200px wide, growing equally up to `1fr` to fill leftover space',
              ],
              hintByOption: {
                0: '`minmax()` defines a flexible range, not a fixed lock.',
                1: '`200px` is the minimum width, not the ceiling.',
                2: 'All columns follow the same range; they do not alternate.',
              },
              answer: 3,
              why: 'The first value (`200px`) is the minimum size and the second (`1fr`) is the maximum flexible share.',
            },
            {
              q: 'Predict Count: A `700px` wide container uses `gap: 0;` and `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));` with 6 cards. How many columns fit on the first row?',
              difficulty: 'Challenge',
              options: ['2 columns', '3 columns', '4 columns', '6 columns'],
              hintByOption: {
                0: 'Two 200px columns take 400px, leaving room for a third 200px column.',
                2: '4 × 200px = 800px, which exceeds 700px.',
                3: '6 × 200px = 1200px, which exceeds 700px.',
              },
              answer: 1,
              why: '`3 × 200px = 600px <= 700px` (while 4 would need 800px), so 3 columns fit and each stretches to ~233px.',
            },
          ],
        },
        {
          title: '5. grid-template-rows, grid-auto-rows & gap',
          explanation: 'Just as `grid-template-columns` sizes columns, `grid-template-rows` defines the heights of your explicit rows. When you add more items than fit inside those explicit rows, the browser automatically creates implicit rows whose height you control with `grid-auto-rows`.',
          explanation_ar: 'زي ما `grid-template-columns` بتحدد عرض الأعمدة، `grid-template-rows` بتحدد ارتفاع الصفوف اللي إنت محددها بإيدك (`Explicit rows`). طب لو عندك عناصر زيادة نزلت لصفوف جديدة؟ المتصفح بيعمل صفوف ضمنية (`Implicit rows`) وبتتحكم في ارتفاعها بـ `grid-auto-rows`، والمسافات بينهم بتتظبط بـ `gap`.',
          analogy: 'Think of setting up tables in a banquet hall: `grid-template-rows` sets the exact size of the first two VIP rows you reserved, and `grid-auto-rows` sets the standard size for any extra overflow tables brought out later.',
          analogy_ar: 'زي ما ترتب ترابيزات في قاعة: `grid-template-rows` بتحدد مقاس أول صفين حجزتهم مخصوص، و`grid-auto-rows` بتحدد المقاس التلقائي لأي ترابيزات زيادة تضيفها بعدين.',
          commonMistake: 'Reversing the two values in `gap: 20px 10px;`—remember `row-gap` ALWAYS comes first, then `column-gap` (`gap: row column`).',
          details: [
            { heading: 'Explicit vs. Implicit Grid Rows', text: 'If you define `grid-template-rows: 1fr 2fr;` on a 3-column grid and put 9 items inside, rows 1 and 2 are explicit (`1fr` and `2fr`), while row 3 is an implicit row sized by `grid-auto-rows: 3fr;` (or auto if omitted).' },
            { heading: 'Spacing with row-gap, column-gap & gap', text: '`column-gap` sets horizontal spacing between columns and `row-gap` sets vertical spacing between rows. Using `gap: 20px 10px;` is shorthand for `row-gap: 20px; column-gap: 10px;`, while a single value like `gap: 10px;` sets both equally.' },
          ],
          points: [
            '`grid-template-rows`: Sets explicit heights for planned rows (e.g. `2fr 1fr 3fr` or `60px 100px`).',
            '`grid-auto-rows`: Sets default height for implicitly created overflow rows.',
            '`column-gap`: Horizontal space between columns; `row-gap`: Vertical space between rows.',
            '`gap`: Shorthand (`gap: 20px 10px;` = `20px` row-gap, `10px` column-gap).',
          ],
          points_ar: [
            '`grid-template-rows`: بتحدد ارتفاع الصفوف الصريحة (`Explicit rows`) زي `2fr 1fr 3fr` أو `60px 100px`.',
            '`grid-auto-rows`: بتحدد ارتفاع أي صفوف زيادة تتعمل تلقائيًا (`Implicit rows`).',
            '`column-gap`: المسافة الأفقية بين الأعمدة؛ و`row-gap`: المسافة الرأسية بين الصفوف.',
            '`gap`: اختصار الاتنين (`gap: 20px 10px;` يعني `20px` بين الصفوف و`10px` بين الأعمدة).',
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
              q: 'What does `grid-auto-rows: 100px;` do?',
              difficulty: 'Easy',
              options: [
                'Sets all explicit rows to 100px',
                'Sets all implicit overflow rows to 100px',
                'Disables automatic row creation',
                'Merges rows into one cell',
              ],
              hintByOption: {
                0: 'Explicit row heights are controlled by `grid-template-rows`.',
                2: '`grid-auto-rows` styles implicit rows; it does not disable them.',
                3: 'Row merging uses `grid-row` or `grid-template-areas`.',
              },
              answer: 1,
              why: '`grid-auto-rows` sizes any extra rows created automatically when items overflow `grid-template-rows`.',
            },
            {
              q: 'The CSS `gap` property is shorthand for which two properties?',
              difficulty: 'Easy',
              options: [
                '`margin` and `padding`',
                '`line-height` and `letter-spacing`',
                '`row-gap` and `column-gap`',
                '`width` and `height`',
              ],
              hintByOption: {
                0: 'Margin and padding are Box Model properties outside/inside individual boxes.',
                1: 'Those are typography spacing properties.',
                3: 'Width and height size elements, not gaps between grid tracks.',
              },
              answer: 2,
              why: '`gap` combines `row-gap` and `column-gap` into one shorthand.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: To add a `10px` gap between rows and a `20px` gap between columns, which shorthand is correct?',
              difficulty: 'Medium',
              options: ['`gap: 20px 10px;`', '`gap: 10px;`', '`gap: 10px 20px;`', '`gap: row 10 col 20;`'],
              hintByOption: {
                0: '`20px 10px` sets `row-gap: 20px` and `column-gap: 10px` (backwards).',
                1: 'A single value sets both `row-gap` and `column-gap` to 10px.',
                3: 'CSS `gap` takes numeric lengths only, not words like `row` and `col`.',
              },
              answer: 2,
              why: '`gap` shorthand takes `row-gap` first (`10px`) and `column-gap` second (`20px`).',
            },
            {
              q: 'Predict Output: `.grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 50px; grid-auto-rows: 90px; }` holds 6 items. What is the height of Row 3?',
              difficulty: 'Medium',
              options: ['50px', '90px', 'Auto content height', '0px'],
              hintByOption: {
                0: '50px only applies to Row 1 (explicitly set by `grid-template-rows`).',
                2: 'Because `grid-auto-rows: 90px` is set, implicit rows do not fall back to `auto`.',
                3: 'Implicit rows take the `grid-auto-rows` height.',
              },
              answer: 1,
              why: 'Row 1 uses the explicit `50px`; Rows 2 and 3 are implicit overflow rows, so both use `grid-auto-rows: 90px`.',
            },
          ],
        },
        {
          title: '6. Container Alignment: justify-content & align-content',
          explanation: '`justify-content` aligns the entire grid along the horizontal inline axis, and `align-content` aligns the entire grid along the vertical block axis. Both properties align the whole grid inside its parent container rather than aligning text inside individual items.',
          explanation_ar: 'خاصية `justify-content` بتظبط محاذاة الشبكة كلها بالعرض (`Inline Axis`)، و`align-content` بتظبط محاذاة الشبكة كلها بالطول (`Block Axis`). والمهم تفتكر إنهم بيحركوا الشبكة كاملة جوه الصندوق الأب، ولازم الصندوق يكون فيه مساحة فاضية زيادة عشان تشوف تأثيرهم.',
          analogy: 'Think of moving a 3×2 tray of cupcakes inside a larger kitchen counter: `justify-content` slides the whole tray left, center, or right, and `align-content` slides it up, middle, or down—but only if the counter is bigger than the tray!',
          analogy_ar: 'تخيل صينية كاب كيك جوه صينية فرن أكبر: `justify-content` بتزق الصينية يمين أو شمال أو في النص، و`align-content` بتطلعها فوق أو تحت—بس ده مش هيحصل لو الصينية الصغيرة مالية الصينية الكبيرة على الآخر.',
          commonMistake: 'Testing `justify-content` with `1fr` columns or testing `align-content` without setting a taller `height` on `.grid`—if there is zero spare space, neither property can move anything!',
          details: [
            { heading: 'Inline & Block Alignment Values', text: 'Both `justify-content` (horizontal inline axis) and `align-content` (vertical block axis) accept `flex-start` (default), `center`, `flex-end`, `space-between`, `space-around`, and `space-evenly`.' },
            { heading: 'Why Extra Container Space is Required', text: 'If columns use `1fr`, they stretch to fill 100% width so `justify-content` shows no change—switch to fixed widths like `repeat(3, 150px)` to test it. Similarly, `align-content` needs an explicit container `height` (e.g. `height: 700px;`) taller than the rows.' },
          ],
          points: [
            '`justify-content` aligns the entire grid along the inline axis (left to right).',
            '`align-content` aligns the entire grid along the block axis (top to bottom).',
            'Values: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.',
            'Requires spare space in the container (non-`1fr` widths for `justify-content`; explicit `height` for `align-content`).',
          ],
          points_ar: [
            '`justify-content`: بتحاذي الشبكة كلها على الـ `Inline Axis` (بالعرض).',
            '`align-content`: بتحاذي الشبكة كلها على الـ `Block Axis` (بالطول).',
            'القيم: `flex-start` و`center` و`flex-end` و`space-between` و`space-around` و`space-evenly`.',
            'لازم يكون فيه مساحة زيادة جوه الحاوية (أعمدة مش `1fr` لـ `justify-content`، و`height` صريح لـ `align-content`).',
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
              q: 'Why do `justify-content` and `align-content` require extra space inside the grid container?',
              difficulty: 'Medium',
              options: [
                'Because they align the entire grid within leftover space—if tracks already fill 100%, there is nowhere to move',
                'Because CSS Grid deletes gaps without extra space',
                'Because browsers ignore CSS Grid under 500px',
                'Because they only work on `inline` text',
              ],
              hintByOption: {
                1: '`gap` works independently of extra container space.',
                2: 'CSS Grid works at any screen width.',
                3: 'Grid alignment moves grid tracks, not inline text.',
              },
              answer: 0,
              why: 'When tracks fill 100% of an axis (such as `1fr` columns or auto height), there is zero spare space to distribute.',
            },
            {
              q: 'Which property aligns the entire grid vertically along the block axis?',
              difficulty: 'Easy',
              options: ['`justify-content`', '`text-align`', '`align-content`', '`float`'],
              hintByOption: {
                0: '`justify-content` aligns along the horizontal inline axis.',
                1: '`text-align` centers inline text inside a box, not grid tracks.',
                3: '`float` is an older positioning model outside CSS Grid.',
              },
              answer: 2,
              why: '`align-content` positions the whole grid along the vertical block axis when container height exceeds track height.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the Bug: A student sets `.grid { display: grid; grid-template-columns: repeat(3, 1fr); justify-content: center; }` and asks why the columns did not shrink and center. What happened?',
              difficulty: 'Medium',
              options: [
                '`1fr` columns stretch to fill 100% of container width—use fixed sizes like `repeat(3, 150px)` to leave spare horizontal space',
                '`justify-content` only works with `display: flex`',
                '`repeat()` disables `justify-content`',
                'The student forgot `height: 700px;`',
              ],
              hintByOption: {
                1: '`justify-content` works in both Flexbox and CSS Grid.',
                2: '`repeat(3, 150px)` works cleanly with `justify-content`.',
                3: '`height` affects `align-content` (vertical), not `justify-content` (horizontal).',
              },
              answer: 0,
              why: '`1fr` stretches tracks to absorb 100% of available width, leaving no leftover space for `justify-content`.',
            },
            {
              q: 'Missing Code: You have `grid-template-columns: repeat(3, 120px); height: 500px;`. Which line centers the grid vertically inside that 500px box?',
              difficulty: 'Easy',
              options: [
                '`justify-content: center;`',
                '`align-content: center;`',
                '`vertical-align: middle;`',
                '`margin-top: 50%;`',
              ],
              hintByOption: {
                0: '`justify-content` centers horizontally along the inline axis.',
                2: '`vertical-align` applies to inline/table cells, not grid track alignment.',
                3: '`margin-top: 50%` shifts the container itself, not the grid inside it.',
              },
              answer: 1,
              why: '`align-content: center;` centers the grid tracks vertically along the block axis.',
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
          explanation: 'Every CSS Grid automatically numbers its horizontal row lines and vertical column lines starting from `1`. By targeting those numerical line indices with `grid-column-start`/`end` and `grid-row-start`/`end` (or the slash shorthand `start / end`), you can place any item anywhere in the 2D grid.',
          explanation_ar: 'كل `CSS Grid` بيرقّم خطوط الأعمدة والصفوف تلقائيًا بدايةً من رقم `1`. عن طريق الأرقام دي، تقدر تحط أي عنصر في المكان اللي إنت عايزه بالضبط باستخدام `grid-column-start`/`end` و`grid-row-start`/`end`، أو الاختصار الأسرع بالشرطة المايلة `/` زي `grid-column: 1 / 5;`.',
          analogy: 'Think of battleship coordinates or city street fences: a 4-column block has 5 vertical fences numbered 1 through 5. Saying `grid-column: 1 / 5` stretches a building from fence 1 all the way to fence 5.',
          analogy_ar: 'تخيل شوارع متقاطعة: لو عندك 4 عمارات جنب بعض، هيبقى فيه 5 أسوار رأسية مترقمين من 1 لـ 5. لما تكتب `grid-column: 1 / 5` يعني المبنى يبدأ من السور 1 لحد السور 5.',
          commonMistake: 'Thinking a 4-column grid ends at line 4 or starts at line 0—a 4-column grid starts at line `1` and ends at line `5`!',
          details: [
            { heading: 'Longhand Start & End Lines', text: 'You can place `#item1` in cell (1,1) using `grid-row-start: 1; grid-row-end: 2; grid-column-start: 1; grid-column-end: 2;`, or place `#item2` across two columns on row 3 using `grid-row-start: 3; grid-row-end: 4; grid-column-start: 2; grid-column-end: 4;`.' },
            { heading: 'Slash Shorthand & Moving Items', text: '`grid-column: 1 / 5;` combines start and end lines into one property, and `grid-row: 1 / 3;` spans rows 1 to 3. You can also relocate an item anywhere (e.g. `.box1 { grid-column: 3 / 5; grid-row: 3 / 4; }`) or use `-1` as the end line (`1 / -1`) to span all the way to the end.' },
          ],
          points: [
            'Grid lines ALWAYS start at `1` (never `0`). A 4-column grid has 5 column lines.',
            'Explicit properties: `grid-column-start`, `grid-column-end`, `grid-row-start`, `grid-row-end`.',
            'Slash shorthand: `grid-column: 1 / 5;` and `grid-row: 1 / 3;`.',
            'Negative `-1` targets the final line (`grid-row: 1 / -1;` spans all explicit rows).',
          ],
          points_ar: [
            'خطوط الشبكة (`Grid Lines`) بتبدأ دايمًا من رقم `1` (عمرها ما تبدأ من `0`). شبكة من 4 أعمدة ليها 5 خطوط أعمدة.',
            'الخصائص الطويلة: `grid-column-start` و`grid-column-end` و`grid-row-start` و`grid-row-end`.',
            'الاختصار بالشرطة المايلة `/`: زي `grid-column: 1 / 5;` و`grid-row: 1 / 3;`.',
            'الرقم `-1` معناه آخر خط في الشبكة (`grid-row: 1 / -1;` بياخد كل الصفوف الصريحة).',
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
              q: 'Where do positive CSS Grid line numbers start counting from?',
              difficulty: 'Easy',
              options: [
                'Line `0` at the top-left corner, like JavaScript arrays',
                'Line `1` at the top and left outer edges of the grid',
                'Line `1` after the first column track',
                'Grid lines have no numbers unless explicitly named',
              ],
              hintByOption: {
                0: 'JavaScript arrays are 0-indexed, whereas CSS Grid lines begin at `1`.',
                2: 'Line `1` is the very outer starting edge before track 1, not after it.',
                3: 'CSS Grid automatically numbers every row and column line starting at `1`.',
              },
              answer: 1,
              why: 'Positive CSS Grid line numbers always begin at `1` on the top and left edges.',
            },
            {
              q: 'What does `grid-row: 1 / -1;` achieve in an explicit grid?',
              difficulty: 'Medium',
              options: [
                'Hides the element off-screen',
                'Places the element only in Row 1',
                'Spans the element from the first row line all the way to the last explicit row line',
                'Reverses the row order',
              ],
              hintByOption: {
                0: 'Negative line `-1` refers to the final grid line, not off-screen hiding.',
                1: 'To stay in Row 1 only, you would write `1 / 2`.',
                3: 'Grid line numbers do not reverse content.',
              },
              answer: 2,
              why: 'Line `1` is the start and `-1` counts from the end, so `1 / -1` spans all explicit tracks.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: How would you place an item to span vertically from row line 2 to row line 4?',
              difficulty: 'Easy',
              options: ['`grid-column: 2 / 4;`', '`grid-area: 2 / 4;`', '`grid-row: 2 / 4;`', '`grid-line: 2-4;`'],
              hintByOption: {
                0: '`grid-column` controls horizontal column placement, not rows.',
                1: '`grid-area` shorthand takes 4 line values (`row-start / col-start / row-end / col-end`), not 2.',
                3: '`grid-line` is not a valid CSS property.',
              },
              answer: 2,
              why: '`grid-row: 2 / 4;` sets `grid-row-start: 2` and `grid-row-end: 4`.',
            },
            {
              q: 'Predict Span: In a 4-column grid, `.box1 { grid-column: 3 / 5; }` occupies how many column tracks?',
              difficulty: 'Medium',
              options: ['2 columns (columns 3 and 4)', '3 columns', '5 columns', '1 column'],
              hintByOption: {
                1: 'Subtract start from end (`5 - 3 = 2`), do not add 1.',
                2: 'Line 5 is the ending boundary, not a 5-column span.',
                3: '1 column would be `3 / 4`.',
              },
              answer: 0,
              why: 'From column line 3 to column line 5 covers tracks 3 and 4 (`5 - 3 = 2` columns).',
            },
          ],
        },
        {
          title: '2. CSS Grid Span with :first-child & :nth-child()',
          explanation: 'Instead of manually figuring out the ending line number every time, you can use the `span` keyword to state how many columns or rows an item should cover. Combined with CSS pseudo-classes like `:first-child` and `:nth-child(n)`, you can target and enlarge any item in your grid without adding extra classes in HTML.',
          explanation_ar: 'بدل ما تقعد تحسب رقم خط النهاية في كل مرة، كلمة `span` بتخليك تقول للعنصر يفرش كام عمود أو كام صف مباشرة. ولما تدمجها مع `:first-child` أو `:nth-child(n)` تقدر تكبّر أي مربع في الشبكة من غير ما تضيف كلاسات زيادة في الـ `HTML`.',
          analogy: 'Saying `grid-column: 2 / 5` is like saying "start at room 2 and stop at door 5," while `grid-column: 2 / span 3` is much more natural: "start at room 2 and take 3 rooms."',
          analogy_ar: 'لما تكتب `2 / 5` كأنك بتقول "ابدأ من أوضة 2 واقف عند باب 5"، إنما `2 / span 3` أسهل بكتير: "ابدأ من أوضة 2 وخد 3 أوض".',
          commonMistake: 'Writing `1 / span 5` inside a 4-column grid accidentally—if an item tries to span past column 4, CSS Grid creates extra implicit columns that break your clean 4-column layout!',
          details: [
            { heading: 'Column & Row Spanning Syntax', text: 'Use `grid-column: start-line / span count;` (or just `span count` from its current auto position). For example, `grid-column: 1 / span 3; grid-row: 1 / span 2;` turns Box 1 into a 3×2 featured hero block.' },
            { heading: 'Targeting Any Item with :first-child & :nth-child()', text: 'Use `.box:first-child` for the first item and `.box:nth-child(5)` or `.box:nth-child(7)` for later boxes. You can also offset an item—for example `grid-column: 2 / span 3; grid-row: 3 / span 2;` starts at column line 2 and spans 3 columns.' },
          ],
          points: [
            '`grid-column: 1 / span 3;`: Starts at column line 1 and spans 3 columns.',
            '`grid-row: 1 / span 2;`: Starts at row line 1 and spans 2 rows.',
            '`span` alone (`grid-column: span 3;`) spans 3 tracks from the item\'s auto-placed start.',
            'Use `:first-child` and `:nth-child(n)` to target specific items without extra HTML classes.',
          ],
          points_ar: [
            '`grid-column: 1 / span 3;`: يبدأ من خط العمود 1 ويفرش 3 أعمدة.',
            '`grid-row: 1 / span 2;`: يبدأ من خط الصف 1 ويفرش صفّين.',
            'تقدر تكتب `span 3` لوحدها عشان يفرش 3 خانات من مكانه الحالي.',
            'استخدم `:first-child` و`:nth-child(n)` عشان تستهدف أي عنصر بالترتيب من غير كلاسات زيادة.',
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
              difficulty: 'Easy',
              options: [
                'Spans the item across 2 columns',
                'Moves the item 2 rows downward',
                'Spans the item vertically across 2 rows',
                'Limits the entire grid to 2 rows maximum',
              ],
              hintByOption: {
                0: '`grid-row` affects vertical row tracks, not columns.',
                1: '`span 2` expands height across 2 rows rather than shifting down empty.',
                3: 'It applies only to that grid item, not the total grid row count.',
              },
              answer: 2,
              why: '`grid-row: span 2;` stretches the item across 2 row tracks.',
            },
            {
              q: 'Which statement is equivalent to `.box:nth-child(7) { grid-column: 2 / 5; grid-row: 3 / 5; }`?',
              difficulty: 'Challenge',
              options: [
                '`grid-column: 2 / span 3; grid-row: 3 / span 2;`',
                '`grid-column: 2 / span 5; grid-row: 3 / span 5;`',
                '`grid-column: 3 / span 2; grid-row: 2 / span 3;`',
                '`grid-column: span 5; grid-row: span 5;`',
              ],
              hintByOption: {
                1: 'Line 2 to line 5 is `5 - 2 = 3` columns, not 5 columns.',
                2: 'The start lines are column 2 and row 3, not column 3 and row 2.',
                3: 'That lacks the starting lines 2 and 3 and spans 5 tracks instead of 3 and 2.',
              },
              answer: 0,
              why: 'From line 2 to 5 spans `5 - 2 = 3` columns (`2 / span 3`), and from line 3 to 5 spans `5 - 3 = 2` rows (`3 / span 2`).',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: In a 4-column grid, which selector targets the 7th grid item without adding an HTML class or ID?',
              difficulty: 'Easy',
              options: ['`.box:first-child(7)`', '`.box:nth-child(7)`', '`.box::after(7)`', '`.box:child(7)`'],
              hintByOption: {
                0: '`:first-child` takes no number argument.',
                2: '`::after` inserts virtual content, not item selection.',
                3: '`:child()` does not exist in CSS; it is `:nth-child()`.',
              },
              answer: 1,
              why: '`:nth-child(7)` matches the 7th direct child element of the container.',
            },
            {
              q: 'Spot the Bug: A student puts `grid-column: 2 / span 4;` inside a 4-column grid, and a narrow 5th column suddenly appears on the right. Why?',
              difficulty: 'Medium',
              options: [
                'Starting at line 2 and spanning 4 columns reaches line 6, forcing CSS Grid to create an implicit 5th column',
                '`span` cannot exceed `2` in CSS Grid',
                'Starting at line 2 requires `display: inline-grid`',
                '`gap` pushed the item into a 5th column',
              ],
              hintByOption: {
                1: '`span` can be any positive integer.',
                2: '`display: grid` supports `span` natively.',
                3: '`gap` shrinks tracks slightly instead of creating extra columns.',
              },
              answer: 0,
              why: 'Line `2 + 4 = 6`, which is beyond the 5 lines of a 4-column grid—so use `2 / span 3` to end cleanly at line 5.',
            },
          ],
        },
        {
          title: '3. CSS Grid Template Areas & Full-Page Layouts',
          explanation: '`grid-template-areas` provides an intuitive, visual way to lay out an entire webpage right inside CSS using quoted strings—where each string represents one row. Repeating a name merges cells into a larger area, a dot (`.`) creates an empty cell, and `grid-area` assigns each HTML element to its named slot.',
          explanation_ar: 'خاصية `grid-template-areas` بتخليك ترسم تخطيط الصفحة كلها بعينيك جوه كود الـ `CSS` عن طريق نصوص بين علامات تنصيص—كل سطر نصي بيمثل صف في الشبكة. لما تكرر نفس الاسم بتفرشه على كذا عمود، والنقطة `.` بتسيب خلية فاضية، وكل عنصر في الـ `HTML` بياخد `grid-area` باسم منطقته.',
          analogy: 'It works just like sketching a floor plan on graph paper: write `"header header header"` across row 1, `"programming networking communication"` across row 3, and any element labeled `grid-area: header;` snaps straight into that top room.',
          analogy_ar: 'عاملة زي رسم خريطة شقة على ورق مربعات: بتكتب `"header header header"` في أول صف، و`"programming networking communication"` في الصف التالت، وأي عنصر واخد `grid-area: header;` بيروح مكانه في الخريطة فورًا.',
          commonMistake: 'Putting commas between rows inside `grid-template-areas` (like `"header", "footer";`) or giving an area an L-shape—rows must NOT have commas, and every named area must form a solid rectangle!',
          details: [
            { heading: 'Visual Rules for grid-template-areas', text: 'Write one quoted string per row with space-separated names (no commas between strings). Repeat a name to span multiple columns or rows (e.g. `"header header header"`), and write a period `.` for any empty grid cell.' },
            { heading: 'Rearranging Layouts Without Changing HTML', text: 'Once `.header`, `.about`, `.programming`, `.networking`, `.communication`, and `.footer` each have `grid-area: <name>;`, you can completely redesign the page—like making `programming` span all 3 columns and giving `networking` two-thirds of row 4—simply by editing the string map in CSS!' },
          ],
          points: [
            'Each quoted string in `grid-template-areas` defines one row (no commas between rows).',
            'Repeating a name (e.g. `"header header header"`) spans that area across multiple cells.',
            'A dot `.` indicates an empty cell.',
            'Assign each HTML child with `grid-area: areaName;` (e.g. `.footer { grid-area: footer; }`).',
          ],
          points_ar: [
            'كل نص بين علامتي تنصيص في `grid-template-areas` بيمثل صف واحد (من غير فاصلة `,` بين الصفوف).',
            'تكرار الاسم زي `"header header header"` بيفرش المنطقة على كذا خلية.',
            'النقطة `.` بتسيب خلية فاضية.',
            'كل عنصر ابن بياخد `grid-area: areaName;` عشان يروح مكانه في الخريطة.',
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
              q: 'How do you represent an empty cell inside `grid-template-areas`?',
              difficulty: 'Easy',
              options: ['`empty`', '`null`', '`.` (a single dot)', '`blank`'],
              hintByOption: {
                0: 'Writing `"empty"` creates a named area literally called `empty`.',
                1: 'Writing `"null"` creates a named area literally called `null`.',
                3: 'Writing `"blank"` creates a named area called `blank`.',
              },
              answer: 2,
              why: 'A period `.` tells CSS Grid to leave that cell empty without assigning a named area.',
            },
            {
              q: 'True or False: `grid-template-areas` uses commas to separate rows.',
              difficulty: 'Medium',
              options: [
                'True — commas are mandatory between every row string',
                'False — row strings are separated only by whitespace or newlines, with no commas',
                'True — unless there are 3 columns',
                'False — rows are separated by semicolons `;`',
              ],
              hintByOption: {
                0: 'Adding commas makes the `grid-template-areas` declaration invalid CSS!',
                2: 'Commas are never valid between `grid-template-areas` strings regardless of column count.',
                3: 'One semicolon ends the entire `grid-template-areas` property, not individual rows.',
              },
              answer: 1,
              why: 'In `grid-template-areas`, each row is a quoted string separated by spaces or line breaks—never commas.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Dimensions: What grid layout does `grid-template-areas: "a b c" "d e f";` create?',
              difficulty: 'Easy',
              options: [
                'A 3-row by 2-column grid',
                'A 2-row by 3-column grid (2×3) with 6 named areas',
                'A 6-row single-column grid',
                'An invalid grid because there are no commas',
              ],
              hintByOption: {
                0: 'Count the quoted strings (`2` rows) and the names inside each string (`3` columns).',
                2: 'There are 2 quoted strings, so there are 2 rows, not 6.',
                3: '`grid-template-areas` must NOT have commas between strings.',
              },
              answer: 1,
              why: 'Each quoted string is one row (2 rows), and each row contains 3 column names.',
            },
            {
              q: 'Spot the Bug: A student defines `"header header header"` in `.container`, then writes `.header { grid-name: header; }`, and the header stays stuck in 1 column. Why?',
              difficulty: 'Medium',
              options: [
                'The correct property is `grid-area: header;`, not `grid-name`',
                'You must put quotes around `header` in `.header` too (`grid-area: "header"`)',
                '`.header` must be a `<div>` instead of a `<header>`',
                'Header areas only work in the bottom row',
              ],
              hintByOption: {
                1: '`grid-area` takes an unquoted identifier (`grid-area: header;`), unlike `grid-template-areas` strings.',
                2: 'Semantic tags like `<header>` and `<footer>` work natively with CSS Grid.',
                3: 'Named areas work in any row.',
              },
              answer: 0,
              why: 'The CSS property that assigns an item to a named template area is `grid-area: header;`.',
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
      summary: 'Pseudo-classes, pseudo-elements, transition vs @keyframes, transform functions, :root CSS variables, combinators & specificity.',
      filmHref: 'ch09/',
      topics: [
        {
          title: '1. CSS Pseudo-Classes (:hover, :focus, :active, Form & Child States)',
          explanation: 'A pseudo-class is a keyword added to a selector with a single colon (`:`) to specify a special dynamic state of the selected element. Web designers rely on pseudo-classes to react to user interaction—like hovering a button, focusing a form box, checking a box, or styling items by child position.',
          explanation_ar: 'الـ `Pseudo-class` عبارة عن كلمة بتتضاف للـ selector بعد نقطتين فوق بعض `:` عشان تطبّق ستايل معين في حالة خاصة بس—زي لما الماوس يقف على زرار (`:hover`)، أو المستخدم يكتب في خانة (`:focus`)، أو يدوس على لينك (`:active`)، أو على حسب ترتيب العنصر بين إخواته.',
          analogy: 'Think of a traffic light or smart doorbell: the element stays normal while idle, and lights up ONLY when someone triggers that state—like hovering over it (`:hover`), typing inside it (`:focus`), or pressing it down (`:active`).',
          analogy_ar: 'عاملة زي جرس الباب الذكي: الشكل بيفضل عادي طول الوقت، وبيغيّر شكله بس ساعة ما يحصل التفاعل—زي إن الماوس يعدّي عليه (`:hover`)، أو تقف تكتب جواه (`:focus`)، أو تدوس عليه (`:active`).',
          commonMistake: 'Leaving a space before the colon (`button :hover` instead of `button:hover`)—a space turns it into a descendant selector looking for hovered children inside the button!',
          details: [
            { heading: 'Interactive & Form State Pseudo-Classes', text: '`:hover` styles elements under the mouse pointer; `:focus` styles the currently focused input; `:active` styles a link/button while clicked. For forms, `:checked` matches ticked checkboxes/radios, `:enabled` matches active controls, and `:disabled` styles locked controls.' },
            { heading: 'Structural Child Pseudo-Classes', text: '`:first-child` matches every element that is the very first child of its parent. `:nth-child(n)` matches the nth child regardless of element type, where `n` can be a number (`2`), a keyword (`odd`/`even`), or a formula (`2n`).' },
          ],
          points: [
            '`:hover` (mouse over), `:focus` (element has focus), `:active` (being clicked).',
            'Form states: `:checked` (checked `<input>`), `:enabled` (usable UI), `:disabled` (locked UI).',
            '`:first-child`: Styles every element that is the first child of its parent.',
            '`:nth-child(n)`: Matches the nth child using a number, keyword, or formula.',
          ],
          points_ar: [
            '`:hover` (الماوس فوق العنصر)، `:focus` (العنصر متحدد للكتابة)، `:active` (لحظة الضغط).',
            'حالات الفورم: `:checked` (مُعلّم)، `:enabled` (متاح)، `:disabled` (معطّل).',
            '`:first-child`: بتنسّق أي عنصر هو الأول جوه الأب بتاعه.',
            '`:nth-child(n)`: بتنسّق الابن رقم `n` (ممكن رقم أو كلمة زي `odd` أو معادلة زي `2n`).',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const li = doc.querySelector('li:first-child');
              const c1 = /\.btn:hover/.test(clean);
              const c2 = /input:focus/.test(clean);
              const c3 = !!li && /li:first-child/.test(clean) && parseInt(win.getComputedStyle(li).fontWeight, 10) >= 600;
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Great! Hover the button and click the input in preview to test.' : 'Add .btn:hover, input:focus, and li:first-child { font-weight: 700; }.' };
            },
            hint: 'Add `.btn:hover { background: orange; }`, `input:focus { border: 2px solid #2563eb; }`, and `li:first-child { font-weight: 700; color: green; }`.',
            solution: { css: '.btn { background: #2563eb; color: #fff; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; }\n.btn:hover { background: orange; }\ninput:focus { border: 2px solid #2563eb; outline: none; }\nli:first-child { font-weight: 700; color: #15803d; }' },
          },
          theoryQuestions: [
            {
              q: 'Which pseudo-class styles a link at the moment it is clicked?',
              difficulty: 'Easy',
              options: ['`:hover`', '`:visited`', '`:focus`', '`:active`'],
              hintByOption: {
                0: '`:hover` applies when the pointer rests over the element.',
                1: '`:visited` matches links already opened in browser history.',
                2: '`:focus` matches elements currently holding keyboard/tab focus.',
              },
              answer: 3,
              why: '`:active` applies during the press/click moment; `:hover` applies on pointer over.',
            },
            {
              q: 'What does the `:nth-child(n)` pseudo-class do?',
              difficulty: 'Medium',
              options: [
                'Matches the element that is the nth child of its parent using a number, keyword, or formula',
                'Creates `n` new HTML child tags automatically',
                'Matches only the very last child in a page',
                'Disables the nth form input',
              ],
              hintByOption: {
                1: 'CSS selectors style existing elements; they do not insert HTML tags.',
                2: 'The last child is matched by `:last-child`, while `:nth-child(n)` can target any position.',
                3: 'Disabling inputs is done via the HTML `disabled` attribute.',
              },
              answer: 0,
              why: '`:nth-child(n)` selects elements by their child index inside a parent regardless of element type.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: Which selector styles every ticked checkbox `<input type="checkbox">`?',
              difficulty: 'Easy',
              options: ['`input:enabled`', '`input:checked`', '`input::selection`', '`input:active`'],
              hintByOption: {
                0: '`:enabled` matches all usable inputs whether checked or unchecked.',
                2: '`::selection` styles user-highlighted text.',
                3: '`:active` applies only during the brief millisecond of clicking.',
              },
              answer: 1,
              why: '`:checked` matches any radio button or checkbox that is currently checked.',
            },
            {
              q: 'Spot the Bug: A student writes `a :hover { color: red; }` (with a space before `:hover`) and notices links do not turn red when hovered. Why?',
              difficulty: 'Medium',
              options: [
                'The space makes `a :hover` look for hovered descendants INSIDE `<a>`, instead of `a:hover`',
                'Links do not support `:hover` in CSS3',
                'You must use double colons `a::hover`',
                'Color `red` cannot be used inside pseudo-classes',
              ],
              hintByOption: {
                1: '`:hover` works on links, buttons, cards, and nearly any HTML element.',
                2: 'Pseudo-classes use a single colon (`:`), while pseudo-elements use double (`::`).',
                3: 'Any valid CSS color works inside `:hover`.',
              },
              answer: 0,
              why: 'Never put a space between a selector and its pseudo-class: write `a:hover`, not `a :hover`.',
            },
          ],
        },
        {
          title: '2. CSS Pseudo-Elements (::before, ::after & ::selection)',
          explanation: 'While pseudo-classes style an element in a dynamic state, pseudo-elements use a double colon (`::`) to style specific parts of an element or insert generated content before or after its real content—without cluttering your HTML.',
          explanation_ar: 'على عكس الـ `Pseudo-classes` اللي بتستخدم `:` واحدة، الـ `Pseudo-elements` بتستخدم نقطتين مزدوجتين `::` عشان تنسّق جزء معين جوه العنصر أو تحقن محتوى شكلي قبله أو بعده من غير ما تزوّد تاجات في الـ `HTML`.',
          analogy: 'Think of automatic quotation marks printed around a quote: the words inside belong to HTML, while `::before` and `::after` act like decorative stamps placed right at the entrance and exit of that element.',
          analogy_ar: 'تخيل علامات تنصيص بتتطبع تلقائي حوالين جملة: الكلام نفسه مكتوب في الـ `HTML`، إنما `::before` و`::after` عاملين زي ختم بيتحط قبل بداية الجملة أو بعد نهايتها أوتوماتيك.',
          commonMistake: 'Forgetting `content: "";` inside `::before` or `::after`—without the `content` property, the browser never creates or displays the pseudo-element!',
          details: [
            { heading: 'Inserting Content with ::before & ::after', text: '`::before` inserts virtual content before the element\'s inner content, while `::after` creates a virtual last child at the end of the element. Both require the `content` property (such as `content: "★ ";` or `content: " →";`).' },
            { heading: 'Styling Highlighted Text with ::selection', text: 'The `::selection` pseudo-element styles the portion of a document that the user highlights with their mouse or keyboard—great for matching text selection highlight colors to your website theme.' },
          ],
          points: [
            'Syntax uses a double colon: `selector::pseudo-element { property: value; }`.',
            '`::before`: Inserts content before an element (requires `content`).',
            '`::after`: Inserts content as the last child after an element (requires `content`).',
            '`::selection`: Styles the part of a document highlighted by the user.',
          ],
          points_ar: [
            'طريقة الكتابة بنقطتين مزدوجتين: `selector::pseudo-element { property: value; }`.',
            '`::before`: بتضيف محتوى قبل محتوى العنصر (ولازم خاصية `content`).',
            '`::after`: بتضيف محتوى كآخر ابن جوه العنصر (ولازم خاصية `content`).',
            '`::selection`: بتنسّق الجزء اللي المستخدم ظللّه بالماوس في الصفحة.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const h2 = doc.querySelector('h2');
              const a = doc.querySelector('a');
              const c1 = !!h2 && win.getComputedStyle(h2, '::before').content !== 'none';
              const c2 = !!a && win.getComputedStyle(a, '::after').content !== 'none';
              const c3 = /::selection/.test(clean);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Awesome! Virtual icons and custom text selection are live.' : 'Ensure h2::before and a::after both set content: "..." and p::selection is defined.' };
            },
            hint: 'Write `h2::before { content: "★ "; color: gold; }`, `a::after { content: " →"; }`, and `p::selection { background: #fde047; }`.',
            solution: { css: 'h2::before { content: "★ "; color: #eab308; }\na::after { content: " →"; }\np::selection { background: #fde047; color: #111827; }' },
          },
          theoryQuestions: [
            {
              q: 'What does `::after` do in CSS?',
              difficulty: 'Easy',
              options: [
                'Inserts content before an element',
                'Styles only the first letter of a heading',
                'Inserts content after an element using the `content` property',
                'Highlights text selected by the user',
              ],
              hintByOption: {
                0: 'Inserting before an element is `::before`.',
                1: 'Styling the first letter is `::first-letter`.',
                3: 'Highlighting selected text is `::selection`.',
              },
              answer: 2,
              why: '`::after` creates a pseudo-element as the last child of the selected element using `content`.',
            },
            {
              q: 'Which pseudo-element styles the part of a webpage highlighted by the user?',
              difficulty: 'Easy',
              options: ['`::before`', '`::selection`', '`::after`', '`::placeholder`'],
              hintByOption: {
                0: '`::before` inserts content before an element.',
                2: '`::after` inserts content after an element.',
                3: '`::placeholder` styles hint text inside an empty `<input>`.',
              },
              answer: 1,
              why: '`::selection` targets text currently highlighted by the user.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the Bug: A developer writes `.tag::before { background: red; padding: 4px; }` to add a small dot before `.tag`, but nothing shows up. What is missing?',
              difficulty: 'Medium',
              options: [
                'The `content` property (such as `content: "";`)',
                'A `z-index: 999;` rule',
                '`display: grid;` on `.tag`',
                'Triple colons `:::before`',
              ],
              hintByOption: {
                1: '`z-index` cannot make a pseudo-element appear if `content` is missing.',
                2: '`::before` works on any element regardless of `display: grid`.',
                3: 'Pseudo-elements always use two colons (`::`).',
              },
              answer: 0,
              why: 'Without a `content` property (`content: "";` or `content: "★ ";`), `::before` and `::after` are never rendered.',
            },
            {
              q: 'Predict Output: `<a href="#">Docs</a>` has `a::after { content: " ↗"; }`. What text visually appears on the link?',
              difficulty: 'Easy',
              options: ['`↗ Docs`', '`Docs ↗`', '`Docs` (arrow hidden)', '`↗` only'],
              hintByOption: {
                0: 'Putting the arrow in front would require `::before`.',
                2: 'Because `content` is provided, the arrow renders visibly.',
                3: 'The real text `Docs` stays intact; `::after` appends after it.',
              },
              answer: 1,
              why: '`::after` appends `" ↗"` immediately after the element\'s existing content `Docs`.',
            },
          ],
        },
        {
          title: '3. CSS Transition vs @keyframes Animation',
          explanation: 'CSS gives you two ways to create smooth motion instead of abrupt instant jumps: Transitions and `@keyframes` Animations. A CSS Transition smoothly interpolates property changes between two states when triggered, while a `@keyframes` Animation runs automatically across multiple stages and can loop endlessly.',
          explanation_ar: 'عشان الحركة في الموقع متبقاش نطّة مفاجئة، الـ `CSS` فيه طريقتين: الـ `Transition` والـ `Animation` (`@keyframes`). الـ `Transition` بيحرك التغيير بنعومة بس لما يحصل حدث زي `:hover`، إنما الـ `@keyframes` بيشتغل أوتوماتيك لوحده على مراحل (`0%` لحد `100%`) وممكن يلف للأبد.',
          analogy: 'A CSS Transition is like an automatic sliding door at a mall—it glides smoothly only when triggered by someone walking up (`:hover`). A `@keyframes` Animation is like a rotating ceiling fan—it spins continuously on its own without waiting for anyone.',
          analogy_ar: 'الـ `Transition` زي باب المول الأوتوماتيك—بيتفتح بنعومة بس لما حد يقرب له (`:hover`). إنما الـ `Animation` زي المروحة—بتلف لوحدها باستمرار من غير ما تستنى حد يدوس زرار.',
          commonMistake: 'Putting `transition` only inside `div:hover` instead of the base `div` rule—if `transition` is only on `:hover`, the animation snaps back abruptly as soon as the mouse leaves!',
          details: [
            { heading: 'CSS Transition (Triggered 2-State Smooth Change)', text: 'Transitions require a trigger such as `:hover`, `:focus`, or a JavaScript class change. You define the start state on the element (e.g. `transition: background-color 0.5s ease;`) and the end state on the trigger (`div:hover { background-color: orange; }`).' },
            { heading: 'CSS @keyframes Animation (Multi-Stage & Looping)', text: 'Animations run automatically with no trigger needed. You define named keyframes (`@keyframes moveRight { 0% { left: 0; } 100% { left: 100px; } }`) and attach them with `animation: moveRight 2s infinite alternate;`, controlling timing, direction, and iteration.' },
          ],
          points: [
            '`CSS Transition`: Needs a trigger (`:hover`, `:focus`, JS); animates start → end state once per trigger.',
            '`CSS Animation`: Runs automatically without a trigger; uses `@keyframes` for multi-stage motion.',
            'Animations support looping (`infinite`), direction (`alternate`), and full timing control.',
          ],
          points_ar: [
            '`CSS Transition`: محتاج محفّز (`:hover` أو `:focus` أو `JS`) وبينقل بسلاسة من البداية للنهاية.',
            '`CSS Animation`: بيشتغل أوتوماتيك من غير محفّز وبيستخدم `@keyframes` لتحديد المراحل.',
            'الأنيميشن بيدعم التكرار (`infinite`) وعكس الاتجاه (`alternate`).',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const mv = doc.querySelector('.mover');
              const c1 = /transition\s*:/.test(clean);
              const c2 = !!mv && win.getComputedStyle(mv).animationName === 'moveRight';
              return { ok: c1 && c2, checks: [c1, c2], msg: c1 && c2 ? 'Awesome! Hover the button for the transition while the green box glides automatically!' : 'Uncomment/add transition on .tr-btn and animation on .mover.' };
            },
            hint: 'Add `transition: background-color 0.5s ease;` in `.tr-btn` and `animation: moveRight 2s infinite alternate;` in `.mover`.',
            solution: { css: '.tr-btn {\n  background: #2563eb;\n  color: #fff;\n  padding: 10px 18px;\n  border: none;\n  border-radius: 8px;\n  transition: background-color 0.5s ease;\n}\n.tr-btn:hover { background-color: orange; }\n\n@keyframes moveRight {\n  0% { left: 0; }\n  100% { left: 100px; }\n}\n.mover {\n  position: relative;\n  margin-top: 16px;\n  width: 140px;\n  padding: 10px;\n  background: #bbf7d0;\n  border-radius: 8px;\n  font-weight: 700;\n  animation: moveRight 2s infinite alternate;\n}' },
          },
          theoryQuestions: [
            {
              q: 'How do CSS Animations differ from CSS Transitions?',
              difficulty: 'Easy',
              options: [
                'Transitions loop infinitely by default while Animations wait for a mouse hover',
                'Animations run automatically with multi-stage `@keyframes`, while Transitions require a trigger like `:hover`',
                'Neither property supports timing curves like `ease`',
                'Transitions only work on text color, never backgrounds',
              ],
              hintByOption: {
                0: 'It is the exact opposite: Animations run automatically and loop, while Transitions wait for triggers.',
                2: 'Both transitions and animations support timing functions like `ease` and `linear`.',
                3: 'Transitions work on `background-color`, `transform`, `opacity`, and many other properties.',
              },
              answer: 1,
              why: 'Transitions wait for a state change trigger; `@keyframes` animations run automatically and support looping and multiple stages.',
            },
            {
              q: 'Which property enables smooth color or size changes when hovering over a button?',
              difficulty: 'Easy',
              options: ['`@keyframes`', '`transform`', '`transition`', '`position`'],
              hintByOption: {
                0: '`@keyframes` defines multi-step animations, not simple hover transitions.',
                1: '`transform` changes shape/position, but jumps instantly without `transition`.',
                3: '`position` controls layout placement without animation.',
              },
              answer: 2,
              why: '`transition` smoothly interpolates property changes triggered by `:hover` or `:focus`.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: Which `@keyframes` syntax is valid in CSS?',
              difficulty: 'Easy',
              options: [
                '`@animation move { from: 0; to: 100px; }`',
                '`keyframes move { start: 0; end: 100px; }`',
                '`@move keyframes { 0%: left 0; 100%: left 100px; }`',
                '`@keyframes move { 0% { left: 0; } 100% { left: 100px; } }`',
              ],
              hintByOption: {
                0: 'The at-rule keyword is `@keyframes`, not `@animation`.',
                1: 'It must begin with `@`, and stages use `0%`/`100%` or `from`/`to`.',
                2: 'The syntax is `@keyframes name { 0% { ... } }`.',
              },
              answer: 3,
              why: '`@keyframes` uses percentage stages (`0%`, `100%`) or `from`/`to` blocks with property declarations.',
            },
            {
              q: 'Spot the Bug: `.box` has `@keyframes moveRight` and `animation: moveRight 2s infinite;` altering `left: 100px;`, yet the box never moves horizontally. What is missing on `.box`?',
              difficulty: 'Challenge',
              options: [
                '`position: relative;` (or `absolute` / `fixed`), because `left` has no effect on default `position: static` elements',
                'A `:hover` pseudo-class',
                '`display: flex;`',
                '`transition: 2s;`',
              ],
              hintByOption: {
                1: '`animation` runs automatically without `:hover`.',
                2: '`display: flex` is unrelated to `left` positioning.',
                3: '`@keyframes` animations do not use the `transition` property.',
              },
              answer: 0,
              why: 'The CSS `left` property only shifts positioned elements (`relative`, `absolute`, `fixed`, or `sticky`).',
            },
          ],
        },
        {
          title: '4. CSS Transform Property (translate, rotate, scale, skew, matrix)',
          explanation: 'The `transform` property lets you visually manipulate an element—moving, rotating, resizing, or skewing it—without altering its actual position in the HTML document flow so neighboring elements do not jump around.',
          explanation_ar: 'خاصية `transform` بتخليك تعدّل شكل أو مكان العنصر بصريًا—تحرّكه أو تلفّه أو تكبّره أو تميّله—من غير ما تغيّر مكانه الحقيقي في الـ `HTML` أو تزق العناصر اللي جنبه.',
          analogy: 'Think of holding a framed photo slightly above a desk: you can slide it sideways (`translate`), tilt it (`rotate`), zoom it (`scale`), or slant it (`skew`) without moving any other books resting on the desk underneath.',
          analogy_ar: 'كأنك ماسك برواز صورة فوق المكتب: تقدر تزحزحه (`translate`) أو تلفه (`rotate`) أو تكبره (`scale`) من غير ما أي كتاب تاني على المكتب يتحرك من مكانه.',
          commonMistake: 'Writing two separate `transform:` lines inside one rule (e.g. `transform: translate(20px); transform: scale(1.2);`)—the second line overwrites the first! Combine them on ONE line separated by spaces.',
          details: [
            { heading: 'Four Core 2D Transform Functions', text: '`translate(x, y)` moves an element horizontally and vertically (`translate(50px, 20px)`). `rotate(angle)` spins clockwise or counterclockwise (`rotate(45deg)`). `scale(x, y)` resizes (`scale(1.5)`), and `skew(x, y)` slants along the X/Y axes (`skew(20deg, 10deg)`).' },
            { heading: 'Combining Transforms with matrix()', text: 'You can chain multiple functions on one line (`transform: translate(20px, -10px) rotate(6deg) scale(1.1);`), or use `matrix(a, b, c, d, tx, ty)` to combine translate, rotate, scale, and skew into a single unified transform function.' },
          ],
          points: [
            '`translate(50px, 20px)`: Moves an element horizontally and vertically without shifting flow.',
            '`rotate(45deg)`: Rotates clockwise (`+`) or counterclockwise (`-`) in degrees.',
            '`scale(1.5)`: Resizes proportionally (`>1` enlarges, `<1` shrinks).',
            '`skew(20deg, 10deg)`: Tilts/skews along X and/or Y axis.',
            '`matrix()`: Combines all four transform functions in one.',
          ],
          points_ar: [
            '`translate(50px, 20px)`: بتحرك العنصر يمين/شمال وفوق/تحت من غير ما تأثر على اللي حواليه.',
            '`rotate(45deg)`: بتلف العنصر بالدرجات مع أو عكس عقارب الساعة.',
            '`scale(1.5)`: بتكبّر أو تصغّر حجم العنصر.',
            '`skew(20deg, 10deg)`: بتميّل العنصر على محور X أو Y.',
            '`matrix()`: بتدمج كل التحويلات دي في دالة واحدة.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const ok = /\.card:hover[\s\S]*transform\s*:/.test(clean) && /(translate|rotate|scale|skew|matrix)\s*\(/.test(clean);
              return { ok, checks: [ok], msg: ok ? 'Awesome! Hover the yellow card to watch it lift, tilt, and zoom without shifting layout.' : 'Add a transform function inside .card:hover.' };
            },
            hint: 'Inside `.card:hover` write `transform: translate(20px, -10px) rotate(6deg) scale(1.1);`.',
            solution: { css: '.card {\n  width: 150px;\n  margin: 40px;\n  padding: 20px;\n  background: #fde68a;\n  border: 2px solid #d97706;\n  border-radius: 10px;\n  font-weight: 700;\n  text-align: center;\n  transition: transform 0.35s ease;\n}\n.card:hover {\n  transform: translate(20px, -10px) rotate(6deg) scale(1.1);\n}' },
          },
          theoryQuestions: [
            {
              q: 'Which `transform` function combines translate, rotate, scale, and skew into a single call?',
              difficulty: 'Medium',
              options: ['`combine()`', '`matrix()`', '`group()`', '`merge()`'],
              hintByOption: {
                0: '`combine()` is not a CSS transform function.',
                2: '`group()` is not a CSS transform function.',
                3: '`merge()` is not a CSS transform function.',
              },
              answer: 1,
              why: '`matrix(a, b, c, d, tx, ty)` packs all 2D transformations into one mathematical function.',
            },
            {
              q: 'Which property resizes an element visually without pushing neighboring elements away?',
              difficulty: 'Easy',
              options: ['`transform: rotate();`', '`transform: translate();`', '`transform: scale();`', '`transform: skew();`'],
              hintByOption: {
                0: '`rotate()` spins the element.',
                1: '`translate()` shifts position.',
                3: '`skew()` slants angles.',
              },
              answer: 2,
              why: '`transform: scale()` enlarges or shrinks an element visually without changing HTML layout flow.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Output: What does `transform: translate(50px, 20px);` do?',
              difficulty: 'Easy',
              options: [
                'Rotates the element 50 degrees clockwise',
                'Moves the element 50px right and 20px down',
                'Scales the element to 50px wide and 20px tall',
                'Skews the element 50 degrees along X',
              ],
              hintByOption: {
                0: 'Rotation uses `rotate(deg)`.',
                2: 'Resizing uses `scale()`.',
                3: 'Tilting uses `skew()`.',
              },
              answer: 1,
              why: 'The first value of `translate(x, y)` shifts horizontally (`50px` right) and the second shifts vertically (`20px` down).',
            },
            {
              q: 'Spot the Bug: A developer writes `.box { transform: rotate(15deg); transform: scale(1.2); }` and notices the box scales up, but does NOT rotate. Why?',
              difficulty: 'Challenge',
              options: [
                'The second `transform:` declaration overwrote the first—combine them as `transform: rotate(15deg) scale(1.2);`',
                '`rotate()` cannot be used with `scale()` on the same element',
                'Angles must be written in pixels instead of `deg`',
                '`scale(1.2)` resets rotation back to 0',
              ],
              hintByOption: {
                1: 'You can chain as many transform functions as you want inside one `transform:` rule.',
                2: 'Rotation requires angle units such as `deg` or `rad`.',
                3: 'It was overwritten by CSS cascade, not mathematically reset by `scale()`.',
              },
              answer: 0,
              why: 'Repeating the same property (`transform`) causes the later declaration to replace the earlier one; space-separate multiple transform functions in one rule.',
            },
          ],
        },
        {
          title: '5. CSS Variables (:root --var & var())',
          explanation: 'CSS Variables (custom properties) let you store reusable values—such as brand colors, font families, and spacing sizes—in one central place and reuse them across your entire stylesheet. This keeps your design consistent and makes global theme updates instant.',
          explanation_ar: 'متغيرات الـ `CSS` (`CSS Variables`) بتخليك تخزّن قيم بتستخدمها كتير—زي ألوان الموقع أو المقاسات أو الخطوط—في مكان واحد وتنادي عليها في أي حتة في ملف الـ `CSS`. بكده كودك بيبقى أنضف، ولو حبيت تغير لون الموقع كله، بتغيره من سطر واحد بس.',
          analogy: 'Think of saving your friend\'s phone number under a contact name like "Brand Blue": instead of retyping the 11-digit number (`#2563eb`) in fifty places, you just tap the contact name (`var(--main-color)`), and if they change numbers you only edit it once.',
          analogy_ar: 'زي ما تسجّل رقم صاحبك باسم على الموبايل: بدل ما تكتب الكود `#2563eb` خمسين مرة في كل حتة، بتستدعي الاسم (`var(--main-color)`)، ولو الرقم اتغير بتعدله مرة واحدة في جهات الاتصال.',
          commonMistake: 'Writing `var(--color): blue;` to declare a variable or forgetting the double dash `--`—declaration uses `--name: value;` inside `:root`, and reading uses `var(--name)`.',
          details: [
            { heading: 'Declaring Global Variables in :root', text: 'Custom property names always begin with two dashes (`--`), like `--main-color: #2563eb;`. Placing them inside the `:root` selector makes them accessible to every element on the page.' },
            { heading: 'Applying Variables with var()', text: 'Read any variable using `var(--main-color)` inside any CSS property (`color`, `background-color`, `border`, `padding`). You can even provide a fallback value (`var(--main-color, black)`) in case the variable is undefined.' },
          ],
          points: [
            'Declare custom properties inside `:root` with a double dash (`--`): `--main-color: #2563eb;`.',
            'Reuse values anywhere with `var(--main-color)`.',
            'Makes stylesheets cleaner, consistent, and far easier to maintain or re-theme.',
          ],
          points_ar: [
            'عشان تعرّف متغير جوه `:root` لازم يبدأ بشرطتين `--`: زي `--main-color: #2563eb;`.',
            'عشان تستخدمه في أي قاعدة بتكتب `var(--main-color)`.',
            'بيخلي الكود منظم وموحّد، وتعديل الألوان في المشروع كله بيتم من مكان واحد.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const val = win.getComputedStyle(doc.documentElement).getPropertyValue('--main-color').trim();
              const uses = (clean.match(/var\s*\(\s*--main-color\s*\)/g) || []).length >= 2;
              return { ok: val.length > 0 && uses, checks: [val.length > 0, uses], msg: val.length > 0 && uses ? 'Theme updated! Change --main-color once to recolor both elements.' : 'Define --main-color in :root and use var(--main-color) in h1 and .btn.' };
            },
            hint: 'Add `--main-color: #16a34a;` in `:root`, `color: var(--main-color);` in `h1`, and `background: var(--main-color);` in `.btn`.',
            solution: { css: ':root {\n  --main-color: #16a34a;\n}\nh1 { color: var(--main-color); }\n.btn {\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  border-radius: 8px;\n  background: var(--main-color);\n}' },
          },
          theoryQuestions: [
            {
              q: 'Why do developers store brand colors inside `:root` CSS variables?',
              difficulty: 'Easy',
              options: [
                'Because CSS rejects hex colors unless wrapped in `var()`',
                'To convert CSS styles into JavaScript objects',
                'To store reusable values in one place for cleaner, consistent, easily maintained themes',
                'Because `:root` prevents users from inspecting code in DevTools',
              ],
              hintByOption: {
                0: 'Hex colors like `#2563eb` work anywhere without variables.',
                1: 'CSS variables remain pure CSS.',
                3: 'DevTools displays CSS variables cleanly in Styles and Computed tabs.',
              },
              answer: 2,
              why: 'CSS variables eliminate duplicate magic values and make theming and maintenance effortless.',
            },
            {
              q: 'How are CSS Variables declared?',
              difficulty: 'Easy',
              options: [
                '`--main-color: red;`',
                '`$main-color: red;`',
                '`var(--main-color): red;`',
                '`@variable main-color: red;`',
              ],
              hintByOption: {
                1: '`$name` is Sass/SCSS syntax, not standard CSS.',
                2: '`var()` is used to READ a variable, not declare it.',
                3: '`@variable` is not valid CSS syntax.',
              },
              answer: 0,
              why: 'Standard CSS custom properties always start with two dashes (`--`).',
            },
          ],
          practicalQuestions: [
            {
              q: 'Spot the Bug: A student writes `:root { main-color: #2563eb; } .btn { background: var(main-color); }` and the button has no background. Why?',
              difficulty: 'Medium',
              options: [
                'Both the declaration and `var()` are missing the required double dash `--` (`--main-color`)',
                '`:root` must be placed at the bottom of the CSS file',
                'Hex colors cannot be stored inside CSS variables',
                '`.btn` cannot read variables defined in `:root`',
              ],
              hintByOption: {
                1: '`:root` is normally placed at the top of a stylesheet so everything below can read it.',
                2: 'Colors, sizes, fonts, and shadows can all be stored in CSS variables.',
                3: 'Every element in the document inherits custom properties from `:root`.',
              },
              answer: 0,
              why: 'CSS custom property names MUST start with `--` when declared (`--main-color`) and when referenced (`var(--main-color)`).',
            },
            {
              q: 'Predict Output: `:root { --accent: #f97316; } p { --accent: #2563eb; color: var(--accent); }`. What color is `<p>` text?',
              difficulty: 'Challenge',
              options: [
                'Orange (`#f97316`)',
                'Blue (`#2563eb`)',
                'Black (invalid override)',
                'Transparent',
              ],
              hintByOption: {
                0: '`:root` sets `#f97316` globally, but `p` redeclares `--accent` locally with higher specificity.',
                2: 'CSS variables cascade normally and can be overridden on any selector.',
                3: 'Because `--accent` is defined on `p`, `var(--accent)` resolves to `#2563eb`.',
              },
              answer: 1,
              why: 'CSS custom properties follow normal CSS scoping/cascade—redeclaring `--accent` on `p` overrides `:root` for `<p>`.',
            },
          ],
        },
        {
          title: '6. CSS Combinators (Space, >, +, ~) & Specificity',
          extra: true,
          explanation: 'CSS Combinators define the HTML family relationship between two selectors so you can target elements accurately without adding extra classes everywhere. [Extra beyond printed book] Knowing how combinators stack also helps you understand CSS Specificity and `!important` when multiple rules compete on the same element.',
          explanation_ar: 'روابط الاختيار (`CSS Combinators`) بتحدد العلاقة العائلية بين عنصرين في الـ `HTML` عشان تصطاد العنصر الصح من غير ما تحط كلاسات في كل سطر. [إضافة خارج الكتاب] وبما إن الـ `Combinators` بتجمع كذا `selector` مع بعض، ده مدخل ممتاز نفهم معاه أولوية الـ `Specificity` وكلمة `!important` لما كذا قاعدة تتخانق على نفس العنصر.',
          analogy: 'Think of giving directions in a family tree: Space (`article p`) means "any descendant in this house," `>` (`ul > li`) means "only my direct kids," `+` (`h1 + p`) means "the sibling sitting right next to me," and `~` (`h1 ~ p`) means "all siblings sitting after me."',
          analogy_ar: 'زي العيلة: المسافة (`article p`) يعني أي حد من الأحفاد جوه البيت، و`>` (`ul > li`) يعني الأولاد المباشرين بس، و`+` (`h1 + p`) يعني الأخ اللي قاعد جنبي علطول، و`~` (`h1 ~ p`) يعني كل إخواتي اللي بعدي.',
          commonMistake: 'Confusing `+` (only the very first sibling immediately after) with `~` (all following siblings), or overusing `!important` instead of writing a clean, specific selector.',
          details: [
            { heading: 'The Four CSS Combinators', text: '1. Descendant (`article p` — space): matches ALL `<p>` inside `<article>` at any depth. 2. Child (`ul > li` — `>`): matches ONLY direct `<li>` children of `<ul>`. 3. Adjacent Sibling (`h1 + p` — `+`): matches ONLY the first `<p>` immediately after `<h1>`. 4. General Sibling (`h1 ~ p` — `~`): matches ALL `<p>` siblings following `<h1>`.' },
            { heading: 'Specificity & !important [Extra beyond printed book]', text: 'When two CSS rules target the same element, the browser picks the winner by Specificity weight: Inline `style=""` (`1000`) > ID `#id` (`100`) > Class / Pseudo-class / Attribute `.cls` `:hover` (`10`) > Element / Pseudo-element `p` `::after` (`1`). Combinators (`>`, `+`, `~`, space) add 0 weight themselves, while `!important` forces a property to override normal specificity.' },
          ],
          points: [
            '`Descendant (space)` (`article p`): Targets all nested `<p>` inside `<article>`.',
            '`Child (>)` (`ul > li`): Targets ONLY direct `<li>` children of `<ul>`.',
            '`Adjacent Sibling (+)` (`h1 + p`): Targets ONLY the immediate next `<p>` after `<h1>`.',
            '`General Sibling (~)` (`h1 ~ p`): Targets ALL `<p>` siblings after `<h1>`.',
            '[Extra beyond printed book] Specificity order: Inline > `#id` > `.class` / `:pseudo-class` > element, with `!important` overriding all normal rules.',
          ],
          points_ar: [
            '`Descendant` (مسافة `article p`): بيستهدف كل `<p>` جوه `<article>` مهما كانت متداخلة.',
            '`Child` (`>` `ul > li`): بيستهدف الأولاد المباشرين `<li>` جوه `<ul>` بس.',
            '`Adjacent Sibling` (`+` `h1 + p`): بيستهدف أول `<p>` جاي بعد `<h1>` مباشرةً.',
            '`General Sibling` (`~` `h1 ~ p`): بيستهدف كل أخوات `<p>` اللي بعد `<h1>`.',
            '[إضافة خارج الكتاب] ترتيب الأولوية (`Specificity`): الستايل جوه التاج > `#id` > `.class` / `:hover` > اسم التاج، وكلمة `!important` بتكسر الترتيب العادي.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const c1 = /ul\s*>\s*li/.test(clean);
              const c2 = /h1\s*\+\s*p/.test(clean);
              const c3 = /h1\s*~\s*p/.test(clean);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Notice how + hits only the 1st paragraph while ~ hits both sibling paragraphs!' : 'Add rules for ul > li, h1 + p, and h1 ~ p.' };
            },
            hint: 'Add `ul > li { color: green; font-weight: 700; }`, `h1 + p { color: orange; }`, and `h1 ~ p { background: #fef3c7; }`.',
            solution: { css: 'ul > li { color: #15803d; font-weight: 700; }\nh1 + p { color: #ea580c; font-weight: 700; }\nh1 ~ p { background: #fef3c7; padding: 6px; }' },
          },
          theoryQuestions: [
            {
              q: 'Which combinator selects ONLY direct children and ignores deeper nested elements?',
              difficulty: 'Easy',
              options: ['Space (Descendant selector)', '`~` (General sibling)', '`>` (Child selector)', '`+` (Adjacent sibling)'],
              hintByOption: {
                0: 'Space selects descendants at ANY nesting depth.',
                1: '`~` selects following siblings at the same level, not children.',
                3: '`+` selects the immediate next sibling, not children.',
              },
              answer: 2,
              why: 'The child combinator `>` stops after one level of nesting.',
            },
            {
              q: 'Which combinator selects ALL siblings that appear after an element?',
              difficulty: 'Easy',
              options: ['`+`', '`>`', 'Space', '`~`'],
              hintByOption: {
                0: '`+` selects ONLY the single immediate next sibling.',
                1: '`>` selects direct children, not siblings.',
                2: 'Space selects nested descendants, not siblings.',
              },
              answer: 3,
              why: 'The general sibling combinator `~` matches every following sibling sharing the same parent.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Predict Match: An `<h1>` is followed by three `<p>` tags inside the same container. How many paragraphs does `h1 + p` style?',
              difficulty: 'Medium',
              options: [
                'All three `<p>` tags',
                'Only the first `<p>` immediately after `<h1>`',
                'The last `<p>` only',
                'None, because `<h1>` cannot be a sibling of `<p>`',
              ],
              hintByOption: {
                0: 'Matching all following siblings would be `h1 ~ p`.',
                2: 'Adjacent sibling `+` picks the first one immediately after `<h1>`, not the last.',
                3: 'Any elements sharing the same parent container are siblings.',
              },
              answer: 1,
              why: 'The adjacent sibling combinator `+` matches only the single immediate next sibling.',
            },
            {
              q: 'Predict Specificity [Extra beyond printed book]: An element `<p id="intro" class="lead">` matches `p.lead { color: blue; }`, `#intro { color: green; }`, and `p { color: red !important; }`. What color wins?',
              difficulty: 'Challenge',
              options: ['Blue', 'Green', 'Red (because `!important` overrides specificity)', 'Purple'],
              hintByOption: {
                0: '`p.lead` has specificity `11`, which loses to `#intro` (`100`) and `!important`.',
                1: '`#intro` (`100`) normally beats classes and tags, EXCEPT when another rule uses `!important`.',
                3: 'CSS does not blend competing colors together.',
              },
              answer: 2,
              why: '`!important` overrides normal selector specificity, so `color: red !important;` wins even on a simple `p` tag selector.',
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
          explanation: 'In Steps 1 and 2 of our final project, we build the clean HTML skeleton for a styled blog showcase. Inside a main `.container`, we place an `<h1>` heading and a `.blogs-container` wrapper holding clickable `<a class="post">` blog post cards.',
          explanation_ar: 'في الخطوتين 1 و2 من مشروع المدونة الأخير، بنبني الهيكل الأساسي للـ `HTML`. جوه حاوية `.container` بنحط عنوان `<h1>` وجنبه `.blogs-container` اللي بتشيل كروت المقالات—وكل كارت عبارة عن لينك `<a class="post">` تقدر تدوس عليه.',
          analogy: 'Think of a magazine stand at a bookstore: `.container` is the display wall, `.blogs-container` is the shelf holding cards side by side, and each `<a class="post">` is a glossy magazine cover showing a photo, topic tag, headline, blurb, and "Read →" prompt.',
          analogy_ar: 'تخيل استاند مجلات في مكتبة: `.container` هو الحيطة كلها، و`.blogs-container` هو الرف اللي الكروت مرصوصة عليه جنب بعض، وكل `<a class="post">` هو غلاف مجلة عليه صورة ووسم القسم وعنوان ووصف وزرار `Read →`.',
          commonMistake: 'Nesting an extra `<a>` tag inside `<a href="#/" class="post">`—HTML forbids clickable `<a>` links nested inside other `<a>` links, so use a `<div>` for `.more`!',
          details: [
            { heading: 'Step 1: Page Wrapper & Font Awesome', text: 'The HTML head links `style.css` and Font Awesome icons (`<link rel="stylesheet" href="...font-awesome...">`). Inside `<body>`, `<div class="container">` wraps `<h1>Our latest blog posts</h1>` and `<div class="blogs-container">`.' },
            { heading: 'Step 2: Clickable Blog Card Anatomy', text: 'Each card is `<a href="#/" class="post">` containing five children: `<img src="image1.jpg" alt="...">`, `<small>Category</small>`, `<h2>Blog Post Title</h2>`, `<p class="description">...</p>`, and `<div class="more"><p>Read</p><i class="fas fa-long-arrow-alt-right"></i></div>`.' },
          ],
          points: [
            '`.container` wraps `<h1>Our latest blog posts</h1>` and `.blogs-container`.',
            'Each blog card is a clickable `<a href="#/" class="post">` element.',
            'Card contents: `<img>` thumbnail, `<small>` category tag, `<h2>` title, `<p class="description">`.',
            '`<div class="more">` holds `<p>Read</p>` and an arrow icon.',
          ],
          points_ar: [
            'حاوية `.container` بتلم عنوان `<h1>Our latest blog posts</h1>` و`.blogs-container`.',
            'كل كارت مقال هو لينك قابل للضغط `<a href="#/" class="post">`.',
            'جوه الكارت: صورة `<img>`، ووسم `<small>` للقسم، وعنوان `<h2>`، وفقرة `.description`.',
            'تحت خالص `<div class="more">` جواه كلمة `Read` وأيقونة سهم.',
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
              q: 'Why is each blog post card wrapped in an `<a href="#/" class="post">` element?',
              difficulty: 'Easy',
              options: [
                'Because `<div>` elements cannot contain `<h2>` headings',
                'So the entire card behaves as one clickable link',
                'To automatically apply `display: flex`',
                'Because Font Awesome only loads inside `<a>` tags',
              ],
              hintByOption: {
                0: '`<div>` elements can hold headings, images, and paragraphs.',
                2: '`<a>` defaults to `display: inline`; Flexbox is added via CSS.',
                3: 'Font Awesome icons work inside any HTML tag.',
              },
              answer: 1,
              why: 'Wrapping the card in an anchor `<a>` makes the entire card clickable for visitors.',
            },
            {
              q: 'Which HTML tag inside `.post` displays the blog category label before the title?',
              difficulty: 'Easy',
              options: ['`<small>`', '`<footer>`', '`<table>`', '`<meta>`'],
              hintByOption: {
                1: '`<footer>` is a page/section footer, not the category pill inside `.post`.',
                2: '`<table>` builds tabular rows and columns.',
                3: '`<meta>` goes inside `<head>` and is invisible on the page.',
              },
              answer: 0,
              why: 'The project uses `<small>Category</small>` styled as a dark pill badge above the `<h2>` title.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: Which class inside `.post` groups the "Read" label and arrow icon at the bottom of the card?',
              difficulty: 'Easy',
              options: ['`.description`', '`.container`', '`.more`', '`.blogs-container`'],
              hintByOption: {
                0: '`.description` holds the short preview paragraph.',
                1: '`.container` is the outer page wrapper.',
                3: '`.blogs-container` wraps all cards together.',
              },
              answer: 2,
              why: '`<div class="more">` groups the "Read" label and arrow icon at the bottom of the card.',
            },
            {
              q: 'Spot the Bug: A student puts `<a href="#/">Read</a>` inside `<a href="#/" class="post">...</a>` and the browser splits the card layout awkwardly. Why?',
              difficulty: 'Medium',
              options: [
                'HTML does not allow an `<a>` tag nested inside another `<a>` tag—use `<div class="more"><p>Read</p></div>` instead',
                'Only one `<a>` tag is allowed per webpage',
                'Class `.post` disables `<p>` tags',
                'Links cannot contain `<p>` tags unless `float: left` is used',
              ],
              hintByOption: {
                1: 'A webpage can contain hundreds of `<a>` tags, just not nested inside each other.',
                2: 'Classes never disable HTML tags.',
                3: 'In HTML5, block elements like `<p>` and `<div>` are valid inside `<a>`.',
              },
              answer: 0,
              why: 'Interactive `<a>` elements cannot be nested inside another `<a>`—that is why `.more` is a `<div>` containing `<p>`.',
            },
          ],
        },
        {
          title: '2. Styled Blog CSS (:root, Flexbox, :hover Scale/Shadow & Badges)',
          explanation: 'In Steps 3 through 9, we turn the plain HTML cards into a modern responsive showcase. We import the `Lato` font, define `--dark: #2b2d42;` in `:root`, center the layout with Flexbox, add smooth `:hover` zoom and shadow effects, crop images with `object-fit: cover`, and style the category pill and Read More row.',
          explanation_ar: 'في الخطوات من 3 لـ 9، بنحوّل الـ `HTML` العادي لكروت احترافية. بنعرّف متغير `--dark: #2b2d42;` في `:root`، ونوسّط الصفحة والكروت بـ `Flexbox`، ونعمل حركة `hover` ناعمة بتكبّر الكارت وتضيفله ظل (`box-shadow`)، ونظبط الصورة بـ `object-fit: cover` والوسم في كبسولة (`pill`) وصف `Read More`.',
          analogy: 'Imagine picking up a trading card on a desk: `transition: all 0.3s ease` makes your hand move smoothly, `scale(1.05)` brings the card slightly closer to your eyes, and `box-shadow` casts a real shadow underneath it.',
          analogy_ar: 'زي ما ترفع كارت من على المكتب: `transition: all 0.3s ease` بتخلي الحركة ناعمة، و`scale(1.05)` بتقرّب الكارت من عينيك شوية، و`box-shadow` بيرسم ضل تحته كأنه اترفع في الهوا.',
          commonMistake: 'Forgetting `width: fit-content;` on `.post small` inside a flex column—without it, the dark category pill stretches across 100% of the card width!',
          details: [
            { heading: 'Layout, Variables & Hover Lift', text: '`:root { --dark: #2b2d42; }` stores our primary text and badge color. `.container` (`100vh`/`100vw`) and `.blogs-container` (`max-width: 1200px`) use Flexbox to center cards. `.post` sets `flex-direction: column`, `text-decoration: none`, and `transition: all 0.3s ease;`, while `.post:hover` applies `transform: scale(1.05);` and `box-shadow: 0 10px 5px rgba(0, 0, 0, 0.3);`.' },
            { heading: 'Image Fit, Category Pill & Responsive Polish', text: '`.post img` sets `height: 50%; width: 100%; object-fit: cover;` so photos never stretch. `.post small` uses `border-radius: 10px; width: fit-content;` for a compact pill, `.post .more` uses `display: flex; justify-content: space-between; align-items: center; color: cornflowerblue;`, and a `@media` query stacks cards vertically on mobile.' },
          ],
          points: [
            '`:root { --dark: #2b2d42; }` + Google Font `Lato` + `* { margin: 0; padding: 0; }`.',
            '`.post` uses `display: flex; flex-direction: column; transition: all 0.3s ease;`.',
            '`.post:hover` enlarges and lifts with `transform: scale(1.05);` and `box-shadow`.',
            '`.post img` uses `object-fit: cover;`; `.post small` uses `width: fit-content; border-radius: 10px;`.',
            '`.post .more` aligns "Read" and arrow with `display: flex; justify-content: space-between;`.',
          ],
          points_ar: [
            '`:root { --dark: #2b2d42; }` مع خط `Lato` وتصفير الهوامش `* { margin: 0; padding: 0; }`.',
            '`.post` بتستخدم `display: flex; flex-direction: column; transition: all 0.3s ease;`.',
            '`.post:hover` بتكبّر الكارت بـ `transform: scale(1.05);` وتضيف `box-shadow`.',
            '`.post img` بتاخد `object-fit: cover;` عشان الصورة متتمطش، و`.post small` بتاخد `width: fit-content;`.',
            '`.post .more` بتوزّع كلمة `Read` والسهم على الطرفين بـ `display: flex; justify-content: space-between;`.',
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
              const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
              const more = doc.querySelector('.post .more');
              const c1 = /\.post:hover[\s\S]*scale\s*\(\s*1\.05\s*\)/.test(clean) && /box-shadow\s*:/.test(clean);
              const c2 = !!more && win.getComputedStyle(more).display === 'flex' && win.getComputedStyle(more).justifyContent === 'space-between';
              const c3 = /@media\s*\(\s*max-width\s*:\s*600px\s*\)/.test(clean) && /flex-direction\s*:\s*column/.test(clean);
              return { ok: c1 && c2 && c3, checks: [c1, c2, c3], msg: c1 && c2 && c3 ? 'Blog cards polished and mobile-ready!' : 'Check .post:hover, .post .more, and @media (max-width: 600px).' };
            },
            hint: 'Add `.post:hover { transform: scale(1.05); box-shadow: 0 10px 12px rgba(0,0,0,0.25); }`, `.post .more { display: flex; justify-content: space-between; align-items: center; color: cornflowerblue; }`, and `@media (max-width: 600px) { .blogs-container { flex-direction: column; align-items: center; } }`.',
            solution: { css: ':root { --dark: #2b2d42; }\n.container { padding: 16px; background: #edf2f4; text-align: center; }\n.blogs-container { display: flex; justify-content: center; gap: 16px; }\n.post { background: #fff; width: 200px; padding: 14px; display: flex; flex-direction: column; text-align: left; text-decoration: none; color: var(--dark); border-radius: 8px; transition: all 0.3s ease; }\n.post small { background: var(--dark); color: #fff; padding: 3px 10px; border-radius: 10px; width: fit-content; }\n.post:hover { transform: scale(1.05); box-shadow: 0 10px 12px rgba(0,0,0,0.25); }\n.post .more { display: flex; justify-content: space-between; align-items: center; color: cornflowerblue; }\n@media (max-width: 600px) { .blogs-container { flex-direction: column; align-items: center; } }' },
          },
          theoryQuestions: [
            {
              q: 'What does `object-fit: cover;` do on `.post img`?',
              difficulty: 'Easy',
              options: [
                'Hides the image on mobile viewports',
                'Adds a rounded shadow border around the photo',
                'Scales the image to fill its container cleanly without distorting aspect ratio',
                'Converts `.jpg` photos into `.png`',
              ],
              hintByOption: {
                0: '`object-fit` does not hide images.',
                1: 'Borders and shadows use `border` and `box-shadow`.',
                3: 'CSS never converts image file formats.',
              },
              answer: 2,
              why: '`object-fit: cover;` crops excess edges if needed so photos fill fixed-size boxes without squishing.',
            },
            {
              q: 'Why does `.post small` include `width: fit-content;` inside a flex-column card?',
              difficulty: 'Medium',
              options: [
                'So the dark badge wraps tightly around its text instead of stretching across the full card width',
                'To hide the category tag until hovered',
                'To center the `<h2>` heading vertically',
                'Because `<small>` tags are invisible without `fit-content`',
              ],
              hintByOption: {
                1: '`width: fit-content` affects width, not hover visibility.',
                2: 'It sizes the `<small>` badge only.',
                3: '`<small>` is visible by default.',
              },
              answer: 0,
              why: 'Flex-column children default to `align-items: stretch`, so `width: fit-content` keeps the pill compact.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: Which `.post:hover` rule creates the smooth enlargement and drop shadow from the project?',
              difficulty: 'Easy',
              options: [
                '`transform: rotate(90deg);`',
                '`transform: scale(1.05); box-shadow: 0 10px 5px rgba(0, 0, 0, 0.3);`',
                '`grid-column: span 2;`',
                '`display: none;`',
              ],
              hintByOption: {
                0: '`rotate(90deg)` turns the card sideways.',
                2: 'Blog cards use Flexbox, and changing span on hover jumps layout.',
                3: '`display: none` would make the card disappear on hover!',
              },
              answer: 1,
              why: '`transform: scale(1.05)` gently enlarges the card by 5% while `box-shadow` adds elevation depth.',
            },
            {
              q: 'Spot the Bug: On mobile screens, the 3 blog cards shrink into skinny unreadable strips side-by-side. Which rule fixes them to stack vertically under 600px?',
              difficulty: 'Medium',
              options: [
                '`@media (max-width: 600px) { .blogs-container { flex-direction: column; } }`',
                '`@media (min-width: 600px) { .blogs-container { flex-direction: row; } }`',
                '`.post { position: fixed; }`',
                '`.container { overflow: hidden; }`',
              ],
              hintByOption: {
                1: '`min-width: 600px` applies to screens 600px and WIDER, not mobile.',
                2: '`position: fixed` pins elements to the viewport corner.',
                3: '`overflow: hidden` clips cards off instead of stacking them.',
              },
              answer: 0,
              why: 'A `@media (max-width: 600px)` rule switching `.blogs-container` to `flex-direction: column` stacks cards neatly on phones.',
            },
          ],
        },
        {
          title: '3. GitHub Concepts: Repo, Commit, Push, Branch, PR & Fork vs Clone',
          explanation: 'GitHub is a popular online platform for storing, managing, sharing, and collaborating on code, built on top of the Git version control system. Understanding repositories, commits, pushes, branches, pull requests, and the difference between forking and cloning prepares you to work on real software teams.',
          explanation_ar: 'منصة `GitHub` هي أشهر مكان للمطورين عشان يحفظوا الكود بتاعهم، يديروه، ويشتغلوا عليه مع فرق، وهي مبنية فوق نظام إدارة النسخ `Git`. فهم مصطلحات زي `Repository` و`Commit` و`Push` و`Branch` و`Pull Request` والفرق بين `Fork` و`Clone` أساسي لأي مبرمج.',
          analogy: 'Think of a `Repository` like a shared project notebook with a rewind button: a `commit` saves a dated page snapshot, a `branch` is scratch paper to test a new idea safely, and a `pull request` asks your team to review and copy your scratch work into the main notebook.',
          analogy_ar: 'تخيل كراسة مشروع مشتركة فيها زرار ترجيع للزمن: الـ `Commit` بيحفظ نسخة بتاريخ، والـ `Branch` ورقة مسودة بتجرب فيها ميزة جديدة من غير ما تبوّظ الأصل، والـ `Pull Request` طلب مراجعة عشان تدمج شغلك في النسخة الرئيسية.',
          commonMistake: 'Mixing up Fork and Clone—`Fork` creates a copy on YOUR GitHub account in the cloud, while `Clone` downloads a repository folder onto YOUR local computer.',
          details: [
            { heading: 'Why Developers Use GitHub', text: 'GitHub provides safe cloud backup for your code, seamless team collaboration on large projects, open-source contributions to the global developer community, a public portfolio to showcase your work to employers, and a place to read and learn from other developers\' code.' },
            { heading: 'Branches, Pull Requests & Fork vs. Clone', text: 'A `Branch` creates a parallel version of a repository so you can build features safely without breaking `main`. A `Pull Request (PR)` proposes merging changes from one branch (or fork) into another. `Forking` copies another person\'s repo into your GitHub account online, while `Cloning` downloads a repo to your local computer.' },
          ],
          points: [
            '`Git` vs `GitHub`: `Git` is the version control system; `GitHub` is the cloud collaboration platform built on Git.',
            '`Repository (repo)`: A project folder containing all files and full revision history.',
            '`Commit`: A saved change/snapshot; `Push`: Uploading local changes to GitHub.',
            '`Branch`: Parallel version of a repo; `Pull Request`: Request to review and merge branch changes.',
            '`Fork` = copy repo to your GitHub cloud account; `Clone` = download repo to your local computer.',
          ],
          points_ar: [
            '`Git` ضد `GitHub`: الـ `Git` هو نظام تتبع النسخ نفسه، و`GitHub` هو الموقع السحابي المبني عليه.',
            '`Repository (repo)`: مجلد المشروع اللي فيه كل الملفات وتاريخ التعديلات.',
            '`Commit`: حفظ لقطة تعديل محلية؛ و`Push`: رفع التعديلات دي لـ `GitHub`.',
            '`Branch`: نسخة متوازية من المشروع؛ و`Pull Request`: طلب دمج ومراجعة التعديلات.',
            '`Fork` = نسخ المشروع لحسابك على `GitHub` أونلاين؛ و`Clone` = تحميل المشروع على جهازك.',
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
              difficulty: 'Medium',
              options: [
                'Cloning deletes the original repository from GitHub',
                'They are two identical words for downloading a ZIP file',
                'Forking copies a repo to your GitHub account online, whereas cloning downloads a repo to your local computer',
                'Forking only works on private repositories',
              ],
              hintByOption: {
                0: 'Cloning simply downloads a copy to your computer without deleting anything.',
                1: 'A fork lives in the cloud under your GitHub profile; a clone lives on your hard drive.',
                3: 'Forking is primarily used on public/open-source repositories.',
              },
              answer: 2,
              why: 'A fork lives in your GitHub account on the web, whereas `git clone` downloads a working copy onto your computer.',
            },
            {
              q: 'True or False: GitHub is only for professional developers.',
              difficulty: 'Easy',
              options: [
                'True — students cannot create free accounts',
                'False — students, beginners, and teams use GitHub to learn, back up code, and showcase projects',
                'True — unless you pay a monthly server fee',
                'True — GitHub only supports C++ enterprise apps',
              ],
              hintByOption: {
                0: 'Anyone can create a free GitHub account.',
                2: 'GitHub offers free public/private repositories and free GitHub Pages for public repos.',
                3: 'GitHub hosts HTML, CSS, JavaScript, Python, and almost every language.',
              },
              answer: 1,
              why: 'Students and developers at every level use GitHub to learn, back up code, collaborate, and build portfolios.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Concept: Which GitHub feature lets teammates review your branch changes before merging them into `main`?',
              difficulty: 'Easy',
              options: ['Pull Request', 'Git Init', 'Drag and Drop', 'CSS Reset'],
              hintByOption: {
                1: '`git init` initializes a brand-new local repository.',
                2: 'Drag and Drop uploads files manually via the browser.',
                3: 'CSS Reset clears default browser margins/padding.',
              },
              answer: 0,
              why: 'A Pull Request opens a review and discussion before merging one branch into another.',
            },
            {
              q: 'Predict Action: You run `git push` after saving a commit on your laptop. What does `git push` do?',
              difficulty: 'Easy',
              options: [
                'Downloads changes from GitHub',
                'Deletes your local files',
                'Uploads your local commits to GitHub',
                'Renames your repository automatically',
              ],
              hintByOption: {
                0: 'Downloading remote changes is `git pull` or `git clone`.',
                1: '`git push` uploads safely without deleting local work.',
                3: 'Renaming a repository is done in GitHub Settings.',
              },
              answer: 2,
              why: '`git push` uploads local committed changes to your remote GitHub repository.',
            },
          ],
        },
        {
          title: '4. Deploying Static Sites to GitHub Pages',
          explanation: 'GitHub Pages is a free service that hosts static websites (`HTML`, `CSS`, and `JavaScript`) directly from a public GitHub repository. In four straightforward steps—creating a repository, uploading your files, enabling Pages in Settings, and opening your live link—anyone in the world can visit your blog.',
          explanation_ar: 'خدمة `GitHub Pages` بتستضيفلك المواقع الثابتة (`HTML` و`CSS` و`JavaScript`) ببلاش مباشرة من مستودع عام (`Public Repository`) على `GitHub`. في 4 خطوات بس، موقعك بيبقى شغال أونلاين وله رابط حقيقي أي حد يقدر يفتحه.',
          analogy: 'Think of GitHub Pages like turning a shared folder into a live storefront window: you place your finished `index.html` and `style.css` inside a public repo, flip the `Settings → Pages` switch to `main`, and GitHub serves your site 24/7 at `username.github.io`.',
          analogy_ar: 'زي ما تحول مجلد مشروعك لواجهة محل مفتوحة للناس: تحط ملفات `index.html` و`style.css` في `Public Repo`، وتفتح زرار `Settings → Pages` على فرع `main`، و`GitHub` يعرض الموقع 24 ساعة على رابط `username.github.io`.',
          commonMistake: 'Trying to host a backend database (like MySQL/PHP) on GitHub Pages or naming a personal site `username.github.com`—GitHub Pages hosts static HTML/CSS/JS only, and personal sites use `.github.io`!',
          details: [
            { heading: 'Step 1 & 2: Public Repo & Upload (Git CLI or Drag & Drop)', text: 'Create a **Public** repository (`username.github.io` for a personal site, or any project name like `my-website`; private repos require a paid plan for Pages). Upload files either by Drag & Drop + Commit changes in the browser, or via Git CLI: `git init`, `git add .`, `git commit -m "Initial website upload"`, `git remote add origin <url>`, `git push -u origin main`.' },
            { heading: 'Step 3 & 4: Enable Pages & Visit Your Live URL', text: 'Open your repo\'s `Settings` tab → `Pages` in the left sidebar → choose Branch `main` (or `master`) and Folder `/ (root)` (or `/docs`) → click `Save`. After a minute or two, access your live site at `https://username.github.io` or `https://username.github.io/repo-name`.' },
          ],
          points: [
            'Supports static websites ONLY (`HTML`, `CSS`, `JavaScript`) — not dynamic server databases.',
            'Step 1: Create a `Public` repo (`username.github.io` for personal site, or project name).',
            'Step 2: Upload via Drag & Drop OR `git init` → `git add .` → `git commit` → `git remote add origin` → `git push -u origin main`.',
            'Step 3 & 4: `Settings` → `Pages` → Branch `main`, Folder `/ (root)` → Save → Visit live `.github.io` URL!',
          ],
          points_ar: [
            'بيدعم المواقع الثابتة بس (`HTML` و`CSS` و`JavaScript`) — مش قواعد البيانات السيرفرية.',
            'الخطوة 1: اعمل `Public Repo` باسم `username.github.io` للموقع الشخصي، أو أي اسم لمشروع.',
            'الخطوة 2: ارفع الملفات بالسحب والإفلات (`Drag & Drop`) أو بأوامر `git init` و`git add .` و`git commit` و`git push`.',
            'الخطوة 3 و4: ادخل `Settings` ← `Pages`، اختار فرع `main` والمجلد `/ (root)`، واحفظ عشان يفتح على `username.github.io`.',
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
              q: 'For a personal site, how must you name your GitHub Pages repository?',
              difficulty: 'Easy',
              options: ['`my-website`', '`username.github.com`', '`pages-username`', '`username.github.io`'],
              hintByOption: {
                0: '`my-website` creates a project site at `/my-website`, not your root personal domain.',
                1: 'GitHub Pages uses `.github.io`, not `.github.com`.',
                2: '`pages-username` is treated as a regular project repository.',
              },
              answer: 3,
              why: 'Personal or organization GitHub Pages sites require the exact naming format `username.github.io`.',
            },
            {
              q: 'Which types of websites can GitHub Pages host?',
              difficulty: 'Easy',
              options: [
                'Only plain `.html` files with no CSS',
                'Static websites using HTML, CSS, and JavaScript',
                'Dynamic server websites with SQL databases like MySQL',
                'Desktop `.exe` software installers',
              ],
              hintByOption: {
                0: 'GitHub Pages serves HTML, CSS, and client-side JavaScript together.',
                2: 'GitHub Pages is a static host—it does not run backend database servers.',
                3: 'GitHub Pages is for web pages, not desktop executable servers.',
              },
              answer: 1,
              why: 'GitHub Pages hosts static websites built with HTML, CSS, and JavaScript.',
            },
          ],
          practicalQuestions: [
            {
              q: 'Missing Code: Which command initializes a brand-new local Git repository inside your project folder?',
              difficulty: 'Easy',
              options: ['`git start`', '`git new`', '`git init`', '`git create`'],
              hintByOption: {
                0: '`git start` is not a valid Git command.',
                1: '`git new` is not a valid Git command.',
                3: '`git create` is not a valid Git command.',
              },
              answer: 2,
              why: '`git init` initializes a new Git repository in the current directory.',
            },
            {
              q: 'Spot the Bug: A student uploads `index.html` and `style.css` to a repo, then opens the `Insights` tab looking for the GitHub Pages switch and cannot find it. Where is Pages enabled?',
              difficulty: 'Medium',
              options: [
                '`Settings` tab → `Pages` in the left sidebar',
                '`Pull requests` tab → `New`',
                '`Code` tab → `Add file`',
                '`Issues` tab → `Labels`',
              ],
              hintByOption: {
                1: 'Pull requests manage code merges, not site hosting settings.',
                2: 'The Code tab shows files and upload options, not Pages activation.',
                3: 'Issues track tasks and bugs.',
              },
              answer: 0,
              why: 'GitHub Pages hosting is enabled under `Settings` → `Pages` by selecting Branch `main` and Folder `/ (root)`.',
            },
          ],
        },
      ],
    },
  ],
};
