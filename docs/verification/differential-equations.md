# Differential Equations: verification report

Date: 2026-12-02. Scope: the 34 topics of the built-in Differential Equations course. That covers the notes in `src/data/seed/notes/deA–deD.ts` and the lab games in `src/bench/specs/de1.ts` and `de2.ts`.

## 1. Every numeric answer was recomputed independently

`docs/verification/differential_equations_check.py` restates each problem from scratch. It does not trust the closed forms written in the notes:

- **Initial-value problems** are solved numerically with SciPy’s `solve_ivp`, at tight tolerances. Some are also solved symbolically with SymPy’s `dsolve`.
- **Laplace transforms** are computed from the defining integral $\int_0^\infty e^{-st}f\,dt$. Inverse transforms use SymPy, and the results are also checked by solving the ODE numerically.
- **Fourier coefficients** come from numerical integration. Series values are summed directly (for example $\sum1/n^2$ to two million terms).
- **Eigenvalues and matrix exponentials** use NumPy and SciPy (`expm`). The Taylor-series lab game is compared with `expm`.
- **Boundary-value eigenvalues** are found by shooting, without the formula $(n\pi/L)^2$.
- **Steady-state amplitudes, the van der Pol amplitude and the SIR doubling time** are measured from long simulations.
- **The heat equation** is checked with an explicit finite-difference solver. **Laplace’s equation** is checked with a Jacobi grid solver.
- **Lab-game targets** are found by root finding or optimisation. The script also confirms that the best slider value scores and the start does not.

It covers:
- all numeric questions and guided-step answers;
- every worked example;
- the numeric claims in multiple-choice options and pitfalls;
- the targets and reveal texts of the lab games;
- the sorting rounds whose answers are computable (phase-line stability, damping types, classifications by trace and determinant, PDE types, exactness, harmonicity, orthogonality).

**Result: 317 of 317 checks agree.** To rerun:

```
python3 docs/verification/differential_equations_check.py
```

The command exits non-zero if any check disagrees.

**Errors the check found, now fixed:**
- Lab game 7.5 (Steady Plate): the reveal said the temperature reaches 0.5 at y ≈ 2.453. The root of $\sinh y=0.5\sinh\pi$ is $y\approx2.4540$, so the text now says 2.454.

Other automated checks in the test suite:
- Every topic has a lesson, at least four questions (six in practice) including a transfer or interpretation item, and a lab game with at least two rounds.
- Every tune-round target is reachable on its slider, and the start position does not already win.
- Every formula in the notes and in the lab games parses in KaTeX.

## 2. Every topic is mapped to textbook sections and lectures

Each topic lists its sources in the app’s References box. The full mapping is in `src/data/seed/notes/deRefs.ts`.

- **J. Lebl, *Notes on Diffy Qs: Differential Equations for Engineers***, version 6.11 (free; CC BY-SA 4.0 or CC BY-NC-SA 4.0), https://www.jirka.org/diffyqs/. Section numbers and titles were copied from the book’s HTML contents.
- **MIT OpenCourseWare 18.03SC *Differential Equations*, Fall 2011**, https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/. The unit pages list sessions by title only, so the app cites them as “Unit, session title”.

| Unit | Lebl sections | 18.03SC sessions |
|---|---|---|
| 1 First-order ODEs | §0.2–0.3, 1.1–1.4, 1.6–1.8 | Unit I: Conventions, Basic DE’s, Geometric Methods, Numerical Methods, Autonomous Equations, Linear ODE’s, Integrating Factors, Linear vs. Nonlinear |
| 2 Higher-order linear ODEs | §2.1, 2.2, 2.4–2.6 | Unit II: Linear Operators, Characteristic Equation, Undetermined Coefficients, Exponential Response, Damped Oscillators, Gain and Phase Lag, Pure Resonance, Frequency Response |
| 3 Systems | §3.1, 3.3, 3.4, 3.7, 3.8 | Unit IV: Linear Systems, Matrix Methods, Matrix Exponentials |
| 4 Phase portraits and stability | §3.5, 8.1–8.4 | Unit IV: Phase Portraits, Nonlinear Systems, Linearization, Limit Cycles and Chaos |
| 5 Laplace transforms | §6.1–6.4 | Unit III: Laplace Transform, Partial Fractions, Solving IVP’s, Step and Delta, Impulse Response, Convolution, Transfer Functions |
| 6 Fourier methods | §4.2–4.4, 5.1 | Unit III: Fourier Series: Basics, Operations |
| 7 Introduction to PDEs | §0.3, 4.6–4.9 | none (18.03SC has no PDE unit) |

## 3. Claims beyond the textbooks, with their sources

The bibliographic details of the four papers below were checked against Crossref records for their DOIs: title, authors, journal, volume, pages and year.

| Claim in the notes | Source |
|---|---|
| The SIR epidemic model and its threshold (topic 4.3) | W. O. Kermack & A. G. McKendrick, *Proc. R. Soc. Lond. A* 115, 700–721 (1927), https://doi.org/10.1098/rspa.1927.0118 |
| The van der Pol oscillator and relaxation oscillations (topic 4.5) | B. van der Pol, *Phil. Mag.* 2, 978–992 (1926), https://doi.org/10.1080/14786442608564127 |
| FitzHugh’s simplification of the nerve model (topic 4.5) | R. FitzHugh, *Biophys. J.* 1, 445–466 (1961), https://doi.org/10.1016/S0006-3495(61)86902-6 |
| The Hodgkin–Huxley model of the nerve impulse (topics 4.5, 7.4) | A. L. Hodgkin & A. F. Huxley, *J. Physiol.* 117, 500–544 (1952), https://doi.org/10.1113/jphysiol.1952.sp004764 |
| Van der Pol amplitude ≈ 2 for small μ | Recomputed by simulation in the script (μ = 0.1). |
| Gibbs overshoot ≈ 9% of the jump, peak ≈ 1.179 | Recomputed in the script with 2000 harmonics. |

## 4. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No mathematician outside the project has reviewed them, and the app says so on every lesson.
- **Section pointers were matched by title**, not page by page.
- **Some topics have no 18.03SC session.**
  - 18.03SC has no PDE unit, so topics 7.1–7.5 cite Lebl only.
  - It has no session on exact equations (topic 1.5) or on variation of parameters (topic 2.4).
  - Its session titles have no numbers, so the app cannot link to a specific session page.
- **Historical remarks are not individually sourced.** These were not checked against a primary source in this pass:
  - Fourier’s heat work (1807, published 1822);
  - Volterra and the Adriatic fish;
  - Laplace’s and Heaviside’s roles;
  - d’Alembert (1747);
  - the Lorenz system (1963).
- **Some applied numbers are typical values, not measurements of one system.** The note quotes them as typical:
  - the measles $R_0$ range (12–18);
  - the diffusion times across a synapse and across a centimetre.
- **Conceptual statements have no numeric check.** Definitions, theorems (Hartman–Grobman, Poincaré–Bendixson, Bendixson’s criterion, Sturm–Liouville orthogonality, the maximum principle) and misconceptions were compared with the cited sections. Only numbers can be recomputed.
- **The lab games use simplified pictures.**
  - Phase-plane arrows show direction only.
  - Vectors in two games are drawn at a fixed scale (stated in the game).
  - The SIR curve uses one fixed initial infected fraction.
  
  The numbers the games score are exact.

## 5. Hands-on experiments (added 2026-12-03)

The course now has three hands-on experiments in the Laboratory: `lotka-volterra`, `resonance` and `sir-final-size`. Their models are recomputed independently with NumPy and SciPy in `docs/verification/math_practicals_check.py`, and the report is `docs/verification/math-practicals.md`.
