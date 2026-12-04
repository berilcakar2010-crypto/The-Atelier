import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Error sinh(h)/h − 1 of the central difference for e^x at 0. */
export const centralErr = (h: number) => Math.sinh(h) / h - 1;
/** The rule w f(−1) + (2 − 2w) f(0) + w f(1) applied to x² on [−1, 1]. */
export const ruleOnSquare = (w: number) => 2 * w;
/** The rule f(−a) + f(a) applied to x² on [−1, 1]. */
export const gaussOnSquare = (a: number) => 2 * a * a;
/** (k T₂ − T₁)/(k − 1) for ∫₀¹ x², with T₁ = 0.5 and T₂ = 0.375. */
export const richardsonK = (k: number) => (0.375 * k - 0.5) / (k - 1);
/** LU cost 2n³/3 in units of 10⁹ flops. */
export const luGflops = (n: number) => (2 * R(n) ** 3) / 3 / 1e9;
/** Gauss–Seidel spectral radius for [[d, 1], [1, d]]. */
export const gsRadius = (d: number) => 1 / (d * d);
/** Inverse-iteration rate for eigenvalues 1 and 3 with shift σ in (1, 2). */
export const invRate = (s: number) => Math.abs(1 - s) / Math.abs(3 - s);
/** Euler’s estimate of e with N steps. */
export const eulerE = (n: number) => (1 + 1 / R(n)) ** R(n);
/** One RK4 step’s error e^h − R(h) on y′ = y, × 10⁴. */
export const rk4StepErr = (h: number) => 1e4 * (Math.exp(h) - (1 + h + (h * h) / 2 + h ** 3 / 6 + h ** 4 / 24));
/** Explicit Euler amplification factor for y′ = −50y. */
export const eulerFactor = (h: number) => 1 - 50 * h;
/** Euler–Heun error estimate on y′ = y from y = 1. */
export const eulerHeunEst = (h: number) => (h * h) / 2;
/** Gradient-descent rate on ½(x² + 10y²) with step α. */
export const gdRate = (a: number) => Math.max(Math.abs(1 - a), Math.abs(1 - 10 * a));
/** Newton step for minimising x − ln x. */
export const newtonLog = (x: number) => 2 * x - x * x;
/** f = ½(x² + 10y²) after a step α along −∇f from (1, 1). */
export const lineF = (a: number) => 0.5 * ((1 - a) ** 2 + 10 * (1 - 10 * a) ** 2);
/** Gradient-descent iterations to reduce the error by 10⁻⁶ at condition number κ. */
export const gdIters = (k: number) => Math.log(1e6) / Math.log((k + 1) / (k - 1));

/** Numerical Analysis benches, units 4–7. */
export const NA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'na-u4-4-1',
    title: 'A Symmetric Stencil',
    intro: 'The central difference of e^x at 0 has error close to h²/6.',
    rounds: [
      dial({
        prompt: r`Slide $h$ until the central difference $\frac{e^h-e^{-h}}{2h}$ errs by **10⁻⁴**.`,
        label: 'h', range: [0.001, 0.1], step: 0.0001, start: 0.05,
        value: centralErr, target: 1e-4, tol: 2e-6,
        readout: (h) => `error = ${(1e4 * centralErr(h)).toFixed(4)} × 10⁻⁴`,
        reveal: (h) => `You chose h = ${h.toFixed(4)}. sinh(h)/h − 1 ≈ h²/6 = 10⁻⁴ gives h ≈ √0.0006 ≈ 0.0245.`,
        why: 'The central difference error is h²f‴/6 + O(h⁴).',
      }),
      match('When h is halved, what happens to each formula’s error?', [
        ['Forward difference for f′', 'It halves'],
        ['Central difference for f′', 'It falls 4-fold'],
        ['Five-point central formula for f′', 'It falls 16-fold'],
        ['Second difference for f″ applied to a cubic', 'It stays zero'],
      ], 'Orders 1, 2 and 4, and exactness for cubics.'),
    ],
  },
  {
    id: 'na-u4-4-2',
    title: 'Simpson’s Weights',
    intro: 'Choose the end weights so a three-point rule integrates parabolas exactly.',
    rounds: [
      dial({
        prompt: r`The rule $\int_{-1}^1f\approx w f(-1)+(2-2w)f(0)+w f(1)$ is exact for constants. Slide $w$ until it gives $\int_{-1}^1x^2=$ **2/3**.`,
        label: 'w', range: [0, 1], step: 0.001, start: 0.5,
        value: ruleOnSquare, target: 2 / 3, tol: 0.005,
        readout: (w) => `rule on x² = ${ruleOnSquare(w).toFixed(4)}`,
        reveal: (w) => `You chose w = ${w.toFixed(3)}. 2w = 2/3 gives w = 1/3 and a centre weight 4/3: Simpson’s 1, 4, 1 times h/3.`,
        why: 'With w = ½ (trapezoidal end weights) the rule gives 1, not 2/3.',
      }),
      pick('For which integrands on [−1, 1] is Simpson’s rule with one pair of subintervals exact?', [
        ['1', true],
        ['x', true],
        ['x²', true],
        ['x³', true],
        ['x⁴', false],
        ['e^x', false],
      ], 'Degree of exactness 3.'),
    ],
  },
  {
    id: 'na-u4-4-3',
    title: 'Placing Two Nodes',
    intro: 'Two symmetric nodes with weight 1 each are exact for odd powers automatically.',
    rounds: [
      dial({
        prompt: r`The rule $f(-a)+f(a)$ is exact for $1$, $x$ and $x^3$. Slide $a$ until it integrates $x^2$ exactly: **2/3**.`,
        label: 'a', range: [0.1, 1], step: 0.001, start: 0.8,
        value: gaussOnSquare, target: 2 / 3, tol: 0.005,
        readout: (a) => `rule on x² = ${gaussOnSquare(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(3)}. 2a² = 2/3 gives a = 1/√3 ≈ 0.577: the two-point Gauss rule, exact up to degree 3.`,
        why: 'Symmetry handles odd powers; the node position handles x².',
      }),
      match('Match each Gauss–Legendre rule with the highest degree it integrates exactly.', [
        ['1 point (midpoint)', '1'],
        ['2 points', '3'],
        ['3 points', '5'],
        ['4 points', '7'],
      ], 'n points: degree 2n − 1.'),
    ],
  },
  {
    id: 'na-u4-4-4',
    title: 'The Right Weight',
    intro: 'Richardson extrapolation weights the finer value by 2^p.',
    rounds: [
      dial({
        prompt: r`For $\int_0^1x^2$, $T_1=0.5$ and $T_2=0.375$. Slide $k$ in $\frac{kT_2-T_1}{k-1}$ until the result is exact, **1/3**.`,
        label: 'k', range: [1.5, 8], step: 0.01, start: 2,
        value: richardsonK, target: 1 / 3, tol: 0.001,
        readout: (k) => `extrapolated = ${richardsonK(k).toFixed(5)}`,
        reveal: (k) => `You chose k = ${k.toFixed(2)}. k = 4 = 2² matches the trapezoidal rule’s h² error.`,
        why: 'k = 2^p cancels an error term C h^p.',
      }),
      pick('Pick every true statement about Richardson extrapolation.', [
        ['It needs the order p of the leading error term', true],
        ['It combines approximations at two step sizes', true],
        ['Applied once to trapezoidal values it gives Simpson’s rule', true],
        ['It fails to help if the error does not expand in powers of h', true],
        ['It reduces round-off error', false],
        ['It needs the exact answer', false],
      ], 'It cancels a known form of truncation error.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'na-u5-5-1',
    title: 'A Billion Flops',
    intro: 'LU factorisation costs about 2n³/3 flops.',
    rounds: [
      dial({
        prompt: r`Slide the matrix size $n$ until its LU factorisation costs **10⁹** flops.`,
        label: 'n', range: [100, 2000], step: 1, start: 500,
        value: luGflops, target: 1, tol: 0.005,
        readout: (n) => `2n³/3 = ${luGflops(n).toFixed(4)} × 10⁹`,
        reveal: (n) => `You chose n = ${R(n)}. n = (1.5 × 10⁹)^(1/3) ≈ 1145.`,
        why: 'Doubling n multiplies the cost by 8.',
      }),
      pick('Pick every true statement about Gaussian elimination.', [
        ['Partial pivoting keeps every multiplier at most 1 in size', true],
        ['Without row swaps, the matrix with rows (0, 1) and (1, 1) cannot be factored', true],
        ['Once A = LU is known, a new right-hand side costs about 2n² flops', true],
        ['The determinant is the product of the pivots (up to the sign of the row swaps)', true],
        ['Pivoting changes the solution x', false],
        ['Every invertible matrix has an LU factorisation without pivoting', false],
      ], 'Pivoting reorders equations; it does not change x.'),
    ],
  },
  {
    id: 'na-u5-5-2',
    title: 'Diagonal Weight',
    intro: 'A heavier diagonal makes Gauss–Seidel converge faster.',
    rounds: [
      dial({
        prompt: r`For $\begin{pmatrix}d&1\\1&d\end{pmatrix}$, Gauss–Seidel has spectral radius $1/d^2$. Slide $d$ until it is **0.1**.`,
        label: 'd', range: [1.5, 6], step: 0.01, start: 2,
        value: gsRadius, target: 0.1, tol: 0.002,
        readout: (d) => `ρ(G) = ${gsRadius(d).toFixed(4)}`,
        reveal: (d) => `You chose d = ${d.toFixed(2)}. 1/d² = 0.1 at d = √10 ≈ 3.16: one digit per step.`,
        why: 'Jacobi’s radius is 1/d, and Gauss–Seidel’s is its square here.',
      }),
      sort('Does the Jacobi iteration converge for this matrix?', ['Converges', 'Does not converge'], [
        ['Rows (4, 1), (1, 3)', 0],
        ['Rows (2, 1), (1, 2)', 0],
        ['Rows (5, 2, 1), (1, 4, 1), (2, 1, 6)', 0],
        ['Rows (1, 2), (2, 1)', 1],
        ['Rows (1, 3), (1, 1)', 1],
        ['Rows (2, 3), (3, 2)', 1],
      ], 'Jacobi converges exactly when the spectral radius of −D⁻¹(L + U) is below 1.'),
    ],
  },
  {
    id: 'na-u5-5-3',
    title: 'Choosing a Shift',
    intro: 'Inverse iteration converges to the eigenvalue nearest the shift.',
    rounds: [
      dial({
        prompt: r`A matrix has eigenvalues 1 and 3. Slide the shift $\sigma$ until inverse iteration towards 1 converges at rate $\frac{|1-\sigma|}{|3-\sigma|}=$ **0.1**.`,
        label: 'σ', range: [1, 1.9], step: 0.001, start: 1.5,
        value: invRate, target: 0.1, tol: 0.002,
        readout: (s) => `rate = ${invRate(s).toFixed(4)}`,
        reveal: (s) => `You chose σ = ${s.toFixed(3)}. (σ − 1)/(3 − σ) = 0.1 at σ = 1.3/1.1 ≈ 1.182.`,
        why: 'The closer σ is to the target eigenvalue, the faster the convergence.',
      }),
      match('Match each matrix with its dominant eigenvalue (largest in absolute value).', [
        ['Rows (2, 1), (1, 2)', '3'],
        ['Rows (4, 1), (2, 3)', '5'],
        ['Rows (3, 0), (0, −4)', '−4'],
        ['Rows (6, 0), (0, 2)', '6'],
        ['Rows (1, 2), (3, 4)', '(5 + √33)/2'],
      ], 'Power iteration converges to these eigenvalues.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'na-u6-6-1',
    title: 'Euler’s Road to e',
    intro: 'Euler on y′ = y with N steps to t = 1 gives (1 + 1/N)^N.',
    rounds: [
      dial({
        prompt: r`Slide the number of Euler steps $N$ until the estimate of $y(1)=e$ reaches **2.7**.`,
        label: 'N', range: [1, 200], step: 1, start: 10,
        value: eulerE, target: 2.7, tol: 0.002,
        readout: (n) => `(1 + 1/N)^N = ${eulerE(n).toFixed(5)}`,
        reveal: (n) => `You chose N = ${R(n)}. About 74 steps are needed for 2.7, still 0.018 below e: first-order convergence is slow.`,
        why: 'The error is about e/(2N): halving h halves it.',
      }),
      pick('Pick every true statement about Euler’s method.', [
        ['Its global error is O(h)', true],
        ['Its local error per step is O(h²)', true],
        ['For y′ = −10y it is unstable when h > 0.2', true],
        ['It evaluates f once per step', true],
        ['It is exact for y′ = y', false],
        ['Halving h quarters the global error', false],
      ], 'First order, with a stability limit h ≤ 2/|λ|.'),
    ],
  },
  {
    id: 'na-u6-6-2',
    title: 'One Big Step',
    intro: 'One RK4 step on y′ = y multiplies by the Taylor polynomial of e^h.',
    rounds: [
      dial({
        prompt: r`Slide the step $h$ until a single RK4 step on $y'=y$ from $y=1$ errs by **10⁻⁴**.`,
        label: 'h', range: [0.05, 1], step: 0.001, start: 0.8,
        value: rk4StepErr, target: 1, tol: 0.05,
        readout: (h) => `error = ${rk4StepErr(h).toFixed(4)} × 10⁻⁴`,
        reveal: (h) => `You chose h = ${h.toFixed(3)}. The local error is about h⁵/120; it equals 10⁻⁴ at h ≈ 0.407.`,
        why: 'RK4 matches e^h through h⁴, so the step error is O(h⁵).',
      }),
      match('Match each method with its order.', [
        ['Euler’s method', '1'],
        ['Heun’s method', '2'],
        ['Kutta’s third-order method', '3'],
        ['Classical RK4', '4'],
      ], 'Orders measured from the error at a fixed time as h halves.'),
    ],
  },
  {
    id: 'na-u6-6-3',
    title: 'On the Edge of Stability',
    intro: 'Explicit Euler multiplies the fast component of y′ = −50y by 1 − 50h.',
    rounds: [
      dial({
        prompt: r`Slide $h$ until explicit Euler’s factor $1-50h$ on $y'=-50y$ is **−0.8**: still stable, but flipping sign each step.`,
        label: 'h', range: [0.001, 0.06], step: 0.0002, start: 0.01,
        value: eulerFactor, target: -0.8, tol: 0.02,
        readout: (h) => `1 − 50h = ${eulerFactor(h).toFixed(3)}`,
        reveal: (h) => `You chose h = ${h.toFixed(4)}. 1 − 50h = −0.8 at h = 0.036; beyond h = 0.04 the factor passes −1 and the method blows up.`,
        why: 'Stability needs |1 − 50h| ≤ 1, i.e. h ≤ 0.04.',
      }),
      sort('For y′ = −50y, is the method stable at this step?', ['Stable', 'Unstable'], [
        ['Explicit Euler, h = 0.01', 0],
        ['Implicit Euler, h = 0.5', 0],
        ['RK4, h = 0.05', 0],
        ['Trapezoidal rule, h = 1', 0],
        ['Explicit Euler, h = 0.05', 1],
        ['RK4, h = 0.06', 1],
      ], 'Check |R(hλ)| ≤ 1 for each method’s stability function.'),
    ],
  },
  {
    id: 'na-u6-6-4',
    title: 'Hitting the Tolerance',
    intro: 'Euler and Heun differ by about h²/2 on y′ = y.',
    rounds: [
      dial({
        prompt: r`Slide $h$ until the Euler–Heun error estimate on $y'=y$ from $y=1$ equals the tolerance **0.01**.`,
        label: 'h', range: [0.01, 0.5], step: 0.001, start: 0.5,
        value: eulerHeunEst, target: 0.01, tol: 0.0005,
        readout: (h) => `estimate = ${eulerHeunEst(h).toFixed(5)}`,
        reveal: (h) => `You chose h = ${h.toFixed(3)}. h²/2 = 0.01 at h = √0.02 ≈ 0.141, which the controller formula 0.5(0.01/0.125)^(1/2) predicts.`,
        why: 'The estimate scales like h², so h_new = h(τ/err)^(1/2).',
      }),
      order('Put one step of an adaptive solver in order.', [
        'Take a step with two methods of different order',
        'Estimate the local error from their difference',
        'Compare the estimate with the tolerance',
        'Accept the step or reject it',
        'Choose the next h from h(τ/err)^(1/(p+1))',
      ], 'Rejected steps are retried with the new, smaller h.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'na-u7-7-1',
    title: 'The Best Fixed Step',
    intro: 'On ½(x² + 10y²) the error components shrink by |1 − α| and |1 − 10α|.',
    rounds: [
      dial({
        prompt: r`Slide the step $\alpha$ until gradient descent on $\tfrac12(x^2+10y^2)$ has its best rate, **9/11 ≈ 0.818**.`,
        label: 'α', range: [0.01, 0.25], step: 0.001, start: 0.05,
        value: gdRate, target: 9 / 11, tol: 0.01,
        readout: (a) => `rate = ${gdRate(a).toFixed(4)}`,
        reveal: (a) => `You chose α = ${a.toFixed(3)}. The rate max(|1 − α|, |1 − 10α|) is smallest at α = 2/11 ≈ 0.182, where both equal 9/11.`,
        why: 'A smaller α slows the flat direction; a larger one makes the steep direction oscillate.',
      }),
      pick('Pick every true statement about gradient descent on a quadratic ½xᵀAx.', [
        ['It converges for every α between 0 and 2/λ_max', true],
        ['A larger condition number means slower convergence', true],
        ['The negative gradient is the direction of steepest descent', true],
        ['Each step needs only the gradient', true],
        ['With a well-chosen fixed α it converges in one step for any A', false],
        ['It converges for α = 1 whatever A is', false],
      ], 'Rate (κ − 1)/(κ + 1) at best; one step only when κ = 1.'),
    ],
  },
  {
    id: 'na-u7-7-2',
    title: 'Squaring the Error',
    intro: 'Newton’s method for x − ln x obeys 1 − x_{k+1} = (1 − x_k)².',
    rounds: [
      dial({
        prompt: r`Newton’s step for minimising $x-\ln x$ is $x\mapsto2x-x^2$. Slide $x_0$ until $x_1=$ **0.96**.`,
        label: 'x₀', range: [0.3, 0.98], step: 0.001, start: 0.5,
        value: newtonLog, target: 0.96, tol: 0.001,
        readout: (x) => `x₁ = ${newtonLog(x).toFixed(4)}`,
        reveal: (x) => `You chose x₀ = ${x.toFixed(3)}. (1 − x₀)² = 0.04 gives x₀ = 0.8: an error of 0.2 becomes 0.04.`,
        why: 'The error is squared each step.',
      }),
      sort('Which method has each property?', ['Gradient descent', 'Newton’s method'], [
        ['Uses only first derivatives', 0],
        ['Its rate depends on the condition number', 0],
        ['Is cheap per step for millions of variables', 0],
        ['Needs the Hessian', 1],
        ['Minimises any positive definite quadratic in one step', 1],
        ['Converges quadratically near a minimiser', 1],
      ], 'Newton buys speed and scale-invariance with second derivatives.'),
    ],
  },
  {
    id: 'na-u7-7-3',
    title: 'How Far to Go',
    intro: 'Along −∇f, f first falls and then rises again.',
    rounds: [
      dial({
        prompt: r`From $(1,1)$ on $f=\tfrac12(x^2+10y^2)$, slide the step $\alpha$ along $-\nabla f$ until $f$ is as small as possible: **0.4046**.`,
        label: 'α', range: [0, 0.25], step: 0.001, start: 0.2,
        value: lineF, target: 0.4046, tol: 0.002,
        readout: (a) => `f = ${lineF(a).toFixed(4)}`,
        reveal: (a) => `You chose α = ${a.toFixed(3)}. The exact line search gives α = gᵀg/gᵀAg = 101/1001 ≈ 0.1009 and f = 0.4046.`,
        why: 'Along −g, f(α) is a parabola with minimum at gᵀg/gᵀAg.',
      }),
      order('Put the steps of a backtracking line search in order.', [
        'Start with a trial step α = 1',
        'Compute the trial point x + αp',
        'Test the sufficient-decrease (Armijo) condition',
        'If it fails, halve α and test again',
        'Accept α and take the step',
      ], 'Newton’s full step is tried first, so it is kept near the minimiser.'),
    ],
  },
  {
    id: 'na-u7-7-4',
    title: 'A Hundred Iterations',
    intro: 'Gradient descent needs about (κ/2) ln(1/ε) iterations on a quadratic.',
    rounds: [
      dial({
        prompt: r`Slide the condition number $\kappa$ until gradient descent with the best fixed step needs **100** iterations to cut the error by $10^{-6}$.`,
        label: 'κ', range: [2, 60], step: 0.01, start: 50,
        value: gdIters, target: 100, tol: 1,
        readout: (k) => `iterations = ${gdIters(k).toFixed(2)}`,
        reveal: (k) => `You chose κ = ${k.toFixed(2)}. ln 10⁶ / ln((κ + 1)/(κ − 1)) = 100 at κ ≈ 14.5.`,
        why: 'The count grows about linearly in κ.',
      }),
      match('Match each algorithm with its typical convergence near a minimiser.', [
        ['Gradient descent, strongly convex f', 'Linear'],
        ['Newton’s method, positive definite Hessian', 'Quadratic'],
        ['BFGS quasi-Newton', 'Superlinear'],
        ['Gradient descent on x⁴ near 0', 'Sublinear'],
      ], 'Rates from slowest to fastest: sublinear, linear, superlinear, quadratic.'),
    ],
  },
];
