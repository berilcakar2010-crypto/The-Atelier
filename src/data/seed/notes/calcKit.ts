/**
 * Helpers for the extra Calculus questions. Numeric answers are computed in
 * code (closed forms, Simpson's rule, Euler steps, partial sums), so the
 * stored answer is always the value of the expression the stem describes.
 */
import type { Skill } from '../../../domain/types';
import type { QSpec } from './build';

type O = [string, string];

/** Composite Simpson's rule (n even). */
export function simpson(f: (x: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** Central-difference derivative. */
export const deriv = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

/** Root by bisection on [a, b] (f(a), f(b) of opposite sign). */
export function bisect(f: (x: number) => number, a: number, b: number): number {
  let lo = a;
  let hi = b;
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === Math.sign(f(lo))) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** Euler's method: n steps of size h from (x0, y0). */
export function euler(f: (x: number, y: number) => number, x0: number, y0: number, h: number, n: number): number {
  let x = x0;
  let y = y0;
  for (let i = 0; i < n; i++) {
    y += h * f(x, y);
    x += h;
  }
  return y;
}

export const sum = (f: (n: number) => number, from: number, to: number) => {
  let s = 0;
  for (let k = from; k <= to; k++) s += f(k);
  return s;
};

const round = (v: number, dp: number) => Math.round(v * 10 ** dp) / 10 ** dp;

/**
 * Numeric item. Whole-number answers must be exact; any other answer is asked
 * to `dp` decimal places and accepts the correctly rounded value (fractions
 * such as 3/4 are also accepted by the grader).
 */
export function num(stem: string, ans: number, sol: string, concept: string, dp = 3, skill: Skill = 'application'): QSpec {
  const whole = Math.abs(ans - Math.round(ans)) < 1e-9;
  return {
    skill,
    d: 2,
    stem: whole ? stem : `${stem} Give your answer to ${dp} decimal places.`,
    num: whole ? Math.round(ans) : ans,
    tol: whole ? 0 : 0.5 * 10 ** -dp + 1e-9,
    sol: whole ? sol : `${sol} (≈ ${round(ans, dp)})`,
    concept,
  };
}

/** Multiple choice; the first option is correct. */
export const mcq = (skill: Skill, stem: string, opts: O[], sol: string, concept: string, d: 1 | 2 | 3 = 2): QSpec => ({ skill, stem, opts, sol, concept, d });
