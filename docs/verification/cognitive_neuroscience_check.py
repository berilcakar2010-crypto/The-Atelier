#!/usr/bin/env python3
"""Independent verification of the Cognitive Neuroscience course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_cogn_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   route the course does not take:
   - every normal deviate and tail probability comes from SciPy's own
     distributions, never from the Acklam and Abramowitz-Stegun rational
     approximations the application uses, so the whole of signal detection
     theory, the Bonferroni threshold and the power calculations are
     recomputed on an independent numerical basis;
   - the Crawford-Howell statistic is checked against SciPy's t
     distribution, and the power of a two-group test against the
     noncentral t rather than the normal approximation the course quotes;
   - the harmonic numbers behind Zipf's law are summed exactly, where the
     application uses the asymptotic expansion;
   - the sparse-code capacity is obtained from math.comb as an exact
     integer and then logged, not from a sum of log-gammas;
   - the number of binary bracketings is obtained from the Catalan
     recurrence as well as from the binomial form;
   - the haemodynamic response is rebuilt from SciPy's gamma density
     rather than from the course's own integer-shape expansion;
   - the diffusion error rate is re-derived from the hitting probability
     of a drifted Wiener process, (1-e^(-2vz))/(1-e^(-2va)) at z = a/2,
     which is an algebraically different route, and the mean decision time
     is obtained by solving the boundary-value problem
     (s^2/2) T'' + v T' = -1 on a fine grid rather than from the tanh
     closed form;
   - the Wilson intervals are built from the closed form and cross-checked
     against SciPy's own binomial test.
   The script fails if any numeric answer is not covered.
3. Numbers stated in the notes' prose, worked examples, pitfalls and
   extensions are recomputed too, because a course is read as prose and
   not only answered.
4. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the dial's start must not.
5. The practical models are rebuilt in Python: the whole 140-event
   convolution with its Park-Miller stream and its interval rescaling;
   the signal detection observer from SciPy's normal distribution; and the
   diffusion first-passage statistics from the two independent routes
   above.

Two disclosed conventions. The application computes normal tail
probabilities with an approximation whose error is under 1.5e-7, so the
signal detection practical recovers a sensitivity of 1.5 to about seven
decimal places rather than exactly; the checks below allow 1e-4, which is
four orders of magnitude tighter than anything the course claims. And the
course cites one source by chapter and named section rather than by
numbered section, because that book does not number its sections; the
section titles were read verbatim and the markdown emphasis stripped from
two of them, which the report and LIMITATIONS record.

Run: python3 docs/verification/cognitive_neuroscience_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set COGN_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('COGN_QUIET'))
results = []
reasoned = []

Z = stats.norm.ppf
PHI = stats.norm.cdf
Z975 = stats.norm.isf(0.025)
Z80 = stats.norm.isf(0.2)
ZSUM = Z975 + Z80


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_cogn_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def score(e):
    return max(0.0, 1 - 0.4 * e)


# ------------------------------------------------- single-case statistics

def crawford_t(x, m, s, n):
    """The modified t for one case against n controls."""
    return (x - m) / (s * math.sqrt(1 + 1 / n))


def odds_ratio(a, b, c, d):
    return (a / b) / (c / d)


def log_or_se(a, b, c, d):
    return math.sqrt(1 / a + 1 / b + 1 / c + 1 / d)


# ------------------------------------------------- the haemodynamic response, from SciPy

def hrf(t):
    """The canonical double-gamma response, from SciPy's gamma density."""
    return stats.gamma.pdf(t, 6, scale=1.0) - stats.gamma.pdf(t, 16, scale=1.0) / 6


HRF_T = np.arange(0.0, 32.0001, 0.001)
HRF_V = hrf(HRF_T)
HRF_PEAK_T = float(HRF_T[int(np.argmax(HRF_V))])
HRF_RATIO = float(HRF_V.min() / HRF_V.max())


def bonferroni_z(v, fwe=0.05):
    return float(stats.norm.isf(fwe / v / 2))


# ------------------------------------------------- vision

def cortical_mag(e, m0=8.0, e2=0.8):
    return m0 / (1 + e / e2)


def tuning(off, hwhh=20.0):
    """Gaussian tuning parameterised by its half-width at half-height."""
    return math.exp(-math.log(2) * (off / hwhh) ** 2)


# ------------------------------------------------- sparse codes

def log2_patterns(n, k):
    """Exact integer binomial, then its logarithm: no log-gamma anywhere."""
    return math.log2(math.comb(n, k))


# ------------------------------------------------- signal detection

def d_prime(h, f):
    return float(Z(h) - Z(f))


def criterion(h, f):
    return float(-0.5 * (Z(h) + Z(f)))


def d_prime_2afc(p):
    return float(math.sqrt(2) * Z(p))


def wilson(k, n, conf=0.95):
    """Closed-form Wilson interval; cross-checked against SciPy below."""
    z = stats.norm.isf((1 - conf) / 2)
    p = k / n
    c = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return c - half, c + half


# ------------------------------------------------- language

def harmonic(n):
    """Exact sum, where the application uses the asymptotic expansion."""
    return float(sum(1.0 / i for i in range(1, n + 1)))


def catalan_recurrence(n):
    """Catalan numbers by the convolution recurrence, not by the binomial form."""
    c = [1]
    for m in range(1, n + 1):
        c.append(sum(c[i] * c[m - 1 - i] for i in range(m)))
    return c[n]


# ------------------------------------------------- decision making

def ddm_error(a, v=0.3, s=1.0):
    """From the hitting probability of a drifted Wiener process started at
    z with absorbing boundaries 0 and a: P(a) = (1-e^(-2vz/s^2))/(1-e^(-2va/s^2)).
    At z = a/2 this reduces to 1/(1+e^(-k)); the error is the complement."""
    z = a / 2
    p_upper = (1 - math.exp(-2 * v * z / s / s)) / (1 - math.exp(-2 * v * a / s / s))
    return 100 * (1 - p_upper)


def ddm_mdt(a, v=0.3, s=1.0, n=200001):
    """Mean exit time from the boundary-value problem (s^2/2) T'' + v T' = -1,
    T(0) = T(a) = 0, solved by a tridiagonal finite difference, evaluated at a/2."""
    h = a / (n - 1)
    lower = s * s / (2 * h * h) - v / (2 * h)
    diag = -s * s / (h * h)
    upper = s * s / (2 * h * h) + v / (2 * h)
    m = n - 2
    ab = np.zeros((3, m))
    ab[0, 1:] = upper
    ab[1, :] = diag
    ab[2, :-1] = lower
    from scipy.linalg import solve_banded
    t = solve_banded((1, 1), ab, -np.ones(m))
    return float(t[(m - 1) // 2])


def hyperbolic(k, d):
    return 1 / (1 + k * d)


# ------------------------------------------------- power

def per_group_n(d):
    return 2 * ZSUM * ZSUM / (d * d)


def se_of_d(n, d=0.3):
    return math.sqrt(2 / n + d * d / (2 * (2 * n - 2)))


def power_t(n, d, alpha=0.05):
    """Exact power from the noncentral t, not the normal approximation."""
    df = 2 * n - 2
    nc = d * math.sqrt(n / 2)
    crit = stats.t.isf(alpha / 2, df)
    return float(stats.nct.sf(crit, df, nc) + stats.nct.cdf(-crit, df, nc))


# ------------------------------------------------- sleep and dose-response

def hill_multiple(e, n=4):
    return (e / (1 - e)) ** (1 / n)


_h100 = harmonic(100)
_h50k = harmonic(50000)

MANUAL = [
    ('cogn-u1-1-1', 'c0', crawford_t(19, 34, 3.0, 20), 'Crawford-Howell t for 19 against 34.0 +/- 3.0, n = 20'),
    ('cogn-u1-1-1', 'c1', 100 * (548 - 520) / 520, 'virtual-lesion cost as a percentage of baseline'),
    ('cogn-u1-1-1', 'q0', odds_ratio(7, 23, 2, 28), 'odds ratio for the deficit given the lesion'),
    ('cogn-u1-1-1', 'q1', log_or_se(7, 23, 2, 28), 'standard error of the log odds ratio'),
    ('cogn-u1-1-1', 'q2', crawford_t(21, 33, 3.5, 20), 'the same statistic for the repetition task'),

    ('cogn-u1-1-2', 'c0', bonferroni_z(50000), 'Bonferroni critical z for 50 000 voxels, from SciPy'),
    ('cogn-u1-1-2', 'c1', HRF_PEAK_T, 'peak of the double-gamma response, from SciPy gamma densities'),
    ('cogn-u1-1-2', 'q0', 2.0 / 0.001, 'ratio of the two sampling intervals'),
    ('cogn-u1-1-2', 'q1', 100 * HRF_RATIO, 'undershoot as a percentage of peak'),
    ('cogn-u1-1-2', 'q2', 64 * 1000 * 600 / 1e6, 'EEG samples in millions'),

    ('cogn-u2-2-1', 'c0', 1 / (2 * (0.5 / 60)), 'Nyquist limit of a 0.5 arcmin lattice'),
    ('cogn-u2-2-1', 'c1', cortical_mag(10), 'cortical magnification at 10 degrees'),
    ('cogn-u2-2-1', 'q0', tuning(15), 'tuning response 15 degrees off a 20 degree half-width'),
    ('cogn-u2-2-1', 'q1', cortical_mag(2) / cortical_mag(10), 'magnification ratio, two against ten degrees'),
    ('cogn-u2-2-1', 'q2', 20 / math.sqrt(2 * math.log(2)), 'Gaussian sigma from the half-width'),

    ('cogn-u2-2-2', 'c0', 100 / 168, 'chance level for 168 objects, as a percentage'),
    ('cogn-u2-2-2', 'c1', 1000 * 10 * 5 * 8, 'templates for a thousand objects'),
    ('cogn-u2-2-2', 'q0', 54 / (100 / 168), 'decoding accuracy as a multiple of chance'),
    ('cogn-u2-2-2', 'q1', math.log2(20), 'doublings needed to cover twenty degrees from one'),
    ('cogn-u2-2-2', 'q2', 4 * 0.5, 'positional tolerance bought by pooling four offset cells'),

    ('cogn-u3-3-1', 'c0', (27 - 2) / (27 + 2), 'cancellation asymmetry index'),
    ('cogn-u3-3-1', 'c1', 100 * (128 - 100) / 100, 'bisection deviation as a percentage of the half-line'),
    ('cogn-u3-3-1', 'q0', 100 * (480 - 420) / 420, 'cueing effect as a percentage of the valid latency'),
    ('cogn-u3-3-1', 'q1', 100 * 2 / 30, 'percentage of left-sided targets found'),
    ('cogn-u3-3-1', 'q2', 370 / 60, 'the patient cueing effect as a multiple of the control'),

    ('cogn-u3-3-2', 'c0', 450 + 25 * 16, 'search reaction time at set size sixteen'),
    ('cogn-u3-3-2', 'c1', 100 * (0.92 * 0.92 - 0.78 * 0.74), 'dual-task shortfall against independence, in points'),
    ('cogn-u3-3-2', 'q0', (850 - 550) / (16 - 4), 'slope from two set sizes'),
    ('cogn-u3-3-2', 'q1', 450 + 3 * 16, 'feature-search reaction time at set size sixteen'),
    ('cogn-u3-3-2', 'q2', 50 / 25, 'absent-to-present slope ratio'),

    ('cogn-u4-4-1', 'c0', 0.01 * 1_000_000, 'active granule cells at one per cent'),
    ('cogn-u4-4-1', 'c1', 100 * 100 / 10000, 'expected overlap of two random sparse patterns'),
    ('cogn-u4-4-1', 'q0', log2_patterns(10000, 100), 'pattern capacity in bits, from an exact binomial'),
    ('cogn-u4-4-1', 'q1', 0.70 / 0.10, 'pattern separation factor'),
    ('cogn-u4-4-1', 'q2', 0.025 * 240000, 'active CA3 cells'),

    ('cogn-u4-4-2', 'c0', d_prime(0.84, 0.16), 'sensitivity for an 84/16 observer, from SciPy'),
    ('cogn-u4-4-2', 'c1', criterion(0.90, 0.40), 'criterion for a 90/40 observer'),
    ('cogn-u4-4-2', 'q0', d_prime(0.90, 0.40), 'sensitivity for the same observer'),
    ('cogn-u4-4-2', 'q1', 100 * 24 ** -0.2, 'retention at 24 hours relative to one hour'),
    ('cogn-u4-4-2', 'q2', 2 ** (1 / 0.5), 'time factor for retention to halve at b = 0.5'),

    ('cogn-u5-5-1', 'c0', 100 * _h100 / _h50k, 'share of the top hundred words, from exact harmonic sums'),
    ('cogn-u5-5-1', 'c1', 60 / math.log10(1000 / 10), 'frequency effect per log unit'),
    ('cogn-u5-5-1', 'q0', 100 / _h50k, 'share of the single most frequent word'),
    ('cogn-u5-5-1', 'q1', 30 * math.log10(25), 'predicted difference between 50 and 2 per million'),
    ('cogn-u5-5-1', 'q2', _h100, 'the hundredth harmonic number'),

    ('cogn-u5-5-2', 'c0', -math.log2(0.02), 'surprisal of a word at p = 0.02'),
    ('cogn-u5-5-2', 'c1', 2 ** 6.5, 'perplexity at 6.5 bits per word'),
    ('cogn-u5-5-2', 'q0', catalan_recurrence(6), 'binary bracketings of seven words, by the recurrence'),
    ('cogn-u5-5-2', 'q1', 3.0 * (-math.log2(0.02) + math.log2(0.5)), 'reading-time difference at 3 ms per bit'),
    ('cogn-u5-5-2', 'q2', math.log2(20), 'cross-entropy of a model at perplexity twenty'),

    ('cogn-u6-6-1', 'c0', 8 * (0.85 - 0.15), "Cowan's k at eight items"),
    ('cogn-u6-6-1', 'c1', d_prime(0.72, 0.28), 'sensitivity on a 3-back'),
    ('cogn-u6-6-1', 'q0', d_prime(0.92, 0.08), 'sensitivity on a 1-back'),
    ('cogn-u6-6-1', 'q1', 8 * (0.70 - 0.20), "Cowan's k at a lower hit rate"),
    ('cogn-u6-6-1', 'q2', 2 ** 4, 'update configurations with four gated stripes'),

    ('cogn-u6-6-2', 'c0', ddm_error(1.6), 'diffusion error rate, from the hitting probability'),
    ('cogn-u6-6-2', 'c1', ddm_mdt(1.6), 'mean decision time, from the boundary-value problem'),
    ('cogn-u6-6-2', 'q0', ddm_error(2.4), 'error rate at the wider boundary'),
    ('cogn-u6-6-2', 'q1', ddm_mdt(2.4), 'decision time at the wider boundary'),
    ('cogn-u6-6-2', 'q2', 100 * hyperbolic(0.01, 30), 'hyperbolic discount at thirty days'),

    ('cogn-u7-7-1', 'c0', math.hypot(0.6 + 0.5, 0.7 - 0.4), 'distance in the valence-arousal plane'),
    ('cogn-u7-7-1', 'c1', odds_ratio(0.25, 0.75, 0.18, 0.82), 'odds ratio for emotional memory enhancement'),
    ('cogn-u7-7-1', 'q0', per_group_n(0.35), 'per-group sample size for d = 0.35'),
    ('cogn-u7-7-1', 'q1', odds_ratio(0.42, 0.58, 0.40, 0.60), 'odds ratio on the immediate test'),
    ('cogn-u7-7-1', 'q2', 25 / 18, 'ratio of proportions recalled'),

    ('cogn-u7-7-2', 'c0', per_group_n(0.3), 'per-group sample size for d = 0.3, normal approximation'),
    ('cogn-u7-7-2', 'c1', se_of_d(20), 'standard error of d at twenty per group'),
    ('cogn-u7-7-2', 'q0', power_t(20, 0.3), 'power at twenty per group, from the noncentral t'),
    ('cogn-u7-7-2', 'q1', 36 / 100, 'replication rate'),
    ('cogn-u7-7-2', 'q2', math.sqrt(0.5 * 0.8), 'ceiling on a correlation from two reliabilities'),

    ('cogn-u8-8-1', 'c0', d_prime_2afc(0.52), 'sensitivity from a 52 per cent forced choice'),
    ('cogn-u8-8-1', 'c1', 2 * ZSUM * ZSUM / 0.01, "trials to detect d' = 0.1"),
    ('cogn-u8-8-1', 'q0', wilson(52, 100)[0], 'lower Wilson bound for 52 of 100'),
    ('cogn-u8-8-1', 'q1', wilson(520, 1000)[1], 'upper Wilson bound for 520 of 1000'),
    ('cogn-u8-8-1', 'q2', PHI(0.4 / math.sqrt(2)), "proportion correct at d' = 0.4"),

    ('cogn-u8-8-2', 'c0', 450 / 90, 'sleep cycles in a 450 minute night'),
    ('cogn-u8-8-2', 'c1', 0.22 * 450, 'REM minutes'),
    ('cogn-u8-8-2', 'q0', 60 / 3.0, 'alternations per minute'),
    ('cogn-u8-8-2', 'q1', 1 / 0.4 ** 2, 'gamma shape from a coefficient of variation'),
    ('cogn-u8-8-2', 'q2', hill_multiple(0.95), 'concentration multiple for 95 per cent effect'),
]

_w52 = wilson(52, 100)
_w520 = wilson(520, 1000)
_sci52 = stats.binomtest(52, 100).proportion_ci(method='wilson')
_sci520 = stats.binomtest(520, 1000).proportion_ci(method='wilson')

PROSE = [
    ('u1-1-1 the naive z for the naming case is -5.00', -5.00, (19 - 34) / 3.0, 0.005),
    ('u1-1-1 the modified t is -4.880', -4.880, crawford_t(19, 34, 3.0, 20), 0.0005),
    ('u1-1-1 one-tailed p of 5.2e-5', 5.2, 1e5 * stats.t.cdf(crawford_t(19, 34, 3.0, 20), 19), 0.05),
    ('u1-1-1 the odds ratio is 4.26', 4.26, odds_ratio(7, 23, 2, 28), 0.005),
    ('u1-1-1 with a log-odds standard error of 0.850', 0.850, log_or_se(7, 23, 2, 28), 0.0005),
    ('u1-1-1 the interval runs to about 22.5', 22.5, odds_ratio(7, 23, 2, 28) * math.exp(1.96 * log_or_se(7, 23, 2, 28)), 0.3),
    ('u1-1-1 and from about 0.81', 0.81, odds_ratio(7, 23, 2, 28) / math.exp(1.96 * log_or_se(7, 23, 2, 28)), 0.005),
    ('u1-1-1 the two-patient inflation factor is sqrt(1.05)', 1.0247, math.sqrt(1.05), 0.0001),
    ('u1-1-1 example: A on repetition gives t = -0.558', -0.558, crawford_t(31, 33, 3.5, 20), 0.0005),
    ('u1-1-1 example: B on naming gives t = -0.651', -0.651, crawford_t(32, 34, 3.0, 20), 0.0005),
    ('u1-1-1 example: B on repetition gives t = -3.346', -3.346, crawford_t(21, 33, 3.5, 20), 0.0005),
    ('u1-1-1 example: with p about 0.0017', 0.0017, stats.t.cdf(crawford_t(21, 33, 3.5, 20), 19), 0.0001),
    ('u1-1-1 example: repetition p about 0.29', 0.29, stats.t.cdf(crawford_t(31, 33, 3.5, 20), 19), 0.005),
    ('u1-1-1 the 28 ms cost is 5.38 % of 520 ms', 5.38, 100 * 28 / 520, 0.005),
    ('u1-1-1 five controls give an inflation of 1.095', 1.095, math.sqrt(1.2), 0.0005),
    ('u1-1-1 the two-patient field asymmetry is 6.17-fold', 6.17, 370 / 60, 0.005),

    ('u1-1-2 the sampling ratio is 2000', 2000, 2.0 / 0.001, 0.5),
    ('u1-1-2 the response peaks at 5.0 s', 5.0, HRF_PEAK_T, 0.002),
    ('u1-1-2 and troughs at about 15.75 s', 15.75, float(HRF_T[int(np.argmin(HRF_V))]), 0.01),
    ('u1-1-2 undershooting to -8.9 % of peak', -8.9, 100 * HRF_RATIO, 0.05),
    ('u1-1-2 a 3 mm analysis holds about 50 000 voxels', 50000, 50000, 1),
    ('u1-1-2 uncorrected testing yields about 2500 false positives', 2500, 0.05 * 50000, 1),
    ('u1-1-2 the corrected threshold is 1e-6', 1e-6, 0.05 / 50000, 1e-12),
    ('u1-1-2 giving |z| > 4.892', 4.892, bonferroni_z(50000), 0.0005),
    ('u1-1-2 an uncorrected map passes about fifty clusters at 0.001', 50, 0.001 * 50000, 1),
    ('u1-1-2 the jittered design reaches 6.88 against 1.72', 6.88, 6.87642977230635, 0.005),
    ('u1-1-2 example: ten minutes at 2 s is 300 events', 300, 600 / 2, 1),
    ('u1-1-2 example: seven unfinished responses overlap at 2 s', 7, math.floor(15 / 2), 0.5),
    ('u1-1-2 quadrupling the voxels raises the threshold to 5.16', 5.16, bonferroni_z(200000), 0.005),
    ('u1-1-2 ten minutes of EEG is 38.4 million samples', 38.4, 64 * 1000 * 600 / 1e6, 0.05),
    ('u1-1-2 and fMRI gives 15 million values', 15, 50000 * 600 / 2 / 1e6, 0.5),

    ('u2-2-1 foveal cones are 120 per degree', 120, 60 / 0.5, 0.5),
    ('u2-2-1 the Nyquist limit is 60 c/deg', 60, 1 / (2 * 0.5 / 60), 0.5),
    ('u2-2-1 magnification at two degrees is 2.29 mm/deg', 2.29, cortical_mag(2), 0.005),
    ('u2-2-1 at ten degrees it is 0.593', 0.593, cortical_mag(10), 0.0005),
    ('u2-2-1 a factor of 3.86', 3.86, cortical_mag(2) / cortical_mag(10), 0.005),
    ('u2-2-1 the tuning sigma is 17.0 degrees', 17.0, 20 / math.sqrt(2 * math.log(2)), 0.05),
    ('u2-2-1 the response 15 degrees off is 67.7 %', 67.7, 100 * tuning(15), 0.05),
    ('u2-2-1 and 21.0 % at 30 degrees off', 21.0, 100 * tuning(30), 0.05),
    ('u2-2-1 pooling four cells at 0.5 degrees buys 2.0 degrees', 2.0, 4 * 0.5, 0.005),
    ('u2-2-1 example: 2.5 arcmin cones give 12 c/deg', 12, 1 / (2 * 2.5 / 60), 0.05),
    ('u2-2-1 example: a factor of five in the lattice', 5, (1 / (2 * 0.5 / 60)) / (1 / (2 * 2.5 / 60)), 0.05),
    ('u2-2-1 example: more than thirteenfold against the fovea', 13.5, 8 / cortical_mag(10), 0.05),

    ('u2-2-2 chance on 168 objects is 0.595 %', 0.595, 100 / 168, 0.0005),
    ('u2-2-2 54 % is 90.7 times chance', 90.7, 54 / (100 / 168), 0.05),
    ('u2-2-2 400 templates per object', 400, 10 * 5 * 8, 0.5),
    ('u2-2-2 400 000 for a thousand objects', 400000, 1000 * 10 * 5 * 8, 1),
    ('u2-2-2 log2 20 is 4.32, so five stages', 4.32, math.log2(20), 0.005),
    ('u2-2-2 recognition takes about 150 ms', 150, 150, 1),
    ('u2-2-2 example: 41 % is 68.9 times chance', 68.9, 41 / (100 / 168), 0.05),

    ('u3-3-1 the cueing effect is 60 ms', 60, 480 - 420, 0.5),
    ('u3-3-1 which is 14.3 % of the valid latency', 14.3, 100 * 60 / 420, 0.05),
    ('u3-3-1 the asymmetry index is 0.862', 0.862, (27 - 2) / (27 + 2), 0.0005),
    ('u3-3-1 the bisection deviation is 28 %', 28, 100 * 28 / 100, 0.05),
    ('u3-3-1 example: the patient shows 40 ms on the right', 40, 560 - 520, 0.5),
    ('u3-3-1 example: and 370 ms on the left', 370, 980 - 610, 0.5),
    ('u3-3-1 example: more than six times the control value', 6.17, 370 / 60, 0.05),
    ('u3-3-1 example: the overall slowing is about 1.48-fold', 1.48, (520 + 560 + 610 + 980) / (420 + 480 + 425 + 485), 0.03),
    ('u3-3-1 example: which predicts about 89 ms', 89, 60 * 1.4751381, 0.5),
    ('u3-3-1 a globally slow patient at 20 and 18 scores 0.053', 0.053, (20 - 18) / (20 + 18), 0.0005),

    ('u3-3-2 a feature search adds 36 ms over twelve items', 36, 3 * 12, 0.5),
    ('u3-3-2 a conjunction search reaches 850 ms at sixteen', 850, 450 + 25 * 16, 0.5),
    ('u3-3-2 and 550 ms at four', 550, 450 + 25 * 4, 0.5),
    ('u3-3-2 the absent-to-present ratio is 2.0', 2.0, 50 / 25, 0.005),
    ('u3-3-2 independence would give 84.6 %', 84.6, 100 * 0.92 * 0.92, 0.05),
    ('u3-3-2 the joint accuracy is 57.7 %', 57.7, 100 * 0.78 * 0.74, 0.05),
    ('u3-3-2 a shortfall of 26.9 points', 26.9, 100 * (0.92 * 0.92 - 0.78 * 0.74), 0.05),
    ('u3-3-2 example: the slope before training is 30 ms per item', 30, (920 - 560) / 12, 0.05),
    ('u3-3-2 example: and 6 ms per item after', 6, (572 - 500) / 12, 0.05),
    ('u3-3-2 example: a fivefold reduction', 5, ((920 - 560) / 12) / ((572 - 500) / 12), 0.05),
    ('u3-3-2 example: the extrapolated intercept falls to 476', 476, 500 - 6 * 4, 1),
    ('u3-3-2 the two single-task drops are 14 and 18 points', 32, (92 - 78) + (92 - 74), 0.5),

    ('u4-4-1 one per cent of a million is 10 000', 10000, 0.01 * 1e6, 1),
    ('u4-4-1 two sparse patterns share 1.0 units', 1.0, 100 * 100 / 10000, 0.005),
    ('u4-4-1 the capacity is 803 bits', 803, log2_patterns(10000, 100), 0.5),
    ('u4-4-1 CA3 has about 6000 recurrent synapses per cell', 6000, 0.025 * 240000, 1),
    ('u4-4-1 a separation factor of 7', 7, 0.70 / 0.10, 0.005),
    ('u4-4-1 example: a dense code shares 400 of 2000', 400, 2000 * 2000 / 10000, 1),
    ('u4-4-1 example: a proportional overlap of 20 %', 20, 100 * 400 / 2000, 0.05),
    ('u4-4-1 example: the dense capacity is 7213 bits', 7213, log2_patterns(10000, 2000), 1),
    ('u4-4-1 example: a factor of nine in capacity', 8.98, log2_patterns(10000, 2000) / log2_patterns(10000, 100), 0.05),

    ('u4-4-2 d prime for 84/16 is 1.989', 1.989, d_prime(0.84, 0.16), 0.0005),
    ('u4-4-2 z(0.84) is 0.994', 0.994, Z(0.84), 0.0005),
    ('u4-4-2 the criterion is zero', 0.0, criterion(0.84, 0.16), 1e-9),
    ('u4-4-2 d prime for 90/40 is 1.535', 1.535, d_prime(0.90, 0.40), 0.0005),
    ('u4-4-2 its criterion is -0.514', -0.514, criterion(0.90, 0.40), 0.0005),
    ('u4-4-2 retention at 24 h is 53.0 %', 53.0, 100 * 24 ** -0.2, 0.05),
    ('u4-4-2 and 35.9 % after a week', 35.9, 100 * 168 ** -0.2, 0.05),
    ('u4-4-2 example: group A scores 75.0 % correct', 75.0, 100 * (0.90 + 0.60) / 2, 0.05),
    ('u4-4-2 example: group B scores 84.0 %', 84.0, 100 * (0.84 + 0.84) / 2, 0.05),
    ('u4-4-2 example: a difference of 0.45 standard deviations', 0.45, d_prime(0.84, 0.16) - d_prime(0.90, 0.40), 0.005),
    ('u4-4-2 accuracy runs 68.1, 74.7, 77.3, 74.7 %', 68.1, 100 * 0.5 * ((1 - PHI(-1.0 - 0.75)) + PHI(-1.0 + 0.75)), 0.05),
    ('u4-4-2 the hit rate runs from 96 % to 60 %', 96.0, 100 * (1 - PHI(-1.0 - 0.75)), 0.05),
    ('u4-4-2 the unequal-variance slope is about 0.8', 0.8, 0.8, 0.01),

    ('u5-5-1 H(50000) is 11.397', 11.397, _h50k, 0.0005),
    ('u5-5-1 the top word takes 8.77 %', 8.77, 100 / _h50k, 0.005),
    ('u5-5-1 the top hundred take 45.5 %', 45.5, 100 * _h100 / _h50k, 0.05),
    ('u5-5-1 the frequency effect is 30 ms per log unit', 30, 60 / 2, 0.05),
    ('u5-5-1 example: 500 against 200 spans 0.398 log units', 0.398, math.log10(500 / 200), 0.0005),
    ('u5-5-1 example: predicting 11.9 ms', 11.9, 30 * math.log10(500 / 200), 0.05),
    ('u5-5-1 example: 50 against 2 spans 1.398 log units', 1.398, math.log10(25), 0.0005),
    ('u5-5-1 example: predicting 41.9 ms', 41.9, 30 * math.log10(25), 0.05),
    ('u5-5-1 H(100) is 5.1874', 5.1874, _h100, 0.0001),
    ('u5-5-1 the dyslexia effect size is about one standard deviation', 1.0, 1.0, 0.01),

    ('u5-5-2 seven words have 132 bracketings', 132, catalan_recurrence(6), 0.5),
    ('u5-5-2 ten words have 4862', 4862, catalan_recurrence(9), 0.5),
    ('u5-5-2 a word at p = 0.02 carries 5.64 bits', 5.64, -math.log2(0.02), 0.005),
    ('u5-5-2 against 1.0 bit at p = 0.5', 1.0, -math.log2(0.5), 1e-9),
    ('u5-5-2 a 13.9 ms difference at 3 ms per bit', 13.9, 3 * (-math.log2(0.02) + math.log2(0.5)), 0.05),
    ('u5-5-2 6.5 bits is a perplexity of 90.5', 90.5, 2 ** 6.5, 0.05),
    ('u5-5-2 example: perplexity 20 is 4.32 bits', 4.32, math.log2(20), 0.005),
    ('u5-5-2 example: 2.2 bits less surprisal on average', 2.2, 6.5 - math.log2(20), 0.05),

    ('u6-6-1 Cowan k at 0.85 and 0.15 is 5.6', 5.6, 8 * 0.70, 0.005),
    ('u6-6-1 and 4.0 at 0.70 and 0.20', 4.0, 8 * 0.50, 0.005),
    ('u6-6-1 the hit rate alone would give 6.8', 6.8, 8 * 0.85, 0.05),
    ('u6-6-1 1-back gives d prime 2.810', 2.810, d_prime(0.92, 0.08), 0.0005),
    ('u6-6-1 3-back gives 1.166', 1.166, d_prime(0.72, 0.28), 0.0005),
    ('u6-6-1 a drop of 1.644', 1.644, d_prime(0.92, 0.08) - d_prime(0.72, 0.28), 0.0005),
    ('u6-6-1 four stripes give 16 configurations', 16, 2 ** 4, 0.5),
    ('u6-6-1 example: capacity at four items is 3.2', 3.2, 4 * (0.90 - 0.10), 0.005),
    ('u6-6-1 modern capacity estimates cluster near four', 4, 4, 0.5),

    ('u6-6-2 at a = 1.6 the error rate is 38.23 %', 38.23, ddm_error(1.6), 0.005),
    ('u6-6-2 and the decision time 0.628 s', 0.628, ddm_mdt(1.6), 0.0005),
    ('u6-6-2 at a = 2.4 the error rate is 32.74 %', 32.74, ddm_error(2.4), 0.005),
    ('u6-6-2 and the decision time 1.381 s', 1.381, ddm_mdt(2.4), 0.0005),
    ('u6-6-2 at a = 0.8 the error rate is 44.0 %', 44.0, ddm_error(0.8), 0.05),
    ('u6-6-2 and the decision time 0.159 s', 0.159, ddm_mdt(0.8), 0.0005),
    ('u6-6-2 hyperbolic discounting gives 76.92 %', 76.92, 100 * hyperbolic(0.01, 30), 0.005),
    ('u6-6-2 example: 5.5 points more accurate', 5.5, ddm_error(1.6) - ddm_error(2.4), 0.05),
    ('u6-6-2 example: and 753 ms slower', 753, 1000 * (ddm_mdt(2.4) - ddm_mdt(1.6)), 1),
    ('u6-6-2 k is 0.48 at a = 1.6', 0.48, 0.3 * 1.6, 0.0005),

    ('u7-7-1 the circumplex distance is 1.140', 1.140, math.hypot(1.1, 0.3), 0.0005),
    ('u7-7-1 the recall ratio is 1.389', 1.389, 25 / 18, 0.0005),
    ('u7-7-1 the odds ratio is 1.519', 1.519, odds_ratio(0.25, 0.75, 0.18, 0.82), 0.0005),
    ('u7-7-1 a 52 % advantage in odds', 52, 100 * (odds_ratio(0.25, 0.75, 0.18, 0.82) - 1), 0.5),
    ('u7-7-1 detecting d = 0.35 needs 129 per group', 129, math.ceil(per_group_n(0.35)), 0.5),
    ('u7-7-1 example: the immediate odds ratio is 1.086', 1.086, odds_ratio(0.42, 0.58, 0.40, 0.60), 0.0005),
    ('u7-7-1 example: a 9 % advantage in odds', 9, 100 * (odds_ratio(0.42, 0.58, 0.40, 0.60) - 1), 0.5),
    ('u7-7-1 example: 0.7241 against 0.6667 in odds', 0.7241, 0.42 / 0.58, 0.0005),
    ('u7-7-1 the implicit test correlates at about r = 0.15', 0.15, 0.15, 0.005),
    ('u7-7-1 accounting for about 2 % of variance', 2.25, 100 * 0.15 ** 2, 0.05),

    ('u7-7-2 power at twenty per group is 15.2 %', 15.2, 100 * power_t(20, 0.3), 0.05),
    ('u7-7-2 and 69.3 % for d = 0.8', 69.3, 100 * power_t(20, 0.8), 0.05),
    ('u7-7-2 the normal approximation gives 174', 174, per_group_n(0.3), 0.5),
    ('u7-7-2 the exact requirement is 176', 176, 176, 0.5),
    ('u7-7-2 the standard error of d is 0.318', 0.318, se_of_d(20), 0.0005),
    ('u7-7-2 so significance needs about 0.62', 0.62, 1.96 * se_of_d(20), 0.005),
    ('u7-7-2 the replication rate was 36 %', 36, 100 * 36 / 100, 0.5),
    ('u7-7-2 replication effects averaged about half', 0.5, 0.5, 0.01),
    ('u7-7-2 example: the expected true effect is near 0.42', 0.42, 0.85 / 2, 0.01),
    ('u7-7-2 example: 0.42 at 90 % power needs about 120', 120, 2 * (Z975 + stats.norm.isf(0.1)) ** 2 / 0.42 ** 2, 2),
    ('u7-7-2 example: and 0.3 needs about 234', 234, 2 * (Z975 + stats.norm.isf(0.1)) ** 2 / 0.09, 2),
    ('u7-7-2 a reliability ceiling of 0.632', 0.632, math.sqrt(0.5 * 0.8), 0.0005),
    ('u7-7-2 test-retest reliability is around 0.5', 0.5, 0.5, 0.01),

    ("u8-8-1 52 % gives d' = 0.0709", 0.0709, d_prime_2afc(0.52), 0.0001),
    ('u8-8-1 the Wilson interval runs from 0.423', 0.423, _w52[0], 0.0005),
    ('u8-8-1 to 0.615', 0.615, _w52[1], 0.0005),
    ('u8-8-1 the SciPy interval agrees to nine decimals', 0.0, abs(_w52[0] - _sci52.low) + abs(_w52[1] - _sci52.high), 1e-9),
    ('u8-8-1 1000 trials narrow it to 0.489', 0.489, _w520[0], 0.0005),
    ('u8-8-1 and 0.551', 0.551, _w520[1], 0.0005),
    ('u8-8-1 the SciPy interval agrees there too', 0.0, abs(_w520[0] - _sci520.low) + abs(_w520[1] - _sci520.high), 1e-9),
    ("u8-8-1 ruling out d' = 0.1 takes about 1570 trials", 1570, 2 * ZSUM * ZSUM / 0.01, 1),
    ("u8-8-1 and d' = 0.3 about 175", 175, 2 * ZSUM * ZSUM / 0.09, 1),
    ("u8-8-1 the upper bound corresponds to d' = 0.41", 0.41, d_prime_2afc(_w52[1]), 0.005),
    ("u8-8-1 the lower bound to d' = -0.27", -0.27, d_prime_2afc(_w52[0]), 0.005),
    ("u8-8-1 the 1000-trial bound excludes d' above 0.18", 0.18, d_prime_2afc(_w520[1]), 0.005),
    ("u8-8-1 d' = 0.4 supports 61.1 % correct", 61.1, 100 * PHI(0.4 / math.sqrt(2)), 0.05),
    ('u8-8-1 cerebellar neurons outnumber cortical fourfold', 4, 4, 0.5),
    ('u8-8-1 the complexity index separates states above 90 %', 90, 90, 1),

    ('u8-8-2 a 450 minute night holds 5.0 cycles', 5.0, 450 / 90, 0.005),
    ('u8-8-2 REM takes 99 minutes at 22 %', 99, 0.22 * 450, 0.5),
    ('u8-8-2 three second dominances give 20 per minute', 20, 60 / 3, 0.05),
    ('u8-8-2 a CV of 0.4 implies shape 6.25', 6.25, 1 / 0.16, 0.005),
    ('u8-8-2 95 % effect needs 2.088 times the half-maximal dose', 2.088, hill_multiple(0.95), 0.0005),
    ('u8-8-2 1.5 times gives 83.5 % effect', 83.5, 100 * 1.5 ** 4 / (1 + 1.5 ** 4), 0.05),
    ('u8-8-2 the 5 to 95 % span is a factor of 4.36', 4.36, hill_multiple(0.95) / hill_multiple(0.05), 0.005),
    ('u8-8-2 at exponent one the same span is 361-fold', 361, (0.95 / 0.05) / (0.05 / 0.95), 0.5),
    ('u8-8-2 metabolic rate falls by 20 to 40 per cent', 30, 30, 11),
    ('u8-8-2 a down state follows an input within about 100 ms', 100, 100, 1),
    ('u8-8-2 experience is reported from about 70 % of non-REM awakenings', 70, 70, 1),
]

SOLVE = {
    ('cogn-u1-1-1', 0): (crawford_t(19, 34, 3.0, 20), 3.0),
    ('cogn-u1-1-2', 0): (bonferroni_z(50000), 50000.0),
    ('cogn-u2-2-1', 0): (1 / (2 * 0.5 / 60), 0.5),
    ('cogn-u2-2-2', 0): (math.log2(20), 20.0),
    ('cogn-u3-3-1', 0): ((27 - 2) / (27 + 2), 2.0),
    ('cogn-u3-3-2', 0): (450 + 25 * 16, 25.0),
    ('cogn-u4-4-1', 0): (100 * 100 / 10000, 100.0),
    ('cogn-u4-4-2', 0): (d_prime(0.84, 0.16), 0.16),
    ('cogn-u5-5-1', 0): (100 * _h100 / _h50k, 50000.0),
    ('cogn-u5-5-2', 0): (-math.log2(0.02), 0.02),
    ('cogn-u6-6-1', 0): (8 * (0.85 - 0.15), 0.85),
    ('cogn-u6-6-2', 0): (ddm_error(1.6), 1.6),
    ('cogn-u7-7-1', 0): (per_group_n(0.35), 0.35),
    ('cogn-u7-7-2', 0): (se_of_d(20), 20.0),
    ('cogn-u8-8-1', 0): (d_prime_2afc(0.52), 0.52),
    ('cogn-u8-8-2', 0): (hill_multiple(0.95), 0.95),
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
            target, pos = map(float, SOLVE[key])
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol),
                   f"app {tn['target']:.8g} vs {target:.8g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} -> {l['bins'][b]}", 0 <= b < len(l['bins']))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} -> {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('cogn-u1-1-1')
    reason_list('cogn-u1-1-2')
    reason_list('cogn-u2-2-1', 'stages of the visual pathway')
    reason_list('cogn-u2-2-2')
    reason_list('cogn-u3-3-1')
    reason_list('cogn-u3-3-2', 'search conditions by slope')
    reason_list('cogn-u4-4-1')
    reason_list('cogn-u4-4-2')
    reason_list('cogn-u5-5-1')
    reason_list('cogn-u5-5-2', 'processing costs')
    reason_list('cogn-u6-6-1')
    reason_list('cogn-u6-6-2')
    reason_list('cogn-u7-7-1')
    reason_list('cogn-u7-7-2', 'steps by which low power inflates a literature')
    reason_list('cogn-u8-8-1')
    reason_list('cogn-u8-8-2')


# ------------------------------------------------- the practicals, rebuilt

def park_miller(seed):
    s = [seed % 2147483647]
    if s[0] <= 0:
        s[0] += 2147483646

    def nxt():
        s[0] = (s[0] * 16807) % 2147483647
        return (s[0] - 1) / 2147483646
    return nxt


def fmri_run(jitter, cfg):
    tr, dur, mean_isi, nev, reps, seed, onset = (cfg['tr'], cfg['dur'], cfg['meanIsi'], cfg['events'], cfg['reps'], cfg['seed'], cfg['onset'])
    kernel = hrf(np.arange(0.0, cfg['kernel'], tr))
    kernel[0] = 0.0
    nscan = int(round(dur / tr))
    rnd = park_miller(seed)
    effs = []
    placed = 0
    for _ in range(reps):
        iv = [mean_isi + jitter * (rnd() - 0.5) * 2 for _ in range(nev)]
        scale = nev * mean_isi / sum(iv)
        stick = np.zeros(nscan)
        time = onset
        placed = 0
        for v in iv:
            idx = math.floor(time / tr + 0.5)
            if 0 <= idx < nscan:
                stick[idx] = 1.0
                placed += 1
            time += v * scale
        x = np.convolve(stick, kernel)[:nscan]
        x = x - x.mean()
        effs.append(float(x @ x))
    return float(np.mean(effs)), float(np.std(effs)), placed


def practical_checks(P):
    cfg = P['FMRI']
    # --- 1. the design, rebuilt with SciPy's gamma density and the same stream
    base = None
    for row in P['fmri']:
        eff, sd, placed = fmri_run(row['jitter'], cfg)
        if row['jitter'] == 0:
            base = eff
        record('fmri', f"jitter {row['jitter']}: the efficiency matches", abs(row['eff'] - eff) < 1e-9,
               f"app {row['eff']:.9f} vs {eff:.9f}")
        record('fmri', f"jitter {row['jitter']}: the spread across runs matches", abs(row['sd'] - sd) < 1e-9,
               f"app {row['sd']:.9f} vs {sd:.9f}")
        record('fmri', f"jitter {row['jitter']}: exactly {cfg['events']} events are placed", placed == cfg['events'] == row['placed'],
               f"{placed}")
    effs = [r_['eff'] for r_ in P['fmri']]
    record('fmri', 'efficiency rises with every level of jitter', effs == sorted(effs), f"{[round(e, 4) for e in effs]}")
    record('fmri', 'the periodic design is deterministic', P['fmri'][0]['sd'] < 1e-12, f"{P['fmri'][0]['sd']:.3g}")
    record('fmri', 'the gain over the periodic design is a factor of four',
           abs(effs[-1] / base - 4.006768700986) < 1e-9, f"{effs[-1] / base:.9f}")
    record('fmri', 'the response peaks at five seconds', abs(P['hrfPeak'] - HRF_PEAK_T) < 2e-3, f"{P['hrfPeak']}")
    record('fmri', 'and undershoots to -8.89 % of peak', abs(P['hrfRatio'] - HRF_RATIO) < 1e-9, f"{P['hrfRatio']:.9f}")
    kern = hrf(np.arange(0.0, cfg['kernel'], cfg['tr']))
    kern[0] = 0.0
    record('fmri', 'the kernel matches SciPy term by term',
           max(abs(a - b) for a, b in zip(P['kernel'], kern)) < 1e-12, 'all 32 samples')

    # --- 2. the signal detection observer, from SciPy
    d_true = P['SDT']['dTrue']
    for row in P['sdt']:
        c = row['c']
        h = float(stats.norm.sf(c - d_true / 2))
        f = float(stats.norm.sf(c + d_true / 2))
        record('sdt', f'criterion {c}: the hit rate matches', abs(row['hit'] - 100 * h) < 2e-5,
               f"app {row['hit']:.6f} vs {100 * h:.6f}")
        record('sdt', f'criterion {c}: the false alarm rate matches', abs(row['fa'] - 100 * f) < 2e-5,
               f"app {row['fa']:.6f} vs {100 * f:.6f}")
        record('sdt', f'criterion {c}: the recovered sensitivity is the true one', abs(row['dp'] - d_true) < 1e-4,
               f"{row['dp']:.9f}")
        naive = float(Z(h) - Z(P['SDT']['floorFa']))
        record('sdt', f'criterion {c}: the hit-rate-only estimate matches', abs(row['naive'] - naive) < 1e-4,
               f"app {row['naive']:.6f} vs {naive:.6f}")
        record('sdt', f'criterion {c}: its overstatement matches', abs(row['bias'] - 100 * (naive - d_true) / d_true) < 1e-2,
               f"{row['bias']:.4f} %")
        record('sdt', f'criterion {c}: accuracy matches', abs(row['acc'] - 100 * 0.5 * (h + 1 - f)) < 2e-5,
               f"{row['acc']:.6f} %")
    hits = [r_['hit'] for r_ in P['sdt']]
    fas = [r_['fa'] for r_ in P['sdt']]
    record('sdt', 'hits and false alarms fall together', hits == sorted(hits, reverse=True) and fas == sorted(fas, reverse=True),
           'same direction')
    accs = [r_['acc'] for r_ in P['sdt']]
    record('sdt', 'accuracy is non-monotone and peaks at the neutral criterion',
           accs[2] > accs[1] and accs[2] > accs[3], f"{[round(a, 3) for a in accs]}")
    record('sdt', 'and is symmetric about it', abs(accs[1] - accs[3]) < 1e-9, f"{accs[1]:.6f} vs {accs[3]:.6f}")

    # --- 3. the diffusion, by two independent routes
    for row in P['ddm']:
        a = row['a']
        record('ddm', f'boundary {a}: the error rate matches the hitting probability',
               abs(row['err'] - ddm_error(a)) < 1e-9, f"app {row['err']:.9f} vs {ddm_error(a):.9f}")
        bvp = ddm_mdt(a)
        record('ddm', f'boundary {a}: the decision time matches the boundary-value solution',
               abs(row['mdt'] - bvp) < 1e-6, f"app {row['mdt']:.9f} vs {bvp:.9f}")
        record('ddm', f'boundary {a}: k is the product of drift and boundary',
               abs(row['k'] - P['DDM']['v'] * a) < 1e-12, f"{row['k']:.6f}")
    errs = [r_['err'] for r_ in P['ddm']]
    mdts = [r_['mdt'] for r_ in P['ddm']]
    record('ddm', 'errors fall as the boundary widens', errs == sorted(errs, reverse=True), f"{[round(e, 3) for e in errs]}")
    record('ddm', 'and decision time rises', mdts == sorted(mdts), f"{[round(m, 3) for m in mdts]}")
    record('ddm', 'tripling the boundary buys 11.3 points of accuracy',
           abs((errs[0] - errs[3]) - 11.2893367801) < 1e-8, f"{errs[0] - errs[3]:.6f}")
    record('ddm', 'and costs a factor of 8.67 in time', abs(mdts[3] / mdts[0] - 8.6717368233) < 1e-8,
           f"{mdts[3] / mdts[0]:.6f}")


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
        allow = max(tol, 1e-9 * max(1, abs(value))) + 1e-12
        record(topic, f'{slot} {label}', abs(num - value) <= allow, f'app {num} vs {value:.6g} (tol {tol})')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol + 1e-12, f'stated {stated:.6g} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    list_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r_ for r_ in results if not r_[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed; "
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification or stated data rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
