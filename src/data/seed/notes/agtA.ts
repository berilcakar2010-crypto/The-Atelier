import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Advanced Graph Theory Units 1–2: matchings, connectivity and flows. */
export const agtA: NoteSpec[] = [
  {
    id: 'agt-u1-1-1',
    title: 'Augmenting Paths and Maximum Matchings',
    core: r`A **matching** $M$ in a graph $G$ is a set of edges with no shared endpoint. Its size is $|M|$; the largest size is the **matching number** $\nu(G)$. A matching is **perfect** if it covers every vertex, which needs an even number of vertices.

**Maximal is not maximum.** A matching that cannot be enlarged by adding an edge is *maximal*. On the path $a\!-\!b\!-\!c\!-\!d$, the single edge $bc$ is maximal, but $\{ab,cd\}$ is larger. A maximal matching always has at least half the size of a maximum one.

**Augmenting paths.** An **$M$-alternating path** uses edges in and out of $M$ in turn. It is **$M$-augmenting** if both its ends are uncovered by $M$. Swapping the edges along an augmenting path (taking the symmetric difference $M\triangle P$) gives a matching with one more edge.

**Berge’s theorem (1957).** $M$ is maximum if and only if there is no $M$-augmenting path. So a maximum matching can be built by starting from any matching and augmenting until no augmenting path is left; in a bipartite graph a search from the uncovered vertices finds one, and Edmonds’ blossom algorithm does the same in general graphs.

**Small cases.**
- Paths and cycles: $\nu(P_n)=\nu(C_n)=\lfloor n/2\rfloor$.
- Complete graphs: $K_{2m}$ has $(2m-1)(2m-3)\cdots3\cdot1$ perfect matchings, so $K_6$ has 15.
- The Petersen graph (10 vertices) has $\nu=5$.

**Edge covers.** An **edge cover** is a set of edges touching every vertex. Gallai’s identity: if $G$ has no isolated vertex, the smallest edge cover has $n-\nu(G)$ edges.`,
    terms: [
      ['Matching', 'A set of edges, no two sharing an endpoint.'],
      ['Matching number ν(G)', 'The size of a largest matching.'],
      ['Maximal matching', 'A matching that no single edge can extend; not necessarily maximum.'],
      ['Augmenting path', 'An alternating path whose two ends are both uncovered.'],
      ['Perfect matching', 'A matching covering every vertex.'],
      ['Edge cover', 'A set of edges touching every vertex.'],
    ],
    math: [
      [r`M\text{ maximum}\iff\text{no }M\text{-augmenting path}`, 'Berge’s theorem.'],
      [r`\#\{\text{perfect matchings of }K_{2m}\}=(2m-1)!!=\frac{(2m)!}{2^m\,m!}`, 'Pair the first vertex, then recurse.'],
      [r`\rho(G)=n-\nu(G)`, 'Gallai: the smallest edge cover ρ, for G without isolated vertices.'],
    ],
    example: {
      title: 'Augmenting on a path',
      q: r`On the path $v_1v_2v_3v_4v_5v_6$, take $M=\{v_2v_3,\,v_4v_5\}$. Find an augmenting path and the new matching.`,
      a: r`$v_1$ and $v_6$ are uncovered, and $v_1v_2v_3v_4v_5v_6$ alternates: out, in, out, in, out. Swapping gives $\{v_1v_2,v_3v_4,v_5v_6\}$, a perfect matching of size $3=\lfloor6/2\rfloor$.`,
    },
    pitfall: ['“A maximal matching is a maximum matching.”', 'Maximal only means no single edge can be added. On a path of 4 vertices, the middle edge is maximal with size 1, while the maximum is 2.'],
    extension: ['Assignment problems', 'Matching applicants to positions, students to projects or kidneys to compatible donors are matching problems; weighted versions are solved by the Hungarian algorithm.'],
    checks: [
      { p: r`What is $\nu(C_9)$, the matching number of a cycle on 9 vertices?`, hint: 'Each edge covers two vertices.', num: 4, tol: 0, why: r`$\lfloor9/2\rfloor=4$; one vertex is always left uncovered.` },
      { p: r`How many perfect matchings does $K_6$ have?`, hint: 'Partner the first vertex, then match the remaining 4.', num: 15, tol: 0, why: r`$5\cdot3\cdot1=15$.` },
    ],
    qs: [
      nq('application', r`How many perfect matchings does $K_8$ have?`, 105, 0, r`$7\cdot5\cdot3\cdot1=105$.`, 'Counting matchings'),
      nq('application', r`What is the smallest edge cover of the cycle $C_7$?`, 4, 0, r`Gallai: $7-\nu(C_7)=7-3=4$.`, 'Edge covers'),
      nq('application', 'What is the matching number of the Petersen graph?', 5, 0, 'It has 10 vertices and a perfect matching (the five spokes), so ν = 5.', 'Matching number'),
      mc('concept', 'Why does an augmenting path increase a matching by exactly one edge?', [
        ['It has one more edge outside M than inside, and swapping keeps a matching', 'Correct: both ends are uncovered, so the swap stays valid.'],
        ['It adds every edge of the path to M', 'Edges of M on the path are removed.'],
        ['It removes one edge of M', 'The total goes up, not down.'],
        ['It doubles the matching', 'The gain is exactly one.'],
      ], 'An augmenting path alternates and begins and ends outside M.', 'Augmenting paths'),
      mc('transfer', 'A greedy scheduler pairs workers one at a time until no compatible pair is left. What can you guarantee?', [
        ['At least half as many pairs as the best possible', 'Correct: a maximal matching has at least ν/2 edges.'],
        ['The best possible number of pairs', 'Greedy gives a maximal, not maximum, matching.'],
        ['Every worker is paired', 'A perfect matching may not exist.'],
        ['Nothing at all', 'The factor 1/2 is guaranteed.'],
      ], 'Each edge of a maximum matching touches some edge of a maximal one.', 'Maximal matchings'),
      mc('interpretation', 'A search from every uncovered vertex finds no augmenting path. What does Berge’s theorem tell you?', [
        ['The current matching is maximum', 'Correct.'],
        ['The graph has a perfect matching', 'Only if every vertex is covered.'],
        ['The graph is bipartite', 'Berge’s theorem holds in every graph.'],
        ['A larger matching may still exist', 'Berge rules that out.'],
      ], 'No augmenting path is a certificate of maximality.', 'Berge’s theorem'),
    ],
  },
  {
    id: 'agt-u1-1-2',
    title: 'Hall’s Theorem and Bipartite Matching',
    core: r`Let $G$ be bipartite with parts $X$ and $Y$. For $S\subseteq X$ write $N(S)$ for the set of neighbours of $S$.

**Hall’s theorem (1935).** $G$ has a matching covering all of $X$ if and only if
$$|N(S)|\ge|S|\quad\text{for every }S\subseteq X.$$
The condition is plainly necessary: the vertices of $S$ need distinct partners in $N(S)$. The content is that it is also sufficient. When it fails, a set $S$ with $|N(S)|<|S|$ is a short certificate that no such matching exists.

**Consequences.**
- Every $k$-regular bipartite graph with $k\ge1$ has a perfect matching. Repeating this splits its edges into $k$ perfect matchings.
- **König’s theorem (1931):** in a bipartite graph, the matching number equals the smallest **vertex cover** (a set of vertices touching every edge): $\nu(G)=\tau(G)$. In general graphs only $\nu\le\tau$ holds: for the triangle, $\nu=1$ and $\tau=2$.

**Counting perfect matchings.**
- $K_{n,n}$ has $n!$ of them, so $K_{4,4}$ has 24.
- The cube $Q_3$ has 9.
- A $2\times n$ grid has $F_{n+1}$ of them (domino tilings), so $2\times6$ has 13.

In general the count is the **permanent** of the $X\times Y$ biadjacency matrix, which is hard to compute even though finding one perfect matching is easy.`,
    terms: [
      ['Neighbourhood N(S)', 'All vertices adjacent to some vertex of S.'],
      ['Hall’s condition', '|N(S)| ≥ |S| for every subset S of one side.'],
      ['Vertex cover', 'A set of vertices touching every edge.'],
      ['König’s theorem', 'In bipartite graphs the largest matching equals the smallest vertex cover.'],
      ['Regular graph', 'Every vertex has the same degree.'],
      ['Permanent', 'Like the determinant but with all signs +; counts perfect matchings of a bipartite graph.'],
    ],
    math: [
      [r`\exists\text{ matching covering }X\iff|N(S)|\ge|S|\ \ \forall S\subseteq X`, 'Hall’s theorem.'],
      [r`\nu(G)=\tau(G)\quad(G\text{ bipartite})`, 'König’s theorem.'],
    ],
    example: {
      title: 'A Hall violator',
      q: r`Applicants $a,b,c$ are each qualified for jobs: $a$ for $\{1\}$, $b$ for $\{1\}$, $c$ for $\{1,2,3\}$. Can everyone be hired? How many can?`,
      a: r`$S=\{a,b\}$ has $N(S)=\{1\}$, so $|N(S)|<|S|$: no. At most one of $a,b$ gets job 1, and $c$ takes job 2 or 3, so 2 can be hired. The vertex cover $\{1,c\}$ of size 2 proves this, as König’s theorem predicts.`,
    },
    pitfall: ['“Checking |N(S)| ≥ |S| for single vertices and for all of X is enough.”', 'Hall’s condition must hold for every subset. In the example, each single applicant and the whole set pass, but {a, b} fails.'],
    extension: ['Systems of distinct representatives', 'Hall’s theorem was first stated for choosing one distinct element from each of a family of sets, which is the same problem in other words.'],
    checks: [
      { p: r`How many perfect matchings does $K_{4,4}$ have?`, hint: 'Each left vertex picks a distinct right vertex.', num: 24, tol: 0, why: r`$4!=24$.` },
      { p: 'In the applicants example (a and b want only job 1; c wants jobs 1, 2 or 3), what is the largest number that can be hired?', hint: 'Find a vertex cover too.', num: 2, tol: 0, why: 'The cover {1, c} has size 2, and a matching of size 2 exists.' },
    ],
    qs: [
      nq('application', r`How many perfect matchings does the cube $Q_3$ have?`, 9, 0, 'Enumerating the matchings of the 12 edges gives 9.', 'Counting matchings'),
      nq('application', r`How many perfect matchings does the $2\times6$ grid graph have?`, 13, 0, r`They are domino tilings of a $2\times6$ board: $F_7=13$.`, 'Counting matchings'),
      nq('application', r`What is the smallest vertex cover of $K_{3,5}$?`, 3, 0, 'The 3-vertex side covers every edge, and ν = 3, so by König τ = 3.', 'König’s theorem'),
      mc('concept', 'Why is Hall’s condition necessary?', [
        ['The vertices of S need |S| distinct partners, all inside N(S)', 'Correct.'],
        ['Because the graph is regular', 'Regularity is not assumed.'],
        ['Because every vertex has degree at least 1', 'That covers only single vertices.'],
        ['It is not necessary, only sufficient', 'It is both.'],
      ], 'Matched partners are distinct neighbours.', 'Hall’s theorem'),
      mc('transfer', 'Every one of 30 students likes exactly 4 of 30 clubs, and every club is liked by exactly 4 students. Can each student lead a different club they like?', [
        ['Yes: the graph is 4-regular bipartite, so it has a perfect matching', 'Correct.'],
        ['Only if 4 divides 30', 'Regularity is all that matters.'],
        ['No: some club is liked by too few', 'Every club is liked by 4.'],
        ['It cannot be decided', 'Hall’s theorem decides it.'],
      ], 'Regular bipartite graphs satisfy Hall’s condition.', 'Regular bipartite graphs'),
      mc('interpretation', 'Why is König’s theorem called a min–max theorem?', [
        ['A maximum (largest matching) equals a minimum (smallest cover), so each certifies the other', 'Correct.'],
        ['It finds the minimum and maximum degree', 'It concerns matchings and covers.'],
        ['It holds for all graphs', 'Only bipartite graphs; the triangle is a counterexample.'],
        ['It bounds the number of vertices', 'It equates two optima.'],
      ], 'Equal optima give short proofs of optimality.', 'König’s theorem'),
    ],
  },
  {
    id: 'agt-u1-1-3',
    title: 'Tutte’s Theorem and Perfect Matchings',
    core: r`For general graphs, Hall’s condition is replaced by a condition on **odd components**. For a set $S$ of vertices, let $o(G-S)$ be the number of components of $G-S$ with an odd number of vertices.

**Tutte’s theorem (1947).** $G$ has a perfect matching if and only if
$$o(G-S)\le|S|\quad\text{for every }S\subseteq V.$$
Necessity: each odd component needs at least one vertex matched out of it, and that partner lies in $S$.

**Tutte–Berge formula.** More generally,
$$\nu(G)=\min_{S\subseteq V}\frac{n+|S|-o(G-S)}{2}.$$
For the star $K_{1,5}$, take $S$ = the centre: $o(G-S)=5$, so $\nu\le(6+1-5)/2=1$.

**Petersen’s theorem (1891).** Every 3-regular graph without a bridge has a perfect matching. The Petersen graph itself has exactly 6 perfect matchings. A bridge can break this: three copies of a small odd gadget hung by bridges from one centre vertex give a 3-regular graph where deleting the centre leaves 3 odd components.

**Small counts.**
- The cycle $C_{2m}$ has 2 perfect matchings.
- The triangular prism (two triangles joined by three rungs) has 4: all three rungs, or one rung plus a triangle edge on each side.`,
    terms: [
      ['Odd component', 'A connected component with an odd number of vertices.'],
      ['Tutte’s condition', 'o(G − S) ≤ |S| for every vertex set S.'],
      ['Tutte–Berge formula', 'ν(G) = min over S of (n + |S| − o(G − S))/2.'],
      ['Bridge', 'An edge whose removal disconnects the graph.'],
      ['Cubic graph', 'A 3-regular graph.'],
      ['Barrier', 'A set S attaining the minimum in the Tutte–Berge formula.'],
    ],
    math: [
      [r`\text{perfect matching}\iff o(G-S)\le|S|\ \ \forall S`, 'Tutte’s theorem.'],
      [r`\nu(G)=\min_S\tfrac12\big(n+|S|-o(G-S)\big)`, 'Tutte–Berge formula.'],
    ],
    example: {
      title: 'An unbalanced bipartite graph',
      q: r`Use the Tutte–Berge formula to find $\nu(K_{2,7})$.`,
      a: r`Take $S$ = the 2-vertex side. $G-S$ is 7 isolated vertices, all odd, so $\nu\le(9+2-7)/2=2$. A matching of size 2 exists, so $\nu=2$.`,
    },
    pitfall: ['“Tutte’s condition only needs checking for S = ∅.”', 'S = ∅ only says every component is even. The star K₁,₃ is connected with 4 vertices but fails at S = the centre.'],
    extension: ['Chemistry', 'Perfect matchings of a molecule’s carbon skeleton are its Kekulé structures; benzene, a 6-cycle, has 2.'],
    checks: [
      { p: r`For $K_{1,5}$ with $S$ the centre, what is $\frac12\big(n+|S|-o(G-S)\big)$?`, hint: 'n = 6, |S| = 1, five odd components.', num: 1, tol: 0, why: r`$(6+1-5)/2=1$, which equals $\nu(K_{1,5})$.` },
      { p: 'How many perfect matchings does the Petersen graph have?', hint: 'Enumerate, or recall the standard count.', num: 6, tol: 0, why: 'Exhaustive search finds 6.' },
    ],
    qs: [
      nq('application', 'How many perfect matchings does the triangular prism have?', 4, 0, 'All three rungs, or one of 3 rungs with the forced triangle edges: 1 + 3 = 4.', 'Counting matchings'),
      nq('application', r`What is $\nu(K_{2,7})$?`, 2, 0, r`Tutte–Berge with $S$ the small side gives $(9+2-7)/2=2$.`, 'Tutte–Berge formula'),
      nq('application', 'How many perfect matchings does a 10-cycle have?', 2, 0, 'Alternate edges, starting at either of two edges.', 'Counting matchings'),
      mc('concept', 'Why must each odd component of G − S send a matching edge into S in a perfect matching?', [
        ['An odd set cannot be perfectly matched within itself', 'Correct: one vertex must be matched outside, and only S is reachable.'],
        ['Because S is independent', 'Not assumed.'],
        ['Because odd components are trees', 'They need not be.'],
        ['They need not', 'Parity forces it.'],
      ], 'Parity drives Tutte’s condition.', 'Tutte’s theorem'),
      mc('transfer', 'A chemist checks whether a cubic, bridgeless molecular graph has a Kekulé structure (a perfect matching). What does theory say?', [
        ['It always has one, by Petersen’s theorem', 'Correct.'],
        ['Only if it is bipartite', 'Petersen’s theorem needs no bipartiteness.'],
        ['Only if it has an even number of rings', 'Not a condition.'],
        ['It never does', 'It always does.'],
      ], 'Cubic and bridgeless suffice.', 'Petersen’s theorem'),
      mc('interpretation', 'A set S with o(G − S) = |S| + 2 is found. What does it show?', [
        ['G has no perfect matching; at least two vertices stay unmatched', 'Correct: ν ≤ (n − 2)/2.'],
        ['G has exactly two perfect matchings', 'It rules out perfect matchings.'],
        ['G is disconnected', 'G − S may be, not G.'],
        ['Nothing', 'It certifies a deficiency of 2.'],
      ], 'Each excess odd component costs one unmatched vertex.', 'Tutte–Berge formula'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'agt-u2-2-1',
    title: 'Vertex and Edge Connectivity',
    core: r`A connected graph can be more or less robust. The **vertex connectivity** $\kappa(G)$ is the fewest vertices whose removal disconnects $G$ or leaves one vertex. The **edge connectivity** $\kappa'(G)$ is the fewest edges whose removal disconnects it. $G$ is **$k$-connected** if $\kappa(G)\ge k$.

**Whitney’s inequality.** $\kappa(G)\le\kappa'(G)\le\delta(G)$, where $\delta$ is the minimum degree: deleting all edges at a vertex of minimum degree isolates it, and deleting one endpoint of each edge in a minimum edge cut separates the graph.

**Standard values.**
| Graph | $\kappa$ | $\kappa'$ |
|---|---|---|
| $K_n$ | $n-1$ | $n-1$ |
| $K_{m,n}$, $m\le n$ | $m$ | $m$ |
| cycle $C_n$ | 2 | 2 |
| cube $Q_d$ | $d$ | $d$ |
| Petersen graph | 3 | 3 |
| tree | 1 | 1 |

**The inequalities can be strict.** Two copies of $K_4$ sharing one vertex have $\delta=3$ and $\kappa'=3$, but the shared vertex is a **cut vertex**, so $\kappa=1$.

**Fewest edges.** A $k$-edge-connected graph on $n$ vertices has minimum degree at least $k$, hence at least $\lceil kn/2\rceil$ edges. Harary’s graphs show this is attained; for $k=3$, $n=10$ the Petersen graph does it with 15 edges.`,
    terms: [
      ['Vertex connectivity κ', 'The fewest vertices whose removal disconnects the graph (or leaves one vertex).'],
      ['Edge connectivity κ′', 'The fewest edges whose removal disconnects the graph.'],
      ['Cut vertex', 'A vertex whose removal disconnects the graph.'],
      ['k-connected', 'κ(G) ≥ k.'],
      ['Whitney’s inequality', 'κ ≤ κ′ ≤ δ.'],
      ['Separating set', 'A set of vertices whose removal disconnects the graph.'],
    ],
    math: [
      [r`\kappa(G)\le\kappa'(G)\le\delta(G)`, 'Whitney’s inequality.'],
      [r`|E|\ge\left\lceil\frac{kn}{2}\right\rceil\ \ \text{if }\kappa'(G)\ge k`, 'Degree-sum lower bound.'],
    ],
    example: {
      title: 'Connectivity of a complete bipartite graph',
      q: r`Find $\kappa(K_{3,5})$.`,
      a: r`Removing the 3-vertex side leaves 5 isolated vertices, so $\kappa\le3$. Removing any 2 vertices leaves a vertex on each side, and every left vertex is adjacent to every right vertex, so the rest stays connected. Hence $\kappa=3$.`,
    },
    pitfall: ['“High minimum degree means high connectivity.”', 'Two K₄’s sharing a vertex have minimum degree 3, but one vertex disconnects them.'],
    extension: ['Network design', 'Data centres and power grids are designed to be k-connected so that any k − 1 failures leave everything reachable.'],
    checks: [
      { p: r`What is $\kappa(K_{3,5})$?`, hint: 'Remove the smaller side.', num: 3, tol: 0, why: 'The smaller side is a minimum separator.' },
      { p: r`What is $\kappa(Q_4)$ for the 4-dimensional cube?`, hint: 'κ(Q_d) = d.', num: 4, tol: 0, why: r`$Q_4$ is 4-regular and 4-connected.` },
    ],
    qs: [
      nq('application', r`What is $\kappa'(K_6)$?`, 5, 0, r`$\kappa'(K_n)=n-1$.`, 'Edge connectivity'),
      nq('application', r`What is $\kappa$ of two copies of $K_4$ glued at one vertex?`, 1, 0, 'The shared vertex is a cut vertex.', 'Cut vertices'),
      nq('application', 'What is the fewest edges in a 3-edge-connected graph on 10 vertices?', 15, 0, r`At least $\lceil30/2\rceil=15$, attained by the Petersen graph.`, 'Edge bounds'),
      mc('concept', 'Why is κ′(G) ≤ δ(G)?', [
        ['Deleting the edges at a vertex of minimum degree isolates it', 'Correct.'],
        ['Because every graph is regular', 'Not assumed.'],
        ['Because κ = δ always', 'κ can be smaller.'],
        ['Because trees have δ = 1', 'That is a special case.'],
      ], 'A minimum-degree vertex gives an edge cut of size δ.', 'Whitney’s inequality'),
      mc('transfer', 'A network must stay connected after any 2 routers fail. What property does it need?', [
        ['Vertex connectivity at least 3', 'Correct: κ ≥ 3.'],
        ['Edge connectivity at least 2', 'That concerns links, not routers, and allows one failure.'],
        ['Minimum degree at least 2', 'Necessary only.'],
        ['A Hamiltonian cycle', 'That gives only κ ≥ 2.'],
      ], 'Surviving k − 1 vertex failures means κ ≥ k.', 'k-connectivity'),
      mc('interpretation', 'A graph has κ = 1 and κ′ = 3. What does it say?', [
        ['One vertex failure can disconnect it, but no two link failures can', 'Correct.'],
        ['It is a tree', 'Trees have κ′ = 1.'],
        ['It is 3-connected', 'κ = 1.'],
        ['The numbers are impossible', 'Two glued K₄’s have them.'],
      ], 'Vertex and edge robustness can differ.', 'Connectivity'),
    ],
  },
  {
    id: 'agt-u2-2-2',
    title: 'Menger’s Theorem',
    core: r`Paths that share no inner vertex are **internally disjoint**. Many disjoint paths between $u$ and $v$ make it hard to separate them; Menger’s theorem says the two are measured by the same number.

**Menger’s theorem (1927), vertex form.** If $u$ and $v$ are not adjacent, the largest number of internally disjoint $u$–$v$ paths equals the smallest number of vertices (other than $u,v$) whose removal separates $u$ from $v$.

**Edge form.** The largest number of edge-disjoint $u$–$v$ paths equals the smallest number of edges whose removal separates $u$ from $v$.

**Whitney’s characterisation.** A graph with at least $k+1$ vertices is $k$-connected if and only if every two vertices are joined by $k$ internally disjoint paths. Similarly for edges.

**Examples.**
- Opposite corners of the cube $Q_3$: 3 internally disjoint paths, one starting along each axis. Removing the 3 neighbours of a corner separates it.
- Two vertices on the 3-side of $K_{3,4}$: 4 paths of length 2, one through each vertex of the other side.
- Two vertices of $K_5$: the direct edge plus 3 paths of length 2 make 4 edge-disjoint paths, matching $\kappa'(K_5)=4$.
- Opposite vertices of $C_8$: the two arcs.

Menger’s theorem follows from the max-flow min-cut theorem (next topic) by giving every vertex or edge capacity 1.`,
    terms: [
      ['Internally disjoint paths', 'Paths sharing only their ends.'],
      ['Edge-disjoint paths', 'Paths sharing no edge.'],
      ['u–v separator', 'A vertex set whose removal leaves no u–v path.'],
      ['Menger’s theorem', 'The most disjoint u–v paths equals the smallest u–v separator.'],
      ['Fan lemma', 'In a k-connected graph, a vertex has k paths to any k-set that share only the start.'],
    ],
    math: [
      [r`\max\#\{\text{internally disjoint }u\text{–}v\text{ paths}\}=\min|S|,\ S\text{ separates }u,v`, 'Menger, vertex form (u, v non-adjacent).'],
      [r`\kappa(G)\ge k\iff\text{every pair has }k\text{ internally disjoint paths}`, 'Whitney’s characterisation.'],
    ],
    example: {
      title: 'Disjoint routes across a cube',
      q: r`Show that opposite corners $000$ and $111$ of $Q_3$ are joined by 3 internally disjoint paths, and no more.`,
      a: r`$000\to100\to110\to111$, $000\to010\to011\to111$, $000\to001\to101\to111$ share no inner vertex. Removing the three neighbours of $000$ separates the corners, so 3 is the most.`,
    },
    pitfall: ['“Menger’s vertex form applies to adjacent vertices too.”', 'No set of other vertices separates adjacent vertices. The statement needs u, v non-adjacent, or delete the edge first and add 1.'],
    extension: ['Fault-tolerant routing', 'Sending copies of a message along k disjoint paths lets it arrive even if k − 1 intermediate nodes fail.'],
    checks: [
      { p: r`How many internally disjoint paths join opposite corners of $Q_3$?`, hint: 'Each corner has 3 neighbours.', num: 3, tol: 0, why: 'Three paths exist, and 3 neighbours separate the corners.' },
      { p: r`How many internally disjoint paths join two vertices on the 3-vertex side of $K_{3,4}$?`, hint: 'Count the other side.', num: 4, tol: 0, why: 'One path through each of the 4 vertices; removing those 4 separates them.' },
    ],
    qs: [
      nq('application', r`How many edge-disjoint paths join two vertices of $K_5$?`, 4, 0, r`The direct edge and 3 two-step paths; $\kappa'(K_5)=4$.`, 'Edge form'),
      nq('application', 'How many internally disjoint paths join two non-adjacent vertices of the Petersen graph?', 3, 0, 'The Petersen graph is 3-connected and 3-regular.', 'Menger’s theorem'),
      nq('application', r`How many internally disjoint paths join opposite vertices of $C_8$?`, 2, 0, 'The two arcs; deleting one vertex from each separates them.', 'Menger’s theorem'),
      mc('concept', 'Why are there never more disjoint u–v paths than vertices in a u–v separator?', [
        ['Each path must pass through a different vertex of the separator', 'Correct.'],
        ['Because paths are short', 'Length is irrelevant.'],
        ['Because the graph is bipartite', 'Not assumed.'],
        ['There can be more', 'Not for internally disjoint paths.'],
      ], 'The easy direction of Menger.', 'Menger’s theorem'),
      mc('transfer', 'A city wants 4 routes between two hospitals so that any 3 closed junctions leave one open. What must it check?', [
        ['That no 3 junctions separate the hospitals', 'Correct: by Menger, then 4 disjoint routes exist.'],
        ['That each hospital has degree 4', 'Necessary but not sufficient.'],
        ['That the map is planar', 'Irrelevant.'],
        ['That there are 4 shortest paths', 'Shortest paths can share junctions.'],
      ], 'Separators and disjoint paths match.', 'Menger’s theorem'),
      mc('interpretation', 'A search finds 3 disjoint u–v paths and a u–v separator of size 3. What follows?', [
        ['Both are optimal: 3 is the answer to both questions', 'Correct.'],
        ['A 4th path may exist', 'The separator rules it out.'],
        ['A smaller separator may exist', 'The 3 paths rule it out.'],
        ['The graph is 3-connected', 'This concerns only u and v.'],
      ], 'Each object certifies the other.', 'Min–max certificates'),
    ],
  },
  {
    id: 'agt-u2-2-3',
    title: 'Maximum Flow and Minimum Cut',
    core: r`A **network** is a directed graph with a source $s$, a sink $t$ and a **capacity** $c(e)\ge0$ on each edge. A **flow** $f$ assigns $0\le f(e)\le c(e)$ to each edge so that, at every vertex other than $s$ and $t$, flow in equals flow out. Its **value** is the net flow out of $s$.

**Cuts.** An **$s$–$t$ cut** is a set $A$ of vertices with $s\in A$, $t\notin A$. Its capacity is the total capacity of edges from $A$ to its complement. With $k$ vertices besides $s$ and $t$ there are $2^k$ cuts. Every flow crosses every cut, so
$$\text{value}(f)\le\text{capacity}(A).$$

**Max-flow min-cut theorem (Ford & Fulkerson, 1956).** The largest flow value equals the smallest cut capacity.

**Ford–Fulkerson method.** Repeatedly find an $s$–$t$ path in the **residual network** (forward edges with spare capacity, backward edges carrying flow) and push as much as it allows. When no path is left, the vertices reachable from $s$ form a minimum cut. Choosing shortest paths (Edmonds–Karp) needs $O(VE^2)$ time.

**Integrality.** With integer capacities there is a maximum flow with integer values on every edge. With unit capacities this gives Menger’s theorem, and a bipartite graph with $s\to X\to Y\to t$ turns matching into flow.

**Example.** Edges $s\!\to\!a$ (3), $s\!\to\!b$ (2), $a\!\to\!b$ (1), $a\!\to\!t$ (2), $b\!\to\!t$ (3). Send 2 along $s\,a\,t$, 2 along $s\,b\,t$ and 1 along $s\,a\,b\,t$: value 5. The cut $\{s\}$ has capacity $3+2=5$, so 5 is maximum.`,
    terms: [
      ['Flow', 'An assignment within capacities that is conserved at inner vertices.'],
      ['s–t cut', 'A vertex set containing s but not t.'],
      ['Cut capacity', 'Total capacity of edges leaving the cut.'],
      ['Residual network', 'Edges that can still carry more flow, including reversals of used edges.'],
      ['Augmenting path', 'An s–t path in the residual network.'],
      ['Integrality theorem', 'Integer capacities admit an integer maximum flow.'],
    ],
    math: [
      [r`\max_f\ \text{value}(f)=\min_{A\ni s,\ A\not\ni t}\ \sum_{u\in A,\,v\notin A}c(u,v)`, 'Max-flow min-cut theorem.'],
      [r`\text{value}(f)=\sum_{u\in A,v\notin A}f(u,v)-\sum_{u\notin A,v\in A}f(u,v)`, 'Flow across any cut.'],
    ],
    example: {
      title: 'A second network',
      q: r`Edges $s\!\to\!a$ (4), $s\!\to\!b$ (3), $a\!\to\!b$ (2), $a\!\to\!t$ (1), $b\!\to\!t$ (6). Find the maximum flow.`,
      a: r`The four cuts have capacities $\{s\}$: 7, $\{s,a\}$: $3+2+1=6$, $\{s,b\}$: $4+6=10$, $\{s,a,b\}$: $1+6=7$. The minimum is 6. A flow of 6: 1 along $s\,a\,t$, 2 along $s\,a\,b\,t$, 3 along $s\,b\,t$.`,
    },
    pitfall: ['“A cut is any set of edges whose removal blocks t.”', 'Its capacity counts only edges leaving A; edges coming back into A do not add capacity.'],
    extension: ['Image segmentation', 'Splitting an image into foreground and background can be posed as a minimum cut between two terminals, solved by max-flow.'],
    checks: [
      { p: r`In the network $s\!\to\!a$ (3), $s\!\to\!b$ (2), $a\!\to\!b$ (1), $a\!\to\!t$ (2), $b\!\to\!t$ (3), what is the maximum flow?`, hint: 'Compare with the cut {s}.', num: 5, tol: 0, why: 'A flow of 5 exists and the cut {s} has capacity 5.' },
      { p: 'How many s–t cuts does a network with 2 vertices besides s and t have?', hint: 'Each inner vertex is on one side.', num: 4, tol: 0, why: r`$2^2=4$.` },
    ],
    qs: [
      nq('application', r`In the network $s\!\to\!a$ (4), $s\!\to\!b$ (3), $a\!\to\!b$ (2), $a\!\to\!t$ (1), $b\!\to\!t$ (6), what is the maximum flow?`, 6, 0, r`The cut $\{s,a\}$ has capacity 6, and a flow of 6 exists.`, 'Max-flow min-cut'),
      nq('application', 'In that network, what is the capacity of the cut {s}?', 7, 0, '4 + 3 = 7.', 'Cut capacity'),
      nq('application', 'How many s–t cuts does a network with 3 vertices besides s and t have?', 8, 0, r`$2^3=8$.`, 'Cuts'),
      mc('concept', 'Why can no flow exceed the capacity of any cut?', [
        ['All flow from s to t must cross from A to its complement', 'Correct.'],
        ['Because capacities are integers', 'Not needed.'],
        ['Because the network is acyclic', 'Not assumed.'],
        ['It can', 'Never.'],
      ], 'Weak duality between flows and cuts.', 'Cuts'),
      mc('transfer', 'Students are to be assigned to projects, each with a capacity. How can flows help?', [
        ['Source to students (1), student to acceptable project (1), project to sink (capacity); an integer max flow is an assignment', 'Correct.'],
        ['Colour the students', 'That is a different problem.'],
        ['Find a spanning tree', 'Trees do not encode capacities.'],
        ['Flows cannot model this', 'This is a standard reduction.'],
      ], 'Integrality turns flows into assignments.', 'Applications of flows'),
      mc('interpretation', 'Ford–Fulkerson stops; from s, the residual network reaches only {s, a}. What is {s, a}?', [
        ['A minimum cut, and the current flow is maximum', 'Correct.'],
        ['A set to augment further', 'No augmenting path is left.'],
        ['A cycle', 'It is a vertex set.'],
        ['Irrelevant', 'It certifies optimality.'],
      ], 'The reachable set is a minimum cut.', 'Ford–Fulkerson'),
    ],
  },
];
