import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Machine Learning Units 1–2: the learning problem; data and features.
 * Every code block and numeric answer is executed by
 * docs/verification/machine_learning_check.py.
 */
export const mlA: NoteSpec[] = [
  /* ---------------- Unit 1: The Learning Problem ---------------- */
  {
    id: 'ml-u1-1-1',
    title: 'Supervised and Unsupervised Learning',
    core: r`**Machine learning** builds a rule from examples instead of writing the rule by hand. A program “learns” if its performance on a task improves with experience (Mitchell, 1997).

**Supervised learning.** Each example is a pair $(x_i, y_i)$: an input (a vector of **features**) and a known **target**. The goal is a function $f$ with $f(x)\approx y$ on *new* inputs.
- **Regression:** $y$ is a number (a house price, a reaction rate).
- **Classification:** $y$ is a category (spam or not, which of three iris species).

**Unsupervised learning.** Only the inputs $x_i$ are given. The goal is to find structure: **clusters** of similar points, a **lower-dimensional** description, or the **density** that generated the data.

Other settings sit between: semi-supervised learning (few labels, many unlabelled points), self-supervised learning (labels made from the data itself, such as the next word), and reinforcement learning (rewards for actions, a separate course).

**The data matrix.** Data are stored as an $n\times d$ array $X$ (one row per example, one column per feature) and, for supervised tasks, a length-$n$ vector $y$. scikit-learn (Pedregosa et al., 2011) uses this layout everywhere, and every model has the same interface: \`fit\`, then \`predict\` (or \`transform\`).

${py`
from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
from sklearn.cluster import KMeans

X, y = load_iris(return_X_y=True)
print(X.shape, y.shape, sorted(set(y.tolist())))
clf = KNeighborsClassifier(n_neighbors=5).fit(X, y)       # supervised: uses y
print(clf.predict([[5.0, 3.4, 1.5, 0.2], [6.7, 3.0, 5.2, 2.3]]))
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)  # unsupervised: never sees y
print(len(set(km.labels_.tolist())))
# Output:
# (150, 4) (150,) [0, 1, 2]
# [0 2]
# 3
`}

The k-means clusters are numbered arbitrarily: cluster 0 need not be species 0. Unsupervised methods find groups; they do not name them.

**What is learned is a function, not a table.** A model that only memorised its training examples would be useless on new ones. The whole subject is about **generalisation**: doing well on data the model has not seen.`,
    terms: [
      ['Feature', 'One measured input variable; a column of the data matrix X.'],
      ['Target (label)', 'The quantity to predict in supervised learning; the vector y.'],
      ['Regression', 'Supervised learning with a numerical target.'],
      ['Classification', 'Supervised learning with a categorical target.'],
      ['Clustering', 'Unsupervised grouping of similar examples.'],
      ['Generalisation', 'Performance on new data drawn from the same source as the training data.'],
    ],
    math: [
      [r`\mathcal D=\{(x_i,y_i)\}_{i=1}^n,\quad x_i\in\mathbb R^d`, 'A supervised dataset of n examples with d features.'],
      [r`\hat f=\arg\min_{f\in\mathcal F}\ \frac1n\sum_{i=1}^n L\big(y_i,f(x_i)\big)`, 'Learning as choosing the function in a family that fits the data best (empirical risk minimisation).'],
    ],
    example: {
      title: 'Which kind of problem?',
      q: 'A hospital has 20,000 past chest X-rays, each with a radiologist’s diagnosis (normal, pneumonia, other). It also has 500,000 X-rays with no diagnosis. (a) What kind of task is predicting the diagnosis? (b) What could the unlabelled images be used for?',
      a: r`(a) Supervised classification with three classes: inputs are images, targets are the diagnoses. (b) Unsupervised or self-supervised learning on the 500,000 images can learn useful features (for example by clustering, or by predicting hidden parts of an image), which a classifier then uses. This is semi-supervised learning: few labels, many unlabelled examples.`,
    },
    pitfall: ['A clustering algorithm found the “true” classes.', 'Clusters are groups that are close under a chosen distance. They match real classes only if the classes happen to be separated in that distance; often they are not.'],
    extension: ['No free lunch', 'Averaged over all possible problems, no learning algorithm beats any other (Wolpert, 1996). Learning works because real problems have structure, such as smoothness, and each algorithm bets on a kind of structure. Choosing a model is choosing a bet.'],
    checks: [
      { p: `How many features does the iris data have? What does this print?

${py`
from sklearn.datasets import load_iris
X, y = load_iris(return_X_y=True)
print(X.shape[1])
`}`, hint: 'Columns of X.', num: 4, tol: 0, why: 'Sepal length and width, petal length and width.' },
      { p: `What does this print?

${py`
from sklearn.datasets import load_iris
import numpy as np
X, y = load_iris(return_X_y=True)
print(np.bincount(y).min())
`}`, hint: 'Count each class.', num: 50, tol: 0, why: 'The three species have 50 flowers each.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from sklearn.datasets import load_wine
X, y = load_wine(return_X_y=True)
print(X.shape[0] + X.shape[1] + len(set(y.tolist())))
`}`, 194, 0, 'The wine data have 178 rows, 13 features and 3 classes.', 'The data matrix'),
      nq('application', `What does this print?

${py`
from sklearn.datasets import load_diabetes
X, y = load_diabetes(return_X_y=True)
print(100 * int(len(set(y.tolist())) > 20) + X.shape[1])
`}`, 110, 0, 'The diabetes target is a continuous disease-progression score with many distinct values (100), so this is regression, with 10 features (110 in all).', 'Regression targets'),
      nq('application', `What does this print?

${py`
from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
clf = KNeighborsClassifier(n_neighbors=1).fit(X, y)
print(round((clf.predict(X) == y).mean(), 3))
`}`, 1.0, 0.001, 'With k = 1, nearly every training point is its own nearest neighbour, so training accuracy is perfect here. This says nothing about new data.', 'Training accuracy'),
      mc('concept', 'What distinguishes supervised from unsupervised learning?', [
        ['Whether the training examples come with target values', 'Correct.'],
        ['Whether a human watches the training', 'The name is historical; no supervisor is present.'],
        ['Whether the model is linear', 'Both kinds use linear and nonlinear models.'],
        ['Whether the data are numerical', 'Both handle numerical and categorical data.'],
      ], 'Supervision means labelled targets.', 'Kinds of learning', 1),
      mc('transfer', 'A shop wants to group its customers into segments for marketing, but has no predefined segments. Which task is this?', [
        ['Clustering, an unsupervised task', 'Correct: there are no target labels.'],
        ['Regression', 'There is no numerical target.'],
        ['Classification', 'There are no known classes to learn.'],
        ['Reinforcement learning', 'There are no actions and rewards.'],
      ], 'No labels, find groups.', 'Choosing the task'),
      mc('interpretation', 'A classifier scores 100% on the examples it was trained on. What can you conclude about new examples?', [
        ['Nothing yet: it must be tested on data it has not seen', 'Correct: training accuracy does not measure generalisation.'],
        ['It will also score 100%', 'Memorisation gives perfect training scores and poor new-data scores.'],
        ['It is overfitting for certain', 'Not certain; it might generalise well. Only a test set tells.'],
        ['The data must be easy', 'A flexible model can fit hard data perfectly too.'],
      ], 'Generalisation is measured on held-out data.', 'Generalisation', 3),
    ],
  },
  {
    id: 'ml-u1-1-2',
    title: 'Training, Validation and Test Sets',
    core: r`A score computed on the data used for fitting is optimistic. To estimate how a model will do on new data, keep some data **out** of every decision.

**Three roles.**
- **Training set:** used to fit the model’s parameters.
- **Validation set:** used to choose between models and settings (hyperparameters such as k in k-nearest neighbours).
- **Test set:** used **once**, at the end, to report performance. If you look at it to make choices, it becomes a second validation set and the reported score is biased upwards.

A typical split is 60/20/20; with little data, cross-validation (Unit 5) replaces the fixed validation set.

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

X, y = load_breast_cancer(return_X_y=True)
X_tmp, X_test, y_tmp, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_tr, X_val, y_tr, y_val = train_test_split(X_tmp, y_tmp, test_size=0.25, random_state=0, stratify=y_tmp)
print(len(X_tr), len(X_val), len(X_test))
print(round(y.mean(), 3), round(y_tr.mean(), 3), round(y_test.mean(), 3))
# Output:
# 341 114 114
# 0.627 0.628 0.632
`}

\`stratify=y\` keeps the class proportions the same in every part, which matters for small or unbalanced data.

**Choosing on validation, reporting on test.**

${py`
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_breast_cancer(return_X_y=True)
X_tmp, X_test, y_tmp, y_test = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
X_tr, X_val, y_tr, y_val = train_test_split(X_tmp, y_tmp, test_size=0.25, random_state=0, stratify=y_tmp)
scores = {k: KNeighborsClassifier(k).fit(X_tr, y_tr).score(X_val, y_val) for k in (1, 3, 5, 9, 15, 25)}
best = max(scores, key=scores.get)
final = KNeighborsClassifier(best).fit(X_tmp, y_tmp)   # refit on train + validation
print(best, round(scores[best], 3), round(final.score(X_test, y_test), 3))
# Output:
# 5 0.974 0.912
`}

**Splits must respect the structure of the data.**
- **Time series:** train on the past, test on the future. A random split lets the model peek ahead.
- **Groups:** if one patient contributes many scans, all of that patient’s scans go to the same side (\`GroupKFold\`, \`GroupShuffleSplit\`). Otherwise the model can recognise the patient instead of the disease.
- **Duplicates:** near-identical rows on both sides inflate the score.

This is the most common way published models fail: information about the test set **leaks** into training (Kaufman et al., 2012; Kapoor and Narayanan, 2023).`,
    terms: [
      ['Training set', 'The data used to fit the model’s parameters.'],
      ['Validation set', 'Held-out data used to choose models and hyperparameters.'],
      ['Test set', 'Held-out data used once, to report the final performance.'],
      ['Hyperparameter', 'A setting chosen before fitting (k, a penalty strength, a tree depth), not learned by the fit itself.'],
      ['Stratification', 'Splitting so that each part keeps the class proportions of the whole.'],
      ['Leakage', 'Any route by which information from the test data influences training or model choice.'],
    ],
    math: [
      [r`\widehat{\text{err}}_\text{test}=\frac1{n_\text{test}}\sum_{i\in\text{test}}L\big(y_i,\hat f(x_i)\big)`, 'The test error estimates the error on new data, if the test set was never used for choices.'],
      [r`\text{SE}\approx\sqrt{\frac{p(1-p)}{n_\text{test}}}`, 'Standard error of a test accuracy p measured on n_test examples.'],
    ],
    example: {
      title: 'How precise is a test score?',
      q: 'A classifier gets 90% accuracy on a test set of 100 examples. Roughly how precise is that number?',
      a: r`The standard error is $\sqrt{0.9\times0.1/100}=0.03$, so a 95% interval is about 84–96%. Two models scoring 90% and 92% on this test set are not distinguishable. Small test sets give noisy scores; that is one reason to use cross-validation.`,
    },
    pitfall: ['Trying many models and reporting the best test score.', 'Each look at the test set is a choice. After twenty looks, the best test score is optimistic in the same way a training score is. Choose on validation data; test once.'],
    extension: ['Reusable holdout', 'Kaggle-style leaderboards let competitors probe the test set many times, and teams can overfit the leaderboard. Dwork et al. (2015) showed how adding noise to answers lets a holdout set be reused safely many times.'],
    checks: [
      { p: `A data set of 1,000 rows is split 60/20/20. How many rows are in the validation set? What does this print?

${py`
from sklearn.model_selection import train_test_split
import numpy as np
X = np.arange(1000)
X_tmp, X_test = train_test_split(X, test_size=0.2, random_state=0)
X_tr, X_val = train_test_split(X_tmp, test_size=0.25, random_state=0)
print(len(X_val))
`}`, hint: '25% of the remaining 80%.', num: 200, tol: 0, why: '0.25 × 800 = 200, which is 20% of the whole.' },
      { p: 'A model scores 80% on a test set of 400 examples. What is the standard error of that accuracy, to three decimals?', hint: '√(p(1 − p)/n).', num: 0.02, tol: 0.0005, why: '√(0.8 × 0.2 / 400) = 0.02.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.model_selection import train_test_split
y = np.array([0] * 90 + [1] * 10)
_, y_test = train_test_split(y, test_size=0.2, random_state=0, stratify=y)
print(int(y_test.sum()))
`}`, 2, 0, 'Stratification keeps 10% positives: 2 of the 20 test examples.', 'Stratified splitting'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.model_selection import GroupShuffleSplit
groups = np.repeat(np.arange(10), 5)      # 10 patients, 5 scans each
X = np.zeros((50, 1))
tr, te = next(GroupShuffleSplit(n_splits=1, test_size=0.3, random_state=0).split(X, groups=groups))
print(len(set(groups[tr]) & set(groups[te])))
`}`, 0, 0, 'A group split never puts the same patient on both sides: the overlap is empty.', 'Group splits'),
      nq('application', 'A test set has 2,500 examples and the model’s accuracy is 0.9. What is the standard error of the accuracy, to three decimals?', 0.006, 0.0005, '√(0.9 × 0.1 / 2500) = 0.006.', 'Precision of a test score'),
      mc('concept', 'Why must the test set not be used to choose hyperparameters?', [
        ['Choices made on it fit its noise, so its score no longer estimates performance on new data', 'Correct.'],
        ['It is too small to fit a model', 'Size is not the issue.'],
        ['scikit-learn forbids it', 'Nothing stops you; that is the danger.'],
        ['The test set has no labels', 'It has labels; that is how it is scored.'],
      ], 'Selection on a set biases its score.', 'Role of the test set'),
      mc('transfer', 'You predict next month’s electricity demand from five years of daily data. How should you split?', [
        ['Train on the earlier period and test on the most recent months', 'Correct: the test must lie in the model’s future.'],
        ['Shuffle the days and split at random', 'Neighbouring days leak information across the split.'],
        ['Stratify by month', 'This still mixes past and future.'],
        ['Use all data for training and none for testing', 'Then nothing estimates future error.'],
      ], 'Time order must be respected.', 'Temporal splits'),
      mc('interpretation', 'A skin-lesion classifier scores 97% when photos are split at random, but 78% when split by patient. What is the best reading?', [
        ['Random splitting leaked patient identity; 78% is the honest estimate for new patients', 'Correct.'],
        ['The patient split is unlucky', 'A 19-point drop is not luck.'],
        ['97% is right because it uses more data', 'Both use the same amount.'],
        ['The model is underfitting', 'It fits; it fits the wrong signal.'],
      ], 'Split by the unit you will generalise to.', 'Leakage', 3),
    ],
  },
  {
    id: 'ml-u1-1-3',
    title: 'Loss Functions',
    core: r`A **loss function** $L(y,\hat y)$ says how bad a prediction $\hat y$ is when the truth is $y$. Training minimises the average loss over the training set, so the loss **defines** what the model tries to do.

**Regression losses.**
- **Squared error** $(y-\hat y)^2$: large errors cost a lot. The best constant prediction is the **mean**.
- **Absolute error** $|y-\hat y|$: robust to outliers. The best constant is the **median**.
- **Huber loss**: squared for small errors, absolute for large ones (Huber, 1964).

${py`
import numpy as np
y = np.array([1.0, 2.0, 2.0, 3.0, 20.0])          # one outlier
cands = np.linspace(0, 20, 2001)
sq = [((y - c) ** 2).mean() for c in cands]
ab = [np.abs(y - c).mean() for c in cands]
print(round(cands[np.argmin(sq)], 2), y.mean())
print(round(cands[np.argmin(ab)], 2), np.median(y))
# Output:
# 5.6 5.6
# 2.0 2.0
`}

**Classification losses.**
- **0–1 loss**: 1 if wrong, 0 if right. It is what accuracy measures, but it is flat almost everywhere, so it cannot be minimised by gradients.
- **Cross-entropy (log loss)**: for a predicted probability $p$ of the true class, $-\ln p$. Confident wrong answers cost a lot; it is minimised by the **true probabilities**, so it rewards honest probabilities. It is the negative log-likelihood of a Bernoulli or categorical model.
- **Hinge loss** $\max(0,1-y\,s)$ for $y=\pm1$ and a score $s$: used by support vector machines (Unit 6).

${py`
import numpy as np
from sklearn.metrics import log_loss
y = [1, 1, 0, 0]
print(round(log_loss(y, [0.9, 0.8, 0.2, 0.1]), 3))
print(round(log_loss(y, [0.9, 0.8, 0.2, 0.99]), 3))   # one confident mistake
# Output:
# 0.164
# 1.289
`}

**Loss for training versus metric for reporting.** The training loss must be smooth enough to optimise; the reported metric should match the real cost. A spam filter might train with log loss but be judged by how many real emails it hides. When errors have different costs, put the costs into the decision threshold or the loss (Unit 5).

**Risk.** The expected loss on new data is the **risk**; the average training loss is the **empirical risk**. Learning theory (Vapnik, 1999) asks when minimising the second also makes the first small.`,
    terms: [
      ['Loss function', 'A function scoring how bad a prediction is compared with the truth.'],
      ['Squared error', 'The loss (y − ŷ)², minimised in expectation by the mean.'],
      ['Absolute error', 'The loss |y − ŷ|, minimised by the median and robust to outliers.'],
      ['Cross-entropy (log loss)', 'Minus the log of the probability given to the true class.'],
      ['Empirical risk', 'The average loss over the training data.'],
      ['Risk', 'The expected loss over new data from the same source.'],
    ],
    math: [
      [r`\arg\min_c\ \mathbb E[(Y-c)^2]=\mathbb E[Y],\qquad \arg\min_c\ \mathbb E|Y-c|=\operatorname{median}(Y)`, 'What each loss is minimised by.'],
      [r`L_\text{CE}=-\frac1n\sum_{i}\big[y_i\ln p_i+(1-y_i)\ln(1-p_i)\big]`, 'Binary cross-entropy for predicted probabilities p_i.'],
    ],
    example: {
      title: 'Choosing a loss for delivery times',
      q: 'A courier predicts delivery times. Most deliveries take 20–40 minutes, but a few take hours because of breakdowns. Should the model minimise squared or absolute error?',
      a: r`Squared error is pulled strongly by the rare multi-hour deliveries: it predicts the mean, which is inflated by them. Absolute error predicts the median, which describes a typical delivery and ignores the size of the outliers. If the customer wants a typical time, use absolute (or Huber) loss; if total cost scales with the square of lateness, squared error is right. The loss should encode the real cost.`,
    },
    pitfall: ['Accuracy is the loss being trained.', 'Classifiers are trained on smooth surrogates such as cross-entropy or hinge loss; accuracy is computed afterwards. Two models with the same accuracy can have very different log losses.'],
    extension: ['Proper scoring rules', 'A scoring rule is proper if it is optimised by reporting the true probability. Log loss and the Brier score $(p-y)^2$ are proper; accuracy of thresholded predictions is not (Gneiting and Raftery, 2007). Forecasters are scored with proper rules so that honesty pays.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
y = np.array([2.0, 4.0, 9.0])
print(((y - y.mean()) ** 2).mean().round(3))
`}`, hint: 'The mean is 5; average the squared deviations.', num: 8.667, tol: 0.001, why: 'Deviations −3, −1, 4 give (9 + 1 + 16)/3 = 8.667.' },
      { p: 'A model gives the true class a probability of 0.5. What is its cross-entropy loss for that example, to three decimals?', hint: '−ln 0.5.', num: 0.693, tol: 0.0005, why: '−ln 0.5 = ln 2 ≈ 0.693.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
y = np.array([1, 3, 4, 100])
cands = np.arange(0, 101)
print(cands[np.argmin([np.abs(y - c).sum() for c in cands])])
`}`, 3, 0, 'Any value between the two middle points (3 and 4) minimises the absolute error; argmin returns the first, 3.', 'Absolute error and the median'),
      nq('application', `What does this print?

${py`
import math
print(round(-math.log(0.01) / -math.log(0.9), 1))
`}`, 43.7, 0.05, 'A confident wrong answer (p = 0.01 for the true class) costs about 44 times as much as a fairly confident right one (p = 0.9).', 'Cross-entropy penalties'),
      nq('application', `What does this print?

${py`
import numpy as np
p = np.linspace(0.01, 0.99, 99)
q = 0.3                          # true probability of class 1
expected = -(q * np.log(p) + (1 - q) * np.log(1 - p))
print(round(p[np.argmin(expected)], 2))
`}`, 0.3, 0, 'Expected log loss is minimised by reporting the true probability, 0.3: log loss is a proper scoring rule.', 'Proper scoring'),
      mc('concept', 'Why is cross-entropy used to train classifiers instead of the 0–1 loss?', [
        ['It is smooth, so gradients can be followed, and it rewards calibrated probabilities', 'Correct.'],
        ['It always gives higher accuracy', 'Not necessarily; it optimises a different quantity.'],
        ['The 0–1 loss is undefined for two classes', 'It is defined; it is just flat.'],
        ['It ignores confident mistakes', 'It punishes them most.'],
      ], 'Smooth and proper.', 'Surrogate losses'),
      mc('transfer', 'House prices in a city include a few mansions worth 50 times the median. You want typical predictions not dragged by the mansions. Which loss?', [
        ['Absolute error or Huber loss', 'Correct: both limit the pull of extreme values.'],
        ['Squared error', 'Mansions dominate the squared loss.'],
        ['Cross-entropy', 'That is for probabilities of classes.'],
        ['Hinge loss', 'That is for margin classifiers.'],
      ], 'Robust losses for heavy tails.', 'Choosing a loss'),
      mc('interpretation', 'Two classifiers have the same accuracy (85%), but A has log loss 0.35 and B has 0.90. What does this tell you?', [
        ['B gives badly calibrated probabilities, probably confident mistakes', 'Correct.'],
        ['B is more accurate', 'They have the same accuracy.'],
        ['A is overfitting', 'Lower log loss on test data is better.'],
        ['The numbers contradict each other', 'Accuracy ignores confidence; log loss does not.'],
      ], 'Log loss sees confidence.', 'Reading losses', 3),
    ],
  },
  {
    id: 'ml-u1-1-4',
    title: 'The Bias–Variance Trade-off',
    core: r`Why does a more flexible model eventually do **worse** on new data? For squared loss, the expected error at a point splits into three parts (Geman et al., 1992):

$$\mathbb E\big[(y-\hat f(x))^2\big]=\underbrace{\big(f(x)-\mathbb E\hat f(x)\big)^2}_{\text{bias}^2}+\underbrace{\operatorname{Var}\hat f(x)}_{\text{variance}}+\underbrace{\sigma^2}_{\text{noise}}.$$

The expectation is over training sets: imagine drawing many training sets and refitting.
- **Bias:** how far the *average* fitted model is from the truth. Simple models (a straight line for a curve) have high bias: they **underfit**.
- **Variance:** how much the fitted model changes from one training set to another. Flexible models (a degree-15 polynomial on 20 points) have high variance: they **overfit**, chasing noise.
- **Noise:** the irreducible error $\sigma^2$. No model can beat it.

We can measure both terms by simulation:

${py`
import numpy as np
rng = np.random.default_rng(0)
f = lambda x: np.sin(2 * np.pi * x)
x0, sigma, n = 0.25, 0.3, 20
for deg in (1, 3, 9):
    preds = []
    for _ in range(500):
        x = rng.random(n)
        y = f(x) + rng.normal(0, sigma, n)
        preds.append(np.polyval(np.polyfit(x, y, deg), x0))
    preds = np.array(preds)
    print(deg, round((preds.mean() - f(x0)) ** 2, 3), round(preds.var(), 3))
# Output:
# 1 0.251 0.034
# 3 0.0 0.017
# 9 0.001 0.801
`}

Degree 1 has large bias and small variance; degree 9 has tiny bias and larger variance. The test error, their sum plus noise, is smallest in between.

**The U-shaped curve.** As complexity grows, training error falls steadily, while validation error falls and then rises. The bottom of the validation curve is the sweet spot. Complexity can be controlled by the number of parameters, a penalty (Unit 3), tree depth, k in k-NN, or training time.

**More data lowers variance.** With more examples, a flexible model has less room to chase noise. A high-variance model benefits from more data; a high-bias model does not, and needs more flexibility or better features.

**Double descent.** Very large models, such as modern neural networks, can show a second descent: past the point where they fit the training data exactly, test error can fall again (Belkin et al., 2019). The classical U-curve describes the regime where parameters are fewer than examples.`,
    terms: [
      ['Bias', 'The error of the average fitted model, from assumptions too simple for the truth.'],
      ['Variance', 'How much the fitted model changes between training sets.'],
      ['Irreducible error', 'Noise in the target that no model can predict.'],
      ['Underfitting', 'Too simple a model: high training and validation error.'],
      ['Overfitting', 'Too flexible a model: low training error, high validation error.'],
      ['Model complexity', 'How flexible the family of functions is; controlled by parameters, penalties or depth.'],
    ],
    math: [
      [r`\text{MSE}(x)=\text{bias}^2+\text{variance}+\sigma^2`, 'The bias–variance decomposition of expected squared error.'],
      [r`\operatorname{Var}\big(\bar{\hat f}\big)=\frac{\operatorname{Var}(\hat f)}{B}\ \text{(independent models)}`, 'Averaging B independent models divides variance by B: the idea behind ensembles (Unit 7).'],
    ],
    example: {
      title: 'Diagnosing from two numbers',
      q: 'Model A: training error 0.30, validation error 0.32. Model B: training error 0.02, validation error 0.25. The noise level is about 0.05. Diagnose each and suggest a fix.',
      a: r`A has high error on both sets, far above the noise: high bias, underfitting. Add features or flexibility. B fits the training data almost perfectly but does much worse on validation data: high variance, overfitting. Regularise, simplify, or collect more data.`,
    },
    pitfall: ['Overfitting means the training error is too low.', 'Overfitting is the gap between training and validation error, together with validation error that rises with complexity. A model can have near-zero training error and still be the best available.'],
    extension: ['Learning curves', 'Plot training and validation error against training-set size. If the two curves meet at a high error, the model is biased and more data will not help. If a large gap remains, more data will help (sklearn.model_selection.learning_curve).'],
    checks: [
      { p: 'A model’s expected test error at a point is 0.50. Its squared bias is 0.10 and the noise variance is 0.25. What is its variance?', hint: 'Subtract.', num: 0.15, tol: 0.0005, why: '0.50 − 0.10 − 0.25 = 0.15.' },
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
means = [rng.normal(0, 1, 25).mean() for _ in range(20000)]
print(round(np.var(means), 2))
`}`, hint: 'Variance of a mean of n values is σ²/n.', num: 0.04, tol: 0.005, why: '1/25 = 0.04: averaging lowers variance.' },
    ],
    qs: [
      nq('application', 'Five independent models each have prediction variance 0.2 and the same bias. What is the variance of their average?', 0.04, 0.0005, '0.2/5 = 0.04; bias is unchanged by averaging.', 'Averaging reduces variance'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(2)
x = np.linspace(0, 1, 30)
y = np.sin(2 * np.pi * x) + rng.normal(0, 0.3, 30)
xv = rng.random(200)
yv = np.sin(2 * np.pi * xv) + rng.normal(0, 0.3, 200)
errs = {d: ((np.polyval(np.polyfit(x, y, d), xv) - yv) ** 2).mean() for d in range(1, 13)}
print(min(errs, key=errs.get))
`}`, 3, 0, 'Validation error is lowest at a moderate degree: the bottom of the U.', 'Choosing complexity'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(3)
x = np.linspace(0, 1, 15)
y = np.sin(2 * np.pi * x) + rng.normal(0, 0.3, 15)
train = ((np.polyval(np.polyfit(x, y, 14), x) - y) ** 2).mean()
print(int(train < 1e-6))
`}`, 1, 0, 'A degree-14 polynomial passes through all 15 points: training error is zero, so the test prints 1.', 'Interpolation'),
      mc('concept', 'As model complexity increases, what typically happens?', [
        ['Bias falls and variance rises', 'Correct.'],
        ['Both bias and variance fall', 'Then there would be no trade-off.'],
        ['Bias rises and variance falls', 'The other way round.'],
        ['The noise term falls', 'Noise is a property of the data.'],
      ], 'The trade-off.', 'Bias and variance'),
      mc('transfer', 'Your validation error is far above your training error, and learning curves show the gap closing slowly as data grow. What helps most?', [
        ['Collect more data or regularise', 'Correct: the model has high variance.'],
        ['Use a more flexible model', 'That raises variance further.'],
        ['Remove the validation set', 'That hides the problem.'],
        ['Train for longer', 'That usually fits noise more closely.'],
      ], 'High variance: more data or more constraint.', 'Fixing overfitting'),
      mc('interpretation', 'Training error 0.31 and validation error 0.33, when similar data elsewhere have been predicted with error 0.10. What is most likely?', [
        ['Underfitting: the model or features are too simple', 'Correct.'],
        ['Overfitting', 'The training–validation gap is tiny.'],
        ['The noise is 0.31', 'Others achieved 0.10, so the noise is lower.'],
        ['A bug in the validation set', 'The two errors agree; nothing points to a bug.'],
      ], 'Both high, close together: bias.', 'Diagnosis', 3),
    ],
  },
  /* ---------------- Unit 2: Data and Features ---------------- */
  {
    id: 'ml-u2-2-1',
    title: 'Dataset Exploration',
    core: r`Before fitting anything, look at the data. Exploration answers questions that decide the whole project: what does each row mean, what is the target, how balanced are the classes, what is missing, and could anything leak?

**A first pass.**

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
d = load_breast_cancer(as_frame=True)
df = d.frame
print(df.shape)
print(df['target'].value_counts().to_dict())
print(int(df.isna().sum().sum()), int(df.duplicated().sum()))
print(df[['mean radius', 'mean area']].describe().loc[['min', 'max']].round(1).to_dict())
# Output:
# (569, 31)
# {1: 357, 0: 212}
# 0 0
# {'mean radius': {'min': 7.0, 'max': 28.1}, 'mean area': {'min': 143.5, 'max': 2501.0}}
`}

**Checklist.**
- **Units of observation.** Is a row a patient, a visit, a scan? Repeated rows from one unit need group splits (topic 1.2).
- **Target.** How was it measured, by whom, and when? A label recorded *after* the outcome cannot be predicted from data collected before it.
- **Class balance.** With 99% negatives, “always negative” scores 99% accuracy. Report a baseline.
- **Ranges and units.** Impossible values (negative ages, 999 used as “missing”) are common.
- **Scale differences.** “Mean area” is in the hundreds while “smoothness” is about 0.1; distance-based models need scaling (topic 2.4).
- **Correlated features.** Strongly correlated columns make coefficients unstable (Unit 3).
- **Leakage.** A feature that is a near-copy of the target, or only known after the event, gives suspiciously high scores.

**Plots.** Histograms per feature, a scatter matrix of a few features coloured by class, and a correlation heat map show most problems quickly (Unit 2 of Scientific Computing covers the plotting).

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
X, y = load_breast_cancer(return_X_y=True)
c = np.corrcoef(X, rowvar=False)
i, j = np.unravel_index(np.argmax(np.abs(c - np.eye(len(c)))), c.shape)
print(round(c[i, j], 3))
print(round(max(y.mean(), 1 - y.mean()), 3))   # accuracy of always predicting the majority
# Output:
# 0.998
# 0.627
`}

Radius, perimeter and area are almost perfectly correlated, as geometry says they must be. And a model must beat the majority-class baseline before it has learned anything.`,
    terms: [
      ['Exploratory data analysis', 'Summaries and plots that reveal the structure and problems of a dataset before modelling.'],
      ['Class imbalance', 'When one class is much rarer than another.'],
      ['Baseline', 'The score of a trivial predictor, such as always predicting the majority class.'],
      ['Sentinel value', 'A placeholder number (such as −1 or 999) that really means “missing”.'],
      ['Collinearity', 'Strong correlation between features.'],
      ['Target leakage', 'A feature that contains information about the target that would not be available at prediction time.'],
    ],
    math: [
      [r`\text{acc}_\text{baseline}=\max_k \frac{n_k}{n}`, 'Accuracy of always predicting the most common class.'],
      [r`r_{jk}=\frac{\operatorname{cov}(x_j,x_k)}{\sigma_j\sigma_k}`, 'Correlation between two features.'],
    ],
    example: {
      title: 'A suspicious feature',
      q: 'Predicting whether a patient will be readmitted, one feature, “number of follow-up calls”, gives 98% accuracy alone. What should you check?',
      a: r`When the feature is recorded. If follow-up calls are made because a patient was readmitted, the feature is a consequence of the target: leakage. At prediction time (discharge) it is unknown. Drop it or use only its value at discharge, and expect the true accuracy to be much lower.`,
    },
    pitfall: ['A dataset that loads without errors is clean.', 'Code that loads a file does not check meaning. Sentinel values, duplicated rows, mislabelled units and leaking columns all load fine.'],
    extension: ['Datasheets for datasets', 'Gebru et al. (2021) proposed that every dataset ship with a datasheet: why it was collected, by whom, how it was labelled, what it should not be used for. Writing one is a structured version of this topic’s checklist.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
y = np.array([0] * 950 + [1] * 50)
print(round(max(y.mean(), 1 - y.mean()), 2))
`}`, hint: 'Always predict the majority class.', num: 0.95, tol: 0, why: '950 of 1,000 are class 0: a 95% baseline.' },
      { p: `What does this print?

${py`
import pandas as pd
import numpy as np
df = pd.DataFrame({'age': [34, 999, 51, 28, 999, 45]})
df['age'] = df['age'].replace(999, np.nan)
print(df['age'].isna().sum() + df['age'].mean())
`}`, hint: '999 means missing; average the rest.', num: 41.5, tol: 0, why: 'Two missing values; the mean of 34, 51, 28, 45 is 39.5, so 2 + 39.5 = 41.5.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from sklearn.datasets import load_breast_cancer
import numpy as np
X, y = load_breast_cancer(return_X_y=True)
print(np.bincount(y)[0])
`}`, 212, 0, 'The breast-cancer data have 212 malignant (class 0) and 357 benign tumours.', 'Class counts'),
      nq('application', `What does this print?

${py`
import pandas as pd
df = pd.DataFrame({'id': [1, 2, 2, 3, 4, 4, 4], 'x': [5, 6, 6, 7, 8, 8, 9]})
print(int(df.duplicated().sum()))
`}`, 2, 0, 'Rows (2, 6) and (4, 8) are repeated: two duplicate rows. (4, 9) differs.', 'Duplicates'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
a = rng.normal(size=500)
b = 2 * a + rng.normal(0, 0.01, 500)
print(round(np.corrcoef(a, b)[0, 1], 3))
`}`, 1.0, 0.001, 'b is almost exactly 2a, so the correlation is essentially 1.', 'Collinearity'),
      mc('concept', 'Why report the majority-class baseline?', [
        ['A model is only useful if it beats what a trivial rule already achieves', 'Correct.'],
        ['It is the best possible score', 'It is the worst sensible score.'],
        ['It removes class imbalance', 'It only measures it.'],
        ['It is required by scikit-learn', 'It is good practice, not a requirement.'],
      ], 'Baselines calibrate scores.', 'Baselines'),
      mc('transfer', 'A sensor dataset has many readings of exactly 0.0 where neighbouring readings are around 20. What is the most likely explanation and response?', [
        ['0.0 is probably a missing-value code; treat those readings as missing', 'Correct.'],
        ['The sensor measured true zeros; keep them', 'Sudden jumps to exactly zero are suspicious.'],
        ['Delete the whole dataset', 'Overreaction.'],
        ['Scale the data and ignore it', 'Scaling does not fix wrong values.'],
      ], 'Look for sentinel values.', 'Data quality'),
      mc('interpretation', 'A fraud model gets 99.5% accuracy on data with 0.5% fraud. What is the first thing to ask?', [
        ['Does it catch any fraud, or does it just say “not fraud” every time?', 'Correct: the baseline is already 99.5%.'],
        ['Is 99.5% good enough?', 'Accuracy is uninformative here.'],
        ['Is the model overfitting?', 'Possible, but the baseline question comes first.'],
        ['Was the model trained long enough?', 'Not the first issue.'],
      ], 'Compare with the baseline; use recall and precision (Unit 5).', 'Imbalanced data', 3),
    ],
  },
  {
    id: 'ml-u2-2-2',
    title: 'Data Preprocessing',
    core: r`Raw data rarely go straight into a model. **Preprocessing** turns them into a numerical matrix the model can use: encoding categories, imputing missing values, scaling. Each of these steps **learns** something from data (a mean, a list of categories), so each must be fitted on the **training data only**.

**The leakage trap.** Scaling all the data before splitting uses test-set means and standard deviations during training. With many features and few examples, a more serious version, selecting features on all the data, can produce excellent scores on pure noise:

${py`
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)
X = rng.normal(size=(60, 5000))           # pure noise
y = rng.integers(0, 2, 60)                # random labels
X_sel = SelectKBest(f_classif, k=20).fit_transform(X, y)      # wrong: sees all labels
bad = cross_val_score(LogisticRegression(max_iter=1000), X_sel, y, cv=5).mean()
pipe = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression(max_iter=1000))
good = cross_val_score(pipe, X, y, cv=5).mean()                # right: refit in every fold
print(bad > 0.8, abs(good - 0.5) < 0.2)
# Output:
# True True
`}

The wrong version “learns” random labels. This mistake has appeared in published gene-expression studies (Ambroise and McLachlan, 2002).

**Pipelines.** A \`Pipeline\` chains preprocessing and the model into one estimator. \`fit\` fits every step on the training data; \`predict\` applies the fitted steps to new data. Cross-validation of a pipeline refits everything inside each fold, so nothing leaks.

**Different columns, different steps.** \`ColumnTransformer\` applies one pipeline to numerical columns and another to categorical ones:

${py`
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

df = pd.DataFrame({'age': [25, 40, 33, 51, 29, 60], 'city': ['A', 'B', 'A', 'C', 'B', 'C'],
                   'bought': [0, 1, 0, 1, 0, 1]})
pre = ColumnTransformer([('num', StandardScaler(), ['age']),
                         ('cat', OneHotEncoder(handle_unknown='ignore'), ['city'])])
model = Pipeline([('pre', pre), ('clf', LogisticRegression())]).fit(df[['age', 'city']], df['bought'])
print(model.named_steps['pre'].transform(df[['age', 'city']]).shape)
print(model.predict(pd.DataFrame({'age': [45], 'city': ['D']})))   # unseen city: all zeros
# Output:
# (6, 4)
# [1]
`}

**Encoding categories.**
- **One-hot encoding:** one 0/1 column per category. Safe for any model; many columns for many categories.
- **Ordinal encoding:** integers 0, 1, 2… Only sensible if the categories are ordered (small < medium < large), or for tree models.
- \`handle_unknown='ignore'\` makes a category unseen in training encode as all zeros instead of raising an error.`,
    terms: [
      ['Preprocessing', 'Transformations applied to raw data before the model: encoding, imputation, scaling, selection.'],
      ['Pipeline', 'An estimator that chains preprocessing steps and a final model, fitted together.'],
      ['ColumnTransformer', 'Applies different transformations to different columns and joins the results.'],
      ['One-hot encoding', 'One binary column per category value.'],
      ['Ordinal encoding', 'Categories mapped to integers, implying an order.'],
      ['Fit/transform', 'Learn a transformation’s parameters from data (fit), then apply it (transform).'],
    ],
    math: [
      [r`z=\frac{x-\mu_\text{train}}{\sigma_\text{train}}`, 'Standardising with training-set statistics, applied unchanged to test data.'],
      [r`\text{one-hot}(c_k)=e_k\in\{0,1\}^K`, 'Category k becomes the k-th unit vector.'],
    ],
    example: {
      title: 'Where is the leak?',
      q: 'A student imputes missing values with the column mean of the whole dataset, then splits into training and test sets, then trains. Is there leakage, and how much does it matter?',
      a: r`Yes: the test rows contributed to the means used for training. With a large dataset and few missing values the effect is small, but the habit is dangerous: with feature selection or target-based encodings, the same mistake can create a fake signal. Put the imputer in a pipeline and split first.`,
    },
    pitfall: ['Preprocessing is not part of the model.', 'It is. The scaling means, the category list and the selected features are learned parameters. They must be fitted on training data and shipped with the model.'],
    extension: ['Target encoding', 'For categories with thousands of values, each category can be replaced by the mean target in that category. This leaks badly unless computed out-of-fold; scikit-learn’s TargetEncoder does the cross-fitting internally (Micci-Barreca, 2001).'],
    checks: [
      { p: `What does this print?

${py`
from sklearn.preprocessing import OneHotEncoder
import numpy as np
enc = OneHotEncoder().fit(np.array([['red'], ['green'], ['blue'], ['green']]))
print(enc.transform([['green']]).toarray().sum() + len(enc.categories_[0]))
`}`, hint: 'One 1 in a row, and one column per distinct colour.', num: 4.0, tol: 0, why: 'Three categories; a row has exactly one 1: 1 + 3 = 4.' },
      { p: `What does this print?

${py`
import numpy as np
from sklearn.preprocessing import StandardScaler
tr = np.array([[2.0], [4.0], [6.0]])
sc = StandardScaler().fit(tr)
print(round(sc.transform([[8.0]])[0, 0], 3))
`}`, hint: 'Training mean 4, standard deviation √(8/3).', num: 2.449, tol: 0.001, why: '(8 − 4)/1.633 = 2.449.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import pandas as pd
from sklearn.preprocessing import OneHotEncoder
df = pd.DataFrame({'a': ['x', 'y', 'z', 'x'], 'b': ['p', 'q', 'p', 'p']})
print(OneHotEncoder().fit_transform(df).shape[1])
`}`, 5, 0, 'Column a has 3 values and column b has 2: five binary columns.', 'One-hot width'),
      nq('application', `What does this print?

${py`
from sklearn.preprocessing import OrdinalEncoder
enc = OrdinalEncoder(categories=[['small', 'medium', 'large']])
print(enc.fit_transform([['large'], ['small'], ['medium']]).sum())
`}`, 3.0, 0, 'large = 2, small = 0, medium = 1, sum 3.', 'Ordinal encoding'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
X = np.array([[1.0], [2.0], [3.0], [4.0]])
y = 3 * X[:, 0] + 1
m = make_pipeline(StandardScaler(), LinearRegression()).fit(X, y)
print(round(m.predict([[10.0]])[0], 3))
`}`, 31.0, 0.001, 'Scaling inside the pipeline is undone at prediction time: the model still predicts 3·10 + 1 = 31.', 'Pipelines'),
      mc('concept', 'Why must a scaler be fitted on the training set only?', [
        ['Its mean and standard deviation are learned parameters, and using test data to learn them leaks information', 'Correct.'],
        ['Test data cannot be scaled', 'They are scaled, with the training parameters.'],
        ['It is faster', 'Speed is not the reason.'],
        ['The test set has different units', 'It should have the same units.'],
      ], 'Fit on train, transform both.', 'Leakage in preprocessing'),
      mc('transfer', 'You have a “country” column with 190 values, and a linear model. What is a sound encoding?', [
        ['One-hot encoding (possibly grouping rare countries)', 'Correct.'],
        ['Integers 0–189 in alphabetical order', 'That implies a meaningless order and spacing.'],
        ['Drop the column always', 'It may carry useful signal.'],
        ['The length of the country’s name', 'Arbitrary and meaningless.'],
      ], 'Nominal categories need one-hot (or a careful target encoding).', 'Encoding'),
      mc('interpretation', 'Selecting the 20 best of 5,000 features on all data, then cross-validating, gives 90% accuracy on data later shown to be random noise. What happened?', [
        ['Feature selection saw the test folds’ labels, so the selected features fit the noise in them', 'Correct.'],
        ['The noise contains a real signal', 'It is random by construction.'],
        ['Cross-validation is broken', 'It is used wrongly, not broken.'],
        ['20 features are too few', 'The number is not the problem.'],
      ], 'Selection belongs inside the pipeline.', 'Selection bias', 3),
    ],
  },
  {
    id: 'ml-u2-2-3',
    title: 'Feature Engineering',
    core: r`A model can only use what its features show. **Feature engineering** builds new inputs that expose the structure of the problem, often with domain knowledge.

**A linear model cannot see a curve, unless a feature shows it.**

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(0)
x = rng.uniform(-3, 3, 200)
y = x ** 2 + rng.normal(0, 0.5, 200)
r2_raw = LinearRegression().fit(x[:, None], y).score(x[:, None], y)
X2 = np.column_stack([x, x ** 2])
r2_sq = LinearRegression().fit(X2, y).score(X2, y)
print(round(r2_raw, 2), round(r2_sq, 2))
# Output:
# 0.01 0.97
`}

**Common transformations.**
- **Logarithms** for positive, skewed quantities (incomes, concentrations, counts): they turn multiplicative effects into additive ones.
- **Ratios and differences:** body-mass index from weight and height; price per square metre.
- **Interactions:** $x_1x_2$ when the effect of one feature depends on another.
- **Binning:** age groups, when the effect is a step rather than a line (usually less efficient than a smooth curve).
- **Periodic features:** an hour of the day is a circle, not a line. 23:00 and 01:00 are close, but 23 and 1 are far apart. Encode it as $(\sin 2\pi h/24,\ \cos 2\pi h/24)$.

${py`
import numpy as np
h = np.array([23, 1, 12])
enc = np.column_stack([np.sin(2 * np.pi * h / 24), np.cos(2 * np.pi * h / 24)])
print(round(np.linalg.norm(enc[0] - enc[1]), 3), round(np.linalg.norm(enc[0] - enc[2]), 3))
# Output:
# 0.518 1.983
`}

**Features from text and signals.** A document can become word counts (a bag of words); a time series can become its mean, variance, slope and dominant frequency; an image, for classical models, its colour histograms and edge statistics. Deep learning learns such features automatically, given enough data.

**Feature selection.** Fewer, better features reduce variance and cost. Options: filter by a univariate test (inside a pipeline), penalise with the lasso (topic 3.3), or use model-based importance (topic 7.1). Always validate the effect; the best predictors for a population are not always the obvious ones.

**Domain knowledge beats brute force.** In physics problems the right dimensionless ratio can make a hard regression trivial; in medicine a clinically known score may outperform dozens of raw measurements.`,
    terms: [
      ['Feature engineering', 'Building new input variables from raw data so that structure is easier to learn.'],
      ['Interaction term', 'A product of features, letting the effect of one depend on another.'],
      ['Log transform', 'Replacing a positive skewed feature with its logarithm.'],
      ['Cyclical encoding', 'Representing a periodic variable by sine and cosine so its ends meet.'],
      ['Bag of words', 'Representing a text by counts of the words it contains.'],
      ['Feature selection', 'Choosing a subset of features to keep.'],
    ],
    math: [
      [r`(x_1,x_2)\mapsto(x_1,x_2,x_1x_2,x_1^2,x_2^2)`, 'Degree-2 polynomial features, including the interaction.'],
      [r`h\mapsto\big(\sin\tfrac{2\pi h}{24},\cos\tfrac{2\pi h}{24}\big)`, 'Hour of day on the unit circle.'],
    ],
    example: {
      title: 'Predicting bike rentals',
      q: 'Hourly bike rentals depend on the hour, the day of the week and the temperature, with morning and evening peaks on weekdays only. Which features would help a linear model?',
      a: r`Cyclical encodings of the hour (several harmonics capture two peaks); a weekday/weekend indicator; and interactions between the weekend indicator and the hour features, because the daily pattern differs on weekends. Temperature might enter with a squared term, since very hot weather also lowers rentals. A tree ensemble could find such interactions on its own; a linear model needs them written down.`,
    },
    pitfall: ['More features always help.', 'Each feature adds variance and a chance to fit noise. Useless features hurt k-NN especially, because they distort distances. Validate every addition.'],
    extension: ['Learned representations', 'Representation learning (Bengio et al., 2013) replaces hand-built features with ones learned from data, as deep networks do. The ideas of this topic remain: the network’s early layers build edges and textures, the analogue of engineered features.'],
    checks: [
      { p: `What does this print?

${py`
from sklearn.preprocessing import PolynomialFeatures
print(PolynomialFeatures(degree=2, include_bias=False).fit_transform([[2, 3]])[0].sum())
`}`, hint: 'Sum x₁, x₂, x₁², x₁x₂, x₂².', num: 24.0, tol: 0, why: 'The row is [2, 3, 4, 6, 9]; its sum is 24.' },
      { p: `What does this print?

${py`
import numpy as np
income = np.array([20e3, 40e3, 80e3, 160e3])
print(np.round(np.diff(np.log2(income)), 9).tolist().count(1.0))
`}`, hint: 'Each income doubles the last.', num: 3, tol: 0, why: 'On a log₂ scale the doublings become equal steps of 1: three of them.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from sklearn.preprocessing import PolynomialFeatures
print(PolynomialFeatures(degree=2, include_bias=False).fit_transform([[1, 2, 3]]).shape[1])
`}`, 9, 0, 'Three linear terms, three squares and three pairwise products: nine features.', 'Polynomial features'),
      nq('application', `What does this print?

${py`
import numpy as np
h = np.arange(24)
s, c = np.sin(2 * np.pi * h / 24), np.cos(2 * np.pi * h / 24)
print(round(np.hypot(s[0] - s[23], c[0] - c[23]), 3))
`}`, 0.261, 0.001, 'Midnight and 23:00 are neighbours on the circle: distance 2 sin(π/24) ≈ 0.261.', 'Cyclical features'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(1)
a, b = rng.uniform(0, 2, (2, 300))
y = a * b + rng.normal(0, 0.05, 300)
X1 = np.column_stack([a, b])
X2 = np.column_stack([a, b, a * b])
print(round(LinearRegression().fit(X2, y).score(X2, y) - LinearRegression().fit(X1, y).score(X1, y), 1))
`}`, 0.1, 0.05, 'The interaction term captures the product; R² rises by about 0.1 to almost 1.', 'Interactions'),
      mc('concept', 'Why log-transform a strongly right-skewed positive feature such as income?', [
        ['It makes multiplicative differences additive and reduces the pull of extreme values', 'Correct.'],
        ['It removes all outliers', 'It shrinks them; it does not remove them.'],
        ['Models cannot use large numbers', 'They can; the issue is the shape.'],
        ['It makes the feature categorical', 'It stays numerical.'],
      ], 'Logs for multiplicative scales.', 'Transforms'),
      mc('transfer', 'A model predicts heating demand from the day of the year (1–365). Demand on 31 December and 1 January is similar, but the model treats them as far apart. Fix?', [
        ['Encode the day as sine and cosine of 2π·day/365', 'Correct.'],
        ['Scale the day to 0–1', 'The ends are still far apart.'],
        ['One-hot encode all 365 days', 'Possible, but it discards smoothness and needs much data.'],
        ['Drop the feature', 'It carries real seasonal signal.'],
      ], 'Cyclical encoding.', 'Periodic features'),
      mc('interpretation', 'Adding 200 random-noise features to a k-nearest-neighbours model drops its validation accuracy from 92% to 70%. Why?', [
        ['The noise features dominate the distances, so “nearest” neighbours are no longer similar in the features that matter', 'Correct.'],
        ['k-NN cannot handle more than 100 features', 'There is no such limit.'],
        ['The noise features leaked the labels', 'Noise cannot leak labels.'],
        ['The model needs more training time', 'k-NN has no training time.'],
      ], 'Irrelevant features hurt distance-based models.', 'Feature relevance', 3),
    ],
  },
  {
    id: 'ml-u2-2-4',
    title: 'Missing Data and Scaling',
    core: r`**Missing values** must be handled before most models can run, and how they are handled can bias the results.

**Why data are missing matters** (Rubin, 1976):
- **MCAR** (missing completely at random): the chance of missingness is unrelated to anything. Dropping rows loses data but adds no bias.
- **MAR** (missing at random): missingness depends on *observed* variables (older patients skip a test more often). Imputation using those variables can correct it.
- **MNAR** (missing not at random): missingness depends on the missing value itself (people with high incomes leave the income field blank). No method fixes this without extra assumptions.

**Strategies.**
- **Drop rows** with missing values: simple, wasteful, biased unless MCAR.
- **Mean or median imputation:** fill with a training-set statistic. Shrinks variance and weakens correlations.
- **Model-based imputation** (k-NN, iterative regression): fills each value from the other features.
- **Missingness indicators:** add a 0/1 column “was missing”. The fact of missingness is often itself predictive.
- Some models (gradient-boosted trees in scikit-learn) accept missing values directly.

${py`
import numpy as np
from sklearn.impute import SimpleImputer
X = np.array([[1.0, 10.0], [np.nan, 20.0], [3.0, np.nan], [5.0, 40.0]])
imp = SimpleImputer(strategy='median', add_indicator=True).fit(X)
print(imp.transform(X).tolist())
# Output:
# [[1.0, 10.0, 0.0, 0.0], [3.0, 20.0, 1.0, 0.0], [3.0, 20.0, 0.0, 1.0], [5.0, 40.0, 0.0, 0.0]]
`}

**Scaling.** Features measured in different units have different numerical ranges. Models that use **distances** (k-NN, k-means, SVMs with RBF kernels), **gradients** (anything trained by gradient descent) or **penalties** (ridge, lasso) are sensitive to scale. Trees are not: a split on $x>3$ works the same as a split on $1000x>3000$.
- **Standardisation:** subtract the mean, divide by the standard deviation.
- **Min–max scaling:** map to [0, 1]. Sensitive to outliers.
- **Robust scaling:** subtract the median, divide by the interquartile range.

${py`
import numpy as np
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_wine(return_X_y=True)
raw = cross_val_score(KNeighborsClassifier(), X, y, cv=5).mean()
scaled = cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier()), X, y, cv=5).mean()
print(round(raw, 2), round(scaled, 2))
# Output:
# 0.69 0.95
`}

In the wine data, “proline” ranges up to about 1,700 while most features are below 10, so unscaled distances are almost entirely proline.`,
    terms: [
      ['MCAR', 'Missing completely at random: missingness unrelated to any variable.'],
      ['MAR', 'Missing at random: missingness explained by observed variables.'],
      ['MNAR', 'Missing not at random: missingness depends on the unobserved value itself.'],
      ['Imputation', 'Filling in missing values with estimates.'],
      ['Missingness indicator', 'A binary feature recording that a value was missing.'],
      ['Standardisation', 'Rescaling a feature to mean 0 and standard deviation 1.'],
    ],
    math: [
      [r`x'=\frac{x-\min}{\max-\min}`, 'Min–max scaling to [0, 1].'],
      [r`x'=\frac{x-\operatorname{median}}{Q_3-Q_1}`, 'Robust scaling by the interquartile range.'],
    ],
    example: {
      title: 'Why mean imputation weakens a correlation',
      q: 'Two features have correlation 0.8. Half the values of the second are missing completely at random and are filled with its mean. What happens to the correlation, and why?',
      a: r`It drops substantially. The imputed points all sit at the same value of the second feature, whatever their first feature is, so they add spread in one direction and none in the other. That flattens the relation. Model-based imputation, which predicts the missing value from the first feature, preserves the correlation far better.`,
    },
    pitfall: ['Missing values can just be dropped.', 'Dropping rows is unbiased only under MCAR. If sicker patients miss more tests, dropping them makes the data look healthier than the population.'],
    extension: ['Multiple imputation', 'A single imputed value hides uncertainty. Multiple imputation (Rubin, 1987) fills in several plausible values, analyses each completed dataset, and combines the results so that standard errors reflect the missing information.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
from sklearn.preprocessing import MinMaxScaler
print(MinMaxScaler().fit_transform([[10.0], [20.0], [50.0]]).ravel()[1].round(3))
`}`, hint: '(20 − 10)/(50 − 10).', num: 0.25, tol: 0.001, why: '10/40 = 0.25.' },
      { p: `What does this print?

${py`
import numpy as np
x = np.array([1.0, 2.0, np.nan, 4.0, np.nan])
print(round(np.nanmean(x) + np.isnan(x).sum(), 3))
`}`, hint: 'Mean of the observed values plus the number missing.', num: 4.333, tol: 0.001, why: 'Mean of 1, 2, 4 is 7/3 ≈ 2.333, plus 2 missing = 4.333.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.preprocessing import RobustScaler
x = np.array([[1.0], [2.0], [3.0], [4.0], [100.0]])
print(RobustScaler().fit_transform(x).ravel()[2])
`}`, 0.0, 0, 'The median is 3, so the middle value scales to 0; the outlier does not move the centre.', 'Robust scaling'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.impute import KNNImputer
X = np.array([[1.0, 2.0], [2.0, 4.0], [3.0, np.nan], [4.0, 8.0], [10.0, 20.0]])
print(KNNImputer(n_neighbors=2).fit_transform(X)[2, 1])
`}`, 6.0, 0, 'The two nearest rows by the first feature are x = 2 and x = 4, with values 4 and 8: their mean is 6.', 'k-NN imputation'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
a = rng.normal(size=2000)
b = 0.8 * a + 0.6 * rng.normal(size=2000)
miss = rng.random(2000) < 0.5
b_imp = np.where(miss, b[~miss].mean(), b)
print(round(np.corrcoef(a, b_imp)[0, 1], 1))
`}`, 0.6, 0.05, 'The true correlation is 0.8; mean imputation of half the values weakens it to about 0.6.', 'Mean imputation'),
      mc('concept', 'Which of these models does NOT need feature scaling?', [
        ['A decision tree', 'Correct: splits are unaffected by monotone rescaling.'],
        ['k-nearest neighbours', 'Distances depend on scale.'],
        ['Ridge regression', 'The penalty depends on coefficient sizes, which depend on scale.'],
        ['An SVM with an RBF kernel', 'The kernel uses distances.'],
      ], 'Trees are scale-invariant.', 'When to scale'),
      mc('transfer', 'In a survey, people with very high incomes often leave the income question blank. Which type of missingness is this, and what follows?', [
        ['MNAR; imputation from other variables will understate incomes, so state the limitation or model the missingness', 'Correct.'],
        ['MCAR; dropping rows is fine', 'Missingness depends on income itself.'],
        ['MAR; mean imputation fixes it', 'It depends on the unobserved value.'],
        ['It is not missing data', 'It is.'],
      ], 'Missing not at random.', 'Missingness mechanisms'),
      mc('interpretation', 'Adding a “cholesterol was missing” indicator improves a heart-risk model noticeably. What is the most plausible reason?', [
        ['Whether a test was ordered carries information about the patient', 'Correct: missingness is informative.'],
        ['The indicator leaks the label', 'Not necessarily; it reflects clinical decisions made before the outcome.'],
        ['Imputation was wrong', 'The indicator helps even with good imputation.'],
        ['Random chance', 'A noticeable, validated gain is unlikely to be chance.'],
      ], 'Missingness can be a signal.', 'Informative missingness', 3),
    ],
  },
];
