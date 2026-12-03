import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { sqrt, exp } = Math;

/** Standard error of an accuracy p measured on n test examples. */
export const accSE = (n: number, p = 0.9) => sqrt((p * (1 - p)) / n);
/** Expected squared error of predicting the constant c for the sample [1, 2, 2, 3, 20]. */
const SAMPLE = [1, 2, 2, 3, 20];
export const sqLoss = (c: number) => SAMPLE.reduce((s, y) => s + (y - c) ** 2, 0) / SAMPLE.length;
export const absLoss = (c: number) => SAMPLE.reduce((s, y) => s + Math.abs(y - c), 0) / SAMPLE.length;
/** Test error of a model with complexity k: bias² falls as 1/k², variance rises as k/20, noise 0.1. */
export const uCurve = (k: number) => 1 / k ** 2 + k / 20 + 0.1;
/** Gradient descent on J(w) = 3w²: factor per step is |1 − 6η|; returns |w| after 20 steps from 1. */
export const gdAfter20 = (eta: number) => Math.abs(1 - 6 * eta) ** 20;
/** Ridge slope for X = [1, 2, 3], y = 2x: 28 / (14 + α). */
export const ridgeSlope = (a: number) => 28 / (14 + a);
/** Logistic probability for intercept −2 and weight 0.5. */
export const logistic = (x: number) => 1 / (1 + exp(-(0.5 * x - 2)));
/** Fraction of each axis a cube must span to hold 10% of uniform data in d dimensions. */
export const edgeFrac = (d: number) => 0.1 ** (1 / d);
/** Entropy (bits) of a node with fraction p of positives. */
export const entropy = (p: number) => (p <= 0 || p >= 1 ? 0 : -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p)));
/** Posterior probability of disease given a positive test with sensitivity 0.9 and specificity 0.95. */
export const posterior = (prev: number) => (0.9 * prev) / (0.9 * prev + 0.05 * (1 - prev));
/** AUC of two unit-variance normal score distributions whose means differ by d. */
export function aucNormal(d: number): number {
  // Φ(d/√2) by the Abramowitz–Stegun erf approximation (error < 1.5e-7).
  const x = d / 2;
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * exp(-x * x);
  return 0.5 * (1 + Math.sign(x) * y);
}
/** Cost-minimising threshold when a false negative costs c times a false positive. */
export const costThreshold = (c: number) => 1 / (1 + c);

/** Machine Learning benches, units 1–5. */
export const ML_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ml-u1-1-1',
    title: 'Which Kind of Learning?',
    intro: 'Sort tasks into kinds of learning and match the scikit-learn interface to its uses.',
    rounds: [
      sort('Which kind of task is each?', ['Regression', 'Classification', 'Clustering'], [
        ['Predicting tomorrow’s maximum temperature', 0],
        ['Estimating a house’s sale price', 0],
        ['Deciding whether an email is spam', 1],
        ['Identifying the species of an iris from its petals', 1],
        ['Grouping customers with no predefined segments', 2],
        ['Finding groups of genes with similar expression', 2],
      ], 'Number, category, or unlabelled groups.'),
      match('Match each scikit-learn call with what it does.', [
        ['model.fit(X, y)', 'Learns parameters from training data'],
        ['model.predict(X_new)', 'Returns predictions for new inputs'],
        ['scaler.transform(X)', 'Applies a fitted preprocessing step'],
        ['model.score(X, y)', 'Returns a default metric on given data'],
      ], 'One interface for every estimator.'),
      pick('Which statements are true?', [
        ['Clusters found by k-means need not match real classes', true],
        ['Perfect training accuracy guarantees good test accuracy', false],
        ['The data matrix X has one row per example', true],
        ['Unsupervised learning needs labelled targets', false],
      ], 'Generalisation is the goal; clusters are not labels.'),
    ],
  },
  {
    id: 'ml-u1-1-2',
    title: 'How Big a Test Set?',
    intro: 'Size a test set for a target precision, and order an honest evaluation.',
    rounds: [
      dial({
        prompt: r`A model’s accuracy is about 0.9. Its standard error is $\sqrt{0.9\times0.1/n}$. Set the test-set size n so that the standard error is **0.01**.`,
        label: 'n', unit: 'examples', range: [100, 3000], step: 50, start: 300,
        value: (n) => accSE(n), target: 0.01, tol: 0.0004,
        readout: (n) => `SE = ${fmt(accSE(n), 4)}`,
        reveal: (n) => `You chose ${n}. 0.9 × 0.1 / 0.01² = 900 examples.`,
        plot: { x: [100, 3000], y: [0, 0.03], xLabel: 'test examples n', yLabel: 'standard error', series: () => [curve((n) => accSE(n), 100, 3000)], dots: (n) => [[n, accSE(n)]], guides: [0.01] },
        why: 'Halving the standard error needs four times the test data.',
      }),
      order('Order an honest model-building process.', [
        'Split off a test set and put it aside',
        'Explore and preprocess using the training data only',
        'Compare models and hyperparameters on validation data',
        'Refit the chosen model on training plus validation data',
        'Report its score on the test set, once',
      ], 'The test set is touched only at the end.'),
      sort('Which split suits each dataset?', ['Random (stratified)', 'By group', 'By time'], [
        ['Independent survey responses with a rare class', 0],
        ['Ten scans from each of 80 patients', 1],
        ['Sales from 2015–2024, predicting 2025', 2],
        ['Recordings from 12 schools, generalising to new schools', 1],
        ['Daily air pollution, forecasting next week', 2],
        ['One photo per bird species sample, many species', 0],
      ], 'Split by the unit you will generalise to.'),
    ],
  },
  {
    id: 'ml-u1-1-3',
    title: 'Mean or Median?',
    intro: 'Find the constant that minimises each loss on data with an outlier.',
    rounds: [
      dial({
        prompt: r`Data: 1, 2, 2, 3, 20. Choose the constant prediction c that minimises the **mean squared error**.`,
        label: 'c', unit: '', range: [0, 20], step: 0.1, start: 2,
        value: sqLoss, target: sqLoss(5.6), tol: 0.4,
        readout: (c) => `MSE = ${fmt(sqLoss(c), 2)}`,
        reveal: (c) => `You chose ${fmt(c, 1)}. Squared error is minimised by the mean, 5.6, pulled up by the outlier.`,
        plot: { x: [0, 20], y: [0, 120], xLabel: 'prediction c', yLabel: 'mean squared error', series: () => [curve(sqLoss, 0, 20)], dots: (c) => [[c, sqLoss(c)]] },
        why: 'The mean minimises squared error, and one outlier drags it.',
      }),
      dial({
        prompt: r`Same data. Now choose c to minimise the **mean absolute error**.`,
        label: 'c', unit: '', range: [0, 20], step: 0.1, start: 5.6,
        value: absLoss, target: absLoss(2), tol: 0.08,
        readout: (c) => `MAE = ${fmt(absLoss(c), 2)}`,
        reveal: (c) => `You chose ${fmt(c, 1)}. Absolute error is minimised by the median, 2; the outlier barely matters.`,
        plot: { x: [0, 20], y: [0, 12], xLabel: 'prediction c', yLabel: 'mean absolute error', series: () => [curve(absLoss, 0, 20)], dots: (c) => [[c, absLoss(c)]] },
        why: 'The median is robust to outliers.',
      }),
      match('Match each loss with its use.', [
        ['Squared error', 'Least-squares regression'],
        ['Absolute error', 'Regression robust to outliers'],
        ['Cross-entropy', 'Training probabilistic classifiers'],
        ['Hinge loss', 'Support vector machines'],
      ], 'The loss defines the goal.'),
    ],
  },
  {
    id: 'ml-u1-1-4',
    title: 'The Bottom of the U',
    intro: 'Find the complexity that minimises test error, and diagnose models.',
    rounds: [
      dial({
        prompt: r`Test error = bias² + variance + noise = $1/k^2+k/20+0.1$ for complexity k. Choose k to **minimise** it.`,
        label: 'k', unit: '', range: [1, 10], step: 0.1, start: 1,
        value: uCurve, target: uCurve(40 ** (1 / 3)), tol: 0.004,
        readout: (k) => `test error ${fmt(uCurve(k), 3)}`,
        reveal: (k) => `You chose ${fmt(k, 1)}. Setting the derivative −2/k³ + 1/20 to zero gives k = 40^{1/3} ≈ 3.42.`,
        plot: { x: [1, 10], y: [0, 1.2], xLabel: 'complexity k', yLabel: 'test error', series: () => [curve(uCurve, 1, 10), curve((k) => 1 / k ** 2, 1, 10), curve((k) => k / 20, 1, 10)], dots: (k) => [[k, uCurve(k)]], guides: [0.1] },
        why: 'Too simple: bias dominates. Too complex: variance does.',
      }),
      sort('Underfitting or overfitting?', ['Underfitting (high bias)', 'Overfitting (high variance)'], [
        ['Training error 0.30, validation 0.31, others reach 0.05', 0],
        ['Training error 0.01, validation 0.25', 1],
        ['A straight line fitted to a clearly curved relation', 0],
        ['A degree-15 polynomial through 16 points', 1],
        ['More data shrinks the gap between the errors', 1],
        ['Adding features lowers both errors', 0],
      ], 'Bias: both errors high. Variance: a large gap.'),
      pick('Which actions reduce variance?', [
        ['Collecting more training data', true],
        ['Adding regularisation', true],
        ['Averaging many models', true],
        ['Using a more flexible model', false],
      ], 'Constrain, average, or add data.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ml-u2-2-1',
    title: 'First Look at a Dataset',
    intro: 'Spot data problems before modelling.',
    rounds: [
      sort('Problem or fine?', ['Problem to fix', 'Fine'], [
        ['Ages of 999 in a patient table', 0],
        ['The same patient appearing in 40 rows', 0],
        ['A feature recorded after the outcome', 0],
        ['Features on different scales, for a tree model', 1],
        ['Class proportions 60/40', 1],
        ['Duplicate rows on both sides of a split', 0],
      ], 'Sentinels, groups, leakage and duplicates.'),
      match('Match each check with what it reveals.', [
        ['value_counts() of the target', 'Class imbalance and the baseline'],
        ['describe() of each feature', 'Impossible ranges and units'],
        ['duplicated().sum()', 'Repeated rows'],
        ['A correlation matrix', 'Near-duplicate features'],
      ], 'Each summary answers one question.'),
      dial({
        prompt: r`A dataset has 1,000 rows. How many must be positive for the majority-class baseline accuracy to be **0.85** (positives are the minority)?`,
        label: 'positives', unit: 'rows', range: [0, 500], step: 10, start: 400,
        value: (k) => 1 - k / 1000, target: 0.85, tol: 0.004,
        readout: (k) => `baseline accuracy ${fmt(1 - k / 1000, 3)}`,
        reveal: (k) => `You chose ${k}. With 150 positives, always predicting negative is right 850 times.`,
        why: 'Every score must be read against the baseline.',
      }),
    ],
  },
  {
    id: 'ml-u2-2-2',
    title: 'Build the Pipeline',
    intro: 'Order a leak-free pipeline and choose encodings.',
    rounds: [
      order('Order the steps of a leak-free evaluation.', [
        'Split the data into training and test sets',
        'Define a pipeline: imputer, scaler, encoder, model',
        'Cross-validate the pipeline on the training set',
        'Fit the pipeline on the whole training set',
        'Score it once on the test set',
      ], 'Preprocessing is fitted inside each fold.'),
      sort('Which encoding fits each column?', ['One-hot', 'Ordinal', 'Leave numerical'], [
        ['Country of residence', 0],
        ['T-shirt size: S, M, L, XL', 1],
        ['Blood type', 0],
        ['Education level: primary, secondary, tertiary', 1],
        ['Body temperature', 2],
        ['Number of children', 2],
      ], 'Nominal categories → one-hot; ordered → ordinal.'),
      pick('Which of these leak test information into training?', [
        ['Scaling with means computed on all the data before splitting', true],
        ['Selecting features by their correlation with y on all the data', true],
        ['Fitting a StandardScaler inside a cross-validated pipeline', false],
        ['Using handle_unknown="ignore" in OneHotEncoder', false],
      ], 'Anything learned must be learned from training data only.'),
    ],
  },
  {
    id: 'ml-u2-2-3',
    title: 'Craft a Feature',
    intro: 'Match raw data to useful features and count polynomial terms.',
    rounds: [
      match('Match each raw variable with a good engineered feature.', [
        ['Hour of day', 'sin and cos of 2π·hour/24'],
        ['Income, highly skewed', 'log(income)'],
        ['Weight and height', 'Body-mass index'],
        ['Price and floor area', 'Price per square metre'],
      ], 'Expose the structure the model needs.'),
      dial({
        prompt: r`Degree-2 polynomial features (no bias) of d inputs number $d+d+\binom d2$. Set d so that there are **65** features.`,
        label: 'd', unit: 'inputs', range: [1, 20], step: 1, start: 5,
        value: (d) => 2 * d + (d * (d - 1)) / 2, target: 65, tol: 1,
        readout: (d) => `${2 * d + (d * (d - 1)) / 2} features`,
        reveal: (d) => `You chose ${d}. With 10 inputs: 10 + 10 + 45 = 65.`,
        why: 'Interaction terms grow quadratically: features multiply quickly.',
      }),
      pick('Which statements are true?', [
        ['A linear model can fit y = x² if x² is a feature', true],
        ['Irrelevant features can hurt k-nearest neighbours', true],
        ['23:00 and 01:00 are close in a sine–cosine encoding', true],
        ['Adding features never lowers validation accuracy', false],
      ], 'Features decide what the model can see.'),
    ],
  },
  {
    id: 'ml-u2-2-4',
    title: 'Missing and Mismatched',
    intro: 'Classify missingness and decide which models need scaling.',
    rounds: [
      sort('Which missingness mechanism?', ['MCAR', 'MAR', 'MNAR'], [
        ['A lab robot randomly fails on 2% of samples', 0],
        ['Older patients skip an optional test more often (age recorded)', 1],
        ['People with high incomes leave income blank', 2],
        ['A sensor drops readings at random moments', 0],
        ['Depressed patients miss follow-up questionnaires about mood', 2],
        ['Women answer an optional question less often (sex recorded)', 1],
      ], 'Random, explained by observed data, or by the missing value itself.'),
      sort('Does the model need feature scaling?', ['Needs scaling', 'Does not'], [
        ['k-nearest neighbours', 0],
        ['Ridge regression', 0],
        ['SVM with an RBF kernel', 0],
        ['Decision tree', 1],
        ['Random forest', 1],
        ['Neural network trained by gradient descent', 0],
      ], 'Distances, penalties and gradients care about scale; splits do not.'),
      dial({
        prompt: r`Min–max scaling maps the training range [10, 50] to [0, 1]. Which raw value maps to **0.25**?`,
        label: 'x', unit: '', range: [0, 60], step: 1, start: 30,
        value: (x) => (x - 10) / 40, target: 0.25, tol: 0.01,
        readout: (x) => `scaled ${fmt((x - 10) / 40, 3)}`,
        reveal: (x) => `You chose ${x}. (20 − 10)/40 = 0.25.`,
        why: 'Scaled values use the training minimum and range, also for test data.',
      }),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ml-u3-3-1',
    title: 'Fit the Line',
    intro: 'Read coefficients and residual plots.',
    rounds: [
      dial({
        prompt: r`Data (0, 1), (1, 3), (2, 5), (3, 7). Set the slope w of $\hat y=1+wx$ to minimise the residual sum of squares.`,
        label: 'w', unit: '', range: [0, 4], step: 0.05, start: 1,
        value: (w) => [0, 1, 2, 3].reduce((s, x, i) => s + ([1, 3, 5, 7][i] - 1 - w * x) ** 2, 0), target: 0, tol: 0.05,
        readout: (w) => `RSS = ${fmt([0, 1, 2, 3].reduce((s, x, i) => s + ([1, 3, 5, 7][i] - 1 - w * x) ** 2, 0), 3)}`,
        reveal: (w) => `You chose ${fmt(w, 2)}. The points lie exactly on y = 1 + 2x.`,
        why: 'Least squares picks the line with the smallest sum of squared residuals.',
      }),
      match('Match each residual pattern with its meaning.', [
        ['A curved band', 'A missing nonlinear term'],
        ['A funnel widening with ŷ', 'Noise that grows with the mean'],
        ['Structureless scatter', 'The model fits the systematic part'],
        ['One point far from the rest', 'An outlier to investigate'],
      ], 'Residuals show what the model missed.'),
      pick('Which statements about coefficients are true?', [
        ['They depend on the units of their features', true],
        ['They describe associations with other features held fixed', true],
        ['They are causal effects in observational data', false],
        ['Collinear features make them unstable', true],
      ], 'Interpret with care.'),
    ],
  },
  {
    id: 'ml-u3-3-2',
    title: 'Step Size',
    intro: 'Find a learning rate that converges fast without diverging.',
    rounds: [
      dial({
        prompt: r`Gradient descent on $J(w)=3w^2$ from $w=1$: each step multiplies w by $1-6\eta$. Set η so that after 20 steps **|w| < 10⁻⁶** with the fastest convergence.`,
        label: 'η', unit: '', range: [0.01, 0.4], step: 0.005, start: 0.05,
        value: gdAfter20, target: 0, tol: 1e-6,
        readout: (e) => `|w| after 20 steps = ${gdAfter20(e).toExponential(2)}`,
        reveal: (e) => `You chose ${fmt(e, 3)}. η = 1/6 ≈ 0.167 reaches the minimum in one step; above 1/3 the iterates diverge.`,
        plot: { x: [0.01, 0.4], y: [0, 1.2], xLabel: 'learning rate η', yLabel: '|w| after 20 steps', series: () => [curve((e) => Math.min(gdAfter20(e), 1.2), 0.01, 0.4, 300)], dots: (e) => [[e, Math.min(gdAfter20(e), 1.2)]] },
        why: 'The best step is 1/curvature; twice that is the edge of stability.',
      }),
      match('Match each loss-curve symptom with its cause.', [
        ['Loss explodes to NaN', 'Learning rate too large'],
        ['Loss falls very slowly but steadily', 'Learning rate too small or poor scaling'],
        ['Loss zig-zags across a narrow valley', 'Badly conditioned features'],
        ['Loss is noisy but trends down', 'Stochastic mini-batch gradients'],
      ], 'Read the curve.'),
      order('Order one step of mini-batch SGD.', [
        'Draw a random mini-batch of examples',
        'Compute predictions for the batch',
        'Compute the gradient of the batch loss',
        'Move the weights against the gradient, scaled by η',
      ], 'Sample, predict, differentiate, step.'),
    ],
  },
  {
    id: 'ml-u3-3-3',
    title: 'Shrink the Slope',
    intro: 'See how the ridge penalty pulls a coefficient towards zero.',
    rounds: [
      dial({
        prompt: r`For x = 1, 2, 3 and y = 2x, ridge gives the slope $28/(14+\alpha)$. Set α so that the slope is **1.4**.`,
        label: 'α', unit: '', range: [0, 30], step: 0.5, start: 0,
        value: ridgeSlope, target: 1.4, tol: 0.02,
        readout: (a) => `slope ${fmt(ridgeSlope(a), 3)}`,
        reveal: (a) => `You chose ${fmt(a, 1)}. 28/(14 + 6) = 1.4.`,
        plot: { x: [0, 30], y: [0, 2.2], xLabel: 'penalty α', yLabel: 'ridge slope', series: () => [curve(ridgeSlope, 0, 30)], dots: (a) => [[a, ridgeSlope(a)]], guides: [2] },
        why: 'Ridge shrinks smoothly towards zero but never reaches it.',
      }),
      match('Which fit suits each situation?', [
        ['Many correlated features, prediction is the goal', 'Ridge'],
        ['A short list of important features is wanted', 'Lasso'],
        ['Sparse selection, but keep correlated groups together', 'Elastic net'],
        ['Few features, many examples, unbiased coefficients wanted', 'Ordinary least squares'],
      ], 'L2 shrinks, L1 selects, both combine; with plenty of data and few features no penalty may be needed.'),
      pick('Which statements are true?', [
        ['Features should be standardised before ridge or lasso', true],
        ['The intercept is usually not penalised', true],
        ['Larger α always improves validation error', false],
        ['The lasso can set coefficients exactly to zero', true],
      ], 'Choose α by cross-validation.'),
    ],
  },
  {
    id: 'ml-u3-3-4',
    title: 'Pick the Degree',
    intro: 'Choose a polynomial degree from a validation curve.',
    rounds: [
      dial({
        prompt: r`Validation errors for degrees 1–12 follow $0.4/d+0.004d^2$. Choose the degree with the **lowest** validation error.`,
        label: 'degree', unit: '', range: [1, 12], step: 1, start: 1,
        value: (d) => 0.4 / d + 0.004 * d * d, target: 0.4 / 4 + 0.004 * 16, tol: 0.004,
        readout: (d) => `validation error ${fmt(0.4 / d + 0.004 * d * d, 3)}`,
        reveal: (d) => `You chose ${d}. The minimum is at degree 4 (error 0.164); degree 3 is close behind (0.169) and degree 5 already worse (0.180).`,
        plot: { x: [1, 12], y: [0, 0.8], xLabel: 'degree', yLabel: 'validation error', series: () => [curve((d) => 0.4 / d + 0.004 * d * d, 1, 12)], dots: (d) => [[d, 0.4 / d + 0.004 * d * d]] },
        why: 'Choose complexity on validation error, never on training error.',
      }),
      sort('Which cure fits?', ['Reduce complexity or regularise', 'Add flexibility'], [
        ['Degree 15 fits 20 points perfectly but fails on new ones', 0],
        ['A straight line misses an obvious curve', 1],
        ['Validation error rises with degree beyond 4', 0],
        ['Both errors are high and equal', 1],
      ], 'Read the gap.'),
      pick('Which statements about polynomial fits are true?', [
        ['They can be wildly wrong just outside the training range', true],
        ['They are linear in their weights', true],
        ['Splines avoid much of the oscillation of high-degree polynomials', true],
        ['Training error rises with degree', false],
      ], 'Flexible inside, dangerous outside.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ml-u4-4-1',
    title: 'Squash the Score',
    intro: 'Find where a logistic model reaches a given probability.',
    rounds: [
      dial({
        prompt: r`A logistic model has $p=\sigma(0.5x-2)$. Set x so that the predicted probability is **0.8**.`,
        label: 'x', unit: '', range: [0, 12], step: 0.05, start: 2,
        value: logistic, target: 0.8, tol: 0.01,
        readout: (x) => `p = ${fmt(logistic(x), 3)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. log-odds ln 4 ≈ 1.386 = 0.5x − 2 gives x ≈ 6.77.`,
        plot: { x: [0, 12], y: [0, 1], xLabel: 'x', yLabel: 'p(y = 1)', series: () => [curve(logistic, 0, 12)], dots: (x) => [[x, logistic(x)]], guides: [0.5, 0.8] },
        why: 'Invert through the log-odds, which are linear in x.',
      }),
      match('Match each term with its meaning.', [
        ['Log-odds', 'ln(p / (1 − p)), linear in the features'],
        ['Odds ratio e^w', 'Factor by which the odds change per unit'],
        ['Softmax', 'Probabilities over several classes'],
        ['C in scikit-learn', 'Inverse of the regularisation strength'],
      ], 'Logistic regression in four words.'),
      pick('Which statements are true?', [
        ['The decision boundary is a hyperplane', true],
        ['A coefficient of 0.7 raises the probability by 0.7', false],
        ['On separable data, unpenalised weights grow without limit', true],
        ['The threshold 0.5 can be changed to reflect costs', true],
      ], 'Linear boundary, probabilistic output.'),
    ],
  },
  {
    id: 'ml-u4-4-2',
    title: 'How Local Is Local?',
    intro: 'Feel the curse of dimensionality and choose k.',
    rounds: [
      dial({
        prompt: r`To capture 10% of uniform data in a cube, each side must span $0.1^{1/d}$ of its axis. Set the dimension d at which that fraction first reaches **0.9**.`,
        label: 'd', unit: 'dimensions', range: [1, 40], step: 1, start: 2,
        value: edgeFrac, target: edgeFrac(22), tol: 0.002,
        readout: (d) => `side = ${fmt(edgeFrac(d), 3)} of the axis`,
        reveal: (d) => `You chose ${d}. 0.1^{1/22} ≈ 0.901: in 22 dimensions a “neighbourhood” holding 10% of the data spans 90% of every axis.`,
        plot: { x: [1, 40], y: [0, 1], xLabel: 'dimension d', yLabel: 'fraction of each axis', series: () => [curve(edgeFrac, 1, 40)], dots: (d) => [[d, edgeFrac(d)]], guides: [0.9] },
        why: 'In high dimensions nearest neighbours are not near.',
      }),
      sort('Small k or large k?', ['Small k (e.g. 1)', 'Large k (e.g. 50)'], [
        ['Jagged decision boundary', 0],
        ['High variance', 0],
        ['High bias', 1],
        ['Smooth boundary', 1],
        ['Training accuracy near 100%', 0],
        ['Predictions close to the majority class', 1],
      ], 'k trades variance for bias.'),
      pick('Which help k-NN work well?', [
        ['Standardising the features', true],
        ['Removing irrelevant features', true],
        ['Choosing k by cross-validation', true],
        ['Adding hundreds of random features', false],
      ], 'Distances must mean similarity.'),
    ],
  },
  {
    id: 'ml-u4-4-3',
    title: 'Purest Split',
    intro: 'Find the node mixture of maximum entropy and grow a tree step by step.',
    rounds: [
      dial({
        prompt: r`Set the fraction p of positives in a node so that its entropy is **0.5 bits** (with p < 0.5).`,
        label: 'p', unit: '', range: [0, 0.5], step: 0.005, start: 0.3,
        value: entropy, target: 0.5, tol: 0.01,
        readout: (p) => `entropy ${fmt(entropy(p), 3)} bits`,
        reveal: (p) => `You chose ${fmt(p, 3)}. H(p) = 0.5 at p ≈ 0.11: a node with 11% positives is already fairly pure.`,
        plot: { x: [0, 1], y: [0, 1.05], xLabel: 'fraction positive p', yLabel: 'entropy (bits)', series: () => [curve(entropy, 0.0001, 0.9999)], dots: (p) => [[p, entropy(p)]], guides: [0.5] },
        why: 'Entropy is 1 bit at 50/50 and 0 for a pure node.',
      }),
      order('Order the steps of growing a classification tree.', [
        'Start with all training examples at the root',
        'For every feature and threshold, compute the impurity decrease',
        'Split on the best feature and threshold',
        'Repeat in each child until a stopping rule holds',
        'Prune back branches that do not help validation error',
      ], 'Greedy splitting, then pruning.'),
      pick('Which statements about trees are true?', [
        ['They need no feature scaling', true],
        ['Small changes in data can change the whole tree', true],
        ['They draw diagonal boundaries with one split', false],
        ['A fully grown tree fits its training data perfectly', true],
      ], 'Interpretable, unstable, axis-aligned.'),
    ],
  },
  {
    id: 'ml-u4-4-4',
    title: 'Bayes at the Clinic',
    intro: 'See how prevalence changes the meaning of a positive test.',
    rounds: [
      dial({
        prompt: r`A test has sensitivity 0.9 and specificity 0.95. Set the prevalence so that a positive result means a **50%** chance of disease.`,
        label: 'prevalence', unit: '', range: [0.001, 0.2], step: 0.001, start: 0.01,
        value: posterior, target: 0.5, tol: 0.01,
        readout: (p) => `p(disease | +) = ${fmt(posterior(p), 3)}`,
        reveal: (p) => `You chose ${fmt(p, 3)}. 0.9π = 0.05(1 − π) gives π = 0.05/0.95 ≈ 0.053.`,
        plot: { x: [0.001, 0.2], y: [0, 1], xLabel: 'prevalence', yLabel: 'posterior probability', series: () => [curve(posterior, 0.001, 0.2)], dots: (p) => [[p, posterior(p)]], guides: [0.5] },
        why: 'The prior matters as much as the test.',
      }),
      match('Match each naive Bayes variant with its data.', [
        ['Gaussian NB', 'Continuous measurements'],
        ['Multinomial NB', 'Word counts'],
        ['Bernoulli NB', 'Word present or absent'],
        ['Laplace smoothing', 'Avoiding zero probabilities for unseen words'],
      ], 'Choose the likelihood to fit the features.'),
      pick('Which statements are true?', [
        ['Naive Bayes assumes features independent given the class', true],
        ['Its probabilities are often overconfident', true],
        ['It needs a lot of data to train', false],
        ['Computing in log space avoids underflow', true],
      ], 'Fast, data-efficient, overconfident.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ml-u5-5-1',
    title: 'Fold It',
    intro: 'Match cross-validation schemes to data and count the cost of a grid search.',
    rounds: [
      match('Match each scheme with its data.', [
        ['StratifiedKFold', 'Independent examples with a rare class'],
        ['GroupKFold', 'Several samples per patient'],
        ['TimeSeriesSplit', 'Daily measurements, forecasting ahead'],
        ['Nested cross-validation', 'Estimating a tuned procedure honestly'],
      ], 'The scheme follows the structure of the data.'),
      dial({
        prompt: r`A grid search with 5-fold cross-validation tries 4 values of C and n values of γ. Set n so that it fits **120** models.`,
        label: 'n', unit: 'values of γ', range: [1, 12], step: 1, start: 2,
        value: (n) => 5 * 4 * n, target: 120, tol: 1,
        readout: (n) => `${5 * 4 * n} fits`,
        reveal: (n) => `You chose ${n}. 5 folds × 4 × 6 = 120.`,
        why: 'Grid search cost multiplies: folds × every combination.',
      }),
      pick('Which statements are true?', [
        ['The best score in a large grid search is optimistically biased', true],
        ['Each example is validated exactly once in k-fold CV', true],
        ['Fold scores are independent, so SE = std/√k exactly', false],
        ['Cross-validation guarantees performance at another hospital', false],
      ], 'Selection bias and dependence.'),
    ],
  },
  {
    id: 'ml-u5-5-2',
    title: 'Set the Threshold',
    intro: 'Choose a threshold from costs, and read a confusion matrix.',
    rounds: [
      dial({
        prompt: r`A false negative costs c times as much as a false positive. Set c so that the cost-minimising threshold is **0.1**.`,
        label: 'c', unit: '× false-positive cost', range: [1, 20], step: 0.5, start: 1,
        value: costThreshold, target: 0.1, tol: 0.004,
        readout: (c) => `threshold ${fmt(costThreshold(c), 3)}`,
        reveal: (c) => `You chose ${fmt(c, 1)}. 1/(1 + 9) = 0.1: when misses cost nine times as much, flag anything above 10%.`,
        plot: { x: [1, 20], y: [0, 0.5], xLabel: 'cost ratio c', yLabel: 'threshold', series: () => [curve(costThreshold, 1, 20)], dots: (c) => [[c, costThreshold(c)]], guides: [0.1] },
        why: 'Costs, not 0.5, set the threshold.',
      }),
      match('TP = 40, FN = 10, FP = 20, TN = 130. Match each metric with its value.', [
        ['Recall', '0.80'],
        ['Precision', '0.67'],
        ['Specificity', '0.87'],
        ['Accuracy', '0.85'],
      ], '40/50, 40/60, 130/150, 170/200.'),
      pick('Which statements are true?', [
        ['Lowering the threshold raises recall', true],
        ['Precision depends on the base rate', true],
        ['On rare positives, accuracy can be high with zero recall', true],
        ['F1 weighs false positives and false negatives by their costs', false],
      ], 'Know which errors matter.'),
    ],
  },
  {
    id: 'ml-u5-5-3',
    title: 'Separate the Curves',
    intro: 'Find the separation that gives a target AUC.',
    rounds: [
      dial({
        prompt: r`Scores of positives and negatives are normal with unit variance and means d apart, so AUC $=\Phi(d/\sqrt2)$. Set d to reach **AUC = 0.9**.`,
        label: 'd', unit: 'SD', range: [0, 4], step: 0.01, start: 0.5,
        value: aucNormal, target: 0.9, tol: 0.004,
        readout: (d) => `AUC ${fmt(aucNormal(d), 3)}`,
        reveal: (d) => `You chose ${fmt(d, 2)}. Φ⁻¹(0.9) = 1.2816, so d = 1.2816 × √2 ≈ 1.81.`,
        plot: { x: [0, 4], y: [0.5, 1], xLabel: 'separation d', yLabel: 'AUC', series: () => [curve(aucNormal, 0, 4)], dots: (d) => [[d, aucNormal(d)]], guides: [0.9] },
        why: 'AUC measures how far apart the score distributions are, in ranking terms.',
      }),
      pick('Which leave the ROC curve unchanged?', [
        ['Taking the logarithm of every score', true],
        ['Multiplying every score by 10', true],
        ['Adding random noise to the scores', false],
        ['Reversing the order of the scores', false],
      ], 'Only the ranking matters.'),
      match('Match each statement with its curve.', [
        ['The diagonal', 'A random classifier'],
        ['Passes through the top-left corner', 'A perfect classifier'],
        ['Precision against recall', 'Most informative for rare positives'],
        ['Area = probability a positive outranks a negative', 'ROC AUC'],
      ], 'Two curves, two questions.'),
    ],
  },
  {
    id: 'ml-u5-5-4',
    title: 'Fair Comparison',
    intro: 'Decide when a difference between models is real.',
    rounds: [
      dial({
        prompt: r`Two classifiers disagree on 60 test cases. Set the **smallest** number of those that B must win for McNemar’s $\chi^2=(b-c)^2/(b+c)$ to pass **3.84** (p < 0.05).`,
        label: 'B’s wins', unit: 'of 60', range: [30, 60], step: 1, start: 30,
        value: (b) => (b - (60 - b)) ** 2 / 60, target: 256 / 60, tol: 0.3,
        readout: (b) => `χ² = ${fmt((b - (60 - b)) ** 2 / 60, 2)}`,
        reveal: (b) => `You chose ${b}. (2b − 60)²/60 ≥ 3.84 needs 2b − 60 ≥ 15.2, so b ≥ 38: 38 of 60.`,
        why: 'Only disagreements carry evidence.',
      }),
      order('Order a careful model comparison.', [
        'Fix the metric and the main comparison in advance',
        'Fit baselines (dummy and linear) and the candidates',
        'Score all models on the same folds',
        'Analyse the paired differences with an appropriate test',
        'Confirm the winner on held-out data',
      ], 'Plan, baseline, pair, test, confirm.'),
      pick('Which statements are true?', [
        ['Comparing 20 models makes a chance winner likely', true],
        ['A naive t-test on CV folds is overconfident', true],
        ['A statistically significant gain is always worth deploying', false],
        ['Simple baselines are often competitive on tabular data', true],
      ], 'Significance, size and cost.'),
    ],
  },
];

