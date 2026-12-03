import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Geometry Unit 1: curves in space. */
export const dgA: NoteSpec[] = [
  {
    id: 'dg-u1-1-1',
    title: 'Parametrized Curves and Arclength',
    core: r`A **parametrized curve** is a smooth map $\alpha:I\to\mathbb R^3$ from an interval. Its **velocity** is $\alpha'(t)$ and its **speed** is $|\alpha'(t)|$. The curve is **regular** when the velocity is never zero, so that it has a tangent line at every point.

The **arclength** from $t=a$ to $t=b$ is
$$s=\int_a^b|\alpha'(t)|\,dt.$$
It does not depend on how the curve is parametrized, so it belongs to the shape, not to the way it is traced.

Every regular curve can be **reparametrized by arclength**: choose $s(t)=\int_a^t|\alpha'|$ and write the curve as a function of $s$. Then it has unit speed, $|\alpha'(s)|=1$. Unit speed is the standard setting for curvature, because it removes the effect of how fast the curve is traced.

Examples:
- the circle $(R\cos t,R\sin t)$ has speed $R$ and length $2\pi R$;
- the helix $(a\cos t,a\sin t,bt)$ has constant speed $\sqrt{a^2+b^2}$;
- the catenary $y=\cosh x$ has arclength element $\sqrt{1+\sinh^2x}\,dx=\cosh x\,dx$, so its length from $0$ to $x$ is $\sinh x$.

A curve such as $(t^2,t^3)$ is smooth but **not regular** at $t=0$: the velocity vanishes and the image has a cusp.`,
    terms: [
      ['Regular curve', 'A smooth curve whose velocity is never zero.'],
      ['Speed', r`The length $|\alpha'(t)|$ of the velocity.`],
      ['Arclength', r`$\int|\alpha'(t)|\,dt$, the length of the curve.`],
      ['Unit-speed curve', 'A curve parametrized by arclength, so its speed is always 1.'],
    ],
    math: [
      [r`s(t)=\int_a^t|\alpha'(u)|\,du`, 'The arclength function.'],
      [r`|\alpha'(s)|=1`, 'A curve parametrized by arclength has unit speed.'],
    ],
    example: {
      title: 'One turn of a helix',
      q: r`How long is one turn of the helix $(\cos t,\sin t,t)$, $0\le t\le2\pi$?`,
      a: r`$\alpha'(t)=(-\sin t,\cos t,1)$ has length $\sqrt2$, so the length is $2\pi\sqrt2\approx8.886$.`,
    },
    pitfall: [r`“A smooth curve always has a tangent line.”`, r`Only a regular one does: $(t^2,t^3)$ is smooth, but its velocity is zero at $t=0$ and the image has a cusp there.`],
    extension: ['Rectifiable curves', 'Arclength can be defined without derivatives as the supremum of the lengths of inscribed polygons. For smooth curves this agrees with the integral; some continuous curves, like the Koch snowflake, have infinite length.'],
    checks: [
      { p: r`How long is one turn of the helix $(\cos t,\sin t,t)$? (three decimals)`, hint: 'Its speed is constant.', num: 8.886, tol: 0.005, why: r`Speed $\sqrt2$ times $2\pi$.` },
      { p: r`What is the speed of $(\cos2t,\sin2t)$?`, hint: 'Differentiate.', num: 2, tol: 0, why: r`$(-2\sin2t,2\cos2t)$ has length 2.` },
    ],
    qs: [
      nq('application', 'What is the circumference of a circle of radius 3? (two decimals)', 18.85, 0.01, r`$2\pi\cdot3=6\pi\approx18.85$.`, 'Arclength of a circle'),
      nq('application', r`How long is the catenary $y=\cosh x$ from $x=0$ to $x=1$? (three decimals)`, 1.175, 0.001, r`$\int_0^1\cosh x\,dx=\sinh1\approx1.175$.`, 'Arclength of a graph'),
      nq('application', r`What is the speed of the helix $(3\cos t,3\sin t,4t)$?`, 5, 0, r`$\sqrt{9+16}=5$.`, 'Speed of a helix'),
      mc('concept', 'What does it mean for a curve to be parametrized by arclength?', [
        ['Its speed is 1 at every point', 'Correct: the parameter then measures distance along the curve.'],
        ['Its curvature is constant', 'Curvature is unrelated to the parametrization.'],
        ['It lies in a plane', 'Arclength parametrizations exist for space curves too.'],
        ['Its length is 1', 'The total length can be anything.'],
      ], 'Unit speed means the parameter is distance travelled.', 'Arclength parametrization'),
      mc('transfer', 'A runner’s watch records positions every second and adds up the straight-line distances between them. Why does this underestimate the length of a winding trail?', [
        ['A chord is never longer than the arc it cuts off, so the polygon is shorter than the curve', 'Correct: arclength is the limit of these polygon lengths from below.'],
        ['GPS adds random noise', 'Noise usually makes the total longer, not shorter.'],
        ['Speed is not constant', 'The sum of chords is shorter whatever the speed.'],
        ['It does not underestimate', 'Chords cut corners on every bend.'],
      ], 'Inscribed polygons approach arclength from below.', 'Polygonal approximation'),
      mc('interpretation', r`The curve $(t^2,t^3)$ has a sharp point at the origin even though both coordinates are smooth. What does this show?`, [
        ['Smooth coordinates are not enough; the velocity must also be non-zero', 'Correct: at t = 0 the velocity vanishes and the curve is not regular.'],
        ['The curve is not continuous', 'It is continuous and smooth.'],
        ['Its arclength is infinite', 'Its arclength is finite.'],
        ['Polynomials cannot have corners', 'This one has a cusp.'],
      ], 'Regularity is what guarantees a tangent line.', 'Regular curves'),
    ],
  },
  {
    id: 'dg-u1-1-2',
    title: 'Curvature of Plane Curves',
    core: r`For a unit-speed curve $\alpha(s)$ the unit tangent is $T=\alpha'(s)$, and the **curvature** measures how fast $T$ turns:
$$\kappa=|T'(s)|.$$
For a plane curve one can keep a sign: if $T=(\cos\theta,\sin\theta)$, the **signed curvature** is $k=d\theta/ds$, positive when the curve turns left.

With any parametrization,
$$\kappa=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}},$$
and for a graph $y=f(x)$,
$$\kappa=\frac{|f''|}{(1+f'^2)^{3/2}}.$$

Examples:
- a straight line has $\kappa=0$;
- a circle of radius $R$ has $\kappa=1/R$;
- the parabola $y=x^2$ has $\kappa=2/(1+4x^2)^{3/2}$, largest ($2$) at the vertex.

The **osculating circle** at a point has radius $1/\kappa$, the **radius of curvature**, and is the circle that fits the curve best there. The **fundamental theorem for plane curves** says the signed curvature $k(s)$ determines the curve up to a rigid motion.`,
    terms: [
      ['Curvature', r`$\kappa=|T'(s)|$, the rate at which the unit tangent turns per unit length.`],
      ['Signed curvature', r`$d\theta/ds$ for a plane curve, positive for left turns.`],
      ['Radius of curvature', r`$1/\kappa$, the radius of the osculating circle.`],
      ['Osculating circle', 'The circle that best fits the curve at a point.'],
    ],
    math: [
      [r`\kappa=\frac{|x'y''-y'x''|}{(x'^2+y'^2)^{3/2}}`, 'Curvature of a plane curve in any parametrization.'],
      [r`\kappa=\frac{|f''(x)|}{(1+f'(x)^2)^{3/2}}`, 'Curvature of a graph.'],
    ],
    example: {
      title: 'The parabola away from its vertex',
      q: r`What is the curvature of $y=x^2$ at $x=1$?`,
      a: r`$f'=2$, $f''=2$, so $\kappa=2/(1+4)^{3/2}=2/5^{3/2}\approx0.179$.`,
    },
    pitfall: [r`“Curvature is the second derivative $f''$.”`, r`Only where $f'=0$. In general $\kappa=|f''|/(1+f'^2)^{3/2}$: a steep part of a graph can have large $f''$ and small curvature.`],
    extension: ['Fundamental theorem for plane curves', 'Given any continuous function k(s), there is a unit-speed plane curve with signed curvature k, unique up to rotation and translation: integrate θ = ∫k, then integrate (cos θ, sin θ). Road and railway designers use this with clothoids, whose curvature grows linearly with length.'],
    checks: [
      { p: 'What is the curvature of a circle of radius 4?', hint: 'κ = 1/R.', num: 0.25, tol: 0, why: '1/4.' },
      { p: r`What is the curvature of $y=x^2$ at its vertex?`, hint: 'There f′ = 0.', num: 2, tol: 0, why: r`$\kappa=f''=2$.` },
    ],
    qs: [
      nq('application', r`What is the curvature of $y=x^2$ at $x=1$? (three decimals)`, 0.179, 0.001, r`$2/5^{3/2}\approx0.179$.`, 'Curvature of a graph'),
      nq('application', r`What is the radius of curvature of $y=x^2$ at its vertex?`, 0.5, 0, r`$1/\kappa=1/2$.`, 'Radius of curvature'),
      nq('application', r`What is the curvature of the ellipse $(3\cos t,\sin t)$ at the point $(3,0)$?`, 3, 0, r`At $t=0$: $x'=0,\ y'=1,\ x''=-3,\ y''=0$, so $\kappa=|0-(1)(-3)|/1=3$.`, 'Curvature in a parametrization'),
      mc('concept', 'Why is curvature defined using a unit-speed parametrization?', [
        ['So that it measures the turning of the tangent per unit length, not per unit time', 'Correct: otherwise tracing the curve faster would change the answer.'],
        ['Because only unit-speed curves are smooth', 'Any regular curve can be smooth.'],
        ['To make curvature always equal to 1', 'Curvature varies along most curves.'],
        ['Because the tangent of other curves is undefined', 'Every regular curve has a tangent.'],
      ], 'Unit speed makes curvature a property of the shape.', 'Definition of curvature'),
      mc('transfer', 'A motorway engineer joins a straight road to a circular bend of radius 500 m. Why do engineers insert a clothoid, whose curvature grows steadily with length, between them?', [
        ['Curvature then rises gradually from 0 to 1/500 instead of jumping, so the sideways force builds up smoothly', 'Correct: a jump in curvature means a jump in sideways acceleration.'],
        ['It makes the road shorter', 'It is about comfort and safety, not length.'],
        ['Circles cannot join straight lines', 'They can, but the curvature jumps.'],
        ['It keeps the curvature constant', 'The clothoid’s curvature changes.'],
      ], 'Sideways acceleration at speed v is v²κ.', 'Curvature in road design'),
      mc('interpretation', 'Two curves have the same curvature function k(s) at every arclength s. What can be concluded?', [
        ['They differ only by a rotation and translation', 'Correct: this is the fundamental theorem for plane curves.'],
        ['They are identical', 'They may sit in different places in the plane.'],
        ['They are both circles', 'Any curvature function is possible.'],
        ['Nothing', 'Signed curvature determines the curve up to rigid motion.'],
      ], 'Curvature is a complete invariant of plane curves.', 'Fundamental theorem'),
    ],
  },
  {
    id: 'dg-u1-1-3',
    title: 'The Frenet Frame, Curvature and Torsion',
    core: r`For a unit-speed space curve with $\kappa>0$ define the **Frenet frame**:
- the unit tangent $T=\alpha'$;
- the principal normal $N=T'/\kappa$;
- the binormal $B=T\times N$.

These three orthonormal vectors move along the curve according to the **Frenet–Serret equations**
$$T'=\kappa N,\qquad N'=-\kappa T+\tau B,\qquad B'=-\tau N.$$
The new function $\tau$ is the **torsion**: it measures how fast the curve twists out of its osculating plane (the plane of $T$ and $N$). A curve with $\kappa>0$ is planar exactly when $\tau\equiv0$.

In any regular parametrization,
$$\kappa=\frac{|\alpha'\times\alpha''|}{|\alpha'|^3},\qquad \tau=\frac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}.$$

For the helix $(a\cos t,a\sin t,bt)$ both are constant:
$$\kappa=\frac{a}{a^2+b^2},\qquad\tau=\frac{b}{a^2+b^2}.$$
The **fundamental theorem of space curves** says that $\kappa(s)>0$ and $\tau(s)$ determine the curve up to a rigid motion.`,
    terms: [
      ['Frenet frame', 'The orthonormal frame T, N, B along a curve.'],
      ['Principal normal', r`$N=T'/\kappa$, pointing towards the centre of the bend.`],
      ['Binormal', r`$B=T\times N$, normal to the osculating plane.`],
      ['Torsion', r`$\tau$, defined by $B'=-\tau N$; it measures twisting out of the plane.`],
    ],
    math: [
      [r`T'=\kappa N,\quad N'=-\kappa T+\tau B,\quad B'=-\tau N`, 'The Frenet–Serret equations.'],
      [r`\tau=\frac{(\alpha'\times\alpha'')\cdot\alpha'''}{|\alpha'\times\alpha''|^2}`, 'Torsion in any parametrization.'],
    ],
    example: {
      title: 'The twisted cubic',
      q: r`Find the curvature and torsion of $(t,t^2,t^3)$ at $t=0$.`,
      a: r`$\alpha'=(1,0,0)$, $\alpha''=(0,2,0)$, $\alpha'''=(0,0,6)$. Then $\alpha'\times\alpha''=(0,0,2)$, so $\kappa=2/1=2$ and $\tau=(0,0,2)\cdot(0,0,6)/4=3$.`,
    },
    pitfall: [r`“Torsion is defined wherever the curve is regular.”`, r`It needs $\kappa>0$: on a straight segment $N$ is undefined, so the frame and the torsion are too.`],
    extension: ['Curves in molecules', 'The backbone of a protein or a strand of DNA is often described by its curvature and torsion along its length. A constant pair gives a helix, which is why helices appear so often in nature.'],
    checks: [
      { p: r`What is the curvature of the helix $(3\cos t,3\sin t,4t)$?`, hint: 'κ = a/(a² + b²).', num: 0.12, tol: 0, why: '3/25.' },
      { p: 'And its torsion?', hint: 'τ = b/(a² + b²).', num: 0.16, tol: 0, why: '4/25.' },
    ],
    qs: [
      nq('application', 'What is the torsion of any curve lying in a plane (with κ > 0)?', 0, 0, 'The binormal is constant, so B′ = 0 and τ = 0.', 'Planar curves'),
      nq('application', r`What is the curvature of the helix $(\cos t,\sin t,t)$?`, 0.5, 0, r`$1/(1+1)$.`, 'Helix curvature'),
      nq('application', r`What is the torsion of $(t,t^2,t^3)$ at $t=0$?`, 3, 0, r`$(0,0,2)\cdot(0,0,6)/2^2=3$.`, 'Torsion formula'),
      mc('concept', 'What does the torsion of a curve measure?', [
        ['How fast the osculating plane rotates, that is, twisting out of the plane', 'Correct: B′ = −τN.'],
        ['How fast the tangent turns', 'That is the curvature.'],
        ['The length of the curve', 'That is arclength.'],
        ['The speed of the parametrization', 'Torsion does not depend on the parametrization.'],
      ], 'Curvature bends, torsion twists.', 'Meaning of torsion'),
      mc('transfer', 'A roller-coaster designer has a track with constant curvature and constant non-zero torsion. What shape is it?', [
        ['A circular helix', 'Correct: constant κ and τ determine a helix up to rigid motion.'],
        ['A circle', 'A circle has zero torsion.'],
        ['A straight line', 'A line has zero curvature.'],
        ['A spiral in a plane', 'Planar curves have zero torsion.'],
      ], 'Constant curvature and torsion give a helix.', 'Fundamental theorem of space curves'),
      mc('interpretation', 'Along a curve the torsion is zero everywhere and the curvature is positive. What does that tell you?', [
        ['The curve lies in a plane', 'Correct: the binormal is constant, so the curve stays in one plane.'],
        ['The curve is a circle', 'Any plane curve has τ = 0.'],
        ['The curve is a straight line', 'A line has κ = 0.'],
        ['The curve is closed', 'Torsion says nothing about closedness.'],
      ], 'τ ≡ 0 with κ > 0 means planar.', 'Planar curves'),
    ],
  },
  {
    id: 'dg-u1-1-4',
    title: 'Global Results for Curves',
    core: r`Local quantities add up to global facts.

**Total curvature and the turning number.** For a closed plane curve, the signed curvature integrates to a whole number of turns:
$$\oint k\,ds=2\pi\,n,$$
where $n$ is the **turning number**, the number of times the tangent goes round. **Hopf’s Umlaufsatz** says a simple closed curve (no self-crossings) has $n=\pm1$. A figure-eight has $n=0$.

**The isoperimetric inequality.** A simple closed plane curve of length $L$ enclosing area $A$ satisfies
$$4\pi A\le L^2,$$
with equality only for circles. So among curves of a given length, the circle encloses the most area. The ratio $4\pi A/L^2$ measures how round a shape is: 1 for a circle, $\pi/4$ for a square.

**Space curves.** **Fenchel’s theorem** says a closed space curve has total curvature $\oint\kappa\,ds\ge2\pi$, with equality only for convex plane curves. The **Fáry–Milnor theorem** adds that a knotted curve has total curvature greater than $4\pi$.`,
    terms: [
      ['Turning number', 'The number of complete turns the tangent makes as a closed curve is traced once.'],
      ['Umlaufsatz', 'Hopf’s theorem: a simple closed plane curve has turning number ±1.'],
      ['Isoperimetric inequality', r`$4\pi A\le L^2$ for a simple closed curve.`],
      ['Total curvature', r`$\oint\kappa\,ds$ along a closed curve.`],
    ],
    math: [
      [r`\oint k\,ds=2\pi n`, 'The total signed curvature of a closed plane curve.'],
      [r`4\pi A\le L^2`, 'The isoperimetric inequality.'],
    ],
    example: {
      title: 'Most area for a given fence',
      q: 'What is the largest area that a fence 12 m long can enclose?',
      a: r`A circle: $A=L^2/(4\pi)=144/(4\pi)\approx11.46$ m².`,
    },
    pitfall: [r`“A bigger circle has more total curvature.”`, r`Curvature $1/R$ times length $2\pi R$ is always $2\pi$: total curvature counts turning, not size.`],
    extension: ['Four-vertex theorem', 'Every simple closed plane curve has at least four vertices, points where the curvature has a local maximum or minimum. An ellipse has exactly four, at the ends of its axes.'],
    checks: [
      { p: 'What is the turning number of a figure-eight curve?', hint: 'The tangent turns one way on one loop and back on the other.', num: 0, tol: 0, why: 'The two loops cancel.' },
      { p: 'What is the largest area a closed curve of length 12 can enclose? (two decimals)', hint: 'A circle.', num: 11.46, tol: 0.01, why: r`$144/(4\pi)$.` },
    ],
    qs: [
      nq('application', 'What is the total curvature of a circle of radius 5? (three decimals)', 6.283, 0.001, r`$(1/5)(10\pi)=2\pi$.`, 'Total curvature'),
      nq('application', 'A curve goes twice round a circle in the same direction. What is its turning number?', 2, 0, 'The tangent makes two full turns.', 'Turning number'),
      nq('application', r`What is the isoperimetric ratio $4\pi A/L^2$ of a square? (three decimals)`, 0.785, 0.001, r`Side 1: $4\pi\cdot1/16=\pi/4$.`, 'Isoperimetric ratio'),
      mc('concept', 'Why does a simple closed curve have turning number ±1, never 0 or 2?', [
        ['Hopf’s Umlaufsatz: going once round a curve without crossings turns the tangent exactly once', 'Correct.'],
        ['Because its curvature is constant', 'Most simple curves have varying curvature.'],
        ['Because it encloses positive area', 'Area alone does not force this.'],
        ['It can be any integer', 'Only curves with crossings can have other turning numbers.'],
      ], 'Simple closed curves turn exactly once.', 'Umlaufsatz'),
      mc('transfer', 'Why are soap bubbles in the air round?', [
        ['Surface tension minimizes area for the enclosed volume, and the sphere does that best (the 3D isoperimetric inequality)', 'Correct.'],
        ['Air pressure is greater at the top', 'The pressure difference is tiny and not the reason.'],
        ['The soap film has zero curvature', 'A sphere has constant positive curvature.'],
        ['Bubbles are always formed round', 'Wire frames can make other shapes, but a free bubble settles to a sphere.'],
      ], 'The sphere encloses the most volume for its area.', 'Isoperimetric problems'),
      mc('interpretation', 'A closed loop of string in space has total curvature 3π. What can you conclude?', [
        ['It is not knotted, by the Fáry–Milnor theorem (a knot needs more than 4π)', 'Correct.'],
        ['It is knotted', 'Knots need total curvature above 4π.'],
        ['It lies in a plane', 'Only total curvature exactly 2π forces a convex plane curve.'],
        ['It cannot exist', 'Fenchel only requires at least 2π.'],
      ], 'Total curvature limits knotting.', 'Fáry–Milnor theorem'),
    ],
  },
];
