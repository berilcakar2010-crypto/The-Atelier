import type { CourseSpec } from '../build';

/**
 * Physical Chemistry: the physics of chemical systems, taught so that
 * every law is used to compute something and then told where it stops
 * working. Six units follow the catalog's own list — chemical
 * thermodynamics, chemical equilibrium, chemical kinetics, quantum
 * chemistry, spectroscopy and statistical thermodynamics — with two
 * topics each.
 *
 * Scope follows one open text, cited by numbered section: “Physical
 * Chemistry (LibreTexts)” (CC BY-NC-SA 4.0), whose section titles were
 * read from the book's own chapter pages. Wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/physical_chemistry_check.py.
 * Verification: docs/verification/physical-chemistry.md.
 */
const T = (unit: string, titles: string[], minutes = 60) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const physicalChemistry: CourseSpec = {
  subject: {
    id: 'pchem',
    name: 'Physical Chemistry',
    shortName: 'Physical Chem',
    description: 'Physical chemistry as calculation: work, heat and the first law applied to real expansions, and the entropy, Gibbs energy and Maxwell relations that decide direction; equilibrium constants from Gibbs energies of formation and their temperature dependence through van ’t Hoff, and phase equilibria from Clausius–Clapeyron with the colligative properties that follow; rate laws fitted to data, and mechanisms tested by the steady-state approximation, Arrhenius and transition-state theory; the Schrödinger equation solved for a particle in a box with the postulates that give it meaning, then the harmonic oscillator, the rigid rotor and the hydrogen atom; rotational and vibrational spectra read as spacings, and electronic spectra and NMR read as populations and shieldings; and the Boltzmann factor, partition functions and the equipartition principle, which recover thermodynamics from a sum over states.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Compute work, heat, internal energy and enthalpy changes for reversible, irreversible and adiabatic processes.',
      'Compute entropy and Gibbs energy changes, and use the Maxwell relations and the Gibbs–Helmholtz equation.',
      'Obtain an equilibrium constant from thermodynamic data and predict its temperature dependence.',
      'Apply the Clausius–Clapeyron equation and compute colligative properties from activity.',
      'Fit a rate law to concentration data and distinguish mechanisms by the steady-state approximation.',
      'Use Arrhenius and transition-state theory to separate the enthalpic and entropic parts of a barrier.',
      'Solve and interpret the particle in a box, the harmonic oscillator, the rigid rotor and the hydrogen atom.',
      'Read molecular constants out of rotational, vibrational, electronic and NMR spectra.',
      'Build molecular partition functions and recover energies, heat capacities and equilibrium constants from them.',
    ],
    scope: 'Six units for an advanced undergraduate and graduate course, following the catalog’s units, with two topics each. Every topic is quantitative: a law is derived in words, applied to a number, and then given its limits — ideal-gas behaviour, harmonic approximations, weak coupling, high-temperature limits. Activity coefficients and anharmonicity are introduced as corrections and then stated as assumptions wherever they are dropped.',
    priorKnowledge: 'General chemistry, single and multivariable calculus including partial derivatives, and first-year physics. Linear algebra helps in the quantum units but is not assumed.',
    targetProficiency: 'A two-semester advanced undergraduate physical chemistry course, with the statistical thermodynamics at an introductory graduate level.',
    weeklyHours: 9,
    emblem: 'flasks',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'physical-chemistry', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'pchem-ref-libretexts', title: 'Physical Chemistry (LibreTexts)', author: 'Authored, remixed and curated by LibreTexts (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)', note: 'Cited by numbered section. Section titles were read from the book’s own chapter pages on 2026-12-11.' },
    ],
  },
  courseId: 'pchem-c',
  courseTitle: 'Physical Chemistry',
  courseSummary: 'Six units from pressure–volume work to a partition function, with every number recomputed.',
  units: [
    {
      id: 'pchem-u1', code: '1', title: 'Chemical Thermodynamics',
      summary: 'Energy bookkeeping, and the state function that tells you which way a process goes.',
      rationale: 'Everything later in the course is either a consequence of the first two laws or a statistical account of them.',
      objectives: ['Compute work and heat for reversible, irreversible and adiabatic paths, and enthalpy changes from heat capacities.', 'Compute entropy and Gibbs energy changes, and use the Maxwell relations to convert between measurable derivatives.'],
      terms: ['state function', 'reversible expansion', 'enthalpy', 'entropy', 'Gibbs energy'],
      topics: T('1', ['Work, Heat and the First Law', 'Entropy, Gibbs Energy and the Maxwell Relations']),
    },
    {
      id: 'pchem-u2', code: '2', title: 'Chemical Equilibrium', prereqs: ['pchem-u1'],
      summary: 'An equilibrium constant as a Gibbs energy, and a phase boundary as a pair of chemical potentials.',
      rationale: 'This is where thermodynamics starts predicting compositions rather than describing processes.',
      objectives: ['Compute an equilibrium constant from Gibbs energies of formation and its shift with temperature.', 'Apply the Clausius–Clapeyron equation and compute colligative properties, with and without activity corrections.'],
      terms: ['reaction Gibbs energy', 'equilibrium constant', 'van ’t Hoff equation', 'chemical potential', 'colligative property'],
      topics: T('2', ['Equilibrium Constants and Reaction Gibbs Energy', 'Phase Equilibria and Colligative Properties']),
    },
    {
      id: 'pchem-u3', code: '3', title: 'Chemical Kinetics', prereqs: ['pchem-u2'],
      summary: 'Fitting a rate law to data, and testing a mechanism against it.',
      rationale: 'Kinetics is the part of the course where a model is falsified by a measurement rather than confirmed by one.',
      objectives: ['Integrate and fit zero-, first- and second-order rate laws, and recognise each by its linear plot.', 'Apply the steady-state approximation, and separate the enthalpy and entropy of activation from temperature data.'],
      terms: ['rate law', 'half-life', 'steady-state approximation', 'Arrhenius equation', 'activation entropy'],
      topics: T('3', ['Rate Laws and Integrated Kinetics', 'Mechanisms, Steady State and Temperature Dependence']),
    },
    {
      id: 'pchem-u4', code: '4', title: 'Quantum Chemistry', prereqs: ['pchem-u3'],
      summary: 'One equation, four solvable problems, and the postulates that say what the answers mean.',
      rationale: 'The four exactly solvable models are the vocabulary in which every molecular spectrum is read.',
      objectives: ['Solve the particle in a box, normalise its wavefunctions and compute expectation values and uncertainties.', 'Use the harmonic oscillator, rigid rotor and hydrogen atom energy expressions and their quantum numbers.'],
      terms: ['Schrödinger equation', 'eigenvalue', 'normalisation', 'zero-point energy', 'degeneracy'],
      topics: T('4', ['The Particle in a Box and the Postulates', 'The Harmonic Oscillator, Rigid Rotor and Hydrogen Atom']),
    },
    {
      id: 'pchem-u5', code: '5', title: 'Spectroscopy', prereqs: ['pchem-u4'],
      summary: 'Reading a bond length, a force constant and a chemical environment out of a spectrum.',
      rationale: 'Spectroscopy is where the quantum models stop being exercises and become measuring instruments.',
      objectives: ['Extract rotational constants, bond lengths, force constants and anharmonicities from spectra.', 'Use electronic transition energies, the Franck–Condon principle, and NMR shieldings, shifts and couplings.'],
      terms: ['rotational constant', 'selection rule', 'anharmonicity', 'Franck–Condon principle', 'chemical shift'],
      topics: T('5', ['Rotational and Vibrational Spectra', 'Electronic Spectra and Magnetic Resonance']),
    },
    {
      id: 'pchem-u6', code: '6', title: 'Statistical Thermodynamics', prereqs: ['pchem-u5'],
      summary: 'A sum over states, from which thermodynamics follows.',
      rationale: 'Statistical thermodynamics explains where the first two laws come from, and makes entropy computable from molecular constants alone.',
      objectives: ['Compute Boltzmann populations and build a molecular partition function from energy levels.', 'Obtain internal energy, heat capacity, entropy and equilibrium constants from partition functions, and know the limits of equipartition.'],
      terms: ['Boltzmann factor', 'partition function', 'rotational temperature', 'equipartition principle', 'residual entropy'],
      topics: T('6', ['The Boltzmann Factor and Partition Functions', 'Partition Functions of Ideal Gases and Thermodynamic Properties']),
    },
  ],
};
