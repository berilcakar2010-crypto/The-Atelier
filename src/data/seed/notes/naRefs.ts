import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Sources for every Numerical Analysis topic. Section numbers and titles are
 * those listed on the books’ contents pages:
 * - Autar Kaw, Numerical Methods with Applications, LibreTexts edition
 *   (CC BY-NC-SA 4.0), chapters 1–8;
 * - T. A. Driscoll and R. J. Braun, Fundamentals of Numerical Computation
 *   (free to read online; no open licence is stated on its home page);
 * - P.-O. Persson, M. Franco and R. Sweeney Blanco, Programming for
 *   Mathematical Applications, section 17.1 (free to read online; the page
 *   states copyright only).
 * Kaw’s LibreTexts edition lists no chapter on optimisation and no sections
 * on fixed-point or secant iteration, iterative linear solvers, eigenvalues,
 * stiffness or adaptive steps, so those topics cite the other two books.
 * The report is docs/verification/numerical-analysis.md.
 */

const KAW = 'https://math.libretexts.org/Workbench/Numerical_Methods_with_Applications_(Kaw)';
const FNC = 'https://tobydriscoll.net/book/fnc/';
const PMA = 'https://persson.berkeley.edu/Programming_for_Mathematical_Applications/content/Optimization/Gradient_Based_Optimization.html';

type Row = { kaw?: [string, number, string[]]; fnc?: string[]; pma?: string[]; note?: string };

const MAP: Record<string, Row> = {
  'na-u1-1-1': { kaw: ['Introduction', 1, ['1.05 Floating-Point Binary Representation of Numbers']], fnc: ['1.1 Floating point numbers'] },
  'na-u1-1-2': { kaw: ['Introduction', 1, ['1.02 Quantifying Errors', '1.03 Sources of Error']] },
  'na-u1-1-3': { fnc: ['1.2 Problems and conditioning', '1.3 Stability of algorithms', '2.8 Conditioning of linear systems'] },
  'na-u1-1-4': { kaw: ['Introduction', 1, ['1.02 Quantifying Errors', '1.07 The Taylor Theorem Revisited']] },
  'na-u2-2-1': { kaw: ['Nonlinear Equations', 3, ['3.03 Bisection Methods for Solving a Nonlinear Equation']] },
  'na-u2-2-2': { fnc: ['4.1 The rootfinding problem', '4.2 Fixed point iteration'] },
  'na-u2-2-3': { kaw: ['Nonlinear Equations', 3, ['3.04 Newton-Raphson Method for Solving a Nonlinear Equation']], fnc: ['4.3 Newton’s method in one variable'] },
  'na-u2-2-4': { fnc: ['4.4 Interpolation-based methods'] },
  'na-u2-2-5': { fnc: ['4.2 Fixed point iteration', '4.3 Newton’s method in one variable', '4.4 Interpolation-based methods'] },
  'na-u3-3-1': { kaw: ['Interpolation', 5, ['5.02 Direct Method of Interpolation', '5.06 Extrapolation is a Bad Idea']], fnc: ['9.1 Polynomial interpolation'] },
  'na-u3-3-2': { fnc: ['9.1 Polynomial interpolation', '9.2 The barycentric formula'] },
  'na-u3-3-3': { kaw: ['Interpolation', 5, ['5.05 Spline Method of Interpolation']], fnc: ['5.3 Cubic splines'] },
  'na-u3-3-4': { fnc: ['9.3 Stability of polynomial interpolation'] },
  'na-u4-4-1': { kaw: ['Differentiation', 2, ['2.02 Numerical Differentiation of Continuous Functions', '2.03 Numerical Differentiation of Functions at Discrete Data Points']], fnc: ['5.4 Finite differences', '5.5 Convergence of finite differences'] },
  'na-u4-4-2': { kaw: ['Integration', 7, ['7.02 Trapezoidal Rule of Integration', '7.06 Integrating Functions Given as Discrete Data Points']], fnc: ['5.6 Numerical integration'] },
  'na-u4-4-3': { kaw: ['Integration', 7, ['7.05 Gauss Quadrature Rule of Integration']] },
  'na-u4-4-4': { kaw: ['Integration', 7, ['7.02 Trapezoidal Rule of Integration']], fnc: ['5.6 Numerical integration'], note: 'Neither contents page names Richardson extrapolation or Romberg integration; the sections cited cover the trapezoidal rule that the topic extrapolates.' },
  'na-u5-5-1': { kaw: ['Simultaneous Linear Equations', 4, ['4.06 Gaussian Elimination Method for Solving Simultaneous Linear Equations', '4.07 LU Decomposition for Solving Simultaneous Linear Equations']], fnc: ['2.4 LU factorization', '2.6 Row pivoting'] },
  'na-u5-5-2': { fnc: ['8.1 Sparsity and structure', '8.6 MINRES and conjugate gradients', '8.8 Preconditioning'], note: 'Neither contents page names the Jacobi or Gauss–Seidel iterations; the sections cited cover iterative methods for sparse systems.' },
  'na-u5-5-3': { fnc: ['7.2 Eigenvalue decomposition', '8.2 Power iteration', '8.3 Inverse iteration'] },
  'na-u6-6-1': { kaw: ['Ordinary Differential Equations', 8, ['8.02 Euler’s Method for Solving Ordinary Differential Equations']], fnc: ['6.2 Euler’s method'] },
  'na-u6-6-2': { kaw: ['Ordinary Differential Equations', 8, ['8.03 Runge-Kutta 2nd-Order Method for Solving Ordinary Differential Equations']], fnc: ['6.4 Runge-Kutta methods'] },
  'na-u6-6-3': { fnc: ['11.3 Absolute stability', '11.4 Stiffness'] },
  'na-u6-6-4': { fnc: ['6.5 Adaptive Runge-Kutta'] },
  'na-u7-7-1': { pma: ['17.1.1 Gradient Descent (Fixed Step Size)'] },
  'na-u7-7-2': { pma: ['17.1.2 Newton’s Method'], fnc: ['4.6 Quasi-Newton methods'] },
  'na-u7-7-3': { pma: ['17.1.1.2 Line Search Methods'], note: 'The cited page grows the step by doubling; the Armijo backtracking rule taught here is not on that page.' },
  'na-u7-7-4': { pma: ['17.1.1 Gradient Descent (Fixed Step Size)', '17.1.2 Newton’s Method'], fnc: ['4.6 Quasi-Newton methods'] },
};

const q = (xs: string[]) => xs.map((s) => `“${s}”`).join(', ');

export function naTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const out: Reference[] = [];
  if (row.kaw) {
    const [chapter, n, sections] = row.kaw;
    out.push({ id: `ref-kaw-${id}`, title: `Numerical Methods with Applications: chapter “${chapter}” (${n}), sections ${q(sections)}`, author: 'Autar Kaw (CC BY-NC-SA 4.0)', url: KAW });
  }
  if (row.fnc) out.push({ id: `ref-fnc-${id}`, title: `Fundamentals of Numerical Computation: sections ${q(row.fnc)}`, author: 'T. A. Driscoll and R. J. Braun', url: FNC });
  if (row.pma) out.push({ id: `ref-pma-${id}`, title: `Programming for Mathematical Applications: sections ${q(row.pma)}`, author: 'P.-O. Persson, M. Franco and R. Sweeney Blanco', url: PMA });
  if (row.note) out[0] = { ...out[0], note: row.note };
  return out;
}

/** Attaches the sources to each spec. */
export const withNaRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? naTopicRefs(s.id) }));
