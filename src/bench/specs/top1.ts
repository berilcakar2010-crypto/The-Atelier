import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, pick, sort } from './helpers';

const r = String.raw;

/**
 * Number of topologies on an n-point set for n = 0..5 (enumerated by the
 * checker; the values are the published sequence 1, 1, 4, 29, 355, 6942).
 */
export const TOPOLOGIES = [1, 1, 4, 29, 355, 6942];
/** Distance from x to the boundary {0, 1} of (0, 1). */
export const boundaryGap = (x: number) => Math.min(Math.abs(x), Math.abs(x - 1));
/** The homeomorphism (0, 1) → ℝ, x ↦ tan(π(x − ½)). */
export const stretch = (x: number) => Math.tan(Math.PI * (x - 0.5));
/** Euler characteristic of a bouquet of n circles: one vertex, n edges. */
export const bouquetChi = (n: number) => 1 - n;

/** Topology benches, units 1–2. */
export const TOP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'top-u1-1-1',
    title: 'The Topology Counter',
    intro: 'How many ways can a finite set be made into a space?',
    rounds: [
      dial({
        prompt: 'Slide the number of points until there are exactly **29** topologies on the set.',
        label: 'points', range: [1, 5], step: 1, start: 1,
        value: (n) => TOPOLOGIES[n], target: 29, tol: 0.5,
        readout: (n) => `topologies on ${n} points = ${TOPOLOGIES[n]}`,
        reveal: (n) => `You chose ${n}. Three points carry 29 topologies; four already carry 355 and five 6,942.`,
        why: 'Each topology is a family of subsets closed under unions and intersections; the count grows very fast.',
      }),
      pick(r`Pick every family that is a topology on $X=\{a,b,c\}$.`, [
        [r`$\{\varnothing,X\}$`, true],
        [r`$\{\varnothing,\{a\},\{a,b\},X\}$`, true],
        [r`$\{\varnothing,\{a\},\{b\},\{a,b\},X\}$`, true],
        [r`$\{\varnothing,\{a\},\{b\},X\}$`, false],
        [r`$\{\varnothing,\{a,b\},\{b,c\},X\}$`, false],
        [r`$\{\{a\},X\}$`, false],
      ], r`Check $\varnothing$, $X$, unions and intersections: $\{a\}\cup\{b\}$ and $\{a,b\}\cap\{b,c\}$ are the missing sets.`),
    ],
  },
  {
    id: 'top-u1-1-2',
    title: 'The Basis Builder',
    intro: 'Open intervals and rays generate the order topology.',
    rounds: [
      dial({
        prompt: r`On the ordered set $\{1,\dots,n\}$, intervals and rays generate the order topology. Slide $n$ until it has exactly **16** open sets.`,
        label: 'n', range: [1, 6], step: 1, start: 1,
        value: (n) => 2 ** n, target: 16, tol: 0.5,
        readout: (n) => `open sets = 2^${n} = ${2 ** n}`,
        reveal: (n) => `You chose ${n}. Every singleton is an interval or a ray, so the order topology on a finite chain is discrete: 2⁴ = 16.`,
        why: r`$\{1\}=(\leftarrow,2)$, $\{k\}=(k-1,k+1)$, $\{n\}=(n-1,\to)$.`,
      }),
      sort('Open in the lower-limit topology on ℝ, or not?', ['Open', 'Not open'], [
        [r`$[0,1)$`, 0], [r`$(0,1)$`, 0], [r`$\mathbb R\setminus\{0\}$`, 0], [r`$[5,\infty)$`, 0],
        [r`$[0,1]$`, 1], [r`$\{0\}$`, 1], [r`$(0,1]$`, 1],
      ], r`A set is open when every point $x$ has some $[x,x+\varepsilon)$ inside it; right endpoints that are included fail.`),
    ],
  },
  {
    id: 'top-u1-1-3',
    title: 'The Closure Probe',
    intro: 'Closure adds the limit points a set is missing.',
    rounds: [
      dial({
        prompt: r`Slide $x$ onto a point that lies in the closure of $(0,1)$ but not in $(0,1)$.`,
        label: 'x', range: [-0.5, 1.5], step: 0.05, start: 0.5,
        value: boundaryGap, target: 0, tol: 0.02,
        readout: (x) => `distance to the boundary {0, 1}: ${boundaryGap(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The closure is [0, 1], so 0 and 1 are the only points added.`,
        why: 'Every neighbourhood of 0 or 1 meets (0, 1), so they are limit points; nothing else outside (0, 1) is.',
      }),
      match('Match each subset of ℝ with its closure.', [
        [r`$(0,1)$`, r`$[0,1]$`],
        [r`$\mathbb Q$`, r`$\mathbb R$`],
        [r`$\{1/n:n\ge1\}$`, r`$\{0\}\cup\{1/n:n\ge1\}$`],
        [r`$\mathbb Z$`, r`$\mathbb Z$`],
      ], r`Closure adds limit points: $\mathbb Q$ is dense, $\mathbb Z$ has none.`),
    ],
  },
  {
    id: 'top-u1-1-4',
    title: 'Separating Points',
    intro: 'In a Hausdorff space distinct points have disjoint neighbourhoods.',
    rounds: [
      dial({
        prompt: r`Balls of radius $r$ around 2 and around 3 in $\mathbb R$. Slide $r$ to the **largest** value at which they are still disjoint.`,
        label: 'r', range: [0.05, 1.5], step: 0.05, start: 1.2,
        value: (r0) => r0, target: 0.5, tol: 0.02,
        readout: (r0) => `(${(2 - r0).toFixed(2)}, ${(2 + r0).toFixed(2)}) and (${(3 - r0).toFixed(2)}, ${(3 + r0).toFixed(2)}): ${2 + r0 <= 3 - r0 + 1e-9 ? 'disjoint' : 'overlapping'}`,
        reveal: (r0) => `You chose ${r0.toFixed(2)}. Open balls of radius half the distance, 0.5, just fail to meet.`,
        why: r`In a metric space $r=\tfrac12d(x,y)$ always separates $x$ and $y$.`,
      }),
      sort('Hausdorff or not?', ['Hausdorff', 'Not Hausdorff'], [
        ['ℝ with the standard topology', 0], ['A discrete space', 0], ['Any metric space', 0], ['ℝⁿ', 0],
        ['ℝ with the cofinite topology', 1], ['The Sierpiński space', 1], ['An indiscrete 2-point space', 1], ['The line with two origins', 1],
      ], 'Metric spaces are Hausdorff; the others have points that cannot be separated.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'top-u2-2-1',
    title: 'Mending a Jump',
    intro: 'A continuous map has open preimages; a jump breaks that.',
    rounds: [
      dial({
        prompt: r`$f(x)=x$ for $x<0$ and $f(x)=x+a$ for $x\ge0$. Slide $a$ until $f$ is continuous.`,
        label: 'a', range: [-2, 2], step: 0.1, start: 1,
        value: (a) => Math.abs(a), target: 0, tol: 0.02,
        readout: (a) => `jump at 0 = ${Math.abs(a).toFixed(1)}`,
        reveal: (a) => `You chose ${a.toFixed(1)}. Only a = 0 closes the jump. For a ≠ 0, a small open interval around f(0) = a pulls back to a set that starts at 0 and contains no points just left of 0, so it is not open.`,
        why: 'Continuity fails exactly where a preimage of an open set loses openness.',
      }),
      pick(r`The Sierpiński space $S=\{a,b\}$ has open sets $\varnothing,\{a\},S$. Pick every continuous map $S\to S$.`, [
        ['The identity', true],
        ['The constant map to a', true],
        ['The constant map to b', true],
        ['The swap a ↔ b', false],
      ], r`The swap pulls the open set $\{a\}$ back to $\{b\}$, which is not open.`),
    ],
  },
  {
    id: 'top-u2-2-2',
    title: 'Stretching an Interval',
    intro: 'A homeomorphism can stretch (0, 1) onto the whole line.',
    rounds: [
      dial({
        prompt: r`The map $f(x)=\tan(\pi(x-\tfrac12))$ is a homeomorphism $(0,1)\to\mathbb R$. Slide $x$ until $f(x)=1$.`,
        label: 'x', range: [0.05, 0.95], step: 0.01, start: 0.5,
        value: stretch, target: 1, tol: 0.05,
        readout: (x) => `f(${x.toFixed(2)}) = ${stretch(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. tan(π/4) = 1 at x = 0.75; as x → 1 the image runs off to infinity.`,
        why: 'f is a continuous bijection with continuous inverse x = ½ + arctan(y)/π.',
      }),
      match('Match each pair of spaces with an invariant that tells them apart.', [
        [r`$[0,1]$ and $(0,1)$`, 'compactness'],
        [r`$[0,1]\cup[2,3]$ and $[0,1]$`, 'connectedness'],
        ['the circle and [0, 1]', 'cut points'],
        [r`$\mathbb R$ and $\mathbb R^2$`, 'connectedness after removing a point'],
      ], 'Invariants are preserved by homeomorphisms, so a difference proves the spaces differ.'),
    ],
  },
  {
    id: 'top-u2-2-3',
    title: 'Box Builder',
    intro: 'Products are built from boxes U × V.',
    rounds: [
      dial({
        prompt: r`Multiply a discrete 2-point space by a discrete $n$-point space. Slide $n$ until the product has **64** open sets.`,
        label: 'n', range: [1, 6], step: 1, start: 1,
        value: (n) => 2 ** (2 * n), target: 64, tol: 0.5,
        readout: (n) => `the product is discrete on ${2 * n} points: 2^${2 * n} = ${2 ** (2 * n)} open sets`,
        reveal: (n) => `You chose ${n}. Products of discrete spaces are discrete: 2 · 3 = 6 points and 2⁶ = 64.`,
        why: r`Single points $\{(x,y)\}=\{x\}\times\{y\}$ are boxes, so every subset is open.`,
      }),
      pick(r`Pick every set that is open in the subspace $[0,1]$ of $\mathbb R$.`, [
        [r`$[0,\tfrac12)$`, true],
        [r`$(\tfrac12,1]$`, true],
        [r`$[0,1]$`, true],
        [r`$(\tfrac14,\tfrac34)$`, true],
        [r`$\{0\}$`, false],
        [r`$(0,\tfrac12]$`, false],
      ], r`Open in $[0,1]$ means $U\cap[0,1]$ for $U$ open in $\mathbb R$: $[0,\tfrac12)=(-1,\tfrac12)\cap[0,1]$.`),
    ],
  },
  {
    id: 'top-u2-2-4',
    title: 'The Gluing Table',
    intro: 'Quotients glue points, edges and whole sides together.',
    rounds: [
      dial({
        prompt: r`Glue the points $0,1,\dots,n$ of $[0,n]$ into one point to get a bouquet of $n$ circles. Slide $n$ until its Euler characteristic is $-2$.`,
        label: 'n', range: [1, 6], step: 1, start: 1,
        value: bouquetChi, target: -2, tol: 0.5,
        readout: (n) => `1 vertex − ${n} edges = ${bouquetChi(n)}`,
        reveal: (n) => `You chose ${n}. Three circles: 1 − 3 = −2.`,
        why: 'All the glued points become one vertex; each unit interval becomes one edge.',
      }),
      match('Match each gluing of a square with the surface it makes.', [
        ['One pair of opposite sides, straight', 'cylinder'],
        ['One pair of opposite sides, with a twist', 'Möbius band'],
        ['Both pairs, straight', 'torus'],
        ['Both pairs, both with twists', 'projective plane'],
      ], 'The twists decide the surface.'),
    ],
  },
];
