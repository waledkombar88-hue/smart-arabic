/* Correct-answer celebrations and personal streaks shared by the five initiative quizzes. */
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
    .sa-meter,.sa-finish,.sa-joy{box-sizing:border-box;direction:rtl;text-align:start}
    .sa-meter{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;padding:6px 11px;margin:9px 0 14px;border:1px solid #c9dedd;border-radius:11px;background:#eff7f7;color:#174a57;font-size:.83rem;font-weight:800;line-height:1.45}
    .sa-meter__streak{color:#31563c}
    .sa-meter[data-hot="true"] .sa-meter__streak{color:#744508}
    .sa-joy{position:relative;isolation:isolate;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 9px;width:100%;margin:8px 0 0;padding:8px 10px;overflow:hidden;border:1px solid #8bb496;border-radius:13px;background:#edf7ec;color:#1e4f35;font-size:.88rem;font-weight:800;line-height:1.45}
    .sa-joy[data-tier="1"]{border-color:#80b3ae;background:#e8f7f5;color:#124b51}
    .sa-joy[data-tier="2"],.sa-joy[data-tier="3"]{border-color:#dbb46b;background:#fff4d9;color:#693f07}
    .sa-joy__label,.sa-joy__gain,.sa-joy__streak{position:relative;z-index:1}
    .sa-joy__label{display:inline-flex;align-items:center;gap:6px}
    .sa-joy__gain{margin-inline-start:auto;border:1px solid currentColor;border-radius:999px;background:#ffffffd9;padding:2px 8px;white-space:nowrap}
    .sa-joy__streak{flex-basis:100%;font-size:.78rem}
    .sa-joy__wave,.sa-joy__emoji{position:absolute;pointer-events:none}
    .sa-joy__wave{inset:2px;border:2px solid currentColor;border-radius:inherit;opacity:0;animation:sa-wave .7s ease-out var(--delay) both}
    @keyframes sa-wave{from{transform:scale(.17,.55);opacity:.46}to{transform:scale(1,1.7);opacity:0}}
    .sa-joy__emoji{inset-inline-start:50%;top:50%;font:16px/1 system-ui,sans-serif;opacity:0;animation:sa-emoji .82s cubic-bezier(.15,.72,.27,1) var(--delay) both}
    @keyframes sa-emoji{0%{opacity:0;transform:translate(50%,-50%) scale(.3)}23%{opacity:1}53%{opacity:.94}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.82)}}
    .sa-finish{max-width:540px;margin:14px auto;padding:12px 14px;border:1px solid #c4d9d7;border-radius:15px;background:#f2f8f5;color:#174a57;font-size:.9rem;line-height:1.55}
    .sa-finish__rank{display:block;color:#174b36;font-size:1rem}
    .sa-finish__stats{display:flex;flex-wrap:wrap;gap:4px 16px;margin:3px 0;font-weight:700}
    .sa-finish small{display:block;color:#455a5d;font-size:.79rem}
    @media(prefers-reduced-motion:reduce){.sa-joy__wave,.sa-joy__emoji{display:none;animation:none}}
    @media print{.sa-sound,.sa-meter,.sa-joy,.sa-finish{display:none!important}}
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
    if (window.SACheer) { window.SACheer.clap(); return; }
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
  const number = new Intl.NumberFormat('ar-SA-u-nu-arab');
  const arabic = n => number.format(n);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ordinary = [['🌟','رائع!'],['👏','أحسنت!'],['🎯','إصابة موفقة!'],['✨','عمل جميل!'],['💫','إجابة مميزة!']];
  const tiers = [
    ['✨','⭐','👏','🎯'],
    ['🔥','🌟','👏','⚡','🎯'],
    ['🏅','🎉','🌟','🔥','👏','✨'],
    ['🏆','🎉','🚀','🌟','🔥','🏅','👏']
  ];
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function icon(text) {
    const node = el('span', '', text);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }
  function decorate(badge, tier, option) {
    if (motion.matches) return;
    const pieces = [], collection = tiers[tier];
    for (let i = 0; i < Math.min(3, tier + 1); ++i) {
      const wave = el('span', 'sa-joy__wave');
      wave.setAttribute('aria-hidden', 'true');
      wave.style.setProperty('--delay', `${i * 85}ms`);
      pieces.push(wave);
    }
    for (let i = 0; i < collection.length; ++i) {
      const particle = el('span', 'sa-joy__emoji', collection[i]);
      particle.setAttribute('aria-hidden', 'true');
      const angle = 2 * Math.PI * i / collection.length + .23;
      const spread = 57 + tier * 10;
      particle.style.setProperty('--x', `${Math.round(Math.cos(angle) * spread)}px`);
      particle.style.setProperty('--y', `${Math.round(Math.sin(angle) * (16 + tier * 3) - 5)}px`);
      particle.style.setProperty('--r', `${i % 2 === 0 ? 18 : -18}deg`);
      particle.style.setProperty('--delay', `${i * 21}ms`);
      pieces.push(particle);
    }
    badge.append(...pieces);
    setTimeout(() => pieces.forEach(node => node.remove()), 1050);
    if (option && option.animate) option.animate([
      {boxShadow:'inset 0 0 0 0 #4f8f5300'}, {boxShadow:'inset 0 0 0 3px #4f8f53a0'}, {boxShadow:'inset 0 0 0 0 #4f8f5300'}
    ], {duration:640,easing:'ease-out'});
  }
  function create() {
    let points = 0, streak = 0, best = 0, successes = 0, meterNode;
    function paintMeter() {
      if (!meterNode) return;
      meterNode.points.textContent = `نقاط التحدي: ${arabic(points)}`;
      meterNode.streak.textContent = `السلسلة الحالية: ${arabic(streak)}`;
      meterNode.track.dataset.hot = String(streak >= 2);
    }
    function meter(after) {
      if (!after) return;
      const track = el('div', 'sa-meter');
      const points = el('span', 'sa-meter__points'), streak = el('span', 'sa-meter__streak');
      const p = el('span'), s = el('span');
      p.append(icon('🎯 '), points); s.append(icon('🔥 '),streak);
      track.append(p,s); after.after(track);
      meterNode = {track, points, streak};
      paintMeter();
    }
    function answer(correct, feedback, option, context) {
      if (!correct) { streak = 0; paintMeter(); return; }
      const tier = ++streak >= 5 ? 3 : streak >= 3 ? 2 : streak === 2 ? 1 : 0;
      const gain = 10 + Math.min(5, streak - 1) * 2;
      points += gain; best = Math.max(streak,best);
      const [symbol, phrase] = tier ? [ ['',''], ['🔥','سلسلة بدأت!'], ['🏅','سلسلة ذهبية!'], ['🏆','سلسلة الأبطال!'] ][tier] : ordinary[successes % ordinary.length];
      successes++;
      paintMeter();
      if (feedback) {
        const badge = el('span', 'sa-joy'); badge.dataset.tier = tier;
        const label = el('span','sa-joy__label'); label.append(icon(symbol), el('span','',phrase));
        badge.append(label, el('span','sa-joy__gain',`${arabic(gain)} نقطة إضافية`));
        if (streak >= 2) badge.append(el('span','sa-joy__streak',`${arabic(streak)} إجابات صحيحة متتالية`));
        feedback.append(badge);
        decorate(badge,tier,option);
      }
      if (window.SACheer) window.SACheer.correct(); else clap(context);
    }
    function summary(after, pct) {
      if (!after) return;
      const [symbol, title] = pct >= 90 ? ['🏆','بطل التحدي'] : pct >= 75 ? ['🏅','متحدٍ متميز'] : pct >= 50 ? ['🌟','متحدٍ واعد'] : ['🎯','متحدٍ في بداية الطريق'];
      const finish = el('div','sa-finish');
      const rank = el('strong','sa-finish__rank');rank.append(icon(symbol+' '),document.createTextNode(`لقبك في هذه المحاولة: ${title}`));
      const stats = el('div','sa-finish__stats');
      stats.append(el('span','',`نقاط التحدي: ${arabic(points)}`),el('span','',`أفضل سلسلة: ${arabic(best)}`));
      finish.append(rank,stats,el('small','','نقاط التحدي للمتعة فقط ولا تدخل في درجة الاختبار.'));
      after.after(finish);
      if (window.SACheer) window.SACheer.celebrate(pct >= 90 ? 9 : 7);
      meterNode = undefined;
    }
    return {meter,answer,summary};
  }
  window.SmartArabicJoy = { create, mount, connect, isMuted: () => muted };
})();
