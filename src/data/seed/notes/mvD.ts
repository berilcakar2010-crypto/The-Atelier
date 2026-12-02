import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Multivariable Calculus Units 7–8: vector fields, line integrals and the integral theorems. */
export const mvD: NoteSpec[] = [
  /* ---------------- Unit 7: Vector Fields and Line Integrals ---------------- */
  {
    id: 'mvc-u7-7-1',
    title: 'Vector Fields',
    core: r`A **vector field** assigns a vector to each point: $\mathbf F(x,y)=\langle P(x,y),Q(x,y)\rangle$ in the plane, or $\mathbf F=\langle P,Q,R\rangle$ in space. Picture it as arrows drawn at many points: wind velocity on a weather map, water flow in a river, the force on a test mass or charge.

Standard examples:
- **Rotation** $\mathbf F=\langle-y,x\rangle$: arrows circle the origin counter-clockwise, each perpendicular to the position vector, with length equal to the distance from the origin.
- **Radial** $\mathbf F=\langle x,y\rangle$: arrows point straight out.
- **Inverse-square** $\mathbf F=-\dfrac{k\,\mathbf r}{\|\mathbf r\|^3}$: Newton’s gravity and Coulomb’s law, of magnitude $k/\|\mathbf r\|^2$.
- **Gradient fields** $\mathbf F=\nabla f$: arrows cross the level curves of $f$ at right angles. Such fields are called **conservative**, and $f$ is a **potential**.

A **flow line** (streamline) is a curve whose velocity at each point equals the field there: $\mathbf r'(t)=\mathbf F(\mathbf r(t))$.`,
    terms: [
      ['Vector field', 'A function assigning a vector to each point of a region.'],
      ['Gradient (conservative) field', r`$\mathbf F=\nabla f$ for some scalar potential $f$.`],
      ['Flow line', r`A curve with $\mathbf r'(t)=\mathbf F(\mathbf r(t))$.`],
    ],
    math: [[r`\mathbf F=-\frac{GMm}{\|\mathbf r\|^3}\,\mathbf r`, 'Newton’s gravitational field: points inward, strength ∝ 1/distance².']],
    example: {
      title: 'Reading a rotation field',
      q: r`Evaluate $\mathbf F=\langle-y,x\rangle$ at $(3,4)$ and describe it.`,
      a: r`$\mathbf F(3,4)=\langle-4,3\rangle$. Its length is 5, the distance of the point from the origin, and $\langle-4,3\rangle\cdot\langle3,4\rangle=0$, so it is perpendicular to the position vector: the arrow is tangent to the circle of radius 5, pointing counter-clockwise.`,
    },
    pitfall: ['A vector field is just a list of vectors with no positions.', 'Each vector is attached to a point. The same arrow at different points means different things, and the field is a function of position.'],
    extension: ['Fields on the Earth', r`A theorem of topology (the “hairy ball theorem”) says every continuous tangent vector field on a sphere has a zero somewhere. So at any moment there is a point on Earth where the horizontal wind is calm.`],
    checks: [
      { p: r`$\mathbf F=\langle x^2,xy\rangle$. What is the second component of $\mathbf F(2,3)$?`, hint: 'Substitute.', num: 6, tol: 0, why: r`$\mathbf F(2,3)=\langle4,6\rangle$.` },
      { p: r`What is $\|\langle-y,x\rangle\|$ at $(3,4)$?`, hint: r`$\sqrt{16+9}$.`, num: 5, tol: 0, why: 'Length equals distance from the origin.' },
    ],
    qs: [
      nq('application', r`For $f=x^2y$, what is the first component of $\nabla f$ at $(1,2)$?`, 4, 0, r`$f_x=2xy=4$.`, 'Gradient fields'),
      nq('application', r`$\mathbf F=\mathbf r/\|\mathbf r\|^3$. What is $\|\mathbf F\|$ at $(3,4,0)$?`, 0.04, 0, r`$\|\mathbf r\|=5$, so $\|\mathbf F\|=1/25=0.04$.`, 'Inverse-square fields'),
      mc('concept', 'Which field has arrows circling the origin counter-clockwise?', [
        [r`$\langle-y,x\rangle$`, 'Correct.'],
        [r`$\langle x,y\rangle$`, 'Radial outward.'],
        [r`$\langle y,-x\rangle$`, 'Circles clockwise.'],
        [r`$\langle-x,-y\rangle$`, 'Radial inward.'],
      ], 'Check a point: at (1,0) the arrow should point up.', 'Recognising fields', 1),
      mc('concept', r`How do the arrows of $\nabla f$ relate to the level curves of $f$?`, [
        ['They cross the level curves at right angles', 'Correct.'],
        ['They run along the level curves', 'Along level curves f is constant.'],
        ['They are unrelated', 'The gradient is always normal to level sets.'],
        ['They are parallel to the x-axis', 'Not in general.'],
      ], 'Gradient ⟂ level set.', 'Gradient fields and level curves'),
      mc('transfer', 'A meteorologist draws wind arrows over a map. A leaf dropped into the wind follows which curve?', [
        ['A flow line of the wind field', 'Correct: its velocity matches the field.'],
        ['A level curve of the wind speed', 'Not in general.'],
        ['A straight line', 'Only if the field is constant along it.'],
        ['A gradient curve of temperature', 'Wind is a different field.'],
      ], 'Particles follow flow lines.', 'Flow lines'),
      mc('interpretation', 'Near the centre of a hurricane the wind arrows form closed loops around the eye. Could this wind field be the gradient of a potential?', [
        ['No: following a gradient around a closed loop would make the potential increase forever', 'Correct.'],
        ['Yes: every field is a gradient', 'Many fields are not.'],
        ['Yes, if the speed is constant', 'Circulation rules it out.'],
        ['Only above the sea', 'Location does not matter.'],
      ], 'Gradient fields have no closed flow loops.', 'Circulation and potentials'),
    ],
  },
  {
    id: 'mvc-u7-7-2',
    title: 'Line Integrals of Scalar Functions',
    core: r`To add up a quantity along a curve $C$ (mass of a wire, charge on a filament, area of a curtain), integrate with respect to **arc length**. If $C$ is parametrised by $\mathbf r(t)$, $a\le t\le b$,
$$\int_Cf\,ds=\int_a^bf(\mathbf r(t))\,\|\mathbf r'(t)\|\,dt.$$

Properties:
- $\int_C1\,ds$ is the **length** of $C$.
- If $\delta$ is a linear density, $\int_C\delta\,ds$ is the **mass** of the wire.
- The value does **not** depend on the parametrisation, nor on the **direction** of travel ($ds>0$ always).
- If $f\ge0$, it is the area of a “curtain” of height $f$ standing on $C$.

For a straight segment from $\mathbf p$ to $\mathbf q$, use $\mathbf r(t)=\mathbf p+t(\mathbf q-\mathbf p)$, $0\le t\le1$, so $\|\mathbf r'\|$ is the segment’s length.`,
    terms: [
      ['Arc-length element', r`$ds=\|\mathbf r'(t)\|\,dt$.`],
      ['Scalar line integral', r`$\int_Cf\,ds$, the total of $f$ along $C$.`],
    ],
    math: [[r`\int_Cf\,ds=\int_a^bf(\mathbf r(t))\|\mathbf r'(t)\|\,dt`, 'Parametrise, then include the speed.']],
    example: {
      title: 'Around a circle',
      q: r`Evaluate $\int_C(x^2+y^2)\,ds$ where $C$ is the circle of radius 2.`,
      a: r`$\mathbf r=\langle2\cos t,2\sin t\rangle$, $\|\mathbf r'\|=2$, and $x^2+y^2=4$. So the integral is $\int_0^{2\pi}4\cdot2\,dt=16\pi\approx50.27$.`,
    },
    pitfall: [r`$\int_Cf\,ds=\int_a^bf(\mathbf r(t))\,dt$.`, r`The speed $\|\mathbf r'(t)\|$ is needed; without it the answer depends on how fast the curve is traced.`],
    extension: ['Curves of minimal energy', r`Physics often asks which curve makes a line integral smallest: light takes the path of least time ($\int n\,ds$, Fermat), and a hanging chain minimises potential energy ($\int y\,ds$), giving the catenary. The calculus of variations studies such problems.`],
    checks: [
      { p: r`$\int_C1\,ds$ for the segment from $(0,0)$ to $(3,4)$.`, hint: 'Length.', num: 5, tol: 0, why: 'The segment has length 5.' },
      { p: r`$\int_C1\,ds$ around the unit circle.`, hint: 'Circumference.', num: 6.283, tol: 0.001, why: r`$2\pi$.` },
    ],
    qs: [
      nq('application', r`$\int_C(x^2+y^2)\,ds$ around the circle of radius 2.`, 50.27, 0.05, r`$16\pi$.`, 'Scalar line integral'),
      nq('application', r`$\int_Cx\,ds$ along the segment from $(0,0)$ to $(3,4)$.`, 7.5, 0, r`$\mathbf r=\langle3t,4t\rangle$, $ds=5\,dt$: $\int_0^13t\cdot5\,dt=7.5$.`, 'Segments'),
      nq('application', r`A wire follows the helix $\langle\cos t,\sin t,t\rangle$, $0\le t\le2\pi$, with density $\delta=z$. Find its mass.`, 27.92, 0.02, r`$\|\mathbf r'\|=\sqrt2$, so $m=\int_0^{2\pi}t\sqrt2\,dt=2\sqrt2\pi^2\approx27.92$.`, 'Mass of a wire'),
      mc('concept', r`Reversing the direction of $C$ changes $\int_Cf\,ds$ how?`, [
        ['Not at all', 'Correct: ds is always positive.'],
        ['It changes sign', 'That happens for vector line integrals.'],
        ['It doubles', 'No.'],
        ['It becomes zero', 'No.'],
      ], 'Arc length has no direction.', 'Orientation', 1),
      mc('transfer', 'A fence follows a curved path C on a field, and its height at (x, y) is h(x, y). How much paint covers one side?', [
        ['∫_C h ds', 'Correct: the area of the curtain.'],
        ['∬ h dA', 'That is a volume over a region.'],
        ['h times the straight-line distance', 'The path is curved and h varies.'],
        ['∫_C h dx', 'dx misses the y-motion.'],
      ], 'Curtain area = scalar line integral.', 'Curtain areas'),
      mc('interpretation', 'Two parametrisations of the same curve, one twice as fast, give the same value of ∫_C f ds. Is that a coincidence?', [
        ['No: the faster speed doubles ‖r′‖ but halves the time interval, so they cancel', 'Correct.'],
        ['Yes, it is luck', 'It always happens.'],
        ['One of them must be wrong', 'Both are right.'],
        ['Only for circles', 'For every curve.'],
      ], 'Scalar line integrals are geometric.', 'Parametrisation independence'),
    ],
  },
  {
    id: 'mvc-u7-7-3',
    title: 'Line Integrals of Vector Fields',
    core: r`The **work** done by a force field $\mathbf F$ on a particle moving along $C$ is the sum of $\mathbf F\cdot d\mathbf r$, the component of force along the motion times the small displacement:
$$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_CP\,dx+Q\,dy\ (+R\,dz).$$

Key facts:
- **Direction matters.** Reversing the path changes the sign: $\int_{-C}\mathbf F\cdot d\mathbf r=-\int_C\mathbf F\cdot d\mathbf r$.
- If $\mathbf F$ is perpendicular to the path everywhere, the work is 0.
- Around a closed curve, $\oint_C\mathbf F\cdot d\mathbf r$ is called the **circulation**; it measures how much the field pushes you around the loop.

In general the value depends on the **path**, not only on the endpoints. The next two topics study when it does not.`,
    terms: [
      ['Work integral', r`$\int_C\mathbf F\cdot d\mathbf r$.`],
      ['Circulation', r`$\oint_C\mathbf F\cdot d\mathbf r$ around a closed curve.`],
      ['Orientation', 'The direction in which a curve is traversed.'],
    ],
    math: [[r`\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt`, 'Substitute the path, dot with the velocity, integrate.']],
    example: {
      title: 'Work along a parabola',
      q: r`Find $\int_C\mathbf F\cdot d\mathbf r$ for $\mathbf F=\langle x^2,xy\rangle$ along $y=x^2$ from $(0,0)$ to $(1,1)$.`,
      a: r`$\mathbf r=\langle t,t^2\rangle$, $\mathbf r'=\langle1,2t\rangle$, $\mathbf F=\langle t^2,t^3\rangle$. Then $\mathbf F\cdot\mathbf r'=t^2+2t^4$ and the integral is $\tfrac13+\tfrac25=\tfrac{11}{15}\approx0.733$.`,
    },
    pitfall: [r`Like $\int_Cf\,ds$, the work integral ignores direction.`, r`Reversing the path reverses $\mathbf r'$ and flips the sign. Walking against the wind is not the same as walking with it.`],
    extension: ['Ampère’s law', r`The circulation of the magnetic field around any closed loop equals $\mu_0$ times the current passing through the loop: $\oint\mathbf B\cdot d\mathbf r=\mu_0I$. Engineers use it to compute fields around wires and inside coils.`],
    checks: [
      { p: r`$\mathbf F=\langle1,0\rangle$ along the segment from $(0,0)$ to $(3,4)$.`, hint: r`Only the $x$-displacement counts.`, num: 3, tol: 0, why: r`$\int_0^1\langle1,0\rangle\cdot\langle3,4\rangle dt=3$.` },
      { p: r`Circulation of $\langle-y,x\rangle$ around the unit circle, counter-clockwise.`, hint: r`$\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t$.`, num: 6.283, tol: 0.001, why: r`$\int_0^{2\pi}1\,dt=2\pi$.` },
    ],
    qs: [
      nq('application', r`$\int_C\mathbf F\cdot d\mathbf r$ for $\mathbf F=\langle x^2,xy\rangle$ along $y=x^2$ from $(0,0)$ to $(1,1)$.`, 0.7333, 0.001, r`$\tfrac{11}{15}$.`, 'Work integrals'),
      nq('application', r`Circulation of $\langle-y,x\rangle$ around the circle of radius 2, counter-clockwise.`, 25.13, 0.05, r`$\mathbf F\cdot\mathbf r'=4$, so $8\pi$.`, 'Circulation'),
      nq('application', r`A 2 kg mass moves along a straight ramp from $(0,0,10)$ to $(8,6,0)$ m in the gravity field $\langle0,0,-19.6\rangle$ N. Work done by gravity in J?`, 196, 0, r`$\mathbf d=\langle8,6,-10\rangle$, $W=(-19.6)(-10)=196$.`, 'Work by gravity'),
      mc('concept', r`If $\mathbf F$ is perpendicular to $C$ at every point, then $\int_C\mathbf F\cdot d\mathbf r$ is…`, [
        ['0', 'Correct: F · r′ = 0 everywhere.'],
        ['the length of C', 'No.'],
        ['‖F‖ times the length', 'Only if F is tangent.'],
        ['undefined', 'It is defined.'],
      ], 'Only the tangential component does work.', 'Perpendicular fields', 1),
      mc('transfer', 'A cyclist rides a closed loop on a windy day. Which quantity measures the wind’s total help or hindrance over the loop?', [
        ['The circulation ∮ W · dr of the wind field around the loop', 'Correct.'],
        ['The average wind speed', 'Direction relative to the path matters.'],
        ['∫ ‖W‖ ds', 'Ignores direction.'],
        ['The loop’s area', 'Not by itself.'],
      ], 'Work against or with a field.', 'Circulation in practice'),
      mc('interpretation', r`Two different paths from $A$ to $B$ give different values of $\int\mathbf F\cdot d\mathbf r$. What does this tell you about $\mathbf F$?`, [
        ['F is not conservative', 'Correct: conservative fields give path-independent work.'],
        ['One computation is wrong', 'Path dependence is normal for most fields.'],
        ['F is zero', 'Then both would be 0.'],
        ['The paths must cross', 'Irrelevant.'],
      ], 'Path dependence rules out a potential.', 'Path dependence'),
    ],
  },
  {
    id: 'mvc-u7-7-4',
    title: 'Conservative Fields and Potential Functions',
    core: r`A field is **conservative** if $\mathbf F=\nabla f$ for some scalar **potential** $f$.

**Test in the plane.** For $\mathbf F=\langle P,Q\rangle$ with continuous partials:
- if $\mathbf F$ is conservative, then $P_y=Q_x$;
- conversely, if $P_y=Q_x$ on a **simply connected** region (no holes), $\mathbf F$ is conservative there.

In space the test is $\operatorname{curl}\mathbf F=\mathbf 0$ (Topic 8.2).

**Finding a potential.** Integrate $P$ in $x$, $f=\int P\,dx+g(y)$. Then differentiate in $y$, match with $Q$, and solve for $g$.

The hole matters. $\mathbf F=\dfrac{\langle-y,x\rangle}{x^2+y^2}$ satisfies $P_y=Q_x$ on the plane minus the origin, yet its circulation around the unit circle is $2\pi\ne0$. Locally it is $\nabla\theta$, but the angle $\theta$ cannot be defined continuously all the way round.`,
    terms: [
      ['Conservative field', r`$\mathbf F=\nabla f$.`],
      ['Potential function', r`A scalar $f$ with $\nabla f=\mathbf F$ (physicists often use $-f$).`],
      ['Simply connected', 'A connected region with no holes: every loop can shrink to a point inside it.'],
    ],
    math: [[r`\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}`, 'The cross-partials test (needs a simply connected region).']],
    example: {
      title: 'Recovering a potential',
      q: r`Show $\mathbf F=\langle2xy+1,\ x^2+3y^2\rangle$ is conservative and find $f$.`,
      a: r`$P_y=2x=Q_x$ on the whole plane, so $\mathbf F$ is conservative. $f=\int(2xy+1)\,dx=x^2y+x+g(y)$. Then $f_y=x^2+g'(y)=x^2+3y^2$ gives $g=y^3$. So $f=x^2y+x+y^3$ (plus any constant).`,
    },
    pitfall: [r`$P_y=Q_x$ always means conservative.`, r`Only on a simply connected region. The vortex field $\langle-y,x\rangle/(x^2+y^2)$ passes the test but has circulation $2\pi$ around the origin.`],
    extension: ['Energy conservation', r`Why “conservative”? If $\mathbf F=-\nabla U$ and Newton’s law holds, then kinetic plus potential energy is constant along every motion. Gravity and electrostatics conserve energy; friction and air drag are not gradient fields and dissipate it.`],
    checks: [
      { p: r`$\mathbf F=\langle2x,2y\rangle=\nabla f$. What is $f(1,2)-f(0,0)$?`, hint: r`$f=x^2+y^2$.`, num: 5, tol: 0, why: r`$1+4=5$.` },
      { p: r`Is $\langle y,x\rangle$ conservative?`, hint: r`Compare $P_y$ and $Q_x$.`, choices: ['Yes', 'No'], correct: 0, why: r`$P_y=1=Q_x$; $f=xy$.` },
    ],
    qs: [
      mc('application', 'Which field is conservative on the whole plane?', [
        [r`$\langle2xy,x^2\rangle$`, r`Correct: $P_y=2x=Q_x$; $f=x^2y$.`],
        [r`$\langle-y,x\rangle$`, r`$P_y=-1\ne1=Q_x$.`],
        [r`$\langle xy,x\rangle$`, r`$P_y=x\ne1=Q_x$.`],
        [r`$\langle y^2,x\rangle$`, r`$P_y=2y\ne1=Q_x$.`],
      ], 'Apply the cross-partials test.', 'Testing for conservative fields', 2),
      nq('application', r`$\mathbf F=\langle2xy+1,x^2+3y^2\rangle$. Find $\int_C\mathbf F\cdot d\mathbf r$ along any path from $(0,0)$ to $(1,1)$.`, 3, 0, r`$f=x^2y+x+y^3$; $f(1,1)-f(0,0)=3$.`, 'Using a potential'),
      nq('application', r`$\mathbf F=\langle yz,xz,xy\rangle$. Find the work from $(0,0,0)$ to $(1,2,3)$.`, 6, 0, r`$f=xyz$, so $6-0=6$.`, 'Potentials in 3D'),
      mc('concept', r`If $\mathbf F$ is conservative, then $\oint_C\mathbf F\cdot d\mathbf r$ around any closed curve is…`, [
        ['0', 'Correct: the potential returns to its starting value.'],
        ['2π', 'That is the vortex, which is not conservative on its domain.'],
        ['the enclosed area', 'No.'],
        ['undefined', 'It is defined.'],
      ], 'Closed loops in a gradient field give zero.', 'Closed loops', 1),
      mc('transfer', 'A cyclist rides up a hill and back down by a different road to the start. Which force does zero net work over the round trip?', [
        ['Gravity, because it is conservative', 'Correct.'],
        ['Air resistance', 'Drag always opposes motion: it does negative work on every road.'],
        ['Friction in the brakes', 'Friction dissipates energy.'],
        ['None', 'Gravity does.'],
      ], 'Conservative forces: zero work round any loop.', 'Energy in physics'),
      mc('interpretation', r`For $\mathbf F=\langle-y,x\rangle/(x^2+y^2)$, $P_y=Q_x$ everywhere except the origin, yet $\oint\mathbf F\cdot d\mathbf r=2\pi$ around the unit circle. Which statement is right?`, [
        ['The test needs a simply connected region; the hole at the origin allows non-zero circulation', 'Correct.'],
        ['The circulation must actually be 0', 'Direct computation gives 2π.'],
        ['Green’s theorem is false', 'It does not apply to a region containing the singularity.'],
        ['F is conservative on the punctured plane', 'Then the loop integral would be 0.'],
      ], 'Topology matters.', 'The vortex field', 3),
    ],
  },
  {
    id: 'mvc-u7-7-5',
    title: 'The Fundamental Theorem for Line Integrals',
    core: r`If $C$ runs from $A=\mathbf r(a)$ to $B=\mathbf r(b)$ and $f$ is differentiable with continuous gradient on $C$, then
$$\int_C\nabla f\cdot d\mathbf r=f(B)-f(A).$$
This is the Fundamental Theorem of Calculus along a curve: the chain rule gives $\frac{d}{dt}f(\mathbf r(t))=\nabla f\cdot\mathbf r'(t)$.

For a field $\mathbf F$ with continuous components on an open connected region, the following are **equivalent**:
1. $\mathbf F$ is conservative ($\mathbf F=\nabla f$).
2. $\int_C\mathbf F\cdot d\mathbf r$ is **independent of path** (depends only on the endpoints).
3. $\oint_C\mathbf F\cdot d\mathbf r=0$ for every closed curve $C$.

In physics, the work done by a conservative force equals the **drop in potential energy**. Gravity near a planet: $\mathbf F=\nabla\!\left(\frac{GMm}{\|\mathbf r\|}\right)$, so moving from distance $r_1$ to $r_2$ gives work $GMm\left(\frac1{r_2}-\frac1{r_1}\right)$.`,
    terms: [
      ['Path independence', 'The integral depends only on the endpoints, not the route.'],
      ['Fundamental theorem for line integrals', r`$\int_C\nabla f\cdot d\mathbf r=f(\text{end})-f(\text{start})$.`],
    ],
    math: [[r`\int_C\nabla f\cdot d\mathbf r=f(B)-f(A)`, 'Only the endpoints matter.']],
    example: {
      title: 'Skipping the parametrisation',
      q: r`Compute $\int_C\nabla f\cdot d\mathbf r$ for $f=x^2y+y^3$ along any curve from $(0,0)$ to $(2,1)$.`,
      a: r`$f(2,1)-f(0,0)=4+1-0=5$. No parametrisation is needed, however complicated the curve.`,
    },
    pitfall: ['The theorem applies to any vector field.', r`Only to gradient fields. For a non-conservative field you must parametrise the path.`],
    extension: ['Voltage', r`The electrostatic field is $\mathbf E=-\nabla V$. The fundamental theorem says the work per unit charge from $A$ to $B$ is $V(A)-V(B)$ whatever the route, which is why a battery has a single well-defined voltage.`],
    checks: [
      { p: r`$\int_C\nabla(xy)\cdot d\mathbf r$ from $(1,1)$ to $(2,3)$.`, hint: r`$f(B)-f(A)$.`, num: 5, tol: 0, why: r`$6-1=5$.` },
      { p: r`$\oint_C\nabla f\cdot d\mathbf r$ around any closed curve.`, hint: 'Start = end.', num: 0, tol: 0, why: r`$f(A)-f(A)=0$.` },
    ],
    qs: [
      nq('application', r`$\int_C\nabla(x^2+y^2+z^2)\cdot d\mathbf r$ from $(1,0,0)$ to $(1,2,2)$.`, 8, 0, r`$9-1=8$.`, 'Fundamental theorem'),
      nq('application', r`$\mathbf F=\langle yz,xz,xy\rangle$ along the helix $\langle\cos t,\sin t,t\rangle$, $0\le t\le2\pi$.`, 0, 0, r`$\mathbf F=\nabla(xyz)$. Start $(1,0,0)$, end $(1,0,2\pi)$: both give $xyz=0$.`, 'Path independence'),
      nq('application', r`A 2 C charge moves from a point at 10 V to a point at 4 V. How much work (J) does the electric field do?`, 12, 0, r`$W=q(V_A-V_B)=2\cdot6=12$ J, along any path.`, 'Voltage and work'),
      mc('concept', 'Which is NOT equivalent to “F is conservative” on an open connected region?', [
        ['‖F‖ is constant', 'Correct: constant length is unrelated.'],
        ['Line integrals of F are path-independent', 'Equivalent.'],
        ['∮ F · dr = 0 for every closed curve', 'Equivalent.'],
        ['F = ∇f for some f', 'That is the definition.'],
      ], 'Three equivalent conditions.', 'Equivalences', 2),
      mc('transfer', 'A hiker’s altitude is h(x, y). She walks a winding trail from the car park to the summit. What does ∫ ∇h · dr along the trail give?', [
        ['The total gain in altitude: h(summit) − h(car park)', 'Correct.'],
        ['The trail’s length', 'That is ∫ ds.'],
        ['The total climbing including descents', 'Descents subtract.'],
        ['Zero', 'Only for a closed loop.'],
      ], 'Net change of a potential.', 'Net change'),
      mc('interpretation', 'A lab measures ∮ F · dr ≈ 3.2 around a closed loop in a force field. What can you conclude?', [
        ['F is not conservative on any region containing that loop', 'Correct.'],
        ['F is conservative', 'Then the loop integral would be 0.'],
        ['The measurement proves energy is conserved', 'The opposite.'],
        ['Nothing at all', 'It rules out a potential.'],
      ], 'Non-zero circulation ⇒ no potential.', 'Detecting non-conservative fields'),
    ],
  },
  /* ---------------- Unit 8: Vector Calculus Theorems ---------------- */
  {
    id: 'mvc-u8-8-1',
    title: 'Green’s Theorem',
    core: r`Let $C$ be a positively oriented (counter-clockwise), piecewise-smooth, simple closed curve bounding a region $D$, and let $P,Q$ have continuous partial derivatives. Then
$$\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA.$$
It turns circulation around the boundary into a double integral of the **circulation density** $Q_x-P_y$ inside.

Uses:
- **Simplifying computations.** A messy loop integral can become an easy area integral, or the reverse.
- **Area.** Choosing $Q_x-P_y=1$ gives
$$\text{Area}(D)=\oint_Cx\,dy=-\oint_Cy\,dx=\tfrac12\oint_C(x\,dy-y\,dx).$$
A **planimeter** measures areas of maps this way by tracing the boundary.
- **Regions with holes.** Orient the outer boundary counter-clockwise and inner boundaries clockwise.

Clockwise traversal flips the sign.`,
    terms: [
      ['Positive orientation', 'Counter-clockwise: the region stays on your left as you walk.'],
      ['Circulation density', r`$Q_x-P_y$, the scalar curl in the plane.`],
      ['Planimeter', 'A mechanical instrument that measures area by tracing a boundary.'],
    ],
    math: [[r`\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA`, 'Boundary circulation = total interior rotation.']],
    example: {
      title: 'A loop integral as an area integral',
      q: r`Evaluate $\oint_C(x^2-y)\,dx+x\,dy$ around the unit square $[0,1]^2$, counter-clockwise.`,
      a: r`$Q_x-P_y=1-(-1)=2$. So the integral is $\iint_D2\,dA=2\cdot1=2$, without parametrising four edges.`,
    },
    pitfall: ['Green’s theorem holds for any orientation of C.', 'It needs the positive (counter-clockwise) orientation. Clockwise gives the negative.'],
    extension: ['Green and the planimeter', r`George Green, a self-taught miller from Nottingham, published his theorem in 1828 for electricity and magnetism. Jakob Amsler’s polar planimeter (1854) computes $\oint x\,dy$ with a rolling wheel and was used to measure land areas, engine indicator diagrams and heart volumes from X-rays.`],
    checks: [
      { p: r`$\oint_Cx\,dy$ around the unit square, counter-clockwise.`, hint: 'Area formula.', num: 1, tol: 0, why: 'It equals the area, 1.' },
      { p: r`$\oint_C-y\,dx+x\,dy$ around the unit circle, counter-clockwise.`, hint: r`$Q_x-P_y=2$.`, num: 6.283, tol: 0.001, why: r`$2\cdot\pi=2\pi$.` },
    ],
    qs: [
      nq('application', r`$\oint_C(x^2-y)\,dx+x\,dy$ around $[0,1]^2$, counter-clockwise.`, 2, 0, r`$\iint2\,dA=2$.`, 'Green’s theorem'),
      nq('application', r`$\oint_Cxy\,dx+x^2\,dy$ around the triangle $(0,0)$, $(1,0)$, $(0,1)$, counter-clockwise.`, 0.1667, 0.001, r`$Q_x-P_y=2x-x=x$; $\iint_Dx\,dA=\int_0^1x(1-x)\,dx=\tfrac16$.`, 'Green on a triangle'),
      nq('application', r`Use $\tfrac12\oint(x\,dy-y\,dx)$ to find the area of the ellipse $x=3\cos t$, $y=2\sin t$.`, 18.85, 0.01, r`$x\,dy-y\,dx=6(\cos^2t+\sin^2t)\,dt$, so $\tfrac12\cdot6\cdot2\pi=6\pi$.`, 'Area by Green'),
      mc('concept', 'If C is traversed clockwise, the line integral equals…', [
        ['−∬ (Q_x − P_y) dA', 'Correct.'],
        ['∬ (Q_x − P_y) dA', 'That is counter-clockwise.'],
        ['0', 'Not in general.'],
        ['∬ (P_y − Q_x) dA only for squares', 'It holds for all regions.'],
      ], 'Orientation flips the sign.', 'Orientation', 1),
      mc('transfer', 'A surveyor walks around the edge of a field with a GPS, recording points (x_k, y_k). Which formula gives the area?', [
        ['½ Σ (x_k y_{k+1} − x_{k+1} y_k), the discrete form of ½∮(x dy − y dx)', 'Correct: the shoelace formula.'],
        ['The perimeter squared', 'Not an area formula.'],
        ['Σ x_k y_k', 'Not invariant.'],
        ['The largest x times the largest y', 'A bounding box, not the area.'],
      ], 'Green’s theorem behind the shoelace formula.', 'Shoelace formula', 3),
      mc('interpretation', 'For F = ⟨P, Q⟩ with Q_x − P_y = 0 everywhere in a region without holes, what does Green’s theorem say about circulation around loops there?', [
        ['It is 0 around every loop, so F is conservative there', 'Correct.'],
        ['It equals the area', 'Only if Q_x − P_y = 1.'],
        ['It is undefined', 'It is defined and zero.'],
        ['It depends on the loop’s shape', 'All give 0.'],
      ], 'Zero circulation density ⇒ zero circulation.', 'Green and conservative fields'),
    ],
  },
  {
    id: 'mvc-u8-8-2',
    title: 'Curl and Divergence',
    core: r`With the operator $\nabla=\langle\partial_x,\partial_y,\partial_z\rangle$, a field $\mathbf F=\langle P,Q,R\rangle$ has two derivatives.

The **divergence** is a scalar:
$$\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=P_x+Q_y+R_z.$$
It is the net **outflow per unit volume** at a point. Positive means a **source**, negative a **sink**, and zero means **incompressible** flow.

The **curl** is a vector:
$$\operatorname{curl}\mathbf F=\nabla\times\mathbf F=\langle R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\rangle.$$
Its direction is the axis of local rotation (right-hand rule), and its length measures the rotation. For a rigid rotation with angular velocity $\omega$ about the $z$-axis, $\mathbf v=\langle-\omega y,\omega x,0\rangle$ has curl $\langle0,0,2\omega\rangle$. The planar quantity $Q_x-P_y$ of Green’s theorem is its $z$-component.

Two identities (for $C^2$ functions):
$$\operatorname{curl}(\nabla f)=\mathbf 0,\qquad\operatorname{div}(\operatorname{curl}\mathbf F)=0.$$
On all of $\mathbb R^3$, $\operatorname{curl}\mathbf F=\mathbf 0$ implies $\mathbf F$ is conservative.`,
    terms: [
      ['Divergence', r`$\nabla\cdot\mathbf F$, outflow per unit volume.`],
      ['Curl', r`$\nabla\times\mathbf F$, local rotation (axis and strength).`],
      ['Incompressible', r`$\operatorname{div}\mathbf F=0$: no sources or sinks.`],
      ['Irrotational', r`$\operatorname{curl}\mathbf F=\mathbf 0$.`],
    ],
    math: [[r`\nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}`, 'The cross-product mnemonic.']],
    example: {
      title: 'Computing both',
      q: r`$\mathbf F=\langle xy,\ yz,\ zx\rangle$. Find $\operatorname{div}\mathbf F$ and $\operatorname{curl}\mathbf F$ at $(1,2,3)$.`,
      a: r`$\operatorname{div}\mathbf F=y+z+x=6$. $\operatorname{curl}\mathbf F=\langle\partial_y(zx)-\partial_z(yz),\ \partial_z(xy)-\partial_x(zx),\ \partial_x(yz)-\partial_y(xy)\rangle=\langle-y,-z,-x\rangle=\langle-2,-3,-1\rangle$.`,
    },
    pitfall: ['Divergence is a vector and curl is a number.', 'The reverse: divergence is a scalar (a dot product with ∇) and curl is a vector (a cross product with ∇). Only in the plane does curl reduce to the single number Q_x − P_y.'],
    extension: ['Maxwell’s equations', r`All of classical electromagnetism is four statements about curl and divergence: $\nabla\cdot\mathbf E=\rho/\varepsilon_0$, $\nabla\cdot\mathbf B=0$, $\nabla\times\mathbf E=-\partial_t\mathbf B$, $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial_t\mathbf E$. Combining them predicts light as an electromagnetic wave.`],
    checks: [
      { p: r`$\operatorname{div}\langle x,y,z\rangle=?$`, hint: '1 + 1 + 1.', num: 3, tol: 0, why: 'Radial outflow everywhere.' },
      { p: r`$z$-component of $\operatorname{curl}\langle-y,x,0\rangle$?`, hint: r`$Q_x-P_y$.`, num: 2, tol: 0, why: r`$1-(-1)=2$: rigid rotation with $\omega=1$.` },
    ],
    qs: [
      nq('application', r`$\operatorname{div}\langle xy,yz,zx\rangle$ at $(1,2,3)$.`, 6, 0, r`$y+z+x=6$.`, 'Divergence'),
      nq('application', r`$z$-component of $\operatorname{curl}\langle xy,yz,zx\rangle$ at $(1,2,3)$.`, -1, 0, r`$\partial_x(yz)-\partial_y(xy)=0-x=-1$.`, 'Curl'),
      mc('concept', r`For any $C^2$ field $\mathbf F$, $\operatorname{div}(\operatorname{curl}\mathbf F)=$`, [
        ['0', 'Correct: mixed partials cancel in pairs.'],
        ['curl(div F)', 'div F is a scalar; its curl is undefined.'],
        ['‖F‖²', 'No.'],
        ['It depends on F', 'It is always 0.'],
      ], 'A standard identity.', 'Vector identities', 2),
      mc('concept', 'Water flowing through a pipe with no leaks and constant density has velocity field v. Which is true?', [
        ['div v = 0', 'Correct: incompressible flow.'],
        ['curl v = 0 necessarily', 'Flow can swirl.'],
        ['v = 0', 'Water moves.'],
        ['div v > 0', 'That would need a source.'],
      ], 'Conservation of mass for a constant-density fluid.', 'Incompressibility'),
      mc('transfer', 'A satellite map of wind shows a hurricane rotating counter-clockwise (seen from above) in the northern hemisphere. What sign does the vertical component of the wind’s curl have in the eye-wall?', [
        ['Positive (pointing up)', 'Correct: counter-clockwise rotation from above, by the right-hand rule.'],
        ['Negative', 'That is clockwise rotation.'],
        ['Zero', 'Rotation gives non-zero curl.'],
        ['Undefined', 'Curl is defined for smooth winds.'],
      ], 'Meteorologists call this vertical vorticity.', 'Vorticity'),
      mc('interpretation', 'A chemist finds div J < 0 at a point for the flux J of a dissolved substance. What is happening there?', [
        ['More flows in than out: the substance is accumulating (a sink)', 'Correct.'],
        ['The substance is being produced', 'That is div J > 0.'],
        ['The flow is rotating', 'That is curl.'],
        ['There is no flow', 'J need not be zero.'],
      ], 'Negative divergence = net inflow.', 'Sources and sinks'),
    ],
  },
  {
    id: 'mvc-u8-8-3',
    title: 'Parametric Surfaces',
    core: r`A **parametric surface** is the image of a map $\mathbf r(u,v)=\langle x(u,v),y(u,v),z(u,v)\rangle$ from a region $D$ of the $uv$-plane. Examples:
- The sphere of radius $a$: $\mathbf r(\varphi,\theta)=\langle a\sin\varphi\cos\theta,\ a\sin\varphi\sin\theta,\ a\cos\varphi\rangle$.
- The cylinder of radius $a$: $\mathbf r(\theta,z)=\langle a\cos\theta,a\sin\theta,z\rangle$.
- A graph $z=g(x,y)$: $\mathbf r(x,y)=\langle x,y,g(x,y)\rangle$.

The partial derivatives $\mathbf r_u$ and $\mathbf r_v$ are **tangent vectors**, so $\mathbf r_u\times\mathbf r_v$ is a **normal vector**. A small $du\,dv$ patch maps to a parallelogram of area $\|\mathbf r_u\times\mathbf r_v\|\,du\,dv$, giving the **surface area**
$$A(S)=\iint_D\|\mathbf r_u\times\mathbf r_v\|\,du\,dv.$$
For a graph, $\|\mathbf r_x\times\mathbf r_y\|=\sqrt{1+g_x^2+g_y^2}$. For the sphere, $\|\mathbf r_\varphi\times\mathbf r_\theta\|=a^2\sin\varphi$, which gives $4\pi a^2$.`,
    terms: [
      ['Parametric surface', r`The image of $\mathbf r(u,v)$ over a parameter region $D$.`],
      ['Normal vector', r`$\mathbf r_u\times\mathbf r_v$.`],
      ['Surface area element', r`$dS=\|\mathbf r_u\times\mathbf r_v\|\,du\,dv$.`],
    ],
    math: [[r`A=\iint_D\sqrt{1+g_x^2+g_y^2}\,dA`, 'Surface area of a graph z = g(x, y).']],
    example: {
      title: 'Area of a paraboloid cap',
      q: r`Find the area of $z=x^2+y^2$ below $z=1$.`,
      a: r`$\sqrt{1+4x^2+4y^2}=\sqrt{1+4r^2}$. In polar coordinates: $\int_0^{2\pi}\int_0^1\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\cdot\tfrac1{12}\left(5^{3/2}-1\right)=\tfrac\pi6\left(5\sqrt5-1\right)\approx5.330$.`,
    },
    pitfall: [r`Surface area is $\iint_D1\,du\,dv$.`, r`That is the area of the parameter region. The stretching factor $\|\mathbf r_u\times\mathbf r_v\|$ is needed, as in every change of variables.`],
    extension: ['Gauss’s curvature', r`From $\mathbf r_u,\mathbf r_v$ and their derivatives one can compute the **Gaussian curvature** of a surface. Gauss proved (Theorema Egregium, 1827) that it depends only on distances measured within the surface, which is why no flat map of the Earth can preserve all distances.`],
    checks: [
      { p: r`Area of the plane $z=2x+2y$ above the unit square.`, hint: r`$\sqrt{1+4+4}$.`, num: 3, tol: 0, why: r`The constant stretch factor is 3, and the square has area 1.` },
      { p: r`Area of a sphere of radius 2.`, hint: r`$4\pi a^2$.`, num: 50.27, tol: 0.05, why: r`$16\pi\approx50.27$.` },
    ],
    qs: [
      nq('application', r`Area of $z=x^2+y^2$ below $z=1$.`, 5.330, 0.005, r`$\tfrac\pi6(5\sqrt5-1)\approx5.330$.`, 'Area of a graph'),
      nq('application', r`Area of the plane $z=3x+4y$ above the unit square $[0,1]^2$.`, 5.099, 0.001, r`$\sqrt{1+9+16}=\sqrt{26}\approx5.099$.`, 'Area of a plane piece'),
      nq('application', r`Lateral area of the cylinder of radius 2, height 5, via $\|\mathbf r_\theta\times\mathbf r_z\|=2$.`, 62.83, 0.01, r`$\int_0^{2\pi}\int_0^52\,dz\,d\theta=20\pi$.`, 'Cylinder area'),
      mc('concept', r`For $\mathbf r(u,v)$, which vector is normal to the surface?`, [
        [r`$\mathbf r_u\times\mathbf r_v$`, 'Correct: perpendicular to both tangent vectors.'],
        [r`$\mathbf r_u+\mathbf r_v$`, 'A tangent vector.'],
        [r`$\mathbf r_u\cdot\mathbf r_v$`, 'A number.'],
        [r`$\mathbf r$`, 'Only for spheres centred at the origin.'],
      ], 'Cross the tangent vectors.', 'Normals', 1),
      mc('transfer', 'An architect needs the amount of glass for a dome shaped like z = 4 − x² − y² above z = 0. Which integral gives it?', [
        ['∬ over the disk x² + y² ≤ 4 of √(1 + 4x² + 4y²) dA', 'Correct.'],
        ['∬ over the disk of (4 − x² − y²) dA', 'That is a volume.'],
        ['π · 2²', 'The flat footprint, not the curved area.'],
        ['∫ of the circumference', 'Not an area.'],
      ], 'Area of a graph needs the stretch factor.', 'Surface area in design'),
      mc('interpretation', r`At a point of a parametric surface, $\mathbf r_u\times\mathbf r_v=\mathbf 0$. What does that mean?`, [
        ['The parametrisation is degenerate there (e.g. a pole of the sphere), not necessarily the surface', 'Correct.'],
        ['The surface has a hole', 'Not implied.'],
        ['The surface area is zero', 'Only at that point is the factor zero.'],
        ['The surface is flat', 'Flat surfaces have non-zero normals.'],
      ], 'Coordinate singularities, like the poles in latitude–longitude.', 'Degenerate points'),
    ],
  },
  {
    id: 'mvc-u8-8-4',
    title: 'Surface Integrals and Flux',
    core: r`The **surface integral** of a scalar function over $S=\mathbf r(D)$ adds $f$ over the surface:
$$\iint_Sf\,dS=\iint_Df(\mathbf r(u,v))\,\|\mathbf r_u\times\mathbf r_v\|\,du\,dv.$$
With $f$ a density, it gives the mass of a thin shell.

The **flux** of a vector field through an **oriented** surface with unit normal $\mathbf n$ measures how much of the field passes through:
$$\iint_S\mathbf F\cdot d\mathbf S=\iint_S\mathbf F\cdot\mathbf n\,dS=\iint_D\mathbf F(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv,$$
provided $\mathbf r_u\times\mathbf r_v$ points the chosen way; otherwise flip the sign.

For a closed surface, the standard orientation is the **outward** normal. If $\mathbf F$ is a fluid velocity, flux is volume per unit time crossing $S$. Only the normal component counts: a field tangent to $S$ has zero flux.`,
    terms: [
      ['Surface integral', r`$\iint_Sf\,dS$, the total of $f$ over $S$.`],
      ['Flux', r`$\iint_S\mathbf F\cdot\mathbf n\,dS$, the amount of field crossing $S$.`],
      ['Orientation', 'A continuous choice of unit normal on the surface.'],
    ],
    math: [[r`\iint_S\mathbf F\cdot d\mathbf S=\iint_D\mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,dA`, 'Flux through a parametric surface.']],
    example: {
      title: 'Flux of the radial field through a sphere',
      q: r`Find the outward flux of $\mathbf F=\langle x,y,z\rangle$ through the sphere of radius $a$.`,
      a: r`On the sphere, $\mathbf n=\mathbf r/a$, so $\mathbf F\cdot\mathbf n=\|\mathbf r\|^2/a=a$. The flux is $a\cdot4\pi a^2=4\pi a^3$; for $a=1$ it is $4\pi\approx12.57$.`,
    },
    pitfall: ['Flux does not depend on which side of the surface is chosen.', 'Reversing the orientation reverses n and changes the sign of the flux.'],
    extension: ['Non-orientable surfaces', r`A Möbius strip has only one side, so no continuous normal exists and flux through it is undefined. Its surface area, a scalar integral, is still fine.`],
    checks: [
      { p: r`Flux of $\langle0,0,1\rangle$ upward through the unit square in the plane $z=5$.`, hint: r`$\mathbf F\cdot\mathbf n=1$.`, num: 1, tol: 0, why: '1 × area 1.' },
      { p: r`$\iint_S1\,dS$ over the unit sphere.`, hint: 'Surface area.', num: 12.566, tol: 0.01, why: r`$4\pi$.` },
    ],
    qs: [
      nq('application', r`Outward flux of $\langle x,y,z\rangle$ through the unit sphere.`, 12.566, 0.01, r`$4\pi$.`, 'Flux through a sphere'),
      nq('application', r`$\iint_Sz\,dS$ over the upper unit hemisphere.`, 3.1416, 0.001, r`$dS=\sin\varphi\,d\varphi\,d\theta$, $z=\cos\varphi$: $2\pi\int_0^{\pi/2}\cos\varphi\sin\varphi\,d\varphi=\pi$.`, 'Scalar surface integral'),
      nq('application', r`Upward flux of the constant field $\langle0,0,3\rangle$ through the hemisphere $x^2+y^2+z^2=4$, $z\ge0$.`, 37.70, 0.05, r`It equals the flux through the flat disk of radius 2 (same boundary, no divergence): $3\cdot4\pi=12\pi$.`, 'Flux of a constant field'),
      mc('concept', 'What changes if you reverse the orientation of S?', [
        ['The flux changes sign; ∬ f dS does not', 'Correct.'],
        ['Both change sign', 'Scalar integrals ignore orientation.'],
        ['Neither changes', 'Flux does.'],
        ['The surface area changes', 'Area is unchanged.'],
      ], 'Orientation matters only for flux.', 'Orientation', 1),
      mc('transfer', 'A fishing net is held in a river with velocity field v (m/s). What gives the volume of water passing through the net each second?', [
        ['∬ v · n dS over the net', 'Correct: flux.'],
        ['Speed × net area', 'Only if v is uniform and perpendicular to the net.'],
        ['∬ ‖v‖ dS', 'Counts flow along the net too.'],
        ['∭ div v dV', 'The net is not a closed surface.'],
      ], 'Flux = volume rate.', 'Flux of a fluid'),
      mc('interpretation', 'A computation gives zero flux of a wind field through a vertical wall. Must the wind be calm at the wall?', [
        ['No: the wind may blow parallel to the wall, or in through one part and out through another', 'Correct.'],
        ['Yes', 'Zero flux does not mean zero field.'],
        ['Only if the wall is closed', 'A wall is not closed.'],
        ['The computation must be wrong', 'Zero is possible.'],
      ], 'Flux counts only the net normal component.', 'Zero flux'),
    ],
  },
  {
    id: 'mvc-u8-8-5',
    title: 'Stokes’ Theorem',
    core: r`Let $S$ be an oriented, piecewise-smooth surface bounded by a simple closed curve $C$, oriented by the **right-hand rule**: with your thumb along $\mathbf n$, your fingers curl in the direction of $C$. Then
$$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S.$$
The circulation around the boundary equals the flux of the curl through the surface.

Consequences:
- Green’s theorem is the special case of a flat surface in the $xy$-plane.
- **Surface independence.** Any two surfaces with the same boundary (and compatible orientation) give the same flux of $\nabla\times\mathbf F$. So choose the easiest, often a flat disk.
- If $\nabla\times\mathbf F=\mathbf 0$, every closed loop that bounds a surface in the domain has zero circulation.

In physics, Stokes’ theorem turns Faraday’s law $\nabla\times\mathbf E=-\partial_t\mathbf B$ into its integral form: the EMF around a loop equals minus the rate of change of magnetic flux through it.`,
    terms: [
      ['Stokes’ theorem', r`$\oint_{\partial S}\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot d\mathbf S$.`],
      ['Induced orientation', 'The boundary direction given by the right-hand rule from the surface normal.'],
    ],
    math: [[r`\oint_C\mathbf F\cdot d\mathbf r=\iint_S\operatorname{curl}\mathbf F\cdot\mathbf n\,dS`, 'Circulation = flux of curl.']],
    example: {
      title: 'Two surfaces, one answer',
      q: r`Verify Stokes’ theorem for $\mathbf F=\langle-y,x,0\rangle$ with $C$ the unit circle in the $xy$-plane (counter-clockwise from above).`,
      a: r`Directly, $\oint\mathbf F\cdot d\mathbf r=2\pi$ (Topic 7.3). $\operatorname{curl}\mathbf F=\langle0,0,2\rangle$. Through the flat unit disk with $\mathbf n=\mathbf k$: $2\cdot\pi=2\pi$. Through the upper hemisphere instead, the flux of the constant field $\langle0,0,2\rangle$ is also $2\cdot\pi$ (its projection onto the disk). All three agree.`,
    },
    pitfall: ['Any orientation of C may be paired with S.', 'C must be oriented by the right-hand rule relative to the chosen normal of S. Pairing the wrong direction flips the sign.'],
    extension: ['One theorem to rule them all', r`In the language of differential forms, the fundamental theorem of calculus, the fundamental theorem for line integrals, Green, Stokes and the divergence theorem are all one statement: $\int_{\partial M}\omega=\int_Md\omega$. The integral of a derivative over a region equals the integral of the function over its boundary.`],
    checks: [
      { p: r`$z$-component of $\operatorname{curl}\langle-y,x,0\rangle$?`, hint: r`$Q_x-P_y$.`, num: 2, tol: 0, why: r`$1+1=2$.` },
      { p: r`Circulation of $\langle-y,x,0\rangle$ around the circle of radius 3 in the $xy$-plane (counter-clockwise).`, hint: r`$2\times$ area.`, num: 56.55, tol: 0.05, why: r`$2\cdot9\pi=18\pi\approx56.55$.` },
    ],
    qs: [
      nq('application', r`$\mathbf F=\langle z,x,y\rangle$. Use Stokes to find $\oint_C\mathbf F\cdot d\mathbf r$ around the unit circle in the $xy$-plane, counter-clockwise.`, 3.1416, 0.001, r`$\operatorname{curl}\mathbf F=\langle1,1,1\rangle$; flux through the disk with $\mathbf n=\mathbf k$ is $1\cdot\pi$.`, 'Using Stokes'),
      nq('application', r`Circulation of $\langle-y,x,0\rangle$ around the circle of radius 3 (counter-clockwise from above).`, 56.55, 0.05, r`$18\pi$.`, 'Circulation via curl'),
      nq('application', r`$\mathbf F=\nabla(x^2yz)$. Find $\oint_C\mathbf F\cdot d\mathbf r$ around any closed curve bounding a surface.`, 0, 0, r`$\operatorname{curl}\nabla f=\mathbf 0$, so the flux of the curl is 0.`, 'Curl-free fields'),
      mc('concept', r`Two surfaces $S_1$ (a disk) and $S_2$ (a hemisphere) share the boundary circle $C$ with compatible orientation. Then $\iint_{S_1}\nabla\times\mathbf F\cdot d\mathbf S$ and $\iint_{S_2}\nabla\times\mathbf F\cdot d\mathbf S$ are…`, [
        ['equal: both equal ∮_C F · dr', 'Correct.'],
        ['different, because the surfaces differ', 'The theorem says otherwise.'],
        ['opposite in sign', 'Only with incompatible orientation.'],
        ['both zero', 'Only if the circulation is zero.'],
      ], 'Surface independence.', 'Surface independence', 2),
      mc('transfer', 'A changing magnetic field passes through a wire loop. By Faraday’s law in integral form, what drives a current around the loop?', [
        ['The circulation of E around the loop, which equals −d/dt of the magnetic flux through it', 'Correct: Stokes applied to ∇ × E = −∂B/∂t.'],
        ['The divergence of B', 'div B = 0 always.'],
        ['The loop’s length alone', 'The flux change matters.'],
        ['The constant magnetic field', 'A constant flux induces nothing.'],
      ], 'Stokes connects the differential and integral laws.', 'Faraday’s law'),
      mc('interpretation', 'A paddle wheel placed in a fluid spins fastest when its axis is along a certain direction n. What does n tell you?', [
        ['n is the direction of curl v at that point', 'Correct: circulation per area is maximal along the curl.'],
        ['n is the flow direction', 'The flow can be perpendicular to the curl.'],
        ['n points to the sink', 'That is divergence.'],
        ['Nothing', 'It measures the curl’s direction.'],
      ], 'Curl · n = circulation density around n.', 'Physical curl'),
    ],
  },
  {
    id: 'mvc-u8-8-6',
    title: 'The Divergence Theorem',
    core: r`Let $E$ be a solid region whose boundary $S$ is a closed, piecewise-smooth surface with **outward** orientation. If $\mathbf F$ has continuous partial derivatives, then
$$\iint_S\mathbf F\cdot d\mathbf S=\iiint_E\nabla\cdot\mathbf F\,dV.$$
The net outflow through the boundary equals the total of the sources inside. It is also called **Gauss’s theorem** or Ostrogradsky’s theorem.

Uses:
- A flux through a **closed** surface made of several pieces becomes one volume integral.
- If $\nabla\cdot\mathbf F=0$ (incompressible), the net flux through every closed surface is zero: what flows in flows out.
- **Gauss’s law.** For a point charge, $\nabla\cdot\mathbf E=0$ away from the charge. So the flux through **any** closed surface around it equals the flux through a small sphere, $Q/\varepsilon_0$, whatever its shape or size.
- The **continuity equation** $\partial_t\rho+\nabla\cdot(\rho\mathbf v)=0$ for conservation of mass comes from applying the theorem to an arbitrary small volume.`,
    terms: [
      ['Divergence theorem', r`$\oiint_{\partial E}\mathbf F\cdot d\mathbf S=\iiint_E\nabla\cdot\mathbf F\,dV$.`],
      ['Outward normal', 'The orientation of a closed surface pointing away from the enclosed solid.'],
      ['Gauss’s law', r`Electric flux through a closed surface $=Q_{\text{enc}}/\varepsilon_0$.`],
    ],
    math: [[r`\iint_S\mathbf F\cdot\mathbf n\,dS=\iiint_E\operatorname{div}\mathbf F\,dV`, 'Boundary flux = interior sources.']],
    example: {
      title: 'Checking against a direct computation',
      q: r`Verify the theorem for $\mathbf F=\langle x,y,z\rangle$ on the unit ball.`,
      a: r`$\nabla\cdot\mathbf F=3$, so $\iiint3\,dV=3\cdot\tfrac43\pi=4\pi$. Topic 8.4 found the outward flux directly: $4\pi$. They agree.`,
    },
    pitfall: ['The divergence theorem applies to any surface, open or closed.', 'It needs a closed surface enclosing a solid. For an open surface (a hemisphere, say), close it with a lid, apply the theorem, and subtract the lid’s flux.'],
    extension: ['Why 1/r²?', r`The divergence theorem explains why gravity and electricity fall off as $1/r^2$ in three dimensions: a field with zero divergence away from the source must spread its fixed flux over spheres of area $4\pi r^2$. In a world with $d$ dimensions the law would be $1/r^{d-1}$.`],
    checks: [
      { p: r`Outward flux of $\langle x,y,z\rangle$ out of the unit cube $[0,1]^3$.`, hint: r`$\nabla\cdot\mathbf F=3$.`, num: 3, tol: 0, why: r`$3\times$ volume 1.` },
      { p: r`Outward flux of $\langle x,0,0\rangle$ out of $[0,2]\times[0,3]\times[0,4]$.`, hint: 'div = 1.', num: 24, tol: 0, why: 'Volume 24.' },
    ],
    qs: [
      nq('application', r`Outward flux of $\langle x^3,y^3,z^3\rangle$ through the unit sphere.`, 7.540, 0.005, r`$\nabla\cdot\mathbf F=3\rho^2$; $\iiint3\rho^2\,dV=3\cdot\tfrac{4\pi}{5}=\tfrac{12\pi}5\approx7.540$.`, 'Using the divergence theorem'),
      nq('application', r`Outward flux of $\langle x+y,\ y+z,\ z+x\rangle$ out of the cube $[0,2]^3$.`, 24, 0, r`$\nabla\cdot\mathbf F=3$, volume 8: $24$.`, 'Flux out of a cube'),
      nq('application', r`Outward flux of $\langle y,z,x\rangle$ through the sphere of radius 5.`, 0, 0, r`$\nabla\cdot\mathbf F=0$, so the net flux is 0.`, 'Divergence-free fields'),
      mc('concept', 'Which surfaces can the divergence theorem be applied to directly?', [
        ['Closed surfaces that bound a solid, with outward normal', 'Correct.'],
        ['Any surface with a boundary curve', 'That is the setting of Stokes.'],
        ['Only spheres', 'Any closed piecewise-smooth surface.'],
        ['Only flat surfaces', 'No.'],
      ], 'Closed surfaces only.', 'Hypotheses', 1),
      mc('transfer', 'A point charge sits inside a closed, oddly shaped box. The flux of E through a sphere of radius 1 around the charge is Φ. What is the flux through the box?', [
        ['Also Φ, because div E = 0 in the region between the sphere and the box', 'Correct: Gauss’s law.'],
        ['Larger, because the box is bigger', 'The flux does not depend on size.'],
        ['Zero', 'Only if no charge is inside.'],
        ['It depends on the box’s shape', 'Not for a closed surface around the charge.'],
      ], 'Apply the theorem to the region between the surfaces.', 'Gauss’s law', 3),
      mc('interpretation', 'Sensors around a closed tank measure a net outward flux of a gas. What must be true inside?', [
        ['There is a net source: positive total divergence (gas produced or released)', 'Correct.'],
        ['The gas is rotating', 'Rotation is curl, not divergence.'],
        ['The gas is being absorbed', 'That would give net inflow.'],
        ['Nothing can be concluded', 'The theorem links the two.'],
      ], 'Net outflow = total divergence.', 'Sources inside'),
    ],
  },
];
