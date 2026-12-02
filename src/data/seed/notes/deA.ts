import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Equations Unit 1: first-order equations. */
export const deA: NoteSpec[] = [
  {
    id: 'de-u1-1-1',
    title: 'Modelling with Differential Equations',
    core: r`A **differential equation** relates an unknown function to its derivatives. It is how science writes laws of change: the rate at which something changes depends on its current state.

Classic first models:
- **Exponential growth or decay**: $P'=rP$, solved by $P=P_0e^{rt}$.
- **Newton’s law of cooling**: $T'=-k(T-A)$, where $A$ is the room temperature. The solution is $T=A+(T_0-A)e^{-kt}$.
- **Logistic growth**: $P'=rP\left(1-\tfrac PK\right)$, growth that levels off at the carrying capacity $K$.
- **Mixing**: rate of change of salt = rate in − rate out.

Vocabulary:
- The **order** is the highest derivative that appears.
- An equation is **linear** if the unknown and its derivatives appear only to the first power, not multiplied together.
- An **ordinary** differential equation (ODE) has one independent variable; a **partial** one (PDE) has several.
- An **initial-value problem** (IVP) adds a starting value such as $y(0)=y_0$, which picks one solution out of a family.

To **check** a proposed solution, substitute it into the equation. No solving is needed.`,
    terms: [
      ['Order', 'The highest derivative appearing in the equation.'],
      ['Linear ODE', r`$a_n(t)y^{(n)}+\dots+a_1(t)y'+a_0(t)y=g(t)$: no products or powers of $y$ and its derivatives.`],
      ['Initial-value problem', 'A differential equation together with the value of the solution at a starting time.'],
      ['Equilibrium solution', 'A constant solution: the rate of change is zero.'],
    ],
    math: [[r`T'(t)=-k\,(T-A)\ \Longrightarrow\ T(t)=A+(T_0-A)e^{-kt}`, 'Newton’s law of cooling and its solution.']],
    example: {
      title: 'Cooling tea',
      q: r`Tea at $90^\circ$C sits in a $20^\circ$C room with $k=0.1$ per minute. What is its temperature after 10 minutes?`,
      a: r`$T(t)=20+70e^{-0.1t}$, so $T(10)=20+70e^{-1}\approx45.75^\circ$C. The difference from room temperature shrinks by the same factor every minute.`,
    },
    pitfall: [r`$y''+ty=\sin t$ is nonlinear because of the $t$ and the $\sin t$.`, r`Linearity is about the unknown $y$. Coefficients and forcing may depend on $t$ in any way. $y''+ty=\sin t$ is linear; $y''+y^2=0$ is not.`],
    extension: ['Models are choices', r`A model keeps some effects and ignores others. Exponential growth ignores crowding; the logistic model adds it. Comparing a model’s predictions with data, and refining it, is the core loop of mathematical modelling.`],
    checks: [
      { p: r`What is the order of $y'''+y=0$?`, hint: 'Highest derivative.', num: 3, tol: 0, why: 'The third derivative appears.' },
      { p: r`If $y=e^{2t}$, what is $y'(0)$? (It should equal $2y(0)$ for $y'=2y$.)`, hint: r`$y'=2e^{2t}$.`, num: 2, tol: 0, why: r`$y'(0)=2=2y(0)$, so $e^{2t}$ solves $y'=2y$.` },
    ],
    qs: [
      nq('application', r`Tea at $90^\circ$C, room $20^\circ$C, $k=0.1$/min. Temperature after 10 minutes?`, 45.75, 0.05, r`$20+70e^{-1}\approx45.75$.`, 'Newton’s law of cooling'),
      nq('application', r`A culture obeys $P'=0.3P$ with $P(0)=100$. Find $P(5)$.`, 448.17, 0.5, r`$100e^{1.5}\approx448.17$.`, 'Exponential growth'),
      nq('application', r`A drug is eliminated with $C'=-kC$ and a half-life of 6 h. What fraction remains after 12 h?`, 0.25, 0.001, r`Two half-lives: $(\tfrac12)^2=0.25$.`, 'Half-life'),
      mc('concept', r`Classify $y''+t\,y=\sin t$.`, [
        ['Second order, linear', 'Correct.'],
        ['Second order, nonlinear', 'Coefficients depending on t keep it linear.'],
        ['First order, linear', 'y″ appears.'],
        ['A partial differential equation', 'There is one independent variable.'],
      ], 'Order from the highest derivative; linearity from how y appears.', 'Classification', 1),
      mc('transfer', 'A 100 L tank holds brine; fresh water flows in at 2 L/min and the mixture flows out at 2 L/min. Which equation models the salt S(t) in kg?', [
        ['S′ = −S/50', 'Correct: out-rate 2 L/min × concentration S/100.'],
        ['S′ = 2 − S/50', 'Fresh water brings no salt.'],
        ['S′ = −2S', 'The concentration is S/100, not S.'],
        ['S′ = S/50', 'Salt leaves; it does not grow.'],
      ], 'Rate in − rate out.', 'Mixing problems'),
      mc('interpretation', r`For $T'=-0.1(T-20)$, the constant function $T=20$ is a solution. What does it mean physically?`, [
        ['Tea already at room temperature stays there', 'Correct: an equilibrium.'],
        ['All tea ends at exactly 20 °C after a finite time', 'It approaches 20 °C but never reaches it from another start.'],
        ['The room heats up', 'A is fixed in this model.'],
        ['The model is wrong', 'Equilibria are expected.'],
      ], 'Equilibria are constant solutions.', 'Equilibria'),
    ],
  },
  {
    id: 'de-u1-1-2',
    title: 'Direction Fields',
    core: r`For $y'=f(t,y)$, the equation gives the **slope** of the solution through every point. Drawing a short segment with that slope at many points gives a **direction field** (slope field). Solution curves are tangent to the segments everywhere, so you can sketch them without solving.

Useful tools:
- **Isoclines** are curves where $f(t,y)=c$: all segments on them have the same slope.
- For an **autonomous** equation $y'=f(y)$, the slopes depend only on $y$. Zeros of $f$ are **equilibria**. An equilibrium is **stable** if nearby solutions move towards it ($f$ changes from $+$ to $-$ as $y$ increases) and **unstable** if they move away. A **phase line** records this.

**Euler’s method** follows the field numerically with step $h$:
$$y_{n+1}=y_n+h\,f(t_n,y_n),\qquad t_{n+1}=t_n+h.$$
Its error is roughly proportional to $h$: halving the step roughly halves the error.`,
    terms: [
      ['Direction field', r`Short segments of slope $f(t,y)$ drawn at grid points.`],
      ['Isocline', r`A curve $f(t,y)=c$ of constant slope.`],
      ['Autonomous equation', r`$y'=f(y)$: the right side does not depend on $t$.`],
      ['Euler’s method', r`$y_{n+1}=y_n+hf(t_n,y_n)$.`],
    ],
    math: [[r`y_{n+1}=y_n+h\,f(t_n,y_n)`, 'Step along the tangent segment.']],
    example: {
      title: 'Two Euler steps',
      q: r`Use Euler’s method with $h=0.5$ for $y'=y$, $y(0)=1$, to estimate $y(1)$.`,
      a: r`$y_1=1+0.5\cdot1=1.5$, $y_2=1.5+0.5\cdot1.5=2.25$. The true value is $e\approx2.718$: Euler underestimates because the slope keeps growing during each step.`,
    },
    pitfall: ['A direction field shows one solution.', 'It shows every solution at once. An initial condition picks out the one curve through a given point.'],
    extension: ['Better numerical methods', r`Runge–Kutta methods sample the slope several times per step. The classical fourth-order method has error proportional to $h^4$: halving the step cuts the error about sixteen-fold. It is the default in many scientific solvers.`],
    checks: [
      { p: r`Slope of the field for $y'=t-y$ at $(1,3)$?`, hint: 'Substitute.', num: -2, tol: 0, why: r`$1-3=-2$.` },
      { p: r`One Euler step, $h=0.1$, for $y'=t+y$, $y(0)=1$.`, hint: r`$y_1=y_0+hf(0,1)$.`, num: 1.1, tol: 0.001, why: r`$1+0.1\cdot1=1.1$.` },
    ],
    qs: [
      nq('application', r`Euler’s method with $h=0.25$ for $y'=y$, $y(0)=1$: estimate $y(1)$.`, 2.4414, 0.001, r`Each step multiplies by $1.25$: $1.25^4\approx2.4414$.`, 'Euler’s method'),
      nq('application', r`What is the positive equilibrium of $y'=0.5y\left(1-\tfrac{y}{100}\right)$?`, 100, 0, r`$f(y)=0$ at $y=0$ and $y=100$.`, 'Equilibria'),
      nq('application', r`Along which value of $y$ is the field of $y'=t-y$ horizontal when $t=2$?`, 2, 0, r`Slope 0 means $t-y=0$, so $y=2$ (the isocline $y=t$).`, 'Isoclines'),
      mc('concept', r`For $y'=y(1-y)$, which statement is right?`, [
        ['y = 1 is stable and y = 0 is unstable', 'Correct: f > 0 between 0 and 1, f < 0 above 1.'],
        ['Both are stable', 'Solutions leave y = 0.'],
        ['y = 0 is stable', 'Small positive y grows away from 0.'],
        ['There are no equilibria', 'f(0) = f(1) = 0.'],
      ], 'Check the sign of f on each side.', 'Stability on the phase line', 2),
      mc('transfer', 'A fish population follows P′ = P(1 − P) − H with a constant harvest H. What happens to the equilibria as H increases from 0?', [
        ['They move towards each other and vanish when H exceeds 1/4', 'Correct: P − P² = H has no solution for H > 1/4.'],
        ['They move apart', 'The parabola is lowered, not raised.'],
        ['Nothing changes', 'H shifts the graph of f down.'],
        ['A new stable equilibrium appears above 1', 'f only decreases.'],
      ], 'Lowering f(P) removes its zeros: a collapse threshold.', 'Harvesting and tipping points', 3),
      mc('interpretation', 'Euler’s method with h = 0.5 gave 2.25 and with h = 0.25 gave 2.44 for y(1), where the exact answer is e ≈ 2.718. What does the pattern suggest?', [
        ['The error roughly halves when h halves, as expected for a first-order method', 'Correct: errors 0.47 and 0.28.'],
        ['The method is diverging', 'The estimates approach e.'],
        ['The exact answer is wrong', 'y = eᵗ is exact.'],
        ['Halving h should make it exact', 'It only reduces the error.'],
      ], 'Euler’s error is proportional to h.', 'Numerical error'),
    ],
  },
  {
    id: 'de-u1-1-3',
    title: 'Separable Equations',
    core: r`An equation is **separable** if it can be written $\dfrac{dy}{dx}=g(x)\,h(y)$. Separate the variables and integrate both sides:
$$\int\frac{dy}{h(y)}=\int g(x)\,dx+C.$$
Then solve for $y$ if possible, and use the initial condition to find $C$.

Two cautions:
- Dividing by $h(y)$ loses the **constant solutions** where $h(y)=0$. Check them separately.
- The solution may exist only on an interval. For $y'=y^2$, $y(0)=1$ the solution $y=\frac1{1-x}$ **blows up** at $x=1$.

The **logistic equation** $P'=rP(1-P/K)$ is separable. Partial fractions give
$$P(t)=\frac{K}{1+Ae^{-rt}},\qquad A=\frac{K-P_0}{P_0}.$$`,
    terms: [
      ['Separable equation', r`$y'=g(x)h(y)$.`],
      ['Implicit solution', r`An equation $G(y)=F(x)+C$ that defines $y$ without solving for it.`],
      ['Blow-up', 'The solution becomes infinite at a finite time.'],
    ],
    math: [[r`\frac{dy}{h(y)}=g(x)\,dx`, 'Separate, then integrate both sides.']],
    example: {
      title: 'A Gaussian-shaped growth',
      q: r`Solve $y'=xy$, $y(0)=2$, and find $y(1)$.`,
      a: r`$\int\frac{dy}y=\int x\,dx$ gives $\ln|y|=\tfrac{x^2}2+C$, so $y=Be^{x^2/2}$. With $y(0)=2$: $y=2e^{x^2/2}$ and $y(1)=2e^{0.5}\approx3.297$.`,
    },
    pitfall: [r`Dividing by $y$ is always harmless.`, r`It discards $y=0$, which is a genuine solution of $y'=xy$. Always check where $h(y)=0$.`],
    extension: ['Radiocarbon dating', r`Carbon-14 decays by $N'=-kN$ with a half-life of about 5730 years. Measuring the fraction left in a sample and solving for $t$ dates organic material up to about 50 000 years old.`],
    checks: [
      { p: r`$y'=2y$, $y(0)=3$. Find $y(1)$.`, hint: r`$y=3e^{2x}$.`, num: 22.17, tol: 0.01, why: r`$3e^2\approx22.17$.` },
      { p: r`$y'=y^2$, $y(0)=1$. Find $y(0.5)$.`, hint: r`$y=1/(1-x)$.`, num: 2, tol: 0, why: r`$1/(1-0.5)=2$.` },
    ],
    qs: [
      nq('application', r`Solve $y'=xy$, $y(0)=2$. What is $y(1)$?`, 3.297, 0.002, r`$2e^{1/2}\approx3.297$.`, 'Separation of variables'),
      nq('application', r`$y'=y^2$, $y(0)=1$. At what $x$ does the solution blow up?`, 1, 0, r`$y=1/(1-x)$ is infinite at $x=1$.`, 'Blow-up'),
      nq('application', r`$P'=0.2P(1-P/1000)$, $P(0)=100$. Find $P(10)$.`, 450.9, 0.5, r`$A=9$, $P(10)=\frac{1000}{1+9e^{-2}}\approx450.9$.`, 'Logistic growth'),
      mc('concept', r`Solving $y'=y(1-y)$ by separating loses which solutions?`, [
        ['The constant solutions y = 0 and y = 1', 'Correct: there h(y) = 0.'],
        ['None', 'Division by y(1 − y) loses its zeros.'],
        ['All solutions with y > 1', 'Those are recovered by the general formula.'],
        ['Only y = 0', 'y = 1 is also lost.'],
      ], 'Check the zeros of h(y).', 'Lost solutions', 2),
      mc('transfer', 'A sample has 25% of the carbon-14 of living tissue. With a half-life of 5730 years, about how old is it?', [
        ['11 460 years', 'Correct: two half-lives.'],
        ['5730 years', 'That leaves 50%.'],
        ['22 920 years', 'That leaves 6.25%.'],
        ['1432 years', 'Fraction does not scale linearly with time.'],
      ], 'Exponential decay: equal fractions in equal times.', 'Dating', 1),
      mc('interpretation', r`A model $y'=y^2$ of a runaway reaction predicts $y\to\infty$ at a finite time. How should this be read?`, [
        ['The model stops being valid before then: some effect it ignores must take over', 'Correct.'],
        ['The reaction really becomes infinite', 'Physical quantities stay finite.'],
        ['The solution was computed wrongly', 'Blow-up is correct for this equation.'],
        ['The equation has no solution', 'It has one, on a finite interval.'],
      ], 'Blow-up signals the limit of the model.', 'Reading blow-up'),
    ],
  },
  {
    id: 'de-u1-1-4',
    title: 'Linear First-Order Equations and Integrating Factors',
    core: r`A **linear first-order** equation has the standard form
$$y'+p(t)\,y=q(t).$$
Multiply by the **integrating factor** $\mu(t)=e^{\int p\,dt}$. The left side becomes an exact derivative, $(\mu y)'=\mu q$, so
$$y=\frac1{\mu(t)}\left(\int\mu(t)q(t)\,dt+C\right).$$

When $p$ and $q$ are constants with $p>0$, the solution is a **steady state** plus a decaying **transient**: $y=\frac qp+Ce^{-pt}$.

Applications: mixing tanks with inflow and outflow, Newton’s law of cooling with a changing room temperature, and $RC$ circuits ($R\,q'+q/C=V(t)$).`,
    terms: [
      ['Standard form', r`$y'+p(t)y=q(t)$.`],
      ['Integrating factor', r`$\mu=e^{\int p\,dt}$, chosen so that $\mu y'+\mu p y=(\mu y)'$.`],
      ['Steady state', 'The part of the solution that remains after transients decay.'],
    ],
    math: [[r`(\mu y)'=\mu q,\quad \mu=e^{\int p(t)\,dt}`, 'The product rule in reverse.']],
    example: {
      title: 'Approaching a steady state',
      q: r`Solve $y'+2y=4$, $y(0)=0$, and find $y(1)$.`,
      a: r`$\mu=e^{2t}$: $(e^{2t}y)'=4e^{2t}$, so $e^{2t}y=2e^{2t}+C$ and $y=2+Ce^{-2t}$. With $y(0)=0$, $C=-2$: $y=2(1-e^{-2t})$, $y(1)\approx1.729$. The steady state is 2.`,
    },
    pitfall: [r`For $ty'+y=t$, the integrating factor is $e^{\int1\,dt}$.`, r`First divide by $t$ to reach standard form: $y'+\tfrac1ty=1$, so $\mu=e^{\ln t}=t$.`],
    extension: ['Linear response', r`Because the equation is linear, doubling the input $q(t)$ doubles the forced response, and responses to separate inputs add. This **superposition** is why engineers can analyse circuits and sensors one input at a time.`],
    checks: [
      { p: r`Integrating factor for $y'+3y=\cos t$, evaluated at $t=1$?`, hint: r`$\mu=e^{3t}$.`, num: 20.09, tol: 0.01, why: r`$e^3\approx20.09$.` },
      { p: r`Steady state of $y'+2y=4$?`, hint: 'Set y′ = 0.', num: 2, tol: 0, why: r`$2y=4$.` },
    ],
    qs: [
      nq('application', r`Solve $y'+2y=4$, $y(0)=0$. What is $y(1)$?`, 1.729, 0.002, r`$2(1-e^{-2})\approx1.729$.`, 'Integrating factor'),
      nq('application', r`A 100 L tank of pure water receives brine with 0.5 kg/L at 2 L/min; the well-mixed solution leaves at 2 L/min. How much salt (kg) after 50 min?`, 31.61, 0.05, r`$x'=1-x/50$, $x(0)=0$: $x=50(1-e^{-t/50})$, $x(50)=50(1-e^{-1})\approx31.61$.`, 'Mixing'),
      nq('application', r`Solve $ty'+y=t$ ($t>0$), $y(1)=0$. Find $y(2)$.`, 0.75, 0, r`$(ty)'=t$, so $ty=\tfrac{t^2}2-\tfrac12$ and $y(2)=\tfrac{1.5}2=0.75$.`, 'Variable coefficients'),
      mc('concept', 'Why does multiplying by μ = e^{∫p} help?', [
        ['It turns μy′ + μpy into the derivative (μy)′, which can be integrated directly', 'Correct.'],
        ['It removes q(t)', 'q remains on the right.'],
        ['It makes the equation separable in all cases', 'Not the mechanism.'],
        ['It is a numerical trick', 'It is exact.'],
      ], 'Product rule in reverse.', 'Integrating factors', 1),
      mc('transfer', 'A capacitor charges through a resistor from a battery: R q′ + q/C = V. What happens as t → ∞?', [
        ['q → CV, the steady state, while the transient decays like e^{−t/RC}', 'Correct.'],
        ['q grows without bound', 'The −q/C term stops growth.'],
        ['q oscillates', 'A first-order linear equation with constant coefficients does not oscillate.'],
        ['q → 0', 'The battery keeps the capacitor charged.'],
      ], 'Steady state = q/p.', 'RC circuits'),
      mc('interpretation', r`The solution of a cooling problem is $T=20+70e^{-0.1t}$. Which part is the transient?`, [
        ['70e^{−0.1t}: it depends on the start and dies out', 'Correct.'],
        ['20', 'That is the steady state.'],
        ['The whole expression', 'Only the decaying part.'],
        ['−0.1', 'That is a rate constant.'],
      ], 'Transient = decaying part tied to the initial condition.', 'Transient and steady state'),
    ],
  },
  {
    id: 'de-u1-1-5',
    title: 'Exact Equations',
    core: r`The equation $M(x,y)\,dx+N(x,y)\,dy=0$ is **exact** if there is a function $F(x,y)$ with $F_x=M$ and $F_y=N$. Then the equation says $dF=0$, and its solutions are the level curves
$$F(x,y)=C.$$

**Test.** On a simply connected region with continuous partials, the equation is exact exactly when
$$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.$$
This is the same cross-partials test as for conservative vector fields: $\langle M,N\rangle$ must be a gradient.

**Finding F.** Integrate $M$ in $x$ (adding an unknown $g(y)$), differentiate in $y$, and match with $N$ to find $g$.

If the test fails, an **integrating factor** $\mu(x)$ or $\mu(y)$ can sometimes make the equation exact. This works when $(M_y-N_x)/N$ depends on $x$ alone (or $(N_x-M_y)/M$ on $y$ alone).`,
    terms: [
      ['Exact equation', r`$M\,dx+N\,dy=0$ with $M=F_x$, $N=F_y$ for some $F$.`],
      ['Potential function', r`The $F$ whose level curves are the solutions.`],
      ['Exactness test', r`$M_y=N_x$.`],
    ],
    math: [[r`M_y=N_x\ \Longleftrightarrow\ \exists F:\ F_x=M,\ F_y=N`, 'On a simply connected region.']],
    example: {
      title: 'Solving an exact equation',
      q: r`Solve $(2xy+3)\,dx+(x^2-1)\,dy=0$ through $(0,1)$ and find $y(0.5)$.`,
      a: r`$M_y=2x=N_x$: exact. $F=\int(2xy+3)\,dx=x^2y+3x+g(y)$; $F_y=x^2+g'=x^2-1$, so $g=-y$. $F=x^2y+3x-y$. Through $(0,1)$: $F=-1$. So $y(x^2-1)=-1-3x$, $y=\frac{1+3x}{1-x^2}$ and $y(0.5)=\frac{2.5}{0.75}\approx3.333$.`,
    },
    pitfall: ['Exactness means M = N.', r`It means $M_y=N_x$, the cross partials agree. $y\,dx+x\,dy$ is exact although $M\ne N$ in general.`],
    extension: ['State functions in thermodynamics', r`In thermodynamics, internal energy $U$ is a state function: $dU$ is exact. Heat and work are not, and their small changes are written $\delta Q$, $\delta W$. Dividing $\delta Q$ by temperature produces the exact differential $dS$ of entropy: $1/T$ is an integrating factor.`],
    checks: [
      { p: r`Is $y\,dx+x\,dy=0$ exact?`, hint: r`$M_y$ vs $N_x$.`, choices: ['Yes', 'No'], correct: 0, why: r`$M_y=1=N_x$; $F=xy$.` },
      { p: r`For $2x\,dx+2y\,dy=0$, $F=x^2+y^2$. What is $F(3,4)$?`, hint: 'Substitute.', num: 25, tol: 0, why: 'The solution through (3, 4) is the circle of radius 5.' },
    ],
    qs: [
      nq('application', r`Solve $(2xy+3)\,dx+(x^2-1)\,dy=0$ through $(0,1)$. Find $y(0.5)$.`, 3.333, 0.002, r`$y=\frac{1+3x}{1-x^2}$.`, 'Exact equations'),
      nq('application', r`$(3x^2+y)\,dx+(x+2y)\,dy=0$ through $(1,1)$. Find the positive $y$ at $x=0$.`, 1.732, 0.002, r`$F=x^3+xy+y^2=3$; at $x=0$, $y^2=3$, $y=\sqrt3$.`, 'Implicit solutions'),
      nq('application', r`For which $k$ is $kxy\,dx+x^2\,dy=0$ exact?`, 2, 0, r`$M_y=kx$, $N_x=2x$.`, 'The exactness test'),
      mc('concept', 'Which equation is exact?', [
        [r`$(2x+y)\,dx+(x+2y)\,dy=0$`, r`Correct: $M_y=1=N_x$.`],
        [r`$y\,dx-x\,dy=0$`, r`$M_y=1$, $N_x=-1$.`],
        [r`$x^2y\,dx+xy\,dy=0$`, r`$M_y=x^2$, $N_x=y$.`],
        [r`$y^2\,dx+x\,dy=0$`, r`$M_y=2y$, $N_x=1$.`],
      ], 'Compare the cross partials.', 'Recognising exactness', 2),
      mc('transfer', 'In thermodynamics, why can one speak of “the internal energy of a gas” but not “the heat in a gas”?', [
        ['dU is exact (U depends only on the state), but δQ is not, so heat depends on the path', 'Correct.'],
        ['Heat is always zero', 'Heat flows constantly.'],
        ['Internal energy cannot be measured', 'Its changes are measured routinely.'],
        ['Both are state functions', 'Heat is not.'],
      ], 'Exact = path-independent.', 'State functions', 3),
      mc('interpretation', r`A student finds $M_y\neq N_x$ and concludes the equation has no solutions. What is the right conclusion?`, [
        ['It is not exact as written; solutions still exist and an integrating factor may make it exact', 'Correct.'],
        ['There are no solutions', 'Existence does not need exactness.'],
        ['M and N were swapped', 'Swapping does not fix a failed test.'],
        ['The solutions are straight lines', 'Not implied.'],
      ], 'Exactness is a property of the form, not of the solutions.', 'When the test fails'),
    ],
  },
  {
    id: 'de-u1-1-6',
    title: 'Existence and Uniqueness',
    core: r`Does an initial-value problem $y'=f(t,y)$, $y(t_0)=y_0$ have a solution, and only one?

**Picard–Lindelöf theorem.** If $f$ and $\partial f/\partial y$ are continuous in a rectangle around $(t_0,y_0)$, then there is exactly one solution on some interval $t_0-h<t<t_0+h$.

Consequences:
- Where the theorem applies, **solution curves cannot cross**: two solutions through the same point would be the same solution.
- The guaranteed interval may be short. $y'=y^2$, $y(0)=1$ has a unique solution, but only for $t<1$.
- When $\partial f/\partial y$ is not continuous, uniqueness can fail. $y'=3y^{2/3}$, $y(0)=0$ has the solutions $y=0$ and $y=t^3$ (and many more that wait at 0, then take off).

For **linear** equations $y'+p(t)y=q(t)$ with $p,q$ continuous on an interval, the solution exists and is unique on the whole interval.

The proof builds the solution by **Picard iteration**: $y_{n+1}(t)=y_0+\int_{t_0}^tf(s,y_n(s))\,ds$.`,
    terms: [
      ['Picard–Lindelöf theorem', r`Continuity of $f$ and $f_y$ near the initial point guarantees a unique local solution.`],
      ['Interval of existence', 'The largest interval on which the solution is defined.'],
      ['Picard iteration', r`Successive approximations $y_{n+1}=y_0+\int f(s,y_n)\,ds$.`],
    ],
    math: [[r`y_{n+1}(t)=y_0+\int_{t_0}^{t}f\big(s,y_n(s)\big)\,ds`, 'Picard iteration converges to the solution.']],
    example: {
      title: 'Two solutions from one start',
      q: r`Show that $y'=3y^{2/3}$, $y(0)=0$ has more than one solution.`,
      a: r`$y=0$ works. So does $y=t^3$: $y'=3t^2$ and $3(t^3)^{2/3}=3t^2$. The theorem does not apply because $\partial f/\partial y=2y^{-1/3}$ is undefined at $y=0$.`,
    },
    pitfall: ['If f is continuous, the solution is unique.', r`Continuity of $f$ alone gives existence (Peano’s theorem), not uniqueness. Uniqueness needs more, such as continuity of $\partial f/\partial y$.`],
    extension: ['Determinism and its limits', r`Uniqueness is the mathematical form of determinism: the present state fixes the future. Even so, in chaotic systems tiny differences in the initial state grow exponentially, so the unique future cannot be predicted far ahead in practice.`],
    checks: [
      { p: r`$y'=y^2$, $y(0)=1$. Up to what $t$ does the solution exist (going forward)?`, hint: r`$y=1/(1-t)$.`, num: 1, tol: 0, why: 'It blows up at t = 1.' },
      { p: r`For $y'=3y^{2/3}$, $y(0)=0$, the solution $y=t^3$ gives $y(2)=?$`, hint: 'Cube.', num: 8, tol: 0, why: r`Another solution, $y=0$, gives 0: no uniqueness.` },
    ],
    qs: [
      nq('application', r`$y'=y^2$, $y(0)=2$. When does the solution blow up?`, 0.5, 0, r`$y=\frac{1}{1/2-t}$ blows up at $t=\tfrac12$.`, 'Interval of existence'),
      nq('application', r`Picard iteration for $y'=y$, $y(0)=1$ starting from $y_0=1$: what is $y_2(1)$?`, 2.5, 0, r`$y_1=1+t$, $y_2=1+t+\tfrac{t^2}2$; at $t=1$: 2.5.`, 'Picard iteration'),
      nq('application', r`On what interval around $t=1$ is $y'+\frac{1}{t-3}y=t$, $y(1)=0$ guaranteed a unique solution? Give its right endpoint.`, 3, 0, r`$p=\frac1{t-3}$ is continuous on $(-\infty,3)$, which contains $t=1$.`, 'Linear equations'),
      mc('concept', 'Which initial-value problem is guaranteed a unique solution near the start?', [
        [r`$y'=t^2+y^2$, $y(0)=0$`, 'Correct: f and f_y are continuous everywhere.'],
        [r`$y'=\sqrt{y}$, $y(0)=0$`, r`$f_y=\tfrac1{2\sqrt y}$ fails at 0.`],
        [r`$y'=3y^{2/3}$, $y(0)=0$`, 'Has several solutions.'],
        [r`$y'=|y|^{1/2}$, $y(0)=0$`, 'Same problem at 0.'],
      ], 'Check f and ∂f/∂y at the initial point.', 'Applying the theorem', 2),
      mc('transfer', 'Water drains from a tank by Torricelli’s law h′ = −k√h. You find the tank empty. Can the ODE tell you when it emptied?', [
        ['No: the solution h = 0 and solutions that reached 0 earlier all pass through the same state, so uniqueness fails at h = 0', 'Correct.'],
        ['Yes, by running the ODE backwards', 'Backwards from h = 0 there are infinitely many solutions.'],
        ['Yes, it emptied at t = 0', 'Not determined.'],
        ['The ODE has no solutions', 'It has many.'],
      ], 'Non-uniqueness destroys backward prediction.', 'Non-uniqueness in practice', 3),
      mc('interpretation', 'Solution curves of y′ = t − y drawn by a computer never cross. Is that a coincidence?', [
        ['No: f = t − y is smooth, so solutions are unique and cannot cross', 'Correct.'],
        ['Yes, it depends on the plot range', 'It holds everywhere.'],
        ['They cross but the plot hides it', 'Uniqueness forbids it.'],
        ['Curves of every ODE never cross', 'They can when uniqueness fails.'],
      ], 'Uniqueness = no crossing.', 'Non-crossing'),
    ],
  },
];
