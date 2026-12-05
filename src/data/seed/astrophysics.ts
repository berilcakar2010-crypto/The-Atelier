import type { CourseSpec } from '../build';

/**
 * Astrophysics: radiative processes, stellar structure, compact objects,
 * the interstellar medium, galactic dynamics and high-energy astrophysics.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax “Astronomy 2e” (Creative Commons
 * Attribution-NonCommercial-ShareAlike 4.0, as its preface states), cited by
 * chapter and section, and Jeremy Tatum’s “Stellar Atmospheres” on
 * LibreTexts (CC BY-NC 4.0, as the page states), cited by chapter; wording,
 * examples and questions are original. Every numeric answer is recomputed
 * by docs/verification/astrophysics_check.py.
 * Verification: docs/verification/astrophysics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const astrophysics: CourseSpec = {
  subject: {
    id: 'aph',
    name: 'Astrophysics',
    shortName: 'Astrophys',
    description: 'The physics of the cosmos: how light is made and absorbed, how stars hold themselves up and shine, what is left when they die, the gas between the stars, the motions of stars in galaxies, and the violent sources powered by accretion and jets.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Use optical depth, the source function and line broadening to read spectra.',
      'Apply hydrostatic equilibrium, the virial theorem and nuclear energy release to stars.',
      'Explain how degeneracy pressure supports white dwarfs and neutron stars, and what pulsars reveal.',
      'Describe the phases of interstellar gas and when a cloud collapses to form stars.',
      'Weigh galaxies from their rotation and estimate how stellar systems relax.',
      'Compute with the Eddington limit, accretion efficiency and relativistic jets.',
    ],
    scope: 'Six units for students who have taken Astronomy and Statistical Mechanics. Order-of-magnitude reasoning is used alongside exact formulas; SI units are used with astronomers’ units (solar masses, parsecs, km/s) where natural.',
    priorKnowledge: 'Introductory astronomy, classical mechanics, thermal physics and statistical mechanics, basic quantum ideas and special relativity.',
    targetProficiency: 'An advanced undergraduate course in astrophysics.',
    weeklyHours: 5,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-astro', courseId: 'astrophysics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'aph-ref-openstax', title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/astronomy-2e/pages/preface', note: 'Cited by chapter and section.' },
      { id: 'aph-ref-tatum', title: 'Stellar Atmospheres', author: 'Jeremy Tatum, University of Victoria (LibreTexts; CC BY-NC 4.0, as the page states)', url: 'https://phys.libretexts.org/Bookshelves/Astronomy__Cosmology/Stellar_Atmospheres_(Tatum)', note: 'Cited by chapter.' },
    ],
  },
  courseId: 'aph-c',
  courseTitle: 'Astrophysics',
  courseSummary: 'Six units from the transfer of light to relativistic jets, with every answer recomputed.',
  units: [
    {
      id: 'aph-u1', code: '1', title: 'Radiative Processes',
      summary: 'Specific intensity, optical depth and the equation of transfer; how spectral lines form and why they have width.',
      rationale: 'Almost everything we know about the cosmos arrives as light, so we must know how matter makes and absorbs it.',
      objectives: ['Solve the equation of transfer for a uniform slab.', 'Estimate thermal, natural and pressure widths of spectral lines.'],
      terms: ['specific intensity', 'optical depth', 'source function', 'Doppler broadening', 'Boltzmann equation'],
      topics: T('1', ['Radiative Transfer', 'Line Formation and Broadening']),
    },
    {
      id: 'aph-u2', code: '2', title: 'Stellar Structure', prereqs: ['aph-u1'],
      summary: 'Hydrostatic equilibrium, the virial theorem and stellar time scales; nuclear energy release and how energy reaches the surface.',
      rationale: 'A star is a ball of gas balanced between gravity and pressure, powered by fusion for most of its life.',
      objectives: ['Estimate central pressures, temperatures and time scales.', 'Relate fusion energy release to luminosity and lifetime.'],
      terms: ['hydrostatic equilibrium', 'virial theorem', 'Kelvin–Helmholtz timescale', 'proton–proton chain', 'mass–luminosity relation'],
      topics: T('2', ['Hydrostatic Equilibrium', 'Energy Generation and Transport']),
    },
    {
      id: 'aph-u3', code: '3', title: 'Compact Objects', prereqs: ['aph-u2'],
      summary: 'Electron degeneracy and white dwarfs up to the Chandrasekhar limit; neutron stars and the spin-down of pulsars.',
      rationale: 'Stellar corpses are laboratories for matter at densities no experiment on Earth can reach.',
      objectives: ['Compute degeneracy densities, Fermi energies and the Chandrasekhar mass.', 'Infer pulsar fields, ages and spin-down power from P and Ṗ.'],
      terms: ['electron degeneracy', 'Chandrasekhar limit', 'neutron star', 'pulsar', 'characteristic age'],
      topics: T('3', ['White Dwarfs and Degeneracy', 'Neutron Stars and Pulsars']),
    },
    {
      id: 'aph-u4', code: '4', title: 'Interstellar Medium', prereqs: ['aph-u1'],
      summary: 'The phases of interstellar gas, the 21-cm line, ionised regions and dust; the Jeans criterion and the collapse of clouds.',
      rationale: 'Stars are born from interstellar gas and return enriched gas to it.',
      objectives: ['Use pressure balance, the 21-cm line and the Strömgren radius.', 'Decide when a cloud collapses, and how fast.'],
      terms: ['interstellar medium', '21-cm line', 'Strömgren sphere', 'Jeans mass', 'free-fall time'],
      topics: T('4', ['Phases of the Interstellar Medium', 'Jeans Instability and Star Formation']),
    },
    {
      id: 'aph-u5', code: '5', title: 'Galactic Dynamics', prereqs: ['aph-u2'],
      summary: 'Rotation curves, enclosed mass and dark halos; crossing times, two-body relaxation and dynamical friction.',
      rationale: 'The motions of stars weigh galaxies and reveal whether stars feel each other or only the smooth whole.',
      objectives: ['Weigh a galaxy from its rotation curve and the Oort constants.', 'Compare crossing and relaxation times for clusters and galaxies.'],
      terms: ['rotation curve', 'Oort constants', 'crossing time', 'relaxation time', 'dynamical friction'],
      topics: T('5', ['Rotation Curves and Galaxy Mass', 'Stellar Encounters and Relaxation']),
    },
    {
      id: 'aph-u6', code: '6', title: 'High-Energy Astrophysics', prereqs: ['aph-u3'],
      summary: 'Accretion power, efficiency and the Eddington limit; synchrotron radiation, beaming and apparent superluminal motion.',
      rationale: 'The brightest sources in the universe are powered by matter falling onto compact objects and launched in jets.',
      objectives: ['Compute accretion luminosities and Eddington limits.', 'Use synchrotron frequencies and the kinematics of relativistic jets.'],
      terms: ['accretion', 'Eddington luminosity', 'synchrotron radiation', 'superluminal motion', 'Doppler beaming'],
      topics: T('6', ['Accretion and the Eddington Limit', 'Synchrotron Radiation and Jets']),
    },
  ],
};
