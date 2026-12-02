import type { CourseSpec } from '../build';

/**
 * Classical Mechanics: Newtonian mechanics in vector form, conservation laws,
 * central forces, rigid bodies, oscillations, and the Lagrangian and
 * Hamiltonian formulations. Brought to the full standard (lesson, guided
 * steps, six questions and a bench for every topic).
 *
 * Scope follows OpenStax University Physics Vol. 1 (Newtonian parts) and
 * D. Tong's Cambridge lecture notes (Dynamics and Relativity; Classical
 * Dynamics); wording is original. Verification:
 * docs/verification/classical-mechanics.md.
 */
export const classicalMechanics: CourseSpec = {
  subject: {
    id: 'cm',
    name: 'Classical Mechanics',
    shortName: 'Classical Mechanics',
    description: 'Newtonian mechanics to its reformulations: conservation laws, central forces and orbits, rigid bodies, oscillations, and Lagrangian and Hamiltonian mechanics.',
    level: 'AP / first-year university',
    category: 'Physical sciences',
    objectives: [
      'Describe motion with vectors and apply Newton’s laws, including drag and non-inertial frames.',
      'Use conservation of momentum, energy and angular momentum to solve problems without integrating the motion.',
      'Reduce two-body central-force problems to one dimension and derive Kepler’s laws.',
      'Compute moments of inertia and analyse rotating rigid bodies with Euler’s equations.',
      'Analyse free, damped, driven and coupled oscillations and find normal modes.',
      'Write Lagrangians in generalised coordinates and connect symmetries to conservation laws.',
      'Pass to Hamilton’s equations, phase space, Poisson brackets and canonical transformations.',
    ],
    scope: 'Seven units: Newtonian mechanics; conservation laws; central forces; rotational dynamics; oscillations; Lagrangian mechanics; Hamiltonian mechanics.',
    priorKnowledge: 'AP Physics C: Mechanics (or equivalent), Multivariable Calculus and Differential Equations.',
    targetProficiency: 'A second university course in mechanics, enough for quantum mechanics, statistical mechanics and orbital or robotic dynamics.',
    weeklyHours: 4,
    emblem: 'scales',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-class', courseId: 'classical-mechanics', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'cm-ref-openstax', title: 'University Physics Volume 1', author: 'S. J. Ling, J. Sanny, W. Moebs et al. (OpenStax; CC BY-NC-SA 4.0)', url: 'https://openstax.org/details/books/university-physics-volume-1', note: 'Free textbook for the Newtonian parts (units 1–5).' },
      { id: 'cm-ref-tong-dr', title: 'Lectures on Dynamics and Relativity', author: 'D. Tong (University of Cambridge, free lecture notes)', url: 'https://davidtong.org/teaching/dynamics-and-relativity/', note: 'Central forces, systems of particles, non-inertial frames.' },
      { id: 'cm-ref-tong-cd', title: 'Lectures on Classical Dynamics', author: 'D. Tong (University of Cambridge, free lecture notes)', url: 'https://davidtong.org/teaching/classical-dynamics/', note: 'Lagrangian and Hamiltonian mechanics, rigid bodies, normal modes.' },
      { id: 'cm-ref-taylor', title: 'Classical Mechanics', author: 'J. R. Taylor (University Science Books, 2005)' },
    ],
  },
  courseId: 'cm-c',
  courseTitle: 'Classical Mechanics',
  courseSummary: 'Seven units from Newton’s laws to phase space.',
  units: [
    {
      id: 'cm-u1', code: '1', title: 'Newtonian Mechanics',
      summary: 'Kinematics with vectors, Newton’s laws, free-body analysis, drag and rotating frames.',
      rationale: 'Every later formulation must reproduce Newton’s laws; working them in vector form prepares for the rest of the course.',
      objectives: ['Differentiate position vectors, including in polar coordinates.', 'Apply Newton’s laws with free-body diagrams.', 'Solve motion with linear and quadratic drag.', 'Use fictitious forces in accelerating and rotating frames.'],
      terms: ['inertial frame', 'free-body diagram', 'terminal velocity', 'Coriolis force', 'centrifugal force'],
      topics: [
        { t: '1.1|Kinematics in Vector Form', minutes: 55 },
        { t: '1.2|Newton’s Laws', minutes: 50 },
        { t: '1.3|Forces and Free-Body Analysis', minutes: 60 },
        { t: '1.4|Motion with Drag', minutes: 60 },
        { t: '1.5|Non-Inertial Frames', minutes: 65 },
      ],
    },
    {
      id: 'cm-u2', code: '2', title: 'Conservation Laws',
      summary: 'Momentum, energy and angular momentum, and their use in collisions.',
      rationale: 'Conservation laws answer questions about motion without solving the equations of motion.',
      prereqs: ['cm-u1'],
      objectives: ['Use impulse and momentum conservation, including for the centre of mass.', 'Apply the work–energy theorem.', 'Recognise conservative forces and use potential-energy diagrams.', 'Use angular momentum and torque.', 'Analyse elastic and inelastic collisions.'],
      terms: ['impulse', 'centre of mass', 'conservative force', 'potential energy', 'angular momentum', 'coefficient of restitution'],
      topics: [
        { t: '2.1|Momentum and Impulse', minutes: 55 },
        { t: '2.2|Work and Kinetic Energy', minutes: 55 },
        { t: '2.3|Potential Energy and Conservative Forces', minutes: 60 },
        { t: '2.4|Angular Momentum', minutes: 60 },
        { t: '2.5|Collisions', minutes: 60 },
      ],
    },
    {
      id: 'cm-u3', code: '3', title: 'Central Forces',
      summary: 'The two-body problem, the effective potential, Kepler’s laws, orbits and scattering.',
      rationale: 'Planets, satellites and the Rutherford atom are all central-force problems; they show conservation laws at full power.',
      prereqs: ['cm-u2'],
      objectives: ['Reduce a two-body problem with the reduced mass.', 'Use the effective potential to classify orbits.', 'Derive and apply Kepler’s laws.', 'Compute orbital speeds, energies and scattering angles.'],
      terms: ['reduced mass', 'effective potential', 'eccentricity', 'escape speed', 'impact parameter'],
      topics: [
        { t: '3.1|The Central-Force Problem and Reduced Mass', minutes: 60 },
        { t: '3.2|The Effective Potential', minutes: 60 },
        { t: '3.3|Kepler’s Laws', minutes: 65 },
        { t: '3.4|Orbits and Scattering', minutes: 65 },
      ],
    },
    {
      id: 'cm-u4', code: '4', title: 'Rotational Dynamics',
      summary: 'Angular velocity, the inertia tensor, Euler’s equations and spinning tops.',
      rationale: 'Wheels, satellites, gyroscopes and the Earth’s wobble all need rotation in three dimensions.',
      prereqs: ['cm-u2'],
      objectives: ['Relate velocities in a rigid body to the angular velocity.', 'Compute inertia tensors and principal axes.', 'Use Euler’s equations for rotating bodies.', 'Explain stability of free rotation and precession of tops.'],
      terms: ['angular velocity', 'inertia tensor', 'principal axes', 'parallel-axis theorem', 'precession'],
      topics: [
        { t: '4.1|Rigid-Body Kinematics', minutes: 55 },
        { t: '4.2|The Moment of Inertia Tensor', minutes: 65 },
        { t: '4.3|Euler’s Equations', minutes: 65 },
        { t: '4.4|Torque-Free Motion and the Spinning Top', minutes: 65 },
      ],
    },
    {
      id: 'cm-u5', code: '5', title: 'Oscillations',
      summary: 'Simple harmonic motion, damping, resonance and normal modes.',
      rationale: 'Near any stable equilibrium, motion is oscillatory; normal modes describe molecules, bridges and crystals.',
      prereqs: ['cm-u2'],
      objectives: ['Solve simple harmonic motion and use energy in oscillators.', 'Classify damped motion and use the quality factor.', 'Analyse driven oscillators and resonance.', 'Find normal modes of coupled oscillators.'],
      terms: ['simple harmonic motion', 'quality factor', 'resonance', 'normal mode', 'beats'],
      topics: [
        { t: '5.1|Simple Harmonic Motion', minutes: 55 },
        { t: '5.2|Damped Oscillations', minutes: 55 },
        { t: '5.3|Driven Oscillations and Resonance', minutes: 60 },
        { t: '5.4|Coupled Oscillators and Normal Modes', minutes: 65 },
      ],
    },
    {
      id: 'cm-u6', code: '6', title: 'Lagrangian Mechanics',
      summary: 'Generalised coordinates, the principle of least action, constraints and Noether’s theorem.',
      rationale: 'The Lagrangian handles constraints and odd coordinates with ease, and makes the link between symmetry and conservation exact.',
      prereqs: ['cm-u5'],
      objectives: ['Choose generalised coordinates and count degrees of freedom.', 'Find extremals with the Euler–Lagrange equation.', 'Derive equations of motion from a Lagrangian.', 'Handle constraints and find conserved quantities from symmetries.'],
      terms: ['generalised coordinate', 'action', 'Euler–Lagrange equation', 'holonomic constraint', 'cyclic coordinate', 'Noether’s theorem'],
      topics: [
        { t: '6.1|Generalised Coordinates', minutes: 50 },
        { t: '6.2|The Calculus of Variations', minutes: 65 },
        { t: '6.3|The Euler–Lagrange Equations', minutes: 65 },
        { t: '6.4|Constraints', minutes: 60 },
        { t: '6.5|Symmetries and Noether’s Theorem', minutes: 60 },
      ],
    },
    {
      id: 'cm-u7', code: '7', title: 'Hamiltonian Mechanics',
      summary: 'Hamilton’s equations, phase space, Poisson brackets, Liouville’s theorem and canonical transformations.',
      rationale: 'The Hamiltonian view is the gateway to statistical mechanics, chaos and quantum mechanics.',
      prereqs: ['cm-u6'],
      objectives: ['Build the Hamiltonian by a Legendre transform and write Hamilton’s equations.', 'Draw and read phase-space portraits.', 'Compute Poisson brackets and use them to test conservation.', 'Apply Liouville’s theorem and recognise canonical transformations.'],
      terms: ['Hamiltonian', 'canonical momentum', 'phase space', 'Poisson bracket', 'Liouville’s theorem', 'canonical transformation'],
      topics: [
        { t: '7.1|The Legendre Transform and Hamilton’s Equations', minutes: 65 },
        { t: '7.2|Phase Space', minutes: 55 },
        { t: '7.3|Poisson Brackets', minutes: 60 },
        { t: '7.4|Liouville’s Theorem', minutes: 55 },
        { t: '7.5|Canonical Transformations', minutes: 65 },
      ],
    },
  ],
};
