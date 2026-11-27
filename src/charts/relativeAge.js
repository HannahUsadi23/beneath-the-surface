import * as d3 from 'd3';
import data from '../data/relative-age.json';
import { SVG, table, about, note, palette } from './util.js';

// One figure per ~3 percentage points; each column stacks 10 figures, filled from the bottom.
const UNIT = 3, ROWS = 10;

export function drawAge(el, t) {
  const series = { suspect: t.suspect, benefit: t.benefit };
  let current = 'suspect';
  const swatchColor = { suspect: palette.rust, benefit: palette.plum };
  const tabs = document.createElement('div');
  tabs.className = 'tabs';
  tabs.setAttribute('role', 'group');
  Object.entries(series).forEach(([k, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pill'; b.innerHTML = `<i class="dot" style="background:${swatchColor[k]}"></i>${label}`; b.setAttribute('aria-pressed', k === current);
    b.addEventListener('click', () => { current = k; [...tabs.children].forEach((c) => c.setAttribute('aria-pressed', c === b)); render(); });
    tabs.append(b);
  });

  const W = 760, H = 480, colW = (W - 20) / 12, iconH = 36, iconW = 26, top = 70;
  const tones = {
    suspect: d3.scaleLinear([0, 11], [palette.ochre, palette.rust]).interpolate(d3.interpolateRgb),
    benefit: d3.scaleLinear([0, 11], [palette.teal, palette.plum]).interpolate(d3.interpolateRgb),
  };
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  const defs = document.createElementNS(SVG, 'defs');
  defs.innerHTML = `<g id="kid"><circle cx="10" cy="5" r="4.5"/><path d="M3 24v-9a7 7 0 0 1 14 0v9z"/></g>`;
  svg.append(defs);
  const measure = document.createElement('p');
  measure.className = 'chart__measure';
  measure.setAttribute('aria-live', 'polite');
  el.append(tabs, measure, svg);

  const text = (cls, x, y, str, anchor = 'middle') => {
    const n = document.createElementNS(SVG, 'text');
    n.setAttribute('class', cls); n.setAttribute('x', x); n.setAttribute('y', y); n.setAttribute('text-anchor', anchor); n.textContent = str; return n;
  };

  const render = () => {
    svg.querySelectorAll('.col, .ann').forEach((n) => n.remove());
    const label = series[current];
    measure.innerHTML = `${t.showing} <strong style="color:${swatchColor[current]}">${label}</strong>`;
    svg.setAttribute('aria-label', `${label}, by birth month, from October (oldest in class) to September (youngest): ${data.map((d) => `${d.month} ${d[current]}%`).join(', ')}.`);
    const scale = iconW / 20;
    data.forEach((d, i) => {
      const g = document.createElementNS(SVG, 'g');
      g.setAttribute('class', 'col');
      g.setAttribute('transform', `translate(${10 + i * colW + (colW - iconW) / 2},0) scale(${scale})`);
      const edge = i === 0 || i === 11;
      for (let r = 0; r < ROWS; r++) {
        const f = Math.max(0, Math.min(1, (d[current] - r * UNIT) / UNIT));
        const y = (top + (ROWS - 1 - r) * iconH) / scale;
        const base = document.createElementNS(SVG, 'use');
        base.setAttribute('href', '#kid'); base.setAttribute('class', 'kid kid--empty'); base.setAttribute('y', y);
        g.append(base);
        if (f > 0) {
          const id = `clip-${current}-${i}-${r}`;
          const clip = document.createElementNS(SVG, 'clipPath'); clip.setAttribute('id', id);
          clip.innerHTML = `<rect x="0" y="${24 * (1 - f)}" width="20" height="${24 * f + 1}"/>`;
          const fill = document.createElementNS(SVG, 'use');
          fill.setAttribute('href', '#kid'); fill.setAttribute('class', 'kid'); fill.setAttribute('y', y); fill.style.fill = tones[current](i); fill.setAttribute('clip-path', `url(#${id})`);
          g.append(clip, fill);
        }
      }
      svg.append(g);
      const cx = 10 + i * colW + colW / 2;
      svg.append(Object.assign(text(edge ? 'value-label value-label--major col' : 'value-label col', cx, top - 14, `${d[current].toFixed(1)}%`), {}));
      svg.append(text(edge ? 'month-label month-label--major col' : 'month-label col', cx, top + ROWS * iconH + 24, d.month));
    });
    // Bracket annotations
    svg.append(Object.assign(text('annotation ann', 10 + (colW - iconW) / 2, 24, t.oldest, 'start'), {}));
    svg.append(Object.assign(text('annotation ann', W - 10 - colW / 2, 24, t.youngest, 'end'), {}));
  };
  render();
  el.append(note(t.legend), about('About this study', t.source));
  el.append(table('Teacher reports by birth month (%)', ['Birth month', t.suspect, t.benefit], data.map((d) => [d.month, d.suspect, d.benefit])));
}
