import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * General Relativity Units 1–3: tensor fundamentals, curved spacetime and
 * the field equations. Constants: G = 6.674 × 10⁻¹¹ N m²/kg²,
 * c = 2.998 × 10⁸ m/s, M☉ = 1.989 × 10³⁰ kg, M⊕ = 5.972 × 10²⁴ kg,
 * R⊕ = 6371 km, R☉ = 6.957 × 10⁸ m, g = 9.8 m/s². Signature (− + + +).
 */
export const grA: NoteSpec[] = [
  {
    id: 'gr-u1-1-1',
    title: 'Manifolds and Coordinates',
    core: r`**A manifold.** A manifold is a space that looks like ordinary $\mathbb R^n$ in a small enough neighbourhood of every point, even if its overall shape is curved or closed. The surface of a sphere is a 2-dimensional manifold; spacetime is a 4-dimensional one.

**Charts and atlases.** A coordinate chart is a smooth, one-to-one map from part of the manifold to part of $\mathbb R^n$. One chart is often not enough: latitude and longitude fail at the poles, where the longitude is undefined. An atlas is a set of overlapping charts covering everything, with smooth changes of coordinates where they overlap. Stereographic projection from the north pole maps a point at polar angle $\theta$ to a plane radius
$$R=\cot\frac\theta2,$$
and covers every point except the north pole itself.

**Coordinate changes.** Going from $(x,y)$ to polar $(r,\theta)$ with $x=r\cos\theta$, $y=r\sin\theta$ has Jacobian matrix $\partial(x,y)/\partial(r,\theta)$ with determinant $r$. The area element becomes $dx\,dy=r\,dr\,d\theta$; in three dimensions, $dV=r^2\sin\theta\,dr\,d\theta\,d\phi$.

**Coordinate singularities.** Where a Jacobian vanishes, as at $r=0$, the coordinates misbehave though the space itself is perfectly smooth. Telling coordinate trouble from real singularities is a recurring theme of the course (topic 4.2).

**Physics is coordinate-free.** Lengths, angles and proper times do not depend on the chart. General relativity is built so that its equations hold in every coordinate system: the principle of general covariance.`,
    terms: [
      ['Manifold', 'A space that is locally like ℝⁿ, such as a sphere or spacetime.'],
      ['Coordinate chart', 'A smooth one-to-one map from part of a manifold to part of ℝⁿ.'],
      ['Atlas', 'A set of overlapping charts that together cover the manifold.'],
      ['Jacobian', 'The matrix of partial derivatives of one set of coordinates with respect to another.'],
      ['Coordinate singularity', 'A place where the coordinates fail although the space is smooth.'],
    ],
    math: [
      [r`dx\,dy=r\,dr\,d\theta`, 'Area element in polar coordinates.'],
      [r`dV=r^2\sin\theta\,dr\,d\theta\,d\phi`, 'Volume element in spherical coordinates.'],
      [r`R=\cot(\theta/2)`, 'Stereographic projection of the unit sphere.'],
    ],
    example: {
      title: 'Polar coordinates of a point',
      q: r`Find $(r,\theta)$ for the point $(x,y)=(3,4)$.`,
      a: r`$r=\sqrt{9+16}=5$, $\theta=\arctan(4/3)\approx53.13°$.`,
    },
    pitfall: ['“The poles of the Earth are special places, because longitude breaks down there.”', 'Nothing physical happens at the poles; only the chart fails. Another chart (say, rotated) covers them smoothly.'],
    extension: ['Why two charts for a sphere', 'No single chart can cover the whole sphere: a compact surface cannot be mapped one-to-one and continuously onto an open part of the plane. Two stereographic projections, from opposite poles, are enough.'],
    checks: [
      { p: 'What is the Jacobian determinant of polar coordinates at r = 3?', hint: r`$\det\partial(x,y)/\partial(r,\theta)=r$.`, num: 3, tol: 0.001, why: 'The determinant is r = 3.' },
      { p: 'What is the polar angle θ of the point (3, 4), in degrees? Two decimals.', hint: 'θ = arctan(y/x).', num: 53.13, tol: 0.01, why: 'arctan(4/3) ≈ 53.13°.' },
    ],
    qs: [
      nq('application', 'Stereographic projection from the north pole of a unit sphere sends a point at polar angle 60° to what plane radius? Three decimals.', 1.732, 0.001, r`$\cot30°=\sqrt3\approx1.732$.`, 'Coordinate chart'),
      nq('application', 'What is the spherical volume factor r² sin θ at r = 2, θ = 30°?', 2, 0.001, r`$4\times0.5=2$.`, 'Jacobian'),
      nq('application', 'Two points on the equator of a unit sphere differ by 90° in longitude. How long is the equator arc between them? Four decimals.', 1.5708, 0.0001, r`$\pi/2$.`, 'Manifold'),
      mc('concept', 'Why does general relativity insist on equations that hold in every coordinate system?', [
        ['Coordinates are labels; physical results must not depend on the choice', 'Correct.'],
        ['Because spacetime has no coordinates at all', 'Coordinates exist locally; they are just not unique.'],
        ['Because only Cartesian coordinates are allowed', 'Curved spaces generally have no global Cartesian coordinates.'],
        ['To make the equations simpler to solve', 'Covariance is about meaning, not convenience.'],
      ], 'General covariance makes the laws independent of the chart.', 'Coordinate chart'),
      mc('transfer', 'Polar coordinates fail at r = 0. Does the plane have a singularity there?', [
        ['No: it is a coordinate singularity; Cartesian coordinates are fine there', 'Correct.'],
        ['Yes: the area element vanishes, so the plane is torn', 'The area element is a property of the chart.'],
        ['Yes: θ is undefined, so the point does not exist', 'The point exists; its label is ambiguous.'],
        ['It depends on the radius of the circle', 'There is no circle involved.'],
      ], 'The same distinction separates the Schwarzschild horizon from the true singularity.', 'Coordinate singularity'),
      mc('interpretation', 'A map of the whole Earth on one flat sheet always tears or repeats somewhere. What does that show?', [
        ['A sphere needs more than one chart: an atlas', 'Correct.'],
        ['The Earth is not a manifold', 'It is a 2-dimensional manifold.'],
        ['Map-makers use the wrong projections', 'Every projection has this problem.'],
        ['The Earth is flat locally, so the sheet must be curved', 'The sheet is flat; the sphere is what is curved.'],
      ], 'Charts are local; the atlas covers the whole.', 'Atlas'),
    ],
  },
  {
    id: 'gr-u1-1-2',
    title: 'Tensors',
    core: r`**Vectors and one-forms.** At each point a manifold has a tangent space of vectors $V^\mu$ (upper index) and a dual space of one-forms $\omega_\mu$ (lower index). The gradient of a function is a one-form. Under a coordinate change they transform oppositely:
$$V'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}V^\nu,\qquad\omega'_\mu=\frac{\partial x^\nu}{\partial x'^\mu}\omega_\nu.$$
A repeated upper and lower index is summed (Einstein convention).

**Tensors.** A tensor of rank $(k,l)$ has $k$ upper and $l$ lower indices and transforms with one factor per index. In 4 dimensions a rank-3 tensor has $4^3=64$ components. Symmetry cuts this down: a symmetric rank-2 tensor has $n(n+1)/2=10$ independent components, an antisymmetric one $n(n-1)/2=6$.

**Contraction and invariants.** Contracting an upper with a lower index gives a tensor of lower rank; contracting everything gives a scalar, the same in every frame. With the Minkowski metric $\eta_{\mu\nu}=\operatorname{diag}(-1,1,1,1)$ and $c=1$, the four-vector $(t,x,y,z)=(5,3,0,0)$ has $\eta_{\mu\nu}V^\mu V^\nu=-25+9=-16$.

**Lorentz transformations.** In special relativity the coordinate changes that keep $\eta$ fixed are Lorentz transformations. A boost with speed $v$ mixes $t$ and $x$ with $\gamma=1/\sqrt{1-v^2/c^2}$; a particle at rest has four-velocity $(c,0,0,0)$, which a boost turns into $\gamma(c,v,0,0)$.

**Why tensors.** If a tensor equation holds in one coordinate system, it holds in all. That is why the laws of physics are written as tensor equations.`,
    terms: [
      ['Tangent vector', 'A vector V^μ at a point, transforming with ∂x′/∂x.'],
      ['One-form', 'A dual vector ω_μ, transforming with ∂x/∂x′; a gradient is one.'],
      ['Tensor', 'A multilinear object with upper and lower indices, one transformation factor per index.'],
      ['Index contraction', 'Summing an upper index with a lower one, lowering the rank by two.'],
      ['Lorentz transformation', 'A coordinate change of flat spacetime that leaves η unchanged.'],
    ],
    math: [
      [r`V'^\mu=\frac{\partial x'^\mu}{\partial x^\nu}V^\nu`, 'Vector transformation.'],
      [r`\omega'_\mu=\frac{\partial x^\nu}{\partial x'^\mu}\omega_\nu`, 'One-form transformation.'],
      [r`\eta_{\mu\nu}=\operatorname{diag}(-1,1,1,1)`, 'Minkowski metric.'],
    ],
    example: {
      title: 'A boosted four-velocity',
      q: r`A particle at rest is seen from a frame moving at $0.6c$. What is the time component of its four-velocity, in units of $c$?`,
      a: r`$\gamma=1/\sqrt{1-0.36}=1.25$, so $U^0=1.25c$.`,
    },
    pitfall: ['“A tensor is just a matrix of numbers.”', 'A tensor is defined by how its components transform; a matrix of numbers in one frame may not be a tensor at all.'],
    extension: ['Abstract index notation', 'Indices can be read as slots rather than components; T^a_b then names the tensor itself, independent of any basis.'],
    checks: [
      { p: 'What is γ for v = 0.6c?', hint: r`$\gamma=1/\sqrt{1-v^2/c^2}$.`, num: 1.25, tol: 0.001, why: '1/0.8 = 1.25.' },
      { p: 'How many components does a rank-3 tensor have in 4 dimensions?', hint: '4 choices for each index.', num: 64, tol: 0.01, why: '4³ = 64.' },
    ],
    qs: [
      nq('application', 'How many independent components does a symmetric rank-2 tensor have in 4 dimensions?', 10, 0.01, r`$4\times5/2=10$.`, 'Tensor'),
      nq('application', 'How many independent components does an antisymmetric rank-2 tensor have in 4 dimensions?', 6, 0.01, r`$4\times3/2=6$.`, 'Tensor'),
      nq('application', 'With η = diag(−1, 1, 1, 1) and c = 1, what is η_{μν}V^μV^ν for V = (5, 3, 0, 0)?', -16, 0.001, r`$-25+9=-16$.`, 'Index contraction'),
      mc('concept', 'Why are the laws of physics written as tensor equations?', [
        ['A tensor equation true in one frame is true in every frame', 'Correct.'],
        ['Tensors are easier to compute with than numbers', 'They are often harder.'],
        ['Because only tensors can be measured', 'Measurements give scalars, which are rank-0 tensors.'],
        ['Because tensors never change under coordinate changes', 'Components change; the equation keeps its form.'],
      ], 'Both sides transform the same way, so equality survives.', 'Tensor'),
      mc('transfer', 'In polar coordinates the gradient of f = r² has components (2r, 0). What are they in the plane’s Cartesian coordinates at (x, y)?', [
        ['(2x, 2y)', 'Correct: transform the one-form, or differentiate x² + y² directly.'],
        ['(2r, 0) unchanged', 'Components change with the coordinates.'],
        ['(x, y)', 'A factor of 2 is missing.'],
        ['(2r cos θ, 0)', 'The y component is not zero.'],
      ], 'One-forms transform with ∂x/∂x′.', 'One-form'),
      mc('interpretation', 'Two observers moving relative to each other disagree about the energy of a particle but agree about m²c⁴ = E² − p²c². Why?', [
        ['m²c⁴ is a contraction of the four-momentum with itself: a scalar', 'Correct.'],
        ['One of them is measuring wrongly', 'Both are right in their own frames.'],
        ['Energy is a scalar', 'Energy is one component of a four-vector.'],
        ['Mass changes with speed, but not in this combination', 'The invariant mass does not change.'],
      ], 'Full contractions are frame-independent.', 'Index contraction'),
    ],
  },
  {
    id: 'gr-u1-1-3',
    title: 'Covariant Derivative',
    core: r`**Why ordinary derivatives fail.** The partial derivatives $\partial_\mu V^\nu$ do not form a tensor in curved coordinates, because the basis vectors themselves change from point to point. In polar coordinates the unit vector $\hat r$ turns as $\theta$ changes, even in a flat plane.

**The covariant derivative.** Adding a correction fixes this:
$$\nabla_\mu V^\nu=\partial_\mu V^\nu+\Gamma^\nu_{\mu\lambda}V^\lambda,\qquad\nabla_\mu\omega_\nu=\partial_\mu\omega_\nu-\Gamma^\lambda_{\mu\nu}\omega_\lambda.$$
With a metric, the Christoffel symbols are
$$\Gamma^\lambda_{\mu\nu}=\tfrac12g^{\lambda\sigma}(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu}).$$

**Polar coordinates.** For $ds^2=dr^2+r^2d\theta^2$ the only non-zero symbols are
$$\Gamma^r_{\theta\theta}=-r,\qquad\Gamma^\theta_{r\theta}=\Gamma^\theta_{\theta r}=\frac1r.$$
On a sphere of radius $R$, $ds^2=R^2(d\theta^2+\sin^2\theta\,d\phi^2)$, they are $\Gamma^\theta_{\phi\phi}=-\sin\theta\cos\theta$ and $\Gamma^\phi_{\theta\phi}=\cot\theta$.

**Parallel transport.** A vector is parallel-transported along a curve when $\nabla$ of it along the curve vanishes. In flat space this keeps it pointing the same way. On a curved surface, a vector carried round a closed loop comes back rotated: carried round a circle of colatitude $\theta$ on a sphere, it turns by
$$\alpha=2\pi(1-\cos\theta),$$
the solid angle the loop encloses. This rotation (holonomy) is the signature of curvature (topic 2.3).`,
    terms: [
      ['Covariant derivative', '∇_μ, the derivative that turns tensors into tensors on a curved manifold.'],
      ['Christoffel symbols', 'Γ^λ_μν, the connection coefficients built from derivatives of the metric.'],
      ['Parallel transport', 'Carrying a vector along a curve with zero covariant derivative.'],
      ['Holonomy', 'The rotation of a vector parallel-transported round a closed loop.'],
      ['Connection', 'The rule that compares vectors at nearby points; here the Levi-Civita connection.'],
    ],
    math: [
      [r`\nabla_\mu V^\nu=\partial_\mu V^\nu+\Gamma^\nu_{\mu\lambda}V^\lambda`, 'Covariant derivative of a vector.'],
      [r`\Gamma^\lambda_{\mu\nu}=\tfrac12g^{\lambda\sigma}(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu})`, 'Christoffel symbols.'],
      [r`\alpha=2\pi(1-\cos\theta)`, 'Holonomy round a circle of colatitude θ on a unit sphere.'],
    ],
    example: {
      title: 'A Christoffel symbol in polar coordinates',
      q: r`Compute $\Gamma^r_{\theta\theta}$ for $ds^2=dr^2+r^2d\theta^2$.`,
      a: r`$\Gamma^r_{\theta\theta}=-\tfrac12g^{rr}\partial_rg_{\theta\theta}=-\tfrac12\cdot2r=-r$.`,
    },
    pitfall: ['“Non-zero Christoffel symbols mean the space is curved.”', 'Polar coordinates on a flat plane have non-zero symbols. Curvature is measured by the Riemann tensor, not by Γ.'],
    extension: ['Foucault’s pendulum', 'A pendulum’s swing plane is parallel-transported round its latitude circle each day; it returns rotated by 2π sin(latitude), the same holonomy formula.'],
    checks: [
      { p: 'In polar coordinates, what is Γ^r_θθ at r = 2?', hint: r`$\Gamma^r_{\theta\theta}=-r$.`, num: -2, tol: 0.001, why: '−r = −2.' },
      { p: 'In polar coordinates, what is Γ^θ_rθ at r = 4?', hint: r`$\Gamma^\theta_{r\theta}=1/r$.`, num: 0.25, tol: 0.0001, why: '1/4.' },
    ],
    qs: [
      nq('application', 'On a unit sphere, what is Γ^θ_φφ = −sin θ cos θ at θ = 60°? Four decimals.', -0.433, 0.0001, r`$-0.8660\times0.5$.`, 'Christoffel symbols'),
      nq('application', 'On a unit sphere, what is Γ^φ_θφ = cot θ at θ = 60°? Four decimals.', 0.5774, 0.0001, r`$\cot60°=1/\sqrt3$.`, 'Christoffel symbols'),
      nq('application', 'A vector is parallel-transported round the circle of colatitude 60° on a sphere. By how many degrees does it turn?', 180, 0.01, r`$2\pi(1-0.5)=\pi$ rad.`, 'Holonomy'),
      mc('concept', 'Why is ∂_μV^ν not a tensor in general coordinates?', [
        ['It ignores how the basis vectors change from point to point', 'Correct.'],
        ['Because derivatives are never tensors', 'The gradient of a scalar is a tensor.'],
        ['Because V^ν is not a tensor', 'V^ν is a tensor; its partial derivative is the problem.'],
        ['Because the metric is not constant', 'Even without a metric the partial derivative fails.'],
      ], 'The Γ term corrects for the turning basis.', 'Covariant derivative'),
      mc('transfer', 'A vector is carried round a small loop on a flat plane in polar coordinates. How much does it rotate?', [
        ['Not at all: the plane is flat', 'Correct.'],
        ['By an angle set by Γ^r_θθ', 'The Γs are non-zero, but the plane has no curvature.'],
        ['By 2π', 'It returns unchanged.'],
        ['It depends on the coordinates used', 'Holonomy is coordinate-independent.'],
      ], 'Holonomy measures curvature, which a flat plane lacks.', 'Parallel transport'),
      mc('interpretation', 'A pendulum at the North Pole turns its swing plane once a day; one at the equator does not turn. How does that fit parallel transport?', [
        ['Parallel transport round the latitude circle turns the plane by 2π sin(latitude) a day: a full turn at the pole, none at the equator', 'Correct.'],
        ['The pendulum is pushed by the Earth’s magnetic field', 'Magnetism plays no part.'],
        ['Gravity is stronger at the poles', 'The small change in g is irrelevant.'],
        ['The pendulum is broken at the equator', 'It works; its plane simply does not rotate.'],
      ], 'The rotation per day is 2π sin(latitude).', 'Holonomy'),
    ],
  },
  {
    id: 'gr-u2-2-1',
    title: 'Metric and Geodesics',
    core: r`**The metric.** The metric tensor $g_{\mu\nu}$ turns coordinate steps into physical distances and times:
$$ds^2=g_{\mu\nu}\,dx^\mu dx^\nu.$$
On a plane in polar coordinates $ds^2=dr^2+r^2d\theta^2$, so a circle of radius $r$ has length $2\pi r$. In flat spacetime $ds^2=-c^2dt^2+dx^2+dy^2+dz^2$.

**Proper time.** Along a timelike path, the time a clock carried on it records is
$$\tau=\int\sqrt{-ds^2}/c=\int\sqrt{1-v^2/c^2}\,dt.$$
A twin who travels at $0.8c$ for 10 years of Earth time ages only 6 years. Between events $\Delta t=5$ yr and $\Delta x=3$ light-years apart, the straight path has $\tau=\sqrt{25-9}=4$ yr. Even the ISS, at 7.66 km/s, loses about 10 ms a year relative to a clock at rest (ignoring gravity).

**Geodesics.** A geodesic is the straightest possible path: its tangent is parallel-transported along itself,
$$\frac{d^2x^\lambda}{d\tau^2}+\Gamma^\lambda_{\mu\nu}\frac{dx^\mu}{d\tau}\frac{dx^\nu}{d\tau}=0.$$
On a sphere geodesics are great circles; two points on the Earth’s equator 60° apart are $6371\times\pi/3\approx6672$ km apart along it.

**Longest, not shortest.** In space a geodesic is the shortest path. In spacetime a timelike geodesic is the path of *greatest* proper time: the stay-at-home twin, in free fall, ages most. Freely falling bodies follow timelike geodesics; light follows null geodesics ($ds^2=0$).`,
    terms: [
      ['Metric', 'g_μν, which gives distances and times through ds² = g_μν dx^μ dx^ν.'],
      ['Proper time', 'The time recorded by a clock along its own path, τ = ∫√(−ds²)/c.'],
      ['Geodesic', 'A path whose tangent is parallel-transported along itself; straightest path.'],
      ['Geodesic equation', 'd²x/dτ² + Γ (dx/dτ)(dx/dτ) = 0.'],
      ['Null geodesic', 'The path of light, with ds² = 0.'],
    ],
    math: [
      [r`ds^2=g_{\mu\nu}dx^\mu dx^\nu`, 'Line element.'],
      [r`\tau=\int\sqrt{1-v^2/c^2}\,dt`, 'Proper time in flat spacetime.'],
      [r`\ddot x^\lambda+\Gamma^\lambda_{\mu\nu}\dot x^\mu\dot x^\nu=0`, 'Geodesic equation.'],
    ],
    example: {
      title: 'The travelling twin',
      q: r`A twin travels at $0.8c$ for 10 years of Earth time. How much does the twin age?`,
      a: r`$\tau=10\sqrt{1-0.64}=6$ years.`,
    },
    pitfall: ['“Free fall is the path of least time, like light in optics.”', 'Timelike geodesics maximise proper time; it is the accelerated, non-geodesic path that ages less.'],
    extension: ['Fermat and Einstein', 'Light rays extremise travel time (Fermat); in GR they are null geodesics, and the same variational idea, applied to proper time, gives the motion of matter.'],
    checks: [
      { p: 'A twin travels at 0.8c for 10 years of Earth time. How many years does the twin age?', hint: r`$\tau=t\sqrt{1-v^2/c^2}$.`, num: 6, tol: 0.001, why: '10 × 0.6 = 6.' },
      { p: 'Two points on the Earth’s equator are 60° apart in longitude. How far apart are they along the equator, in km? One decimal.', hint: 'Arc = Rθ with R = 6371 km.', num: 6671.7, tol: 0.5, why: '6371 × π/3 ≈ 6671.7 km.' },
    ],
    qs: [
      nq('application', 'With ds² = dr² + r²dθ², what is the length of the circle r = 2? Three decimals.', 12.566, 0.001, r`$\int_0^{2\pi}r\,d\theta=4\pi$.`, 'Metric'),
      nq('application', 'Two events are 5 years and 3 light-years apart. What proper time does a clock moving straight between them record, in years?', 4, 0.001, r`$\sqrt{25-9}=4$.`, 'Proper time'),
      nq('application', 'How many milliseconds per year does a clock at 7.66 km/s lose relative to one at rest (special relativity only)? Two decimals.', 10.3, 0.01, r`$\tfrac12(v/c)^2\times3.156\times10^7$ s $\approx10.3$ ms.`, 'Proper time'),
      mc('concept', 'Why do free-falling bodies follow geodesics in GR?', [
        ['Gravity is not a force but the geometry; with no other forces, a body goes as straight as spacetime allows', 'Correct.'],
        ['Because gravity pulls them along geodesics', 'In GR there is no gravitational force to do the pulling.'],
        ['Because geodesics are the shortest paths', 'Timelike geodesics maximise proper time.'],
        ['Only light follows geodesics', 'Free massive bodies do too, along timelike geodesics.'],
      ], 'The geodesic equation replaces Newton’s second law with gravity.', 'Geodesic'),
      mc('transfer', 'An aircraft flies from Istanbul to New York along a great circle. Why does it head far north on a flat map?', [
        ['The great circle is the geodesic on the sphere, which a flat map distorts', 'Correct.'],
        ['To avoid the jet stream', 'Winds matter, but the geometry is the main reason.'],
        ['Because the Earth rotates', 'Rotation does not change the shortest path.'],
        ['Because geodesics avoid the equator', 'Geodesics can cross the equator.'],
      ], 'Charts distort geodesics; the metric does not.', 'Geodesic'),
      mc('interpretation', 'Of two clocks that start and end together, one stays in free fall and one fires rockets. Which shows more elapsed time?', [
        ['The free-falling one: it follows a geodesic, which maximises proper time', 'Correct.'],
        ['The rocket one: it travelled farther', 'Distance in space is not the measure.'],
        ['Both show the same time', 'Proper time depends on the path.'],
        ['It depends on which one is “really” moving', 'Acceleration, not relative motion, breaks the symmetry.'],
      ], 'This resolves the twin paradox.', 'Proper time'),
    ],
  },
  {
    id: 'gr-u2-2-2',
    title: 'Equivalence Principle',
    core: r`**The weak equivalence principle.** All bodies fall with the same acceleration in a gravitational field, whatever their composition: inertial and gravitational mass are equal. Torsion-balance and space experiments test this to about one part in $10^{15}$.

**Einstein’s version.** In a small, freely falling laboratory, the laws of physics are those of special relativity: gravity can be transformed away locally. Conversely, a laboratory accelerating at $g$ in empty space is locally indistinguishable from one at rest on a planet.

**Light bends.** A light beam crossing an accelerating box of width $L$ takes time $L/c$, during which the floor rises $\tfrac12g(L/c)^2$: for 1 m at $g=9.8$ m/s² that is $5.5\times10^{-17}$ m. By equivalence, gravity bends light too.

**Clocks run slow lower down.** A clock lower in a gravitational potential runs slow relative to a higher one by
$$\frac{\Delta f}{f}=\frac{\Delta\Phi}{c^2}\approx\frac{gh}{c^2}.$$
Pound and Rebka (1959) measured this over 22.5 m: $2.45\times10^{-15}$.

**GPS.** Satellites at 26 571 km from the Earth’s centre sit higher in the potential and gain $\frac{GM}{c^2}\left(\frac1{R_\oplus}-\frac1r\right)\approx45.7\ \mu$s a day. Their 3.87 km/s orbital speed costs about 7.2 μs a day. The net gain of about 38.5 μs a day would build a ranging error of some 11 km per day if uncorrected.`,
    terms: [
      ['Equivalence principle', 'Locally, free fall cancels gravity and a uniform field is equivalent to acceleration.'],
      ['Inertial mass', 'The mass that resists acceleration, equal to the gravitational mass.'],
      ['Gravitational redshift', 'The fractional frequency shift Δf/f = ΔΦ/c² between heights.'],
      ['Local inertial frame', 'A freely falling frame small enough that tidal effects are negligible.'],
      ['Gravitational time dilation', 'Clocks deeper in a potential run slower.'],
    ],
    math: [
      [r`\Delta f/f=\Delta\Phi/c^2\approx gh/c^2`, 'Gravitational frequency shift.'],
      [r`\frac{\Delta\tau}{\tau}=\frac{GM}{c^2}\left(\frac1{R}-\frac1r\right)`, 'Rate difference between two radii.'],
      [r`\Delta y=\tfrac12g(L/c)^2`, 'Drop of light across an accelerating box.'],
    ],
    example: {
      title: 'Pound–Rebka',
      q: r`What fractional shift is expected over a height of 22.5 m?`,
      a: r`$gh/c^2=9.8\times22.5/(2.998\times10^8)^2\approx2.45\times10^{-15}$.`,
    },
    pitfall: ['“The equivalence principle says gravity is the same as acceleration everywhere.”', 'Only locally: over larger regions tidal effects (curvature) reveal real gravity, which no acceleration can remove.'],
    extension: ['Optical clocks', 'Modern atomic clocks detect the gravitational shift over a height difference of a few centimetres.'],
    checks: [
      { p: 'What is gh/c² over 22.5 m, in units of 10⁻¹⁵? Two decimals.', hint: 'g = 9.8 m/s².', num: 2.45, tol: 0.01, why: '≈ 2.45 × 10⁻¹⁵.' },
      { p: 'How many microseconds a day does a GPS clock at r = 26 571 km gain from the potential alone? One decimal.', hint: r`$\frac{GM_\oplus}{c^2}(1/R_\oplus-1/r)\times86\,400$ s.`, num: 45.7, tol: 0.1, why: '≈ 45.7 μs/day.' },
    ],
    qs: [
      nq('application', 'How many microseconds a day does a GPS clock moving at 3.874 km/s lose from its speed? One decimal.', 7.2, 0.1, r`$\tfrac12(v/c)^2\times86\,400$ s $\approx7.2$ μs.`, 'Gravitational time dilation'),
      nq('application', 'What is the net daily gain of a GPS clock, in μs? One decimal.', 38.5, 0.2, r`$45.7-7.2$.`, 'Gravitational time dilation'),
      nq('application', 'Light crosses a 1 m box accelerating at 9.8 m/s². How far does the floor rise meanwhile, in units of 10⁻¹⁷ m? Two decimals.', 5.45, 0.01, r`$\tfrac12g(1/c)^2\approx5.45\times10^{-17}$ m.`, 'Equivalence principle'),
      mc('concept', 'Why can gravity be transformed away locally but not globally?', [
        ['Free fall cancels a uniform field, but tidal differences across a region remain', 'Correct.'],
        ['Because gravity is very weak', 'Strength does not matter.'],
        ['Because only small objects feel gravity', 'All objects feel it.'],
        ['It can be transformed away everywhere', 'Tides cannot.'],
      ], 'Tidal effects are curvature.', 'Local inertial frame'),
      mc('transfer', 'A clock is taken from sea level to a mountain 3000 m high for a year. What happens?', [
        ['It gains about 10 μs relative to sea level', 'Correct: gh/c² × 1 year ≈ 3.3 × 10⁻¹³ × 3.16 × 10⁷ s.'],
        ['It loses about 10 μs', 'Higher clocks run faster.'],
        ['Nothing measurable', 'Modern clocks measure far smaller shifts.'],
        ['It gains about a second', 'The effect is much smaller.'],
      ], 'Δτ/τ = gh/c².', 'Gravitational redshift'),
      mc('interpretation', 'If GPS ignored relativity, positions would drift by about 11 km a day. What does that show?', [
        ['Both gravitational and speed effects on time are real and large enough to matter in daily technology', 'Correct.'],
        ['GPS satellites are badly built', 'They are corrected for relativity.'],
        ['Only special relativity matters for GPS', 'The gravitational term is the larger one.'],
        ['Relativity only matters near black holes', 'It matters in your phone.'],
      ], '38.5 μs × c ≈ 11.5 km.', 'Gravitational time dilation'),
    ],
  },
  {
    id: 'gr-u2-2-3',
    title: 'Riemann Curvature',
    core: r`**Curvature as failure to commute.** Covariant derivatives in different directions do not commute on a curved manifold:
$$[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma.$$
The Riemann tensor $R^\rho{}_{\sigma\mu\nu}$ vanishes everywhere only for flat space, whatever coordinates are used. Its contractions are the Ricci tensor $R_{\mu\nu}=R^\lambda{}_{\mu\lambda\nu}$ and the Ricci scalar $R=g^{\mu\nu}R_{\mu\nu}$.

**Counting.** Its symmetries leave $n^2(n^2-1)/12$ independent components: 1 in two dimensions, 6 in three and 20 in four. In two dimensions everything is fixed by the scalar: a sphere of radius $a$ has $R=2/a^2$ (for the Earth, $4.9\times10^{-14}$ m⁻²).

**Holonomy and angle excess.** On a surface, a vector carried round a small loop turns by the integral of the Gaussian curvature $K=R/2$ over the enclosed area. A geodesic triangle on a sphere of radius $a$ has angle sum $\pi+A/a^2$: a triangle of area 0.5 on a unit sphere exceeds 180° by 0.5 rad, about 28.6°.

**Geodesic deviation.** Nearby free-falling particles accelerate relative to one another:
$$\frac{D^2\xi^\mu}{d\tau^2}=-R^\mu{}_{\nu\rho\sigma}U^\nu\xi^\rho U^\sigma.$$
This is the tidal effect. Near a mass $M$, two particles $\xi$ apart radially separate at $2GM\xi/r^3$; for 2 m at the Earth’s surface, $6.2\times10^{-6}$ m/s².`,
    terms: [
      ['Riemann tensor', 'R^ρ_σμν, which measures how covariant derivatives fail to commute; zero only for flat space.'],
      ['Ricci tensor', 'R_μν, the contraction R^λ_μλν.'],
      ['Ricci scalar', 'R = g^μν R_μν; 2/a² for a sphere of radius a.'],
      ['Geodesic deviation', 'The relative acceleration of nearby geodesics, set by the Riemann tensor.'],
      ['Tidal acceleration', 'The stretching of a falling body, 2GMξ/r³ radially.'],
    ],
    math: [
      [r`[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma`, 'Definition of the Riemann tensor.'],
      [r`N=n^2(n^2-1)/12`, 'Number of independent components.'],
      [r`\frac{D^2\xi^\mu}{d\tau^2}=-R^\mu{}_{\nu\rho\sigma}U^\nu\xi^\rho U^\sigma`, 'Geodesic deviation.'],
    ],
    example: {
      title: 'Curvature of a ball',
      q: r`What is the Ricci scalar of a sphere of radius 2?`,
      a: r`$R=2/a^2=2/4=0.5$.`,
    },
    pitfall: ['“A cylinder is curved, so its Riemann tensor is non-zero.”', 'A cylinder can be unrolled flat without stretching: its intrinsic curvature is zero. Riemann measures intrinsic, not embedding, curvature.'],
    extension: ['Weyl and Ricci', 'In four dimensions the 20 components split into 10 in the Ricci tensor (fixed by matter through Einstein’s equations) and 10 in the Weyl tensor (free: tides and gravitational waves in vacuum).'],
    checks: [
      { p: 'How many independent components does the Riemann tensor have in 4 dimensions?', hint: 'n²(n² − 1)/12.', num: 20, tol: 0.01, why: '16 × 15/12 = 20.' },
      { p: 'What is the Ricci scalar of a sphere of radius 2?', hint: 'R = 2/a².', num: 0.5, tol: 0.0001, why: '2/4 = 0.5.' },
    ],
    qs: [
      nq('application', 'How many independent components does the Riemann tensor have in 3 dimensions?', 6, 0.01, r`$9\times8/12=6$.`, 'Riemann tensor'),
      nq('application', 'What is the radial tidal acceleration across 2 m at the Earth’s surface, in units of 10⁻⁶ m/s²? Two decimals.', 6.17, 0.02, r`$2GM_\oplus\times2/R_\oplus^3\approx6.17\times10^{-6}$.`, 'Tidal acceleration'),
      nq('application', 'A geodesic triangle of area 0.5 lies on a unit sphere. By how many degrees does its angle sum exceed 180°? Two decimals.', 28.65, 0.01, r`$0.5$ rad $=28.65°$.`, 'Ricci scalar'),
      mc('concept', 'Why are non-zero Christoffel symbols not enough to show that space is curved, while a non-zero Riemann tensor is?', [
        ['Γ depends on the coordinates; Riemann is a tensor, so if it vanishes in one chart it vanishes in all', 'Correct.'],
        ['Riemann is easier to compute', 'It is harder.'],
        ['Christoffel symbols are always zero in flat space', 'Polar coordinates give non-zero ones.'],
        ['Because the metric is not a tensor', 'It is.'],
      ], 'A tensor’s vanishing is coordinate-independent.', 'Riemann tensor'),
      mc('transfer', 'Two astronauts float 10 m apart, one above the other, in orbit. What happens over time?', [
        ['They slowly drift apart: tidal acceleration', 'Correct.'],
        ['Nothing: they are both weightless', 'Weightless locally, but tides remain.'],
        ['They are pulled together by the Earth', 'Radial tides stretch, not squeeze.'],
        ['They rotate around each other because of gravity between them', 'Their mutual gravity is far weaker.'],
      ], 'Geodesic deviation is the relative acceleration of free fallers.', 'Geodesic deviation'),
      mc('interpretation', 'An ant measures triangles on a large ball and finds angle sums above 180°. What can it conclude without leaving the surface?', [
        ['The surface has positive intrinsic curvature', 'Correct.'],
        ['The ball is embedded in a higher space', 'Intrinsic measurements say nothing about embedding.'],
        ['Its protractor is wrong', 'The excess grows with area, as curvature predicts.'],
        ['The surface is a cylinder', 'A cylinder has zero intrinsic curvature.'],
      ], 'Gauss: curvature is measurable from within.', 'Ricci scalar'),
    ],
  },
  {
    id: 'gr-u3-3-1',
    title: 'Stress–Energy Tensor',
    core: r`**What sources gravity.** In Newtonian gravity the source is mass density. In relativity mass and energy mix, and energy flux, momentum density and stresses all transform into one another, so the source is a symmetric rank-2 tensor $T^{\mu\nu}$ with 10 components:
- $T^{00}$ is the energy density;
- $T^{0i}$ is the energy flux (or momentum density times $c$);
- $T^{ij}$ is the stress, the flux of momentum (pressure on the diagonal).

**Dust.** Pressureless matter of rest density $\rho$ moving with four-velocity $U^\mu$ has $T^{\mu\nu}=\rho U^\mu U^\nu$. In its rest frame $T^{00}=\rho c^2$: for water, $9.0\times10^{19}$ J/m³. Seen moving with Lorentz factor $\gamma$, $T^{00}=\gamma^2\rho c^2$: one $\gamma$ for the energy per particle and one for the contracted volume.

**Perfect fluid.** With pressure $p$,
$$T^{\mu\nu}=\left(\rho+\frac p{c^2}\right)U^\mu U^\nu+p\,g^{\mu\nu}.$$
Radiation has $p=\rho c^2/3$, so the trace $T^\mu{}_\mu=-\rho c^2+3p$ vanishes. For ordinary matter $p\ll\rho c^2$: hydrogen gas at 300 K has $p/\rho c^2=kT/mc^2\approx2.8\times10^{-11}$.

**Conservation.** Energy and momentum are conserved locally:
$$\nabla_\mu T^{\mu\nu}=0.$$
Sunlight at 1361 W/m², absorbed, carries a momentum flux (a pressure) of $1361/c\approx4.5\ \mu$Pa.`,
    terms: [
      ['Stress–energy tensor', 'T^μν, the source of gravity: energy density, flux, momentum and stress.'],
      ['Energy density', 'T⁰⁰; ρc² for matter at rest.'],
      ['Dust', 'Pressureless matter with T^μν = ρU^μU^ν.'],
      ['Perfect fluid', 'A fluid with energy density and isotropic pressure only.'],
      ['Local conservation', '∇_μT^μν = 0: energy and momentum are conserved locally.'],
    ],
    math: [
      [r`T^{\mu\nu}=\rho U^\mu U^\nu`, 'Dust.'],
      [r`T^{\mu\nu}=(\rho+p/c^2)U^\mu U^\nu+pg^{\mu\nu}`, 'Perfect fluid.'],
      [r`\nabla_\mu T^{\mu\nu}=0`, 'Conservation.'],
    ],
    example: {
      title: 'The energy density of water',
      q: r`What is $T^{00}$ for water at rest?`,
      a: r`$\rho c^2=1000\times(2.998\times10^8)^2\approx8.99\times10^{19}$ J/m³.`,
    },
    pitfall: ['“Only mass produces gravity.”', 'Pressure, energy flux and stress all appear in T^μν and gravitate; in a neutron star, pressure adds noticeably to gravity.'],
    extension: ['Energy conditions', 'Reasonable matter has ρc² + p ≥ 0 and similar inequalities; a cosmological constant (p = −ρc²) sits on the edge, which is why it can drive acceleration.'],
    checks: [
      { p: 'What is ρc² for water (1000 kg/m³), in units of 10¹⁹ J/m³? Two decimals.', hint: 'c = 2.998 × 10⁸ m/s.', num: 8.99, tol: 0.01, why: '≈ 8.99 × 10¹⁹.' },
      { p: 'What is the trace −ρc² + 3p for radiation?', hint: 'p = ρc²/3.', num: 0, tol: 0.0001, why: '−ρc² + ρc² = 0.' },
    ],
    qs: [
      nq('application', 'What pressure does 1361 W/m² of fully absorbed sunlight exert, in μPa? Two decimals.', 4.54, 0.01, r`$1361/2.998\times10^8\approx4.54\times10^{-6}$ Pa.`, 'Stress–energy tensor'),
      nq('application', 'Dust moves past with γ = 2. By what factor is T⁰⁰ larger than in its rest frame?', 4, 0.001, r`$\gamma^2=4$.`, 'Dust'),
      nq('application', 'What is p/ρc² = kT/mc² for hydrogen atoms (1.6735 × 10⁻²⁷ kg) at 300 K, in units of 10⁻¹¹? Two decimals.', 2.75, 0.01, r`$1.381\times10^{-23}\times300/(1.6735\times10^{-27}c^2)$.`, 'Perfect fluid'),
      mc('concept', 'Why must the source of gravity in relativity be a tensor rather than a mass density?', [
        ['Energy density alone is not invariant: boosts mix it with flux and stress', 'Correct.'],
        ['Because mass is not conserved', 'Rest mass is not the issue.'],
        ['Because gravity is a vector field', 'In GR it is the metric, a tensor.'],
        ['To include electric charge', 'Charge enters only through its field energy.'],
      ], 'T^μν transforms as a whole.', 'Stress–energy tensor'),
      mc('transfer', 'A box of gas is heated with no change in rest mass of its atoms. Does it gravitate more strongly?', [
        ['Yes, slightly: its energy and pressure both increase', 'Correct.'],
        ['No: only rest mass gravitates', 'Energy and pressure gravitate too.'],
        ['It gravitates less, because hot gas expands', 'The box keeps its volume.'],
        ['Only if it radiates', 'Radiating would lower its energy.'],
      ], 'All forms of energy contribute to T^μν.', 'Energy density'),
      mc('interpretation', 'For the Sun, p/ρc² is about 10⁻⁵ at the centre; for a neutron star it is about 0.1. What does that mean for their models?', [
        ['Pressure can be ignored as a source for the Sun but not for a neutron star', 'Correct.'],
        ['Neutron stars are made of radiation', 'They are made of neutron-rich matter.'],
        ['The Sun has no pressure', 'Its pressure holds it up; it is just small against ρc².'],
        ['Both can be modelled as dust', 'Dust has zero pressure.'],
      ], 'Relativistic pressure strengthens gravity.', 'Perfect fluid'),
    ],
  },
  {
    id: 'gr-u3-3-2',
    title: 'Field Equations',
    core: r`**Einstein’s equations.** Curvature is sourced by stress–energy:
$$G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu},\qquad G_{\mu\nu}=R_{\mu\nu}-\tfrac12Rg_{\mu\nu}.$$
The Einstein tensor $G_{\mu\nu}$ is built so that $\nabla^\mu G_{\mu\nu}=0$ automatically (the Bianchi identity), which guarantees energy–momentum conservation. Both sides are symmetric, so there are 10 equations; 4 of them are constraints, leaving 6 that evolve the metric.

**A very stiff spacetime.** The coupling $\kappa=8\pi G/c^4\approx2.08\times10^{-43}$ s² m⁻¹ kg⁻¹ is tiny. The energy density of water produces a curvature of only
$$\frac{8\pi G\rho}{c^2}\approx1.9\times10^{-23}\ \text{m}^{-2},$$
a radius of curvature of about $2\times10^{11}$ m. Gravity is strong only for huge amounts of mass or energy.

**Vacuum.** Where $T_{\mu\nu}=0$ and $\Lambda=0$, the equations become $R_{\mu\nu}=0$. The Riemann tensor need not vanish: tides (the Weyl part) propagate through vacuum.

**The cosmological constant.** $\Lambda$ acts like a uniform energy density $\Lambda c^4/8\pi G$ with negative pressure. From the observed dark energy ($\Omega_\Lambda=0.7$, $H_0=70$ km/s/Mpc), $\Lambda=3\Omega_\Lambda H_0^2/c^2\approx1.2\times10^{-52}$ m⁻², a curvature radius $1/\sqrt\Lambda$ of about 3 Gpc.`,
    terms: [
      ['Einstein field equations', 'G_μν + Λg_μν = (8πG/c⁴)T_μν.'],
      ['Einstein tensor', 'G_μν = R_μν − ½Rg_μν, automatically divergence-free.'],
      ['Bianchi identity', '∇^μG_μν = 0, which makes the equations consistent with conservation.'],
      ['Vacuum equations', 'R_μν = 0 where there is no matter and Λ = 0.'],
      ['Cosmological constant', 'Λ ≈ 1.2 × 10⁻⁵² m⁻², behaving like a uniform energy with negative pressure.'],
    ],
    math: [
      [r`G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}`, 'Field equations.'],
      [r`R_{\mu\nu}=0`, 'Vacuum.'],
      [r`\Lambda=3\Omega_\Lambda H_0^2/c^2`, 'Cosmological constant from dark energy.'],
    ],
    example: {
      title: 'The coupling constant',
      q: r`Evaluate $8\pi G/c^4$.`,
      a: r`$8\pi\times6.674\times10^{-11}/(2.998\times10^8)^4\approx2.08\times10^{-43}$.`,
    },
    pitfall: ['“In empty space there is no curvature.”', 'R_μν = 0 there, but the Riemann tensor can be non-zero: the space around the Sun is empty and curved.'],
    extension: ['Deriving the equations', 'The field equations follow from varying the Einstein–Hilbert action ∫R√−g d⁴x plus the matter action with respect to the metric.'],
    checks: [
      { p: 'What is 8πG/c⁴, in units of 10⁻⁴³ (SI)? Two decimals.', hint: 'G = 6.674 × 10⁻¹¹, c = 2.998 × 10⁸.', num: 2.08, tol: 0.01, why: '≈ 2.08 × 10⁻⁴³.' },
      { p: 'How many independent components do Einstein’s equations have in 4 dimensions?', hint: 'Both sides are symmetric 4 × 4.', num: 10, tol: 0.01, why: '4 × 5/2 = 10.' },
    ],
    qs: [
      nq('application', 'What curvature 8πGρ/c² does water (1000 kg/m³) produce, in units of 10⁻²³ m⁻²? Two decimals.', 1.87, 0.01, r`$8\pi\times6.674\times10^{-11}\times1000/c^2\approx1.87\times10^{-23}$.`, 'Einstein field equations'),
      nq('application', 'What is Λ = 3ΩΛH₀²/c² for ΩΛ = 0.7 and H₀ = 70 km/s/Mpc, in units of 10⁻⁵² m⁻²? Two decimals.', 1.2, 0.01, r`$H_0=2.268\times10^{-18}$ s⁻¹; $\Lambda\approx1.20\times10^{-52}$ m⁻².`, 'Cosmological constant'),
      nq('application', 'What is 1/√Λ for that Λ, in Gpc (1 Gpc = 3.086 × 10²⁵ m)? Two decimals.', 2.96, 0.01, r`$9.12\times10^{25}$ m $\approx2.96$ Gpc.`, 'Cosmological constant'),
      mc('concept', 'Why does the left side use the Einstein tensor and not just the Ricci tensor?', [
        ['G_μν is divergence-free, matching the conservation of T_μν', 'Correct.'],
        ['Because R_μν is not symmetric', 'R_μν is symmetric.'],
        ['Because G_μν has fewer components', 'Both have 10.'],
        ['It is a matter of convention only', 'R_μν = κT_μν would contradict conservation.'],
      ], 'Einstein first tried R_μν; consistency forced the trace term.', 'Einstein tensor'),
      mc('transfer', 'Why is spacetime near your desk so nearly flat despite your mass?', [
        ['κ is so small that ordinary densities give curvature radii of 10¹¹ m or more', 'Correct.'],
        ['Because desks are not massive', 'Even planets curve spacetime only slightly.'],
        ['Because curvature only exists in space', 'It is about the coupling, not location.'],
        ['Because the field equations only apply to stars', 'They apply everywhere.'],
      ], 'Spacetime is very stiff.', 'Einstein field equations'),
      mc('interpretation', 'Tidal forces stretch the oceans though the space between Earth and Moon is nearly empty. How do the vacuum equations allow this?', [
        ['Only R_μν vanishes in vacuum; the Weyl curvature that causes tides does not', 'Correct.'],
        ['The space is not empty: it is filled with air', 'There is no air there.'],
        ['Tides are not caused by curvature', 'Tides are curvature.'],
        ['The vacuum equations are wrong near the Moon', 'They are tested very precisely there.'],
      ], 'Vacuum curvature is Weyl curvature.', 'Vacuum equations'),
    ],
  },
  {
    id: 'gr-u3-3-3',
    title: 'Newtonian Limit',
    core: r`**Weak fields, slow motions.** When fields are weak and speeds small, write $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$ with $|h|\ll1$. The geodesic equation then becomes Newton’s law $\ddot{\mathbf x}=-\nabla\Phi$ provided
$$g_{00}=-\left(1+\frac{2\Phi}{c^2}\right),$$
and the $00$ field equation becomes Poisson’s equation $\nabla^2\Phi=4\pi G\rho$. This fixes the constant $8\pi G/c^4$.

**How weak is weak?** The dimensionless potential $|\Phi|/c^2=GM/(rc^2)$ measures how relativistic gravity is:
- the Earth’s surface: $7.0\times10^{-10}$;
- the Sun’s surface: $2.1\times10^{-6}$;
- a neutron star of 1.4 M☉ and 12 km: 0.17, strongly relativistic.

**Beyond Newton: Mercury.** GR adds small corrections that accumulate. Mercury’s orbit ($a=5.791\times10^{10}$ m, $e=0.2056$) precesses by an extra
$$\Delta\phi=\frac{6\pi GM_\odot}{c^2a(1-e^2)}\approx0.1035''$$
per orbit, which over the 415 orbits in a century adds up to 43″, matching an anomaly known since the 1850s.

**Other classic tests.** Light passing the Sun’s edge bends by $4GM/(c^2R_\odot)=1.75''$, twice the naive Newtonian value; clocks run slow in a potential (topic 2.2); radar echoes are delayed passing the Sun (topic 5.1).`,
    terms: [
      ['Newtonian limit', 'Weak fields and slow motion, where GR reduces to Newtonian gravity.'],
      ['Weak field', 'g_μν = η_μν + h_μν with |h| ≪ 1.'],
      ['Dimensionless potential', '|Φ|/c² = GM/(rc²), the measure of how relativistic a field is.'],
      ['Perihelion precession', 'The slow turning of an orbit’s ellipse; 43″ per century for Mercury from GR.'],
      ['Light deflection', '4GM/(c²b), 1.75″ at the Sun’s edge.'],
    ],
    math: [
      [r`g_{00}=-(1+2\Phi/c^2)`, 'Newtonian limit of the metric.'],
      [r`\nabla^2\Phi=4\pi G\rho`, 'Poisson’s equation.'],
      [r`\Delta\phi=\frac{6\pi GM}{c^2a(1-e^2)}`, 'Perihelion shift per orbit.'],
    ],
    example: {
      title: 'How relativistic is the Sun?',
      q: r`What is $GM_\odot/(R_\odot c^2)$?`,
      a: r`$6.674\times10^{-11}\times1.989\times10^{30}/(6.957\times10^8\times8.988\times10^{16})\approx2.12\times10^{-6}$.`,
    },
    pitfall: ['“GR is only needed near black holes.”', 'Its small corrections accumulate: Mercury’s orbit, GPS clocks and planetary radar all need them.'],
    extension: ['Post-Newtonian expansions', 'Expanding in v²/c² and GM/(rc²) gives successive corrections; binary-pulsar and gravitational-wave work needs several orders.'],
    checks: [
      { p: 'What is GM⊕/(R⊕c²) at the Earth’s surface, in units of 10⁻¹⁰? Two decimals.', hint: 'R⊕ = 6.371 × 10⁶ m.', num: 6.96, tol: 0.01, why: '≈ 6.96 × 10⁻¹⁰.' },
      { p: 'What is GM☉/(R☉c²) at the Sun’s surface, in units of 10⁻⁶? Two decimals.', hint: 'R☉ = 6.957 × 10⁸ m.', num: 2.12, tol: 0.01, why: '≈ 2.12 × 10⁻⁶.' },
    ],
    qs: [
      nq('application', 'What is Mercury’s GR perihelion shift per orbit, in arcseconds? Four decimals.', 0.1035, 0.0005, r`$6\pi GM_\odot/(c^2a(1-e^2))$ rad $\approx0.1035''$.`, 'Perihelion precession'),
      nq('application', 'Mercury’s period is 87.969 days. What is the shift per century (36 525 days), in arcseconds? One decimal.', 43, 0.1, r`$0.1035\times415.2\approx43.0''$.`, 'Perihelion precession'),
      nq('application', 'What is GM/(Rc²) for a neutron star of 1.4 M☉ and 12 km? Three decimals.', 0.172, 0.001, r`$\approx0.172$.`, 'Dimensionless potential'),
      mc('concept', 'Which component of the metric carries Newtonian gravity in the weak-field limit?', [
        ['g₀₀, through −(1 + 2Φ/c²)', 'Correct.'],
        ['g_xx, the spatial part', 'For slow motion only g₀₀ matters to leading order.'],
        ['g₀ᵢ, the mixed part', 'That describes frame dragging.'],
        ['None: Newtonian gravity is not in the metric', 'It is, in g₀₀.'],
      ], 'Slow particles feel mostly the time-time part.', 'Newtonian limit'),
      mc('transfer', 'A planet orbits a star of 1 M☉ at 0.1 AU with e = 0. How does its GR precession per orbit compare with Mercury’s?', [
        ['About 3.7 times larger', 'Correct: 6πGM/(c²a) with a about a quarter of Mercury’s a(1 − e²).'],
        ['The same', 'It depends on a(1 − e²).'],
        ['Smaller, because the orbit is circular', 'A circular orbit still precesses in phase.'],
        ['Zero', 'Precession does not require eccentricity.'],
      ], 'Δφ ∝ 1/(a(1 − e²)).', 'Perihelion precession'),
      mc('interpretation', 'In 1919 starlight near the eclipsed Sun was displaced by about 1.75″, not 0.87″. What did that decide?', [
        ['It favoured GR, whose spatial curvature doubles the Newtonian-style bending', 'Correct.'],
        ['It showed light has mass', 'Photons are massless; the bending is geometry.'],
        ['It ruled out the equivalence principle', 'The equivalence principle gives the first half.'],
        ['It measured the Sun’s mass', 'The mass was already known.'],
      ], 'Half from g₀₀, half from g_ij.', 'Light deflection'),
    ],
  },
];
