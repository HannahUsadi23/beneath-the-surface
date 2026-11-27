# SOURCES.md

Verification status: **UNVERIFIED** unless stated. I have not yet opened the primary sources; nothing below is confirmed. Statuses: ✅ verified · ⚠️ needs check · ❌ remove · ❓ source unknown.

| # | Claim (original) | Cited source | Concern | Status |
|---|---|---|---|---|
| 1 | Psychological diagnoses rose over two decades (slope chart: ADHD children, PTSD, bipolar, autism, Tourette) | Flourish chart; source not visible in text | Mixes child and adult prevalence measures; diagnosis vs. prevalence; no citation on page | ❓ |
| 2 | "Medical Illness Rates Are Also Increasing" 1999-2000 vs 2021-2022 (values 51%, 45.4%, 41.9% …) | not cited on page | Self-reported vs measured? Which conditions? | ❓ |
| 3 | ADHD diagnosis 5.5% (1997) → 11.4% (2022), ~7.1M children aged 4–17 | CDC "ADHD Throughout the Years" | Chart alt text says "since 1992" and "ages 3–17 / parent-reported"; text says 4–17. Age range and endpoints inconsistent. Check newer CDC data (2023+) | ⚠️ |
| 4 | DSM-IV → DSM-5: fewer symptoms (for 17+), onset 7→12, multiple settings | APA DSM-5 (uncited) | Text says "fewer symptoms were required"; DSM-5 reduced the symptom count only for adults/ages 17+. Setting requirement changed wording ("several symptoms in each of two settings" remained). "No longer needed to appear consistently across multiple settings" is likely **inaccurate**. | ⚠️ must correct |
| 5 | "A noticeable jump aligns with DSM-IV → DSM-5" | CDC chart | Alignment ≠ causation; rise predates 2013 | ⚠️ |
| 6 | "Some states diagnose at nearly double the rate": Louisiana, Rhode Island, South Carolina, Maine | Flourish map; source ❓ (probably NSCH/CDC) | Verify state figures, year, whether high or low; Rhode Island & Maine in the same list as Louisiana/SC needs explanation; variation ≠ error | ⚠️ |
| 7 | Younger children in a classroom are diagnosed more often (relative age) | Flourish scatter; source ❓ | Known literature (e.g. Elder 2010 J Health Econ; Layton et al. 2018 NEJM; Furzer et al. 2022 Lancet Psychiatry meta-analysis?): **do not cite until I retrieve and read them**. Need effect sizes; reasons (maturity vs. teacher perception); doesn't prove wrongful diagnosis | ⚠️ priority |
| 8 | "Younger children are naturally more active, more distractible…" | none | Needs source | ❓ |
| 9 | Nickel et al., JAMA Netw Open 2025: ~1,000 social media posts on medical tests mostly emphasized benefits | cited | Verify details; about medical *tests*, not psychiatric diagnosis | ⚠️ |
| 10 | O'Sullivan: "illness identity" and prediabetes (96M adults, nearly half) | "O'Sullivan" no full citation | Full reference missing; CDC says ~97.6M adults with prediabetes (2021); verify; section likely removed | ❓ |
| 11 | Lyme: 89,000 reported (2023) vs ~500,000 treated; Yale study (60%, 82% vs 25%, 61% adverse effects) | not fully cited | Section to be **removed**; no need to verify unless kept | ❌ |

## Per-visualization provenance (updated 2026-11-26; details in VISUALIZATION_AUDIT.md)
Statuses here use: CONFIRMED / PARTIALLY VERIFIED / CANDIDATE / UNRESOLVED. Rows above using ⚠️/❓ remain "not yet checked".

| ID | Title | Flourish | Local file | Source URL(s) | Status |
|---|---|---|---|---|---|
| VIS-01 | ADHD diagnosis rates in children are increasing | not yet identified (area chart; ID unknown) | **none** | CDC stacks 156773 DS1 PDF; cdc.gov/adhd/data/trends-in-adhd-US-children.html; original cited `adhd-throughout-the-years.html` | Source: CANDIDATE. Data: UNRESOLVED |
| VIS-02 | Rates + DSM-IV/DSM-5 annotations | same as VIS-01 | none | NCBI NBK519704 table ch3.t21 | PARTIALLY VERIFIED (criteria source identified; I haven't opened table; original wording conflicts with it) |
| VIS-03 | "Percent of U.S. children (aged 3–17 years) diagnosed with ADHD" (map) | 25468751 (map, confirmed; data matches local CSVs exactly; chart cites only Census boundaries + summitpost.org, no CDC) | `DataViz/ADHD_Children_Map_Data_Source/regions.csv`, `points.csv` (+ identical `.zip`); copies in `data/original/adhd-map-*.csv` | cdc.gov/adhd/data/state-territory-data.html (NSCH, HRSA); Danielson et al., J Atten Disord 2022;26(13):1685-97 | PARTIALLY VERIFIED: data recovered and internally consistent; not yet matched to CDC values; `points.csv` = 4 blocks (ever/current × 2 periods) per Hannah; block structure confirmed by me, labels and values not yet matched to CDC tables |
| VIS-04 | Relative age, teacher perceptions | 25475988 (pictogram, confirmed): "Younger Students Are More Likely to Be Identified for ADHD"; chart has no source attribution; Sept row error is present in the published chart | `DataViz/Children_ADHD_Trends_Source.csv`; copy `data/original/Children_ADHD_Trends_Source.csv` | Relative Age Effect in ADHD at Various Stages of the Medicalization Process (2022), PMC9221667, PMID 35740826 (Québec, 1,294 children). Layton et al. 2018 = supplementary only | Source: CONFIRMED. Values: PARTIALLY VERIFIED (Oct-Aug rows match paper; Sep row wrong, 27.5/27.3 vs 28.6/22.2). Labels need correcting |
| VIS-05 | Intro slope charts: "Psychological Illness Rates are Increasing" / "Medical Illness Rates Are Also Increasing" | 26483271 / 26483414 | embed data in `data/original/flourish/` (no local CSV) | per-row sources in chart metadata: CDC NSCH, ADDM, NCS-R, NIMH, NHANES, FastStats, CKD/MCC reports (none matched yet) | CANDIDATE. Mixed measures/populations; see audit |
| VIS-07 | "Overdiagnosis is Shaped By Multiple Factors" (cards) | 26851882 | embed JSON in `data/original/flourish/` | none (editorial text) | Editorial; unsourced |
| VIS-06 | Lyme charts (25846977, 26547096, 26255281, 26546797, 26546895) | n/a | n/a | Annals of Internal Medicine 1998 Lyme study | **EXCLUDED by Hannah (Lyme removed)** |

Notes: the CDC state page says estimates come from parent-reported provider diagnosis (NSCH) and "differences between states may not necessarily be statistically significant". The CDC trends page counts "ever" diagnosis only. I could not read chart values from either page; the reference values in the brief are unverified by me. Layton et al. is supplementary; its numbers (85.1 vs 63.6 per 10,000, n=36,319/35,353) are from the brief and not yet checked against the paper. Nickel et al. 2025 and O'Sullivan 2025 are still unchecked leads.

## Reporting opportunities
- Interview a child/adolescent psychiatrist or pediatrician about assessment practice and relative-age effects.
- Interview a researcher on relative-age ADHD studies; ask what the evidence cannot say.
- Include voices of adults/parents for whom diagnosis helped (access, accommodation); underdiagnosis (e.g. girls, adult ADHD) data.
- Verify socioeconomic and policy factors behind state variation (Medicaid, school accountability).

## Datasets needed
CDC ADHD time series (and survey definition); NSCH state estimates; relative-age study data; Flourish exports from Hannah's account.

## Note (2026-11-27)
Québec study (PMC9221667): table of outcomes by birth month re-checked against the rendered chart for both teacher series (exact match, September corrected). The paper text I retrieved reports a statistical test for teacher suspicion (OR 1.11 per month; September vs October OR 3.03) but I found none for the medication-benefit measure, so the page describes that series by its table values only.
