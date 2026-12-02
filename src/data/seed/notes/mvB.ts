import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Multivariable Calculus Units 3–4: partial derivatives, gradients, and the derivative as a matrix. */
export const mvB: NoteSpec[] = [
  /* ---------------- Unit 3: Partial Derivatives ---------------- */
  {
    id: 'mvc-u3-3-1',
    title: 'Partial Derivatives',
    core: r`For a function of several variables, a **partial derivative** measures the rate of change in one variable while all the others are **held fixed**:
$$f_x(a,b)=\frac{\partial f}{\partial x}(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}.$$
To compute $f_x$, treat $y$ as a constant and differentiate with the ordinary rules; for $f_y$, treat $x$ as a constant.

Geometrically, $f_x(a,b)$ is the slope of the curve cut from the surface $z=f(x,y)$ by the vertical plane $y=b$.

Partial derivatives can be repeated. The **second partials** are $f_{xx}$, $f_{yy}$ and the **mixed partials** $f_{xy}=(f_x)_y$ and $f_{yx}=(f_y)_x$. **Clairaut’s theorem**: if the mixed partials are continuous near a point, they are equal there, $f_{xy}=f_{yx}$.

Partial derivatives are everywhere in science: $\partial P/\partial T$ at fixed volume in thermodynamics, marginal products in economics, and the partial differential equations of heat, waves and diffusion.`,
    terms: [
      ['Partial derivative', r`$\partial f/\partial x$: the derivative in $x$ with the other variables held constant.`],
      ['Mixed partial', r`$f_{xy}$: differentiate first in $x$, then in $y$.`],
      ['Clairaut’s theorem', r`Continuous mixed partials are equal: $f_{xy}=f_{yx}$.`],
    ],
    math: [[r`f_x(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}`, 'Only x moves; y stays at b.']],
    example: {
      title: 'Partials of a polynomial',
      q: r`Let $f(x,y)=x^2y+3xy^3$. Find $f_x$, $f_y$ and $f_{xy}$ at $(1,2)$.`,
      a: r`$f_x=2xy+3y^3$, so $f_x(1,2)=4+24=28$. $f_y=x^2+9xy^2$, so $f_y(1,2)=1+36=37$. $f_{xy}=2x+9y^2$, so $f_{xy}(1,2)=38$, and $f_{yx}=2x+9y^2$ gives the same, as Clairaut predicts.`,
    },
    pitfall: [r`When computing $\partial f/\partial x$ of $x^2y$, the $y$ disappears because its derivative is 0.`, r`$y$ is a constant multiplier, not an added constant: $\partial(x^2y)/\partial x=2xy$. Only terms with no $x$ at all vanish.`],
    extension: ['Partial differential equations', r`The heat equation $u_t=k\,u_{xx}$ links a time partial to a space partial. Fourier invented his series in 1807 to solve it, and the same equation (with a sign change) underlies the Black–Scholes model of option prices.`],
    checks: [
      { p: r`$f(x,y)=x^3y^2$. Find $f_x(1,2)$.`, hint: r`Treat $y^2$ as a constant.`, num: 12, tol: 0, why: r`$f_x=3x^2y^2=3\cdot1\cdot4=12$.` },
      { p: r`Same $f$. Find $f_y(1,2)$.`, hint: r`Treat $x^3$ as a constant.`, num: 4, tol: 0, why: r`$f_y=2x^3y=4$.` },
    ],
    qs: [
      nq('application', r`$f(x,y)=e^{xy}$. Find $f_x(0,3)$.`, 3, 0, r`$f_x=ye^{xy}$, so $f_x(0,3)=3e^0=3$.`, 'Computing partials'),
      nq('application', r`For a gas, $P=10T/V$. Find $\partial P/\partial V$ at $T=300$, $V=5$.`, -120, 0, r`$\partial P/\partial V=-10T/V^2=-3000/25=-120$.`, 'Partials in physics'),
      mc('concept', r`Clairaut’s theorem says that $f_{xy}=f_{yx}$…`, [
        ['whenever the mixed partials are continuous near the point', 'Correct.'],
        ['for every function', 'There are functions with unequal mixed partials at a point.'],
        ['only for polynomials', 'It holds far more widely.'],
        ['only at critical points', 'Critical points are irrelevant.'],
      ], 'Continuity of the mixed partials is the hypothesis.', 'Clairaut', 2),
      nq('application', r`$f(x,y)=x^2y+3xy^3$. Find $f_{xy}(1,2)$.`, 38, 0, r`$f_x=2xy+3y^3$; differentiate in $y$: $2x+9y^2=2+36=38$.`, 'Mixed partials'),
      nq('transfer', r`A factory’s output is $Q=10L^{1/2}K^{1/2}$ (labour $L$, capital $K$). Find the marginal product of labour $\partial Q/\partial L$ at $L=25$, $K=100$.`, 10, 0, r`$\partial Q/\partial L=5L^{-1/2}K^{1/2}=5\cdot\tfrac15\cdot10=10$ units per extra worker.`, 'Marginal products'),
      mc('interpretation', r`For air temperature $T(h,t)$ at altitude $h$ (km) and time $t$, a report gives $\partial T/\partial h=-6.5$ °C/km. What does it mean?`, [
        ['At a fixed moment, temperature drops about 6.5 °C per km of climb', 'Correct: time is held fixed.'],
        ['Temperature falls 6.5 °C per hour', 'That would be ∂T/∂t.'],
        ['Climbing 1 km always takes 6.5 minutes', 'Unrelated.'],
        ['The temperature is −6.5 °C at altitude', 'A rate is not a value.'],
      ], 'Read a partial derivative with the other variables frozen.', 'Reading partials'),
    ],
  },
  {
    id: 'mvc-u3-3-2',
    title: 'Tangent Planes and Linear Approximation',
    core: r`If $f$ is **differentiable** at $(a,b)$, the surface $z=f(x,y)$ has a **tangent plane** there:
$$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b).$$
Near $(a,b)$, this plane is the best linear stand-in for $f$; it is the **linearisation** $L(x,y)$, and $f(x,y)\approx L(x,y)$.

The **total differential** $dz=f_x\,dx+f_y\,dy$ estimates how much $z$ changes when $x$ and $y$ change by small amounts $dx,dy$. Engineers use it for **error propagation**: if measured inputs carry small errors, $dz$ bounds the error in the computed output.

A normal vector to the tangent plane is $\langle f_x,f_y,-1\rangle$.

**Differentiability is more than having partials.** The function $f=xy/(x^2+y^2)$ (with $f(0,0)=0$) has both partials equal to 0 at the origin yet is not even continuous there. A sufficient condition: if $f_x$ and $f_y$ exist near the point and are continuous at it, $f$ is differentiable there.`,
    terms: [
      ['Tangent plane', r`$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$.`],
      ['Linearisation', r`The tangent-plane function $L(x,y)$ used to approximate $f$ near $(a,b)$.`],
      ['Total differential', r`$dz=f_x\,dx+f_y\,dy$.`],
    ],
    math: [[r`\Delta z\approx dz=f_x\,dx+f_y\,dy`, 'Small changes in the inputs give approximately linear changes in the output.']],
    example: {
      title: 'Approximating without a calculator',
      q: r`Use the tangent plane of $f(x,y)=x^2+y^2$ at $(1,2)$ to estimate $f(1.1,1.9)$.`,
      a: r`$f(1,2)=5$, $f_x=2x=2$, $f_y=2y=4$. So $L=5+2(x-1)+4(y-2)$ and $L(1.1,1.9)=5+0.2-0.4=4.8$. The exact value is $1.21+3.61=4.82$.`,
    },
    pitfall: ['If both partial derivatives exist at a point, the function has a tangent plane there.', r`Partials only see the two axis directions. A function can have both partials and still jump along a diagonal; differentiability needs the plane to fit in every direction.`],
    extension: ['Uncertainty in experiments', r`For independent random errors, physicists combine the terms of $dz$ in quadrature: $\sigma_z\approx\sqrt{(f_x\sigma_x)^2+(f_y\sigma_y)^2}$. This is the standard “propagation of uncertainty” formula used in every laboratory report.`],
    checks: [
      { p: r`Linearise $f=xy$ at $(2,3)$ and evaluate at $(2.1,2.9)$.`, hint: r`$L=6+3(x-2)+2(y-3)$.`, num: 6.1, tol: 0.001, why: r`$6+0.3-0.2=6.1$ (exact: $6.09$).` },
      { p: r`Which vector is normal to the tangent plane of $z=f(x,y)$?`, hint: r`Rewrite as $f(x,y)-z=0$.`, choices: [r`$\langle f_x,f_y,-1\rangle$`, r`$\langle f_x,f_y,0\rangle$`, r`$\langle1,1,f\rangle$`], correct: 0, why: r`It is the gradient of $F=f(x,y)-z$.` },
    ],
    qs: [
      nq('application', r`Use the linearisation of $f=\sqrt{x^2+y^2}$ at $(3,4)$ to estimate $f(3.1,3.9)$.`, 4.98, 0.005, r`$f=5$, $f_x=3/5$, $f_y=4/5$; $L=5+0.6(0.1)+0.8(-0.1)=4.98$ (exact $\approx4.982$).`, 'Linear approximation'),
      nq('application', r`A cylinder has $r=2$ cm and $h=5$ cm, each measured with error up to 0.1 cm. Use $dV$ for $V=\pi r^2h$ to estimate the maximum volume error in cm³.`, 7.54, 0.05, r`$dV=2\pi rh\,dr+\pi r^2dh=2\pi(10)(0.1)+4\pi(0.1)=2.4\pi\approx7.54$.`, 'Error propagation'),
      mc('concept', r`The function $f=xy/(x^2+y^2)$, $f(0,0)=0$, has $f_x(0,0)=f_y(0,0)=0$. Is it differentiable at the origin?`, [
        ['No: it is not even continuous there (along y = x it equals 1/2)', 'Correct.'],
        ['Yes, because both partials exist', 'Existence of partials is not enough.'],
        ['Yes, its tangent plane is z = 0', 'The plane z = 0 does not fit along diagonals.'],
        ['Only if the partials are non-zero', 'Irrelevant.'],
      ], 'Differentiable means the tangent plane fits in all directions.', 'Differentiability', 3),
      mc('concept', r`What is the tangent plane of $z=x^2+y^2$ at $(0,0)$?`, [
        [r`$z=0$`, 'Correct: f = 0 and both partials are 0 there.'],
        [r`$z=x+y$`, 'The partials at the origin are 0.'],
        [r`$z=1$`, 'f(0,0) = 0.'],
        ['There is none', 'The paraboloid is smooth at its vertex.'],
      ], 'At a minimum of a smooth surface the tangent plane is horizontal.', 'Tangent planes', 1),
      mc('transfer', 'A pharmacist computes a dose D(m, c) from body mass m and blood concentration c. Measurements of m and c each carry a small error. What tells her which measurement matters more for the dose error?', [
        ['Compare |∂D/∂m|·Δm with |∂D/∂c|·Δc, the two terms of the total differential', 'Correct.'],
        ['Whichever variable has the larger value', 'Size of a variable is not sensitivity.'],
        ['Only the second derivatives', 'First-order terms dominate small errors.'],
        ['Errors never propagate in a formula', 'They do, through the partials.'],
      ], 'Each term of dz is the contribution of one input’s error.', 'Sensitivity'),
      mc('interpretation', r`A linearisation gives $f(1.1,1.9)\approx4.8$ while the true value is $4.82$. What explains the gap?`, [
        ['The surface curves away from its tangent plane; the error shrinks like the square of the step', 'Correct.'],
        ['The partial derivatives were computed wrongly', 'They were right; the error is expected.'],
        ['Linear approximations are exact for polynomials', 'Only for linear functions.'],
        ['Rounding in the calculator', 'The gap is real, not rounding.'],
      ], 'The second-order terms are what the plane ignores.', 'Approximation error'),
    ],
  },
  {
    id: 'mvc-u3-3-3',
    title: 'The Chain Rule',
    core: r`When the inputs of $f$ themselves depend on other variables, the rates multiply and add along every path.

**One parameter.** If $z=f(x,y)$ with $x=x(t)$, $y=y(t)$, then
$$\frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}.$$

**Two parameters.** If $x=x(s,t)$ and $y=y(s,t)$, then $\dfrac{\partial z}{\partial s}=f_x\,x_s+f_y\,y_s$, and similarly for $t$. A **tree diagram** helps: draw a branch for each dependence, multiply along each path from $z$ to the variable, and add the paths.

**Implicit differentiation.** If $F(x,y)=0$ defines $y$ as a function of $x$, differentiating $F(x,y(x))=0$ gives
$$\frac{dy}{dx}=-\frac{F_x}{F_y}\quad(F_y\neq0).$$

For example, in polar coordinates $\partial z/\partial r=f_x\cos\theta+f_y\sin\theta$.`,
    terms: [
      ['Chain rule', 'Rate of a composite = sum over paths of products of rates along each path.'],
      ['Tree diagram', 'A picture of which variables depend on which, used to write the chain rule.'],
      ['Implicit differentiation', r`$dy/dx=-F_x/F_y$ for a curve $F(x,y)=0$.`],
    ],
    math: [[r`\frac{dz}{dt}=f_x\,x'(t)+f_y\,y'(t)`, 'One path through x, one through y.']],
    example: {
      title: 'Checking the chain rule',
      q: r`Let $z=x^2y$ with $x=t^2$, $y=t^3$. Find $dz/dt$ at $t=1$ two ways.`,
      a: r`Chain rule: $f_x=2xy=2$, $x'=2t=2$; $f_y=x^2=1$, $y'=3t^2=3$; so $dz/dt=2\cdot2+1\cdot3=7$. Directly: $z=t^7$, so $dz/dt=7t^6=7$. They agree.`,
    },
    pitfall: [r`$\dfrac{dz}{dt}=\dfrac{\partial f}{\partial x}\dfrac{dx}{dt}$ only.`, 'Every variable that depends on t contributes a term. Dropping the y-path gives the wrong rate.'],
    extension: ['Backpropagation', r`Training a neural network applies the multivariable chain rule backwards through millions of compositions. Rumelhart, Hinton and Williams popularised this in 1986; it is just the tree-diagram rule organised to reuse shared paths.`],
    checks: [
      { p: r`$z=xy$, $x=2t$, $y=3t$. Find $dz/dt$ at $t=1$.`, hint: r`$y\cdot x'+x\cdot y'$.`, num: 12, tol: 0, why: r`$3\cdot2+2\cdot3=12$; directly $z=6t^2$, $z'=12t$.` },
      { p: r`For $x^3+y^3=6xy$, find $dy/dx$ at $(3,3)$.`, hint: r`$-F_x/F_y$ with $F=x^3+y^3-6xy$.`, num: -1, tol: 0, why: r`$F_x=3x^2-6y=9$, $F_y=3y^2-6x=9$, so $-1$.` },
    ],
    qs: [
      nq('application', r`$z=e^x\sin y$ with $x=t$, $y=\pi t$. Find $dz/dt$ at $t=0$.`, 3.1416, 0.001, r`$f_x=e^x\sin y=0$, $f_y=e^x\cos y=1$, $y'=\pi$, so $dz/dt=\pi$.`, 'Chain rule'),
      nq('application', r`A rectangle has length $L=10$ m growing at 2 m/s and width $W=6$ m shrinking at 1 m/s. At what rate (m²/s) is the area changing?`, 2, 0, r`$dA/dt=W\,L'+L\,W'=6\cdot2+10\cdot(-1)=2$.`, 'Related rates'),
      nq('application', r`For $x^2+xy+y^2=7$, find $dy/dx$ at $(1,2)$.`, -0.8, 0.001, r`$F_x=2x+y=4$, $F_y=x+2y=5$, so $dy/dx=-4/5$.`, 'Implicit differentiation'),
      mc('concept', r`$z=f(x,y)$ with $x=x(s,t)$, $y=y(s,t)$. How many terms does $\partial z/\partial s$ have?`, [
        ['Two: one through x, one through y', 'Correct.'],
        ['One', 'Both x and y depend on s.'],
        ['Four', 'Only paths ending at s count.'],
        ['It depends on t', 'The number of paths does not.'],
      ], 'Count the paths from z to s in the tree.', 'Tree diagrams', 1),
      mc('transfer', 'A drone measures temperature T(x, y) while flying along a path (x(t), y(t)). Which quantity gives the rate of temperature change it records?', [
        ['T_x x′(t) + T_y y′(t)', 'Correct: the chain rule along the path.'],
        ['T_x + T_y', 'The flight speed matters.'],
        ['x′(t) + y′(t)', 'That ignores how T varies.'],
        ['T_x · T_y', 'Rates add along paths; they do not multiply across.'],
      ], 'Rate seen by a moving observer = chain rule.', 'Moving observers'),
      mc('interpretation', 'Using dy/dx = −F_x/F_y on a curve, a student gets a division by zero at one point. What does that usually mean there?', [
        ['The curve has a vertical tangent (or a singular point), so y is not a smooth function of x there', 'Correct.'],
        ['The curve ends', 'Curves can continue through such points.'],
        ['dy/dx = 0', 'That needs F_x = 0.'],
        ['The chain rule is wrong', 'Only its hypothesis F_y ≠ 0 fails.'],
      ], 'F_y = 0 breaks the implicit function, not the curve.', 'Vertical tangents'),
    ],
  },
  {
    id: 'mvc-u3-3-4',
    title: 'The Gradient',
    core: r`The **gradient** collects all first partials into one vector:
$$\nabla f=\langle f_x,f_y\rangle\quad\text{or}\quad\nabla f=\langle f_x,f_y,f_z\rangle.$$

Three facts make it the central object of the unit:
1. $\nabla f$ points in the direction of **steepest increase** of $f$.
2. $\|\nabla f\|$ is that **maximum rate** of increase.
3. $\nabla f$ is **perpendicular to level curves** (and to level surfaces in 3D).

So a hiker on a contour map who walks straight uphill crosses the contour lines at right angles.

Fact 3 gives tangent planes to level surfaces. If $F(x,y,z)=k$ and $\nabla F(P_0)\ne\mathbf 0$, the tangent plane at $P_0$ is
$$\nabla F(P_0)\cdot\langle x-x_0,\,y-y_0,\,z-z_0\rangle=0.$$

Where $\nabla f=\mathbf 0$ the function is momentarily flat: this is a **critical point**.

**Gradient descent** minimises $f$ by repeatedly stepping against the gradient: $\mathbf x_{\text{new}}=\mathbf x-\eta\nabla f(\mathbf x)$.`,
    terms: [
      ['Gradient', r`$\nabla f$, the vector of first partial derivatives.`],
      ['Level curve', r`A set where $f(x,y)=k$; $\nabla f$ is normal to it.`],
      ['Gradient descent', r`The iteration $\mathbf x\mapsto\mathbf x-\eta\nabla f(\mathbf x)$ with step size $\eta$.`],
    ],
    math: [[r`\nabla f=\left\langle\frac{\partial f}{\partial x},\frac{\partial f}{\partial y},\frac{\partial f}{\partial z}\right\rangle`, 'Direction of steepest ascent; length = steepest rate.']],
    example: {
      title: 'Tangent plane to a sphere',
      q: r`Find the tangent plane to $x^2+y^2+z^2=14$ at $(1,2,3)$.`,
      a: r`$\nabla F=\langle2x,2y,2z\rangle=\langle2,4,6\rangle$. The plane is $2(x-1)+4(y-2)+6(z-3)=0$, i.e. $x+2y+3z=14$. The normal points along the radius, as it should for a sphere.`,
    },
    pitfall: ['The gradient of f(x, y) is a vector pointing up the surface z = f(x, y), in 3D.', r`$\nabla f$ lives in the $xy$-plane: it is a direction on the map, telling you which way to walk, not a vector on the surface.`],
    extension: ['Gradients in physics', r`Force is minus the gradient of potential energy, $\mathbf F=-\nabla U$; heat flows down the temperature gradient (Fourier’s law $\mathbf q=-k\nabla T$); and electric field is $\mathbf E=-\nabla V$. Each says “things move downhill fastest”.`],
    checks: [
      { p: r`$f=x^2+2y^2$. What is $\|\nabla f(1,1)\|$?`, hint: r`$\nabla f=\langle2x,4y\rangle$.`, num: 4.472, tol: 0.01, why: r`$\langle2,4\rangle$ has length $\sqrt{20}\approx4.472$.` },
      { p: r`$f=xy$. What is the $y$-component of $\nabla f(2,5)$?`, hint: r`$f_y=x$.`, num: 2, tol: 0, why: r`$\nabla f=\langle y,x\rangle=\langle5,2\rangle$.` },
    ],
    qs: [
      nq('application', r`The tangent plane to $x^2+y^2+z^2=14$ at $(1,2,3)$ is $x+2y+3z=d$. Find $d$.`, 14, 0, r`Normal $\langle2,4,6\rangle\parallel\langle1,2,3\rangle$; plug in the point: $1+4+9=14$.`, 'Tangent planes to level surfaces'),
      nq('application', r`What is $\|\nabla f\|$ for $f(x,y)=3x-4y$?`, 5, 0, r`$\nabla f=\langle3,-4\rangle$, length 5, the same everywhere.`, 'Gradient magnitude'),
      mc('concept', 'On a contour map, the gradient at a point is…', [
        ['perpendicular to the contour through that point, pointing uphill', 'Correct.'],
        ['tangent to the contour', 'Along a contour f does not change.'],
        ['pointing downhill', 'That is −∇f.'],
        ['always of length 1', 'Its length is the steepness.'],
      ], 'Gradients cross level curves at right angles.', 'Gradient and level curves', 1),
      nq('application', r`Gradient descent on $f=x^2+y^2$ from $(2,-1)$ with step $\eta=0.25$. What is the new $x$-coordinate after one step?`, 1, 0, r`$\nabla f=\langle4,-2\rangle$; $(2,-1)-0.25\langle4,-2\rangle=(1,-0.5)$.`, 'Gradient descent'),
      mc('transfer', 'A bacterium swims towards higher sugar concentration c(x, y) by sensing which way c increases fastest. In which direction does it swim?', [
        ['Along ∇c', 'Correct: chemotaxis follows the gradient.'],
        ['Along −∇c', 'That is towards lower concentration.'],
        ['Along a level curve of c', 'Concentration would not change.'],
        ['Straight towards the origin', 'The origin has no special meaning.'],
      ], 'Fastest increase = gradient direction.', 'Gradient in biology'),
      mc('interpretation', 'Contour lines on a hiking map are packed tightly together in one region. What does that say about the gradient of the height function there?', [
        ['Its magnitude is large: the slope is steep', 'Correct: height changes fast over short distances.'],
        ['It is zero', 'That would be a flat area.'],
        ['It is parallel to the contours', 'It is always perpendicular to them.'],
        ['The map is wrong', 'Dense contours are normal on cliffs.'],
      ], 'Contour spacing is inversely proportional to |∇f|.', 'Reading contour maps'),
    ],
  },
  {
    id: 'mvc-u3-3-5',
    title: 'Directional Derivatives',
    core: r`The partial derivatives give the rate of change along the axes. For any **unit** vector $\mathbf u$, the **directional derivative**
$$D_{\mathbf u}f(\mathbf a)=\lim_{h\to0}\frac{f(\mathbf a+h\mathbf u)-f(\mathbf a)}{h}=\nabla f(\mathbf a)\cdot\mathbf u$$
is the rate of change of $f$ as you move through $\mathbf a$ in direction $\mathbf u$.

Since $\nabla f\cdot\mathbf u=\|\nabla f\|\cos\theta$:
- the largest value is $\|\nabla f\|$, in the direction of $\nabla f$;
- the smallest is $-\|\nabla f\|$, opposite to it;
- it is $0$ in directions perpendicular to $\nabla f$, which are tangent to the level curve.

$\mathbf u$ **must be a unit vector**. If a direction is given as $\mathbf v$, use $\mathbf u=\mathbf v/\|\mathbf v\|$.`,
    terms: [
      ['Directional derivative', r`$D_{\mathbf u}f=\nabla f\cdot\mathbf u$ for a unit vector $\mathbf u$.`],
      ['Steepest ascent', r`The direction $\nabla f/\|\nabla f\|$, with rate $\|\nabla f\|$.`],
    ],
    math: [[r`D_{\mathbf u}f=\|\nabla f\|\cos\theta`, 'Between −|∇f| and +|∇f|.']],
    example: {
      title: 'Rate of change towards a point',
      q: r`Find the rate of change of $f=x^2y$ at $(1,2)$ in the direction of $\langle3,4\rangle$.`,
      a: r`$\nabla f=\langle2xy,x^2\rangle=\langle4,1\rangle$. The unit vector is $\mathbf u=\langle0.6,0.8\rangle$. So $D_{\mathbf u}f=4(0.6)+1(0.8)=3.2$.`,
    },
    pitfall: [r`Plug the direction $\langle3,4\rangle$ straight into $\nabla f\cdot\mathbf v$.`, r`Without normalising, the answer is multiplied by $\|\mathbf v\|$: here $16$ instead of $3.2$.`],
    extension: ['Directional derivatives without differentiability', r`A function can have a directional derivative in every direction at a point and still fail to be differentiable there, for example $f=x^2y/(x^4+y^2)$ at the origin. Differentiability is exactly the condition that makes $D_{\mathbf u}f=\nabla f\cdot\mathbf u$ hold for all $\mathbf u$.`],
    checks: [
      { p: r`$f=x^2+y^2$ at $(1,1)$ in the direction $\langle1,1\rangle$.`, hint: r`$\mathbf u=\langle1,1\rangle/\sqrt2$.`, num: 2.828, tol: 0.01, why: r`$\nabla f=\langle2,2\rangle$, $D=4/\sqrt2=2\sqrt2\approx2.828$.` },
      { p: r`$f=x+y$ at any point, in the direction $\mathbf i$.`, hint: r`$\nabla f=\langle1,1\rangle$.`, num: 1, tol: 0, why: r`$\langle1,1\rangle\cdot\langle1,0\rangle=1$.` },
    ],
    qs: [
      nq('application', r`$f=xyz$ at $(1,2,3)$ in the direction of $\langle1,2,2\rangle$.`, 5.333, 0.01, r`$\nabla f=\langle yz,xz,xy\rangle=\langle6,3,2\rangle$; $\mathbf u=\tfrac13\langle1,2,2\rangle$; $D=(6+6+4)/3=16/3$.`, 'Directional derivative in 3D'),
      nq('application', r`A plate has temperature $T=100-x^2-2y^2$. What is the maximum rate of increase of $T$ at $(3,1)$?`, 7.211, 0.01, r`$\nabla T=\langle-6,-4\rangle$, $\|\nabla T\|=\sqrt{52}\approx7.211$.`, 'Maximum rate'),
      mc('concept', r`In which directions is $D_{\mathbf u}f=0$ (with $\nabla f\neq\mathbf 0$)?`, [
        ['Perpendicular to ∇f, i.e. tangent to the level curve', 'Correct.'],
        ['Along ∇f', 'That is the maximum.'],
        ['Opposite ∇f', 'That is the minimum.'],
        ['No direction', 'In 2D there are exactly two.'],
      ], 'cos θ = 0.', 'Zero directional derivative', 1),
      mc('concept', r`A student finds $D_{\mathbf u}f=16$ using $\mathbf v=\langle3,4\rangle$ where the correct answer is $3.2$. What went wrong?`, [
        ['The direction was not normalised; dividing by |v| = 5 fixes it', 'Correct.'],
        ['The gradient was wrong', '16/5 = 3.2, so only the scaling is off.'],
        ['The dot product should be a cross product', 'No.'],
        ['Directional derivatives cannot exceed 1', 'They can be any size.'],
      ], 'Always use a unit vector.', 'Unit vectors'),
      mc('transfer', 'A skier at a point on a slope wants to descend as fast as possible. The height is h(x, y). Which way should she point her skis?', [
        ['Along −∇h', 'Correct: steepest descent.'],
        ['Along ∇h', 'That is straight uphill.'],
        ['Along the contour line', 'Height would not change.'],
        ['Along the x-axis', 'The axes have no special meaning on a mountain.'],
      ], 'Steepest descent is opposite the gradient.', 'Steepest descent'),
      mc('interpretation', r`A sensor moving north reports $D_{\mathbf u}T=-2$ °C/m. What does this tell you?`, [
        ['Heading north, temperature is falling 2 °C per metre at that point', 'Correct.'],
        ['The temperature there is −2 °C', 'A rate, not a value.'],
        ['Temperature falls in every direction', 'Only in this one is it known.'],
        ['The gradient points north', 'It has a southward component.'],
      ], 'Sign gives increase or decrease in that direction.', 'Reading directional derivatives'),
    ],
  },
  /* ---------------- Unit 4: The Derivative as a Matrix ---------------- */
  {
    id: 'mvc-u4-4-1',
    title: 'The Jacobian Matrix and Determinant',
    core: r`For a map $\mathbf F:\mathbb R^n\to\mathbb R^m$, $\mathbf F=(F_1,\dots,F_m)$, the **Jacobian matrix** collects all first partials:
$$J_{\mathbf F}=\begin{bmatrix}\dfrac{\partial F_1}{\partial x_1}&\cdots&\dfrac{\partial F_1}{\partial x_n}\\\vdots&&\vdots\\\dfrac{\partial F_m}{\partial x_1}&\cdots&\dfrac{\partial F_m}{\partial x_n}\end{bmatrix}\quad(m\times n).$$
Row $i$ is the gradient of $F_i$. For a scalar function ($m=1$) the Jacobian is the gradient written as a row.

When $m=n$, the **Jacobian determinant** $\det J$ measures how the map stretches volume near a point: a tiny region of area $\Delta A$ is sent to a region of area about $|\det J|\,\Delta A$. A negative determinant means the map **reverses orientation**; a zero determinant means it **squashes** a neighbourhood flat.

Key examples:
- Polar coordinates $x=r\cos\theta$, $y=r\sin\theta$: $\det J=r$.
- Spherical coordinates: $\det J=\rho^2\sin\varphi$.

These factors reappear as $dA=r\,dr\,d\theta$ and $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ in Unit 6.`,
    terms: [
      ['Jacobian matrix', r`The $m\times n$ matrix of partials $\partial F_i/\partial x_j$.`],
      ['Jacobian determinant', r`$\det J$ for a square Jacobian: the local area/volume scale factor.`],
      ['Orientation', 'Whether a map preserves (det > 0) or reverses (det < 0) handedness.'],
    ],
    math: [[r`\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r`, 'The polar area factor.']],
    example: {
      title: 'Jacobian of a squaring map',
      q: r`Let $\mathbf F(u,v)=(u^2-v^2,\ 2uv)$. Find $J$ and $\det J$ at $(1,2)$.`,
      a: r`$J=\begin{bmatrix}2u&-2v\\2v&2u\end{bmatrix}=\begin{bmatrix}2&-4\\4&2\end{bmatrix}$, so $\det J=4+16=20$. Near $(1,2)$ the map enlarges small areas about twenty-fold. (This is $z\mapsto z^2$ in complex numbers, with $\det J=|2z|^2$.)`,
    },
    pitfall: ['The Jacobian is always a square matrix.', r`It is $m\times n$. Only when the number of outputs equals the number of inputs does it have a determinant.`],
    extension: ['Robot arms', r`In robotics, the Jacobian maps joint speeds to the velocity of the hand. Where $\det J=0$ the arm is at a **singular configuration** (for example, fully stretched): some hand directions become impossible no matter how fast the joints turn.`],
    checks: [
      { p: r`Find $\det J$ for $(x,y)\mapsto(x+y,\ x-y)$.`, hint: r`$J=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$.`, num: -2, tol: 0, why: r`$-1-1=-2$: areas double and orientation flips.` },
      { p: r`The polar map has $\det J=r$. What is it at $r=3$?`, hint: 'Substitute.', num: 3, tol: 0, why: r`A small polar rectangle at radius 3 has area $3\,\Delta r\,\Delta\theta$.` },
    ],
    qs: [
      nq('application', r`Find $\det J$ for $(u,v)\mapsto(2u+v,\ u+3v)$.`, 5, 0, r`$\det\begin{bmatrix}2&1\\1&3\end{bmatrix}=6-1=5$.`, 'Linear maps'),
      nq('application', r`The spherical-coordinate Jacobian is $\rho^2\sin\varphi$. Evaluate it at $\rho=2$, $\varphi=\pi/2$.`, 4, 0, r`$4\cdot1=4$.`, 'Spherical Jacobian'),
      mc('concept', r`What is the shape of the Jacobian of $\mathbf F:\mathbb R^3\to\mathbb R^2$?`, [
        ['2 × 3', 'Correct: one row per output, one column per input.'],
        ['3 × 2', 'Rows correspond to outputs.'],
        ['3 × 3', 'Only when m = n.'],
        ['It has no Jacobian', 'Every differentiable map has one.'],
      ], 'm outputs × n inputs.', 'Jacobian shape', 1),
      mc('concept', r`$|\det J(\mathbf p)|=0.5$ for a map of the plane. A tiny square of area $0.01$ near $\mathbf p$ is mapped to a region of area about…`, [
        ['0.005', 'Correct: areas scale by |det J|.'],
        ['0.02', 'That would be det J = 2.'],
        ['0.5', 'The factor multiplies the area.'],
        ['0.01', 'Only if |det J| = 1.'],
      ], 'Local area scale factor.', 'Meaning of det J'),
      mc('transfer', 'A robot arm’s Jacobian has determinant 0 when the arm is fully extended. What will the operator notice?', [
        ['The hand cannot move in some direction (outward) at that pose, however the joints turn', 'Correct: a singular configuration.'],
        ['The arm moves faster', 'It loses a direction of motion.'],
        ['Nothing changes', 'Singular poses are a known hazard.'],
        ['The arm reverses direction', 'Orientation reversal is det < 0, not 0.'],
      ], 'det J = 0: the map loses a dimension locally.', 'Singular configurations'),
      mc('interpretation', 'A change of variables has Jacobian determinant −3 at a point. What does that mean?', [
        ['Near the point, areas triple and the orientation is reversed (like a reflection)', 'Correct.'],
        ['Areas shrink to one third', 'The size is |−3| = 3.'],
        ['The map is not differentiable', 'A negative determinant is fine.'],
        ['Areas become negative', 'Areas use |det J|.'],
      ], 'Size from |det J|, handedness from its sign.', 'Sign of the Jacobian'),
    ],
  },
  {
    id: 'mvc-u4-4-2',
    title: 'The Derivative as a Linear Map',
    core: r`In one variable, the derivative is a number. In several variables it is best seen as a **linear map**. A map $\mathbf F:\mathbb R^n\to\mathbb R^m$ is **differentiable** at $\mathbf a$ if there is a matrix $D\mathbf F(\mathbf a)$ such that
$$\mathbf F(\mathbf a+\mathbf h)=\mathbf F(\mathbf a)+D\mathbf F(\mathbf a)\,\mathbf h+\mathbf E(\mathbf h),\qquad\frac{\|\mathbf E(\mathbf h)\|}{\|\mathbf h\|}\to0.$$
That matrix is the Jacobian. Near $\mathbf a$, the map looks like its **best linear approximation**.

This viewpoint unifies the unit:
- tangent lines, tangent planes and linearisations are all $\mathbf F(\mathbf a)+D\mathbf F(\mathbf a)\mathbf h$;
- the **chain rule** is matrix multiplication:
$$D(\mathbf G\circ\mathbf F)(\mathbf a)=D\mathbf G(\mathbf F(\mathbf a))\;D\mathbf F(\mathbf a).$$

The order matters, just as for composing linear maps. Every tree-diagram formula from Topic 3.3 is one entry of this product.`,
    terms: [
      ['Total derivative', r`The matrix $D\mathbf F(\mathbf a)$ giving the best linear approximation of $\mathbf F$ near $\mathbf a$.`],
      ['Differentiable', r`The error of the linear approximation is small compared with $\|\mathbf h\|$.`],
      ['Matrix chain rule', r`$D(\mathbf G\circ\mathbf F)=D\mathbf G\cdot D\mathbf F$.`],
    ],
    math: [[r`\mathbf F(\mathbf a+\mathbf h)\approx\mathbf F(\mathbf a)+D\mathbf F(\mathbf a)\,\mathbf h`, 'The derivative is the matrix of the best linear approximation.']],
    example: {
      title: 'Linearising a map of the plane',
      q: r`Let $\mathbf F(x,y)=(x^2y,\ x+y)$. Approximate $\mathbf F(1.1,1.9)$ using $D\mathbf F(1,2)$.`,
      a: r`$\mathbf F(1,2)=(2,3)$ and $D\mathbf F=\begin{bmatrix}2xy&x^2\\1&1\end{bmatrix}=\begin{bmatrix}4&1\\1&1\end{bmatrix}$. With $\mathbf h=(0.1,-0.1)$: $D\mathbf F\,\mathbf h=(0.3,0)$, so $\mathbf F\approx(2.3,3)$. Exactly, $\mathbf F(1.1,1.9)=(2.299,3)$.`,
    },
    pitfall: [r`$D(\mathbf G\circ\mathbf F)=D\mathbf F\cdot D\mathbf G$.`, r`The outer map’s derivative comes first, evaluated at $\mathbf F(\mathbf a)$. The reversed product usually has the wrong shape or the wrong value.`],
    extension: ['Automatic differentiation', r`Software such as JAX and PyTorch computes $D\mathbf F$ exactly (to rounding) by applying the matrix chain rule to each elementary operation. Multiplying the Jacobians from the output end (reverse mode) is cheap when there is one output and many inputs, which is the case for a loss function.`],
    checks: [
      { p: r`$\mathbf F(x,y)=(3x+2y,\ x-y)$. What is the entry in row 1, column 2 of $D\mathbf F$?`, hint: r`$\partial F_1/\partial y$.`, num: 2, tol: 0, why: 'A linear map is its own derivative.' },
      { p: r`$f(x,y)=xy$ along the path $(t,t^2)$. Use the matrix chain rule for $d f/dt$ at $t=1$.`, hint: r`$[y\ \ x]\begin{bmatrix}1\\2t\end{bmatrix}$.`, num: 3, tol: 0, why: r`At $t=1$ the point is $(1,1)$, so $[1\ \ 1]\begin{bmatrix}1\\2\end{bmatrix}=3$. Directly, $f=t^3$ has derivative 3.` },
    ],
    qs: [
      nq('application', r`With $\mathbf F(x,y)=(x^2y,x+y)$ linearised at $(1,2)$, what is the approximate first component of $\mathbf F(1.1,1.9)$?`, 2.3, 0.001, r`$2+4(0.1)+1(-0.1)=2.3$.`, 'Linear approximation of maps'),
      nq('application', r`$\mathbf F(x,y)=(x+y,x-y)$ and $G(u,v)=uv$. Use $DG\cdot D\mathbf F$ to find $\partial(G\circ\mathbf F)/\partial x$ at $(3,1)$.`, 6, 0, r`$\mathbf F(3,1)=(4,2)$, $DG=[v\ \ u]=[2\ \ 4]$, first column of $D\mathbf F$ is $(1,1)$: $2+4=6$. Check: $G\circ\mathbf F=x^2-y^2$, derivative $2x=6$.`, 'Matrix chain rule'),
      mc('concept', r`$\mathbf F:\mathbb R^2\to\mathbb R^3$ and $\mathbf G:\mathbb R^3\to\mathbb R$. What is the shape of $D(\mathbf G\circ\mathbf F)$?`, [
        ['1 × 2', 'Correct: (1 × 3)(3 × 2).'],
        ['3 × 3', 'The composite goes from R² to R.'],
        ['2 × 1', 'Rows = outputs.'],
        ['3 × 2', 'That is DF alone.'],
      ], 'Multiply the shapes in the chain-rule order.', 'Shapes in the chain rule', 2),
      mc('concept', 'What does “F is differentiable at a” require beyond the existence of partial derivatives?', [
        ['That the linear approximation’s error shrinks faster than |h| in every direction of approach', 'Correct.'],
        ['Nothing more', 'Partials can exist without differentiability.'],
        ['That F is linear', 'Most differentiable maps are not linear.'],
        ['That the Jacobian is square', 'Any m × n works.'],
      ], 'Differentiable = well approximated by a linear map.', 'Definition of differentiability', 3),
      mc('transfer', 'A neural network is a composition of layers. How is the gradient of the loss with respect to the first layer’s weights computed?', [
        ['By multiplying the layers’ Jacobians together, from the loss backwards (backpropagation)', 'Correct: the matrix chain rule.'],
        ['By adding the Jacobians', 'Compositions multiply derivatives.'],
        ['Only from the last layer', 'Every layer contributes a factor.'],
        ['By numerical guessing only', 'Exact chain-rule products are used.'],
      ], 'Composition → product of derivatives.', 'Backpropagation'),
      mc('interpretation', 'The linearisation predicts F(1.1, 1.9) ≈ (2.3, 3) and the true value is (2.299, 3). Why is the second component exact?', [
        ['The second component x + y is linear, so its linearisation is exact', 'Correct.'],
        ['Luck in the choice of point', 'It is exact at every point.'],
        ['The Jacobian was rounded', 'No rounding was needed.'],
        ['Linear approximations are always exact', 'The first component shows they are not.'],
      ], 'Linear parts are reproduced exactly.', 'Exactness of linear parts'),
    ],
  },
  {
    id: 'mvc-u4-4-3',
    title: 'The Hessian Matrix',
    core: r`The **Hessian** of a twice-differentiable $f:\mathbb R^n\to\mathbb R$ is the matrix of second partials:
$$H_f=\begin{bmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{bmatrix}\quad(n=2).$$
By Clairaut’s theorem it is **symmetric** when the second partials are continuous. It is the Jacobian of the gradient.

The Hessian is the second-order term of the multivariable **Taylor expansion**:
$$f(\mathbf a+\mathbf h)\approx f(\mathbf a)+\nabla f(\mathbf a)\cdot\mathbf h+\tfrac12\,\mathbf h^{T}H_f(\mathbf a)\,\mathbf h.$$
The **quadratic form** $\mathbf h^TH\mathbf h$ is the second derivative of $f$ along $\mathbf h$ (times $\|\mathbf h\|^2$). So:
- $\mathbf h^TH\mathbf h>0$ means the graph curves **upward** in direction $\mathbf h$;
- $\mathbf h^TH\mathbf h<0$ means it curves **downward** in direction $\mathbf h$.

Because $H$ is symmetric, it has real eigenvalues and orthogonal eigenvectors: the **principal curvature directions**. Its eigenvalues give the extreme second derivatives.`,
    terms: [
      ['Hessian', r`The symmetric matrix of second partial derivatives.`],
      ['Quadratic form', r`$\mathbf h^TH\mathbf h$, the curvature of $f$ in direction $\mathbf h$.`],
      ['Second-order Taylor polynomial', r`$f(\mathbf a)+\nabla f\cdot\mathbf h+\frac12\mathbf h^TH\mathbf h$.`],
    ],
    math: [[r`f(\mathbf a+\mathbf h)\approx f(\mathbf a)+\nabla f\cdot\mathbf h+\tfrac12\mathbf h^TH\mathbf h`, 'The quadratic approximation.']],
    example: {
      title: 'Hessian of a cubic',
      q: r`Find the Hessian of $f=x^3-3xy+y^3$ at $(1,1)$.`,
      a: r`$f_x=3x^2-3y$, $f_y=-3x+3y^2$. So $f_{xx}=6x$, $f_{xy}=-3$, $f_{yy}=6y$. At $(1,1)$: $H=\begin{bmatrix}6&-3\\-3&6\end{bmatrix}$. Its eigenvalues are $3$ and $9$, both positive: the graph curves upward in every direction there.`,
    },
    pitfall: ['The Hessian is the gradient of the gradient’s length.', r`It is the Jacobian of the gradient vector, entry by entry: row $i$ holds the partials of $f_{x_i}$.`],
    extension: ['Newton’s method for optimisation', r`Newton’s method minimises $f$ by jumping to the minimum of the quadratic model: $\mathbf x_{\text{new}}=\mathbf x-H^{-1}\nabla f$. It converges very fast near a minimum but needs the Hessian, which is why large machine-learning models use cheaper approximations.`],
    checks: [
      { p: r`$f=x^2+3xy+5y^2$. What is $f_{xy}$?`, hint: 'Differentiate 3xy in x then y.', num: 3, tol: 0, why: r`$f_x=2x+3y$, then $\partial/\partial y$ gives 3.` },
      { p: r`Same $f$. What is $\det H$?`, hint: r`$H=\begin{bmatrix}2&3\\3&10\end{bmatrix}$.`, num: 11, tol: 0, why: r`$20-9=11$.` },
    ],
    qs: [
      nq('application', r`$f=x^2y$. Find $f_{xx}(1,2)$.`, 4, 0, r`$f_x=2xy$, $f_{xx}=2y=4$.`, 'Second partials'),
      nq('application', r`Find $\det H$ for $f=x^2-y^2$.`, -4, 0, r`$H=\begin{bmatrix}2&0\\0&-2\end{bmatrix}$, $\det=-4$.`, 'Hessian determinant'),
      nq('application', r`Use the second-order Taylor polynomial of $f=e^x\cos y$ at $(0,0)$ to estimate $f(0.1,0.2)$.`, 1.085, 0.001, r`$f=1$, $\nabla f=\langle1,0\rangle$, $H=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$: $1+0.1+\tfrac12(0.01-0.04)=1.085$ (exact $\approx1.0831$).`, 'Quadratic approximation'),
      mc('concept', 'When is the Hessian guaranteed to be symmetric?', [
        ['When the second partial derivatives are continuous (Clairaut)', 'Correct.'],
        ['Always', 'There are pathological counterexamples.'],
        ['Only at critical points', 'Symmetry does not depend on the point being critical.'],
        ['Only for quadratic functions', 'It holds for all C² functions.'],
      ], 'Equality of mixed partials.', 'Symmetry', 1),
      mc('transfer', 'In training a neural network, the loss Hessian at a minimum has a few huge eigenvalues and many near zero. What does that describe?', [
        ['A valley that is sharp in a few directions and almost flat in most', 'Correct: eigenvalues are curvatures along eigenvectors.'],
        ['A saddle point', 'That needs negative eigenvalues.'],
        ['A maximum', 'Maxima have negative eigenvalues.'],
        ['A linear loss', 'A linear function has zero Hessian.'],
      ], 'Hessian eigenvalues = principal curvatures.', 'Loss landscapes', 3),
      mc('interpretation', r`At a point, $\mathbf h^TH\mathbf h<0$ for $\mathbf h=\langle1,0\rangle$ and $>0$ for $\mathbf h=\langle0,1\rangle$. What does the surface look like there?`, [
        ['It curves down along x and up along y, like a saddle', 'Correct.'],
        ['A bowl', 'A bowl curves up in every direction.'],
        ['A dome', 'A dome curves down in every direction.'],
        ['A flat plane', 'Planes have zero curvature.'],
      ], 'Opposite curvatures in different directions = saddle shape.', 'Reading curvature'),
    ],
  },
  {
    id: 'mvc-u4-4-4',
    title: 'The Second-Derivative Test',
    core: r`At a **critical point** $(a,b)$, where $\nabla f=\mathbf 0$, the linear term of the Taylor expansion vanishes and the Hessian decides the shape. Let
$$D=f_{xx}f_{yy}-f_{xy}^2=\det H.$$
- $D>0$ and $f_{xx}>0$: **local minimum** (bowl).
- $D>0$ and $f_{xx}<0$: **local maximum** (dome).
- $D<0$: **saddle point** (up in one direction, down in another).
- $D=0$: the test is **inconclusive**.

Why it works: $D$ is the product of the Hessian’s two eigenvalues. $D>0$ means they share a sign (and $f_{xx}$ reveals which), while $D<0$ means opposite signs.

In $n$ variables the rule is: all eigenvalues of $H$ positive gives a minimum, all negative a maximum, and mixed signs a saddle.`,
    terms: [
      ['Critical point', r`A point where $\nabla f=\mathbf 0$ (or does not exist).`],
      ['Discriminant D', r`$f_{xx}f_{yy}-f_{xy}^2$, the Hessian determinant.`],
      ['Saddle point', 'A critical point that is a minimum along some directions and a maximum along others.'],
    ],
    math: [[r`D=\begin{vmatrix}f_{xx}&f_{xy}\\f_{xy}&f_{yy}\end{vmatrix}=\lambda_1\lambda_2`, 'Sign of D = whether the curvatures agree.']],
    example: {
      title: 'Classifying the critical points of a cubic',
      q: r`Classify the critical points of $f=x^3-3xy+y^3$.`,
      a: r`$f_x=3x^2-3y=0$ and $f_y=3y^2-3x=0$ give $y=x^2$ and $x=y^2=x^4$, so $x=0$ or $x=1$. At $(0,0)$: $H=\begin{bmatrix}0&-3\\-3&0\end{bmatrix}$, $D=-9<0$, a saddle. At $(1,1)$: $D=36-9=27>0$ with $f_{xx}=6>0$, a local minimum with value $f(1,1)=-1$.`,
    },
    pitfall: [r`$D=0$ means the point is a saddle.`, r`$D=0$ means the test gives no information. $x^4+y^4$, $-x^4-y^4$ and $x^4-y^4$ all have $D=0$ at the origin: a minimum, a maximum and a saddle.`],
    extension: ['Transition states in chemistry', r`On a potential-energy surface, stable molecules sit at minima and a reaction’s **transition state** is a saddle point: a minimum in every direction but one, along which the reaction proceeds. Its height above the minimum sets the activation energy.`],
    checks: [
      { p: r`$f=x^2+y^2-2x$ has one critical point. What is $f$ there?`, hint: r`Solve $2x-2=0$, $2y=0$.`, num: -1, tol: 0, why: r`At $(1,0)$, $f=1-2=-1$; $D=4>0$, $f_{xx}>0$: a minimum.` },
      { p: r`What is $D$ for $f=x^2-y^2$ at the origin?`, hint: r`$f_{xx}=2$, $f_{yy}=-2$, $f_{xy}=0$.`, num: -4, tol: 0, why: r`$D=-4<0$: a saddle.` },
    ],
    qs: [
      nq('application', r`Find the minimum value of $f=x^2+xy+y^2-3x$.`, -3, 0, r`$2x+y=3$ and $x+2y=0$ give $(2,-1)$; $D=3>0$, $f_{xx}>0$; $f(2,-1)=4-2+1-6=-3$.`, 'Finding a minimum'),
      nq('application', r`What is $D$ for $f=x^2+xy+y^2$ at its critical point?`, 3, 0, r`$f_{xx}=f_{yy}=2$, $f_{xy}=1$: $4-1=3$.`, 'Computing D'),
      mc('concept', r`For $f=x^4+y^4$ at the origin, the second-derivative test gives…`, [
        ['D = 0, so it is inconclusive (though the origin is in fact a minimum)', 'Correct: all second partials vanish there.'],
        ['a minimum, because D > 0', 'D = 0 here.'],
        ['a saddle', 'f ≥ 0 everywhere, so it is not a saddle.'],
        ['a maximum', 'f grows away from 0.'],
      ], 'D = 0 means look elsewhere (e.g. at the function itself).', 'Inconclusive case', 2),
      mc('concept', r`At a critical point $D<0$. What do you know about the Hessian’s eigenvalues?`, [
        ['They have opposite signs', 'Correct: D is their product.'],
        ['Both positive', 'Then D > 0.'],
        ['Both negative', 'Then D > 0 too.'],
        ['One is zero', 'Then D = 0.'],
      ], 'D = λ₁λ₂.', 'Eigenvalues and D'),
      mc('transfer', 'A chemist maps a molecule’s energy E(x, y) over two bond coordinates and finds a critical point with D < 0. What is this point physically?', [
        ['A transition state: a saddle between two stable configurations', 'Correct.'],
        ['The most stable configuration', 'That would be a minimum, D > 0, E_xx > 0.'],
        ['An energy maximum in every direction', 'That would be D > 0, E_xx < 0.'],
        ['A point where the molecule breaks', 'Not implied by D < 0.'],
      ], 'Saddles = transition states.', 'Saddles in chemistry'),
      mc('interpretation', 'A profit function has a critical point with D > 0 and f_xx < 0. The manager asks whether it is the best possible profit. What is the honest answer?', [
        ['It is a local maximum; the global maximum must also be checked against the boundary and other critical points', 'Correct.'],
        ['Yes, it is the global maximum', 'The test is local.'],
        ['No, it is a minimum', 'f_xx < 0 indicates a maximum.'],
        ['The test says nothing', 'It does say local maximum.'],
      ], 'The second-derivative test is local only.', 'Local vs global'),
    ],
  },
];
