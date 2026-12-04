import type { CourseSpec } from '../build';

/**
 * Particle Physics: relativistic kinematics, the quark model and
 * conservation laws, weak interactions and parity violation, the W, Z and
 * Higgs bosons, quark mixing and CP violation, colour and asymptotic
 * freedom, jets and parton distributions, the passage of particles through
 * matter, detectors and the statistics of discovery, neutrino oscillations,
 * and dark matter. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic).
 *
 * Scope follows Niels Walet’s “Nuclear and Particle Physics” (LibreTexts,
 * CC BY-NC-SA 2.0) and the reviews of the Particle Data Group’s Review of
 * Particle Physics 2024, cited by chapter or section; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/particle_physics_check.py.
 * Verification: docs/verification/particle-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const particlePhysics: CourseSpec = {
  subject: {
    id: 'pp',
    name: 'Particle Physics',
    shortName: 'Particles',
    description: 'The Standard Model and its experimental tests: relativistic kinematics, quarks and hadrons, electroweak theory, quantum chromodynamics, detectors and discoveries, and the open questions of neutrino mass and dark matter.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Use four-vectors and invariant mass to analyse decays, thresholds and collisions.',
      'Build hadrons from quarks and apply conservation laws and selection rules.',
      'Describe weak interactions, parity violation, the W, Z and Higgs bosons, and quark mixing.',
      'Explain colour, asymptotic freedom, jets and parton distributions.',
      'Estimate how particles lose energy in matter and how detectors measure them and claim discoveries.',
      'Compute neutrino oscillation probabilities and weigh the evidence for dark matter.',
    ],
    scope: 'Six units for students who have taken Nuclear & Particle Physics and Quantum Field Theory. Natural units with c = 1 are used where stated, with energies in GeV and masses in GeV/c². Cross sections are quoted rather than derived; medical uses of radiation are out of scope.',
    priorKnowledge: 'Special relativity (four-vectors, Lorentz transformations), quantum mechanics (spin, symmetries) and the basics of Feynman diagrams.',
    targetProficiency: 'A first graduate course in particle physics.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'particle-physics', levels: ['graduate'] },
    references: [
      { id: 'pp-ref-walet', title: 'Nuclear and Particle Physics', author: 'Niels Walet, LibreTexts (CC BY-NC-SA 2.0)', url: 'https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet)', note: 'Cited by chapter and section.' },
      { id: 'pp-ref-pdg', title: 'Review of Particle Physics 2024', author: 'Particle Data Group, S. Navas et al., Phys. Rev. D 110, 030001 (2024) (no licence stated, linked only)', url: 'https://pdg.lbl.gov/2024/reviews/standard_model_and_related.html', note: 'Cited by review number; reviews 9–14 are on this page.' },
    ],
  },
  courseId: 'pp-c',
  courseTitle: 'Particle Physics',
  courseSummary: 'Six units from four-vectors to dark matter, with every answer recomputed.',
  units: [
    {
      id: 'pp-u1', code: '1', title: 'Relativistic Kinematics',
      summary: 'Four-vectors and invariant mass; decays, thresholds and collisions.',
      rationale: 'Every measurement in particle physics is turned into physics through energy–momentum conservation.',
      objectives: ['Compute invariant masses, Lorentz factors and decay lengths.', 'Find two-body decay momenta, production thresholds and centre-of-mass energies.'],
      terms: ['four-momentum', 'invariant mass', 'Lorentz factor', 'two-body decay', 'threshold energy', 'centre-of-mass energy'],
      topics: T('1', ['Four-Vectors and Invariant Mass', 'Decays, Thresholds and Collisions']),
    },
    {
      id: 'pp-u2', code: '2', title: 'Quarks and Hadrons', prereqs: ['pp-u1'],
      summary: 'The quark model and hadron multiplets; conservation laws and selection rules.',
      rationale: 'Hundreds of hadrons are explained by a handful of quarks and a few conserved numbers.',
      objectives: ['Assign quark content, charge and strangeness to mesons and baryons.', 'Decide which reactions conservation laws allow and which interaction drives them.'],
      terms: ['quark model', 'baryon decuplet', 'strangeness', 'baryon number', 'lepton number', 'selection rule'],
      topics: T('2', ['The Quark Model and Hadron Multiplets', 'Conservation Laws and Selection Rules']),
    },
    {
      id: 'pp-u3', code: '3', title: 'Electroweak Theory', prereqs: ['pp-u2'],
      summary: 'Weak interactions and parity violation; the W, Z and the Higgs mechanism; quark mixing and CP violation.',
      rationale: 'The weak force is the only one that changes flavour, violates parity and gives mass through the Higgs field.',
      objectives: ['Estimate weak decay rates from the Fermi constant and explain parity violation.', 'Relate the W, Z and Higgs masses to the electroweak couplings.', 'Use the CKM matrix and meson mixing to describe CP violation.'],
      terms: ['Fermi constant', 'parity violation', 'weak mixing angle', 'Higgs mechanism', 'CKM matrix', 'CP violation'],
      topics: T('3', ['Weak Interactions and Parity Violation', 'W, Z and the Higgs Mechanism', 'Quark Mixing and CP Violation']),
    },
    {
      id: 'pp-u4', code: '4', title: 'Quantum Chromodynamics', prereqs: ['pp-u3'],
      summary: 'Colour and asymptotic freedom; jets, hadronisation and parton distributions.',
      rationale: 'Quarks and gluons are never seen alone, yet their colour charge leaves clear marks in every collision.',
      objectives: ['Use colour counting, the R ratio and the running of α_s.', 'Describe jets, pseudorapidity and the momentum fractions carried by partons.'],
      terms: ['colour charge', 'asymptotic freedom', 'confinement', 'jet', 'pseudorapidity', 'parton distribution function'],
      topics: T('4', ['Colour and Asymptotic Freedom', 'Jets, Hadronisation and Parton Distributions']),
    },
    {
      id: 'pp-u5', code: '5', title: 'Detectors and Experiments', prereqs: ['pp-u4'],
      summary: 'Particles passing through matter; detectors, triggers and discoveries.',
      rationale: 'What a detector sees is fixed by how each kind of particle loses energy, and what it claims is fixed by statistics.',
      objectives: ['Estimate ionisation, Cherenkov light, radiation lengths and electromagnetic showers.', 'Measure momentum from curvature, count events and judge significance.'],
      terms: ['radiation length', 'Cherenkov radiation', 'electromagnetic shower', 'tracking detector', 'luminosity', 'significance'],
      topics: T('5', ['Particles Passing Through Matter', 'Detectors, Triggers and Discoveries']),
    },
    {
      id: 'pp-u6', code: '6', title: 'Beyond the Standard Model', prereqs: ['pp-u5'],
      summary: 'Neutrino oscillations; dark matter and open questions.',
      rationale: 'Neutrino masses and dark matter are the clearest signs that the Standard Model is not the whole story.',
      objectives: ['Compute two-flavour oscillation probabilities and choose baselines.', 'Weigh the evidence for dark matter and estimate what direct searches expect.'],
      terms: ['neutrino oscillation', 'mass splitting', 'PMNS matrix', 'dark matter', 'rotation curve', 'WIMP'],
      topics: T('6', ['Neutrino Oscillations', 'Dark Matter and Open Questions']),
    },
  ],
};
