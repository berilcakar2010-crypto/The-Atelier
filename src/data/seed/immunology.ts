import type { CourseSpec } from '../build';

/**
 * Immunology: the barriers and cells of innate defence, antigens and the
 * structure and binding of antibodies, the development and selection of B
 * cells, antigen presentation and T cell activation, memory and vaccines,
 * and the disorders that follow when the system misfires or fails. Built
 * to the full standard (lesson, guided steps, six questions and a lab game
 * per topic), following the catalog’s six units with two topics each and a
 * third in the unit on disorders.
 *
 * Scope follows OpenStax “Microbiology” (Nina Parker, Mark Schneegurt,
 * Anh-Hue Thi Tu, Philip Lister and Brian M. Forster; CC BY-NC-SA 4.0),
 * cited by numbered section; wording, examples and questions are original.
 * The clinical material is taught as mechanism with the numbers attached
 * and is not advice for any individual.
 * Every numeric answer is recomputed by docs/verification/immunology_check.py.
 * Verification: docs/verification/immunology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const immunology: CourseSpec = {
  subject: {
    id: 'imm',
    name: 'Immunology',
    shortName: 'Immunology',
    description: 'The immune system in numbers: the barriers and chemical defences that stop most of what lands on us, phagocytes and the receptors that recognise a pathogen, the inflammatory response, antigen–antibody affinity and the assays that measure it, the combinatorics of V(D)J recombination and the size of the naive repertoire, affinity maturation and class switching, MHC presentation and T cell activation, the kinetics of a primary and a secondary response, vaccine efficacy and the herd-immunity threshold, and the hypersensitivities, autoimmune disorders, immunodeficiencies, transplant rejection and tumour immunology that follow when the system misfires.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Quantify the innate response: barrier clearance, phagocytosis, complement and the course of a fever.',
      'Compute antibody affinity, avidity and the detection limit of a binding assay.',
      'Count the repertoire that V(D)J recombination can build and follow its selection.',
      'Follow antigen presentation and T cell activation through their numbers.',
      'Compute vaccine efficacy, the herd-immunity threshold and the kinetics of memory.',
      'Reason quantitatively about hypersensitivity, autoimmunity, immunodeficiency, rejection and immunotherapy.',
    ],
    scope: 'Six units for a second university course, following the catalog’s units with two topics each and a third in the unit on disorders. Every topic pairs the core ideas with short calculations (rates, concentrations, affinities, counts and probabilities). The clinical material is mechanism with the numbers attached, not advice for any individual.',
    priorKnowledge: 'Cell Biology, Microbiology, exponentials and logarithms, and basic probability.',
    targetProficiency: 'An undergraduate course in general immunology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'immunology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'imm-ref-openstax', title: 'Microbiology', author: 'Nina Parker, Mark Schneegurt, Anh-Hue Thi Tu, Philip Lister and Brian M. Forster (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/microbiology/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'imm-c',
  courseTitle: 'Immunology',
  courseSummary: 'Six units from the skin inwards: innate defence, antibodies, B cells, T cells, memory and vaccines, and immune disorders, with every answer recomputed.',
  units: [
    {
      id: 'imm-u1', code: '1', title: 'Innate Immunity',
      summary: 'The barriers, chemicals and cells that act on anything, at once.',
      rationale: 'Almost every encounter ends here, before an antibody is ever made.',
      objectives: ['Quantify physical and chemical barriers and the clearance they achieve.', 'Follow pattern recognition, phagocytosis, complement and fever in numbers.'],
      terms: ['innate immunity', 'mucociliary escalator', 'complement', 'pattern recognition receptor', 'inflammation'],
      topics: T('1', ['Barriers and Chemical Defenses', 'Phagocytes, Recognition and Inflammation']),
    },
    {
      id: 'imm-u2', code: '2', title: 'Antigens and Antibodies', prereqs: ['imm-u1'],
      summary: 'What an antibody is, what it binds, and how tightly.',
      rationale: 'Everything adaptive is a binding problem, and binding has a number.',
      objectives: ['Describe antibody structure and the isotypes, and relate epitope to paratope.', 'Compute affinity, avidity, occupancy and the detection limit of an assay.'],
      terms: ['antigen', 'epitope', 'immunoglobulin', 'affinity', 'avidity'],
      topics: T('2', ['Antigens, Epitopes and Antibody Structure', 'Affinity, Avidity and Binding Assays']),
    },
    {
      id: 'imm-u3', code: '3', title: 'B Cells and Humoral Immunity', prereqs: ['imm-u2'],
      summary: 'Where the repertoire comes from, and how it is improved.',
      rationale: 'A few hundred gene segments are enough to recognise almost anything, and the count shows why.',
      objectives: ['Count the repertoire V(D)J recombination can build and follow its selection.', 'Follow affinity maturation and class switching through their rates.'],
      terms: ['V(D)J recombination', 'clonal selection', 'somatic hypermutation', 'affinity maturation', 'class switching'],
      topics: T('3', ['B Cell Development and the Repertoire', 'Affinity Maturation and Class Switching']),
    },
    {
      id: 'imm-u4', code: '4', title: 'T Cells and Cell-Mediated Immunity', prereqs: ['imm-u3'],
      summary: 'Presentation on MHC, and what a T cell does once it is activated.',
      rationale: 'A T cell never sees a whole antigen; it sees a peptide on a surface, and the numbers of that are strict.',
      objectives: ['Follow peptide loading on MHC class I and II and compute presentation densities.', 'Describe T cell activation, the effector subsets and the kinetics of killing.'],
      terms: ['major histocompatibility complex', 'antigen-presenting cell', 'helper T cell', 'cytotoxic T cell', 'costimulation'],
      topics: T('4', ['MHC and Antigen Presentation', 'T Cell Activation and Effector Function']),
    },
    {
      id: 'imm-u5', code: '5', title: 'Immunological Memory and Vaccines', prereqs: ['imm-u4'],
      summary: 'Why the second encounter is different, and how a vaccine buys it.',
      rationale: 'Memory is the whole point of adaptive immunity, and it is measurable as a titre and a half-life.',
      objectives: ['Compare the primary and secondary responses in lag, magnitude and isotype.', 'Compute vaccine efficacy, the herd-immunity threshold and antibody decay.'],
      terms: ['immunological memory', 'secondary response', 'antibody titre', 'vaccine efficacy', 'herd immunity'],
      topics: T('5', ['Memory and the Secondary Response', 'Vaccines, Efficacy and Coverage']),
    },
    {
      id: 'imm-u6', code: '6', title: 'Immune Disorders', prereqs: ['imm-u5'],
      summary: 'Hypersensitivity, autoimmunity, immunodeficiency, rejection and tumour immunology.',
      rationale: 'The same mechanisms that protect cause harm when they are aimed wrongly, and the quantities say how.',
      objectives: ['Classify the four hypersensitivities and quantify a type I response.', 'Reason about autoimmunity and immunodeficiency in rates and counts.', 'Compute HLA matching odds and the arithmetic of immunotherapy.'],
      terms: ['hypersensitivity', 'autoimmunity', 'immunodeficiency', 'graft rejection', 'immunotherapy'],
      topics: T('6', ['Hypersensitivities', 'Autoimmunity and Immunodeficiency', 'Transplantation and Tumour Immunology']),
    },
  ],
};
