/**
 * Lesson enrichment: completes existing built-in lessons to the full standard
 * (key terms, worked example, common mistake, going deeper, a step-by-step
 * guided activity) and adds questions, without rewriting what is there.
 *
 * Only the parts a lesson is missing are added. Enriched lessons carry a newer
 * `updatedAt`, so `applySeedPack` can replace unedited built-in copies in saved
 * data while leaving lessons the learner has edited alone.
 */
import type { GuidedStep, Lesson, LessonBlock } from '../../../domain/types';
import { buildExtraQuestions, shuffleOrder, type QSpec } from '../notes/build';

export const ENRICHED_AT = '2026-12-02T00:00:00.000Z';
/** Timestamps carried by built-in lessons before enrichment. A saved lesson with one of these was never edited. */
export const BUILTIN_STAMPS = new Set(['2026-12-01T00:00:00.000Z']);

/** A guided step: [prompt, hint, answer, explanation]. A string[] answer is multiple choice with the correct option first. */
export type Step = [string, string, number | string[], string];

export interface Enrichment {
  /** Extra explanation, shown under "Going deeper" right after the core idea. */
  deeper?: string;
  terms?: [string, string][];
  /** [title, question, solution] */
  ex?: [string, string, string];
  /** [false claim, correction] */
  pf?: [string, string];
  /** [title, text] for an extension / advanced block. */
  x?: [string, string];
  /** Step-by-step guided activity (2–4 steps). */
  steps?: Step[];
  /** Extra assessment questions (aim: one application, one transfer or interpretation). */
  qs?: QSpec[];
}

const LETTERS = ['a', 'b', 'c', 'd', 'e'];

function toStep(nodeId: string, [p, hint, ans, why]: Step): GuidedStep {
  if (Array.isArray(ans)) {
    const order = shuffleOrder(ans.length, nodeId + p);
    return { prompt: p, hint, explanation: why, check: { kind: 'choice', correctId: LETTERS[order.indexOf(0)], options: order.map((k, i) => ({ id: LETTERS[i], text: ans[k] })) } };
  }
  const tol = Math.max(1e-6, Math.abs(ans) * 0.01);
  return { prompt: p, hint, explanation: why, check: { kind: 'numeric', value: ans, tolerance: tol } };
}

export function enrichLesson(lesson: Lesson, e: Enrichment): Lesson {
  const blocks: LessonBlock[] = [...lesson.blocks];
  const has = (t: LessonBlock['type']) => blocks.some((b) => b.type === t);
  // Everything new goes before any "connection" block, which closes a lesson.
  const tailAt = () => {
    const i = blocks.findIndex((b) => b.type === 'connection');
    return i < 0 ? blocks.length : i;
  };
  const add = (...bs: LessonBlock[]) => blocks.splice(tailAt(), 0, ...bs);

  if (e.deeper) {
    // Right after the first text block (the core idea).
    const coreAt = blocks.findIndex((b) => b.type === 'text');
    blocks.splice(coreAt < 0 ? 0 : coreAt + 1, 0, { type: 'heading', text: 'Going deeper' }, { type: 'text', md: e.deeper });
  }
  if (e.terms?.length && !has('definition')) add({ type: 'heading', text: 'Key terms' }, ...e.terms.map(([term, md]) => ({ type: 'definition' as const, term, md })));
  if (e.ex && !has('example')) add({ type: 'example', title: e.ex[0], md: e.ex[1], solution: e.ex[2] });
  if (e.pf && !has('misconception')) add({ type: 'misconception', claim: e.pf[0], md: e.pf[1] });
  if (e.x && !has('advanced')) add({ type: 'advanced', title: e.x[0], md: e.x[1] });

  const guided = [...lesson.guided];
  if (e.steps?.length) guided.push({ id: `g2-${lesson.nodeId}`, title: 'Step by step', intro: 'A worked path through the idea: one step at a time, with a hint if you need it.', steps: e.steps.map((s) => toStep(lesson.nodeId, s)) });

  return { ...lesson, blocks, guided, updatedAt: ENRICHED_AT };
}

export function applyEnrichment(lessons: Lesson[], all: Record<string, Enrichment>): Lesson[] {
  return lessons.map((l) => (all[l.nodeId] ? enrichLesson(l, all[l.nodeId]) : l));
}

export function enrichmentQuestions(all: Record<string, Enrichment>) {
  const byNode: Record<string, QSpec[]> = {};
  for (const [id, e] of Object.entries(all)) if (e.qs?.length) byNode[id] = e.qs;
  return buildExtraQuestions(byNode, 'e');
}
