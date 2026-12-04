import type { CourseSpec } from '../build';

/**
 * Optics & Photonics: geometric optics and imaging, light as an
 * electromagnetic wave, interference, diffraction, polarisation, lasers,
 * optical fibres and photonic devices.
 * Built to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows OpenStax University Physics Volume 3 (chapters 1–4), Peatross
 * and Ware’s Physics of Light and Optics, Ellingson’s Electromagnetics II
 * (chapters 5 and 8) and Mitofsky’s Direct Energy (chapter 7), cited by
 * chapter; wording, examples and questions are original. Every numeric answer
 * is recomputed by docs/verification/optics_photonics_check.py.
 * Verification: docs/verification/optics-photonics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const opticsPhotonics: CourseSpec = {
  subject: {
    id: 'opt',
    name: 'Optics & Photonics',
    shortName: 'Optics & Photonics',
    description: 'Light from rays to photons: reflection, refraction and total internal reflection, mirrors, lenses and optical instruments, light as an electromagnetic wave, superposition and coherence, two-slit and thin-film interference, interferometers, single-slit, circular-aperture and grating diffraction, polarisers, Fresnel reflection and Brewster’s angle, birefringence and wave plates, stimulated emission and laser cavities with Gaussian beams, optical fibres, LEDs and photodetectors.',
    level: 'University (upper division)',
    category: 'Physical sciences',
    objectives: [
      'Trace rays through interfaces, mirrors and thin lenses, and design simple optical instruments.',
      'Describe light as an electromagnetic wave and add waves with phasors, including partial coherence.',
      'Predict interference in double slits, thin films and interferometers.',
      'Compute single-slit, circular-aperture and grating diffraction, and the limits they set on resolution.',
      'Use Malus’s law, the Fresnel equations, Brewster’s angle and wave plates to control polarisation.',
      'Explain stimulated emission, laser cavities and Gaussian beams, and analyse fibres, LEDs and photodetectors.',
    ],
    scope: 'Seven units for upper-division students after Electromagnetism. SI units, with c = 2.998 × 10⁸ m/s, h = 6.626 × 10⁻³⁴ J s, e = 1.602 × 10⁻¹⁹ C and hc ≈ 1240 eV nm. Nonlinear optics, quantum optics beyond the photon picture and detailed semiconductor physics are outside the course.',
    priorKnowledge: 'Electromagnetism, trigonometry and complex numbers.',
    targetProficiency: 'An upper-division undergraduate optics course for physics and engineering students.',
    weeklyHours: 6,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'phys', departmentId: 'phys-class', courseId: 'optics-photonics', levels: ['advanced-undergraduate'] },
    references: [
      { id: 'opt-ref-openstax', title: 'University Physics Volume 3', author: 'OpenStax (LibreTexts edition; CC BY 4.0)', url: 'https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/University_Physics_III_-_Optics_and_Modern_Physics_(OpenStax)', note: 'Cited by chapter for the nature of light, geometric optics, interference and diffraction.' },
      { id: 'opt-ref-peatross', title: 'Physics of Light and Optics', author: 'Justin Peatross and Michael Ware, Brigham Young University (free to download; all rights reserved, cited and linked only)', url: 'https://optics.byu.edu/docs/opticsBook.pdf', note: 'Cited by chapter for superposition, coherence, polarisation, anisotropic media, laser cavities and Gaussian beams.' },
      { id: 'opt-ref-ellingson', title: 'Electromagnetics II', author: 'Steven W. Ellingson, Virginia Tech (LibreTexts edition; CC BY-SA)', url: 'https://phys.libretexts.org/Bookshelves/Electricity_and_Magnetism/Electromagnetics_II_(Ellingson)', note: 'Cited by chapter for reflection and transmission at interfaces and for optical fibre.' },
      { id: 'opt-ref-mitofsky', title: 'Direct Energy', author: 'Andrea M. Mitofsky, Trine University (LibreTexts edition; CC BY-NC 4.0)', url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Direct_Energy_(Mitofsky)', note: 'Cited by chapter for spontaneous and stimulated emission, LEDs and lasers.' },
    ],
  },
  courseId: 'opt-c',
  courseTitle: 'Optics & Photonics',
  courseSummary: 'Seven units from Snell’s law to single-mode fibre, with every answer recomputed.',
  units: [
    {
      id: 'opt-u1', code: '1', title: 'Geometric Optics',
      summary: 'Reflection, refraction and total internal reflection; mirrors and thin lenses; optical instruments.',
      rationale: 'When apertures are large compared with the wavelength, light travels in rays and imaging is geometry.',
      objectives: ['Apply the law of reflection and Snell’s law, including total internal reflection.', 'Locate images with the mirror and thin-lens equations.', 'Compute the magnification of magnifiers, microscopes and telescopes.'],
      terms: ['refractive index', 'Snell’s law', 'critical angle', 'focal length', 'magnification', 'dioptre'],
      topics: T('1', ['Reflection and Refraction', 'Mirrors and Thin Lenses', 'Optical Instruments']),
    },
    {
      id: 'opt-u2', code: '2', title: 'Wave Optics and Superposition', prereqs: ['opt-u1'],
      summary: 'Light as an electromagnetic wave; superposition, phasors and coherence.',
      rationale: 'Every interference and diffraction effect is a sum of waves with phases.',
      objectives: ['Relate field amplitude, intensity and radiation pressure.', 'Add waves of equal frequency with phasors.', 'Estimate coherence length from bandwidth.'],
      terms: ['plane wave', 'irradiance', 'phasor', 'phase difference', 'coherence length', 'group velocity'],
      topics: T('2', ['Light as an Electromagnetic Wave', 'Superposition, Phasors and Coherence']),
    },
    {
      id: 'opt-u3', code: '3', title: 'Interference', prereqs: ['opt-u2'],
      summary: 'Young’s two slits, thin films and interferometers.',
      rationale: 'Path differences of a fraction of a wavelength become visible fringes.',
      objectives: ['Locate two-slit fringes and their intensity.', 'Account for reflection phase shifts in thin films and coatings.', 'Use Michelson and Fabry–Pérot interferometers to measure lengths and spectra.'],
      terms: ['path difference', 'fringe', 'phase shift on reflection', 'anti-reflection coating', 'free spectral range', 'finesse'],
      topics: T('3', ['Two-Slit Interference', 'Thin Films', 'Interferometers']),
    },
    {
      id: 'opt-u4', code: '4', title: 'Diffraction', prereqs: ['opt-u3'],
      summary: 'Single-slit and circular-aperture diffraction; diffraction gratings.',
      rationale: 'Diffraction sets the ultimate resolution of every instrument and powers spectroscopy.',
      objectives: ['Find single-slit minima and the sinc² pattern.', 'Apply the Rayleigh criterion.', 'Use the grating equation and resolving power.'],
      terms: ['Fraunhofer diffraction', 'Airy disc', 'Rayleigh criterion', 'grating', 'diffraction order', 'resolving power'],
      topics: T('4', ['Single Slit and Circular Apertures', 'Diffraction Gratings']),
    },
    {
      id: 'opt-u5', code: '5', title: 'Polarisation', prereqs: ['opt-u2'],
      summary: 'Polarisers and Malus’s law, Fresnel reflection and Brewster’s angle, birefringence and wave plates.',
      rationale: 'The direction of the field is a second degree of freedom that optics can measure and control.',
      objectives: ['Use Malus’s law for chains of polarisers.', 'Compute reflectances from the Fresnel equations and Brewster’s angle.', 'Design quarter- and half-wave plates.'],
      terms: ['linear polarisation', 'Malus’s law', 'Brewster’s angle', 'Fresnel equations', 'birefringence', 'wave plate'],
      topics: T('5', ['Polarisers and Malus’s Law', 'Fresnel Equations and Brewster’s Angle', 'Birefringence and Wave Plates']),
    },
    {
      id: 'opt-u6', code: '6', title: 'Lasers', prereqs: ['opt-u5'],
      summary: 'Stimulated emission and population inversion; laser cavities and Gaussian beams.',
      rationale: 'Gain plus feedback turns stimulated emission into the most coherent light source we have.',
      objectives: ['Compare thermal populations with the inversion a laser needs.', 'Find cavity mode spacing and stability.', 'Propagate Gaussian beams with the Rayleigh range.'],
      terms: ['stimulated emission', 'population inversion', 'gain', 'longitudinal mode', 'cavity stability', 'Rayleigh range'],
      topics: T('6', ['Stimulated Emission and Population Inversion', 'Laser Cavities and Gaussian Beams']),
    },
    {
      id: 'opt-u7', code: '7', title: 'Fibre Optics and Photonic Devices', prereqs: ['opt-u6'],
      summary: 'Optical fibres; LEDs and photodetectors.',
      rationale: 'Guiding, emitting and detecting light are the three jobs of a photonic link.',
      objectives: ['Compute numerical aperture, V-number and modal dispersion.', 'Budget attenuation in decibels.', 'Relate band gap, emission wavelength and detector responsivity.'],
      terms: ['numerical aperture', 'single-mode fibre', 'V-number', 'attenuation', 'band gap', 'responsivity'],
      topics: T('7', ['Optical Fibres', 'LEDs and Photodetectors']),
    },
  ],
};
