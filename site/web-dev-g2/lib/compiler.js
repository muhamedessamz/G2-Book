(() => {
  'use strict';

  const scriptEl = document.currentScript;
  const LIB_BASE = scriptEl ? new URL('./', scriptEl.src).href : '../lib/';
  const BS_CSS = new URL('vendor/bootstrap.min.css', LIB_BASE).href;
  const BS_JS = new URL('vendor/bootstrap.bundle.min.js', LIB_BASE).href;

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

  function buildSrcdoc(code, opts = {}) {
    const html = code.html || '';
    const css = code.css || '';
    const js = code.js || '';
    const useBootstrap = !!opts.bootstrap;
    const bsHead = useBootstrap ? `<link rel="stylesheet" href="${BS_CSS}">` : '';
    const bsScript = useBootstrap ? `<script src="${BS_JS}"><\/script>` : '';
    const runId = opts.runId || 0;

    const bridge = `<script>
(function(){
  const RID = ${JSON.stringify(runId)};
  window.__lcLogs = [];
  const send = (level, args) => {
    try {
      const text = Array.from(args).map(a => {
        if (a instanceof Error) return a.name + ': ' + a.message;
        if (typeof a === 'object' && a !== null) {
          try { return JSON.stringify(a); } catch(e) { return String(a); }
        }
        return String(a);
      }).join(' ');
      window.__lcLogs.push({ level, text });
      window.parent.postMessage({ __lc: true, rid: RID, type: 'log', level, text }, '*');
    } catch(e) {}
  };
  ['log','info','warn','error'].forEach(lv => {
    const orig = console[lv];
    console[lv] = function() { send(lv, arguments); orig && orig.apply(console, arguments); };
  });
  window.addEventListener('error', e => {
    send('error', [e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '')]);
  });
  window.addEventListener('unhandledrejection', e => {
    send('error', ['Unhandled Promise: ' + (e.reason && e.reason.message ? e.reason.message : e.reason)]);
  });
})();
<\/script>`;

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${bsHead}
<style>
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; padding: 14px; color: #1b2420; line-height: 1.5; }
  ${css}
</style>
${bridge}
</head>
<body>
${html}
${bsScript}
<script>
try {
${js}
} catch (err) {
  console.error(err);
}
window.addEventListener('DOMContentLoaded', function() {
  window.parent.postMessage({ __lc: true, rid: ${JSON.stringify(runId)}, type: 'ready' }, '*');
});
setTimeout(function() {
  window.parent.postMessage({ __lc: true, rid: ${JSON.stringify(runId)}, type: 'ready' }, '*');
}, 60);
<\/script>
</body>
</html>`;
  }

  function renderPromptText(text) {
    const frag = document.createDocumentFragment();
    const parts = String(text || '').split(/(`[^`]+`)/g);
    for (const p of parts) {
      if (p.startsWith('`') && p.endsWith('`') && p.length > 2) {
        const c = document.createElement('code');
        c.className = 'lc-inline-code';
        c.textContent = p.slice(1, -1);
        frag.append(c);
      } else if (p) {
        frag.append(document.createTextNode(p));
      }
    }
    return frag;
  }

  function createCompilerUI(cfg, handlers = {}) {
    const state = {
      html: cfg.html ?? '<h1>Hello Web!</h1>\n<p>Edit this code and click Run.</p>',
      css: cfg.css ?? 'body {\n  font-family: sans-serif;\n}\nh1 {\n  color: #04AA6D;\n}',
      js: cfg.js ?? '// Write JavaScript here\nconsole.log("Ready!");',
      activeTab: cfg.defaultTab || (cfg.tabs && cfg.tabs[0]) || 'html',
      bootstrap: !!cfg.bootstrap,
      logs: [],
      runId: 0,
      solved: false,
      fullscreen: false,
      darkEditor: false,
      stacked: cfg.stacked !== undefined ? !!cfg.stacked : true,
    };

    const tabsAllowed = cfg.tabs || ['html', 'css', 'js'];
    const card = el('div', 'lc-card tryit');

    const headChildren = [];
    if (!cfg.hideKicker) {
      headChildren.push(el('span', 'lc-kicker', cfg.kicker || 'Try it Yourself'));
    }
    if (!cfg.hidePrompt) {
      headChildren.push(el('p', 'lc-prompt', [renderPromptText(cfg.prompt || 'Edit the code and click Run ❯ to view the result.')]));
    }
    const head = headChildren.length ? el('div', 'lc-head', headChildren) : null;

    const bRun = el('button', 'lc-btn run', 'Run ❯');
    bRun.type = 'button';
    bRun.title = 'Run code (Ctrl+Enter)';

    const bReset = el('button', 'lc-btn util', '↺ Reset');
    bReset.type = 'button';

    const bOrient = el('button', 'lc-btn util lc-icon-btn', state.stacked ? '◫ Side' : '⊟ Stack');
    bOrient.type = 'button';
    bOrient.title = 'Toggle Top/Bottom vs Side-by-Side layout';

    const bTheme = el('button', 'lc-btn util lc-icon-btn', '◐ Dark');
    bTheme.type = 'button';
    bTheme.title = 'Toggle Light / Dark code editor';

    const bHint = cfg.hint ? el('button', 'lc-btn ghost', '💡 Hint') : null;
    if (bHint) bHint.type = 'button';

    const bSol = cfg.solution ? el('button', 'lc-btn ghost', 'Show Solution') : null;
    if (bSol) bSol.type = 'button';

    const bVerify = cfg.verify ? el('button', 'lc-btn verify', '✓ Check Code') : null;
    if (bVerify) bVerify.type = 'button';

    const bSave = el('button', 'lc-btn util', '⬇ .html');
    bSave.type = 'button';
    bSave.title = 'Download standalone index.html file';

    const bExpand = cfg.hideExpand ? null : el('button', 'lc-btn util', '⛶ Expand');
    if (bExpand) {
      bExpand.type = 'button';
      bExpand.title = 'Toggle fullscreen workspace';
    }

    const primaryActs = el('div', 'lc-act-primary', [bRun, bVerify, bSol, bHint]);
    const utilActs = el('div', 'lc-act-utils', [bReset, bOrient, bTheme, bSave, bExpand]);
    const acts = el('div', 'lc-actions', [primaryActs, utilActs]);
    const top = el('div', `lc-top ${head ? '' : 'compact'}`.trim(), [head, acts]);

    // Mobile view-mode bar (Split / Code Editor / Live Preview)
    const paneSwitch = el('div', 'lc-pane-switch');
    [['Split', 'split'], ['Code Editor', 'code'], ['Live Preview', 'preview']].forEach(([lbl, mode], idx) => {
      const btn = el('button', `lc-pane-btn ${idx === 0 ? 'active' : ''}`, lbl);
      btn.type = 'button';
      btn.onclick = () => {
        paneSwitch.querySelectorAll('.lc-pane-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        main.dataset.pane = mode;
      };
      paneSwitch.append(btn);
    });

    // Checks bar (hidden until student runs verification)
    const checksBar = el('div', 'lc-checks-bar');
    checksBar.hidden = true;
    const checkBadges = (cfg.checks || []).map(label => {
      const badge = el('span', 'lc-chk', ['○ ', label]);
      checksBar.append(badge);
      return { label, badge };
    });
    const fbEl = el('span', 'lc-fb');
    if (checkBadges.length || cfg.verify) checksBar.append(fbEl);

    // Hint box
    const hintBox = el('div', 'lc-hint-box', cfg.hint ? `💡 Hint: ${cfg.hint}` : '');
    hintBox.hidden = true;

    // Editor pane
    const tabBtns = {};
    const tabBar = el('div', 'lc-tabs');
    for (const lang of tabsAllowed) {
      const btn = el('button', `lc-tab ${lang === state.activeTab ? 'active' : ''}`, lang.toUpperCase());
      btn.type = 'button';
      btn.dataset.lang = lang;
      btn.onclick = () => switchTab(lang);
      tabBtns[lang] = btn;
      tabBar.append(btn);
    }

    const toolsRight = el('div', 'lc-tab-tools');
    if (cfg.snippets && cfg.snippets.length) {
      const snipWrap = el('div', 'lc-snippets');
      for (const sn of cfg.snippets) {
        const chip = el('button', 'lc-chip', sn.label);
        chip.type = 'button';
        chip.title = 'Insert snippet';
        chip.onclick = () => insertAtCursor(sn.code, sn.tab);
        snipWrap.append(chip);
      }
      toolsRight.append(snipWrap);
    }

    const copyBtn = el('button', 'lc-copy-btn', 'Copy');
    copyBtn.type = 'button';
    copyBtn.onclick = () => {
      const txt = textarea.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(() => {});
      }
      copyBtn.textContent = 'Copied ✓';
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
    };
    toolsRight.append(copyBtn);
    tabBar.append(toolsRight);

    const gutter = el('div', 'lc-gutter', '1');
    const textarea = el('textarea', 'lc-textarea');
    textarea.spellcheck = false;
    textarea.setAttribute('aria-label', 'Code editor');
    textarea.value = state[state.activeTab] || '';
    const codeWrap = el('div', 'lc-code-wrap', [gutter, textarea]);
    const editorPane = el('div', 'lc-editor-pane', [tabBar, codeWrap]);

    // Result / Preview & Console pane
    const resTitle = el('span', 'lc-res-label', state.bootstrap ? 'Result (Bootstrap 5):' : 'Result:');
    const liveBadge = el('span', 'lc-live-dot', 'Auto-run');
    const vpBtns = el('div', 'lc-vp-btns');
    const iframe = el('iframe', 'lc-iframe');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-modals');
    iframe.setAttribute('title', 'Live preview');

    [['Desktop', ''], ['Tablet', 'vp-tablet'], ['Mobile', 'vp-mobile']].forEach(([label, cls], idx) => {
      const vb = el('button', `lc-vp ${idx === 0 ? 'active' : ''}`, label);
      vb.type = 'button';
      vb.onclick = () => {
        vpBtns.querySelectorAll('.lc-vp').forEach(x => x.classList.remove('active'));
        vb.classList.add('active');
        iframe.className = `lc-iframe ${cls}`.trim();
      };
      vpBtns.append(vb);
    });
    const browserBar = el('div', 'lc-browser-bar', [resTitle, liveBadge, vpBtns]);
    const stageWrap = el('div', 'lc-stage-wrap', iframe);

    // Console (hidden on pure HTML/CSS labs unless logs fire or showConsole is true)
    const consoleBox = el('div', `lc-console ${cfg.showConsole ? '' : 'collapsed'}`);
    consoleBox.hidden = !cfg.showConsole;
    const consoleCount = el('span', '', '0');
    const consoleHead = el('div', 'lc-console-head', [
      el('span', '', cfg.showConsole ? '▾ Console Output' : '▸ Console Output'),
      el('span', '', ['Logs: ', consoleCount]),
    ]);
    const consoleLogs = el('div', 'lc-console-logs');
    consoleHead.onclick = () => {
      consoleBox.classList.toggle('collapsed');
      consoleHead.firstChild.textContent = consoleBox.classList.contains('collapsed') ? '▸ Console Output' : '▾ Console Output';
    };
    consoleBox.append(consoleHead, consoleLogs);

    const previewPane = el('div', 'lc-preview-pane', [browserBar, stageWrap, consoleBox]);
    const main = el('div', `lc-main ${state.stacked ? 'stacked' : ''}`.trim(), [editorPane, previewPane]);
    main.dataset.pane = 'split';

    card.append(top, paneSwitch, checksBar, hintBox, main);

    function updateGutter() {
      const lines = (textarea.value.match(/\n/g) || []).length + 1;
      let s = '';
      for (let i = 1; i <= lines; i++) s += i + (i < lines ? '\n' : '');
      gutter.textContent = s;
      gutter.scrollTop = textarea.scrollTop;
    }

    function switchTab(lang) {
      state[state.activeTab] = textarea.value;
      state.activeTab = lang;
      for (const k of Object.keys(tabBtns)) tabBtns[k].classList.toggle('active', k === lang);
      textarea.value = state[lang] || '';
      updateGutter();
      textarea.focus();
    }

    function insertAtCursor(snippet, targetTab) {
      if (targetTab && targetTab !== state.activeTab && tabBtns[targetTab]) switchTab(targetTab);
      const start = textarea.selectionStart ?? textarea.value.length;
      const end = textarea.selectionEnd ?? textarea.value.length;
      const v = textarea.value;
      textarea.value = v.slice(0, start) + snippet + v.slice(end);
      textarea.selectionStart = textarea.selectionEnd = start + snippet.length;
      state[state.activeTab] = textarea.value;
      updateGutter();
      scheduleRun();
      textarea.focus();
    }

    function appendLog(level, text) {
      consoleBox.hidden = false;
      state.logs.push({ level, text });
      consoleCount.textContent = String(state.logs.length);
      const row = el('div', `lc-log ${level}`, `[${level}] ${text}`);
      consoleLogs.append(row);
      consoleLogs.scrollTop = consoleLogs.scrollHeight;
      if (level === 'error' && consoleBox.classList.contains('collapsed')) {
        consoleBox.classList.remove('collapsed');
        consoleHead.firstChild.textContent = '▾ Console Output';
      }
    }

    function runCode(afterReady) {
      state[state.activeTab] = textarea.value;
      state.logs = [];
      consoleLogs.replaceChildren();
      consoleCount.textContent = '0';
      state.runId += 1;
      const myRid = state.runId;
      pendingReady = () => {
        if (state.runId !== myRid) return;
        afterReady && afterReady();
      };
      iframe.srcdoc = buildSrcdoc(state, { bootstrap: state.bootstrap, runId: myRid });
    }

    let autoTimer = 0;
    function scheduleRun() {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(() => runCode(), 320);
    }

    let pendingReady = null;
    function onMsg(ev) {
      const d = ev.data;
      if (!d || !d.__lc || d.rid !== state.runId) return;
      if (d.type === 'log') appendLog(d.level, d.text);
      else if (d.type === 'ready' && pendingReady) {
        const fn = pendingReady;
        pendingReady = null;
        fn();
      }
    }
    window.addEventListener('message', onMsg);

    function runVerification() {
      if (!cfg.verify) return;
      runCode(() => {
        let doc = null;
        let win = null;
        try {
          doc = iframe.contentDocument;
          win = iframe.contentWindow;
        } catch (e) {}
        let res;
        try {
          res = cfg.verify({
            html: state.html,
            css: state.css,
            js: state.js,
            doc,
            win,
            logs: (win && Array.isArray(win.__lcLogs)) ? win.__lcLogs : state.logs.slice(),
          });
        } catch (err) {
          res = { ok: false, msg: `Check error: ${err.message}` };
        }
        const items = Array.isArray(res && res.checks) ? res.checks : [];
        const failedNames = [];
        items.forEach((ok, idx) => {
          if (checkBadges[idx]) {
            checkBadges[idx].badge.className = `lc-chk ${ok ? 'pass' : 'fail'}`;
            checkBadges[idx].badge.textContent = `${ok ? '✓' : '✗'} ${checkBadges[idx].label}`;
            if (!ok) failedNames.push(checkBadges[idx].label);
          }
        });
        fbEl.className = `lc-fb ${res.ok ? 'ok' : 'no'}`;
        fbEl.setAttribute('role', 'status');
        const baseMsg = res.msg || (res.ok ? 'All checks passed!' : 'Keep adjusting your code and try again.');
        fbEl.textContent = (!res.ok && failedNames.length) ? `${baseMsg} [Needs: ${failedNames.join(', ')}]` : baseMsg;
        checksBar.hidden = false;
        if (res.ok) state.solved = true;
      });
    }

    function setFullscreen(flag) {
      state.fullscreen = flag;
      card.classList.toggle('fullscreen', flag);
      document.body.classList.toggle('lc-fs-open', flag);
      if (bExpand) bExpand.textContent = flag ? '✕ Exit Fullscreen' : '⛶ Expand';
    }

    textarea.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        insertAtCursor('  ');
        return;
      }
      if (e.key === 'Escape') {
        if (state.fullscreen) setFullscreen(false);
        else textarea.blur();
      }
    });
    textarea.addEventListener('input', () => {
      state[state.activeTab] = textarea.value;
      updateGutter();
      scheduleRun();
    });
    textarea.addEventListener('scroll', () => { gutter.scrollTop = textarea.scrollTop; });

    bRun.onclick = () => runCode();
    bOrient.onclick = () => {
      state.stacked = !state.stacked;
      main.classList.toggle('stacked', state.stacked);
      bOrient.textContent = state.stacked ? '◫ Side' : '⊟ Stack';
    };
    bTheme.onclick = () => {
      state.darkEditor = !state.darkEditor;
      card.classList.toggle('dark-ed', state.darkEditor);
      bTheme.textContent = state.darkEditor ? '☀ Light' : '◐ Dark';
    };
    bReset.onclick = () => {
      state.html = cfg.html ?? '';
      state.css = cfg.css ?? '';
      state.js = cfg.js ?? '';
      textarea.value = state[state.activeTab] || '';
      updateGutter();
      fbEl.textContent = '';
      checksBar.hidden = true;
      checkBadges.forEach(c => {
        c.badge.className = 'lc-chk';
        c.badge.textContent = `○ ${c.label}`;
      });
      runCode();
      handlers.onReset && handlers.onReset();
    };
    if (bHint) bHint.onclick = () => { hintBox.hidden = !hintBox.hidden; };
    if (bSol && cfg.solution) {
      bSol.onclick = () => {
        state.html = cfg.solution.html !== undefined ? cfg.solution.html : (cfg.html ?? '');
        state.css = cfg.solution.css !== undefined ? cfg.solution.css : (cfg.css ?? '');
        state.js = cfg.solution.js !== undefined ? cfg.solution.js : (cfg.js ?? '');
        textarea.value = state[state.activeTab] || '';
        updateGutter();
        runVerification();
      };
    }
    if (bVerify) bVerify.onclick = runVerification;
    bSave.onclick = () => {
      state[state.activeTab] = textarea.value;
      const bsCdnCss = state.bootstrap ? '\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">' : '';
      const bsCdnJs = state.bootstrap ? '\n<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>' : '';
      const fullHtml = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>My Grade 2 Web Project</title>${bsCdnCss}\n<style>\n${state.css || ''}\n</style>\n</head>\n<body>\n${state.html || ''}${bsCdnJs}\n<script>\n${state.js || ''}\n<\/script>\n</body>\n</html>\n`;
      const blob = new Blob([fullHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'project.html';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    if (bExpand) bExpand.onclick = () => setFullscreen(!state.fullscreen);

    function cleanup() {
      clearTimeout(autoTimer);
      window.removeEventListener('message', onMsg);
      if (state.fullscreen) document.body.classList.remove('lc-fs-open');
    }

    updateGutter();
    runCode();

    return { el: card, cleanup, runCode, runVerification, state };
  }

  window.LiveCompiler = { createCompilerUI };
})();
