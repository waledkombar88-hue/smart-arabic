/* زر «اسمع السؤال» — طريقة سهالات: الاستماع لكل سؤال قبل الإجابة
   ملف مشترك لصفحات تحدي المركزي (يُحمَّل بعد محتوى الصفحة) */
(function () {
  'use strict';
  if (!('speechSynthesis' in window)) return;
  var voice = null, muted = false;
  function pickVoice() {
    try {
      var vs = speechSynthesis.getVoices() || [];
      voice = vs.find(function (v) { return /ar[-_]SA/i.test(v.lang); }) ||
              vs.find(function (v) { return /^ar/i.test(v.lang); }) || null;
    } catch (e) {}
  }
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
  function clean(t) {
    var o = '', s = String(t);
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c < 0x600 && c !== 0x20) continue; o += s[i]; }
    return o.replace(/[«»"']/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function speak(txt, btn) {
    if (muted || !txt) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(clean(txt));
      u.lang = 'ar-SA'; u.rate = 0.92;
      if (voice) u.voice = voice;
      if (btn) { btn.classList.add('on'); u.onend = function () { btn.classList.remove('on'); }; }
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function attach() {
    var q = document.querySelector('#app .qtext');
    if (!q || q.dataset.say) return;
    q.dataset.say = '1';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'saybtn noprint'; b.textContent = '🔊 اسمع السؤال';
    b.onclick = function () {
      var p = document.querySelector('#app .passage');
      speak((p ? p.textContent + ' ' : '') + q.textContent, b);
    };
    q.parentNode.insertBefore(b, q);
  }
  var t = null;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(attach, 120); })
    .observe(document.body, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', attach);
  var st = document.createElement('style');
  st.textContent = '.saybtn{display:inline-flex;align-items:center;gap:6px;border:2px solid #1d86b5;background:#eef7fb;color:#0b6c85;font:inherit;font-weight:800;font-size:15px;border-radius:12px;padding:6px 12px;cursor:pointer;margin:0 0 8px}.saybtn:hover{background:#dceef7}.saybtn.on{background:#1d86b5;color:#fff}@media print{.saybtn{display:none!important}}';
  document.head.appendChild(st);
  document.addEventListener('click', function (e) {
    var m = e.target.closest && e.target.closest('#muteBtn');
    if (m) setTimeout(function () {
      var x = (m.textContent || '').indexOf('🔇') >= 0;
      muted = x;
      if (x) { try { speechSynthesis.cancel(); } catch (err) {} }
    }, 0);
  }, true);
})();
