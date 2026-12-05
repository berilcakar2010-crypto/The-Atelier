import type { CourseSpec } from '../build';

/**
 * Astronomy: the sky and orbits, light and telescopes, the solar system,
 * the properties of stars, stellar evolution, galaxies and exoplanets.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax “Astronomy 2e” (Fraknoi, Morrison and Wolff;
 * Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as its preface
 * states), cited by chapter and section; wording, examples and questions
 * are original. Every numeric answer is recomputed by
 * docs/verification/astronomy_check.py.
 * Verification: docs/verification/astronomy.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const astronomy: CourseSpec = {
  subject: {
    id: 'ast',
    name: 'Astronomy',
    shortName: 'Astro',
    description: 'The sky, the solar system, stars and galaxies, and how we observe them: orbits and seasons, light and telescopes, planets, stellar properties and lives, galaxies and the expanding universe, and planets around other stars.',
    level: 'AP / first-year university',
    category: 'Physical sciences',
    objectives: [
      'Explain the motions of the sky and use Kepler’s and Newton’s laws for orbits.',
      'Read temperatures, compositions and speeds from light, and compare telescopes.',
      'Estimate planetary temperatures and densities and date the solar system.',
      'Measure stellar distances, luminosities, radii and masses.',
      'Relate a star’s mass to its lifetime and its final state.',
      'Weigh the Milky Way and use Hubble’s law for distances.',
      'Detect exoplanets and locate habitable zones.',
    ],
    scope: 'Seven units at the level of a first university course for science students. Algebra and some trigonometry are used; no calculus is required. SI units are used, with astronomical units (AU, parsec, solar mass and luminosity) where astronomers use them.',
    priorKnowledge: 'Algebra, trigonometry, powers of ten and introductory mechanics (force, energy, circular motion).',
    targetProficiency: 'An introductory university astronomy course for science students.',
    weeklyHours: 4,
    emblem: 'compass',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-astro', courseId: 'astronomy', levels: ['intermediate', 'undergraduate'] },
    references: [
      { id: 'ast-ref-openstax', title: 'Astronomy 2e', author: 'Andrew Fraknoi, David Morrison and Sidney Wolff (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/astronomy-2e/pages/preface', note: 'Cited by chapter and section.' },
    ],
  },
  courseId: 'ast-c',
  courseTitle: 'Astronomy',
  courseSummary: 'Seven units from the motions of the sky to planets around other stars, with every answer recomputed.',
  units: [
    {
      id: 'ast-u1', code: '1', title: 'The Sky and Celestial Motions',
      summary: 'Kepler’s laws and Newton’s gravity; the seasons, the phases of the Moon and eclipses.',
      rationale: 'Everything else in astronomy is measured against the motions of the sky and the orbits that cause them.',
      objectives: ['Apply Kepler’s three laws and Newton’s form of the third law.', 'Explain the seasons, lunar phases and eclipses from geometry.'],
      terms: ['Kepler’s laws', 'orbital period', 'escape speed', 'axial tilt', 'synodic month', 'eclipse'],
      topics: T('1', ['Kepler’s Laws and Orbits', 'Seasons, Phases and Eclipses']),
    },
    {
      id: 'ast-u2', code: '2', title: 'Light and Telescopes', prereqs: ['ast-u1'],
      summary: 'Thermal radiation, spectral lines and the Doppler shift; light gathering, resolution and observing from space.',
      rationale: 'Almost everything we know about the universe arrives as light, so we must learn to read it and to collect it.',
      objectives: ['Use Wien’s and the Stefan–Boltzmann laws and measure speeds from line shifts.', 'Compare telescopes by aperture, resolution and wavelength.'],
      terms: ['blackbody', 'Wien’s law', 'Stefan–Boltzmann law', 'Doppler effect', 'angular resolution', 'light-gathering power'],
      topics: T('2', ['Blackbody Radiation and the Doppler Effect', 'Telescopes and Resolution']),
    },
    {
      id: 'ast-u3', code: '3', title: 'The Solar System', prereqs: ['ast-u1'],
      summary: 'Equilibrium temperatures, densities and the two families of planets; asteroids, comets, meteorites and the solar nebula.',
      rationale: 'The planets are the only worlds we can visit, and their patterns record how planetary systems form.',
      objectives: ['Estimate planetary temperatures and densities.', 'Date meteorites and explain the layout of the solar system.'],
      terms: ['equilibrium temperature', 'albedo', 'terrestrial planet', 'frost line', 'half-life', 'solar nebula'],
      topics: T('3', ['Planets and Their Temperatures', 'Small Bodies and the Origin of the Solar System']),
    },
    {
      id: 'ast-u4', code: '4', title: 'Stars: Properties and Spectra', prereqs: ['ast-u2'],
      summary: 'Parallax, the magnitude scale and luminosity; spectral classes, stellar radii, binary masses and the H–R diagram.',
      rationale: 'Stars differ in distance, power, size and mass, and a few measurements sort them all.',
      objectives: ['Turn parallaxes and magnitudes into distances and luminosities.', 'Use temperature and luminosity to find radii, and binaries to find masses.'],
      terms: ['parallax', 'parsec', 'apparent magnitude', 'absolute magnitude', 'spectral class', 'H–R diagram'],
      topics: T('4', ['Distances and Magnitudes', 'Spectra, Radii and the H–R Diagram']),
    },
    {
      id: 'ast-u5', code: '5', title: 'Stellar Evolution', prereqs: ['ast-u4'],
      summary: 'Fusion as the source of starlight and how mass sets a star’s lifetime; the compact remnants stars leave behind.',
      rationale: 'A star’s mass decides how brightly it shines, how long it lives and what it becomes.',
      objectives: ['Relate fusion, luminosity and lifetime through the mass of a star.', 'Describe white dwarfs, neutron stars and black holes with their sizes and densities.'],
      terms: ['nuclear fusion', 'main sequence', 'mass–luminosity relation', 'white dwarf', 'neutron star', 'Schwarzschild radius'],
      topics: T('5', ['Stellar Energy and Main-Sequence Lifetimes', 'White Dwarfs, Neutron Stars and Black Holes']),
    },
    {
      id: 'ast-u6', code: '6', title: 'Galaxies', prereqs: ['ast-u4', 'ast-u5'],
      summary: 'The structure of our Galaxy, its rotation and dark matter; other galaxies, distances and Hubble’s law.',
      rationale: 'Galaxies are the building blocks of the universe, and their motions reveal both dark matter and cosmic expansion.',
      objectives: ['Weigh the Galaxy from its rotation.', 'Use standard candles and Hubble’s law to find distances and the age scale of the universe.'],
      terms: ['rotation curve', 'dark matter', 'stellar population', 'standard candle', 'redshift', 'Hubble’s law'],
      topics: T('6', ['The Milky Way and Its Mass', 'Galaxies and the Expanding Universe']),
    },
    {
      id: 'ast-u7', code: '7', title: 'Exoplanets', prereqs: ['ast-u1', 'ast-u4'],
      summary: 'Transits and radial velocities; habitable zones around stars of different power.',
      rationale: 'Planets around other stars show how common, and how varied, planetary systems are.',
      objectives: ['Turn transit depths and stellar wobbles into planet sizes and masses.', 'Locate habitable zones from stellar luminosity.'],
      terms: ['transit method', 'radial velocity method', 'transit depth', 'habitable zone', 'stellar flux', 'tidal locking'],
      topics: T('7', ['Finding Exoplanets', 'Habitable Zones and Planet Populations']),
    },
  ],
};
