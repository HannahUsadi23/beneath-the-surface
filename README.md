# Beneath the Surface (custom-coded rebuild)

Run locally: `npm install`, then `npm run dev` (http://127.0.0.1:5180; a different port from the Divvy project).
Build: `npm run build`. Deploy: Vercel (`vercel.json`).

Where things live
- `content/story.js`: all on-page text (edit here).
- `index.html`: page structure; `src/styles/`: tokens, layout, scenes, charts.
- `src/charts/`: D3/SVG charts (rates, state map, relative age, slope charts); `src/data/`: app-ready data.
- `data/original/`: untouched recovered data (CSV and Flourish JSON). `data/processed/`: cleaned versions.
- `scripts/optimize-images.mjs` (`npm run images`): copies chosen originals to `public/illustrations` as WebP.
- `scripts/data/prepare-data.py` (`npm run data`): rebuilds processed/app data from `data/original`.
- Project docs: AGENTS.md, PROGRESS.md, NARRATIVE.md, SOURCES.md, VISUALIZATION_AUDIT.md, ASSET_INVENTORY.md.

Originals in `../originals` and `../DataViz` are read-only sources and are never modified.
