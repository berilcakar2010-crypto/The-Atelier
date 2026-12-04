import type { CourseSpec } from '../build';

/**
 * Atomic & Molecular Physics: the hydrogen spectrum with fine and hyperfine
 * structure, spin and the periodic table, term symbols, X-ray spectra, the
 * Zeeman and Stark effects, molecular bonds and the Morse potential,
 * rotational and vibrational spectra, Einstein coefficients, selection rules
 * and line shapes. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic).
 *
 * Scope follows OpenStax University Physics Volume 3 (chapters 8 and 9),
 * Fitzpatrick’s Introductory Quantum Mechanics (chapter 11) and the
 * LibreTexts Physical Chemistry text (chapter 13), cited by section; wording,
 * examples and questions are original. Every numeric answer is recomputed by
 * docs/verification/atomic_molecular_physics_check.py.
 * Verification: docs/verification/atomic-molecular-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const atomicMolecularPhysics: CourseSpec = {
  subject: {
    id: 'amp',
    name: 'Atomic & Molecular Physics',
    shortName: 'Atomic & Molecular',
    description: 'How atoms and molecules are built and how they talk to light: the hydrogen spectrum, fine and hyperfine structure, spin, the exclusion principle and the periodic table, term symbols and Hund’s rules, X-ray spectra, the Zeeman and Stark effects, ionic, covalent and weak bonds, the Morse potential, rotational and vibrational spectra, Einstein coefficients, selection rules and the shapes of spectral lines.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Compute hydrogen’s levels and spectral lines, including fine and hyperfine structure.',
      'Build ground-state configurations and term symbols of light atoms and use Moseley’s law.',
      'Predict Zeeman and Stark shifts with Landé g-factors and perturbation theory.',
      'Explain molecular bonding and analyse vibrational levels with the Morse potential.',
      'Extract bond lengths, force constants and temperatures from rotational and vibrational spectra.',
      'Use Einstein coefficients, selection rules and line-broadening mechanisms.',
    ],
    scope: 'Six units for students who have taken Quantum Mechanics. Energies in eV and wavenumbers in cm⁻¹, with the Rydberg energy 13.606 eV (infinite nuclear mass), hc = 1239.84 eV nm, α = 1/137.036 and μ_B = 5.788 × 10⁻⁵ eV/T. Relativistic many-electron methods, quantum electrodynamics beyond naming the Lamb shift, and group theory of polyatomic molecules are outside the course.',
    priorKnowledge: 'Quantum mechanics including the hydrogen atom, angular momentum and perturbation theory.',
    targetProficiency: 'A first graduate or advanced undergraduate course in atomic and molecular physics.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'atomic-molecular-physics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'amp-ref-openstax', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited by section of chapter 8 “Atomic Structure” and chapter 9 “Condensed Matter Physics”.' },
      { id: 'amp-ref-fitzpatrick', title: 'Introductory Quantum Mechanics', author: 'Richard Fitzpatrick, University of Texas at Austin (LibreTexts edition; CC BY-NC-SA 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Quantum_Mechanics/Introductory_Quantum_Mechanics_(Fitzpatrick)', note: 'Cited by section of chapter 11 for fine and hyperfine structure and the Zeeman and Stark effects.' },
      { id: 'amp-ref-physchem', title: 'Physical Chemistry', author: 'LibreTexts (CC BY-NC-SA 4.0; no individual author named)', url: 'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(LibreTexts)', note: 'Cited by section of chapter 13 “Molecular Spectroscopy”.' },
    ],
  },
  courseId: 'amp-c',
  courseTitle: 'Atomic & Molecular Physics',
  courseSummary: 'Six units from the Balmer lines to Doppler widths, with every answer recomputed.',
  units: [
    {
      id: 'amp-u1', code: '1', title: 'Hydrogen Atom and Fine Structure',
      summary: 'The hydrogen spectrum; fine and hyperfine structure.',
      rationale: 'Hydrogen is the one atom solved exactly, and its small corrections opened relativistic and quantum electrodynamics.',
      objectives: ['Compute hydrogen’s levels and series wavelengths.', 'Evaluate fine-structure splittings with α.', 'Explain the 21 cm hyperfine line.'],
      terms: ['principal quantum number', 'Rydberg energy', 'Balmer series', 'fine-structure constant', 'spin–orbit coupling', 'hyperfine structure'],
      topics: T('1', ['The Hydrogen Spectrum', 'Fine and Hyperfine Structure']),
    },
    {
      id: 'amp-u2', code: '2', title: 'Multi-Electron Atoms', prereqs: ['amp-u1'],
      summary: 'Spin and the exclusion principle, term symbols and Hund’s rules, X-ray spectra.',
      rationale: 'The exclusion principle and electron repulsion build the periodic table.',
      objectives: ['Fill shells and subshells and explain the periodic table.', 'Find ground terms with Hund’s rules.', 'Use Moseley’s law and the Duane–Hunt limit.'],
      terms: ['spin', 'exclusion principle', 'term symbol', 'Hund’s rules', 'Moseley’s law', 'bremsstrahlung'],
      topics: T('2', ['Spin and the Exclusion Principle', 'Term Symbols and Hund’s Rules', 'X-ray Spectra']),
    },
    {
      id: 'amp-u3', code: '3', title: 'Atoms in Fields', prereqs: ['amp-u2'],
      summary: 'Magnetic moments and the Zeeman effect; the Stark effect.',
      rationale: 'External fields split levels in ways that reveal their quantum numbers.',
      objectives: ['Compute Zeeman shifts with Landé g-factors.', 'Distinguish linear and quadratic Stark effects.'],
      terms: ['Bohr magneton', 'Landé g-factor', 'Paschen–Back effect', 'linear Stark effect', 'polarisability'],
      topics: T('3', ['Magnetic Moments and the Zeeman Effect', 'The Stark Effect']),
    },
    {
      id: 'amp-u4', code: '4', title: 'Molecular Bonding', prereqs: ['amp-u2'],
      summary: 'Ionic, covalent and weak bonds; the Morse potential.',
      rationale: 'Bonds are electrons lowering their energy between nuclei, and their shape sets molecular spectra.',
      objectives: ['Estimate ionic bond energetics.', 'Use the Morse potential for vibrational levels and dissociation energies.'],
      terms: ['ionic bond', 'covalent bond', 'van der Waals bond', 'Morse potential', 'dissociation energy'],
      topics: T('4', ['Types of Molecular Bonds', 'Covalent Bonds and the Morse Potential']),
    },
    {
      id: 'amp-u5', code: '5', title: 'Rotational and Vibrational Spectra', prereqs: ['amp-u4'],
      summary: 'Rotational spectra; vibrational and rovibrational spectra.',
      rationale: 'Microwave and infrared spectra measure bond lengths, stiffnesses and temperatures.',
      objectives: ['Find bond lengths from rotational constants.', 'Analyse anharmonic vibrational bands and P and R branches.'],
      terms: ['rotational constant', 'rigid rotor', 'fundamental', 'overtone', 'P and R branches'],
      topics: T('5', ['Rotational Spectra', 'Vibrational and Rovibrational Spectra']),
    },
    {
      id: 'amp-u6', code: '6', title: 'Light–Matter Interaction', prereqs: ['amp-u5'],
      summary: 'Einstein coefficients; selection rules and line shapes.',
      rationale: 'Rates, rules and widths decide which lines appear and how sharp they are.',
      objectives: ['Relate absorption, stimulated and spontaneous emission.', 'Apply dipole selection rules and compute natural and Doppler widths.'],
      terms: ['Einstein coefficients', 'stimulated emission', 'natural linewidth', 'selection rules', 'Doppler broadening'],
      topics: T('6', ['Absorption, Emission and Einstein Coefficients', 'Selection Rules and Line Shapes']),
    },
  ],
};
