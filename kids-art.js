/* العربية بذكاء — مكتبة رسوم الأطفال (نسخة تعبيرية ٣): مشاهد مرسومة بتفاصيل ووجوه معبّرة.
   Kids art library v3: expressive picture-book scenes, detailed characters, reacting mascot. */
(function () {
  'use strict';
  var INK = '#463427';
  var C = {
    coral: '#ff8a65', sun: '#ffd54f', mint: '#7ed6a5', sky: '#64b5f6', grape: '#b39ddb',
    pink: '#f48fb1', cream: '#fff3e0', leaf: '#9ccc65', peach: '#ffcc80', red: '#ef5350',
    brown: '#a1887f', white: '#ffffff', teal: '#4db6ac', orange: '#ffa726', grey: '#90a4ae',
    gold: '#ffca28', deep: '#5c6bc0', lime: '#c5e1a5', rose: '#f06292', sand: '#ffe0b2'
  };
  var A = {};
  var UID = 0;

  /* ---------- أدوات الرسم ---------- */
  function st(w) { return 'stroke="' + INK + '" stroke-width="' + (w || 2.05) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function sc(w, c) { return 'stroke="' + c + '" stroke-width="' + (w || 2.05) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function hash(s) { var x = 7, i; s = String(s || ''); for (i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 99991; return x; }
  function shade(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || (rx * 0.26).toFixed(1)) + '" fill="#3b2a1e" opacity=".11"/>';
  }
  function sp(x, y, r, c) {
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + (y - r * 0.22) + ' ' + (x + r) + ' ' + y
      + ' Q' + x + ' ' + (y + r * 0.22) + ' ' + x + ' ' + (y + r)
      + ' Q' + x + ' ' + (y + r * 0.22) + ' ' + (x - r) + ' ' + y
      + ' Q' + x + ' ' + (y - r * 0.22) + ' ' + x + ' ' + (y - r) + 'Z" fill="' + (c || C.sun) + '"/>';
  }
  function star(cx, cy, r, fill) {
    var p = '', i, a, rr;
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + Math.PI / 5 * i; rr = i % 2 ? r * 0.45 : r;
      p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
    }
    return '<path d="' + p + 'Z" fill="' + (fill || C.sun) + '" ' + st(1.8) + '/>';
  }
  function tuft(x, y, c) {
    return '<path d="M' + x + ' ' + y + ' q-3 -8 -7 -9 q3 7 3 9 M' + x + ' ' + y + ' q0 -9 -1 -12 q3 8 4 12 M' + x + ' ' + y
      + ' q4 -7 8 -8 q-4 6 -4 8Z" fill="' + (c || '#7cb342') + '"/>';
  }
  function puff(x, y, s, c, op) {
    c = c || '#fff';
    return '<g opacity="' + (op || 1) + '"><ellipse cx="' + x + '" cy="' + y + '" rx="' + (9 * s) + '" ry="' + (6.5 * s) + '" fill="' + c + '"/>'
      + '<ellipse cx="' + (x - 9 * s) + '" cy="' + (y + 2 * s) + '" rx="' + (6.5 * s) + '" ry="' + (4.6 * s) + '" fill="' + c + '"/>'
      + '<ellipse cx="' + (x + 9 * s) + '" cy="' + (y + 2.4 * s) + '" rx="' + (7.4 * s) + '" ry="' + (5.2 * s) + '" fill="' + c + '"/></g>';
  }
  function eye(x, y, r) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r * 0.86).toFixed(1) + '" ry="' + r + '" fill="#fff" ' + st(1.4) + '/>'
      + '<circle cx="' + x + '" cy="' + (y + r * 0.08).toFixed(1) + '" r="' + (r * 0.56).toFixed(1) + '" fill="' + INK + '"/>'
      + '<circle cx="' + (x - r * 0.22).toFixed(1) + '" cy="' + (y - r * 0.26).toFixed(1) + '" r="' + (r * 0.21).toFixed(1) + '" fill="#fff"/>'
      + '<circle cx="' + (x + r * 0.2).toFixed(1) + '" cy="' + (y + r * 0.3).toFixed(1) + '" r="' + (r * 0.11).toFixed(1) + '" fill="#fff" opacity=".7"/>';
  }
  function arc(x, y, w, up) {
    return '<path d="M' + (x - w) + ' ' + y + ' q' + w + ' ' + (up ? -w * 1.15 : w * 1.15) + ' ' + (w * 2) + ' 0" fill="none" ' + st(1.7) + '/>';
  }
  /* mood: happy | joy | wink | calm | sad | surprised | shy | sleep */
  function face(cx, cy, s, mood) {
    mood = mood || 'happy';
    var dx = s * 0.37, ey = cy - s * 0.1, r = s * 0.2, out = '';
    if (mood === 'joy' || mood === 'shy' || mood === 'laugh') {
      out += arc(cx - dx, ey, r * 0.9, true) + arc(cx + dx, ey, r * 0.9, true);
    } else if (mood === 'wink') {
      out += eye(cx - dx, ey, r) + arc(cx + dx, ey, r * 0.9, true);
    } else if (mood === 'sleep') {
      out += arc(cx - dx, ey, r * 0.95, false) + arc(cx + dx, ey, r * 0.95, false);
    } else {
      var big = mood === 'surprised' ? 1.22 : 1;
      out += eye(cx - dx, ey, r * big) + eye(cx + dx, ey, r * big);
    }
    /* الحواجب */
    if (mood !== 'joy' && mood !== 'laugh') {
      var by = ey - s * 0.42, bw = s * 0.24, tilt = mood === 'sad' ? s * 0.13 : mood === 'surprised' ? -s * 0.1 : s * 0.04;
      out += '<path d="M' + (cx - dx - bw) + ' ' + (by + tilt) + ' q' + bw + ' ' + (-s * 0.12) + ' ' + (bw * 2) + ' 0" fill="none" ' + st(1.5) + '/>'
        + '<path d="M' + (cx + dx - bw) + ' ' + (by + tilt) + ' q' + bw + ' ' + (-s * 0.12) + ' ' + (bw * 2) + ' 0" fill="none" ' + st(1.5) + '/>';
    }
    /* الفم */
    var my = cy + s * 0.3, mw = s * 0.3;
    if (mood === 'laugh' || mood === 'joy') {
      out += '<path d="M' + (cx - mw) + ' ' + my + ' q' + mw + ' ' + (s * 0.6) + ' ' + (mw * 2) + ' 0 q-' + mw + ' ' + (-s * 0.12) + ' -' + (mw * 2) + ' 0Z" fill="' + INK + '"/>'
        + '<path d="M' + (cx - mw * 0.45) + ' ' + (my + s * 0.26) + ' q' + (mw * 0.45) + ' ' + (s * 0.2) + ' ' + (mw * 0.9) + ' 0" fill="' + C.rose + '"/>';
    } else if (mood === 'sad') {
      out += '<path d="M' + (cx - mw * 0.8) + ' ' + (my + s * 0.12) + ' q' + (mw * 0.8) + ' ' + (-s * 0.28) + ' ' + (mw * 1.6) + ' 0" fill="none" ' + st(1.8) + '/>';
    } else if (mood === 'surprised') {
      out += '<ellipse cx="' + cx + '" cy="' + (my + s * 0.05) + '" rx="' + (s * 0.13) + '" ry="' + (s * 0.16) + '" fill="' + INK + '"/>';
    } else if (mood === 'calm') {
      out += '<path d="M' + (cx - mw * 0.6) + ' ' + my + ' h' + (mw * 1.2) + '" fill="none" ' + st(1.8) + '/>';
    } else {
      out += '<path d="M' + (cx - mw) + ' ' + (my - s * 0.04) + ' q' + mw + ' ' + (s * 0.36) + ' ' + (mw * 2) + ' 0" fill="none" ' + st(1.9) + '/>';
    }
    /* الخدود */
    if (mood !== 'sad') {
      out += '<circle cx="' + (cx - s * 0.68) + '" cy="' + (cy + s * 0.16) + '" r="' + (s * 0.17) + '" fill="#ff9f9f" opacity=".45"/>'
        + '<circle cx="' + (cx + s * 0.68) + '" cy="' + (cy + s * 0.16) + '" r="' + (s * 0.17) + '" fill="#ff9f9f" opacity=".45"/>';
    }
    return out;
  }
  function muzzle(cx, cy, rx, ry, col) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (col || '#fdf3e3') + '" ' + st(1.6) + '/>';
  }
  function nose(cx, cy, w, col) {
    return '<path d="M' + (cx - w) + ' ' + cy + ' q' + w + ' ' + (w * 0.9) + ' ' + (w * 2) + ' 0 q-' + w + ' ' + (w * 0.85) + ' -' + (w * 2) + ' 0Z" fill="' + (col || INK) + '"/>';
  }
  function tear(x, y, c) {
    return '<path d="M' + x + ' ' + y + ' q4 5 0 8 q-4 -3 0 -8Z" fill="' + (c || '#4fc3f7') + '" ' + st(1.2) + '/>';
  }
  function wing(x, y, s, c) {
    return '<path d="M' + x + ' ' + y + ' q' + (-14 * s) + ' ' + (-10 * s) + ' ' + (-18 * s) + ' ' + (2 * s) + ' q' + (10 * s) + ' ' + (7 * s) + ' ' + (18 * s) + ' ' + (-2 * s) + 'Z" fill="' + c + '" ' + st(1.8) + '/>';
  }
  function motion(x, y, r, c) {
    return '<path d="M' + x + ' ' + y + ' q' + r + ' ' + (-r * 0.7) + ' ' + (r * 1.5) + ' ' + (r * 0.1) + '" fill="none" ' + sc(2, c || '#ffd54f') + ' opacity=".9"/>';
  }

  /* ================= الحيوانات ================= */
  A.cat = function (v) {
    var fur = v % 2 ? '#f6a94a' : '#8d9aa8', belly = v % 2 ? '#ffe0b2' : '#dbe4ec';
    return shade(52, 87, 24)
      + '<path d="M70 76 q16 -2 14 -16 q-1 -8 -8 -7" fill="none" ' + sc(7, fur) + '/>'
      + '<ellipse cx="50" cy="66" rx="19" ry="15" fill="' + fur + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="70" rx="10" ry="9" fill="' + belly + '"/>'
      + '<ellipse cx="40" cy="82" rx="7" ry="5" fill="' + belly + '" ' + st(1.8) + '/><ellipse cx="60" cy="82" rx="7" ry="5" fill="' + belly + '" ' + st(1.8) + '/>'
      + '<path d="M32 48 l-2 -18 l16 10Z" fill="' + fur + '" ' + st() + '/>'
      + '<path d="M68 48 l2 -18 l-16 10Z" fill="' + fur + '" ' + st() + '/>'
      + '<path d="M34 46 l-1 -11 l9 6Z" fill="' + C.pink + '"/><path d="M66 46 l1 -11 l-9 6Z" fill="' + C.pink + '"/>'
      + '<circle cx="50" cy="48" r="17" fill="' + fur + '" ' + st() + '/>'
      + face(50, 46, 12, v % 3 === 0 ? 'wink' : v % 3 === 1 ? 'joy' : 'happy')
      + nose(50, 52, 2.6, C.rose)
      + '<path d="M50 55 v3 M50 58 q-4 4 -7 0 M50 58 q4 4 7 0" fill="none" ' + st(1.5) + '/>'
      + '<path d="M30 50 h-9 M30 55 h-9 M70 50 h9 M70 55 h9" ' + sc(1.4, '#fff') + '/>'
      + (v % 3 === 2 ? '<circle cx="76" cy="80" r="7" fill="' + C.pink + '" ' + st(1.6) + '/><path d="M70 78 q6 6 12 4" fill="none" ' + sc(1.4, '#fff') + '/>' : sp(78, 30, 4));
  };
  A.dog = function (v) {
    var fur = v % 2 ? '#c8a27a' : '#a1887f';
    return shade(50, 88, 25)
      + '<path d="M68 74 q14 0 12 -12" fill="none" ' + sc(6, fur) + '/>'
      + '<ellipse cx="50" cy="68" rx="19" ry="14" fill="' + fur + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="72" rx="9" ry="7" fill="#f5e6d3"/>'
      + '<ellipse cx="39" cy="82" rx="7" ry="5" fill="#f5e6d3" ' + st(1.8) + '/><ellipse cx="61" cy="82" rx="7" ry="5" fill="#f5e6d3" ' + st(1.8) + '/>'
      + '<ellipse cx="32" cy="50" rx="7" ry="13" fill="#8d6e63" ' + st() + '/><ellipse cx="68" cy="50" rx="7" ry="13" fill="#8d6e63" ' + st() + '/>'
      + '<circle cx="50" cy="44" r="18" fill="' + fur + '" ' + st() + '/>'
      + '<path d="M40 32 q10 -6 20 0 q-2 8 -10 8 q-8 0 -10 -8Z" fill="#f5e6d3"/>'
      + muzzle(50, 54, 9, 7)
      + face(50, 42, 12, v % 3 === 0 ? 'joy' : 'happy')
      + nose(50, 51, 3.2)
      + '<path d="M50 55 v3 M50 58 q-4 4 -7 0 M50 58 q4 4 7 0" fill="none" ' + st(1.5) + '/>'
      + '<path d="M50 62 q4 4 0 6 q-4 -2 0 -6" fill="' + C.rose + '"/>'
      + (v % 3 === 0 ? '<g transform="rotate(-18 22 78)"><rect x="12" y="74" width="20" height="6" rx="3" fill="#fff8e1" ' + st(1.6) + '/><circle cx="12" cy="74" r="3.4" fill="#fff8e1" ' + st(1.4) + '/><circle cx="12" cy="80" r="3.4" fill="#fff8e1" ' + st(1.4) + '/></g>' : motion(76, 70, 7, '#ffd54f'));
  };
  A.lion = function (v) {
    var m = '', i, a;
    for (i = 0; i < 14; i++) {
      a = Math.PI * 2 / 14 * i;
      m += '<circle cx="' + (50 + Math.cos(a) * 25).toFixed(1) + '" cy="' + (42 + Math.sin(a) * 25).toFixed(1) + '" r="7.5" fill="' + (i % 2 ? '#ff9800' : '#ffb74d') + '" ' + st(1.5) + '/>';
    }
    return shade(50, 88, 26) + m
      + '<ellipse cx="50" cy="74" rx="17" ry="12" fill="' + C.sun + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="77" rx="8" ry="6" fill="#ffe9a8"/>'
      + '<circle cx="50" cy="42" r="19" fill="' + C.sun + '" ' + st() + '/>'
      + muzzle(50, 51, 9, 7)
      + face(50, 40, 12, v % 2 ? 'joy' : 'happy')
      + nose(50, 47, 3.2)
      + '<path d="M50 51 v3 M50 54 q-5 5 -8 0 M50 54 q5 5 8 0" fill="none" ' + st(1.5) + '/>'
      + '<circle cx="34" cy="34" r="3" fill="' + C.orange + '"/><circle cx="66" cy="34" r="3" fill="' + C.orange + '"/>';
  };
  A.elephant = function (v) {
    return shade(50, 89, 27)
      + '<ellipse cx="54" cy="66" rx="24" ry="19" fill="#9aa8b3" ' + st() + '/>'
      + '<circle cx="42" cy="40" r="19" fill="#b3bfc9" ' + st() + '/>'
      + '<ellipse cx="24" cy="42" rx="12" ry="16" fill="#b3bfc9" ' + st() + '/>'
      + '<ellipse cx="24" cy="42" rx="7" ry="10" fill="#e8c7c0"/>'
      + '<path d="M58 48 q12 4 10 16 q-2 10 -12 8 q-7 -2 -3 -8 q3 -4 1 -8" fill="#b3bfc9" ' + st() + '/>'
      + '<path d="M40 72 v12 M54 74 v10 M68 72 v12" ' + sc(4.4, '#8fa0ad') + '/>'
      + '<path d="M36 66 q6 4 12 0" fill="none" ' + sc(1.6, '#8fa0ad') + '/>'
      + face(44, 38, 11, v % 2 ? 'joy' : 'happy')
      + '<path d="M62 26 q4 -6 8 -2" fill="none" ' + st(1.8) + '/>'
      + sp(74, 22, 4.5);
  };
  A.rabbit = function (v) {
    return shade(50, 88, 22)
      + '<ellipse cx="50" cy="70" rx="19" ry="16" fill="#fffdf9" ' + st() + '/>'
      + '<ellipse cx="50" cy="74" rx="10" ry="9" fill="#f6e3e6"/>'
      + '<ellipse cx="40" cy="84" rx="6" ry="4" fill="#f6e3e6" ' + st(1.6) + '/><ellipse cx="60" cy="84" rx="6" ry="4" fill="#f6e3e6" ' + st(1.6) + '/>'
      + '<path d="M42 40 q-7 -14 -2 -22 q8 6 8 20Z" fill="#fffdf9" ' + st() + '/>'
      + '<path d="M58 40 q7 -14 2 -22 q-8 6 -8 20Z" fill="#fffdf9" ' + st() + '/>'
      + '<path d="M42 34 q-3 -8 -1 -12 q4 4 4 11Z" fill="' + C.pink + '"/>'
      + '<path d="M58 34 q3 -8 1 -12 q-4 4 -4 11Z" fill="' + C.pink + '"/>'
      + '<circle cx="50" cy="50" r="17" fill="#fffdf9" ' + st() + '/>'
      + face(50, 48, 11, v % 2 ? 'joy' : 'happy')
      + nose(50, 54, 2.4, C.rose)
      + '<path d="M50 56 v2 M50 58 q-4 4 -7 0 M50 58 q4 4 7 0" fill="none" ' + st(1.4) + '/>'
      + (v % 2 ? '<path d="M76 66 l6 -6 M78 72 l7 -2" ' + sc(2.4, C.orange) + '/>' : sp(24, 28, 4));
  };
  A.fish = function (v) {
    return '<path d="M10 78 q14 -8 28 0 q14 8 28 0 q10 -5 20 0 v14 H10Z" fill="#8ed6f0" opacity=".55"/>'
      + shade(50, 72, 22)
      + '<path d="M20 50 q16 -22 42 -12 q14 5 14 12 q0 7 -14 12 q-26 10 -42 -12Z" fill="' + (v % 2 ? '#ffb74d' : '#4fc3f7') + '" ' + st() + '/>'
      + '<path d="M20 50 l-12 -13 v26Z" fill="' + (v % 2 ? '#ffa726' : '#29b6f6') + '" ' + st() + '/>'
      + '<path d="M42 38 q6 -12 14 -6 q-6 6 -6 10" fill="' + (v % 2 ? '#ffcc80' : '#81d4fa') + '" ' + st(1.8) + '/>'
      + '<path d="M44 46 q10 6 0 12" fill="none" ' + st(1.6) + '/>'
      + '<ellipse cx="64" cy="46" rx="6" ry="5.4" fill="#fff" ' + st(1.4) + '/><circle cx="65" cy="46" r="3" fill="' + INK + '"/><circle cx="64" cy="44.6" r="1.1" fill="#fff"/>'
      + '<path d="M74 52 q4 3 0 6" fill="none" ' + st(1.6) + '/>'
      + '<circle cx="84" cy="30" r="4" fill="none" ' + sc(1.8, '#b3e5fc') + '/><circle cx="90" cy="18" r="2.6" fill="none" ' + sc(1.8, '#b3e5fc') + '/>';
  };
  A.bird = function (v) {
    return shade(50, 88, 20)
      + '<path d="M30 84 q0 -22 20 -22 q18 0 18 20" fill="' + (v % 2 ? C.sky : '#7ec8e3') + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="60" rx="18" ry="15" fill="' + (v % 2 ? '#90caf9' : '#7ec8e3') + '" ' + st() + '/>'
      + '<ellipse cx="52" cy="64" rx="9" ry="8" fill="#fff3c4"/>'
      + wing(38, 58, 1, '#4a90c2')
      + '<circle cx="64" cy="38" r="12" fill="#a7d8f0" ' + st() + '/>'
      + '<path d="M60 28 q-4 -8 2 -10 q4 6 2 10Z" fill="#4a90c2"/>'
      + '<path d="M75 39 l10 4 -10 4Z" fill="' + C.orange + '" ' + st(1.6) + '/>'
      + face(64, 37, 8, v % 2 ? 'wink' : 'happy')
      + '<path d="M44 78 v6 M56 78 v6" ' + sc(2.4, C.orange) + '/>'
      + '<path d="M34 78 h12 M54 78 h12" ' + sc(2.4, C.orange) + '/>';
  };
  A.duck = function (v) {
    return '<path d="M14 80 q12 -7 24 0 q12 7 24 0 q10 -6 22 0 v12 H14Z" fill="#8ed6f0" opacity=".6"/>'
      + shade(50, 80, 24)
      + '<ellipse cx="48" cy="64" rx="24" ry="17" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M30 60 q10 -9 20 0 q-10 9 -20 0Z" fill="#fff3c4"/>'
      + wing(34, 62, 1, '#ffca28')
      + '<circle cx="64" cy="38" r="13" fill="#ffe082" ' + st() + '/>'
      + '<path d="M56 26 q4 -7 9 -4" fill="none" ' + st(1.8) + '/>'
      + '<path d="M76 37 l12 5 -12 5Z" fill="' + C.orange + '" ' + st(1.6) + '/>'
      + face(65, 36, 8.5, v % 2 ? 'joy' : 'happy')
      + '<path d="M20 74 q8 -5 16 0" fill="none" ' + sc(2, '#4fc3f7') + '/>';
  };
  A.camel = function (v) {
    return shade(50, 88, 26)
      + '<ellipse cx="42" cy="62" rx="26" ry="15" fill="#f0d0a0" ' + st() + '/>'
      + '<path d="M30 52 q12 -18 24 -1" fill="#f0d0a0" ' + st() + '/>'
      + '<path d="M64 54 q8 -8 6 -20 q-1 -10 8 -11" fill="none" ' + sc(9, '#f0d0a0') + '/>'
      + '<path d="M64 54 q8 -8 6 -20 q-1 -10 8 -11" fill="none" ' + sc(2, INK) + '/>'
      + '<ellipse cx="80" cy="21" rx="11" ry="8" fill="#f7dcb4" ' + st() + '/>'
      + '<path d="M72 15 l-2 -6 M80 13 l1 -6" ' + sc(1.8, INK) + '/>'
      + '<circle cx="84" cy="20" r="1.9" fill="' + INK + '"/><circle cx="83.4" cy="19.4" r=".7" fill="#fff"/>'
      + '<path d="M88 24 q4 4 1 7" fill="none" ' + st(1.6) + '/>'
      + '<path d="M22 74 v12 M36 76 v10 M52 76 v10 M66 74 v12" ' + sc(4.2, '#e0b98a') + '/>'
      + '<path d="M18 60 q-7 4 -5 11" fill="none" ' + sc(2.4, INK) + '/>'
      + '<path d="M26 58 q6 3 12 0 M38 64 q6 3 12 0" fill="none" ' + sc(1.4, '#d7ab74') + '/>';
  };
  A.cow = function (v) {
    return shade(50, 88, 26)
      + '<ellipse cx="50" cy="64" rx="24" ry="18" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M36 58 q6 -4 10 2 q-6 6 -10 -2Z" fill="#8d6e63"/><path d="M60 70 q7 -3 9 3 q-7 4 -9 -3Z" fill="#8d6e63"/>'
      + '<ellipse cx="38" cy="84" rx="6" ry="5" fill="#f7cfd8" ' + st(1.6) + '/><ellipse cx="62" cy="84" rx="6" ry="5" fill="#f7cfd8" ' + st(1.6) + '/>'
      + '<circle cx="50" cy="36" r="17" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M36 24 q-9 -7 -3 -12 q7 4 6 11Z" fill="#ffcc80" ' + st(1.8) + '/><path d="M64 24 q9 -7 3 -12 q-7 4 -6 11Z" fill="#ffcc80" ' + st(1.8) + '/>'
      + '<ellipse cx="28" cy="34" rx="5" ry="7" fill="#f7cfd8" ' + st(1.6) + '/><ellipse cx="72" cy="34" rx="5" ry="7" fill="#f7cfd8" ' + st(1.6) + '/>'
      + face(50, 32, 11, v % 2 ? 'joy' : 'happy')
      + muzzle(50, 44, 10, 7, '#ffd9e0')
      + '<circle cx="46" cy="43" r="1.7" fill="' + INK + '"/><circle cx="54" cy="43" r="1.7" fill="' + INK + '"/>';
  };
  A.sheep = function (v) {
    var w = '', i, a;
    for (i = 0; i < 9; i++) { a = Math.PI * 2 / 9 * i; w += '<circle cx="' + (50 + Math.cos(a) * 17).toFixed(1) + '" cy="' + (56 + Math.sin(a) * 14).toFixed(1) + '" r="9" fill="#fffdf9" ' + st(1.8) + '/>'; }
    return shade(50, 88, 24) + w
      + '<ellipse cx="50" cy="58" rx="15" ry="13" fill="#fffdf9" ' + st(1.8) + '/>'
      + '<path d="M38 70 v12 M48 72 v10 M60 72 v10 M70 70 v12" ' + sc(3.4, '#9e8f83') + '/>'
      + '<ellipse cx="50" cy="30" rx="12" ry="11" fill="#e8d9c8" ' + st() + '/>'
      + '<path d="M38 24 q-6 -5 -9 0 q4 4 9 2Z" fill="#e8d9c8" ' + st(1.6) + '/><path d="M62 24 q6 -5 9 0 q-4 4 -9 2Z" fill="#e8d9c8" ' + st(1.6) + '/>'
      + face(50, 28, 9, v % 2 ? 'joy' : 'happy')
      + nose(50, 34, 2.2, C.rose)
      + sp(76, 30, 4);
  };
  A.horse = function (v) {
    return shade(50, 89, 26)
      + '<ellipse cx="46" cy="62" rx="22" ry="15" fill="#a1683f" ' + st() + '/>'
      + '<path d="M62 54 q12 -10 8 -24 q-3 -9 -12 -6" fill="#a1683f" ' + st() + '/>'
      + '<path d="M58 26 q-3 -12 4 -16 q2 8 6 10 q6 2 4 10" fill="#7b4a22" ' + st(1.8) + '/>'
      + '<ellipse cx="64" cy="22" rx="10" ry="7.5" fill="#b5794a" ' + st() + '/>'
      + '<ellipse cx="69" cy="24" rx="6" ry="5" fill="#e8c9a6" ' + st(1.4) + '/>'
      + '<circle cx="62" cy="20" r="2" fill="' + INK + '"/><circle cx="61.4" cy="19.4" r=".7" fill="#fff"/>'
      + '<path d="M74 26 q3 3 0 6" fill="none" ' + st(1.5) + '/>'
      + '<path d="M28 76 v11 M42 78 v9 M58 78 v9 M70 76 v11" ' + sc(4, '#8d5524') + '/>'
      + '<path d="M26 56 q-8 6 -6 14" fill="none" ' + sc(3, '#7b4a22') + '/>'
      + '<path d="M34 56 q8 4 16 0" fill="none" ' + sc(1.4, '#8d5524') + '/>';
  };
  A.wolf = function (v) {
    return shade(50, 88, 24)
      + '<ellipse cx="50" cy="70" rx="20" ry="15" fill="#8e9aa6" ' + st() + '/>'
      + '<ellipse cx="50" cy="74" rx="10" ry="8" fill="#cfd8dc"/>'
      + '<path d="M32 44 l-4 -20 l16 10Z" fill="#8e9aa6" ' + st() + '/>'
      + '<path d="M68 44 l4 -20 l-16 10Z" fill="#8e9aa6" ' + st() + '/>'
      + '<path d="M34 40 l-2 -11 l9 6Z" fill="#b0bec5"/><path d="M66 40 l2 -11 l-9 6Z" fill="#b0bec5"/>'
      + '<circle cx="50" cy="44" r="18" fill="#9aa5b1" ' + st() + '/>'
      + muzzle(50, 54, 9, 7, '#e6edf2')
      + face(50, 42, 11, v % 2 ? 'happy' : 'calm')
      + nose(50, 51, 3.2)
      + '<path d="M50 55 v3 M50 58 q-4 4 -7 0 M50 58 q4 4 7 0" fill="none" ' + st(1.5) + '/>'
      + '<path d="M40 60 q0 8 4 8 M60 60 q0 8 -4 8" fill="none" ' + st(1.4) + '/>';
  };
  A.fox = function (v) {
    return shade(50, 88, 24)
      + '<path d="M66 76 q20 -4 18 -22 q-12 6 -18 4" fill="#ff8a65" ' + st() + '/>'
      + '<path d="M82 56 q-4 10 -12 14" fill="none" ' + sc(1.6, '#fff') + '/>'
      + '<ellipse cx="48" cy="70" rx="17" ry="13" fill="#ff8a65" ' + st() + '/>'
      + '<ellipse cx="48" cy="73" rx="9" ry="7" fill="#fff5ee"/>'
      + '<path d="M34 42 l-3 -18 l15 9Z" fill="#ff8a65" ' + st() + '/>'
      + '<path d="M64 42 l3 -18 l-15 9Z" fill="#ff8a65" ' + st() + '/>'
      + '<path d="M36 38 l-2 -10 l8 5Z" fill="#3b2a1e" opacity=".55"/><path d="M62 38 l2 -10 l-8 5Z" fill="#3b2a1e" opacity=".55"/>'
      + '<circle cx="49" cy="44" r="17" fill="#ff8a65" ' + st() + '/>'
      + '<path d="M49 48 q-11 0 -11 8 q11 8 22 0 q0 -8 -11 -8Z" fill="#fffaf5" ' + st(1.6) + '/>'
      + face(49, 40, 11, v % 2 ? 'wink' : 'happy')
      + '<circle cx="49" cy="55" r="2.8" fill="' + INK + '"/>'
      + '<path d="M49 58 v2" ' + st(1.4) + '/>';
  };
  A.monkey = function (v) {
    return shade(50, 88, 22)
      + '<path d="M66 74 q18 4 16 -12" fill="none" ' + sc(5, '#8d6e63') + '/>'
      + '<ellipse cx="50" cy="70" rx="16" ry="14" fill="#8d6e63" ' + st() + '/>'
      + '<ellipse cx="50" cy="73" rx="9" ry="8" fill="#d7b49a"/>'
      + '<circle cx="30" cy="44" r="7.5" fill="#a1887f" ' + st() + '/><circle cx="70" cy="44" r="7.5" fill="#a1887f" ' + st() + '/>'
      + '<circle cx="50" cy="44" r="17" fill="#8d6e63" ' + st() + '/>'
      + '<ellipse cx="50" cy="48" rx="13" ry="12" fill="#f0c9a8" ' + st(1.4) + '/>'
      + face(50, 44, 11, v % 2 ? 'joy' : 'happy')
      + '<ellipse cx="47" cy="52" rx="1.6" ry="1.2" fill="' + INK + '"/><ellipse cx="53" cy="52" rx="1.6" ry="1.2" fill="' + INK + '"/>'
      + '<path d="M44 57 q6 5 12 0" fill="none" ' + st(1.6) + '/>';
  };
  A.bee = function (v) {
    return '<path d="M12 30 q10 -4 16 4" fill="none" ' + sc(1.6, '#ffe082') + '/>'
      + shade(50, 82, 20)
      + '<ellipse cx="38" cy="34" rx="13" ry="9" fill="#e8f4fd" opacity=".9" ' + st(1.6) + '/>'
      + '<ellipse cx="62" cy="32" rx="13" ry="9" fill="#e8f4fd" opacity=".9" ' + st(1.6) + '/>'
      + '<ellipse cx="50" cy="58" rx="20" ry="15" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M40 46 q-2 12 0 22 M52 44 q-2 14 0 26 M64 47 q-1 12 0 20" ' + sc(4, INK) + '/>'
      + '<circle cx="34" cy="54" r="9" fill="#ffe082" ' + st() + '/>'
      + '<circle cx="33" cy="52" r="2.4" fill="' + INK + '"/><circle cx="32.4" cy="51.4" r=".8" fill="#fff"/>'
      + '<path d="M26 46 q-3 -7 1 -9 M30 45 q-1 -8 4 -9" fill="none" ' + st(1.6) + '/>'
      + '<path d="M24 60 q5 4 10 1" fill="none" ' + st(1.6) + '/>'
      + '<path d="M70 58 l8 4" ' + sc(2, INK) + '/>'
      + sp(74, 24, 4, '#fff59d');
  };
  A.butterfly = function (v) {
    var c1 = v % 2 ? '#f06292' : '#9575cd', c2 = v % 2 ? '#ba68c8' : '#4fc3f7';
    return '<path d="M50 46 q-26 -24 -32 -6 q-6 18 26 16Z" fill="' + c1 + '" ' + st() + '/>'
      + '<path d="M50 46 q26 -24 32 -6 q6 18 -26 16Z" fill="' + c1 + '" ' + st() + '/>'
      + '<path d="M50 58 q-22 6 -20 20 q12 6 20 -10Z" fill="' + c2 + '" ' + st() + '/>'
      + '<path d="M50 58 q22 6 20 20 q-12 6 -20 -10Z" fill="' + c2 + '" ' + st() + '/>'
      + '<circle cx="34" cy="44" r="4" fill="#fff" opacity=".7"/><circle cx="66" cy="44" r="4" fill="#fff" opacity=".7"/>'
      + '<ellipse cx="50" cy="56" rx="3.4" ry="15" fill="' + INK + '"/>'
      + '<circle cx="50" cy="40" r="4.6" fill="' + INK + '"/>'
      + '<path d="M48 36 q-6 -10 -13 -12 M52 36 q6 -10 13 -12" ' + st(1.6) + '/>'
      + '<circle cx="35" cy="24" r="1.8" fill="' + INK + '"/><circle cx="65" cy="24" r="1.8" fill="' + INK + '"/>'
      + sp(20, 60, 4) + sp(80, 74, 3.4);
  };
  A.rooster = function (v) {
    return shade(50, 88, 22)
      + '<path d="M30 60 q-20 -8 -22 -26 q16 4 22 12" fill="#5c6bc0" ' + st() + '/>'
      + '<path d="M32 68 q-18 2 -22 -10 q14 -6 22 -1" fill="#26a69a" ' + st() + '/>'
      + '<ellipse cx="50" cy="60" rx="19" ry="17" fill="#fff8e1" ' + st() + '/>'
      + '<path d="M36 56 q10 -8 20 0 q-10 9 -20 0Z" fill="#ffe0b2"/>'
      + '<circle cx="62" cy="36" r="12" fill="#fff8e1" ' + st() + '/>'
      + '<path d="M52 26 q4 -13 9 -2 q6 -9 8 3 q8 -3 2 8Z" fill="' + C.red + '" ' + st(1.6) + '/>'
      + '<path d="M73 36 l10 5 -10 5Z" fill="' + C.orange + '" ' + st(1.5) + '/>'
      + '<path d="M66 46 q-2 6 2 6" fill="none" ' + st(1.4) + '/>'
      + face(63, 34, 8.5, 'happy')
      + '<path d="M42 76 v8 M56 76 v8" ' + sc(2.6, C.orange) + '/>'
      + '<path d="M36 76 h12 M52 76 h12" ' + sc(2.6, C.orange) + '/>';
  };
  A.whale = function (v) {
    return '<path d="M10 74 q16 -9 32 0 q16 9 32 0 q8 -4 16 0 v16 H10Z" fill="#8ed6f0" opacity=".5"/>'
      + '<path d="M16 56 q12 -26 42 -22 q24 3 28 14 q4 12 -12 17 q-32 10 -58 -9Z" fill="' + (v % 2 ? '#4fc3f7' : '#5c9fd6') + '" ' + st() + '/>'
      + '<path d="M84 54 q12 -11 15 -2 q-9 6 -13 8" fill="#5c9fd6" ' + st(1.8) + '/>'
      + '<path d="M40 62 q12 6 24 1" fill="none" ' + sc(1.6, '#2b6f9e') + '/>'
      + '<circle cx="32" cy="50" r="3.6" fill="' + INK + '"/><circle cx="31" cy="49" r="1.2" fill="#fff"/>'
      + '<path d="M30 38 q-3 -15 3 -20 M37 39 q3 -13 9 -17" fill="none" ' + sc(2.6, '#b3e5fc') + '/>'
      + '<path d="M44 50 q6 4 0 9" fill="none" ' + st(1.5) + '/>'
      + sp(74, 34, 4, '#e1f5fe');
  };
  A.octopus = function (v) {
    return '<path d="M26 52 q0 -28 24 -28 q24 0 24 28 v14" fill="' + (v % 2 ? '#b39ddb' : '#f48fb1') + '" ' + st() + '/>'
      + '<path d="M30 58 q-9 12 -3 24 q7 -4 8 -14 M43 60 q-5 12 1 24 q7 -5 5 -20 M57 60 q5 12 -1 24 q-7 -5 -5 -20 M70 58 q9 12 3 24 q-7 -4 -8 -14" fill="none" ' + sc(6, v % 2 ? '#b39ddb' : '#f48fb1') + '/>'
      + '<path d="M30 58 q-9 12 -3 24 M43 60 q-5 12 1 24 M57 60 q5 12 -1 24 M70 58 q9 12 3 24" fill="none" ' + sc(1.6, INK) + '/>'
      + face(50, 42, 13, v % 2 ? 'joy' : 'happy')
      + '<circle cx="36" cy="50" r="3" fill="#fff" opacity=".4"/><circle cx="64" cy="50" r="3" fill="#fff" opacity=".4"/>';
  };
  A.frog = function (v) {
    return shade(50, 88, 26)
      + '<ellipse cx="50" cy="64" rx="25" ry="19" fill="' + (v % 2 ? '#8bc34a' : '#7ed6a5') + '" ' + st() + '/>'
      + '<ellipse cx="50" cy="70" rx="14" ry="10" fill="#e8f7d8"/>'
      + '<circle cx="35" cy="34" r="10" fill="#fff" ' + st() + '/><circle cx="65" cy="34" r="10" fill="#fff" ' + st() + '/>'
      + '<circle cx="35" cy="35" r="4.6" fill="' + INK + '"/><circle cx="65" cy="35" r="4.6" fill="' + INK + '"/>'
      + '<circle cx="33.4" cy="33.4" r="1.5" fill="#fff"/><circle cx="63.4" cy="33.4" r="1.5" fill="#fff"/>'
      + '<path d="M36 56 q14 14 28 0" fill="none" ' + st(2.2) + '/>'
      + '<circle cx="30" cy="76" r="6" fill="#7ed6a5" ' + st(1.8) + '/><circle cx="70" cy="76" r="6" fill="#7ed6a5" ' + st(1.8) + '/>'
      + '<circle cx="30" cy="52" r="3" fill="#ff9f9f" opacity=".5"/><circle cx="70" cy="52" r="3" fill="#ff9f9f" opacity=".5"/>';
  };
  A.giraffe = function (v) {
    return shade(50, 89, 26)
      + '<ellipse cx="44" cy="70" rx="23" ry="14" fill="' + C.sun + '" ' + st() + '/>'
      + '<path d="M28 82 v8 M40 84 v7 M54 84 v7 M64 82 v8" ' + sc(4, '#e0a800') + '/>'
      + '<path d="M62 64 q10 -6 12 -22 q1 -9 -4 -13" fill="none" ' + sc(9, C.sun) + '/>'
      + '<path d="M62 64 q10 -6 12 -22 q1 -9 -4 -13" fill="none" ' + sc(1.6, INK) + '/>'
      + '<ellipse cx="72" cy="25" rx="11" ry="8" fill="#ffe082" ' + st() + '/>'
      + '<path d="M65 18 l-3 -8 M74 17 l1 -9" ' + sc(2, INK) + '/><circle cx="65" cy="10" r="2" fill="#ff9800"/><circle cx="75" cy="8" r="2" fill="#ff9800"/>'
      + '<circle cx="65" cy="23" r="2.2" fill="' + INK + '"/><circle cx="64.4" cy="22.4" r=".8" fill="#fff"/>'
      + '<path d="M82 28 q5 2 3 7" fill="none" ' + st(1.6) + '/>'
      + '<circle cx="32" cy="64" r="4" fill="#ffb300"/><circle cx="46" cy="72" r="4.4" fill="#ffb300"/><circle cx="58" cy="64" r="3.6" fill="#ffb300"/>'
      + '<path d="M20 68 q-8 -2 -8 -9" fill="none" ' + sc(2.4, INK) + '/>';
  };

  /* ================= الطعام ================= */
  A.apple = function (v) {
    return shade(50, 88, 20)
      + '<path d="M50 36 q-24 -15 -32 8 q-8 26 12 40 q10 7 20 1 q10 6 20 -1 q20 -14 12 -40 q-8 -23 -32 -8Z" fill="' + (v % 2 ? '#e53935' : '#ef5350') + '" ' + st() + '/>'
      + '<path d="M34 48 q-5 12 2 22" fill="none" ' + sc(3.4, '#fff') + ' opacity=".55"/>'
      + '<path d="M50 36 q1 -14 11 -18" fill="none" ' + sc(3.2, '#6d4c41') + '/>'
      + '<path d="M55 27 q15 -13 24 -2 q-13 11 -24 2Z" fill="#7cb342" ' + st(1.8) + '/>'
      + '<path d="M60 25 q9 -4 14 -1" fill="none" ' + sc(1.2, '#558b2f') + '/>'
      + face(50, 60, 10, v % 2 ? 'joy' : 'happy')
      + sp(24, 30, 4, '#fff59d');
  };
  A.lemon = function (v) {
    return shade(50, 86, 22)
      + '<ellipse cx="50" cy="56" rx="26" ry="21" fill="#ffd93b" ' + st() + '/>'
      + '<path d="M24 56 q-7 -3 0 -7 M76 56 q7 -3 0 -7" fill="#ffd93b" ' + st(1.8) + '/>'
      + '<path d="M38 44 q12 -7 22 0" fill="none" ' + sc(2.4, '#fff') + ' opacity=".7"/>'
      + '<path d="M52 36 q9 -13 18 -6 q-7 9 -18 6Z" fill="#8bc34a" ' + st(1.8) + '/>'
      + face(50, 58, 10, 'happy')
      + '<path d="M78 70 q6 6 0 10 q-6 -4 0 -10Z" fill="#fff59d" ' + st(1.4) + '/>';
  };
  A.banana = function (v) {
    return shade(50, 88, 22)
      + '<path d="M22 30 q4 42 34 46 q24 3 28 -18 q-14 10 -32 4 q-22 -8 -24 -32Z" fill="#ffe082" ' + st() + '/>'
      + '<path d="M26 34 q4 34 30 40" fill="none" ' + sc(2.6, '#fff9c4') + '/>'
      + '<path d="M24 30 q-5 -9 4 -11 q5 8 -4 11Z" fill="#8d6e63" ' + st(1.6) + '/>'
      + '<path d="M84 58 q4 -4 3 -9" fill="none" ' + sc(2.2, '#8d6e63') + '/>'
      + face(46, 60, 9, v % 2 ? 'wink' : 'happy')
      + sp(26, 20, 4);
  };
  A.orange = function (v) {
    return shade(50, 88, 22)
      + '<circle cx="50" cy="56" r="25" fill="' + C.orange + '" ' + st() + '/>'
      + '<path d="M50 31 q-2 -10 8 -14" fill="none" ' + sc(3, '#6d4c41') + '/>'
      + '<path d="M55 25 q14 -11 23 -1 q-12 9 -23 1Z" fill="#7cb342" ' + st(1.8) + '/>'
      + '<path d="M50 33 v46 M27 56 h46 M34 40 l32 32 M66 40 l-32 32" ' + sc(1.4, '#e65100') + ' opacity=".35"/>'
      + face(50, 56, 10, v % 2 ? 'joy' : 'happy')
      + '<path d="M78 74 q5 5 0 9 q-5 -4 0 -9Z" fill="#ffcc80" ' + st(1.4) + '/>';
  };
  A.dates = function (v) {
    return shade(50, 84, 24)
      + '<ellipse cx="50" cy="78" rx="30" ry="7" fill="#f5e6c8" ' + st(2) + '/>'
      + '<ellipse cx="50" cy="76" rx="22" ry="5" fill="#fff8ec"/>'
      + '<ellipse cx="34" cy="62" rx="10" ry="14" fill="#8d5524" ' + st() + '/>'
      + '<ellipse cx="54" cy="66" rx="10" ry="14" fill="#a1683f" ' + st() + '/>'
      + '<ellipse cx="46" cy="44" rx="10" ry="14" fill="#6d4c41" ' + st() + '/>'
      + '<ellipse cx="31" cy="58" rx="3" ry="5" fill="#fff" opacity=".3"/>'
      + '<path d="M46 31 q0 -8 8 -12" fill="none" ' + sc(2.4, '#4e342e') + '/>'
      + '<path d="M54 19 q12 -8 21 -2 q-11 9 -21 2Z" fill="#8bc34a" ' + st(1.6) + '/>'
      + sp(74, 40, 4.5) + sp(26, 34, 3.4, '#ffe082');
  };
  A.grapes = function (v) {
    var pts = [[50, 40], [40, 52], [60, 52], [32, 64], [50, 64], [68, 64], [42, 76], [58, 76]], g = '', i;
    for (i = 0; i < pts.length; i++) {
      g += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="9" fill="' + (i % 2 ? '#9575cd' : '#b39ddb') + '" ' + st(1.8) + '/>'
        + '<circle cx="' + (pts[i][0] - 3) + '" cy="' + (pts[i][1] - 3) + '" r="2" fill="#fff" opacity=".5"/>';
    }
    return shade(50, 86, 20) + g
      + '<path d="M50 32 q-2 -11 9 -15" fill="none" ' + sc(3, '#6d4c41') + '/>'
      + '<path d="M56 21 q15 -10 24 -1 q-13 10 -24 1Z" fill="#8bc34a" ' + st(1.8) + '/>'
      + '<path d="M50 78 q6 8 0 12" fill="none" ' + sc(2.2, '#7cb342') + '/>';
  };
  A.bread = function (v) {
    return shade(50, 84, 26)
      + '<path d="M20 62 q0 -26 30 -26 q30 0 30 26 q0 16 -30 16 q-30 0 -30 -16Z" fill="#d7a86e" ' + st() + '/>'
      + '<path d="M20 62 q0 -26 30 -26 q30 0 30 26" fill="#e8c091"/>'
      + '<path d="M32 48 q7 10 2 18 M48 44 q7 12 2 20 M64 46 q7 10 2 18" fill="none" ' + sc(2.4, '#a1683f') + '/>'
      + '<path d="M26 66 h48" ' + sc(1.6, '#b98550') + '/>'
      + '<path d="M44 34 q-4 -10 2 -14 M56 34 q4 -10 -2 -14" fill="none" ' + sc(2, '#fff') + ' opacity=".85"/>'
      + face(50, 58, 9, v % 2 ? 'joy' : 'happy');
  };
  A.milk = function (v) {
    return shade(46, 88, 20)
      + '<path d="M34 34 h18 l10 12 v34 q0 4 -4 4 H34 q-4 0 -4 -4 V46Z" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M34 46 h28" ' + sc(1.6, '#cfe3f2') + '/>'
      + '<rect x="36" y="56" width="22" height="20" rx="5" fill="#64b5f6" opacity=".45"/>'
      + '<path d="M42 66 q9 7 12 0" fill="none" ' + sc(2, '#1565c0') + '/>'
      + '<path d="M46 76 q6 3 12 0" fill="none" ' + sc(1.4, '#90a4ae') + '/>'
      + '<path d="M52 34 l6 12 h14" fill="none" ' + sc(1.6, '#cfe3f2') + '/>'
      + '<path d="M70 56 q7 0 7 9 q0 9 -7 9 q-4 0 -4 -4 v-10 q0 -4 4 -4Z" fill="#e1f5fe" ' + st(1.8) + '/>'
      + '<path d="M74 60 v14" ' + sc(1.4, '#b3e5fc') + '/>';
  };
  A.egg = function (v) {
    return shade(50, 82, 24)
      + '<path d="M16 78 q18 -14 34 -6 q16 8 34 -2 v10 H16Z" fill="#c8b08a" ' + st(1.8) + '/>'
      + '<path d="M22 74 q14 -10 26 -4 M44 82 q14 4 26 -6" fill="none" ' + sc(1.6, '#a1866a') + '/>'
      + '<path d="M28 56 q0 -20 22 -20 q22 0 22 20 q0 18 -22 18 q-22 0 -22 -18Z" fill="#fffdf8" ' + st() + '/>'
      + '<ellipse cx="50" cy="58" rx="11" ry="12" fill="' + C.sun + '" ' + st(1.6) + '/>'
      + '<circle cx="46" cy="54" r="2.6" fill="#fff" opacity=".75"/>'
      + face(50, 58, 6, 'joy')
      + '<path d="M74 30 q4 -6 8 -2" fill="none" ' + sc(1.8, '#ffe082') + '/>';
  };
  A.candy = function (v) {
    return shade(50, 86, 20)
      + '<ellipse cx="50" cy="56" rx="16" ry="12" fill="' + (v % 2 ? '#f48fb1' : '#4dd0e1') + '" ' + st() + '/>'
      + '<path d="M34 56 l-16 -10 v20Z" fill="#f06292" ' + st(1.8) + '/>'
      + '<path d="M66 56 l16 -10 v20Z" fill="#f06292" ' + st(1.8) + '/>'
      + '<path d="M44 48 q7 8 0 16 M56 48 q-7 8 0 16" fill="none" ' + sc(2, '#fff') + ' opacity=".85"/>'
      + face(50, 55, 7, 'joy')
      + sp(24, 30, 4) + sp(78, 36, 3.4, '#f06292');
  };

  /* ================= الطبيعة ================= */
  A.sun = function (v) {
    var r = '', i, a;
    for (i = 0; i < 12; i++) {
      a = Math.PI * 2 / 12 * i;
      r += '<line x1="' + (50 + Math.cos(a) * 27).toFixed(1) + '" y1="' + (50 + Math.sin(a) * 27).toFixed(1) + '" x2="' + (50 + Math.cos(a) * 36).toFixed(1) + '" y2="' + (50 + Math.sin(a) * 36).toFixed(1) + '" ' + sc(3.6, '#ffca28') + '/>';
    }
    return puff(20, 78, .8, '#fff', .7) + puff(82, 76, .7, '#fff', .6) + r
      + '<circle cx="50" cy="50" r="23" fill="#ffd54f" ' + st() + '/>'
      + '<path d="M34 40 q8 -8 18 -4" fill="none" ' + sc(3, '#fff59d') + '/>'
      + face(50, 48, 11, v % 2 ? 'joy' : 'happy');
  };
  A.moon = function (v) {
    return '<path d="M64 24 a26 26 0 1 0 0 52 a20 20 0 1 1 0 -52Z" fill="#ffe082" ' + st() + '/>'
      + '<path d="M44 30 a20 20 0 0 0 0 34" fill="none" ' + sc(2.4, '#fff9c4') + '/>'
      + '<path d="M44 44 q4 4 8 0" fill="none" ' + st(1.8) + '/>'
      + '<path d="M50 40 q2 -2 2 -4" fill="none" ' + st(1.4) + '/>'
      + '<circle cx="50" cy="52" r="2.2" fill="#ff9f9f" opacity=".5"/>'
      + star(78, 24, 6) + star(86, 46, 4) + star(72, 62, 3.4)
      + '<circle cx="22" cy="30" r="1.8" fill="#fff"/>';
  };
  A.star = function (v) {
    return star(50, 52, 29) + face(50, 52, 11, v % 2 ? 'joy' : 'happy')
      + sp(22, 24, 4.5, '#fff59d') + sp(80, 30, 3.6, '#ffe082') + sp(74, 76, 4, '#fff9c4');
  };
  A.cloud = function (v) {
    return '<path d="M26 62 q-13 0 -13 -12 q0 -11 13 -11 q2 -15 17 -15 q13 0 17 11 q15 -2 15 12 q0 13 -15 15Z" fill="#fffdfb" ' + st() + '/>'
      + '<path d="M22 50 q8 -6 16 -2" fill="none" ' + sc(2.4, '#e3f2fd') + '/>'
      + face(50, 50, 11, v % 2 ? 'wink' : 'happy')
      + '<path d="M22 72 q10 6 20 0 q10 -6 20 0 q8 5 16 0" fill="none" ' + sc(2.2, '#90caf9') + '/>';
  };
  A.rain = function (v) {
    return '<path d="M26 50 q-13 0 -13 -12 q0 -11 13 -11 q2 -15 17 -15 q13 0 17 11 q15 -2 15 12 q0 13 -15 15Z" fill="#e3f2fd" ' + st() + '/>'
      + face(50, 38, 10, 'calm')
      + '<path d="M32 58 l-4 12 M48 58 l-4 12 M64 58 l-4 12" ' + sc(3, '#4fc3f7') + '/>'
      + '<path d="M10 84 q12 -7 24 0 q12 7 24 0 q10 -6 22 0" fill="none" ' + sc(2.2, '#81d4fa') + '/>'
      + '<ellipse cx="30" cy="80" rx="9" ry="3" fill="#81d4fa" opacity=".6"/><ellipse cx="64" cy="80" rx="7" ry="2.6" fill="#81d4fa" opacity=".6"/>';
  };
  A.tree = function (v) {
    return shade(50, 90, 24)
      + '<path d="M44 88 q-2 -20 2 -34 h8 q4 14 2 34Z" fill="#a1683f" ' + st() + '/>'
      + '<path d="M48 62 q-8 -4 -12 -10 M52 58 q8 -4 12 -12" fill="none" ' + sc(2, '#8d5524') + '/>'
      + '<circle cx="50" cy="38" r="20" fill="#7cb342" ' + st() + '/>'
      + '<circle cx="31" cy="50" r="13" fill="#8bc34a" ' + st() + '/>'
      + '<circle cx="69" cy="50" r="13" fill="#8bc34a" ' + st() + '/>'
      + '<circle cx="50" cy="26" r="12" fill="#9ccc65"/>'
      + '<circle cx="40" cy="34" r="3.4" fill="' + C.red + '"/><circle cx="60" cy="42" r="3.4" fill="' + C.red + '"/><circle cx="34" cy="52" r="3.4" fill="' + C.red + '"/>'
      + '<circle cx="66" cy="54" r="3.4" fill="' + C.red + '"/>'
      + (v % 2 ? '<path d="M74 30 q8 -6 10 2 q-8 4 -10 -2Z" fill="#4fc3f7" ' + st(1.4) + '/>' : tuft(20, 88));
  };
  A.palm = function (v) {
    return shade(50, 90, 22)
      + '<path d="M50 88 q-8 -32 2 -48" fill="none" ' + sc(8, '#b98a5b') + '/>'
      + '<path d="M50 88 q-8 -32 2 -48" fill="none" ' + sc(1.6, INK) + '/>'
      + '<path d="M50 56 q-6 -8 -2 -14 M46 66 q-6 -8 -2 -14" fill="none" ' + sc(1.4, '#a1724a') + '/>'
      + '<path d="M52 38 q-26 -16 -36 4 q22 6 34 4Z" fill="#66bb6a" ' + st(1.8) + '/>'
      + '<path d="M52 38 q26 -16 36 4 q-22 6 -34 4Z" fill="#66bb6a" ' + st(1.8) + '/>'
      + '<path d="M52 38 q-12 -24 4 -30 q8 16 2 30Z" fill="#7cb342" ' + st(1.8) + '/>'
      + '<circle cx="47" cy="46" r="3.4" fill="#8d5524" ' + st(1.2) + '/><circle cx="55" cy="46" r="3.4" fill="#8d5524" ' + st(1.2) + '/>'
      + '<circle cx="51" cy="52" r="3" fill="#a1683f" ' + st(1.2) + '/>';
  };
  A.flower = function (v) {
    var p = '', i, a, col = v % 2 ? '#f48fb1' : '#ba68c8';
    for (i = 0; i < 6; i++) {
      a = Math.PI * 2 / 6 * i;
      p += '<ellipse cx="' + (50 + Math.cos(a) * 15).toFixed(1) + '" cy="' + (40 + Math.sin(a) * 15).toFixed(1) + '" rx="9" ry="9" fill="' + col + '" ' + st(1.8) + '/>';
    }
    return shade(50, 92, 16)
      + '<path d="M50 54 v34" ' + sc(4, '#7cb342') + '/>'
      + '<path d="M50 72 q-15 -5 -17 -15 q15 0 17 15Z" fill="#9ccc65" ' + st(1.6) + '/>'
      + '<path d="M50 64 q15 -5 17 -15 q-15 0 -17 15Z" fill="#9ccc65" ' + st(1.6) + '/>'
      + p + '<circle cx="50" cy="40" r="9" fill="#ffd54f" ' + st(1.8) + '/>'
      + face(50, 40, 6.5, 'happy')
      + '<path d="M78 24 q6 -4 6 4 q-6 2 -6 -4Z" fill="#ffd54f" ' + st(1.2) + '/>';
  };
  A.mountain = function (v) {
    return '<circle cx="80" cy="22" r="9" fill="#ffd54f" ' + st(1.8) + '/>'
      + puff(18, 22, .7, '#fff', .85)
      + '<path d="M6 84 l30 -50 20 30 12 -18 24 38Z" fill="#90a4ae" ' + st() + '/>'
      + '<path d="M36 34 l-11 18 h22Z" fill="#fff" ' + st(1.6) + '/>'
      + '<path d="M68 46 l-8 13 h16Z" fill="#fff" ' + st(1.6) + '/>'
      + '<path d="M6 84 h88" ' + sc(2, '#78909c') + '/>'
      + '<path d="M18 84 q8 -10 16 -2 q6 6 12 2" fill="#a5d6a7" ' + st(1.4) + '/>'
      + '<path d="M60 40 l4 -6 4 6" fill="none" ' + sc(1.4, '#546e7a') + '/>';
  };
  A.sea = function (v) {
    return '<path d="M6 60 q14 -9 28 0 q14 9 28 0 q14 -9 26 0 v34 H6Z" fill="#4fc3f7" ' + st() + '/>'
      + '<path d="M10 54 q12 -7 24 0 M42 52 q12 -7 24 0" fill="none" ' + sc(2, '#b3e5fc') + '/>'
      + '<path d="M58 44 l14 -18 v18Z" fill="#fffdf8" ' + st(1.8) + '/>'
      + '<path d="M56 46 h22" ' + sc(2.4, INK) + '/>'
      + '<path d="M14 74 q10 -6 20 0 q10 6 20 0 q10 -6 20 0" fill="none" ' + sc(2, '#81d4fa') + '/>'
      + '<circle cx="28" cy="30" r="9" fill="#ffd54f" ' + st(1.8) + '/>'
      + '<path d="M66 66 q6 -6 12 0 q-6 4 -12 0Z" fill="#ffb74d" ' + st(1.4) + '/>'
      + puff(70, 24, .8, '#fff', .9);
  };
  A.sand = function (v) {
    return '<path d="M4 88 q24 -22 48 -6 q18 12 44 -2 v8 H4Z" fill="#ffe0b2" ' + st(1.8) + '/>'
      + '<path d="M10 80 q18 -10 34 -2" fill="none" ' + sc(1.6, '#e8c79a') + '/>'
      + '<path d="M40 74 v-18 h20 v18Z" fill="#ffcc80" ' + st(1.8) + '/>'
      + '<path d="M38 56 h24 l-4 -8 h-16Z" fill="#ffb74d" ' + st(1.8) + '/>'
      + '<path d="M50 48 v-8" ' + sc(1.8, INK) + '/><path d="M50 40 l9 3 -9 3Z" fill="#ef5350" ' + st(1) + '/>'
      + '<path d="M46 66 h8 v8 h-8Z" fill="#e8a86a"/>'
      + '<path d="M14 62 h20 l-4 20 q-1 4 -5 4 h-4 q-4 0 -5 -4Z" fill="#4fc3f7" ' + st(1.8) + '/>'
      + '<path d="M14 62 q10 -4 20 0" ' + sc(1.6, INK) + '/>'
      + '<path d="M12 58 q10 -8 24 0" fill="none" ' + sc(1.8, '#29b6f6') + '/>'
      + '<path d="M76 78 l6 -18" ' + sc(3, '#8d6e63') + '/><path d="M76 78 l12 4" ' + sc(3, '#8d6e63') + '/>'
      + '<circle cx="84" cy="24" r="8" fill="#ffd54f" ' + st(1.6) + '/>';
  };

  /* ================= الأشياء ================= */
  A.door = function (v) {
    return '<rect x="8" y="10" width="84" height="80" rx="8" fill="#ffe9c9"/>'
      + '<path d="M8 90 h84" ' + sc(2, '#e8c79a') + '/>'
      + '<rect x="24" y="18" width="52" height="68" rx="6" fill="#c98a4b" ' + st() + '/>'
      + '<rect x="30" y="24" width="40" height="24" rx="4" fill="#a1683f" ' + st(1.6) + '/>'
      + '<rect x="30" y="54" width="40" height="24" rx="4" fill="#a1683f" ' + st(1.6) + '/>'
      + '<circle cx="66" cy="50" r="3.6" fill="#ffd54f" ' + st(1.4) + '/>'
      + '<path d="M16 88 q8 -6 16 0Z" fill="#e0b98a" ' + st(1.4) + '/>'
      + (v % 2 ? '<circle cx="50" cy="34" r="6" fill="#8bc34a" ' + st(1.4) + '/><path d="M50 40 v4" ' + sc(1.6, INK) + '/>' : '<path d="M50 30 l4 6 h-8Z" fill="#ffd54f" ' + st(1.2) + '/>');
  };
  A.house = function (v) {
    return '<path d="M10 48 L50 14 L90 48" fill="#ef5350" ' + st() + '/>'
      + '<path d="M18 44 L50 18 L82 44" fill="none" ' + sc(1.6, '#ffcdd2') + '/>'
      + '<rect x="20" y="46" width="60" height="42" rx="4" fill="#fff3e0" ' + st() + '/>'
      + '<rect x="42" y="64" width="16" height="24" rx="3" fill="#a1683f" ' + st(1.8) + '/>'
      + '<circle cx="54" cy="76" r="1.8" fill="#ffd54f"/>'
      + '<rect x="26" y="54" width="12" height="12" rx="2" fill="#90caf9" ' + st(1.6) + '/>'
      + '<rect x="62" y="54" width="12" height="12" rx="2" fill="#90caf9" ' + st(1.6) + '/>'
      + '<path d="M26 60 h12 M32 54 v12 M62 60 h12 M68 54 v12" ' + sc(1.2, '#fff') + '/>'
      + '<rect x="62" y="18" width="9" height="14" rx="2" fill="#bcaaa4" ' + st(1.4) + '/>'
      + '<path d="M46 14 q4 -6 8 0" fill="none" ' + sc(2, '#90a4ae') + '/>'
      + tuft(12, 88) + tuft(88, 88);
  };
  A.pen = function (v) {
    return '<g transform="rotate(28 50 50)">'
      + '<rect x="42" y="8" width="16" height="58" rx="5" fill="' + C.sun + '" ' + st() + '/>'
      + '<rect x="42" y="8" width="6" height="58" fill="#ffe082"/>'
      + '<path d="M42 66 l8 20 l8 -20Z" fill="#ffcc80" ' + st() + '/>'
      + '<path d="M46 80 l4 7 l4 -7Z" fill="' + INK + '"/>'
      + '<rect x="42" y="8" width="16" height="10" rx="5" fill="' + C.pink + '" ' + st() + '/>'
      + '<path d="M42 34 h16" ' + sc(1.6, INK) + '/></g>'
      + '<path d="M18 88 q10 -6 20 0 q10 6 20 0" fill="none" ' + sc(2, '#b3e5fc') + '/>'
      + sp(78, 26, 5) + sp(84, 44, 3.4, '#ffe082');
  };
  A.book = function (v) {
    return '<path d="M12 26 q18 -9 36 0 q18 -9 36 0 v46 q-18 -8 -36 0 q-18 -8 -36 0Z" fill="' + (v % 2 ? '#64b5f6' : '#9575cd') + '" ' + st() + '/>'
      + '<path d="M48 26 q2 22 0 46" ' + sc(2.2, INK) + '/>'
      + '<path d="M20 40 h20 M20 50 h20 M58 40 h20 M58 50 h20" ' + sc(2, '#fff') + ' opacity=".85"/>'
      + '<path d="M20 60 h14 M58 60 h14" ' + sc(2, '#fff') + ' opacity=".5"/>'
      + '<path d="M50 22 q6 -8 0 -14" fill="none" ' + sc(2.4, C.red) + '/>'
      + '<path d="M50 8 l4 6 h-8Z" fill="' + C.red + '"/>'
      + sp(84, 18, 4.5);
  };
  A.key = function (v) {
    return '<circle cx="34" cy="42" r="17" fill="#ffd54f" ' + st() + '/>'
      + '<circle cx="34" cy="42" r="6" fill="#fff8e1" ' + st(1.6) + '/>'
      + '<path d="M46 50 l32 32" ' + sc(7, '#ffca28') + '/>'
      + '<path d="M46 50 l32 32" ' + sc(1.6, INK) + '/>'
      + '<path d="M64 68 l-8 8 M72 76 l-8 8" ' + sc(4, '#ffca28') + '/>'
      + '<circle cx="30" cy="36" r="3" fill="#fff" opacity=".6"/>'
      + sp(76, 26, 5) + sp(20, 74, 3.6, '#ffe082');
  };
  A.bed = function (v) {
    return '<rect x="8" y="34" width="84" height="46" rx="6" fill="#f7e0c8" ' + st() + '/>'
      + '<rect x="8" y="34" width="10" height="46" rx="4" fill="#d7a86e" ' + st(1.6) + '/>'
      + '<rect x="14" y="44" width="30" height="16" rx="6" fill="#fffdf8" ' + st(1.6) + '/>'
      + '<rect x="16" y="52" width="76" height="20" rx="6" fill="#90caf9" ' + st(1.8) + '/>'
      + '<path d="M16 58 h76" ' + sc(1.4, '#fff') + ' opacity=".7"/>'
      + '<circle cx="28" cy="48" r="6" fill="#ffe0b2" ' + st(1.4) + '/>'
      + '<path d="M10 80 v8 M86 80 v8" ' + sc(3.4, '#a1683f') + '/>'
      + (v % 2 ? '<path d="M66 40 q6 -8 12 0 q-6 6 -12 0Z" fill="#fff59d" ' + st(1.2) + '/>' : sp(74, 30, 4));
  };
  A.basket = function (v) {
    return '<path d="M18 50 h64 l-8 34 q-2 6 -8 6 H34 q-6 0 -8 -6Z" fill="#d7a86e" ' + st() + '/>'
      + '<path d="M22 60 h56 M24 70 h52" ' + sc(1.6, '#a1683f') + '/>'
      + '<path d="M24 50 q26 -22 52 0" fill="none" ' + sc(3, '#a1683f') + '/>'
      + '<circle cx="36" cy="44" r="7" fill="' + C.red + '" ' + st(1.4) + '/><circle cx="54" cy="40" r="8" fill="#ffb74d" ' + st(1.4) + '/>'
      + '<circle cx="68" cy="46" r="6" fill="#8bc34a" ' + st(1.4) + '/>'
      + '<path d="M52 34 q4 -8 10 -6" fill="none" ' + sc(1.8, '#558b2f') + '/>';
  };
  A.clock = function (v) {
    return '<circle cx="50" cy="52" r="30" fill="#fffdf8" ' + st() + '/>'
      + '<circle cx="50" cy="52" r="24" fill="#e3f2fd"/>'
      + '<path d="M50 52 L50 34" ' + sc(3.4, INK) + '/><path d="M50 52 L64 58" ' + sc(2.6, INK) + '/>'
      + '<circle cx="50" cy="52" r="2.6" fill="' + C.red + '"/>'
      + '<path d="M50 26 v3 M50 75 v3 M26 52 h3 M71 52 h3" ' + sc(2, '#78909c') + '/>'
      + '<path d="M38 20 l-6 -8 M62 20 l6 -8" ' + sc(3, '#ffb74d') + '/>'
      + '<circle cx="32" cy="21" r="4" fill="#ffb74d" ' + st(1.4) + '/><circle cx="68" cy="21" r="4" fill="#ffb74d" ' + st(1.4) + '/>';
  };
  A.bag = function (v) {
    return '<path d="M22 40 h56 l-6 44 q-1 6 -7 6 H35 q-6 0 -7 -6Z" fill="' + (v % 2 ? '#64b5f6' : '#f06292') + '" ' + st() + '/>'
      + '<path d="M36 44 q0 -18 14 -18 q14 0 14 18" fill="none" ' + sc(3.4, '#8d6e63') + '/>'
      + '<rect x="30" y="56" width="40" height="18" rx="5" fill="#fffdf8" opacity=".8"/>'
      + '<path d="M36 66 h28" ' + sc(2, '#90a4ae') + '/>'
      + '<circle cx="50" cy="74" r="3" fill="#ffd54f" ' + st(1.2) + '/>'
      + sp(20, 24, 4) + sp(80, 30, 3.4, '#fff59d');
  };
  A.ball = function (v) {
    return shade(50, 88, 20)
      + '<circle cx="50" cy="58" r="26" fill="' + (v % 2 ? '#fffdf8' : '#ffca28') + '" ' + st() + '/>'
      + '<path d="M50 32 q-12 12 0 26 q12 14 0 26" fill="none" ' + sc(2.4, INK) + '/>'
      + '<path d="M26 50 q24 -6 48 8" fill="none" ' + sc(2.4, INK) + '/>'
      + '<path d="M28 70 q22 4 44 -10" fill="none" ' + sc(2.4, INK) + '/>'
      + '<path d="M38 40 q6 4 4 10" fill="none" ' + sc(2, '#fff') + ' opacity=".8"/>'
      + motion(78, 40, 8, '#ffd54f');
  };
  A.cup = function (v) {
    return '<path d="M26 34 h42 l-5 44 q-1 6 -7 6 H38 q-6 0 -7 -6Z" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M30 44 h34 l-2 12 H32Z" fill="#ffb74d"/>'
      + '<path d="M66 46 q12 2 10 14 q-2 12 -14 10" fill="none" ' + sc(3.4, '#fffdf8') + '/>'
      + '<path d="M66 46 q12 2 10 14 q-2 12 -14 10" fill="none" ' + sc(1.4, INK) + '/>'
      + '<path d="M40 26 q-4 -8 2 -12 M52 26 q4 -8 -2 -12" fill="none" ' + sc(2, '#cfd8dc') + '/>'
      + '<path d="M34 62 h26" ' + sc(1.6, '#cfd8dc') + '/>';
  };
  A.phone = function (v) {
    return '<rect x="28" y="10" width="44" height="80" rx="10" fill="#37474f" ' + st() + '/>'
      + '<rect x="33" y="18" width="34" height="62" rx="6" fill="#e3f2fd"/>'
      + '<circle cx="50" cy="84" r="3" fill="#90a4ae"/>'
      + '<path d="M40 30 q10 -6 20 0" fill="none" ' + sc(2, '#64b5f6') + '/>'
      + '<path d="M40 44 h20 M40 52 h14 M40 60 h18" ' + sc(2, '#b0bec5') + '/>'
      + '<circle cx="58" cy="66" r="5" fill="#4caf50"/>'
      + '<path d="M76 24 q6 8 0 16 M82 18 q10 14 0 28" fill="none" ' + sc(2, '#4db6ac') + '/>';
  };
  A.computer = function (v) {
    return '<rect x="12" y="18" width="76" height="48" rx="6" fill="#455a64" ' + st() + '/>'
      + '<rect x="17" y="23" width="66" height="38" rx="3" fill="#e8f6ff"/>'
      + '<path d="M24 40 h18 M24 48 h12" ' + sc(2, '#64b5f6') + '/>'
      + '<circle cx="66" cy="36" r="7" fill="#ffca28" ' + st(1.4) + '/>'
      + '<path d="M52 34 q8 -6 12 0" fill="none" ' + sc(1.6, '#90a4ae') + '/>'
      + '<path d="M34 66 h32 l6 12 H28Z" fill="#90a4ae" ' + st() + '/>'
      + '<path d="M42 72 h16" ' + sc(1.6, '#546e7a') + '/>';
  };
  A.satellite = function (v) {
    return '<circle cx="50" cy="52" r="14" fill="#cfd8dc" ' + st() + '/>'
      + '<rect x="14" y="42" width="22" height="20" rx="3" fill="#64b5f6" ' + st(1.8) + '/>'
      + '<rect x="64" y="42" width="22" height="20" rx="3" fill="#64b5f6" ' + st(1.8) + '/>'
      + '<path d="M22 52 h14 M64 52 h14" ' + sc(1.4, '#1565c0') + '/>'
      + '<path d="M50 38 v-12" ' + sc(2.4, INK) + '/><circle cx="50" cy="22" r="4" fill="#ffca28" ' + st(1.4) + '/>'
      + '<path d="M50 66 q0 10 8 14" fill="none" ' + sc(2, '#90a4ae') + '/>'
      + '<circle cx="60" cy="82" r="3.4" fill="#4db6ac" ' + st(1.2) + '/>'
      + sp(78, 20, 4.5) + sp(22, 22, 3.4, '#fff59d');
  };
  A.car = function (v) {
    return '<path d="M8 82 h84" ' + sc(2, '#b0bec5') + '/>'
      + '<path d="M14 70 q0 -10 10 -10 h6 l8 -12 h26 l10 12 h6 q8 0 8 10 v6 H14Z" fill="' + (v % 2 ? '#ef5350' : '#42a5f5') + '" ' + st() + '/>'
      + '<path d="M34 60 l6 -9 h20 l7 9Z" fill="#e1f5fe" ' + st(1.6) + '/>'
      + '<circle cx="30" cy="78" r="8" fill="#455a64" ' + st(1.8) + '/><circle cx="30" cy="78" r="3" fill="#cfd8dc"/>'
      + '<circle cx="70" cy="78" r="8" fill="#455a64" ' + st(1.8) + '/><circle cx="70" cy="78" r="3" fill="#cfd8dc"/>'
      + '<circle cx="82" cy="66" r="3" fill="#ffe082" ' + st(1.2) + '/>'
      + motion(10, 60, 6, '#b0bec5');
  };
  A.plane = function (v) {
    return puff(22, 26, .9, '#fff', .9) + puff(78, 20, .7, '#fff', .8)
      + '<path d="M10 58 l64 -18 q10 -2 12 4 q2 6 -8 8 l-58 12Z" fill="#eceff1" ' + st() + '/>'
      + '<path d="M36 52 l-6 -20 h8 l14 16Z" fill="#cfd8dc" ' + st(1.6) + '/>'
      + '<path d="M30 64 l-4 14 h8 l8 -12Z" fill="#cfd8dc" ' + st(1.6) + '/>'
      + '<path d="M48 52 l10 6" ' + sc(1.4, '#90a4ae') + '/>'
      + '<circle cx="62" cy="48" r="2" fill="#64b5f6"/><circle cx="70" cy="46" r="2" fill="#64b5f6"/>'
      + '<path d="M14 74 q10 -4 20 0" fill="none" ' + sc(2, '#b3e5fc') + '/>';
  };
  A.ship = function (v) {
    return '<path d="M8 70 q14 -7 28 0 q14 7 28 0 q14 -7 28 0 v14 H8Z" fill="#4fc3f7" ' + st() + '/>'
      + '<path d="M22 64 h56 l-8 14 H30Z" fill="#ef5350" ' + st() + '/>'
      + '<rect x="40" y="34" width="20" height="18" rx="3" fill="#fffdf8" ' + st(1.6) + '/>'
      + '<path d="M50 34 v-14" ' + sc(2.4, INK) + '/><path d="M50 20 l14 6 -14 6Z" fill="#ffca28" ' + st(1.4) + '/>'
      + '<circle cx="46" cy="42" r="2" fill="#64b5f6"/><circle cx="54" cy="42" r="2" fill="#64b5f6"/>'
      + '<path d="M14 84 q12 -6 24 0 q12 6 24 0" fill="none" ' + sc(2, '#81d4fa') + '/>'
      + '<circle cx="82" cy="26" r="8" fill="#ffd54f" ' + st(1.6) + '/>';
  };
  A.pot = function (v) {
    return '<path d="M22 48 h56 l-6 30 q-2 8 -10 8 H38 q-8 0 -10 -8Z" fill="#b0bec5" ' + st() + '/>'
      + '<path d="M16 48 h68" ' + sc(4, INK) + '/>'
      + '<path d="M30 62 h40" ' + sc(2, '#fff') + ' opacity=".5"/>'
      + '<path d="M40 36 q8 -8 0 -16 M56 36 q8 -8 0 -16" fill="none" ' + sc(2.4, '#cfd8dc') + '/>'
      + '<path d="M14 48 q-4 0 -4 6 q0 6 6 6" fill="none" ' + sc(3, INK) + '/>'
      + '<path d="M86 48 q4 0 4 6 q0 6 -6 6" fill="none" ' + sc(3, INK) + '/>'
      + '<circle cx="36" cy="76" r="2.4" fill="#ffca28"/><circle cx="50" cy="78" r="2.4" fill="#8bc34a"/><circle cx="62" cy="74" r="2.4" fill="#ef5350"/>';
  };

  /* ================= الناس والأماكن ================= */
  function kidBody(skin, hair, shirt, girl, mood, hairLong) {
    var s = '';
    /* أرجل وحذاء */
    s += '<path d="M43 74 v10 M57 74 v10" ' + sc(5, skin) + '/>';
    s += '<ellipse cx="42" cy="87" rx="7" ry="4" fill="#5c6bc0" ' + st(1.4) + '/><ellipse cx="58" cy="87" rx="7" ry="4" fill="#5c6bc0" ' + st(1.4) + '/>';
    /* جسم */
    s += '<path d="M36 46 q14 -6 28 0 l3 26 q-17 6 -34 0Z" fill="' + shirt + '" ' + st() + '/>';
    /* ذراعان */
    s += '<path d="M36 50 q-9 6 -8 16" fill="none" ' + sc(5, skin) + '/><path d="M64 50 q9 6 8 16" fill="none" ' + sc(5, skin) + '/>';
    s += '<circle cx="27" cy="68" r="4" fill="' + skin + '" ' + st(1.3) + '/><circle cx="73" cy="68" r="4" fill="' + skin + '" ' + st(1.3) + '/>';
    /* رقبة ورأس */
    s += '<path d="M50 46 v-4" ' + sc(5, skin) + '/>';
    s += '<circle cx="50" cy="28" r="15" fill="' + skin + '" ' + st() + '/>';
    /* شعر */
    if (girl) {
      s += '<path d="M34 26 q0 -16 16 -16 q16 0 16 16 q-4 -8 -16 -8 q-12 0 -16 8Z" fill="' + hair + '" ' + st(1.6) + '/>';
      s += '<path d="M34 26 q-3 12 1 20 q-8 -2 -8 -12 q0 -8 7 -8Z" fill="' + hair + '" ' + st(1.6) + '/>';
      s += '<path d="M66 26 q3 12 -1 20 q8 -2 8 -12 q0 -8 -7 -8Z" fill="' + hair + '" ' + st(1.6) + '/>';
      s += '<circle cx="67" cy="18" r="3.4" fill="' + C.pink + '" ' + st(1.2) + '/>';
    } else {
      s += '<path d="M35 24 q2 -14 15 -14 q13 0 15 14 q-6 -6 -15 -6 q-9 0 -15 6Z" fill="' + hair + '" ' + st(1.6) + '/>';
      s += '<path d="M40 12 q6 -6 12 -2" fill="none" ' + sc(2, hair) + '/>';
    }
    s += face(50, 28, 10, mood || 'happy');
    return s;
  }
  A.boy = function (v) {
    return shade(50, 90, 18) + kidBody('#f2c49b', '#4e342e', v % 2 ? '#42a5f5' : '#66bb6a', false, v % 2 ? 'joy' : 'happy')
      + (v % 2 ? '<g transform="translate(64,64)"><rect x="0" y="0" width="14" height="10" rx="3" fill="#ef5350" ' + st(1.2) + '/><path d="M7 0 v10" ' + sc(1, INK) + '/></g>' : sp(24, 20, 4.5));
  };
  A.girl = function (v) {
    return shade(50, 90, 18) + kidBody('#f7cfa8', '#3e2723', v % 2 ? '#f06292' : '#ba68c8', true, v % 2 ? 'joy' : 'shy')
      + (v % 2 ? '<path d="M78 30 q6 -6 10 0 q-4 8 -10 0Z" fill="#f48fb1" ' + st(1.2) + '/>' : sp(76, 24, 4));
  };
  A.mother = function (v) {
    return shade(50, 91, 22)
      + '<path d="M34 90 q-5 -32 5 -42 q11 -6 22 0 q10 10 5 42Z" fill="#5c6bc0" ' + st() + '/>'
      + '<path d="M34 58 q-11 6 -12 18 q6 5 12 1Z" fill="#7e8ce0" ' + st(1.6) + '/>'
      + '<path d="M66 58 q11 6 12 18 q-6 5 -12 1Z" fill="#7e8ce0" ' + st(1.6) + '/>'
      + '<circle cx="24" cy="78" r="4.6" fill="#f2c49b" ' + st(1.3) + '/><circle cx="76" cy="78" r="4.6" fill="#f2c49b" ' + st(1.3) + '/>'
      + '<path d="M30 44 q0 -22 20 -22 q20 0 20 22 q0 14 -20 14 q-20 0 -20 -14Z" fill="#8e6bbf" ' + st() + '/>'
      + '<path d="M34 40 q0 -16 16 -16 q16 0 16 16 q0 10 -16 10 q-16 0 -16 -10Z" fill="#f7cfa8"/>'
      + '<circle cx="50" cy="35" r="12.5" fill="#f2c49b" ' + st(1.4) + '/>'
      + '<path d="M37 33 q0 -14 13 -14 q13 0 13 14 q-6 -7 -13 -7 q-7 0 -13 7Z" fill="#8e6bbf"/>'
      + face(50, 35, 8.5, v % 2 ? 'joy' : 'happy')
      + '<path d="M76 60 q10 -8 8 -18" fill="none" ' + sc(4, '#7e8ce0') + '/>'
      + '<circle cx="84" cy="40" r="5" fill="#f06292" ' + st(1.4) + '/><path d="M84 35 q3 -6 7 -4" fill="none" ' + sc(1.6, '#4caf50') + '/>';
  };
  A.father = function (v) {
    return shade(50, 91, 22)
      + '<path d="M32 90 q-4 -34 6 -44 q12 -6 24 0 q10 10 6 44Z" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M32 56 q-12 4 -14 16 q6 6 12 2Z" fill="#f7f4ee" ' + st() + '/>'
      + '<path d="M68 56 q12 4 14 16 q-6 6 -12 2Z" fill="#f7f4ee" ' + st() + '/>'
      + '<path d="M50 46 v44" ' + sc(1.4, '#e6e2d8') + '/>'
      + '<circle cx="30" cy="74" r="5" fill="#e8b98f" ' + st(1.4) + '/>'
      + '<circle cx="50" cy="34" r="14" fill="#e8b98f" ' + st() + '/>'
      + '<path d="M34 32 q0 -16 16 -16 q16 0 16 16 q0 4 -4 4 q-12 -6 -24 0 q-4 0 -4 -4Z" fill="#fffdf8" ' + st(1.6) + '/>'
      + '<path d="M34 26 q16 -8 32 0" ' + sc(1.4, '#cfd8dc') + '/>'
      + '<path d="M33 28 q-6 12 2 16 q5 -7 2 -16Z" fill="#fffdf8" ' + st(1.2) + '/><path d="M67 28 q6 12 -2 16 q-5 -7 -2 -16Z" fill="#fffdf8" ' + st(1.2) + '/>'
      + '<ellipse cx="50" cy="24" rx="15" ry="4.4" fill="#37474f" ' + st(1.2) + '/>'
      + face(50, 36, 9, v % 2 ? 'happy' : 'calm')
      + '<path d="M42 44 q8 6 16 0 q-8 3 -16 0Z" fill="#5d4037" opacity=".75"/>'
      + '<path d="M62 66 q8 -2 10 6" fill="none" ' + sc(4, '#e8b98f') + '/>';
  };
  A.teacher = function (v) {
    return '<rect x="8" y="14" width="84" height="52" rx="5" fill="#2e7d32" ' + st(2) + '/>'
      + '<path d="M18 30 h34 M18 40 h26 M18 50 h30" ' + sc(2.4, '#fff') + ' opacity=".9"/>'
      + '<path d="M62 34 q6 6 0 12 q-6 -6 0 -12Z" fill="#fff59d" ' + st(1.2) + '/>'
      + '<path d="M12 66 h76" ' + sc(2, '#8d6e63') + '/>'
      + '<g transform="translate(0,10)">'
      + '<path d="M44 82 v-14 M56 82 v-14" ' + sc(4.4, '#455a64') + '/>'
      + '<path d="M38 54 q12 -5 24 0 l2 16 q-14 5 -28 0Z" fill="#f06292" ' + st(1.8) + '/>'
      + '<circle cx="50" cy="40" r="11" fill="#f2c49b" ' + st(1.8) + '/>'
      + '<path d="M39 38 q0 -12 11 -12 q11 0 11 12 q-6 -6 -11 -6 q-5 0 -11 6Z" fill="#4e342e"/>'
      + face(50, 40, 8, 'happy')
      + '<path d="M62 56 l16 -14" ' + sc(2.6, '#8d6e63') + '/><circle cx="79" cy="41" r="2.6" fill="#ef5350"/>'
      + '</g>';
  };
  A.doctor = function (v) {
    return shade(50, 90, 20)
      + '<path d="M36 88 q-4 -30 4 -38 q10 -6 20 0 q8 8 4 38Z" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M50 50 v20" ' + sc(1.4, '#cfd8dc') + '/>'
      + '<path d="M42 52 q8 4 16 0" fill="none" ' + sc(1.6, '#90a4ae') + '/>'
      + '<circle cx="50" cy="34" r="14" fill="#f2c49b" ' + st() + '/>'
      + '<path d="M35 32 q0 -16 15 -16 q15 0 15 16 q-6 -8 -15 -8 q-9 0 -15 8Z" fill="#3e2723"/>'
      + face(50, 34, 9.5, v % 2 ? 'joy' : 'happy')
      + '<path d="M44 66 q6 6 12 0" fill="none" ' + sc(2, '#4db6ac') + '/>'
      + '<circle cx="62" cy="72" r="4" fill="#b0bec5" ' + st(1.2) + '/>'
      + '<path d="M34 58 q-6 6 0 12" fill="none" ' + sc(2, '#4db6ac') + '/>'
      + '<path d="M72 20 h8 M76 16 v8" ' + sc(3.4, '#ef5350') + '/>';
  };
  A.family = function (v) {
    return shade(50, 92, 34)
      + '<g transform="translate(-26,6) scale(.66)">' + kidBody('#e8b98f', '#3e2723', '#42a5f5', false, 'happy') + '</g>'
      + '<g transform="translate(26,6) scale(.66)">' + kidBody('#f7cfa8', '#4e342e', '#f06292', true, 'joy') + '</g>'
      + '<g transform="translate(0,20) scale(.6)">' + kidBody('#f2c49b', '#4e342e', '#ffca28', false, 'joy') + '</g>'
      + '<path d="M16 64 q6 -6 12 0" fill="none" ' + sc(2.4, '#f2c49b') + '/>'
      + '<path d="M72 64 q6 -6 12 0" fill="none" ' + sc(2.4, '#f2c49b') + '/>'
      + sp(50, 18, 5, '#ffd54f') + sp(14, 26, 3.4, '#fff59d') + sp(86, 30, 3.4, '#fff59d');
  };
  A.friends = function (v) {
    return shade(50, 92, 30)
      + '<g transform="translate(-16,6) scale(.82)">' + kidBody('#f2c49b', '#4e342e', '#66bb6a', false, 'joy') + '</g>'
      + '<g transform="translate(18,6) scale(.82)">' + kidBody('#e8b98f', '#3e2723', '#ffb74d', false, 'happy') + '</g>'
      + '<path d="M42 66 q8 -8 16 -2" fill="none" ' + sc(3, '#f2c49b') + '/>'
      + '<circle cx="50" cy="64" r="3" fill="#f2c49b" ' + st(1.2) + '/>'
      + sp(50, 22, 5.5, '#ffd54f') + sp(30, 16, 3.4, '#fff59d') + sp(70, 18, 3.4, '#fff59d');
  };
  A.school = function (v) {
    return '<rect x="12" y="34" width="76" height="54" rx="5" fill="#ffe0b2" ' + st() + '/>'
      + '<path d="M8 36 L50 12 L92 36Z" fill="#ef5350" ' + st() + '/>'
      + '<rect x="40" y="58" width="20" height="30" rx="3" fill="#8d6e63" ' + st(1.6) + '/>'
      + '<circle cx="56" cy="74" r="1.8" fill="#ffd54f"/>'
      + '<rect x="20" y="48" width="14" height="12" rx="2" fill="#90caf9" ' + st(1.4) + '/>'
      + '<rect x="66" y="48" width="14" height="12" rx="2" fill="#90caf9" ' + st(1.4) + '/>'
      + '<path d="M20 54 h14 M27 48 v12 M66 54 h14 M73 48 v12" ' + sc(1, '#fff') + '/>'
      + '<path d="M50 14 V3" ' + sc(2.2, INK) + '/><path d="M50 3 h13 v8 h-13Z" fill="#2e7d32" ' + st(1.2) + '/>'
      + '<circle cx="50" cy="30" r="4.4" fill="#ffd54f" ' + st(1.2) + '/>'
      + tuft(6, 88) + tuft(94, 88);
  };
  A.mosque = function (v) {
    return '<path d="M12 88 V52 q0 -10 10 -10 h56 q10 0 10 10 v36Z" fill="#f5f0e6" ' + st() + '/>'
      + '<path d="M50 20 q18 8 18 22 H32 q0 -14 18 -22Z" fill="#4db6ac" ' + st() + '/>'
      + '<path d="M50 12 q2 4 0 8 q-2 -4 0 -8Z" fill="#ffca28" ' + st(1.2) + '/>'
      + '<path d="M40 62 q0 -10 10 -10 q10 0 10 10 v26 H40Z" fill="#2e7d32" ' + st(1.6) + '/>'
      + '<path d="M24 52 q0 -8 7 -8 q7 0 7 8 v14 H24Z" fill="#b2dfdb" ' + st(1.4) + '/>'
      + '<path d="M62 52 q0 -8 7 -8 q7 0 7 8 v14 H62Z" fill="#b2dfdb" ' + st(1.4) + '/>'
      + '<rect x="76" y="24" width="10" height="64" fill="#f5f0e6" ' + st(1.6) + '/>'
      + '<path d="M76 24 q5 -10 10 0Z" fill="#4db6ac" ' + st(1.4) + '/>'
      + '<circle cx="81" cy="44" r="2.4" fill="#ffca28"/>'
      + '<path d="M8 88 h84" ' + sc(2, '#c8bfae') + '/>';
  };
  A.hospital = function (v) {
    return '<rect x="14" y="28" width="72" height="60" rx="5" fill="#fffdf8" ' + st() + '/>'
      + '<rect x="38" y="44" width="24" height="9" rx="2" fill="#ef5350"/>'
      + '<rect x="45" y="37" width="10" height="23" rx="2" fill="#ef5350"/>'
      + '<rect x="22" y="60" width="14" height="14" rx="2" fill="#90caf9" ' + st(1.4) + '/>'
      + '<rect x="64" y="60" width="14" height="14" rx="2" fill="#90caf9" ' + st(1.4) + '/>'
      + '<rect x="42" y="66" width="16" height="22" rx="2" fill="#b0bec5" ' + st(1.4) + '/>'
      + '<path d="M14 28 h72" ' + sc(3, '#ef5350') + '/>'
      + '<path d="M14 88 h72" ' + sc(2, '#cfd8dc') + '/>'
      + '<path d="M84 82 h8 M88 78 v8" ' + sc(3, '#ef5350') + '/>';
  };
  A.playground = function (v) {
    return '<path d="M4 90 h92" ' + sc(2.4, '#8bc34a') + '/>'
      + '<path d="M14 88 V44 h6 v44" fill="#90a4ae" ' + st(1.8) + '/>'
      + '<path d="M20 46 q26 12 28 34" fill="none" ' + sc(5.4, '#ffb74d') + '/>'
      + '<path d="M20 46 q26 12 28 34" fill="none" ' + sc(1.4, INK) + '/>'
      + '<path d="M40 44 h8 v44 h-8Z" fill="#90a4ae" ' + st(1.6) + '/>'
      + '<path d="M42 50 h4 M42 60 h4 M42 70 h4 M42 80 h4" ' + sc(1.6, '#607d8b') + '/>'
      + '<path d="M62 88 V46 h5 v42" fill="#90a4ae" ' + st(1.6) + '/>'
      + '<path d="M88 88 V46 h5 v42" fill="#90a4ae" ' + st(1.6) + '/>'
      + '<path d="M62 46 h31" ' + sc(3, '#8d6e63') + '/>'
      + '<path d="M74 48 v14" ' + sc(1.8, '#8d6e63') + '/>'
      + '<path d="M71 62 h6 l-2 6 h-2Z" fill="#f06292" ' + st(1.2) + '/>'
      + '<circle cx="30" cy="22" r="9" fill="#ffd54f" ' + st(1.6) + '/>'
      + '<path d="M14 80 q10 -6 20 0" fill="none" ' + sc(2, '#a5d6a7') + '/>';
  };
  A.flag = function (v) {
    return '<path d="M24 10 v80" ' + sc(4, '#8d6e63') + '/>'
      + '<circle cx="24" cy="9" r="3.4" fill="#ffca28" ' + st(1.2) + '/>'
      + '<path d="M26 14 q34 -6 52 3 q-4 15 0 26 q-18 -8 -52 -2Z" fill="#1b7a3e" ' + st() + '/>'
      + '<path d="M34 26 q16 -4 30 0 M34 34 q16 -4 30 0 M34 42 q16 -4 26 0" ' + sc(2, '#fff') + ' opacity=".95"/>'
      + '<path d="M36 52 h22" ' + sc(2.6, '#fff') + '/><path d="M58 52 l6 -2 v4Z" fill="#fff"/>'
      + '<path d="M6 90 q14 -6 28 0 q14 6 28 0 q14 -6 28 0" fill="none" ' + sc(2, '#a5d6a7') + '/>';
  };
  A.hand = function (v) {
    return '<path d="M34 88 V50 q0 -6 6 -6 q6 0 6 6 v-10 q0 -6 6 -6 q6 0 6 6 v2 q0 -6 6 -6 q6 0 6 6 v6 q0 -6 6 -6 q6 0 6 6 v28 q0 14 -18 14Z" fill="#f7cfa8" ' + st() + '/>'
      + '<path d="M46 50 v-8 M58 46 v-6 M70 48 v-4" ' + sc(1.6, '#e0b98a') + '/>'
      + '<path d="M40 60 q4 -4 8 0" fill="none" ' + sc(1.4, '#e0b98a') + '/>'
      + '<circle cx="62" cy="70" r="9" fill="#ffb3a7" opacity=".4"/>'
      + sp(78, 26, 5, '#ffd54f');
  };
  A.eye = function (v) {
    return '<path d="M10 50 q40 -32 80 0 q-40 32 -80 0Z" fill="#fffdf8" ' + st() + '/>'
      + '<circle cx="50" cy="50" r="16" fill="#64b5f6" ' + st(1.8) + '/>'
      + '<circle cx="50" cy="50" r="8" fill="' + INK + '"/>'
      + '<circle cx="45" cy="45" r="3.4" fill="#fff"/><circle cx="55" cy="55" r="1.6" fill="#fff" opacity=".7"/>'
      + '<path d="M20 34 l-7 -9 M50 26 v-9 M80 34 l7 -9 M14 44 l-9 -4 M86 44 l9 -4" ' + sc(2.2, INK) + '/>'
      + '<path d="M28 36 q22 -12 44 0" fill="none" ' + sc(1.4, '#cfd8dc') + '/>';
  };
  A.ear = function (v) {
    return '<path d="M14 26 q0 -18 22 -18 q26 0 30 22 q4 20 -12 26 q-12 5 -9 16 q3 12 -10 14 q-14 2 -16 -16 q-2 -16 -8 -22 q-6 -7 3 -22Z" fill="#f7cfa8" ' + st(2) + '/>'
      + '<path d="M24 30 q0 -14 14 -14 q16 0 18 14 q2 12 -8 16 q-9 3 -7 12" fill="none" ' + sc(2.2, '#d9a97c') + '/>'
      + '<path d="M32 32 q0 -8 8 -8 q9 0 10 8 q1 7 -5 9" fill="none" ' + sc(1.8, '#d9a97c') + '/>'
      + '<path d="M78 34 q6 8 4 18 M86 26 q9 14 4 30" fill="none" ' + sc(2.2, '#90caf9') + '/>'
      + '<circle cx="34" cy="52" r="3" fill="#ffb3a7" opacity=".5"/>';
  };
  A.nose = function (v) {
    return '<path d="M6 92 q0 -84 44 -84 q44 0 44 84Z" fill="#f7cfa8" ' + st(2) + '/>'
      + '<path d="M6 92 q0 -84 44 -84 q44 0 44 84Z" fill="none" ' + sc(2, '#e0b98a') + '/>'
      + '<path d="M50 20 q-3 24 -12 34 q-9 10 3 15 q12 5 20 -4" fill="#f2c49b" ' + st(2.2) + '/>'
      + '<path d="M42 62 q6 5 13 1" fill="none" ' + sc(1.6, '#d9a97c') + '/>'
      + '<ellipse cx="41" cy="70" rx="3.4" ry="2.4" fill="' + INK + '"/><ellipse cx="58" cy="72" rx="3.4" ry="2.4" fill="' + INK + '"/>'
      + '<path d="M26 44 q-5 8 -2 14 M74 44 q5 8 2 14" fill="none" ' + sc(1.6, '#d9a97c') + '/>'
      + '<circle cx="26" cy="26" r="3" fill="#ffb3a7" opacity=".6"/><circle cx="74" cy="26" r="3" fill="#ffb3a7" opacity=".6"/>';
  };
  A.mouth = function (v) {
    return '<path d="M14 52 q36 -30 72 0 q-36 30 -72 0Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M16 50 q34 -14 68 0 q-34 6 -68 0Z" fill="#fffdf8" ' + st(1.2) + '/>'
      + '<path d="M26 62 q24 12 48 0" fill="none" ' + sc(1.6, '#c2185b') + '/>'
      + '<path d="M40 42 q10 -6 20 0" fill="none" ' + sc(1.4, '#c2185b') + ' opacity=".5"/>';
  };
  A.heart = function (v) {
    return '<path d="M50 84 q-36 -22 -36 -46 q0 -18 18 -18 q10 0 18 11 q8 -11 18 -11 q18 0 18 18 q0 24 -36 46Z" fill="' + C.rose + '" ' + st() + '/>'
      + '<path d="M32 32 q7 -6 13 1" fill="none" ' + sc(3.4, '#fff') + ' opacity=".85"/>'
      + sp(22, 24, 4.5, '#fff59d') + sp(80, 30, 3.6, '#ffd54f');
  };
  A.water = function (v) {
    return '<path d="M50 10 q18 24 18 37 q0 19 -18 19 q-18 0 -18 -19 q0 -13 18 -37Z" fill="#4fc3f7" ' + st() + '/>'
      + '<path d="M42 50 q0 11 9 13" fill="none" ' + sc(2.4, '#fff') + ' opacity=".85"/>'
      + '<circle cx="56" cy="42" r="2.6" fill="#fff" opacity=".6"/>'
      + '<path d="M12 80 q12 -7 24 0 q12 7 24 0 q12 -7 24 0" fill="none" ' + sc(2.4, '#4fc3f7') + '/>'
      + '<path d="M20 88 q10 -5 20 0 q10 5 20 0" fill="none" ' + sc(2, '#81d4fa') + '/>'
      + '<circle cx="78" cy="26" r="4" fill="none" ' + sc(1.8, '#b3e5fc') + '/>';
  };

  /* ================= بطاقات الحروف والعلامات ================= */
  function card(ch, mark, col, deco) {
    return '<rect x="10" y="10" width="80" height="80" rx="20" fill="' + (col || '#fffdf5') + '" ' + st(2.4) + '/>'
      + '<rect x="16" y="16" width="68" height="68" rx="15" fill="#fff" opacity=".55"/>'
      + '<text x="50" y="68" text-anchor="middle" font-size="48" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">' + ch + mark + '</text>'
      + (deco || '');
  }
  A.harakat = function () {
    return '<rect x="2" y="2" width="96" height="96" rx="20" fill="#fffdf5" ' + st(2) + '/>'
      + '<rect x="6" y="22" width="26" height="56" rx="10" fill="#ffe0b2" ' + st(1.8) + '/>'
      + '<text x="19" y="62" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بَ</text>'
      + '<rect x="37" y="22" width="26" height="56" rx="10" fill="#c8e6c9" ' + st(1.8) + '/>'
      + '<text x="50" y="62" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بُ</text>'
      + '<rect x="68" y="22" width="26" height="56" rx="10" fill="#bbdefb" ' + st(1.8) + '/>'
      + '<text x="81" y="62" text-anchor="middle" font-size="26" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">بِ</text>';
  };
  A.shadda = function () { return card('ب', 'ّ', '#ffe0b2', sp(82, 22, 4.5)); };
  A.tanween = function () { return card('ب', 'ً', '#e1bee7', sp(20, 78, 4, '#f8bbd0')); };
  A.madd = function () { return card('بـا', '', '#b3e5fc', sp(20, 22, 4, '#b3e5fc')); };
  A.sentence = function (v) {
    return '<path d="M12 18 h76 q8 0 8 8 v34 q0 8 -8 8 H46 l-18 18 v-18 h-16 q-8 0 -8 -8 V26 q0 -8 8 -8Z" fill="#fffdf8" ' + st() + '/>'
      + '<path d="M24 36 h52 M24 48 h34" ' + sc(3.4, '#64b5f6') + '/>'
      + '<path d="M24 58 h20" ' + sc(3, '#b3e5fc') + '/>'
      + '<circle cx="78" cy="58" r="3" fill="#64b5f6"/><circle cx="86" cy="58" r="3" fill="#90caf9"/>';
  };
  A.question = function (v) {
    return '<circle cx="50" cy="50" r="31" fill="#ffd54f" ' + st() + '/>'
      + '<circle cx="50" cy="50" r="24" fill="#ffe082"/>'
      + '<text x="50" y="70" text-anchor="middle" font-size="44" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">؟</text>'
      + sp(20, 22, 4.5, '#fff') + sp(80, 24, 3.6, '#fff');
  };
  A.listen = function (v) {
    return '<path d="M26 52 q0 -26 24 -26 q24 0 24 26" fill="none" ' + sc(4.4, '#5c6bc0') + '/>'
      + '<rect x="16" y="48" width="15" height="26" rx="7" fill="#5c6bc0" ' + st(1.8) + '/>'
      + '<rect x="69" y="48" width="15" height="26" rx="7" fill="#5c6bc0" ' + st(1.8) + '/>'
      + '<path d="M88 56 q6 8 0 16 M94 50 q10 14 0 28" fill="none" ' + sc(2.4, '#7e57c2') + '/>'
      + '<path d="M6 56 q-6 8 0 16" fill="none" ' + sc(2, '#7e57c2') + '/>'
      + '<circle cx="50" cy="34" r="3" fill="#ffca28"/>';
  };

  /* ================= التميمة (قلمي) ================= */
  var PENCIL = '#ffcf3f', PENCIL_D = '#f0b400';
  function mascot(state) {
    var s = state || 'idle';
    var body = '<rect x="36" y="20" width="28" height="58" rx="9" fill="' + PENCIL + '" ' + st(2.4) + '/>'
      + '<rect x="36" y="20" width="9" height="58" rx="6" fill="#ffe082"/>'
      + '<rect x="36" y="10" width="28" height="14" rx="6" fill="' + C.pink + '" ' + st(2.4) + '/>'
      + '<rect x="36" y="10" width="28" height="6" rx="3" fill="#f8bbd0"/>'
      + '<path d="M36 78 l14 18 l14 -18Z" fill="' + C.peach + '" ' + st(2.4) + '/>'
      + '<path d="M46 88 l4 8 l4 -8Z" fill="' + INK + '"/>'
      + '<path d="M40 32 h20" ' + sc(1.6, PENCIL_D) + '/>';
    var arms, eyes, mouthTxt, extra = '';
    if (s === 'happy' || s === 'celebrate' || s === 'cheer') {
      arms = '<path d="M36 54 q-16 -10 -18 -24" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="16" cy="27" r="6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M64 54 q16 -10 18 -24" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="84" cy="27" r="6" fill="' + C.peach + '" ' + st(2) + '/>';
      eyes = '<path d="M43 46 q5 -8 10 0" fill="none" ' + st(2.4) + '/><path d="M55 46 q5 -8 10 0" fill="none" ' + st(2.4) + '/>';
      extra = sp(20, 52, 6) + sp(80, 54, 5, '#ffe082') + sp(50, 6, 4.6, '#fff59d');
    } else if (s === 'sad') {
      arms = '<path d="M36 58 q-12 6 -12 16" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="23" cy="76" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M64 58 q12 6 12 16" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="77" cy="76" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>';
      eyes = '<circle cx="48" cy="46" r="3.6" fill="' + INK + '"/><circle cx="62" cy="46" r="3.6" fill="' + INK + '"/>'
        + '<path d="M42 40 q5 -3 9 1 M58 41 q5 -3 9 0" fill="none" ' + st(1.8) + '/>';
      extra = tear(66, 52) + '<path d="M40 62 q10 -5 20 0" fill="none" ' + st(2) + '/>';
    } else if (s === 'talk') {
      arms = '<path d="M36 56 q-14 2 -16 12" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="19" cy="70" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M64 52 q14 -12 12 -26" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="75" cy="24" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>';
      eyes = eye(48, 46, 5) + eye(62, 46, 5);
      extra = '<ellipse cx="55" cy="58" rx="7" ry="6" fill="' + INK + '"/><path d="M50 60 q5 4 10 0" fill="' + C.rose + '"/>'
        + '<path d="M84 44 q4 -6 8 -2" fill="none" ' + sc(2, '#90caf9') + '/>';
    } else if (s === 'think') {
      arms = '<path d="M36 58 q-10 4 -12 14" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="23" cy="74" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M64 58 q8 6 2 14" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="66" cy="74" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>';
      eyes = eye(48, 46, 4.6) + eye(62, 46, 4.6);
      extra = '<text x="80" y="24" text-anchor="middle" font-size="18" fill="' + C.deep + '" font-family="serif">؟</text>';
    } else {
      arms = '<path d="M36 56 q-13 4 -14 14" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="21" cy="72" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>'
        + '<path d="M64 56 q13 -2 15 -14" fill="none" ' + sc(5.4, PENCIL_D) + '/><circle cx="80" cy="40" r="5.6" fill="' + C.peach + '" ' + st(2) + '/>';
      eyes = eye(48, 46, 5) + eye(62, 46, 5);
    }
    if (!mouthTxt) {
      if (s === 'talk' || s === 'celebrate' || s === 'cheer') mouthTxt = '';
      else if (s === 'sad') mouthTxt = '';
      else mouthTxt = '<path d="M48 56 q7 7 14 0" fill="none" ' + st(2.2) + '/>';
    }
    if (s === 'celebrate' || s === 'cheer') {
      extra += '<path d="M50 12 l-12 -3 l6 -9 l6 8 l6 -8 l6 9Z" fill="#7e57c2" ' + st(1.6) + '/>' + sp(50, 3, 3.4, '#ffd54f');
      extra += '<path d="M84 60 q10 6 6 18 q-10 -2 -10 -12Z" fill="' + C.rose + '" ' + st(1.6) + '/>';
    }
    return '<svg viewBox="-2 -2 104 116" class="k-mascot-svg" aria-hidden="true" focusable="false">'
      + '<ellipse cx="50" cy="104" rx="24" ry="4.6" fill="#000" opacity=".09"/>'
      + body + eyes + mouthTxt + arms + extra
      + '<circle cx="40" cy="52" r="4.6" fill="#ff9f9f" opacity=".45"/><circle cx="60" cy="52" r="4.6" fill="#ff9f9f" opacity=".45"/>'
      + '</svg>';
  }

  /* ================= بطاقة الحرف الكبيرة ================= */
  function letterSVG(ch) {
    var minis = LETTER_MINI[ch] || [], n = ++UID, i;
    var out = '<svg viewBox="0 0 100 100" class="k-art k-art--letter" aria-hidden="true" focusable="false">'
      + '<defs><linearGradient id="kl' + n + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e2"/><stop offset="1" stop-color="#ffe9bd"/></linearGradient></defs>'
      + '<rect x="2" y="2" width="96" height="96" rx="24" fill="url(#kl' + n + ')"/>'
      + '<rect x="2" y="2" width="96" height="96" rx="24" fill="none" stroke="#fff" stroke-width="2.4" opacity=".85"/>'
      + '<circle cx="50" cy="42" r="31" fill="#fff" opacity=".75"/>'
      + '<circle cx="50" cy="42" r="31" fill="none" ' + sc(2.2, '#ffcf3f') + '/>';
    for (i = 0; i < 8; i++) {
      var a = Math.PI * 2 / 8 * i + .4;
      out += '<circle cx="' + (50 + Math.cos(a) * 31).toFixed(1) + '" cy="' + (42 + Math.sin(a) * 31).toFixed(1) + '" r="3.4" fill="' + [C.coral, C.sun, C.mint, C.sky][i % 4] + '"/>';
    }
    out += '<text x="50" y="60" text-anchor="middle" font-size="44" font-family="\'Noto Naskh Arabic\',serif" fill="' + INK + '">' + ch + '</text>';
    for (i = 0; i < minis.length; i++) {
      out += '<g transform="translate(' + (50 - (minis.length - 1) * 16 + i * 32) + ',58) scale(.24)">'
        + (A[minis[i]] ? A[minis[i]](i) : '') + '</g>';
    }
    return out + '</svg>';
  }

  /* ================= الإطار والمشهد ================= */
  var SCENES = [
    ['#fff9e8', '#ffe7c2'], ['#eaf7ff', '#cfe8ff'], ['#f1fcea', '#d8f0cb'],
    ['#fdebf3', '#f9d3e3'], ['#f2eeff', '#e0d7ff'], ['#eaf9f7', '#cfeee8']
  ];
  var GROUND = ['#bfe6a8', '#a9dc93'];
  var OUTDOOR = ['dog', 'cat', 'lion', 'elephant', 'rabbit', 'fish', 'bird', 'duck', 'camel', 'cow', 'sheep',
    'horse', 'wolf', 'fox', 'monkey', 'bee', 'butterfly', 'rooster', 'whale', 'octopus', 'frog', 'giraffe',
    'sun', 'moon', 'star', 'cloud', 'rain', 'tree', 'palm', 'flower', 'mountain', 'sea', 'sand', 'house',
    'school', 'mosque', 'hospital', 'playground', 'flag', 'car', 'plane', 'ship', 'satellite'];
  var INDOOR = ['apple', 'lemon', 'banana', 'orange', 'dates', 'grapes', 'bread', 'milk', 'egg', 'candy',
    'door', 'pen', 'book', 'key', 'bed', 'basket', 'clock', 'bag', 'ball', 'cup', 'phone', 'computer', 'pot',
    'water', 'heart', 'hand', 'eye', 'ear', 'nose', 'mouth', 'boy', 'girl', 'mother', 'father', 'teacher',
    'doctor', 'family', 'friends', 'listen', 'question'];
  function isOut(id) { return OUTDOOR.indexOf(id) !== -1; }
  function isIn(id) { return INDOOR.indexOf(id) !== -1; }

  /* خلفية مشهد: سماء وتلال وأرض، أو جدار وطاولة */
  function backdrop(id, pal, hh, n) {
    var out = '';
    if (isOut(id)) {
      out += '<circle cx="78" cy="24" r="20" fill="#fff" opacity=".55"/>'
        + '<circle cx="78" cy="24" r="12" fill="#ffe9a0" opacity=".55"/>'
        + '<path d="M-4 72 q22 -16 44 -2 q22 14 46 -6 q10 -8 22 -4 v44 h-116Z" fill="' + GROUND[0] + '" opacity=".85"/>'
        + '<path d="M-4 80 q26 -12 50 0 q24 12 58 -4 v28 h-108Z" fill="' + GROUND[1] + '"/>'
        + '<path d="M0 80 q26 -10 50 1 q24 11 54 -3" fill="none" stroke="#fff" stroke-width="1.6" opacity=".5"/>';
    } else if (isIn(id)) {
      out += '<path d="M2 74 h96 v24 a22 22 0 0 1 -22 22 h-52 a22 22 0 0 1 -22 -22Z" fill="#fff" opacity=".45"/>'
        + '<path d="M2 74 h96" stroke="#e9d8b6" stroke-width="2" opacity=".8"/>'
        + '<ellipse cx="50" cy="86" rx="26" ry="5.5" fill="#cbb48c" opacity=".22"/>';
    } else {
      out += '<circle cx="78" cy="26" r="16" fill="#fff" opacity=".4"/>';
    }
    return out;
  }

  function svg(id, cls, seed) {
    if (!id || !A[id]) return '';
    var hh = hash(seed || id), pal = SCENES[hh % SCENES.length], n = ++UID;
    return '<svg viewBox="0 0 100 100" class="k-art ' + (cls || '') + '" aria-hidden="true" focusable="false">'
      + '<defs><linearGradient id="kg' + n + '" x1="0" y1="0" x2="0" y2="1">'
      + '<stop offset="0" stop-color="' + pal[0] + '"/><stop offset="1" stop-color="' + pal[1] + '"/></linearGradient>'
      + '<radialGradient id="kr' + n + '" cx="50%" cy="42%" r="62%">'
      + '<stop offset="60%" stop-color="#fff" stop-opacity="0"/><stop offset="100%" stop-color="#8d6e63" stop-opacity=".13"/>'
      + '</radialGradient></defs>'
      + '<rect x="1.2" y="1.2" width="97.6" height="97.6" rx="22" fill="url(#kg' + n + ')"/>'
      + backdrop(id, pal, hh, n)
      + '<rect x="1.2" y="1.2" width="97.6" height="97.6" rx="22" fill="url(#kr' + n + ')"/>'
      + '<g>' + A[id](hh % 3, seed) + '</g>'
      + '<rect x="1.2" y="1.2" width="97.6" height="97.6" rx="22" fill="none" stroke="#fff" stroke-width="2.4" opacity=".9"/>'
      + (hh % 3 === 0 ? sp(85, 79, 4.6, '#ffe082') : hh % 3 === 1 ? sp(16, 77, 4, '#fff59d') : '')
      + '</svg>';
  }

  /* ================= احتفال ================= */
  var CONF = ['#ff8a65', '#ffd54f', '#7ed6a5', '#64b5f6', '#f48fb1', '#b39ddb', '#ffca28'];
  function confetti(host, n) {
    if (!host) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div');
    box.className = 'k-confetti';
    var count = n || 26, i, s, kind, col, inner;
    for (i = 0; i < count; i++) {
      s = document.createElement('span');
      kind = i % 4; col = CONF[i % CONF.length];
      if (kind === 0) inner = '<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 1 Q11 8 19 10 Q11 12 10 19 Q9 12 1 10 Q9 8 10 1Z" fill="' + col + '"/></svg>';
      else if (kind === 1) inner = '<svg viewBox="0 0 20 20" width="100%" height="100%"><circle cx="10" cy="10" r="7" fill="' + col + '"/></svg>';
      else if (kind === 2) inner = '<svg viewBox="0 0 20 20" width="100%" height="100%"><rect x="3" y="6" width="14" height="8" rx="2" fill="' + col + '" transform="rotate(20 10 10)"/></svg>';
      else inner = '<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 17 Q2 12 2 7 Q2 3 6 3 Q9 3 10 6 Q11 3 14 3 Q18 3 18 7 Q18 12 10 17Z" fill="' + col + '"/></svg>';
      s.innerHTML = inner;
      s.style.left = (Math.random() * 100) + '%';
      s.style.width = (12 + Math.random() * 14).toFixed(0) + 'px';
      s.style.height = s.style.width;
      s.style.animationDelay = (Math.random() * .35).toFixed(2) + 's';
      s.style.setProperty('--dx', (Math.random() * 120 - 60).toFixed(0) + 'px');
      s.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      box.appendChild(s);
    }
    host.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 2400);
  }

  /* ================= خريطة الصور والكلمات ================= */
  var LETTER_MINI = {
    'ا': ['lion', 'rabbit'], 'ب': ['duck', 'door', 'house'], 'ت': ['dates', 'apple'], 'ث': ['fox'],
    'ج': ['camel', 'mountain'], 'ح': ['horse', 'whale'], 'خ': ['sheep', 'bread'], 'د': ['rooster', 'house'],
    'ذ': ['wolf'], 'ر': ['mountain'], 'ز': ['flower'], 'س': ['fish', 'car', 'cloud'],
    'ش': ['sun', 'tree'], 'ص': ['bird'], 'ض': ['frog'], 'ط': ['plane'], 'ظ': ['book'],
    'ع': ['bird', 'grapes', 'eye'], 'غ': ['cloud'], 'ف': ['elephant', 'butterfly'], 'ق': ['moon', 'pen', 'cat'],
    'ك': ['book', 'ball', 'cup'], 'ل': ['lemon', 'candy'], 'م': ['water', 'mosque', 'key'],
    'ن': ['palm', 'bee', 'star'], 'ه': ['phone', 'moon'], 'و': ['flower', 'boy'], 'ي': ['hand']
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
        var before = n[idx - 1], after = n[idx + k.n.length];
        var ok = (before === ' ' || n.slice(Math.max(0, idx - 2), idx) === 'ال') && (after === ' ' || after === 'ا' || after === 'ي' || after === 'ه');
        if (!ok) continue;
      }
      if (out.indexOf(k.id) === -1) out.push(k.id);
    }
    return out;
  }
  function find(text) { var r = matchText(text); return r.length ? r[0] : null; }

  window.KidsArt = {
    has: function (id) { return !!(id && A[id]); },
    ids: function () { return Object.keys(A); },
    svg: svg, letter: letterSVG, find: find, matchAll: matchText,
    bare: function (id, v) { return id && A[id] ? A[id](v || 0, id) : ''; },
    mascot: mascot, confetti: confetti, norm: norm, words: W
  };
})();
