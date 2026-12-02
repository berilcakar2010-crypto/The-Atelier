import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Multivariable Calculus Units 1–2: vectors in space and functions of several variables. */
export const mvA: NoteSpec[] = [
  /* ---------------- Unit 1: Vectors and the Geometry of Space ---------------- */
  {
    id: 'mvc-u1-1-1',
    title: 'Vectors and the Dot Product',
    core: r`A **vector** in $\mathbb R^3$ is written $\mathbf v=\langle v_1,v_2,v_3\rangle$: it has a length and a direction but no fixed position. Vectors add component by component and scale by numbers. The **length** is $\|\mathbf v\|=\sqrt{v_1^2+v_2^2+v_3^2}$, and $\mathbf v/\|\mathbf v\|$ is the **unit vector** in the same direction. The standard unit vectors are $\mathbf i,\mathbf j,\mathbf k$.

The **dot product** is a number:
$$\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+u_3v_3=\|\mathbf u\|\|\mathbf v\|\cos\theta,$$
where $\theta\in[0,\pi]$ is the angle between them. So:
- $\mathbf u\cdot\mathbf v>0$: acute angle; $=0$: **orthogonal**; $<0$: obtuse.
- The **scalar projection** of $\mathbf v$ onto $\mathbf u$ is $\operatorname{comp}_{\mathbf u}\mathbf v=\dfrac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|}$, and the **vector projection** is $\operatorname{proj}_{\mathbf u}\mathbf v=\dfrac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|^2}\mathbf u$.

In physics, the **work** done by a constant force $\mathbf F$ moving an object along displacement $\mathbf d$ is $W=\mathbf F\cdot\mathbf d$: only the component of force along the motion does work.`,
    terms: [
      ['Vector', r`An ordered list $\langle v_1,v_2,v_3\rangle$ with magnitude and direction.`],
      ['Dot product', r`$\mathbf u\cdot\mathbf v=\sum u_iv_i=\|\mathbf u\|\|\mathbf v\|\cos\theta$.`],
      ['Orthogonal', r`$\mathbf u\cdot\mathbf v=0$: the vectors meet at a right angle.`],
      ['Vector projection', r`$\operatorname{proj}_{\mathbf u}\mathbf v=\frac{\mathbf u\cdot\mathbf v}{\mathbf u\cdot\mathbf u}\mathbf u$, the shadow of $\mathbf v$ on the line of $\mathbf u$.`],
    ],
    math: [[r`\cos\theta=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\|\mathbf v\|}`, 'Angle between two vectors in any dimension.']],
    example: {
      title: 'Work done by a tilted force',
      q: r`A sled is pulled 20 m along level ground by a rope at $30^\circ$ above the horizontal with tension 50 N. How much work is done?`,
      a: r`$W=\|\mathbf F\|\|\mathbf d\|\cos30^\circ=50\cdot20\cdot\tfrac{\sqrt3}{2}=500\sqrt3\approx866$ J. The vertical part of the pull does no work because the motion is horizontal.`,
    },
    pitfall: ['The dot product of two vectors is a vector.', 'It is a scalar. The product that gives a vector is the cross product (next topic).'],
    extension: ['Direction cosines', r`The angles $\alpha,\beta,\gamma$ that a vector makes with the axes satisfy $\cos\alpha=v_1/\|\mathbf v\|$, and so on, with $\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$. Crystallographers and navigators describe directions this way.`],
    checks: [
      { p: r`$\langle1,2,2\rangle\cdot\langle3,0,-1\rangle=?$`, hint: 'Multiply matching components and add.', num: 1, tol: 0, why: r`$3+0-2=1$.` },
      { p: r`What is $\|\langle2,-1,2\rangle\|$?`, hint: 'Square, add, square root.', num: 3, tol: 0, why: r`$\sqrt{4+1+4}=3$.` },
    ],
    qs: [
      nq('application', r`Find the angle in degrees between $\langle1,1,0\rangle$ and $\langle0,1,1\rangle$.`, 60, 0.5, r`$\cos\theta=\frac{1}{\sqrt2\sqrt2}=\frac12$, so $\theta=60^\circ$.`, 'Angle between vectors'),
      mc('concept', r`If $\mathbf u\cdot\mathbf v<0$, the angle between them is…`, [
        ['obtuse (between 90° and 180°)', 'Correct: cos θ < 0.'],
        ['acute', 'That needs a positive dot product.'],
        ['exactly 90°', 'That needs zero.'],
        ['undefined', 'It is defined for non-zero vectors.'],
      ], 'The sign of the dot product is the sign of cos θ.', 'Sign of the dot product', 1),
      nq('application', r`Scalar projection of $\mathbf v=\langle3,4,0\rangle$ onto $\mathbf u=\langle1,0,0\rangle$?`, 3, 0, r`$\mathbf u\cdot\mathbf v/\|\mathbf u\|=3/1$.`, 'Scalar projection'),
      nq('application', r`A force $\mathbf F=\langle2,-1,3\rangle$ N moves an object from $(0,0,0)$ to $(4,2,1)$ m. Work in joules?`, 9, 0, r`$\mathbf d=\langle4,2,1\rangle$; $W=8-2+3=9$ J.`, 'Work'),
      mc('transfer', 'A solar panel produces power proportional to the component of sunlight perpendicular to its surface. Which vector operation models this?', [
        ['The dot product of the light direction with the panel’s unit normal', 'Correct: it gives |S| cos θ.'],
        ['The cross product of the light and the panel edge', 'That gives a vector, not an amount.'],
        ['Adding the light vector to the normal', 'Sums do not measure alignment.'],
        ['The length of the light vector alone', 'Ignores the angle.'],
      ], 'Alignment is measured by the dot product.', 'Modelling with dot products'),
      mc('interpretation', 'A student computes u · v = 0 for two non-zero vectors and concludes one of them must be the zero vector. What is the right reading?', [
        ['The vectors are perpendicular; neither needs to be zero', 'Correct.'],
        ['One is indeed zero', 'Non-zero perpendicular vectors also give 0.'],
        ['They are parallel', 'Parallel vectors give ±|u||v|.'],
        ['The computation must be wrong', '0 is a meaningful result.'],
      ], 'Zero dot product = orthogonal.', 'Meaning of zero'),
    ],
  },
  {
    id: 'mvc-u1-1-2',
    title: 'The Cross Product',
    core: r`The **cross product** of two vectors in $\mathbb R^3$ is a **vector**:
$$\mathbf u\times\mathbf v=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=\langle u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1\rangle.$$

Its geometry:
- **Direction**: perpendicular to both $\mathbf u$ and $\mathbf v$, chosen by the **right-hand rule** (curl the fingers from $\mathbf u$ to $\mathbf v$; the thumb points along $\mathbf u\times\mathbf v$).
- **Length**: $\|\mathbf u\times\mathbf v\|=\|\mathbf u\|\|\mathbf v\|\sin\theta$, the **area of the parallelogram** spanned by $\mathbf u$ and $\mathbf v$.

Algebra: $\mathbf v\times\mathbf u=-\mathbf u\times\mathbf v$ (anti-commutative), $\mathbf u\times\mathbf u=\mathbf 0$, and $\mathbf u\times\mathbf v=\mathbf 0$ exactly when the vectors are parallel. It is **not associative**.

The **scalar triple product** $\mathbf u\cdot(\mathbf v\times\mathbf w)$ is the determinant of the $3\times3$ matrix with rows $\mathbf u,\mathbf v,\mathbf w$; its absolute value is the **volume** of the parallelepiped they span.

In physics, **torque** is $\boldsymbol\tau=\mathbf r\times\mathbf F$ and the magnetic force on a moving charge is $q\,\mathbf v\times\mathbf B$.`,
    terms: [
      ['Cross product', r`$\mathbf u\times\mathbf v$, perpendicular to both, with length $\|\mathbf u\|\|\mathbf v\|\sin\theta$.`],
      ['Right-hand rule', 'The convention fixing which of the two perpendicular directions the cross product takes.'],
      ['Scalar triple product', r`$\mathbf u\cdot(\mathbf v\times\mathbf w)$, a signed volume.`],
    ],
    math: [[r`\mathbf i\times\mathbf j=\mathbf k,\quad\mathbf j\times\mathbf k=\mathbf i,\quad\mathbf k\times\mathbf i=\mathbf j`, 'Cyclic order gives +; reversing the order gives −.']],
    example: {
      title: 'Area of a triangle in space',
      q: r`Find the area of the triangle with vertices $P(1,0,0)$, $Q(0,2,0)$, $R(0,0,3)$.`,
      a: r`$\vec{PQ}=\langle-1,2,0\rangle$, $\vec{PR}=\langle-1,0,3\rangle$. $\vec{PQ}\times\vec{PR}=\langle6,3,2\rangle$, length $\sqrt{36+9+4}=7$. The triangle is half the parallelogram: area $=7/2$.`,
    },
    pitfall: [r`$\mathbf u\times\mathbf v=\mathbf v\times\mathbf u$.`, r`The cross product is anti-commutative: swapping the order reverses the direction, $\mathbf v\times\mathbf u=-\mathbf u\times\mathbf v$.`],
    extension: ['Why only in three dimensions?', r`A bilinear product giving a vector perpendicular to both inputs, with length equal to the parallelogram area, exists only in dimensions 3 and 7. In general dimensions one uses the **wedge product** of exterior algebra, which produces an oriented area element rather than a vector.`],
    checks: [
      { p: r`$\mathbf j\times\mathbf i=?$ Give the $z$-component.`, hint: r`Reverse of $\mathbf i\times\mathbf j=\mathbf k$.`, num: -1, tol: 0, why: r`$\mathbf j\times\mathbf i=-\mathbf k$.` },
      { p: r`Area of the parallelogram spanned by $\langle2,0,0\rangle$ and $\langle0,3,0\rangle$?`, hint: r`$\|\mathbf u\times\mathbf v\|$.`, num: 6, tol: 0, why: r`The cross product is $\langle0,0,6\rangle$.` },
    ],
    qs: [
      mc('application', r`$\langle1,2,3\rangle\times\langle4,5,6\rangle=$`, [
        [r`$\langle-3,6,-3\rangle$`, r`Correct: $\langle2\cdot6-3\cdot5,\ 3\cdot4-1\cdot6,\ 1\cdot5-2\cdot4\rangle$.`],
        [r`$\langle3,-6,3\rangle$`, 'That is the cross product in the other order.'],
        [r`$\langle4,10,18\rangle$`, 'Component-wise product, not the cross product.'],
        [r`$32$`, 'That is the dot product.'],
      ], 'Use the determinant pattern.', 'Computing cross products', 2),
      nq('application', r`Volume of the parallelepiped spanned by $\langle1,0,0\rangle$, $\langle1,2,0\rangle$, $\langle1,1,3\rangle$?`, 6, 0, r`Triple product $=\det\begin{bmatrix}1&0&0\\1&2&0\\1&1&3\end{bmatrix}=6$.`, 'Triple product'),
      mc('concept', r`$\mathbf u\times\mathbf v=\mathbf 0$ for non-zero vectors means…`, [
        ['the vectors are parallel', 'Correct: sin θ = 0.'],
        ['the vectors are perpendicular', 'Then the length is |u||v|.'],
        ['one vector is a unit vector', 'Irrelevant.'],
        ['the dot product is 0 too', 'Parallel vectors have dot product ±|u||v|.'],
      ], 'Cross product vanishes for parallel vectors.', 'Parallel vectors', 1),
      nq('application', r`A 0.5 m wrench is pushed with 40 N perpendicular to the handle. Magnitude of the torque in N·m?`, 20, 0, r`$\|\mathbf r\|\|\mathbf F\|\sin90^\circ=0.5\cdot40=20$.`, 'Torque'),
      mc('transfer', 'An electron moves east through a magnetic field that points north. Using F = q v × B with q < 0, which way is the force?', [
        ['Downward', r`Correct: east × north = up (i × j = k), and the negative charge reverses it.`],
        ['Upward', 'That would be for a positive charge.'],
        ['West', 'The force is perpendicular to the velocity.'],
        ['North', 'The force is perpendicular to B.'],
      ], 'Right-hand rule, then the sign of the charge.', 'Magnetic force', 3),
      mc('interpretation', r`A computer graphics program finds a triangle’s normal with $\vec{AB}\times\vec{AC}$ and the lighting looks inverted. What is the most likely cause?`, [
        ['The vertex order is reversed, so the normal points into the surface; swap the order or negate', 'Correct: anti-commutativity.'],
        ['The cross product is wrong for triangles', 'It is the standard method.'],
        ['The triangle has zero area', 'Then the normal would be zero, not inverted.'],
        ['The dot product should be used', 'A dot product gives a number, not a normal.'],
      ], 'Order decides orientation.', 'Orientation of normals'),
    ],
  },
  {
    id: 'mvc-u1-1-3',
    title: 'Lines and Planes in Space',
    core: r`A **line** through the point $P_0=(x_0,y_0,z_0)$ with direction $\mathbf v=\langle a,b,c\rangle$ is
$$\mathbf r(t)=\mathbf r_0+t\mathbf v,\qquad\text{i.e. } x=x_0+at,\ y=y_0+bt,\ z=z_0+ct.$$
Two lines in space can intersect, be parallel, or be **skew** (neither parallel nor meeting), which cannot happen in the plane.

A **plane** is determined by a point $P_0$ and a **normal vector** $\mathbf n=\langle a,b,c\rangle$ perpendicular to it. A point $P$ lies on the plane iff $\mathbf n\cdot\vec{P_0P}=0$:
$$a(x-x_0)+b(y-y_0)+c(z-z_0)=0\quad\Longleftrightarrow\quad ax+by+cz=d.$$
The coefficients of $x,y,z$ in a plane’s equation **are** a normal vector. To find a plane through three points, take the cross product of two edge vectors as $\mathbf n$.

Distances follow from projections. From a point $Q$ to the plane $ax+by+cz=d$:
$$D=\frac{|ax_Q+by_Q+cz_Q-d|}{\sqrt{a^2+b^2+c^2}}.$$
The angle between two planes is the angle between their normals.`,
    terms: [
      ['Parametric line', r`$\mathbf r(t)=\mathbf r_0+t\mathbf v$.`],
      ['Normal vector', 'A vector perpendicular to every vector lying in the plane.'],
      ['Skew lines', 'Lines in space that are not parallel and never meet.'],
    ],
    math: [[r`D=\frac{|\mathbf n\cdot\vec{P_0Q}|}{\|\mathbf n\|}`, 'Distance from Q to a plane: scalar projection onto the normal.']],
    example: {
      title: 'Plane through three points',
      q: r`Find the plane through $P(1,0,0)$, $Q(0,2,0)$, $R(0,0,3)$.`,
      a: r`$\mathbf n=\vec{PQ}\times\vec{PR}=\langle6,3,2\rangle$. Using $P$: $6(x-1)+3y+2z=0$, i.e. $6x+3y+2z=6$. Check $Q$: $6=6$ ✓; $R$: $6=6$ ✓.`,
    },
    pitfall: ['The vector (a, b, c) in ax + by + cz = d lies in the plane.', 'It is perpendicular to the plane. Vectors lying in the plane are differences of points on it.'],
    extension: ['Hyperplanes and machine learning', r`In $\mathbb R^n$ the set $\mathbf w\cdot\mathbf x=b$ is a **hyperplane** with normal $\mathbf w$. A linear classifier (perceptron, support vector machine) predicts by which side of a hyperplane a point lies on, and its margin is exactly the point-to-plane distance formula.`],
    checks: [
      { p: r`The plane $2x-y+2z=5$ has a normal vector. What is its $z$-component?`, hint: 'Read the coefficients.', num: 2, tol: 0, why: r`$\mathbf n=\langle2,-1,2\rangle$.` },
      { p: r`Distance from the origin to $2x-y+2z=6$?`, hint: r`$|d|/\|\mathbf n\|$.`, num: 2, tol: 0, why: r`$6/\sqrt{4+1+4}=6/3=2$.` },
    ],
    qs: [
      nq('application', r`The line $\mathbf r(t)=\langle1,2,3\rangle+t\langle2,-1,1\rangle$ meets the plane $x+y+z=12$ at $t=?$`, 3, 0, r`$(1+2t)+(2-t)+(3+t)=6+2t=12\Rightarrow t=3$.`, 'Line meets plane'),
      nq('application', r`Distance from $Q(1,1,1)$ to the plane $x+2y+2z=11$?`, 2, 0, r`$|1+2+2-11|/3=6/3=2$.`, 'Point-plane distance'),
      mc('concept', r`Two planes $x+2y-z=4$ and $2x+4y-2z=1$ are…`, [
        ['parallel and distinct', 'Correct: normals are parallel and the equations are not multiples.'],
        ['the same plane', 'Doubling the first gives = 8, not = 1.'],
        ['perpendicular', 'Their normals are parallel, not perpendicular.'],
        ['intersecting in a line', 'Parallel planes do not meet.'],
      ], 'Compare normals, then constants.', 'Relative position of planes', 1),
      mc('concept', 'Which pair of lines is skew?', [
        [r`$\langle t,0,0\rangle$ and $\langle0,1,s\rangle$`, 'Correct: not parallel, and x = 0 forces t = 0 but then y = 0 ≠ 1.'],
        [r`$\langle t,0,0\rangle$ and $\langle s,1,0\rangle$`, 'Parallel.'],
        [r`$\langle t,0,0\rangle$ and $\langle0,s,0\rangle$`, 'They meet at the origin.'],
        [r`$\langle t,t,0\rangle$ and $\langle s,s,0\rangle$`, 'The same line.'],
      ], 'Skew = not parallel and not intersecting.', 'Skew lines'),
      mc('transfer', 'A drone flies in a straight line from (0, 0, 10) towards (100, 50, 30). Air traffic control asks whether it will cross the plane x + y + z = 120. How should you answer?', [
        ['Parametrise the path and solve for t; a solution with 0 ≤ t ≤ 1 means it crosses during the flight', 'Correct: x + y + z = 10 + 170t, which equals 120 at t ≈ 0.65.'],
        ['Check only the endpoints’ distances to the origin', 'Distance to the origin is irrelevant.'],
        ['Planes cannot be crossed by lines', 'Lines not parallel to a plane meet it.'],
        ['Take the cross product of the endpoints', 'That gives a normal, not an intersection.'],
      ], 'Substitute the parametric line into the plane.', 'Modelling with lines'),
      mc('interpretation', 'The normal vectors of two planes have dot product 0. What does that say about the planes?', [
        ['The planes are perpendicular', 'Correct: the angle between planes is the angle between normals.'],
        ['The planes are parallel', 'That needs parallel normals.'],
        ['The planes coincide', 'No.'],
        ['One plane passes through the origin', 'Unrelated.'],
      ], 'Planes inherit angles from their normals.', 'Angle between planes'),
    ],
  },
  {
    id: 'mvc-u1-1-4',
    title: 'Cylinders and Quadric Surfaces',
    core: r`An equation in $x,y,z$ describes a **surface**. Two families appear everywhere.

A **cylinder** is generated by moving a curve along lines parallel to an axis. If one variable is **missing** from the equation, the surface is a cylinder parallel to that variable’s axis: $x^2+y^2=4$ in space is a circular tube along the $z$-axis, and $z=y^2$ is a parabolic trough along the $x$-axis.

A **quadric surface** is the graph of a second-degree equation. Identify it by its **traces** (cross-sections by the planes $x=k$, $y=k$, $z=k$):

| Equation | Surface | Traces |
|---|---|---|
| $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$ | ellipsoid | all ellipses |
| $z=\frac{x^2}{a^2}+\frac{y^2}{b^2}$ | elliptic paraboloid | ellipses, parabolas |
| $z=\frac{y^2}{b^2}-\frac{x^2}{a^2}$ | hyperbolic paraboloid (saddle) | hyperbolas, parabolas |
| $\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac{z^2}{c^2}$ | elliptic cone | ellipses, lines |
| $\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$ | hyperboloid of one sheet | ellipses, hyperbolas |
| $-\frac{x^2}{a^2}-\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$ | hyperboloid of two sheets | ellipses, hyperbolas |

The number of minus signs (and whether one variable appears only to the first power) tells you the family.`,
    terms: [
      ['Trace', 'The curve where a surface meets a plane parallel to a coordinate plane.'],
      ['Cylinder', 'A surface made of parallel lines through a curve; one variable is absent from its equation.'],
      ['Quadric surface', 'The set of points satisfying a second-degree equation in x, y, z.'],
    ],
    math: [[r`x^2+y^2-z^2=1\ \text{(one sheet)}\qquad -x^2-y^2+z^2=1\ \text{(two sheets)}`, 'One minus sign: one sheet. Two minus signs: two sheets.']],
    example: {
      title: 'Identify by traces',
      q: r`Identify $4x^2+y^2-z=0$.`,
      a: r`$z=4x^2+y^2$. Traces $z=k>0$ are ellipses $4x^2+y^2=k$; traces $x=0$ and $y=0$ are upward parabolas. It is an **elliptic paraboloid** opening up the $z$-axis.`,
    },
    pitfall: [r`$x^2+y^2=1$ is a circle.`, r`In the plane it is a circle; in space, with $z$ free, it is an infinite circular cylinder.`],
    extension: ['Why these shapes matter', r`Satellite dishes and car headlights are paraboloids (they focus parallel rays). Cooling towers are hyperboloids of one sheet: a doubly ruled surface built from straight beams. Near a critical point every smooth surface looks like an elliptic paraboloid or a saddle, which is why the second-derivative test (Unit 4) works.`],
    checks: [
      { p: r`What surface is $x^2+y^2+z^2=9$? Give its radius.`, hint: 'All three squares, all plus.', num: 3, tol: 0, why: 'A sphere (a special ellipsoid) of radius 3.' },
      { p: r`How many sheets has $x^2-y^2-z^2=1$?`, hint: 'Count the minus signs.', num: 2, tol: 0, why: 'Two minus signs: a hyperboloid of two sheets (along the x-axis).' },
    ],
    qs: [
      mc('concept', r`$z=y^2-x^2$ is…`, [
        ['a hyperbolic paraboloid (saddle)', 'Correct.'],
        ['an elliptic paraboloid', 'Signs differ.'],
        ['a cone', 'z appears to the first power.'],
        ['a hyperboloid', 'z would be squared.'],
      ], 'Opposite signs with z linear: saddle.', 'Saddle', 1),
      mc('concept', r`$\frac{x^2}{4}+\frac{y^2}{9}+z^2=1$ is…`, [
        ['an ellipsoid', 'Correct.'],
        ['a sphere', 'The denominators differ.'],
        ['a hyperboloid of one sheet', 'No minus signs.'],
        ['a cylinder', 'No variable is missing.'],
      ], 'All squares, all positive, = 1.', 'Ellipsoid'),
      mc('application', r`In space, $y=x^2$ is…`, [
        ['a parabolic cylinder parallel to the z-axis', 'Correct: z is missing.'],
        ['a parabola', 'In the plane, yes; in space it extends along z.'],
        ['a paraboloid', 'A paraboloid needs two squared variables.'],
        ['a cone', 'No.'],
      ], 'Missing variable ⇒ cylinder.', 'Cylinders'),
      mc('application', r`The trace of $x^2+y^2-z^2=1$ in the plane $z=2$ is…`, [
        [r`the circle $x^2+y^2=5$`, 'Correct.'],
        [r`the circle $x^2+y^2=1$`, r`That is $z=0$.`],
        ['a hyperbola', 'Horizontal traces of this surface are circles.'],
        ['empty', 'One-sheet hyperboloids meet every horizontal plane.'],
      ], 'Substitute z = 2.', 'Traces'),
      mc('transfer', 'An architect wants a curved roof that can be built entirely from straight timber beams but still curves in two directions. Which surface fits?', [
        ['A hyperbolic paraboloid', 'Correct: it is doubly ruled, so straight beams cover it.'],
        ['A sphere', 'It contains no straight lines.'],
        ['An ellipsoid', 'No straight lines.'],
        ['A paraboloid of revolution', 'No straight lines.'],
      ], 'Saddles and one-sheet hyperboloids are ruled surfaces.', 'Ruled surfaces', 3),
      mc('interpretation', r`A surface’s traces in planes $z=k$ are circles for every $k$, growing with $|k|$, and its traces in $x=0$ are a pair of crossing lines. What is it?`, [
        ['A cone', 'Correct.'],
        ['A paraboloid', 'Its vertical traces are parabolas.'],
        ['A sphere', 'Its traces shrink to a point.'],
        ['A cylinder', 'Its horizontal traces do not grow.'],
      ], 'Read the shape from the traces.', 'Interpreting traces'),
    ],
  },
  {
    id: 'mvc-u1-1-5',
    title: 'Vector-Valued Functions and Space Curves',
    core: r`A **vector-valued function** $\mathbf r(t)=\langle x(t),y(t),z(t)\rangle$ traces a **space curve** as $t$ varies. The helix $\mathbf r(t)=\langle\cos t,\sin t,t\rangle$ winds around the $z$-axis.

Calculus works component by component:
$$\mathbf r'(t)=\langle x'(t),y'(t),z'(t)\rangle,\qquad\int\mathbf r(t)\,dt=\left\langle\int x,\int y,\int z\right\rangle.$$
If $\mathbf r(t)$ is a position, then $\mathbf v=\mathbf r'$ is the **velocity** (tangent to the curve), $\|\mathbf v\|$ the **speed**, and $\mathbf a=\mathbf r''$ the **acceleration**. The **unit tangent** is $\mathbf T=\mathbf r'/\|\mathbf r'\|$.

**Arc length** from $t=a$ to $t=b$ is the integral of speed:
$$L=\int_a^b\|\mathbf r'(t)\|\,dt.$$
**Curvature** $\kappa=\|\mathbf T'(t)\|/\|\mathbf r'(t)\|=\|\mathbf r'\times\mathbf r''\|/\|\mathbf r'\|^3$ measures how fast the direction turns per unit length; a circle of radius $R$ has $\kappa=1/R$.

Product rules hold: $(\mathbf u\cdot\mathbf v)'=\mathbf u'\cdot\mathbf v+\mathbf u\cdot\mathbf v'$, and the same for $\times$ (keeping order). A consequence: if $\|\mathbf r(t)\|$ is constant, then $\mathbf r'\perp\mathbf r$, which is why velocity on a circle is tangent.`,
    terms: [
      ['Space curve', r`The path traced by $\mathbf r(t)$.`],
      ['Velocity and speed', r`$\mathbf r'(t)$ and $\|\mathbf r'(t)\|$.`],
      ['Arc length', r`$\int_a^b\|\mathbf r'(t)\|\,dt$.`],
      ['Curvature', r`$\kappa=\|\mathbf r'\times\mathbf r''\|/\|\mathbf r'\|^3$, how sharply the curve bends.`],
    ],
    math: [[r`\mathbf r(t)=\langle\cos t,\sin t,t\rangle:\ \|\mathbf r'(t)\|=\sqrt{\sin^2t+\cos^2t+1}=\sqrt2`, 'A helix is traced at constant speed √2.']],
    example: {
      title: 'Length of one turn of a helix',
      q: r`Find the length of $\mathbf r(t)=\langle\cos t,\sin t,t\rangle$ for $0\le t\le2\pi$.`,
      a: r`Speed is $\sqrt2$, so $L=\int_0^{2\pi}\sqrt2\,dt=2\pi\sqrt2\approx8.89$. Unrolled, one turn is the hypotenuse of a right triangle with legs $2\pi$ (around) and $2\pi$ (up).`,
    },
    pitfall: ['Acceleration is zero whenever speed is constant.', r`Uniform circular motion has constant speed but acceleration $v^2/R$ towards the centre: the direction of velocity changes.`],
    extension: ['Kepler’s second law', r`For a planet, $\mathbf r\times\mathbf v$ is constant because gravity is central ($\mathbf r\times\mathbf a=\mathbf 0$). Its length is twice the rate at which the radius sweeps out area, so equal areas are swept in equal times.`],
    checks: [
      { p: r`$\mathbf r(t)=\langle t^2,3t,1\rangle$. What is the $x$-component of $\mathbf r'(2)$?`, hint: r`Differentiate $t^2$.`, num: 4, tol: 0, why: r`$2t=4$.` },
      { p: r`Speed of $\mathbf r(t)=\langle3\cos t,3\sin t,4t\rangle$?`, hint: 'Length of the derivative.', num: 5, tol: 0, why: r`$\sqrt{9\sin^2t+9\cos^2t+16}=5$.` },
    ],
    qs: [
      nq('application', r`Arc length of $\mathbf r(t)=\langle3\cos t,3\sin t,4t\rangle$, $0\le t\le2$?`, 10, 0, r`Speed 5, so $L=10$.`, 'Arc length'),
      nq('application', r`Curvature of a circle of radius 4?`, 0.25, 0.001, r`$\kappa=1/R=0.25$.`, 'Curvature'),
      mc('concept', r`For $\mathbf r(t)=\langle\cos t,\sin t,0\rangle$, the acceleration points…`, [
        ['towards the origin', r`Correct: $\mathbf r''=-\mathbf r$.`],
        ['along the velocity', 'Speed is constant, so no tangential acceleration.'],
        ['along the z-axis', 'The motion is in the plane.'],
        ['nowhere; it is zero', 'Direction is changing.'],
      ], 'Centripetal acceleration.', 'Circular motion', 1),
      nq('application', r`A projectile has $\mathbf r(t)=\langle20t,\ 30t-5t^2\rangle$ (m, s). At what time does it reach maximum height?`, 3, 0, r`$y'(t)=30-10t=0\Rightarrow t=3$ s.`, 'Motion in the plane'),
      mc('transfer', 'A roller-coaster designer must keep riders’ sideways force below a limit at a given speed. Which property of the track does that constrain?', [
        ['Its curvature: normal acceleration is κv²', 'Correct.'],
        ['Its arc length', 'Length does not set force.'],
        ['Its height only', 'Height sets speed, not turning force.'],
        ['The parameter t', 'Parametrisation is a choice, not a physical property.'],
      ], 'a_N = κ v².', 'Curvature in design'),
      mc('interpretation', r`Two parametrisations of the same curve give different $\mathbf r'(t)$ but the same arc length. Why?`, [
        ['Velocity depends on how fast the curve is traced, but length is a property of the curve itself', 'Correct.'],
        ['One must be wrong', 'Reparametrising changes speed legitimately.'],
        ['Arc length is not well defined', 'It is independent of parametrisation.'],
        ['The curves are different', 'They are the same set of points.'],
      ], 'Length is parametrisation-independent.', 'Reparametrisation'),
    ],
  },

  /* ---------------- Unit 2: Functions of Several Variables ---------------- */
  {
    id: 'mvc-u2-2-1',
    title: 'Functions of Several Variables',
    core: r`A **function of two variables** $z=f(x,y)$ assigns one number to each point of a **domain** $D\subseteq\mathbb R^2$. Examples: temperature on a map, the height of terrain, the cost of producing $x$ units of one good and $y$ of another, a loss function of two model parameters.

The **domain** is every input where the formula makes sense: no division by zero, no square root of a negative, no log of a non-positive number. For $f(x,y)=\sqrt{9-x^2-y^2}$ the domain is the disc $x^2+y^2\le9$ and the **range** is $[0,3]$.

The **graph** of $f$ is the surface $z=f(x,y)$ in $\mathbb R^3$: the graph above is the upper hemisphere of radius 3. A function of three variables $w=f(x,y,z)$ (temperature in a room) has a graph in four dimensions, so we study it through its level surfaces instead (next topic).

Many models are functions of several variables: the ideal gas law $P=nRT/V$, the Cobb–Douglas production function $P=AL^\alpha K^{1-\alpha}$, and the body-mass index $w/h^2$.`,
    terms: [
      ['Domain', 'The set of inputs where the function is defined.'],
      ['Range', 'The set of output values.'],
      ['Graph', r`The surface $\{(x,y,f(x,y))\}$ in $\mathbb R^3$.`],
    ],
    math: [[r`f(x,y)=\ln(y-x^2):\quad D=\{(x,y): y>x^2\}`, 'The region strictly above a parabola.']],
    example: {
      title: 'Domain of a quotient with a root',
      q: r`Find the domain of $f(x,y)=\dfrac{\sqrt{x+y}}{x-1}$.`,
      a: r`Need $x+y\ge0$ (the half-plane on or above $y=-x$) and $x\ne1$. The domain is that half-plane with the line $x=1$ removed.`,
    },
    pitfall: ['A function of two variables has a curve as its graph.', 'Its graph is a surface; curves appear as level curves or as traces.'],
    extension: ['Many variables at once', r`Machine-learning models have loss functions of millions of variables. We cannot draw them, but every idea in this course (gradients, Hessians, level sets) works the same way in $\mathbb R^n$.`],
    checks: [
      { p: r`$f(x,y)=x^2y-3$. Compute $f(2,1)$.`, hint: 'Substitute.', num: 1, tol: 0, why: r`$4\cdot1-3=1$.` },
      { p: r`What is the maximum value of $\sqrt{16-x^2-y^2}$?`, hint: 'Largest at the origin.', num: 4, tol: 0, why: r`$\sqrt{16}=4$.` },
    ],
    qs: [
      mc('concept', r`Domain of $f(x,y)=\dfrac{1}{x^2+y^2}$?`, [
        ['All points except the origin', 'Correct.'],
        ['All of the plane', 'Division by zero at (0, 0).'],
        ['The unit disc', 'No restriction to a disc.'],
        ['The first quadrant', 'Negative inputs are fine.'],
      ], 'Exclude zeros of the denominator.', 'Domains', 1),
      mc('application', r`Domain of $f(x,y)=\sqrt{y-x}$?`, [
        [r`The half-plane $y\ge x$`, 'Correct.'],
        [r`The half-plane $y>x$`, 'Zero is allowed under a square root.'],
        [r`The line $y=x$`, 'Too small.'],
        ['All of the plane', r`$y<x$ gives a negative radicand.`],
      ], 'Radicand ≥ 0.', 'Domains with roots'),
      nq('application', r`Range of $f(x,y)=\sqrt{25-x^2-y^2}$: what is its largest value?`, 5, 0, r`At the origin, $\sqrt{25}=5$; the range is $[0,5]$.`, 'Range'),
      nq('application', r`Cobb–Douglas output $P=10L^{0.5}K^{0.5}$ with $L=16$, $K=25$?`, 200, 0, r`$10\cdot4\cdot5=200$.`, 'Evaluating models'),
      mc('transfer', 'Wind-chill temperature depends on air temperature and wind speed. Why must it be modelled as a function of two variables?', [
        ['Changing either input changes the output, independently', 'Correct.'],
        ['Because it is measured in degrees', 'Units are irrelevant.'],
        ['Because wind speed is a vector', 'Its magnitude is a single number.'],
        ['It need not; temperature alone suffices', 'Wind changes perceived cold at a fixed temperature.'],
      ], 'Several independent inputs ⇒ several variables.', 'Modelling'),
      mc('interpretation', r`A loss function $L(w_1,w_2)$ is undefined where $w_1+w_2\le0$ because it contains $\ln(w_1+w_2)$. What does that mean for training?`, [
        ['The parameters must stay in the half-plane w₁ + w₂ > 0, so the optimiser must respect that boundary', 'Correct.'],
        ['The loss is zero there', 'It is undefined, not zero.'],
        ['Nothing; optimisers ignore domains', 'They will produce NaN outside the domain.'],
        ['The model has only one parameter', 'It has two.'],
      ], 'Domains constrain optimisation.', 'Domains in practice'),
    ],
  },
  {
    id: 'mvc-u2-2-2',
    title: 'Level Curves and Level Surfaces',
    core: r`A **level curve** of $f(x,y)$ is the set where $f(x,y)=k$ for a constant $k$. Drawing level curves for evenly spaced $k$ gives a **contour map**, like a topographic map or a weather map of isobars.

Reading contour maps:
- Where contours are **close together**, $f$ changes **fast** (steep terrain).
- Where they are far apart, $f$ is nearly flat.
- Closed loops around a point indicate a peak or a pit; contours crossing in an X shape indicate a **saddle**.

Examples: $f=x^2+y^2$ has circles as level curves (a bowl); $f=x^2-y^2$ has hyperbolas (a saddle); $f=2x+3y$ has parallel lines (a tilted plane).

For three variables, $f(x,y,z)=k$ defines a **level surface**. The level surfaces of $x^2+y^2+z^2$ are spheres; those of temperature in a room are isothermal surfaces.

Level sets connect to the next unit: the **gradient** of $f$ is perpendicular to its level curves and points towards higher values.`,
    terms: [
      ['Level curve', r`$\{(x,y): f(x,y)=k\}$.`],
      ['Contour map', 'A drawing of level curves for evenly spaced values.'],
      ['Level surface', r`$\{(x,y,z): f(x,y,z)=k\}$.`],
    ],
    math: [[r`f(x,y)=x^2+4y^2=k\ \Rightarrow\ \frac{x^2}{k}+\frac{y^2}{k/4}=1`, 'Level curves are ellipses, twice as wide as tall.']],
    example: {
      title: 'Spacing of contours',
      q: r`Draw level curves of $f(x,y)=\sqrt{x^2+y^2}$ and of $g(x,y)=x^2+y^2$ for $k=1,2,3,4$. Which has evenly spaced circles?`,
      a: r`$f=k$ gives radius $k$: evenly spaced (a cone, constant slope). $g=k$ gives radius $\sqrt k$: $1,1.41,1.73,2$, crowding outward (a paraboloid, getting steeper).`,
    },
    pitfall: ['Level curves of a function can cross each other.', 'Two level curves with different values cannot meet: a point has only one value. (A single level curve can cross itself, as at a saddle.)'],
    extension: ['Isobars and wind', r`On a weather map, wind blows roughly **along** isobars, not across them, because the pressure-gradient force is balanced by the Coriolis force (geostrophic balance). Closely spaced isobars mean strong winds.`],
    checks: [
      { p: r`The level curve $x+2y=k$ through $(2,1)$ has $k=?$`, hint: 'Evaluate.', num: 4, tol: 0, why: r`$2+2=4$.` },
      { p: r`Level curves of $x^2+y^2$: radius of the curve $k=9$?`, hint: r`$r^2=k$.`, num: 3, tol: 0, why: r`$\sqrt9=3$.` },
    ],
    qs: [
      mc('concept', r`Level curves of $f(x,y)=x^2-y^2$ are…`, [
        ['hyperbolas (and two crossing lines for k = 0)', 'Correct.'],
        ['circles', 'Those come from x² + y².'],
        ['parallel lines', 'Those come from linear functions.'],
        ['parabolas', 'Those come from y − x².'],
      ], 'Saddle ⇒ hyperbolic contours.', 'Level curves', 1),
      mc('concept', 'On a hiking map, contour lines are bunched tightly on the east side of a hill. What does that mean?', [
        ['The east slope is steep', 'Correct.'],
        ['The east side is flat', 'Flat terrain has widely spaced contours.'],
        ['The east side is higher', 'Spacing shows steepness, not height.'],
        ['There is a saddle there', 'Saddles show crossing contours.'],
      ], 'Spacing ↔ steepness.', 'Reading contour maps'),
      mc('application', r`Level surfaces of $f(x,y,z)=x^2+y^2-z$ are…`, [
        ['paraboloids', 'Correct: z = x² + y² − k.'],
        ['spheres', 'z is not squared.'],
        ['planes', 'x and y are squared.'],
        ['cones', 'No.'],
      ], 'Solve f = k for z.', 'Level surfaces'),
      nq('application', r`For $f(x,y)=x^2+y^2$, the level curves $k=4$ and $k=9$ are how far apart (radially)?`, 1, 0, r`Radii 2 and 3.`, 'Contour spacing'),
      mc('transfer', 'An oceanographer maps water temperature at many depths and positions. What object best shows “all the places where the water is exactly 10 °C”?', [
        ['A level surface of the temperature function T(x, y, z)', 'Correct.'],
        ['A level curve of T(x, y)', 'Depth is a third variable.'],
        ['The graph of T', 'That needs four dimensions.'],
        ['A vector field', 'Temperature is a scalar.'],
      ], 'Three inputs ⇒ level surfaces.', 'Level surfaces in science'),
      mc('interpretation', 'Two isobars on a weather map are labelled 1000 hPa and 1004 hPa and appear to touch. What should you conclude?', [
        ['They cannot really meet; the drawing compresses a very steep pressure gradient (strong winds)', 'Correct.'],
        ['The pressure has two values there', 'A function has one value at each point.'],
        ['It is a saddle', 'Saddles involve one level curve crossing itself.'],
        ['The map is in error and should be ignored', 'It conveys a steep gradient.'],
      ], 'Different level curves never intersect.', 'Interpreting contours'),
    ],
  },
  {
    id: 'mvc-u2-2-3',
    title: 'Limits and Continuity',
    core: r`$\lim_{(x,y)\to(a,b)}f(x,y)=L$ means $f(x,y)$ gets arbitrarily close to $L$ as $(x,y)$ approaches $(a,b)$ **from every direction and along every path**. In one variable there are two directions; in the plane there are infinitely many, which makes limits subtler.

**To show a limit does not exist**, find two paths that give different values. For $f(x,y)=\dfrac{xy}{x^2+y^2}$ at the origin: along $y=0$, $f=0$; along $y=x$, $f=\tfrac12$. No limit.

Even checking every straight line is not enough: $f(x,y)=\dfrac{x^2y}{x^4+y^2}$ tends to 0 along every line through the origin but equals $\tfrac12$ along the parabola $y=x^2$.

**To show a limit exists**, use algebra (cancel factors), continuity, polar coordinates ($x=r\cos\theta$, $y=r\sin\theta$, then check the expression tends to $L$ as $r\to0$ uniformly in $\theta$), or the squeeze theorem.

$f$ is **continuous** at $(a,b)$ if the limit equals $f(a,b)$. Polynomials are continuous everywhere; rational functions wherever the denominator is non-zero; sums, products and compositions of continuous functions are continuous.`,
    terms: [
      ['Limit in two variables', 'The value approached along every path to the point.'],
      ['Two-path test', 'Different limits along two paths prove that no limit exists.'],
      ['Continuity', r`$\lim_{(x,y)\to(a,b)}f(x,y)=f(a,b)$.`],
    ],
    math: [[r`\frac{x^2y}{x^2+y^2}=r\cos^2\theta\sin\theta\ \Rightarrow\ \left|\frac{x^2y}{x^2+y^2}\right|\le r\to0`, 'Polar coordinates and a bound prove the limit is 0.']],
    example: {
      title: 'A limit that fails',
      q: r`Does $\lim_{(x,y)\to(0,0)}\dfrac{x^2-y^2}{x^2+y^2}$ exist?`,
      a: r`Along $y=0$: $x^2/x^2=1$. Along $x=0$: $-y^2/y^2=-1$. Different values, so the limit does not exist.`,
    },
    pitfall: ['If the limit is the same along every straight line through the point, the limit exists.', r`Not enough: $\frac{x^2y}{x^4+y^2}$ gives 0 along every line but $\tfrac12$ along $y=x^2$.`],
    extension: ['Epsilon–delta', r`Formally, for every $\varepsilon>0$ there is $\delta>0$ such that $0<\sqrt{(x-a)^2+(y-b)^2}<\delta$ implies $|f(x,y)-L|<\varepsilon$. Discs replace intervals; the same definition works in $\mathbb R^n$ with balls.`],
    checks: [
      { p: r`$\lim_{(x,y)\to(1,2)}(x^2+xy)=?$`, hint: 'Polynomials are continuous: substitute.', num: 3, tol: 0, why: r`$1+2=3$.` },
      { p: r`Along $y=x$, what does $\frac{xy}{x^2+y^2}$ equal (for $x\ne0$)?`, hint: 'Substitute y = x.', num: 0.5, tol: 0.001, why: r`$x^2/(2x^2)=\tfrac12$.` },
    ],
    qs: [
      mc('concept', r`$\lim_{(x,y)\to(0,0)}\dfrac{xy}{x^2+y^2}$…`, [
        ['does not exist', 'Correct: 0 along the axes, ½ along y = x.'],
        ['equals 0', 'Only along the axes.'],
        ['equals ½', 'Only along y = x.'],
        ['equals 1', 'No path gives 1.'],
      ], 'Two paths, two values.', 'Two-path test', 1),
      nq('application', r`$\lim_{(x,y)\to(0,0)}\dfrac{x^2-y^2}{x-y}$ (approaching off the line $y=x$)?`, 0, 0, r`Cancel: $\frac{(x-y)(x+y)}{x-y}=x+y\to0$.`, 'Cancelling factors'),
      nq('application', r`$\lim_{(x,y)\to(0,0)}\dfrac{\sin(x^2+y^2)}{x^2+y^2}$?`, 1, 0, r`With $u=x^2+y^2\to0$, $\frac{\sin u}{u}\to1$.`, 'Substitution'),
      mc('application', r`Where is $f(x,y)=\dfrac{x+y}{x^2-y}$ continuous?`, [
        [r`Everywhere except on the parabola $y=x^2$`, 'Correct.'],
        ['Everywhere', 'The denominator vanishes on y = x².'],
        ['Only at the origin', 'No.'],
        [r`Everywhere except the line $y=-x$`, 'That is where the numerator vanishes, which is harmless.'],
      ], 'Rational functions are continuous where defined.', 'Continuity'),
      mc('transfer', 'A sensor’s calibration formula has the form (x² − y²)/(x² + y²) near the reading (0, 0). Why is the device unreliable there?', [
        ['The output depends on the direction from which the readings approach (0, 0), so it jumps between −1 and 1', 'Correct.'],
        ['The formula is linear', 'It is not.'],
        ['The limit is 0, so it is fine', 'The limit does not exist.'],
        ['Sensors never read 0', 'Irrelevant.'],
      ], 'No limit ⇒ no stable value.', 'Discontinuity in practice'),
      mc('interpretation', r`A classmate tests $\frac{x^2y}{x^4+y^2}$ along $y=mx$ for every $m$, always gets 0, and declares the limit is 0. What do you say?`, [
        ['Try the parabola y = x²: it gives ½, so the limit does not exist', 'Correct.'],
        ['Agreed: all lines suffice', 'Curved paths can differ.'],
        ['The function is undefined everywhere', 'Only at the origin.'],
        ['Use polar coordinates; they always prove limits exist', 'Polar coordinates here show θ-dependent behaviour near r = 0.'],
      ], 'Lines are not all paths.', 'Paths beyond lines', 3),
    ],
  },
];
