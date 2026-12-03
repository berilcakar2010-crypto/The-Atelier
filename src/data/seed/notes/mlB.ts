import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Machine Learning Units 3–4: regression; classification.
 * Every code block and numeric answer is executed by
 * docs/verification/machine_learning_check.py.
 */
export const mlB: NoteSpec[] = [
  /* ---------------- Unit 3: Regression ---------------- */
  {
    id: 'ml-u3-3-1',
    title: 'Linear Regression',
    core: r`**Linear regression** predicts a number as a weighted sum of features: $\hat y=w_0+w_1x_1+\dots+w_dx_d$. With a column of ones added to $X$ for the intercept, $\hat y=Xw$.

**Least squares.** Choose $w$ to minimise the sum of squared residuals $\lVert y-Xw\rVert^2$. Setting the gradient to zero gives the **normal equations**

$$X^\top X\,w=X^\top y.$$

They have a unique solution when the columns of $X$ are linearly independent. In practice, solve with \`np.linalg.lstsq\` (a QR or SVD method), not by inverting $X^\top X$, which squares the condition number.

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(0)
n = 100
x1, x2 = rng.normal(size=(2, n))
y = 3 + 2 * x1 - 1 * x2 + rng.normal(0, 0.5, n)
X = np.column_stack([np.ones(n), x1, x2])
w, *_ = np.linalg.lstsq(X, y, rcond=None)
print(np.round(w, 2))
m = LinearRegression().fit(np.column_stack([x1, x2]), y)
print(round(m.intercept_, 2), np.round(m.coef_, 2), round(m.score(np.column_stack([x1, x2]), y), 3))
# Output:
# [ 2.93  1.99 -0.98]
# 2.93 [ 1.99 -0.98] 0.933
`}

**Reading coefficients.** $w_j$ is the predicted change in $y$ for a one-unit increase in $x_j$ **with the other features held fixed**. This is an association in the data, not a causal effect, unless the data come from an experiment or a causal argument supports it.

**R².** The fraction of the variance of $y$ explained: $R^2=1-\text{RSS}/\text{TSS}$. On training data it can only rise as features are added; judge it on held-out data.

**Probabilistic view.** If $y=Xw+\varepsilon$ with independent Gaussian noise, least squares is the **maximum-likelihood** estimate. The same model gives standard errors and confidence intervals for $w$ (the statistics course covers them), valid only if its assumptions roughly hold.

**Collinearity.** When features are strongly correlated, many different $w$ fit almost equally well, so individual coefficients become unstable and can flip sign between samples, even though predictions stay good. Ridge regression (topic 3.3) stabilises them.

**Check the residuals.** A plot of residuals against predictions should look like structureless noise. A curve means a missing nonlinear term; a funnel means the noise grows with the mean (try a log target).`,
    terms: [
      ['Linear regression', 'A model predicting a number as a weighted sum of features plus an intercept.'],
      ['Residual', 'The difference between an observed and a predicted value.'],
      ['Normal equations', 'XᵀXw = Xᵀy, the condition for the least-squares solution.'],
      ['R²', 'The fraction of target variance explained by the model.'],
      ['Collinearity', 'Strong linear dependence among features, which makes coefficients unstable.'],
      ['Maximum likelihood', 'Choosing parameters that make the observed data most probable under a model.'],
    ],
    math: [
      [r`\hat w=\arg\min_w\lVert y-Xw\rVert^2=(X^\top X)^{-1}X^\top y`, 'The least-squares solution (computed stably, without forming the inverse).'],
      [r`R^2=1-\frac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}`, 'Coefficient of determination.'],
    ],
    example: {
      title: 'A coefficient with the “wrong” sign',
      q: 'A model predicts house prices from floor area and number of rooms. The coefficient for rooms is negative. Does adding a room lower the price?',
      a: r`Not necessarily. The coefficient compares houses with the **same floor area**: at fixed area, more rooms means smaller rooms, which buyers may value less. Also, area and rooms are correlated, so the individual coefficients are uncertain. Coefficients describe the fitted association conditional on the other features; they are not effects of interventions.`,
    },
    pitfall: ['A large coefficient means an important feature.', 'Coefficients depend on the units of their features. Income in euros gets a coefficient 1,000 times smaller than income in thousands of euros. Compare standardised coefficients, or better, validated importance (topic 10.2).'],
    extension: ['Gauss–Markov', 'Among all unbiased estimators that are linear in y, least squares has the smallest variance when the noise is uncorrelated with equal variance (the Gauss–Markov theorem). Allowing a little bias, as ridge does, can lower the variance further.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
X = np.array([[1, 0], [1, 1], [1, 2], [1, 3]], dtype=float)
y = np.array([1.0, 3.0, 5.0, 7.0])
w = np.linalg.solve(X.T @ X, X.T @ y)
print(round(w[1], 3))
`}`, hint: 'The points lie on a line.', num: 2.0, tol: 0.001, why: 'y = 1 + 2x exactly, so the slope is 2.' },
      { p: `What does this print?

${py`
import numpy as np
y = np.array([2.0, 4.0, 6.0, 8.0])
yhat = np.array([2.5, 3.5, 6.5, 7.5])
print(round(1 - ((y - yhat) ** 2).sum() / ((y - y.mean()) ** 2).sum(), 3))
`}`, hint: 'RSS = 4 × 0.25; TSS = 20.', num: 0.95, tol: 0.001, why: '1 − 1/20 = 0.95.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
x = np.array([[0.0], [1.0], [2.0], [3.0], [4.0]])
y = np.array([1.0, 2.9, 5.1, 7.0, 8.9])
m = LinearRegression().fit(x, y)
print(round(m.predict([[10.0]])[0], 2))
`}`, 20.9, 0.01, 'The fitted line is 1.0 + 1.99x, so at x = 10 the prediction is 20.9.', 'Prediction'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
n = 200
x = rng.normal(size=n)
y = 5 * x + rng.normal(size=n)
X_cm = np.column_stack([np.ones(n), x * 100])      # x measured in centimetres instead of metres
w, *_ = np.linalg.lstsq(X_cm, y, rcond=None)
print(round(w[1], 2))
`}`, 0.05, 0.01, 'Measuring x in units 100 times smaller divides its coefficient by 100: about 0.05.', 'Units and coefficients'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(2)
slopes = []
for _ in range(200):
    a = rng.normal(size=50)
    b = a + rng.normal(0, 0.05, 50)            # almost a copy of a
    y = a + b + rng.normal(0, 1, 50)
    w, *_ = np.linalg.lstsq(np.column_stack([a, b]), y, rcond=None)
    slopes.append(w[0])
print(round(np.std(slopes), 1))
`}`, 3.0, 0.15, 'The true coefficient is 1, but with near-duplicate features its estimate swings with a standard deviation of several units: collinearity.', 'Collinearity'),
      mc('concept', 'What does the coefficient of x₁ in a multiple regression measure?', [
        ['The predicted change in y per unit of x₁ with the other features held fixed', 'Correct.'],
        ['The causal effect of x₁ on y', 'Only under strong extra assumptions.'],
        ['The correlation between x₁ and y', 'That ignores the other features.'],
        ['The importance of x₁', 'It depends on units.'],
      ], 'Conditional association.', 'Interpreting coefficients'),
      mc('transfer', 'Residuals of a fitted model fan out: small for small predictions, large for large ones. A good first remedy?', [
        ['Model the logarithm of the target', 'Correct: multiplicative noise becomes additive.'],
        ['Add more data', 'The pattern stays.'],
        ['Remove the intercept', 'Unrelated.'],
        ['Report R² only', 'That hides the problem.'],
      ], 'Funnels suggest a log scale.', 'Residual diagnostics'),
      mc('interpretation', 'Training R² rises from 0.62 to 0.64 after adding 30 random features. What does this show?', [
        ['Nothing useful: training R² never falls when features are added', 'Correct; check held-out R².'],
        ['The features carry signal', 'Random features raise training R² too.'],
        ['The model improved by 2%', 'Not on new data.'],
        ['The model is underfitting', 'Not implied.'],
      ], 'Judge on held-out data.', 'R² on training data', 3),
    ],
  },
  {
    id: 'ml-u3-3-2',
    title: 'Gradient Descent',
    core: r`Most models have no closed-form solution. **Gradient descent** minimises a loss $J(w)$ by repeatedly stepping downhill (Cauchy, 1847):

$$w\leftarrow w-\eta\,\nabla J(w).$$

The **learning rate** $\eta$ sets the step size. For mean squared error, $J(w)=\frac1n\lVert y-Xw\rVert^2$ and $\nabla J=-\frac2nX^\top(y-Xw)$.

${py`
import numpy as np
rng = np.random.default_rng(0)
n = 200
X = np.column_stack([np.ones(n), rng.normal(size=n)])
y = X @ np.array([1.0, 3.0]) + rng.normal(0, 0.1, n)
w = np.zeros(2)
for step in range(200):
    grad = -2 / n * X.T @ (y - X @ w)
    w -= 0.1 * grad
print(np.round(w, 3))
print(np.round(np.linalg.lstsq(X, y, rcond=None)[0], 3))
# Output:
# [0.991 2.993]
# [0.991 2.993]
`}

**Choosing the learning rate.** Too small: slow progress. Too large: the iterates overshoot and diverge. For a quadratic loss, convergence needs $\eta<2/\lambda_\text{max}$, where $\lambda_\text{max}$ is the largest eigenvalue of the Hessian (here $\frac2nX^\top X$).

${py`
import numpy as np
x = np.linspace(-1, 1, 50)
X = np.column_stack([np.ones(50), x])
y = 2 * x + 1
H = 2 / 50 * X.T @ X
print(round(2 / np.linalg.eigvalsh(H).max(), 3))
for eta in (0.1, 0.9, 1.1):
    w = np.zeros(2)
    for _ in range(100):
        w -= eta * (-2 / 50 * X.T @ (y - X @ w))
    print(eta, np.isfinite(w).all() and np.abs(w).max() < 10)
# Output:
# 1.0
# 0.1 True
# 0.9 True
# 1.1 False
`}

**Conditioning.** If features have very different scales, the loss surface is a long narrow valley: a learning rate small enough for the steep direction crawls along the flat one. Standardising features rounds the valley and speeds convergence enormously.

**Stochastic gradient descent (SGD).** Each step uses the gradient on one example or a small **mini-batch** instead of all $n$. Steps are noisy but cheap, so SGD makes progress long before a full pass over the data (Robbins and Monro, 1951; Bottou, 2010). It is how neural networks are trained. To converge exactly, the learning rate must shrink over time.

**Momentum and adaptive methods.** Momentum averages recent gradients, damping zig-zags. Adam (Kingma and Ba, 2015) adapts a step size for each parameter. They are refinements of the same idea.`,
    terms: [
      ['Gradient descent', 'An iterative method that moves parameters against the gradient of the loss.'],
      ['Learning rate', 'The step-size multiplier η in gradient descent.'],
      ['Stochastic gradient descent', 'Gradient descent using the gradient on one example or a mini-batch at each step.'],
      ['Mini-batch', 'A small random subset of the training data used for one gradient step.'],
      ['Epoch', 'One full pass through the training data.'],
      ['Condition number', 'The ratio of largest to smallest curvature; large values slow gradient descent.'],
    ],
    math: [
      [r`w_{t+1}=w_t-\eta\nabla J(w_t)`, 'The gradient-descent update.'],
      [r`0<\eta<\frac{2}{\lambda_\text{max}(\nabla^2J)}`, 'Stability condition for a quadratic loss.'],
    ],
    example: {
      title: 'Why scaling speeds up training',
      q: 'Feature 1 ranges over ±1, feature 2 over ±1000. Gradient descent on squared loss needs a tiny learning rate and still takes forever. Explain.',
      a: r`The curvature along feature 2’s weight is about a million times that along feature 1’s. Stability requires η below 2 divided by the larger curvature, so steps along feature 1 are a million times too small. Standardising both features makes the curvatures similar, and the same number of steps then converges in both directions.`,
    },
    pitfall: ['A lower training loss after more steps means a better model.', 'Training loss measures fit to the training data. After a point, extra steps fit noise; watch a validation loss and stop when it stops improving (early stopping, topic 9.4).'],
    extension: ['Convexity', 'Squared and logistic losses of linear models are convex: every local minimum is global, so gradient descent with a suitable step finds the best fit. Neural-network losses are not convex, yet SGD finds good solutions surprisingly reliably; why is an active research question.'],
    checks: [
      { p: `What does this print?

${py`
w, eta = 10.0, 0.25
for _ in range(3):
    w -= eta * 2 * w          # gradient of w**2 is 2w
print(w)
`}`, hint: 'Each step multiplies w by 1 − 2η.', num: 1.25, tol: 0, why: 'Each step halves w: 10 → 5 → 2.5 → 1.25.' },
      { p: 'For J(w) = 3w², what is the largest learning rate for which gradient descent still converges?', hint: 'The second derivative is 6.', num: 0.3333, tol: 0.0005, why: 'η < 2/6 = 1/3.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
w = 1.0
for _ in range(5):
    w -= 1.5 * 2 * w
print(abs(w))
`}`, 32.0, 0, 'Each step multiplies w by 1 − 3 = −2, so |w| doubles five times: 32. The step is too large and diverges.', 'Divergence'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
X = np.column_stack([np.ones(1000), rng.normal(size=1000)])
y = X @ np.array([2.0, -1.0]) + rng.normal(0, 0.1, 1000)
w = np.zeros(2)
for epoch in range(5):
    for i in rng.permutation(1000):
        w -= 0.01 * (-2 * X[i] * (y[i] - X[i] @ w))
print(round(w[1], 1))
`}`, -1.0, 0.05, 'Five epochs of single-example SGD land close to the true slope, −1.', 'Stochastic gradient descent'),
      nq('application', `What does this print?

${py`
import numpy as np
X = np.array([[1.0, 0.0], [0.0, 100.0]])
H = 2 * X.T @ X / 2
ev = np.linalg.eigvalsh(H)
print(round(ev.max() / ev.min()))
`}`, 10000, 0, 'Scales of 1 and 100 give curvatures differing by 100² = 10,000: a badly conditioned problem.', 'Conditioning'),
      mc('concept', 'Why does stochastic gradient descent work even though each gradient is noisy?', [
        ['Each mini-batch gradient is an unbiased estimate of the full gradient, and the noise averages out over many steps', 'Correct.'],
        ['The noise always points downhill', 'It does not.'],
        ['It computes the exact gradient faster', 'It computes an estimate.'],
        ['It only works for convex problems', 'It is widely used for non-convex ones.'],
      ], 'Unbiased, cheap estimates.', 'SGD'),
      mc('transfer', 'Your training loss goes up and down wildly and then becomes NaN. What is the first thing to try?', [
        ['Lower the learning rate', 'Correct: the steps overshoot.'],
        ['Train for more epochs', 'That continues the divergence.'],
        ['Add more features', 'Unrelated.'],
        ['Remove the validation set', 'Unrelated.'],
      ], 'Divergence means steps too large.', 'Tuning the learning rate'),
      mc('interpretation', 'Training loss decreases very slowly but steadily, and is still falling after 10,000 steps. Most likely cause?', [
        ['The learning rate is too small or features are badly scaled', 'Correct.'],
        ['The learning rate is too large', 'That would oscillate or diverge.'],
        ['The model has converged', 'It is still falling.'],
        ['The data are random', 'Random data would still be fitted quickly in training.'],
      ], 'Slow and steady: small steps or bad conditioning.', 'Reading loss curves', 3),
    ],
  },
  {
    id: 'ml-u3-3-3',
    title: 'Regularisation (Ridge and Lasso)',
    core: r`**Regularisation** adds a penalty on the size of the weights to the loss, trading a little bias for less variance.

- **Ridge** (Hoerl and Kennard, 1970): minimise $\lVert y-Xw\rVert^2+\alpha\lVert w\rVert_2^2$. The solution is $w=(X^\top X+\alpha I)^{-1}X^\top y$: always unique, even with collinear or more features than examples. Ridge shrinks all coefficients towards zero, but rarely to exactly zero.
- **Lasso** (Tibshirani, 1996): minimise $\frac1{2n}\lVert y-Xw\rVert^2+\alpha\lVert w\rVert_1$. The absolute-value penalty has corners, so many coefficients become **exactly zero**: the lasso selects features.
- **Elastic net** combines the two penalties, useful when correlated features should be kept together.

The intercept is not penalised, and the features must be **standardised** first, or the penalty treats them unequally.

${py`
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
rng = np.random.default_rng(0)
n, d = 50, 20
X = rng.normal(size=(n, d))
w_true = np.zeros(d); w_true[:3] = [3, -2, 1.5]
y = X @ w_true + rng.normal(0, 1, n)
for name, m in [('OLS', LinearRegression()), ('ridge', Ridge(alpha=10)), ('lasso', Lasso(alpha=0.2))]:
    m.fit(X, y)
    print(name, round(np.abs(m.coef_).sum(), 2), int((np.abs(m.coef_) < 1e-8).sum()))
# Output:
# OLS 8.46 0
# ridge 6.78 0
# lasso 5.53 15
`}

The lasso keeps the three real features and sets 15 of the 17 noise features exactly to zero; ordinary least squares and ridge keep all twenty.

**Choosing α.** α is a hyperparameter: choose it by cross-validation (\`RidgeCV\`, \`LassoCV\`). A path plot of coefficients against α shows how features enter and leave.

${py`
import numpy as np
from sklearn.linear_model import RidgeCV
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(1)
n, d = 60, 40
X = rng.normal(size=(n, d))
y = X[:, :5] @ np.ones(5) + rng.normal(0, 2, n)
alphas = np.logspace(-3, 3, 13)
cv = {a: cross_val_score(RidgeCV(alphas=[a]), X, y, cv=5, scoring='neg_mean_squared_error').mean() for a in alphas}
best = max(cv, key=cv.get)
print(best > 0.01, round(-cv[best] / -cv[alphas[0]], 2))
# Output:
# True 0.16
`}

With 40 features and only 60 examples, the cross-validated error at the best α is about a sixth of the error with almost no penalty.

**Bayesian view.** Ridge is the posterior mode with a Gaussian prior on the weights; lasso with a Laplace prior. The penalty encodes a belief that most effects are small (ridge) or that most are zero (lasso).

**Geometry.** Minimising loss subject to $\lVert w\rVert\le t$: the ridge constraint is a ball, the lasso constraint a diamond whose corners lie on the axes. The loss contours usually touch the diamond at a corner, where some weights are zero.`,
    terms: [
      ['Regularisation', 'Adding a penalty on model complexity to the training loss.'],
      ['Ridge regression', 'Least squares with a squared L2 penalty on the weights.'],
      ['Lasso', 'Least squares with an L1 penalty, which sets some weights exactly to zero.'],
      ['Elastic net', 'A combination of L1 and L2 penalties.'],
      ['Shrinkage', 'Pulling estimates towards zero to reduce their variance.'],
      ['Regularisation path', 'The coefficients as functions of the penalty strength α.'],
    ],
    math: [
      [r`\hat w_\text{ridge}=(X^\top X+\alpha I)^{-1}X^\top y`, 'The ridge solution, unique for any α > 0.'],
      [r`\hat w_\text{lasso}=\arg\min_w\ \tfrac1{2n}\lVert y-Xw\rVert_2^2+\alpha\lVert w\rVert_1`, 'The lasso objective (scikit-learn’s scaling).'],
    ],
    example: {
      title: 'More features than examples',
      q: 'A gene-expression study has 80 patients and 10,000 genes. Why does ordinary least squares fail, and what do ridge and lasso offer?',
      a: r`With more features than examples, XᵀX is singular: infinitely many weight vectors fit the training data perfectly, and the fit is pure variance. Ridge picks the one with the smallest norm, giving stable predictions. Lasso picks a sparse one with at most 80 non-zero genes, giving an interpretable short list, though which correlated genes it picks can vary between samples.`,
    },
    pitfall: ['Regularise without scaling.', 'The penalty compares coefficient sizes, and those depend on units. Without standardisation, features measured in small units are penalised more. Put a scaler in the pipeline before ridge or lasso.'],
    extension: ['Stability of lasso selection', 'With correlated features the lasso picks one more or less arbitrarily, and the choice changes between bootstrap samples. Stability selection (Meinshausen and Bühlmann, 2010) reruns the lasso on many subsamples and keeps features selected most of the time.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
X = np.array([[1.0], [2.0], [3.0]])
y = np.array([2.0, 4.0, 6.0])
w = np.linalg.solve(X.T @ X + 14 * np.eye(1), X.T @ y)
print(round(w[0], 3))
`}`, hint: 'XᵀX = 14 and Xᵀy = 28.', num: 1.0, tol: 0.001, why: '28/(14 + 14) = 1: the penalty halves the least-squares slope of 2.' },
      { p: `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Lasso
rng = np.random.default_rng(0)
X = rng.normal(size=(100, 10))
y = 4 * X[:, 0] + rng.normal(0, 0.5, 100)
print(int((Lasso(alpha=0.5).fit(X, y).coef_ != 0).sum()))
`}`, hint: 'Only one feature matters.', num: 1, tol: 0, why: 'The lasso keeps only feature 0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Ridge
X = np.array([[1.0], [-1.0]])
y = np.array([1.0, -1.0])
print(Ridge(alpha=2.0, fit_intercept=False).fit(X, y).coef_[0])
`}`, 0.5, 0, 'XᵀX = 2, Xᵀy = 2, so w = 2/(2 + 2) = 0.5.', 'Ridge by hand'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Lasso
rng = np.random.default_rng(3)
X = rng.normal(size=(200, 8))
y = X @ np.array([2, 0, 0, -3, 0, 0, 0, 1.0]) + rng.normal(0, 0.5, 200)
print(int((Lasso(alpha=0.1).fit(X, y).coef_ != 0).sum()))
`}`, 3, 0, 'Three real features (0, 3 and 7) survive; the noise features are set to zero.', 'Lasso selection'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Ridge
rng = np.random.default_rng(4)
X = rng.normal(size=(30, 5))
y = X @ np.ones(5) + rng.normal(size=30)
norms = [np.linalg.norm(Ridge(alpha=a).fit(X, y).coef_) for a in (0.01, 1, 100, 10000)]
print(int(all(b < a for a, b in zip(norms, norms[1:]))))
`}`, 1, 0, 'The coefficient norm shrinks steadily as α grows (1 means true).', 'Shrinkage'),
      mc('concept', 'Why does the lasso set some coefficients exactly to zero while ridge does not?', [
        ['The L1 penalty has corners on the axes, where the optimum often lands', 'Correct.'],
        ['The lasso uses a larger α', 'The difference holds for any α.'],
        ['Ridge cannot handle many features', 'It handles them well.'],
        ['The lasso drops features before fitting', 'Selection happens inside the optimisation.'],
      ], 'Corners of the L1 ball.', 'Sparsity'),
      mc('transfer', 'You have 300 correlated sensor readings and want good predictions, not a short list. Which is the better default?', [
        ['Ridge (or elastic net), with α chosen by cross-validation', 'Correct: it spreads weight over correlated features stably.'],
        ['Ordinary least squares', 'High variance with many correlated features.'],
        ['Lasso with a very large α', 'That would discard almost everything.'],
        ['Drop all but one sensor', 'Wastes information.'],
      ], 'Ridge for many correlated predictors.', 'Choosing a penalty'),
      mc('interpretation', 'Cross-validated error is flat for α from 0.01 to 1 and rises sharply beyond 10. What should you conclude?', [
        ['Little regularisation is needed; α up to about 1 is fine, and large α underfits', 'Correct.'],
        ['α = 100 is best', 'Error rises there.'],
        ['Regularisation is harmful at every value', 'It is neutral at small α.'],
        ['The model is overfitting', 'Overfitting would show as worse error at small α.'],
      ], 'Read the validation curve.', 'Choosing α', 3),
    ],
  },
  {
    id: 'ml-u3-3-4',
    title: 'Polynomial Features and Overfitting',
    core: r`A linear model in **polynomial features** $x, x^2, \dots, x^p$ fits curves. It is still linear in the weights, so least squares, ridge and lasso all apply. The degree $p$ controls complexity, and it shows overfitting more clearly than anything else.

${py`
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(0)
f = lambda x: np.cos(1.5 * np.pi * x)
x_tr = np.sort(rng.random(20)); y_tr = f(x_tr) + rng.normal(0, 0.1, 20)
x_va = rng.random(500); y_va = f(x_va) + rng.normal(0, 0.1, 500)
for p in (1, 4, 15):
    m = make_pipeline(PolynomialFeatures(p), StandardScaler(), LinearRegression()).fit(x_tr[:, None], y_tr)
    tr = ((m.predict(x_tr[:, None]) - y_tr) ** 2).mean()
    va = ((m.predict(x_va[:, None]) - y_va) ** 2).mean()
    print(p, f'{tr:.3f}', f'{va:.3f}')
# Output:
# 1 0.181 0.216
# 4 0.003 0.012
# 15 0.002 0.275
`}

Degree 1 underfits (both errors high); degree 4 is about right (both errors near the noise variance 0.01); degree 15 overfits (tiny training error, large validation error).

**Validation curves.** Plotting both errors against the degree gives the U-shaped validation curve of topic 1.4. \`sklearn.model_selection.validation_curve\` computes it by cross-validation.

**Three cures for overfitting.**
1. **Lower complexity:** smaller degree.
2. **Regularise:** keep a high degree but add a ridge penalty.
3. **More data:** with 200 training points instead of 20, degree 15 is much tamer.

${py`
import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression, Ridge
rng = np.random.default_rng(0)
f = lambda x: np.cos(1.5 * np.pi * x)
x_va = rng.random(500); y_va = f(x_va) + rng.normal(0, 0.1, 500)
def val_err(model, n):
    x = rng.random(n); y = f(x) + rng.normal(0, 0.1, n)
    model.fit(x[:, None], y)
    return ((model.predict(x_va[:, None]) - y_va) ** 2).mean()
p15 = lambda last: make_pipeline(PolynomialFeatures(15), StandardScaler(), last)
print(val_err(p15(Ridge(alpha=1e-3)), 20) < 0.05, val_err(p15(LinearRegression()), 200) < 0.05)
# Output:
# True True
`}

**Extrapolation.** Polynomials explode outside the range of the training data: a degree-15 fit can be excellent inside [0, 1] and absurd at 1.2. Every flexible model is unreliable outside the region its data cover; polynomials make it obvious.

**Splines.** Instead of one high-degree polynomial, piecewise low-degree polynomials joined smoothly (\`SplineTransformer\`) give flexible fits without wild oscillation.`,
    terms: [
      ['Polynomial features', 'Powers (and products) of the original features used as new inputs.'],
      ['Degree', 'The highest power used; a measure of complexity.'],
      ['Validation curve', 'Training and validation error plotted against a complexity parameter.'],
      ['Extrapolation', 'Predicting outside the range covered by the training data.'],
      ['Spline', 'A piecewise polynomial with smooth joins at knots.'],
      ['Runge phenomenon', 'Large oscillations of high-degree polynomial fits near the edges of an interval.'],
    ],
    math: [
      [r`\hat y=\sum_{k=0}^p w_kx^k`, 'A polynomial model: linear in the weights.'],
      [r`\text{parameters}=\binom{d+p}{p}`, 'Number of terms of a full degree-p polynomial in d features (with intercept).'],
    ],
    example: {
      title: 'Reading a validation curve',
      q: 'Training error falls from 0.4 (degree 1) to 0.001 (degree 12). Validation error is 0.42, 0.08, 0.05, 0.06, 0.20, 1.3 at degrees 1, 3, 5, 7, 9, 12. Which degree, and why?',
      a: r`Degree 5, where validation error is lowest. Degree 7 is nearly as good; choosing the simpler of near-equal models is a reasonable rule. Beyond 7 the model overfits: training error keeps falling while validation error rises sharply.`,
    },
    pitfall: ['Choose the degree with the lowest training error.', 'Training error always falls with degree; it would always pick the most complex model. Choose on validation or cross-validation error.'],
    extension: ['Number of features explodes', 'Degree-3 polynomial features of 100 inputs give 176,851 columns. Kernels (Unit 6) compute the same inner products without building the columns.'],
    checks: [
      { p: `What does this print?

${py`
from sklearn.preprocessing import PolynomialFeatures
print(PolynomialFeatures(degree=3).fit_transform([[1.0, 1.0]]).shape[1])
`}`, hint: 'Count monomials of degree ≤ 3 in two variables, including 1.', num: 10, tol: 0, why: 'C(5, 3) = 10 terms.' },
      { p: `What does this print?

${py`
import numpy as np
x = np.array([0.0, 0.5, 1.0])
y = np.array([1.0, 0.0, 1.0])
c = np.polyfit(x, y, 2)
print(round(np.polyval(c, 2.0), 3))
`}`, hint: 'The quadratic through the points is 4x² − 4x + 1.', num: 9.0, tol: 0.001, why: 'At x = 2: 16 − 8 + 1 = 9, far above any training value: extrapolation.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from math import comb
print(comb(10 + 2, 2))
`}`, 66, 0, 'Degree-2 features of 10 inputs, with intercept: C(12, 2) = 66.', 'Feature counts'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(5)
x = np.linspace(0, 1, 10)
y = x + rng.normal(0, 0.05, 10)
c = np.polyfit(x, y, 9)
print(int(abs(np.polyval(c, 1.3)) > 10))
`}`, 1, 0, 'A degree-9 interpolant of nearly linear data explodes just outside the data: |prediction| at 1.3 is far beyond 10.', 'Extrapolation'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(6)
x = rng.random(30); y = np.sin(3 * x) + rng.normal(0, 0.1, 30)
xv = rng.random(300); yv = np.sin(3 * xv) + rng.normal(0, 0.1, 300)
err = {p: ((np.polyval(np.polyfit(x, y, p), xv) - yv) ** 2).mean() for p in range(1, 13)}
print(int(err[1] > err[3]) + int(err[12] > err[3]))
`}`, 2, 0, 'Degree 3 beats both the underfit line and the overfit degree 12: 1 + 1 = 2.', 'The U-curve'),
      mc('concept', 'Why is polynomial regression still called a linear model?', [
        ['It is linear in the weights, so least-squares methods apply unchanged', 'Correct.'],
        ['It only fits straight lines', 'It fits curves.'],
        ['The polynomial degree is 1', 'Any degree.'],
        ['Its predictions are linear in x', 'They are not.'],
      ], 'Linear in parameters.', 'Linear models'),
      mc('transfer', 'A sales model with degree-8 features fits 2015–2023 data well. You need 2026 predictions. What is the main danger?', [
        ['Extrapolation: high-degree polynomials behave wildly outside the training range', 'Correct.'],
        ['Underfitting', 'It fits the training years well.'],
        ['Too little regularisation inside the range', 'The danger is outside the range.'],
        ['Class imbalance', 'This is regression.'],
      ], 'Flexible fits do not extrapolate.', 'Extrapolation'),
      mc('interpretation', 'Doubling the training data shrinks the gap between training and validation error for a degree-12 model from 0.30 to 0.08. What does this confirm?', [
        ['The model’s problem was variance, which more data reduces', 'Correct.'],
        ['The model was biased', 'More data does not cure bias.'],
        ['Degree 12 is now the best choice', 'Not established; compare degrees again.'],
        ['The noise level fell', 'The data source is the same.'],
      ], 'More data tames variance.', 'Data and overfitting', 3),
    ],
  },
  /* ---------------- Unit 4: Classification ---------------- */
  {
    id: 'ml-u4-4-1',
    title: 'Logistic Regression',
    core: r`**Logistic regression** (Cox, 1958) models the probability of class 1 as a squashed linear score:

$$p(y=1\mid x)=\sigma(w^\top x+b),\qquad \sigma(z)=\frac1{1+e^{-z}}.$$

The **log-odds** are linear: $\ln\frac{p}{1-p}=w^\top x+b$. The **decision boundary** $p=0.5$ is the hyperplane $w^\top x+b=0$: logistic regression is a linear classifier with probabilities attached.

**Training.** Maximise the likelihood, which means minimising **cross-entropy** (topic 1.3). The loss is convex with gradient $X^\top(\sigma(Xw)-y)$, so gradient descent finds the global minimum.

${py`
import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
n = 400
X = rng.normal(size=(n, 2))
p = 1 / (1 + np.exp(-(0.5 + 2 * X[:, 0] - 1 * X[:, 1])))
y = (rng.random(n) < p).astype(int)

w = np.zeros(3)
Xb = np.column_stack([np.ones(n), X])
for _ in range(3000):
    w -= 0.1 * Xb.T @ (1 / (1 + np.exp(-Xb @ w)) - y) / n
print(np.round(w, 1))
m = LogisticRegression(C=1e6).fit(X, y)     # C large: almost no penalty
print(np.round(np.r_[m.intercept_, m.coef_[0]], 1))
# Output:
# [ 0.8  2.2 -0.9]
# [ 0.8  2.2 -0.9]
`}

**Reading coefficients.** $e^{w_j}$ is an **odds ratio**: a one-unit increase in $x_j$ multiplies the odds of class 1 by $e^{w_j}$, others fixed.

**Regularisation.** scikit-learn penalises by default, with strength $1/C$: small C means strong regularisation. If the classes are perfectly separable, unpenalised weights grow without limit, so some penalty is needed.

**More than two classes.** **Softmax** (multinomial) regression gives each class $k$ a score $z_k=w_k^\top x$ and probability $e^{z_k}/\sum_j e^{z_j}$.

${py`
import numpy as np
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_iris(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
print(round(cross_val_score(model, X, y, cv=5).mean(), 3))
print(np.round(model.fit(X, y).predict_proba(X[:1]), 3))
# Output:
# 0.96
# [[0.985 0.015 0.   ]]
`}

**Thresholds.** The 0.5 threshold is a choice. If missing a positive costs ten times as much as a false alarm, predict positive when $p>1/11$ (topic 5.2).`,
    terms: [
      ['Logistic (sigmoid) function', 'σ(z) = 1/(1 + e^{−z}), mapping any score to (0, 1).'],
      ['Log-odds (logit)', 'ln(p/(1 − p)), linear in the features for logistic regression.'],
      ['Odds ratio', 'The factor e^{w_j} by which the odds change per unit of feature j.'],
      ['Decision boundary', 'The set of inputs where the predicted class changes.'],
      ['Softmax', 'Normalised exponentials turning K scores into K probabilities.'],
      ['Regularisation strength C', 'In scikit-learn, the inverse of the penalty strength; small C means strong regularisation.'],
    ],
    math: [
      [r`p=\sigma(w^\top x+b)\iff\ln\frac p{1-p}=w^\top x+b`, 'Logistic model and its log-odds form.'],
      [r`\nabla_wL=\frac1n X^\top\big(\sigma(Xw)-y\big)`, 'Gradient of the mean cross-entropy.'],
    ],
    example: {
      title: 'An odds ratio',
      q: 'A logistic model of disease has coefficient 0.69 for “smoker” (0/1). A non-smoker with the same other features has probability 0.2. What does the model predict for the smoker?',
      a: r`The odds ratio is $e^{0.69}\approx2$. The non-smoker’s odds are 0.2/0.8 = 0.25; the smoker’s are 0.5, so the probability is 0.5/1.5 ≈ 0.33. Doubling the odds does not double the probability.`,
    },
    pitfall: ['A coefficient of 0.69 means the probability rises by 0.69.', 'Coefficients act on the log-odds. Their effect on probability depends on where you start: largest near p = 0.5, small near 0 or 1.'],
    extension: ['Calibration', 'Logistic regression tends to give well-calibrated probabilities: of cases given p = 0.7, about 70% are positive. Many other classifiers (SVMs, boosted trees, deep networks) do not, and are recalibrated afterwards with Platt scaling or isotonic regression (sklearn.calibration).'],
    checks: [
      { p: `What does this print?

${py`
import math
print(round(1 / (1 + math.exp(-(0.5 + 2 * 1.0))), 3))
`}`, hint: 'The score is 2.5.', num: 0.924, tol: 0.001, why: 'σ(2.5) ≈ 0.924.' },
      { p: 'A logistic model has intercept b = −2 and one weight w = 0.5. At what value of x is the predicted probability exactly 0.5?', hint: 'Solve wx + b = 0.', num: 4, tol: 0, why: '0.5x − 2 = 0 gives x = 4.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
odds = 0.25 * math.exp(math.log(3))
print(round(odds / (1 + odds), 3))
`}`, 0.429, 0.001, 'Odds 0.25 (p = 0.2) times an odds ratio of 3 is 0.75, so p = 0.75/1.75 ≈ 0.429.', 'Odds ratios'),
      nq('application', `What does this print?

${py`
import numpy as np
z = np.array([2.0, 1.0, 0.1])
p = np.exp(z) / np.exp(z).sum()
print(round(p[0], 3))
`}`, 0.659, 0.001, 'Softmax of (2, 1, 0.1): the first class gets about 0.659.', 'Softmax'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import LogisticRegression
X = np.array([[0.0], [1.0], [2.0], [3.0]])
y = np.array([0, 0, 1, 1])
norms = [abs(LogisticRegression(C=c, max_iter=10000).fit(X, y).coef_[0, 0]) for c in (0.1, 10, 1000)]
print(int(norms[0] < norms[1] < norms[2]))
`}`, 1, 0, 'The classes are separable, so the weight grows as the penalty weakens (larger C): 1 means true.', 'Separable data'),
      mc('concept', 'What shape is the decision boundary of logistic regression on the raw features?', [
        ['A straight line (a hyperplane)', 'Correct: the boundary is wᵀx + b = 0.'],
        ['An S-shaped curve', 'The sigmoid shapes probabilities, not the boundary.'],
        ['A circle', 'Only with squared features.'],
        ['It depends on the threshold only', 'Any threshold gives a parallel hyperplane.'],
      ], 'Linear classifier.', 'Decision boundaries'),
      mc('transfer', 'Missing a cancer costs far more than an unnecessary biopsy. How should a well-calibrated logistic model be used?', [
        ['Lower the probability threshold for predicting “cancer”', 'Correct.'],
        ['Keep the 0.5 threshold', 'That treats both errors as equally costly.'],
        ['Raise the threshold', 'That misses more cancers.'],
        ['Retrain with fewer features', 'Unrelated to costs.'],
      ], 'Thresholds encode costs.', 'Decision thresholds'),
      mc('interpretation', 'Logistic regression’s weights grow larger at every iteration and never converge. What does it suggest?', [
        ['The classes are linearly separable; add regularisation', 'Correct.'],
        ['The learning rate is too small', 'That would slow, not grow, weights.'],
        ['The data are random', 'Random labels give small weights.'],
        ['The model is underfitting', 'It fits perfectly.'],
      ], 'Separable data need a penalty.', 'Separability', 3),
    ],
  },
  {
    id: 'ml-u4-4-2',
    title: 'k-Nearest Neighbours',
    core: r`**k-nearest neighbours** (Fix and Hodges, 1951; Cover and Hart, 1967) predicts from the most similar training examples. To classify $x$: find the $k$ training points nearest to $x$ and take a majority vote (or, for regression, average their targets). There is no training beyond storing the data.

${py`
import numpy as np
def knn_predict(X_tr, y_tr, x, k):
    d = np.sqrt(((X_tr - x) ** 2).sum(axis=1))
    nearest = np.argsort(d)[:k]
    return np.bincount(y_tr[nearest]).argmax()

X_tr = np.array([[1, 1], [1, 2], [2, 1], [6, 6], [6, 7], [7, 6]], dtype=float)
y_tr = np.array([0, 0, 0, 1, 1, 1])
print(knn_predict(X_tr, y_tr, np.array([2.0, 2.0]), 3), knn_predict(X_tr, y_tr, np.array([5.0, 5.0]), 3))
# Output:
# 0 1
`}

**Choosing k.** $k=1$ gives a jagged boundary that follows every noisy point: low bias, high variance. Large $k$ smooths the boundary; at $k=n$ every prediction is the majority class. Choose k by cross-validation; odd k avoids ties between two classes.

${py`
from sklearn.datasets import make_moons
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
X, y = make_moons(n_samples=300, noise=0.3, random_state=0)
for k in (1, 15, 199):
    print(k, round(cross_val_score(KNeighborsClassifier(k), X, y, cv=5).mean(), 2))
# Output:
# 1 0.92
# 15 0.94
# 199 0.73
`}

**Distance matters.** Euclidean distance needs features on comparable scales (topic 2.4). Irrelevant features add noise to every distance.

**The curse of dimensionality.** In high dimensions, distances concentrate: the nearest and farthest points become almost equally far, so “nearest” stops meaning “similar”. To keep the same density of examples, the data needed grows exponentially with dimension.

${py`
import numpy as np
rng = np.random.default_rng(0)
for d in (2, 100, 1000):
    X = rng.random((500, d))
    dist = np.sqrt(((X[1:] - X[0]) ** 2).sum(axis=1))
    print(d, round(dist.min() / dist.max(), 2))
# Output:
# 2 0.01
# 100 0.71
# 1000 0.89
`}

**Cost.** Prediction compares with every stored point: $O(nd)$ per query. Tree structures (k-d trees, ball trees) speed this up in low dimensions; approximate methods are used at scale.

**Guarantee.** As $n\to\infty$, the error of 1-NN is at most twice the best possible (Bayes) error (Cover and Hart, 1967): a simple method with a real theoretical footing.`,
    terms: [
      ['k-nearest neighbours', 'A method that predicts from the k closest training examples.'],
      ['Instance-based learning', 'Learning that stores examples and compares new inputs with them, instead of fitting parameters.'],
      ['Euclidean distance', 'The straight-line distance √Σ(x_j − z_j)².'],
      ['Curse of dimensionality', 'The phenomena by which high-dimensional spaces become sparse and distances uninformative.'],
      ['Bayes error', 'The lowest error any classifier can achieve on a problem.'],
      ['k-d tree', 'A space-partitioning structure for fast neighbour search in low dimensions.'],
    ],
    math: [
      [r`\hat y(x)=\operatorname{mode}\{y_i:i\in N_k(x)\}`, 'k-NN classification.'],
      [r`\text{err}_{1\text{-NN}}\le2\,\text{err}_\text{Bayes}\ (n\to\infty)`, 'The Cover–Hart bound.'],
    ],
    example: {
      title: 'Scaling changes the neighbours',
      q: 'Customers are described by age (20–70) and income (20,000–200,000). Which feature decides who is “near” under raw Euclidean distance, and what should be done?',
      a: r`Income: its differences are thousands of times larger, so age barely affects distance. Standardise both features (in a pipeline) so each contributes comparably, or choose a distance that reflects what similarity should mean.`,
    },
    pitfall: ['k-NN has no hyperparameters to tune.', 'k, the distance metric, the weighting of neighbours and the feature scaling all change the result, and all must be chosen by validation.'],
    extension: ['Learned metrics and embeddings', 'Modern retrieval systems run nearest-neighbour search in a learned embedding space where distance reflects meaning (an image or sentence embedding). The algorithm is k-NN; the features are learned.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
X = np.array([[0.0], [1.0], [2.0], [10.0], [11.0]])
y = np.array([5.0, 6.0, 7.0, 50.0, 52.0])
d = np.abs(X[:, 0] - 1.6)
print(y[np.argsort(d)[:3]].mean())
`}`, hint: 'The three nearest x values to 1.6 are 2, 1 and 0.', num: 6.0, tol: 0, why: '(7 + 6 + 5)/3 = 6.' },
      { p: 'A 1-nearest-neighbour classifier is evaluated on its own training data (no duplicate inputs). What is its training accuracy, as a fraction?', hint: 'Each point’s nearest neighbour is itself.', num: 1, tol: 0, why: 'Every training point is predicted by itself: accuracy 1, which says nothing about generalisation.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.neighbors import KNeighborsClassifier
X = np.array([[0], [1], [2], [3], [4], [5]])
y = np.array([0, 0, 1, 1, 1, 0])
print(KNeighborsClassifier(n_neighbors=5).fit(X, y).predict([[2.4]])[0])
`}`, 1, 0, 'The five nearest points are x = 2, 3, 1, 4, 0 with labels 1, 1, 0, 1, 0: class 1 wins 3 to 2.', 'Majority vote'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.neighbors import KNeighborsClassifier
rng = np.random.default_rng(0)
X = rng.random((100, 2))
y = rng.integers(0, 2, 100)
print(int((KNeighborsClassifier(n_neighbors=100).fit(X, y).predict(X) == np.bincount(y).argmax()).all()))
`}`, 1, 0, 'With k = n every prediction is the overall majority class (1 means true): maximum bias.', 'k = n'),
      nq('application', `What does this print?

${py`
import numpy as np
print(round(0.1 ** (1 / 10), 2))
`}`, 0.79, 0.005, 'To capture 10% of uniform data in 10 dimensions, a cube must span about 79% of each axis: neighbourhoods are no longer local.', 'Curse of dimensionality'),
      mc('concept', 'What happens to the k-NN decision boundary as k increases?', [
        ['It becomes smoother: variance falls and bias rises', 'Correct.'],
        ['It becomes more jagged', 'That is small k.'],
        ['It stays the same', 'k controls smoothness.'],
        ['It becomes linear', 'Smoother, not necessarily linear.'],
      ], 'k is the complexity knob.', 'Choosing k'),
      mc('transfer', 'A recommendation system finds similar users by k-NN on 5,000 ratings each, and the neighbours seem random. What is the likely problem?', [
        ['The curse of dimensionality: raw distances in 5,000 dimensions are uninformative', 'Correct; reduce dimension or learn an embedding first.'],
        ['k is too small', 'A different k will not fix meaningless distances.'],
        ['There are too many users', 'More users help.'],
        ['Ratings are numbers', 'Not a problem in itself.'],
      ], 'Reduce dimension before k-NN.', 'High dimensions'),
      mc('interpretation', 'k-NN is 95% accurate in validation but takes 2 seconds per prediction on a million stored examples. Which is the best response?', [
        ['Use a tree index or approximate neighbour search, or a model with fast prediction', 'Correct.'],
        ['Increase k', 'More neighbours cost more.'],
        ['Add more training data', 'That slows it further.'],
        ['Accept it in every application', 'Latency may matter.'],
      ], 'k-NN is cheap to train, costly to query.', 'Computational cost', 3),
    ],
  },
  {
    id: 'ml-u4-4-3',
    title: 'Decision Trees',
    core: r`A **decision tree** asks a sequence of yes/no questions about features (“petal length ≤ 2.45?”) and predicts at each leaf the majority class (or mean target) of the training examples that reach it. Trees are easy to read, need no scaling, and handle mixed feature types.

**Growing a tree.** At each node, choose the split that makes the children purest. Two common impurity measures for class proportions $p_k$:
- **Gini impurity** $G=1-\sum_kp_k^2$ (used by CART; Breiman et al., 1984);
- **Entropy** $H=-\sum_kp_k\log_2p_k$; the drop in entropy is the **information gain** (ID3; Quinlan, 1986).

${py`
import numpy as np
def gini(y):
    p = np.bincount(y) / len(y)
    return 1 - (p ** 2).sum()

def best_split(x, y):
    best = (np.inf, None)
    for t in np.unique(x)[:-1]:
        left, right = y[x <= t], y[x > t]
        g = (len(left) * gini(left) + len(right) * gini(right)) / len(y)
        best = min(best, (g, t))
    return best

x = np.array([1, 2, 3, 4, 5, 6, 7, 8])
y = np.array([0, 0, 0, 1, 0, 1, 1, 1])
g, t = best_split(x, y)
print(round(gini(y), 3), round(g, 3), int(t))
# Output:
# 0.5 0.2 3
`}

The search is greedy: the best split now, without looking ahead. The procedure recurses until leaves are pure or a stopping rule applies.

**Overfitting.** A fully grown tree classifies its training data perfectly, carving a leaf around every noisy point. Control it with \`max_depth\`, \`min_samples_leaf\`, or cost-complexity pruning (\`ccp_alpha\`), chosen by validation.

${py`
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
for depth in (1, 3, None):
    t = DecisionTreeClassifier(max_depth=depth, random_state=0)
    print(depth, round(t.fit(X, y).score(X, y), 3), round(cross_val_score(t, X, y, cv=5).mean(), 3))
# Output:
# 1 0.923 0.9
# 3 0.979 0.917
# None 1.0 0.917
`}

**Strengths and weaknesses.**
- Interpretable when small; automatically model interactions; scale-invariant.
- **Unstable:** a small change in the data can change the top split and the whole tree (high variance).
- Boundaries are axis-aligned staircases, so a diagonal boundary needs many splits.
- Ensembles of trees (Unit 7) keep the strengths and fix the instability.`,
    terms: [
      ['Decision tree', 'A model that predicts by following yes/no feature tests from the root to a leaf.'],
      ['Gini impurity', '1 − Σ p_k², the chance two random draws from a node have different classes.'],
      ['Entropy', '−Σ p_k log₂ p_k, the uncertainty of the class at a node.'],
      ['Information gain', 'The reduction in entropy produced by a split.'],
      ['Pruning', 'Removing branches that do not improve validation performance.'],
      ['Greedy algorithm', 'One that makes the locally best choice at each step without lookahead.'],
    ],
    math: [
      [r`G=1-\sum_kp_k^2,\qquad H=-\sum_kp_k\log_2p_k`, 'Gini impurity and entropy of a node.'],
      [r`\Delta=I(\text{parent})-\sum_{c}\frac{n_c}{n}I(c)`, 'Impurity decrease of a split into children c.'],
    ],
    example: {
      title: 'Entropy of a split',
      q: 'A node has 8 positives and 8 negatives. A split sends 6 positives and 2 negatives left, 2 positives and 6 negatives right. What is the information gain?',
      a: r`Parent entropy: 1 bit. Each child has proportions 3/4 and 1/4, entropy $-\frac34\log_2\frac34-\frac14\log_2\frac14\approx0.811$. Weighted child entropy: 0.811. Gain ≈ 1 − 0.811 = 0.189 bits.`,
    },
    pitfall: ['The features near the top of a tree are the most important.', 'The top split depends on small details of the sample and on correlated alternatives; a different sample may choose another feature. Use importance averaged over many trees or permutation importance (topic 10.2).'],
    extension: ['Optimal trees', 'Finding the smallest tree consistent with data is NP-hard (Hyafil and Rivest, 1976), which is why trees are grown greedily. Modern integer-programming methods can find optimal shallow trees for moderate datasets.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
p = np.array([0.5, 0.25, 0.25])
print(round(1 - (p ** 2).sum(), 3))
`}`, hint: '1 − (0.25 + 0.0625 + 0.0625).', num: 0.625, tol: 0.001, why: '1 − 0.375 = 0.625.' },
      { p: `What does this print?

${py`
import numpy as np
def H(p):
    p = np.array(p); p = p[p > 0]
    return -(p * np.log2(p)).sum()
print(round(H([0.5, 0.5]) - (0.5 * H([0.75, 0.25]) + 0.5 * H([0.25, 0.75])), 3))
`}`, hint: 'The worked example.', num: 0.189, tol: 0.001, why: '1 − 0.811 = 0.189 bits.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.tree import DecisionTreeClassifier
X = np.array([[1], [2], [3], [4], [5], [6]])
y = np.array([0, 0, 0, 1, 1, 1])
t = DecisionTreeClassifier().fit(X, y)
print(t.tree_.threshold[0])
`}`, 3.5, 0, 'The best split sits midway between 3 and 4: threshold 3.5.', 'Split thresholds'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.tree import DecisionTreeClassifier
rng = np.random.default_rng(0)
X = rng.random((200, 2))
y = rng.integers(0, 2, 200)
t = DecisionTreeClassifier(random_state=0).fit(X, y)
print(t.score(X, y))
`}`, 1.0, 0, 'A fully grown tree memorises even random labels: training accuracy 1.0.', 'Overfitting trees'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.tree import DecisionTreeClassifier
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]] * 5)
y = np.array([0, 1, 1, 0] * 5)                  # XOR
print(DecisionTreeClassifier(max_depth=2).fit(X, y).score(X, y))
`}`, 1.0, 0, 'XOR needs two levels of splits: a depth-2 tree fits it exactly, while no single split helps.', 'Interactions'),
      mc('concept', 'Why are single decision trees said to have high variance?', [
        ['Small changes in the training data can change the splits and the whole tree', 'Correct.'],
        ['They always underfit', 'Deep trees overfit.'],
        ['They need scaled features', 'They do not.'],
        ['They cannot model interactions', 'They model them naturally.'],
      ], 'Instability of greedy splits.', 'Tree variance'),
      mc('transfer', 'The true boundary between two classes is the diagonal line x₁ = x₂. How will a decision tree approximate it?', [
        ['With a staircase of many axis-aligned splits', 'Correct.'],
        ['With one diagonal split', 'Standard trees split one feature at a time.'],
        ['Perfectly with depth 1', 'One split cannot follow a diagonal.'],
        ['It cannot fit it at all', 'It can, with many splits.'],
      ], 'Axis-aligned boundaries.', 'Tree geometry'),
      mc('interpretation', 'A tree has training accuracy 1.00 and cross-validated accuracy 0.89; with max_depth = 4 it scores 0.95 and 0.94. Which tree should you use and why?', [
        ['The depth-4 tree: it generalises better and the gap shows the deep tree overfits', 'Correct.'],
        ['The deep tree: it is more accurate', 'Only on training data.'],
        ['Neither: trees cannot be used here', 'The depth-4 tree works well.'],
        ['The deep tree, then prune nothing', 'Pruning is exactly what helps.'],
      ], 'Limit depth by validation.', 'Pruning', 3),
    ],
  },
  {
    id: 'ml-u4-4-4',
    title: 'Naive Bayes',
    core: r`**Naive Bayes** classifies with Bayes’ rule and one bold simplification: features are **conditionally independent** given the class.

$$p(y\mid x)\propto p(y)\prod_{j=1}^dp(x_j\mid y).$$

Each factor is estimated separately and cheaply, so naive Bayes trains in one pass, needs little data, and scales to huge feature sets such as the vocabulary of a language.

**Variants.**
- **Gaussian NB:** each $p(x_j\mid y)$ is a normal distribution with a class-specific mean and variance.
- **Multinomial NB:** features are counts (word counts in a document).
- **Bernoulli NB:** features are present/absent.

**Spam filtering by hand.**

${py`
import numpy as np
# word counts in training emails: columns = ['free', 'meeting', 'win']
spam = np.array([[3, 0, 2], [2, 0, 1], [1, 0, 3]])
ham = np.array([[0, 2, 0], [1, 3, 0], [0, 1, 0]])
prior_spam = 0.5
def word_probs(docs, alpha=1.0):            # Laplace smoothing
    counts = docs.sum(axis=0) + alpha
    return counts / counts.sum()
ps, ph = word_probs(spam), word_probs(ham)
email = np.array([1, 1, 1])                  # one of each word
log_s = np.log(prior_spam) + (email * np.log(ps)).sum()
log_h = np.log(1 - prior_spam) + (email * np.log(ph)).sum()
print(np.round(ps, 3), np.round(ph, 3))
print(round(1 / (1 + np.exp(log_h - log_s)), 3))
# Output:
# [0.467 0.067 0.467] [0.2 0.7 0.1]
# 0.509
`}

**Smoothing.** A word never seen in spam during training would get probability 0, and one such word would veto the spam class whatever else the email says. **Laplace (add-one) smoothing** adds a small count α to every word.

**Work in logs.** Products of hundreds of small probabilities underflow to zero; sums of log-probabilities do not.

**Why it works despite being naive.** Words in an email are clearly not independent, so the probabilities naive Bayes outputs are often badly calibrated (too close to 0 or 1). But classification only needs the **right class to win**, and that often survives the wrong independence assumption (Domingos and Pazzani, 1997). It is a strong baseline for text, and a poor choice when correlated features double-count evidence.

${py`
from sklearn.datasets import load_iris
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import cross_val_score
X, y = load_iris(return_X_y=True)
print(round(cross_val_score(GaussianNB(), X, y, cv=5).mean(), 3))
# Output:
# 0.953
`}`,
    terms: [
      ['Bayes’ rule', 'p(y | x) = p(x | y) p(y) / p(x).'],
      ['Prior', 'The class probability p(y) before seeing the features.'],
      ['Likelihood', 'p(x | y), how probable the features are within a class.'],
      ['Conditional independence', 'Features independent of each other once the class is known.'],
      ['Laplace smoothing', 'Adding a pseudo-count to every category so that no estimated probability is zero.'],
      ['Generative classifier', 'A classifier that models how each class generates features, then applies Bayes’ rule.'],
    ],
    math: [
      [r`\hat y=\arg\max_y\Big[\ln p(y)+\sum_j\ln p(x_j\mid y)\Big]`, 'Naive Bayes decision in log form.'],
      [r`\hat p(w\mid y)=\frac{n_{w,y}+\alpha}{\sum_{w'}n_{w',y}+\alpha V}`, 'Smoothed word probability over a vocabulary of size V.'],
    ],
    example: {
      title: 'A rare disease',
      q: 'A disease has prevalence 1%. A symptom appears in 90% of patients and in 5% of healthy people. Using Bayes’ rule (one feature, so “naive” changes nothing), what is p(disease | symptom)?',
      a: r`$\frac{0.9\times0.01}{0.9\times0.01+0.05\times0.99}=\frac{0.009}{0.0585}\approx0.154$. Even with a telling symptom, the low prior keeps the probability near 15%.`,
    },
    pitfall: ['Naive Bayes probabilities can be trusted as probabilities.', 'Because correlated features are counted as independent evidence, the outputs are usually overconfident. Use them for ranking and classification, or recalibrate.'],
    extension: ['Generative versus discriminative', 'Naive Bayes models p(x | y); logistic regression models p(y | x) directly. Ng and Jordan (2002) showed that naive Bayes approaches its best error with far fewer examples, while logistic regression reaches a lower error eventually: a bias–variance trade-off between model families.'],
    checks: [
      { p: 'Prevalence 2%, sensitivity 0.95, false-positive rate 0.10. What is p(disease | positive test), to three decimals?', hint: '0.95 × 0.02 over the total probability of a positive.', num: 0.162, tol: 0.0005, why: '0.019/(0.019 + 0.098) = 0.162.' },
      { p: `What does this print?

${py`
counts = {'free': 0, 'meeting': 5, 'win': 0}
V, alpha = 3, 1
total = sum(counts.values())
print(round((counts['free'] + alpha) / (total + alpha * V), 3))
`}`, hint: 'Add one to the count and V to the total.', num: 0.125, tol: 0.001, why: '1/8 = 0.125 instead of 0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
print(np.prod(np.full(400, 0.01)))
print(round(np.log(np.full(400, 0.01)).sum(), 1))
`}`, -1842.1, 0.05, 'The product underflows to 0.0, while the sum of logs is a perfectly usable −1842.1.', 'Working in logs'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.naive_bayes import MultinomialNB
X = np.array([[2, 0], [3, 1], [0, 2], [1, 3]])
y = np.array([1, 1, 0, 0])
print(MultinomialNB().fit(X, y).predict([[4, 1]])[0])
`}`, 1, 0, 'Word 1 dominates class 1’s documents, and the new document is mostly word 1: class 1.', 'Multinomial NB'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.naive_bayes import GaussianNB
rng = np.random.default_rng(0)
a = rng.normal(size=(500, 1))
y = (a[:, 0] + 0.3 * rng.normal(size=500) > 0).astype(int)
X1 = a
X10 = np.repeat(a, 10, axis=1)                # the same feature copied ten times
p1 = GaussianNB().fit(X1, y).predict_proba(X1)[:, 1]
p10 = GaussianNB().fit(X10, y).predict_proba(X10)[:, 1]
print(round(((p10 > 0.99) | (p10 < 0.01)).mean() - ((p1 > 0.99) | (p1 < 0.01)).mean(), 1))
`}`, 0.7, 0.05, 'Copying a feature makes naive Bayes count the same evidence ten times: far more predictions become extreme (below 0.01 or above 0.99).', 'Double counting'),
      mc('concept', 'What does the “naive” assumption state?', [
        ['Features are independent of each other given the class', 'Correct.'],
        ['Features are independent of the class', 'Then they would be useless.'],
        ['All classes are equally likely', 'Priors are estimated.'],
        ['Features are normally distributed', 'Only Gaussian NB assumes that.'],
      ], 'Conditional independence.', 'The naive assumption'),
      mc('transfer', 'Your spam filter labels an email “not spam” with probability 1.0 because it contains a word never seen in spam during training. Fix?', [
        ['Use Laplace smoothing so unseen words get a small non-zero probability', 'Correct.'],
        ['Remove the word from the vocabulary forever', 'Other unseen words would cause the same problem.'],
        ['Use more features', 'Does not fix zero probabilities.'],
        ['Set the spam prior to 1', 'That breaks the classifier.'],
      ], 'Smoothing prevents zero vetoes.', 'Smoothing'),
      mc('interpretation', 'Naive Bayes classifies 92% of test emails correctly, yet its predicted probabilities are almost always below 0.01 or above 0.99. How to read this?', [
        ['The rankings are useful but the probabilities are overconfident, because correlated words are double-counted', 'Correct.'],
        ['The model is perfectly calibrated', '8% errors at 0.99 confidence contradicts that.'],
        ['The model is broken', '92% accuracy says it works as a classifier.'],
        ['The data are independent', 'Words are not.'],
      ], 'Good classifier, poor probabilities.', 'Calibration of NB', 3),
    ],
  },
];
