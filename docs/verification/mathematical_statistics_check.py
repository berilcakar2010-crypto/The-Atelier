#!/usr/bin/env python3
"""Independent verification of the Mathematical Statistics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_ms_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 85 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the formula the notes teach:
   - distribution facts from SciPy's distributions (quantiles, means,
     variances, tail probabilities), not from printed tables;
   - estimators by solving the moment equations with SymPy and by
     maximising the log-likelihood numerically;
   - expectations and MSEs by numerical integration over the sampling
     distribution, and Fisher information by differentiating with SymPy;
   - conditional probabilities given a sufficient statistic by listing
     every sequence with exact fractions;
   - Wilson intervals by inverting the score test with Brent's method, and
     the delta method by a numerical derivative;
   - regression and ANOVA with scipy.stats.linregress and f_oneway;
   - posteriors by numerical integration of likelihood × prior on the
     parameter, not by the conjugate update rules.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and pick items are decided by
   computation where possible (exact enumeration, simulation, likelihood
   ratios, conjugate densities on a grid); the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is re-derived: exact coverage with SciPy's
   binomial and independently coded intervals, the uniform simulation
   rebuilt from the same Park–Miller generator, and power from
   scipy.stats.binom.

Run: python3 docs/verification/mathematical_statistics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set MS_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F

import numpy as np
import sympy as sp
from scipy import integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('MS_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_ms_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


N = stats.norm
Z975 = N.ppf(0.975)
Z95 = N.ppf(0.95)


def quad(f, a, b):
    return integrate.quad(f, a, b, limit=200)[0]


def argmax(f, lo, hi):
    return optimize.minimize_scalar(lambda x: -f(x), bounds=(lo, hi), method='bounded', options={'xatol': 1e-10}).x


# ------------------------------------------------------------ estimation

def moment_solve(eqs, unknowns, pick=0):
    sol = sp.solve(eqs, unknowns, dict=True)
    sol = [s for s in sol if all(v.is_positive for v in s.values())]
    return sol[pick]


TH, LAM, K, S, P = sp.symbols('theta lambda k s p', positive=True)


def fisher_bernoulli(p0):
    x = sp.Symbol('x')
    logf = x * sp.log(P) + (1 - x) * sp.log(1 - P)
    d2 = sp.diff(logf, P, 2)
    info = -(d2.subs(x, 1) * P + d2.subs(x, 0) * (1 - P))
    return float(sp.simplify(info).subs(P, p0))


def cond_prob_sequence(n, seq):
    """Pr(X = seq | sum = t) for Bernoulli(p), listing every sequence, at two values of p."""
    t = sum(seq)
    vals = []
    for p in (F(1, 3), F(7, 10)):
        prob = lambda s: math.prod(p if x else 1 - p for x in s)
        tot = sum(prob(s) for s in itertools.product([0, 1], repeat=n) if sum(s) == t)
        vals.append(prob(seq) / tot)
    assert vals[0] == vals[1]
    return vals[0]


def poisson_conditional(n, total, lam=1.7):
    """E[X1 | T] and Pr(X1 = 0 | T) from Poisson pmfs, at an arbitrary λ."""
    pT = stats.poisson.pmf(total, n * lam)
    pm = [stats.poisson.pmf(x, lam) * stats.poisson.pmf(total - x, (n - 1) * lam) / pT for x in range(total + 1)]
    return sum(x * q for x, q in enumerate(pm)), pm[0]


def wilson_by_inversion(x, n, z=Z975):
    ph = x / n
    g = lambda p: abs(ph - p) - z * math.sqrt(p * (1 - p) / n)
    lo = optimize.brentq(g, 1e-12, ph if ph > 0 else 1 - 1e-12) if ph < 1 else optimize.brentq(g, 1e-12, 1 - 1e-12)
    hi = optimize.brentq(g, ph if ph > 0 else 1e-12, 1 - 1e-12) if ph > 0 else lo
    if ph == 0:
        lo, hi = 0.0, lo
    return lo, hi


def wald(x, n, z=Z975):
    ph = x / n
    h = z * math.sqrt(ph * (1 - ph) / n)
    return ph - h, ph + h


# ------------------------------------------------------------ testing

def z_power(n, delta, sigma, two_sided=False):
    shift = delta * math.sqrt(n) / sigma
    if two_sided:
        return N.sf(Z975 - shift) + N.cdf(-Z975 - shift)
    return N.sf(Z95 - shift)


def smallest_n(f, target=0.8):
    return next(n for n in range(1, 10000) if f(n) >= target)


def lrt_binomial(x, n, p0):
    ll = lambda p: stats.binom.logpmf(x, n, p)
    return 2 * (ll(argmax(ll, 1e-9, 1 - 1e-9)) - ll(p0))


def lrt_normal_mean(xbar, mu0, sigma, n):
    ll = lambda mu: N.logpdf(xbar, mu, sigma / math.sqrt(n))
    return 2 * (ll(argmax(ll, mu0 - 50, mu0 + 50)) - ll(mu0))


# ------------------------------------------------------------ regression and ANOVA

RX = np.array([1, 2, 3, 4, 5.0])
RY = np.array([2, 4, 5, 4, 5.0])
REG = stats.linregress(RX, RY)
RES = RY - (REG.intercept + REG.slope * RX)
SSE = float(np.sum(RES ** 2))
GROUPS = [[4, 5, 6], [6, 7, 8], [8, 9, 10]]
ANOVA = stats.f_oneway(*GROUPS)
GRAND = np.mean(sum(GROUPS, []))
SSB = sum(len(g) * (np.mean(g) - GRAND) ** 2 for g in GROUPS)
SSW = sum(np.sum((np.array(g) - np.mean(g)) ** 2) for g in GROUPS)


# ------------------------------------------------------------ Bayes by integration

def posterior_moments(prior, lik, lo, hi):
    z = quad(lambda t: prior(t) * lik(t), lo, hi)
    m = quad(lambda t: t * prior(t) * lik(t), lo, hi) / z
    v = quad(lambda t: (t - m) ** 2 * prior(t) * lik(t), lo, hi) / z
    return m, v


def coin_post(heads, tails):
    b = F(1, 2) * F(4, 5) ** heads * F(1, 5) ** tails
    f = F(1, 2) * F(1, 2) ** (heads + tails)
    return b / (b + f)


FLAT_7_OF_10 = posterior_moments(lambda p: 1.0, lambda p: p ** 7 * (1 - p) ** 3, 0, 1)
NORMAL_POST = posterior_moments(lambda m: N.pdf(m, 0, 1), lambda m: N.pdf(3, m, 2 / math.sqrt(4)), -10, 10)
GAMMA_POST = posterior_moments(lambda l: stats.gamma.pdf(l, 2, scale=1), lambda l: math.prod(stats.poisson.pmf(c, l) for c in (3, 5, 4)), 0, 40)
BETA22_POST = posterior_moments(lambda p: stats.beta.pdf(p, 2, 2), lambda p: stats.binom.pmf(9, 10, p), 0, 1)
W12 = posterior_moments(lambda m: N.pdf(m, 0, 1), lambda m: N.pdf(1, m, 2 / math.sqrt(12)), -10, 10)[0]


def unif_max_mse(n, scale):
    """MSE of scale · max for uniform(0, 1), by integrating against the density n x^(n−1)."""
    return quad(lambda x: (scale * x - 1) ** 2 * n * x ** (n - 1), 0, 1)


MANUAL = [
    # 1.1
    ('ms-u1-1-1', 'c0', math.sqrt(stats.norm(scale=12).var() / 36), 'variance of the normal ÷ n'),
    ('ms-u1-1-1', 'c1', N.cdf(2) - N.cdf(-2), 'scipy normal'),
    ('ms-u1-1-1', 'q0', round(optimize.brentq(lambda n: 4 / math.sqrt(n) - 0.5, 1, 1000)), 'Brent root of σ/√n = 0.5'),
    ('ms-u1-1-1', 'q1', stats.norm(scale=3).var() / 4, 'scipy variance ÷ n'),
    ('ms-u1-1-1', 'q2', N(50, 8 / 4).sf(52), 'scipy normal tail of X̄'),
    # 1.2
    ('ms-u1-1-2', 'c0', stats.chi2(7).mean(), 'scipy χ²₇'),
    ('ms-u1-1-2', 'c1', stats.chi2(7).var(), 'scipy χ²₇'),
    ('ms-u1-1-2', 'q0', stats.t.ppf(0.975, 9), 'scipy t quantile'),
    ('ms-u1-1-2', 'q1', stats.t(5).var(), 'scipy t₅ variance'),
    ('ms-u1-1-2', 'q2', (4 / 9) ** 2 * stats.chi2(9).var(), 'S² = (σ²/9)·χ²₉'),
    # 2.1
    ('ms-u2-1', 'skip', 0, ''),
    ('ms-u2-2-1', 'c0', moment_solve([TH / 2 - sp.Rational(31, 10)], [TH])[TH], 'SymPy solve E X = θ/2'),
    ('ms-u2-2-1', 'c1', moment_solve([1 / LAM - sp.Rational(1, 4)], [LAM])[LAM], 'SymPy solve E X = 1/λ'),
    ('ms-u2-2-1', 'q0', moment_solve([K * TH - 8, K * TH ** 2 - 16], [K, TH])[K], 'SymPy solve kθ = 8, kθ² = 16'),
    ('ms-u2-2-1', 'q1', np.mean([2, 0, 3, 1, 4]), 'sample mean'),
    ('ms-u2-2-1', 'q2', moment_solve([10 * P - sp.Rational(7, 2)], [P])[P], 'SymPy solve 10p = 3.5'),
    # 2.2
    ('ms-u2-2-2', 'c0', argmax(lambda p: stats.binom.logpmf(7, 20, p), 1e-6, 1 - 1e-6), 'numerical maximum of the log-likelihood'),
    ('ms-u2-2-2', 'c1', max(np.linspace(0.1, 10, 9901), key=lambda t: (t ** -3 if t >= 2.3 - 1e-12 else 0)), 'likelihood θ⁻³·1{θ ≥ max} on a grid'),
    ('ms-u2-2-2', 'q0', argmax(lambda l: sum(stats.expon.logpdf(x, scale=1 / l) for x in (2, 4, 6)), 1e-4, 10), 'numerical maximum'),
    ('ms-u2-2-2', 'q1', argmax(lambda v: sum(N.logpdf(x, 5, math.sqrt(v)) for x in (2, 4, 6, 8)), 0.01, 50), 'numerical maximum in σ² (μ̂ = 5)'),
    ('ms-u2-2-2', 'q2', argmax(lambda q: stats.binom.logpmf(3, 10, math.sqrt(q)), 1e-6, 1 - 1e-6), 'maximise directly in q = p² for 3 of 10'),
    # 2.3
    ('ms-u2-2-3', 'c0', 8 / 4 * stats.chi2(3).mean() - 8, 'σ̂² = (σ²/n)·χ²₃'),
    ('ms-u2-2-3', 'c1', quad(lambda x: 1 - (x / 10) ** 4, 0, 10), '∫ Pr(max > x) dx'),
    ('ms-u2-2-3', 'q0', 4 * stats.uniform.var() / 10, 'Var(2X̄) = 4·Var U/n'),
    ('ms-u2-2-3', 'q1', unif_max_mse(10, 1), 'integrate (x − 1)² against 10x⁹'),
    ('ms-u2-2-3', 'q2', 1 / (100 * fisher_bernoulli(0.5)), 'Fisher information by SymPy'),
    # 2.4
    ('ms-u2-2-4', 'c0', cond_prob_sequence(3, (1, 0, 0)), 'list every sequence, two values of p'),
    ('ms-u2-2-4', 'c1', sum(1 for s in itertools.product([0, 1], repeat=5) if sum(s) == 2), 'list every sequence'),
    ('ms-u2-2-4', 'q0', cond_prob_sequence(4, (1, 1, 0, 0)), 'list every sequence, two values of p'),
    ('ms-u2-2-4', 'q1', poisson_conditional(3, 6)[0], 'Poisson pmfs at λ = 1.7'),
    ('ms-u2-2-4', 'q2', poisson_conditional(4, 2)[1], 'Poisson pmfs at λ = 1.7'),
    # 3.1
    ('ms-u3-3-1', 'c0', Z975 * 10 / 5, 'scipy normal quantile'),
    ('ms-u3-3-1', 'c1', stats.t.ppf(0.975, 8) * 6 / 3, 'scipy t₈ quantile'),
    ('ms-u3-3-1', 'q0', 9 * 4 / stats.chi2.ppf(0.025, 9), 'scipy χ²₉ quantile'),
    ('ms-u3-3-1', 'q1', smallest_n(lambda n: -Z975 * 10 / math.sqrt(n), -1), 'search for the first n'),
    ('ms-u3-3-1', 'q2', 8 / stats.beta(5, 1).ppf(0.05), 'max/θ ~ Beta(5, 1) in scipy'),
    # 3.2
    ('ms-u3-3-2', 'c0', (lambda iv: (iv[1] - iv[0]) / 2)(wald(40, 100)), 'Wald interval'),
    ('ms-u3-3-2', 'c1', Z975 * math.sqrt(stats.poisson(4).var() / 100), 'scipy Poisson variance'),
    ('ms-u3-3-2', 'q0', (lambda iv: iv[1] - iv[0])(wald(0, 20)), 'Wald interval'),
    ('ms-u3-3-2', 'q1', (0.3001 ** 2 - 0.2999 ** 2) / 0.0002 * math.sqrt(0.3 * 0.7 / 100), 'numerical derivative × se'),
    ('ms-u3-3-2', 'q2', sum(wilson_by_inversion(40, 100)) / 2, 'score test inverted by Brent'),
    # 4.1
    ('ms-u4-4-1', 'c0', N(0, 0.5).ppf(0.95), 'scipy quantile of X̄ ~ N(0, 1/4)'),
    ('ms-u4-4-1', 'c1', stats.binom.sf(7, 10, 0.5), 'scipy binomial tail'),
    ('ms-u4-4-1', 'q0', N(1, 0.5).sf(N(0, 0.5).ppf(0.95)), 'scipy'),
    ('ms-u4-4-1', 'q1', stats.binom.sf(7, 10, 0.7), 'scipy binomial tail'),
    ('ms-u4-4-1', 'q2', N(1, 0.5).cdf(N(0, 0.5).ppf(0.95)), 'scipy'),
    # 4.2
    ('ms-u4-4-2', 'c0', lrt_normal_mean(10.6, 10, 2, 25), 'maximise the likelihood numerically'),
    ('ms-u4-4-2', 'c1', lrt_binomial(60, 100, 0.5), 'maximise the likelihood numerically'),
    ('ms-u4-4-2', 'q0', stats.chi2.sf(4.027, 1), 'scipy χ²₁ tail'),
    ('ms-u4-4-2', 'q1', 3 - 1, 'free means 3, under H₀ 1 (simulated in the lab-game checks)'),
    ('ms-u4-4-2', 'q2', math.exp(-lrt_normal_mean(10 + 1.5 * 2 / 5, 10, 2, 25) / 2), 'Λ from the numerical LRT at Z = 1.5'),
    # 4.3
    ('ms-u4-4-3', 'c0', smallest_n(lambda n: z_power(n, 5, 10)), 'search for the first n with power ≥ 0.8'),
    ('ms-u4-4-3', 'c1', z_power(25, 5, 10), 'scipy normal'),
    ('ms-u4-4-3', 'q0', smallest_n(lambda n: z_power(n, 5, 10, True)), 'search, counting both tails'),
    ('ms-u4-4-3', 'q1', z_power(25, 0, 10), 'power at δ = 0'),
    ('ms-u4-4-3', 'q2', z_power(100, 2, 10), 'scipy normal'),
    # 5.1
    ('ms-u5-5-1', 'c0', REG.slope, 'scipy linregress'),
    ('ms-u5-5-1', 'c1', REG.intercept, 'scipy linregress'),
    ('ms-u5-5-1', 'q0', SSE, 'sum of squared residuals'),
    ('ms-u5-5-1', 'q1', REG.rvalue ** 2, 'squared correlation'),
    ('ms-u5-5-1', 'q2', REG.intercept + 6 * REG.slope, 'fitted line'),
    # 5.2
    ('ms-u5-5-2', 'c0', SSE / 3, 'SSE/(n − 2)'),
    ('ms-u5-5-2', 'c1', REG.stderr, 'scipy linregress standard error'),
    ('ms-u5-5-2', 'q0', REG.slope / REG.stderr, 'slope ÷ standard error'),
    ('ms-u5-5-2', 'q1', REG.pvalue, 'scipy linregress p-value'),
    ('ms-u5-5-2', 'q2', stats.t.ppf(0.975, 3) * REG.stderr, 'scipy t₃ quantile × se'),
    # 5.3
    ('ms-u5-5-3', 'c0', SSB, 'group means'),
    ('ms-u5-5-3', 'c1', ANOVA.statistic, 'scipy f_oneway'),
    ('ms-u5-5-3', 'q0', SSW, 'within-group squares'),
    ('ms-u5-5-3', 'q1', ANOVA.pvalue, 'scipy f_oneway'),
    ('ms-u5-5-3', 'q2', stats.f.ppf(0.95, 2, 6), 'scipy F quantile'),
    # 6.1
    ('ms-u6-6-1', 'c0', coin_post(3, 0), 'Bayes with exact fractions'),
    ('ms-u6-6-1', 'c1', FLAT_7_OF_10[0], 'integrate p⁷(1 − p)³'),
    ('ms-u6-6-1', 'q0', argmax(lambda p: p ** 7 * (1 - p) ** 3, 0, 1), 'numerical maximum of the posterior'),
    ('ms-u6-6-1', 'q1', coin_post(3, 1), 'Bayes with exact fractions'),
    ('ms-u6-6-1', 'q2', F(1, 2) * F(1, 2) + F(1, 2) * F(4, 5), 'total probability'),
    # 6.2
    ('ms-u6-6-2', 'c0', NORMAL_POST[0], 'integrate prior × likelihood'),
    ('ms-u6-6-2', 'c1', GAMMA_POST[0], 'integrate prior × likelihood'),
    ('ms-u6-6-2', 'q0', NORMAL_POST[1], 'integrate prior × likelihood'),
    ('ms-u6-6-2', 'q1', BETA22_POST[0], 'integrate prior × likelihood'),
    ('ms-u6-6-2', 'q2', W12, 'posterior mean with x̄ = 1, prior mean 0'),
    # 6.3
    ('ms-u6-6-3', 'c0', N(1.5, math.sqrt(0.5)).ppf(0.975) - 1.5, 'scipy normal quantile'),
    ('ms-u6-6-3', 'c1', quad(lambda p: p ** 7 * (1 - p) ** 3, 0.5, 1) / quad(lambda p: p ** 7 * (1 - p) ** 3, 0, 1), 'integrate the posterior'),
    ('ms-u6-6-3', 'q0', stats.beta(8, 4).ppf(0.025), 'scipy Beta quantile'),
    ('ms-u6-6-3', 'q1', stats.beta(8, 4).ppf(0.975), 'scipy Beta quantile'),
    ('ms-u6-6-3', 'q2', N(1.5, math.sqrt(0.5)).sf(0), 'scipy normal tail'),
]
MANUAL = [m for m in MANUAL if m[1] != 'skip']


# ------------------------------------------------------------ prose

def exact_sample_moments(pop, n):
    """Exact E X̄, Var X̄, E S², E σ̂² and E S over every ordered sample (with replacement) from a finite population."""
    mu = F(sum(pop), len(pop))
    var = sum((F(x) - mu) ** 2 for x in pop) / len(pop)
    ex = ev = es2 = emle = 0
    es = 0.0
    samples = list(itertools.product(pop, repeat=n))
    for s in samples:
        m = F(sum(s), n)
        ss = sum((F(x) - m) ** 2 for x in s)
        ex += m
        ev += (m - mu) ** 2
        es2 += ss / (n - 1)
        emle += ss / n
        es += math.sqrt(ss / (n - 1))
    k = len(samples)
    return dict(mu=mu, var=var, ex=ex / k, vx=ev / k, es2=es2 / k, emle=emle / k, es=es / k)


POP = exact_sample_moments([0, 1, 5], 3)

PROSE = [
    ('1.1 core: σ = 12, n = 36 give standard error 2', 2, 12 / math.sqrt(36), 0),
    ('1.1 core: E X̄ = μ (every sample of 3 from {0, 1, 5})', 1, float(POP['ex'] == POP['mu']), 0),
    ('1.1 core: Var X̄ = σ²/n (same enumeration)', 1, float(POP['vx'] == POP['var'] / 3), 0),
    ('1.1 core: E S² = σ² (same enumeration)', 1, float(POP['es2'] == POP['var']), 0),
    ('1.1 core: Pr(X̄ > 52) ≈ 0.159', 0.159, N(50, 2).sf(52), 0.0005),
    ('1.1 example: Pr(|Z| < 2) ≈ 0.954', 0.954, N.cdf(2) - N.cdf(-2), 0.001),
    ('1.1 extension: √(0.25/1000) ≈ 0.016', 0.016, math.sqrt(0.25 / 1000), 0.0005),
    ('1.1 extension: 1.96 × that is about 3 points', 0.03, Z975 * math.sqrt(0.25 / 1000), 0.002),
    ('1.2 core: t_k² ~ F(1, k): 95% points agree (k = 9)', stats.t.ppf(0.975, 9) ** 2, stats.f.ppf(0.95, 1, 9), 1e-6),
    ('1.2 core: mean of F(d₁, d₂) is d₂/(d₂ − 2) (F(3, 8))', 8 / 6, stats.f(3, 8).mean(), 1e-9),
    ('1.2 core: normal 97.5% point 1.960', 1.960, Z975, 0.0005),
    ('1.2 core: Var S² = 32/9 by simulation (n = 10, σ² = 4, 200,000 samples)', 32 / 9, float(np.var(np.var(np.random.default_rng(1).normal(0, 2, (200000, 10)), axis=1, ddof=1))), 0.05),
    ('2.1 core: gamma x̄ = 6, v̂ = 12 give θ̂ = 2, k̂ = 3', 1, float(moment_solve([K * TH - 6, K * TH ** 2 - 12], [K, TH]) == {K: 3, TH: 2}), 0),
    ('2.1 example: sample 1, 2, 9 gives 2X̄ = 8 < 9', 8, 2 * np.mean([1, 2, 9]), 0),
    ('2.2 example: MLE σ̂² = 5 for 2, 4, 6, 8; S² = 20/3', 20 / 3, float(np.var([2, 4, 6, 8], ddof=1)), 1e-12),
    ('2.2 core: Bernoulli Fisher information 1/(p(1 − p)) at p = 0.3', 1 / 0.21, fisher_bernoulli(0.3), 1e-9),
    ('2.3 core: E σ̂² = (n − 1)σ²/n (enumeration)', 1, float(POP['emle'] == POP['var'] * F(2, 3)), 0),
    ('2.3 core: MSE of (n + 1)/n · max at n = 10 is 0.0083', 0.0083, unif_max_mse(10, 1.1), 0.00005),
    ('2.3 core: MSE of max at n = 10 is 0.0152', 0.0152, unif_max_mse(10, 1), 0.00005),
    ('2.3 example: E M² = 10/12 at n = 10', 10 / 12, quad(lambda x: x * x * 10 * x ** 9, 0, 1), 1e-9),
    ('2.4 core: X₁ | T = t ~ Bin(t, 1/n): Pr(X₁ = 1 | T = 5), n = 3', stats.binom.pmf(1, 5, 1 / 3), poisson_conditional_pm1 := (lambda n, t, lam=0.9: stats.poisson.pmf(1, lam) * stats.poisson.pmf(t - 1, (n - 1) * lam) / stats.poisson.pmf(t, n * lam))(3, 5), 1e-12),
    ('3.1 core: 95% t₈ point is 2.306', 2.306, stats.t.ppf(0.975, 8), 0.0005),
    ('3.1 core: χ²₉ points 19.02 and 2.70', 19.02 + 2.70, stats.chi2.ppf(0.975, 9) + stats.chi2.ppf(0.025, 9), 0.01),
    ('3.1 core: lower end 36/19.02 = 1.89', 1.89, 36 / stats.chi2.ppf(0.975, 9), 0.005),
    ('3.1 example: 0.05^(1/5) ≈ 0.549', 0.549, 0.05 ** 0.2, 0.0005),
    ('3.2 core: Wald se for 40 of 100 is 0.049', 0.049, math.sqrt(0.24 / 100), 0.0005),
    ('3.2 example: Wilson centre for 0 of 20 is about 0.08', 0.08, sum(wilson_by_inversion(0, 20)) / 2, 0.001),
    ('3.2 core: Wilson centre equals (x + z²/2)/(n + z²) at 40 of 100', (40 + Z975 ** 2 / 2) / (100 + Z975 ** 2), sum(wilson_by_inversion(40, 100)) / 2, 1e-7),
    ('4.1 core: size 56/1024 ≈ 0.055', 56 / 1024, stats.binom.sf(7, 10, 0.5), 1e-12),
    ('4.1 core: power Pr(Z > −0.355) ≈ 0.639', 0.639, N.sf(-0.355), 0.0005),
    ('4.1 core: the likelihood ratio is increasing in x̄ (normal) and x (binomial)', 1, float(np.all(np.diff([N.pdf(x, 1, 0.5) / N.pdf(x, 0, 0.5) for x in np.linspace(-2, 3, 50)]) > 0) and np.all(np.diff([stats.binom.pmf(x, 10, 0.7) / stats.binom.pmf(x, 10, 0.5) for x in range(11)]) > 0)), 0),
    ('4.1 core: no binomial cutoff gives size exactly 0.05', 1, float(all(abs(stats.binom.sf(c - 1, 10, 0.5) - 0.05) > 1e-3 for c in range(11))), 0),
    ('4.2 core: Pr(χ²₁ > 2.25) ≈ 0.134', 0.134, stats.chi2.sf(2.25, 1), 0.0005),
    ('4.2 core: Pr(χ²₁ > 4.03) ≈ 0.045', 0.045, stats.chi2.sf(lrt_binomial(60, 100, 0.5), 1), 0.0005),
    ('4.2 core: −2 log Λ = Z² is exactly χ²₁ (simulated 95% point vs 3.84)', stats.chi2.ppf(0.95, 1), float(np.quantile(np.random.default_rng(2).standard_normal(400000) ** 2, 0.95)), 0.03),
    ('4.3 core: power 0.804 at n = 25, δ = 5', 0.804, z_power(25, 5, 10), 0.0005),
    ('4.3 core: sample size 24.7 one-sided', 24.7, ((Z95 + N.ppf(0.8)) * 2) ** 2, 0.05),
    ('4.3 core: sample size 31.4 two-sided', 31.4, ((Z975 + N.ppf(0.8)) * 2) ** 2, 0.05),
    ('4.3 core: power equals α at δ = 0', 0.05, z_power(9, 0, 10), 1e-12),
    ('5.1 core: S_xx = 10 and S_xy = 6', 16, float(np.sum((RX - 3) ** 2) + np.sum((RX - 3) * (RY - 4))), 1e-12),
    ('5.1 core: residuals −0.8, 0.6, 1.0, −0.6, −0.2', 0, float(np.max(np.abs(RES - np.array([-0.8, 0.6, 1.0, -0.6, -0.2])))), 1e-12),
    ('5.1 core: SST = 6', 6, float(np.sum((RY - 4) ** 2)), 1e-12),
    ('5.2 core: SSR = 3.6 and F = 4.5 = t²', 4.5, (6 - SSE) / (SSE / 3), 1e-9),
    ('5.2 core: t² = F', (REG.slope / REG.stderr) ** 2, (6 - SSE) / (SSE / 3), 1e-9),
    ('5.2 core: 95% t₃ point is 3.182', 3.182, stats.t.ppf(0.975, 3), 0.0005),
    ('5.2 core: interval 0.6 ± 0.90 contains 0', 1, float(REG.slope - stats.t.ppf(0.975, 3) * REG.stderr < 0), 0),
    ('5.3 core: MSW = 1 and MSB = 12', 13, SSW / 6 + SSB / 2, 1e-12),
    ('5.3 core: with k = 2, F = t² for the pooled t test', stats.ttest_ind([4, 5, 6], [6, 7, 9]).statistic ** 2, stats.f_oneway([4, 5, 6], [6, 7, 9]).statistic, 1e-9),
    ('6.1 core: prior predictive 0.65 and 0.512/0.637', 0.512 / 0.637, float(coin_post(3, 0)), 1e-12),
    ('6.1 core: posterior mean 0.667 lies between 0.5 and 0.7', 1, float(0.5 < FLAT_7_OF_10[0] < 0.7), 0),
    ('6.2 core: Beta(2, 2) and 9 of 10 give mean 11/14', 11 / 14, stats.beta(11, 3).mean(), 1e-12),
    ('6.2 core: Gamma(14, 4) has mean 3.5', 3.5, stats.gamma(14, scale=1 / 4).mean(), 1e-12),
    ('6.2 core: posterior variance 0.5 is below both 1 and σ²/n = 1', 1, float(NORMAL_POST[1] < 1 - 1e-6), 0),
    ('6.3 core: 1.96√0.5 = 1.39', 1.39, Z975 * math.sqrt(0.5), 0.005),
    ('6.3 core: Beta(8, 4) quantiles 0.390 and 0.891', 0.390 + 0.891, stats.beta(8, 4).ppf(0.025) + stats.beta(8, 4).ppf(0.975), 0.001),
    ('6.3 example: Pr(p > 0.5) = 1 − 232/2048', 1 - 232 / 2048, stats.beta(8, 4).sf(0.5), 1e-12),
    ('6.3 example: Pr(Bin(11, 0.5) ≤ 7) is the same number', stats.binom.cdf(7, 11, 0.5), stats.beta(8, 4).sf(0.5), 1e-12),
    ('6.3 core: Φ(1.5/√0.5) ≈ 0.983', 0.983, N.cdf(1.5 / math.sqrt(0.5)), 0.0005),
    ('6.3 core: flat prior on a normal mean gives the z interval (posterior sd by integration)', 2 / math.sqrt(4), math.sqrt(posterior_moments(lambda m: 1.0, lambda m: N.pdf(3, m, 1), -20, 25)[1]), 1e-6),
    ('6.3 core: the HPD interval of Beta(8, 4) is shorter than the equal-tailed one', 1, float(min(stats.beta(8, 4).ppf(a + 0.95) - stats.beta(8, 4).ppf(a) for a in np.linspace(0.0005, 0.0495, 99)) < stats.beta(8, 4).ppf(0.975) - stats.beta(8, 4).ppf(0.025)), 0),
]


# ------------------------------------------------------------ benches

def first(cands, f, target, tol=1e-9):
    return next(c for c in cands if abs(f(c) - target) <= tol)


SOLVE = {
    ('ms-u1-1-1', 0): (1.5, first(range(1, 201), lambda n: math.sqrt(stats.norm(scale=12).var() / n), 1.5)),
    ('ms-u1-1-2', 0): (1.25, first(range(3, 41), lambda k: stats.t(k).var(), 1.25)),
    ('ms-u2-2-1', 0): (3, first(np.arange(1, 15.01, 0.5), lambda m: float(moment_solve([K * TH - sp.nsimplify(m), K * TH ** 2 - 12], [K, TH])[K]), 3)),
    ('ms-u2-2-2', 0): (1, round(argmax(lambda p: stats.binom.logpmf(7, 20, p), 0.01, 0.99), 2)),
    ('ms-u2-2-3', 0): (0.95, first(range(1, 61), lambda n: stats.beta(n, 1).mean(), 0.95)),
    ('ms-u2-2-4', 0): (252, first(range(11), lambda t: sum(1 for s in itertools.product([0, 1], repeat=10) if sum(s) == t), 252)),
    ('ms-u3-3-1', 0): (Z975, first(range(4, 401), lambda n: Z975 * 10 / math.sqrt(n), Z975)),
    ('ms-u3-3-2', 0): (Z975 * math.sqrt(0.25 / 400), 400),
    ('ms-u4-4-1', 0): (Z95 / 5, first(range(1, 101), lambda n: N(0, 1 / math.sqrt(n)).ppf(0.95), Z95 / 5)),
    ('ms-u4-4-2', 0): (lrt_binomial(60, 100, 0.5), 60),
    ('ms-u4-4-3', 0): (z_power(25, 5, 10), 25),
    ('ms-u5-5-1', 0): (SSE, REG.slope),
    ('ms-u5-5-2', 0): (0.2, first(range(1, 61), lambda s: math.sqrt((SSE / 3) / s), 0.2)),
    ('ms-u5-5-3', 0): (ANOVA.statistic, 3),
    ('ms-u6-6-1', 0): (float(coin_post(5, 0)), 5),
    ('ms-u6-6-2', 0): (BETA22_POST[0], 9),
    ('ms-u6-6-3', 0): (stats.beta(8, 4).sf(0.5), 7),
}


def bench_checks(benches):
    seen = set()
    for b in benches:
        for tn in b['tunes']:
            key = (b['id'], tn['round'])
            if key not in SOLVE:
                record(b['id'], f"round {tn['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = SOLVE[key]
            target, pos = float(target), float(pos)
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g: abs(g[0] - pos))
            e = abs(val - tn['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {tn['round']} solvable at {pos:.4g}", score >= 0.9, f"grid {v:.4g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


def lr_constant(lik, x, y, thetas):
    """True when L(θ; x)/L(θ; y) is the same for every θ (or both are zero)."""
    ratios = []
    for t in thetas:
        a, b = lik(x, t), lik(y, t)
        if a == 0 and b == 0:
            continue
        if a == 0 or b == 0:
            return False
        ratios.append(a / b)
    return len(ratios) > 0 and max(ratios) - min(ratios) < 1e-9 * max(ratios)


def sim_lrt_mean(kind, reps=4000):
    rng = np.random.default_rng(11)
    out = []
    for _ in range(reps):
        if kind == 'one-mean':
            out.append((rng.normal(0, 1, 25).mean() * 5) ** 2)
        elif kind == 'three-means':
            g = rng.normal(0, 1, (3, 10))
            m = g.mean(axis=1)
            out.append(10 * np.sum((m - m.mean()) ** 2))
        elif kind == 'die':
            c = rng.multinomial(600, [1 / 6] * 6)
            out.append(2 * sum(o * math.log(o / 100) for o in c if o > 0))
        else:
            tab = rng.multinomial(1200, [1 / 12] * 12).reshape(3, 4)
            e = np.outer(tab.sum(1), tab.sum(0)) / tab.sum()
            out.append(2 * float(np.sum(np.where(tab > 0, tab * np.log(np.where(tab > 0, tab, 1) / e), 0))))
    return float(np.mean(out))


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    # 1.1 pick
    bern2 = exact_sample_moments([0, 1], 2)
    comp = {
        'Its expected value is μ': POP['ex'] == POP['mu'],
        'Its variance is σ²/n': POP['vx'] == POP['var'] / 3,
        'Its standard deviation is σ/n': math.isclose(math.sqrt(POP['vx']), math.sqrt(POP['var']) / 3),
        'It is exactly normal for every population and every n': len({F(a + b, 2) for a in (0, 1) for b in (0, 1)}) > 3,
    }
    for text, want in lists[('ms-u1-1-1', 1)]['options']:
        if text in comp:
            record('ms-u1-1-1', f'pick {text}', comp[text] == want, 'exact enumeration' if 'normal' not in text else 'X̄ of 2 Bernoulli trials takes 3 values')
        else:
            reason('ms-u1-1-1', f'pick {text}', want)
    # 1.2 match: means
    means = {r'$\chi^2_k$': (stats.chi2(7).mean(), 7), r'$t_k$ ($k>1$)': (stats.t(5).mean(), 0), r'$F(d_1,d_2)$ ($d_2>2$)': (stats.f(3, 8).mean(), 8 / 6), r'$\bar X$ from $N(\mu,\sigma^2)$': (float(POP['ex']), float(POP['mu']))}
    for left, right in lists[('ms-u1-1-2', 1)]['pairs']:
        a, b = means[left]
        record('ms-u1-1-2', f'match {left} → {right}', abs(a - b) < 1e-9, 'scipy means (k = 7, t₅, F(3, 8)); X̄ by enumeration')
    # 2.1 match: moment estimators by solving
    m, v = sp.symbols('m v', positive=True)
    solved = {
        'Uniform$(0,\\theta)$': (sp.solve(TH / 2 - m, TH)[0], 2 * m),
        'Exponential with rate $\\lambda$': (sp.solve(1 / LAM - m, LAM)[0], 1 / m),
        'Binomial$(10,p)$': (sp.solve(10 * P - m, P)[0], m / 10),
        'Gamma shape $k$': (moment_solve([K * TH - m, K * TH ** 2 - v], [K, TH])[K], m ** 2 / v),
    }
    for left, right in lists[('ms-u2-2-1', 1)]['pairs']:
        got, want = solved[left]
        record('ms-u2-2-1', f'match {left} → {right}', sp.simplify(got - want) == 0, f'SymPy gives {got}')
    reason('ms-u2-2-2', 'order: steps of maximum likelihood', lists[('ms-u2-2-2', 1)]['steps'][0].startswith('Write the likelihood') and lists[('ms-u2-2-2', 1)]['steps'][-1].startswith('Check'))
    # 2.3 sort: bias, computed
    n = 5
    bias = {
        '$\\bar X$ for $\\mu$': float(POP['ex'] - POP['mu']),
        '$S^2$ (divisor $n-1$) for $\\sigma^2$': float(POP['es2'] - POP['var']),
        '$\\frac{n+1}n\\max X_i$ for uniform $\\theta$': (n + 1) / n * stats.beta(n, 1).mean() - 1,
        '$\\hat p=s/n$ for $p$': sum(stats.binom.pmf(s, 10, 0.3) * s / 10 for s in range(11)) - 0.3,
        '$\\frac1n\\sum(X_i-\\bar X)^2$ for $\\sigma^2$': float(POP['emle'] - POP['var']),
        '$\\max X_i$ for uniform $\\theta$': stats.beta(n, 1).mean() - 1,
        '$S$ for $\\sigma$': POP['es'] - math.sqrt(POP['var']),
        '$1/\\bar X$ for an exponential rate': stats.gamma(n, scale=1 / (n * 2.0)).expect(lambda x: 1 / x) - 2.0,
    }
    for text, b in lists[('ms-u2-2-3', 1)]['items']:
        record('ms-u2-2-3', f'sort {text}', (abs(bias[text]) > 1e-6) == (b == 1), f'bias {bias[text]:+.4g}')
    # 2.4 match: sufficiency through constant likelihood ratios
    bern = lambda x, p: math.prod(p if xi else 1 - p for xi in x)
    norm2 = lambda x, th: math.prod(N.pdf(xi, th[0], th[1]) for xi in x)
    unif0 = lambda x, t: t ** -len(x) if max(x) <= t else 0.0
    unif1 = lambda x, t: 1.0 if t <= min(x) and max(x) <= t + 1 else 0.0
    suff = {
        'Bernoulli(p)': lr_constant(bern, (1, 0, 0), (0, 0, 1), np.linspace(0.05, 0.95, 19)),
        'Normal(μ, σ²), both unknown': lr_constant(norm2, (0, 3, 3), (1, 1, 4), [(mu, s) for mu in (-1, 0, 2.5) for s in (0.5, 1, 3)]),
        'Uniform(0, θ)': lr_constant(unif0, (0.2, 0.9), (0.5, 0.9), np.linspace(0.1, 3, 59)),
        'Uniform(θ, θ + 1)': lr_constant(unif1, (0.3, 0.5, 0.9), (0.3, 0.7, 0.9), np.linspace(-0.5, 0.5, 101)) and not lr_constant(unif1, (0.3, 0.5, 0.9), (0.1, 0.5, 0.9), np.linspace(-0.5, 0.5, 101)),
    }
    for left, right in lists[('ms-u2-2-4', 1)]['pairs']:
        record('ms-u2-2-4', f'match {left} → {right}', suff[left], 'likelihood ratio of two samples with equal T is constant in θ')
    # 3.1 match: pivots by simulation
    rng = np.random.default_rng(5)
    xs = rng.normal(3, 2, (100000, 8))
    ys = rng.normal(0, 5, (100000, 6))
    piv = {
        '$\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}$': ((xs.mean(1) - 3) / (2 / math.sqrt(8)), N.ppf(0.95)),
        '$\\frac{\\bar X-\\mu}{S/\\sqrt n}$': ((xs.mean(1) - 3) / (xs.std(1, ddof=1) / math.sqrt(8)), stats.t.ppf(0.95, 7)),
        '$\\frac{(n-1)S^2}{\\sigma^2}$': (7 * xs.var(1, ddof=1) / 4, stats.chi2.ppf(0.95, 7)),
        '$\\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}$': ((xs.var(1, ddof=1) / 4) / (ys.var(1, ddof=1) / 25), stats.f.ppf(0.95, 7, 5)),
    }
    for left, right in lists[('ms-u3-3-1', 1)]['pairs']:
        sample, q = piv[left]
        frac = float(np.mean(sample <= q))
        record('ms-u3-3-1', f'match {left} → {right}', abs(frac - 0.95) < 0.004, f'simulated Pr(Q ≤ 95% point) = {frac:.4f}')
    # 3.2 pick: Wald facts, computed
    def cov(nn, p, kind):
        f = wald if kind == 'wald' else wilson_by_inversion
        return sum(stats.binom.pmf(x, nn, p) for x in range(nn + 1) if f(x, nn)[0] - 1e-12 <= p <= f(x, nn)[1] + 1e-12)
    grid = np.linspace(0.05, 0.95, 19)
    wald_err = np.mean([abs(cov(20, p, 'wald') - 0.95) for p in grid])
    wil_err = np.mean([abs(cov(20, p, 'wilson') - 0.95) for p in grid])
    w = lambda nn: wald(nn // 2, nn)[1] - wald(nn // 2, nn)[0]
    comp = {
        'Its true coverage can fall well below 95% for small n': cov(10, 0.1, 'wald') < 0.9,
        'With 0 successes it collapses to the single point 0': wald(0, 20) == (0.0, 0.0),
        'The Wilson interval usually has coverage closer to 95%': wil_err < wald_err,
        'Its width shrinks like 1/√n': abs(w(100) / w(400) - 2) < 1e-9,
        'Its coverage is exactly 95% for every n and p': all(abs(cov(nn, p, 'wald') - 0.95) < 1e-6 for nn in (10, 20) for p in grid),
        'Its width does not depend on n': w(100) == w(400),
    }
    for text, want in lists[('ms-u3-3-2', 1)]['options']:
        record('ms-u3-3-2', f'pick {text}', comp[text] == want, f'exact coverage (mean |error| Wald {wald_err:.3f}, Wilson {wil_err:.3f} at n = 20)')
    for text, b in lists[('ms-u4-4-1', 1)]['items']:
        reason('ms-u4-4-1', f'sort {text}', ('declared biased' in text or 'stopped' in text or 'flagged' in text or 'convicted' in text) == (b == 0))
    # 4.2 match: degrees of freedom by simulating −2 log Λ
    sims = {'One normal mean, σ known': sim_lrt_mean('one-mean'), 'Equality of 3 normal means': sim_lrt_mean('three-means'), 'A fair die (6 faces, fully specified)': sim_lrt_mean('die'), 'Independence in a 3 × 4 table': sim_lrt_mean('table')}
    for left, right in lists[('ms-u4-4-2', 1)]['pairs']:
        record('ms-u4-4-2', f'match {left} → {right}', round(sims[left]) == int(right), f'simulated mean of −2 log Λ = {sims[left]:.3f}')
    # 4.3 pick: power changes, computed with the z-test power
    base = z_power(25, 5, 10)
    alpha_power = lambda a: N.sf(N.ppf(1 - a) - 2.5)
    comp = {
        'A larger sample size': z_power(36, 5, 10) > base,
        'A larger true effect': z_power(25, 6, 10) > base,
        'Less noise (smaller σ)': z_power(25, 5, 8) > base,
        'A larger significance level α': alpha_power(0.1) > base,
        'A smaller sample size': z_power(16, 5, 10) > base,
        'A smaller significance level α': alpha_power(0.01) > base,
    }
    for text, want in lists[('ms-u4-4-3', 1)]['options']:
        record('ms-u4-4-3', f'pick {text}', comp[text] == want, 'z-test power')
    # 5.1 pick: properties on the example data
    l1 = lambda c: float(np.sum(np.abs(RY - c[0] - c[1] * RX)))
    best_l1 = optimize.minimize(l1, [REG.intercept, REG.slope], method='Nelder-Mead', options={'xatol': 1e-10, 'fatol': 1e-12}).fun
    sxx, sxy = float(np.sum((RX - 3) ** 2)), float(np.sum((RX - 3) * (RY - 4)))
    comp = {
        'The residuals sum to zero': abs(RES.sum()) < 1e-12,
        'The line passes through (x̄, ȳ)': abs(REG.intercept + REG.slope * RX.mean() - RY.mean()) < 1e-12,
        'The residuals are uncorrelated with x': abs(float(np.sum(RES * (RX - RX.mean())))) < 1e-12,
        'R² equals the squared correlation r²': abs(1 - SSE / 6 - np.corrcoef(RX, RY)[0, 1] ** 2) < 1e-12,
        'It minimises the sum of absolute residuals': best_l1 >= l1([REG.intercept, REG.slope]) - 1e-9,
        'Its slope is Sxx/Sxy': abs(sxx / sxy - REG.slope) < 1e-12,
    }
    for text, want in lists[('ms-u5-5-1', 1)]['options']:
        record('ms-u5-5-1', f'pick {text}', comp[text] == want, 'computed on the example data')
    reason('ms-u5-5-2', 'order: fit, s², se, t, compare', lists[('ms-u5-5-2', 1)]['steps'][0].startswith('Fit') and lists[('ms-u5-5-2', 1)]['steps'][-1].startswith('Compare'))
    vals = {'SSB': SSB, 'SSW': SSW, 'MSB': SSB / 2, 'MSW': SSW / 6}
    for left, right in lists[('ms-u5-5-3', 1)]['pairs']:
        record('ms-u5-5-3', f'match {left} → {right}', abs(vals[left] - float(right)) < 1e-12, f'{vals[left]:g}')
    reason('ms-u6-6-1', 'order: prior, likelihood, posterior, summary, sensitivity', lists[('ms-u6-6-1', 1)]['steps'][0].startswith('Choose a prior') and lists[('ms-u6-6-1', 1)]['steps'][2].startswith('Multiply'))
    # 6.2 match: conjugacy by comparing prior × likelihood with the claimed family on a grid
    def prop(f, g, pts):
        r = [f(t) / g(t) for t in pts]
        return max(r) - min(r) < 1e-8 * max(r)
    pg = np.linspace(0.05, 0.95, 19)
    conj = {
        'Binomial success probability': prop(lambda p: stats.beta.pdf(p, 2, 3) * stats.binom.pmf(4, 9, p), lambda p: stats.beta.pdf(p, 6, 8), pg),
        'Poisson rate': prop(lambda l: stats.gamma.pdf(l, 2, scale=1) * math.prod(stats.poisson.pmf(c, l) for c in (3, 5, 4)), lambda l: stats.gamma.pdf(l, 14, scale=1 / 4), np.linspace(0.5, 8, 16)),
        'Normal mean, σ known': prop(lambda mm: N.pdf(mm, 0, 1) * N.pdf(3, mm, 1), lambda mm: N.pdf(mm, 1.5, math.sqrt(0.5)), np.linspace(-1, 4, 11)),
        'Multinomial probabilities': prop(lambda q: stats.dirichlet.pdf(q, [1, 2, 3]) * stats.multinomial.pmf([2, 1, 4], 7, q), lambda q: stats.dirichlet.pdf(q, [3, 3, 7]), [np.array([a, b, 1 - a - b]) for a in (0.1, 0.2, 0.3) for b in (0.2, 0.3, 0.4)]),
    }
    for left, right in lists[('ms-u6-6-2', 1)]['pairs']:
        record('ms-u6-6-2', f'match {left} → {right}', conj[left], 'prior × likelihood ∝ claimed posterior density')
    for text, b in lists[('ms-u6-6-3', 1)]['items']:
        reason('ms-u6-6-3', f'sort {text}', (('probability of containing' in text) or ('prior' in text) or ('posterior' in text)) == (b == 0))


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def practical_checks(pr):
    def cov(nn, p, kind):
        f = wald if kind == 'wald' else wilson_by_inversion
        return sum(stats.binom.pmf(x, nn, p) for x in range(nn + 1) if f(x, nn)[0] - 1e-12 <= p <= f(x, nn)[1] + 1e-12)
    for row in pr['coverage']:
        n, p = row['n'], row['p']
        a, b = cov(n, p, 'wald'), cov(n, p, 'wilson')
        record('interval-coverage', f'n = {n}: Wald {row["wald"]:.4f}, Wilson {row["wilson"]:.4f} (scipy binomial, Wilson by score inversion)', abs(a - row['wald']) < 1e-9 and abs(b - row['wilson']) < 1e-9, f'{a:.4f}, {b:.4f}')
        record('interval-coverage', f'n = {n}: both inside the chart range [0.6, 1]', 0.6 <= a <= 1 and 0.6 <= b <= 1)
    for row in pr['uniform']:
        n = row['n']
        rnd = park_miller(4242 + n)
        a = b = 0.0
        for _ in range(20000):
            u = [next(rnd) for _ in range(n)]
            a += (2 * sum(u) / n - 1) ** 2
            b += ((n + 1) / n * max(u) - 1) ** 2
        a, b = a / 20000, b / 20000
        same = abs(a - row['mom']) < 1e-12 and abs(b - row['max']) < 1e-12
        record('uniform-estimators', f'n = {n}: MSEs {row["mom"]:.5f} and {row["max"]:.5f} rebuilt from Park–Miller', same)
        th_a, th_b = 4 * stats.uniform.var() / n, unif_max_mse(n, (n + 1) / n)
        record('uniform-estimators', f'n = {n}: within 5% of the integrated MSEs {th_a:.5f} and {th_b:.5f}', abs(a / th_a - 1) < 0.05 and abs(b / th_b - 1) < 0.05, f'{a / th_a - 1:+.3f}, {b / th_b - 1:+.3f}')
        record('uniform-estimators', f'n = {n}: ratio {a / b:.3f} near (n + 2)/3 = {(n + 2) / 3:.3f} and inside the chart range [0, 8]', abs(a / b / ((n + 2) / 3) - 1) < 0.06 and 0 <= a / b <= 8)
    for row in pr['power']:
        p = row['p']
        want = stats.binom.sf(14, 20, p)
        record('binomial-power', f'p = {p}: power {row["power"]:.4f} = scipy Pr(X ≥ 15)', abs(want - row['power']) < 1e-12, f'{want:.6f}')
        record('binomial-power', f'p = {p}: inside the chart range [0, 1]', 0 <= want <= 1)


def note_values(notes):
    out = {}
    for nt in notes:
        for i, c in enumerate(nt.get('checks') or []):
            out[(nt['id'], f'c{i}')] = (c['num'], c.get('tol') or 0)
        k = 0
        for q in nt.get('qs') or []:
            if q.get('num') is not None:
                out[(nt['id'], f'q{k}')] = (q['num'], q.get('tol') or 0)
                k += 1
    return out


def main():
    data = load()
    claimed = note_values(data['notes'])
    covered = set()
    for topic, slot, value, label in MANUAL:
        key = (topic, slot)
        if key not in claimed:
            record(topic, f'{slot} {label}: no such numeric answer', False)
            continue
        covered.add(key)
        num, tol = claimed[key]
        value = float(value)
        ok = abs(num - value) <= max(tol, 1e-9) + 1e-12
        record(topic, f'{slot} {label}', ok, f'app {num} vs {value:.6g} (tol {tol})')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated:.6g} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    list_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r_ for r_ in results if not r_[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed; "
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
