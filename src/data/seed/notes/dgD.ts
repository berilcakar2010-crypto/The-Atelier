import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Geometry Units 4–5: manifolds, tensors and Riemannian geometry. */
export const dgD: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dg-u4-4-1',
    title: 'Smooth Manifolds and Charts',
    core: r`An $n$-dimensional **manifold** is a space that looks like $\mathbb R^n$ near each point. Precisely, it is a Hausdorff space with a countable basis, covered by **charts**: open sets $U_\alpha$ with homeomorphisms $\varphi_\alpha:U_\alpha\to\mathbb R^n$. A collection of charts covering the space is an **atlas**.

Where two charts overlap, the **transition map** $\varphi_\beta\circ\varphi_\alpha^{-1}$ compares their coordinates. The manifold is **smooth** when every transition map is infinitely differentiable. Then smooth functions, curves and maps make sense, because smoothness checked in one chart agrees with smoothness in any other.

Examples:
- $\mathbb R^n$ itself, with one chart;
- the circle $S^1$: one chart cannot cover it (a homeomorphism onto an open subset of $\mathbb R$ would make it non-compact), but two arcs do;
- the sphere $S^2$, with the two **stereographic projections**
$$\varphi_N(x,y,z)=\Big(\frac{x}{1-z},\frac{y}{1-z}\Big),\qquad\varphi_S(x,y,z)=\Big(\frac{x}{1+z},\frac{y}{1+z}\Big),$$
whose transition map is $u\mapsto u/|u|^2$, smooth away from $0$;
- the torus, products of manifolds, and groups of matrices such as the rotation group $SO(3)$, a 3-manifold;
- the **configuration space** of a mechanical system: a rigid body moving in space has 6 degrees of freedom (3 for position, 3 for orientation).

Two lines crossing in a point, or a double cone, are not manifolds: no neighbourhood of the crossing looks like a line or a plane.`,
    terms: [
      ['Manifold', r`A space locally homeomorphic to $\mathbb R^n$, Hausdorff and second countable.`],
      ['Chart', r`A homeomorphism from an open set of the manifold onto an open set of $\mathbb R^n$.`],
      ['Atlas', 'A collection of charts covering the manifold.'],
      ['Transition map', r`$\varphi_\beta\circ\varphi_\alpha^{-1}$ on the overlap of two charts.`],
    ],
    math: [
      [r`\varphi_N(x,y,z)=\Big(\frac{x}{1-z},\frac{y}{1-z}\Big)`, 'Stereographic projection from the north pole.'],
      [r`\varphi_S\circ\varphi_N^{-1}(u)=\frac{u}{|u|^2}`, 'The transition map between the two stereographic charts.'],
    ],
    example: {
      title: 'A point of the sphere in a chart',
      q: r`Where does stereographic projection from the north pole send $(0.6,0,0.8)$?`,
      a: r`$(0.6/0.2,\,0/0.2)=(3,0)$. Points near the north pole go far out in the plane.`,
    },
    pitfall: [r`“A manifold must sit inside some $\mathbb R^N$.”`, r`The definition uses only charts. Every manifold can be embedded in some $\mathbb R^N$ (Whitney), but spacetime in general relativity is studied without any surrounding space.`],
    extension: ['Configuration spaces in robotics', 'The set of positions of a robot arm is a manifold: two hinged links moving in a plane give a torus, one circle for each joint angle. Path planning is finding curves in this manifold.'],
    checks: [
      { p: r`Under stereographic projection from the north pole, what is the first coordinate of the image of $(0.6,0,0.8)$?`, hint: r`Divide by $1-z$.`, num: 3, tol: 0, why: r`$0.6/0.2=3$.` },
      { p: 'What is the smallest number of charts needed to cover the circle?', hint: 'One chart would make the circle non-compact.', num: 2, tol: 0, why: 'Two overlapping arcs suffice; one does not.' },
    ],
    qs: [
      nq('application', r`The transition map between the stereographic charts is $u\mapsto u/|u|^2$. What is the first coordinate of the image of $u=(2,0)$?`, 0.5, 0, r`$(2,0)/4=(0.5,0)$.`, 'Transition maps'),
      nq('application', r`What is the dimension of the rotation group $SO(3)$?`, 3, 0, 'A rotation is fixed by an axis (2 parameters) and an angle (1).', 'Matrix groups as manifolds'),
      nq('application', 'How many dimensions does the configuration space of a rigid body moving freely in space have?', 6, 0, '3 for the position of its centre and 3 for its orientation.', 'Configuration spaces'),
      mc('concept', 'Why must transition maps be smooth for a smooth manifold?', [
        ['So that a function smooth in one chart is smooth in every overlapping chart', 'Correct: otherwise smoothness would depend on the coordinates.'],
        ['So that the manifold is compact', 'Compactness is unrelated.'],
        ['So that the charts do not overlap', 'They must overlap to cover the manifold.'],
        ['So that the manifold is a subset of ℝⁿ', 'Manifolds need not be subsets of anything.'],
      ], 'Smooth transitions make calculus well defined.', 'Smooth structures'),
      mc('transfer', 'A robot arm has two hinged links moving in a plane, each able to turn through a full circle. Which manifold describes its positions?', [
        ['A torus, the product of two circles', 'Correct.'],
        ['A sphere', 'The two angles are independent circles.'],
        ['A plane', 'Angles wrap around.'],
        ['A line', 'There are two independent angles.'],
      ], 'Each joint angle is a circle.', 'Configuration spaces'),
      mc('interpretation', 'Every chart of the sphere misses at least one point. What does this tell you?', [
        ['The sphere is compact while ℝ² is not, so no single chart can cover it', 'Correct.'],
        ['The sphere is not a manifold', 'It is: two charts suffice.'],
        ['Stereographic projection is wrong', 'It is a valid chart.'],
        ['The sphere has a hole', 'It has none.'],
      ], 'A homeomorphism preserves compactness.', 'Why atlases are needed'),
    ],
  },
  {
    id: 'dg-u4-4-2',
    title: 'Tangent Vectors and Vector Fields',
    core: r`On a manifold there is no surrounding space for arrows to live in, so a **tangent vector** at $p$ is defined by what it does: it is a **directional derivative**, a linear map $v$ on smooth functions with the product rule $v(fg)=f(p)\,v(g)+g(p)\,v(f)$. In a chart with coordinates $x^1,\dots,x^n$ every tangent vector is a combination
$$v=\sum_iv^i\frac{\partial}{\partial x^i}\Big|_p,$$
so the **tangent space** $T_pM$ is an $n$-dimensional vector space. The velocity of a curve $\gamma$ through $p$ is the tangent vector $f\mapsto(f\circ\gamma)'(0)$.

A smooth map $F:M\to N$ pushes tangent vectors forward by its derivative $dF_p:T_pM\to T_{F(p)}N$; in coordinates this is multiplication by the **Jacobian matrix**.

A **vector field** chooses a tangent vector at every point, for example $X=-y\,\partial_x+x\,\partial_y$ (rotation) or $X=x\,\partial_x+y\,\partial_y$ (expansion). Applied to a function, $X$ gives a new function: $X(x^2+y^2)$ is $0$ for the rotation and $2(x^2+y^2)$ for the expansion.

**Poincaré–Hopf**: on a closed manifold, the indices of the zeros of a vector field (with isolated zeros) add up to the Euler characteristic. Sources and sinks have index $+1$, saddles $-1$. On the sphere ($\chi=2$) every vector field has a zero: you cannot comb a hairy ball flat.`,
    terms: [
      ['Tangent vector', 'A directional derivative at a point: a linear map on functions obeying the product rule.'],
      ['Tangent space', r`$T_pM$, the $n$-dimensional space of tangent vectors at $p$.`],
      ['Pushforward', r`$dF_p$, the derivative of a map acting on tangent vectors.`],
      ['Index of a zero', 'The number of turns a vector field makes round a small loop about an isolated zero.'],
    ],
    math: [
      [r`v=\sum_iv^i\frac{\partial}{\partial x^i}`, 'A tangent vector in coordinates.'],
      [r`\sum_{X(p)=0}\operatorname{ind}_p(X)=\chi(M)`, 'The Poincaré–Hopf theorem.'],
    ],
    example: {
      title: 'Pushing a vector forward',
      q: r`$F(x,y)=(x^2-y^2,\,2xy)$. Push the vector $\partial_x$ at $(1,1)$ forward.`,
      a: r`The Jacobian at $(1,1)$ is $\begin{pmatrix}2&-2\\2&2\end{pmatrix}$, so $\partial_x\mapsto(2,2)$, a vector of length $2\sqrt2\approx2.828$.`,
    },
    pitfall: [r`“A tangent vector is an arrow from $p$ to a nearby point of $M$.”`, r`Points of $M$ cannot be subtracted. Tangent vectors live in a separate space $T_pM$, defined by derivatives.`],
    extension: ['Lie brackets', r`Two vector fields $X$, $Y$ have a bracket $[X,Y]f=X(Yf)-Y(Xf)$, again a vector field. It measures how far flowing along $X$ then $Y$ fails to match flowing along $Y$ then $X$, which is why parallel parking works.`],
    checks: [
      { p: 'What is the dimension of the tangent space to the sphere S² at a point?', hint: 'The dimension of the manifold.', num: 2, tol: 0, why: 'A 2-manifold has 2-dimensional tangent spaces.' },
      { p: r`For $F(x,y)=(x^2-y^2,2xy)$, how long is the pushforward of $\partial_x$ at $(1,1)$? (three decimals)`, hint: 'Multiply by the Jacobian.', num: 2.828, tol: 0.001, why: r`$|(2,2)|=2\sqrt2$.` },
    ],
    qs: [
      nq('application', r`Apply $X=-y\,\partial_x+x\,\partial_y$ to $f=x^2+y^2$. What is $Xf$ at $(3,4)$?`, 0, 0, r`$-y(2x)+x(2y)=0$: rotation does not change distance from the origin.`, 'Vector fields as derivations'),
      nq('application', r`Apply $X=x\,\partial_x+y\,\partial_y$ to $f=x^2+y^2$ at $(1,2)$.`, 10, 0, r`$2x^2+2y^2=2+8$.`, 'Vector fields as derivations'),
      nq('application', 'By the Poincaré–Hopf theorem, what is the sum of the indices of the zeros of any vector field on the sphere?', 2, 0, r`$\chi(S^2)=2$.`, 'Poincaré–Hopf'),
      mc('concept', 'Why are tangent vectors on a manifold defined as directional derivatives?', [
        ['Because there is no surrounding space in which to draw arrows, but derivatives of functions make sense in any chart', 'Correct.'],
        ['Because vectors must be functions', 'They act on functions; they are not functions on M.'],
        ['To make the tangent space infinite-dimensional', 'It is n-dimensional.'],
        ['Because manifolds have no coordinates', 'Charts give coordinates locally.'],
      ], 'Derivations need no ambient space.', 'Tangent vectors'),
      mc('transfer', 'Why must there always be at least one point on Earth where the horizontal wind speed is zero?', [
        ['The horizontal wind is a tangent vector field on a sphere, and every such field has a zero', 'Correct: the hairy ball theorem.'],
        ['Because of the poles', 'The zero can be anywhere.'],
        ['Because the Earth rotates', 'Rotation is not the reason.'],
        ['There need not be one', 'Topology forces a zero.'],
      ], 'χ(S²) = 2 ≠ 0.', 'Hairy ball theorem'),
      mc('interpretation', 'A smooth vector field on a torus has no zeros at all. Is this consistent with Poincaré–Hopf?', [
        ['Yes: the torus has χ = 0, so the indices may sum to 0 with no zeros', 'Correct: the field along one family of circles works.'],
        ['No: every vector field has a zero', 'Only when χ ≠ 0.'],
        ['No: the torus has χ = 2', 'The torus has χ = 0.'],
        ['Only if the field is constant', 'Many non-constant fields have no zeros.'],
      ], 'Non-vanishing fields exist exactly when χ = 0 on closed surfaces.', 'Poincaré–Hopf'),
    ],
  },
  {
    id: 'dg-u4-4-3',
    title: 'Tensors and Differential Forms',
    core: r`A **covector** (1-form) at $p$ is a linear map $T_pM\to\mathbb R$. The differential $df$ of a function is the basic example: $df(v)=v(f)$. In coordinates the $dx^i$ form a basis dual to the $\partial_i$.

A **tensor** of type $(k,l)$ is a multilinear machine that eats $l$ vectors and $k$ covectors and returns a number. In $n$ dimensions it has $n^{k+l}$ components, such as $T^{a}{}_{bc}$. Examples:
- a vector is type $(1,0)$, a covector $(0,1)$;
- a linear map is $(1,1)$;
- a **metric** is a symmetric $(0,2)$ tensor $g_{ab}$, with $n(n+1)/2$ independent components (10 in four dimensions).

When coordinates change, components change by the Jacobian, one factor per index; this transformation rule is what makes a set of components a tensor.

**Differential forms** are antisymmetric $(0,k)$ tensors. A $k$-form in $n$ dimensions has $\binom nk$ independent components. The **wedge product** of 1-forms is
$$(\alpha\wedge\beta)(u,v)=\alpha(u)\beta(v)-\alpha(v)\beta(u),$$
so $dx\wedge dy(u,v)=u^1v^2-u^2v^1$, the signed area of the parallelogram on $u$ and $v$.

The **exterior derivative** $d$ takes $k$-forms to $(k+1)$-forms and satisfies $d^2=0$. It unifies gradient, curl and divergence, and **Stokes’s theorem**
$$\int_M d\omega=\int_{\partial M}\omega$$
contains the theorems of Green, Stokes and Gauss. For example $\oint_{\partial D}x\,dy=\iint_D dx\wedge dy$ is the area of $D$.`,
    terms: [
      ['Covector', 'A linear map from tangent vectors to numbers; a 1-form at a point.'],
      ['Tensor of type (k, l)', 'A multilinear map taking k covectors and l vectors to a number.'],
      ['Differential form', 'An antisymmetric covariant tensor field.'],
      ['Exterior derivative', r`The operator $d$ on forms, with $d^2=0$.`],
    ],
    math: [
      [r`dx\wedge dy\,(u,v)=u^1v^2-u^2v^1`, 'The wedge product measures signed area.'],
      [r`\int_Md\omega=\int_{\partial M}\omega`, 'Stokes’s theorem.'],
    ],
    example: {
      title: 'Area from the boundary',
      q: r`Compute $\oint x\,dy$ around the unit circle, anticlockwise.`,
      a: r`With $x=\cos t$, $y=\sin t$: $\int_0^{2\pi}\cos^2t\,dt=\pi$, the area of the disc, as Stokes predicts since $d(x\,dy)=dx\wedge dy$.`,
    },
    pitfall: [r`“Any array of numbers indexed by coordinates is a tensor.”`, r`Only if the components change by the tensor rule under a change of coordinates. The Christoffel symbols (topic 5.2) are indexed like a tensor but are not one.`],
    extension: ['Electromagnetism in forms', r`The electric and magnetic fields combine into a single 2-form $F$ on spacetime. Two of Maxwell’s equations become $dF=0$, and the other two $d{\star}F=J$, where $\star$ is the Hodge star.`],
    checks: [
      { p: 'How many components does a tensor of type (1, 2) have in 4 dimensions?', hint: r`$n^{k+l}$.`, num: 64, tol: 0, why: r`$4^3$.` },
      { p: 'How many independent components does a 2-form have in 4 dimensions?', hint: r`$\binom nk$.`, num: 6, tol: 0, why: r`$\binom42$. In spacetime these are the 3 electric and 3 magnetic field components.` },
    ],
    qs: [
      nq('application', 'How many independent components does a symmetric (0, 2) tensor, such as a metric, have in 4 dimensions?', 10, 0, r`$4\cdot5/2$.`, 'Symmetric tensors'),
      nq('application', r`Evaluate $dx\wedge dy$ on $u=(1,2)$ and $v=(3,4)$.`, -2, 0, r`$1\cdot4-2\cdot3$.`, 'Wedge products'),
      nq('application', r`What is $\oint x\,dy$ around the unit circle, anticlockwise? (three decimals)`, 3.142, 0.001, r`The area $\pi$, by Stokes.`, 'Stokes’s theorem'),
      mc('concept', 'Why does a 3-form vanish identically on a 2-dimensional manifold?', [
        ['Any three tangent vectors in a 2-dimensional space are linearly dependent, and an antisymmetric form vanishes on dependent vectors', 'Correct: there are C(2, 3) = 0 components.'],
        ['Because d² = 0', 'That is a different fact.'],
        ['Because surfaces have no volume', 'The reason is antisymmetry and dimension.'],
        ['It does not vanish', 'It must.'],
      ], 'k-forms vanish when k > n.', 'Differential forms'),
      mc('transfer', 'A planimeter measures the area of a region on a map by tracing its boundary with a pointer. Which theorem explains why tracing the boundary is enough?', [
        ['Stokes’s (Green’s) theorem: the area integral of dx∧dy equals a boundary integral', 'Correct.'],
        ['The Theorema Egregium', 'That concerns curvature.'],
        ['Poincaré–Hopf', 'That concerns vector field zeros.'],
        ['The isoperimetric inequality', 'That only bounds area.'],
      ], 'Area is a boundary integral.', 'Stokes’s theorem'),
      mc('interpretation', 'A quantity has components that do not change by the Jacobian rule when coordinates change. What follows?', [
        ['It is not a tensor; its values depend on the coordinates in a non-geometric way', 'Correct.'],
        ['It is a scalar', 'Scalars also follow a (trivial) tensor rule.'],
        ['It is a differential form', 'Forms are tensors.'],
        ['The coordinates are wrong', 'The quantity is the issue.'],
      ], 'The transformation rule defines tensors.', 'Tensors'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'dg-u5-5-1',
    title: 'Riemannian Metrics and the Hyperbolic Plane',
    core: r`A **Riemannian metric** on a manifold is a smoothly varying inner product $g_p$ on each tangent space, written $ds^2=g_{ij}\,dx^i\,dx^j$. It is exactly the first fundamental form, freed from any surrounding space. Lengths, angles, areas, geodesics and Gaussian curvature all follow from it.

The **upper half-plane model** of the hyperbolic plane is $\{(x,y):y>0\}$ with
$$ds^2=\frac{dx^2+dy^2}{y^2}.$$
Distances grow as you approach the $x$-axis, which is infinitely far away.
- Along a vertical line, the distance from $(x,y_1)$ to $(x,y_2)$ is $\ln(y_2/y_1)$.
- In general, $\cosh d=1+\dfrac{(x_2-x_1)^2+(y_2-y_1)^2}{2y_1y_2}$.
- Geodesics are vertical lines and semicircles centred on the $x$-axis.
- The angles are the Euclidean ones (the metric is a multiple of the Euclidean one), so the model is conformal.
- The Gaussian curvature is $-1$ everywhere.

Hyperbolic geometry breaks Euclid’s parallel postulate: through a point off a line pass infinitely many lines that never meet it. By Gauss–Bonnet a triangle with angles $\alpha,\beta,\gamma$ has area $\pi-\alpha-\beta-\gamma$, so no triangle has area greater than $\pi$.`,
    terms: [
      ['Riemannian metric', 'An inner product on each tangent space, varying smoothly.'],
      ['Hyperbolic plane', 'The complete simply connected surface of constant curvature −1.'],
      ['Upper half-plane model', r`$y>0$ with $ds^2=(dx^2+dy^2)/y^2$.`],
      ['Angle deficit', r`$\pi-(\alpha+\beta+\gamma)$, the area of a hyperbolic triangle.`],
    ],
    math: [
      [r`ds^2=\frac{dx^2+dy^2}{y^2}`, 'The hyperbolic metric on the upper half-plane.'],
      [r`\cosh d=1+\frac{|p-q|^2}{2y_py_q}`, 'Hyperbolic distance.'],
    ],
    example: {
      title: 'Walking up a vertical line',
      q: r`How far is $(0,1)$ from $(0,10)$ in the hyperbolic metric?`,
      a: r`$\int_1^{10}dy/y=\ln10\approx2.303$, although the Euclidean distance is 9.`,
    },
    pitfall: [r`“The straight segment between two points of the half-plane is the shortest path.”`, r`Hyperbolic geodesics are vertical lines and semicircles; the straight segment between $(0,1)$ and $(1,1)$ has hyperbolic length 1, but the semicircle through them is shorter, about 0.962.`],
    extension: ['Escher’s Circle Limit prints', 'M. C. Escher’s Circle Limit woodcuts tile the Poincaré disc model with congruent fish or angels that shrink towards the edge: all the figures are the same size in the hyperbolic metric.'],
    checks: [
      { p: r`What is the hyperbolic distance from $(0,1)$ to $(0,e)$?`, hint: r`$\ln(y_2/y_1)$.`, num: 1, tol: 0, why: r`$\ln e=1$.` },
      { p: r`And from $(0,1)$ to $(0,10)$? (three decimals)`, hint: 'Same formula.', num: 2.303, tol: 0.001, why: r`$\ln10$.` },
    ],
    qs: [
      nq('application', r`What is the hyperbolic length of the horizontal segment from $(0,2)$ to $(1,2)$?`, 0.5, 0, r`$ds=dx/y=dx/2$ along it.`, 'Hyperbolic lengths'),
      nq('application', r`What is the hyperbolic distance between $(0,1)$ and $(1,1)$? (three decimals)`, 0.962, 0.001, r`$\cosh d=1+1/2$, so $d=\operatorname{arccosh}1.5\approx0.962$.`, 'Hyperbolic distance'),
      nq('application', 'What is the area of a hyperbolic triangle (K = −1) with angles 30°, 45° and 60°? (three decimals)', 0.785, 0.001, r`$\pi-(\pi/6+\pi/4+\pi/3)=\pi/4$.`, 'Area by Gauss–Bonnet'),
      mc('concept', 'In the upper half-plane, why is the x-axis infinitely far from every point?', [
        ['The metric divides by y, so the length ∫dy/y diverges as y → 0', 'Correct.'],
        ['The x-axis is not part of the plane', 'True, but it is the divergence that makes it infinitely far.'],
        ['Because geodesics are semicircles', 'That is a consequence, not the reason.'],
        ['It is not infinitely far', 'ln(y) → −∞.'],
      ], 'Distances blow up near the boundary.', 'Hyperbolic metric'),
      mc('transfer', 'Network scientists embed large social networks in the hyperbolic plane. Which property of hyperbolic space makes it a good fit for tree-like networks?', [
        ['The circumference of a circle grows exponentially with its radius, like the number of nodes in a tree at each depth', 'Correct.'],
        ['Hyperbolic space is flat', 'It has curvature −1.'],
        ['Triangles have angle sum π', 'They have less.'],
        ['It is bounded', 'It is infinite.'],
      ], 'Exponential growth of space matches branching.', 'Applications of hyperbolic geometry'),
      mc('interpretation', 'A hyperbolic triangle has very small angles. What can you say about its area?', [
        ['It is close to π, the largest possible', 'Correct: area = π − angle sum.'],
        ['It is close to 0', 'Small angles mean a large area here.'],
        ['It is infinite', 'It is at most π.'],
        ['It depends on the side lengths only', 'The angles determine it.'],
      ], 'Area equals angle deficit.', 'Gauss–Bonnet in the hyperbolic plane'),
    ],
  },
  {
    id: 'dg-u5-5-2',
    title: 'Connections and Parallel Transport',
    core: r`To differentiate a vector field along a curve on a manifold we need to compare vectors in different tangent spaces. A **connection** $\nabla$ does this. The **Levi-Civita connection** is the unique one that is compatible with the metric and torsion-free. In coordinates
$$\nabla_iV^k=\partial_iV^k+\Gamma^k_{ij}V^j,\qquad\Gamma^k_{ij}=\tfrac12g^{kl}\big(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\big),$$
where the $\Gamma^k_{ij}$ are the **Christoffel symbols**.

Examples:
- the plane in polar coordinates, $ds^2=dr^2+r^2d\theta^2$: $\Gamma^r_{\theta\theta}=-r$ and $\Gamma^\theta_{r\theta}=\Gamma^\theta_{\theta r}=1/r$; all others vanish;
- the unit sphere, $ds^2=d\theta^2+\sin^2\theta\,d\phi^2$: $\Gamma^\theta_{\phi\phi}=-\sin\theta\cos\theta$ and $\Gamma^\phi_{\theta\phi}=\cot\theta$.

A vector field $V$ along a curve is **parallel** when $\nabla_{\dot\gamma}V=0$. Parallel transport keeps lengths and angles, and geodesics are the curves whose velocity is parallel.

On a curved surface parallel transport around a loop returns a rotated vector. This **holonomy** angle equals the total curvature enclosed: on the unit sphere, transport round the circle at colatitude $\theta_0$ rotates a vector by the enclosed area $2\pi(1-\cos\theta_0)$ (modulo $2\pi$).

**Foucault’s pendulum** shows this: its swing plane is parallel-transported by the Earth’s rotation, and turns through $360^\circ\sin(\text{latitude})$ per sidereal day.`,
    terms: [
      ['Connection', 'A rule for differentiating vector fields on a manifold.'],
      ['Christoffel symbols', r`The coefficients $\Gamma^k_{ij}$ of the Levi-Civita connection in coordinates.`],
      ['Parallel transport', 'Moving a vector along a curve with zero covariant derivative.'],
      ['Holonomy', 'The rotation of a vector after parallel transport round a closed loop.'],
    ],
    math: [
      [r`\Gamma^k_{ij}=\tfrac12g^{kl}(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij})`, 'Christoffel symbols of the Levi-Civita connection.'],
      [r`\text{holonomy}=\iint_RK\,dA\pmod{2\pi}`, 'Holonomy round the boundary of a disc-shaped region R.'],
    ],
    example: {
      title: 'Polar coordinates',
      q: r`Find $\Gamma^r_{\theta\theta}$ for $ds^2=dr^2+r^2d\theta^2$.`,
      a: r`$\Gamma^r_{\theta\theta}=\tfrac12g^{rr}(-\partial_rg_{\theta\theta})=\tfrac12(-2r)=-r$. Even flat space has non-zero Christoffel symbols in curved coordinates.`,
    },
    pitfall: [r`“Non-zero Christoffel symbols mean the space is curved.”`, r`They also appear in curvilinear coordinates on flat space, as in polar coordinates. Curvature is measured by the Riemann tensor (topic 5.3).`],
    extension: ['The falling cat', 'A falling cat turns itself over without any angular momentum by changing its shape in a loop. The net rotation is a holonomy, a geometric phase of the kind computed here.'],
    checks: [
      { p: r`In polar coordinates, what is $\Gamma^r_{\theta\theta}$ at $r=2$?`, hint: r`$\Gamma^r_{\theta\theta}=-r$.`, num: -2, tol: 0, why: r`$-2$.` },
      { p: r`And $\Gamma^\theta_{r\theta}$ at $r=4$?`, hint: r`$1/r$.`, num: 0.25, tol: 0, why: r`$1/4$.` },
    ],
    qs: [
      nq('application', 'Through how many degrees does a Foucault pendulum at latitude 30° turn in one sidereal day?', 180, 0, r`$360^\circ\sin30^\circ$.`, 'Foucault’s pendulum'),
      nq('application', 'On the unit sphere, a vector is parallel-transported round the circle at colatitude 60°. Through what angle (radians) does it return rotated? (three decimals)', 3.142, 0.001, r`Enclosed area $2\pi(1-\cos60^\circ)=\pi$.`, 'Holonomy'),
      nq('application', r`On the unit sphere, what is $\Gamma^\theta_{\phi\phi}$ at $\theta=\pi/4$?`, -0.5, 0, r`$-\sin\theta\cos\theta=-\tfrac12$.`, 'Christoffel symbols of the sphere'),
      mc('concept', 'Why does parallel transport round a loop on a sphere rotate a vector, but not on a plane?', [
        ['The rotation equals the curvature enclosed, which is zero on the plane', 'Correct.'],
        ['Because the sphere’s coordinates are curvilinear', 'Coordinates do not matter.'],
        ['Because vectors on a sphere change length', 'Parallel transport preserves length.'],
        ['It does on the plane too', 'In the plane, transport returns the same vector.'],
      ], 'Holonomy detects curvature.', 'Holonomy and curvature'),
      mc('transfer', 'At the North Pole a Foucault pendulum turns through 360° per sidereal day; at the equator it does not turn. What does geometry say happens in between?', [
        ['It turns by 360° × sin(latitude) per sidereal day, the holonomy of the latitude circle', 'Correct.'],
        ['It turns 360° everywhere', 'The rate depends on latitude.'],
        ['It turns 180° everywhere', 'Only at 30°.'],
        ['It never turns', 'It turns except at the equator.'],
      ], 'Holonomy depends on enclosed curvature.', 'Foucault’s pendulum'),
      mc('interpretation', 'In some coordinates all the Christoffel symbols are zero at a point. What can you conclude?', [
        ['Nothing about curvature: such coordinates (normal coordinates) exist at any point of any Riemannian manifold', 'Correct.'],
        ['The manifold is flat', 'Curvature involves derivatives of Γ.'],
        ['The metric is constant everywhere', 'Only its first derivatives vanish at that point.'],
        ['The manifold is a sphere', 'Not implied.'],
      ], 'Γ can be made zero at a point; curvature cannot.', 'Christoffel symbols'),
    ],
  },
  {
    id: 'dg-u5-5-3',
    title: 'Curvature Tensors and General Relativity',
    core: r`In higher dimensions one number per point is not enough to describe curvature. The **Riemann tensor** measures the failure of covariant derivatives to commute:
$$R^\rho{}_{\sigma\mu\nu}V^\sigma=(\nabla_\mu\nabla_\nu-\nabla_\nu\nabla_\mu)V^\rho.$$
Equivalently, it gives the rotation of a vector parallel-transported round a small loop. Its symmetries leave
$$\frac{n^2(n^2-1)}{12}$$
independent components in $n$ dimensions: 1 for surfaces, 6 in three dimensions, 20 in four.

Contractions give simpler tensors:
- the **Ricci tensor** $R_{\mu\nu}=R^\rho{}_{\mu\rho\nu}$, which controls how the volume of a small ball of geodesics differs from flat space;
- the **scalar curvature** $R=g^{\mu\nu}R_{\mu\nu}$; on a surface $R=2K$, so the unit sphere has $R=2$.

In **general relativity**, spacetime is a 4-dimensional manifold with a metric of signature $(-,+,+,+)$, and free particles follow geodesics. Einstein’s equation
$$R_{\mu\nu}-\tfrac12Rg_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$$
says the curvature (through the Einstein tensor on the left) is set by the energy and momentum on the right. Outside a spherical mass $M$ the solution is the **Schwarzschild metric**, which has a horizon at the **Schwarzschild radius**
$$r_s=\frac{2GM}{c^2}.$$`,
    terms: [
      ['Riemann tensor', 'The tensor measuring how covariant derivatives fail to commute; it captures all curvature.'],
      ['Ricci tensor', 'The contraction of the Riemann tensor that controls volume change.'],
      ['Scalar curvature', 'The full contraction; on a surface it is 2K.'],
      ['Schwarzschild radius', r`$2GM/c^2$, the horizon radius of a non-rotating black hole.`],
    ],
    math: [
      [r`\#\text{components}=\frac{n^2(n^2-1)}{12}`, 'Independent components of the Riemann tensor.'],
      [r`G_{\mu\nu}=R_{\mu\nu}-\tfrac12Rg_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}`, 'Einstein’s field equation.'],
    ],
    example: {
      title: 'Counting curvature',
      q: 'How many independent components does the Riemann tensor have in 4-dimensional spacetime?',
      a: r`$16\cdot15/12=20$. Ten are fixed by the Ricci tensor (and so by matter through Einstein’s equation); the other ten form the Weyl tensor, which describes tidal effects and gravitational waves in empty space.`,
    },
    pitfall: [r`“Where there is no matter, spacetime is flat.”`, r`Einstein’s equation in vacuum gives $R_{\mu\nu}=0$, but the Riemann tensor can still be non-zero: the space round the Sun is curved, which is why planets orbit.`],
    extension: ['Gravitational waves', 'Ripples in the Weyl part of the curvature travel at the speed of light. Their detection by LIGO in 2015 measured tiny changes in the lengths of 4 km arms.'],
    checks: [
      { p: 'How many independent components does the Riemann tensor have in 4 dimensions?', hint: r`$n^2(n^2-1)/12$.`, num: 20, tol: 0, why: r`$16\cdot15/12$.` },
      { p: 'What is the scalar curvature of the unit sphere?', hint: r`$R=2K$.`, num: 2, tol: 0, why: r`$2\cdot1$.` },
    ],
    qs: [
      nq('application', 'How many independent components does the Riemann tensor have in 3 dimensions?', 6, 0, r`$9\cdot8/12=6$.`, 'Counting components'),
      nq('application', r`Taking $GM_\odot=1.327\times10^{20}\ \mathrm{m^3/s^2}$ and $c=3.00\times10^8$ m/s, what is the Schwarzschild radius of the Sun in km? (two decimals)`, 2.95, 0.01, r`$2\cdot1.327\times10^{20}/9\times10^{16}\approx2949$ m.`, 'Schwarzschild radius'),
      nq('application', 'What is the scalar curvature of a sphere of radius 2?', 0.5, 0, r`$2K=2/4$.`, 'Scalar curvature'),
      mc('concept', 'Why is the Riemann tensor needed in dimensions above 2, rather than a single Gaussian curvature?', [
        ['Different 2-dimensional directions through a point can curve differently, and the Riemann tensor records them all', 'Correct.'],
        ['Because Gaussian curvature is not defined for surfaces', 'It is.'],
        ['Because higher-dimensional manifolds are always flat', 'They are not.'],
        ['It is not needed', 'One number cannot describe curvature in 3 or more dimensions.'],
      ], 'Curvature in higher dimensions depends on the plane.', 'Riemann tensor'),
      mc('transfer', 'GPS satellites carry atomic clocks that run faster than clocks on the ground. Which part of this course explains the gravitational part of that effect?', [
        ['The metric of curved spacetime: clocks deeper in a gravitational field measure less proper time', 'Correct.'],
        ['The Theorema Egregium', 'That concerns surfaces in space.'],
        ['The isoperimetric inequality', 'Unrelated.'],
        ['Stereographic projection', 'Unrelated.'],
      ], 'Proper time comes from the spacetime metric.', 'Relativity in practice'),
      mc('interpretation', 'In a vacuum region the Ricci tensor is zero but the Riemann tensor is not. What does that mean physically?', [
        ['There is no matter there, but tidal gravitational effects are present', 'Correct: the Weyl curvature remains.'],
        ['Spacetime is flat there', 'Non-zero Riemann means curved.'],
        ['There is matter there', 'Ricci = 0 means no local matter.'],
        ['The equations are inconsistent', 'This is the normal situation outside a star.'],
      ], 'Vacuum is Ricci-flat, not flat.', 'Curvature in vacuum'),
    ],
  },
];
