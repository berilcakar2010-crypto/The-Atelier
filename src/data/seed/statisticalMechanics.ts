import type { CourseSpec } from '../build';

/**
 * Statistical Mechanics: thermodynamics derived from microscopic states —
 * counting states, Boltzmann statistics, the three ensembles, quantum
 * statistics, and phase transitions in the Ising model.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows Daniel Arovas’s Thermodynamics and Statistical Mechanics
 * (LibreTexts) and David Tong’s Lectures on Statistical Physics (Cambridge),
 * cited by chapter; wording, examples and questions are original. Every
 * numeric answer is recomputed by docs/verification/statistical_mechanics_check.py.
 * Verification: docs/verification/statistical-mechanics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const statisticalMechanics: CourseSpec = {
  subject: {
    id: 'sm',
    name: 'Statistical Mechanics',
    shortName: 'Statistical Mechanics',
    description: 'Thermodynamics derived from microscopic states: counting microstates and Boltzmann’s entropy, two-state systems, the Boltzmann factor and the partition function, equipartition, the microcanonical, canonical and grand canonical ensembles, Fermi–Dirac and Bose–Einstein statistics with blackbody radiation and degenerate gases, and phase transitions through the Ising model, mean-field theory and critical exponents.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Count microstates and compute the Boltzmann entropy S = k ln Ω.',
      'Use the Boltzmann factor and the partition function to find averages, free energies and heat capacities.',
      'Apply the equipartition theorem and recognise where it fails.',
      'Choose between the microcanonical, canonical and grand canonical ensembles and compute fluctuations.',
      'Use Fermi–Dirac and Bose–Einstein statistics for blackbody radiation, metals and Bose condensates.',
      'Analyse the Ising model exactly in one dimension and in mean-field theory, and interpret critical exponents.',
    ],
    scope: 'Five units for advanced undergraduates and beginning graduate students after Thermodynamics and Probability Theory. SI units, with k = 1.381 × 10⁻²³ J/K (8.617 × 10⁻⁵ eV/K). Non-equilibrium statistical mechanics and the renormalisation group are outside the course.',
    priorKnowledge: 'Thermodynamics, Probability Theory and introductory quantum mechanics.',
    targetProficiency: 'A first graduate course in statistical mechanics for physics and chemistry students.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-class', courseId: 'statistical-mechanics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'sm-ref-arovas', title: 'Thermodynamics and Statistical Mechanics', author: 'Daniel Arovas, UC San Diego (LibreTexts; licence tag CC BY-NC-SA)', url: 'https://phys.libretexts.org/Bookshelves/Thermodynamics_and_Statistical_Mechanics/Thermodynamics_and_Statistical_Mechanics_(Arovas)', note: 'Cited by chapter for probability, ensembles, noninteracting quantum systems and mean-field theory.' },
      { id: 'sm-ref-tong', title: 'Lectures on Statistical Physics', author: 'David Tong, University of Cambridge (no licence stated; cited and linked only)', url: 'https://davidtong.org/teaching/statistical-physics/', note: 'Cited by chapter for the fundamentals, classical gases, quantum gases and phase transitions.' },
    ],
  },
  courseId: 'sm-c',
  courseTitle: 'Statistical Mechanics',
  courseSummary: 'Five units from counting coins to critical exponents, with every answer recomputed.',
  units: [
    {
      id: 'sm-u1', code: '1', title: 'Microstates and Macrostates',
      summary: 'Counting states, Boltzmann’s entropy and the two-state paramagnet.',
      rationale: 'Entropy is a count: everything in the course starts from Ω.',
      objectives: ['Count microstates of coins, spins and Einstein solids.', 'Compute S = k ln Ω and temperature from 1/T = ∂S/∂U.', 'Analyse a two-state paramagnet.'],
      terms: ['microstate', 'macrostate', 'multiplicity', 'Boltzmann entropy', 'Stirling’s approximation', 'paramagnet'],
      topics: T('1', ['Counting States', 'Statistical Definition of Entropy', 'Two-State Systems']),
    },
    {
      id: 'sm-u2', code: '2', title: 'Boltzmann Statistics', prereqs: ['sm-u1'],
      summary: 'The Boltzmann factor, the partition function and equipartition.',
      rationale: 'At fixed temperature one exponential, e^(−E/kT), decides every probability.',
      objectives: ['Use Boltzmann factors for populations and the barometric formula.', 'Derive averages and free energies from Z.', 'Apply equipartition and find when it fails.'],
      terms: ['Boltzmann factor', 'partition function', 'degeneracy', 'Helmholtz free energy', 'equipartition', 'freeze-out'],
      topics: T('2', ['Boltzmann Factor', 'Partition Function', 'Equipartition']),
    },
    {
      id: 'sm-u3', code: '3', title: 'Ensembles', prereqs: ['sm-u2'],
      summary: 'The microcanonical, canonical and grand canonical ensembles and their fluctuations.',
      rationale: 'Each ensemble fixes what an experiment fixes; for large systems they agree.',
      objectives: ['Use equal a priori probabilities at fixed energy.', 'Compute canonical averages and energy fluctuations.', 'Use the grand partition function for particle exchange.'],
      terms: ['microcanonical ensemble', 'canonical ensemble', 'grand canonical ensemble', 'reservoir', 'fluctuation', 'thermal wavelength'],
      topics: T('3', ['Microcanonical Ensemble', 'Canonical Ensemble', 'Grand Canonical Ensemble']),
    },
    {
      id: 'sm-u4', code: '4', title: 'Quantum Statistics', prereqs: ['sm-u3'],
      summary: 'Fermi–Dirac and Bose–Einstein distributions, blackbody radiation and degenerate gases.',
      rationale: 'Identical quantum particles change the counting, and with it metals, stars and lasers.',
      objectives: ['Use the Fermi–Dirac and Bose–Einstein occupancies and their classical limit.', 'Derive Wien’s and Stefan–Boltzmann’s laws from Planck’s spectrum.', 'Compute Fermi energies and Bose condensation temperatures.'],
      terms: ['fermion', 'boson', 'occupation number', 'Planck spectrum', 'Fermi energy', 'Bose–Einstein condensation'],
      topics: T('4', ['Fermi–Dirac and Bose–Einstein Distributions', 'Blackbody Radiation', 'Degenerate Gases']),
    },
    {
      id: 'sm-u5', code: '5', title: 'Phase Transitions', prereqs: ['sm-u3'],
      summary: 'The Ising model, mean-field theory and critical phenomena.',
      rationale: 'Interactions between many simple parts produce sharp transitions with universal exponents.',
      objectives: ['Solve the one-dimensional Ising model and state Onsager’s result.', 'Derive and solve the mean-field self-consistency equation.', 'Use critical exponents and scaling relations.'],
      terms: ['Ising model', 'order parameter', 'mean-field theory', 'critical temperature', 'critical exponent', 'universality'],
      topics: T('5', ['Ising Model', 'Mean-Field Theory', 'Critical Phenomena']),
    },
  ],
};
