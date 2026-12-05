import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Computational Physics Units 3–5: partial differential equations on grids,
 * molecular dynamics, and quantum systems on a grid. Units are stated with
 * each example; quantum examples use ħ = m = 1.
 */
export const cphB: NoteSpec[] = [
  {
    id: 'cph-u3-3-1',
    title: 'Finite Differences and the Diffusion Equation',
    core: r`**The diffusion equation** $\partial_tu=D\,\partial_x^2u$ describes heat flow, spreading dye and random walkers. A point source spreads into a Gaussian of variance $\sigma^2=2Dt$. For a molecule with $D=10^{-9}$ m²/s, that is only 0.45 mm in 100 s.

**FTCS.** On a grid $x_j=j\Delta x$, $t_n=n\Delta t$, replace the time derivative by a forward difference and the space derivative by a centred one:
$$u_j^{n+1}=u_j^n+r\,(u_{j+1}^n-2u_j^n+u_{j-1}^n),\qquad r=\frac{D\Delta t}{\Delta x^2}.$$

**Stability by von Neumann analysis.** Put $u_j^n=G^ne^{ikj\Delta x}$. Then
$$G=1-4r\sin^2(k\Delta x/2).$$
- The shortest wave on the grid has $\sin^2=1$, so $G=1-4r$.
- Stability needs $|G|\le1$, that is $r\le\tfrac12$. At $r=0.6$ that mode is multiplied by $-1.4$ each step and grows into a saw-tooth.
- With $D=1$ and $\Delta x=0.01$ this forces $\Delta t\le5\times10^{-5}$: 20 000 steps to reach $t=1$. Halving $\Delta x$ quarters the allowed step.

**Implicit schemes.**
- Backward Euler (BTCS) evaluates the right-hand side at the new time. It is stable for any $r$ but first order in time.
- Crank–Nicolson averages old and new: second order in time and unconditionally stable.
- Each needs a tridiagonal system solved per step, which takes only $O(N)$ operations.

**A check against exact solutions.** On $[0,1]$ with $u=0$ at both ends, the mode $\sin\pi x$ decays as $e^{-D\pi^2t}$. At $t=0.1$ it keeps 0.373 of its amplitude, and it halves at $t=\ln2/\pi^2\approx0.070$.`,
    terms: [
      ['Finite difference', 'An approximation of a derivative by differences of grid values.'],
      ['FTCS scheme', 'Forward in time, centred in space: explicit and stable only for r ≤ 1/2.'],
      ['Von Neumann analysis', 'Testing stability by following each Fourier mode’s amplification factor G.'],
      ['Crank–Nicolson method', 'The average of explicit and implicit steps: second order and unconditionally stable.'],
      ['Diffusion number', 'r = DΔt/Δx², which controls stability of diffusion schemes.'],
    ],
    math: [
      [r`u_j^{n+1}=u_j^n+r(u_{j+1}^n-2u_j^n+u_{j-1}^n)`, 'FTCS update.'],
      [r`G=1-4r\sin^2(k\Delta x/2)`, 'FTCS amplification factor.'],
      [r`r=D\Delta t/\Delta x^2\le\tfrac12`, 'FTCS stability.'],
    ],
    example: {
      title: 'The price of a fine grid',
      q: r`With $D=1$ and $\Delta x=0.01$, how many FTCS steps reach $t=1$?`,
      a: r`$\Delta t\le\tfrac12\Delta x^2/D=5\times10^{-5}$, so at least 20 000 steps.`,
    },
    pitfall: ['“An unstable scheme just gives a less accurate answer.”', 'Instability makes the shortest waves grow exponentially until the numbers overflow; the answer is garbage, not slightly off.'],
    extension: ['Random walks and diffusion', 'The FTCS update with r = 1/2 is exactly the probability rule of a random walker stepping left or right each tick.'],
    checks: [
      { p: 'FTCS with D = 1 and Δx = 0.01: what is the largest stable Δt, in units of 10⁻⁵? One decimal.', hint: r`$r=D\Delta t/\Delta x^2\le1/2$.`, num: 5, tol: 0.001, why: '0.5 × 10⁻⁴ = 5 × 10⁻⁵.' },
      { p: 'A molecule with D = 10⁻⁹ m²/s diffuses for 100 s. What is σ = √(2Dt) in mm? Three decimals.', hint: 'Work in metres, then convert.', num: 0.447, tol: 0.001, why: '√(2 × 10⁻⁷) m ≈ 4.47 × 10⁻⁴ m.' },
    ],
    qs: [
      nq('application', 'At r = 0.6, by what factor does FTCS multiply the shortest grid wave each step? One decimal.', -1.4, 0.001, r`$G=1-4r=-1.4$.`, 'Von Neumann analysis'),
      nq('application', 'On [0, 1] with fixed ends and D = 1, what fraction of the sin πx mode remains at t = 0.1? Four decimals.', 0.3727, 0.0001, r`$e^{-\pi^2\times0.1}\approx0.3727$.`, 'Finite difference'),
      nq('application', 'How many FTCS steps of Δt = 5 × 10⁻⁵ reach t = 1?', 20000, 0, r`$1/(5\times10^{-5})$.`, 'Diffusion number'),
      mc('concept', 'Why is Crank–Nicolson stable for any time step while FTCS is not?', [
        ['Its amplification factor (1 − 2rs)/(1 + 2rs) never exceeds 1 in size', 'Correct.'],
        ['It uses a smaller Δx', 'It uses the same grid.'],
        ['It ignores the shortest waves', 'It includes them; it damps them.'],
        ['It is explicit', 'It is implicit.'],
      ], 'Implicit averaging keeps |G| ≤ 1 for all r.', 'Crank–Nicolson method'),
      mc('transfer', 'You halve Δx to resolve a thin layer in an FTCS heat code. What happens to the run time?', [
        ['About eight times longer: twice the points and a quarter of the step', 'Correct.'],
        ['About twice as long', 'The step limit also shrinks.'],
        ['About four times longer', 'The point count doubles too.'],
        ['Unchanged', 'Stability ties Δt to Δx².'],
      ], 'Explicit diffusion costs ∝ Δx⁻³ in one dimension.', 'FTCS scheme'),
      mc('interpretation', 'A heat simulation develops a growing saw-tooth pattern from one grid point to the next. What is happening?', [
        ['The scheme is unstable: r exceeds the limit', 'Correct.'],
        ['The physics produces stripes', 'Diffusion smooths patterns.'],
        ['Round-off error is slowly accumulating', 'Growth is exponential, a stability failure.'],
        ['The boundary conditions are wrong', 'They would not create a grid-scale saw-tooth.'],
      ], 'The shortest mode with G < −1 alternates sign and grows.', 'Von Neumann analysis'),
    ],
  },
  {
    id: 'cph-u3-3-2',
    title: 'Laplace’s Equation and Relaxation',
    core: r`**Laplace’s equation** $\nabla^2V=0$ gives the potential in a charge-free region with fixed boundary values. On a square grid its finite-difference form says each interior value is the average of its four neighbours:
$$V_{i,j}=\tfrac14\left(V_{i+1,j}+V_{i-1,j}+V_{i,j+1}+V_{i,j-1}\right).$$

**Relaxation.** Start from any guess and repeatedly replace each value by the average of its neighbours.
- **Jacobi** uses only old values. On an $N\times N$ grid its error shrinks each sweep by $\rho_J=\cos(\pi/N)$. With $N=50$ that is 0.99803, so cutting the error by $10^{-6}$ takes about 6990 sweeps.
- **Gauss–Seidel** uses new values as soon as they exist. $\rho_{GS}=\rho_J^2$, so it needs half as many sweeps.
- **Successive over-relaxation (SOR)** overshoots each Gauss–Seidel change by a factor $\omega$. The best choice is
$$\omega_\text{opt}=\frac2{1+\sin(\pi/N)},$$
  1.882 for $N=50$. Then $\rho=\omega-1=0.882$, and only about 110 sweeps are needed, sixty times fewer than Jacobi.

**A symmetry check.** In a square box with one side held at $V_0$ and the other three at 0, the centre sits at exactly $V_0/4$. Adding the four rotated copies gives a box with all sides at $V_0$, whose solution is $V_0$ everywhere. Good codes reproduce such checks before tackling real geometries.

**Modern solvers.** Multigrid methods cut the error at every wavelength using coarser grids, and reach a fixed accuracy in a number of sweeps that does not grow with $N$.`,
    terms: [
      ['Laplace’s equation', '∇²V = 0, satisfied by the potential in a charge-free region.'],
      ['Relaxation method', 'Repeatedly replacing each value by its neighbours’ average until nothing changes.'],
      ['Jacobi iteration', 'Relaxation using only values from the previous sweep.'],
      ['Gauss–Seidel iteration', 'Relaxation that uses updated values immediately; twice as fast as Jacobi here.'],
      ['Over-relaxation', 'Overshooting each Gauss–Seidel change by ω between 1 and 2.'],
    ],
    math: [
      [r`V_{i,j}=\tfrac14(V_{i+1,j}+V_{i-1,j}+V_{i,j+1}+V_{i,j-1})`, 'Discrete Laplace equation.'],
      [r`\rho_J=\cos(\pi/N),\quad\rho_{GS}=\rho_J^2`, 'Convergence factors per sweep.'],
      [r`\omega_\text{opt}=2/(1+\sin(\pi/N))`, 'Optimal over-relaxation.'],
    ],
    example: {
      title: 'Counting sweeps',
      q: r`How many Jacobi sweeps reduce the error by $10^{-6}$ on a $50\times50$ grid?`,
      a: r`$n=\ln10^{-6}/\ln\cos(\pi/50)\approx-13.82/-0.001975\approx6994$.`,
    },
    pitfall: ['“Stop iterating when successive sweeps change little.”', 'Slow methods change little per sweep long before they converge; monitor the residual of the equation instead.'],
    extension: ['Poisson’s equation', 'With charges, ∇²V = −ρ/ε₀ adds a source term to the average; the same solvers apply.'],
    checks: [
      { p: 'What is the optimal SOR factor ω for a 50 × 50 grid? Four decimals.', hint: r`$2/(1+\sin(\pi/N))$.`, num: 1.8818, tol: 0.0001, why: '2/(1 + 0.06279) ≈ 1.8818.' },
      { p: 'In a square box with one side at V₀ = 1 and three sides at 0, what is V at the centre? Two decimals.', hint: 'Superpose the four rotations.', num: 0.25, tol: 0.001, why: 'Four rotations sum to 1 everywhere.' },
    ],
    qs: [
      nq('application', 'How many Jacobi sweeps cut the error by 10⁻⁶ on a 50 × 50 grid? Nearest whole number.', 6994, 5, r`$\ln10^{-6}/\ln\cos(\pi/50)$.`, 'Jacobi iteration'),
      nq('application', 'How many Gauss–Seidel sweeps does the same reduction take? Nearest whole number.', 3497, 5, r`$\rho_{GS}=\rho_J^2$ halves the count.`, 'Gauss–Seidel iteration'),
      nq('application', 'How many sweeps does SOR with the optimal ω take for the same reduction? Nearest whole number.', 110, 1, r`$\ln10^{-6}/\ln0.8818\approx110$.`, 'Over-relaxation'),
      mc('concept', 'Why does plain relaxation converge so slowly on fine grids?', [
        ['Long-wavelength errors are smoothed only slightly per sweep, since averaging acts locally', 'Correct.'],
        ['Round-off grows with N', 'The cause is the spectrum, not round-off.'],
        ['The boundary values change', 'They are fixed.'],
        ['Laplace’s equation has many solutions', 'With fixed boundaries the solution is unique.'],
      ], 'ρ_J = cos(π/N) approaches 1 as N grows.', 'Relaxation method'),
      mc('transfer', 'You double the grid to 100 × 100. Roughly how do SOR sweeps (optimal ω) change?', [
        ['They about double', 'Correct: SOR sweeps grow ∝ N.'],
        ['They quadruple', 'That is Jacobi and Gauss–Seidel, ∝ N².'],
        ['They stay the same', 'That is multigrid.'],
        ['They halve', 'Finer grids never converge faster here.'],
      ], 'Optimal SOR has 1 − ρ ≈ 2π/N.', 'Over-relaxation'),
      mc('interpretation', 'A relaxation code gives 0.249 at the box centre for the one-side-at-1 test after many sweeps. What does it suggest?', [
        ['The code converges to the right answer, within discretisation and stopping error', 'Correct.'],
        ['The code is wrong; the answer must be 0.5', 'Symmetry gives 0.25.'],
        ['Laplace’s equation does not apply', 'There are no charges inside.'],
        ['ω is too large', 'Too large an ω would diverge, not give 0.249.'],
      ], 'Exact symmetric cases are the standard tests.', 'Laplace’s equation'),
    ],
  },
  {
    id: 'cph-u3-3-3',
    title: 'The Wave Equation and Stability',
    core: r`**The leapfrog scheme.** For $\partial_t^2u=c^2\partial_x^2u$, centred differences in time and space give
$$u_j^{n+1}=2u_j^n-u_j^{n-1}+C^2(u_{j+1}^n-2u_j^n+u_{j-1}^n),\qquad C=\frac{c\Delta t}{\Delta x}.$$
$C$ is the Courant number.

**The Courant (CFL) condition.** Von Neumann analysis gives stability only for $C\le1$ in one dimension. The numerical domain of dependence must contain the physical one: information may not travel more than one cell per step.
- In $d$ dimensions on a square grid the limit is $C\le1/\sqrt d$: 0.707 in 2D and 0.577 in 3D.
- Sound in air ($c=340$ m/s) on a 1 cm grid needs $\Delta t\le2.94\times10^{-5}$ s.

**Numerical dispersion.** Even when stable, short waves travel at the wrong speed. The scheme’s frequency obeys
$$\sin\frac{\omega\Delta t}2=C\sin\frac{k\Delta x}2.$$
- At $C=0.5$ with 8 points per wavelength, waves move at 0.981 of the true speed.
- Keeping the error below 1 % needs about 11 points per wavelength.
- In one dimension $C=1$ is special: the scheme is then exact (the “magic time step”).

**Checks.** A string of length 0.5 m with $c=100$ m/s should ring at $f=c/2L=100$ Hz. A pulse should cross 1 m of a 1 cm grid in exactly 100 steps at $C=1$.`,
    terms: [
      ['Leapfrog scheme', 'Centred differences in time and space for the wave equation.'],
      ['Courant number', 'C = cΔt/Δx, the cells travelled per step.'],
      ['Courant condition', 'The stability limit C ≤ 1 (1/√d in d dimensions) for explicit wave schemes.'],
      ['Numerical dispersion', 'Wave speed on the grid depending on wavelength, unlike the true equation.'],
      ['Domain of dependence', 'The region of initial data that can influence a point; the grid’s must cover the physical one.'],
    ],
    math: [
      [r`u_j^{n+1}=2u_j^n-u_j^{n-1}+C^2(u_{j+1}^n-2u_j^n+u_{j-1}^n)`, 'Leapfrog update.'],
      [r`C=c\Delta t/\Delta x\le1/\sqrt d`, 'Courant condition.'],
      [r`\sin(\omega\Delta t/2)=C\sin(k\Delta x/2)`, 'Numerical dispersion relation.'],
    ],
    example: {
      title: 'Slow short waves',
      q: r`At $C=0.5$, how fast does a wave with 8 points per wavelength travel, relative to $c$?`,
      a: r`$k\Delta x=\pi/4$: $\sin(\omega\Delta t/2)=0.5\sin(\pi/8)=0.1913$, so $\omega\Delta t=0.3851$ against $Ck\Delta x=0.3927$: a ratio of 0.981.`,
    },
    pitfall: ['“A stable scheme is an accurate scheme.”', 'Stability only stops blow-up; dispersion still distorts waves resolved by too few points.'],
    extension: ['Spectral methods', 'Computing derivatives with Fourier transforms removes spatial dispersion almost entirely for smooth periodic problems.'],
    checks: [
      { p: 'Sound at 340 m/s on a 1 cm grid: what is the largest stable Δt in units of 10⁻⁵ s? Three decimals.', hint: r`$C=c\Delta t/\Delta x\le1$.`, num: 2.941, tol: 0.001, why: '0.01/340 ≈ 2.941 × 10⁻⁵ s.' },
      { p: 'At C = 0.5 with 8 points per wavelength, what is the ratio of numerical to true wave speed? Four decimals.', hint: r`$2\arcsin(C\sin(k\Delta x/2))/(Ck\Delta x)$.`, num: 0.9805, tol: 0.0001, why: '0.38506/0.39270 ≈ 0.9805.' },
    ],
    qs: [
      nq('application', 'What is the fundamental frequency (Hz) of a 0.5 m string with wave speed 100 m/s?', 100, 0.01, r`$f=c/2L$.`, 'Leapfrog scheme'),
      nq('application', 'What is the largest stable Courant number for leapfrog on a square 2D grid? Four decimals.', 0.7071, 0.0001, r`$1/\sqrt2$.`, 'Courant condition'),
      nq('application', 'At C = 1 on a grid with Δx = 1 cm, how many steps does a pulse need to travel 1 m?', 100, 0, r`One cell per step.`, 'Courant number'),
      mc('concept', 'What does the Courant condition say physically?', [
        ['Information on the grid must be able to travel at least as fast as the real waves', 'Correct.'],
        ['The time step must be below one second', 'It depends on c and Δx.'],
        ['The grid must have at least 100 points', 'It is about the ratio cΔt/Δx.'],
        ['The wave must be smooth', 'Stability does not depend on smoothness.'],
      ], 'The numerical domain of dependence must include the physical one.', 'Domain of dependence'),
      mc('transfer', 'A 3D acoustics code runs stably at C = 0.9 in 1D tests but explodes in 3D. Why?', [
        ['The 3D limit is 1/√3 ≈ 0.577', 'Correct.'],
        ['3D has more round-off', 'The cause is the stability limit.'],
        ['Sound is faster in 3D', 'The speed is the same.'],
        ['The 1D tests were wrong', 'They were fine in 1D.'],
      ], 'Diagonal directions tighten the limit.', 'Courant condition'),
      mc('interpretation', 'A sharp pulse develops trailing ripples as it travels on a grid. What causes them?', [
        ['Numerical dispersion: short-wavelength parts lag behind', 'Correct.'],
        ['Instability', 'An instability would grow without bound.'],
        ['Physical damping', 'The wave equation has none.'],
        ['Reflections from the boundary', 'They would appear at the edges, not trail every pulse.'],
      ], 'Poorly resolved Fourier components move too slowly.', 'Numerical dispersion'),
    ],
  },
  {
    id: 'cph-u4-4-1',
    title: 'Interatomic Potentials and Periodic Boundaries',
    core: r`**Molecular dynamics (MD)** integrates Newton’s equations for every atom, usually with velocity Verlet. The physics enters through the potential.

**Lennard-Jones.** Noble gases and simple liquids are modelled by
$$V(r)=4\varepsilon\left[\left(\frac\sigma r\right)^{12}-\left(\frac\sigma r\right)^6\right].$$
- The $r^{-6}$ term is the van der Waals attraction; the $r^{-12}$ term is a convenient stand-in for Pauli repulsion.
- $V$ crosses zero at $r=\sigma$.
- The minimum, of depth $-\varepsilon$, is at $r=2^{1/6}\sigma=1.1225\sigma$. For argon ($\sigma=0.3405$ nm) that is 0.382 nm.
- The force at $r=\sigma$ is $24\varepsilon/\sigma$, pushing the pair apart.

**Reduced units.** Measuring lengths in $\sigma$, energies in $\varepsilon$ and masses in $m$ makes every Lennard-Jones fluid the same simulation.

**Cutoffs.** $V$ is tiny at long range: $-0.0163\varepsilon$ at $2.5\sigma$. So forces are usually cut off there. Each atom then sees only a few dozen neighbours, found with cell or neighbour lists. Without them every pair would be checked: $N(N-1)/2=499\,500$ pairs for 1000 atoms.

**Periodic boundary conditions.** A few thousand atoms are almost all surface. Instead, the box is surrounded by copies of itself, so an atom leaving one side re-enters on the other. Each pair interacts through its nearest image: in a box of side 10, a separation of 7 becomes $-3$. This minimum image convention needs a cutoff of less than half the box.`,
    terms: [
      ['Lennard-Jones potential', 'V = 4ε[(σ/r)¹² − (σ/r)⁶], a model of simple atoms.'],
      ['Reduced units', 'Lengths in σ, energies in ε and masses in m, so all LJ systems coincide.'],
      ['Cutoff radius', 'The distance beyond which interactions are neglected, often 2.5σ.'],
      ['Periodic boundary conditions', 'Surrounding the box by its own copies to remove surfaces.'],
      ['Minimum image convention', 'Each pair interacts through the nearest periodic copy.'],
    ],
    math: [
      [r`V(r)=4\varepsilon[(\sigma/r)^{12}-(\sigma/r)^6]`, 'Lennard-Jones potential.'],
      [r`r_\text{min}=2^{1/6}\sigma,\quad V(r_\text{min})=-\varepsilon`, 'Minimum.'],
      [r`F(r)=\frac{24\varepsilon}r\left[2(\sigma/r)^{12}-(\sigma/r)^6\right]`, 'Radial force (positive is repulsive).'],
    ],
    example: {
      title: 'Wrapping a separation',
      q: r`In a periodic box of side 10, two atoms are separated by $\Delta x=7$. What separation enters the force?`,
      a: r`$7-10\,\mathrm{round}(7/10)=-3$: the nearer image is 3 units the other way.`,
    },
    pitfall: ['“Periodic boundaries make the system infinite.”', 'They make it periodic: fluctuations longer than the box are missing, which matters near phase transitions.'],
    extension: ['Long-range forces', 'Coulomb interactions cannot be cut off; Ewald summation and particle-mesh methods sum all periodic images efficiently.'],
    checks: [
      { p: 'Where is the Lennard-Jones minimum, in units of σ? Four decimals.', hint: r`Set $dV/dr=0$.`, num: 1.1225, tol: 0.0001, why: '2^(1/6) ≈ 1.1225.' },
      { p: 'What is V(2.5σ) in units of ε? Four decimals.', hint: r`$4(2.5^{-12}-2.5^{-6})$.`, num: -0.0163, tol: 0.0001, why: '4(0.0000168 − 0.004096) ≈ −0.0163.' },
    ],
    qs: [
      nq('application', 'Where is the minimum of the argon LJ potential (σ = 0.3405 nm), in nm? Four decimals.', 0.3822, 0.0001, r`$2^{1/6}\times0.3405$.`, 'Lennard-Jones potential'),
      nq('application', 'What is the LJ force at r = σ, in units of ε/σ?', 24, 0.001, r`$F=24\varepsilon(2-1)/\sigma$.`, 'Lennard-Jones potential'),
      nq('application', 'How many distinct pairs do 1000 atoms have?', 499500, 0, r`$1000\times999/2$.`, 'Cutoff radius'),
      mc('concept', 'Why use periodic boundary conditions in a small MD simulation?', [
        ['To remove surfaces, which would dominate a few thousand atoms', 'Correct.'],
        ['To conserve energy', 'Verlet does that.'],
        ['To make the system crystalline', 'Liquids are simulated the same way.'],
        ['To avoid computing forces', 'Forces are still computed.'],
      ], 'A cube of 1000 atoms has about half of them on its surface.', 'Periodic boundary conditions'),
      mc('transfer', 'A box has side 5σ. What is the largest cutoff the minimum image convention allows?', [
        ['2.5σ, half the box', 'Correct.'],
        ['5σ', 'Then an atom could see two images of the same neighbour.'],
        ['σ', 'Allowed, but much smaller than needed.'],
        ['Any cutoff', 'It must be below half the box.'],
      ], 'r_c < L/2.', 'Minimum image convention'),
      mc('interpretation', 'Two LJ atoms start 0.9σ apart at rest. What happens first?', [
        ['They push apart strongly, since V is positive and steep inside σ', 'Correct.'],
        ['They attract and merge', 'Inside σ the repulsion dominates.'],
        ['Nothing; they sit at the minimum', 'The minimum is at 1.12σ.'],
        ['They oscillate about 0.9σ', 'That is not an equilibrium.'],
      ], 'Starting configurations with overlaps blow up the energy; MD codes avoid them.', 'Lennard-Jones potential'),
    ],
  },
  {
    id: 'cph-u4-4-2',
    title: 'Thermostats and Measuring Properties',
    core: r`**Temperature from velocities.** By equipartition each atom carries an average kinetic energy $\tfrac32kT$:
- $2.49\times10^{-21}$ J at 120 K;
- for argon ($m=39.948$ u) an rms speed $\sqrt{3kT/m}\approx274$ m/s.

The instantaneous temperature of $N$ atoms fluctuates by about $\sqrt{2/3N}$ of its mean: 2.6 % for 1000 atoms.

**Thermostats.** Plain Verlet conserves energy (the microcanonical ensemble). To simulate at fixed $T$:
- *Velocity rescaling* multiplies all velocities by $\lambda=\sqrt{T_\text{target}/T}$, so 120 K → 100 K needs $\lambda=0.913$. It is simple but suppresses the natural fluctuations, so it is used only to equilibrate.
- *Berendsen* rescales gently towards the target; it is also not a true canonical ensemble.
- *Langevin* adds friction and random kicks, and *Nosé–Hoover* adds a dynamical friction variable. Both sample the canonical ensemble correctly.

**Measuring.**
- *Diffusion.* The mean squared displacement grows as $\langle\Delta r^2\rangle=6Dt$ in three dimensions. A slope giving $1.8\times10^{-17}$ m² after 1 ns means $D=3\times10^{-9}$ m²/s, typical of a liquid.
- *Structure.* The radial distribution function $g(r)$ counts neighbours at distance $r$ relative to an ideal gas. Peaks show shells of neighbours; in a liquid they fade beyond a few σ.
- *Pressure* comes from the virial, the sum of $\mathbf r\cdot\mathbf F$ over pairs.

**Time scales.** Steps are a few femtoseconds, so $10^6$ steps of 10 fs cover only 10 ns. Slow processes such as protein folding need enhanced sampling.`,
    terms: [
      ['Equipartition', 'Each quadratic degree of freedom carries ½kT on average.'],
      ['Thermostat', 'A modification of the dynamics that holds the temperature near a target.'],
      ['Velocity rescaling', 'Multiplying velocities by √(T_target/T); simple but distorts fluctuations.'],
      ['Mean squared displacement', '⟨Δr²⟩, which grows as 6Dt for diffusion in 3D.'],
      ['Radial distribution function', 'g(r), the density of neighbours at distance r relative to an ideal gas.'],
    ],
    math: [
      [r`\langle\tfrac12mv^2\rangle=\tfrac32kT`, 'Equipartition per atom.'],
      [r`\lambda=\sqrt{T_\text{target}/T}`, 'Velocity rescaling factor.'],
      [r`\langle\Delta r^2\rangle=6Dt`, 'Einstein relation in three dimensions.'],
    ],
    example: {
      title: 'Cooling by rescaling',
      q: r`An MD run sits at 120 K. By what factor must the velocities be scaled to reach 100 K?`,
      a: r`Kinetic energy is proportional to $v^2$, so $\lambda=\sqrt{100/120}\approx0.913$.`,
    },
    pitfall: ['“Rescaling velocities every step gives the canonical ensemble.”', 'It freezes the kinetic-energy fluctuations at zero; Langevin or Nosé–Hoover dynamics sample the ensemble properly.'],
    extension: ['Green–Kubo relations', 'Transport coefficients can also be computed from time integrals of equilibrium correlation functions, such as the velocity autocorrelation for D.'],
    checks: [
      { p: 'An MD system at 120 K must be cooled to 100 K by rescaling. What factor λ? Four decimals.', hint: r`$\sqrt{T_\text{target}/T}$.`, num: 0.9129, tol: 0.0001, why: '√(100/120) ≈ 0.9129.' },
      { p: 'The mean squared displacement reaches 1.8 × 10⁻¹⁷ m² after 1 ns. What is D in units of 10⁻⁹ m²/s?', hint: r`$\langle\Delta r^2\rangle=6Dt$.`, num: 3, tol: 0.001, why: '1.8 × 10⁻¹⁷/(6 × 10⁻⁹) = 3 × 10⁻⁹.' },
    ],
    qs: [
      nq('application', 'What is the mean kinetic energy per atom at 120 K, in units of 10⁻²¹ J? Three decimals.', 2.485, 0.001, r`$\tfrac32\times1.380649\times10^{-23}\times120$.`, 'Equipartition'),
      nq('application', 'What is the rms speed (m/s) of argon atoms (39.948 u) at 120 K? One decimal.', 273.7, 0.2, r`$\sqrt{3kT/m}$.`, 'Equipartition'),
      nq('application', 'How many nanoseconds do 10⁶ MD steps of 10 fs cover?', 10, 0, r`$10^6\times10^{-14}$ s.`, 'Thermostat'),
      mc('concept', 'Why does a plain Verlet MD run sample the microcanonical ensemble?', [
        ['It conserves the total energy while the atoms explore states of that energy', 'Correct.'],
        ['It keeps the temperature fixed', 'Temperature fluctuates.'],
        ['It uses periodic boundaries', 'Boundaries do not fix the ensemble.'],
        ['It uses random numbers', 'Plain Verlet has none.'],
      ], 'Fixed N, V and E define the microcanonical ensemble.', 'Thermostat'),
      mc('transfer', 'You need the heat capacity from energy fluctuations at fixed T. Which thermostat?', [
        ['Langevin or Nosé–Hoover, which sample canonical fluctuations', 'Correct.'],
        ['Rescaling every step', 'It suppresses the fluctuations you need.'],
        ['No thermostat', 'That fixes E, not T.'],
        ['Berendsen', 'Its fluctuations are not canonical.'],
      ], 'C_V = ⟨ΔE²⟩/kT² needs correct canonical fluctuations.', 'Velocity rescaling'),
      mc('interpretation', 'A simulated liquid’s g(r) shows sharp peaks that persist to 5σ and beyond. What does it suggest?', [
        ['The system has crystallised, with long-range order', 'Correct.'],
        ['It is a dilute gas', 'A gas has g(r) ≈ 1 beyond the first shell.'],
        ['It is a normal liquid', 'Liquid peaks fade within a few σ.'],
        ['The thermostat failed', 'Order, not temperature control, is shown.'],
      ], 'Persistent peaks mean long-range positional order.', 'Radial distribution function'),
    ],
  },
  {
    id: 'cph-u5-5-1',
    title: 'Bound States by Shooting and Diagonalisation',
    core: r`**The Schrödinger equation as a matrix.** With $\hbar=m=1$, the time-independent equation is $-\tfrac12\psi''+V\psi=E\psi$. On a grid of spacing $\Delta x$,
$$\psi''_j\approx\frac{\psi_{j+1}-2\psi_j+\psi_{j-1}}{\Delta x^2}.$$
The Hamiltonian becomes a tridiagonal matrix: $1/\Delta x^2+V_j$ on the diagonal and $-1/(2\Delta x^2)$ beside it. Its eigenvalues approximate the energies and its eigenvectors the wave functions.

**Accuracy.** For a particle in a box with $N$ interior points, the grid energies are exactly
$$E_n^\text{grid}=E_n\left[\frac{\sin(n\pi/2(N+1))}{n\pi/2(N+1)}\right]^2.$$
- With $N=10$ the ground state comes out 0.68 % low; with $N=100$, only $8\times10^{-5}$.
- The error falls like $\Delta x^2$: halving the spacing cuts it fourfold.
- High states, with few points per wavelength, are much less accurate.

**The harmonic oscillator** $V=x^2/2$ has exact levels $E_n=n+\tfrac12$: 0.5, 1.5, 2.5, … A grid code should reproduce them before it is trusted on anharmonic potentials.

**Shooting.**
1. Pick a trial $E$.
2. Integrate $\psi$ outward from one wall, for example with the Numerov method.
3. See whether $\psi$ vanishes at the other wall.
4. Adjust $E$ by bisection until it does.

The node theorem guides the search: the $n$-th state (counting from 0) has exactly $n$ nodes, so counting nodes brackets each level.`,
    terms: [
      ['Discretised Hamiltonian', 'The Hamiltonian as a matrix on a grid, tridiagonal in one dimension.'],
      ['Shooting method', 'Integrating ψ from one boundary and adjusting E until the other boundary condition holds.'],
      ['Node theorem', 'The n-th bound state (from 0) of a 1D potential has n nodes.'],
      ['Numerov method', 'A fourth-order integrator for equations of the form ψ″ = f(x)ψ.'],
      ['Discretisation error', 'The error from the finite grid, ∝ Δx² for the three-point Laplacian.'],
    ],
    math: [
      [r`H_{jj}=\frac1{\Delta x^2}+V_j,\quad H_{j,j\pm1}=-\frac1{2\Delta x^2}`, 'Grid Hamiltonian (ħ = m = 1).'],
      [r`E_n^\text{grid}/E_n=\left[\frac{\sin(n\pi/2(N+1))}{n\pi/2(N+1)}\right]^2`, 'Exact grid error for the box.'],
      [r`E_n=n+\tfrac12`, 'Harmonic oscillator levels (ħ = m = ω = 1).'],
    ],
    example: {
      title: 'A coarse box',
      q: r`With 10 interior grid points, how accurate is the ground-state energy of a particle in a box?`,
      a: r`$x=\pi/22=0.1428$, and $(\sin x/x)^2=0.9932$: 0.68 % low.`,
    },
    pitfall: ['“All eigenvalues of the grid Hamiltonian are physical.”', 'Only the low ones, with many points per wavelength; the top of the spectrum is a grid artefact.'],
    extension: ['Sparse eigensolvers', 'In two or three dimensions the matrix is huge but sparse; Lanczos and related methods find the lowest few eigenvalues without ever storing it densely.'],
    checks: [
      { p: 'A box with 10 interior grid points: what is E₁(grid)/E₁(exact)? Four decimals.', hint: r`$(\sin x/x)^2$ with $x=\pi/22$.`, num: 0.9932, tol: 0.0001, why: '(0.14234/0.14280)² ≈ 0.9932.' },
      { p: 'What is E₂ of the harmonic oscillator with ħ = m = ω = 1? One decimal.', hint: r`$E_n=n+\tfrac12$.`, num: 2.5, tol: 0.001, why: '2 + 0.5.' },
    ],
    qs: [
      nq('application', 'How many nodes does the fourth excited state (n = 4) of a 1D potential have?', 4, 0, r`The $n$-th state has $n$ nodes.`, 'Node theorem'),
      nq('application', 'By what factor does the grid error of the ground state fall when Δx is halved?', 4, 0.05, r`Error $\propto\Delta x^2$.`, 'Discretisation error'),
      nq('application', 'With 100 interior points, what is the relative error of the box ground state, in units of 10⁻⁵? Two decimals.', 8.06, 0.01, r`$1-(\sin x/x)^2$ with $x=\pi/202$.`, 'Discretised Hamiltonian'),
      mc('concept', 'Why does the shooting method usually fail for an arbitrary trial energy?', [
        ['Only eigenvalues give a solution that meets both boundary conditions; others diverge', 'Correct.'],
        ['The integrator is unstable', 'It is fine; the energy is wrong.'],
        ['The potential is too steep', 'Any potential behaves this way.'],
        ['The grid is too coarse', 'A fine grid diverges just the same.'],
      ], 'Bound states are where the divergence changes sign.', 'Shooting method'),
      mc('transfer', 'You need the 50 lowest levels of a 1D potential. Which approach is easiest?', [
        ['Diagonalise the tridiagonal grid Hamiltonian', 'Correct: one call gives them all.'],
        ['Shoot 50 times with bisection', 'Possible, but slower and fussier.'],
        ['Use only the harmonic formula', 'The potential is not harmonic.'],
        ['Use 50 grid points', 'Then the upper levels are grid artefacts.'],
      ], 'Matrix methods give many levels at once.', 'Discretised Hamiltonian'),
      mc('interpretation', 'A grid code gives 0.4998, 1.4990, 2.4975 for the harmonic oscillator. What do the numbers say?', [
        ['The code works; errors grow with n as discretisation predicts', 'Correct.'],
        ['The code is wrong', 'Small, growing errors are expected.'],
        ['The potential is anharmonic', 'They match n + 1/2 closely.'],
        ['ħ is not 1', 'Then all levels would be scaled.'],
      ], 'Higher states have fewer points per wavelength.', 'Discretisation error'),
    ],
  },
  {
    id: 'cph-u5-5-2',
    title: 'Time Evolution of Wave Packets',
    core: r`**The time-dependent equation.** $i\,\partial_t\psi=H\psi$ (with $\hbar=1$) has the exact solution $\psi(t)=e^{-iHt}\psi(0)$. This evolution is unitary: the total probability $\sum|\psi_j|^2$ stays 1. A good scheme must keep it.

**Explicit Euler fails.** $\psi^{n+1}=(1-iH\Delta t)\psi^n$ multiplies each energy component by $1-iE\Delta t$. Its size is $\sqrt{1+E^2\Delta t^2}>1$. With $E\Delta t=0.1$, 100 steps multiply the probability by $1.01^{100}\approx2.7$: the norm explodes at any step size.

**Crank–Nicolson (Cayley) propagator.**
$$\left(1+\tfrac i2H\Delta t\right)\psi^{n+1}=\left(1-\tfrac i2H\Delta t\right)\psi^n.$$
Each component is multiplied by $(1-\tfrac i2E\Delta t)/(1+\tfrac i2E\Delta t)$, of size exactly 1. The norm is conserved to round-off for any step, the scheme is second-order, and each step solves a tridiagonal system.

**Split-operator method.** Apply $e^{-iV\Delta t/2}$ in position space, $e^{-ik^2\Delta t/2}$ in momentum space (via FFT), and $e^{-iV\Delta t/2}$ again. Each factor is unitary, so the norm is kept; the splitting error is $O(\Delta t^3)$ per step.

**What to check.**
- A free Gaussian packet of width $\sigma_0$ spreads as $\sigma(t)=\sigma_0\sqrt{1+(t/2\sigma_0^2)^2}$. For $\sigma_0=1$ the width reaches $\sqrt5\approx2.24$ at $t=4$.
- A packet with mean momentum $k$ moves at the group velocity $v=k$: at $k=5$ it travels 10 units by $t=2$.

**Tunnelling.** A packet hitting a barrier splits into reflected and transmitted parts. For a rectangular barrier of height $V_0=1$ and width 2 at $E=0.5$, the plane-wave transmission is
$$T=\left[1+\frac{V_0^2\sinh^2(\kappa a)}{4E(V_0-E)}\right]^{-1}\approx0.071,\qquad\kappa=\sqrt{2(V_0-E)}.$$
A packet spreads over energies, so its transmitted fraction averages $T(E)$ over its spectrum.`,
    terms: [
      ['Unitary evolution', 'Evolution that preserves the total probability, as e^(−iHt) does.'],
      ['Crank–Nicolson propagator', 'The Cayley form (1 + iHΔt/2)⁻¹(1 − iHΔt/2), exactly unitary.'],
      ['Split-operator method', 'Alternating potential and kinetic phase factors, using FFTs for the kinetic part.'],
      ['Group velocity', 'The speed of a packet’s centre, ħk/m.'],
      ['Tunnelling', 'Transmission through a barrier higher than the particle’s energy.'],
    ],
    math: [
      [r`(1+\tfrac i2H\Delta t)\psi^{n+1}=(1-\tfrac i2H\Delta t)\psi^n`, 'Crank–Nicolson for the Schrödinger equation.'],
      [r`\sigma(t)=\sigma_0\sqrt{1+(t/2\sigma_0^2)^2}`, 'Free Gaussian spreading (ħ = m = 1).'],
      [r`T=\left[1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}\right]^{-1}`, 'Rectangular-barrier transmission, E < V₀.'],
    ],
    example: {
      title: 'Through the barrier',
      q: r`What fraction of plane waves at $E=0.5$ pass a barrier of height 1 and width 2 ($\hbar=m=1$)?`,
      a: r`$\kappa=1$, $\sinh^22=13.15$, so $T=1/(1+13.15)\approx0.071$.`,
    },
    pitfall: ['“Any accurate ODE solver works for the Schrödinger equation.”', 'Non-unitary schemes such as explicit Euler or RK4 slowly create or destroy probability; unitary ones conserve it by design.'],
    extension: ['Absorbing boundaries', 'To stop packets reflecting off the edge of the grid, codes add a complex absorbing potential near the boundaries.'],
    checks: [
      { p: 'Explicit Euler for the Schrödinger equation with EΔt = 0.1: by what factor does the total probability grow in 100 steps? Three decimals.', hint: r`Each step multiplies $|\psi|^2$ by $1+(E\Delta t)^2$.`, num: 2.705, tol: 0.001, why: '1.01¹⁰⁰ ≈ 2.705.' },
      { p: 'A free Gaussian with σ₀ = 1 (ħ = m = 1): what is its width at t = 4? Three decimals.', hint: r`$\sigma_0\sqrt{1+(t/2\sigma_0^2)^2}$.`, num: 2.236, tol: 0.001, why: '√(1 + 4) ≈ 2.236.' },
    ],
    qs: [
      nq('application', 'A packet with k = 5 (ħ = m = 1) starts at x = 0. Where is its centre at t = 2?', 10, 0.001, r`$v=k=5$.`, 'Group velocity'),
      nq('application', 'What is the transmission through a barrier of height 1 and width 2 at E = 0.5 (ħ = m = 1)? Four decimals.', 0.0707, 0.0001, r`$1/(1+\sinh^2 2)\approx0.0707$.`, 'Tunnelling'),
      nq('application', 'What is the total probability after 1000 exact Crank–Nicolson steps, starting from 1?', 1, 0.000001, r`Each component has a factor of size exactly 1.`, 'Crank–Nicolson propagator'),
      mc('concept', 'Why does the Crank–Nicolson propagator conserve probability exactly?', [
        ['Each energy component is multiplied by a complex number of size exactly 1', 'Correct.'],
        ['It uses a very small time step', 'It works at any step.'],
        ['It renormalises ψ after each step', 'No renormalisation is needed.'],
        ['It is explicit', 'It is implicit.'],
      ], '(1 − iz/2)/(1 + iz/2) has modulus 1 for real z.', 'Crank–Nicolson propagator'),
      mc('transfer', 'You doubled a barrier’s width and the transmitted fraction fell from 7 % to about 0.13 %. Is your code believable?', [
        ['Yes: tunnelling falls roughly like e^(−2κa)', 'Correct.'],
        ['No: it should halve', 'Tunnelling is exponential, not linear.'],
        ['No: it should not change', 'Width matters strongly.'],
        ['No: it should increase', 'Thicker barriers transmit less.'],
      ], 'Doubling a from 2 to 4 at κ = 1 gives T ≈ 0.0013, about fifty times less.', 'Tunnelling'),
      mc('interpretation', 'A wave-packet simulation’s total probability slowly rises to 1.03. What is likely wrong?', [
        ['A non-unitary time stepper', 'Correct.'],
        ['Tunnelling creates probability', 'Probability splits; its total is fixed.'],
        ['The packet spreads', 'Spreading keeps the norm.'],
        ['The grid is too fine', 'A finer grid does not create probability.'],
      ], 'Unitary schemes keep the norm to round-off.', 'Unitary evolution'),
    ],
  },
];
