# PROGRESS.md

## Conclusion layout (2026-12-23)
- The closing text and queue drawing now sit in a centered block with wider side margins and a wider text column, instead of running from the left edge. Text and art unchanged.

## Québec chart to reflection transition (2026-12-23)
- New callout wording from Hannah; it absorbs the separate "can't say whether any child was correctly or incorrectly diagnosed" line, which is removed.
- The two handwritten paragraphs have new wording and sit in one block with a small gap, below a larger space after the chart. Chart and data unchanged.

## State map narrative: Norwegian study (2026-12-23)
- Replaced the map text with Hannah's new wording, linking Widding-Havneraas et al. (2023), and added the study to the source list. The CDC significance note is in the map's source line.
- Moved the lowest-state (California) label below the state so it no longer runs off the left edge on narrow screens.
- The first two paragraphs sit beside the map; the Norwegian study runs below in the same centered column used under the rates chart, so the text no longer outruns the map.
- **Verified:** 2020-2023 "ever diagnosed" on the CDC state page: MS 16.8, LA 16.4, AL 15.1, SC 15.1, CA 6.1 (2.5 to 2.8 times California). Norwegian study: n = 39,850, symptoms reported by mothers at age 8, diagnoses ages 0-18, 2011-2016.

## Ripple edge blending (2026-12-13)
- Added a soft horizontal alpha fade to the animated surface canvas, blending displaced edges back into the unchanged painting so the wave no longer ends in abrupt vertical cutoffs.
- **Check:** production build and live chart/scene preview.

## Rates chart series-break marker (2026-12-13)
- Shortened the 2019 dotted marker so it begins well below the DSM-5 criteria card; matched its rust accent to the nearby “2019 NHIS redesign / Series break” note instead of explaining the line in extra text.
- Kept the label offset and smaller point markers from the preceding chart pass.
- **Check:** `npm run build`.

## Fall cards: vertical stagger (2026-11-28, third round)
The six ADHD cards' resting positions were solved with a small optimizer (rotated bounding boxes) instead of placed by eye. At the end of the scene they now sit at six different heights in a loose zigzag (top 0 to ~60% of the screen), with sizes growing in arrival order (22 to 48% of screen height) and tilts from -31 to +36 degrees. Measured in the browser at the final scroll position: overlap between ADHD cards is 0% at 1440 and 1280 wide (it was visibly overlapping before) and none touches the paragraph; at 390 wide the cards are smaller (0.56x) and overlap is 6% of the screen. Trade-off: the last card is smaller than in the previous round (48 vs 66% of screen height) so the six can sit apart. Arrival order and timing are unchanged.

## Fall cards + subtitle (2026-11-28, second round)
- Text stays on the **right** (my earlier move to the left was a misreading); cards are still centred on their positions and sit around the figure.
- ADHD cards now arrive **one at a time** (entering at roughly 46%, 55%, 64%, 73%, 82% and 91% of the scene) with varied sizes (24-66% of screen height) and tilts (-31 to +36 degrees); five mixed-diagnosis cards come first and are smaller. The last, largest ADHD card rises over the figure as the scene ends.
- **Subtitle** is now "An exploration of how context shapes the way we recognize ADHD in children" (PROPOSED wording; changes the earlier "How context shapes the way we recognize ADHD"). The page description meta tag matches.
- Phone widths: cards sit around and over the figure; the paragraph fades in on a clear band at the top. Not checked: tablet widths.

## Ripple made visible (2026-12-01, follow-up)
Hannah could not see the ripple. Cause: my first filter displaced the painting by about 12 units with a high-frequency map, and I had only checked that the filter was running, not how far the picture actually moved. Measured on screen, the surface shifted by 0-1 pixel, below what the eye notices. Fixes: displacement raised to 30 with a lower-frequency, slowly sliding noise field so swells travel across the surface (instead of flickering in place); and the filter region now covers the full image, because a first stronger attempt (scale 46) cut a hard vertical edge across the surface. Measured now: about 5% of pixels in the surface region change by more than 20 grey levels between two moments a few seconds apart, the rings and edge of the whirlpool visibly shift and bend side by side, no hard edges, the area below the surface stays still, 60 fps on desktop and 58 fps on a 4x-throttled phone-class CPU, working in Chrome and WebKit. It is a gentle, slow effect on purpose; if you want it stronger, change `scale="30"` in `src/lib/ripple.js` (try 45) or faster, the `t * 14` and `0.55` terms in the same file.

## Hero cut-off, water ripple, mobile paragraph (2026-12-01, late)
**1. Hero cut-off while scrolling (fixed).** Cause: the hero section clipped everything outside its box (`overflow: hidden`), but the diver drawing is taller than the hero (126px at 1440x900) and drifts further down as you scroll (parallax), so the bottom of the drawing, including the shell, was sliced off by a hard line. Fixed by removing the clipping from the hero (the page already clips sideways). Verified: at four scroll positions and three desktop sizes the drawing now extends 101-222px below the hero box with no cut; on a phone the whole drawing already fits. I viewed the same scroll position as your screenshot and the shell is whole, with its glow.
**2. Water ripple (added).** The top of the falling-scene watercolour (the painted water surface) now ripples. The painting is not redrawn or altered: a single SVG displacement filter warps a masked copy of it (top ~28% only), with the noise frequency drifting slowly so the surface breathes. First attempts sliced the picture into strips; they showed faint horizontal scanlines even at 125 strips, so I replaced them with the filter, which has no seams (checked at 2x zoom). Everything below the surface stays still. It runs only while the scene is on screen (paused and switched off otherwise), is off for reduced-motion users, and costs little: 60 fps on desktop and about 57 fps on a 4x-throttled phone-class CPU. It works in Chrome and in WebKit (Safari's engine). Tunable in `src/lib/ripple.js` (displacement `scale`, `baseFrequency`).
**3. Mobile paragraph disappearing (fixed).** Cause: on phones the paragraph lived inside the pinned stage. A pinned stage only stays pinned for the middle of the scene; when it ends it scrolls away with its content, taking the paragraph with it while the scene still filled the screen. I could not reproduce it in Chrome's phone emulation (everything looked fine there); it did reproduce in WebKit (iPhone 14 emulation): the second paragraph left the screen about 600px before the scene ended. Fix: on narrow screens the paragraph is now a sticky element attached to the whole scene instead of the stage (`.fall__pin`), so it stays on screen for the entire scene and comes back when scrolling up. Re-scanned in WebKit at 39 scroll positions through the entry, pin and exit: the paragraph was visible with real ink at every position while the scene was on screen. Desktop is unchanged (its paragraph is still inside the stage). Reduced motion keeps the original static layout.
**Checks:** no console errors; no horizontal overflow at 1440 and 390 wide; all text keys resolve; ADHD cards still 0% overlap at 1440 and 1280; both Québec series still match the paper; shaft, colour descent (largest step 19 per 80px) and ending timing unchanged.
**Not verified:** real iPhone hardware (I used WebKit emulation, which is the same engine but not the same device); the ripple has not been tuned by eye at real speed, only measured, so please tell me if it should be stronger, slower or subtler.

## Shell light, handwriting, ending spacing (2026-12-01, later)
- **Lily-pad shell:** width reduced from 21% to 15% of the illustration (now smaller than the lower figure). The light landing on it is clearer: the painted ray is stronger (opacity 0.5 to 0.85), runs down to the shell, and the shell sits in a soft golden pool with a warm edge glow. Same original shell artwork; nothing redrawn.
- **Handwriting:** the italic serif is replaced by **Caveat** (`@fontsource-variable/caveat`, `--font-hand` in `tokens.css`) for the narrator's inner voice only: the three thought bubbles, the question after the vines ("What decides whether a child's behavior…"), the personal reflection after the Québec chart, the italic last paragraph of the return-to-the-story section, and both ending lines. I compared Caveat, Kalam, Covered By Your Grace, Reenie Beanie, Gaegu, Nanum Pen Script and Shadows Into Light Two with the real sentences and picked Caveat as the most natural pen hand. The italic serif remains for editorial voice: the hero subtitle, chart kickers ("How has the way medicine recognizes ADHD…"), the classroom transition and the "I wonder how much our expectations…" line. Say if you want handwriting extended or narrowed.
- **Bubble fit re-checked** after the font change (text corners all inside the cloud, ellipse value 0.67-0.68 of 1.0) at 1440, 1280, 1100 and 390 wide.
- **Ending spacing:** the hand drawing was ~26px above the text; it is now 96-132px on desktop sizes (measured at 1440x900, 1280x720 and 1100x800) and 233px on phones. The drawing is capped by viewport height (112svh wide) and sits slightly higher, and the text block is wider (46rem) so the longer handwritten sentence fits on 3 lines instead of 4.
- **Not changed:** the conclusion text column sits about 32px from the queue drawing's box on desktop (the drawing's own margin makes it look looser); I left it alone since you pointed at the ending.

## Continuous underwater environment (2026-12-01)
**1. Page colour descent.** `src/lib/underwater.js` sets the page background from scroll position (never time), so it reverses when scrolling up. Path: paper tan through the phone scene; begins easing to blue as the fall starts; deepens through the fall; deepest through the lit-figure and lily-pad scenes; eases back to tan by the start of the rates chart, so the data investigation and the ending shell reveal sit on tan (the reveal animation has a baked-in tan background, see ASSET_INVENTORY.md). Colours: `--water-mid #adc9cf` and `--water-deep #76a0b6`, derived from blues sampled from the water-column and lily-pad watercolours (median ~rgb(92,154,173) and rgb(53,130,171)) and softened toward the paper so they stay muted; the paper grain overlay stays on throughout. Measured: largest colour change is 19 (of 255) per 80px of scroll (no abrupt steps); ink on the deepest blue has a contrast ratio of 5.45:1 (passes AA). The text halo follows the current background colour. Fall-scene paragraph text switched from grey to full ink so it stays readable on blue.
**2. Shared shaft of light.** I traced the painted beams in the two illustrations: both lean down-left at ~14-16 degrees, 3-12% of the image wide. A single painted ray cropped from `light-beam.webp` is laid between the end of the falling scene and the top of the lit-figure illustration, sized to the average of the two beams, overshooting each end so its soft fade overlaps the originals, with soft side and end fades, and re-laid out on resize (verified: changes on resize and returns exactly when resized back). A scan of the junction screenshot found warm light on every pixel row with no gaps at 1440 wide. Whitespace between the two illustrations was reduced (the recognition scene's top padding removed). Phones: beam slants more steeply because the falling beam sits left of centre there. Reduced-motion mode shows no shaft (the scenes are static stacks there).
**3. Shell in the lily-pad scene.** Added the original glowing shell (`gTtJlRJqI2`, no new art) just beneath the lower figure, about the same width as that figure, with a faint extension of the painted ray running down to it. Composition extended downward by about 9% of the illustration height (CSS padding) so the shell has room; checked it clears its section by 94-114px at 1440, 1280 and 390 wide. The blue watercolour background and all original elements are unchanged.
**4. Sizes.** Display scale raised from 1.12 to 1.25 (about +12% over last pass, +25% over the original layout) for the falling figure and cards, the lit figure and the lily pads; the phone scene is held at 1.2 so the thought bubble clears the card strip (card strip made slightly shorter); the classroom drawing grew (column ratio 1.35:1, max height 86svh), the ending hand grew (up to 1080px wide). The ADHD cards were re-checked after the change: 0% overlap at 1440 and 1280, ~6% on phones, and none touches the paragraph. No illustration is cropped or stretched.
**5. Ending.** New last line (see NARRATIVE.md section 9). Timing is unchanged: the crab and the line arrive together at 40% of the scene, the scene holds on the final frame for ~40% more of its length, and only then does the portfolio link appear, followed by sources.
**Checks run:** no console errors; no horizontal overflow at 1440, 1280 and 390 wide; all text keys resolve; resize and reduced-motion tested; Québec chart values untouched.
**Not done / for review:** the shell-opening frames can't sit on blue without a transparent re-export; tablet widths not checked; the returned-to-tan transition happens across the lily-pad scene, so the first lines of the rates section are on a half-blue background for a moment (kept intentional); rates chart still uses the brief's reference points; the Layton et al. proposal still awaits your decision; the full story was reviewed as screenshots and numerical measurements at three viewport sizes, but I have not watched it at real scroll speed on a physical device.

## Last ADHD card speed fix (2026-12-01)
The final ADHD card was timed to arrive at 91% of the scene but still had to travel the whole screen, so it moved about 4.3x faster than the page scroll. All six ADHD cards were retimed to arrive at 36%, 40%, 45%, 50%, 55% and 60% of the scene (still one at a time, still growing), giving speeds of 0.33x to 0.98x of scroll speed. Measured in the browser: the fastest card now moves 46px per 2% of scroll (exact scroll speed is 43px), versus 17-33px for the others. Final resting positions are unchanged (0% overlap at 1440 and 1280 wide). The cards now all rest from 60% onward, so the end of the scene holds still for about 40% of its length.

## Central-metaphor pass (2026-12-01)
**Text (all Hannah's wording; see NARRATIVE.md section 8):** new subtitle; the "meaning" block rewritten and split across the fall scene (comfort, then doubt) and the lily-pad scene (interest, ADHD, question); a personal reflection after the Québec caveats; new return-to-the-story paragraphs; new two-sentence ending. Shell and crab are never named or explained. Old closing lines removed (please confirm, since "A diagnosis can tell us something real about a child…" was previously a keep-exactly line).
**Ending:** the coda is ~520vh (was 260vh). The first sentence is up while the hand and shell appear; the last sentence arrives at 40% scroll, the same scroll position at which the crab first appears (frame 5 of 11, measured by red-pixel count); the scene then holds on the final frame for about 2 screens with no other elements. Portfolio link and sources come only after that, in their own quiet section. Reduced motion shows the last frame and both lines.
**Illustrations ~12% larger** (`--ill: 1.12` in `tokens.css`, applied to the phone scene, falling figure and cards, lit figure, vines, plus the hero diver at 114% of the viewport, classroom drawing, queue and coda hand), preserving aspect ratios and without cropping artwork. Where size would have collided, I adjusted layout instead: the ADHD cards were re-solved so they do not overlap (0% overlap measured at 1440 and 1280 wide; about 6% at 390 wide on phones), the phone-scene bubble clears the card strip, the conclusion column was rebalanced around the larger queue drawing, and the mobile hero now shows the whole diver, beam and shell.
**Lily-pad background:** the original blue watercolour (a separate layer in `originals/`) is now composited under the vines layer; no recolouring or reconstruction. See ASSET_INVENTORY.md.
**Bug found and fixed:** on phones the first fall-scene paragraph was invisible, because it sat inside the layer that fades the artwork out. It now sits outside it (checked at 390 and 1440 wide).
**Checks run:** no console errors; no horizontal overflow at 1440, 1280 and 390 wide; all text keys resolve; Québec chart values re-verified (suspicion and medication-benefit series both match the paper); map hover works; reduced-motion mode shows all text.
**Not done / for your review:** tablet widths not checked; mobile ADHD-card overlap of about 6% remains; rates chart still uses the brief's reference points; the Layton et al. proposal is still waiting for your decision.

## Fall-scene cards (2026-11-28)
Cards are now centred on their position (they were anchored by their left edge, which pushed the ADHD card left) and ordered as a sequence: five small mixed-diagnosis cards (18-30% of screen height) arrive first, then five ADHD cards that grow from 36% to 62% and come to rest on screen around the falling figure as the scene ends. The paragraph moved to the left so the centre is free. Cards still pass behind her. Checked at 1440 and 390 wide.

## Narrative-structure pass (2026-11-27)
**Thread:** interpretation, not causation. Subtitle is now "How context shapes the way we recognize ADHD". The personal opening and phone/fall/lit-figure scenes are unchanged.
**Transition into research** (Hannah's wording, lightly refined to avoid repeating "wonder"): "What interested me was how differently I had begun to see myself." / "I wanted to understand what shapes the way we interpret symptoms, beyond our own perceptions. So I started looking into childhood ADHD, where concerns about a child's behavior often come from the adults around them." / "What decides whether a child's behavior is seen as part of growing up or as a symptom of a disorder?" The earlier "most ADHD research focused on children, since that is when the diagnosis is often first made" sentence is gone (it was an unverified claim).
**Progressively narrowing investigation, with weight shifted to the classroom**
1. *Changing definitions* (background, light): kicker "How has the way medicine recognizes ADHD changed over time?"; compact chart; the DSM-IV and DSM-5 criteria now sit on the chart as small cream cards at 1994 and 2013 (recreating the original design, wording corrected); two short paragraphs; "A rising rate on its own doesn't show that any of it is overdiagnosis."
2. *Across communities* (concise): kicker is the shared-criteria line; compact map; "Written criteria are only one part of the diagnostic process..." plus access, demographics and the CDC significance note, merged into two paragraphs. The old "geography wasn't the only pattern" line is replaced by the classroom transition.
3. *The classroom* (centerpiece): the transition line, then a sticky scroll sequence of ~340vh with the classroom drawing and three beats: the two children; the school-entry cutoff (new birth-month strip, October to September, using the same colour ramp as the chart, with the Oct 1 cutoff marked); "a year can make a considerable difference". The Québec chart follows as the evidence, introduced by "So what do teachers notice?", with a clearly visible note that these are teachers' impressions, not diagnoses, and that "would benefit from medication" is an opinion, not evidence about treatment. The two series keep distinct colours and a live "Showing:" line. Values re-verified against the paper's table (both series match).
**Conclusion:** the reflection now follows from the classroom ("What I hadn't expected to find was how much interpretation depends on who is looking, and what they are comparing us with.") and ends on your line, kept exactly: "A diagnosis can tell us something real about a child. It can also tell us something about the room that child is sitting in."
**Visual continuity:** soft watercolour washes (blue, ochre, teal, rose) bleed in behind each research section, a faint paper grain sits over the whole page, chart colours come from the artwork, and the classroom drawing and the kid pictogram now appear in both the story and the data. The classroom and map sections were not given decorative art.
**Proposal awaiting your decision (nothing implemented):** Layton et al. as a short callout after the Québec chart; full evaluation in NARRATIVE.md section 7. I read its abstract only and confirmed the numbers in your brief (85.1 vs 63.6 per 10,000; 309/36,319 vs 225/35,353; no significant gap in states without a cutoff).
**Still open:** rates chart still uses reference points (original annual series not recovered; see the addendum in VISUALIZATION_AUDIT.md about the lighter segments); "roughly doubled" and the 5.5%/11.4% figures, DSM-5 card wording and the state comparison remain marked VERIFY; mobile charts still scroll sideways; tablet widths not checked.

## Pass 9 (2026-11-27)
- **Closing line** replaced (PROPOSED, Hannah to edit): "A diagnosis can tell us something real about a child. It can also tell us something about the room that child is sitting in." It now lands after the shell animation, not in the middle of the conclusion text.
- **Transition into childhood ADHD** (PROPOSED): after "As I began reading about it, I found that the question of who receives a diagnosis was more complicated than I had imagined." comes "Most ADHD research I found focused on children, since that is when the diagnosis is often first made. So I started there: how common is a childhood ADHD diagnosis, and has that changed?" [VERIFY the "often first made in childhood" claim against CDC before publishing.]
- **Falling cards** are bigger (36-52% of screen height) and spread across the left and centre-right (6%-58% of width); the one that crossed the text moved; text column narrower. On phones the artwork fades out under the text.
- **Map hover card** (desktop hover, keyboard focus, phone tap): state name, ever-diagnosed % for both periods, rank among the 51 areas for each period, and the change in percentage points. Only the "ever diagnosed" measure is shown: the "currently has ADHD" values stay out until their labels are matched to the CDC tables.
- **Relative-age section:** the classroom illustration (cropped to the drawing) now introduces the example, beside the two-children text, with more space before the chart. It no longer appears at the end.
- **Ending:** your original shell video, found on Vev's public CDN, now plays as a scroll-scrubbed sequence: open hand with the shell, the crab emerges, then the closing line and the portfolio link appear. The earlier still shell and beam are gone. Reduced motion shows the final frame.
- Not re-checked: tablet widths; the first frame of the animation before scrolling into view on slow connections (11 small images load with the page).

## Editorial refinement pass (2026-11-27)
All wording from Hannah, applied in `content/story.js`:
- **Intro:** "Around this time, I noticed a shift… I began recognizing things about myself that I had never considered symptoms before." The feed line and card animation are unchanged.
- **Transition into ADHD:** "One of the conditions I encountered most frequently… ADHD." then "As I began reading about it, I found that the question of who receives a diagnosis was more complicated than I had imagined." The early birthday sentence and "I wanted to understand…" line are removed, so the birthday finding now pays off in the relative-age section.
- **Rates:** "How much of this rise reflects better recognition of ADHD, and how much reflects changes in how it is defined?"
- **Geography to relative age:** "But it wasn't just where a child was born that seemed to matter. It was when." (hook after the map; the two-children example follows).
- **Québec chart:** subtitle is now "Teachers' perceptions of ADHD and potential medication benefit, by birth month", with the study population and the school-entry cutoff as a smaller context line. The two measures now have distinct colours (ochre-to-rust for suspicion; teal-to-plum for medication benefit), colour-keyed tab dots, and a live "Showing: …" line.
- **Conclusion:** four-paragraph version (nights scrolling → name can bring relief → "what surprised me in my research…" → "Perhaps understanding what someone is going through also requires understanding the world they're living in."), split across the table illustration and the queue illustration.
**Verification of the Québec chart (PMC9221667):** re-read the paper's table of outcomes by birth month and compared it with what the chart actually renders, in code. Default view = teacher suspicion: 9.3, 17.1, 16.2, 17.7, 16.4, 23.5, 19.2, 17.6, 27.5, 26.0, 29.2, 28.6 (exact match). Switching to medication benefit: 7.0, 12.4, 13.4, 10.7, 16.1, 17.9, 17.3, 16.3, 27.3, 22.6, 29.0, 22.2 (exact match). The displayed values were not mixed up; the two series are close in value, so the labelling was the weak point (now fixed). No data changed.
**One wording change you did not ask for (please confirm):** the sentence "The researchers also found a relative-age effect in teachers' perceptions of whether children would benefit from ADHD medication" is not supported by anything I could find in the paper: the table gives percentages by month, but I found no statistical test for the medication-benefit measure (tests were reported for teacher suspicion, diagnosis, etc.). It now reads: "Teachers were also more likely to say the youngest children would benefit from ADHD medication: about 7% of children born in October, compared with about 22% of those born in September." (the two table values, no significance claim). Revert if you have a source.
**Still marked VERIFY:** 5.5% (1997) and 11.4% (2022) CDC figures and the age range; DSM-5 wording; the state comparison.

## Pass 8 (2026-11-27)
- **Conclusion spacing:** the queue illustration had ~30% empty margin above it and ~20% below (content spans y 428-1167 of 1500); it is now cropped to its drawing in `scripts/optimize-images.mjs` (original untouched) and vertically centered against the text.
- **Hero:** removed the extra spiral shell; only the shell lit by the light beam (part of the diver illustration) remains.
- **Shell metaphor returns at the end:** a short coda after the conclusion shows the glowing shell (`gTtJlRJqI2`) under a faint light beam, no text, to echo the opening. [PROPOSED: Hannah to confirm this is the right payoff image and size.]
- **Phone scene:** "2:38 a.m." removed; the thought bubble now reads "Maybe I have some of these?" (ties to the tiles); beats reduced to two (feed line + cards, then bubble); scene shortened (300vh to 230vh). Bubble text enlarged and checked inside the cloud at 1440, 1280 and 390 wide.
- **Fall scene text:** smaller (16-18px), grey, narrower, so it competes less with the moving cards.
- Not re-checked: mobile layout of the coda.

## Narrative rewrite + shell change (2026-11-26)
- **Hannah's new full narrative** is now the page text (`content/story.js`): new subtitle "What childhood ADHD diagnoses reveal about the role of context in medicine"; opening (3 paragraphs incl. "Despite keeping myself busy, I felt increasingly disconnected from my own life."); phone scene ("2:38 a.m." → feed line with the card strip lighting up → "I just wish I knew what was wrong with me." bubble); lit-figure scene with the ADHD identification line and "This explains so much." bubble; fall scene with the "something comforting… feel sicker than I was" paragraph; vines scene with "I wanted to understand…" and the birthday finding; rates chart + criteria text; state map + "geography was not the only pattern"; relative-age scene with the "two children" lead-in, Québec study, medication line, wonder line and caveat; reflection scene (table art) and conclusion (queue art, final italic line, portfolio link). Removed: slope charts, "Rising rates…" closing claims, "Holding both…" lines, overdiagnosis generalizations.
- **Shells:** the glowing-shell descent scene is removed. The hero is back to the diver plus the single small shell at the end of the light beam, as in v0.1.
- **To verify (marked VERIFY in story.js):** the claim that teachers also showed a relative-age effect for "medication would benefit" (I saw the percentages by birth month in the paper's table, 7.0% Oct → 22.2% Sep, but did not confirm the paper reports it as statistically significant); DSM-5 wording; 5.5%/11.4% CDC figures and age range; state comparison; "one has just turned six, the other nearly seven" is hypothetical, while the study covers kindergarten to grade 6 children in Québec.
- Checked at 1440×900: all text keys resolve, no console errors, no horizontal overflow. Not re-checked on mobile after this rewrite.

## Cleanup pass 7 (2026-11-26)
- **Narrowed the closing claims to the ADHD case study** (Hannah: too broad). Patterns: "None of this shows that any child's ADHD diagnosis is wrong, and it can't say how many children are over- or underdiagnosed." / "What it suggests is that an ADHD diagnosis depends partly on context: where a child lives, and how old they are compared with their classmates." Conclusion: "I know how comforting it can be to have a name for what you're feeling." / "How do we take people's struggles seriously while still asking how diagnoses are made?" / "None of this takes anything away from the children who benefit from an ADHD diagnosis. It only suggests that context is part of the story." / "Holding both, care for the person and honesty about what we don't know, feels like a good place to start." [PROPOSED wording; Hannah to edit]. Removed "overdiagnosis / shared uncertainty" generalizations.
- **Phone scene text** is larger (22-30px) and sits directly above the girl's head, overlapping the empty upper-left of her artwork; on phones it sits below the card strip without overlap. Fall-scene text enlarged.
- **Subtitle** no longer wraps a single orphan word ("born"): balanced wrapping and a narrower measure.
- **Removed the large glowing shell** (metaphor not formed yet); the descent scene now shows only the small green shells, with one shell near the centre catching the light. `shell-figure` art is no longer used.
- **Removed the fall scene's thought bubble** and its text entirely.
- **Bubble text fit:** text boxes now match the cloud shape (and mirror for flipped bubbles); checked numerically at 1440, 1280 and 390 wide: all text corners fall inside the cloud, no overflow.
- Unresolved: closing wording; whether the descent scene still feels right without the big shell; "This explains so much." is the only text left in the recognition bubble.

## Cleanup pass 6 (2026-11-26)
**Found in the original Vev data (`index.html` in the zip):** the opening is a scroll-driven sequence of nine copies of the green shell (`gT6KnDwulY`), the diver (`kGCdLvrNhX`), then four copies of the large glowing shell (`gTtJlRJqI2`), each bouncing in as it becomes visible. The "pathological condition" visual is the figure lit by a beam of light (`QK4MoViFk5`) followed by a plain thought bubble (`nKhgohbFmD`) holding "This explains so much. / I have a pathological condition."
**Added**
- **Descent scene** after the hero (sticky, ~260vh): the yellow beam, nine small shells settling one by one (scroll-linked, with a glow) around the large glowing shell. No text. Reduced motion shows everything at once.
- **Recognition scene** before the ADHD text: the lit figure with a thought bubble attached to her head, text beside her. Bubble text is a softened replacement for "I have a pathological condition" and uses only your intro's own idea ("having a name for the things I struggled with"): "This explains so much. Maybe there's a name for what I've been feeling." [PROPOSED wording, please edit].
**Fixed**
- Phone scene: text and girl now sit in one centered row with a ~4vw gap (was a very wide gap with the girl pinned right); text stays directly under the card strip.
- Fall scene: cards are now spread on both sides of the figure (7 cards, left, behind, and right) instead of all on the left; text stays upper right.
- Wording: restored your original "This got me interested in how we arrive at medical diagnoses in the first place. In my reading, I came across a curious finding about childhood ADHD." (my rewrite had said "curious" twice).
**Unresolved / needs input:** mobile fall-scene text sits over the water at the top (legible but busy); the original used the large shell four times, I use it once; the shells' exact arrangement/animation in Vev is unknown (no layout coordinates recovered), so positions are my composition; the "pathological" bubble wording; vines/other unplaced art (`falling` Y-p_X1aUOA, `lilies-fire`, `crowd`, `queue` used; `lilies-strip`, `water-column` partly).

## Cleanup pass 5 (2026-11-26)
- Both thought bubbles repositioned from measured art coordinates (tail end of the bubble art vs. top of her head); the tail now ends just above her head in the phone scene (within ~15px) and the fall scene (~25px above the hair, moves with her rotation), at desktop and mobile.
- Phone-scene text moved up directly under the card strip (was far below); gap between "patterns" text and the conclusion cut from ~160px to ~54px.
- Yellow low-opacity light over the card strip (multiply overlay) and a warm tint/glow on the falling cards.
- "Check Out More Work" links to https://hannahusadi.com.
- Checked numerically only (screenshot-viewing quota exhausted): please eyeball the bubbles.

## Cleanup pass 4 (2026-11-26)
- **Bridge into ADHD:** the section after the fall now reads: "One of the most common diagnoses I saw, and the one I identified with most, was ADHD." → ADHD is legitimate / can change a life / online communities can help → "But it made me curious how we arrive at a diagnosis…" → the birthday line. [APPROVED fact from Hannah: she identified with ADHD content.]
- **Layout of that section:** one left-aligned text column with the vines illustration beside it at a larger size; the floating light-beam art was removed.
- **Slope charts removed** (per Hannah); the zoom-out section, its text and the slope chart code are gone (`src/charts/slope.js` deleted; the slope data files remain in `data/`).
- **Fall scene:** reading text moved from the bottom right to the upper right beside the figure, visible from the start of the scene; thought bubble re-positioned so its tail ends just above her head (checked numerically: tail end within ~8px of the head point at desktop and ~4px at mobile; I could not re-view screenshots, so please confirm by eye).
- **Subtitle (PROPOSED, needs your OK):** "What childhood ADHD diagnoses reveal about where, and when, a child is born".
- **Text tightened** in the rates, map, age, patterns sections without changing facts.
- No console errors, no horizontal overflow at 1440 or 390 wide.

## Cleanup pass 3 (2026-11-26)
**Narrative (approved text from Hannah):** phone scene now runs "Despite keeping myself busy with classes and internships, I felt increasingly disconnected from my own life." → "2:38 a.m." (+ thought bubble) → "And my feed seemed to have an explanation for everything." (card strip) → fall scene: "At first, it was comforting to recognize myself in these videos. But I began to wonder whether the internet was making me feel sicker than I was, and how many others might be experiencing the same thing." The old closing intro sentence ("…depends on the context in which we exist") and the "This explains so much" line were removed; the ADHD hand-off is the two lines "This got me interested in how we arrive at medical diagnoses…" and "Something as seemingly arbitrary as a child's birthday was associated with…" (no causal link to social media).
**Fixed:** fall-scene thought bubble moved to the left of the figure, flipped so its tail runs toward her head (also on mobile); feed cards redistributed to the left half at varied sizes and speeds so they pass beside the figure and clear the text, which now sits at the right; card text no longer collides with art. Type scale reset (hero title ≤80px, chapter headings ~30-44px, chart titles 26-32px, narrative 18-22px, chart subtitles ~16px, axis labels 12-14px, source notes ~12px); chart title/subtitle spacing tightened; sources list smaller.
**Checked:** full scroll at 1440×900 with no console errors and no near-empty screens; fall scene at 1440 and 390 wide. **Limitation:** my screenshot-viewing quota ran out partway through this pass, so the final full-page visual review of the chart sections and the mobile sweep were not re-inspected by eye after the type-scale change; please eyeball them.
**Unresolved / needs your input:** the phone-scene thought bubble is the right way round for her pose but the girl is in a different composition than the original recording (needs your check); subtitle and portfolio link placeholders; rates chart still uses reference values; pacing is still an estimate; factor cards unplaced; reduced-motion fall scene is a plain stack.

## Cleanup pass 2 (2026-11-26)
Checked every scene at 1440×900 and 390×844 (screenshot every ~0.7 viewport, no console errors).
**Fixed**
- **Hero:** the diver illustration was clipped top and bottom; the whole drawing is now visible (100svh tall) with the title overlapping its cloud.
- **Thought bubbles:** each bubble now shares a box with its speaker (girl on the bed, falling figure), so the tail stays attached at every screen size. The phone-scene bubble is mirrored so its tail points to her head. Text is sized from the bubble width (container units) and fits inside the cloud; the bubble no longer overlaps the card strip.
- **Stray edge on a card:** the "Find out what's really going on" falling card carried a strip of unrelated blue wash at its right edge; cropped in `scripts/optimize-images.mjs` (original untouched).
- **Images:** I looked at every image on the page: all come from `originals/` (or the downloaded Flourish card art, which is not on the page). I found no screenshot used as content. If you saw one, tell me where.
- **Chart titles:** "Parent-reported ADHD diagnoses in U.S. children have risen since 1997"; "ADHD diagnosis rates vary widely from state to state"; "Teachers suspect ADHD more often in the youngest children in a class"; "Reported rates of several psychological conditions have risen" / "So have rates of several chronic medical conditions" (each with "Each line counts something different…"). Rates chart now labels both surveys by full name on the chart, DSM markers sit at the bottom so they don't collide, and the y-axis reads "Share of children ever diagnosed (%)". Pictogram annotations read "← Oldest in class" / "Youngest in class →". Map labels moved off neighbouring states.
- **Layout:** chart text column smaller so charts lead; conclusion is now text left, whole queue illustration right (stacked on phones); mobile charts: only the rates, pictogram and slope charts scroll sideways, the map fits the screen.
- **Typography:** variable Newsreader (optical sizing for display headings) plus variable Source Sans 3.
**Unresolved / needs your input**
- Subtitle and portfolio link are still placeholders.
- Rates chart still uses the brief's reference points, not your Flourish series; lighter-segment meaning unknown.
- The fall scene's cards overlap the figure briefly as they pass; say if you want them kept clear of her.
- The sticky pacing (phone 300vh, fall 340vh) is still my estimate from the recording.
- Reduced-motion fall scene is a plain stack.
- Factor cards (Flourish art) are not placed anywhere; decide if they belong in the story.

## Visual refinement pass 1 (2026-11-26)
Reviewed the whole scroll at 1440×900 and 390×844 (headless Chrome, a screenshot every ~0.55 viewport) plus reduced-motion; no console errors. No artwork, claims or datasets were changed.
- **Type:** Newsreader (headings, narrative) and Source Sans 3 (charts, annotations, notes, controls). Main title is sentence case ("Beneath the surface"). Righteous / Roboto Mono removed.
- **Text:** all rectangular text backgrounds removed; narrative sits on the page with a soft paper halo, larger serif sizes, some lines italic for emphasis. Draft banner removed from the site (draft status lives in this file).
- **Hero:** diver enlarged and moved left so the light beam and cloud run into the title; second shell and extra beam removed; scroll cue is a thin line.
- **Phone scene:** girl scaled up and moved right; text bottom-left; card strip visible but dim from the start and brightens on the "feed" beat; thought bubble above her head; scene 420vh → 300vh.
- **Fall scene:** cards moved to x 34-78% so they no longer cross the bottom-left text; scene 340vh; figure and water larger.
- **Stray mark:** a small arc to the right of the girl-bed drawing (outside the drawing) is cropped by `scripts/optimize-images.mjs`; the original file is untouched.
- **Layout:** removed over-tall empty sections (patterns, conclusion, zoom padding); conclusion now reads text first, then the queue illustration.
- **Charts:** larger type, direct labels, DSM annotations, highest/lowest state callouts on the map, month-graded colour in the pictogram, palette taken from the artwork (ochre, rust, plum, rose, teal, blue). Methodology notes collapsed under "About this chart/study" and "What each line measures"; each chart keeps a data table. On phones, charts keep readable text and scroll sideways.
- **Closing:** the pill button became an editorial italic text link with an arrow.
- **Still open:** subtitle and portfolio link are placeholders; rates chart uses reference points (not the original Flourish series); mobile charts need sideways scrolling; reduced-motion fall scene is a plain stack and could be composed better; the hero/phone/fall pacing was matched to the recording only by eye.

## Site v0.1 built (2026-11-26)
Vite + vanilla JS + D3. Run `npm run dev` (port 5180). Scenes: hero (parallax diver), scroll-driven phone scene (4 beats), meaning, ADHD rates chart, state map (2 periods), relative-age pictogram, patterns, slope charts, conclusion, sources. Reduced-motion and mobile layouts checked in Chrome screenshots; charts have data tables. Lyme art excluded. Text in `content/story.js` (tone made more natural per Hannah).
**Known draft limits:** (1) rates chart uses reference points from the brief (1997, 2007, 2012, 2018, 2022-2024), NOT the original Flourish dataset; lighter-segment meaning unresolved; (2) relative-age chart uses the corrected September row (28.6 / 22.2; original kept in data/original); (3) map shows "ever diagnosed" only (block labels unverified); (4) slope-chart data are original Flourish values with unmatched sources; (5) subtitle and button link are placeholders; (6) DSM wording and CDC numbers marked VERIFY in story.js; (7) hero/phone animation is a first interpretation of the recording, not yet tuned for pacing; (8) Flourish card art (factor-*.webp) is optimized but not placed on the page yet; (9) a draft banner is shown at the top.
Divvy project: separate repo/folder; this project shares no files with it.

## Done (Phase 1, discovery)
- Extracted full original text from the Vev ZIP → ORIGINAL_NARRATIVE.md (DOM order).
- Inventoried 38 PNGs + manifest; extracted a contact sheet of the 53 s recording (`docs/reference/recording-contact-sheet.png`).
- Drafted AGENTS, NARRATIVE (structure + flagged passages), ASSET_INVENTORY, SOURCES (unverified), PROJECT_PLAN.
- Originals untouched. Temp working files in `/tmp` only.

## Not done yet
- Visual contact sheet of all 38 PNGs to confirm scene mapping.
- Parse the Vev JSON blob for layout/animation info.
- Verify sources against primaries (nothing verified yet).
- Original-site reading order confirmation. I worked from the export, not the live site (not browsed).

## Decisions
- [APPROVED 2026-11-26] Hannah supplied the intro text (4 paragraphs). It now opens the story before the phone scene. New autobiographical facts she gave in it: family was halfway across the world during the pandemic; online classes and internships; nearly every waking hour on a screen; noticed a shift in how people talked about mental health online; recognized things in herself from symptom videos; a name felt comforting; wondered whether what she felt was a product of the circumstances. The old "meaning.c" line ("What I kept coming back to…") was removed as a duplicate of intro paragraph 4.
- Fall scene: the water column was hard-clipped by the sticky stage as it scrolled away; artwork now sits in a masked layer (`.fall__art`) so it fades at the top and bottom.
- [PROPOSED 2026-11-26] NARRATIVE.md §6 "Working narrative v1" is the current full draft. Hannah: card captions are implied to be posts she saw; "pathological condition" line softened to "Maybe this is what's wrong with me." Hannah will tweak lines herself.
- [APPROVED 2026-11-26] The whole phone scene may be attributed to Hannah's own experience. Only fact given: she felt really unfocused and checked out of everything during COVID. No other autobiographical details may be added.
- The four Flourish card illustrations are not in the zip or `originals/`; Hannah cannot find the full-res originals for now, so use the downloaded copies.
- [APPROVED 2026-11-26] Lyme charts/research are excluded entirely.
- [APPROVED 2026-11-26] Keep the two slope charts, placed at the end, rewritten in a more inquisitive, less explanatory tone (proposed wording in NARRATIVE.md §4; data issues in VISUALIZATION_AUDIT.md).
- Card illustrations from Flourish 26851882 downloaded for review (ASSET_INVENTORY.md).
- [APPROVED] Project lives inside the assets folder, in `beneath-the-surface/`.
- [APPROVED] Recording may be read (read-only).

## Open questions for Hannah
**Editorial**
- Q-E1 Keep or cut the prediabetes/O'Sullivan section? Keep "illness identity"?
- Q-E2 New subtitle/title framing: your own words or choose from my options?
- Q-E3 Do the broad intro charts (psych conditions / medical illness rates) stay, become a question, or go?
- Q-R1 Confirm reading order of Lyme/ADHD/prediabetes (live site vs export differ?).
- Q-A1 Which images are the Lyme pier/fog scene? Which are the 8 marquee cards? What are `enWAnq1iHY`, `hl3Y7wsN1R`, the spiky figure?
- Q-A2 Can you export Flourish data (map, scatter, area, slope) and the shell video? Do you have a mobile recording?

**Personal experience (do not attribute anything until answered)**
- Q-P1 Where/how old were you in 2020–21, and were you spending time on which platforms (TikTok, Instagram, YouTube, Reddit)?
- Q-P2 What kind of content did you see? Which of the card captions ("5 signs u have autism", etc.) are real memories vs. illustrative?
- Q-P3 Is the 2:38 am scene something that happened to you, or composite? What were you feeling?
- Q-P4 Did you or friends seek a diagnosis? Share only what you're comfortable publishing.
- Q-P5 What questions did it raise, and what moved you toward childhood ADHD?
- Q-P6 What tone/words feel like you? Anything you want left out?

## Ripple: seam removed, pause-to-reveal
- Replaced the SVG turbulence filter (it could leave a hard vertical tile edge in some browsers) with a canvas ripple in `src/lib/ripple.js`. The same `water-column.webp` is re-drawn in 2px slices shifted by travelling sine waves; the original image is untouched and a CSS mask still confines the effect to the surface.
- The ripple is gentle while scrolling (amplitude 4 source px) and swells to 22 px about 180 ms after scrolling stops, easing in slowly and out quickly. Off-screen it stops; reduced-motion users get the still painting.
- Measured in Chrome at 2x: 61 fps, no console errors, no column-wide hard edge; surface pixels changing between frames roughly doubled after a pause.

## Night bedroom scene
- The page darkens to a deep ink-blue (`--night-bg`) for the phone scene and fades into the water as she falls; scroll-driven in `src/lib/underwater.js` (`NIGHT` stops, `--night`, `--night-text`). The phone text turns warm cream on dark.
- The girl-bed drawing is unfilled pencil, so `scripts/figure-fill.py` builds `girl-bed-fill.webp`: a soft watercolour-textured body colour (cool slate, warmed to skin tones near the phone-lit face) placed behind the untouched original. It fades in with `--night`.
- Verified numerically only (colour samples and contrast); needs a visual review by Hannah. The marquee of feed cards at the top still shows as light cards on the dark page.

## Night pass 2
- Body fill now uses only the strong outline (no floor-shadow scribbles), with a smooth soft edge, and a stronger/wider warm phone glow across the body.
- Background goes ink-navy -> deep water blue (`--night-deep`, `DUSK` stops) through the fall instead of lightening first; fall text stays cream until the water lightens around the lily-pad scene.
- Feed cards each glow yellow individually (drop-shadow) instead of sitting on a yellow strip.
- Ripple amplitude raised: 8 px while scrolling, 40 px when paused.

## Opaque falling cards
- The falling feed cards (`fall-*.webp`) were pencil on transparency, so the dark water showed through. `scripts/card-paper.py` lays cream paper under each drawing and writes `fall-*-solid.webp` (originals untouched; run after `optimize-images.mjs`); `index.html` now uses the solid versions.
- Marquee cards in the bedroom scene get a yellow tint on the card itself in addition to the glow behind it.

## Night pass 3
- Bedroom body fill: eroded and feathered more so it stays inside the outline with a soft edge (no hard line against the floor shadow).
- Feed-card strip: glow no longer clipped to a hard line (taller box, soft top/bottom mask).
- `scripts/body-fill.py` adds a soft body colour under the falling person and the person finding the shell, written as `falling-phone-filled.webp` and `light-figure-filled.webp` (originals untouched; `index.html` uses the filled versions).

## Fill colour and classroom lead-in
- The falling person's body fill is now a warm muted skin tone instead of water blue, so she separates from the water behind her.
- The classroom lead-in ("But the context in which a child's behavior is interpreted...") was an italic serif; it now uses the Caveat handwriting font like the other reflective lines.

## Italics vs handwriting audit
- Handwriting (Caveat) = the narrator's own voice: rates.lead question, age.wonder reflection, plus existing bubbles/reflections/ending/classroom lead-in.
- Upright serif: map.lead and age.ask are research framing, so they lose the italic.
- Kept italic: hero subtitle, "Read the sources" link button, chart annotations/labels (conventional).
- Falling-person fill is now built from the dark pencil lines only, so it no longer colours the painted water wash around her.

## Type pairing and gentler night entry
- Body serif is now Spectral, titles (h1/h2) Fraunces, the inner voice stays Caveat, labels stay Source Sans 3. Newsreader and the unused candidate fonts were removed. Layout checks (overflow, bubble fit, coda spacing) pass at 1440, 1280, 1100 and 390 wide.
- The light-to-dark entry into the bedroom scene now starts earlier (35% through the intro) and completes 30% into the phone scene, so it is slower.

## Chart title spacing
- More room between the lead-in line and the chart title (2.6–4rem, was 1.4rem) and between the title and its subtitle (about 1rem + 0.9rem), for all three chart sections.

## Stray light and coda spacing
- Removed the faint light layer that ran down across the lily pads; the shaft and the golden pool on the shell stay.
- Closing scene: hand sits slightly lower and the text higher, so the gap between them is smaller.

## Consultation drawing and state-variation text
- Added the new drawing (source copied to `assets-source/consultation.png`, unmodified; cropped to `public/illustrations/consultation.webp` by `scripts/consultation.py`). Placed after the age-section reflection ("being told there was something wrong…"), before the conclusion.
- Rewrote the map section (`map.lead`, `map.title`, `map.a`, `map.b`): same criteria nationwide, very different rates, which suggests interpretation differs by place and the diagnosis may be less consistent. Framed as the author's inference (VERIFY flag), with the CDC significance caveat kept.

## Ending spacing pass
- Measured gaps from the age section to the sources. Tightened `.conclusion` padding (12vh/8vh → 8vh/2vh), pulled `.coda` up 14vh (the blank gap before the hand was ~350px, now ~110px), and reduced `.outro` (no min-height; −16vh pull-up) so the closing line, link and sources sit closer. Reduced-motion layout resets the coda offset.

## Microscope and magnifier drawings
- Sources copied unmodified to `assets-source/`; `scripts/research-art.py` removes the tick and its dashed trail, turns the magnifier's white paper transparent, crops, and writes `public/illustrations/microscope.webp` and `magnifier.webp`.
- Microscope sits small to the right of the rates text (`.chart-scene__aside`); magnifier sits under the map text (`.chart-scene__magnifier`). Both stack below the text on mobile.

## Re-placed the research drawings (per Hannah)
- Removed the microscope from the rates section. It now sits to the right of the Québec study intro ("Researchers in Québec asked teachers…"), stacking above the heading below 1100px.
- The magnifier is now a small floated inset at the start of the state-map inference paragraph (`.chart-scene__flow`), so the text wraps around it instead of it hanging below the column.

- Moved the magnifier from the map paragraph to the right of the "How has the way medicine recognizes ADHD changed over time?" line (same `.chart-scene__ask` pattern as the microscope).

## Bubbles in the fall and the coda
- New art: `assets-source/bubbles-a.png`, `bubbles-b.png` (unmodified). `scripts/bubbles.py` crops them to `public/illustrations/bubble-{a,b}.webp` (white, for the water) and `bubble-{a,b}-ink.webp` (slate-tinted, same alpha, because white vanishes on the cream coda).
- `#fall` bubbles were removed as distracting. Instead, five bubbles rise slowly from the shell in the `.recognition` scene (`.recognition__bubble-rise`, looping CSS, hidden under reduced motion).
- `#coda`: six tinted bubbles drift up out of the crab/shell opening once the shell has opened, fading in then out (`.coda__bubble`). `scroll.js` excludes them from the frame sequence. Hidden under reduced motion.

## Two-pose fall
- New art `assets-source/transition-to-falling.png` and `falling-into-shell.png` (unmodified), converted to `falling-transition.webp` / `falling-down.webp`, then body-filled with `scripts/body-fill.py` (same recipe as the old falling figure) to `*-filled.webp`.
- `#fall` figure now starts on the phone-in-hand pose and crossfades to the tumbling pose between p≈0.28–0.40 (`.fall__pose--start` / `--down`). The old `falling-phone-filled.webp` is no longer used.

## Fall timing revision
- First pose replaced with `Untitled_Artwork 159` (`assets-source/transition-to-falling-2.png`), body-filled the same way.
- The water column/ripple now rises into view late (hidden until p≈0.27; `.fall__water` transform adds a 130svh offset that eases to 0 by p=0.5, so its end position and the light-shaft layout are unchanged). The phone pose has the dark water to itself first; it crossfades to the tumbling pose over p≈0.14–0.26, so only the tumbling pose is on screen once the ripple appears.

## Fall refinements
- `scripts/transition-clean.py` fades the pale-blue wash out of the phone pose (alpha by blueness, source untouched); `body-fill.py` now keeps that pose's fill within reach of drawn pixels, which removed boxy halo patches between the limbs. Run order: transition-clean.py, then body-fill.py.
- Phone pose is larger (135% of the figure box). The crossfade to the tumbling pose now runs after the ripple has arrived (p≈0.32–0.44). Widths previously never applied because `.fall__figure > img` out-specified them; fixed.

## First falling pose swapped again
- `Untitled_Artwork 160` (`assets-source/transition-to-falling-3.png`) replaces the phone pose. It has no blue wash, so `scripts/transition-clean.py` is now just a WebP conversion; `body-fill.py` fills it as before. Size and timing unchanged.

## Cards clear of text; tumbling pose without blue wash
- Five falling cards that sat at x 58–82% moved left (52–64%) so they no longer run into the right-hand text.
- `scripts/transition-clean.py` now also fades the blue watercolour wash out of the tumbling pose (source untouched) before `body-fill.py`.

## First pose matched to the second
- `transition-clean.py` now pulls the first pose's warm browns toward the dark maroon of the tumbling pose (pencil, hair, phone); source untouched. Pose width 135% → 105%.

## Phone keeps its glow; coda text spacing
- `transition-clean.py` leaves the phone area at its original gold (screen light); everything else stays maroon-matched.
- `.coda__text` is now positioned from the bottom of the hand drawing (frame centre + half its height + 2.75rem) instead of a fixed distance from the viewport bottom, so the gap holds at any window size.

## Phone opacity; smaller hand
- Phone is maroon-matched like the rest but at 55% opacity (replaces the gold-restore).
- Coda hand frame is smaller: `min(78vw, 900px, 94svh)` (was 1080px/92vw/112svh); the text offset uses the same size.

## First pose: crook patches removed
- `body-fill.py` for `falling-transition`: closing 16→7 and fill limited to 2px around drawn pixels, so the light-blue fill no longer bridges the concave corners between limbs and torso.
