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

  function makeLabCard(title, subtitle) {
    const wrap = el('div', 'exp vis-lab');
    wrap.append(
      el('div', 'exp-head', [el('span', 'tag', 'INTERACTIVE LAB'), el('h4', '', title)]),
      el('p', 'sub small', subtitle)
    );
    return wrap;
  }

  function makeSeg(options, current, onPick) {
    const seg = el('div', 'seg');
    options.forEach(opt => {
      const label = Array.isArray(opt) ? opt[0] : opt;
      const val = Array.isArray(opt) ? opt[1] : opt;
      const btn = el('button', val === current ? 'on' : '', label);
      btn.type = 'button';
      btn.onclick = () => {
        seg.querySelectorAll('button').forEach(x => x.classList.remove('on'));
        btn.classList.add('on');
        onPick(val);
      };
      seg.append(btn);
    });
    return seg;
  }

  function makeToggle(label, initial, onToggle) {
    const btn = el('button', `vis-tgl ${initial ? 'on' : ''}`, [
      document.createTextNode(label + ' '),
      el('span', 'vis-sw'),
    ]);
    btn.type = 'button';
    btn.setAttribute('aria-pressed', String(!!initial));
    let val = !!initial;
    btn.onclick = () => {
      val = !val;
      btn.classList.toggle('on', val);
      btn.setAttribute('aria-pressed', String(val));
      onToggle(val);
    };
    return btn;
  }

  function makeSlider(label, min, max, initial, unit, onInput) {
    const row = el('div', 'slider-row');
    const valEl = el('span', 'val', `${initial}${unit}`);
    const inp = document.createElement('input');
    inp.type = 'range';
    inp.min = String(min);
    inp.max = String(max);
    inp.value = String(initial);
    inp.oninput = () => {
      const v = +inp.value;
      valEl.textContent = `${v}${unit}`;
      onInput(v);
    };
    row.append(el('label', '', label), inp, valEl);
    return row;
  }

  function makeLabel(txt) {
    const d = el('div', 'picker-label', txt);
    d.style.marginTop = '10px';
    return d;
  }

  // Registry keyed by `${lessonId}:${topicIdx}`
  const LABS = {
    // ================= UNIT 9: HTML5 & CSS3 =================
    'u9l1:0': () => {
      const wrap = makeLabCard('Client–Server HTTP Request Simulator', 'Watch an HTTP request packet travel from Browser -> DNS -> Server and back, or step manually.');
      const steps = [
        ['1. Browser Request', 'Browser sends an HTTP GET request for index.html.'],
        ['2. DNS Lookup', 'DNS resolves the website name into a numeric IP address.'],
        ['3. Web Server (200 OK)', 'Web Server finds HTML, CSS, and JS files and returns 200 OK + index.html.'],
        ['4. Render Engine', 'Browser parses HTML into the DOM, applies CSS styling, and runs JavaScript.'],
      ];
      let active = 0;
      const svgWrap = document.createElement('div');
      svgWrap.style.marginBottom = '10px';
      const flow = el('div', 'req-flow');
      const nodes = steps.map(([title], i) => {
        const n = el('div', `req-node ${i === 0 ? 'active' : ''}`, title);
        n.style.cursor = 'pointer';
        n.onclick = () => setStep(i);
        return n;
      });
      nodes.forEach((n, i) => {
        flow.append(n);
        if (i < nodes.length - 1) flow.append(el('span', 'req-arrow', '→'));
      });
      const status = el('div', 'vis-status on', steps[0][1]);
      status.setAttribute('role', 'status');
      const nextBtn = el('button', 'btn', 'Next Request Step →');
      nextBtn.type = 'button';
      const playBtn = el('button', 'btn sec', '▶ Auto-Play');
      playBtn.type = 'button';
      playBtn.style.marginLeft = '8px';

      function renderDiagram() {
        const xPositions = [52, 175, 298, 175];
        const px = xPositions[active] || 52;
        const labels = ['GET /index.html', 'DNS -> 93.184.216.34', '200 OK (HTML/CSS)', 'Paint DOM Pixels'];
        svgWrap.innerHTML = `<svg viewBox="0 0 360 88" width="100%" height="88" role="img" aria-label="Browser to DNS to Server request diagram" style="max-width:520px;display:block;margin:0 auto">
          <rect x="8" y="18" width="88" height="44" rx="10" fill="${active === 0 || active === 3 ? '#fef3c7' : '#f1f5f9'}" stroke="#d97706" stroke-width="2"/>
          <text x="52" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Browser</text>
          <line x1="96" y1="40" x2="132" y2="40" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="132" y="18" width="86" height="44" rx="10" fill="${active === 1 ? '#e0f2fe' : '#f1f5f9'}" stroke="#0284c7" stroke-width="2"/>
          <text x="175" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">DNS Lookup</text>
          <line x1="218" y1="40" x2="254" y2="40" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="254" y="18" width="98" height="44" rx="10" fill="${active === 2 ? '#dcfce7' : '#f1f5f9'}" stroke="#16a34a" stroke-width="2"/>
          <text x="303" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Web Server</text>
          <circle cx="${px}" cy="76" r="6" fill="#04AA6D" style="transition: cx .35s ease"/>
          <text x="${px}" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">•</text>
          <text x="180" y="12" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">${labels[active]}</text>
        </svg>`;
      }

      let timer = 0;
      function setStep(i) {
        active = i % steps.length;
        nodes.forEach((n, idx) => n.classList.toggle('active', idx === active));
        status.textContent = steps[active][1];
        renderDiagram();
      }
      nextBtn.onclick = () => setStep(active + 1);
      playBtn.onclick = () => {
        if (timer) {
          clearInterval(timer);
          timer = 0;
          playBtn.textContent = '▶ Auto-Play';
        } else {
          timer = setInterval(() => {
            if (!wrap.isConnected) { clearInterval(timer); return; }
            setStep(active + 1);
          }, 1250);
          playBtn.textContent = '⏸ Pause';
        }
      };
      renderDiagram();
      wrap.append(el('div', 'vis-stage', [svgWrap, flow]), status, el('div', 'vis-controls', [nextBtn, playBtn]));
      return wrap;
    },

    'u9l1:2': () => {
      const wrap = makeLabCard('HTML5 Document Skeleton Explorer', 'Toggle key parts of an HTML5 page to see how the browser interprets them.');
      const st = { doctype: true, viewport: true, title: true };
      const preview = el('div', 'vis-stage');
      const tabBar = el('div', 'vis-mini-tab');
      const bodyArea = el('div', 'vis-mini-page', [el('h4', '', 'My First Page'), el('p', 'sub small', 'Rendered inside <body>.')]);
      preview.append(tabBar, bodyArea);
      const codeBox = el('pre', 'vis-code-live');
      const status = el('div', 'vis-status');

      function draw() {
        tabBar.textContent = st.title ? '🌐 Browser Tab: My School Portal' : '🌐 Browser Tab: index.html (default)';
        bodyArea.style.fontSize = st.viewport ? '15px' : '11px';
        codeBox.textContent =
          (st.doctype ? '<!DOCTYPE html>\n' : '<!-- Missing DOCTYPE! -->\n') +
          '<html lang="en">\n<head>\n  <meta charset="utf-8">\n' +
          (st.viewport ? '  <meta name="viewport" content="width=device-width, initial-scale=1">\n' : '') +
          (st.title ? '  <title>My School Portal</title>\n' : '') +
          '</head>\n<body>\n  <h1>My First Page</h1>\n</body>\n</html>';
        if (!st.doctype) {
          status.className = 'vis-status bad';
          status.textContent = 'Warning: Without <!DOCTYPE html>, browsers may fall back to legacy Quirks Mode!';
        } else if (!st.viewport) {
          status.className = 'vis-status warn';
          status.textContent = 'Tip: Without <meta name="viewport">, mobile screens zoom out and text appears tiny.';
        } else {
          status.className = 'vis-status on';
          status.textContent = 'Valid HTML5 skeleton: Standards mode active, mobile viewport scaled cleanly, custom tab title shown.';
        }
      }
      const ctrls = el('div', 'vis-controls', [
        makeToggle('<!DOCTYPE html>', st.doctype, v => { st.doctype = v; draw(); }),
        makeToggle('<meta viewport>', st.viewport, v => { st.viewport = v; draw(); }),
        makeToggle('<title>', st.title, v => { st.title = v; draw(); }),
      ]);
      draw();
      wrap.append(preview, status, ctrls, codeBox);
      return wrap;
    },

    'u9l1:4': () => {
      const wrap = makeLabCard('HTML Lists Switcher (<ul>, <ol>, <dl>)', 'Switch list tags and attributes to preview how bullets, numbers, and descriptions render.');
      const st = { kind: 'ul', olStart: 1, olType: '1' };
      const stage = el('div', 'vis-stage');
      const codeBox = el('pre', 'vis-code-live');

      function draw() {
        stage.replaceChildren();
        if (st.kind === 'ul') {
          const ul = el('ul', 'tight', ['HTML5 Structure', 'CSS3 Styling', 'JavaScript Logic'].map(x => el('li', '', x)));
          stage.append(ul);
          codeBox.textContent = '<ul>\n  <li>HTML5 Structure</li>\n  <li>CSS3 Styling</li>\n  <li>JavaScript Logic</li>\n</ul>';
        } else if (st.kind === 'ol') {
          const ol = el('ol', 'tight', ['Plan Sitemap', 'Build HTML', 'Add CSS', 'Test in Browser'].map(x => el('li', '', x)));
          ol.start = st.olStart;
          ol.type = st.olType;
          stage.append(ol);
          codeBox.textContent = `<ol type="${st.olType}" start="${st.olStart}">\n  <li>Plan Sitemap</li>\n  <li>Build HTML</li>\n  ...\n</ol>`;
        } else {
          const dl = el('dl', '', [
            el('dt', '', el('b', '', 'HTML')), el('dd', 'sub small', 'Defines page structure'),
            el('dt', '', el('b', '', 'CSS')), el('dd', 'sub small', 'Controls visual design & layout'),
          ]);
          dl.style.margin = '0';
          stage.append(dl);
          codeBox.textContent = '<dl>\n  <dt>HTML</dt><dd>Defines page structure</dd>\n  <dt>CSS</dt><dd>Controls visual design & layout</dd>\n</dl>';
        }
      }
      const kindSeg = makeSeg([['Unordered <ul>', 'ul'], ['Ordered <ol>', 'ol'], ['Description <dl>', 'dl']], st.kind, v => { st.kind = v; draw(); });
      const typeSeg = makeSeg([['Numbers (1)', '1'], ['Letters (A)', 'A'], ['Roman (I)', 'I']], st.olType, v => { st.olType = v; st.kind = 'ol'; draw(); });
      const startSlider = makeSlider('<ol> start attribute', 1, 10, st.olStart, '', v => { st.olStart = v; st.kind = 'ol'; draw(); });
      draw();
      wrap.append(stage, makeLabel('List Tag'), kindSeg, makeLabel('Ordered List Style'), typeSeg, startSlider, codeBox);
      return wrap;
    },

    'u9l2:0': () => {
      const wrap = makeLabCard('Interactive HTML5 <input> Type Explorer', 'Switch input types and attributes to see how the browser changes the UI control and validation.');
      const st = { type: 'text', required: true, ph: true };
      const stage = el('div', 'vis-stage');
      const liveInp = document.createElement('input');
      liveInp.className = 'vis-demo-input';
      const valRead = el('div', 'vis-status on', 'Current value: (empty)');
      const codeBox = el('pre', 'vis-code-live');

      const placeholders = {
        text: 'Enter student full name',
        email: 'student@school.edu',
        password: 'Enter secret password',
        date: '',
        color: '',
        range: '',
        number: '16',
      };

      function draw() {
        liveInp.type = st.type;
        liveInp.required = st.required;
        liveInp.placeholder = st.ph ? (placeholders[st.type] || '') : '';
        if (st.type === 'color' && !liveInp.value.startsWith('#')) liveInp.value = '#0071e3';
        if (st.type === 'range') { liveInp.min = '0'; liveInp.max = '100'; }
        stage.replaceChildren(el('label', 'small mono', `<input type="${st.type}"> preview:`), liveInp);
        codeBox.textContent = `<input type="${st.type}"${st.ph && placeholders[st.type] ? ` placeholder="${placeholders[st.type]}"` : ''}${st.required ? ' required' : ''}>`;
        valRead.textContent = `Active input type="${st.type}" · Live value: "${liveInp.value || '(empty)'}"`;
      }
      liveInp.addEventListener('input', () => {
        valRead.textContent = `Active input type="${st.type}" · Live value: "${liveInp.value}"`;
      });

      const typeSeg = makeSeg(['text', 'email', 'password', 'number', 'date', 'color', 'range'], st.type, v => {
        st.type = v;
        liveInp.value = '';
        draw();
      });
      const ctrls = el('div', 'vis-controls', [
        makeToggle('placeholder', st.ph, v => { st.ph = v; draw(); }),
        makeToggle('required', st.required, v => { st.required = v; draw(); }),
      ]);
      draw();
      wrap.append(stage, valRead, makeLabel('Choose input type'), typeSeg, ctrls, codeBox);
      return wrap;
    },

    'u9l2:1': () => {
      const wrap = makeLabCard('Radio vs Checkbox vs <select> Tester', 'Compare single-choice Radio buttons, multi-choice Checkboxes, and Dropdown <select>.');
      const stage = el('div', 'vis-stage vis-split2');
      const status = el('div', 'vis-status on');

      // Radio group
      let track = 'Frontend';
      const radioBox = el('div', '', [el('div', 'picker-label', 'Radio (Single Choice — same name="track")')]);
      ['Frontend', 'Backend', 'Full Stack'].forEach(opt => {
        const lbl = el('label', 'vis-opt-lbl');
        const r = document.createElement('input');
        r.type = 'radio'; r.name = 'labTrack'; r.value = opt; r.checked = opt === track;
        r.onchange = () => { track = opt; updateStatus(); };
        lbl.append(r, document.createTextNode(' ' + opt));
        radioBox.append(lbl);
      });

      // Checkboxes
      const skills = new Set(['HTML5']);
      const chkBox = el('div', '', [el('div', 'picker-label', 'Checkboxes (Multiple Choices)')]);
      ['HTML5', 'CSS3', 'JavaScript'].forEach(opt => {
        const lbl = el('label', 'vis-opt-lbl');
        const c = document.createElement('input');
        c.type = 'checkbox'; c.checked = skills.has(opt);
        c.onchange = () => { if (c.checked) skills.add(opt); else skills.delete(opt); updateStatus(); };
        lbl.append(c, document.createTextNode(' ' + opt));
        chkBox.append(lbl);
      });

      function updateStatus() {
        status.textContent = `Selected Radio (1 allowed): "${track}" | Checked Checkboxes (${skills.size}): [${Array.from(skills).join(', ') || 'none'}]`;
      }
      stage.append(radioBox, chkBox);
      updateStatus();
      wrap.append(stage, status);
      return wrap;
    },

    'u9l2:2': () => {
      const wrap = makeLabCard('Interactive HTML Table, Caption & Cell-Merge Builder', 'Toggle colspan="2", rowspan="2", <caption>, and border-collapse to watch cells merge and HTML update live.');
      const st = { caption: true, colspan: false, rowspan: false, collapse: true, padding: 10 };
      const stage = el('div', 'vis-stage');
      const status = el('div', 'vis-status on');
      const codeBox = el('pre', 'vis-code-live');

      function draw() {
        const tbl = document.createElement('table');
        tbl.className = 'vis-tbl';
        tbl.style.borderCollapse = st.collapse ? 'collapse' : 'separate';
        tbl.style.borderSpacing = st.collapse ? '0' : '6px';

        if (st.caption) {
          const cap = document.createElement('caption');
          cap.textContent = 'Grade 2 Weekly Lab Schedule';
          tbl.append(cap);
        }

        const thead = document.createElement('thead');
        const hr = document.createElement('tr');
        const th1 = el('th', '', 'Day');
        const th2 = el('th', st.colspan ? 'hl-cell' : '', st.colspan ? 'Morning & Afternoon (colspan="2")' : 'Session 1');
        if (st.colspan) th2.colSpan = 2;
        hr.append(th1, th2);
        if (!st.colspan) hr.append(el('th', '', 'Session 2'));
        thead.append(hr);

        const tbody = document.createElement('tbody');
        const r1 = document.createElement('tr');
        const tdDay = el('td', st.rowspan ? 'hl-cell' : '', st.rowspan ? 'Sun–Mon (rowspan="2")' : 'Sunday');
        if (st.rowspan) tdDay.rowSpan = 2;
        r1.append(tdDay, el('td', '', 'HTML5 Tables'), el('td', '', 'CSS Styling'));

        const r2 = document.createElement('tr');
        if (!st.rowspan) r2.append(el('td', '', 'Monday'));
        r2.append(el('td', '', 'Flexbox Lab'), el('td', '', 'DOM Events'));
        tbody.append(r1, r2);
        tbl.append(thead, tbody);

        tbl.querySelectorAll('th, td').forEach(c => { c.style.padding = `${st.padding}px`; });
        stage.replaceChildren(tbl);

        codeBox.textContent =
          `<table border="1" style="border-collapse: ${st.collapse ? 'collapse' : 'separate'}">\n` +
          (st.caption ? '  <caption>Grade 2 Weekly Lab Schedule</caption>\n' : '') +
          '  <thead><tr><th>Day</th>' +
          (st.colspan ? '<th colspan="2">Morning & Afternoon</th>' : '<th>Session 1</th><th>Session 2</th>') +
          '</tr></thead>\n' +
          '  <tbody>\n    <tr>' +
          (st.rowspan ? '<td rowspan="2">Sun–Mon</td>' : '<td>Sunday</td>') +
          '<td>HTML5 Tables</td><td>CSS Styling</td></tr>\n    <tr>' +
          (st.rowspan ? '' : '<td>Monday</td>') +
          '<td>Flexbox Lab</td><td>DOM Events</td></tr>\n  </tbody>\n</table>';

        const msgs = [];
        if (st.colspan) msgs.push('colspan="2" merges 2 horizontal header cells into 1');
        if (st.rowspan) msgs.push('rowspan="2" stretches Sunday cell vertically across 2 rows (Monday td omitted!)');
        status.textContent = msgs.length ? msgs.join(' · ') : 'Standard 3×3 table grid. Toggle colspan or rowspan to merge cells!';
      }

      const ctrls = el('div', 'vis-controls', [
        makeToggle('<caption>', st.caption, v => { st.caption = v; draw(); }),
        makeToggle('colspan="2"', st.colspan, v => { st.colspan = v; draw(); }),
        makeToggle('rowspan="2"', st.rowspan, v => { st.rowspan = v; draw(); }),
        makeToggle('border-collapse', st.collapse, v => { st.collapse = v; draw(); }),
      ]);
      const padSlider = makeSlider('Cell padding', 4, 20, st.padding, ' px', v => { st.padding = v; draw(); });
      draw();
      wrap.append(stage, status, ctrls, padSlider, codeBox);
      return wrap;
    },

    'u9l2:3': () => {
      const wrap = makeLabCard('Interactive Media Size & Attributes Explorer', 'Change width, height, and attributes on <video>, <iframe>, or <img> inside a simulated container to inspect responsiveness and overflow.');
      const st = { tag: 'video', w: 320, h: 180, controls: true, muted: true, loop: false, containerW: 360 };
      const stage = el('div', 'vis-stage');
      const simContainer = el('div', 'vis-media-container');
      const mediaBox = el('div', 'vis-media-elem');
      simContainer.append(mediaBox);
      stage.append(simContainer);
      const status = el('div', 'vis-status on');
      const codeBox = el('pre', 'vis-code-live');

      function draw() {
        simContainer.style.width = `${st.containerW}px`;
        mediaBox.style.width = `${st.w}px`;
        mediaBox.style.height = st.tag === 'audio' ? '54px' : `${st.h}px`;

        const overflowing = st.w > st.containerW;
        mediaBox.classList.toggle('overflowing', overflowing);

        const icon = st.tag === 'video' ? '🎬 <video>' : st.tag === 'iframe' ? '🌐 <iframe> Embed' : '🔊 <audio>';
        const badges = [];
        if (st.controls) badges.push('controls ✓');
        if (st.muted && st.tag === 'video') badges.push('muted ✓');
        if (st.loop && st.tag !== 'iframe') badges.push('loop ✓');

        mediaBox.replaceChildren(
          el('div', 'vis-media-title', icon),
          el('div', 'small mono', st.tag === 'audio' ? `width: ${st.w}px` : `${st.w}px × ${st.h}px`),
          el('div', 'vis-media-badges', badges.map(b => el('span', 'vis-badge', b)))
        );

        if (overflowing) {
          status.className = 'vis-status bad';
          status.textContent = `OVERFLOW WARNING: Media width (${st.w}px) exceeds container (${st.containerW}px)! Use CSS max-width: 100% or shrink width.`;
        } else {
          status.className = 'vis-status on';
          const ratio = (st.w / st.h).toFixed(2);
          status.textContent = `Fits inside ${st.containerW}px screen cleanly · Rendered size: ${st.w}×${st.tag === 'audio' ? 54 : st.h}px (aspect ratio ${ratio}:1).`;
        }

        if (st.tag === 'video') {
          codeBox.textContent = `<video width="${st.w}" height="${st.h}"${st.controls ? ' controls' : ''}${st.muted ? ' muted' : ''}${st.loop ? ' loop' : ''}>\n  <source src="lesson.mp4" type="video/mp4">\n</video>`;
        } else if (st.tag === 'iframe') {
          codeBox.textContent = `<iframe width="${st.w}" height="${st.h}" src="https://example.com/embed" title="Lesson Video"></iframe>`;
        } else {
          codeBox.textContent = `<audio${st.controls ? ' controls' : ''}${st.loop ? ' loop' : ''} style="width: ${st.w}px">\n  <source src="track.mp3" type="audio/mpeg">\n</audio>`;
        }
      }

      const tagSeg = makeSeg([['<video>', 'video'], ['<iframe>', 'iframe'], ['<audio>', 'audio']], st.tag, v => { st.tag = v; draw(); });
      const ctrls = el('div', 'vis-controls', [
        makeToggle('controls', st.controls, v => { st.controls = v; draw(); }),
        makeToggle('muted', st.muted, v => { st.muted = v; draw(); }),
        makeToggle('loop', st.loop, v => { st.loop = v; draw(); }),
      ]);
      const wSlider = makeSlider('Media width', 160, 560, st.w, ' px', v => { st.w = v; draw(); });
      const hSlider = makeSlider('Media height', 90, 320, st.h, ' px', v => { st.h = v; draw(); });
      const cSlider = makeSlider('Screen width', 280, 600, st.containerW, ' px', v => { st.containerW = v; draw(); });
      draw();
      wrap.append(stage, status, makeLabel('Media Tag'), tagSeg, ctrls, wSlider, hSlider, cSlider, codeBox);
      return wrap;
    },

    'u9l3:1': () => {
      const wrap = makeLabCard('CSS Color Mixer (HEX, RGB & RGBA)', 'Slide Red, Green, Blue, and Alpha opacity to generate matching CSS color formats.');
      const st = { r: 0, g: 113, b: 227, a: 100 };
      const stage = el('div', 'vis-stage vis-swatch-stage');
      const swatch = el('div', 'vis-swatch', 'Sample Text Contrast');
      stage.append(swatch);
      const status = el('div', 'vis-status on mono');

      function draw() {
        const alpha = (st.a / 100).toFixed(2);
        const rgba = `rgba(${st.r}, ${st.g}, ${st.b}, ${alpha})`;
        const hex = '#' + [st.r, st.g, st.b].map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
        const luma = 0.299 * st.r + 0.587 * st.g + 0.114 * st.b;
        swatch.style.background = rgba;
        swatch.style.color = (luma > 155 || st.a < 45) ? '#0f172a' : '#ffffff';
        status.textContent = `HEX: ${hex} | RGB: rgb(${st.r}, ${st.g}, ${st.b}) | RGBA: ${rgba}`;
      }
      draw();
      wrap.append(
        stage, status,
        makeSlider('Red (R)', 0, 255, st.r, '', v => { st.r = v; draw(); }),
        makeSlider('Green (G)', 0, 255, st.g, '', v => { st.g = v; draw(); }),
        makeSlider('Blue (B)', 0, 255, st.b, '', v => { st.b = v; draw(); }),
        makeSlider('Alpha (%)', 10, 100, st.a, '%', v => { st.a = v; draw(); })
      );
      return wrap;
    },

    'u9l3:2': () => {
      const wrap = makeLabCard('CSS Typography & Text Properties Lab', 'Adjust font-size, line-height, text-align, and text-transform to see readable typography in action.');
      const st = { size: 18, lh: 16, align: 'left', transform: 'none' };
      const stage = el('div', 'vis-stage');
      const sample = el('p', '', 'Good typography makes websites effortless to scan on desktop and mobile screens alike.');
      sample.style.margin = '0';
      stage.append(sample);
      const codeBox = el('pre', 'vis-code-live');

      function draw() {
        const lhVal = (st.lh / 10).toFixed(1);
        sample.style.fontSize = `${st.size}px`;
        sample.style.lineHeight = lhVal;
        sample.style.textAlign = st.align;
        sample.style.textTransform = st.transform;
        codeBox.textContent = `p {\n  font-size: ${st.size}px;\n  line-height: ${lhVal};\n  text-align: ${st.align};\n  text-transform: ${st.transform};\n}`;
      }
      draw();
      wrap.append(
        stage,
        makeLabel('text-align'), makeSeg(['left', 'center', 'right', 'justify'], st.align, v => { st.align = v; draw(); }),
        makeLabel('text-transform'), makeSeg(['none', 'uppercase', 'capitalize', 'lowercase'], st.transform, v => { st.transform = v; draw(); }),
        makeSlider('font-size', 12, 32, st.size, ' px', v => { st.size = v; draw(); }),
        makeSlider('line-height (×0.1)', 10, 24, st.lh, '', v => { st.lh = v; draw(); }),
        codeBox
      );
      return wrap;
    },

    'u9l3:3': () => {
      const wrap = makeLabCard('Interactive Box Model & Content-Box vs Border-Box Comparison', 'Drag Padding, Border, and Margin sliders to compare content-box (expands outward) vs border-box (locked width) side-by-side.');
      const stage = el('div', 'vis-stage vis-split2');
      Object.assign(stage.style, { background: '#fff7ed', border: '2px dashed #b45309', gap: '14px', padding: '14px', alignItems: 'center' });

      function mkPane(mode, color) {
        const outer = el('div', '', [
          el('div', 'small mono', `box-sizing: ${mode}`),
        ]);
        outer.style.textAlign = 'center';
        const bx = el('div', '', 'width: 170px');
        Object.assign(bx.style, {
          width: '170px', boxSizing: mode, background: '#e0f2fe', color: '#0f172a',
          fontWeight: '700', borderStyle: 'solid', borderColor: color,
          borderRadius: '10px', textAlign: 'center', margin: '8px auto', transition: 'all .14s ease',
        });
        const rd = el('div', 'small mono', '');
        outer.append(bx, rd);
        stage.append(outer);
        return { bx, rd };
      }

      const cb = mkPane('content-box', '#dc2626');
      const bb = mkPane('border-box', '#04AA6D');
      const st = { pad: 16, brd: 4, mar: 10 };
      const status = el('div', 'vis-status on mono');
      status.setAttribute('role', 'status');

      const update = () => {
        [cb, bb].forEach(({ bx }) => {
          bx.style.padding = `${st.pad}px`;
          bx.style.borderWidth = `${st.brd}px`;
        });
        cb.bx.style.margin = `${st.mar}px auto`;
        bb.bx.style.margin = `${st.mar}px auto`;
        const cbTotal = 170 + st.pad * 2 + st.brd * 2;
        cb.rd.textContent = `Rendered: ${cbTotal}px wide (+${cbTotal - 170}px overflow)`;
        bb.rd.textContent = `Rendered: 170px exact (locked!)`;
        status.textContent = `Padding ${st.pad}px + Border ${st.brd}px → content-box expands to ${cbTotal}px while border-box stays 170px (+ ${st.mar * 2}px margin).`;
      };
      update();
      wrap.append(
        stage, status,
        makeSlider('Padding', 0, 36, st.pad, ' px', v => { st.pad = v; update(); }),
        makeSlider('Border', 0, 14, st.brd, ' px', v => { st.brd = v; update(); }),
        makeSlider('Margin', 0, 28, st.mar, ' px', v => { st.mar = v; update(); })
      );
      return wrap;
    },

    'u9l4:1': () => {
      const wrap = makeLabCard('CSS Float, Parent Collapse & Clear Simulator', 'One of the trickiest classic CSS layouts: toggle float, clear: both on footer, and overflow: auto on the parent wrapper.');
      const st = { floated: true, clearFoot: false, clearFix: false };
      const stage = el('div', 'vis-stage');
      const parentBox = el('div', '');
      const status = el('div', 'vis-status on mono');
      status.setAttribute('role', 'status');

      function draw() {
        parentBox.replaceChildren();
        Object.assign(parentBox.style, {
          border: '3px solid #2563eb', background: '#eff6ff', padding: '10px', borderRadius: '8px',
          overflow: st.clearFix ? 'auto' : 'visible', transition: 'all .2s ease',
        });
        const side = el('div', '', 'Floated Card');
        Object.assign(side.style, {
          float: st.floated ? 'left' : 'none',
          width: '125px', padding: '22px 10px', background: '#f59e0b', color: '#0f172a',
          fontWeight: '700', textAlign: 'center', borderRadius: '8px', marginRight: '10px', marginBottom: '6px',
        });
        const text = el('p', 'small', st.floated ? 'Inline text wraps next to floated boxes, leaving parent height shorter if overflow: auto is missing!' : 'Normal flow: block elements stack neatly vertically.');
        const foot = el('div', '', '<footer> Footer Section');
        Object.assign(foot.style, {
          clear: st.clearFoot ? 'both' : 'none',
          background: '#bbf7d0', padding: '10px', borderRadius: '6px', fontWeight: '700', border: '1px solid #16a34a', marginTop: '6px',
        });
        parentBox.append(side, text);
        stage.replaceChildren(parentBox, foot);
        status.textContent = !st.floated
          ? 'float: none -> Everything stacks in normal document flow.'
          : (st.clearFoot && st.clearFix)
            ? 'Parent overflow: auto prevents height collapse + footer clear: both drops footer cleanly below!'
            : !st.clearFoot
              ? 'Bug visible: Footer slides right beside the tall floated box — enable clear: both!'
              : 'Parent box height collapsed! Enable overflow: auto (clearfix) to stretch blue border around the float.';
      }
      draw();
      wrap.append(
        stage, status,
        el('div', 'vis-controls', [
          makeToggle('float: left on Card', st.floated, v => { st.floated = v; draw(); }),
          makeToggle('clear: both on Footer', st.clearFoot, v => { st.clearFoot = v; draw(); }),
          makeToggle('overflow: auto on Parent', st.clearFix, v => { st.clearFix = v; draw(); }),
        ])
      );
      return wrap;
    },

    'u9l4:2': () => {
      const wrap = makeLabCard('CSS Positioning & 3D z-index Layer Stacker', 'Switch Box A position (static, relative, absolute), fan layers out in 3D, and see why static ignores z-index.');
      const st = { pos: 'relative', top: 18, left: 24, z: 2, fan3d: false };
      const stage = el('div', 'vis-stage vis-pos-stage');
      stage.style.transition = 'transform .3s ease';
      const boxA = el('div', 'vis-pos-box a', 'Box A');
      const boxB = el('div', 'vis-pos-box b', 'Box B (z-index: 1)');
      stage.append(boxA, boxB);
      const status = el('div', 'vis-status on mono');
      status.setAttribute('role', 'status');

      function draw() {
        stage.style.transform = st.fan3d ? 'perspective(600px) rotateY(-14deg) rotateX(8deg)' : 'none';
        boxA.style.position = st.pos;
        boxA.style.top = st.pos === 'static' ? 'auto' : `${st.top}px`;
        boxA.style.left = st.pos === 'static' ? 'auto' : `${st.left}px`;
        boxA.style.zIndex = String(st.z);
        boxA.style.boxShadow = st.fan3d ? '0 14px 28px rgba(15,23,42,.28)' : '';
        boxB.style.boxShadow = st.fan3d ? '0 8px 18px rgba(15,23,42,.18)' : '';
        boxA.textContent = `Box A (z: ${st.z})`;
        status.textContent = st.pos === 'static'
          ? 'position: static ignores top, left, and z-index!'
          : `position: ${st.pos}; top: ${st.top}px; left: ${st.left}px; z-index: ${st.z} → ${st.z > 1 ? 'Box A is IN FRONT of Box B' : st.z < 1 ? 'Box A is BEHIND Box B' : 'Equal z-index: DOM order wins'}`;
      }
      draw();
      wrap.append(
        stage, status,
        makeLabel('Box A position'), makeSeg(['static', 'relative', 'absolute'], st.pos, v => { st.pos = v; draw(); }),
        makeToggle('3D Layer Depth View', st.fan3d, v => { st.fan3d = v; draw(); }),
        makeSlider('top', -20, 60, st.top, ' px', v => { st.top = v; draw(); }),
        makeSlider('left', -20, 110, st.left, ' px', v => { st.left = v; draw(); }),
        makeSlider('Box A z-index', 0, 5, st.z, '', v => { st.z = v; draw(); })
      );
      return wrap;
    },

    'u9l5:1': () => {
      const wrap = makeLabCard('Semantic HTML5 Structure Inspector', 'Click any semantic region below to inspect its meaning for screen readers and SEO.');
      const info = {
        header: '<header> — Introductory banner, logo, or page title at the top of a page or section.',
        nav: '<nav> — Major navigation links helping users and assistive tech jump directly to menus.',
        main: '<main> — The unique primary content of the page (one per document).',
        aside: '<aside> — Complementary sidebar content such as related links, ads, or author bio.',
        footer: '<footer> — Closing metadata, copyright, contact links, and sitemap.',
      };
      const grid = el('div', 'sem-layout');
      const desc = el('div', 'vis-status on', info.header);
      const boxes = [
        ['header', '<header> Banner & Logo', true],
        ['nav', '<nav> Navigation Links', true],
        ['main', '<main> + <article> Core Content', false],
        ['aside', '<aside> Sidebar', false],
        ['footer', '<footer> Copyright & Links', true],
      ].map(([key, label, full], i) => {
        const b = el('button', `sem-box ${full ? 'full' : ''} ${i === 0 ? 'active' : ''}`, label);
        b.type = 'button';
        b.onclick = () => {
          boxes.forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          desc.textContent = info[key];
        };
        grid.append(b);
        return b;
      });
      wrap.append(el('div', 'vis-stage', grid), desc);
      return wrap;
    },

    'u9l5:2': () => {
      const wrap = makeLabCard('Responsive @media Breakpoint Simulator', 'Drag the simulated viewport width slider to trigger @media queries and watch columns adapt.');
      let width = 720;
      const stage = el('div', 'vis-stage');
      const frame = el('div', 'vis-mq-frame');
      const cards = [1, 2, 3].map(n => el('div', 'vis-mq-card', `Card ${n}`));
      frame.append(...cards);
      stage.append(frame);
      const status = el('div', 'vis-status on mono');

      function draw() {
        frame.style.maxWidth = `${width}px`;
        let cols = 1, rule = 'Base Mobile CSS (< 560px) → 1 column';
        if (width >= 860) { cols = 3; rule = '@media (min-width: 860px) matched → 3 columns'; }
        else if (width >= 560) { cols = 2; rule = '@media (min-width: 560px) matched → 2 columns'; }
        frame.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        status.textContent = `Simulated Screen = ${width}px | ${rule}`;
      }
      draw();
      wrap.append(stage, status, makeSlider('Viewport width', 320, 1020, width, ' px', v => { width = v; draw(); }));
      return wrap;
    },

    // ================= UNIT 10: FLEXBOX, GRID, TRANSFORMS =================
    'u10l1:1': () => {
      const wrap = makeLabCard('Interactive Flexbox Axis & Alignment Playground', 'Watch Main Axis & Cross Axis arrows rotate live when flex-direction switches between row and column.');
      const axisBanner = el('div', 'vis-status on mono', '');
      const container = el('div', 'vis-stage', ['Box 1', 'Box 2', 'Box 3'].map((t, i) => {
        const b = el('div', '', t);
        Object.assign(b.style, { padding: `${10 + i * 5}px 18px`, background: '#6d28d9', color: '#fff', borderRadius: '10px', fontWeight: '700', transition: 'all .15s' });
        return b;
      }));
      Object.assign(container.style, { display: 'flex', minHeight: '150px', flexWrap: 'wrap' });
      const st = { dir: 'row', jc: 'space-between', ai: 'center', gap: 10 };
      const codeBox = el('pre', 'vis-code-live');
      const apply = () => {
        container.style.flexDirection = st.dir;
        container.style.justifyContent = st.jc;
        container.style.alignItems = st.ai;
        container.style.gap = `${st.gap}px`;
        const isRow = st.dir.startsWith('row');
        axisBanner.textContent = isRow
          ? `Main Axis: ${st.dir === 'row-reverse' ? '← Horizontal (right to left)' : '→ Horizontal (left to right)'} | Cross Axis: ↓ Vertical`
          : 'Main Axis: ↓ Vertical (top to bottom) | Cross Axis: → Horizontal';
        codeBox.textContent = `.container {\n  display: flex;\n  flex-direction: ${st.dir};\n  justify-content: ${st.jc};\n  align-items: ${st.ai};\n  gap: ${st.gap}px;\n}`;
      };
      apply();
      wrap.append(
        axisBanner,
        container,
        makeLabel('flex-direction'), makeSeg(['row', 'row-reverse', 'column'], st.dir, v => { st.dir = v; apply(); }),
        makeLabel('justify-content (Main Axis)'), makeSeg(['flex-start', 'center', 'flex-end', 'space-between', 'space-around'], st.jc, v => { st.jc = v; apply(); }),
        makeLabel('align-items (Cross Axis)'), makeSeg(['stretch', 'flex-start', 'center', 'flex-end'], st.ai, v => { st.ai = v; apply(); }),
        makeSlider('gap', 0, 30, st.gap, ' px', v => { st.gap = v; apply(); }),
        codeBox
      );
      return wrap;
    },

    'u10l1:4': () => {
      const wrap = makeLabCard('Flex Child Sizing: flex-grow & flex-basis Explorer', 'Adjust flex-grow of Item 1 and Item 2 to see how remaining container space is divided.');
      const st = { g1: 1, g2: 2 };
      const stage = el('div', 'vis-stage');
      Object.assign(stage.style, { display: 'flex', gap: '10px' });
      const b1 = el('div', '', '');
      const b2 = el('div', '', '');
      const b3 = el('div', '', 'Item 3 (fixed 90px)');
      [b1, b2, b3].forEach((b, i) => Object.assign(b.style, {
        padding: '14px 10px', borderRadius: '10px', color: '#fff', fontWeight: '700', textAlign: 'center',
        background: i === 2 ? '#475569' : '#6d28d9', transition: 'flex-grow .15s',
      }));
      b3.style.flex = '0 0 90px';
      stage.append(b1, b2, b3);
      const status = el('div', 'vis-status on mono');

      function draw() {
        b1.style.flexGrow = String(st.g1);
        b2.style.flexGrow = String(st.g2);
        b1.textContent = `Item 1 (grow: ${st.g1})`;
        b2.textContent = `Item 2 (grow: ${st.g2})`;
        const tot = st.g1 + st.g2;
        status.textContent = tot > 0
          ? `Extra free space split into ${tot} parts: Item 1 gets ${st.g1}/${tot}, Item 2 gets ${st.g2}/${tot}.`
          : 'Both flex-grow: 0 → neither item expands to fill leftover space.';
      }
      draw();
      wrap.append(
        stage, status,
        makeSlider('Item 1 flex-grow', 0, 4, st.g1, '', v => { st.g1 = v; draw(); }),
        makeSlider('Item 2 flex-grow', 0, 4, st.g2, '', v => { st.g2 = v; draw(); })
      );
      return wrap;
    },

    'u10l2:2': () => {
      const wrap = makeLabCard('Interactive CSS Grid Track & Gap Builder', 'Switch grid-template-columns patterns and drag the gap slider to preview 2D tracks.');
      const gridBox = el('div', 'vis-stage', [1, 2, 3, 4, 5, 6].map(n => {
        const c = el('div', '', `Cell ${n}`);
        Object.assign(c.style, { background: '#6d28d9', color: '#fff', borderRadius: '10px', padding: '14px 8px', textAlign: 'center', fontWeight: '700' });
        return c;
      }));
      gridBox.style.display = 'grid';
      let cols = 'repeat(3, 1fr)', gap = 12;
      const status = el('div', 'vis-status on mono');
      const apply = () => {
        gridBox.style.gridTemplateColumns = cols;
        gridBox.style.gap = `${gap}px`;
        status.textContent = `display: grid; grid-template-columns: ${cols}; gap: ${gap}px;`;
      };
      apply();
      wrap.append(
        gridBox, status,
        makeLabel('grid-template-columns'),
        makeSeg([
          ['repeat(3, 1fr)', 'repeat(3, 1fr)'],
          ['1fr 2fr 1fr', '1fr 2fr 1fr'],
          ['repeat(2, 1fr)', 'repeat(2, 1fr)'],
          ['auto-fit (minmax 110px)', 'repeat(auto-fit, minmax(110px, 1fr))'],
        ], cols, v => { cols = v; apply(); }),
        makeSlider('Grid gap', 0, 28, gap, ' px', v => { gap = v; apply(); })
      );
      return wrap;
    },

    'u10l3:2': () => {
      const wrap = makeLabCard('CSS grid-template-areas Layout Switcher', 'Switch between Desktop Sidebar, Top-Nav Full Width, and Stacked Mobile layouts.');
      const presets = {
        'Desktop Sidebar': {
          cols: '1fr 2fr',
          areas: '"hdr hdr" "nav main" "ftr ftr"',
          css: 'grid-template-areas:\n  "hdr hdr"\n  "nav main"\n  "ftr ftr";',
        },
        'Right Sidebar': {
          cols: '2fr 1fr',
          areas: '"hdr hdr" "main nav" "ftr ftr"',
          css: 'grid-template-areas:\n  "hdr hdr"\n  "main nav"\n  "ftr ftr";',
        },
        'Mobile Stack': {
          cols: '1fr',
          areas: '"hdr" "nav" "main" "ftr"',
          css: 'grid-template-areas:\n  "hdr"\n  "nav"\n  "main"\n  "ftr";',
        },
      };
      let cur = 'Desktop Sidebar';
      const stage = el('div', 'vis-stage');
      stage.style.display = 'grid';
      stage.style.gap = '8px';
      const areas = [['hdr', 'Header (hdr)'], ['nav', 'Sidebar / Nav (nav)'], ['main', 'Main Content (main)'], ['ftr', 'Footer (ftr)']].map(([a, txt]) => {
        const b = el('div', 'sem-box active', txt);
        b.style.gridArea = a;
        b.style.cursor = 'default';
        return b;
      });
      stage.append(...areas);
      const codeBox = el('pre', 'vis-code-live');

      function draw() {
        const p = presets[cur];
        stage.style.gridTemplateColumns = p.cols;
        stage.style.gridTemplateAreas = p.areas;
        codeBox.textContent = p.css;
      }
      draw();
      wrap.append(stage, makeLabel('Choose Layout Template'), makeSeg(Object.keys(presets), cur, v => { cur = v; draw(); }), codeBox);
      return wrap;
    },

    'u10l4:3': () => {
      const wrap = makeLabCard('Interactive CSS Transform Stage', 'Combine translate, rotate, scale, and skew transforms in real time.');
      const stage = el('div', 'vis-stage');
      Object.assign(stage.style, { minHeight: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' });
      const card = el('div', '', 'CSS Box');
      Object.assign(card.style, { background: '#6d28d9', color: '#fff', padding: '18px 28px', borderRadius: '14px', fontWeight: '700', transition: 'transform .1s' });
      stage.append(card);
      const st = { tx: 0, rot: 0, sc: 100, sk: 0 };
      const status = el('div', 'vis-status on mono');
      const update = () => {
        const tf = `translateX(${st.tx}px) rotate(${st.rot}deg) scale(${(st.sc / 100).toFixed(2)}) skewX(${st.sk}deg)`;
        card.style.transform = tf;
        status.textContent = `transform: ${tf};`;
      };
      update();
      wrap.append(
        stage, status,
        makeSlider('Translate X', -80, 80, st.tx, ' px', v => { st.tx = v; update(); }),
        makeSlider('Rotate', -180, 180, st.rot, ' deg', v => { st.rot = v; update(); }),
        makeSlider('Scale %', 50, 150, st.sc, '%', v => { st.sc = v; update(); }),
        makeSlider('Skew X', -30, 30, st.sk, ' deg', v => { st.sk = v; update(); })
      );
      return wrap;
    },

    // ================= UNIT 11: JAVASCRIPT, DOM & ES6 =================
    'u11l1:8': () => {
      const wrap = makeLabCard('JavaScript Operators & Comparison Lab', 'Change values A and B and switch operators to test arithmetic, strict equality (===), and logical results.');
      const st = { a: 10, b: 3, op: '%' };
      const stage = el('div', 'vis-stage vis-op-stage');
      const status = el('div', 'vis-status on mono');
      const ops = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '*': (a, b) => a * b,
        '/': (a, b) => (b === 0 ? 'Infinity' : Number((a / b).toFixed(2))),
        '%': (a, b) => (b === 0 ? 'NaN' : a % b),
        '>': (a, b) => a > b,
        '===': (a, b) => a === b,
        '!==': (a, b) => a !== b,
      };
      function draw() {
        const res = ops[st.op](st.a, st.b);
        stage.replaceChildren(
          el('span', 'pipe-chip', `let a = ${st.a}`),
          el('span', 'pipe-chip hi', st.op),
          el('span', 'pipe-chip', `let b = ${st.b}`),
          el('span', '', '→'),
          el('span', 'pipe-chip hi', `${res} (${typeof res})`)
        );
        status.textContent = `Evaluated: (${st.a} ${st.op} ${st.b}) === ${JSON.stringify(res)} · typeof result is "${typeof res}"`;
      }
      draw();
      wrap.append(
        stage, status,
        makeLabel('Operator'), makeSeg(Object.keys(ops), st.op, v => { st.op = v; draw(); }),
        makeSlider('Operand A', 0, 20, st.a, '', v => { st.a = v; draw(); }),
        makeSlider('Operand B', 0, 20, st.b, '', v => { st.b = v; draw(); })
      );
      return wrap;
    },

    'u11l2:0': () => {
      const wrap = makeLabCard('if / else if / else Decision Branch Visualizer', 'Drag the score slider and watch which conditional branch JavaScript executes.');
      let score = 82;
      const branches = [
        ['if (score >= 90)', 'return "Grade A (Excellent)";', s => s >= 90],
        ['else if (score >= 75)', 'return "Grade B (Very Good)";', s => s >= 75 && s < 90],
        ['else if (score >= 50)', 'return "Grade C (Pass)";', s => s >= 50 && s < 75],
        ['else', 'return "Needs Review";', s => s < 50],
      ];
      const stage = el('div', 'vis-stage');
      const rows = branches.map(([cond, body]) => el('div', 'vis-branch', [el('b', 'mono', cond), document.createTextNode(' → '), el('span', 'mono', body)]));
      stage.append(...rows);
      const status = el('div', 'vis-status on mono');

      function draw() {
        let matched = '';
        branches.forEach((b, i) => {
          const hit = b[2](score);
          rows[i].classList.toggle('active', hit);
          if (hit) matched = `${b[0]} matched!`;
        });
        status.textContent = `Input score = ${score} → ${matched}`;
      }
      draw();
      wrap.append(stage, status, makeSlider('Student Score', 0, 100, score, '', v => { score = v; draw(); }));
      return wrap;
    },

    'u11l2:4': () => {
      const wrap = makeLabCard('Line-by-Line for Loop Debugger & Stepper', 'Step line-by-line (Python Tutor style) to watch variables i and sum update, or test break/continue filters.');
      const st = { limit: 6, mode: 'normal' };
      const stage = el('div', 'vis-stage pipe-row');
      const traceLines = [
        'let sum = 0;',
        'for (let i = 1; i <= 4; i++) {',
        '  if (i === 3) continue;',
        '  sum += i;',
        '}',
      ];
      const stepsTrace = [
        { line: 0, i: '-', sum: 0, note: 'Initialize sum = 0' },
        { line: 1, i: 1, sum: 0, note: 'Start iteration i = 1 (1 <= 4 true)' },
        { line: 3, i: 1, sum: 1, note: 'Add i (1) -> sum becomes 1' },
        { line: 1, i: 2, sum: 1, note: 'Increment i = 2 (2 <= 4 true)' },
        { line: 3, i: 2, sum: 3, note: 'Add i (2) -> sum becomes 3' },
        { line: 2, i: 3, sum: 3, note: 'i === 3 matches continue -> skip sum += 3!' },
        { line: 1, i: 4, sum: 3, note: 'Increment i = 4 (4 <= 4 true)' },
        { line: 3, i: 4, sum: 7, note: 'Add i (4) -> final sum = 7' },
      ];
      let stepIdx = 0;
      const codeTrace = el('pre', 'vis-code-live');
      const varBar = el('div', 'vis-status on mono');
      const stepBtn = el('button', 'btn', 'Step Line ⏭');
      stepBtn.type = 'button';
      const status = el('div', 'vis-status on mono');
      status.setAttribute('role', 'status');

      function drawTrace() {
        const s = stepsTrace[stepIdx];
        codeTrace.textContent = traceLines.map((ln, idx) => (idx === s.line ? '▶ ' : '  ') + ln).join('\n');
        varBar.textContent = `Line ${s.line + 1} · Variables: i = ${s.i}, sum = ${s.sum} — ${s.note}`;
      }
      stepBtn.onclick = () => { stepIdx = (stepIdx + 1) % stepsTrace.length; drawTrace(); };

      function draw() {
        const out = [];
        for (let i = 1; i <= st.limit; i++) {
          if (st.mode === 'continue3' && i === 3) continue;
          if (st.mode === 'break4' && i === 4) break;
          out.push(i);
        }
        stage.replaceChildren(...out.map(n => el('span', 'pipe-chip hi', `i=${n}`)));
        status.textContent = st.mode === 'normal'
          ? `for (let i = 1; i <= ${st.limit}; i++) printed ${out.length} values.`
          : st.mode === 'continue3'
            ? 'if (i === 3) continue; skipped iteration 3 only and continued!'
            : 'if (i === 4) break; exited the entire loop at i = 4!';
      }
      drawTrace();
      draw();
      wrap.append(
        codeTrace, varBar, stepBtn,
        stage, status,
        makeLabel('Loop Control Flow'),
        makeSeg([['Normal Loop', 'normal'], ['continue at i=3', 'continue3'], ['break at i=4', 'break4']], st.mode, v => { st.mode = v; draw(); }),
        makeSlider('Max Limit', 2, 10, st.limit, '', v => { st.limit = v; draw(); })
      );
      return wrap;
    },

    'u11l3:1': () => {
      const wrap = makeLabCard('Interactive Array Mutator (push, pop, shift, unshift)', 'Add or remove elements from the start or end of the array and watch indices update live.');
      const arr = ['HTML', 'CSS', 'JS'];
      let counter = 1;
      const stage = el('div', 'vis-stage pipe-row');
      const status = el('div', 'vis-status on mono');

      function draw(lastOp) {
        stage.replaceChildren(...(arr.length
          ? arr.map((v, i) => el('span', 'pipe-chip', `[${i}] "${v}"`))
          : [el('span', 'sub small', 'Array is empty []')]));
        status.textContent = `${lastOp} · array.length = ${arr.length}`;
      }
      const ctrls = el('div', 'vis-controls');
      [
        ['.push("DOM")', () => { arr.push('DOM'); draw('Added to END via push()'); }],
        ['.pop()', () => { const r = arr.pop(); draw(`Removed from END via pop() → "${r ?? 'undefined'}"`); }],
        ['.unshift("Web")', () => { arr.unshift('Web' + (counter > 1 ? counter : '')); counter++; draw('Added to START via unshift()'); }],
        ['.shift()', () => { const r = arr.shift(); draw(`Removed from START via shift() → "${r ?? 'undefined'}"`); }],
      ].forEach(([lbl, fn]) => {
        const b = el('button', 'vis-tgl', lbl);
        b.type = 'button';
        b.onclick = fn;
        ctrls.append(b);
      });
      draw('Initial array');
      wrap.append(stage, status, ctrls);
      return wrap;
    },

    'u11l4:2': () => {
      const wrap = makeLabCard('Interactive DOM classList Playground', 'Trigger real DOM methods on #box and inspect its live classList.');
      const stage = el('div', 'vis-stage');
      Object.assign(stage.style, { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '110px' });
      const target = el('div', '', '#box element');
      Object.assign(target.style, { padding: '16px 26px', background: '#ffffff', border: '2px solid #cbd5e1', borderRadius: '8px', fontWeight: '700', transition: 'all .2s' });
      stage.append(target);
      const status = el('div', 'vis-status on mono', 'box.className = ""');
      const syncBox = () => {
        target.style.background = target.classList.contains('highlight') ? '#fffbeb' : '#ffffff';
        target.style.borderColor = target.classList.contains('highlight') ? '#d97706' : '#cbd5e1';
        target.style.borderRadius = target.classList.contains('pill') ? '999px' : '8px';
        target.style.transform = target.classList.contains('pop') ? 'scale(1.08)' : 'scale(1)';
        status.textContent = `box.className = "${target.className}"`;
      };
      const row = el('div', 'seg');
      [
        ['.add("highlight")', () => target.classList.add('highlight')],
        ['.remove("highlight")', () => target.classList.remove('highlight')],
        ['.toggle("pill")', () => target.classList.toggle('pill')],
        ['.toggle("pop")', () => target.classList.toggle('pop')],
      ].forEach(([lbl, fn]) => {
        const b = el('button', '', `box.classList${lbl}`);
        b.type = 'button';
        b.onclick = () => { fn(); syncBox(); };
        row.append(b);
      });
      wrap.append(stage, status, row);
      return wrap;
    },

    'u11l4:5': () => {
      const wrap = makeLabCard('Event Bubbling Simulator (Child → Parent)', 'Click the inner button with and without event.stopPropagation() to observe bubbling.');
      let stopProp = false;
      const stage = el('div', 'vis-stage');
      const outer = el('div', 'vis-bubble-outer', [el('div', 'small mono', '<div id="parent">')]);
      const inner = el('button', 'btn', 'Click Inner <button>');
      inner.type = 'button';
      outer.append(inner);
      stage.append(outer);
      const status = el('div', 'vis-status on mono', 'Click the button above to trace event propagation.');

      inner.addEventListener('click', (e) => {
        if (stopProp) {
          e.stopPropagation();
          status.textContent = '1. Button handler ran → e.stopPropagation() blocked bubbling to Parent!';
        } else {
          status.textContent = '1. Button clicked → ';
        }
      });
      outer.addEventListener('click', (e) => {
        if (e.target === inner) status.textContent += '2. Event bubbled up to <div id="parent">!';
        else status.textContent = '<div id="parent"> clicked directly.';
      });

      const ctrls = el('div', 'vis-controls', makeToggle('event.stopPropagation()', stopProp, v => { stopProp = v; }));
      wrap.append(stage, status, ctrls);
      return wrap;
    },

    'u11l5:2': () => {
      const wrap = makeLabCard('ES6 Array Pipeline: filter → map → reduce', 'Toggle array stages on [10, 25, 40, 55, 80] to see how immutable methods transform data.');
      const base = [10, 25, 40, 55, 80];
      let doFilter = true, doMap = true;
      const stage = el('div', 'vis-stage');
      const pipe = el('div', 'pipe-row');
      stage.append(pipe);
      const status = el('div', 'vis-status on mono');
      const redraw = () => {
        let arr = base.slice();
        const chain = ['[10, 25, 40, 55, 80]'];
        if (doFilter) { arr = arr.filter(n => n >= 30); chain.push('.filter(n => n >= 30)'); }
        if (doMap) { arr = arr.map(n => n * 2); chain.push('.map(n => n * 2)'); }
        const sum = arr.reduce((a, b) => a + b, 0);
        chain.push(`.reduce((a, b) => a + b, 0) // ${sum}`);
        pipe.replaceChildren(
          ...arr.map(n => el('span', 'pipe-chip', String(n))),
          el('span', '', '→ sum:'),
          el('span', 'pipe-chip hi', String(sum))
        );
        status.textContent = chain.join('');
      };
      const ctrls = el('div', 'vis-controls', [
        makeToggle('filter(n >= 30)', doFilter, v => { doFilter = v; redraw(); }),
        makeToggle('map(n * 2)', doMap, v => { doMap = v; redraw(); }),
      ]);
      redraw();
      wrap.append(stage, status, ctrls);
      return wrap;
    },

    // ================= UNIT 12: BOOTSTRAP 5 =================
    'u12l2:1': () => {
      const wrap = makeLabCard('Bootstrap 12-Column Responsive Grid Simulator', 'Switch simulated screen width or drag the viewport slider to watch .col-12 .col-md-6 .col-lg-3 stack and split.');
      const stage = el('div', 'vis-stage');
      const rowEl = el('div', 'bs-sim-row');
      stage.append(rowEl);
      const status = el('div', 'vis-status on mono');
      const presets = {
        'Mobile (xs < 576px)': { span: 12, cls: '.col-12 (1 card per row)' },
        'Tablet (md ≥ 768px)': { span: 6, cls: '.col-md-6 (2 cards per row)' },
        'Desktop (lg ≥ 992px)': { span: 3, cls: '.col-lg-3 (4 cards per row)' },
      };
      let cur = 'Desktop (lg ≥ 992px)';
      const draw = () => {
        const p = presets[cur];
        rowEl.replaceChildren(...[1, 2, 3, 4].map(n => {
          const c = el('div', 'bs-sim-col', `Col ${n} (${p.span}/12)`);
          c.style.gridColumn = `span ${p.span}`;
          return c;
        }));
        status.textContent = `Active class: ${p.cls}`;
      };
      draw();
      wrap.append(stage, status, makeSeg(Object.keys(presets), cur, v => { cur = v; draw(); }));
      return wrap;
    },

    'u12l3:3': () => {
      const wrap = makeLabCard('Bootstrap Button & Alert Styler', 'Mix contextual variants, outline styles, and button sizes to see Bootstrap utility classes live.');
      const st = { variant: 'primary', outline: false, size: '' };
      const palette = {
        primary: '#0d6efd', success: '#198754', danger: '#dc3545', warning: '#ffc107', info: '#0dcaf0', dark: '#212529',
      };
      const stage = el('div', 'vis-stage');
      stage.style.textAlign = 'center';
      const btnPrev = document.createElement('button');
      btnPrev.type = 'button';
      stage.append(btnPrev);
      const status = el('div', 'vis-status on mono');

      function draw() {
        const col = palette[st.variant];
        const cls = `btn btn-${st.outline ? 'outline-' : ''}${st.variant}${st.size ? ' ' + st.size : ''}`;
        btnPrev.textContent = `Bootstrap Button (${st.variant})`;
        Object.assign(btnPrev.style, {
          borderRadius: '8px', cursor: 'pointer', fontWeight: '600', transition: 'all .15s',
          border: `1.5px solid ${col}`,
          background: st.outline ? 'transparent' : col,
          color: st.outline ? col : ((st.variant === 'warning' || st.variant === 'info') ? '#000' : '#fff'),
          padding: st.size === 'btn-lg' ? '12px 24px' : st.size === 'btn-sm' ? '4px 10px' : '8px 16px',
          fontSize: st.size === 'btn-lg' ? '18px' : st.size === 'btn-sm' ? '13px' : '15px',
        });
        status.textContent = `<button class="${cls}">...</button>`;
      }
      draw();
      wrap.append(
        stage, status,
        makeLabel('Contextual Color'), makeSeg(Object.keys(palette), st.variant, v => { st.variant = v; draw(); }),
        makeLabel('Size'), makeSeg([['Default', ''], ['Large (btn-lg)', 'btn-lg'], ['Small (btn-sm)', 'btn-sm']], st.size, v => { st.size = v; draw(); }),
        el('div', 'vis-controls', makeToggle('btn-outline-*', st.outline, v => { st.outline = v; draw(); }))
      );
      return wrap;
    },
    'u12l4:0': () => {
      const wrap = makeLabCard('Bootstrap 5 Data API Link Animator (data-bs-toggle)', 'Click Trigger to watch how data-bs-toggle and data-bs-target="#faqBox" connect and open content cleanly.');
      let open = false;
      const stage = el('div', 'vis-stage');
      const trig = el('button', 'btn', 'Toggle Collapse (data-bs-target="#faqBox")');
      trig.type = 'button';
      const panel = el('div', '', '#faqBox — Opened via Bootstrap Data API with zero custom JS!');
      const status = el('div', 'vis-status on mono', 'Click trigger to watch data-bs-toggle="collapse" link to #faqBox.');
      status.setAttribute('role', 'status');

      function draw() {
        Object.assign(panel.style, {
          marginTop: '10px', padding: open ? '12px' : '0 12px', borderRadius: '8px',
          background: '#e0f2fe', color: '#0f172a', border: open ? '2px solid #0284c7' : '0px solid transparent',
          maxHeight: open ? '120px' : '0px', opacity: open ? '1' : '0', overflow: 'hidden', transition: 'all .25s ease',
        });
        status.textContent = open
          ? 'data-bs-toggle="collapse" found #faqBox -> Added .show class smoothly!'
          : 'Closed state (.collapse without .show).';
      }
      trig.onclick = () => { open = !open; draw(); };
      draw();
      stage.append(trig, panel);
      wrap.append(stage, status);
      return wrap;
    },
    'u9l1:1': () => {
      const wrap = makeLabCard('7 Website Planning Stages Pipeline', 'Click any stage to preview what deliverables and decisions happen before writing code.');
      const stages = [
        ['1. Goals', 'Define site purpose, target audience (students/customers), and success metrics.'],
        ['2. Research', 'Audit 2–3 competing sites to spot layout strengths and missing features.'],
        ['3. Structure', 'Map the sitemap tree (Home -> Units -> Lessons) and clear navbar links.'],
        ['4. Content', 'Draft concise headings, copy, compressed images, and meaningful alt text.'],
        ['5. UI Design', 'Sketch mobile-first wireframes, font scale, and high-contrast colors.'],
        ['6. Tech Stack', 'Pick semantic HTML5, responsive CSS, clean JS, and performance targets.'],
        ['7. Launch', 'Test across viewports, validate HTML/CSS, deploy live, and maintain updates.'],
      ];
      let idx = 0;
      const bar = el('div', 'vis-controls');
      const status = el('div', 'vis-status on');
      status.setAttribute('role', 'status');
      const btns = stages.map(([lbl, desc], i) => {
        const b = el('button', 'btn ghost small', lbl);
        b.type = 'button';
        b.onclick = () => {
          idx = i;
          btns.forEach((x, xi) => { x.style.borderColor = xi === idx ? 'var(--accent)' : ''; x.style.fontWeight = xi === idx ? '700' : ''; });
          status.textContent = `Stage ${i + 1}/7 — ${desc}`;
        };
        return b;
      });
      bar.append(...btns);
      btns[0].click();
      wrap.append(bar, status);
      return wrap;
    },
    'u9l1:5': () => {
      const wrap = makeLabCard('Anchor & Inline Text Formatting Inspector', 'Toggle link target behavior and inline HTML5 semantic tags side by side.');
      let blank = true;
      let fmt = 'strong';
      const stage = el('div', 'vis-stage');
      const preview = el('div');
      const code = el('div', 'vis-status on mono');
      function draw() {
        const relAttr = blank ? ' target="_blank" rel="noopener noreferrer"' : '';
        const href = blank ? 'https://developer.mozilla.org' : '#details';
        preview.innerHTML = `<p style="margin:0;">Read <${fmt}>important HTML notes</${fmt}> on <a href="${href}" onclick="return false;" style="color:var(--accent);font-weight:700;">MDN Web Docs ${blank ? '↗' : '↓'}</a>.</p>`;
        code.textContent = `<${fmt}>...</${fmt}> + <a href="${href}"${relAttr}>Link</a>`;
      }
      draw();
      stage.append(preview);
      wrap.append(
        stage, code,
        makeLabel('Inline Formatting Tag'),
        makeSeg([['<strong>', 'strong'], ['<em>', 'em'], ['<mark>', 'mark'], ['<del>', 'del']], fmt, v => { fmt = v; draw(); }),
        el('div', 'vis-controls', makeToggle('External tab (target="_blank" + noopener)', blank, v => { blank = v; draw(); }))
      );
      return wrap;
    },
    'u9l3:0': () => {
      const wrap = makeLabCard('CSS Cascade Precedence Explorer (Inline vs Internal vs External)', 'Toggle each stylesheet source to watch how CSS resolves conflicting color declarations.');
      let ext = true, intl = true, inl = false;
      const stage = el('div', 'vis-stage');
      stage.style.textAlign = 'center';
      const svgBox = el('div', 'vis-svg-box');
      const pill = el('div', '', 'Styled Heading');
      pill.style.cssText = 'display:inline-block;padding:10px 20px;border-radius:8px;color:#fff;font-weight:700;margin-top:4px;';
      const status = el('div', 'vis-status on mono');
      function draw() {
        let bg = '#64748b', winner = 'Browser Default', winKey = 'def';
        if (ext) { bg = '#2563eb'; winner = 'External style.css (p { background: #2563eb; })'; winKey = 'ext'; }
        if (intl) { bg = '#7c3aed'; winner = 'Internal <style> (loads after external -> overrides)'; winKey = 'intl'; }
        if (inl) { bg = '#059669'; winner = 'Inline style="" attribute (highest priority!)'; winKey = 'inl'; }
        const tier = (key, y, w, label, color, on) => {
          const x = (520 - w) / 2;
          const active = winKey === key;
          const op = on ? 1 : 0.3;
          return `<g opacity="${op}">
            <rect x="${x}" y="${y}" width="${w}" height="30" rx="7" fill="${active ? color : 'var(--card2)'}" stroke="${active ? color : 'var(--line)'}" stroke-width="${active ? 2 : 1.2}"/>
            <text x="260" y="${y + 19}" text-anchor="middle" font-size="12" font-weight="700" fill="${active ? '#ffffff' : 'var(--ink)'}">${label}${active ? '  ✓ WINNER' : ''}</text>
          </g>`;
        };
        svgBox.innerHTML = `<svg viewBox="0 0 520 162" role="img" aria-label="CSS Cascade Priority Pyramid">
          <text x="14" y="16" font-size="10.5" font-weight="700" fill="var(--faint)">HIGHEST PRIORITY</text>
          <text x="14" y="154" font-size="10.5" font-weight="700" fill="var(--faint)">LOWEST PRIORITY</text>
          ${tier('inl', 18, 220, '1. Inline style=""', '#059669', inl)}
          ${tier('intl', 54, 290, '2. Internal <style> in <head>', '#7c3aed', intl)}
          ${tier('ext', 90, 360, '3. External style.css (<link>)', '#2563eb', ext)}
          ${tier('def', 126, 430, '4. Browser Default Stylesheet', '#64748b', true)}
        </svg>`;
        pill.style.background = bg;
        status.textContent = `Winner: ${winner}`;
      }
      draw();
      stage.append(svgBox, pill);
      wrap.append(
        stage, status,
        el('div', 'vis-controls', [
          makeToggle('External .css (#2563eb)', ext, v => { ext = v; draw(); }),
          makeToggle('Internal <style> (#7c3aed)', intl, v => { intl = v; draw(); }),
          makeToggle('Inline style="" (#059669)', inl, v => { inl = v; draw(); }),
        ])
      );
      return wrap;
    },
    'u9l4:0': () => {
      const wrap = makeLabCard('CSS Linear Gradient Direction Studio', 'Adjust angle or switch presets to preview linear-gradient() values live.');
      let angle = 135, preset = 'ocean';
      const pals = { ocean: ['#0284c7', '#04AA6D'], sunset: ['#ea580c', '#db2777'], slate: ['#0f172a', '#475569'] };
      const stage = el('div', 'vis-stage');
      const box = el('div', '', 'linear-gradient');
      box.style.cssText = 'height:76px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;';
      const status = el('div', 'vis-status on mono');
      function draw() {
        const [c1, c2] = pals[preset];
        const g = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
        box.style.background = g;
        status.textContent = `background: ${g};`;
      }
      draw();
      stage.append(box);
      wrap.append(
        stage, status,
        makeSlider('Angle (deg)', 0, 360, angle, 'deg', v => { angle = v; draw(); }),
        makeSeg([['Ocean', 'ocean'], ['Sunset', 'sunset'], ['Slate', 'slate']], preset, v => { preset = v; draw(); })
      );
      return wrap;
    },
    'u9l5:0': () => {
      const wrap = makeLabCard('DevTools (F12) Styles & Console Simulator', 'Select an inspected element to trace overridden rules (strikethrough) vs computed styles.');
      let sel = 'btn';
      const nodes = {
        hdr: { html: '<header class="hero">', winner: 'background: #0f172a; padding: 20px;', lost: 'padding: 8px; (overridden below)' },
        btn: { html: '<button class="cta">', winner: 'background: #0071e3; color: #fff;', lost: 'color: #334155; (overridden by .cta)' },
        img: { html: '<img src="card.webp" alt="Logo">', winner: 'max-width: 100%; display: block;', lost: 'width: 900px; (avoid horizontal overflow)' },
      };
      const status = el('div', 'vis-status on mono');
      const stage = el('div', 'vis-stage mono small');
      function draw() {
        const n = nodes[sel];
        stage.innerHTML = `<div style="margin-bottom:4px;"><b>Elements:</b> ${n.html.replace(/</g, '&lt;')}</div><div><b>Matched:</b> ${n.winner}</div><div style="text-decoration:line-through;opacity:.65;"><b>Overridden:</b> ${n.lost}</div>`;
        status.textContent = `Inspecting ${n.html} inside Chrome/Edge DevTools`;
      }
      draw();
      wrap.append(stage, status, makeSeg([['<header>', 'hdr'], ['<button>', 'btn'], ['<img>', 'img']], sel, v => { sel = v; draw(); }));
      return wrap;
    },
    'u10l1:0': () => {
      const wrap = makeLabCard('Flexbox Main Axis vs Cross Axis Diagram', 'Switch flex-direction between row and column to watch the Main Axis (justify-content) and Cross Axis (align-items) rotate.');
      let dir = 'row';
      const svgBox = el('div', 'vis-svg-box');
      const status = el('div', 'vis-status on mono');
      function draw() {
        const isRow = dir === 'row';
        const boxes = isRow
          ? [0, 1, 2].map(i => `<rect x="${92 + i * 116}" y="72" width="96" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/><text x="${140 + i * 116}" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">Item ${i + 1}</text>`).join('')
          : [0, 1, 2].map(i => `<rect x="170" y="${42 + i * 44}" width="180" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/><text x="260" y="${64 + i * 44}" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Item ${i + 1}</text>`).join('');
        const axes = isRow
          ? `<line x1="68" y1="36" x2="452" y2="36" stroke="#0071e3" stroke-width="2.5" marker-end="url(#arrM)"/>
             <text x="260" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#0071e3">MAIN AXIS → (justify-content)</text>
             <line x1="48" y1="54" x2="48" y2="162" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrC)"/>
             <text x="58" y="168" font-size="11.5" font-weight="700" fill="#d97706">CROSS AXIS ↓ (align-items)</text>`
          : `<line x1="62" y1="30" x2="62" y2="164" stroke="#0071e3" stroke-width="2.5" marker-end="url(#arrM)"/>
             <text x="72" y="172" font-size="11.5" font-weight="700" fill="#0071e3">MAIN AXIS ↓ (justify-content)</text>
             <line x1="120" y1="22" x2="420" y2="22" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrC)"/>
             <text x="270" y="15" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">CROSS AXIS → (align-items)</text>`;
        svgBox.innerHTML = `<svg viewBox="0 0 520 184" role="img" aria-label="Flexbox Main and Cross Axis Diagram">
          <defs>
            <marker id="arrM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0071e3"/></marker>
            <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker>
          </defs>
          <rect x="74" y="34" width="380" height="140" rx="12" fill="none" stroke="var(--line)" stroke-dasharray="5 4" stroke-width="1.5"/>
          ${boxes}${axes}
        </svg>`;
        status.textContent = isRow
          ? 'flex-direction: row -> Main Axis is Horizontal (→), Cross Axis is Vertical (↓)'
          : 'flex-direction: column -> Main Axis is Vertical (↓), Cross Axis is Horizontal (→)';
      }
      draw();
      wrap.append(svgBox, status, makeLabel('flex-direction'), makeSeg([['row (default)', 'row'], ['column', 'column']], dir, v => { dir = v; draw(); }));
      return wrap;
    },
    'u10l1:2': () => {
      const wrap = makeLabCard('Flexbox Cross-Axis (align-items) & flex-wrap Lab', 'Switch align-items and flex-wrap to see how flex children align vertically and wrap rows.');
      let align = 'center', wrapMode = 'wrap';
      const stage = el('div', 'vis-stage');
      stage.style.cssText = 'display:flex;gap:8px;min-height:110px;padding:12px;';
      ['Short', 'Taller\nCard', 'Wide Item 3', 'Item 4'].forEach((t, i) => {
        const box = el('div', '', t);
        box.style.cssText = `padding:${i === 1 ? 16 : 8}px 14px;border-radius:8px;background:var(--accent);color:#fff;font-weight:700;font-size:13px;`;
        stage.append(box);
      });
      const status = el('div', 'vis-status on mono');
      function draw() {
        stage.style.alignItems = align;
        stage.style.flexWrap = wrapMode;
        status.textContent = `display: flex; align-items: ${align}; flex-wrap: ${wrapMode};`;
      }
      draw();
      wrap.append(
        stage, status,
        makeLabel('align-items'), makeSeg(['stretch', 'flex-start', 'center', 'flex-end'], align, v => { align = v; draw(); }),
        makeLabel('flex-wrap'), makeSeg(['nowrap', 'wrap'], wrapMode, v => { wrapMode = v; draw(); })
      );
      return wrap;
    },
    'u10l2:1': () => {
      const wrap = makeLabCard('CSS Grid Lines & Tracks SVG Anatomy', 'Toggle grid line numbers and track gaps to inspect rows, columns, and lines 1..4.');
      let gapPx = 12, showLines = true;
      const stage = el('div', 'vis-stage');
      const svgBox = el('div', 'vis-svg-box');
      const grid = el('div');
      const status = el('div', 'vis-status on mono');
      function draw() {
        const xs = [44, 190, 336, 482];
        const ys = [36, 86, 136];
        const vLines = xs.map((x, i) => `<line x1="${x}" y1="24" x2="${x}" y2="146" stroke="#6d28d9" stroke-width="1.4" stroke-dasharray="4 3"/>${showLines ? `<circle cx="${x}" cy="16" r="9" fill="#6d28d9"/><text x="${x}" y="20" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${i + 1}</text>` : ''}`).join('');
        const hLines = ys.map((y, i) => `<line x1="36" y1="${y}" x2="490" y2="${y}" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>${showLines ? `<circle cx="20" cy="${y}" r="9" fill="#0284c7"/><text x="20" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">${i + 1}</text>` : ''}`).join('');
        const cells = [0, 1, 2, 3, 4, 5].map(idx => {
          const c = idx % 3, r = Math.floor(idx / 3);
          const pad = Math.round(gapPx / 3);
          return `<rect x="${xs[c] + pad}" y="${ys[r] + pad}" width="${146 - pad * 2}" height="${50 - pad * 2}" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/><text x="${xs[c] + 73}" y="${ys[r] + 29}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Cell ${idx + 1}${showLines ? ` (${c + 1}/${c + 2})` : ''}</text>`;
        }).join('');
        svgBox.innerHTML = `<svg viewBox="0 0 512 158" role="img" aria-label="CSS Grid Lines 1 to 4 Diagram">${cells}${vLines}${hLines}</svg>`;
        grid.style.cssText = `display:grid;grid-template-columns:repeat(3,1fr);gap:${gapPx}px;padding:8px;border:2px dashed var(--accent);border-radius:8px;`;
        grid.innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<div style="background:var(--accent-soft);color:var(--ink);border:1px solid var(--accent);border-radius:6px;padding:8px;text-align:center;font-size:12px;font-weight:700;">Cell ${n}${showLines ? ` · C${((n - 1) % 3) + 1}/${((n - 1) % 3) + 2}` : ''}</div>`).join('');
        status.textContent = `3 Columns -> 4 Vertical Grid Lines (1..4) | 2 Rows -> 3 Horizontal Lines (1..3) | gap: ${gapPx}px`;
      }
      draw();
      stage.append(svgBox, grid);
      wrap.append(
        stage, status,
        makeSlider('gap', 0, 24, gapPx, 'px', v => { gapPx = v; draw(); }),
        el('div', 'vis-controls', makeToggle('Show Line Numbers', showLines, v => { showLines = v; draw(); }))
      );
      return wrap;
    },
    'u10l2:3': () => {
      const wrap = makeLabCard('Responsive auto-fit vs auto-fill + minmax() Slider', 'Resize the container width and switch auto-fit vs auto-fill to compare empty track handling.');
      let widthPct = 100, mode = 'auto-fit';
      const stage = el('div', 'vis-stage');
      const box = el('div');
      const status = el('div', 'vis-status on mono');
      function draw() {
        box.style.cssText = `width:${widthPct}%;margin:0 auto;display:grid;grid-template-columns:repeat(${mode},minmax(95px,1fr));gap:8px;padding:8px;border:1px solid var(--line);border-radius:8px;`;
        box.innerHTML = ['A', 'B'].map(c => `<div style="background:#6d28d9;color:#fff;padding:10px;border-radius:6px;text-align:center;font-weight:700;">Item ${c}</div>`).join('');
        status.textContent = `grid-template-columns: repeat(${mode}, minmax(95px, 1fr)); /* container ${widthPct}% */`;
      }
      draw();
      stage.append(box);
      wrap.append(
        stage, status,
        makeSlider('Container Width', 45, 100, widthPct, '%', v => { widthPct = v; draw(); }),
        makeSeg(['auto-fit', 'auto-fill'], mode, v => { mode = v; draw(); })
      );
      return wrap;
    },
    'u10l3:0': () => {
      const wrap = makeLabCard('Grid Line Placement Shorthand (grid-column)', 'Adjust the featured card span across numbered vertical grid lines.');
      let spanVal = '1 / 3';
      const stage = el('div', 'vis-stage');
      const grid = el('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;';
      const status = el('div', 'vis-status on mono');
      function draw() {
        grid.innerHTML = `<div style="grid-column:${spanVal};background:#6d28d9;color:#fff;padding:12px;border-radius:6px;font-weight:700;text-align:center;">Featured (${spanVal})</div><div style="background:var(--card);padding:12px;border-radius:6px;text-align:center;">Card 2</div><div style="background:var(--card);padding:12px;border-radius:6px;text-align:center;">Card 3</div>`;
        status.textContent = `.featured { grid-column: ${spanVal}; }`;
      }
      draw();
      stage.append(grid);
      wrap.append(stage, status, makeSeg(['1 / 2', '1 / 3', '1 / -1', '2 / span 2'], spanVal, v => { spanVal = v; draw(); }));
      return wrap;
    },
    'u10l4:2': () => {
      const wrap = makeLabCard('CSS Transition vs @keyframes Timeline Scrubber', 'Drag the keyframe timeline slider (0% -> 100%) to inspect position and opacity interpolation.');
      let pct = 0;
      const stage = el('div', 'vis-stage');
      stage.style.overflow = 'hidden';
      const runner = el('div', '', 'Box');
      const status = el('div', 'vis-status on mono');
      function draw() {
        const tx = Math.round((pct / 100) * 160);
        const bg = pct < 50 ? '#6d28d9' : '#059669';
        runner.style.cssText = `width:72px;padding:10px;border-radius:8px;color:#fff;font-weight:700;text-align:center;background:${bg};transform:translateX(${tx}px) scale(${1 + pct / 500});`;
        status.textContent = `@keyframes @ ${pct}% -> transform: translateX(${tx}px);`;
      }
      draw();
      stage.append(runner);
      wrap.append(stage, status, makeSlider('Keyframes Progress', 0, 100, pct, '%', v => { pct = v; draw(); }));
      return wrap;
    },
    'u10l4:4': () => {
      const wrap = makeLabCard('CSS Custom Properties (:root --brand) Theme Switcher', 'Change one :root variable to re-theme header, badge, and button simultaneously.');
      let brand = '#0071e3';
      const stage = el('div', 'vis-stage');
      const preview = el('div');
      const status = el('div', 'vis-status on mono');
      function draw() {
        preview.innerHTML = `<div style="padding:12px;border-radius:8px;border:2px solid ${brand};display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><b style="color:${brand};">Brand Title</b><button type="button" style="border:0;background:${brand};color:#fff;padding:6px 14px;border-radius:999px;font-weight:700;">CTA Button</button></div>`;
        status.textContent = `:root { --brand: ${brand}; } -> updated title, border, and button!`;
      }
      draw();
      stage.append(preview);
      wrap.append(stage, status, makeSeg([['Blue', '#0071e3'], ['Purple', '#6d28d9'], ['Amber', '#d97706'], ['Emerald', '#15803d']], brand, v => { brand = v; draw(); }));
      return wrap;
    },
    'u10l5:2': () => {
      const wrap = makeLabCard('GitHub Branch, Commit, PR & Fork vs Clone Explorer', 'Compare Fork (remote GitHub copy) vs Clone (local download) and trace branch merges.');
      let concept = 'clone';
      const info = {
        clone: ['git clone <url>', 'Downloads an existing remote repository onto your own laptop so you can edit it locally.'],
        branch: ['git checkout -b feature-nav', 'Creates an isolated parallel branch so experimental work never breaks main.'],
        pr: ['Open Pull Request on GitHub', 'Asks teammates to review and merge your branch commits into main safely.'],
        fork: ['Fork on GitHub', 'Creates your own independent remote copy of another developer repository under your account.'],
      };
      const status = el('div', 'vis-status on');
      const stage = el('div', 'vis-stage mono small');
      function draw() {
        const [cmd, desc] = info[concept];
        stage.textContent = `$ ${cmd}`;
        status.textContent = desc;
      }
      draw();
      wrap.append(stage, status, makeSeg([['Clone', 'clone'], ['Branch', 'branch'], ['Pull Request', 'pr'], ['Fork', 'fork']], concept, v => { concept = v; draw(); }));
      return wrap;
    },
    'u11l1:6': () => {
      const wrap = makeLabCard('let vs const vs var Scope & Reassignment Checker', 'Test variable declaration keywords to see which support reassignment and block scope.');
      let kw = 'const';
      const map = {
        let: ['let score = 10; score = 20;', 'Allowed! Block-scoped { } and can be reassigned safely.', true],
        const: ['const pi = 3.14; pi = 4;', 'TypeError! Block-scoped { } and prevents accidental reassignment.', false],
        var: ['var x = 1; // legacy function scope', 'Avoid in modern JS: leaks out of if/for { } blocks (function-scoped).', false],
      };
      const stage = el('div', 'vis-stage mono small');
      const status = el('div', 'vis-status on');
      function draw() {
        const [code, desc, ok] = map[kw];
        stage.textContent = code;
        status.className = `vis-status ${ok ? 'on' : 'warn'}`;
        status.textContent = desc;
      }
      draw();
      wrap.append(stage, status, makeSeg(['const', 'let', 'var'], kw, v => { kw = v; draw(); }));
      return wrap;
    },
    'u11l1:7': () => {
      const wrap = makeLabCard('Primitive (By Value) vs Object/Array (By Reference)', 'See why copying a primitive isolates changes while copying an object shares memory.');
      let kind = 'primitive';
      const stage = el('div', 'vis-stage mono small');
      const status = el('div', 'vis-status on');
      function draw() {
        if (kind === 'primitive') {
          stage.innerHTML = 'let a = 5; let b = a; b = 99;<br><b>a -> 5</b> (independent copy) | <b>b -> 99</b>';
          status.textContent = 'Primitives (string, number, boolean) copy the actual value.';
        } else {
          stage.innerHTML = 'let arr1 = ["HTML"]; let arr2 = arr1; arr2.push("CSS");<br><b>arr1 -> ["HTML", "CSS"]</b> | <b>arr2 -> ["HTML", "CSS"]</b>';
          status.textContent = 'Objects & Arrays share the same memory address reference!';
        }
      }
      draw();
      wrap.append(stage, status, makeSeg([['Primitive Value', 'primitive'], ['Array / Object Reference', 'reference']], kind, v => { kind = v; draw(); }));
      return wrap;
    },
    'u11l2:2': () => {
      const wrap = makeLabCard('switch / case / break Fallthrough Tracer', 'Toggle break; on or off to watch what happens when grade === "B".');
      let hasBreak = true;
      const stage = el('div', 'vis-stage mono small');
      const status = el('div', 'vis-status on');
      function draw() {
        stage.textContent = hasBreak
          ? 'case "B": log("Good"); break; -> Stops cleanly after "Good"!'
          : 'case "B": log("Good"); /* no break! */ -> Falls through into case "C" & default!';
        status.className = `vis-status ${hasBreak ? 'on' : 'warn'}`;
        status.textContent = hasBreak ? 'Output: "Good"' : 'Fallthrough bug! Output: "Good" -> "Fair" -> "Other"';
      }
      draw();
      wrap.append(stage, status, el('div', 'vis-controls', makeToggle('Include break;', hasBreak, v => { hasBreak = v; draw(); })));
      return wrap;
    },
    'u11l3:2': () => {
      const wrap = makeLabCard('JavaScript Object ↔ JSON.stringify() Explorer', 'Switch between live JS Object in memory and serialized JSON text for APIs/storage.');
      let fmt = 'json';
      const stage = el('div', 'vis-stage mono small');
      const status = el('div', 'vis-status on');
      function draw() {
        stage.textContent = fmt === 'obj'
          ? 'const student = { name: "Ali", grade: 2, active: true };'
          : '\'{"name":"Ali","grade":2,"active":true}\'';
        status.textContent = fmt === 'obj'
          ? 'Live JS Object — dot notation: student.name === "Ali"'
          : 'JSON.stringify(student) -> valid text string (double-quoted keys & values).';
      }
      draw();
      wrap.append(stage, status, makeSeg([['JSON.stringify()', 'json'], ['JS Object', 'obj']], fmt, v => { fmt = v; draw(); }));
      return wrap;
    },
    'u11l3:4': () => {
      const wrap = makeLabCard('Interactive DOM Tree Node Navigator', 'Click any node in the page tree to inspect its parent, children, and event bubbling path.');
      let node = 'main';
      const nodes = {
        body: 'document.body — root visible container (children: <header>, <main>)',
        header: '<header> — parent: <body> | child: <h1>WE School</h1>',
        main: '<main id="app"> — parent: <body> | children: <p>, <button>',
      };
      const stage = el('div', 'vis-stage');
      const svgBox = el('div', 'vis-svg-box');
      const status = el('div', 'vis-status on mono');
      function draw() {
        const box = (x, y, w, label, active, sub) => `
          <rect x="${x}" y="${y}" width="${w}" height="32" rx="8" fill="${active ? '#d97706' : 'var(--card2)'}" stroke="${active ? '#d97706' : 'var(--line)'}" stroke-width="${active ? 2.2 : 1.3}"/>
          <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="12" font-weight="700" fill="${active ? '#fff' : (sub ? 'var(--sub)' : 'var(--ink)')}">${label}</text>`;
        svgBox.innerHTML = `<svg viewBox="0 0 520 194" role="img" aria-label="DOM Tree Hierarchy Diagram">
          <line x1="260" y1="36" x2="260" y2="54" stroke="var(--line)" stroke-width="1.6"/>
          <line x1="260" y1="86" x2="155" y2="106" stroke="${node === 'header' ? '#d97706' : 'var(--line)'}" stroke-width="${node === 'header' ? 2.2 : 1.6}"/>
          <line x1="260" y1="86" x2="365" y2="106" stroke="${node === 'main' ? '#d97706' : 'var(--line)'}" stroke-width="${node === 'main' ? 2.2 : 1.6}"/>
          <line x1="155" y1="138" x2="155" y2="156" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 3"/>
          <line x1="365" y1="138" x2="315" y2="156" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 3"/>
          <line x1="365" y1="138" x2="415" y2="156" stroke="var(--line)" stroke-width="1.4" stroke-dasharray="3 3"/>
          ${box(195, 4, 130, 'document -> <html>', false, true)}
          ${box(205, 54, 110, '<body>', node === 'body', false)}
          ${box(95, 106, 120, '<header>', node === 'header', false)}
          ${box(305, 106, 120, '<main id="app">', node === 'main', false)}
          ${box(105, 156, 100, '<h1>', false, true)}
          ${box(270, 156, 86, '<p>', false, true)}
          ${box(370, 156, 94, '<button>', false, true)}
        </svg>`;
        status.textContent = nodes[node];
      }
      draw();
      stage.append(svgBox);
      wrap.append(stage, status, makeSeg([['<body>', 'body'], ['<header>', 'header'], ['<main>', 'main']], node, v => { node = v; draw(); }));
      return wrap;
    },
    'u11l4:0': () => {
      const wrap = makeLabCard('querySelector() vs querySelectorAll() Selector Matcher', 'Switch between single-match and NodeList matching on 3 .item cards.');
      let method = 'one';
      const stage = el('div', 'vis-stage');
      const row = el('div');
      row.style.cssText = 'display:flex;gap:8px;justify-content:center;';
      const status = el('div', 'vis-status on mono');
      function draw() {
        row.innerHTML = [1, 2, 3].map(n => {
          const hit = method === 'all' || n === 1;
          return `<div style="padding:10px 14px;border-radius:8px;border:2px solid ${hit ? '#16a34a' : 'var(--line)'};background:${hit ? 'rgba(22,163,74,.14)' : 'var(--card)'};font-weight:700;">.item #${n}</div>`;
        }).join('');
        status.textContent = method === 'one'
          ? 'document.querySelector(".item") -> returns ONLY first matching Element (#1)'
          : 'document.querySelectorAll(".item") -> returns NodeList of all 3 elements';
      }
      draw();
      stage.append(row);
      wrap.append(stage, status, makeSeg([['querySelector()', 'one'], ['querySelectorAll()', 'all']], method, v => { method = v; draw(); }));
      return wrap;
    },
    'u11l5:4': () => {
      const wrap = makeLabCard('OOP class Blueprint -> new Instances Factory', 'Spawn new Student objects from a single class constructor blueprint.');
      const list = [{ name: 'Nour', grade: 'G2' }];
      const stage = el('div', 'vis-stage');
      const svgBox = el('div', 'vis-svg-box');
      const status = el('div', 'vis-status on mono');
      const btn = el('button', 'btn small', '+ Spawn new Student()');
      btn.type = 'button';
      const names = ['Omar', 'Salma', 'Youssef', 'Hana'];
      function draw() {
        const count = list.length;
        const step = 480 / Math.max(count, 1);
        const instSvg = list.map((s, i) => {
          const cx = Math.round(20 + step * i + step / 2);
          const bx = Math.max(10, Math.min(410, cx - 48));
          return `<line x1="260" y1="62" x2="${bx + 48}" y2="104" stroke="#0071e3" stroke-width="1.5" stroke-dasharray="4 3"/>
            <rect x="${bx}" y="104" width="96" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
            <text x="${bx + 48}" y="123" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">"${s.name}"</text>
            <text x="${bx + 48}" y="139" text-anchor="middle" font-size="10" fill="var(--sub)">grade: "${s.grade}"</text>`;
        }).join('');
        svgBox.innerHTML = `<svg viewBox="0 0 520 158" role="img" aria-label="OOP Class Blueprint to Instances Diagram">
          <rect x="135" y="10" width="250" height="52" rx="10" fill="var(--card2)" stroke="#0071e3" stroke-width="1.8"/>
          <text x="260" y="30" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0071e3">class Student { constructor(name, grade) }</text>
          <text x="260" y="49" text-anchor="middle" font-size="11" fill="var(--sub)">Single Reusable Blueprint</text>
          ${instSvg}
        </svg>`;
        status.textContent = `class Student created ${list.length} independent instance(s) via constructor()`;
      }
      btn.onclick = () => {
        if (list.length >= 5) list.splice(1);
        else list.push({ name: names[list.length - 1] || 'Student', grade: 'G2' });
        draw();
      };
      draw();
      stage.append(svgBox);
      wrap.append(stage, status, el('div', 'vis-controls', btn));
      return wrap;
    },
    'u12l1:4': () => {
      const wrap = makeLabCard('Bootstrap 5 Six Responsive Breakpoints Ruler', 'Slide the viewport width from 360px to 1440px to see which Bootstrap infix is active.');
      let vw = 768;
      const svgBox = el('div', 'vis-svg-box');
      const status = el('div', 'vis-status on mono');
      const tiers = [
        { k: 'xs', min: 0, max: 575, label: '<576' },
        { k: 'sm', min: 576, max: 767, label: '576+' },
        { k: 'md', min: 768, max: 991, label: '768+' },
        { k: 'lg', min: 992, max: 1199, label: '992+' },
        { k: 'xl', min: 1200, max: 1399, label: '1200+' },
        { k: 'xxl', min: 1400, max: 2000, label: '1400+' },
      ];
      function draw() {
        const active = tiers.find(t => vw >= t.min && vw <= t.max) || tiers[0];
        const segW = 80;
        const bars = tiers.map((t, i) => {
          const x = 20 + i * segW;
          const on = t.k === active.k;
          return `<rect x="${x}" y="42" width="${segW - 4}" height="42" rx="7" fill="${on ? '#059669' : 'var(--card2)'}" stroke="${on ? '#059669' : 'var(--line)'}" stroke-width="${on ? 2 : 1.2}"/>
            <text x="${x + (segW - 4) / 2}" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="${on ? '#fff' : 'var(--ink)'}">${t.k}</text>
            <text x="${x + (segW - 4) / 2}" y="76" text-anchor="middle" font-size="10" fill="${on ? '#ecfdf5' : 'var(--faint)'}">${t.label}</text>`;
        }).join('');
        const ptrX = Math.round(20 + ((vw - 360) / (1440 - 360)) * 476);
        svgBox.innerHTML = `<svg viewBox="0 0 520 102" role="img" aria-label="Bootstrap 5 Responsive Breakpoints Ruler">
          ${bars}
          <line x1="${ptrX}" y1="18" x2="${ptrX}" y2="92" stroke="#059669" stroke-width="2"/>
          <rect x="${Math.max(12, Math.min(440, ptrX - 32))}" y="4" width="64" height="20" rx="6" fill="#059669"/>
          <text x="${Math.max(44, Math.min(472, ptrX))}" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${vw}px</text>
        </svg>`;
        status.textContent = `Viewport ${vw}px -> Active Infix: .col-${active.k}-* (${active.label}px)`;
      }
      draw();
      wrap.append(svgBox, status, makeSlider('Viewport Width', 360, 1440, vw, 'px', v => { vw = v; draw(); }));
      return wrap;
    },
    'u12l2:0': () => {
      const wrap = makeLabCard('.container vs .container-fluid Width Comparator', 'Toggle between fixed responsive max-width (.container) and full-bleed 100% (.container-fluid).');
      let cls = 'container';
      const stage = el('div', 'vis-stage');
      const box = el('div');
      const status = el('div', 'vis-status on mono');
      function draw() {
        box.style.cssText = `margin:0 auto;padding:12px;border-radius:8px;background:#15803d;color:#fff;text-align:center;font-weight:700;width:${cls === 'container' ? '78%' : '100%'};transition:width .2s ease;`;
        box.textContent = `.${cls}`;
        status.textContent = cls === 'container'
          ? '.container centers content with max-width per breakpoint (sm..xxl)'
          : '.container-fluid spans width: 100% edge to edge across every screen size';
      }
      draw();
      stage.append(box);
      wrap.append(stage, status, makeSeg(['container', 'container-fluid'], cls, v => { cls = v; draw(); }));
      return wrap;
    },
    'u12l3:4': () => {
      const wrap = makeLabCard('Bootstrap .card & .img-fluid Component Preview', 'Toggle .shadow-sm and .img-fluid responsiveness on a live Bootstrap card.');
      let fluid = true, shadow = true;
      const stage = el('div', 'vis-stage');
      const card = el('div');
      const status = el('div', 'vis-status on mono');
      function draw() {
        card.style.cssText = `max-width:260px;margin:0 auto;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface);box-shadow:${shadow ? '0 8px 20px rgba(0,0,0,.09)' : 'none'};`;
        card.innerHTML = `<div style="height:64px;background:linear-gradient(135deg,#15803d,#0284c7);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;width:${fluid ? '100%' : '310px'};">.img-fluid (${fluid ? '100%' : 'overflows!'})</div><div style="padding:12px;"><h5 style="margin:0 0 4px;">Course Card</h5><p class="small sub" style="margin:0;">Wrapped inside .card-body</p></div>`;
        status.textContent = `<div class="card${shadow ? ' shadow-sm' : ''}"><img class="${fluid ? 'img-fluid' : ''}">...</div>`;
      }
      draw();
      stage.append(card);
      wrap.append(stage, status, el('div', 'vis-controls', [
        makeToggle('.img-fluid', fluid, v => { fluid = v; draw(); }),
        makeToggle('.shadow-sm', shadow, v => { shadow = v; draw(); }),
      ]));
      return wrap;
    },
    'u12l4:4': () => {
      const wrap = makeLabCard('Bootstrap .carousel Slide Controller (data-bs-slide)', 'Use Previous and Next controls to switch active .carousel-item slides.');
      const slides = ['Slide 1: Responsive Grid', 'Slide 2: Utility Classes', 'Slide 3: Data API Modals'];
      let idx = 0;
      const stage = el('div', 'vis-stage');
      const box = el('div');
      const status = el('div', 'vis-status on mono');
      const prevBtn = el('button', 'btn ghost small', '‹ Prev');
      const nextBtn = el('button', 'btn ghost small', 'Next ›');
      prevBtn.type = 'button'; nextBtn.type = 'button';
      function draw() {
        box.style.cssText = 'padding:22px;border-radius:8px;background:#0f172a;color:#fff;text-align:center;font-weight:700;';
        box.textContent = slides[idx];
        status.textContent = `.carousel-item.active -> Slide ${idx + 1} of ${slides.length}`;
      }
      prevBtn.onclick = () => { idx = (idx - 1 + slides.length) % slides.length; draw(); };
      nextBtn.onclick = () => { idx = (idx + 1) % slides.length; draw(); };
      draw();
      stage.append(box);
      wrap.append(stage, status, el('div', 'vis-controls', [prevBtn, nextBtn]));
      return wrap;
    },
  };

  window.InteractiveLabs = {
    build(lessonId, topicIdx) {
      const fn = LABS[`${lessonId}:${topicIdx}`];
      return fn ? fn() : null;
    },
  };
})();
