// Underwater continuity: (1) the page colour descends from paper-tan into watercolour blue and back as you scroll,
// and (2) a painted shaft of light is laid between the two consecutive illustrations whose beams were disconnected.
// Everything is driven by scroll position and layout, never by time, so it works in both scroll directions.

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.trim().slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

// [selector, fraction of that element's height, depth 0..1]. Depth 0 is the tan paper, 1 is the deepest blue.
// The descent begins as the phone scene ends, deepens through the fall, holds through the two lit scenes, then
// returns to paper before the data investigation so charts, the map and the final shell reveal sit on tan.
const STOPS = [
  ['#phone', 0.9, 0],
  ['#fall', 0.05, 0.2],
  ['#fall', 0.45, 0.6],
  ['#fall', 1, 0.85],
  ['.recognition', 0.5, 1],
  ['.meaning', 0.5, 1],
  ['#rates', 0.25, 0],
];

// Measured from the original illustrations (public/illustrations, see PROGRESS.md): where the painted beam sits
// at a given normalised height, as { x at y0, slope of x per unit y }.
const FALL_BEAM = { y0: 0.3, x0: 0.521, slope: -0.52, width: 0.116 }; // water-column.webp, widths as a fraction of image width
const LIT_BEAM = { y0: 0.06, x0: 0.63, slope: -0.23, width: 0.03 }; // light-figure.webp
// The crop of the painted light layer (light-beam.webp) that holds one ray, as fractions of that image.
const RAY = { x0: 0.14, x1: 0.52, y0: 0.34, y1: 0.68, topX: 0.758, botX: 0.466, midW: 0.466 };

// Night: the bedroom scene darkens the whole page (someone scrolling in the dark, lit only by the phone), then
// fades into the water as she falls. [selector, fraction of its height, night 0..1]
const NIGHT = [
  ['.intro', 0.35, 0],
  ['#phone', 0.3, 1],
  ['#fall', 0.9, 1],
  ['.recognition', 0.5, 0],
];
// The room stays ink-dark while she falls through air, then turns deep water blue as she hits the rippling surface.
const DUSK = [
  ['#fall', 0.4, 0],
  ['#fall', 0.62, 1],
];

export function initUnderwater() {
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const tan = hex(styles.getPropertyValue('--paper'));
  const mid = hex(styles.getPropertyValue('--water-mid'));
  const deep = hex(styles.getPropertyValue('--water-deep'));
  const night = hex(styles.getPropertyValue('--night-bg'));
  const dusk = hex(styles.getPropertyValue('--night-deep'));
  const nightInk = hex(styles.getPropertyValue('--night-ink'));
  const ink = hex(styles.getPropertyValue('--ink'));

  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;left:-9999px;top:0;height:100svh;width:1px;visibility:hidden';
  document.body.append(probe);

  let stops = [];
  let nstops = [];
  let dstops = [];
  const measure = () => {
    stops = STOPS.map(([sel, f, d]) => {
      const el = document.querySelector(sel);
      return el ? [el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * f, d] : null;
    })
      .filter(Boolean)
      .sort((a, b) => a[0] - b[0]);
    nstops = NIGHT.map(([sel, f, n]) => {
      const el = document.querySelector(sel);
      return el ? [el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * f, n] : null;
    })
      .filter(Boolean)
      .sort((a, b) => a[0] - b[0]);
    dstops = DUSK.map(([sel, f, n]) => {
      const el = document.querySelector(sel);
      return el ? [el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * f, n] : null;
    }).filter(Boolean);
    layoutShaft();
    paint();
  };

  const depthAt = (y) => {
    if (!stops.length) return 0;
    if (y <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (y <= stops[i][0]) {
        const [y0, d0] = stops[i - 1];
        const [y1, d1] = stops[i];
        const t = (y - y0) / Math.max(1, y1 - y0);
        const e = t * t * (3 - 2 * t); // eases in and out so the shifts never feel like steps
        return d0 + (d1 - d0) * e;
      }
    }
    return stops[stops.length - 1][1];
  };

  const nightAt = (y) => {
    if (!nstops.length) return 0;
    if (y <= nstops[0][0]) return nstops[0][1];
    for (let i = 1; i < nstops.length; i++) {
      if (y <= nstops[i][0]) {
        const [y0, n0] = nstops[i - 1];
        const [y1, n1] = nstops[i];
        const t = (y - y0) / Math.max(1, y1 - y0);
        return n0 + (n1 - n0) * t * t * (3 - 2 * t);
      }
    }
    return nstops[nstops.length - 1][1];
  };

  const paint = () => {
    const y = window.scrollY + window.innerHeight * 0.5;
    const d = depthAt(y);
    const n = nightAt(y);
    let c = d < 0.5 ? mix(tan, mid, d / 0.5) : mix(mid, deep, (d - 0.5) / 0.5);
    let k = 0;
    if (dstops.length === 2) k = Math.min(1, Math.max(0, (y - dstops[0][0]) / Math.max(1, dstops[1][0] - dstops[0][0])));
    k = k * k * (3 - 2 * k);
    c = mix(c, mix(night, dusk, k), n);
    const t = mix(ink, nightInk, n);
    root.style.setProperty('--night', n.toFixed(3));
    root.style.setProperty('--night-text', `rgb(${t[0]}, ${t[1]}, ${t[2]})`);
    root.style.setProperty('--bg', `rgb(${c[0]}, ${c[1]}, ${c[2]})`);
    root.style.setProperty('--depth', d.toFixed(3));
  };

  // ---- the connecting shaft of light ----
  const wrap = document.getElementById('underwater');
  const shaft = document.getElementById('shaft');
  const fall = document.getElementById('fall');
  const figure = document.querySelector('.recognition__figure');
  const water = document.querySelector('.fall__water');
  const stage = document.querySelector('.fall__stage');

  function layoutShaft() {
    if (!wrap || !shaft || !fall || !figure || !water || !stage || !water.offsetWidth || !figure.offsetWidth) return;
    const svh = probe.offsetHeight / 100;
    const top = (el) => el.getBoundingClientRect().top + window.scrollY;
    const left = (el) => el.getBoundingClientRect().left + window.scrollX;
    const wrapTop = top(wrap);
    const wrapLeft = left(wrap);

    // A: where the painted beam in the falling scene begins to fade out at the end of that scene (22svh above its bottom).
    const waterW = water.offsetWidth;
    const waterLeft = left(stage) + stage.offsetWidth / 2 - waterW / 2;
    const yvA = 78; // svh within the stage
    const ynA = (yvA + 85) / 210; // the water layer is 210svh tall and has drifted up 85svh by the end of the scene
    const A = {
      x: waterLeft + (FALL_BEAM.x0 + FALL_BEAM.slope * (ynA - FALL_BEAM.y0)) * waterW,
      y: top(fall) + fall.offsetHeight - (100 - yvA) * svh,
    };
    // B: where the painted beam in the lit-figure scene has emerged from the top of its illustration.
    const fw = figure.offsetWidth;
    const fh = figure.offsetHeight;
    const ynB = 0.12;
    const B = {
      x: left(figure) + (LIT_BEAM.x0 + LIT_BEAM.slope * (ynB - LIT_BEAM.y0)) * fw,
      y: top(figure) + ynB * fh,
    };

    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const len = Math.hypot(dx, dy);
    if (len < 40) return;
    // Overshoot each end so the soft fade-outs happen over the original beams, not in the gap.
    const over = 0.18;
    const L = len * (1 + 2 * over);
    const C = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };

    const rayW = (FALL_BEAM.width * waterW + LIT_BEAM.width * fw) / 2 + 18; // averaged from the two beams it joins
    const W = rayW / RAY.midW;
    const lean = Math.atan(((RAY.topX - RAY.botX) * W) / L); // the ray's own lean inside the crop
    const angle = Math.max(-0.45, Math.min(0.45, -Math.asin(dx / len))) - lean;
    const originX = (RAY.topX + RAY.botX) / 2;

    shaft.style.width = `${W.toFixed(1)}px`;
    shaft.style.height = `${L.toFixed(1)}px`;
    shaft.style.left = `${(C.x - wrapLeft - originX * W).toFixed(1)}px`;
    shaft.style.top = `${(C.y - wrapTop - L / 2).toFixed(1)}px`;
    shaft.style.transformOrigin = `${(originX * 100).toFixed(1)}% 50%`;
    shaft.style.transform = `rotate(${angle.toFixed(4)}rad)`;
    shaft.dataset.ready = 'true';
  }

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        paint();
      });
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  document.fonts?.ready.then(measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
}
