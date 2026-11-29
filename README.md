# Beneath the Surface

An illustrated, scroll-driven story about how context shapes the way we recognize ADHD in children. It begins with my own experience of recognizing symptoms in online videos during the pandemic, then follows three pieces of evidence, from diagnostic definitions and state-by-state rates to the effect of a child's age within a classroom.

**Live project:** _[deployed URL to be added]_

## My contributions

I wrote the story, drew all illustrations and selected the research and data. The piece began as an interactive project in Vev, created during my master's in data visualization; this repository is a custom-coded rebuild. I directed the rebuild's editorial and design decisions. The code was written with an AI coding assistant (GitHub Copilot).

## Technologies

- JavaScript (ES modules), HTML, CSS; no UI framework
- D3.js for the charts and map (SVG)
- Vite for development and builds; deployed on Vercel
- Sharp (WebP image optimization) and Python (data preparation)
- Newsreader and Source Sans 3 typefaces

## Data and methodology

- **Diagnosis rates:** parent-reported "ever diagnosed" estimates from the CDC's [NHIS and NSCH series](https://www.cdc.gov/adhd/data/trends-in-adhd-US-children.html), shown as separate surveys.
- **State variation:** [CDC state data](https://www.cdc.gov/adhd/data/state-territory-data.html) from the National Survey of Children's Health, 2016–2019 and 2020–2023.
- **Diagnostic criteria:** DSM-IV and DSM-5 comparison from [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/NBK519704/table/ch3.t21).
- **Relative age:** teacher reports by birth month from a [2022 Québec study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9221667/) of 1,294 children. I corrected a transcription error in my original September values against the paper.

Claims still awaiting source checks are tracked in `SOURCES.md` and `PROGRESS.md`.

## Running locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev     # http://127.0.0.1:5180
npm run build   # production build in dist/
```
