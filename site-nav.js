/* العربية بذكاء — «الصفحة الرئيسية» في كل صفحة فرعية
   A «الصفحة الرئيسية» link back to the homepage on every sub-page.
   Add <script src="site-nav.js?v=nav-1" defer></script> to a page; the homepage skips itself,
   and pages that already show that exact link are left alone. */
(function () {
  'use strict';

  var path = location.pathname || '/';
  var parts = path.split('/').filter(Boolean);
  var dirCount = /\/$/.test(path) ? parts.length : parts.length - 1;
  var isHome = parts.length <= 1 || (parts.length === 2 && /^index\.html?$/i.test(parts[1]));
  var home = dirCount <= 1 ? './' : new Array(dirCount).join('../');

  var css = `
    .sa-topbar{box-sizing:border-box;position:sticky;top:0;z-index:900;display:flex;align-items:center;gap:10px;
      padding:7px 12px;background:#fffffff2;border-bottom:1px solid #d9e7eb;box-shadow:0 2px 10px rgba(20,60,80,.07);
      font-family:Tajawal,Tahoma,Arial,sans-serif;font-size:15px;line-height:1;direction:rtl}
    .sa-topbar--static{position:static}
    .sa-topbar__home{display:inline-flex;align-items:center;gap:7px;padding:8px 16px;border-radius:999px;
      background:linear-gradient(100deg,#0b7f8d,#1d86b5);color:#fff!important;font-weight:800;font-size:15px;
      text-decoration:none!important;box-shadow:0 3px 10px rgba(29,134,181,.3);white-space:nowrap;transition:filter .15s}
    .sa-topbar__home:hover,.sa-topbar__home:focus-visible{filter:brightness(1.08)}
    .sa-topbar__home svg{width:19px;height:19px;flex:0 0 auto}
    .sa-topbar__brand{margin-inline-start:auto;display:inline-flex;align-items:center;gap:6px;color:#0a4a63!important;
      font-weight:800;font-size:14.5px;text-decoration:none!important;opacity:.9}
    .sa-topbar__brand:hover{opacity:1}
    @media(max-width:420px){
      .sa-topbar{padding:6px 9px;font-size:14px}
      .sa-topbar__home{padding:7px 13px;font-size:14px}
      .sa-topbar__brand{font-size:13px}
    }
    @media print{.sa-topbar{display:none!important}}
  `;

  function style() {
    if (document.getElementById('sa-topbar-style')) return;
    var tag = document.createElement('style');
    tag.id = 'sa-topbar-style';
    tag.textContent = css;
    (document.head || document.documentElement).appendChild(tag);
  }

  function topAlreadyFixed(bar) {
    var candidates = document.body.querySelectorAll('header,nav,.top,.topbar,.hdr,.header');
    for (var i = 0; i < candidates.length; i++) {
      var node = candidates[i];
      if (node === bar || bar.contains(node)) continue;
      var cs = null;
      try { cs = getComputedStyle(node); } catch (e) { continue; }
      if (!cs) continue;
      var pos = cs.position;
      if ((pos === 'fixed' || pos === 'sticky') && (parseInt(cs.top, 10) || 0) <= 4) return true;
    }
    return false;
  }

  function build() {
    if (isHome || !document.body || document.querySelector('.sa-topbar')) return;
    var links = document.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      var text = (links[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (text === 'الصفحة الرئيسية') return;
    }
    style();
    var bar = document.createElement('div');
    bar.className = 'sa-topbar';
    bar.setAttribute('dir', 'rtl');

    var home_ = document.createElement('a');
    home_.className = 'sa-topbar__home';
    home_.href = home;
    home_.setAttribute('aria-label', 'العودة إلى الصفحة الرئيسية');
    home_.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5M5 9v12h5v-6h4v6h5V9"/></svg>' +
      '<span>الصفحة الرئيسية</span>';

    var brand = document.createElement('a');
    brand.className = 'sa-topbar__brand';
    brand.href = home;
    brand.textContent = 'العربية بذكاء';

    bar.appendChild(home_);
    bar.appendChild(brand);
    document.body.insertBefore(bar, document.body.firstChild);
    if (topAlreadyFixed(bar)) bar.classList.add('sa-topbar--static');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build, { once: true });
  } else {
    build();
  }
})();
