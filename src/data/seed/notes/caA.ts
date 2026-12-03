import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Complex Analysis Units 1–2: complex functions and analyticity. */
export const caA: NoteSpec[] = [
  {
    id: 'ca-u1-1-1',
    title: 'Complex Plane and Polar Form',
    core: r`A complex number $z=x+iy$ is a point $(x,y)$ of the plane, with $i^2=-1$. Its **real part** is $x$, its **imaginary part** $y$, its **conjugate** $\bar z=x-iy$ and its **modulus** $|z|=\sqrt{x^2+y^2}$, so that $z\bar z=|z|^2$ and $\frac1z=\frac{\bar z}{|z|^2}$.

**Polar form.** Writing $x=r\cos\theta$, $y=r\sin\theta$,
$$z=r(\cos\theta+i\sin\theta)=re^{i\theta},$$
where $r=|z|$ and $\theta=\arg z$ is defined up to multiples of $2\pi$. The principal value $\operatorname{Arg}z$ lies in $(-\pi,\pi]$.

Multiplication multiplies moduli and **adds arguments**:
$$r_1e^{i\theta_1}\cdot r_2e^{i\theta_2}=r_1r_2e^{i(\theta_1+\theta_2)}.$$
So multiplying by $i$ rotates by $90^\circ$, and **de Moivre’s formula** gives $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$. For example $1+i=\sqrt2e^{i\pi/4}$, so $(1+i)^8=16e^{2\pi i}=16$.

**Roots.** The equation $w^n=z$ with $z=re^{i\theta}\ne0$ has exactly $n$ solutions $r^{1/n}e^{i(\theta+2\pi k)/n}$, $k=0,\dots,n-1$, the vertices of a regular $n$-gon. The **triangle inequality** $|z+w|\le|z|+|w|$ holds as for vectors.`,
    terms: [
      ['Modulus', r`$|z|=\sqrt{x^2+y^2}$, the distance from 0.`],
      ['Argument', 'The angle of z from the positive real axis, defined up to 2π.'],
      ['Conjugate', r`$\bar z=x-iy$, the reflection in the real axis.`],
      ['Polar form', r`$z=re^{i\theta}$.`],
      ['Roots of unity', r`The $n$ solutions of $w^n=1$.`],
    ],
    math: [
      [r`z=re^{i\theta},\quad z_1z_2=r_1r_2e^{i(\theta_1+\theta_2)}`, 'Moduli multiply, arguments add.'],
      [r`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`, 'De Moivre’s formula.'],
    ],
    example: {
      title: 'A power by polar form',
      q: r`Compute $(1+i)^8$.`,
      a: r`$1+i=\sqrt2e^{i\pi/4}$, so $(1+i)^8=(\sqrt2)^8e^{2\pi i}=16$. Multiplying out eight brackets would give the same answer more slowly.`,
    },
    pitfall: [r`“$\arg(-1-i)=\arctan\frac{-1}{-1}=45^\circ$.”`, r`$\arctan(y/x)$ loses the quadrant. $-1-i$ is in the third quadrant, so $\operatorname{Arg}(-1-i)=-135^\circ$.`],
    extension: ['Alternating current', 'Electrical engineers write a sinusoidal voltage as the real part of Ve^{iωt}. Impedances of resistors, capacitors and coils become complex numbers, and Ohm’s law becomes multiplication of complex numbers.'],
    checks: [
      { p: r`What is $|3+4i|$?`, hint: r`$\sqrt{x^2+y^2}$.`, num: 5, tol: 0, why: r`$\sqrt{9+16}=5$.` },
      { p: r`What is $\operatorname{Arg}(1+i)$ in degrees?`, hint: 'The point (1, 1).', num: 45, tol: 0, why: r`It lies on the diagonal $y=x$.` },
    ],
    qs: [
      nq('application', r`What is $\operatorname{Re}\big((1+2i)(3-i)\big)$?`, 5, 0, r`$3-i+6i-2i^2=5+5i$.`, 'Arithmetic'),
      nq('application', r`What is $\left|\frac1{3+4i}\right|$?`, 0.2, 0, r`$\frac1{|3+4i|}=\frac15$.`, 'Modulus'),
      nq('application', r`What is $\operatorname{Im}\big((\cos30^\circ+i\sin30^\circ)^3\big)$?`, 1, 0, r`De Moivre: $\sin90^\circ=1$.`, 'De Moivre'),
      mc('concept', 'What does multiplying a complex number by i do geometrically?', [
        ['Rotates it by 90° about 0 without changing its length', 'Correct: i = e^{iπ/2} has modulus 1 and argument 90°.'],
        ['Reflects it in the real axis', 'That is conjugation.'],
        ['Doubles its length', 'i has modulus 1.'],
        ['Moves it up by 1', 'That is adding i.'],
      ], 'Multiplication adds arguments.', 'Polar multiplication'),
      mc('transfer', 'A circuit has impedances 3 Ω (resistor) and 4i Ω (coil) in series. What is the magnitude of the total impedance?', [
        ['5 Ω', 'Correct: |3 + 4i| = 5.'],
        ['7 Ω', 'Impedances add as complex numbers, not as magnitudes.'],
        ['1 Ω', 'No.'],
        ['12 Ω', 'That multiplies them.'],
      ], 'Series impedances add as complex numbers.', 'Modulus'),
      mc('interpretation', r`The equation $w^6=1$ has six solutions. How are they arranged?`, [
        ['At the vertices of a regular hexagon on the unit circle, one of them at 1', 'Correct.'],
        ['On the real line at ±1', 'Only two of them are real.'],
        ['At random points', 'They are equally spaced.'],
        ['All at 1', 'There are six distinct roots.'],
      ], 'Roots of unity form a regular polygon.', 'Roots'),
    ],
  },
  {
    id: 'ca-u1-1-2',
    title: 'Elementary Complex Functions',
    core: r`**Exponential.** $e^{x+iy}=e^x(\cos y+i\sin y)$. It satisfies $e^{z+w}=e^ze^w$, never vanishes, has $|e^z|=e^{\operatorname{Re}z}$, and is periodic with period $2\pi i$. Euler’s identity $e^{i\pi}=-1$ is the case $z=i\pi$.

**Logarithm.** Because $e^z$ is periodic, $e^w=z$ has infinitely many solutions $w=\ln|z|+i(\operatorname{Arg}z+2\pi k)$. The **principal logarithm** is
$$\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z,$$
holomorphic away from its **branch cut** $(-\infty,0]$, where $\operatorname{Arg}$ jumps by $2\pi$. So $\operatorname{Log}i=\frac{\pi i}2$ and $\operatorname{Log}(-1)=\pi i$.

**Powers.** $z^w=e^{w\operatorname{Log}z}$ (principal value). Surprisingly, $i^i=e^{i\cdot i\pi/2}=e^{-\pi/2}\approx0.208$ is real.

**Trigonometric functions.** $\cos z=\frac{e^{iz}+e^{-iz}}2$ and $\sin z=\frac{e^{iz}-e^{-iz}}{2i}$. They are unbounded on $\mathbb C$: $\cos(iy)=\cosh y$, so $\cos i\approx1.543$. The identities $\sin^2z+\cos^2z=1$ and the addition formulas still hold.`,
    terms: [
      ['Complex exponential', r`$e^{x+iy}=e^x(\cos y+i\sin y)$.`],
      ['Principal logarithm', r`$\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z$.`],
      ['Branch cut', 'A curve removed from the plane so that a multivalued function becomes single-valued and continuous.'],
      ['Principal power', r`$z^w=e^{w\operatorname{Log}z}$.`],
    ],
    math: [
      [r`e^{i\theta}=\cos\theta+i\sin\theta,\qquad e^{i\pi}=-1`, 'Euler’s formula and identity.'],
      [r`\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z,\ \ \operatorname{Arg}z\in(-\pi,\pi]`, 'Principal logarithm.'],
    ],
    example: {
      title: 'Solving eᶻ = −2',
      q: r`Find all $z$ with $e^z=-2$.`,
      a: r`$|e^z|=e^x=2$ gives $x=\ln2$; the argument $y$ must be $\pi+2\pi k$. So $z=\ln2+i(2k+1)\pi$ for every integer $k$.`,
    },
    pitfall: [r`“$\operatorname{Log}(zw)=\operatorname{Log}z+\operatorname{Log}w$ always.”`, r`Arguments can leave $(-\pi,\pi]$: with $z=w=-1$, $\operatorname{Log}1=0$ but $\operatorname{Log}(-1)+\operatorname{Log}(-1)=2\pi i$.`],
    extension: ['Signal processing', 'The discrete Fourier transform writes a sampled signal as a sum of complex exponentials e^{2πikn/N}; the Fast Fourier Transform, used in audio and image compression, rests on the periodicity of eᶻ.'],
    checks: [
      { p: r`What is $|e^{1+i\pi/3}|$? (three decimals)`, hint: r`$|e^z|=e^{\operatorname{Re}z}$.`, num: 2.718, tol: 0.001, why: r`$e^1$.` },
      { p: r`What is $e^{i\pi}$?`, hint: 'Euler.', num: -1, tol: 0, why: r`$\cos\pi+i\sin\pi$.` },
    ],
    qs: [
      nq('application', r`What is $\operatorname{Im}\operatorname{Log}i$? (three decimals)`, 1.571, 0.001, r`$\operatorname{Arg}i=\pi/2$.`, 'Logarithm'),
      nq('application', r`What is the principal value of $i^i$? (three decimals)`, 0.208, 0.001, r`$e^{-\pi/2}\approx0.2079$.`, 'Powers'),
      nq('application', r`What is $\cos i$? (three decimals)`, 1.543, 0.001, r`$\cosh1\approx1.5431$.`, 'Trigonometric functions'),
      mc('concept', r`Why does $e^z=1$ have infinitely many solutions?`, [
        [r`$e^z$ is periodic with period $2\pi i$`, 'Correct: z = 2πik for every integer k.'],
        [r`$e^z$ is not one-to-one on the real line`, 'It is one-to-one there.'],
        [r`$e^z$ vanishes somewhere`, 'It never vanishes.'],
        ['It has only one solution, z = 0', 'Every 2πik works.'],
      ], 'Periodicity in the imaginary direction.', 'Exponential'),
      mc('transfer', 'An engineer’s software takes the logarithm of a complex impedance and finds the phase jumps from about 180° to −180° as the impedance crosses the negative real axis. What is happening?', [
        ['The principal logarithm’s branch cut on the negative real axis', 'Correct: Arg jumps by 2π there.'],
        ['A bug in the exponential', 'The exponential is continuous.'],
        ['The impedance became zero', 'It crossed the negative axis, not 0.'],
        ['Rounding error', 'The jump is exactly 360°.'],
      ], 'Branch cuts cause phase jumps.', 'Branch cut'),
      mc('interpretation', r`$\cos z$ takes the value 10 for some complex $z$. Is this a contradiction?`, [
        [r`No: on $\mathbb C$ cosine is unbounded, e.g. $\cos(iy)=\cosh y$`, 'Correct.'],
        ['Yes, |cos| ≤ 1 always', 'Only on the real line.'],
        ['Yes, cos is periodic', 'Periodic functions can be unbounded in the other direction.'],
        ['Only if z is real', 'For real z it is impossible.'],
      ], 'Complex cosine is unbounded.', 'Trigonometric functions'),
    ],
  },
  {
    id: 'ca-u1-1-3',
    title: 'Mappings',
    core: r`A complex function is a map of the plane to itself, and drawing images of grids, lines and circles shows what it does.

- **Linear maps** $z\mapsto az+b$ rotate by $\arg a$, scale by $|a|$ and translate by $b$.
- **Squaring** $z\mapsto z^2$ doubles arguments and squares moduli: it wraps the plane twice round the origin, opens the first quadrant to the upper half-plane, and doubles angles at $0$.
- **Inversion** $z\mapsto\frac1z$ sends $re^{i\theta}$ to $\frac1re^{-i\theta}$: the circle $|z|=r$ goes to $|w|=\frac1r$, inside and outside swap, and lines and circles go to lines and circles.
- **Möbius transformations** $z\mapsto\frac{az+b}{cz+d}$ ($ad-bc\ne0$) are compositions of these. $\frac{z-i}{z+i}$ maps the upper half-plane onto the unit disc, with $i\mapsto0$.
- **The exponential** maps the horizontal strip $0<\operatorname{Im}z<\pi$ onto the upper half-plane, vertical lines to circles and horizontal lines to rays.

**Conformality.** Where $f$ is holomorphic with $f'(z_0)\ne0$, $f$ near $z_0$ is approximately multiplication by $f'(z_0)$, a rotation and scaling, so it preserves angles between curves. At a critical point ($f'=0$) angles are multiplied: $z^2$ doubles them at $0$. Conjugation $z\mapsto\bar z$ preserves the size of angles but reverses their orientation, so it is not conformal.`,
    terms: [
      ['Möbius transformation', r`$\frac{az+b}{cz+d}$ with $ad-bc\ne0$.`],
      ['Conformal map', 'A map that preserves angles and their orientation.'],
      ['Critical point', r`A point with $f'(z_0)=0$, where angles are multiplied.`],
      ['Inversion', r`$z\mapsto1/z$.`],
    ],
    math: [
      [r`f(z)\approx f(z_0)+f'(z_0)(z-z_0)`, 'Locally a rotation and scaling: conformality.'],
      [r`w=\frac{z-i}{z+i}`, 'Upper half-plane onto the unit disc.'],
    ],
    example: {
      title: 'The image of a quadrant',
      q: r`What is the image of the first quadrant under $z\mapsto z^2$?`,
      a: r`Arguments in $(0,\frac\pi2)$ double to $(0,\pi)$ and moduli square, so the image is the upper half-plane.`,
    },
    pitfall: [r`“$z\mapsto z^2$ is conformal everywhere because it is holomorphic.”`, r`At $0$ the derivative vanishes, and the right angle between the axes becomes a straight angle.`],
    extension: ['Aerofoils', 'The Joukowski map z + 1/z sends circles to wing-shaped curves. Early aerodynamicists used it to turn flow round a cylinder, which is easy to compute, into flow round a wing.'],
    checks: [
      { p: r`What is the real part of $(2i)^2$?`, hint: r`$i^2=-1$.`, num: -4, tol: 0, why: r`$4i^2=-4$.` },
      { p: r`Under $z\mapsto\frac1z$, what is the radius of the image of the circle $|z|=2$?`, hint: 'Moduli invert.', num: 0.5, tol: 0, why: r`$|1/z|=1/2$.` },
    ],
    qs: [
      nq('application', r`What is $\left|\frac{z-i}{z+i}\right|$ at $z=0$?`, 1, 0, r`$|{-i}|/|i|=1$: the real axis goes to the unit circle.`, 'Möbius maps'),
      nq('application', r`Two rays from 0 meet at 30°. At what angle, in degrees, do their images under $z^2$ meet?`, 60, 0, 'Angles double at a critical point of order 1.', 'Critical points'),
      nq('application', r`What is $e^z$ at $z=\ln2$?`, 2, 0, 'The real axis maps to the positive real axis.', 'Exponential map'),
      mc('concept', r`Why is a holomorphic $f$ with $f'(z_0)\ne0$ conformal at $z_0$?`, [
        [r`Near $z_0$ it acts like multiplication by $f'(z_0)$, a rotation and a scaling`, 'Correct.'],
        ['Because it is continuous', 'Continuity does not preserve angles.'],
        ['Because it is one-to-one everywhere', 'Not required, and not always true.'],
        ['Because |f′| = 1', 'Any non-zero derivative works.'],
      ], 'Linearisation by a complex number.', 'Conformality'),
      mc('transfer', 'A cartographer needs a map that preserves the shapes of small regions (angles), like Mercator’s. Which kind of complex function provides one?', [
        ['A holomorphic function with non-zero derivative', 'Correct: it is conformal.'],
        ['Complex conjugation', 'It reverses orientation.'],
        ['Any continuous function', 'Angles are not preserved in general.'],
        ['A constant function', 'It collapses everything.'],
      ], 'Holomorphic maps are conformal.', 'Conformal maps'),
      mc('interpretation', r`Under $z\mapsto\frac1z$, a small circle around $0$ becomes what?`, [
        ['A large circle around 0, with inside and outside swapped', 'Correct.'],
        ['A small circle', 'Its radius inverts.'],
        ['A line', 'Only circles through 0 become lines.'],
        ['A point', 'No.'],
      ], 'Inversion swaps near and far.', 'Inversion'),
    ],
  },
  {
    id: 'ca-u2-2-1',
    title: 'Complex Differentiability',
    core: r`$f$ is **complex differentiable** at $z_0$ if
$$f'(z_0)=\lim_{h\to0}\frac{f(z_0+h)-f(z_0)}h$$
exists, where $h\to0$ through complex numbers from **every direction**. A function complex differentiable on an open set is **holomorphic** (or analytic) there.

The usual rules hold: sums, products, quotients and the chain rule, and $(z^n)'=nz^{n-1}$, $(e^z)'=e^z$, $(\operatorname{Log}z)'=\frac1z$ off the branch cut. So polynomials are holomorphic on $\mathbb C$ and rational functions away from their poles.

Because $h$ may approach from any direction, the condition is much stronger than real differentiability. For $f(z)=\bar z$:
$$\frac{\overline{z_0+h}-\bar z_0}{h}=\frac{\bar h}h=e^{-2i\varphi}\quad(h=|h|e^{i\varphi}),$$
which is $1$ along the real axis and $-1$ along the imaginary axis. So $\bar z$ is nowhere complex differentiable, though as a map of $\mathbb R^2$ it is linear. Similarly $\operatorname{Re}z$ and $|z|$ are nowhere holomorphic, and $|z|^2$ is complex differentiable only at $0$.

Holomorphic functions turn out to be infinitely differentiable and equal to their Taylor series (unit 4), which no real-variable condition like this guarantees.`,
    terms: [
      ['Complex derivative', 'The limit of difference quotients as h → 0 in ℂ.'],
      ['Holomorphic', 'Complex differentiable on an open set.'],
      ['Entire function', 'Holomorphic on all of ℂ.'],
      ['Direction dependence', 'Different limits along different directions rule out a derivative.'],
    ],
    math: [
      [r`f'(z_0)=\lim_{h\to0,\ h\in\mathbb C}\frac{f(z_0+h)-f(z_0)}h`, 'Complex derivative.'],
      [r`\frac{\bar h}h=e^{-2i\varphi}`, r`The quotient for $\bar z$ depends on the direction.`],
    ],
    example: {
      title: 'Derivative of z³',
      q: r`Compute $f'(1+i)$ for $f(z)=z^3$.`,
      a: r`$f'(z)=3z^2$ and $(1+i)^2=2i$, so $f'(1+i)=6i$.`,
    },
    pitfall: [r`“Smooth as a map of $\mathbb R^2$ means holomorphic.”`, r`$\bar z$ is linear as a real map but has direction-dependent quotients, so it is not holomorphic anywhere.`],
    extension: ['Potential flow', 'In two-dimensional fluid flow without vortices or sources, the velocity field is the conjugate of the derivative of a holomorphic “complex potential”; engineers design flows by choosing holomorphic functions.'],
    checks: [
      { p: r`What is $\operatorname{Im}f'(1+i)$ for $f(z)=z^3$?`, hint: r`$3(1+i)^2$.`, num: 6, tol: 0, why: r`$3\cdot2i=6i$.` },
      { p: r`For $f(z)=\bar z$ at $0$, what is the difference quotient along the imaginary axis?`, hint: r`$h=it$.`, num: -1, tol: 0, why: r`$\bar h/h=-it/it=-1$.` },
    ],
    qs: [
      nq('application', r`What is the derivative of $z^2$ at $z=3$?`, 6, 0, r`$2z$.`, 'Derivatives'),
      nq('application', r`What is $|f'(i)|$ for $f(z)=\frac1z$?`, 1, 0, r`$f'=-1/z^2=1$ at $i$.`, 'Derivatives'),
      nq('application', r`What is the derivative of $e^{2z}$ at $0$?`, 2, 0, 'Chain rule.', 'Chain rule'),
      mc('concept', 'What makes complex differentiability stronger than real differentiability of the map (x, y) ↦ (u, v)?', [
        ['The limit must be the same complex number from every direction, so the derivative must act as a rotation and scaling', 'Correct.'],
        ['It needs second derivatives', 'Only the first derivative is involved.'],
        ['It is not stronger', 'z̄ shows it is.'],
        ['It only uses the real direction', 'Every direction counts.'],
      ], 'Directional agreement.', 'Complex derivative'),
      mc('transfer', r`A student computes difference quotients of $f(z)=|z|^2$ at $z_0=1$ along the real and imaginary directions and gets 2 and 0. What follows?`, [
        [r`$|z|^2$ is not complex differentiable at 1`, 'Correct: the directions disagree.'],
        ['f′(1) = 1, the average', 'No averaging.'],
        ['f′(1) = 2', 'Every direction must give 2.'],
        ['A computing error', 'The disagreement is real.'],
      ], 'Disagreeing directions rule out a derivative.', 'Direction dependence'),
      mc('interpretation', 'Which functions are entire (holomorphic on all of ℂ)?', [
        [r`Polynomials, $e^z$, $\sin z$ and $\cos z$`, 'Correct.'],
        [r`$\frac1z$`, 'It is undefined at 0.'],
        [r`$\operatorname{Log}z$`, 'It has a branch cut.'],
        [r`$\bar z$`, 'Nowhere holomorphic.'],
      ], 'Entire functions.', 'Entire functions'),
    ],
  },
  {
    id: 'ca-u2-2-2',
    title: 'Cauchy–Riemann Equations',
    core: r`Write $f=u+iv$ with $u,v$ real functions of $x,y$. If $f'(z_0)$ exists, computing it along the real direction gives $u_x+iv_x$, and along the imaginary direction gives $v_y-iu_y$. Equating them gives the **Cauchy–Riemann equations**
$$u_x=v_y,\qquad u_y=-v_x,$$
and $f'=u_x+iv_x$.

**Converse.** If $u,v$ have continuous partial derivatives near $z_0$ satisfying the Cauchy–Riemann equations, then $f$ is complex differentiable at $z_0$.

Examples:
- $z^2=(x^2-y^2)+i\,2xy$: $u_x=2x=v_y$ and $u_y=-2y=-v_x$ everywhere;
- $e^z=e^x\cos y+ie^x\sin y$: both equations hold everywhere;
- $\bar z=x-iy$: $u_x=1\ne v_y=-1$, so nowhere;
- $x^2+iy^2$: $u_x=2x$, $v_y=2y$, so the equations hold only on the line $y=x$, which is not an open set: the function is differentiable there but holomorphic nowhere.

**Geometric meaning.** The Jacobian matrix is $\begin{pmatrix}u_x&-v_x\\v_x&u_x\end{pmatrix}$, a rotation times a scaling, and its determinant $|f'|^2$ is the local area scale factor.`,
    terms: [
      ['Cauchy–Riemann equations', r`$u_x=v_y$, $u_y=-v_x$.`],
      ['Real and imaginary parts', r`$f=u+iv$.`],
      ['Jacobian of a holomorphic map', 'A rotation–scaling matrix with determinant |f′|².'],
    ],
    math: [
      [r`u_x=v_y,\qquad u_y=-v_x`, 'The Cauchy–Riemann equations.'],
      [r`f'=u_x+iv_x=v_y-iu_y`, 'The derivative from partial derivatives.'],
    ],
    example: {
      title: 'Testing x² + iy²',
      q: r`Where is $f=x^2+iy^2$ complex differentiable?`,
      a: r`$u_x=2x$, $v_y=2y$, $u_y=0=-v_x$. The equations hold exactly when $x=y$, so $f$ is differentiable only on that line and holomorphic nowhere.`,
    },
    pitfall: [r`“The Cauchy–Riemann equations at a point guarantee differentiability.”`, r`The converse also needs continuous partial derivatives; without them there are counterexamples.`],
    extension: ['Grid generation', 'Engineers mesh regions round wings and in channels with grids whose lines meet at right angles. The Cauchy–Riemann equations are what makes the images of coordinate lines under holomorphic maps orthogonal.'],
    checks: [
      { p: r`For $z^2$, what is $u_x$ at $(x,y)=(1,2)$?`, hint: r`$u=x^2-y^2$.`, num: 2, tol: 0, why: r`$u_x=2x=2$, which equals $v_y=2x$.` },
      { p: r`$u=x$ has harmonic conjugate $v$ with $v(0,0)=0$. What is $v(0,3)$?`, hint: r`$v_y=u_x=1$, $v_x=-u_y=0$.`, num: 3, tol: 0, why: r`$v=y$, so $f=z$.` },
    ],
    qs: [
      nq('application', r`$f=x^2+iy^2$ satisfies the Cauchy–Riemann equations at a point with $x=2$. What is $y$?`, 2, 0, r`They hold only on $y=x$.`, 'Testing the equations'),
      nq('application', r`For $f=e^z$, what is $u_x$ at the origin?`, 1, 0, r`$u=e^x\cos y$; $u_x=1$ at 0.`, 'Partial derivatives'),
      nq('application', r`At how many points of $\mathbb C$ is $|z|^2$ complex differentiable?`, 1, 0, r`$u=x^2+y^2$, $v=0$: $2x=0$ and $2y=0$ only at the origin.`, 'Testing the equations'),
      mc('concept', 'Where do the Cauchy–Riemann equations come from?', [
        ['Requiring the derivative along the real direction to equal the derivative along the imaginary direction', 'Correct.'],
        ['From Laplace’s equation', 'Laplace’s equation is a consequence.'],
        ['From the product rule', 'No.'],
        ['From polar form', 'They can be written in polar form, but come from directional agreement.'],
      ], 'Two directions, one derivative.', 'Derivation'),
      mc('transfer', r`A flow is modelled by $f=u+iv$ with $u=x^2-y^2$ and $v=2xy+c$. Which $c$ keeps $f$ holomorphic?`, [
        ['Any real constant c', 'Correct: constants do not affect the partial derivatives.'],
        ['Only c = 0', 'Any constant works.'],
        ['No c works', r`$x^2-y^2+2ixy=z^2$ is holomorphic.`],
        ['c must be imaginary', 'v is real.'],
      ], 'Harmonic conjugates are unique up to a constant.', 'Harmonic conjugates'),
      mc('interpretation', 'A function satisfies the Cauchy–Riemann equations only along a line. What follows?', [
        ['It is holomorphic nowhere, since no open set lies inside a line', 'Correct.'],
        ['It is holomorphic on the line', 'Holomorphic needs an open set.'],
        ['It is entire', 'No.'],
        ['It is constant', 'Not necessarily.'],
      ], 'Holomorphic needs an open set.', 'Holomorphic functions'),
    ],
  },
  {
    id: 'ca-u2-2-3',
    title: 'Harmonic Functions',
    core: r`A real function $u(x,y)$ with continuous second partials is **harmonic** if
$$\Delta u=u_{xx}+u_{yy}=0.$$
The real and imaginary parts of a holomorphic function are harmonic: from the Cauchy–Riemann equations, $u_{xx}=v_{yx}=v_{xy}=-u_{yy}$. Conversely, on a simply connected domain every harmonic $u$ is the real part of a holomorphic $f=u+iv$; $v$ is a **harmonic conjugate**, unique up to a constant, found by integrating $v_y=u_x$, $v_x=-u_y$.

Examples: $x^2-y^2$ (conjugate $2xy$), $e^x\cos y$ (conjugate $e^x\sin y$), $x^3-3xy^2$ (conjugate $3x^2y-y^3$), and $\ln\sqrt{x^2+y^2}$ on the punctured plane, which has **no** single-valued conjugate there (it would be $\arg z$).

**Properties:**
- **Mean value property**: $u(z_0)$ equals the average of $u$ over any circle centred at $z_0$ inside the domain;
- **Maximum principle**: a non-constant harmonic function has no interior maximum or minimum;
- the **Dirichlet problem** on a disc (prescribed boundary values) has a unique solution, given by Poisson’s formula.

Harmonic functions describe steady temperatures, electrostatic potentials and potential flow. In an annulus $1<r<R$ with temperatures $0$ and $T$ on the circles, the steady temperature is $T\frac{\ln r}{\ln R}$.`,
    terms: [
      ['Laplace’s equation', r`$u_{xx}+u_{yy}=0$.`],
      ['Harmonic conjugate', r`$v$ with $u+iv$ holomorphic.`],
      ['Mean value property', 'The value at the centre equals the average over a circle.'],
      ['Maximum principle', 'Extremes occur on the boundary.'],
    ],
    math: [
      [r`\Delta u=u_{xx}+u_{yy}=0`, 'Harmonic.'],
      [r`u(z_0)=\frac1{2\pi}\int_0^{2\pi}u(z_0+re^{it})\,dt`, 'Mean value property.'],
    ],
    example: {
      title: 'A harmonic conjugate',
      q: r`Find a harmonic conjugate of $u=x^3-3xy^2$.`,
      a: r`$v_y=u_x=3x^2-3y^2$ gives $v=3x^2y-y^3+g(x)$; then $v_x=6xy+g'(x)=-u_y=6xy$, so $g$ is constant. $u+iv=z^3$.`,
    },
    pitfall: [r`“Every harmonic function on a domain has a harmonic conjugate there.”`, r`$\ln|z|$ on $\mathbb C\setminus\{0\}$ does not: its conjugate would be $\arg z$, which is not single-valued.`],
    extension: ['Steady heat', 'The temperature in a metal plate whose edges are held at fixed temperatures settles to a harmonic function; the maximum principle says the hottest point is on the edge.'],
    checks: [
      { p: r`What is $\Delta(x^2-y^2)$?`, hint: r`$2+(-2)$.`, num: 0, tol: 0, why: 'Harmonic.' },
      { p: r`What is $u=x^3-3xy^2$ at $(1,1)$?`, hint: 'Substitute.', num: -2, tol: 0, why: r`$1-3=-2$.` },
    ],
    qs: [
      nq('application', r`What is the average of $u=x^2-y^2+3$ over the unit circle?`, 3, 0, r`Mean value property: $u(0)=3$.`, 'Mean value property'),
      nq('application', r`The harmonic conjugate of $x^2-y^2$ vanishing at 0 is $2xy$. What is it at $(1,2)$?`, 4, 0, r`$2\cdot1\cdot2$.`, 'Harmonic conjugate'),
      nq('application', r`For which $a$ is $ax^2+y^2$ harmonic?`, -1, 0, r`$2a+2=0$.`, 'Laplace’s equation'),
      mc('concept', 'Why are the real parts of holomorphic functions harmonic?', [
        ['Differentiating the Cauchy–Riemann equations gives u_xx = v_yx = v_xy = −u_yy', 'Correct.'],
        ['Because they are bounded', 'Not required.'],
        ['Because they are polynomials', 'Not all are.'],
        ['They are not always harmonic', 'They are.'],
      ], 'From Cauchy–Riemann.', 'Harmonic functions'),
      mc('transfer', 'A square metal plate has edges held at 20 °C, 20 °C, 20 °C and 80 °C. Where is the hottest point once the temperature is steady?', [
        ['On the 80 °C edge, not inside', 'Correct: the maximum principle.'],
        ['At the centre', 'The interior cannot be a maximum.'],
        ['Anywhere inside', 'No interior maximum.'],
        ['The plate is uniform', 'It is not uniform.'],
      ], 'Maximum principle.', 'Maximum principle'),
      mc('interpretation', 'In an annulus 1 < r < 4 the inner circle is held at 0 °C and the outer at 100 °C. Where is the steady temperature 50 °C?', [
        ['On the circle r = 2, where ln r is half of ln 4', 'Correct.'],
        ['On r = 2.5, halfway across', 'Temperature varies with ln r, not r.'],
        ['On r = 3', 'No.'],
        ['Nowhere', 'The temperature is continuous.'],
      ], 'Radial harmonic functions are a + b ln r.', 'Radial solutions'),
    ],
  },
];
