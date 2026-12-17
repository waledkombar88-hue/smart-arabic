/* Correct-answer feedback shared by the five initiative quizzes. */
(() => {
  'use strict';
  const key = 'smart-arabic-sound-off';
  let muted = false, audio, sample, active;
  const buttons = [];
  try { muted = localStorage.getItem(key) === '1'; } catch (_) {}

  const styles = document.createElement('style');
  styles.textContent = `
    .sa-sound{box-sizing:border-box;display:inline-flex;align-items:center;gap:.38em;padding:.3em .75em;min-height:36px;border:1px solid #b9d3d3;border-radius:999px;background:#fff;color:#075471;font:inherit;font-size:.88rem;font-weight:700;cursor:pointer}
    .sa-sound--placed{display:flex;width:max-content;margin:6px 0 12px;margin-inline-start:auto}
    .sa-sound:focus-visible{outline:2px solid #075471;outline-offset:3px}
    .sa-joy{position:relative;isolation:isolate;display:inline-flex;align-items:center;vertical-align:middle;white-space:nowrap;gap:.32em;margin-inline-start:.52em;padding:.2em .62em;border:1px solid #89b692;border-radius:999px;background:#eaf6eb;color:#204b32;font-size:.87em;font-weight:800;line-height:1.5}
    .sa-joy svg{width:1em;height:1em;flex:none;fill:currentColor}
    .sa-joy__spark{position:absolute;top:50%;left:50%;color:var(--c);font-size:14px;line-height:1;pointer-events:none;animation:sa-joy-burst .8s cubic-bezier(.17,.7,.25,1) both}
    @keyframes sa-joy-burst{0%{opacity:0;transform:translate(-50%,-50%) scale(.25)}24%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.55)}}
    .sa-joy--pulse{animation:sa-joy-pulse .62s ease-out both}
    @keyframes sa-joy-pulse{0%,100%{transform:scale(1)}30%{transform:scale(1.09)}}
    @media(prefers-reduced-motion:reduce){.sa-joy--pulse{animation:none}.sa-joy__spark{display:none}}
    @media print{.sa-sound,.sa-joy{display:none!important}}
  `;
  document.head.append(styles);

  function refresh() {
    buttons.forEach(({button, iconOnly}) => {
      button.textContent = iconOnly ? (muted ? '🔇' : '🔊') : (muted ? '🔇 الصوت مكتوم' : '🔊 الصوت مفعّل');
      button.setAttribute('aria-pressed', String(muted));
    });
  }
  function setMuted(next) {
    muted = next;
    try { localStorage.setItem(key, muted ? '1' : '0'); } catch (_) {}
    if (muted && active) { try { active.stop(); } catch (_) {} active = null; }
    refresh();
  }
  function connect(button, onChange, iconOnly) {
    button.type = 'button';
    button.title = 'كتم الصوت';
    button.setAttribute('aria-label', 'كتم الصوت');
    button.addEventListener('click', () => {
      setMuted(!muted);
      if (onChange) onChange(muted);
    });
    buttons.push({button, iconOnly});
    refresh();
  }
  function mount(before) {
    if (!before) return;
    const button = document.createElement('button');
    button.className = 'sa-sound sa-sound--placed';
    before.before(button);
    connect(button, null, false);
  }

  // Band-limited noise with short, staggered transients models several hand claps.
  function clapBuffer(ctx) {
    const duration = .55, rate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.ceil(duration * rate), rate);
    const samples = buffer.getChannelData(0);
    const claps = [[0, .85], [.022,.52], [.067,.69], [.12,.83], [.161,.48], [.221,.69], [.273,.59], [.341,.58], [.384,.43]];
    const lo = 1 - Math.exp(-2 * Math.PI * 520 / rate);
    const hi = 1 - Math.exp(-2 * Math.PI * 4900 / rate);
    for (const [at, gain] of claps) {
      let a = 0, b = 0;
      for (let i = 0; i < .105 * rate; i++) {
        const j = Math.round(at * rate) + i, t = i / rate;
        const white = Math.random() * 2 - 1;
        a += lo * (white - a);
        b += hi * (white - b);
        const transient = Math.min(1, t / .0015) * (.74 * Math.exp(-t / .011) + .26 * Math.exp(-t / .031));
        samples[j] += (b - a) * transient * gain * .58;
      }
    }
    return buffer;
  }
  function clap(context) {
    if (muted) return;
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      const ctx = context || (audio ||= new Context());
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      if (!sample || sample.sampleRate !== ctx.sampleRate) sample = clapBuffer(ctx);
      if (active) { try { active.stop(); } catch (_) {} }
      const source = ctx.createBufferSource();
      source.buffer = sample;
      source.connect(ctx.destination);
      active = source;
      source.onended = () => { source.disconnect(); if (active === source) active = null; };
      source.start();
    } catch (_) { /* Keep visual feedback available on devices without Web Audio. */ }
  }
  function celebrate(feedback, option, context) {
    if (!feedback || feedback.querySelector('.sa-joy')) return;
    const badge = document.createElement('span');
    badge.className = 'sa-joy sa-joy--pulse';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = '<svg viewBox="0 0 24 24" focusable="false"><path d="m12 1.5 2.85 6.45 7.03.72-5.25 4.72 1.49 6.9L12 16.72l-6.12 3.57 1.49-6.9-5.25-4.72 7.03-.72L12 1.5z"/></svg><span>رائع!</span>';
    feedback.append(badge);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const colors = ['#075471','#519056','#a37112'];
      for (let n = 0; n < 8; ++n) {
        const spark = document.createElement('span');
        spark.className = 'sa-joy__spark';
        spark.textContent = n % 2 ? '✦' : '•';
        const theta = n * Math.PI / 4;
        spark.style.setProperty('--x', `${Math.round(57 * Math.cos(theta))}px`);
        spark.style.setProperty('--y', `${Math.round(34 * Math.sin(theta))}px`);
        spark.style.setProperty('--r', `${n * 32}deg`);
        spark.style.setProperty('--c', colors[n % colors.length]);
        badge.append(spark);
      }
      setTimeout(() => badge.querySelectorAll('.sa-joy__spark').forEach(spark => spark.remove()), 850);
      if (option && option.animate) option.animate([
        {boxShadow:'inset 0 0 0 0 #4f8f5300'}, {boxShadow:'inset 0 0 0 3px #4f8f539e'}, {boxShadow:'inset 0 0 0 0 #4f8f5300'}
      ], {duration:640, easing:'ease-out'});
    }
    clap(context);
  }
  window.SmartArabicJoy = { celebrate, mount, connect, isMuted: () => muted };
})();
