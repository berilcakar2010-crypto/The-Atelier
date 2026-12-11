import type { CourseSpec } from '../build';

/**
 * Analytical Chemistry: measurement treated as the subject, not as a
 * service. Six units follow the catalog's own list — measurement and
 * error, equilibrium methods and titration, spectroscopic methods,
 * chromatography, mass spectrometry and electroanalytical methods — with
 * two topics each except the first, which has three because calibration
 * is a topic in its own right.
 *
 * Scope follows two open texts by the same author, cited by numbered
 * section: “Analytical Chemistry 2.1 (Harvey)” for five units and
 * “Instrumental Analysis (LibreTexts)” for mass spectrometry, both
 * CC BY-NC-SA 4.0. Section titles were read from the books' own chapter
 * pages. Wording, examples and questions are original. Every numeric
 * answer is recomputed by
 * docs/verification/analytical_chemistry_check.py.
 * Verification: docs/verification/analytical-chemistry.md.
 */
const T = (unit: string, titles: string[], minutes = 60) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const analyticalChemistry: CourseSpec = {
  subject: {
    id: 'anch',
    name: 'Analytical Chemistry',
    shortName: 'Analytical Chem',
    description: 'Analytical chemistry as the study of what a measurement can and cannot establish: random and systematic error told apart and propagated through a calculation; calibration curves fitted by least squares, with the standard addition that rescues a matrix-affected sample and the detection limit that bounds what can be claimed; equilibrium calculations, buffer capacity and activity corrections, and the titration curves that follow from them; Beer’s law with the absorbance range where it is worth measuring, and the atomic and luminescence methods that extend it; plate theory, retention and resolution, and the van Deemter equation that decides a separation’s speed; ion sources, mass analysers and resolving power, and the isotope patterns and fragments that make a mass spectrum readable; and potentiometry, coulometry and voltammetry, where the signal is a potential or a charge rather than a photon.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Tell random from systematic error, and propagate uncertainty through a multi-step calculation.',
      'Fit a calibration curve by least squares, and know when a standard addition is required instead.',
      'Compute a detection limit and state what a non-detection does and does not establish.',
      'Solve equilibrium problems with buffers and activity corrections, and compute buffer capacity.',
      'Construct and read titration curves for acid–base, complexation and redox titrations.',
      'Apply Beer’s law, choose a working absorbance range, and recognise where it fails.',
      'Compute retention factors, plate numbers and resolution, and optimise a separation with van Deemter.',
      'Choose an ion source and mass analyser for a problem, and read isotope patterns and fragments.',
      'Apply the Nernst equation to an ion-selective electrode, and interpret coulometric and voltammetric data.',
    ],
    scope: 'Six units for an upper-division undergraduate course, following the catalog’s units, with two topics each except Measurement and Error, which has three. Every topic is quantitative and every method is given its limits: the range where Beer’s law holds, the ionic strength where activity corrections stop being optional, the resolution a plate count can deliver, the mass accuracy an analyser can claim. Statistical claims are stated as what the data support, not as certainties.',
    priorKnowledge: 'General chemistry including equilibrium and acid–base chemistry, and introductory statistics. Calculus is used lightly, mainly for propagation of uncertainty and buffer capacity.',
    targetProficiency: 'A one-year upper-division undergraduate analytical chemistry course with its instrumental-analysis half included.',
    weeklyHours: 8,
    emblem: 'flasks',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'analytical-chemistry', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'anch-ref-ac21', title: 'Analytical Chemistry 2.1 (Harvey)', author: 'David Harvey, DePauw University (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_(Harvey)', note: 'Cited by numbered section. Section titles were read from the book’s own chapter pages on 2026-12-11.' },
      { id: 'anch-ref-ia', title: 'Instrumental Analysis (LibreTexts)', author: 'David Harvey, DePauw University (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Instrumental_Analysis_(LibreTexts)', note: 'Used for the mass spectrometry unit, which the other book has no chapter for. Cited by numbered section, read on 2026-12-11.' },
    ],
  },
  courseId: 'anch-c',
  courseTitle: 'Analytical Chemistry',
  courseSummary: 'Six units from a propagated uncertainty to a voltammogram, with every number recomputed.',
  units: [
    {
      id: 'anch-u1', code: '1', title: 'Measurement and Error',
      summary: 'What a number from an instrument is worth, and how to say so.',
      rationale: 'Every later unit produces numbers, and none of them means anything without this one.',
      objectives: ['Distinguish random from systematic error and propagate uncertainty through a calculation.', 'Apply t-tests and F-tests to analytical data, and state what a significance test does not establish.', 'Fit a calibration curve by least squares, apply a standard addition, and compute a detection limit.'],
      terms: ['determinate error', 'indeterminate error', 'propagation of uncertainty', 'standard addition', 'detection limit'],
      topics: T('1', ['Error, Precision and the Propagation of Uncertainty', 'Distributions and Significance Tests', 'Calibration, Standard Additions and Detection Limits']),
    },
    {
      id: 'anch-u2', code: '2', title: 'Equilibrium Methods and Titration', prereqs: ['anch-u1'],
      summary: 'Composition computed from equilibrium constants, and read off a titration curve.',
      rationale: 'Titrimetry is where a chemical equilibrium becomes a quantity of substance, and it is still the reference method for many analytes.',
      objectives: ['Solve equilibrium problems exactly, compute buffer capacity, and apply activity corrections.', 'Construct acid–base, complexation and redox titration curves and locate their equivalence points.'],
      terms: ['buffer capacity', 'activity coefficient', 'ionic strength', 'equivalence point', 'conditional formation constant'],
      topics: T('2', ['Equilibrium Calculations, Buffers and Activity', 'Titration Curves and Equivalence Points']),
    },
    {
      id: 'anch-u3', code: '3', title: 'Spectroscopic Methods', prereqs: ['anch-u2'],
      summary: 'Concentration from absorbed or emitted light, and the range where that works.',
      rationale: 'Absorption spectrophotometry is the most used quantitative method in chemistry, and the easiest to use outside its valid range.',
      objectives: ['Apply Beer’s law, choose a working absorbance range from the photometric error, and recognise its failures.', 'Compare atomic absorption, atomic emission and photoluminescence on sensitivity, linear range and interference.'],
      terms: ['absorbance', 'molar absorptivity', 'photometric error', 'stray light', 'quantum yield'],
      topics: T('3', ['Beer’s Law and the Absorbance Worth Measuring', 'Atomic Absorption, Emission and Photoluminescence']),
    },
    {
      id: 'anch-u4', code: '4', title: 'Chromatography', prereqs: ['anch-u3'],
      summary: 'Separating a mixture, and saying how well it was separated.',
      rationale: 'Resolution is the quantity every separation is designed around, and plate theory is what makes it predictable.',
      objectives: ['Compute retention factors, selectivity, plate numbers and resolution from a chromatogram.', 'Use the van Deemter equation to choose a flow rate, and explain what a gradient or a temperature programme buys.'],
      terms: ['retention factor', 'plate number', 'resolution', 'van Deemter equation', 'gradient elution'],
      topics: T('4', ['Plate Theory, Retention and Resolution', 'Optimising a Separation']),
    },
    {
      id: 'anch-u5', code: '5', title: 'Mass Spectrometry', prereqs: ['anch-u4'],
      summary: 'Mass as an analytical signal, and the instruments that measure it.',
      rationale: 'A mass spectrum identifies as well as quantifies, which no other routine detector does.',
      objectives: ['Choose an ion source and a mass analyser for a problem, and compute resolving power and mass accuracy.', 'Read isotope patterns, fragments and the nitrogen rule, and quantify with an isotopically labelled internal standard.'],
      terms: ['ionisation', 'mass analyser', 'resolving power', 'isotope pattern', 'selected-ion monitoring'],
      topics: T('5', ['Ion Sources, Mass Analysers and Resolving Power', 'Reading and Quantifying a Mass Spectrum']),
    },
    {
      id: 'anch-u6', code: '6', title: 'Electroanalytical Methods', prereqs: ['anch-u5'],
      summary: 'A potential or a charge as the measurement.',
      rationale: 'Electroanalysis gives activity rather than concentration, and coulometry needs no calibration at all, which makes both worth understanding on their own terms.',
      objectives: ['Apply the Nernst equation to an ion-selective electrode, and account for selectivity and junction potentials.', 'Use Faraday’s law for a coulometric determination, and read a voltammogram for identity and concentration.'],
      terms: ['Nernst equation', 'ion-selective electrode', 'selectivity coefficient', 'Faraday’s law', 'half-wave potential'],
      topics: T('6', ['Potentiometry and Ion-Selective Electrodes', 'Coulometry and Voltammetry']),
    },
  ],
};
