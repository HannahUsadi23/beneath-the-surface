import * as d3 from 'd3';
import { SVG, palette } from './util.js';

// Explains the school-entry cutoff: twelve birth months, October (oldest in class) to September (youngest).
// Month colours use the same ochre-to-rust ramp as the Québec chart so the two read as one story.
// Elements carry data-step so the scroll beats of the classroom sequence reveal them in turn.
const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

export function drawCutoff(el, t) {
  const W = 520, H = 180, cell = 42, x0 = 8, top = 52;
  const tone = d3.scaleLinear([0, 11], [palette.ochre, palette.rust]).interpolate(d3.interpolateRgb);
  const cx = (i) => x0 + i * cell + cell / 2;
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', t.stripAria);

  const add = (parent, name, attrs = {}, text) => {
    const n = document.createElementNS(SVG, name);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    if (text !== undefined) n.textContent = text;
    parent.append(n);
    return n;
  };

  const defs = add(svg, 'defs');
  add(defs, 'path', { id: 'cut-kid', d: 'M0 28v-11a9 9 0 0 1 18 0v11z' });
  add(defs, 'circle', { id: 'cut-head', cx: 9, cy: 6, r: 5.6 });

  const kid = (parent, i, fill, opacity = 1) => {
    const g = add(parent, 'g', { transform: `translate(${cx(i) - 9},${top})`, fill, opacity });
    add(g, 'use', { href: '#cut-head' });
    add(g, 'use', { href: '#cut-kid', y: 14 });
  };

  // Step 2: the cutoff and all twelve birth months
  const base = add(svg, 'g', { 'data-step': '2 3', class: 'cut-step' });
  add(base, 'line', { x1: x0 - 2, x2: x0 - 2, y1: 8, y2: top + 62, class: 'cut-line' });
  add(base, 'text', { x: x0 + 6, y: 14, class: 'cut-note' }, t.cutoff);
  MONTHS.forEach((m, i) => {
    kid(base, i, tone(i));
    add(base, 'text', { x: cx(i), y: top + 58, 'text-anchor': 'middle', class: 'cut-month' }, m);
  });

  // Step 3: fade the middle months, name the two ends, and bracket the gap between them
  const pair = add(svg, 'g', { 'data-step': '3', class: 'cut-step' });
  add(pair, 'rect', { x: x0 + cell + 1, y: top - 6, width: cell * 10 - 2, height: 74, fill: '#f4ead9', opacity: 0.78 });
  add(pair, 'text', { x: cx(0), y: top - 12, 'text-anchor': 'middle', class: 'cut-end' }, t.oldestShort);
  add(pair, 'text', { x: cx(11) - 4, y: top - 12, 'text-anchor': 'middle', class: 'cut-end' }, t.youngestShort);
  const by = top + 80;
  add(pair, 'path', { d: `M${cx(0)} ${by - 8}v8h${cx(11) - cx(0)}v-8`, class: 'cut-bracket' });
  add(pair, 'text', { x: (cx(0) + cx(11)) / 2, y: by + 28, 'text-anchor': 'middle', class: 'cut-apart' }, t.apart);

  el.append(svg);
}
