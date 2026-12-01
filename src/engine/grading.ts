/** Deterministic grading. No AI: explanations are self-assessed against a rubric. */
import type { AnswerCheck, Question } from '../domain/types';

export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/\s+/g, '').replace(',', '.').replace('−', '-');
  if (!s) return null;
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const pctm = s.match(/^(-?\d+(?:\.\d+)?)%$/);
  if (pctm) return Number(pctm[1]) / 100;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function checkNumeric(input: string, value: number, tolerance: number): boolean {
  const x = parseNumber(input);
  if (x === null) return false;
  const tol = Math.max(tolerance, Math.abs(value) * 1e-9, 1e-12);
  return Math.abs(x - value) <= tol + 1e-12;
}

export function checkAnswer(check: AnswerCheck, response: string): boolean {
  return check.kind === 'choice' ? response === check.correctId : checkNumeric(response, check.value, check.tolerance);
}

export interface GradeResult {
  correct: boolean;
  score: number;
  selfAssessed: boolean;
}

export function gradeObjective(q: Question, response: string): GradeResult {
  if (q.type === 'mcq') {
    const ok = response === q.correctOptionId;
    return { correct: ok, score: ok ? 1 : 0, selfAssessed: false };
  }
  if (q.type === 'numeric') {
    const ok = checkNumeric(response, q.answer ?? NaN, q.tolerance ?? 0);
    return { correct: ok, score: ok ? 1 : 0, selfAssessed: false };
  }
  throw new Error('Explanation questions are graded with gradeExplanation.');
}

/** Score an explanation from the rubric points the learner ticked. */
export function gradeExplanation(q: Question, ticked: boolean[]): GradeResult {
  const total = q.rubric?.length ?? 0;
  const got = ticked.filter(Boolean).length;
  const score = total ? got / total : 0;
  return { correct: score >= 0.75, score, selfAssessed: true };
}

/** Which key terms appear in the text (case-insensitive, prefix match for stems like "saturat"). */
export function keyTermCoverage(q: Question, text: string): { term: string; found: boolean }[] {
  const t = text.toLowerCase();
  return (q.keyTerms ?? []).map((term) => ({ term, found: t.includes(term.toLowerCase()) }));
}
