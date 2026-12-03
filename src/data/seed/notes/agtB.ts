import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Advanced Graph Theory Units 3–4: colouring and extremal graph theory. */
export const agtB: NoteSpec[] = [
  {
    id: 'agt-u3-3-1',
    title: 'Vertex Colouring Bounds',
    core: r`A **proper colouring** gives adjacent vertices different colours; the fewest colours needed is the **chromatic number** $\chi(G)$. Computing it is hard in general, so bounds matter.

**Lower bounds.**
- **Clique number:** $\chi(G)\ge\omega(G)$, the size of the largest complete subgraph.
- **Independence number:** each colour class is independent, so $\chi(G)\ge n/\alpha(G)$. For $C_7$, $\alpha=3$ gives $\chi\ge7/3$, so $\chi\ge3$.

**Upper bounds.**
- **Greedy colouring:** colour the vertices in some order, each with the smallest colour not used by its earlier neighbours. It uses at most $\Delta(G)+1$ colours. The order matters: on $K_{4,4}$ minus a perfect matching, the order $a_1,b_1,a_2,b_2,\dots$ (with $a_ib_i$ the removed edges) uses 4 colours, though $\chi=2$.
- **Brooks’ theorem (1941):** if $G$ is connected and neither complete nor an odd cycle, then $\chi(G)\le\Delta(G)$.

**$\chi$ can exceed $\omega$ by a lot.** Mycielski’s construction builds triangle-free graphs with any chromatic number. From $C_5$ (χ = 3) it gives the **Grötzsch graph**: 11 vertices, triangle-free, $\chi=4$.

**Examples.**
- Petersen graph: $\Delta=3$, not complete, so Brooks gives $\chi\le3$; it contains $C_5$, so $\chi=3$.
- Wheels $W_n$ (a hub joined to the cycle $C_n$): $\chi=3$ for even $n$, $4$ for odd $n$.`,
    terms: [
      ['Chromatic number χ', 'The fewest colours in a proper vertex colouring.'],
      ['Clique number ω', 'The size of the largest complete subgraph.'],
      ['Independence number α', 'The size of the largest set of pairwise non-adjacent vertices.'],
      ['Greedy colouring', 'Colouring in a fixed order with the smallest available colour.'],
      ['Brooks’ theorem', 'χ ≤ Δ unless G is complete or an odd cycle.'],
      ['Mycielski construction', 'Builds triangle-free graphs with larger chromatic number.'],
    ],
    math: [
      [r`\max\!\big(\omega(G),\,\tfrac{n}{\alpha(G)}\big)\le\chi(G)\le\Delta(G)+1`, 'Basic bounds.'],
      [r`\chi(G)\le\Delta(G)\ \ \text{unless }G=K_n\text{ or an odd cycle}`, 'Brooks’ theorem (G connected).'],
    ],
    example: {
      title: 'Colouring the Petersen graph',
      q: 'Find the chromatic number of the Petersen graph.',
      a: 'It is 3-regular, connected and not K₄, so Brooks gives χ ≤ 3. Its outer 5-cycle needs 3 colours, so χ = 3.',
    },
    pitfall: ['“A graph with no triangle can be coloured with 3 colours.”', 'The Grötzsch graph is triangle-free and needs 4; Mycielski’s construction makes triangle-free graphs that need any number.'],
    extension: ['Register allocation', 'Compilers colour a graph of variables that are live at the same time; each colour is a processor register.'],
    checks: [
      { p: 'What is the chromatic number of the Petersen graph?', hint: 'Brooks above, a 5-cycle below.', num: 3, tol: 0, why: 'Both bounds give 3.' },
      { p: r`What bound does Brooks’ theorem give for a connected 4-regular graph other than $K_5$?`, hint: 'χ ≤ Δ.', num: 4, tol: 0, why: r`$\chi\le\Delta=4$.` },
    ],
    qs: [
      nq('application', r`What is $\chi(W_5)$, the wheel with a 5-cycle rim?`, 4, 0, 'The odd rim needs 3 colours and the hub, adjacent to all, a fourth.', 'Wheels'),
      nq('application', 'How many vertices does the Grötzsch graph have?', 11, 0, 'Mycielski’s construction on the 5-cycle: 5 + 5 + 1 = 11.', 'Mycielski construction'),
      nq('application', r`How many colours does greedy colouring use on $K_{4,4}$ minus a perfect matching, in the order $a_1,b_1,a_2,b_2,a_3,b_3,a_4,b_4$?`, 4, 0, r`$a_i,b_i$ get colour $i$: each is adjacent to all earlier vertices of the other side.`, 'Greedy colouring'),
      mc('concept', 'Why does greedy colouring never need more than Δ + 1 colours?', [
        ['Each vertex has at most Δ earlier neighbours, so some colour among Δ + 1 is free', 'Correct.'],
        ['Because it finds the optimum', 'It can be far from optimal.'],
        ['Because every graph has a vertex of degree Δ + 1', 'False.'],
        ['Because colours are reused in order', 'Not a reason.'],
      ], 'Count the blocked colours.', 'Greedy colouring'),
      mc('transfer', 'Exams must be scheduled so that no student has two at once; the conflict graph has maximum degree 5 and is not complete. How many time slots suffice?', [
        ['5, by Brooks’ theorem', 'Correct (for each connected component that is not an odd cycle; odd cycles need only 3).'],
        ['6, and never fewer', 'Brooks improves Δ + 1 to Δ.'],
        ['2', 'Only bipartite graphs.'],
        ['It depends on the number of exams only', 'Degree bounds it.'],
      ], 'Brooks’ theorem gives χ ≤ Δ here.', 'Brooks’ theorem'),
      mc('interpretation', 'A graph has ω = 2 but χ = 4. What does it show?', [
        ['Local structure (no triangles) does not limit the chromatic number', 'Correct.'],
        ['The colouring is wrong', 'Grötzsch’s graph is such a graph.'],
        ['The graph is bipartite', 'Bipartite graphs have χ ≤ 2.'],
        ['ω always equals χ', 'Only for special classes.'],
      ], 'χ is a global property.', 'Clique number'),
    ],
  },
  {
    id: 'agt-u3-3-2',
    title: 'Edge Colouring',
    core: r`A **proper edge colouring** gives edges sharing an endpoint different colours. Each colour class is a matching. The fewest colours is the **chromatic index** $\chi'(G)$. The edges at a vertex of maximum degree need distinct colours, so $\chi'(G)\ge\Delta(G)$.

**Vizing’s theorem (1964).** For every simple graph,
$$\Delta(G)\le\chi'(G)\le\Delta(G)+1.$$
Graphs with $\chi'=\Delta$ are **class 1**; those with $\chi'=\Delta+1$ are **class 2**. Deciding which is hard in general.

**König’s line colouring theorem (1916).** Every bipartite graph is class 1: $\chi'=\Delta$. So $\chi'(K_{m,n})=\max(m,n)$.

**Complete graphs.** $\chi'(K_n)=n-1$ for even $n$ and $n$ for odd $n$. For odd $n$, each colour class covers at most $n-1$ vertices, so has at most $(n-1)/2$ edges, and $\binom n2/\frac{n-1}2=n$ classes are needed.

**Cycles and Petersen.** Even cycles are class 1, odd cycles class 2 ($\chi'(C_{2k+1})=3$). The Petersen graph is class 2: $\chi'=4$. A 3-edge-colouring of a cubic graph would split it into 3 perfect matchings, and the Petersen graph has no such split.

**Round-robin tournaments.** Scheduling $2m$ teams so that each plays every other once, with each team playing once per round, is a 1-factorisation of $K_{2m}$: $2m-1$ rounds.`,
    terms: [
      ['Chromatic index χ′', 'The fewest colours in a proper edge colouring.'],
      ['Vizing’s theorem', 'Δ ≤ χ′ ≤ Δ + 1 for simple graphs.'],
      ['Class 1, class 2', 'χ′ = Δ, or χ′ = Δ + 1.'],
      ['König’s line colouring theorem', 'Bipartite graphs have χ′ = Δ.'],
      ['1-factorisation', 'A partition of the edges into perfect matchings.'],
    ],
    math: [
      [r`\Delta(G)\le\chi'(G)\le\Delta(G)+1`, 'Vizing’s theorem.'],
      [r`\chi'(K_n)=\begin{cases}n-1&n\text{ even}\\ n&n\text{ odd}\end{cases}`, 'Complete graphs.'],
    ],
    example: {
      title: 'A tournament schedule',
      q: 'How many rounds does a round robin for 8 teams need, and for 7 teams?',
      a: r`8 teams: $\chi'(K_8)=7$ rounds. 7 teams: $\chi'(K_7)=7$ rounds, with one team resting each round.`,
    },
    pitfall: ['“Every 3-regular graph can be edge-coloured with 3 colours.”', 'The Petersen graph is 3-regular and needs 4.'],
    extension: ['The four colour theorem', 'Tait showed in 1880 that the four colour theorem is equivalent to every cubic bridgeless planar graph being class 1.'],
    checks: [
      { p: r`What is $\chi'(K_7)$?`, hint: 'n is odd.', num: 7, tol: 0, why: r`Each class has at most 3 of the 21 edges: $21/3=7$.` },
      { p: r`What is $\chi'$ of the Petersen graph?`, hint: 'It is class 2.', num: 4, tol: 0, why: r`$\Delta+1=4$.` },
    ],
    qs: [
      nq('application', 'How many rounds does a round robin for 10 teams need?', 9, 0, r`$\chi'(K_{10})=9$.`, 'Tournaments'),
      nq('application', r`What is $\chi'(K_{4,6})$?`, 6, 0, 'Bipartite, so χ′ = Δ = 6.', 'König’s theorem'),
      nq('application', r`What is $\chi'(C_9)$?`, 3, 0, 'Odd cycles are class 2: Δ + 1 = 3.', 'Cycles'),
      mc('concept', 'Why is χ′(G) ≥ Δ(G)?', [
        ['The Δ edges at a vertex of maximum degree all meet and need different colours', 'Correct.'],
        ['Because of Vizing’s theorem', 'Vizing gives the upper bound.'],
        ['Because colour classes are cliques', 'They are matchings.'],
        ['It is not', 'It always is.'],
      ], 'Edges at a vertex are pairwise adjacent.', 'Chromatic index'),
      mc('transfer', 'A set of meetings between pairs of people must be put into time slots so nobody is in two at once. Each person has at most 6 meetings. How many slots suffice?', [
        ['7, by Vizing’s theorem (6 if the people split into two sides)', 'Correct.'],
        ['6 always', 'Class 2 graphs need 7.'],
        ['12', 'Far too many.'],
        ['It cannot be bounded', 'Vizing bounds it.'],
      ], 'Meetings are edges; slots are colours.', 'Vizing’s theorem'),
      mc('interpretation', 'Why does a cubic class-1 graph have a perfect matching?', [
        ['Each of its 3 colour classes is a perfect matching', 'Correct: every vertex sees all 3 colours.'],
        ['Because it is bipartite', 'Not necessarily.'],
        ['Because it is planar', 'Not needed.'],
        ['It need not', 'It must.'],
      ], 'Colour classes in a Δ-colouring of a regular graph are perfect matchings.', 'Class 1'),
    ],
  },
  {
    id: 'agt-u3-3-3',
    title: 'Chromatic Polynomials',
    core: r`The **chromatic polynomial** $P(G,k)$ counts proper colourings of $G$ with at most $k$ colours (colours are labelled). Then $\chi(G)$ is the smallest positive integer $k$ with $P(G,k)>0$.

**Standard formulas.**
- Complete graph: $P(K_n,k)=k(k-1)\cdots(k-n+1)$.
- Tree on $n$ vertices: $P=k(k-1)^{n-1}$.
- Cycle: $P(C_n,k)=(k-1)^n+(-1)^n(k-1)$, so $P(C_5,3)=32-2=30$.

**Deletion–contraction.** For an edge $e$,
$$P(G,k)=P(G-e,k)-P(G/e,k):$$
colourings of $G-e$ either give the ends of $e$ different colours (those colour $G$) or the same colour (those colour $G/e$).

**It really is a polynomial.** By induction on edges, $P(G,k)$ is a polynomial of degree $n$ with leading coefficient 1. The coefficient of $k^{n-1}$ is $-|E|$, and the coefficients alternate in sign.

**Example.** In $K_4$ minus an edge, the two vertices of degree 3 are adjacent: $k(k-1)$ ways to colour them. The other two vertices are each adjacent to both of these but not to each other, so each has $k-2$ choices: $P=k(k-1)(k-2)^2$. At $k=3$ this is 6.`,
    terms: [
      ['Chromatic polynomial', 'The number of proper colourings with k available colours.'],
      ['Deletion–contraction', 'P(G) = P(G − e) − P(G/e).'],
      ['Contraction G/e', 'Merging the two ends of e into one vertex.'],
      ['Chromatic root', 'A root of P(G, k); the integers 0, …, χ − 1 are always roots.'],
    ],
    math: [
      [r`P(G,k)=P(G-e,k)-P(G/e,k)`, 'Deletion–contraction.'],
      [r`P(C_n,k)=(k-1)^n+(-1)^n(k-1)`, 'Cycles.'],
      [r`P(G,k)=k^n-|E|\,k^{n-1}+\cdots`, 'Leading terms.'],
    ],
    example: {
      title: 'The 4-cycle',
      q: r`Compute $P(C_4,3)$ by deletion–contraction.`,
      a: r`Deleting an edge leaves the path $P_4$: $3\cdot2^3=24$. Contracting it gives a triangle: $3\cdot2\cdot1=6$. So $P(C_4,3)=24-6=18$, matching $(3-1)^4+(3-1)=18$.`,
    },
    pitfall: ['“P(G, k) counts colourings using exactly k colours.”', 'It counts colourings using at most k of the k available colours; for k = 3, colourings of a path with only 2 colours are included.'],
    extension: ['Statistical physics', 'The chromatic polynomial is a special case of the Potts model partition function from statistical mechanics, at zero temperature.'],
    checks: [
      { p: r`What is $P(C_5,3)$?`, hint: r`$(k-1)^n+(-1)^n(k-1)$.`, num: 30, tol: 0, why: r`$2^5-2=30$.` },
      { p: 'How many proper 3-colourings does a tree on 5 vertices have?', hint: r`$k(k-1)^{n-1}$.`, num: 48, tol: 0, why: r`$3\cdot2^4=48$.` },
    ],
    qs: [
      nq('application', r`What is $P(K_4-e,3)$?`, 6, 0, r`$k(k-1)(k-2)^2$ at $k=3$: $3\cdot2\cdot1=6$.`, 'Small graphs'),
      nq('application', r`What is the coefficient of $k^9$ in the chromatic polynomial of the Petersen graph?`, -15, 0, r`It is $-|E|=-15$.`, 'Coefficients'),
      nq('application', r`What is $P(C_6,2)$?`, 2, 0, r`$1+1=2$: an even cycle has exactly two 2-colourings.`, 'Cycles'),
      mc('concept', 'Why does deletion–contraction hold?', [
        ['Colourings of G − e split by whether the ends of e get the same colour', 'Correct.'],
        ['Because deleting an edge never changes χ', 'It can.'],
        ['Because P is linear in edges', 'It is not.'],
        ['Because contraction removes a vertex', 'That alone proves nothing.'],
      ], 'Different colours: colourings of G; same colour: colourings of G/e.', 'Deletion–contraction'),
      mc('transfer', 'A puzzle colours 5 regions in a ring, each touching its two neighbours, with 3 paints. How many ways?', [
        ['30, from P(C₅, 3)', 'Correct.'],
        ['3⁵ = 243', 'That ignores adjacency.'],
        ['48', 'That is a path, not a ring.'],
        ['0', 'An odd ring needs 3 colours, which are available.'],
      ], 'Regions in a ring form a cycle.', 'Cycles'),
      mc('interpretation', 'P(G, 2) = 0 but P(G, 3) > 0. What is χ(G)?', [
        ['3', 'Correct: the smallest k with P > 0.'],
        ['2', 'There are no 2-colourings.'],
        ['P(G, 3)', 'That is a count, not χ.'],
        ['Cannot tell', 'It can.'],
      ], 'χ is the least positive integer that is not a root.', 'Chromatic number'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'agt-u4-4-1',
    title: 'Turán’s Theorem',
    core: r`**Extremal graph theory** asks for the largest number of edges $\mathrm{ex}(n,H)$ in a graph on $n$ vertices with no copy of $H$.

**Mantel’s theorem (1907).** A triangle-free graph on $n$ vertices has at most $\lfloor n^2/4\rfloor$ edges, attained by the complete bipartite graph with parts as equal as possible. For $n=10$: 25.

**Turán graphs.** $T(n,r)$ is the complete $r$-partite graph with parts as equal as possible. It has no $K_{r+1}$: any $r+1$ vertices put two in the same part. Example: $T(10,3)$ has parts $4,3,3$ and $4\cdot3+4\cdot3+3\cdot3=33$ edges.

**Turán’s theorem (1941).** Among graphs on $n$ vertices with no $K_{r+1}$, $T(n,r)$ is the unique one with the most edges:
$$\mathrm{ex}(n,K_{r+1})=e\big(T(n,r)\big)\le\Big(1-\frac1r\Big)\frac{n^2}2,$$
with equality in the bound when $r$ divides $n$.

**Proof idea (symmetrisation).** If two non-adjacent vertices have different degrees, replacing the smaller-degree one by a copy of the other keeps the graph $K_{r+1}$-free and does not decrease the edges. Repeating makes non-adjacency an equivalence relation, so the graph is complete multipartite, and equal parts maximise edges.

**Beyond cliques.** The Erdős–Stone theorem gives $\mathrm{ex}(n,H)=\big(1-\frac1{\chi(H)-1}+o(1)\big)\frac{n^2}2$. For bipartite $H$ this says only $o(n^2)$; the next topic covers that case.`,
    terms: [
      ['Extremal number ex(n, H)', 'The most edges in an n-vertex graph with no copy of H.'],
      ['Mantel’s theorem', 'ex(n, K₃) = ⌊n²/4⌋.'],
      ['Turán graph T(n, r)', 'The complete r-partite graph on n vertices with near-equal parts.'],
      ['Turán’s theorem', 'ex(n, K_(r+1)) = e(T(n, r)).'],
      ['Erdős–Stone theorem', 'Extremal numbers are governed by the chromatic number of H.'],
    ],
    math: [
      [r`\mathrm{ex}(n,K_3)=\left\lfloor\frac{n^2}4\right\rfloor`, 'Mantel.'],
      [r`\mathrm{ex}(n,K_{r+1})=e(T(n,r))\le\Big(1-\frac1r\Big)\frac{n^2}2`, 'Turán.'],
    ],
    example: {
      title: 'A clique-free network',
      q: r`What is the most edges in a 9-vertex graph with no $K_4$?`,
      a: r`$T(9,3)$ has parts $3,3,3$ and $3\cdot9=27$ edges; the bound $(1-\frac13)\frac{81}2=27$ is attained since 3 divides 9.`,
    },
    pitfall: ['“A graph with many edges must contain a large clique.”', 'Only above the Turán number. T(n, r) has about (1 − 1/r)n²/2 edges and no K_(r+1).'],
    extension: ['Social networks', 'Turán’s theorem bounds how many acquaintance links a group can have without some r + 1 people all knowing each other.'],
    checks: [
      { p: 'What is the most edges in a triangle-free graph on 10 vertices?', hint: 'Mantel.', num: 25, tol: 0, why: r`$\lfloor100/4\rfloor=25$, from $K_{5,5}$.` },
      { p: r`How many edges does $T(10,3)$ have?`, hint: 'Parts 4, 3, 3.', num: 33, tol: 0, why: r`$12+12+9=33$.` },
    ],
    qs: [
      nq('application', r`How many edges does $T(12,4)$ have?`, 54, 0, r`Four parts of 3: $\binom42\cdot9=54$.`, 'Turán graphs'),
      nq('application', r`What is $\mathrm{ex}(9,K_4)$?`, 27, 0, r`$e(T(9,3))=27$.`, 'Turán’s theorem'),
      nq('application', r`What is $\mathrm{ex}(11,K_3)$?`, 30, 0, r`$\lfloor121/4\rfloor=30$, from $K_{5,6}$.`, 'Mantel’s theorem'),
      mc('concept', 'Why does T(n, r) contain no K_(r+1)?', [
        ['Any r + 1 vertices include two in the same part, and parts have no edges inside', 'Correct (pigeonhole).'],
        ['Because it has few edges', 'It has the most possible.'],
        ['Because it is bipartite', 'Only for r = 2.'],
        ['It does contain one', 'It does not.'],
      ], 'Pigeonhole on the parts.', 'Turán graphs'),
      mc('transfer', 'A design has 20 nodes and must avoid any 3 nodes all linked to each other. How many links can it have at most?', [
        ['100, from K₁₀,₁₀', 'Correct: ⌊400/4⌋.'],
        ['190', 'That is K₂₀, full of triangles.'],
        ['133', 'That is T(20, 3), which has triangles.'],
        ['19', 'Far below the maximum.'],
      ], 'Mantel’s theorem.', 'Mantel’s theorem'),
      mc('interpretation', 'Turán’s theorem says the extremal graph is unique. What does that mean?', [
        ['Any K_(r+1)-free graph with e(T(n, r)) edges is T(n, r) itself', 'Correct.'],
        ['There is only one K_(r+1)-free graph', 'There are many.'],
        ['T(n, r) is the only complete multipartite graph', 'There are others.'],
        ['The bound is never attained', 'It is attained by T(n, r).'],
      ], 'Uniqueness of the extremal graph.', 'Turán’s theorem'),
    ],
  },
  {
    id: 'agt-u4-4-2',
    title: 'Ramsey Numbers',
    core: r`**Ramsey’s theorem** says complete disorder is impossible: large enough structures contain ordered parts. The **Ramsey number** $R(s,t)$ is the least $n$ such that every red/blue colouring of the edges of $K_n$ has a red $K_s$ or a blue $K_t$.

**Upper bound.** Pick a vertex $v$ in $K_n$ with $n=R(s-1,t)+R(s,t-1)$. It has $n-1$ edges, so either $R(s-1,t)$ are red or $R(s,t-1)$ are blue; recursing inside that neighbourhood gives
$$R(s,t)\le R(s-1,t)+R(s,t-1),\qquad R(s,t)\le\binom{s+t-2}{s-1}.$$

**Small values.**
| | value | lower-bound colouring |
|---|---|---|
| $R(3,3)$ | 6 | pentagon red, pentagram blue on $K_5$ |
| $R(3,4)$ | 9 | |
| $R(3,5)$ | 14 | |
| $R(4,4)$ | 18 | Paley graph on 17 vertices |

The Paley graph joins $a,b\in\mathbb Z_{17}$ when $a-b$ is a nonzero square mod 17. It is isomorphic to its complement and has clique number 3, so it shows $R(4,4)>17$.

**Lower bound.** Erdős (1947) showed $R(k,k)>2^{k/2}$ for $k\ge3$ by the probabilistic method, without constructing a colouring. Exact values are known only for small cases; $R(5,5)$ is still unknown.`,
    terms: [
      ['Ramsey number R(s, t)', 'The least n forcing a red K_s or a blue K_t in any 2-colouring of K_n.'],
      ['Monochromatic', 'All of one colour.'],
      ['Paley graph', 'Vertices ℤ_q, edges between elements differing by a nonzero square.'],
      ['Self-complementary', 'Isomorphic to its own complement.'],
      ['Ramsey’s theorem', 'Every R(s, t) is finite.'],
    ],
    math: [
      [r`R(s,t)\le R(s-1,t)+R(s,t-1)`, 'The recursive upper bound.'],
      [r`R(s,t)\le\binom{s+t-2}{s-1},\qquad R(k,k)>2^{k/2}`, 'Upper and lower bounds.'],
    ],
    example: {
      title: 'Six people at a party',
      q: 'Show that among 6 people, some 3 all know each other or some 3 are all strangers.',
      a: 'Fix a person v. Of the other 5, at least 3 are acquaintances of v or at least 3 are strangers; say 3 acquaintances. If two of them know each other, they and v form a triangle; otherwise those 3 are strangers. Five people do not suffice: arrange them in a pentagon of acquaintances.',
    },
    pitfall: ['“R(s, t) is known for all small s and t.”', 'Even R(5, 5) is unknown; only bounds are known, with 43 the best lower bound.'],
    extension: ['Unavoidable patterns', 'Ramsey theory reaches far beyond graphs: van der Waerden’s theorem forces long arithmetic progressions in one colour of any colouring of the integers.'],
    checks: [
      { p: r`What upper bound does $\binom{s+t-2}{s-1}$ give for $R(4,4)$?`, hint: r`$\binom63$.`, num: 20, tol: 0, why: r`$\binom63=20$; the true value is 18.` },
      { p: r`What is $R(3,3)$?`, hint: 'The party problem.', num: 6, tol: 0, why: 'Six forces a monochromatic triangle; the pentagon colouring shows 5 does not.' },
    ],
    qs: [
      nq('application', r`What does the recursive bound give for $R(3,5)$, using $R(2,5)=5$ and $R(3,4)=9$?`, 14, 0, r`$5+9=14$, which is the true value.`, 'Recursive bound'),
      nq('application', r`What is $\binom{8}{3}$, the binomial bound for $R(4,6)$?`, 56, 0, r`$\binom{4+6-2}{4-1}=\binom83=56$.`, 'Binomial bound'),
      nq('application', 'What is the clique number of the Paley graph on 17 vertices?', 3, 0, 'Exhaustive search: it has triangles but no K₄.', 'Paley graph'),
      mc('concept', 'Why does the recursive bound hold?', [
        ['A vertex’s red neighbours or blue neighbours are numerous enough to recurse into', 'Correct: pigeonhole on its n − 1 edges.'],
        ['Because every colouring is random', 'The bound is deterministic.'],
        ['Because R is symmetric', 'Symmetry is a separate fact.'],
        ['It does not hold', 'It does.'],
      ], 'Pigeonhole on one vertex’s edges.', 'Recursive bound'),
      mc('transfer', 'A tester wants to show R(4, 4) > 17. What must they produce?', [
        ['A red/blue colouring of K₁₇ with no monochromatic K₄', 'Correct: the Paley graph and its complement.'],
        ['A colouring of K₁₈ with no monochromatic K₄', 'None exists.'],
        ['A proof that every colouring of K₁₇ has a K₄', 'That would show the opposite.'],
        ['A random colouring', 'It must be checked to avoid K₄.'],
      ], 'Lower bounds need an explicit (or proved) good colouring.', 'Lower bounds'),
      mc('interpretation', 'Erdős proved R(k, k) > 2^(k/2) without exhibiting a colouring. How?', [
        ['A random colouring has fewer than 1 expected monochromatic K_k, so some colouring has none', 'Correct: the probabilistic method.'],
        ['By computer search', 'Not for general k.'],
        ['By the recursive bound', 'That gives upper bounds.'],
        ['By constructing Paley graphs', 'Those give constructions, but weaker bounds in general.'],
      ], 'Existence from expectation.', 'Probabilistic method'),
    ],
  },
  {
    id: 'agt-u4-4-3',
    title: 'Forbidden Bipartite Subgraphs',
    core: r`For bipartite $H$, Erdős–Stone only says $\mathrm{ex}(n,H)=o(n^2)$. The true order is subtler. The first case is the 4-cycle $C_4=K_{2,2}$.

**Counting cherries.** A **cherry** is a path $u\!-\!w\!-\!v$; vertex $w$ is the middle of $\binom{d(w)}2$ cherries. In a $C_4$-free graph, two vertices $u,v$ have at most one common neighbour, so
$$\sum_w\binom{d(w)}2\le\binom n2.$$
Convexity (Jensen) turns this into
$$\mathrm{ex}(n,C_4)\le\frac n4\big(1+\sqrt{4n-3}\big)\approx\tfrac12n^{3/2}.$$
At $n=13$ the bound is $\frac{13}4(1+7)=26$.

**A matching construction.** A **projective plane of order $q$** has $q^2+q+1$ points and as many lines; each line has $q+1$ points, and two points lie on exactly one line. Its point–line **incidence graph** is bipartite, $C_4$-free (two points share one line), with $2(q^2+q+1)$ vertices and $(q+1)(q^2+q+1)$ edges. For the **Fano plane** ($q=2$) this is the **Heawood graph**: 14 vertices, 21 edges, girth 6. Such planes exist whenever $q$ is a prime power, and the polarity graphs built from them show $\mathrm{ex}(n,C_4)\sim\frac12n^{3/2}$.

**Kővári–Sós–Turán (1954).** For $s\le t$, $\mathrm{ex}(n,K_{s,t})=O(n^{2-1/s})$. Matching lower bounds are known for $K_{2,2}$, $K_{3,3}$ and some other cases; for $K_{4,4}$ the order is open.`,
    terms: [
      ['Cherry', 'A path of length 2, counted by its middle vertex.'],
      ['C₄-free', 'Containing no 4-cycle: any two vertices share at most one neighbour.'],
      ['Projective plane', 'Points and lines with every two points on exactly one line and every two lines meeting in exactly one point.'],
      ['Incidence graph', 'Bipartite graph joining each point to the lines through it.'],
      ['Heawood graph', 'The incidence graph of the Fano plane: 14 vertices, cubic, girth 6.'],
      ['Kővári–Sós–Turán', 'ex(n, K_(s,t)) = O(n^(2 − 1/s)).'],
    ],
    math: [
      [r`\sum_w\binom{d(w)}2\le\binom n2\quad(C_4\text{-free})`, 'Counting cherries.'],
      [r`\mathrm{ex}(n,C_4)\le\frac n4\big(1+\sqrt{4n-3}\big)`, 'The resulting bound.'],
    ],
    example: {
      title: 'The Heawood graph',
      q: 'The Fano plane has 7 points and 7 lines, 3 points on each line. Count the vertices and edges of its incidence graph, and explain why it has no 4-cycle.',
      a: r`$7+7=14$ vertices and $7\cdot3=21$ edges. A 4-cycle would be two points on two common lines, but two points lie on only one line.`,
    },
    pitfall: ['“Avoiding a bipartite graph still allows a positive fraction of all edges.”', 'Mantel and Turán give quadratic counts only for non-bipartite H. Forbidding C₄ caps the edges at about n^(3/2)/2, a vanishing fraction of n²/2.'],
    extension: ['Coding and design theory', 'C₄-free bipartite graphs from projective planes give low-density parity-check codes with no short cycles, which decode well.'],
    checks: [
      { p: 'How many edges does the Heawood graph have?', hint: '7 lines with 3 points each.', num: 21, tol: 0, why: r`$7\cdot3=21$.` },
      { p: r`What is $\frac n4(1+\sqrt{4n-3})$ at $n=13$?`, hint: r`$\sqrt{49}=7$.`, num: 26, tol: 0, why: r`$\frac{13}4\cdot8=26$.` },
    ],
    qs: [
      nq('application', 'How many edges does the incidence graph of a projective plane of order 3 have?', 52, 0, r`$(q+1)(q^2+q+1)=4\cdot13=52$.`, 'Projective planes'),
      nq('application', 'What is the girth of the Heawood graph?', 6, 0, 'It is bipartite (no odd cycles) and C₄-free, and has 6-cycles.', 'Heawood graph'),
      nq('application', r`What is $\frac n4(1+\sqrt{4n-3})$ at $n=21$?`, 52.5, 0.01, r`$\frac{21}4\cdot(1+9)=52.5$.`, 'Cherry bound'),
      mc('concept', 'Why does a C₄-free graph satisfy Σ C(d(w), 2) ≤ C(n, 2)?', [
        ['Each pair of vertices is the end-pair of at most one cherry', 'Correct: two cherries with the same ends make a C₄.'],
        ['Because degrees are small', 'That is the conclusion, not the reason.'],
        ['Because the graph is bipartite', 'Not assumed.'],
        ['Because n is prime', 'Irrelevant.'],
      ], 'Double counting cherries.', 'Counting cherries'),
      mc('transfer', 'A survey design wants each pair of questions answered together by at most one respondent, with 7 respondents and 7 questions. What is the most respondent–question pairs?', [
        ['21, from the Fano plane incidence structure', 'Correct.'],
        ['49', 'That repeats pairs many times.'],
        ['14', 'More is possible.'],
        ['7', 'Far below the maximum.'],
      ], 'This is the Zarankiewicz problem z(7; 2), solved by the Fano plane.', 'Projective planes'),
      mc('interpretation', 'ex(n, C₄) grows like n^(3/2)/2. What does this say about dense graphs?', [
        ['Any graph with a positive fraction of all edges contains a 4-cycle once n is large', 'Correct.'],
        ['Dense graphs have no 4-cycles', 'The opposite.'],
        ['C₄-free graphs are trees', 'They can have many cycles of length 6 or more.'],
        ['It says nothing', 'It is a strong statement.'],
      ], 'Bipartite subgraphs are forced at sub-quadratic density.', 'Extremal numbers'),
    ],
  },
];
