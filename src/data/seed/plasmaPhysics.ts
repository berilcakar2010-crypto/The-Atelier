import type { CourseSpec } from '../build';

/**
 * Plasma Physics: Debye shielding and plasma parameters, plasma
 * oscillations and collisions, gyration, guiding-centre drifts, magnetic
 * mirrors, the two-fluid equations and MHD, electron, ion-acoustic and
 * Alfvén waves, the Vlasov equation and Landau damping, fusion power and
 * confinement. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic).
 *
 * Scope follows Richard Fitzpatrick’s Plasma Physics lectures, Ian
 * Hutchinson’s MIT OpenCourseWare notes (22.611J), the plasma section of
 * Wevers’ Physics Formulas (LibreTexts) and OpenStax University Physics
 * Volume 3 section 10.7, cited by chapter or section; wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/plasma_physics_check.py.
 * Verification: docs/verification/plasma-physics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const plasmaPhysics: CourseSpec = {
  subject: {
    id: 'pla',
    name: 'Plasma Physics',
    shortName: 'Plasma',
    description: 'The physics of ionised gases, from lightning and the solar wind to fusion reactors: Debye shielding and plasma oscillations, how single charges gyrate and drift in fields, the fluid and MHD descriptions, waves, kinetic theory and Landau damping, and the conditions for controlled fusion.',
    level: 'Graduate',
    category: 'Physical sciences',
    objectives: [
      'Compute Debye lengths, plasma frequencies and collision rates, and decide when an ionised gas is a plasma.',
      'Follow charged particles through gyration, guiding-centre drifts and magnetic mirrors.',
      'Use the two-fluid and MHD equations, magnetic pressure and β.',
      'Derive the dispersion relations of electron, ion-acoustic, electromagnetic and Alfvén waves.',
      'Explain the Vlasov equation, Maxwellian distributions and Landau damping.',
      'Apply the Lawson criterion and compare magnetic and inertial confinement.',
    ],
    scope: 'Six units for students who have taken Electromagnetism and Statistical Mechanics. SI units, with temperatures in eV (1 eV = 11 605 K) and k_BT written as T in energy units where marked. Relativistic plasmas, turbulence and reactor engineering are outside the course.',
    priorKnowledge: 'Electromagnetism (Maxwell’s equations, Lorentz force) and statistical mechanics (Maxwell–Boltzmann distribution).',
    targetProficiency: 'A first graduate or advanced undergraduate course in plasma physics.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'plasma-physics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'pla-ref-fitz', title: 'Plasma Physics', author: 'Richard Fitzpatrick, The University of Texas at Austin (lecture notes; no licence stated, linked only)', url: 'https://farside.ph.utexas.edu/teaching/plasma/lectures1/index.html', note: 'Cited by chapter, numbered in the order of the contents page.' },
      { id: 'pla-ref-mit', title: 'Introduction to Plasma Physics I (22.611J, Fall 2003), lecture notes', author: 'Ian Hutchinson, MIT OpenCourseWare (CC BY-NC-SA 4.0)', url: 'https://ocw.mit.edu/courses/22-611j-introduction-to-plasma-physics-i-fall-2003/pages/lecture-notes', note: 'Cited by chapter.' },
      { id: 'pla-ref-wevers', title: 'Physics Formulas', author: 'Johan Wevers (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Mathematical_Physics_and_Pedagogy/Physics_Formulas_(Wevers)/01%3A_Subjects/1.11%3A_Plasma_physics', note: 'Cited for section 1.11 “Plasma physics”.' },
      { id: 'pla-ref-openstax', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited for section 10.7 “Nuclear Fusion”.' },
    ],
  },
  courseId: 'pla-c',
  courseTitle: 'Plasma Physics',
  courseSummary: 'Six units from Debye shielding to the Lawson criterion, with every answer recomputed.',
  units: [
    {
      id: 'pla-u1', code: '1', title: 'What Is a Plasma?',
      summary: 'Debye shielding and plasma parameters; plasma oscillations and collisions.',
      rationale: 'An ionised gas becomes a plasma when its charges act together, screening fields and oscillating as one.',
      objectives: ['Compute Debye lengths and plasma parameters.', 'Compute plasma frequencies and Coulomb collision rates.'],
      terms: ['Debye length', 'plasma parameter', 'quasineutrality', 'plasma frequency', 'Coulomb logarithm', 'Spitzer resistivity'],
      topics: T('1', ['Debye Shielding and Plasma Parameters', 'Plasma Oscillations and Collisions']),
    },
    {
      id: 'pla-u2', code: '2', title: 'Single-Particle Motion', prereqs: ['pla-u1'],
      summary: 'Gyration; guiding-centre drifts; magnetic mirrors and adiabatic invariants.',
      rationale: 'Each charge spirals around a field line, and slow forces make the spiral drift.',
      objectives: ['Compute gyrofrequencies, gyroradii and magnetic moments.', 'Compute E × B, gradient, curvature and gravitational drifts.', 'Use the first adiabatic invariant and the loss cone of a mirror.'],
      terms: ['cyclotron frequency', 'Larmor radius', 'E × B drift', 'grad-B drift', 'magnetic moment', 'loss cone'],
      topics: T('2', ['Gyration in a Magnetic Field', 'Guiding-Centre Drifts', 'Magnetic Mirrors and Adiabatic Invariants']),
    },
    {
      id: 'pla-u3', code: '3', title: 'Plasma as a Fluid', prereqs: ['pla-u2'],
      summary: 'The two-fluid equations; magnetohydrodynamics.',
      rationale: 'Averaging over many particles turns a plasma into conducting fluids carrying currents and fields.',
      objectives: ['Use fluid pressure, the diamagnetic drift and Bohm diffusion.', 'Use magnetic pressure, β, frozen-in flux and magnetic diffusion.'],
      terms: ['two-fluid model', 'diamagnetic drift', 'magnetohydrodynamics', 'magnetic pressure', 'plasma beta', 'frozen-in flux'],
      topics: T('3', ['Two-Fluid Equations', 'Magnetohydrodynamics']),
    },
    {
      id: 'pla-u4', code: '4', title: 'Waves in Plasmas', prereqs: ['pla-u3'],
      summary: 'Electron waves and cutoffs; ion-acoustic and Alfvén waves.',
      rationale: 'A plasma carries many kinds of wave, and some frequencies cannot pass through it at all.',
      objectives: ['Use the Bohm–Gross and electromagnetic dispersion relations and the cutoff density.', 'Compute ion-acoustic and Alfvén speeds.'],
      terms: ['dispersion relation', 'Bohm–Gross relation', 'cutoff', 'critical density', 'ion-acoustic wave', 'Alfvén wave'],
      topics: T('4', ['Electron Waves and Cutoffs', 'Ion-Acoustic and Alfvén Waves']),
    },
    {
      id: 'pla-u5', code: '5', title: 'Kinetic Theory', prereqs: ['pla-u4'],
      summary: 'The Vlasov equation and Maxwellian plasmas; Landau damping.',
      rationale: 'Fluids miss what happens to particles moving with a wave; kinetic theory keeps them.',
      objectives: ['Use Maxwellian speeds and energy tails.', 'Estimate Landau damping rates.'],
      terms: ['distribution function', 'Vlasov equation', 'Maxwellian', 'phase velocity', 'Landau damping', 'resonant particles'],
      topics: T('5', ['The Vlasov Equation and Distributions', 'Landau Damping']),
    },
    {
      id: 'pla-u6', code: '6', title: 'Controlled Fusion', prereqs: ['pla-u5'],
      summary: 'Fusion power and the Lawson criterion; magnetic and inertial confinement.',
      rationale: 'Fusion needs a plasma hot, dense and well enough confined for long enough.',
      objectives: ['Compute fusion power densities and the triple product.', 'Compare tokamaks and inertial confinement by their key parameters.'],
      terms: ['D–T reaction', 'Lawson criterion', 'triple product', 'tokamak', 'safety factor', 'inertial confinement'],
      topics: T('6', ['Fusion Power and the Lawson Criterion', 'Magnetic and Inertial Confinement']),
    },
  ],
};
