import type { BenchSpec } from '../types';
import { curve, dial } from './calcKit';
import { fmt, match, pick, sort } from './helpers';

const r = String.raw;

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

/** Euler’s φ. */
function phi(n: number): number {
  let c = 0;
  for (let k = 1; k <= n; k++) if (gcd(k, n) === 1) c++;
  return c;
}
/** Two-colour necklaces of n beads up to rotation (Burnside: average of 2^gcd(k, n)). */
export function necklaces(n: number): number {
  let s = 0;
  for (let k = 0; k < n; k++) s += 2 ** gcd(k, n);
  return s / n;
}
/** Partition numbers P(0..8): abelian groups of order pᵉ. */
export const PART = [1, 1, 2, 3, 5, 7, 11, 15, 22];
/** Units of ℤₙ. */
export const unitsCount = phi;
/** Characteristic of ℤ₃ × ℤₙ. */
export const charProduct = (n: number) => lcm(3, n);
/** Primitive elements of GF(2ⁿ): φ(2ⁿ − 1). */
export const primitiveCount = (n: number) => phi(2 ** n - 1);
/** Number of divisors of n (subfields of GF(2ⁿ)). */
export function subfieldCount(n: number): number {
  let c = 0;
  for (let d = 1; d <= n; d++) if (n % d === 0) c++;
  return c;
}
/** The quintic x⁵ − 4x + 2, irreducible with Galois group S₅. */
export const quintic = (x: number) => x ** 5 - 4 * x + 2;

/** Abstract Algebra benches, units 3–5. */
export const AA_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'aa-u3-3-1',
    title: 'The Necklace Workshop',
    intro: 'Burnside’s lemma counts patterns up to symmetry.',
    rounds: [
      dial({
        prompt: 'Two colours of bead. Slide the number of beads until there are exactly **14** different necklaces up to rotation.',
        label: 'beads', range: [1, 10], step: 1, start: 3,
        value: necklaces, target: 14, tol: 0.5,
        readout: (n) => `necklaces = (1/${n}) Σ 2^gcd(k, ${n}) = ${necklaces(n)}`,
        reveal: (n) => `You chose ${n}. With 6 beads: (64 + 2 + 4 + 8 + 4 + 2)/6 = 14.`,
        why: r`A rotation by $k$ steps fixes $2^{\gcd(k,n)}$ colourings; Burnside averages them.`,
      }),
      match('Match each action with an orbit and its stabiliser size.', [
        ['Rotations of a cube on its 6 faces', 'stabiliser of a face: 4'],
        ['Rotations of a cube on its 8 corners', 'stabiliser of a corner: 3'],
        ['Rotations of a cube on its 12 edges', 'stabiliser of an edge: 2'],
        ['Symmetries of a pentagon on its 5 vertices', 'stabiliser of a vertex: 2'],
      ], r`$|G|=|\text{orbit}|\cdot|\text{stabiliser}|$: $24=6\cdot4=8\cdot3=12\cdot2$ and $10=5\cdot2$.`),
    ],
  },
  {
    id: 'aa-u3-3-2',
    title: 'The Sylow Census',
    intro: 'Prime-power subgroups always exist, and their number is tightly controlled.',
    rounds: [
      dial({
        prompt: r`A group has order $648=2^3\cdot3^4$. Slide $k$ until $3^k$ is the order of a Sylow 3-subgroup.`,
        label: 'k', range: [0, 6], step: 1, start: 1,
        value: (k) => 3 ** k, target: 81, tol: 0.5,
        readout: (k) => `3^${k} = ${3 ** k}`,
        reveal: (k) => `You chose ${k}. The full power of 3 in 648 is 3⁴ = 81.`,
        why: r`A Sylow $p$-subgroup has the largest power of $p$ dividing $|G|$.`,
      }),
      pick(r`For a group of order 24, which values could $n_3$ take?`, [
        ['1', true],
        ['4', true],
        ['2', false],
        ['3', false],
        ['8', false],
        ['7', false],
      ], r`$n_3$ divides $8$ and $n_3\equiv1\pmod3$: only 1 and 4.`),
    ],
  },
  {
    id: 'aa-u3-3-3',
    title: 'The Abelian Catalogue',
    intro: 'Every finite abelian group is a product of cyclic groups of prime-power order.',
    rounds: [
      dial({
        prompt: r`Slide $e$ until there are exactly **7** abelian groups of order $2^e$.`,
        label: 'e', range: [1, 8], step: 1, start: 2,
        value: (e) => PART[e], target: 7, tol: 0.5,
        readout: (e) => `abelian groups of order 2^${e} = P(${e}) = ${PART[e]}`,
        reveal: (e) => `You chose ${e}. P(5) = 7: 5, 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1, 1+1+1+1+1.`,
        why: 'Abelian groups of order pᵉ correspond to partitions of e.',
      }),
      match('Match each order with its number of abelian groups.', [
        ['8', '3'],
        ['36', '4'],
        ['72', '6'],
        ['30', '1'],
      ], r`Multiply partition numbers of the exponents: $P(3)$, $P(2)^2$, $P(3)P(2)$, $1$.`),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'aa-u4-4-1',
    title: 'Units and Zero Divisors',
    intro: 'In ℤₙ every nonzero element is a unit or a zero divisor.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $\mathbb Z_n$ has exactly **8** units.`,
        label: 'n', range: [2, 30], step: 1, start: 7,
        value: unitsCount, target: 8, tol: 0.5,
        readout: (n) => `units of ℤ${n} = φ(${n}) = ${unitsCount(n)}`,
        reveal: (n) => `You chose ${n}. φ(n) = 8 for n = 15, 16, 20, 24 and 30.`,
        why: r`The units of $\mathbb Z_n$ are the residues coprime to $n$.`,
      }),
      sort(r`In $\mathbb Z_{12}$: unit or zero divisor?`, ['Unit', 'Zero divisor'], [
        ['1', 0], ['5', 0], ['7', 0], ['11', 0],
        ['2', 1], ['3', 1], ['4', 1], ['6', 1], ['9', 1],
      ], r`Coprime to 12 means a unit; otherwise multiply by $12/\gcd$ to get 0.`),
    ],
  },
  {
    id: 'aa-u4-4-2',
    title: 'Roots mod p',
    intro: 'Polynomials over finite fields: roots, factors and irreducibility.',
    rounds: [
      dial({
        prompt: r`Slide $a\in\mathbb Z_7$ to a root of $x^2-2$, that is, a square root of 2 mod 7.`,
        label: 'a', range: [0, 6], step: 1, start: 1,
        value: (a) => (a * a - 2 + 7) % 7, target: 0, tol: 0.5,
        readout: (a) => `${a}² − 2 mod 7 = ${(a * a - 2 + 7) % 7}`,
        reveal: (a) => `You chose ${a}. 3² = 9 ≡ 2 and 4² = 16 ≡ 2, so x² − 2 = (x − 3)(x − 4) in ℤ₇[x].`,
        why: r`By the remainder theorem, $a$ is a root exactly when $(x-a)$ divides the polynomial.`,
      }),
      pick(r`Pick every polynomial that is irreducible over $\mathbb Z_2$.`, [
        [r`$x^2+x+1$`, true],
        [r`$x^3+x+1$`, true],
        [r`$x^3+x^2+1$`, true],
        [r`$x^2+1$`, false],
        [r`$x^3+1$`, false],
        [r`$x^2+x$`, false],
      ], r`Degree ≤ 3: irreducible iff no root in $\{0,1\}$. $x^2+1=(x+1)^2$ and $x^3+1$ vanish at 1.`),
    ],
  },
  {
    id: 'aa-u4-4-3',
    title: 'The Characteristic Meter',
    intro: 'Integral domains, fields and the characteristic.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $\mathbb Z_3\times\mathbb Z_n$ has characteristic **12**.`,
        label: 'n', range: [1, 12], step: 1, start: 2,
        value: charProduct, target: 12, tol: 0.5,
        readout: (n) => `char = lcm(3, ${n}) = ${charProduct(n)}`,
        reveal: (n) => `You chose ${n}. lcm(3, n) = 12 for n = 4 and n = 12.`,
        why: 'The characteristic of a product is the lcm of the characteristics.',
      }),
      sort('Integral domain or not?', ['Integral domain', 'Not a domain'], [
        [r`$\mathbb Z$`, 0],
        [r`$\mathbb Z_{7}$`, 0],
        [r`$\mathbb Z[i]$`, 0],
        [r`$\mathbb Q[x]$`, 0],
        [r`$\mathbb Z_{6}$`, 1],
        [r`$\mathbb Z\times\mathbb Z$`, 1],
        [r`$2\times2$ real matrices`, 1],
      ], r`$2\cdot3=0$ in $\mathbb Z_6$; $(1,0)(0,1)=0$; matrices have zero divisors and do not commute.`),
    ],
  },
  {
    id: 'aa-u4-4-4',
    title: 'The Gaussian Factor Bench',
    intro: 'Norms turn factoring in ℤ[i] into sums of two squares.',
    rounds: [
      dial({
        prompt: r`Slide $b$ until the Gaussian integer $2+bi$ has norm **13**.`,
        label: 'b', range: [0, 6], step: 1, start: 1,
        value: (b) => 4 + b * b, target: 13, tol: 0.5,
        readout: (b) => `N(2 + ${b}i) = 4 + ${b * b} = ${4 + b * b}`,
        reveal: (b) => `You chose ${b}. 13 = (2 + 3i)(2 − 3i), so 13 is not a Gaussian prime.`,
        why: r`$N(a+bi)=a^2+b^2$, and a prime $p\equiv1\pmod4$ is a norm.`,
      }),
      sort('In ℤ[i], does the prime split or stay prime?', ['Splits', 'Stays prime'], [
        ['5', 0], ['13', 0], ['17', 0], ['29', 0],
        ['3', 1], ['7', 1], ['11', 1], ['19', 1],
      ], 'Odd primes split exactly when they are 1 mod 4.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'aa-u5-5-1',
    title: 'The Tower Builder',
    intro: 'Degrees multiply up a tower of fields.',
    rounds: [
      dial({
        prompt: r`Adjoin $\sqrt2,\sqrt3,\sqrt5,\sqrt7,\sqrt{11}$ to $\mathbb Q$ one at a time. Slide $k$, the number adjoined, until the degree over $\mathbb Q$ is **8**.`,
        label: 'k', range: [0, 5], step: 1, start: 1,
        value: (k) => 2 ** k, target: 8, tol: 0.5,
        readout: (k) => `degree = 2^${k} = ${2 ** k}`,
        reveal: (k) => `You chose ${k}. Each new square root of a prime is outside the previous field, so each step doubles: 2³ = 8.`,
        why: 'Tower law: degrees multiply.',
      }),
      match('Match each number with its minimal polynomial over ℚ.', [
        [r`$\sqrt2$`, r`$x^2-2$`],
        [r`$\sqrt[3]2$`, r`$x^3-2$`],
        [r`$\sqrt2+\sqrt3$`, r`$x^4-10x^2+1$`],
        [r`$i$`, r`$x^2+1$`],
      ], 'The minimal polynomial is monic, irreducible and of least degree.'),
    ],
  },
  {
    id: 'aa-u5-5-2',
    title: 'The Field Forge',
    intro: 'Finite fields have prime-power order and a cyclic multiplicative group.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $GF(2^n)$ has exactly **6** primitive elements.`,
        label: 'n', range: [1, 8], step: 1, start: 2,
        value: primitiveCount, target: 6, tol: 0.5,
        readout: (n) => `primitive elements = φ(2^${n} − 1) = φ(${2 ** n - 1}) = ${primitiveCount(n)}`,
        reveal: (n) => `You chose ${n}. GF(8)× is cyclic of order 7, with φ(7) = 6 generators.`,
        why: r`$GF(q)^\times$ is cyclic of order $q-1$.`,
      }),
      pick('Pick every number that is the size of a finite field.', [
        ['2', true], ['9', true], ['27', true], ['64', true],
        ['6', false], ['10', false], ['15', false],
      ], 'Finite fields have prime-power size.'),
    ],
  },
  {
    id: 'aa-u5-5-3',
    title: 'The Galois Lattice',
    intro: 'Subgroups of the Galois group match intermediate fields.',
    rounds: [
      dial({
        prompt: r`$\operatorname{Gal}(GF(2^n)/GF(2))\cong\mathbb Z_n$. Slide $n$ until $GF(2^n)$ has exactly **4** subfields.`,
        label: 'n', range: [1, 12], step: 1, start: 2,
        value: subfieldCount, target: 4, tol: 0.5,
        readout: (n) => `subfields of GF(2^${n}) = divisors of ${n} = ${subfieldCount(n)}`,
        reveal: (n) => `You chose ${n}. n = 6, 8 and 10 have four divisors, so four subgroups of ℤₙ and four subfields.`,
        why: 'Subgroups of ℤₙ ↔ divisors of n ↔ subfields.',
      }),
      match(r`In $K=\mathbb Q(\sqrt2,\sqrt3)$, match each subgroup of the Galois group with its fixed field.`, [
        [r`$\{e\}$`, r`$K$`],
        [r`$\{e,\ \sqrt3\mapsto-\sqrt3\}$`, r`$\mathbb Q(\sqrt2)$`],
        [r`$\{e,\ \sqrt2\mapsto-\sqrt2\}$`, r`$\mathbb Q(\sqrt3)$`],
        [r`$\{e,\ \text{both signs flipped}\}$`, r`$\mathbb Q(\sqrt6)$`],
        ['the whole group', r`$\mathbb Q$`],
      ], 'Larger subgroups fix smaller fields.'),
    ],
  },
  {
    id: 'aa-u5-5-4',
    title: 'The Radical Detective',
    intro: 'Some quintics have no formula, but their roots can still be found.',
    rounds: [
      dial({
        prompt: r`$x^5-4x+2$ has Galois group $S_5$, so no formula in radicals. Slide $x$ to its root between 0 and 1 numerically.`,
        label: 'x', range: [-2, 2], step: 0.01, start: 0.2,
        value: quintic, target: 0, tol: 0.1,
        readout: (x) => `f(${fmt(x, 2)}) = ${fmt(quintic(x), 3)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. The roots are near −1.52, 0.51 and 1.24; the other two are complex.`,
        plot: { x: [-2, 2], y: [-6, 6], xLabel: 'x', yLabel: 'f(x)', series: () => [curve(quintic, -2, 2)], dots: (x) => [[x, quintic(x)]], guides: [0] },
        why: 'Insolvability by radicals does not stop numerical root-finding.',
      }),
      sort('Solvable group or not?', ['Solvable', 'Not solvable'], [
        [r`$S_3$`, 0],
        [r`$S_4$`, 0],
        [r`$D_5$`, 0],
        ['any abelian group', 0],
        [r`$S_5$`, 1],
        [r`$A_5$`, 1],
        [r`$S_6$`, 1],
      ], r`$S_4\triangleright A_4\triangleright V_4\triangleright\{e\}$ has abelian steps; $A_5$ is simple and non-abelian, and $S_n$ contains it for $n\ge5$.`),
    ],
  },
];
