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
