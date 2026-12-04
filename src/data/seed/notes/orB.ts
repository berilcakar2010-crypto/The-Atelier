import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Optimization & OR Units 3–4: integer and network optimisation, and convex optimisation. */
export const orB: NoteSpec[] = [
  {
    id: 'or-u3-3-1',
    title: 'Integer Programming',
    core: r`An **integer program** is a linear program in which some variables must be whole numbers, often 0 or 1 for yes-or-no choices.

**The knapsack.** A bag holds weight 10. Items A, B, C, D have weights 5, 4, 3, 2 and values 10, 7, 5, 3. Choose $x_i\in\{0,1\}$ to
$$\max\ 10x_A+7x_B+5x_C+3x_D\quad\text{s.t.}\quad5x_A+4x_B+3x_C+2x_D\le10.$$

**LP relaxation.** Allowing $0\le x_i\le1$ gives an easier LP whose optimum is an **upper bound**. Sorting by value per weight (2, 1.75, 1.67, 1.5) and filling greedily: A and B use 9, then $\tfrac13$ of C, for $17+\tfrac53\approx18.67$.

**Rounding is not enough.** Rounding the fractional item down gives A + B = 17, but the integer optimum is A + C + D = 18 (weight 10). The **integrality gap** here is $18.67-18=0.67$.

**Branch and bound.**
1. Solve the relaxation; if the solution is integer, done.
2. Otherwise **branch** on a fractional variable: one subproblem with $x_C=0$, one with $x_C=1$.
3. **Bound**: a subproblem whose relaxation is no better than the best integer solution found (the **incumbent**) is pruned.
4. Repeat until no subproblem remains.
Good bounds prune most of the $2^n$ leaves.

**Modelling with binaries.** A fixed cost $F$ for opening a plant that can produce up to $M$ is modelled by $x\le My$, cost $Fy$, $y\in\{0,1\}$ (a **big-M** constraint).`,
    terms: [
      ['Integer program', 'A linear program with some variables restricted to integers.'],
      ['LP relaxation', 'The same problem with integrality dropped; its optimum bounds the integer one.'],
      ['Branch and bound', 'Splitting on fractional variables and pruning subproblems by their bounds.'],
      ['Incumbent', 'The best integer solution found so far.'],
      ['Big-M constraint', 'A constraint x ≤ My linking a quantity to a binary switch.'],
    ],
    math: [
      [r`z_{\text{IP}}\le z_{\text{LP}}`, 'For a maximisation the relaxation is an upper bound.'],
      [r`x\le My,\ y\in\{0,1\}`, 'A big-M link between production and opening.'],
    ],
    example: {
      title: 'Branching on C',
      q: r`Branch on $x_C$. What does the relaxation give with $x_C=1$?`,
      a: r`Weight 3 is used; the remaining 7 takes A (5) and then $\tfrac24$ of B, for $5+10+3.5=18.5$. That bound still beats the incumbent 17, so the branch is explored and finds A + C + D = 18.`,
    },
    pitfall: ['“Round the LP solution to get the integer optimum.”', 'Rounding can be infeasible or, as here, suboptimal: rounding gives 17, the optimum is 18.'],
    extension: ['Cutting planes', 'Adding valid inequalities that cut off fractional points tightens the relaxation; modern solvers combine cuts with branching (branch and cut).'],
    checks: [
      { p: 'What is the LP-relaxation bound of the knapsack (capacity 10; weights 5, 4, 3, 2; values 10, 7, 5, 3)? Two decimals.', hint: 'Fill greedily by value per weight, taking a fraction of the first item that does not fit.', num: 18.67, tol: 0.01, why: 'A + B + ⅓C = 17 + 5/3.' },
      { p: 'What is the integer optimum?', hint: 'Try the subsets that fill the bag.', num: 18, tol: 0, why: 'A + C + D: weight 10, value 18.' },
    ],
    qs: [
      nq('application', 'Greedy by value per weight takes each item in turn if it still fits. What value does it reach on this knapsack?', 17, 0, 'A (5), B (9); C and D no longer fit.', 'Greedy heuristics'),
      nq('application', 'What is the integrality gap, LP bound minus integer optimum? Two decimals.', 0.67, 0.01, r`$18.667-18=0.667$.`, 'Integrality gap'),
      nq('application', 'How many subsets of the four items would complete enumeration check?', 16, 0, r`$2^4=16$.`, 'Enumeration'),
      mc('concept', 'Why can a branch be pruned when its relaxation bound is no better than the incumbent?', [
        ['No integer solution in it can beat the bound, so none can beat the incumbent', 'Correct.'],
        ['Its relaxation is infeasible', 'That is another reason to prune, not this one.'],
        ['Its solution is integer', 'That would update the incumbent.'],
        ['Branches must be explored in order', 'Order does not justify pruning.'],
      ], 'The relaxation bounds every integer point in the branch.', 'Pruning'),
      mc('transfer', 'A depot costs 500 to open and can ship at most 80 units. How is that modelled?', [
        ['Ship x ≤ 80y with y ∈ {0, 1}, and add 500y to the cost', 'Correct.'],
        ['Add 500 to the cost always', 'Then closing saves nothing.'],
        ['x ≤ 80 and cost 500x', 'That charges per unit.'],
        ['y ≤ 80x', 'The direction is reversed.'],
      ], 'The binary switches the capacity on and charges the fixed cost.', 'Big-M constraints'),
      mc('interpretation', 'A solver stops with incumbent 18 and best bound 18.4. What does that mean?', [
        ['The best plan found is within 0.4 of the true optimum', 'Correct.'],
        ['The optimum is 18.4', 'The bound need not be attained.'],
        ['The model is infeasible', 'An incumbent exists.'],
        ['Rounding 18.4 gives the optimum', 'It only bounds it.'],
      ], 'The gap between incumbent and bound certifies the quality of the answer.', 'Optimality gaps'),
    ],
  },
  {
    id: 'or-u3-3-2',
    title: 'Shortest Paths',
    core: r`A **network** has nodes and directed arcs with lengths (costs, times). The **shortest-path problem** asks for the cheapest route from a source $s$.

**Example network.** Arcs S→A 4, S→B 2, B→A 1, A→C 5, B→C 8, B→D 10, C→D 2, C→T 6, D→T 3.

**Dijkstra’s algorithm** (all lengths $\ge0$):
1. Label $d(S)=0$ and $d=\infty$ elsewhere.
2. Repeatedly take the unsettled node with the smallest label, **settle** it, and **relax** its arcs: $d(v)\leftarrow\min(d(v),d(u)+\ell_{uv})$.

Settling order here: S (0), B (2), A (3, via B), C (8), D (10, via C, beating 12 via B), T (13, via D, beating 14 via C). The shortest path S→B→A→C→D→T has 5 arcs and length 13. The arcs used form a **shortest-path tree**.

**Why it works.** When a node is settled no later path can be shorter, because every arc adds a nonnegative length. With a negative arc this fails.

**Bellman–Ford** handles negative lengths (but no negative cycles): relax every arc, $n-1$ times for $n$ nodes; a further improvement reveals a negative cycle.

**As a linear program.** Sending one unit of flow from S to T at minimum cost, with flow conservation at each node, is an LP whose optimal solution is integral: the shortest path.`,
    terms: [
      ['Directed network', 'Nodes joined by arcs with a direction and a length.'],
      ['Dijkstra’s algorithm', 'Settles nodes in order of distance; needs nonnegative lengths.'],
      ['Relaxation of an arc', 'Updating d(v) to d(u) + ℓ(u, v) if that is smaller.'],
      ['Shortest-path tree', 'The arcs that realise every node’s shortest distance from the source.'],
      ['Bellman–Ford algorithm', 'Relaxes all arcs n − 1 times; allows negative lengths.'],
    ],
    math: [
      [r`d(v)=\min_{u}\{d(u)+\ell_{uv}\}`, 'Bellman’s equation for shortest distances.'],
      [r`O\big((m+n)\log n\big)`, 'Running time of Dijkstra’s algorithm with a heap.'],
    ],
    example: {
      title: 'Distance to D',
      q: r`Why is $d(D)=10$ and not 12?`,
      a: r`The direct arc gives $d(B)+10=12$, but the route through C gives $d(C)+2=8+2=10$, and Dijkstra keeps the smaller label.`,
    },
    pitfall: ['“The path with fewest arcs is the shortest.”', 'S→B→D→T has 3 arcs and length 15; the shortest path has 5 arcs and length 13.'],
    extension: ['A* search', 'Adding a lower-bound estimate of the remaining distance to each label focuses the search on the target; with a consistent estimate it still finds the shortest path.'],
    checks: [
      { p: 'What is the shortest distance from S to C?', hint: 'Through B and A.', num: 8, tol: 0, why: '2 + 1 + 5 = 8.' },
      { p: 'What is the shortest distance from S to T?', hint: 'Compare reaching T from C and from D.', num: 13, tol: 0, why: 'min(8 + 6, 10 + 3) = 13.' },
    ],
    qs: [
      nq('application', 'How many arcs does the shortest S–T path have?', 5, 0, 'S→B→A→C→D→T.', 'Shortest paths'),
      nq('application', 'If the arc B→A is removed, what is the shortest distance from S to T?', 14, 0, r`$d(A)=4$, $d(C)=9$, $d(D)=11$, $d(T)=\min(15,14)=14$.`, 'Re-solving'),
      nq('application', 'The network has 6 nodes. How many rounds of relaxing every arc does Bellman–Ford need at most?', 5, 0, r`$n-1=5$.`, 'Bellman–Ford'),
      mc('concept', 'Why does Dijkstra’s algorithm need nonnegative arc lengths?', [
        ['So that a settled label can never be improved by a later, longer path', 'Correct.'],
        ['Negative numbers cannot be stored', 'They can.'],
        ['To make the path unique', 'Ties are possible either way.'],
        ['To guarantee every node is reachable', 'Reachability is a different matter.'],
      ], 'With a negative arc a path through a later node could undercut a settled one.', 'Dijkstra’s algorithm'),
      mc('transfer', 'A currency network has some negative log-exchange-rate arcs. Which algorithm fits?', [
        ['Bellman–Ford, which also detects a negative cycle (an arbitrage)', 'Correct.'],
        ['Dijkstra’s algorithm', 'It can fail with negative arcs.'],
        ['Breadth-first search', 'It ignores lengths.'],
        ['The simplex method on the dual only', 'Unnecessary and unspecific.'],
      ], 'Negative arcs call for Bellman–Ford.', 'Negative lengths'),
      mc('interpretation', 'Dijkstra’s run settles T last with label 13 and predecessor D. What does that tell a planner?', [
        ['The best route reaches T through D, at total length 13', 'Correct.'],
        ['T is 13 arcs away', 'Labels are lengths, not arc counts.'],
        ['D is the farthest node', 'Settling order follows distance; T is farthest.'],
        ['The arc D→T has length 13', 'It has length 3.'],
      ], 'Predecessors trace the shortest-path tree back to the source.', 'Reading labels'),
    ],
  },
  {
    id: 'or-u3-3-3',
    title: 'Max Flow',
    core: r`A **flow network** has a source $s$, a sink $t$ and arc **capacities**. A **flow** respects the capacities and is conserved at every other node; its **value** is the net amount leaving $s$.

**Example.** Arcs $s\to a$ 10, $s\to b$ 8, $a\to b$ 4, $a\to t$ 7, $b\to t$ 10.

**Cuts.** An **s–t cut** splits the nodes into a set $S\ni s$ and its complement $\ni t$; its capacity is the total capacity of arcs from $S$ to the rest. Here
$$\{s\}:18,\quad\{s,a\}:8+4+7=19,\quad\{s,b\}:10+10=20,\quad\{s,a,b\}:7+10=17.$$
Every flow must cross every cut, so the flow value is at most every cut capacity.

**Max-flow min-cut theorem.** The maximum flow value equals the minimum cut capacity: here **17**. The arcs $a\to t$ and $b\to t$ are the bottleneck.

**Augmenting paths (Ford–Fulkerson).** Start from zero flow. Find an $s$–$t$ path in the **residual network** (unused capacity forwards, existing flow backwards) and push its bottleneck amount. Path $s\to a\to t$ carries 7; $s\to b\to t$ carries 8; $s\to a\to b\to t$ carries 2 more. Total 17, and no augmenting path remains: the nodes reachable from $s$ in the residual network form a minimum cut. Choosing shortest augmenting paths (Edmonds–Karp) guarantees a polynomial number of steps.

**Uses.** Matching workers to jobs, routing traffic, and finding bottlenecks reduce to maximum flow.`,
    terms: [
      ['Flow', 'An assignment of amounts to arcs within capacity and conserved at inner nodes.'],
      ['s–t cut', 'A split of the nodes with s on one side and t on the other.'],
      ['Cut capacity', 'The total capacity of arcs from the source side to the sink side.'],
      ['Residual network', 'Remaining forward capacity plus reverse arcs for existing flow.'],
      ['Augmenting path', 'An s–t path in the residual network along which flow can be increased.'],
    ],
    math: [
      [r`\max\ |f|=\min_{S}\ c(S,\bar S)`, 'Max-flow min-cut theorem.'],
      [r`\sum_{u}f_{uv}=\sum_{w}f_{vw}\quad(v\ne s,t)`, 'Conservation of flow.'],
    ],
    example: {
      title: 'A bigger outlet',
      q: r`If $b\to t$ is raised to 12, what is the maximum flow?`,
      a: r`Cuts become $\{s\}:18$, $\{s,a\}:19$, $\{s,b\}:22$, $\{s,a,b\}:19$, so the maximum flow is 18; now the source arcs are the bottleneck.`,
    },
    pitfall: ['“The maximum flow is the smallest arc capacity.”', 'It is the smallest cut capacity, which sums several arcs: here 17, while the smallest arc has capacity 4.'],
    extension: ['Minimum-cost flow', 'Adding a cost per unit on each arc gives the minimum-cost flow problem, which contains shortest paths, transportation and assignment as special cases.'],
    checks: [
      { p: 'What is the capacity of the cut S = {s, a}?', hint: 'Add the arcs leaving {s, a}.', num: 19, tol: 0, why: 's→b 8 + a→b 4 + a→t 7 = 19.' },
      { p: 'What is the maximum flow value?', hint: 'Find the minimum cut.', num: 17, tol: 0, why: 'The cut {s, a, b} has capacity 7 + 10 = 17.' },
    ],
    qs: [
      nq('application', 'With inner nodes a and b, how many s–t cuts does the network have?', 4, 0, r`Each of a, b is on either side: $2^2=4$.`, 'Counting cuts'),
      nq('application', 'If b→t is raised to 12, what is the maximum flow?', 18, 0, 'The minimum cut becomes {s} with capacity 18.', 'Max-flow min-cut'),
      nq('application', 'Starting from zero flow, how much can the path s → a → t carry?', 7, 0, 'Its bottleneck is a→t with capacity 7.', 'Augmenting paths'),
      mc('concept', 'Why can no flow exceed the capacity of any s–t cut?', [
        ['Every unit from s to t must cross the cut along an arc from S to its complement', 'Correct.'],
        ['Flows avoid cuts', 'They must cross them.'],
        ['Cuts only count reverse arcs', 'They count forward arcs.'],
        ['Because capacities are integers', 'Integrality is irrelevant.'],
      ], 'Net flow across any cut equals the flow value.', 'Cuts as bounds'),
      mc('transfer', 'Five workers and five jobs, each worker able to do some jobs. How does maximum flow help?', [
        ['Join s to workers and jobs to t with capacity 1, and workers to their jobs; a maximum flow is a largest matching', 'Correct.'],
        ['Use shortest paths from each worker', 'That does not enforce one job each.'],
        ['Take the minimum cut as the assignment', 'The cut certifies, the flow assigns.'],
        ['Maximum flow cannot model it', 'It is the standard reduction.'],
      ], 'Integral flows in a unit-capacity network are matchings.', 'Bipartite matching'),
      mc('interpretation', 'The minimum cut consists of a→t and b→t. What does that tell a planner?', [
        ['Raising those arcs’ capacities is the only way to raise the maximum flow from 17', 'Correct, until another cut becomes minimum.'],
        ['Raising s→a would help most', 's→a is not in the minimum cut.'],
        ['Those arcs carry no flow', 'They are saturated.'],
        ['The flow is not maximum', 'A cut with equal value proves it is.'],
      ], 'The minimum cut locates the bottleneck.', 'Bottlenecks'),
    ],
  },
  {
    id: 'or-u4-4-1',
    title: 'Convex Sets and Functions',
    core: r`**Convex sets.** A set $C$ is convex if the segment between any two of its points stays inside: $\lambda x+(1-\lambda)y\in C$ for $0\le\lambda\le1$. Half-planes, polyhedra, balls $\{x^2+y^2\le4\}$ and intersections of convex sets are convex; an annulus or two separate discs are not. The midpoint of $(2,0)$ and $(0,2)$ is $(1,1)$, with $x^2+y^2=2\le4$, inside the disc.

**Convex functions.** $f$ is convex if its graph lies below every chord:
$$f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).$$
For $x^2$ at 1 and 3: $f(2)=4$ while the chord’s midpoint is $(1+9)/2=5$, a gap of 1.

**Tests.**
- One variable: $f''\ge0$ everywhere. $e^{2x}$ has $f''=4e^{2x}>0$, equal to 4 at 0.
- Several variables: the **Hessian** is positive semidefinite. $x^2+xy+y^2$ has Hessian $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ with eigenvalues 1 and 3, so it is convex. $x^2+4xy+y^2$ has Hessian $\begin{pmatrix}2&4\\4&2\end{pmatrix}$ with determinant $-12$: one negative eigenvalue, a saddle, not convex.
- Building blocks: sums, nonnegative multiples, maxima of convex functions, and convex functions of affine maps are convex; $|x|$, $\max(x,2x)$ and $-\log x$ are convex, $x^3$ and $\sin x$ are not.

**Why it matters.** Minimising a convex function over a convex set, every local minimum is global, and the set of minimisers is convex. Linear programs are convex problems.`,
    terms: [
      ['Convex set', 'A set containing the segment between any two of its points.'],
      ['Convex function', 'A function lying below each of its chords.'],
      ['Hessian', 'The matrix of second partial derivatives.'],
      ['Positive semidefinite', 'A symmetric matrix with all eigenvalues ≥ 0.'],
      ['Convex problem', 'Minimising a convex function over a convex set.'],
    ],
    math: [
      [r`f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y)`, 'Definition of a convex function.'],
      [r`\nabla^2f(x)\succeq0\ \ \forall x`, 'Second-order test for a twice-differentiable f.'],
    ],
    example: {
      title: 'A quadratic with a parameter',
      q: r`For which $b$ is $x^2+bxy+y^2$ convex?`,
      a: r`The Hessian $\begin{pmatrix}2&b\\b&2\end{pmatrix}$ has eigenvalues $2\pm b$, which are $\ge0$ exactly when $|b|\le2$.`,
    },
    pitfall: ['“A function with f″ > 0 at its minimum is convex.”', 'Convexity needs f″ ≥ 0 everywhere; x⁴ − x² has f″ > 0 at its minima but is not convex.'],
    extension: ['Strong convexity', 'If the Hessian’s eigenvalues are at least m > 0, the minimiser is unique and gradient methods converge linearly at a rate set by m and the largest eigenvalue.'],
    checks: [
      { p: 'For f(x) = x² with x = 1 and y = 3, how far is the chord’s midpoint above f(2)?', hint: r`Compare $(f(1)+f(3))/2$ with $f(2)$.`, num: 1, tol: 0, why: '(1 + 9)/2 − 4 = 1.' },
      { p: 'What is the smallest eigenvalue of the Hessian of x² + xy + y²?', hint: r`The Hessian is $\begin{pmatrix}2&1\\1&2\end{pmatrix}$.`, num: 1, tol: 0, why: 'Eigenvalues 2 ± 1, that is 1 and 3.' },
    ],
    qs: [
      nq('application', 'What is the second derivative of e^(2x) at x = 0?', 4, 0, r`$4e^{2x}=4$ at 0.`, 'Second-derivative test'),
      nq('application', 'What is x² + y² at the midpoint of (2, 0) and (0, 2), showing it lies in the disc x² + y² ≤ 4?', 2, 0, r`At $(1,1)$: $1+1=2$.`, 'Convex sets'),
      nq('application', 'What is the determinant of the Hessian of x² + 4xy + y²?', -12, 0, r`$2\cdot2-4\cdot4=-12$.`, 'Hessians'),
      mc('concept', 'Why is convexity so valuable in optimisation?', [
        ['Every local minimum of a convex problem is a global minimum', 'Correct.'],
        ['Convex problems have a unique solution', 'Not always; the minimisers form a convex set.'],
        ['Convex functions are linear', 'Linear functions are only one example.'],
        ['Convex problems need no algorithm', 'They still need one, but it cannot get stuck.'],
      ], 'Descent methods cannot be trapped in a non-global minimum.', 'Local and global'),
      mc('transfer', 'Two convex sets C and D are given. Which set is guaranteed convex?', [
        ['Their intersection', 'Correct.'],
        ['Their union', 'Two disjoint discs are a counterexample.'],
        ['The complement of C', 'The outside of a disc is not convex.'],
        ['C minus D', 'A disc with a hole is not convex.'],
      ], 'A segment in both sets stays in both sets.', 'Operations preserving convexity'),
      mc('interpretation', 'A Hessian has eigenvalues 6 and −2 at a critical point. What is the point?', [
        ['A saddle point, so the function is not convex there', 'Correct.'],
        ['A minimum', 'A negative eigenvalue gives a descent direction.'],
        ['A maximum', 'A positive eigenvalue gives an ascent direction.'],
        ['A point where the function is convex', 'Convexity needs both eigenvalues ≥ 0.'],
      ], 'Mixed signs mean the surface curves up one way and down another.', 'Saddle points'),
    ],
  },
  {
    id: 'or-u4-4-2',
    title: 'KKT Conditions',
    core: r`For $\min f(x)$ subject to $g_i(x)\le0$, the **Karush–Kuhn–Tucker (KKT) conditions** at a point $x^*$ with multipliers $\lambda_i$ are:
1. **Stationarity**: $\nabla f(x^*)+\sum_i\lambda_i\nabla g_i(x^*)=0$.
2. **Primal feasibility**: $g_i(x^*)\le0$.
3. **Dual feasibility**: $\lambda_i\ge0$.
4. **Complementary slackness**: $\lambda_ig_i(x^*)=0$.
For a convex problem (convex $f$ and $g_i$) satisfying a mild condition such as Slater’s (some strictly feasible point), the KKT conditions are necessary and sufficient for a global minimum.

**Example.** Minimise $(x-2)^2+(y-1)^2$ subject to $x+y\le2$. The unconstrained minimiser $(2,1)$ has $x+y=3$, infeasible, so the constraint is active. Stationarity gives $2(x-2)+\lambda=0$, $2(y-1)+\lambda=0$, so $x-2=y-1$; with $x+y=2$, $x^*=1.5$, $y^*=0.5$ and $\lambda=1$. The optimal value is $0.25+0.25=0.5$.

**Inactive constraints.** With $x+y\le4$ the point $(2,1)$ is feasible, $\lambda=0$ and the optimal value is 0.

**Multipliers as prices.** As in LP duality, $\lambda$ measures how fast the optimum improves when the constraint is relaxed: here the value with $x+y\le b$ is $(3-b)^2/2$ for $b<3$, whose derivative at $b=2$ is $-1=-\lambda$.

**One variable.** $\min x^2$ s.t. $x\ge1$ (that is $1-x\le0$): $2x-\lambda=0$ at $x=1$ gives $\lambda=2$.`,
    terms: [
      ['Lagrange multiplier', 'The weight λ of a constraint in the stationarity condition.'],
      ['KKT conditions', 'Stationarity, primal and dual feasibility, and complementary slackness.'],
      ['Active constraint', 'A constraint holding with equality at the point.'],
      ['Slater’s condition', 'A strictly feasible point exists; it makes KKT necessary for convex problems.'],
      ['Complementary slackness', 'λᵢgᵢ(x*) = 0: an inactive constraint has zero multiplier.'],
    ],
    math: [
      [r`\nabla f(x^*)+\sum_i\lambda_i\nabla g_i(x^*)=0,\quad\lambda_i\ge0,\quad\lambda_ig_i(x^*)=0`, 'The KKT conditions.'],
      [r`\frac{d\,p^*(b)}{db}=-\lambda^*`, 'Sensitivity of the optimal value to the constraint level.'],
    ],
    example: {
      title: 'Projection onto a half-plane',
      q: r`Find the closest point of $x+y\le2$ to $(2,1)$, with its multiplier.`,
      a: r`The constraint is active; stationarity forces $x-2=y-1$, so $(1.5,0.5)$ with $\lambda=1$, and squared distance 0.5.`,
    },
    pitfall: ['“A negative multiplier is fine for an inequality.”', 'For ∇f + λ∇g = 0 with g ≤ 0, λ must be ≥ 0; a negative value means the constraint should be dropped.'],
    extension: ['Lagrangian duality', 'Minimising f + Σλᵢgᵢ over x gives a dual function of λ whose maximum bounds the primal; for convex problems with Slater’s condition the bound is tight, generalising LP duality.'],
    checks: [
      { p: 'Minimise (x − 2)² + (y − 1)² subject to x + y ≤ 2. What is x*?', hint: 'The constraint is active and x − 2 = y − 1.', num: 1.5, tol: 0, why: 'x + y = 2 with x − y = 1 gives x = 1.5.' },
      { p: 'What is the multiplier λ?', hint: r`$2(x-2)+\lambda=0$.`, num: 1, tol: 0, why: '2(1.5 − 2) + λ = 0 gives λ = 1.' },
    ],
    qs: [
      nq('application', 'What is the optimal value of that problem?', 0.5, 0, r`$0.5^2+0.5^2=0.5$.`, 'Optimal value'),
      nq('application', 'With the constraint x + y ≤ 4 instead, what is the optimal value?', 0, 0, '(2, 1) is feasible, so the unconstrained minimum 0 is attained.', 'Inactive constraints'),
      nq('application', 'Minimise x² subject to x ≥ 1. What is the KKT multiplier?', 2, 0, r`$2x-\lambda=0$ at $x=1$.`, 'Multipliers'),
      mc('concept', 'What does complementary slackness say?', [
        ['A constraint that is not tight has multiplier zero', 'Correct.'],
        ['Every multiplier is positive', 'Inactive constraints have zero multipliers.'],
        ['The objective gradient is zero', 'Only without active constraints.'],
        ['All constraints are tight at the optimum', 'Some may be slack.'],
      ], 'λᵢ gᵢ(x*) = 0 for each i.', 'Complementary slackness'),
      mc('transfer', 'Relaxing a constraint from x + y ≤ 2 to x + y ≤ 2.1 in the example. About how much does the optimal value change?', [
        ['It falls by about λ × 0.1 = 0.1', 'Correct: the exact new value is 0.405.'],
        ['It rises by 0.1', 'Relaxing a constraint cannot make a minimum worse.'],
        ['It does not change', 'The constraint is active.'],
        ['It falls to 0', 'The unconstrained point needs x + y = 3.'],
      ], 'The multiplier is the price of the constraint.', 'Sensitivity'),
      mc('interpretation', 'A solver returns λ = 0 for a capacity constraint. What should an engineer conclude?', [
        ['The capacity is not limiting at the optimum', 'Correct.'],
        ['The capacity is fully used', 'Then λ would usually be positive.'],
        ['The solver failed', 'Zero multipliers are normal.'],
        ['The constraint is violated', 'Primal feasibility holds.'],
      ], 'A zero multiplier means relaxing the constraint would not help.', 'Reading multipliers'),
    ],
  },
];
