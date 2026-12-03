import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r, sh } from './progKit';

/**
 * Scientific Computing Units 7–8: fitting models to data; reproducible computing.
 * Every code block, shell session and numeric answer is executed by
 * docs/verification/scientific_computing_check.py.
 */
export const sciD: NoteSpec[] = [
  /* ---------------- Unit 7: Fitting Models to Data ---------------- */
  {
    id: 'sci-u7-7-1',
    title: 'Least-Squares Fitting',
    core: r`**Fitting** chooses a model’s parameters so that it matches noisy data as closely as possible. **Least squares** minimises the sum of squared **residuals** (data minus model):

$$\text{RSS}(\boldsymbol\theta)=\sum_{i=1}^n\big(y_i-f(x_i;\boldsymbol\theta)\big)^2.$$

When the noise is independent, normal and of equal size, least squares gives the maximum-likelihood estimate.

**Linear models** (linear in the parameters, even if not in x: lines, polynomials, sums of known functions) have an exact solution. \`np.polyfit\` fits polynomials; \`np.linalg.lstsq\` fits any design matrix.

${py`
import numpy as np
rng = np.random.default_rng(0)
x = np.linspace(0, 10, 30)
y = 2.0 + 0.5 * x + rng.normal(0, 0.3, x.size)
slope, intercept = np.polyfit(x, y, 1)
resid = y - (intercept + slope * x)
r2 = 1 - (resid ** 2).sum() / ((y - y.mean()) ** 2).sum()
print(round(slope, 2), round(intercept, 2), round(r2, 3))
# Output:
# 0.5 1.98 0.974
`}

**Nonlinear models** (such as $y=Ae^{-kt}$ or a Michaelis–Menten curve) are fitted iteratively from a starting guess. \`scipy.optimize.curve_fit\` uses the Levenberg–Marquardt algorithm (Levenberg, 1944; Marquardt, 1963) by default.

${py`
import numpy as np
from scipy.optimize import curve_fit

def decay(t, A, k):
    return A * np.exp(-k * t)

rng = np.random.default_rng(1)
t = np.linspace(0, 5, 25)
y = decay(t, 8.0, 0.7) + rng.normal(0, 0.2, t.size)
p, cov = curve_fit(decay, t, y, p0=[5, 1])
print(np.round(p, 2))
# Output:
# [8.09 0.71]
`}

**Starting values matter.** Nonlinear least squares can converge to a poor local minimum or fail. Take $p_0$ from the data (the first y value for A; a half-life read from a plot for k), and plot the fit.

**Always look at the residuals.** Plot them against x and against the fitted values. They should scatter randomly around zero; a curve or a funnel shape means the model or the error assumptions are wrong, whatever $R^2$ says.

**Do not fit a straight line to transformed data by default.** Taking logs of $y=Ae^{-kt}$ turns it into a line, but it also changes the noise: small y values get huge weight after the log, and negative y cannot be logged at all. Fit the nonlinear model directly, or use the log fit only as a starting guess.`,
    terms: [
      ['Residual', 'The difference between an observed value and the model’s prediction.'],
      ['Least squares', 'Choosing parameters that minimise the sum of squared residuals.'],
      ['Coefficient of determination', 'R² = 1 − RSS / total sum of squares: the fraction of variance explained.'],
      ['Levenberg–Marquardt', 'An iterative nonlinear least-squares algorithm blending Gauss–Newton steps with gradient descent.'],
    ],
    math: [
      [r`\hat{\boldsymbol\theta}=\arg\min_{\boldsymbol\theta}\sum_i\big(y_i-f(x_i;\boldsymbol\theta)\big)^2`, 'The least-squares estimate.'],
      [r`R^2=1-\frac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}`, 'Fraction of variance explained.'],
    ],
    example: {
      title: 'A good R² and a bad model',
      q: 'A straight line fitted to enzyme rates against substrate concentration gives R² = 0.93. The residuals are negative at both ends and positive in the middle. What do you conclude?',
      a: r`The systematic pattern shows that a straight line is the wrong shape: the rate saturates. Fit the Michaelis–Menten model $v=V_{\max}S/(K_m+S)$ instead and check that its residuals look random. A high R² does not mean the model is right.`,
    },
    pitfall: ['A high R² means the model is correct.', 'R² measures variance explained, not correctness. Curved data can give R² above 0.9 for a line; always inspect residuals.'],
    extension: ['Weighted least squares', 'When measurements have different uncertainties σᵢ, minimise $\\sum(y_i-f_i)^2/\\sigma_i^2$ (chi-squared). curve_fit takes sigma= for this. With correct σᵢ, the minimum chi-squared should be about n − p, a check on the error model.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
x = np.array([0.0, 1, 2, 3])
y = np.array([1.0, 3, 5, 7])
print(round(np.polyfit(x, y, 1).sum(), 6))
`}`, hint: 'The points lie exactly on a line.', num: 3, tol: 1e-6, why: 'Slope 2 plus intercept 1.' },
      { p: `What does this print?

${py`
import numpy as np
y = np.array([2.0, 4.0, 6.0, 8.0])
yhat = np.array([2.5, 3.5, 6.5, 7.5])
print(1 - ((y - yhat) ** 2).sum() / ((y - y.mean()) ** 2).sum())
`}`, hint: 'RSS = 1, total sum of squares = 20.', num: 0.95, tol: 1e-9, why: '1 − 1/20 = 0.95.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.optimize import curve_fit
S = np.array([0.5, 1, 2, 4, 8, 16])
v = 10 * S / (2 + S)
p, _ = curve_fit(lambda S, V, K: V * S / (K + S), S, v, p0=[5, 1])
print(round(p[0] + p[1], 4))
`}`, 12, 1e-4, 'Noise-free Michaelis–Menten data are recovered exactly: V = 10, K = 2.', 'Nonlinear fitting'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.arange(6.0)
y = np.array([1.0, 0.0, 1.0, 4.0, 9.0, 16.0])
c = np.polyfit(x, y, 2)
print(np.round(c, 6).tolist()[0] + round(float(np.polyval(c, 6)), 6))
`}`, 26, 1e-6, r`The data are exactly $(x-1)^2$: leading coefficient 1, and the prediction at x = 6 is 25. 1 + 25 = 26.`, 'Polynomial fitting'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.array([1.0, 2, 3, 4, 5])
y = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
A = np.column_stack([x, np.ones_like(x)])
(m, c), rss, *_ = np.linalg.lstsq(A, y, rcond=None)
print(round(m, 2))
`}`, 1.99, 0.005, 'The least-squares slope is 1.99.', 'Design matrices'),
      mc('concept', 'Why does least squares correspond to maximum likelihood when errors are independent and normal with equal variance?', [
        ['The log-likelihood is a constant minus the sum of squared residuals divided by 2σ², so maximising it minimises RSS', 'Correct.'],
        ['Because squares are always positive', 'Not the reason.'],
        ['Because normal errors are small', 'Size is irrelevant.'],
        ['It does not; they are unrelated', 'They coincide under these assumptions.'],
      ], 'Least squares is a likelihood method.', 'Why least squares'),
      mc('transfer', 'Radioactive counts fall from 1000 to about 3 over the run, and you want the decay constant. Which fitting approach is best?', [
        ['Fit A·e^{−kt} directly by nonlinear least squares, weighting by the Poisson uncertainty √counts', 'Correct.'],
        ['Fit a line to ln(counts) with equal weights', 'Gives the noisy low counts too much influence.'],
        ['Fit a straight line to the raw counts', 'Wrong shape.'],
        ['Read k off a single pair of points', 'Wastes the data.'],
      ], 'Fit the real model with the right weights.', 'Choosing a fit'),
      mc('interpretation', 'The residuals of a fit spread out more and more as the fitted value increases (a funnel). What does this indicate?', [
        ['Heteroscedasticity: the noise grows with the signal, so use weights or model the variance', 'Correct.'],
        ['The fit is perfect', 'A pattern in residuals is never perfect.'],
        ['There are too many data points', 'Not the issue.'],
        ['The model has too many parameters', 'That gives small, not funnel-shaped, residuals.'],
      ], 'Residual plots diagnose error models.', 'Reading residuals', 3),
    ],
  },
  {
    id: 'sci-u7-7-2',
    title: 'Parameter Uncertainty',
    core: r`A fitted parameter is an estimate; it must be reported with its uncertainty, such as $k=0.69\pm0.02\ \text{s}^{-1}$.

**From the covariance matrix.** \`curve_fit\` returns \`pcov\`, the estimated covariance matrix of the parameters. The standard errors are the square roots of its diagonal; off-diagonal entries show how parameters trade off.

${py`
import numpy as np
from scipy.optimize import curve_fit

def decay(t, A, k):
    return A * np.exp(-k * t)

rng = np.random.default_rng(1)
t = np.linspace(0, 5, 25)
y = decay(t, 8.0, 0.7) + rng.normal(0, 0.2, t.size)
p, cov = curve_fit(decay, t, y, p0=[5, 1])
se = np.sqrt(np.diag(cov))
corr = cov[0, 1] / (se[0] * se[1])
print(np.round(se, 3), round(corr, 2))
print(f"k = {p[1]:.3f} ± {1.96 * se[1]:.3f} (95% CI)")
# Output:
# [0.113 0.015] 0.66
# k = 0.707 ± 0.030 (95% CI)
`}

The true k = 0.7 lies inside the interval. A and k are positively correlated: a curve that starts higher can decay a little faster and still fit.

**What the covariance assumes.** By default \`curve_fit\` scales \`pcov\` by the scatter of the residuals, so it assumes the model is right and the errors are independent with equal variance. If you know the measurement uncertainties, pass \`sigma=\` with \`absolute_sigma=True\`. The approximation is linear: for strongly nonlinear models or few data it can be poor.

**The bootstrap** (Efron, 1979) needs fewer assumptions: resample the data with replacement many times, refit each time, and use the spread of the refitted parameters.

${py`
import numpy as np
from scipy.optimize import curve_fit

def decay(t, A, k):
    return A * np.exp(-k * t)

rng = np.random.default_rng(1)
t = np.linspace(0, 5, 25)
y = decay(t, 8.0, 0.7) + rng.normal(0, 0.2, t.size)
boot = np.random.default_rng(99)
ks = []
for _ in range(1000):
    i = boot.integers(0, t.size, t.size)
    pk, _ = curve_fit(decay, t[i], y[i], p0=[8, 0.7])
    ks.append(pk[1])
lo, hi = np.percentile(ks, [2.5, 97.5])
print(round(np.std(ks), 3), round(lo, 3), round(hi, 3))
# Output:
# 0.011 0.684 0.727
`}

Here the bootstrap spread (0.011) is of the same size as the covariance estimate (0.015), and both intervals contain the true 0.7, which is reassuring. With only 25 points the two methods differ somewhat; when they disagree badly, the assumptions behind one of them have failed: look at the residuals.

**Reporting.** Give one or two significant figures of uncertainty and round the value to match: $0.707\pm0.015$, not $0.70693\pm0.01534$. Say whether ± is one standard error or a 95% interval.`,
    terms: [
      ['Standard error', 'The standard deviation of an estimate across hypothetical repeated experiments.'],
      ['Covariance matrix', 'The matrix of variances (diagonal) and covariances (off-diagonal) of the parameter estimates.'],
      ['Bootstrap', 'Estimating uncertainty by refitting to many resamples of the data drawn with replacement.'],
      ['Confidence interval', 'A range constructed so that, in repeated experiments, it covers the true value with a stated probability.'],
    ],
    math: [
      [r`\text{SE}(\hat\theta_j)=\sqrt{C_{jj}},\qquad \rho_{jk}=\frac{C_{jk}}{\sqrt{C_{jj}C_{kk}}}`, 'Standard errors and correlations from the covariance matrix C.'],
      [r`\hat\theta\pm1.96\,\text{SE}`, 'An approximate 95% confidence interval.'],
    ],
    example: {
      title: 'Strongly correlated parameters',
      q: 'A fit of $y=a+b\,x$ with x values between 1000 and 1010 gives huge standard errors for both a and b, and a correlation of −0.9999. Why, and what is the fix?',
      a: r`With x far from 0, the intercept a is an extrapolation to x = 0, and any change in slope b must be offset by a large change in a: the two are almost perfectly confounded. Centre the predictor: fit $y=a'+b(x-\bar x)$. Then a′ (the value at the mean) is precise and nearly uncorrelated with b.`,
    },
    pitfall: ['The standard errors from pcov are reliable whatever the model.', 'They assume a correct model, independent errors and near-linearity. With a wrong model, correlated errors (such as time series) or few points, check with a bootstrap or simulation.'],
    extension: ['Profile likelihood', 'For strongly nonlinear models, a better interval comes from the profile likelihood: fix the parameter of interest at a range of values, refit the others each time, and find where the fit gets worse by a set amount (for least squares, where the RSS rises so that the likelihood ratio crosses its chi-squared threshold). Such intervals need not be symmetric.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
cov = np.array([[0.04, 0.006], [0.006, 0.0009]])
se = np.sqrt(np.diag(cov))
print(round(cov[0, 1] / (se[0] * se[1]), 6))
`}`, hint: 'ρ = C₁₂ / (SE₁ SE₂).', num: 1, tol: 1e-6, why: 'SEs are 0.2 and 0.03; 0.006 / 0.006 = 1: perfectly correlated.' },
      { p: `What does this print?

${py`
print(round(1.96 * 0.015, 3))
`}`, hint: 'Half-width of a 95% interval.', num: 0.029, tol: 1e-9, why: '1.96 × 0.015 = 0.029.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(4)
data = rng.normal(50, 10, 40)
boot = np.random.default_rng(5)
means = [boot.choice(data, data.size).mean() for _ in range(5000)]
print(round(np.std(means) / (data.std(ddof=1) / np.sqrt(data.size)), 1))
`}`, 1, 0.1, 'The bootstrap standard error of a mean agrees with s/√n (ratio close to 1).', 'Bootstrap'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy.optimize import curve_fit
x = np.linspace(1000, 1010, 11)
rng = np.random.default_rng(0)
y = 3 + 0.2 * x + rng.normal(0, 0.1, x.size)
_, c1 = curve_fit(lambda x, a, b: a + b * x, x, y)
_, c2 = curve_fit(lambda x, a, b: a + b * (x - 1005), x, y)
r1 = c1[0, 1] / np.sqrt(c1[0, 0] * c1[1, 1])
r2 = c2[0, 1] / np.sqrt(c2[0, 0] * c2[1, 1])
print(round(abs(r1), 4), round(abs(r2), 4))
print(round(abs(r1) - abs(r2), 4))
`}`, 1, 0.0001, 'Uncentred, the correlation is −1.0000 to four places; centred, it is 0. The difference of magnitudes is 1.', 'Centring'),
      nq('application', 'A fitted rate is 0.4836 with standard error 0.0213. Rounded to match a two-significant-figure uncertainty, what value do you report?', 0.484, 0, 'Uncertainty 0.021 sets three decimals: 0.484 ± 0.021.', 'Reporting'),
      mc('concept', 'What does a correlation of 0.95 between two fitted parameters tell you?', [
        ['Their errors are strongly linked: data constrain a combination of them better than either alone', 'Correct.'],
        ['The parameters are equal', 'Correlation is not equality.'],
        ['One parameter causes the other', 'This is about estimation, not causation.'],
        ['The fit failed', 'Correlated parameters are common in good fits.'],
      ], 'Covariance shows trade-offs.', 'Parameter correlation'),
      mc('transfer', 'Measurements each come with a known instrument uncertainty σᵢ, which varies between points. How should you call curve_fit to get correct parameter errors?', [
        ['curve_fit(f, x, y, sigma=s, absolute_sigma=True)', 'Correct: weights by 1/σᵢ² and uses the stated σ.'],
        ['curve_fit(f, x, y) and multiply the errors by mean(σ)', 'Ignores the varying weights.'],
        ['Divide y by σ and fit', 'Changes the model.'],
        ['Ignore the σᵢ', 'Wastes known information.'],
      ], 'Use the known uncertainties.', 'Weighted fits'),
      mc('interpretation', 'The covariance standard error of a parameter is 0.01, but a bootstrap gives 0.05. What should you suspect?', [
        ['The covariance assumptions fail (wrong model, outliers, correlated or unequal errors); investigate the residuals and trust neither blindly', 'Correct.'],
        ['The bootstrap is always wrong', 'It is often more robust.'],
        ['Round both to 0.03', 'Averaging hides the problem.'],
        ['The data have too many points', 'Not the cause.'],
      ], 'Disagreement is a diagnostic.', 'Comparing error estimates', 3),
    ],
  },
  {
    id: 'sci-u7-7-3',
    title: 'Model Comparison',
    core: r`More parameters always fit the data at hand at least as well: a polynomial of degree n − 1 passes through all n points. The question is which model will **predict new data** best.

**Overfitting** is fitting the noise. It shows up as a training error that keeps falling while the error on new data rises:

${py`
import numpy as np
rng = np.random.default_rng(3)
f = lambda x: np.sin(2 * x)
x_tr = np.sort(rng.uniform(0, 3, 15))
y_tr = f(x_tr) + rng.normal(0, 0.2, 15)
x_te = rng.uniform(x_tr.min(), x_tr.max(), 200)
y_te = f(x_te) + rng.normal(0, 0.2, 200)
for deg in (1, 3, 5, 12):
    c = np.polyfit(x_tr, y_tr, deg)
    tr = np.mean((np.polyval(c, x_tr) - y_tr) ** 2)
    te = np.mean((np.polyval(c, x_te) - y_te) ** 2)
    print(deg, round(tr, 3), round(te, 3))
# Output:
# 1 0.136 0.148
# 3 0.02 0.045
# 5 0.016 0.042
# 12 0.004 0.168
`}

**Held-out data.** Fit on a training set and measure error on data the fit never saw. With little data, **k-fold cross-validation** rotates: split into k parts, fit on k − 1, test on the remaining one, average over the k choices.

**Information criteria** estimate out-of-sample performance from one fit, penalising parameters. For least squares with n points, k parameters and residual sum of squares RSS:

$$\text{AIC}=n\ln\frac{\text{RSS}}{n}+2k,\qquad\text{BIC}=n\ln\frac{\text{RSS}}{n}+k\ln n.$$

Lower is better; only **differences** matter, and only between models fitted to the same data. A difference below about 2 is weak evidence; above 10 is strong (Burnham and Anderson). AIC (Akaike, 1974) aims at prediction; BIC (Schwarz, 1978) penalises parameters more and tends to choose simpler models as n grows.

${py`
import numpy as np
rng = np.random.default_rng(3)
x = np.sort(rng.uniform(0, 3, 15))
y = np.sin(2 * x) + rng.normal(0, 0.2, 15)
n = x.size
for deg in (1, 3, 5, 12):
    rss = ((np.polyval(np.polyfit(x, y, deg), x) - y) ** 2).sum()
    k = deg + 1
    aic = n * np.log(rss / n) + 2 * k
    print(deg, round(aic, 1), round(aic + 2 * k * (k + 1) / (n - k - 1), 1))
# Output:
# 1 -25.9 -24.9
# 3 -50.6 -46.6
# 5 -49.7 -39.2
# 12 -55.9 308.1
`}

The middle column is AIC. Notice the last line: with 15 points and 13 parameters, AIC’s penalty is too weak and it prefers the absurd degree-12 polynomial. For small samples use the corrected **AICc** $=\text{AIC}+\frac{2k(k+1)}{n-k-1}$ (last column), which adds 364 to degree 12 and rightly picks degree 3. The held-out errors above agree: degrees 3 and 5 predict about equally well, degree 12 much worse. Information criteria are approximations; held-out data are the direct test.

**Beyond numbers.** Prefer a model whose parameters mean something (a rate, a capacity) over a flexible curve with the same score, and say how sensitive your conclusions are to the choice.`,
    terms: [
      ['Overfitting', 'Fitting noise in the training data, which worsens predictions for new data.'],
      ['Cross-validation', 'Estimating predictive error by repeatedly fitting on part of the data and testing on the rest.'],
      ['AIC', 'Akaike’s information criterion: n ln(RSS/n) + 2k for least squares; lower is better.'],
      ['Parsimony', 'Preferring the simplest model that explains the data adequately.'],
    ],
    math: [
      [r`\text{AIC}=n\ln\frac{\text{RSS}}{n}+2k,\quad \text{AICc}=\text{AIC}+\frac{2k(k+1)}{n-k-1}`, 'Information criteria for least squares.'],
      [r`w_i=\frac{e^{-\Delta_i/2}}{\sum_j e^{-\Delta_j/2}}`, 'Akaike weights from AIC differences Δᵢ.'],
    ],
    example: {
      title: 'Exponential or logistic?',
      q: 'Bacterial counts over 10 hours are fitted by an exponential (2 parameters, RSS = 4.1) and a logistic (3 parameters, RSS = 1.2), with n = 12. Compare them by AIC.',
      a: r`$\text{AIC}_{\exp}=12\ln(4.1/12)+4=-8.89$; $\text{AIC}_{\text{log}}=12\ln(1.2/12)+6=-21.63$. The logistic is lower by about 12.7: strong support, despite its extra parameter. Check that the fitted carrying capacity makes biological sense before concluding growth is slowing.`,
    },
    pitfall: ['The model with the smallest error on the fitting data is the best model.', 'Training error always falls with more parameters. Judge by held-out error, cross-validation or an information criterion.'],
    extension: ['Bias and variance', 'Prediction error splits into bias² (the model is too simple to follow the truth), variance (the fit changes a lot between data sets) and irreducible noise. Low-degree fits have high bias, high-degree fits high variance; the best model balances them. The same trade-off governs regularisation in machine learning.'],
    checks: [
      { p: `What does this print?

${py`
import math
a1 = 12 * math.log(4.1 / 12) + 2 * 2
a2 = 12 * math.log(1.2 / 12) + 2 * 3
print(round(a1 - a2, 1))
`}`, hint: 'AIC difference, exponential minus logistic.', num: 12.7, tol: 0.05, why: '−8.89 − (−21.63) = 12.7: strong support for the logistic.' },
      { p: `What does this print?

${py`
n, k = 15, 14
print(2 * k * (k + 1) / (n - k - 1) if n - k - 1 > 0 else -1)
`}`, hint: 'The AICc correction needs n − k − 1 > 0.', num: -1, tol: 0, why: 'n − k − 1 = 0, so the correction is undefined: with as many parameters as points the model cannot be judged at all. The code prints −1.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
d = np.array([0.0, 1.5, 6.0])
w = np.exp(-d / 2) / np.exp(-d / 2).sum()
print(round(w[0], 3))
`}`, 0.657, 0.0005, 'Akaike weights: e⁰ = 1, e^−0.75 = 0.472, e^−3 = 0.050; 1 / 1.522 = 0.657.', 'Akaike weights'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(8)
x = np.linspace(0, 1, 40)
y = 1 + 2 * x + rng.normal(0, 0.1, 40)
folds = np.arange(40) % 5
best = []
for deg in (1, 6):
    errs = []
    for k in range(5):
        tr, te = folds != k, folds == k
        c = np.polyfit(x[tr], y[tr], deg)
        errs.append(np.mean((np.polyval(c, x[te]) - y[te]) ** 2))
    best.append(np.mean(errs))
print(int(np.argmin(best)) + 1)
`}`, 1, 0, 'Five-fold cross-validation prefers the first model (degree 1), which matches the straight line that generated the data.', 'Cross-validation'),
      nq('application', 'Two models are fitted to n = 100 points. Model A: k = 3, RSS = 50. Model B: k = 5, RSS = 48. Compute BIC(B) − BIC(A) to one decimal (using n ln(RSS/n) + k ln n).', 5.1, 0.05, '100 ln(48/50) + 2 ln 100 = −4.08 + 9.21 = 5.1: BIC prefers A.', 'BIC'),
      mc('concept', 'Why does AIC add 2k to n ln(RSS/n)?', [
        ['To correct for the optimism of judging a model on the data used to fit it, which grows with the number of parameters', 'Correct.'],
        ['To make AIC positive', 'AIC is often negative.'],
        ['Because each parameter doubles the error', 'No.'],
        ['To reward complex models', 'It penalises them.'],
      ], 'Penalties approximate out-of-sample error.', 'Information criteria'),
      mc('transfer', 'You have 200 time points from one long experiment and want to choose between three dynamical models for forecasting. How should you validate?', [
        ['Fit on the earlier part and test on the later part (or rolling-origin validation), since time series points are not independent', 'Correct.'],
        ['Random k-fold splits of the time points', 'Leaks future information into training.'],
        ['Pick the model with the smallest training RSS', 'Rewards overfitting.'],
        ['Use R² on all the data', 'Same problem.'],
      ], 'Validation must mimic the use.', 'Validation design'),
      mc('interpretation', 'Models A and B differ by 0.8 in AIC. A colleague writes “A is clearly better.” Your response?', [
        ['A difference under 2 is weak evidence; both models are plausible, and conclusions should not hinge on the choice', 'Correct.'],
        ['Agree: any lower AIC is decisive', 'Small differences are within noise.'],
        ['AIC differences cannot be interpreted', 'They can, approximately.'],
        ['Choose the model with more parameters', 'No such rule.'],
      ], 'Read AIC differences on a scale.', 'Interpreting AIC', 3),
    ],
  },
  /* ---------------- Unit 8: Reproducible Computing ---------------- */
  {
    id: 'sci-u8-8-1',
    title: 'Project Structure',
    core: r`A reproducible project is organised so that someone else (or you, in a year) can find the raw data, see how every result was produced, and rerun it (Noble, 2009; Wilson et al., 2017).

**A layout that works for most projects:**

\`\`\`
project/
  README.md            what this is, how to run it
  environment.yml      software versions (topic 8.3)
  data/raw/            original data, never edited, read-only
  data/processed/      produced by scripts
  src/project/         reusable functions, imported by scripts
  scripts/             one script per step: clean, analyse, figure
  notebooks/           exploration
  results/             figures and tables, produced by scripts
  tests/               tests for src (topic 8.4)
\`\`\`

**Principles.**
- **Raw data are read-only.** Every cleaned or derived file is produced by code from the raw files.
- **Results are disposable.** Anything in \`processed/\` and \`results/\` can be deleted and regenerated with one command (a shell script, a Makefile or a workflow tool such as Snakemake).
- **Paths are relative to the project root**, built with \`pathlib\`, never \`C:\\Users\\me\\Desktop\\...\`.
- **Configuration lives in one place** (a small YAML or JSON file, or constants at the top of a script), not scattered through the code.
- **Record what you did**: a dated lab notebook or a \`CHANGELOG\`, plus version control (topic 8.2).

${py`
from pathlib import Path

root = Path("project")
for d in ["data/raw", "data/processed", "src/project", "scripts", "results", "tests"]:
    (root / d).mkdir(parents=True, exist_ok=True)
(root / "data/raw/counts.csv").write_text("site,n\nA,3\nB,5\n", encoding="utf-8")

def clean(root):
    raw = (root / "data/raw/counts.csv").read_text(encoding="utf-8").splitlines()
    total = sum(int(line.split(",")[1]) for line in raw[1:])
    out = root / "data/processed/total.txt"
    out.write_text(str(total), encoding="utf-8")
    return out

out = clean(root)
print(out.relative_to(root).as_posix(), out.read_text(encoding="utf-8"))
print(sorted(p.name for p in (root / "data").iterdir()))
# Output:
# data/processed/total.txt 8
# ['processed', 'raw']
`}

**One command from raw data to every figure.** If the paper’s figures cannot be regenerated by one documented command, the analysis depends on steps nobody wrote down.`,
    terms: [
      ['Raw data', 'The original, unmodified data as received from an instrument or source.'],
      ['Derived data', 'Files produced from the raw data by code, which can always be regenerated.'],
      ['pathlib', 'Python’s module for building file paths that work on every operating system.'],
      ['Workflow tool', 'A tool such as Make or Snakemake that reruns only the steps whose inputs changed.'],
    ],
    math: [
      [r`\text{results}=\text{code}(\text{raw data},\ \text{environment},\ \text{config})`, 'Everything needed to reproduce a result.'],
      [r`\text{reproducible}\Leftrightarrow\text{one command regenerates every result}`, 'The test of a project layout.'],
    ],
    example: {
      title: 'Cleaning up an inherited project',
      q: 'You inherit a folder with `final_data_v3_REALLY_FINAL.xlsx`, `analysis.ipynb` (cells out of order), and figures pasted into a Word file. What do you do first?',
      a: r`Copy the original data into \`data/raw/\` and make it read-only. Put the notebook under version control as it is. Then turn the steps you can reconstruct into scripts, from raw data to each figure, checking at each step that you reproduce the old numbers. Write down every difference you find; those are often the real bugs.`,
    },
    pitfall: ['A tidy folder is enough for reproducibility.', 'Layout helps, but results reproduce only if every step is in code, the software versions are recorded, and the raw data are preserved unchanged.'],
    extension: ['Workflow managers', 'Make (1976) rebuilds a file only when something it depends on has changed. Scientific workflow tools such as Snakemake and Nextflow extend the idea to pipelines with thousands of steps, software environments per step, and clusters, so the full path from raw data to figures is written down and executable.'],
    checks: [
      { p: `What does this print?

${py`
from pathlib import Path
p = Path("project") / "data" / "raw" / "counts.csv"
print(len(p.parts) + len(p.suffix))
`}`, hint: 'Four parts; the suffix is ".csv".', num: 8, tol: 0, why: 'parts = (project, data, raw, counts.csv): 4; ".csv" has 4 characters. 8.' },
      { p: `What does this print?

${py`
from pathlib import Path
root = Path("demo")
for d in ["a/b", "a/c", "d"]:
    (root / d).mkdir(parents=True, exist_ok=True)
print(sum(1 for p in root.rglob("*") if p.is_dir()))
`}`, hint: 'Count every directory below demo.', num: 4, tol: 0, why: 'a, a/b, a/c and d: four.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from pathlib import Path
p = Path("results/figures/fig2_decay.pdf")
print(len(p.stem) + len(p.parent.parts))
`}`, 12, 0, 'stem "fig2_decay" has 10 characters; the parent has 2 parts: 12.', 'pathlib'),
      nq('application', `What does this print?

${py`
from pathlib import Path
root = Path("proj")
(root / "data/raw").mkdir(parents=True, exist_ok=True)
for i in range(3):
    (root / f"data/raw/run{i}.csv").write_text("x\n1\n", encoding="utf-8")
print(len(list((root / "data/raw").glob("*.csv"))))
`}`, 3, 0, 'Three files match *.csv.', 'Finding files'),
      nq('application', 'A pipeline has 6 steps; the raw data changed, and every step depends on the previous one. A workflow tool reruns only steps whose inputs changed. If only step 4’s script was edited instead, how many steps rerun?', 3, 0, 'Steps 4, 5 and 6 depend on step 4’s output; steps 1–3 are unchanged.', 'Workflow tools'),
      mc('concept', 'Why should raw data be treated as read-only?', [
        ['So every derived result can be traced to, and regenerated from, the original measurements', 'Correct.'],
        ['Because editing files is slow', 'Not the reason.'],
        ['Because raw data are always correct', 'They often contain errors, which should be fixed in code.'],
        ['Because operating systems require it', 'They do not.'],
      ], 'Raw data are the source of truth.', 'Raw data'),
      mc('transfer', 'A colleague’s scripts start with `os.chdir("/home/kim/thesis/data")`. What is the problem, and the fix?', [
        ['The absolute path works only on Kim’s machine; build paths relative to the project root with pathlib', 'Correct.'],
        ['chdir is slow', 'Not the issue.'],
        ['Linux does not allow chdir', 'It does.'],
        ['Nothing, if everyone uses the same username', 'Fragile and unrealistic.'],
      ], 'Relative paths travel.', 'Portable paths'),
      mc('interpretation', 'A reviewer asks you to regenerate Figure 3 with a different colour map, and it takes you two days to find out how it was made. What does this reveal?', [
        ['The figure was not produced by a documented script from the data; the project was not reproducible', 'Correct.'],
        ['Reviewers ask too much', 'A routine request.'],
        ['Colour maps are hard to change', 'One line in a script.'],
        ['Figures should be made by hand', 'That is the cause.'],
      ], 'Every figure needs its script.', 'Reproducibility test', 3),
    ],
  },
  {
    id: 'sci-u8-8-2',
    title: 'Version Control for Research',
    core: r`Programming Fundamentals introduced Git’s basic cycle (add, commit, log, diff). Research adds four habits.

**1. Ignore what code can regenerate.** A \`.gitignore\` file keeps large data, derived files, results and caches out of the repository; commit the code that makes them instead.

${sh`
git init -q study && cd study
printf 'data/processed/\nresults/\n__pycache__/\n*.npz\n' > .gitignore
mkdir -p data/raw data/processed results
echo "site,n" > data/raw/counts.csv
echo "8" > data/processed/total.txt
echo "fig" > results/fig1.png
git add .
git commit -q -m "Add raw counts and ignore derived files"
git ls-files
# Output:
# .gitignore
# data/raw/counts.csv
`}

Small raw data can be committed; large raw data belong in an archive (Zenodo, a lab server, Git LFS or DVC), with their location and checksum recorded in the repository.

**2. Tag the versions behind results.** A **tag** names a commit permanently: the version used for a submitted paper, a thesis chapter or a talk.

${sh`
git init -q paper && cd paper
echo "v = 1" > model.py && git add model.py && git commit -q -m "First model"
git tag submitted-2024-03
echo "v = 2" > model.py && git commit -q -am "Address reviewer 2"
git tag accepted-2024-07
git tag
git diff --stat submitted-2024-03 accepted-2024-07 | tail -1
# Output:
# accepted-2024-07
# submitted-2024-03
#  1 file changed, 1 insertion(+), 1 deletion(-)
`}

**3. Stamp results with the commit.** Save \`git rev-parse HEAD\` (and whether there were uncommitted changes, from \`git status --porcelain\`) into every results file or figure’s metadata. Then any number can be traced to the exact code that made it.

**4. Branch for experiments.** Try a risky change on a branch (\`git switch -c try-new-solver\`); merge it if it works, delete it if not. The main branch always holds the working analysis.

**Commit messages** say *why*: “Use Radau: RK45 needed 10⁶ steps on stiff runs” beats “update”. **Commit small and often**, and push to a remote (GitHub, GitLab, an institutional server) as an off-site backup.

**Archive at publication.** Platforms such as Zenodo mint a DOI for a tagged release, so the paper can cite the exact code (Perez-Riverol et al., 2016).`,
    terms: [
      ['.gitignore', 'A file listing patterns of paths that Git should not track.'],
      ['Tag', 'A permanent name for a particular commit, such as the version used for a paper.'],
      ['Commit hash', 'The unique identifier of a commit, which can be stored with results to trace them.'],
      ['Branch', 'An independent line of development within a repository.'],
    ],
    math: [
      [r`\text{result}\ \leftrightarrow\ (\text{commit hash},\ \text{data checksum},\ \text{environment})`, 'What a result should be traceable to.'],
      [r`\text{tracked}=\text{all files}-\text{ignored files}`, 'What git add . stages.'],
    ],
    example: {
      title: 'Which code made this figure?',
      q: 'A figure in your thesis no longer matches what the current code produces. How would tags and commit stamps have helped, and how do you recover now?',
      a: r`If the figure had been saved with the commit hash, \`git switch --detach <hash>\` would restore the exact code and \`git diff <hash> HEAD\` would show what changed since. Without the stamp, search the history (\`git log -- scripts/fig4.py\`) for commits around the figure’s date and rerun them until one matches; then add stamping to the script.`,
    },
    pitfall: ['Committing the data and results folders keeps everything safe.', 'Large and generated files bloat the repository, cause merge conflicts and blur what is source. Version the code and the raw data’s location; regenerate the rest.'],
    extension: ['Data version control', 'Tools such as DVC and git-annex keep large data files outside Git but record their checksums in the repository, so a commit pins the exact data version as well as the code. Combined with a workflow tool, checking out an old commit and running one command regenerates an old result.'],
    checks: [
      { p: `How many files does Git track at the end?

${sh`
git init -q t && cd t
printf '*.log\nout/\n' > .gitignore
mkdir out && echo x > out/a.txt
echo y > run.log
echo z > main.py
git add . && git commit -q -m "start"
git ls-files | wc -l
`}`, hint: 'Ignored: *.log and out/.', num: 2, tol: 0, why: '.gitignore and main.py.' },
      { p: `How many tags are listed at the end?

${sh`
git init -q u && cd u
echo a > f && git add f && git commit -q -m one && git tag v1
echo b > f && git commit -q -am two && git tag v2 && git tag thesis
git tag | wc -l
`}`, hint: 'Count every tag created.', num: 3, tol: 0, why: 'v1, v2 and thesis.' },
    ],
    qs: [
      nq('application', `What is the last number printed?

${sh`
git init -q w && cd w
echo 1 > a.py && git add a.py && git commit -q -m one
echo 2 > a.py
echo new > b.py
git status --porcelain | wc -l
`}`, 2, 0, 'One modified tracked file (a.py) and one untracked file (b.py): two lines.', 'Detecting uncommitted changes'),
      nq('application', `What is the last number printed?

${sh`
git init -q x && cd x
echo a > f && git add f && git commit -q -m one
git switch -q -c try
echo b >> f && git commit -q -am two
echo c >> f && git commit -q -am three
git switch -q main
git log --oneline try | wc -l
`}`, 3, 0, 'The branch try has its two commits plus the shared first one: 3.', 'Branches'),
      nq('application', 'A thesis has 5 chapters, each with a tagged code version, plus one tag for the final submission. How many tags does the repository have?', 6, 0, '5 + 1.', 'Tags'),
      mc('concept', 'Why store the commit hash with each result file?', [
        ['It identifies exactly which version of the code produced the result', 'Correct.'],
        ['It encrypts the result', 'Hashes here are identifiers.'],
        ['Git requires it', 'It does not.'],
        ['It makes the file smaller', 'It adds a few bytes.'],
      ], 'Results should point to their code.', 'Provenance'),
      mc('transfer', 'A collaborator wants to try a different normalisation without disturbing the analysis everyone else uses. The right Git workflow?', [
        ['Create a branch, commit the experiment there, and merge only if it is adopted', 'Correct.'],
        ['Copy the whole repository to a new folder', 'Loses shared history.'],
        ['Edit main directly and revert if needed', 'Disrupts others.'],
        ['Email the changed file around', 'Untracked and error-prone.'],
      ], 'Branches isolate experiments.', 'Branching'),
      mc('interpretation', 'A repository is 6 GB, mostly .npz result files committed over two years, and cloning takes an hour. What should change?', [
        ['Stop committing generated results (add them to .gitignore), regenerate them from code, and keep large inputs in an archive or LFS/DVC', 'Correct.'],
        ['Buy faster internet', 'Treats the symptom.'],
        ['Delete the .git folder', 'Loses all history.'],
        ['Compress the repository with zip', 'Still huge, and not versioned.'],
      ], 'Track sources, not products.', 'Repository hygiene', 3),
    ],
  },
  {
    id: 'sci-u8-8-3',
    title: 'Environments',
    core: r`The same script can give different results, or fail, under different versions of Python and its libraries. Defaults change, functions are renamed, algorithms are improved. A reproducible analysis records its **software environment** and can recreate it.

**Isolated environments.** Each project gets its own set of packages:
- \`python -m venv .venv\` then \`source .venv/bin/activate\` (Windows: \`.venv\\Scripts\\activate\`), installing with pip;
- or conda/mamba environments, which also manage non-Python libraries (compilers, BLAS, HDF5), common in science (Grüning et al., 2018).

**Recording versions.**
- \`pip freeze > requirements.txt\` lists every installed package with its exact version;
- \`conda env export > environment.yml\`;
- **lock files** (from tools such as pip-tools, Poetry, uv or conda-lock) pin every dependency, including indirect ones, so the environment can be rebuilt exactly.

**Record versions in the results too**, so a figure carries its own provenance:

${py`
import sys
import platform
import numpy
import scipy

info = {
    "python": platform.python_version(),
    "numpy": numpy.__version__,
    "scipy": scipy.__version__,
}
major, minor = sys.version_info[:2]
print(sorted(info), (major, minor) >= (3, 10))
# Output:
# ['numpy', 'python', 'scipy'] True
`}

**Version numbers.** Most packages use **semantic versioning**, MAJOR.MINOR.PATCH: a major increase may break code, a minor one adds features, a patch fixes bugs. Compare versions as numbers, not strings: \`"1.10" < "1.9"\` is True as strings.

${py`
def parse(v):
    return tuple(int(p) for p in v.split("."))

print("1.10.0" < "1.9.0", parse("1.10.0") < parse("1.9.0"))
print(parse("2.1.3")[0] > parse("1.26.4")[0])
# Output:
# True False
# True
`}

**Containers** (Docker, Apptainer) package the operating system libraries as well, for the strongest guarantee; they are common for pipelines run on clusters and in the cloud.

**Even a perfect environment does not guarantee identical bits.** Different processors, thread counts and BLAS libraries can change the order of floating-point additions and so the last digits. Tests should compare with tolerances (topic 8.4).`,
    terms: [
      ['Virtual environment', 'An isolated set of installed packages for one project.'],
      ['Lock file', 'A file pinning the exact version of every direct and indirect dependency.'],
      ['Semantic versioning', 'MAJOR.MINOR.PATCH version numbers that signal breaking changes, features and fixes.'],
      ['Container', 'A packaged runtime including system libraries, run in isolation (Docker, Apptainer).'],
    ],
    math: [
      [r`\text{MAJOR}.\text{MINOR}.\text{PATCH}`, 'Semantic versioning.'],
      [r`(1,10,0)>(1,9,0)\ \text{but}\ \texttt{"1.10.0"}<\texttt{"1.9.0"}`, 'Compare versions as number tuples, not strings.'],
    ],
    example: {
      title: 'It worked last year',
      q: 'A script from 2021 now fails with `AttributeError: module numpy has no attribute float`. What happened, and what are two fixes?',
      a: r`The alias \`np.float\` was deprecated in NumPy 1.20 and removed in 1.24. Fix the code (use the built-in \`float\` or \`np.float64\`), or recreate the original environment from a recorded \`requirements.txt\` that pins an older NumPy. Pinning lets you rerun old results; fixing lets the code live on.`,
    },
    pitfall: ['requirements.txt with only the package names is enough to rebuild the environment.', 'Without versions, pip installs whatever is newest today. Pin exact versions (pip freeze) or use a lock file.'],
    extension: ['Reproducible builds', 'Projects such as Guix and Nix describe an entire software stack, down to the compiler, as a function of its inputs, so that the same description always builds bit-for-bit the same binaries. Ivie and Thain (2019) survey these and other approaches to reproducibility in scientific computing.'],
    checks: [
      { p: `What does this print?

${py`
reqs = """numpy==1.26.4
scipy==1.11.4
matplotlib
pandas>=2.0"""
pinned = [line for line in reqs.splitlines() if "==" in line]
print(len(pinned))
`}`, hint: 'Count lines with an exact pin.', num: 2, tol: 0, why: 'numpy and scipy are pinned; matplotlib is unpinned and pandas only has a lower bound.' },
      { p: `What does this print?

${py`
versions = ["1.9.3", "1.10.0", "1.2.10"]
print(sorted(versions, key=lambda v: tuple(map(int, v.split("."))))[-1] == "1.10.0")
print(int(max(versions) == "1.9.3"))
`}`, hint: 'max on strings compares character by character.', num: 1, tol: 0, why: 'As tuples 1.10.0 is largest (True); as strings "1.9.3" is the max, so the last line prints 1.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
def bump(v, part):
    M, m, p = map(int, v.split("."))
    if part == "major":
        return f"{M + 1}.0.0"
    if part == "minor":
        return f"{M}.{m + 1}.0"
    return f"{M}.{m}.{p + 1}"

v = bump(bump(bump("1.4.2", "patch"), "minor"), "patch")
print(v.replace(".", ""))
`}`, 151, 0, '1.4.2 → 1.4.3 → 1.5.0 → 1.5.1, printed without dots: 151.', 'Semantic versioning'),
      nq('application', `What does this print?

${py`
import numpy as np
x = np.random.default_rng(0).random(10 ** 6)
a = x.sum()
b = sum(x[i::7].sum() for i in range(7))
print(int(abs(a - b) < 1e-9 * abs(a)))
`}`, 1, 0, 'Summing in a different order changes the last bits but agrees to a relative tolerance of 10⁻⁹: 1.', 'Floating-point order'),
      nq('application', 'A lock file pins 8 direct dependencies, which bring in 37 indirect ones. How many packages does it pin in total?', 45, 0, '8 + 37 = 45: a lock file pins indirect dependencies too.', 'Lock files'),
      mc('concept', 'Why do scientific projects benefit from conda environments in particular?', [
        ['Conda also installs non-Python libraries (compilers, numerical libraries, file-format libraries) at matching versions', 'Correct.'],
        ['Conda makes Python faster', 'Not inherently.'],
        ['pip cannot install NumPy', 'It can.'],
        ['Conda environments never change', 'They change when you update them.'],
      ], 'Science depends on compiled libraries.', 'Environment managers'),
      mc('transfer', 'You submit a paper and want reviewers to rerun your analysis in two years. The best combination?', [
        ['Tag the code, archive it with a DOI, and include a lock file or container recipe plus the data location', 'Correct.'],
        ['Say “uses NumPy” in the methods', 'Too vague.'],
        ['Send your laptop', 'Not practical.'],
        ['Rely on the latest versions working', 'They may not.'],
      ], 'Code, data and environment together.', 'Long-term reproducibility'),
      mc('interpretation', 'Your result reproduces to 12 significant digits on a colleague’s machine, but not all 16. What is the most likely explanation?', [
        ['Floating-point operations ran in a different order (threads, BLAS, CPU), changing the last digits: compare with a tolerance', 'Correct.'],
        ['One machine is broken', 'Unlikely.'],
        ['The environment was not recorded', 'Possible but not needed to explain last-digit differences.'],
        ['The result is wrong', 'Twelve agreeing digits is reproduction.'],
      ], 'Reproducible within tolerance.', 'Numerical reproducibility', 3),
    ],
  },
  {
    id: 'sci-u8-8-4',
    title: 'Testing Scientific Code',
    core: r`Scientific code is hard to test because the right answer is usually unknown: that is why we compute it. Yet it can be tested well, with four kinds of test.

**Compare floats with tolerances.** Never \`==\`. Use \`math.isclose(a, b, rel_tol=...)\`, \`np.isclose\`, \`np.allclose\` or, in tests, \`np.testing.assert_allclose(actual, expected, rtol=..., atol=...)\`, which prints a clear report when it fails. \`atol\` matters near zero, where a relative tolerance is meaningless.

**1. Known solutions.** Run the code on cases with exact answers: an integral of a polynomial, an ODE with a formula solution, a fit to noise-free data.

**2. Convergence tests.** Check that the error falls at the expected rate as the step shrinks (topics 3.2 and 4.1). This catches bugs that still give plausible numbers.

**3. Properties.** Check what must hold whatever the answer: conservation of mass or energy, symmetry, positivity, probabilities summing to 1, agreement of two different methods.

**4. Regression tests.** Save the output of a trusted version and check later versions against it (with a tolerance), so refactoring cannot silently change results.

${py`
# pytest
import numpy as np

def rk4(f, y0, t_end, n):
    h, t, y = t_end / n, 0.0, np.asarray(y0, dtype=float)
    for _ in range(n):
        k1 = f(t, y)
        k2 = f(t + h / 2, y + h / 2 * k1)
        k3 = f(t + h / 2, y + h / 2 * k2)
        k4 = f(t + h, y + h * k3)
        y = y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
        t += h
    return y

def test_exact_solution():
    y = rk4(lambda t, y: -y, [1.0], 1.0, 50)
    np.testing.assert_allclose(y, [np.exp(-1)], rtol=1e-8)

def test_fourth_order():
    errs = [abs(rk4(lambda t, y: -y, [1.0], 1.0, n)[0] - np.exp(-1)) for n in (10, 20)]
    assert 14 < errs[0] / errs[1] < 18

def test_energy_conserved():
    y = rk4(lambda t, y: np.array([y[1], -y[0]]), [1.0, 0.0], 2 * np.pi, 400)
    assert np.isclose(y[0] ** 2 + y[1] ** 2, 1.0, rtol=1e-8)

print("3 tests defined")
# Output:
# 3 tests defined
`}

The verification script for this course runs these test functions, as \`pytest\` would.

**Stochastic code.** Fix the seed for a deterministic test, and test statistical properties with tolerances set from the standard error (for example, the mean of 10⁵ draws within 4 SE of the true mean), so a correct test fails only very rarely.

**Test the edges**: empty arrays, a single point, zeros, NaN, very large values. And when you find a bug, first write the test that exposes it, then fix it.`,
    terms: [
      ['Tolerance', 'The allowed difference (relative rtol, absolute atol) when comparing floating-point results.'],
      ['Convergence test', 'A test that the numerical error decreases at the theoretical rate as resolution increases.'],
      ['Property test', 'A test of an invariant that must hold for any input, such as conservation or symmetry.'],
      ['Regression test', 'A test comparing current output with saved output from a trusted version.'],
    ],
    math: [
      [r`|a-b|\le\text{atol}+\text{rtol}\,|b|`, 'The comparison used by np.isclose and assert_allclose.'],
      [r`\left|\bar X-\mu\right|<4\,\frac{\sigma}{\sqrt n}`, 'A statistical test tolerance that fails by chance less than 0.01% of the time.'],
    ],
    example: {
      title: 'A test that cannot fail',
      q: 'A test checks `assert simulate(seed=1) == simulate(seed=1)`. What does it test, and what would be better?',
      a: r`Only that the function is deterministic for a fixed seed. It would still pass if the simulation were completely wrong. Better tests compare with a known solution (a case with an exact answer), check properties such as conservation or the right long-run mean within a statistical tolerance, and compare with saved output from a validated version.`,
    },
    pitfall: ['If the code runs and the plots look reasonable, it is correct.', 'Many published errors came from code that ran and produced plausible plots. Known-solution and convergence tests catch errors the eye cannot.'],
    extension: ['Method of manufactured solutions', 'For partial differential equation codes with no known solutions, choose any smooth function as the “solution”, compute the source term it implies, feed that to the code, and check that the code recovers your function at the expected order. It turns every solver into one with a known answer.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
print(int(0.1 + 0.2 == 0.3) * 10 + int(np.isclose(0.1 + 0.2, 0.3)))
`}`, hint: 'Exact equality fails for floats.', num: 1, tol: 0, why: '== gives False (0); isclose gives True (1).' },
      { p: `What does this print?

${py`
import numpy as np
print(int(np.isclose(1e-10, 0.0)) * 10 + int(np.isclose(1e-10, 0.0, atol=0)))
`}`, hint: 'The default atol is 1e-8.', num: 10, tol: 0, why: 'With default atol = 1e-8, 1e-10 counts as close to 0 (1); with atol = 0 it does not (0).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
try:
    np.testing.assert_allclose([1.0, 2.0, 3.0], [1.0, 2.001, 3.0], rtol=1e-4)
    print(0)
except AssertionError:
    np.testing.assert_allclose([1.0, 2.0, 3.0], [1.0, 2.001, 3.0], rtol=1e-3)
    print(1)
`}`, 1, 0, 'A relative difference of 5 × 10⁻⁴ fails at rtol = 1e-4 and passes at 1e-3: prints 1.', 'Tolerances'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(2024)
n = 100000
x = rng.exponential(2.0, n)
se = 2.0 / np.sqrt(n)
print(int(abs(x.mean() - 2.0) < 4 * se))
`}`, 1, 0, 'The mean of 10⁵ exponential draws lies within 4 SE of 2 (fails by chance less than 0.01% of the time).', 'Statistical tests'),
      nq('application', 'A convergence test halves the step of a second-order method twice. If the first error is 0.032, what error should the third run give?', 0.002, 1e-12, '0.032 / 4 / 4 = 0.002.', 'Convergence tests'),
      mc('concept', 'Why do scientific tests use a tolerance rather than exact equality?', [
        ['Floating-point results depend on rounding and operation order, so correct code can differ in the last digits', 'Correct.'],
        ['Because scientific code is usually wrong', 'Not the reason.'],
        ['Because == is slow', 'It is fast.'],
        ['Because NumPy forbids ==', 'It allows it.'],
      ], 'Equal within tolerance.', 'Float comparison'),
      mc('transfer', 'You refactor a 2,000-line simulation for speed and want to be sure the results did not change. What test do you add first?', [
        ['A regression test comparing key outputs with saved results from the old version, within a tolerance', 'Correct.'],
        ['A test that the new code runs without error', 'Too weak.'],
        ['A test that output files exist', 'Says nothing about values.'],
        ['No test: compare plots by eye', 'Misses subtle changes.'],
      ], 'Protect results during refactoring.', 'Regression tests'),
      mc('interpretation', 'A mass-balance test shows total mass increasing by 0.3% per 1,000 steps in a closed reaction model. What is the best reading?', [
        ['A bug or an unsuitable method: a closed system must conserve mass, so find the source before trusting results', 'Correct.'],
        ['Acceptable rounding error', '0.3% steady growth is far above rounding.'],
        ['The chemistry creates mass', 'Not in a closed reaction system.'],
        ['Remove the test', 'The test did its job.'],
      ], 'Property tests catch real bugs.', 'Conservation checks', 3),
    ],
  },
];
