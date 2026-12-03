import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Topology Unit 1: topological spaces. */
export const topA: NoteSpec[] = [
  {
    id: 'top-u1-1-1',
    title: 'Open Sets and Topologies',
    core: r`A **topology** on a set $X$ is a collection $\mathcal T$ of subsets, called **open sets**, such that

1. $\varnothing$ and $X$ are open;
2. any union of open sets is open;
3. any intersection of **finitely many** open sets is open.

The pair $(X,\mathcal T)$ is a **topological space**. There are no distances: the topology only says which sets count as neighbourhoods.

Examples on any set $X$:
- the **discrete** topology, where every subset is open;
- the **indiscrete** topology $\{\varnothing,X\}$;
- the **cofinite** topology: $\varnothing$ and the sets whose complement is finite;
- on $\mathbb R$, the **standard** topology: $U$ is open when every point of $U$ sits in an open interval inside $U$.

Finite sets are a good laboratory. On $\{a,b\}$ there are exactly four topologies: discrete, indiscrete, $\{\varnothing,\{a\},X\}$ and $\{\varnothing,\{b\},X\}$ (the last two are copies of the **Sierpiński space**). On three points there are already 29.

Why only finite intersections? In $\mathbb R$ the open intervals $(-\frac1n,\frac1n)$ have intersection $\{0\}$, which is not open.`,
    terms: [
      ['Topology', 'A collection of subsets containing ∅ and X, closed under arbitrary unions and finite intersections.'],
      ['Discrete topology', 'Every subset is open.'],
      ['Indiscrete topology', r`Only $\varnothing$ and $X$ are open.`],
      ['Cofinite topology', 'The open sets are ∅ and the complements of finite sets.'],
    ],
    math: [[r`\varnothing,X\in\mathcal T;\quad U_i\in\mathcal T\Rightarrow\bigcup_i U_i\in\mathcal T;\quad U,V\in\mathcal T\Rightarrow U\cap V\in\mathcal T`, 'The three axioms of a topology.']],
    example: {
      title: 'Checking the axioms',
      q: r`On $X=\{a,b,c\}$, is $\{\varnothing,\{a\},\{b\},X\}$ a topology?`,
      a: r`No. $\{a\}$ and $\{b\}$ are open but their union $\{a,b\}$ is missing. Adding $\{a,b\}$ gives the topology $\{\varnothing,\{a\},\{b\},\{a,b\},X\}$.`,
    },
    pitfall: [r`“An infinite intersection of open sets is open.”`, r`Only finite intersections are guaranteed: $\bigcap_n(-\frac1n,\frac1n)=\{0\}$ is not open in $\mathbb R$.`],
    extension: ['Finite spaces and preorders', 'A topology on a finite set is the same thing as a preorder (a reflexive, transitive relation): x ≤ y when every open set containing x contains y. Counting topologies is a counting problem about these relations.'],
    checks: [
      { p: 'How many open sets does the discrete topology on a 3-point set have?', hint: 'Every subset is open.', num: 8, tol: 0, why: r`$2^3=8$.` },
      { p: r`How many different topologies are there on the 2-point set $\{a,b\}$?`, hint: 'Decide which of {a} and {b} are open.', num: 4, tol: 0, why: r`Discrete, indiscrete, $\{\varnothing,\{a\},X\}$ and $\{\varnothing,\{b\},X\}$.` },
    ],
    qs: [
      nq('application', 'How many different topologies are there on a 3-point set?', 29, 0, 'Listing every family of subsets that satisfies the axioms gives 29.', 'Counting topologies'),
      nq('application', r`In the topology $\{\varnothing,\{a\},\{a,b\},X\}$ on $X=\{a,b,c\}$, how many open sets contain $b$?`, 2, 0, r`$\{a,b\}$ and $X$.`, 'Open sets on finite spaces'),
      nq('application', r`On $X=\{1,2,3,4,5\}$ the open sets are $\varnothing$ and every set containing $1$. How many open sets are there?`, 17, 0, r`$2^4=16$ sets contain 1, plus $\varnothing$.`, 'Particular point topology'),
      mc('concept', 'Which family is a topology on X = {a, b, c}?', [
        [r`$\{\varnothing,\{a\},\{a,b\},X\}$`, 'Correct: it is closed under unions and intersections.'],
        [r`$\{\varnothing,\{a\},\{b\},X\}$`, r`The union $\{a,b\}$ is missing.`],
        [r`$\{\{a\},X\}$`, r`$\varnothing$ is missing.`],
        [r`$\{\varnothing,\{a,b\},\{b,c\},X\}$`, r`The intersection $\{b\}$ is missing.`],
      ], 'Check ∅, X, unions and finite intersections.', 'Topology axioms'),
      mc('transfer', 'A database lets you search for “all records changed since date d”, and combine searches with OR and with finitely many ANDs. Which structure do the search results form?', [
        ['A topology on the set of records', 'Correct: closed under unions and finite intersections, with ∅ and everything included.'],
        ['A metric', 'There is no distance.'],
        ['A group', 'There is no operation with inverses.'],
        ['Nothing in particular', 'The axioms of a topology are exactly what OR and finite AND give.'],
      ], 'Topologies model “observable” properties closed under OR and finite AND.', 'Topologies as logic'),
      mc('interpretation', r`A student proves $\bigcap_{n\ge1}(-\frac1n,1+\frac1n)=[0,1]$. What does this show?`, [
        ['That an infinite intersection of open sets need not be open', 'Correct: [0, 1] is not open in ℝ.'],
        ['That [0, 1] is open', 'It is closed, not open.'],
        ['That the axioms are wrong', 'The axioms only require finite intersections.'],
        ['That ℝ is not a topological space', 'ℝ is; the example respects the axioms.'],
      ], 'The finite-intersection axiom is sharp.', 'Topology axioms'),
    ],
  },
  {
    id: 'top-u1-1-2',
    title: 'Bases and Standard Topologies',
    core: r`Listing every open set is rarely practical. A **basis** $\mathcal B$ is a collection of subsets such that

1. every point lies in some basis set, and
2. if $x\in B_1\cap B_2$, there is a basis set $B_3$ with $x\in B_3\subseteq B_1\cap B_2$.

The topology **generated** by $\mathcal B$ has as open sets all unions of basis sets (including the empty union $\varnothing$).

- Open intervals $(a,b)$ form a basis for the **standard topology** on $\mathbb R$; open discs form one for $\mathbb R^2$.
- Half-open intervals $[a,b)$ form a basis for the **lower-limit topology** $\mathbb R_\ell$. It is finer: every standard open set is open in $\mathbb R_\ell$, and so is $[0,1)$.
- On an ordered set, open intervals and rays $(a,\to)$, $(\leftarrow,b)$ give the **order topology**. On a finite ordered set every singleton is an interval or a ray, so the order topology is discrete.

A **subbasis** is any collection whose finite intersections form a basis. For example the rays $(a,\infty)$ and $(-\infty,b)$ form a subbasis for $\mathbb R$.`,
    terms: [
      ['Basis', 'Sets whose unions are exactly the open sets.'],
      ['Finer topology', r`$\mathcal T'\supseteq\mathcal T$: more open sets.`],
      ['Lower-limit topology', r`Generated by the intervals $[a,b)$.`],
      ['Subbasis', 'A family whose finite intersections form a basis.'],
    ],
    math: [[r`U\text{ open}\iff\forall x\in U\ \exists B\in\mathcal B:\ x\in B\subseteq U`, 'Openness from a basis.']],
    example: {
      title: 'Generating a topology',
      q: r`Which topology on $X=\{a,b,c\}$ does the basis $\{\{a\},\{a,b\},\{c\}\}$ generate?`,
      a: r`All unions: $\varnothing$, $\{a\}$, $\{c\}$, $\{a,b\}$, $\{a,c\}$, $\{a,b,c\}$. Six open sets.`,
    },
    pitfall: [r`“$[0,1)$ is not open, so it is not open in any topology on $\mathbb R$.”`, r`Openness depends on the topology. In the lower-limit topology $[0,1)$ is a basis set and so open.`],
    extension: ['Second countability', 'ℝ has a countable basis (intervals with rational endpoints); the lower-limit line does not, which makes it a standard counterexample.'],
    checks: [
      { p: r`How many open sets does the basis $\{\{a\},\{a,b\},\{c\}\}$ generate on $\{a,b,c\}$?`, hint: 'Take all unions, including the empty one.', num: 6, tol: 0, why: r`$\varnothing,\{a\},\{c\},\{a,b\},\{a,c\},X$.` },
      { p: r`How many of $(0,1)$, $[0,1)$, $[0,1]$, $\mathbb R\setminus\{0\}$ and $\{0\}$ are open in the standard topology on $\mathbb R$?`, hint: 'Look for an interval around every point.', num: 2, tol: 0, why: r`$(0,1)$ and $\mathbb R\setminus\{0\}$.` },
    ],
    qs: [
      nq('application', r`How many of $(0,1)$, $[0,1)$, $[0,1]$, $\mathbb R\setminus\{0\}$ and $\{0\}$ are open in the lower-limit topology?`, 3, 0, r`$(0,1)$, $[0,1)$ and $\mathbb R\setminus\{0\}$; $[0,1]$ fails at 1 and $\{0\}$ at 0.`, 'Lower-limit topology'),
      nq('application', r`On $X=\{a,b,c,d\}$, how many open sets does the subbasis $\{\{a,b\},\{b,c\}\}$ generate?`, 6, 0, r`Intersections add $\{b\}$; unions add $\{a,b,c\}$; with $\varnothing$ and $X$: six.`, 'Subbasis'),
      nq('application', r`How many open sets does the order topology on $\{1,2,3\}$ (usual order) have?`, 8, 0, r`$\{1\}=(\leftarrow,2)$, $\{2\}=(1,3)$, $\{3\}=(2,\to)$: it is discrete.`, 'Order topology'),
      mc('concept', 'Which collection is a basis for a topology on ℝ?', [
        [r`All intervals $[a,b)$ with $a<b$`, 'Correct: they cover ℝ and intersections of two are again of this form.'],
        [r`All closed intervals $[a,b]$ with $a<b$`, r`$[0,1]\cap[1,2]=\{1\}$ contains no basis set around 1.`],
        [r`All intervals $(a,a+1)$ with $a$ an integer`, 'They miss the integers.'],
        [r`The single set $\{0\}$`, 'It does not cover ℝ.'],
      ], 'A basis must cover X and refine intersections.', 'Basis criteria'),
      mc('transfer', 'A digital image is treated as a set of pixels with the 4-neighbour sets (a pixel and its up, down, left and right neighbours) as a basis. What problem shows up?', [
        ['The intersection of two such crosses need not contain a cross around each of its points, so they are not a basis as they stand', 'Correct: digital topology uses other bases, such as the Khalimsky topology.'],
        ['Pixels are not points', 'They are the points of this set.'],
        ['The image has finitely many pixels', 'Finite sets carry topologies.'],
        ['There is no problem', 'The second basis condition fails.'],
      ], 'Both basis conditions must be checked.', 'Basis criteria'),
      mc('interpretation', r`Every open set of the standard topology on $\mathbb R$ is open in $\mathbb R_\ell$, but not conversely. What does this mean?`, [
        [r`$\mathbb R_\ell$ is strictly finer than the standard topology`, 'Correct.'],
        [r`$\mathbb R_\ell$ is coarser`, 'It has more open sets, not fewer.'],
        ['The two are the same', '[0, 1) separates them.'],
        ['They cannot be compared', 'One contains the other.'],
      ], 'More open sets means finer.', 'Comparing topologies'),
    ],
  },
  {
    id: 'top-u1-1-3',
    title: 'Closed Sets, Closure and Limit Points',
    core: r`A set is **closed** when its complement is open. Closed sets satisfy the mirror-image axioms: $\varnothing$ and $X$ are closed, finite unions and arbitrary intersections of closed sets are closed. A set can be both open and closed (“clopen”), or neither, like $[0,1)$ in $\mathbb R$.

For $A\subseteq X$:
- the **interior** $\operatorname{int}A$ is the largest open set inside $A$;
- the **closure** $\overline A$ is the smallest closed set containing $A$;
- the **boundary** is $\partial A=\overline A\setminus\operatorname{int}A$.

A point $x$ is a **limit point** of $A$ if every open set containing $x$ meets $A$ in a point other than $x$. Then $\overline A=A\cup A'$, where $A'$ is the set of limit points, and $A$ is closed exactly when it contains all its limit points.

In $\mathbb R$: $\overline{(0,1)}=[0,1]$, $\overline{\mathbb Q}=\mathbb R$ (the rationals are **dense**), and $A=\{1/n:n\ge1\}$ has the single limit point 0, so $\overline A=A\cup\{0\}$.`,
    terms: [
      ['Closed set', 'A set whose complement is open.'],
      ['Closure', 'The smallest closed set containing A.'],
      ['Limit point', 'Every neighbourhood meets A away from the point itself.'],
      ['Dense set', r`$\overline A=X$.`],
    ],
    math: [[r`\overline A=A\cup A',\qquad \partial A=\overline A\setminus\operatorname{int}A,\qquad A\text{ closed}\iff A'\subseteq A`, 'Closure, boundary and the limit-point test for closedness.']],
    example: {
      title: 'Closure in a finite space',
      q: r`In $X=\{a,b,c\}$ with open sets $\varnothing,\{a\},\{a,b\},X$, find $\overline{\{b\}}$.`,
      a: r`The closed sets are the complements: $X$, $\{b,c\}$, $\{c\}$, $\varnothing$. The smallest containing $b$ is $\{b,c\}$.`,
    },
    pitfall: [r`“A set that is not open must be closed.”`, r`$[0,1)$ is neither open nor closed in $\mathbb R$; $\mathbb R$ itself is both.`],
    extension: ['Kuratowski’s problem', 'Starting from one subset of ℝ and applying closure and complement repeatedly yields at most 14 different sets, and 14 is attained.'],
    checks: [
      { p: r`How many closed sets does the topology $\{\varnothing,\{a\},\{a,b\},X\}$ on $X=\{a,b,c\}$ have?`, hint: 'Take complements.', num: 4, tol: 0, why: r`$X,\{b,c\},\{c\},\varnothing$.` },
      { p: r`In that space, how many points does $\overline{\{b\}}$ have?`, hint: r`The smallest closed set containing $b$.`, num: 2, tol: 0, why: r`$\overline{\{b\}}=\{b,c\}$.` },
    ],
    qs: [
      nq('application', r`How many points of $\overline{\{1/n:n\ge1\}}$ are not in $\{1/n:n\ge1\}$?`, 1, 0, 'Only the limit point 0 is added.', 'Closure'),
      nq('application', r`How many points does the boundary of $[0,1)\cup\{2\}$ in $\mathbb R$ have?`, 3, 0, r`$\partial=\{0,1,2\}$: the interior is $(0,1)$ and the closure $[0,1]\cup\{2\}$.`, 'Boundary'),
      nq('application', r`How many limit points does $\{1/n\}\cup\{1+1/n\}$ ($n\ge1$) have in $\mathbb R$?`, 2, 0, r`0 and 1; every other point is isolated or far away.`, 'Limit points'),
      mc('concept', 'Which subset of ℝ is closed?', [
        [r`$\{0\}\cup\{1/n:n\ge1\}$`, 'Correct: it contains its only limit point 0.'],
        [r`$\{1/n:n\ge1\}$`, 'It misses its limit point 0.'],
        [r`$\mathbb Q$`, 'Its closure is ℝ.'],
        [r`$(0,1]$`, 'It misses 0.'],
      ], 'Closed sets contain all their limit points.', 'Closed sets'),
      mc('transfer', 'A numerical method only ever produces rational numbers. Why can it still approximate every real number as closely as you like?', [
        ['ℚ is dense in ℝ: its closure is all of ℝ', 'Correct.'],
        ['ℚ is closed', 'It is not closed.'],
        ['ℚ is open', 'It is not open either.'],
        ['Every real number is rational', '√2 is not.'],
      ], 'Density is a statement about closure.', 'Dense sets'),
      mc('interpretation', 'In some topological space a set A satisfies Ā = A and int A = A. What is A?', [
        ['A clopen set', 'Correct: both open and closed.'],
        ['Necessarily ∅ or X', 'In a disconnected space other clopen sets exist.'],
        ['A set with empty boundary that must be finite', 'Finiteness has nothing to do with it.'],
        ['A dense set', 'Dense means Ā = X.'],
      ], 'Clopen sets have empty boundary.', 'Clopen sets'),
    ],
  },
  {
    id: 'top-u1-1-4',
    title: 'Separation Axioms',
    core: r`Separation axioms say how well open sets tell points apart.

- **T₀**: for any two distinct points, some open set contains one but not the other.
- **T₁**: for any two distinct points, each has an open set avoiding the other. Equivalently, every singleton is closed.
- **T₂ (Hausdorff)**: any two distinct points have **disjoint** open neighbourhoods.

Each implies the one before. Metric spaces are Hausdorff (use balls of radius half the distance), so $\mathbb R^n$ is. The Sierpiński space is T₀ but not T₁. The cofinite topology on an infinite set is T₁ but not Hausdorff, because any two nonempty open sets meet.

Hausdorff is the condition that makes limits unique: in a Hausdorff space a sequence has at most one limit. In the indiscrete topology every sequence converges to every point.

On a **finite** set, T₁ forces every singleton to be closed, so every subset is closed and the topology is discrete.`,
    terms: [
      ['T₀', 'Some open set distinguishes any two points.'],
      ['T₁', 'Points are closed.'],
      ['Hausdorff (T₂)', 'Distinct points have disjoint neighbourhoods.'],
      ['Unique limits', 'Sequences in a Hausdorff space have at most one limit.'],
    ],
    math: [[r`\text{metric}\Rightarrow T_2\Rightarrow T_1\Rightarrow T_0`, 'The chain of separation axioms.']],
    example: {
      title: 'Separating in ℝ',
      q: r`Give disjoint open sets around $x=2$ and $y=3$ in $\mathbb R$.`,
      a: r`$|x-y|=1$, so radius $\tfrac12$ works: $(1.5,2.5)$ and $(2.5,3.5)$ are disjoint.`,
    },
    pitfall: [r`“In any topological space a convergent sequence has one limit.”`, r`Only in Hausdorff spaces. In the cofinite topology on $\mathbb R$, the sequence $1,2,3,\dots$ converges to every point.`],
    extension: ['Manifolds', 'The definition of a manifold demands the Hausdorff property; the “line with two origins” is locally like ℝ but fails it.'],
    checks: [
      { p: 'How many of the four topologies on a 2-point set are T₀?', hint: 'Only the indiscrete one fails.', num: 3, tol: 0, why: 'Discrete and the two Sierpiński spaces.' },
      { p: 'How many of them are Hausdorff?', hint: 'Disjoint neighbourhoods of both points.', num: 1, tol: 0, why: 'Only the discrete topology.' },
    ],
    qs: [
      nq('application', 'How many of the 29 topologies on a 3-point set are T₀?', 19, 0, 'Brute-force count; T₀ topologies on a finite set correspond to partial orders, and there are 19 on three labelled points.', 'Counting T₀ spaces'),
      nq('application', 'How many topologies on a 3-point set are T₁?', 1, 0, 'On a finite set T₁ forces the discrete topology.', 'T₁ on finite sets'),
      nq('application', 'In the cofinite topology on ℝ, what is the largest number of pairwise disjoint nonempty open sets?', 1, 0, 'Two nonempty cofinite sets always meet, since their complements are finite.', 'Cofinite topology'),
      mc('concept', 'Which space is T₁ but not Hausdorff?', [
        ['ℝ with the cofinite topology', 'Correct: points are closed but any two open sets meet.'],
        ['ℝ with the standard topology', 'It is Hausdorff.'],
        ['The Sierpiński space', 'It is not even T₁.'],
        ['A discrete space', 'It is Hausdorff.'],
      ], 'Cofinite topologies separate points but not neighbourhoods.', 'Separation axioms'),
      mc('transfer', 'An analysis program claims a sequence of matrices converges, and you want to use its limit. Why does the Hausdorff property of the matrix space matter?', [
        ['It guarantees the limit is unique, so “the limit” makes sense', 'Correct.'],
        ['It makes the sequence converge', 'Convergence is a separate question.'],
        ['It makes the matrices invertible', 'Unrelated.'],
        ['It is irrelevant', 'Without it limits may not be unique.'],
      ], 'Hausdorff gives unique limits.', 'Unique limits'),
      mc('interpretation', 'In a finite space X every singleton turns out to be closed. What can you conclude?', [
        ['X is discrete', 'Correct: every subset is a finite union of closed points, so every subset is closed and every subset is open.'],
        ['X is indiscrete', 'Closed singletons force the opposite.'],
        ['X is not Hausdorff', 'Discrete spaces are Hausdorff.'],
        ['Nothing', 'T₁ is very strong on finite sets.'],
      ], 'Finite T₁ spaces are discrete.', 'T₁ on finite sets'),
    ],
  },
];
