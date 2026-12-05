import type { CourseSpec } from '../build';

/**
 * Cell Biology: how cells are organised and work, from microscopy and
 * organelles to membranes, transport, the cytoskeleton, signalling and the
 * cell cycle. Built to the full standard (lesson, guided steps, six
 * questions and a lab game per topic), following the catalog’s units and
 * topics.
 *
 * Scope follows OpenStax “Biology 2e” by Mary Ann Clark, Matthew Douglas and
 * Jung Choi (CC BY-NC-SA 4.0, as its preface states), cited by numbered
 * section; wording, examples and questions are original. Every numeric
 * answer is recomputed by docs/verification/cell_biology_check.py.
 * Verification: docs/verification/cell-biology.md.
 */
const T = (unit: string, titles: string[], minutes = 45) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const cellBiology: CourseSpec = {
  subject: {
    id: 'cbio',
    name: 'Cell Biology',
    shortName: 'Cell Bio',
    description: 'How cells are organised and work: microscopy and organelles, lipid bilayers and membrane proteins, channels, pumps and vesicles, actin, microtubules and motors, receptors and second messengers, the control of division and cell death, and what cancer is when those controls fail, with the numbers that make each idea quantitative.',
    level: 'University (upper division)',
    category: 'Life sciences',
    objectives: [
      'Relate cell size, compartments and microscopy to what can be seen and measured.',
      'Explain membrane structure, fluidity and transport, and compute the energy of gradients.',
      'Describe cytoskeletal assembly and motors quantitatively.',
      'Model receptor binding, signal amplification and the timing of the cell cycle.',
    ],
    scope: 'Six units for a second university course, following the catalog’s topics, with a fourth topic in the last unit where the clinical side of the subject belongs. Every topic pairs the core ideas with short calculations (concentrations, energies, rates and probabilities). The clinical material is mechanism, not medical advice.',
    priorKnowledge: 'General Biology, introductory chemistry, logarithms and simple algebra.',
    targetProficiency: 'An undergraduate course in cell biology.',
    weeklyHours: 5,
    emblem: 'microscope',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'cell-biology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'cbio-ref-openstax', title: 'Biology 2e', author: 'Mary Ann Clark, Matthew Douglas and Jung Choi (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0, as the preface states)', url: 'https://openstax.org/books/biology-2e/pages/preface', note: 'Cited by numbered section.' },
    ],
  },
  courseId: 'cbio-c',
  courseTitle: 'Cell Biology',
  courseSummary: 'Six units from cell organisation to the cell cycle, with every answer recomputed.',
  units: [
    {
      id: 'cbio-u1', code: '1', title: 'Cell Organisation',
      summary: 'Prokaryotic and eukaryotic cells, microscopy and cell fractionation, and the organelles.',
      rationale: 'Knowing the sizes, compartments and tools of cell biology frames every later unit.',
      objectives: ['Turn molecule counts into concentrations and compare cell volumes.', 'Use resolution limits and centrifugal force to choose methods.'],
      terms: ['prokaryote', 'resolution', 'relative centrifugal force', 'organelle', 'endosymbiosis'],
      topics: T('1', ['Prokaryotic and Eukaryotic Cells', 'Microscopy and Cell Fractionation', 'Organelles']),
    },
    {
      id: 'cbio-u2', code: '2', title: 'Membrane Dynamics', prereqs: ['cbio-u1'],
      summary: 'Lipid bilayers, membrane proteins and the fluidity of membranes.',
      rationale: 'The membrane’s structure sets what crosses it and how fast its parts move.',
      objectives: ['Count lipids and estimate membrane capacitance.', 'Predict transmembrane topology and lateral diffusion.'],
      terms: ['phospholipid bilayer', 'integral protein', 'transmembrane helix', 'lateral diffusion', 'fluidity'],
      topics: T('2', ['Lipid Bilayers', 'Membrane Proteins', 'Membrane Fluidity']),
    },
    {
      id: 'cbio-u3', code: '3', title: 'Molecular Transport Mechanisms', prereqs: ['cbio-u2'],
      summary: 'Channels and transporters, active transport and pumps, vesicular traffic, and endocytosis and exocytosis.',
      rationale: 'Cells spend much of their energy moving molecules across and around membranes.',
      objectives: ['Compute channel currents and the free energy of transport.', 'Account for membrane flow by vesicles.'],
      terms: ['ion channel', 'electrochemical gradient', 'pump', 'vesicle', 'endocytosis'],
      topics: T('3', ['Channels and Transporters', 'Active Transport and Pumps', 'Vesicular Traffic', 'Endocytosis and Exocytosis']),
    },
    {
      id: 'cbio-u4', code: '4', title: 'Cytoskeleton and Motility', prereqs: ['cbio-u1'],
      summary: 'Actin filaments, microtubules and the motor proteins that walk along them.',
      rationale: 'The cytoskeleton gives cells shape, moves cargo and divides them.',
      objectives: ['Use critical concentrations and dynamic instability to predict filament growth.', 'Relate motor steps, speed, force and ATP.'],
      terms: ['actin', 'critical concentration', 'microtubule', 'dynamic instability', 'motor protein'],
      topics: T('4', ['Actin Filaments', 'Microtubules', 'Motor Proteins']),
    },
    {
      id: 'cbio-u5', code: '5', title: 'Cell Signalling', prereqs: ['cbio-u2'],
      summary: 'Receptors, second messengers and how signals are amplified and integrated.',
      rationale: 'Cells respond to their surroundings through a small set of signalling patterns.',
      objectives: ['Compute receptor occupancy from K_d.', 'Quantify amplification and switch-like responses.'],
      terms: ['receptor', 'dissociation constant', 'second messenger', 'amplification', 'Hill coefficient'],
      topics: T('5', ['Receptors', 'Second Messengers', 'Signal Integration']),
    },
    {
      id: 'cbio-u6', code: '6', title: 'Cell Cycle and Death', prereqs: ['cbio-u4', 'cbio-u5'],
      summary: 'Cell-cycle control, mitosis and cytokinesis, and apoptosis.',
      rationale: 'Tissues stay the right size by balancing division against programmed death.',
      objectives: ['Estimate phase durations from cell counts.', 'Relate division and apoptosis rates to tissue size.'],
      terms: ['checkpoint', 'cyclin', 'mitosis', 'cytokinesis', 'apoptosis'],
      topics: T('6', ['Cell-Cycle Control', 'Mitosis and Cytokinesis', 'Apoptosis', 'Cancer and the Cell Cycle']),
    },
  ],
};
