import type { CourseSpec } from '../build';

/**
 * Synthetic Biology: engineering with genetic parts. Standards and
 * assembly, the quantitative behaviour of promoters and ribosome binding
 * sites, the circuits those parts make — switches, oscillators and logic
 * — then metabolic engineering as an economic problem, and finally
 * containment and governance as design constraints rather than
 * afterthoughts. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic), following the catalog's four
 * units, with three topics in the unit on circuits.
 *
 * Scope follows three open texts, cited by numbered chapter or section:
 * Manolis Kellis et al., “Computational Biology: Genomes, Networks, and
 * Evolution” (LibreTexts; the book page states CC BY-NC-SA 4.0), OpenStax
 * “Microbiology” (CC BY-NC-SA 4.0) and OpenStax “Biology 2e”
 * (CC BY-NC-SA 4.0). Wording, examples and questions are original. Every
 * numeric answer is recomputed by
 * docs/verification/synthetic_biology_check.py.
 * Verification: docs/verification/synthetic-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const syntheticBiology: CourseSpec = {
  subject: {
    id: 'synb',
    name: 'Synthetic Biology',
    shortName: 'Synthetic Biology',
    description: 'Biology treated as an engineering substrate: standardised parts and the combinatorics of a registry, the assembly methods that join them and the scars they leave, what sets the strength of a promoter and a ribosome binding site and how a steady-state expression level follows from rates, Hill functions and the condition for a toggle switch to be bistable, the delay a ring oscillator needs and the period it gives, bursting and the Fano factor that reveals it, logic built from repressors, stoichiometric yield and the flux a pathway can carry, titre, productivity and what a gram of product costs, and containment, escape frequencies and the screening arithmetic that governance rests on.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Count what a registry of standard parts can build and compare assembly methods on their junctions and scars.',
      'Derive a steady-state expression level from transcription, translation, degradation and dilution rates.',
      'Use Hill functions to predict repression and find the condition for a toggle switch to be bistable.',
      'Relate delay to the period of a ring oscillator and bursting to the noise it produces.',
      'Compute stoichiometric yields, titres, productivities and substrate costs for an engineered pathway.',
      'Quantify escape frequencies, layered containment and the precision of a screening scheme.',
    ],
    scope: 'Four units for a graduate course, following the catalog’s units, with two topics each and three in the unit on gene circuits. Every topic pairs the design ideas with the arithmetic an engineer would actually do: combinations, rates, steady states, yields, costs and failure frequencies. The emphasis is on what a design predicts and on where that prediction stops being reliable.',
    priorKnowledge: 'Molecular Biology, Genetics & Genomics, differential equations at the level of a first-order rate law, and probability at the level of the Poisson distribution.',
    targetProficiency: 'A first graduate course in synthetic biology and biological design.',
    weeklyHours: 6,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'synthetic-biology', levels: ['graduate'] },
    references: [
      { id: 'synb-ref-cb', title: 'Computational Biology: Genomes, Networks, and Evolution', author: 'Manolis Kellis et al. (MIT OpenCourseWare, on LibreTexts; the book page states Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://bio.libretexts.org/Bookshelves/Computational_Biology/Book%3A_Computational_Biology_-_Genomes_Networks_and_Evolution_(Kellis_et_al.)', note: 'Cited by numbered chapter, and by numbered section within chapter 25. The chapter pages themselves declare no licence; the book-level licence is followed here.' },
      { id: 'synb-ref-micro', title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/microbiology/pages/preface', note: 'Cited by numbered section.' },
      { id: 'synb-ref-bio2e', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'synb-c',
  courseTitle: 'Synthetic Biology',
  courseSummary: 'Four units from a standard part to a governed product, by way of circuits and metabolism, with every answer recomputed.',
  units: [
    {
      id: 'synb-u1', code: '1', title: 'Genetic Parts and Standards',
      summary: 'What a part is, how parts are joined, and what sets how strongly one is expressed.',
      rationale: 'Engineering begins with interchangeable components and a way of measuring them; without both, every construct is a one-off.',
      objectives: ['Count the devices a registry can build and compare assembly methods on their junctions and scars.', 'Derive a steady-state expression level from transcription, translation, degradation and dilution.'],
      terms: ['standard part', 'assembly standard', 'promoter strength', 'ribosome binding site', 'steady state'],
      topics: T('1', ['Parts, Devices and Assembly Standards', 'Promoters, Ribosome Binding Sites and Expression Strength']),
    },
    {
      id: 'synb-u2', code: '2', title: 'Gene Circuits', prereqs: ['synb-u1'],
      summary: 'Switches, oscillators and logic, and the noise they all have to work through.',
      rationale: 'A circuit is where a design first does something a single part cannot, and where the quantitative conditions start to bite.',
      objectives: ['Use Hill functions to predict repression and find when a toggle switch is bistable.', 'Relate delay to oscillator period, and bursting to the noise a circuit must tolerate.'],
      terms: ['Hill function', 'bistability', 'repressilator', 'transcriptional burst', 'Fano factor'],
      topics: T('2', ['Repression, Hill Functions and the Toggle Switch', 'Oscillators, Delay and Period', 'Noise, Bursting and Logic Gates']),
    },
    {
      id: 'synb-u3', code: '3', title: 'Metabolic Engineering', prereqs: ['synb-u1'],
      summary: 'Carbon in, product out, and the arithmetic that decides whether it is worth doing.',
      rationale: 'Most of what synthetic biology has actually delivered is a molecule made more cheaply, and cheapness is a calculation.',
      objectives: ['Compute stoichiometric and mass yields and the flux a pathway can carry.', 'Relate titre, productivity and yield to the cost of a gram of product.'],
      terms: ['stoichiometric yield', 'flux balance', 'titre', 'productivity', 'flux control coefficient'],
      topics: T('3', ['Pathway Flux and Stoichiometric Balance', 'Yield, Titre and Productivity']),
    },
    {
      id: 'synb-u4', code: '4', title: 'Biosafety and Ethics', prereqs: ['synb-u1', 'synb-u3'],
      summary: 'Containment as an engineering specification, and governance as arithmetic rather than sentiment.',
      rationale: 'An escape frequency and a screening precision are numbers a designer chooses, so they belong in the design, not after it.',
      objectives: ['Quantify escape frequencies and the gain from layering independent containment.', 'Compute the precision of a screening scheme and read what a governance rule actually requires.'],
      terms: ['biocontainment', 'escape frequency', 'kill switch', 'dual use', 'sequence screening'],
      topics: T('4', ['Containment, Kill Switches and Escape Rates', 'Governance, Dual Use and Responsible Design']),
    },
  ],
};
