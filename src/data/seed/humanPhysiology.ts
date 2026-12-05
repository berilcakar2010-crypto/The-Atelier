import type { CourseSpec } from '../build';

/**
 * Human Physiology: how the body holds itself steady and what that
 * costs. Eight units follow the catalog's own list — homeostasis, the
 * nervous system, muscle, the endocrine system, the cardiovascular
 * system, respiration, the kidney and digestion — with two topics each.
 * Every topic pairs the mechanism with the arithmetic a physiologist
 * actually does: Nernst potentials, length–tension curves, occupancy
 * fractions, cardiac output, alveolar gas, clearance, acid–base
 * bookkeeping and energy balance. Clinical material is in scope and is
 * taught as mechanism with numbers; each clinical note says in its own
 * text that it is not advice for any individual.
 *
 * Scope follows one open text, cited by numbered chapter: OpenStax
 * “Anatomy and Physiology 2e” (the preface states CC BY-NC-SA 4.0). The
 * numbered section titles are not rendered on the pages this build could
 * read, so citation is at chapter level; the chapter titles come from the
 * book's own preface. Wording, examples and questions are original.
 * Every numeric answer is recomputed by
 * docs/verification/human_physiology_check.py.
 * Verification: docs/verification/human-physiology.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const humanPhysiology: CourseSpec = {
  subject: {
    id: 'hphy',
    name: 'Human Physiology',
    shortName: 'Human Physiology',
    description: 'The body as a regulated system: set points, gains and the lag that makes feedback overshoot; fluid compartments and the osmolarity that moves water between them; the Nernst and Goldman equations behind a resting potential and the conductance changes behind an action potential; synaptic summation and the timing of a reflex; sarcomere overlap, the length–tension curve, motor-unit recruitment and the metabolic reason muscle fatigues; hormone concentrations, receptor occupancy and the dose–response curve; endocrine axes, their negative feedback and what a thyroid or glucose panel means; the cardiac cycle, stroke volume, cardiac output and the pressure–flow–resistance relation of the circulation; ventilation, dead space, alveolar gas and the oxygen and carbon dioxide the blood carries; glomerular filtration, clearance, the countercurrent multiplier and the Henderson–Hasselbalch bookkeeping of acid–base balance; and digestion, absorption, metabolic rate and energy balance.',
    level: 'AP / first-year university',
    category: 'Life sciences',
    objectives: [
      'Analyse a homeostatic loop in terms of set point, gain, lag and the error it leaves.',
      'Compute equilibrium and resting membrane potentials and relate them to an action potential’s phases.',
      'Predict muscle force from sarcomere overlap, motor-unit recruitment and firing rate.',
      'Use receptor occupancy and dose–response arithmetic to read a hormone’s action and an endocrine axis’s feedback.',
      'Compute cardiac output, vascular resistance, alveolar gas pressures and blood gas content.',
      'Compute clearance, glomerular filtration rate and pH from the Henderson–Hasselbalch equation.',
      'Balance energy intake against metabolic rate and read what a digestive or metabolic measurement implies.',
    ],
    scope: 'Eight units for a first university course, following the catalog’s units, with two topics each. Every topic is quantitative: the mechanism is explained and then made to predict a number, and the note says where the prediction stops being reliable. Clinical material — diabetes, thyroid disease, hypertension, kidney failure, acid–base disturbance — is in scope and taught as mechanism with numbers, never as guidance for a person.',
    priorKnowledge: 'Cell Biology, and algebra at the level of logarithms and linear rate equations.',
    targetProficiency: 'A first university or AP-level course in human physiology.',
    weeklyHours: 6,
    emblem: 'helix',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-bio', courseId: 'human-physiology', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'hphy-ref-ap', title: 'Anatomy and Physiology 2e', author: 'J. Gordon Betts, Peter DeSaix, Eddie Johnson, Jody E. Johnson, Oksana Korol, Dean H. Kruse, Brandon Poe, James A. Wise, Mark Womble and Kelly A. Young (OpenStax; Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface', note: 'Cited by numbered chapter. The chapter titles are those the book’s preface lists; the numbered section titles are not rendered on the pages this build could read, so no section-level citation is claimed.' },
    ],
  },
  courseId: 'hphy-c',
  courseTitle: 'Human Physiology',
  courseSummary: 'Eight organ systems, each reduced to the few equations that predict what it will do, with every answer recomputed.',
  units: [
    {
      id: 'hphy-u1', code: '1', title: 'Homeostasis',
      summary: 'What a regulated variable is, and what the regulation costs in error and in water.',
      rationale: 'Every system that follows is a controller, so the vocabulary of set point, gain and lag has to come first.',
      objectives: ['Analyse a feedback loop in terms of set point, gain, lag and residual error.', 'Compute compartment volumes and the water that moves when osmolarity changes.'],
      terms: ['homeostasis', 'negative feedback', 'loop gain', 'osmolarity', 'extracellular fluid'],
      topics: T('1', ['Set Points, Feedback and Loop Gain', 'Body Fluid Compartments and Osmolarity']),
    },
    {
      id: 'hphy-u2', code: '2', title: 'Nervous System', prereqs: ['hphy-u1'],
      summary: 'How a cell holds a voltage, how it spends it, and how the signal is added up.',
      rationale: 'Neural signalling is the clearest case in the body where a mechanism reduces to an equation that predicts a measured number.',
      objectives: ['Compute equilibrium and resting potentials and relate conductance changes to the action potential.', 'Predict whether inputs summate to threshold and how long a reflex takes.'],
      terms: ['resting membrane potential', 'equilibrium potential', 'action potential', 'spatial summation', 'conduction velocity'],
      topics: T('2', ['The Resting Potential and the Action Potential', 'Synapses, Summation and Reflex Timing']),
    },
    {
      id: 'hphy-u3', code: '3', title: 'Muscles', prereqs: ['hphy-u2'],
      summary: 'Force from overlap, and more force from recruiting more of the muscle.',
      rationale: 'Muscle is where a molecular geometry shows up directly in a curve a physiologist can measure.',
      objectives: ['Predict force from sarcomere length and filament overlap.', 'Relate motor-unit size, recruitment order and firing rate to graded force and to fatigue.'],
      terms: ['sarcomere', 'length–tension relation', 'motor unit', 'recruitment', 'tetanus'],
      topics: T('3', ['Sarcomeres and the Length–Tension Curve', 'Motor Units, Recruitment and Fatigue']),
    },
    {
      id: 'hphy-u4', code: '4', title: 'Endocrine System', prereqs: ['hphy-u1'],
      summary: 'Signals that work at nanomolar concentrations, and the loops that keep them steady.',
      rationale: 'Hormone action is receptor occupancy, which is a single equation, and almost every endocrine disease is a broken loop.',
      objectives: ['Compute receptor occupancy and read a dose–response curve.', 'Trace an endocrine axis’s negative feedback and interpret a clinical panel as mechanism.'],
      terms: ['hormone', 'receptor occupancy', 'dissociation constant', 'endocrine axis', 'half-life'],
      topics: T('4', ['Hormones, Receptors and Dose–Response', 'Endocrine Axes, Feedback and Clinical Panels']),
    },
    {
      id: 'hphy-u5', code: '5', title: 'Cardiovascular System', prereqs: ['hphy-u2', 'hphy-u3'],
      summary: 'A pump with a stroke volume, and a circuit with a resistance.',
      rationale: 'Almost every cardiovascular measurement is one of three quantities multiplied by another, and seeing that makes the clinical numbers readable.',
      objectives: ['Compute stroke volume, ejection fraction and cardiac output and relate them to the cardiac cycle.', 'Use the pressure–flow–resistance relation to explain blood pressure and its disorders.'],
      terms: ['cardiac cycle', 'stroke volume', 'cardiac output', 'vascular resistance', 'mean arterial pressure'],
      topics: T('5', ['The Cardiac Cycle, Stroke Volume and Cardiac Output', 'Pressure, Flow and Resistance in the Circulation']),
    },
    {
      id: 'hphy-u6', code: '6', title: 'Respiratory System', prereqs: ['hphy-u5'],
      summary: 'Air moved, gas exchanged, and gas carried.',
      rationale: 'Ventilation and gas transport are where partial pressures and binding curves do all the explanatory work.',
      objectives: ['Compute alveolar ventilation, dead space and alveolar gas pressures.', 'Compute oxygen content and read the oxygen–haemoglobin and carbon dioxide transport curves.'],
      terms: ['tidal volume', 'dead space', 'alveolar ventilation', 'oxygen content', 'carbon dioxide transport'],
      topics: T('6', ['Ventilation, Dead Space and Alveolar Gas', 'Oxygen and Carbon Dioxide Transport']),
    },
    {
      id: 'hphy-u7', code: '7', title: 'Renal System', prereqs: ['hphy-u1', 'hphy-u5'],
      summary: 'Filter everything, then take back what you want, and settle the acid–base books.',
      rationale: 'The kidney is the body’s controller of last resort, and clearance is the one measurement that reveals what it is doing.',
      objectives: ['Compute glomerular filtration rate, clearance and filtered load, and read what a clearance implies about handling.', 'Explain urine concentration and compute pH from the Henderson–Hasselbalch equation.'],
      terms: ['glomerular filtration rate', 'clearance', 'filtered load', 'countercurrent multiplier', 'Henderson–Hasselbalch equation'],
      topics: T('7', ['Filtration, Clearance and Glomerular Filtration Rate', 'Concentrating the Urine and Acid–Base Balance']),
    },
    {
      id: 'hphy-u8', code: '8', title: 'Digestive System', prereqs: ['hphy-u1'],
      summary: 'Breaking food down, taking it up, and balancing what it provides against what is spent.',
      rationale: 'Digestion closes the loop: the substrate every other system runs on arrives here, and energy balance is an accounting identity.',
      objectives: ['Relate motility and secretion to the chemistry of digestion and compute transit and secretion quantities.', 'Compute absorption, metabolic rate and energy balance and read what a measurement implies.'],
      terms: ['peristalsis', 'segmentation', 'secretion', 'absorption', 'basal metabolic rate'],
      topics: T('8', ['Motility, Secretion and Digestion', 'Absorption, Metabolic Rate and Energy Balance']),
    },
  ],
};
