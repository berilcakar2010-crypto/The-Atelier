import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

/** Order of a in the additive group ℤₙ. */
export const addOrder = (n: number, a: number) => n / gcd(a, n);
/** Number of positive divisors of n (the number of subgroups of ℤₙ). */
export function divisorCount(n: number): number {
  let c = 0;
  for (let d = 1; d <= n; d++) if (n % d === 0) c++;
  return c;
}
/** Euler’s φ (the number of generators of ℤₙ). */
export function phi(n: number): number {
  let c = 0;
  for (let k = 1; k <= n; k++) if (gcd(k, n) === 1) c++;
  return c;
}
/** Order of a permutation of 7 symbols made of a k-cycle and a (7 − k)-cycle. */
export const splitOrder7 = (k: number) => lcm(k, 7 - k);
/** a^k mod m by repeated multiplication. */
export function powMod(a: number, k: number, m: number): number {
  let p = 1;
  for (let i = 0; i < k; i++) p = (p * a) % m;
  return p;
}
/** Size of the conjugacy class of a k-cycle in S₅: C(5, k) · (k − 1)!. */
export function cycleClass5(k: number): number {
  let c = 1;
  for (let i = 0; i < k; i++) c = (c * (5 - i)) / (i + 1);
  let f = 1;
  for (let i = 2; i < k; i++) f *= i;
  return c * f;
}

/** Abstract Algebra benches, units 1–2. */
export const AA_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'aa-u1-1-1',
    title: 'The Order Clock',
    intro: 'Groups, their axioms, and how long an element takes to come home.',
    rounds: [
      dial({
        prompt: r`On a 12-hour clock ($\mathbb Z_{12}$), slide the step $a$ until it returns to 0 after exactly **4** steps.`,
        label: 'a', range: [1, 11], step: 1, start: 1,
        value: (a) => addOrder(12, a), target: 4, tol: 0.5,
        readout: (a) => `order of ${a} = 12 / gcd(${a}, 12) = ${addOrder(12, a)}`,
        reveal: (a) => `You chose ${a}. Steps 3 and 9 both have order 12/3 = 4.`,
        why: r`In $\mathbb Z_n$ the order of $a$ is $n/\gcd(a,n)$.`,
      }),
      sort('Group or not?', ['Group', 'Not a group'], [
        [r`$(\mathbb Z,+)$`, 0],
        [r`$(\mathbb Q\setminus\{0\},\times)$`, 0],
        [r`$U(9)$ under multiplication mod 9`, 0],
        [r`$D_4$ under composition`, 0],
        [r`$(\mathbb N,+)$`, 1],
        [r`$(\mathbb Z,\times)$`, 1],
        [r`$\mathbb Z_6$ under multiplication`, 1],
      ], 'Inverses are the axiom that most often fails.'),
      match('Match each group with its order.', [
        [r`$D_4$`, '8'],
        [r`$U(10)$`, '4'],
        [r`$\mathbb Z_6$`, '6'],
        [r`$S_4$`, '24'],
      ], r`$|D_n|=2n$, $|U(n)|=\varphi(n)$, $|S_n|=n!$.`),
    ],
  },
  {
    id: 'aa-u1-1-2',
    title: 'The Subgroup Lattice',
    intro: 'Subgroups, the subgroup test, and the subgroups of cyclic groups.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $\mathbb Z_n$ has exactly **9** subgroups.`,
        label: 'n', range: [2, 40], step: 1, start: 2,
        value: divisorCount, target: 9, tol: 0.5,
        readout: (n) => `subgroups of ℤ${n} = divisors of ${n} = ${divisorCount(n)}`,
        reveal: (n) => `You chose ${n}. ℤₙ has one subgroup per divisor; 36 = 2²·3² has (2+1)(2+1) = 9.`,
        why: r`Subgroups of $\mathbb Z_n$ correspond to divisors of $n$.`,
      }),
      pick(r`Pick every subset of $\mathbb Z_6$ that is a subgroup.`, [
        [r`$\{0\}$`, true],
        [r`$\{0,3\}$`, true],
        [r`$\{0,2,4\}$`, true],
        [r`$\mathbb Z_6$`, true],
        [r`$\{0,1\}$`, false],
        [r`$\{0,2,3\}$`, false],
        [r`$\{1,3,5\}$`, false],
      ], r`Subgroups contain 0 and are closed under addition: $1+1=2$, $2+3=5$, and $\{1,3,5\}$ misses 0.`),
    ],
  },
  {
    id: 'aa-u1-1-3',
    title: 'The Generator Hunt',
    intro: 'Cyclic groups, generators and when a product is cyclic.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $\mathbb Z_n$ has exactly **6** generators.`,
        label: 'n', range: [2, 20], step: 1, start: 5,
        value: phi, target: 6, tol: 0.5,
        readout: (n) => `generators of ℤ${n} = φ(${n}) = ${phi(n)}`,
        reveal: (n) => `You chose ${n}. φ(n) = 6 for n = 7, 9, 14 and 18.`,
        why: r`The generators of $\mathbb Z_n$ are the residues coprime to $n$.`,
      }),
      sort('Cyclic or not?', ['Cyclic', 'Not cyclic'], [
        [r`$\mathbb Z_2\times\mathbb Z_3$`, 0],
        [r`$\mathbb Z_4\times\mathbb Z_9$`, 0],
        [r`$U(10)$`, 0],
        [r`$\mathbb Z$`, 0],
        [r`$\mathbb Z_2\times\mathbb Z_2$`, 1],
        [r`$\mathbb Z_4\times\mathbb Z_6$`, 1],
        [r`$U(8)$`, 1],
      ], r`$\mathbb Z_m\times\mathbb Z_n$ is cyclic iff $\gcd(m,n)=1$; $U(10)=\langle3\rangle$, while every element of $U(8)$ squares to 1.`),
    ],
  },
  {
    id: 'aa-u1-1-4',
    title: 'The Shuffle Bench',
    intro: 'Cycle notation, orders and parity of permutations.',
    rounds: [
      dial({
        prompt: r`A permutation of 7 cards is a $k$-cycle times a disjoint $(7-k)$-cycle. Slide $k$ until it takes **12** repetitions to restore the deck.`,
        label: 'k', range: [1, 6], step: 1, start: 1,
        value: splitOrder7, target: 12, tol: 0.5,
        readout: (k) => `order = lcm(${k}, ${7 - k}) = ${splitOrder7(k)}`,
        reveal: (k) => `You chose ${k}. lcm(3, 4) = 12, the largest order of any element of S₇.`,
        why: 'The order of a permutation is the lcm of its cycle lengths.',
      }),
      order(r`Compute $(1\,2\,3)(2\,3\,4)$ applied to the symbol 1 (right to left).`, [
        r`Apply $(2\,3\,4)$ first: 1 stays 1`,
        r`Then apply $(1\,2\,3)$: 1 goes to 2`,
        r`So the product sends $1\mapsto2$`,
        r`Doing this for every symbol gives $(1\,2)(3\,4)$`,
      ], 'Composition of functions runs right to left.'),
      sort('Even or odd?', ['Even', 'Odd'], [
        [r`$(1\,2\,3)$`, 0],
        [r`$(1\,2)(3\,4)$`, 0],
        [r`the identity`, 0],
        [r`$(1\,2\,3\,4\,5)$`, 0],
        [r`$(1\,2)$`, 1],
        [r`$(1\,2\,3\,4)$`, 1],
        [r`$(1\,2)(3\,4\,5)$`, 1],
      ], r`A $k$-cycle is a product of $k-1$ transpositions.`),
    ],
  },
  {
    id: 'aa-u1-1-5',
    title: 'Lagrange’s Ledger',
    intro: 'Cosets split a group into equal pieces.',
    rounds: [
      dial({
        prompt: r`Slide the exponent $k$ until $3^k\equiv1\pmod 7$.`,
        label: 'k', range: [1, 12], step: 1, start: 1,
        value: (k) => powMod(3, k, 7), target: 1, tol: 0.5,
        readout: (k) => `3^${k} mod 7 = ${powMod(3, k, 7)}`,
        reveal: (k) => `You chose ${k}. 3 has order 6 in U(7), so k = 6 or 12: Fermat’s little theorem in action.`,
        why: r`The order of 3 divides $|U(7)|=6$ by Lagrange.`,
      }),
      sort(r`A group has order 20. Could it have a subgroup of this order?`, ['Possible', 'Impossible'], [
        ['1', 0],
        ['2', 0],
        ['4', 0],
        ['5', 0],
        ['10', 0],
        ['3', 1],
        ['6', 1],
        ['8', 1],
      ], 'Lagrange: subgroup orders divide 20.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'aa-u2-2-1',
    title: 'The Homomorphism Forge',
    intro: 'A homomorphism from a cyclic group is fixed by the image of the generator.',
    rounds: [
      dial({
        prompt: r`Define $\varphi:\mathbb Z_6\to\mathbb Z_9$ by $\varphi(1)=a$. It is well defined only if $6a\equiv0\pmod9$. Slide $a$ to a value that works, other than 0.`,
        label: 'a', range: [1, 8], step: 1, start: 1,
        value: (a) => (6 * a) % 9, target: 0, tol: 0.5,
        readout: (a) => `6·${a} mod 9 = ${(6 * a) % 9}`,
        reveal: (a) => `You chose ${a}. a ∈ {0, 3, 6} work: gcd(6, 9) = 3 homomorphisms.`,
        why: r`$\varphi(0)=\varphi(6\cdot1)=6a$ must be 0.`,
      }),
      match('Match each homomorphism with its kernel.', [
        [r`$\det:GL_2(\mathbb R)\to\mathbb R^\times$`, r`$SL_2(\mathbb R)$`],
        [r`$\operatorname{sgn}:S_n\to\{\pm1\}$`, r`$A_n$`],
        [r`$\mathbb Z\to\mathbb Z_5$, reduction`, r`$5\mathbb Z$`],
        [r`$\exp:(\mathbb R,+)\to(\mathbb R_{>0},\times)$`, r`$\{0\}$`],
      ], 'The kernel is everything sent to the identity.'),
    ],
  },
  {
    id: 'aa-u2-2-2',
    title: 'The Conjugacy Sorter',
    intro: 'Conjugation is relabelling; normal subgroups are unions of classes.',
    rounds: [
      dial({
        prompt: r`Slide the cycle length $k$ until the class of $k$-cycles in $S_5$ has exactly **20** elements.`,
        label: 'k', range: [2, 5], step: 1, start: 2,
        value: cycleClass5, target: 20, tol: 0.5,
        readout: (k) => `${k}-cycles in S₅: C(5,${k})·(${k}−1)! = ${cycleClass5(k)}`,
        reveal: (k) => `You chose ${k}. 3-cycles: 10 · 2 = 20. (2-cycles 10, 4-cycles 30, 5-cycles 24.)`,
        why: 'Permutations are conjugate exactly when they have the same cycle type.',
      }),
      sort('Normal in the whole group or not?', ['Normal', 'Not normal'], [
        [r`$A_3$ in $S_3$`, 0],
        [r`$\{e,r^2\}$ in $D_4$`, 0],
        [r`$V_4$ in $S_4$`, 0],
        [r`any subgroup of $\mathbb Z_{12}$`, 0],
        [r`$\langle(1\,2)\rangle$ in $S_3$`, 1],
        [r`a reflection subgroup $\{e,s\}$ in $D_4$`, 1],
      ], 'Index 2, the centre, abelian groups and unions of classes give normal subgroups.'),
    ],
  },
  {
    id: 'aa-u2-2-3',
    title: 'The Quotient Builder',
    intro: 'Collapse a normal subgroup and see what remains.',
    rounds: [
      dial({
        prompt: r`Slide $d$ until $\mathbb Z_{24}/\langle d\rangle$ has exactly **8** elements.`,
        label: 'd', range: [1, 23], step: 1, start: 1,
        value: (d) => gcd(d, 24), target: 8, tol: 0.5,
        readout: (d) => `|⟨${d}⟩| = ${24 / gcd(d, 24)}, so the quotient has ${gcd(d, 24)} elements`,
        reveal: (d) => `You chose ${d}. ⟨8⟩ = ⟨16⟩ = {0, 8, 16} has order 3, leaving 24/3 = 8 cosets.`,
        why: r`$|G/N|=|G|/|N|$ and $|\langle d\rangle|=24/\gcd(d,24)$.`,
      }),
      pick(r`Pick every true statement about $S_4/V_4$.`, [
        ['It has 6 elements', true],
        [r`It is isomorphic to $S_3$`, true],
        ['It is a subgroup of S₄', false],
        ['It is abelian', false],
      ], r`$24/4=6$, and $S_4$ permutes the three pairings of $\{1,2,3,4\}$, giving $S_4/V_4\cong S_3$.`),
    ],
  },
  {
    id: 'aa-u2-2-4',
    title: 'Kernel and Image',
    intro: 'The first isomorphism theorem in one slider.',
    rounds: [
      dial({
        prompt: r`$\varphi(x)=kx$ on $\mathbb Z_{20}$. Slide $k$ until the kernel has exactly **4** elements.`,
        label: 'k', range: [1, 19], step: 1, start: 1,
        value: (k) => gcd(k, 20), target: 4, tol: 0.5,
        readout: (k) => `|ker| = gcd(${k}, 20) = ${gcd(k, 20)}, |image| = ${20 / gcd(k, 20)}`,
        reveal: (k) => `You chose ${k}. k ∈ {4, 8, 12, 16}: kernel {0, 5, 10, 15}, image of order 5.`,
        why: r`$|\ker\varphi|\cdot|\varphi(G)|=|G|$.`,
      }),
      match('Match each theorem with its statement.', [
        ['First isomorphism theorem', r`$G/\ker\varphi\cong\varphi(G)$`],
        ['Second isomorphism theorem', r`$HN/N\cong H/(H\cap N)$`],
        ['Third isomorphism theorem', r`$(G/N)/(K/N)\cong G/K$`],
        ['Lagrange’s theorem', r`$|G|=[G:H]\,|H|$`],
      ], 'The isomorphism theorems all come from the first.'),
    ],
  },
];
