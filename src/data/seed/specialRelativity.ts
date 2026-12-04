import type { CourseSpec } from '../build';

/**
 * Special Relativity: Einstein’s postulates, simultaneity and spacetime
 * diagrams, Lorentz transformations with time dilation, length contraction,
 * velocity addition and the invariant interval, relativistic dynamics, and
 * the tensor notation that puts electromagnetism in covariant form.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax University Physics Volume 3 (chapter 5) and David
 * Tong’s Cambridge lecture notes on Dynamics and Relativity (chapter 7) and
 * on Electromagnetism (chapter 4), cited by section or listed topic; wording,
 * examples and questions are original. Every numeric answer is recomputed by
 * docs/verification/special_relativity_check.py.
 * Verification: docs/verification/special-relativity.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const specialRelativity: CourseSpec = {
  subject: {
    id: 'sr',
    name: 'Special Relativity',
    shortName: 'Special Relativity',
    description: 'Space and time as one spacetime: Einstein’s postulates, the relativity of simultaneity and spacetime diagrams, Lorentz transformations with time dilation, length contraction, velocity addition and the invariant interval, four-vectors and the Doppler effect, relativistic momentum and energy, E = mc², particle collisions and thresholds, index notation, the metric tensor and electromagnetism in covariant form.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'State Einstein’s postulates and explain the evidence for them.',
      'Use the Lorentz transformation and spacetime diagrams to reason about simultaneity and causality.',
      'Compute time dilation, length contraction, relativistic velocity addition and invariant intervals.',
      'Use four-vectors, relativistic energy and momentum and E = mc² in decays and collisions.',
      'Work with index notation and the Minkowski metric, and write electromagnetism in covariant form.',
    ],
    scope: 'Four units for upper-division students after Classical Mechanics. SI units with c = 2.998 × 10⁸ m/s; particle energies in MeV. Metric signature (+, −, −, −). Accelerated frames beyond the constant-acceleration rocket, and general relativity, are outside the course.',
    priorKnowledge: 'Classical mechanics, electromagnetism at the level of Maxwell’s equations, and matrices.',
    targetProficiency: 'An upper-division undergraduate special relativity course for physics students.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-mod', courseId: 'special-relativity', levels: ['advanced-undergraduate'] },
    references: [
      { id: 'sr-ref-openstax', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; tagged CC BY 4.0 there, CC BY-NC-SA 4.0 on openstax.org; cited and linked only)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited by section of chapter 5 “Relativity”.' },
      { id: 'sr-ref-tong-dr', title: 'Lectures on Dynamics and Relativity', author: 'David Tong, University of Cambridge (no licence stated; cited and linked only)', url: 'https://davidtong.org/teaching/dynamics-and-relativity/', note: 'Cited by the topics listed for chapter 7 “Special Relativity”.' },
      { id: 'sr-ref-tong-em', title: 'Lectures on Electromagnetism', author: 'David Tong, University of Cambridge (no licence stated; cited and linked only)', url: 'https://davidtong.org/teaching/electromagnetism/', note: 'Cited by the topics listed for chapter 4 “Electromagnetism and Relativity”.' },
    ],
  },
  courseId: 'sr-c',
  courseTitle: 'Special Relativity',
  courseSummary: 'Four units from Einstein’s postulates to Maxwell’s equations in covariant form, with every answer recomputed.',
  units: [
    {
      id: 'sr-u1', code: '1', title: 'Postulates and Spacetime',
      summary: 'Einstein’s postulates, the relativity of simultaneity and spacetime diagrams.',
      rationale: 'Two simple postulates force a new view of time, and spacetime diagrams make it visible.',
      objectives: ['State the two postulates and the Michelson–Morley evidence.', 'Compute how simultaneity changes between frames.', 'Draw boosted axes and transform events with the Lorentz transformation.'],
      terms: ['inertial frame', 'invariance of c', 'event', 'relativity of simultaneity', 'world line', 'light cone'],
      topics: T('1', ['Einstein’s Postulates', 'Simultaneity', 'Spacetime Diagrams']),
    },
    {
      id: 'sr-u2', code: '2', title: 'Lorentz Transformations', prereqs: ['sr-u1'],
      summary: 'Time dilation, length contraction, velocity addition and the invariant interval.',
      rationale: 'The Lorentz transformation’s consequences are measured every day in accelerators and satellites.',
      objectives: ['Compute dilated times and contracted lengths.', 'Add velocities relativistically and with rapidities.', 'Classify intervals and compute proper time and proper distance.'],
      terms: ['proper time', 'time dilation', 'proper length', 'length contraction', 'rapidity', 'spacetime interval'],
      topics: T('2', ['Time Dilation', 'Length Contraction', 'Velocity Addition', 'The Invariant Interval']),
    },
    {
      id: 'sr-u3', code: '3', title: 'Relativistic Dynamics', prereqs: ['sr-u2'],
      summary: 'Four-vectors and the Doppler effect, relativistic momentum and energy, E = mc² and particle collisions.',
      rationale: 'Conservation of four-momentum governs every decay, collision and accelerator design.',
      objectives: ['Use four-velocity and the wave four-vector, including the Doppler effect.', 'Relate energy, momentum and mass.', 'Find invariant masses, decay momenta and thresholds.'],
      terms: ['four-vector', 'four-momentum', 'rest energy', 'binding energy', 'invariant mass', 'threshold energy'],
      topics: T('3', ['Four-Vectors', 'Relativistic Momentum and Energy', 'E = mc²', 'Particle Collisions']),
    },
    {
      id: 'sr-u4', code: '4', title: 'Tensor Fundamentals', prereqs: ['sr-u3'],
      summary: 'Index notation, the metric tensor and electromagnetism in covariant form.',
      rationale: 'Tensor notation makes Lorentz invariance automatic and prepares for general relativity.',
      objectives: ['Use the summation convention and upper and lower indices.', 'Raise and lower indices with the Minkowski metric.', 'Transform electric and magnetic fields and use their invariants.'],
      terms: ['summation convention', 'contravariant', 'covariant', 'Minkowski metric', 'field tensor', 'four-current'],
      topics: T('4', ['Index Notation', 'The Metric Tensor', 'Electromagnetism in Covariant Form']),
    },
  ],
};
