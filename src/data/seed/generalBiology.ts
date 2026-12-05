import type { CourseSpec } from '../build';

/**
 * General Biology: a first university survey from the scientific method and
 * the chemistry of life to cells, energy, genetics, evolution, organisms and
 * ecosystems. Built to the full standard (lesson, guided steps, six questions
 * and a lab game per topic).
 *
 * Scope follows OpenStax “Biology 2e” by Mary Ann Clark, Matthew Douglas and
 * Jung Choi (CC BY-NC-SA 4.0, as its preface states), cited by numbered
 * section; wording, examples and questions are original. Every numeric
 * answer is recomputed by docs/verification/general_biology_check.py.
 * Verification: docs/verification/general-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const generalBiology: CourseSpec = {
  subject: {
    id: 'gbio',
    name: 'General Biology',
    shortName: 'Gen Bio',
    description: 'A first university survey of life: how biologists test ideas, the chemistry and molecules of life, cells and membranes, energy and metabolism, inheritance and gene expression, evolution, the form and function of plants and animals, and populations and ecosystems, with the numbers that make each idea quantitative.',
    level: 'AP / first-year university',
    category: 'Life sciences',
    objectives: [
      'Design controlled experiments and judge results with simple statistics.',
      'Relate the chemistry of water, carbon and macromolecules to biological function.',
      'Explain cell structure, membrane transport, energy flow and enzyme kinetics quantitatively.',
      'Predict inheritance, allele frequencies and phylogenies, and model populations and ecosystems.',
    ],
    scope: 'Eight units for a first university course, two topics each. Every topic pairs the core ideas with short calculations (probabilities, rates, energies and frequencies). Human disease and medicine are out of scope.',
    priorKnowledge: 'Secondary-school biology and chemistry, logarithms and simple algebra.',
    targetProficiency: 'A first-year university course in general biology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'general-biology', levels: ['foundation', 'intermediate', 'undergraduate'] },
    references: [
      { id: 'gbio-ref-openstax', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'gbio-c',
  courseTitle: 'General Biology',
  courseSummary: 'Eight units from the scientific method to ecosystems, with every answer recomputed.',
  units: [
    {
      id: 'gbio-u1', code: '1', title: 'The Study of Life',
      summary: 'How biologists ask and test questions, and how life is organised from atoms to the biosphere.',
      rationale: 'Every later unit rests on controlled experiments and on knowing the scale of what is studied.',
      objectives: ['Design a controlled experiment and judge it with a chi-square test.', 'Work with magnification, size and surface-to-volume ratios.'],
      terms: ['hypothesis', 'control group', 'chi-square', 'magnification', 'surface-area-to-volume ratio'],
      topics: T('1', ['Scientific Inquiry and Experimental Design', 'Levels of Organisation and Scale']),
    },
    {
      id: 'gbio-u2', code: '2', title: 'Chemistry and Molecules of Life', prereqs: ['gbio-u1'],
      summary: 'Atoms, isotopes, water, pH and carbon; carbohydrates, lipids, proteins and nucleic acids.',
      rationale: 'The properties of water and of a handful of polymers explain most of what cells do.',
      objectives: ['Use half-lives, pH and the heat capacity of water.', 'Relate monomers, bonds and masses of macromolecules.'],
      terms: ['isotope', 'pH', 'hydrogen bond', 'dehydration synthesis', 'macromolecule'],
      topics: T('2', ['Atoms, Water and Carbon', 'Biological Macromolecules']),
    },
    {
      id: 'gbio-u3', code: '3', title: 'Cells', prereqs: ['gbio-u2'],
      summary: 'Microscopy and cell size; prokaryotic and eukaryotic cells; membranes, diffusion, osmosis and active transport.',
      rationale: 'The cell is the unit of life, and its membrane decides what gets in and out.',
      objectives: ['Explain the limits on cell size and microscope resolution.', 'Predict diffusion, osmosis and active transport across membranes.'],
      terms: ['resolution', 'organelle', 'diffusion', 'water potential', 'active transport'],
      topics: T('3', ['Cell Size and Structure', 'Membranes and Transport']),
    },
    {
      id: 'gbio-u4', code: '4', title: 'Energy and Metabolism', prereqs: ['gbio-u3'],
      summary: 'Free energy, ATP and enzymes; cellular respiration, fermentation and photosynthesis.',
      rationale: 'Life runs on energy captured from light or food and spent through ATP.',
      objectives: ['Use ΔG, ATP coupling and Michaelis–Menten kinetics.', 'Account for the energy captured in respiration and photosynthesis.'],
      terms: ['free energy', 'ATP', 'enzyme', 'cellular respiration', 'photosynthesis'],
      topics: T('4', ['Energy, ATP and Enzymes', 'Cellular Respiration and Photosynthesis']),
    },
    {
      id: 'gbio-u5', code: '5', title: 'Genetics', prereqs: ['gbio-u3'],
      summary: 'Mendel’s laws and probability; DNA structure, replication, transcription and translation.',
      rationale: 'Inheritance links molecules to traits, and probability makes it predictable.',
      objectives: ['Predict offspring ratios and test them with chi-square.', 'Relate genome size, replication speed and the genetic code.'],
      terms: ['allele', 'segregation', 'independent assortment', 'replication fork', 'codon'],
      topics: T('5', ['Mendelian Inheritance', 'DNA Replication and Gene Expression']),
    },
    {
      id: 'gbio-u6', code: '6', title: 'Evolution and Diversity', prereqs: ['gbio-u5'],
      summary: 'Hardy–Weinberg equilibrium, selection and drift; speciation, molecular clocks and phylogenetic trees.',
      rationale: 'Evolution is the theory that ties all of biology together.',
      objectives: ['Compute allele and genotype frequencies and their change.', 'Estimate divergence times and count possible trees.'],
      terms: ['Hardy–Weinberg', 'genetic drift', 'natural selection', 'speciation', 'molecular clock'],
      topics: T('6', ['Population Genetics', 'Speciation and Phylogeny']),
    },
    {
      id: 'gbio-u7', code: '7', title: 'Plant and Animal Form and Function', prereqs: ['gbio-u3', 'gbio-u4'],
      summary: 'Plant tissues and water transport by water potential; animal tissues, body size, metabolic scaling and homeostasis.',
      rationale: 'Physics sets limits on how plants lift water and how animals balance heat and energy.',
      objectives: ['Use water potential and cohesion–tension to explain water flow.', 'Apply surface-to-volume and metabolic scaling to animals, and describe feedback.'],
      terms: ['water potential', 'xylem', 'transpiration', 'metabolic rate', 'homeostasis'],
      topics: T('7', ['Plant Form and Water Transport', 'Animal Form and Homeostasis']),
    },
    {
      id: 'gbio-u8', code: '8', title: 'Ecology', prereqs: ['gbio-u6'],
      summary: 'Population size, exponential and logistic growth; energy flow, trophic levels and biogeochemical cycles.',
      rationale: 'Populations and ecosystems obey simple quantitative rules that guide conservation.',
      objectives: ['Estimate population size and model its growth.', 'Trace energy through trophic levels and carbon through its cycle.'],
      terms: ['mark–recapture', 'carrying capacity', 'logistic growth', 'trophic level', 'net primary production'],
      topics: T('8', ['Population Ecology', 'Ecosystems and Energy Flow']),
    },
  ],
};
