const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initScroll() {
  // Reveal text boxes as they enter the viewport
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
    { rootMargin: '0px 0px -12% 0px', threshold: 0.1 },
  );
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  const parallax = [...document.querySelectorAll('[data-speed]')];
  // Tall sections with a sticky stage: scroll progress drives --p and picks which beat (data-step) is showing.
  const beatSections = [...document.querySelectorAll('[data-beats]')].map((el) => ({
    el,
    n: Number(el.dataset.beats),
    items: [...el.querySelectorAll('[data-step]')],
  }));
  const sequences = [...document.querySelectorAll('[data-sequence]')].map((el) => ({
    section: el.closest('[data-beats]'),
    start: parseFloat(el.dataset.sequence.split(' ')[0]),
    end: parseFloat(el.dataset.sequence.split(' ')[1] ?? el.dataset.sequence),
    frames: [...el.children].filter((c) => !c.classList.contains('coda__bubble')),
  }));
  let ticking = false;

  const update = () => {
    ticking = false;
    if (reduced.matches) {
      beatSections.forEach((s) => s.items.forEach((i) => i.classList.add('is-on')));
      sequences.forEach(({ frames }) => frames.forEach((f, k) => f.classList.toggle('is-on', k === frames.length - 1)));
      return;
    }
    const vh = window.innerHeight;
    parallax.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) return;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
      el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    });
    sequences.forEach(({ section, start, end, frames }) => {
      const r = section.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const q = end > start ? Math.min(1, Math.max(0, (p - start) / (end - start))) : 0;
      const k = Math.min(frames.length - 1, Math.floor(q * frames.length));
      frames.forEach((f, i) => f.classList.toggle('is-on', i === k));
    });
    beatSections.forEach(({ el, n, items }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const progress = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      const step = Math.min(n, Math.floor(progress * n) + 1);
      el.style.setProperty('--p', progress.toFixed(3));
      items.forEach((i) => i.classList.toggle('is-on', i.dataset.step.split(' ').map(Number).includes(step)));
    });
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  reduced.addEventListener('change', update);
  update();
}

export const prefersReducedMotion = () => reduced.matches;
