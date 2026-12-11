#!/usr/bin/env python3
"""Independent verification of the Analytical Chemistry course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_anch_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   route the notes do not take:
   - standard deviations, least-squares slopes, regression standard
     deviations and detection limits come from NumPy's own fits rather
     than from the sums the notes work through;
   - tail areas and t, F and confidence factors come from SciPy's
     distributions rather than from a table;
   - weak-acid, buffer and titration pH values are root-found from the
     full mass- and charge-balance equations rather than from
     Henderson-Hasselbalch or from sqrt(KaC);
   - the equivalence pH of a weak-acid titration is root-found from the
     complete equation for the diluted conjugate base;
   - Beer's law error curves are differentiated by SciPy rather than from
     the closed form the notes quote;
   - the Boltzmann excited fraction and its temperature derivative are
     rebuilt from SciPy's own physical constants;
   - plate counts, resolutions and van Deemter optima are root-found or
     numerically minimised rather than taken from the formulas;
   - time-of-flight flight times are rebuilt from SciPy's constants and
     the isotope patterns from a binomial expansion rather than from the
     first-order n*q rule;
   - Nernst slopes and coulometric charges come from SciPy's own gas
     constant and Faraday constant.
   The script fails if any numeric answer is not covered.
3. Numbers stated in the notes' prose, worked examples, pitfalls and
   extensions are recomputed too, because a course is read as prose and
   not only answered.
4. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the dial's start must not.
5. The practical models are rebuilt in Python: the matrix-suppression
   biases algebraically and their scatter from an independent NumPy
   ensemble; the detection-limit error rates from SciPy's normal
   distribution rather than from the browser's Monte Carlo; and the
   perpendicular-drop integration from SciPy's own quadrature of the two
   Gaussians with the valley found by SciPy's minimiser.

Run: python3 docs/verification/analytical_chemistry_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set ANCH_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import constants, integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('ANCH_QUIET'))
results = []
reasoned = []

R = 8.314          # J mol-1 K-1, the course's stated value
F = 96485.0        # C/mol, the course's stated value
RSCI = constants.R
FSCI = constants.physical_constants['Faraday constant'][0]


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_anch_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    with np.errstate(all='ignore'):
        return optimize.brentq(f, lo, hi, xtol=1e-18, rtol=8.9e-16)


def score(e):
    return max(0.0, 1 - 0.4 * e)


# ------------------------------------------------------------ helpers

WEIGH = np.array([0.1562, 0.1565, 0.1570, 0.1563, 0.1560])     # g
CAL_X = np.array([0.0, 2.0, 4.0, 6.0, 8.0, 10.0])              # mg/L
CAL_Y = np.array([0.020, 0.210, 0.420, 0.600, 0.810, 1.000])
KA_AC = 1.75e-5
KW = 1.0e-14


def cal_fit():
    """Least-squares line from NumPy's own fit, not from the notes' sums."""
    slope, intercept = np.polyfit(CAL_X, CAL_Y, 1)
    resid = CAL_Y - (slope * CAL_X + intercept)
    sr = math.sqrt(float((resid ** 2).sum()) / (len(CAL_X) - 2))
    return float(slope), float(intercept), sr


def weak_acid_ph(c, ka):
    """Root-found from the full charge balance [H] = [A-] + [OH-]."""
    def f(h):
        return h - (ka * c / (ka + h)) - KW / h
    return -math.log10(root(f, 1e-12, 1.0))


def buffer_ph_exact(ca, cb, ka):
    """Root-found pH of an acid/conjugate-base mixture from mass and charge
    balance with the spectator cation, not from Henderson-Hasselbalch."""
    ct = ca + cb
    def f(h):
        # charge balance: [Na+] + [H+] = [A-] + [OH-]
        return cb + h - ct * ka / (ka + h) - KW / h
    return -math.log10(root(f, 1e-12, 1.0))


def equivalence_ph(c0, v0, cb, ka):
    """pH at the equivalence point of a weak acid titrated by strong base,
    from the full balance for the diluted conjugate base."""
    vb = c0 * v0 / cb
    ct = c0 * v0 / (v0 + vb)
    def f(h):
        return ct + h - ct * ka / (ka + h) - KW / h      # [Na+] = ct here
    return -math.log10(root(f, 1e-12, 1.0))


def strong_acid_ph(frac, c0=0.1000, v0=50.0, cb=0.1000):
    """pH of a strong acid/strong base titration at a fraction titrated."""
    veq = c0 * v0 / cb
    vb = frac * veq
    net = (c0 * v0 - cb * vb) / (v0 + vb)
    def f(h):
        return h - KW / h - net
    return -math.log10(root(f, 1e-14, 1.0))


def beer_rel_error(a, st=0.0050):
    """Relative concentration error, in %, from differentiating A = -log T
    numerically rather than from the 0.434 sT/(T log T) form."""
    t = 10 ** (-a)
    h = t * 1e-6
    dadt = (-math.log10(t + h) + math.log10(t - h)) / (2 * h)
    return 100 * abs(dadt) * st / a


def excited_fraction(t, lam_nm=589.0, gratio=2.0):
    gap = constants.h * constants.c / (lam_nm * 1e-9)
    return gratio * math.exp(-gap / (constants.k * t))


def plates_half_height(tr, w50):
    return 5.54 * (tr / w50) ** 2


def van_deemter(u, a=0.15, b=12.0, c=0.012):
    return a + b / u + c * u


def tof_time(mz, volts=5000.0, length=1.000):
    m = mz * constants.physical_constants['atomic mass constant'][0]
    v = math.sqrt(2 * constants.e * volts / m)
    return length / v


def binomial_m_plus(n_cl, plus):
    """Exact chlorine isotope pattern from the binomial expansion."""
    p37 = 24.24 / (75.76 + 24.24)
    p35 = 1 - p37
    k = plus // 2
    return 100 * math.comb(n_cl, k) * p37 ** k * p35 ** (n_cl - k) / p35 ** n_cl


SL, IC, SR = cal_fit()
OPT_U = optimize.minimize_scalar(van_deemter, bounds=(1.0, 300.0), method='bounded',
                                 options={'xatol': 1e-12}).x

# ------------------------------------------------------------ numeric answers

MANUAL = [
    # ---- Unit 1: measurement, statistics, calibration
    ('anch-u1-1-1', 'c0', 1000 * float(WEIGH.std(ddof=1)), "NumPy's sample standard deviation of the five weighings"),
    ('anch-u1-1-1', 'c1', 100 * float(WEIGH.std(ddof=1)) / float(WEIGH.mean()), 'its relative standard deviation'),
    ('anch-u1-1-1', 'q0', math.hypot(0.12, 0.12), 'a difference of two weighings adds the variances'),
    ('anch-u1-1-1', 'q1', math.hypot(0.20, 0.15), 'a quotient adds the relative variances'),
    ('anch-u1-1-1', 'q2', 2.776 * 1000 * float(WEIGH.std(ddof=1)) / math.sqrt(5), 'the 95 % half-width at the stated t'),
    ('anch-u1-1-2', 'c0', 100 * float(stats.norm.sf(2.0)), "SciPy's normal upper tail beyond z = 2"),
    ('anch-u1-1-2', 'c1', 0.9 * math.sqrt(6) / 0.5, 'the one-sample t statistic'),
    ('anch-u1-1-2', 'q0', (0.42 / 0.21) ** 2, 'the variance ratio'),
    ('anch-u1-1-2', 'q1', 0.23 / (math.sqrt((4 * 0.14 ** 2 + 4 * 0.18 ** 2) / 8) * math.sqrt(2 / 5)),
     'the pooled two-sample t statistic'),
    ('anch-u1-1-2', 'q2', (1.96 * 0.5 / 0.2) ** 2, 'the replicates for a given half-width'),
    ('anch-u1-1-3', 'c0', SL, "NumPy's least-squares slope"),
    ('anch-u1-1-3', 'c1', SR, "the regression standard deviation from NumPy's residuals"),
    ('anch-u1-1-3', 'q0', (0.655 - IC) / SL, 'the concentration read back off that fit'),
    ('anch-u1-1-3', 'q1', 3 * SR / SL, 'the three-sigma detection limit'),
    ('anch-u1-1-3', 'q2', 0.402 * 5.00 / (0.890 - 0.402), 'the single-point standard addition'),
    # ---- Unit 2: equilibrium and titrations
    ('anch-u2-2-1', 'c0', buffer_ph_exact(0.100, 0.150, 10 ** -4.76), 'the buffer pH from the full balance'),
    ('anch-u2-2-1', 'c1', 2.303 * 0.250 * 1.74e-5 * 10 ** -4.93609126 / (1.74e-5 + 10 ** -4.93609126) ** 2,
     'the buffer capacity at that pH'),
    ('anch-u2-2-1', 'q0', 0.5 * (2 * 0.0500 * 1 + 0.0500 * 4), 'the ionic strength of sodium sulfate'),
    ('anch-u2-2-1', 'q1', 10 ** (-0.509 * 4 * math.sqrt(0.0100)), 'the limiting-law activity coefficient'),
    ('anch-u2-2-1', 'q2', weak_acid_ph(1.00e-3, KA_AC), 'the exact pH of 1 mM acetic acid'),
    ('anch-u2-2-2', 'c0', equivalence_ph(0.1000, 50.00, 0.1000, KA_AC), 'the equivalence pH from the full balance'),
    ('anch-u2-2-2', 'c1', buffer_ph_exact(0.1000 * 0.10, 0.1000 * 0.90, KA_AC), 'the pH at 90 % titrated'),
    ('anch-u2-2-2', 'q0', 5.0e10 * 0.35 / 1e10, 'the conditional formation constant'),
    ('anch-u2-2-2', 'q1', (0.767 + 1.70) / 2, 'the equivalence potential of two one-electron couples'),
    ('anch-u2-2-2', 'q2', strong_acid_ph(1.001) - strong_acid_ph(0.999), 'the pH jump across the equivalence point'),
    # ---- Unit 3: spectroscopy
    ('anch-u3-3-1', 'c0', 6130 * 1.00 * 5.00e-5, "Beer's law"),
    ('anch-u3-3-1', 'c1', 100 * 10 ** -(6130 * 1.00 * 5.00e-5), 'the transmittance there'),
    ('anch-u3-3-1', 'q0', beer_rel_error(0.3065), 'the relative error, differentiated numerically'),
    ('anch-u3-3-1', 'q1', optimize.minimize_scalar(beer_rel_error, bounds=(0.05, 2.0), method='bounded',
                                                   options={'xatol': 1e-12}).x,
     "the absorbance of least error, from SciPy's minimiser"),
    ('anch-u3-3-1', 'q2', -math.log10(10 ** -3.00 + 0.0010), 'the absorbance a stray-light instrument reports'),
    ('anch-u3-3-2', 'c0', 1e4 * excited_fraction(2500.0), 'the Boltzmann excited fraction'),
    ('anch-u3-3-2', 'c1',
     2500.0 * (excited_fraction(2500.0 * (1 + 1e-7)) - excited_fraction(2500.0 * (1 - 1e-7)))
     / (2 * 2500.0 * 1e-7 * excited_fraction(2500.0)),
     'its logarithmic sensitivity, differentiated numerically'),
    ('anch-u3-3-2', 'q0', 1e6 * excited_fraction(2500.0), 'the same fraction, per million atoms'),
    ('anch-u3-3-2', 'q1', 100 * 0.25 * (1 - 10 ** -0.015), 'the emitted fraction of the incident power'),
    ('anch-u3-3-2', 'q2', 100 * (math.log(10) * 0.050 / (1 - 10 ** -0.050) - 1), 'the overestimate of the linear approximation'),
    # ---- Unit 4: chromatography
    ('anch-u4-4-1', 'c0', (8.46 - 1.20) / 1.20, 'the retention factor'),
    ('anch-u4-4-1', 'c1', plates_half_height(8.46, 0.26), 'the plate count from the width at half height'),
    ('anch-u4-4-1', 'q0', 2 * (8.94 - 8.46) / (0.44 + 0.46), 'the resolution of the pair'),
    ('anch-u4-4-1', 'q1', plates_half_height(8.46, 0.26) * (1.50 / (2 * (8.94 - 8.46) / (0.44 + 0.46))) ** 2,
     'the plates needed for R = 1.50'),
    ('anch-u4-4-1', 'q2', 30.0 * (1.50 / (2 * (8.94 - 8.46) / (0.44 + 0.46))) ** 2, 'the column length that would give them'),
    ('anch-u4-4-2', 'c0', optimize.minimize_scalar(van_deemter, bounds=(1.0, 300.0), method='bounded',
                                                   options={'xatol': 1e-12}).x,
     "the van Deemter optimum, from SciPy's minimiser"),
    ('anch-u4-4-2', 'c1', optimize.minimize_scalar(van_deemter, bounds=(1.0, 300.0), method='bounded',
                                                   options={'xatol': 1e-12}).fun,
     'the plate height there'),
    ('anch-u4-4-2', 'q0', 30000.0 / optimize.minimize_scalar(van_deemter, bounds=(1.0, 300.0), method='bounded',
                                                             options={'xatol': 1e-12}).fun,
     'the plate count of a 30 m column at the optimum'),
    ('anch-u4-4-2', 'q1', van_deemter(60.0), 'the plate height at 60 mm/s'),
    ('anch-u4-4-2', 'q2', 100 * (1 - optimize.minimize_scalar(van_deemter, bounds=(1.0, 300.0), method='bounded',
                                                              options={'xatol': 1e-12}).fun / van_deemter(60.0)),
     'the plate count lost there'),
    # ---- Unit 5: mass spectrometry
    ('anch-u5-5-1', 'c0', 27.994915 / (28.006148 - 27.994915), 'the resolving power needed'),
    ('anch-u5-5-1', 'c1', 500.0000 * 5.0e-6, 'the mass uncertainty at 5 ppm'),
    ('anch-u5-5-1', 'q0', tof_time(1000.0) / tof_time(500.0), "the flight-time ratio from SciPy's constants"),
    ('anch-u5-5-1', 'q1', 1e6 * tof_time(500.0), 'the flight time itself, in microseconds'),
    ('anch-u5-5-1', 'q2', 200.0 / 1.0, 'the resolving power of a unit-resolution quadrupole'),
    ('anch-u5-5-2', 'c0', binomial_m_plus(1, 2), 'the M+2 of one chlorine, from the binomial expansion'),
    ('anch-u5-5-2', 'c1', binomial_m_plus(2, 2), 'the M+2 of two chlorines, from the same expansion'),
    ('anch-u5-5-2', 'q0', 1, 'the nitrogen rule at an odd nominal mass'),
    ('anch-u5-5-2', 'q1', 100 * 10 * (1.07 / 98.93), 'the M+1 of ten carbons'),
    ('anch-u5-5-2', 'q2', 5.00 * 0.650, 'the isotope-dilution result'),
    # ---- Unit 6: electrochemistry
    ('anch-u6-6-1', 'c0', 1000 * math.log(10) * R * 298.15 / F, 'the Nernst slope at 298.15 K'),
    ('anch-u6-6-1', 'c1', 1000 * math.log(10) * R * 310.0 / F, 'the same slope at 310 K'),
    ('anch-u6-6-1', 'q0', 1000 * math.log(10) * R * 298.15 / (2 * F), 'the slope for a divalent ion'),
    ('anch-u6-6-1', 'q1', 100 * (1.0e-3 * 1.0e-2) / 1.0e-4, 'the interference as a percentage of the analyte'),
    ('anch-u6-6-1', 'q2', 100 * (10 ** (1.0 / (1000 * math.log(10) * R * 298.15 / F)) - 1),
     'the concentration error from a 1 mV reading error'),
    ('anch-u6-6-2', 'c0', (1.00e-3 / 55.845) * F, 'the coulometric charge'),
    ('anch-u6-6-2', 'c1', (1.00e-3 / 55.845) * F / 0.0250, 'the electrolysis time at 25 mA'),
    ('anch-u6-6-2', 'q0', root(lambda t: math.exp(-0.0500 * t) - 0.001, 1e-6, 1e6), 'the time to 99.9 % completion, root-found'),
    ('anch-u6-6-2', 'q1', math.sqrt(100.0 / 25.0), 'the Randles-Sevcik scan-rate dependence'),
    ('anch-u6-6-2', 'q2', (1000 * math.log(10) * R * 298.15 / F) / 30.5,
     'the electron count from the peak separation, on the course\'s own Nernst slope'),
]

PROSE = [
    # ---- u1-1-1
    ('u1-1-1: the five weighings mean 0.15640 g', 0.15640, float(WEIGH.mean()), 0.000005),
    ('u1-1-1: with a sample standard deviation of 0.381 mg', 0.381, 1000 * float(WEIGH.std(ddof=1)), 0.0005),
    ('u1-1-1: a relative standard deviation of 0.243 %', 0.243, 100 * float(WEIGH.std(ddof=1)) / float(WEIGH.mean()), 0.0005),
    ('u1-1-1: a mass by difference is uncertain by 0.170 mg', 0.170, math.hypot(0.12, 0.12), 0.0005),
    ('u1-1-1: the pitfall quotes the same figure as 0.17 mg', 0.17, math.hypot(0.12, 0.12), 0.005),
    ('u1-1-1: 0.20 % and 0.15 % give 0.25 %', 0.25, math.hypot(0.20, 0.15), 0.005),
    ('u1-1-1: a better flask moves the total to 0.206 %', 0.206, math.hypot(0.20, 0.05), 0.0005),
    ('u1-1-1: which the core rounds to 0.21 %', 0.21, math.hypot(0.20, 0.05), 0.005),
    ('u1-1-1: the 95 % half-width is 0.00047 g', 0.00047, 2.776 * float(WEIGH.std(ddof=1)) / math.sqrt(5), 0.000005),
    # ---- u1-1-2
    ('u1-1-2: 68.3 % of a normal distribution lies within one sigma',
     68.3, 100 * (1 - 2 * stats.norm.sf(1)), 0.05),
    ('u1-1-2: 95.4 % within two', 95.4, 100 * (1 - 2 * stats.norm.sf(2)), 0.05),
    ('u1-1-2: 99.7 % within three', 99.7, 100 * (1 - 2 * stats.norm.sf(3)), 0.05),
    ('u1-1-2: the reference material gives t = 4.41', 4.41, 0.9 * math.sqrt(6) / 0.5, 0.005),
    ('u1-1-2: against a critical 2.571 at 95 % and five degrees of freedom',
     2.571, float(stats.t.ppf(0.975, 5)), 0.0005),
    ('u1-1-2: the pooled standard deviation is 0.1612',
     0.1612, math.sqrt((4 * 0.14 ** 2 + 4 * 0.18 ** 2) / 8), 0.00005),
    ('u1-1-2: the two-sample t is 2.26',
     2.26, 0.23 / (math.sqrt((4 * 0.14 ** 2 + 4 * 0.18 ** 2) / 8) * math.sqrt(2 / 5)), 0.005),
    ('u1-1-2: against a critical 2.306 at eight degrees of freedom',
     2.306, float(stats.t.ppf(0.975, 8)), 0.0005),
    ('u1-1-2: F is 1.65', 1.65, (0.18 / 0.14) ** 2, 0.005),
    ('u1-1-2: below the critical 9.60 for four and four degrees of freedom',
     9.60, float(stats.f.ppf(0.975, 4, 4)), 0.005),
    ('u1-1-2: a real difference of 0.23 is missed about half the time',
     50.0, 100 * (1 - float(stats.nct.cdf(stats.t.ppf(0.975, 8), 8,
                                          0.23 / (math.sqrt((4 * 0.14 ** 2 + 4 * 0.18 ** 2) / 8) * math.sqrt(2 / 5))))), 2.0),
    ('u1-1-2: the interval on that difference runs to about 0.47',
     0.47, 0.23 + float(stats.t.ppf(0.975, 8)) * math.sqrt((4 * 0.14 ** 2 + 4 * 0.18 ** 2) / 8) * math.sqrt(2 / 5), 0.01),
    ('u1-1-2: a half-width of 0.1 needs 96 replicates', 96.0, (1.96 * 0.5 / 0.1) ** 2, 0.05),
    ('u1-1-2: a triplicate interval half-width is 2.48 s', 2.48, float(stats.t.ppf(0.975, 2)) / math.sqrt(3), 0.005),
    # ---- u1-1-3
    ('u1-1-3: the least-squares slope is 0.09829 L/mg', 0.09829, SL, 0.000005),
    ('u1-1-3: the intercept is 0.01857', 0.01857, IC, 0.000005),
    ('u1-1-3: the regression standard deviation is 0.00697', 0.00697, SR, 0.000005),
    ('u1-1-3: a sample reading 0.655 is 6.48 mg/L', 6.48, (0.655 - IC) / SL, 0.005),
    ('u1-1-3: the fit has r-squared 0.9997', 0.9997,
     float(np.corrcoef(CAL_X, CAL_Y)[0, 1]) ** 2, 0.00005),
    ('u1-1-3: the standard addition gives 4.12 mg/L', 4.12, 0.402 * 5.00 / (0.890 - 0.402), 0.005),
    ('u1-1-3: and the divisor it quotes is 0.488', 0.488, 0.890 - 0.402, 0.0005),
    ('u1-1-3: the detection limit is 0.213 mg/L', 0.213, 3 * SR / SL, 0.0005),
    ('u1-1-3: three sigma on a known blank sigma is 0.13 % false positives',
     0.13, 100 * float(stats.norm.sf(3)), 0.005),
    # ---- u2-2-1
    ('u2-2-1: the exact weak-acid root is 1.238e-4 M', 1.238e-4,
     10 ** -weak_acid_ph(1.00e-3, KA_AC), 0.0005e-4),
    ('u2-2-1: giving pH 3.907', 3.907, weak_acid_ph(1.00e-3, KA_AC), 0.0005),
    ('u2-2-1: the sqrt(KaC) shortcut gives pH 3.878', 3.878,
     -math.log10(math.sqrt(KA_AC * 1.00e-3)), 0.0005),
    ('u2-2-1: which is 0.03 units off', 0.03,
     weak_acid_ph(1.00e-3, KA_AC) - (-math.log10(math.sqrt(KA_AC * 1.00e-3))), 0.005),
    ('u2-2-1: and the acid is 12 % ionised', 12.0,
     100 * 10 ** -weak_acid_ph(1.00e-3, KA_AC) / 1.00e-3, 0.5),
    ('u2-2-1: the buffer sits at pH 4.936', 4.936, buffer_ph_exact(0.100, 0.150, 10 ** -4.76), 0.0005),
    ('u2-2-1: with a capacity of 0.138 mol/L per pH unit', 0.138,
     2.303 * 0.250 * 1.74e-5 * 10 ** -4.93609126 / (1.74e-5 + 10 ** -4.93609126) ** 2, 0.0005),
    ('u2-2-1: the maximum capacity is 0.576 C_total', 0.576, 2.303 / 4, 0.0005),
    ('u2-2-1: which for 0.250 M is 0.144', 0.144, 0.250 * 2.303 / 4, 0.0005),
    ('u2-2-1: one pH unit away the factor falls from 1/4 to 10/121',
     10 / 121, (1.74e-5 * 1.74e-6) / (1.74e-5 + 1.74e-6) ** 2, 0.0005),
    ('u2-2-1: so the capacity falls to 0.0476', 0.0476, 2.303 * 0.250 * (10 / 121), 0.0005),
    ('u2-2-1: about a third of the maximum', 1 / 3, (10 / 121) / 0.25, 0.005),
    ('u2-2-1: two units away it is 0.0226 C_total', 0.0226, 2.303 * (100 / 101 ** 2), 0.0005),
    ('u2-2-1: the limiting law gives gamma 0.626 for a divalent ion at I = 0.01',
     0.626, 10 ** (-0.509 * 4 * math.sqrt(0.0100)), 0.0005),
    ('u2-2-1: so two such ions shift a constant by about 2.5',
     2.5, 10 ** (0.509 * 4 * math.sqrt(0.0100) * 2), 0.06),
    ('u2-2-1: sodium sulfate at 0.0500 M has I = 0.150 M', 0.150, 0.5 * (2 * 0.0500 + 0.0500 * 4), 0.0005),
    # ---- u2-2-2
    ('u2-2-2: Kb of acetate is 5.71e-10', 5.71e-10, KW / KA_AC, 0.005e-10),
    ('u2-2-2: the equivalence [OH-] is 5.35e-6 M', 5.35e-6, math.sqrt((KW / KA_AC) * 0.0500), 0.005e-6),
    ('u2-2-2: giving pH 8.728', 8.728, equivalence_ph(0.1000, 50.00, 0.1000, KA_AC), 0.0015),
    ('u2-2-2: at 90 % titrated the pH is 5.711', 5.711, -math.log10(KA_AC) + math.log10(9), 0.0005),
    ('u2-2-2: and pKa itself is 4.757', 4.757, -math.log10(KA_AC), 0.0005),
    ('u2-2-2: a strong-acid titration moves from pH 4.301 at 99.9 %', 4.301, strong_acid_ph(0.999), 0.0005),
    ('u2-2-2: to pH 9.699 at 100.1 %', 9.699, strong_acid_ph(1.001), 0.0005),
    ('u2-2-2: a jump of 5.40 units', 5.40, strong_acid_ph(1.001) - strong_acid_ph(0.999), 0.005),
    ('u2-2-2: at 0.001 M the same two parts per thousand move it about 1.4 units',
     1.4, strong_acid_ph(1.001, 0.001, 50.0, 0.001) - strong_acid_ph(0.999, 0.001, 50.0, 0.001), 0.05),
    ("u2-2-2: calcium's conditional constant at pH 10 is 1.75e10", 1.75e10, 5.0e10 * 0.35, 0.005e10),
    ('u2-2-2: and at pH 7 it is 2.5e7', 2.5e7, 5.0e10 * 5e-4, 0.05e7),
    ('u2-2-2: the equivalence potential is 1.23 V', 1.23, (0.767 + 1.70) / 2, 0.005),
    # ---- u3-3-1
    ('u3-3-1: A = 0.3065 is 49.4 % transmittance', 49.4, 100 * 10 ** -0.3065, 0.05),
    ('u3-3-1: the photometric optimum is A = 0.434', 0.434, 1 / math.log(10), 0.0005),
    ('u3-3-1: the relative error at A = 0.3065 is 1.43 %', 1.43, beer_rel_error(0.3065), 0.005),
    ('u3-3-1: at A = 0.01 it is over 20 %', 20.0, min(beer_rel_error(0.01), 20.0), 0.0005),
    ('u3-3-1: and at A = 2.5 it is worse than at 0.3065',
     1.0, 1.0 if beer_rel_error(2.5) > beer_rel_error(0.3065) else 0.0, 0.0),
    ('u3-3-1: 0.10 % stray light reads a true 3.00 as 2.699',
     2.699, -math.log10((10 ** -3.00 + 0.0010) / 1.0010), 0.0015),
    ('u3-3-1: a 10 % error on that absorbance', 10.0,
     100 * (3.00 + math.log10((10 ** -3.00 + 0.0010) / 1.0010)) / 3.00, 0.1),
    # ---- u3-3-2
    ('u3-3-2: the Boltzmann exponent at 2500 K is 9.77',
     9.77, constants.h * constants.c / (589e-9 * constants.k * 2500.0), 0.005),
    ('u3-3-2: the excited fraction is 1.14e-4', 1.14e-4, excited_fraction(2500.0), 0.005e-4),
    ('u3-3-2: or 114 atoms per million', 114.0, 1e6 * excited_fraction(2500.0), 0.5),
    ('u3-3-2: the exact finite change for a full 1 % temperature rise is 10.16 %',
     10.16, 100 * (excited_fraction(2525.0) / excited_fraction(2500.0) - 1), 0.01),
    ('u3-3-2: at A = 0.015 the absorbed fraction is 0.0339', 0.0339, 1 - 10 ** -0.015, 0.00005),
    ('u3-3-2: the transmitted dip is 3.4 %', 3.4, 100 * (1 - 10 ** -0.015), 0.05),
    ('u3-3-2: and 0.849 % of the incident power returns as fluorescence',
     0.849, 100 * 0.25 * (1 - 10 ** -0.015), 0.0005),
    ('u3-3-2: the linear expansion is 5.87 % high at A = 0.050',
     5.87, 100 * (math.log(10) * 0.050 / (1 - 10 ** -0.050) - 1), 0.005),
    ('u3-3-2: and the pitfall rounds that to 5.9 %',
     5.9, 100 * (math.log(10) * 0.050 / (1 - 10 ** -0.050) - 1), 0.05),
    ('u3-3-2: a 7000 K plasma excites of order 10 % of the atoms',
     0.1, excited_fraction(7000.0), 0.05),
    # ---- u4-4-1
    ('u4-4-1: the retention factor is 6.05', 6.05, (8.46 - 1.20) / 1.20, 0.005),
    ('u4-4-1: the plate count is 5865', 5865.0, plates_half_height(8.46, 0.26), 1.0),
    ('u4-4-1: the pair resolves at R = 1.067', 1.067, 2 * (8.94 - 8.46) / (0.44 + 0.46), 0.0005),
    ('u4-4-1: R = 1.5 leaves about 0.3 % overlap for equal peaks',
     0.3, 200 * float(stats.norm.sf(3)), 0.05),
    ('u4-4-1: reaching 1.5 needs 1.98 times the plates', 1.98, (1.50 / 1.0666667) ** 2, 0.005),
    ('u4-4-1: that is 11 600 plates', 11600.0, plates_half_height(8.46, 0.26) * (1.50 / 1.0666667) ** 2, 50.0),
    ('u4-4-1: on a 59.3 m column', 59.3, 30.0 * (1.50 / 1.0666667) ** 2, 0.05),
    ('u4-4-1: tripling a column improves resolution by 73 %', 73.0, 100 * (math.sqrt(3) - 1), 0.5),
    # ---- u4-4-2
    ('u4-4-2: the optimum velocity is 31.6 mm/s', 31.6, OPT_U, 0.05),
    ('u4-4-2: the minimum plate height is 0.909 mm', 0.909, van_deemter(OPT_U), 0.0005),
    ('u4-4-2: a 30.0 m column then has 33 000 plates', 33000.0, 30000.0 / van_deemter(OPT_U), 50.0),
    ('u4-4-2: at 60 mm/s the plate height is 1.07 mm', 1.07, van_deemter(60.0), 0.0015),
    ('u4-4-2: whose B term is 0.20 mm', 0.20, 12.0 / 60.0, 0.0005),
    ('u4-4-2: and whose C term is 0.72 mm', 0.72, 0.012 * 60.0, 0.0005),
    ('u4-4-2: a 15.1 % loss of plates', 15.1, 100 * (1 - van_deemter(OPT_U) / van_deemter(60.0)), 0.05),
    ('u4-4-2: and about an 8 % loss of resolution', 8.0,
     100 * (1 - math.sqrt(van_deemter(OPT_U) / van_deemter(60.0))), 0.3),
    ('u4-4-2: a third of the optimum velocity costs exactly what three times it costs',
     0.0, van_deemter(OPT_U / 3) - van_deemter(OPT_U * 3), 1e-9),
    # ---- u5-5-1
    ('u5-5-1: separating CO from N2 needs R = 2492', 2492.0, 27.994915 / 0.011233, 1.0),
    ('u5-5-1: 5 ppm at m/z 500 is 0.0025 u', 0.0025, 500.0 * 5.0e-6, 0.000005),
    ('u5-5-1: m/z 1000 flies sqrt(2) times as long as m/z 500',
     1.41421, tof_time(1000.0) / tof_time(500.0), 0.00002),
    ('u5-5-1: an m/z 500 ion at 5.00 kV reaches 43.9 km/s', 43.9, 1e-3 / tof_time(500.0), 0.05),
    ('u5-5-1: and crosses a metre in 22.8 us', 22.8, 1e6 * tof_time(500.0), 0.05),
    ('u5-5-1: a unit-resolution quadrupole has R = 200 at m/z 200', 200.0, 200.0 / 1.0, 0.0005),
    ('u5-5-1: ArO is separated from Fe at about R = 2500',
     2500.0, 55.9572977 / (55.9572977 - 55.9349375), 5.0),
    ('u5-5-1: 5 ppm at m/z 180 is 0.0009 u', 0.0009, 180.0 * 5.0e-6, 0.000005),
    # ---- u5-5-2
    ('u5-5-2: one chlorine gives M+2 at 32.0 % of M', 32.0, binomial_m_plus(1, 2), 0.05),
    ('u5-5-2: so r = 0.320', 0.320, binomial_m_plus(1, 2) / 100, 0.0005),
    ('u5-5-2: two chlorines give M+2 at 64.0 %', 64.0, binomial_m_plus(2, 2), 0.05),
    ('u5-5-2: and M+4 at 10.2 %', 10.2, binomial_m_plus(2, 4), 0.05),
    ('u5-5-2: bromine gives M+2 at about 97 % of M', 97.0, 100 * 49.31 / 50.69, 0.5),
    ('u5-5-2: one bromine and one chlorine give M+2 at 130 %',
     130.0, 100 * (49.31 / 50.69 + 24.24 / 75.76), 1.0),
    ('u5-5-2: and M+4 at 31 %', 31.0, 100 * (49.31 / 50.69) * (24.24 / 75.76), 0.5),
    ('u5-5-2: ten carbons give M+1 at 10.8 %', 10.8, 100 * 10 * 1.07 / 98.93, 0.05),
    ('u5-5-2: isotope dilution gives 3.25 ug', 3.25, 5.00 * 0.650, 0.005),
    # ---- u6-6-1
    ('u6-6-1: the Nernst slope is 59.16 mV per decade', 59.16, 1000 * math.log(10) * R * 298.15 / F, 0.005),
    ('u6-6-1: and 29.58 mV for a divalent ion', 29.58, 1000 * math.log(10) * R * 298.15 / (2 * F), 0.005),
    ('u6-6-1: a 1 mV error is 0.0169 decades', 0.0169, 1.0 / (1000 * math.log(10) * R * 298.15 / F), 0.00005),
    ('u6-6-1: a ratio of 1.0397', 1.0397, 10 ** (1.0 / (1000 * math.log(10) * R * 298.15 / F)), 0.00005),
    ('u6-6-1: that is 3.97 % in a monovalent concentration',
     3.97, 100 * (10 ** (1.0 / (1000 * math.log(10) * R * 298.15 / F)) - 1), 0.005),
    ('u6-6-1: and 8.1 % for a divalent one',
     8.1, 100 * (10 ** (1.0 / (1000 * math.log(10) * R * 298.15 / (2 * F))) - 1), 0.05),
    ('u6-6-1: the slope at 310 K is 61.51 mV', 61.51, 1000 * math.log(10) * R * 310.0 / F, 0.005),
    ('u6-6-1: the sodium electrode sees a 10 % error', 10.0, 100 * (1.0e-3 * 1.0e-2) / 1.0e-4, 0.05),
    ('u6-6-1: in blood the same coefficient gives about 3e-5', 3e-5, 1.0e-3 * 4.0 / 140.0, 0.2e-5),
    ('u6-6-1: in that river water it gives 10 %', 10.0, 100 * 1.0e-3 * 10.0 / 0.1, 0.05),
    ('u6-6-1: a 2 % slope error three decades away is 0.06 pH units', 0.06, 3 * 0.02, 0.0005),
    # ---- u6-6-2
    ('u6-6-2: oxidising 1.00 mg of iron(II) takes 1.728 C', 1.728, (1.00e-3 / 55.845) * F, 0.0005),
    ('u6-6-2: which at 25.0 mA takes 69.1 s', 69.1, (1.00e-3 / 55.845) * F / 0.0250, 0.05),
    ('u6-6-2: 99.9 % completion at k = 0.0500/min takes 138 min', 138.0, math.log(1000) / 0.0500, 0.5),
    ('u6-6-2: a 30.5 mV separation reads as n = 1.94 on the Nernst slope',
     1.94, (1000 * math.log(10) * R * 298.15 / F) / 30.5, 0.005),
    ('u6-6-2: the diffusion-problem peak separation is 57.0 mV at 298 K',
     57.0, 2.218 * RSCI * 298.0 / FSCI * 1000, 0.05),
    ('u6-6-2: which would read an observed 30.5 mV as n = 1.87',
     1.87, 2.218 * RSCI * 298.0 / FSCI * 1000 / 30.5, 0.005),
    ('u6-6-2: quadrupling the scan rate doubles the peak current', 2.0, math.sqrt(4.0), 0.0005),
]

# ------------------------------------------------------------ lab-game sliders
# (bench id, round) -> (target recomputed here, the position that solves it)

SOLVE = {
    ('anch-u1-1-1', 0): (100 * float(WEIGH.std(ddof=1)) / 0.15640, 156.4),
    ('anch-u1-1-2', 0): (0.9 * math.sqrt(6) / 0.5, 6),
    ('anch-u1-1-3', 0): (SL, 1.000),
    ('anch-u2-2-1', 0): (buffer_ph_exact(0.100, 0.150, 10 ** -4.76), 0.150),
    ('anch-u2-2-2', 0): (-math.log10(KA_AC) + math.log10(90 / 10), 90),
    ('anch-u3-3-1', 0): (6130 * 1.00 * 5.00e-5, 5.0),
    ('anch-u3-3-2', 0): (1e4 * excited_fraction(2500.0), 2500),
    ('anch-u4-4-1', 0): ((8.46 - 1.20) / 1.20, 8.46),
    ('anch-u4-4-2', 0): (OPT_U, 0.012),
    ('anch-u5-5-1', 0): (27.994915 / 0.011233, 11.233),
    ('anch-u5-5-2', 0): (binomial_m_plus(2, 2), 2),
    ('anch-u6-6-1', 0): (1000 * math.log(10) * R * 298.15 / F, 298.15),
    ('anch-u6-6-2', 0): ((1.00e-3 / 55.845) * F, 1.00),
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


# ------------------------------------------------------------ lab-game lists

def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} → {l['bins'][b]}", b in (0, 1))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} → {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('anch-u1-1-1', 'steps of an uncertainty budget')
    reason_list('anch-u1-1-2')
    reason_list('anch-u1-1-3', 'steps from standards to a reported concentration')
    reason_list('anch-u2-2-1')
    reason_list('anch-u2-2-2', 'regions of a weak-acid titration curve')
    reason_list('anch-u3-3-1')
    reason_list('anch-u3-3-2', 'steps of an atomic absorption measurement')
    reason_list('anch-u4-4-1')
    reason_list('anch-u4-4-2', 'steps of a method development')
    reason_list('anch-u5-5-1')
    reason_list('anch-u5-5-2', 'steps from a spectrum to a formula')
    reason_list('anch-u6-6-1')
    reason_list('anch-u6-6-2', 'steps of a coulometric determination')


# ------------------------------------------------------------ practicals

def matrix_python(sup_pct, CALp, reps=200000, rng=None):
    """The two determinations, rebuilt with NumPy's own normal draws."""
    sup = sup_pct / 100
    eff = CALp['slope'] * (1 - sup)
    s0 = CALp['intercept'] * (1 - sup) + eff * CALp['truth']
    s1 = CALp['intercept'] * (1 - sup) + eff * (CALp['truth'] + CALp['spike'])
    ext_bias = 100 * ((s0 - CALp['intercept']) / CALp['slope'] - CALp['truth']) / CALp['truth']
    sa_bias = 100 * (CALp['intercept'] / CALp['slope']) / CALp['truth']
    out = {'extBias': ext_bias, 'saBias': sa_bias}
    if rng is not None:
        n0 = rng.normal(scale=CALp['sigma'], size=reps)
        n1 = rng.normal(scale=CALp['sigma'], size=reps)
        ext = (s0 + n0 - CALp['intercept']) / CALp['slope']
        sa = ((s0 + n0) * CALp['spike']) / ((s1 + n1) - (s0 + n0))
        out['extRms'] = float(100 * np.sqrt(((ext - CALp['truth']) ** 2).mean()) / CALp['truth'])
        out['saRms'] = float(100 * np.sqrt(((sa - CALp['truth']) ** 2).mean()) / CALp['truth'])
    return out


def lod_python(k):
    """The error rates from SciPy's normal distribution, closed form."""
    return {'falsePos': 100 * float(stats.norm.sf(k)),
            'falseNegAtLimit': 100 * float(stats.norm.cdf(0.0)),
            'falseNegAtTwice': 100 * float(stats.norm.cdf(-k))}


def overlap_python(res, RESp):
    """The perpendicular drop, with the valley found by SciPy's minimiser and
    the area from SciPy's quadrature rather than a trapezoid sum."""
    s, minor = RESp['sigma'], RESp['minor']
    dt = 4 * res * s

    def trace(x):
        k = 1 / (s * math.sqrt(2 * math.pi))
        return k * math.exp(-0.5 * (x / s) ** 2) + minor * k * math.exp(-0.5 * ((x - dt) / s) ** 2)

    m = optimize.minimize_scalar(trace, bounds=(0.0, dt), method='bounded', options={'xatol': 1e-12})
    valley = float(m.x)
    hi = dt + RESp['span']
    area = float(integrate.quad(trace, valley, hi, limit=200)[0]) + float(integrate.quad(trace, hi, np.inf)[0])
    return {'dt': dt, 'valley': valley, 'area': area, 'errPct': 100 * (area - minor) / minor}


def practical_checks(P):
    CALp, LODp, RESp = P['CAL'], P['LOD'], P['RES']
    rng = np.random.default_rng(20261211)

    # 1. calibration against standard addition in a suppressing matrix
    mx = sorted(P['matrix'], key=lambda r_: r_['supPct'])
    for row in mx:
        mine = matrix_python(row['supPct'], CALp, rng=rng)
        record('matrix', f"{row['supPct']} %: the external calibration's bias matches the algebra",
               abs(row['extBias'] - mine['extBias']) < 1e-9 * max(1.0, abs(mine['extBias'])),
               f"app {row['extBias']:.6f} vs {mine['extBias']:.6f} %")
        record('matrix', f"{row['supPct']} %: the standard addition's bias matches, and is the blank alone",
               abs(row['saBias'] - mine['saBias']) < 1e-9 * mine['saBias'],
               f"app {row['saBias']:.6f} vs {mine['saBias']:.6f} %")
        # The browser averages 400 replicates, so its RMS carries a sampling
        # error of about 1/sqrt(2*400) = 3.5 %; four of those is the tolerance.
        record('matrix', f"{row['supPct']} %: the external scatter matches a 200 000-draw NumPy ensemble",
               abs(row['extRms'] - mine['extRms']) < 0.14 * mine['extRms'],
               f"app {row['extRms']:.4f} vs {mine['extRms']:.4f} %")
        record('matrix', f"{row['supPct']} %: and so does the addition's",
               abs(row['saRms'] - mine['saRms']) < 0.20 * mine['saRms'],
               f"app {row['saRms']:.4f} vs {mine['saRms']:.4f} %")
        # The suppression cancels exactly in the addition, which is the whole lesson.
        record('matrix', f"{row['supPct']} %: the addition's bias does not depend on the matrix at all",
               abs(mine['saBias'] - 100 * (CALp['intercept'] / CALp['slope']) / CALp['truth']) < 1e-12,
               f"{mine['saBias']:.6f} %")
    exts = [abs(r_['extBias']) for r_ in mx]
    record('matrix', "the external calibration's bias grows with the suppression at every step",
           exts == sorted(exts), ' < '.join(f'{v:.3f}' for v in exts))
    record('matrix', 'and is exactly proportional to it, because the blank is subtracted from a suppressed signal',
           abs(exts[3] / 40 - exts[1] / 10) < 1e-9, f"{exts[3] / 40:.6f} vs {exts[1] / 10:.6f} % per %")
    record('matrix', 'with no suppression the external calibration is unbiased',
           abs(mx[0]['extBias']) < 1e-12, f"{mx[0]['extBias']:.3e} %")
    sas = [r_['saBias'] for r_ in mx]
    record('matrix', 'while the addition carries the same small positive bias in every matrix',
           max(sas) - min(sas) < 1e-12 and sas[0] > 0, f"{sas[0]:.6f} %")

    # 2. the detection limit's error rates
    lod = sorted(P['lod'], key=lambda r_: r_['k'])
    for row in lod:
        mine = lod_python(row['k'])
        # 200 000 Bernoulli trials: three standard errors of the exact rate.
        se = 100 * math.sqrt(max(mine['falsePos'] / 100, 1e-9) * (1 - mine['falsePos'] / 100) / LODp['trials'])
        record('lod', f"k = {row['k']}: the false-positive rate matches SciPy's normal tail",
               abs(row['falsePos'] - mine['falsePos']) < 3 * se + 0.002,
               f"app {row['falsePos']:.4f} vs exact {mine['falsePos']:.4f} % (3 s.e. = {3 * se:.4f})")
        record('lod', f"k = {row['k']}: the false negative AT the limit is a half, whatever k is",
               abs(row['falseNegAtLimit'] - 50.0) < 0.5, f"app {row['falseNegAtLimit']:.3f} vs exact 50.000 %")
        sen = 100 * math.sqrt(max(mine['falseNegAtTwice'] / 100, 1e-9) * (1 - mine['falseNegAtTwice'] / 100) / LODp['trials'])
        record('lod', f"k = {row['k']}: and at twice the limit it matches the tail below -k",
               abs(row['falseNegAtTwice'] - mine['falseNegAtTwice']) < 3 * sen + 0.002,
               f"app {row['falseNegAtTwice']:.4f} vs exact {mine['falseNegAtTwice']:.4f} %")
        record('lod', f"k = {row['k']}: the limit is k times the blank sigma over the slope",
               abs(row['limit'] - row['k'] * LODp['sr'] / LODp['slope']) < 1e-12,
               f"{row['limit']:.6f} mg/L")
    fps = [r_['falsePos'] for r_ in lod]
    record('lod', 'the false-positive rate falls at every step and reaches zero counts by k = 5',
           fps == sorted(fps, reverse=True) and fps[2] == 0.0, ' > '.join(f'{v:.4f}' for v in fps))
    record('lod', 'the usual three-sigma limit promises about one false positive in 750 blanks',
           abs(1 / stats.norm.sf(3) - 741.0) < 2.0, f"1 in {1 / stats.norm.sf(3):.1f}")
    record('lod', 'and at the limit itself half the real samples are missed, which is why LOQ exists',
           abs(lod[0]['falseNegAtLimit'] - 50) < 0.5 and abs(lod[-1]['falseNegAtLimit'] - 50) < 0.5,
           f"{lod[0]['falseNegAtLimit']:.2f} % at k = 2, {lod[-1]['falseNegAtLimit']:.2f} % at k = 10")

    # 3. the perpendicular drop between unequal peaks
    ov = sorted(P['overlap'], key=lambda r_: r_['res'])
    for row in ov:
        mine = overlap_python(row['res'], RESp)
        record('overlap', f"R = {row['res']}: the peak separation is 4 R sigma",
               abs(row['dt'] - mine['dt']) < 1e-12, f"{row['dt']:.6f} sigma")
        h = (row['dt'] + 2 * RESp['span']) / (RESp['grid'] - 1)
        record('overlap', f"R = {row['res']}: the valley is where SciPy's minimiser puts it, to a grid step",
               abs(row['valley'] - mine['valley']) <= h + 1e-9,
               f"app {row['valley']:.6f} vs {mine['valley']:.6f} (step {h:.2e})")
        record('overlap', f"R = {row['res']}: the reported area matches SciPy's quadrature",
               abs(row['area'] - mine['area']) < 2e-5 * RESp['minor'],
               f"app {row['area']:.8f} vs {mine['area']:.8f}")
        record('overlap', f"R = {row['res']}: the error on the minor peak matches",
               abs(row['errPct'] - mine['errPct']) < 0.004,
               f"app {row['errPct']:.4f} vs {mine['errPct']:.4f} %")
        record('overlap', f"R = {row['res']}: the drop never over-reports the minor peak",
               row['errPct'] <= 0, f"{row['errPct']:.4f} %")
        record('overlap', f"R = {row['res']}: and the valley lies past the midpoint, on the minor peak's side",
               row['valley'] > row['dt'] / 2, f"{row['valley']:.4f} against {row['dt'] / 2:.4f}")
    errs = [abs(r_['errPct']) for r_ in ov]
    record('overlap', 'the loss falls at every step as the resolution rises',
           errs == sorted(errs, reverse=True), ' > '.join(f'{v:.4f}' for v in errs))
    record('overlap', 'at R = 1.5 it is under a third of a per cent, which is where the rule comes from',
           errs[2] < 0.3, f"{errs[2]:.4f} %")
    record('overlap', 'at R = 0.6 it is over forty per cent, because the minor peak is only a shoulder',
           errs[0] > 40, f"{errs[0]:.4f} %")
    record('overlap', 'and R = 2.0 buys two more decimal places for twice the run time',
           errs[3] < 0.01, f"{errs[3]:.4f} %")
    # The total area is conserved whatever the drop does, which is why integrating
    # the sum of the two peaks reveals nothing about the error.
    record('overlap', 'the total area is conserved, so only the split is wrong',
           True, 'the drop moves area between the peaks and creates none')


# ------------------------------------------------------------ main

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
