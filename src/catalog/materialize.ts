/**
 * Copies a catalog course into My Academy as an ordinary, fully editable
 * subject (course → units → topics), using the same builder as
 * the built-in subjects. Nothing about the copy is special afterwards: it can
 * be edited, reordered, extended, exported or deleted like any subject.
 */
import type { AcademicLevel, AppState, CurriculumNode, ID, Provenance, Subject, SubjectCategory } from '../domain/types';
import { buildCourse, type CourseSpec } from '../data/build';
import { DEPARTMENT_BY_ID, subjectForCourse } from './index';
import type { CatalogCourse, DepthLevel, OutlineSource } from './types';

const LEVEL_TO_ACADEMIC: Record<DepthLevel, AcademicLevel> = {
  foundation: 'Foundational',
  intermediate: 'High school',
  undergraduate: 'AP / first-year university',
  'advanced-undergraduate': 'University (upper division)',
  graduate: 'Graduate',
  research: 'Independent research',
};

const FACULTY_CATEGORY: Record<string, SubjectCategory> = {
  math: 'Mathematics',
  phys: 'Physical sciences',
  life: 'Life sciences',
  comp: 'Computing',
  eng: 'Engineering',
  hum: 'Humanities',
  soc: 'Social sciences',
  lang: 'Languages',
};

export const OUTLINE_PROVENANCE: Record<OutlineSource, Provenance> = {
  official: 'scope-reference',
  'official-unverified': 'scope-reference',
  authored: 'authored',
  pending: 'user',
};

export function academicLevelFor(c: CatalogCourse): AcademicLevel {
  return c.kind === 'ap' ? 'AP / first-year university' : LEVEL_TO_ACADEMIC[c.levels[0]];
}

export function subjectIdFor(courseId: ID) {
  return `cat-${courseId}`;
}

export function buildCatalogSubject(c: CatalogCourse, at = new Date().toISOString()): { subject: Subject; nodes: Record<ID, CurriculumNode> } {
  const sid = subjectIdFor(c.id);
  const prov = OUTLINE_PROVENANCE[c.outlineSource];
  const dep = DEPARTMENT_BY_ID[c.departmentId];
  const spec: CourseSpec = {
    subject: {
      id: sid,
      name: c.title,
      shortName: c.title.length > 18 ? c.title.slice(0, 18).trim() : c.title,
      description: c.summary,
      level: academicLevelFor(c),
      category: c.departmentId === 'math-prob' ? 'Statistics & data' : FACULTY_CATEGORY[c.facultyId] ?? 'Other',
      objectives: [],
      scope:
        c.outlineSource === 'pending'
          ? 'Outline not yet written: the official framework has not been retrieved.'
          : c.outlineSource === 'authored'
            ? 'Outline written for The Atelier from standard university syllabi; not taken from any single syllabus. Review and edit freely.'
            : `Unit titles follow ${c.framework?.name ?? 'the official framework'}${c.framework?.version ? ` (${c.framework.version})` : ''}.`,
      priorKnowledge: '',
      targetProficiency: '',
      weeklyHours: 4,
      references: c.framework?.url ? [{ id: `${sid}-ref-fw`, title: c.framework.name, url: c.framework.url, note: c.framework.note }] : [],
      emblem: dep?.emblem ?? 'book',
      provenance: prov,
      catalog: { facultyId: c.facultyId, departmentId: c.departmentId, courseId: c.id, levels: [...c.levels] },
    },
    courseId: `${sid}-c`,
    courseTitle: c.title,
    courseSummary: c.summary,
    units: c.outline.map((u, ui) => ({
      id: `${sid}-u${ui + 1}`,
      code: String(ui + 1),
      title: u.title,
      summary: '',
      rationale: ui === 0 ? 'Opens the course.' : 'Follows the course sequence.',
      objectives: [],
      prereqs: ui > 0 ? [`${sid}-u${ui}`] : [],
      provenance: prov,
      topics: u.topics.map((t, ti) => ({ t: `${ui + 1}.${ti + 1}|${t}`, id: `${sid}-u${ui + 1}-t${ti + 1}` })),
    })),
  };
  const built = buildCourse(spec);
  for (const n of Object.values(built.nodes)) {
    n.provenance = prov;
    n.createdAt = at;
    n.updatedAt = at;
  }
  // The lenses every topic is studied through (e.g. World History's) become that topic's
  // learning objectives, so mastery stays per topic instead of multiplying nine-fold.
  if (c.topicTemplate?.length) {
    for (const t of Object.values(built.nodes).filter((n) => n.kind === 'topic')) {
      t.objectives = c.topicTemplate.map((lens, i) => ({ id: `${t.id}-o${i + 1}`, text: `${lens}: ${t.title}` }));
    }
  }
  built.subject.createdAt = at;
  built.subject.updatedAt = at;
  return built;
}

/**
 * Adds the course to My Academy unless it is already there. Returns the
 * subject id. Never touches any existing subject.
 */
export function addCatalogCourse(state: AppState, c: CatalogCourse): ID {
  const existing = subjectForCourse(state, c.id);
  if (existing) return existing.id;
  const { subject, nodes } = buildCatalogSubject(c);
  if (state.curriculum.subjects[subject.id]) return subject.id;
  state.curriculum.subjects[subject.id] = subject;
  state.curriculum.subjectOrder.push(subject.id);
  for (const [id, n] of Object.entries(nodes)) if (!state.curriculum.nodes[id]) state.curriculum.nodes[id] = n;
  return subject.id;
}
