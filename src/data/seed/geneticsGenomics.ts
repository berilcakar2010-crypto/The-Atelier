import type { CourseSpec } from '../build';

/**
 * Genetics & Genomics: inheritance from Mendel's laws and linkage maps to
 * quantitative and population genetics, the structure of genomes, genomic
 * data, and gene editing. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic), following the catalog’s seven units
 * with two topics each.
 *
 * Scope follows OpenStax “Biology 2e” by Mary Ann Clark, Matthew Douglas and
 * Jung Choi (CC BY-NC-SA 4.0, as its preface states), cited by numbered
 * section; wording, examples and questions are original. Every numeric
 * answer is recomputed by docs/verification/genetics_genomics_check.py.
 * Verification: docs/verification/genetics-genomics.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const geneticsGenomics: CourseSpec = {
  subject: {
    id: 'ggen',
    name: 'Genetics & Genomics',
    shortName: 'Genetics',
    description: 'Inheritance from Mendel to genomes: segregation and assortment with chi-square tests, sex linkage and three-point maps, polygenic traits and heritability, Hardy–Weinberg, drift and selection, genome size and gene families, assembly and expression data, and CRISPR editing and gene drives, with the numbers that make each idea quantitative.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Compute probabilities of offspring and test ratios with chi-square.',
      'Build genetic maps and estimate heritability and responses to selection.',
      'Model allele frequencies under Hardy–Weinberg, drift and selection.',
      'Read genome statistics, assemblies and expression data, and reason about editing outcomes.',
    ],
    scope: 'Seven units for a second university course, following the catalog’s units with two topics each, and a third in units 2 and 6 where the clinical side of the subject belongs. Every topic pairs the core ideas with short calculations (probabilities, maps, variances and frequencies). The clinical material is mechanism, not medical advice.',
    priorKnowledge: 'General Biology, Molecular Biology, logarithms and basic probability and statistics.',
    targetProficiency: 'An undergraduate course in genetics and genomics.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'genetics-genomics', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'ggen-ref-openstax', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'ggen-c',
  courseTitle: 'Genetics & Genomics',
  courseSummary: 'Seven units from Mendel to gene editing, with every answer recomputed.',
  units: [
    {
      id: 'ggen-u1', code: '1', title: 'Mendelian Genetics',
      summary: 'Segregation, independent assortment and how to test ratios.',
      rationale: 'Mendel’s laws are the base of every later calculation.',
      objectives: ['Compute offspring probabilities with the product and sum rules.', 'Test observed ratios with chi-square.'],
      terms: ['allele', 'segregation', 'independent assortment', 'chi-square test', 'test cross'],
      topics: T('1', ['Segregation and Probability', 'Independent Assortment and Chi-Square']),
    },
    {
      id: 'ggen-u2', code: '2', title: 'Chromosomes and Linkage', prereqs: ['ggen-u1'],
      summary: 'Sex linkage and mapping genes along chromosomes.',
      rationale: 'Genes sit on chromosomes, which explains linkage and sex-linked patterns.',
      objectives: ['Predict X-linked inheritance in crosses and populations.', 'Build three-point maps and measure interference.'],
      terms: ['sex chromosome', 'hemizygous', 'genetic map', 'double crossover', 'interference'],
      topics: T('2', ['Sex Linkage', 'Three-Point Mapping', 'Inherited Disorders and Pedigrees']),
    },
    {
      id: 'ggen-u3', code: '3', title: 'Quantitative Genetics', prereqs: ['ggen-u1'],
      summary: 'Polygenic traits, heritability and the response to selection.',
      rationale: 'Most traits vary continuously because many genes and the environment add up.',
      objectives: ['Relate the number of loci to phenotypic classes and variance.', 'Use the breeder’s equation.'],
      terms: ['polygenic trait', 'additive effect', 'heritability', 'selection differential', 'response to selection'],
      topics: T('3', ['Polygenic Traits', 'Heritability and Response to Selection']),
    },
    {
      id: 'ggen-u4', code: '4', title: 'Population Genetics', prereqs: ['ggen-u1'],
      summary: 'Hardy–Weinberg, drift, selection and the fate of new alleles.',
      rationale: 'Evolution is change in allele frequencies.',
      objectives: ['Test Hardy–Weinberg proportions.', 'Compute drift, fixation probabilities and divergence.'],
      terms: ['allele frequency', 'Hardy–Weinberg equilibrium', 'genetic drift', 'effective population size', 'fixation probability'],
      topics: T('4', ['Hardy–Weinberg Equilibrium', 'Drift, Selection and Divergence']),
    },
    {
      id: 'ggen-u5', code: '5', title: 'Genome Structure', prereqs: ['ggen-u4'],
      summary: 'Genome size and content, gene families and transposons.',
      rationale: 'Genomes are far more than their genes.',
      objectives: ['Compare gene densities and coding fractions.', 'Date duplications and model transposon spread.'],
      terms: ['genome size', 'gene density', 'repetitive DNA', 'paralog', 'transposable element'],
      topics: T('5', ['Genome Size and Content', 'Gene Families and Transposons']),
    },
    {
      id: 'ggen-u6', code: '6', title: 'Sequencing and Genomics', prereqs: ['ggen-u5'],
      summary: 'Assembling genomes and reading expression data.',
      rationale: 'Genomic data are only as good as their assembly and statistics.',
      objectives: ['Compute N50, k-mer counts and alignment scores.', 'Control false positives in genome-wide tests.'],
      terms: ['contig', 'N50', 'k-mer', 'fold change', 'false discovery rate'],
      topics: T('6', ['Assembly and Alignment', 'Expression Profiling and Multiple Testing', 'Clinical Genomics and Genetic Testing']),
    },
    {
      id: 'ggen-u7', code: '7', title: 'Gene Editing', prereqs: ['ggen-u5', 'ggen-u6'],
      summary: 'CRISPR–Cas9 targeting, editing outcomes and gene drives.',
      rationale: 'Editing turns genome knowledge into precise changes.',
      objectives: ['Estimate PAM and off-target frequencies.', 'Predict editing outcomes and gene-drive spread.'],
      terms: ['guide RNA', 'PAM', 'off-target site', 'homology-directed repair', 'gene drive'],
      topics: T('7', ['CRISPR–Cas9 Targeting', 'Editing Outcomes and Gene Drives']),
    },
  ],
};
