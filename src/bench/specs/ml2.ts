import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { sqrt, exp, log } = Math;

/** RBF kernel value at distance d with parameter γ. */
export const rbfAt = (gamma: number, d = 2) => exp(-gamma * d * d);
/** GP posterior standard deviation at distance d from one noise-free point (RBF, unit variance, length scale 1). */
export const gpSD = (d: number) => sqrt(1 - exp(-d * d));
/** Variance of an average of B trees with variance 1 and correlation ρ = 0.2. */
export const forestVar = (B: number, rho = 0.2) => rho + (1 - rho) / B;
/** Fraction of the gap closed after m boosting rounds with learning rate ν on a perfectly fitted residual. */
export const boostClosed = (nu: number, m = 10) => 1 - (1 - nu) ** m;
/** Responsibility of N(4, 1) against N(0, 1), equal weights, at x. */
export const resp = (x: number) => 1 / (1 + exp(-(4 * x - 8)));
/** Fraction of variance on the first component for two standardised features with correlation ρ. */
export const pc1Share = (rho: number) => (1 + rho) / 2;
/** Novikoff’s mistake bound for radius R = 1 and margin γ. */
export const novikoff = (gamma: number) => 1 / gamma ** 2;
/** Standard deviation of activations after 20 ReLU layers of width 256, weight SD s (mean-field estimate). */
export const reluDepthGain = (s: number) => (256 * s * s / 2) ** 10;
/** Laplace mechanism: mean absolute error = 1/ε for a count. */
export const laplaceErr = (eps: number) => 1 / eps;

/** Machine Learning benches, units 6–10. */
export const ML_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ml-u6-6-1',
    title: 'Widest Street',
    intro: 'Find the margin of a weight vector and sort points by their role.',
    rounds: [
      dial({
        prompt: r`A linear SVM has $w=(w_1,\ 4)$. Set $w_1$ so that the margin $2/\lVert w\rVert$ is **0.4**.`,
        label: 'w₁', unit: '', range: [0, 6], step: 0.1, start: 1,
        value: (a) => 2 / Math.hypot(a, 4), target: 0.4, tol: 0.004,
        readout: (a) => `margin ${fmt(2 / Math.hypot(a, 4), 3)}`,
        reveal: (a) => `You chose ${fmt(a, 1)}. ‖w‖ must be 5, so w₁ = 3.`,
        why: 'Smaller weights mean a wider margin.',
      }),
      sort('Score s = w·x + b for a point with label +1. Which role does it play?', ['Beyond the margin (no loss)', 'Support vector (on or inside the margin)'], [
        ['s = 2.5', 0],
        ['s = 1.0', 1],
        ['s = 0.3', 1],
        ['s = −0.8', 1],
        ['s = 4.0', 0],
        ['s = 1.7', 0],
      ], 'Hinge loss max(0, 1 − y·s) is zero only when y·s > 1; points with y·s ≤ 1 are support vectors.'),
      pick('Which statements are true?', [
        ['Large C means fewer margin violations and risk of overfitting', true],
        ['Points far beyond the margin do not affect the solution', true],
        ['SVM scores are calibrated probabilities', false],
        ['Features should be scaled before fitting an SVM', true],
      ], 'Margins, support vectors and C.'),
    ],
  },
  {
    id: 'ml-u6-6-2',
    title: 'Reach of a Kernel',
    intro: 'Tune how far an RBF kernel reaches, and recognise valid kernels.',
    rounds: [
      dial({
        prompt: r`The RBF kernel $e^{-\gamma d^2}$ between two points at distance d = 2. Set γ so that their similarity is **0.5**.`,
        label: 'γ', unit: '', range: [0.01, 1], step: 0.001, start: 0.5,
        value: (g) => rbfAt(g), target: 0.5, tol: 0.01,
        readout: (g) => `k = ${fmt(rbfAt(g), 3)}`,
        reveal: (g) => `You chose ${fmt(g, 3)}. e^{−4γ} = 0.5 gives γ = ln 2 / 4 ≈ 0.173.`,
        plot: { x: [0.01, 1], y: [0, 1], xLabel: 'γ', yLabel: 'similarity at distance 2', series: () => [curve((g) => rbfAt(g), 0.01, 1)], dots: (g) => [[g, rbfAt(g)]], guides: [0.5] },
        why: 'Large γ: only very close points count as similar.',
      }),
      match('Match each kernel with its formula.', [
        ['Linear', 'x·z'],
        ['Polynomial', '(γ x·z + c)^p'],
        ['RBF', 'exp(−γ ‖x − z‖²)'],
        ['Sum of two kernels', 'Also a valid kernel'],
      ], 'Inner products in a feature space.'),
      pick('Which statements are true?', [
        ['A valid kernel matrix is positive semidefinite', true],
        ['The RBF kernel’s feature space is infinite-dimensional', true],
        ['Kernel methods scale easily to a billion examples', false],
        ['Very large γ tends to overfit', true],
      ], 'Powerful, but the n × n matrix limits scale.'),
    ],
  },
  {
    id: 'ml-u6-6-3',
    title: 'How Sure Is the Process?',
    intro: 'Watch a GP’s uncertainty grow with distance from the data.',
    rounds: [
      dial({
        prompt: r`A GP (RBF kernel, length scale 1, unit variance) has one exact observation. At what distance from it does the predictive standard deviation reach **0.9**?`,
        label: 'distance', unit: 'length scales', range: [0, 4], step: 0.01, start: 0.2,
        value: gpSD, target: 0.9, tol: 0.008,
        readout: (d) => `SD ${fmt(gpSD(d), 3)}`,
        reveal: (d) => `You chose ${fmt(d, 2)}. 1 − e^{−d²} = 0.81 gives d = √(ln(1/0.19)) ≈ 1.29.`,
        plot: { x: [0, 4], y: [0, 1.05], xLabel: 'distance from data', yLabel: 'predictive SD', series: () => [curve(gpSD, 0, 4)], dots: (d) => [[d, gpSD(d)]], guides: [0.9, 1] },
        why: 'Within a length scale the data constrain the function; beyond a few, the prior returns.',
      }),
      match('Match each GP part with its role.', [
        ['Kernel', 'Encodes smoothness assumptions'],
        ['Length scale', 'How far apart inputs become unrelated'],
        ['Noise variance', 'Scatter of observations around f'],
        ['Marginal likelihood', 'Criterion for fitting hyperparameters'],
      ], 'Prior, scale, noise, evidence.'),
      order('Order one loop of Bayesian optimisation.', [
        'Fit a GP to the evaluations made so far',
        'Compute an acquisition function from the GP mean and uncertainty',
        'Evaluate the expensive function where the acquisition is highest',
        'Add the result to the data and repeat',
      ], 'Model, choose, measure, update.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'ml-u7-7-1',
    title: 'How Many Trees?',
    intro: 'See where adding trees stops helping, and why decorrelation matters.',
    rounds: [
      dial({
        prompt: r`Trees have variance 1 and correlation 0.2. Set the number of trees B so that the forest’s variance $\rho+(1-\rho)/B$ is within **1%** of its limit 0.2 (variance 0.202).`,
        label: 'B', unit: 'trees', range: [1, 1000], step: 10, start: 11,
        value: (b) => forestVar(b), target: 0.202, tol: 0.0004,
        readout: (b) => `variance ${fmt(forestVar(b), 4)}`,
        reveal: (b) => `You chose ${b}. 0.8/B = 0.002 gives B = 400.`,
        plot: { x: [1, 1000], y: [0, 1], xLabel: 'number of trees', yLabel: 'variance of the average', series: () => [curve((b) => forestVar(b), 1, 1000, 300)], dots: (b) => [[b, forestVar(b)]], guides: [0.2] },
        why: 'The correlation sets the floor; only decorrelation lowers it.',
      }),
      sort('Bagging, random forest, or both?', ['Bagging only', 'Random forest only', 'Both'], [
        ['Trains each tree on a bootstrap sample', 2],
        ['Considers a random subset of features at each split', 1],
        ['Gives a free out-of-bag error estimate', 2],
        ['Can wrap any base model, not just trees', 0],
      ], 'A forest is bagging plus random feature subsets.'),
      pick('Which statements are true?', [
        ['About 37% of rows are out of bag for each tree', true],
        ['Impurity importances favour high-cardinality features', true],
        ['Adding more trees makes a forest overfit badly', false],
        ['Forests need feature scaling', false],
      ], 'Robust defaults, biased importances.'),
    ],
  },
  {
    id: 'ml-u7-7-2',
    title: 'Small Steps',
    intro: 'Choose a learning rate for boosting and order the algorithm.',
    rounds: [
      dial({
        prompt: r`Each boosting round closes a fraction ν of the remaining gap. Set ν so that after **10 rounds** 90% of the gap is closed.`,
        label: 'ν', unit: '', range: [0.01, 1], step: 0.005, start: 0.05,
        value: (v) => boostClosed(v), target: 0.9, tol: 0.006,
        readout: (v) => `closed after 10 rounds: ${fmt(boostClosed(v), 3)}`,
        reveal: (v) => `You chose ${fmt(v, 3)}. 1 − (1 − ν)¹⁰ = 0.9 gives ν = 1 − 0.1^{0.1} ≈ 0.206.`,
        why: 'Smaller ν needs more rounds but usually generalises better.',
      }),
      order('Order one round of gradient boosting (squared loss).', [
        'Compute the residuals of the current model',
        'Fit a shallow tree to the residuals',
        'Scale the tree’s predictions by the learning rate',
        'Add them to the current model',
      ], 'Fit what is left, take a small step.'),
      match('Match each setting with its effect.', [
        ['Smaller learning rate', 'More rounds needed, often better accuracy'],
        ['Deeper trees', 'Captures more interactions, more variance'],
        ['Row subsampling', 'Adds randomness, reduces overfitting'],
        ['Early stopping', 'Picks the number of rounds by validation'],
      ], 'Boosting has interacting knobs.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'ml-u8-8-1',
    title: 'Elbows and Silhouettes',
    intro: 'Run a k-means step and judge the choice of k.',
    rounds: [
      dial({
        prompt: r`Points 1, 2, 3, 10, 11, 12. One centre is fixed at 2. Set the second centre c to **minimise the inertia** (points go to the nearer centre).`,
        label: 'c', unit: '', range: [4, 16], step: 0.1, start: 6,
        value: (c) => [1, 2, 3, 10, 11, 12].reduce((s, x) => s + Math.min((x - 2) ** 2, (x - c) ** 2), 0), target: 4, tol: 0.1,
        readout: (c) => `inertia ${fmt([1, 2, 3, 10, 11, 12].reduce((s, x) => s + Math.min((x - 2) ** 2, (x - c) ** 2), 0), 2)}`,
        reveal: (c) => `You chose ${fmt(c, 1)}. The centre belongs at the mean of 10, 11, 12, which is 11; inertia 2 + 2 = 4.`,
        why: 'The update step moves each centre to its cluster mean.',
      }),
      order('Order Lloyd’s algorithm.', [
        'Choose k starting centres (k-means++)',
        'Assign each point to its nearest centre',
        'Move each centre to the mean of its points',
        'Repeat until the assignments stop changing',
        'Repeat from several starts and keep the lowest inertia',
      ], 'Assign, update, repeat, restart.'),
      pick('Which statements are true?', [
        ['k-means returns k clusters even for structureless data', true],
        ['Inertia always falls as k grows', true],
        ['k-means finds elongated, curved clusters well', false],
        ['A silhouette near 1 means well-separated clusters', true],
      ], 'k-means assumes compact, round clusters.'),
    ],
  },
  {
    id: 'ml-u8-8-2',
    title: 'Cut the Tree',
    intro: 'Cut a dendrogram and match linkages to cluster shapes.',
    rounds: [
      dial({
        prompt: r`Single-linkage merges happen at heights 1, 1, 4 and 9 for five points. Choose a cut height that gives **three** clusters.`,
        label: 'cut height', unit: '', range: [0, 10], step: 0.1, start: 0.5,
        value: (h) => 5 - [1, 1, 4, 9].filter((m) => m <= h).length, target: 3, tol: 0.5,
        readout: (h) => `${5 - [1, 1, 4, 9].filter((m) => m <= h).length} clusters`,
        reveal: (h) => `You chose ${fmt(h, 1)}. Any cut between 1 and 4 gives three clusters; 2.5 is the safest, midway.`,
        why: 'Wide gaps between merge heights mark robust cluster counts.',
      }),
      match('Match each linkage with its tendency.', [
        ['Single', 'Long chains; follows curved bands'],
        ['Complete', 'Compact clusters of similar diameter'],
        ['Average (UPGMA)', 'A compromise; used for phylogenies'],
        ['Ward', 'Minimises within-cluster variance, like k-means'],
      ], 'The linkage defines what a cluster is.'),
      pick('Which statements are true?', [
        ['A dendrogram gives clusterings for every k at once', true],
        ['n points need n − 1 merges', true],
        ['Hierarchical clustering scales easily to millions of points', false],
        ['Big jumps in merge height suggest real clusters', true],
      ], 'Read the heights.'),
    ],
  },
  {
    id: 'ml-u8-8-3',
    title: 'Who Owns This Point?',
    intro: 'Move a point between two Gaussian components and watch its responsibility.',
    rounds: [
      dial({
        prompt: r`Two equally weighted components, N(0, 1) and N(4, 1). Move x so that the second component’s responsibility is **0.9**.`,
        label: 'x', unit: '', range: [0, 4], step: 0.01, start: 1,
        value: resp, target: 0.9, tol: 0.01,
        readout: (x) => `responsibility ${fmt(resp(x), 3)}`,
        reveal: (x) => `You chose ${fmt(x, 2)}. 1/(1 + e^{8 − 4x}) = 0.9 gives x = 2 + ln 9 / 4 ≈ 2.55.`,
        plot: { x: [0, 4], y: [0, 1], xLabel: 'x', yLabel: 'responsibility of N(4, 1)', series: () => [curve(resp, 0, 4)], dots: (x) => [[x, resp(x)]], guides: [0.5, 0.9] },
        why: 'Membership changes smoothly between components: soft clustering.',
      }),
      order('Order one EM iteration for a Gaussian mixture.', [
        'Compute each component’s density at every point',
        'Normalise to get responsibilities (E-step)',
        'Re-estimate weights, means and covariances from the responsibilities (M-step)',
        'Check the log-likelihood has increased',
      ], 'Expect, maximise, check.'),
      pick('Which statements are true?', [
        ['EM never decreases the likelihood', true],
        ['EM always finds the global optimum', false],
        ['A component can collapse onto one point', true],
        ['BIC helps choose the number of components', true],
      ], 'Local optima and singularities.'),
    ],
  },
  {
    id: 'ml-u8-8-4',
    title: 'Main Directions',
    intro: 'Relate correlation to explained variance, and order PCA.',
    rounds: [
      dial({
        prompt: r`Two standardised features with correlation ρ: the first component explains $(1+\rho)/2$ of the variance. Set ρ so that it explains **85%**.`,
        label: 'ρ', unit: '', range: [0, 1], step: 0.01, start: 0.2,
        value: pc1Share, target: 0.85, tol: 0.004,
        readout: (p) => `first component explains ${fmt(pc1Share(p) * 100, 1)}%`,
        reveal: (p) => `You chose ${fmt(p, 2)}. (1 + 0.7)/2 = 0.85.`,
        why: 'The more correlated the features, the more one direction carries.',
      }),
      order('Order the steps of PCA.', [
        'Standardise the features (if units differ)',
        'Centre the data',
        'Compute the SVD (or the covariance eigenvectors)',
        'Sort components by explained variance',
        'Keep the first k components and project',
      ], 'Scale, centre, decompose, choose, project.'),
      pick('Which statements are true?', [
        ['Principal components are orthogonal', true],
        ['PCA uses the target variable', false],
        ['High-variance directions are always the most predictive', false],
        ['Unscaled large-unit features dominate PCA', true],
      ], 'PCA is unsupervised and linear.'),
    ],
  },
  /* ---------------- Unit 9 ---------------- */
  {
    id: 'ml-u9-9-1',
    title: 'Mind the Margin',
    intro: 'See how the margin limits a perceptron’s mistakes.',
    rounds: [
      dial({
        prompt: r`Data lie within radius 1. Novikoff’s bound allows at most $1/\gamma^2$ mistakes. Set the margin γ so that the bound is **400** mistakes.`,
        label: 'γ', unit: '', range: [0.01, 0.5], step: 0.005, start: 0.2,
        value: novikoff, target: 400, tol: 8,
        readout: (g) => `at most ${fmt(novikoff(g), 0)} mistakes`,
        reveal: (g) => `You chose ${fmt(g, 3)}. 1/γ² = 400 gives γ = 0.05.`,
        why: 'Small margins mean slow, uncertain learning.',
      }),
      sort('Can a single perceptron compute it?', ['Yes (linearly separable)', 'No'], [
        ['AND', 0],
        ['OR', 0],
        ['XOR', 1],
        ['NOT x₁', 0],
        ['x₁ ≠ x₂', 1],
        ['“At least two of three inputs are 1”', 0],
      ], 'Only linearly separable functions.'),
      order('Order the perceptron’s handling of one example.', [
        'Compute the score w·x + b',
        'Compare its sign with the label y',
        'If wrong (or zero), add y·x to w and y to b',
        'Move to the next example',
      ], 'Predict, check, correct.'),
    ],
  },
  {
    id: 'ml-u9-9-2',
    title: 'Count the Weights',
    intro: 'Size a network and match activations to layers.',
    rounds: [
      dial({
        prompt: r`A network maps 20 inputs through one hidden layer of h units to 3 outputs. Set h so that it has **1,203** parameters (weights and biases).`,
        label: 'h', unit: 'hidden units', range: [1, 100], step: 1, start: 10,
        value: (h) => 20 * h + h + h * 3 + 3, target: 1203, tol: 4,
        readout: (h) => `${20 * h + h + h * 3 + 3} parameters`,
        reveal: (h) => `You chose ${h}. 24h + 3 = 1203 gives h = 50.`,
        why: 'Each layer costs inputs × outputs + outputs.',
      }),
      match('Match each layer with a suitable activation.', [
        ['Hidden layers of a deep network', 'ReLU'],
        ['Output for a yes/no probability', 'Sigmoid'],
        ['Output over five classes', 'Softmax'],
        ['Output for a temperature forecast', 'Identity'],
      ], 'Hidden: ReLU. Output: match the target.'),
      pick('Which statements are true?', [
        ['Stacked linear layers equal one linear layer', true],
        ['One hidden layer can approximate any continuous function on a bounded region', true],
        ['The universal approximation theorem guarantees training finds the function', false],
        ['Sigmoid units saturate for large |z|', true],
      ], 'Nonlinearity gives power; training is another matter.'),
    ],
  },
  {
    id: 'ml-u9-9-3',
    title: 'Backward Pass',
    intro: 'Order backpropagation and check a gradient numerically.',
    rounds: [
      order('Order the computations of one training step.', [
        'Forward pass: compute each layer’s activations',
        'Compute the loss and the output error δ',
        'Propagate δ backwards through the weights and activation slopes',
        'Form each weight’s gradient: δ times the layer’s input',
        'Update every weight by gradient descent',
      ], 'Forward, error, backward, gradients, update.'),
      dial({
        prompt: r`A central difference $\frac{f(w+\epsilon)-f(w-\epsilon)}{2\epsilon}$ for $f(w)=w^3$ at w = 1 has error exactly $\epsilon^2$. Set $\log_{10}\epsilon$ so that the error is **10⁻⁸**.`,
        label: 'log₁₀ ε', unit: '', range: [-8, -1], step: 0.1, start: -2,
        value: (l) => log(10 ** (2 * l)) / log(10), target: -8, tol: 0.2,
        readout: (l) => `error ${(10 ** (2 * l)).toExponential(1)}`,
        reveal: (l) => `You chose ${fmt(l, 1)}. ε² = 10⁻⁸ needs ε = 10⁻⁴. Much smaller ε brings back rounding error.`,
        why: 'A gradient check needs ε small, but not so small that floating-point error dominates.',
      }),
      pick('Which statements are true?', [
        ['Backpropagation is the chain rule applied efficiently', true],
        ['It costs about as much as a couple of forward passes', true],
        ['Sigmoid networks with many layers suffer vanishing gradients', true],
        ['A falling loss proves the gradients are correct', false],
      ], 'Check gradients numerically.'),
    ],
  },
  {
    id: 'ml-u9-9-4',
    title: 'Keep the Signal Alive',
    intro: 'Choose an initialisation scale and diagnose learning curves.',
    rounds: [
      dial({
        prompt: r`In a deep ReLU network of width 256, activations grow by a factor $256\,s^2/2$ per layer for weight SD s. Set s so that the signal neither grows nor shrinks over **20 layers** (gain 1, that is $\log_{10}$ gain 0).`,
        label: 's', unit: '', range: [0.02, 0.2], step: 0.0005, start: 0.05,
        value: (s) => Math.log10(reluDepthGain(s)), target: 0, tol: 0.1,
        readout: (s) => `gain over 20 layers ${reluDepthGain(s).toExponential(2)}`,
        reveal: (s) => `You chose ${fmt(s, 4)}. 256s²/2 = 1 gives s = √(2/256) ≈ 0.0884: He initialisation.`,
        why: 'He initialisation keeps ReLU activations at a stable scale.',
      }),
      match('Match each learning curve with its remedy.', [
        ['Validation loss rises while training loss falls', 'Early stopping or more regularisation'],
        ['Loss becomes NaN after a few steps', 'Lower the learning rate'],
        ['Both losses high and flat', 'Bigger model or check for bugs'],
        ['All hidden units identical', 'Random initialisation'],
      ], 'Read the curves.'),
      pick('Which are regularisers for neural networks?', [
        ['Weight decay', true],
        ['Dropout', true],
        ['Data augmentation', true],
        ['A larger learning rate', false],
      ], 'Constrain the network or enlarge the data.'),
    ],
  },
  /* ---------------- Unit 10 ---------------- */
  {
    id: 'ml-u10-10-1',
    title: 'Which Fairness?',
    intro: 'Match fairness criteria and see why they conflict.',
    rounds: [
      match('Match each criterion with what it equalises across groups.', [
        ['Demographic parity', 'Rate of positive predictions'],
        ['Equal opportunity', 'True-positive rate'],
        ['Equalised odds', 'True- and false-positive rates'],
        ['Calibration within groups', 'Meaning of a given score'],
      ], 'Different criteria, different questions.'),
      dial({
        prompt: r`A perfect classifier is used on two groups. Group A’s base rate is 0.2. Set group B’s base rate so that the demographic-parity gap is **0.3**.`,
        label: 'base rate B', unit: '', range: [0, 1], step: 0.01, start: 0.25,
        value: (b) => Math.abs(b - 0.2), target: 0.3, tol: 0.01,
        readout: (b) => `positive-rate gap ${fmt(Math.abs(b - 0.2), 2)}`,
        reveal: (b) => `You chose ${fmt(b, 2)}. A perfect classifier predicts each group’s base rate, so a 0.5 base rate gives a gap of 0.3. Parity would require errors.`,
        why: 'Different base rates make parity and accuracy pull apart.',
      }),
      sort('Source of unfairness?', ['Historical bias', 'Representation', 'Measurement (proxy target)'], [
        ['Labels record past biased hiring decisions', 0],
        ['Few images of one skin type in the training set', 1],
        ['Health-care cost used as a proxy for health need', 2],
        ['Arrest records used as a proxy for crime', 2],
        ['A speech model trained mostly on one accent', 1],
        ['Loan approvals that reflected discrimination', 0],
      ], 'Labels, coverage, or the target itself.'),
    ],
  },
  {
    id: 'ml-u10-10-2',
    title: 'Why This Prediction?',
    intro: 'Measure a permutation importance and match explanation methods.',
    rounds: [
      dial({
        prompt: r`A model’s validation R² is 0.72. Set the R² after shuffling feature j so that its permutation importance is **0.18**.`,
        label: 'R² after shuffling', unit: '', range: [0, 0.72], step: 0.01, start: 0.7,
        value: (s) => 0.72 - s, target: 0.18, tol: 0.008,
        readout: (s) => `importance ${fmt(0.72 - s, 2)}`,
        reveal: (s) => `You chose ${fmt(s, 2)}. 0.72 − 0.54 = 0.18.`,
        why: 'Importance is the score lost when a feature’s information is destroyed.',
      }),
      match('Match each method with what it shows.', [
        ['Permutation importance', 'How much the score relies on a feature'],
        ['Partial dependence', 'The average effect shape of one feature'],
        ['ICE curves', 'Each example’s effect curve, revealing interactions'],
        ['SHAP values', 'A split of one prediction among features'],
      ], 'Global versus local.'),
      pick('Which statements are true?', [
        ['Correlated features can share and hide importance', true],
        ['High importance proves a feature causes the outcome', false],
        ['Explanations can reveal Clever Hans shortcuts', true],
        ['Interpretable models are sometimes as accurate as black boxes', true],
      ], 'Explanations describe the model, not the world.'),
    ],
  },
  {
    id: 'ml-u10-10-3',
    title: 'Price of Privacy',
    intro: 'Trade privacy against accuracy with the Laplace mechanism.',
    rounds: [
      dial({
        prompt: r`A count is released with Laplace noise of scale 1/ε. Set ε so that the average error is **4 people**.`,
        label: 'ε', unit: '', range: [0.05, 2], step: 0.01, start: 1,
        value: laplaceErr, target: 4, tol: 0.08,
        readout: (e) => `average error ${fmt(laplaceErr(e), 2)} people`,
        reveal: (e) => `You chose ${fmt(e, 2)}. 1/ε = 4 gives ε = 0.25: more privacy, more noise.`,
        plot: { x: [0.05, 2], y: [0, 20], xLabel: 'privacy budget ε', yLabel: 'average error', series: () => [curve(laplaceErr, 0.05, 2)], dots: (e) => [[e, laplaceErr(e)]], guides: [4] },
        why: 'Smaller ε protects individuals better and costs accuracy.',
      }),
      sort('Does it protect privacy?', ['Real protection', 'Not enough on its own'], [
        ['Removing the name column', 1],
        ['Differentially private release of statistics', 0],
        ['Coarsening birth dates and postcodes (k-anonymity)', 0],
        ['Hashing names but keeping all other attributes', 1],
        ['Collecting only the data needed', 0],
        ['Publishing exact ratings with user IDs removed', 1],
      ], 'Rich data are fingerprints.'),
      pick('Which statements are true?', [
        ['Models can leak whether a person was in the training set', true],
        ['Smaller ε means weaker privacy', false],
        ['Differential privacy can hurt accuracy most for small groups', true],
        ['A model card documents intended use and limitations', true],
      ], 'Privacy is a property of the whole pipeline.'),
    ],
  },
];
