// All on-page text lives here. Edit freely; index.html pulls each string by its data-t key.
// Status of every line is tracked in NARRATIVE.md §6. Items marked VERIFY are numbers or claims
// that have not yet been checked against their sources (see SOURCES.md).

export const story = {
  hero: {
    title: 'Beneath the surface',
    subtitle: 'What childhood ADHD diagnoses reveal about the role of context in medicine',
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
    comfort: 'There was something comforting about finding a possible explanation for the things I struggled with. But I began to wonder whether the internet was making me feel sicker than I was, and how many others might be experiencing the same thing.',
    finding: 'As I began reading about it, I found that the question of who receives a diagnosis was more complicated than I had imagined.',    bridge: 'Most ADHD research I found focused on children, since that is when the diagnosis is often first made. So I started there: how common is a childhood ADHD diagnosis, and has that changed?',
  },

  rates: {
    title: 'ADHD diagnoses among U.S. children have become more common',
    subtitle: 'Share of children whose parents say a health care provider has ever diagnosed them with ADHD',
    a: 'In 1997, about 5.5% of U.S. children had been diagnosed with ADHD, according to parents surveyed by the CDC. By 2022, that figure had reached 11.4%.', // VERIFY
    b: 'For many children, receiving a diagnosis can be life-changing. It can help explain difficulties at school, provide access to treatment and make everyday life more manageable.',
    c: 'How much of this rise reflects better recognition of ADHD, and how much reflects changes in how it is defined?',
    criteria1: 'The definition itself has evolved.',
    criteria2: 'In 2013, the DSM-5, the diagnostic manual used by clinicians, raised the age by which symptoms must first appear from 7 to 12. It also lowered the number of symptoms required for a diagnosis among people aged 17 and older.', // VERIFY against NBK519704
    criteria3: 'These changes broadened who could qualify for a diagnosis. How much they contributed to rising diagnosis rates, however, remains unclear.',
    note: 'NHIS and NSCH are different surveys, so the two lines shouldn’t be read as one continuous series. Points shown are reference values from the CDC series, pending verification.',
    legendNHIS: 'National Health Interview Survey (NHIS)',
    legendNSCH: 'National Survey of Children’s Health (NSCH)',
    dsmIV: 'DSM-IV published (1994)',
    dsm5: 'DSM-5 published (2013)',
    axis: 'Share of children ever diagnosed (%)',
  },

  map: {
    title: 'ADHD diagnosis rates vary widely across the United States',
    subtitle: 'Percent of children ages 3–17 whose parents report an ADHD diagnosis, by state',
    a: 'The likelihood of receiving an ADHD diagnosis also varies considerably depending on where a child lives.',
    b: 'Between 2020 and 2023, parents in Mississippi, Louisiana, Alabama and South Carolina reported ADHD diagnoses at more than twice the rate of parents in California.', // VERIFY against CDC tables
    c: 'Differences in healthcare access, school environments and clinical practices may all play a role.',
    d: 'But it wasn’t just where a child was born that seemed to matter. It was when.',
    note: 'The CDC notes that differences between states may not all be statistically significant.', // VERIFY
    play: 'Play',
    pause: 'Pause',
    slider: 'See change over time',
    p1: '2016–2019',
    p2: '2020–2023',
    source: 'Source: CDC / HRSA National Survey of Children’s Health, parent report. Boundaries: U.S. Census Bureau (2021).',
  },

  age: {
    title: 'The youngest children in a classroom are more often suspected of having ADHD',
    subtitle: 'Teachers’ perceptions of ADHD and potential medication benefit, by birth month',
    context: '1,294 students in 17 Québec elementary schools. October birthdays are the oldest in the class; September birthdays are the youngest, because of the school-entry cutoff.',
    lead1: 'Imagine two children sitting next to each other in a classroom. One has just turned six. The other is nearly seven.',
    lead2: 'At that age, a year can make a considerable difference in how children behave.',
    study: 'In a study of 1,294 elementary school children in Québec, researchers found that teachers suspected ADHD in about 9% of children born in October, the oldest in their class, compared with about 29% of those born in September, the youngest.',
    medication: 'Teachers were also more likely to say the youngest children would benefit from ADHD medication: about 7% of children born in October, compared with about 22% of those born in September.',
    wonder: 'It made me wonder how much our expectations of children are shaped by the people we compare them with.',
    caveat: 'These findings cannot establish whether individual children have been correctly or incorrectly diagnosed. But they offer a glimpse into how the environment in which behavior is observed may shape its interpretation.',
    suspect: 'Teachers suspect the child has ADHD',
    benefit: 'Teachers believe ADHD medication would benefit the child',
    showing: 'Showing:',
    oldest: '← Oldest in class',
    youngest: 'Youngest in class →',
    source: 'Source: “Relative Age Effect in Attention Deficit/Hyperactivity Disorder at Various Stages of the Medicalization Process” (2022), 1,294 children in 17 Québec elementary schools. Each month includes roughly 80–130 children.',
    legend: 'Each figure is about 3 percentage points.',
  },

  patterns: {
    a: 'When I think back to those nights spent scrolling through my phone, I remember how much I wanted an explanation for what I was feeling.',
    b: 'Having a name for something can bring enormous relief. It can help us understand ourselves and find the support we need.',
  },

  conclusion: {
    a: 'But what surprised me in my research was how much the circumstances surrounding a child could matter in the process of diagnosis.',
    q: 'A diagnosis can tell us something real about a child. It can also tell us something about the room that child is sitting in.',
    button: 'Check Out More Work by Hannah Usadi',
    buttonHref: 'https://hannahusadi.com',
  },

  sources: {
    title: 'Sources and notes',
    items: [
      'CDC, “Trends in ADHD diagnosis among U.S. children” (cdc.gov/adhd/data/trends-in-adhd-US-children.html). Parent-reported “ever diagnosed”; NHIS and NSCH series.',
      'CDC, “ADHD data and resources for states” (cdc.gov/adhd/data/state-territory-data.html); HRSA National Survey of Children’s Health.',
      'DSM-IV and DSM-5 comparison: NCBI Bookshelf NBK519704, table 3.21.',
      'Relative age study (Québec, 2022): PMC9221667, PMID 35740826.',
    ],
  },
};
