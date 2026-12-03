import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Advanced Graph Theory Units 5–6: spectral graph theory and random graphs. */
export const agtC: NoteSpec[] = [
  {
    id: 'agt-u5-5-1',
    title: 'Adjacency Spectra',
    core: r`The **adjacency matrix** $A$ of a graph on $n$ vertices has $A_{uv}=1$ when $uv$ is an edge and 0 otherwise. It is real and symmetric, so it has $n$ real eigenvalues $\lambda_1\ge\lambda_2\ge\dots\ge\lambda_n$, the **spectrum**.

**Walks.** $(A^k)_{uv}$ counts walks of length $k$ from $u$ to $v$, so $\operatorname{tr}A^k=\sum_i\lambda_i^k$ counts closed walks:
- $\operatorname{tr}A^2=2|E|$;
- $\operatorname{tr}A^3=6\times$(number of triangles).

**Standard spectra.**
| Graph | eigenvalues |
|---|---|
| $K_n$ | $n-1$ once, $-1$ ($n-1$ times) |
| $C_n$ | $2\cos(2\pi j/n)$, $j=0,\dots,n-1$ |
| $K_{m,n}$ | $\pm\sqrt{mn}$, and 0 ($m+n-2$ times) |
| cube $Q_d$ | $d-2k$ with multiplicity $\binom dk$ |
| Petersen | $3$, $1$ (5 times), $-2$ (4 times) |

**Reading structure.**
- The average degree is at most $\lambda_1$, which is at most $\Delta$; for a $d$-regular graph $\lambda_1=d$.
- A graph is bipartite if and only if its spectrum is symmetric about 0.
- **Wilf’s bound:** $\chi(G)\le1+\lambda_1$.
- **Hoffman’s bound** for $d$-regular graphs: $\alpha(G)\le n\,\frac{-\lambda_n}{d-\lambda_n}$. For the Petersen graph, $10\cdot\frac{2}{5}=4$, which is exactly $\alpha$.`,
    terms: [
      ['Adjacency matrix', 'The 0–1 matrix recording which vertex pairs are edges.'],
      ['Spectrum', 'The multiset of eigenvalues of the adjacency matrix.'],
      ['Closed walk', 'A walk that ends where it starts.'],
      ['Wilf’s bound', 'χ(G) ≤ 1 + λ₁.'],
      ['Hoffman’s bound', 'α ≤ n(−λ_min)/(d − λ_min) for d-regular graphs.'],
      ['Cospectral graphs', 'Different graphs with the same spectrum.'],
    ],
    math: [
      [r`(A^k)_{uv}=\#\{\text{walks of length }k\text{ from }u\text{ to }v\}`, 'Walk counting.'],
      [r`\#\text{triangles}=\tfrac16\operatorname{tr}A^3=\tfrac16\sum_i\lambda_i^3`, 'Triangles from the spectrum.'],
    ],
    example: {
      title: 'Triangles of K₅ from its spectrum',
      q: r`Use the spectrum of $K_5$ to count its triangles.`,
      a: r`The eigenvalues are $4,-1,-1,-1,-1$. $\sum\lambda^3=64-4=60$, and $60/6=10=\binom53$.`,
    },
    pitfall: ['“The spectrum determines the graph.”', 'Cospectral graphs exist: the star K₁,₄ and the disjoint union of C₄ and a single vertex both have spectrum 2, 0, 0, 0, −2.'],
    extension: ['Network centrality', 'The eigenvector of λ₁ ranks vertices by eigenvector centrality, an ancestor of web-page ranking methods.'],
    checks: [
      { p: r`What is the largest eigenvalue of $K_{4,9}$?`, hint: r`$\sqrt{mn}$.`, num: 6, tol: 0, why: r`$\sqrt{36}=6$.` },
      { p: r`How many triangles does $K_5$ have, by $\frac16\sum\lambda_i^3$?`, hint: 'The eigenvalues are 4 and four −1’s.', num: 10, tol: 0, why: r`$(64-4)/6=10$.` },
    ],
    qs: [
      nq('application', r`What is the smallest eigenvalue of $C_6$?`, -2, 0, r`$2\cos(\pi)=-2$ at $j=3$; $C_6$ is bipartite.`, 'Cycles'),
      nq('application', r`What is the multiplicity of the eigenvalue 0 in the cube $Q_4$?`, 6, 0, r`$d-2k=0$ at $k=2$: $\binom42=6$.`, 'Hypercubes'),
      nq('application', r`What is the second largest eigenvalue of $C_8$?`, Math.SQRT2, 0.001, r`$2\cos(2\pi/8)=\sqrt2\approx1.414$.`, 'Cycles'),
      mc('concept', 'Why does tr(A³) equal six times the number of triangles?', [
        ['Each triangle gives 6 closed walks of length 3: 3 starting points times 2 directions', 'Correct.'],
        ['Because A³ = 6A', 'False in general.'],
        ['Because every eigenvalue is 6', 'No.'],
        ['Because triangles have 6 edges', 'They have 3.'],
      ], 'Closed walks of length 3 are exactly traversed triangles.', 'Walk counting'),
      mc('transfer', 'A 3-regular network has smallest eigenvalue −2 and 10 nodes. What is the largest set of pairwise non-linked nodes, at most?', [
        ['4, by Hoffman’s bound', 'Correct: 10 · 2/(3 + 2).'],
        ['5', 'Hoffman rules it out.'],
        ['10', 'Far too many.'],
        ['3', 'The bound allows 4.'],
      ], 'Hoffman’s ratio bound.', 'Hoffman’s bound'),
      mc('interpretation', 'A graph’s spectrum is 3, 0, 0, 0, 0, −3. What can you conclude?', [
        ['It is bipartite, because the spectrum is symmetric about 0', 'Correct.'],
        ['It is complete', 'K₆ has spectrum 5, −1, −1, −1, −1, −1.'],
        ['It has a triangle', 'Σλ³ = 0, so no triangles.'],
        ['Nothing', 'Symmetry characterises bipartite graphs.'],
      ], 'Symmetric spectrum ⇔ bipartite; this is the spectrum of K₃,₃.', 'Bipartite graphs'),
    ],
  },
  {
    id: 'agt-u5-5-2',
    title: 'The Laplacian',
    core: r`The **Laplacian** is $L=D-A$, with $D$ the diagonal matrix of degrees. For a vector $x$ on the vertices,
$$x^{\mathsf T}Lx=\sum_{uv\in E}(x_u-x_v)^2\ \ge0,$$
so $L$ is positive semidefinite with eigenvalues $0=\mu_1\le\mu_2\le\dots\le\mu_n$.

**Components.** $Lx=0$ exactly when $x$ is constant on each component, so the multiplicity of 0 is the number of components. In particular $G$ is connected if and only if $\mu_2>0$. Fiedler called $\mu_2$ the **algebraic connectivity**; for graphs other than $K_n$, $\mu_2\le\kappa(G)$.

**Spectra.**
- $K_n$: $0$, and $n$ ($n-1$ times).
- $C_n$: $2-2\cos(2\pi j/n)$.
- Path $P_n$: $2-2\cos(\pi j/n)$, $j=0,\dots,n-1$; so $\mu_2(P_4)=2-\sqrt2\approx0.586$.
- For a $d$-regular graph, $\mu_i=d-\lambda_i$: the Petersen graph has $0$, $2$ (5 times), $5$ (4 times).

**Matrix-tree theorem (Kirchhoff, 1847).** The number of spanning trees is
$$\tau(G)=\frac1n\,\mu_2\mu_3\cdots\mu_n,$$
or any cofactor of $L$. Examples:
- $K_n$: $n^{n-1}/n=n^{n-2}$ (Cayley).
- Cube $Q_3$: $\frac18\cdot2^3\cdot4^3\cdot6=384$.
- Petersen: $\frac1{10}\cdot2^5\cdot5^4=2000$.

**Drawing graphs.** The eigenvectors of $\mu_2$ and $\mu_3$, used as coordinates, often give a good drawing (spectral layout).`,
    terms: [
      ['Laplacian L', 'D − A: degrees on the diagonal, −1 for each edge.'],
      ['Algebraic connectivity', 'The second-smallest Laplacian eigenvalue μ₂.'],
      ['Fiedler vector', 'An eigenvector for μ₂, used to split graphs.'],
      ['Matrix-tree theorem', 'Spanning trees = product of nonzero Laplacian eigenvalues divided by n.'],
      ['Quadratic form', 'xᵀLx = Σ over edges of (x_u − x_v)².'],
    ],
    math: [
      [r`x^{\mathsf T}Lx=\sum_{uv\in E}(x_u-x_v)^2`, 'The Laplacian quadratic form.'],
      [r`\tau(G)=\frac1n\prod_{i=2}^n\mu_i`, 'Matrix-tree theorem.'],
    ],
    example: {
      title: 'Spanning trees of the cube',
      q: r`Count the spanning trees of $Q_3$.`,
      a: r`$Q_3$ is 3-regular with adjacency eigenvalues $3,1,1,1,-1,-1,-1,-3$, so Laplacian eigenvalues $0,2,2,2,4,4,4,6$. Then $\tau=\frac18\cdot8\cdot64\cdot6=384$.`,
    },
    pitfall: ['“The Laplacian eigenvalues are the adjacency eigenvalues with the sign flipped.”', 'Only for regular graphs is μ = d − λ; in general the two spectra are not simply related.'],
    extension: ['Diffusion and consensus', 'Heat spreading on a network follows dx/dt = −Lx; μ₂ sets how fast every vertex reaches the average.'],
    checks: [
      { p: r`How many spanning trees does $Q_3$ have?`, hint: r`$\frac18\cdot2^3\cdot4^3\cdot6$.`, num: 384, tol: 0, why: 'Matrix-tree theorem.' },
      { p: r`What is $\mu_2(K_5)$?`, hint: 'All nonzero Laplacian eigenvalues of K_n equal n.', num: 5, tol: 0, why: r`$\mu_2=n=5$.` },
    ],
    qs: [
      nq('application', 'How many spanning trees does the Petersen graph have?', 2000, 0, r`$\frac1{10}\cdot2^5\cdot5^4=2000$.`, 'Matrix-tree theorem'),
      nq('application', r`What is $\mu_2(P_4)$, the algebraic connectivity of the path on 4 vertices?`, 2 - Math.SQRT2, 0.001, r`$2-2\cos(\pi/4)=2-\sqrt2\approx0.586$.`, 'Paths'),
      nq('application', r`What is $\mu_2(C_6)$?`, 1, 0.001, r`$2-2\cos(2\pi/6)=1$.`, 'Cycles'),
      mc('concept', 'Why does the multiplicity of the eigenvalue 0 count the components?', [
        ['xᵀLx = 0 forces x to be constant along every edge, hence on each component', 'Correct.'],
        ['Because L is invertible', 'It never is.'],
        ['Because each component has one vertex of degree 0', 'No.'],
        ['Because the trace is 0', 'The trace is 2|E|.'],
      ], 'The kernel is the space of component-wise constants.', 'Components'),
      mc('transfer', 'An engineer wants to know how robustly a sensor network is connected, from one number. What spectral quantity fits?', [
        ['The algebraic connectivity μ₂', 'Correct: 0 if disconnected, larger if well-knit.'],
        ['The largest adjacency eigenvalue', 'That reflects density, not connectivity.'],
        ['The number of vertices', 'Not spectral.'],
        ['The trace of A', 'Always 0.'],
      ], 'μ₂ > 0 exactly when connected.', 'Algebraic connectivity'),
      mc('interpretation', 'A graph on 12 vertices has Laplacian eigenvalue 0 with multiplicity 3. What does it say?', [
        ['The graph has 3 connected components', 'Correct.'],
        ['It has 3 spanning trees', 'A disconnected graph has none.'],
        ['It is 3-connected', 'It is not even connected.'],
        ['It has 3 isolated vertices', 'Components need not be single vertices.'],
      ], 'Zero multiplicity counts components.', 'Components'),
    ],
  },
  {
    id: 'agt-u5-5-3',
    title: 'Expansion and Cheeger’s Inequality',
    core: r`A graph is a good **expander** if every set of vertices has many edges leaving it. The **edge expansion** (Cheeger constant) is
$$h(G)=\min_{0<|S|\le n/2}\frac{|\partial S|}{|S|},$$
where $\partial S$ is the set of edges between $S$ and the rest.

**Examples.**
- $K_n$: a set of size $s$ has $s(n-s)$ boundary edges, so $h=n-\lfloor n/2\rfloor=\lceil n/2\rceil$; $h(K_6)=3$, $h(K_7)=4$.
- $C_n$: an arc has 2 boundary edges, so $h=2/\lfloor n/2\rfloor$; $h(C_8)=0.5$. Cycles are poor expanders.
- Cube $Q_d$: a half-cube has $2^{d-1}$ boundary edges, $h=1$.
- Petersen graph: $h=1$.

**Cheeger’s inequality** (for $d$-regular graphs, with $\mu_2$ the second Laplacian eigenvalue):
$$\frac{\mu_2}2\le h(G)\le\sqrt{2d\,\mu_2}.$$
The lower bound is easy (test the Rayleigh quotient with the indicator of $S$, centred); the upper bound is proved by sweeping the sets $\{v: x_v\le t\}$ for a Fiedler vector $x$. So a graph has a large spectral gap if and only if it expands well.

**Limits on expansion.** For $d$-regular graphs on many vertices, $\lambda_2$ cannot be much below $2\sqrt{d-1}$ (Alon–Boppana). Graphs with all nontrivial $|\lambda|\le2\sqrt{d-1}$ are **Ramanujan graphs**; the Petersen graph ($d=3$, nontrivial eigenvalues 1 and −2, bound $2\sqrt2\approx2.83$) is one.

**Uses.** Expanders give robust networks, error-correcting codes and ways to use fewer random bits; random walks on them mix in $O(\log n)$ steps.`,
    terms: [
      ['Edge boundary ∂S', 'Edges with exactly one end in S.'],
      ['Cheeger constant h(G)', 'The least boundary-to-size ratio over sets of at most half the vertices.'],
      ['Cheeger’s inequality', 'μ₂/2 ≤ h ≤ √(2dμ₂) for d-regular graphs.'],
      ['Spectral gap', 'μ₂, or d − λ₂ for regular graphs.'],
      ['Expander family', 'Graphs of bounded degree with h bounded away from 0.'],
      ['Ramanujan graph', 'A d-regular graph whose nontrivial eigenvalues satisfy |λ| ≤ 2√(d − 1).'],
    ],
    math: [
      [r`h(G)=\min_{0<|S|\le n/2}\frac{|\partial S|}{|S|}`, 'Edge expansion.'],
      [r`\frac{\mu_2}2\le h(G)\le\sqrt{2d\,\mu_2}`, 'Cheeger’s inequality (d-regular).'],
    ],
    example: {
      title: 'Expansion of the cube',
      q: r`For $Q_3$, compute $h$ and compare with Cheeger’s bounds.`,
      a: r`The face $x_1=0$ has 4 vertices and 4 boundary edges, ratio 1; exhaustive search confirms $h=1$. With $\mu_2=2$ and $d=3$: $1\le h\le\sqrt{12}\approx3.46$. The lower bound is attained.`,
    },
    pitfall: ['“Large degree alone makes a good expander.”', 'Two copies of K₁₀₀ joined by one edge have degree about 99 but h = 1/100 at the split; expansion is about every cut, not degree.'],
    extension: ['Error-correcting codes', 'Expander codes decode in linear time because every small set of corrupted bits is checked by many constraints.'],
    checks: [
      { p: r`What is $h(C_8)$?`, hint: 'An arc of 4 vertices has 2 boundary edges.', num: 0.5, tol: 0.001, why: r`$2/4=0.5$.` },
      { p: r`What is $2\sqrt{d-1}$ for $d=3$, the Ramanujan bound?`, hint: r`$2\sqrt2$.`, num: 2 * Math.SQRT2, tol: 0.001, why: r`$\approx2.828$.` },
    ],
    qs: [
      nq('application', r`What is $h(K_6)$?`, 3, 0, r`$\min_{s\le3}(6-s)=3$.`, 'Complete graphs'),
      nq('application', 'What is the Cheeger constant of the Petersen graph?', 1, 0, 'Exhaustive search over sets of at most 5 vertices; a 5-cycle has 5 boundary edges.', 'Edge expansion'),
      nq('application', r`What lower bound does Cheeger’s inequality give for $h(Q_4)$, where $\mu_2=2$?`, 1, 0, r`$\mu_2/2=1$.`, 'Cheeger’s inequality'),
      mc('concept', 'Why is the lower bound μ₂/2 ≤ h the easy half?', [
        ['A set S with small boundary gives a test vector with small Rayleigh quotient, so μ₂ is small', 'Correct.'],
        ['Because μ₂ is always 0', 'Not for connected graphs.'],
        ['Because h is always at least 1', 'Cycles have small h.'],
        ['It is the hard half', 'The upper bound needs the sweep argument.'],
      ], 'Bad cuts make small eigenvalues.', 'Cheeger’s inequality'),
      mc('transfer', 'A peer-to-peer network of fixed degree must stay well connected as it grows to millions of nodes. What structure suits it?', [
        ['An expander family: random regular graphs work well', 'Correct.'],
        ['A long cycle', 'h → 0 as n grows.'],
        ['A star', 'Unbounded degree and a single point of failure.'],
        ['A grid', 'h shrinks like 1/√n.'],
      ], 'Expanders keep h bounded with bounded degree.', 'Expanders'),
      mc('interpretation', 'A d-regular graph has μ₂ very close to 0. What does Cheeger say?', [
        ['Some set of at most half the vertices has very few edges leaving it', 'Correct: h ≤ √(2dμ₂).'],
        ['The graph is disconnected', 'Only if μ₂ = 0.'],
        ['The graph is a strong expander', 'The opposite.'],
        ['Nothing', 'It bounds h above.'],
      ], 'Small spectral gap ⇒ a bottleneck.', 'Spectral gap'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'agt-u6-6-1',
    title: 'The Erdős–Rényi Model',
    core: r`In the **random graph** $G(n,p)$, each of the $\binom n2$ possible edges on $n$ labelled vertices is present independently with probability $p$. With $p=\frac12$ every one of the $2^{\binom n2}$ labelled graphs is equally likely.

**Expected counts by linearity.** For a fixed graph $H$, the expected number of copies of $H$ is (the number of copies of $H$ in $K_n$) $\times\,p^{e(H)}$, because each copy is present with probability $p^{e(H)}$. So:
- edges: $\binom n2p$; for $G(10,\frac12)$, 22.5;
- triangles: $\binom n3p^3$; for $G(10,\frac12)$, 15;
- copies of $K_4$: $\binom n4p^6$;
- the degree of a vertex is $\mathrm{Bin}(n-1,p)$, with mean $(n-1)p$;
- isolated vertices: $n(1-p)^{n-1}$.

**Concentration.** The number of edges is binomial, with variance $\binom n2p(1-p)$, so it is within a few standard deviations of its mean. Most counts concentrate similarly once their mean is large.

**Almost all graphs.** A property holds **asymptotically almost surely** (a.a.s.) if its probability tends to 1. For constant $p$, a.a.s. $G(n,p)$ has diameter 2, clique number about $2\log_{1/p}n$, and chromatic number about $n/(2\log_{1/p}n)$.

**Existence.** Erdős (1959) used $G(n,p)$ to show there are graphs with arbitrarily large girth and chromatic number at once, which no one could construct explicitly at the time.`,
    terms: [
      ['G(n, p)', 'Random graph: each possible edge present independently with probability p.'],
      ['Linearity of expectation', 'E[X + Y] = E[X] + E[Y], even for dependent variables.'],
      ['Indicator variable', 'A 0–1 variable for whether one specific copy is present.'],
      ['A.a.s.', 'Asymptotically almost surely: with probability tending to 1.'],
      ['Labelled graph', 'A graph on a fixed vertex set {1, …, n}.'],
    ],
    math: [
      [r`\mathbb E[\#H]=\#\{H\subseteq K_n\}\cdot p^{e(H)}`, 'Expected copies.'],
      [r`\mathbb E[\#\text{isolated vertices}]=n(1-p)^{n-1}`, 'Isolated vertices.'],
    ],
    example: {
      title: 'Triangles in a coin-flip graph',
      q: r`Find the expected number of triangles in $G(10,\frac12)$.`,
      a: r`There are $\binom{10}3=120$ triples, each a triangle with probability $\frac18$: $120/8=15$.`,
    },
    pitfall: ['“Counts of triangles are independent across triples, so expectation needs independence.”', 'Overlapping triples are dependent, but linearity of expectation needs no independence at all.'],
    extension: ['Modelling networks', 'Real networks have heavier-tailed degrees than G(n, p), which led to other models, but G(n, p) remains the baseline for comparison.'],
    checks: [
      { p: r`What is the expected number of edges in $G(10,\frac12)$?`, hint: r`$\binom{10}2p$.`, num: 22.5, tol: 0.001, why: r`$45/2=22.5$.` },
      { p: r`What is the expected number of triangles in $G(10,\frac12)$?`, hint: r`$\binom{10}3p^3$.`, num: 15, tol: 0.001, why: r`$120/8=15$.` },
    ],
    qs: [
      nq('application', r`What is the expected number of copies of $K_4$ in $G(8,\frac12)$?`, 70 / 64, 0.001, r`$\binom84/2^6=70/64\approx1.094$.`, 'Expected counts'),
      nq('application', r`What is the expected number of isolated vertices in $G(5,\frac12)$?`, 0.3125, 0.0001, r`$5\cdot(1/2)^4=0.3125$.`, 'Isolated vertices'),
      nq('application', 'How many labelled graphs are there on 4 vertices?', 64, 0, r`$2^{\binom42}=2^6=64$.`, 'Labelled graphs'),
      mc('concept', 'Why is the expected number of triangles C(n, 3)p³ even though triangles share edges?', [
        ['Linearity of expectation holds without independence', 'Correct.'],
        ['Because triangles never share edges', 'They do.'],
        ['Because p is small', 'Holds for all p.'],
        ['It is only approximate', 'It is exact.'],
      ], 'Sum of indicator expectations.', 'Linearity'),
      mc('transfer', 'A social network has 1000 people and each pair is friends with probability 0.01. About how many friends does a person have?', [
        ['About 10', 'Correct: (n − 1)p = 9.99.'],
        ['About 1000', 'That is everyone.'],
        ['About 100', 'Off by a factor of 10.'],
        ['About 0.01', 'That is p itself.'],
      ], 'Degree is Bin(n − 1, p).', 'Degrees'),
      mc('interpretation', 'The expected number of copies of K₄ in a random graph is 0.02. What follows?', [
        ['With probability at least 0.98 there is no K₄', 'Correct: Markov’s inequality.'],
        ['There is exactly 0.02 of a K₄', 'Counts are integers; this is an average.'],
        ['There is certainly a K₄', 'Unlikely.'],
        ['Nothing', 'Markov gives the bound.'],
      ], 'P(X ≥ 1) ≤ E[X].', 'First moment'),
    ],
  },
  {
    id: 'agt-u6-6-2',
    title: 'Thresholds',
    core: r`As $p$ grows, properties of $G(n,p)$ switch on quickly. A function $p^*(n)$ is a **threshold** for a property if it holds a.a.s. when $p\gg p^*$ and fails a.a.s. when $p\ll p^*$.

**First moment method.** For a count $X\ge0$, $\Pr(X\ge1)\le\mathbb E X$ (Markov). If $\mathbb EX\to0$, then a.a.s. $X=0$.

**Second moment method.** $\Pr(X=0)\le\frac{\operatorname{Var}X}{(\mathbb EX)^2}$ (Chebyshev). If this tends to 0, then a.a.s. $X\ge1$.

**Triangles.** $\mathbb E[\#\triangle]=\binom n3p^3\approx(np)^3/6$, so the threshold is $p^*=1/n$. At $p=c/n$ the count is approximately Poisson with mean $c^3/6$, so
$$\Pr(\text{no triangle})\to e^{-c^3/6};\quad c=1:\ \approx0.846.$$

**Small subgraphs.** For $K_4$, $\mathbb E\approx n^4p^6/24$, so the threshold is $n^{-2/3}$. In general, for a **balanced** $H$ (no subgraph denser than $H$ itself) the threshold is $n^{-v(H)/e(H)}$.

**Connectivity (Erdős–Rényi, 1959).** The threshold is $\frac{\ln n}n$, and it is sharp: at $p=\frac{\ln n+c}n$ the number of isolated vertices is approximately Poisson with mean $e^{-c}$, and a.a.s. isolated vertices are the only obstruction, so
$$\Pr(G\text{ connected})\to e^{-e^{-c}}.$$
At $c=0$ this is $e^{-1}\approx0.368$; at $c=2$, $\approx0.873$.`,
    terms: [
      ['Threshold', 'A p* such that the property flips from almost never to almost surely around it.'],
      ['First moment method', 'E X → 0 implies X = 0 a.a.s.'],
      ['Second moment method', 'Var X = o((E X)²) implies X > 0 a.a.s.'],
      ['Balanced graph', 'No subgraph has a higher edge-to-vertex ratio than the whole.'],
      ['Sharp threshold', 'The transition happens in a window much narrower than p* itself.'],
    ],
    math: [
      [r`\Pr(X\ge1)\le\mathbb EX,\qquad\Pr(X=0)\le\frac{\operatorname{Var}X}{(\mathbb EX)^2}`, 'First and second moment methods.'],
      [r`p=\frac{\ln n+c}n\ \Rightarrow\ \Pr(\text{connected})\to e^{-e^{-c}}`, 'The connectivity window.'],
    ],
    example: {
      title: 'Isolated vertices near the threshold',
      q: r`At $p=\frac{\ln n+c}n$, find the expected number of isolated vertices as $n\to\infty$.`,
      a: r`$n(1-p)^{n-1}\approx n\,e^{-pn}=n\,e^{-\ln n-c}=e^{-c}$. So for large $c$ isolated vertices vanish, and for very negative $c$ there are many.`,
    },
    pitfall: ['“E X → ∞ means X > 0 almost surely.”', 'A large mean can come from rare events with huge counts. The second moment method is needed to show X is concentrated.'],
    extension: ['Phase transitions', 'Sharp thresholds in random graphs mirror phase transitions in physics, and random satisfiability problems show the same behaviour.'],
    checks: [
      { p: r`At $p=1/n$, what is the limiting probability of no triangle, $e^{-1/6}$?`, hint: 'Poisson with mean c³/6 at c = 1.', num: Math.exp(-1 / 6), tol: 0.001, why: r`$e^{-1/6}\approx0.846$.` },
      { p: r`At $p=\ln n/n$ ($c=0$), what is the limiting probability of being connected?`, hint: r`$e^{-e^{0}}$.`, num: Math.exp(-1), tol: 0.001, why: r`$e^{-1}\approx0.368$.` },
    ],
    qs: [
      nq('application', r`The threshold for $K_4$ is $n^{-a}$. What is $a$?`, 2 / 3, 0.001, r`$v/e=4/6=2/3$.`, 'Small subgraphs'),
      nq('application', r`At $p=\frac{\ln n+2}n$, what is the limiting probability that $G(n,p)$ is connected?`, Math.exp(-Math.exp(-2)), 0.001, r`$e^{-e^{-2}}\approx0.873$.`, 'Connectivity'),
      nq('application', r`At $p=3/n$, what is the limiting expected number of triangles?`, 4.5, 0.001, r`$c^3/6=27/6=4.5$.`, 'Triangles'),
      mc('concept', 'Why does E X → 0 force X = 0 almost surely?', [
        ['Pr(X ≥ 1) ≤ E X for a non-negative integer count', 'Correct: Markov’s inequality.'],
        ['Because X is always 0', 'Not for every graph.'],
        ['Because the variance is large', 'Variance is not needed.'],
        ['It does not', 'It does.'],
      ], 'The first moment method.', 'First moment'),
      mc('transfer', 'In a wireless network, each pair of n devices can talk with probability p. Roughly how large must p be for the whole network to be connected?', [
        ['A bit above ln n / n', 'Correct: the connectivity threshold.'],
        ['1/2', 'Much more than needed.'],
        ['1/n', 'Then many devices are isolated.'],
        ['1/n²', 'Almost no links.'],
      ], 'Connectivity needs every vertex to have an edge, which happens at ln n / n.', 'Connectivity'),
      mc('interpretation', 'Why is connectivity governed by isolated vertices?', [
        ['Near ln n / n, a.a.s. the graph is disconnected only if some vertex is isolated', 'Correct: other small components vanish first.'],
        ['Because random graphs are trees', 'They are not.'],
        ['Because isolated vertices are common for all p', 'They disappear above the threshold.'],
        ['It is not', 'It is the key fact.'],
      ], 'The last obstruction to connectivity is an isolated vertex.', 'Connectivity'),
    ],
  },
  {
    id: 'agt-u6-6-3',
    title: 'The Giant Component',
    core: r`Take $p=c/n$, so the average degree is about $c$. Erdős and Rényi (1960) found a dramatic change at $c=1$:
- **$c<1$:** a.a.s. every component has $O(\log n)$ vertices.
- **$c>1$:** a.a.s. there is a unique **giant component** with about $\zeta n$ vertices, and every other component has $O(\log n)$.
- **$c=1$:** the largest component has order $n^{2/3}$.

**Branching-process heuristic.** Explore the component of a vertex: each vertex has about $\mathrm{Poisson}(c)$ new neighbours. A Poisson($c$) branching process dies out with probability $q$, the smallest solution of $q=e^{c(q-1)}$. A vertex is in the giant with probability $\zeta=1-q$, so
$$1-\zeta=e^{-c\zeta}.$$
For $c\le1$ the only solution is $\zeta=0$. Solving numerically:
| $c$ | 1.5 | 2 | 3 |
|---|---|---|---|
| $\zeta$ | 0.583 | 0.797 | 0.940 |

**Below the threshold.** For $c<1$, the expected size of the component of a vertex tends to $1+c+c^2+\dots=\frac1{1-c}$; at $c=\frac12$ it is 2.

**Interpretation.** The transition at average degree 1 is a **phase transition**, like percolation in physics: as links are added one by one, a single cluster suddenly absorbs a positive fraction of all vertices.`,
    terms: [
      ['Giant component', 'A component containing a positive fraction of all vertices.'],
      ['Branching process', 'A population model in which each individual has a random number of children.'],
      ['Extinction probability', 'The probability that a branching process dies out.'],
      ['Critical point', 'c = 1, where the giant component appears.'],
      ['Phase transition', 'An abrupt change in a large system as a parameter crosses a critical value.'],
    ],
    math: [
      [r`1-\zeta=e^{-c\zeta}`, 'The giant component fraction ζ (c > 1).'],
      [r`\mathbb E|C(v)|\to\frac1{1-c}\quad(c<1)`, 'Mean component size below the threshold.'],
    ],
    example: {
      title: 'Average degree 2',
      q: r`In $G(n,2/n)$ with $n=10^6$, about how many vertices are in the giant component?`,
      a: r`Solve $1-\zeta=e^{-2\zeta}$ by iteration $\zeta\leftarrow1-e^{-2\zeta}$ from $\zeta=1$: $0.865,\,0.823,\,0.807,\dots\to0.797$. About 797,000 vertices.`,
    },
    pitfall: ['“The giant component appears when the average degree reaches ln n.”', 'That is the threshold for connectivity. The giant appears much earlier, at average degree 1.'],
    extension: ['Epidemics', 'In simple network models of spreading, an outbreak reaches a positive fraction of a population only when each case leads on average to more than one new case: the same critical value 1.'],
    checks: [
      { p: r`At $c=2$, what fraction $\zeta$ of vertices lie in the giant component?`, hint: r`Iterate $\zeta\leftarrow1-e^{-2\zeta}$.`, num: 0.7968, tol: 0.001, why: r`$\zeta\approx0.797$.` },
      { p: r`At $c=\frac12$, what is the limiting expected size of a vertex’s component?`, hint: r`$\frac1{1-c}$.`, num: 2, tol: 0.001, why: r`$1/(1-0.5)=2$.` },
    ],
    qs: [
      nq('application', r`At $c=3$, what is $\zeta$?`, 0.9405, 0.001, r`Solve $1-\zeta=e^{-3\zeta}$: $\zeta\approx0.940$.`, 'Giant component'),
      nq('application', r`At $c=1.5$, what is $\zeta$?`, 0.5828, 0.001, r`Solve $1-\zeta=e^{-1.5\zeta}$: $\zeta\approx0.583$.`, 'Giant component'),
      nq('application', r`At $c=0.8$, what is the limiting expected size of a vertex’s component?`, 5, 0.001, r`$1/(1-0.8)=5$.`, 'Subcritical regime'),
      mc('concept', 'Why does a branching process with mean offspring c ≤ 1 die out?', [
        ['On average each generation is no larger than the last, and fluctuations eventually hit zero', 'Correct: q = 1 is the only solution for c ≤ 1.'],
        ['Because offspring numbers are bounded', 'Poisson is unbounded.'],
        ['Because c is an integer', 'It need not be.'],
        ['It survives with positive probability', 'Only for c > 1.'],
      ], 'Subcritical and critical processes die out almost surely.', 'Branching processes'),
      mc('transfer', 'A network’s average degree rises from 0.9 to 1.1 as links are added at random. What changes?', [
        ['A giant component emerges, taking a positive fraction of nodes', 'Correct: the critical point is 1.'],
        ['The network becomes connected', 'That needs degree about ln n.'],
        ['Nothing much', 'It is a phase transition.'],
        ['All components shrink', 'The opposite.'],
      ], 'The phase transition at c = 1.', 'Phase transition'),
      mc('interpretation', 'Why is ζ = 0 always a solution of 1 − ζ = e^(−cζ), even for c > 1?', [
        ['It corresponds to extinction; for c > 1 the relevant solution is the positive one', 'Correct.'],
        ['It means the giant is everything', 'That is ζ = 1.'],
        ['It shows there is no giant', 'For c > 1 there is.'],
        ['It is not a solution', 'Plug in: 1 = e⁰.'],
      ], 'Take the smallest extinction probability q, the largest ζ.', 'Fixed-point equation'),
    ],
  },
];
