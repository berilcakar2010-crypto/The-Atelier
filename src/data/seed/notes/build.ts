/**
 * Compact authoring format for topic study notes.
 *
 * Each `NoteSpec` becomes a full `Lesson` (core idea, key terms, formulas,
 * worked example, common mistake, extension, a short guided check) plus a
 * few assessment questions. Provenance is always "authored": written for
 * The Atelier and checked, but not reviewed by an independent expert.
 */
import type {
  GuidedStep,
  Lesson,
  LessonBlock,
  Question,
  Reference,
  Skill,
} from "../../../domain/types";

export interface CheckSpec {
  p: string;
  hint: string;
  /** Numeric answer… */
  num?: number;
  tol?: number;
  /** …or multiple choice, with the index of the correct option. */
  choices?: string[];
  correct?: number;
  why: string;
}

export interface QSpec {
  stem: string;
  skill?: Skill;
  d?: 1 | 2 | 3;
  /** Options as [text, why]. */
  opts?: [string, string][];
  correct?: number;
  num?: number;
  tol?: number;
  unit?: string;
  sol: string;
  concept: string;
  mis?: string;
}

export interface NoteSpec {
  id: string;
  title: string;
  core: string;
  terms?: [string, string][];
  math?: [string, string?][];
  example?: { title: string; q: string; a: string };
  pitfall?: [string, string];
  extension?: [string, string];
  connect?: [string, string[]];
  checks?: CheckSpec[];
  qs?: QSpec[];
  refs?: Reference[];
}

const D = "2026-12-01T00:00:00.000Z";
const LETTERS = ["a", "b", "c", "d", "e"];

export function buildNotes(
  specs: NoteSpec[],
  defaultRefs: Reference[],
): { lessons: Lesson[]; questions: Question[] } {
  const lessons: Lesson[] = [];
  const questions: Question[] = [];
  for (const s of specs) {
    const blocks: LessonBlock[] = [
      { type: "heading", text: "Core idea" },
      { type: "text", md: s.core },
    ];
    if (s.terms?.length) {
      blocks.push({ type: "heading", text: "Key terms" });
      for (const [term, md] of s.terms)
        blocks.push({ type: "definition", term, md });
    }
    for (const [tex, caption] of s.math ?? [])
      blocks.push({ type: "math", tex, caption });
    if (s.example)
      blocks.push({
        type: "example",
        title: s.example.title,
        md: s.example.q,
        solution: s.example.a,
      });
    if (s.pitfall)
      blocks.push({
        type: "misconception",
        claim: s.pitfall[0],
        md: s.pitfall[1],
      });
    if (s.extension)
      blocks.push({
        type: "advanced",
        title: s.extension[0],
        md: s.extension[1],
      });
    if (s.connect)
      blocks.push({
        type: "connection",
        md: s.connect[0],
        nodeIds: s.connect[1],
      });

    const steps: GuidedStep[] = (s.checks ?? []).map((c) => ({
      prompt: c.p,
      hint: c.hint,
      explanation: c.why,
      check:
        c.choices !== undefined
          ? (() => {
              const order = shuffleOrder(c.choices.length, s.id + c.p);
              return {
                kind: "choice" as const,
                correctId: LETTERS[order.indexOf(c.correct ?? 0)],
                options: order.map((k, i) => ({
                  id: LETTERS[i],
                  text: c.choices![k],
                })),
              };
            })()
          : { kind: "numeric", value: c.num ?? 0, tolerance: c.tol ?? 0.001 },
    }));

    lessons.push({
      id: `lesson-${s.id}`,
      nodeId: s.id,
      title: s.title,
      blocks,
      guided: steps.length
        ? [
            {
              id: `g-${s.id}`,
              title: "Quick check",
              intro: "Work through these before the independent questions.",
              steps,
            },
          ]
        : [],
      references: s.refs ?? defaultRefs,
      provenance: "authored",
      updatedAt: D,
    });

    (s.qs ?? []).forEach((q, i) =>
      questions.push(buildQuestion(s.id, `q-${s.id}-${i + 1}`, q)),
    );
  }
  return { lessons, questions };
}

/** Extra questions for topics whose note already exists, keyed by node id. Ids are `q-<node>-m<i>`. */
export function buildExtraQuestions(
  byNode: Record<string, QSpec[]>,
): Question[] {
  return Object.entries(byNode).flatMap(([nodeId, qs]) =>
    qs.map((q, i) => buildQuestion(nodeId, `q-${nodeId}-m${i + 1}`, q)),
  );
}

function buildQuestion(nodeId: string, id: string, q: QSpec): Question {
  const base = {
    id,
    nodeIds: [nodeId],
    skill: q.skill ?? "concept",
    difficulty: q.d ?? 2,
    stem: q.stem,
    solution: q.sol,
    concept: q.concept,
    misconception: q.mis,
    provenance: "authored" as const,
  };
  if (q.opts) {
    // Authors list the correct option first; a fixed per-question shuffle spreads answers across positions.
    const order = shuffleOrder(q.opts.length, base.id);
    const opts = order.map((k) => q.opts![k]);
    const correctPos = order.indexOf(q.correct ?? 0);
    return {
      ...base,
      type: "mcq",
      options: opts.map(([text, why], k) => ({ id: LETTERS[k], text, why })),
      correctOptionId: LETTERS[correctPos],
    };
  }
  return {
    ...base,
    type: "numeric",
    answer: q.num ?? 0,
    tolerance: q.tol ?? 0,
    unit: q.unit,
  };
}

/** Deterministic permutation of 0..n-1 derived from a string. */
export function shuffleOrder(n: number, key: string): number[] {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++)
    h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const j = (h >>> 0) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}
