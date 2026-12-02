/**
 * Catalog lookups, search and validation. The built-in catalog is static
 * data; the learner's own courses are subjects that carry a `catalog`
 * placement, so they are merged in at query time and never stored twice.
 */
import type { AppState, ID, Subject } from '../domain/types';
import { BRIDGES } from './bridges';
import { COMP_COURSES } from './data/comp';
import { ENG_COURSES } from './data/eng';
import { DEPARTMENTS, FACULTIES } from './data/faculties';
import { HUM_COURSES } from './data/hum';
import { LANG_COURSES } from './data/lang';
import { LIFE_COURSES } from './data/life';
import { MATH_COURSES } from './data/math';
import { PHYS_COURSES } from './data/phys';
import { SOC_COURSES } from './data/soc';
import type { CatalogCourse, CourseRelation, Department, DepthLevel, Faculty, RelationKind } from './types';

export { BRIDGES, DEPARTMENTS, FACULTIES };

export const COURSES: CatalogCourse[] = [
  ...MATH_COURSES,
  ...PHYS_COURSES,
  ...LIFE_COURSES,
  ...COMP_COURSES,
  ...ENG_COURSES,
  ...HUM_COURSES,
  ...SOC_COURSES,
  ...LANG_COURSES,
];

export const COURSE_BY_ID: Record<ID, CatalogCourse> = Object.fromEntries(COURSES.map((c) => [c.id, c]));
export const FACULTY_BY_ID: Record<ID, Faculty> = Object.fromEntries(FACULTIES.map((f) => [f.id, f]));
export const DEPARTMENT_BY_ID: Record<ID, Department> = Object.fromEntries(DEPARTMENTS.map((d) => [d.id, d]));

export function departmentsOf(facultyId: ID): Department[] {
  return DEPARTMENTS.filter((d) => d.facultyId === facultyId);
}

export function coursesOf(departmentId: ID): CatalogCourse[] {
  return COURSES.filter((c) => c.departmentId === departmentId || c.alsoIn?.includes(departmentId));
}

export function facultyCourses(facultyId: ID): CatalogCourse[] {
  return COURSES.filter((c) => c.facultyId === facultyId);
}

export const AP_COURSES = COURSES.filter((c) => c.kind === 'ap');

/** Relations in both directions; a reverse relation is described from the other side. */
const REVERSE: Record<RelationKind, RelationKind> = {
  prerequisite: 'extends',
  extends: 'prerequisite',
  counterpart: 'counterpart',
  applies: 'draws-on',
  'draws-on': 'applies',
  related: 'related',
};

export function relationsOf(courseId: ID): (CourseRelation & { reverse: boolean })[] {
  const out = new Map<string, CourseRelation & { reverse: boolean }>();
  const course = COURSE_BY_ID[courseId];
  for (const r of course?.relations ?? []) out.set(r.to, { ...r, reverse: false });
  for (const c of COURSES) {
    if (c.id === courseId) continue;
    for (const r of c.relations) {
      if (r.to !== courseId || out.has(c.id)) continue;
      out.set(c.id, { to: c.id, kind: REVERSE[r.kind], reverse: true });
    }
  }
  return [...out.values()];
}

export function bridgesOf(courseId: ID) {
  return BRIDGES.filter((b) => b.views.some((v) => v.courseId === courseId));
}

/** Subject in My Academy that implements a catalog course (built-in link or a copy the learner made). */
export function subjectForCourse(state: AppState, courseId: ID): Subject | undefined {
  const c = COURSE_BY_ID[courseId];
  if (c?.subjectId && state.curriculum.subjects[c.subjectId]) return state.curriculum.subjects[c.subjectId];
  return Object.values(state.curriculum.subjects).find((s) => s.catalog?.courseId === courseId);
}

/** The learner's own courses placed in a department (not copies of built-in ones). */
export function userCoursesOf(state: AppState, departmentId: ID): Subject[] {
  return state.curriculum.subjectOrder
    .map((id) => state.curriculum.subjects[id])
    .filter((s) => s?.catalog?.departmentId === departmentId && !s.catalog.courseId);
}

/** Built-in subjects without a catalog course, so nothing the learner has is missing from the catalog. */
export function unplacedSubjects(state: AppState): Subject[] {
  const linked = new Set(COURSES.map((c) => c.subjectId).filter(Boolean));
  return state.curriculum.subjectOrder
    .map((id) => state.curriculum.subjects[id])
    .filter((s) => s && !linked.has(s.id) && !s.catalog);
}

/* ------------------------------------------------------------------ */
/* Search                                                              */
/* ------------------------------------------------------------------ */

export type HitKind = 'faculty' | 'department' | 'course' | 'unit' | 'topic' | 'concept';

export interface SearchHit {
  kind: HitKind;
  id: ID;
  label: string;
  /** Course, department or faculty the hit belongs to, for display and navigation. */
  courseId?: ID;
  departmentId?: ID;
  facultyId?: ID;
  /** Node id in My Academy, when the hit is a topic of a subject the learner has. */
  nodeId?: ID;
  context: string;
  levels?: DepthLevel[];
  score: number;
}

interface IndexEntry extends Omit<SearchHit, 'score'> {
  hay: string;
}

let staticIndex: IndexEntry[] | null = null;

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Built lazily on first search, then reused. */
function buildStaticIndex(): IndexEntry[] {
  const out: IndexEntry[] = [];
  for (const f of FACULTIES) out.push({ kind: 'faculty', id: f.id, label: f.name, facultyId: f.id, context: `Faculty ${f.numeral}`, hay: norm(`${f.name} ${f.description}`) });
  for (const d of DEPARTMENTS) out.push({ kind: 'department', id: d.id, label: d.name, departmentId: d.id, facultyId: d.facultyId, context: FACULTY_BY_ID[d.facultyId].name, hay: norm(`${d.name} ${d.description}`) });
  for (const c of COURSES) {
    const ctx = `${DEPARTMENT_BY_ID[c.departmentId].name} · ${FACULTY_BY_ID[c.facultyId].name}`;
    out.push({ kind: 'course', id: c.id, label: c.title, courseId: c.id, departmentId: c.departmentId, facultyId: c.facultyId, context: ctx, levels: c.levels, hay: norm(`${c.title} ${c.summary} ${c.tags.join(' ')}`) });
    c.outline.forEach((u, ui) => {
      out.push({ kind: 'unit', id: `${c.id}#u${ui}`, label: u.title, courseId: c.id, facultyId: c.facultyId, context: c.title, levels: c.levels, hay: norm(u.title) });
      for (const t of u.topics) out.push({ kind: 'topic', id: `${c.id}#u${ui}#${t}`, label: t, courseId: c.id, facultyId: c.facultyId, context: `${c.title} · ${u.title}`, levels: c.levels, hay: norm(t) });
    });
  }
  for (const b of BRIDGES) out.push({ kind: 'concept', id: b.id, label: b.name, context: `Concept across ${b.views.length} courses`, hay: norm(`${b.name} ${b.summary}`) });
  return out;
}

const KIND_WEIGHT: Record<HitKind, number> = { faculty: 6, department: 5, course: 4, concept: 4, unit: 2, topic: 1 };

/**
 * Every query word must appear. Title matches rank above description
 * matches; broader things (faculties, courses) rank above topics.
 * Topics of subjects already in My Academy are searched live, so edits show up.
 */
export function searchCatalog(query: string, state?: AppState, opts: { level?: DepthLevel | ''; limit?: number } = {}): SearchHit[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  staticIndex ??= buildStaticIndex();
  const entries: IndexEntry[] = [...staticIndex];
  if (state) {
    for (const c of COURSES) {
      const s = c.subjectId && state.curriculum.subjects[c.subjectId];
      if (!s) continue;
      for (const n of Object.values(state.curriculum.nodes)) {
        if (n.subjectId !== s.id || n.kind === 'course' || n.kind === 'unit') continue;
        entries.push({ kind: 'topic', id: `node:${n.id}`, label: n.title, courseId: c.id, facultyId: c.facultyId, nodeId: n.id, context: c.title, levels: c.levels, hay: norm(`${n.title} ${n.terminology.join(' ')}`) });
      }
    }
  }
  const hits: SearchHit[] = [];
  for (const e of entries) {
    if (opts.level && e.levels && !e.levels.includes(opts.level)) continue;
    if (!words.every((w) => e.hay.includes(w))) continue;
    const title = norm(e.label);
    let score = KIND_WEIGHT[e.kind];
    if (words.every((w) => title.includes(w))) score += 5;
    if (title.startsWith(words[0])) score += 2;
    if (title === words.join(' ')) score += 5;
    hits.push({ ...e, score });
  }
  hits.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  return hits.slice(0, opts.limit ?? 60);
}

/* ------------------------------------------------------------------ */
/* Validation (also enforced by tests)                                 */
/* ------------------------------------------------------------------ */

export function validateCatalog(): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const c of COURSES) {
    if (seen.has(c.id)) errors.push(`Duplicate course id ${c.id}`);
    seen.add(c.id);
    if (!/^[a-z0-9-]+$/.test(c.id)) errors.push(`Course id ${c.id} is not a stable slug`);
    const d = DEPARTMENT_BY_ID[c.departmentId];
    if (!d) errors.push(`${c.id}: unknown department ${c.departmentId}`);
    else if (d.facultyId !== c.facultyId) errors.push(`${c.id}: department ${d.id} is not in faculty ${c.facultyId}`);
    for (const a of c.alsoIn ?? []) if (!DEPARTMENT_BY_ID[a]) errors.push(`${c.id}: unknown alsoIn department ${a}`);
    for (const r of c.relations) {
      if (!COURSE_BY_ID[r.to]) errors.push(`${c.id}: relation to unknown course ${r.to}`);
      if (r.to === c.id) errors.push(`${c.id}: relation to itself`);
    }
    if (!c.levels.length) errors.push(`${c.id}: no levels`);
    if (c.outlineSource === 'pending' && c.outline.length) errors.push(`${c.id}: pending framework but has an outline`);
    if (c.outlineSource !== 'pending' && !c.outline.length) errors.push(`${c.id}: no outline`);
    if (c.kind === 'ap' && !c.framework) errors.push(`${c.id}: AP course without framework metadata`);
  }
  const titles = new Map<string, string>();
  for (const c of COURSES) {
    const t = norm(c.title);
    if (titles.has(t)) errors.push(`Duplicate course title "${c.title}" (${titles.get(t)} and ${c.id})`);
    titles.set(t, c.id);
  }
  for (const b of BRIDGES) for (const v of b.views) if (!COURSE_BY_ID[v.courseId]) errors.push(`Bridge ${b.id}: unknown course ${v.courseId}`);
  for (const d of DEPARTMENTS) if (!FACULTY_BY_ID[d.facultyId]) errors.push(`Department ${d.id}: unknown faculty`);
  return errors;
}
