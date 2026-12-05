import type { CourseSpec } from '../build';

/**
 * Developmental Biology: how one cell becomes an organism, from fertilisation
 * and cleavage through axis formation, morphogen gradients and organogenesis
 * to stem cells, regeneration and evo-devo. Built to the full standard
 * (lesson, guided steps, six questions and a lab game per topic), following
 * the catalog’s six units, with two topics each and a third where the clinical side belongs.
 *
 * Scope follows Ajna Rivera, “Evolutionary Developmental Biology” (University
 * of the Pacific, CC BY-NC-SA 4.0), cited by numbered chapter, and OpenStax
 * “Biology 2e” (CC BY-NC-SA 4.0) by numbered section; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/developmental_biology_check.py.
 * Verification: docs/verification/developmental-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const developmentalBiology: CourseSpec = {
  subject: {
    id: 'dev',
    name: 'Developmental Biology',
    shortName: 'Development',
    description: 'How a single fertilised cell becomes an organism: egg activation and the blocks to polyspermy, cleavage and gastrulation, assisted reproduction, maternal determinants and the organizer, morphogen gradients and positional information, the segmentation clock, the limb and the critical periods of human pregnancy, stem cells and regeneration, and the evo-devo of Hox genes, allometry and novelty, each with the numbers that make the mechanism quantitative.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Follow an embryo from fertilisation through cleavage and gastrulation in numbers.',
      'Model morphogen gradients and read positional information from them.',
      'Reason quantitatively about the segmentation clock, the limb and stem-cell pools.',
      'Connect developmental mechanisms to evolutionary change through Hox genes and allometry.',
      'Apply the same reasoning to assisted reproduction and to the critical periods of human pregnancy.',
    ],
    scope: 'Six units for a second university course, following the catalog’s units, with two topics each and a third where the clinical side of the subject belongs. Every topic pairs the core ideas with short calculations (geometry, gradients, rates and growth laws). The clinical material is mechanism, not medical advice.',
    priorKnowledge: 'General Biology, Cell Biology and Molecular Biology, exponentials and logarithms.',
    targetProficiency: 'An undergraduate course in developmental biology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'developmental-biology', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'dev-ref-rivera', title: 'Evolutionary Developmental Biology', author: 'Ajna Rivera (University of the Pacific; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the LibreTexts page states)', url: 'https://bio.libretexts.org/Bookshelves/Evolutionary_Developmental_Biology/Book%3A_Evolutionary_Developmental_Biology_(Rivera)', note: 'Cited by numbered chapter; the book has no numbered sections.' },
      { id: 'dev-ref-openstax', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'dev-c',
  courseTitle: 'Developmental Biology',
  courseSummary: 'Six units from the fertilised egg to evo-devo, clinical embryology included, with every answer recomputed.',
  units: [
    {
      id: 'dev-u1', code: '1', title: 'Fertilisation and Early Development',
      summary: 'Egg activation, the blocks to polyspermy, cleavage, gastrulation and assisted reproduction.',
      rationale: 'Everything later rests on how the egg is activated and how its cells are first divided up.',
      objectives: ['Explain egg activation and the two blocks to polyspermy in numbers.', 'Follow cleavage and the movements of gastrulation.'],
      terms: ['fertilisation', 'polyspermy', 'calcium wave', 'cleavage', 'gastrulation'],
      topics: T('1', ['Fertilisation and Egg Activation', 'Cleavage and Gastrulation', 'Assisted Reproduction and Fertility']),
    },
    {
      id: 'dev-u2', code: '2', title: 'Axis Formation', prereqs: ['dev-u1'],
      summary: 'Maternal determinants, cortical rotation and the organizer.',
      rationale: 'The embryo’s axes are set before most of its own genes are switched on.',
      objectives: ['Explain how maternal determinants and cortical rotation set the dorsal side.', 'Describe the organizer and the induction it carries out.'],
      terms: ['maternal determinant', 'cortical rotation', 'organizer', 'induction', 'competence'],
      topics: T('2', ['Maternal Determinants and Cortical Rotation', 'The Organizer and Induction']),
    },
    {
      id: 'dev-u3', code: '3', title: 'Morphogens and Patterning', prereqs: ['dev-u2'],
      summary: 'Gradients, thresholds and positional information.',
      rationale: 'A gradient turns one signal into many cell fates, and it can be written down.',
      objectives: ['Derive the length scale of a synthesis–diffusion–degradation gradient.', 'Read fate boundaries off a gradient and judge how precise they are.'],
      terms: ['morphogen', 'gradient', 'threshold', 'positional information', 'scaling'],
      topics: T('3', ['Morphogen Gradients', 'Positional Information and the French Flag']),
    },
    {
      id: 'dev-u4', code: '4', title: 'Organogenesis', prereqs: ['dev-u3'],
      summary: 'The segmentation clock, the vertebrate limb and human pregnancy.',
      rationale: 'Somites and limbs are the two best-measured organ-forming systems.',
      objectives: ['Relate the clock period and the wavefront speed to somite size and number.', 'Explain limb patterning along its three axes.'],
      terms: ['somite', 'segmentation clock', 'wavefront', 'apical ectodermal ridge', 'zone of polarizing activity'],
      topics: T('4', ['Somites and the Segmentation Clock', 'Limb Development', 'Human Pregnancy and Birth Defects']),
    },
    {
      id: 'dev-u5', code: '5', title: 'Stem Cells and Regeneration', prereqs: ['dev-u4'],
      summary: 'Potency, niches, regeneration and reprogramming.',
      rationale: 'Development does not stop at birth: some tissues keep rebuilding themselves.',
      objectives: ['Model a stem-cell pool kept steady by symmetric or asymmetric division.', 'Compare regeneration in animals with reprogramming in culture.'],
      terms: ['potency', 'stem cell niche', 'asymmetric division', 'blastema', 'reprogramming'],
      topics: T('5', ['Potency and the Stem Cell Niche', 'Regeneration and Reprogramming']),
    },
    {
      id: 'dev-u6', code: '6', title: 'Evo-Devo', prereqs: ['dev-u5'],
      summary: 'The genetic toolkit, allometry and evolutionary novelty.',
      rationale: 'Changes in when and where development happens are how new forms arise.',
      objectives: ['Explain Hox clusters, colinearity and the conserved toolkit.', 'Use allometry and heterochrony to describe changes in shape.'],
      terms: ['Hox gene', 'colinearity', 'genetic toolkit', 'heterochrony', 'allometry'],
      topics: T('6', ['Hox Genes and the Genetic Toolkit', 'Heterochrony, Allometry and Novelty']),
    },
  ],
};
