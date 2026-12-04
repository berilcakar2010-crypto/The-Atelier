import type { CourseSpec } from '../build';

/**
 * Condensed Matter Physics: crystal lattices and diffraction, phonons and
 * the heat capacity of solids, the Drude and Sommerfeld models of metals,
 * Bloch’s theorem, band gaps and tight binding, semiconductors and the p–n
 * junction, dia-, para- and ferromagnetism, and superconductivity from the
 * Meissner effect to BCS theory and the Josephson effects. Built to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows OpenStax University Physics Volume 3 (chapter 9) and
 * Volume 2 (section 12.8), and David Tong’s Cambridge lectures on Solid
 * State Physics, cited by section or chapter; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/condensed_matter_physics_check.py.
 * Verification: docs/verification/condensed-matter-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const condensedMatterPhysics: CourseSpec = {
  subject: {
    id: 'cmp',
    name: 'Condensed Matter Physics',
    shortName: 'Condensed Matter',
    description: 'How the physics of many atoms packed together gives solids their properties: crystal lattices and X-ray diffraction, lattice vibrations and heat capacity, free electrons in metals, energy bands, semiconductors and the p–n junction, magnetism, and superconductivity.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Describe crystal structures and index X-ray diffraction peaks.',
      'Derive phonon dispersion relations and the Einstein and Debye heat capacities.',
      'Use the Drude and Sommerfeld models to compute conductivities, Fermi energies and Hall coefficients.',
      'Explain band gaps with Bloch’s theorem and tight binding, and tell metals from insulators.',
      'Compute carrier densities in doped semiconductors and the properties of a p–n junction.',
      'Explain para-, dia- and ferromagnetism and the main facts of superconductivity.',
    ],
    scope: 'Seven units for students who have taken Quantum Mechanics and Statistical Mechanics. SI units, with energies also in eV and k_BT = 0.025852 eV at 300 K. Many-body theory beyond mean field, topological matter and device engineering are outside the course.',
    priorKnowledge: 'Quantum mechanics (the Schrödinger equation, spin) and statistical mechanics (Boltzmann and Fermi–Dirac distributions).',
    targetProficiency: 'A first graduate or advanced undergraduate course in solid state physics.',
    weeklyHours: 5,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'condensed-matter-physics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'cmp-ref-openstax3', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited by section of chapter 9 “Condensed Matter Physics”.' },
      { id: 'cmp-ref-openstax2', title: 'University Physics Volume 2', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)', note: 'Cited for section 12.8 “Magnetism in Matter”.' },
      { id: 'cmp-ref-tong', title: 'Solid State Physics', author: 'David Tong, University of Cambridge (lecture notes; no licence stated, linked only)', url: 'https://davidtong.org/teaching/solid-state-physics/', note: 'Cited by chapter.' },
    ],
  },
  courseId: 'cmp-c',
  courseTitle: 'Condensed Matter Physics',
  courseSummary: 'Seven units from crystal lattices to Josephson junctions, with every answer recomputed.',
  units: [
    {
      id: 'cmp-u1', code: '1', title: 'Crystal Structure',
      summary: 'Lattices and unit cells; the reciprocal lattice and diffraction.',
      rationale: 'Atoms in a solid repeat in space, and that repetition is what X-rays see.',
      objectives: ['Count atoms, neighbours and packing in cubic cells.', 'Index diffraction peaks with Bragg’s law and the structure factor.'],
      terms: ['Bravais lattice', 'unit cell', 'coordination number', 'packing fraction', 'reciprocal lattice', 'Bragg’s law'],
      topics: T('1', ['Lattices and Unit Cells', 'Reciprocal Lattice and Diffraction']),
    },
    {
      id: 'cmp-u2', code: '2', title: 'Lattice Vibrations and Phonons', prereqs: ['cmp-u1'],
      summary: 'Vibrations of a chain; the heat capacity of solids.',
      rationale: 'Atoms vibrate together in waves whose quanta, phonons, carry heat and sound.',
      objectives: ['Derive acoustic and optical dispersion relations.', 'Use the Einstein and Debye models of heat capacity.'],
      terms: ['phonon', 'dispersion relation', 'Brillouin zone', 'optical branch', 'Debye temperature', 'Dulong–Petit law'],
      topics: T('2', ['Vibrations of a Chain', 'Heat Capacity of Solids']),
    },
    {
      id: 'cmp-u3', code: '3', title: 'Free-Electron Model', prereqs: ['cmp-u1'],
      summary: 'The Drude model; the Fermi gas.',
      rationale: 'Conduction electrons behave almost like a gas, but a quantum one.',
      objectives: ['Compute conductivity, drift velocity and Hall coefficients.', 'Find Fermi energies and the electronic heat capacity.'],
      terms: ['relaxation time', 'drift velocity', 'Hall coefficient', 'Fermi energy', 'Fermi velocity', 'density of states'],
      topics: T('3', ['The Drude Model', 'The Fermi Gas']),
    },
    {
      id: 'cmp-u4', code: '4', title: 'Band Theory', prereqs: ['cmp-u3'],
      summary: 'Bloch’s theorem and band gaps; tight binding and effective mass.',
      rationale: 'The periodic potential splits electron energies into bands, which decides metal or insulator.',
      objectives: ['Explain where band gaps open and count states per band.', 'Use the tight-binding band to find bandwidths, effective masses and group velocities.'],
      terms: ['Bloch’s theorem', 'band gap', 'nearly free electrons', 'tight binding', 'effective mass', 'hole'],
      topics: T('4', ['Bloch’s Theorem and Band Gaps', 'Tight Binding and Effective Mass']),
    },
    {
      id: 'cmp-u5', code: '5', title: 'Semiconductors', prereqs: ['cmp-u4'],
      summary: 'Carriers and doping; the p–n junction.',
      rationale: 'A small gap and a little doping let us control conduction, which is what electronics runs on.',
      objectives: ['Compute intrinsic and doped carrier densities and resistivities.', 'Find the built-in voltage, depletion width and diode current of a junction.'],
      terms: ['intrinsic carrier density', 'donor', 'acceptor', 'mass-action law', 'depletion region', 'diode equation'],
      topics: T('5', ['Carriers and Doping', 'The p–n Junction']),
    },
    {
      id: 'cmp-u6', code: '6', title: 'Magnetism', prereqs: ['cmp-u3'],
      summary: 'Diamagnetism and paramagnetism; ferromagnetism.',
      rationale: 'Electron spins respond to fields alone, and with exchange they can order on their own.',
      objectives: ['Use the Curie law and the Brillouin function for paramagnets.', 'Solve the mean-field model of a ferromagnet and compare with exact results.'],
      terms: ['magnetic susceptibility', 'Curie law', 'effective moment', 'exchange interaction', 'mean-field theory', 'Curie temperature'],
      topics: T('6', ['Diamagnetism and Paramagnetism', 'Ferromagnetism']),
    },
    {
      id: 'cmp-u7', code: '7', title: 'Superconductivity', prereqs: ['cmp-u6'],
      summary: 'Zero resistance and the Meissner effect; BCS theory and the Josephson effects.',
      rationale: 'Below a critical temperature some metals carry current with no loss and expel magnetic fields.',
      objectives: ['Use critical fields, penetration depths and the flux quantum.', 'Use the BCS gap, the isotope effect and the Josephson relations.'],
      terms: ['critical temperature', 'Meissner effect', 'London penetration depth', 'flux quantum', 'Cooper pair', 'Josephson effect'],
      topics: T('7', ['Zero Resistance and the Meissner Effect', 'BCS Theory and Josephson Effects']),
    },
  ],
};
