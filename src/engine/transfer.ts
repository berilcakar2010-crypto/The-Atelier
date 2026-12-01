/** Export / import of a single subject's curriculum (structure + its lessons and questions). */
import type { AppState, CurriculumNode, ID, Lesson, Question, Subject } from '../domain/types';
import { uid } from '../lib/id';
import { SCHEMA_VERSION } from '../data/seed';
import type { ExportFile } from '../store/persistence';
import { subjectNodesInOrder } from './curriculum';

export interface SubjectBundle {
  subject: Subject;
  nodes: CurriculumNode[];
  lessons: Lesson[];
  questions: Question[];
}

export function exportSubject(state: AppState, subjectId: ID): ExportFile {
  const subject = state.curriculum.subjects[subjectId];
  const nodes = subjectNodesInOrder(state.curriculum, subjectId);
  const lessonIds = new Set(nodes.map((n) => n.lessonId).filter(Boolean) as ID[]);
  const qIds = new Set(nodes.flatMap((n) => n.questionIds));
  const bundle: SubjectBundle = {
    subject,
    nodes,
    lessons: Object.values(state.content.lessons).filter((l) => lessonIds.has(l.id)),
    questions: Object.values(state.content.questions).filter((q) => qIds.has(q.id)),
  };
  return { app: 'the-atelier', kind: 'subject', schemaVersion: SCHEMA_VERSION, exportedAt: new Date().toISOString(), data: bundle };
}

/**
 * Import a subject bundle. Every id is remapped so an import can never
 * overwrite existing subjects, nodes, lessons or questions. Prerequisite
 * links that point outside the bundle are kept only if that node exists here.
 */
export function importSubject(s: AppState, bundle: SubjectBundle): ID {
  const map = new Map<ID, ID>();
  const newSubjectId = uid('s');
  map.set(bundle.subject.id, newSubjectId);
  for (const n of bundle.nodes) map.set(n.id, uid('n'));
  for (const l of bundle.lessons) map.set(l.id, uid('l'));
  for (const q of bundle.questions) map.set(q.id, uid('q'));
  const m = (id: ID) => map.get(id) ?? id;

  const name = s.curriculum.subjectOrder.some((id) => s.curriculum.subjects[id].name === bundle.subject.name) ? `${bundle.subject.name} (imported)` : bundle.subject.name;
  s.curriculum.subjects[newSubjectId] = { ...bundle.subject, id: newSubjectId, name, rootIds: bundle.subject.rootIds.map(m), updatedAt: new Date().toISOString() };
  s.curriculum.subjectOrder.push(newSubjectId);
  for (const n of bundle.nodes) {
    s.curriculum.nodes[m(n.id)] = {
      ...n,
      id: m(n.id),
      subjectId: newSubjectId,
      parentId: n.parentId ? m(n.parentId) : null,
      childIds: n.childIds.map(m),
      prerequisiteIds: n.prerequisiteIds.map(m).filter((p) => map.has(p) || p in s.curriculum.nodes || [...map.values()].includes(p)),
      lessonId: n.lessonId ? m(n.lessonId) : undefined,
      questionIds: n.questionIds.map(m),
    };
  }
  for (const l of bundle.lessons) {
    s.content.lessons[m(l.id)] = {
      ...l,
      id: m(l.id),
      nodeId: m(l.nodeId),
      blocks: l.blocks.map((b) => (b.type === 'connection' ? { ...b, nodeIds: b.nodeIds.map(m) } : b)),
    };
  }
  for (const q of bundle.questions) s.content.questions[m(q.id)] = { ...q, id: m(q.id), nodeIds: q.nodeIds.map(m) };
  return newSubjectId;
}
