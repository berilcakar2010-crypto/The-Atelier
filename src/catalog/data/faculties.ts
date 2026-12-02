import type { Department, Faculty } from '../types';

export const FACULTIES: Faculty[] = [
  {
    id: 'math',
    numeral: 'I',
    name: 'Mathematical Sciences',
    motto: 'Structure, quantity, space and chance.',
    description:
      'From the foundations of proof to analysis, algebra, probability and the computational mathematics that the sciences run on. AP Calculus BC and AP Statistics sit here beside their university counterparts.',
    emblem: 'compass',
    laboratories: ['Mathematical Laboratory', 'Statistical Laboratory'],
  },
  {
    id: 'phys',
    numeral: 'II',
    name: 'Physical Sciences',
    motto: 'Matter, energy, fields and the cosmos.',
    description:
      'Mechanics to quantum field theory, thermodynamics to cosmology. AP Physics courses lead into classical, modern and astronomical physics.',
    emblem: 'atom',
    laboratories: ['Physics Laboratory'],
  },
  {
    id: 'life',
    numeral: 'III',
    name: 'Life & Chemical Sciences',
    motto: 'Molecules, cells, organisms and minds.',
    description:
      'Biology, chemistry and neuroscience, from AP Biology and AP Chemistry to molecular, systems and computational neuroscience. Botany, already part of The Atelier, lives here.',
    emblem: 'flasks',
    laboratories: ['Biology Laboratory', 'Chemistry Laboratory', 'Neuroscience Laboratory'],
  },
  {
    id: 'comp',
    numeral: 'IV',
    name: 'Computing & Intelligence',
    motto: 'Computation, data and learning machines.',
    description: 'Programming, algorithms and systems; artificial intelligence and machine learning; data science and scientific computing.',
    emblem: 'lattice',
    laboratories: ['Computational Laboratory', 'Coding Studio', 'Machine Learning Laboratory'],
  },
  {
    id: 'eng',
    numeral: 'V',
    name: 'Engineering & Applied Sciences',
    motto: 'Design, build, control and test.',
    description: 'Mechanical, electrical, biomedical, chemical and systems engineering, taught through mathematical models and design challenges.',
    emblem: 'gear',
    laboratories: ['Engineering Laboratory', 'Engineering Studio'],
  },
  {
    id: 'hum',
    numeral: 'VI',
    name: 'Humanities & Arts',
    motto: 'Memory, meaning, argument and form.',
    description:
      'A chronological and non-Eurocentric World History, philosophy across traditions, literature, art history, visual arts, music and architecture.',
    emblem: 'owl',
    laboratories: ['Historical Source Laboratory', 'Philosophy & Argument Laboratory', 'Art Analysis Studio'],
  },
  {
    id: 'soc',
    numeral: 'VII',
    name: 'Social Sciences',
    motto: 'Minds, markets, institutions and societies.',
    description: 'Psychology, economics, politics, law, sociology, anthropology and the quantitative methods that study them.',
    emblem: 'scales',
    laboratories: ['Economics Laboratory', 'Statistical Laboratory'],
  },
  {
    id: 'lang',
    numeral: 'VIII',
    name: 'Languages & Research',
    motto: 'Words to read the world; methods to add to it.',
    description: 'The Language Academy (English, German, Japanese, French, Spanish, Latin) and the Research Academy, from a first research question to a finished manuscript.',
    emblem: 'quill',
    laboratories: ['Language Laboratory', 'Research Laboratory'],
  },
];

export const DEPARTMENTS: Department[] = [
  // I
  { id: 'math-calc', facultyId: 'math', name: 'Foundations & Calculus', emblem: 'curve', description: 'Proof, functions, single- and multivariable calculus and differential equations.' },
  { id: 'math-alg', facultyId: 'math', name: 'Algebra, Geometry & Number Theory', emblem: 'compass', description: 'Linear and abstract algebra, number theory, topology and geometry.' },
  { id: 'math-anal', facultyId: 'math', name: 'Analysis', emblem: 'curve', description: 'Rigorous calculus on the real and complex lines and beyond.' },
  { id: 'math-disc', facultyId: 'math', name: 'Discrete Mathematics', emblem: 'lattice', description: 'Combinatorics, graphs, logic and discrete structures.' },
  { id: 'math-prob', facultyId: 'math', name: 'Probability & Statistics', emblem: 'bell', description: 'Chance, random processes and reasoning from data.' },
  { id: 'math-appl', facultyId: 'math', name: 'Applied & Computational Mathematics', emblem: 'gear', description: 'Numerical methods, optimisation and modelling.' },
  // II
  { id: 'phys-ap', facultyId: 'phys', name: 'Introductory & AP Physics', emblem: 'compass', description: 'Algebra- and calculus-based first courses in physics.' },
  { id: 'phys-class', facultyId: 'phys', name: 'Classical Physics', emblem: 'gear', description: 'Mechanics, electromagnetism, optics, thermodynamics and statistical mechanics.' },
  { id: 'phys-mod', facultyId: 'phys', name: 'Modern & Quantum Physics', emblem: 'atom', description: 'Quantum mechanics, relativity, atoms, nuclei, particles and condensed matter.' },
  { id: 'phys-astro', facultyId: 'phys', name: 'Astronomy & Gravitation', emblem: 'book', description: 'Stars, galaxies, spacetime and the universe as a whole.' },
  // III
  { id: 'life-bio', facultyId: 'life', name: 'Cell & Molecular Biology', emblem: 'helix', description: 'Cells, molecules, genes and their regulation.' },
  { id: 'life-org', facultyId: 'life', name: 'Organismal, Evolutionary & Environmental Biology', emblem: 'leaf', description: 'Physiology, plants, evolution, ecology and the environment.' },
  { id: 'life-chem', facultyId: 'life', name: 'Chemistry', emblem: 'flasks', description: 'Structure, reactions and energetics of matter.' },
  { id: 'life-neuro', facultyId: 'life', name: 'Neuroscience', emblem: 'lattice', description: 'Nervous systems from ion channels to cognition, including a detailed computational track.' },
  { id: 'life-med', facultyId: 'life', name: 'Pharmacology & Systems Biology', emblem: 'microscope', description: 'Drugs and the body; biology as networks and data.' },
  // IV
  { id: 'comp-prog', facultyId: 'comp', name: 'Programming, Algorithms & Software', emblem: 'lattice', description: 'Writing, reasoning about and engineering programs.' },
  { id: 'comp-sys', facultyId: 'comp', name: 'Computer Systems & Security', emblem: 'gear', description: 'Hardware, operating systems, databases, distributed systems and security.' },
  { id: 'comp-ai', facultyId: 'comp', name: 'Artificial Intelligence & Machine Learning', emblem: 'owl', description: 'Search, reasoning, learning from data and neural networks.' },
  { id: 'comp-data', facultyId: 'comp', name: 'Data & Scientific Computing', emblem: 'bell', description: 'Data science, scientific computing, modelling and information.' },
  // V
  { id: 'eng-mech', facultyId: 'eng', name: 'Mechanical, Aerospace & Civil Engineering', emblem: 'gear', description: 'Structures, machines, flight and materials.' },
  { id: 'eng-elec', facultyId: 'eng', name: 'Electrical, Computer & Control Engineering', emblem: 'lattice', description: 'Circuits, embedded systems, control and robotics.' },
  { id: 'eng-bio', facultyId: 'eng', name: 'Biomedical, Chemical & Environmental Engineering', emblem: 'flasks', description: 'Engineering for living systems, processes and the environment.' },
  { id: 'eng-sys', facultyId: 'eng', name: 'Systems, Energy & Design', emblem: 'compass', description: 'Whole systems, energy, industry and human-centred design.' },
  // VI
  { id: 'hum-hist', facultyId: 'hum', name: 'History', emblem: 'book', description: 'Chronological, interdisciplinary and non-Eurocentric history, and the history of science.' },
  { id: 'hum-phil', facultyId: 'hum', name: 'Philosophy', emblem: 'owl', description: 'The traditions of philosophy and its specialised branches.' },
  { id: 'hum-lit', facultyId: 'hum', name: 'Literature & Religion', emblem: 'quill', description: 'Literature, theory, myth and comparative religion.' },
  { id: 'hum-arts', facultyId: 'hum', name: 'Arts, Music & Architecture', emblem: 'compass', description: 'Art history, studio art, music theory, architecture and aesthetics.' },
  // VII
  { id: 'soc-psy', facultyId: 'soc', name: 'Psychology', emblem: 'owl', description: 'Mind and behaviour: cognitive, developmental and social.' },
  { id: 'soc-econ', facultyId: 'soc', name: 'Economics', emblem: 'scales', description: 'Markets, strategic behaviour, growth and economic data.' },
  { id: 'soc-pol', facultyId: 'soc', name: 'Politics, Law & Policy', emblem: 'book', description: 'Government, international relations, legal systems and policy.' },
  { id: 'soc-soc', facultyId: 'soc', name: 'Society, Culture & Social Methods', emblem: 'lattice', description: 'Sociology, anthropology, geography, demography and research methods.' },
  // VIII
  { id: 'lang-acad', facultyId: 'lang', name: 'Language Academy', emblem: 'quill', description: 'Every language through phonetics, grammar, vocabulary, the four skills, translation, academic language and culture.' },
  { id: 'lang-res', facultyId: 'lang', name: 'Research Academy', emblem: 'microscope', description: 'The craft of research: questions, literature, design, analysis, writing and ethics.' },
];
