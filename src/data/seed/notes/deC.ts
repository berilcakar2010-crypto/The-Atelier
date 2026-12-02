import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Differential Equations Units 4 and 5: phase portraits and stability; Laplace transforms. */
export const deC: NoteSpec[] = [
  {
    id: 'de-u4-4-1',
    title: 'The Phase Plane',
    core: r`An **autonomous** planar system
$$x'=f(x,y),\qquad y'=g(x,y)$$
assigns a velocity vector to every point of the $(x,y)$ plane. A solution traces a **trajectory** (orbit) through this field. The picture of many trajectories is the **phase portrait**.

Tools for sketching:
- **Equilibria**: points where $f=g=0$. A solution that starts there stays there.
- **Nullclines**: the curve $f=0$, where motion is purely vertical, and $g=0$, where it is purely horizontal. Equilibria are where nullclines of different types cross.
- **Slope of trajectories**: $\dfrac{dy}{dx}=\dfrac{g}{f}$. Sometimes this separable equation gives the orbits exactly.

Because solutions are unique, **trajectories never cross**. A closed trajectory means a **periodic** solution.`,
    terms: [
      ['Phase plane', 'The plane of the state variables, with time left implicit.'],
      ['Trajectory', 'The curve traced by one solution.'],
      ['Nullcline', r`A curve where $x'=0$ or $y'=0$.`],
      ['Equilibrium', r`A point with $x'=y'=0$.`],
    ],
    math: [[r`\frac{dy}{dx}=\frac{g(x,y)}{f(x,y)}`, 'Trajectory slope, independent of time.']],
    example: {
      title: 'Predators and prey',
      q: r`Find the equilibria of the Lotka–Volterra system $x'=x(3-y)$, $y'=y(x-2)$ (prey $x$, predators $y$).`,
      a: r`$x'=0$ when $x=0$ or $y=3$; $y'=0$ when $y=0$ or $x=2$. The equilibria are $(0,0)$ and $(2,3)$. Around $(2,3)$ the trajectories are closed curves: prey peaks, then predators peak, then both fall, again and again.`,
    },
    pitfall: ['A trajectory in the phase plane is the graph of a solution against time.', r`It shows $y$ against $x$; time is a parameter along the curve. Two solutions on the same trajectory differ only by a shift in time.`],
    extension: ['Vito Volterra and the fish', r`Volterra built his predator–prey model to explain why predatory fish increased in the Adriatic when fishing paused during the First World War. Lotka had found the same equations for chemical reactions.`],
    checks: [
      { p: r`Find the equilibrium of $x'=x-y$, $y'=x+y-2$. Give its $x$-coordinate.`, hint: r`$x=y$ and $x+y=2$.`, num: 1, tol: 0, why: r`$(1,1)$.` },
      { p: r`For $x'=y$, $y'=-x$, what is $y'$ at the point $(1,2)$?`, hint: 'Substitute.', num: -1, tol: 0, why: r`$y'=-x=-1$.` },
    ],
    qs: [
      nq('application', r`At the nonzero equilibrium of $x'=x(3-y)$, $y'=y(x-2)$, how many predators $y$ are there?`, 3, 0, r`$x'=0$ with $x\ne0$ needs $y=3$.`, 'Equilibria'),
      nq('application', r`How many equilibria does $x'=x(1-x-y)$, $y'=y(0.5-y)$ have?`, 4, 0, r`$y=0$ or $0.5$; $x=0$ or $x=1-y$: $(0,0),(1,0),(0,0.5),(0.5,0.5)$.`, 'Nullclines'),
      nq('application', r`For $x'=y$, $y'=-x$, what is the slope $dy/dx$ of the trajectory through $(3,4)$?`, -0.75, 0.001, r`$dy/dx=-x/y=-3/4$; the orbits are circles.`, 'Trajectory slope'),
      mc('concept', 'Why can two trajectories of an autonomous system never cross?', [
        ['At the crossing point there would be two solutions with the same initial value', 'Correct: uniqueness forbids it.'],
        ['Because the vector field is continuous', 'Continuity alone does not give uniqueness.'],
        ['They can cross at equilibria', 'Trajectories only approach equilibria, never pass through them.'],
        ['Because time runs forward', 'The reason is uniqueness.'],
      ], 'Uniqueness of solutions means trajectories cannot cross.', 'Uniqueness'),
      mc('transfer', r`A pendulum obeys $\theta'=\omega$, $\omega'=-\sin\theta$. What is the equilibrium $(\pi,0)$?`, [
        ['The pendulum balanced upside down', r`Correct: angle $\pi$, at rest.`],
        ['The pendulum hanging straight down', r`That is $(0,0)$.`],
        ['The pendulum spinning at constant speed', r`Equilibria have $\omega=0$.`],
        ['It is not an equilibrium', r`$\sin\pi=0$.`],
      ], 'Equilibria are rest states of the physical system.', 'Pendulum phase plane'),
      mc('interpretation', 'A trajectory in the phase plane is a closed loop. What does that mean for the solution?', [
        ['It is periodic: the state repeats exactly', 'Correct.'],
        ['It approaches an equilibrium', 'A closed loop never reaches a point.'],
        ['It stops after one loop', 'An autonomous solution keeps going.'],
        ['It is chaotic', 'Planar autonomous systems cannot be chaotic.'],
      ], 'Closed orbits are periodic solutions.', 'Periodic orbits'),
    ],
  },
  {
    id: 'de-u4-4-2',
    title: 'Classification of Equilibria',
    core: r`For a linear system $\mathbf x'=A\mathbf x$ in the plane, the origin’s type depends only on $T=\operatorname{tr}A$ and $D=\det A$, because the eigenvalues solve $\lambda^2-T\lambda+D=0$.
- $D<0$: real eigenvalues of opposite sign, a **saddle** (always unstable).
- $D>0$ and $T^2>4D$: real eigenvalues of the same sign, a **node**; stable if $T<0$, unstable if $T>0$.
- $D>0$ and $T^2<4D$: complex eigenvalues, a **spiral**; stable if $T<0$, unstable if $T>0$.
- $D>0$, $T=0$: purely imaginary eigenvalues, a **centre** (closed orbits).
- $T^2=4D$: a repeated eigenvalue, a **degenerate node** or **star** on the boundary between nodes and spirals.

The **trace–determinant plane** shows all of this at once, with the parabola $T^2=4D$ separating nodes from spirals.`,
    terms: [
      ['Saddle', 'Two straight-line directions, one in and one out; all other orbits pass by.'],
      ['Node', 'All orbits enter (or leave) the equilibrium without turning around it.'],
      ['Spiral', 'Orbits wind around the equilibrium while approaching or leaving it.'],
      ['Centre', 'Orbits are closed curves around the equilibrium.'],
    ],
    math: [[r`\lambda=\tfrac12\left(T\pm\sqrt{T^2-4D}\right)`, 'Eigenvalues from trace and determinant.']],
    example: {
      title: 'Read the type from two numbers',
      q: r`Classify the origin for $A=\begin{pmatrix}-1&-4\\1&-1\end{pmatrix}$.`,
      a: r`$T=-2$, $D=1+4=5$, $T^2-4D=4-20<0$: a **stable spiral**. The eigenvalues are $-1\pm2i$.`,
    },
    pitfall: [r`A positive trace means unstable, so a negative trace means stable.`, r`Not if $D<0$: a saddle is unstable whatever the trace. Stability needs $T<0$ **and** $D>0$.`],
    extension: ['Bifurcations', r`Moving a parameter moves the point $(T,D)$. Crossing $D=0$ creates or destroys equilibria; crossing $T=0$ with $D>0$ turns a stable spiral into an unstable one. That second crossing is where oscillations are born (a Hopf bifurcation).`],
    checks: [
      { p: r`Find $\det A$ for $A=\begin{pmatrix}2&1\\1&-3\end{pmatrix}$. (Negative means saddle.)`, hint: r`$ad-bc$.`, num: -7, tol: 0, why: r`$-6-1=-7$: a saddle.` },
      { p: r`Find $T^2-4D$ for $A=\begin{pmatrix}-3&1\\1&-3\end{pmatrix}$.`, hint: r`$T=-6$, $D=8$.`, num: 4, tol: 0, why: r`$36-32=4>0$: a stable node.` },
    ],
    qs: [
      nq('application', r`For $A=\begin{pmatrix}-1&k\\1&-1\end{pmatrix}$, above which value of $k$ is the origin a saddle?`, 1, 0, r`$D=1-k<0$ for $k>1$.`, 'Saddles'),
      nq('application', r`Compute $T^2-4D$ for $A=\begin{pmatrix}0&1\\-4&-1\end{pmatrix}$.`, -15, 0, r`$T=-1$, $D=4$: $1-16=-15<0$, a stable spiral.`, 'Spirals'),
      nq('application', r`For $x''+bx'+4x=0$ ($b>0$), at which $b$ does the origin change from a spiral to a node?`, 4, 0, r`$T=-b$, $D=4$; $T^2=4D$ gives $b^2=16$.`, 'Node–spiral boundary'),
      mc('concept', r`$\det A<0$. What can you say for sure?`, [
        ['The origin is a saddle and unstable', 'Correct: the eigenvalues have opposite signs.'],
        ['The origin is stable if the trace is negative', 'A saddle is never stable.'],
        ['The origin is a spiral', 'Negative determinant gives real eigenvalues.'],
        ['Nothing without the eigenvectors', 'The determinant alone decides this case.'],
      ], 'Negative determinant = saddle.', 'Trace–determinant plane'),
      mc('transfer', r`Two neurons inhibit each other: $\mathbf x'=\begin{pmatrix}-1&-2\\-2&-1\end{pmatrix}\mathbf x$ (deviations from a symmetric state). What happens?`, [
        ['A saddle: one neuron wins and the other is suppressed', r`Correct: eigenvalues $1$ (direction $(1,-1)$) and $-3$.`],
        ['Both settle back to the symmetric state', r`$D=1-4<0$.`],
        ['They oscillate', 'The eigenvalues are real.'],
        ['Both activities grow together', r`The growing direction is $(1,-1)$: one up, one down.`],
      ], 'Mutual inhibition makes the symmetric state a saddle: winner-take-all.', 'Neural competition', 3),
      mc('interpretation', r`A linear model has $T=0$, $D=2$, so it predicts a centre. Why are modellers wary of that prediction?`, [
        ['A tiny change in the model can push T slightly positive or negative, turning the centre into a spiral', 'Correct: centres are not robust.'],
        ['Centres are always unstable', 'Centres are stable but not asymptotically stable.'],
        ['D = 2 is too large', 'The size of D is not the issue.'],
        ['Linear models cannot have closed orbits', 'They can: centres.'],
      ], 'Centres sit on a boundary of the trace–determinant plane.', 'Structural stability'),
    ],
  },
  {
    id: 'de-u4-4-3',
    title: 'Linearisation of Nonlinear Systems',
    core: r`Near an equilibrium $(x_0,y_0)$ of $x'=f(x,y)$, $y'=g(x,y)$, write $u=x-x_0$, $v=y-y_0$. Taylor’s theorem gives
$$\begin{pmatrix}u\\v\end{pmatrix}'\approx J\begin{pmatrix}u\\v\end{pmatrix},\qquad J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}_{(x_0,y_0)}.$$
$J$ is the **Jacobian matrix**. Classify $J$ as in the linear case.

**When to trust it.** If no eigenvalue of $J$ has zero real part (a **hyperbolic** equilibrium), the nonlinear portrait near the equilibrium looks like the linear one: saddles stay saddles, stable spirals stay stable spirals (Hartman–Grobman theorem). If $J$ predicts a **centre**, the linearisation cannot decide: the nonlinear terms may turn it into a slow spiral either way.

A classic application is the **SIR epidemic model** (Kermack and McKendrick, 1927):
$$S'=-\beta SI,\qquad I'=\beta SI-\gamma I.$$
Linearising $I'$ at the disease-free state $S=S_0$, $I=0$ gives $I'\approx(\beta S_0-\gamma)I$. The epidemic grows if $R_0=\beta S_0/\gamma>1$.`,
    terms: [
      ['Jacobian matrix', 'The matrix of first partial derivatives of the right-hand side.'],
      ['Hyperbolic equilibrium', 'No eigenvalue of the Jacobian has zero real part.'],
      ['Basic reproduction number', r`$R_0=\beta S_0/\gamma$: new infections caused by one case in a susceptible population.`],
    ],
    math: [[r`J=\begin{pmatrix}\partial f/\partial x&\partial f/\partial y\\ \partial g/\partial x&\partial g/\partial y\end{pmatrix}`, 'Evaluate at the equilibrium.']],
    example: {
      title: 'The damped pendulum',
      q: r`Classify the equilibria $(0,0)$ and $(\pi,0)$ of $\theta'=\omega$, $\omega'=-\sin\theta-0.5\,\omega$.`,
      a: r`$J=\begin{pmatrix}0&1\\-\cos\theta&-0.5\end{pmatrix}$. At $(0,0)$: $T=-0.5$, $D=1$, $T^2<4D$, a **stable spiral** (swinging that dies down). At $(\pi,0)$: $D=-1$, a **saddle** (the balanced-upside-down position).`,
    },
    pitfall: ['If the linearisation is a centre, the nonlinear system has closed orbits.', r`Not necessarily. $x'=-y+x(x^2+y^2)$, $y'=x+y(x^2+y^2)$ has a centre as its linearisation, yet every orbit spirals outwards. Closed orbits need an extra argument, such as a conserved quantity.`],
    extension: ['Epidemic thresholds in practice', r`$R_0$ for measles is often quoted between 12 and 18, which is why very high vaccination coverage is needed: vaccination lowers the effective $S_0$ until $\beta S_0/\gamma<1$.`],
    checks: [
      { p: r`For $x'=x(3-y)$, $y'=y(x-2)$, find $\det J$ at $(2,3)$.`, hint: r`$J=\begin{pmatrix}3-y&-x\\y&x-2\end{pmatrix}$.`, num: 6, tol: 0, why: r`$J=\begin{pmatrix}0&-2\\3&0\end{pmatrix}$, $D=6$, $T=0$: a linear centre.` },
      { p: r`SIR with $\beta=0.5$, $\gamma=0.25$, $S_0=1$ (fractions). Find $R_0$.`, hint: r`$\beta S_0/\gamma$.`, num: 2, tol: 0, why: r`$0.5/0.25=2>1$: the epidemic grows.` },
    ],
    qs: [
      nq('application', r`For $x'=x(3-x-2y)$, $y'=y(2-x-y)$, find $\det J$ at the coexistence equilibrium $(1,1)$.`, -1, 0, r`$J=\begin{pmatrix}3-2x-2y&-2x\\-y&2-x-2y\end{pmatrix}=\begin{pmatrix}-1&-2\\-1&-1\end{pmatrix}$, $D=1-2=-1$: a saddle.`, 'Competing species'),
      nq('application', r`SIR with $\beta=0.3$/day, $\gamma=0.1$/day, $S_0=1$. Early on, how many days does the number infected take to double?`, 3.466, 0.01, r`$I'\approx0.2I$, so the doubling time is $\ln2/0.2\approx3.47$ days.`, 'Epidemic growth'),
      nq('application', r`A pendulum with $g/L=9.8\ \mathrm{s^{-2}}$ swings with small amplitude. Linearise $\theta''=-(g/L)\sin\theta$ and give the period in seconds.`, 2.0071, 0.002, r`$\sin\theta\approx\theta$ gives $\omega=\sqrt{9.8}$; period $2\pi/\sqrt{9.8}\approx2.007$ s.`, 'Small oscillations'),
      mc('concept', 'When does the linearisation reliably predict the type of a nonlinear equilibrium?', [
        ['When no eigenvalue of the Jacobian has zero real part', 'Correct: hyperbolic equilibria.'],
        ['Always', 'Centres and zero eigenvalues are exceptions.'],
        ['Only when the system is polynomial', 'Smoothness is what matters, not the formula type.'],
        ['Only for saddles', 'Nodes and spirals are also preserved.'],
      ], 'Hartman–Grobman: hyperbolic equilibria keep their linear type.', 'Hartman–Grobman', 3),
      mc('transfer', r`An outbreak has $R_0=2.5$. Roughly what fraction of the population must be immune to stop growth?`, [
        ['60 %', r`Correct: need $R_0S<1$, so $S<0.4$.`],
        ['25 %', r`Then $R_0S=1.875>1$.`],
        ['40 %', r`That is the susceptible fraction allowed, not the immune one.`],
        ['100 %', 'Any fraction above 1 − 1/R₀ is enough.'],
      ], 'Herd-immunity threshold 1 − 1/R₀ comes from the linearised growth rate.', 'Herd immunity'),
      mc('interpretation', r`For the Lotka–Volterra model the Jacobian at $(2,3)$ has eigenvalues $\pm i\sqrt6$. What can you conclude from linearisation alone?`, [
        ['Nothing definite about closed orbits; another argument is needed', 'Correct: a linear centre is not hyperbolic.'],
        ['The orbits are certainly closed', 'True for this model, but proved by a conserved quantity.'],
        ['The equilibrium is a stable spiral', 'The real parts are zero, not negative.'],
        ['The equilibrium is a saddle', r`$D>0$.`],
      ], 'Centres need more than linearisation.', 'Limits of linearisation'),
    ],
  },
  {
    id: 'de-u4-4-4',
    title: 'Stability and Lyapunov Functions',
    core: r`An equilibrium is
- **stable** if solutions that start close stay close;
- **asymptotically stable** if, in addition, they approach it;
- **unstable** otherwise.

For a linear system, the origin is asymptotically stable exactly when every eigenvalue has negative real part.

When linearisation fails, use a **Lyapunov function**: a function $V(x,y)$ with $V(0,0)=0$ and $V>0$ elsewhere near the origin, like an energy or a bowl. Along solutions,
$$\dot V=\nabla V\cdot(f,g)=V_xf+V_yg.$$
- If $\dot V\le0$, the equilibrium is **stable**: solutions cannot climb the bowl.
- If $\dot V<0$ away from the origin, it is **asymptotically stable**.

No solving is needed. The hard part is finding $V$: energy, or a quadratic $ax^2+by^2$ with $a,b$ chosen to cancel cross terms, are good first tries.`,
    terms: [
      ['Asymptotic stability', 'Nearby solutions converge to the equilibrium.'],
      ['Lyapunov function', r`A positive definite $V$ that does not increase along solutions.`],
      ['Positive definite', r`$V(0)=0$ and $V>0$ elsewhere.`],
    ],
    math: [[r`\dot V=\frac{\partial V}{\partial x}f+\frac{\partial V}{\partial y}g`, 'Rate of change of V along trajectories.']],
    example: {
      title: 'Where linearisation is silent',
      q: r`Show that the origin of $x'=-x^3$, $y'=-y^3$ is asymptotically stable.`,
      a: r`The Jacobian at $0$ is the zero matrix, so linearisation says nothing. Take $V=x^2+y^2$: $\dot V=2x(-x^3)+2y(-y^3)=-2x^4-2y^4<0$ away from the origin. So the origin is asymptotically stable.`,
    },
    pitfall: [r`If my $V$ has $\dot V>0$ somewhere, the equilibrium is unstable.`, r`A failed $V$ proves nothing. Another function may work. Lyapunov’s theorem gives sufficient conditions, not necessary ones.`],
    extension: ['Energy landscapes in the brain', r`Hopfield networks store memories as minima of an energy function that never increases as the network updates. Like a Lyapunov function, it guarantees that the network settles into a stored pattern instead of wandering.`],
    checks: [
      { p: r`For $x'=-x^3$, $y'=-y^3$ and $V=x^2+y^2$, find $\dot V$ at $(1,1)$.`, hint: r`$-2x^4-2y^4$.`, num: -4, tol: 0, why: r`$-2-2=-4$.` },
      { p: r`For $x'=-2x+y$, $y'=-x-2y$ and $V=x^2+y^2$, find $\dot V$ at $(1,2)$.`, hint: r`$\dot V=-4x^2-4y^2$.`, num: -20, tol: 0, why: r`The cross terms cancel; $-4-16=-20$.` },
    ],
    qs: [
      nq('application', r`For $x'=-x-2y$, $y'=x-y$ and $V=x^2+2y^2$, find $\dot V$ at $(1,1)$.`, -6, 0, r`$\dot V=2x(-x-2y)+4y(x-y)=-2x^2-4y^2=-6$.`, 'Quadratic Lyapunov functions'),
      nq('application', r`A damped pendulum $\theta'=\omega$, $\omega'=-\sin\theta-0.2\omega$ has energy $E=\tfrac12\omega^2+1-\cos\theta$. Find $\dot E$ when $\omega=1$.`, -0.2, 0.001, r`$\dot E=\omega\omega'+\sin\theta\,\theta'=-0.2\omega^2=-0.2$.`, 'Energy as a Lyapunov function'),
      nq('application', r`For $x'=-2x+ky$, $y'=x-y$, above which $k$ does the origin lose stability?`, 2, 0, r`$T=-3<0$; $D=2-k$ must be positive, so stability is lost at $k=2$.`, 'Linear stability'),
      mc('concept', r`You find $V$ positive definite with $\dot V\le0$, and $\dot V=0$ along a whole line. What does Lyapunov’s theorem give directly?`, [
        ['Stability, but not necessarily asymptotic stability', r`Correct: asymptotic stability needs $\dot V<0$ (or an extra argument such as LaSalle’s principle).`],
        ['Asymptotic stability', r`$\dot V$ is only non-positive.`],
        ['Instability', r`$\dot V\le0$ rules that out.`],
        ['Nothing', 'Stability follows.'],
      ], 'Strict decrease gives convergence; non-strict gives stability.', 'Lyapunov theorem', 3),
      mc('transfer', 'A Hopfield network has an energy that decreases with every update. What does this guarantee?', [
        ['The network settles into a local energy minimum, a stored pattern', 'Correct: energy acts as a Lyapunov function.'],
        ['It finds the global minimum', 'It may stop in any local minimum.'],
        ['It oscillates between patterns', 'Decreasing energy rules out cycles.'],
        ['It learns new patterns', 'Settling is recall, not learning.'],
      ], 'A function that always decreases forbids cycles.', 'Lyapunov functions in networks'),
      mc('interpretation', r`All eigenvalues of the Jacobian at an equilibrium have real parts $-0.01$ and $-3$. What do you expect?`, [
        ['Asymptotically stable, but slow to settle along one direction', 'Correct: the −0.01 mode decays very slowly.'],
        ['Unstable', 'Both real parts are negative.'],
        ['Neutrally stable', 'Strictly negative real parts give asymptotic stability.'],
        ['Fast convergence in all directions', 'The slowest mode sets the timescale.'],
      ], 'The eigenvalue closest to zero sets the recovery time.', 'Timescales of recovery'),
    ],
  },
  {
    id: 'de-u4-4-5',
    title: 'Limit Cycles',
    core: r`A **limit cycle** is an isolated closed orbit: nearby trajectories spiral towards it (stable) or away from it (unstable). Unlike the closed orbits of a centre, its amplitude does not depend on where you start. Heartbeats, circadian clocks and spiking neurons are limit cycles.

A model example in polar coordinates: $r'=r(1-r^2)$, $\theta'=1$. Orbits inside $r=1$ grow, orbits outside shrink, so the circle $r=1$ is a stable limit cycle.

Tools:
- **Poincaré–Bendixson theorem.** In the plane, if a trajectory stays in a closed bounded region that contains no equilibrium, it approaches a closed orbit.
- **Bendixson’s criterion.** If $f_x+g_y$ (the divergence) has one sign throughout a simply connected region, there is no closed orbit in it.
- **Hopf bifurcation.** When a stable spiral’s eigenvalues cross the imaginary axis as a parameter changes, a small limit cycle is often born, with amplitude growing like $\sqrt{\mu}$.

The **van der Pol oscillator** $x''-\mu(1-x^2)x'+x=0$ (1926) has negative damping for small $|x|$ and positive damping for large $|x|$, so it settles on a cycle; for small $\mu$ its amplitude is close to $2$. FitzHugh (1961) simplified the Hodgkin–Huxley model of the nerve impulse (1952) to a van der Pol–like system: steady current pushes it through a Hopf bifurcation into repetitive spiking.`,
    terms: [
      ['Limit cycle', 'An isolated periodic orbit.'],
      ['Poincaré–Bendixson theorem', 'Trapped planar trajectories with no equilibrium approach a closed orbit.'],
      ['Bendixson’s criterion', 'Divergence of one sign rules out closed orbits.'],
      ['Hopf bifurcation', 'Birth of a limit cycle as complex eigenvalues cross the imaginary axis.'],
    ],
    math: [
      [r`r'=r(1-r^2),\quad\theta'=1`, 'A stable limit cycle at r = 1.'],
      [r`x''-\mu(1-x^2)\,x'+x=0`, 'The van der Pol oscillator.'],
    ],
    example: {
      title: 'Converging to the cycle',
      q: r`Solve $r'=r(1-r^2)$ with $r(0)=0.5$.`,
      a: r`Put $u=r^{-2}$: $u'=-2u+2$, so $u=1+3e^{-2t}$ and $r=(1+3e^{-2t})^{-1/2}$. Then $r(1)\approx0.843$, and $r\to1$ as $t\to\infty$ whatever $r(0)>0$ is.`,
    },
    pitfall: ['A limit cycle is the same as a centre’s closed orbit.', 'A centre has a continuous family of closed orbits, each with its own amplitude. A limit cycle is isolated, and solutions converge to it, so its amplitude is set by the system, not the start.'],
    extension: ['Why the plane is special', r`Poincaré–Bendixson rules out chaos in planar autonomous systems. In three dimensions it fails: the Lorenz system (1963) has bounded trajectories that never settle into an equilibrium or a cycle.`],
    checks: [
      { p: r`What is the radius of the limit cycle of $r'=r(4-r^2)$?`, hint: r`$r'=0$ with $r>0$.`, num: 2, tol: 0, why: r`$r^2=4$.` },
      { p: r`Compute the divergence $f_x+g_y$ of $x'=-x+y^2$, $y'=-y+x^2$.`, hint: r`$\partial_x(-x+y^2)+\partial_y(-y+x^2)$.`, num: -2, tol: 0, why: r`$-1-1=-2<0$ everywhere, so there are no closed orbits.` },
    ],
    qs: [
      nq('application', r`For $r'=r(1-r^2)$ with $r(0)=0.5$, find $r(1)$.`, 0.8434, 0.001, r`$r=(1+3e^{-2t})^{-1/2}$; at $t=1$: $(1.406)^{-1/2}\approx0.843$.`, 'Approach to a limit cycle'),
      nq('application', r`For the van der Pol oscillator with small $\mu>0$, what is the approximate amplitude of the limit cycle?`, 2, 0.05, r`Averaging gives amplitude $2$, independent of the start.`, 'Van der Pol'),
      nq('application', r`For $r'=r(\mu-r^2)$, $\theta'=1$ with $\mu=0.25$, what is the radius of the limit cycle?`, 0.5, 0.001, r`$r=\sqrt\mu=0.5$: the cycle grows like $\sqrt\mu$ after the Hopf bifurcation at $\mu=0$.`, 'Hopf bifurcation'),
      mc('concept', r`For $x'=y$, $y'=-x-y-x^2y$, the divergence is $f_x+g_y=-1-x^2$. What does Bendixson’s criterion say?`, [
        ['There are no closed orbits anywhere in the plane', 'Correct: the divergence is always negative.'],
        ['There is exactly one limit cycle', 'The criterion only rules cycles out.'],
        ['Every orbit is closed', 'The opposite.'],
        ['Nothing, because the divergence is not constant', 'It only needs a fixed sign.'],
      ], 'Fixed-sign divergence forbids closed orbits.', 'Bendixson’s criterion', 3),
      mc('transfer', 'Increasing a steady input current makes a model neuron switch from resting to firing regularly, with spikes of roughly fixed size. What is happening mathematically?', [
        ['The resting equilibrium loses stability and a stable limit cycle appears', 'Correct: repetitive firing is a limit cycle.'],
        ['The neuron reaches a new equilibrium', 'An equilibrium would mean constant voltage.'],
        ['The neuron becomes chaotic', 'Regular spikes are periodic.'],
        ['A centre appears', 'Spike size would then depend on the start.'],
      ], 'Onset of oscillation via a bifurcation to a limit cycle.', 'Neural oscillations'),
      mc('interpretation', 'Two copies of an oscillator start from very different states but end up with the same amplitude and period. What does this suggest?', [
        ['The oscillation is a stable limit cycle', 'Correct: amplitude set by the system.'],
        ['The system is linear', 'Linear oscillations keep their starting amplitude.'],
        ['The system has a centre', 'Centres remember the start.'],
        ['The system is chaotic', 'Chaos would make them diverge.'],
      ], 'Limit cycles forget initial conditions.', 'Robust oscillations'),
    ],
  },
  {
    id: 'de-u5-5-1',
    title: 'The Laplace Transform',
    core: r`The **Laplace transform** of $f(t)$, $t\ge0$, is
$$F(s)=\mathcal L\{f\}(s)=\int_0^\infty e^{-st}f(t)\,dt.$$
It exists for $s$ large enough when $f$ is piecewise continuous and of **exponential order** ($|f(t)|\le Me^{ct}$).

A short table, built from the definition:
| $f(t)$ | $F(s)$ |
|---|---|
| $1$ | $1/s$ |
| $t^n$ | $n!/s^{n+1}$ |
| $e^{at}$ | $1/(s-a)$ |
| $\cos bt$ | $s/(s^2+b^2)$ |
| $\sin bt$ | $b/(s^2+b^2)$ |

Rules:
- **Linearity**: $\mathcal L\{af+bg\}=aF+bG$.
- **First shift**: $\mathcal L\{e^{at}f(t)\}=F(s-a)$.
- **Derivative of the transform**: $\mathcal L\{tf(t)\}=-F'(s)$.`,
    terms: [
      ['Laplace transform', r`$F(s)=\int_0^\infty e^{-st}f(t)\,dt$.`],
      ['Exponential order', r`$|f(t)|\le Me^{ct}$ for large $t$.`],
      ['First shifting theorem', r`Multiplying by $e^{at}$ shifts $F$ to $F(s-a)$.`],
    ],
    math: [[r`\mathcal L\{e^{at}\}=\int_0^\infty e^{-(s-a)t}\,dt=\frac{1}{s-a},\quad s>a`, 'The key computation.']],
    example: {
      title: 'Using the table',
      q: r`Find $\mathcal L\{3-2e^{-t}+\sin2t\}$.`,
      a: r`By linearity, $\dfrac3s-\dfrac{2}{s+1}+\dfrac{2}{s^2+4}$.`,
    },
    pitfall: [r`$\mathcal L\{fg\}=\mathcal L\{f\}\,\mathcal L\{g\}$.`, r`The transform of a product is not the product of transforms. Products of transforms correspond to **convolutions**.`],
    extension: ['Where Laplace came from', r`Laplace used integrals of this kind in probability around 1780. Heaviside’s operational calculus for telegraph equations (1890s) was later justified by the transform, which is why engineers still think of $s$ as “the derivative”.`],
    checks: [
      { p: r`Find $\mathcal L\{e^{2t}\}$ at $s=5$.`, hint: r`$1/(s-2)$.`, num: 0.3333, tol: 0.001, why: r`$1/3$.` },
      { p: r`Find $\mathcal L\{t^2\}$ at $s=1$.`, hint: r`$2!/s^3$.`, num: 2, tol: 0, why: r`$2/1=2$.` },
    ],
    qs: [
      nq('application', r`Find $\mathcal L\{te^{-t}\}$ at $s=1$.`, 0.25, 0.001, r`$\mathcal L\{t\}=1/s^2$; shifting gives $1/(s+1)^2=1/4$.`, 'First shift'),
      nq('application', r`Evaluate $\int_0^\infty e^{-2t}\cos3t\,dt$.`, 0.15385, 0.0005, r`This is $\mathcal L\{\cos3t\}(2)=2/(4+9)=2/13\approx0.1538$.`, 'Transforms as integrals'),
      nq('application', r`Find $\mathcal L\{\cosh3t\}$ at $s=5$.`, 0.3125, 0.001, r`$\cosh3t=\tfrac12(e^{3t}+e^{-3t})$, so $\tfrac12\left(\tfrac1{s-3}+\tfrac1{s+3}\right)=\tfrac{s}{s^2-9}=5/16$.`, 'Linearity'),
      mc('concept', r`Which function has no Laplace transform?`, [
        [r`$e^{t^2}$`, r`Correct: it grows faster than any $e^{ct}$.`],
        [r`$t^{10}$`, 'Polynomials are of exponential order.'],
        [r`$e^{5t}\cos t$`, r`Exponential order 5.`],
        ['A step that jumps from 0 to 1 at t = 3', 'Piecewise continuous functions are fine.'],
      ], 'The transform needs exponential order.', 'Existence'),
      mc('transfer', r`Find $\mathcal L\{e^{-t}\sin2t\}$.`, [
        [r`$\dfrac{2}{(s+1)^2+4}$`, r`Correct: shift $s\to s+1$.`],
        [r`$\dfrac{2}{(s-1)^2+4}$`, r`The factor is $e^{-t}$, so $a=-1$.`],
        [r`$\dfrac{1}{s+1}\cdot\dfrac{2}{s^2+4}$`, 'Transforms do not multiply.'],
        [r`$\dfrac{s+1}{(s+1)^2+4}$`, 'That is the cosine.'],
      ], 'Exponential factors shift the transform.', 'First shift'),
      mc('interpretation', r`$\mathcal L\{e^{3t}\}=1/(s-3)$ is valid only for $s>3$. Why?`, [
        [r`For $s\le3$ the integral $\int_0^\infty e^{(3-s)t}dt$ diverges`, 'Correct.'],
        [r`$1/(s-3)$ is negative for $s<3$`, 'Sign is not the problem; convergence is.'],
        ['Laplace transforms are only defined for s > 3', 'The threshold depends on f.'],
        ['It is valid for every s', 'The integral diverges for s ≤ 3.'],
      ], 'The transform lives to the right of the growth rate.', 'Region of convergence'),
    ],
  },
  {
    id: 'de-u5-5-2',
    title: 'Inverse Transforms',
    core: r`To go back from $F(s)$ to $f(t)$, rewrite $F$ as a sum of table entries. The inverse is unique for continuous functions.

**Partial fractions** handle rational $F=P/Q$ (degree of $P$ below that of $Q$):
- each simple factor $(s-a)$ gives $\dfrac{A}{s-a}\to Ae^{at}$; the **cover-up rule** finds $A$ by deleting the factor and setting $s=a$;
- a repeated factor $(s-a)^k$ gives terms up to $\dfrac{A_k}{(s-a)^k}\to A_k\dfrac{t^{k-1}}{(k-1)!}e^{at}$;
- an irreducible quadratic: **complete the square**, $s^2+2s+5=(s+1)^2+4$, and use the shifted cosine and sine.

The **poles** of $F$ (zeros of $Q$) predict the behaviour of $f$: a pole at $a$ gives $e^{at}$; a pair $\alpha\pm i\beta$ gives $e^{\alpha t}\cos\beta t$ and $e^{\alpha t}\sin\beta t$.`,
    terms: [
      ['Partial fractions', 'Splitting a rational function into simple pieces.'],
      ['Cover-up rule', r`For a simple pole $a$, $A=\big[(s-a)F(s)\big]_{s=a}$.`],
      ['Pole', r`A value of $s$ where $F$ becomes infinite.`],
    ],
    math: [[r`\frac{s+\alpha}{(s+\alpha)^2+\beta^2}\to e^{-\alpha t}\cos\beta t,\qquad \frac{\beta}{(s+\alpha)^2+\beta^2}\to e^{-\alpha t}\sin\beta t`, 'Shifted cosine and sine.']],
    example: {
      title: 'Cover-up in action',
      q: r`Invert $F(s)=\dfrac{s+5}{(s+1)(s+2)}$.`,
      a: r`Cover $(s+1)$ and set $s=-1$: $A=4/1=4$. Cover $(s+2)$ and set $s=-2$: $B=3/(-1)=-3$. So $f(t)=4e^{-t}-3e^{-2t}$.`,
    },
    pitfall: [r`$\dfrac{1}{(s+1)^2}$ inverts to $e^{-t}\cdot e^{-t}$.`, r`A double pole gives a factor of $t$: $\mathcal L^{-1}\{1/(s+1)^2\}=te^{-t}$.`],
    extension: ['Residues', r`For a simple pole the cover-up rule is the residue of $F(s)e^{st}$. Complex analysis turns the inverse transform into a sum of residues over all poles, which is why poles alone determine the time behaviour.`],
    checks: [
      { p: r`In $\dfrac{1}{(s-1)(s+2)}=\dfrac{A}{s-1}+\dfrac{B}{s+2}$, find $A$.`, hint: r`Cover up $(s-1)$ and set $s=1$.`, num: 0.3333, tol: 0.001, why: r`$A=1/3$.` },
      { p: r`$\mathcal L^{-1}\{6/s^4\}$ evaluated at $t=2$?`, hint: r`$3!/s^4\to t^3$.`, num: 8, tol: 0, why: r`$t^3$ at $2$ is $8$.` },
    ],
    qs: [
      nq('application', r`For $F=\dfrac{s+5}{(s+1)(s+2)}$, find $f(1)$.`, 1.0655, 0.001, r`$4e^{-1}-3e^{-2}\approx1.4715-0.4060=1.0655$.`, 'Partial fractions'),
      nq('application', r`Invert $F=\dfrac{s+1}{s^2+2s+5}$ and give $f(\pi/2)$.`, -0.2079, 0.001, r`$s^2+2s+5=(s+1)^2+4$, so $f=e^{-t}\cos2t$; $f(\pi/2)=-e^{-\pi/2}\approx-0.208$.`, 'Completing the square'),
      nq('application', r`Invert $F=\dfrac{1}{s^2(s+1)}$ and give $f(2)$.`, 1.1353, 0.001, r`$\tfrac1{s^2}-\tfrac1s+\tfrac1{s+1}\to t-1+e^{-t}$; $f(2)=1+e^{-2}\approx1.135$.`, 'Repeated factors'),
      mc('concept', r`What is $\mathcal L^{-1}\left\{\dfrac{1}{(s+1)^3}\right\}$?`, [
        [r`$\tfrac12t^2e^{-t}$`, r`Correct: $2!/s^3\to t^2$, then shift.`],
        [r`$t^2e^{-t}$`, r`Missing the $1/2!$.`],
        [r`$e^{-3t}$`, 'Powers of a factor are not exponents of t.'],
        [r`$te^{-t}$`, 'That is the double pole.'],
      ], 'Repeated poles give powers of t.', 'Repeated poles'),
      mc('transfer', r`A control engineer sees poles at $s=-0.5\pm4i$ in a system’s transfer function. What does the impulse response look like?`, [
        ['Ringing at about 4 rad/s that decays like e^(−0.5t)', 'Correct.'],
        ['Fast decay with no oscillation', 'Complex poles mean oscillation.'],
        ['Growing oscillation', 'The real part is negative.'],
        ['A constant', 'There is no pole at 0.'],
      ], 'Pole position gives decay rate and frequency.', 'Poles and behaviour'),
      mc('interpretation', r`$F(s)$ has a pole at $s=2$. What does it say about $f(t)$?`, [
        [r`$f$ contains a growing $e^{2t}$ term`, 'Correct.'],
        [r`$f(2)$ is infinite`, 'Poles are values of s, not t.'],
        ['f decays', 'A positive pole means growth.'],
        ['f oscillates', 'A real pole does not oscillate.'],
      ], 'Right-half-plane poles mean growth.', 'Reading poles'),
    ],
  },
  {
    id: 'de-u5-5-3',
    title: 'Solving Initial-Value Problems',
    core: r`The transform turns derivatives into multiplication by $s$, with the initial values built in. Integrating by parts,
$$\mathcal L\{y'\}=sY-y(0),\qquad \mathcal L\{y''\}=s^2Y-sy(0)-y'(0).$$

Method for $ay''+by'+cy=g(t)$:
1. Transform both sides.
2. Solve the algebraic equation for $Y(s)$:
$$Y=\frac{G(s)+\text{(terms from the initial values)}}{as^2+bs+c}.$$
3. Invert by partial fractions.

The factor $H(s)=\dfrac1{as^2+bs+c}$ is the **transfer function**. Its poles are the characteristic roots, which is why the same numbers govern both methods. Systems $\mathbf x'=A\mathbf x+\mathbf f$ work the same way, with $(sI-A)^{-1}$ in place of $H$.

The **final value theorem**: if all poles of $sY(s)$ have negative real part, $\lim_{t\to\infty}y(t)=\lim_{s\to0}sY(s)$.`,
    terms: [
      ['Transfer function', r`$H(s)=1/p(s)$: output over input with zero initial values.`],
      ['Final value theorem', r`$y(\infty)=\lim_{s\to0}sY(s)$, when the limit exists.`],
    ],
    math: [[r`\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)`, 'Initial values enter automatically.']],
    example: {
      title: 'Start to finish',
      q: r`Solve $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$ with the Laplace transform.`,
      a: r`$s^2Y-s+3(sY-1)+2Y=0$, so $Y=\dfrac{s+3}{(s+1)(s+2)}=\dfrac{2}{s+1}-\dfrac1{s+2}$, and $y=2e^{-t}-e^{-2t}$.`,
    },
    pitfall: [r`$\mathcal L\{y'\}=sY$.`, r`Only when $y(0)=0$. Forgetting $-y(0)$ is the most common error.`],
    extension: ['Why engineers like it', r`In circuits and control, inputs are switched on and off. The transform handles discontinuous inputs, and the transfer function separates the system from the input, so one $H(s)$ describes the response to every input.`],
    checks: [
      { p: r`Solve $y'+y=0$, $y(0)=4$ by Laplace and give $y(1)$.`, hint: r`$Y=4/(s+1)$.`, num: 1.4715, tol: 0.001, why: r`$y=4e^{-t}$; $4/e\approx1.4715$.` },
      { p: r`Solve $y''+y=0$, $y(0)=0$, $y'(0)=2$ and give $y(\pi/2)$.`, hint: r`$Y=2/(s^2+1)$.`, num: 2, tol: 0.001, why: r`$y=2\sin t$.` },
    ],
    qs: [
      nq('application', r`Solve $y'+2y=e^{-t}$, $y(0)=0$. Find $y(1)$.`, 0.2325, 0.001, r`$Y=\dfrac1{(s+1)(s+2)}$, $y=e^{-t}-e^{-2t}$; $0.3679-0.1353=0.2325$.`, 'First-order IVP'),
      nq('application', r`Solve $y''+y=1$, $y(0)=y'(0)=0$. Find $y(\pi)$.`, 2, 0.001, r`$Y=\dfrac1{s(s^2+1)}=\dfrac1s-\dfrac{s}{s^2+1}$, $y=1-\cos t$; $y(\pi)=2$.`, 'Second-order IVP'),
      nq('application', r`For $Y(s)=\dfrac{1}{s(s+2)}$, what is $\lim_{t\to\infty}y(t)$?`, 0.5, 0.001, r`Final value theorem: $\lim_{s\to0}sY=\tfrac12$. Check: $y=\tfrac12(1-e^{-2t})$.`, 'Final value theorem'),
      mc('concept', 'Why does the Laplace method not need a separate step to fit the initial conditions?', [
        [r`The transform of a derivative already contains $y(0)$ and $y'(0)$`, 'Correct.'],
        ['Because initial conditions are always zero', 'They need not be.'],
        ['Because the inverse transform ignores constants', 'Constants matter.'],
        ['Because it only finds particular solutions', 'It finds the full solution.'],
      ], 'Initial values enter through the derivative rule.', 'Initial values'),
      mc('transfer', r`An RC circuit obeys $RC\,v'+v=v_{\text{in}}(t)$, $v(0)=0$. What is its transfer function $V/V_{\text{in}}$?`, [
        [r`$\dfrac1{RCs+1}$`, 'Correct.'],
        [r`$RCs+1$`, 'That is the reciprocal.'],
        [r`$\dfrac{s}{RCs+1}$`, 'There is no derivative of the input.'],
        [r`$\dfrac{1}{RC}$`, 'The transfer function depends on s.'],
      ], 'H(s) = 1/p(s) with p from the left-hand side.', 'Transfer functions'),
      mc('interpretation', r`Why can’t the final value theorem be used for $Y=\dfrac{1}{s^2+1}$?`, [
        [r`$y=\sin t$ has no limit; the poles $\pm i$ are not in the left half-plane`, 'Correct.'],
        ['Because the limit of sY is 0, which is wrong', 'The theorem’s conditions fail, so its answer means nothing.'],
        ['Because Y has no pole at 0', 'That is not the condition.'],
        ['It can be used: the limit is 0', 'sin t does not tend to 0.'],
      ], 'Check the poles before using the final value theorem.', 'Conditions of the theorem', 3),
    ],
  },
  {
    id: 'de-u5-5-4',
    title: 'Step Functions and Impulses',
    core: r`**Switching.** The Heaviside step $u(t-a)$ is $0$ before $t=a$ and $1$ after. A signal switched on at $a$ and off at $b$ is $u(t-a)-u(t-b)$.

**Second shifting theorem.** Delaying a signal by $a$ multiplies its transform by $e^{-as}$:
$$\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s),\qquad \mathcal L\{u(t-a)\}=\frac{e^{-as}}{s}.$$

**Impulses.** The Dirac delta $\delta(t-a)$ models a kick concentrated at $t=a$ with total size $1$:
$$\int\delta(t-a)f(t)\,dt=f(a),\qquad \mathcal L\{\delta(t-a)\}=e^{-as}.$$
For $my''+cy'+ky=I\,\delta(t-a)$ the impulse $I$ makes the velocity jump by $I/m$ at $t=a$.

The **impulse response** $h(t)=\mathcal L^{-1}\{H(s)\}$ is the response to $\delta(t)$ from rest. It characterises the system completely.`,
    terms: [
      ['Heaviside function', r`$u(t-a)$: off before $a$, on after.`],
      ['Dirac delta', r`A unit impulse: $\int\delta(t-a)f(t)\,dt=f(a)$.`],
      ['Impulse response', r`$h=\mathcal L^{-1}\{H\}$, the response to $\delta(t)$ from rest.`],
    ],
    math: [[r`\mathcal L\{u(t-a)f(t-a)\}=e^{-as}F(s)`, 'Delay in t is multiplication by e^(−as).']],
    example: {
      title: 'Switching on a source',
      q: r`Solve $y'+y=u(t-1)$, $y(0)=0$.`,
      a: r`$(s+1)Y=e^{-s}/s$, so $Y=e^{-s}\Big(\dfrac1s-\dfrac1{s+1}\Big)$ and $y=u(t-1)\big(1-e^{-(t-1)}\big)$. Nothing happens until $t=1$; then $y$ rises towards $1$. For example $y(2)=1-e^{-1}\approx0.632$.`,
    },
    pitfall: [r`$\mathcal L\{u(t-2)\,t\}=e^{-2s}/s^2$.`, r`The function must be written in terms of $t-2$ first: $t=(t-2)+2$, so the transform is $e^{-2s}\left(\dfrac1{s^2}+\dfrac2s\right)$.`],
    extension: ['Spikes as deltas', r`Neuroscientists model a spike train as a sum of deltas $\sum_k\delta(t-t_k)$. Feeding it into a synapse model gives a sum of shifted impulse responses, one post-synaptic potential per spike.`],
    checks: [
      { p: r`Find $\mathcal L\{u(t-2)\}$ at $s=1$.`, hint: r`$e^{-as}/s$.`, num: 0.1353, tol: 0.001, why: r`$e^{-2}\approx0.1353$.` },
      { p: r`Evaluate $\int_0^\infty\delta(t-3)\,t^2\,dt$.`, hint: 'Sifting property.', num: 9, tol: 0, why: r`$3^2=9$.` },
    ],
    qs: [
      nq('application', r`For $y'+y=u(t-1)$, $y(0)=0$, find $y(3)$.`, 0.8647, 0.001, r`$1-e^{-2}\approx0.8647$.`, 'Switched input'),
      nq('application', r`Solve $y''+y=\delta(t-\pi)$, $y(0)=y'(0)=0$. Find $y(3\pi/2)$.`, 1, 0.001, r`$Y=e^{-\pi s}/(s^2+1)$, $y=u(t-\pi)\sin(t-\pi)$; at $3\pi/2$: $\sin(\pi/2)=1$.`, 'Impulse forcing'),
      nq('application', r`A 2 kg mass at rest is struck with an impulse of 6 N·s. What is its velocity (m/s) just afterwards?`, 3, 0.001, r`$2y''=6\delta(t)$ makes $y'$ jump by $6/2=3$.`, 'Impulse and momentum'),
      mc('concept', r`What does the factor $e^{-3s}$ in $Y(s)=e^{-3s}F(s)$ do to $y(t)$?`, [
        [r`Delays $f$ by 3 and makes $y=0$ before $t=3$`, 'Correct.'],
        [r`Multiplies $f$ by $e^{-3t}$`, 'That would shift F, not multiply it.'],
        ['Shrinks the amplitude', 'It changes timing only.'],
        ['Speeds f up three times', 'That would be a scaling.'],
      ], 'Exponential in s = delay in t.', 'Second shift'),
      mc('transfer', 'An IV infusion runs at a constant rate from t = 1 h to t = 3 h. Which input describes it?', [
        ['k[u(t − 1) − u(t − 3)]', 'Correct: on at 1, off at 3.'],
        ['k δ(t − 1)', 'That is a bolus, not an infusion.'],
        ['k u(t − 1) u(t − 3)', 'That product is on only after t = 3.'],
        ['k(t − 1)(t − 3)', 'That is a parabola.'],
      ], 'Rectangular pulses are differences of steps.', 'Modelling switched inputs'),
      mc('interpretation', r`The impulse response of $y''+2y'+5y$ is $h=\tfrac12e^{-t}\sin2t$. What happens after a sharp kick?`, [
        ['The system rings at 2 rad/s and the ringing dies out', 'Correct.'],
        ['It moves to a new rest position', r`$h\to0$.`],
        ['It oscillates forever', 'The factor e^(−t) damps it.'],
        ['Nothing, because the kick is instantaneous', 'An impulse changes the velocity.'],
      ], 'The impulse response is the system’s fingerprint.', 'Impulse response'),
    ],
  },
  {
    id: 'de-u5-5-5',
    title: 'Convolution',
    core: r`The **convolution** of $f$ and $g$ is
$$(f*g)(t)=\int_0^tf(\tau)\,g(t-\tau)\,d\tau.$$
The **convolution theorem** says
$$\mathcal L\{f*g\}=F(s)\,G(s).$$

Consequence for $p(D)y=g$ with zero initial values: $Y=H(s)G(s)$, so
$$y(t)=(h*g)(t)=\int_0^th(t-\tau)\,g(\tau)\,d\tau.$$
Read it as a sum of past inputs $g(\tau)$, each weighted by how much the system still remembers them after a time $t-\tau$. This is **Duhamel’s principle**, and it is the same formula variation of parameters gives.

Properties: $f*g=g*f$; $f*(g+k)=f*g+f*k$; $f*0=0$. But $f*1\ne f$ in general: $1*1=t$.`,
    terms: [
      ['Convolution', r`$(f*g)(t)=\int_0^tf(\tau)g(t-\tau)\,d\tau$.`],
      ['Convolution theorem', r`$\mathcal L\{f*g\}=FG$.`],
      ['Duhamel’s principle', 'Response = impulse response convolved with the input.'],
    ],
    math: [[r`y(t)=\int_0^th(t-\tau)\,g(\tau)\,d\tau`, 'Output as weighted memory of the input.']],
    example: {
      title: 'A transform product',
      q: r`Find $\mathcal L^{-1}\left\{\dfrac1{s(s+1)}\right\}$ by convolution.`,
      a: r`$\dfrac1s\cdot\dfrac1{s+1}$ is the transform of $1*e^{-t}=\int_0^te^{-\tau}\,d\tau=1-e^{-t}$. Partial fractions give the same answer.`,
    },
    pitfall: [r`$\mathcal L^{-1}\{FG\}=fg$.`, r`The inverse of a product of transforms is the **convolution**, not the product. For example $\mathcal L^{-1}\{1/s^2\}=t$, but $1\cdot1=1$.`],
    extension: ['Leaky integrators', r`A neuron’s membrane $\tau V'=-V+RI(t)$ has impulse response $\tfrac{R}{\tau}e^{-t/\tau}$. Its voltage is the input current convolved with this decaying kernel: recent input counts most, old input fades.`],
    checks: [
      { p: r`Compute $(t*1)(2)$.`, hint: r`$\int_0^2\tau\,d\tau$.`, num: 2, tol: 0, why: r`$t^2/2$ at $2$.` },
      { p: r`Compute $(1*e^{-t})$ at $t=\ln2$.`, hint: r`$1-e^{-t}$.`, num: 0.5, tol: 0.001, why: r`$1-\tfrac12$.` },
    ],
    qs: [
      nq('application', r`Compute $(\sin*1)(\pi)$.`, 2, 0.001, r`$\int_0^\pi\sin\tau\,d\tau=2$.`, 'Computing convolutions'),
      nq('application', r`Compute $(t*t)(3)$.`, 4.5, 0.001, r`$\int_0^3\tau(3-\tau)\,d\tau=t^3/6$ at $3$: $4.5$. (Check: $1/s^2\cdot1/s^2=1/s^4\to t^3/6$.)`, 'Convolution theorem'),
      nq('application', r`$y''+y=g$ from rest has $h=\sin t$. For $g=1$, find $y(\pi/2)$ using $y=h*g$.`, 1, 0.001, r`$\int_0^t\sin(t-\tau)\,d\tau=1-\cos t$; at $\pi/2$: $1$.`, 'Duhamel'),
      mc('concept', r`What is $\mathcal L^{-1}\left\{\dfrac{1}{s^2}\cdot\dfrac{1}{s^2+1}\right\}$?`, [
        [r`$t*\sin t=t-\sin t$`, 'Correct: convolution of the two inverses.'],
        [r`$t\sin t$`, 'Products of transforms are not products of functions.'],
        [r`$t+\sin t$`, 'That would be a sum of transforms.'],
        [r`$\sin t$`, r`The $1/s^2$ factor matters.`],
      ], 'Product of transforms ↔ convolution.', 'Convolution theorem'),
      mc('transfer', 'A leaky membrane has impulse response (R/τ)e^(−t/τ). An input current is switched on at t = 0. How is the voltage found?', [
        ['Convolve the current with the impulse response', 'Correct.'],
        ['Multiply the current by the impulse response', 'That ignores the system’s memory.'],
        ['Add the current and the impulse response', 'The output is not a sum.'],
        ['Differentiate the current', 'A leaky integrator smooths; it does not differentiate.'],
      ], 'Output = kernel convolved with input.', 'Linear filters'),
      mc('interpretation', r`All poles of $H(s)$ have negative real part. What can you say about bounded inputs?`, [
        ['They give bounded outputs', r`Correct: $h$ decays exponentially, so $\int|h|<\infty$.`],
        ['They always give outputs that decay to zero', 'A constant input gives a constant output.'],
        ['The output may still blow up', 'Not with an integrable h.'],
        ['Nothing follows from pole locations', 'Pole locations decide this.'],
      ], 'Left-half-plane poles: bounded input, bounded output.', 'BIBO stability'),
    ],
  },
];
