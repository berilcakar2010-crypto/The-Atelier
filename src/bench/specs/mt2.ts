import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** ∫ (a·1_[0,2] + 1_[1,4]) dx = 2a + 3. */
export const simpleIntegral = (a: number) => 2 * a + 3;
/** ∫₀¹ min(n, x^(−1/2)) dx = 2 − 1/n. */
export const truncIntegral = (n: number) => 2 - 1 / n;
/** ∫₀¹ n²x e^(−nx) dx = 1 − (1 + n)e^(−n). */
export const escapeIntegral = (n: number) => 1 - (1 + n) * Math.exp(-n);
/** Area under y = xᵃ on [0, 1]. */
export const powerArea = (a: number) => 1 / (a + 1);
/** ∫∫ over [ε, 1]² of |x² − y²|/(x² + y²)², with ε = 10^(−k). */
export const absFubini = (k: number) => {
  const e = 10 ** -k;
  return Math.log(1 / e) - Math.atan(1 / e) + Math.atan(e);
};
/** ‖x‖ₚ on [0, 1] = (p + 1)^(−1/p). */
export const powerNorm = (p: number) => (p + 1) ** (-1 / p);
/** ‖x^(−0.4)‖ₚᵖ on (0, 1) = 1/(1 − 0.4p), for p < 2.5. */
export const singularNorm = (p: number) => 1 / (1 - 0.4 * p);

/** Measure Theory benches, units 4–6. */
export const MT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'mt-u4-4-1',
    title: 'Integrating a Simple Function',
    intro: 'The integral of a simple function is the sum of value times measure.',
    rounds: [
      dial({
        prompt: r`Slide the height $a$ until $\int\big(a\,\mathbf 1_{[0,2]}+\mathbf 1_{[1,4]}\big)\,dx$ is **10**.`,
        label: 'a', range: [0, 6], step: 0.1, start: 1,
        value: simpleIntegral, target: 10, tol: 0.1,
        readout: (a) => `∫ = 2a + 3 = ${simpleIntegral(a).toFixed(2)}`,
        reveal: (a) => `You chose ${a.toFixed(1)}. a = 3.5 gives 2 × 3.5 + 1 × 3 = 10.`,
        why: r`$\int\sum c_k\mathbf 1_{A_k}=\sum c_k|A_k|$, even when the sets overlap.`,
      }),
      match('Match each integral with its value.', [
        [r`$\int_{[0,1]}\mathbf 1_{\mathbb Q}\,d\lambda$`, '0'],
        [r`$\int x^2\,d\delta_3$`, '9'],
        [r`$\int n\,d\#$ on $\{1,2,3,4\}$`, '10'],
        [r`$\int_0^1x\,d\lambda$`, '1/2'],
      ], 'A null set; evaluate at 3; add the values; the ordinary integral.'),
    ],
  },
  {
    id: 'mt-u4-4-2',
    title: 'Filling in a Singularity',
    intro: 'Monotone convergence: truncations increase to the improper integral.',
    rounds: [
      dial({
        prompt: r`Slide the cap $n$ until $\int_0^1\min(n,x^{-1/2})\,dx$ is **1.95**.`,
        label: 'n', range: [1, 40], step: 1, start: 2,
        value: truncIntegral, target: 1.95, tol: 0.004,
        readout: (n) => `∫ min(n, x^(−1/2)) = 2 − 1/n = ${truncIntegral(n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. n = 20 gives 1.95; the truncations increase to ∫ x^(−1/2) = 2.`,
        why: r`The cap applies on $[0,\frac1{n^2}]$: $\frac1n+2(1-\frac1n)=2-\frac1n$.`,
      }),
      order('Put the proof of the monotone convergence theorem in order.', [
        'Note that ∫fₙ increases and is at most ∫f, so lim ∫fₙ ≤ ∫f',
        'Fix a simple function φ ≤ f and a number t in (0, 1)',
        'Let Eₙ = {fₙ ≥ tφ}; the sets Eₙ increase to the whole space',
        'Then ∫fₙ ≥ t∫ over Eₙ of φ, which tends to t∫φ by continuity from below',
        'Let t → 1 and take the supremum over φ to get lim ∫fₙ ≥ ∫f',
      ], 'An easy upper bound, then a lower bound through simple functions and continuity of measure.'),
    ],
  },
  {
    id: 'mt-u4-4-3',
    title: 'Mass that Piles Up',
    intro: 'Without a dominating function, integrals can ignore the pointwise limit.',
    rounds: [
      dial({
        prompt: r`$f_n=n^2xe^{-nx}\to0$ at every point of $[0,1]$. Slide $n$ until $\int_0^1f_n$ is **0.9927**.`,
        label: 'n', range: [1, 12], step: 1, start: 2,
        value: escapeIntegral, target: 1 - 8 * Math.exp(-7), tol: 0.003,
        readout: (n) => `∫₀¹ n²x e^(−nx) dx = 1 − (1 + n)e^(−n) = ${escapeIntegral(n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. n = 7 gives 1 − 8e⁻⁷ ≈ 0.9927. The integrals tend to 1, not to ∫0 = 0.`,
        why: 'The supremum of the fₙ is of order 1/x near 0, which is not integrable, so DCT does not apply.',
      }),
      sort('Does an integrable dominating function exist?', ['Dominated', 'Not dominated'], [
        [r`$x^n$ on $[0,1]$`, 0], [r`$\frac{\sin nx}n$ on $[0,1]$`, 0], [r`$(1-\frac xn)^n\mathbf 1_{[0,n]}$ on $[0,\infty)$`, 0],
        [r`$n\mathbf 1_{(0,1/n)}$ on $[0,1]$`, 1], [r`$\mathbf 1_{[n,n+1]}$ on $\mathbb R$`, 1], [r`$n^2xe^{-nx}$ on $[0,1]$`, 1],
      ], r`The first three are bounded by $1$, $1$ and $e^{-x}$. The others keep integral about 1 while concentrating at 0 or running to infinity.`),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'mt-u5-5-1',
    title: 'Area by Slices',
    intro: 'Product measure integrates the lengths of slices.',
    rounds: [
      dial({
        prompt: r`Slide the exponent $a$ until the area under $y=x^a$ on $[0,1]$ is **0.25**.`,
        label: 'a', range: [0, 6], step: 0.05, start: 0.5,
        value: powerArea, target: 0.25, tol: 0.01,
        readout: (a) => `area = ∫₀¹ xᵃ dx = 1/(a + 1) = ${powerArea(a).toFixed(4)}`,
        reveal: (a) => `You chose ${a.toFixed(2)}. a = 3 gives 1/4.`,
        why: r`The vertical slice at $x$ has length $x^a$.`,
      }),
      match('Match each subset of the plane with its product measure.', [
        [r`$[0,2]\times[0,3]$`, '6'],
        [r`The diagonal $\{(x,x):0\le x\le1\}$`, '0'],
        [r`$\{0\le y\le x\le1\}$`, '1/2'],
        ['The unit disc', 'π'],
      ], 'Multiply side lengths; slices of the diagonal are points; integrate x; integrate 2√(1 − x²).'),
    ],
  },
  {
    id: 'mt-u5-5-2',
    title: 'When the Order Matters',
    intro: 'Fubini needs ∫∫|f| < ∞, and for (x² − y²)/(x² + y²)² it fails.',
    rounds: [
      dial({
        prompt: r`On $[\varepsilon,1]^2$ with $\varepsilon=10^{-k}$, $\iint\big|\frac{x^2-y^2}{(x^2+y^2)^2}\big|=\ln\frac1\varepsilon-\arctan\frac1\varepsilon+\arctan\varepsilon$. Slide $k$ until it reaches **5**.`,
        label: 'k', range: [0.5, 5], step: 0.01, start: 0.5,
        value: absFubini, target: 5, tol: 0.1,
        readout: (k) => `ε = ${(10 ** -k).toExponential(2)},  ∫∫|f| = ${absFubini(k).toFixed(3)}`,
        reveal: (k) => `You chose ${k.toFixed(2)}. Near k ≈ 2.86 (ε ≈ 0.0014) the integral passes 5, and it keeps growing like ln(1/ε): f is not integrable on (0, 1]².`,
        why: 'Without absolute integrability the two iterated integrals can disagree: here they are π/4 and −π/4.',
      }),
      order('Put the computation of the Gaussian integral I = ∫ e^(−x²) dx in order.', [
        'Write I² = ∫∫ e^(−(x² + y²)) dx dy, using Tonelli for the positive integrand',
        'Change to polar coordinates, with dx dy = r dr dθ',
        'Compute ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ = 2π × 1/2 = π',
        'Take the positive square root: I = √π',
      ], 'Square, swap to polar, integrate, take the root.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'mt-u6-6-1',
    title: 'Norms Approaching the Maximum',
    intro: 'As p grows, the Lᵖ norm approaches the essential supremum.',
    rounds: [
      dial({
        prompt: r`On $[0,1]$, $\|x\|_p=(p+1)^{-1/p}$. Slide $p$ until it is **0.7**.`,
        label: 'p', range: [1, 10], step: 0.05, start: 1,
        value: powerNorm, target: 0.7, tol: 0.005,
        readout: (p) => `‖x‖ₚ = ${powerNorm(p).toFixed(4)}`,
        reveal: (p) => `You chose ${p.toFixed(2)}. p ≈ 5.05 gives 0.7; as p → ∞ the norm tends to ‖x‖∞ = 1.`,
        why: r`$\int_0^1x^p\,dx=\frac1{p+1}$.`,
      }),
      pick('Pick every true statement.', [
        ['Hölder’s inequality with p = q = 2 is the Cauchy–Schwarz inequality', true],
        ['‖f + g‖ₚ ≤ ‖f‖ₚ + ‖g‖ₚ for p ≥ 1', true],
        [r`$\mathbf 1_{\mathbb Q}$ is the zero element of $L^p(\mathbb R)$`, true],
        ['‖f‖∞ is always at least sup |f|', false],
        ['‖·‖ₚ is a norm for p = 1/2', false],
      ], 'The essential supremum is at most the supremum; the triangle inequality fails for p < 1.'),
    ],
  },
  {
    id: 'mt-u6-6-2',
    title: 'Where a Singularity Stops',
    intro: 'On (0, 1), x^(−a) is in Lᵖ exactly when ap < 1.',
    rounds: [
      dial({
        prompt: r`On $(0,1)$, $\|x^{-0.4}\|_p^p=\frac1{1-0.4p}$ for $p<2.5$. Slide $p$ until it is **5**.`,
        label: 'p', range: [1, 2.4], step: 0.01, start: 1.2,
        value: singularNorm, target: 5, tol: 0.1,
        readout: (p) => `‖x^(−0.4)‖ₚᵖ = ${singularNorm(p).toFixed(3)}`,
        reveal: (p) => `You chose ${p.toFixed(2)}. p = 2 gives 1/0.2 = 5; at p = 2.5 the integral diverges.`,
        why: r`$\int_0^1x^{-0.4p}dx=\frac1{1-0.4p}$ when $0.4p<1$.`,
      }),
      sort('Which Lᵖ spaces on (0, 1) contain the function?', ['L¹ and L²', 'L¹ but not L²', 'Neither'], [
        [r`$x^{-1/3}$`, 0], [r`$\ln x$`, 0], [r`$\sin x$`, 0],
        [r`$x^{-1/2}$`, 1], [r`$x^{-3/4}$`, 1],
        [r`$\frac1x$`, 2], [r`$x^{-2}$`, 2],
      ], r`$x^{-a}$ is in $L^p(0,1)$ iff $ap<1$; $\ln x$ is in every $L^p$ with $p<\infty$.`),
    ],
  },
];
