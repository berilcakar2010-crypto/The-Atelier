import type { CourseSpec } from '../build';

/**
 * Inorganic Chemistry: bonding and structure across the periodic table.
 * Six units follow the catalog's own list — symmetry and group theory,
 * molecular orbital theory, coordination chemistry, main-group
 * chemistry, organometallics and solid-state chemistry — with two
 * topics each except coordination chemistry, which has four because the
 * source devotes four chapters to it and because structure, bonding,
 * spectra and mechanism are each a topic's worth of arithmetic.
 *
 * The single source is “Inorganic Chemistry (LibreTexts)” by Kathryn
 * Haas, CC BY 4.0, cited by numbered section; section titles were read
 * from the book's own chapter pages. Wording, examples and questions are
 * original. Every numeric answer is recomputed by
 * docs/verification/inorganic_chemistry_check.py.
 * Verification: docs/verification/inorganic-chemistry.md.
 */
const T = (unit: string, titles: string[], minutes = 60) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const inorganicChemistry: CourseSpec = {
  subject: {
    id: 'inor',
    name: 'Inorganic Chemistry',
    shortName: 'Inorganic Chem',
    description: 'Inorganic chemistry as the structural logic of the whole periodic table: symmetry elements assembled into point groups and point groups into character tables, which decide which vibrations absorb infrared light and which molecules can be chiral; molecular orbitals built from atomic orbitals by symmetry and energy match, for diatomics and then for polyatomics through symmetry-adapted linear combinations; coordination compounds named, counted and resolved into isomers, their d orbitals split by a ligand field into stabilisation energies, magnetic moments and spin states, their electronic spectra read through selection rules and Tanabe–Sugano diagrams, and their substitutions and electron transfers told apart by rate laws and activation parameters; the main-group elements and the trends that run across them; organometallic complexes counted to eighteen electrons and strung into catalytic cycles; and the crystalline solid state, where a Madelung sum gives a lattice energy and a band structure gives a conductor, a semiconductor or an insulator.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Assign a molecule to its point group and use a character table to reduce a representation.',
      'Predict which vibrations are infrared and Raman active, and which molecules can be optically active.',
      'Build a molecular orbital diagram for a diatomic from orbital energies and symmetry, and read bond order and polarity off it.',
      'Construct symmetry-adapted linear combinations and assemble the molecular orbitals of a polyatomic molecule.',
      'Name a coordination compound, count its isomers, and assign its coordination geometry.',
      'Compute ligand field splitting, stabilisation energy, spin state and magnetic moment for a complex.',
      'Read an electronic spectrum through selection rules and a Tanabe–Sugano diagram.',
      'Tell a dissociative substitution from an associative one by its rate law and activation parameters.',
      'Account for the periodic trends that organise main-group chemistry.',
      'Count electrons in an organometallic complex and assemble a catalytic cycle from elementary steps.',
      'Compute a lattice energy from a Born–Haber cycle and a Madelung constant, and relate a band structure to conductivity.',
    ],
    scope: 'Six units for a first graduate inorganic chemistry course, following the catalog’s units, with two topics each except coordination chemistry, which has four. Every topic is quantitative where the subject allows it: the order of a point group, a reduced representation, a bond order, a ligand field stabilisation energy in units of Δo, a magnetic moment in Bohr magnetons, a rate constant and its activation entropy, an electron count, a Madelung constant, a lattice energy and a band gap. Where a model is an approximation — crystal field theory as a purely electrostatic picture, the spin-only formula, the 18-electron rule, the ionic model behind a Born–Landé energy — its failures are part of the topic rather than a footnote.',
    priorKnowledge: 'Physical chemistry through quantum mechanics and spectroscopy, and organic chemistry through mechanism. Linear algebra is used for matrix representations and secular determinants.',
    targetProficiency: 'A one-year first graduate course in inorganic chemistry, with its group-theory and solid-state halves included.',
    weeklyHours: 9,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'inorganic-chemistry', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'inor-ref-haas', title: 'Inorganic Chemistry (LibreTexts)', author: 'Kathryn Haas, Duke University (Creative Commons Attribution 4.0)', url: 'https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Inorganic_Chemistry_(LibreTexts)', note: 'Cited by numbered section. The book’s own front page declares CC BY 4.0; its chapter pages declare no licence, which is recorded in the verification report. Section titles were read from the chapter pages on 2026-12-11.' },
    ],
  },
  courseId: 'inor-c',
  courseTitle: 'Inorganic Chemistry',
  courseSummary: 'Six units from a symmetry operation to a band gap, with every number recomputed.',
  units: [
    {
      id: 'inor-u1', code: '1', title: 'Symmetry and Group Theory',
      summary: 'The symmetry of a molecule, written down so it can be used.',
      rationale: 'Nearly every later argument in the course — which orbitals may combine, which vibrations absorb, which transitions are allowed — is a symmetry argument, and the bookkeeping has to come first.',
      objectives: ['Identify symmetry elements and operations and assign a molecule to its point group.', 'Reduce a reducible representation with a character table, and predict vibrational activity and chirality.'],
      terms: ['symmetry operation', 'point group', 'character table', 'irreducible representation', 'reducible representation'],
      topics: T('1', ['Symmetry Elements, Operations and Point Groups', 'Character Tables, Representations and Vibrational Activity']),
    },
    {
      id: 'inor-u2', code: '2', title: 'Molecular Orbital Theory', prereqs: ['inor-u1'],
      summary: 'Orbitals combined by symmetry and by energy match.',
      rationale: 'Molecular orbital theory is the only bonding model in the course that handles bond order, polarity, magnetism and spectra with one set of rules.',
      objectives: ['Build a molecular orbital diagram for a homonuclear or heteronuclear diatomic and read bond order, polarity and magnetism off it.', 'Construct symmetry-adapted linear combinations and assemble the molecular orbitals of a polyatomic molecule.'],
      terms: ['molecular orbital', 'bond order', 'orbital mixing', 'symmetry-adapted linear combination', 'nonbonding orbital'],
      topics: T('2', ['Molecular Orbitals of Diatomics and the Energy-Match Rule', 'Symmetry-Adapted Linear Combinations and Polyatomic Molecules']),
    },
    {
      id: 'inor-u3', code: '3', title: 'Coordination Chemistry', prereqs: ['inor-u2'],
      summary: 'Metal complexes: how they are built, how their d orbitals split, what they absorb and how they react.',
      rationale: 'Coordination chemistry is where symmetry, molecular orbitals, spectroscopy and kinetics all land on the same object, which is why the source gives it four chapters and this unit four topics.',
      objectives: ['Name a coordination compound, enumerate its isomers and assign its geometry.', 'Compute ligand field splitting, stabilisation energy, spin state and magnetic moment.', 'Read an electronic spectrum through selection rules and a Tanabe–Sugano diagram.', 'Assign a substitution mechanism from a rate law and activation parameters, and tell inner- from outer-sphere electron transfer.'],
      terms: ['chelate', 'geometric isomer', 'ligand field splitting', 'spectrochemical series', 'Tanabe–Sugano diagram', 'activation entropy'],
      topics: T('3', ['Structure, Nomenclature and Isomerism of Coordination Compounds', 'Ligand Field Theory, Stabilisation Energy and Spin State', 'Electronic Spectra, Selection Rules and Tanabe–Sugano Diagrams', 'Substitution Mechanisms and Electron Transfer']),
    },
    {
      id: 'inor-u4', code: '4', title: 'Main-Group Chemistry', prereqs: ['inor-u2'],
      summary: 'The s- and p-block elements, and the trends that organise them.',
      rationale: 'Main-group chemistry is where periodic trends stop being a table on a wall and start predicting what a compound will do.',
      objectives: ['Account for the trends in size, ionisation energy, electronegativity and oxidation state across the main group.', 'Explain the characteristic chemistry of the p-block groups, including hydrogen, the halogens and the noble gases.'],
      terms: ['effective nuclear charge', 'ionisation energy', 'electronegativity', 'inert pair effect', 'catenation'],
      topics: T('4', ['Periodic Trends across the Main Group', 'The p-Block: Groups 13 to 18']),
    },
    {
      id: 'inor-u5', code: '5', title: 'Organometallics', prereqs: ['inor-u3'],
      summary: 'Metal–carbon bonds, counted and then put to work.',
      rationale: 'Organometallic chemistry turns coordination chemistry into catalysis, and almost every industrial carbon–carbon bond passes through one of its cycles.',
      objectives: ['Count electrons in an organometallic complex and apply the 18-electron rule, with its exceptions.', 'Assemble a catalytic cycle from oxidative addition, migratory insertion, β-elimination and reductive elimination.'],
      terms: ['18-electron rule', 'hapticity', 'oxidative addition', 'migratory insertion', 'reductive elimination'],
      topics: T('5', ['Electron Counting and the 18-Electron Rule', 'Elementary Steps and Catalytic Cycles']),
    },
    {
      id: 'inor-u6', code: '6', title: 'Solid-State Chemistry', prereqs: ['inor-u4'],
      summary: 'Extended structures, their lattice energies and their band structures.',
      rationale: 'A solid is not a large molecule, and the two things that replace molecular orbitals — a lattice sum and a band structure — are what make a solid conduct, break or absorb light.',
      objectives: ['Relate close packing and radius ratio to an ionic structure type, and compute a lattice energy from a Madelung constant and a Born–Haber cycle.', 'Relate a band structure to conductivity, and account for semiconductors, doping and defects.'],
      terms: ['close packing', 'radius ratio', 'Madelung constant', 'band gap', 'point defect'],
      topics: T('6', ['Close Packing, Lattices and Lattice Energy', 'Band Structure, Semiconductors and Defects']),
    },
  ],
};
