import type { CourseSpec } from '../build';

/**
 * Biophysics: the physics of biological matter, at graduate level.
 * Five units follow the catalog's own list — molecular forces,
 * thermodynamics of biomolecules, membrane biophysics, molecular motors
 * and single-molecule techniques — with two topics each.
 *
 * Two sources, both open:
 *  - “Concepts in Biophysical Chemistry” by Andrei Tokmakoff
 *    (University of Chicago) on Chemistry LibreTexts, CC BY-NC-SA 4.0,
 *    cited by numbered section;
 *  - “Biophysics 241: Membrane Biology” (University of California,
 *    Davis) on Physics LibreTexts, CC BY 4.0, cited by numbered section.
 *
 * Wording, examples and questions are original. Every numeric answer is
 * recomputed independently by docs/verification/biophysics_check.py.
 * Verification: docs/verification/biophysics.md.
 */
const T = (unit: string, titles: string[], minutes = 65) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const biophysics: CourseSpec = {
  subject: {
    id: 'bphy',
    name: 'Biophysics',
    shortName: 'Biophysics',
    description: 'Biophysics treated as physics applied to a crowded, wet, warm box rather than as a tour of techniques: a solvent whose hydrogen-bond network makes burying a surface favourable and whose dielectric constant of about 78 cuts the Coulomb energy of two charges half a nanometre apart from more than a hundred kT to under one and a half; an electrostatics in which ions screen a charge over a Debye length of under a nanometre at physiological salt, so that the nonlinear Poisson–Boltzmann surface potential and its Debye–Hückel linearisation part company above about 25 mV; a thermodynamics in which a two-state transition is sharp only because tens of residues act as one cooperative unit, and a nanomolar dissociation constant is forty kilojoules per mole; membranes with a bending modulus of about 20 kT, so a closed vesicle costs 8πκ whatever its radius, and an area expansion modulus that turns three per cent of strain into a lytic tension; motors that stall at about ten piconewtons because twenty kT of chemical free energy is spent over an eight-nanometre step, and run forward only in proportion to how far the forward and backward rates are apart; and single-molecule measurements whose precision is set by photon counting and whose polymer models, fitted to the wrong chain, misreport a persistence length by thirty per cent.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Compute the electrostatic, hydrophobic and solvation contributions to a biomolecular interaction, in kT and in kJ/mol.',
      'Compute a Debye length and a screened potential, and say where the Debye–Hückel linearisation of the Poisson–Boltzmann equation fails.',
      'Analyse a cooperative two-state or helix–coil transition and compute its width and its cooperative unit size.',
      'Relate a binding free energy to a dissociation constant, a diffusion-limited on-rate and a barrier-crossing rate.',
      'Compute the bending, curvature and tension energetics of a lipid bilayer, a vesicle and a membrane tube.',
      'Account for membrane phase behaviour, raft composition and permeability, and compute a Born transfer energy.',
      'Compute a motor’s stall force, velocity, power and thermodynamic efficiency from its stepping kinetics.',
      'Account for Brownian and polymerisation ratchets, and compute the force a growing filament can exert.',
      'Fit a force–extension curve with the worm-like and freely-jointed chain models and quantify the bias of the wrong model.',
      'Compute the diffusion time, amplitude and localisation precision of a single-molecule fluorescence measurement.',
    ],
    scope: 'Five units for a graduate biophysics course, following the catalog’s units, with two topics each. Every topic carries numbers: a Coulomb energy in water and in vacuum, a Debye and a Bjerrum length, a Zimm–Bragg mean helix length, a two-state transition width found by root-finding, a dissociation constant and a transition-state-theory barrier, a vesicle bending energy and a Laplace pressure, an entropy of the main lipid phase transition and a Born transfer energy, a stall force and a motor efficiency, a polymerisation force, a worm-like-chain force and an entropic spring constant, and a fluorescence-correlation diffusion time and a localisation precision. Where a result depends on a convention or a model choice — the choice of dielectric constant for an interior, the 20 kT bending modulus, the linearisation of Poisson–Boltzmann, the identification of a chain model — the course says so and shows what the difference costs. Structural-biology methods and the biochemistry of metabolism are covered in their own courses and are not repeated here.',
    priorKnowledge: 'Statistical mechanics and thermodynamics at the level of a physical chemistry course, electromagnetism, differential equations, and introductory biochemistry.',
    targetProficiency: 'A one-semester graduate biophysics course, quantitative throughout.',
    weeklyHours: 9,
    emblem: 'atom',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'biophysics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'bphy-ref-tok', title: 'Concepts in Biophysical Chemistry', author: 'Andrei Tokmakoff, University of Chicago (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://chem.libretexts.org/Courses/University_of_Chicago/Concepts_in_Biophysical_Chemistry', note: 'Cited by numbered section. Section titles were read verbatim from the book’s own compiled print edition on 2026-12-12.' },
      { id: 'bphy-ref-mem', title: 'Biophysics 241: Membrane Biology', author: 'University of California, Davis (Creative Commons Attribution 4.0)', url: 'https://phys.libretexts.org/Courses/University_of_California_Davis/Biophysics_241%3A_Membrane_Biology', note: 'Cited by numbered section. Section titles were read verbatim from the course’s chapter pages on 2026-12-12; chapter 5 numbers its sections with a leading zero, and that is reproduced as the pages show it.' },
    ],
  },
  courseId: 'bphy-c',
  courseTitle: 'Biophysics',
  courseSummary: 'Five units from a Coulomb energy in water to a photon-limited localisation precision, with every number recomputed.',
  units: [
    {
      id: 'bphy-u1', code: '1', title: 'Molecular Forces',
      summary: 'What actually holds a biomolecule together, in units of kT.',
      rationale: 'Every later unit is an energy balance, and the balance is only interpretable once the solvent and the screening are in it.',
      objectives: ['Compute electrostatic, hydrophobic and solvation energies in water and compare them with kT.', 'Compute a Debye length and a screened potential, and bound the error of the Debye–Hückel linearisation.'],
      terms: ['dielectric screening', 'hydrophobic effect', 'solvation free energy', 'Debye length', 'Poisson–Boltzmann equation'],
      topics: T('1', ['Water, Hydrophobicity and the Forces that Fold a Molecule', 'Electrostatics, Screening and the Poisson–Boltzmann Equation']),
    },
    {
      id: 'bphy-u2', code: '2', title: 'Thermodynamics of Biomolecules', prereqs: ['bphy-u1'],
      summary: 'Why biological transitions are sharp, and what a binding constant is worth.',
      rationale: 'Cooperativity is the difference between a molecule that switches and one that drifts, and binding is where the free energies of unit 1 are finally cashed in.',
      objectives: ['Analyse a helix–coil or two-state transition and compute its width and cooperative unit size.', 'Relate a binding free energy to a dissociation constant, a diffusion-limited on-rate and a barrier-crossing rate.'],
      terms: ['cooperativity', 'Zimm–Bragg model', 'two-state transition', 'dissociation constant', 'transition state theory'],
      topics: T('2', ['Cooperativity, Two-State Transitions and the Helix–Coil Model', 'Binding, Association and Barrier Crossing']),
    },
    {
      id: 'bphy-u3', code: '3', title: 'Membrane Biophysics', prereqs: ['bphy-u1'],
      summary: 'A bilayer as an elastic sheet with a phase diagram.',
      rationale: 'Membranes are the one piece of biological matter whose mechanics can be written down in three moduli, and almost every cellular shape change is one of those three.',
      objectives: ['Compute the bending, curvature, tension and Laplace-pressure energetics of a bilayer, a vesicle and a tube.', 'Account for membrane phases, rafts and permeability, and compute a Born transfer energy.'],
      terms: ['bending modulus', 'area expansion modulus', 'spontaneous curvature', 'main phase transition', 'Born energy'],
      topics: T('3', ['Bilayer Elasticity, Curvature and Tension', 'Membrane Phases, Rafts and Permeability']),
    },
    {
      id: 'bphy-u4', code: '4', title: 'Molecular Motors', prereqs: ['bphy-u2'],
      summary: 'Directed motion bought from chemistry, one step at a time.',
      rationale: 'A motor is the clearest case in biology of a free energy converted into work against a load, and its stall force follows from two numbers.',
      objectives: ['Compute a motor’s stall force, velocity, power and efficiency from its stepping kinetics and load.', 'Account for Brownian and polymerisation ratchets and compute the force a growing filament exerts.'],
      terms: ['stall force', 'duty ratio', 'randomness parameter', 'Brownian ratchet', 'polymerisation force'],
      topics: T('4', ['Motor Proteins, Stepping and Load', 'Brownian Ratchets and Polymerisation Forces']),
    },
    {
      id: 'bphy-u5', code: '5', title: 'Single-Molecule Techniques', prereqs: ['bphy-u4'],
      summary: 'What one molecule at a time can and cannot tell you.',
      rationale: 'Single-molecule data is where the models of the first four units are tested, and where fitting the wrong model does measurable damage.',
      objectives: ['Fit a force–extension curve with the worm-like and freely-jointed chain models and quantify the bias of the wrong choice.', 'Compute the diffusion time, correlation amplitude and localisation precision of a single-molecule fluorescence measurement.'],
      terms: ['persistence length', 'worm-like chain', 'entropic elasticity', 'fluorescence correlation spectroscopy', 'localisation precision'],
      topics: T('5', ['Polymer Elasticity and Force Spectroscopy', 'Single-Molecule Fluorescence, Tracking and Correlation']),
    },
  ],
};
