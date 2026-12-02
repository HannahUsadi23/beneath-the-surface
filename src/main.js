import '@fontsource/spectral/300.css';
import '@fontsource/spectral/400.css';
import '@fontsource/spectral/400-italic.css';
import '@fontsource/spectral/500.css';
import '@fontsource/spectral/600.css';
import '@fontsource-variable/fraunces/index.css';
import '@fontsource-variable/source-sans-3/index.css';
import '@fontsource-variable/caveat/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/scenes.css';
import './styles/charts.css';

import { story } from '../content/story.js';
import { initScroll } from './lib/scroll.js';
import { initUnderwater } from './lib/underwater.js';
import { initRipple } from './lib/ripple.js';
import { drawRates } from './charts/rates.js';
import { drawMap } from './charts/stateMap.js';
import { drawAge } from './charts/relativeAge.js';
import { drawCutoff } from './charts/cutoff.js';

const get = (path) => path.split('.').reduce((o, k) => o?.[k], story);

document.querySelectorAll('[data-t]').forEach((el) => {
  el.textContent = get(el.dataset.t) ?? '';
});
document.querySelectorAll('[data-href]').forEach((el) => {
  el.setAttribute('href', get(el.dataset.href));
});

const sources = document.getElementById('source-list');
story.sources.items.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  sources.append(li);
});

drawRates(document.getElementById('chart-rates'), story.rates);
drawMap(document.getElementById('chart-map'), story.map);
drawAge(document.getElementById('chart-age'), story.age);
drawCutoff(document.getElementById('cutoff-strip'), story.age);

initScroll();
initUnderwater();
initRipple();
