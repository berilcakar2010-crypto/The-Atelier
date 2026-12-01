import type { AppState, CurriculumNode, ID, MasteryCriteria, Subject } from '../../domain/types';
import { buildCourse } from '../build';
import { apBiology } from './apBiology';
import { apCalculusBC } from './apCalculusBC';
import { apStatistics } from './apStatistics';
import { seedLessons } from './lessons';
import { seedQuestions } from './questions';
import { SIM_LINKS } from './links';
import { noteLessons, noteQuestions } from './notes';

export const SCHEMA_VERSION = 1;
/** Bump whenever built-in lessons, questions or links are added. */
export const CONTENT_PACK = 3;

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

  const allLessons = [...seedLessons, ...noteLessons];
  const allQuestions = [...seedQuestions, ...noteQuestions];
  const lessons = Object.fromEntries(allLessons.map((l) => [l.id, l]));
  const questions = Object.fromEntries(allQuestions.map((q) => [q.id, q]));

  // Attach question ids to the nodes they assess.
  for (const q of allQuestions) {
    for (const nid of q.nodeIds) {
      const n = nodes[nid];
      if (n && !n.questionIds.includes(q.id)) n.questionIds.push(q.id);
    }
  }

  for (const [nid, sims] of Object.entries(SIM_LINKS)) {
    const n = nodes[nid];
    if (n) n.simulationIds = [...new Set([...n.simulationIds, ...sims])];
  }
  for (const l of allLessons) {
    const n = nodes[l.nodeId];
    if (n && !n.lessonId) {
      n.lessonId = l.id;
      if (n.provenance === 'scope-reference') n.provenance = 'authored';
    }
  }

  return {
    schemaVersion: SCHEMA_VERSION,
    curriculum: { subjects, subjectOrder: order, nodes, drafts: [] },
    content: { lessons, questions, pack: CONTENT_PACK },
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

/**
 * Merges built-in content added since the learner's data was saved: new
 * lessons, questions and simulation links. Never overwrites anything that
 * already exists, so the learner's own edits are kept.
 */
export function applySeedPack(state: AppState, seed: AppState = createSeedState()): { lessons: number; questions: number } {
  let lessons = 0;
  let questions = 0;
  const nodes = state.curriculum.nodes;
  for (const l of Object.values(seed.content.lessons)) {
    const n = nodes[l.nodeId];
    if (!n || state.content.lessons[l.id]) continue;
    if (n.lessonId && state.content.lessons[n.lessonId]) continue;
    state.content.lessons[l.id] = l;
    n.lessonId = l.id;
    lessons++;
  }
  for (const q of Object.values(seed.content.questions)) {
    if (state.content.questions[q.id]) continue;
    const targets = q.nodeIds.filter((id) => nodes[id]);
    if (!targets.length) continue;
    state.content.questions[q.id] = q;
    for (const id of targets) if (!nodes[id].questionIds.includes(q.id)) nodes[id].questionIds.push(q.id);
    questions++;
  }
  for (const sn of Object.values(seed.curriculum.nodes)) {
    const n = nodes[sn.id];
    if (!n) continue;
    for (const sim of sn.simulationIds) if (!n.simulationIds.includes(sim)) n.simulationIds.push(sim);
  }
  state.content.pack = CONTENT_PACK;
  return { lessons, questions };
}
