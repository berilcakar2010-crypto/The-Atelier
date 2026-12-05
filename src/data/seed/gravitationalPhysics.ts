import type { CourseSpec } from '../build';

/**
 * Gravitational Physics: gravitational-wave sources, detection and data
 * analysis, black-hole thermodynamics and tests of general relativity.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows Benjamin Crowell’s “General Relativity” on LibreTexts (CC
 * BY-SA 4.0, as the page states), Sean Carroll’s “Lecture Notes on General
 * Relativity” (arXiv gr-qc/9712019; no licence stated, linked only), cited
 * by chapter, and OpenStax “Astronomy 2e” (CC BY-NC-SA 4.0, as its preface
 * states), cited by chapter and section; wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/gravitational_physics_check.py.
 * Verification: docs/verification/gravitational-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const gravitationalPhysics: CourseSpec = {
  subject: {
    id: 'grp',
    name: 'Gravitational Physics',
    shortName: 'Grav Phys',
    description: 'Advanced general relativity in action: the sources of gravitational waves, how detectors catch strains of 10⁻²¹ and dig signals out of noise, the thermodynamics of black holes, and the experiments that test Einstein’s theory from the solar system to merging black holes.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Compute chirp masses, frequencies, strains and radiated power for gravitational-wave sources.',
      'Explain how interferometers measure tiny strains and how matched filtering finds signals.',
      'Use the area theorem, Bekenstein–Hawking entropy and Hawking temperature.',
      'Evaluate solar-system, binary-pulsar and strong-field tests of general relativity.',
    ],
    scope: 'Four units for students who have taken General Relativity. Leading-order (quadrupole and post-Newtonian) formulas are used rather than numerical relativity; SI units are used with solar masses and megaparsecs.',
    priorKnowledge: 'General relativity (metric, geodesics, Schwarzschild and Kerr solutions, linearised gravity), thermodynamics and basic signal analysis.',
    targetProficiency: 'A graduate course in gravitational physics.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-astro', courseId: 'gravitational-physics', levels: ['graduate'] },
    references: [
      { id: 'grp-ref-crowell', title: 'General Relativity', author: 'Benjamin Crowell (LibreTexts; CC BY-SA 4.0, as the page states)', url: 'https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell)', note: 'Cited by chapter.' },
      { id: 'grp-ref-carroll', title: 'Lecture Notes on General Relativity', author: 'Sean M. Carroll (arXiv gr-qc/9712019; no licence stated, linked only)', url: 'https://arxiv.org/abs/gr-qc/9712019', note: 'Cited by chapter.' },
      { id: 'grp-ref-openstax', title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/astronomy-2e/pages/preface', note: 'Cited by chapter and section.' },
    ],
  },
  courseId: 'grp-c',
  courseTitle: 'Gravitational Physics',
  courseSummary: 'Four units from chirping binaries to the tests of Einstein’s theory, with every answer recomputed.',
  units: [
    {
      id: 'grp-u1', code: '1', title: 'Gravitational-Wave Sources',
      summary: 'Inspiralling compact binaries and the chirp mass; strain, radiated power and energy; spinning neutron stars and other continuous sources.',
      rationale: 'Knowing what sources emit, and how strongly, tells us what detectors can hope to hear.',
      objectives: ['Relate chirp mass, frequency and time to merger.', 'Estimate strain and radiated power with the quadrupole formula.', 'Estimate continuous waves from deformed neutron stars.'],
      terms: ['chirp mass', 'quadrupole formula', 'strain', 'continuous wave', 'ellipticity'],
      topics: T('1', ['Compact Binary Inspirals', 'Strain and Radiated Energy', 'Continuous-Wave Sources']),
    },
    {
      id: 'grp-u2', code: '2', title: 'Detection and Data Analysis', prereqs: ['grp-u1'],
      summary: 'Michelson interferometers with Fabry–Perot arms; the noise sources that limit them; matched filtering, detector networks and parameter estimation.',
      rationale: 'Measuring a change a thousandth of a proton’s width takes careful optics and careful statistics.',
      objectives: ['Convert strains into arm-length changes and phase shifts.', 'Explain how noise and sensitivity set detection range and rate.', 'Use matched filtering, network SNR and timing between detectors.'],
      terms: ['laser interferometer', 'shot noise', 'detection range', 'matched filtering', 'signal-to-noise ratio'],
      topics: T('2', ['Laser Interferometers', 'Noise and Sensitivity', 'Matched Filtering and Parameter Estimation']),
    },
    {
      id: 'grp-u3', code: '3', title: 'Black-Hole Thermodynamics', prereqs: ['grp-u1'],
      summary: 'Horizon area and the area theorem; Bekenstein–Hawking entropy; Hawking temperature and evaporation.',
      rationale: 'Black holes obey laws that mirror thermodynamics, which hints at the quantum nature of gravity.',
      objectives: ['Apply the area theorem and irreducible mass to mergers and spin.', 'Compute black-hole entropy and temperature.', 'Estimate evaporation times.'],
      terms: ['area theorem', 'irreducible mass', 'Bekenstein–Hawking entropy', 'Hawking temperature', 'evaporation'],
      topics: T('3', ['Horizon Area and the Area Theorem', 'Bekenstein–Hawking Entropy', 'Hawking Radiation and Evaporation']),
    },
    {
      id: 'grp-u4', code: '4', title: 'Tests of General Relativity', prereqs: ['grp-u2', 'grp-u3'],
      summary: 'Perihelion shifts, light bending and time delays in the solar system; orbital decay of binary pulsars; ringdowns, the speed of gravity and black-hole shadows.',
      rationale: 'A theory earns trust by surviving tests in every regime, from weak fields to merging black holes.',
      objectives: ['Compute solar-system effects and the PPN parameter γ.', 'Predict binary-pulsar decay from the quadrupole formula.', 'Use ringdown frequencies, the speed of gravity and shadow sizes as strong-field tests.'],
      terms: ['PPN parameter γ', 'Shapiro delay', 'orbital decay', 'quasinormal mode', 'black-hole shadow'],
      topics: T('4', ['Solar-System Tests', 'Binary Pulsars', 'Strong-Field Tests']),
    },
  ],
};
