export const SVG = 'http://www.w3.org/2000/svg';

// Watercolour-derived palette shared by all charts
export const palette = {
  ink: '#2a2420', soft: '#6a5f55', ochre: '#d08a3c', rust: '#a8431f', plum: '#4a3550', rose: '#b0587c', teal: '#3c6e71', blue: '#5b7fa3',
  wash: ['#f7ecd0', '#ecd08e', '#d99a49', '#b4562c', '#6d2f3a', '#3f2a47'],
};

export function table(caption, headers, rows) {
  const d = document.createElement('details');
  d.className = 'datatable';
  d.innerHTML = `<summary>Data table</summary><table><caption>${caption}</caption><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join('')}</tr>`)
    .join('')}</tbody></table>`;
  return d;
}

// Short one-line credit
export function note(text) {
  const p = document.createElement('p');
  p.className = 'chart__source';
  p.textContent = text;
  return p;
}

// Long methodology stays available but collapsed
export function about(summary, text) {
  const d = document.createElement('details');
  d.className = 'about';
  d.innerHTML = `<summary>${summary}</summary><p></p>`;
  d.querySelector('p').textContent = text;
  return d;
}
