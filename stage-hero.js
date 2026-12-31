/* ===== لوحة المرحلة الرئيسية =====
   تبني الواجهة داخل <div class="stage-hero" data-stage="kg|primary|middle|secondary"></div>
   وتدير تبديل صور المرحلة كل أربع ثوانٍ. */
(function () {
  'use strict';

  var FEATURES = [
    ['read', 'teal', 'محتوى شامل', 'لكافة المهارات'],
    ['target', 'coral', 'اختبارات دورية', 'وتقارير أداء'],
    ['bulb', 'amber', 'دروس تفاعلية', 'مضبوطة'],
    ['robot', 'teal', 'اسأل فصيح', 'مساعدك الذكي']
  ];

  var S = {
    kg: {
      title: 'الروضة والصفوف الأولية',
      sub: 'الروضة والأول والثاني والثالث الابتدائي · دروس وتدريبات واختبارات لكل درس ومهارة',
      cta: 'مرحلة الروضة والصفوف الأولية',
      href: '#grades',
      plain: true,
      people: [
        { img: 'staff-sujaa.jpg?v=staff-3', name: 'أ. سجى ال كاظم', role: 'مديرة مرحلة رياض الأطفال والمرحلة الابتدائية - بنات', pos: 'center 34%' },
        { img: 'staff-jihad.jpg?v=staff-3', name: 'أ. جهاد ناجي', role: 'المشرفة التعليمية', pos: 'center 34%' },
        { img: 'staff-safia.jpg?v=staff-3', name: 'أ. صافية المري', role: 'الموجهة الطلابية', pos: 'center 34%' },
        { img: 'staff-duha.jpg?v=staff-3', name: 'أ. ضحى العواد', role: 'معلمة الروضة', pos: 'center 34%' },
        { img: 'staff-hajar.jpg?v=staff-3', name: 'أ. هاجر العرفج', role: 'معلمة الروضة', pos: 'center 34%' },
        { img: 'staff-sanaa.jpg?v=staff-3', name: 'أ. سناء القحطاني', role: 'معلمة الصف الأول', pos: 'center 34%' },
        { img: 'staff-noura.jpg?v=staff-3', name: 'أ. نورة الفرحان', role: 'معلمة الصف الثاني - بنات', pos: 'center 34%' },
        { img: 'staff-salwa.jpg?v=staff-3', name: 'أ. سلوى الحربي', role: 'معلمة الصف الثاني - بنين', pos: 'center 34%' },
        { img: 'staff-almaha.jpg?v=staff-3', name: 'أ. المها السبيعي', role: 'معلمة الصف الثالث', pos: 'center 34%' }
      ]
    },
    primary: {
      title: 'المرحلة الابتدائية',
      sub: 'الصفوف العليا: الرابع والخامس والسادس · دروس وتدريبات واختبارات وتقارير أداء',
      cta: 'المرحلة الابتدائية الصفوف العليا',
      href: '#grades',
      people: [
        { img: 'home-walid.jpg', name: 'أ. وليد سليمان', role: 'معلم اللغة العربية للمرحلة الابتدائية', pos: '78% 30%' },
        { img: 'home-sujaa-nameplate.jpg', name: 'أ. سجى ال كاظم', role: 'مديرة مرحلة رياض الأطفال والمرحلة الابتدائية - بنات', pos: 'center 42%' },
        { img: 'home-abdelalim-cover.jpg', name: 'أ. عبد العليم بن صالح العبدالله', role: 'المشرف التعليمي', pos: 'center 16%' },
        { img: 'home-director-cover.jpg', name: 'أ/ فيصل بن أحمد التركي', role: 'مدير المجمع', pos: 'center 12%' }
      ]
    },
    middle: {
      title: 'المرحلة المتوسطة',
      sub: 'لغتي الخالدة للصفوف الأول والثاني والثالث المتوسط · دروس وتدريبات ونماذج اختبار',
      cta: 'المرحلة المتوسطة',
      href: '#main',
      people: [
        { img: 'home-sameh-cover.jpg', name: 'أ. سامح مهنا', role: 'معلم اللغة العربية للمرحلة المتوسطة', pos: 'center 30%' },
        { img: 'home-abdelalim-cover.jpg', name: 'أ. عبد العليم بن صالح العبدالله', role: 'المشرف التعليمي', pos: 'center 16%' },
        { img: 'home-director-cover.jpg', name: 'أ/ فيصل بن أحمد التركي', role: 'مدير المجمع', pos: 'center 12%' }
      ]
    },
    secondary: {
      title: 'المرحلة الثانوية',
      sub: 'نظام المسارات · الكفايات اللغوية ومقررات اللغة العربية',
      cta: 'المرحلة الثانوية',
      href: '#main',
      people: [
        { img: 'home-ahmed-cover.jpg', name: 'أ. أحمد طه', role: 'معلم اللغة العربية للمرحلة الثانوية', pos: 'center 26%' },
        { img: 'home-abdelalim-cover.jpg', name: 'أ. عبد العليم بن صالح العبدالله', role: 'المشرف التعليمي', pos: 'center 16%' },
        { img: 'home-director-cover.jpg', name: 'أ/ فيصل بن أحمد التركي', role: 'مدير المجمع', pos: 'center 12%' }
      ]
    }
  };

  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function featHTML() {
    return FEATURES.map(function (f) {
      return '<li><span class="site-glyph" aria-hidden="true" data-glyph="' + f[0] + '" data-tone="' + f[1] + '"></span>' +
        esc(f[2]) + '<br>' + esc(f[3]) + '</li>';
    }).join('');
  }

  function slidesHTML(people) {
    return people.map(function (p, i) {
      return '<figure class="sh-slide"' + (i ? ' hidden' : '') + '>' +
        '<img src="' + esc(p.img) + '" alt="' + esc(p.name + ' — ' + p.role) + '"' +
        ' style="object-position:' + esc(p.pos || 'center 30%') + '"' +
        (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async">' +
        '</figure>';
    }).join('');
  }

  function build(host, cfg) {
    var titleId = 'sh-title-' + (host.dataset.stage || 'x');
    host.setAttribute('role', 'region');
    host.setAttribute('aria-labelledby', titleId);
    host.innerHTML =
      '<div class="sh-main">' +
        '<div class="sh-brand">' +
          '<img class="sh-mark" src="brand-mark.png?v=brand-20261230" alt="" width="150" height="104">' +
          '<div><p class="sh-name">العربية <em>بذكاء</em></p>' +
          '<p class="sh-tag">تعلم العربية بأساليب المستقبل</p></div>' +
        '</div>' +
        '<h1 class="sh-title" id="' + titleId + '">' + esc(cfg.title) + '</h1>' +
        '<p class="sh-sub">' + esc(cfg.sub) + '</p>' +
        '<ul class="sh-feat">' + featHTML() + '</ul>' +
        '<a class="sh-cta" href="' + esc(cfg.href || '#') + '">' + esc(cfg.cta) + ' <span aria-hidden="true">←</span></a>' +
      '</div>' +
      '<div class="sh-people' + (cfg.plain ? ' is-plain' : '') + '">' +
        '<div class="sh-stage">' + slidesHTML(cfg.people) + '</div>' +
        (cfg.plain
          ? '<span class="sh-count sh-count-float" aria-hidden="true"></span>'
          : '<div class="sh-cap"><div><b class="sh-name-now"></b><small class="sh-role-now"></small></div>' +
            '<span class="sh-count" aria-hidden="true"></span></div>') +
        '<div class="sh-nav">' +
          '<button class="sh-btn" type="button" data-sh-step="-1" aria-label="الصورة السابقة">‹</button>' +
          '<button class="sh-btn sh-toggle" type="button" data-sh-toggle aria-label="إيقاف تبديل الصور">إيقاف</button>' +
          '<button class="sh-btn" type="button" data-sh-step="1" aria-label="الصورة التالية">›</button>' +
        '</div>' +
      '</div>';
    rotate(host, cfg.people);
  }

  function rotate(host, people) {
    var slides = [].slice.call(host.querySelectorAll('.sh-slide'));
    var nameEl = host.querySelector('.sh-name-now');
    var roleEl = host.querySelector('.sh-role-now');
    var countEl = host.querySelector('.sh-count');
    var toggle = host.querySelector('[data-sh-toggle]');
    var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var index = 0;
    var timer = null;
    var paused = !!(motion && motion.matches);
    var hovering = false;
    var INTERVAL = 4000;

    function paintCaption() {
      var p = people[index] || {};
      if (nameEl) nameEl.textContent = p.name || '';
      if (roleEl) roleEl.textContent = p.role || '';
      if (countEl) countEl.textContent = ar(index + 1) + ' / ' + ar(people.length);
    }

    function show(next) {
      if (!slides.length) return;
      slides[index].hidden = true;
      index = (next + slides.length) % slides.length;
      slides[index].hidden = false;
      paintCaption();
    }

    function stop() { if (timer) { clearTimeout(timer); timer = null; } }

    function schedule() {
      stop();
      var run = !paused && !hovering && !document.hidden && slides.length > 1;
      toggle.textContent = paused ? 'تشغيل' : 'إيقاف';
      toggle.setAttribute('aria-label', paused ? 'تشغيل تبديل الصور' : 'إيقاف تبديل الصور');
      if (run) {
        timer = setTimeout(function () { show(index + 1); schedule(); }, INTERVAL);
      }
    }

    [].forEach.call(host.querySelectorAll('[data-sh-step]'), function (btn) {
      btn.addEventListener('click', function () {
        show(index + Number(btn.dataset.shStep));
        schedule();
      });
    });
    toggle.addEventListener('click', function () { paused = !paused; schedule(); });
    host.querySelector('.sh-people').addEventListener('mouseenter', function () { hovering = true; stop(); });
    host.querySelector('.sh-people').addEventListener('mouseleave', function () { hovering = false; schedule(); });
    host.querySelector('.sh-people').addEventListener('focusin', function () { hovering = true; stop(); });
    host.querySelector('.sh-people').addEventListener('focusout', function () { hovering = false; schedule(); });
    document.addEventListener('visibilitychange', schedule);
    if (motion && motion.addEventListener) {
      motion.addEventListener('change', function (e) { paused = e.matches; schedule(); });
    }

    paintCaption();
    schedule();
  }

  function init() {
    [].forEach.call(document.querySelectorAll('.stage-hero[data-stage]'), function (host) {
      var cfg = S[host.dataset.stage];
      if (cfg) build(host, cfg);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
