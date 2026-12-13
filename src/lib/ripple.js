// Water ripple for the surface of the falling-scene watercolour.
// The painting is never altered or redrawn: the same image is re-drawn each frame in thin horizontal slices that are
// nudged sideways by travelling waves, so the painted surface wavers like water. A canvas (rather than an SVG filter)
// is used so it renders identically in every browser, with no tile seams. A soft CSS mask confines the effect to the
// top of the image, so the figure and the rest of the column stay still.
// The ripple is gentle while the reader scrolls and swells once they pause. It only runs while the scene is on
// screen, and reduced-motion users get the still painting.

const SRC = '/illustrations/water-column.webp';
const BAND = 0.3; // fraction of the painting height that can ripple (matches the CSS mask)
const SLICE = 2; // source rows per slice
const AMP_MOVING = 8; // sideways shift in source pixels while scrolling
const AMP_PAUSED = 40; // ...and when the reader has paused
const EDGE_FADE = 0.18;
const SETTLE_MS = 180;

export function initRipple() {
  const water = document.querySelector('.fall__water');
  const scene = document.getElementById('fall');
  if (!water || !scene) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const img = new Image();
  img.decoding = 'async';
  img.src = SRC;

  const canvas = document.createElement('canvas');
  canvas.className = 'fall__water-live';
  canvas.setAttribute('aria-hidden', 'true');
  water.append(canvas);
  const ctx = canvas.getContext('2d');

  let ready = false;
  img.decode().then(() => {
    canvas.width = img.naturalWidth;
    canvas.height = Math.round(img.naturalHeight * BAND);
    ready = true;
  }).catch(() => {});

  let raf = 0;
  let on = false;
  let amp = AMP_MOVING;
  let lastScroll = 0;
  let lastY = scrollY;
  window.addEventListener('scroll', () => {
    if (Math.abs(scrollY - lastY) > 0.5) lastScroll = performance.now();
    lastY = scrollY;
  }, { passive: true });

  const t0 = performance.now();
  const frame = (now) => {
    if (!on) return;
    raf = requestAnimationFrame(frame);
    if (!ready) return;
    const target = now - lastScroll > SETTLE_MS ? AMP_PAUSED : AMP_MOVING;
    amp += (target - amp) * (target > amp ? 0.035 : 0.12);
    const t = (now - t0) / 1000;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let y = 0; y < h; y += SLICE) {
      const k = y / h;
      const envelope = Math.min(1, k * 8); // nothing moves at the very top edge
      const dx =
        amp * envelope *
        (Math.sin(y * 0.045 + t * 1.5) + 0.6 * Math.sin(y * 0.11 - t * 2.1) + 0.35 * Math.sin(y * 0.021 + t * 0.7));
      ctx.drawImage(img, 0, y, w, SLICE, dx, y, w, SLICE);
    }
    ctx.globalCompositeOperation = 'destination-in';
    const edgeMask = ctx.createLinearGradient(0, 0, w, 0);
    edgeMask.addColorStop(0, 'rgba(0, 0, 0, 0)');
    edgeMask.addColorStop(EDGE_FADE, 'rgba(0, 0, 0, 1)');
    edgeMask.addColorStop(1 - EDGE_FADE, 'rgba(0, 0, 0, 1)');
    edgeMask.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = edgeMask;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';
  };

  new IntersectionObserver(
    ([e]) => {
      on = e.isIntersecting;
      scene.classList.toggle('is-live', on);
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(frame);
    },
    { rootMargin: '5% 0px' },
  ).observe(scene);
}
