import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Multivariable Calculus Units 5–6: optimisation and multiple integrals. */
export const mvC: NoteSpec[] = [
  /* ---------------- Unit 5: Optimisation ---------------- */
  {
    id: 'mvc-u5-5-1',
    title: 'Critical Points and Local Extrema',
    core: r`$f$ has a **local maximum** at $\mathbf a$ if $f(\mathbf a)\ge f(\mathbf x)$ for all $\mathbf x$ near $\mathbf a$ (similarly for a local minimum).

**Fermat’s theorem in several variables.** If $f$ is differentiable and has a local extremum at an interior point $\mathbf a$, then $\nabla f(\mathbf a)=\mathbf 0$. So the candidates are the **critical points**, where $\nabla f=\mathbf 0$ or $\nabla f$ does not exist.

The converse fails: a critical point may be a **saddle**. The procedure is:
1. Solve the system $f_x=0$, $f_y=0$ (often non-linear: look for factorisations and substitutions).
2. Classify each solution with the second-derivative test (Topic 4.4), or by looking at the function directly when $D=0$.

**Least squares** is an important example. Fitting $y=mx+b$ to data $(x_i,y_i)$ means minimising $S(m,b)=\sum(y_i-mx_i-b)^2$. Setting $S_m=S_b=0$ gives the **normal equations**:
$$m\textstyle\sum x_i^2+b\sum x_i=\sum x_iy_i,\qquad m\sum x_i+nb=\sum y_i.$$`,
    terms: [
      ['Local extremum', 'A value that is largest (or smallest) compared with nearby values.'],
      ['Critical point', r`A point where $\nabla f=\mathbf 0$ or $\nabla f$ is undefined.`],
      ['Normal equations', 'The linear system obtained by setting the partials of the squared error to zero.'],
    ],
    math: [[r`\nabla f(\mathbf a)=\mathbf 0`, 'Necessary (not sufficient) for an interior extremum of a differentiable function.']],
    example: {
      title: 'A line of best fit from calculus',
      q: r`Fit $y=mx+b$ to $(0,1)$, $(1,3)$, $(2,4)$ by least squares.`,
      a: r`$\sum x=3$, $\sum x^2=5$, $\sum y=8$, $\sum xy=11$. The normal equations are $5m+3b=11$ and $3m+3b=8$. Subtracting gives $2m=3$, so $m=1.5$ and $b=7/6\approx1.167$. $S$ is a convex quadratic, so this critical point is the global minimum.`,
    },
    pitfall: [r`Every point where $\nabla f=\mathbf 0$ is a maximum or a minimum.`, r`Saddles also have $\nabla f=\mathbf 0$. For example $f=x^2-y^2$ at the origin.`],
    extension: ['Convexity guarantees', r`If the Hessian is positive semidefinite everywhere, $f$ is **convex** and every critical point is a global minimum. This is why least squares, logistic regression and many other models have a single, reliable best fit.`],
    checks: [
      { p: r`$f=x^2+y^2-6x+4y$. What is the $x$-coordinate of the critical point?`, hint: r`$f_x=2x-6$.`, num: 3, tol: 0, why: r`$x=3$, $y=-2$.` },
      { p: r`What is the minimum value of that $f$?`, hint: r`Evaluate at $(3,-2)$.`, num: -13, tol: 0, why: r`$9+4-18-8=-13$.` },
    ],
    qs: [
      nq('application', r`Least-squares slope $m$ for the points $(0,1)$, $(1,3)$, $(2,4)$?`, 1.5, 0.001, r`From $5m+3b=11$, $3m+3b=8$: $m=1.5$.`, 'Least squares'),
      nq('application', r`How many critical points does $f=x^3-3x+y^2$ have?`, 2, 0, r`$f_x=3x^2-3=0$ gives $x=\pm1$; $f_y=2y=0$. So $(1,0)$ and $(-1,0)$.`, 'Solving for critical points'),
      mc('concept', r`For $f=x^3-3x+y^2$, which critical point is a saddle?`, [
        [r`$(-1,0)$`, r`Correct: $f_{xx}=6x=-6$, $f_{yy}=2$, so $D=-12<0$.`],
        [r`$(1,0)$`, r`There $D=12>0$ and $f_{xx}>0$: a minimum.`],
        ['Both', 'Only one has D < 0.'],
        ['Neither', 'One has D < 0.'],
      ], 'Classify each point with D.', 'Classification', 2),
      nq('transfer', r`An open-top box must hold 32 m³. Minimise the material $S=xy+2xz+2yz$. What is the minimum $S$ in m²?`, 48, 0, r`With $z=32/(xy)$, $S=xy+64/y+64/x$. $S_x=y-64/x^2=0$ and $S_y=x-64/y^2=0$ give $x=y=4$, $z=2$, $S=16+16+16=48$.`, 'Optimisation in design'),
      mc('concept', 'Fermat’s theorem says that at an interior local extremum of a differentiable function…', [
        ['the gradient is zero', 'Correct.'],
        ['the Hessian is zero', 'Not required.'],
        ['the function is zero', 'Values are unrestricted.'],
        ['D > 0', 'That is a sufficient test, not Fermat.'],
      ], 'Necessary condition.', 'Fermat’s theorem', 1),
      mc('interpretation', 'A numerical optimiser stops at a point where the gradient is (almost) zero and reports “converged”. What should you check before trusting it as a minimum?', [
        ['The Hessian there: a saddle or maximum also has zero gradient', 'Correct.'],
        ['Nothing: zero gradient means minimum', 'Saddles exist.'],
        ['Only the step size', 'Step size does not classify the point.'],
        ['That the function value is negative', 'Minima can have any value.'],
      ], 'Zero gradient is necessary, not sufficient.', 'Interpreting optimiser output'),
    ],
  },
  {
    id: 'mvc-u5-5-2',
    title: 'Absolute Extrema on Closed Regions',
    core: r`**Extreme value theorem.** A continuous function on a **closed and bounded** set $D\subset\mathbb R^2$ attains an absolute maximum and an absolute minimum.

They occur either at critical points inside $D$ or on the boundary. The **closed-interval method** in two variables:
1. Find the values of $f$ at the critical points in the interior of $D$.
2. Find the extreme values of $f$ on the boundary. Parametrise each edge and use one-variable calculus (or Lagrange multipliers, Topic 5.3). Include corners.
3. The largest value from steps 1–2 is the absolute maximum; the smallest is the absolute minimum.

Both hypotheses matter. On the open disk $x^2+y^2<1$, $f=x$ has no maximum; on the unbounded plane, $f=x$ has none either.`,
    terms: [
      ['Closed set', 'A set containing all its boundary points.'],
      ['Bounded set', 'A set contained in some disk.'],
      ['Absolute (global) extremum', r`The largest or smallest value of $f$ on the whole of $D$.`],
    ],
    math: [[r`\max_D f=\max\{\,f(\text{interior critical points}),\ \max_{\partial D}f\,\}`, 'Compare all candidates.']],
    example: {
      title: 'Extremes on a square',
      q: r`Find the absolute extremes of $f=x^2+y^2-2x-4y$ on the square $0\le x\le3$, $0\le y\le3$.`,
      a: r`Interior: $f_x=2x-2=0$, $f_y=2y-4=0$ at $(1,2)$, with $f=-5$.

Edges:
- $y=0$: $x^2-2x$ on $[0,3]$ has range $[-1,3]$.
- $x=3$: $3+y^2-4y$ has range $[-1,3]$.
- $y=3$: $x^2-2x-3$ has range $[-4,0]$.
- $x=0$: $y^2-4y$ has range $[-4,0]$.

So the absolute minimum is $-5$ at $(1,2)$ and the absolute maximum is $3$ at $(3,0)$.`,
    },
    pitfall: ['Only the interior critical points need checking.', 'The extremes are often on the boundary. In the example, the maximum 3 sits at a corner where the gradient is not zero.'],
    extension: ['Linear programming', r`If $f$ is linear and $D$ is a polygon, there are no interior critical points and the extremes occur at **vertices**. The simplex method (Dantzig, 1947) walks from vertex to vertex; it schedules airlines and refineries to this day.`],
    checks: [
      { p: r`Maximum of $f=x+y$ on the unit disk $x^2+y^2\le1$?`, hint: r`On the circle, $x=\cos t$, $y=\sin t$.`, num: 1.414, tol: 0.01, why: r`$\cos t+\sin t$ has maximum $\sqrt2$ at $t=\pi/4$.` },
      { p: r`Maximum of $f=xy$ on $[0,1]\times[0,1]$?`, hint: 'Check the corners.', num: 1, tol: 0, why: r`At $(1,1)$.` },
    ],
    qs: [
      nq('application', r`What is the absolute maximum of $f=x^2+y^2-2x-4y$ on $[0,3]\times[0,3]$?`, 3, 0, r`At the corner $(3,0)$.`, 'Absolute maximum'),
      nq('application', r`What is the absolute minimum of $f=x^2+y^2$ on the square $[1,2]\times[1,2]$?`, 2, 0, r`No interior critical point; $f$ grows away from the origin, so the minimum is at the corner $(1,1)$: $2$.`, 'Boundary minimum'),
      mc('concept', r`Why does $f=x$ have no maximum on the open disk $x^2+y^2<1$?`, [
        ['The disk is not closed: values approach 1 but never reach it', 'Correct.'],
        ['f is not continuous', 'It is.'],
        ['The disk is unbounded', 'It is bounded.'],
        ['Linear functions never have maxima', 'They do on closed bounded sets.'],
      ], 'Both closed and bounded are needed.', 'Extreme value theorem', 2),
      nq('transfer', r`A metal disk $x^2+y^2\le1$ has temperature $T=x^2+2y^2-x$. What is the highest temperature on the disk?`, 2.25, 0.001, r`Interior critical point $(1/2,0)$ gives $-1/4$. On the circle, $T=2-x^2-x$, maximal at $x=-1/2$: $2-\tfrac14+\tfrac12=2.25$.`, 'Temperature on a plate'),
      mc('concept', 'On a closed triangle, where must you look for the extremes of a differentiable f?', [
        ['Interior critical points, the three edges, and the three vertices', 'Correct.'],
        ['Only the vertices', 'Not unless f is linear.'],
        ['Only interior critical points', 'The boundary can hold the extremes.'],
        ['Only the edges', 'Interior points can win.'],
      ], 'Interior + boundary + corners.', 'Candidate list'),
      mc('interpretation', 'A company’s profit on a feasible region is highest at a corner of the region, where the gradient is not zero. Is that a contradiction?', [
        ['No: the gradient points out of the region there, so moving further is not allowed', 'Correct.'],
        ['Yes: a maximum needs a zero gradient', 'Only at interior points.'],
        ['Yes: corners cannot be maxima', 'They often are.'],
        ['No, because profit functions have no gradient', 'They do.'],
      ], 'Boundary maxima need not be critical points.', 'Constraints and gradients'),
    ],
  },
  {
    id: 'mvc-u5-5-3',
    title: 'Lagrange Multipliers',
    core: r`To find the extremes of $f(x,y)$ **subject to a constraint** $g(x,y)=k$, look for points where
$$\nabla f=\lambda\,\nabla g,\qquad g(x,y)=k,$$
for some number $\lambda$, the **Lagrange multiplier**.

**Why.** Walk along the constraint curve. At an extreme of $f$ the walk is momentarily level for $f$, so the level curve of $f$ is **tangent** to the constraint curve. Tangent level curves have parallel normals, and the normals are the gradients.

Method:
1. Solve the system $f_x=\lambda g_x$, $f_y=\lambda g_y$, $g=k$ (three equations, three unknowns).
2. Evaluate $f$ at each solution. If the constraint curve is closed and bounded, the largest value is the maximum and the smallest is the minimum.

The multiplier has a meaning: if $M(k)$ is the optimal value, then $\lambda=dM/dk$. In economics $\lambda$ is the **shadow price** of the constraint.

With two constraints, $\nabla f=\lambda\nabla g+\mu\nabla h$.`,
    terms: [
      ['Constraint', r`An equation $g=k$ that the variables must satisfy.`],
      ['Lagrange multiplier', r`$\lambda$ with $\nabla f=\lambda\nabla g$ at a constrained extremum; equals $dM/dk$.`],
      ['Shadow price', 'The rate at which the best achievable value improves as the constraint is relaxed.'],
    ],
    math: [[r`\nabla f=\lambda\nabla g,\quad g=k`, 'Tangency of level curves.']],
    example: {
      title: 'A linear function on a circle',
      q: r`Find the extremes of $f=x+2y$ on the circle $x^2+y^2=5$.`,
      a: r`$\langle1,2\rangle=\lambda\langle2x,2y\rangle$ gives $x=\tfrac1{2\lambda}$, $y=\tfrac1\lambda$, so $y=2x$. Then $5x^2=5$, $x=\pm1$. The maximum is $f(1,2)=5$ and the minimum is $f(-1,-2)=-5$.`,
    },
    pitfall: [r`$\nabla f=\mathbf 0$ at a constrained maximum.`, r`At a constrained extremum $\nabla f$ is usually not zero; it is perpendicular to the constraint curve, parallel to $\nabla g$.`],
    extension: ['Entropy and the Boltzmann distribution', r`Maximising entropy $-\sum p_i\ln p_i$ subject to $\sum p_i=1$ and fixed average energy gives, via two Lagrange multipliers, $p_i\propto e^{-\beta E_i}$. The multiplier $\beta$ turns out to be $1/(k_BT)$: temperature is a Lagrange multiplier.`],
    checks: [
      { p: r`Maximise $xy$ subject to $x+y=10$.`, hint: r`$y=\lambda$, $x=\lambda$.`, num: 25, tol: 0, why: r`$x=y=5$, $xy=25$.` },
      { p: r`What is $\lambda$ at that maximum?`, hint: r`$\lambda=y$.`, num: 5, tol: 0, why: r`Check: $M(k)=k^2/4$, $M'(10)=5=\lambda$.` },
    ],
    qs: [
      nq('application', r`Maximum of $f=x+2y$ on $x^2+y^2=5$?`, 5, 0, r`At $(1,2)$.`, 'Lagrange on a circle'),
      nq('application', r`Minimum of $x^2+y^2$ subject to $x+y=4$?`, 8, 0, r`$2x=\lambda$, $2y=\lambda$, so $x=y=2$ and the value is $8$.`, 'Closest point'),
      nq('application', r`Maximise $V=xyz$ ($x,y,z>0$) subject to $x+2y+3z=6$.`, 1.333, 0.001, r`$yz=\lambda$, $xz=2\lambda$, $xy=3\lambda$ give $x=2y=3z$, so $3x=6$: $(2,1,\tfrac23)$ and $V=\tfrac43$.`, 'Three variables'),
      mc('concept', 'Geometrically, ∇f = λ∇g says that at the optimum…', [
        ['the level curve of f is tangent to the constraint curve', 'Correct.'],
        ['the level curve of f crosses the constraint at a right angle', 'Then f would still change along the constraint.'],
        ['f is zero', 'Not required.'],
        ['the constraint curve has a corner', 'Corners need separate treatment.'],
      ], 'Parallel normals = tangent curves.', 'Geometry of Lagrange', 2),
      mc('transfer', 'A consumer maximises utility U(x, y) with a budget p·x + q·y = B. At the optimum λ = 0.8 utils per euro. What does this predict?', [
        ['One extra euro of budget raises the best utility by about 0.8 utils', 'Correct: λ = dU*/dB.'],
        ['The price of x is 0.8', 'λ is not a price of a good.'],
        ['Utility is 0.8', 'λ is a rate, not the value.'],
        ['The budget should be cut', 'λ > 0 says more budget helps.'],
      ], 'Multiplier = sensitivity of the optimum to the constraint.', 'Shadow prices'),
      mc('interpretation', 'Solving the Lagrange system gives three candidate points on a closed constraint curve, with f-values 3, 7 and −2. What can you conclude?', [
        ['The constrained maximum is 7 and the minimum is −2', 'Correct: compare the candidates.'],
        ['All three are maxima', 'Only the largest is.'],
        ['You need the second-derivative test on each', 'Comparing values is enough on a closed bounded curve.'],
        ['λ decides which is the maximum', 'λ is not needed to compare.'],
      ], 'Evaluate and compare.', 'Using candidates'),
    ],
  },
  /* ---------------- Unit 6: Multiple Integrals ---------------- */
  {
    id: 'mvc-u6-6-1',
    title: 'Double Integrals over Rectangles',
    core: r`The **double integral** of $f$ over a rectangle $R=[a,b]\times[c,d]$ is the limit of Riemann sums
$$\iint_R f\,dA=\lim\sum_{i,j}f(x_{ij}^*,y_{ij}^*)\,\Delta A.$$
If $f\ge0$, it is the **volume** under the surface $z=f(x,y)$ above $R$.

**Fubini’s theorem.** If $f$ is continuous on $R$, the double integral equals either **iterated integral**:
$$\iint_R f\,dA=\int_a^b\!\!\int_c^d f(x,y)\,dy\,dx=\int_c^d\!\!\int_a^b f(x,y)\,dx\,dy.$$
Integrate the inner integral with the other variable held constant (the reverse of partial differentiation).

If $f(x,y)=g(x)h(y)$, the integral **factors**: $\left(\int_a^bg\right)\left(\int_c^dh\right)$.

The **average value** of $f$ on $R$ is $\dfrac{1}{\text{Area}(R)}\iint_Rf\,dA$.`,
    terms: [
      ['Double integral', 'Limit of Riemann sums over small rectangles; volume under a surface when f ≥ 0.'],
      ['Iterated integral', 'Two single integrals, one inside the other.'],
      ['Fubini’s theorem', 'For continuous f, the order of integration does not matter on a rectangle.'],
    ],
    math: [[r`\iint_R f\,dA=\int_a^b\left[\int_c^d f(x,y)\,dy\right]dx`, 'Inner integral first, outer variable constant.']],
    example: {
      title: 'Volume under a plane',
      q: r`Evaluate $\iint_R(x+2y)\,dA$ over $R=[0,2]\times[0,1]$.`,
      a: r`$\int_0^1\int_0^2(x+2y)\,dx\,dy=\int_0^1\left[\tfrac{x^2}2+2xy\right]_0^2dy=\int_0^1(2+4y)\,dy=2+2=4$. The other order gives the same: $\int_0^2(x+1)\,dx=4$.`,
    },
    pitfall: [r`$\int_0^1\int_0^2 f\,dx\,dy$ means $x$ runs from 0 to 1.`, r`The inner limits go with the inner differential: here $x$ runs from 0 to 2 and $y$ from 0 to 1.`],
    extension: ['When Fubini fails', r`For $f=(x^2-y^2)/(x^2+y^2)^2$ on $[0,1]^2$ the two iterated integrals are $\pi/4$ and $-\pi/4$. Fubini needs $\iint|f|\,dA<\infty$, which fails here because of the singularity at the origin.`],
    checks: [
      { p: r`$\iint_R1\,dA$ over $[0,3]\times[0,2]$?`, hint: 'Area.', num: 6, tol: 0, why: 'The integral of 1 is the area.' },
      { p: r`$\iint_Rxy\,dA$ over $[0,2]\times[0,2]$?`, hint: 'It factors.', num: 4, tol: 0, why: r`$\left(\int_0^2x\,dx\right)^2=2^2=4$.` },
    ],
    qs: [
      nq('application', r`$\iint_R x^2y\,dA$ over $[0,3]\times[1,2]$.`, 13.5, 0, r`Factor: $\int_0^3x^2dx=9$ and $\int_1^2y\,dy=1.5$, product $13.5$.`, 'Factoring integrals'),
      nq('application', r`Average value of $f=x+2y$ on $[0,2]\times[0,1]$?`, 2, 0, r`$4/\text{Area}=4/2=2$.`, 'Average value'),
      nq('application', r`Midpoint rule with a $2\times2$ grid for $\iint(x^2+y)\,dA$ over $[0,2]\times[0,2]$.`, 9, 0, r`Midpoints $(0.5|1.5,\ 0.5|1.5)$ give $0.75+1.75+2.75+3.75=9$, times $\Delta A=1$. (Exact: $28/3\approx9.33$.)`, 'Riemann sums'),
      mc('concept', 'Fubini’s theorem lets you…', [
        ['compute a double integral of a continuous function as an iterated integral in either order', 'Correct.'],
        ['swap the integrand and the region', 'Meaningless.'],
        ['integrate discontinuous functions in any order always', 'It needs integrability of |f|.'],
        ['replace a double integral by a single one', 'It gives two nested single integrals.'],
      ], 'Order of integration on rectangles.', 'Fubini', 1),
      mc('transfer', 'Rainfall over a rectangular field is r(x, y) mm per m². Which quantity gives the total water that fell (in litres, since 1 mm on 1 m² = 1 L)?', [
        ['∬ r(x, y) dA over the field', 'Correct: summing rate × area.'],
        ['The maximum of r times the area', 'That is an upper bound.'],
        ['r at the centre', 'One value ignores variation.'],
        ['∫ r dx along one edge', 'That covers a line, not the area.'],
      ], 'Totals from densities are integrals.', 'Integrals as totals'),
      mc('interpretation', r`A student gets $\iint_R f\,dA<0$ for a function that is positive in some parts of $R$. Is that possible?`, [
        ['Yes: f is negative on another part, and the signed volume there outweighs the positive part', 'Correct.'],
        ['No: integrals of positive functions are positive', 'f is not positive everywhere.'],
        ['Only if R is not a rectangle', 'Shape is irrelevant.'],
        ['Only with numerical error', 'It can be exact.'],
      ], 'Double integrals measure signed volume.', 'Signed volume'),
    ],
  },
  {
    id: 'mvc-u6-6-2',
    title: 'Double Integrals over General Regions',
    core: r`Most regions are not rectangles. Describe them by their boundary curves.

- **Type I** (vertical strips): $a\le x\le b$, $g_1(x)\le y\le g_2(x)$. Then $\displaystyle\iint_Df\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx$.
- **Type II** (horizontal strips): $c\le y\le d$, $h_1(y)\le x\le h_2(y)$. Then $\displaystyle\iint_Df\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f\,dx\,dy$.

The inner limits may depend on the outer variable; the **outer limits must be constants**.

Sketch the region first. **Reversing the order** is a standard trick when the inner integral has no elementary antiderivative: redraw the region and describe it the other way.

Applications: the area of $D$ is $\iint_D1\,dA$; a lamina with density $\rho(x,y)$ has mass $\iint_D\rho\,dA$ and centre of mass $\bar x=\frac1m\iint x\rho\,dA$.`,
    terms: [
      ['Type I region', r`Between two graphs $y=g_1(x)$ and $y=g_2(x)$.`],
      ['Type II region', r`Between two graphs $x=h_1(y)$ and $x=h_2(y)$.`],
      ['Reversing the order', 'Describing the same region with the other variable outside.'],
    ],
    math: [[r`\int_0^1\!\!\int_x^1 F\,dy\,dx=\int_0^1\!\!\int_0^y F\,dx\,dy`, 'The same triangle described both ways.']],
    example: {
      title: 'Reversing to make the integral possible',
      q: r`Evaluate $\displaystyle\int_0^1\!\!\int_x^1e^{y^2}\,dy\,dx$.`,
      a: r`$e^{y^2}$ has no elementary antiderivative, so reverse. The region is the triangle $0\le x\le y\le1$, i.e. $0\le y\le1$, $0\le x\le y$. Then $\int_0^1\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\tfrac12(e-1)\approx0.859$.`,
    },
    pitfall: ['To reverse the order, just swap the limits and the differentials.', 'The limits must be re-derived from a sketch of the region. Simply swapping gives a different region, or even a meaningless expression.'],
    extension: ['Monte Carlo integration', r`For complicated regions, sample random points in a box containing $D$ and average $f$ over the points that land inside. The error shrinks like $1/\sqrt N$ regardless of dimension, which is why physicists use it for high-dimensional integrals.`],
    checks: [
      { p: r`Area between $y=x$ and $y=x^2$ for $0\le x\le1$?`, hint: r`$\int_0^1(x-x^2)\,dx$.`, num: 0.1667, tol: 0.001, why: r`$\tfrac12-\tfrac13=\tfrac16$.` },
      { p: r`$\int_0^1\int_0^x1\,dy\,dx=?$`, hint: 'Area of a triangle.', num: 0.5, tol: 0, why: r`$\int_0^1x\,dx=\tfrac12$.` },
    ],
    qs: [
      nq('application', r`$\iint_Dxy\,dA$ where $D$ lies between $y=x^2$ and $y=x$, $0\le x\le1$.`, 0.04167, 0.0005, r`$\int_0^1x\cdot\tfrac{x^2-x^4}{2}dx=\tfrac12(\tfrac14-\tfrac16)=\tfrac1{24}$.`, 'Type I region'),
      nq('application', r`Evaluate $\int_0^1\int_x^1e^{y^2}\,dy\,dx$.`, 0.859, 0.001, r`Reverse: $\tfrac12(e-1)\approx0.859$.`, 'Reversing the order'),
      nq('application', r`Volume under $z=x+y$ above the triangle $0\le y\le x\le1$.`, 0.5, 0, r`$\int_0^1\int_0^x(x+y)\,dy\,dx=\int_0^1\tfrac32x^2dx=\tfrac12$.`, 'Volume over a triangle'),
      mc('concept', r`Reverse the order of $\int_0^2\int_0^{x/2}f\,dy\,dx$.`, [
        [r`$\int_0^1\int_{2y}^2f\,dx\,dy$`, 'Correct: the triangle 0 ≤ y ≤ x/2 ≤ 1.'],
        [r`$\int_0^{x/2}\int_0^2f\,dx\,dy$`, 'Outer limits must be constants.'],
        [r`$\int_0^1\int_0^{2y}f\,dx\,dy$`, 'That is the triangle on the other side of the line.'],
        [r`$\int_0^2\int_0^1f\,dx\,dy$`, 'That is a rectangle.'],
      ], 'Sketch, then describe with horizontal strips.', 'Reversing limits', 3),
      mc('transfer', 'A thin metal plate occupies a region D and its density is ρ(x, y). How do you find the x-coordinate of its balance point?', [
        ['x̄ = ∬ x ρ dA ÷ ∬ ρ dA', 'Correct: moment over mass.'],
        ['The average of the x-limits of D', 'Ignores density and shape.'],
        ['∬ x dA', 'Not divided by mass, and ignores density.'],
        ['The x-coordinate where ρ is largest', 'Not a balance point.'],
      ], 'Centre of mass = moment ÷ mass.', 'Centre of mass'),
      mc('interpretation', 'Two students set up the same area integral, one with dy dx and one with dx dy, and get different answers. What is the most likely explanation?', [
        ['One set of limits describes a different region; both orders give the same value for the same region', 'Correct.'],
        ['Different orders give different areas', 'Not for continuous integrands on the same region.'],
        ['Only dy dx is valid', 'Both are valid.'],
        ['Area cannot be found with double integrals', 'It can: ∬ 1 dA.'],
      ], 'Same region ⇒ same integral.', 'Checking set-ups'),
    ],
  },
  {
    id: 'mvc-u6-6-3',
    title: 'Double Integrals in Polar Coordinates',
    core: r`Disks, rings and sectors are awkward in $x,y$ but simple in **polar coordinates** $x=r\cos\theta$, $y=r\sin\theta$. A small polar rectangle has area $\approx r\,\Delta r\,\Delta\theta$ (its outer side has length $r\Delta\theta$), so
$$dA=r\,dr\,d\theta,\qquad\iint_Df\,dA=\int_\alpha^\beta\!\!\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta.$$
The extra $r$ is the Jacobian of Topic 4.1.

Helpful substitutions: $x^2+y^2=r^2$, and the disk of radius $a$ is $0\le r\le a$, $0\le\theta\le2\pi$.

A famous application: with $I=\int_{-\infty}^\infty e^{-x^2}dx$,
$$I^2=\iint_{\mathbb R^2}e^{-(x^2+y^2)}dA=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta=\pi,$$
so $I=\sqrt\pi$. This is the normalising constant of the normal distribution.`,
    terms: [
      ['Polar area element', r`$dA=r\,dr\,d\theta$.`],
      ['Polar rectangle', r`A region $a\le r\le b$, $\alpha\le\theta\le\beta$.`],
      ['Gaussian integral', r`$\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$.`],
    ],
    math: [[r`dA=r\,dr\,d\theta`, 'Do not forget the r.']],
    example: {
      title: 'Integrating over a disk',
      q: r`Evaluate $\iint_D(x^2+y^2)\,dA$ over the disk of radius 2.`,
      a: r`$\int_0^{2\pi}\int_0^2r^2\cdot r\,dr\,d\theta=2\pi\cdot\tfrac{2^4}{4}=8\pi\approx25.13$.`,
    },
    pitfall: [r`In polar coordinates $dA=dr\,d\theta$.`, r`$dA=r\,dr\,d\theta$. Without the $r$, the area of a unit disk would come out as $2\pi$ instead of $\pi$.`],
    extension: ['Why the normal curve has √(2π)', r`The factor $\frac1{\sqrt{2\pi}}$ in the normal density $\frac1{\sqrt{2\pi}}e^{-x^2/2}$ comes straight from this polar trick: $\int e^{-x^2/2}dx=\sqrt{2\pi}$. No single-variable method finds this value so simply.`],
    checks: [
      { p: r`Area of a disk of radius 3, as $\int_0^{2\pi}\int_0^3r\,dr\,d\theta$.`, hint: r`$2\pi\cdot\tfrac92$.`, num: 28.27, tol: 0.01, why: r`$9\pi\approx28.27$.` },
      { p: r`$\int_0^{2\pi}\int_0^1r\,dr\,d\theta=?$`, hint: 'Area of a unit disk.', num: 3.1416, tol: 0.001, why: r`$\pi$.` },
    ],
    qs: [
      nq('application', r`Volume under $z=9-x^2-y^2$ and above $z=0$.`, 127.23, 0.05, r`$\int_0^{2\pi}\int_0^3(9-r^2)r\,dr\,d\theta=2\pi\left(\tfrac{81}2-\tfrac{81}4\right)=\tfrac{81\pi}2\approx127.23$.`, 'Volume of a paraboloid'),
      nq('application', r`$\iint_D\frac{1}{x^2+y^2}\,dA$ over the ring $1\le r\le2$.`, 4.355, 0.005, r`$\int_0^{2\pi}\int_1^2\tfrac1{r^2}r\,dr\,d\theta=2\pi\ln2\approx4.355$.`, 'Annulus'),
      nq('application', r`$\iint_D(x^2+y^2)\,dA$ over the disk of radius 2.`, 25.13, 0.05, r`$8\pi$.`, 'Polar integrals'),
      mc('concept', 'Why does the polar area element contain a factor r?', [
        ['A small polar rectangle has sides Δr and rΔθ', 'Correct.'],
        ['To make the integral converge', 'It is geometric, not a convergence trick.'],
        ['Because θ is in degrees', 'Radians are used.'],
        ['It is optional', 'Leaving it out is wrong.'],
      ], 'Arc length = r × angle.', 'Polar area element', 1),
      mc('transfer', 'A pollutant spreads from a chimney with ground concentration c(r) depending only on distance r. How do you compute the total amount on the ground within 5 km?', [
        ['∫₀^{2π} ∫₀^5 c(r) r dr dθ = 2π ∫₀^5 c(r) r dr', 'Correct.'],
        ['∫₀^5 c(r) dr', 'Ignores the circles’ growing circumference.'],
        ['π · 5² · c(0)', 'Assumes constant concentration.'],
        ['2π · c(5)', 'Only the edge value.'],
      ], 'Radial symmetry → polar coordinates.', 'Radial densities'),
      mc('interpretation', 'Someone claims ∫_{−∞}^{∞} e^{−x²} dx cannot be computed because e^{−x²} has no elementary antiderivative. What is the right response?', [
        ['The definite integral over the whole line is √π, found by squaring it and switching to polar coordinates', 'Correct.'],
        ['They are right', 'The definite value is known exactly.'],
        ['It equals 1', 'It equals √π ≈ 1.772.'],
        ['It diverges', 'It converges quickly.'],
      ], 'No antiderivative ≠ no value.', 'Gaussian integral'),
    ],
  },
  {
    id: 'mvc-u6-6-4',
    title: 'Triple Integrals',
    core: r`For a function $f(x,y,z)$ on a solid $E$, the **triple integral** $\iiint_Ef\,dV$ is again a limit of Riemann sums, now over small boxes of volume $\Delta V$.

On a box it is an iterated integral in any of the **six orders**. For a general solid, describe $E$ by bounding surfaces, e.g.
$$E=\{(x,y,z):(x,y)\in D,\ u_1(x,y)\le z\le u_2(x,y)\},\qquad\iiint_Ef\,dV=\iint_D\left[\int_{u_1}^{u_2}f\,dz\right]dA.$$
Sketch both the solid and its **shadow** $D$ in the plane.

Interpretations:
- $\iiint_E1\,dV$ is the **volume** of $E$.
- If $\rho$ is a density, $m=\iiint_E\rho\,dV$ is the **mass**, and $\bar x=\frac1m\iiint_Ex\rho\,dV$ (similarly $\bar y,\bar z$) is the **centre of mass**.
- $I_z=\iiint_E(x^2+y^2)\rho\,dV$ is the **moment of inertia** about the $z$-axis.`,
    terms: [
      ['Triple integral', 'Integral of a function over a solid region.'],
      ['Shadow (projection)', r`The region $D$ in the $xy$-plane below the solid.`],
      ['Centre of mass', r`$\bar{\mathbf x}=\frac1m\iiint\mathbf x\,\rho\,dV$.`],
    ],
    math: [[r`V(E)=\iiint_E1\,dV`, 'Volume as a triple integral.']],
    example: {
      title: 'Volume and centroid of a tetrahedron',
      q: r`$E$ is the tetrahedron $x,y,z\ge0$, $x+y+z\le1$. Find its volume and $\bar x$ (constant density).`,
      a: r`$V=\int_0^1\int_0^{1-x}\int_0^{1-x-y}dz\,dy\,dx=\int_0^1\tfrac{(1-x)^2}2dx=\tfrac16$. Similarly $\iiint x\,dV=\int_0^1x\tfrac{(1-x)^2}2dx=\tfrac1{24}$, so $\bar x=\tfrac{1/24}{1/6}=\tfrac14$. By symmetry the centroid is $(\tfrac14,\tfrac14,\tfrac14)$.`,
    },
    pitfall: ['The innermost limits must be constants.', 'Only the outermost limits must be constants. Inner limits may depend on all outer variables.'],
    extension: ['Integrals in many dimensions', r`Statistical mechanics needs integrals over $6N$ dimensions (position and momentum of $N$ particles). No grid can handle that, so physicists use Monte Carlo methods such as the Metropolis algorithm (1953).`],
    checks: [
      { p: r`$\iiint1\,dV$ over the box $[0,1]\times[0,2]\times[0,3]$?`, hint: 'Volume.', num: 6, tol: 0, why: r`$1\cdot2\cdot3$.` },
      { p: r`$\iiint z\,dV$ over the unit cube?`, hint: 'It factors.', num: 0.5, tol: 0, why: r`$1\cdot1\cdot\tfrac12$.` },
    ],
    qs: [
      nq('application', r`$\iiint xyz\,dV$ over $[0,1]\times[0,2]\times[0,3]$.`, 4.5, 0, r`$\tfrac12\cdot2\cdot\tfrac92=4.5$.`, 'Triple integral on a box'),
      nq('application', r`Volume of the solid in the first octant under the plane $x+2y+3z=6$.`, 6, 0, r`A tetrahedron with intercepts $6,3,2$: $V=\tfrac16\cdot6\cdot3\cdot2=6$.`, 'Volume of a tetrahedron'),
      nq('application', r`$\bar x$ for the solid tetrahedron $x,y,z\ge0$, $x+y+z\le1$ with constant density.`, 0.25, 0, r`$\frac{1/24}{1/6}=\frac14$.`, 'Centre of mass'),
      mc('concept', 'How many orders of integration are there for a triple integral over a box?', [
        ['6', 'Correct: 3! permutations of dx, dy, dz.'],
        ['3', 'Each variable can be inner, middle or outer.'],
        ['9', 'Not a power.'],
        ['1', 'Fubini allows any order.'],
      ], 'Permutations of three variables.', 'Orders of integration', 1),
      mc('transfer', 'A block of jelly has sugar density ρ(x, y, z) g/cm³ that varies through it. What gives the total sugar?', [
        ['∭ ρ dV over the block', 'Correct.'],
        ['ρ at the centre × volume', 'Only if ρ is constant.'],
        ['∬ ρ dA over the top face', 'That misses the depth.'],
        ['The maximum of ρ', 'Not a total.'],
      ], 'Mass = integral of density.', 'Mass from density'),
      mc('interpretation', 'Two students compute the centre of mass of a cone standing on its base and get z̄ = h/4 and z̄ = 3h/4. Which is plausible and why?', [
        ['h/4: most of the mass is near the wide base', 'Correct.'],
        ['3h/4: the tip is heavier', 'The tip has little volume.'],
        ['Both: it depends on the order of integration', 'The order does not change the answer.'],
        ['Neither: it is always h/2', 'Only for a cylinder.'],
      ], 'Sanity-check centroids with shape.', 'Checking answers'),
    ],
  },
  {
    id: 'mvc-u6-6-5',
    title: 'Cylindrical and Spherical Coordinates',
    core: r`**Cylindrical coordinates** $(r,\theta,z)$ are polar coordinates plus height: $x=r\cos\theta$, $y=r\sin\theta$, $z=z$, with
$$dV=r\,dz\,dr\,d\theta.$$
They suit cylinders, cones around the $z$-axis and paraboloids.

**Spherical coordinates** $(\rho,\varphi,\theta)$ use the distance $\rho$ from the origin, the angle $\varphi\in[0,\pi]$ down from the positive $z$-axis, and the usual $\theta$:
$$x=\rho\sin\varphi\cos\theta,\quad y=\rho\sin\varphi\sin\theta,\quad z=\rho\cos\varphi,\qquad dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta.$$
They suit balls, spherical shells and cones with vertex at the origin.

The factors $r$ and $\rho^2\sin\varphi$ are Jacobian determinants. Geometrically, a small spherical box has sides $d\rho$, $\rho\,d\varphi$ and $\rho\sin\varphi\,d\theta$.

Check: the ball of radius $R$ has volume $\int_0^{2\pi}\int_0^\pi\int_0^R\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\tfrac{R^3}3=\tfrac43\pi R^3$.`,
    terms: [
      ['Cylindrical coordinates', r`$(r,\theta,z)$ with $dV=r\,dz\,dr\,d\theta$.`],
      ['Spherical coordinates', r`$(\rho,\varphi,\theta)$ with $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.`],
      ['Polar angle φ', 'Measured from the positive z-axis, from 0 to π.'],
    ],
    math: [[r`dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta`, 'The spherical volume element.']],
    example: {
      title: 'An ice-cream cone',
      q: r`Find the volume inside the sphere $\rho=1$ and inside the cone $\varphi=\pi/4$.`,
      a: r`$V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\left(1-\tfrac{\sqrt2}2\right)\cdot\tfrac13\approx0.6134$.`,
    },
    pitfall: [r`In spherical coordinates $\varphi$ runs from 0 to $2\pi$.`, r`$\varphi$ runs from $0$ (north pole) to $\pi$ (south pole); $\theta$ runs around from $0$ to $2\pi$. Letting $\varphi$ reach $2\pi$ counts the ball twice and the integral of $\sin\varphi$ cancels to 0.`],
    extension: ['Physics in spherical coordinates', r`The hydrogen atom’s orbitals, the Earth’s gravity field and the cosmic microwave background are all expanded in **spherical harmonics**, functions of $(\varphi,\theta)$ that play the role of Fourier modes on a sphere.`],
    checks: [
      { p: r`Volume of the cylinder $r\le2$, $0\le z\le5$, via $\int_0^{2\pi}\int_0^2\int_0^5r\,dz\,dr\,d\theta$.`, hint: r`$2\pi\cdot2\cdot5$.`, num: 62.83, tol: 0.01, why: r`$20\pi\approx62.83$.` },
      { p: r`Volume of a ball of radius 3?`, hint: r`$\tfrac43\pi R^3$.`, num: 113.1, tol: 0.05, why: r`$36\pi\approx113.1$.` },
    ],
    qs: [
      nq('application', r`Volume inside $\rho=1$ and inside the cone $\varphi=\pi/4$.`, 0.6134, 0.001, r`$\tfrac{2\pi}{3}(1-\tfrac{\sqrt2}2)\approx0.6134$.`, 'Spherical volume'),
      nq('application', r`$\iiint_B(x^2+y^2+z^2)\,dV$ over the unit ball.`, 2.513, 0.005, r`$\int\rho^2\cdot\rho^2\sin\varphi=2\pi\cdot2\cdot\tfrac15=\tfrac{4\pi}5\approx2.513$.`, 'Radial integrand'),
      nq('application', r`Mass of the cylinder $r\le1$, $0\le z\le2$ with density $\delta=r$.`, 4.189, 0.005, r`$\int_0^{2\pi}\int_0^1\int_0^2r\cdot r\,dz\,dr\,d\theta=2\pi\cdot\tfrac13\cdot2=\tfrac{4\pi}3$.`, 'Cylindrical mass'),
      mc('concept', 'Which coordinates make the region between the spheres ρ = 1 and ρ = 2 simplest?', [
        ['Spherical: 1 ≤ ρ ≤ 2, all φ and θ', 'Correct: a box in (ρ, φ, θ).'],
        ['Cartesian', 'The limits would be messy.'],
        ['Cylindrical', 'Spherical shells are not cylinders.'],
        ['Polar in the plane', 'This is a 3D region.'],
      ], 'Choose coordinates in which the region is a box.', 'Choosing coordinates', 1),
      mc('transfer', 'A star’s density depends only on distance from its centre, ρ(s). How do you write its total mass with radius R?', [
        ['4π ∫₀^R ρ(s) s² ds', 'Correct: integrate θ and φ first, giving 4π.'],
        ['∫₀^R ρ(s) ds', 'Ignores the growing area of shells.'],
        ['ρ(0) · (4/3)πR³', 'Assumes constant density.'],
        ['2π ∫₀^R ρ(s) s ds', 'That is the 2D (disk) version.'],
      ], 'Spherical shells have area 4πs².', 'Radially symmetric masses', 3),
      mc('interpretation', r`Why does the spherical volume element contain $\sin\varphi$?`, [
        ['Circles of latitude shrink towards the poles: their radius is ρ sin φ', 'Correct.'],
        ['To make the integral positive', 'It is geometric.'],
        ['Because θ is measured from the x-axis', 'Unrelated.'],
        ['It is a convention and could be cos φ', 'With φ from the z-axis, it must be sin φ.'],
      ], 'Small boxes near the poles are thin.', 'Meaning of sin φ'),
    ],
  },
  {
    id: 'mvc-u6-6-6',
    title: 'Change of Variables',
    core: r`Polar, cylindrical and spherical coordinates are special cases of one theorem. Let $T(u,v)=(x(u,v),y(u,v))$ be a one-to-one, continuously differentiable map from a region $S$ onto $R$. Then
$$\iint_Rf(x,y)\,dA=\iint_Sf\big(x(u,v),y(u,v)\big)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv.$$
The **absolute value of the Jacobian determinant** is the local area scale factor from Topic 4.1.

Choose $u,v$ to make either the **region** or the **integrand** simpler. Common moves:
- Regions bounded by lines $x+y=c$ and $x-y=c$: use $u=x+y$, $v=x-y$. Then $x=\tfrac{u+v}2$, $y=\tfrac{u-v}2$ and $\left|\partial(x,y)/\partial(u,v)\right|=\tfrac12$.
- Ellipses $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le1$: use $x=au$, $y=bv$, with Jacobian $ab$. This maps the unit disk to the ellipse, so its area is $\pi ab$.

**Useful fact:** $\dfrac{\partial(x,y)}{\partial(u,v)}=1\Big/\dfrac{\partial(u,v)}{\partial(x,y)}$, so you can compute the Jacobian of the easier direction and invert.`,
    terms: [
      ['Change of variables', r`Replacing $(x,y)$ by $(u,v)$ in an integral, with the factor $|\partial(x,y)/\partial(u,v)|$.`],
      ['Jacobian factor', 'The absolute value of the Jacobian determinant, the local area scale.'],
    ],
    math: [[r`dA=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`, 'How area elements transform.']],
    example: {
      title: 'A tilted square',
      q: r`Evaluate $\iint_Re^{x+y}\,dA$ over the square $|x|+|y|\le1$.`,
      a: r`Let $u=x+y$, $v=x-y$; the square becomes $-1\le u,v\le1$ and $\partial(u,v)/\partial(x,y)=-2$, so $dA=\tfrac12du\,dv$. Then $\tfrac12\int_{-1}^1e^u\,du\int_{-1}^1dv=\tfrac12(e-e^{-1})\cdot2=e-e^{-1}\approx2.350$.`,
    },
    pitfall: ['The Jacobian factor can be negative, and then the integral changes sign.', r`The formula uses the **absolute value**. Orientation does not matter for area integrals.`],
    extension: ['Transforming probability densities', r`If $(U,V)$ has density $g$ and $(X,Y)=T(U,V)$, then $X,Y$ have density $g(T^{-1}(x,y))\,|\partial(u,v)/\partial(x,y)|$. The Box–Muller method makes normal random numbers from uniform ones exactly this way, using polar coordinates.`],
    checks: [
      { p: r`Area of the ellipse $\frac{x^2}9+\frac{y^2}4\le1$.`, hint: r`$\pi ab$.`, num: 18.85, tol: 0.01, why: r`$6\pi\approx18.85$.` },
      { p: r`For $u=x+y$, $v=x-y$, what is $|\partial(x,y)/\partial(u,v)|$?`, hint: 'Invert |∂(u,v)/∂(x,y)| = 2.', num: 0.5, tol: 0, why: r`$1/|-2|=\tfrac12$.` },
    ],
    qs: [
      nq('application', r`Evaluate $\iint_Re^{x+y}\,dA$ over $|x|+|y|\le1$.`, 2.3504, 0.001, r`$e-e^{-1}\approx2.3504$.`, 'Linear substitution'),
      nq('application', r`$R$ is bounded by $x+y=0$, $x+y=1$, $x-y=0$, $x-y=2$. Evaluate $\iint_R(x+y)(x-y)\,dA$.`, 0.5, 0, r`$\tfrac12\int_0^1u\,du\int_0^2v\,dv=\tfrac12\cdot\tfrac12\cdot2=\tfrac12$.`, 'Choosing u and v'),
      nq('application', r`Area of the ellipse $\frac{x^2}{25}+\frac{y^2}{4}\le1$.`, 31.42, 0.01, r`$\pi\cdot5\cdot2=10\pi$.`, 'Ellipse area'),
      mc('concept', 'Why is the absolute value of the Jacobian used?', [
        ['Areas are positive; the sign only records orientation', 'Correct.'],
        ['To make the integral converge', 'Unrelated.'],
        ['Because Jacobians are always negative', 'They can have either sign.'],
        ['It is a convention with no effect', 'Omitting it can flip the sign.'],
      ], 'Area scale = |det J|.', 'Absolute value', 1),
      mc('transfer', 'A statistician turns two independent uniform random numbers into two normal ones with a polar-type transformation. Which ingredient makes the new densities correct?', [
        ['Multiplying by the absolute Jacobian of the inverse transformation', 'Correct: change of variables for densities.'],
        ['Rescaling to mean 0', 'Not enough by itself.'],
        ['Rounding the outputs', 'Unrelated.'],
        ['Using degrees instead of radians', 'Unrelated.'],
      ], 'Densities transform like area elements.', 'Densities', 3),
      mc('interpretation', 'After a substitution, a student’s integral for an area comes out as −4. What went wrong?', [
        ['The absolute value of the Jacobian was dropped (or the limits reversed)', 'Correct.'],
        ['Areas can be negative', 'Not areas.'],
        ['The substitution was not allowed', 'It may be fine apart from the sign.'],
        ['Nothing; −4 means area 4 below the axis', 'Area integrals of 1 are positive.'],
      ], 'Area must be positive.', 'Sign errors'),
    ],
  },
];
