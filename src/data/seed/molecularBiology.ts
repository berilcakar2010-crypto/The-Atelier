import type { CourseSpec } from '../build';

/**
 * Molecular Biology: DNA, RNA and protein, from the double helix and its
 * replication and repair to transcription, RNA processing, translation,
 * gene regulation in bacteria and eukaryotes, and the laboratory methods
 * built on them. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic), following the catalog’s eight units
 * with two topics each.
 *
 * Scope follows OpenStax “Biology 2e” by Mary Ann Clark, Matthew Douglas and
 * Jung Choi (CC BY-NC-SA 4.0, as its preface states), cited by numbered
 * section; wording, examples and questions are original. Every numeric
 * answer is recomputed by docs/verification/molecular_biology_check.py.
 * Verification: docs/verification/molecular-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const molecularBiology: CourseSpec = {
  subject: {
    id: 'molb',
    name: 'Molecular Biology',
    shortName: 'Mol Bio',
    description: 'DNA, RNA and protein: the structure and copying of DNA, its repair and recombination, transcription and RNA processing, the genetic code and the ribosome, how bacteria and eukaryotes regulate their genes, and the methods (PCR, gels and sequencing) that read them, with the numbers that make each idea quantitative.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Compute the sizes, rates and error rates of replication, transcription and translation.',
      'Use recombination frequencies and map functions to relate genetic and physical distance.',
      'Model gene expression as synthesis and decay, with repression, bursting and feedback.',
      'Plan and interpret PCR, gels and sequencing coverage quantitatively.',
    ],
    scope: 'Eight units for a second university course, following the catalog’s units with two topics each, and a third in unit 7 where the clinical side of the subject belongs. Every topic pairs the core ideas with short calculations (lengths, rates, probabilities and steady states). The clinical material is mechanism, not medical advice.',
    priorKnowledge: 'General Biology, Cell Biology, logarithms and simple probability.',
    targetProficiency: 'An undergraduate course in molecular biology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'molecular-biology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'molb-ref-openstax', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'molb-c',
  courseTitle: 'Molecular Biology',
  courseSummary: 'Eight units from the double helix to sequencing, with every answer recomputed.',
  units: [
    {
      id: 'molb-u1', code: '1', title: 'DNA Structure and Replication',
      summary: 'The double helix and the machinery that copies it.',
      rationale: 'Every later unit reads, copies or regulates this molecule.',
      objectives: ['Use helix geometry, base composition and melting temperatures.', 'Compute replication times from fork speeds and origins.'],
      terms: ['double helix', 'base pairing', 'melting temperature', 'replication fork', 'Okazaki fragment'],
      topics: T('1', ['DNA Structure', 'The Replication Machinery']),
    },
    {
      id: 'molb-u2', code: '2', title: 'DNA Repair and Recombination', prereqs: ['molb-u1'],
      summary: 'How cells keep copying errors rare and exchange DNA between homologues.',
      rationale: 'Accuracy and exchange both shape what is inherited.',
      objectives: ['Combine error rates of successive correction steps.', 'Convert between recombination frequency and map distance.'],
      terms: ['proofreading', 'mismatch repair', 'excision repair', 'homologous recombination', 'map distance'],
      topics: T('2', ['Mismatch and Excision Repair', 'Homologous Recombination']),
    },
    {
      id: 'molb-u3', code: '3', title: 'Transcription', prereqs: ['molb-u1'],
      summary: 'RNA polymerases, promoters and the rhythm of transcription in bacteria and eukaryotes.',
      rationale: 'Transcription is the first and most regulated step of gene expression.',
      objectives: ['Compute transcription times and steady-state mRNA levels.', 'Use the telegraph model of transcriptional bursting.'],
      terms: ['RNA polymerase', 'promoter', 'sigma factor', 'enhancer', 'transcriptional bursting'],
      topics: T('3', ['Prokaryotic Transcription', 'Eukaryotic Transcription']),
    },
    {
      id: 'molb-u4', code: '4', title: 'RNA Processing', prereqs: ['molb-u3'],
      summary: 'Capping, polyadenylation and splicing of eukaryotic pre-mRNA.',
      rationale: 'Processing decides which messages leave the nucleus and how long they last.',
      objectives: ['Follow a pre-mRNA to its mature length.', 'Count the isoforms that alternative splicing can make.'],
      terms: ['five-prime cap', 'poly(A) tail', 'intron', 'spliceosome', 'alternative splicing'],
      topics: T('4', ['Capping and Polyadenylation', 'Splicing']),
    },
    {
      id: 'molb-u5', code: '5', title: 'Translation', prereqs: ['molb-u4'],
      summary: 'The genetic code, tRNAs and the ribosome at work.',
      rationale: 'Translation turns sequence into function, at a high energy cost.',
      objectives: ['Use the code table and reading frames quantitatively.', 'Relate ribosome speed, accuracy and energy to protein output.'],
      terms: ['codon', 'reading frame', 'aminoacyl-tRNA synthetase', 'ribosome', 'polysome'],
      topics: T('5', ['The Genetic Code and tRNA', 'The Ribosome and Elongation']),
    },
    {
      id: 'molb-u6', code: '6', title: 'Gene Regulation in Prokaryotes', prereqs: ['molb-u3'],
      summary: 'Operons, repressors and inducers, attenuation and feedback.',
      rationale: 'Bacteria show the logic of gene regulation in its simplest form.',
      objectives: ['Compute repression from repressor numbers and affinities.', 'Compare response times with and without feedback.'],
      terms: ['operon', 'repressor', 'inducer', 'attenuation', 'negative feedback'],
      topics: T('6', ['The lac Operon', 'Attenuation and Feedback']),
    },
    {
      id: 'molb-u7', code: '7', title: 'Gene Regulation in Eukaryotes', prereqs: ['molb-u6'],
      summary: 'Chromatin and epigenetics, and control after transcription.',
      rationale: 'Eukaryotes regulate at every level from chromatin to protein turnover.',
      objectives: ['Count nucleosomes and CpG sites and follow methylation over divisions.', 'Use the two-stage model of mRNA and protein levels.'],
      terms: ['nucleosome', 'histone modification', 'DNA methylation', 'microRNA', 'protein degradation'],
      topics: T('7', ['Chromatin and Epigenetics', 'Post-transcriptional Regulation', 'Cancer and Gene Regulation']),
    },
    {
      id: 'molb-u8', code: '8', title: 'Molecular Techniques', prereqs: ['molb-u1', 'molb-u5'],
      summary: 'PCR and quantitative PCR, gels, restriction enzymes and sequencing coverage.',
      rationale: 'These methods are how the molecules of this course are measured.',
      objectives: ['Compute amplification, efficiencies and threshold cycles.', 'Size fragments on gels and plan sequencing coverage.'],
      terms: ['polymerase chain reaction', 'threshold cycle', 'gel electrophoresis', 'restriction enzyme', 'sequencing coverage'],
      topics: T('8', ['PCR and Quantitative PCR', 'Gels, Restriction Maps and Sequencing']),
    },
  ],
};
