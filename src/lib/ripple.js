// Water ripple for the surface of the falling-scene watercolour.
// The painting itself is never altered or redrawn. One SVG turbulence filter is applied to the picture and its
// displacement map is moved slowly, so the painted surface wavers like water. A soft mask confines the effect to the
// top of the image (the surface), so the figure, the light below and the rest of the column stay perfectly still.
// It only runs while the scene is on screen, and reduced-motion users get the still painting.

const SVG = 'http://www.w3.org/2000/svg';

export function initRipple() {
  const water = document.querySelector('.fall__water');
  const scene = document.getElementById('fall');
  if (!water || !scene) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // The rippling copy sits on top of the still painting and is masked to the surface only.
  const live = document.createElement('img');
  live.className = 'fall__water-live';
  live.src = '/illustrations/water-column.webp';
  live.alt = '';
  live.setAttribute('aria-hidden', 'true');
  water.append(live);

  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <filter id="water-ripple" x="-4%" y="-2%" width="108%" height="104%" color-interpolation-filters="sRGB">
      <feTurbulence id="water-ripple-noise" type="fractalNoise" baseFrequency="0.004 0.045" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
  document.body.append(svg);

  const noise = svg.querySelector('#water-ripple-noise');
  let raf = 0;
  let live_on = false;
  const t0 = performance.now();
  const frame = (now) => {
    if (!live_on) return;
    const t = (now - t0) / 1000;
    // The horizontal frequency stays low (long, slow swells); the vertical frequency drifts a little so the surface breathes.
    const fy = 0.045 + Math.sin(t * 0.5) * 0.007;
    const fx = 0.004 + Math.cos(t * 0.37) * 0.0008;
    noise.setAttribute('baseFrequency', `${fx.toFixed(5)} ${fy.toFixed(5)}`);
    raf = requestAnimationFrame(frame);
  };

  new IntersectionObserver(
    ([e]) => {
      live_on = e.isIntersecting;
      scene.classList.toggle('is-live', live_on);
      cancelAnimationFrame(raf);
      if (live_on) raf = requestAnimationFrame(frame);
    },
    { rootMargin: '5% 0px' },
  ).observe(scene);
}
