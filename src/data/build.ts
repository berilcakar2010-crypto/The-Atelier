/**
 * Compact outline format → normalized curriculum nodes.
 *
 * Seed curricula are written as outlines (easy to read and review) and
 * expanded here into the same `Subject` / `CurriculumNode` records that
 * learner-created subjects use. There is no special code path for seeds.
 */
import type {
  CurriculumNode,
  ID,
  NodeKind,
  Objective,
  Provenance,
  Reference,
  Subject,
} from '../domain/types';

export interface TopicSpec {
  /** "code|Title", e.g. "3.2|Enzyme Catalysis" */
  t: string;
  id?: string;
  summary?: string;
  objectives?: string[];
  terms?: string[];
  /** Extra prerequisites (ids). The previous topic in the unit is added automatically unless `noChain`. */
  prereqs?: string[];
  noChain?: boolean;
  minutes?: number;
  sims?: string[];
  lessonId?: string;
  questionIds?: string[];
  advanced?: boolean;
  optional?: boolean;
  rationale?: string;
}

export interface ChapterSpec {
  id: string;
  title: string;
  summary?: string;
  topics: (TopicSpec | string)[];
}

export interface UnitSpec {
  id: string;
  code: string;
  title: string;
  summary: string;
  rationale: string;
  objectives: string[];
  terms?: string[];
  prereqs?: string[];
  optional?: boolean;
  advanced?: boolean;
  provenance?: Provenance;
  topics?: (TopicSpec | string)[];
  chapters?: ChapterSpec[];
}

export interface CourseSpec {
  subject: Omit<Subject, 'rootIds' | 'createdAt' | 'updatedAt'>;
  courseId: string;
  courseTitle: string;
  courseSummary: string;
  units: UnitSpec[];
}

export const SEED_DATE = '2026-12-01T00:00:00.000Z';

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40);
}

export function objectives(prefix: string, list: string[] = []): Objective[] {
  return list.map((text, i) => ({ id: `${prefix}-o${i + 1}`, text }));
}

export function makeNode(
  partial: Partial<CurriculumNode> & Pick<CurriculumNode, 'id' | 'subjectId' | 'kind' | 'title'>,
): CurriculumNode {
  return {
    parentId: null,
    summary: '',
    childIds: [],
    prerequisiteIds: [],
    optional: false,
    advanced: false,
    objectives: [],
    terminology: [],
    estMinutes: 0,
    references: [] as Reference[],
    notes: '',
    rationale: '',
    simulationIds: [],
    questionIds: [],
    provenance: 'scope-reference',
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
    ...partial,
  };
}

export function buildCourse(spec: CourseSpec): { subject: Subject; nodes: Record<ID, CurriculumNode> } {
  const nodes: Record<ID, CurriculumNode> = {};
  const sid = spec.subject.id;
  const course = makeNode({
    id: spec.courseId,
    subjectId: sid,
    kind: 'course',
    title: spec.courseTitle,
    summary: spec.courseSummary,
  });
  nodes[course.id] = course;

  const addTopics = (parent: CurriculumNode, list: (TopicSpec | string)[], unitMinutes: number) => {
    let prev: string | null = null;
    for (const raw of list) {
      const ts: TopicSpec = typeof raw === 'string' ? { t: raw } : raw;
      const [code, title] = ts.t.includes('|') ? ts.t.split('|') : ['', ts.t];
      const id = ts.id ?? `${parent.id}-${slug(code || title)}`;
      const prereqs = [...(ts.prereqs ?? [])];
      if (prev && !ts.noChain) prereqs.unshift(prev);
      const node = makeNode({
        id,
        subjectId: sid,
        parentId: parent.id,
        kind: 'topic' as NodeKind,
        code: code || undefined,
        title,
        summary: ts.summary ?? '',
        prerequisiteIds: prereqs,
        objectives: objectives(id, ts.objectives),
        terminology: ts.terms ?? [],
        estMinutes: ts.minutes ?? unitMinutes,
        simulationIds: ts.sims ?? [],
        lessonId: ts.lessonId,
        questionIds: ts.questionIds ?? [],
        advanced: !!ts.advanced,
        optional: !!ts.optional,
        provenance: ts.lessonId ? 'authored' : 'scope-reference',
        rationale:
          ts.rationale ??
          (prev && !ts.noChain
            ? 'Follows the framework sequence: it builds directly on the previous topic in this unit.'
            : 'Opens the unit; relies on the unit-level prerequisites.'),
      });
      nodes[id] = node;
      parent.childIds.push(id);
      prev = id;
    }
  };

  for (const u of spec.units) {
    const unit = makeNode({
      id: u.id,
      subjectId: sid,
      parentId: course.id,
      kind: 'unit',
      code: u.code,
      title: u.title,
      summary: u.summary,
      rationale: u.rationale,
      objectives: objectives(u.id, u.objectives),
      terminology: u.terms ?? [],
      prerequisiteIds: u.prereqs ?? [],
      optional: !!u.optional,
      advanced: !!u.advanced,
      provenance: u.provenance ?? 'scope-reference',
    });
    nodes[unit.id] = unit;
    course.childIds.push(unit.id);
    const unitMinutes = 75;
    if (u.chapters) {
      for (const c of u.chapters) {
        const ch = makeNode({
          id: c.id,
          subjectId: sid,
          parentId: unit.id,
          kind: 'chapter',
          title: c.title,
          summary: c.summary ?? '',
        });
        nodes[ch.id] = ch;
        unit.childIds.push(ch.id);
        addTopics(ch, c.topics, unitMinutes);
      }
    } else if (u.topics) {
      addTopics(unit, u.topics, unitMinutes);
    }
  }

  const subject: Subject = {
    ...spec.subject,
    rootIds: [course.id],
    createdAt: SEED_DATE,
    updatedAt: SEED_DATE,
  };
  return { subject, nodes };
}
