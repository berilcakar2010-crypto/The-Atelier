import { describe, expect, it } from 'vitest';
import {
  AP_COURSES,
  COURSE_BY_ID,
  COURSES,
  coursesOf,
  DEPARTMENTS,
  FACULTIES,
  relationsOf,
  searchCatalog,
  subjectForCourse,
  validateCatalog,
} from '../catalog';
import { addCatalogCourse, buildCatalogSubject } from '../catalog/materialize';
import { buildCourse } from '../data/build';
import { applySeedPack, CONTENT_PACK, createSeedState } from '../data/seed';
import { LEGACY_STATS, STATS_PLAN, STATS_RETIRED_TOPICS } from '../data/seed/apStatistics';
import type { AppState } from '../domain/types';
import { subjectNodesInOrder } from '../engine/curriculum';

const seed = createSeedState();

describe('academic catalog data', () => {
  it('is valid: stable unique ids, known departments, relations and bridges, no duplicate titles', () => {
    expect(validateCatalog()).toEqual([]);
  });

  it('has the eight faculties in order, each with departments and courses', () => {
    expect(FACULTIES.map((f) => f.name)).toEqual([
      'Mathematical Sciences',
      'Physical Sciences',
      'Life & Chemical Sciences',
      'Computing & Intelligence',
      'Engineering & Applied Sciences',
      'Humanities & Arts',
      'Social Sciences',
      'Languages & Research',
    ]);
    for (const f of FACULTIES) {
      const depts = DEPARTMENTS.filter((d) => d.facultyId === f.id);
      expect(depts.length, f.id).toBeGreaterThan(0);
      for (const d of depts) expect(coursesOf(d.id).length, d.id).toBeGreaterThan(0);
    }
    expect(new Set(FACULTIES.map((f) => f.emblem)).size).toBe(8);
  });

  it('contains every course named in the brief', () => {
    const titles = new Set(COURSES.map((c) => c.title));
    const required = [
      // I
      'Foundations of Mathematics', 'AP Calculus BC', 'Linear Algebra', 'Multivariable Calculus', 'Differential Equations', 'Real Analysis',
      'Complex Analysis', 'Abstract Algebra', 'Number Theory', 'Discrete Mathematics', 'Probability Theory', 'Mathematical Statistics',
      'AP Statistics', 'Numerical Analysis', 'Optimization & Operations Research', 'Mathematical Modeling', 'Measure Theory',
      'Functional Analysis', 'Topology', 'Differential Geometry', 'Stochastic Processes', 'Information Theory', 'Advanced Graph Theory',
      // II
      'AP Physics 1', 'AP Physics 2', 'AP Physics C: Mechanics', 'AP Physics C: Electricity and Magnetism', 'Classical Mechanics',
      'Electromagnetism', 'Thermodynamics', 'Statistical Mechanics', 'Quantum Mechanics', 'Special Relativity', 'General Relativity',
      'Optics & Photonics', 'Atomic & Molecular Physics', 'Nuclear & Particle Physics', 'Astronomy', 'Cosmology', 'Condensed Matter Physics',
      'Plasma Physics', 'Quantum Field Theory', 'Quantum Information', 'Particle Physics', 'Astrophysics', 'Gravitational Physics',
      'Computational Physics',
      // III
      'AP Biology', 'AP Chemistry', 'AP Environmental Science', 'General Biology', 'Molecular Biology', 'Genetics & Genomics',
      'Evolutionary Biology', 'Cell Biology', 'Biochemistry', 'Microbiology', 'Immunology', 'Human Physiology', 'Developmental Biology',
      'Ecology', 'Organic Chemistry', 'Physical Chemistry', 'Analytical Chemistry', 'Inorganic Chemistry', 'Neuroscience',
      'Computational Neuroscience', 'Cognitive Neuroscience', 'Neurobiology of Disease', 'Pharmacology', 'Bioinformatics', 'Systems Biology',
      'Structural Biology', 'Molecular Neuroscience', 'Neurogenetics', 'Neuroinformatics', 'Systems Neuroscience', 'Biophysics',
      'Synthetic Biology',
      // IV
      'AP Computer Science A', 'AP Computer Science Principles', 'Data Structures', 'Algorithms', 'Computer Architecture',
      'Operating Systems', 'Database Systems', 'Software Engineering', 'Artificial Intelligence', 'Machine Learning', 'Deep Learning',
      'Reinforcement Learning', 'Natural Language Processing', 'Computer Vision', 'Data Science', 'Computational Modeling',
      'Cybersecurity Fundamentals', 'Theoretical Computer Science', 'Distributed Systems', 'Probabilistic Machine Learning',
      'Causal Machine Learning', 'Neural Computation', 'Computational Biology',
      // V
      'Mechanical Engineering', 'Electrical Engineering', 'Electronics & Embedded Systems', 'Computer Engineering', 'Biomedical Engineering',
      'Robotics', 'Control Systems', 'Aerospace Engineering', 'Chemical Engineering', 'Materials Science', 'Civil Engineering',
      'Environmental Engineering', 'Industrial Engineering', 'Energy Engineering', 'Systems Engineering', 'Design Engineering', 'Mechatronics',
      'Computational Fluid Dynamics', 'Finite Element Analysis', 'Bioinstrumentation', 'Neural Engineering', 'Human-Computer Interaction',
      // VI
      'World History', 'Ancient Civilizations', 'Medieval & Early Modern History', 'Modern World History', 'History of Science',
      'History of Philosophy', 'Logic', 'Epistemology', 'Metaphysics', 'Ethics', 'Philosophy of Mind', 'Philosophy of Science', 'Literature',
      'Literary Theory', 'Art History', 'Visual Arts', 'Music Theory', 'Architecture', 'Aesthetics', 'Mythology & Comparative Religion',
      'Hermeneutics', 'Phenomenology', 'Political Philosophy', 'Philosophy of Mathematics', 'Philosophy of Biology', 'Comparative Literature',
      'Art Theory', 'Artificial Intelligence Ethics',
      // VII
      'AP Psychology', 'AP Microeconomics', 'AP Macroeconomics', 'General Psychology', 'Cognitive Psychology', 'Developmental Psychology',
      'Social Psychology', 'Behavioral Economics', 'Game Theory', 'Econometrics', 'Economic History', 'Political Science',
      'International Relations', 'Sociology', 'Anthropology', 'Human Geography', 'Demography', 'Social Science Research Methods',
      'Law & Legal Systems', 'Public Policy', 'Causal Inference', 'Computational Social Science', 'Political Economy', 'Network Science',
      'Behavioral Modeling', 'Quantitative Sociology',
      // VIII
      'English', 'German', 'Japanese', 'French', 'Spanish', 'Latin', 'Research Methodology', 'Scientific Literature Review',
      'Experimental Design', 'Statistical Research Methods', 'Scientific Writing', 'Scientific Communication', 'Research Ethics',
      'Reproducible Science', 'Grant & Proposal Writing', 'Interdisciplinary Research',
    ];
    const missing = required.filter((t) => !titles.has(t));
    expect(missing).toEqual([]);
  });

  it('lists the 22 AP Academy courses of the brief (plus AP Physics 1 and 2 from Faculty II)', () => {
    const ap = new Set(AP_COURSES.map((c) => c.title));
    for (const t of [
      'AP Biology', 'AP Calculus BC', 'AP Statistics', 'AP Chemistry', 'AP Physics C: Mechanics', 'AP Physics C: Electricity and Magnetism',
      'AP Computer Science A', 'AP Computer Science Principles', 'AP Psychology', 'AP Research', 'AP Seminar', 'AP Environmental Science',
      'AP World History: Modern', 'AP European History', 'AP Art History', 'AP Microeconomics', 'AP Macroeconomics',
      'AP English Language and Composition', 'AP English Literature and Composition', 'AP German Language and Culture',
      'AP Japanese Language and Culture', 'AP Music Theory',
    ])
      expect(ap.has(t), t).toBe(true);
    for (const c of AP_COURSES) expect(c.framework?.version, c.id).toBeTruthy();
  });

  it('uses the official unit lists given in the brief for the six specified AP courses', () => {
    const units = (id: string) => COURSE_BY_ID[id].outline.map((u) => u.title);
    expect(units('ap-statistics')).toEqual([
      'Exploring One-Variable Data and Collecting Data',
      'Probability, Random Variables, and Probability Distributions',
      'Inference for Categorical Data: Proportions',
      'Inference for Quantitative Data: Means',
      'Regression Analysis',
    ]);
    expect(units('ap-calculus-bc')).toHaveLength(10);
    expect(units('ap-chemistry')).toHaveLength(9);
    expect(units('ap-physics-c-mechanics')).toHaveLength(7);
    expect(units('ap-physics-c-em')).toHaveLength(6);
    expect(units('ap-biology')).toHaveLength(8);
  });

  it('gives every priority course a topic-level structure', () => {
    const priority = COURSES.filter((c) => c.priority && !c.subjectId);
    expect(priority.map((c) => c.id).sort()).toEqual(
      [
        'classical-mechanics', 'computational-neuroscience', 'differential-equations', 'history-of-philosophy', 'linear-algebra', 'machine-learning',
        'multivariable-calculus', 'neuroscience', 'programming-fundamentals', 'quantum-mechanics', 'research-methodology', 'scientific-computing',
        'world-history',
      ].sort(),
    );
    for (const c of priority) for (const u of c.outline) expect(u.topics.length, `${c.id}: ${u.title}`).toBeGreaterThanOrEqual(2);
  });

  it('has the twenty Computational Neuroscience modules and the 33 World History periods in order', () => {
    const cn = COURSE_BY_ID['computational-neuroscience'].outline.map((u) => u.title);
    expect(cn).toHaveLength(20);
    expect(cn[3]).toBe('Hodgkin–Huxley Model');
    expect(cn[7]).toBe('Tsodyks–Markram Model');
    const wh = COURSE_BY_ID['world-history'].outline.flatMap((u) => u.topics);
    expect(wh).toHaveLength(33);
    expect(wh[0]).toBe('Human Evolution and Prehistory');
    expect(wh[32]).toBe('Contemporary Global History');
    expect(COURSE_BY_ID['world-history'].topicTemplate).toHaveLength(9);
  });

  it('links every built-in subject to exactly one catalog course, so nothing is duplicated', () => {
    for (const sid of seed.curriculum.subjectOrder) {
      expect(COURSES.filter((c) => c.subjectId === sid).length, sid).toBe(1);
    }
  });

  it('every language covers the required components', () => {
    for (const id of ['english', 'german', 'japanese']) {
      const all = COURSE_BY_ID[id].outline.flatMap((u) => u.topics).join(' | ');
      for (const part of ['Phonetics and pronunciation', 'Grammar', 'Vocabulary', 'Reading', 'Listening', 'Writing', 'Speaking', 'Translation', 'Academic', 'Cultural and literary context'])
        expect(all.includes(part), `${id}: ${part}`).toBe(true);
    }
  });

  it('derives reverse relations so links work both ways', () => {
    const rels = relationsOf('linear-algebra');
    expect(rels.find((r) => r.to === 'machine-learning')).toBeDefined();
    expect(rels.find((r) => r.to === 'quantum-mechanics')).toBeDefined();
    expect(relationsOf('ap-biology').find((r) => r.to === 'cell-biology')?.kind).toBe('counterpart');
  });
});

describe('catalog search', () => {
  it('finds courses, topics and concepts across faculties', () => {
    const entropy = searchCatalog('entropy');
    expect(entropy.some((h) => h.kind === 'concept' && h.id === 'entropy')).toBe(true);
    expect(entropy.some((h) => h.courseId === 'thermodynamics')).toBe(true);
    expect(searchCatalog('hodgkin huxley').some((h) => h.courseId === 'computational-neuroscience')).toBe(true);
    expect(searchCatalog('Mongol').some((h) => h.courseId === 'world-history')).toBe(true);
    expect(searchCatalog('eigenvalues').some((h) => h.courseId === 'linear-algebra')).toBe(true);
    expect(searchCatalog('   ')).toEqual([]);
  });

  it('ranks an exact course title first and filters by depth level', () => {
    expect(searchCatalog('linear algebra')[0].id).toBe('linear-algebra');
    const grad = searchCatalog('mechanics', undefined, { level: 'graduate' });
    expect(grad.every((h) => !h.levels || h.levels.includes('graduate'))).toBe(true);
  });

  it('searches the live topics of subjects already in My Academy', () => {
    const hits = searchCatalog('central limit', seed);
    expect(hits.some((h) => h.nodeId === 'stats-u5-clt')).toBe(true);
  });
});

describe('adding a catalog course to My Academy', () => {
  it('builds an ordinary editable subject with stable ids and catalog placement', () => {
    const { subject, nodes } = buildCatalogSubject(COURSE_BY_ID['linear-algebra'], '2026-12-02T00:00:00.000Z');
    expect(subject.id).toBe('cat-linear-algebra');
    expect(subject.catalog).toEqual({ facultyId: 'math', departmentId: 'math-alg', courseId: 'linear-algebra', levels: ['undergraduate', 'advanced-undergraduate'] });
    const course = nodes[subject.rootIds[0]];
    expect(course.childIds).toHaveLength(8);
    const firstUnit = nodes[course.childIds[0]];
    expect(firstUnit.childIds.length).toBeGreaterThan(0);
    expect(nodes[firstUnit.childIds[1]].prerequisiteIds).toContain(firstUnit.childIds[0]);
    expect(Object.values(nodes).every((n) => n.provenance === 'authored')).toBe(true);
  });

  it('turns the World History lenses into learning objectives of every period', () => {
    const { nodes } = buildCatalogSubject(COURSE_BY_ID['world-history']);
    const topics = Object.values(nodes).filter((n) => n.kind === 'topic');
    expect(topics).toHaveLength(33);
    for (const t of topics) {
      expect(t.objectives).toHaveLength(9);
      expect(t.objectives.map((o) => o.text)).toContain(`Primary sources: ${t.title}`);
      expect(t.childIds).toEqual([]);
    }
  });

  it('is idempotent, never touches other subjects, and reuses built-in subjects', () => {
    const s: AppState = structuredClone(seed);
    const before = JSON.stringify(s.curriculum.nodes['bio-u1-1-1']);
    const id = addCatalogCourse(s, COURSE_BY_ID['quantum-mechanics']);
    expect(addCatalogCourse(s, COURSE_BY_ID['quantum-mechanics'])).toBe(id);
    expect(s.curriculum.subjectOrder.filter((x) => x === id)).toHaveLength(1);
    expect(JSON.stringify(s.curriculum.nodes['bio-u1-1-1'])).toBe(before);
    expect(subjectForCourse(s, 'quantum-mechanics')?.id).toBe(id);
    // A course that is already a built-in subject is not copied again.
    expect(addCatalogCourse(s, COURSE_BY_ID['ap-biology'])).toBe('bio');
    expect(subjectNodesInOrder(s.curriculum, id).length).toBeGreaterThan(30);
  });

  it('adds a pending AP course as an empty, editable course', () => {
    const { subject, nodes } = buildCatalogSubject(COURSE_BY_ID['ap-psychology']);
    expect(nodes[subject.rootIds[0]].childIds).toEqual([]);
    expect(subject.scope).toMatch(/not been retrieved/);
  });
});

describe('AP Statistics follows the 2026–27 five-unit framework', () => {
  const legacy = buildCourse(LEGACY_STATS).nodes;
  const legacyTopics = Object.values(legacy).filter((n) => n.kind === 'topic');

  it('has exactly the five official units and keeps every legacy topic id', () => {
    const course = seed.curriculum.nodes['stats-c'];
    expect(course.childIds.map((id) => seed.curriculum.nodes[id].title)).toEqual(COURSE_BY_ID['ap-statistics'].outline.map((u) => u.title));
    for (const t of legacyTopics) {
      const n = seed.curriculum.nodes[t.id];
      expect(n, t.id).toBeDefined();
      expect(n.title).toBe(t.title);
      expect(n.lessonId, t.id).toBeTruthy();
    }
    expect(Object.values(seed.curriculum.nodes).filter((n) => n.subjectId === 'stats' && n.kind === 'topic')).toHaveLength(legacyTopics.length);
  });

  it('marks content removed from the exam as optional instead of deleting it', () => {
    for (const id of STATS_RETIRED_TOPICS) expect(seed.curriculum.nodes[id].optional, id).toBe(true);
    expect(seed.curriculum.nodes['stats-u1-1-1'].optional).toBe(false);
  });

  it('migrates a nine-unit save without losing topics, notes, edits, answers or learner-added nodes', () => {
    const old: AppState = structuredClone(seed);
    const nodes = old.curriculum.nodes;
    for (const id of Object.keys(nodes)) if (nodes[id].subjectId === 'stats' && nodes[id].kind !== 'topic' && nodes[id].kind !== 'course') delete nodes[id];
    for (const n of Object.values(legacy)) {
      if (n.kind === 'course') continue;
      const cur = nodes[n.id];
      nodes[n.id] = cur ? { ...structuredClone(n), lessonId: cur.lessonId, questionIds: cur.questionIds, simulationIds: cur.simulationIds } : structuredClone(n);
    }
    nodes['stats-c'].childIds = [...legacy['stats-c'].childIds];
    nodes['stats-c'].summary = legacy['stats-c'].summary;
    old.curriculum.subjects.stats.scope = LEGACY_STATS.subject.scope;
    old.content.pack = 8;
    // Learner edits that must survive.
    nodes['stats-u2-2-5'].notes = 'r is unitless!';
    nodes['stats-u1'].title = 'My renamed unit';
    nodes['stats-u5'].childIds.push('my-topic');
    nodes['my-topic'] = { ...structuredClone(nodes['stats-u5-5-1']), id: 'my-topic', title: 'My own topic', parentId: 'stats-u5', lessonId: undefined, questionIds: [] };
    old.progressData.progress['stats-u5-clt'] = { nodeId: 'stats-u5-clt', guidedCompleted: ['g1'], lessonCompletedAt: '2026-12-01T10:00:00.000Z' };
    old.progressData.attempts.push({ id: 'a1', questionId: 'q-x', nodeId: 'stats-u9-9-2', at: '2026-12-01T10:00:00.000Z', mode: 'independent', score: 1, correct: true, response: 'b', selfAssessed: false });
    const progressBefore = JSON.stringify(old.progressData);

    const r = applySeedPack(old);
    expect(r.restructured).toHaveLength(1);
    expect(old.content.pack).toBe(CONTENT_PACK);
    expect(nodes['stats-c'].childIds).toEqual(STATS_PLAN.map((u) => u.id));
    expect(nodes['stats-c'].summary).toBe(seed.curriculum.nodes['stats-c'].summary);
    // Same tree as a fresh install, for every built-in topic.
    for (const t of legacyTopics) expect(nodes[t.id].parentId, t.id).toBe(seed.curriculum.nodes[t.id].parentId);
    expect(nodes['stats-u4']).toBeUndefined();
    expect(nodes['stats-u5']).toBeUndefined();
    expect(nodes['stats-u1'].kind).toBe('chapter');
    expect(nodes['stats-u1'].title).toBe('My renamed unit');
    expect(nodes['stats-u3'].title).toBe('Collecting Data');
    expect(nodes['stats-u2-2-5'].notes).toBe('r is unitless!');
    expect(nodes['my-topic'].parentId).toBe('stats-n3-sd');
    expect(nodes['stats-n3-sd'].childIds).toContain('my-topic');
    expect(nodes['stats-u9-9-2'].optional).toBe(true);
    expect(JSON.stringify(old.progressData)).toBe(progressBefore);
    // Every node's parent lists it as a child (tree stays consistent).
    for (const n of Object.values(nodes)) if (n.parentId) expect(nodes[n.parentId]?.childIds, n.id).toContain(n.id);
    // No prerequisite points at a node that no longer exists.
    for (const n of Object.values(nodes)) for (const p of n.prerequisiteIds) expect(nodes[p], `${n.id} → ${p}`).toBeDefined();

    // Running it again changes nothing.
    const snapshot = JSON.stringify(old.curriculum);
    old.content.pack = 8;
    expect(applySeedPack(old).restructured).toHaveLength(0);
    expect(JSON.stringify(old.curriculum)).toBe(snapshot);
  });
});
