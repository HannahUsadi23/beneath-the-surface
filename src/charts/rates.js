import * as d3 from 'd3';
import { table, about, note, palette } from './util.js';

import nhis from '../data/adhd-nhis-trend.json';
import { fill } from '../../content/story.js';

// Shared with the WSJ portfolio PDF: see src/data/adhd-nhis-trend.json. NHIS only; NSCH stays on the state maps.
const [early, late] = nhis.series.map((s) => s.data.map(([year, value]) => ({ year, value })));
const points = nhis.series.flatMap((s) => s.data.map(([year, value]) => ({ year, value, survey: s.label, post: s.id === 'post' })));
const first = early[0].year, last = late[late.length - 1].year;

export function drawRates(el, t) {
  const W = 760, H = 500, m = { t: 36, r: 44, b: 52, l: 58 };
  const x = d3.scaleLinear([1992, 2025], [m.l, W - m.r]);
  const y = d3.scaleLinear([0, 14], [H - m.b, m.t]);
  const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img')
    .attr('aria-label', fill(nhis.text.ariaLabel));

  svg.append('g').attr('class', 'grid').selectAll('line').data([0, 4, 8, 12]).join('line')
    .attr('x1', m.l).attr('x2', W - m.r).attr('y1', y).attr('y2', y);
  svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${H - m.b + 6})`)
    .call(d3.axisBottom(x).tickValues([1995, 2000, 2005, 2010, 2015, 2020]).tickFormat(d3.format('d')).tickSize(0));
  svg.append('g').attr('class', 'axis').attr('transform', `translate(${m.l - 8},0)`)
    .call(d3.axisLeft(y).tickValues([0, 4, 8, 12]).tickFormat((d) => `${d}%`).tickSize(0));
  svg.append('text').attr('class', 'axis-title').attr('x', m.l - 8).attr('y', 16).text(t.axis);

  const line = d3.line().x((d) => x(d.year)).y((d) => y(d.value));
  const area = d3.area().x((d) => x(d.year)).y0(H - m.b).y1((d) => y(d.value));
  [early, late].forEach((pts) => {
    svg.append('path').attr('class', 'area').attr('fill', palette.ochre).attr('d', area(pts));
    svg.append('path').attr('class', 'line').attr('stroke', palette.ochre).attr('d', line(pts));
  });
  svg.append('text').attr('class', 'series-label').attr('fill', palette.rust).attr('x', x(2004.5)).attr('y', y(3)).attr('text-anchor', 'middle').text(nhis.series[0].label);
  svg.append('text').attr('class', 'series-label').attr('fill', palette.rust).attr('x', x(2021.8)).attr('y', y(5.2)).attr('text-anchor', 'middle').text(nhis.series[1].label);
  const xr = x(early[early.length - 1].year + 0.5);
  const cardBottom = m.t - 8 + 20 + 17 * 4 - 4;
  // Starts below the DSM cards so it does not appear to belong to the 2013 card
  svg.append('line').attr('class', 'marker').attr('x1', xr).attr('x2', xr).attr('y1', cardBottom + 8).attr('y2', H - m.b);
  const ann = svg.append('text').attr('class', 'dsm-card__line').attr('x', xr + 6).attr('y', y(2.1));
  nhis.text.annotation.forEach((l, i) => ann.append('tspan').attr('x', xr + 6).attr('dy', i ? 16 : 0).attr('font-weight', i ? 400 : 600).text(l));

  // The definition changed twice: small criteria cards sit on the timeline where each edition was published
  const cardW = 188, lineH = 17, pad = 10, cardH = pad * 2 + lineH * 4 - 4;
  t.dsm.forEach(({ year, name, lines }) => {
    const cx = x(year), top = m.t - 8;
    svg.append('line').attr('class', 'marker').attr('x1', cx).attr('x2', cx).attr('y1', top + 13).attr('y2', H - m.b);
    const g = svg.append('g').attr('class', 'dsm-card').attr('transform', `translate(${cx + 8},${top})`);
    g.append('rect').attr('width', cardW).attr('height', cardH).attr('rx', 5);
    g.append('rect').attr('class', 'dsm-card__head').attr('width', cardW).attr('height', lineH + pad).attr('rx', 5);
    g.append('text').attr('class', 'dsm-card__title').attr('x', pad).attr('y', pad + 8).text(name);
    lines.forEach((l, i) => g.append('text').attr('class', 'dsm-card__line').attr('x', pad).attr('y', pad + 8 + lineH * (i + 1) + 6).text(l));
  });

  const labelled = { [first]: [0, -14, 'middle'], 2018: [-8, -14, 'end'], 2019: [-2, 24, 'start'], [last]: [10, 5, 'start'] };
  svg.append('g').selectAll('g').data(points).join('g').attr('transform', (d) => `translate(${x(d.year)},${y(d.value)})`)
    .call((g) => g.append('circle').attr('r', 5).attr('fill', (d) => (d.post ? palette.wash[0] : palette.ochre)).attr('stroke', (d) => (d.post ? palette.ochre : palette.wash[0])).attr('stroke-width', 2))
    .call((g) => g.filter((d) => d.year in labelled).append('text').attr('class', 'value-label value-label--major')
      .attr('x', (d) => labelled[d.year][0]).attr('y', (d) => labelled[d.year][1]).attr('text-anchor', (d) => labelled[d.year][2]).text((d) => `${d.value.toFixed(1)}%`));

  // Tooltips: hover, tap or keyboard focus on any year
  const tip = document.createElement('div');
  tip.className = 'map-tip map-tip--trend';
  tip.hidden = true;
  tip.setAttribute('aria-hidden', 'true');
  const show = (d, at) => {
    tip.innerHTML = `<strong>${d.year}: ${d.value.toFixed(1)}%</strong><span class="map-tip__sub">${nhis.text.tooltipSub}</span><span class="map-tip__change">${d.survey}${d.post ? `. ${nhis.text.tooltipRedesign}` : ''}</span>`;
    tip.hidden = false;
    const box = el.getBoundingClientRect(), r = svg.node().getBoundingClientRect();
    const px = el.scrollLeft + (at ? at.clientX - box.left : (x(d.year) / W) * r.width + (r.left - box.left));
    const py = at ? at.clientY - box.top : (y(d.value) / H) * r.height + (r.top - box.top);
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = `${Math.min(Math.max(el.scrollLeft + 8, px - w / 2), el.scrollLeft + el.clientWidth - w - 8)}px`;
    tip.style.top = `${Math.max(8, py - h - 14 < 0 ? py + 18 : py - h - 14)}px`;
  };
  const hide = () => { tip.hidden = true; };
  svg.append('g').selectAll('circle').data(points).join('circle')
    .attr('class', 'hit').attr('cx', (d) => x(d.year)).attr('cy', (d) => y(d.value)).attr('r', 13).attr('fill', 'transparent')
    .attr('tabindex', 0).attr('role', 'img').attr('aria-label', (d) => `${d.year}: ${d.value.toFixed(1)}% of children ever diagnosed, ${d.survey}`)
    .on('pointerenter pointermove pointerdown', (e, d) => show(d, e)).on('pointerleave', hide).on('focus', (e, d) => show(d)).on('blur', hide);

  el.append(svg.node());
  el.append(tip);
  el.append(note(nhis.text.caption));
  el.append(note(nhis.text.redesignNote));
  el.append(about('About this chart', t.note));
  el.append(table(nhis.text.tableCaption, ['Year', 'Survey', 'Percent'], points.map((p) => [p.year, p.survey, `${p.value.toFixed(1)}%`])));
}
