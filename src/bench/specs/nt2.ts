import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { powMod } from './nt1';

const r = String.raw;

/** Sum of the positive divisors. */
export function sigma(n: number): number {
  let s = 0;
  for (let d = 1; d <= n; d++) if (n % d === 0) s += d;
  return s;
}
/** Multiplicative order of a mod m (assumes gcd(a, m) = 1). */
export function ordMod(a: number, m: number): number {
  let p = a % m;
  let k = 1;
  while (p !== 1) {
    p = (p * a) % m;
    k++;
    if (k > m) return 0;
  }
  return k;
}
/** x² − 2y² with x the nearest integer to y√2. */
export const pellGap = (y: number) => Math.round(Math.SQRT2 * y) ** 2 - 2 * y * y;

/** Number Theory benches, units 3–4. */
export const NT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'nt-u3-3-1',
    title: 'The Perfect Number Search',
    intro: 'Divisor sums: σ(n) = 2n marks a perfect number.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $\sigma(n)-2n=0$, that is, until $n$ is perfect.`,
        label: 'n', range: [2, 100], step: 1, start: 2,
        value: (n) => sigma(n) - 2 * n, target: 0, tol: 0.5,
        readout: (n) => `σ(${n}) − 2·${n} = ${sigma(n)} − ${2 * n} = ${sigma(n) - 2 * n}`,
        reveal: (n) => `You chose ${n}. The perfect numbers up to 100 are 6 = 1 + 2 + 3 and 28 = 1 + 2 + 4 + 7 + 14.`,
        why: r`Euclid–Euler: even perfect numbers are $2^{p-1}(2^p-1)$ with $2^p-1$ prime; $p=2,3$ give 6 and 28.`,
      }),
      match(r`Match each $n$ with $\varphi(n)$.`, [
        ['9', '6'],
        ['10', '4'],
        ['16', '8'],
        ['13', '12'],
        ['25', '20'],
      ], r`$\varphi(p^k)=p^k-p^{k-1}$, and $\varphi$ is multiplicative.`),
    ],
  },
  {
    id: 'nt-u3-3-2',
    title: 'The Generator Test',
    intro: 'A primitive root’s powers visit every unit.',
    rounds: [
      dial({
        prompt: r`Slide $g$ until its order mod 13 is the full **12**, making $g$ a primitive root.`,
        label: 'g', range: [2, 12], step: 1, start: 3,
        value: (g) => ordMod(g, 13), target: 12, tol: 0.5,
        readout: (g) => `ord₁₃(${g}) = ${ordMod(g, 13)}`,
        reveal: (g) => `You chose ${g}. The primitive roots mod 13 are 2, 6, 7 and 11: φ(12) = 4 of them.`,
        why: r`Orders divide 12; a primitive root has $g^{6}\not\equiv1$ and $g^{4}\not\equiv1$.`,
      }),
      sort('Primitive root mod 7 or not?', ['Primitive root', 'Not'], [
        ['3', 0], ['5', 0],
        ['1', 1], ['2', 1], ['4', 1], ['6', 1],
      ], r`Orders mod 7: $\mathrm{ord}(2)=\mathrm{ord}(4)=3$, $\mathrm{ord}(6)=2$, $\mathrm{ord}(3)=\mathrm{ord}(5)=6$.`),
    ],
  },
  {
    id: 'nt-u3-3-3',
    title: 'The Square Finder',
    intro: 'Half the nonzero residues mod p are squares.',
    rounds: [
      dial({
        prompt: r`Slide $x$ until $x^2\equiv10\pmod{13}$.`,
        label: 'x', range: [0, 12], step: 1, start: 0,
        value: (x) => (x * x) % 13, target: 10, tol: 0.5,
        readout: (x) => `${x}² = ${x * x} ≡ ${(x * x) % 13} (mod 13)`,
        reveal: (x) => `You chose ${x}. 6² = 36 ≡ 10 and 7² = 49 ≡ 10: x and −x always share a square.`,
        why: r`Euler’s criterion: $10^{6}\equiv1\pmod{13}$, so 10 is a quadratic residue.`,
      }),
      sort('Quadratic residue mod 11 or not?', ['Residue', 'Non-residue'], [
        ['1', 0], ['3', 0], ['4', 0], ['5', 0], ['9', 0],
        ['2', 1], ['6', 1], ['7', 1], ['8', 1], ['10', 1],
      ], r`The squares mod 11 are $1,4,9,16\equiv5,25\equiv3$: five residues, $(11-1)/2$.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'nt-u4-4-1',
    title: 'The Stamp Counter',
    intro: 'Linear Diophantine equations and the coin problem.',
    rounds: [
      dial({
        prompt: r`Pay 100 cents with 7-cent and 11-cent stamps. Slide the number $y$ of 11-cent stamps until the rest, $100-11y$, is a multiple of 7.`,
        label: 'y', range: [0, 9], step: 1, start: 0,
        value: (y) => (100 - 11 * y) % 7, target: 0, tol: 0.5,
        readout: (y) => `100 − 11·${y} = ${100 - 11 * y} ≡ ${(100 - 11 * y) % 7} (mod 7)`,
        reveal: (y) => `You chose ${y}. y = 4 leaves 56 = 7 · 8, so 8 seven-cent and 4 eleven-cent stamps.`,
        why: r`$7x+11y=100$ is solvable since $\gcd(7,11)=1$; nonnegative solutions differ by $(11,-7)$, so this one is unique.`,
      }),
      pick('With only 5-cent and 7-cent coins, pick every amount you can pay exactly.', [
        ['12', true],
        ['19', true],
        ['24', true],
        ['31', true],
        ['13', false],
        ['16', false],
        ['18', false],
        ['23', false],
      ], r`Every amount above $5\cdot7-5-7=23$ is payable; 23 is the largest that is not.`),
    ],
  },
  {
    id: 'nt-u4-4-2',
    title: 'The Pell Ladder',
    intro: 'Continued fractions of √2 solve x² − 2y² = ±1.',
    rounds: [
      dial({
        prompt: r`Slide $y$; $x$ is the whole number nearest $y\sqrt2$. Find a $y$ with $x^2-2y^2=+1$.`,
        label: 'y', range: [1, 15], step: 1, start: 1,
        value: pellGap, target: 1, tol: 0.5,
        readout: (y) => `x = ${Math.round(Math.SQRT2 * y)}: x² − 2y² = ${pellGap(y)}`,
        reveal: (y) => `You chose ${y}. (3, 2) and (17, 12) solve Pell’s equation; (1, 1) and (7, 5) give −1. These pairs are the convergents of √2.`,
        why: r`The convergents $p/q$ of $\sqrt2$ satisfy $p^2-2q^2=\pm1$, alternating in sign.`,
      }),
      match('Match each continued fraction with its value.', [
        [r`$[2;3,4]$`, r`$\frac{30}{13}$`],
        [r`$[1;1,1,1]$`, r`$\frac53$`],
        [r`$[3;7]$`, r`$\frac{22}7$`],
        [r`$[0;2,2]$`, r`$\frac25$`],
      ], 'Evaluate from the innermost term outwards.'),
    ],
  },
  {
    id: 'nt-u4-4-3',
    title: 'The RSA Workshop',
    intro: 'Build a toy RSA key and see why it works.',
    rounds: [
      dial({
        prompt: r`With $p=5$, $q=11$ and $e=3$, $\varphi(n)=40$. Slide $d$ until $3d\equiv1\pmod{40}$.`,
        label: 'd', range: [1, 39], step: 1, start: 1,
        value: (d) => (3 * d) % 40, target: 1, tol: 0.5,
        readout: (d) => `3 · ${d} = ${3 * d} ≡ ${(3 * d) % 40} (mod 40);  check: 2^3 = 8, 8^${d} mod 55 = ${powMod(8, d, 55)}`,
        reveal: (d) => `You chose ${d}. d = 27: encrypting m = 2 gives 8, and 8²⁷ mod 55 = 2 returns the message.`,
        why: r`$ed\equiv1\pmod{\varphi(n)}$ makes $m^{ed}\equiv m\pmod n$ by Euler’s theorem.`,
      }),
      order('Put the RSA steps in order.', [
        r`Choose secret primes $p$ and $q$`,
        r`Compute $n=pq$ and $\varphi(n)=(p-1)(q-1)$`,
        r`Choose $e$ with $\gcd(e,\varphi(n))=1$`,
        r`Compute $d\equiv e^{-1}\pmod{\varphi(n)}$`,
        r`Publish $(n,e)$; the sender computes $c\equiv m^e\pmod n$`,
        r`The receiver computes $m\equiv c^d\pmod n$`,
      ], 'Key generation, then encryption with the public key, then decryption with the private key.'),
    ],
  },
];
