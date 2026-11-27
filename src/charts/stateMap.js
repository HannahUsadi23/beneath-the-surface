import * as d3 from 'd3';
import geo from '../data/us-states.json';
import prevalence from '../data/state-prevalence.json';
import { table, note, palette } from './util.js';
import { prefersReducedMotion } from '../lib/scroll.js';

export function drawMap(el, t) {
  const periods = ['2016-2019', '2020-2023'];
  const data = prevalence.ever_diagnosed;
  const W = 800, H = 560;
  const projection = d3.geoAlbersUsa().fitExtent([[10, 10], [W - 10, H - 80]], geo);
  const path = d3.geoPath(projection);
  const color = d3.scaleSequential([5, 17], d3.interpolateRgbBasis(palette.wash));
  const byId = Object.fromEntries(geo.features.map((f) => [f.id, f]));
  let idx = 1;
  let current = null;
  const ranks = Object.fromEntries(periods.map((p) => [p, Object.fromEntries(Object.entries(data[p]).sort((a, b) => b[1] - a[1]).map(([id], i) => [id, i + 1]))]));
  const tip = document.createElement('div');
  tip.className = 'map-tip';
  tip.hidden = true;
  tip.setAttribute('aria-hidden', 'true');

  const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img')
    .attr('aria-label', 'Map of U.S. states shaded by the percent of children ever diagnosed with ADHD. A data table follows the map.');
  const states = svg.append('g').selectAll('path').data(geo.features).join('path').attr('d', path).attr('class', 'state').attr('tabindex', 0);
  const callouts = svg.append('g').attr('class', 'callouts');

  // Colour legend with title
  const lg = svg.append('g').attr('transform', `translate(${W - 330},${H - 52})`);
  const grad = svg.append('defs').append('linearGradient').attr('id', 'map-grad');
  d3.range(0, 1.01, 0.1).forEach((s) => grad.append('stop').attr('offset', `${s * 100}%`).attr('stop-color', color(5 + 12 * s)));
  lg.append('text').attr('class', 'axis-title').attr('y', -8).text('Children ever diagnosed (%)');
  lg.append('rect').attr('width', 300).attr('height', 12).attr('rx', 2).attr('fill', 'url(#map-grad)');
  lg.append('g').attr('class', 'axis').attr('transform', 'translate(0,12)').call(d3.axisBottom(d3.scaleLinear([5, 17], [0, 300])).tickValues([6, 9, 12, 15]).tickFormat((d) => `${d}%`).tickSize(4));

  const fmt = (v) => `${v.toFixed(1)}%`;
  function show(f, at) {
    current = f;
    const id = f.id, a = data[periods[0]][id], b = data[periods[1]][id], diff = b - a;
    const row = (i, p, v) => `<tr class="${i === idx ? 'is-selected' : ''}"><th>${p}</th><td>${fmt(v)}</td><td>#${ranks[periods[i]][id]} of 51</td></tr>`;
    tip.innerHTML = `<strong>${f.properties.name}</strong><span class="map-tip__sub">Children ever diagnosed with ADHD</span><table>${row(0, t.p1, a)}${row(1, t.p2, b)}</table><span class="map-tip__change">${Math.abs(diff) < 0.05 ? 'No change' : `${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(1)} percentage points`} between periods</span>`;
    tip.hidden = false;
    const box = el.getBoundingClientRect();
    let x, y;
    if (at) { x = at.clientX - box.left; y = at.clientY - box.top; }
    else { const r = svg.node().getBoundingClientRect(); const [cx, cy] = path.centroid(f); x = (cx / W) * r.width + (r.left - box.left); y = (cy / H) * r.height + (r.top - box.top); }
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = `${Math.min(Math.max(8, x + 16), box.width - w - 8)}px`;
    tip.style.top = `${Math.min(Math.max(8, y - h - 12 < 0 ? y + 18 : y - h - 12), box.height - h - 8)}px`;
    states.classed('is-active', (d) => d.id === id);
  }
  function hide() { current = null; tip.hidden = true; states.classed('is-active', false); }
  states.on('pointerenter pointermove pointerdown', (e, d) => show(d, e)).on('pointerleave', hide).on('focus', (e, d) => show(d)).on('blur', hide);

  const label = svg.append('text').attr('class', 'map-period').attr('x', 10).attr('y', H - 24);

  const render = () => {
    const vals = data[periods[idx]];
    states.attr('fill', (d) => color(vals[d.id])).attr('role', 'img').attr('aria-label', (d) => `${d.properties.name}: ${vals[d.id]}% of children ever diagnosed, ${idx ? t.p2 : t.p1}`);
    if (current) show(current);
    label.text(idx ? t.p2 : t.p1);
    slider.value = idx;
    slider.setAttribute('aria-valuetext', idx ? t.p2 : t.p1);
    // Label the highest and lowest state for the selected period
    const sorted = Object.entries(vals).sort((a, b) => b[1] - a[1]);
    const hi = sorted[0], lo = sorted[sorted.length - 1];
    callouts.selectAll('*').remove();
    [[hi, 'hi'], [lo, 'lo']].forEach(([[id, v], k]) => {
      const [cx, cy] = path.centroid(byId[id]);
      const g = callouts.append('g').attr('transform', `translate(${cx},${cy})`);
      g.append('circle').attr('r', 3.5).attr('fill', palette.ink);
      const dx = k === 'hi' ? 14 : -34;
      g.append('line').attr('x1', 0).attr('y1', 0).attr('x2', dx).attr('y2', k === 'hi' ? 74 : -30).attr('stroke', palette.ink).attr('stroke-width', 1);
      g.append('text').attr('class', 'callout').attr('x', dx + (k === 'hi' ? 0 : -6)).attr('y', k === 'hi' ? 88 : -36).attr('text-anchor', k === 'hi' ? 'middle' : 'end').text(`${byId[id].properties.name} ${v}%`);
    });
  };

  el.append(svg.node(), tip);
  const controls = document.createElement('div');
  controls.className = 'map-controls';
  controls.innerHTML = `<button type="button" class="pill">${t.play}</button><label>${t.slider}<input type="range" min="0" max="1" step="1" value="1" /></label><span>${t.p1}</span><span>${t.p2}</span>`;
  el.append(controls);
  const slider = controls.querySelector('input');
  const btn = controls.querySelector('button');
  slider.addEventListener('input', () => { idx = Number(slider.value); render(); });
  let timer;
  btn.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; btn.textContent = t.play; return; }
    btn.textContent = t.pause;
    timer = setInterval(() => { idx = 1 - idx; render(); }, prefersReducedMotion() ? 2500 : 1500);
  });
  render();

  el.append(note(t.source));
  el.append(table('Children ever diagnosed with ADHD (%) by state', ['State', t.p1, t.p2],
    geo.features.map((f) => [f.properties.name, data[periods[0]][f.id], data[periods[1]][f.id]])));
}
