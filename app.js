/* "مستكشف الحاسب الآلي" — every slide image IS the screen.
   Invisible hotspots sit exactly over the buttons drawn in the image. */
(function () {
  'use strict';

  var R = function (x, y, w, h) { return [x, y, w, h]; };

  /* ---------- shared navigation strips (measured per image) ---------- */
  var NAV_A = { /* lesson 1 + 2 : 1365x768 */
    next: R(0.6, 93.4, 10.6, 6.6), quiz: R(42.6, 93.4, 15.2, 6.6),
    home: R(57.9, 93.4, 18.4, 6.6), prev: R(76.4, 93.4, 19.2, 6.6)
  };

  var SLIDES = [
    { id: 'login', src: 'image-89bdd7de.jpg', w: 1376, h: 768, hs: [
      { r: R(33.0, 55.2, 34.0, 26.0), a: 'go:content' }
    ]},

    { id: 'content', src: 'image-91b4cb44.jpg', w: 1376, h: 768, hs: [
      { r: R(67.6, 18.8, 23.8, 30.0), a: 'go:l1' },
      { r: R(36.9, 18.8, 28.2, 30.0), a: 'go:l2' },
      { r: R(8.6, 18.8, 27.4, 30.0), a: 'go:l3' },
      { r: R(51.9, 51.3, 39.2, 31.8), a: 'go:l4' },
      { r: R(8.6, 51.3, 41.6, 33.3), a: 'go:l5' },
      { r: R(4.2, 83.6, 6.4, 12.0), a: 'go:login' }
    ]},

    { id: 'l1', src: 'image-f2352b71.jpg', w: 1365, h: 768, hs: [
      { r: NAV_A.next, a: 'go:l2' }, { r: NAV_A.quiz, a: 'go:q1' },
      { r: NAV_A.home, a: 'go:content' }, { r: NAV_A.prev, a: 'go:content' }
    ]},

    { id: 'l2', src: 'image-92766b89.jpg', w: 1365, h: 768, hs: [
      { r: NAV_A.next, a: 'go:l3' }, { r: NAV_A.quiz, a: 'go:q2' },
      { r: NAV_A.home, a: 'go:content' }, { r: NAV_A.prev, a: 'go:l1' }
    ]},

    { id: 'l3', src: 'image-4333bee3.jpg', w: 1000, h: 563, hs: [
      { r: R(25.4, 91.2, 10.4, 7.2), a: 'go:l4' },
      { r: R(37.6, 91.2, 21.8, 7.2), a: 'go:content' },
      { r: R(43.2, 84.0, 12.0, 7.0), a: 'go:q3' },
      { r: R(62.2, 91.2, 9.4, 7.2), a: 'go:l2' }
    ]},

    { id: 'l4', src: 'image-1ee4e31a.jpg', w: 1344, h: 756, hs: [
      { r: R(31.0, 91.0, 9.1, 6.6), a: 'go:l5' },
      { r: R(40.2, 91.0, 16.9, 6.6), a: 'go:content' },
      { r: R(42.0, 84.6, 12.1, 5.8), a: 'go:q4' },
      { r: R(59.2, 91.0, 8.2, 6.6), a: 'go:l3' }
    ]},

    { id: 'l5', src: 'image-00721d64.jpg', w: 1375, h: 768, hs: [
      { r: R(3.6, 89.4, 8.6, 7.6), a: 'go:content' },
      { r: R(26.9, 89.4, 21.4, 7.6), a: 'go:content' },
      { r: R(51.8, 89.4, 12.2, 7.6), a: 'go:q5' },
      { r: R(82.9, 89.4, 11.8, 7.6), a: 'go:l4' }
    ]},

    /* ===== quiz 1 — lesson 1 matching (1366x768) ===== */
    { id: 'q1', kind: 'match', src: 'image-26929b2c.jpg', w: 1376, h: 768,
      key: ['Keyboard', 'Monitor', 'CPU', 'Mouse'],
      tiles: [
        { key: 'Scanner',  label: 'Scanner',  r: R(6.4, 27.7, 33.4, 9.2) },
        { key: 'Keyboard', label: 'Keyboard', r: R(6.4, 41.4, 33.4, 9.2) },
        { key: 'CPU',      label: 'CPU',      r: R(6.4, 54.4, 33.4, 9.4) },
        { key: 'Mouse',    label: 'Mouse',    r: R(6.4, 67.7, 33.4, 9.4) },
        { key: 'Monitor',  label: 'Monitor',  r: R(6.4, 79.6, 33.4, 8.6), added: true }
      ],
      slots: [
        { r: R(44.3, 32.4, 46.2, 6.0) }, { r: R(44.3, 46.0, 46.2, 6.0) },
        { r: R(44.3, 59.4, 46.2, 6.0) }, { r: R(44.3, 72.7, 46.2, 6.0) }
      ],
      nav: { next: R(7.0, 91.5, 13.0, 7.0), check: R(23.2, 91.5, 13.2, 7.0),
             home: R(36.6, 91.5, 22.4, 7.0), prev: R(84.0, 91.5, 11.0, 7.0) },
      navA: { next: 'go:l2', check: 'check', home: 'go:content', prev: 'go:l1' } },

    /* ===== quiz 2 — lesson 2 true/false (1344x756) ===== */
    { id: 'q2', kind: 'tf', src: 'image-0333a08d.jpg', w: 1344, h: 756,
      key: [1, 0, 1, 1], rows: [34.7, 49.2, 63.8, 78.3],
      trueR: R(21.0, 0, 5.1, 6.7), falseR: R(11.9, 0, 5.6, 6.7),
      nav: { next: R(3.0, 91.2, 10.0, 5.9), check: R(41.5, 91.2, 15.5, 5.9),
             home: R(63.2, 91.2, 20.5, 5.9), prev: R(86.0, 91.2, 9.0, 5.9) },
      navA: { next: 'go:l3', check: 'check', home: 'go:content', prev: 'go:l2' } },

    /* ===== quiz 3 — lesson 3 true/false (1280x714) ===== */
    { id: 'q3', kind: 'tf', src: 'image-e551b959.jpg', w: 1280, h: 714,
      key: [1, 1, 0, 1], rows: [34.9, 48.2, 61.1, 74.1],
      trueR: R(20.9, 0, 5.3, 6.6), falseR: R(11.1, 0, 5.7, 6.6),
      nav: { next: R(7.0, 90.8, 10.0, 6.6), check: R(23.5, 90.8, 13.2, 6.6),
             home: R(37.8, 90.8, 19.7, 6.6), prev: R(83.0, 90.8, 10.0, 6.6) },
      navA: { next: 'go:l4', check: 'check', home: 'go:content', prev: 'go:l3' } },

    /* ===== quiz 4 — chapter 4 multiple choice (1280x714) ===== */
    { id: 'q4', kind: 'mcq', src: 'image-349cc001.jpg', w: 1280, h: 714,
      key: [0, 1],
      optR: [
        [R(49.2, 31.9, 39.6, 8.1), R(7.4, 31.9, 39.7, 8.1), R(49.2, 44.1, 39.6, 8.1), R(7.4, 44.1, 39.7, 8.1)],
        [R(49.2, 63.2, 39.6, 8.1), R(7.4, 63.2, 39.7, 8.1), R(49.2, 75.5, 39.6, 8.1), R(7.4, 75.5, 39.7, 8.1)]
      ],
      nav: { next: R(1.0, 87.8, 18.0, 7.2), check: R(56.2, 87.8, 24.4, 7.2),
             home: R(20.3, 87.8, 19.2, 7.2), prev: R(80.7, 87.8, 18.3, 7.2) },
      navA: { next: 'go:l5', check: 'check', home: 'go:content', prev: 'go:l4' } },

    /* ===== quiz 5 — lesson 5 matching (1374x768) ===== */
    { id: 'q5', kind: 'match', src: 'image-bea27ab6.jpg', w: 1374, h: 768,
      key: ['USB', 'SSD', 'SD', 'HDD'],
      tiles: [
        { key: 'HDD', label: 'HDD', r: R(71.8, 19.6, 10.6, 11.6) },
        { key: 'SD',  label: 'SD',  r: R(71.8, 33.9, 10.6, 11.6) },
        { key: 'SSD', label: 'SSD', r: R(71.8, 48.2, 10.6, 11.6) },
        { key: 'USB', label: 'USB', r: R(71.4, 62.6, 10.6, 11.6) }
      ],
      slots: [
        { r: R(50.7, 20.6, 10.8, 10.6) }, { r: R(50.7, 35.0, 10.8, 10.6) },
        { r: R(50.7, 49.3, 10.8, 10.6) }, { r: R(50.7, 63.6, 10.8, 10.6) }
      ],
      nav: { next: R(2.6, 89.8, 21.0, 6.6), check: R(40.6, 89.8, 16.6, 6.6),
             home: R(2.6, 89.8, 21.0, 6.6), prev: R(81.0, 89.8, 14.0, 6.6) },
      navA: { next: 'go:content', check: 'check', home: 'go:content', prev: 'go:l5' } },

    /* ===== chapter 1 test — true/false (1376x768) ===== */
    { id: 'ch1', kind: 'tf', src: 'image-9a00685c.jpg', w: 1376, h: 768,
      key: [1, 0, 1, 0], rows: [36.6, 49.4, 62.0, 74.8],
      trueR: R(20.7, 0, 5.3, 6.4), falseR: R(11.9, 0, 5.6, 6.4),
      nav: { next: R(7.0, 91.3, 10.0, 7.0), check: R(23.2, 91.3, 13.3, 7.0),
             home: R(36.7, 91.3, 22.3, 7.0), prev: R(84.0, 91.3, 11.0, 7.0) },
      navA: { next: 'go:content', check: 'check', home: 'go:content', prev: 'go:l5' } }
  ];

  var BY = {};
  SLIDES.forEach(function (s) { BY[s.id] = s; });

  var state = { cur: 'login', q: {} };
  function qstate(id) {
    if (!state.q[id]) state.q[id] = { sel: {}, pairs: {}, graded: false, ok: {} };
    return state.q[id];
  }

  /* ---------- sound: unlocked on the first tap, like the older app ---------- */
  var AC = null;
  function unlockAudio() {
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); }
      if (AC && AC.state === 'suspended') { AC.resume(); }
    } catch (e) {}
  }
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('touchstart', unlockAudio, { passive: true });
  document.addEventListener('click', unlockAudio, { passive: true });

  function beep(seq, type, vol) {
    if (!AC) { unlockAudio(); }
    if (!AC) return false;
    var t0 = AC.currentTime + 0.01;
    seq.forEach(function (n) {
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(n[0], t0 + n[2]);
      g.gain.setValueAtTime(0.0001, t0 + n[2]);
      g.gain.exponentialRampToValueAtTime(vol || 0.22, t0 + n[2] + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[2] + n[1]);
      o.connect(g); g.connect(AC.destination);
      o.start(t0 + n[2]); o.stop(t0 + n[2] + n[1] + 0.03);
    });
    return true;
  }
  function playRight() { return beep([[784, 0.12, 0], [1046, 0.18, 0.11]], 'sine', 0.25); }
  function playWrong() { return beep([[196, 0.18, 0], [147, 0.26, 0.13]], 'triangle', 0.22); }

  var elImg = document.getElementById('slide');
  var elFrame = document.getElementById('frame');
  var elHot = document.getElementById('hot');
  var elMarks = document.getElementById('marks');

  function layout(s) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var sc = Math.min(vw / s.w, vh / s.h);
    var w = Math.round(s.w * sc), h = Math.round(s.h * sc);
    elFrame.style.width = w + 'px';
    elFrame.style.height = h + 'px';
    elFrame.style.left = Math.round((vw - w) / 2) + 'px';
    elFrame.style.top = Math.round((vh - h) / 2) + 'px';
    elFrame.style.setProperty('--fw', w + 'px');
    document.getElementById('rotate').style.display = (vw < vh && sc * s.w < vw * 0.92) ? 'block' : 'none';
  }

  function rect(r, cls, txt, extra) {
    var d = document.createElement('div');
    d.className = cls;
    d.style.left = r[0] + '%'; d.style.top = r[1] + '%';
    d.style.width = r[2] + '%'; d.style.height = r[3] + '%';
    if (txt) d.textContent = txt;
    if (extra) d.style.cssText += extra;
    return d;
  }

  function badge(r, good) {
    var d = document.createElement('div');
    d.className = 'badge ' + (good ? 'okb' : 'badb');
    d.textContent = good ? '\u2713' : '\u2715';
    d.style.left = (r[0] + r[2] - 1.4) + '%';
    d.style.top = (r[1] - 1.6) + '%';
    return d;
  }

  function hotspot(r, act) {
    var d = rect(r, 'hot');
    d.addEventListener('click', function (e) { e.preventDefault(); act(); });
    return d;
  }

  function go(id) {
    if (!BY[id]) return;
    state.cur = id;
    render();
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  }

  function render() {
    var s = BY[state.cur];
    elImg.src = s.src;
    elImg.alt = '';
    layout(s);
    elHot.innerHTML = ''; elMarks.innerHTML = '';

    (s.hs || []).forEach(function (h) {
      elHot.appendChild(hotspot(h.r, function () {
        if (h.a.indexOf('go:') === 0) go(h.a.slice(3));
      }));
    });

    if (s.kind === 'tf') {
      var st = qstate(s.id);
      s.rows.forEach(function (y, i) {
        var t = [s.trueR[0], y, s.trueR[2], s.trueR[3]];
        var f = [s.falseR[0], y, s.falseR[2], s.falseR[3]];
        elHot.appendChild(hotspot(t, function () { st.sel[i] = 1; st.graded = false; render(); }));
        elHot.appendChild(hotspot(f, function () { st.sel[i] = 0; st.graded = false; render(); }));
        if (i in st.sel) {
          var v = st.sel[i];
          var rr = v ? t : f;
          if (!st.graded) elMarks.appendChild(rect(rr, 'sel'));
          else {
            var good = (v === s.key[i]);
            elMarks.appendChild(rect(rr, good ? 'ok' : 'bad'));
            elMarks.appendChild(badge(rr, good));
            if (!good) elMarks.appendChild(rect(v ? f : t, 'ok'));
          }
        }
      });
    }

    if (s.kind === 'mcq') {
      var sm = qstate(s.id);
      s.optR.forEach(function (row, qi) {
        row.forEach(function (r, oi) {
          elHot.appendChild(hotspot(r, function () { sm.sel[qi] = oi; sm.graded = false; render(); }));
          if (sm.sel[qi] === oi) {
            if (!sm.graded) elMarks.appendChild(rect(r, 'sel'));
            else {
              var g = (oi === s.key[qi]);
              elMarks.appendChild(rect(r, g ? 'ok' : 'bad'));
              elMarks.appendChild(badge(r, g));
            }
          }
          if (sm.graded && oi === s.key[qi] && sm.sel[qi] !== oi) elMarks.appendChild(rect(r, 'ok'));
        });
      });
    }

    if (s.kind === 'match') {
      var sp = qstate(s.id);
      var pending = null;
      s.slots.forEach(function (slot, i) {
        var d = hotspot(slot.r, function () {
          if (sp.graded) return;
          sp.pending = (sp.pending === i ? null : i);
          render();
        });
        d.setAttribute('data-slot', i);
        elHot.appendChild(d);
        if (sp.pending === i && !sp.graded) elMarks.appendChild(rect(slot.r, 'sel'));
        if (sp.pairs[i]) {
          var lab = '';
          s.tiles.forEach(function (t) { if (t.key === sp.pairs[i]) lab = t.label; });
          var cls = 'chip';
          if (sp.graded) cls += (sp.pairs[i] === s.key[i]) ? ' chipok' : ' chipbad';
          var c = rect(slot.r, cls, lab);
          elMarks.appendChild(c);
          if (sp.graded && sp.pairs[i] !== s.key[i]) {
            elMarks.appendChild(badge(slot.r, false));
          }
        }
      });
      s.tiles.forEach(function (t) {
        if (t.added) {
          var vt = rect(t.r, 'addedtile', '\u0627\u0644\u0634\u0627\u0634\u0629 (Monitor)');
          elMarks.appendChild(vt);
        }
        elHot.appendChild(hotspot(t.r, function () {
          if (sp.graded) return;
          if (sp.pending === null || sp.pending === undefined) return;
          sp.pairs[sp.pending] = t.key;
          sp.pending = null;
          render();
        }));
      });
    }

    if (s.id === 'login') {
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.id = 'nameIn';
      inp.setAttribute('autocomplete', 'off');
      inp.setAttribute('spellcheck', 'false');
      inp.setAttribute('aria-label', '\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645');
      inp.className = 'namein';
      inp.style.left = '33.0%'; inp.style.top = '39.6%';
      inp.style.width = '34.0%'; inp.style.height = '11.4%';
      inp.value = state.name || '';
      inp.addEventListener('input', function () { state.name = inp.value; inp.classList.toggle('has', !!inp.value); });
      if (inp.value) inp.classList.add('has');
      elHot.appendChild(inp);
    }

    if (s.id === 'content') {
      var cb = document.createElement('button');
      cb.type = 'button';
      cb.className = 'addbtn';
      cb.textContent = '\u0627\u062e\u062a\u0628\u0627\u0631 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0623\u0648\u0644';
      cb.style.left = '62%'; cb.style.top = '86.2%';
      cb.style.width = '28%'; cb.style.height = '7.6%';
      cb.addEventListener('click', function (e) { e.preventDefault(); go('ch1'); });
      elHot.appendChild(cb);
    }

    if (s.nav) {
      var n = s.nav, a = s.navA;
      elHot.appendChild(hotspot(n.next, function () { if (a.next.indexOf('go:') === 0) go(a.next.slice(3)); }));
      elHot.appendChild(hotspot(n.home, function () { if (a.home.indexOf('go:') === 0) go(a.home.slice(3)); }));
      elHot.appendChild(hotspot(n.prev, function () { if (a.prev.indexOf('go:') === 0) go(a.prev.slice(3)); }));
      elHot.appendChild(hotspot(n.check, function () { grade(s); }));
    }
  }

  function grade(s) {
    var st = qstate(s.id);
    if (s.kind === 'tf') {
      var all = true;
      s.rows.forEach(function (_, i) { if (!(i in st.sel)) all = false; });
      st.graded = true;
    } else if (s.kind === 'mcq') {
      st.graded = true;
    } else if (s.kind === 'match') {
      st.graded = true;
      st.pending = null;
    }
    var allRight = true;
    if (s.kind === 'tf') {
      s.rows.forEach(function (_, i) { if (st.sel[i] !== s.key[i]) allRight = false; });
    } else if (s.kind === 'mcq') {
      s.key.forEach(function (k, i) { if (st.sel[i] !== k) allRight = false; });
    } else if (s.kind === 'match') {
      s.slots.forEach(function (_, i) { if (st.pairs[i] !== s.key[i]) allRight = false; });
    }
    render();
    if (allRight) playRight(); else playWrong();
  }

  window.addEventListener('resize', function () { layout(BY[state.cur]); });
  window.addEventListener('orientationchange', function () {
    setTimeout(function () { layout(BY[state.cur]); }, 120);
  });

  var h = (location.hash || '').replace('#', '');
  state.cur = BY[h] ? h : 'login';
  render();
})();
