import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** x + 1/x, minimised at x = 1. */
export const amgm = (x: number) => x + 1 / x;
/** Width of the bisection interval for √2 after n halvings of [1, 2]. */
export const bisectWidth = (n: number) => 2 ** -n;
/** Number of integers p with 1.41q < p < 1.42q. */
export const fractionsBetween = (q: number) => {
  let c = 0;
  for (let p = Math.floor(1.41 * q) + 1; p < 1.42 * q; p++) c++;
  return c;
};
/** The bound 5/(N + 2) used in the ε–N game. */
export const tailBound = (n: number) => 5 / (n + 2);
/** Six Babylonian steps for √c starting from 1. */
export const babylon = (c: number) => {
  let x = 1;
  for (let i = 0; i < 6; i++) x = (x + c / x) / 2;
  return x;
};
/** H(2n) − H(n), the Cauchy gap of the harmonic series. */
export const harmonicGap = (n: number) => {
  let s = 0;
  for (let k = n + 1; k <= 2 * n; k++) s += 1 / k;
  return s;
};
/** |x² − 9| at x = 3 + δ. */
export const squareGap = (d: number) => 6 * d + d * d;
/** x⁵ + x − 1. */
export const quintic = (x: number) => x ** 5 + x - 1;
/** |1/(0.1 − δ) − 10|, the change of 1/x near 0.1. */
export const recipGap = (d: number) => 1 / (0.1 - d) - 10;

/** Real Analysis benches, units 1–3. */
export const RA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ra-u1-1-1',
    title: 'The Smallest Sum',
    intro: 'In an ordered field, squares are never negative, and that alone proves inequalities.',
    rounds: [
      dial({
        prompt: r`For $x>0$, slide $x$ to make $x+\frac1x$ as small as possible. The target is the smallest value, **2**.`,
        label: 'x', range: [0.2, 3], step: 0.01, start: 2.5,
        value: amgm, target: 2, tol: 0.05,
        readout: (x) => `x + 1/x = ${amgm(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The minimum 2 is reached only at x = 1.`,
        why: r`$x+\frac1x-2=\frac{(x-1)^2}x\ge0$: a square is non-negative in any ordered field.`,
      }),
      sort('Ordered field, field that cannot be ordered, or not a field at all?', ['Ordered field', 'Field, not orderable', 'Not a field'], [
        [r`$\mathbb Q$`, 0], [r`$\mathbb R$`, 0], [r`$\mathbb Q(\sqrt2)$`, 0],
        [r`$\mathbb C$`, 1], [r`$\mathbb Z/5\mathbb Z$`, 1],
        [r`$\mathbb Z$`, 2], [r`$\mathbb N$`, 2],
      ], r`In an ordered field $i^2=-1<0$ is impossible and $1+1+\dots+1$ can never be $0$; $\mathbb Z$ and $\mathbb N$ lack inverses.`),
    ],
  },
  {
    id: 'ra-u1-1-2',
    title: 'Trapping √2',
    intro: 'Completeness says the nested intervals of bisection close in on a real number.',
    rounds: [
      dial({
        prompt: r`Bisection starts with $[1,2]\ni\sqrt2$ and halves the interval each step. Slide the number of steps $n$ until the interval width is as close as possible to **0.001**.`,
        label: 'n', range: [1, 20], step: 1, start: 3,
        value: bisectWidth, target: 0.001, tol: 0.0005,
        readout: (n) => `width = 2^−${n} = ${bisectWidth(n).toFixed(6)}`,
        reveal: (n) => `You chose ${n}. 2^−10 = 1/1024 ≈ 0.000977 is the closest; ten halvings pin √2 to about three decimals.`,
        why: r`After $n$ halvings the width is $2^{-n}$; $2^{10}=1024\approx1000$.`,
      }),
      pick('Pick every set that has a supremum inside ℚ (working only with rational numbers).', [
        [r`$\{x\in\mathbb Q: x<3\}$`, true],
        [r`$\{1-\frac1n: n\in\mathbb N\}$`, true],
        [r`$\{x\in\mathbb Q: x^2<4\}$`, true],
        [r`$\{x\in\mathbb Q: x^2<2\}$`, false],
        [r`$\{x\in\mathbb Q: x^3<5\}$`, false],
        [r`$\{(1+\frac1n)^n: n\in\mathbb N\}$`, false],
      ], r`The suprema are $3$, $1$, $2$, $\sqrt2$, $\sqrt[3]5$ and $e$; the last three are irrational, so ℚ has no least upper bound for those sets.`),
    ],
  },
  {
    id: 'ra-u1-1-3',
    title: 'The Least Upper Bound',
    intro: 'The supremum is the smallest of all upper bounds.',
    rounds: [
      dial({
        prompt: r`Let $S=\{x: x^2<5\}$. Slide $b$ down to the **least** upper bound of $S$.`,
        label: 'b', range: [2, 2.5], step: 0.001, start: 2.4,
        value: (b) => b, target: Math.sqrt(5), tol: 0.005,
        readout: (b) => `b = ${b.toFixed(3)}, b² = ${(b * b).toFixed(4)} ${b * b >= 5 ? '(upper bound)' : '(not an upper bound)'}`,
        reveal: (b) => `You chose ${b.toFixed(3)}. sup S = √5 ≈ 2.2361: every b with b² ≥ 5 and b > 0 is an upper bound, and √5 is the smallest.`,
        why: r`If $b^2<5$ some $x$ slightly above $b$ is still in $S$; if $b>\sqrt5$, a smaller bound exists.`,
      }),
      match('Match each set with its supremum.', [
        [r`$\{1-\frac1n\}$`, '1 (not attained)'],
        [r`$(0,3)$`, '3'],
        [r`$\{\sin x\}$`, '1 (attained)'],
        [r`$\{x: x^2<5\}$`, r`$\sqrt5$`],
        [r`$\{-\frac1n\}$`, '0'],
      ], r`A supremum need not be in the set: $(0,3)$ does not contain 3 and $\{1-\frac1n\}$ never reaches 1; $\sin\frac\pi2=1$ is attained.`),
    ],
  },
  {
    id: 'ra-u1-1-4',
    title: 'A Fraction in the Gap',
    intro: 'The rationals are dense: every gap, however small, contains a fraction.',
    rounds: [
      dial({
        prompt: r`Slide the denominator $q$ until some fraction $\frac pq$ lies strictly between **1.41** and **1.42**.`,
        label: 'q', range: [1, 20], step: 1, start: 5,
        value: fractionsBetween, target: 1, tol: 0.5,
        readout: (q) => `fractions p/${q} in (1.41, 1.42): ${fractionsBetween(q)}`,
        reveal: (q) => `You chose ${q}. The smallest working denominator is 12 (17/12 ≈ 1.4167); q = 17 also works (24/17).`,
        why: r`The Archimedean property gives $q$ with $\frac1q<0.01$, so for $q\ge101$ a fraction always fits; smaller $q$ may work by luck.`,
      }),
      pick('Pick every consequence of the Archimedean property.', [
        [r`For every $\varepsilon>0$ some $n$ has $\frac1n<\varepsilon$`, true],
        ['Between any two reals there is a rational', true],
        [r`$\inf\{\frac1n\}=0$`, true],
        ['ℕ is not bounded above in ℝ', true],
        ['Every bounded set has a supremum', false],
        ['√2 is irrational', false],
      ], r`Completeness implies the Archimedean property, not the other way round; irrationality of $\sqrt2$ is number theory.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ra-u2-2-1',
    title: 'Finding N',
    intro: 'Convergence means: for every ε, from some N on, the terms stay within ε.',
    rounds: [
      dial({
        prompt: r`For a sequence with $|a_n-L|\le\frac5{n+2}$, slide $N$ to the smallest value whose bound equals $\varepsilon=$ **0.05**.`,
        label: 'N', range: [1, 200], step: 1, start: 10,
        value: tailBound, target: 0.05, tol: 0.002,
        readout: (n) => `5/(N + 2) = ${tailBound(n).toFixed(4)}`,
        reveal: (n) => `You chose ${n}. 5/(N + 2) = 0.05 at N = 98; from then on every term is within 0.05.`,
        why: r`Solve $\frac5{N+2}=0.05$: $N+2=100$.`,
      }),
      sort('Convergent or divergent?', ['Convergent', 'Divergent'], [
        [r`$\frac1n$`, 0], [r`$\frac{n}{n+1}$`, 0], [r`$(1+\frac1n)^n$`, 0], [r`$\frac{(-1)^n}n$`, 0],
        [r`$(-1)^n$`, 1], [r`$n$`, 1], [r`$\sin n$`, 1],
      ], r`$(-1)^n$ and $\sin n$ oscillate; $n$ is unbounded; the others tend to $0$, $1$, $e$ and $0$.`),
    ],
  },
  {
    id: 'ra-u2-2-2',
    title: 'The Babylonian Square Root',
    intro: 'A bounded monotone sequence converges, and its limit solves the recursion.',
    rounds: [
      dial({
        prompt: r`The recursion $x_{k+1}=\frac12(x_k+\frac c{x_k})$ from $x_0=1$ converges to $\sqrt c$. Slide $c$ until the sixth iterate is **1.5**.`,
        label: 'c', range: [1, 4], step: 0.01, start: 3.5,
        value: babylon, target: 1.5, tol: 0.01,
        readout: (c) => `x₆ = ${babylon(c).toFixed(6)}`,
        reveal: (c) => `You chose ${c.toFixed(2)}. The limit is √c, which is 1.5 at c = 2.25.`,
        why: r`From $x_1$ on the sequence decreases and stays above $\sqrt c$, so it converges; the limit $L$ solves $L=\frac12(L+\frac cL)$.`,
      }),
      order('Put the monotone convergence argument for this recursion in order.', [
        r`Show $x_k\ge\sqrt c$ for $k\ge1$ (AM–GM)`,
        r`Show $x_{k+1}\le x_k$ for $k\ge1$`,
        'Conclude the sequence is bounded below and decreasing',
        'Apply the monotone convergence theorem: a limit L exists',
        r`Pass to the limit in the recursion: $L=\frac12(L+\frac cL)$, so $L=\sqrt c$`,
      ], 'Boundedness and monotonicity give existence; only then may the limit be found from the recursion.'),
    ],
  },
  {
    id: 'ra-u2-2-3',
    title: 'Hunting Subsequential Limits',
    intro: 'Every bounded sequence has a convergent subsequence; lim sup is the largest subsequential limit.',
    rounds: [
      dial({
        prompt: r`The sequence $\sin\frac{n\pi}3$ takes finitely many values. Slide $x$ to its **lim sup**.`,
        label: 'x', range: [0, 1], step: 0.001, start: 0.5,
        value: (x) => Math.abs(x - Math.sqrt(3) / 2), target: 0, tol: 0.01,
        readout: (x) => `distance to lim sup = ${Math.abs(x - Math.sqrt(3) / 2).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The values are 0 and ±√3/2, each repeating forever, so lim sup = √3/2 ≈ 0.866.`,
        why: r`The sequence has period 6: $\frac{\sqrt3}2,\frac{\sqrt3}2,0,-\frac{\sqrt3}2,-\frac{\sqrt3}2,0$.`,
      }),
      match('Match each sequence with its set of subsequential limits.', [
        [r`$(-1)^n$`, r`$\{-1,1\}$`],
        [r`$\frac1n$`, r`$\{0\}$`],
        [r`$n\bmod3$`, r`$\{0,1,2\}$`],
        [r`$\sin\frac{n\pi}2$`, r`$\{-1,0,1\}$`],
      ], 'A subsequential limit is a value the sequence returns near infinitely often.'),
    ],
  },
  {
    id: 'ra-u2-2-4',
    title: 'The Harmonic Gap',
    intro: 'A Cauchy sequence has terms that eventually stay close to each other.',
    rounds: [
      dial({
        prompt: r`For the harmonic partial sums $s_n=1+\frac12+\dots+\frac1n$, the gap $s_{2n}-s_n$ never shrinks to 0. Slide $n$ until the gap is within 0.005 of its limit $\ln2\approx0.693$.`,
        label: 'n', range: [1, 500], step: 1, start: 2,
        value: harmonicGap, target: Math.LN2, tol: 0.005,
        readout: (n) => `s₂ₙ − sₙ = ${harmonicGap(n).toFixed(5)}`,
        reveal: (n) => `You chose ${n}. The gap is about ln 2 − 1/(4n), so it approaches ln 2 and never 0: the partial sums are not Cauchy and the series diverges.`,
        why: r`$s_{2n}-s_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac1{2n}=\frac12$.`,
      }),
      sort('Cauchy sequence or not?', ['Cauchy', 'Not Cauchy'], [
        [r`$\frac1n$`, 0], [r`$\sum_{k\le n}\frac1{k^2}$`, 0], [r`$\sum_{k\le n}\frac{(-1)^k}k$`, 0], [r`$0.9^n$`, 0],
        [r`$\sum_{k\le n}\frac1k$`, 1], [r`$\sqrt n$`, 1], [r`$(-1)^n$`, 1],
      ], r`In ℝ, Cauchy means convergent. $\sqrt{n+1}-\sqrt n\to0$, but $\sqrt n$ is unbounded, so small consecutive gaps are not enough.`),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ra-u3-3-1',
    title: 'Choosing δ',
    intro: 'Given ε, find a δ: the tolerance game behind every limit.',
    rounds: [
      dial({
        prompt: r`For $f(x)=x^2$ at $c=3$, slide $\delta$ until $|f(3+\delta)-9|$ equals $\varepsilon=$ **0.07**: the largest δ that works.`,
        label: 'δ', range: [0, 0.05], step: 0.0001, start: 0.04,
        value: squareGap, target: 0.07, tol: 0.002,
        readout: (d) => `|f(3 + δ) − 9| = 6δ + δ² = ${squareGap(d).toFixed(5)}`,
        reveal: (d) => `You chose ${d.toFixed(4)}. 6δ + δ² = 0.07 at δ = √9.07 − 3 ≈ 0.0116.`,
        why: r`$|x^2-9|$ grows faster on the right of 3, so the right side decides δ.`,
      }),
      match('Match each limit with its value.', [
        [r`$\lim_{x\to0}\frac{\sin x}x$`, '1'],
        [r`$\lim_{x\to0}\frac{1-\cos x}{x^2}$`, '1/2'],
        [r`$\lim_{x\to0}x\sin\frac1x$`, '0'],
        [r`$\lim_{x\to2}\frac{x^2-4}{x-2}$`, '4'],
      ], 'Squeeze, trigonometric identities and factoring.'),
    ],
  },
  {
    id: 'ra-u3-3-2',
    title: 'Filling the Hole',
    intro: 'A removable discontinuity is repaired by choosing the right value.',
    rounds: [
      dial({
        prompt: r`$f(x)=\frac{\sin2x}x$ for $x\ne0$ and $f(0)=k$. Slide $k$ until $f$ is continuous at 0 (the jump is **0**).`,
        label: 'k', range: [0, 4], step: 0.01, start: 3,
        value: (k) => Math.abs(k - 2), target: 0, tol: 0.05,
        readout: (k) => `|lim f − f(0)| = ${Math.abs(k - 2).toFixed(3)}`,
        reveal: (k) => `You chose ${k.toFixed(2)}. The limit is 2, so k = 2 makes f continuous.`,
        why: r`$\frac{\sin2x}x=2\cdot\frac{\sin2x}{2x}\to2$.`,
      }),
      sort('Continuous at 0 or not?', ['Continuous at 0', 'Not continuous at 0'], [
        [r`$x\sin\frac1x$, with value 0`, 0], [r`$|x|$`, 0], [r`$e^x$`, 0],
        [r`$\sin\frac1x$, with value 0`, 1], [r`$\lfloor x\rfloor$`, 1], ['Dirichlet’s function', 1], ['Thomae’s function', 1],
      ], r`Thomae’s function is continuous only at irrationals, and $0$ is rational ($f(0)=1$).`),
    ],
  },
  {
    id: 'ra-u3-3-3',
    title: 'Bisection Root',
    intro: 'The intermediate value theorem promises a root; bisection finds it.',
    rounds: [
      dial({
        prompt: r`$p(x)=x^5+x-1$ has $p(0)=-1$ and $p(1)=1$. Slide $x$ to the root.`,
        label: 'x', range: [0, 1], step: 0.001, start: 0.2,
        value: quintic, target: 0, tol: 0.01,
        readout: (x) => `p(x) = ${quintic(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The root is x ≈ 0.7549; p is increasing, so it is the only one.`,
        why: r`$p$ is continuous with a sign change, so the IVT gives a root; $p'=5x^4+1>0$ makes it unique.`,
      }),
      pick('Pick every statement the intermediate value theorem guarantees.', [
        [r`$x^5+x-1$ has a root in $(0,1)$`, true],
        ['A continuous f with f(a) < 0 < f(b) has a zero in (a, b)', true],
        ['At some moment of a walk up and down a hill on two days you are at the same place at the same time of day', true],
        ['The root is unique', false],
        [r`$\frac1x$ has a zero in $(-1,1)$`, false],
        ['A continuous function on [a, b] is differentiable', false],
      ], r`The IVT needs continuity on $[a,b]$ ($\frac1x$ fails at 0) and gives existence only.`),
    ],
  },
  {
    id: 'ra-u3-3-4',
    title: 'The Shrinking δ',
    intro: 'For 1/x near 0, the δ that works shrinks as you approach 0: not uniformly continuous.',
    rounds: [
      dial({
        prompt: r`For $f(x)=\frac1x$ at $c=0.1$, slide $\delta$ until $f(0.1-\delta)-f(0.1)$ equals $\varepsilon=$ **1**.`,
        label: 'δ', range: [0, 0.05], step: 0.0001, start: 0.03,
        value: recipGap, target: 1, tol: 0.03,
        readout: (d) => `1/(0.1 − δ) − 10 = ${recipGap(d).toFixed(4)}`,
        reveal: (d) => `You chose ${d.toFixed(4)}. δ = 0.1 − 1/11 ≈ 0.0091. At c = 0.01 the same ε would need δ ≈ 0.0001.`,
        why: r`Solve $\frac1{0.1-\delta}=11$. The δ depends on $c$ and tends to 0 as $c\to0$.`,
      }),
      sort('Uniformly continuous on the given set or not?', ['Uniformly continuous', 'Not uniformly continuous'], [
        [r`$x^2$ on $[0,5]$`, 0], [r`$\sin x$ on $\mathbb R$`, 0], [r`$\sqrt x$ on $[0,\infty)$`, 0], [r`$\frac1x$ on $[1,\infty)$`, 0],
        [r`$\frac1x$ on $(0,1)$`, 1], [r`$x^2$ on $\mathbb R$`, 1], [r`$\sin\frac1x$ on $(0,1)$`, 1],
      ], r`Continuous on a closed bounded interval, or Lipschitz, gives uniform continuity; blow-up or faster and faster oscillation destroys it.`),
    ],
  },
];
