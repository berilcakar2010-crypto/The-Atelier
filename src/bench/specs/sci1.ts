import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { exp, log10, log, sin, PI } = Math;

/** Overall speed-up when a fraction p of the run is made s times faster. */
export const amdahl = (p: number, s = 10) => 1 / (1 - p + p / s);
/** Trapezoid-rule error for the integral of sin over [0, π] with n intervals. */
export function trapErrSin(n: number): number {
  const h = PI / n;
  let s = 0;
  for (let i = 1; i < n; i++) s += sin(i * h);
  return Math.abs(h * s - 2);
}
/** Euler error at t = 1 for y′ = −y, y(0) = 1, with n steps. */
export function eulerErrDecay(n: number): number {
  let y = 1;
  for (let i = 0; i < n; i++) y -= y / n;
  return Math.abs(y - exp(-1));
}

/** Scientific Computing benches, units 1–4. */
export const SCI_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'sci-u1-1-1',
    title: 'Notebook or Script?',
    intro: 'Decide where each job belongs, and turn an exploration into reusable code.',
    rounds: [
      sort('Where does each job belong?', ['Notebook', 'Script', 'Module (imported functions)'], [
        ['A first look at a new data file', 0],
        ['Trying three plot styles to see which is clearer', 0],
        ['The cleaning step rerun whenever raw data arrive', 1],
        ['Generating every figure in the paper', 1],
        ['A unit-conversion function used by five analyses', 2],
        ['A tested function that loads the instrument format', 2],
      ], 'Explore in notebooks, rerun with scripts, reuse through modules.'),
      order('Order the steps of turning a working notebook into reusable code.', [
        'Restart the kernel and run all, to confirm it works from a clean start',
        'Move the reusable code into functions in a module',
        'Add the if __name__ == "__main__": guard to the script entry point',
        'Import the module back into a thin notebook',
        'Commit both to version control',
      ], 'Check, extract, guard, re-import, record.'),
      pick('Which statements about notebooks are true?', [
        ['Cells can be run in any order, so variables may be stale', true],
        ['Stored outputs prove the notebook still runs', false],
        ['Restart and run all is the test before sharing', true],
        ['Importing a module runs its guarded __main__ block', false],
      ], 'Hidden state is the danger; the guard runs only when the file is executed.'),
    ],
  },
  {
    id: 'sci-u1-1-2',
    title: 'Shaping Arrays',
    intro: 'Choose a grid size, predict what array expressions give, and spot views and copies.',
    rounds: [
      dial({
        prompt: r`\`np.linspace(0, 2, n)\` should give points spaced exactly **0.05** apart. Set n.`,
        label: 'n', unit: 'points', range: [2, 100], step: 1, start: 10,
        value: (n) => 2 / (n - 1), target: 0.05, tol: 0.002,
        readout: (n) => `spacing = ${fmt(2 / (n - 1), 4)}`,
        reveal: (n) => `You chose ${n}. linspace includes both ends, so n points make n − 1 gaps: 2 / 40 = 0.05 needs n = 41.`,
        why: 'linspace counts points, arange counts steps; the off-by-one between them is a classic bug.',
      }),
      match('Match each expression with its result for a = np.arange(6).', [
        ['a.reshape(2, 3).shape', '(2, 3)'],
        ['a[a % 2 == 0]', '[0 2 4]'],
        ['np.diff(a ** 2)', '[1 3 5 7 9]'],
        ['np.cumsum(a)[-1]', '15'],
      ], 'Masks select, diff takes neighbours’ differences, cumsum ends at the total.'),
      pick('Which return a view of the original array (not a copy)?', [
        ['a[2:5]', true],
        ['a.reshape(2, 3)', true],
        ['a[a > 2]', false],
        ['a[[0, 1, 1]]', false],
      ], 'Basic slicing and reshape share memory; masks and index arrays copy.'),
    ],
  },
  {
    id: 'sci-u1-1-3',
    title: 'Broadcasting Rules',
    intro: 'Line shapes up from the right and decide which ones combine.',
    rounds: [
      match('Match each pair of shapes with the shape of their sum.', [
        ['(3, 4) and (4,)', '(3, 4)'],
        ['(3, 1) and (1, 4)', '(3, 4) from two stretched axes'],
        ['(5, 3, 1) and (3, 2)', '(5, 3, 2)'],
        ['(2, 1) and (3,)', '(2, 3)'],
      ], 'Pad on the left with 1s; sizes must be equal or 1.'),
      sort('Does the pair broadcast?', ['Broadcasts', 'ValueError'], [
        ['(8, 1, 6) and (7, 1)', 0],
        ['(4, 3) and (4,)', 1],
        ['(10, 1) and (10,)', 0],
        ['(2, 3) and (3, 2)', 1],
        ['(6,) and (1,)', 0],
        ['(5,) and (6,)', 1],
      ], 'Compare trailing sizes: equal or 1, or the arrays do not combine.'),
      pick('To subtract each row’s mean from X (shape (n, p)), which are correct?', [
        ['X - X.mean(axis=1, keepdims=True)', true],
        ['X - X.mean(axis=1)[:, None]', true],
        ['X - X.mean(axis=1)', false],
        ['X - X.mean()', false],
      ], 'Row means must be a column, shape (n, 1).'),
    ],
  },
  {
    id: 'sci-u1-1-4',
    title: 'Where the Time Goes',
    intro: 'Use Amdahl’s law to see what a speed-up is worth, then rank the remedies.',
    rounds: [
      dial({
        prompt: r`One part of a program is made **10 times faster**. What fraction p of the run time must that part be for the whole program to run **5 times** faster?`,
        label: 'p', unit: '', range: [0.05, 0.99], step: 0.01, start: 0.5,
        value: (p) => amdahl(p), target: 5, tol: 0.2,
        readout: (p) => `overall speed-up ${fmt(amdahl(p), 2)}×`,
        reveal: (p) => `You chose p = ${fmt(p, 2)}. 1 / ((1 − p) + p/10) = 5 needs p = 8/9 ≈ 0.89.`,
        plot: { x: [0.05, 0.99], y: [1, 10], xLabel: 'fraction p sped up', yLabel: 'overall speed-up', series: () => [curve((p) => amdahl(p), 0.05, 0.99)], dots: (p) => [[p, amdahl(p)]], guides: [5] },
        why: 'The part you do not speed up limits the whole: profile first, then optimise the hot spot.',
      }),
      order('Order the usual speed-ups from largest typical payoff to smallest.', [
        'A better algorithm or data structure',
        'Vectorise loops with NumPy',
        'Preallocate instead of appending',
        'Cache repeated work',
        'Compile the remaining hot loop',
      ], 'Complexity first, constants last.'),
      pick('Which are quadratic (n²) traps?', [
        ['np.append inside a loop', true],
        ['Checking x in a list for each of n items', true],
        ['Summing an array with .sum()', false],
        ['Building a set once, then testing membership', false],
      ], 'Repeated copying and repeated list scans both grow like n².'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sci-u2-2-1',
    title: 'Sizing a Figure',
    intro: 'Choose a resolution, and connect each Matplotlib call to what it does.',
    rounds: [
      dial({
        prompt: r`A figure 3.5 inches wide must be exactly **1050 pixels** wide. Set the dpi.`,
        label: 'dpi', unit: 'dpi', range: [50, 600], step: 10, start: 100,
        value: (d) => 3.5 * d, target: 1050, tol: 10,
        readout: (d) => `${fmt(3.5 * d, 0)} px`,
        reveal: (d) => `You chose ${d}. Pixels = inches × dpi: 3.5 × 300 = 1050.`,
        why: 'Raster size is figure size times dpi; fonts in points stay the same physical size.',
      }),
      match('Match each call with what it does.', [
        ['plt.subplots(2, 3)', 'Creates a figure and a 2 × 3 grid of axes'],
        ['ax.set_xlabel("time (s)")', 'Labels one axes object'],
        ['fig.savefig("f.pdf")', 'Writes vector output'],
        ['plt.close(fig)', 'Frees the figure’s memory'],
        ['ax.twinx()', 'Adds a second y-axis on the right'],
      ], 'The object-oriented interface names exactly what each call changes.'),
      pick('Which are good practice in scripts?', [
        ['Call methods on an explicit ax', true],
        ['Write plotting functions that take an ax argument', true],
        ['Rely on plt.xlabel after a loop over panels', false],
        ['Close figures after saving them', true],
      ], 'Explicit axes and closed figures keep scripts predictable.'),
    ],
  },
  {
    id: 'sci-u2-2-2',
    title: 'Straight Lines from Curves',
    intro: 'Read a rate from a semilog plot and choose the right plot for each question.',
    rounds: [
      dial({
        prompt: r`A decay $y=Ae^{-kt}$ is a straight line of slope −k on a semilog plot. Set k (per hour) so that the **half-life is 2 hours**.`,
        label: 'k', unit: 'h⁻¹', range: [0.05, 1], step: 0.001, start: 0.1,
        value: (k) => log(2) / k, target: 2, tol: 0.05,
        readout: (k) => `half-life ${fmt(log(2) / k, 3)} h`,
        reveal: (k) => `You chose k = ${fmt(k, 3)}. Half-life = ln 2 / k, so k = 0.693 / 2 = 0.347 h⁻¹.`,
        plot: { x: [0, 8], y: [-3, 0.2], xLabel: 'time (h)', yLabel: 'ln(y / A)', series: (k) => [curve((t) => -k * t, 0, 8)], guides: [-log(2)] },
        why: 'On semilog axes exponentials are lines; the slope is the rate.',
      }),
      match('Match each question with the plot that answers it.', [
        ['How does a quantity change over time?', 'Line plot'],
        ['Are two measured quantities related?', 'Scatter plot'],
        ['What is the distribution of 500 values?', 'Histogram'],
        ['Is y a power law in x?', 'Log–log plot'],
        ['How does a field vary over a 2-D region?', 'Heat map with a colour bar'],
      ], 'Choose the plot from the question.'),
      pick('Which statements are true?', [
        ['A power law is a straight line on log–log axes', true],
        ['Error bars should say whether they show SD, SE or a CI', true],
        ['A histogram looks the same whatever the bin width', false],
        ['Bar charts of means show the distribution', false],
      ], 'Logs linearise; label uncertainty; show the data.'),
    ],
  },
  {
    id: 'sci-u2-2-3',
    title: 'Ready for the Journal',
    intro: 'Draw at the printed size, pick formats and colours, and keep the figure honest.',
    rounds: [
      dial({
        prompt: r`A journal column is **85 mm** wide. Set the figure width in inches (1 in = 25.4 mm).`,
        label: 'width', unit: 'in', range: [1, 10], step: 0.05, start: 6,
        value: (w) => 25.4 * w, target: 85, tol: 1,
        readout: (w) => `${fmt(25.4 * w, 1)} mm`,
        reveal: (w) => `You chose ${fmt(w, 2)} in. 85 / 25.4 = 3.35 in.`,
        why: 'Drawing at the printed size keeps fonts and line widths at the size readers see.',
      }),
      sort('Vector or raster?', ['Vector (PDF, SVG)', 'Raster (PNG, TIFF at 300+ dpi)'], [
        ['A line plot of three time series', 0],
        ['A schematic diagram', 0],
        ['A microscope image', 1],
        ['A scatter plot of five million points', 1],
        ['A bar chart', 0],
        ['A photograph of the apparatus', 1],
      ], 'Line art as vectors; pixels and huge point clouds as rasters.'),
      pick('Which choices are honest and accessible?', [
        ['viridis for a continuous field', true],
        ['Red versus green as the only distinction', false],
        ['Bars that start at zero', true],
        ['Shared y-axes for panels readers compare', true],
        ['jet for a temperature map', false],
      ], 'Perceptually uniform maps, colour-blind-safe pairs, zero baselines.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'sci-u3-3-1',
    title: 'Halving the Bracket',
    intro: 'Count bisection steps, order the method, and compare it with Newton.',
    rounds: [
      dial({
        prompt: r`A bracket of width 1 is halved n times. Set n so the width falls to about $10^{-6}$ (read as $\log_{10}$ of the width).`,
        label: 'n', unit: 'halvings', range: [1, 40], step: 1, start: 5,
        value: (n) => -n * log10(2), target: -6, tol: 0.3,
        readout: (n) => `log₁₀ width = ${fmt(-n * log10(2), 2)}`,
        reveal: (n) => `You chose ${n}. Each halving removes log₁₀ 2 ≈ 0.301: 20 halvings give 2⁻²⁰ ≈ 9.5 × 10⁻⁷.`,
        why: 'Bisection gains one binary digit per step, guaranteed.',
      }),
      order('Order one step of bisection.', [
        'Check that f(a) and f(b) have opposite signs',
        'Compute the midpoint m = (a + b) / 2',
        'Evaluate f(m)',
        'Keep the half whose ends still differ in sign',
        'Stop when the bracket is narrower than the tolerance',
      ], 'A sign change is the invariant.'),
      pick('Which statements are true?', [
        ['Newton’s method roughly doubles the correct digits near a simple root', true],
        ['Bisection needs the derivative', false],
        ['brentq requires a bracket', true],
        ['A tiny |f(x)| always means x is accurate', false],
      ], 'Speed versus safety; check x as well as f(x).'),
    ],
  },
  {
    id: 'sci-u3-3-2',
    title: 'Counting Trapezoids',
    intro: 'Choose enough intervals for a target accuracy and compare the rules.',
    rounds: [
      dial({
        prompt: r`The trapezoid rule estimates $\int_0^\pi\sin x\,dx=2$ with n intervals. Set n so the error is about $10^{-3}$ (shown as $\log_{10}$).`,
        label: 'n', unit: 'intervals', range: [4, 120], step: 1, start: 10,
        value: (n) => log10(trapErrSin(n)), target: -3, tol: 0.4,
        readout: (n) => `log₁₀ error = ${fmt(log10(trapErrSin(n)), 3)}`,
        reveal: (n) => `You chose ${n}. The error is close to π²/(6n²), so n = 41 gives 9.8 × 10⁻⁴.`,
        plot: { x: [4, 120], y: [-5, -1], xLabel: 'intervals n', yLabel: 'log₁₀ error', series: () => [curve((n) => log10(trapErrSin(Math.round(n))), 4, 120, 116)], dots: (n) => [[n, log10(trapErrSin(n))]], guides: [-3] },
        why: 'Second order: doubling n divides the error by four.',
      }),
      match('Match each rule with its error behaviour.', [
        ['Trapezoid rule', 'Error ∝ h²'],
        ['Simpson’s rule', 'Error ∝ h⁴'],
        ['Plain Monte Carlo', 'Error ∝ 1/√N'],
        ['n-point Gauss–Legendre', 'Exact for polynomials up to degree 2n − 1'],
      ], 'Higher order means faster convergence for smooth integrands.'),
      pick('Good practice with quad?', [
        ['Split the range at a kink or pass points=', true],
        ['Treat the error estimate as a guarantee', false],
        ['Check the returned error estimate', true],
        ['Use trapezoid on fixed samples instead when f can be evaluated anywhere', false],
      ], 'Tell the integrator about features; read its estimate critically.'),
    ],
  },
  {
    id: 'sci-u3-3-3',
    title: 'Between the Points',
    intro: 'Pick an interpolant for each job and keep away from extrapolation.',
    rounds: [
      match('Match each tool with its defining property.', [
        ['np.interp', 'Piecewise linear, never overshoots'],
        ['CubicSpline', 'Smooth value, slope and curvature'],
        ['PchipInterpolator', 'Keeps monotone data monotone'],
        ['One degree-10 polynomial', 'Oscillates near the ends (Runge)'],
      ], 'Piecewise low degree is stable; one high-degree polynomial is not.'),
      sort('Interpolation or extrapolation?', ['Interpolation', 'Extrapolation'], [
        ['Temperature at 10:30 from readings at 9:00 and 12:00', 0],
        ['Population in 2035 from 1990–2020 data', 1],
        ['Heat capacity at 275 K from a table covering 100–600 K', 0],
        ['Drug level at 30 h from samples up to 12 h', 1],
        ['Pressure at 2.4 km from values at 2 and 3 km', 0],
      ], 'Inside the data range is interpolation; outside, no interpolant knows the answer.'),
      pick('Which are true?', [
        ['A spline through cubic data recovers the cubic', true],
        ['More equally spaced points always improve one polynomial', false],
        ['Chebyshev points tame polynomial interpolation', true],
        ['np.interp extends the trend linearly beyond the data', false],
      ], 'np.interp holds the end values constant outside the range.'),
    ],
  },
  {
    id: 'sci-u3-3-4',
    title: 'Solving the System',
    intro: 'Tune a right-hand side, then judge stability and conditioning.',
    rounds: [
      dial({
        prompt: r`For $2x+y=3,\ x+3y=b$, the solution is $y=(2b-3)/5$. Set b so that **y = 1.4**.`,
        label: 'b', unit: '', range: [0, 10], step: 0.1, start: 2,
        value: (b) => (2 * b - 3) / 5, target: 1.4, tol: 0.05,
        readout: (b) => `y = ${fmt((2 * b - 3) / 5, 3)}`,
        reveal: (b) => `You chose ${fmt(b, 1)}. 2b − 3 = 7 gives b = 5 (then x = 0.8).`,
        why: 'np.linalg.solve does this elimination for any size, via an LU factorisation.',
      }),
      match('Match each task with the right tool.', [
        ['Square system A x = b', 'np.linalg.solve'],
        ['More equations than unknowns', 'np.linalg.lstsq'],
        ['Eigenvalues of a symmetric matrix', 'np.linalg.eigh'],
        ['Same A, many right-hand sides', 'scipy.linalg.lu_factor and lu_solve'],
        ['10⁷ unknowns, mostly zeros', 'scipy.sparse.linalg'],
      ], 'Choose the solver by the structure of the problem.'),
      pick('Which statements are true?', [
        ['inv(A) @ b is usually less accurate than solve(A, b)', true],
        ['A tiny determinant means the matrix is nearly singular', false],
        ['About log₁₀ κ digits can be lost', true],
        ['A small residual guarantees a small error', false],
      ], 'Judge by the condition number, not the determinant.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sci-u4-4-1',
    title: 'Euler’s Step Budget',
    intro: 'Find how many Euler steps a target accuracy needs, and compare with RK4.',
    rounds: [
      dial({
        prompt: r`Euler’s method solves $y'=-y$, $y(0)=1$ to $t=1$ in n steps. Set n so the error is **0.01**.`,
        label: 'n', unit: 'steps', range: [2, 60], step: 1, start: 5,
        value: eulerErrDecay, target: 0.01, tol: 0.002,
        readout: (n) => `error = ${fmt(eulerErrDecay(n), 5)}`,
        reveal: (n) => `You chose ${n}. The error is about 0.184 / n, so n ≈ 18 gives 0.0105 and n = 19 gives 0.0099.`,
        plot: { x: [2, 60], y: [0, 0.07], xLabel: 'steps n', yLabel: 'error at t = 1', series: () => [curve((n) => eulerErrDecay(Math.round(n)), 2, 60, 58)], dots: (n) => [[n, eulerErrDecay(n)]], guides: [0.01] },
        why: 'First order: the error falls like 1/n, so each extra digit costs ten times the steps. RK4 reaches 10⁻⁶ in 8 steps.',
      }),
      order('Order the stages of one RK4 step.', [
        'k1 = f(t, y)',
        'k2 = f(t + h/2, y + h/2 · k1)',
        'k3 = f(t + h/2, y + h/2 · k2)',
        'k4 = f(t + h, y + h · k3)',
        'y ← y + h/6 · (k1 + 2k2 + 2k3 + k4)',
      ], 'Two midpoint samples get double weight.'),
      match('Match each measured error ratio (h halved) with its order.', [
        ['2', 'First order (Euler)'],
        ['4', 'Second order (trapezoid, midpoint)'],
        ['16', 'Fourth order (RK4)'],
        ['32', 'Fifth order'],
      ], 'Ratio = 2^order: the convergence test checks the code.'),
    ],
  },
  {
    id: 'sci-u4-4-2',
    title: 'Driving solve_ivp',
    intro: 'Set up a solve, match each option to its job, and judge convergence.',
    rounds: [
      order('Order a careful solve_ivp workflow.', [
        'Write fun(t, y) and test it on a state with a known derivative',
        'Choose the method and tight rtol and atol',
        'Solve, with t_eval or dense_output for the times you need',
        'Check sol.status and compare with an exact solution or conserved quantity',
        'Tighten the tolerances and confirm the answer does not change',
      ], 'Test the model, solve, check, then prove convergence.'),
      match('Match each argument or attribute with its role.', [
        ['rtol and atol', 'Per-step error targets'],
        ['t_eval', 'Times at which to report the solution'],
        ['dense_output=True', 'A continuous interpolant sol.sol(t)'],
        ['events', 'Zero crossings to detect or stop at'],
        ['sol.y', 'Solution array, one row per equation'],
      ], 'Know what each knob does before trusting the output.'),
      pick('Which statements are true?', [
        ['The default rtol of 1e-3 is loose', true],
        ['Tolerances bound the global error at the end', false],
        ['A terminal event stops the integration', true],
        ['Discontinuities are best handled by events and restarts', true],
      ], 'Error control is per step; events handle switches.'),
    ],
  },
  {
    id: 'sci-u4-4-3',
    title: 'The Stability Wall',
    intro: 'Find the largest stable Euler step for a fast decay, then recognise stiffness.',
    rounds: [
      dial({
        prompt: r`Euler on $y'=-500y$ multiplies y by $1-500h$ each step. Set h at the **edge of stability**, where the factor is −1.`,
        label: 'h', unit: 's', range: [0.0002, 0.008], step: 0.0002, start: 0.001,
        value: (h) => 1 - 500 * h, target: -1, tol: 0.05,
        readout: (h) => `growth factor ${fmt(1 - 500 * h, 3)}`,
        reveal: (h) => `You chose ${fmt(h, 4)} s. 1 − 500h = −1 at h = 2/500 = 0.004 s; any larger step blows up.`,
        why: 'Explicit methods need hλ ≤ 2 (Euler) however smooth the solution; implicit methods do not.',
      }),
      sort('Explicit or implicit method?', ['Explicit (RK45)', 'Implicit (Radau, BDF, LSODA)'], [
        ['A planetary orbit with one time scale', 0],
        ['Chemical kinetics with rates from 10⁻² to 10⁷', 1],
        ['Diffusion on a very fine grid', 1],
        ['A simple pendulum', 0],
        ['A neuron model with fast gating variables', 1],
      ], 'Widely separated time scales call for implicit solvers.'),
      pick('Signs that a problem is stiff:', [
        ['An explicit solver takes thousands of tiny steps on a smooth solution', true],
        ['Jacobian eigenvalues with very different negative real parts', true],
        ['The solution oscillates rapidly at all times', false],
        ['Tightening the tolerance does not speed up the explicit solver', true],
      ], 'Stability, not accuracy, is limiting the step.'),
    ],
  },
  {
    id: 'sci-u4-4-4',
    title: 'Reading a Phase Portrait',
    intro: 'Place the equilibrium of a predator–prey model and classify equilibria from their eigenvalues.',
    rounds: [
      dial({
        prompt: r`In Lotka–Volterra with δ = 0.2, the coexistence equilibrium has prey $x^*=\gamma/\delta$. Set the predator death rate γ so that $x^*=4$.`,
        label: 'γ', unit: '', range: [0.1, 2], step: 0.05, start: 0.3,
        value: (g) => g / 0.2, target: 4, tol: 0.1,
        readout: (g) => `x* = ${fmt(g / 0.2, 2)}`,
        reveal: (g) => `You chose ${fmt(g, 2)}. x* = γ/δ = 0.8 / 0.2 = 4: where the predator nullcline crosses the prey nullcline.`,
        why: 'Equilibria sit where nullclines cross.',
      }),
      sort('Classify the equilibrium from the Jacobian’s eigenvalues.', ['Stable', 'Unstable', 'Centre (linear)'], [
        ['−1 and −2', 0],
        ['−1 ± 2i', 0],
        ['2 and −1', 1],
        ['0.5 ± 3i', 1],
        ['±0.894i', 2],
        ['3 and 1', 1],
      ], 'Negative real parts attract; any positive one repels; zero real parts need a closer look.'),
      pick('Which checks support a numerical phase portrait?', [
        ['The conserved quantity stays constant along trajectories', true],
        ['The trajectory looks smooth', false],
        ['Results do not change when tolerances are tightened', true],
        ['Eigenvalues at equilibria agree with the observed behaviour', true],
      ], 'Back numerics with analysis.'),
    ],
  },
];
