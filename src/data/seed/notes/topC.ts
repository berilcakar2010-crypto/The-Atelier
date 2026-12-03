import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Topology Unit 3: compactness and connectedness. */
export const topC: NoteSpec[] = [
  {
    id: 'top-u3-3-1',
    title: 'Compactness',
    core: r`An **open cover** of $X$ is a family of open sets whose union is $X$. The space is **compact** when every open cover has a **finite subcover**.

- Every finite space is compact, and so is $[0,1]$ (next topic).
- $(0,1)$ is not: the cover $\{(\frac1n,1):n\ge2\}$ has no finite subcover, since finitely many of these sets only reach down to the largest $\frac1n$ used.
- $\mathbb R$ is not: $\{(-n,n)\}$ has no finite subcover.

Key facts:
1. A continuous image of a compact space is compact.
2. A closed subset of a compact space is compact; a compact subset of a Hausdorff space is closed.
3. **Extreme value theorem**: a continuous $f:X\to\mathbb R$ on a compact space attains a maximum and a minimum.
4. **Lebesgue number lemma**: for an open cover of a compact metric space there is $\delta>0$ such that every set of diameter less than $\delta$ lies inside one member of the cover. This is what makes continuous functions on $[a,b]$ uniformly continuous.`,
    terms: [
      ['Open cover', 'Open sets whose union is the whole space.'],
      ['Finite subcover', 'Finitely many members of the cover that still cover.'],
      ['Compact', 'Every open cover has a finite subcover.'],
      ['Lebesgue number', 'A scale below which every small set sits in one member of the cover.'],
    ],
    math: [[r`X\text{ compact},\ f\text{ continuous}\Rightarrow f(X)\text{ compact};\quad f:X\to\mathbb R\Rightarrow\max f,\ \min f\ \text{attained}`, 'Compactness is preserved by continuous maps; the extreme value theorem.']],
    example: {
      title: 'A cover with no finite subcover',
      q: r`Show that $\{(\frac1n,2):n\ge1\}$ covers $(0,1]$ but has no finite subcover.`,
      a: r`Every $x>0$ has $\frac1n<x$ for large $n$. A finite subfamily has a largest $n=N$, and its union is $(\frac1N,2)$, which misses $\frac1{2N}$.`,
    },
    pitfall: [r`“Compact means bounded.”`, r`In general spaces boundedness may not even make sense, and in $\mathbb R$ the bounded set $(0,1)$ is not compact. Compactness is about covers.`],
    extension: ['Why compactness matters', 'Compactness turns local information into global information: finitely many neighbourhoods suffice, so finitely many conditions control the whole space.'],
    checks: [
      { p: r`What is the smallest number of open intervals of length $0.5$ that can cover $[0,2]$?`, hint: 'Four intervals of total length 2 cannot cover a closed interval of length 2 because they must overlap.', num: 5, tol: 0, why: r`$n$ open intervals of length $0.5$ cover $[0,2]$ exactly when $0.5n>2$.` },
      { p: r`What is the smallest $n$ with $[0.1,1]\subseteq(\frac1n,2)$?`, hint: r`Need $\frac1n<0.1$.`, num: 11, tol: 0, why: r`$\frac1{10}=0.1$ is not less than 0.1; $\frac1{11}$ is.` },
    ],
    qs: [
      nq('application', r`How many of $[0,1]$, $(0,1)$, $\mathbb R$, $\{0\}\cup\{\frac1n\}$, $\mathbb Z$ and a 7-point space are compact?`, 3, 0, r`$[0,1]$, $\{0\}\cup\{\frac1n\}$ and the finite space.`, 'Compactness'),
      nq('application', r`What is the maximum of $x(1-x)$ on the compact interval $[0,1]$?`, 0.25, 0.001, r`At $x=\tfrac12$.`, 'Extreme value theorem'),
      nq('application', r`$[0,1]$ is covered by $[0,0.6)$ and $(0.4,1]$. What is the largest Lebesgue number of this cover?`, 0.2, 0.001, r`Any set of diameter less than 0.2 lies in one piece; $[0.4,0.6]$ has diameter 0.2 and lies in neither.`, 'Lebesgue number'),
      mc('concept', 'Which statement is true for every topological space?', [
        ['A continuous image of a compact space is compact', 'Correct.'],
        ['A compact subset is closed', 'Only in Hausdorff spaces.'],
        ['A closed subset is compact', 'ℝ is closed in itself but not compact.'],
        ['A compact space is finite', '[0, 1] is compact.'],
      ], 'Compactness passes forward through continuous maps.', 'Compactness'),
      mc('transfer', 'An engineer wants to guarantee that a temperature profile, continuous on a closed metal rod, has a hottest point. Which theorem is needed?', [
        ['The extreme value theorem, since the rod is compact', 'Correct.'],
        ['The intermediate value theorem', 'That gives intermediate values, not a maximum.'],
        ['The Hausdorff property', 'It is not enough.'],
        ['None: the maximum may not be attained', 'On a compact rod it is.'],
      ], 'Continuous functions on compact sets attain their extremes.', 'Extreme value theorem'),
      mc('interpretation', r`The function $f(x)=1/x$ is continuous on $(0,1]$ but unbounded. What does this show?`, [
        [r`$(0,1]$ is not compact`, 'Correct: a continuous function on a compact space is bounded.'],
        [r`$f$ is not continuous`, 'It is continuous there.'],
        [r`$(0,1]$ is not connected`, 'It is connected.'],
        ['The extreme value theorem is false', 'Its hypothesis fails.'],
      ], 'Unbounded continuous functions witness non-compactness.', 'Compactness'),
    ],
  },
  {
    id: 'top-u3-3-2',
    title: 'Compact Subsets of Euclidean Space',
    core: r`**Heine–Borel theorem**: a subset of $\mathbb R^n$ is compact if and only if it is **closed and bounded**.

So closed discs, spheres, cubes and the set $\{0\}\cup\{\frac1n:n\ge1\}$ are compact, while open discs (not closed) and lines (not bounded) are not.

In metric spaces compactness has a sequence form. **Bolzano–Weierstrass**: every bounded sequence in $\mathbb R^n$ has a convergent subsequence; more generally a metric space is compact iff every sequence has a subsequence converging in the space. For example $x_n=(-1)^n(1+\frac1n)$ has subsequences converging to $1$ and to $-1$.

**The Cantor set.** Start with $[0,1]$, remove the open middle third, then the middle third of each remaining piece, and repeat. After $k$ steps there are $2^k$ intervals of total length $(\frac23)^k$. The Cantor set is what remains: an intersection of closed sets inside $[0,1]$, so it is compact, yet it has total length 0 and uncountably many points.`,
    terms: [
      ['Heine–Borel', 'In ℝⁿ, compact ⇔ closed and bounded.'],
      ['Bolzano–Weierstrass', 'Bounded sequences in ℝⁿ have convergent subsequences.'],
      ['Sequential compactness', 'Every sequence has a convergent subsequence.'],
      ['Cantor set', 'What survives removing middle thirds forever.'],
    ],
    math: [[r`K\subseteq\mathbb R^n:\ K\text{ compact}\iff K\text{ closed and bounded};\qquad \text{Cantor stage }k:\ 2^k\text{ intervals, length }(2/3)^k`, 'Heine–Borel and the Cantor construction.']],
    example: {
      title: 'Maximising on a disc',
      q: r`Find the maximum of $x+y$ on the closed unit disc.`,
      a: r`The disc is closed and bounded, so compact, and a maximum exists. It is at $(\frac1{\sqrt2},\frac1{\sqrt2})$, where $x+y=\sqrt2\approx1.414$.`,
    },
    pitfall: [r`“Closed and bounded implies compact in every metric space.”`, r`It fails in infinite dimensions and in other metrics: $\mathbb R$ with the metric $\min(|x-y|,1)$ is closed and bounded in itself but not compact.`],
    extension: ['Optimisation', 'Existence proofs in optimisation and economics usually rest on a continuous objective over a compact feasible set.'],
    checks: [
      { p: r`How many of the unit circle, the closed unit disc, the open unit disc, the $x$-axis and $\{(\frac1n,0)\}\cup\{(0,0)\}$ are compact subsets of $\mathbb R^2$?`, hint: 'Closed and bounded.', num: 3, tol: 0, why: 'The circle, the closed disc and the convergent sequence with its limit.' },
      { p: r`How many different limits do convergent subsequences of $(-1)^n(1+\frac1n)$ have?`, hint: 'Split into even and odd n.', num: 2, tol: 0, why: r`$1$ and $-1$.` },
    ],
    qs: [
      nq('application', 'What total length remains after 3 steps of the Cantor construction (four decimals)?', 0.2963, 0.0005, r`$(\frac23)^3=\frac8{27}\approx0.2963$.`, 'Cantor set'),
      nq('application', 'How many intervals remain after 5 steps of the Cantor construction?', 32, 0, r`$2^5$.`, 'Cantor set'),
      nq('application', r`What is the maximum of $x+y$ on the closed unit disc (four decimals)?`, 1.4142, 0.0005, r`$\sqrt2$, at $(\frac1{\sqrt2},\frac1{\sqrt2})$.`, 'Extreme values on compact sets'),
      mc('concept', r`Which subset of $\mathbb R^2$ is compact?`, [
        [r`$\{(x,y):x^2+y^2\le1,\ y\ge0\}$`, 'Correct: closed and bounded.'],
        [r`$\{(x,y):x^2+y^2<1\}$`, 'Not closed.'],
        [r`$\{(x,y):y=x^2\}$`, 'Not bounded.'],
        [r`$\{(\frac1n,0):n\ge1\}$`, 'It misses the limit point (0, 0).'],
      ], 'Heine–Borel: closed and bounded.', 'Heine–Borel'),
      mc('transfer', 'An algorithm searches a closed, bounded box of parameters and keeps a sequence of ever-better candidates. Why is it guaranteed that some subsequence of candidates converges to a point of the box?', [
        ['Bolzano–Weierstrass: the box is compact', 'Correct.'],
        ['Because the algorithm is deterministic', 'Determinism is irrelevant.'],
        ['Because the candidates improve', 'Improvement alone does not give convergence.'],
        ['It is not guaranteed', 'Compactness guarantees it.'],
      ], 'Compact sets trap sequences.', 'Sequential compactness'),
      mc('interpretation', 'The Cantor set has total length 0 but is uncountable and compact. What does this show?', [
        ['Size in length, size in cardinality and compactness are independent ideas', 'Correct.'],
        ['The Cantor set is empty', 'It contains 0, 1/3, 2/3, 1 and many more.'],
        ['Compact sets have positive length', 'This one does not.'],
        ['The construction is wrong', 'It is a standard example.'],
      ], 'Topological and measure-theoretic size differ.', 'Cantor set'),
    ],
  },
  {
    id: 'top-u3-3-3',
    title: 'Connectedness',
    core: r`A space is **disconnected** when it is the union of two disjoint nonempty open sets; otherwise it is **connected**. Equivalently, the only clopen sets are $\varnothing$ and $X$, or every continuous map to the discrete space $\{0,1\}$ is constant.

- The connected subsets of $\mathbb R$ are exactly the **intervals**. $\mathbb Q$ is totally disconnected.
- A continuous image of a connected space is connected. With the previous fact this is the **intermediate value theorem**: if $f:[a,b]\to\mathbb R$ is continuous, it takes every value between $f(a)$ and $f(b)$.
- The **components** of a space are its maximal connected subsets; they partition it. $\mathbb R\setminus\{0,1\}$ has three: $(-\infty,0)$, $(0,1)$, $(1,\infty)$.

The intermediate value theorem is the basis of the **bisection method**: if $f(a)<0<f(b)$, halve the interval and keep the half where the sign changes. For $x^3-x-1$ on $[1,2]$ it closes in on the root $\approx1.3247$.`,
    terms: [
      ['Connected', 'Not a union of two disjoint nonempty open sets.'],
      ['Component', 'A maximal connected subset.'],
      ['Intermediate value theorem', 'Continuous functions on intervals hit every value in between.'],
      ['Totally disconnected', 'Every component is a single point.'],
    ],
    math: [[r`X\text{ connected},\ f\text{ continuous}\Rightarrow f(X)\text{ connected};\quad A\subseteq\mathbb R\text{ connected}\iff A\text{ is an interval}`, 'Connectedness is preserved; connected subsets of the line.']],
    example: {
      title: 'Bisection',
      q: r`Locate the root of $f(x)=x^3-x-1$ in $[1,2]$ to one decimal.`,
      a: r`$f(1)=-1$, $f(2)=5$. $f(1.5)=0.875>0$, so the root is in $[1,1.5]$; $f(1.25)\approx-0.30<0$, so in $[1.25,1.5]$; $f(1.375)\approx0.22>0$, so in $[1.25,1.375]$, and further halving gives $1.3247\ldots$, which rounds to 1.3.`,
    },
    pitfall: [r`“A set that is not open is connected.”`, r`Connectedness is unrelated to openness. $[0,1]\cup[2,3]$ is closed and disconnected.`],
    extension: ['Fixed points', 'The intermediate value theorem shows that every continuous f: [0,1] → [0,1] has a fixed point: apply it to f(x) − x.'],
    checks: [
      { p: r`How many components does $\mathbb R\setminus\{0,1\}$ have?`, hint: 'Two cuts.', num: 3, tol: 0, why: r`$(-\infty,0)$, $(0,1)$, $(1,\infty)$.` },
      { p: r`How many components does $\{x\in[0,10]:\sin x>0\}$ have?`, hint: r`$\sin x>0$ on $(0,\pi)$ and $(2\pi,3\pi)$; $3\pi\approx9.42$.`, num: 2, tol: 0, why: r`The next positive stretch starts at $4\pi\approx12.6$.` },
    ],
    qs: [
      nq('application', r`How many components does $\{(x,y):x^2\ne y^2\}$ have in the plane?`, 4, 0, r`Removing the lines $y=x$ and $y=-x$ leaves four sectors.`, 'Components'),
      nq('application', r`Find the root of $x^3-x-1$ in $[1,2]$ (four decimals).`, 1.3247, 0.001, 'Bisection or Newton’s method.', 'Intermediate value theorem'),
      nq('application', 'How many components does a discrete space with 5 points have?', 5, 0, 'Each point is clopen.', 'Components'),
      mc('concept', 'Which subset of ℝ is connected?', [
        [r`$[0,1)$`, 'Correct: it is an interval.'],
        [r`$[0,1]\cup[2,3]$`, 'Two pieces.'],
        [r`$\mathbb Q\cap[0,1]$`, 'Split it at an irrational.'],
        [r`$\mathbb R\setminus\{0\}$`, 'Two pieces.'],
      ], 'Connected subsets of ℝ are intervals.', 'Connectedness'),
      mc('transfer', 'At 6 a.m. a hiker starts up a trail and reaches the top at 6 p.m.; the next day the hiker walks down the same trail from 6 a.m. to 6 p.m. Why is there a time of day when the hiker is at the same spot on both days?', [
        ['The difference of the two positions is continuous and changes sign, so it is 0 at some time', 'Correct: the intermediate value theorem.'],
        ['Because the hiker walks at constant speed', 'Speed does not matter.'],
        ['By compactness of the trail', 'Compactness alone does not give it.'],
        ['There need not be such a time', 'There must be.'],
      ], 'Sign changes of continuous functions force zeros.', 'Intermediate value theorem'),
      mc('interpretation', r`A continuous map $f:X\to\{0,1\}$ (discrete) is found that takes both values. What follows?`, [
        [r`$X$ is disconnected`, r`Correct: $f^{-1}(0)$ and $f^{-1}(1)$ split it.`],
        [r`$X$ is connected`, 'The opposite.'],
        [r`$f$ is not continuous`, 'It was given as continuous.'],
        [r`$X$ is finite`, 'Not necessarily.'],
      ], 'Non-constant maps to a discrete space detect disconnection.', 'Connectedness'),
    ],
  },
  {
    id: 'top-u3-3-4',
    title: 'Path Connectedness and Cut Points',
    core: r`A **path** from $x$ to $y$ is a continuous map $\gamma:[0,1]\to X$ with $\gamma(0)=x$, $\gamma(1)=y$. A space is **path connected** if any two points are joined by a path. Path connected implies connected, since $[0,1]$ is connected.

The converse fails. The **topologist’s sine curve** $\{(x,\sin\frac1x):0<x\le1\}\cup(\{0\}\times[-1,1])$ is connected but has two path components: no path can reach the segment from the wiggly part. For open subsets of $\mathbb R^n$, though, connected and path connected agree.

A **cut point** of a connected space is a point whose removal disconnects it. Counting cut points, and how many pieces each one leaves, is a quick invariant:
- removing any interior point of a segment leaves 2 pieces; a circle has no cut points;
- the junction of the letter T leaves 3 pieces, the crossing of the letter X leaves 4.

So $T$, $X$, a segment and a circle are pairwise non-homeomorphic. The same idea shows $\mathbb R\not\cong\mathbb R^2$: removing a point disconnects $\mathbb R$ but not $\mathbb R^2$.`,
    terms: [
      ['Path', 'A continuous map from [0, 1].'],
      ['Path connected', 'Any two points are joined by a path.'],
      ['Path component', 'A maximal path-connected subset.'],
      ['Cut point', 'A point whose removal disconnects the space.'],
    ],
    math: [[r`\text{path connected}\Rightarrow\text{connected};\qquad X\cong Y\Rightarrow X\setminus\{p\}\cong Y\setminus\{f(p)\}`, 'Path connectedness and why cut points are invariant.']],
    example: {
      title: 'ℝ is not ℝ²',
      q: r`Why is $\mathbb R$ not homeomorphic to $\mathbb R^2$?`,
      a: r`A homeomorphism $f$ would restrict to a homeomorphism $\mathbb R\setminus\{0\}\cong\mathbb R^2\setminus\{f(0)\}$. The first is disconnected, the second path connected.`,
    },
    pitfall: [r`“Connected implies path connected.”`, 'The topologist’s sine curve is connected with two path components.'],
    extension: ['Letters as spaces', 'Classifying the capital letters up to homeomorphism (treating them as thin curves) is a classic exercise in cut points.'],
    checks: [
      { p: 'Removing the crossing point of the letter X leaves how many components?', hint: 'Count the arms.', num: 4, tol: 0, why: 'Four arms.' },
      { p: 'Removing the junction of the letter T leaves how many components?', hint: 'Count the arms.', num: 3, tol: 0, why: 'Three arms.' },
    ],
    qs: [
      nq('application', 'Removing one point from a circle leaves how many components?', 1, 0, 'An open arc, which is connected.', 'Cut points'),
      nq('application', 'How many path components does the topologist’s sine curve have?', 2, 0, 'The wiggly graph and the vertical segment.', 'Path components'),
      nq('application', 'How many points of the letter Y leave exactly 3 components when removed?', 1, 0, 'Only the junction.', 'Cut points'),
      mc('concept', 'Which pair is homeomorphic?', [
        ['The letter L and the letter I', 'Correct: both are arcs.'],
        ['The letter T and the letter I', 'T has a point leaving 3 components.'],
        ['The letter O and the letter I', 'O has no cut points.'],
        ['The letter X and the letter T', 'Their junctions leave 4 and 3 pieces.'],
      ], 'Bends do not matter; junctions do.', 'Cut points'),
      mc('transfer', 'A network engineer finds a router whose failure splits the network into separate pieces. In topological language, what is it?', [
        ['A cut point', 'Correct.'],
        ['A limit point', 'Unrelated.'],
        ['A component', 'It is a point that separates components.'],
        ['A compact set', 'Unrelated.'],
      ], 'Single points of failure are cut points.', 'Cut points'),
      mc('interpretation', r`A space $X$ is shown to be connected, and a separate argument shows no path joins two of its points. What does this show?`, [
        [r`$X$ is connected but not path connected`, 'Correct: like the topologist’s sine curve.'],
        ['There is an error, since connected implies path connected', 'It does not.'],
        [r`$X$ is disconnected`, 'It was shown connected.'],
        [r`$X$ is an open subset of $\mathbb R^n$`, 'Open connected subsets of ℝⁿ are path connected.'],
      ], 'Path connectedness is strictly stronger.', 'Path connectedness'),
    ],
  },
];
