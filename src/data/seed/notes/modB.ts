import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Modeling Units 3–4: dynamical models, and population and epidemic models. */
export const modB: NoteSpec[] = [
  {
    id: 'mod-u3-3-1',
    title: 'Difference Equations',
    core: r`When a state changes in steps (generations, years, rounds), a **difference equation** or **map** gives the next state from the current one: $x_{n+1}=f(x_n)$.

**Linear maps.** $x_{n+1}=ax_n+b$ has the **fixed point** $x^*=b/(1-a)$ (for $a\ne1$), found from $x^*=ax^*+b$. With $a=0.5$, $b=3$: $x^*=6$; from $x_0=0$ the iterates are $3,\ 4.5,\ 5.25,\dots$ The distance to $x^*$ is multiplied by $a$ each step, so the fixed point is **stable** when $|a|<1$.

**Nonlinear maps and linearisation.** Near a fixed point $x^*$ of $f$, a small deviation is multiplied by $f'(x^*)$ each step. So $x^*$ is stable if $|f'(x^*)|<1$ and unstable if $|f'(x^*)|>1$; a negative derivative means the iterates alternate sides.

**The logistic map.** $x_{n+1}=rx_n(1-x_n)$ on $[0,1]$. Its nonzero fixed point is $x^*=1-1/r$ (0.6 for $r=2.5$), with $f'(x^*)=2-r$ ($-0.5$ for $r=2.5$). So:
- for $1<r<3$ the iterates settle to $x^*$;
- at $r=3$, $|f'(x^*)|=1$ and a **period-doubling bifurcation** creates a stable 2-cycle;
- further doublings follow, to 4-, 8-cycles … and around $r\approx3.57$ the map becomes **chaotic**: deterministic, yet sensitive to the starting value.
From $x_0=0.5$ with $r=3.2$, $x_1=3.2\cdot0.5\cdot0.5=0.8$.

**Cobweb diagrams** draw the iteration graphically, bouncing between the curve $y=f(x)$ and the line $y=x$.`,
    terms: [
      ['Difference equation (map)', 'A rule x_{n+1} = f(x_n) giving each state from the previous one.'],
      ['Fixed point', 'A state with f(x*) = x*.'],
      ['Stability of a fixed point', 'Nearby states converge to it; for a map, |f′(x*)| < 1.'],
      ['Period-doubling bifurcation', 'A stable fixed point gives way to a stable 2-cycle as a parameter crosses a threshold.'],
      ['Chaos', 'Bounded, aperiodic behaviour with sensitive dependence on initial conditions.'],
    ],
    math: [
      [r`x^*=f(x^*),\qquad |f'(x^*)|<1\ \Rightarrow\ \text{stable}`, 'Fixed points of maps and their stability.'],
      [r`x_{n+1}=rx_n(1-x_n),\quad x^*=1-\tfrac1r,\quad f'(x^*)=2-r`, 'The logistic map.'],
    ],
    example: {
      title: 'A loan balance',
      q: r`A balance follows $x_{n+1}=0.5x_n+3$. Where does it settle, and is that stable?`,
      a: r`$x^*=3/(1-0.5)=6$, and $|a|=0.5<1$, so every starting balance approaches 6.`,
    },
    pitfall: ['“A deterministic rule gives predictable long-run behaviour.”', 'The logistic map with r = 3.9 is fully deterministic, yet tiny differences in x₀ grow until long-run prediction is impossible.'],
    extension: ['Feigenbaum’s constant', 'The parameter gaps between successive period doublings shrink by a factor approaching 4.669…, the same for every smooth one-humped map.'],
    checks: [
      { p: 'What is the fixed point of x_{n+1} = 0.5x_n + 3?', hint: r`Solve $x=0.5x+3$.`, num: 6, tol: 0, why: '0.5x = 3.' },
      { p: 'What is the nonzero fixed point of the logistic map with r = 2.5?', hint: r`$1-1/r$.`, num: 0.6, tol: 0, why: '1 − 0.4 = 0.6.' },
    ],
    qs: [
      nq('application', 'For the logistic map with r = 3.2 and x₀ = 0.5, what is x₁?', 0.8, 0, r`$3.2\cdot0.25=0.8$.`, 'Iterating maps'),
      nq('application', 'What is f′(x*) at the nonzero fixed point of the logistic map with r = 2.5?', -0.5, 0, r`$2-r=-0.5$.`, 'Linearisation'),
      nq('application', 'Starting from x₀ = 0, what is x₂ for x_{n+1} = 0.5x_n + 3?', 4.5, 0, r`$x_1=3$, $x_2=4.5$.`, 'Iteration'),
      mc('concept', 'Why does |f′(x*)| decide the stability of a fixed point of a map?', [
        ['Near x*, each step multiplies a small deviation by about f′(x*)', 'Correct.'],
        ['Because f′(x*) is the fixed point', 'It is the slope there.'],
        ['Because maps are linear', 'Linearisation is an approximation near x*.'],
        ['Because f′(x*) is always negative', 'It can have either sign.'],
      ], 'Deviations shrink if the multiplier has size below 1.', 'Stability of maps'),
      mc('transfer', 'An insect population follows x_{n+1} = rx_n(1 − x_n) and r rises from 2.8 to 3.3. What changes?', [
        ['The steady state gives way to a 2-cycle of alternating high and low years', 'Correct: r passed 3.'],
        ['The population dies out', 'That needs r < 1.'],
        ['Nothing changes', 'r = 3 is a bifurcation.'],
        ['It becomes chaotic', 'Chaos starts near 3.57.'],
      ], 'Period doubling at r = 3.', 'Bifurcations'),
      mc('interpretation', 'Two runs of the logistic map with r = 3.9 start at 0.2 and 0.2000001 and differ completely after 40 steps. What does that show?', [
        ['Sensitive dependence on initial conditions: chaos', 'Correct.'],
        ['A bug in the code', 'This is expected behaviour.'],
        ['Rounding errors only', 'The divergence is a property of the map.'],
        ['The map is random', 'It is deterministic.'],
      ], 'Chaotic maps amplify tiny differences exponentially.', 'Chaos'),
    ],
  },
  {
    id: 'mod-u3-3-2',
    title: 'Differential Equation Models',
    core: r`When change is continuous, a **differential equation** gives the rate of change: $\dfrac{dy}{dt}=f(y)$ for an **autonomous** model.

**Building from rates.** “Rate of change = inflow − outflow.” A cup of coffee cools at a rate proportional to its excess over room temperature (Newton’s law of cooling):
$$\frac{dT}{dt}=-k(T-20),\qquad T(t)=20+(T_0-20)e^{-kt}.$$
From $T_0=90$ with $k=0.1$ per minute, $T(10)=20+70e^{-1}\approx45.75$.

**Exponential decay** $dy/dt=-\lambda y$ has half-life $\ln2/\lambda$: 3.466 for $\lambda=0.2$.

**Equilibria.** Where $f(y^*)=0$ nothing changes. An equilibrium is **stable** if $f'(y^*)<0$ (a small excess decays) and **unstable** if $f'(y^*)>0$. For the logistic equation $y'=y(1-y)$: $f'(y)=1-2y$, so $y^*=0$ is unstable ($f'=1$) and $y^*=1$ is stable ($f'=-1$). For $y'=y^2-4$, the equilibria are $\pm2$; $f'=2y$, so $-2$ is stable and $2$ unstable.

**Phase line.** Mark the equilibria on a line and draw arrows showing the sign of $f$ between them: the long-run behaviour from any start can be read off without solving. $y'=y(1-y)(y-2)$ has three equilibria, 0, 1 and 2.

**From discrete to continuous.** The map $x_{n+1}=x_n+hf(x_n)$ is Euler’s method for $x'=f(x)$; small steps recover the differential equation, but large steps can create the oscillations and chaos seen in maps.`,
    terms: [
      ['Autonomous equation', 'dy/dt = f(y), with no explicit time dependence.'],
      ['Equilibrium', 'A value y* with f(y*) = 0.'],
      ['Phase line', 'A line showing equilibria and the direction of change between them.'],
      ['Newton’s law of cooling', 'Temperature excess decays at a rate proportional to itself.'],
      ['Half-life', 'The time for a decaying quantity to halve, ln 2/λ.'],
    ],
    math: [
      [r`f(y^*)=0,\qquad f'(y^*)<0\ \Rightarrow\ \text{stable}`, 'Equilibria and their stability.'],
      [r`T(t)=T_a+(T_0-T_a)e^{-kt}`, 'Newton cooling solution.'],
    ],
    example: {
      title: 'Coffee',
      q: r`Coffee at 90° cools in a 20° room with $k=0.1$ per minute. What is its temperature after 10 minutes?`,
      a: r`$20+70e^{-1}\approx45.75$°.`,
    },
    pitfall: ['“An equilibrium is where the solution ends up.”', 'Only stable equilibria attract; from near an unstable one the solution moves away.'],
    extension: ['Bifurcations in one dimension', 'As a parameter changes, equilibria can appear, merge and vanish (saddle-node) or exchange stability (transcritical); harvesting models show both.'],
    checks: [
      { p: 'Coffee at 90° cools in a 20° room with k = 0.1 per minute. What is T after 10 minutes? Two decimals.', hint: r`$20+70e^{-1}$.`, num: 45.75, tol: 0.01, why: '20 + 70 · 0.3679 = 45.75.' },
      { p: 'What is f′(y*) at the equilibrium y* = 1 of y′ = y(1 − y)?', hint: r`$f'(y)=1-2y$.`, num: -1, tol: 0, why: '1 − 2 = −1, so it is stable.' },
    ],
    qs: [
      nq('application', 'Which equilibrium of y′ = y² − 4 is stable? Give its value.', -2, 0, r`$f'(-2)=-4<0$.`, 'Stability of equilibria'),
      nq('application', 'What is the half-life of dy/dt = −0.2y? Three decimals.', 3.466, 0.001, r`$\ln2/0.2\approx3.466$.`, 'Exponential decay'),
      nq('application', 'How many equilibria does y′ = y(1 − y)(y − 2) have?', 3, 0, '0, 1 and 2.', 'Equilibria'),
      mc('concept', 'Why does the sign of f′(y*) decide stability for y′ = f(y)?', [
        ['A small excess ε grows like f′(y*)ε, so it decays when f′(y*) < 0', 'Correct.'],
        ['Because f(y*) = 0', 'That defines an equilibrium, not its stability.'],
        ['Because solutions are periodic', 'One-dimensional autonomous solutions are monotone.'],
        ['f′ gives the equilibrium value', 'It gives the local growth rate of deviations.'],
      ], 'Linearise: ε′ ≈ f′(y*)ε.', 'Linear stability'),
      mc('transfer', 'A lake’s pollutant obeys c′ = 2 − 0.1c (inflow minus outflow). Where does c settle?', [
        ['At c* = 20, a stable equilibrium', 'Correct: f′ = −0.1 < 0.'],
        ['It grows without bound', 'Outflow balances inflow at 20.'],
        ['At 0', 'Inflow keeps it positive.'],
        ['It oscillates', 'A one-dimensional autonomous model cannot oscillate.'],
      ], 'Set inflow equal to outflow.', 'Compartment models'),
      mc('interpretation', 'A phase line shows arrows pointing away from y = 2 on both sides. What happens to a population that starts at 2.01?', [
        ['It moves away from 2, upward', 'Correct: 2 is unstable.'],
        ['It returns to 2', 'Arrows point away.'],
        ['It stays at 2.01', 'Only equilibria are constant.'],
        ['It drops to 0 immediately', 'It moves upward.'],
      ], 'Arrows on a phase line show the direction of change.', 'Phase lines'),
    ],
  },
  {
    id: 'mod-u3-3-3',
    title: 'Phase Plane and Stability',
    core: r`Two interacting quantities $x(t),y(t)$ give a planar system $x'=f(x,y)$, $y'=g(x,y)$. Its solutions are curves in the **phase plane**; **nullclines** ($f=0$ or $g=0$) meet at equilibria.

**Linear systems.** $\mathbf x'=A\mathbf x$ has the equilibrium $\mathbf 0$, classified by the eigenvalues of $A$, or by its trace $\tau$ and determinant $\Delta$:
- $\Delta<0$: **saddle** (unstable);
- $\Delta>0$, $\tau<0$: stable; a **node** if $\tau^2-4\Delta\ge0$, a **spiral** otherwise;
- $\Delta>0$, $\tau>0$: unstable node or spiral;
- $\Delta>0$, $\tau=0$: **centre** (closed orbits).

Examples: $\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$ has $\tau=-3$, $\Delta=2$, eigenvalues $-1,-2$: a stable node. $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ has eigenvalues $\pm i$: a centre. $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ has $\Delta=-3$: a saddle. $\begin{pmatrix}-1&4\\-1&-1\end{pmatrix}$ has $\tau=-2$, $\Delta=5$, eigenvalues $-1\pm2i$: a stable spiral.

**Damped oscillator.** $x''+cx'+4x=0$ is $\mathbf x'=\begin{pmatrix}0&1\\-4&-c\end{pmatrix}\mathbf x$ with $\tau^2-4\Delta=c^2-16$: spirals (oscillation) for $c<4$, nodes for $c>4$, and **critical damping** at $c=4$.

**Nonlinear systems.** Near an equilibrium, replace $A$ by the **Jacobian** matrix of partial derivatives there. If no eigenvalue has zero real part, the linear classification holds locally (Hartman–Grobman). Centres are the delicate exception.`,
    terms: [
      ['Phase plane', 'The (x, y) plane in which solutions of a planar system are drawn as curves.'],
      ['Nullcline', 'A curve where one of the rates is zero.'],
      ['Jacobian', 'The matrix of partial derivatives of the right-hand side.'],
      ['Saddle', 'An equilibrium with eigenvalues of opposite sign.'],
      ['Spiral', 'An equilibrium with complex eigenvalues; solutions rotate as they approach or leave.'],
    ],
    math: [
      [r`\lambda^2-\tau\lambda+\Delta=0`, 'Characteristic equation in terms of trace and determinant.'],
      [r`J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}`, 'Jacobian of a planar system.'],
    ],
    example: {
      title: 'Classifying a matrix',
      q: r`Classify the origin for $A=\begin{pmatrix}-1&4\\-1&-1\end{pmatrix}$.`,
      a: r`$\tau=-2$, $\Delta=1+4=5$, $\tau^2-4\Delta=-16<0$: eigenvalues $-1\pm2i$, a stable spiral.`,
    },
    pitfall: ['“A centre in the linearisation means closed orbits in the nonlinear model.”', 'Zero real parts are exactly where linearisation can fail; the nonlinear terms may make a spiral.'],
    extension: ['Limit cycles', 'Nonlinear systems can have isolated closed orbits, such as the van der Pol oscillator; the Poincaré–Bendixson theorem says when they must exist in the plane.'],
    checks: [
      { p: 'What is the trace of [[0, 1], [−2, −3]]?', hint: 'Sum of the diagonal.', num: -3, tol: 0, why: '0 + (−3).' },
      { p: 'What is its determinant?', hint: 'ad − bc.', num: 2, tol: 0, why: '0 − (1)(−2) = 2.' },
    ],
    qs: [
      nq('application', 'What is the real part of the eigenvalues of [[0, 1], [−1, 0]]?', 0, 0, r`Eigenvalues $\pm i$.`, 'Centres'),
      nq('application', 'What is the determinant of [[1, 2], [2, 1]]?', -3, 0, r`$1-4=-3$: a saddle.`, 'Saddles'),
      nq('application', 'The eigenvalues of [[−1, 4], [−1, −1]] are −1 ± bi. What is b?', 2, 0, r`$\tau^2-4\Delta=-16$, so $b=\sqrt{16}/2=2$.`, 'Spirals'),
      mc('concept', 'Why does Δ < 0 always give a saddle?', [
        ['The eigenvalues are real with product Δ < 0, so one is positive and one negative', 'Correct.'],
        ['Because the trace is zero', 'The trace can be anything.'],
        ['Because the eigenvalues are complex', 'Complex pairs have positive product.'],
        ['Because the matrix is singular', 'Δ ≠ 0.'],
      ], 'The determinant is the product of the eigenvalues.', 'Trace–determinant plane'),
      mc('transfer', 'A door closer obeys x″ + cx′ + 4x = 0. Which c makes it shut as fast as possible without swinging past?', [
        ['c = 4, critical damping', 'Correct: c² − 16 = 0.'],
        ['c = 0', 'It would oscillate forever.'],
        ['c = 2', 'It would overshoot.'],
        ['c = 16', 'It would creep slowly.'],
      ], 'Critical damping separates spirals from nodes.', 'Damping'),
      mc('interpretation', 'Linearising a nonlinear model gives eigenvalues ±2i. What can you conclude?', [
        ['Nothing definite: the nonlinear terms decide between centre and spiral', 'Correct.'],
        ['The equilibrium is a centre', 'Linearisation cannot settle that.'],
        ['The equilibrium is a saddle', 'Saddles have real eigenvalues.'],
        ['The equilibrium is stable', 'Not determined.'],
      ], 'Hartman–Grobman needs nonzero real parts.', 'Limits of linearisation'),
    ],
  },
  {
    id: 'mod-u4-4-1',
    title: 'Logistic Growth and Harvesting',
    core: r`**Logistic growth** limits exponential growth by a **carrying capacity** $K$:
$$\frac{dN}{dt}=rN\Big(1-\frac NK\Big),\qquad N(t)=\frac{K}{1+\big(\frac{K}{N_0}-1\big)e^{-rt}}.$$
Early on $N$ grows almost exponentially, doubling every $\ln2/r$ (1.733 for $r=0.4$). Growth is fastest at $N=K/2$, where $dN/dt=rK/4$. With $N_0=100$, $r=0.4$, $K=1000$: $N(5)=1000/(1+9e^{-2})\approx450.9$.

**Constant harvesting.** Removing $h$ individuals per unit time gives
$$\frac{dN}{dt}=rN\Big(1-\frac NK\Big)-h.$$
Equilibria solve $rN(1-N/K)=h$. With $r=0.4$, $K=1000$, $h=64$: $N^2-1000N+160\,000=0$, so $N=800$ (stable) or $N=200$ (unstable). Starting below 200, the population collapses.

**Maximum sustainable yield.** The largest $h$ with an equilibrium is the peak growth rate, $h_{\text{MSY}}=rK/4$ (100 here). At $h_{\text{MSY}}$ the two equilibria merge at $K/2$; for $h>rK/4$ there is none and the population crashes in finite time: a **saddle-node bifurcation**. Harvesting close to the maximum is risky, because a small error or a bad year pushes the population below the unstable threshold.

**Proportional harvesting**, $h=EN$, behaves better: it lowers the growth rate to $r-E$ and keeps a stable equilibrium $K(1-E/r)$ as long as $E<r$.`,
    terms: [
      ['Carrying capacity', 'The population size K the environment sustains.'],
      ['Logistic equation', 'dN/dt = rN(1 − N/K).'],
      ['Maximum sustainable yield', 'The largest constant harvest with an equilibrium, rK/4.'],
      ['Saddle-node bifurcation', 'Two equilibria merge and vanish as a parameter passes a threshold.'],
      ['Proportional harvesting', 'Removing a fixed fraction E of the population per unit time.'],
    ],
    math: [
      [r`N(t)=\frac{K}{1+(K/N_0-1)e^{-rt}}`, 'Logistic solution.'],
      [r`h_{\text{MSY}}=\frac{rK}{4}\ \text{at}\ N=\frac K2`, 'Maximum sustainable yield.'],
    ],
    example: {
      title: 'A fishery',
      q: r`$r=0.4$, $K=1000$, harvest 64 per year. Where does the stock settle from 1000?`,
      a: r`The equilibria are 800 and 200; from 1000 the stock falls to the stable one, 800.`,
    },
    pitfall: ['“Harvesting at the maximum sustainable yield is safe.”', 'At h = rK/4 the stable and unstable equilibria coincide; any shortfall in the stock leads to collapse.'],
    extension: ['Allee effects', 'Some species grow poorly at low density, which adds an extra unstable threshold even without harvesting.'],
    checks: [
      { p: 'What is the maximum sustainable yield for r = 0.4 and K = 1000?', hint: r`$rK/4$.`, num: 100, tol: 0, why: '0.4 · 1000/4 = 100.' },
      { p: 'With N₀ = 100, r = 0.4, K = 1000, what is N(5)? One decimal.', hint: r`$1000/(1+9e^{-2})$.`, num: 450.9, tol: 0.1, why: '1000/2.218 ≈ 450.86.' },
    ],
    qs: [
      nq('application', 'At what N is logistic growth fastest when K = 1000?', 500, 0, r`At $K/2$.`, 'Peak growth'),
      nq('application', 'With r = 0.4, K = 1000 and harvest h = 64, what is the stable equilibrium?', 800, 0, r`Roots of $N^2-1000N+160\,000$: 800 and 200.`, 'Harvesting equilibria'),
      nq('application', 'What is the early doubling time ln 2/r for r = 0.4? Three decimals.', 1.733, 0.001, r`$0.6931/0.4\approx1.733$.`, 'Doubling time'),
      mc('concept', 'Why is the maximum sustainable yield rK/4?', [
        ['It is the largest value of the growth rate rN(1 − N/K), reached at N = K/2', 'Correct.'],
        ['It is a quarter of the population', 'It is a rate, set by r as well.'],
        ['Because harvesting is proportional', 'MSY concerns constant harvests.'],
        ['Because the population doubles at K/4', 'Not relevant.'],
      ], 'A harvest above the peak natural growth cannot be balanced.', 'Maximum sustainable yield'),
      mc('transfer', 'A manager sets a constant quota of 99 per year for r = 0.4, K = 1000. A storm halves the stock to 300. What happens?', [
        ['The stock is below the unstable equilibrium (about 450) and collapses', 'Correct.'],
        ['It recovers to near 550', 'Only from above the unstable threshold.'],
        ['Nothing changes', 'The stock fell.'],
        ['It grows to 1000', 'Harvesting prevents that.'],
      ], 'Near MSY the safety margin is tiny.', 'Risk near MSY'),
      mc('interpretation', 'As a harvest rises past rK/4, the two equilibria merge and vanish. What is this called?', [
        ['A saddle-node bifurcation', 'Correct.'],
        ['A period-doubling bifurcation', 'That occurs in maps.'],
        ['A Hopf bifurcation', 'That creates oscillations.'],
        ['Chaos', 'No chaos in one dimension.'],
      ], 'Two equilibria colliding and disappearing is a saddle-node.', 'Bifurcations'),
    ],
  },
  {
    id: 'mod-u4-4-2',
    title: 'Predator–Prey Models',
    core: r`The **Lotka–Volterra** model couples prey $x$ and predators $y$:
$$x'=ax-bxy,\qquad y'=-cy+dxy.$$
Prey grow at rate $a$ without predators and are eaten at rate $bxy$; predators die at rate $c$ without prey and grow by converting prey at rate $dxy$.

**Equilibria.** Apart from $(0,0)$, the coexistence equilibrium is
$$x^*=\frac cd,\qquad y^*=\frac ab.$$
With $a=1$, $b=0.1$, $c=0.5$, $d=0.02$: $x^*=25$ prey and $y^*=10$ predators. Note the surprise: the prey level is set by the *predator’s* parameters.

**Cycles.** The Jacobian at $(x^*,y^*)$ is $\begin{pmatrix}0&-bx^*\\dy^*&0\end{pmatrix}$, with trace 0 and eigenvalues $\pm i\sqrt{ac}$. Small oscillations have period $2\pi/\sqrt{ac}$ ($\approx8.886$ here). In fact the model has a conserved quantity, $dx-c\ln x+by-a\ln y$, so every orbit is a closed loop: populations cycle forever, with predator peaks lagging prey peaks by a quarter cycle.

**Order of events.** Prey peak → predators peak → prey at their lowest → predators at their lowest → prey peak again.

**Volterra’s principle.** Harvesting both species proportionally raises the average prey level and lowers the average predator level (the averages over a cycle equal the equilibrium values).

**Realism.** Closed cycles of any size are a fragile feature; adding prey self-limitation or predator satiation (a Holling type II response) gives damped oscillations or a single stable limit cycle.`,
    terms: [
      ['Lotka–Volterra model', 'The classic predator–prey system x′ = ax − bxy, y′ = −cy + dxy.'],
      ['Coexistence equilibrium', '(c/d, a/b), where both species persist at constant levels.'],
      ['Conserved quantity', 'A function constant along every solution; its level sets are the orbits.'],
      ['Functional response', 'How a predator’s intake depends on prey density.'],
      ['Volterra’s principle', 'Proportional harvesting of both species favours the prey on average.'],
    ],
    math: [
      [r`(x^*,y^*)=\Big(\frac cd,\frac ab\Big)`, 'Coexistence equilibrium.'],
      [r`T\approx\frac{2\pi}{\sqrt{ac}}`, 'Period of small oscillations.'],
    ],
    example: {
      title: 'Doubling predator mortality',
      q: r`If the predator death rate $c$ doubles from 0.5 to 1, what happens to the equilibrium?`,
      a: r`$x^*=c/d$ doubles to 50; $y^*=a/b$ stays at 10. More prey are needed to sustain each predator.`,
    },
    pitfall: ['“Killing predators lowers the prey population at equilibrium.”', 'In this model x* = c/d depends only on predator parameters; raising c raises x*.'],
    extension: ['The paradox of enrichment', 'With a prey carrying capacity and predator satiation, raising the capacity can destabilise the equilibrium into large cycles that risk extinction.'],
    checks: [
      { p: 'With c = 0.5 and d = 0.02, what is the prey equilibrium x*?', hint: r`$c/d$.`, num: 25, tol: 0, why: '0.5/0.02 = 25.' },
      { p: 'With a = 1 and b = 0.1, what is the predator equilibrium y*?', hint: r`$a/b$.`, num: 10, tol: 0, why: '1/0.1 = 10.' },
    ],
    qs: [
      nq('application', 'What is the period 2π/√(ac) of small oscillations for a = 1, c = 0.5? Three decimals.', 8.886, 0.01, r`$2\pi/0.7071\approx8.886$.`, 'Period of cycles'),
      nq('application', 'What is the trace of the Jacobian at the coexistence equilibrium?', 0, 0, 'Both diagonal entries vanish there.', 'Linearisation'),
      nq('application', 'If c rises from 0.5 to 1 (d = 0.02), what is the new prey equilibrium?', 50, 0, r`$1/0.02=50$.`, 'Equilibrium shifts'),
      mc('concept', 'Why do Lotka–Volterra populations cycle instead of settling down?', [
        ['A conserved quantity makes every orbit a closed loop', 'Correct.'],
        ['The equilibrium is unstable', 'It is a centre, neither attracting nor repelling.'],
        ['Because the model is random', 'It is deterministic.'],
        ['Because the prey grow logistically', 'In this model they grow exponentially without predators.'],
      ], 'Closed orbits come from the conserved quantity.', 'Cycles'),
      mc('transfer', 'Adding a carrying capacity for the prey to the model typically changes the cycles how?', [
        ['They damp towards a stable equilibrium', 'Correct.'],
        ['They grow without bound', 'Self-limitation stabilises.'],
        ['They become chaotic', 'Planar autonomous systems cannot be chaotic.'],
        ['Nothing changes', 'The conserved quantity is lost.'],
      ], 'Self-limitation adds a negative trace.', 'Model refinements'),
      mc('interpretation', 'In field data, predator numbers peak about a quarter cycle after prey numbers. What does the model say?', [
        ['That lag is what Lotka–Volterra predicts: predators respond to abundant prey', 'Correct.'],
        ['The data contradict the model', 'They match it.'],
        ['Predators cause prey peaks', 'Prey peaks come first.'],
        ['The species do not interact', 'The lag is a sign of interaction.'],
      ], 'Predators grow while prey are plentiful, then prey crash.', 'Phase lags'),
    ],
  },
  {
    id: 'mod-u4-4-3',
    title: 'SIR Models',
    core: r`The **SIR model** follows an infection through a closed population of size $N$, split into **S**usceptible, **I**nfectious and **R**emoved (recovered and immune) individuals:
$$S'=-\beta\frac{SI}{N},\qquad I'=\beta\frac{SI}{N}-\gamma I,\qquad R'=\gamma I.$$
Here $\beta$ is the contact-and-transmission rate and $\gamma$ the removal rate; the mean infectious period is $1/\gamma$ (10 days for $\gamma=0.1$ per day). This is a mathematical model only: it says nothing about any particular illness.

**Reproduction number.** $R_0=\beta/\gamma$ is the average number of new cases one infectious individual causes in a fully susceptible population ($R_0=3$ for $\beta=0.3$, $\gamma=0.1$). Since $I'=\gamma I(R_0S/N-1)$, cases grow initially only if $R_0S_0/N>1$; with $R_0=3$ and a quarter of the population susceptible, $3\times0.25=0.75<1$, and the outbreak fades.

**Threshold.** Growth stops once $S/N$ falls below $1/R_0$; equivalently, if more than a fraction $1-1/R_0$ (66.7 % for $R_0=3$) is immune, outbreaks cannot grow. The peak of $I$ occurs exactly when $S/N=1/R_0$.

**Final size.** Starting with almost everyone susceptible, the fraction $z$ eventually infected solves
$$z=1-e^{-R_0z}.$$
For $R_0=2$, $z\approx0.797$; for $R_0=3$, $z\approx0.941$. Not everyone is infected: the outbreak burns out for lack of susceptibles, not of infectious people.

**Assumptions to question.** Homogeneous mixing, a closed population, lasting immunity and exponentially distributed infectious periods are all simplifications; extensions add latent periods (SEIR), births and loss of immunity, or contact networks.`,
    terms: [
      ['SIR model', 'A compartment model of susceptible, infectious and removed individuals.'],
      ['Basic reproduction number', 'R₀ = β/γ, new cases per case in a fully susceptible population.'],
      ['Threshold fraction', '1 − 1/R₀, the immune fraction that prevents growth.'],
      ['Final-size equation', 'z = 1 − e^(−R₀z), the fraction eventually infected.'],
      ['Compartment model', 'A model tracking flows between groups of a population.'],
    ],
    math: [
      [r`R_0=\frac\beta\gamma,\qquad I'=\gamma I\Big(R_0\frac SN-1\Big)`, 'Reproduction number and the growth condition.'],
      [r`z=1-e^{-R_0z}`, 'Final-size equation.'],
    ],
    example: {
      title: 'Final size for R₀ = 2',
      q: r`Solve $z=1-e^{-2z}$ for $z>0$.`,
      a: r`Iterating $z\leftarrow1-e^{-2z}$ from 0.5 gives 0.632, 0.718, 0.762, … converging to $z\approx0.797$.`,
    },
    pitfall: ['“An outbreak stops when nobody is left to infect.”', 'It stops once S/N < 1/R₀; about 20 % stay uninfected even for R₀ = 2.'],
    extension: ['Stochastic outbreaks', 'With few initial cases chance matters: in a branching-process approximation an introduction dies out with probability 1/R₀ even when R₀ > 1.'],
    checks: [
      { p: 'What is R₀ for β = 0.3 and γ = 0.1?', hint: r`$\beta/\gamma$.`, num: 3, tol: 0, why: '0.3/0.1 = 3.' },
      { p: 'What immune fraction, in per cent, prevents growth when R₀ = 3? One decimal.', hint: r`$1-1/R_0$.`, num: 66.7, tol: 0.1, why: '1 − 1/3 ≈ 66.7 %.' },
    ],
    qs: [
      nq('application', 'What fraction z is eventually infected when R₀ = 2? Three decimals.', 0.797, 0.001, r`Root of $z=1-e^{-2z}$.`, 'Final size'),
      nq('application', 'What is the mean infectious period 1/γ for γ = 0.1 per day, in days?', 10, 0, r`$1/0.1$.`, 'Removal rate'),
      nq('application', 'With R₀ = 3 and a quarter of the population susceptible, what is R₀ · S₀/N?', 0.75, 0, r`$3\times0.25$; below 1, so cases decline.`, 'Effective reproduction'),
      mc('concept', 'What does R₀ measure?', [
        ['New cases caused by one infectious individual in a fully susceptible population', 'Correct.'],
        ['The fraction eventually infected', 'That is z.'],
        ['The daily number of new cases', 'It is a per-case count, not a rate.'],
        ['The length of the infectious period', 'That is 1/γ.'],
      ], 'R₀ = β × (1/γ): contacts per day times days infectious.', 'Reproduction number'),
      mc('transfer', 'In the model, reducing contacts lowers β by 40 % when R₀ was 2. What happens?', [
        ['R₀ becomes 1.2: still above 1, but the final size falls sharply', 'Correct: z ≈ 0.31.'],
        ['The outbreak cannot grow', 'R₀ = 1.2 > 1.'],
        ['Nothing changes', 'R₀ is proportional to β.'],
        ['Everyone is infected', 'Fewer are.'],
      ], 'Final size is very sensitive near R₀ = 1.', 'Interventions in the model'),
      mc('interpretation', 'In a simulation, I(t) peaks when S/N = 0.4. What is R₀?', [
        ['2.5', 'Correct: the peak is at S/N = 1/R₀.'],
        ['0.4', 'That is 1/R₀.'],
        ['1.4', 'No.'],
        ['It cannot be found', 'The peak condition gives it.'],
      ], 'I′ = 0 when R₀S/N = 1.', 'Reading the peak'),
    ],
  },
];
