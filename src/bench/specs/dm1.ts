import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const R = Math.round;

/** Rows of a truth table with n variables. */
export const truthRows = (n: number) => 2 ** R(n);
/** Sum of the first n odd numbers. */
export const oddSum = (n: number) => {
  let s = 0;
  for (let k = 1; k <= R(n); k++) s += 2 * k - 1;
  return s;
};
/** Tower of Hanoi moves for n discs, by the recurrence hₙ = 2hₙ₋₁ + 1. */
export const hanoi = (n: number) => {
  let h = 0;
  for (let k = 1; k <= R(n); k++) h = 2 * h + 1;
  return h;
};
/** Handshakes among n people, C(n, 2). */
export const handshakes = (n: number) => (R(n) * (R(n) - 1)) / 2;
/** People needed to guarantee k sharing a birth month. */
export const monthGuarantee = (k: number) => 12 * (R(k) - 1) + 1;
/** Dₙ/n!, the share of permutations of n with no fixed point. */
export const derangeShare = (n: number) => {
  let s = 0;
  let f = 1;
  for (let k = 0; k <= R(n); k++) {
    if (k > 0) f *= k;
    s += (k % 2 ? -1 : 1) / f;
  }
  return s;
};
/** Coefficient of xⁿ in 1/(1 − x)³, C(n + 2, 2). */
export const multisetCoeff = (n: number) => ((R(n) + 2) * (R(n) + 1)) / 2;

/** Discrete Mathematics benches, units 1–2. */
export const DM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'dm-u1-1-1',
    title: 'Rows of a Truth Table',
    intro: 'Every variable doubles the number of rows.',
    rounds: [
      dial({
        prompt: 'Slide the number of variables until the truth table has **64** rows.',
        label: 'variables', range: [1, 10], step: 1, start: 2,
        value: truthRows, target: 64, tol: 1,
        readout: (n) => `rows = 2^${R(n)} = ${truthRows(n)}`,
        reveal: (n) => `You chose ${R(n)}. Six variables give 2⁶ = 64 rows, and 2⁶⁴ different Boolean functions.`,
        why: 'Each variable is true or false, independently.',
      }),
      sort('Tautology or not?', ['Tautology', 'Not a tautology'], [
        [r`$P\vee\neg P$`, 0], [r`$(P\to Q)\leftrightarrow(\neg Q\to\neg P)$`, 0], [r`$\neg(P\wedge Q)\leftrightarrow(\neg P\vee\neg Q)$`, 0], [r`$((P\to Q)\wedge P)\to Q$`, 0],
        [r`$P\to Q$`, 1], [r`$(P\to Q)\to(Q\to P)$`, 1], [r`$P\wedge\neg P$`, 1], [r`$(P\vee Q)\to P$`, 1],
      ], 'Check every row: a tautology is true in all of them.'),
    ],
  },
  {
    id: 'dm-u1-1-2',
    title: 'Squares from Odd Numbers',
    intro: 'A direct proof: the first n odd numbers add up to n².',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $1+3+5+\dots+(2n-1)$ is **144**.`,
        label: 'n', range: [1, 30], step: 1, start: 3,
        value: oddSum, target: 144, tol: 1,
        readout: (n) => `1 + 3 + ⋯ + ${2 * R(n) - 1} = ${oddSum(n)}`,
        reveal: (n) => `You chose ${R(n)}. Twelve odd numbers make 12² = 144: each new odd number 2n − 1 adds an L-shaped border to an (n − 1) × (n − 1) square.`,
        why: 'Adding 2n − 1 turns (n − 1)² into n².',
      }),
      match('Match each claim with the strategy usually used to prove or refute it.', [
        ['√2 is irrational', 'Contradiction'],
        ['If n² is even then n is even', 'Contrapositive'],
        ['The square of an odd number is odd', 'Direct proof'],
        ['n² + n + 41 is always prime', 'Counterexample'],
      ], 'Irrationality is a “not”, so assume the opposite; the n² claim is easiest from n odd; n = 40 refutes the last.'),
    ],
  },
  {
    id: 'dm-u1-1-3',
    title: 'Towers of Discs',
    intro: 'The Tower of Hanoi needs hₙ = 2hₙ₋₁ + 1 moves.',
    rounds: [
      dial({
        prompt: 'Slide the number of discs until the Tower of Hanoi needs **255** moves.',
        label: 'discs', range: [1, 15], step: 1, start: 3,
        value: hanoi, target: 255, tol: 1,
        readout: (n) => `moves = ${hanoi(n)}`,
        reveal: (n) => `You chose ${R(n)}. Eight discs need 2⁸ − 1 = 255 moves; induction proves hₙ = 2ⁿ − 1.`,
        why: 'Move n − 1 discs aside, the largest across, and the n − 1 back.',
      }),
      order('Put the parts of a proof by induction in order.', [
        'State the claim P(n) for n ≥ n₀',
        'Prove the base case P(n₀)',
        'Assume P(k) for some k ≥ n₀',
        'Deduce P(k + 1)',
        'Conclude that P(n) holds for every n ≥ n₀',
      ], 'Base case, then the step from k to k + 1.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'dm-u2-2-1',
    title: 'Counting Handshakes',
    intro: 'Each handshake is an unordered pair: C(n, 2).',
    rounds: [
      dial({
        prompt: 'Everyone at a meeting shakes hands with everyone else once. Slide the number of people until there are **45** handshakes.',
        label: 'people', range: [2, 30], step: 1, start: 4,
        value: handshakes, target: 45, tol: 0.5,
        readout: (n) => `C(${R(n)}, 2) = ${handshakes(n)}`,
        reveal: (n) => `You chose ${R(n)}. Ten people make C(10, 2) = 45 handshakes; ordered pairs would double it to 90.`,
        why: 'A handshake is an unordered pair of people.',
      }),
      match('Match each question with its count.', [
        ['Ways to line up 3 of 5 books', '60'],
        ['Committees of 3 from 5 people', '10'],
        ['Binary strings of length 5', '32'],
        ['Ways to line up all 5 books', '120'],
      ], 'P(5, 3) = 60, C(5, 3) = 10, 2⁵ = 32, 5! = 120.'),
    ],
  },
  {
    id: 'dm-u2-2-2',
    title: 'Crowded Months',
    intro: 'N people in 12 months put at least ⌈N/12⌉ in one month.',
    rounds: [
      dial({
        prompt: 'A room has **37** people. Slide $k$ to the largest number that must share a birth month.',
        label: 'k', range: [1, 10], step: 1, start: 1,
        value: monthGuarantee, target: 37, tol: 0.5,
        readout: (k) => `${R(k)} sharing a month needs ${monthGuarantee(k)} people`,
        reveal: (k) => `You chose ${R(k)}. 12 · 3 + 1 = 37 people force 4 into one month, since 3 per month holds only 36.`,
        why: 'k per month is guaranteed once there are 12(k − 1) + 1 people.',
      }),
      pick('Pick every statement that the pigeonhole principle guarantees.', [
        ['Among 13 people, two share a birth month', true],
        ['Among 367 people, two share a birthday', true],
        ['Among 3 integers, two have an even sum', true],
        ['Among 5 integers, two differ by a multiple of 4', true],
        ['Among 10 people, two share a birthday', false],
        ['Among 4 integers, two differ by a multiple of 4', false],
      ], 'Boxes: 12 months, 366 days, 2 parities, 4 remainders. 10 people and 366 days, or 4 integers and 4 remainders, can all differ.'),
    ],
  },
  {
    id: 'dm-u2-2-3',
    title: 'Nobody Gets Their Own',
    intro: 'Inclusion–exclusion counts derangements: Dₙ/n! = Σ(−1)ᵏ/k!.',
    rounds: [
      dial({
        prompt: 'Slide $n$ until the share of permutations with no fixed point is **0.3667** (to four places).',
        label: 'n', range: [1, 12], step: 1, start: 2,
        value: derangeShare, target: derangeShare(5), tol: 0.0005,
        readout: (n) => `Dₙ/n! = ${derangeShare(n).toFixed(5)}`,
        reveal: (n) => `You chose ${R(n)}. n = 5 gives 44/120 ≈ 0.3667; the shares alternate around 1/e ≈ 0.3679 and close in fast.`,
        why: 'Subtract permutations fixing a point, add back those fixing two, and so on.',
      }),
      match('Match each count with its value.', [
        ['Integers 1–30 divisible by 2 or 3', '20'],
        ['Integers 1–30 divisible by 2, 3 or 5', '22'],
        ['Derangements of 4 objects', '9'],
        ['Functions from a 4-set onto a 2-set', '14'],
      ], '15 + 10 − 5; 15 + 10 + 6 − 5 − 3 − 2 + 1; 24 − 24 + 12 − 4 + 1; 2⁴ − 2.'),
    ],
  },
  {
    id: 'dm-u2-2-4',
    title: 'Coefficients that Count',
    intro: 'The coefficient of xⁿ in 1/(1 − x)³ counts ways to split n into 3 ordered parts.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until the coefficient of $x^n$ in $\frac1{(1-x)^3}$ is **66**.`,
        label: 'n', range: [0, 30], step: 1, start: 2,
        value: multisetCoeff, target: 66, tol: 0.5,
        readout: (n) => `C(${R(n)} + 2, 2) = ${multisetCoeff(n)}`,
        reveal: (n) => `You chose ${R(n)}. n = 10 gives C(12, 2) = 66, the solutions of x₁ + x₂ + x₃ = 10 in non-negative integers.`,
        why: 'Stars and bars, encoded as a product of three geometric series.',
      }),
      match('Match each generating function with its sequence.', [
        [r`$\frac1{1-x}$`, '1, 1, 1, 1, …'],
        [r`$\frac1{1-2x}$`, '1, 2, 4, 8, …'],
        [r`$\frac1{(1-x)^2}$`, '1, 2, 3, 4, …'],
        [r`$\frac x{1-x-x^2}$`, '0, 1, 1, 2, 3, 5, …'],
      ], 'Geometric series, its square, and the Fibonacci numbers.'),
    ],
  },
];
