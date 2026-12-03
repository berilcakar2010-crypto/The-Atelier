import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { exp, log, log10, sqrt, PI } = Math;

/** Standard deviation of one π-estimate sample, 4·1[inside]: 4√(p(1 − p)) with p = π/4. */
export const SIGMA_PI = 4 * sqrt((PI / 4) * (1 - PI / 4));
/** Extinction probability of a Galton–Watson process with Poisson(m) offspring (smallest root of q = e^{m(q−1)}). */
export function extinction(m: number): number {
  let q = 0;
  for (let i = 0; i < 5000; i++) q = exp(m * (q - 1));
  return q;
}
/** Residual sum of squares of y = m x through the origin for the bench data. */
const XS = [1, 2, 3, 4, 5];
const YS = [2.1, 3.9, 6.2, 7.8, 10.1];
export const rssThroughOrigin = (m: number) => XS.reduce((s, x, i) => s + (YS[i] - m * x) ** 2, 0);
export const RSS_MIN = rssThroughOrigin(XS.reduce((s, x, i) => s + x * YS[i], 0) / XS.reduce((s, x) => s + x * x, 0));
/** AIC(B) − AIC(A) for n = 50, RSS_A = 20, B with two extra parameters. */
export const aicDiff = (rssB: number) => 50 * log(rssB / 20) + 4;

/** Scientific Computing benches, units 5–8. */
export const SCI_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'sci-u5-5-1',
    title: 'Seeds and Streams',
    intro: 'Set a waiting-time rate, match distributions to calls, and sort good and bad habits.',
    rounds: [
      dial({
        prompt: r`\`rng.exponential(scale)\` takes the mean, 1/λ. Set the rate λ (per second) so the mean waiting time is **0.25 s**.`,
        label: 'λ', unit: 's⁻¹', range: [0.5, 10], step: 0.1, start: 1,
        value: (l) => 1 / l, target: 0.25, tol: 0.01,
        readout: (l) => `mean wait ${fmt(1 / l, 3)} s`,
        reveal: (l) => `You chose ${fmt(l, 1)}. Mean = 1/λ = 0.25 s needs λ = 4 per second, so call rng.exponential(0.25).`,
        why: 'NumPy’s exponential takes the scale, not the rate: a classic slip.',
      }),
      match('Match each need with the Generator call.', [
        ['A fair die roll', 'rng.integers(1, 7)'],
        ['Measurement noise with SD 0.2', 'rng.normal(0, 0.2)'],
        ['Counts of rare events, mean 3', 'rng.poisson(3)'],
        ['A random subset of 10 of 100 samples', 'rng.choice(100, 10, replace=False)'],
      ], 'Name the distribution, then its parameters.'),
      sort('Good or bad practice?', ['Good', 'Bad'], [
        ['One generator created at the start from a recorded seed', 0],
        ['Calling default_rng(1) inside the loop', 1],
        ['Spawning child seeds for parallel jobs', 0],
        ['Reporting the one seed that gave a significant result', 1],
        ['Checking that conclusions hold across several seeds', 0],
        ['Seeding every parallel job with 42', 1],
      ], 'Seeds make runs repeatable; many seeds make them representative.'),
    ],
  },
  {
    id: 'sci-u5-5-2',
    title: 'Darts for π',
    intro: 'Plan a Monte Carlo run for a target precision, then pick variance-reduction tricks.',
    rounds: [
      dial({
        prompt: r`Estimating π by darts has $\sigma\approx1.64$ per dart, so $\text{SE}=1.64/\sqrt N$. Set $\log_{10}N$ to reach **SE = 0.001** (shown as $\log_{10}$ SE).`,
        label: 'log₁₀ N', unit: '', range: [2, 9], step: 0.01, start: 4,
        value: (l) => log10(SIGMA_PI) - l / 2, target: -3, tol: 0.1,
        readout: (l) => `N = ${Math.round(10 ** l).toLocaleString('en-GB')}, SE = ${(SIGMA_PI / sqrt(10 ** l)).toExponential(2)}`,
        reveal: (l) => `You chose 10^${fmt(l, 2)}. N = (1.642/0.001)² ≈ 2.7 million darts.`,
        why: 'Each extra digit costs 100 times more samples: the 1/√N law.',
      }),
      match('Match each technique with its idea.', [
        ['Importance sampling', 'Sample where the integrand matters, then reweight'],
        ['Antithetic variables', 'Pair U with 1 − U so errors cancel'],
        ['Control variates', 'Subtract a correlated quantity with known mean'],
        ['Quasi-Monte Carlo', 'Low-discrepancy points instead of random ones'],
      ], 'Lower σ instead of raising N.'),
      pick('Which statements are true?', [
        ['Monte Carlo error does not grow with dimension', true],
        ['Ten times the samples gives ten times the accuracy', false],
        ['Every Monte Carlo estimate should come with a standard error', true],
        ['Zero events in 10⁵ runs proves the probability is zero', false],
      ], 'Error ∝ σ/√N whatever the dimension.'),
    ],
  },
  {
    id: 'sci-u5-5-3',
    title: 'Lucky Lineages',
    intro: 'Find the offspring mean that gives a 20% extinction risk, and order a Gillespie step.',
    rounds: [
      dial({
        prompt: r`Each individual has Poisson(m) offspring. Set m so that a single founder’s lineage dies out with probability **0.2**.`,
        label: 'm', unit: 'offspring', range: [1.05, 4], step: 0.01, start: 1.2,
        value: extinction, target: 0.2, tol: 0.02,
        readout: (m) => `extinction probability ${fmt(extinction(m), 3)}`,
        reveal: (m) => `You chose ${fmt(m, 2)}. q = e^{m(q−1)} with q = 0.2 gives m = ln 0.2 / (0.2 − 1) ≈ 2.01.`,
        plot: { x: [1.05, 4], y: [0, 1], xLabel: 'mean offspring m', yLabel: 'extinction probability', series: () => [curve(extinction, 1.05, 4)], dots: (m) => [[m, extinction(m)]], guides: [0.2] },
        why: 'Growth on average does not protect a small population from early bad luck.',
      }),
      order('Order one step of the Gillespie algorithm.', [
        'Compute every reaction’s rate a_j in the current state',
        'Sum them to the total rate a₀',
        'Draw the waiting time from an exponential with rate a₀',
        'Choose reaction j with probability a_j / a₀',
        'Update the molecule counts and the time',
      ], 'Exponential waiting, rate-weighted choice.'),
      pick('Which statements are true?', [
        ['A ±1 random walk has mean squared displacement n after n steps', true],
        ['Simple birth–death noise has variance equal to the mean', true],
        ['The deterministic rate equation predicts cell-to-cell noise', false],
        ['One realisation gives an extinction probability', false],
      ], 'Stochastic questions need many realisations.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'sci-u6-6-1',
    title: 'Asking a DataFrame',
    intro: 'Match questions to pandas calls and order split–apply–combine.',
    rounds: [
      match('Match each question with the pandas call.', [
        ['Mean count per site', 'df.groupby("site")["count"].mean()'],
        ['Rows from 2023 only', 'df[df["year"] == 2023]'],
        ['The row with label 7', 'df.loc[7]'],
        ['The first row, whatever its label', 'df.iloc[0]'],
        ['How often each species occurs', 'df["species"].value_counts()'],
      ], 'Filter with masks, select with loc or iloc, summarise with groupby.'),
      order('Order what groupby(...).mean() does.', [
        'Split the rows into groups by the key',
        'Apply the mean to each group',
        'Combine the results into one Series indexed by the key',
      ], 'Split, apply, combine.'),
      pick('Which are good first looks at a new table?', [
        ['df.info()', true],
        ['df.describe()', true],
        ['df.head()', true],
        ['Computing the final statistic straight away', false],
      ], 'Check types, counts and ranges before analysing.'),
    ],
  },
  {
    id: 'sci-u6-6-2',
    title: 'Tidying Up',
    intro: 'Reshape a wide table, then fix each kind of mess.',
    rounds: [
      dial({
        prompt: r`A wide table has **25 animals** and one column per weighing. After \`melt\`, the long table should have **150 rows**. How many weighing columns are there?`,
        label: 'columns', unit: '', range: [1, 12], step: 1, start: 3,
        value: (c) => 25 * c, target: 150, tol: 1,
        readout: (c) => `${25 * c} long rows`,
        reveal: (c) => `You chose ${c}. Rows = animals × measured columns: 25 × 6 = 150.`,
        why: 'Melting gives one row per observation: the tidy form.',
      }),
      sort('Which fix fits each problem?', ['str.strip().str.lower()', 'to_numeric(errors="coerce")', 'replace(-999, NaN)', 'drop_duplicates()'], [
        ['"North " and "north" counted as two sites', 0],
        ['A mass column holding "n/a" as text', 1],
        ['A logger writing −999 when the sensor fails', 2],
        ['The same row entered twice', 3],
        ['"SOUTH" and "south"', 0],
      ], 'Each cleaning step solves one named problem, in code.'),
      pick('Which statements are true?', [
        ['A merge on a duplicated key can multiply rows', true],
        ['mean() silently skips NaN', true],
        ['Editing the raw file by hand is the safest cleaning method', false],
        ['dropna() can bias results when values are missing for a reason', true],
      ], 'Count, explain and report what is missing.'),
    ],
  },
  {
    id: 'sci-u6-6-3',
    title: 'Choosing a Format',
    intro: 'Match data to formats and sort text from binary.',
    rounds: [
      match('Match each data set with a fitting format.', [
        ['A small table to share with anyone', 'CSV with a README'],
        ['Global gridded climate fields with units', 'netCDF'],
        ['Several NumPy arrays from one run', '.npz'],
        ['Run metadata: units, rates, channels', 'JSON'],
        ['A huge hierarchical recording read in slices', 'HDF5'],
      ], 'Use the community format for the kind of data.'),
      sort('Text or binary?', ['Text', 'Binary'], [
        ['CSV', 0],
        ['JSON', 0],
        ['.npy', 1],
        ['HDF5', 1],
        ['TSV', 0],
        ['Parquet', 1],
      ], 'Text is readable and durable; binary is exact and fast.'),
      pick('Which read_csv options fit a European file “12,5;ok” with “n/a” for missing values?', [
        ['sep=";"', true],
        ['decimal=","', true],
        ['na_values=["n/a"]', true],
        ['header=None because the first line is a comment', false],
      ], 'Use comment="#" for comment lines; then check df.dtypes.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'sci-u7-7-1',
    title: 'Least Squares by Hand',
    intro: 'Turn the slope until the squared residuals are smallest, then read the residuals.',
    rounds: [
      dial({
        prompt: r`Fit $y=mx$ through the origin to (1, 2.1), (2, 3.9), (3, 6.2), (4, 7.8), (5, 10.1). Turn m until the **residual sum of squares is smallest**.`,
        label: 'm', unit: '', range: [1, 3], step: 0.01, start: 1.5,
        value: rssThroughOrigin, target: RSS_MIN, tol: 0.02,
        readout: (m) => `RSS = ${fmt(rssThroughOrigin(m), 4)}`,
        reveal: (m) => `You chose ${fmt(m, 2)}. The minimum is at m = Σxy / Σx² = 110.2 / 55 = 2.004, with RSS = ${fmt(RSS_MIN, 4)}.`,
        plot: { x: [1, 3], y: [0, 60], xLabel: 'slope m', yLabel: 'RSS', series: () => [curve(rssThroughOrigin, 1, 3)], dots: (m) => [[m, rssThroughOrigin(m)]] },
        why: 'Least squares is the bottom of this parabola; curve_fit finds it for any model.',
      }),
      sort('What does the residual plot say?', ['Model looks adequate', 'Wrong shape', 'Unequal noise'], [
        ['Random scatter around zero', 0],
        ['Negative at both ends, positive in the middle', 1],
        ['A funnel widening with the fitted value', 2],
        ['A clear wave pattern', 1],
        ['Spread grows with x', 2],
      ], 'Patterns in residuals reveal what R² hides.'),
      pick('Which statements are true?', [
        ['Linear in the parameters means an exact least-squares solution', true],
        ['A high R² proves the model is right', false],
        ['Nonlinear fits need sensible starting values', true],
        ['Fitting a line to log(y) weights the errors the same as fitting y', false],
      ], 'Fit the real model, from good starting values, and look at residuals.'),
    ],
  },
  {
    id: 'sci-u7-7-2',
    title: 'How Sure Is the Fit?',
    intro: 'Plan how many points halve the uncertainty, and read a covariance matrix.',
    rounds: [
      dial({
        prompt: r`With 25 points a rate has SE = 0.015. Standard errors shrink like $1/\sqrt n$. How many points give **SE = 0.0075**?`,
        label: 'n', unit: 'points', range: [10, 300], step: 5, start: 50,
        value: (n) => 0.015 * sqrt(25 / n), target: 0.0075, tol: 0.0005,
        readout: (n) => `SE = ${fmt(0.015 * sqrt(25 / n), 5)}`,
        reveal: (n) => `You chose ${n}. Halving the SE needs four times the data: 100 points.`,
        why: 'Precision is expensive: twice as precise costs four times the measurements.',
      }),
      match('Match each quantity with how it is computed.', [
        ['Standard error of parameter j', '√C_jj'],
        ['Correlation of parameters j and k', 'C_jk / √(C_jj C_kk)'],
        ['Approximate 95% interval', 'estimate ± 1.96 SE'],
        ['Bootstrap SE', 'Spread of refits to resampled data'],
      ], 'The covariance matrix holds the whole uncertainty picture.'),
      pick('Which are sound reporting practices?', [
        ['0.707 ± 0.015 (SE)', true],
        ['0.70693 ± 0.01534', false],
        ['Saying whether ± is SE or a 95% interval', true],
        ['Centring x to decorrelate slope and intercept', true],
      ], 'Round to the uncertainty and say what it is.'),
    ],
  },
  {
    id: 'sci-u7-7-3',
    title: 'Is the Extra Parameter Worth It?',
    intro: 'Find the fit that just pays for two extra parameters under AIC, and judge overfitting.',
    rounds: [
      dial({
        prompt: r`Model A (n = 50) has RSS = 20. Model B adds **two parameters**. Set B’s RSS so the two models **tie** on AIC $=n\ln(\text{RSS}/n)+2k$.`,
        label: 'RSS of B', unit: '', range: [15, 20], step: 0.01, start: 19.5,
        value: aicDiff, target: 0, tol: 0.5,
        readout: (x) => `AIC(B) − AIC(A) = ${fmt(aicDiff(x), 2)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. 50 ln(RSS/20) = −4 gives RSS = 20 e^{−0.08} ≈ 18.46: B must cut the RSS by 7.7% just to break even.`,
        why: 'Each parameter must earn its place; a lower training error alone is not enough.',
      }),
      sort('What does each pattern suggest?', ['Underfitting', 'Good fit', 'Overfitting'], [
        ['Training and test errors both high', 0],
        ['Training error tiny, test error large', 2],
        ['Training and test errors both low and similar', 1],
        ['A degree-12 polynomial through 15 points', 2],
        ['A straight line through clearly curved data', 0],
      ], 'Compare errors on data the fit has not seen.'),
      pick('Which statements are true?', [
        ['An AIC difference under 2 is weak evidence', true],
        ['BIC penalises parameters more than AIC for large n', true],
        ['AIC values can be compared between different data sets', false],
        ['Time series should be validated on later data, not random folds', true],
      ], 'Information criteria compare models on the same data; validation must mimic use.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'sci-u8-8-1',
    title: 'A Place for Everything',
    intro: 'File each item in a reproducible project, and order the pipeline.',
    rounds: [
      sort('Which folder?', ['data/raw', 'data/processed', 'src or scripts', 'results'], [
        ['The instrument’s original CSV export', 0],
        ['The cleaned table written by clean.py', 1],
        ['The function that converts units', 2],
        ['Figure 3 as a PDF', 3],
        ['The script that makes Figure 3', 2],
        ['A summary table generated for the paper', 3],
      ], 'Raw is read-only; processed and results are regenerated by code.'),
      order('Order the pipeline from data to paper.', [
        'Copy the raw data into data/raw and make it read-only',
        'Clean with a script, writing to data/processed',
        'Analyse with scripts that import from src',
        'Write figures and tables to results',
        'Rebuild everything with one documented command',
      ], 'One command from raw data to every figure.'),
      pick('Which are good practice?', [
        ['Paths built with pathlib relative to the project root', true],
        ['os.chdir("/home/kim/thesis/data") at the top of every script', false],
        ['Configuration in one file', true],
        ['Editing processed files by hand before plotting', false],
      ], 'Portable paths, one config, everything in code.'),
    ],
  },
  {
    id: 'sci-u8-8-2',
    title: 'Versions Behind Results',
    intro: 'Decide what Git should track, and order the steps of archiving a paper’s code.',
    rounds: [
      sort('Commit it or ignore it?', ['Commit', 'Ignore (.gitignore)'], [
        ['scripts/fit.py', 0],
        ['README.md', 0],
        ['results/fig1.png', 1],
        ['__pycache__/', 1],
        ['A small raw data file', 0],
        ['data/processed/clean.npz', 1],
      ], 'Track sources; regenerate products.'),
      order('Order the steps of archiving the code for a paper.', [
        'Commit all changes with clear messages',
        'Tag the commit, e.g. submitted-2024-03',
        'Push the branch and the tag to the remote',
        'Make a release and archive it for a DOI',
        'Cite the DOI in the paper',
      ], 'A tag names the exact version; an archive makes it citable.'),
      pick('Which help trace a number back to its code?', [
        ['Saving git rev-parse HEAD with each result', true],
        ['Recording whether git status --porcelain was empty', true],
        ['Naming files final_v3_REALLY_FINAL', false],
        ['Commit messages that say why', true],
      ], 'Results should point to the exact code that made them.'),
    ],
  },
  {
    id: 'sci-u8-8-3',
    title: 'Rebuilding the Environment',
    intro: 'Bump version numbers correctly and match tools to what they record.',
    rounds: [
      sort('Which part of MAJOR.MINOR.PATCH should change?', ['MAJOR', 'MINOR', 'PATCH'], [
        ['A function’s arguments change incompatibly', 0],
        ['A new optional feature is added', 1],
        ['A bug is fixed without changing the interface', 2],
        ['A deprecated function is removed', 0],
        ['A new module is added', 1],
        ['A typo in an error message is corrected', 2],
      ], 'Breaking, adding, fixing.'),
      match('Match each tool with what it captures.', [
        ['pip freeze > requirements.txt', 'Exact versions of installed Python packages'],
        ['conda env export', 'Packages including non-Python libraries'],
        ['A lock file', 'Every direct and indirect dependency, pinned'],
        ['A container image', 'The operating-system libraries as well'],
      ], 'Record enough to rebuild what you ran.'),
      pick('Which statements are true?', [
        ['"1.10" < "1.9" is True for strings', true],
        ['A package name without a version pins it', false],
        ['Identical environments can still differ in the last digits', true],
        ['Recording versions inside result files helps provenance', true],
      ], 'Compare versions as numbers; compare results with tolerances.'),
    ],
  },
  {
    id: 'sci-u8-8-4',
    title: 'Tests for Numbers',
    intro: 'Sort tests by kind and order the response to a bug.',
    rounds: [
      sort('What kind of test is it?', ['Known solution', 'Convergence', 'Property', 'Regression'], [
        ['RK4 on y′ = −y matches e^{−t}', 0],
        ['Error ratio near 16 when h halves', 1],
        ['Total mass constant in a closed reaction', 2],
        ['Output matches the saved results of version 1.2', 3],
        ['Probabilities sum to 1', 2],
        ['Integral of x³ on [0, 2] equals 4', 0],
      ], 'Four complementary ways to test code whose answer is unknown.'),
      order('Order the response to a bug report.', [
        'Reproduce the bug with the smallest input',
        'Write a test that fails because of it',
        'Fix the code',
        'Run the new test and the whole suite',
        'Commit the fix and the test together',
      ], 'The test makes sure the bug never returns.'),
      pick('Which comparisons are sound?', [
        ['np.testing.assert_allclose(x, expected, rtol=1e-8)', true],
        ['assert 0.1 + 0.2 == 0.3', false],
        ['np.isclose(value, 0, atol=1e-12) near zero', true],
        ['A seeded stochastic test with a 4-SE tolerance', true],
      ], 'Tolerances, with atol near zero.'),
    ],
  },
];
