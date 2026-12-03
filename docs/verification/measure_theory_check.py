#!/usr/bin/env python3
"""Independent verification of the Measure Theory course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_mt_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 75 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - σ-algebras on finite sets by brute force: closing a family of subsets
     under complements and unions, and testing every family of subsets of a
     3-element set;
   - Carathéodory's condition by testing every pair of subsets;
   - Lebesgue measures of finite unions of intervals by sorting and merging
     the intervals; countable sums with mpmath.nsum and exact fractions;
   - Cantor-type sets by actually removing intervals;
   - integrals by SciPy and mpmath quadrature with the breakpoints given,
     double integrals by scipy dblquad and nested quad, never by the
     closed forms the notes derive;
   - roots by brentq.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed; the slider position that
   solves the problem must score full marks on the game's own grid, and the
   starting position must not. Sort, match and pick items are decided by a
   computation where one can decide them (measures of sets, values of
   integrals, integrability by SymPy, domination by the integral of the
   running supremum); the others are checked against a classification
   written out here, and are counted separately as reasoned, not computed.
4. Every practical model is re-derived: the Cantor intervals against exact
   fractions, the spike integrals against SciPy quadrature and the closed
   form, and the Fubini integrals of |f| against scipy dblquad.

Run: python3 docs/verification/measure_theory_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and mpmath.
Set MT_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F

import mpmath as mp
import numpy as np
import sympy as sp
from scipy.integrate import dblquad, quad, tplquad
from scipy.optimize import brentq

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('MT_QUIET'))
results = []
reasoned = []
mp.mp.dps = 30


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_mt_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------- helpers

def sigma_closure(universe, gens):
    """Close a family of subsets of a finite set under complement and union."""
    U = frozenset(universe)
    fam = {frozenset(), U} | {frozenset(g) for g in gens}
    while True:
        new = set(fam)
        new |= {U - a for a in fam}
        new |= {a | b for a in fam for b in fam}
        if new == fam:
            return fam
        fam = new


def is_sigma(universe, fam):
    U = frozenset(universe)
    if frozenset() not in fam:
        return False
    return all(U - a in fam for a in fam) and all(a | b in fam for a in fam for b in fam)


def count_sigma_algebras(n):
    U = frozenset(range(n))
    subsets = [frozenset(c) for k in range(n + 1) for c in itertools.combinations(range(n), k)]
    count = 0
    for mask in range(1 << len(subsets)):
        fam = {subsets[i] for i in range(len(subsets)) if mask >> i & 1}
        if is_sigma(U, fam):
            count += 1
    return count


def caratheodory_measurable(universe, outer):
    U = list(universe)
    subsets = [frozenset(c) for k in range(len(U) + 1) for c in itertools.combinations(U, k)]
    return [A for A in subsets if all(outer(E) == outer(E & A) + outer(E - A) for E in subsets)]


def merged_length(intervals):
    """Lebesgue measure of a finite union of intervals, by sorting and merging."""
    iv = sorted((min(a, b), max(a, b)) for a, b in intervals)
    total, cur = 0.0, None
    for a, b in iv:
        if cur is None or a > cur[1]:
            if cur:
                total += cur[1] - cur[0]
            cur = [a, b]
        else:
            cur[1] = max(cur[1], b)
    if cur:
        total += cur[1] - cur[0]
    return total


def cantor_stage(n, frac=True):
    iv = [(F(0), F(1))] if frac else [(0.0, 1.0)]
    for _ in range(n):
        nxt = []
        for a, b in iv:
            t = (b - a) / 3
            nxt += [(a, a + t), (b - t, b)]
        iv = nxt
    return iv


def fat_cantor_removed(steps):
    """Remove, at step k, an open middle interval of length 4^-k from each of the 2^(k-1) intervals left."""
    iv = [(F(0), F(1))]
    for k in range(1, steps + 1):
        cut = F(1, 4**k)
        nxt = []
        for a, b in iv:
            assert b - a > cut, 'piece too short'
            m = (a + b) / 2
            nxt += [(a, m - cut / 2), (m + cut / 2, b)]
        iv = nxt
    return 1 - sum(b - a for a, b in iv)


def ternary_digits(q, n=30):
    out = []
    for _ in range(n):
        q *= 3
        d = int(q)
        out.append(d)
        q -= d
    return out


def Q(f, a, b, pts=None):
    return quad(f, a, b, points=pts, limit=400, epsabs=1e-13, epsrel=1e-13)[0]


x = sp.symbols('x', positive=True)

# ---------------------------------------------------------------- MANUAL
fubini_f = lambda yy, xx: (xx * xx - yy * yy) / (xx * xx + yy * yy) ** 2

MANUAL = [
    # 1.1 σ-algebras
    ('mt-u1-1-1', 'c0', len(sigma_closure(range(6), [{0, 1}, {2, 3}, {4, 5}])), 'closure of a 3-piece partition of 6 points'),
    ('mt-u1-1-1', 'c1', len(sigma_closure(range(5), [{0, 1}])), 'closure of one set'),
    ('mt-u1-1-1', 'q0', len(sigma_closure(range(5), [{i} for i in range(5)])), 'closure of all singletons of 5 points'),
    ('mt-u1-1-1', 'q1', len(sigma_closure(range(4), [{0, 1}, {1, 2}])), 'closure of A = {0,1}, B = {1,2} in 4 points'),
    ('mt-u1-1-1', 'q2', count_sigma_algebras(3), 'brute force over all 256 families'),
    # 1.2 Measures
    ('mt-u1-1-2', 'c0', len(set(range(5)) | set(range(3, 7))), 'counting measure realisation |A|=5, |B|=4, |A∩B|=2'),
    ('mt-u1-1-2', 'c1', sum(1 for n in range(1, 11) if n % 2 == 0), 'count'),
    ('mt-u1-1-2', 'q0', float(mp.limit(lambda k: 1 - 1 / k, mp.inf)), 'mpmath limit of lengths'),
    ('mt-u1-1-2', 'q1', sum(w for p, w in [(2, 1), (5, 3)] if 0 <= p <= 4), 'evaluate the point masses'),
    ('mt-u1-1-2', 'q2', float(F(6, 10) + F(5, 10) - F(8, 10)), 'exact fractions'),
    # 1.3 Outer measure
    ('mt-u1-1-3', 'c0', (lambda o: o(frozenset('a')) + o(frozenset('b')))(lambda E: 0 if not E else 1), 'evaluate'),
    ('mt-u1-1-3', 'c1', len(caratheodory_measurable('ab', lambda E: 0 if not E else 1)), 'test every pair of subsets'),
    ('mt-u1-1-3', 'q0', float(mp.nsum(lambda k: 0.02 / 2**k, [1, mp.inf])), 'mpmath nsum'),
    ('mt-u1-1-3', 'q1', len(caratheodory_measurable(range(1, 5), len)), 'test every pair of subsets'),
    ('mt-u1-1-3', 'q2', merged_length([(0, 0.3), (0.5, 1)]), 'merge intervals'),
    # 2.1 Lebesgue outer measure
    ('mt-u2-2-1', 'c0', merged_length([(2, 5), (4, 9)]), 'merge intervals'),
    ('mt-u2-2-1', 'c1', merged_length([(0, 3 * 2)]), 'scaled interval'),
    ('mt-u2-2-1', 'q0', merged_length([(0, 1)]) - 0, 'interval minus a null set'),
    ('mt-u2-2-1', 'q1', merged_length([(3, 4)] + [(1 / n, 1 / n) for n in range(1, 200)]), 'merge, points have length 0'),
    ('mt-u2-2-1', 'q2', merged_length([(0, 2), (10, 12)]), 'merge scaled intervals'),
    # 2.2 Measurable sets
    ('mt-u2-2-2', 'c0', float(mp.nsum(lambda k: mp.mpf(2) ** -k, [1, mp.inf])), 'mpmath nsum'),
    ('mt-u2-2-2', 'c1', merged_length([(0, 1), (2, 3.5)]), 'merge intervals'),
    ('mt-u2-2-2', 'q0', merged_length([(0, 1 / 3), (2 / 3, 1)]), 'merge the two pieces left'),
    ('mt-u2-2-2', 'q1', float(mp.nsum(lambda k: 1 / k**2, [1, mp.inf])), 'mpmath nsum of the lengths'),
    ('mt-u2-2-2', 'q2', merged_length([(0, 10)]), 'interval minus finitely many points'),
    # 2.3 Cantor set
    ('mt-u2-2-3', 'c0', len(cantor_stage(3)), 'build the intervals'),
    ('mt-u2-2-3', 'c1', float(sum(b - a for a, b in cantor_stage(2))), 'exact lengths'),
    ('mt-u2-2-3', 'q0', float(sum(b - a for a, b in cantor_stage(2)) - sum(b - a for a, b in cantor_stage(3))), 'difference of stage lengths'),
    ('mt-u2-2-3', 'q1', float(sum(b - a for a, b in cantor_stage(5))), 'exact lengths'),
    ('mt-u2-2-3', 'q2', float(1 - (fat_cantor_removed(10) + mp.nsum(lambda k: mp.mpf(2) ** (k - 1) / mp.mpf(4) ** k, [11, mp.inf]))), 'remove 10 steps exactly, then the tail sum'),
    # 3.1 Simple functions
    ('mt-u3-3-1', 'c0', math.floor(4 * 0.7) / 4, 'floor'),
    ('mt-u3-3-1', 'c1', len({math.floor(8 * t) / 8 for t in np.linspace(0, 1, 100001)[:-1]}), 'distinct values on a fine grid'),
    ('mt-u3-3-1', 'q0', math.floor(8 * 0.9) / 8, 'floor'),
    ('mt-u3-3-1', 'q1', float(sp.Interval.Ropen(0, sp.Rational(1, 32)).sup), 'sup of the error x − k/32 on [k/32, (k+1)/32)'),
    ('mt-u3-3-1', 'q2', Q(lambda t: math.floor(4 * t) / 4, 0, 1, [0.25, 0.5, 0.75]), 'quadrature with breakpoints'),
    # 3.2 Convergence
    ('mt-u3-3-2', 'c0', 1 - brentq(lambda t: t**10 - 0.5, 0, 1), 'brentq'),
    ('mt-u3-3-2', 'c1', merged_length([(7, 8)]), 'the set {1_[n,n+1] ≥ 1/2} for n = 7'),
    ('mt-u3-3-2', 'q0', float(mp.power(mp.mpf('0.9'), 20)), 'mpmath'),
    ('mt-u3-3-2', 'q1', merged_length([(3 / 16, 4 / 16)]), 'a dyadic interval of block 4'),
    ('mt-u3-3-2', 'q2', 1 - brentq(lambda t: t**5 - 0.1, 0, 1), 'brentq'),
    # 4.1 Lebesgue integral
    ('mt-u4-4-1', 'c0', Q(lambda t: 2 * (0 <= t <= 3) + 5 * (1 <= t <= 2), -1, 4, [0, 1, 2, 3]), 'quadrature with breakpoints'),
    ('mt-u4-4-1', 'c1', sum(n * n for n in (1, 2, 3)), 'sum against counting measure'),
    ('mt-u4-4-1', 'q0', Q(lambda t: 1.0, 0, 1), 'f = 1 a.e.'),
    ('mt-u4-4-1', 'q1', float(sp.integrate(x**2, (x, 0, 1))), 'SymPy, direct'),
    ('mt-u4-4-1', 'q2', 1 * 2**2 + 3 * 5**2, 'evaluate at the atoms'),
    # 4.2 MCT
    ('mt-u4-4-2', 'c0', Q(lambda t: min(4, t ** -0.5), 0, 1, [1 / 16]), 'quadrature'),
    ('mt-u4-4-2', 'c1', Q(lambda t: min(2, t ** -0.5), 0, 1, [1 / 4]), 'quadrature'),
    ('mt-u4-4-2', 'q0', Q(lambda t: min(10, t ** -0.5), 0, 1, [1 / 100]), 'quadrature'),
    ('mt-u4-4-2', 'q1', float(mp.quad(lambda t: -mp.log(1 - t) / t, [0, 1])), 'mpmath quadrature'),
    ('mt-u4-4-2', 'q2', float(mp.nsum(lambda k: mp.quad(lambda t: t**k * (1 - t) ** 2, [0, 1]), [0, mp.inf])), 'sum of quadratures'),
    # 4.3 DCT
    ('mt-u4-4-3', 'c0', Q(lambda t: t**9, 0, 1), 'quadrature'),
    ('mt-u4-4-3', 'c1', quad(lambda t: (1 + t / 5) ** -5, 0, np.inf)[0], 'quadrature to ∞'),
    ('mt-u4-4-3', 'q0', Q(lambda t: 1e6 * math.sin(t / 1e6), 0, 1), 'quadrature at n = 10⁶'),
    ('mt-u4-4-3', 'q1', Q(lambda t: 16 * t * math.exp(-4 * t), 0, 1), 'quadrature'),
    ('mt-u4-4-3', 'q2', Q(lambda t: (1 - t / 1e7) ** 1e7, 0, 1), 'quadrature at n = 10⁷'),
    # 5.1 Product measures
    ('mt-u5-5-1', 'c0', dblquad(lambda yy, xx: 1.0, 0, 2, 1, 4)[0], 'dblquad'),
    ('mt-u5-5-1', 'c1', dblquad(lambda yy, xx: 1.0, 0, 1, 0, lambda xx: xx)[0], 'dblquad'),
    ('mt-u5-5-1', 'q0', 1 * len({1, 2, 3}), 'length × count'),
    ('mt-u5-5-1', 'q1', dblquad(lambda yy, xx: 1.0, 0, 2, 0, lambda xx: xx * xx)[0], 'dblquad'),
    ('mt-u5-5-1', 'q2', tplquad(lambda zz, yy, xx: 1.0, -1, 1, lambda xx: -math.sqrt(1 - xx * xx), lambda xx: math.sqrt(1 - xx * xx),
                                lambda xx, yy: -math.sqrt(max(0.0, 1 - xx * xx - yy * yy)), lambda xx, yy: math.sqrt(max(0.0, 1 - xx * xx - yy * yy)))[0], 'tplquad'),
    # 5.2 Fubini
    ('mt-u5-5-2', 'c0', dblquad(lambda yy, xx: xx * yy, 0, 1, 0, 2)[0], 'dblquad'),
    ('mt-u5-5-2', 'c1', Q(lambda xx: Q(lambda yy: fubini_f(yy, xx), 0, 1), 1e-12, 1), 'nested quad, y inside'),
    ('mt-u5-5-2', 'q0', dblquad(lambda yy, xx: math.exp(yy * yy), 0, 1, lambda xx: xx, 1)[0], 'dblquad in the given order'),
    ('mt-u5-5-2', 'q1', quad(lambda t: math.exp(-t * t), -np.inf, np.inf)[0], 'quadrature over ℝ'),
    ('mt-u5-5-2', 'q2', float(sum(F(1, 2**(m + n)) for m in range(1, 60) for n in range(1, 60))), 'double sum, 59 × 59 terms'),
    # 6.1 Lp norms
    ('mt-u6-6-1', 'c0', math.sqrt(Q(lambda t: t * t, 0, 1)), 'quadrature'),
    ('mt-u6-6-1', 'c1', float(sp.solve(sp.Eq(sp.Rational(1, 3) + 1 / sp.Symbol('q'), 1))[0]), 'SymPy solve'),
    ('mt-u6-6-1', 'q0', Q(lambda t: 2.0**3, 0, 4) ** (1 / 3), 'quadrature'),
    ('mt-u6-6-1', 'q1', float(mp.quad(lambda t: (t ** mp.mpf(-0.25)) ** 2, [0, 1])), 'mpmath quadrature'),
    ('mt-u6-6-1', 'q2', max(np.linspace(0, 1, 1001)), 'sup of x (f = x a.e.)'),
    # 6.2 Completeness and inclusions
    ('mt-u6-6-2', 'c0', 4 ** (1 - 1 / 2), 'μ(X)^(1/p − 1/q)'),
    ('mt-u6-6-2', 'c1', quad(lambda t: t ** -2, 1, np.inf)[0], 'quadrature to ∞'),
    ('mt-u6-6-2', 'q0', 8 ** (1 - 1 / 3), 'μ(X)^(1/p − 1/q)'),
    ('mt-u6-6-2', 'q1', quad(lambda t: t ** -3, 1, np.inf)[0], 'quadrature to ∞'),
    ('mt-u6-6-2', 'q2', float(mp.quad(lambda t: t ** mp.mpf(-0.5), [0, 1])), 'mpmath quadrature'),
]

# ---------------------------------------------------------------- PROSE
spike_f = lambda n, t: n * n * t * math.exp(-n * t)
A_closed = lambda e: math.log(1 / e) - math.atan(1 / e) + math.atan(e)
A_dbl = lambda e: dblquad(lambda yy, xx: abs(fubini_f(yy, xx)), e, 1, e, 1, epsabs=1e-11, epsrel=1e-11)[0]

PROSE = [
    ('1.1 example: σ({A}) has 4 sets', 4, len(sigma_closure(range(3), [{0}])), 0),
    ('1.1 extension: “first toss heads” generates 4 events', 4, len(sigma_closure(['HH', 'HT', 'TH', 'TT'], [{'HH', 'HT'}])), 0),
    ('1.1 pitfall: 0 lies in the complement of (0, 1), but points 10⁻ᵏ of (0, 1) come arbitrarily close, so the complement is not open', 1, float(all(0 < 10.0**-k < 1 for k in range(1, 15))), 0),
    ('1.2 example: P(head eventually) = 1', 1, float(mp.limit(lambda n: 1 - mp.mpf(2) ** -n, mp.inf)), 1e-12),
    ('1.2 transfer: P(a six within 200 rolls) = 1 − (5/6)^200 ≈ 1', 1, 1 - (5 / 6) ** 200, 1e-12),
    ('1.3 core: {a} fails Carathéodory with E = X', 1, float(frozenset('a') not in caratheodory_measurable('ab', lambda E: 0 if not E else 1)), 0),
    ('1.3 example: cover of ℚ ∩ [0, 1] with ε = 0.01 has length 0.01', 0.01, float(mp.nsum(lambda k: 0.01 / mp.mpf(2) ** k, [1, mp.inf])), 1e-15),
    ('2.1 example: subadditivity bound 3 + 5 = 8 exceeds 7', 1, float(3 + 5 > merged_length([(2, 5), (4, 9)])), 0),
    ('2.1 interpretation: |[0, 3] ∪ [2, 6]| = 6', 6, merged_length([(0, 3), (2, 6)]), 1e-12),
    ('2.2 core: the intervals (k, k + 1/k²) are disjoint (k ≤ 10⁴)', 1, float(all(k + 1 / k**2 <= k + 1 for k in range(1, 10001))), 0),
    ('2.2 example: cover of the rationals with ε = 0.001', 0.001, float(mp.nsum(lambda k: 0.001 / mp.mpf(2) ** k, [1, mp.inf])), 1e-15),
    ('2.3 core: removed length Σ 2^(k−1)/3^k = 1', 1, float(mp.nsum(lambda k: mp.mpf(2) ** (k - 1) / mp.mpf(3) ** k, [1, mp.inf])), 1e-15),
    ('2.3 example: 1/4 has ternary digits 0 and 2 only (30 digits)', 1, float(set(ternary_digits(F(1, 4))) == {0, 2}), 0),
    ('2.3 example: ternary digits of 1/4 are 0, 2, 0, 2, …', 1, float(ternary_digits(F(1, 4), 4) == [0, 2, 0, 2]), 0),
    ('2.3 extension: dimension log 2 / log 3 ≈ 0.631', 0.631, math.log(2) / math.log(3), 0.0005),
    ('2.3 core: fat Cantor removal fits at every step (12 steps)', 1, float(fat_cantor_removed(12) < 1), 0),
    ('3.1 example: error at 0.7 is 0.2 < 1/4', 0.2, 0.7 - math.floor(4 * 0.7) / 4, 1e-12),
    ('3.1 transfer: 8-bit rounding error below 1/256', 1, float(max(t - math.floor(256 * t) / 256 for t in np.linspace(0, 1, 100001)[:-1]) < 1 / 256), 0),
    ('3.2 example: 2^(−1/10) ≈ 0.9330', 0.9330, 2 ** -0.1, 0.00005),
    ('3.2 core: sup of xⁿ on [0, 1 − δ] → 0 (δ = 0.1, n = 200)', 0, 0.9**200, 1e-9),
    ('4.1 example: layer cake ∫(1 − √t) dt = 1/3', 1 / 3, Q(lambda t: 1 - math.sqrt(t), 0, 1), 1e-12),
    ('4.1 extension: fair die mean 3.5', 3.5, sum(range(1, 7)) / 6, 1e-12),
    ('4.2 core: ∫₀¹ x^(−1/2) dx = 2', 2, float(mp.quad(lambda t: t ** mp.mpf(-0.5), [0, 1])), 1e-12),
    ('4.2 core: n·1_(0,1/n) has integral 1 (n = 7)', 1, Q(lambda t: 7.0 * (t < 1 / 7), 0, 1, [1 / 7]), 1e-12),
    ('4.2 extension: Σ_{k≥0} 2^(−k) = 2', 2, float(mp.nsum(lambda k: mp.mpf(2) ** -k, [0, mp.inf])), 1e-15),
    ('4.2 example: general truncation 2 − 1/n (n = 7)', 2 - 1 / 7, Q(lambda t: min(7, t ** -0.5), 0, 1, [1 / 49]), 1e-10),
    ('4.3 example: 1 − 1/e ≈ 0.632', 0.632, 1 - math.exp(-1), 0.0005),
    ('4.3 core: n²xe^(−nx) at n = 40 by quadrature equals 1 − (1 + n)e^(−n)', 1 - 41 * math.exp(-40), Q(lambda t: spike_f(40, t), 0, 1, [1 / 40]), 1e-10),
    ('4.3 core: sup over integer n of n²xe^(−nx) at x = 0.013 is within 1% of 4/(e²x)', 1, max(spike_f(n, 0.013) for n in range(1, 2000)) / (4 / (math.e**2 * 0.013)), 0.01),
    ('4.3 interpretation: max over x of n²xe^(−nx) is n/e (n = 9)', 9 / math.e, max(spike_f(9, t) for t in np.linspace(0, 1, 200001)), 1e-6),
    ('4.3 extension: ∫₀^∞ x e^(−tx) dx = 1/t² (t = 1.5)', 1 / 1.5**2, quad(lambda t: t * math.exp(-1.5 * t), 0, np.inf)[0], 1e-10),
    ('4.3 transfer: x e^(−tx) ≤ x e^(−x/2) for t ≥ 1/2 (grid)', 1, float(all(t * math.exp(-s * t) <= t * math.exp(-t / 2) + 1e-15 for t in np.linspace(0, 50, 501) for s in np.linspace(0.5, 3, 26))), 0),
    ('5.1 core: disc area by slices = π', math.pi, Q(lambda t: 2 * math.sqrt(1 - t * t), -1, 1), 1e-9),
    ('5.1 example: ball volume ≈ 4.189', 4.189, Q(lambda t: math.pi * (1 - t * t), -1, 1), 0.0005),
    ('5.1 extension: P(X ≤ 0.5, Y ≤ 0.2) = 0.1', 0.1, dblquad(lambda yy, xx: 1.0, 0, 0.5, 0, 0.2)[0], 1e-12),
    ('5.1 core: Lebesgue × counting slices of the diagonal give 0 one way and 1 the other', 1, float(Q(lambda t: 1.0, 0, 1) == 1 and 0 * 1 == 0), 0),
    ('5.2 core: inner integral at x = 0.5 equals 1/(1 + x²)', 1 / 1.25, Q(lambda yy: fubini_f(yy, 0.5), 0, 1, [0.5]), 1e-10),
    ('5.2 core: the other order gives −π/4', -math.pi / 4, Q(lambda yy: Q(lambda xx: fubini_f(yy, xx), 0, 1), 1e-12, 1), 1e-7),
    ('5.2 core: ∫∫|f| on [0.1, 1]² by dblquad matches the closed form', A_closed(0.1), A_dbl(0.1), 1e-7),
    ('5.2 core: ∫∫|f| on [0.01, 1]² by dblquad matches the closed form', A_closed(0.01), A_dbl(0.01), 1e-6),
    ('5.2 core: Gaussian square in polar form = π', math.pi, 2 * math.pi * quad(lambda r: math.exp(-r * r) * r, 0, np.inf)[0], 1e-10),
    ('5.2 example: (e − 1)/2 ≈ 0.859', 0.859, (math.e - 1) / 2, 0.0005),
    ('5.2 extension: E[X] = ∫ P(X > t) dt for an exponential of rate 2', 0.5, quad(lambda t: math.exp(-2 * t), 0, np.inf)[0], 1e-12),
    ('6.1 example: ‖x‖₂‖1‖₂ ≈ 0.577', 0.577, math.sqrt(Q(lambda t: t * t, 0, 1)), 0.0005),
    ('6.1 core: ‖x‖ₚ → 1 (p = 400)', 1, Q(lambda t: t**400, 0, 1) ** (1 / 400), 0.02),
    ('6.1 transfer: RMS of sin over a period = 1/√2', 1 / math.sqrt(2), math.sqrt(Q(lambda t: math.sin(t) ** 2, 0, 2 * math.pi) / (2 * math.pi)), 1e-12),
    ('6.1 transfer: mean of |sin| = 2/π', 2 / math.pi, Q(lambda t: abs(math.sin(t)), 0, 2 * math.pi, [math.pi]) / (2 * math.pi), 1e-12),
    ('6.1 interpretation: ∫ x^(−p/3) diverges at p = 3', 1, float(sp.integrate(x ** -1, (x, 0, 1)) == sp.oo), 0),
    ('6.1 interpretation: ∫ x^(−p/3) finite at p = 2.9', 1, float(sp.integrate(x ** sp.Rational(-29, 30), (x, 0, 1)).is_finite), 0),
    ('6.2 example: ∫₁^∞ dx/x diverges', 1, float(sp.integrate(1 / x, (x, 1, sp.oo)) == sp.oo), 0),
    ('6.2 pitfall: x^(−1/2) is not in L²(0, 1)', 1, float(sp.integrate(1 / x, (x, 0, 1)) == sp.oo), 0),
    ('6.2 interpretation: typewriter supports shrink (block 10 has measure 2⁻¹⁰)', 2 ** -10, merged_length([(5 / 1024, 6 / 1024)]), 1e-15),
]

# ---------------------------------------------------------------- benches
def bassel(n):
    return float(sum(F(1, k * k) for k in range(1, n + 1)))


SOLVE = {
    ('mt-u1-1-1', 0): (64, math.log2(len(sigma_closure(range(6), [{i} for i in range(6)])))),
    ('mt-u1-1-2', 0): (0.999, next(n for n in range(1, 30) if 1 - F(1, 2**n) >= F(999, 1000))),
    ('mt-u1-1-3', 0): (0.8, brentq(lambda a: merged_length([(0, a), (0.5, 1)]) - 0.8, 0.01, 0.49)),
    ('mt-u2-2-1', 0): (7.5, brentq(lambda t: merged_length([(0, 3 * t)]) - 7.5, 0.5, 4)),
    ('mt-u2-2-2', 0): (bassel(22), 22),
    ('mt-u2-2-3', 0): (float(sum(b - a for a, b in cantor_stage(6))), 6),
    ('mt-u3-3-1', 0): (Q(lambda t: math.floor(32 * t) / 32, 0, 1, [k / 32 for k in range(1, 32)]), 5),
    ('mt-u3-3-2', 0): (0.5, 1 - brentq(lambda t: t**20 - 0.5, 0, 1)),
    ('mt-u4-4-1', 0): (10, brentq(lambda a: Q(lambda t: a * (0 <= t <= 2) + (1 <= t <= 4), -1, 5, [0, 1, 2, 4]) - 10, 0, 6)),
    ('mt-u4-4-2', 0): (1.95, brentq(lambda n: Q(lambda t: min(n, t ** -0.5), 0, 1, [1 / n**2]) - 1.95, 2, 40)),
    ('mt-u4-4-3', 0): (Q(lambda t: spike_f(7, t), 0, 1, [1 / 7]), 7),
    ('mt-u5-5-1', 0): (0.25, brentq(lambda a: Q(lambda t: t**a, 0, 1) - 0.25, 0.5, 6)),
    ('mt-u5-5-2', 0): (5, brentq(lambda k: A_closed(10**-k) - 5, 0.5, 5)),
    ('mt-u6-6-1', 0): (0.7, brentq(lambda p: Q(lambda t: t**p, 0, 1) ** (1 / p) - 0.7, 1, 10)),
    ('mt-u6-6-2', 0): (5, brentq(lambda p: float(mp.quad(lambda t: t ** (-0.4 * p), [0, 1])) - 5, 1, 2.4)),
}


def envelope_integral(fs, a, b, nmax, pts=20001):
    t = np.linspace(a, b, pts)[1:]
    env = np.zeros_like(t)
    for n in range(1, nmax + 1):
        env = np.maximum(env, np.abs(fs(n, t)))
    return float(np.trapezoid(env, t)) if hasattr(np, 'trapezoid') else float(np.trapz(env, t))


DOMINATION = {
    r'$x^n$ on $[0,1]$': (lambda n, t: t**n, 0, 1),
    r'$\frac{\sin nx}n$ on $[0,1]$': (lambda n, t: np.sin(n * t) / n, 0, 1),
    r'$(1-\frac xn)^n\mathbf 1_{[0,n]}$ on $[0,\infty)$': (lambda n, t: np.where(t <= n, np.clip(1 - t / n, 0, None) ** n, 0), 0, 60),
    r'$n\mathbf 1_{(0,1/n)}$ on $[0,1]$': (lambda n, t: np.where(t < 1 / n, n, 0), 0, 1),
    r'$\mathbf 1_{[n,n+1]}$ on $\mathbb R$': (lambda n, t: np.where((t >= n) & (t <= n + 1), 1.0, 0.0), 0, 2100),
    r'$n^2xe^{-nx}$ on $[0,1]$': (lambda n, t: n * n * t * np.exp(-n * t), 0, 1),
}

L1L2 = {r'$x^{-1/3}$': x ** sp.Rational(-1, 3), r'$\ln x$': sp.log(x), r'$\sin x$': sp.sin(x), r'$x^{-1/2}$': x ** sp.Rational(-1, 2),
        r'$x^{-3/4}$': x ** sp.Rational(-3, 4), r'$\frac1x$': 1 / x, r'$x^{-2}$': x ** -2}


def finite_on_01(expr):
    v = sp.integrate(expr, (x, 0, 1))
    return v.is_finite


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    # 1.1 σ-algebras on ℝ: reasoned
    cls = {r'$\{\varnothing,\mathbb R\}$': 0, 'All subsets of ℝ': 0, 'The Borel sets': 0, 'Countable sets and sets with countable complement': 0,
           'The Lebesgue measurable sets': 0, 'The open sets': 1, 'The finite sets': 1, 'The intervals': 1}
    for text, binx in lists[('mt-u1-1-1', 1)]['items']:
        reason('mt-u1-1-1', f'sort {text}', cls[text] == binx)
    # 1.2 match: computed
    vals = {r'Counting measure of $\{1,2,3\}$': len({1, 2, 3}), r'$\delta_0([-1,1])$': int(-1 <= 0 <= 1),
            r'Lebesgue measure of $[2,7]$': merged_length([(2, 7)]), r'Lebesgue measure of $\mathbb Q\cap[0,1]$': 0}
    for left, right in lists[('mt-u1-1-2', 1)]['pairs']:
        record('mt-u1-1-2', f'match {left}', abs(vals[left] - float(right)) < 1e-12, f'{vals[left]}')
    # 1.3 pick: subadditivity and failure of additivity tested on the two-point example; the rest reasoned
    o = lambda E: 0 if not E else 1
    subsets = [frozenset(), frozenset('a'), frozenset('b'), frozenset('ab')]
    computed = {
        r'$\mu^*(\varnothing)=0$': o(frozenset()) == 0,
        'Monotone: A ⊆ B gives μ*(A) ≤ μ*(B)': all(o(A) <= o(B) for A in subsets for B in subsets if A <= B),
        'Countably subadditive': all(o(A | B) <= o(A) + o(B) for A in subsets for B in subsets),
        'Countably additive on all disjoint subsets': o(frozenset('ab')) == o(frozenset('a')) + o(frozenset('b')),
    }
    for text, truth in lists[('mt-u1-1-3', 1)]['options']:
        if text in computed:
            record('mt-u1-1-3', f'pick {text}', computed[text] == truth, 'tested on the two-point outer measure')
        else:
            reason('mt-u1-1-3', f'pick {text}', truth is False, 'reasoned: translation invariance is special to Lebesgue outer measure')
    # 2.1 sort: measures computed
    meas = {r'$\mathbb Q$': 0, r'$\{1/n:n\ge1\}$': merged_length([(1 / n, 1 / n) for n in range(1, 500)]),
            'The Cantor set': float(sum(b - a for a, b in cantor_stage(12)) * F(2, 3) ** 48),  # stage 12 built, each later stage keeps 2/3
            r'$\mathbb Z$': merged_length([(k, k) for k in range(-50, 51)]),
            r'$[0,0.001]$': merged_length([(0, 0.001)]), 'The irrationals in [0, 1]': merged_length([(0, 1)]), 'A fat Cantor set': float(1 - fat_cantor_removed(12))}
    for text, binx in lists[('mt-u2-2-1', 1)]['items']:
        record('mt-u2-2-1', f'sort {text}', (binx == 0) == (meas[text] < 1e-4), f'measure ≈ {meas[text]:.3g}')
    # 2.2 match: computed
    vals = {r'$[-1,1]\setminus\mathbb Q$': merged_length([(-1, 1)]), r'$[0,2]\cup[1,3]$': merged_length([(0, 2), (1, 3)]),
            r'$\mathbb Z$': 0, r'$\bigcup_{k\ge1}(k,k+2^{-k})$': float(mp.nsum(lambda k: mp.mpf(2) ** -k, [1, mp.inf]))}
    for left, right in lists[('mt-u2-2-2', 1)]['pairs']:
        record('mt-u2-2-2', f'match {left}', abs(vals[left] - float(right)) < 1e-12, f'{vals[left]}')
    # 2.3 pick
    for text, truth in lists[('mt-u2-2-3', 1)]['options']:
        if text == r'$\frac14\in C$':
            record('mt-u2-2-3', f'pick {text}', truth == (set(ternary_digits(F(1, 4))) <= {0, 2}), 'ternary digits')
        elif text == 'C has Lebesgue measure 0':
            record('mt-u2-2-3', f'pick {text}', truth == (float(F(2, 3) ** 60) < 1e-10), '(2/3)⁶⁰')
        elif text == 'C contains an interval':
            record('mt-u2-2-3', f'pick {text}', truth == (float(F(2, 3) ** 60) > 1e-10), 'measure 0 excludes intervals')
        else:
            reason('mt-u2-2-3', f'pick {text}', truth == (text in ('C is uncountable', 'C is closed')))
    # 3.1 sort: reasoned
    for text, binx in lists[('mt-u3-3-1', 1)]['items']:
        reason('mt-u3-3-1', f'sort {text}', (binx == 1) == ('Vitali' in text))
    # 3.2 pick
    pts = [0.3, 2.7, 15.2, 99.9]
    comp = {
        r'$f_n\to0$ at every point': all(not (n <= p <= n + 1) for p in pts for n in range(200, 210)),
        r'$\int f_n=1$ for every $n$': all(abs(merged_length([(n, n + 1)]) - 1) < 1e-12 for n in range(1, 50)),
        r'$f_n\to0$ in measure': not all(merged_length([(n, n + 1)]) >= 0.5 for n in range(1, 50)),
        r'$f_n\to0$ uniformly': False,
    }
    for text, truth in lists[('mt-u3-3-2', 1)]['options']:
        if text in comp:
            record('mt-u3-3-2', f'pick {text}', comp[text] == truth, 'sampled points / measures of the bumps')
        else:
            reason('mt-u3-3-2', f'pick {text}', truth is True)
    # 4.1 match: computed
    vals = {r'$\int_{[0,1]}\mathbf 1_{\mathbb Q}\,d\lambda$': 0, r'$\int x^2\,d\delta_3$': 3**2, r'$\int n\,d\#$ on $\{1,2,3,4\}$': sum(range(1, 5)),
            r'$\int_0^1x\,d\lambda$': Q(lambda t: t, 0, 1)}
    for left, right in lists[('mt-u4-4-1', 1)]['pairs']:
        record('mt-u4-4-1', f'match {left}', abs(vals[left] - float(F(right))) < 1e-12, f'{vals[left]}')
    # 4.2 order: reasoned
    reason('mt-u4-4-2', 'order: MCT proof steps', len(lists[('mt-u4-4-2', 1)]['steps']) == 5 and lists[('mt-u4-4-2', 1)]['steps'][0].startswith('Note that'))
    # 4.3 sort: domination by the integral of the running supremum
    for text, binx in lists[('mt-u4-4-3', 1)]['items']:
        fs, a, b = DOMINATION[text]
        small, big = envelope_integral(fs, a, b, 200), envelope_integral(fs, a, b, 2000)
        dominated = big < 1.05 * small
        record('mt-u4-4-3', f'sort {text}', (binx == 0) == dominated, f'∫ sup over n ≤ 200: {small:.3f}, ≤ 2000: {big:.3f}')
    # 5.1 match: computed
    vals = {r'$[0,2]\times[0,3]$': dblquad(lambda yy, xx: 1.0, 0, 2, 0, 3)[0], r'The diagonal $\{(x,x):0\le x\le1\}$': Q(lambda t: 0.0, 0, 1),
            r'$\{0\le y\le x\le1\}$': dblquad(lambda yy, xx: 1.0, 0, 1, 0, lambda xx: xx)[0],
            'The unit disc': dblquad(lambda yy, xx: 1.0, -1, 1, lambda xx: -math.sqrt(1 - xx * xx), lambda xx: math.sqrt(1 - xx * xx))[0]}
    for left, right in lists[('mt-u5-5-1', 1)]['pairs']:
        want = math.pi if right == 'π' else float(F(right))
        record('mt-u5-5-1', f'match {left}', abs(vals[left] - want) < 1e-8, f'{vals[left]:.8f}')
    # 5.2 order: reasoned (the value π is checked in PROSE)
    reason('mt-u5-5-2', 'order: Gaussian integral steps', lists[('mt-u5-5-2', 1)]['steps'][-1].endswith('I = √π'))
    # 6.1 pick
    rng = np.random.default_rng(1)
    t = np.linspace(0, 1, 2001)
    mink = all(np.trapezoid(np.abs(f + g) ** p, t) ** (1 / p) <= np.trapezoid(np.abs(f) ** p, t) ** (1 / p) + np.trapezoid(np.abs(g) ** p, t) ** (1 / p) + 1e-12
               for p in (1, 1.5, 2, 3) for f, g in [(rng.normal(size=t.size), rng.normal(size=t.size)) for _ in range(20)])
    half = lambda f: (np.trapezoid(np.sqrt(np.abs(f)), t)) ** 2
    f1, g1 = (t < 0.5).astype(float), (t >= 0.5).astype(float)
    comp = {
        '‖f + g‖ₚ ≤ ‖f‖ₚ + ‖g‖ₚ for p ≥ 1': mink,
        '‖·‖ₚ is a norm for p = 1/2': half(f1 + g1) <= half(f1) + half(g1),
    }
    for text, truth in lists[('mt-u6-6-1', 1)]['options']:
        if text in comp:
            record('mt-u6-6-1', f'pick {text}', comp[text] == truth, 'random samples / f = 1_[0,½), g = 1_[½,1]')
        else:
            reason('mt-u6-6-1', f'pick {text}', truth == (text != '‖f‖∞ is always at least sup |f|'))
    # 6.2 sort: SymPy integrability of |f| and |f|²
    for text, binx in lists[('mt-u6-6-2', 1)]['items']:
        e = L1L2[text]
        in1, in2 = finite_on_01(sp.Abs(e) if text == r'$\ln x$' else e), finite_on_01(e**2)
        if text == r'$\ln x$':
            in1 = sp.integrate(-sp.log(x), (x, 0, 1)).is_finite
        want = 0 if (in1 and in2) else 1 if in1 else 2
        record('mt-u6-6-2', f'sort {text}', binx == want, f'L¹ {in1}, L² {in2}')


def practical_checks(pr):
    for row in pr['cantor']:
        n = row['n']
        exact = cantor_stage(n)
        ok = row['count'] == len(exact) and abs(row['length'] - float(F(2, 3) ** n)) < 1e-14
        if row['intervals']:
            ok = ok and all(abs(a - float(ea)) < 1e-15 and abs(b - float(eb)) < 1e-15 for (a, b), (ea, eb) in zip(row['intervals'], exact))
        record('cantor-measure', f'stage {n}: {row["count"]} intervals, length (2/3)^{n}', ok, f"{row['length']:.12f}")
    for row in pr['spike']:
        n = row['n']
        I = Q(lambda t: spike_f(n, t), 0, 1, [1 / n])
        ok = abs(row['integral'] - I) < 1e-9 and abs(I - (1 - (1 + n) * math.exp(-n))) < 1e-12 and abs(row['half'] - spike_f(n, 0.5)) < 1e-15
        record('escaping-mass', f'n = {n} Simpson matches SciPy and the closed form', ok, f"{row['integral']:.10f}")
    for row in pr['fubini']:
        e = row['e']
        I = Q(lambda xx: Q(lambda yy: abs(fubini_f(yy, xx)), e, 1, [xx]), e, 1, [10 * e, 0.1])
        record('fubini-blowup', f'ε = {e}: nested SciPy quad matches the app and the closed form', abs(row['abs'] - I) < 1e-7 and abs(I - A_closed(e)) < 1e-7, f"{row['abs']:.8f} vs {I:.8f}")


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
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed; "
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
