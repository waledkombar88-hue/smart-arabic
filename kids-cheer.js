/* العربية بذكاء — تشجيع قوي: تصفيق طويل عالٍ + كلمة «كفووووو»
   Stronger encouragement for the site: a long, loud applause built in the browser
   (no audio files, no network) plus the word «كفووووو» on screen and in the voice.
   Public API: window.SACheer.clap() / .cheer() / .celebrate(seconds) / .kafu() / .stop() */
(function () {
  'use strict';
  if (window.SACheer) return;

  var MUTE_KEYS = ['sa_muted', 'smart-arabic-sound-off'];
  var override = null, AC = null, out = null, buffer = null;
  var sources = [], gainNode = null, lastCelebrate = 0, lastClap = 0, okCount = 0;

  function storedMuted() {
    for (var i = 0; i < MUTE_KEYS.length; i++) {
      try { if (localStorage.getItem(MUTE_KEYS[i]) === '1') return true; } catch (e) {}
    }
    return false;
  }
  function isMuted() { return override === null ? storedMuted() : override; }

  function audio() {
    if (!AC) {
      try {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        AC = new C();
        var comp = AC.createDynamicsCompressor();
        try {
          comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 4;
          comp.attack.value = .004; comp.release.value = .24;
        } catch (e) {}
        out = AC.createGain();
        out.gain.value = 1;
        out.connect(comp);
        comp.connect(AC.destination);
      } catch (e) { AC = null; out = null; }
    }
    if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    return AC;
  }

  /* تصفيق حقيقي الملمح: همهمة جمهور + مئات الأكفّ المتداخلة */
  function applauseBuffer(seconds) {
    var rate = AC.sampleRate, n = Math.max(1, Math.ceil(seconds * rate));
    var data = AC.createBuffer(1, n, rate), d = data.getChannelData(0);
    var i, j, t, w;

    var lo = 0, hi = 0;
    var loA = 1 - Math.exp(-2 * Math.PI * 700 / rate), hiA = 1 - Math.exp(-2 * Math.PI * 5200 / rate);
    for (i = 0; i < n; i++) {
      w = Math.random() * 2 - 1;
      lo += loA * (w - lo); hi += hiA * (w - hi);
      t = i / rate;
      var swell = Math.min(1, t / .45) * (.78 + .22 * Math.sin(t * 2.3) * Math.sin(t * .9 + 1.2));
      d[i] = (hi - lo) * .09 * swell;
    }

    var claps = Math.round(seconds * 52), clapLen = Math.round(.085 * rate);
    var cA = 1 - Math.exp(-2 * Math.PI * 1200 / rate), cB = 1 - Math.exp(-2 * Math.PI * 5600 / rate);
    for (var c = 0; c < claps; c++) {
      var at = Math.floor(Math.random() * Math.max(1, n - clapLen - 1));
      var amp = .3 + Math.random() * .7, a = 0, b = 0;
      for (j = 0; j < clapLen; j++) {
        w = Math.random() * 2 - 1;
        a += cA * (w - a); b += cB * (w - b);
        t = j / rate;
        var env = Math.min(1, t / .0012) * (.72 * Math.exp(-t / .009) + .28 * Math.exp(-t / .03));
        d[at + j] += (b - a) * env * amp * .85;
      }
    }

    var peak = 0;
    for (i = 0; i < n; i++) { var v = d[i] < 0 ? -d[i] : d[i]; if (v > peak) peak = v; }
    if (peak > 0) { var k = .95 / peak; for (i = 0; i < n; i++) d[i] *= k; }
    return data;
  }

  function stopApplause() {
    for (var i = 0; i < sources.length; i++) { try { sources[i].stop(); } catch (e) {} try { sources[i].disconnect(); } catch (e) {} }
    sources = [];
    if (gainNode) { try { gainNode.disconnect(); } catch (e) {} gainNode = null; }
  }

  function applause(total, level) {
    if (isMuted()) return;
    try {
      playApplause(total, level);
    } catch (e) { /* الصوت قد يكون ممنوعًا في بعض المتصفحات: تبقى كلمة «كفووووو» ظاهرة */ }
  }

  function playApplause(total, level) {
    var c = audio();
    if (!c) return;
    total = Math.max(1, Math.min(15, total || 7));
    stopApplause();
    if (!buffer || buffer.sampleRate !== c.sampleRate) buffer = applauseBuffer(4);
    var t0 = c.currentTime + .03;
    gainNode = c.createGain();
    var lvl = Math.min(1, Math.max(.1, level || 1));
    gainNode.gain.setValueAtTime(.0001, t0);
    gainNode.gain.exponentialRampToValueAtTime(lvl, t0 + .16);
    gainNode.gain.setValueAtTime(lvl, t0 + Math.max(.4, total - 1));
    gainNode.gain.exponentialRampToValueAtTime(.0001, t0 + total);
    gainNode.connect(out);
    var chunk = 4, step = chunk - .5, start = 0, guard = 0;
    while (start < total - .25 && guard++ < 12) {
      var s = c.createBufferSource();
      s.buffer = buffer;
      try { s.playbackRate.value = .97 + Math.random() * .07; } catch (e) {}
      s.connect(gainNode);
      try { s.start(t0 + start, Math.random() * .2); s.stop(t0 + total + .2); } catch (e) {}
      sources.push(s);
      start += step;
    }
  }

  /* ---------- كلمة «كفووووو» على الشاشة ---------- */
  var styles = document.createElement('style');
  styles.textContent = `
    .sa-kafu{position:fixed;inset-inline:0;top:26%;z-index:9999;display:flex;flex-direction:column;align-items:center;gap:.1em;
      pointer-events:none;direction:rtl;text-align:center;animation:sa-kafu-in .5s cubic-bezier(.18,1.5,.42,1) both}
    .sa-kafu__word{font-family:'Baloo Bhaijaan 2',Tajawal,system-ui,sans-serif;font-weight:800;
      font-size:clamp(2.6rem,13vw,7rem);line-height:1.1;letter-spacing:.01em;
      background:linear-gradient(180deg,#fff6c9 0%,#ffd34d 34%,#f5a623 62%,#d97b06 100%);
      -webkit-background-clip:text;background-clip:text;color:transparent;
      -webkit-text-stroke:2px #7a4a06;
      filter:drop-shadow(0 6px 0 #ffffff) drop-shadow(0 10px 18px rgba(20,60,80,.35));
      animation:sa-kafu-pop .85s cubic-bezier(.2,1.7,.4,1) both,sa-kafu-wiggle 1.1s .85s ease-in-out both}
    .sa-kafu__emoji{font-size:clamp(1.5rem,6vw,2.6rem);letter-spacing:.25em;animation:sa-kafu-pop .7s .12s cubic-bezier(.2,1.7,.4,1) both}
    @keyframes sa-kafu-in{from{opacity:0}to{opacity:1}}
    @keyframes sa-kafu-pop{0%{opacity:0;transform:scale(.35) rotate(-9deg)}70%{opacity:1;transform:scale(1.1) rotate(2deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
    @keyframes sa-kafu-wiggle{0%,100%{transform:rotate(-2deg) scale(1)}50%{transform:rotate(2deg) scale(1.04)}}
    @media(prefers-reduced-motion:reduce){.sa-kafu,.sa-kafu__word,.sa-kafu__emoji{animation:none!important}}
    @media print{.sa-kafu{display:none!important}}
  `;
  try { (document.head || document.documentElement).appendChild(styles); } catch (e) {}

  function showKafu(ms) {
    try {
      var node = document.createElement('div');
      node.className = 'sa-kafu';
      node.setAttribute('role', 'status');
      node.setAttribute('aria-label', 'كفووووو');
      var word = document.createElement('span');
      word.className = 'sa-kafu__word';
      word.textContent = 'كفووووو';
      var emo = document.createElement('span');
      emo.className = 'sa-kafu__emoji';
      emo.setAttribute('aria-hidden', 'true');
      emo.textContent = '👏 🏆 👏';
      node.appendChild(word);
      node.appendChild(emo);
      document.body.appendChild(node);
      setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, ms || 2900);
    } catch (e) {}
  }

  function kafu() {
    showKafu(2900);
    if (isMuted()) return;
    var words = 'كفو كفو';
    try {
      if (window.KVoice && window.KVoice.speak) { window.KVoice.speak(words, { rate: .95, pitch: 1.42 }); return; }
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(words);
      u.lang = 'ar-SA'; u.rate = .95; u.pitch = 1.42; u.volume = 1;
      var list = speechSynthesis.getVoices() || [], v = null;
      for (var i = 0; i < list.length; i++) { if (/^ar/i.test(list[i].lang)) { v = list[i]; break; } }
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- الواجهة ---------- */
  function clap() {
    var now = Date.now();
    if (now - lastClap < 700) return;
    lastClap = now;
    applause(2.6, .92);
  }
  function cheer() {
    var now = Date.now();
    if (now - lastCelebrate < 1200) return;
    lastCelebrate = now;
    applause(3.6, .97);
    kafu();
  }
  function celebrate(seconds) {
    var now = Date.now();
    if (now - lastCelebrate < 1500) return;
    lastCelebrate = now;
    applause(seconds || 8, 1);
    kafu();
  }
  window.SACheer = {
    applause: function (seconds, level) { applause(seconds || 7, level || .95); },
    clap: clap,
    cheer: cheer,
    celebrate: celebrate,
    kafu: kafu,
    stop: function () { stopApplause(); try { if (window.KVoice && window.KVoice.stop) window.KVoice.stop(); } catch (e) {} },
    isMuted: isMuted,
    setMuted: function (v) { override = (v === null || v === undefined) ? null : !!v; if (isMuted()) stopApplause(); },
    /* كل إجابة صحيحة: تصفيق قوي، وكل ثلاث إجابات: «كفووووو» */
    correct: function () {
      okCount++;
      if (okCount % 3 === 0) cheer(); else clap();
    },
    count: function () { return okCount; },
    reset: function () { okCount = 0; }
  };
})();
