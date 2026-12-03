import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Winding number about 0 of a closed curve sampled at N points, from the total change of angle. */
export function winding(curve: (t: number) => [number, number], N = 720): number {
  let total = 0;
  let [x0, y0] = curve(0);
  let prev = Math.atan2(y0, x0);
  for (let k = 1; k <= N; k++) {
    [x0, y0] = curve((2 * Math.PI * k) / N);
    const a = Math.atan2(y0, x0);
    let d = a - prev;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    total += d;
    prev = a;
  }
  return total / (2 * Math.PI);
}
/** Winding number about 0 of the unit circle centred at (c, 0). */
export const circleWinding = (c: number) => winding((t) => [c + Math.cos(t), Math.sin(t)]);
/** Winding number about 0 of p(Re^{it}) for p(z) = (z − 0.5)(z − 1.5)(z + 1.2). */
export function polyWinding(R: number): number {
  return winding((t) => {
    // complex product of (z − a) for the three roots
    const x = R * Math.cos(t);
    const y = R * Math.sin(t);
    let re = 1;
    let im = 0;
    for (const a of [0.5, 1.5, -1.2]) {
      const nr = re * (x - a) - im * y;
      const ni = re * y + im * (x - a);
      re = nr;
      im = ni;
    }
    return [re, im];
  });
}
/** Area of the unit ball of the ℓᵖ metric on the plane: 4∫₀¹ (1 − xᵖ)^{1/p} dx by the midpoint rule. */
export function lpArea(p: number, N = 4000): number {
  let s = 0;
  for (let k = 0; k < N; k++) {
    const x = (k + 0.5) / N;
    s += (1 - x ** p) ** (1 / p);
  }
  return (4 * s) / N;
}
/** Error |xₙ − x*| after n iterations of cos from x₀ = 1. */
export const COS_FIXED = 0.7390851332151607;
export function cosError(n: number): number {
  let x = 1;
  for (let k = 0; k < n; k++) x = Math.cos(x);
  return Math.abs(x - COS_FIXED);
}

/** Topology benches, units 3–5. */
export const TOP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'top-u3-3-1',
    title: 'The Highest Point',
    intro: 'On a compact space a continuous function attains its maximum.',
    rounds: [
      dial({
        prompt: r`Slide $x$ across the compact interval $[0,1]$ to the point where $x(1-x)$ is largest.`,
        label: 'x', range: [0, 1], step: 0.01, start: 0.1,
        value: (x) => x * (1 - x), target: 0.25, tol: 0.003,
        readout: (x) => `x(1 − x) = ${(x * (1 - x)).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The maximum 0.25 is attained at x = 0.5, as the extreme value theorem promises.`,
        why: 'Continuous images of compact sets are compact, so the image is a closed bounded interval containing its top.',
      }),
      pick('Pick every compact space.', [
        [r`$[0,1]$`, true],
        [r`$\{0\}\cup\{1/n:n\ge1\}$`, true],
        ['A finite space with any topology', true],
        ['The unit circle', true],
        [r`$(0,1)$`, false],
        [r`$\mathbb R$`, false],
        [r`$\mathbb Z$`, false],
      ], 'Finite spaces and closed bounded subsets of ℝⁿ are compact; the others have covers with no finite subcover.'),
    ],
  },
  {
    id: 'top-u3-3-2',
    title: 'The Cantor Workshop',
    intro: 'Remove middle thirds forever and a compact dust remains.',
    rounds: [
      dial({
        prompt: 'Slide the number of steps k until the remaining total length is about **0.088**.',
        label: 'k', range: [0, 10], step: 1, start: 0,
        value: (k) => (2 / 3) ** k, target: 0.0878, tol: 0.005,
        readout: (k) => `${2 ** k} intervals, total length (2/3)^${k} = ${((2 / 3) ** k).toFixed(4)}`,
        reveal: (k) => `You chose ${k}. After 6 steps 64 intervals of length 1/729 remain, total 64/729 ≈ 0.0878.`,
        why: 'Each step keeps two thirds of what is left.',
      }),
      pick(r`Pick every compact subset of $\mathbb R^2$.`, [
        ['The unit circle', true],
        ['The closed unit disc', true],
        [r`$\{(1/n,0):n\ge1\}\cup\{(0,0)\}$`, true],
        ['The open unit disc', false],
        [r`The $x$-axis`, false],
        [r`$\{(1/n,0):n\ge1\}$`, false],
      ], 'Heine–Borel: closed and bounded.'),
    ],
  },
  {
    id: 'top-u3-3-3',
    title: 'Bisection Hunt',
    intro: 'The intermediate value theorem guarantees a root; bisection finds it.',
    rounds: [
      dial({
        prompt: r`$f(x)=x^3-x-1$ has $f(1)<0<f(2)$. Slide $x$ to the root.`,
        label: 'x', range: [1, 2], step: 0.005, start: 1,
        value: (x) => x ** 3 - x - 1, target: 0, tol: 0.02,
        readout: (x) => `f(${x.toFixed(3)}) = ${(x ** 3 - x - 1).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The root is 1.3247…, the “plastic number”.`,
        why: 'A continuous function that changes sign on an interval has a zero in it, because the interval is connected.',
      }),
      order(r`Bisect for the root of $x^3-x-1$ on $[1,2]$.`, [
        r`$f(1)=-1<0$ and $f(2)=5>0$, so a root lies in $[1,2]$`,
        r`$f(1.5)=0.875>0$: keep $[1,1.5]$`,
        r`$f(1.25)\approx-0.30<0$: keep $[1.25,1.5]$`,
        r`$f(1.375)\approx0.22>0$: keep $[1.25,1.375]$`,
      ], 'Keep the half on which the sign changes.'),
    ],
  },
  {
    id: 'top-u3-3-4',
    title: 'Cutting the Circle',
    intro: 'Removing points is a quick way to tell spaces apart.',
    rounds: [
      dial({
        prompt: 'Remove n points from a circle. Slide n until exactly **4** pieces remain.',
        label: 'n', range: [1, 8], step: 1, start: 1,
        value: (n) => n, target: 4, tol: 0.5,
        readout: (n) => `circle minus ${n} point${n > 1 ? 's' : ''}: ${n} arc${n > 1 ? 's' : ''}`,
        reveal: (n) => `You chose ${n}. Removing n ≥ 1 points from a circle leaves n open arcs; a segment would give n + 1 pieces.`,
        why: 'The first cut opens the circle into an arc without disconnecting it; each further cut adds a piece.',
      }),
      sort('Sort the capital letters (drawn as thin curves) by the space they are homeomorphic to.', ['an arc, like I', 'a circle, like O', 'like T', 'like X'], [
        ['L', 0], ['S', 0], ['Z', 0],
        ['D', 1], ['O', 1],
        ['T', 2], ['Y', 2],
        ['X', 3], ['K', 3],
      ], 'Count cut points and the pieces each leaves: a junction of 3 arms or 4 arms is an invariant.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'top-u4-4-1',
    title: 'Shapes of the Unit Ball',
    intro: 'Different metrics, differently shaped balls, the same topology.',
    rounds: [
      dial({
        prompt: r`The $\ell^p$ metric $d_p=(|\Delta x|^p+|\Delta y|^p)^{1/p}$ has unit balls from a diamond ($p=1$) to a square ($p\to\infty$). Slide $p$ until the unit ball has area $\pi$.`,
        label: 'p', range: [1, 8], step: 0.5, start: 1,
        value: lpArea, target: Math.PI, tol: 0.02,
        readout: (p) => `area of the unit ball = ${lpArea(p).toFixed(4)}`,
        reveal: (p) => `You chose ${p}. p = 2 is the Euclidean metric, whose unit ball is the disc of area π.`,
        why: 'The area grows from 2 (p = 1) towards 4 (p → ∞).',
      }),
      match('Match each metric on the plane with the shape of its unit ball.', [
        ['taxicab', 'a diamond'],
        ['Euclidean', 'a disc'],
        ['maximum', 'a square with sides parallel to the axes'],
        ['discrete', 'a single point'],
      ], 'Open balls show what “close” means for each metric.'),
    ],
  },
  {
    id: 'top-u4-4-2',
    title: 'The Fixed-Point Iterator',
    intro: 'A contraction on a complete space pulls every start to one fixed point.',
    rounds: [
      dial({
        prompt: r`Iterate $x\mapsto\cos x$ from $x_0=1$. Slide the number of steps until you are within **0.001** of the fixed point.`,
        label: 'steps', range: [0, 30], step: 1, start: 0,
        value: cosError, target: 0, tol: 0.001,
        readout: (n) => `|x_${n} − x*| = ${cosError(n).toExponential(2)}`,
        reveal: (n) => `You chose ${n}. The error shrinks by a factor of about sin(0.739) ≈ 0.67 per step; x* ≈ 0.7391.`,
        why: r`$|\cos x-\cos y|\le\sin1\,|x-y|$ on $[0,1]$, so cos is a contraction there.`,
      }),
      pick('Pick every complete metric space.', [
        [r`$\mathbb R$`, true],
        [r`$[0,1]$`, true],
        [r`$\mathbb Z$`, true],
        [r`$\mathbb R^3$`, true],
        [r`$\mathbb Q$`, false],
        [r`$(0,1)$`, false],
        [r`$\mathbb R\setminus\{0\}$`, false],
      ], 'Closed subsets of complete spaces are complete; ℚ, (0, 1) and ℝ∖{0} have Cauchy sequences converging to missing points.'),
    ],
  },
  {
    id: 'top-u4-4-3',
    title: 'The Error-Correcting Lab',
    intro: 'Hamming and edit distances measure how different two strings are.',
    rounds: [
      dial({
        prompt: 'Slide the minimum distance of a code until it can correct **3** errors per word.',
        label: 'minimum distance', range: [1, 9], step: 1, start: 1,
        value: (d) => Math.floor((d - 1) / 2), target: 3, tol: 0.5,
        readout: (d) => `corrects ⌊(${d} − 1)/2⌋ = ${Math.floor((d - 1) / 2)} errors`,
        reveal: (d) => `You chose ${d}. Minimum distance 7 (or 8) lets balls of radius 3 around codewords stay disjoint.`,
        why: 'Disjoint balls of radius t around codewords make nearest-codeword decoding correct up to t errors.',
      }),
      match('Match each pair of words with its Levenshtein distance.', [
        ['cat → cut', '1'],
        ['book → back', '2'],
        ['kitten → sitting', '3'],
        ['intention → execution', '5'],
      ], 'Count the fewest insertions, deletions and substitutions.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'top-u5-5-1',
    title: 'The Loop Shrinker',
    intro: 'A loop in the punctured plane shrinks to a point only if it does not surround the hole.',
    rounds: [
      dial({
        prompt: r`A unit circle centred at $(c,0)$ lies in the plane with the origin removed. Slide $c$ until the loop can be shrunk to a point there.`,
        label: 'c', range: [0.05, 3.05], step: 0.1, start: 0.05,
        value: circleWinding, target: 0, tol: 0.02,
        readout: (c) => `winding number about the origin = ${circleWinding(c).toFixed(3)}`,
        reveal: (c) => `You chose ${c.toFixed(2)}. For c > 1 the disc bounded by the loop misses the origin and the loop shrinks along straight lines; for c < 1 it winds once round the hole.`,
        why: r`Winding number is unchanged by homotopy in $\mathbb R^2\setminus\{0\}$, and the constant loop has winding number 0.`,
      }),
      match('Match each space with its fundamental group.', [
        ['closed disc', 'trivial'],
        ['circle', 'ℤ'],
        ['torus', 'ℤ × ℤ'],
        ['projective plane', 'ℤ/2'],
        ['figure eight', 'free group on two generators'],
      ], 'Holes and twists show up in π₁.'),
    ],
  },
  {
    id: 'top-u5-5-2',
    title: 'Counting Zeros by Winding',
    intro: 'The winding number of p(circle) counts the zeros inside.',
    rounds: [
      dial({
        prompt: r`$p(z)=(z-0.5)(z-1.5)(z+1.2)$. Slide the radius $R$ until the image of $|z|=R$ winds **twice** round 0.`,
        label: 'R', range: [0.125, 2.025], step: 0.05, start: 0.125,
        value: polyWinding, target: 2, tol: 0.02,
        readout: (R) => `winding number of p(|z| = ${R.toFixed(3)}) = ${polyWinding(R).toFixed(3)}`,
        reveal: (R) => `You chose ${R.toFixed(3)}. Any R between 1.2 and 1.5 encloses the zeros 0.5 and −1.2.`,
        why: 'The winding number of a product is the sum over its factors, and z − a winds once if |a| < R and not at all if |a| > R.',
      }),
      match('Match each closed curve (0 ≤ t ≤ 2π) with its winding number about 0.', [
        [r`$(\cos3t,\sin3t)$`, '3'],
        [r`$(\cos t,-\sin t)$`, '−1'],
        [r`$(2+\cos t,\sin t)$`, '0'],
        [r`$(\cos t,\sin t)$`, '1'],
      ], 'Count signed turns around the origin.'),
    ],
  },
  {
    id: 'top-u5-5-3',
    title: 'Stacking Sheets',
    intro: 'Euler characteristics multiply in finite covers.',
    rounds: [
      dial({
        prompt: r`An $n$-sheeted cover of the genus-2 surface has $\chi=-2n$. Slide $n$ until the cover has genus **4**.`,
        label: 'sheets', range: [1, 8], step: 1, start: 1,
        value: (n) => 1 + n, target: 4, tol: 0.5,
        readout: (n) => `χ = ${-2 * n}, genus = 1 − χ/2 = ${1 + n}`,
        reveal: (n) => `You chose ${n}. Three sheets give χ = −6 and 2 − 2g = −6, so g = 4.`,
        why: r`$\chi(\tilde S)=n\,\chi(S)$ and $\chi=2-2g$ for orientable surfaces.`,
      }),
      pick('Pick every covering map.', [
        [r`$\mathbb R\to S^1$, $t\mapsto e^{2\pi it}$`, true],
        [r`$S^1\to S^1$, $z\mapsto z^3$`, true],
        [r`$S^2\to\mathbb{RP}^2$, antipodal identification`, true],
        [r`$\mathbb C\setminus\{0\}\to\mathbb C\setminus\{0\}$, $z\mapsto z^2$`, true],
        [r`$\mathbb C\to\mathbb C$, $z\mapsto z^2$`, false],
        [r`$[0,1)\to S^1$, $t\mapsto e^{2\pi it}$`, false],
      ], r`$z\mapsto z^2$ on $\mathbb C$ fails at 0. $[0,1)\to S^1$ fails at the point $1$ of the circle: a small arc around it pulls back to $[0,\varepsilon)\cup(1-\varepsilon,1)$, and neither piece maps onto the whole arc.`),
    ],
  },
  {
    id: 'top-u5-5-4',
    title: 'Euler’s Census',
    intro: 'One number, V − E + F, classifies orientable surfaces.',
    rounds: [
      dial({
        prompt: r`Slide the genus $g$ of an orientable surface until $\chi=-6$.`,
        label: 'g', range: [0, 6], step: 1, start: 0,
        value: (g) => 2 - 2 * g, target: -6, tol: 0.5,
        readout: (g) => `χ = 2 − 2·${g} = ${2 - 2 * g}`,
        reveal: (g) => `You chose ${g}. A surface with four handles has χ = −6.`,
        why: 'Each handle (connected sum with a torus) lowers χ by 2.',
      }),
      match('Match each surface or polyhedron with its Euler characteristic.', [
        ['cube surface', '2'],
        ['torus', '0'],
        ['projective plane', '1'],
        ['genus-2 surface', '−2'],
      ], r`$V-E+F$ from any subdivision.`),
    ],
  },
];
