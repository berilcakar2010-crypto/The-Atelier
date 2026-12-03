import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { bars, shadeNormal } from './statsKit';

const r = String.raw;
const { exp } = Math;

/** Number of ordered outcomes of two dice with sum s. */
export const diceWays = (s: number) => Math.max(0, 6 - Math.abs(s - 7));
/** P(at least two of n people share a birthday), 365 equally likely days. */
export function birthday(n: number): number {
  let q = 1;
  for (let i = 0; i < n; i++) q *= (365 - i) / 365;
  return 1 - q;
}
/** Overall defect rate when a fraction w of parts comes from a 2% plant and the rest from a 5% plant. */
export const mixDefect = (w: number) => 0.02 * w + 0.05 * (1 - w);
/** P(faulty | flagged) for a detector that flags 95% of faulty items and 5% of good ones. */
export const flagPosterior = (p: number) => (0.95 * p) / (0.95 * p + 0.05 * (1 - p));
/** Poisson probability mass. */
export function poisson(k: number, lam: number): number {
  let f = 1;
  for (let i = 2; i <= k; i++) f *= i;
  return (exp(-lam) * lam ** k) / f;
}
/** Beta(a, 4) density for whole-number a ≥ 1: x^(a−1)(1−x)³ / B(a, 4), with B(a, 4) = 6/(a(a+1)(a+2)(a+3)). */
export const beta4 = (a: number) => (x: number) => (x ** (a - 1) * (1 - x) ** 3 * a * (a + 1) * (a + 2) * (a + 3)) / 6;

/** Probability Theory benches, units 1–4. */
export const PT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'pt-u1-1-1',
    title: 'The Two-Dice Board',
    intro: 'Write down what can happen, then treat events as sets of outcomes.',
    rounds: [
      dial({
        prompt: r`Two fair dice are rolled: 36 ordered outcomes. Slide the sum $s$ until the event $\{\text{sum}=s\}$ holds **6** outcomes.`,
        label: 'sum s', range: [2, 12], step: 1, start: 2,
        value: diceWays, target: 6, tol: 0.5,
        readout: (s) => `outcomes with sum ${s}: ${diceWays(s)}`,
        reveal: (s) => `Sum ${s} has ${diceWays(s)} outcomes. Only 7 has six: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1).`,
        plot: { x: [1.5, 12.5], y: [0, 7], xLabel: 'sum of two dice', yLabel: 'outcomes', series: () => [bars([1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], 2)], dots: (s) => [[s, diceWays(s)]] },
        why: 'An event is a subset of the sample space; with equally likely outcomes its size decides its probability, here 6/36.',
      }),
      sort('Which set operation describes each event?', [r`$A\cup B$`, r`$A\cap B$`, r`$A^c$`], [
        ['At least one of A and B happens', 0],
        ['A or B (or both)', 0],
        ['Both A and B happen', 1],
        ['A and B together', 1],
        ['A does not happen', 2],
        [r`Every outcome of $\Omega$ outside $A$`, 2],
      ], 'Union is “or”, intersection is “and”, complement is “not”.'),
      match('Match each experiment with the size of its sample space.', [
        ['Toss a coin three times', '8 outcomes'],
        ['Roll one die', '6 outcomes'],
        ['Roll two dice (ordered)', '36 outcomes'],
        ['Draw one card from a deck', '52 outcomes'],
      ], 'The multiplication rule: 2·2·2 = 8 and 6·6 = 36.'),
    ],
  },
  {
    id: 'pt-u1-1-2',
    title: 'The Venn Ledger',
    intro: 'Keep the books balanced with the axioms.',
    rounds: [
      dial({
        prompt: r`$P(A)=0.5$ and $P(B)=0.4$. Slide $P(A\cap B)$ until $P(A\cup B)=0.7$.`,
        label: 'P(A ∩ B)', range: [0, 0.4], step: 0.01, start: 0,
        value: (x) => 0.9 - x, target: 0.7, tol: 0.02,
        readout: (x) => `P(A ∪ B) = 0.5 + 0.4 − ${fmt(x, 2)} = ${fmt(0.9 - x, 2)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. Inclusion–exclusion: 0.9 − P(A ∩ B) = 0.7 gives 0.2.`,
        why: r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$: adding $P(A)$ and $P(B)$ counts the overlap twice.`,
      }),
      pick(r`Outcomes $a, b, c$. Pick every **valid** probability assignment $(p_a, p_b, p_c)$.`, [
        ['(0.2, 0.3, 0.5)', true],
        ['(0.5, 0.5, 0)', true],
        ['(1/3, 1/3, 1/3)', true],
        ['(0.6, 0.6, −0.2)', false],
        ['(0.3, 0.3, 0.3)', false],
        ['(0.5, 0.6, 0.1)', false],
      ], 'Each probability must be at least 0 and they must add to exactly 1.'),
      order(r`Prove $P(A^c)=1-P(A)$ from the axioms.`, [
        r`$A$ and $A^c$ are disjoint`,
        r`$A\cup A^c=\Omega$`,
        r`Additivity: $P(A)+P(A^c)=P(\Omega)$`,
        r`Normalisation $P(\Omega)=1$, so $P(A^c)=1-P(A)$`,
      ], 'Every rule of probability follows from non-negativity, normalisation and additivity.'),
    ],
  },
  {
    id: 'pt-u1-1-3',
    title: 'The Birthday Room',
    intro: 'Count carefully: order, repetition and the complement trick.',
    rounds: [
      dial({
        prompt: r`People enter a room one at a time. Slide $n$ until the chance that **some two share a birthday** first passes one half.`,
        label: 'people n', range: [2, 60], step: 1, start: 5,
        value: birthday, target: 0.5, tol: 0.04,
        readout: (n) => `P(shared birthday) = ${fmt(birthday(n), 4)}`,
        reveal: (n) => `With ${n} people the chance is ${fmt(birthday(n), 4)}. It first passes ½ at n = 23 (0.5073).`,
        plot: { x: [2, 60], y: [0, 1], xLabel: 'people n', yLabel: 'P(shared birthday)', series: () => [curve(birthday, 2, 60, 58)], dots: (n) => [[n, birthday(n)]], guides: [0.5] },
        why: r`Count the complement: all different has probability $\frac{365}{365}\cdot\frac{364}{365}\cdots\frac{365-n+1}{365}$. There are $\binom{23}{2}=253$ pairs, so a match comes early.`,
      }),
      sort('Does order matter?', ['Order matters (permutation)', 'Order does not matter (combination)'], [
        ['Gold, silver and bronze among 8 runners', 0],
        ['A 4-digit code with distinct digits', 0],
        ['Seating 5 people in a row', 0],
        ['A 5-card poker hand', 1],
        ['A 3-person committee', 1],
        ['Choosing 6 lottery numbers', 1],
      ], 'Combinations divide the ordered count by the number of orders: C(n, k) = P(n, k)/k!.'),
      match('Match each count with its value.', [
        [r`$5!$`, '120'],
        [r`$\binom{6}{2}$`, '15'],
        [r`$5\cdot4\cdot3$`, '60'],
        [r`$\binom{52}{5}$`, '2,598,960'],
      ], 'Factorials count orderings; binomial coefficients count subsets.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'pt-u2-2-1',
    title: 'Shrinking the Room',
    intro: 'Conditioning throws away the outcomes that did not happen.',
    rounds: [
      dial({
        prompt: r`$P(B)=0.5$. Slide $P(A\cap B)$ until $P(A\mid B)=0.6$.`,
        label: 'P(A ∩ B)', range: [0, 0.5], step: 0.01, start: 0.05,
        value: (x) => x / 0.5, target: 0.6, tol: 0.03,
        readout: (x) => `P(A | B) = ${fmt(x, 2)} / 0.5 = ${fmt(x / 0.5, 3)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. P(A ∩ B) = P(A | B)·P(B) = 0.6 × 0.5 = 0.3.`,
        why: r`$P(A\mid B)=P(A\cap B)/P(B)$: the share of $B$ that also lies in $A$.`,
      }),
      pick('Pick every true statement (with P(B) > 0).', [
        [r`$P(A\mid B)=P(A\cap B)/P(B)$`, true],
        [r`$P(A\cap B)=P(A\mid B)\,P(B)$`, true],
        [r`Given $B$, outcomes outside $B$ get probability 0`, true],
        [r`$P(A\mid B)$ always equals $P(B\mid A)$`, false],
        [r`$P(A\mid B)\ge P(A)$ always`, false],
        [r`$P(\cdot\mid B)$ need not add to 1`, false],
      ], 'Conditional probability is a new probability measure that lives on B. Reversing the condition changes the answer.'),
      order('Two cards are drawn without replacement. Find P(both aces).', [
        r`$P(\text{first ace})=4/52$`,
        r`Given the first is an ace, $P(\text{second ace})=3/51$`,
        r`Multiply: $\frac{4}{52}\cdot\frac{3}{51}$`,
        r`$=\frac{1}{221}\approx0.00452$`,
      ], 'The multiplication rule chains conditional probabilities.'),
    ],
  },
  {
    id: 'pt-u2-2-2',
    title: 'The Independence Tester',
    intro: 'Independent means the product rule holds, not that the events cannot meet.',
    rounds: [
      dial({
        prompt: r`$P(A)=0.4$, $P(B)=0.5$. Slide $P(A\cap B)$ until $A$ and $B$ are **independent**.`,
        label: 'P(A ∩ B)', range: [0, 0.4], step: 0.01, start: 0.35,
        value: (x) => x, target: 0.2, tol: 0.02,
        readout: (x) => `P(A | B) = ${fmt(x / 0.5, 3)}, P(A) = 0.4`,
        reveal: (x) => `You chose ${fmt(x, 2)}. Independence needs P(A ∩ B) = 0.4 × 0.5 = 0.2, so that P(A | B) = P(A).`,
        why: r`$A$ and $B$ are independent when $P(A\cap B)=P(A)P(B)$; then learning $B$ leaves $P(A)$ unchanged.`,
      }),
      sort('Independent or dependent?', ['Independent', 'Dependent'], [
        ['Heads on toss 1 and heads on toss 2', 0],
        ['First die shows 6 and second die shows 6', 0],
        ['Sum of two dice is 7 and first die is 3', 0],
        ['First card a heart and second card a heart (no replacement)', 1],
        [r`$A$ and $A^c$ with $0<P(A)<1$`, 1],
        ['Two disjoint events of positive probability', 1],
      ], r`Disjoint events with positive probabilities are dependent: knowing one happened makes the other impossible. $P(\text{sum }7\cap\text{first }3)=\tfrac1{36}=\tfrac16\cdot\tfrac16$.`),
      match('Match each question with its answer.', [
        ['All 3 independent parts work, each 0.9', '0.729'],
        ['At least one six in 4 rolls', '0.5177'],
        ['Two heads in two fair tosses', '0.25'],
        ['At least one of two independent 0.9 systems works', '0.99'],
      ], r`Use products for “all”, and $1-\prod(1-p_i)$ for “at least one”: $1-(5/6)^4\approx0.5177$.`),
    ],
  },
  {
    id: 'pt-u2-2-3',
    title: 'Two Factories',
    intro: 'Split a hard probability into easy cases and add them back.',
    rounds: [
      dial({
        prompt: r`Plant A has a 2% defect rate and plant B 5%. Slide the share $w$ made by plant A until the overall defect rate is **3.2%**.`,
        label: 'share from A', range: [0, 1], step: 0.01, start: 0.1,
        value: mixDefect, target: 0.032, tol: 0.002,
        readout: (w) => `P(defect) = 0.02·${fmt(w, 2)} + 0.05·${fmt(1 - w, 2)} = ${fmt(mixDefect(w), 4)}`,
        reveal: (w) => `You chose ${fmt(w, 2)}. 0.05 − 0.03w = 0.032 gives w = 0.6.`,
        plot: { x: [0, 1], y: [0, 0.06], xLabel: 'share from plant A', yLabel: 'P(defect)', series: () => [curve(mixDefect, 0, 1, 2)], dots: (w) => [[w, mixDefect(w)]], guides: [0.032] },
        why: r`The law of total probability: $P(D)=P(D\mid A)P(A)+P(D\mid B)P(B)$, a weighted average of the case rates.`,
      }),
      order('Order the steps of the law of total probability.', [
        r`Choose a partition $B_1,\dots,B_n$ of the sample space`,
        r`Find each $P(B_i)$`,
        r`Find each $P(A\mid B_i)$`,
        r`Add $P(A\mid B_i)\,P(B_i)$ over $i$`,
      ], 'The cases must be disjoint and cover everything, or the sum double-counts or misses.'),
      pick('A die is rolled. Pick every collection that is a **partition** of {1, …, 6}.', [
        ['{1, 2}, {3, 4}, {5, 6}', true],
        ['{odd}, {even}', true],
        ['{1, 2, 3, 4, 5, 6} on its own', true],
        ['{1, 2, 3}, {3, 4, 5, 6}', false],
        ['{1, 2}, {4, 5, 6}', false],
        ['{even}, {prime}', false],
      ], 'A partition is pairwise disjoint and covers every outcome. {even} and {prime} share 2 and miss 1.'),
    ],
  },
  {
    id: 'pt-u2-2-4',
    title: 'The Base-Rate Board',
    intro: 'Turn P(evidence | cause) into P(cause | evidence).',
    rounds: [
      dial({
        prompt: r`A detector flags 95% of faulty items and wrongly flags 5% of good ones. Slide the fault rate $p$ until a flagged item is faulty with probability **0.5**.`,
        label: 'fault rate p', range: [0, 0.3], step: 0.005, start: 0.2,
        value: flagPosterior, target: 0.5, tol: 0.03,
        readout: (p) => `P(faulty | flagged) = ${fmt(flagPosterior(p), 3)}`,
        reveal: (p) => `You chose ${fmt(p, 3)}. 0.95p = 0.05(1 − p) gives p = 0.05: true and false flags then come in equal numbers.`,
        plot: { x: [0, 0.3], y: [0, 1], xLabel: 'fault rate p', yLabel: 'P(faulty | flagged)', series: () => [curve(flagPosterior, 0, 0.3)], dots: (p) => [[p, flagPosterior(p)]], guides: [0.5] },
        why: r`Bayes: $P(F\mid +)=\dfrac{P(+\mid F)P(F)}{P(+\mid F)P(F)+P(+\mid F^c)P(F^c)}$. When faults are rare, most flags are false alarms.`,
      }),
      sort('Prior, likelihood or posterior?', ['Prior', 'Likelihood', 'Posterior'], [
        ['P(faulty) before testing', 0],
        ['The fraction of items that are faulty', 0],
        ['P(flag | faulty)', 1],
        ['P(flag | good)', 1],
        ['P(faulty | flag)', 2],
        ['The updated belief after seeing the flag', 2],
      ], 'Posterior ∝ likelihood × prior.'),
      order('Order the steps of a Bayes calculation.', [
        'Write down the prior P(H) and P(not H)',
        'Write down the likelihoods P(E | H) and P(E | not H)',
        'Find P(E) by the law of total probability',
        'Divide: P(H | E) = P(E | H)P(H) / P(E)',
      ], 'The denominator is the total probability of the evidence.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'pt-u3-3-1',
    title: 'Mass on the Bars',
    intro: 'A probability mass function puts weights on values that add to one.',
    rounds: [
      dial({
        prompt: r`$p(k)=c\,k$ for $k=1,2,3,4$. Slide $c$ until $p$ is a valid PMF.`,
        label: 'c', range: [0, 0.3], step: 0.005, start: 0.2,
        value: (c) => 10 * c, target: 1, tol: 0.05,
        readout: (c) => `total mass = ${fmt(10 * c, 3)}`,
        reveal: (c) => `You chose ${fmt(c, 3)}. 1 + 2 + 3 + 4 = 10, so c = 0.1.`,
        plot: { x: [0.5, 4.5], y: [0, 1.2], xLabel: 'k', yLabel: 'p(k)', series: (c) => [bars([c, 2 * c, 3 * c, 4 * c], 1)] },
        why: r`A PMF must satisfy $p(k)\ge0$ and $\sum_k p(k)=1$.`,
      }),
      pick('Pick every valid PMF.', [
        ['p(0) = 0.5, p(1) = 0.5', true],
        [r`$p(k)=2^{-k}$ for $k=1,2,3,\dots$`, true],
        [r`$p(k)=\tfrac16$ for $k=1,\dots,6$`, true],
        ['p(1) = 0.7, p(2) = 0.7, p(3) = −0.4', false],
        [r`$p(k)=\tfrac1k$ for $k=1,2,3$`, false],
        ['p(0) = 0.2, p(1) = 0.3', false],
      ], r`$\sum 2^{-k}=1$; $1+\tfrac12+\tfrac13>1$; negative masses are never allowed.`),
      match('Match each random variable with its set of values.', [
        ['Number of heads in 3 tosses', '{0, 1, 2, 3}'],
        ['Sum of two dice', '{2, …, 12}'],
        ['Tosses until the first head', '{1, 2, 3, …}'],
        ['Indicator of rain tomorrow', '{0, 1}'],
      ], 'A random variable is a function from outcomes to numbers; its support is the set of values it can take.'),
    ],
  },
  {
    id: 'pt-u3-3-2',
    title: 'The Density Shaper',
    intro: 'For continuous variables, probability is area.',
    rounds: [
      dial({
        prompt: r`$f(x)=c\,x$ on $[0,2]$ and 0 elsewhere. Slide $c$ until the area under $f$ is 1.`,
        label: 'c', range: [0, 1.5], step: 0.01, start: 1.2,
        value: (c) => 2 * c, target: 1, tol: 0.05,
        readout: (c) => `area = ½ · 2 · 2c = ${fmt(2 * c, 3)}`,
        reveal: (c) => `You chose ${fmt(c, 2)}. The area is 2c, so c = ½.`,
        plot: { x: [0, 2.2], y: [0, 3.2], xLabel: 'x', yLabel: 'f(x)', series: (c) => [[[0, 0], [2, 2 * c], [2, 0]]] },
        why: r`A density satisfies $f\ge0$ and $\int f=1$. Here $\int_0^2 cx\,dx=2c$.`,
      }),
      pick('Pick every true statement about a continuous random variable with density f.', [
        ['P(X = a) = 0 for every a', true],
        ['f(x) can be larger than 1', true],
        ['Probabilities are areas under f', true],
        ['f(x) is the probability that X = x', false],
        ['f(x) can never exceed 1', false],
        ['The total area under f can be any positive number', false],
      ], r`$f(x)\,dx$ is the probability of a tiny interval. Uniform(0, ½) has density 2.`),
      sort('Discrete or continuous?', ['Discrete', 'Continuous'], [
        ['Emails received in an hour', 0],
        ['Defective parts in a batch of 50', 0],
        ['The face shown by a die', 0],
        ['Waiting time for a bus', 1],
        ['Height of a randomly chosen adult', 1],
        ['Exact voltage of a battery', 1],
      ], 'Counts are discrete; measurements on a continuum are modelled as continuous.'),
    ],
  },
  {
    id: 'pt-u3-3-3',
    title: 'Staircase and Ramp',
    intro: 'The CDF accumulates probability from the left.',
    rounds: [
      dial({
        prompt: r`$X$ has CDF $F(x)=x^2$ on $[0,1]$. Slide $x$ to the **median**, where $F(x)=\tfrac12$.`,
        label: 'x', range: [0, 1], step: 0.005, start: 0.2,
        value: (x) => x * x, target: 0.5, tol: 0.02,
        readout: (x) => `F(x) = ${fmt(x * x, 4)}`,
        reveal: (x) => `You chose ${fmt(x, 3)}. x² = ½ gives x = 1/√2 ≈ 0.7071.`,
        plot: { x: [0, 1], y: [0, 1], xLabel: 'x', yLabel: 'F(x)', series: () => [curve((x) => x * x, 0, 1)], dots: (x) => [[x, x * x]], guides: [0.5] },
        why: r`A quantile $q_p$ solves $F(q_p)=p$; the median is $q_{0.5}$.`,
      }),
      sort('Could this be a CDF?', ['Can be a CDF', 'Cannot be a CDF'], [
        ['Rises from 0 to 1 and is right-continuous', 0],
        ['A staircase rising from 0 to 1', 0],
        [r`$F(x)=1-e^{-x}$ for $x\ge0$, 0 before`, 0],
        ['Decreases somewhere', 1],
        [r`Tends to 2 as $x\to\infty$`, 1],
        ['Takes the value −0.1', 1],
      ], 'A CDF is non-decreasing, right-continuous, with limits 0 at −∞ and 1 at +∞.'),
      match('Match each probability with its CDF expression.', [
        [r`$P(X\le b)$`, r`$F(b)$`],
        [r`$P(X>b)$`, r`$1-F(b)$`],
        [r`$P(a<X\le b)$`, r`$F(b)-F(a)$`],
        ['The median m', r`$F(m)=\tfrac12$`],
      ], 'Everything about a distribution can be read from its CDF.'),
    ],
  },
  {
    id: 'pt-u3-3-4',
    title: 'Stretch the Variable',
    intro: 'Push a distribution through a function and track where the probability goes.',
    rounds: [
      dial({
        prompt: r`$U\sim\text{Uniform}(0,1)$ and $Y=-\ln U$, so $P(Y\le y)=1-e^{-y}$. Slide $y$ to the median of $Y$.`,
        label: 'y', range: [0, 3], step: 0.01, start: 2,
        value: (y) => 1 - exp(-y), target: 0.5, tol: 0.02,
        readout: (y) => `P(Y ≤ y) = ${fmt(1 - exp(-y), 4)}`,
        reveal: (y) => `You chose ${fmt(y, 2)}. 1 − e^(−y) = ½ gives y = ln 2 ≈ 0.693.`,
        plot: { x: [0, 3], y: [0, 1], xLabel: 'y', yLabel: 'P(Y ≤ y)', series: () => [curve((y) => 1 - exp(-y), 0, 3)], dots: (y) => [[y, 1 - exp(-y)]], guides: [0.5] },
        why: r`$P(-\ln U\le y)=P(U\ge e^{-y})=1-e^{-y}$: $Y$ is Exponential(1). This is how computers turn uniform numbers into exponential ones.`,
      }),
      order('Order the CDF method for Y = g(X).', [
        r`Write $F_Y(y)=P(Y\le y)$`,
        r`Rewrite the event in terms of $X$: $P(g(X)\le y)$`,
        r`Evaluate it with the CDF of $X$`,
        r`Differentiate to get $f_Y(y)$`,
      ], 'Work with probabilities first, densities last.'),
      pick(r`$X\sim\text{Uniform}(0,1)$ and $Y=2X$. Pick every true statement.`, [
        [r`$Y\sim\text{Uniform}(0,2)$`, true],
        [r`$f_Y(y)=\tfrac12 f_X(y/2)$`, true],
        [r`$P(Y\le1)=\tfrac12$`, true],
        [r`$f_Y(y)=f_X(y/2)$`, false],
        [r`$Y$ has the same density as $X$`, false],
        [r`$Y$ takes values in $[0,1]$`, false],
      ], r`Stretching by 2 halves the density: $f_Y(y)=f_X(y/2)\,\big|\tfrac{d}{dy}\tfrac y2\big|$.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'pt-u4-4-1',
    title: 'Bars of Chance',
    intro: 'Each discrete family comes with a story.',
    rounds: [
      dial({
        prompt: r`$X\sim\text{Poisson}(\lambda)$. Slide $\lambda$ until $P(X=0)=e^{-2}\approx0.1353$.`,
        label: 'λ', range: [0.2, 5], step: 0.05, start: 4,
        value: (l) => poisson(0, l), target: exp(-2), tol: 0.01,
        readout: (l) => `P(X = 0) = ${fmt(poisson(0, l), 4)}`,
        reveal: (l) => `You chose λ = ${fmt(l, 2)}. e^(−λ) = e^(−2) gives λ = 2.`,
        plot: { x: [-0.5, 10.5], y: [0, 0.85], xLabel: 'k', yLabel: 'P(X = k)', series: (l) => [bars(Array.from({ length: 11 }, (_, k) => poisson(k, l)))] },
        why: r`$P(X=k)=e^{-\lambda}\lambda^k/k!$; the mean and the variance are both $\lambda$.`,
      }),
      match('Match each story with its distribution.', [
        ['Heads in 10 fair tosses', 'Binomial(10, ½)'],
        ['Tosses until the first head', 'Geometric(½)'],
        ['Typos on a page: rare and independent', 'Poisson(λ)'],
        ['One trial: success or failure', 'Bernoulli(p)'],
      ], 'Binomial counts successes in a fixed number of trials; geometric waits for the first; Poisson counts rare events.'),
      pick('Pick every condition the binomial model needs.', [
        ['A fixed number n of trials', true],
        ['Each trial is a success or a failure', true],
        ['The same success probability p every trial', true],
        ['Independent trials', true],
        ['The number of trials is random', false],
        ['p changes after each success', false],
      ], 'If any condition fails, the binomial formula can be badly wrong, as when drawing without replacement from a small batch.'),
    ],
  },
  {
    id: 'pt-u4-4-2',
    title: 'Shading the Bell',
    intro: 'Uniform, exponential and normal: the continuous workhorses.',
    rounds: [
      shadeNormal({
        prompt: r`$Z\sim N(0,1)$. Drag the cut-off until the right tail holds **0.0228**.`,
        mu: 0, sigma: 1, side: 'right', target: 0.0228, start: 0.5, tol: 0.005, xLabel: 'z',
        why: r`$P(Z>2)\approx0.0228$: the normal puts about 95% within two standard deviations.`,
      }),
      dial({
        prompt: r`Waiting time $T$ is exponential with mean 2 minutes, so $P(T>t)=e^{-t/2}$. Slide $t$ until $P(T>t)=e^{-1}$.`,
        label: 't', unit: 'min', range: [0, 6], step: 0.05, start: 0.5,
        value: (t) => exp(-t / 2), target: exp(-1), tol: 0.02,
        readout: (t) => `P(T > t) = ${fmt(exp(-t / 2), 4)}`,
        reveal: (t) => `You chose ${fmt(t, 2)} min. e^(−t/2) = e^(−1) at t = 2: one mean.`,
        plot: { x: [0, 6], y: [0, 1], xLabel: 't (min)', yLabel: 'P(T > t)', series: () => [curve((t) => exp(-t / 2), 0, 6)], dots: (t) => [[t, exp(-t / 2)]] },
        why: r`An exponential with rate $\lambda$ has $P(T>t)=e^{-\lambda t}$ and mean $1/\lambda$. About 37% of waits exceed the mean.`,
      }),
      pick('Pick every true statement.', [
        [r`Exponential: $P(T>s+t\mid T>s)=P(T>t)$`, true],
        [r`If $X\sim N(\mu,\sigma^2)$ then $(X-\mu)/\sigma\sim N(0,1)$`, true],
        [r`Uniform$(a,b)$ has mean $(a+b)/2$`, true],
        ['The normal distribution is memoryless', false],
        [r`Uniform$(0,1)$ has variance $\tfrac12$`, false],
        ['An exponential variable can be negative', false],
      ], r`Only the exponential (among continuous laws) is memoryless. Uniform(0, 1) has variance $\tfrac1{12}$.`),
    ],
  },
  {
    id: 'pt-u4-4-3',
    title: 'The Prior Mixer',
    intro: 'Gamma adds waiting times; beta describes unknown proportions.',
    rounds: [
      dial({
        prompt: r`A proportion has a Beta$(a,4)$ distribution. Slide $a$ until its mean is $\tfrac23$.`,
        label: 'a', range: [1, 20], step: 1, start: 2,
        value: (a) => a / (a + 4), target: 2 / 3, tol: 0.02,
        readout: (a) => `mean = ${a}/(${a} + 4) = ${fmt(a / (a + 4), 4)}`,
        reveal: (a) => `You chose a = ${a}. a/(a + 4) = 2/3 gives a = 8.`,
        plot: { x: [0, 1], y: [0, 6], xLabel: 'proportion', yLabel: 'density', series: (a) => [curve(beta4(a), 0, 1)] },
        why: r`Beta$(a,b)$ has mean $a/(a+b)$. Larger $a+b$ gives a narrower curve: more information.`,
      }),
      match('Match each fact.', [
        [r`Gamma$(1,\lambda)$`, r`Exponential$(\lambda)$`],
        [r`Sum of $k$ independent Exponential$(\lambda)$`, r`Gamma$(k,\lambda)$`],
        [r`Beta$(1,1)$`, r`Uniform$(0,1)$`],
        [r`Mean of Beta$(a,b)$`, r`$a/(a+b)$`],
      ], 'Gamma is the waiting time for the k-th event of a Poisson process; beta lives on [0, 1].'),
      sort('Gamma or beta?', ['Gamma', 'Beta'], [
        ['Total time for 3 independent service steps', 0],
        ['Waiting time until the 5th arrival', 0],
        ['A positive, right-skewed rainfall total', 0],
        ['Unknown success rate of a free-throw shooter', 1],
        ['Fraction of a day that is sunny', 1],
        ['Share of votes for a candidate', 1],
      ], 'Gamma lives on (0, ∞); beta lives on (0, 1).'),
    ],
  },
];
