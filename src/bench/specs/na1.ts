import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Decimal digits carried by p significant bits. */
export const decimalDigits = (p: number) => R(p) * Math.log10(2);
/** Model total error h/2 + ε/h of a forward difference with M = 1 and ε = 10⁻⁶. */
export const fdTotal = (h: number) => h / 2 + 1e-6 / h;
/** Condition number of x ↦ x − 1. */
export const condMinusOne = (x: number) => Math.abs(x / (x - 1));
/** Relative error of a − b for a = 1 ± 0.001 and b ± 0.001. */
export const diffRelErr = (b: number) => 0.002 / (1 - b);
/** Bracket width after 12 halvings of a bracket of width W. */
export const bisectWidth = (w: number) => w / 4096;
/** |g′(√2)| for the relaxation g(x) = x − c(x² − 2). */
export const relaxRate = (c: number) => Math.abs(1 - 2 * Math.SQRT2 * c);
/** One Newton step for x² − 2 from x₀. */
export const newtonSqrt2 = (x: number) => (x + 2 / x) / 2;
/** Secant iterate x₂ for x² − 2 with x₀ = 1 and the given x₁. */
export const secantNext = (x1: number) => (x1 + 2) / (x1 + 1);
/** Decimal digits gained in 20 steps of a linear method with rate C. */
export const digitsGained = (c: number) => -20 * Math.log10(c);
/** p(3) for the interpolant through (0, 1), (1, 3), (2, y₂). */
export const lagrangeAt3 = (y2: number) => 3 * y2 - 8;
/** f[0, 1, 2, 3] for (0, 1), (1, 3), (2, 7), (3, y₃). */
export const thirdDivided = (y3: number) => (y3 - 13) / 6;
/** S(0.5) for the natural spline through (0, 0), (1, y₁), (2, 0). */
export const splineMid = (y1: number) => 0.6875 * y1;
/** Largest of N Chebyshev nodes. */
export const chebTop = (n: number) => Math.cos(Math.PI / (2 * R(n)));

/** Numerical Analysis benches, units 1–3. */
export const NA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'na-u1-1-1',
    title: 'Bits into Digits',
    intro: 'Each significant bit is worth log₁₀ 2 ≈ 0.301 decimal digits.',
    rounds: [
      dial({
        prompt: r`Slide the precision $p$ (bits) until the format carries about **15.95** decimal digits, as IEEE double precision does.`,
        label: 'p', range: [8, 64], step: 1, start: 24,
        value: decimalDigits, target: 15.95, tol: 0.1,
        readout: (p) => `${R(p)} bits ≈ ${decimalDigits(p).toFixed(3)} digits; ε = 2^(${1 - R(p)})`,
        reveal: (p) => `You chose p = ${R(p)}. Double precision has p = 53: 53 · log₁₀ 2 = 15.95 digits and machine epsilon 2^(−52) ≈ 2.2 × 10⁻¹⁶.`,
        why: 'p bits distinguish 2^p significands, i.e. p log₁₀ 2 decimal digits.',
      }),
      pick('Pick every true statement about IEEE double precision.', [
        ['0.1 is not stored exactly', true],
        ['Floating-point addition is commutative', true],
        ['Every integer up to 2^53 is stored exactly', true],
        ['The gap between neighbouring floats grows with their size', true],
        ['Floating-point addition is associative', false],
        ['Machine epsilon is the smallest positive double', false],
      ], 'Rounding makes (a + b) + c and a + (b + c) differ; epsilon is a relative spacing near 1.'),
    ],
  },
  {
    id: 'na-u1-1-2',
    title: 'The Best Step',
    intro: 'Truncation error falls with h while round-off grows like ε/h.',
    rounds: [
      dial({
        prompt: r`A forward difference has total error $E(h)=\frac h2+\frac{\varepsilon}{h}$ with noise $\varepsilon=10^{-6}$. Slide $h$ until the error is as small as it can be: **0.001414**.`,
        label: 'h', range: [0.0001, 0.01], step: 0.0001, start: 0.005,
        value: fdTotal, target: 0.001414, tol: 0.00005,
        readout: (h) => `E(h) = ${(1000 * fdTotal(h)).toFixed(4)} × 10⁻³`,
        reveal: (h) => `You chose h = ${h.toFixed(4)}. The minimum is at h* = √(2ε) ≈ 0.001414, where E = √(2ε) ≈ 0.001414.`,
        why: 'Setting E′(h) = ½ − ε/h² = 0 gives h* = √(2ε).',
      }),
      sort('Is the error mainly truncation or round-off?', ['Truncation', 'Round-off'], [
        ['Cutting a Taylor series after three terms', 0],
        ['Using a finite step h in a difference quotient', 0],
        ['Stopping an infinite series after N terms', 0],
        ['Storing 0.1 in binary', 1],
        ['Subtracting two nearly equal 16-digit numbers', 1],
        ['Rounding each product to 53 bits', 1],
      ], 'Truncation comes from the formula; round-off from finite precision.'),
    ],
  },
  {
    id: 'na-u1-1-3',
    title: 'Near the Cliff',
    intro: 'Subtracting 1 from a number close to 1 is an ill-conditioned problem.',
    rounds: [
      dial({
        prompt: r`The condition number of $f(x)=x-1$ is $\kappa=\left|\frac{x}{x-1}\right|$. Slide $x$ until $\kappa=$ **100**.`,
        label: 'x', range: [1.001, 1.2], step: 0.0001, start: 1.1,
        value: condMinusOne, target: 100, tol: 2,
        readout: (x) => `κ = ${condMinusOne(x).toFixed(2)}`,
        reveal: (x) => `You chose x = ${x.toFixed(4)}. κ = 100 when x = 100/99 ≈ 1.0101: two decimal digits are lost.`,
        why: 'κ = x f′(x)/f(x) = x/(x − 1).',
      }),
      sort('Is the problem well or ill conditioned (κ below or above 100)?', ['Well conditioned', 'Ill conditioned'], [
        ['Evaluating √x at x = 4', 0],
        ['Evaluating e^x at x = 1', 0],
        ['Evaluating sin x at x = 0.5', 0],
        ['Evaluating x − 1 at x = 1.0001', 1],
        ['Evaluating tan x at x = 1.57', 1],
        ['Solving the system with rows (1, 1) and (1, 1.0001)', 1],
      ], 'κ = |x f′/f| for functions and ‖A‖‖A⁻¹‖ for matrices.'),
    ],
  },
  {
    id: 'na-u1-1-4',
    title: 'A Dangerous Difference',
    intro: 'Absolute errors add in a difference, so small differences carry large relative errors.',
    rounds: [
      dial({
        prompt: r`$a=1\pm0.001$ and $b\pm0.001$. Slide $b$ until the relative error of $a-b$ is **10%**.`,
        label: 'b', range: [0.5, 0.995], step: 0.001, start: 0.9,
        value: diffRelErr, target: 0.1, tol: 0.003,
        readout: (b) => `δ(a − b)/(a − b) = ${(100 * diffRelErr(b)).toFixed(2)}%`,
        reveal: (b) => `You chose b = ${b.toFixed(3)}. 0.002/(1 − b) = 0.1 at b = 0.98: two 0.1% readings give a 10% difference.`,
        why: 'The absolute error 0.002 is divided by the small difference 1 − b.',
      }),
      match('Match each quantity with its first-order error.', [
        ['x + y (absolute)', 'δx + δy'],
        ['xy (relative)', 'δx/|x| + δy/|y|'],
        ['x³ (relative)', '3δx/|x|'],
        ['√x (relative)', 'δx/(2|x|)'],
        ['5x (absolute)', '5δx'],
      ], 'Absolute errors add in sums; relative errors add in products; powers multiply relative errors by the exponent.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'na-u2-2-1',
    title: 'Twelve Halvings',
    intro: 'Each bisection step halves the bracket.',
    rounds: [
      dial({
        prompt: r`Slide the starting bracket width $W$ until 12 bisection steps leave a bracket of width **0.001**.`,
        label: 'W', range: [1, 10], step: 0.001, start: 1,
        value: bisectWidth, target: 0.001, tol: 0.00001,
        readout: (w) => `W/2¹² = ${(1000 * bisectWidth(w)).toFixed(4)} × 10⁻³`,
        reveal: (w) => `You chose W = ${w.toFixed(3)}. 2¹² = 4096, so W = 4.096.`,
        why: 'After n steps the width is W/2ⁿ.',
      }),
      order('Put the steps of one bisection pass in order.', [
        'Check that f(a) and f(b) have opposite signs',
        'Compute the midpoint m = (a + b)/2',
        'Evaluate f(m)',
        'Keep the half-interval whose ends still have opposite signs',
        'Stop if the interval is shorter than the tolerance, otherwise repeat',
      ], 'The sign change is checked first and kept at every step.'),
    ],
  },
  {
    id: 'na-u2-2-2',
    title: 'Tuning a Fixed Point',
    intro: 'A relaxation g(x) = x − c(x² − 2) has fixed point √2; c decides the speed.',
    rounds: [
      dial({
        prompt: r`For $g(x)=x-c(x^2-2)$, slide $c$ until $|g'(\sqrt2)|=$ **0**, the fastest possible convergence.`,
        label: 'c', range: [0.01, 0.6], step: 0.001, start: 0.1,
        value: relaxRate, target: 0, tol: 0.01,
        readout: (c) => `|g′(√2)| = ${relaxRate(c).toFixed(4)}`,
        reveal: (c) => `You chose c = ${c.toFixed(3)}. g′(√2) = 1 − 2√2 c vanishes at c = 1/(2√2) ≈ 0.354: the slope Newton’s method would use.`,
        why: 'The error is multiplied by about g′(x*) each step.',
      }),
      sort('Does the iteration converge from starts near the fixed point?', ['Converges', 'Diverges'], [
        ['g(x) = cos x, near 0.739', 0],
        ['g(x) = 1 + 1/x, near 1.618', 0],
        ['g(x) = e^(−x), near 0.567', 0],
        ['g(x) = 2.5x(1 − x), near 0.6', 0],
        ['g(x) = x², near 1', 1],
        ['g(x) = 3.5x(1 − x), near 5/7', 1],
        ['g(x) = 2x − 1, near 1', 1],
      ], 'It converges when |g′(x*)| < 1.'),
    ],
  },
  {
    id: 'na-u2-2-3',
    title: 'Aiming the Tangent',
    intro: 'Newton’s step for x² − 2 is x ↦ (x + 2/x)/2.',
    rounds: [
      dial({
        prompt: r`Slide the start $x_0$ until one Newton step for $x^2-2$ lands on $x_1=$ **1.45**.`,
        label: 'x₀', range: [1.5, 3], step: 0.001, start: 2.5,
        value: newtonSqrt2, target: 1.45, tol: 0.002,
        readout: (x) => `x₁ = ${newtonSqrt2(x).toFixed(4)}`,
        reveal: (x) => `You chose x₀ = ${x.toFixed(3)}. x₀ + 2/x₀ = 2.9 gives x₀ = (2.9 + √0.41)/2 ≈ 1.770.`,
        why: 'x₁ = x₀ − (x₀² − 2)/(2x₀) = (x₀ + 2/x₀)/2.',
      }),
      pick('Pick every true statement about Newton’s method.', [
        ['Near a simple root the error is roughly squared each step', true],
        ['At a double root it converges only linearly', true],
        ['From x₀ = 0, Newton on x³ − 2x + 2 alternates between 0 and 1', true],
        ['Each step needs the derivative f′', true],
        ['It converges from every starting point', false],
        ['It keeps the root bracketed like bisection', false],
      ], 'Fast local convergence, no global guarantee.'),
    ],
  },
  {
    id: 'na-u2-2-4',
    title: 'Through Two Points',
    intro: 'The secant method follows the line through the last two iterates.',
    rounds: [
      dial({
        prompt: r`For $x^2-2$ with $x_0=1$, the secant step gives $x_2=\frac{x_1+2}{x_1+1}$. Slide $x_1$ until $x_2=$ **1.4**.`,
        label: 'x₁', range: [1.1, 3], step: 0.01, start: 3,
        value: secantNext, target: 1.4, tol: 0.002,
        readout: (x) => `x₂ = ${secantNext(x).toFixed(4)}`,
        reveal: (x) => `You chose x₁ = ${x.toFixed(2)}. (x₁ + 2)/(x₁ + 1) = 1.4 at x₁ = 1.5.`,
        why: 'x₂ = x₁ − (x₁² − 2)(x₁ − 1)/(x₁² − 1) simplifies to (x₁ + 2)/(x₁ + 1).',
      }),
      match('Match each method with its order of convergence at a simple root.', [
        ['Bisection', '1 (rate ½)'],
        ['Secant method', '(1 + √5)/2'],
        ['Newton’s method', '2'],
        ['Halley’s method', '3'],
      ], 'Orders measured from e_{k+1} ≈ C e_k^p.'),
    ],
  },
  {
    id: 'na-u2-2-5',
    title: 'Digits per Step',
    intro: 'A linear method with rate C gains log₁₀(1/C) digits per step.',
    rounds: [
      dial({
        prompt: r`Slide the linear rate $C$ until 20 steps gain **6** decimal digits.`,
        label: 'C', range: [0.1, 0.99], step: 0.001, start: 0.9,
        value: digitsGained, target: 6, tol: 0.1,
        readout: (c) => `digits gained = ${digitsGained(c).toFixed(3)}`,
        reveal: (c) => `You chose C = ${c.toFixed(3)}. C²⁰ = 10⁻⁶ gives C = 10^(−0.3) ≈ 0.501: bisection’s rate.`,
        why: 'Digits gained = −20 log₁₀ C.',
      }),
      sort('Classify each error sequence by its order.', ['Linear', 'Quadratic', 'Cubic'], [
        ['0.1, 0.01, 0.001, 0.0001', 0],
        ['0.5, 0.25, 0.125, 0.0625', 0],
        ['0.1, 0.01, 0.0001, 10^(−8)', 1],
        ['0.2, 0.04, 0.0016', 1],
        ['0.1, 0.001, 10^(−9)', 2],
        ['0.5, 0.125, 0.001953125', 2],
      ], 'p ≈ ln(e_{k+1}/e_k)/ln(e_k/e_{k−1}).'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'na-u3-3-1',
    title: 'One Value Moves the Curve',
    intro: 'Changing one data value changes the interpolant everywhere.',
    rounds: [
      dial({
        prompt: r`The parabola through $(0,1),(1,3),(2,y_2)$ has $p(3)=3y_2-8$. Slide $y_2$ until $p(3)=$ **16**.`,
        label: 'y₂', range: [4, 10], step: 0.01, start: 7,
        value: lagrangeAt3, target: 16, tol: 0.02,
        readout: (y) => `p(3) = ${lagrangeAt3(y).toFixed(3)}`,
        reveal: (y) => `You chose y₂ = ${y.toFixed(2)}. L₀(3) = 1, L₁(3) = −3, L₂(3) = 3, so p(3) = 1 − 9 + 3y₂ = 16 at y₂ = 8.`,
        why: 'Extrapolating to x = 3 triples any change in y₂.',
      }),
      pick('Pick every true statement about polynomial interpolation.', [
        ['Through n + 1 points with distinct x there is exactly one polynomial of degree ≤ n', true],
        ['The Vandermonde matrix is invertible when the nodes are distinct', true],
        ['The interpolation error is zero at the nodes', true],
        ['A cubic is reproduced exactly by interpolation at 4 or more nodes', true],
        ['Raising the degree on equispaced nodes always reduces the error', false],
        ['Two different cubics can pass through the same four points', false],
      ], 'Uniqueness holds; convergence as the degree grows does not.'),
    ],
  },
  {
    id: 'na-u3-3-2',
    title: 'A New Term',
    intro: 'A fourth data point adds one term to the Newton form.',
    rounds: [
      dial({
        prompt: r`Data $(0,1),(1,3),(2,7),(3,y_3)$. Slide $y_3$ until the new divided difference $f[0,1,2,3]=$ **0.5**.`,
        label: 'y₃', range: [10, 25], step: 0.1, start: 13,
        value: thirdDivided, target: 0.5, tol: 0.02,
        readout: (y) => `f[0,1,2,3] = ${thirdDivided(y).toFixed(4)}`,
        reveal: (y) => `You chose y₃ = ${y.toFixed(1)}. The old parabola gives 13 at x = 3, and f[0,1,2,3] = (y₃ − 13)/6 = 0.5 at y₃ = 16.`,
        why: 'The new coefficient measures how far the new point is from the old interpolant, divided by Π(3 − x_j) = 6.',
      }),
      match('For the data (0, 0), (1, 1), (2, 8), (3, 27) from x³, match each divided difference with its value.', [
        ['f[0, 1]', '1'],
        ['f[1, 2]', '7'],
        ['f[2, 3]', '19'],
        ['f[0, 1, 2]', '3'],
        ['f[1, 2, 3]', '6'],
      ], 'Divided differences are built column by column; the third one is 1, the leading coefficient.'),
    ],
  },
  {
    id: 'na-u3-3-3',
    title: 'Raising the Middle',
    intro: 'A natural spline through (0, 0), (1, y₁), (2, 0) scales with y₁.',
    rounds: [
      dial({
        prompt: r`The natural spline through $(0,0),(1,y_1),(2,0)$ has $S(0.5)=0.6875\,y_1$. Slide $y_1$ until $S(0.5)=$ **1.1**.`,
        label: 'y₁', range: [0.5, 3], step: 0.01, start: 1,
        value: splineMid, target: 1.1, tol: 0.01,
        readout: (y) => `S(0.5) = ${splineMid(y).toFixed(4)}`,
        reveal: (y) => `You chose y₁ = ${y.toFixed(2)}. M₁ = −3y₁, and S(x) = y₁(1.5x − 0.5x³), so S(0.5) = 1.1 at y₁ = 1.6.`,
        why: 'The spline is linear in the data: doubling y₁ doubles S.',
      }),
      pick('Pick every property of a natural cubic spline.', [
        ['It passes through every data point', true],
        ['Its first derivative is continuous', true],
        ['Its second derivative is continuous', true],
        ['Its second derivative is zero at both ends', true],
        ['Its third derivative is continuous', false],
        ['It is a single cubic over the whole range', false],
      ], 'Piecewise cubic, C², with S″ = 0 at the ends.'),
    ],
  },
  {
    id: 'na-u3-3-4',
    title: 'Crowding the Ends',
    intro: 'Chebyshev nodes cos((2k + 1)π/2N) crowd towards ±1.',
    rounds: [
      dial({
        prompt: r`Slide the number of Chebyshev nodes $N$ until the largest one, $\cos\frac{\pi}{2N}$, is **0.99**.`,
        label: 'N', range: [2, 30], step: 1, start: 3,
        value: chebTop, target: 0.99, tol: 0.002,
        readout: (n) => `largest node = ${chebTop(n).toFixed(5)}`,
        reveal: (n) => `You chose N = ${R(n)}. cos(π/22) = 0.9898 for N = 11, the closest to 0.99.`,
        why: 'As N grows the nodes cluster ever closer to the ends.',
      }),
      sort('Runge function 1/(1 + 25x²) and others on [−1, 1]: does the maximum error grow or shrink from degree 10 to 20?', ['Error grows', 'Error shrinks'], [
        ['Runge function, equispaced nodes', 0],
        ['1/(1 + 16x²), equispaced nodes', 0],
        ['Runge function, Chebyshev nodes', 1],
        ['sin x, equispaced nodes', 1],
        ['e^x, Chebyshev nodes', 1],
        ['1/(1 + 16x²), Chebyshev nodes', 1],
      ], 'Equispaced nodes fail for functions with poles near the interval; Chebyshev nodes converge for any function analytic on it.'),
    ],
  },
];
