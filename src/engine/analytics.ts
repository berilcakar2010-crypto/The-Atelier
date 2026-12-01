import type { AppState, Attempt, ID, MasteryState, Question } from '../domain/types';
import { dayKey } from '../lib/format';
import { isStudyNode, subjectNodesInOrder } from './curriculum';
import type { MasteryReport } from './mastery';

export function subjectCounts(state: AppState, reports: Map<ID, MasteryReport>, subjectId: ID) {
  const topics = subjectNodesInOrder(state.curriculum, subjectId).filter((n) => isStudyNode(n));
  const counts: Partial<Record<MasteryState, number>> = {};
  for (const t of topics) {
    const s = reports.get(t.id)?.state ?? 'not-started';
    counts[s] = (counts[s] ?? 0) + 1;
  }
  const active = topics.length - (counts['not-started'] ?? 0);
  // Weighted progress: mastered 1, under review 0.8, practicing 0.5, learning 0.3, exploring 0.1.
  const w: Record<MasteryState, number> = { mastered: 1, 'under-review': 0.8, practicing: 0.5, learning: 0.3, exploring: 0.1, 'not-started': 0 };
  const progress = topics.length ? topics.reduce((s, t) => s + w[reports.get(t.id)?.state ?? 'not-started'], 0) / topics.length : 0;
  return { total: topics.length, counts, active, progress };
}

export function activityByDay(state: AppState, days: number): { day: string; count: number }[] {
  const map = new Map<string, number>();
  for (const e of state.progressData.activity) map.set(dayKey(e.at), (map.get(dayKey(e.at)) ?? 0) + 1);
  for (const a of state.progressData.attempts) map.set(dayKey(a.at), (map.get(dayKey(a.at)) ?? 0) + 1);
  const out: { day: string; count: number }[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const k = dayKey(d);
    out.push({ day: k, count: map.get(k) ?? 0 });
  }
  return out;
}

export function accuracyBySkill(attempts: Attempt[], questions: Record<ID, Question>) {
  const acc: Record<string, { n: number; c: number }> = {};
  for (const a of attempts) {
    const s = questions[a.questionId]?.skill ?? 'unknown';
    acc[s] ??= { n: 0, c: 0 };
    acc[s].n++;
    acc[s].c += a.score;
  }
  return acc;
}

/** Questions answered wrongly more than once, and concepts with the lowest accuracy. */
export function recurringMistakes(attempts: Attempt[], questions: Record<ID, Question>) {
  const wrong = new Map<ID, number>();
  for (const a of attempts) if (!a.correct) wrong.set(a.questionId, (wrong.get(a.questionId) ?? 0) + 1);
  const repeated = [...wrong.entries()].filter(([, n]) => n >= 2).map(([id, n]) => ({ q: questions[id], n })).filter((x) => x.q);

  const byConcept = new Map<string, { n: number; c: number }>();
  for (const a of attempts) {
    const c = questions[a.questionId]?.concept;
    if (!c) continue;
    const e = byConcept.get(c) ?? { n: 0, c: 0 };
    e.n++;
    e.c += a.score;
    byConcept.set(c, e);
  }
  const weakConcepts = [...byConcept.entries()]
    .map(([concept, v]) => ({ concept, n: v.n, accuracy: v.c / v.n }))
    .filter((x) => x.accuracy < 0.75)
    .sort((a, b) => a.accuracy - b.accuracy);
  return { repeated, weakConcepts };
}
