/**
 * Mastery engine. A topic's state is DERIVED from evidence (attempts and study
 * events), never stored, so it is always consistent with the record and the
 * learner can see exactly which criterion is missing.
 */
import type {
  AppState,
  Attempt,
  CurriculumNode,
  ID,
  MasteryCriteria,
  MasteryState,
  NodeProgress,
  Question,
} from '../domain/types';

const DAY = 86_400_000;
const INDEPENDENT_MODES = new Set(['independent', 'cumulative', 'oral']);

export interface Criterion {
  label: string;
  met: boolean;
  detail: string;
}

export interface MasteryReport {
  state: MasteryState;
  overridden: boolean;
  criteria: Criterion[];
  /** 0..1 accuracy on latest independent attempt per question, or null. */
  accuracy: number | null;
  independentCount: number;
  lastActivity?: string;
  summary: string;
}

export type AttemptIndex = Map<ID, Attempt[]>;

export function indexAttempts(attempts: Attempt[]): AttemptIndex {
  const m: AttemptIndex = new Map();
  for (const a of attempts) {
    const list = m.get(a.nodeId);
    if (list) list.push(a);
    else m.set(a.nodeId, [a]);
  }
  return m;
}

function latestPerQuestion(attempts: Attempt[]): Attempt[] {
  const m = new Map<ID, Attempt>();
  for (const a of attempts) {
    const prev = m.get(a.questionId);
    if (!prev || prev.at < a.at) m.set(a.questionId, a);
  }
  return [...m.values()];
}

export function evaluateMastery(
  node: CurriculumNode,
  progress: NodeProgress | undefined,
  attempts: Attempt[],
  questions: Record<ID, Question>,
  criteria: MasteryCriteria,
  hasLesson: boolean,
  now = Date.now(),
): MasteryReport {
  const indep = attempts.filter((a) => INDEPENDENT_MODES.has(a.mode));
  const latest = latestPerQuestion(indep);
  const available = node.questionIds.filter((q) => questions[q]).length;
  const need = Math.max(1, Math.min(criteria.minIndependent, available));
  const correctLatest = latest.filter((a) => a.correct).length;
  const accuracy = latest.length ? correctLatest / latest.length : null;

  const transferQs = node.questionIds.filter((q) => {
    const s = questions[q]?.skill;
    return s === 'transfer' || s === 'interpretation';
  });
  const transferMet =
    !criteria.requireTransfer ||
    transferQs.length === 0 ||
    latest.some((a) => a.correct && transferQs.includes(a.questionId));

  const firstIndep = indep.length ? indep.reduce((m, a) => (a.at < m ? a.at : m), indep[0].at) : undefined;
  const retentionMet =
    !!firstIndep &&
    indep.some((a) => a.correct && new Date(a.at).getTime() - new Date(firstIndep).getTime() >= criteria.retentionDays * DAY);
  const lastCorrect = indep.filter((a) => a.correct).reduce<string | undefined>((m, a) => (!m || a.at > m ? a.at : m), undefined);
  const stale = !!lastCorrect && now - new Date(lastCorrect).getTime() > criteria.reviewIntervalDays * DAY;

  const theoryMet = !hasLesson || !!progress?.lessonCompletedAt || !!progress?.theoryOpenedAt;

  const list: Criterion[] = [
    {
      label: 'Studied the theory',
      met: theoryMet,
      detail: hasLesson
        ? progress?.lessonCompletedAt
          ? 'Lesson marked as read.'
          : progress?.theoryOpenedAt
            ? 'Lesson opened (mark it as read when finished).'
            : 'Open the lesson in the Study Room.'
        : 'No written lesson for this topic yet; not required.',
    },
    {
      label: `Answered at least ${need} question${need === 1 ? '' : 's'} independently`,
      met: available > 0 && latest.length >= need,
      detail:
        available === 0
          ? 'This topic has no assessment items yet. Add questions, or record a manual override with a note.'
          : `${latest.length} of ${available} available questions attempted without hints.`,
    },
    {
      label: `Accuracy of at least ${Math.round(criteria.accuracy * 100)}% on latest attempts`,
      met: accuracy !== null && accuracy >= criteria.accuracy,
      detail: accuracy === null ? 'No independent attempts yet.' : `Current accuracy ${Math.round(accuracy * 100)}% (${correctLatest}/${latest.length}).`,
    },
    {
      label: 'Transfer: solved an interpretation or unfamiliar-context question',
      met: transferMet,
      detail: !criteria.requireTransfer
        ? 'Disabled in Settings.'
        : transferQs.length === 0
          ? 'No transfer items for this topic; not required.'
          : transferMet
            ? 'Done.'
            : 'Answer a transfer/interpretation question correctly.',
    },
    {
      label: `Retention: correct again at least ${criteria.retentionDays} day${criteria.retentionDays === 1 ? '' : 's'} later`,
      met: retentionMet,
      detail: retentionMet
        ? 'Demonstrated after a delay.'
        : firstIndep
          ? `Come back after ${new Date(new Date(firstIndep).getTime() + criteria.retentionDays * DAY).toLocaleDateString()} and answer correctly again.`
          : 'Starts with your first independent attempt.',
    },
  ];

  const competence = list[0].met && list[1].met && list[2].met && list[3].met;
  let state: MasteryState;
  if (competence && retentionMet && !stale) state = 'mastered';
  else if (competence) state = 'under-review';
  else if (attempts.length > 0 || (progress?.guidedCompleted.length ?? 0) > 0) state = 'practicing';
  else if (progress?.lessonCompletedAt) state = 'learning';
  else if (progress?.theoryOpenedAt || progress?.exploredAt) state = 'exploring';
  else state = 'not-started';

  if (competence && retentionMet && stale) {
    list.push({
      label: `Reviewed within ${criteria.reviewIntervalDays} days`,
      met: false,
      detail: 'Last correct answer is older than the review interval: answer a question again to restore mastery.',
    });
  }

  let overridden = false;
  if (progress?.override) {
    state = progress.override.state;
    overridden = true;
  }

  const summary = overridden
    ? `Manually set: ${progress!.override!.note || 'no note'}`
    : state === 'mastered'
      ? 'All mastery criteria met.'
      : state === 'under-review'
        ? stale
          ? 'Mastery has lapsed; a review is due.'
          : 'Competence shown; waiting for the delayed retention check.'
        : `${list.filter((c) => !c.met).length} criteria still open.`;

  const lastActivity = [progress?.lastStudiedAt, ...attempts.map((a) => a.at)].filter(Boolean).sort().pop();

  return { state, overridden, criteria: list, accuracy, independentCount: latest.length, lastActivity, summary };
}

/** Convenience: evaluate every node of the state at once. */
export function evaluateAll(state: AppState, index?: AttemptIndex): Map<ID, MasteryReport> {
  const idx = index ?? indexAttempts(state.progressData.attempts);
  const out = new Map<ID, MasteryReport>();
  for (const n of Object.values(state.curriculum.nodes)) {
    out.set(
      n.id,
      evaluateMastery(
        n,
        state.progressData.progress[n.id],
        idx.get(n.id) ?? [],
        state.content.questions,
        state.settings.mastery,
        !!(n.lessonId && state.content.lessons[n.lessonId]),
      ),
    );
  }
  return out;
}

/** A prerequisite counts as satisfied when it is practised, mastered, waived or marked complete. */
export function isSatisfied(report: MasteryReport | undefined, progress: NodeProgress | undefined): boolean {
  if (progress?.prerequisiteWaived || progress?.markedComplete) return true;
  return !!report && (report.state === 'mastered' || report.state === 'under-review');
}
