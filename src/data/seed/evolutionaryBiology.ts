import type { CourseSpec } from '../build';

/**
 * Evolutionary Biology: the quantitative core of how populations change.
 * Seven units follow the catalog's own list — natural selection, drift
 * and gene flow, adaptation, speciation, phylogenetics, the history of
 * life and human evolution — with two topics each. Every topic pairs the
 * mechanism with the arithmetic an evolutionary biologist actually does:
 * breeder's equations, selection coefficients, Hardy-Weinberg
 * expectations, effective population sizes, cline widths, tree counts,
 * Jukes-Cantor distances, radiometric ages, diversification rates and
 * encephalization quotients.
 *
 * Scope follows one open text, cited by numbered section: OpenStax
 * “Biology 2e” (CC BY-NC-SA 4.0). Wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/evolutionary_biology_check.py.
 * Verification: docs/verification/evolutionary-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const evolutionaryBiology: CourseSpec = {
  subject: {
    id: 'evo',
    name: 'Evolutionary Biology',
    shortName: 'Evolutionary Biology',
    description: 'Evolution treated as a measurable process: heritable variation, the selection differential and the breeder’s equation that turns one into a response; relative fitness, selection coefficients and how fast an allele actually sweeps; the Hardy–Weinberg expectation as a null model and what a departure from it means; drift, the effective population size that governs it, and the small amount of gene flow that defeats it; how an adaptation is demonstrated rather than asserted, and the trade-offs and constraints that bound it; reproductive isolation, the modes of speciation and the arithmetic of combining barriers; hybrid zones, cline widths and speciation rates; characters, parsimony, the explosive count of possible trees and the Jukes–Cantor correction behind a molecular clock; radiometric dating, the incompleteness of the fossil record, mass extinctions and diversification rates; and the hominin record, encephalization, admixture and recent selection in human genomes.',
    level: 'AP / first-year university',
    category: 'Life sciences',
    objectives: [
      'Use the breeder’s equation to predict a response to selection and to estimate heritability from one.',
      'Compute selection coefficients, allele frequency change and the time an allele takes to sweep.',
      'Apply Hardy–Weinberg as a null model and compute effective population sizes, drift and gene flow.',
      'Demonstrate an adaptation with the comparative method, and quantify trade-offs and sexual selection.',
      'Combine reproductive barriers, compute cline widths and estimate speciation and diversification rates.',
      'Count trees, measure parsimony, correct a molecular distance and calibrate a clock.',
      'Date a fossil radiometrically, quantify the record’s incompleteness, and read the hominin and genomic evidence for human evolution.',
    ],
    scope: 'Seven units for a first university course, following the catalog’s units, with two topics each. Every topic is quantitative: the mechanism is explained and then made to predict a number, and the note says where the prediction stops being reliable. The emphasis throughout is that evolution is a measurement problem — the models are simple, and what is hard is estimating their parameters from what the world leaves behind.',
    priorKnowledge: 'Genetics & Genomics, and algebra at the level of logarithms, exponentials and a variance.',
    targetProficiency: 'A first university or AP-level course in evolutionary biology.',
    weeklyHours: 6,
    emblem: 'leaf',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'evolutionary-biology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'evo-ref-bio2e', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'evo-c',
  courseTitle: 'Evolutionary Biology',
  courseSummary: 'Seven units from a selection differential to a human genome, with every answer recomputed.',
  units: [
    {
      id: 'evo-u1', code: '1', title: 'Natural Selection',
      summary: 'What selection needs in order to work, and how fast it works when it has it.',
      rationale: 'Selection is the one evolutionary mechanism that produces fit, and its rate is a calculation rather than a story.',
      objectives: ['Predict a response to selection from heritability and a selection differential.', 'Compute selection coefficients and the time an allele takes to change frequency.'],
      terms: ['heritable variation', 'selection differential', 'breeder’s equation', 'relative fitness', 'selection coefficient'],
      topics: T('1', ['Variation, Heritability and the Breeder’s Equation', 'Fitness, Selection Coefficients and the Rate of Change']),
    },
    {
      id: 'evo-u2', code: '2', title: 'Genetic Drift and Gene Flow', prereqs: ['evo-u1'],
      summary: 'The null model, the sampling noise around it, and the migration that erases a difference.',
      rationale: 'Most of what a population does is not selection, and knowing the null is what lets you recognise when it is.',
      objectives: ['Use Hardy–Weinberg as a null model and test a departure from it.', 'Compute effective population size, the decay of heterozygosity and the effect of gene flow.'],
      terms: ['Hardy–Weinberg equilibrium', 'genetic drift', 'effective population size', 'gene flow', 'fixation'],
      topics: T('2', ['Hardy–Weinberg and the Null Model', 'Drift, Effective Population Size and Gene Flow']),
    },
    {
      id: 'evo-u3', code: '3', title: 'Adaptation', prereqs: ['evo-u1'],
      summary: 'How a trait is shown to be an adaptation, and what stops it being a better one.',
      rationale: 'Calling a trait adaptive is a hypothesis with a test, and most of the discipline’s rigour lives in that test.',
      objectives: ['Use the comparative method and independent contrasts to test an adaptive hypothesis.', 'Quantify trade-offs, the opportunity for selection and a Bateman gradient.'],
      terms: ['adaptation', 'independent contrasts', 'exaptation', 'trade-off', 'sexual selection'],
      topics: T('3', ['Demonstrating Adaptation and the Comparative Method', 'Trade-offs, Constraint and Sexual Selection']),
    },
    {
      id: 'evo-u4', code: '4', title: 'Speciation', prereqs: ['evo-u2'],
      summary: 'What divides two populations, how much each barrier contributes, and how long it takes.',
      rationale: 'Species are where the continuous process of evolution produces a discontinuous result, and the arithmetic of barriers is how that is measured.',
      objectives: ['Classify reproductive barriers and combine their contributions to total isolation.', 'Compute cline widths, selection against hybrids and speciation rates.'],
      terms: ['reproductive isolation', 'prezygotic barrier', 'allopatric speciation', 'hybrid zone', 'reinforcement'],
      topics: T('4', ['Reproductive Isolation and Modes of Speciation', 'Hybrid Zones, Reinforcement and Rates']),
    },
    {
      id: 'evo-u5', code: '5', title: 'Phylogenetics', prereqs: ['evo-u4'],
      summary: 'Building a tree from characters, and reading a date off a molecule.',
      rationale: 'Every comparative claim rests on a tree, so how trees are built and how badly they can mislead is foundational rather than technical.',
      objectives: ['Count possible trees, score parsimony and measure homoplasy.', 'Correct an observed sequence difference and calibrate a molecular clock.'],
      terms: ['synapomorphy', 'homoplasy', 'parsimony', 'molecular clock', 'bootstrap'],
      topics: T('5', ['Characters, Parsimony and Counting Trees', 'Molecular Clocks and Corrected Distances']),
    },
    {
      id: 'evo-u6', code: '6', title: 'History of Life', prereqs: ['evo-u5'],
      summary: 'What the rocks record, what they leave out, and the rates you can still recover.',
      rationale: 'The fossil record is the only direct evidence of the past, and using it well means quantifying what it is missing.',
      objectives: ['Date a sample radiometrically and quantify the record’s sampling incompleteness.', 'Compute extinction, origination and diversification rates and recovery times.'],
      terms: ['radiometric dating', 'half-life', 'preservation bias', 'mass extinction', 'diversification rate'],
      topics: T('6', ['Fossils, Dating and an Incomplete Record', 'Mass Extinctions and Diversification Rates']),
    },
    {
      id: 'evo-u7', code: '7', title: 'Human Evolution', prereqs: ['evo-u6'],
      summary: 'The same tools, applied to one lineage with unusually good data.',
      rationale: 'Human evolution is where the fossil, archaeological and genomic records overlap, so it is the best test of whether the methods agree.',
      objectives: ['Compute encephalization quotients and read the hominin fossil and tool record.', 'Quantify admixture, introgressed block lengths and recent selection from genomes.'],
      terms: ['hominin', 'bipedalism', 'encephalization quotient', 'admixture', 'selective sweep'],
      topics: T('7', ['The Hominin Record and Brain Size', 'Genomes, Admixture and Recent Selection']),
    },
  ],
};
