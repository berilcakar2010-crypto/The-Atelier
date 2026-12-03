# Mathematics practicals: verification report

Date: 2026-12-03. Scope: nine hands-on experiments, three for each mathematics course:

| Course | Experiment | What the learner does | File |
|---|---|---|---|
| Linear Algebra | `power-iteration` | counts power-iteration steps against the eigenvalue ratio r and predicts them from ln(10⁻⁶/tan a₀)/ln r | `src/practicals/experiments/la.tsx` |
| Linear Algebra | `hilbert-condition` | solves Hx = b for Hilbert matrices (n = 4 to 12) and compares the error with cond∞(H)·ε | `la.tsx` |
| Linear Algebra | `pagerank-surfer` | runs a random surfer on a five-page web and measures its distance to the PageRank eigenvector | `la.tsx` |
| Multivariable Calculus | `steinmetz-volume` | estimates the volume of two crossed cylinders by Monte Carlo and compares it with 16/3 | `src/practicals/experiments/mvc.tsx` |
| Multivariable Calculus | `gd-condition` | tunes the step size of gradient descent on ½(x² + κy²) and sees κ slow it down | `mvc.tsx` |
| Multivariable Calculus | `green-polygon` | computes ∮ F·dr around regular polygons, checks Green’s theorem and the 1/n² gap to 3π/2 | `mvc.tsx` |
| Differential Equations | `lotka-volterra` | measures predator–prey periods with RK4 against 2π/√(ac) | `src/practicals/experiments/de.tsx` |
| Differential Equations | `resonance` | sweeps the forcing frequency of a damped oscillator to find the resonance peak | `de.tsx` |
| Differential Equations | `sir-final-size` | integrates the SIR model and compares the final size with z = 1 − e^(−R₀z) | `de.tsx` |

Each runs a real computation in the browser (a seeded generator sets only the starting conditions), records a data row per condition and plots it against the theoretical curve. They are linked from the topics they illustrate, after each topic’s own lab game.

## 1. Every model was recomputed independently

`docs/verification/math_practicals_check.py` does three things:

1. `dump_math_practicals.ts` runs the browser models through `vite-node` and prints their outputs together with every seeded parameter, for five seeds and every condition.
2. The script recomputes each output from the same parameters with separately written code in NumPy and SciPy:
   - **power-iteration**: `numpy.linalg.eigh` for the eigenvectors and a separate iteration loop. The step counts are identical, and each equals ⌈ln(10⁻⁶/tan a₀)/ln r⌉.
   - **hilbert-condition**: the integer inverse equals `scipy.linalg.invhilbert(exact=True)` for every n, and cond∞ agrees. The browser’s error matches a separately written elimination with partial pivoting. Both it and LAPACK stay below 10·cond·ε, and the residual stays below 10⁻¹⁴ even when the error is large.
   - **pagerank-surfer**: PageRank equals the eigenvector of Gᵀ for eigenvalue 1 from `numpy.linalg.eig`, and the second eigenvalue is at most 0.85. A NumPy random walk reproduces the distances, and distance × √N stays roughly constant (the 1/√N law). The constant on the chart’s reference line (0.58) is within 20% of the simulated one.
   - **steinmetz-volume**: 16/3 by the slicing integral (`quad`) and by the triple integral (`tplquad`). A NumPy run with 2 million points lands within 4 standard errors, and so does every browser estimate.
   - **gd-condition**: a separate descent loop gives the same step counts. At η = 2/(1 + κ) the count equals ⌈ln 10⁻⁶ / ln((κ − 1)/(κ + 1))⌉ exactly. The fastest step on the dial is found by the same exhaustive search, and it lies just below 2/(1 + κ).
   - **green-polygon**: the circulation by `quad` on each edge equals the curl integrated over the polygon by `dblquad` in polar form, both to 10⁻⁹. The disc gives 3π/2, and the gap shrinks fourfold each time n doubles.
   - **lotka-volterra**: `solve_ivp` (DOP853, rtol 10⁻¹¹) with an event at the return to y = a. The browser’s RK4 period agrees to 10⁻⁴ relative, and the conserved quantity x − c ln x + y − a ln y drifts by less than 10⁻⁸. The Jacobian at (c, a) has eigenvalues ±i√(ac). Small swings match 2π/√(ac) to 0.2%, and the period grows with the swing.
   - **resonance**: the steady-state amplitude from undetermined coefficients (a 2 × 2 solve) agrees with `solve_ivp` to 0.5% and with the browser to 1% at five frequencies. A numerical maximisation puts the peak at √(1 − 2ζ²) with height 1/(2ζ√(1 − ζ²)).
   - **sir-final-size**: `brentq` solves the final-size equation, and `solve_ivp` (LSODA) integrates the outbreak. The end state satisfies 1 − R∞ = S₀e^(−R₀R∞) to 10⁻⁶. The browser agrees to 10⁻⁵, and to the small-outbreak equation within 0.003.
3. The script fails if any check disagrees.

**Result: 343 of 343 checks agree.**

To rerun:

```
python3 docs/verification/math_practicals_check.py
```

It needs Node and Python 3.10+ with NumPy and SciPy. Set `MATHP_QUIET=1` to print only failures.

The models are also tested in `src/tests/practicals3.test.ts`. A Playwright run opened all nine experiments with no page errors and no horizontal scroll at 390 px.

### What the checks changed

- **Best step size.** The fastest fixed step from a given start is slightly *below* the textbook 2/(1 + κ), because the stopping rule measures the gradient, which weights the steep direction by κ. The dial’s target is therefore the true fastest step, found by searching every dial position. The textbook step and its guaranteed count are shown beside it and plotted as the chart’s curve. The dial turns log₁₀ η, because at κ = 64 the best step (about 0.03) sits just below the point where descent diverges (2/κ).
- **PageRank.** Page A, not C, has the largest PageRank on this graph (0.338 against 0.304), and the headline says so.

## 2. Sources

These experiments use standard results that appear in the textbooks each course already maps to (see each course’s report, section 2):
- power iteration and the eigenvalue ratio;
- the condition-number bound;
- Markov chains and PageRank;
- Monte Carlo integration and the slicing integral;
- gradient descent on a quadratic;
- Green’s theorem;
- linearisation of Lotka–Volterra;
- the forced oscillator;
- the SIR final-size relation.

No new papers are cited. The claims are checked by computation, as above, not by quotation.

## 3. What was not verified

- **The experiments are models.**
  - The matrix, the web graph, the bowl, the polygons and the populations are chosen for teaching.
  - The SIR model leaves out behaviour, interventions, waning immunity and population structure. It is a model for learning ODEs, not a forecast or health advice, and the experiment says so.
  - Each experiment states its limits under “About this experiment”.
- **Browser and Python generators differ.** Random draws in the browser come from its own seeded generator, so single runs differ from the NumPy runs. Agreement is checked statistically (Monte Carlo volume, random walk) or by passing the browser’s seeded parameters to Python (all other experiments).
- **No expert review.** No mathematician has reviewed the wording of the experiments.
