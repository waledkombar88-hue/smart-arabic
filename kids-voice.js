/* العربية بذكاء — طبقة الصوت: اختيار أفضل صوت عربي أنثوي قريب من صوت طفلة،
   وتنسيق النبرة والسرعة، مع تعامل مع تحميل الأصوات في أندرويد وآيفون وسطح المكتب.
   Kids voice layer: best Arabic female voice + childlike tuning for every page. */
(function () {
  'use strict';
  if (!('speechSynthesis' in window)) return;

  var FEMALE = /hala|zariyah|zar iyah|salma|laila|layla|leila|zeina|zaynab|sana|amina|amany|nora|noura|sara|sarah|maryam|mariam|fatima|huda|rana|reem|shaimaa|yasmin|google.*(arab|عرب)|arabic.*female|فاطمة|هالة|سلمى|ليلى|نورا|سارة|مريم/i;
  var MALE = /maged|magid|tarik|tariq|naayf|shakir|hamza|omar|ali\b|bader|fahad|faisal|khalid|mahmoud|youssef|majed|حمدي|ماجد|طارق/i;
  var LANG_SCORE = { 'ar-sa': 46, 'ar-eg': 36, 'ar-ae': 30, 'ar-kw': 26, 'ar-qa': 24, 'ar-bh': 24, 'ar-om': 24, 'ar-jo': 22, 'ar-ma': 18, 'ar-dz': 16, 'ar-tn': 16, 'ar-iq': 16, 'ar-ly': 14, 'ar-sy': 18, 'ar-lb': 18, 'ar-ye': 16, 'ar-sd': 14, 'ar-ps': 14 };

  var chosen = null, chosenScore = -1, ready = false;

  function score(v) {
    var lang = String(v.lang || '').toLowerCase().replace('_', '-');
    var name = String(v.name || '');
    var s = 0;
    if (/^ar/.test(lang)) s += 20; else return -999;
    s += LANG_SCORE[lang] || 8;
    if (FEMALE.test(name)) s += 34;
    if (MALE.test(name)) s -= 55;
    if (/google/i.test(name)) s += 8;
    if (/microsoft/i.test(name)) s += 6;
    if (/enhanced|premium|neural|natural/i.test(name)) s += 14;
    if (v.localService === false) s += 4;
    if (v.default) s += 2;
    return s;
  }

  function pick() {
    var list = [];
    try { list = speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    if (!list.length) return chosen;
    var best = null, bestScore = -1, i, s;
    for (i = 0; i < list.length; i++) {
      s = score(list[i]);
      if (s > bestScore) { bestScore = s; best = list[i]; }
    }
    if (best && bestScore > -900) {
      chosen = best; chosenScore = bestScore;
      ready = true;
      try { document.documentElement.setAttribute('data-voice', best.name + ' · ' + best.lang); } catch (e) {}
    }
    return chosen;
  }
  pick();
  try { speechSynthesis.addEventListener('voiceschanged', pick); } catch (e) { speechSynthesis.onvoiceschanged = pick; }
  /* آيفون/سفاري: الأصوات تصل بعد أول لمسة */
  ['pointerdown', 'touchstart', 'click'].forEach(function (ev) {
    document.addEventListener(ev, function once() {
      if (!ready) pick();
      document.removeEventListener(ev, once, true);
    }, true);
  });

  function isArabic(text) {
    return /[\u0621-\u064A]/.test(String(text || ''));
  }

  /* نبرة طفولية: درجة أعلى قليلًا وسرعة مريحة */
  function tune(u) {
    var r = typeof u.rate === 'number' ? u.rate : 1;
    var p = typeof u.pitch === 'number' ? u.pitch : 1;
    u.rate = Math.min(1.25, Math.max(0.82, r * 1.03));
    u.pitch = Math.min(2, Math.max(p, 1.42));
    u.volume = 1;
  }

  var nativeSpeak = speechSynthesis.speak.bind(speechSynthesis);
  speechSynthesis.speak = function (u) {
    try {
      if (u && isArabic(u.text)) {
        var v = chosen || pick();
        if (v) u.voice = v;
        if (!u.lang || !/^ar/i.test(u.lang)) u.lang = 'ar-SA';
        tune(u);
      }
    } catch (e) {}
    return nativeSpeak(u);
  };

  window.KVoice = {
    pick: pick,
    best: function () { return chosen || pick(); },
    name: function () { return chosen ? (chosen.name + ' · ' + chosen.lang) : ''; },
    tune: tune,
    speak: function (text, opts) {
      if (!text) return;
      opts = opts || {};
      try {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(String(text));
        u.lang = 'ar-SA';
        if (opts.rate) u.rate = opts.rate;
        if (opts.pitch) u.pitch = opts.pitch;
        var v = chosen || pick();
        if (v) u.voice = v;
        tune(u);
        if (opts.onend) u.onend = opts.onend;
        speechSynthesis.speak(u);
        return u;
      } catch (e) { return null; }
    },
    stop: function () { try { speechSynthesis.cancel(); } catch (e) {} }
  };
})();
