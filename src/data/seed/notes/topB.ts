import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Topology Unit 2: continuity and homeomorphism. */
export const topB: NoteSpec[] = [
  {
    id: 'top-u2-2-1',
    title: 'Continuous Maps',
    core: r`A map $f:X\to Y$ between topological spaces is **continuous** when the preimage of every open set is open:
$$V\text{ open in }Y\ \Rightarrow\ f^{-1}(V)\text{ open in }X.$$
Equivalent tests:
- preimages of **closed** sets are closed;
- preimages of **basis** sets are open (enough to check a basis);
- in metric spaces, the familiar $\varepsilon$–$\delta$ definition.

Continuity depends on both topologies. Every map **from** a discrete space is continuous, and every map **into** an indiscrete space is continuous. A map from a connected space such as $\mathbb R$ into a discrete space must be constant.

Composites of continuous maps are continuous. Note that continuity is about preimages, not images: $x\mapsto x^2$ is continuous on $\mathbb R$, yet the image of the open set $(-1,1)$ is $[0,1)$, which is not open.`,
    terms: [
      ['Continuous map', 'Preimages of open sets are open.'],
      ['Preimage', r`$f^{-1}(V)=\{x: f(x)\in V\}$.`],
      ['Open map', 'Images of open sets are open (a different property).'],
      ['Constant map', 'Always continuous.'],
    ],
    math: [[r`f\text{ continuous}\iff f^{-1}(V)\in\mathcal T_X\ \text{for all } V\in\mathcal T_Y`, 'The topological definition of continuity.']],
    example: {
      title: 'A preimage in ℝ',
      q: r`Find $f^{-1}((1,4))$ for $f(x)=x^2$.`,
      a: r`$1<x^2<4$ means $1<|x|<2$, so $f^{-1}((1,4))=(-2,-1)\cup(1,2)$: open, as continuity requires.`,
    },
    pitfall: [r`“$f$ is continuous, so it sends open sets to open sets.”`, r`That is an open map. $x\mapsto x^2$ sends $(-1,1)$ to $[0,1)$.`],
    extension: ['Continuity in computation', 'In domain theory, computable functions are exactly the continuous ones for a suitable topology on partial results.'],
    checks: [
      { p: r`Let $S=\{a,b\}$ with open sets $\varnothing,\{a\},S$. How many of the 4 maps $S\to S$ are continuous?`, hint: r`Check the preimage of $\{a\}$.`, num: 3, tol: 0, why: 'The identity and the two constants; the swap pulls {a} back to {b}.' },
      { p: r`How many intervals make up $f^{-1}((1,4))$ for $f(x)=x^2$?`, hint: r`Solve $1<x^2<4$.`, num: 2, tol: 0, why: r`$(-2,-1)\cup(1,2)$.` },
    ],
    qs: [
      nq('application', 'How many maps from the discrete 2-point space to the Sierpiński space are continuous?', 4, 0, 'Every preimage is open in a discrete space.', 'Maps from discrete spaces'),
      nq('application', 'How many maps from the Sierpiński space to the discrete 2-point space are continuous?', 2, 0, r`A non-constant map would pull a singleton back to $\{b\}$, which is not open.`, 'Maps into discrete spaces'),
      nq('application', r`How many continuous maps are there from $\mathbb R$ (standard) to the discrete space $\{0,1\}$?`, 2, 0, r`$f^{-1}(0)$ and $f^{-1}(1)$ would split $\mathbb R$ into two disjoint open sets, so $f$ is constant.`, 'Connectedness and continuity'),
      mc('concept', r`$f:X\to Y$ is continuous. Which must be true?`, [
        [r`The preimage of every closed set in $Y$ is closed in $X$`, 'Correct: complements commute with preimages.'],
        [r`The image of every open set is open`, 'That defines an open map.'],
        [r`The image of every closed set is closed`, 'That defines a closed map.'],
        [r`$f$ is injective`, 'Constant maps are continuous.'],
      ], 'Continuity is about preimages.', 'Equivalent definitions'),
      mc('transfer', 'A thermostat reading is a continuous function of time, and the heater switches to “on” whenever the reading is below 18 °C. Why can the set of times when the heater is on be computed as an open set?', [
        ['It is the preimage of the open set (−∞, 18) under a continuous map', 'Correct.'],
        ['Because time is discrete', 'Time is modelled as ℝ.'],
        ['Because the heater is continuous', 'The switch itself is not continuous.'],
        ['It is closed, not open', 'Strict inequality gives an open set.'],
      ], 'Strict inequalities of continuous functions give open sets.', 'Preimages'),
      mc('interpretation', r`A map $f:\mathbb R\to\mathbb R$ has $f^{-1}((0,1))=[0,1)$. What follows?`, [
        [r`$f$ is not continuous (for the standard topologies)`, 'Correct: [0, 1) is not open.'],
        [r`$f$ is continuous`, 'A continuous map would give an open preimage.'],
        [r`$f$ is constant`, 'Constant preimages are ∅ or ℝ.'],
        ['Nothing', 'The preimage test settles it.'],
      ], 'One bad preimage disproves continuity.', 'Testing continuity'),
    ],
  },
  {
    id: 'top-u2-2-2',
    title: 'Homeomorphisms and Invariants',
    core: r`A **homeomorphism** is a bijection $f:X\to Y$ with $f$ and $f^{-1}$ both continuous. Homeomorphic spaces are the same as topological spaces: the classic joke is that a topologist cannot tell a coffee mug from a doughnut.

Examples:
- $(0,1)\cong\mathbb R$ via $x\mapsto\tan(\pi(x-\tfrac12))$;
- a circle is homeomorphic to the boundary of a square;
- $[0,1)$ is **not** homeomorphic to the circle, although the map $t\mapsto(\cos2\pi t,\sin2\pi t)$ is a continuous bijection between them. Its inverse tears the circle open.

To prove two spaces are **not** homeomorphic, find a **topological invariant**, a property preserved by homeomorphisms, that one has and the other lacks: compactness, connectedness, the number of components, the number of cut points, being Hausdorff. For example $[0,1]$ is compact and $(0,1)$ is not; removing any point from $(0,1)$ disconnects it, but removing a point from a circle does not.

On finite spaces a homeomorphism is just a relabelling of points that carries the open sets onto the open sets. Up to homeomorphism there are 9 topologies on three points.`,
    terms: [
      ['Homeomorphism', 'A continuous bijection with continuous inverse.'],
      ['Topological invariant', 'A property preserved by homeomorphisms.'],
      ['Embedding', 'A homeomorphism onto its image.'],
      ['Continuous bijection', 'Not enough on its own to be a homeomorphism.'],
    ],
    math: [[r`X\cong Y\iff\exists f:X\to Y\ \text{bijective},\ f,\ f^{-1}\ \text{continuous}`, 'The definition of homeomorphism.']],
    example: {
      title: 'Not homeomorphic',
      q: r`Show $[0,1]\not\cong(0,1)$.`,
      a: r`$[0,1]$ is compact (Heine–Borel) and compactness is preserved by continuous maps, but $(0,1)$ is not compact: the cover $(\frac1n,1)$ has no finite subcover.`,
    },
    pitfall: [r`“A continuous bijection is a homeomorphism.”`, r`$[0,1)\to S^1$, $t\mapsto e^{2\pi it}$, is a continuous bijection but not a homeomorphism: $S^1$ is compact and $[0,1)$ is not.`],
    extension: ['Invariance of domain', 'Brouwer proved that ℝᵐ and ℝⁿ are not homeomorphic when m ≠ n; the proof needs algebraic topology.'],
    checks: [
      { p: r`How many homeomorphisms are there from $X=\{a,b,c\}$ with open sets $\varnothing,\{a\},\{a,b\},X$ to itself?`, hint: 'A homeomorphism must preserve the chain of open sets.', num: 1, tol: 0, why: 'Only the identity keeps {a} and {a, b} open.' },
      { p: 'How many homeomorphisms does the discrete 3-point space have to itself?', hint: 'Every bijection works.', num: 6, tol: 0, why: r`$3!=6$.` },
    ],
    qs: [
      nq('application', 'How many homeomorphisms does the Sierpiński space have to itself?', 1, 0, 'The swap is not continuous.', 'Homeomorphisms of finite spaces'),
      nq('application', r`How many of $[0,1]$, $(0,1)$, $\mathbb R$, $[0,1)$ and the circle are homeomorphic to $(0,1)$?`, 2, 0, r`$(0,1)$ and $\mathbb R$. $[0,1]$ and the circle are compact; $[0,1)$ has a point (0) whose removal leaves it connected.`, 'Invariants'),
      nq('application', 'How many topologies on a 3-point set are there up to homeomorphism?', 9, 0, 'Sorting the 29 topologies into relabelling classes gives 9.', 'Classifying finite spaces'),
      mc('concept', r`Which invariant shows that the letter T is not homeomorphic to a line segment?`, [
        ['Removing the junction point leaves 3 components; no point of a segment does that', 'Correct.'],
        ['T is not compact', 'Both are compact.'],
        ['T is not connected', 'Both are connected.'],
        ['T has more points', 'Both have the same cardinality.'],
      ], 'Cut-point counts are invariants.', 'Cut points'),
      mc('transfer', 'A cartographer stretches a map of a country without tearing or gluing. Which property of the regions must stay the same?', [
        ['Which regions share a border, and how many separate pieces each region has', 'Correct: these are topological.'],
        ['The area of each region', 'Stretching changes area.'],
        ['The distances between cities', 'Not preserved.'],
        ['The angles at borders', 'Not preserved.'],
      ], 'Homeomorphisms preserve adjacency and components, not measurements.', 'Invariants'),
      mc('interpretation', r`A student finds a continuous bijection $f:X\to Y$ with $X$ compact and $Y$ Hausdorff. What can be concluded?`, [
        [r`$f$ is a homeomorphism`, 'Correct: closed sets of X are compact, their images compact and so closed in Y.'],
        ['Nothing more', 'This combination forces continuity of the inverse.'],
        [r`$Y$ is discrete`, 'No.'],
        [r`$f$ is constant`, 'It is a bijection.'],
      ], 'Compact to Hausdorff: continuous bijections are homeomorphisms.', 'Compact–Hausdorff lemma'),
    ],
  },
  {
    id: 'top-u2-2-3',
    title: 'Subspaces and Products',
    core: r`**Subspace topology.** For $A\subseteq X$, the open sets of $A$ are the intersections $U\cap A$ with $U$ open in $X$. Openness is relative: $[0,\tfrac12)$ is open in $[0,1]$, since it equals $(-1,\tfrac12)\cap[0,1]$, though it is not open in $\mathbb R$. The integers inherit the discrete topology from $\mathbb R$, as does any finite subset.

**Product topology.** On $X\times Y$ the basis is the set of **boxes** $U\times V$ with $U$ open in $X$ and $V$ open in $Y$. The open sets are unions of boxes, not just boxes: an open disc in $\mathbb R^2$ is not a product but is a union of small squares. The projections $(x,y)\mapsto x$ and $(x,y)\mapsto y$ are continuous, and a map into a product is continuous exactly when both components are.

Familiar spaces are products: $\mathbb R^2=\mathbb R\times\mathbb R$, the cylinder $S^1\times[0,1]$ and the torus $S^1\times S^1$.`,
    terms: [
      ['Subspace topology', r`Open sets $U\cap A$.`],
      ['Product topology', r`Generated by boxes $U\times V$.`],
      ['Projection', r`$\pi_1(x,y)=x$, continuous.`],
      ['Torus', r`$S^1\times S^1$.`],
    ],
    math: [[r`\mathcal T_A=\{U\cap A:U\in\mathcal T_X\},\qquad \mathcal B_{X\times Y}=\{U\times V\}`, 'Subspace open sets and the product basis.']],
    example: {
      title: 'A subspace of a finite space',
      q: r`$X=\{a,b,c\}$ has open sets $\varnothing,\{a\},\{a,b\},X$. Find the subspace topology on $Y=\{a,b\}$.`,
      a: r`Intersect each open set with $Y$: $\varnothing,\{a\},\{a,b\},\{a,b\}$. So the open sets are $\varnothing,\{a\},Y$: a Sierpiński space.`,
    },
    pitfall: [r`“Every open set of $X\times Y$ is a product $U\times V$.”`, r`Only the basis sets are. The open disc in $\mathbb R^2$ is a union of boxes, not a box.`],
    extension: ['Infinite products', 'For infinitely many factors the product topology uses boxes that are restricted in only finitely many coordinates; with this choice Tychonoff’s theorem says products of compact spaces are compact.'],
    checks: [
      { p: r`How many open sets does the subspace $Y=\{a,b\}$ of $X$ (open sets $\varnothing,\{a\},\{a,b\},X$) have?`, hint: r`Intersect with $Y$.`, num: 3, tol: 0, why: r`$\varnothing,\{a\},Y$.` },
      { p: 'How many open sets does the product of two Sierpiński spaces have?', hint: 'List the boxes, then their unions.', num: 6, tol: 0, why: r`$\varnothing$, $\{aa\}$, $\{aa,ab\}$, $\{aa,ba\}$, $\{aa,ab,ba\}$ and everything.` },
    ],
    qs: [
      nq('application', r`How many of $[0,\tfrac12)$, $(\tfrac12,1]$, $[0,1]$, $\{0\}$ and $(0,\tfrac12]$ are open in the subspace $[0,1]$ of $\mathbb R$?`, 3, 0, r`The first three; $\{0\}$ and $(0,\tfrac12]$ are not.`, 'Subspace topology'),
      nq('application', 'How many open sets does the product of a discrete 2-point space and a discrete 3-point space have?', 64, 0, r`The product is discrete on 6 points: $2^6$.`, 'Product topology'),
      nq('application', r`How many open sets does the subspace $\{0,1,2\}$ of $\mathbb R$ have?`, 8, 0, 'A finite subspace of ℝ is discrete.', 'Subspace topology'),
      mc('concept', r`Which set is open in the subspace $\mathbb Z$ of $\mathbb R$?`, [
        [r`Every subset of $\mathbb Z$`, r`Correct: $\{n\}=(n-\tfrac12,n+\tfrac12)\cap\mathbb Z$.`],
        [r`Only $\varnothing$ and $\mathbb Z$`, 'The subspace is discrete.'],
        ['Only the finite subsets', 'Unions of singletons are open too.'],
        ['Only the cofinite subsets', 'That is a different topology.'],
      ], 'ℤ inherits the discrete topology.', 'Subspace topology'),
      mc('transfer', 'A robot arm has two joints, each turning through a full circle. Which space describes its configurations?', [
        ['The torus S¹ × S¹', 'Correct: one circle for each joint.'],
        ['A sphere', 'Two independent angles give a torus.'],
        ['A disc', 'Angles wrap around.'],
        ['A line', 'There are two parameters.'],
      ], 'Independent parameters multiply as a product.', 'Configuration spaces'),
      mc('interpretation', r`A function $f:\mathbb R\to\mathbb R^2$, $f(t)=(\cos t,\ e^t)$ has continuous components. What follows?`, [
        [r`$f$ is continuous for the product topology`, 'Correct: a map into a product is continuous iff its components are.'],
        [r`$f$ is a homeomorphism onto $\mathbb R^2$`, 'It is not onto.'],
        ['Nothing, since only boxes are open', 'The universal property settles it.'],
        [r`$f$ is constant`, 'It is not.'],
      ], 'Continuity into products is componentwise.', 'Product topology'),
    ],
  },
  {
    id: 'top-u2-2-4',
    title: 'Quotient Spaces',
    core: r`Gluing is made precise by the **quotient topology**. Given a space $X$ and an equivalence relation $\sim$, the quotient $X/{\sim}$ is the set of classes, and a set of classes is open when the union of those classes is open in $X$. The quotient map $q:X\to X/{\sim}$ is then continuous, and a map out of the quotient is continuous exactly when its composite with $q$ is.

Standard examples, from the unit square with edges glued (the arrows describe how):
- glue one pair of opposite sides: a **cylinder**; with a twist: a **Möbius band**, which has only one boundary circle;
- glue both pairs without twists (word $aba^{-1}b^{-1}$): the **torus**;
- one pair with a twist (word $abab^{-1}$): the **Klein bottle**;
- both pairs with twists (word $abab$): the **projective plane**.

Collapsing also counts: $[0,1]/\{0\sim1\}$ is a circle, and collapsing the boundary circle of a disc to a point gives a sphere. Gluing changes the counts of vertices and edges, which is how Euler characteristics of surfaces are computed in unit 5.`,
    terms: [
      ['Quotient topology', 'A set of classes is open when its union is open.'],
      ['Quotient map', r`$q:X\to X/{\sim}$, sending each point to its class.`],
      ['Möbius band', 'A strip glued with a half twist.'],
      ['Projective plane', 'A square glued by the word abab.'],
    ],
    math: [[r`V\subseteq X/{\sim}\ \text{open}\iff q^{-1}(V)\ \text{open in } X`, 'The quotient topology.']],
    example: {
      title: 'Counting after gluing',
      q: 'A square has its opposite sides glued without twists to make a torus. How many vertices and edges remain?',
      a: r`All four corners are glued to one point, and the four sides become two edges $a$ and $b$. With one face, $V-E+F=1-2+1=0$.`,
    },
    pitfall: [r`“The quotient of a Hausdorff space is Hausdorff.”`, r`Glue $\mathbb R$ by $x\sim y$ when $x-y\in\mathbb Q$: the quotient has the indiscrete topology.`],
    extension: ['Video games', 'A screen where leaving one edge brings you back on the opposite edge is a torus; adding a flip on one pair of edges makes it a Klein bottle.'],
    checks: [
      { p: 'After gluing a square into a torus, how many distinct vertices remain?', hint: 'Follow the corners around both gluings.', num: 1, tol: 0, why: 'All four corners become one point.' },
      { p: 'How many distinct edges remain?', hint: 'Opposite sides become one edge.', num: 2, tol: 0, why: r`The edges $a$ and $b$.` },
    ],
    qs: [
      nq('application', 'How many boundary circles does a Möbius band have?', 1, 0, 'Following the edge goes round twice before closing up.', 'Möbius band'),
      nq('application', 'A square glued by the word abab gives the projective plane. How many distinct vertices remain?', 2, 0, 'Opposite corners are identified in pairs.', 'Projective plane'),
      nq('application', r`Glue the points $0,1,2,3$ of $[0,3]$ together. The result is a bouquet of how many circles?`, 3, 0, 'Each of the intervals [0,1], [1,2], [2,3] closes into a loop at the common point.', 'Collapsing'),
      mc('concept', 'Which gluing of a square gives a Klein bottle?', [
        ['One pair of opposite sides glued straight, the other pair with a twist', 'Correct: the word abab⁻¹.'],
        ['Both pairs glued straight', 'That is the torus.'],
        ['Both pairs glued with twists', 'That is the projective plane.'],
        ['Only one pair, with a twist', 'That is a Möbius band.'],
      ], 'The twists decide the surface.', 'Gluing squares'),
      mc('transfer', 'An old arcade game wraps the ship from the right edge to the left edge and from the top to the bottom. What is the shape of its world?', [
        ['A torus', 'Correct: both pairs glued without twists.'],
        ['A sphere', 'A sphere would need the edges glued differently.'],
        ['A cylinder', 'Both directions wrap.'],
        ['A Klein bottle', 'There is no flip.'],
      ], 'Wrap-around screens are tori.', 'Quotient spaces'),
      mc('interpretation', r`Under the quotient map $[0,1]\to S^1$ gluing 0 to 1, the set $[0,\tfrac14)$ is not open in the circle. Why?`, [
        [r`Its full preimage is $[0,\tfrac14)\cup\{1\}$, because the class of 0 also contains 1, and that set is not open in $[0,1]$`, 'Correct.'],
        [r`$[0,\tfrac14)$ is closed`, 'It is neither.'],
        ['Quotients have no open sets', 'They have plenty.'],
        ['The circle is discrete', 'It is not.'],
      ], 'Openness in a quotient is tested on the full preimage.', 'Quotient topology'),
    ],
  },
];
