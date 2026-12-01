/** Function library shared by the calculus laboratories. Derivatives and antiderivatives are exact. */
export interface CalcFn {
  id: string;
  tex: string;
  f: (x: number) => number;
  df: (x: number) => number;
  F: (x: number) => number; // an antiderivative
  domain: [number, number];
  yRange: [number, number];
}

export const CALC_FUNCTIONS: CalcFn[] = [
  { id: 'x2', tex: 'x^2', f: (x) => x * x, df: (x) => 2 * x, F: (x) => x ** 3 / 3, domain: [-3, 3], yRange: [-2, 9] },
  { id: 'cubic', tex: 'x^3-3x', f: (x) => x ** 3 - 3 * x, df: (x) => 3 * x * x - 3, F: (x) => x ** 4 / 4 - 1.5 * x * x, domain: [-2.5, 2.5], yRange: [-6, 6] },
  { id: 'sin', tex: '\\sin x', f: Math.sin, df: Math.cos, F: (x) => -Math.cos(x), domain: [-1, 7], yRange: [-1.6, 1.6] },
  { id: 'exp', tex: 'e^{x/2}', f: (x) => Math.exp(x / 2), df: (x) => Math.exp(x / 2) / 2, F: (x) => 2 * Math.exp(x / 2), domain: [-2, 4], yRange: [-0.5, 8] },
  { id: 'quad', tex: '4-x^2', f: (x) => 4 - x * x, df: (x) => -2 * x, F: (x) => 4 * x - x ** 3 / 3, domain: [-2.5, 2.5], yRange: [-2.5, 4.5] },
  { id: 'sqrt', tex: '\\sqrt{x}', f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), df: (x) => (x > 0 ? 0.5 / Math.sqrt(x) : NaN), F: (x) => (2 / 3) * x ** 1.5, domain: [0, 6], yRange: [-0.5, 2.8] },
];
