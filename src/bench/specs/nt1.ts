import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** Number of positive divisors. */
export function tau(n: number): number {
  let c = 0;
  for (let d = 1; d <= n; d++) if (n % d === 0) c++;
  return c;
}
/** Primality by trial division. */
export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
/** π(x), the number of primes up to x. */
export function primePi(x: number): number {
  let c = 0;
  for (let k = 2; k <= x; k++) if (isPrime(k)) c++;
  return c;
}
/** a^k mod m by repeated multiplication. */
export function powMod(a: number, k: number, m: number): number {
  let p = 1 % m;
  for (let i = 0; i < k; i++) p = (p * a) % m;
  return p;
}
/** How many of x ≡ 2 (mod 3), x ≡ 3 (mod 4), x ≡ 4 (mod 5) hold. */
export const lockHits = (x: number) => Number(x % 3 === 2) + Number(x % 4 === 3) + Number(x % 5 === 4);

/** Number Theory benches, units 1–2. */
export const NT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'nt-u1-1-1',
    title: 'The Remainder Machine',
    intro: 'Every division leaves a unique quotient and remainder.',
    rounds: [
      dial({
        prompt: 'Slide the divisor b until 100 leaves a remainder of exactly **2**.',
        label: 'b', range: [3, 20], step: 1, start: 3,
        value: (b) => 100 % b, target: 2, tol: 0.5,
        readout: (b) => `100 = ${Math.floor(100 / b)} · ${b} + ${100 % b}`,
        reveal: (b) => `You chose ${b}. The remainder is 2 exactly when b divides 98 = 2 · 7²: b = 7 or 14 in this range.`,
        why: r`$100=qb+r$ with $r=2$ means $b\mid 98$ and $b>2$.`,
      }),
      order('Convert 2026 to base 7 by repeated division.', [
        r`$2026=289\cdot7+3$`,
        r`$289=41\cdot7+2$`,
        r`$41=5\cdot7+6$`,
        r`$5=0\cdot7+5$`,
        r`Read the remainders from last to first: $(5623)_7$`,
      ], 'Each division peels off the next base-7 digit, starting with the units digit.'),
    ],
  },
  {
    id: 'nt-u1-1-2',
    title: 'Euclid’s Staircase',
    intro: 'Euclid’s algorithm finds a gcd by repeated division.',
    rounds: [
      dial({
        prompt: r`Slide $b$ until $\gcd(84,b)=12$.`,
        label: 'b', range: [1, 60], step: 1, start: 10,
        value: (b) => gcd(84, b), target: 12, tol: 0.5,
        readout: (b) => `gcd(84, ${b}) = ${gcd(84, b)}`,
        reveal: (b) => `You chose ${b}. Since 84 = 12 · 7, the gcd is 12 for multiples of 12 that are not multiples of 84: 12, 24, 36, 48, 60.`,
        why: r`$\gcd(84,b)=12$ needs $12\mid b$ and $\gcd(7,b/12)=1$.`,
      }),
      order(r`Run Euclid’s algorithm on $\gcd(1071,462)$.`, [
        r`$1071=2\cdot462+147$`,
        r`$462=3\cdot147+21$`,
        r`$147=7\cdot21+0$`,
        r`The last nonzero remainder is the gcd: 21`,
      ], r`$\gcd(a,b)=\gcd(b,a\bmod b)$ at every step.`),
    ],
  },
  {
    id: 'nt-u1-1-3',
    title: 'The Factor Sieve',
    intro: 'The prime factorisation decides everything about the divisors.',
    rounds: [
      dial({
        prompt: 'Slide n until it has exactly **10** positive divisors.',
        label: 'n', range: [2, 60], step: 1, start: 2,
        value: tau, target: 10, tol: 0.5,
        readout: (n) => `τ(${n}) = ${tau(n)}`,
        reveal: (n) => `You chose ${n}. 48 = 2⁴ · 3 gives τ = 5 · 2 = 10; it is the only such n up to 60.`,
        why: r`$\tau(p^aq^b)=(a+1)(b+1)$, and $10=5\cdot2$ or $10$.`,
      }),
      match('Match each number with its prime factorisation.', [
        ['360', r`$2^3\cdot3^2\cdot5$`],
        ['1001', r`$7\cdot11\cdot13$`],
        ['2310', r`$2\cdot3\cdot5\cdot7\cdot11$`],
        ['30031', r`$59\cdot509$`],
      ], r`$30031=2\cdot3\cdot5\cdot7\cdot11\cdot13+1$ is not prime: a Euclid number need not be prime.`),
    ],
  },
  {
    id: 'nt-u1-1-4',
    title: 'Counting Primes',
    intro: 'Primes thin out, roughly like 1/ln x.',
    rounds: [
      dial({
        prompt: r`Slide $x$ until $\pi(x)=25$.`,
        label: 'x', range: [10, 150], step: 10, start: 10,
        value: primePi, target: 25, tol: 0.5,
        readout: (x) => `π(${x}) = ${primePi(x)};  x/ln x ≈ ${(x / Math.log(x)).toFixed(1)}`,
        reveal: (x) => `You chose ${x}. There are 25 primes up to 100; x/ln x ≈ 21.7 undercounts, as it always does at this size.`,
        why: r`The prime number theorem says $\pi(x)\sim x/\ln x$, but the ratio approaches 1 slowly.`,
      }),
      pick('Pick every prime.', [
        ['97', true],
        ['101', true],
        ['89', true],
        ['113', true],
        ['91', false],
        ['51', false],
        ['87', false],
        ['119', false],
      ], r`$91=7\cdot13$, $51=3\cdot17$, $87=3\cdot29$, $119=7\cdot17$. Trial division up to $\sqrt n$ settles each.`),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'nt-u2-2-1',
    title: 'Casting Out Nines',
    intro: 'Divisibility tests are congruences in disguise.',
    rounds: [
      dial({
        prompt: 'Slide the last digit d so that the number 1234d is divisible by 9.',
        label: 'd', range: [0, 9], step: 1, start: 0,
        value: (d) => (10 + d) % 9, target: 0, tol: 0.5,
        readout: (d) => `digit sum 1+2+3+4+${d} = ${10 + d} ≡ ${(10 + d) % 9} (mod 9)`,
        reveal: (d) => `You chose ${d}. 12348 has digit sum 18, and 12348 = 9 · 1372.`,
        why: r`$10\equiv1\pmod9$, so a number is congruent to its digit sum.`,
      }),
      sort('Use the alternating digit sum: divisible by 11 or not?', ['Divisible by 11', 'Not divisible'], [
        ['121', 0], ['2728', 0], ['5005', 0], ['2024', 0],
        ['1234', 1], ['100', 1], ['999', 1], ['2025', 1],
      ], r`$10\equiv-1\pmod{11}$, so alternate the signs of the digits from the right.`),
    ],
  },
  {
    id: 'nt-u2-2-2',
    title: 'The Inverse Hunt',
    intro: 'A modular inverse exists exactly when the gcd is 1.',
    rounds: [
      dial({
        prompt: r`Slide $x$ until $11x\equiv1\pmod{26}$.`,
        label: 'x', range: [1, 25], step: 1, start: 1,
        value: (x) => (11 * x) % 26, target: 1, tol: 0.5,
        readout: (x) => `11 · ${x} = ${11 * x} ≡ ${(11 * x) % 26} (mod 26)`,
        reveal: (x) => `You chose ${x}. 11 · 19 = 209 = 8 · 26 + 1, so 11⁻¹ ≡ 19: the key to undo an affine cipher with multiplier 11.`,
        why: r`Bézout: $\gcd(11,26)=1$, so an inverse exists and is unique mod 26.`,
      }),
      pick('Pick every congruence that has a solution.', [
        [r`$4x\equiv6\pmod{10}$`, true],
        [r`$6x\equiv9\pmod{15}$`, true],
        [r`$9x\equiv3\pmod{12}$`, true],
        [r`$14x\equiv7\pmod{21}$`, true],
        [r`$6x\equiv4\pmod9$`, false],
        [r`$8x\equiv3\pmod{12}$`, false],
        [r`$15x\equiv4\pmod{25}$`, false],
      ], r`$ax\equiv b\pmod n$ is solvable iff $\gcd(a,n)\mid b$.`),
    ],
  },
  {
    id: 'nt-u2-2-3',
    title: 'The Remainder Lock',
    intro: 'The Chinese remainder theorem glues coprime moduli together.',
    rounds: [
      dial({
        prompt: r`A lock opens at the $x$ with $x\equiv2\ (\mathrm{mod}\ 3)$, $x\equiv3\ (\mathrm{mod}\ 4)$ and $x\equiv4\ (\mathrm{mod}\ 5)$. Slide $x$ until all **3** conditions hold.`,
        label: 'x', range: [0, 59], step: 1, start: 0,
        value: lockHits, target: 3, tol: 0.5,
        readout: (x) => `${x} mod 3 = ${x % 3}, mod 4 = ${x % 4}, mod 5 = ${x % 5}: ${lockHits(x)} of 3 hold`,
        reveal: (x) => `You chose ${x}. Each condition says x ≡ −1, so x ≡ −1 (mod 60): x = 59.`,
        why: 'With pairwise coprime moduli there is exactly one solution modulo their product, 60.',
      }),
      order(r`Solve $x\equiv2\pmod3$, $x\equiv3\pmod5$.`, [
        r`Write $x=2+3k$`,
        r`Substitute: $2+3k\equiv3\pmod5$, so $3k\equiv1$`,
        r`Since $3\cdot2=6\equiv1$, $k\equiv2\pmod5$`,
        r`So $x=2+3\cdot2=8$, and all solutions are $x\equiv8\pmod{15}$`,
      ], 'Substitute the first congruence into the second.'),
    ],
  },
  {
    id: 'nt-u2-2-4',
    title: 'Fermat’s Mirror',
    intro: 'Powers of a unit always return to 1.',
    rounds: [
      dial({
        prompt: r`Slide $k$ to the first exponent with $2^k\equiv1\pmod{11}$.`,
        label: 'k', range: [1, 12], step: 1, start: 1,
        value: (k) => powMod(2, k, 11), target: 1, tol: 0.5,
        readout: (k) => `2^${k} ≡ ${powMod(2, k, 11)} (mod 11)`,
        reveal: (k) => `You chose ${k}. The first return to 1 is at k = 10 = p − 1, as Fermat’s little theorem allows.`,
        why: r`Fermat: $a^{p-1}\equiv1\pmod p$ for $p\nmid a$; here the first return happens exactly at $p-1$.`,
      }),
      match('Match each power with its residue.', [
        [r`$3^{100}\bmod7$`, '4'],
        [r`$2^{100}\bmod13$`, '3'],
        [r`$5^{30}\bmod11$`, '1'],
        [r`$2^{90}\bmod91$`, '64'],
      ], r`Reduce the exponent mod $p-1$: $100\equiv4\pmod6$, $100\equiv4\pmod{12}$, $30\equiv0\pmod{10}$. 91 is not prime, so $2^{90}\not\equiv1$ proves it composite.`),
    ],
  },
];
