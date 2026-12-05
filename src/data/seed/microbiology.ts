import type { CourseSpec } from '../build';

/**
 * Microbiology: the cell structure of prokaryotes and how they are seen,
 * growth and its control, catabolism and energy yields, mutation and gene
 * transfer, viruses, pathogenicity, epidemiology and antimicrobial
 * resistance, and the ecology of microbial communities. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic),
 * following the catalog’s seven units with two topics each and a third in
 * the unit on disease.
 *
 * Scope follows OpenStax “Microbiology” (Nina Parker, Mark Schneegurt,
 * Anh-Hue Thi Tu, Philip Lister and Brian M. Forster; CC BY-NC-SA 4.0),
 * cited by numbered section; wording, examples and questions are original.
 * Every numeric answer is recomputed by docs/verification/microbiology_check.py.
 * Verification: docs/verification/microbiology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const microbiology: CourseSpec = {
  subject: {
    id: 'micro',
    name: 'Microbiology',
    shortName: 'Microbiology',
    description: 'Bacteria, archaea, viruses and fungi in numbers: the prokaryotic cell and the resolution of the microscopes that reveal it, growth curves, generation times and the kinetics of disinfection, ATP yields from respiration and fermentation, mutation rates, horizontal gene transfer, plaque assays and burst sizes, infectious dose, the basic reproduction number of an outbreak, minimum inhibitory concentrations and the spread of resistance, and the biogeochemical cycles microbes run.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Compute generation times, growth rates and viable counts from plate data.',
      'Compare energy yields across respiration, fermentation and chemolithotrophy.',
      'Quantify mutation, gene transfer and the selection of resistance.',
      'Measure viruses by plaque assay and the one-step growth curve.',
      'Reason quantitatively about infectious dose, outbreaks and antimicrobial testing.',
    ],
    scope: 'Seven units for a second university course, following the catalog’s units with two topics each, and a third in the unit on disease. Every topic pairs the core ideas with short calculations (rates, counts, yields, concentrations and probabilities). The clinical material is mechanism, not medical advice.',
    priorKnowledge: 'Cell Biology, Molecular Biology, exponentials and logarithms, and basic probability.',
    targetProficiency: 'An undergraduate course in general microbiology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'microbiology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'micro-ref-openstax', title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/microbiology/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'micro-c',
  courseTitle: 'Microbiology',
  courseSummary: 'Seven units from the prokaryotic cell to microbial ecology, disease and resistance included, with every answer recomputed.',
  units: [
    {
      id: 'micro-u1', code: '1', title: 'Microbial Cell Structure',
      summary: 'The prokaryotic cell, and the microscopes and stains that reveal it.',
      rationale: 'Everything else rests on what a prokaryotic cell is and on how small it is.',
      objectives: ['Describe the prokaryotic cell and compute its surface-to-volume ratio.', 'Compute the resolution of a microscope and explain what each stain reveals.'],
      terms: ['prokaryote', 'peptidoglycan', 'surface-to-volume ratio', 'resolution', 'Gram stain'],
      topics: T('1', ['The Prokaryotic Cell', 'Microscopy and Staining']),
    },
    {
      id: 'micro-u2', code: '2', title: 'Microbial Growth', prereqs: ['micro-u1'],
      summary: 'Growth curves and generation times, and the kinetics of killing.',
      rationale: 'A culture’s growth and its death under treatment are both exponential, and both can be measured.',
      objectives: ['Compute generation times, growth rates and viable counts.', 'Use decimal reduction times to compare physical and chemical control.'],
      terms: ['generation time', 'growth curve', 'colony-forming unit', 'decimal reduction time', 'sterilisation'],
      topics: T('2', ['The Growth Curve and Generation Time', 'Controlling Microbial Growth']),
    },
    {
      id: 'micro-u3', code: '3', title: 'Microbial Metabolism', prereqs: ['micro-u2'],
      summary: 'Respiration, fermentation and the yields they return.',
      rationale: 'What a microbe can live on, and how fast, follows from the energy its pathways return.',
      objectives: ['Compare ATP yields across aerobic respiration, anaerobic respiration and fermentation.', 'Relate energy yield to growth yield and to generation time.'],
      terms: ['aerobic respiration', 'fermentation', 'electron acceptor', 'ATP yield', 'growth yield'],
      topics: T('3', ['Respiration and Fermentation', 'Energy Yields and Growth']),
    },
    {
      id: 'micro-u4', code: '4', title: 'Microbial Genetics', prereqs: ['micro-u2'],
      summary: 'Mutation and selection, and the three routes of horizontal transfer.',
      rationale: 'Prokaryotes have no sex, yet they exchange genes constantly, and both processes are countable.',
      objectives: ['Compute mutation frequencies and the size of a culture needed to find a mutant.', 'Compare transformation, transduction and conjugation.'],
      terms: ['mutation rate', 'horizontal gene transfer', 'transformation', 'transduction', 'conjugation'],
      topics: T('4', ['Mutation and Selection', 'Horizontal Gene Transfer']),
    },
    {
      id: 'micro-u5', code: '5', title: 'Viruses', prereqs: ['micro-u1'],
      summary: 'Virus structure, the lytic and lysogenic cycles, and how viruses are counted.',
      rationale: 'A virus is the simplest replicating thing there is, and the easiest to count exactly.',
      objectives: ['Describe the viral life cycle and the choice between lysis and lysogeny.', 'Compute titres, multiplicity of infection and burst size.'],
      terms: ['capsid', 'lytic cycle', 'lysogeny', 'plaque-forming unit', 'burst size'],
      topics: T('5', ['Viruses and the Viral Life Cycle', 'Counting Viruses']),
    },
    {
      id: 'micro-u6', code: '6', title: 'Microbes and Disease', prereqs: ['micro-u4', 'micro-u5'],
      summary: 'Pathogenicity and virulence, epidemiology, and antimicrobial drugs and resistance.',
      rationale: 'Infection is where microbial growth, genetics and selection all meet, and all three are quantitative.',
      objectives: ['Use infectious dose and virulence factors to compare pathogens.', 'Compute incidence, prevalence and the basic reproduction number, and read a resistance test.'],
      terms: ['pathogenicity', 'ID50', 'basic reproduction number', 'minimum inhibitory concentration', 'antimicrobial resistance'],
      topics: T('6', ['Pathogenicity and Virulence', 'Epidemiology and Outbreaks', 'Antimicrobial Drugs and Resistance']),
    },
    {
      id: 'micro-u7', code: '7', title: 'Microbial Ecology', prereqs: ['micro-u3'],
      summary: 'Habitats, microbiomes and the cycles microbes run.',
      rationale: 'Most microbes are not pathogens; they run the chemistry of the planet.',
      objectives: ['Describe microbial habitats and the composition of a microbiome.', 'Follow nitrogen and carbon through the biogeochemical cycles in numbers.'],
      terms: ['microbiome', 'biogeochemical cycle', 'nitrogen fixation', 'syntrophy', 'biofilm'],
      topics: T('7', ['Habitats, Microbiomes and Diversity', 'Biogeochemical Cycles']),
    },
  ],
};
