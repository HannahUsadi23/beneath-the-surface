# PROJECT_PLAN.md

All items **[PROPOSED]** until Hannah approves.

## Recommended stack
- **Vite + vanilla JS (ES modules)**, no UI framework: the piece is a linear scroll story with few stateful components.
- **CSS `position: sticky` scenes + IntersectionObserver**; use CSS scroll-driven animations (`animation-timeline: view()`) with a JS fallback. The Vev export already depends on ViewTimeline, so this matches its behaviour.
- **Custom SVG + D3 (modules only: scale, shape, axis, selection)** for rebuilt charts; replaces Flourish so charts match the illustrated look, are accessible, and do not depend on a third-party embed.
- **GSAP + ScrollTrigger: only if** the spiral/diver choreography proves too complex for CSS (decide after the first scene prototype).
- Fonts via `@fontsource` (Righteous, Roboto Mono). Images converted to WebP/AVIF with `sharp` at build; originals untouched.
- Vercel static deploy (`vercel.json`).

## Architecture
```
beneath-the-surface/
  AGENTS.md … PROGRESS.md      docs
  content/narrative.json|md    text per scene (editable without touching code)
  data/                        csv/json for charts + provenance notes
  public/illustrations/        copied/optimised art
  src/scenes/                  one module per scene
  src/charts/                  D3/SVG charts
  src/styles/                  tokens (palette, type), layout, motion
  src/lib/                     scroll, reduced-motion, image loading
```
Reduced motion: scenes render static, composed frames; no scroll-linked movement.

## Implementation milestones
| M | Scene | Assets | Reuse vs rebuild |
|---|---|---|---|
| 0 | Scaffold, tokens, fonts, asset pipeline | copy `originals/` | n/a |
| 1 | **Opening: diver, light shaft, shells** (representative scene to settle visual/technical approach) | `kGCdLvrNhX`, spiral frames | Reuse art; rebuild animation |
| 2 | Phone scene (text pending interview) | `viS3tdhhqD`/`X1rrFGrmne` | Reuse art; rebuild scroll |
| 3 | Cards marquee + fall through water | card PNGs | Reuse art; rebuild marquee |
| 4 | Significance of diagnosis | vines/strip art ❓ | Reuse |
| 5 | ADHD rate area chart + DSM | CDC data | **Rebuild chart** in D3 (PNG frames only as reference) |
| 6 | State map | NSCH data | **Rebuild** (needs data) |
| 7 | Relative-age visualization | source data | **Rebuild** (needs data) |
| 8 | Conclusion + closing | crowd art, water fade | Reuse |
| 9 | Mobile, a11y, performance, deploy | | |

Removed: Lyme (tick art `UdfVhXOFXE`, `nKhgohbFmD`, pier/fog scene ❓), possibly prediabetes crowd pictogram (art may be reused in conclusion).

## Limitations
- Recording is desktop-only, fast-scrolled; pacing/pin lengths must be tuned with Hannah in the browser.
- Flourish data unrecoverable from export; charts need sources or her exports.
- Vev JSON blob not yet parsed (could contain layer positions/timings: next task).
- Several images unmatched to scenes.
