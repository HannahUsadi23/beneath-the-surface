import * as d3 from 'd3';
import { table, about, note, palette } from './util.js';

// Reference points from the CDC series quoted in the project brief. NOT the original Flourish dataset
// (not recovered) — see VISUALIZATION_AUDIT.md. Replace with the verified series when available.
const points = [
  { year: 1997, value: 5.5, survey: 'NHIS' },
  { year: 2007, value: 7.2, survey: 'NHIS' },
  { year: 2012, value: 9.5, survey: 'NHIS' },
  { year: 2018, value: 9.8, survey: 'NHIS' },
  { year: 2022, value: 11.4, survey: 'NSCH' },
  { year: 2023, value: 11.4, survey: 'NSCH' },
  { year: 2024, value: 12.6, survey: 'NSCH' },
];
const color = { NHIS: palette.ochre, NSCH: palette.plum };

export function drawRates(el, t) {
  const W = 760, H = 500, m = { t: 36, r: 44, b: 52, l: 58 };
  const x = d3.scaleLinear([1992, 2025], [m.l, W - m.r]);
  const y = d3.scaleLinear([0, 18], [H - m.b, m.t]);
  const svg = d3.create('svg').attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img')
    .attr('aria-label', 'Chart of the share of U.S. children ever diagnosed with ADHD, rising from 5.5% in 1997 to 12.6% in 2024, with notes on how the diagnostic criteria changed in 1994 (DSM-IV) and 2013 (DSM-5). A data table follows.');

  svg.append('g').attr('class', 'grid').selectAll('line').data([0, 4, 8, 12, 16]).join('line')
    .attr('x1', m.l).attr('x2', W - m.r).attr('y1', y).attr('y2', y);
  svg.append('g').attr('class', 'axis').attr('transform', `translate(0,${H - m.b + 6})`)
    .call(d3.axisBottom(x).tickValues([1995, 2000, 2005, 2010, 2015, 2020, 2025]).tickFormat(d3.format('d')).tickSize(0));
  svg.append('g').attr('class', 'axis').attr('transform', `translate(${m.l - 8},0)`)
    .call(d3.axisLeft(y).tickValues([0, 4, 8, 12, 16]).tickFormat((d) => `${d}%`).tickSize(0));
  svg.append('text').attr('class', 'axis-title').attr('x', m.l - 8).attr('y', 16).text(t.axis);

  const line = d3.line().x((d) => x(d.year)).y((d) => y(d.value));
  const area = d3.area().x((d) => x(d.year)).y0(H - m.b).y1((d) => y(d.value));
  ['NHIS', 'NSCH'].forEach((s) => {
    const pts = points.filter((p) => p.survey === s);
    svg.append('path').attr('class', 'area').attr('fill', color[s]).attr('d', area(pts));
    svg.append('path').attr('class', 'line').attr('stroke', color[s]).attr('d', line(pts));
  });
  svg.append('text').attr('class', 'series-label').attr('fill', palette.rust).attr('x', x(2004.5)).attr('y', y(3)).attr('text-anchor', 'middle').text('NHIS');
  svg.append('text').attr('class', 'series-label').attr('fill', palette.plum).attr('x', x(2023.5)).attr('y', y(5)).attr('text-anchor', 'middle').text('NSCH');

  // The definition changed twice: small criteria cards sit on the timeline where each edition was published
  const cardW = 188, lineH = 17, pad = 10, cardH = pad * 2 + lineH * 4 - 4;
  t.dsm.forEach(({ year, name, lines }) => {
    const cx = x(year), top = m.t - 8;
    svg.append('line').attr('class', 'marker').attr('x1', cx).attr('x2', cx).attr('y1', top).attr('y2', H - m.b);
    const g = svg.append('g').attr('class', 'dsm-card').attr('transform', `translate(${cx + 8},${top})`);
    g.append('rect').attr('width', cardW).attr('height', cardH).attr('rx', 5);
    g.append('rect').attr('class', 'dsm-card__head').attr('width', cardW).attr('height', lineH + pad).attr('rx', 5);
    g.append('text').attr('class', 'dsm-card__title').attr('x', pad).attr('y', pad + 8).text(name);
    lines.forEach((l, i) => g.append('text').attr('class', 'dsm-card__line').attr('x', pad).attr('y', pad + 8 + lineH * (i + 1) + 6).text(l));
  });

  const major = new Set([1997, 2012, 2022, 2024]);
  svg.append('g').selectAll('g').data(points).join('g').attr('transform', (d) => `translate(${x(d.year)},${y(d.value)})`)
    .call((g) => g.append('circle').attr('r', (d) => (major.has(d.year) ? 6.5 : 4.5)).attr('fill', (d) => color[d.survey]).attr('stroke', palette.wash[0]).attr('stroke-width', 2))
    .call((g) => g.append('text').attr('class', (d) => (major.has(d.year) ? 'value-label value-label--major' : 'value-label'))
      .attr('y', (d) => (d.year === 2023 ? 26 : -14)).attr('x', (d) => (d.year === 2022 ? -8 : d.year === 2024 ? 8 : 0))
      .attr('text-anchor', (d) => (d.year === 2022 ? 'end' : d.year === 2024 ? 'start' : 'middle')).text((d) => (d.year === 2023 ? '' : `${d.value}%`)));

  el.append(svg.node());
  el.append(note(`NHIS: ${t.legendNHIS.replace(' (NHIS)', '')}. NSCH: ${t.legendNSCH.replace(' (NSCH)', '')}. Parent-reported “ever diagnosed.”`));
  el.append(about('About this chart', t.note));
  el.append(table('ADHD diagnosis reference values', ['Year', 'Survey', 'Percent'], points.map((p) => [p.year, p.survey, p.value])));
}
