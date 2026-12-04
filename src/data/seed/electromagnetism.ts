import type { CourseSpec } from '../build';

/**
 * Electromagnetism: electric fields, Gauss’s law, the electric potential,
 * magnetic fields, induction, Maxwell’s equations and electromagnetic waves.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax University Physics Volume 2 (CC BY 4.0) and Steven
 * Ellingson’s Electromagnetics I (CC BY-SA 4.0), both on LibreTexts; wording,
 * examples and questions are original. Every numeric answer is recomputed by
 * docs/verification/electromagnetism_check.py.
 * Verification: docs/verification/electromagnetism.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const electromagnetism: CourseSpec = {
  subject: {
    id: 'em',
    name: 'Electromagnetism',
    shortName: 'Electromagnetism',
    description: 'Electrostatics, magnetostatics and electrodynamics in vector-calculus form: Coulomb’s law and fields of continuous charge, Gauss’s law in integral and differential form, the potential with Poisson’s and Laplace’s equations, the Lorentz force, the Biot–Savart and Ampère laws, Faraday’s law and inductance, the displacement current and Maxwell’s equations, and electromagnetic waves with their energy, momentum and radiation.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Compute electric fields of point charges and continuous distributions, and their flux.',
      'Use Gauss’s law in integral and differential form for symmetric distributions.',
      'Find potentials, solve simple Poisson and Laplace problems and apply boundary conditions at conductors.',
      'Compute magnetic forces and fields with the Lorentz force, the Biot–Savart law and Ampère’s law.',
      'Apply Faraday’s law, compute inductances and store energy in magnetic fields.',
      'State Maxwell’s equations, explain the displacement current and use conservation of charge and energy.',
      'Derive the wave equation and describe plane waves, polarisation, radiation pressure and radiated power.',
    ],
    scope: 'Seven units for upper-division undergraduates after a calculus-based introductory physics course and multivariable calculus. SI units throughout. Special relativity, waveguides and fields in detailed material models are outside the course.',
    priorKnowledge: 'Calculus-based introductory physics (electricity and magnetism) and Multivariable Calculus (gradient, divergence, curl and the integral theorems).',
    targetProficiency: 'A first upper-division course in electromagnetism for physics and engineering students.',
    weeklyHours: 6,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-class', courseId: 'electromagnetism', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'em-ref-openstax', title: 'University Physics Volume 2 (Thermodynamics, Electricity, and Magnetism)', author: 'OpenStax (CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)', note: 'Cited by chapter for charges and fields, Gauss’s law, potential, magnetic fields, induction, inductance and waves.' },
      { id: 'em-ref-ellingson', title: 'Electromagnetics I', author: 'Steven W. Ellingson, Virginia Tech (CC BY-SA 4.0)', url: 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_I_(Ellingson)', note: 'Cited by chapter for vector analysis, electrostatics, magnetostatics, time-varying fields and plane waves.' },
    ],
  },
  courseId: 'em-c',
  courseTitle: 'Electromagnetism',
  courseSummary: 'Seven units from Coulomb’s law to radiation, with every answer recomputed.',
  units: [
    {
      id: 'em-u1', code: '1', title: 'Electric Fields',
      summary: 'Coulomb’s law, superposition, fields of continuous charge, field lines and flux.',
      rationale: 'The field is the central idea of the course: charges make fields, and fields push charges.',
      objectives: ['Apply Coulomb’s law and superposition.', 'Integrate over line, surface and volume charge.', 'Compute electric flux through a surface.'],
      terms: ['Coulomb’s law', 'superposition', 'charge density', 'electric field', 'field line', 'flux'],
      topics: T('1', ['Coulomb’s Law', 'Field of Continuous Distributions', 'Field Lines and Flux']),
    },
    {
      id: 'em-u2', code: '2', title: 'Gauss’s Law', prereqs: ['em-u1'],
      summary: 'Gauss’s law as a flux statement, as a divergence statement, and as a tool for symmetric charge.',
      rationale: 'Gauss’s law turns hard integrals into one line whenever symmetry allows.',
      objectives: ['State and apply the integral form.', 'Use the divergence form ∇·E = ρ/ε₀.', 'Choose Gaussian surfaces for spheres, lines and planes.'],
      terms: ['Gaussian surface', 'enclosed charge', 'divergence', 'divergence theorem', 'spherical symmetry', 'surface charge'],
      topics: T('2', ['Integral Form', 'Differential Form and Divergence', 'Symmetric Charge Distributions']),
    },
    {
      id: 'em-u3', code: '3', title: 'Electric Potential', prereqs: ['em-u2'],
      summary: 'Potential and work, Poisson’s and Laplace’s equations, conductors and boundary conditions.',
      rationale: 'A scalar potential is easier to compute and to reason with than a vector field.',
      objectives: ['Relate potential, field and work.', 'Solve Laplace’s equation in simple geometries.', 'Apply the boundary conditions at conductors and compute capacitance.'],
      terms: ['electric potential', 'potential energy', 'Laplace’s equation', 'Poisson’s equation', 'conductor', 'capacitance'],
      topics: T('3', ['Potential and Work', 'Poisson and Laplace Equations', 'Conductors and Boundary Conditions']),
    },
    {
      id: 'em-u4', code: '4', title: 'Magnetic Fields', prereqs: ['em-u1'],
      summary: 'The Lorentz force, the Biot–Savart law, Ampère’s law and the vector potential.',
      rationale: 'Moving charges make and feel magnetic fields; these four tools cover magnetostatics.',
      objectives: ['Compute forces on moving charges and currents.', 'Find fields of wires and loops by Biot–Savart.', 'Use Ampère’s law for symmetric currents.', 'Relate B to the vector potential A.'],
      terms: ['Lorentz force', 'cyclotron frequency', 'Biot–Savart law', 'Ampère’s law', 'solenoid', 'vector potential'],
      topics: T('4', ['Lorentz Force', 'Biot–Savart Law', 'Ampère’s Law', 'Vector Potential']),
    },
    {
      id: 'em-u5', code: '5', title: 'Electromagnetic Induction', prereqs: ['em-u4'],
      summary: 'Faraday’s law, self- and mutual inductance, and energy stored in magnetic fields.',
      rationale: 'Changing magnetic flux drives currents; this is how generators and transformers work.',
      objectives: ['Apply Faraday’s and Lenz’s laws.', 'Compute self- and mutual inductances.', 'Find energy stored in inductors and magnetic fields.'],
      terms: ['magnetic flux', 'emf', 'Lenz’s law', 'inductance', 'RL time constant', 'magnetic energy density'],
      topics: T('5', ['Faraday’s Law', 'Inductance', 'Energy in Magnetic Fields']),
    },
    {
      id: 'em-u6', code: '6', title: 'Maxwell Equations', prereqs: ['em-u2', 'em-u5'],
      summary: 'The displacement current, Maxwell’s equations in vacuum and in matter, and conservation laws.',
      rationale: 'With the displacement current the four equations become complete and consistent with conservation of charge.',
      objectives: ['Explain why Ampère’s law needs the displacement current.', 'State Maxwell’s equations in vacuum and in linear matter.', 'Use the continuity equation and Poynting’s theorem.'],
      terms: ['displacement current', 'continuity equation', 'permittivity', 'permeability', 'Poynting vector', 'energy density'],
      topics: T('6', ['Displacement Current', 'Maxwell’s Equations in Vacuum and Matter', 'Conservation Laws']),
    },
    {
      id: 'em-u7', code: '7', title: 'Electromagnetic Waves', prereqs: ['em-u6'],
      summary: 'The wave equation, plane waves and polarisation, energy and momentum of light, and radiation.',
      rationale: 'Maxwell’s equations predict waves travelling at c; light is one of them.',
      objectives: ['Derive the wave equation and the speed c = 1/√(μ₀ε₀).', 'Describe plane waves and polarisation, including Malus’s law.', 'Compute intensity and radiation pressure.', 'Use the Larmor formula for radiated power.'],
      terms: ['wave equation', 'plane wave', 'polarisation', 'intensity', 'radiation pressure', 'Larmor formula'],
      topics: T('7', ['Wave Equation', 'Plane Waves and Polarisation', 'Energy and Momentum of Light', 'Radiation']),
    },
  ],
};
