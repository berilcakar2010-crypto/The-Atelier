import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Geometry Unit 3: curvature of surfaces. */
export const dgC: NoteSpec[] = [
  {
    id: 'dg-u3-3-1',
    title: 'The Gauss Map and the Second Fundamental Form',
    core: r`The **Gauss map** sends each point of an oriented surface to its unit normal $\mathbf n$, a point on the unit sphere. How fast $\mathbf n$ turns as you move measures how the surface bends in space.

The **second fundamental form** records this bending:
$$e=\mathbf x_{uu}\cdot\mathbf n,\qquad f=\mathbf x_{uv}\cdot\mathbf n,\qquad g=\mathbf x_{vv}\cdot\mathbf n,$$
written $\mathrm{II}=e\,du^2+2f\,du\,dv+g\,dv^2$.

The **normal curvature** in the direction of a tangent vector $w$ is
$$\kappa_n(w)=\frac{\mathrm{II}(w,w)}{\mathrm I(w,w)}.$$
It is the curvature of the curve cut out by the plane containing $w$ and $\mathbf n$ (with a sign that says which way it bends).

For a graph $z=f(x,y)$ with a horizontal tangent plane at the origin, $\mathrm I$ is the ordinary dot product there and $\mathrm{II}$ is the **Hessian** of $f$. For example $z=x^2+3y^2$ has $\mathrm{II}=2\,dx^2+6\,dy^2$, so the normal curvature in the direction at angle $\theta$ to the $x$-axis is
$$\kappa_n(\theta)=2\cos^2\theta+6\sin^2\theta,$$
an instance of **Euler’s formula** $\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$.

Gauss maps of familiar surfaces: a plane maps to one point, a cylinder to a great circle, a sphere onto the whole sphere.`,
    terms: [
      ['Gauss map', 'The map sending each point of a surface to its unit normal on the unit sphere.'],
      ['Second fundamental form', r`$e\,du^2+2f\,du\,dv+g\,dv^2$, with $e=\mathbf x_{uu}\cdot\mathbf n$ and so on.`],
      ['Normal curvature', r`$\mathrm{II}(w,w)/\mathrm I(w,w)$, the bending of the surface in direction $w$.`],
      ['Euler’s formula', r`$\kappa_n=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta$.`],
    ],
    math: [
      [r`\kappa_n(w)=\frac{e\,a^2+2f\,ab+g\,b^2}{E\,a^2+2F\,ab+G\,b^2},\quad w=a\mathbf x_u+b\mathbf x_v`, 'Normal curvature from the two fundamental forms.'],
      [r`\kappa_n(\theta)=\kappa_1\cos^2\theta+\kappa_2\sin^2\theta`, 'Euler’s formula.'],
    ],
    example: {
      title: 'Bending of a dish',
      q: r`What is the normal curvature of $z=x^2+3y^2$ at the origin in the direction making $45^\circ$ with the $x$-axis?`,
      a: r`$2\cos^245^\circ+6\sin^245^\circ=1+3=4$.`,
    },
    pitfall: [r`“The second fundamental form, like the first, is intrinsic.”`, r`It uses the normal $\mathbf n$, so it depends on how the surface sits in space: a flat sheet and a rolled cylinder have the same $\mathrm I$ but different $\mathrm{II}$.`],
    extension: ['The shape operator', r`The derivative of the Gauss map is a linear map $S$ on the tangent plane, the shape operator or Weingarten map. Its eigenvalues are the principal curvatures and $\mathrm{II}(w,w)=S(w)\cdot w$.`],
    checks: [
      { p: r`For $z=x^2+3y^2$, what is the normal curvature at the origin in the $x$-direction?`, hint: 'II = 2 dx² + 6 dy².', num: 2, tol: 0, why: r`$\theta=0$ gives 2.` },
      { p: 'And in the y-direction?', hint: 'θ = 90°.', num: 6, tol: 0, why: '6.' },
    ],
    qs: [
      nq('application', r`For $z=x^2+3y^2$, what is the normal curvature at the origin in the direction at $45^\circ$?`, 4, 0, r`$2\cdot\tfrac12+6\cdot\tfrac12=4$.`, 'Euler’s formula'),
      nq('application', 'What is the size of the normal curvature of a sphere of radius 2 in any direction?', 0.5, 0, 'Every normal section is a great circle of radius 2.', 'Normal curvature of a sphere'),
      nq('application', 'What is the normal curvature of a cylinder along its straight rulings?', 0, 0, 'The normal section is a straight line.', 'Normal curvature of a cylinder'),
      mc('concept', 'What does the Gauss map of a cylinder look like?', [
        ['A great circle on the unit sphere', 'Correct: the normals are horizontal and point in every horizontal direction.'],
        ['A single point', 'That is the plane.'],
        ['The whole sphere', 'That is the sphere.'],
        ['A small circle near the pole', 'A cone gives a circle of that kind.'],
      ], 'The Gauss map shows how the normal turns.', 'Gauss map'),
      mc('transfer', 'Why does a slice of pizza stop drooping when you fold it along its length?', [
        ['Folding gives it non-zero curvature across; since its Gaussian curvature must stay 0, the other principal curvature (along the slice) is forced to 0', 'Correct: this uses the Theorema Egregium of topic 3.3.'],
        ['Folding makes it heavier', 'Its weight is unchanged.'],
        ['Folding increases the area', 'Bending does not change area.'],
        ['The crust becomes stiffer', 'The effect is geometric.'],
      ], 'Bending in one direction forbids bending in the other on a flat sheet.', 'Normal curvature in two directions'),
      mc('interpretation', 'Two surfaces have the same first fundamental form but different second fundamental forms. What can you conclude?', [
        ['They have the same intrinsic geometry but sit differently in space', 'Correct: like a flat sheet and the same sheet rolled into a cylinder.'],
        ['They are the same surface', 'They bend differently.'],
        ['One of them is not smooth', 'Both can be smooth.'],
        ['They have different areas', 'Areas depend only on the first form.'],
      ], 'I is intrinsic, II is extrinsic.', 'Intrinsic and extrinsic'),
    ],
  },
  {
    id: 'dg-u3-3-2',
    title: 'Principal, Gaussian and Mean Curvature',
    core: r`At each point the normal curvature has a largest and a smallest value, the **principal curvatures** $\kappa_1$ and $\kappa_2$, reached in perpendicular **principal directions**. They are the eigenvalues of the shape operator.

Two combinations are central:
- the **Gaussian curvature** $K=\kappa_1\kappa_2=\dfrac{eg-f^2}{EG-F^2}$;
- the **mean curvature** $H=\dfrac{\kappa_1+\kappa_2}2=\dfrac{eG-2fF+gE}{2(EG-F^2)}$.

The sign of $K$ classifies points:
- $K>0$, **elliptic**: the surface bends the same way in all directions (sphere, ellipsoid, the outside of a torus);
- $K<0$, **hyperbolic**: a saddle, bending up in some directions and down in others (the inside of a torus, the catenoid);
- $K=0$, **parabolic** or **planar**: at least one principal curvature is zero (cylinder, cone, plane).

Examples:
- the sphere of radius $R$: $\kappa_1=\kappa_2=1/R$, $K=1/R^2$, $|H|=1/R$;
- the cylinder of radius $R$: $K=0$, $|H|=1/(2R)$;
- the saddle $z=xy$ at the origin: Hessian $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ with eigenvalues $\pm1$, so $K=-1$, $H=0$;
- the torus with radii $R>r$: $K=\dfrac{\cos u}{r(R+r\cos u)}$, positive outside and negative inside.

Surfaces with $H\equiv0$ are **minimal surfaces**: soap films spanning a wire take this shape.`,
    terms: [
      ['Principal curvatures', 'The largest and smallest normal curvatures at a point.'],
      ['Gaussian curvature', r`$K=\kappa_1\kappa_2$.`],
      ['Mean curvature', r`$H=(\kappa_1+\kappa_2)/2$.`],
      ['Minimal surface', r`A surface with $H\equiv0$, such as a soap film.`],
    ],
    math: [
      [r`K=\frac{eg-f^2}{EG-F^2}`, 'Gaussian curvature from the two fundamental forms.'],
      [r`H=\frac{eG-2fF+gE}{2(EG-F^2)}`, 'Mean curvature.'],
    ],
    example: {
      title: 'An elliptic dish',
      q: r`Find $K$ and $H$ for $z=x^2+3y^2$ at the origin.`,
      a: r`The principal curvatures are the Hessian’s eigenvalues 2 and 6, so $K=12$ and $H=4$.`,
    },
    pitfall: [r`“A cylinder is curved, so its Gaussian curvature is positive.”`, r`One principal curvature is 0 (along the rulings), so $K=0$. Only its mean curvature is non-zero.`],
    extension: ['Soap films and minimal surfaces', 'A soap film between two rings takes the shape of a catenoid, which has H = 0 everywhere. Since κ₂ = −κ₁, its Gaussian curvature K = −κ₁² is negative; for the catenoid it is negative at every point.'],
    checks: [
      { p: r`What is $K$ for $z=x^2+3y^2$ at the origin?`, hint: 'Multiply the principal curvatures.', num: 12, tol: 0, why: r`$2\cdot6$.` },
      { p: 'And H?', hint: 'Average them.', num: 4, tol: 0, why: r`$(2+6)/2$.` },
    ],
    qs: [
      nq('application', 'What is the Gaussian curvature of a sphere of radius 3? (three decimals)', 0.111, 0.001, r`$1/9$.`, 'Curvature of a sphere'),
      nq('application', r`What is the Gaussian curvature of $z=xy$ at the origin?`, -1, 0, r`Eigenvalues $\pm1$ of the Hessian.`, 'Saddle points'),
      nq('application', 'What is the size of the mean curvature of a cylinder of radius 2?', 0.25, 0, r`$(1/2+0)/2$.`, 'Mean curvature'),
      mc('concept', 'At a point with K < 0, what does the surface look like?', [
        ['A saddle: it bends up in some directions and down in others', 'Correct: the principal curvatures have opposite signs.'],
        ['A dome', 'Domes have K > 0.'],
        ['Flat in one direction', 'That is K = 0.'],
        ['A plane', 'Planes have K = 0.'],
      ], 'The sign of K classifies points.', 'Classification of points'),
      mc('transfer', 'A soap film spans a twisted wire frame. Which curvature condition does the film satisfy at every point?', [
        ['Mean curvature H = 0', 'Correct: surface tension minimizes area, which forces H = 0.'],
        ['Gaussian curvature K = 0', 'Soap films are usually saddle-shaped, with K < 0.'],
        ['Constant positive K', 'That is a sphere.'],
        ['No condition', 'Area minimization gives H = 0.'],
      ], 'Minimal surfaces have zero mean curvature.', 'Minimal surfaces'),
      mc('interpretation', 'On a torus, K > 0 on the outer half and K < 0 on the inner half. What happens on the top and bottom circles?', [
        ['K = 0: they are parabolic points between the two regions', 'Correct: cos u = 0 there.'],
        ['K is undefined', 'The torus is smooth there.'],
        ['K is largest', 'The largest K is on the outer equator.'],
        ['K jumps from positive to negative', 'K varies continuously.'],
      ], 'A continuous K changes sign through 0.', 'Curvature of the torus'),
    ],
  },
  {
    id: 'dg-u3-3-3',
    title: 'The Theorema Egregium',
    core: r`Gauss’s **Theorema Egregium** (“remarkable theorem”): the Gaussian curvature $K=\kappa_1\kappa_2$, although defined with the normal, can be computed from $E$, $F$, $G$ and their derivatives alone. So $K$ is **intrinsic**: it is unchanged by any bending that preserves lengths.

For an orthogonal metric of the form
$$ds^2=du^2+g(u)^2\,dv^2$$
(geodesic polar or parallel coordinates) the formula is short:
$$K=-\frac{g''(u)}{g(u)}.$$
Examples:
- $g=u$ (the plane in polar coordinates): $K=0$;
- $g=\sin u$ (the unit sphere): $K=1$;
- $g=\sinh u$ or $g=\cosh u$: $K=-1$ (pieces of the hyperbolic plane).

Consequences:
- a flat sheet can be rolled into a cylinder or cone ($K=0$ stays $0$) but cannot be wrapped smoothly round a ball;
- no flat map of the Earth is free of distortion;
- the circumference of a small geodesic circle of radius $\rho$ is $C(\rho)=2\pi\rho-\tfrac\pi3K\rho^3+\dots$, so an inhabitant could measure $K$ with a tape measure. On the unit sphere $C(\rho)=2\pi\sin\rho$ exactly.

In terms of the fundamental forms, the theorem comes from the **Gauss equation**, one of the compatibility conditions (with the Codazzi equations) that any I and II from a real surface must satisfy.`,
    terms: [
      ['Theorema Egregium', 'Gauss’s theorem that Gaussian curvature depends only on the first fundamental form.'],
      ['Intrinsic property', 'One that is preserved by isometries.'],
      ['Gauss equation', 'The relation expressing K through E, F, G and their derivatives.'],
      ['Geodesic circle', 'The set of points at a fixed distance from a centre, measured along the surface.'],
    ],
    math: [
      [r`ds^2=du^2+g(u)^2dv^2\ \Rightarrow\ K=-\frac{g''}{g}`, 'Gaussian curvature of an orthogonal metric of this form.'],
      [r`C(\rho)=2\pi\rho-\frac{\pi}{3}K\rho^3+O(\rho^4)`, 'Circumference of a small geodesic circle.'],
    ],
    example: {
      title: 'Reading curvature from a metric',
      q: r`Find $K$ for $ds^2=du^2+\sin^2u\,dv^2$.`,
      a: r`$g=\sin u$, $g''=-\sin u$, so $K=-(-\sin u)/\sin u=1$: this is the unit sphere.`,
    },
    pitfall: [r`“Mean curvature is intrinsic too.”`, r`It is not: a flat sheet ($H=0$) rolled into a cylinder of radius 1 has $|H|=\tfrac12$, but the same $E$, $F$, $G$.`],
    extension: ['Gauss’s surveying', 'Gauss developed this theory while surveying the Kingdom of Hanover; he is said to have checked the angle sum of a large triangle of mountain peaks for signs that space itself is curved.'],
    checks: [
      { p: r`What is $K$ for $ds^2=du^2+\sin^2u\,dv^2$?`, hint: r`$K=-g''/g$.`, num: 1, tol: 0, why: 'The unit sphere.' },
      { p: r`And for $ds^2=du^2+\cosh^2u\,dv^2$?`, hint: r`$(\cosh u)''=\cosh u$.`, num: -1, tol: 0, why: r`$-\cosh u/\cosh u$.` },
    ],
    qs: [
      nq('application', r`What is $K$ for $ds^2=du^2+u^2dv^2$?`, 0, 0, r`$g''=0$: the flat plane in polar coordinates.`, 'Flat metrics'),
      nq('application', r`What is $K$ for $ds^2=du^2+4\sin^2(u/2)\,dv^2$?`, 0.25, 0, r`$g=2\sin(u/2)$, $g''=-\tfrac12\sin(u/2)$, so $K=\tfrac14$: a sphere of radius 2.`, 'Spheres of other radii'),
      nq('application', r`What is $K$ for $ds^2=du^2+\cosh^2(2u)\,dv^2$?`, -4, 0, r`$g''=4\cosh2u$, so $K=-4$.`, 'Constant negative curvature'),
      mc('concept', 'What does the Theorema Egregium say?', [
        ['Gaussian curvature can be computed from lengths measured on the surface alone', 'Correct.'],
        ['Mean curvature is intrinsic', 'Mean curvature is extrinsic.'],
        ['Every surface can be flattened', 'Only surfaces with K = 0 can, locally.'],
        ['The sphere has constant curvature', 'True, but not the theorem.'],
      ], 'K is intrinsic.', 'Theorema Egregium'),
      mc('transfer', 'Why does wrapping paper crumple when you wrap a football, but not when you wrap a cardboard tube?', [
        ['The tube has K = 0 like the paper, but the ball has K > 0, so no length-preserving wrap exists', 'Correct.'],
        ['The ball is bigger', 'Size is not the issue.'],
        ['Paper cannot bend in two directions at once by any amount', 'It can bend, but not without stretching where K ≠ 0.'],
        ['The tube is smoother', 'Both are smooth.'],
      ], 'Isometries preserve K.', 'Applications of the theorem'),
      mc('interpretation', 'Creatures living on a surface measure circles of radius ρ and find circumferences slightly less than 2πρ. What do they conclude?', [
        ['Their surface has positive Gaussian curvature', 'Correct: C = 2πρ − (π/3)Kρ³ + ….'],
        ['Their surface is flat', 'Flat surfaces give exactly 2πρ.'],
        ['Their surface has negative curvature', 'That gives circumferences larger than 2πρ.'],
        ['Their tape measure is wrong', 'The geometry predicts this.'],
      ], 'Curvature can be detected from inside.', 'Measuring curvature intrinsically'),
    ],
  },
  {
    id: 'dg-u3-3-4',
    title: 'Geodesics on Surfaces',
    core: r`A **geodesic** is a curve on a surface that is as straight as possible: its acceleration has no component tangent to the surface. Equivalently, its **geodesic curvature** $\kappa_g$ is zero. Short enough pieces of geodesics are the shortest paths between their endpoints.

In coordinates, a unit-speed geodesic solves the second-order equations
$$\ddot u^k+\sum_{i,j}\Gamma^k_{ij}\dot u^i\dot u^j=0,$$
with the Christoffel symbols $\Gamma^k_{ij}$ built from $E$, $F$, $G$ (topic 5.2). So geodesics are intrinsic: an isometry carries geodesics to geodesics.

Examples:
- in the plane: straight lines;
- on the sphere: **great circles**; two points with central angle $\theta$ are at distance $R\theta$;
- on the cylinder: straight lines on the unrolled sheet, so circles, rulings and helices.

**Clairaut’s relation**: on a surface of revolution, if $r$ is the distance from the axis and $\psi$ the angle between the geodesic and the parallel, then
$$r\cos\psi=\text{constant}.$$
A geodesic with constant $c$ never enters the region where $r<c$; it turns back where $r=c$.`,
    terms: [
      ['Geodesic', 'A curve with zero geodesic curvature: as straight as possible on the surface.'],
      ['Geodesic curvature', 'The part of a curve’s curvature tangent to the surface.'],
      ['Great circle', 'The intersection of a sphere with a plane through its centre.'],
      ['Clairaut’s relation', r`$r\cos\psi=$ constant along a geodesic of a surface of revolution.`],
    ],
    math: [
      [r`\ddot u^k+\Gamma^k_{ij}\dot u^i\dot u^j=0`, 'The geodesic equations.'],
      [r`d=R\arccos(\mathbf p\cdot\mathbf q/R^2)`, 'Distance on a sphere of radius R.'],
    ],
    example: {
      title: 'Over the pole',
      q: 'Two points on the unit sphere are at latitude 60° N, 180° apart in longitude. Compare the route along the parallel with the great-circle route.',
      a: r`Along the parallel: half a circle of radius $\cos60^\circ$, length $\pi/2\approx1.571$. The great circle goes over the pole: $30^\circ+30^\circ=\pi/3\approx1.047$.`,
    },
    pitfall: [r`“A geodesic is always the shortest path between its endpoints.”`, r`Only up to a point: the long way round a great circle is a geodesic but not the shortest path.`],
    extension: ['Flight routes', 'Long-haul flights follow great circles, which is why a flight from London to Los Angeles heads far north over Greenland or northern Canada: on a Mercator map the route looks curved, but it is the straightest path on the globe.'],
    checks: [
      { p: 'What is the distance on the unit sphere between two points on the equator 90° apart in longitude? (three decimals)', hint: 'Central angle times radius.', num: 1.571, tol: 0.001, why: r`$\pi/2$.` },
      { p: 'On a cylinder of radius 1, how long is the shortest path from (θ = 0, z = 0) to (θ = π, z = π)? (three decimals)', hint: 'Unroll the cylinder.', num: 4.443, tol: 0.001, why: r`$\sqrt{\pi^2+\pi^2}=\pi\sqrt2$.` },
    ],
    qs: [
      nq('application', 'Treating the Earth as a sphere of radius 6371 km, how far is the North Pole from a point at latitude 30° N, along the surface? (nearest km)', 6672, 1, r`Central angle $60^\circ=\pi/3$, so $6371\pi/3\approx6672$ km.`, 'Great-circle distance'),
      nq('application', r`On a surface of revolution a geodesic has $r\cos\psi=1$. What is the smallest distance from the axis it can reach?`, 1, 0, r`$\cos\psi\le1$ forces $r\ge1$.`, 'Clairaut’s relation'),
      nq('application', 'On the unit sphere, how long is the great-circle route between two points at latitude 60° N that are 180° apart in longitude? (three decimals)', 1.047, 0.001, r`Over the pole: $\pi/3$.`, 'Great circles over the pole'),
      mc('concept', 'Which curves on the unit sphere are geodesics?', [
        ['Great circles', 'Correct.'],
        ['All circles of latitude', 'Only the equator is a geodesic.'],
        ['Any circle', 'Small circles curve within the sphere.'],
        ['Spirals from pole to pole', 'They curve sideways.'],
      ], 'Geodesics on a sphere are great circles.', 'Geodesics on a sphere'),
      mc('transfer', 'An aircraft flies from Madrid to New York, which lie at roughly the same latitude. Why does the shortest route head north first?', [
        ['The great circle through the two cities bulges towards the pole', 'Correct: parallels other than the equator are not geodesics.'],
        ['To avoid storms', 'Weather matters, but geometry explains the general shape.'],
        ['Because the Earth spins', 'Rotation does not change the shortest path.'],
        ['The shortest route follows the parallel', 'The parallel is longer than the great circle.'],
      ], 'Shortest routes on a sphere are great circles.', 'Great-circle routes'),
      mc('interpretation', 'A geodesic on a cone of revolution comes in from far away, gets close to the tip, then goes back out. What does Clairaut’s relation explain?', [
        ['Its distance from the axis cannot drop below r cos ψ, so it turns back at that radius', 'Correct.'],
        ['Geodesics always pass through the tip', 'Most miss the tip.'],
        ['It turns back because of friction', 'Geodesics are pure geometry.'],
        ['The cone is not a surface of revolution', 'It is.'],
      ], 'Clairaut constants give turning radii.', 'Clairaut’s relation'),
    ],
  },
  {
    id: 'dg-u3-3-5',
    title: 'The Gauss–Bonnet Theorem',
    core: r`The **Gauss–Bonnet theorem** ties curvature to topology. For a region $R$ of a surface bounded by a piecewise smooth curve with exterior angles $\varepsilon_i$ at its corners,
$$\iint_R K\,dA+\int_{\partial R}\kappa_g\,ds+\sum_i\varepsilon_i=2\pi\chi(R),$$
where $\chi$ is the Euler characteristic ($1$ for a disc).

**Geodesic triangles.** The sides have $\kappa_g=0$ and the exterior angles are $\pi-\alpha_i$. For a triangle (a disc) this gives
$$\alpha_1+\alpha_2+\alpha_3=\pi+\iint_T K\,dA.$$
On the unit sphere the angle sum exceeds $\pi$ by the area: a triangle with three right angles (one-eighth of the sphere) has area $\pi/2$. In the hyperbolic plane ($K=-1$) the angle sum falls short of $\pi$ by the area.

**Closed surfaces.** Without boundary,
$$\iint_S K\,dA=2\pi\chi(S)=2\pi(2-2g)$$
for an orientable surface of genus $g$. So every sphere-shaped surface, however dented, has total curvature $4\pi$; every torus has $0$; a surface of genus 2 has $-4\pi$.

The theorem is remarkable because the left side is geometric and local, while the right side is topological and cannot change under deformation.`,
    terms: [
      ['Gauss–Bonnet theorem', r`$\iint K\,dA+\int\kappa_g\,ds+\sum\varepsilon_i=2\pi\chi$.`],
      ['Angle excess', r`$\alpha_1+\alpha_2+\alpha_3-\pi$ for a geodesic triangle, equal to $\iint K\,dA$.`],
      ['Total curvature', r`$\iint_SK\,dA$ over a closed surface.`],
      ['Genus', 'The number of handles of a closed orientable surface.'],
    ],
    math: [
      [r`\alpha_1+\alpha_2+\alpha_3=\pi+\iint_TK\,dA`, 'Gauss–Bonnet for a geodesic triangle.'],
      [r`\iint_SK\,dA=2\pi\chi(S)=4\pi(1-g)`, 'Gauss–Bonnet for a closed orientable surface.'],
    ],
    example: {
      title: 'An octant of the globe',
      q: 'The triangle with vertices at the North Pole and two points on the equator 90° apart has three right angles. What is its area on the unit sphere?',
      a: r`Angle excess $3\cdot\frac\pi2-\pi=\frac\pi2\approx1.571$, which is one-eighth of $4\pi$.`,
    },
    pitfall: [r`“A bumpier sphere has more total curvature.”`, r`Bumps add positive and negative curvature in equal amounts: every surface homeomorphic to a sphere has $\iint K\,dA=4\pi$.`],
    extension: ['The hairy ball theorem', 'Together with the Poincaré–Hopf theorem (topic 4.2), Gauss–Bonnet shows that every smooth vector field on a sphere has a zero, because the indices must add up to χ = 2.'],
    checks: [
      { p: 'What is the area of a geodesic triangle with three right angles on the unit sphere? (three decimals)', hint: 'Angle excess.', num: 1.571, tol: 0.001, why: r`$3\pi/2-\pi=\pi/2$.` },
      { p: 'What is the total Gaussian curvature of a torus?', hint: 'χ = 0.', num: 0, tol: 0, why: r`$2\pi\cdot0$.` },
    ],
    qs: [
      nq('application', 'What is the total Gaussian curvature of a sphere of radius 7? (three decimals)', 12.566, 0.001, r`Always $4\pi$.`, 'Total curvature of a sphere'),
      nq('application', 'A geodesic triangle on the unit sphere has area 0.5. What is its angle sum in radians? (three decimals)', 3.642, 0.001, r`$\pi+0.5$.`, 'Angle excess'),
      nq('application', 'What is the total Gaussian curvature of a closed orientable surface of genus 2? (three decimals)', -12.566, 0.001, r`$2\pi(2-4)=-4\pi$.`, 'Total curvature and genus'),
      mc('concept', 'Why does the total curvature of a surface not change when you dent it?', [
        ['It equals 2πχ, and denting does not change the topology', 'Correct.'],
        ['Denting does not change K anywhere', 'It does change K locally.'],
        ['Dents have zero curvature', 'They have both signs of curvature.'],
        ['It does change', 'Gauss–Bonnet forbids it.'],
      ], 'Total curvature is topological.', 'Gauss–Bonnet'),
      mc('transfer', 'A surveyor measures a huge triangle of mountain peaks and finds its angles add up to slightly more than 180°. What can be concluded?', [
        ['The surface the triangle lies on has positive curvature, here the Earth’s', 'Correct: excess equals the integral of K.'],
        ['The instruments must be wrong', 'A sphere predicts this excess.'],
        ['The triangle is not closed', 'It is closed.'],
        ['The curvature is negative', 'That would give a deficit.'],
      ], 'Angle excess measures enclosed curvature.', 'Geodesic triangles'),
      mc('interpretation', 'Every geodesic triangle in a surface has angle sum less than π. What does this say about the surface?', [
        ['Its Gaussian curvature is negative (at least on average over each triangle)', 'Correct.'],
        ['It is a sphere', 'Spheres give excess.'],
        ['It is flat', 'Flat triangles sum to exactly π.'],
        ['It is not orientable', 'Orientability is not involved.'],
      ], 'Angle deficit means negative curvature.', 'Reading curvature from triangles'),
    ],
  },
];
