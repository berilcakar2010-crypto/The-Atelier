#!/usr/bin/env python3
"""Independent verification of the Real Analysis course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_ra_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 110 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - the real numbers: modular arithmetic by brute force; suprema and
     infima from SymPy's exact limits and minimisation; root-finding by
     brentq; smallest n and smallest denominators by direct search with
     exact fractions;
   - sequences: SymPy limits and exact sums; recursions iterated in exact
     rational arithmetic; subsequential limits by listing a long tail of
     the sequence; series by mpmath's high-precision summation;
   - limits and continuity: SymPy limits; largest δ by root-finding on the
     actual inequality; Thomae's function by reducing fractions;
   - derivatives: SymPy derivatives, exact rational difference quotients,
     mean value points by brentq; Taylor errors by mpmath;
   - integrals: Darboux sums in exact rational arithmetic; integrals by
     SymPy and SciPy quadrature;
   - function sequences: suprema by dense sampling and minimize_scalar;
     radii by the root test on exact coefficients; Bernstein polynomials
     summed with exact fractions.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed; the slider position that
   solves the problem must score full marks on the game's own grid, and the
   starting position must not. The sort, match and pick lists are checked
   item by item where a computation can decide them.
4. Every practical model is re-derived: the Gaussian integral by SciPy
   quadrature, Darboux sums independently, Leibniz partial sums against
   mpmath, and Bernstein errors with exact fractions.

Run: python3 docs/verification/real_analysis_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and mpmath.
Set RA_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as Fr

import mpmath as mp
import numpy as np
import sympy as sp
from scipy.integrate import quad
from scipy.optimize import brentq, minimize_scalar

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('RA_QUIET'))
results = []
mp.mp.dps = 30


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_ra_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


x, n, h, t = sp.symbols('x n h t', real=True)
N_ = sp.symbols('N', positive=True, integer=True)
R6 = lambda v: round(float(v), 6)
oo = sp.oo


def sup_(S):
    """Supremum of a SymPy set."""
    return S.sup


def first(pred, start=1, stop=10**7):
    k = start
    while k < stop:
        if pred(k):
            return k
        k += 1
    raise ValueError('not found')


def mod_inverse_brute(a, p):
    return next(b for b in range(p) if (a * b) % p == 1)


def denominators_between(lo, hi, q):
    """Count integers p with lo < p/q < hi, exactly."""
    return sum(1 for p in range(math.floor(lo * q), math.ceil(hi * q) + 1) if Fr(lo) < Fr(p, q) < Fr(hi))


def thomae(fr):
    return Fr(1, fr.denominator)


def iterate(f, a, k):
    for _ in range(k):
        a = f(a)
    return a


def tail_values(seq, start=10**6, count=600, digits=6):
    return sorted({round(seq(k), digits) + 0.0 for k in range(start, start + count)})


def darboux_exact(f, m):
    """Upper and lower sums of a monotone increasing f on [0, 1] with m pieces, exactly."""
    U = sum(f(Fr(i + 1, m)) for i in range(m)) / m
    L = sum(f(Fr(i, m)) for i in range(m)) / m
    return U, L


def bernstein_exact(f, m, x0):
    x0 = Fr(x0)
    return sum(f(Fr(k, m)) * math.comb(m, k) * x0**k * (1 - x0) ** (m - k) for k in range(m + 1))


def sup_sample(f, a, b, pts=200001):
    xs = np.linspace(a, b, pts)
    return float(np.max(np.abs(f(xs))))


def root_test_radius(coef, m=sp.Symbol('m', positive=True, integer=True)):
    """R = 1/limsup |a_m|^(1/m) for coefficients given as a SymPy expression in m."""
    L = sp.limit(sp.Abs(coef(m)) ** (1 / m), m, oo)
    return sp.oo if L == 0 else (0 if L == oo else 1 / L)


# Values used in several places.
QUINTIC_ROOT = brentq(lambda s: s**5 + s - 1, 0, 1)
DELTA_SQ = brentq(lambda d: (3 + d) ** 2 - 9 - 0.07, 0, 1)
DELTA_RECIP = brentq(lambda d: 1 / (0.1 - d) - 10 - 1, 0, 0.09)


MANUAL = [
    # 1.1 Ordered fields
    ('ra-u1-1-1', 'c0', sum([1] * 5) % 5, 'five ones in Z5'),
    ('ra-u1-1-1', 'c1', sp.solveset(sp.Abs(2 * x - 3) < 5, x, sp.S.Reals).measure, '|2x − 3| < 5 solved by SymPy'),
    ('ra-u1-1-1', 'q0', mod_inverse_brute(2, 5), 'inverse of 2 mod 5 by search'),
    ('ra-u1-1-1', 'q1', minimize_scalar(lambda s: s + 1 / s, bounds=(0.01, 10), method='bounded').fun, 'minimum of x + 1/x'),
    ('ra-u1-1-1', 'q2', 1 + 10 * Fr(1, 10), 'Bernoulli bound 1 + nx'),
    # 1.2 Completeness
    ('ra-u1-1-2', 'c0', round(brentq(lambda s: s * s - 2, 1, 2), 3), 'sup of {x² < 2} by brentq'),
    ('ra-u1-1-2', 'c1', first(lambda k: Fr(1, 2**k) < Fr(1, 1000)), 'halvings below 0.001'),
    ('ra-u1-1-2', 'q0', sp.limit(1 - 1 / N_, N_, oo), 'sup = limit of the increasing sequence'),
    ('ra-u1-1-2', 'q1', min(sp.limit(1 / (2 * N_ - 1) - 1, N_, oo), min(Fr(1, k) + (-1) ** k for k in range(1, 1001))), 'odd-term limit against the finite minimum'),
    ('ra-u1-1-2', 'q2', len(sp.Interval(0, sp.limit(1 / N_, N_, oo))), 'the intersection is [0, inf 1/n] = {0}'),
    # 1.3 Supremum and infimum
    ('ra-u1-1-3', 'c0', sup_(sp.Interval.open(0, 1)), 'SymPy sup'),
    ('ra-u1-1-3', 'c1', round(float(sup_(sp.solveset(x**2 < 5, x, sp.S.Reals))), 3), 'SymPy sup of the solution set'),
    ('ra-u1-1-3', 'q0', sp.minimum(x**2 - 4 * x, x, sp.S.Reals), 'SymPy minimum'),
    ('ra-u1-1-3', 'q1', sp.limit(2 - 1 / N_, N_, oo), 'limit of the increasing sequence'),
    ('ra-u1-1-3', 'q2', sup_(sp.Union(sp.Interval.Ropen(2, 3), sp.Interval.Ropen(3, 4))), 'sup of [0,1) + {2,3} = [2,4)'),
    # 1.4 Archimedean property
    ('ra-u1-1-4', 'c0', first(lambda k: Fr(1, k) < Fr(3, 1000)), 'search'),
    ('ra-u1-1-4', 'c1', first(lambda k: Fr(k, 100) > Fr(15, 2)), 'search'),
    ('ra-u1-1-4', 'q0', first(lambda q: denominators_between(1.41, 1.42, q) > 0), 'exact search over denominators'),
    ('ra-u1-1-4', 'q1', math.isqrt(50), 'integer square root'),
    ('ra-u1-1-4', 'q2', first(lambda k: pow(10, k, 7) == 1), 'order of 10 mod 7'),
    # 2.1 Convergence
    ('ra-u2-2-1', 'c0', first(lambda k: Fr(1, k) < Fr(1, 100)), 'search'),
    ('ra-u2-2-1', 'c1', sp.limit((3 * N_ + 1) / (N_ + 2), N_, oo), 'SymPy limit'),
    ('ra-u2-2-1', 'q0', first(lambda k: abs(Fr(3 * k + 1, k + 2) - 3) < Fr(1, 100)), 'exact search'),
    ('ra-u2-2-1', 'q1', round(float(sp.limit((1 + 1 / N_) ** N_, N_, oo)), 3), 'SymPy limit'),
    ('ra-u2-2-1', 'q2', sp.limit(N_ ** (1 / N_), N_, oo), 'SymPy limit'),
    # 2.2 Monotone convergence
    ('ra-u2-2-2', 'c0', round(iterate(lambda a: math.sqrt(2 + a), 1.0, 100), 12), 'iterated 100 times'),
    ('ra-u2-2-2', 'c1', round(float(iterate(lambda a: (a + 2 / a) / 2, Fr(1), 6)), 3), 'exact iteration'),
    ('ra-u2-2-2', 'q0', float(iterate(lambda a: a / 2 + 3, Fr(0), 200)), 'exact iteration'),
    ('ra-u2-2-2', 'q1', round(float(iterate(lambda a: (a + 2 / a) / 2, Fr(1), 2)), 3), 'a₃ = 17/12 exactly'),
    ('ra-u2-2-2', 'q2', sp.summation(sp.Rational(1, 2) ** N_, (N_, 1, oo)), 'SymPy sum'),
    # 2.3 Subsequences
    ('ra-u2-2-3', 'c0', len(tail_values(lambda k: (-1) ** k)), 'distinct tail values'),
    ('ra-u2-2-3', 'c1', round(max(tail_values(lambda k: (-1) ** k * (1 + 1 / k), 10**8, 10)), 6), 'tail maximum'),
    ('ra-u2-2-3', 'q0', round(min(tail_values(lambda k: (-1) ** k * (1 + 1 / k), 10**8, 10)), 6), 'tail minimum'),
    ('ra-u2-2-3', 'q1', len(tail_values(lambda k: math.sin(k * math.pi / 3), 6000, 60, 6)), 'distinct tail values'),
    ('ra-u2-2-3', 'q2', max(tail_values(lambda k: k % 3)), 'tail maximum'),
    # 2.4 Cauchy sequences
    ('ra-u2-2-4', 'c0', first(lambda k: Fr(1, k) <= Fr(1, 10)), 'search for 1/N ≤ 0.1'),
    ('ra-u2-2-4', 'c1', round(float(sum(Fr(1, k) for k in range(11, 21))), 3), 'exact sum'),
    ('ra-u2-2-4', 'q0', round(float(mp.nsum(lambda k: 1 / k**2, [1, mp.inf])), 3), 'mpmath sum'),
    ('ra-u2-2-4', 'q1', round(float(mp.nsum(lambda k: (-1) ** k / (2 * k + 1), [0, mp.inf])), 3), 'mpmath sum'),
    ('ra-u2-2-4', 'q2', round(float(mp.nsum(lambda k: (-1) ** (k + 1) / k, [1, mp.inf])), 3), 'mpmath sum'),
    # 3.1 ε–δ limits
    ('ra-u3-3-1', 'c0', sp.limit((x**2 - 4) / (x - 2), x, 2), 'SymPy limit'),
    ('ra-u3-3-1', 'c1', R6(brentq(lambda d: 3 * (2 + d) + 1 - 7 - 0.03, 0, 1)), 'largest δ by brentq'),
    ('ra-u3-3-1', 'q0', sp.limit(sp.sin(x) / x, x, 0), 'SymPy limit'),
    ('ra-u3-3-1', 'q1', min(DELTA_SQ, brentq(lambda d: 9 - (3 - d) ** 2 - 0.07, 0, 1)), 'both sides by brentq'),
    ('ra-u3-3-1', 'q2', sp.limit((1 - sp.cos(x)) / x**2, x, 0), 'SymPy limit'),
    # 3.2 Continuity
    ('ra-u3-3-2', 'c0', sp.limit((x**2 - 1) / (x - 1), x, 1), 'SymPy limit'),
    ('ra-u3-3-2', 'c1', thomae(Fr(3, 8)), 'reduced denominator'),
    ('ra-u3-3-2', 'q0', sum(1 for k in range(-5, 10) if 0 < k < 3.5), 'integers in (0, 3.5)'),
    ('ra-u3-3-2', 'q1', round(2 / math.pi * math.sin(math.pi / 2), 3), 'direct evaluation'),
    ('ra-u3-3-2', 'q2', thomae(Fr(35, 100)), '0.35 = 7/20'),
    # 3.3 IVT and EVT
    ('ra-u3-3-3', 'c0', round(QUINTIC_ROOT, 3), 'brentq'),
    ('ra-u3-3-3', 'c1', sp.maximum(x * (4 - x), x, sp.Interval(0, 4)), 'SymPy maximum'),
    ('ra-u3-3-3', 'q0', len(sp.real_roots(x**3 - 3 * x + 1)), 'SymPy real roots'),
    ('ra-u3-3-3', 'q1', round(-minimize_scalar(lambda s: -s * math.exp(-s), bounds=(0, 5), method='bounded').fun, 3), 'numerical maximum'),
    ('ra-u3-3-3', 'q2', first(lambda k: Fr(1, 2**k) < Fr(1, 10**6)), 'search'),
    # 3.4 Uniform continuity
    ('ra-u3-3-4', 'c0', Fr(1, 10) / 5, 'δ = ε/K'),
    ('ra-u3-3-4', 'c1', R6(brentq(lambda d: math.sqrt(d) - 0.1, 0, 1)), 'solve √δ = ε (worst case at 0)'),
    ('ra-u3-3-4', 'q0', float(sp.sqrt(sp.maximum(sp.diff(sp.sin(x), x) ** 2, x, sp.Interval(0, 2 * sp.pi)))), 'max |cos|'),
    ('ra-u3-3-4', 'q1', Fr(1) / float(sp.maximum(sp.diff(x**2, x), x, sp.Interval(0, 10))), 'δ = ε / max |f′|'),
    ('ra-u3-3-4', 'q2', round(DELTA_RECIP, 4), 'brentq'),
    # 4.1 The derivative
    ('ra-u4-4-1', 'c0', float((Fr(31, 10) ** 2 - 9) / Fr(1, 10)), 'exact quotient'),
    ('ra-u4-4-1', 'c1', sp.limit(h**2 * sp.sin(1 / h) / h, h, 0), 'SymPy limit of the quotient'),
    ('ra-u4-4-1', 'q0', sp.limit(sp.Abs(h) / h, h, 0, '+'), 'SymPy one-sided limit'),
    ('ra-u4-4-1', 'q1', sp.diff(x**3, x).subs(x, 2), 'SymPy derivative'),
    ('ra-u4-4-1', 'q2', float((Fr(21, 10) ** 3 - Fr(19, 10) ** 3) / Fr(2, 10)), 'exact quotient'),
    # 4.2 MVT
    ('ra-u4-4-2', 'c0', brentq(lambda c: 2 * c - (9 - 1) / 2, 1, 3), 'brentq'),
    ('ra-u4-4-2', 'c1', round(brentq(lambda c: 3 * c * c - 27 / 3, 0, 3), 3), 'brentq'),
    ('ra-u4-4-2', 'q0', round(brentq(math.cos, 0.1, 3), 3), 'brentq on cos'),
    ('ra-u4-4-2', 'q1', round(float(sp.sqrt(sp.maximum(sp.cos(x) ** 2, x, sp.Interval(0, 2 * sp.pi)))) * (1.1 - 1), 12), 'sup |cos| times the step'),
    ('ra-u4-4-2', 'q2', 20 / (10 / 60), 'distance over time'),
    # 4.3 Taylor
    ('ra-u4-4-3', 'c0', float(sp.series(sp.exp(x), x, 0, 3).removeO().subs(x, sp.Rational(1, 2))), 'SymPy series'),
    ('ra-u4-4-3', 'c1', round(float(mp.e ** 0.5 - mp.mpf('1.625')), 4), 'mpmath'),
    ('ra-u4-4-3', 'q0', sp.diff(x**3, x, 3), 'SymPy derivative'),
    ('ra-u4-4-3', 'q1', round(float(sp.series(sp.sin(x), x, 0, 4).removeO().subs(x, sp.Rational(1, 10))), 4), 'SymPy series'),
    ('ra-u4-4-3', 'q2', round(1 / math.factorial(4), 4), 'M/4! with M = 1'),
    # 5.1 Darboux sums
    ('ra-u5-5-1', 'c0', darboux_exact(lambda s: s, 4)[0], 'exact sum'),
    ('ra-u5-5-1', 'c1', darboux_exact(lambda s: s, 4)[1], 'exact sum'),
    ('ra-u5-5-1', 'q0', (lambda U, L: U - L)(*darboux_exact(lambda s: s, 10)), 'exact sums'),
    ('ra-u5-5-1', 'q1', round(float(darboux_exact(lambda s: s * s, 4)[0]), 3), 'exact sum'),
    ('ra-u5-5-1', 'q2', first(lambda m: (lambda U, L: U - L)(*darboux_exact(lambda s: s, m)) < Fr(1, 100)), 'exact search'),
    # 5.2 Integrability
    ('ra-u5-5-2', 'c0', quad(lambda s: 1.0, 0, 1)[0], 'quadrature ignores three points'),
    ('ra-u5-5-2', 'c1', sp.integrate(x**3, (x, -1, 1)), 'SymPy'),
    ('ra-u5-5-2', 'q0', sp.integrate(sp.sin(x), (x, -sp.pi, sp.pi)), 'SymPy'),
    ('ra-u5-5-2', 'q1', sp.integrate(sp.sin(x), (x, 0, sp.pi)), 'SymPy'),
    ('ra-u5-5-2', 'q2', round(quad(math.exp, 0, 1)[0], 3), 'quadrature'),
    # 5.3 FTC
    ('ra-u5-5-3', 'c0', round(quad(lambda s: s * s, 0, 2)[0], 3), 'quadrature'),
    ('ra-u5-5-3', 'c1', round(quad(math.cos, 0, 1)[0], 3), 'quadrature'),
    ('ra-u5-5-3', 'q0', round((quad(math.cos, 0, 1.000001**2)[0] - quad(math.cos, 0, 0.999999**2)[0]) / 2e-6, 3), 'difference quotient of the integral'),
    ('ra-u5-5-3', 'q1', round(quad(lambda s: 1 / s, 1, math.e)[0], 12), 'quadrature'),
    ('ra-u5-5-3', 'q2', round(quad(math.sin, 0, math.pi)[0], 12), 'quadrature'),
    # 6.1 Pointwise convergence
    ('ra-u6-6-1', 'c0', sp.limit(sp.Integer(1) ** N_, N_, oo), 'SymPy limit'),
    ('ra-u6-6-1', 'c1', round(float(Fr(9, 10) ** 10), 3), 'exact power'),
    ('ra-u6-6-1', 'q0', sp.limit(N_ * sp.Rational(1, 2) * sp.Rational(3, 4) ** N_, N_, oo), 'SymPy limit'),
    ('ra-u6-6-1', 'q1', sp.limit(sp.integrate(N_ * x * (1 - x**2) ** N_, (x, 0, 1)), N_, oo), 'SymPy integral then limit'),
    ('ra-u6-6-1', 'q2', round(max(s**7 for s in np.linspace(0, 1, 10**6, endpoint=False)), 4), 'sup approached as x → 1 (n = 7)'),
    # 6.2 Uniform convergence
    ('ra-u6-6-2', 'c0', round(sup_sample(lambda s: s**10, 0, 0.5), 6), 'sampled sup'),
    ('ra-u6-6-2', 'c1', round(sup_sample(lambda s: np.sin(50 * s) / 50, 0, 2 * math.pi), 6), 'sampled sup'),
    ('ra-u6-6-2', 'q0', round(-minimize_scalar(lambda s: -7 * s * math.exp(-7 * s), bounds=(0, 5), method='bounded').fun, 3), 'numerical max (n = 7)'),
    ('ra-u6-6-2', 'q1', sp.limit(x / (x + 3), x, oo), 'sup is the limit at ∞ (n = 3)'),
    ('ra-u6-6-2', 'q2', first(lambda k: Fr(9, 10) ** k < Fr(1, 100)), 'exact search'),
    # 6.3 Power series
    ('ra-u6-6-3', 'c0', root_test_radius(lambda m: sp.Rational(1, 2) ** m), 'root test'),
    ('ra-u6-6-3', 'c1', root_test_radius(sp.factorial), 'root test'),
    ('ra-u6-6-3', 'q0', root_test_radius(lambda m: 1 / m), 'root test'),
    ('ra-u6-6-3', 'q1', round(float(mp.nsum(lambda k: k * mp.mpf(0.5) ** k, [1, mp.inf])), 12), 'mpmath sum'),
    ('ra-u6-6-3', 'q2', 1 / float(sp.limit((sp.Rational(1, 9) ** N_) ** (1 / (2 * N_)), N_, oo)), 'root test on the even coefficients'),
    # 6.4 Weierstrass approximation
    ('ra-u6-6-4', 'c0', bernstein_exact(lambda s: s * s, 2, Fr(1, 2)), 'exact Bernstein sum'),
    ('ra-u6-6-4', 'c1', bernstein_exact(lambda s: s * s, 10, Fr(1, 2)) - Fr(1, 4), 'exact Bernstein sum'),
    ('ra-u6-6-4', 'q0', first(lambda m: bernstein_exact(lambda s: s * s, m, Fr(1, 2)) - Fr(1, 4) < Fr(1, 1000), 200), 'exact search (worst point ½)'),
    ('ra-u6-6-4', 'q1', bernstein_exact(lambda s: s, 5, Fr(3, 10)), 'exact Bernstein sum'),
    ('ra-u6-6-4', 'q2', bernstein_exact(lambda s: abs(s - Fr(1, 2)), 2, Fr(1, 2)), 'exact Bernstein sum'),
]

SIM = []

# ---------------------------------------------------------------------------
# Statements in prose, examples and lab-game reveals.
# ---------------------------------------------------------------------------
H = lambda m: float(mp.harmonic(m))
PROSE = [
    ('1.1 core: x + 1/x − 2 = (x − 1)²/x', 0, sp.simplify(x + 1 / x - 2 - (x - 1) ** 2 / x), 0),
    ('1.1 bench: minimum of x + 1/x at x = 1', 1, minimize_scalar(lambda s: s + 1 / s, bounds=(0.01, 10), method='bounded').x, 1e-4),
    ('1.2 bench: 2^−10 ≈ 0.000977', 0.000977, 2**-10, 5e-7),
    ('1.3 example and bench: √5 ≈ 2.2361', 2.2361, math.sqrt(5), 5e-5),
    ('1.4 core: 17/12 ≈ 1.4167', 1.4167, 17 / 12, 5e-5),
    ('1.4 bench: 24/17 lies in (1.41, 1.42)', 1, float(1.41 < 24 / 17 < 1.42), 0),
    ('1.4 example: 1/333 ≈ 0.003003, 1/334 ≈ 0.002994', 1, float(round(1 / 333, 6) == 0.003003 and round(1 / 334, 6) == 0.002994), 0),
    ('1.4 core: 1/7 = 0.142857 repeating', 142857, int(Fr(10**6, 7)), 0),
    ('2.1 core: ε = 0.01 needs n ≥ 499 (|aₙ − 3| = 5/(n + 2))', 499, first(lambda k: Fr(5, k + 2) < Fr(1, 100)), 0),
    ('2.1 bench: 5/(N + 2) = 0.05 at N = 98', 98, brentq(lambda s: 5 / (s + 2) - 0.05, 1, 500), 1e-9),
    ('2.2 bench: Babylonian limit √2.25 = 1.5', 1.5, float(iterate(lambda a: (a + Fr(9, 4) / a) / 2, Fr(1), 8)), 1e-12),
    ('2.3 bench: lim sup sin(nπ/3) = √3/2 ≈ 0.866', 0.866, max(tail_values(lambda k: math.sin(k * math.pi / 3), 6000, 60)), 5e-4),
    ('2.4 bench: s₂ₙ − sₙ ≈ ln 2 − 1/(4n) at n = 100', math.log(2) - 1 / 400, H(200) - H(100), 1e-5),
    ('2.4 core: s₂ₙ − sₙ ≥ 1/2 (minimum over n ≤ 2000)', 1, float(min(H(2 * k) - H(k) for k in range(1, 2001)) >= 0.5), 0),
    ('3.1 transfer: side tolerance 0.0233 is about twice δ', 0.0233, 2 * DELTA_SQ, 1e-4),
    ('3.1 bench: √9.07 − 3 ≈ 0.0116', 0.0116, math.sqrt(9.07) - 3, 5e-5),
    ('3.3 core and bench: root of x⁵ + x − 1 ≈ 0.7549', 0.7549, QUINTIC_ROOT, 5e-5),
    ('3.3 example: f(−2) = −1, f(0) = 1, f(1) = −1, f(2) = 3', 1, float([(-2) ** 3 + 6 + 1, 1, 1 - 3 + 1, 8 - 6 + 1] == [-1, 1, -1, 3]), 0),
    ('3.4 bench: at c = 0.01 the same ε needs δ ≈ 0.0001', 0.0001, brentq(lambda d: 1 / (0.01 - d) - 100 - 1, 0, 0.009), 5e-6),
    ('4.1 bench: sin h/h = 0.99 near h ≈ 0.245', 0.245, brentq(lambda s: math.sin(s) / s - 0.99, 0.01, 1), 5e-4),
    ('4.1 core: symmetric quotient error h² for x³ at 2, h = 0.1', 0.01, float((Fr(21, 10) ** 3 - Fr(19, 10) ** 3) / Fr(2, 10) - 12), 1e-12),
    ('4.3 example: Lagrange bound e^0.5/48 < 0.035', 1, float(math.exp(0.5) / 48 < 0.035), 0),
    ('4.3 bench: P₆(1) = 2.71806, error 0.00023', 1, float(round(sum(1 / math.factorial(k) for k in range(7)), 5) == 2.71806 and round(math.e - sum(1 / math.factorial(k) for k in range(7)), 5) == 0.00023), 0),
    ('4.3 bench: e/7! ≈ 0.00054', 0.00054, math.e / math.factorial(7), 5e-6),
    ('5.1 core: x² with n = 4 has L = 14/64', 14 / 64, float(darboux_exact(lambda s: s * s, 4)[1]), 1e-12),
    ('5.1 core: U − L = (f(1) − f(0))/n for x (n = 7)', 1 / 7, float((lambda U, L: U - L)(*darboux_exact(lambda s: s, 7))), 1e-12),
    ('5.3 example: 2 cos 1 ≈ 1.081', 1.081, 2 * math.cos(1), 5e-4),
    ('5.3 bench: G′ = sin(x²) first vanishes at √π ≈ 1.7725', 1.7725, brentq(lambda s: math.sin(s * s), 1.5, 2), 5e-5),
    ('6.1 core: ∫₀¹ n x(1 − x²)ⁿ dx = n/(2(n + 1))', 0, sp.simplify(sp.integrate(N_ * x * (1 - x**2) ** N_, (x, 0, 1)) - N_ / (2 * (N_ + 1))), 0),
    ('6.1 core: xⁿ < 1/2 at x = 0.9 first for n = 7', 7, first(lambda k: 0.9**k < 0.5), 0),
    ('6.1 core: xⁿ < 1/2 at x = 0.99 first for n = 69', 69, first(lambda k: 0.99**k < 0.5), 0),
    ('6.1 bench: 0.5^(1/10) ≈ 0.933', 0.933, 0.5**0.1, 5e-4),
    ('6.2 q2: 0.9^43 ≈ 0.0108 and 0.9^44 ≈ 0.0097', 1, float(round(0.9**43, 4) == 0.0108 and round(0.9**44, 4) == 0.0097), 0),
    ('6.2 bench: ln 0.01 / ln 0.9 ≈ 43.7', 43.7, math.log(0.01) / math.log(0.9), 0.05),
    ('6.2 core: sup of nxe^(−nx) is 1/e at x = 1/n (n = 9)', 1 / 9, minimize_scalar(lambda s: -9 * s * math.exp(-9 * s), bounds=(0, 2), method='bounded').x, 1e-5),
    ('6.3 core: Σ n xⁿ = x/(1 − x)² (SymPy, |x| < 1)', 0, sp.simplify(sp.summation(N_ * sp.Rational(1, 3) ** N_, (N_, 1, oo)) - sp.Rational(1, 3) / (1 - sp.Rational(1, 3)) ** 2), 0),
    ('6.3 example: Σ xⁿ/2ⁿ (from 0) = 2/(2 − x) at x = 1', 2, float(sp.summation(sp.Rational(1, 2) ** N_, (N_, 0, oo))), 1e-12),
    ('6.4 core: Bₙ(x²) = x² + x(1 − x)/n (n = 7, x = 0.3)', float(Fr(9, 100) + Fr(3, 10) * Fr(7, 10) / 7), float(bernstein_exact(lambda s: s * s, 7, Fr(3, 10))), 1e-15),
    ('6.4 core: Bernstein error at ½ for |x − ½| ≈ 1/√(2πn) (n = 400)', 1 / math.sqrt(2 * math.pi * 400), float(bernstein_exact(lambda s: abs(s - Fr(1, 2)), 400, Fr(1, 2))), 2e-5),
]

SOLVE = {
    ('ra-u1-1-1', 0): (2, minimize_scalar(lambda s: s + 1 / s, bounds=(0.2, 3), method='bounded').x),
    ('ra-u1-1-2', 0): (0.001, math.log2(1000)),
    ('ra-u1-1-3', 0): (math.sqrt(5), brentq(lambda s: s * s - 5, 2, 3)),
    ('ra-u1-1-4', 0): (1, first(lambda q: denominators_between(1.41, 1.42, q) > 0)),
    ('ra-u2-2-1', 0): (0.05, brentq(lambda s: 5 / (s + 2) - 0.05, 1, 500)),
    ('ra-u2-2-2', 0): (1.5, 1.5**2),
    ('ra-u2-2-3', 0): (0, max(tail_values(lambda k: math.sin(k * math.pi / 3), 6000, 60, 12))),
    ('ra-u2-2-4', 0): (float(mp.log(2)), 500),
    ('ra-u3-3-1', 0): (0.07, DELTA_SQ),
    ('ra-u3-3-2', 0): (0, float(sp.limit(sp.sin(2 * x) / x, x, 0))),
    ('ra-u3-3-3', 0): (0, QUINTIC_ROOT),
    ('ra-u3-3-4', 0): (1, DELTA_RECIP),
    ('ra-u4-4-1', 0): (0.99, brentq(lambda s: math.sin(s) / s - 0.99, 0.01, 1)),
    ('ra-u4-4-2', 0): (27 / 3, brentq(lambda c: 3 * c * c - 9, 0, 3)),
    ('ra-u4-4-3', 0): (0, first(lambda k: abs(mp.e - mp.nsum(lambda j: 1 / mp.factorial(j), [0, k])) < 0.001, 0)),
    ('ra-u5-5-1', 0): (0.05, first(lambda m: (lambda U, L: U - L)(*darboux_exact(lambda s: s, m)) <= Fr(1, 20))),
    ('ra-u5-5-2', 0): (2, brentq(lambda a: quad(lambda s: 1 if s <= a else 3, 0, 1, points=[a])[0] - 2, 0.05, 0.95)),
    ('ra-u5-5-3', 0): (0, brentq(lambda s: (quad(lambda q: math.sin(q * q), 0, s + 1e-6)[0] - quad(lambda q: math.sin(q * q), 0, s - 1e-6)[0]) / 2e-6, 1.5, 2)),
    ('ra-u6-6-1', 0): (0.5, brentq(lambda s: s**10 - 0.5, 0, 1)),
    ('ra-u6-6-2', 0): (0.01, first(lambda k: 0.9**k < 0.01)),
    ('ra-u6-6-3', 0): (2, brentq(lambda s: float(mp.nsum(lambda k: k * mp.mpf(s) ** k, [1, mp.inf])) - 2, 0.1, 0.8)),
    ('ra-u6-6-4', 0): (0.01, min(range(1, 101), key=lambda m: abs(float(bernstein_exact(lambda s: s * s, m, Fr(1, 2)) - Fr(1, 4)) - 0.01))),
}


# ---------------------------------------------------------------------------
# Sort, match and pick lists that a computation can decide.
# ---------------------------------------------------------------------------
def spread(seq, a=10**5, b=2 * 10**5):
    vals = [seq(k) for k in range(a, b + 1, 7)]
    return max(vals) - min(vals)


def partial(term, upto=2 * 10**5):
    return np.cumsum([0.0] + [term(k) for k in range(1, upto + 1)])


HARM = partial(lambda k: 1 / k)
SQ = partial(lambda k: 1 / k**2)
ALT = partial(lambda k: (-1) ** k / k)
SEQ_CONV = {
    r'$\frac1n$': lambda k: 1 / k,
    r'$\frac{n}{n+1}$': lambda k: k / (k + 1),
    r'$(1+\frac1n)^n$': lambda k: (1 + 1 / k) ** k,
    r'$\frac{(-1)^n}n$': lambda k: (-1) ** k / k,
    r'$(-1)^n$': lambda k: (-1) ** k,
    r'$n$': lambda k: k,
    r'$\sin n$': lambda k: math.sin(k),
    r'$\sum_{k\le n}\frac1{k^2}$': lambda k: SQ[k],
    r'$\sum_{k\le n}\frac{(-1)^k}k$': lambda k: ALT[k],
    r'$0.9^n$': lambda k: 0.9**k,
    r'$\sum_{k\le n}\frac1k$': lambda k: HARM[k],
    r'$\sqrt n$': lambda k: math.sqrt(k),
}
SUP_SETS = {
    r'$\{1-\frac1n\}$': ('1 (not attained)', sp.limit(1 - 1 / N_, N_, oo), False),
    r'$(0,3)$': ('3', sup_(sp.Interval.open(0, 3)), False),
    r'$\{\sin x\}$': ('1 (attained)', sp.maximum(sp.sin(x), x, sp.Interval(0, 2 * sp.pi)), True),
    r'$\{x: x^2<5\}$': (r'$\sqrt5$', sup_(sp.solveset(x**2 < 5, x, sp.S.Reals)), False),
    r'$\{-\frac1n\}$': ('0', sp.limit(-1 / N_, N_, oo), False),
}
Q_SUPS = {
    r'$\{x\in\mathbb Q: x<3\}$': sp.Integer(3),
    r'$\{1-\frac1n: n\in\mathbb N\}$': sp.limit(1 - 1 / N_, N_, oo),
    r'$\{x\in\mathbb Q: x^2<4\}$': sup_(sp.solveset(x**2 < 4, x, sp.S.Reals)),
    r'$\{x\in\mathbb Q: x^2<2\}$': sup_(sp.solveset(x**2 < 2, x, sp.S.Reals)),
    r'$\{x\in\mathbb Q: x^3<5\}$': sup_(sp.solveset(x**3 < 5, x, sp.S.Reals)),
    r'$\{(1+\frac1n)^n: n\in\mathbb N\}$': sp.limit((1 + 1 / N_) ** N_, N_, oo),
}
SUBSEQ = {
    r'$(-1)^n$': lambda k: (-1) ** k,
    r'$\frac1n$': lambda k: 1 / k,
    r'$n\bmod3$': lambda k: k % 3,
    r'$\sin\frac{n\pi}2$': lambda k: math.sin(k * math.pi / 2),
}
LIMITS = {
    r'$\lim_{x\to0}\frac{\sin x}x$': (sp.sin(x) / x, 0),
    r'$\lim_{x\to0}\frac{1-\cos x}{x^2}$': ((1 - sp.cos(x)) / x**2, 0),
    r'$\lim_{x\to0}x\sin\frac1x$': (x * sp.sin(1 / x), 0),
    r'$\lim_{x\to2}\frac{x^2-4}{x-2}$': ((x**2 - 4) / (x - 2), 2),
}
NEAR0 = [s * v for v in [10.0**-k for k in range(4, 9)] + [1 / (2 * math.pi * k + math.pi / 2) for k in (10**3, 10**4, 10**5)] + [1 / (2 * math.pi * k + 3 * math.pi / 2) for k in (10**3, 10**4, 10**5)] for s in (1, -1)]
CONT0 = {
    r'$x\sin\frac1x$, with value 0': (lambda s: s * math.sin(1 / s), 0),
    r'$|x|$': (abs, 0),
    r'$e^x$': (math.exp, 1),
    r'$\sin\frac1x$, with value 0': (lambda s: math.sin(1 / s), 0),
    r'$\lfloor x\rfloor$': (math.floor, 0),
}
DIFF0 = {
    r'$x^2\sin\frac1x$, with value 0': (lambda s: s * s * math.sin(1 / s), 0),
    r'$x|x|$': (lambda s: s * abs(s), 0),
    r'$\sin x$': (math.sin, 0),
    r'$|x|$': (abs, 0),
    r'$x\sin\frac1x$, with value 0': (lambda s: s * math.sin(1 / s), 0),
    r'$\sqrt[3]x$': (lambda s: math.copysign(abs(s) ** (1 / 3), s), 0),
    r'$\lfloor x\rfloor$': (math.floor, 0),
}


def modulus(f, xs, d=1e-6):
    return max(abs(f(s + d) - f(s)) for s in xs)


GEO = lambda a, b: list(np.geomspace(a, b, 4000))
UNIF = {
    r'$x^2$ on $[0,5]$': (lambda s: s * s, list(np.linspace(0, 5, 4000))),
    r'$\sin x$ on $\mathbb R$': (math.sin, list(np.linspace(-100, 100, 40000))),
    r'$\sqrt x$ on $[0,\infty)$': (math.sqrt, [0.0] + GEO(1e-9, 1e6)),
    r'$\frac1x$ on $[1,\infty)$': (lambda s: 1 / s, GEO(1, 1e6)),
    r'$\frac1x$ on $(0,1)$': (lambda s: 1 / s, GEO(1e-5, 1 - 2e-6)),
    r'$x^2$ on $\mathbb R$': (lambda s: s * s, GEO(1, 1e6)),
    r'$\sin\frac1x$ on $(0,1)$': (lambda s: math.sin(1 / s), GEO(1e-5, 1 - 2e-6)),
}
MACLAURIN = {
    r'$e^x$': (sp.exp(x), sum(x**k / sp.factorial(k) for k in range(8))),
    r'$\sin x$': (sp.sin(x), x - x**3 / 6 + x**5 / 120 - x**7 / 5040),
    r'$\cos x$': (sp.cos(x), 1 - x**2 / 2 + x**4 / 24 - x**6 / 720),
    r'$\frac1{1-x}$': (1 / (1 - x), sum(x**k for k in range(8))),
    r'$\ln(1+x)$': (sp.log(1 + x), sum((-1) ** (k + 1) * x**k / k for k in range(1, 8))),
}
FTC = {
    r'$\frac{d}{dx}\int_0^x\cos t\,dt$': (sp.diff(sp.integrate(sp.cos(t), (t, 0, x)), x), sp.cos(x)),
    r'$\frac{d}{dx}\int_0^{x^2}\cos t\,dt$': (sp.diff(sp.integrate(sp.cos(t), (t, 0, x**2)), x), 2 * x * sp.cos(x**2)),
    r'$\int_0^1\cos t\,dt$': (sp.integrate(sp.cos(t), (t, 0, 1)), sp.sin(1)),
    r'$\int_1^e\frac{dt}t$': (sp.integrate(1 / t, (t, 1, sp.E)), sp.Integer(1)),
}


def pointwise_limit(expr, xv):
    return sp.limit(expr.subs(x, xv), N_, oo)


PW = {
    r'$x^n$': x**N_,
    r'$\frac xn$': x / N_,
    r'$x^{1/n}$': x ** (1 / N_),
    r'$(1+\frac xn)^n$': (1 + x / N_) ** N_,
}
UNIF_SEQ = {
    r'$x^n$ on $[0,0.9]$': lambda m: sup_sample(lambda s: s**m, 0, 0.9),
    r'$\frac{\sin(nx)}n$ on $\mathbb R$': lambda m: sup_sample(lambda s: np.sin(m * s) / m, 0, 2 * math.pi),
    r'$\sum\frac{\sin(kx)}{k^2}$ on $\mathbb R$': lambda m: float(mp.nsum(lambda k: 1 / k**2, [m + 1, mp.inf])),
    r'$x^n$ on $[0,1)$': lambda m: sup_sample(lambda s: s**m, 0, 1 - 1e-12, 2000001),
    r'$nxe^{-nx}$ on $[0,\infty)$': lambda m: sup_sample(lambda s: m * s * np.exp(-m * s), 0, 1, 2000001),
    r'$\frac x{x+n}$ on $[0,\infty)$': lambda m: float(sp.limit(x / (x + m), x, oo)),
}
RADII = {
    r'$\sum x^n$': ('1', root_test_radius(lambda m: sp.Integer(1))),
    r'$\sum\frac{x^n}{2^n}$': ('2', root_test_radius(lambda m: sp.Rational(1, 2) ** m)),
    r'$\sum\frac{x^n}{n!}$': ('∞', root_test_radius(lambda m: 1 / sp.factorial(m))),
    r'$\sum n!\,x^n$': ('0', root_test_radius(sp.factorial)),
    r'$\sum\frac{x^{2n}}{9^n}$': ('3', 1 / sp.limit((sp.Rational(1, 9) ** N_) ** (1 / (2 * N_)), N_, oo)),
}


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    # 1.1 sort: decide the computable obstructions.
    for text, binx in lists[('ra-u1-1-1', 1)]['items']:
        if text == r'$\mathbb C$':
            ok = binx == 1 and sp.I**2 == -1
        elif text == r'$\mathbb Z/5\mathbb Z$':
            ok = binx == 1 and sum([1] * 5) % 5 == 0
        elif text in (r'$\mathbb Z$', r'$\mathbb N$'):
            ok = binx == 2 and not any(2 * k == 1 for k in range(-100, 101))
        else:
            ok = binx == 0
        record('ra-u1-1-1', f'sort {text}', ok)
    for text, ok in lists[('ra-u1-1-2', 1)]['options']:
        s = Q_SUPS[text]
        record('ra-u1-1-2', f'pick {text}', ok == bool(s.is_rational), f'sup = {s}')
    for left, right in lists[('ra-u1-1-3', 1)]['pairs']:
        want, s, attained = SUP_SETS[left]
        record('ra-u1-1-3', f'match {left}', right == want, f'sup = {s}, attained {attained}')
    for text, binx in lists[('ra-u2-2-1', 1)]['items']:
        sp_ = spread(SEQ_CONV[text])
        record('ra-u2-2-1', f'sort {text}', (binx == 0) == (sp_ < 1e-3), f'tail spread {sp_:.3g}')
    for left, right in lists[('ra-u2-2-3', 1)]['pairs']:
        vals = tail_values(SUBSEQ[left], 10**6, 400, 4)
        got = '{' + ','.join(str(int(v)) if v == int(v) else f'{v}' for v in vals) + '}'
        want = right.replace('$', '').replace(r'\{', '{').replace(r'\}', '}')
        record('ra-u2-2-3', f'match {left}', got == want or (left == r'$\frac1n$' and want == '{0}' and max(vals) < 1e-5), f'tail values {vals}')
    for text, binx in lists[('ra-u2-2-4', 1)]['items']:
        sp_ = spread(SEQ_CONV[text])
        record('ra-u2-2-4', f'sort {text}', (binx == 0) == (sp_ < 1e-3), f'tail spread {sp_:.3g}')
    for left, right in lists[('ra-u3-3-1', 1)]['pairs']:
        e, c = LIMITS[left]
        L = sp.limit(e, x, c)
        record('ra-u3-3-1', f'match {left}', L == sp.Rational(right), f'limit {L}')
    for text, binx in lists[('ra-u3-3-2', 1)]['items']:
        if text not in CONT0:
            record('ra-u3-3-2', f'sort {text} (by definition)', binx == 1, 'rational 0: Dirichlet 1 vs 0 nearby; Thomae 1 vs 0 at irrationals')
            continue
        f, f0 = CONT0[text]
        osc = max(abs(f(s) - f0) for s in NEAR0)
        record('ra-u3-3-2', f'sort {text}', (binx == 0) == (osc < 1e-3), f'max |f(x) − f(0)| near 0 = {osc:.3g}')
    for text, binx in lists[('ra-u3-3-4', 1)]['items']:
        f, xs = UNIF[text]
        m = modulus(f, xs)
        record('ra-u3-3-4', f'sort {text}', (binx == 0) == (m < 0.01), f'change over δ = 10⁻⁶: {m:.3g}')
    for text, binx in lists[('ra-u4-4-1', 1)]['items']:
        f, f0 = DIFF0[text]
        qs = [(f(s) - f0) / s for s in NEAR0]
        sp_ = max(qs) - min(qs)
        record('ra-u4-4-1', f'sort {text}', (binx == 0) == (sp_ < 1e-3), f'spread of difference quotients {sp_:.3g}')
    for left, right in lists[('ra-u4-4-3', 1)]['pairs']:
        f, poly = MACLAURIN[left]
        ser = sp.series(f, x, 0, 8).removeO()
        record('ra-u4-4-3', f'match {left}', sp.expand(ser - poly) == 0, f'first terms {sp.series(f, x, 0, 4).removeO()}')
    for left, right in lists[('ra-u5-5-3', 1)]['pairs']:
        got, want = FTC[left]
        shown = {'$\\cos x$': sp.cos(x), '$2x\\cos(x^2)$': 2 * x * sp.cos(x**2), '$\\sin1$': sp.sin(1), '1': sp.Integer(1)}[right]
        record('ra-u5-5-3', f'match {left}', sp.simplify(got - shown) == 0 and sp.simplify(want - shown) == 0, str(got))
    for left, right in lists[('ra-u6-6-1', 1)]['pairs']:
        lims = [pointwise_limit(PW[left], v) for v in (0, sp.Rational(1, 2), 1)]
        want = {
            r'0 for $x<1$, 1 at $x=1$': [0, 0, 1],
            '0 everywhere': [0, 0, 0],
            r'1 for $x>0$, 0 at $x=0$': [0, 1, 1],
            r'$e^x$': [1, sp.exp(sp.Rational(1, 2)), sp.E],
        }[right]
        record('ra-u6-6-1', f'match {left}', all(sp.simplify(a - b) == 0 for a, b in zip(lims, want)), f'limits at 0, ½, 1: {lims}')
    for text, binx in lists[('ra-u6-6-2', 1)]['items']:
        s = UNIF_SEQ[text](1000)
        record('ra-u6-6-2', f'sort {text}', (binx == 0) == (s < 0.01), f'sup |fₙ − f| at n = 1000: {s:.3g}')
    for left, right in lists[('ra-u6-6-3', 1)]['pairs']:
        want, R = RADII[left]
        record('ra-u6-6-3', f'match {left}', right == want and str(R).replace('oo', '∞') == want, f'R = {R}')


def practical_checks(pr):
    g = quad(lambda s: math.exp(-s * s), 0, 1, epsabs=1e-14)[0]
    record('darboux-sums', 'Simpson integral matches SciPy quadrature', abs(pr['gauss'] - g) < 1e-12, f"{pr['gauss']:.12f} vs {g:.12f}")
    for row in pr['darboux']:
        m = row['n']
        xs = np.linspace(0, 1, m + 1)
        f = np.exp(-xs * xs)
        U, L = float(np.sum(f[:-1]) / m), float(np.sum(f[1:]) / m)
        ok = abs(row['U'] - U) < 1e-12 and abs(row['L'] - L) < 1e-12 and L < g < U and abs(row['gap'] - (1 - math.exp(-1)) / m) < 1e-12
        record('darboux-sums', f'n = {m} sums bracket the integral, gap (1 − 1/e)/n', ok, f'L {L:.6f}, U {U:.6f}')
    for row in pr['leibniz']:
        m = row['n']
        S = 4 * mp.nsum(lambda k: (-1) ** k / (2 * k + 1), [0, m - 1])
        ok = abs(row['sum'] - float(S)) < 1e-10 and abs(m * abs(math.pi - row['sum']) - 1) < 0.003
        record('leibniz-series', f'N = {m} partial sum and N · error ≈ 1', ok, f'{float(S):.10f}, N·err {m * abs(math.pi - row["sum"]):.5f}')
    for row in pr['bernstein']:
        m = row['n']
        e = float(bernstein_exact(lambda s: abs(s - Fr(1, 2)), m, Fr(1, 2)))
        q = float(bernstein_exact(lambda s: abs(s - Fr(1, 2)), m, Fr(1, 4)))
        ok = abs(row['error'] - e) < 1e-12 and abs(row['quarter'] - q) < 1e-12 and q - 0.25 < e
        record('bernstein-approx', f'n = {m} error at ½ exact, and largest there', ok, f'{e:.6f} (at ¼: {q - 0.25:.6f}); ×√n = {e * math.sqrt(m):.4f}')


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


def bench_checks(benches):
    # (bench id, round index) -> (independent target, the slider position that solves it)
    solve = SOLVE
    seen = set()
    for b in benches:
        for tn in b['tunes']:
            key = (b['id'], tn['round'])
            if key not in solve:
                record(b['id'], f"round {tn['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = solve[key]
            target, pos = float(target), float(pos)
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            # Score at the grid point nearest the true solution, with the game's own scoring rule.
            v, val = min(tn['grid'], key=lambda g: abs(g[0] - pos))
            e = abs(val - tn['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {tn['round']} solvable at {pos:.4g}", score >= 0.9, f"grid {v:.4g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in solve:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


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
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    list_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
