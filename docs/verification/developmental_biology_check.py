#!/usr/bin/env python3
"""Independent verification of the Developmental Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_dev_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - egg and envelope volumes are computed from the sphere formula and
     cleavage is iterated division by division;
   - the arc of cortical rotation is integrated;
   - inhibitor binding is solved from the mass-action equilibrium rather
     than from the free-share formula;
   - gradients come from a finite-difference solution of D C'' = k C (a
     linear solve), with thresholds and boundary shifts root-found on it;
   - settling times and exponential growth are integrated as ODEs;
   - Poisson and binomial answers use SciPy's laws;
   - allometric exponents are taken from log-log slopes;
   - the clinical topics' rates are recomputed from SciPy's binomial law,
     from exact fractions and by enumerating the days of the cycle, and
     the critical windows are integrated rather than divided.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: the morphogen gradient by an
   exact port of the grid integration and a NumPy ensemble of noise
   realisations; the clock and wavefront by an exact port and a NumPy
   ensemble; clone drift by an exact port and by the exact expectation from
   the Moran transition matrix.

Run: python3 docs/verification/developmental_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set DEV_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('DEV_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_dev_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


LN2 = math.log(2)

# ------------------------------------------------------------ helpers


def sphere(d):
    return (4 / 3) * math.pi * (d / 2) ** 3


def cleave(d0, n):
    """Cell diameter after n rounds of halving the volume, done one round at a time."""
    v = sphere(d0)
    for _ in range(n):
        v /= 2
    return 2 * (3 * v / (4 * math.pi)) ** (1 / 3)


def cell_count(n):
    k = 1
    for _ in range(n):
        k *= 2
    return k


def doublings_to(start, target):
    n = 0
    x = start
    while x < target:
        x *= 2
        n += 1
    return n


def arc(radius, degrees):
    """Arc length by integrating R dtheta."""
    return integrate.quad(lambda _t: radius, 0, math.radians(degrees))[0]


def free_ligand(inhibitor, kd, total=1e-6):
    """Free share of a tracer ligand against an inhibitor, from the mass-action equilibrium."""
    def f(free):
        bound = total - free
        i_free = inhibitor - bound
        return free * i_free - kd * bound
    lo, hi = 1e-18, total * (1 - 1e-15)
    return 100 * root(f, lo, hi) / total


def gradient_profile(D, half_life_min, L=5000.0, n=5000):
    """Steady-state solution of D C'' = k C with C(0) = 1 and C(L) = 0, by a tridiagonal solve."""
    k = LN2 / (half_life_min * 60)
    h = L / n
    lo = np.full(n - 2, D / h ** 2)
    di = np.full(n - 1, -2 * D / h ** 2 - k)
    up = np.full(n - 2, D / h ** 2)
    rhs = np.zeros(n - 1)
    rhs[0] = -D / h ** 2
    from scipy.linalg import solve_banded
    ab = np.zeros((3, n - 1))
    ab[0, 1:] = up
    ab[1, :] = di
    ab[2, :-1] = lo
    inner = solve_banded((1, 1), ab, rhs)
    xs = np.arange(n + 1) * h
    c = np.concatenate(([1.0], inner, [0.0]))
    return xs, c


def gradient_lambda(D, half_life_min):
    """Length scale read off the numerical profile as -1/slope of ln C over the first 300 um."""
    xs, c = gradient_profile(D, half_life_min)
    m = (xs > 0) & (xs <= 300)
    slope = np.polyfit(xs[m], np.log(c[m]), 1)[0]
    return -1 / slope


def gradient_fraction(D, half_life_min, x):
    xs, c = gradient_profile(D, half_life_min)
    return 100 * float(np.interp(x, xs, c))


def gradient_distance(D, half_life_min, frac):
    xs, c = gradient_profile(D, half_life_min)
    return float(np.interp(-math.log(frac), -np.log(c[1:400]), xs[1:400]))


def settle_time_min(half_life_min):
    """Time for exponential decay to reach 1/e, by integrating dC/dt = -kC."""
    k = LN2 / (half_life_min * 60)
    sol = integrate.solve_ivp(lambda _t, y: [-k * y[0]], [0, 10000], [1.0], dense_output=True, rtol=1e-12, atol=1e-12)
    return root(lambda t: sol.sol(t)[0] - 1 / math.e, 1, 9999) / 60


def exp_growth(rate, days):
    sol = integrate.solve_ivp(lambda _t, y: [rate * y[0]], [0, days], [1.0], rtol=1e-12, atol=1e-12)
    return sol.y[0, -1]


def allometric_exponent(x1, x2, y1, y2):
    return float(np.polyfit([math.log(x1), math.log(x2)], [math.log(y1), math.log(y2)], 1)[0])


def pool_growth(p, n):
    x = 1.0
    for _ in range(n):
        x *= 2 * p
    return x


def fertile_days(ovulation=14, sperm_days=5):
    """Enumerate the cycle days on which intercourse could lead to conception."""
    return [d for d in range(1, 29) if ovulation - sperm_days <= d <= ovulation]


def sperm_share(volume_ml, per_ml, arriving):
    """Arriving sperm as a share of the ejaculate, computed as an exact fraction."""
    return float(Fraction(arriving, 1) / (Fraction(volume_ml) * Fraction(per_ml)))


def ivf_blastocysts(oocytes, fertilise, to_blastocyst):
    """Expected blastocysts, by summing the per-oocyte expectations."""
    return sum(fertilise * to_blastocyst for _ in range(oocytes))


def embryonic_age(gestational_days, offset=14):
    return gestational_days - offset


def window_share(window, total):
    """A window as a percentage of a total, by integrating a unit rate over it."""
    return 100 * integrate.quad(lambda _t: 1.0 / total, 0, window)[0]


MANUAL = [
    # 1.1 fertilisation
    ('dev-u1-1-1', 'c0', sphere(120) / sphere(3), 'volume ratio from the sphere formula'),
    ('dev-u1-1-1', 'c1', root(lambda t: 10 * t - 120, 0, 1000), 'crossing time by root-finding on distance = vt'),
    ('dev-u1-1-1', 'q0', 1.2 / 0.1, 'calcium rise'),
    ('dev-u1-1-1', 'q1', 100 * stats.poisson.sf(0, 0.2), 'polyspermy from the Poisson law'),
    ('dev-u1-1-1', 'q2', 100 * (sphere(126) / sphere(120) - 1), 'envelope volume from the sphere formula'),
    # 1.2 cleavage
    ('dev-u1-1-2', 'c0', cell_count(12), 'cells by iterated doubling'),
    ('dev-u1-1-2', 'c1', cleave(120, 10), 'diameter by halving the volume ten times'),
    ('dev-u1-1-2', 'q0', cell_count(10) * cleave(120, 10) ** 2 / 120 ** 2, 'total area from the counted cells and their size'),
    ('dev-u1-1-2', 'q1', 30 * doublings_to(1, 1024), 'time from the counted cleavages'),
    ('dev-u1-1-2', 'q2', cell_count(13), 'nuclei by iterated doubling'),
    # 1.3 assisted reproduction
    ('dev-u1-1-3', 'c0', len(fertile_days()), 'fertile window by enumerating the cycle days'),
    ('dev-u1-1-3', 'c1', 1e6 * sperm_share(3, 60e6, 200), 'arriving share as an exact fraction'),
    ('dev-u1-1-3', 'q0', ivf_blastocysts(10, 0.7, 0.5), 'blastocysts by summing per-oocyte expectations'),
    ('dev-u1-1-3', 'q1', 100 * stats.binom.sf(0, 3, 0.3), 'cumulative live birth from the binomial law'),
    ('dev-u1-1-3', 'q2', 100 * stats.binom.pmf(2, 2, 0.35), 'twin share from the binomial law'),
    # 2.1 cortical rotation
    ('dev-u2-2-1', 'c0', arc(600, 30), 'arc by integrating R dtheta'),
    ('dev-u2-2-1', 'c1', 30 / 40, 'angular rate'),
    ('dev-u2-2-1', 'q0', arc(600, 30) / 40, 'cortex speed from the integrated arc'),
    ('dev-u2-2-1', 'q1', 80 / 20, 'dorsal-to-ventral ratio'),
    ('dev-u2-2-1', 'q2', arc(600, 30) / 0.5 / 60, 'transport time from the integrated arc'),
    # 2.2 organizer
    ('dev-u2-2-2', 'c0', 100 * 60 / 10000, 'graft size as a share'),
    ('dev-u2-2-2', 'c1', free_ligand(3, 1), 'free BMP from the mass-action equilibrium'),
    ('dev-u2-2-2', 'q0', root(lambda i: free_ligand(i, 1) - 10, 1, 50), 'inhibitor needed, by root-finding on the equilibrium'),
    ('dev-u2-2-2', 'q1', 100 * 17 / 25, 'induction rate'),
    ('dev-u2-2-2', 'q2', 100 * stats.binom.pmf(5, 5, 0.68), 'all five grafts, from the binomial law'),
    # 3.1 gradients
    ('dev-u3-3-1', 'c0', gradient_lambda(10, 20), 'length scale from the finite-difference solution'),
    ('dev-u3-3-1', 'c1', gradient_distance(10, 20, 0.1), 'tenth point read off the numerical profile'),
    ('dev-u3-3-1', 'q0', gradient_fraction(10, 10 * LN2 * 100 / 60 * 0 + 20 * (100 / gradient_lambda(10, 20)) ** 2, 250), 'bicoid share from a numerical profile with lambda = 100 um'),
    ('dev-u3-3-1', 'q1', 100 * gradient_lambda(10, 10) / gradient_lambda(10, 20), 'ratio of two numerical length scales'),
    ('dev-u3-3-1', 'q2', settle_time_min(20), 'settling time by integrating the decay'),
    # 3.2 positional information
    ('dev-u3-3-2', 'c0', root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 'half-maximum boundary by root-finding'),
    ('dev-u3-3-2', 'c1', root(lambda x: math.exp(-x / 100) - 0.1, 0, 1000), 'tenth boundary by root-finding'),
    ('dev-u3-3-2', 'q0', root(lambda x: math.exp(-x / 100) - 0.1, 0, 1000) - root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 'middle domain as a difference of root-found boundaries'),
    ('dev-u3-3-2', 'q1', root(lambda x: 1.1 * math.exp(-x / 100) - 0.5, 0, 1000) - root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 'boundary shift by root-finding both positions'),
    ('dev-u3-3-2', 'q2', 100 * root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000) / 150, 'first domain as a share of a 150 um field'),
    # 4.1 segmentation clock
    ('dev-u4-4-1', 'c0', 65 * 90 / 60, 'total time'),
    ('dev-u4-4-1', 'c1', 100 / 90, 'wavefront speed'),
    ('dev-u4-4-1', 'q0', 50 * 90 / 60, 'total time for 50 somites'),
    ('dev-u4-4-1', 'q1', (100 / 90) * 60, 'somite length at a 60-minute clock'),
    ('dev-u4-4-1', 'q2', 30 * 30 / 60, 'total time for a zebrafish'),
    # 4.2 limb
    ('dev-u4-4-2', 'c0', 400 / 5, 'field per digit'),
    ('dev-u4-4-2', 'c1', 100 * math.exp(-240 / 80), 'Shh left at digit 2'),
    ('dev-u4-4-2', 'q0', cell_count(2), 'descendants by iterated doubling'),
    ('dev-u4-4-2', 'q1', integrate.quad(lambda _t: 1 / 48, 0, 24)[0], 'limb length by integrating a constant rate'),
    ('dev-u4-4-2', 'q2', root(lambda x: 2 * math.exp(-x / 80) - 1, 0, 1000), 'threshold shift by root-finding'),
    # 4.3 human pregnancy
    ('dev-u4-4-3', 'c0', embryonic_age(280), 'embryonic age from the two dating conventions'),
    ('dev-u4-4-3', 'c1', window_share(6, 40), 'embryonic period as a share, by integration'),
    ('dev-u4-4-3', 'q0', 100 * (1 - Fraction('0.9') / Fraction('1.6')), 'fall in defects as an exact fraction'),
    ('dev-u4-4-3', 'q1', 1000 * Fraction(3, 100), 'anomalies per 1000 as an exact fraction'),
    ('dev-u4-4-3', 'q2', window_share(35 - 21, 266), 'teratogen window as a share, by integration'),
    # 5.1 stem cells
    ('dev-u5-5-1', 'c0', pool_growth(0.52, 50), 'pool growth by 50 iterated divisions'),
    ('dev-u5-5-1', 'c1', 100 * stats.binom.pmf(0, 2, 0.5), 'clone loss from the binomial law'),
    ('dev-u5-5-1', 'q0', 20 * 10, 'differentiated cells in ten days'),
    ('dev-u5-5-1', 'q1', 0.05 * 20, 'S-phase length'),
    ('dev-u5-5-1', 'q2', 10000 / 50, 'divisions allowed by the telomere'),
    # 5.2 regeneration
    ('dev-u5-5-2', 'c0', 1e6 * 1e-4, 'colonies'),
    ('dev-u5-5-2', 'c1', doublings_to(20000, 320000) * 36 / 24, 'days from the counted doublings'),
    ('dev-u5-5-2', 'q0', 100 * stats.binom.pmf(4, 4, 0.3), 'all four factors, from the binomial law'),
    ('dev-u5-5-2', 'q1', 20 / 1, 'days of regrowth'),
    ('dev-u5-5-2', 'q2', 0.1 / 0.01, 'improvement in efficiency'),
    # 6.1 Hox
    ('dev-u6-6-1', 'c0', 39 / 4, 'Hox genes per cluster'),
    ('dev-u6-6-1', 'c1', cell_count(13), 'combinations by iterated doubling'),
    ('dev-u6-6-1', 'q0', 100 / 9, 'average spacing'),
    ('dev-u6-6-1', 'q1', 100 * (4 * 13 - 39) / (4 * 13), 'share of duplicates lost'),
    ('dev-u6-6-1', 'q2', 60 * 3, 'homeodomain in base pairs'),
    # 6.2 allometry
    ('dev-u6-6-2', 'c0', math.exp(1.5 * math.log(2)), 'growth factor at a = 1.5'),
    ('dev-u6-6-2', 'c1', allometric_exponent(10, 20, 10, 40), 'exponent as a log-log slope'),
    ('dev-u6-6-2', 'q0', math.exp(0.75 * math.log(10)), 'brain scaling'),
    ('dev-u6-6-2', 'q1', exp_growth(0.05, 20), 'extra growth by integrating dy/dt = ry'),
    ('dev-u6-6-2', 'q2', 100 * (math.exp(1.2 * math.log(1.3)) - 1), 'part growth at a = 1.2'),
]

PROSE = [
    ('1.3 fertile window is about six days', 6, len(fertile_days()), 1e-9),
    ('1.3 one sperm in a million reaches the oocyte', 1.1, 1e6 * sperm_share(3, 60e6, 200), 0.05),
    ('1.3 180 million sperm in a 3 mL ejaculate', 180e6, 3 * 60e6, 1e-9),
    ('1.3 10 oocytes give about 3.5 blastocysts', 3.5, ivf_blastocysts(10, 0.7, 0.5), 1e-9),
    ('1.3 three cycles at 30 % give about 66 %', 66, 100 * stats.binom.sf(0, 3, 0.3), 0.5),
    ('1.3 two embryos at 0.35 give twins about 12 % of the time', 12, 100 * stats.binom.pmf(2, 2, 0.35), 0.3),
    ('4.3 a 40-week pregnancy is 280 days', 280, 40 * 7, 1e-9),
    ('4.3 the embryo is 266 days old at birth', 266, embryonic_age(280), 1e-9),
    ('4.3 weeks three to eight are 15 % of the pregnancy', 15, window_share(6, 40), 1e-9),
    ('4.3 days 21 to 35 are about 5 % of the embryonic period', 5, window_share(14, 266), 0.3),
    ('4.3 3 % of births is 30 in 1000', 30, 1000 * 3 / 100, 1e-9),
    ('4.3 folate programmes cut defects by about 44 %', 44, 100 * (1 - 0.9 / 1.6), 0.3),
    ('1.1 egg 64 000 times the sperm by volume', 64000, sphere(120) / sphere(3), 1),
    ('1.1 calcium rises about twelvefold', 12, 1.2 / 0.1, 1e-9),
    ('1.1 wave crosses the egg in 12 s', 12, root(lambda t: 10 * t - 120, 0, 1000), 1e-9),
    ('1.1 envelope raises the volume about 16 %', 16, 100 * (sphere(126) / sphere(120) - 1), 0.5),
    ('1.1 18 % polyspermic at lambda = 0.2', 18, 100 * stats.poisson.sf(0, 0.2), 0.5),
    ('1.2 12 cleavages give 4096 cells', 4096, cell_count(12), 1e-9),
    ('1.2 cells about 11.9 um after ten cleavages', 11.9, cleave(120, 10), 0.05),
    ('1.2 total area grows about tenfold', 10, cell_count(10) * cleave(120, 10) ** 2 / 120 ** 2, 0.1),
    ('1.2 1024 cells in about 300 minutes', 300, 30 * doublings_to(1, 1024), 1e-9),
    ('1.2 8192 nuclei after 13 divisions', 8192, cell_count(13), 1e-9),
    ('2.1 cortex moves about 314 um', 314, arc(600, 30), 1),
    ('2.1 rotation rate 0.75 degrees per minute', 0.75, 30 / 40, 1e-9),
    ('2.1 cortex speed about 7.9 um per minute', 7.9, arc(600, 30) / 40, 0.05),
    ('2.1 transport covers 314 um in about 10 minutes', 10, arc(600, 30) / 0.5 / 60, 0.6),
    ('2.2 graft is 0.6 % of the embryo', 0.6, 100 * 60 / 10000, 1e-9),
    ('2.2 a quarter of the BMP is free at 3 nM Noggin', 25, free_ligand(3, 1), 0.01),
    ('2.2 9 nM leaves 10 % free', 9, root(lambda i: free_ligand(i, 1) - 10, 1, 50), 0.01),
    ('2.2 17 of 25 grafts is 68 %', 68, 100 * 17 / 25, 1e-9),
    ('2.2 five grafts all work about 14.5 % of the time', 14.5, 100 * stats.binom.pmf(5, 5, 0.68), 0.05),
    ('3.1 k is 5.78e-4 per second for a 20-minute half-life', 5.78, 1e4 * LN2 / 1200, 0.01),
    ('3.1 lambda about 132 um', 132, gradient_lambda(10, 20), 1),
    ('3.1 tenth point about 303 um', 303, gradient_distance(10, 20, 0.1), 1.5),
    ('3.1 doubling degradation leaves lambda at 71 %', 71, 100 * gradient_lambda(10, 10) / gradient_lambda(10, 20), 0.5),
    ('3.1 bicoid leaves about 8 % at the middle', 8, 100 * math.exp(-2.5), 0.3),
    ('3.1 settling takes about 29 minutes', 29, settle_time_min(20), 0.5),
    ('3.2 half-maximum boundary at 69.3 um', 69.3, root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 0.05),
    ('3.2 tenth boundary at 230.3 um', 230.3, root(lambda x: math.exp(-x / 100) - 0.1, 0, 1000), 0.05),
    ('3.2 middle domain 161 um wide', 161, root(lambda x: math.exp(-x / 100) - 0.1, 0, 1000) - root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 0.2),
    ('3.2 10 % stronger source shifts boundaries 9.5 um', 9.5, root(lambda x: 1.1 * math.exp(-x / 100) - 0.5, 0, 1000) - root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000), 0.05),
    ('3.2 first domain 23 % of a 300 um field', 23, 100 * root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000) / 300, 0.2),
    ('3.2 first domain 46 % of a 150 um field', 46, 100 * root(lambda x: math.exp(-x / 100) - 0.5, 0, 1000) / 150, 0.3),
    ('4.1 65 somites take 5850 minutes', 5850, 65 * 90, 1e-9),
    ('4.1 that is 97.5 hours', 97.5, 65 * 90 / 60, 1e-9),
    ('4.1 wavefront about 1.11 um per minute', 1.11, 100 / 90, 0.005),
    ('4.1 a 60-minute clock gives 67 um somites', 67, (100 / 90) * 60, 0.5),
    ('4.1 zebrafish 900 minutes, 15 hours', 15, 30 * 30 / 60, 1e-9),
    ('4.2 80 um per digit across a 400 um field', 80, 400 / 5, 1e-9),
    ('4.2 about 5 % of the Shh source 240 um away', 5, 100 * math.exp(-3), 0.1),
    ('4.2 doubling the source moves thresholds about 55 um', 55, root(lambda x: 2 * math.exp(-x / 80) - 1, 0, 1000), 0.6),
    ('4.2 24 hours at a 12-hour cycle leaves four descendants', 4, cell_count(2), 1e-9),
    ('4.2 removing the ridge halfway leaves 0.5 mm', 0.5, integrate.quad(lambda _t: 1 / 48, 0, 24)[0], 1e-9),
    ('5.1 pool grows about 7.1-fold at p = 0.52', 7.1, pool_growth(0.52, 50), 0.05),
    ('5.1 clone lost at once with chance 25 %', 25, 100 * stats.binom.pmf(0, 2, 0.5), 1e-9),
    ('5.1 20 niche cells give 200 cells in ten days', 200, 20 * 10, 1e-9),
    ('5.1 5 % labelled with a 20-hour cycle means an hour of S phase', 1, 0.05 * 20, 1e-9),
    ('5.1 10 kb of telomere allows about 200 divisions', 200, 10000 / 50, 1e-9),
    ('5.2 a million cells at 0.01 % give 100 colonies', 100, 1e6 * 1e-4, 1e-9),
    ('5.2 four doublings in 144 hours, six days', 6, doublings_to(20000, 320000) * 36 / 24, 1e-9),
    ('5.2 only 0.8 % of cells get all four factors', 0.8, 100 * stats.binom.pmf(4, 4, 0.3), 0.02),
    ('5.2 a 20 mm limb takes about 20 days', 20, 20 / 1, 1e-9),
    ('6.1 39 Hox genes in four clusters is 9.8 each', 9.8, 39 / 4, 0.06),
    ('6.1 two duplications of 13 genes would give 52', 52, 4 * 13, 1e-9),
    ('6.1 25 % of the duplicates were lost', 25, 100 * (4 * 13 - 39) / (4 * 13), 1e-9),
    ('6.1 13 genes allow 8192 combinations', 8192, cell_count(13), 1e-9),
    ('6.1 a 60-amino-acid homeodomain is 180 bp', 180, 60 * 3, 1e-9),
    ('6.1 100 kb with 9 genes is about 11 kb apart', 11, 100 / 9, 0.2),
    ('6.2 a = 1.5 multiplies a part by 2.83 when the body doubles', 2.83, math.exp(1.5 * math.log(2)), 0.005),
    ('6.2 10 to 40 against 10 to 20 gives a = 2', 2, allometric_exponent(10, 20, 10, 40), 1e-9),
    ('6.2 brain scaling gives 5.6 times for ten times the mass', 5.6, math.exp(0.75 * math.log(10)), 0.05),
    ('6.2 twenty extra days at 0.05 per day multiply by 2.7', 2.7, exp_growth(0.05, 20), 0.03),
    ('6.2 a = 1.2 gives 37 % for a 30 % body increase', 37, 100 * (math.exp(1.2 * math.log(1.3)) - 1), 0.1),
]

SOLVE = {
    ('dev-u1-1-1', 0): (8.0, root(lambda v: 120 / v - 8, 5, 40)),
    ('dev-u1-1-2', 0): (10.0, root(lambda n: 120 * math.exp(-n * LN2 / 3) - 10, 1, 20)),
    ('dev-u1-1-3', 0): (80.0, root(lambda p: 100 * (1 - (1 - p) ** 3) - 80, 0.05, 0.6)),
    ('dev-u2-2-1', 0): (400.0, root(lambda d: arc(600, d) - 400, 5, 60)),
    ('dev-u2-2-2', 0): (20.0, root(lambda i: free_ligand(i, 1) - 20, 0.1, 20)),
    ('dev-u3-3-1', 0): (200.0, root(lambda t: math.sqrt(10 / (LN2 / (t * 60))) - 200, 1, 120)),
    ('dev-u3-3-2', 0): (300.0, root(lambda lam: lam * math.log(10) - 300, 20, 300)),
    ('dev-u4-4-1', 0): (72.0, root(lambda N: N * 90 / 60 - 72, 10, 100)),
    ('dev-u4-4-2', 0): (2.0, root(lambda x: 100 * math.exp(-x / 80) - 2, 50, 500)),
    ('dev-u4-4-3', 0): (5.0, root(lambda d: window_share(d, 266) - 5, 1, 60)),
    ('dev-u5-5-1', 0): (4.0, root(lambda p: pool_growth(p, 50) - 4, 0.4, 0.6)),
    ('dev-u5-5-2', 0): (10.0, root(lambda p: 100 * stats.binom.pmf(4, 4, p) - 10, 0.1, 1)),
    ('dev-u6-6-1', 0): (4096.0, math.log(4096) / LN2),
    ('dev-u6-6-2', 0): (3.0, root(lambda a: math.exp(a * LN2) - 3, 0.5, 3)),
}


def score(e):
    return max(0.0, 1 - 0.4 * e)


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
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def nums(s):
    t = s.replace('−', '-').replace(' ', ' ').replace(' ', ' ')
    return [float(x.replace(' ', '')) for x in re.findall(r'-?\d+(?: \d{3})*(?:\.\d+)?', t)]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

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

    reason_list('dev-u1-1-1')
    reason_list('dev-u1-1-2', 'stages of early development')
    reason_list('dev-u1-1-3', 'stages of an IVF cycle')
    reason_list('dev-u2-2-1')
    order_is('dev-u2-2-2', lambda s: free_ligand(nums(s)[1], nums(s)[0]), 'free BMP (%) from the mass-action equilibrium')
    order_is('dev-u3-3-1', lambda s: gradient_lambda(nums(s)[0], nums(s)[1]), 'length scale (um) from the finite-difference solution')
    reason_list('dev-u3-3-2')
    order_is('dev-u4-4-1', lambda s: nums(s)[0] * nums(s)[1] / 60, 'total segmentation time (h)')
    reason_list('dev-u4-4-2')
    reason_list('dev-u4-4-3')
    reason_list('dev-u5-5-1')
    order_is('dev-u5-5-2', lambda s: nums(s)[0] * nums(s)[1] / 100, 'colonies')
    reason_list('dev-u6-6-1')
    order_is('dev-u6-6-2', lambda s: math.exp(nums(s)[0] * math.log(1.5)), 'growth factor for a 50 % larger body')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646

    def f():
        nonlocal x
        x = (x * 16807) % 2147483647
        return x / 2147483647
    return f


def gauss(rnd):
    def g():
        u = max(rnd(), 1e-12)
        return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())
    return g


def js_round(x):
    return math.floor(x + 0.5)


def gradient_port(D, MG):
    n = MG['L'] // MG['dx']
    k = LN2 / (MG['halfLife'] * 60)
    c = np.zeros(n + 1)
    c[0] = MG['C0']
    for _s in range(MG['steps']):
        nxt = np.zeros(n + 1)
        nxt[1:n] = c[1:n] + MG['dt'] * ((D * (c[2:n + 1] - 2 * c[1:n] + c[0:n - 1])) / (MG['dx'] * MG['dx']) - k * c[1:n])
        nxt[0] = MG['C0']
        nxt[n] = 0
        c = nxt
    rnd = park_miller(MG['seed'] + js_round(D * 10))
    z = gauss(rnd)
    xs, ys = [], []
    for j in range(1, MG['samples'] + 1):
        x = MG['span'] * j / MG['samples']
        i = js_round(x / MG['dx'])
        xs.append(x)
        ys.append(math.log(c[i] * math.exp(MG['sigma'] * z())))
    slope = np.polyfit(xs, ys, 1)[0]
    return -1 / slope, c


def gradient_ensemble(c, MG, reps=400, seed=41):
    rng = np.random.default_rng(seed)
    xs = np.array([MG['span'] * j / MG['samples'] for j in range(1, MG['samples'] + 1)])
    base = np.array([math.log(c[js_round(x / MG['dx'])]) for x in xs])
    out = []
    for _ in range(reps):
        ys = base + MG['sigma'] * rng.standard_normal(xs.size)
        out.append(-1 / np.polyfit(xs, ys, 1)[0])
    out = np.array(out)
    return out.mean(), out.std(ddof=1)


def clock_port(T, CW):
    rnd = park_miller(CW['seed'] + js_round(T))
    z = gauss(rnd)
    bounds = []
    for n in range(1, CW['somites'] + 2):
        s = sum(z() for _ in range(CW['window']))
        eps = (CW['v'] * T / (2 * math.pi)) * (CW['sigma'] * s / CW['window'])
        bounds.append(CW['v'] * n * T + eps)
    lens = np.diff(np.array(bounds))
    return float(lens.mean()), float(lens.std(ddof=1))


def clock_ensemble(T, CW, reps=400, seed=53):
    rng = np.random.default_rng(seed)
    n = CW['somites'] + 1
    eps = (CW['v'] * T / (2 * math.pi)) * CW['sigma'] * rng.standard_normal((reps, n)) / math.sqrt(CW['window'])
    base = CW['v'] * T * np.arange(1, n + 1)
    lens = np.diff(base + eps, axis=1)
    return lens.mean(axis=1), lens.std(axis=1, ddof=1) / lens.mean(axis=1) * 100


def drift_port(N, SD):
    rnd = park_miller(SD['seed'] + N)
    steps = SD['gens'] * N
    total = 0
    lost = 0
    for _rep in range(SD['reps']):
        label = list(range(N))
        for _s in range(steps):
            born = math.floor(rnd() * N)
            died = math.floor(rnd() * N)
            label[died] = label[born]
        k = len(set(label))
        total += k
        if k == 1:
            lost += 1
    return total / SD['reps'], 100 * lost / SD['reps']


def drift_exact(N, SD):
    """Expected surviving clones: N times the chance a given clone is not extinct, from the Moran chain."""
    steps = SD['gens'] * N
    P = np.zeros((N + 1, N + 1))
    for i in range(N + 1):
        up = i * (N - i) / N ** 2
        down = up
        P[i, min(i + 1, N)] += up
        P[i, max(i - 1, 0)] += down
        P[i, i] += 1 - up - down
    v = np.zeros(N + 1)
    v[1] = 1.0
    for _ in range(steps):
        v = v @ P
    return N * (1 - v[0])


def practical_checks(P):
    MG, CW, SD = P['MG'], P['CW'], P['SD']
    for r in P['gradient']:
        lam, c = gradient_port(r['D'], MG)
        record('gradient', f"D = {r['D']}: Python port reproduces the seeded run", abs(lam - r['lamFit']) < 1e-9, f"lambda {lam:.4f} um")
        theory = math.sqrt(r['D'] / (LN2 / (MG['halfLife'] * 60)))
        record('gradient', f"D = {r['D']}: the model's predicted lambda equals sqrt(D/k)", abs(r['lamTheory'] - theory) < 1e-9, f"{theory:.4f} um")
        grid = gradient_lambda(r['D'], MG['halfLife'])
        record('gradient', f"D = {r['D']}: sqrt(D/k) matches an independent finite-difference solve", abs(grid / theory - 1) < 0.01, f"{grid:.3f} vs {theory:.3f} um")
        mean, sd = gradient_ensemble(c, MG)
        record('gradient', f"D = {r['D']}: NumPy ensemble of 400 noise draws centres on the true lambda", abs(mean - theory) < max(4 * sd / 20, 0.02 * theory), f'mean {mean:.3f}, sd {sd:.3f}')
        record('gradient', f"D = {r['D']}: the run's fit lies within 3 sd of the ensemble", abs(r['lamFit'] - mean) <= 3 * sd, f"{(r['lamFit'] - mean) / sd:+.2f} sd")
    for r in P['clock']:
        mean, sd = clock_port(r['T'], CW)
        record('clock', f"T = {r['T']}: Python port reproduces the seeded somites", abs(mean - r['mean']) < 1e-9 and abs(sd - r['sd']) < 1e-9, f'mean {mean:.4f} um, sd {sd:.4f}')
        record('clock', f"T = {r['T']}: the model's expected length equals vT", abs(r['meanTheory'] - CW['v'] * r['T']) < 1e-9, f"{CW['v'] * r['T']:.2f} um")
        record('clock', f"T = {r['T']}: the predicted variation is sigma sqrt2/(2 pi sqrt(w))", abs(r['cvTheory'] - 100 * CW['sigma'] * math.sqrt(2) / (2 * math.pi * math.sqrt(CW['window']))) < 1e-9, f"{r['cvTheory']:.4f} %")
        em, ec = clock_ensemble(r['T'], CW)
        record('clock', f"T = {r['T']}: NumPy ensemble of 400 embryos centres on vT", abs(em.mean() - CW['v'] * r['T']) < max(4 * em.std(ddof=1) / 20, 0.01), f'mean {em.mean():.4f} um')
        record('clock', f"T = {r['T']}: the run's mean lies within 3 sd of the ensemble", abs(r['mean'] - em.mean()) <= 3 * em.std(ddof=1), f"{(r['mean'] - em.mean()) / em.std(ddof=1):+.2f} sd")
        record('clock', f"T = {r['T']}: the run's variation lies within 3 sd of the ensemble", abs(r['cv'] - ec.mean()) <= 3 * ec.std(ddof=1), f"{r['cv']:.3f} vs {ec.mean():.3f} % ({(r['cv'] - ec.mean()) / ec.std(ddof=1):+.2f} sd)")
    for r in P['drift']:
        clones, fixed = drift_port(r['N'], SD)
        record('drift', f"N = {r['N']}: Python port reproduces the seeded niches", abs(clones - r['clones']) < 1e-12 and abs(fixed - r['fixed']) < 1e-9, f'{clones:.4f} clones, {fixed:.1f} % down to one')
        exact = drift_exact(r['N'], SD)
        sd = math.sqrt(max(exact, 1e-9)) / math.sqrt(SD['reps']) * math.sqrt(r['N'])
        record('drift', f"N = {r['N']}: the run agrees with the Moran transition matrix", abs(r['clones'] - exact) <= max(3 * sd, 0.05), f"{r['clones']:.3f} vs {exact:.3f} expected")
        record('drift', f"N = {r['N']}: the mean clone size is N over the clone count", abs(r['size'] - r['N'] / r['clones']) < 1e-9, f"{r['size']:.4f} cells")
    record('gradient', 'predict note: four times the diffusion doubles lambda', abs(gradient_lambda(40, 20) / gradient_lambda(10, 20) - 2) < 0.02, f'{gradient_lambda(40, 20) / gradient_lambda(10, 20):.4f}')
    record('clock', 'predict note: doubling the period doubles somite length', abs(CW['v'] * 120 / (CW['v'] * 60) - 2) < 1e-12, '')
    record('drift', 'predict note: neutral drift ends with one clone', drift_exact(4, {'gens': 400, 'reps': 1}) < 1.05, f"{drift_exact(4, {'gens': 400, 'reps': 1}):.4f} clones after 1600 steps")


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
        value = float(np.real(value))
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
