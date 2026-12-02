import type { CourseSpec } from '../build';

/**
 * Quantum Mechanics: from the experiments that forced quanta on physics,
 * through wave functions and the Schrödinger equation, operators and Dirac
 * notation, angular momentum and hydrogen, spin, approximation methods, to
 * measurement, density matrices and Bell’s theorem. Brought to the full
 * standard (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows OpenStax University Physics Vol. 3 (chapter 6), MIT
 * OpenCourseWare 8.04 and D. Tong’s Cambridge lecture notes; wording is
 * original. Verification: docs/verification/quantum-mechanics.md.
 */
export const quantumMechanics: CourseSpec = {
  subject: {
    id: 'qm',
    name: 'Quantum Mechanics',
    shortName: 'Quantum Mechanics',
    description: 'The quantum description of nature: wave functions, the Schrödinger equation, operators, angular momentum, spin, approximation methods and measurement.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Explain the experiments that require light and matter to be quantised.',
      'Normalise wave functions and compute probabilities, expectation values and uncertainties.',
      'Solve the Schrödinger equation for wells, the harmonic oscillator, free particles and barriers.',
      'Work with states and operators in Dirac notation, commutators and eigenvalue problems.',
      'Use angular momentum and spherical harmonics to solve the hydrogen atom.',
      'Describe spin-½, the addition of angular momenta and identical particles.',
      'Apply perturbation theory and the variational principle.',
      'Explain measurement, density matrices, entanglement and Bell’s theorem.',
    ],
    scope: 'Eight units: wave–particle duality; wave functions; the Schrödinger equation; states and operators; angular momentum; spin; approximation methods; quantum measurement.',
    priorKnowledge: 'Linear Algebra, Differential Equations and Classical Mechanics (Hamiltonians and Poisson brackets help).',
    targetProficiency: 'A full first course in quantum mechanics, enough for atomic physics, quantum chemistry, solid-state physics and quantum information.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'quantum-mechanics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'qm-ref-openstax', title: 'University Physics Volume 3', author: 'S. J. Ling, J. Sanny, W. Moebs et al. (OpenStax; CC BY-NC-SA 4.0)', url: 'https://openstax.org/details/books/university-physics-volume-3', note: 'Chapter 6: photons and matter waves.' },
      { id: 'qm-ref-mit804', title: '8.04 Quantum Physics I (Spring 2016)', author: 'B. Zwiebach (MIT OpenCourseWare)', url: 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/', note: 'Lecture notes and videos for the core course.' },
      { id: 'qm-ref-tong', title: 'Quantum Mechanics', author: 'D. Tong (University of Cambridge, free lecture notes)', url: 'https://davidtong.org/teaching/quantum-mechanics/', note: 'Wave functions, one-dimensional problems, formalism, angular momentum and hydrogen.' },
      { id: 'qm-ref-tong-topics', title: 'Topics in Quantum Mechanics', author: 'D. Tong (University of Cambridge, free lecture notes)', url: 'https://davidtong.org/teaching/topics-in-quantum-mechanics/', note: 'Approximation methods, atoms and quantum foundations.' },
      { id: 'qm-ref-griffiths', title: 'Introduction to Quantum Mechanics (3rd ed.)', author: 'D. J. Griffiths and D. F. Schroeter (Cambridge University Press, 2018)' },
    ],
  },
  courseId: 'qm-c',
  courseTitle: 'Quantum Mechanics',
  courseSummary: 'Eight units from photons to Bell’s theorem.',
  units: [
    {
      id: 'qm-u1', code: '1', title: 'Wave–Particle Duality',
      summary: 'Blackbody radiation, the photoelectric effect, matter waves and the double slit.',
      rationale: 'Quantum mechanics was forced on physics by experiments; knowing them shows what the theory must explain.',
      objectives: ['Use Planck’s law and E = hf.', 'Analyse the photoelectric effect with the work function.', 'Compute de Broglie wavelengths.', 'Explain single-particle interference.'],
      terms: ['photon', 'work function', 'de Broglie wavelength', 'interference', 'Planck constant'],
      topics: [
        { t: '1.1|Blackbody Radiation and Photons', minutes: 55 },
        { t: '1.2|The Photoelectric Effect', minutes: 50 },
        { t: '1.3|de Broglie Waves', minutes: 50 },
        { t: '1.4|The Double-Slit Experiment', minutes: 55 },
      ],
    },
    {
      id: 'qm-u2', code: '2', title: 'Wave Functions',
      summary: 'Probability amplitudes, normalisation, expectation values and the uncertainty principle.',
      rationale: 'The wave function is the central object; every prediction is computed from it.',
      prereqs: ['qm-u1'],
      objectives: ['Interpret |ψ|² as a probability density.', 'Normalise wave functions.', 'Compute expectation values with operators.', 'Use the uncertainty principle to estimate scales.'],
      terms: ['wave function', 'probability density', 'normalisation', 'expectation value', 'standard deviation', 'uncertainty principle'],
      topics: [
        { t: '2.1|The Born Interpretation', minutes: 50 },
        { t: '2.2|Normalisation', minutes: 50 },
        { t: '2.3|Expectation Values', minutes: 55 },
        { t: '2.4|The Uncertainty Principle', minutes: 55 },
      ],
    },
    {
      id: 'qm-u3', code: '3', title: 'The Schrödinger Equation',
      summary: 'Stationary states, the infinite well, the harmonic oscillator, wave packets and tunnelling.',
      rationale: 'A handful of exactly solvable problems teach the patterns behind atoms, molecules and devices.',
      prereqs: ['qm-u2'],
      objectives: ['Separate variables to find stationary states.', 'Solve the infinite square well.', 'Use ladder operators for the oscillator.', 'Describe wave-packet spreading.', 'Compute tunnelling probabilities.'],
      terms: ['stationary state', 'energy eigenvalue', 'ladder operator', 'group velocity', 'transmission coefficient'],
      topics: [
        { t: '3.1|The Time-Dependent and Time-Independent Equations', minutes: 60 },
        { t: '3.2|The Infinite Square Well', minutes: 60 },
        { t: '3.3|The Harmonic Oscillator', minutes: 65 },
        { t: '3.4|Free Particles and Wave Packets', minutes: 60 },
        { t: '3.5|Tunnelling', minutes: 60 },
      ],
    },
    {
      id: 'qm-u4', code: '4', title: 'Quantum States and Operators',
      summary: 'Hilbert space, Dirac notation, Hermitian operators, commutators and compatible observables.',
      rationale: 'The linear-algebra formulation makes the theory general: the same rules cover spin, atoms and qubits.',
      prereqs: ['qm-u3'],
      objectives: ['Use bras, kets and inner products.', 'Recognise Hermitian operators and their properties.', 'Compute commutators and the generalised uncertainty relation.', 'Expand states in eigenbases.', 'Identify compatible observables.'],
      terms: ['ket', 'inner product', 'Hermitian operator', 'commutator', 'eigenbasis', 'complete set of commuting observables'],
      topics: [
        { t: '4.1|Hilbert Space and Dirac Notation', minutes: 60 },
        { t: '4.2|Hermitian Operators', minutes: 55 },
        { t: '4.3|Commutators', minutes: 55 },
        { t: '4.4|Eigenvalues and Eigenstates', minutes: 55 },
        { t: '4.5|Compatible Observables', minutes: 55 },
      ],
    },
    {
      id: 'qm-u5', code: '5', title: 'Angular Momentum',
      summary: 'Orbital angular momentum, spherical harmonics and the hydrogen atom.',
      rationale: 'Rotational symmetry organises atoms; hydrogen is the one atom solved exactly.',
      prereqs: ['qm-u4'],
      objectives: ['Use the angular-momentum algebra and its eigenvalues.', 'Describe spherical harmonics.', 'Derive and use the hydrogen energy levels and degeneracies.'],
      terms: ['quantum numbers l and m', 'spherical harmonic', 'Bohr radius', 'Rydberg energy', 'degeneracy'],
      topics: [
        { t: '5.1|Orbital Angular Momentum', minutes: 60 },
        { t: '5.2|Spherical Harmonics', minutes: 55 },
        { t: '5.3|The Hydrogen Atom', minutes: 70 },
      ],
    },
    {
      id: 'qm-u6', code: '6', title: 'Spin',
      summary: 'Spin-½, Pauli matrices, the Stern–Gerlach experiment, adding angular momenta and identical particles.',
      rationale: 'Spin has no classical counterpart, yet it explains magnetism, the periodic table and qubits.',
      prereqs: ['qm-u5'],
      objectives: ['Compute with Pauli matrices and spinors.', 'Predict Stern–Gerlach outcomes.', 'Combine angular momenta into total-spin states.', 'Apply the symmetrisation postulate and Pauli exclusion.'],
      terms: ['spinor', 'Pauli matrices', 'singlet', 'triplet', 'boson', 'fermion', 'exchange symmetry'],
      topics: [
        { t: '6.1|Spin-½ and the Pauli Matrices', minutes: 60 },
        { t: '6.2|The Stern–Gerlach Experiment', minutes: 50 },
        { t: '6.3|Addition of Angular Momenta', minutes: 65 },
        { t: '6.4|Identical Particles', minutes: 60 },
      ],
    },
    {
      id: 'qm-u7', code: '7', title: 'Approximation Methods',
      summary: 'Perturbation theory (non-degenerate, degenerate, time-dependent) and the variational principle.',
      rationale: 'Almost no real problem is exactly solvable; these methods give controlled approximations.',
      prereqs: ['qm-u6'],
      objectives: ['Compute first- and second-order energy shifts.', 'Diagonalise a perturbation in a degenerate subspace.', 'Bound ground-state energies variationally.', 'Use Fermi’s golden rule and first-order transition probabilities.'],
      terms: ['perturbation', 'first-order shift', 'degenerate subspace', 'trial wave function', 'transition rate', 'Fermi’s golden rule'],
      topics: [
        { t: '7.1|Time-Independent Perturbation Theory', minutes: 65 },
        { t: '7.2|Degenerate Perturbation Theory', minutes: 60 },
        { t: '7.3|The Variational Principle', minutes: 60 },
        { t: '7.4|Time-Dependent Perturbation Theory', minutes: 65 },
      ],
    },
    {
      id: 'qm-u8', code: '8', title: 'Quantum Measurement',
      summary: 'The measurement postulate, density matrices, entanglement, Bell’s theorem and interpretations.',
      rationale: 'What happens when we look is the deepest open question in the theory, and entanglement is now a technology.',
      prereqs: ['qm-u7'],
      objectives: ['Apply the measurement postulate and state update.', 'Use density matrices for mixed states.', 'Recognise entangled states and compute Bell correlations.', 'Compare the main interpretations fairly.'],
      terms: ['projection postulate', 'density matrix', 'purity', 'entanglement', 'CHSH inequality', 'decoherence'],
      topics: [
        { t: '8.1|The Measurement Postulate', minutes: 55 },
        { t: '8.2|Density Matrices', minutes: 60 },
        { t: '8.3|Entanglement and Bell’s Theorem', minutes: 65 },
        { t: '8.4|Interpretations of Quantum Mechanics', minutes: 55 },
      ],
    },
  ],
};
