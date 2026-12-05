import type { CourseSpec } from '../build';

/**
 * Cosmology: the expanding universe and the Friedmann equations, the early
 * universe (nucleosynthesis and recombination), the cosmic microwave
 * background, dark matter and dark energy, and the growth of structure.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax “Astronomy 2e” (chapters 26, 28 and 29; Creative
 * Commons Attribution-NonCommercial-ShareAlike 4.0, as its preface states)
 * and Rishi Khatri’s “Lecture notes on cosmology” (TIFR; all rights
 * reserved, linked only), cited by chapter; wording, examples and questions
 * are original. Every numeric answer is recomputed by
 * docs/verification/cosmology_check.py.
 * Verification: docs/verification/cosmology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const cosmology: CourseSpec = {
  subject: {
    id: 'cos',
    name: 'Cosmology',
    shortName: 'Cosmo',
    description: 'The universe as a whole: its expansion and the Friedmann equations, the hot early universe and the light elements, the cosmic microwave background, dark matter and dark energy, and the growth of galaxies and the cosmic web.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Relate recession speeds, distances, ages and densities through Hubble’s law and the Friedmann equations.',
      'Explain how the light elements and the microwave background were made in the hot early universe.',
      'Read the CMB spectrum and its anisotropies.',
      'Weigh the evidence for dark matter and dark energy and compute with the ΛCDM model.',
      'Follow how small fluctuations grow into the large-scale structure we observe.',
    ],
    scope: 'Five units for students who have taken Astronomy and some relativity. The Friedmann equations are used rather than derived from general relativity. SI units and astronomers’ units (Mpc, solar masses, km/s/Mpc) are used; worked examples take H₀ = 70 km/s/Mpc, Ωm = 0.3 and ΩΛ = 0.7 unless stated.',
    priorKnowledge: 'Introductory astronomy, Newtonian gravity, thermal radiation, basic calculus and some special relativity.',
    targetProficiency: 'An advanced undergraduate course in cosmology.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-astro', courseId: 'cosmology', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'cos-ref-openstax', title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/astronomy-2e/pages/preface', note: 'Cited by chapter and section.' },
      { id: 'cos-ref-khatri', title: 'Lecture notes on cosmology', author: 'Rishi Khatri, Tata Institute of Fundamental Research (all rights reserved, linked only)', url: 'https://theory.tifr.res.in/~khatri/lecturenotes/cosmology/cosmology.pdf', note: 'Cited by chapter.' },
    ],
  },
  courseId: 'cos-c',
  courseTitle: 'Cosmology',
  courseSummary: 'Five units from Hubble’s law to the cosmic web, with every answer recomputed.',
  units: [
    {
      id: 'cos-u1', code: '1', title: 'Cosmological Expansion',
      summary: 'Hubble’s law and the Hubble time; the Friedmann equations and critical density; the scale factor and redshift.',
      rationale: 'Every result in cosmology rests on how the universe expands and on the equation that governs it.',
      objectives: ['Use Hubble’s law to relate speeds, distances and time scales.', 'Apply the Friedmann equations to density, curvature and deceleration.', 'Track how densities and temperature change with the scale factor.'],
      terms: ['Hubble constant', 'Hubble time', 'Friedmann equation', 'critical density', 'density parameter', 'scale factor'],
      topics: T('1', ['Hubble’s Law', 'Friedmann Equations', 'Cosmic Scale Factor']),
    },
    {
      id: 'cos-u2', code: '2', title: 'The Early Universe', prereqs: ['cos-u1'],
      summary: 'Neutron freeze-out and the making of light nuclei; the formation of neutral atoms and the release of the CMB.',
      rationale: 'The hot early universe left two fossils we can still measure: the light elements and the microwave background.',
      objectives: ['Estimate the helium fraction from the neutron-to-proton ratio.', 'Explain why recombination happens near 3000 K rather than at 13.6 eV.'],
      terms: ['freeze-out', 'neutron-to-proton ratio', 'helium mass fraction', 'recombination', 'photon-to-baryon ratio', 'last-scattering surface'],
      topics: T('2', ['Big Bang Nucleosynthesis', 'Recombination']),
    },
    {
      id: 'cos-u3', code: '3', title: 'Cosmic Microwave Background', prereqs: ['cos-u2'],
      summary: 'The discovery of the CMB and its blackbody spectrum; the dipole, the tiny fluctuations and the acoustic peaks.',
      rationale: 'The CMB is the most precisely measured blackbody known and a snapshot of the universe at 380 000 years.',
      objectives: ['Use the blackbody spectrum and its scaling with redshift.', 'Interpret the dipole and the angular scale of the acoustic peaks.'],
      terms: ['cosmic microwave background', 'blackbody spectrum', 'CMB dipole', 'temperature anisotropy', 'multipole', 'sound horizon'],
      topics: T('3', ['Discovery and Spectrum', 'Anisotropies']),
    },
    {
      id: 'cos-u4', code: '4', title: 'Dark Matter and Dark Energy', prereqs: ['cos-u1'],
      summary: 'Rotation curves, clusters and lensing; supernovae and the accelerating universe; the six-parameter standard model.',
      rationale: 'Ordinary matter is a sixth of the matter and a twentieth of the total; the rest is known only through gravity.',
      objectives: ['Weigh galaxies and clusters from motions and lensing.', 'Explain how distant supernovae revealed acceleration.', 'Compute ages and expansion rates in the ΛCDM model.'],
      terms: ['dark matter', 'virial theorem', 'gravitational lensing', 'dark energy', 'cosmological constant', 'ΛCDM model'],
      topics: T('4', ['Evidence for Dark Matter', 'Accelerating Expansion', 'ΛCDM Model']),
    },
    {
      id: 'cos-u5', code: '5', title: 'Structure Formation', prereqs: ['cos-u3', 'cos-u4'],
      summary: 'How small density contrasts grow by gravity; the cosmic web, clustering and baryon acoustic oscillations.',
      rationale: 'Galaxies and clusters grew from fluctuations of one part in 100 000, and their pattern tests the whole model.',
      objectives: ['Follow the linear growth of density contrasts in different eras.', 'Measure clustering and use the BAO scale as a standard ruler.'],
      terms: ['density contrast', 'linear growth', 'gravitational instability', 'cosmic web', 'correlation function', 'baryon acoustic oscillations'],
      topics: T('5', ['Growth of Perturbations', 'Large-Scale Structure']),
    },
  ],
};
