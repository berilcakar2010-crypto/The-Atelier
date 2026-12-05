# Computational Physics: verification report

Date: 2026-12-05. Scope: the 13 topics of the built-in Computational Physics course. That covers:
- the notes in `src/data/seed/notes/cphA.ts` and `cphB.ts`;
- the lab games in `src/bench/specs/cph1.ts` and `cph2.ts`;
- the three hands-on experiments in `src/practicals/experiments/cph.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/computational_physics_check.py` loads the course from the app itself (through `dump_cph_notes.ts`). Wherever possible a number is recomputed by running the method rather than by the closed formula the note gives:

- **Integrators.**
  - Euler, RK4, Heun, Kutta’s third-order method and the Dormand–Prince fifth-order solution are stepped from their Butcher tableaus.
  - Periods, frequency errors and energy factors come from the eigenvalues and determinants of the one-step matrix, found by stepping the unit vectors. The Verlet period is also checked against zero crossings of a simulation.
  - Stability limits are found by bisection on the size of the amplification factor (or the spectral radius of the step matrix).
  - Orders of accuracy are measured by halving the step on y′ = −2ty.
  - Force and function evaluations are counted, not assumed.
- **Monte Carlo.**
  - Standard errors use the binomial distribution, with π/4 found by quadrature, and variances found by quadrature.
  - The ten-ball fraction uses the recursion V_n = 2πV_(n−2)/n.
  - The Park–Miller value is one step of the generator.
- **Ising model.**
  - Energies and flip costs are bond sums on an explicit periodic lattice.
  - T_c is the root of sinh(2J/kT) = 1.
- **Partial differential equations.**
  - FTCS limits are spectral radii of the actual update matrix.
  - The decay of sin πx uses the slowest eigenvalue of a 2000-point grid.
  - Jacobi, Gauss–Seidel and SOR sweep counts on the 50 × 50 problem come from the eigenvalues of the 2401 × 2401 iteration matrices. The optimal ω comes from Young’s relation with the computed Jacobi radius.
  - The centre potential comes from a direct linear solve.
  - Leapfrog limits come from the spectral radius of the two-level companion matrix on periodic 1D, 2D and 3D grids. The phase speed comes from the roots of the leapfrog recurrence.
- **Molecular dynamics.**
  - The Lennard-Jones minimum comes from numerical minimisation, and the force from a numerical derivative.
  - Speeds, energies and rescaling factors integrate the Maxwell distribution.
- **Quantum.**
  - Box and oscillator energies diagonalise the grid Hamiltonian. The node count reads the sign changes of the grid eigenvector.
  - Gaussian packets are propagated by FFT.
  - Barrier transmission solves the plane-wave matching conditions as a 4 × 4 linear system.
  - Crank–Nicolson is stepped 1000 times on a grid.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **30 prose statements.** Among them:
  - the Euler error 0.0192 at h = 0.1, the 1.01 energy factor per step;
  - the Verlet frequency 1.000417, the period 0.04 % short, and the 0.25 % energy bound;
  - the RK4 stability limit 2.785 and the measured order 4;
  - the ten-ball filling 0.25 % of its cube, and 13.5 % acceptance at ΔE = 2kT;
  - kT_c ≈ 2.269 and the 3 % acceptance of an 8J flip there;
  - cos(π/50) = 0.99803 and “about sixty times fewer sweeps” for optimal SOR (computed 63.6);
  - the leapfrog limit 0.577 in 3D and about 11 points per wavelength for 99 % speed;
  - the 2.6 % temperature fluctuation for 1000 atoms (chi-squared with 3N degrees of freedom) and 274 m/s for argon;
  - the box ground state 0.68 % low at N = 10, √5 for the spreading packet, and T ≈ 0.071 through the barrier.
- **Lab-game list items.** 60 list checks, all decided by computation:
  - explicit against implicit from whether the stage matrix is strictly lower triangular;
  - symplectic against not from whether the one-step map has determinant 1;
  - order of accuracy measured on a test problem;
  - standard errors, Metropolis acceptance and Onsager magnetisations;
  - unconditional stability from spectral radii of the update matrices for r up to 1000;
  - SOR sweep counts from iteration-matrix eigenvalues;
  - leapfrog stability from companion-matrix spectral radii;
  - Lennard-Jones facts from the numerical minimum, root and term sizes, with a check that the matching round has distinct answers;
  - temperature-fluctuation spreads and box energies;
  - unitarity from ‖U†U − I‖ of each propagator on a random grid Hamiltonian.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **Verlet pendulum.**
    - The largest energy errors are reproduced to 10⁻⁹.
    - The error in the second half of each run is no larger than in the first, so it does not drift.
    - Error/h² is constant to 1 % (0.2307 to 0.2309).
  - **SOR relaxation.**
    - The sweep counts (378, 139, 55, 136) and centre values are reproduced exactly.
    - A direct solve gives the centre as exactly 1/4, and every run lies within 10⁻⁴ of it.
    - A scan from ω = 1.60 to 1.85 finds its minimum at 1.74, within 0.05 of 2/(1 + sin(π/20)) = 1.7295.
  - **FTCS diffusion.**
    - The errors are reproduced to 10⁻⁹.
    - The amplification factor shown equals the lowest eigenvalue of the update matrix.
    - The runs at r ≤ 0.5 stay below 0.005, and the run at r = 0.55 exceeds 0.05 (it reaches 0.12).

Result: **223 of 223 checks agree** (65 numeric answers, 30 prose statements, 39 slider checks, 60 list checks and 29 experiment checks).

### Corrected while writing
- **Tunnelling question.** A transfer question first said 0.04 % of particles cross a width-4 barrier. The transmission there is 0.00134, so it now says 0.13 %.
- **Pendulum chart label.** The dashed h² curve was first labelled with a constant typed by hand. The label now shows the constant measured in the h = 0.05 run (23.1 h² %).
- **Second experiment.** The first draft used a Metropolis Ising simulation, which repeated the Statistical Mechanics experiment. It was replaced by SOR relaxation, which belongs to this course.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/cphRefs.ts`.

- **Konstantinos N. Anagnostopoulos, *Computational Physics*,** second edition (2016). The Open Textbook Library lists it as Creative Commons Attribution-ShareAlike: https://open.umn.edu/opentextbooks/textbooks/1331. Chapters used: 4 Motion of a Particle; 5 Planar Motion; 7 Electrostatics; 8 Diffusion Equation; 10 Time Independent Schrodinger Equation; 11 The Random Walker; 13 Simulation of the d = 2 Ising Model.
- **Harvey Gould, Jan Tobochnik and Wolfgang Christian, *Introduction to Computer Simulation Methods*,** third edition, https://physics.clarku.edu/sip/3e/tableofcontents.html. No licence is stated, so the course only links to it. Chapters used: 3 Simulating Particle Motion; 4 Oscillatory Systems; 7 Random Processes; 8 The Dynamics of Many Particle Systems; 9 Normal Modes and Waves; 10 Electrodynamics; 11 Numerical and Monte Carlo Methods; 15 Monte Carlo Simulations of Thermal Systems; 16 Quantum Systems.

| Unit | Sources |
|---|---|
| 1 Numerical Integration of Motion | Anagnostopoulos 4, 5; Gould–Tobochnik–Christian 3, 4 |
| 2 Monte Carlo Methods | Gould–Tobochnik–Christian 7, 11, 15; Anagnostopoulos 11, 13 |
| 3 Solving PDEs Numerically | Anagnostopoulos 7, 8; Gould–Tobochnik–Christian 7, 9, 10 |
| 4 Molecular Dynamics | Gould–Tobochnik–Christian 8 |
| 5 Quantum Systems on a Grid | Anagnostopoulos 10; Gould–Tobochnik–Christian 16 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No computational physicist outside the project has reviewed them.
- **Sources are cited by chapter title only.** No chapter was read in full. Gould, Tobochnik and Christian name their sections without numbers, so no section is cited. Eight topics are not named by any chapter title, and cite the chapter that treats them with a note saying so:
  - Euler methods (1.1), Verlet integrators (1.2) and Runge–Kutta methods (1.3);
  - importance sampling and Metropolis (2.2);
  - Laplace’s equation (3.2) and finite-difference stability (3.3);
  - thermostats (4.2) and wave-packet propagation (5.2).
- **Measured constants are taken as given:** the Boltzmann constant, the atomic mass unit, the argon mass (39.948 u) and the argon Lennard-Jones σ (0.3405 nm).
- **Quoted results are not recomputed.** These are taken as given:
  - Onsager’s exact critical temperature and the Onsager–Yang magnetisation formula (the checker evaluates the formula; it does not derive it);
  - Young’s relation between the Jacobi radius and the optimal SOR factor;
  - the adaptive step-size rule h(tol/err)^(1/(p+1)) and the effective sample size N/(1 + 2τ), which are conventions;
  - the critical exponent β = 1/8.
- **What the computations prove.** Stability is tested on finite periodic grids and over a finite range of steps (r up to 1000). Orders of accuracy are measured on one test problem. These agree with the textbook statements but do not prove them in general.
- **The experiments use idealised models.**
  - The pendulum is frictionless, and its true energy is exactly constant.
  - The Laplace solver stops when no point changes by more than 10⁻⁶ in a sweep. That rule tests the change, not the true error, so slowly converging runs stop further from the answer.
  - The FTCS rod uses a saw-tooth of 10⁻³ to stand in for rounding error.
