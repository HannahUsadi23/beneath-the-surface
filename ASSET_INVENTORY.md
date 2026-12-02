# ASSET_INVENTORY.md

Source: `originals/` (38 PNGs, full-res from Vev CDN), `manifest.csv`, `beneathTheSurfaceZip.zip` (Vev HTML export), screen recording (53 s, 3024×1964, ~49 fps, Chrome scroll-through on 2026-11-04).

**Important:** Scene matches below come from manifest "nearby alt text" (inferred, unconfirmed), image dimensions, and the recording contact sheet. Items marked ❓ need visual confirmation or Hannah's input. See `docs/reference/recording-contact-sheet.png`.

## What is in the ZIP
- `index.html` (735 KB): full Vev page; includes all text, CSS, a `<script type="text/vev">` JSON blob (~181 KB, likely layout/animation config; **not yet parsed**), and embeds.
- `embed.js`: loader for the Vev shell.
- It references scroll-driven animation (ViewTimeline) support: useful for the rebuild's approach.

## Non-image resources
| Resource | Status |
|---|---|
| Fonts: Righteous (titles), Roboto Mono (body), Google Sans Code | Open-source Google Fonts; `fonts/` is empty, so self-host via npm/fontsource |
| Flourish embeds: slope chart (psych conditions), "Medical illness rates" slope/cards, ADHD area chart (visualisation IDs 25468751 map, 25475988 & 26547096 pictograms, 25846977 scatter, 26255281 & 26851882 cards) | **Data NOT recovered.** Must be exported from Hannah's Flourish account, or reconstructed from sources |
| `original-shell.mp4` (shell video, Vev CDN) | Not recovered (README). Likely the shell/spiral loop ❓ |
| Vev animation configuration | Not recovered as a usable spec; may be partly in the JSON blob (to be parsed) |
| Chart images exported as PNG | `OzkyWRBW_J`, `-Xx9fFC1Bg`, `OOQRAriTOw`, `td__N8-0oW` (2833×2160): ADHD area-chart frames at DSM stages (fallback/reference only) |

## Data files (added 2026-11-26) — from `.../beneathSurface_assets/DataViz/`
| File | Contents | Chart | Status |
|---|---|---|---|
| `ADHD_Children_Map_Data_Source/regions.csv` | 51 states × (2016–19, 2020–23) % | VIS-03 map (25468751) | Recovered; copy: `data/original/adhd-map-regions.csv` |
| `ADHD_Children_Map_Data_Source/points.csv` | 4 blocks × 51: ever/current × 2016-19/2020-23 (per Hannah; unverified vs CDC) | VIS-03 |  copy: `data/original/adhd-map-points.csv` |
| `ADHD_Children_Map_Data_Source.zip` | identical to the two CSVs | | Not copied |
| `Children_ADHD_Trends_Source.csv` | Québec study, 12 birth months Oct→Sep, two teacher series | VIS-04 pictogram 25475988 (confirmed) | Source confirmed; Sep row wrong; file name is misleading; copy: `data/original/Children_ADHD_Trends_Source.csv` |
| (none) | ADHD rates 1997–2022 time series | VIS-01/02 | **Missing**; need Flourish export |
| (none) | Slope chart, pictogram, cards data | VIS-05/06 | **Missing** |

Flourish embed data/config for 25468751 (map) and 25475988 (pictogram) saved in `data/original/flourish/` (retrieved 2026-11-26). Also saved: slope charts 26483271, 26483414 and cards 26851882 (non-Lyme). The five Lyme charts are excluded. Ten Flourish IDs are embedded; see VISUALIZATION_AUDIT.md §2. Flourish exports from Hannah are still pending.

## Illustrations by scene (proposed mapping)
| Scene | Files | Notes |
|---|---|---|
| Opening: diver, light shaft, shell/spiral | `kGCdLvrNhX_2k5coa` (diver in blue water, light on dark object), `gT6KnDwulY_2k47va` (green spiral shell, 76 refs: used as repeated animation frames/layers), `RTwUEBp-DM_2k4epi` (green spirals in blue circle), `V_KLhBliuz`, `bq41VjQOUV` (2048², ❓ spiral frames), `Y-p_X1aUOA` (dark figure falling through blue + shell) | Spiral frames likely an image sequence ❓ |
| Phone-scrolling (girl, bed, thought bubble "I just wish I knew what was wrong with me.") | `viS3tdhhqD_2k47qv` and `X1rrFGrmne_2k47s6` (person with curly hair holding phone), `QK4MoViFk5` (figure in light) ❓ | Core scene; text will be rewritten after interview. Time stamp "2:38 am" is in text |
| Diagnosis-content "cards" (e.g. "5 signs u have autism", "Do u have ADHD?", "U might be bipolar", "Find out what's really going on") | `HZFtJC5zkf`, `_84J1j7dC9`, `Z2APqMUoBu`, `zwaqqk8VC9`, small cards `ET1fP4UU3t`, `US4lzaOUyX`, `Xu-tNTsdv_`, `e0gTmZZbXR`, `mG9kwsKFUr`, `m_0yn37ryA` (≈500×790) | Horizontal marquee of cards, then they float down water column. ❓ confirm which are the 8 marquee cards |
| Falling through water / vines (emotional significance) | `V2UDk9tRcq` (two figures climb vines under water lilies), tall strips `DlcE35Fz74`, `UvBLNbKsSa` (892×2160), `yrxcock0Xy` (714×2160) | ❓ |
| Fog/ pier scene (person head in cloud on a pier; in recording, in the Lyme section) | `hoRHDhIHg0`, `vDSCKZldK2`, `cb_U1pKPdx`, `zbrB_485N6`, others ❓ | **Likely Lyme**; confirm before removing |
| Crowd (silhouette people, one with plant) used in prediabetes / conclusion | `FgpYySwXBD`, `gTtJlRJqI2` (34 refs; manifest says "spiky monster-like figure": ❓ may be an "illness" figure), `enWAnq1iHY` (3456×2160, 1 ref) | ❓ |
| Tick/insect | `UdfVhXOFXE` (203 refs!), `nKhgohbFmD` (thought bubble) | **Lyme only: not needed** (confirm) |
| `hl3Y7wsN1R_2k45g8` / `_2k47u4` | Duplicate content (same SHA-256); 2193×1573 | ❓ unknown scene |

**Unmatched / need visual review:** `enWAnq1iHY`, `hl3Y7wsN1R_*`, `kGCdLvrNhX`, `Y-p_X1aUOA`, tall strips. Next step is generating a contact sheet of all 38 PNGs.

## Missing / cannot be recovered
- Flourish data and chart styling.
- Exact animation timings/easings (only the recording + possibly Vev JSON).
- Vev's mobile layout (recording is desktop only: **request a mobile recording**).
- Fonts folder is empty.
- The ending "Check Out More Work" button target URL: check JSON.
- Other `.mov` recordings on Desktop (Oct 3/7) may be earlier drafts ❓ (not touched).

## Recording notes
Desktop Chrome, fast scroll (~53 s). It shows: title over diver/light shaft; slope chart of psychological conditions; "Medical Illness Rates" chart; girl lying on bed with thought bubble; card marquee; cards drifting in water; ADHD area chart with DSM text; Lyme pier figure; diver with "There has to be a medical explanation…" bubble; crowd silhouettes with pre-diabetes text; empty water fade; "Check Out More Work" button. Limitation: a fast scroll shows sequence, not pin lengths or easing.

## Flourish card illustrations (downloaded 2026-11-26 from the published cards 26851882; copies in `assets-review/flourish-cards/`)
These are **not** among the 38 files in `originals/` (no dimension matches in `manifest.csv`), so they are additional recovered art. They appear to be Hannah's hand-drawn illustrations in the same style as the rest of the project (viewed; authorship to be confirmed by Hannah). Final pixel-identical originals should come from her files if she has them.
| File | Size | Card | Image |
|---|---|---|---|
| `card1.png` | 1055×917 | Broader Diagnostic Definitions | Person in a small boat under a huge fishing net |
| `card2.png` | 2480×3179 | Cultural and Internet Influences | Figure lying on bed beside phone card "Take this quiz to see if u have ptsd" (same character as phone scene) |
| `card3.png` | 1207×1113 | Advanced Medical Technology | Heart in a glass jar |
| `card4.png` | 1434×945 | Overtesting and Expanded Screening | Gloved hand with test-tube rack |
Note: card2 shows the phone-scene character with a PTSD-quiz card; if the first-person scene keeps this art, the caption must follow Hannah's real experience (no invented details).

## Recovered shell video (2026-11-27)
`original-shell.mp4` is not in the ZIP or `originals/`, but it is on Vev's public CDN (`cdn.vev.design/a/fT1qXwYLDMdA067s8Oyq/og/video/NDvU3C1ax3/original-shell.mp4`) and was downloaded read-only. Copy: `assets-review/vev-video/original-shell.mp4` (1920x1920, 25 fps, 0.44 s, 11 frames). It shows an open hand holding a green shell from which a red hermit crab emerges. The site uses its 11 frames as a WebP sequence (`public/illustrations/shell-opening/00-10.webp`, cropped to the drawing), scrubbed by scroll in the closing scene. Frame backgrounds are the paper colour, blended with multiply.

## Lily-pad illustration (2026-12-01)
The blue watercolour is a separate original, `UvBLNbKsSa_2k5tf8.png` (892x2160, alt text in the Vev export: "Underwater view of green lily pads floating on the..."). `V2UDk9tRcq_2k5tbf.png` (same size) holds the lily pads, vines and the two figures on a transparent background. The site now layers the two originals unchanged (`scripts/optimize-images.mjs`, blue watercolour underneath) and trims only the empty transparent margin. Neither file is recoloured or reconstructed. The blue wash already fades to transparent at its edges (alpha 0 at the image border); a light gradient mask softens the top and bottom further.

## Baked-in backgrounds check (2026-12-01)
Measured, not assumed. Of the illustrations used on the page, the artwork is on transparent backgrounds with no baked-in tan box: `water-column`, `falling-phone`, `light-figure`, `thought-bubble`, `vines` (with its blue layer), `girl-bed`, `table`, `queue`, `diver`, `shell`, `shell-figure`, and every `fall-*` / `card-*` image (0-0.3% tan-coloured opaque pixels). **One asset does have a baked-in tan background: the 11 frames of the shell-opening animation** (`public/illustrations/shell-opening/*.webp`, from `original-shell.mp4`): the video has no transparency, so about 74% of each frame is opaque paper-tan. That is why the ending scene stays on the tan page (the frames are blended with `multiply`, which hides the box on tan but would tint on blue). **To put the hand and shell on blue or any other colour, the animation would need to be re-exported with a transparent background** (or the hand and shell masked out), which I have not done because you asked for no destructive edits; I kept the ending on tan instead.
**Painted-light reuse:** the connector between the two beams reuses one ray of `light-beam.webp` (the original painted light layer), cropped by CSS only, so no new light is drawn. The same ray is used faintly under the lily pads. `shell-figure.webp` (original `gTtJlRJqI2`) is reused for the small shell in the lily-pad scene.
