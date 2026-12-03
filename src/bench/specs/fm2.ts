import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { PI, sin, cos, log } = Math;

export function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}
/** Length of the repeating block of 1/q in decimal (0 if it terminates). */
export function period(q: number): number {
  let m = q;
  while (m % 2 === 0) m /= 2;
  while (m % 5 === 0) m /= 5;
  if (m === 1) return 0;
  let k = 1;
  let p = 10 % m;
  while (p !== 1) {
    p = (p * 10) % m;
    k++;
  }
  return k;
}
/** The cubic x³ − 6x² + 11x − 6 = (x − 1)(x − 2)(x − 3). */
export const cubic = (x: number) => x ** 3 - 6 * x ** 2 + 11 * x - 6;
/** Doubling time in years at a continuous rate of k per cent a year. */
export const doubling = (k: number) => log(2) / (k / 100);

/** Foundations of Mathematics benches, units 3–4. */
export const FM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'fm-u3-3-1',
    title: 'Euclid’s Engine',
    intro: 'Divide with remainder, again and again, until nothing is left.',
    rounds: [
      dial({
        prompt: r`Slide $b$ until $\gcd(84,b)=12$.`,
        label: 'b', range: [1, 100], step: 1, start: 1,
        value: (b) => gcd(84, b), target: 12, tol: 0.5,
        readout: (b) => `gcd(84, ${b}) = ${gcd(84, b)}`,
        reveal: (b) => `You chose ${b}: gcd(84, ${b}) = ${gcd(84, b)}. Any b that is 12 times a number coprime to 7 works: 12, 24, 36, 60, 72, 96.`,
        why: r`$84=2^2\cdot3\cdot7$: $b$ must contain $2^2\cdot3$ but not 7 and no extra factor shared with 84.`,
      }),
      order(r`Order the Euclidean algorithm for $\gcd(252,198)$.`, [
        r`$252=1\cdot198+54$`,
        r`$198=3\cdot54+36$`,
        r`$54=1\cdot36+18$`,
        r`$36=2\cdot18+0$, so the gcd is 18`,
      ], r`$\gcd(a,b)=\gcd(b,a\bmod b)$; the last non-zero remainder is the gcd.`),
      match('Match each number with its count of positive divisors.', [
        ['12', '6'],
        ['36', '9'],
        ['360', '24'],
        ['97', '2'],
      ], r`From $n=\prod p_i^{a_i}$, the count is $\prod(a_i+1)$. 97 is prime.`),
    ],
  },
  {
    id: 'fm-u3-3-2',
    title: 'The Decimal Lab',
    intro: 'Rationals terminate or repeat; irrationals do neither.',
    rounds: [
      dial({
        prompt: r`Slide the denominator $q$ until $1/q$ repeats in blocks of **6** digits.`,
        label: 'q', range: [2, 20], step: 1, start: 3,
        value: period, target: 6, tol: 0.5,
        readout: (q) => `1/${q}: ${period(q) ? `repeating block of ${period(q)}` : 'terminates'}`,
        reveal: (q) => `You chose ${q}. 1/7 = 0.(142857) and 1/13 = 0.(076923) both repeat every 6 digits.`,
        why: r`The period is the order of 10 modulo $q$ (after removing factors 2 and 5), and it divides $q-1$ when $q$ is prime.`,
      }),
      sort('Terminating or repeating decimal?', ['Terminates', 'Repeats'], [
        ['7/40', 0],
        ['3/8', 0],
        ['1/20', 0],
        ['1/3', 1],
        ['5/12', 1],
        ['2/7', 1],
      ], 'In lowest terms, only denominators of the form 2ᵃ5ᵇ terminate.'),
      pick('Pick every irrational number.', [
        [r`$\sqrt2$`, true],
        [r`$\sqrt3+1$`, true],
        [r`$\log_23$`, true],
        [r`$\pi$`, true],
        [r`$0.333\ldots$`, false],
        [r`$22/7$`, false],
        [r`$\sqrt{49}$`, false],
      ], r`$\log_23=p/q$ would give $2^p=3^q$, impossible by unique factorisation. $\sqrt{49}=7$.`),
    ],
  },
  {
    id: 'fm-u3-3-3',
    title: 'The Bisection Hunt',
    intro: 'Completeness lets halving intervals close in on a real number.',
    rounds: [
      dial({
        prompt: r`$\sqrt2$ lies in $[1,2]$. Slide the number of halvings until the interval is at most $\tfrac1{1000}$ wide, using as few as possible.`,
        label: 'halvings', range: [0, 20], step: 1, start: 3,
        value: (k) => 2 ** -k, target: 1 / 1024, tol: 0.0003,
        readout: (k) => `width = 1/2^${k} = ${fmt(2 ** -k, 6)}`,
        reveal: (k) => `You chose ${k}. 2⁻¹⁰ = 1/1024 < 1/1000, while 2⁻⁹ = 1/512 is too wide.`,
        why: 'Each halving gains one binary digit; about 3.3 halvings per decimal digit.',
      }),
      pick(r`Pick every upper bound of $S=(0,1)$.`, [
        ['1', true],
        ['1.5', true],
        ['2', true],
        ['0.99', false],
        ['0.5', false],
        ['0', false],
      ], 'An upper bound must be at least every element. The least one, 1, is the supremum; it is not in S.'),
      match('Match each set with its supremum.', [
        [r`$\{1-\frac1n: n\ge1\}$`, '1'],
        [r`$\{x: x^2<5\}$`, r`$\sqrt5$`],
        [r`$[-3,2)$`, '2'],
        [r`$\{-\frac1n: n\ge1\}$`, '0'],
      ], 'A supremum need not belong to the set.'),
    ],
  },
  {
    id: 'fm-u3-3-4',
    title: 'The Complex Compass',
    intro: 'Multiplying complex numbers rotates and stretches.',
    rounds: [
      dial({
        prompt: r`$z=\cos\theta+i\sin\theta$. Slide $\theta$ (in degrees) until $z^4=-1$.`,
        label: 'θ', unit: '°', range: [0, 90], step: 1, start: 10,
        value: (t) => cos((4 * t * PI) / 180), target: -1, tol: 0.05,
        readout: (t) => `z⁴ = cos ${4 * t}° + i sin ${4 * t}° ≈ ${fmt(cos((4 * t * PI) / 180), 3)} + ${fmt(sin((4 * t * PI) / 180), 3)}i`,
        reveal: (t) => `You chose ${t}°. De Moivre: 4θ = 180° gives θ = 45°.`,
        plot: { x: [-1.2, 1.2], y: [-1.2, 1.2], xLabel: 'real part', yLabel: 'imaginary part', series: () => [curve((x) => Math.sqrt(Math.max(0, 1 - x * x)), -1, 1), curve((x) => -Math.sqrt(Math.max(0, 1 - x * x)), -1, 1)], dots: (t) => [[cos((t * PI) / 180), sin((t * PI) / 180)], [cos((4 * t * PI) / 180), sin((4 * t * PI) / 180)]] },
        why: r`$(e^{i\theta})^4=e^{4i\theta}$: powers multiply the angle.`,
      }),
      match('Match each complex number with a description.', [
        [r`$3+4i$`, r`$|z|=5$`],
        [r`$i$`, r`$\arg z=90^\circ$`],
        [r`$1+i$`, r`$\sqrt2\,e^{i\pi/4}$`],
        [r`$-1$`, r`$e^{i\pi}$`],
      ], 'Cartesian and polar forms describe the same point.'),
      sort('Real, purely imaginary, or neither?', ['Real', 'Purely imaginary', 'Neither'], [
        [r`$i^2$`, 0],
        [r`$(1+i)^8$`, 0],
        [r`$(1+i)^2$`, 1],
        [r`$i^3$`, 1],
        [r`$3+4i$`, 2],
        [r`$e^{i\pi/4}$`, 2],
      ], r`$i^2=-1$, $(1+i)^2=2i$, $(1+i)^8=16$, $i^3=-i$.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'fm-u4-4-1',
    title: 'The Root Finder',
    intro: 'Roots, factors and asymptotes.',
    rounds: [
      dial({
        prompt: r`Slide $x$ to a root of $p(x)=x^3-6x^2+11x-6$.`,
        label: 'x', range: [0, 4], step: 0.05, start: 0.2,
        value: cubic, target: 0, tol: 0.1,
        readout: (x) => `p(${fmt(x, 2)}) = ${fmt(cubic(x), 3)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. p(x) = (x − 1)(x − 2)(x − 3), with roots 1, 2 and 3.`,
        plot: { x: [0, 4], y: [-6, 6], xLabel: 'x', yLabel: 'p(x)', series: () => [curve(cubic, 0, 4)], dots: (x) => [[x, cubic(x)]], guides: [0] },
        why: 'By the rational root theorem, any rational root divides 6; testing 1 gives a factor.',
      }),
      match('Match each function with its key feature.', [
        [r`$\dfrac{3x^2+1}{x^2-4}$`, 'Horizontal asymptote y = 3'],
        [r`$\dfrac1{x-2}$`, 'Vertical asymptote x = 2'],
        [r`$\dfrac{x^2-4}{x-2}$`, 'A hole at x = 2'],
        [r`$\dfrac{2x+1}{x^2+1}$`, 'Horizontal asymptote y = 0'],
      ], 'Cancel common factors first; then compare degrees.'),
      order(r`Order the steps to factor $x^3-6x^2+11x-6$.`, [
        r`List the candidate rational roots $\pm1,\pm2,\pm3,\pm6$`,
        r`Test: $p(1)=0$`,
        r`Divide by $x-1$ to get $x^2-5x+6$`,
        r`Factor: $(x-1)(x-2)(x-3)$`,
      ], 'The factor theorem turns each root into a linear factor.'),
    ],
  },
  {
    id: 'fm-u4-4-2',
    title: 'The Growth Dial',
    intro: 'Exponentials grow by factors; logarithms count the factors.',
    rounds: [
      dial({
        prompt: 'Slide the continuous growth rate until the doubling time is **10 years**.',
        label: 'rate', unit: '% per year', range: [1, 15], step: 0.01, start: 3,
        value: doubling, target: 10, tol: 0.2,
        readout: (k) => `doubling time = ln 2 / ${fmt(k / 100, 4)} = ${fmt(doubling(k), 2)} years`,
        reveal: (k) => `You chose ${fmt(k, 2)}%. ln 2 / k = 10 gives k ≈ 6.93% per year.`,
        plot: { x: [1, 15], y: [0, 70], xLabel: 'rate (% per year)', yLabel: 'doubling time (years)', series: () => [curve(doubling, 1, 15)], dots: (k) => [[k, doubling(k)]], guides: [10] },
        why: r`$e^{kT}=2$ gives $T=\ln2/k$: the “rule of 70”.`,
      }),
      match('Match each expression with its simplification.', [
        [r`$\log_b(xy)$`, r`$\log_bx+\log_by$`],
        [r`$\log_b(x^k)$`, r`$k\log_bx$`],
        [r`$\log_bx$`, r`$\ln x/\ln b$`],
        [r`$b^{\log_bx}$`, r`$x$`],
      ], 'Logarithm rules mirror exponent rules.'),
      sort('What kind of change?', ['Exponential growth', 'Exponential decay', 'Linear'], [
        ['Savings at 5% a year, compounded', 0],
        ['Bacteria doubling every hour', 0],
        ['Carbon-14 in a fossil', 1],
        ['The temperature gap between a cooling cup and the room', 1],
        ['A salary rising by 1,000 a year', 2],
        ['Distance travelled at constant speed', 2],
      ], 'Constant factor per step: exponential. Constant amount per step: linear.'),
    ],
  },
  {
    id: 'fm-u4-4-3',
    title: 'The Unit Circle',
    intro: 'Angles in radians, points on the circle, waves in time.',
    rounds: [
      dial({
        prompt: r`Slide $\theta$ (in degrees, between 0° and 90°) until $\sin\theta=\tfrac12$.`,
        label: 'θ', unit: '°', range: [0, 90], step: 1, start: 70,
        value: (t) => sin((t * PI) / 180), target: 0.5, tol: 0.02,
        readout: (t) => `sin ${t}° = ${fmt(sin((t * PI) / 180), 4)}`,
        reveal: (t) => `You chose ${t}°. sin 30° = sin(π/6) = ½.`,
        plot: { x: [0, 90], y: [0, 1.05], xLabel: 'θ (degrees)', yLabel: 'sin θ', series: () => [curve((t) => sin((t * PI) / 180), 0, 90)], dots: (t) => [[t, sin((t * PI) / 180)]], guides: [0.5] },
        why: 'Half an equilateral triangle has angles 30°, 60°, 90° and sides 1, √3, 2.',
      }),
      match('Match each value.', [
        [r`$\sin\frac\pi6$`, r`$\frac12$`],
        [r`$\cos\frac\pi4$`, r`$\frac{\sqrt2}2$`],
        [r`$\sin\frac\pi3$`, r`$\frac{\sqrt3}2$`],
        [r`$\cos\pi$`, r`$-1$`],
      ], 'Read the values off the unit circle.'),
      dial({
        prompt: r`Slide $\omega$ until $\sin(\omega x)$ has period $\pi$.`,
        label: 'ω', range: [0.5, 4], step: 0.1, start: 1,
        value: (w) => (2 * PI) / w, target: PI, tol: 0.05,
        readout: (w) => `period = 2π/${fmt(w, 1)} = ${fmt((2 * PI) / w, 4)}`,
        reveal: (w) => `You chose ω = ${fmt(w, 1)}. 2π/ω = π gives ω = 2.`,
        plot: { x: [0, 2 * PI], y: [-1.2, 1.2], xLabel: 'x', yLabel: 'sin(ωx)', series: (w) => [curve((x) => sin(w * x), 0, 2 * PI, 240)] },
        why: r`$\sin(\omega x)$ completes a cycle when $\omega x$ grows by $2\pi$.`,
      }),
    ],
  },
  {
    id: 'fm-u4-4-4',
    title: 'The Series Builder',
    intro: 'Sigma notation, arithmetic and geometric sums.',
    rounds: [
      dial({
        prompt: r`Slide the ratio $r$ until $\sum_{k=0}^\infty r^k=4$.`,
        label: 'r', range: [0, 0.95], step: 0.01, start: 0.2,
        value: (q) => 1 / (1 - q), target: 4, tol: 0.1,
        readout: (q) => `1/(1 − ${fmt(q, 2)}) = ${fmt(1 / (1 - q), 3)}`,
        reveal: (q) => `You chose ${fmt(q, 2)}. 1/(1 − r) = 4 gives r = 0.75.`,
        plot: { x: [0, 0.95], y: [0, 21], xLabel: 'r', yLabel: 'sum', series: () => [curve((q) => 1 / (1 - q), 0, 0.95)], dots: (q) => [[q, 1 / (1 - q)]], guides: [4] },
        why: r`For $|r|<1$, $\sum_{k\ge0}r^k=\frac1{1-r}$; it blows up as $r\to1$.`,
      }),
      sort('Arithmetic, geometric or neither?', ['Arithmetic', 'Geometric', 'Neither'], [
        ['3, 7, 11, 15, …', 0],
        ['10, 5, 0, −5, …', 0],
        ['2, 6, 18, 54, …', 1],
        ['1, −1/2, 1/4, −1/8, …', 1],
        ['1, 4, 9, 16, …', 2],
        ['1, 1, 2, 3, 5, …', 2],
      ], 'Constant difference: arithmetic. Constant ratio: geometric.'),
      match('Match each sum with its value.', [
        [r`$\sum_{k=1}^{5}k^2$`, '55'],
        [r`$\sum_{k=0}^{9}2^k$`, '1023'],
        [r`$\sum_{k=1}^{100}k$`, '5050'],
        [r`$\sum_{k=0}^{\infty}2^{-k}$`, '2'],
      ], 'Standard sums, each provable by induction.'),
    ],
  },
];
