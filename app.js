/* ============================================================
   Vibe Coding, field guide
   Vanilla JS. No build step, no dependencies, no network.
   ============================================================ */
(function () {
  'use strict';

  /* ── tiny DOM helper ─────────────────────────────────────── */
  function el(tag, props, html) {
    var node = document.createElement(tag);
    if (props) {
      for (var k in props) {
        if (k === 'class') node.className = props[k];
        else if (k === 'text') node.textContent = props[k];
        else if (k === 'html') node.innerHTML = props[k];
        else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), props[k]);
        else node.setAttribute(k, props[k]);
      }
    }
    if (html != null) node.innerHTML = html;
    return node;
  }
  function fmt(n) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* ── ring ticks ──────────────────────────────────────────── */
  (function ticks() {
    var g = document.getElementById('ringTicks');
    if (!g) return;
    var cx = 280, cy = 280, frag = document.createDocumentFragment();
    for (var i = 0; i < 72; i++) {
      var a = (i / 72) * Math.PI * 2 - Math.PI / 2;
      var major = i % 6 === 0;
      var r1 = major ? 220 : 226, r2 = 232;
      var l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', (cx + Math.cos(a) * r1).toFixed(2));
      l.setAttribute('y1', (cy + Math.sin(a) * r1).toFixed(2));
      l.setAttribute('x2', (cx + Math.cos(a) * r2).toFixed(2));
      l.setAttribute('y2', (cy + Math.sin(a) * r2).toFixed(2));
      l.setAttribute('stroke', 'currentColor');
      l.setAttribute('stroke-width', '1');
      l.setAttribute('opacity', major ? '0.22' : '0.09');
      frag.appendChild(l);
    }
    g.appendChild(frag);
  })();

  /* ── scroll progress + active nav ────────────────────────── */
  (function scrollUI() {
    var bar = document.querySelector('.scroll-progress i');
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
      if (bar) bar.style.width = p.toFixed(2) + '%';

      var y = h.scrollTop + 140;
      var current = -1;
      targets.forEach(function (t, i) {
        if (t && t.offsetTop <= y) current = i;
      });
      links.forEach(function (a, i) {
        a.style.color = i === current ? 'var(--ink)' : '';
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  })();

  /* ── reveal on scroll ────────────────────────────────────── */
  (function reveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  })();

  /* ── rules checklist ─────────────────────────────────────── */
  (function rules() {
    var list = document.getElementById('rules');
    var foot = document.getElementById('rulesFoot');
    if (!list || !foot) return;
    var boxes = Array.prototype.slice.call(list.querySelectorAll('input[type="checkbox"]'));
    function update() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      foot.textContent = n + ' of ' + boxes.length + ' ticked' + (n === boxes.length ? ', now go and break something' : '');
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    update();
  })();

  /* ════════════════════════════════════════════════════════════
     THE DEMO
     Four small apps, each with one planted fault. The apps are
     real; the build log around them is a scripted replay so the
     page runs offline with no model behind it.
     ════════════════════════════════════════════════════════════ */

  var preview = document.getElementById('preview');
  var gate = document.getElementById('gate');
  var trace = document.getElementById('trace');
  var traceCount = document.getElementById('traceCount');
  var chromeUrl = document.getElementById('chromeUrl');
  var chromeStatus = document.getElementById('chromeStatus');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));

  var state = { app: null, phase: 'idle', timers: [], cleanup: null, run: 0 };

  var beatEls = Array.prototype.slice.call(document.querySelectorAll('#beatTrack li'));
  function setBeats(n, mode) {
    beatEls.forEach(function (li) {
      var b = parseInt(li.getAttribute('data-b'), 10);
      li.className = b < n ? 'done' : (b === n ? (mode || 'on') : '');
    });
  }

  function clearTimers() {
    state.timers.forEach(function (t) { clearTimeout(t); });
    state.timers = [];
  }
  function later(fn, ms) { state.timers.push(setTimeout(fn, ms)); }

  function unmount() {
    if (state.cleanup) { try { state.cleanup(); } catch (e) {} state.cleanup = null; }
    preview.innerHTML = '';
    preview.classList.remove('is-built');
  }

  /* ── the four builds ─────────────────────────────────────── */
  var APPS = {

    tip: {
      name: 'A tip calculator',
      slug: 'tip-calculator',
      intent: 'read the request → bill, rate, tip, total',
      plan: 'one file · markup, styles, logic',
      code: '<span class="k">const</span> rate = <span class="n">0.15</span>;   <span class="c">// tip %</span>\n<span class="k">const</span> tip = bill * rate;\n<span class="k">const</span> total = bill + tip;',
      hint: 'Set the bill to 100, then tap 25%.',
      note: 'The tip ignores the selected percentage, it is always 15%. Use the rate from the button.',
      bad: 'Shipped. The button says 25%; the maths still says 15%. The interface was wired, the value was left hard-coded, and nothing on screen admits it. One tap would have.',
      good: 'Caught before it shipped. The note named the failure and the fix, and the model did the rest in one pass.',
      mount: function (root, fixed) {
        var rate = 15;
        var app = el('div', { class: 'app' });
        app.appendChild(el('h4', { text: 'Tip calculator' }));
        app.appendChild(el('p', { class: 'app-sub', text: 'Split the bill without the arithmetic.' }));

        var field = el('div', { class: 'field' });
        field.appendChild(el('label', { text: 'Bill amount' }));
        var input = el('input', { type: 'number', value: '47.80', step: '0.01', min: '0', 'aria-label': 'Bill amount' });
        field.appendChild(input);
        app.appendChild(field);

        var pcts = el('div', { class: 'pcts' });
        var buttons = [];
        [10, 15, 20, 25].forEach(function (p) {
          var b = el('button', { class: 'pct' + (p === 15 ? ' is-on' : ''), type: 'button', text: p + '%' });
          b.addEventListener('click', function () {
            rate = p;
            buttons.forEach(function (o) { o.classList.toggle('is-on', o === b); });
            render();
          });
          buttons.push(b);
          pcts.appendChild(b);
        });
        app.appendChild(pcts);

        var out1 = el('div', { class: 'out' }, '<span>Tip</span><strong data-tip>$0.00</strong>');
        var out2 = el('div', { class: 'out' }, '<span>Total</span><strong class="big" data-total>$0.00</strong>');
        app.appendChild(out1);
        app.appendChild(out2);

        function render() {
          var bill = parseFloat(input.value) || 0;
          var used = fixed ? rate / 100 : 0.15;
          var tip = bill * used;
          out1.querySelector('[data-tip]').textContent = '$' + fmt(tip);
          out2.querySelector('[data-total]').textContent = '$' + fmt(bill + tip);
        }
        input.addEventListener('input', render);
        render();
        root.appendChild(app);
      }
    },

    timer: {
      name: 'A countdown timer',
      slug: 'countdown',
      intent: 'read the request → minutes in, clock out',
      plan: 'one file · state, interval, display',
      code: '<span class="k">let</span> left = <span class="n">60</span>;      <span class="c">// seconds</span>\n<span class="k">setInterval</span>(() =&gt; left--, <span class="n">1000</span>);\ntick.textContent = fmt(left);',
      hint: 'Set it to 3 minutes and press start.',
      note: 'The start button ignores the minutes field, it always counts down from 60 seconds.',
      bad: 'Shipped. It ignores the minutes field and always runs sixty seconds. The screen looked right because sixty was the default. The one value you never tested..',
      good: 'Caught before it shipped. A default value hiding a broken input is the most common fault in generated code, and the cheapest to find.',
      mount: function (root, fixed) {
        var left = 60, handle = null;
        var app = el('div', { class: 'app' });
        app.appendChild(el('h4', { text: 'Countdown' }));
        app.appendChild(el('p', { class: 'app-sub', text: 'Set it, start it, stop it.' }));

        var field = el('div', { class: 'field' });
        field.appendChild(el('label', { text: 'Minutes' }));
        var input = el('input', { type: 'number', value: '1', min: '1', max: '99', 'aria-label': 'Minutes' });
        field.appendChild(input);
        app.appendChild(field);

        var clock = el('div', { class: 'clock', text: '01:00' });
        app.appendChild(clock);

        var row = el('div', { class: 'row2' });
        var start = el('button', { class: 'app-btn', type: 'button', text: 'Start' });
        var reset = el('button', { class: 'app-btn alt', type: 'button', text: 'Reset' });
        row.appendChild(start); row.appendChild(reset);
        app.appendChild(row);

        function draw() {
          var m = Math.floor(Math.max(left, 0) / 60);
          var s = Math.max(left, 0) % 60;
          clock.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
        }
        function stop() { if (handle) { clearInterval(handle); handle = null; } start.textContent = 'Start'; }

        start.addEventListener('click', function () {
          if (handle) { stop(); return; }
          if (left <= 0) {
            left = fixed ? (parseInt(input.value, 10) || 1) * 60 : 60;
          } else {
            left = fixed ? (parseInt(input.value, 10) || 1) * 60 : 60;
          }
          draw();
          start.textContent = 'Pause';
          handle = setInterval(function () {
            left--;
            draw();
            if (left <= 0) stop();
          }, 1000);
        });
        reset.addEventListener('click', function () {
          stop();
          left = fixed ? (parseInt(input.value, 10) || 1) * 60 : 60;
          draw();
        });

        draw();
        root.appendChild(app);
        return stop;
      }
    },

    palette: {
      name: 'A colour palette',
      slug: 'palette',
      intent: 'read the request → five colours, hex codes',
      plan: 'one file · generator, swatches, labels',
      code: '<span class="k">function</span> shuffle() {\n  hues = hues.<span class="k">map</span>(randomHue);\n  paint();\n}',
      hint: 'Press shuffle twice and watch the first swatch.',
      note: 'Shuffle leaves the first swatch fixed. Regenerate all five.',
      bad: 'Shipped. The first swatch never changes. Nothing errors, nothing looks broken. One colour just quietly stops responding, and the palette gets stale.',
      good: 'Caught before it shipped. Nothing crashed, so no error message would ever have surfaced this. Only looking did.',
      mount: function (root, fixed) {
        var hues = [];
        for (var i = 0; i < 5; i++) hues.push(Math.floor(Math.random() * 360));

        var app = el('div', { class: 'app' });
        app.appendChild(el('h4', { text: 'Palette' }));
        app.appendChild(el('p', { class: 'app-sub', text: 'Five colours, ready to copy.' }));

        var grid = el('div', { class: 'swatches' });
        var swatches = [];
        for (var j = 0; j < 5; j++) {
          var sw = el('button', { class: 'sw', type: 'button', 'aria-label': 'Copy colour' });
          sw.appendChild(el('span', { text: '' }));
          swatches.push(sw);
          grid.appendChild(sw);
        }
        app.appendChild(grid);

        var note = el('div', { class: 'copied', text: '' });
        app.appendChild(note);

        var btn = el('button', { class: 'app-btn', type: 'button', text: 'Shuffle' });
        app.appendChild(btn);

        function hslToHex(h) {
          var sat = 0.62, lig = 0.52;
          var a = sat * Math.min(lig, 1 - lig);
          function f(n) {
            var k = (n + h / 30) % 12;
            var c = lig - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)));
            return Math.round(255 * c).toString(16).padStart(2, '0');
          }
          return '#' + f(0) + f(8) + f(4);
        }
        function paint() {
          swatches.forEach(function (sw, idx) {
            var h = hues[idx];
            var col = hslToHex(h);
            sw.style.background = col;
            sw.querySelector('span').textContent = col;
            sw.style.color = (h > 40 && h < 190) ? '#14131A' : '#FFFFFF';
            sw.dataset.col = col;
          });
        }
        swatches.forEach(function (sw) {
          sw.addEventListener('click', function () {
            note.textContent = sw.dataset.col + ' copied';
            if (navigator.clipboard) { try { navigator.clipboard.writeText(sw.dataset.col); } catch (e) {} }
            setTimeout(function () { note.textContent = ''; }, 1400);
          });
        });
        btn.addEventListener('click', function () {
          for (var k = 0; k < 5; k++) {
            if (!fixed && k === 0) continue;
            hues[k] = Math.floor(Math.random() * 360);
          }
          paint();
        });

        paint();
        root.appendChild(app);
      }
    },

    habits: {
      name: 'A habit tracker',
      slug: 'habit-tracker',
      intent: 'read the request → list, ticks, daily count',
      plan: 'one file · items, state, counter',
      code: '<span class="k">const</span> done = items.<span class="k">filter</span>(isDone);\ncount.textContent = done.length + <span class="s">\' done\'</span>;',
      hint: 'Add two habits, then tick one.',
      note: 'The counter never updates when I tick a habit. It should show how many are done.',
      bad: 'Shipped. The counter stays at zero however many you tick. The list state is right; the one number you would show someone is wrong.',
      good: 'Caught before it shipped. The fix was one line, but only because the note pointed at the exact line.',
      mount: function (root, fixed) {
        var items = [
          { text: 'Read 20 pages', done: false },
          { text: 'Walk 5,000 steps', done: false }
        ];
        var app = el('div', { class: 'app' });
        app.appendChild(el('h4', { text: 'Today' }));
        app.appendChild(el('p', { class: 'app-sub', text: 'Three things, kept small.' }));

        var add = el('div', { class: 'habit-add' });
        var input = el('input', { type: 'text', placeholder: 'Add a habit', 'aria-label': 'Add a habit' });
        var addBtn = el('button', { type: 'button', text: 'Add' });
        add.appendChild(input); add.appendChild(addBtn);
        app.appendChild(add);

        var list = el('ul', { class: 'habits' });
        var count = el('div', { class: 'count' });
        app.appendChild(list);
        app.appendChild(count);

        function draw() {
          list.innerHTML = '';
          items.forEach(function (it, idx) {
            var li = el('li', { class: it.done ? 'done' : '' });
            var b = el('button', { type: 'button', 'aria-label': 'Toggle ' + it.text });
            b.addEventListener('click', function () {
              it.done = !it.done;
              draw();
            });
            li.appendChild(b);
            li.appendChild(el('span', { text: it.text }));
            list.appendChild(li);
          });
          var n = items.filter(function (i) { return i.done; }).length;
          count.textContent = (fixed ? n : 0) + ' of ' + items.length + ' done';
        }
        addBtn.addEventListener('click', function () {
          var v = input.value.trim();
          if (!v) return;
          items.push({ text: v, done: false });
          input.value = '';
          draw();
        });
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') addBtn.click(); });

        draw();
        root.appendChild(app);
      }
    }
  };

  /* ── trace helpers ───────────────────────────────────────── */
  function pushTrace(tag, cls, body, opts) {
    opts = opts || {};
    var li = el('li', { class: cls });
    li.appendChild(el('span', { class: 't-tag', text: tag }));
    var b = el('span', { class: 't-body', html: body });
    if (opts.code) {
      var pre = el('span', { class: 't-code' });
      pre.innerHTML = opts.code;
      b.appendChild(pre);
    }
    if (opts.note) b.appendChild(el('span', { class: 't-note', text: opts.note }));
    li.appendChild(b);
    trace.appendChild(li);
    return li;
  }
  function setCount(t) { traceCount.textContent = t; }
  function setStatus(t) { chromeStatus.textContent = t; }

  function setGate(html) {
    gate.innerHTML = '';
    gate.hidden = false;
    gate.appendChild(html);
  }
  function hideGate() { gate.hidden = true; gate.innerHTML = ''; }

  /* ── the flow ────────────────────────────────────────────── */
  function build(key) {
    var app = APPS[key];
    if (!app) return;
    state.app = key;
    state.phase = 'building';
    clearTimers();
    unmount();
    hideGate();

    chips.forEach(function (c) { c.classList.toggle('is-active', c.dataset.app === key); });
    chromeUrl.textContent = 'preview / ' + app.slug;
    setStatus('building…');
    setCount('running');
    trace.innerHTML = '';
    setBeats(1);

    preview.appendChild(el('div', { class: 'preview-empty' },
      '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4"/></svg><p>Building…</p>'));

    later(function () {
      pushTrace('intent', 't-human', app.intent);
    }, 180);
    later(function () {
      pushTrace('plan', 't-model', app.plan);
      setBeats(2);
    }, 620);
    later(function () {
      pushTrace('write', 't-model', 'wrote the app', { code: app.code });
    }, 1050);
    later(function () {
      pushTrace('run', 't-model', 'opened · no console errors');
      setBeats(3);
      setStatus('live');
      preview.innerHTML = '';
      preview.classList.add('is-built');
      if (state.cleanup) { try { state.cleanup(); } catch (e) {} }
      state.cleanup = app.mount(preview, false) || null;
    }, 1600);
    later(function () {
      state.phase = 'review';
      pushTrace('inspect', 't-human', 'your turn');
      setBeats(4);
      setCount('waiting on you');
      setStatus('live · unverified');
      showGate();
    }, 2050);
  }

  function showGate() {
    var app = APPS[state.app];
    var wrap = el('div', { class: 'gate-inner' });
    var hint = el('div', { class: 'gate-hint' });
    hint.appendChild(el('span', { class: 'mono', text: 'Beat 04 · inspect' }));
    hint.appendChild(el('p', { text: app.hint }));
    var actions = el('div', { class: 'gate-actions' });
    var ship = el('button', { class: 'gate-btn warn', type: 'button', text: 'Looks right, ship it' });
    var send = el('button', { class: 'gate-btn primary', type: 'button', text: "Something's off, send back" });
    ship.addEventListener('click', function () { shipIt(false); });
    send.addEventListener('click', function () { shipIt(true); });
    actions.appendChild(ship); actions.appendChild(send);
    wrap.appendChild(hint); wrap.appendChild(actions);
    setGate(wrap);
  }

  function shipIt(caught) {
    var app = APPS[state.app];
    var key = state.app;
    state.phase = caught ? 'fixing' : 'shipped';
    hideGate();

    if (!caught) {
      setStatus('live · fault intact');
      setCount('shipped');
      setBeats(4, 'alert');
      pushTrace('ship', 't-bad', 'shipped without inspecting', { note: 'the fault went with it' });
      later(function () {
        pushTrace('fault', 't-bad', app.bad);
        stamp('bad', 'bug shipped');
      }, 420);
      later(function () {
        setGate(resultBanner('bad', 'Shipped with the fault', app.bad, 'Run it again', function () { build(key); }));
      }, 620);
      return;
    }

    setStatus('patching…');
    setCount('sent back');
    pushTrace('note', 't-human', '“' + app.note + '”');
    setBeats(4, 'done');
    later(function () {
      pushTrace('fix', 't-fix', 'patched', { note: 'one change, re-ran it' });
      setBeats(5);
    }, 700);
    later(function () {
      unmount();
      preview.classList.add('is-built');
      state.cleanup = app.mount(preview, true) || null;
      var a = preview.querySelector('.app');
      if (a) { a.classList.add('is-fixing'); }
      setStatus('live · clean');
      setCount('shipped clean');
      stamp('good', 'fixed');
    }, 1250);
    later(function () {
      pushTrace('ship', 't-human', 'shipped after inspecting', { note: 'this is the loop working' });
      setGate(resultBanner('good', 'Caught before shipping', app.good, 'Try another build', function () { build(pickOther()); }));
    }, 1900);
  }

  function resultBanner(kind, badge, text, btnLabel, onClick) {
    var wrap = el('div', { class: 'result ' + kind });
    wrap.appendChild(el('span', { class: 'result-badge', text: badge }));
    wrap.appendChild(el('p', { text: text }));
    var b = el('button', { class: 'gate-btn', type: 'button', text: btnLabel });
    b.addEventListener('click', onClick);
    wrap.appendChild(b);
    return wrap;
  }

  function stamp(kind, text) {
    var old = preview.querySelector('.stamp');
    if (old) old.remove();
    preview.appendChild(el('div', { class: 'stamp ' + kind, text: text }));
  }

  function pickOther() {
    var keys = Object.keys(APPS);
    var i = keys.indexOf(state.app);
    return keys[(i + 1) % keys.length];
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () { build(c.dataset.app); });
  });

  /* let the section auto-build once it is clearly in view, so the
     demo is never a dead box when someone scrolls to it */
  (function autoBuild() {
    var demo = document.getElementById('demo');
    if (!demo || !('IntersectionObserver' in window)) return;
    var done = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && !done && state.phase === 'idle') {
          done = true;
          io.disconnect();
          setTimeout(function () {
            if (state.phase === 'idle') build('tip');
          }, 500);
        }
      });
    }, { threshold: 0.45 });
    io.observe(demo);
  })();
})();
