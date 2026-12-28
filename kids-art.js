/* العربية بذكاء — مكتبة رسوم الأطفال: صور SVG مرسومة، تميمة متحركة، احتفال.
   Kids art library: hand-drawn SVG illustrations, mascot and celebration. */
(function () {
  'use strict';
  var INK = '#4a3728';
  var C = {
    coral: '#ff8a65', sun: '#ffd54f', mint: '#7ed6a5', sky: '#64b5f6', grape: '#b39ddb',
    pink: '#f48fb1', cream: '#fff3e0', leaf: '#9ccc65', peach: '#ffcc80', red: '#ef5350',
    brown: '#a1887f', white: '#ffffff', teal: '#4db6ac', orange: '#ffa726', grey: '#90a4ae',
    gold: '#ffca28', deep: '#5c6bc0', lime: '#c5e1a5', rose: '#f06292', sand: '#ffe0b2'
  };
  var BG = ['#fff4d6', '#e4f6ff', '#eaf8e4', '#fde8f1', '#efe9ff', '#ffeadf', '#e6f7f4'];
  var A = {};

  function h(str) { var x = 0, i; for (i = 0; i < str.length; i++) x = (x * 31 + str.charCodeAt(i)) % 9973; return x; }
  function st(w) { return 'stroke="' + INK + '" stroke-width="' + (w || 2.6) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function face(cx, cy, s, mood) {
    s = s || 10;
    var eye = '<circle cx="' + (cx - s * 0.34) + '" cy="' + (cy - s * 0.12) + '" r="' + (s * 0.13) + '" fill="' + INK + '"/>'
      + '<circle cx="' + (cx + s * 0.34) + '" cy="' + (cy - s * 0.12) + '" r="' + (s * 0.13) + '" fill="' + INK + '"/>';
    var smile;
    if (mood === 'sad') smile = '<path d="M' + (cx - s * 0.3) + ' ' + (cy + s * 0.45) + ' Q' + cx + ' ' + (cy + s * 0.2) + ' ' + (cx + s * 0.3) + ' ' + (cy + s * 0.45) + '" fill="none" ' + st(s * 0.12) + '/>';
    else if (mood === 'open') smile = '<ellipse cx="' + cx + '" cy="' + (cy + s * 0.36) + '" rx="' + (s * 0.26) + '" ry="' + (s * 0.2) + '" fill="' + INK + '"/>';
    else smile = '<path d="M' + (cx - s * 0.3) + ' ' + (cy + s * 0.26) + ' Q' + cx + ' ' + (cy + s * 0.52) + ' ' + (cx + s * 0.3) + ' ' + (cy + s * 0.26) + '" fill="none" ' + st(s * 0.12) + '/>';
    return eye + smile;
  }
  function blush(cx, cy, s) {
    return '<circle cx="' + (cx - s * 0.62) + '" cy="' + (cy + s * 0.2) + '" r="' + (s * 0.18) + '" fill="#ffb3a7" opacity=".7"/>'
      + '<circle cx="' + (cx + s * 0.62) + '" cy="' + (cy + s * 0.2) + '" r="' + (s * 0.18) + '" fill="#ffb3a7" opacity=".7"/>';
  }
  function rays(cx, cy, r1, r2, n, col) {
    var out = '', i, a;
    for (i = 0; i < n; i++) {
      a = (Math.PI * 2 / n) * i;
      out += '<line x1="' + (cx + Math.cos(a) * r1) + '" y1="' + (cy + Math.sin(a) * r1) + '" x2="' + (cx + Math.cos(a) * r2) + '" y2="' + (cy + Math.sin(a) * r2) + '" ' + st(3.2) + ' stroke="' + (col || C.sun) + '"/>';
    }
    return out;
  }
  function star(cx, cy, r, fill) {
    var p = '', i, a, rr;
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + Math.PI / 5 * i; rr = i % 2 ? r * 0.45 : r;
      p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
    }
    return '<path d="' + p + 'Z" fill="' + (fill || C.sun) + '" ' + st(2.2) + '/>';
  }
  function eyeDot(cx, cy, s, mood) { return face(cx, cy, s, mood); }

  /* ---------- الحيوانات ---------- */
  A.cat = function () {
    return '<path d="M72 70 q14 -4 12 -18" fill="none" ' + st(4) + ' stroke="' + C.orange + '"/>'
      + '<ellipse cx="50" cy="70" rx="24" ry="18" fill="' + C.orange + '" ' + st() + '/>'
      + '<path d="M30 34 l-2 -14 14 7Z" fill="' + C.orange + '" ' + st() + '/>'
      + '<path d="M70 34 l2 -14 -14 7Z" fill="' + C.orange + '" ' + st() + '/>'
      + '<circle cx="50" cy="42" r="19" fill="' + C.peach + '" ' + st() + '/>'
      + '<path d="M40 30 l3 -9 6 5" fill="#fff"/>'
      + face(50, 40, 11) + blush(50, 42, 13)
      + '<path d="M46 46 h8 l-4 5Z" fill="' + C.rose + '" ' + st(1.6) + '/>'
      + '<path d="M26 42 h-9 M26 48 h-9 M74 42 h9 M74 48 h9" ' + st(1.8) + '/>';
  };
  A.dog = function () {
    return '<ellipse cx="50" cy="72" rx="22" ry="16" fill="' + C.brown + '" ' + st() + '/>'
      + '<path d="M70 62 q12 -8 6 -18" fill="none" ' + st(4) + ' stroke="' + C.brown + '"/>'
      + '<circle cx="50" cy="42" r="19" fill="#c8a98f" ' + st() + '/>'
      + '<ellipse cx="31" cy="44" rx="7" ry="13" fill="' + C.brown + '" ' + st() + '/>'
      + '<ellipse cx="69" cy="44" rx="7" ry="13" fill="' + C.brown + '" ' + st() + '/>'
      + face(50, 40, 11)
      + '<ellipse cx="50" cy="50" rx="6" ry="4.5" fill="' + INK + '/>'
      + '<path d="M50 55 v4 M50 59 q-5 4 -8 0 M50 59 q5 4 8 0" ' + st(1.8) + '/>';
  };
  A.lion = function () {
    var m = '', i, a;
    for (i = 0; i < 12; i++) { a = Math.PI * 2 / 12 * i; m += '<circle cx="' + (50 + Math.cos(a) * 24) + '" cy="' + (42 + Math.sin(a) * 24) + '" r="8" fill="' + C.orange + '" ' + st(1.8) + '/>'; }
    return '<ellipse cx="50" cy="78" rx="20" ry="12" fill="' + C.gold + '" ' + st() + '/>' + m
      + '<circle cx="50" cy="42" r="21" fill="' + C.sun + '" ' + st() + '/>'
      + face(50, 40, 11) + '<ellipse cx="50" cy="50" rx="5" ry="4" fill="' + C.rose + '" ' + st(1.6) + '/>';
  };
  A.elephant = function () {
    return '<ellipse cx="52" cy="70" rx="24" ry="20" fill="' + C.grey + '" ' + st() + '/>'
      + '<circle cx="44" cy="40" r="19" fill="#b0bec5" ' + st() + '/>'
      + '<ellipse cx="26" cy="44" rx="11" ry="15" fill="#b0bec5" ' + st() + '/>'
      + '<path d="M60 50 q10 4 8 16 q-1 8 -8 8" fill="none" ' + st(6) + ' stroke="' + C.grey + '"/>'
      + face(46, 38, 10)
      + '<path d="M30 74 v10 M44 76 v10 M58 76 v10 M70 74 v10" ' + st(4) + '/>';
  };
  A.rabbit = function () {
    return '<ellipse cx="50" cy="70" rx="21" ry="18" fill="#fff" ' + st() + '/>'
      + '<ellipse cx="42" cy="26" rx="7" ry="18" fill="#fff" ' + st() + '/>'
      + '<ellipse cx="58" cy="26" rx="7" ry="18" fill="#fff" ' + st() + '/>'
      + '<ellipse cx="42" cy="26" rx="3" ry="12" fill="' + C.pink + '"/>'
      + '<ellipse cx="58" cy="26" rx="3" ry="12" fill="' + C.pink + '"/>'
      + '<circle cx="50" cy="48" r="17" fill="#fff" ' + st() + '/>'
      + face(50, 46, 10) + blush(50, 48, 12)
      + '<ellipse cx="50" cy="55" rx="3.5" ry="2.6" fill="' + C.rose + '"/>';
  };
  A.fish = function () {
    return '<path d="M22 50 q18 -22 44 -10 q12 6 12 10 q0 4 -12 10 q-26 12 -44 -10Z" fill="' + C.sky + '" ' + st() + '/>'
      + '<path d="M22 50 l-12 -12 v24Z" fill="' + C.sky + '" ' + st() + '/>'
      + '<circle cx="64" cy="45" r="4" fill="' + INK + '"/>'
      + '<path d="M52 38 q8 12 0 24" fill="none" ' + st(2) + '/>'
      + '<circle cx="82" cy="30" r="4" fill="none" ' + st(2) + ' stroke="#90caf9"/>'
      + '<circle cx="88" cy="20" r="2.5" fill="none" ' + st(2) + ' stroke="#90caf9"/>';
  };
  A.bird = function () {
    return '<ellipse cx="48" cy="58" rx="20" ry="16" fill="' + C.sky + '" ' + st() + '/>'
      + '<circle cx="64" cy="40" r="12" fill="#90caf9" ' + st() + '/>'
      + '<path d="M76 40 l10 4 -10 4Z" fill="' + C.orange + '" ' + st(1.8) + '/>'
      + '<circle cx="67" cy="37" r="2.4" fill="' + INK + '"/>'
      + '<path d="M36 54 q-10 -6 -14 2 q10 6 14 4" fill="' + C.deep + '" ' + st(2) + '/>'
      + '<path d="M42 74 v8 M56 74 v8" ' + st(2.6) + '/>';
  };
  A.duck = function () {
    return '<ellipse cx="50" cy="64" rx="24" ry="18" fill="' + C.sun + '" ' + st() + '/>'
      + '<circle cx="64" cy="40" r="13" fill="#ffe082" ' + st() + '/>'
      + '<path d="M76 40 l12 5 -12 5Z" fill="' + C.orange + '" ' + st(1.8) + '/>'
      + '<circle cx="68" cy="36" r="2.4" fill="' + INK + '"/>'
      + '<path d="M40 60 q10 -8 18 0 q-8 8 -18 0" fill="#fff3c4" ' + st(2) + '/>'
      + '<path d="M20 84 q10 -6 20 0 q10 6 20 0" fill="none" ' + st(2.4) + ' stroke="' + C.sky + '"/>';
  };
  A.camel = function () {
    return '<ellipse cx="44" cy="62" rx="26" ry="15" fill="' + C.sand + '" ' + st() + '/>'
      + '<path d="M34 52 q10 -18 20 -2" fill="' + C.sand + '" ' + st() + '/>'
      + '<path d="M66 54 q6 -10 4 -20 q-2 -10 8 -10" fill="none" ' + st(8) + ' stroke="' + C.sand + '"/>'
      + '<ellipse cx="80" cy="22" rx="10" ry="7.5" fill="#ffe0b2" ' + st() + '/>'
      + '<circle cx="85" cy="20" r="1.9" fill="' + INK + '"/>'
      + '<path d="M90 24 q4 3 2 7" fill="none" ' + st(1.8) + '/>'
      + '<path d="M22 74 v12 M36 78 v10 M54 78 v10 M68 74 v12" ' + st(4.2) + '/>'
      + '<path d="M18 60 q-6 4 -4 10" fill="none" ' + st(2.4) + '/>';
  };
  A.cow = function () {
    return '<ellipse cx="50" cy="66" rx="24" ry="18" fill="#fff" ' + st() + '/>'
      + '<circle cx="36" cy="62" r="6" fill="' + INK + '" opacity=".75"/>'
      + '<circle cx="62" cy="72" r="5" fill="' + INK + '" opacity=".75"/>'
      + '<circle cx="50" cy="36" r="17" fill="#fff" ' + st() + '/>'
      + '<path d="M36 24 q-8 -8 -2 -12 q6 4 6 10" fill="' + C.peach + '" ' + st(2) + '/>'
      + '<path d="M64 24 q8 -8 2 -12 q-6 4 -6 10" fill="' + C.peach + '" ' + st(2) + '/>'
      + '<ellipse cx="50" cy="44" rx="10" ry="7" fill="' + C.pink + '" ' + st(1.8) + '/>'
      + face(50, 34, 10) + '<circle cx="46" cy="45" r="1.6" fill="' + INK + '"/><circle cx="54" cy="45" r="1.6" fill="' + INK + '"/>';
  };
  A.sheep = function () {
    var w = '', i, a;
    for (i = 0; i < 8; i++) { a = Math.PI * 2 / 8 * i; w += '<circle cx="' + (50 + Math.cos(a) * 18) + '" cy="' + (54 + Math.sin(a) * 15) + '" r="10" fill="#fdfdfd" ' + st(2) + '/>'; }
    return w + '<ellipse cx="50" cy="56" rx="16" ry="14" fill="#fdfdfd" ' + st(2) + '/>'
      + '<ellipse cx="50" cy="30" rx="11" ry="10" fill="' + C.brown + '" ' + st() + '/>'
      + face(50, 29, 8)
      + '<path d="M36 68 v12 M46 70 v10 M58 70 v10 M68 68 v12" ' + st(3.4) + '/>';
  };
  A.horse = function () {
    return '<ellipse cx="48" cy="62" rx="22" ry="16" fill="#a1683f" ' + st() + '/>'
      + '<path d="M64 52 q10 -14 6 -26 q-2 -8 -10 -6" fill="#a1683f" ' + st() + '/>'
      + '<circle cx="62" cy="24" r="10" fill="#a1683f" ' + st() + '/>'
      + '<circle cx="66" cy="22" r="1.9" fill="' + INK + '"/>'
      + '<path d="M56 16 l-3 -8 8 4" fill="#8d5524" ' + st(2) + '/>'
      + '<path d="M52 34 q-8 6 -10 14" fill="none" ' + st(3) + ' stroke="#5d4037"/>'
      + '<path d="M30 76 v10 M44 78 v8 M62 78 v8 M72 76 v10" ' + st(4) + '/>';
  };
  A.wolf = function () {
    return '<circle cx="50" cy="46" r="20" fill="#9aa5b1" ' + st() + '/>'
      + '<path d="M32 34 l-3 -16 14 8Z" fill="#9aa5b1" ' + st() + '/>'
      + '<path d="M68 34 l3 -16 -14 8Z" fill="#9aa5b1" ' + st() + '/>'
      + '<ellipse cx="50" cy="54" rx="10" ry="8" fill="#cfd8dc" ' + st(2) + '/>'
      + face(50, 42, 10)
      + '<circle cx="50" cy="51" r="3.4" fill="' + INK + '"/>'
      + '<path d="M50 55 v4" ' + st(1.8) + '/>';
  };
  A.fox = function () {
    return '<path d="M72 68 q18 -6 16 -22 q-10 6 -16 4" fill="' + C.coral + '" ' + st() + '/>'
      + '<circle cx="50" cy="46" r="20" fill="' + C.coral + '" ' + st() + '/>'
      + '<path d="M32 32 l-2 -16 14 8Z" fill="' + C.coral + '" ' + st() + '/>'
      + '<path d="M68 32 l2 -16 -14 8Z" fill="' + C.coral + '" ' + st() + '/>'
      + '<path d="M50 52 q-10 0 -10 8 q10 6 20 0 q0 -8 -10 -8" fill="#fff" ' + st(2) + '/>'
      + face(50, 42, 10)
      + '<circle cx="50" cy="58" r="3" fill="' + INK + '"/>';
  };
  A.monkey = function () {
    return '<circle cx="50" cy="46" r="19" fill="#8d6e63" ' + st() + '/>'
      + '<circle cx="29" cy="46" r="7" fill="#a1887f" ' + st() + '/>'
      + '<circle cx="71" cy="46" r="7" fill="#a1887f" ' + st() + '/>'
      + '<ellipse cx="50" cy="50" rx="13" ry="12" fill="' + C.peach + '" ' + st(2) + '/>'
      + face(50, 46, 10)
      + '<ellipse cx="50" cy="84" rx="16" ry="8" fill="#8d6e63" ' + st(2) + '/>';
  };
  A.bee = function () {
    return '<ellipse cx="40" cy="36" rx="12" ry="9" fill="#fff" opacity=".9" ' + st(2) + '/>'
      + '<ellipse cx="60" cy="34" rx="12" ry="9" fill="#fff" opacity=".9" ' + st(2) + '/>'
      + '<ellipse cx="50" cy="54" rx="20" ry="15" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M40 40 v28 M52 39 v30 M64 42 v26" ' + st(4) + '/>'
      + '<circle cx="34" cy="50" r="2.6" fill="' + INK + '"/>'
      + '<path d="M24 62 q10 6 20 4" fill="none" ' + st(2) + ' stroke="' + INK + '"/>';
  };
  A.butterfly = function () {
    return '<path d="M50 50 q-26 -22 -30 -4 q-4 16 22 14Z" fill="' + C.pink + '" ' + st() + '/>'
      + '<path d="M50 50 q26 -22 30 -4 q4 16 -22 14Z" fill="' + C.grape + '" ' + st() + '/>'
      + '<path d="M50 60 q-20 8 -18 20 q10 4 18 -10Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M50 60 q20 8 18 20 q-10 4 -18 -10Z" fill="' + C.deep + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="56" rx="4" ry="16" fill="' + INK + '"/>'
      + '<path d="M48 40 q-6 -10 -12 -12 M52 40 q6 -10 12 -12" ' + st(1.8) + '/>';
  };
  A.rooster = function () {
    return '<path d="M30 60 q-18 -6 -20 -22 q14 2 20 10" fill="' + C.deep + '" ' + st() + '/>'
      + '<path d="M32 66 q-18 2 -22 -8 q14 -4 22 0" fill="' + C.teal + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="60" rx="20" ry="17" fill="#fff8e1" ' + st() + '/>'
      + '<circle cx="62" cy="38" r="12" fill="#fff8e1" ' + st() + '/>'
      + '<path d="M52 28 q4 -12 10 -2 q6 -8 8 4 q8 -2 2 8" fill="' + C.red + '" ' + st(2) + '/>'
      + '<path d="M72 38 l10 5 -10 5Z" fill="' + C.orange + '" ' + st(1.8) + '/>'
      + '<circle cx="65" cy="35" r="2.2" fill="' + INK + '"/>'
      + '<path d="M42 76 v8 M56 76 v8" ' + st(2.6) + '/>';
  };
  A.whale = function () {
    return '<path d="M18 58 q10 -26 40 -22 q22 3 26 14 q4 12 -10 16 q-30 10 -56 -8Z" fill="' + C.sky + '" ' + st() + '/>'
      + '<path d="M84 56 q10 -10 14 -2 q-8 6 -12 8" fill="' + C.sky + '" ' + st() + '/>'
      + '<path d="M38 64 q10 6 22 2" fill="none" ' + st(2) + '/>'
      + '<circle cx="34" cy="52" r="3.4" fill="' + INK + '"/>'
      + '<path d="M34 40 q-2 -14 4 -18 M40 40 q2 -12 8 -16" fill="none" ' + st(2.6) + ' stroke="#4fc3f7"/>'
      + '<path d="M12 80 q12 -6 24 0 q12 6 24 0 q12 -6 24 0" fill="none" ' + st(2.4) + ' stroke="#4fc3f7"/>';
  };
  A.octopus = function () {
    return '<path d="M28 54 q0 -26 22 -26 q22 0 22 26 v18" fill="' + C.grape + '" ' + st() + '/>'
      + '<path d="M32 60 q-8 12 -2 22 M44 62 q-4 12 2 22 M56 62 q4 12 -2 22 M68 60 q8 12 2 22" fill="none" ' + st(6) + ' stroke="' + C.grape + '"/>'
      + face(50, 44, 12) + blush(50, 46, 14);
  };
  A.frog = function () {
    return '<ellipse cx="50" cy="62" rx="26" ry="20" fill="' + C.leaf + '" ' + st() + '/>'
      + '<circle cx="36" cy="36" r="10" fill="#fff" ' + st() + '/>'
      + '<circle cx="64" cy="36" r="10" fill="#fff" ' + st() + '/>'
      + '<circle cx="36" cy="36" r="4.5" fill="' + INK + '"/><circle cx="64" cy="36" r="4.5" fill="' + INK + '"/>'
      + '<path d="M38 58 q12 12 24 0" fill="none" ' + st(2.6) + '/>'
      + '<circle cx="34" cy="74" r="5" fill="' + C.leaf + '" ' + st(2) + '/>'
      + '<circle cx="66" cy="74" r="5" fill="' + C.leaf + '" ' + st(2) + '/>';
  };
  A.giraffe = function () {
    return '<ellipse cx="46" cy="68" rx="24" ry="15" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M30 80 v10 M42 82 v8 M56 82 v8 M66 80 v10" ' + st(4) + '/>'
      + '<path d="M62 62 q8 -6 10 -20 q1 -8 -3 -12" fill="none" ' + st(9) + ' stroke="' + C.sun + '"/>'
      + '<ellipse cx="72" cy="26" rx="11" ry="8" fill="#ffe082" ' + st() + '/>'
      + '<path d="M64 18 l-3 -8 M74 18 l1 -9" ' + st(2.4) + '/>'
      + '<circle cx="64" cy="24" r="2.4" fill="' + INK + '"/>'
      + '<path d="M80 30 q6 2 4 8" fill="none" ' + st(2) + '/>'
      + '<circle cx="34" cy="62" r="4" fill="' + C.orange + '"/><circle cx="48" cy="70" r="4" fill="' + C.orange + '"/><circle cx="58" cy="62" r="3.4" fill="' + C.orange + '"/>'
      + '<path d="M22 66 q-8 -2 -8 -8" fill="none" ' + st(2.6) + '/>';
  };
  /* ---------- الطعام ---------- */
  A.apple = function () {
    return '<path d="M50 34 q-22 -14 -30 8 q-8 24 12 40 q10 8 18 2 q8 6 18 -2 q20 -16 12 -40 q-8 -22 -30 -8Z" fill="' + C.red + '" ' + st() + '/>'
      + '<path d="M50 34 q2 -14 12 -18" fill="none" ' + st(3.4) + ' stroke="#6d4c41"/>'
      + '<path d="M54 26 q14 -12 22 -2 q-12 10 -22 2" fill="' + C.leaf + '" ' + st(2) + '/>'
      + '<path d="M34 48 q-4 10 2 18" fill="none" ' + st(3) + ' stroke="#fff" opacity=".6"/>';
  };
  A.lemon = function () {
    return '<ellipse cx="50" cy="52" rx="26" ry="21" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M24 52 q-6 -3 0 -6 M76 52 q6 -3 0 -6" fill="' + C.sun + '" ' + st(2) + '/>'
      + '<path d="M40 44 q10 -6 18 0" fill="none" ' + st(2) + ' stroke="#fff" opacity=".7"/>'
      + '<path d="M52 32 q8 -12 16 -6 q-6 8 -16 6" fill="' + C.leaf + '" ' + st(2) + '/>'
      + face(50, 54, 10);
  };
  A.banana = function () {
    return '<path d="M24 34 q6 40 34 42 q22 2 26 -16 q-14 8 -30 2 q-20 -8 -22 -28Z" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M26 34 q-4 -8 4 -10 q4 8 -4 10" fill="#8d6e63" ' + st(2) + '/>'
      + '<path d="M34 44 q6 22 26 26" fill="none" ' + st(2) + ' stroke="#fff" opacity=".5"/>';
  };
  A.orange = function () {
    return '<circle cx="50" cy="54" r="26" fill="' + C.orange + '" ' + st() + '/>'
      + '<path d="M50 28 q-2 -10 8 -14" fill="none" ' + st(3) + ' stroke="#6d4c41"/>'
      + '<path d="M54 22 q14 -10 22 0 q-12 8 -22 0" fill="' + C.leaf + '" ' + st(2) + '/>'
      + '<path d="M50 30 v48 M26 54 h48 M34 36 l32 36 M66 36 l-32 36" ' + st(1.6) + ' stroke="#e65100" opacity=".45"/>';
  };
  A.dates = function () {
    return '<path d="M14 80 h72" ' + st(3.4) + ' stroke="' + C.brown + '"/>'
      + '<path d="M20 80 q30 12 60 0" fill="#f5e6c8" ' + st(2.4) + '/>'
      + '<ellipse cx="34" cy="64" rx="10" ry="14" fill="#8d5524" ' + st() + '/>'
      + '<ellipse cx="54" cy="68" rx="10" ry="14" fill="#a1683f" ' + st() + '/>'
      + '<ellipse cx="46" cy="46" rx="10" ry="14" fill="#6d4c41" ' + st() + '/>'
      + '<path d="M46 33 q0 -8 8 -12" fill="none" ' + st(2.6) + ' stroke="#4e342e"/>'
      + '<path d="M54 21 q12 -8 20 -2" fill="none" ' + st(2.6) + ' stroke="' + C.leaf + '"/>'
      + '<ellipse cx="31" cy="60" rx="3" ry="5" fill="#fff" opacity=".35"/>';
  };
  A.grapes = function () {
    var g = '', pts = [[50, 40], [40, 52], [60, 52], [32, 64], [50, 64], [68, 64], [42, 76], [58, 76]];
    for (var i = 0; i < pts.length; i++) g += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="9" fill="' + C.grape + '" ' + st(2) + '/>';
    return g + '<path d="M50 32 q-2 -10 8 -14" fill="none" ' + st(3) + ' stroke="#6d4c41"/>'
      + '<path d="M54 22 q14 -10 22 -2 q-12 10 -22 2" fill="' + C.leaf + '" ' + st(2) + '/>';
  };
  A.bread = function () {
    return '<path d="M20 62 q0 -26 30 -26 q30 0 30 26 q0 16 -30 16 q-30 0 -30 -16Z" fill="#d7a86e" ' + st() + '/>'
      + '<path d="M32 48 q6 10 2 18 M48 44 q6 12 2 20 M64 46 q6 10 2 18" fill="none" ' + st(2.4) + ' stroke="#a1683f"/>';
  };
  A.milk = function () {
    return '<path d="M36 34 h20 l10 12 v34 q0 4 -4 4 H34 q-4 0 -4 -4 V46Z" fill="#fff" ' + st() + '/>'
      + '<path d="M40 34 l6 12 h20" fill="none" ' + st(2) + '/>'
      + '<rect x="38" y="56" width="20" height="18" rx="4" fill="' + C.sky + '" opacity=".5"/>'
      + '<path d="M42 64 q8 6 14 0" fill="none" ' + st(2) + ' stroke="#1565c0"/>'
      + '<path d="M74 58 q6 0 6 8 q0 8 -6 8" fill="none" ' + st(3) + ' stroke="' + C.grey + '"/>';
  };
  A.egg = function () {
    return '<path d="M26 52 q0 -18 24 -18 q24 0 24 18 q0 18 -24 18 q-24 0 -24 -18Z" fill="#fff" ' + st() + '/>'
      + '<circle cx="50" cy="52" r="11" fill="' + C.sun + '" ' + st(2) + '/>'
      + '<circle cx="46" cy="48" r="3" fill="#fff" opacity=".7"/>';
  };
  A.candy = function () {
    return '<ellipse cx="50" cy="54" rx="16" ry="12" fill="' + C.pink + '" ' + st() + '/>'
      + '<path d="M34 54 l-16 -10 v20Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M66 54 l16 -10 v20Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M44 46 q6 8 0 16 M56 46 q-6 8 0 16" fill="none" ' + st(2) + ' stroke="#fff" opacity=".8"/>';
  };

  /* ---------- الطبيعة ---------- */
  A.sun = function () {
    return rays(50, 50, 26, 36, 10) + '<circle cx="50" cy="50" r="22" fill="' + C.sun + '" ' + st() + '/>'
      + face(50, 48, 11) + blush(50, 50, 13);
  };
  A.moon = function () {
    return '<path d="M62 24 a26 26 0 1 0 0 52 a20 20 0 1 1 0 -52Z" fill="#ffe082" ' + st() + '/>'
      + '<circle cx="42" cy="44" r="2.4" fill="' + INK + '"/>'
      + '<path d="M40 54 q4 4 8 0" fill="none" ' + st(2) + '/>'
      + star(78, 26, 6) + star(84, 44, 4);
  };
  A.star = function () {
    return star(50, 52, 30) + face(50, 52, 11) + blush(50, 54, 13);
  };
  A.cloud = function () {
    return '<path d="M28 62 q-12 0 -12 -11 q0 -10 12 -10 q2 -14 16 -14 q12 0 16 10 q14 -2 14 11 q0 12 -14 14Z" fill="#fff" ' + st() + '/>'
      + '<circle cx="44" cy="50" r="2.2" fill="' + INK + '"/><circle cx="58" cy="50" r="2.2" fill="' + INK + '"/>'
      + '<path d="M44 56 q6 5 12 0" fill="none" ' + st(2) + '/>';
  };
  A.rain = function () {
    return '<path d="M28 56 q-12 0 -12 -11 q0 -10 12 -10 q2 -14 16 -14 q12 0 16 10 q14 -2 14 11 q0 12 -14 14Z" fill="#e1f5fe" ' + st() + '/>'
      + '<path d="M32 66 l-4 12 M48 66 l-4 12 M64 66 l-4 12" ' + st(3) + ' stroke="#4fc3f7"/>';
  };
  A.tree = function () {
    return '<rect x="44" y="58" width="12" height="28" rx="4" fill="#a1683f" ' + st() + '/>'
      + '<circle cx="50" cy="36" r="20" fill="' + C.leaf + '" ' + st() + '/>'
      + '<circle cx="32" cy="48" r="14" fill="#8bc34a" ' + st() + '/>'
      + '<circle cx="68" cy="48" r="14" fill="#8bc34a" ' + st() + '/>'
      + '<circle cx="42" cy="30" r="3" fill="' + C.red + '"/><circle cx="58" cy="40" r="3" fill="' + C.red + '"/>';
  };
  A.palm = function () {
    return '<path d="M50 84 q-6 -30 2 -46" fill="none" ' + st(8) + ' stroke="#a1683f"/>'
      + '<path d="M52 38 q-24 -14 -34 4 q20 4 32 4" fill="' + C.leaf + '" ' + st(2) + '/>'
      + '<path d="M52 38 q24 -14 34 4 q-20 4 -32 4" fill="' + C.leaf + '" ' + st(2) + '/>'
      + '<path d="M52 38 q-10 -22 4 -28 q8 14 2 28" fill="#8bc34a" ' + st(2) + '/>'
      + '<circle cx="48" cy="46" r="3.4" fill="#8d5524"/><circle cx="56" cy="46" r="3.4" fill="#8d5524"/>';
  };
  A.flower = function () {
    var p = '', i, a;
    for (i = 0; i < 6; i++) { a = Math.PI * 2 / 6 * i; p += '<ellipse cx="' + (50 + Math.cos(a) * 15) + '" cy="' + (42 + Math.sin(a) * 15) + '" rx="9" ry="9" fill="' + C.pink + '" ' + st(2) + '/>'; }
    return '<path d="M50 56 v32" ' + st(4) + ' stroke="#7cb342"/>'
      + '<path d="M50 72 q-14 -4 -16 -14 q14 0 16 14Z" fill="' + C.leaf + '" ' + st(2) + '/>'
      + p + '<circle cx="50" cy="42" r="9" fill="' + C.sun + '" ' + st(2) + '/>'
      + face(50, 42, 6);
  };
  A.mountain = function () {
    return '<path d="M8 82 l30 -48 20 30 12 -18 22 36Z" fill="#b0bec5" ' + st() + '/>'
      + '<path d="M38 34 l-10 16 h20Z" fill="#fff" ' + st(2) + '/>'
      + '<path d="M70 46 l-8 12 h16Z" fill="#fff" ' + st(2) + '/>'
      + '<circle cx="80" cy="22" r="8" fill="' + C.sun + '" ' + st(2) + '/>';
  };
  A.sea = function () {
    return '<path d="M8 66 q12 -8 24 0 q12 8 24 0 q12 -8 24 0 q6 4 12 2 v18 H8Z" fill="#4fc3f7" ' + st() + '/>'
      + '<path d="M14 60 q10 -6 20 0 M44 58 q10 -6 20 0" fill="none" ' + st(2) + ' stroke="#81d4fa"/>'
      + '<path d="M60 46 l14 -16 v16Z" fill="#fff" ' + st(2) + '/>'
      + '<path d="M58 48 h22" ' + st(2.4) + '/>'
      + '<circle cx="30" cy="30" r="9" fill="' + C.sun + '" ' + st(2) + '/>';
  };
  A.sand = function () {
    return '<path d="M6 84 q22 -26 46 -6 q18 14 42 -2 v8 H6Z" fill="' + C.sand + '" ' + st() + '/>'
      + '<path d="M34 62 l14 -14 14 14Z" fill="' + C.red + '" ' + st(2) + '/>'
      + '<rect x="30" y="62" width="36" height="14" rx="4" fill="#ef9a9a" ' + st(2) + '/>'
      + '<path d="M74 56 l8 -18" ' + st(3) + ' stroke="#8d6e63"/>'
      + '<path d="M74 56 l10 6" ' + st(3) + ' stroke="#8d6e63"/>';
  };
  /* ---------- الأشياء ---------- */
  A.door = function () {
    return '<rect x="26" y="18" width="48" height="66" rx="6" fill="#c98a4b" ' + st() + '/>'
      + '<rect x="33" y="26" width="34" height="24" rx="4" fill="#a1683f" ' + st(2) + '/>'
      + '<rect x="33" y="56" width="34" height="22" rx="4" fill="#a1683f" ' + st(2) + '/>'
      + '<circle cx="64" cy="52" r="3.4" fill="' + C.sun + '" ' + st(1.6) + '/>';
  };
  A.house = function () {
    return '<path d="M14 48 L50 16 L86 48" fill="none" ' + st(4) + ' stroke="' + C.red + '"/>'
      + '<rect x="22" y="46" width="56" height="40" rx="4" fill="' + C.cream + '" ' + st() + '/>'
      + '<rect x="42" y="62" width="16" height="24" rx="3" fill="#a1683f" ' + st(2) + '/>'
      + '<rect x="28" y="54" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<rect x="60" y="54" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<path d="M50 16 v-6 h10 v10" fill="none" ' + st(2) + '/>';
  };
  A.pen = function () {
    return '<g transform="rotate(35 50 50)">'
      + '<rect x="42" y="10" width="16" height="58" rx="4" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M42 68 l8 18 l8 -18Z" fill="' + C.peach + '" ' + st() + '/>'
      + '<path d="M46 80 l4 6 l4 -6Z" fill="' + INK + '"/>'
      + '<rect x="42" y="10" width="16" height="10" rx="4" fill="' + C.pink + '" ' + st() + '/>'
      + '<path d="M42 34 h16" ' + st(2) + '/></g>';
  };
  A.book = function () {
    return '<path d="M14 26 q18 -8 36 0 q18 -8 36 0 v46 q-18 -8 -36 0 q-18 -8 -36 0Z" fill="' + C.sky + '" ' + st() + '/>'
      + '<path d="M50 26 v46" ' + st(2.4) + '/>'
      + '<path d="M22 38 h18 M22 48 h18 M60 38 h18 M60 48 h18" ' + st(2) + ' stroke="#fff" opacity=".8"/>';
  };
  A.key = function () {
    return '<circle cx="34" cy="40" r="16" fill="' + C.sun + '" ' + st() + '/>'
      + '<circle cx="34" cy="40" r="6" fill="#fff" ' + st(2) + '/>'
      + '<path d="M44 52 l30 30" ' + st(6) + ' stroke="' + C.sun + '"/>'
      + '<path d="M62 70 l8 -8 M70 78 l8 -8" ' + st(5) + ' stroke="' + C.sun + '"/>';
  };
  A.bed = function () {
    return '<rect x="12" y="46" width="76" height="30" rx="6" fill="#e3f2fd" ' + st() + '/>'
      + '<rect x="18" y="34" width="22" height="14" rx="5" fill="#fff" ' + st(2) + '/>'
      + '<path d="M42 42 h44 v10 H42Z" fill="' + C.pink + '" ' + st(2) + '/>'
      + '<path d="M12 76 v10 M88 76 v10" ' + st(4) + '/>';
  };
  A.basket = function () {
    return '<path d="M20 46 h60 l-8 34 H28Z" fill="' + C.peach + '" ' + st() + '/>'
      + '<path d="M28 46 q22 -22 44 0" fill="none" ' + st(3) + ' stroke="#a1683f"/>'
      + '<circle cx="38" cy="44" r="8" fill="' + C.red + '" ' + st(2) + '/>'
      + '<circle cx="56" cy="40" r="8" fill="' + C.sun + '" ' + st(2) + '/>'
      + '<path d="M26 58 h48" ' + st(2) + '/>';
  };
  A.clock = function () {
    return '<circle cx="50" cy="52" r="28" fill="#fff" ' + st() + '/>'
      + '<circle cx="50" cy="52" r="23" fill="' + C.cream + '" ' + st(1.6) + '/>'
      + '<path d="M50 52 V36 M50 52 l12 8" ' + st(3.4) + '/>'
      + '<path d="M50 22 v-6 M50 82 v6 M20 52 h-6 M80 52 h6" ' + st(2.4) + '/>';
  };
  A.bag = function () {
    return '<rect x="22" y="34" width="56" height="50" rx="10" fill="' + C.grape + '" ' + st() + '/>'
      + '<path d="M34 34 q16 -18 32 0" fill="none" ' + st(3) + '/>'
      + '<rect x="36" y="56" width="28" height="20" rx="6" fill="#d1c4e9" ' + st(2) + '/>'
      + '<circle cx="50" cy="66" r="3" fill="' + C.sun + '"/>';
  };
  A.ball = function () {
    return '<circle cx="50" cy="52" r="28" fill="#fff" ' + st() + '/>'
      + '<path d="M50 24 l12 10 -4 16 -16 0 -4 -16Z" fill="' + C.red + '" ' + st(2) + '/>'
      + '<path d="M22 52 q12 -8 24 0" fill="none" ' + st(2) + ' stroke="' + C.sky + '"/>'
      + '<path d="M78 52 q-12 8 -24 0" fill="none" ' + st(2) + ' stroke="' + C.sky + '"/>'
      + '<path d="M50 80 l-6 -10 M50 80 l6 -10" ' + st(2) + ' stroke="' + C.sky + '"/>';
  };
  A.cup = function () {
    return '<path d="M28 36 h36 v26 q0 14 -18 14 q-18 0 -18 -14Z" fill="#fff" ' + st() + '/>'
      + '<path d="M64 44 q14 0 14 12 q0 12 -14 12" fill="none" ' + st(3.4) + '/>'
      + '<path d="M32 48 h28" ' + st(2) + ' stroke="' + C.teal + '"/>'
      + '<path d="M38 26 q4 -8 -2 -14 M52 26 q4 -8 -2 -14" fill="none" ' + st(2) + ' stroke="#b0bec5"/>';
  };
  A.phone = function () {
    return '<rect x="30" y="14" width="40" height="72" rx="10" fill="' + C.deep + '" ' + st() + '/>'
      + '<rect x="35" y="24" width="30" height="48" rx="4" fill="#e8eaf6" ' + st(2) + '/>'
      + '<circle cx="50" cy="79" r="3.4" fill="#fff"/>'
      + '<path d="M40 36 h20 M40 46 h20 M40 56 h12" ' + st(2) + ' stroke="#9fa8da"/>';
  };
  A.computer = function () {
    return '<rect x="14" y="20" width="72" height="46" rx="6" fill="' + C.teal + '" ' + st() + '/>'
      + '<rect x="20" y="26" width="60" height="34" rx="3" fill="#e0f7fa" ' + st(2) + '/>'
      + '<path d="M34 74 h32 l4 8 H30Z" fill="' + C.grey + '" ' + st(2) + '/>'
      + '<path d="M40 82 h20" ' + st(3) + '/>';
  };
  A.satellite = function () {
    return '<rect x="38" y="34" width="24" height="30" rx="6" fill="' + C.grey + '" ' + st() + '/>'
      + '<rect x="8" y="40" width="26" height="18" rx="3" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<rect x="66" y="40" width="26" height="18" rx="3" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<path d="M50 34 v-12" ' + st(2.4) + '/>'
      + '<path d="M40 14 q10 -10 20 0Z" fill="#fff" ' + st(2) + '/>'
      + '<path d="M50 64 v8" ' + st(2) + '/>'
      + star(78, 22, 5) + star(22, 76, 4);
  };
  A.car = function () {
    return '<path d="M10 62 q0 -10 8 -12 l10 -14 q4 -6 12 -6 h20 q8 0 12 6 l10 14 q8 2 8 12 v10 H10Z" fill="' + C.red + '" ' + st() + '/>'
      + '<path d="M30 50 l8 -12 h12 v12Z" fill="#e3f2fd" ' + st(2) + '/>'
      + '<path d="M56 38 h8 l8 12 H56Z" fill="#e3f2fd" ' + st(2) + '/>'
      + '<circle cx="30" cy="74" r="9" fill="' + INK + '" ' + st(2) + '/>'
      + '<circle cx="72" cy="74" r="9" fill="' + INK + '" ' + st(2) + '/>'
      + '<circle cx="30" cy="74" r="3.4" fill="' + C.grey + '"/><circle cx="72" cy="74" r="3.4" fill="' + C.grey + '"/>';
  };
  A.plane = function () {
    return '<path d="M8 56 q22 -10 40 -10 l14 -18 q4 -6 8 0 l4 18 q14 4 16 10 q-2 6 -16 10 l-4 18 q-4 6 -8 0 l-14 -18 q-18 0 -40 -10Z" fill="#fff" ' + st() + '/>'
      + '<path d="M30 46 q14 -6 30 -2" fill="none" ' + st(2) + ' stroke="' + C.sky + '"/>'
      + '<circle cx="36" cy="52" r="3" fill="' + C.sky + '"/>';
  };
  A.ship = function () {
    return '<path d="M12 64 h76 l-10 20 H22Z" fill="' + C.deep + '" ' + st() + '/>'
      + '<path d="M50 64 V20" ' + st(3) + '/>'
      + '<path d="M52 24 l22 30 H52Z" fill="#fff" ' + st(2) + '/>'
      + '<path d="M48 30 l-18 24 h18Z" fill="' + C.sun + '" ' + st(2) + '/>'
      + '<path d="M8 88 q12 -6 24 0 q12 6 24 0 q12 -6 24 0" fill="none" ' + st(2.4) + ' stroke="#4fc3f7"/>';
  };

  /* ---------- الناس والأماكن ---------- */
  function kid(col, skin, hair) {
    return '<circle cx="50" cy="30" r="15" fill="' + skin + '" ' + st() + '/>'
      + '<path d="M35 26 q4 -18 30 -12 q-4 6 -30 12Z" fill="' + hair + '" ' + st(2) + '/>'
      + face(50, 30, 9)
      + '<path d="M50 46 q-14 2 -14 20 v16 h28 V66 q0 -18 -14 -20Z" fill="' + col + '" ' + st() + '/>'
      + '<path d="M36 60 h28" ' + st(2) + ' stroke="#fff" opacity=".6"/>';
  }
  A.boy = function () { return kid(C.sky, '#f5d0a9', '#4e342e'); };
  A.girl = function () {
    return '<path d="M30 46 q0 -34 20 -34 q20 0 20 34Z" fill="#4e342e" ' + st(2) + '/>'
      + '<circle cx="50" cy="30" r="15" fill="#f8d5b0" ' + st() + '/>'
      + '<path d="M34 24 q6 -14 32 -8 q-8 8 -32 8Z" fill="#4e342e" ' + st(2) + '/>'
      + '<circle cx="30" cy="18" r="5" fill="' + C.pink + '" ' + st(2) + '/>'
      + face(50, 30, 9)
      + '<path d="M50 46 q-16 2 -18 22 l-4 14 h44 l-4 -14 q-2 -20 -18 -22Z" fill="' + C.pink + '" ' + st() + '/>';
  };
  A.mother = function () {
    return '<path d="M26 46 q0 -36 24 -36 q24 0 24 36 q0 22 -24 22 q-24 0 -24 -22Z" fill="' + C.grape + '" ' + st() + '/>'
      + '<circle cx="50" cy="34" r="14" fill="#f8d5b0" ' + st(2) + '/>'
      + face(50, 34, 9)
      + '<path d="M50 50 q-16 2 -18 24 v12 h36 V74 q-2 -22 -18 -24Z" fill="' + C.rose + '" ' + st() + '/>';
  };
  A.father = function () {
    return '<circle cx="50" cy="30" r="14" fill="#f0c9a0" ' + st() + '/>'
      + '<path d="M34 26 q6 -16 32 -8 q-6 6 -32 8Z" fill="#fff" ' + st(2) + '/>'
      + '<path d="M36 22 q14 -12 28 0" fill="none" ' + st(3) + ' stroke="#263238"/>'
      + '<path d="M40 40 q10 6 20 0" fill="none" ' + st(2) + ' stroke="#5d4037"/>'
      + face(50, 30, 9)
      + '<path d="M50 44 q-16 2 -18 22 l-2 18 h40 l-2 -18 q-2 -20 -18 -22Z" fill="#fff" ' + st() + '/>';
  };
  A.teacher = function () {
    return '<circle cx="50" cy="30" r="14" fill="#f8d5b0" ' + st() + '/>'
      + '<path d="M34 24 q8 -16 32 -6 q-10 6 -32 6Z" fill="#3e2723" ' + st(2) + '/>'
      + face(50, 30, 9)
      + '<path d="M50 44 q-16 2 -18 22 l-2 18 h40 l-2 -18 q-2 -20 -18 -22Z" fill="' + C.teal + '" ' + st() + '/>'
      + '<path d="M66 56 l14 -14" ' + st(3) + ' stroke="#8d6e63"/>'
      + '<path d="M30 62 h40" ' + st(2) + ' stroke="#fff" opacity=".7"/>';
  };
  A.doctor = function () {
    return '<circle cx="50" cy="30" r="14" fill="#f8d5b0" ' + st() + '/>'
      + '<path d="M34 24 q8 -16 32 -6 q-10 6 -32 6Z" fill="#3e2723" ' + st(2) + '/>'
      + face(50, 30, 9)
      + '<path d="M50 44 q-16 2 -18 22 l-2 18 h40 l-2 -18 q-2 -20 -18 -22Z" fill="#fff" ' + st() + '/>'
      + '<path d="M42 56 q8 16 16 0" fill="none" ' + st(2.4) + ' stroke="' + C.sky + '"/>'
      + '<circle cx="42" cy="56" r="3" fill="' + C.sky + '"/><circle cx="58" cy="56" r="3" fill="' + C.sky + '"/>'
      + '<path d="M50 62 v10" ' + st(2) + ' stroke="' + C.sky + '"/>';
  };
  A.family = function () {
    return '<g transform="translate(-6,6) scale(.62)">' + A.father() + '</g>'
      + '<g transform="translate(40,10) scale(.58)">' + A.mother() + '</g>'
      + '<g transform="translate(22,44) scale(.42)">' + kid(C.sun, '#f5d0a9', '#4e342e') + '</g>'
      + '<g transform="translate(58,46) scale(.38)">' + kid(C.mint, '#f8d5b0', '#4e342e') + '</g>';
  };
  A.friends = function () {
    return '<g transform="translate(4,8) scale(.62)">' + kid(C.sky, '#f5d0a9', '#4e342e') + '</g>'
      + '<g transform="translate(44,8) scale(.62)">' + kid(C.pink, '#f8d5b0', '#3e2723') + '</g>'
      + '<path d="M40 62 q10 -8 20 0" fill="none" ' + st(2.6) + ' stroke="' + INK + '"/>'
      + '<path d="M30 22 q6 -10 14 -4" fill="none" ' + st(2) + ' stroke="' + C.sun + '"/>';
  };
  A.school = function () {
    return '<rect x="16" y="40" width="68" height="44" rx="4" fill="' + C.cream + '" ' + st() + '/>'
      + '<path d="M10 40 L50 14 L90 40Z" fill="' + C.teal + '" ' + st() + '/>'
      + '<rect x="42" y="58" width="16" height="26" rx="3" fill="#a1683f" ' + st(2) + '/>'
      + '<rect x="24" y="50" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<rect x="64" y="50" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<path d="M50 14 v-8 h12 v8" fill="' + C.red + '" ' + st(2) + '/>';
  };
  A.mosque = function () {
    return '<rect x="20" y="50" width="60" height="34" rx="4" fill="#e8f5e9" ' + st() + '/>'
      + '<path d="M24 50 q26 -30 52 0Z" fill="' + C.teal + '" ' + st() + '/>'
      + '<path d="M50 22 q-4 -8 0 -10 q4 2 0 10" fill="' + C.sun + '" ' + st(1.6) + '/>'
      + '<rect x="10" y="34" width="10" height="50" rx="4" fill="#e8f5e9" ' + st(2) + '/>'
      + '<path d="M10 34 q5 -10 10 0Z" fill="' + C.teal + '" ' + st(2) + '/>'
      + '<path d="M42 84 V64 q8 -10 16 0 v20Z" fill="' + C.sky + '" ' + st(2) + '/>';
  };
  A.hospital = function () {
    return '<rect x="16" y="30" width="68" height="54" rx="5" fill="#fff" ' + st() + '/>'
      + '<rect x="40" y="46" width="20" height="8" rx="2" fill="' + C.red + '"/>'
      + '<rect x="46" y="40" width="8" height="20" rx="2" fill="' + C.red + '"/>'
      + '<rect x="26" y="60" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<rect x="62" y="60" width="12" height="12" rx="2" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<path d="M16 30 h68" ' + st(3) + ' stroke="' + C.red + '"/>';
  };
  A.playground = function () {
    return '<path d="M20 82 V40 h8 v42" fill="' + C.grey + '" ' + st(2) + '/>'
      + '<path d="M28 40 q22 14 24 34" fill="none" ' + st(5) + ' stroke="' + C.orange + '"/>'
      + '<circle cx="66" cy="70" r="10" fill="' + C.red + '" ' + st(2) + '/>'
      + '<path d="M60 62 l6 -6 l6 6" fill="none" ' + st(2) + ' stroke="' + C.sun + '"/>'
      + '<circle cx="40" cy="26" r="7" fill="' + C.sun + '" ' + st(2) + '/>';
  };
  A.flag = function () {
    return '<path d="M24 16 v70" ' + st(4) + ' stroke="#795548"/>'
      + '<path d="M26 18 q34 -6 50 2 q-4 16 0 28 q-16 -8 -50 -2Z" fill="#1b7a3e" ' + st() + '/>'
      + '<path d="M34 30 q16 -4 30 0 M34 38 q16 -4 30 0" ' + st(2) + ' stroke="#fff"/>'
      + '<path d="M36 46 h24" ' + st(3) + ' stroke="#fff"/>';
  };
  A.hand = function () {
    return '<path d="M34 84 V46 q0 -6 6 -6 q6 0 6 6 v-8 q0 -6 6 -6 q6 0 6 6 v4 q0 -6 6 -6 q6 0 6 6 v6 q0 -6 6 -6 q6 0 6 6 v26 q0 14 -16 14Z" fill="#f8d5b0" ' + st() + '/>'
      + '<path d="M46 46 v-6 M58 42 v-4 M70 44 v-2" ' + st(2) + '/>'
      + '<circle cx="60" cy="66" r="10" fill="' + C.pink + '" opacity=".4"/>';
  };
  A.eye = function () {
    return '<path d="M12 50 q38 -30 76 0 q-38 30 -76 0Z" fill="#fff" ' + st() + '/>'
      + '<circle cx="50" cy="50" r="14" fill="' + C.sky + '" ' + st(2) + '/>'
      + '<circle cx="50" cy="50" r="7" fill="' + INK + '"/>'
      + '<circle cx="45" cy="45" r="3" fill="#fff"/>'
      + '<path d="M22 34 l-6 -8 M50 28 v-8 M78 34 l6 -8" ' + st(2.4) + '/>';
  };
  A.ear = function () {
    return '<path d="M40 22 q22 -8 26 12 q4 16 -8 22 q-8 4 -6 14 q2 10 -8 10 q-12 0 -12 -16 q0 -14 -6 -20 q-8 -10 4 -22Z" fill="#f8d5b0" ' + st() + '/>'
      + '<path d="M44 32 q12 -4 14 8 q2 8 -6 12" fill="none" ' + st(2.4) + '/>';
  };
  A.nose = function () {
    return '<path d="M58 16 q-4 24 -14 36 q-8 10 2 16 q10 6 20 -2" fill="#f8d5b0" ' + st() + '/>'
      + '<circle cx="46" cy="66" r="3" fill="' + INK + '"/><circle cx="60" cy="68" r="3" fill="' + INK + '"/>';
  };
  A.mouth = function () {
    return '<path d="M16 52 q34 -34 68 0 q-34 34 -68 0Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M20 50 q30 -16 60 0" fill="#fff" ' + st(2) + '/>';
  };
  A.heart = function () {
    return '<path d="M50 82 q-34 -22 -34 -44 q0 -18 18 -18 q10 0 16 10 q6 -10 16 -10 q18 0 18 18 q0 22 -34 44Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M34 34 q6 -6 12 0" fill="none" ' + st(3) + ' stroke="#fff" opacity=".8"/>';
  };
  A.pot = function () {
    return '<path d="M22 48 h56 l-6 30 q-2 6 -8 6 H36 q-6 0 -8 -6Z" fill="' + C.grey + '" ' + st() + '/>'
      + '<path d="M16 48 h68" ' + st(4) + '/>'
      + '<path d="M40 34 q6 -8 0 -14 M56 34 q6 -8 0 -14" fill="none" ' + st(2.4) + ' stroke="#b0bec5"/>'
      + '<path d="M30 60 h40" ' + st(2) + ' stroke="#fff" opacity=".5"/>';
  };
  /* ---------- بطاقات الحروف والعلامات ---------- */
  function card(ch, mark, col) {
    return '<rect x="14" y="14" width="72" height="72" rx="18" fill="' + (col || '#fff') + '" ' + st(2.4) + '/>'
      + '<text x="50" y="66" text-anchor="middle" font-size="48" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">' + ch + mark + '</text>';
  }
  A.harakat = function () {
    return '<rect x="4" y="4" width="92" height="92" rx="20" fill="#fffdf5"/>'
      + '<rect x="10" y="20" width="24" height="60" rx="10" fill="#ffe0b2" ' + st(2) + '/>'
      + '<text x="22" y="60" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بَ</text>'
      + '<rect x="38" y="20" width="24" height="60" rx="10" fill="#c8e6c9" ' + st(2) + '/>'
      + '<text x="50" y="60" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بُ</text>'
      + '<rect x="66" y="20" width="24" height="60" rx="10" fill="#bbdefb" ' + st(2) + '/>'
      + '<text x="78" y="60" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بِ</text>';
  };
  A.shadda = function () { return card('ب', 'ّ', '#ffe0b2'); };
  A.tanween = function () { return card('ب', 'ً', '#e1bee7'); };
  A.madd = function () { return card('بـا', '', '#b3e5fc'); };
  A.sentence = function () {
    return '<path d="M14 20 h72 q8 0 8 8 v34 q0 8 -8 8 H44 l-16 16 v-16 h-14 q-8 0 -8 -8 V28 q0 -8 8 -8Z" fill="#fff" ' + st() + '/>'
      + '<path d="M26 38 h48 M26 50 h32" ' + st(3) + ' stroke="' + C.sky + '"/>';
  };
  A.question = function () {
    return '<circle cx="50" cy="50" r="30" fill="' + C.sun + '" ' + st() + '/>'
      + '<text x="50" y="68" text-anchor="middle" font-size="46" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">؟</text>';
  };
  A.listen = function () {
    return '<path d="M24 54 q0 -26 26 -26 q26 0 26 26" fill="none" ' + st(4) + ' stroke="' + C.deep + '"/>'
      + '<rect x="16" y="50" width="14" height="24" rx="7" fill="' + C.deep + '" ' + st(2) + '/>'
      + '<rect x="70" y="50" width="14" height="24" rx="7" fill="' + C.deep + '" ' + st(2) + '/>';
  };

  /* ---------- بطاقة الحرف الكبيرة ---------- */
  var LETTER_MINI = {
    'ا': ['lion', 'rabbit'], 'ب': ['duck', 'door', 'house'], 'ت': ['dates', 'apple'], 'ث': ['fox'],
    'ج': ['camel', 'mountain'], 'ح': ['horse', 'whale'], 'خ': ['sheep', 'bread'], 'د': ['rooster', 'house'],
    'ذ': ['wolf'], 'ر': ['mountain'], 'ز': ['flower'], 'س': ['fish', 'car', 'cloud'],
    'ش': ['sun', 'tree'], 'ص': ['bird'], 'ض': ['frog'], 'ط': ['plane'], 'ظ': ['book'],
    'ع': ['bird', 'grapes', 'eye'], 'غ': ['cloud'], 'ف': ['elephant', 'butterfly'], 'ق': ['moon', 'pen', 'cat'],
    'ك': ['book', 'ball', 'cup'], 'ل': ['lemon', 'candy'], 'م': ['water', 'mosque', 'key'],
    'ن': ['palm', 'bee', 'star'], 'ه': ['phone', 'moon'], 'و': ['flower', 'boy'], 'ي': ['hand']
  };
  function letterSVG(ch) {
    var minis = LETTER_MINI[ch] || [];
    var out = '<svg viewBox="0 0 100 100" class="k-art k-art--letter" aria-hidden="true" focusable="false">'
      + '<circle cx="50" cy="46" r="38" fill="#fff6dc" ' + st(2.6) + '/>';
    var i;
    for (i = 0; i < 8; i++) {
      var a = Math.PI * 2 / 8 * i + .4;
      out += '<circle cx="' + (50 + Math.cos(a) * 38).toFixed(1) + '" cy="' + (46 + Math.sin(a) * 38).toFixed(1) + '" r="4" fill="' + [C.coral, C.sun, C.mint, C.sky][i % 4] + '"/>';
    }
    out += '<text x="50" y="64" text-anchor="middle" font-size="46" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">' + ch + '</text>';
    for (i = 0; i < minis.length; i++) {
      out += '<g transform="translate(' + (50 - minis.length * 13 + i * 26) + ',70) scale(.26)">' + (A[minis[i]] ? A[minis[i]]() : '') + '</g>';
    }
    return out + '</svg>';
  }

  /* ---------- التميمة (قلمي) ---------- */
  function mascot(state) {
    var s = state || 'idle';
    var arms = s === 'happy'
      ? '<path d="M26 56 q-16 -8 -18 -20" ' + st(5) + ' stroke="' + C.coral + '"/><circle cx="8" cy="34" r="6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M74 56 q16 -8 18 -20" ' + st(5) + ' stroke="' + C.coral + '"/><circle cx="92" cy="34" r="6" fill="' + C.peach + '" ' + st(2) + '/>'
      : s === 'sad'
        ? '<path d="M26 62 q-12 8 -10 20" ' + st(5) + ' stroke="' + C.coral + '"/><path d="M74 62 q12 8 10 20" ' + st(5) + ' stroke="' + C.coral + '"/>'
        : '<path d="M26 58 q-12 6 -12 16" ' + st(5) + ' stroke="' + C.coral + '"/><path d="M74 58 q12 6 12 16" ' + st(5) + ' stroke="' + C.coral + '"/>';
    var eyes = s === 'happy'
      ? '<path d="M36 44 q6 -8 12 0 M52 44 q6 -8 12 0" fill="none" ' + st(2.6) + '/>'
      : '<circle cx="42" cy="44" r="4" fill="' + INK + '"/><circle cx="58" cy="44" r="4" fill="' + INK + '"/>';
    var mouth = s === 'sad'
      ? '<path d="M42 58 q8 -6 16 0" fill="none" ' + st(2.4) + '/>'
      : '<path d="M40 54 q10 10 20 0" fill="none" ' + st(2.4) + '/>';
    return '<svg viewBox="0 0 100 110" class="k-mascot-svg" aria-hidden="true" focusable="false">'
      + '<ellipse cx="50" cy="104" rx="26" ry="5" fill="#000" opacity=".08"/>'
      + '<rect x="34" y="18" width="32" height="62" rx="10" fill="' + C.sun + '" ' + st() + '/>'
      + '<rect x="34" y="10" width="32" height="14" rx="6" fill="' + C.pink + '" ' + st() + '/>'
      + '<path d="M34 76 l16 20 l16 -20Z" fill="' + C.peach + '" ' + st() + '/>'
      + '<path d="M45 88 l5 8 l5 -8Z" fill="' + INK + '"/>'
      + eyes + mouth + arms
      + '<circle cx="30" cy="50" r="4" fill="#ffb3a7" opacity=".6"/><circle cx="70" cy="50" r="4" fill="#ffb3a7" opacity=".6"/>'
      + '</svg>';
  }

  /* ---------- خريطة الكلمات ---------- */
  A.water = function () {
    return '<path d="M50 12 q18 24 18 36 q0 18 -18 18 q-18 0 -18 -18 q0 -12 18 -36Z" fill="#4fc3f7" ' + st() + '/>'
      + '<path d="M42 50 q0 10 8 12" fill="none" ' + st(2.4) + ' stroke="#fff" opacity=".85"/>'
      + '<path d="M14 82 q12 -6 24 0 q12 6 24 0 q12 -6 24 0" fill="none" ' + st(2.4) + ' stroke="#4fc3f7"/>';
  };
  var W = {
    'قطة': 'cat', 'قط': 'cat', 'كلب': 'dog', 'أسد': 'lion', 'فيل': 'elephant', 'أرنب': 'rabbit',
    'سمكة': 'fish', 'سمك': 'fish', 'عصفور': 'bird', 'طائر': 'bird', 'بطة': 'duck', 'جمل': 'camel',
    'بقرة': 'cow', 'خروف': 'sheep', 'حصان': 'horse', 'ذئب': 'wolf', 'ثعلب': 'fox', 'قرد': 'monkey',
    'نحلة': 'bee', 'فراشة': 'butterfly', 'ديك': 'rooster', 'حوت': 'whale', 'أخطبوط': 'octopus',
    'ضفدع': 'frog', 'زرافة': 'giraffe',
    'تفاح': 'apple', 'ليمون': 'lemon', 'موز': 'banana', 'برتقال': 'orange', 'تمر': 'dates',
    'عنب': 'grapes', 'خبز': 'bread', 'حليب': 'milk', 'لبن': 'milk', 'بيض': 'egg', 'حلوى': 'candy',
    'شمس': 'sun', 'قمر': 'moon', 'نجم': 'star', 'نجمة': 'star', 'سحاب': 'cloud', 'سحابة': 'cloud',
    'مطر': 'rain', 'شجرة': 'tree', 'شجر': 'tree', 'نخلة': 'palm', 'نخل': 'palm', 'زهرة': 'flower',
    'وردة': 'flower', 'ورد': 'flower', 'جبل': 'mountain', 'بحر': 'sea', 'رمل': 'sand',
    'باب': 'door', 'بيت': 'house', 'دار': 'house', 'منزل': 'house', 'قلم': 'pen', 'كتاب': 'book',
    'مفتاح': 'key', 'سرير': 'bed', 'سلة': 'basket', 'ساعة': 'clock', 'حقيبة': 'bag', 'كرة': 'ball',
    'كأس': 'cup', 'كوب': 'cup', 'هاتف': 'phone', 'حاسوب': 'computer', 'إنترنت': 'computer',
    'أقمار': 'satellite', 'سيارة': 'car', 'طائرة': 'plane', 'سفينة': 'ship', 'قدر': 'pot', 'مطبخ': 'pot',
    'ولد': 'boy', 'بنت': 'girl', 'أم': 'mother', 'أب': 'father', 'معلمة': 'teacher', 'معلم': 'teacher',
    'طبيبة': 'doctor', 'طبيب': 'doctor', 'أسرة': 'family', 'عائلة': 'family', 'أقارب': 'family',
    'صديق': 'friends', 'أصحاب': 'friends', 'مدرسة': 'school', 'مدرس': 'school', 'مسجد': 'mosque',
    'مستشفى': 'hospital', 'ملعب': 'playground', 'علم': 'flag', 'يد': 'hand', 'أيد': 'hand',
    'عين': 'eye', 'أذن': 'ear', 'أنف': 'nose', 'فم': 'mouth', 'قلب': 'heart',
    'حركات': 'harakat', 'فتحة': 'harakat', 'ضمة': 'harakat', 'كسرة': 'harakat', 'شدة': 'shadda',
    'تنوين': 'tanween', 'مدود': 'madd', 'مد': 'madd', 'جملة': 'sentence', 'سؤال': 'question',
    'استماع': 'listen', 'ماء': 'water'
  };

  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[^\u0621-\u064A]+/g, ' ').trim();
  }
  var KEYS = Object.keys(W).map(function (k) { return { raw: k, n: norm(k), id: W[k] }; })
    .sort(function (a, b) { return b.n.length - a.n.length; });

  function matchText(text) {
    var n = ' ' + norm(text) + ' ', out = [], i, k, idx;
    for (i = 0; i < KEYS.length; i++) {
      k = KEYS[i];
      if (k.n.length < 2) continue;
      idx = n.indexOf(k.n);
      if (idx === -1) continue;
      if (k.n.length < 4) {
        /* الكلمات القصيرة: يجب أن تكون كلمة كاملة أو بعد «ال» */
        var before = n[idx - 1], after = n[idx + k.n.length];
        var ok = (before === ' ' || n.slice(Math.max(0, idx - 2), idx) === 'ال') && (after === ' ' || after === 'ا' || after === 'ي' || after === 'ه');
        if (!ok) continue;
      }
      if (out.indexOf(k.id) === -1) out.push(k.id);
    }
    return out;
  }
  function find(text) { var r = matchText(text); return r.length ? r[0] : null; }

  function svg(id, cls) {
    if (!id || !A[id]) return '';
    var bg = BG[h(id) % BG.length];
    return '<svg viewBox="0 0 100 100" class="k-art ' + (cls || '') + '" aria-hidden="true" focusable="false">'
      + '<rect x="2" y="2" width="96" height="96" rx="24" fill="' + bg + '"/>'
      + '<circle cx="14" cy="16" r="4" fill="#fff" opacity=".55"/>'
      + '<circle cx="86" cy="84" r="5" fill="#fff" opacity=".45"/>'
      + '<g>' + A[id]() + '</g></svg>';
  }
  function letter(ch) { return letterSVG(ch); }

  /* ---------- احتفال ---------- */
  var CONF = ['⭐', '🎉', '🌟', '✨', '🎈', '💫', '🏅'];
  function confetti(host, n) {
    if (!host) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div');
    box.className = 'k-confetti';
    var count = n || 26, i, s;
    for (i = 0; i < count; i++) {
      s = document.createElement('span');
      s.textContent = CONF[i % CONF.length];
      s.style.left = (Math.random() * 100) + '%';
      s.style.animationDelay = (Math.random() * .35).toFixed(2) + 's';
      s.style.fontSize = (14 + Math.random() * 18).toFixed(0) + 'px';
      s.style.setProperty('--dx', (Math.random() * 120 - 60).toFixed(0) + 'px');
      s.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      box.appendChild(s);
    }
    host.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2400);
  }

  window.KidsArt = {
    has: function (id) { return !!(id && A[id]); },
    ids: function () { return Object.keys(A); },
    svg: svg, letter: letter, find: find, matchAll: matchText,
    mascot: mascot, confetti: confetti, norm: norm, words: W
  };
})();
