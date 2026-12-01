import type { AppState, CurriculumNode, ID, MasteryCriteria, Subject } from '../../domain/types';
import { buildCourse } from '../build';
import { apBiology } from './apBiology';
import { apCalculusBC } from './apCalculusBC';
import { apStatistics } from './apStatistics';
import { seedLessons } from './lessons';
import { seedQuestions } from './questions';

export const SCHEMA_VERSION = 1;

export const DEFAULT_MASTERY: MasteryCriteria = {
  minIndependent: 4,
  accuracy: 0.8,
  requireTransfer: true,
  retentionDays: 2,
  reviewIntervalDays: 21,
};

/** Builds a fresh application state from the seed curricula. */
export function createSeedState(): AppState {
  const subjects: Record<ID, Subject> = {};
  const nodes: Record<ID, CurriculumNode> = {};
  const order: ID[] = [];
  for (const spec of [apBiology, apCalculusBC, apStatistics]) {
    const built = buildCourse(spec);
    subjects[built.subject.id] = built.subject;
    Object.assign(nodes, built.nodes);
    order.push(built.subject.id);
  }

  const lessons = Object.fromEntries(seedLessons.map((l) => [l.id, l]));
  const questions = Object.fromEntries(seedQuestions.map((q) => [q.id, q]));

  // Attach question ids to the nodes they assess.
  for (const q of seedQuestions) {
    for (const nid of q.nodeIds) {
      const n = nodes[nid];
      if (n && !n.questionIds.includes(q.id)) n.questionIds.push(q.id);
    }
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    curriculum: { subjects, subjectOrder: order, nodes, drafts: [] },
    content: { lessons, questions },
    progressData: { progress: {}, attempts: [], activity: [] },
    notes: {
      goals: [
        {
          id: 'goal-seed-1',
          title: 'Reach "Mastered" on the definition of the derivative',
          kind: 'milestone',
          subjectId: 'calc',
          notes: 'Work through the lesson, the guided activities and an independent assessment; return after two days for the retention check.',
          done: false,
          createdAt: '2026-12-01T00:00:00.000Z',
        },
      ],
      notebook: [],
      library: [],
      bookmarks: [],
    },
    settings: { mastery: { ...DEFAULT_MASTERY }, learnerName: 'Beril' },
  };
}
