import type { CourseSpec } from '../build';

/**
 * Biochemistry: the chemistry of life, quantitatively.
 * Eight units follow the catalog's own list — amino acids and proteins,
 * enzyme kinetics and mechanisms, carbohydrates and lipids, nucleic
 * acids, bioenergetics, glycolysis and the citric acid cycle, oxidative
 * phosphorylation and photosynthesis, and metabolic regulation — with
 * two topics each.
 *
 * The single source is “Fundamentals of Biochemistry” by Henry
 * Jakubowski and Patricia Flatt on LibreTexts, cited by numbered
 * section. The book's own front page declares CC BY-NC-SA 4.0 while its
 * unit pages declare CC BY-SA 4.0; the more restrictive declaration is
 * followed and the conflict is recorded. Wording, examples and questions
 * are original. Every numeric answer is recomputed by
 * docs/verification/biochemistry_check.py.
 * Verification: docs/verification/biochemistry.md.
 */
const T = (unit: string, titles: string[], minutes = 60) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const biochemistry: CourseSpec = {
  subject: {
    id: 'bioc',
    name: 'Biochemistry',
    shortName: 'Biochemistry',
    description: 'Biochemistry treated as chemistry with numbers rather than as a catalogue of pathways: amino acids whose ionisation states follow from their pKa values, polypeptides whose folds are held together by a free energy of a few tens of kilojoules per mole and can be melted; enzymes whose rates obey Michaelis–Menten kinetics, whose inhibitors can be told apart from a double-reciprocal plot and whose catalytic power is measured against the diffusion limit; sugars and lipids whose aggregation into micelles and bilayers has a measurable critical concentration; nucleic acids whose helices melt at a temperature set by their sequence; a bioenergetics in which ATP hydrolysis is a free energy that shifts with concentration and a redox couple is a measurable potential; glycolysis, the citric acid cycle, electron transport and photosynthesis followed as stoichiometry and yield rather than as diagrams to memorise; and a metabolic regulation in which control is distributed across a pathway and can be measured as a flux control coefficient rather than assigned to a rate-limiting step.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Compute the charge and dominant ionisation state of an amino acid or peptide at a given pH.',
      'Relate a protein’s secondary and tertiary structure to the free energy and cooperativity of its folding.',
      'Fit Michaelis–Menten kinetics, compute catalytic efficiency and compare it with the diffusion limit.',
      'Diagnose a mode of enzyme inhibition from kinetic data and compute the inhibition constant.',
      'Account for the structures of the major carbohydrates and lipids and for their aggregation in water.',
      'Relate nucleic acid sequence to helix stability and melting temperature.',
      'Compute the free energy available from a coupled reaction and from a redox couple under cellular conditions.',
      'Follow the stoichiometry of glycolysis, fermentation, gluconeogenesis and the citric acid cycle.',
      'Compute the ATP yield of oxidative phosphorylation from proton stoichiometry, and follow the light and carbon reactions of photosynthesis.',
      'Measure where control over a pathway’s flux actually sits, and account for the hormonal regulation of glucose.',
    ],
    scope: 'Eight units for an upper-division biochemistry course, following the catalog’s units, with two topics each. Every topic is quantitative where the subject allows it: a Henderson–Hasselbalch charge, a folding free energy and melting temperature, a Michaelis constant and a catalytic efficiency, an inhibition constant, a critical micelle concentration, a helix melting temperature, a free energy of ATP hydrolysis under cellular concentrations, a redox potential, a pathway’s ATP and NADH stoichiometry, a proton-to-ATP ratio and a flux control coefficient. Where a number is a convention rather than a measurement — the “38 ATP per glucose” of older textbooks, the assignment of a rate-limiting step, the linearity of a double-reciprocal plot — the course says so and shows what the measurement gives instead.',
    priorKnowledge: 'General and organic chemistry, including acid–base equilibria, thermodynamics and reaction mechanism, and introductory cell biology.',
    targetProficiency: 'A one-year upper-division biochemistry course, with its structural and metabolic halves included.',
    weeklyHours: 8,
    emblem: 'flasks',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-chem', courseId: 'biochemistry', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'bioc-ref-jf', title: 'Fundamentals of Biochemistry', author: 'Henry Jakubowski and Patricia Flatt (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://bio.libretexts.org/Bookshelves/Biochemistry/Fundamentals_of_Biochemistry_(Jakubowski_and_Flatt)', note: 'Cited by numbered section. The book’s front page declares CC BY-NC-SA 4.0 while its unit pages declare CC BY-SA 4.0; the more restrictive declaration is followed and the conflict is recorded in the verification report. Section titles were read from the book’s own chapter pages on 2026-12-12.' },
    ],
  },
  courseId: 'bioc-c',
  courseTitle: 'Biochemistry',
  courseSummary: 'Eight units from an amino acid’s pKa to a flux control coefficient, with every number recomputed.',
  units: [
    {
      id: 'bioc-u1', code: '1', title: 'Amino Acids and Proteins',
      summary: 'The monomers, the peptide bond, and what holds a fold together.',
      rationale: 'Every later topic is about a protein doing something, and what a protein can do is set by its ionisation states and by how marginally stable its fold is.',
      objectives: ['Compute the charge and isoelectric point of an amino acid or peptide from its pKa values.', 'Relate secondary and tertiary structure to the thermodynamics of folding and denaturation.'],
      terms: ['zwitterion', 'isoelectric point', 'peptide bond', 'secondary structure', 'cooperative folding'],
      topics: T('1', ['Amino Acids, Ionisation and the Peptide Bond', 'Protein Structure, Folding and Stability']),
    },
    {
      id: 'bioc-u2', code: '2', title: 'Enzyme Kinetics and Mechanisms', prereqs: ['bioc-u1'],
      summary: 'How fast an enzyme works, how well, and how it is stopped.',
      rationale: 'Kinetics is the only experimental handle on a mechanism, and almost every claim in metabolism rests on a measured rate.',
      objectives: ['Fit Michaelis–Menten kinetics and compute turnover number, catalytic efficiency and the distance from the diffusion limit.', 'Diagnose competitive, uncompetitive and mixed inhibition from kinetic data and compute the inhibition constant.'],
      terms: ['Michaelis constant', 'turnover number', 'catalytic efficiency', 'competitive inhibition', 'transition-state stabilisation'],
      topics: T('2', ['Michaelis–Menten Kinetics and Catalytic Efficiency', 'Inhibition, Mechanism and Enzyme Regulation']),
    },
    {
      id: 'bioc-u3', code: '3', title: 'Carbohydrates and Lipids', prereqs: ['bioc-u1'],
      summary: 'The two classes of molecule that store energy and build surfaces.',
      rationale: 'Sugars carry the information on cell surfaces and the carbon through metabolism; lipids make the compartments that every later pathway happens across.',
      objectives: ['Account for the structures of the major monosaccharides, polysaccharides and glycoconjugates.', 'Relate lipid structure to aggregation in water, critical micelle concentration and bilayer properties.'],
      terms: ['anomer', 'glycosidic bond', 'glycoconjugate', 'amphipathic', 'critical micelle concentration'],
      topics: T('3', ['Monosaccharides, Polysaccharides and Glycoconjugates', 'Lipids, Micelles and Bilayers']),
    },
    {
      id: 'bioc-u4', code: '4', title: 'Nucleic Acids', prereqs: ['bioc-u1'],
      summary: 'The double helix as a molecule with measurable stability.',
      rationale: 'The sequence-dependent stability of a helix is what makes hybridisation, sequencing and the polymerase chain reaction work at all.',
      objectives: ['Relate nucleic acid structure to the forces that stabilise a helix and to its melting temperature.', 'Account for the methods that sequence, amplify and clone DNA, and for what limits each.'],
      terms: ['base stacking', 'melting temperature', 'nearest-neighbour model', 'hybridisation', 'polymerase chain reaction'],
      topics: T('4', ['Nucleic Acid Structure, Stability and Melting', 'Sequencing, Amplification and Working with DNA']),
    },
    {
      id: 'bioc-u5', code: '5', title: 'Bioenergetics', prereqs: ['bioc-u2'],
      summary: 'Free energy, coupling and the two currencies a cell runs on.',
      rationale: 'A pathway runs or does not run for a thermodynamic reason, and the reason is almost always a coupled phosphoryl transfer or a redox couple.',
      objectives: ['Compute the free energy of a reaction under cellular concentrations and account for how coupling drives an uphill step.', 'Compute the free energy available from a redox couple and relate reduction potentials to electron flow.'],
      terms: ['standard free energy change', 'phosphoryl transfer potential', 'coupled reaction', 'reduction potential', 'reducing equivalent'],
      topics: T('5', ['Free Energy, Coupling and Phosphoryl Transfer', 'Reduction Potentials and Biological Oxidation']),
    },
    {
      id: 'bioc-u6', code: '6', title: 'Glycolysis and the Citric Acid Cycle', prereqs: ['bioc-u5'],
      summary: 'Glucose taken apart, with the books kept.',
      rationale: 'These two pathways are where the stoichiometry of central metabolism is set, and where almost every regulatory mechanism later in the course acts.',
      objectives: ['Follow the stoichiometry and energetics of glycolysis, fermentation and gluconeogenesis.', 'Follow pyruvate oxidation and the citric acid cycle, and account for their regulation and anaplerotic inputs.'],
      terms: ['substrate-level phosphorylation', 'fermentation', 'gluconeogenesis', 'anaplerotic reaction', 'committed step'],
      topics: T('6', ['Glycolysis, Fermentation and Gluconeogenesis', 'Pyruvate Oxidation and the Citric Acid Cycle']),
    },
    {
      id: 'bioc-u7', code: '7', title: 'Oxidative Phosphorylation and Photosynthesis', prereqs: ['bioc-u6'],
      summary: 'Two proton gradients, run in opposite directions.',
      rationale: 'Chemiosmosis is the single mechanism behind most of the ATP in the biosphere, and the same machinery read backwards is photosynthesis.',
      objectives: ['Compute the ATP yield of oxidative phosphorylation from proton stoichiometry and account for the proton-motive force.', 'Follow the light reactions and carbon fixation, and account for photorespiration and the C4 and CAM alternatives.'],
      terms: ['electron transport chain', 'proton-motive force', 'chemiosmotic coupling', 'photophosphorylation', 'carbon fixation'],
      topics: T('7', ['Electron Transport, Chemiosmosis and ATP Yield', 'Light Reactions and Carbon Fixation']),
    },
    {
      id: 'bioc-u8', code: '8', title: 'Metabolic Regulation', prereqs: ['bioc-u7'],
      summary: 'Where control over a pathway actually sits, and who signals it.',
      rationale: 'The last question a biochemistry course has to answer is which step to change to change the flux, and the honest answer is a measurement rather than a label.',
      objectives: ['Measure where control over a pathway’s flux sits, using flux control coefficients and elasticities.', 'Account for the hormonal regulation of glucose and glycogen, and for what fails in insulin resistance.'],
      terms: ['flux control coefficient', 'elasticity coefficient', 'summation theorem', 'covalent modification', 'insulin signalling'],
      topics: T('8', ['Flux Control and Metabolic Control Analysis', 'Hormonal Control of Glucose and Glycogen']),
    },
  ],
};
