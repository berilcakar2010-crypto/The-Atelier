import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Classical Mechanics Unit 7: Hamiltonian mechanics. Take g = 9.8 m/s². */
export const cmD: NoteSpec[] = [
  {
    id: 'cm-u7-7-1',
    title: 'The Legendre Transform and Hamilton’s Equations',
    core: r`Lagrange’s equations are $n$ second-order equations in $q$. Hamilton’s idea is to trade $\dot q$ for the momentum $p=\partial L/\partial\dot q$, giving $2n$ **first-order** equations in $(q,p)$.

**The Legendre transform.** It swaps a variable for the slope of a function with respect to it. For a convex $f(x)$, set $s=f'(x)$ and $g(s)=sx-f(x)$; then $g'(s)=x$. Applied to the Lagrangian, it defines the **Hamiltonian**
$$H(q,p,t)=\sum_ip_i\dot q_i-L,$$
written as a function of $q$ and $p$ (eliminate $\dot q$).

**Hamilton’s equations**:
$$\dot q_i=\frac{\partial H}{\partial p_i},\qquad \dot p_i=-\frac{\partial H}{\partial q_i},\qquad \frac{dH}{dt}=\frac{\partial H}{\partial t}.$$
- If $H$ has no explicit $t$, it is conserved.
- For $L=T-V$ with $T$ quadratic in velocities and no time dependence, $H=T+V$, the energy.

Examples:
- Oscillator: $H=\dfrac{p^2}{2m}+\tfrac12kq^2$ gives $\dot q=p/m$ and $\dot p=-kq$.
- Central force: $H=\dfrac{p_r^2}{2m}+\dfrac{p_\theta^2}{2mr^2}+U(r)$.`,
    terms: [
      ['Canonical momentum', r`$p=\partial L/\partial\dot q$.`],
      ['Hamiltonian', r`$H=\sum p\dot q-L$, as a function of $q$, $p$ and $t$.`],
      ['Legendre transform', 'Replacing a variable by the slope with respect to it.'],
    ],
    math: [
      [r`H=\sum_ip_i\dot q_i-L`, 'The Hamiltonian.'],
      [r`\dot q=\frac{\partial H}{\partial p},\qquad\dot p=-\frac{\partial H}{\partial q}`, 'Hamilton’s equations.'],
    ],
    example: {
      title: 'The harmonic oscillator',
      q: r`From $L=\tfrac12m\dot q^2-\tfrac12kq^2$, find $H$ and Hamilton’s equations.`,
      a: r`$p=m\dot q$, so $\dot q=p/m$ and $H=p\dot q-L=\dfrac{p^2}{2m}+\tfrac12kq^2$. Then $\dot q=p/m$ and $\dot p=-kq$; together, $m\ddot q=-kq$.`,
    },
    pitfall: [r`Canonical momentum is always $m\dot q$.`, r`It is $\partial L/\partial\dot q$. For an angle it is an angular momentum ($mr^2\dot\theta$); for a charged particle in a magnetic field it is $m\mathbf v+q\mathbf A$.`],
    extension: ['From Hamilton to Schrödinger', r`In quantum mechanics the Hamiltonian becomes an operator, with $p\to-i\hbar\,\partial/\partial q$, and $H$ generates time evolution: $i\hbar\,\partial_t\psi=\hat H\psi$. The Hamiltonian form of classical mechanics is the bridge.`],
    checks: [
      { p: r`$H=p^2/2m+\tfrac12kq^2$ with $m=2$, $k=8$, $q=1$, $p=4$. Value of $H$?`, hint: 'Add kinetic and potential terms.', num: 8, tol: 0, why: r`$16/4+4=8$.` },
      { p: r`Same Hamiltonian with $m=3$, $p=6$: value of $\dot q$?`, hint: r`$\partial H/\partial p=p/m$.`, num: 2, tol: 0, why: r`$6/3=2$.` },
    ],
    qs: [
      nq('application', r`The Legendre transform of $f(x)=x^2$ is $g(s)=s^2/4$. What is $g(2)$?`, 1, 0.001, r`$s=2x$ so $x=s/2$, and $g=sx-x^2=s^2/4=1$.`, 'Legendre transform'),
      nq('application', r`Central force with $m=1$, $U=-1/r$. At $r=1$, $p_r=1$, $p_\theta=2$, what is $H$?`, 1.5, 0.001, r`$\tfrac12+\tfrac{4}{2}-1=1.5$.`, 'Hamiltonian in polar coordinates'),
      nq('application', r`Pendulum: $H=\dfrac{p^2}{2mL^2}-mgL\cos\theta$ with $m=1$ kg, $L=1$ m. Value of $\dot p$ at $\theta=30^\circ$?`, -4.9, 0.001, r`$\dot p=-\partial H/\partial\theta=-mgL\sin\theta=-4.9$.`, 'Hamilton’s equations'),
      mc('concept', 'How many first-order equations does Hamilton’s formulation give for n degrees of freedom?', [
        ['2n', 'Correct: one for each q and each p.'],
        ['n', 'That counts second-order equations.'],
        [r`$n^2$`, 'No.'],
        ['1', 'Only for the energy.'],
      ], 'Phase space has 2n dimensions.', 'Hamilton’s equations'),
      mc('transfer', 'Why did quantum mechanics grow out of the Hamiltonian form rather than Newton’s?', [
        ['The Hamiltonian, as the generator of time evolution, carries over to an operator acting on wavefunctions', 'Correct.'],
        ['Newton’s laws use calculus', 'So does quantum mechanics.'],
        ['Hamilton’s equations are approximate', 'They are exact classically.'],
        ['Forces do not exist in quantum mechanics', 'The reason is structural, not this.'],
      ], 'H generates time evolution in both theories.', 'Hamiltonian formulation'),
      mc('interpretation', r`A system’s Hamiltonian has no explicit time dependence. What can you say?`, [
        [r`$H$ is conserved along every trajectory`, r`Correct: $dH/dt=\partial H/\partial t=0$.`],
        [r`$q$ is constant`, 'No.'],
        [r`$p$ is constant`, 'Only if q is cyclic.'],
        ['The motion is periodic', 'Not necessarily.'],
      ], r`$dH/dt=\partial H/\partial t$.`, 'Conservation of H', 3),
    ],
  },
  {
    id: 'cm-u7-7-2',
    title: 'Phase Space',
    core: r`**Phase space** has coordinates $(q,p)$: $2n$ dimensions for $n$ degrees of freedom. A point fixes the state completely, and Hamilton’s equations give a velocity at every point. Two consequences:
- Trajectories never cross: through each point passes exactly one.
- For time-independent $H$, each trajectory lies on a level curve $H=E$.

**Oscillator.** The level curves are ellipses
$$\frac{p^2}{2m}+\tfrac12m\omega^2q^2=E,$$
with semi-axes $\sqrt{2E/m\omega^2}$ and $\sqrt{2mE}$ and enclosed area $2\pi E/\omega$.

**Pendulum.** $H=\dfrac{p^2}{2mL^2}-mgL\cos\theta$ shows the main features:
- **Libration**: closed loops around $\theta=0$ for $E<mgL$, swinging back and forth.
- **Rotation**: wavy open curves for $E>mgL$, going over the top.
- The **separatrix** at $E=mgL$ divides them. It runs into the **saddle** point at $\theta=\pi$ (the inverted pendulum).

Fixed points are where $\dot q=\dot p=0$. A **centre** is surrounded by closed orbits (stable); a **saddle** has orbits approaching and leaving (unstable).`,
    terms: [
      ['Phase space', r`The space of $(q,p)$; one point per state.`],
      ['Separatrix', 'The curve separating qualitatively different motions.'],
      ['Libration and rotation', 'Back-and-forth versus all-the-way-round motion of an angle.'],
    ],
    math: [[r`\oint p\,dq=\frac{2\pi E}{\omega}`, 'Area enclosed by an oscillator’s orbit.']],
    example: {
      title: 'An oscillator’s ellipse',
      q: r`$m=1$, $k=4$ (so $\omega=2$), $E=2$. Find the largest $q$ and $p$ and the area of the orbit.`,
      a: r`$q_{\max}=\sqrt{2E/k}=1$, $p_{\max}=\sqrt{2mE}=2$. Area $=\pi\cdot1\cdot2=2\pi$, which equals $2\pi E/\omega$.`,
    },
    pitfall: ['A pendulum that just reaches the top in finite time will tip over.', r`On the separatrix ($E=mgL$ exactly) the pendulum approaches the inverted position ever more slowly and takes infinite time to reach it. That is the signature of a saddle point.`],
    extension: ['Power-grid stability', r`A generator connected to the grid obeys a “swing equation” with the same form as a pendulum’s. After a fault, engineers check whether the rotor’s state stays inside the separatrix (it settles back into step) or crosses it (it slips poles and must be disconnected).`],
    checks: [
      { p: r`Oscillator with $E=2$ and $\omega=1$. Area enclosed by its phase-space orbit?`, hint: r`$2\pi E/\omega$.`, num: 12.566, tol: 0.002, why: r`$4\pi$.` },
      { p: 'A 1 m pendulum. Minimum speed at the bottom to go over the top (m/s)?', hint: r`$\tfrac12mv^2=2mgL$.`, num: 6.261, tol: 0.002, why: r`$v=2\sqrt{gL}=2\sqrt{9.8}$.` },
    ],
    qs: [
      nq('application', r`Oscillator: $m=1$, $k=4$, $E=2$. Largest $p$?`, 2, 0.001, r`$p_{\max}=\sqrt{2mE}=2$.`, 'Phase-space ellipse'),
      nq('application', 'Same oscillator: largest q?', 1, 0.001, r`$\sqrt{2E/k}=1$.`, 'Phase-space ellipse'),
      nq('application', r`A 0.5 m pendulum: angular speed at the bottom on the separatrix (rad/s)?`, 8.854, 0.002, r`$\tfrac12mL^2\dot\theta^2=2mgL$ gives $\dot\theta=2\sqrt{g/L}=2\sqrt{19.6}\approx8.854$.`, 'Separatrix'),
      mc('concept', 'Why can’t two trajectories in phase space cross?', [
        ['A point in phase space fixes the future uniquely, so only one trajectory passes through it', 'Correct.'],
        ['Energy forbids it', 'Different energies already never meet.'],
        ['They can cross at fixed points', 'Fixed points are trajectories themselves.'],
        ['They cross but rarely', 'Never, for smooth H.'],
      ], 'Determinism.', 'Phase space'),
      mc('transfer', 'After a short circuit, a generator’s rotor angle and speed are plotted on a pendulum-like phase portrait. When will it stay in step with the grid?', [
        ['If its state ends up inside the separatrix around the stable equilibrium', 'Correct.'],
        ['If it crosses the separatrix', 'Then it slips.'],
        ['Always', 'Large faults cause loss of synchronism.'],
        ['Only if its speed is zero', 'It can oscillate and settle.'],
      ], 'Inside: libration; outside: rotation.', 'Separatrix'),
      mc('interpretation', 'On a pendulum’s phase portrait, one trajectory is a closed loop around the origin and another is a wavy line across the top. What do they represent?', [
        ['A back-and-forth swing, and a pendulum going round and round', 'Correct.'],
        ['Two swings with different lengths', 'Same pendulum.'],
        ['A damped and an undamped pendulum', 'No damping here.'],
        ['Stable and unstable equilibria', 'Those are points.'],
      ], 'Libration and rotation.', 'Pendulum phase portrait', 3),
    ],
  },
  {
    id: 'cm-u7-7-3',
    title: 'Poisson Brackets',
    core: r`For two functions on phase space, the **Poisson bracket** is
$$\{f,g\}=\sum_i\left(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\right).$$
Its main use: the time derivative of any quantity is
$$\frac{df}{dt}=\{f,H\}+\frac{\partial f}{\partial t}.$$
So a quantity with no explicit time dependence is **conserved exactly when** $\{f,H\}=0$.

Properties:
- Antisymmetry: $\{f,g\}=-\{g,f\}$.
- Linearity, and the product rule: $\{fg,h\}=f\{g,h\}+\{f,h\}g$.
- The **Jacobi identity**: $\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0$.
- Fundamental brackets: $\{q_i,p_j\}=\delta_{ij}$, and $\{q_i,q_j\}=\{p_i,p_j\}=0$.

**Poisson’s theorem.** If $f$ and $g$ are conserved, so is $\{f,g\}$ (by the Jacobi identity).

**Angular momentum**: $\{L_x,L_y\}=L_z$ (and cyclic versions). So if $L_x$ and $L_y$ are conserved, $L_z$ must be too. For the Kepler problem, the **Runge–Lenz vector** is also conserved; its constant direction is why the orbit does not precess.`,
    terms: [
      ['Poisson bracket', r`$\{f,g\}$, the bilinear operation that gives time evolution: $\dot f=\{f,H\}$.`],
      ['Jacobi identity', 'The cyclic sum of nested brackets vanishes.'],
      ['Runge–Lenz vector', 'A conserved vector pointing to the perihelion of a Kepler orbit.'],
    ],
    math: [
      [r`\frac{df}{dt}=\{f,H\}+\frac{\partial f}{\partial t}`, 'Time evolution.'],
      [r`\{q_i,p_j\}=\delta_{ij}`, 'Fundamental brackets.'],
    ],
    example: {
      title: 'Oscillator equations from brackets',
      q: r`$H=\dfrac{p^2}{2m}+\tfrac12kq^2$. Compute $\{q,H\}$ and $\{p,H\}$.`,
      a: r`$\{q,H\}=\partial H/\partial p=p/m$ and $\{p,H\}=-\partial H/\partial q=-kq$: Hamilton’s equations again.`,
    },
    pitfall: [r`$\{f,g\}=\{g,f\}$.`, r`The bracket is antisymmetric: $\{q,p\}=1$ but $\{p,q\}=-1$. In particular $\{f,f\}=0$, which is why $H$ is conserved: $\dot H=\{H,H\}=0$ when $H$ has no explicit $t$.`],
    extension: ['From brackets to commutators', r`Dirac noticed that quantum commutators obey the same algebra as Poisson brackets, with $\{f,g\}\to[\hat f,\hat g]/i\hbar$. The classical $\{q,p\}=1$ becomes $[\hat x,\hat p]=i\hbar$, the root of the uncertainty principle.`],
    checks: [
      { p: r`Value of $\{q,p\}$?`, hint: 'Fundamental bracket.', num: 1, tol: 0, why: r`$1\cdot1-0\cdot0=1$.` },
      { p: r`Value of $\{q^2,p\}$ at $q=3$?`, hint: r`$\partial(q^2)/\partial q\cdot\partial p/\partial p$.`, num: 6, tol: 0, why: r`$2q=6$.` },
    ],
    qs: [
      nq('application', r`$H=\tfrac12(p^2+q^2)$. Value of $\frac{d}{dt}(qp)=\{qp,H\}$ at $q=1$, $p=2$?`, 3, 0.001, r`$\{qp,H\}=p\cdot p-q\cdot q=p^2-q^2=4-1=3$.`, 'Time evolution'),
      nq('application', r`$L_z=xp_y-yp_x$. Value of $\{L_z,x\}$ at $y=2$?`, 2, 0.001, r`$\{L_z,x\}=-\partial L_z/\partial p_x\cdot\partial x/\partial x=y=2$.`, 'Angular momentum brackets'),
      nq('application', r`Value of $\{x,p_x^2\}$ at $p_x=1.5$?`, 3, 0.001, r`$\partial x/\partial x\cdot\partial(p_x^2)/\partial p_x=2p_x=3$.`, 'Computing brackets'),
      mc('concept', r`When is a quantity $f(q,p)$ with no explicit time dependence conserved?`, [
        [r`When $\{f,H\}=0$`, 'Correct.'],
        [r`When $\{f,q\}=0$`, 'That says f does not depend on p.'],
        [r`When $f=H$ only`, 'Any f with zero bracket is conserved.'],
        [r`When $\{f,p\}=0$`, 'That says f does not depend on q.'],
      ], r`$\dot f=\{f,H\}$.`, 'Conserved quantities'),
      mc('transfer', 'Quantum mechanics replaces Poisson brackets with commutators. What becomes of {q, p} = 1?', [
        [r`$[\hat x,\hat p]=i\hbar$, so position and momentum cannot both be sharp`, 'Correct.'],
        [r`$[\hat x,\hat p]=0$`, 'Then both could be sharp.'],
        ['It has no quantum counterpart', 'It is the central one.'],
        [r`$[\hat x,\hat p]=1$`, r`The factor $i\hbar$ is essential.`],
      ], 'Dirac’s correspondence.', 'Quantisation'),
      mc('interpretation', r`A system conserves $L_x$ and $L_y$. What does Poisson’s theorem say?`, [
        [r`$L_z=\{L_x,L_y\}$ is conserved too`, 'Correct.'],
        [r`$L_z$ cannot be conserved`, 'It must be.'],
        ['Nothing more', 'The bracket of conserved quantities is conserved.'],
        ['Energy is not conserved', 'Unrelated.'],
      ], 'Brackets of conserved quantities are conserved.', 'Poisson’s theorem', 3),
    ],
  },
  {
    id: 'cm-u7-7-4',
    title: 'Liouville’s Theorem',
    core: r`Follow not one state but a cloud of them: a region of phase space, such as an ensemble of identical systems with slightly different starting conditions. Each point moves by Hamilton’s equations. The flow velocity $(\dot q,\dot p)$ has divergence
$$\frac{\partial\dot q}{\partial q}+\frac{\partial\dot p}{\partial p}=\frac{\partial^2H}{\partial q\,\partial p}-\frac{\partial^2H}{\partial p\,\partial q}=0.$$
**Liouville’s theorem**: phase-space volume is conserved. The flow is like an incompressible fluid. Equivalently, the density of points is constant along each trajectory.

Pictures:
- Free particles: a square of initial states shears into a parallelogram of the same area, because faster particles move ahead.
- Oscillator: the region rotates rigidly around the origin.
- Pendulum: the region stretches into long thin filaments near the separatrix, with constant area.

With friction the theorem fails. A damped oscillator $\dot p=-kq-2\gamma p$ has divergence $-2\gamma$, so areas shrink like $e^{-2\gamma t}$ and all states collapse onto the attractor at rest.

**Poincaré recurrence.** In a bounded region, volume preservation means almost every state eventually returns arbitrarily close to where it started. The time this takes can be astronomically long.`,
    terms: [
      ['Liouville’s theorem', 'Hamiltonian flow preserves phase-space volume.'],
      ['Ensemble', 'A collection of copies of a system with different initial states.'],
      ['Attractor', 'A set that nearby states approach; possible only in dissipative systems.'],
    ],
    math: [[r`\frac{\partial\dot q}{\partial q}+\frac{\partial\dot p}{\partial p}=0`, 'Hamiltonian flow is divergence-free.']],
    example: {
      title: 'Free particles shear',
      q: r`Free particles ($m=1$) start with $q\in[0,0.1]$ and $p\in[0,0.2]$. After $t=5$, what is the spread in $q$, and what is the area?`,
      a: r`$q(t)=q_0+p_0t$, so the spread becomes $0.1+0.2\cdot5=1.1$. The rectangle has sheared into a parallelogram with the same area, $0.1\cdot0.2=0.02$.`,
    },
    pitfall: ['If a region spreads out in position, its phase-space volume must grow.', r`Spreading in $q$ is matched by thinning elsewhere: the region becomes a long, thin parallelogram or filament. Its area is exactly conserved.`],
    extension: ['Cooling particle beams', r`Magnets in an accelerator act on beams through Hamiltonian forces, so by Liouville they cannot shrink a beam’s phase-space volume. Squeezing beams needed a non-Hamiltonian trick: stochastic cooling, which measures and corrects the beam. Simon van der Meer shared the 1984 Nobel Prize partly for it, as it made the antiproton beams that found the W and Z bosons.`],
    checks: [
      { p: r`Flow $\dot q=p$, $\dot p=-q$. Divergence of the flow?`, hint: r`$\partial\dot q/\partial q+\partial\dot p/\partial p$.`, num: 0, tol: 0, why: '0 + 0.' },
      { p: r`Damped oscillator with $\gamma=0.5$ s⁻¹. Factor by which phase-space area shrinks after 2 s?`, hint: r`$e^{-2\gamma t}$.`, num: 0.1353, tol: 0.0005, why: r`$e^{-2}\approx0.135$.` },
    ],
    qs: [
      nq('application', r`Free particles ($m=1$) fill the unit square $q,p\in[0,1]$. Area of the region after $t=3$?`, 1, 0.001, r`Shear preserves area: still 1.`, 'Liouville’s theorem'),
      nq('application', r`Free particles ($m=2$) start with $q\in[0,0.2]$, $p\in[0,0.4]$. Spread in $q$ after $t=10$?`, 2.2, 0.001, r`$0.2+0.4\cdot10/2=2.2$.`, 'Shear in phase space'),
      nq('application', r`Damped oscillator, $\gamma=0.1$ s⁻¹. Time for phase-space area to halve (s)?`, 3.466, 0.002, r`$e^{-0.2t}=1/2$ gives $t=\ln2/0.2\approx3.47$ s.`, 'Dissipation'),
      mc('concept', 'What does Liouville’s theorem say?', [
        ['Hamiltonian flow preserves phase-space volume', 'Correct.'],
        ['Every trajectory is periodic', 'No.'],
        ['Energy spreads evenly in phase space', 'That is a statistical assumption.'],
        ['Phase-space regions keep their shape', 'Shapes distort; volume stays.'],
      ], 'Incompressible flow.', 'Liouville’s theorem'),
      mc('transfer', 'Why could accelerator physicists not shrink antiproton beams using magnets alone?', [
        ['Magnetic forces are Hamiltonian, so they conserve phase-space volume', 'Correct; cooling needed a dissipative feedback.'],
        ['Magnets are too weak', 'Strength is not the issue.'],
        ['Antiprotons have no charge', 'They are charged.'],
        ['Beams cannot be focused', 'They can be focused, at the cost of spreading momentum.'],
      ], 'Liouville limits conservative optics.', 'Beam cooling'),
      mc('interpretation', 'In a simulation, a cloud of states shrinks onto a single point. What can you conclude?', [
        ['The system is dissipative, not Hamiltonian', 'Correct.'],
        ['The system is Hamiltonian', 'Hamiltonian flow cannot shrink volume.'],
        ['The states have equal energy', 'Not implied.'],
        ['Liouville’s theorem is wrong', 'It only applies to Hamiltonian systems.'],
      ], 'Attractors need dissipation.', 'Attractors', 3),
    ],
  },
  {
    id: 'cm-u7-7-5',
    title: 'Canonical Transformations',
    core: r`A change of phase-space coordinates $(q,p)\to(Q,P)$ is **canonical** if Hamilton’s equations keep their form in the new coordinates. For one degree of freedom, the test is
$$\{Q,P\}_{q,p}=1.$$
Canonical transformations also preserve phase-space area.

Examples:
- **Swap**: $Q=p$, $P=-q$. Position and momentum are on an equal footing.
- **Scaling**: $Q=aq$, $P=p/a$.
- **Generating functions**: a function $F_1(q,Q)$ produces a canonical map through $p=\partial F_1/\partial q$ and $P=-\partial F_1/\partial Q$. There are three other types mixing old and new variables.

**Action–angle variables.** For the oscillator, set $q=\sqrt{2I/m\omega}\,\sin\theta$ and $p=\sqrt{2Im\omega}\,\cos\theta$. Then
$$H=\omega I.$$
- $I$ is conserved, and $\dot\theta=\partial H/\partial I=\omega$: the angle just advances uniformly.
- The **action** $I=\dfrac1{2\pi}\oint p\,dq$ is the orbit’s area divided by $2\pi$, here $E/\omega$.

The action is an **adiabatic invariant**. If a parameter changes slowly compared with the period, $I$ stays (nearly) constant even though $E$ and $\omega$ change. Shorten a pendulum slowly so that $\omega$ doubles, and its energy doubles.`,
    terms: [
      ['Canonical transformation', r`A change of variables preserving Hamilton’s equations; $\{Q,P\}=1$.`],
      ['Generating function', 'A function of old and new variables that defines a canonical map.'],
      ['Action–angle variables', r`Coordinates $(\theta,I)$ in which $H=H(I)$ and the angle advances uniformly.`],
    ],
    math: [
      [r`\{Q,P\}_{q,p}=1`, 'Test for a canonical transformation.'],
      [r`I=\frac1{2\pi}\oint p\,dq`, 'The action variable.'],
    ],
    example: {
      title: 'Is the swap canonical?',
      q: r`Check $Q=p$, $P=-q$.`,
      a: r`$\{Q,P\}=\dfrac{\partial p}{\partial q}\dfrac{\partial(-q)}{\partial p}-\dfrac{\partial p}{\partial p}\dfrac{\partial(-q)}{\partial q}=0-(1)(-1)=1$. Yes.`,
    },
    pitfall: [r`Any invertible change of variables $(q,p)\to(Q,P)$ keeps Hamilton’s equations.`, r`Most do not. $Q=q$, $P=2p$ has $\{Q,P\}=2$; Hamilton’s equations would pick up a factor. Only maps that preserve the bracket (and area) are canonical.`],
    extension: ['Old quantum theory', r`Before Schrödinger, Bohr and Sommerfeld quantised atoms by requiring each action to be a whole number of Planck constants: $\oint p\,dq=nh$. Adiabatic invariance (Ehrenfest) explained why this rule made sense: quantum numbers should not jump when conditions change slowly.`],
    checks: [
      { p: r`$\{Q,P\}$ for $Q=p$, $P=-q$?`, hint: 'Compute the bracket.', num: 1, tol: 0, why: 'Canonical.' },
      { p: r`Oscillator with $E=3$, $\omega=1.5$. Action $I$?`, hint: r`$E/\omega$.`, num: 2, tol: 0, why: r`$3/1.5=2$.` },
    ],
    qs: [
      nq('application', r`$Q=3q$, $P=cp$. What value of $c$ makes the map canonical?`, 0.3333, 0.0005, r`$\{Q,P\}=3c=1$, so $c=1/3$.`, 'Testing canonicity'),
      nq('application', r`A pendulum swings with energy 0.1 J. Its length is slowly reduced so that $\omega$ doubles. New energy (J)?`, 0.2, 0.001, r`$I=E/\omega$ is adiabatically invariant, so $E$ doubles.`, 'Adiabatic invariants'),
      nq('application', r`An oscillator has action $I=2$ and $\omega=3$. Energy?`, 6, 0.001, r`$H=\omega I=6$.`, 'Action–angle variables'),
      mc('concept', 'What makes a transformation canonical?', [
        ['It preserves the Poisson bracket, so Hamilton’s equations keep their form', 'Correct.'],
        ['It preserves the Hamiltonian’s value', 'Not required.'],
        ['It is linear', 'Many canonical maps are nonlinear.'],
        ['It keeps q unchanged', 'The swap changes q completely.'],
      ], r`$\{Q,P\}=1$.`, 'Canonical transformations'),
      mc('transfer', 'Bohr and Sommerfeld required ∮p dq = nh. Why was the action, not the energy, the natural quantity to quantise?', [
        ['The action is an adiabatic invariant, so quantum numbers stay fixed under slow changes', 'Correct.'],
        ['Energy is not conserved', 'It is, at fixed parameters.'],
        ['Action has units of energy', 'It has units of energy × time, like h.'],
        ['It was simply a guess', 'Ehrenfest gave the reason.'],
      ], 'Slow changes preserve action.', 'Adiabatic invariance'),
      mc('interpretation', r`After a canonical transformation, $H$ depends only on $P$. What does the motion look like?`, [
        [r`$P$ is constant and $Q$ grows linearly in time`, r`Correct: $\dot P=0$ and $\dot Q=\partial H/\partial P$ is constant.`],
        ['Both are constant', 'Q moves.'],
        ['The motion is chaotic', 'It is as simple as it gets.'],
        [r`$P$ grows linearly`, r`$\dot P=-\partial H/\partial Q=0$.`],
      ], 'Q is cyclic.', 'Integrable motion', 3),
    ],
  },
];
