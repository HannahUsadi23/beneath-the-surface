# AGENTS.md — Beneath the Surface

Read this file first, then PROGRESS.md. Status tags used everywhere: **[APPROVED]**, **[PROPOSED]**, **[OPEN]**.

## What this is
A custom-coded rebuild of *Beneath the Surface* (author: Hannah Usadi), originally a Vev project (https://a-beltline-soundscape.vev.site/beneathsurface), made for an MS in data visualization. It is a graphics-journalism / editorial-illustration portfolio piece. It is an **adaptation**, not a new project.

## Locations
- Originals (READ-ONLY, never modify/rename/delete): `/Users/hannahusadi/Documents/jobstuff2026/ArtCareer/beneathSurface_assets/` (`originals/`, `manifest.csv`, `README.md`, `beneathTheSurfaceZip.zip`, the screen recording `.mov`).
- This project: `.../beneathSurface_assets/beneath-the-surface/`. Copy assets in; never edit the originals.

## Creative requirements [APPROVED by brief]
- Preserve the artistic identity: illustrations, textures, typography (Righteous titles, Roboto Mono / Google Sans Code body), palette (cream paper, blue/green watercolour, yellow light shaft), animation, immersive scrolling.
- Feels like an illustrated editorial feature, NOT a dashboard, card layout, or generic modern site.
- NO stock imagery, NO AI-generated replacement art. If an asset is missing, flag it for Hannah.
- Do not redesign scenes for implementation convenience. No new visual identity without discussion.
- Accessible, responsive (desktop + mobile), reduced-motion support, legible data viz.

## Editorial requirements [APPROVED by brief]
- New focus: personal COVID-era experience of online diagnosis culture → childhood ADHD diagnosis and context. Remove Lyme entirely. Prediabetes/public-health tangent is a candidate for removal (PROPOSED).
- Keep Hannah's original writing wherever it still serves. Flag overly definitive/unsupported/dismissive passages and propose alternatives side-by-side. NEVER silently rewrite.
- First-person scene: **never invent autobiographical details.** Ask Hannah first.
- Do not imply social media causes ADHD overdiagnosis.
- Tone: curious, empathetic, investigative; not judgmental. Must acknowledge: diagnoses help; online communities can aid care access; experiences are valid when causes are uncertain; under-, mis-, and overdiagnosis coexist; rising rates ≠ overdiagnosis; geographic variation ≠ miscalling; associations ≠ incorrect individual diagnoses; ADHD is legitimate.
- Do not invent data, sources, quotes, or findings. Distinguish demonstrated / suggested / uncertain.
- Hannah keeps creative and editorial control. Ask before major decisions.

## Dev conventions [PROPOSED until plan approved]
- Vite + vanilla JS/TS, custom SVG, D3 only for charts, CSS scroll-driven + IntersectionObserver; GSAP only if justified. Keep dependencies minimal.
- Separate: `content/` (narrative), `data/`, `public/illustrations/`, `src/styles/`, `src/scenes/`, `src/charts/`.
- Deploy independently (Vercel).
- Update PROGRESS.md at the end of every working session.

## Doc map
ORIGINAL_NARRATIVE.md · NARRATIVE.md · ASSET_INVENTORY.md · PROJECT_PLAN.md · SOURCES.md · PROGRESS.md
