import type { CourseSpec } from '../build';

/**
 * Quantum Field Theory: Lagrangian fields and the Klein–Gordon equation,
 * Noether’s theorem, the free scalar field as oscillators, Fock space, the
 * propagator, the S-matrix and Wick’s theorem, Feynman rules,
 * cross-sections and decays, the Dirac equation and field, QED processes,
 * divergences and regularisation, and running couplings. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows David Tong’s Cambridge lecture notes on Quantum Field
 * Theory, John Collins’ Renormalization (Cambridge, open access) and the
 * renormalization chapter of Daniel Arovas’ Thermodynamics and Statistical
 * Mechanics (LibreTexts), cited by chapter or section; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/quantum_field_theory_check.py.
 * Verification: docs/verification/quantum-field-theory.md.
 */
const T = (unit: string, titles: string[], minutes = 55) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const quantumFieldTheory: CourseSpec = {
  subject: {
    id: 'qft',
    name: 'Quantum Field Theory',
    shortName: 'QFT',
    description: 'The language of particle physics: fields built from Lagrangians and symmetries, quantised into particles, made to interact through Feynman diagrams, applied to electrons and photons in QED, and tamed by renormalisation and running couplings.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Write Lagrangian densities, derive field equations and find conserved currents with Noether’s theorem.',
      'Quantise the free scalar field as a set of oscillators and build its Fock space.',
      'Use Wick’s theorem and Feynman rules to compute amplitudes, symmetry factors, cross-sections and decay rates.',
      'Use the Dirac equation, gamma-matrix traces and the anticommuting Dirac field.',
      'Compute tree-level QED cross-sections and the leading anomalous magnetic moment.',
      'Count divergences by power counting and run couplings with the renormalisation group.',
    ],
    scope: 'Five units for students who have taken Quantum Mechanics and Special Relativity. Natural units ħ = c = 1, with the metric (+, −, −, −); conversions use ħc = 197.327 MeV fm and (ħc)² = 0.3894 GeV² mb. Loop integrals are discussed and power-counted but not evaluated in full; non-abelian gauge theory is previewed only through the running of α_s.',
    priorKnowledge: 'Quantum mechanics (harmonic oscillator, ladder operators, perturbation theory) and special relativity (four-vectors, invariants).',
    targetProficiency: 'A first graduate course in quantum field theory.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'quantum-field-theory', levels: ['graduate'] },
    references: [
      { id: 'qft-ref-tong', title: 'Quantum Field Theory', author: 'David Tong, University of Cambridge (lecture notes; no licence stated, linked only)', url: 'https://davidtong.org/teaching/quantum-field-theory/', note: 'Cited by chapter.' },
      { id: 'qft-ref-collins', title: 'Renormalization', author: 'John C. Collins (Cambridge University Press, open access; CC BY-NC-ND 4.0)', url: 'https://library.oapen.org/bitstream/20.500.12657/64008/1/9781009401807.pdf', note: 'Cited by chapter.' },
      { id: 'qft-ref-arovas', title: 'Thermodynamics and Statistical Mechanics', author: 'Daniel Arovas (LibreTexts edition; CC BY-NC-SA)', url: 'https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Thermodynamics_and_Statistical_Mechanics_(Arovas)/09%3A_Renormalization/9.01%3A_The_Program_of_Renormalization', note: 'Cited for section 9.1 “The Program of Renormalization”.' },
    ],
  },
  courseId: 'qft-c',
  courseTitle: 'Quantum Field Theory',
  courseSummary: 'Five units from the Klein–Gordon field to running couplings, with every answer recomputed.',
  units: [
    {
      id: 'qft-u1', code: '1', title: 'Classical Field Theory',
      summary: 'Lagrangian fields and the Klein–Gordon equation; symmetries and Noether’s theorem.',
      rationale: 'Relativity and quantum mechanics together need fields, and fields are organised by Lagrangians and their symmetries.',
      objectives: ['Derive field equations from a Lagrangian density and use natural units.', 'Find conserved currents and the energy–momentum tensor.'],
      terms: ['Lagrangian density', 'Klein–Gordon equation', 'natural units', 'Noether current', 'energy–momentum tensor'],
      topics: T('1', ['Lagrangian Field Theory and the Klein–Gordon Equation', 'Symmetries and Noether’s Theorem']),
    },
    {
      id: 'qft-u2', code: '2', title: 'Canonical Quantisation', prereqs: ['qft-u1'],
      summary: 'The free scalar field as oscillators; particles and Fock space; causality and the propagator.',
      rationale: 'Quantising each mode of a free field as an oscillator turns its excitations into particles.',
      objectives: ['Expand a free field in creation and annihilation operators and treat its zero-point energy.', 'Build multiparticle states and count them.', 'Use the Feynman propagator and the Yukawa potential.'],
      terms: ['creation operator', 'zero-point energy', 'Casimir effect', 'Fock space', 'Feynman propagator', 'Yukawa potential'],
      topics: T('2', ['The Free Scalar Field as Oscillators', 'Particles and Fock Space', 'Causality and the Propagator']),
    },
    {
      id: 'qft-u3', code: '3', title: 'Interactions and Feynman Diagrams', prereqs: ['qft-u2'],
      summary: 'The interaction picture and the S-matrix; Feynman rules; cross-sections and decay rates.',
      rationale: 'Perturbation theory in a coupling turns into pictures, and the pictures into measurable rates.',
      objectives: ['Expand the S-matrix with Dyson’s formula and Wick’s theorem.', 'Apply Feynman rules, Mandelstam variables and symmetry factors.', 'Turn amplitudes into cross-sections and widths into lifetimes.'],
      terms: ['S-matrix', 'Wick’s theorem', 'Feynman rules', 'Mandelstam variables', 'symmetry factor', 'decay width'],
      topics: T('3', ['The Interaction Picture and the S-Matrix', 'Feynman Rules', 'Cross-Sections and Decay Rates']),
    },
    {
      id: 'qft-u4', code: '4', title: 'Quantum Electrodynamics', prereqs: ['qft-u3'],
      summary: 'The Dirac equation; quantising the Dirac field; QED processes.',
      rationale: 'Electrons need a spinor field that anticommutes, and coupling it to photons gives the most precisely tested theory in physics.',
      objectives: ['Use gamma matrices, spinors and the Dirac energy–momentum relation.', 'Quantise with anticommutators and explain spin–statistics.', 'Compute tree-level QED cross-sections and the leading g − 2.'],
      terms: ['Dirac equation', 'gamma matrices', 'anticommutator', 'spin–statistics', 'fine-structure constant', 'anomalous magnetic moment'],
      topics: T('4', ['The Dirac Equation', 'Quantising the Dirac Field', 'QED Processes']),
    },
    {
      id: 'qft-u5', code: '5', title: 'Renormalisation', prereqs: ['qft-u4'],
      summary: 'Loops, divergences and regularisation; running couplings and the renormalisation group.',
      rationale: 'Loop diagrams diverge, and absorbing the divergences into measured parameters makes couplings depend on scale.',
      objectives: ['Count superficial divergences and mass dimensions of couplings.', 'Run QED and QCD couplings at one loop.'],
      terms: ['loop diagram', 'superficial degree of divergence', 'regularisation', 'renormalisable', 'running coupling', 'asymptotic freedom'],
      topics: T('5', ['Loops, Divergences and Regularisation', 'Running Couplings and the Renormalisation Group']),
    },
  ],
};
