import type { CourseSpec } from '../build';

/**
 * Quantum Information: qubits and the Bloch sphere, single-qubit gates,
 * composite systems and Bell states, CHSH inequalities, density matrices and
 * entanglement entropy, two-qubit gates and universality, teleportation and
 * superdense coding, Grover’s search, the quantum Fourier transform and
 * Shor’s algorithm, repetition and stabiliser codes, fault tolerance, BB84
 * and entanglement-based key distribution. Built to the full standard
 * (lesson, guided steps, six questions and a lab game per topic).
 *
 * Scope follows John Preskill’s Caltech lecture notes for Physics 219
 * (Quantum Computation) and the Open University’s OpenLearn course
 * “Introduction to quantum computing”, cited by chapter or section; wording,
 * examples and questions are original. Every numeric answer is recomputed
 * by docs/verification/quantum_information_check.py.
 * Verification: docs/verification/quantum-information.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const quantumInformation: CourseSpec = {
  subject: {
    id: 'qin',
    name: 'Quantum Information',
    shortName: 'QInfo',
    description: 'Information carried by quantum systems: qubits and gates, entanglement and Bell inequalities, circuits and teleportation, the algorithms of Grover and Shor, error-correcting codes and fault tolerance, and quantum key distribution.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Describe qubits with state vectors, the Bloch sphere and density matrices.',
      'Apply single- and two-qubit gates and recognise entangled states.',
      'Test local realism with the CHSH inequality and quantify entanglement with the entropy.',
      'Follow teleportation, superdense coding, Grover’s search and Shor’s period finding step by step.',
      'Explain how repetition, stabiliser and surface codes protect quantum information below a threshold.',
      'Estimate the security and rate of BB84 and entanglement-based key distribution.',
    ],
    scope: 'Six units for students who have taken Quantum Mechanics and Linear Algebra. States are written in the computational basis |0⟩, |1⟩; logarithms in entropies are base 2. Hardware is discussed only through error rates and losses; complexity theory is informal.',
    priorKnowledge: 'Quantum mechanics of spin-½ (states, measurement, unitary evolution) and linear algebra (complex vectors, matrices, eigenvalues, tensor products).',
    targetProficiency: 'A first graduate course in quantum information and computation.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'quantum-information', levels: ['graduate'] },
    references: [
      { id: 'qin-ref-preskill', title: 'Physics 219/Computer Science 219: Quantum Computation, lecture notes', author: 'John Preskill, Caltech (no licence stated, linked only)', url: 'https://preskill.caltech.edu/ph219/', note: 'Cited by chapter.' },
      { id: 'qin-ref-openlearn', title: 'Introduction to quantum computing', author: 'The Open University, OpenLearn (CC BY-NC-SA 4.0)', url: 'https://www.open.edu/openlearn/science-maths-technology/introduction-quantum-computing/altformat-printable', note: 'Cited by section.' },
    ],
  },
  courseId: 'qin-c',
  courseTitle: 'Quantum Information',
  courseSummary: 'Six units from the qubit to quantum key distribution, with every answer recomputed.',
  units: [
    {
      id: 'qin-u1', code: '1', title: 'Qubits and Quantum Gates',
      summary: 'Qubits and the Bloch sphere; single-qubit gates and measurement.',
      rationale: 'Everything later is built from two-level systems and the rotations that act on them.',
      objectives: ['Write a qubit state, find measurement probabilities and place it on the Bloch sphere.', 'Apply Pauli, Hadamard, phase and rotation gates.'],
      terms: ['qubit', 'Bloch sphere', 'Born rule', 'Pauli gates', 'Hadamard gate', 'phase gate'],
      topics: T('1', ['Qubits and the Bloch Sphere', 'Single-Qubit Gates and Measurement']),
    },
    {
      id: 'qin-u2', code: '2', title: 'Entanglement', prereqs: ['qin-u1'],
      summary: 'Composite systems and Bell states; Bell inequalities and CHSH; density matrices and entanglement entropy.',
      rationale: 'Entanglement is the resource that separates quantum from classical information.',
      objectives: ['Recognise product and entangled states and find Schmidt coefficients.', 'Compute CHSH values and compare them with the local bound.', 'Use density matrices, reduced states and the von Neumann entropy.'],
      terms: ['tensor product', 'Bell state', 'Schmidt decomposition', 'CHSH inequality', 'density matrix', 'entanglement entropy'],
      topics: T('2', ['Composite Systems and Bell States', 'Bell Inequalities and CHSH', 'Density Matrices and Entanglement Entropy']),
    },
    {
      id: 'qin-u3', code: '3', title: 'Quantum Circuits', prereqs: ['qin-u2'],
      summary: 'Two-qubit gates and universality; teleportation and superdense coding.',
      rationale: 'Circuits of a few gate types can build any computation, and with entanglement they move quantum states.',
      objectives: ['Use CNOT, CZ, SWAP and Toffoli gates and explain universal gate sets.', 'Run teleportation and superdense coding and count their resources.'],
      terms: ['CNOT gate', 'universal gate set', 'Toffoli gate', 'quantum teleportation', 'superdense coding', 'ebit'],
      topics: T('3', ['Two-Qubit Gates and Universality', 'Teleportation and Superdense Coding']),
    },
    {
      id: 'qin-u4', code: '4', title: 'Quantum Algorithms', prereqs: ['qin-u3'],
      summary: 'Oracle algorithms and Grover’s search; the quantum Fourier transform and Shor’s algorithm.',
      rationale: 'Interference lets a quantum computer answer some questions with far fewer steps than any known classical method.',
      objectives: ['Count queries in Deutsch–Jozsa and iterations in Grover’s search.', 'Find periods with the quantum Fourier transform and turn them into factors.'],
      terms: ['oracle', 'Deutsch–Jozsa algorithm', 'Grover’s algorithm', 'quantum Fourier transform', 'period finding', 'Shor’s algorithm'],
      topics: T('4', ['Oracle Algorithms and Grover’s Search', 'The Quantum Fourier Transform and Shor’s Algorithm']),
    },
    {
      id: 'qin-u5', code: '5', title: 'Quantum Error Correction', prereqs: ['qin-u4'],
      summary: 'The bit-flip code and Shor’s code; stabiliser codes and fault tolerance.',
      rationale: 'Without error correction no large quantum computation would survive its own noise.',
      objectives: ['Correct single errors with repetition codes and measure syndromes.', 'Read code parameters, distances and thresholds.'],
      terms: ['syndrome', 'repetition code', 'Shor code', 'stabiliser', 'code distance', 'threshold theorem'],
      topics: T('5', ['The Bit-Flip Code and Shor’s Code', 'Stabiliser Codes and Fault Tolerance']),
    },
    {
      id: 'qin-u6', code: '6', title: 'Quantum Cryptography', prereqs: ['qin-u5'],
      summary: 'No-cloning and BB84; entanglement-based key distribution and privacy amplification.',
      rationale: 'The same rules that make quantum states fragile make eavesdropping detectable.',
      objectives: ['Explain no-cloning and run BB84 with an eavesdropper.', 'Estimate key rates from error rates and channel loss.'],
      terms: ['no-cloning theorem', 'BB84', 'quantum bit error rate', 'privacy amplification', 'E91 protocol', 'channel loss'],
      topics: T('6', ['No-Cloning and BB84', 'Entanglement-Based Key Distribution and Privacy Amplification']),
    },
  ],
};
