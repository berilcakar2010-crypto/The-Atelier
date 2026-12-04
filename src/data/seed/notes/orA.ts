import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Optimization & OR Units 1–2: modelling decisions and linear programming. */
export const orA: NoteSpec[] = [
  {
    id: 'or-u1-1-1',
    title: 'Decision Variables and Constraints',
    core: r`An optimisation model has three parts: **decision variables** (the quantities we choose), **constraints** (the limits they must respect) and an **objective** (what we want to make large or small).

**Choosing variables.** A variable should be something the decision-maker controls and that the question asks about: tonnes to ship, hours to schedule, whether to open a site. Write down its units: $x$ = tables made per week.

**Writing constraints.** Each scarce resource gives an inequality “use ≤ availability”. A workshop with 40 hours of carpentry, where a table takes 3 hours and a chair 1, needs
$$3x+y\le40.$$
Requirements give “≥” rows (at least 60 g of protein), and balances give equalities (what arrives at a warehouse equals what leaves). **Sign restrictions** $x,y\ge0$ say that we cannot make negative furniture.

**Linear constraints.** In a linear program every constraint has the form $a_1x_1+\dots+a_nx_n\ \{\le,=,\ge\}\ b$. Ratios can often be made linear: “at least 30 % of output is product A” is $x_A\ge0.3(x_A+x_B)$, that is $0.7x_A-0.3x_B\ge0$.

**Feasibility.** A point satisfying every constraint is **feasible**; together they form the **feasible region**. The **slack** of a “≤” constraint at a point is the unused amount: at $(3,4)$ the row $2x+y\le12$ has slack $12-10=2$. If no point satisfies all constraints the model is **infeasible**, which usually means a requirement was written the wrong way round or the data are inconsistent.`,
    terms: [
      ['Decision variable', 'A quantity the model chooses, with stated units.'],
      ['Constraint', 'An equation or inequality the variables must satisfy.'],
      ['Feasible region', 'The set of points satisfying every constraint.'],
      ['Slack', 'The unused amount of a “≤” constraint at a given point.'],
      ['Infeasible model', 'A model whose constraints no point satisfies at once.'],
    ],
    math: [
      [r`\sum_j a_{ij}x_j\le b_i,\qquad x_j\ge0`, 'A resource constraint and sign restrictions.'],
      [r`s_i=b_i-\sum_j a_{ij}x_j\ge0`, 'The slack of constraint i.'],
    ],
    example: {
      title: 'A furniture workshop',
      q: r`Tables ($x$) take 3 h of carpentry and chairs ($y$) 1 h; 40 h are available. If 10 tables are made, how many chairs can be made at most?`,
      a: r`The constraint $3x+y\le40$ with $x=10$ gives $y\le40-30=10$, so at most 10 chairs.`,
    },
    pitfall: ['“Every requirement is a ‘≤’ constraint.”', 'Requirements such as minimum nutrition or demand to be met are “≥”; writing them as “≤” makes the zero plan look optimal.'],
    extension: ['Logical constraints', 'Binary variables turn yes-or-no rules into linear rows: “if a site is closed it ships nothing” is x ≤ M·z with z ∈ {0, 1}.'],
    checks: [
      { p: 'Tables take 3 h and chairs 1 h of carpentry; 40 h are available. With 10 tables, how many chairs at most?', hint: r`Substitute $x=10$ into $3x+y\le40$.`, num: 10, tol: 0, why: '40 − 3 · 10 = 10.' },
      { p: 'Goods go from 3 factories to 4 shops, each factory–shop route with its own amount. How many decision variables are there?', hint: 'One variable per route.', num: 12, tol: 0, why: '3 × 4 = 12 routes.' },
    ],
    qs: [
      nq('application', 'Food A gives 10 g of protein per unit and food B 15 g; at least 60 g are needed. With 3 units of A, what is the least amount of B?', 2, 0, r`$10\cdot3+15y\ge60$ gives $y\ge2$.`, 'Requirement constraints'),
      nq('application', 'A transportation model has 3 warehouses and 5 stores, one supply row per warehouse and one demand row per store. How many supply and demand rows are there?', 8, 0, '3 + 5 = 8 rows.', 'Counting constraints'),
      nq('application', 'At the point (3, 4), what is the slack of the constraint 2x + y ≤ 12?', 2, 0, r`$12-(6+4)=2$.`, 'Slack'),
      mc('concept', 'What makes a quantity a good decision variable?', [
        ['The decision-maker controls it and the question asks about it', 'Correct.'],
        ['It is fixed by the data', 'Fixed quantities are parameters, not variables.'],
        ['It is always a whole number', 'Many variables, such as tonnes, are continuous.'],
        ['It appears in the objective only', 'Variables usually appear in constraints too.'],
      ], 'Variables are the choices; everything else is data.', 'Decision variables'),
      mc('transfer', 'How is “at least 30 % of total output x_A + x_B must be product A” written as a linear constraint?', [
        ['0.7x_A − 0.3x_B ≥ 0', 'Correct: x_A ≥ 0.3(x_A + x_B) rearranged.'],
        ['x_A / (x_A + x_B) ≥ 0.3', 'True but not linear.'],
        ['x_A ≥ 0.3', 'That bounds the amount, not the share.'],
        ['0.3x_A − 0.7x_B ≥ 0', 'The coefficients are swapped.'],
      ], 'Multiply out the ratio and collect terms.', 'Linearising ratios'),
      mc('interpretation', 'A solver reports that a production model is infeasible. What is the most useful first step?', [
        ['Check each requirement’s direction and the data against one another', 'Correct.'],
        ['Increase the objective coefficients', 'The objective does not affect feasibility.'],
        ['Delete the sign restrictions', 'Negative production would be meaningless.'],
        ['Report that the optimum is zero', 'An infeasible model has no optimum at all.'],
      ], 'Infeasibility comes from the constraints alone, usually a reversed inequality or inconsistent data.', 'Infeasibility'),
    ],
  },
  {
    id: 'or-u1-1-2',
    title: 'Objective Functions',
    core: r`The **objective function** scores each feasible plan. In a linear program it is linear:
$$\max\ z=c_1x_1+\dots+c_nx_n\quad\text{or}\quad\min\ z=c_1x_1+\dots+c_nx_n.$$

**Coefficients are marginal values.** $c_j$ is what one more unit of $x_j$ adds: a table selling for 120 that uses 40 of wood and 2 hours of labour at 15 per hour contributes $120-40-30=50$. Fixed costs that do not depend on the plan do not change which plan is best.

**Max and min.** Minimising $z$ is maximising $-z$: $\min f=-\max(-f)$, at the same point. At $(2,5)$, $3x-2y=-4$.

**Several goals.** Profit and emissions pull in different directions. A **weighted sum** $w\cdot\text{profit}-(1-w)\cdot\text{emissions}$ turns them into one objective; with profit 100, emissions 40 and $w=0.7$ the score is $70-12=58$. Changing $w$ traces out different compromises.

**What is not linear.** Products $xy$, powers $x^2$, ratios such as profit per hour, and $|x|$ or $\max(x,y)$ are not linear. Some can be **linearised**: minimising the largest of several deviations, $\min\max_i d_i$, becomes $\min t$ subject to $t\ge d_i$ for each $i$.

For the running example of this course, a firm makes $x$ units of one product and $y$ of another with profit $z=4x+3y$; the plan $(4,4)$ earns 28.`,
    terms: [
      ['Objective function', 'The quantity to maximise or minimise.'],
      ['Objective coefficient', 'The change in the objective per unit of a variable.'],
      ['Weighted sum', 'One objective formed from several by weights.'],
      ['Minimax objective', 'Minimising the largest of several quantities.'],
      ['Linearisation', 'Rewriting a nonlinear objective or constraint with extra linear rows.'],
    ],
    math: [
      [r`\min f(x)=-\max\,(-f(x))`, 'Turning a minimisation into a maximisation.'],
      [r`\min\max_i d_i=\min\{t: t\ge d_i\ \forall i\}`, 'Linearising a minimax objective.'],
    ],
    example: {
      title: 'Profit per table',
      q: r`A table sells for 120, uses 40 of wood and 2 hours of labour at 15 per hour. What is its objective coefficient?`,
      a: r`$120-40-2\cdot15=50$ per table.`,
    },
    pitfall: ['“Maximising profit per hour is the same as maximising profit.”', 'A ratio objective can favour a small, efficient plan over a larger, more profitable one, and it is not linear.'],
    extension: ['Goal programming', 'Instead of weights, targets are set for each goal and the weighted shortfalls are minimised.'],
    checks: [
      { p: 'A table sells for 120 and uses 40 of wood and 2 hours of labour at 15 per hour. What is its profit coefficient?', hint: 'Price minus the variable costs.', num: 50, tol: 0, why: '120 − 40 − 30 = 50.' },
      { p: 'What does the plan x = 4, y = 4 earn under z = 4x + 3y?', hint: 'Substitute.', num: 28, tol: 0, why: '16 + 12 = 28.' },
    ],
    qs: [
      nq('application', 'What is the value of the objective 3x − 2y at the point (2, 5)?', -4, 0, r`$6-10=-4$.`, 'Evaluating objectives'),
      nq('application', 'A plan has profit 100 and emissions 40. What is its score w · profit − (1 − w) · emissions with w = 0.7?', 58, 0, r`$70-0.3\cdot40=58$.`, 'Weighted sums'),
      nq('application', 'Deviations are |2 − 5| and |7 − 3|. What is the smallest t with t ≥ each deviation?', 4, 0, r`$\max(3,4)=4$.`, 'Minimax objectives'),
      mc('concept', 'Why is an objective containing the product xy not allowed in a linear program?', [
        ['A product of variables is not a linear function', 'Correct.'],
        ['Products are always negative', 'They need not be.'],
        ['The simplex method cannot multiply', 'The issue is the shape of the problem, not arithmetic.'],
        ['Products make the problem infeasible', 'Feasibility depends on the constraints.'],
      ], 'Linear programs allow only constant multiples of single variables.', 'Linearity'),
      mc('transfer', 'A company wants to minimise the largest delay among its five deliveries. How can that be written as a linear program?', [
        ['Minimise t subject to t ≥ delayᵢ for every delivery', 'Correct.'],
        ['Minimise the sum of the delays', 'That is a different objective.'],
        ['Maximise the smallest delay', 'That is the reverse goal.'],
        ['It cannot be linear', 'An extra variable makes it linear.'],
      ], 'An auxiliary variable bounds every term from above, and the solver pushes it down to the largest.', 'Minimax'),
      mc('interpretation', 'In z = 4x + 3y, what does the coefficient 4 tell the manager?', [
        ['Each extra unit of x adds 4 to the objective, other things fixed', 'Correct.'],
        ['x should be 4', 'Coefficients are not values of variables.'],
        ['x is limited to 4 units', 'Limits are constraints.'],
        ['x is four times as important as y', 'It is 4/3 times as valuable per unit.'],
      ], 'Objective coefficients are marginal contributions.', 'Objective coefficients'),
    ],
  },
  {
    id: 'or-u2-2-1',
    title: 'Geometry of LP',
    core: r`With two variables a linear program can be drawn. Take the running example
$$\max\ z=4x+3y\quad\text{s.t.}\quad x+y\le8,\ \ 2x+y\le12,\ \ y\le6,\ \ x,y\ge0.$$

**Feasible region.** Each constraint is a half-plane; their intersection is a convex **polygon** with **vertices** $(0,0)$, $(6,0)$, $(4,4)$, $(2,6)$ and $(0,6)$. Each vertex is where two boundary lines meet: $(4,4)$ solves $x+y=8$, $2x+y=12$.

**Iso-profit lines.** The points with $4x+3y=z$ form a line that slides outward as $z$ grows. The last feasible point it touches is optimal. Evaluating the vertices gives $0,24,28,26,18$, so the optimum is $(4,4)$ with $z=28$.

**Fundamental theorem.** If a linear program has an optimal solution, some vertex is optimal. So a search over vertices suffices; the simplex method does this cleverly.

**Special cases.**
- **Alternative optima**: if the objective is parallel to an edge, every point of that edge is optimal. With $z=6x+3y$, the vertices $(4,4)$ and $(6,0)$ both give 36.
- **Unbounded**: if the region extends forever in an improving direction, $z$ can grow without limit.
- **Infeasible**: the half-planes have no common point.

**Counting basic solutions.** The five boundary lines $x=0$, $y=0$, $x+y=8$, $2x+y=12$, $y=6$ give $\binom52=10$ pairs; $y=0$ and $y=6$ are parallel, so 9 pairs meet in a point. Only the 5 vertices are feasible.`,
    terms: [
      ['Feasible region', 'The polygon (polyhedron) of points satisfying all constraints.'],
      ['Vertex (extreme point)', 'A feasible point where enough constraints are tight to fix it.'],
      ['Iso-profit line', 'The set of points with the same objective value.'],
      ['Alternative optima', 'Several optimal points, when the objective is parallel to an edge.'],
      ['Unbounded program', 'One whose objective can be improved without limit.'],
    ],
    math: [
      [r`\{x:Ax\le b,\ x\ge0\}`, 'The feasible region is a convex polyhedron.'],
      [r`z^*=\max_{v\in\text{vertices}}c^{\mathsf T}v`, 'An optimum is attained at a vertex when one exists.'],
    ],
    example: {
      title: 'A different objective',
      q: r`On the same region, maximise $2x+3y$.`,
      a: r`At the vertices: $0,12,20,22,18$. The optimum is $(2,6)$ with value 22.`,
    },
    pitfall: ['“The optimum is where all constraints are tight.”', 'In two variables only two constraints meet at a vertex; at (4, 4) the row y ≤ 6 still has slack 2.'],
    extension: ['Higher dimensions', 'With n variables a vertex is where n linearly independent constraints are tight; the number of vertices can grow exponentially with n.'],
    checks: [
      { p: 'How many vertices does the feasible region of the running example have?', hint: 'List the corners of the polygon.', num: 5, tol: 0, why: '(0, 0), (6, 0), (4, 4), (2, 6), (0, 6).' },
      { p: 'What is the optimal value of max 4x + 3y on that region?', hint: 'Evaluate z at each vertex.', num: 28, tol: 0, why: 'At (4, 4): 16 + 12 = 28.' },
    ],
    qs: [
      nq('application', 'Where do the lines x + y = 8 and y = 6 meet? Give the x-coordinate.', 2, 0, r`$x=8-6=2$.`, 'Vertices'),
      nq('application', 'What is the optimal value of max 2x + 3y on the running example’s region?', 22, 0, 'At (2, 6): 4 + 18 = 22.', 'Graphical solution'),
      nq('application', 'Of the 10 pairs of the five boundary lines x = 0, y = 0, x + y = 8, 2x + y = 12, y = 6, how many meet in a single point?', 9, 0, 'Only y = 0 and y = 6 are parallel.', 'Basic solutions'),
      mc('concept', 'Why does it suffice to check the vertices of the feasible region?', [
        ['If an optimum exists, some vertex is optimal', 'Correct: the fundamental theorem of linear programming.'],
        ['Interior points are infeasible', 'They are feasible.'],
        ['The objective is zero inside', 'It is not.'],
        ['Vertices have the most slack', 'They have the least.'],
      ], 'A linear objective on a polygon is maximised at a corner.', 'Fundamental theorem'),
      mc('transfer', 'With z = 6x + 3y on the running example, what happens?', [
        ['Every point of the edge from (4, 4) to (6, 0) is optimal, with z = 36', 'Correct: the objective is parallel to 2x + y = 12.'],
        ['Only (6, 0) is optimal', '(4, 4) also gives 36.'],
        ['The problem is unbounded', 'The region is bounded.'],
        ['The optimum moves to (2, 6)', 'There z = 30.'],
      ], 'An objective parallel to a binding edge gives alternative optima.', 'Alternative optima'),
      mc('interpretation', 'A solver says “unbounded” for a profit model. What does that most likely mean?', [
        ['A resource limit is missing, so profit can grow forever', 'Correct.'],
        ['No plan is feasible', 'That is “infeasible”.'],
        ['The optimum is very large but finite', 'Unbounded means no finite optimum.'],
        ['The model has alternative optima', 'That is a different case.'],
      ], 'Real profits are bounded, so an unbounded model is missing a constraint.', 'Unboundedness'),
    ],
  },
  {
    id: 'or-u2-2-2',
    title: 'Simplex Method',
    core: r`The **simplex method** walks from vertex to vertex, improving the objective each time.

**Standard form.** Add a **slack** variable to each “≤” row: $x+y+s_1=8$, $2x+y+s_2=12$, $y+s_3=6$, all variables $\ge0$. With $m=3$ rows, a **basic solution** sets $n=2$ variables to zero and solves for the $m=3$ **basic** ones. Starting basis: $s_1=8$, $s_2=12$, $s_3=6$ at the origin, $z=0$.

**Iteration.**
1. *Entering variable*: write $z$ in terms of the nonbasic variables; pick one with a positive coefficient (largest: $x$, coefficient 4).
2. *Ratio test*: raise $x$ until a basic variable hits zero. $s_1=8-x$ allows 8, $s_2=12-2x$ allows 6, $s_3$ does not involve $x$. The **minimum ratio** 6 picks $s_2$ to leave.
3. *Pivot*: solve the leaving row for $x$: $x=6-\tfrac12y-\tfrac12s_2$, and substitute. Now $z=24+y-2s_2$ at the vertex $(6,0)$.

**Second pivot.** $y$ has coefficient $+1$, so it enters. The rows become $s_1=2-\tfrac12y+\tfrac12s_2$ (ratio 4), $x=6-\tfrac12y-\dots$ (ratio 12), $s_3=6-y$ (ratio 6). The minimum ratio 4 makes $s_1$ leave: $y=4$, $x=4$ and
$$z=28-2s_1-s_2.$$
All coefficients are now $\le0$, so no move improves $z$: **optimal** after 2 pivots.

**Reading the tableau.** A column with a positive objective coefficient but no limiting row means **unbounded**; a zero coefficient on a nonbasic variable at the optimum signals **alternative optima**; a basic variable at 0 is **degenerate**, and Bland’s rule prevents cycling.`,
    terms: [
      ['Slack variable', 'A nonnegative variable turning a “≤” row into an equation.'],
      ['Basic solution', 'Nonbasic variables at zero, basic ones solved from the rows.'],
      ['Entering variable', 'A nonbasic variable whose increase improves the objective.'],
      ['Ratio test', 'The rule choosing the leaving variable so that feasibility is kept.'],
      ['Degeneracy', 'A basic variable equal to zero; pivots may then not move.'],
    ],
    math: [
      [r`\theta=\min\Big\{\tfrac{b_i}{a_{ik}}:a_{ik}>0\Big\}`, 'The minimum-ratio test for entering column k.'],
      [r`z=z_0+\sum_{j\in N}\bar c_jx_j`, 'The objective in terms of the nonbasic variables; optimal when every reduced cost is ≤ 0 (maximising).'],
    ],
    example: {
      title: 'The first pivot',
      q: r`From the origin, $x$ enters. Which variable leaves, and what is $z$ afterwards?`,
      a: r`Ratios $8/1=8$ and $12/2=6$; the minimum 6 makes $s_2$ leave. Then $x=6$, $y=0$ and $z=24$.`,
    },
    pitfall: ['“The leaving variable is the one with the largest ratio.”', 'The largest ratio would push the other basic variables negative; the minimum keeps every one ≥ 0.'],
    extension: ['Interior-point methods', 'Instead of walking along edges, they cut through the inside of the region and run in polynomial time; the simplex method can take exponentially many pivots on special examples but is fast in practice.'],
    checks: [
      { p: 'From the origin, x enters. What is the minimum ratio?', hint: 'Divide each right-hand side by the coefficient of x in rows where it is positive.', num: 6, tol: 0, why: 'min(8/1, 12/2) = 6.' },
      { p: 'What is z after the first pivot?', hint: 'The new vertex is (6, 0).', num: 24, tol: 0, why: '4 · 6 = 24.' },
    ],
    qs: [
      nq('application', 'In standard form with 3 constraint rows and 2 original variables, how many variables are basic in each basic solution?', 3, 0, 'One per row.', 'Bases'),
      nq('application', 'In the second pivot y enters. What is the minimum ratio?', 4, 0, r`Rows give $2/\tfrac12=4$, $6/\tfrac12=12$ and $6/1=6$.`, 'Ratio test'),
      nq('application', 'How many pivots does the simplex method take from the origin to the optimum of the running example, entering the variable with the largest coefficient?', 2, 0, 'Origin → (6, 0) → (4, 4).', 'Pivoting'),
      mc('concept', 'Why does the ratio test take the minimum ratio?', [
        ['It is the largest step that keeps every basic variable nonnegative', 'Correct.'],
        ['It gives the largest improvement in z', 'Not necessarily; it keeps feasibility.'],
        ['It avoids degeneracy', 'Ties in the ratio test cause degeneracy.'],
        ['It makes the entering variable leave', 'The entering variable becomes basic.'],
      ], 'Going further would make some basic variable negative.', 'Ratio test'),
      mc('transfer', 'An entering column has no positive entries in any row. What does the simplex method conclude?', [
        ['The problem is unbounded', 'Correct: the entering variable can grow forever.'],
        ['The current vertex is optimal', 'An improving direction exists.'],
        ['The problem is infeasible', 'The current point is feasible.'],
        ['The variable must leave', 'It is entering.'],
      ], 'No row limits the increase, so z grows without bound.', 'Unboundedness'),
      mc('interpretation', 'The final row reads z = 28 − 2s₁ − s₂. What does it say?', [
        ['The vertex is optimal, and using one less unit of resource 1 would cost 2', 'Correct.'],
        ['z can still rise by increasing s₁', 'Increasing s₁ lowers z.'],
        ['Resource 3 is scarce', 's₃ is basic with slack 2, so resource 3 is not binding.'],
        ['The optimum is 30', 'It is 28.'],
      ], 'Nonpositive coefficients mean optimality; they are minus the shadow prices.', 'Optimality'),
    ],
  },
  {
    id: 'or-u2-2-3',
    title: 'Duality',
    core: r`Every linear program has a **dual**. For the running example (the **primal**)
$$\max\ 4x+3y\quad\text{s.t.}\quad x+y\le8,\ 2x+y\le12,\ y\le6,\ x,y\ge0,$$
the dual has one variable per constraint:
$$\min\ 8u_1+12u_2+6u_3\quad\text{s.t.}\quad u_1+2u_2\ge4,\ \ u_1+u_2+u_3\ge3,\ \ u\ge0.$$
Rows and columns swap roles: primal right-hand sides become dual costs, and primal costs become dual right-hand sides.

**Weak duality.** For any primal-feasible $x$ and dual-feasible $u$, $c^{\mathsf T}x\le b^{\mathsf T}u$. So $u=(4,0,0)$, with value 32, proves no plan earns more than 32; $u=(0,2,1)$ proves at most 30.

**Strong duality.** If the primal has an optimum, so does the dual, with the same value. Here $u^*=(2,1,0)$ gives $16+12=28$, matching $z^*=28$.

**Complementary slackness.** At optimal $x^*$ and $u^*$: if a primal constraint has slack, its dual variable is 0; if a dual variable is positive, its constraint is tight. The row $y\le6$ has slack $2$ at $(4,4)$, so $u_3^*=0$.

**Economics.** $u_i^*$ is the **shadow price** of resource $i$: the rise in the optimum per extra unit. One more unit of resource 1 is worth 2.

**Rules.** A “≤” row in a maximisation gives $u_i\ge0$; an equality gives a free $u_i$. If the primal is unbounded the dual is infeasible.`,
    terms: [
      ['Dual program', 'The linear program whose variables price the primal constraints.'],
      ['Weak duality', 'Any dual-feasible value bounds the primal optimum.'],
      ['Strong duality', 'Optimal primal and dual values are equal.'],
      ['Complementary slackness', 'Slack in a constraint forces its dual price to zero, and vice versa.'],
      ['Shadow price', 'The optimal dual value of a constraint: the marginal worth of its resource.'],
    ],
    math: [
      [r`\max\{c^{\mathsf T}x:Ax\le b,x\ge0\}=\min\{b^{\mathsf T}u:A^{\mathsf T}u\ge c,u\ge0\}`, 'Primal–dual pair and strong duality.'],
      [r`u_i^*\,(b_i-a_i^{\mathsf T}x^*)=0`, 'Complementary slackness.'],
    ],
    example: {
      title: 'A certificate',
      q: r`Show that $u=(0,2,1)$ is dual-feasible and find the bound it gives.`,
      a: r`$0+2\cdot2=4\ge4$ and $0+2+1=3\ge3$, so it is feasible, and $8\cdot0+12\cdot2+6\cdot1=30\ge z^*$.`,
    },
    pitfall: ['“The dual optimum is always larger than the primal.”', 'Any feasible dual value is at least the primal optimum, but at the optimum they are equal.'],
    extension: ['Dual simplex', 'When a change makes the current basis primal-infeasible but keeps it dual-feasible, the dual simplex method re-optimises quickly, which is how branch and bound solves its subproblems.'],
    checks: [
      { p: 'What is the dual objective 8u₁ + 12u₂ + 6u₃ at u = (2, 1, 0)?', hint: 'Substitute.', num: 28, tol: 0, why: '16 + 12 + 0 = 28, equal to the primal optimum.' },
      { p: 'u = (4, 0, 0) is dual-feasible. What upper bound on the primal does it give?', hint: 'Evaluate 8u₁ + 12u₂ + 6u₃.', num: 32, tol: 0, why: '8 · 4 = 32.' },
    ],
    qs: [
      nq('application', 'What is the dual objective value at the dual-feasible point u = (0, 2, 1)?', 30, 0, r`$24+6=30$.`, 'Weak duality'),
      nq('application', 'At the primal optimum (4, 4), what is the slack of y ≤ 6, which forces u₃* = 0?', 2, 0, '6 − 4 = 2.', 'Complementary slackness'),
      nq('application', 'The primal plan (6, 0) earns 24 and the dual point (4, 0, 0) gives 32. How wide is the gap they leave for the optimum?', 8, 0, '32 − 24 = 8.', 'Duality gap'),
      mc('concept', 'What does weak duality guarantee?', [
        ['Every dual-feasible value is an upper bound on every primal-feasible value of a maximisation', 'Correct.'],
        ['The primal and dual optima are always equal', 'That is strong duality, which needs an optimum to exist.'],
        ['The dual is easier to solve', 'Not necessarily.'],
        ['Every dual variable is positive', 'Many can be zero.'],
      ], 'cᵀx ≤ (Aᵀu)ᵀx = uᵀAx ≤ uᵀb.', 'Weak duality'),
      mc('transfer', 'A primal maximisation turns out to be unbounded. What can be said of its dual?', [
        ['It is infeasible', 'Correct: any dual point would bound the primal.'],
        ['It is unbounded too', 'Then neither would have finite bounds; weak duality rules out a feasible dual.'],
        ['It has optimum zero', 'It has no feasible point.'],
        ['Nothing', 'Weak duality settles it.'],
      ], 'A feasible dual point would cap the primal objective.', 'Duality theorems'),
      mc('interpretation', 'The shadow price of resource 1 is 2. What should a manager conclude?', [
        ['An extra unit of resource 1 would raise the optimum by 2, within its allowable range', 'Correct.'],
        ['Resource 1 costs 2 per unit', 'A shadow price is a value, not a purchase price.'],
        ['Two units of resource 1 are unused', 'A positive price means it is fully used.'],
        ['The optimum would fall by 2', 'It rises.'],
      ], 'Buy more of the resource only if it costs less than its shadow price.', 'Shadow prices'),
    ],
  },
  {
    id: 'or-u2-2-4',
    title: 'Sensitivity Analysis',
    core: r`Data are never exact, so we ask how far they can move before the answer changes. At the optimum $(4,4)$ of the running example, constraints 1 ($x+y\le8$) and 2 ($2x+y\le12$) are binding, with shadow prices $u_1^*=2$ and $u_2^*=1$.

**Right-hand-side ranging.** Changing $b_1$ moves the vertex along $2x+y=12$: $x=12-b_1$, $y=2b_1-12$. The same basis stays optimal while $x\ge0$, $y\ge0$ and $y\le6$, that is $6\le b_1\le9$. Within that **allowable range** $z^*=28+2(b_1-8)$; at $b_1=9$, $z^*=30$ at $(3,6)$. Beyond 9 the row $y\le6$ binds and extra resource 1 is worth nothing. For $b_2$: $x=b_2-8$, $y=16-b_2$, giving $10\le b_2\le16$ with price 1; at $b_2=14$, $z^*=30$ at $(6,2)$.

**Objective ranging.** With $c_y=3$ fixed, $(4,4)$ stays optimal while the slope of the objective lies between those of the two binding rows: $1\le c_x/3\le2$, so $3\le c_x\le6$. Inside that range the plan does not change, only its value.

**Reduced costs.** A nonbasic variable’s reduced cost says how much its objective coefficient must improve before it is worth using.

**The 100 % rule.** Several simultaneous changes are safe if the fractions of their allowable ranges used add up to at most 1.`,
    terms: [
      ['Sensitivity analysis', 'Studying how the optimum responds to changes in the data.'],
      ['Allowable range', 'The interval of a coefficient over which the optimal basis does not change.'],
      ['Shadow price', 'The rate of change of the optimum with a right-hand side, inside its range.'],
      ['Reduced cost', 'The change in the objective per unit of a nonbasic variable.'],
      ['100 % rule', 'Simultaneous changes are safe if their range fractions sum to at most 1.'],
    ],
    math: [
      [r`z^*(b_1)=28+2(b_1-8),\quad 6\le b_1\le9`, 'The optimum is linear in b₁ inside its range.'],
      [r`a_2/a_1\le c_x/c_y\le a_2'/a_1'`, 'The objective slope must stay between the binding rows’ slopes.'],
    ],
    example: {
      title: 'More of resource 1',
      q: r`Resource 1 rises from 8 to 9. What is the new optimum?`,
      a: r`9 is inside $[6,9]$, so $z^*=28+2\cdot1=30$, at $x=12-9=3$, $y=2\cdot9-12=6$: indeed $4\cdot3+3\cdot6=30$.`,
    },
    pitfall: ['“A shadow price holds for any change.”', 'It holds only inside the allowable range; beyond b₁ = 9 the value of resource 1 drops to 0.'],
    extension: ['Parametric programming', 'Tracing the optimum as a coefficient sweeps a whole interval gives a piecewise-linear, concave value function for right-hand sides of a maximisation.'],
    checks: [
      { p: 'Resource 1 rises from 8 to 9. What is the new optimal value?', hint: 'Use the shadow price 2; 9 is in the allowable range.', num: 30, tol: 0, why: '28 + 2 = 30, at (3, 6).' },
      { p: 'With c_y = 3, up to what value can c_x rise before (4, 4) stops being optimal?', hint: r`The objective slope $c_x/3$ must not exceed that of $2x+y\le12$.`, num: 6, tol: 0, why: 'c_x/3 ≤ 2 gives c_x ≤ 6.' },
    ],
    qs: [
      nq('application', 'What is the shadow price of constraint 2, 2x + y ≤ 12, at the optimum?', 1, 0, r`From $z=28-2s_1-s_2$, $u_2^*=1$.`, 'Shadow prices'),
      nq('application', 'What is the lower end of the allowable range of b₁ (the right-hand side of x + y ≤ 8)?', 6, 0, r`$y=2b_1-12\ge0$ gives $b_1\ge6$.`, 'Right-hand-side ranging'),
      nq('application', 'Resource 2 rises from 12 to 14, inside its range [10, 16]. What is the new optimum?', 30, 0, r`$28+1\cdot2=30$, at $(6,2)$.`, 'Using shadow prices'),
      mc('concept', 'What does the allowable range of a right-hand side tell you?', [
        ['How far it can move with the same binding constraints, so the shadow price stays valid', 'Correct.'],
        ['The values for which the problem is feasible', 'Feasibility can continue beyond the range.'],
        ['The range of the optimal value', 'It is a range of the data.'],
        ['How much of the resource is unused', 'That is slack.'],
      ], 'Inside the range the optimum changes linearly at the shadow price.', 'Allowable ranges'),
      mc('transfer', 'Resource 1 is raised from 8 to 11, beyond its allowable range [6, 9]. What happens?', [
        ['The optimum rises to 30 at b₁ = 9 and then stays at 30, because y ≤ 6 binds', 'Correct.'],
        ['The optimum becomes 28 + 2 · 3 = 34', 'The shadow price is not valid beyond the range.'],
        ['The problem becomes infeasible', 'Raising a “≤” limit keeps the old plan feasible.'],
        ['The optimum falls', 'More resource cannot hurt a maximisation.'],
      ], 'Past the range a different basis is optimal and resource 1 becomes slack.', 'Leaving the range'),
      mc('interpretation', 'Market research says c_x may be 5 instead of 4. What should the manager conclude?', [
        ['Keep the plan (4, 4); the profit rises to 32', 'Correct: 5 is inside [3, 6].'],
        ['Re-solve: the plan must change', 'Inside the range it does not.'],
        ['Make only x', 'That would need c_x > 6.'],
        ['The shadow prices are unchanged', 'Changing c changes the dual values: here u becomes (1, 2, 0).'],
      ], 'Objective ranging says which estimates matter for the decision.', 'Objective ranging'),
    ],
  },
];
