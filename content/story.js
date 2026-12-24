// All on-page text lives here. Edit freely; index.html pulls each string by its data-t key.
// Status of every line is tracked in NARRATIVE.md §6. Items marked VERIFY are numbers or claims
// that have not yet been checked against their sources (see SOURCES.md).

import nhis from '../src/data/adhd-nhis-trend.json';

// Fills {v:YEAR} tokens with that year's NHIS value
const values = Object.fromEntries(nhis.series.flatMap((s) => s.data));
export const fill = (str) => str.replace(/\{v:(\d{4})\}/g, (_, y) => `${values[y].toFixed(1)}%`);

export const story = {
  hero: {
    title: 'Beneath the surface',
    subtitle: 'What childhood ADHD diagnoses reveal about our search for answers',
    byline: 'By Hannah Usadi',
    scroll: 'Scroll to dive',
  },

  intro: {
    a: 'Like many people my age, I spent much of the pandemic on the internet. My family was halfway across the world, and between online classes and internships, I seemed to spend nearly every waking hour in front of a screen.',
    b: 'Despite keeping myself busy, I felt increasingly disconnected from my own life.',
    c: 'Around this time, I noticed a shift in the way people talked about mental health online. I began recognizing things about myself that I had never considered symptoms before.',
  },

  phone: {
    feed: 'And my feed seemed to have an explanation for everything.',
    wish: 'Maybe I have some of these?',
  },

  recognition: {
    adhd: 'One of the conditions I encountered most frequently, and the one I identified with most, was ADHD.',
    bubble: 'This explains so much.',
  },

  meaning: {
    comfort: 'There was something comforting about finding a possible explanation for the things I struggled with. If I could put a name to what I was experiencing, perhaps I could finally do something about it.',
    internet: 'But I began to wonder whether the internet was making me feel sicker than I was, and how many others might be experiencing the same thing.',
    a: 'What interested me was how differently I had begun to see myself, even though nothing about me had actually changed.',
    b: 'I wanted to understand what shapes the way we interpret symptoms. So I started looking into childhood ADHD, where concerns about a child’s behavior often come from the adults around them.',
    c: 'What decides whether a child’s behavior is seen as part of growing up or as a symptom of a disorder?',
  },

  rates: {
    lead: 'How has the way medicine recognizes ADHD changed over time?',
    title: 'ADHD diagnoses among U.S. children have become more common',
    subtitle: nhis.text.subtitle,
    axis: nhis.text.axis,
    note: nhis.text.about,
    a: fill(nhis.text.narrativeA),
    b: nhis.text.narrativeB,
    dsm: nhis.dsm, // verified against NCBI Bookshelf NBK519712, Table 7
  },

  map: {
    lead: 'Although the diagnostic criteria for ADHD are the same across the United States, reported diagnosis rates vary considerably from state to state.',
    title: 'The same criteria, very different diagnosis rates',
    subtitle: 'Percent of children ages 3–17 whose parents report an ADHD diagnosis, by state',
    play: 'Play',
    pause: 'Pause',
    slider: 'See change over time',
    p1: '2016–2019',
    p2: '2020–2023',
    source: 'Source: CDC / HRSA National Survey of Children’s Health, parent report. The CDC notes that not every difference between states is statistically significant. Boundaries: U.S. Census Bureau (2021).',
    a: 'In 2020–2023, children in Mississippi, Louisiana, Alabama and South Carolina were more than twice as likely as children in California to have received an ADHD diagnosis, according to parent reports.', // verified against the CDC state table, 2026-12-23
    b: 'Access to care and population demographics may explain some of this gap. But do places with higher diagnosis rates also have higher levels of ADHD symptoms?',
    c: 'In Norway, where universal health care and national diagnostic guidelines are in place, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10460326/" target="_blank" rel="noopener noreferrer">researchers compared</a> ADHD-related behaviors reported by mothers of nearly 40,000 eight-year-olds with regional rates of new diagnoses recorded in the national patient registry.', // PMC10460326
    d: 'Regions with higher diagnosis rates did not necessarily have higher levels of reported symptoms. Roughly half of the geographic variation in diagnoses was associated with differences between clinics, suggesting that local referral and diagnostic practices may play a role.', // ICC 50.2% (95% CI 39 to 61)
    e: 'While the study cannot explain the geographic differences we see in the United States, it raises a question: would children exhibiting similar symptoms be equally likely to receive an ADHD diagnosis in different parts of the country?',
  },

  age: {
    transition: 'A child’s surroundings can matter on a much smaller scale, too: their classroom. Even their age relative to their classmates seems to matter.',
    s1: 'Imagine two children sitting next to each other in a classroom. One has just turned six. The other is nearly seven.',
    s2: 'Schools set a cutoff date for starting. In Québec, where the study I found took place, it falls on October 1: children born in October are the oldest in their class, and children born in September the youngest, nearly a year apart.',
    s3: 'At that age, a year can make a considerable difference in how children behave.',
    stripAria: 'Birth months from October to September. Children born in October are the oldest in a class and those born in September the youngest, nearly a year apart.',
    cutoff: 'School-entry cutoff: October 1',
    oldestShort: 'Oldest',
    youngestShort: 'Youngest',
    apart: 'Nearly a year apart',
    ask: 'So what do teachers notice? Researchers in Québec asked teachers about the children in their classrooms.',
    title: 'Teachers were more likely to suspect ADHD in the youngest children in their class',
    subtitle: 'Teachers’ perceptions of ADHD and potential medication benefit, by birth month',
    context: '1,294 students in 17 Québec elementary schools. October birthdays are the oldest in the class; September birthdays are the youngest, because of the school-entry cutoff.',
    study: 'In a study of 1,294 elementary school children in Québec, researchers found that teachers suspected ADHD in about 9% of children born in October, the oldest in their class, compared with about 29% of those born in September, the youngest.',
    medication: 'Teachers were also more likely to say the youngest children would benefit from ADHD medication: about 7% of children born in October, compared with about 22% of those born in September.',
    suspect: 'Teachers suspect the child has ADHD',
    benefit: 'Teachers believe ADHD medication would benefit the child',
    showing: 'Showing:',
    oldest: '← Oldest in class',
    youngest: 'Youngest in class →',
    source: 'Source: “Relative Age Effect in Attention Deficit/Hyperactivity Disorder at Various Stages of the Medicalization Process” (2022), 1,294 children in 17 Québec elementary schools. Each month includes roughly 80–130 children.',
    legend: 'Each figure is about 3 percentage points.',
    measured: 'These are teachers’ impressions, not diagnoses. A teacher suspecting ADHD is not a clinical diagnosis, and a teacher saying a child would benefit from medication is an opinion, not evidence of how well treatment works.',
    wonder: 'It made me wonder how much our expectations of children are shaped by the people we compare them with.',
    caveat: 'The study can’t say whether any child was correctly or incorrectly diagnosed.',
    reflection: 'I found myself thinking about what it would mean to be one of those children. How might being told there was something wrong with the way I behaved have changed the way I understood myself?',
  },

  patterns: {
    a: 'When I think back to those nights spent scrolling through my phone, I remember how much I wanted there to be an answer.',
    b: 'Having a name for something can bring enormous relief. A diagnosis can help us understand ourselves and give us access to treatment and support that we might have needed for years.',
    c: 'But an explanation can also change the way we interpret everything that comes after it. In <a href="https://www.penguinrandomhouse.com/books/767687/the-age-of-diagnosis-by-dr-suzanne-osullivan/" target="_blank" rel="noopener noreferrer"><em>The Age of Diagnosis</em></a>, neurologist Suzanne O’Sullivan explores how receiving a diagnostic label can alter the way we understand ourselves and our health. We may begin to notice things we wouldn’t have before, or overlook other explanations for what we’re experiencing.',
    d: 'What interested me about the research on childhood ADHD was how much context seems to matter in the recognition of symptoms. Where a child lives, when they were born and who they are compared with may all play a role in how their behavior is interpreted.',
  },

  conclusion: {
    first: 'A diagnosis of ADHD can shape how a child understands themselves for years. Yet even something as ordinary as their birth month can influence whether their behavior is seen as a symptom of ADHD.',
    last: 'In searching for a label to better understand myself, I hadn’t considered how much context might be missing from the explanation it offered.',
    button: 'Check Out More Work by Hannah Usadi',
    buttonHref: 'https://hannahusadi.com',
  },

  sources: {
    title: 'Sources and notes',
    items: [
      nhis.text.sourceLine,
      'CDC, “ADHD data and resources for states” (cdc.gov/adhd/data/state-territory-data.html); HRSA National Survey of Children’s Health.',
      'Widding-Havneraas et al. (2023). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10460326/" target="_blank" rel="noopener noreferrer"><em>Geographical variation in ADHD: do diagnoses reflect symptom levels?</em></a> European Child &amp; Adolescent Psychiatry.',
      'DSM-IV and DSM-5 comparison: NCBI Bookshelf, DSM-5 Changes, Table 7 (NBK519712).',
      'Relative age study (Québec, 2022): PMC9221667, PMID 35740826.',
      'Suzanne O’Sullivan, <a href="https://www.penguinrandomhouse.com/books/767687/the-age-of-diagnosis-by-dr-suzanne-osullivan/" target="_blank" rel="noopener noreferrer"><em>The Age of Diagnosis</em></a> (Penguin Random House). Cited as a paraphrase of the author’s argument, not a direct quotation.',
    ],
  },
};
