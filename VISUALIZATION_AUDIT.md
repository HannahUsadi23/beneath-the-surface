# VISUALIZATION_AUDIT.md

Status: **DRAFT for Hannah's review. No charts rebuilt.** Verification vocabulary: CONFIRMED · PARTIALLY VERIFIED · CANDIDATE · UNRESOLVED.
Audit date: 2026-11-26. Local data: `.../beneathSurface_assets/DataViz/` (3 files + 1 zip). Copies (unmodified) are in `data/original/`.

## 0. Flourish public embeds retrieved (2026-11-26)
Hannah supplied two links. Each public page loads `https://flo.uri.sh/visualisation/<id>/embed`, which contains the chart's data, column mapping and settings. I saved those as retrieved (unmodified JSON extracted from the embed) in `data/original/flourish/`. Account: app.flourish.studio/@HannahUsadi. These are the published versions (map v120, pictogram v193), not the editable project; the Flourish "Export/Download data" or sharing the project would still be best for full fidelity.

### 25468751: "Percent of U.S. children (aged 3–17 years) diagnosed with ADHD" (Flourish projection map, template 91620)
- **Data = local CSVs exactly:** `regions` (51 rows, 2 value columns: "Between 2016 and 2019", "Between 2020 and 2023") equals `regions.csv` in all 51 rows; `points` (204 rows) equals `points.csv` in order. Status for local data → source file: **CONFIRMED**.
- **Design:** Albers USA projection; sequential palette `FlourishOranges`, no binning (continuous); suffix "%"; time slider labelled **"See change overtime"** (autoplay step 1.5 s, loop); title in Roboto Condensed (title size 1.8), subtitle Lora; background `#f5f5f5`; stroke on; map fits to map. Points: circle, max radius 30, slider controls too.
- **Points layer:** each point has only a `lat` (= percentage) and name (state), and no longitude, so its map positions look meaningless; I can't tell from the config whether the points are visible in the published chart. Needs a look at the live chart (**open**). It does not change the recovered values.
- **Attribution in the chart:** "U.S. Census Bureau 2021 boundaries" (cartographic-boundary URL) and **summitpost.org** ("ultra-prominence peaks of the 48 states", apparently a leftover from the map template). **No CDC/NSCH source is cited in the chart**, and the chart title doesn't say ever vs current diagnosis. Proposed: cite CDC/NSCH, state the measure.
- **Age range:** title says 3-17. The page text elsewhere says 4-17 for the national rate; keep them distinct.
- **Geometry:** embedded 52 polygon features (Census 2021 boundaries, with FIPS/STUSPS/NAME); the 52nd feature is probably Puerto Rico (not checked). Reusable for a D3 rebuild after checking licensing/format.
- **Still unconfirmed:** that `points` blocks 2 and 4 are "current ADHD" (config gives no labels) and that any value matches CDC tables.

### 25475988: "Younger Students Are More Likely to Be Identified for ADHD" (Flourish pictogram, template 91595)
- **This is VIS-04** (the teacher-perception data), **not** the scatter 25846977 I guessed earlier. 
- **Data = `Children_ADHD_Trends_Source.csv` exactly.** Category column holds the months (Oct, Nov, Dec, Jan, Feb, Mar, Apr, May, June, July, Aug, Sept), which confirms the order. The `shell` text is `icon_id` on October (custom icon key, not data).
- **The September error is in the published chart:** Sept = 27.3 and 27.5 (copy of June); the paper gives 22.2 and 28.6 (see VIS-04). Series names in the chart are the misleading "Teacher observes benefit of medication" and "Teachers suspect student has ADHD".
- **Design:** vertical bars/pictogram, `child` icon (solid), palette `#451603, #9a370a, #e25501, #ff942c, #ffd393`, icon color `#f06f05`; values shown with 0 decimals and "%" (so 9.3 → "9%", 27.5 → "28%" or "27%"); axis title "Birth month of student (Students born in September were the youngest in their class)"; subtitle "Percent of sampled 1,294 students across 17 elementary schools"; Roboto Condensed; popups on hover; value and colour legends.
- **Issues:** **no source attribution** (source name/URL empty); "Identified for ADHD" overstates, since the data are teacher suspicion/belief that medication would help, and for children without a diagnosis; the 0-decimal rounding hides the precision of the study's data; subtitle says "students sampled" but the underlying table is per birth month (n ≈ 80–130 each). Proposed title/caption wording needs Hannah's approval.

### Remaining Flourish embeds (retrieved 2026-11-26; Lyme charts excluded at Hannah's request)
**Excluded (Lyme; titles noted only, not saved or analysed):** 25846977 "Those Without Infection Seek Out Resources" (this was the scatter), 26547096 "Treatment Can Harm When Infection Isn't Present", 26255281 "Multiple Studies Show No Evidence of Long-Term Benefit From Chronic Lyme Treatments", 26546797 "Patients Without Infection are More Likely to Experience Persistent Symptoms", 26546895 "Patients More Often Disagree with a 'No Infection' Diagnosis". All cite the Annals of Internal Medicine 1998 Lyme study. **No assets/data from these will be carried over.**

**26483271 "Psychological Illness Rates are Increasing" (slope chart, template 91589)**: 5 conditions, 1999–2000 → 2021–2022, `%` suffix. Values and per-row source text are embedded (copy in `data/original/flourish/`):
| Condition | Start → End | Measure per chart metadata | Source per chart metadata |
|---|---|---|---|
| ADHD (children) | 6 → 11.4 | ever diagnosed, parent report | CDC NSCH 2022; "historic estimate from CDC archived surveys and meta-analysis" |
| Autism (children) | 0.67 → 3 | CDC surveillance of 8-year-olds (diagnosed or educational classification) | CDC ADDM 2000 and 2022 |
| Tourette (children) | 0.3 → 0.6 | ever-diagnosed survey estimate | CDC NSCH; NIMH ("range rather than precise trend") |
| Bipolar (adults) | 1 → 2.8 | structured diagnostic interview | NCS-R 2001–2003 "and later adult estimates" |
| PTSD (adults) | 2 → 4 | structured diagnostic interview | National Comorbidity Survey; VA & NIMH reports |
Concerns (none verified against sources yet): (1) child and adult populations and diagnosed vs surveillance vs interview measures share one axis; (2) several "1999–2000" values are not from that period (NCS-R is 2001–03; ADHD 6% is a "historic estimate" from a meta-analysis, unlike the 5.5% (1997) used elsewhere in the page); (3) the hidden columns `StatDetailsB/C` hold other numbers (e.g. ADHD 11.4, autism 0.67/2.8, PTSD 3.6) so the values shown differ from some stored figures (autism chart value 3 vs 2.8 in the metadata); (4) the Tourette source itself says the figure is a range, not a trend; (5) the chart does not cite sources visibly (`layout.source_name` empty). **Status: CANDIDATE (sources named in the chart, none matched). Proposed: treat as a prompt, not a headline ("rising counts ≠ more illness"), or cut.**

**26483414 "Medical Illness Rates Are Also Increasing" (slope, same template)**: Diabetes 5.9→11.3, Obesity 30.5→41.9, Hypertension 28.2→45.4, CKD 10.5→15, Multiple chronic conditions 32→51 (1999–2000 → 2021–2022; "2022–2023" and "early 2000s baseline" for the last). Measures differ: lab-confirmed + self-report, BMI measurement, BP + medication, biomarkers, combined indicators. Source text named per row (CDC NHANES, FastStats, CKD Surveillance System, MCC reports); no visible source line. Concerns: **these are measured/surveyed prevalence (largely NHANES, mostly adults), not diagnoses**, so they say little about overdiagnosis; they feed the page's "We are getting sicker" line, which I proposed rewriting; aging of the population and changes in diagnostic thresholds (e.g. hypertension/diabetes definitions) aren't addressed; the multi-condition baseline period is unclear. **Status: CANDIDATE.** Not matched to CDC data.

**26851882 "Overdiagnosis is Shaped By Multiple Factors" (cards, template 96337)**: four illustrated cards (images are Hannah's uploads on Flourish): "Broader Diagnostic Definitions"; "Cultural and Internet Influences"; "Advanced Medical Technology"; "Overtesting and Expanded Screening". Card text is editorial claims, no data and no sources. Concerns: "even when underlying health hasn't changed" and "encourage people to see diagnoses as explanations for identity" are definitive; the internet card sits very close to the causal implication Hannah wants to avoid (social media → overdiagnosis) and covers all conditions, not ADHD. Card images are original art to re-export (URLs in the JSON; **not yet downloaded; need to confirm they are Hannah's own illustrations**). **Status: editorial content; revise or cut with Hannah.**

## 1. Local file inventory (DataViz/)
| File | What it is | Copied to |
|---|---|---|
| `ADHD_Children_Map_Data_Source/regions.csv` | 51 rows (50 states + DC). Columns `State`, `Between 2016 and 2019`, `Between 2020 and 2023` (percent) | `data/original/adhd-map-regions.csv` |
| `ADHD_Children_Map_Data_Source/points.csv` | 204 rows = 51 states × 4 values. Columns `Percentage`, `State` (no period/measure label) | `data/original/adhd-map-points.csv` |
| `ADHD_Children_Map_Data_Source.zip` | Byte-identical to the two folder CSVs (checked with cmp) | not copied |
| `Children_ADHD_Trends_Source.csv` | **Despite its name, not a trends series.** 12 rows, columns `id`, `Teacher observes benefit of medication`, `Teachers suspect student has ADHD`. First row id = `shell` | `data/original/Children_ADHD_Trends_Source.csv` |

**Not provided yet:** the Flourish charts/exports themselves (you said you will supply them), and any CSV for the historical rate/area chart.

## 2. Flourish embeds in the Vev export
Ten Flourish visualisation IDs are embedded (Vev export `index.html`): 
| ID | Type | Likely section (inferred, UNCONFIRMED) |
|---|---|---|
| 26483271 | slope | "Psychological Illness Rates are Increasing" (opening) |
| 26483414 | slope | "Medical Illness Rates Are Also Increasing" (opening) |
| 25468751 | map | VIS-03 state map (**confirmed**) |
| 25846977 | scatter | Lyme ("Those Without Infection Seek Out Resources"); **excluded** |
| 25475988 | pictogram | **VIS-04: "Younger Students Are More Likely to Be Identified for ADHD"** (confirmed) |
| 26547096, 26546797, 26546895 | pictogram | Lyme; **excluded** |
| 26255281 | cards | Lyme; **excluded** |
| 26851882 | cards | "Overdiagnosis is Shaped By Multiple Factors" (four cards, editorial) |
The ADHD area chart (VIS-01/02) is visible in the recording and as PNGs but I found no embed ID I can tie to it ⇒ may be one of the unidentified IDs. **Needed from you:** the Flourish share links/exports for every chart you want to keep.

## 3. Chart-by-chart audit
### VIS-01 Historical ADHD diagnosis rates: **UNRESOLVED (data) / CANDIDATE (source)**
- Original on the page: "5.5% in 1997 → 11.4% in 2022 (~7.1M children aged 4–17)", cites CDC "ADHD throughout the years". Chart alt text (inferred) says "rose from 1992" and "ages 3–17", and the recording shows an x-axis starting 1992 and a y-axis to 12, with a visually distinct lighter segment from ~2013 and dotted end segment to 2022.
- **No local file contains this series.** `Children_ADHD_Trends_Source.csv` is a different dataset (see VIS-04 note). Need the Flourish export.
- Reference values from your brief (not verified by me; CDC trends page text did not expose the chart data to my fetch): 1997 5.5 NHIS; 2007 7.2 NHIS; 2012 9.5 NHIS; 2018 9.8 NHIS; 2022 11.4 NSCH; 2023 11.4 NSCH; 2024 12.6 NSCH.
- Concerns: (a) NHIS and NSCH are different surveys with different methods; joining them as one line implies continuity. Propose two visually distinct series (visible light/dark segment in the original might already do this: confirm). (b) CDC footnote: estimates are "ever diagnosed" per parent report. (c) Age range inconsistency across page text/alt text. (d) The original ends 2022; update through 2024 is available as a **separate proposed** series.
- Rebuild: D3 area/line in SVG, copying the original look. Flag: rise ≠ proof of overdiagnosis.

### VIS-02 Rates vs diagnostic criteria (DSM-IV→DSM-5): **PARTIALLY VERIFIED (source identified, chart data missing)**
- Shares data with VIS-01; adds annotations (DSM-IV 1994, DSM-5 2013).
- Per your brief's SAMHSA/NCBI table (NBK519704 Table 3.21; I have not opened it): onset before 7 → before 12; symptom count six, **or five for age 17+**; setting: "several symptoms in two or more settings" (not removed).
- **Corrections required to original text** (from ORIGINAL_NARRATIVE.md): "fewer symptoms were required" (true only for ages 17+), and "symptoms no longer needed to appear consistently across multiple settings" (conflicts with the table). Proposed wording is in NARRATIVE.md; to be approved.
- Do not frame timing of the 2013 change as causal.

### VIS-03 State map: **PARTIALLY VERIFIED (CANDIDATE source; values recovered locally)**
- Local data: `regions.csv` (two periods) and `points.csv`. Source consistent with CDC state page (NSCH, parent report). The CDC page uses the 2016–2019 paper (Danielson et al., J Atten Disord 2022) and states "differences between states may not necessarily be statistically significant". Dataset–CDC value match: **not done** (CDC values are in an interactive widget I couldn't read).
- **Integrity checks I ran:** 51 rows, no missing values, state codes identical in both files. In `points.csv`, each state's 1st value equals `regions` 2016–2019 and its 3rd equals 2020–2023 (51/51). The 2nd and 4th values are on average ~0.8 points lower than the paired value (for example LA 16.5 / **14.7** / 16.4 / **15.2**). Hypothesis (UNCONFIRMED): they are a second measure for the same periods (CDC reports both "ever diagnosed" and "currently has ADHD"). **Update (Hannah's trace):** `points.csv` = four consecutive 51-row blocks: (1) ever diagnosed 2016-19, (2) currently has ADHD 2016-19, (3) ever diagnosed 2020-23, (4) currently has ADHD 2020-23. I confirmed the block structure (same state order in all four blocks and in `regions.csv`; blocks 1 and 3 equal `regions.csv`). Block 2 and 4 values are <= blocks 1 and 3 in all 51 states, consistent with "current" being a subset of "ever". Means: 10.14 / 9.34 / 11.37 / 10.59. **Block labels are still unverified against the CDC tables** (the CDC page is an interactive widget I couldn't read), so status stays PARTIALLY VERIFIED. Proposed tidy file (state, survey_period, measure, percentage; measure = `ever_diagnosed`/`current_adhd`) not yet created.
- Range: 2016–19 5.8% (CA) to 16.5% (LA); 2020–23 6.1% (CA) to 16.8% (MS).
- Text check: "Some states diagnose at nearly double…: Louisiana, Rhode Island, South Carolina, Maine". The ratio between highest and lowest is ~2.7× (16.8/6.1), so "nearly double" understates. The named states are high but Mississippi is highest in the later period and is not mentioned. Check on what "nearly double" compares against (maybe vs. national average?).
- Open: is the map "ever diagnosed" or "currently"? age range (CDC: 3–17 in the 2016–19 paper, to verify). Both periods use the same file so a single colour scale is possible (5.8–16.8).
- Rebuild: D3 + TopoJSON (Census cartographic boundary), preserve palette/legend from Flourish, keep missing as missing. Caveats about significance and access/demographics should appear in the caption.

### VIS-04 Relative age / teacher perceptions: **CONFIRMED (source) / PARTIALLY VERIFIED (values: one row discrepant)**
Updated 2026-11-26 with Hannah's trace and my check against the paper.
- **Source:** "Relative Age Effect in Attention Deficit/Hyperactivity Disorder at Various Stages of the Medicalization Process" (2022), PMC9221667, PMID 35740826 (the PMC anchors suggest *Children* 2022, vol 9, art. 889; authors/journal line still to be copied from the article page). Québec; 1,294 children, 130 teachers, 17 public elementary schools. Layton et al. (2018) is **supplementary only**, a different outcome and population; never merge the two datasets.
- **Correction to my earlier audit:** `Children_ADHD_Trends_Source.csv` is **not** "11 rows + a placeholder". It is 12 birth months, October → September (Québec cutoff: 1 October). The `shell` text in `id` sits on the October row (a leftover Flourish label, not data).
- **Row-by-row check against the paper's table of outcomes by birth month (teachers' rows):**

| Month | Paper: suspicion | CSV | Paper: medication benefit | CSV |
|---|---|---|---|---|
| Oct | 9.3 | 9.3 ✓ | 7.0 | 7 ✓ |
| Nov | 17.1 | 17.1 ✓ | 12.4 | 12.4 ✓ |
| Dec | 16.2 | 16.2 ✓ | 13.4 | 13.4 ✓ |
| Jan | 17.7 | 17.7 ✓ | 10.7 | 10.7 ✓ |
| Feb | 16.4 | 16.4 ✓ | 16.1 | 16.1 ✓ |
| Mar | 23.5 | 23.5 ✓ | 17.9 | 17.9 ✓ |
| Apr | 19.2 | 19.2 ✓ | 17.3 | 17.3 ✓ |
| May | 17.6 | 17.6 ✓ | 16.3 | 16.3 ✓ |
| Jun | 27.5 | 27.5 ✓ | 27.3 | 27.3 ✓ |
| Jul | 26.0 | 26 ✓ | 22.6 | 22.6 ✓ |
| Aug | 29.2 | 29.2 ✓ | 29.0 | 29 ✓ |
| **Sep** | **28.6** | **27.5 ✗** | **22.2** | **27.3 ✗** |

  Rows 1-11 match exactly (22 of 24 values). **The September row is wrong in both series and is a copy of the June row (27.5 / 27.3).** Likely a copy-paste error; the Vev chart may therefore have shown incorrect September values (to confirm in the Flourish export). Proposed correction: 28.6 and 22.2 (kept in a separate corrected file; original untouched).
- **Label correction (agreed with Hannah):** "Teacher observes benefit of medication" is misleading. The paper says teachers were asked which children, *among those not already taking medication*, they thought **would benefit** from ADHD medication. Proposed labels: "Teachers believe ADHD medication would benefit the child" and "Teachers suspect the child has ADHD". Also: teacher suspicion applies to children without a diagnosis; some cases were derived from parent-vs-teacher reports (paper's methods). Verify the exact questionnaire wording.
- **Statistical context to carry into the chart/caption:** about 80-130 children per birth month, so single-month values are noisy. The paper reports teacher suspicion OR 1.11 per month away from October (95% CI 1.06-1.16), and OR 3.03 (1.81-5.07) for September vs October. Parent suspicion was not significantly related to relative age. Diagnosis rose 16.5% (Oct) to 30.9% (Sep) (OR 1.05 per month, p=0.023); medication use was not statistically significant (p=0.058). These are associations from a single regional study.
- **Interpretation limits:** shows teacher perceptions vary with relative age; does not show that any individual diagnosis is wrong.
- Layton et al. numbers (brief) remain unchecked by me.
- **Rebuild:** D3 scatter/line by birth month, using the original Flourish design once the export arrives; show n per month if possible. Decide on correction display with Hannah.

### Other charts (slope charts, pictograms, cards)
- Intro slope charts (26483414/26483271): ADHD children 6%, PTSD adults 2%, bipolar adults 1.x%, autism children 0.67%, Tourette, then "Medical illness rates" (51%, 45.4%, 41.9%) 1999–2000 vs 2021–2022 are **UNRESOLVED**: sources unknown and no local data. Mixed child/adult measures are a methodological concern. May be cut.
- Pictograms/cards: probably Lyme and prediabetes. Lyme ones are to be removed. Source verification postponed unless kept.

## 4. Discrepancies and concerns summary
1. `Children_ADHD_Trends_Source.csv` is the Québec teacher-perception data (not a trends series); September row wrong in both series; column label misleading.
2. Time-series data for VIS-01/02 are missing locally.
3. Extra unexplained values in `points.csv`.
4. Page text on DSM-5 changes conflicts with the cited criteria table.
5. Age range and start year inconsistencies for the CDC series.
6. State differences may not be statistically significant (CDC); the original text reads variation as interpretable.
7. Mixing NHIS/NSCH in one series.
8. Layton et al. is supplementary, not the original relative-age source.

## 5. Proposed updates (need approval; originals remain untouched)
- Extend VIS-01 to 2024 as a separate "updated" dataset.
- Visually separate NHIS vs NSCH.
- Correct DSM wording.
- Add significance and context caveats to the map.
- Correct the September row and relabel the two series (separate corrected file).
- Layton et al. is supplementary research, never merged with the Québec data.

## 6. Recommended reconstruction
| Chart | Approach |
|---|---|
| VIS-01/02 | D3 area chart, SVG, annotation layer |
| VIS-03 | D3 + TopoJSON from Census, two periods toggle |
| VIS-04 | D3 by birth month (Oct-Sep), original design, corrected Sep row |

## 7. Questions for Hannah
1. (Resolved) `Children_ADHD_Trends_Source.csv` = Québec study; confirm the September error is yours/Flourish's (check export).
2. (Mostly resolved) `points.csv` blocks; still verify vs CDC tables.
3. Can you send exports/links for all Flourish charts (area/rates chart, map, scatter, slope charts)?
4. Lighter segment of the rate chart: **meaning unresolved**; do not assume DSM-5 (2013) or survey transition (series overlap from 2016). Read the Flourish config and the year where the colour changes first.
5. (Resolved) Layton et al. = supplementary only.

## Addendum (2026-11-27): what the original rates chart actually showed
The four 2833x2160 chart images in `originals/` (`-Xx9fFC1Bg`, `OOQRAriTOw`, `td__N8-0oW`, `OzkyWRBW_J`) are layers of the original Vev rates visual: an orange area chart "ADHD Diagnosis Rates in Children are Increasing" (y axis 0-12%, x axis 1992-2024, parent-reported ages 3-17), plus separate annotation layers: a 1994 "DSM-IV diagnostic criteria" card and a 2013 "DSM-V diagnostic criteria" card. The original area has year-by-year wiggles (so it came from an annual series I do not have) and two lighter segments: a flat one from 1992 to ~1996 (at about 5.6%) and one from ~2017 to the end, with a dotted extension to 2022. The right-hand lighter segment begins around 2016-2017, which is when the NHIS and NSCH series overlap, but the meaning of either segment is still unconfirmed. The original cards read: DSM-IV: "6 or more inattention or hyperactivity symptoms; symptoms must appear before age 7; evidence of impairment in at least 2 settings". DSM-V: "Only 5 symptoms required if > 17 years old; symptoms must appear before age 12; evidence of symptoms in at least 2 settings". The site now recreates these as small criteria cards on the chart with wording matched to the NCBI comparison table in the brief (six symptoms under 17, five at 17+; "several symptoms in two or more settings").
