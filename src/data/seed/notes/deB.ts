import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Equations Units 2 and 3: higher-order linear equations and linear systems. */
export const deB: NoteSpec[] = [
  {
    id: 'de-u2-2-1',
    title: 'Second-Order Linear Equations',
    core: r`A second-order linear equation has the form
$$y''+p(t)\,y'+q(t)\,y=g(t).$$
It is **homogeneous** when $g=0$.

Three facts organise everything:
- **Superposition.** If $y_1$ and $y_2$ solve the homogeneous equation, so does every combination $c_1y_1+c_2y_2$.
- **Existence and uniqueness.** If $p$, $q$ and $g$ are continuous on an interval containing $t_0$, there is exactly one solution with given $y(t_0)$ and $y'(t_0)$, and it lives on the whole interval.
- **Structure.** If $y_1$, $y_2$ are independent homogeneous solutions and $y_p$ is any particular solution, every solution is $y=c_1y_1+c_2y_2+y_p$.

Independence is tested with the **Wronskian**
$$W(y_1,y_2)=y_1y_2'-y_1'y_2.$$
For two solutions of the same equation, $W$ is either zero everywhere (dependent) or never zero (independent).`,
    terms: [
      ['Homogeneous equation', r`$y''+py'+qy=0$: no forcing term.`],
      ['Superposition', 'Sums and constant multiples of homogeneous solutions are solutions.'],
      ['Wronskian', r`$W=y_1y_2'-y_1'y_2$; nonzero means the two solutions are independent.`],
      ['Fundamental set', 'Two independent solutions of a second-order homogeneous equation.'],
    ],
    math: [
      [r`y=c_1y_1+c_2y_2+y_p`, 'General solution: homogeneous part plus one particular solution.'],
      [r`W(y_1,y_2)=\det\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}`, 'The Wronskian.'],
    ],
    example: {
      title: 'Fitting two initial conditions',
      q: r`$y_1=e^t$ and $y_2=e^{2t}$ solve $y''-3y'+2y=0$. Find the solution with $y(0)=1$, $y'(0)=0$.`,
      a: r`$y=c_1e^t+c_2e^{2t}$ gives $c_1+c_2=1$ and $c_1+2c_2=0$. So $c_2=-1$, $c_1=2$ and $y=2e^t-e^{2t}$. Then $y(1)=2e-e^2\approx-1.953$.`,
    },
    pitfall: [r`Any two solutions form a general solution.`, r`They must be independent. $e^t$ and $3e^t$ both solve $y''-3y'+2y=0$, but their Wronskian is $0$ and they cannot fit $y(0)=1$, $y'(0)=0$.`],
    extension: ['Abel’s formula', r`For $y''+py'+qy=0$ the Wronskian satisfies $W'=-pW$, so $W(t)=W(t_0)\,e^{-\int_{t_0}^t p}$. This is why it is either never zero or always zero.`],
    checks: [
      { p: r`Compute $W(e^t,e^{2t})$ at $t=0$.`, hint: r`$y_1y_2'-y_1'y_2$.`, num: 1, tol: 0, why: r`$W=e^t\cdot2e^{2t}-e^t\cdot e^{2t}=e^{3t}$, which is $1$ at $t=0$.` },
      { p: 'How many arbitrary constants does the general solution of a second-order equation have?', hint: 'One per order.', num: 2, tol: 0, why: r`Two, fixed by $y(t_0)$ and $y'(t_0)$.` },
    ],
    qs: [
      nq('application', r`Compute the Wronskian of $\cos 2t$ and $\sin 2t$.`, 2, 0, r`$\cos2t\cdot2\cos2t-(-2\sin2t)\sin2t=2$.`, 'Wronskian'),
      nq('application', r`$y_1=t$ and $y_2=t^2$ solve $t^2y''-2ty'+2y=0$ for $t>0$. Find $y(2)$ for the solution with $y(1)=3$, $y'(1)=4$.`, 8, 0.001, r`$c_1+c_2=3$, $c_1+2c_2=4$, so $c_1=2$, $c_2=1$ and $y=2t+t^2$; $y(2)=8$.`, 'Initial conditions'),
      nq('application', r`For the solution $y=2e^t-e^{2t}$ of the example, find $y(1)$.`, -1.9525, 0.001, r`$2e-e^2\approx5.4366-7.3891=-1.9525$.`, 'General solution'),
      mc('concept', r`$y_1$ solves $y''+y=t$ and $y_2$ solves $y''+y=t$. Which is guaranteed to solve the homogeneous equation $y''+y=0$?`, [
        [r`$y_1-y_2$`, 'Correct: the forcing cancels in the difference.'],
        [r`$y_1+y_2$`, r`That solves $y''+y=2t$.`],
        [r`$2y_1$`, r`That solves $y''+y=2t$.`],
        [r`$y_1y_2$`, 'Products are not preserved by linear equations.'],
      ], 'Two particular solutions differ by a homogeneous solution.', 'Superposition'),
      mc('transfer', r`A circuit obeys $Lq''+Rq'+q/C=E_1(t)+E_2(t)$. You know the response $q_1$ to $E_1$ alone and $q_2$ to $E_2$ alone (both starting at rest). What is the response to both sources?`, [
        [r`$q_1+q_2$`, 'Correct: linearity lets responses to separate inputs add.'],
        [r`$q_1q_2$`, 'Linear systems add responses; they do not multiply them.'],
        [r`$\max(q_1,q_2)$`, 'Both sources act together.'],
        ['It cannot be found without solving again', 'Superposition is exactly the shortcut.'],
      ], 'Superposition of inputs: the reason engineers love linear circuits.', 'Superposition of inputs'),
      mc('interpretation', r`For $y''+\dfrac{1}{t-3}\,y=0$ with $y(1)=0$, $y'(1)=1$, on which interval does the theorem guarantee a unique solution?`, [
        [r`$(-\infty,3)$`, r`Correct: the largest interval containing $t=1$ on which the coefficient is continuous.`],
        [r`$(-\infty,\infty)$`, r`The coefficient is undefined at $t=3$.`],
        [r`$(1,3)$`, 'The interval may extend to the left of the start.'],
        [r`$(3,\infty)$`, r`It must contain $t_0=1$.`],
      ], 'Read the interval from where the coefficients are continuous.', 'Existence and uniqueness', 3),
    ],
  },
  {
    id: 'de-u2-2-2',
    title: 'Homogeneous Equations with Constant Coefficients',
    core: r`For $ay''+by'+cy=0$ with constants $a,b,c$, try $y=e^{rt}$. Substituting gives the **characteristic equation**
$$ar^2+br+c=0.$$
Its roots decide the solutions:
- **Two real roots** $r_1\ne r_2$: $y=c_1e^{r_1t}+c_2e^{r_2t}$.
- **A repeated root** $r$: $y=(c_1+c_2t)e^{rt}$. The extra factor $t$ supplies the second solution.
- **Complex roots** $\alpha\pm i\beta$: $y=e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)$, by Euler’s formula $e^{i\beta t}=\cos\beta t+i\sin\beta t$.

The real part $\alpha$ controls growth or decay; the imaginary part $\beta$ controls oscillation. If every root has negative real part, every solution decays to $0$. The same method works for any order: an $n$th-order equation has an $n$th-degree characteristic polynomial.`,
    terms: [
      ['Characteristic equation', r`$ar^2+br+c=0$, found by substituting $e^{rt}$.`],
      ['Repeated root', r`A double root $r$; the solutions are $e^{rt}$ and $te^{rt}$.`],
      ['Euler’s formula', r`$e^{i\theta}=\cos\theta+i\sin\theta$.`],
    ],
    math: [[r`r=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, 'The sign of the discriminant picks the case.']],
    example: {
      title: 'A decaying oscillation',
      q: r`Solve $y''+2y'+5y=0$, $y(0)=1$, $y'(0)=1$.`,
      a: r`$r^2+2r+5=0$ gives $r=-1\pm2i$, so $y=e^{-t}(c_1\cos2t+c_2\sin2t)$. Then $c_1=1$ and $y'(0)=-c_1+2c_2=1$ gives $c_2=1$. So $y=e^{-t}(\cos2t+\sin2t)$, and $y(\pi/4)=e^{-\pi/4}\approx0.456$.`,
    },
    pitfall: [r`For complex roots the solution is $e^{(\alpha+i\beta)t}$, which is complex.`, r`Real and imaginary parts of a complex solution are both real solutions. That is where $e^{\alpha t}\cos\beta t$ and $e^{\alpha t}\sin\beta t$ come from.`],
    extension: ['Operators and polynomials', r`Writing $D=\tfrac{d}{dt}$, the equation becomes $p(D)y=0$ with $p(r)=ar^2+br+c$. Factoring $p$ factors the operator, which is why the roots of a polynomial decide the solutions of a differential equation.`],
    checks: [
      { p: r`What is the larger root of the characteristic equation of $y''-5y'+6y=0$?`, hint: r`$r^2-5r+6=0$.`, num: 3, tol: 0, why: r`$(r-2)(r-3)=0$.` },
      { p: r`What is the repeated root for $y''+4y'+4y=0$?`, hint: r`$(r+2)^2$.`, num: -2, tol: 0, why: r`$r^2+4r+4=(r+2)^2$.` },
    ],
    qs: [
      nq('application', r`Solve $y''-y'-6y=0$, $y(0)=0$, $y'(0)=5$, and give $y(1)$.`, 19.950, 0.01, r`Roots $3$ and $-2$; $c_1+c_2=0$, $3c_1-2c_2=5$ give $y=e^{3t}-e^{-2t}$; $y(1)\approx20.086-0.135=19.950$.`, 'Distinct real roots'),
      nq('application', r`Solve $y''+4y'+4y=0$, $y(0)=1$, $y'(0)=0$, and give $y(1)$.`, 0.4060, 0.001, r`$y=(1+2t)e^{-2t}$, so $y(1)=3e^{-2}\approx0.4060$.`, 'Repeated roots'),
      nq('application', r`What is the period of the solutions of $y''+9y=0$?`, 2.0944, 0.001, r`$r=\pm3i$, so solutions are $\cos3t$, $\sin3t$ with period $2\pi/3\approx2.094$.`, 'Pure oscillation'),
      mc('concept', r`The characteristic roots are $-1\pm2i$. What do the solutions look like?`, [
        ['Oscillations whose amplitude decays like e^(−t)', 'Correct: real part −1, frequency 2.'],
        ['Pure exponential decay with no oscillation', 'The imaginary part gives oscillation.'],
        ['Oscillations that grow', 'The real part is negative.'],
        ['Constant solutions', 'Neither root is zero.'],
      ], 'Real part: growth or decay. Imaginary part: oscillation.', 'Complex roots'),
      mc('transfer', r`Which is the general solution of the third-order equation $y'''-y'=0$?`, [
        [r`$c_1+c_2e^t+c_3e^{-t}$`, r`Correct: $r^3-r=r(r-1)(r+1)$.`],
        [r`$c_1e^t+c_2e^{-t}$`, 'A third-order equation needs three constants.'],
        [r`$c_1+c_2t+c_3t^2$`, r`That solves $y'''=0$.`],
        [r`$c_1\cos t+c_2\sin t+c_3$`, 'The roots are real.'],
      ], 'The method extends to any order.', 'Higher order'),
      mc('interpretation', r`In $y''+by'+y=0$ the damping $b$ is raised from $0$ to $3$. When do the oscillations stop?`, [
        [r`At $b=2$, when the roots become real`, r`Correct: the discriminant $b^2-4$ changes sign.`],
        [r`As soon as $b>0$`, 'Small damping only shrinks the oscillation.'],
        [r`At $b=1$`, r`$b^2-4<0$ still.`],
        ['Never: second-order equations always oscillate', r`For $b\ge2$ the roots are real.`],
      ], 'Critical damping separates oscillating from non-oscillating behaviour.', 'Damping threshold'),
    ],
  },
  {
    id: 'de-u2-2-3',
    title: 'Undetermined Coefficients',
    core: r`For $ay''+by'+cy=g(t)$ with constant coefficients and a forcing $g$ made of polynomials, exponentials, sines and cosines, **guess** a particular solution of the same shape with unknown coefficients:
- $g=$ polynomial of degree $n$: guess a polynomial of degree $n$.
- $g=e^{kt}$: guess $Ae^{kt}$.
- $g=\cos\omega t$ or $\sin\omega t$: guess $A\cos\omega t+B\sin\omega t$.
- Products: guess products, such as $e^{kt}(A\cos\omega t+B\sin\omega t)$.

**Resonance rule.** If the guess already solves the homogeneous equation, multiply it by $t$ (by $t^2$ for a double root).

The **exponential response formula** is a shortcut. With $p(r)=ar^2+br+c$,
$$y_p=\frac{e^{kt}}{p(k)}\ \text{ if } p(k)\ne0,\qquad y_p=\frac{t\,e^{kt}}{p'(k)}\ \text{ if } p(k)=0,\ p'(k)\ne0.$$
Finally add the homogeneous solution and fit the initial conditions to the **whole** solution.`,
    terms: [
      ['Particular solution', 'Any one solution of the forced equation.'],
      ['Exponential response formula', r`$y_p=e^{kt}/p(k)$ for forcing $e^{kt}$.`],
      ['Resonance rule', r`Multiply the guess by $t$ when it duplicates a homogeneous solution.`],
    ],
    math: [[r`p(D)\,e^{kt}=p(k)\,e^{kt}\ \Longrightarrow\ y_p=\frac{e^{kt}}{p(k)}`, 'Why the exponential response formula works.']],
    example: {
      title: 'Forced by an exponential',
      q: r`Find a particular solution of $y''+y=3e^{2t}$.`,
      a: r`$p(r)=r^2+1$ and $p(2)=5$, so $y_p=\tfrac35e^{2t}$. Check: $y_p''+y_p=\tfrac{12}{5}e^{2t}+\tfrac35e^{2t}=3e^{2t}$.`,
    },
    pitfall: [r`Fit the initial conditions to the homogeneous part, then add $y_p$.`, r`The constants must be fitted to $y_h+y_p$, because $y_p$ also has a value and a slope at $t=0$.`],
    extension: ['Complex replacement', r`To handle $\cos\omega t$, solve with $e^{i\omega t}$ instead and take the real part of the answer. One complex division replaces a two-unknown linear system, and the modulus and argument of $1/p(i\omega)$ are the gain and phase lag.`],
    checks: [
      { p: r`Find the constant particular solution of $y''+4y=8$.`, hint: r`Try $y_p=A$.`, num: 2, tol: 0, why: r`$4A=8$.` },
      { p: r`For $y''+y'-2y=e^t$, the resonance case gives $y_p=Ate^t$. Find $A$.`, hint: r`$p'(1)=2\cdot1+1$.`, num: 0.3333, tol: 0.001, why: r`$p(1)=0$ and $p'(1)=3$, so $A=1/3$.` },
    ],
    qs: [
      nq('application', r`$y''+3y'+2y=4e^t$ has $y_p=Ae^t$. Find $A$.`, 0.6667, 0.001, r`$p(1)=1+3+2=6$, so $A=4/6$.`, 'Exponential response'),
      nq('application', r`$y''+4y=\cos t$ has $y_p=A\cos t$. Find $A$.`, 0.3333, 0.001, r`$-A+4A=1$, so $A=1/3$.`, 'Sinusoidal forcing'),
      nq('application', r`Solve $y''+y=2$, $y(0)=0$, $y'(0)=0$. Find $y(\pi)$.`, 4, 0.001, r`$y=2-2\cos t$; $y(\pi)=4$.`, 'Fitting the whole solution'),
      mc('concept', r`What is the right guess for $y_p$ in $y''-4y=e^{2t}$?`, [
        [r`$Ate^{2t}$`, r`Correct: $e^{2t}$ already solves $y''-4y=0$.`],
        [r`$Ae^{2t}$`, r`Substituting gives $0=e^{2t}$.`],
        [r`$At^2e^{2t}$`, r`$2$ is a simple root, so one factor of $t$ suffices.`],
        [r`$A\cosh 2t$`, r`That still contains $e^{2t}$ and fails.`],
      ], 'Multiply by t when the guess duplicates a homogeneous solution.', 'Resonance rule'),
      mc('transfer', r`What is the right form of $y_p$ for $y''+2y'+5y=e^{t}\sin t$?`, [
        [r`$e^{t}(A\cos t+B\sin t)$`, r`Correct: $1\pm i$ are not roots of $r^2+2r+5$.`],
        [r`$Ae^{t}\sin t$`, 'Derivatives bring in a cosine term as well.'],
        [r`$te^{t}(A\cos t+B\sin t)$`, r`The roots are $-1\pm2i$, so there is no resonance.`],
        [r`$Ae^t+B\sin t$`, 'The forcing is a product, so the guess is a product.'],
      ], 'Products of allowed forcings get products of guesses.', 'Guess forms', 3),
      mc('interpretation', r`For $y''+3y'+2y=6$, $y_p=3$. What does it say about every solution?`, [
        [r`Every solution tends to $3$ as $t\to\infty$`, r`Correct: the homogeneous part $c_1e^{-t}+c_2e^{-2t}$ dies out.`],
        [r`Every solution equals $3$`, 'Only the one with matching initial conditions.'],
        ['Solutions oscillate about 3 forever', 'The roots are real and negative.'],
        ['Nothing: particular solutions are arbitrary', 'This one is the steady state.'],
      ], 'With damping, y_p is the long-run (steady-state) response.', 'Steady state'),
    ],
  },
  {
    id: 'de-u2-2-4',
    title: 'Variation of Parameters',
    core: r`Undetermined coefficients works only for special forcings. **Variation of parameters** works for any continuous $g$, once two homogeneous solutions are known.

For $y''+p(t)y'+q(t)y=g(t)$ (leading coefficient $1$), with homogeneous solutions $y_1,y_2$ and Wronskian $W$, look for $y_p=u_1y_1+u_2y_2$. Imposing $u_1'y_1+u_2'y_2=0$ leads to
$$u_1'=-\frac{y_2\,g}{W},\qquad u_2'=\frac{y_1\,g}{W}.$$
Integrate and assemble:
$$y_p=-y_1\int\frac{y_2g}{W}\,dt+y_2\int\frac{y_1g}{W}\,dt.$$

If the integrals run from $t_0$ to $t$, the result is the solution with $y(t_0)=y'(t_0)=0$. Different constants of integration change $y_p$ only by a homogeneous solution.`,
    terms: [
      ['Variation of parameters', r`Replace the constants in $c_1y_1+c_2y_2$ by functions $u_1,u_2$.`],
      ['Standard form', r`Leading coefficient $1$: divide by the coefficient of $y''$ first.`],
    ],
    math: [[r`y_p=-y_1\int\frac{y_2g}{W}\,dt+y_2\int\frac{y_1g}{W}\,dt`, 'The variation-of-parameters formula.']],
    example: {
      title: 'A forcing no guess can handle',
      q: r`Find a particular solution of $y''+y=\sec t$ on $(-\pi/2,\pi/2)$.`,
      a: r`$y_1=\cos t$, $y_2=\sin t$, $W=1$. Then $u_1=-\int\sin t\sec t\,dt=\ln|\cos t|$ and $u_2=\int\cos t\sec t\,dt=t$. So $y_p=\cos t\,\ln(\cos t)+t\sin t$.`,
    },
    pitfall: [r`Apply the formula directly to $t^2y''+ty'-y=g$.`, r`Divide by $t^2$ first. The formula assumes the coefficient of $y''$ is $1$, so the forcing becomes $g/t^2$.`],
    extension: ['Green’s functions', r`Running the integrals from $t_0$ to $t$ gives $y_p(t)=\int_{t_0}^tG(t,s)\,g(s)\,ds$ with $G(t,s)=\frac{y_1(s)y_2(t)-y_1(t)y_2(s)}{W(s)}$. $G$ is the response to a unit kick at time $s$. The same idea returns as convolution in the Laplace unit.`],
    checks: [
      { p: r`Find the Wronskian of $\cos t$ and $\sin t$.`, hint: r`$y_1y_2'-y_1'y_2$.`, num: 1, tol: 0, why: r`$\cos^2t+\sin^2t=1$.` },
      { p: r`For $y''=6t$, use $y_1=1$, $y_2=t$ ($W=1$) to find $y_p$, and give $y_p(2)$.`, hint: r`$y_p=-\int t\cdot6t\,dt+t\int6t\,dt$.`, num: 8, tol: 0.001, why: r`$-2t^3+3t^3=t^3$; $2^3=8$.` },
    ],
    qs: [
      nq('application', r`With $y_p=\cos t\ln(\cos t)+t\sin t$ for $y''+y=\sec t$, compute $y_p(\pi/3)$.`, 0.5603, 0.001, r`$0.5\ln0.5+\tfrac{\pi}{3}\cdot\tfrac{\sqrt3}{2}\approx-0.3466+0.9069=0.5603$.`, 'Variation of parameters'),
      nq('application', r`Find the Wronskian of $e^t$ and $te^t$ at $t=1$.`, 7.389, 0.01, r`$W=e^t(e^t+te^t)-e^t\cdot te^t=e^{2t}$; $e^2\approx7.389$.`, 'Wronskian'),
      nq('application', r`For $y''+4y=8$, variation of parameters with both integrals from $0$ gives the solution with $y(0)=y'(0)=0$. Find $y(\pi/2)$.`, 4, 0.001, r`The solution is $y=2-2\cos2t$, so $y(\pi/2)=2-2(-1)=4$.`, 'Zero initial conditions'),
      mc('concept', r`Which forcing needs variation of parameters rather than undetermined coefficients for $y''+y=g$?`, [
        [r`$g=\tan t$`, 'Correct: its derivatives never close into a finite family.'],
        [r`$g=t^3$`, 'A cubic guess works.'],
        [r`$g=e^{-t}\cos t$`, 'A product guess works.'],
        [r`$g=\sin t$`, r`Guess $t(A\cos t+B\sin t)$.`],
      ], 'Undetermined coefficients needs a forcing whose derivatives repeat in form.', 'Choosing a method'),
      mc('transfer', r`You want $y_p$ for $t^2y''-2ty'+2y=t^3$ ($t>0$), knowing $y_1=t$ and $y_2=t^2$. What is the first step?`, [
        [r`Divide by $t^2$, so $g=t$`, 'Correct: the formula needs leading coefficient 1.'],
        [r`Use $g=t^3$ directly`, 'That gives a wrong answer by a factor t².'],
        ['Guess At³', r`It happens to work here, but the question asks about the formula.`],
        ['Compute a Laplace transform', 'Variable coefficients make that hard.'],
      ], 'Standard form first.', 'Standard form'),
      mc('interpretation', r`Your answer for $y''+y=\sec t$ is $\cos t\ln(\cos t)+t\sin t+5\cos t$; the book has no $5\cos t$. Who is right?`, [
        ['Both: they differ by a homogeneous solution', r`Correct: $5\cos t$ solves $y''+y=0$.`],
        ['Only the book', 'A particular solution is not unique.'],
        ['Only yours', 'The extra term is optional.'],
        ['Neither', r`Both satisfy the equation.`],
      ], 'Particular solutions are unique only up to homogeneous solutions.', 'Non-uniqueness of y_p'),
    ],
  },
  {
    id: 'de-u2-2-5',
    title: 'Mechanical and Electrical Oscillations',
    core: r`A mass $m$ on a spring of stiffness $k$ with damping $c$ and applied force $F(t)$ obeys
$$my''+cy'+ky=F(t).$$
An RLC circuit has the same form, $Lq''+Rq'+\tfrac1Cq=E(t)$: inductance acts as mass, resistance as damping, $1/C$ as stiffness.

**Free motion** ($F=0$). The natural frequency is $\omega_0=\sqrt{k/m}$. Damping decides the type:
- **underdamped** $c^2<4mk$: decaying oscillation;
- **critically damped** $c^2=4mk$: fastest return without oscillating;
- **overdamped** $c^2>4mk$: slow return without oscillating.

**Forced motion** $F=F_0\cos\omega t$:
- Without damping, the response at $\omega\ne\omega_0$ is $\dfrac{F_0}{m(\omega_0^2-\omega^2)}\cos\omega t$. At $\omega=\omega_0$ it is **resonance**: the amplitude grows like $t$.
- With damping, the steady state has amplitude
$$A(\omega)=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}},$$
which peaks near $\omega_0$ when damping is light.`,
    terms: [
      ['Natural frequency', r`$\omega_0=\sqrt{k/m}$ (or $1/\sqrt{LC}$ in a circuit).`],
      ['Critical damping', r`$c=2\sqrt{mk}$ (or $R=2\sqrt{L/C}$).`],
      ['Resonance', 'Large response when forcing matches the natural frequency.'],
      ['Steady state', 'The part of the response that remains after the transient decays.'],
    ],
    math: [
      [r`my''+cy'+ky=F(t)`, 'Spring–mass–damper.'],
      [r`A(\omega)=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}`, 'Steady-state amplitude (gain times $F_0$).'],
    ],
    example: {
      title: 'Designing a shock absorber',
      q: r`A 2 kg mass hangs on a spring with $k=50$ N/m. What damping gives critical damping, and what is the natural frequency?`,
      a: r`$\omega_0=\sqrt{50/2}=5$ rad/s. Critical damping needs $c=2\sqrt{mk}=2\sqrt{100}=20$ N·s/m. Car suspensions are tuned a little below critical, so the car settles quickly with at most a small overshoot.`,
    },
    pitfall: ['Damping makes resonance impossible.', r`Damping keeps the amplitude finite, but light damping still gives a tall peak near $\omega_0$. Only heavy damping ($c^2\ge2mk$) removes the peak.`],
    extension: ['Neurons resonate too', r`Some neurons have membrane currents that act like an inductor. Their voltage responds most strongly to inputs at a preferred frequency, often a few hertz, so they behave as band-pass filters. The same amplitude formula describes them.`],
    checks: [
      { p: r`Natural frequency (rad/s) of $m=2$ kg, $k=50$ N/m?`, hint: r`$\sqrt{k/m}$.`, num: 5, tol: 0, why: r`$\sqrt{25}=5$.` },
      { p: r`Critical damping $c$ for $m=2$, $k=50$?`, hint: r`$2\sqrt{mk}$.`, num: 20, tol: 0, why: r`$2\sqrt{100}=20$.` },
    ],
    qs: [
      nq('application', r`Period (s) of free undamped oscillation for $m=0.5$ kg, $k=8$ N/m?`, 1.5708, 0.001, r`$\omega_0=4$, so the period is $2\pi/4\approx1.571$ s.`, 'Natural frequency'),
      nq('application', r`Steady-state amplitude for $y''+2y'+5y=\cos t$?`, 0.2236, 0.001, r`$1/\sqrt{(5-1)^2+2^2}=1/\sqrt{20}\approx0.2236$.`, 'Forced amplitude'),
      nq('application', r`An RLC circuit has $L=1$ H and $C=0.25$ F. Which resistance (Ω) gives critical damping?`, 4, 0.001, r`$R=2\sqrt{L/C}=2\sqrt4=4$ Ω.`, 'RLC circuits'),
      mc('concept', 'An overdamped door closer and a critically damped one start from the same open position. Which closes the door faster without slamming past the frame?', [
        ['The critically damped one', 'Correct: critical damping is the fastest non-oscillating return.'],
        ['The overdamped one', 'Extra damping slows the return.'],
        ['They are identical', 'The decay rates differ.'],
        ['Neither returns', 'Both tend to equilibrium.'],
      ], 'Critical damping is the fastest return without overshoot.', 'Damping types'),
      mc('transfer', 'A radio is tuned by changing a capacitor so that one station comes through loudly. Which idea explains this?', [
        ['Resonance: the circuit’s natural frequency 1/√(LC) is set to the station’s frequency', 'Correct: that station has the largest gain.'],
        ['Critical damping of the antenna', 'Damping does not select frequencies.'],
        ['Beats between stations', 'Beats are a different effect.'],
        ['The capacitor stores the broadcast', 'It shapes the frequency response.'],
      ], 'A tuned circuit amplifies forcing near its natural frequency.', 'Electrical resonance'),
      mc('interpretation', r`For $y''+4y=\cos2t$ the solution is $y=\tfrac t4\sin2t$ (starting at rest). What does it predict?`, [
        ['Oscillations whose amplitude grows without bound', 'Correct: pure resonance.'],
        ['Oscillations of constant amplitude 1/4', 'The factor t makes the amplitude grow.'],
        ['Decay to zero', 'There is no damping.'],
        ['No motion', 'The forcing drives the system.'],
      ], 'Undamped resonance grows linearly; real systems break or damping takes over.', 'Pure resonance'),
    ],
  },
  {
    id: 'de-u3-3-1',
    title: 'Systems as Matrix Equations',
    core: r`Several unknown functions changing together form a **system**. A first-order linear system with constant coefficients is
$$\mathbf x'=A\mathbf x,\qquad \mathbf x(t)=\begin{pmatrix}x_1(t)\\ \vdots\\ x_n(t)\end{pmatrix}.$$

Any higher-order equation becomes a system. For $y''+py'+qy=0$ set $x_1=y$, $x_2=y'$:
$$\begin{pmatrix}x_1\\x_2\end{pmatrix}'=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}.$$
This **companion matrix** has trace $-p$ and determinant $q$.

The theory matches the single-equation case:
- Combinations of solutions are solutions.
- $n$ solutions are independent when the determinant of the matrix with them as columns (the Wronskian) is nonzero.
- The general solution is $c_1\mathbf x_1+\dots+c_n\mathbf x_n$.

Entry $a_{ij}$ of $A$ says how strongly $x_j$ drives the rate of change of $x_i$.`,
    terms: [
      ['Linear system', r`$\mathbf x'=A\mathbf x+\mathbf f(t)$.`],
      ['Companion matrix', r`The matrix obtained by writing $y,y',\dots$ as a vector.`],
      ['Fundamental matrix', 'A matrix whose columns are independent solutions.'],
    ],
    math: [[r`\mathbf x'=A\mathbf x`, 'Homogeneous linear system with constant coefficients.']],
    example: {
      title: 'Two tanks in a row',
      q: r`Two 100 L tanks: fresh water enters tank 1 at 10 L/min, flows into tank 2 at 10 L/min, and leaves tank 2 at 10 L/min. Tank 1 starts with 50 kg of salt, tank 2 with none. Write the system.`,
      a: r`$x_1'=-0.1x_1$ and $x_2'=0.1x_1-0.1x_2$, so $A=\begin{pmatrix}-0.1&0\\0.1&-0.1\end{pmatrix}$. Solving gives $x_1=50e^{-0.1t}$ and $x_2=5te^{-0.1t}$, which peaks at $t=10$ min with about 18.4 kg.`,
    },
    pitfall: [r`A system $\mathbf x'=A\mathbf x$ is just $n$ separate equations.`, r`Only when $A$ is diagonal. Off-diagonal entries couple the equations; the eigenvalue method uncouples them.`],
    extension: ['Neural populations', r`Wilson–Cowan models track the activity of an excitatory and an inhibitory population. Near rest they are two-dimensional linear systems: the excitatory-to-inhibitory and inhibitory-to-excitatory entries of $A$ decide whether activity settles or oscillates.`],
    checks: [
      { p: r`Write $y''+5y'+6y=0$ as a system. What is the bottom-left entry of $A$?`, hint: r`$x_2'=-qx_1-px_2$.`, num: -6, tol: 0, why: r`$A=\begin{pmatrix}0&1\\-6&-5\end{pmatrix}$.` },
      { p: r`One Euler step, $h=0.1$, for $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x$ from $\mathbf x=(1,0)$. What is the new $x_2$?`, hint: r`$x_2'=-x_1$.`, num: -0.1, tol: 0.001, why: r`$x_2=0+0.1\cdot(-1)=-0.1$.` },
    ],
    qs: [
      nq('application', r`In the two-tank example, $x_2=5te^{-0.1t}$. What is the largest amount of salt (kg) in tank 2?`, 18.39, 0.02, r`$x_2'=0$ at $t=10$; $x_2(10)=50e^{-1}\approx18.39$.`, 'Coupled tanks'),
      nq('application', r`What is the trace of the companion matrix of $y''+4y'+3y=0$?`, -4, 0, r`$A=\begin{pmatrix}0&1\\-3&-4\end{pmatrix}$, trace $-4$.`, 'Companion matrix'),
      nq('application', r`Compute the Wronskian $\det[\mathbf x_1\ \mathbf x_2]$ of $\mathbf x_1=(e^t,e^t)$ and $\mathbf x_2=(e^{-t},-e^{-t})$.`, -2, 0, r`$e^t(-e^{-t})-e^{-t}e^t=-2$.`, 'Independence'),
      mc('concept', r`Which is a nonhomogeneous linear system?`, [
        [r`$x'=x+y+\sin t,\ y'=x-y$`, r`Correct: the $\sin t$ term does not involve the unknowns.`],
        [r`$x'=xy,\ y'=x$`, 'The product xy makes it nonlinear.'],
        [r`$x'=2x,\ y'=-y$`, 'That is homogeneous (and uncoupled).'],
        [r`$x'=y,\ y'=-x$`, 'That is homogeneous.'],
      ], 'Forcing terms are free of the unknowns.', 'Homogeneous vs nonhomogeneous'),
      mc('transfer', r`A third-order equation $y'''+2y''-y'+y=0$ is written as a system. What size is $A$?`, [
        [r`$3\times3$`, r`Correct: the state is $(y,y',y'')$.`],
        [r`$2\times2$`, 'Three initial values are needed.'],
        [r`$1\times1$`, 'That only works for first order.'],
        [r`$4\times4$`, r`$y'''$ is given by the equation, not stored.`],
      ], 'Order n becomes an n-dimensional system.', 'Reduction of order to systems'),
      mc('interpretation', r`In $\mathbf x'=A\mathbf x$ for prey $x_1$ and predators $x_2$ near equilibrium, $a_{21}>0$. What does it mean?`, [
        ['More prey than usual makes the predator population grow faster', r`Correct: $x_2'$ increases with $x_1$.`],
        ['Predators eat more when there are more predators', r`That would be $a_{22}$.`],
        ['Prey grow faster with more predators', r`That would be $a_{12}>0$.`],
        ['The populations are uncoupled', 'A nonzero off-diagonal entry couples them.'],
      ], 'Read entry a_ij as: effect of x_j on the rate of x_i.', 'Reading a system'),
    ],
  },
  {
    id: 'de-u3-3-2',
    title: 'The Eigenvalue Method',
    core: r`Look for solutions of $\mathbf x'=A\mathbf x$ of the form $\mathbf x=e^{\lambda t}\mathbf v$. Substituting gives
$$A\mathbf v=\lambda\mathbf v:$$
$\lambda$ must be an **eigenvalue** of $A$ and $\mathbf v$ a matching **eigenvector**.

If $A$ ($2\times2$) has distinct real eigenvalues $\lambda_1,\lambda_2$ with eigenvectors $\mathbf v_1,\mathbf v_2$,
$$\mathbf x(t)=c_1e^{\lambda_1t}\mathbf v_1+c_2e^{\lambda_2t}\mathbf v_2.$$
The constants come from $\mathbf x(0)=c_1\mathbf v_1+c_2\mathbf v_2$, a linear system.

Geometry:
- A solution that starts on an eigenvector line stays on it, growing if $\lambda>0$ and shrinking if $\lambda<0$.
- For large $t$, the term with the largest eigenvalue dominates, so solutions line up with its eigenvector.

Recall: the eigenvalues solve $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.`,
    terms: [
      ['Eigenvalue', r`$\lambda$ with $A\mathbf v=\lambda\mathbf v$ for some $\mathbf v\neq\mathbf 0$.`],
      ['Eigenvector', r`A nonzero $\mathbf v$ that $A$ only stretches.`],
      ['Straight-line solution', r`$e^{\lambda t}\mathbf v$: motion along an eigenvector.`],
    ],
    math: [[r`\mathbf x(t)=c_1e^{\lambda_1t}\mathbf v_1+c_2e^{\lambda_2t}\mathbf v_2`, 'General solution for distinct real eigenvalues.']],
    example: {
      title: 'Uncoupling a system',
      q: r`Solve $\mathbf x'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\mathbf x$, $\mathbf x(0)=(2,0)$.`,
      a: r`Eigenvalues $3$ and $-1$, eigenvectors $(1,1)$ and $(1,-1)$. $(2,0)=1\cdot(1,1)+1\cdot(1,-1)$, so $\mathbf x=e^{3t}(1,1)+e^{-t}(1,-1)$. Then $x_1(1)=e^3+e^{-1}\approx20.45$.`,
    },
    pitfall: [r`The eigenvalues of $A$ are its diagonal entries.`, r`Only for triangular matrices. In general, solve $\det(A-\lambda I)=0$.`],
    extension: ['Principal components of motion', r`Writing $\mathbf x=P\mathbf y$ with eigenvectors as the columns of $P$ turns the system into $\mathbf y'=D\mathbf y$ with $D$ diagonal: independent modes. Normal modes of coupled pendulums and molecular vibrations are exactly these eigenvectors.`],
    checks: [
      { p: r`Larger eigenvalue of $\begin{pmatrix}4&1\\2&3\end{pmatrix}$?`, hint: r`Trace $7$, determinant $10$.`, num: 5, tol: 0, why: r`$\lambda^2-7\lambda+10=0$ gives $5$ and $2$.` },
      { p: r`An eigenvector for $\lambda=5$ is $(1,a)$. Find $a$.`, hint: r`$(A-5I)\mathbf v=\mathbf 0$: $-1+a=0$.`, num: 1, tol: 0, why: r`$\begin{pmatrix}-1&1\\2&-2\end{pmatrix}(1,1)=\mathbf 0$.` },
    ],
    qs: [
      nq('application', r`$\mathbf x'=\begin{pmatrix}-3&1\\1&-3\end{pmatrix}\mathbf x$, $\mathbf x(0)=(1,0)$. Find $x_1(0.5)$.`, 0.2516, 0.001, r`Eigenvalues $-2$ ($(1,1)$) and $-4$ ($(1,-1)$); $c_1=c_2=\tfrac12$; $x_1=\tfrac12(e^{-2t}+e^{-4t})$; at $0.5$: $\tfrac12(e^{-1}+e^{-2})\approx0.2516$.`, 'Eigenvalue method'),
      nq('application', r`$\mathbf x'=\begin{pmatrix}4&1\\2&3\end{pmatrix}\mathbf x$, $\mathbf x(0)=(1,1)$. Find $x_1(0.2)$.`, 2.7183, 0.001, r`$(1,1)$ is an eigenvector for $5$, so $\mathbf x=e^{5t}(1,1)$ and $x_1(0.2)=e\approx2.718$.`, 'Straight-line solutions'),
      nq('application', r`What is the more negative eigenvalue of $\begin{pmatrix}0&1\\-6&-5\end{pmatrix}$?`, -3, 0, r`$\lambda^2+5\lambda+6=0$: $-2$ and $-3$.`, 'Eigenvalues'),
      mc('concept', r`$A$ has eigenvalues $2$ and $-1$. What happens to a typical solution?`, [
        ['It grows and lines up with the eigenvector for 2', r`Correct: the $e^{2t}$ term dominates.`],
        ['It decays to 0', 'One eigenvalue is positive.'],
        ['It oscillates', 'Both eigenvalues are real.'],
        ['It stays bounded', r`Only solutions exactly on the $-1$ line do.`],
      ], 'The largest eigenvalue wins for large t.', 'Long-term behaviour'),
      mc('transfer', r`Two connected tanks exchange brine: $\mathbf x'=\begin{pmatrix}-0.2&0.2\\0.2&-0.2\end{pmatrix}\mathbf x$, eigenvalues $0$ and $-0.4$. What happens in the long run?`, [
        ['Both tanks approach the same amount, half the total', r`Correct: the $\lambda=0$ mode $(1,1)$ survives.`],
        ['All salt disappears', 'A zero eigenvalue means a conserved quantity.'],
        ['The amounts oscillate', 'The eigenvalues are real.'],
        ['The first tank empties into the second', 'The exchange is symmetric.'],
      ], 'A zero eigenvalue gives a constant mode; negative ones die out.', 'Conservation and equilibration'),
      mc('interpretation', r`A solution starts exactly on the eigenvector of $\lambda=-1$. What does it do?`, [
        ['Moves straight towards the origin along that line', r`Correct: $\mathbf x=c\,e^{-t}\mathbf v$.`],
        ['Spirals in', 'Real eigenvalues give no rotation.'],
        ['Leaves the line', 'Eigenvector lines are invariant.'],
        ['Stays fixed', 'Only the origin is fixed.'],
      ], 'Eigenvector lines are invariant.', 'Straight-line solutions'),
    ],
  },
  {
    id: 'de-u3-3-3',
    title: 'Complex and Repeated Eigenvalues',
    core: r`**Complex eigenvalues.** A real matrix has complex eigenvalues in conjugate pairs $\lambda=\alpha\pm i\beta$, with eigenvectors $\mathbf a\pm i\mathbf b$. The real and imaginary parts of $e^{\lambda t}(\mathbf a+i\mathbf b)$ are two real solutions:
$$e^{\alpha t}(\mathbf a\cos\beta t-\mathbf b\sin\beta t),\qquad e^{\alpha t}(\mathbf a\sin\beta t+\mathbf b\cos\beta t).$$
Solutions rotate with angular frequency $\beta$ while their size changes like $e^{\alpha t}$: spirals out ($\alpha>0$), spirals in ($\alpha<0$) or closed ellipses ($\alpha=0$).

**Repeated eigenvalues.** If $\lambda$ is a double eigenvalue:
- with two independent eigenvectors, every vector is an eigenvector and $\mathbf x=e^{\lambda t}\mathbf c$;
- with only one eigenvector $\mathbf v$, find a **generalised eigenvector** $\mathbf w$ with $(A-\lambda I)\mathbf w=\mathbf v$. The second solution is
$$\mathbf x_2=e^{\lambda t}(t\,\mathbf v+\mathbf w).$$`,
    terms: [
      ['Complex conjugate pair', r`$\alpha\pm i\beta$; both carry the same information.`],
      ['Generalised eigenvector', r`$\mathbf w$ with $(A-\lambda I)\mathbf w=\mathbf v$.`],
      ['Defective matrix', 'A matrix with fewer independent eigenvectors than its size.'],
    ],
    math: [
      [r`\mathbf x=\operatorname{Re},\operatorname{Im}\ \big[e^{(\alpha+i\beta)t}(\mathbf a+i\mathbf b)\big]`, 'Two real solutions from one complex one.'],
      [r`\mathbf x_2=e^{\lambda t}(t\mathbf v+\mathbf w)`, 'Second solution for a defective double eigenvalue.'],
    ],
    example: {
      title: 'A spiral',
      q: r`Solve $\mathbf x'=\begin{pmatrix}-1&2\\-2&-1\end{pmatrix}\mathbf x$, $\mathbf x(0)=(1,0)$.`,
      a: r`$\lambda=-1\pm2i$. The solution is $\mathbf x=e^{-t}(\cos2t,\,-\sin2t)$: it turns clockwise at 2 rad per unit time while its distance from the origin shrinks like $e^{-t}$.`,
    },
    pitfall: [r`A double eigenvalue always gives solutions $e^{\lambda t}\mathbf v$ and $te^{\lambda t}\mathbf v$.`, r`$te^{\lambda t}\mathbf v$ is not a solution. The correct second solution is $e^{\lambda t}(t\mathbf v+\mathbf w)$, which needs the generalised eigenvector $\mathbf w$.`],
    extension: ['Rotation direction', r`For $\mathbf x'=A\mathbf x$, look at the velocity at $(1,0)$: it is the first column of $A$. If its second entry is negative the motion there points down, so the rotation is clockwise.`],
    checks: [
      { p: r`The eigenvalues of $\begin{pmatrix}1&-2\\2&1\end{pmatrix}$ are $1\pm i\beta$. Find $\beta$.`, hint: r`$(1-\lambda)^2+4=0$.`, num: 2, tol: 0, why: r`$\lambda=1\pm2i$.` },
      { p: r`What is the (double) eigenvalue of $\begin{pmatrix}3&1\\0&3\end{pmatrix}$?`, hint: 'Triangular matrix.', num: 3, tol: 0, why: 'The diagonal entries of a triangular matrix are its eigenvalues.' },
    ],
    qs: [
      nq('application', r`For the example $\mathbf x=e^{-t}(\cos2t,-\sin2t)$, how far from the origin is the solution at $t=1$?`, 0.3679, 0.001, r`$|\mathbf x|=e^{-t}$; $e^{-1}\approx0.368$.`, 'Spirals'),
      nq('application', r`How long does one full turn take for $\mathbf x'=\begin{pmatrix}0&2\\-2&0\end{pmatrix}\mathbf x$?`, 3.1416, 0.001, r`$\lambda=\pm2i$; period $2\pi/2=\pi$.`, 'Centres'),
      nq('application', r`$\mathbf x'=\begin{pmatrix}2&1\\0&2\end{pmatrix}\mathbf x$, $\mathbf x(0)=(0,1)$. Find $x_1(1)$.`, 7.389, 0.01, r`$x_2=e^{2t}$, then $x_1'=2x_1+e^{2t}$ gives $x_1=te^{2t}$; $x_1(1)=e^2\approx7.389$.`, 'Repeated eigenvalues'),
      mc('concept', r`A real $2\times2$ matrix has eigenvalue $3+4i$. What is the other eigenvalue?`, [
        [r`$3-4i$`, 'Correct: complex eigenvalues of real matrices come in conjugate pairs.'],
        [r`$-3+4i$`, 'The real part is shared.'],
        [r`$4+3i$`, 'Real and imaginary parts do not swap.'],
        ['A real number', 'Then the characteristic polynomial would have complex coefficients.'],
      ], 'Real matrices: conjugate pairs.', 'Complex eigenvalues'),
      mc('transfer', r`The companion matrix of $y''+2y'+y=0$ is $\begin{pmatrix}0&1\\-1&-2\end{pmatrix}$, with the double eigenvalue $-1$ and one eigenvector. Which physical case is this?`, [
        ['Critical damping', r`Correct: the repeated root gives $(c_1+c_2t)e^{-t}$.`],
        ['Underdamping', 'That needs complex eigenvalues.'],
        ['Overdamping', 'That needs two distinct real eigenvalues.'],
        ['Undamped oscillation', 'That needs purely imaginary eigenvalues.'],
      ], 'Repeated eigenvalue = critical damping.', 'Systems and oscillators'),
      mc('interpretation', r`Eigenvalues are $-0.1\pm3i$. Describe the trajectories.`, [
        ['Slowly decaying spirals with many turns', 'Correct: fast rotation, slow decay.'],
        ['Fast decay with almost no rotation', 'The real part is small, the imaginary part large.'],
        ['Closed ellipses', 'The real part is not zero.'],
        ['Outward spirals', 'The real part is negative.'],
      ], 'Compare the decay rate α with the rotation rate β.', 'Reading eigenvalues'),
    ],
  },
  {
    id: 'de-u3-3-4',
    title: 'The Matrix Exponential',
    core: r`For one equation $x'=ax$ the solution is $x=e^{at}x_0$. For a system the same formula holds with the **matrix exponential**
$$e^{At}=I+At+\frac{(At)^2}{2!}+\frac{(At)^3}{3!}+\cdots,\qquad \mathbf x(t)=e^{At}\mathbf x_0.$$

Ways to compute it:
- **Diagonalisable** $A=PDP^{-1}$: $e^{At}=Pe^{Dt}P^{-1}$, and $e^{Dt}$ just exponentiates the diagonal.
- **Nilpotent** $N$ ($N^k=0$): the series stops. For example $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ gives $e^{Nt}=I+Nt$.
- $\lambda I+N$ with $N$ nilpotent: $e^{(\lambda I+N)t}=e^{\lambda t}e^{Nt}$, because $\lambda I$ commutes with $N$.

Properties:
- $\frac{d}{dt}e^{At}=Ae^{At}$ and $e^{A\cdot0}=I$.
- $\det e^{At}=e^{(\operatorname{tr}A)t}$.
- $e^{A+B}=e^Ae^B$ only when $AB=BA$.

A forced system $\mathbf x'=A\mathbf x+\mathbf f$ is solved by $\mathbf x=e^{At}\mathbf x_0+\int_0^te^{A(t-s)}\mathbf f(s)\,ds$.`,
    terms: [
      ['Matrix exponential', r`$e^{At}=\sum_k (At)^k/k!$.`],
      ['Nilpotent matrix', r`$N^k=0$ for some $k$.`],
      ['Commuting matrices', r`$AB=BA$.`],
    ],
    math: [
      [r`e^{At}=Pe^{Dt}P^{-1}`, 'Diagonalisation.'],
      [r`\mathbf x(t)=e^{At}\mathbf x_0+\int_0^te^{A(t-s)}\mathbf f(s)\,ds`, 'Variation of parameters for systems.'],
    ],
    example: {
      title: 'A shear',
      q: r`Compute $e^{At}$ for $A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.`,
      a: r`$A=2I+N$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $N^2=0$. So $e^{At}=e^{2t}(I+Nt)=e^{2t}\begin{pmatrix}1&t\\0&1\end{pmatrix}$, matching the repeated-eigenvalue solution.`,
    },
    pitfall: [r`$e^{A}$ is the matrix of $e^{a_{ij}}$.`, r`The exponential is not taken entry by entry. For $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $e^A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, not $\begin{pmatrix}1&e\\1&1\end{pmatrix}$.`],
    extension: ['Lie groups', r`Rotations are exponentials of skew-symmetric matrices: $e^{\theta J}$ with $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ is rotation by $\theta$. In physics and robotics, the matrix exponential converts angular velocities into orientations.`],
    checks: [
      { p: r`Find $\det e^{A}$ for $A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$.`, hint: r`$\det e^A=e^{\operatorname{tr}A}$.`, num: 1, tol: 0.001, why: r`The trace is $0$, so $e^0=1$.` },
      { p: r`Find the top-right entry of $e^{A}$ for $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.`, hint: r`$e^A=I+A$.`, num: 1, tol: 0, why: r`$e^A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.` },
    ],
    qs: [
      nq('application', r`For $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$, find the top-left entry of $e^{A}$.`, 10.2267, 0.002, r`$e^{A}=\tfrac12\begin{pmatrix}e^3+e^{-1}&e^3-e^{-1}\\e^3-e^{-1}&e^3+e^{-1}\end{pmatrix}$; $\tfrac12(20.086+0.368)\approx10.227$.`, 'Diagonalisation'),
      nq('application', r`For $A=\begin{pmatrix}1&4\\-2&0.5\end{pmatrix}$, find $\det e^{2A}$.`, 20.086, 0.01, r`$\operatorname{tr}(2A)=3$, so $\det e^{2A}=e^3\approx20.09$.`, 'Determinant and trace'),
      nq('application', r`For $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, find the top-left entry of $e^{At}$ at $t=\pi/3$.`, 0.5, 0.001, r`$e^{At}=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$; $\cos(\pi/3)=0.5$.`, 'Rotations'),
      mc('concept', r`When is $e^{A+B}=e^Ae^B$ guaranteed?`, [
        [r`When $AB=BA$`, 'Correct: then the binomial expansion works as for numbers.'],
        ['Always', 'It fails for non-commuting matrices.'],
        ['When A and B are invertible', 'Invertibility is not the issue.'],
        ['Never', 'It holds for commuting matrices.'],
      ], 'Matrix exponentials obey the exponent law only for commuting matrices.', 'Exponent law', 3),
      mc('transfer', 'A drug moves between blood and tissue by a linear compartment model x′ = Ax. A pharmacologist wants the concentrations at 6 h for many different doses x₀. What is the efficient approach?', [
        ['Compute e^(6A) once and multiply it by each x₀', 'Correct: the solution map is linear in x₀.'],
        ['Solve the ODE numerically for each dose', 'That works but repeats the same work.'],
        ['Exponentiate each entry of 6A', 'The matrix exponential is not entrywise.'],
        ['Use only the largest eigenvalue', 'That ignores the other mode.'],
      ], 'e^(At) is the solution operator: one matrix for all initial conditions.', 'Solution operator'),
      mc('interpretation', r`$e^{At}\to0$ (every entry) as $t\to\infty$. What does that say about $A$?`, [
        ['Every eigenvalue has negative real part', 'Correct: then every mode decays.'],
        ['A is invertible', 'Invertibility allows growing modes too.'],
        ['A has a zero eigenvalue', 'That mode would stay constant.'],
        ['A is symmetric', 'Symmetry is not required.'],
      ], 'Decay of the solution operator = asymptotic stability of the origin.', 'Stability'),
    ],
  },
];
