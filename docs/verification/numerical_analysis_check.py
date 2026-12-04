#!/usr/bin/env python3
"""Independent verification of the Numerical Analysis course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_na_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 140 in all) is recomputed below in MANUAL, wherever possible by
   running the algorithm rather than its closed form:
   - floating point with NumPy's finfo and spacing, exact fractions and
     enumeration of the toy number system;
   - errors and condition numbers with mpmath and SymPy derivatives;
   - bisection, fixed-point, Newton and secant iterations run step by step,
     and orders of convergence measured from 400-digit mpmath runs;
   - interpolation with NumPy polyfit, SciPy's Lagrange, barycentric and
     natural CubicSpline routines, and divided-difference tables;
   - quadrature with SciPy's trapezoid and simpson, NumPy's Gauss–Legendre
     nodes, and Richardson tables;
   - linear algebra with NumPy solves, determinants and eigenvalues, SciPy's
     LU, and Jacobi and Gauss–Seidel matrices built from the splitting;
   - ODE steps from a generic Runge–Kutta stepper, stability limits by root
     finding on |R(z)| = 1, and SciPy's Radau solver for the stiff equation;
   - optimisation by running gradient descent, Newton and backtracking, with
     SciPy's minimize_scalar for exact line searches and optimal steps.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and pick items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value,
   and with theory (⌈d log₂ 10⌉ halvings, SciPy's barycentric interpolator,
   and a Radau solution of the stiff equation).

Run: python3 docs/verification/numerical_analysis_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and mpmath.
Set NA_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F
from itertools import product

import mpmath as mp
import numpy as np
import sympy as sp
from scipy import integrate, interpolate, linalg, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('NA_QUIET'))
results = []
reasoned = []
mp.mp.dps = 50


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_na_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14)


x = sp.symbols('x', real=True)

# ------------------------------------------------------------ helpers

def kappa(expr, x0):
    return abs(float((x * sp.diff(expr, x) / expr).subs(x, x0)))


def bisect_mids(f, a, b, n):
    mids = []
    for _ in range(n):
        m = (a + b) / 2
        mids.append(m)
        if np.sign(f(m)) == np.sign(f(a)):
            a = m
        else:
            b = m
    return mids, (a, b)


def steps_to(width, tol):
    k = 0
    while width > tol:
        width /= 2
        k += 1
    return k


def fixed(g, x0, n):
    for _ in range(n):
        x0 = g(x0)
    return x0


def newton_sym(expr, x0, n):
    f = sp.lambdify(x, expr)
    d = sp.lambdify(x, sp.diff(expr, x))
    xs = [x0]
    for _ in range(n):
        xs.append(xs[-1] - f(xs[-1]) / d(xs[-1]))
    return xs


def secant(f, x0, x1, n):
    xs = [x0, x1]
    for _ in range(n):
        a, b = xs[-2], xs[-1]
        xs.append(b if f(b) == f(a) else b - f(b) * (b - a) / (f(b) - f(a)))
    return xs


def est_order(errs):
    e = [mp.mpf(v) for v in errs]
    return float(mp.log(e[2] / e[1]) / mp.log(e[1] / e[0]))


def mp_order(step, x0, root_):
    """Iterate a 400-digit map until the error is below 10⁻⁴⁰ and estimate the order from the last three errors."""
    with mp.workdps(400):
        r_ = root_() if callable(root_) else mp.mpf(root_)
        xs = [mp.mpf(v) for v in (x0 if isinstance(x0, (list, tuple)) else [x0])]
        while abs(xs[-1] - r_) > mp.mpf(10) ** -40 and len(xs) < 80:
            xs.append(step(xs))
        errs = [abs(v - r_) for v in xs]
        return est_order(errs[-3:])


def divided(xs, ys):
    n = len(xs)
    table = [list(map(F, ys))]
    for k in range(1, n):
        prev = table[-1]
        table.append([(prev[i + 1] - prev[i]) / (F(xs[i + k]) - F(xs[i])) for i in range(n - k)])
    return table


def lagrange_basis(nodes, i, t):
    p = 1.0
    for j, xj in enumerate(nodes):
        if j != i:
            p *= (t - xj) / (nodes[i] - xj)
    return p


def natural_spline(xs, ys):
    return interpolate.CubicSpline(xs, ys, bc_type='natural')


RUNGE = lambda t: 1 / (1 + 25 * t * t)
FINE = np.linspace(-1, 1, 20001)


def interp_err(f, nodes, grid=FINE):
    p = interpolate.BarycentricInterpolator(nodes, f(nodes))
    return float(np.max(np.abs(p(grid) - f(grid))))


def equi(n):
    return np.linspace(-1, 1, n + 1)


def cheb(n):
    return np.cos((2 * np.arange(n + 1) + 1) * np.pi / (2 * n + 2))


def trap(f, a, b, n):
    xs = np.linspace(a, b, n + 1)
    return integrate.trapezoid(f(xs), xs)


def simp(f, a, b, n):
    xs = np.linspace(a, b, n + 1)
    return integrate.simpson(f(xs), x=xs)


def gauss(f, n, a=-1.0, b=1.0):
    t, w = np.polynomial.legendre.leggauss(n)
    return float((b - a) / 2 * np.sum(w * f((a + b) / 2 + (b - a) / 2 * t)))


def gauss_degree(n):
    d = 0
    while abs(gauss(lambda t: t ** (d + 1), n) - (2 / (d + 2) if (d + 1) % 2 == 0 else 0)) < 1e-12:
        d += 1
    return d


def jacobi_matrix(A):
    A = np.array(A, dtype=float)
    D = np.diag(np.diag(A))
    return -np.linalg.solve(D, A - D)


def gs_matrix(A):
    A = np.array(A, dtype=float)
    L = np.tril(A)
    return -np.linalg.solve(L, A - L)


def rho(G):
    return float(max(abs(np.linalg.eigvals(G))))


def rayleigh(A, v):
    A = np.array(A, dtype=float)
    v = np.array(v, dtype=float)
    return float(v @ A @ v / (v @ v))


def rk_step(tab, f, t, y, h):
    A, b, c = tab
    ks = []
    for i in range(len(b)):
        yi = y + h * sum(A[i][j] * ks[j] for j in range(i))
        ks.append(f(t + c[i] * h, yi))
    return y + h * sum(bi * k for bi, k in zip(b, ks))


EULER = ([[0]], [1], [0])
HEUN = ([[0, 0], [1, 0]], [0.5, 0.5], [0, 1])
MIDPOINT = ([[0, 0], [0.5, 0]], [0, 1], [0, 0.5])
KUTTA3 = ([[0, 0, 0], [0.5, 0, 0], [-1, 2, 0]], [1 / 6, 4 / 6, 1 / 6], [0, 0.5, 1])
RK4 = ([[0, 0, 0, 0], [0.5, 0, 0, 0], [0, 0.5, 0, 0], [0, 0, 1, 0]], [1 / 6, 1 / 3, 1 / 3, 1 / 6], [0, 0.5, 0.5, 1])


def solve(tab, f, y0, t1, h):
    n = round(t1 / h)
    y = y0
    for k in range(n):
        y = rk_step(tab, f, k * h, y, h)
    return y


def stab(tab, z):
    return complex(solve(tab, lambda t, y: z * y, 1.0 + 0j, 1.0, 1.0))


def gd(grad, x0, a, n):
    x0 = np.array(x0, dtype=float)
    for _ in range(n):
        x0 = x0 - a * grad(x0)
    return x0


def backtrack(f, df, x0, p, c, a=1.0):
    while f(x0 + a * p) > f(x0) + c * a * df(x0) * p:
        a /= 2
    return a


def count_linear(r, red=1e-6):
    k, e = 0, 1.0
    while e > red:
        e *= r
        k += 1
    return k


Aq = np.diag([1.0, 10.0])
fq = lambda v: 0.5 * float(v @ Aq @ v)
gq = lambda v: Aq @ v
gq11 = gq(np.array([1.0, 1.0]))

# ------------------------------------------------------------ numeric answers

toy = sorted({float(F(4 + 2 * b1 + b2, 4) * F(2) ** e) for b1, b2 in product([0, 1], repeat=2) for e in (-1, 0, 1)})
P3 = np.polyfit([0, 1, 2], [1, 3, 7], 2)
SPL = natural_spline([0, 1, 2], [0, 1, 0])
LG = np.polynomial.legendre.leggauss
y_rk = lambda t, y: y

MANUAL = [
    # 1.1
    ('na-u1-1-1', 'c0', len(list(product([0, 1], repeat=2))), 'enumerate 1.b₁b₂'),
    ('na-u1-1-1', 'c1', np.spacing(np.float64(8.0)) * 1e15, 'NumPy spacing at 8'),
    ('na-u1-1-1', 'q0', np.finfo(np.float32).eps / 2 * 1e8, 'float32 machine epsilon / 2'),
    ('na-u1-1-1', 'q1', float(abs(F(667, 1000) - F(2, 3)) / F(2, 3)) * 1e4, 'exact fractions'),
    ('na-u1-1-1', 'q2', len(toy), 'enumerate the toy system'),
    # 1.2
    ('na-u1-1-2', 'c0', float(mp.exp(mp.mpf('0.1')) - mp.mpf('1.105')) * 1e4, 'mpmath exp'),
    ('na-u1-1-2', 'c1', float(mp.pi - mp.mpf('3.14')) * 1e3, 'mpmath π'),
    ('na-u1-1-2', 'q0', (np.exp(0.1) - 1) / 0.1 - 1, 'forward difference in float64'),
    ('na-u1-1-2', 'q1', optimize.minimize_scalar(lambda h: h / 2 + 2.0 ** -52 / h, bounds=(1e-10, 1e-6), method='bounded', options={'xatol': 1e-14}).x * 1e8, 'minimise h/2 + ε/h numerically'),
    ('na-u1-1-2', 'q2', float((mp.exp(mp.mpf('0.1')) - mp.mpf('1.105')) / mp.exp(mp.mpf('0.1'))) * 1e4, 'mpmath relative error'),
    # 1.3
    ('na-u1-1-3', 'c0', kappa(sp.sqrt(x), 4), 'SymPy x f′/f'),
    ('na-u1-1-3', 'c1', kappa(x - 1, sp.Rational(101, 100)), 'SymPy x f′/f'),
    ('na-u1-1-3', 'q0', kappa(sp.exp(x), 3), 'SymPy x f′/f'),
    ('na-u1-1-3', 'q1', kappa(sp.log(x), sp.Rational(11, 10)), 'SymPy x f′/f'),
    ('na-u1-1-3', 'q2', kappa(sp.tan(x), sp.Rational(3, 2)), 'SymPy x f′/f'),
    # 1.4
    ('na-u1-1-4', 'c0', (2.01 ** 3 - 1.99 ** 3) / 2, 'half the spread of x³ over 2 ± 0.01'),
    ('na-u1-1-4', 'c1', (5 * 0.1 + 10 * 0.1) / 50, 'gradient of LW times the errors, over LW'),
    ('na-u1-1-4', 'q0', (3.25 - 1.07) - (3.2 - 1.1), 'interval arithmetic'),
    ('na-u1-1-4', 'q1', math.sqrt((1 * 0.03) ** 2 + (1 * 0.04) ** 2), 'variance propagation for xy at (1, 1)'),
    ('na-u1-1-4', 'q2', (math.sin(math.pi / 3 + 0.01) - math.sin(math.pi / 3 - 0.01)) / 2, 'half the spread of sin x'),
    # 2.1
    ('na-u2-2-1', 'c0', bisect_mids(lambda t: t * t - 2, 1.0, 2.0, 3)[0][2], 'run bisection'),
    ('na-u2-2-1', 'c1', steps_to(1.0, 1e-6), 'halve until below 10⁻⁶'),
    ('na-u2-2-1', 'q0', np.subtract(*reversed(bisect_mids(lambda t: t - math.pi, 0.0, 4.0, 10)[1])), 'run 10 bisection steps'),
    ('na-u2-2-1', 'q1', steps_to(1.0, 1e-3), 'halve until below 10⁻³'),
    ('na-u2-2-1', 'q2', bisect_mids(lambda t: t ** 3 - t - 2, 1.0, 2.0, 3)[0][2], 'run bisection'),
    # 2.2
    ('na-u2-2-2', 'c0', fixed(math.cos, 1.0, 2), 'iterate cos'),
    ('na-u2-2-2', 'c1', math.sin(root(lambda t: math.cos(t) - t, 0, 1)), 'brentq fixed point, then sin'),
    ('na-u2-2-2', 'q0', fixed(lambda t: 1 + 1 / t, 1.0, 200), 'iterate 200 times'),
    ('na-u2-2-2', 'q1', abs(float(sp.diff(1 + 1 / x, x).subs(x, (1 + sp.sqrt(5)) / 2))), 'SymPy derivative at φ'),
    ('na-u2-2-2', 'q2', float(sp.diff(x - sp.Rational(1, 10) * (x ** 2 - 2), x).subs(x, sp.sqrt(2))), 'SymPy derivative at √2'),
    # 2.3
    ('na-u2-2-3', 'c0', newton_sym(x ** 2 - 2, 1.0, 2)[2], 'Newton with SymPy derivative'),
    ('na-u2-2-3', 'c1', newton_sym(x ** 3 - 2 * x - 5, 2.0, 1)[1], 'Newton with SymPy derivative'),
    ('na-u2-2-3', 'q0', newton_sym(x ** 2 - 10, 3.0, 1)[1], 'Newton with SymPy derivative'),
    ('na-u2-2-3', 'q1', newton_sym(sp.exp(x) - 2, 0.0, 2)[2], 'Newton with SymPy derivative'),
    ('na-u2-2-3', 'q2', newton_sym(1 / x - 3, 0.3, 1)[1], 'Newton on 1/x − 3 with SymPy derivative'),
    # 2.4
    ('na-u2-2-4', 'c0', secant(lambda t: t * t - 2, 1.0, 2.0, 1)[2], 'run the secant method'),
    ('na-u2-2-4', 'c1', secant(lambda t: t * t - 2, 1.0, 2.0, 2)[3], 'run the secant method'),
    ('na-u2-2-4', 'q0', max(np.roots([1, -1, -1]).real), 'positive root of p² = p + 1'),
    ('na-u2-2-4', 'q1', secant(lambda t: t ** 3 - 2 * t - 5, 2.0, 3.0, 1)[2], 'run the secant method'),
    ('na-u2-2-4', 'q2', 2 ** 0.5, 'order 2 over two evaluations, 2^(1/2)'),
    # 2.5
    ('na-u2-2-5', 'c0', est_order([1e-2, 1e-4, 1e-8]), 'order formula on the errors'),
    ('na-u2-2-5', 'c1', count_linear(0.5), 'iterate e ← e/2'),
    ('na-u2-2-5', 'q0', 0.01 / 0.1, 'ratio of successive errors'),
    ('na-u2-2-5', 'q1', -math.log10(fixed(lambda e: e * e, 0.1, 3)), 'iterate e ← e²'),
    ('na-u2-2-5', 'q2', next(k for k in range(1, 100) if 0.9 ** k <= 0.1), 'iterate e ← 0.9e'),
    # 3.1
    ('na-u3-3-1', 'c0', np.polyval(P3, 3), 'NumPy polyfit through three points'),
    ('na-u3-3-1', 'c1', np.interp(0.5, [0, 1], [1, math.e]), 'NumPy interp'),
    ('na-u3-3-1', 'q0', np.polyval(np.polyfit([-1, 0, 1], [2, 1, 2], 2), 2), 'NumPy polyfit'),
    ('na-u3-3-1', 'q1', np.linalg.matrix_rank(np.vander(np.arange(6.0))) - 1, 'rank of the 6-point Vandermonde matrix minus 1'),
    ('na-u3-3-1', 'q2', optimize.minimize_scalar(lambda s: -math.exp(s) / 2, bounds=(0, 1), method='bounded').fun * -0.25, 'maximise e^ξ/2 on [0, 1], times 0.25'),
    # 3.2
    ('na-u3-3-2', 'c0', divided([0, 1, 2], [1, 3, 7])[2][0], 'divided-difference table'),
    ('na-u3-3-2', 'c1', lagrange_basis([0, 1, 2], 1, 0.5), 'Lagrange basis product'),
    ('na-u3-3-2', 'q0', divided([1, 3, 4], [2, 8, 14])[2][0], 'divided-difference table'),
    ('na-u3-3-2', 'q1', divided([0, 1, 2, 3], [1, 3, 7, 13])[3][0], 'divided-difference table'),
    ('na-u3-3-2', 'q2', np.polyval(np.polyfit([0, 1, 2], [0, 0, 1], 2), 3), 'NumPy polyfit through data (0, 0, 1)'),
    # 3.3
    ('na-u3-3-3', 'c0', SPL(1, 2), 'SciPy natural CubicSpline, S″(1)'),
    ('na-u3-3-3', 'c1', SPL(0.5), 'SciPy natural CubicSpline'),
    ('na-u3-3-3', 'q0', interpolate.CubicSpline(np.arange(5.0), np.zeros(5)).c.size, 'coefficient array of a 4-interval CubicSpline'),
    ('na-u3-3-3', 'q1', 2 ** 4, 'O(h⁴): 2⁴ (measured ratio checked in PROSE)'),
    ('na-u3-3-3', 'q2', SPL(0, 1), 'SciPy natural CubicSpline, S′(0)'),
    # 3.4
    ('na-u3-3-4', 'c0', max(np.polynomial.chebyshev.chebpts1(3)), 'NumPy chebpts1'),
    ('na-u3-3-4', 'c1', RUNGE(1.0), 'evaluate'),
    ('na-u3-3-4', 'q0', float(np.max(np.abs(np.prod([FINE - c for c in np.polynomial.chebyshev.chebpts1(4)], axis=0)))), 'node polynomial on a 20001-point grid'),
    ('na-u3-3-4', 'q1', interp_err(RUNGE, equi(10)), 'SciPy barycentric interpolation, 20001-point grid'),
    ('na-u3-3-4', 'q2', interp_err(RUNGE, cheb(10)), 'SciPy barycentric interpolation, 20001-point grid'),
    # 4.1
    ('na-u4-4-1', 'c0', (1.1 ** 3 - 0.9 ** 3) / 0.2, 'central difference'),
    ('na-u4-4-1', 'c1', (1.1 ** 3 - 1) / 0.1, 'forward difference'),
    ('na-u4-4-1', 'q0', (1.1 ** 3 - 2 + 0.9 ** 3) / 0.01, 'second difference'),
    ('na-u4-4-1', 'q1', float((mp.exp(mp.mpf('0.1')) - mp.exp(mp.mpf('-0.1'))) / mp.mpf('0.2') - 1) * 1e3, 'mpmath central difference'),
    ('na-u4-4-1', 'q2', np.gradient([2.0, 2.6, 3.4], 0.2)[1], 'NumPy gradient (central in the interior)'),
    # 4.2
    ('na-u4-4-2', 'c0', trap(lambda t: t * t, 0, 1, 2), 'SciPy trapezoid'),
    ('na-u4-4-2', 'c1', simp(lambda t: t * t, 0, 1, 2), 'SciPy simpson'),
    ('na-u4-4-2', 'q0', trap(np.sin, 0, math.pi, 2), 'SciPy trapezoid'),
    ('na-u4-4-2', 'q1', simp(np.sin, 0, math.pi, 2), 'SciPy simpson'),
    ('na-u4-4-2', 'q2', trap(np.exp, 0, 1, 4), 'SciPy trapezoid'),
    # 4.3
    ('na-u4-4-3', 'c0', gauss(lambda t: t ** 2, 2), 'NumPy leggauss'),
    ('na-u4-4-3', 'c1', gauss(lambda t: t ** 4, 2), 'NumPy leggauss'),
    ('na-u4-4-3', 'q0', gauss_degree(3), 'test monomials with leggauss(3)'),
    ('na-u4-4-3', 'q1', gauss(np.exp, 2, 0.0, 1.0), 'NumPy leggauss mapped to [0, 1]'),
    ('na-u4-4-3', 'q2', LG(3)[1][1], 'NumPy leggauss weight'),
    # 4.4
    ('na-u4-4-4', 'c0', (4 * trap(lambda t: t * t, 0, 1, 2) - trap(lambda t: t * t, 0, 1, 1)) / 3, 'Richardson on SciPy trapezoid values'),
    ('na-u4-4-4', 'c1', 2 * 2.05 - 2.1, 'Richardson with p = 1'),
    ('na-u4-4-4', 'q0', (4 * 1.4 - 1.5) / 3, 'Richardson with p = 2'),
    ('na-u4-4-4', 'q1', (4 * trap(np.sin, 0, math.pi, 4) - trap(np.sin, 0, math.pi, 2)) / 3, 'Richardson on SciPy trapezoid values'),
    ('na-u4-4-4', 'q2', math.log2(0.08 / 0.02), 'log₂ of the error ratio'),
    # 5.1
    ('na-u5-5-1', 'c0', np.linalg.det([[2, 1], [4, 5]]) / 2, 'det(A)/a₁₁'),
    ('na-u5-5-1', 'c1', 2 * 300 ** 3 / 3 / 1e6, '2n³/3'),
    ('na-u5-5-1', 'q0', np.linalg.solve([[2, 1], [4, 5]], [5, 13])[0], 'NumPy solve'),
    ('na-u5-5-1', 'q1', np.linalg.det([[2, 1, 1], [4, 3, 3], [8, 7, 9]]), 'NumPy det'),
    ('na-u5-5-1', 'q2', linalg.solve([[1e-20, 1], [1, 1]], [1, 2])[0], 'SciPy solve (LAPACK, pivoted)'),
    # 5.2
    ('na-u5-5-2', 'c0', (jacobi_matrix([[4, 1], [1, 3]]) @ np.zeros(2) + np.array([1, 2]) / np.array([4, 3]))[0], 'Jacobi step from the splitting'),
    ('na-u5-5-2', 'c1', (gs_matrix([[4, 1], [1, 3]]) @ np.zeros(2) + np.linalg.solve(np.tril([[4, 1], [1, 3]]), [1, 2]))[1], 'Gauss–Seidel step from the splitting'),
    ('na-u5-5-2', 'q0', rho(jacobi_matrix([[4, 1], [1, 3]])), 'eigenvalues of the Jacobi matrix'),
    ('na-u5-5-2', 'q1', rho(gs_matrix([[4, 1], [1, 3]])), 'eigenvalues of the Gauss–Seidel matrix'),
    ('na-u5-5-2', 'q2', count_linear(0.5), 'iterate e ← e/2'),
    # 5.3
    ('na-u5-5-3', 'c0', rayleigh([[2, 1], [1, 2]], np.array([[2, 1], [1, 2]]) @ [1, 0]), 'Rayleigh quotient'),
    ('na-u5-5-3', 'c1', min(abs(np.linalg.eigvals([[2, 1], [1, 2]]))) / max(abs(np.linalg.eigvals([[2, 1], [1, 2]]))), 'NumPy eigenvalues'),
    ('na-u5-5-3', 'q0', rayleigh([[2, 1], [1, 2]], [5, 4]), 'Rayleigh quotient'),
    ('na-u5-5-3', 'q1', sorted(abs(np.linalg.eigvals(np.array([[2, 1], [1, 2]]) - 0.9 * np.eye(2))))[0] / sorted(abs(np.linalg.eigvals(np.array([[2, 1], [1, 2]]) - 0.9 * np.eye(2))))[1], 'eigenvalues of A − 0.9I'),
    ('na-u5-5-3', 'q2', min(abs(np.linalg.eigvals([[4, 1], [2, 3]]))) / max(abs(np.linalg.eigvals([[4, 1], [2, 3]]))), 'NumPy eigenvalues'),
    # 6.1
    ('na-u6-6-1', 'c0', solve(EULER, y_rk, 1.0, 1.0, 0.5), 'Euler from the generic RK stepper'),
    ('na-u6-6-1', 'c1', math.e - solve(EULER, y_rk, 1.0, 1.0, 0.5), 'e minus the Euler value'),
    ('na-u6-6-1', 'q0', solve(EULER, lambda t, y: -2 * y, 1.0, 0.3, 0.1), 'Euler'),
    ('na-u6-6-1', 'q1', solve(EULER, lambda t, y: t + y, 1.0, 0.2, 0.1), 'Euler'),
    ('na-u6-6-1', 'q2', solve(EULER, y_rk, 1.0, 1.0, 0.1), 'Euler'),
    # 6.2
    ('na-u6-6-2', 'c0', solve(HEUN, y_rk, 1.0, 0.5, 0.5), 'Heun from its tableau'),
    ('na-u6-6-2', 'c1', solve(RK4, y_rk, 1.0, 1.0, 1.0), 'RK4 from its tableau'),
    ('na-u6-6-2', 'q0', solve(MIDPOINT, lambda t, y: -2 * y, 1.0, 0.1, 0.1), 'midpoint method from its tableau'),
    ('na-u6-6-2', 'q1', 2 ** 4, 'order 4: 2⁴ (measured ratio checked in PROSE)'),
    ('na-u6-6-2', 'q2', solve(RK4, y_rk, 1.0, 1.0, 0.5), 'RK4 from its tableau'),
    # 6.3
    ('na-u6-6-3', 'c0', root(lambda h: abs(stab(EULER, -50 * h)) - 1, 0.03, 0.05), '|R(−50h)| = 1 for Euler'),
    ('na-u6-6-3', 'c1', root(lambda y: y - 1 - 0.1 * (-50 * y), -5, 5), 'solve the implicit equation'),
    ('na-u6-6-3', 'q0', solve(EULER, lambda t, y: -50 * y, 1.0, 0.1, 0.1), 'explicit Euler'),
    ('na-u6-6-3', 'q1', root(lambda z: abs(stab(RK4, -z)) - 1, 2, 3) / 100, '|R(z)| = 1 for RK4 on the negative axis'),
    ('na-u6-6-3', 'q2', max(abs(np.linalg.eigvals(np.diag([-1.0, -1000.0])))) / min(abs(np.linalg.eigvals(np.diag([-1.0, -1000.0])))), 'eigenvalue ratio'),
    # 6.4
    ('na-u6-6-4', 'c0', solve(HEUN, y_rk, 1.0, 0.5, 0.5) - solve(EULER, y_rk, 1.0, 0.5, 0.5), 'Heun minus Euler'),
    ('na-u6-6-4', 'c1', 0.5 * (0.01 / (solve(HEUN, y_rk, 1.0, 0.5, 0.5) - solve(EULER, y_rk, 1.0, 0.5, 0.5))) ** 0.5, 'controller with the computed estimate'),
    ('na-u6-6-4', 'q0', 0.9 * 0.5 * (0.01 / 0.125) ** 0.5, 'controller with safety 0.9'),
    ('na-u6-6-4', 'q1', 0.1 * (1e-8 / 1e-6) ** 0.2, 'controller with exponent 1/5'),
    ('na-u6-6-4', 'q2', (1 / 4) ** 0.5, 'controller factor'),
    # 7.1
    ('na-u7-7-1', 'c0', gd(gq, [1, 1], 0.1, 1)[0], 'one gradient step'),
    ('na-u7-7-1', 'c1', 2 / max(np.linalg.eigvalsh(Aq)), '2/λ_max from eigvalsh'),
    ('na-u7-7-1', 'q0', optimize.minimize_scalar(lambda a: rho(np.eye(2) - a * Aq), bounds=(0.01, 0.2), method='bounded', options={'xatol': 1e-10}).x, 'minimise ρ(I − αA) numerically'),
    ('na-u7-7-1', 'q1', optimize.minimize_scalar(lambda a: rho(np.eye(2) - a * Aq), bounds=(0.01, 0.2), method='bounded', options={'xatol': 1e-10}).fun, 'minimise ρ(I − αA) numerically'),
    ('na-u7-7-1', 'q2', gd(lambda v: 2 * (v - 3), [0.0], 0.25, 2)[0], 'two gradient steps'),
    # 7.2
    ('na-u7-7-2', 'c0', newton_sym(sp.diff(x - sp.log(x), x), 0.5, 1)[1], 'Newton on f′ with SymPy'),
    ('na-u7-7-2', 'c1', newton_sym(sp.diff(x - sp.log(x), x), 0.5, 2)[2], 'Newton on f′ with SymPy'),
    ('na-u7-7-2', 'q0', np.linalg.solve([[2, 1], [1, 2]], [3, 0])[0], 'solve ∇f = 0'),
    ('na-u7-7-2', 'q1', newton_sym(sp.diff(x ** 4 / 4 - x, x), 2.0, 1)[1], 'Newton on f′ with SymPy'),
    ('na-u7-7-2', 'q2', newton_sym(sp.diff(x - sp.log(x), x), 0.5, 3)[3], 'Newton on f′ with SymPy'),
    # 7.3
    ('na-u7-7-3', 'c0', optimize.minimize_scalar(lambda a: fq(np.array([1.0, 1.0]) - a * gq11), bounds=(0, 1), method='bounded', options={'xatol': 1e-12}).x, 'minimise f along −∇f numerically'),
    ('na-u7-7-3', 'c1', backtrack(lambda t: t * t, lambda t: 2 * t, 1.0, -2.0, 0.1), 'run backtracking'),
    ('na-u7-7-3', 'q0', backtrack(lambda t: t ** 4, lambda t: 4 * t ** 3, 1.0, -4.0, 1e-4), 'run backtracking'),
    ('na-u7-7-3', 'q1', optimize.minimize_scalar(lambda a: (a - 3) ** 2).x, 'minimise numerically'),
    ('na-u7-7-3', 'q2', optimize.minimize_scalar(lambda a: fq(np.array([1.0, 1.0]) - a * gq11), bounds=(0, 1), method='bounded', options={'xatol': 1e-12}).fun, 'minimise f along −∇f numerically'),
    # 7.4
    ('na-u7-7-4', 'c0', optimize.minimize_scalar(lambda a: rho(np.eye(2) - a * np.diag([1.0, 100.0])), bounds=(0.001, 0.02), method='bounded', options={'xatol': 1e-12}).fun, 'best ρ(I − αA) for κ = 100'),
    ('na-u7-7-4', 'c1', count_linear(99 / 101), 'iterate e ← ρe'),
    ('na-u7-7-4', 'q0', count_linear(9 / 11), 'iterate e ← ρe'),
    ('na-u7-7-4', 'q1', next(k for k in range(1, 20) if fixed(lambda e: e * e, 0.1, k) <= 1e-16 * (1 + 1e-9)), 'iterate e ← e²'),
    ('na-u7-7-4', 'q2', count_linear(49 / 51), 'iterate e ← ρe'),
]

# ------------------------------------------------------------ prose statements

def naive_small_root(b):
    return (b - math.sqrt(b * b - 4)) / 2


def spline_ratio():
    f = np.exp
    g = np.linspace(0, 1, 4001)
    e = []
    for n in (10, 20):
        xs = np.linspace(0, 1, n + 1)
        s = interpolate.CubicSpline(xs, f(xs))
        e.append(np.max(np.abs(s(g) - f(g))))
    return e[0] / e[1]


def rk_ratio(tab):
    f = lambda t, y: y * math.cos(t)
    ex = math.exp(math.sin(1))
    return abs(solve(tab, f, 1.0, 1.0, 0.05) - ex) / abs(solve(tab, f, 1.0, 1.0, 0.025) - ex)


def fd_ratio(kind):
    f, d, x0 = np.exp, np.exp, 0.3
    out = []
    for h in (0.02, 0.01):
        if kind == 'fwd':
            v = (f(x0 + h) - f(x0)) / h
        elif kind == 'cen':
            v = (f(x0 + h) - f(x0 - h)) / (2 * h)
        else:
            v = (-f(x0 + 2 * h) + 8 * f(x0 + h) - 8 * f(x0 - h) + f(x0 - 2 * h)) / (12 * h)
        out.append(abs(v - d(x0)))
    return out[0] / out[1]


def runge_argmax(n):
    p = interpolate.BarycentricInterpolator(equi(n), RUNGE(equi(n)))
    return float(abs(FINE[np.argmax(np.abs(p(FINE) - RUNGE(FINE)))]))


PROSE = [
    ('1.1 core: machine epsilon 2⁻⁵² ≈ 2.22 × 10⁻¹⁶', 2.22e-16, np.finfo(float).eps, 0.005e-16),
    ('1.1 core: 53 log₁₀ 2 ≈ 15.95 digits', 15.95, 53 * math.log10(2), 0.005),
    ('1.1 core: 0.1 + 0.2 ≠ 0.3 in double precision', 1, float(0.1 + 0.2 != 0.3), 0),
    ('1.1 core: spacing in [8, 16) is 2⁻⁴⁹ ≈ 1.78 × 10⁻¹⁵', 1.78e-15, np.spacing(np.float64(12.0)), 0.005e-15),
    ('1.1 example: gap above 1 in the toy system is 0.25', 0.25, toy[toy.index(1.0) + 1] - 1, 0),
    ('1.1 pitfall: smallest positive double ≈ 4.9 × 10⁻³²⁴', 4.9e-324, np.nextafter(0, 1), 0.1e-324),
    ('1.1 interpretation: 1 + 10⁻¹⁷ == 1 in double precision', 1, float(1 + 1e-17 == 1), 0),
    ('1.2 core: next Taylor term 0.1³/6 ≈ 1.67 × 10⁻⁴', 1.67e-4, 0.1 ** 3 / 6, 0.005e-4),
    ('1.2 core: h* near 10⁻⁸ in double precision (within a factor 3)', 1, float(1 / 3 < math.sqrt(2 * 2.0 ** -52) / 1e-8 < 3), 0),
    ('1.2 transfer: 1 − cos(10⁻⁸) is 0 in float64 but 2 sin²(x/2) ≈ 5 × 10⁻¹⁷', 1, float(1 - math.cos(1e-8) == 0 and abs(2 * math.sin(5e-9) ** 2 - 5e-17) < 1e-20), 0),
    ('1.3 core: the naive small root of x² − 10⁸x + 1 is wrong by over 20%', 1, float(abs(naive_small_root(1e8) - 1e-8) / 1e-8 > 0.2), 0),
    ('1.3 core: the stable small root c/x₁ is accurate to 10⁻¹⁵', 1, float(abs(1 / ((1e8 + math.sqrt(1e16 - 4)) / 2) - float(mp.mpf(1) / ((mp.mpf(10) ** 8 + mp.sqrt(mp.mpf(10) ** 16 - 4)) / 2))) / 1e-8 < 1e-15), 0),
    ('1.3 transfer: κ(A) ≈ 10¹⁰ leaves about 6 digits (κu with u = 2⁻⁵³)', 1, float(5 < -math.log10(1e10 * 2.0 ** -53) < 7), 0),
    ('1.4 core: 0.002/0.02 = 10%', 0.1, (0.001 + 0.001) / (1 - 0.98), 1e-12),
    ('1.4 example: x³ relative error 1.5% from 0.5%', 0.015, 3 * 0.01 / 2, 1e-12),
    ('2.1 core: f(1.5) = 0.25 and f(1.25) = −0.4375 for x² − 2', 1, float(1.5 ** 2 - 2 == 0.25 and 1.25 ** 2 - 2 == -0.4375), 0),
    ('2.1 example: f(1.5) = −0.125 and f(1.75) ≈ 1.609 for x³ − x − 2', 1, float(abs(1.5 ** 3 - 3.5 + 0.125) < 1e-12 and abs(1.75 ** 3 - 3.75 - 1.609) < 0.001), 0),
    ('2.1 core: 3.3 steps per digit (1/log₁₀ 2)', 3.3, 1 / math.log10(2), 0.05),
    ('2.2 core: fixed point of cos is 0.739085', 0.739085, root(lambda t: math.cos(t) - t, 0, 1), 1e-6),
    ('2.2 core: g′(x*) = −sin x* ≈ −0.674', -0.674, -math.sin(root(lambda t: math.cos(t) - t, 0, 1)), 0.0005),
    ('2.2 core: |g′(√2)| = 1 for g = 2/x', 1, abs(float(sp.diff(2 / x, x).subs(x, sp.sqrt(2)))), 1e-12),
    ('2.2 core: g′(√2) = 0 for g = (x + 2/x)/2', 0, float(sp.diff((x + 2 / x) / 2, x).subs(x, sp.sqrt(2))), 1e-12),
    ('2.3 core: Newton iterates 1.5, 1.41667, 1.4142157', 1, float(np.allclose(newton_sym(x ** 2 - 2, 1.0, 3)[1:], [1.5, 1.4166667, 1.4142157], atol=1e-7)), 0),
    ('2.3 core: Newton on x³ − 2x + 2 from 0 cycles 0, 1, 0, 1', 1, float(newton_sym(x ** 3 - 2 * x + 2, 0.0, 4) == [0.0, 1.0, 0.0, 1.0, 0.0]), 0),
    ('2.3 core: at the double root of (x − 1)² Newton’s error ratio is ½', 0.5, (newton_sym((x - 1) ** 2, 2.0, 6)[6] - 1) / (newton_sym((x - 1) ** 2, 2.0, 6)[5] - 1), 1e-12),
    ('2.3 example: root of x³ − 2x − 5 is 2.0945515; x₁ = 2.1 is within 0.006', 1, float(abs(root(lambda t: t ** 3 - 2 * t - 5, 2, 3) - 2.0945515) < 1e-7 and abs(2.1 - 2.0945515) < 0.006), 0),
    ('2.3 core: measured Newton order ≈ 2 (400-digit mpmath)', 2, mp_order(lambda v: v[-1] - (v[-1] ** 2 - 2) / (2 * v[-1]), 1, lambda: mp.sqrt(2)), 0.05),
    ('2.4 core: secant x₄ ≈ 1.41463', 1.41463, secant(lambda t: t * t - 2, 1.0, 2.0, 3)[4], 0.00001),
    ('2.4 core: measured secant order ≈ 1.618 (400-digit mpmath)', 1.618, mp_order(lambda v: v[-1] - (v[-1] ** 2 - 2) * (v[-1] - v[-2]) / ((v[-1] ** 2 - 2) - (v[-2] ** 2 - 2)), [1, 2], lambda: mp.sqrt(2)), 0.1),
    ('2.5 core: 6/log₁₀ 2 = 19.93', 19.93, 6 / math.log10(2), 0.005),
    ('2.5 transfer: 3^(1/3) ≈ 1.442', 1.442, 3 ** (1 / 3), 0.0005),
    ('2.5 pitfall: with C = 0.99 the error is about 100 times the last step', 100, 1 / (1 - 0.99), 1e-9),
    ('2.5 core: Halley’s method measured order ≈ 3 (400-digit mpmath)', 3, mp_order(lambda v: v[-1] - 2 * (v[-1] ** 2 - 2) * (2 * v[-1]) / (2 * (2 * v[-1]) ** 2 - (v[-1] ** 2 - 2) * 2), 1, lambda: mp.sqrt(2)), 0.1),
    ('3.1 core: e/2 · ¼ ≈ 0.340', 0.340, math.e / 8, 0.0005),
    ('3.1 core: actual error (1 + e)/2 − e^½ ≈ 0.210', 0.210, (1 + math.e) / 2 - math.exp(0.5), 0.0005),
    ('3.1 transfer: Π(9 − x_i) over 0..5 = 60480', 60480, math.prod(9 - i for i in range(6)), 0),
    ('3.1 core: Vandermonde determinant equals Π(x_j − x_i)', 1, float(abs(np.linalg.det(np.vander([0.3, 1.1, 2.0, 2.7], increasing=True)) - math.prod(b - a for i, a in enumerate([0.3, 1.1, 2.0, 2.7]) for b in [0.3, 1.1, 2.0, 2.7][i + 1:])) < 1e-12), 0),
    ('3.2 core: Newton form 1 + 2x + x(x − 1) equals x² + x + 1', 1, float(sp.expand(1 + 2 * x + x * (x - 1) - (x ** 2 + x + 1)) == 0), 0),
    ('3.2 core: Lagrange basis sums to 1 at x = 0.37', 1, sum(lagrange_basis([0, 1, 2, 3.5], i, 0.37) for i in range(4)), 1e-12),
    ('3.2 example: p(x) = 2 + 3(x − 1) + (x − 1)(x − 3) through (1, 2), (3, 8), (4, 14)', 1, float(all(2 + 3 * (a - 1) + (a - 1) * (a - 3) == b for a, b in [(1, 2), (3, 8), (4, 14)])), 0),
    ('3.3 core: S(x) = 1.5x − 0.5x³ on [0, 1] matches SciPy', 1, float(np.allclose(SPL(np.linspace(0, 1, 11)), 1.5 * np.linspace(0, 1, 11) - 0.5 * np.linspace(0, 1, 11) ** 3)), 0),
    ('3.3 core: measured not-a-knot spline error ratio for e^x on [0, 1] when h halves ≈ 16', 16, spline_ratio(), 1.5),
    ('3.4 core: equispaced max errors 0.44, 1.9, 59.8 at degrees 4, 10, 20', 1, float(abs(interp_err(RUNGE, equi(4)) - 0.44) < 0.005 and abs(interp_err(RUNGE, equi(10)) - 1.9) < 0.05 and abs(interp_err(RUNGE, equi(20)) - 59.8) < 0.05), 0),
    ('3.4 core: Chebyshev errors ≈ 0.11 (degree 10) and 0.015 (degree 20)', 1, float(abs(interp_err(RUNGE, cheb(10)) - 0.11) < 0.005 and abs(interp_err(RUNGE, cheb(20)) - 0.015) < 0.001), 0),
    ('3.4 q: degree-10 equispaced error peaks near x = ±0.94', 0.94, runge_argmax(10), 0.01),
    ('3.4 example: the 3-node Chebyshev node polynomial has maximum ¼', 0.25, float(np.max(np.abs(FINE ** 3 - 0.75 * FINE))), 1e-6),
    ('4.1 core: forward, central, five-point error ratios 2, 4, 16', 1, float(abs(fd_ratio('fwd') - 2) < 0.1 and abs(fd_ratio('cen') - 4) < 0.1 and abs(fd_ratio('five') - 16) < 0.5), 0),
    ('4.1 core: five-point formula equals (4D(h/2) − D(h))/3 with D central', 1, float(abs((-np.exp(0.5) + 8 * np.exp(0.4) - 8 * np.exp(0.2) + np.exp(0.1)) / 1.2 - (4 * (np.exp(0.4) - np.exp(0.2)) / 0.2 - (np.exp(0.5) - np.exp(0.1)) / 0.4) / 3) < 1e-12), 0),
    ('4.2 core: Simpson exact for x³ on [0, 1]', 0.25, simp(lambda t: t ** 3, 0, 1, 2), 1e-15),
    ('4.2 core: e − 1 = 1.71828', 1.71828, math.e - 1, 0.000005),
    ('4.2 core: trapezoid ratio ≈ 4 and Simpson ratio ≈ 16 for e^x', 1, float(abs((trap(np.exp, 0, 1, 8) - math.e + 1) / (trap(np.exp, 0, 1, 16) - math.e + 1) - 4) < 0.05 and abs((simp(np.exp, 0, 1, 8) - math.e + 1) / (simp(np.exp, 0, 1, 16) - math.e + 1) - 16) < 0.3), 0),
    ('4.3 core: nodes ±1/√3 ≈ ±0.57735 and 0, ±√(3/5) with weights 8/9, 5/9', 1, float(np.allclose(LG(2)[0], [-1 / math.sqrt(3), 1 / math.sqrt(3)]) and np.allclose(LG(3)[0], [-math.sqrt(0.6), 0, math.sqrt(0.6)]) and np.allclose(LG(3)[1], [5 / 9, 8 / 9, 5 / 9])), 0),
    ('4.3 core: two-point error for ∫₀¹ e^x ≈ 4 × 10⁻⁴', 4e-4, math.e - 1 - gauss(np.exp, 2, 0.0, 1.0), 0.5e-4),
    ('4.3 example: three-point rule on x⁴ gives 0.4', 0.4, gauss(lambda t: t ** 4, 3), 1e-14),
    ('4.4 core: (4T₂ₙ − Tₙ)/3 = S₂ₙ for e^x, n = 4', 1, float(abs((4 * trap(np.exp, 0, 1, 8) - trap(np.exp, 0, 1, 4)) / 3 - simp(np.exp, 0, 1, 8)) < 1e-14), 0),
    ('4.4 core: T₄ for sin on [0, π] ≈ 1.8961', 1.8961, trap(np.sin, 0, math.pi, 4), 0.00005),
    ('5.1 core: elimination without pivoting gives x₁ = 0 for ε = 10⁻²⁰', 0, (1 - (2 - 1e20 * 1) / (1 - 1e20 * 1)) / 1e-20, 0),
    ('5.1 core: LU of [[2, 1], [4, 5]] without pivoting is L = [[1, 0], [2, 1]], U = [[2, 1], [0, 3]]', 1, float(np.allclose(np.array([[1, 0], [2, 1]]) @ np.array([[2, 1], [0, 3]]), [[2, 1], [4, 5]])), 0),
    ('5.1 core: partial pivoting keeps |ℓᵢⱼ| ≤ 1 (20 random 6 × 6 matrices)', 1, float(all(np.max(np.abs(linalg.lu(np.random.default_rng(k).standard_normal((6, 6)))[1])) <= 1 + 1e-15 for k in range(20))), 0),
    ('5.2 core: Jacobi x⁽¹⁾ = (0.25, 0.6667)', 1, float(np.allclose(np.array([1, 2]) / np.array([4, 3]), [0.25, 0.6667], atol=5e-5)), 0),
    ('5.2 core: ρ_GS = ρ_J² for [[4, 1], [1, 3]]', 1, float(abs(rho(gs_matrix([[4, 1], [1, 3]])) - rho(jacobi_matrix([[4, 1], [1, 3]])) ** 2) < 1e-12), 0),
    ('5.2 interpretation: rate 0.999 needs about 2300 steps per digit', 2300, math.log(10) / -math.log(0.999), 5),
    ('5.3 core: eigenvalues of [[2, 1], [1, 2]] are 3 and 1', 1, float(np.allclose(sorted(np.linalg.eigvalsh([[2, 1], [1, 2]])), [1, 3])), 0),
    ('5.3 example: eigenvalues of [[4, 1], [2, 3]] are 5 and 2', 1, float(np.allclose(sorted(np.linalg.eigvals([[4, 1], [2, 3]]).real), [2, 5])), 0),
    ('6.1 example: exact y(0.2) = 2e^0.2 − 1.2 ≈ 1.2428', 1.2428, integrate.solve_ivp(lambda t, y: t + y, (0, 0.2), [1.0], rtol=1e-12, atol=1e-12).y[0, -1], 0.00005),
    ('6.1 interpretation: Euler on y′ = −10y, h = 0.3 gives 1, −2, 4, −8', 1, float([solve(EULER, lambda t, y: -10 * y, 1.0, 0.3 * k, 0.3) if k else 1.0 for k in range(4)] == [1.0, -2.0, 4.0, -8.0]), 0),
    ('6.2 core: measured RK4 error ratio ≈ 16 for y′ = y cos t', 16, rk_ratio(RK4), 0.5),
    ('6.2 example: e^0.5 = 1.6487', 1.6487, math.exp(0.5), 0.00005),
    ('6.3 core: 1.5²⁰ ≈ 3300', 3300, 1.5 ** 20, 30),
    ('6.3 core: RK4 limit on the negative axis 2.785', 2.785, root(lambda z: abs(stab(RK4, -z)) - 1, 2, 3), 0.0005),
    ('6.3 core: implicit Euler |R| < 1 and trapezoidal |R| < 1 at z = −1000', 1, float(abs(1 / (1 + 1000)) < 1 and abs((1 - 500) / (1 + 500)) < 1), 0),
    ('6.4 core: Euler–Heun estimate equals h²/2 for y′ = y', 1, float(all(abs(solve(HEUN, y_rk, 1.0, h, h) - solve(EULER, y_rk, 1.0, h, h) - h * h / 2) < 1e-15 for h in (0.1, 0.25, 0.5))), 0),
    ('6.4 core: (10⁻²)^(1/5) ≈ 0.398', 0.398, 0.01 ** 0.2, 0.0005),
    ('7.1 core: from (1, 1) with α = 0.1, y → 0', 0, gd(gq, [1, 1], 0.1, 1)[1], 1e-15),
    ('7.1 example: x₁ = 1.5', 1.5, gd(lambda v: 2 * (v - 3), [0.0], 0.25, 1)[0], 1e-15),
    ('7.2 core: Newton iterates 0.75, 0.9375, 0.99609 for x − ln x', 1, float(np.allclose(newton_sym(sp.diff(x - sp.log(x), x), 0.5, 3)[1:], [0.75, 0.9375, 0.99609375])), 0),
    ('7.2 core: one Newton step from (5, 5) lands on (2, −1)', 1, float(np.allclose(np.array([5, 5]) - np.linalg.solve([[2, 1], [1, 2]], [2 * 5 + 5 - 3, 5 + 2 * 5]), [2, -1])), 0),
    ('7.3 core: f falls from 5.5 to 0.4046', 1, float(fq(np.array([1.0, 1.0])) == 5.5 and abs(fq(np.array([1.0, 1.0]) - 101 / 1001 * gq11) - 0.4046) < 0.00005), 0),
    ('7.3 core: successive exact-search directions are orthogonal', 0, float(gq11 @ gq(np.array([1.0, 1.0]) - 101 / 1001 * gq11)), 1e-12),
    ('7.4 core: ln 10⁶/ln(51/49) = 345.3 and ln(51/49) ≈ 0.0400', 1, float(abs(math.log(1e6) / math.log(51 / 49) - 345.3) < 0.05 and abs(math.log(51 / 49) - 0.0400) < 0.00005), 0),
    ('7.4 core: count ≈ (κ/2) ln(1/ε) for κ = 100 (within 1%)', 1, float(abs(count_linear(99 / 101) / (50 * math.log(1e6)) - 1) < 0.01), 0),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('na-u1-1-1', 0): (round(53 * math.log10(2), 2), next(p for p in range(8, 65) if np.finfo(np.float64).nmant + 1 == p)),
    ('na-u1-1-2', 0): (0.001414, optimize.minimize_scalar(lambda h: h / 2 + 1e-6 / h, bounds=(1e-4, 1e-2), method='bounded', options={'xatol': 1e-12}).x),
    ('na-u1-1-3', 0): (100, root(lambda t: kappa(x - 1, t) - 100, 1.001, 1.2)),
    ('na-u1-1-4', 0): (0.1, root(lambda b: (0.001 + 0.001) / abs(1 - b) - 0.1, 0.5, 0.995)),
    ('na-u2-2-1', 0): (0.001, root(lambda w: np.subtract(*reversed(bisect_mids(lambda t: t - w / math.pi, 0.0, w, 12)[1])) - 0.001, 1, 10)),
    ('na-u2-2-2', 0): (0, root(lambda c: float(sp.diff(x - c * (x ** 2 - 2), x).subs(x, sp.sqrt(2))), 0.01, 0.6)),
    ('na-u2-2-3', 0): (1.45, root(lambda s: newton_sym(x ** 2 - 2, s, 1)[1] - 1.45, 1.5, 3)),
    ('na-u2-2-4', 0): (1.4, root(lambda s: secant(lambda t: t * t - 2, 1.0, s, 1)[2] - 1.4, 1.1, 3)),
    ('na-u2-2-5', 0): (6, root(lambda c: -math.log10(fixed(lambda e: e * c, 1.0, 20)) - 6, 0.1, 0.99)),
    ('na-u3-3-1', 0): (16, root(lambda y: np.polyval(np.polyfit([0, 1, 2], [1, 3, y], 2), 3) - 16, 4, 10)),
    ('na-u3-3-2', 0): (0.5, root(lambda y: float(divided([0, 1, 2, 3], [1, 3, 7, F(y)])[3][0]) - 0.5, 10, 25)),
    ('na-u3-3-3', 0): (1.1, root(lambda y: natural_spline([0, 1, 2], [0, y, 0])(0.5) - 1.1, 0.5, 3)),
    ('na-u3-3-4', 0): (0.99, min(range(2, 31), key=lambda n: abs(max(np.polynomial.chebyshev.chebpts1(n)) - 0.99))),
    ('na-u4-4-1', 0): (1e-4, root(lambda h: float((mp.exp(h) - mp.exp(-h)) / (2 * h) - 1) - 1e-4, 0.001, 0.1)),
    ('na-u4-4-2', 0): (2 / 3, root(lambda w: w * 1 + (2 - 2 * w) * 0 + w * 1 - 2 / 3, 0, 1)),
    ('na-u4-4-3', 0): (2 / 3, root(lambda a: a ** 2 + a ** 2 - 2 / 3, 0.1, 1)),
    ('na-u4-4-4', 0): (1 / 3, root(lambda k: (k * trap(lambda t: t * t, 0, 1, 2) - trap(lambda t: t * t, 0, 1, 1)) / (k - 1) - 1 / 3, 1.5, 8)),
    ('na-u5-5-1', 0): (1, root(lambda n: 2 * n ** 3 / 3 - 1e9, 100, 2000)),
    ('na-u5-5-2', 0): (0.1, root(lambda d: rho(gs_matrix([[d, 1], [1, d]])) - 0.1, 1.5, 6)),
    ('na-u5-5-3', 0): (0.1, root(lambda s: (lambda ev: ev[0] / ev[1])(sorted(abs(np.linalg.eigvals(np.diag([1.0, 3.0]) - s * np.eye(2))))) - 0.1, 1.0, 1.9)),
    ('na-u6-6-1', 0): (2.7, min(range(1, 201), key=lambda n: abs(solve(EULER, y_rk, 1.0, 1.0, 1 / n) - 2.7))),
    ('na-u6-6-2', 0): (1, root(lambda h: 1e4 * (math.exp(h) - solve(RK4, y_rk, 1.0, h, h)) - 1, 0.05, 1)),
    ('na-u6-6-3', 0): (-0.8, root(lambda h: stab(EULER, -50 * h).real + 0.8, 0.001, 0.06)),
    ('na-u6-6-4', 0): (0.01, root(lambda h: solve(HEUN, y_rk, 1.0, h, h) - solve(EULER, y_rk, 1.0, h, h) - 0.01, 0.01, 0.5)),
    ('na-u7-7-1', 0): (9 / 11, optimize.minimize_scalar(lambda a: rho(np.eye(2) - a * Aq), bounds=(0.01, 0.25), method='bounded', options={'xatol': 1e-10}).x),
    ('na-u7-7-2', 0): (0.96, root(lambda s: newton_sym(sp.diff(x - sp.log(x), x), s, 1)[1] - 0.96, 0.3, 0.98)),
    ('na-u7-7-3', 0): (0.4046, optimize.minimize_scalar(lambda a: fq(np.array([1.0, 1.0]) - a * gq11), bounds=(0, 0.25), method='bounded', options={'xatol': 1e-12}).x),
    ('na-u7-7-4', 0): (100, root(lambda k: count_linear((k - 1) / (k + 1)) - 100 + 0.5 if False else math.log(1e6) / -math.log((k - 1) / (k + 1)) - 100, 2, 60)),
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
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", score >= 0.9, f"grid {v:.6g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def picks(tid, comp, note, reasoned_items=()):
        for text, want in L[(tid, 1)]['options']:
            if text in reasoned_items:
                reason(tid, f'pick {text}', reasoned_items[text] == want)
            else:
                record(tid, f'pick {text}', comp[text] == want, note)

    def sorts(tid, comp, note, reasoned_items=()):
        bins = L[(tid, 1)]['bins']
        for text, b in L[(tid, 1)]['items']:
            if text in reasoned_items:
                reason(tid, f'sort {text} → {bins[b]}', reasoned_items[text] == b)
            else:
                record(tid, f'sort {text} → {bins[b]}', comp[text] == b, note)

    def matches(tid, comp, note, reasoned_items=()):
        pairs = L[(tid, 1)]['pairs']
        rights = [r_ for _, r_ in pairs]
        record(tid, 'match: right-hand values are distinct', len(set(rights)) == len(rights))
        for left, right in pairs:
            if left in reasoned_items:
                reason(tid, f'match {left} → {right}', reasoned_items[left] == right)
            else:
                record(tid, f'match {left} → {right}', comp[left] == right, note)

    def orders(tid, want):
        steps = L[(tid, 1)]['steps']
        for i, s in enumerate(steps):
            reason(tid, f'order step {i + 1}: {s}', want[i] == s)

    # 1.1
    rng = np.random.default_rng(1)
    vals = rng.standard_normal(1000)
    picks('na-u1-1-1', {
        '0.1 is not stored exactly': F(0.1) != F(1, 10),
        'Floating-point addition is commutative': all(a + b == b + a for a, b in zip(vals, vals[::-1])),
        'Every integer up to 2^53 is stored exactly': all(int(float(k)) == k for k in [2 ** 53, 2 ** 53 - 1, 2 ** 52 + 12345, 9007199254740991]) and float(2 ** 53 + 1) != 2 ** 53 + 1,
        'The gap between neighbouring floats grows with their size': bool(np.spacing(1e10) > np.spacing(1.0) > np.spacing(1e-10)),
        'Floating-point addition is associative': (0.1 + 0.2) + 0.3 == 0.1 + (0.2 + 0.3),
        'Machine epsilon is the smallest positive double': np.finfo(float).eps == np.nextafter(0, 1),
    }, 'tested in float64')
    # 1.2
    sorts('na-u1-1-2', {}, '', {'Cutting a Taylor series after three terms': 0, 'Using a finite step h in a difference quotient': 0, 'Stopping an infinite series after N terms': 0,
                                'Storing 0.1 in binary': 1, 'Subtracting two nearly equal 16-digit numbers': 1, 'Rounding each product to 53 bits': 1})
    # 1.3
    k = {
        'Evaluating √x at x = 4': kappa(sp.sqrt(x), 4), 'Evaluating e^x at x = 1': kappa(sp.exp(x), 1), 'Evaluating sin x at x = 0.5': kappa(sp.sin(x), sp.Rational(1, 2)),
        'Evaluating x − 1 at x = 1.0001': kappa(x - 1, sp.Rational(10001, 10000)), 'Evaluating tan x at x = 1.57': kappa(sp.tan(x), sp.Rational(157, 100)),
        'Solving the system with rows (1, 1) and (1, 1.0001)': np.linalg.cond([[1, 1], [1, 1.0001]]),
    }
    sorts('na-u1-1-3', {t: int(v > 100) for t, v in k.items()}, 'κ computed (SymPy, NumPy cond)')
    # 1.4
    a_, b_, da, db = sp.symbols('a b da db', positive=True)
    lin = lambda f, rel: sp.simplify((abs(sp.diff(f, a_)) * da + abs(sp.diff(f, b_)) * db) / (f if rel else 1))
    want = {'δx + δy': da + db, 'δx/|x| + δy/|y|': da / a_ + db / b_, '3δx/|x|': 3 * da / a_, 'δx/(2|x|)': da / (2 * a_), '5δx': 5 * da}
    got = {'x + y (absolute)': lin(a_ + b_, False), 'xy (relative)': lin(a_ * b_, True), 'x³ (relative)': lin(a_ ** 3, True), '√x (relative)': lin(sp.sqrt(a_), True), '5x (absolute)': lin(5 * a_, False)}
    matches('na-u1-1-4', {l_: next(r_ for r_, w in want.items() if sp.simplify(got[l_] - w) == 0) for l_ in got}, 'SymPy linearisation')
    # 2.1
    orders('na-u2-2-1', ['Check that f(a) and f(b) have opposite signs', 'Compute the midpoint m = (a + b)/2', 'Evaluate f(m)', 'Keep the half-interval whose ends still have opposite signs', 'Stop if the interval is shorter than the tolerance, otherwise repeat'])
    # 2.2
    def conv(g, guess):
        xs = root(lambda t: g(t) - t, guess - 0.05, guess + 0.05)
        d = (g(xs + 1e-6) - g(xs - 1e-6)) / 2e-6
        return int(abs(d) >= 1)
    sorts('na-u2-2-2', {
        'g(x) = cos x, near 0.739': conv(math.cos, 0.739), 'g(x) = 1 + 1/x, near 1.618': conv(lambda t: 1 + 1 / t, 1.618), 'g(x) = e^(−x), near 0.567': conv(lambda t: math.exp(-t), 0.567),
        'g(x) = 2.5x(1 − x), near 0.6': conv(lambda t: 2.5 * t * (1 - t), 0.6), 'g(x) = x², near 1': conv(lambda t: t * t, 1.0), 'g(x) = 3.5x(1 − x), near 5/7': conv(lambda t: 3.5 * t * (1 - t), 5 / 7),
        'g(x) = 2x − 1, near 1': conv(lambda t: 2 * t - 1, 1.0),
    }, '|g′| at the fixed point, by brentq and a difference quotient')
    # 2.3
    nq_ = newton_sym(x ** 2 - 2, 1.0, 4)
    e_ = [abs(v - math.sqrt(2)) for v in nq_]
    dbl = newton_sym((x - 1) ** 2, 2.0, 8)
    cyc = newton_sym(x ** 3 - 2 * x + 2, 0.0, 6)
    picks('na-u2-2-3', {
        'Near a simple root the error is roughly squared each step': all(0.1 < e_[i + 1] / e_[i] ** 2 < 1 for i in range(1, 3)),
        'At a double root it converges only linearly': abs((dbl[8] - 1) / (dbl[7] - 1) - 0.5) < 1e-9,
        'From x₀ = 0, Newton on x³ − 2x + 2 alternates between 0 and 1': cyc == [0.0, 1.0] * 3 + [0.0],
        'It converges from every starting point': not (cyc[-1] == cyc[-3] and abs(cyc[-1] ** 3 - 2 * cyc[-1] + 2) > 1),
        'It keeps the root bracketed like bisection': not all(v > math.sqrt(2) for v in newton_sym(x ** 2 - 2, 3.0, 5)),
    }, 'Newton runs', {'Each step needs the derivative f′': True})
    # 2.4
    s2 = lambda: mp.sqrt(2)
    orders_ = {
        'Bisection': '1 (rate ½)' if all(abs(w2 / w1 - 0.5) < 1e-12 for w1, w2 in zip(*(lambda ws: (ws[:-1], ws[1:]))([np.subtract(*reversed(bisect_mids(lambda t: t * t - 2, 1.0, 2.0, n)[1])) for n in range(1, 30)]))) else '?',
        'Secant method': '(1 + √5)/2' if abs(mp_order(lambda v: v[-1] - (v[-1] ** 2 - 2) * (v[-1] - v[-2]) / ((v[-1] ** 2 - 2) - (v[-2] ** 2 - 2)), [1, 2], s2) - 1.618) < 0.1 else '?',
        'Newton’s method': '2' if abs(mp_order(lambda v: v[-1] - (v[-1] ** 2 - 2) / (2 * v[-1]), 1, s2) - 2) < 0.05 else '?',
        'Halley’s method': '3' if abs(mp_order(lambda v: v[-1] - 2 * (v[-1] ** 2 - 2) * (2 * v[-1]) / (2 * (2 * v[-1]) ** 2 - (v[-1] ** 2 - 2) * 2), 1, s2) - 3) < 0.1 else '?',
    }
    matches('na-u2-2-4', orders_, 'orders measured from 400-digit runs on x² − 2')
    # 2.5
    seqs = {'0.1, 0.01, 0.001, 0.0001': [0.1, 0.01, 0.001], '0.5, 0.25, 0.125, 0.0625': [0.5, 0.25, 0.125], '0.1, 0.01, 0.0001, 10^(−8)': [0.01, 1e-4, 1e-8],
            '0.2, 0.04, 0.0016': [0.2, 0.04, 0.0016], '0.1, 0.001, 10^(−9)': [0.1, 0.001, 1e-9], '0.5, 0.125, 0.001953125': [0.5, 0.125, 0.001953125]}
    sorts('na-u2-2-5', {t: round(est_order(v)) - 1 for t, v in seqs.items()}, 'order formula on the last three errors')
    # 3.1
    nodes = np.array([0.1, 0.7, 1.3, 2.2])
    V = np.vander(nodes, increasing=True)
    cub = np.poly1d([2, -1, 0.5, 3])
    six = np.linspace(-1, 2, 6)
    p6 = np.polyfit(six, cub(six), 5)
    picks('na-u3-3-1', {
        'Through n + 1 points with distinct x there is exactly one polynomial of degree ≤ n': np.linalg.matrix_rank(V) == 4,
        'The Vandermonde matrix is invertible when the nodes are distinct': abs(np.linalg.det(V)) > 1e-8,
        'The interpolation error is zero at the nodes': bool(np.allclose(interpolate.BarycentricInterpolator(equi(8), RUNGE(equi(8)))(equi(8)), RUNGE(equi(8)))),
        'A cubic is reproduced exactly by interpolation at 4 or more nodes': bool(np.allclose(np.polyval(p6, [0.37, 1.91]), cub([0.37, 1.91]))),
        'Raising the degree on equispaced nodes always reduces the error': interp_err(RUNGE, equi(20)) < interp_err(RUNGE, equi(10)),
        'Two different cubics can pass through the same four points': np.linalg.matrix_rank(V) < 4,
    }, 'NumPy and SciPy')
    # 3.2
    t3 = divided([0, 1, 2, 3], [0, 1, 8, 27])
    matches('na-u3-3-2', {'f[0, 1]': str(t3[1][0]), 'f[1, 2]': str(t3[1][1]), 'f[2, 3]': str(t3[1][2]), 'f[0, 1, 2]': str(t3[2][0]), 'f[1, 2, 3]': str(t3[2][1])}, 'divided-difference table')
    # 3.3
    xs = np.array([0, 0.7, 1.5, 2.1, 3.0, 4.2])
    ys = np.random.default_rng(3).standard_normal(6)
    s = natural_spline(xs, ys)
    jump = lambda d: max(abs(s(k, d) - s(k - 1e-9, d)) for k in xs[1:-1])
    picks('na-u3-3-3', {
        'It passes through every data point': bool(np.allclose(s(xs), ys)),
        'Its first derivative is continuous': jump(1) < 1e-6,
        'Its second derivative is continuous': jump(2) < 1e-6,
        'Its second derivative is zero at both ends': abs(s(xs[0], 2)) < 1e-12 and abs(s(xs[-1], 2)) < 1e-12,
        'Its third derivative is continuous': jump(3) < 1e-6,
        'It is a single cubic over the whole range': bool(np.allclose(s.c[:, 0], s.c[:, -1])),
    }, 'SciPy natural CubicSpline on random data')
    # 3.4
    fs = {'Runge function, equispaced nodes': (RUNGE, equi), '1/(1 + 16x²), equispaced nodes': (lambda t: 1 / (1 + 16 * t * t), equi), 'Runge function, Chebyshev nodes': (RUNGE, cheb),
          'sin x, equispaced nodes': (np.sin, equi), 'e^x, Chebyshev nodes': (np.exp, cheb), '1/(1 + 16x²), Chebyshev nodes': (lambda t: 1 / (1 + 16 * t * t), cheb)}
    sorts('na-u3-3-4', {t: int(interp_err(f, nd(20)) < interp_err(f, nd(10))) for t, (f, nd) in fs.items()}, 'max error at degrees 10 and 20')
    # 4.1
    def label_ratio(rat):
        return min({'It halves': 2, 'It falls 4-fold': 4, 'It falls 16-fold': 16}.items(), key=lambda kv: abs(kv[1] - rat))[0]
    cubic2 = [abs((c(1.0 + h) - 2 * c(1.0) + c(1.0 - h)) / h ** 2 - 6 * 2 * 1.0 + 2 * 1) for h in (0.1, 0.05) for c in [np.poly1d([2, -1, 0.5, 3])]]
    matches('na-u4-4-1', {'Forward difference for f′': label_ratio(fd_ratio('fwd')), 'Central difference for f′': label_ratio(fd_ratio('cen')), 'Five-point central formula for f′': label_ratio(fd_ratio('five')),
                          'Second difference for f″ applied to a cubic': 'It stays zero' if max(cubic2) < 1e-9 else '?'}, 'measured on e^x at 0.3 and a cubic')
    # 4.2
    ints = {'1': (lambda t: np.ones_like(t), 2.0), 'x': (lambda t: t, 0.0), 'x²': (lambda t: t ** 2, 2 / 3), 'x³': (lambda t: t ** 3, 0.0), 'x⁴': (lambda t: t ** 4, 0.4), 'e^x': (np.exp, math.e - 1 / math.e)}
    picks('na-u4-4-2', {t: abs(simp(f, -1, 1, 2) - v) < 1e-14 for t, (f, v) in ints.items()}, 'SciPy simpson against exact integrals')
    # 4.3
    matches('na-u4-4-3', {'1 point (midpoint)': str(gauss_degree(1)), '2 points': str(gauss_degree(2)), '3 points': str(gauss_degree(3)), '4 points': str(gauss_degree(4))}, 'monomials tested with leggauss')
    # 4.4
    picks('na-u4-4-4', {'Applied once to trapezoidal values it gives Simpson’s rule': abs((4 * trap(np.cos, 0, 1, 8) - trap(np.cos, 0, 1, 4)) / 3 - simp(np.cos, 0, 1, 8)) < 1e-14},
          'SciPy trapezoid and simpson', {'It needs the order p of the leading error term': True, 'It combines approximations at two step sizes': True,
                                          'It fails to help if the error does not expand in powers of h': True, 'It reduces round-off error': False, 'It needs the exact answer': False})
    # 5.1
    def no_pivot_lu(A):
        A = np.array(A, dtype=float)
        try:
            with np.errstate(divide='raise', invalid='raise'):
                return A[1, 0] / A[0, 0]
        except FloatingPointError:
            return None
    P_, L_, U_ = linalg.lu(np.array([[2, 1, 1], [4, 3, 3], [8, 7, 9]], dtype=float))
    A5 = np.random.default_rng(5).standard_normal((5, 5)) + 5 * np.eye(5)
    b5 = np.ones(5)
    picks('na-u5-5-1', {
        'Partial pivoting keeps every multiplier at most 1 in size': all(np.max(np.abs(linalg.lu(np.random.default_rng(k).standard_normal((6, 6)))[1])) <= 1 + 1e-15 for k in range(20)),
        'Without row swaps, the matrix with rows (0, 1) and (1, 1) cannot be factored': no_pivot_lu([[0, 1], [1, 1]]) is None,
        'The determinant is the product of the pivots (up to the sign of the row swaps)': abs(abs(np.prod(np.diag(U_))) - abs(np.linalg.det([[2, 1, 1], [4, 3, 3], [8, 7, 9]]))) < 1e-12,
        'Pivoting changes the solution x': not np.allclose(linalg.lu_solve(linalg.lu_factor(A5), b5), np.linalg.inv(A5) @ b5),
        'Every invertible matrix has an LU factorisation without pivoting': no_pivot_lu([[0, 1], [1, 1]]) is not None,
    }, 'SciPy LU and a no-pivot attempt', {'Once A = LU is known, a new right-hand side costs about 2n² flops': True})
    # 5.2
    mats = {'Rows (4, 1), (1, 3)': [[4, 1], [1, 3]], 'Rows (2, 1), (1, 2)': [[2, 1], [1, 2]], 'Rows (5, 2, 1), (1, 4, 1), (2, 1, 6)': [[5, 2, 1], [1, 4, 1], [2, 1, 6]],
            'Rows (1, 2), (2, 1)': [[1, 2], [2, 1]], 'Rows (1, 3), (1, 1)': [[1, 3], [1, 1]], 'Rows (2, 3), (3, 2)': [[2, 3], [3, 2]]}
    sorts('na-u5-5-2', {t: int(rho(jacobi_matrix(m)) >= 1) for t, m in mats.items()}, 'spectral radius of the Jacobi matrix')
    # 5.3
    mats3 = {'Rows (2, 1), (1, 2)': [[2, 1], [1, 2]], 'Rows (4, 1), (2, 3)': [[4, 1], [2, 3]], 'Rows (3, 0), (0, −4)': [[3, 0], [0, -4]], 'Rows (6, 0), (0, 2)': [[6, 0], [0, 2]], 'Rows (1, 2), (3, 4)': [[1, 2], [3, 4]]}
    labels = {'3': 3, '5': 5, '−4': -4, '6': 6, '(5 + √33)/2': (5 + math.sqrt(33)) / 2}
    def dom(m):
        ev = np.linalg.eigvals(m).real
        v = ev[np.argmax(abs(ev))]
        return next(l_ for l_, w in labels.items() if abs(w - v) < 1e-9)
    matches('na-u5-5-3', {t: dom(m) for t, m in mats3.items()}, 'NumPy eigenvalues')
    # 6.1
    err = lambda h: abs(solve(EULER, y_rk, 1.0, 1.0, h) - math.e)
    loc = lambda h: abs(solve(EULER, y_rk, 1.0, h, h) - math.exp(h))
    picks('na-u6-6-1', {
        'Its global error is O(h)': abs(err(0.01) / err(0.005) - 2) < 0.05,
        'Its local error per step is O(h²)': abs(loc(0.01) / loc(0.005) - 4) < 0.05,
        'For y′ = −10y it is unstable when h > 0.2': abs(solve(EULER, lambda t, y: -10 * y, 1.0, 21 * 0.21, 0.21)) > 1 and abs(solve(EULER, lambda t, y: -10 * y, 1.0, 21 * 0.19, 0.19)) < 1,
        'It is exact for y′ = y': err(0.1) == 0,
        'Halving h quarters the global error': abs(err(0.01) / err(0.005) - 4) < 0.5,
    }, 'Euler runs', {'It evaluates f once per step': True})
    # 6.2
    def order_of(tab):
        return str(round(math.log2(rk_ratio(tab))))
    matches('na-u6-6-2', {'Euler’s method': order_of(EULER), 'Heun’s method': order_of(HEUN), 'Kutta’s third-order method': order_of(KUTTA3), 'Classical RK4': order_of(RK4)}, 'orders measured on y′ = y cos t')
    # 6.3
    stab_of = {'Explicit Euler, h = 0.01': abs(stab(EULER, -0.5)), 'Implicit Euler, h = 0.5': abs(1 / (1 + 25)), 'RK4, h = 0.05': abs(stab(RK4, -2.5)),
               'Trapezoidal rule, h = 1': abs((1 - 25) / (1 + 25)), 'Explicit Euler, h = 0.05': abs(stab(EULER, -2.5)), 'RK4, h = 0.06': abs(stab(RK4, -3.0))}
    sorts('na-u6-6-3', {t: int(v > 1) for t, v in stab_of.items()}, '|R(hλ)| with λ = −50')
    # 6.4
    orders('na-u6-6-4', ['Take a step with two methods of different order', 'Estimate the local error from their difference', 'Compare the estimate with the tolerance', 'Accept the step or reject it', 'Choose the next h from h(τ/err)^(1/(p+1))'])
    # 7.1
    As = [np.diag([1.0, 10.0]), np.array([[3.0, 1.0], [1.0, 2.0]])]
    picks('na-u7-7-1', {
        'It converges for every α between 0 and 2/λ_max': all(rho(np.eye(2) - a * A) < 1 for A in As for a in np.linspace(0.001, 2 / max(np.linalg.eigvalsh(A)) - 0.001, 50)),
        'A larger condition number means slower convergence': rho(np.eye(2) - 2 / 101 * np.diag([1.0, 100.0])) > rho(np.eye(2) - 2 / 11 * np.diag([1.0, 10.0])),
        'With a well-chosen fixed α it converges in one step for any A': min(rho(np.eye(2) - a * Aq) for a in np.linspace(0.001, 0.2, 2000)) < 1e-12,
        'It converges for α = 1 whatever A is': rho(np.eye(2) - 1 * Aq) < 1,
    }, 'spectral radius of I − αA', {'The negative gradient is the direction of steepest descent': True, 'Each step needs only the gradient': True})
    # 7.2
    sorts('na-u7-7-2', {'Minimises any positive definite quadratic in one step': 1 if np.allclose(np.array([5.0, -3.0]) - np.linalg.solve([[3, 1], [1, 2]], np.array([[3, 1], [1, 2]]) @ [5.0, -3.0]), 0) else 0,
                        'Converges quadratically near a minimiser': 1 if abs(mp_order(lambda v: 2 * v[-1] - v[-1] ** 2, mp.mpf('0.5'), 1) - 2) < 0.05 else 0},
          'Newton runs', {'Uses only first derivatives': 0, 'Its rate depends on the condition number': 0, 'Is cheap per step for millions of variables': 0, 'Needs the Hessian': 1})
    # 7.3
    orders('na-u7-7-3', ['Start with a trial step α = 1', 'Compute the trial point x + αp', 'Test the sufficient-decrease (Armijo) condition', 'If it fails, halve α and test again', 'Accept α and take the step'])
    # 7.4
    gd_ratios = [abs(v) for v in [gd(gq, [1, 1], 2 / 11, k)[0] for k in range(20, 23)]]
    newton_ord = mp_order(lambda v: 2 * v[-1] - v[-1] ** 2, mp.mpf('0.5'), 1)
    quart = [abs(gd(lambda v: 4 * v ** 3, [0.5], 0.1, k)[0]) for k in (1000, 2000, 4000)]
    matches('na-u7-7-4', {
        'Gradient descent, strongly convex f': 'Linear' if abs(gd_ratios[1] / gd_ratios[0] - 9 / 11) < 1e-9 else '?',
        'Newton’s method, positive definite Hessian': 'Quadratic' if abs(newton_ord - 2) < 0.05 else '?',
        'Gradient descent on x⁴ near 0': 'Sublinear' if quart[2] / quart[1] > 0.6 and quart[1] / quart[0] > 0.6 else '?',
    }, 'measured runs', {'BFGS quasi-Newton': 'Superlinear'})


# ------------------------------------------------------------ practicals

def practical_checks(pr):
    f = lambda t: t ** 3 - 2 * t - 5
    rt = root(f, 2, 3)
    for row in pr['race']:
        d = row['d']
        tol = 10.0 ** -d
        a, b, nb = 2.0, 3.0, 0
        while b - a > tol:
            m = (a + b) / 2
            if np.sign(f(m)) == np.sign(f(a)):
                a = m
            else:
                b = m
            nb += 1
        xs = newton_sym(x ** 3 - 2 * x - 5, 3.0, 12)
        nn = next(k for k in range(1, 13) if abs(xs[k] - xs[k - 1]) <= tol)
        ss = secant(f, 2.0, 3.0, 12)
        ns = next(k for k in range(1, 13) if abs(ss[k + 1] - ss[k]) <= tol)
        record('root-race', f'd = {d}: counts {row["bisect"]}, {row["newton"]}, {row["secant"]} rebuilt', (nb, nn, ns) == (row['bisect'], row['newton'], row['secant']), f'Python {nb}, {nn}, {ns}')
        record('root-race', f'd = {d}: bisection count is ⌈d log₂ 10⌉ = {math.ceil(d * math.log2(10))}, inside the chart range [0, 45]', row['bisect'] == math.ceil(d * math.log2(10)) and 0 <= row['bisect'] <= 45)
        record('root-race', f'd = {d}: all three final errors below 10^(−{d})', max(row['errB'], row['errN'], row['errS']) < tol and abs(rt - 2.0945514815423265) < 1e-15)
    grid = np.linspace(-1, 1, 1001)
    prev_e, prev_c = 0, 9
    for row in pr['runge']:
        n = row['n']
        e = interp_err(RUNGE, equi(n), grid)
        c = interp_err(RUNGE, cheb(n), grid)
        record('runge-nodes', f'n = {n}: errors {row["eq"]:.4f} and {row["cheb"]:.5f} match SciPy’s barycentric interpolator', abs(row['eq'] - e) < 1e-9 * max(1, e) and abs(row['cheb'] - c) < 1e-9, f'{e:.6f}, {c:.6f}')
        record('runge-nodes', f'n = {n}: equispaced error grows, Chebyshev error falls, inside the chart range [0, 16]', row['eq'] > prev_e and row['cheb'] < prev_c and 0 <= row['eq'] <= 16)
        prev_e, prev_c = row['eq'], row['cheb']
    ref = integrate.solve_ivp(lambda t, y: -50 * (y - np.cos(t)), (0, 1), [0.0], method='Radau', rtol=1e-12, atol=1e-14).y[0, -1]
    record('stiff-step', f'exact formula y(1) = {pr["stiffExact1"]:.10f} agrees with SciPy Radau', abs(pr['stiffExact1'] - ref) < 1e-9, f'{ref:.10f}')
    for row in pr['stiff']:
        h = row['h']
        n = round(1 / h)
        ye = yi = 0.0
        for k in range(n):
            t = k * h
            ye = ye + h * -50 * (ye - math.cos(t))
            yi = (yi + 50 * h * math.cos(t + h)) / (1 + 50 * h)
        record('stiff-step', f'h = {h}: explicit {row["explicit"]:.6g} and implicit {row["implicit"]:.8f} rebuilt', abs(ye - row['explicit']) < 1e-9 * max(1, abs(ye)) and abs(yi - row['implicit']) < 1e-12)
        stable = abs(1 - 50 * h) < 1
        record('stiff-step', f'h = {h}: explicit error {"small" if stable else "≥ 1"} as |1 − 50h| = {abs(1 - 50 * h):.2f} predicts; implicit error below 5 × 10⁻⁴; log₁₀ inside [−6, 4]',
               (row['errEx'] < 1e-3 if stable else row['errEx'] >= 1) and row['errIm'] < 5e-4 and -6 <= math.log10(row['errEx']) <= 4)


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
