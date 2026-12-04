import type { CourseSpec } from '../build';

/**
 * Nuclear & Particle Physics: nuclear sizes, binding energies and the mass
 * formula, the shell model, the decay law, alpha, beta and gamma decay,
 * reactions, fission and fusion, the particle zoo, exchange forces,
 * accelerators and detectors, conservation laws, quarks and isospin, QCD and
 * electroweak theory. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic).
 *
 * Scope follows OpenStax University Physics Volume 3 (chapters 10 and 11)
 * and Niels Walet’s Nuclear and Particle Physics (LibreTexts), cited by
 * section or chapter; wording, examples and questions are original. Every
 * numeric answer is recomputed by
 * docs/verification/nuclear_particle_physics_check.py.
 * Verification: docs/verification/nuclear-particle-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const nuclearParticlePhysics: CourseSpec = {
  subject: {
    id: 'np',
    name: 'Nuclear & Particle Physics',
    shortName: 'Nuclear & Particle',
    description: 'What nuclei are made of and how they change, and what the particles inside them obey: nuclear sizes and binding energies, the mass formula and the shell model, the decay law, alpha, beta and gamma decay, reactions, fission and fusion, the particle zoo, exchange forces, accelerators and detectors, conservation laws, quarks and isospin, colour and QCD, and electroweak theory.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Compute nuclear radii, binding energies and decay Q-values from atomic masses.',
      'Use the semi-empirical mass formula and the shell model to explain nuclear stability.',
      'Apply the decay law to activities, ages and decay chains.',
      'Find reaction Q-values and thresholds, and the energy released in fission and fusion.',
      'Classify particles and reactions with conservation laws and the quark model.',
      'Explain the Standard Model’s forces, from exchange ranges to the W and Z masses.',
    ],
    scope: 'Six units for students who have taken Quantum Mechanics and Special Relativity. Energies in MeV, with u = 931.494 MeV/c², ħc = 197.327 MeV fm, e²/4πε₀ = 1.440 MeV fm, R = 1.2A^(1/3) fm and atomic (not nuclear) masses in u. Quantum field theory beyond Feynman diagrams as pictures, nuclear engineering and the medical uses of radiation are outside the course.',
    priorKnowledge: 'Quantum mechanics and special relativity, including four-momentum and invariant mass.',
    targetProficiency: 'A first graduate or advanced undergraduate course in nuclear and particle physics.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'nuclear-particle-physics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'np-ref-openstax', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited by section of chapter 10 “Nuclear Physics” and chapter 11 “Particle Physics and Cosmology”.' },
      { id: 'np-ref-walet', title: 'Nuclear and Particle Physics', author: 'Niels Walet, University of Manchester (LibreTexts edition; CC BY-NC-SA 2.0)', url: 'https://phys.libretexts.org/Bookshelves/Nuclear_and_Particle_Physics/Nuclear_and_Particle_Physics_(Walet)', note: 'Cited by chapter, and by section for chapter 3 “Nuclear Masses”.' },
    ],
  },
  courseId: 'np-c',
  courseTitle: 'Nuclear & Particle Physics',
  courseSummary: 'Six units from nuclear radii to the W mass, with every answer recomputed.',
  units: [
    {
      id: 'np-u1', code: '1', title: 'Nuclear Structure',
      summary: 'Sizes and densities, binding energy and the mass formula, the shell model.',
      rationale: 'A nucleus is a dense drop of nucleons whose binding decides which isotopes exist.',
      objectives: ['Compute nuclear radii and densities.', 'Find binding energies from masses and the mass formula.', 'Predict ground-state spins from the shell model.'],
      terms: ['mass number', 'nuclear radius', 'binding energy', 'semi-empirical mass formula', 'magic numbers', 'shell model'],
      topics: T('1', ['Properties of Nuclei', 'Binding Energy and the Mass Formula', 'The Shell Model']),
    },
    {
      id: 'np-u2', code: '2', title: 'Radioactive Decay', prereqs: ['np-u1'],
      summary: 'The decay law and activity; alpha, beta and gamma decay.',
      rationale: 'Unstable nuclei decay at random but at fixed rates, and the energy budget decides how.',
      objectives: ['Use half-lives, decay constants and activities.', 'Compute Q-values and share them between decay products.'],
      terms: ['decay constant', 'half-life', 'activity', 'alpha decay', 'beta decay', 'Q-value'],
      topics: T('2', ['The Decay Law and Activity', 'Alpha, Beta and Gamma Decay']),
    },
    {
      id: 'np-u3', code: '3', title: 'Fission and Fusion', prereqs: ['np-u2'],
      summary: 'Nuclear reactions and fission; fusion.',
      rationale: 'The binding-energy curve rewards splitting heavy nuclei and joining light ones.',
      objectives: ['Compute reaction Q-values and thresholds.', 'Estimate the energy of fission and fusion and the barrier fusion must cross.'],
      terms: ['reaction Q-value', 'threshold energy', 'fission', 'multiplication factor', 'fusion', 'Coulomb barrier'],
      topics: T('3', ['Nuclear Reactions and Fission', 'Fusion']),
    },
    {
      id: 'np-u4', code: '4', title: 'Particles and Interactions', prereqs: ['np-u1'],
      summary: 'The particle zoo, exchange forces, accelerators and detectors.',
      rationale: 'Forces are carried by particles, and accelerators make new particles from energy.',
      objectives: ['Classify leptons and hadrons and estimate force ranges.', 'Compute centre-of-mass energies and track momenta.'],
      terms: ['lepton', 'hadron', 'exchange particle', 'Feynman diagram', 'centre-of-mass energy', 'synchrotron'],
      topics: T('4', ['The Particle Zoo', 'Forces and Feynman Diagrams', 'Accelerators and Detectors']),
    },
    {
      id: 'np-u5', code: '5', title: 'Symmetries and Conservation Laws', prereqs: ['np-u4'],
      summary: 'Conservation laws; quarks and isospin.',
      rationale: 'Which reactions happen is decided by what must be conserved.',
      objectives: ['Test reactions against conservation of charge, baryon and lepton number and strangeness.', 'Build hadrons from quarks and group them into multiplets.'],
      terms: ['baryon number', 'lepton number', 'strangeness', 'isospin', 'quark model', 'baryon decuplet'],
      topics: T('5', ['Conservation Laws', 'Quarks and Isospin']),
    },
    {
      id: 'np-u6', code: '6', title: 'The Standard Model', prereqs: ['np-u5'],
      summary: 'Colour and QCD; electroweak theory.',
      rationale: 'Three forces, twelve fermions and the Higgs boson explain nearly every measurement so far.',
      objectives: ['Use colour counting and the running strong coupling.', 'Relate the W and Z masses, the weak mixing angle and weak decay rates.'],
      terms: ['colour', 'gluon', 'asymptotic freedom', 'W and Z bosons', 'weak mixing angle', 'Fermi constant'],
      topics: T('6', ['Colour and QCD', 'Electroweak Theory']),
    },
  ],
};
