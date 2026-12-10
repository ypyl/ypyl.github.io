/*
 * Post review notes: select text on a post, leave a note about what is wrong,
 * then copy every open note as a single prompt.
 *
 * Runs on ypyl.github.io and on a local Jekyll preview. Notes live in
 * browser.storage.local, key "reviewComments", so they survive navigation.
 */
(function () {
  'use strict';

  var api = typeof browser !== 'undefined' ? browser : chrome;
  var KEY = 'reviewComments';
  var comments = [];
  var pending = null;
  var open = false;

  /* ---------------------------------------------------------------- styles */

  var CSS = [
    ':host{all:initial}',
    '.rn{position:fixed;inset:0;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#141413}',
    '.rn button{font:inherit;cursor:pointer;border:1px solid #141413;background:#faf9f5;color:#141413;border-radius:6px;padding:5px 10px;line-height:1.2}',
    '.rn button:hover{background:#EEF2F7;border-color:#1B365D;color:#1B365D}',
    '.rn button.primary{background:#1B365D;border-color:#1B365D;color:#f5f4ed}',
    '.rn button.ghost{border-color:#c9c8c1;background:transparent}',

    '.rn-add{position:fixed;pointer-events:auto;display:none;align-items:center;gap:6px;background:#141413;color:#f5f4ed;border:0;border-radius:999px;padding:6px 12px;font-size:13px;box-shadow:0 4px 14px rgba(0,0,0,.22);z-index:2}',
    '.rn-add:hover{background:#1B365D;color:#f5f4ed}',

    '.rn-tab{position:fixed;right:20px;bottom:20px;pointer-events:auto;display:none;align-items:center;gap:6px;background:#1B365D;color:#f5f4ed;border-color:#1B365D;box-shadow:0 4px 14px rgba(0,0,0,.18)}',
    '.rn-tab b{background:#f5f4ed;color:#1B365D;border-radius:999px;padding:0 6px;font-size:12px}',

    '.rn-panel{position:fixed;right:20px;bottom:20px;width:352px;max-height:min(76vh,720px);display:none;flex-direction:column;pointer-events:auto;background:#f5f4ed;border:1px solid #141413;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.18);overflow:hidden}',
    '.rn-panel.is-open{display:flex}',
    '.rn-head{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-bottom:1px solid #e3e2dc;background:#faf9f5}',
    '.rn-title{font-size:14px;font-weight:600;letter-spacing:.02em}',
    '.rn-title b{color:#1B365D}',
    '.rn-head button{padding:2px 8px}',

    '.rn-compose{padding:10px 12px;border-bottom:1px solid #e3e2dc;background:#EEF2F7}',
    '.rn-quote{margin:0 0 8px;padding:6px 8px;border-left:3px solid #1B365D;background:#faf9f5;font-size:12px;line-height:1.4;color:#504e49;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '.rn-input{width:100%;box-sizing:border-box;min-height:64px;resize:vertical;font:inherit;font-size:13px;padding:8px;border:1px solid #c9c8c1;border-radius:6px;background:#faf9f5;color:#141413}',
    '.rn-input:focus{outline:1px solid #1B365D;border-color:#1B365D}',
    '.rn-row{display:flex;align-items:center;gap:8px;margin-top:8px}',
    '.rn-hint{margin:6px 0 0;font-size:11px;color:#6b6a64}',

    '.rn-list{overflow:auto;padding:4px 0;flex:1 1 auto}',
    '.rn-empty{padding:18px 12px;font-size:13px;color:#6b6a64;line-height:1.5}',
    '.rn-group{padding:6px 12px 2px;font-size:11px;font-weight:600;letter-spacing:.02em;color:#6b6a64;border-top:1px solid #e3e2dc;margin-top:6px}',
    '.rn-group:first-child{border-top:0;margin-top:0}',
    '.rn-item{display:grid;grid-template-columns:16px 1fr auto;gap:6px;padding:8px 12px;border-bottom:1px solid #eceae4}',
    '.rn-item:last-child{border-bottom:0}',
    '.rn-item.is-done .rn-quote-txt,.rn-item.is-done .rn-note{opacity:.45;text-decoration:line-through}',
    '.rn-check{width:14px;height:14px;margin-top:2px;accent-color:#1B365D;cursor:pointer}',
    '.rn-quote-txt{font-size:12px;line-height:1.4;color:#504e49;margin:0 0 4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.rn-note{font-size:13px;line-height:1.45;margin:0;white-space:pre-wrap}',
    '.rn-meta{font-size:11px;color:#6b6a64;margin-top:4px}',
    '.rn .rn-del{border:0;background:transparent;padding:0 2px;color:#6b6a64;font-size:18px;line-height:1;align-self:start}',
    '.rn .rn-del:hover{color:#1B365D;background:transparent;border:0}',

    '.rn-foot{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid #e3e2dc;background:#faf9f5}',
    '.rn-toast{margin-left:auto;font-size:11px;color:#1B365D}'
  ].join('\n');

  /* ------------------------------------------------------------------ dom */

  var host = document.createElement('div');
  host.setAttribute('data-review-notes', '');
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647';
  (document.body || document.documentElement).appendChild(host);
  var root = host.attachShadow({ mode: 'open' });

  var style = document.createElement('style');
  style.textContent = CSS;
  root.appendChild(style);

  var wrap = document.createElement('div');
  wrap.className = 'rn';
  wrap.innerHTML = [
    '<button class="rn-add" type="button">+ Note</button>',
    '<button class="rn-tab" type="button">Review notes <b class="rn-count">0</b></button>',
    '<section class="rn-panel" aria-label="Review notes">',
    '  <div class="rn-head">',
    '    <span class="rn-title">Review notes <b class="rn-count">0</b></span>',
    '    <button class="rn-hide ghost" type="button" title="Hide panel">Hide</button>',
    '  </div>',
    '  <div class="rn-compose" hidden>',
    '    <p class="rn-quote"></p>',
    '    <textarea class="rn-input" placeholder="What is wrong with this text?"></textarea>',
    '    <div class="rn-row">',
    '      <button class="rn-save primary" type="button">Save note</button>',
    '      <button class="rn-cancel ghost" type="button">Cancel</button>',
    '    </div>',
    '    <p class="rn-hint">Enter saves, Shift+Enter adds a line</p>',
    '  </div>',
    '  <div class="rn-list"></div>',
    '  <div class="rn-foot">',
    '    <button class="rn-copy primary" type="button">Copy prompt</button>',
    '    <button class="rn-clear ghost" type="button">Clear</button>',
    '    <span class="rn-toast"></span>',
    '  </div>',
    '</section>'
  ].join('\n');
  root.appendChild(wrap);

  var $ = function (sel) { return wrap.querySelector(sel); };
  var panel = $('.rn-panel');
  var tab = $('.rn-tab');
  var addBtn = $('.rn-add');
  var compose = $('.rn-compose');
  var quoteEl = panel.querySelector('.rn-quote');
  var input = panel.querySelector('.rn-input');
  var listEl = panel.querySelector('.rn-list');
  var toast = $('.rn-toast');

  /* -------------------------------------------------------------- storage */

  function load() {
    return api.storage.local.get(KEY).then(function (data) {
      comments = Array.isArray(data[KEY]) ? data[KEY] : [];
      render();
    }, function () {
      comments = [];
      render();
    });
  }

  function persist() {
    var payload = {};
    payload[KEY] = comments;
    return api.storage.local.set(payload);
  }

  /* ---------------------------------------------------------------- panel */

  function setOpen(next) {
    open = next;
    panel.classList.toggle('is-open', open);
    tab.style.display = open ? 'none' : 'flex';
    if (!open) hideComposer();
  }

  var toastTimer = null;
  function say(text) {
    toast.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.textContent = ''; }, 2600);
  }

  function showComposer() {
    compose.hidden = false;
    quoteEl.textContent = '\u201c' + pending.quote + '\u201d';
    input.value = '';
    input.focus();
  }

  function hideComposer() {
    compose.hidden = true;
    pending = null;
  }

  function pageKey(c) { return c.path || '/'; }

  function render() {
    var total = comments.length;
    var count = wrap.querySelectorAll('.rn-count');
    for (var i = 0; i < count.length; i++) count[i].textContent = String(total);

    if (!total) {
      listEl.innerHTML = '<p class="rn-empty">Select text on the page, click <b>+ Note</b>, and say what is wrong with it. Notes are saved per post and survive navigation.</p>';
      return;
    }

    var groups = {};
    var order = [];
    comments.forEach(function (c) {
      var k = pageKey(c);
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(c);
    });

    var here = location.pathname;
    order.sort(function (a, b) {
      if (a === here) return -1;
      if (b === here) return 1;
      return a < b ? -1 : 1;
    });

    listEl.innerHTML = '';
    order.forEach(function (k) {
      var head = document.createElement('div');
      head.className = 'rn-group';
      head.textContent = k === here ? 'This page' : k;
      listEl.appendChild(head);

      groups[k].forEach(function (c) {
        var item = document.createElement('div');
        item.className = 'rn-item' + (c.done ? ' is-done' : '');

        var check = document.createElement('input');
        check.type = 'checkbox';
        check.className = 'rn-check';
        check.checked = !!c.done;
        check.title = 'Mark as handled';
        check.addEventListener('change', function () {
          c.done = check.checked;
          persist();
          render();
        });

        var body = document.createElement('div');
        var quote = document.createElement('p');
        quote.className = 'rn-quote-txt';
        quote.textContent = '\u201c' + c.quote + '\u201d';
        var note = document.createElement('p');
        note.className = 'rn-note';
        note.textContent = c.note;
        body.appendChild(quote);
        body.appendChild(note);
        if (c.section) {
          var meta = document.createElement('div');
          meta.className = 'rn-meta';
          meta.textContent = c.section;
          body.appendChild(meta);
        }

        var del = document.createElement('button');
        del.className = 'rn-del';
        del.type = 'button';
        del.title = 'Delete note';
        del.textContent = '\u00d7';
        del.addEventListener('click', function () {
          comments = comments.filter(function (x) { return x.id !== c.id; });
          persist();
          render();
        });

        item.appendChild(check);
        item.appendChild(body);
        item.appendChild(del);
        listEl.appendChild(item);
      });
    });
  }

  /* -------------------------------------------------------------- prompt */

  function promptText() {
    var openNotes = comments.filter(function (c) { return !c.done; });
    var lines = [];
    lines.push('Fix the issues I flagged while reviewing the site. Each item quotes the text I selected and my note about it. Fix only what is listed, keep the rest of the post as it is.');
    lines.push('');

    var groups = {};
    var order = [];
    openNotes.forEach(function (c) {
      var k = pageKey(c);
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(c);
    });

    order.forEach(function (k) {
      var group = groups[k];
      lines.push('## ' + (group[0].title || k));
      lines.push('URL: ' + group[0].url);
      lines.push('');
      group.forEach(function (c, i) {
        lines.push((i + 1) + '. Quote: \u201c' + oneLine(c.quote) + '\u201d');
        lines.push('   Note: ' + oneLine(c.note));
        if (c.section) lines.push('   Place: ' + c.section);
      });
      lines.push('');
    });

    return lines.join('\n').trim() + '\n';
  }

  function oneLine(text) {
    return String(text).replace(/\s+/g, ' ').trim();
  }

  function copyPrompt() {
    var openNotes = comments.filter(function (c) { return !c.done; });
    if (!openNotes.length) { say('Nothing open'); return; }
    var text = promptText();

    var done = function () { say('Copied ' + openNotes.length + ' note' + (openNotes.length === 1 ? '' : 's')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
    root.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (e) { say('Copy failed'); }
    root.removeChild(area);
  }

  /* ------------------------------------------------------------ selection */

  function inUi(event) {
    return event.composedPath && event.composedPath().indexOf(host) !== -1;
  }

  function nearestHeading(node) {
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    while (el && el !== document.body) {
      var sib = el.previousElementSibling;
      while (sib) {
        if (/^H[1-4]$/.test(sib.tagName)) return oneLine(sib.textContent);
        var inside = sib.querySelector ? sib.querySelector('h2,h3,h4') : null;
        if (inside) return oneLine(inside.textContent);
        sib = sib.previousElementSibling;
      }
      el = el.parentElement;
    }
    return '';
  }

  function blockContext(node) {
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    if (!el) return '';
    var heading = nearestHeading(el);
    if (heading) return heading;
    var block = el.closest('p, li, blockquote, td');
    if (!block) return '';
    var text = oneLine(block.textContent);
    return text.length > 70 ? text.slice(0, 70) + '\u2026' : text;
  }

  function onMouseUp(event) {
    if (inUi(event)) return;
    if (event.target.closest && event.target.closest('input, textarea, select')) return;

    setTimeout(function () {
      var sel = window.getSelection();
      var quote = sel ? sel.toString().replace(/\s+/g, ' ').trim() : '';
      if (quote.length < 3 || !sel.rangeCount) { positionAdd(null); return; }

      var rect = sel.getRangeAt(0).getBoundingClientRect();
      if (!rect || (!rect.width && !rect.height)) { positionAdd(null); return; }

      pending = {
        quote: quote.length > 600 ? quote.slice(0, 600) + '\u2026' : quote,
        section: blockContext(sel.anchorNode),
        path: location.pathname,
        url: location.href,
        title: document.title
      };
      positionAdd(rect);
    }, 40);
  }

  function positionAdd(rect) {
    if (!rect) { addBtn.style.display = 'none'; return; }
    addBtn.style.display = 'inline-flex';
    addBtn.style.visibility = 'hidden';
    var w = addBtn.offsetWidth || 76;
    var h = addBtn.offsetHeight || 28;
    var left = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), window.innerWidth - w - 8);
    var top = rect.top - h - 8;
    if (top < 8) top = Math.min(rect.bottom + 8, window.innerHeight - h - 8);
    addBtn.style.left = left + 'px';
    addBtn.style.top = top + 'px';
    addBtn.style.visibility = 'visible';
  }

  /* --------------------------------------------------------------- events */

  addBtn.addEventListener('click', function (event) {
    event.preventDefault();
    event.stopPropagation();
    if (!pending) return;
    addBtn.style.display = 'none';
    setOpen(true);
    showComposer();
  });

  tab.addEventListener('click', function () { setOpen(true); });
  panel.querySelector('.rn-hide').addEventListener('click', function () { setOpen(false); });
  panel.querySelector('.rn-cancel').addEventListener('click', hideComposer);

  panel.querySelector('.rn-save').addEventListener('click', function () {
    var note = input.value.trim();
    if (!note || !pending) { input.focus(); return; }
    comments.push({
      id: 'c' + Date.now() + Math.random().toString(36).slice(2, 6),
      quote: pending.quote,
      section: pending.section,
      note: note,
      path: pending.path,
      url: pending.url,
      title: pending.title,
      done: false,
      createdAt: new Date().toISOString()
    });
    persist();
    hideComposer();
    render();
    say('Note saved');
  });

  input.addEventListener('keydown', function (event) {
    if (event.isComposing) return;
    if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      panel.querySelector('.rn-save').click();
      return;
    }
    if (event.key === 'Escape') hideComposer();
  });

  panel.querySelector('.rn-copy').addEventListener('click', copyPrompt);

  panel.querySelector('.rn-clear').addEventListener('click', function () {
    if (!comments.length) return;
    var removed = comments.length;
    comments = [];
    persist();
    render();
    say('Cleared ' + removed);
  });

  document.addEventListener('mouseup', onMouseUp, true);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !compose.hidden) hideComposer();
  }, true);
  window.addEventListener('scroll', function () { addBtn.style.display = 'none'; }, true);
  window.addEventListener('resize', function () { addBtn.style.display = 'none'; });

  if (api.storage && api.storage.onChanged) {
    api.storage.onChanged.addListener(function (changes, area) {
      if (area !== 'local' || !changes[KEY]) return;
      comments = changes[KEY].newValue || [];
      render();
    });
  }

  load();
})();
