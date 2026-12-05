import type { CourseSpec } from '../build';

/**
 * Structural Biology: the geometry of the polypeptide backbone and what
 * makes a fold stable, then the three experimental routes to a structure
 * — crystallography, NMR and cryo-electron microscopy — and finally
 * prediction from sequence, with the confidence measures that come with
 * it. Built to the full standard (lesson, guided steps, six questions and
 * a lab game per topic), following the catalog's five units with two
 * topics each.
 *
 * Scope follows two open texts, cited by numbered section: Henry
 * Jakubowski and Patricia Flatt, “Fundamentals of Biochemistry”
 * (LibreTexts; the book page states CC BY-NC-SA 4.0), and Pavan M. V.
 * Raja and Andrew R. Barron, “Physical Methods in Chemistry and Nano
 * Science” (LibreTexts; CC BY 4.0). Wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/structural_biology_check.py.
 * Verification: docs/verification/structural-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const structuralBiology: CourseSpec = {
  subject: {
    id: 'strb',
    name: 'Structural Biology',
    shortName: 'Structural Biology',
    description: 'How a three-dimensional structure is obtained and what it is worth: the torsional freedom of the backbone and the size of conformational space, the marginal free energy that holds a fold together, Bragg diffraction and the resolution a data set reaches, the phase problem and what an R-factor and a B-factor actually report, chemical shift, coupling and relaxation and the r⁻⁶ fall-off that turns an NOE into a distance, electron wavelengths, defocus and the contrast transfer function, the square-root law behind single-particle averaging and the Fourier shell correlation that reports its resolution, and prediction from sequence with the confidence measures that come with a model.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Quantify backbone conformational space and the free energy that stabilises a fold.',
      'Apply Bragg’s law, read a resolution, and interpret R, R_free and B-factors.',
      'Relate chemical shift, coupling and relaxation to field, torsion and molecular size.',
      'Turn NOE intensities into distance restraints and judge an ensemble.',
      'Compute electron wavelengths, CTF zeros and the particle numbers single-particle analysis needs.',
      'Judge a predicted structure from sequence identity, alignment depth and its confidence measures.',
    ],
    scope: 'Five units for a graduate course, following the catalog’s units with two topics each. Every topic pairs the core ideas with short calculations (angles, energies, resolutions, frequencies, distances and counts). The emphasis is on what each method measures and what it cannot.',
    priorKnowledge: 'Molecular Biology, Cell Biology, logarithms and exponentials, trigonometry, and complex numbers at the level of amplitude and phase.',
    targetProficiency: 'A first graduate course in structural biology and structure determination.',
    weeklyHours: 6,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'structural-biology', levels: ['graduate'] },
    references: [
      { id: 'strb-ref-fob', title: 'Fundamentals of Biochemistry', author: 'Henry Jakubowski and Patricia Flatt (LibreTexts; the book page states Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_%28Jakubowski_and_Flatt%29', note: 'Cited by numbered section. The Unit I page states CC BY-SA 4.0 and the chapter pages declare none; the book-level licence is followed here.' },
      { id: 'strb-ref-pmcns', title: 'Physical Methods in Chemistry and Nano Science', author: 'Pavan M. V. Raja and Andrew R. Barron (LibreTexts; Creative Commons Attribution 4.0)', url: 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Book:_Physical_Methods_in_Chemistry_and_Nano_Science_(Barron)', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'strb-c',
  courseTitle: 'Structural Biology',
  courseSummary: 'Five units from the backbone to the predicted model, by way of crystallography, NMR and cryo-electron microscopy, with every answer recomputed.',
  units: [
    {
      id: 'strb-u1', code: '1', title: 'Protein Structure Principles',
      summary: 'What the backbone can do, and what holds a fold together.',
      rationale: 'Every structure that follows is an answer to a question set by the geometry and the energetics of the chain.',
      objectives: ['Count the conformational space a backbone has and read a Ramachandran plot.', 'Quantify the marginal free energy of folding and the contributions to it.'],
      terms: ['peptide bond', 'Ramachandran plot', 'secondary structure', 'domain', 'folding free energy'],
      topics: T('1', ['The Backbone and Ramachandran Space', 'Secondary Structure, Folds and Stability']),
    },
    {
      id: 'strb-u2', code: '2', title: 'X-ray Crystallography', prereqs: ['strb-u1'],
      summary: 'Diffraction from a lattice, and what it takes to get a map out of it.',
      rationale: 'Most structures we have came from a crystal, and every number in the header means something specific.',
      objectives: ['Apply Bragg’s law and compute the resolution a data set reaches.', 'Explain the phase problem and interpret R, R_free and B-factors.'],
      terms: ['unit cell', 'Bragg’s law', 'phase problem', 'R-factor', 'B-factor'],
      topics: T('2', ['Crystals, Lattices and Bragg Diffraction', 'Phases, Maps and Refinement']),
    },
    {
      id: 'strb-u3', code: '3', title: 'NMR Spectroscopy', prereqs: ['strb-u1'],
      summary: 'What a nucleus reports about its surroundings, and how distances fall out of it.',
      rationale: 'NMR is the one method that measures a protein in solution, moving, and it pays for that in size.',
      objectives: ['Relate chemical shift, coupling and relaxation to field, torsion and tumbling.', 'Turn NOE intensities into distance restraints and judge the resulting ensemble.'],
      terms: ['chemical shift', 'scalar coupling', 'relaxation', 'nuclear Overhauser effect', 'structure ensemble'],
      topics: T('3', ['Chemical Shift, Coupling and Relaxation', 'NOEs, Restraints and Structure Calculation']),
    },
    {
      id: 'strb-u4', code: '4', title: 'Cryo-Electron Microscopy', prereqs: ['strb-u1'],
      summary: 'Imaging single molecules in ice, and averaging the noise away.',
      rationale: 'A method that needs no crystal and no size limit changed what counts as a tractable target.',
      objectives: ['Compute electron wavelengths and CTF zeros, and explain the dose budget.', 'Apply the square-root law of averaging and read a Fourier shell correlation.'],
      terms: ['electron wavelength', 'defocus', 'contrast transfer function', 'single-particle analysis', 'Fourier shell correlation'],
      topics: T('4', ['Electron Imaging, Contrast and the CTF', 'Single-Particle Averaging and Resolution']),
    },
    {
      id: 'strb-u5', code: '5', title: 'Structure Prediction', prereqs: ['strb-u1', 'strb-u3'],
      summary: 'Getting a structure without an experiment, and knowing how far to trust it.',
      rationale: 'Prediction now supplies more models than experiment does, which makes judging them the real skill.',
      objectives: ['Relate sequence identity and alignment depth to the accuracy of a model.', 'Read per-residue and pairwise confidence measures and say what they do not cover.'],
      terms: ['homology modelling', 'sequence identity', 'coevolution', 'pLDDT', 'model confidence'],
      topics: T('5', ['Homology Modelling and Coevolution', 'Deep Learning Prediction and Model Confidence']),
    },
  ],
};
