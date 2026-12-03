import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Machine Learning Units 7–8: ensembles; unsupervised learning.
 * Every code block and numeric answer is executed by
 * docs/verification/machine_learning_check.py.
 */
export const mlD: NoteSpec[] = [
  /* ---------------- Unit 7: Ensembles ---------------- */
  {
    id: 'ml-u7-7-1',
    title: 'Bagging and Random Forests',
    core: r`Deep decision trees have low bias and high variance (topic 4.3). Averaging many of them keeps the low bias and cuts the variance.

**Bagging** (bootstrap aggregating; Breiman, 1996): draw B **bootstrap samples** (n rows drawn with replacement), grow a deep tree on each, and average their predictions (or take a majority vote). If the trees’ errors were independent, averaging B of them would divide the variance by B. They are correlated, because they see similar data, so the gain is smaller:

$$\operatorname{Var}\big(\bar f\big)=\rho\sigma^2+\frac{1-\rho}{B}\sigma^2.$$

**Random forests** (Breiman, 2001) lower the correlation ρ: at every split, each tree may choose only among a random subset of the features (typically $\sqrt d$ for classification). Trees become more different, and the average better.

${py`
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import BaggingClassifier, RandomForestClassifier
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
models = {'tree': DecisionTreeClassifier(random_state=0),
          'bagging': BaggingClassifier(DecisionTreeClassifier(), n_estimators=200, random_state=0),
          'forest': RandomForestClassifier(n_estimators=200, random_state=0)}
for k, m in models.items():
    print(k, round(cross_val_score(m, X, y, cv=5).mean(), 3))
# Output:
# tree 0.917
# bagging 0.96
# forest 0.96
`}

**Out-of-bag error.** Each bootstrap sample leaves out about $(1-1/n)^n\approx e^{-1}\approx37\%$ of the rows. Predicting each row with only the trees that did not see it gives a free validation estimate:

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
rf = RandomForestClassifier(n_estimators=300, oob_score=True, random_state=0).fit(X, y)
print(round(rf.oob_score_, 3), round((1 - 1 / 569) ** 569, 3))
# Output:
# 0.965 0.368
`}

**Practical notes.**
- More trees never overfit in the usual sense; they only cost time. Stop when the OOB error levels off.
- The main settings are the number of features per split (\`max_features\`) and the minimum leaf size.
- Forests need no scaling and work well with default settings, which makes them a strong first model on tabular data (Fernández-Delgado et al., 2014).

**Feature importance.** The default “impurity decrease” importance is biased towards features with many possible split points, such as continuous or high-cardinality features, even when they are pure noise (Strobl et al., 2007). Prefer **permutation importance** on held-out data (topic 10.2).`,
    terms: [
      ['Ensemble', 'A model that combines the predictions of several models.'],
      ['Bootstrap sample', 'n rows drawn with replacement from n rows.'],
      ['Bagging', 'Averaging models fitted to bootstrap samples.'],
      ['Random forest', 'Bagged trees that consider a random subset of features at each split.'],
      ['Out-of-bag (OOB) estimate', 'Error measured on each row by the trees that did not train on it.'],
      ['Decorrelation', 'Making ensemble members more different so averaging removes more variance.'],
    ],
    math: [
      [r`\operatorname{Var}(\bar f)=\rho\sigma^2+\frac{1-\rho}{B}\sigma^2`, 'Variance of an average of B models with pairwise correlation ρ.'],
      [r`P(\text{row not drawn})=\big(1-\tfrac1n\big)^n\to e^{-1}\approx0.368`, 'The out-of-bag fraction.'],
    ],
    example: {
      title: 'Why decorrelation matters',
      q: 'Each tree has variance σ² = 1. With ρ = 0.6, what is the variance of the average of 500 trees? What if random feature selection lowers ρ to 0.2?',
      a: r`With ρ = 0.6: 0.6 + 0.4/500 ≈ 0.601. With ρ = 0.2: 0.2 + 0.8/500 ≈ 0.202. Adding trees beyond a few hundred barely helps; lowering the correlation cuts the variance threefold.`,
    },
    pitfall: ['Random-forest feature importances show which features matter.', 'Impurity-based importances favour features with many split points and split credit unpredictably among correlated features. Check with permutation importance on held-out data.'],
    extension: ['Extremely randomised trees', 'Extra-trees (Geurts et al., 2006) also pick split thresholds at random, increasing diversity further. They are faster to train and often as accurate as random forests.'],
    checks: [
      { p: 'Trees with variance 1 and pairwise correlation 0.3 are averaged. What is the variance of the average as the number of trees grows without limit?', hint: 'The second term vanishes.', num: 0.3, tol: 0, why: 'ρσ² = 0.3 remains.' },
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
n = 1000
left_out = [n - len(set(rng.integers(0, n, n).tolist())) for _ in range(200)]
print(round(np.mean(left_out) / n, 2))
`}`, hint: 'About e⁻¹ of the rows are not drawn.', num: 0.37, tol: 0.005, why: 'About 37% of rows are out of bag.' },
    ],
    qs: [
      nq('application', 'Twenty trees, each with variance 2 and pairwise correlation 0.5, are averaged. What is the variance of the average?', 1.05, 0.0005, '0.5 × 2 + 0.5 × 2 / 20 = 1 + 0.05 = 1.05.', 'Variance of an ensemble'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.ensemble import RandomForestClassifier
rng = np.random.default_rng(0)
X = np.column_stack([rng.integers(0, 2, 500), rng.random(500)])   # binary signal, continuous noise
y = (X[:, 0] + (rng.random(500) < 0.3)) % 2                       # 30% label noise
imp = RandomForestClassifier(n_estimators=200, random_state=0).fit(X, y).feature_importances_
print(int(imp[1] > 0.3))
`}`, 1, 0, 'The pure-noise continuous feature gets a large share of impurity importance, because deep trees split on it again and again to fit the noisy labels (1 means more than 0.3).', 'Biased importances'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
print(int(np.sqrt(X.shape[1])))
`}`, 5, 0, 'With 30 features, each split of a classification forest considers about √30 ≈ 5 of them.', 'max_features'),
      mc('concept', 'Why does a random forest restrict each split to a random subset of features?', [
        ['To make the trees less correlated, so averaging removes more variance', 'Correct.'],
        ['To make each tree more accurate', 'Each tree gets slightly worse.'],
        ['To speed up prediction', 'Prediction speed is similar.'],
        ['To select the best features', 'It is random, not selective.'],
      ], 'Decorrelation.', 'Random feature subsets'),
      mc('transfer', 'You need a quick, reliable first model for a tabular dataset with mixed feature types and no time to tune. Good choice?', [
        ['A random forest with default settings', 'Correct.'],
        ['A deep neural network', 'Needs tuning and usually loses on small tabular data.'],
        ['A single deep tree', 'High variance.'],
        ['k-NN without scaling', 'Distances would be dominated by one feature.'],
      ], 'Forests are robust defaults.', 'Choosing an ensemble'),
      mc('interpretation', 'The OOB accuracy of a forest is 0.94 and its 5-fold cross-validated accuracy is 0.95. What do you conclude?', [
        ['Both estimate generalisation and agree; OOB is a valid, cheaper estimate here', 'Correct.'],
        ['The forest is overfitting', 'Both are held-out estimates.'],
        ['OOB is biased upwards', 'It is if anything slightly pessimistic.'],
        ['One of them must be wrong', 'A 0.01 difference is within noise.'],
      ], 'OOB is a free validation estimate.', 'OOB error', 3),
    ],
  },
  {
    id: 'ml-u7-7-2',
    title: 'Boosting',
    core: r`**Boosting** builds an ensemble **sequentially**: each new model concentrates on what the current ensemble gets wrong. Bagging averages strong, unstable models to cut variance; boosting adds up weak, simple models (shallow trees) to cut bias.

**AdaBoost** (Freund and Schapire, 1997) reweights the training examples after each round, raising the weight of misclassified ones, and combines the weak classifiers with weights based on their accuracy.

**Gradient boosting** (Friedman, 2001) views boosting as gradient descent in function space. For squared loss, each new tree is fitted to the **residuals** of the current model, and added with a small **learning rate** (shrinkage) ν:

$$F_m(x)=F_{m-1}(x)+\nu\,h_m(x),\qquad h_m\approx y-F_{m-1}(x).$$

${py`
import numpy as np
from sklearn.tree import DecisionTreeRegressor
rng = np.random.default_rng(0)
x = rng.uniform(0, 6, 200)[:, None]
y = np.sin(x[:, 0]) + rng.normal(0, 0.1, 200)
F = np.full(200, y.mean())
for m in range(100):
    h = DecisionTreeRegressor(max_depth=2).fit(x, y - F)     # fit the residuals
    F += 0.1 * h.predict(x)
    if m in (0, 9, 99):
        print(m + 1, round(((y - F) ** 2).mean(), 4))
# Output:
# 1 0.4153
# 10 0.0941
# 100 0.0061
`}

For other losses (log loss for classification, absolute error), the tree is fitted to the negative gradient of the loss, the “pseudo-residuals”.

**Boosting can overfit.** Unlike bagging, more rounds keep reducing training error and eventually fit noise. Control it with a small learning rate (0.01–0.1), shallow trees (depth 2–6), subsampling rows (stochastic gradient boosting), and **early stopping** on a validation set.

${py`
from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score
X, y = load_breast_cancer(return_X_y=True)
m = HistGradientBoostingClassifier(learning_rate=0.1, max_iter=500, early_stopping=True, random_state=0)
print(round(cross_val_score(m, X, y, cv=5).mean(), 3))
print(m.fit(X, y).n_iter_ < 500)
# Output:
# 0.956
# True
`}

**In practice.** Histogram-based gradient boosting (LightGBM, XGBoost, scikit-learn’s \`HistGradientBoosting*\`) bins features to train quickly on millions of rows, handles missing values natively, and is the method that most often wins on tabular data (Chen and Guestrin, 2016; Grinsztajn et al., 2022). It needs more tuning than a random forest: learning rate, depth, number of rounds and regularisation interact.`,
    terms: [
      ['Boosting', 'Building an ensemble sequentially, each model correcting the current ensemble’s errors.'],
      ['Weak learner', 'A model only slightly better than chance, such as a shallow tree.'],
      ['AdaBoost', 'Boosting by reweighting misclassified examples.'],
      ['Gradient boosting', 'Boosting by fitting each new model to the negative gradient of the loss.'],
      ['Shrinkage (learning rate)', 'Scaling each new model’s contribution by ν < 1.'],
      ['Early stopping', 'Stopping when validation performance stops improving.'],
    ],
    math: [
      [r`F_m=F_{m-1}+\nu\,h_m,\quad h_m\approx-\frac{\partial L(y,F)}{\partial F}\Big|_{F_{m-1}}`, 'The gradient-boosting update.'],
      [r`\alpha_m=\tfrac12\ln\frac{1-\varepsilon_m}{\varepsilon_m}`, 'AdaBoost weight of a weak classifier with weighted error ε_m.'],
    ],
    example: {
      title: 'One round by hand',
      q: 'Targets are 3, 5 and 10. The model starts at their mean. A tree fitted to the residuals predicts them exactly. With learning rate 0.5, what are the new predictions?',
      a: r`Mean 6, residuals −3, −1, 4. Adding half of each: 6 − 1.5 = 4.5, 6 − 0.5 = 5.5, 6 + 2 = 8. Each round closes half the gap; small steps make the ensemble less likely to chase noise.`,
    },
    pitfall: ['More boosting rounds always help, like more trees in a forest.', 'Boosting keeps fitting the training data and eventually fits noise. Use early stopping or choose the number of rounds by validation.'],
    extension: ['Why boosting works', 'Schapire (1990) proved that any weak learner slightly better than chance can be boosted into an arbitrarily accurate one, answering a question in learning theory. Later analysis linked AdaBoost to minimising an exponential loss and to growing margins.'],
    checks: [
      { p: 'An AdaBoost weak classifier has weighted error 0.2. What is its weight α = ½ ln((1 − ε)/ε), to three decimals?', hint: '½ ln 4.', num: 0.693, tol: 0.0005, why: '½ ln 4 = ln 2 ≈ 0.693.' },
      { p: `What does this print?

${py`
y = [3.0, 5.0, 10.0]
F = [sum(y) / 3] * 3
F = [f + 0.5 * (t - f) for f, t in zip(F, y)]
print(F[2])
`}`, hint: 'The worked example.', num: 8.0, tol: 0, why: '6 + 0.5 × 4 = 8.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
y, F, nu = 10.0, 0.0, 0.3
for _ in range(5):
    F += nu * (y - F)            # a perfect weak learner on one point
print(round(F, 3))
`}`, 8.319, 0.001, 'Each round closes 30% of the remaining gap: F = 10(1 − 0.7⁵) ≈ 8.319.', 'Shrinkage'),
      nq('application', 'An AdaBoost weak learner has weighted error exactly 0.5. What weight α does it receive?', 0, 0, '½ ln(0.5/0.5) = 0: a coin-flip learner contributes nothing.', 'AdaBoost weights'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
rng = np.random.default_rng(1)
x = rng.uniform(0, 6, 300)[:, None]; y = np.sin(x[:, 0]) + rng.normal(0, 0.3, 300)
xv = rng.uniform(0, 6, 300)[:, None]; yv = np.sin(xv[:, 0]) + rng.normal(0, 0.3, 300)
m = GradientBoostingRegressor(n_estimators=2000, learning_rate=0.1, max_depth=3, random_state=0).fit(x, y)
val = [((p - yv) ** 2).mean() for p in m.staged_predict(xv)]
print(int(np.argmin(val) + 1 < 500) + int(val[-1] > min(val)))
`}`, 2, 0, 'Validation error bottoms out within the first few hundred rounds and is higher after 2,000: both tests hold, 1 + 1 = 2.', 'Boosting overfits'),
      mc('concept', 'Which statement contrasts bagging and boosting correctly?', [
        ['Bagging averages independent strong models to cut variance; boosting adds weak models sequentially to cut bias', 'Correct.'],
        ['Both fit models in parallel', 'Boosting is sequential.'],
        ['Boosting uses bootstrap samples, bagging does not', 'The reverse, mostly.'],
        ['Bagging reduces bias, boosting variance', 'The reverse.'],
      ], 'Variance versus bias.', 'Bagging versus boosting'),
      mc('transfer', 'A gradient-boosting model’s validation loss drops for 300 rounds and rises after. You trained 3,000 rounds. What should you do?', [
        ['Use early stopping, keeping about 300 rounds', 'Correct.'],
        ['Train 30,000 rounds', 'Overfits further.'],
        ['Raise the learning rate', 'That overfits sooner.'],
        ['Switch to deeper trees', 'Usually overfits more.'],
      ], 'Stop where validation is best.', 'Early stopping'),
      mc('interpretation', 'Lowering the learning rate from 0.1 to 0.01 makes the best validation score slightly better but needs ten times as many rounds. Why?', [
        ['Smaller steps follow the loss more carefully and regularise, at the cost of more rounds', 'Correct.'],
        ['A lower rate means less bias', 'It is about step size, not model class.'],
        ['It is a coincidence', 'This trade-off is typical.'],
        ['Lower rates prevent all overfitting', 'They delay it.'],
      ], 'Shrinkage trades time for accuracy.', 'Learning rate', 3),
    ],
  },
  /* ---------------- Unit 8: Unsupervised Learning ---------------- */
  {
    id: 'ml-u8-8-1',
    title: 'k-Means Clustering',
    core: r`**k-means** (Lloyd, 1982; MacQueen, 1967) splits data into k clusters, each represented by its centre, by minimising the **inertia**: the sum of squared distances from points to their cluster centres.

**Lloyd’s algorithm** alternates two steps until nothing changes:
1. **Assign** each point to its nearest centre.
2. **Update** each centre to the mean of its points.

Each step can only lower the inertia, so the algorithm converges, but to a **local** minimum that depends on the starting centres. Run it several times (\`n_init\`) and keep the best; the **k-means++** start spreads initial centres out and helps (Arthur and Vassilvitskii, 2007).

${py`
import numpy as np
def kmeans(X, k, rng, iters=50):
    C = X[rng.choice(len(X), k, replace=False)]
    for _ in range(iters):
        lab = ((X[:, None, :] - C[None]) ** 2).sum(-1).argmin(1)
        C = np.array([X[lab == j].mean(0) for j in range(k)])
    return C, lab, ((X - C[lab]) ** 2).sum()

rng = np.random.default_rng(0)
X = np.r_[rng.normal((0, 0), 0.5, (50, 2)), rng.normal((4, 0), 0.5, (50, 2)), rng.normal((2, 3), 0.5, (50, 2))]
runs = [kmeans(X, 3, rng) for _ in range(10)]
C, lab, inertia = min(runs, key=lambda r: r[2])
print((np.round(C[np.argsort(C[:, 0])], 1) + 0.0).tolist(), round(inertia, 1))
print(round(max(r[2] for r in runs), 1))
# Output:
# [[0.0, 0.1], [1.8, 3.0], [3.9, 0.0]] 75.6
# 453.4
`}

The best of ten random starts finds the three true centres, (0, 0), (2, 3) and (4, 0). The worst start is stuck in a local minimum with six times the inertia.

**Choosing k.** Inertia always falls as k grows (k = n gives zero). Look for an **elbow** where it stops falling steeply, or use the **silhouette** score: for each point, $(b-a)/\max(a,b)$, where a is its mean distance to its own cluster and b to the nearest other cluster (Rousseeuw, 1987). Values near 1 mean well separated.

${py`
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
X, _ = make_blobs(n_samples=400, centers=4, cluster_std=0.8, random_state=1)
for k in (2, 3, 4, 5, 6):
    km = KMeans(k, n_init=10, random_state=0).fit(X)
    print(k, round(km.inertia_), round(silhouette_score(X, km.labels_), 2))
# Output:
# 2 2664 0.73
# 3 1226 0.63
# 4 491 0.7
# 5 440 0.61
# 6 392 0.55
`}

The inertia curve bends at k = 4, the number of blobs used to make these data, but the silhouette slightly prefers k = 2, because two pairs of blobs lie close together. Criteria can disagree; look at the data and ask what grouping is useful.

**What k-means assumes.** It finds compact, roughly spherical clusters of similar size, because it uses Euclidean distance to a centre. It fails on elongated, nested or very unequal clusters, and is sensitive to feature scaling and outliers. Gaussian mixtures (topic 8.3) relax the shape assumption; density-based methods such as DBSCAN find arbitrary shapes.

**Uses beyond clustering.** Centres can compress data (vector quantisation: an image with 16 colours), or serve as features for another model.`,
    terms: [
      ['k-means', 'Clustering that assigns points to the nearest of k centres and moves centres to cluster means.'],
      ['Centroid', 'The mean of the points in a cluster.'],
      ['Inertia', 'The total squared distance from points to their assigned centres.'],
      ['k-means++', 'An initialisation that spreads starting centres apart.'],
      ['Elbow method', 'Choosing k where the inertia curve bends.'],
      ['Silhouette score', 'A per-point measure of how much closer a point is to its own cluster than to the next one.'],
    ],
    math: [
      [r`\min_{C,\,z}\ \sum_{i=1}^n\lVert x_i-c_{z_i}\rVert^2`, 'The k-means objective (inertia).'],
      [r`s(i)=\frac{b(i)-a(i)}{\max\{a(i),b(i)\}}\in[-1,1]`, 'The silhouette of point i.'],
    ],
    example: {
      title: 'One step by hand',
      q: 'Points on a line: 1, 2, 3, 10, 11, 12. Starting centres are 1 and 2. Run Lloyd’s algorithm.',
      a: r`Assign: 1 → centre 1; 2, 3, 10, 11, 12 → centre 2. Update: centres 1 and 9.6. Assign: 1, 2, 3 are nearer 1 (2 is 1 from 1, 7.6 from 9.6); 10, 11, 12 → 9.6. Update: centres 2 and 11. Assign again: nothing changes. Converged, with inertia 4.`,
    },
    pitfall: ['k-means found three clusters, so the data have three groups.', 'k-means returns k clusters whatever the data: even uniform noise is split into k pieces. Check with silhouette scores, stability across runs, and domain sense.'],
    extension: ['k-means as EM', 'k-means is the limit of EM for a Gaussian mixture with equal, spherical, shrinking variances: soft assignments become hard (topic 8.3).'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
X = np.array([1, 2, 3, 10, 11, 12.0])
C = np.array([1.0, 2.0])
for _ in range(5):
    lab = np.abs(X[:, None] - C).argmin(1)
    C = np.array([X[lab == j].mean() for j in range(2)])
print(((X - C[lab]) ** 2).sum())
`}`, hint: 'The worked example.', num: 4.0, tol: 0, why: 'Clusters {1, 2, 3} and {10, 11, 12}: inertia 2 + 2 = 4.' },
      { p: 'A point has mean distance 2 to its own cluster and 5 to the nearest other cluster. What is its silhouette value?', hint: '(b − a)/max(a, b).', num: 0.6, tol: 0, why: '(5 − 2)/5 = 0.6.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.cluster import KMeans
rng = np.random.default_rng(0)
X = rng.random((300, 2))
print(round(KMeans(n_clusters=300, n_init=1, random_state=0).fit(X).inertia_, 6))
`}`, 0.0, 0, 'With one cluster per point every point is its own centre: inertia 0. Inertia alone cannot choose k.', 'Inertia and k'),
      nq('application', `What does this print?

${py`
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
X, _ = make_blobs(n_samples=400, centers=4, cluster_std=0.8, random_state=7)
s = {k: silhouette_score(X, KMeans(k, n_init=10, random_state=0).fit_predict(X)) for k in range(2, 8)}
print(max(s, key=s.get))
`}`, 4, 0, 'Here the silhouette peaks at k = 4, the number of blobs used to make the data.', 'Choosing k'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_moons
from sklearn.metrics import adjusted_rand_score
X, y = make_moons(400, noise=0.05, random_state=0)
print(round(adjusted_rand_score(y, KMeans(2, n_init=10, random_state=0).fit_predict(X)), 1))
`}`, 0.3, 0.05, 'k-means cuts the two interleaved moons with a straight boundary, so it agrees poorly with the true groups (adjusted Rand index well below 1).', 'Non-spherical clusters'),
      mc('concept', 'Why can k-means end in a poor solution?', [
        ['Lloyd’s algorithm only finds a local minimum, which depends on the starting centres', 'Correct; use several starts.'],
        ['It never converges', 'It always converges.'],
        ['It uses the wrong distance in every case', 'Euclidean distance suits compact clusters.'],
        ['It ignores the data', 'It does not.'],
      ], 'Local minima.', 'Initialisation'),
      mc('transfer', 'Customer data have “age” (20–80) and “annual spend” (0–100,000). k-means makes clusters that differ only in spend. Fix?', [
        ['Standardise the features before clustering', 'Correct.'],
        ['Use more clusters', 'The distance is still dominated by spend.'],
        ['Use fewer iterations', 'Unrelated.'],
        ['Drop age', 'That makes it worse.'],
      ], 'Distances need comparable scales.', 'Scaling for clustering'),
      mc('interpretation', 'Silhouette scores for k = 2–6 are 0.21, 0.23, 0.22, 0.20, 0.19. What does this suggest?', [
        ['There is no clear cluster structure; any choice of k is weakly supported', 'Correct.'],
        ['k = 3 is clearly right', 'The differences are tiny and the values low.'],
        ['k-means failed to converge', 'Not implied.'],
        ['The data have exactly six clusters', 'Nothing supports that.'],
      ], 'Low, flat silhouettes mean weak structure.', 'Reading silhouettes', 3),
    ],
  },
  {
    id: 'ml-u8-8-2',
    title: 'Hierarchical Clustering',
    core: r`**Agglomerative hierarchical clustering** starts with every point as its own cluster and repeatedly merges the two closest clusters until one remains. The merge history is a tree, the **dendrogram**: cutting it at a height gives a flat clustering, and different heights give different numbers of clusters, so k need not be chosen in advance.

**Linkage** defines the distance between clusters:
- **Single:** the closest pair of points. Finds long, chained clusters; sensitive to noise bridges.
- **Complete:** the farthest pair. Compact clusters of similar diameter.
- **Average** (UPGMA): the mean of all pairwise distances. A compromise, common in biology (Sokal and Michener, 1958).
- **Ward:** the merge that increases total within-cluster variance least (Ward, 1963). Similar in spirit to k-means.

${py`
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster
X = np.array([[0.0], [1.0], [5.0], [6.0], [15.0]])
Z = linkage(X, method='single')
print(Z[:, 2].tolist())                 # merge heights
print(fcluster(Z, t=2, criterion='maxclust').tolist())
print(fcluster(Z, t=3, criterion='maxclust').tolist())
# Output:
# [1.0, 1.0, 4.0, 9.0]
# [1, 1, 1, 1, 2]
# [1, 1, 2, 2, 3]
`}

The merges happen at heights 1, 1, 4 and 9: first {0, 1} and {5, 6}, then those two pairs, then the outlier 15. Cutting into two clusters isolates the outlier; into three, separates the pairs.

**Linkage changes the answer.**

${py`
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster
from sklearn.datasets import make_moons
from sklearn.metrics import adjusted_rand_score
X, y = make_moons(200, noise=0.04, random_state=0)
for method in ('single', 'complete', 'average', 'ward'):
    lab = fcluster(linkage(X, method=method), t=2, criterion='maxclust')
    print(method, round(adjusted_rand_score(y, lab), 2))
# Output:
# single 1.0
# complete 0.25
# average 0.32
# ward 0.28
`}

Single linkage follows the chains of each moon and recovers them exactly; the others prefer compact groups and cut across.

**Cost.** Standard algorithms need all pairwise distances: $O(n^2)$ memory, which limits them to tens of thousands of points.

**Uses.** Dendrograms are standard for gene-expression heat maps, phylogenetic trees (UPGMA was designed for them) and document taxonomies. The tree itself can be the result: it shows nested structure that a flat clustering hides.`,
    terms: [
      ['Agglomerative clustering', 'Clustering that merges the closest clusters step by step.'],
      ['Dendrogram', 'A tree diagram of the merges, with heights showing the merge distances.'],
      ['Single linkage', 'Cluster distance = the closest pair of points.'],
      ['Complete linkage', 'Cluster distance = the farthest pair of points.'],
      ['Average linkage (UPGMA)', 'Cluster distance = the mean pairwise distance.'],
      ['Ward linkage', 'Merging to minimise the increase in within-cluster variance.'],
    ],
    math: [
      [r`d_\text{single}(A,B)=\min_{a\in A,b\in B}d(a,b),\quad d_\text{complete}=\max_{a,b}d(a,b)`, 'Single and complete linkage.'],
      [r`d_\text{avg}(A,B)=\frac1{|A||B|}\sum_{a\in A}\sum_{b\in B}d(a,b)`, 'Average linkage.'],
    ],
    example: {
      title: 'Complete linkage by hand',
      q: 'Points 0, 1, 5, 6 and 15 on a line. With complete linkage, what is the height of the merge of {0, 1} with {5, 6}?',
      a: r`Complete linkage uses the farthest pair: 0 and 6, distance 6. (Single linkage would use 1 and 5, distance 4.) Then {0, 1, 5, 6} joins 15 at height 15, the distance from 0 to 15.`,
    },
    pitfall: ['A dendrogram shows the true hierarchy in the data.', 'Every dataset, even uniform noise, produces a dendrogram. Its shape depends heavily on the linkage. Judge the structure by merge heights (big jumps suggest real clusters) and by stability under resampling.'],
    extension: ['Cophenetic correlation', 'The height at which two points first join is their cophenetic distance. Its correlation with the original distances measures how faithfully the tree represents the data (scipy.cluster.hierarchy.cophenet).'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
from scipy.cluster.hierarchy import linkage
X = np.array([[0.0], [1.0], [5.0], [6.0], [15.0]])
print(linkage(X, method='complete')[2, 2])
`}`, hint: 'The third merge joins {0, 1} and {5, 6}.', num: 6.0, tol: 0, why: 'Farthest pair 0 and 6: height 6.' },
      { p: 'How many merges does agglomerative clustering perform on 50 points?', hint: 'Each merge reduces the number of clusters by one.', num: 49, tol: 0, why: 'From 50 clusters to 1 takes 49 merges.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.cluster.hierarchy import linkage
X = np.array([[0.0], [2.0], [3.0]])
print(linkage(X, method='average')[1, 2])
`}`, 2.5, 0, 'First 2 and 3 merge (distance 1). Then 0 joins them at the mean of 2 and 3: 2.5.', 'Average linkage'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.spatial.distance import pdist
print(len(pdist(np.zeros((1000, 2)))))
`}`, 499500, 0, 'A thousand points have 1000 × 999 / 2 = 499,500 pairwise distances.', 'Memory cost'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster
X = np.array([[0.0], [1.0], [2.0], [3.0], [10.0], [11.0]])
print(len(set(fcluster(linkage(X, 'single'), t=2.5, criterion='distance').tolist())))
`}`, 2, 0, 'Cutting at height 2.5 separates the chain 0–3 from the pair 10–11: two clusters.', 'Cutting the tree'),
      mc('concept', 'What is an advantage of hierarchical clustering over k-means?', [
        ['It gives clusterings for every number of clusters at once, as a tree', 'Correct.'],
        ['It is faster on large data', 'It is slower.'],
        ['It always finds the true clusters', 'No method does.'],
        ['It needs no distance measure', 'It needs distances and a linkage.'],
      ], 'The whole hierarchy.', 'Dendrograms'),
      mc('transfer', 'You want clusters that follow long, curved bands of points. Which linkage is most likely to work?', [
        ['Single linkage', 'Correct: it chains along nearby points.'],
        ['Complete linkage', 'It prefers compact clusters.'],
        ['Ward linkage', 'It prefers compact, k-means-like clusters.'],
        ['Any linkage gives the same result', 'They differ greatly.'],
      ], 'Single linkage follows chains.', 'Choosing a linkage'),
      mc('interpretation', 'A dendrogram’s merge heights rise slowly from 0.1 to 0.5 and then jump to 4.0 for the last two merges. What does this suggest?', [
        ['About three well-separated groups', 'Correct: the large jumps join distinct clusters.'],
        ['No structure at all', 'The jump is strong evidence of structure.'],
        ['As many clusters as points', 'The early merges are tight.'],
        ['The linkage is wrong', 'Not implied.'],
      ], 'Big jumps mark real clusters.', 'Reading dendrograms', 3),
    ],
  },
  {
    id: 'ml-u8-8-3',
    title: 'Gaussian Mixtures and EM',
    core: r`A **Gaussian mixture model** (GMM) says each point was generated by first choosing a component $k$ with probability $\pi_k$, then drawing from a normal distribution $\mathcal N(\mu_k,\Sigma_k)$:

$$p(x)=\sum_{k=1}^K\pi_k\,\mathcal N(x\mid\mu_k,\Sigma_k).$$

Unlike k-means, clusters can be elliptical and of different sizes, and each point gets **soft** membership probabilities. The model is also a density estimate.

**Expectation–maximisation** (Dempster, Laird and Rubin, 1977) fits it by alternating:
- **E-step:** compute each point’s **responsibilities**, the posterior probability $r_{ik}$ that component k generated point i.
- **M-step:** re-estimate $\pi_k$, $\mu_k$ and $\Sigma_k$ as responsibility-weighted proportions, means and covariances.

Each iteration cannot decrease the likelihood. Like k-means, EM finds a local optimum, so several starts are used.

${py`
import numpy as np
from scipy.stats import norm
rng = np.random.default_rng(0)
x = np.r_[rng.normal(-2, 1, 300), rng.normal(3, 0.5, 200)]
pi, mu, sd = np.array([0.5, 0.5]), np.array([-1.0, 1.0]), np.array([1.0, 1.0])
for _ in range(100):
    dens = pi * norm.pdf(x[:, None], mu, sd)          # E-step
    r = dens / dens.sum(1, keepdims=True)
    nk = r.sum(0)                                      # M-step
    pi, mu = nk / len(x), (r * x[:, None]).sum(0) / nk
    sd = np.sqrt((r * (x[:, None] - mu) ** 2).sum(0) / nk)
print(np.round(pi, 2), np.round(mu, 2), np.round(sd, 2))
# Output:
# [0.6 0.4] [-2.01  3.01] [1.05 0.47]
`}

EM recovers the mixing proportions (0.6, 0.4), means (−2, 3) and spreads (1, 0.5).

**Choosing K and the covariance type.** More components always raise the training likelihood, so compare models with **BIC** (topic 7.3 of Scientific Computing) or held-out likelihood. Covariances can be full, diagonal, tied or spherical, trading flexibility for parameters.

${py`
from sklearn.datasets import make_blobs
from sklearn.mixture import GaussianMixture
X, _ = make_blobs(n_samples=600, centers=3, cluster_std=[0.5, 1.0, 1.5], random_state=2)
bic = {k: GaussianMixture(k, n_init=3, random_state=0).fit(X).bic(X) for k in range(1, 7)}
print(min(bic, key=bic.get))
# Output:
# 3
`}

**Pitfalls of maximum likelihood.** A component can shrink onto a single point, its variance going to zero and its likelihood to infinity. Implementations add a small value to every variance (\`reg_covar\`) to prevent this.

**EM is general.** The same E/M alternation fits any model with hidden variables: hidden Markov models, missing data, topic models. The E-step fills in what is hidden with its expected value; the M-step fits as if everything were observed.`,
    terms: [
      ['Mixture model', 'A density that is a weighted sum of component densities.'],
      ['Responsibility', 'The posterior probability that a component generated a given point.'],
      ['EM algorithm', 'Alternating expected assignments (E) and parameter re-estimation (M) to maximise likelihood with hidden variables.'],
      ['Latent variable', 'An unobserved variable, such as which component generated a point.'],
      ['Soft clustering', 'Assigning each point a probability for each cluster.'],
      ['BIC', 'Bayesian information criterion: −2 log-likelihood plus a penalty of (parameters × log n).'],
    ],
    math: [
      [r`r_{ik}=\frac{\pi_k\mathcal N(x_i\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_i\mid\mu_j,\Sigma_j)}`, 'E-step: responsibilities.'],
      [r`\pi_k=\frac{N_k}{n},\quad \mu_k=\frac1{N_k}\sum_ir_{ik}x_i,\quad N_k=\sum_ir_{ik}`, 'M-step: weighted proportions and means.'],
    ],
    example: {
      title: 'A responsibility by hand',
      q: 'Two equally weighted components, N(0, 1) and N(4, 1). What is the responsibility of the second component for x = 3?',
      a: r`Densities are proportional to $e^{-9/2}$ and $e^{-1/2}$. The responsibility is $\frac{e^{-1/2}}{e^{-9/2}+e^{-1/2}}=\frac1{1+e^{-4}}\approx0.982$.`,
    },
    pitfall: ['A higher likelihood means a better mixture.', 'Adding components always raises the training likelihood, and a degenerate component can make it infinite. Use BIC or held-out likelihood, and regularise the covariances.'],
    extension: ['Why EM increases the likelihood', 'EM maximises a lower bound on the log-likelihood (the evidence lower bound) that touches it at the current parameters. Raising the bound raises the likelihood. The same bound, with approximate posteriors, is the basis of variational inference.'],
    checks: [
      { p: `What does this print?

${py`
import math
print(round(1 / (1 + math.exp(-4)), 3))
`}`, hint: 'The worked example.', num: 0.982, tol: 0.001, why: 'Responsibility ≈ 0.982.' },
      { p: 'Responsibilities of component 1 for four points are 0.9, 0.8, 0.1 and 0.2. What is the M-step mixing weight π₁?', hint: 'Average the responsibilities.', num: 0.5, tol: 0, why: '(0.9 + 0.8 + 0.1 + 0.2)/4 = 0.5.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([0.0, 1.0, 5.0, 6.0])
r = np.array([0.9, 0.9, 0.1, 0.1])
print(round((r * x).sum() / r.sum(), 3))
`}`, 1.0, 0.001, 'The weighted mean is (0 + 0.9 + 0.5 + 0.6)/2 = 1.0.', 'M-step means'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.mixture import GaussianMixture
rng = np.random.default_rng(0)
X = np.r_[rng.normal(0, 1, (200, 2)), rng.normal(6, 1, (200, 2))]
g = GaussianMixture(2, random_state=0).fit(X)
print(round(g.predict_proba([[3.0, 3.0]]).max(), 1))
`}`, 0.6, 0.05, 'A point midway between the two components is shared between them: its larger responsibility is only about 0.6.', 'Soft assignments'),
      nq('application', 'A Gaussian mixture in 2 dimensions has 3 components with full covariances. How many free parameters does it have? (Weights: K − 1; each mean: 2; each covariance: 3.)', 17, 0, '2 + 3 × 2 + 3 × 3 = 17.', 'Counting parameters'),
      mc('concept', 'How does a GMM differ from k-means?', [
        ['It allows elliptical clusters of different sizes and gives soft memberships', 'Correct.'],
        ['It needs no choice of K', 'K must still be chosen.'],
        ['It always finds the global optimum', 'EM finds local optima.'],
        ['It cannot be used for density estimation', 'It is a density model.'],
      ], 'Shapes and soft assignments.', 'GMM versus k-means'),
      mc('transfer', 'Heights of adults form one broad, two-humped distribution. You want each person’s probability of belonging to each hump. Which method?', [
        ['A two-component Gaussian mixture fitted by EM', 'Correct.'],
        ['k-means with k = 2', 'Hard assignments only.'],
        ['Hierarchical clustering', 'No probabilities.'],
        ['PCA', 'Not a clustering method.'],
      ], 'Soft clustering.', 'Using mixtures'),
      mc('interpretation', 'During EM, one component’s variance shrinks towards zero and the log-likelihood shoots up. What has happened?', [
        ['The component collapsed onto a single point: a degenerate solution, not a better model', 'Correct; regularise the covariance.'],
        ['The model found a real cluster', 'One point is not a cluster.'],
        ['EM converged to the global optimum', 'The likelihood is unbounded here; this is a singularity.'],
        ['The data are not Gaussian', 'Not the cause.'],
      ], 'Likelihood singularities.', 'Degenerate solutions', 3),
    ],
  },
  {
    id: 'ml-u8-8-4',
    title: 'Principal Component Analysis',
    core: r`**Principal component analysis** (Pearson, 1901; Hotelling, 1933) finds the directions along which the data vary most. The first principal component is the unit vector $v_1$ that maximises the variance of the projections $Xv_1$; each later component does the same, orthogonal to the earlier ones.

**Computation.** Centre the data (subtract the column means). Then the components are the eigenvectors of the covariance matrix $\frac1{n-1}X^\top X$, and their variances the eigenvalues. Equivalently, take the singular value decomposition $X=U\Sigma V^\top$: the columns of $V$ are the components and $\sigma_k^2/(n-1)$ the variances.

${py`
import numpy as np
from sklearn.decomposition import PCA
rng = np.random.default_rng(0)
z = rng.normal(size=500)
X = np.column_stack([z, 2 * z + rng.normal(0, 0.3, 500), rng.normal(0, 0.5, 500)])
Xc = X - X.mean(0)
U, S, Vt = np.linalg.svd(Xc, full_matrices=False)
var = S ** 2 / (len(X) - 1)
print(np.round(var / var.sum(), 3))
p = PCA().fit(X)
print(np.round(p.explained_variance_ratio_, 3), np.allclose(np.abs(p.components_), np.abs(Vt)))
# Output:
# [0.951 0.047 0.003]
# [0.951 0.047 0.003] True
`}

One direction carries almost all the variance: the three measurements are mostly one underlying quantity.

**Using PCA.**
- **Dimensionality reduction:** keep the first k components, chosen so that, say, 95% of the variance is explained, or by cross-validating a downstream model.
- **Visualisation:** plot the first two components.
- **Denoising and compression:** reconstruct from k components, $\hat X=XV_kV_k^\top$ (plus the mean).
- **Decorrelation:** components are uncorrelated, which helps collinear regressions.

${py`
import numpy as np
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
X, _ = load_digits(return_X_y=True)          # 8x8 images: 64 features
p = PCA().fit(X)
k = int(np.searchsorted(np.cumsum(p.explained_variance_ratio_), 0.95) + 1)
print(X.shape[1], k)
# Output:
# 64 29
`}

**Scale first.** PCA finds directions of large variance, so a feature measured in large units dominates. Standardise unless all features share units (pixel intensities do).

**Limits.** PCA is linear: it cannot unroll a curved manifold. Variance is not the same as importance: a low-variance direction may be exactly what separates two classes. For visualising nonlinear structure, t-SNE and UMAP are used, with care, because they distort distances and cluster sizes.`,
    terms: [
      ['Principal component', 'A direction of maximal remaining variance, orthogonal to earlier components.'],
      ['Explained variance ratio', 'The fraction of total variance along a component.'],
      ['Centring', 'Subtracting each feature’s mean before PCA.'],
      ['Singular value decomposition', 'X = UΣVᵀ; the right singular vectors are the principal components.'],
      ['Scree plot', 'A plot of explained variance against component number.'],
      ['Reconstruction', 'Approximating the data from their first k components.'],
    ],
    math: [
      [r`v_1=\arg\max_{\lVert v\rVert=1}\operatorname{Var}(Xv),\qquad \tfrac1{n-1}X^\top Xv_k=\lambda_kv_k`, 'Components are eigenvectors of the covariance matrix.'],
      [r`\text{EVR}_k=\frac{\lambda_k}{\sum_j\lambda_j}`, 'Explained variance ratio of component k.'],
    ],
    example: {
      title: 'Two perfectly correlated features',
      q: 'Two standardised features have correlation 0.8. What are the eigenvalues of their correlation matrix, and what fraction of variance does the first component explain?',
      a: r`The correlation matrix [[1, 0.8], [0.8, 1]] has eigenvalues 1.8 and 0.2, with eigenvectors along (1, 1) and (1, −1). The first component explains 1.8/2 = 90%.`,
    },
    pitfall: ['The components with the most variance are the most useful for prediction.', 'PCA ignores the target. A small-variance direction can carry the whole signal for a classification task. Choose the number of components by validating the downstream model, or use a supervised method.'],
    extension: ['Eigenfaces and beyond', 'Turk and Pentland (1991) applied PCA to face images: each face becomes a combination of “eigenfaces”. The same idea, in nonlinear form, underlies autoencoders, which learn compressed codes with neural networks.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
C = np.array([[1.0, 0.8], [0.8, 1.0]])
ev = np.linalg.eigvalsh(C)
print(round(ev.max() / ev.sum(), 3))
`}`, hint: 'The worked example.', num: 0.9, tol: 0.001, why: '1.8/2 = 0.9.' },
      { p: 'Eigenvalues of a covariance matrix are 6, 3, 0.6 and 0.4. How many components are needed to explain at least 90% of the variance?', hint: 'Total 10; accumulate.', num: 2, tol: 0, why: '6 + 3 = 9 of 10 = 90%.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.decomposition import PCA
rng = np.random.default_rng(1)
X = rng.normal(size=(1000, 2)) * [10, 1]       # variances 100 and 1
print(round(PCA().fit(X).explained_variance_ratio_[0], 2))
`}`, 0.99, 0.005, 'Variances about 100 and 1: the first component explains about 100/101 ≈ 0.99.', 'Explained variance'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.decomposition import PCA
rng = np.random.default_rng(2)
z = rng.normal(size=(300, 2))
X = z @ rng.normal(size=(2, 10))                # 10 features driven by 2 factors
print(int((PCA().fit(X).explained_variance_ratio_ > 1e-10).sum()))
`}`, 2, 0, 'Ten features generated from two factors span a two-dimensional subspace: only two components have non-zero variance.', 'Rank'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.decomposition import PCA
rng = np.random.default_rng(3)
X = np.column_stack([rng.normal(0, 1, 500), rng.normal(0, 1000, 500)])
print(round(abs(PCA().fit(X).components_[0, 1]), 3))
`}`, 1.0, 0.001, 'Unscaled, the first component points almost exactly along the large-unit feature: its loading is about 1.', 'Scaling and PCA'),
      mc('concept', 'Why must data be centred before PCA?', [
        ['Otherwise the first component points towards the mean instead of along the direction of greatest spread', 'Correct.'],
        ['PCA cannot handle negative numbers', 'It can.'],
        ['Centring scales the features', 'It only shifts them.'],
        ['It makes the components orthogonal', 'They are orthogonal anyway.'],
      ], 'Variance is about the mean.', 'Centring'),
      mc('transfer', 'A dataset has height in centimetres and weight in kilograms, plus 20 lab values in different units. Before PCA you should:', [
        ['Standardise every feature', 'Correct.'],
        ['Leave the units as they are', 'Large-unit features would dominate.'],
        ['Remove all but two features', 'Unnecessary.'],
        ['Square every feature', 'Arbitrary.'],
      ], 'Scale before PCA when units differ.', 'Preprocessing for PCA'),
      mc('interpretation', 'A classifier on the first 5 principal components scores 60%; on all 50 original features, 92%. What is the likely explanation?', [
        ['The discriminating signal lies in low-variance directions that the first five components dropped', 'Correct.'],
        ['PCA was computed wrongly', 'Not implied.'],
        ['Five components always lose 32%', 'No such rule.'],
        ['The classifier overfits the 50 features', 'Then the 50-feature score would be lower in validation.'],
      ], 'Variance is not relevance.', 'PCA for prediction', 3),
    ],
  },
];
