(() => {
  const cover = document.querySelector('.cover-people');
  if (!cover) return;
  const slides = [...cover.querySelectorAll('[data-cover-slide]')];
  if (slides.length < 2) return;
  const controls = cover.querySelector('[data-cover-controls]');
  const toggle = cover.querySelector('[data-cover-toggle]');
  const live = cover.querySelector('[data-cover-live]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer;
  let paused = motion.matches;




  function show(next, announce = false) {
    const current = (next + slides.length) % slides.length;
    slides[index].hidden = true;
    slides[current].hidden = false;
    index = current;
    if (announce) live.textContent = slides[index].querySelector('figcaption').textContent.trim();
  }




  function update() {
    clearTimeout(timer);
    toggle.textContent = paused ? 'تشغيل' : 'إيقاف';
    toggle.setAttribute('aria-label', paused ? 'تشغيل تبديل الصور' : 'إيقاف تبديل الصور');
    if (!paused && !document.hidden) {
      timer = setTimeout(() => { show(index + 1); update(); }, 5000);
    }
  }




  cover.querySelectorAll('[data-cover-step]').forEach(button => {
    button.addEventListener('click', () => {
      show(index + Number(button.dataset.coverStep), true);
      update();
    });
  });
  toggle.addEventListener('click', () => { paused = !paused; update(); });
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', event => { paused = event.matches; update(); });
  controls.hidden = false;
  update();
})();


(() => {
  function applyHomeStagesAndStaff() {
    const stageGrid = document.querySelector('.school-stage-grid');
    if (stageGrid && !stageGrid.querySelector('[data-stage-card="early-grades"]')) {
      const card = document.createElement('a');
      card.href = 'early-grades.html';
      card.dataset.stageCard = 'early-grades';
      card.innerHTML = '<span class="site-glyph stage-icon" aria-hidden="true" data-glyph="student" data-tone="green"></span><strong>الروضة والصفوف الأولية</strong><small>الروضة والصفوف الأول والثاني والثالث</small><span class="stage-open">دخول المرحلة ←</span>';
      stageGrid.prepend(card);
    }


    const teamGrid = document.querySelector('.home-team .team-grid');
    if (teamGrid) {
      ['sujaa', 'director', 'abdelalim', 'ahmed', 'walid', 'sameh'].forEach(name => {
        const card = teamGrid.querySelector(`[data-team="${name}"]`);
        if (card) teamGrid.append(card);
      });
    }


    if (!document.getElementById('home-stage-staff-layout')) {
      const style = document.createElement('style');
      style.id = 'home-stage-staff-layout';
      style.textContent = `
        .school-stage-grid { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
        .home-team .team-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
        .home-team .team-grid > .team-card { grid-column: auto !important; grid-row: auto !important; }
        @media (max-width: 900px) {
          .school-stage-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 620px) {
          .school-stage-grid, .home-team .team-grid { grid-template-columns: 1fr !important; }
        }
      `;
      document.head.append(style);
    }
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyHomeStagesAndStaff, { once: true });
  } else {
    applyHomeStagesAndStaff();
  }
})();
