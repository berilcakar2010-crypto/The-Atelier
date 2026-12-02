# Classical Mechanics: verification report

Date: 2026-12-02. Scope: the 32 topics of the built-in Classical Mechanics course. That covers the notes in `src/data/seed/notes/cmA–cmD.ts` and the lab games in `src/bench/specs/cm1.ts` and `cm2.ts`. The notes take $g=9.8$ m/s² throughout.

## 1. Every numeric answer was recomputed independently

`docs/verification/classical_mechanics_check.py` restates each problem from scratch. Where the notes use a closed formula, the script reaches the number by a different route whenever it can:

- **Motion is integrated numerically** with SciPy’s `solve_ivp` at tight tolerances. This covers projectile ranges and heights, linear and quadratic drag, the Foucault pendulum’s turning rate, the rocket equation (as a burn), sliding with friction, orbits (periods, turning points, areal velocity), torque-free rigid bodies (Euler’s equations), pendulums, damped and driven oscillators, coupled oscillators and adiabatic change.
- **Equations of motion are derived from Lagrangians with SymPy**: the Atwood machine, the pendulum, the rolling sphere, the bead on a rotating hoop, the radial equation, and pendulum tension from a Lagrange multiplier.
- **Scattering angles** come from the orbit integral, and once by direct integration from far away.
- **Poisson brackets and canonical transformations** are computed symbolically, including $\{L_x,L_y\}=L_z$, the Jacobi identity, the conservation of the Runge–Lenz vector, and the action–angle map for the oscillator.
- **Liouville’s theorem** is checked by the Jacobian determinant of integrated flows (free particle, pendulum, damped oscillator).
- **Normal modes** come from NumPy eigenvalues. The coupled-pendulum transfer time is read from the frequencies present in a simulated motion (FFT and a least-squares fit), not from the mode formula.
- **Lab-game targets** are found by root finding on the physics (for example, the launch angle that lands at 30 m in an integrated flight, or the impact parameter that gives 60° in the orbit integral).

It covers:
- all numeric questions and guided-step answers;
- every worked example;
- the numeric claims in options, pitfalls and extensions;
- the targets and reveal texts of the lab games;
- the sorting rounds whose answers are computable (escape or not, damping types, stable or unstable spin axes, bracket values, canonical or not, which momentum is conserved).

**Result: 290 of 290 checks agree.** To rerun:

```
python3 docs/verification/classical_mechanics_check.py
```

The command exits non-zero if any check disagrees.

**Errors the check found, now fixed:**
- Lab game 6.2 (Fermat’s Shortcut): the reveal gave the least travel time as 6.142. The correct value at the Snell crossing $x\approx0.698$ is $3.087+1.986/0.75\approx5.735$; the text now says 5.735.
- Topic 5.1: the notes said a pendulum’s period is about 0.5% longer at a $20^\circ$ amplitude. Integration gives 0.77%, so the text now says about 0.8%.

Other automated checks in the test suite:
- Every topic has a lesson, at least four questions (six in practice) including a transfer or interpretation item, and a lab game with at least two rounds.
- Every tune-round target is reachable on its slider, and the start position does not already win.
- Every formula in the notes and in the lab games parses in KaTeX.

## 2. Every topic is mapped to textbook sections and lectures

Each topic lists its sources in the app’s References box. The full mapping is in `src/data/seed/notes/cmRefs.ts`.

- **OpenStax, *University Physics Volume 1*** (S. J. Ling, J. Sanny, W. Moebs et al.; CC BY-NC-SA 4.0), https://openstax.org/details/books/university-physics-volume-1. Cited by chapter number and section **title**. Mirrors of the book number sections differently, so section numbers are not given. Only the titles are cited: the book’s preface asks that it not be used to train AI or be ingested into generative AI without permission, so none of its text was used, and all wording in the notes is original.
- **D. Tong, *Lectures on Classical Dynamics*** (University of Cambridge), https://davidtong.org/teaching/classical-dynamics/. Cited by numbered section, with titles copied from the notes’ contents.
- **D. Tong, *Lectures on Dynamics and Relativity*** (University of Cambridge), https://davidtong.org/teaching/dynamics-and-relativity/. Its contents list topics without numbers, so it is cited as “chapter: topic”.

| Unit | OpenStax UP1 chapters | Tong, Classical Dynamics | Tong, Dynamics and Relativity |
|---|---|---|---|
| 1 Newtonian mechanics | 4, 5, 6 | §1.2, 2.2.1 | ch. 1, 2, 4, 6 |
| 2 Conservation laws | 7, 8, 9, 10, 11 | §1.2.1, 1.2.3, 1.3.1 | ch. 2, 5 |
| 3 Central forces | 13 | §2.5.4 | ch. 2, 4, 5 |
| 4 Rotational dynamics | 10, 11 | §3.1–3.4, 3.6 | ch. 5 |
| 5 Oscillations | 15 | §2.6 | ch. 2 |
| 6 Lagrangian mechanics | none | §2.1, 2.3–2.5 | none |
| 7 Hamiltonian mechanics | none | §4.1–4.5 | none |

## 3. Claims beyond the textbooks, with their sources

The two papers below were checked against their Crossref records (title, authors, journal, volume, pages, year).

| Claim in the notes | Source |
|---|---|
| Rutherford’s analysis of large-angle alpha scattering and the nuclear atom (topic 3.4) | E. Rutherford, *Phil. Mag.* 21, 669–688 (1911), https://doi.org/10.1080/14786440508637080 |
| Noether’s theorem (topic 6.5) | E. Noether, “Invariant variation problems”, English translation in *Transport Theory Stat. Phys.* 1, 186–207 (1971), https://doi.org/10.1080/00411457108231446 (original 1918) |
| Speeds, radii and periods (Earth year, geostationary orbit, ISS, escape speed, Halley’s comet, Earth–Moon and Sun–Jupiter barycentres) | Recomputed in the script from the stated constants. |
| CO₂ stretch frequencies 2349 and 1388 cm⁻¹ (topic 5.4) | Standard spectroscopic values; only their ratio (1.69) is recomputed. |

## 4. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation and against the sources above. No physicist outside the project has reviewed them, and the app says so on every lesson.
- **Section pointers were matched by title**, not page by page. OpenStax has no chapters on Lagrangian or Hamiltonian mechanics, so units 6 and 7 cite Tong only.
- **Historical and descriptive remarks are not individually sourced.** These were not checked against a primary source in this pass:
  - Richer’s pendulum clock (1672) and Newton’s explanation;
  - Foucault’s 1851 demonstration;
  - Bernoulli’s 1696 brachistochrone challenge and its solvers;
  - Explorer 1’s tumbling (1958);
  - the Chandler wobble (about 433 days) and the rigid-Earth estimate (about 305 days);
  - the precession of the equinoxes (about 26 000 years) and Vega as a future pole star;
  - Mercury’s 43″ per century perihelion advance;
  - van der Meer’s stochastic cooling (Nobel Prize 1984);
  - Voyager 2’s gravity assists;
  - Bohr–Sommerfeld quantisation and Ehrenfest’s adiabatic principle.
- **Some applied numbers are typical values**, quoted as such: quartz-crystal and atomic-clock quality factors, a tuning fork’s Q, the car-suspension mass and stiffness, and the drag coefficient of a skydiver.
- **Conceptual statements have no numeric check.** Definitions, theorems (Bertrand, Chasles, the intermediate-axis theorem in general, Liouville, Poincaré recurrence, Noether) and misconceptions were compared with the cited sections. Only numbers can be recomputed.
- **The lab games use idealised pictures**: point masses, rigid bodies, no air resistance unless stated, and a fixed Coulomb strength in the scattering game. The numbers the games score are exact for those models.
