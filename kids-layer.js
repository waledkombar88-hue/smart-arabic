/* ===== طبقة شكل الأطفال: تميمة، رسوم للأسئلة والخيارات، احتفال ===== */
(function () {
  'use strict';
  if (!window.KidsArt) return;
  var K = window.KidsArt;
  var body = document.body;
  var LEVEL = body.getAttribute('data-kids') || 'g1';
  var PLAY = LEVEL === 'kg' || LEVEL === 'g1' || LEVEL === 'section';
  var HEAD = { kg: 'cat', g1: 'pen', g2: 'book', g3: 'moon' };
  var PRAISE = ['أحسنت يا بطل!', 'رائع جدًا!', 'ممتاز! استمر', 'أنت نجم!', 'إجابة صحيحة، كفو!'];
  var CHEER = ['حاول مرة أخرى، أنت تقدر!', 'لا بأس، نتعلم معًا', 'قريب جدًا! جرب من جديد', 'خذ نفسًا وأعد المحاولة'];
  var HELLO = ['مرحبًا! أنا قلمي', 'هيا نتعلم معًا!', 'اضغط عليّ لأشجعك', 'جاهز للعب والتعلم؟'];
  var lastFeedback = null, lastCheerKey = '', lastResult = '', muted = false;

  try { muted = localStorage.getItem('sa_muted') === '1'; } catch (e) {}

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function reduce() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ---------- التميمة ---------- */
  var mascotEl, bubbleEl, bubbleTimer;
  function mountMascot() {
    if (document.querySelector('.k-mascot')) return;
    mascotEl = document.createElement('button');
    mascotEl.className = 'k-mascot';
    mascotEl.type = 'button';
    mascotEl.setAttribute('aria-label', 'قلمي — صديقك في التعلم');
    mascotEl.innerHTML = K.mascot('idle');
    mascotEl.addEventListener('click', function () {
      var t = pick(HELLO);
      say(t);
      bubble(t);
      mood('talk');
      setTimeout(function () { if (mascotEl) mascotEl.innerHTML = K.mascot('idle'); }, 1900);
    });
    document.body.appendChild(mascotEl);
  }
  function mood(state) {
    if (!mascotEl) return;
    mascotEl.innerHTML = K.mascot(state);
    mascotEl.classList.remove('k-mascot--happy', 'k-mascot--sad', 'k-mascot--celebrate');
    if (state !== 'idle') {
      void mascotEl.offsetWidth;
      mascotEl.classList.add(state === 'sad' ? 'k-mascot--sad' : state === 'celebrate' ? 'k-mascot--celebrate' : 'k-mascot--happy');
      setTimeout(function () { if (mascotEl) mascotEl.classList.remove('k-mascot--happy', 'k-mascot--sad', 'k-mascot--celebrate'); }, state === 'celebrate' ? 2600 : 1600);
    }
  }
  function bubble(text) {
    if (bubbleEl && bubbleEl.parentNode) bubbleEl.parentNode.removeChild(bubbleEl);
    bubbleEl = document.createElement('div');
    bubbleEl.className = 'k-mascot-bubble';
    bubbleEl.textContent = text;
    document.body.appendChild(bubbleEl);
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { if (bubbleEl && bubbleEl.parentNode) bubbleEl.parentNode.removeChild(bubbleEl); }, 2600);
  }
  function say(text) {
    if (muted || !('speechSynthesis' in window)) return;
    try {
      if (window.KVoice) { window.KVoice.speak(text, { rate: .97 }); return; }
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-SA'; u.rate = .97; u.pitch = 1.42;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---------- زينة الخلفية ---------- */
  function mountSky() {
    if (document.querySelector('.k-sky') || reduce()) return;
    var box = document.createElement('div');
    box.className = 'k-sky';
    var items = PLAY ? ['cloud', 'butterfly', 'star', 'flower', 'cloud', 'sun'] : ['cloud', 'star', 'cloud'];
    var pos = [[4, 10], [80, 6], [10, 58], [86, 42], [34, 84], [64, 70]];
    var size = PLAY ? [104, 46, 26, 42, 86, 52] : [96, 24, 78];
    items.forEach(function (id, i) {
      var s = document.createElement('span');
      s.className = 'k-sky-art';
      s.innerHTML = K.bare(id, i);
      s.style.insetInlineStart = pos[i][0] + '%';
      s.style.top = pos[i][1] + '%';
      s.style.width = size[i] + 'px';
      s.style.height = size[i] + 'px';
      s.style.animationDelay = (i * .7).toFixed(1) + 's';
      box.appendChild(s);
    });
    document.body.appendChild(box);
  }

  /* ---------- مساعدات الرسوم ---------- */
  var UNIT_ART = [
    [/أهلا|أصحاب|صديق|جيراني/, 'friends'], [/عائل|أسرة|أقارب|جدي/, 'family'],
    [/مسكن|بيت/, 'house'], [/وطن|بلادي|علم/, 'flag'], [/ملبس/, 'bag'],
    [/رمل/, 'sand'], [/ماء/, 'water'], [/غذائ|طعام|أطعم/, 'apple'],
    [/أيدي|يد/, 'hand'], [/حروف|حرف/, 'listen'], [/مدرس|مدين/, 'school'],
    [/صحتي|سلامتي|عيادة|مريض/, 'doctor'], [/ألعاب|هوايات/, 'ball'],
    [/حيوان/, 'cat'], [/مناسب/, 'candy'], [/اتصال|مواصلات/, 'phone'],
    [/عمل|مهن/, 'teacher'], [/بحر|محيط/, 'sea'], [/علماء/, 'book'],
    [/أخلاق|قيم/, 'heart'], [/ربوع|مصايف/, 'mountain'], [/قمح|زراع/, 'bread'],
    [/إنترنت|هاتف|أقمار/, 'computer'], [/تعاون/, 'friends'], [/إيثار|عطاء/, 'heart']
  ];
  function unitArt(title) {
    var t = String(title || ''), i;
    for (i = 0; i < UNIT_ART.length; i++) if (UNIT_ART[i][0].test(t)) return UNIT_ART[i][1];
    return K.find(t);
  }
  function itemArt(label) {
    var t = String(label || '');
    var m = t.match(/حرف\s*(?:[\(\[]\s*([\u0621-\u064A])\s*[\)\]]|[«"\u201C']([\u0621-\u064A])[»"\u201D'])/);
    if (m && (m[1] || m[2])) return { letter: m[1] || m[2] };
    if (/استماع/.test(t)) return { id: 'listen' };
    if (/نموذج|اختبار/.test(t)) return { id: 'question' };
    if (/تنوين/.test(t)) return { id: 'tanween' };
    if (/شدة|تضعيف/.test(t)) return { id: 'shadda' };
    if (/مدود|مد\b/.test(t)) return { id: 'madd' };
    if (/جمل/.test(t)) return { id: 'sentence' };
    if (/حركات|فتحة|ضمة|كسرة/.test(t)) return { id: 'harakat' };
    if (/حروف|أصوات|الحروف/.test(t)) return { id: 'harakat' };
    if (/مواضع|الكلمات/.test(t)) return { id: 'sentence' };
    if (/لام شمسية/.test(t)) return { id: 'sun' };
    if (/لام قمرية/.test(t)) return { id: 'moon' };
    var id = K.find(t);
    return id ? { id: id } : null;
  }

  /* ---------- سؤال ---------- */
  var ctxSpec = null;
  function questionArt(stem) {
    var m = stem.match(/حرف\s*(?:[\(\[]\s*([\u0621-\u064A])\s*[\)\]]|[«"\u201C']([\u0621-\u064A])[»"\u201D'])/);
    if (m && (m[1] || m[2]) && /حرف|حروف/.test(stem)) return { letter: m[1] || m[2] };
    var id = K.find(stem);
    if (id) return { id: id };
    return ctxSpec;
  }
  function decorateQuestion(root) {
    var qtext = root.querySelector('.qtext');
    if (!qtext || qtext.getAttribute('data-kdone')) return;
    qtext.setAttribute('data-kdone', '1');
    var stem = qtext.textContent.replace(/^[٠-٩\d]+\s*\)\s*/, '');
    var spec = questionArt(stem);
    if (spec) {
      var wrap = document.createElement('div');
      wrap.className = 'k-qart';
      wrap.innerHTML = spec.letter ? K.letter(spec.letter) : K.svg(spec.id, '', stem);
      qtext.parentNode.insertBefore(wrap, qtext);
    }
  }

  var ORD = ['أ', 'ب', 'ج', 'د', 'هـ'];
  function decorateOptions(root) {
    var opts = root.querySelectorAll('.opts button');
    if (!opts.length) return;
    var isTF = opts.length === 2 && /صح/.test(opts[0].textContent) && /خطأ/.test(opts[1].textContent);
    Array.prototype.forEach.call(opts, function (btn, i) {
      if (btn.getAttribute('data-kdone')) return;
      btn.setAttribute('data-kdone', '1');
      if (isTF) { btn.classList.add('k-tf'); return; }
      var text = (btn.textContent || '').trim();
      var letter = '';
      var m = text.match(/^([أ-ي]|هـ)\s*\)\s*/);
      if (m) { letter = m[1]; text = text.slice(m[0].length); }
      else letter = ORD[i] || '';
      var em = text.match(/^([^\u0621-\u064A0-9a-zA-Z\s]+)\s*/);
      var emoji = em ? em[1] : '';
      var word = em ? text.slice(em[0].length) : text;
      var artId = K.find(word);
      var html = '<span class="k-letter">' + esc(letter) + '</span>';
      html += '<span class="k-word">' + esc(word) + '</span>';
      if (artId) html += '<span class="k-opt-art">' + K.svg(artId, '', word) + '</span>';
      else if (emoji) html += '<span class="k-emoji">' + esc(emoji) + '</span>';
      btn.innerHTML = html;
    });
  }

  /* ---------- صفحات القسم والدروس ---------- */
  function decorateHome(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.unitcard'), function (card) {
      var head = card.querySelector('.uhead b');
      if (!head || card.querySelector('.k-unitart')) return;
      var id = unitArt(head.textContent);
      if (!id) return;
      var s = document.createElement('span');
      s.className = 'k-unitart';
      s.innerHTML = K.svg(id, '', head.textContent);
      var sum = card.querySelector('summary');
      if (sum) sum.insertBefore(s, sum.firstChild); else head.parentNode.insertBefore(s, head);
    });
    Array.prototype.forEach.call(root.querySelectorAll('.item'), function (a) {
      if (a.getAttribute('data-kdone')) return;
      a.setAttribute('data-kdone', '1');
      var lab = a.querySelector('.itx b');
      var em = a.querySelector('.iem');
      if (!lab || !em) return;
      var spec = itemArt(lab.textContent);
      if (!spec) {
        var card = a.closest('.unitcard');
        var uh = card && card.querySelector('.uhead b');
        var uid = uh ? unitArt(uh.textContent) : null;
        spec = uid ? { id: uid } : { id: 'star' };
      }
      var s = document.createElement('span');
      s.className = 'k-iemart';
      s.innerHTML = spec.letter ? K.letter(spec.letter) : K.svg(spec.id, '', lab.textContent);
      em.parentNode.replaceChild(s, em);
    });
    var ROT = ['star', 'lion', 'fish', 'bird', 'moon', 'flower', 'ball', 'cat'];
    Array.prototype.forEach.call(root.querySelectorAll('.idxitem'), function (it, i) {
      if (it.getAttribute('data-kdone')) return;
      it.setAttribute('data-kdone', '1');
      var id = ROT[i % ROT.length];
      var s2 = document.createElement('span');
      s2.className = 'k-idxart';
      s2.innerHTML = K.svg(id, '', (it.textContent || '').slice(0, 18));
      it.insertBefore(s2, it.firstChild);
      var bb = it.querySelector('b');
      if (bb && bb.firstChild && bb.firstChild.nodeType === 3) {
        bb.firstChild.nodeValue = bb.firstChild.nodeValue.replace(/^[\s\u2600-\u27BF\uD800-\uDFFF\uFE0F]+/, '');
      }
    });
    Array.prototype.forEach.call(root.querySelectorAll('.gglyph'), function (g) {
      if (g.getAttribute('data-kdone')) return;
      g.setAttribute('data-kdone', '1');
      var card = g.closest('.gcard');
      var cls = card ? card.className : '';
      var id = /g1/.test(cls) ? HEAD.g1 : /g2/.test(cls) ? HEAD.g2 : /g3/.test(cls) ? HEAD.g3 : HEAD.kg;
      g.innerHTML = K.svg(id, '', id + LEVEL);
    });
  }

  function decorateLesson(root) {
    var h2 = root.querySelector('.card h2');
    if (!h2 || h2.getAttribute('data-kdone')) return;
    h2.setAttribute('data-kdone', '1');
    var spec = itemArt(h2.textContent);
    if (!spec) {
      var cr = root.querySelector('.crumb');
      var cid = cr ? unitArt(cr.textContent) : null;
      if (!cid) return;
      spec = { id: cid };
    }
    var s = document.createElement('span');
    s.className = 'k-titleart';
    s.innerHTML = spec.letter ? K.letter(spec.letter) : K.svg(spec.id, '', h2.textContent);
    h2.insertBefore(s, h2.firstChild);
    var card = h2.closest('.card');
    if (card && !card.querySelector('.k-lessonart')) {
      var big = document.createElement('div');
      big.className = 'k-lessonart';
      big.innerHTML = spec.letter ? K.letter(spec.letter) : K.svg(spec.id, '', h2.textContent);
      card.insertBefore(big, card.firstChild);
    }
  }

  function decorateHero(root) {
    var hero = root.querySelector('.hero');
    if (!hero || hero.querySelector('.k-heroart')) return;
    var s = document.createElement('span');
    s.className = 'k-heroart';
    s.innerHTML = K.svg(HEAD[LEVEL] || 'star', '', LEVEL + (document.title || ''));
    var h1 = hero.querySelector('h1');
    if (h1) hero.insertBefore(s, h1); else hero.insertBefore(s, hero.firstChild);
  }

  /* ---------- التقدّم والنتيجة ---------- */
  function decorateProgress(root) {
    var bar = root.querySelector('.progress');
    if (!bar) return;
    var fill = bar.querySelector('i');
    var pct = fill ? parseInt((fill.style.width || '0'), 10) : 0;
    bar.setAttribute('data-pct', String(isNaN(pct) ? 0 : pct));
  }
  function celebrate(root) {
    var score = root.querySelector('.score-big');
    if (!score) return;
    var key = score.textContent + '|' + (root.querySelector('.stars') ? root.querySelector('.stars').textContent : '');
    if (key === lastResult) return;
    lastResult = key;
    var txt = score.textContent;
    var m = txt.match(/([٠-٩\d]+)\s*\/\s*([٠-٩\d]+)/);
    var pct = 0;
    if (m) {
      var a = parseInt(m[1].replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }), 10);
      var b = parseInt(m[2].replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }), 10);
      pct = b ? Math.round(a / b * 100) : 0;
    }
    mood(pct >= 90 ? 'celebrate' : pct >= 50 ? 'happy' : 'sad');
    bubble(pct >= 90 ? 'بطل! 🏆' : pct >= 50 ? pick(PRAISE) : pick(CHEER));
    var card = score.closest('.card');
    if (card && !card.querySelector('.k-resultart')) {
      var r = document.createElement('div');
      r.className = 'k-resultart';
      r.innerHTML = K.svg(pct >= 90 ? 'lion' : pct >= 70 ? 'star' : pct >= 50 ? 'sun' : 'cloud', '', 'res' + pct);
      card.insertBefore(r, card.firstChild);
    }
    if (pct >= 50) K.confetti(document.body, PLAY ? 34 : 20);
    if (pct >= 50 && window.SACheer) window.SACheer.celebrate(pct >= 90 ? 9 : 7);
  }

  /* تشجيع الإجابة الصحيحة: تصفيق قوي، وكل ثلاث إجابات «كفووووو» */
  function cheerCorrect(el) {
    if (!el || !window.SACheer) return;
    var key = el.className + '|' + el.textContent;
    if (key === lastCheerKey) return;
    lastCheerKey = key;
    window.SACheer.correct();
  }
  function watchFeedback() {
    var el = document.querySelector('.feedback.ok, .feedback.no, .fb.ok, .fb.no');
    if (!el) { lastFeedback = null; return; }
    var key = el.className + '|' + el.textContent;
    if (key === lastFeedback) return;
    lastFeedback = key;
    var ok = /(^|\s)ok(\s|$)/.test(el.className);
    if (ok) {
      mood('happy');
      bubble(pick(PRAISE));
      K.confetti(document.body, PLAY ? 18 : 10);
      cheerCorrect(el);
    } else {
      mood('sad');
      bubble(pick(CHEER));
    }
  }

  /* ---------- التشغيل ---------- */
  function decorate() {
    var app = document.getElementById('app') || document.body;
    decorateHero(app);
    decorateHome(app);
    var isQ = !!app.querySelector('.qtext');
    var crumb = app.querySelector('.crumb');
    if (crumb) { var cid = unitArt(crumb.textContent) || K.find(crumb.textContent); if (cid) ctxSpec = { id: cid }; }
    if (isQ) {
      decorateQuestion(app);
      decorateOptions(app);
      decorateProgress(app);
      watchFeedback();
      celebrate(app);
    } else {
      decorateLesson(app);
    }
  }

  var raf = null;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = null; try { decorate(); } catch (e) {} });
  }

  function boot() {
    body.classList.add('kids');
    mountMascot();
    mountSky();
    decorate();
    var target = document.getElementById('app') || document.body;
    new MutationObserver(schedule).observe(target, { childList: true, subtree: true });
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && (t.closest('.opts button') || t.closest('#next') || t.closest('.btn'))) {
        setTimeout(schedule, 60);
        setTimeout(function () {
          cheerCorrect(document.querySelector('.feedback.ok, .fb.ok'));
          try { celebrate(document.getElementById('app') || document.body); } catch (e) {}
        }, 150);
      }
    }, true);
    setTimeout(function () { bubble(pick(HELLO)); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
