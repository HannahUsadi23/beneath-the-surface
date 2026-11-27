// All on-page text lives here. Edit freely; index.html pulls each string by its data-t key.
// Status of every line is tracked in NARRATIVE.md §6. Items marked VERIFY are numbers or claims
// that have not yet been checked against their sources (see SOURCES.md).

export const story = {
  draftBanner: 'Working draft — wording, numbers and charts still under review',

  hero: {
    title: 'Beneath the surface',
    subtitle: 'What childhood ADHD diagnoses reveal about where, and when, a child is born', // PROPOSED: Hannah to confirm
    byline: 'By Hannah Usadi',
    scroll: 'Scroll to dive',
  },

  intro: {
    a: 'Like many people my age, I spent much of the pandemic on the internet. My family was halfway across the world, and between online classes and internships, I seemed to spend nearly every waking hour in front of a screen.',
    b: 'It was around this time that I noticed a shift in the way people talked about mental health online. I would scroll past videos describing symptoms of disorders and recognize things about myself that I had never considered symptoms before.',
    c: 'There was something comforting about having a name for the things I struggled with. At the same time, I wondered how much of what I was feeling was a product of the strange circumstances we were all living through.',
  },

  phone: {
    setup: 'Despite keeping myself busy with classes and internships, I felt increasingly disconnected from my own life.',
    time: '2:38 a.m.',
    wish: 'I just wish I knew what was wrong with me.',
    feed: 'And my feed seemed to have an explanation for everything.',
    sick: 'At first, it was comforting to recognize myself in these videos. But I began to wonder whether the internet was making me feel sicker than I was, and how many others might be experiencing the same thing.',
    maybe: 'Maybe this is what’s wrong with me.',
  },

  recognition: {
    bubble: 'This explains so much. Maybe there’s a name for what I’ve been feeling.',
  },

  meaning: {
    a: 'One of the most common diagnoses I saw, and the one I identified with most, was ADHD.',
    b: 'ADHD is a legitimate condition, and a diagnosis can change someone’s life: it can explain a struggle and open the door to care. Online communities can help people get there.',
    c: 'This got me interested in how we arrive at medical diagnoses in the first place. In my reading, I came across a curious finding about childhood ADHD.',
    d: 'Something as seemingly arbitrary as a child’s birthday was associated with their likelihood of receiving a diagnosis.',
  },

  rates: {
    title: 'Parent-reported ADHD diagnoses in U.S. children have risen since 1997',
    subtitle: 'Share of children whose parents say a health care provider has ever diagnosed them with ADHD',
    a: 'In 1997, about 5.5% of U.S. children had ever been diagnosed with ADHD, according to parents’ reports to the CDC. By 2022 it was 11.4%, roughly 7.1 million children.', // VERIFY
    b: 'A rising number doesn’t say whether the old rate was too low or the new one too high. Some of the rise reflects better recognition and wider access to care.',
    c: 'The rules changed, too. In 2013, the DSM-5, the manual clinicians use to decide who qualifies, raised the age by which symptoms must appear from 7 to 12, and lowered the symptom count from six to five for people 17 and older. Symptoms still have to show up in more than one setting.', // VERIFY against NBK519704
    d: 'Broader criteria can let more people qualify. How much that explains is still being worked out.',
    note: 'NHIS and NSCH are different surveys, so the two lines shouldn’t be read as one continuous series. Points shown are reference values from the CDC series, pending verification.',
    legendNHIS: 'National Health Interview Survey (NHIS)',
    legendNSCH: 'National Survey of Children’s Health (NSCH)',
    dsmIV: 'DSM-IV published (1994)',
    dsm5: 'DSM-5 published (2013)',
    axis: 'Share of children ever diagnosed (%)',
  },

  map: {
    title: 'ADHD diagnosis rates vary widely from state to state',
    subtitle: 'Percent of children ages 3–17 whose parents report an ADHD diagnosis, by state',
    a: 'Diagnosis isn’t evenly spread. In 2020–2023, parents in Mississippi, Louisiana, Alabama and South Carolina reported ADHD diagnoses at more than twice the rate of parents in California.', // VERIFY against CDC tables
    b: 'Access to care, schools, insurance and clinical practice could all play a part. The map can’t say which states are getting it right, and some kids may be missing out on care.',
    note: 'The CDC notes that differences between states may not all be statistically significant.', // VERIFY
    play: 'Play',
    pause: 'Pause',
    slider: 'See change over time',
    p1: '2016–2019',
    p2: '2020–2023',
    source: 'Source: CDC / HRSA National Survey of Children’s Health, parent report. Boundaries: U.S. Census Bureau (2021).',
  },

  age: {
    title: 'Teachers suspect ADHD more often in the youngest children in a class',
    subtitle: 'Students flagged by their teachers, by birth month (Québec elementary schools; October birthdays are the oldest in class)',
    a: 'Birthdays seem to matter too. In one study of 1,294 elementary school children in Québec, teachers suspected ADHD in about 9% of the kids born in October, the oldest in their class, and about 29% of those born in September, the youngest.',
    b: 'Perhaps a child almost a year younger is simply less settled than classmates, or perhaps how we compare children plays a part. The study can’t say which, and it doesn’t show that any child’s diagnosis is wrong.',
    suspect: 'Teachers suspect the child has ADHD',
    benefit: 'Teachers believe ADHD medication would benefit the child',
    oldest: '← Oldest in class',
    youngest: 'Youngest in class →',
    source: 'Source: “Relative Age Effect in Attention Deficit/Hyperactivity Disorder at Various Stages of the Medicalization Process” (2022), 1,294 children in 17 Québec elementary schools. Each month includes roughly 80–130 children.',
    legend: 'Each figure is about 3 percentage points.',
  },

  patterns: {
    a: 'Rising rates, state differences and birthday effects don’t prove overdiagnosis. Underdiagnosis, misdiagnosis and overdiagnosis can all happen at once.',
    b: 'What they do suggest is that a diagnosis isn’t only a measurement of what’s inside a child. It also reflects the setting where the question is asked.',
  },

  conclusion: {
    a: 'Sometimes a diagnosis gives us certainty when not knowing feels unbearable. I understand that.',
    q: 'How do we take people’s suffering seriously without overlooking the limits and consequences of diagnosis?',
    b: 'The alternative to overdiagnosis isn’t dismissing people’s experiences.',
    c: 'Shared uncertainty offers a different approach: acknowledging what we don’t know while still providing care and support.',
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
