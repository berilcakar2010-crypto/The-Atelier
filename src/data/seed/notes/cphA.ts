import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Physics Units 1–2: integrating equations of motion, and
 * Monte Carlo methods. Units are stated with each example.
 */
export const cphA: NoteSpec[] = [
  {
    id: 'cph-u1-1-1',
    title: 'Euler Methods and Truncation Error',
    core: r`**Stepping forward.** To solve $\dot y=f(t,y)$ on a computer, replace the derivative by a difference and step in time by $h$. The forward Euler method is
$$y_{n+1}=y_n+h\,f(t_n,y_n).$$

**Truncation error.** A Taylor expansion shows each step is wrong by about $\tfrac12h^2\ddot y$: the local error is $O(h^2)$. Over a fixed time $T$ there are $T/h$ steps, so the global error is $O(h)$, and Euler is a first-order method.
- For $\dot y=-y$, $y(0)=1$, ten steps of $h=0.1$ give $0.9^{10}=0.3487$ against $e^{-1}=0.3679$: an error of 0.0192.
- With $h=0.05$ the error is 0.0094, about half. Halving $h$ halves the error.

**Stability.** For $\dot y=-\lambda y$ each Euler step multiplies $y$ by $1-\lambda h$. The method is stable only if $|1-\lambda h|\le1$, that is $h\le2/\lambda$. A fast-decaying term with $\lambda=50$ forces $h\le0.04$ even when nothing interesting happens that fast: the equation is stiff. The backward (implicit) Euler method, $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, is stable for any $h$ but needs an equation solved at each step.

**Energy drift.** For a harmonic oscillator $\ddot x=-\omega^2x$, forward Euler multiplies the energy by $1+\omega^2h^2$ every step. With $\omega=1$ and $h=0.1$, 100 steps multiply it by $1.01^{100}\approx2.70$: the orbit spirals outward. The Euler–Cromer method updates the velocity first and uses the new velocity for the position. This tiny change keeps the energy bounded (next topic).`,
    terms: [
      ['Forward Euler method', 'y_{n+1} = y_n + h f(t_n, y_n), the simplest explicit integrator.'],
      ['Truncation error', 'The error from replacing derivatives by finite differences, even with exact arithmetic.'],
      ['Order of accuracy', 'The power p with global error ∝ h^p; Euler has p = 1.'],
      ['Stiff equation', 'An equation with a fast-decaying part that forces explicit methods to take tiny steps.'],
      ['Euler–Cromer method', 'Update v with the old x, then x with the new v; it keeps oscillator energy bounded.'],
    ],
    math: [
      [r`y_{n+1}=y_n+h\,f(t_n,y_n)`, 'Forward Euler.'],
      [r`\text{local error}=O(h^2),\quad\text{global error}=O(h)`, 'First-order accuracy.'],
      [r`|1-\lambda h|\le1\iff h\le2/\lambda`, 'Stability for decay at rate λ.'],
    ],
    example: {
      title: 'Ten Euler steps',
      q: r`Solve $\dot y=-y$, $y(0)=1$ to $t=1$ with $h=0.1$. How large is the error?`,
      a: r`Each step multiplies by 0.9, so $y_{10}=0.9^{10}\approx0.3487$; the error is $0.3679-0.3487\approx0.0192$.`,
    },
    pitfall: ['“A smaller step always fixes a simulation.”', 'Smaller steps reduce truncation error, but cost more and add round-off; a better method usually beats a smaller step.'],
    extension: ['Round-off', 'With double precision (about 16 digits), round-off grows roughly like the square root of the number of steps; for very small h it eventually exceeds the truncation error.'],
    checks: [
      { p: 'Ten forward Euler steps with h = 0.1 for dy/dt = −y, y(0) = 1: what is y at t = 1? Four decimals.', hint: 'Each step multiplies y by 1 − h.', num: 0.3487, tol: 0.0001, why: '0.9¹⁰ ≈ 0.3487.' },
      { p: 'Forward Euler on a harmonic oscillator with ω = 1 and h = 0.1: by what factor does the energy grow in 100 steps? Three decimals.', hint: r`Each step multiplies the energy by $1+\omega^2h^2$.`, num: 2.705, tol: 0.001, why: '1.01¹⁰⁰ ≈ 2.705.' },
    ],
    qs: [
      nq('application', 'For dy/dt = −y, y(0) = 1, what is the error of forward Euler at t = 1 with h = 0.05? Four decimals.', 0.0094, 0.0001, r`$e^{-1}-0.95^{20}\approx0.3679-0.3585$.`, 'Truncation error'),
      nq('application', 'What is the ratio of the Euler errors at t = 1 for h = 0.1 and h = 0.05 (dy/dt = −y)? Two decimals.', 2.04, 0.01, r`$0.01920/0.00939\approx2.04$, close to 2 for a first-order method.`, 'Order of accuracy'),
      nq('application', 'What is the largest stable forward Euler step for dy/dt = −50y? Two decimals.', 0.04, 0.0005, r`$h\le2/\lambda=2/50$.`, 'Stiff equation'),
      mc('concept', 'Why is forward Euler called first order when its local error is O(h²)?', [
        ['The T/h local errors add up to a global error of O(h)', 'Correct.'],
        ['It uses one function evaluation per step', 'Evaluations do not set the order.'],
        ['Its local error is really O(h)', 'One step is accurate to O(h²).'],
        ['It only works for first-order equations', 'Higher-order equations are rewritten as first-order systems.'],
      ], 'Order counts the global error at a fixed final time.', 'Order of accuracy'),
      mc('transfer', 'A chemistry simulation has one reaction decaying in 10⁻⁶ s and the interesting change taking hours. What should you use?', [
        ['An implicit method, which stays stable with large steps', 'Correct: the problem is stiff.'],
        ['Forward Euler with h below 2 × 10⁻⁶ s', 'Stable, but billions of steps.'],
        ['Forward Euler with h of one minute', 'It would blow up.'],
        ['Euler–Cromer', 'It is explicit and has the same stability limit for decay.'],
      ], 'Stiffness is solved by implicit methods, not by tiny steps.', 'Stiff equation'),
      mc('interpretation', 'A planet simulated with forward Euler slowly spirals away from its star. What is the most likely cause?', [
        ['Euler’s systematic energy gain, not physics', 'Correct.'],
        ['The star is losing mass', 'Nothing in the model says so.'],
        ['Round-off error', 'Truncation error dominates at practical steps.'],
        ['Gravity weakens with time', 'The force law is fixed.'],
      ], 'Euler multiplies the energy by more than 1 each step for oscillatory motion.', 'Forward Euler method'),
    ],
  },
  {
    id: 'cph-u1-1-2',
    title: 'Verlet and Symplectic Integrators',
    core: r`**Velocity Verlet.** For $\ddot x=a(x)$, one step of size $h$ is:
1. a half kick, $v\leftarrow v+\tfrac h2a(x)$;
2. a drift, $x\leftarrow x+hv$;
3. another half kick with the new force, $v\leftarrow v+\tfrac h2a(x)$.

It needs one force evaluation per step (the last force is reused) and is second-order accurate. It is the standard integrator of molecular dynamics and orbital mechanics.

**Why it is so good.**
- It is time-reversible: running it backwards with $-h$ retraces the path exactly.
- It is symplectic: it preserves phase-space area, as Hamiltonian flow does.

A symplectic method exactly conserves a slightly different “shadow” energy. So the true energy oscillates but does not drift, even over millions of steps. For a harmonic oscillator with $\omega=1$, starting from $x=1$, $v=0$ with $h=0.1$, the energy never strays more than 0.25 % from its start.

**Phase error.** What does accumulate is a small error in the frequency. For the harmonic oscillator, Verlet oscillates at $\Omega$ with
$$\sin\frac{\Omega h}2=\frac{\omega h}2.$$
With $h=0.1$, $\Omega=1.000417$ and the period is 6.2806 instead of $2\pi=6.2832$.

**Stability.** The same relation has no real solution when $\omega h>2$. So $h<2/\omega$ is required, and in practice $h$ is about a twentieth of the fastest period.

**Symplectic or not.** Euler–Cromer (symplectic Euler) and the implicit midpoint rule are also symplectic. Forward Euler and the classical Runge–Kutta methods are not, so their energy drifts.`,
    terms: [
      ['Verlet integrator', 'The kick–drift–kick scheme for second-order equations; second order and time-reversible.'],
      ['Symplectic integrator', 'An integrator that preserves phase-space area, so energy errors stay bounded.'],
      ['Shadow Hamiltonian', 'A nearby energy function that a symplectic method conserves exactly.'],
      ['Time reversibility', 'Stepping back with −h retraces the forward path.'],
      ['Phase error', 'The slow drift in the timing of an orbit, which symplectic methods do not remove.'],
    ],
    math: [
      [r`v_{n+\frac12}=v_n+\tfrac h2a(x_n),\ x_{n+1}=x_n+hv_{n+\frac12},\ v_{n+1}=v_{n+\frac12}+\tfrac h2a(x_{n+1})`, 'Velocity Verlet.'],
      [r`\sin(\Omega h/2)=\omega h/2`, 'Numerical frequency for the harmonic oscillator.'],
      [r`h<2/\omega`, 'Stability limit.'],
    ],
    example: {
      title: 'A slightly slow clock',
      q: r`Velocity Verlet with $h=0.1$ integrates $\ddot x=-x$. What period does it produce?`,
      a: r`$\Omega=(2/h)\arcsin(h/2)\approx1.000417$, so the period is $2\pi/\Omega\approx6.2806$, about 0.04 % short.`,
    },
    pitfall: ['“A symplectic integrator conserves energy exactly.”', 'It conserves a shadow energy; the true energy oscillates by O(h²) but does not drift.'],
    extension: ['Higher-order symplectic methods', 'Composing Verlet steps with suitably chosen sub-steps (Yoshida’s method) gives fourth-order symplectic integrators.'],
    checks: [
      { p: 'Velocity Verlet with h = 0.1 on ẍ = −x: what period does it produce? Four decimals.', hint: r`$\Omega=(2/h)\arcsin(h/2)$, period $2\pi/\Omega$.`, num: 6.2806, tol: 0.0001, why: 'Ω ≈ 1.000417 gives 6.2806.' },
      { p: 'What is the largest stable Verlet step for an oscillator with ω = 10? One decimal.', hint: r`$h<2/\omega$.`, num: 0.2, tol: 0.001, why: '2/10 = 0.2.' },
    ],
    qs: [
      nq('application', 'With h = 0.2 on ẍ = −x, by how much does Verlet’s frequency exceed ω, in units of 10⁻³? Three decimals.', 1.674, 0.002, r`$(2/0.2)\arcsin(0.1)-1\approx0.001674$.`, 'Phase error'),
      nq('application', 'Velocity Verlet with h = 0.1 on ẍ = −x from x = 1, v = 0: what is the largest relative energy deviation over many periods? Four decimals.', 0.0025, 0.00005, r`The energy oscillates up to $h^2/4=0.0025$ of its start and returns.`, 'Shadow Hamiltonian'),
      nq('application', 'How many new force evaluations does one velocity Verlet step need?', 1, 0, r`The force at the new position is reused as the first half kick of the next step.`, 'Verlet integrator'),
      mc('concept', 'Why does velocity Verlet keep a planet’s energy bounded over millions of orbits while RK4 slowly drifts?', [
        ['Verlet is symplectic and conserves a nearby shadow energy', 'Correct.'],
        ['Verlet is higher order than RK4', 'RK4 is fourth order, Verlet second.'],
        ['RK4 uses more force evaluations', 'Cost does not cause drift.'],
        ['Verlet has no truncation error', 'It does; it just does not accumulate in the energy.'],
      ], 'Preserving phase-space structure prevents systematic drift.', 'Symplectic integrator'),
      mc('transfer', 'An MD bond vibrates with period 10 fs. Which timestep is sensible for Verlet?', [
        ['About 0.5 fs', 'Correct: about a twentieth of the fastest period.'],
        ['About 5 fs', 'It exceeds the stability limit 2/ω ≈ 3.2 fs.'],
        ['About 3 fs', 'Just under the limit 2/ω ≈ 3.2 fs, but far too inaccurate.'],
        ['About 50 fs', 'Unstable.'],
      ], 'Stay well inside h < 2/ω = T/π.', 'Verlet integrator'),
      mc('interpretation', 'Running a Verlet simulation forward 1000 steps, then backward 1000 steps, returns almost exactly to the start. What does this show?', [
        ['The integrator is time-reversible; the small mismatch is round-off', 'Correct.'],
        ['The simulation has no truncation error', 'Truncation error is reversible too.'],
        ['The system is not chaotic', 'Even chaotic systems return under a reversible scheme, until round-off grows.'],
        ['Energy is exactly conserved', 'Reversibility is a different property.'],
      ], 'Reversibility is a structural property of the scheme.', 'Time reversibility'),
    ],
  },
  {
    id: 'cph-u1-1-3',
    title: 'Runge–Kutta and Adaptive Steps',
    core: r`**More evaluations per step, much higher accuracy.** Runge–Kutta methods sample the slope at several points inside each step and combine them. The classical fourth-order method (RK4) is:
$$k_1=f(t_n,y_n),\quad k_2=f(t_n+\tfrac h2,y_n+\tfrac h2k_1),$$
$$k_3=f(t_n+\tfrac h2,y_n+\tfrac h2k_2),\quad k_4=f(t_n+h,y_n+hk_3),$$
$$y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4).$$
Its global error is $O(h^4)$: halving $h$ cuts the error by about 16.

**Example.** For $\dot y=-y$, one step multiplies $y$ by
$$1-h+\tfrac{h^2}2-\tfrac{h^3}6+\tfrac{h^4}{24},$$
the Taylor series of $e^{-h}$ to fourth order. With $h=0.1$ that is 0.9048375 against 0.9048374: a local error of $8\times10^{-8}$. Reaching an error of $10^{-8}$ at $t=1$ takes about 24 steps.

**Cost and stability.**
- RK4 needs four evaluations of $f$ per step, so integrating to $t=10$ with $h=0.1$ costs 400 evaluations.
- For $\dot y=-\lambda y$ it is stable when $\lambda h<2.785$.

**Adaptive steps.** An embedded pair, such as Runge–Kutta–Fehlberg or Dormand–Prince, computes two answers of different order from the same evaluations. Their difference estimates the error $\varepsilon$. If the tolerance is $\delta$ and the method is fourth order, the next step is
$$h_\text{new}=h\left(\frac\delta\varepsilon\right)^{1/5},$$
usually times a safety factor near 0.9. The step shrinks near close encounters and grows on smooth stretches. For example, $h=0.1$ with error $10^{-4}$ and tolerance $10^{-6}$ gives $h_\text{new}\approx0.040$.`,
    terms: [
      ['Runge–Kutta method', 'A one-step method that combines several slope evaluations within each step.'],
      ['RK4', 'The classical fourth-order Runge–Kutta method, with four evaluations per step.'],
      ['Adaptive step', 'A step size chosen during the run to keep the estimated error near a tolerance.'],
      ['Embedded pair', 'Two Runge–Kutta formulas of different order sharing evaluations, used to estimate the error.'],
      ['Stability region', 'The values of λh for which a method does not amplify a decaying solution.'],
    ],
    math: [
      [r`y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)`, 'Classical RK4.'],
      [r`\text{global error}=O(h^4)`, 'Fourth-order accuracy.'],
      [r`h_\text{new}=h(\delta/\varepsilon)^{1/5}`, 'Step control for a fourth-order error estimate.'],
    ],
    example: {
      title: 'One RK4 step',
      q: r`Take one RK4 step of $h=0.1$ for $\dot y=-y$ from $y=1$.`,
      a: r`$k_1=-1$, $k_2=-0.95$, $k_3=-0.9525$, $k_4=-0.90475$, so $y_1=1-\tfrac{0.1}6(5.70975)=0.9048375$.`,
    },
    pitfall: ['“Higher order always means faster.”', 'Higher order pays off only when the solution is smooth; near discontinuities or with noisy forces low-order methods do as well for less work.'],
    extension: ['Why RK4 is not used for long orbits', 'It is very accurate per step but not symplectic, so over millions of orbits its energy drifts; Verlet-type methods win there.'],
    checks: [
      { p: 'One RK4 step of h = 0.1 for dy/dt = −y from y = 1: what is y₁? Seven decimals.', hint: r`$1-h+h^2/2-h^3/6+h^4/24$.`, num: 0.9048375, tol: 0.0000001, why: '1 − 0.1 + 0.005 − 0.000166667 + 0.0000041667 = 0.9048375.' },
      { p: 'For a fourth-order method, by roughly what factor does the global error fall when h is halved?', hint: r`Error $\propto h^4$.`, num: 16, tol: 0.5, why: '2⁴ = 16.' },
    ],
    qs: [
      nq('application', 'An adaptive fourth-order step of h = 0.1 has estimated error 10⁻⁴; the tolerance is 10⁻⁶. What is the next step (no safety factor)? Four decimals.', 0.0398, 0.0001, r`$0.1\times(10^{-2})^{1/5}\approx0.0398$.`, 'Adaptive step'),
      nq('application', 'How many evaluations of f does RK4 need to integrate to t = 10 with h = 0.1?', 400, 0, r`100 steps × 4.`, 'RK4'),
      nq('application', 'What is the largest stable RK4 step for dy/dt = −100y? Five decimals.', 0.02785, 0.00002, r`$\lambda h<2.785$.`, 'Stability region'),
      mc('concept', 'How does an embedded Runge–Kutta pair estimate its own error?', [
        ['It compares two answers of different order computed from the same evaluations', 'Correct.'],
        ['It compares with the exact solution', 'That is unknown.'],
        ['It repeats the step with h/2', 'That works too, but is not an embedded pair.'],
        ['It measures round-off', 'It estimates truncation error.'],
      ], 'The difference between orders approximates the error of the lower one.', 'Embedded pair'),
      mc('transfer', 'A comet passes close to the Sun once per orbit and is far away the rest of the time. What step strategy fits?', [
        ['Adaptive steps, small at perihelion and large far out', 'Correct.'],
        ['A fixed step chosen for the far part', 'It would fail at perihelion.'],
        ['A fixed step chosen for perihelion', 'Accurate but wasteful.'],
        ['Forward Euler with a tiny step', 'Inaccurate and expensive.'],
      ], 'Let the error estimate place the effort where the motion is fast.', 'Adaptive step'),
      mc('interpretation', 'Halving h reduces an RK4 code’s error by only a factor of 2. What should you suspect?', [
        ['A bug, or a non-smooth force that spoils the order', 'Correct.'],
        ['RK4 is really first order', 'Properly coded on smooth problems it is fourth order.'],
        ['The tolerance is too small', 'A fixed-step test has no tolerance.'],
        ['Round-off at every step size', 'Only at very small h.'],
      ], 'Convergence tests are the standard check of an integrator code.', 'RK4'),
    ],
  },
  {
    id: 'cph-u2-2-1',
    title: 'Random Numbers and Monte Carlo Integration',
    core: r`**Pseudo-random numbers.** Computers generate deterministic sequences that pass statistical tests of randomness. A linear congruential generator updates
$$x_{n+1}=(ax_n+c)\bmod m.$$
The Park–Miller “minimal standard” uses $a=16807$, $c=0$ and $m=2^{31}-1$; from seed 1 its first value is 16807. Dividing by $m$ gives numbers in $(0,1)$. Fixing the seed makes a simulation reproducible.

**Monte Carlo integration.** To estimate $I=\int_0^1f(x)\,dx$, average $f$ at $N$ random points:
$$I\approx\bar f=\frac1N\sum f(x_i),\qquad\sigma_{\bar f}=\frac{\sigma_f}{\sqrt N}.$$
- For $f=x^2$, $\sigma_f^2=\tfrac15-\tfrac19=\tfrac4{45}$, so 100 points give an error of 0.030.
- Hit-or-miss estimates $\pi$ from the fraction $p=\pi/4$ of random points in the unit square that fall inside the quarter circle. With $N=10^4$ the error on $\pi$ is $4\sqrt{p(1-p)/N}\approx0.016$.

**The $1/\sqrt N$ law.** One more correct digit costs 100 times more points. That is slow, but it holds in any number of dimensions. Grid methods need $n^d$ points for $n$ per axis, which is hopeless for $d=10$ or $d=3N$ particles. That is why Monte Carlo rules statistical physics.

**Dimension surprises.** The unit ball fills only $\pi^5/120\div2^{10}\approx0.25\,\%$ of the cube around it in ten dimensions. Hit-or-miss there wastes almost every point, which motivates sampling where the integrand matters (next topic).`,
    terms: [
      ['Pseudo-random number', 'A number from a deterministic sequence that passes statistical tests of randomness.'],
      ['Linear congruential generator', 'x_{n+1} = (a x_n + c) mod m.'],
      ['Seed', 'The starting value of a generator; the same seed reproduces the same run.'],
      ['Monte Carlo integration', 'Estimating an integral by averaging the integrand at random points.'],
      ['Standard error', 'σ/√N, the statistical error of a Monte Carlo average.'],
    ],
    math: [
      [r`x_{n+1}=(ax_n+c)\bmod m`, 'Linear congruential generator.'],
      [r`\sigma_{\bar f}=\sigma_f/\sqrt N`, 'Monte Carlo error.'],
      [r`\hat\pi=4\,N_\text{in}/N`, 'Hit-or-miss estimate of π.'],
    ],
    example: {
      title: 'How good is a Monte Carlo π?',
      q: r`What is the standard error of the hit-or-miss estimate of $\pi$ with $N=10^4$?`,
      a: r`$4\sqrt{(\pi/4)(1-\pi/4)/10^4}\approx4\times0.0041=0.0164$.`,
    },
    pitfall: ['“Random numbers from a computer are truly random.”', 'They are deterministic; good generators only imitate randomness, and poor ones (short periods, correlations) can bias results.'],
    extension: ['Quasi-random sequences', 'Low-discrepancy sequences (Sobol, Halton) fill space more evenly and can beat 1/√N for smooth integrands in moderate dimension.'],
    checks: [
      { p: 'What is the standard error of hit-or-miss π with N = 10 000? Four decimals.', hint: r`$4\sqrt{p(1-p)/N}$, $p=\pi/4$.`, num: 0.0164, tol: 0.0001, why: '4 × √(0.7854 × 0.2146/10⁴) ≈ 0.0164.' },
      { p: 'The Park–Miller generator x → 16807x mod (2³¹ − 1) starts from seed 1. What is its first value?', hint: 'One multiplication.', num: 16807, tol: 0, why: '16807 × 1 is below the modulus.' },
    ],
    qs: [
      nq('application', 'What is the standard error of the mean-value estimate of ∫₀¹ x² dx with N = 100? Four decimals.', 0.0298, 0.0001, r`$\sigma_f^2=4/45$, so $\sqrt{0.0889/100}\approx0.0298$.`, 'Standard error'),
      nq('application', 'By what factor must N grow to cut a Monte Carlo error tenfold?', 100, 0, r`Error $\propto N^{-1/2}$.`, 'Monte Carlo integration'),
      nq('application', 'What fraction of the 10-dimensional cube [−1, 1]¹⁰ lies inside the unit ball? Five decimals.', 0.00249, 0.00001, r`$(\pi^5/120)/2^{10}\approx2.550/1024$.`, 'Monte Carlo integration'),
      mc('concept', 'Why does Monte Carlo beat grid quadrature for a 30-dimensional integral?', [
        ['Its error falls as 1/√N whatever the dimension, while a grid needs n³⁰ points', 'Correct.'],
        ['Random points are more accurate than grid points', 'In one dimension grids win easily.'],
        ['Monte Carlo has no error', 'It has a statistical error.'],
        ['Grids cannot handle 30 dimensions in principle', 'They can, but at impossible cost.'],
      ], 'The curse of dimensionality hits grids, not sampling.', 'Monte Carlo integration'),
      mc('transfer', 'You rerun a simulation and get a different answer, then cannot reproduce a bug. What should you change?', [
        ['Fix and record the random seed', 'Correct.'],
        ['Use more random numbers', 'That does not make runs repeatable.'],
        ['Switch to a true random source', 'That makes repetition impossible.'],
        ['Average several runs', 'Useful for errors, not for reproducing a bug.'],
      ], 'A fixed seed makes pseudo-random runs reproducible.', 'Seed'),
      mc('interpretation', 'A Monte Carlo estimate of π gives 3.152 ± 0.016. What should you conclude?', [
        ['It agrees with π within one standard error; nothing is wrong', 'Correct: 3.152 − 3.1416 = 0.010.'],
        ['The generator is biased', '0.6σ is an ordinary fluctuation.'],
        ['The estimate is exact to three decimals', 'Only to about ±0.016.'],
        ['More points will make it exactly π', 'They shrink the error, not to zero.'],
      ], 'Judge deviations against the standard error.', 'Standard error'),
    ],
  },
  {
    id: 'cph-u2-2-2',
    title: 'Importance Sampling and the Metropolis Algorithm',
    core: r`**Importance sampling.** Draw points from a density $p(x)$ that resembles the integrand, and average $f/p$:
$$\int f\,dx=\Big\langle\frac fp\Big\rangle_p,\qquad\sigma^2=\Big\langle\frac{f^2}{p^2}\Big\rangle_p-I^2.$$
The closer $p$ is to $|f|/I$, the smaller the variance. For $\int_0^\infty xe^{-x}dx=1$, sampling $x$ from $e^{-x}$ leaves $f/p=x$, whose variance is 1.

**Thermal averages.** In statistical physics the natural density is the Boltzmann weight $e^{-E/kT}/Z$. The partition function $Z$ is unknown, so direct sampling is impossible.

**The Metropolis algorithm** builds a Markov chain whose states occur with Boltzmann probabilities:
1. propose a small random change;
2. compute the energy change $\Delta E$;
3. accept with probability $\min(1,e^{-\Delta E/kT})$; otherwise keep the old state, and count it again.

Downhill moves are always accepted. A move uphill by $\Delta E=2kT$ is accepted 13.5 % of the time. To accept an uphill move of $\Delta E=1$ half the time needs $kT=1/\ln2\approx1.44$.

**Why it works.** The acceptance rule satisfies detailed balance,
$$P(a)\,W(a\to b)=P(b)\,W(b\to a),$$
so the Boltzmann distribution is stationary. Together with ergodicity, the chain converges to it from any start.

**Correlated samples.** Successive states are correlated. With an integrated autocorrelation time $\tau$, $N$ samples carry about $N/(2\tau+1)$ independent ones. So $10^4$ samples with $\tau=4.5$ are worth only 1000, and error bars must account for this.
- Discard the first part of the run (equilibration).
- Use binning or blocking to estimate honest errors.`,
    terms: [
      ['Importance sampling', 'Drawing points from a density shaped like the integrand to reduce variance.'],
      ['Markov chain', 'A sequence of states where each depends only on the one before.'],
      ['Metropolis algorithm', 'Accept a proposed move with probability min(1, e^(−ΔE/kT)).'],
      ['Detailed balance', 'P(a)W(a → b) = P(b)W(b → a), which makes P stationary.'],
      ['Autocorrelation time', 'How many steps a chain needs to forget its past; it reduces the effective sample size.'],
    ],
    math: [
      [r`A(a\to b)=\min\!\left(1,e^{-\Delta E/kT}\right)`, 'Metropolis acceptance.'],
      [r`P(a)W(a\to b)=P(b)W(b\to a)`, 'Detailed balance.'],
      [r`N_\text{eff}=N/(2\tau+1)`, 'Effective number of independent samples.'],
    ],
    example: {
      title: 'Accepting an uphill move',
      q: r`A proposed move raises the energy by $2kT$. How often is it accepted?`,
      a: r`$e^{-2}\approx0.135$, so about one time in seven.`,
    },
    pitfall: ['“Rejected moves should be thrown away.”', 'A rejected move means the old state is counted again; dropping it biases the averages.'],
    extension: ['Beyond Metropolis', 'Cluster algorithms (Swendsen–Wang, Wolff) flip whole correlated regions and beat critical slowing down near phase transitions.'],
    checks: [
      { p: 'What is the Metropolis acceptance probability of a move with ΔE = 2 at kT = 1? Four decimals.', hint: r`$e^{-\Delta E/kT}$.`, num: 0.1353, tol: 0.0001, why: 'e⁻² ≈ 0.1353.' },
      { p: 'A chain of 10 000 samples has autocorrelation time τ = 4.5. How many effectively independent samples does it hold?', hint: r`$N/(2\tau+1)$.`, num: 1000, tol: 0, why: '10 000/10 = 1000.' },
    ],
    qs: [
      nq('application', 'Estimating ∫₀^∞ x e^(−x) dx by sampling x from e^(−x), what is the variance of each sample f/p?', 1, 0.001, r`$f/p=x$, with $\langle x^2\rangle-\langle x\rangle^2=2-1$.`, 'Importance sampling'),
      nq('application', 'What is the Metropolis acceptance probability of a move with ΔE = −1?', 1, 0, r`Downhill moves are always accepted.`, 'Metropolis algorithm'),
      nq('application', 'At what kT is an uphill move of ΔE = 1 accepted half the time? Four decimals.', 1.4427, 0.0001, r`$e^{-1/kT}=1/2$ gives $kT=1/\ln2$.`, 'Metropolis algorithm'),
      mc('concept', 'Why does Metropolis sampling not need the partition function Z?', [
        ['Acceptance depends only on the ratio of Boltzmann weights, in which Z cancels', 'Correct.'],
        ['Z is always 1', 'It depends on T and the system.'],
        ['It estimates Z first', 'It never computes Z.'],
        ['It samples uniformly', 'It samples the Boltzmann distribution.'],
      ], 'Only e^(−ΔE/kT) enters.', 'Metropolis algorithm'),
      mc('transfer', 'Your proposals change a particle’s position so much that 99 % are rejected. What should you do?', [
        ['Shrink the proposal step, aiming for acceptance of tens of per cent', 'Correct.'],
        ['Raise the temperature', 'That changes the physics.'],
        ['Accept all moves', 'That breaks detailed balance.'],
        ['Nothing; low acceptance is ideal', 'The chain barely moves, so τ is huge.'],
      ], 'Tune the step for efficient exploration, not for any particular acceptance.', 'Autocorrelation time'),
      mc('interpretation', 'An energy average from 10⁵ Metropolis steps has a naive error bar of 0.001, but repeated runs scatter by 0.01. Why?', [
        ['Correlated samples: the naive error ignores the autocorrelation time', 'Correct.'],
        ['The generator is broken', 'Correlations are expected in any Markov chain.'],
        ['The temperature drifts', 'It is fixed.'],
        ['Detailed balance fails', 'It holds; errors are just underestimated.'],
      ], 'Here 2τ + 1 ≈ 100, inflating the error tenfold.', 'Autocorrelation time'),
    ],
  },
  {
    id: 'cph-u2-2-3',
    title: 'The Ising Model',
    core: r`**The model.** Spins $s_i=\pm1$ sit on a lattice, and neighbours interact:
$$E=-J\sum_{\langle ij\rangle}s_is_j-H\sum_is_i.$$
With $J>0$ aligned neighbours lower the energy. On an $L\times L$ square lattice with periodic boundaries there are $2L^2$ bonds, so the all-up state with $H=0$ has $E=-2JL^2$: $-200J$ for $L=10$.

**Single-spin Metropolis.** Flipping spin $i$ changes the energy by
$$\Delta E=2Js_i\sum_\text{nn}s_j.$$
With four neighbours this takes only the values $-8J,-4J,0,4J,8J$, so the acceptance factors can be computed once. Flipping a spin whose four neighbours all agree with it costs $8J$.

**The phase transition.** In two dimensions Onsager solved the model exactly. It orders below
$$\frac{kT_c}J=\frac2{\ln(1+\sqrt2)}\approx2.269,$$
and the spontaneous magnetisation per spin is
$$m=\left[1-\sinh^{-4}(2J/kT)\right]^{1/8}.$$
At $kT=2J$, $m\approx0.911$; it falls to zero at $T_c$ with exponent $\beta=1/8$. Mean-field theory predicts $kT_c=4J$, far too high, because it ignores fluctuations.

**Simulating near $T_c$.**
- Finite lattices round the transition off; $|m|$ of a small lattice stays nonzero above $T_c$.
- Correlations grow and single-spin updates slow down (critical slowing down).
- At $T_c$ the $8J$ flip is accepted only 3 % of the time, while clusters of all sizes appear.
- Finite-size scaling of runs at several $L$ recovers the exponents.`,
    terms: [
      ['Ising model', 'A lattice of ±1 spins with nearest-neighbour coupling J.'],
      ['Spontaneous magnetisation', 'The net alignment that appears below T_c without a field.'],
      ['Critical temperature', 'kT_c/J = 2/ln(1 + √2) ≈ 2.269 for the square lattice.'],
      ['Critical slowing down', 'The growth of correlation times near a phase transition.'],
      ['Finite-size scaling', 'Extracting infinite-system behaviour from how results change with lattice size.'],
    ],
    math: [
      [r`E=-J\sum_{\langle ij\rangle}s_is_j`, 'Ising energy without a field.'],
      [r`\Delta E=2Js_i\textstyle\sum_\text{nn}s_j`, 'Cost of flipping one spin.'],
      [r`m=\left[1-\sinh^{-4}(2J/kT)\right]^{1/8},\ T<T_c`, 'Onsager–Yang magnetisation.'],
    ],
    example: {
      title: 'How ordered at kT = 2J?',
      q: r`What is the spontaneous magnetisation of the infinite square-lattice Ising model at $kT=2J$?`,
      a: r`$\sinh(1)=1.1752$, so $\sinh^{-4}=0.5243$ and $m=(0.4757)^{1/8}\approx0.911$.`,
    },
    pitfall: ['“A simulated small lattice with nonzero |m| above T_c shows the transition is higher.”', 'Finite lattices always have some net |m|; only the trend with L locates T_c.'],
    extension: ['Universality', 'Liquid–gas critical points share the Ising exponents in three dimensions, so this toy model predicts real fluids near criticality.'],
    checks: [
      { p: 'What is kT_c/J for the square-lattice Ising model? Four decimals.', hint: r`$2/\ln(1+\sqrt2)$.`, num: 2.2692, tol: 0.0001, why: '2/0.8814 ≈ 2.2692.' },
      { p: 'What energy (in J) does it cost to flip a spin whose four neighbours all point the same way as it?', hint: r`$2Js_i\sum s_j$.`, num: 8, tol: 0, why: '2 × 1 × 4 = 8.' },
    ],
    qs: [
      nq('application', 'What is the Onsager magnetisation per spin at kT = 2J? Four decimals.', 0.9113, 0.0001, r`$[1-\sinh^{-4}(1)]^{1/8}$.`, 'Spontaneous magnetisation'),
      nq('application', 'What is the energy (in J) of the all-up state on a 10 × 10 lattice with periodic boundaries and no field?', -200, 0, r`200 bonds, each $-J$.`, 'Ising model'),
      nq('application', 'At T_c, with what probability is an 8J flip accepted? Four decimals.', 0.0294, 0.0001, r`$e^{-8/2.2692}\approx0.0294$.`, 'Critical slowing down'),
      mc('concept', 'Why does mean-field theory overestimate T_c?', [
        ['It replaces fluctuating neighbours by their average, ignoring fluctuations that destroy order', 'Correct.'],
        ['It uses the wrong number of neighbours', 'It uses four.'],
        ['It ignores the field', 'With H = 0 there is none.'],
        ['It assumes quantum spins', 'It is classical.'],
      ], 'Fluctuations matter most in low dimensions.', 'Critical temperature'),
      mc('transfer', 'Near T_c your single-spin Metropolis run needs ever longer to give stable averages. What helps most?', [
        ['A cluster algorithm such as Wolff', 'Correct.'],
        ['Smaller lattices only', 'That worsens finite-size effects.'],
        ['A higher temperature', 'That changes what you study.'],
        ['Fewer sweeps', 'That makes it worse.'],
      ], 'Cluster moves flip correlated regions at once.', 'Critical slowing down'),
      mc('interpretation', 'Simulations of L = 8, 16 and 32 at kT = 2.5J give |m| = 0.31, 0.19 and 0.11. What do they show?', [
        ['The system is disordered at 2.5J; |m| falls towards zero as L grows', 'Correct.'],
        ['The system is ordered at 2.5J', 'Order would keep |m| near a constant.'],
        ['T_c is above 2.5J', 'The trend says the opposite.'],
        ['The simulation is broken', 'This is the expected finite-size behaviour.'],
      ], 'Above T_c, finite-size |m| shrinks roughly like 1/L.', 'Finite-size scaling'),
    ],
  },
];
