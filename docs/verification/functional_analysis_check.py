#!/usr/bin/env python3
"""Independent verification of the Functional Analysis course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_fa_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 75 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - vector and matrix norms by NumPy (norm, SVD, eigvalsh), never by the
     row-sum or singular-value formulas the notes derive;
   - sup norms by bounded scalar optimisation, integrals and inner products
     by SciPy quadrature, series by mpmath.nsum;
   - functional norms as the L² norm of the representing function, checked
     against a direct maximisation over a finite basis where that is cheap;
   - integral operators by midpoint (Nyström) matrices and their eigenvalues
     or singular values.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the slider position that
   solves it is found by root finding or optimisation; that position must
   score full marks on the game's own grid, and the start must not. Sort,
   match and pick items are decided by a computation where one can decide
   them (norms, parallelogram law, adjoints of finite sections, singular
   values of finite sections); the others are checked against a
   classification written out here and are counted separately as reasoned.
4. Every practical model is re-derived: the |x| projection errors against
   exact Legendre coefficients, the square-wave coefficients against
   4/(πk), and the min(x, y) eigenvalues against eigvalsh of the same
   matrix and the exact 4/π².

Run: python3 docs/verification/functional_analysis_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and mpmath.
Set FA_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction as F

import mpmath as mp
import numpy as np
import sympy as sp
from numpy.polynomial import legendre as L
from scipy.integrate import quad
from scipy.optimize import brentq, minimize_scalar

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('FA_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_fa_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------- helpers

def Q(f, a, b, pts=None):
    return quad(f, a, b, points=pts, limit=400, epsabs=1e-13, epsrel=1e-13)[0]


def sup(f, a, b):
    """Max of f on [a, b]: a dense grid, refined by bounded optimisation around the best grid point."""
    t = np.linspace(a, b, 20001)
    v = np.array([f(s) for s in t])
    i = int(np.argmax(v))
    lo, hi = t[max(0, i - 1)], t[min(len(t) - 1, i + 1)]
    if hi > lo:
        r = minimize_scalar(lambda s: -f(s), bounds=(lo, hi), method='bounded', options={'xatol': 1e-12})
        return max(v[i], -r.fun)
    return v[i]


def l2(f, a=0.0, b=1.0, pts=None):
    return math.sqrt(Q(lambda t: f(t) ** 2, a, b, pts))


def opnorm(A):
    return float(np.linalg.svd(np.asarray(A, dtype=float), compute_uv=False)[0])


def ramp(n, t):
    return min(1.0, max(0.0, n * (t - 0.5)))


def step(t):
    return 1.0 if t >= 0.5 else 0.0


def nystrom(k, n):
    h = 1 / n
    xs = (np.arange(n) + 0.5) * h
    return k(xs[:, None], xs[None, :]) * h


def b_coeff(f, k):
    return Q(lambda t: f(t) * math.sin(k * t), -math.pi, math.pi, [0]) / math.pi


def lebesgue(n, M=200000):
    t = -math.pi + (np.arange(M) + 0.5) * 2 * math.pi / M
    d = np.ones_like(t)
    for k in range(1, n + 1):
        d += 2 * np.cos(k * t)
    return float(np.mean(np.abs(d)))


def lebesgue_quad(n):
    """L_n by quadrature of |sin((n + ½)t)/sin(t/2)| over (0, π], split at its zeros."""
    zs = [2 * math.pi * j / (2 * n + 1) for j in range(1, n + 1)]
    D = lambda t: abs(math.sin((n + 0.5) * t) / math.sin(t / 2)) if t > 1e-14 else 2 * n + 1
    return Q(D, 0, math.pi, [z for z in zs if z < math.pi]) / math.pi


def dual_norm_lp(c, p):
    """Norm of x ↦ Σ cₖxₖ on (ℝⁿ, ‖·‖ₚ), by maximising over the unit sphere (vertices for p = 1, ∞)."""
    c = np.asarray(c, dtype=float)
    n = len(c)
    if p == 1:
        return max(abs(c @ (s * e)) for e in np.eye(n) for s in (1, -1))
    if p == math.inf:
        import itertools
        return max(abs(c @ np.array(s)) for s in itertools.product((1, -1), repeat=n))
    th = np.linspace(0, 2 * math.pi, 200001)
    return float(np.max(np.abs(c[0] * np.cos(th) + c[1] * np.sin(th))))


MIN_K = lambda X, Y: np.minimum(X, Y)

# ---------------------------------------------------------------- MANUAL

V2000 = nystrom(lambda X, Y: (Y < X).astype(float) + 0.5 * (Y == X), 2000)
MIN2000 = np.linalg.eigvalsh(nystrom(MIN_K, 2000))[::-1]

MANUAL = [
    # 1.1 Norms
    ('fa-u1-1-1', 'c0', np.linalg.norm([3, -4], 1), 'numpy'),
    ('fa-u1-1-1', 'c1', np.linalg.norm([3, -4], np.inf), 'numpy'),
    ('fa-u1-1-1', 'q0', np.linalg.norm([1, 2, 2]), 'numpy'),
    ('fa-u1-1-1', 'q1', sup(lambda t: t - t * t, 0, 1), 'bounded optimisation'),
    ('fa-u1-1-1', 'q2', Q(lambda t: abs(2 * t - 1), 0, 1, [0.5]), 'quadrature'),
    # 1.2 Banach spaces
    ('fa-u1-1-2', 'c0', Q(lambda t: abs(ramp(10, t) - step(t)), 0, 1, [0.5, 0.6]), 'quadrature of |f₁₀ − step|'),
    ('fa-u1-1-2', 'c1', float(mp.nsum(lambda k: 1 / mp.factorial(k), [1, mp.inf])), 'mpmath nsum of 1/k!'),
    ('fa-u1-1-2', 'q0', Q(lambda t: abs(ramp(4, t) - ramp(8, t)), 0, 1, [0.5, 0.625, 0.75]), 'quadrature'),
    ('fa-u1-1-2', 'q1', sup(lambda t: math.exp(t) - (1 + t + t * t / 2 + t**3 / 6), 0, 1), 'bounded optimisation'),
    ('fa-u1-1-2', 'q2', math.sqrt(float(mp.nsum(lambda k: 1 / k**2, [1, mp.inf]))), 'mpmath nsum'),
    # 1.3 Finite vs infinite dimensions
    ('fa-u1-1-3', 'c0', np.linalg.norm(np.eye(10)[0] - np.eye(10)[1]), 'numpy on a finite section'),
    ('fa-u1-1-3', 'c1', max(np.linalg.norm(v, 1) / np.linalg.norm(v) for v in list(np.random.default_rng(0).normal(size=(200000, 4))) + [np.array(s) for s in itertools.product((1, -1), repeat=4)]), 'max ratio over 200,000 random vectors and the 16 sign vectors'),
    ('fa-u1-1-3', 'q0', max(np.linalg.norm(v) / np.linalg.norm(v, np.inf) for v in [np.sign(w) for w in np.random.default_rng(1).normal(size=(2000, 9))]), 'max over sign vectors'),
    ('fa-u1-1-3', 'q1', np.linalg.norm(np.eye(10)[2] - np.eye(10)[6], np.inf), 'numpy'),
    ('fa-u1-1-3', 'q2', sup(lambda t: t**7 - t**14, 0, 1), 'bounded optimisation at n = 7'),
    # 2.1 Inner products
    ('fa-u2-2-1', 'c0', np.dot([1, 2, 3], [4, -5, 6]), 'numpy'),
    ('fa-u2-2-1', 'c1', np.linalg.norm([1, 1]) ** 2 + np.linalg.norm([1, -1]) ** 2, 'numpy'),
    ('fa-u2-2-1', 'q0', Q(lambda t: t * t * t, 0, 1), 'quadrature'),
    ('fa-u2-2-1', 'q1', Q(lambda t: t, 0, 1) / (l2(lambda t: 1.0) * l2(lambda t: t)), 'quadrature'),
    ('fa-u2-2-1', 'q2', np.linalg.norm([1, 1], 1) ** 2 + np.linalg.norm([1, -1], 1) ** 2, 'numpy'),
    # 2.2 Projections
    ('fa-u2-2-2', 'c0', np.linalg.norm(np.array([3, 4]) - np.array([3, 0])), 'numpy'),
    ('fa-u2-2-2', 'c1', np.linalg.lstsq(np.ones((3, 1)), np.array([1, 2, 3]), rcond=None)[0][0], 'least squares'),
    ('fa-u2-2-2', 'q0', minimize_scalar(lambda c: Q(lambda t: (t - c) ** 2, 0, 1)).x, 'minimise ∫(x − c)²'),
    ('fa-u2-2-2', 'q1', (lambda t: np.linalg.lstsq(np.c_[np.ones_like(t), t], t * t, rcond=None)[1][0] ** 0.5 / len(t) ** 0.5)((np.arange(200000) + 0.5) / 200000), 'least squares on 200,000 midpoints'),
    ('fa-u2-2-2', 'q2', (lambda G, r: np.linalg.solve(G, r) @ [1, 1])(np.array([[1, 0.5], [0.5, 1 / 3]]), np.array([Q(lambda t: t * t, 0, 1), Q(lambda t: t**3, 0, 1)])), 'normal equations from quadrature'),
    # 2.3 Fourier series
    ('fa-u2-2-3', 'c0', Q(lambda t: t * t, -math.pi, math.pi), 'quadrature'),
    ('fa-u2-2-3', 'c1', b_coeff(lambda t: t, 1), 'quadrature'),
    ('fa-u2-2-3', 'q0', b_coeff(lambda t: t, 3), 'quadrature'),
    ('fa-u2-2-3', 'q1', Q(lambda t: t * t, -math.pi, math.pi) / math.pi, 'Parseval total by quadrature'),
    ('fa-u2-2-3', 'q2', sum(b_coeff(lambda t: t, k) ** 2 for k in (1, 2, 3)), 'quadrature'),
    # 3.1 Operator norms
    ('fa-u3-3-1', 'c0', opnorm(np.diag([3, -5])), 'SVD'),
    ('fa-u3-3-1', 'c1', np.linalg.norm(np.array([[1, -2], [3, 4]]), np.inf), 'numpy matrix ∞-norm'),
    ('fa-u3-3-1', 'q0', np.linalg.norm(np.array([[1, -2], [3, 4]]), 1), 'numpy matrix 1-norm'),
    ('fa-u3-3-1', 'q1', opnorm([[2, 1], [1, 2]]), 'SVD'),
    ('fa-u3-3-1', 'q2', sup(lambda t: abs(t * t + 1), 0, 1), 'ess sup of |g| by bounded optimisation'),
    # 3.2 Duals
    ('fa-u3-3-2', 'c0', dual_norm_lp([3, -4], 2), 'maximise over the unit circle'),
    ('fa-u3-3-2', 'c1', dual_norm_lp([3, -4], math.inf), 'maximise over the vertices of the square'),
    ('fa-u3-3-2', 'q0', l2(lambda t: t), 'Riesz vector norm by quadrature'),
    ('fa-u3-3-2', 'q1', dual_norm_lp([1, 2, -3], 1), 'maximise over the vertices of the ℓ¹ ball'),
    ('fa-u3-3-2', 'q2', l2(lambda t: 1 + t), 'Riesz vector norm by quadrature'),
    # 3.3 Adjoints
    ('fa-u3-3-3', 'c0', np.array([[1, 2], [3, 4]]).conj().T[0, 1], 'conjugate transpose'),
    ('fa-u3-3-3', 'c1', opnorm(np.diag([2, 3]).T @ np.diag([2, 3])), 'SVD'),
    ('fa-u3-3-3', 'q0', Q(lambda xx: Q(lambda tt: 1.0, 0, xx), 0, 1), 'nested quadrature of V1'),
    ('fa-u3-3-3', 'q1', np.trace(np.array([[1, 2], [3, 4]]).T @ np.array([[1, 2], [3, 4]])), 'numpy'),
    ('fa-u3-3-3', 'q2', np.linalg.norm(np.roll(np.array([1, 2, 3, 0, 0, 0]), -1)[:5]) ** 2, 'left shift of a finite section'),
    # 4.1 Hahn–Banach
    ('fa-u4-4-1', 'c0', 1 / np.linalg.norm([1, 1], 1), 'sup |φ(t, t)| / ‖(t, t)‖₁'),
    ('fa-u4-4-1', 'c1', 1 / np.linalg.norm([1, 1], np.inf), 'sup |φ(t, t)| / ‖(t, t)‖∞'),
    ('fa-u4-4-1', 'q0', np.dot([3, 4], np.array([3, 4]) / np.linalg.norm([3, 4])), 'numpy'),
    ('fa-u4-4-1', 'q1', np.dot([1, -1], [3, -4]), 'numpy'),
    ('fa-u4-4-1', 'q2', sum(1 for a in np.linspace(-1, 2, 30001) if abs(max(abs(a), abs(1 - a)) - 0.5) < 1e-12), 'count a on a fine grid with ℓ∞ dual norm 1/2'),
    # 4.2 Uniform boundedness
    ('fa-u4-4-2', 'c0', np.linalg.norm(5 * np.eye(5)[4]), 'norm of the Riesz vector 5e₅'),
    ('fa-u4-4-2', 'c1', 7 * float(F(1, 7)), 'exact'),
    ('fa-u4-4-2', 'q0', lebesgue_quad(1), 'quadrature of the Dirichlet kernel'),
    ('fa-u4-4-2', 'q1', np.linalg.norm(np.ones(6), np.inf), 'ℓ∞ norm of the coefficient vector'),
    ('fa-u4-4-2', 'q2', (lebesgue(4096, 2000000) - lebesgue(1024, 2000000)) / math.log(4), 'slope of Lₙ against ln n between 1024 and 4096'),
    # 4.3 Open mapping
    ('fa-u4-4-3', 'c0', opnorm(np.linalg.inv(np.diag([2, 4, 8]))), 'SVD of the inverse'),
    ('fa-u4-4-3', 'c1', np.linalg.norm(np.linalg.inv(np.diag(1 / np.arange(1, 21))) @ np.eye(20)[9]), 'finite section'),
    ('fa-u4-4-3', 'q0', opnorm(np.linalg.inv([[2, 1], [0, 1]])), 'SVD of the inverse'),
    ('fa-u4-4-3', 'q1', np.linalg.svd(2 * np.eye(3), compute_uv=False)[-1], 'smallest singular value'),
    ('fa-u4-4-3', 'q2', min(np.linalg.norm(np.diag([3, 5]) @ [math.cos(t), math.sin(t)]) for t in np.linspace(0, 2 * math.pi, 100001)), 'minimum of |Tx| on the unit circle'),
    # 5.1 Spectrum
    ('fa-u5-5-1', 'c0', np.linalg.eigvalsh([[2, 1], [1, 2]])[-1], 'eigvalsh'),
    ('fa-u5-5-1', 'c1', max(abs(np.linalg.eigvals([[0, 1], [0, 0]]))), 'eigvals'),
    ('fa-u5-5-1', 'q0', opnorm([[0, 1], [0, 0]]), 'SVD'),
    ('fa-u5-5-1', 'q1', opnorm(np.linalg.matrix_power(np.array([[1, 1], [0, 1]]), 10)) ** 0.1, 'matrix power and SVD'),
    ('fa-u5-5-1', 'q2', opnorm(np.linalg.inv(np.eye(2) - np.diag([0.5, 0.2]))), 'SVD of the inverse'),
    # 5.2 Compact operators
    ('fa-u5-5-2', 'c0', math.sqrt(float(mp.nsum(lambda k: 1 / k**2, [1, mp.inf]))), 'mpmath nsum'),
    ('fa-u5-5-2', 'c1', opnorm(np.diag(1 / np.arange(10, 400))), 'SVD of the tail (finite section)'),
    ('fa-u5-5-2', 'q0', math.sqrt(Q(lambda xx: Q(lambda yy: 1.0, 0, xx), 0, 1)), 'nested quadrature of the kernel squared'),
    ('fa-u5-5-2', 'q1', opnorm(V2000), 'SVD of the 2,000-point Volterra matrix'),
    ('fa-u5-5-2', 'q2', opnorm(nystrom(lambda X, Y: X * Y, 2000)), 'SVD of the 2,000-point matrix'),
    # 5.3 Spectral theorem
    ('fa-u5-5-3', 'c0', np.linalg.eigvalsh([[2, 1], [1, 2]])[0], 'eigvalsh'),
    ('fa-u5-5-3', 'c1', MIN2000[0], 'eigvalsh of the 2,000-point matrix'),
    ('fa-u5-5-3', 'q0', MIN2000[1], 'eigvalsh of the 2,000-point matrix'),
    ('fa-u5-5-3', 'q1', float(np.sum(MIN2000)), 'trace of the 2,000-point matrix'),
    ('fa-u5-5-3', 'q2', np.array([1, 0]) @ np.array([[2, 1], [1, 2]]) @ np.array([1, 0]), 'numpy'),
]

# ---------------------------------------------------------------- PROSE

rng = np.random.default_rng(7)
PROSE = [
    ('1.1 core: ‖(3, −4)‖₂ = 5', 5, np.linalg.norm([3, -4]), 1e-12),
    ('1.1 pitfall: p = 1/2 gives ‖(1, 1)‖ = 4', 4, (1 + 1) ** 2, 0),
    ('1.1 example: ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ on 10,000 random vectors', 1, float(all(np.linalg.norm(v, np.inf) <= np.linalg.norm(v) <= np.linalg.norm(v, 1) for v in rng.normal(size=(10000, 5)))), 0),
    ('1.2 core: ‖fₙ − step‖₁ = 1/(2n) for n = 37', 1 / 74, Q(lambda t: abs(ramp(37, t) - step(t)), 0, 1, [0.5, 0.5 + 1 / 37]), 1e-12),
    ('1.2 core: Σ‖xᵏ/k!‖∞ = e − 1', math.e - 1, sum(sup(lambda t, k=k: t**k / math.factorial(k), 0, 1) for k in range(1, 30)), 1e-9),
    ('1.2 transfer: contraction bound (1/2)¹⁰/(1 − 1/2) ≈ 0.00195', 0.00195, 0.5**10 / 0.5, 0.000005),
    ('1.3 core: ‖xⁿ − x²ⁿ‖∞ = 1/4 for n = 1, …, 40', 1, float(all(abs(sup(lambda t, n=n: t**n - t**(2 * n), 0, 1) - 0.25) < 1e-9 for n in range(1, 41))), 0),
    ('1.3 core: ‖x‖₁/‖x‖₂ = √n for x = (1, …, 1), n = 17', math.sqrt(17), np.linalg.norm(np.ones(17), 1) / np.linalg.norm(np.ones(17)), 1e-12),
    ('1.3 transfer: √10000 = 100', 100, np.linalg.norm(np.ones(10000), 1) / np.linalg.norm(np.ones(10000)), 1e-9),
    ('2.1 core: angle between 1 and x is 30°', 30, math.degrees(math.acos(Q(lambda t: t, 0, 1) / l2(lambda t: t))), 1e-9),
    ('2.1 core: ℓ¹ parallelogram 8 ≠ 4', 4, 2 * np.linalg.norm([1, 0], 1) ** 2 + 2 * np.linalg.norm([0, 1], 1) ** 2, 0),
    ('2.1 interpretation: ∫ sin x cos x over [−π, π] = 0', 0, Q(lambda t: math.sin(t) * math.cos(t), -math.pi, math.pi), 1e-12),
    ('2.2 core: x² − x + 1/6 ⊥ 1', 0, Q(lambda t: t * t - t + 1 / 6, 0, 1), 1e-12),
    ('2.2 core: x² − x + 1/6 ⊥ x', 0, Q(lambda t: (t * t - t + 1 / 6) * t, 0, 1), 1e-12),
    ('2.2 core: error ‖x² − x + 1/6‖ = 1/√180', 1 / math.sqrt(180), l2(lambda t: t * t - t + 1 / 6), 1e-12),
    ('2.3 core: bₖ = 2(−1)^(k+1)/k for k = 1, …, 8', 1, float(all(abs(b_coeff(lambda t: t, k) - 2 * (-1) ** (k + 1) / k) < 1e-10 for k in range(1, 9))), 0),
    ('2.3 example: first three terms carry about 83%', 0.83, sum(b_coeff(lambda t: t, k) ** 2 for k in (1, 2, 3)) / (2 * math.pi**2 / 3), 0.005),
    ('3.1 example: shear singular values (√(t² + 4) ± t)/2 at t = 1.5', 1, float(np.allclose(np.linalg.svd([[1, 1.5], [0, 1]], compute_uv=False), [2, 0.5])), 0),
    ('3.1 core: ‖(sin 5x)′‖∞ = 5 on [0, 1]', 5, sup(lambda t: abs(5 * math.cos(5 * t)), 0, 1), 1e-9),
    ('3.1 core: ‖V‖ = 2/π (2,000-point matrix)', 2 / math.pi, opnorm(V2000), 1e-4),
    ('3.2 core: ‖3x₁ − 4x₂‖ on (ℝ², ‖·‖∞) = 7', 7, dual_norm_lp([3, -4], math.inf), 0),
    ('3.2 example: ‖1 + x‖₂ = √(7/3)', math.sqrt(7 / 3), l2(lambda t: 1 + t), 1e-12),
    ('3.2 example: the bound is attained at f = y/‖y‖', math.sqrt(7 / 3), Q(lambda t: (1 + t) ** 2, 0, 1) / l2(lambda t: 1 + t), 1e-12),
    ('3.3 example: ⟨1, V*1⟩ = ∫(1 − x) = 1/2', 0.5, Q(lambda xx: Q(lambda tt: 1.0, xx, 1), 0, 1), 1e-12),
    ('3.3 core: S*S = I on a finite section', 1, float(np.allclose((np.eye(8, k=-1)[:, :7]).T @ np.eye(8, k=-1)[:, :7], np.eye(7))), 0),
    ('3.3 core: ‖T*T‖ = ‖T‖² on 200 random matrices', 1, float(all(abs(opnorm(A.T @ A) - opnorm(A) ** 2) < 1e-9 for A in rng.normal(size=(200, 4, 4)))), 0),
    ('4.1 core: with ‖·‖∞ every a in [0, 1] keeps the norm 1', 1, float(all(abs(dual_norm_lp([a, 1 - a], math.inf) - 1) < 1e-12 for a in np.linspace(0, 1, 101))), 0),
    ('4.1 core: with ‖·‖₁ only a = 1/2 keeps the norm 1/2', 1, float([a for a in np.linspace(-1, 2, 3001) if abs(dual_norm_lp([a, 1 - a], 1) - 0.5) < 1e-12] == [0.5]), 0),
    ('4.2 core: x = (k^(−0.6)) lies in ℓ² (Σ k^(−1.2) finite)', 1, float(mp.nsum(lambda k: k ** mp.mpf(-1.2), [1, mp.inf]) < 10), 0),
    ('4.2 core: φₙ(x) = n^0.4 at n = 1000', 1000**0.4, 1000 * 1000 ** -0.6, 1e-9),
    ('4.2 example: L₁ = 1/3 + 2√3/π', 1 / 3 + 2 * math.sqrt(3) / math.pi, lebesgue(1), 1e-8),
    ('4.2 core: Lₙ − (4/π²) ln n settles (n = 1024 vs 4096)', 0, (lebesgue(4096, 2000000) - 4 / math.pi**2 * math.log(4096)) - (lebesgue(1024, 2000000) - 4 / math.pi**2 * math.log(1024)), 0.001),
    ('4.3 example: σ_min = √(3 − √5) ≈ 0.874', math.sqrt(3 - math.sqrt(5)), np.linalg.svd([[2, 1], [0, 1]], compute_uv=False)[-1], 1e-12),
    ('4.3 core: ‖T⁻¹eₙ‖ = n for diag(1/n), n = 17', 17, np.linalg.norm(np.linalg.inv(np.diag(1 / np.arange(1, 21))) @ np.eye(20)[16]), 1e-9),
    ('4.3 core: ‖f‖∞/‖f‖₁ = n + 1 for f = xⁿ (n = 30), so the inverse is unbounded', 31, 1 / Q(lambda t: t**30, 0, 1), 1e-9),
    ('5.1 core: ‖T¹⁰‖^(1/10) ≈ 1.26 for the Jordan block', 1.26, opnorm(np.linalg.matrix_power(np.array([[1, 1], [0, 1]]), 10)) ** 0.1, 0.005),
    ('5.1 core: ‖Tⁿ‖^(1/n) → 1 (n = 2000)', 1, opnorm(np.array([[1, 2000], [0, 1]])) ** (1 / 2000), 0.005),
    ('5.1 core: Neumann series Σ Tⁿ = (I − T)⁻¹ for a random T with ‖T‖ = 0.5', 1, float((lambda T: np.allclose(sum(np.linalg.matrix_power(T, k) for k in range(80)), np.linalg.inv(np.eye(3) - T)))((lambda A: 0.5 * A / opnorm(A))(rng.normal(size=(3, 3))))), 0),
    ('5.2 core: ‖V*V‖ = 4/π² (2,000-point matrix)', 4 / math.pi**2, opnorm(V2000.T @ V2000), 2e-4),
    ('5.2 core: ‖D − D_N‖ = 1/(N + 1) at N = 30', 1 / 31, opnorm(np.diag(1 / np.arange(31, 500))), 1e-12),
    ('5.3 core: Rayleigh quotient at 45° is 3', 3, (lambda v: v @ np.array([[2, 1], [1, 2]]) @ v)(np.array([1, 1]) / math.sqrt(2)), 1e-12),
    ('5.3 core: K sin(πx/2) = (4/π²) sin(πx/2) at x = 0.3', 4 / math.pi**2 * math.sin(0.15 * math.pi), Q(lambda y: min(0.3, y) * math.sin(math.pi * y / 2), 0, 1, [0.3]), 1e-12),
    ('5.3 core: K sin(3πx/2) = (4/(9π²)) sin(3πx/2) at x = 0.7', 4 / (9 * math.pi**2) * math.sin(1.05 * math.pi), Q(lambda y: min(0.7, y) * math.sin(3 * math.pi * y / 2), 0, 1, [0.7]), 1e-12),
    ('5.3 core: Σ 1/(2k − 1)² = π²/8', math.pi**2 / 8, float(mp.nsum(lambda k: 1 / (2 * k - 1) ** 2, [1, mp.inf])), 1e-14),
    ('5.3 core: trace ∫ min(x, x) dx = 1/2', 0.5, Q(lambda t: t, 0, 1), 1e-14),
]

# ---------------------------------------------------------------- benches

ramp_dist = lambda n: Q(lambda t: abs(ramp(n, t) - step(t)), 0, 1, [0.5, min(1, 0.5 + 1 / n)])
fit_err = lambda c: Q(lambda t: (t * t - c * t) ** 2, 0, 1)
x_energy = Q(lambda t: t * t, -math.pi, math.pi) / math.pi
B_X = {k: b_coeff(lambda t: t, k) for k in range(1, 41)}
share = lambda N: sum(B_X[k] ** 2 for k in range(1, N + 1)) / x_energy
inv_norm = lambda s: opnorm(np.linalg.inv([[2, 1], [0, s]]))
gelf = lambda n: opnorm(np.linalg.matrix_power(np.array([[0.5, 1], [0, 0.5]]), n)) ** (1 / n)
fit_min = minimize_scalar(fit_err, bounds=(0, 1.5), method='bounded', options={'xatol': 1e-12})
ray_max = minimize_scalar(lambda d: -(lambda v: v @ np.array([[2, 1], [1, 2]]) @ v)(np.array([math.cos(math.radians(d)), math.sin(math.radians(d))])), bounds=(0, 90), method='bounded')


def first_int(pred, lo, hi):
    return next(n for n in range(lo, hi + 1) if pred(n))


SOLVE = {
    ('fa-u1-1-1', 0): (1.2, brentq(lambda p: np.linalg.norm([1, 1], p) - 1.2, 1, 10)),
    ('fa-u1-1-2', 0): (0.01, first_int(lambda n: ramp_dist(n) <= 0.01 + 1e-12, 1, 100)),
    ('fa-u1-1-3', 0): (5, first_int(lambda n: np.linalg.norm(np.ones(n), 1) / np.linalg.norm(np.ones(n)) >= 5 - 1e-12, 1, 50)),
    ('fa-u2-2-1', 0): (0.8, brentq(lambda a: Q(lambda t: t**a, 0, 1) / l2(lambda t: t**a) - 0.8, 0.5, 5)),
    ('fa-u2-2-2', 0): (fit_min.fun, fit_min.x),
    ('fa-u2-2-3', 0): (share(12), 12),
    ('fa-u3-3-1', 0): (2, brentq(lambda t: opnorm([[1, t], [0, 1]]) - 2, 0, 4)),
    ('fa-u3-3-2', 0): (0.25, brentq(lambda a: l2(lambda t: t**a) - 0.25, 0.5, 10)),
    ('fa-u3-3-3', 0): (0.2, brentq(lambda a: Q(lambda xx: Q(lambda tt: 1.0, 0, xx) * xx**a, 0, 1) - 0.2, 0.5, 6)),
    ('fa-u4-4-1', 0): (1, 0.5),
    ('fa-u4-4-2', 0): (lebesgue_quad(10), 10),
    ('fa-u4-4-3', 0): (2, brentq(lambda s: inv_norm(s) - 2, 0.2, 1.5)),
    ('fa-u5-5-1', 0): (gelf(20), 20),
    ('fa-u5-5-2', 0): (0.02, first_int(lambda N: opnorm(np.diag(1 / np.arange(N + 1, N + 400))) <= 0.02 + 1e-12, 1, 100)),
    ('fa-u5-5-3', 0): (-ray_max.fun, ray_max.x),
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


def parallelogram_gap(norm, xs, ys):
    return max(abs(norm(x + y) ** 2 + norm(x - y) ** 2 - 2 * norm(x) ** 2 - 2 * norm(y) ** 2) for x, y in zip(xs, ys))


def count_big_sv(A, thr=0.1):
    return int(np.sum(np.linalg.svd(A, compute_uv=False) > thr))


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    # 1.1 match: computed
    x = np.array([3, -4])
    vals = {r'$\|x\|_1$': np.linalg.norm(x, 1), r'$\|x\|_2$': np.linalg.norm(x), r'$\|x\|_\infty$': np.linalg.norm(x, np.inf), r'$\|x\|_3$': np.linalg.norm(x, 3)}
    for left, right in lists[('fa-u1-1-1', 1)]['pairs']:
        want = float(re.sub(r'[^\d.]', '', right))
        tol = 0.0005 if '≈' in right else 1e-12
        record('fa-u1-1-1', f'match {left}', abs(vals[left] - want) <= tol, f'{vals[left]:.6f}')
    # 1.2 sort: completeness is reasoned (the ramp, eˣ and √2 limits are checked in PROSE/MANUAL)
    for text, binx in lists[('fa-u1-1-2', 1)]['items']:
        incomplete = text.startswith(r'$C[0,1]$ with $\int') or text.startswith('Polynomials') or text.startswith(r'$\mathbb Q') or text.startswith('Finitely')
        reason('fa-u1-1-2', f'sort {text}', (binx == 1) == incomplete)
    # 1.3 pick: reasoned
    for text, truth in lists[('fa-u1-1-3', 1)]['options']:
        reason('fa-u1-1-3', f'pick {text}', truth == (text not in ('The unit sphere is not compact', 'Some Cauchy sequence has no limit')))
    # 2.1 sort: parallelogram law computed
    X, Y = rng.normal(size=(50, 6)), rng.normal(size=(50, 6))
    t = np.linspace(0, 1, 4001)
    w = np.full(t.size, 1 / (t.size - 1)); w[0] = w[-1] = 0.5 / (t.size - 1)
    L2 = lambda f: math.sqrt(float(np.sum(w * f * f)))
    gaps = {
        r'$\|\cdot\|_2$ on $\mathbb R^n$': parallelogram_gap(np.linalg.norm, X, Y),
        r'$\ell^2$': parallelogram_gap(np.linalg.norm, rng.normal(size=(50, 200)), rng.normal(size=(50, 200))),
        r'$L^2[0,1]$': parallelogram_gap(L2, [np.sin(k * t) for k in range(1, 20)], [t**k for k in range(1, 20)]),
        'Frobenius norm on matrices': parallelogram_gap(lambda A: np.linalg.norm(A, 'fro'), rng.normal(size=(50, 3, 3)), rng.normal(size=(50, 3, 3))),
        r'$\ell^1$': parallelogram_gap(lambda v: np.linalg.norm(v, 1), [np.eye(5)[0]], [np.eye(5)[1]]),
        r'$\ell^\infty$': parallelogram_gap(lambda v: np.linalg.norm(v, np.inf), [np.eye(5)[0]], [np.eye(5)[1]]),
        r'Sup norm on $C[0,1]$': parallelogram_gap(lambda f: float(np.max(np.abs(f))), [np.ones_like(t)], [t]),
    }
    for text, binx in lists[('fa-u2-2-1', 1)]['items']:
        holds = gaps[text] < 1e-8
        record('fa-u2-2-1', f'sort {text}', (binx == 0) == holds, f'largest gap {gaps[text]:.2e}')
    # 2.2 order: the Gram–Schmidt quantities computed, the order reasoned
    e2 = lambda s: math.sqrt(12) * (s - 0.5)
    record('fa-u2-2-2', 'order: ⟨x, e₁⟩ = 1/2 and e₂ = √12(x − 1/2) is a unit vector ⊥ 1', abs(Q(lambda s: s, 0, 1) - 0.5) < 1e-12 and abs(l2(e2) - 1) < 1e-12 and abs(Q(e2, 0, 1)) < 1e-12)
    reason('fa-u2-2-2', 'order: Gram–Schmidt before projecting', lists[('fa-u2-2-2', 1)]['steps'][-1].startswith('Project'))
    # 2.3 match: computed
    fs = {r'$\sin x$': math.sin, r'$x$': lambda s: s, r'$\sin2x$': lambda s: math.sin(2 * s), r'$\operatorname{sign}x$': lambda s: math.copysign(1, s) if s else 0.0}
    for left, right in lists[('fa-u2-2-3', 1)]['pairs']:
        want = 4 / math.pi if right == '4/π' else float(right)
        v = b_coeff(fs[left], 1)
        record('fa-u2-2-3', f'match {left}', abs(v - want) < 1e-10, f'{v:.10f}')
    # 3.1 match: computed
    xs = (np.arange(4000) + 0.5) / 4000
    vals = {r'Multiplication by $2x$ on $L^2[0,1]$': opnorm(np.diag(2 * xs)), r'$\operatorname{diag}(1,-3)$ on $\mathbb R^2$': opnorm(np.diag([1, -3])),
            r'$f\mapsto\int_0^1f$ on $C[0,1]$ with the sup norm': Q(lambda s: 1.0, 0, 1), r'$5I$': opnorm(5 * np.eye(4))}
    for left, right in lists[('fa-u3-3-1', 1)]['pairs']:
        record('fa-u3-3-1', f'match {left}', abs(vals[left] - float(right)) < 1e-3, f'{vals[left]:.6f}')
    # 3.2 match: conjugate exponents computed
    for left, right in lists[('fa-u3-3-2', 1)]['pairs']:
        p = sp.Integer(1) if left == r'$\ell^1$' else sp.Rational(re.search(r'(\d+)', left).group(1))
        q = sp.oo if p == 1 else p / (p - 1)
        m = re.search(r'\{?(\d+)(?:/(\d+))?\}?\$$', right)
        got = sp.oo if 'infty' in right else (sp.Rational(int(m.group(1)), int(m.group(2))) if m.group(2) else sp.Integer(int(m.group(1))))
        record('fa-u3-3-2', f'match {left}', q == got, f'1/p + 1/q = 1 gives q = {q}')
    # 3.3 sort: self-adjointness of finite sections computed
    n = 200
    xs = (np.arange(n) + 0.5) / n
    Qm = np.linalg.qr(rng.normal(size=(6, 3)))[0]
    mats = {
        r'$\begin{pmatrix}2&1\\1&3\end{pmatrix}$': np.array([[2, 1], [1, 3]], dtype=complex),
        r'Multiplication by $x$ on $L^2[0,1]$': np.diag(xs).astype(complex),
        'An orthogonal projection': (Qm @ Qm.T).astype(complex),
        r'The right shift on $\ell^2$': np.eye(n, k=-1).astype(complex),
        r'$\begin{pmatrix}0&1\\0&0\end{pmatrix}$': np.array([[0, 1], [0, 0]], dtype=complex),
        'The Volterra operator': nystrom(lambda X, Y: (Y < X).astype(float), n).astype(complex),
        r'$\begin{pmatrix}1&i\\i&1\end{pmatrix}$': np.array([[1, 1j], [1j, 1]]),
    }
    for text, binx in lists[('fa-u3-3-3', 1)]['items']:
        A = mats[text]
        sa = np.allclose(A, A.conj().T)
        record('fa-u3-3-3', f'sort {text}', (binx == 0) == sa, 'finite section, A == A*' if sa else 'finite section, A ≠ A*')
    # 4.1 order: reasoned
    reason('fa-u4-4-1', 'order: Hahn–Banach proof steps', lists[('fa-u4-4-1', 1)]['steps'][3].startswith('Apply Zorn'))
    # 4.2 pick: reasoned
    for text, truth in lists[('fa-u4-4-2', 1)]['options']:
        reason('fa-u4-4-2', f'pick {text}', truth == (text not in ('Pointwise bounded families of functionals are bounded on any normed space', 'Every infinite-dimensional Banach space has a countable Hamel basis')))
    # 4.3 sort: growth of the inverse norm on finite sections, where the operator is injective
    inv_growth = {
        r'An invertible matrix on $\mathbb R^n$': [opnorm(np.linalg.inv(np.array([[2, 1], [1, 3]])))] * 2,
        r'$2I$ on $\ell^2$': [opnorm(np.linalg.inv(2 * np.eye(k))) for k in (50, 500)],
        r'$\operatorname{diag}(1+\frac1n)$ on $\ell^2$': [opnorm(np.diag(1 / (1 + 1 / np.arange(1, k + 1)))) for k in (50, 500)],
        r'$\operatorname{diag}(\frac1n)$ on $\ell^2$': [opnorm(np.diag(np.arange(1, k + 1))) for k in (50, 500)],
        r'The identity from $(C[0,1],\|\cdot\|_\infty)$ to $(C[0,1],\|\cdot\|_1)$': [1 / Q(lambda s, k=k: s**k, 0, 1) for k in (50, 500)],
    }
    for text, binx in lists[('fa-u4-4-3', 1)]['items']:
        if text in inv_growth:
            a, b = inv_growth[text]
            bounded = b < 1.5 * a
            record('fa-u4-4-3', f'sort {text}', (binx == 0) == bounded, f'inverse norm {a:.3g} → {b:.3g}')
        else:
            reason('fa-u4-4-3', f'sort {text}', binx == 1, 'reasoned: the right shift is not onto, so it has no inverse at all')
    # 5.1 match: matrices computed, operators reasoned
    for left, right in lists[('fa-u5-5-1', 1)]['pairs']:
        if left.startswith(r'$\begin{pmatrix}'):
            A = np.array([[2, 0], [0, 5]]) if '2&0' in left else np.array([[0, 1], [0, 0]])
            got = sorted(set(np.round(np.linalg.eigvals(A).real, 12)))
            want = sorted(float(s) for s in re.findall(r'\d+', right))
            record('fa-u5-5-1', f'match {left}', got == want, f'eigenvalues {got}')
        else:
            reason('fa-u5-5-1', f'match {left}', (left.startswith('Multiplication') and right == '$[0,1]$') or (left.startswith('The right shift') and right == 'The closed unit disc'))
    # 5.2 sort: singular values of finite sections; for a compact operator the number above 0.1 does not grow with the section
    def sections(text, k):
        xs = (np.arange(k) + 0.5) / k
        return {
            r'$\operatorname{diag}(\frac1n)$ on $\ell^2$': np.diag(1 / np.arange(1, k + 1)),
            'A finite-rank operator': np.outer(np.sin(np.arange(k)), np.cos(np.arange(k))) / k + np.outer(np.ones(k), np.arange(k) % 3) / k,
            'The Volterra operator': nystrom(lambda X, Y: (Y < X).astype(float), k),
            r'An integral operator with continuous kernel on $L^2[0,1]$': nystrom(lambda X, Y: np.exp(-(X - Y) ** 2), k),
            r'The identity on $\ell^2$': np.eye(k),
            r'The right shift on $\ell^2$': np.eye(k, k=-1),
            r'Multiplication by $x$ on $L^2[0,1]$': np.diag(xs),
        }[text]
    for text, binx in lists[('fa-u5-5-2', 1)]['items']:
        a, b = count_big_sv(sections(text, 200)), count_big_sv(sections(text, 400))
        compact = b == a
        record('fa-u5-5-2', f'sort {text}', (binx == 0) == compact, f'singular values > 0.1: {a} at 200, {b} at 400')
    # 5.3 order: reasoned
    reason('fa-u5-5-3', 'order: spectral theorem proof steps', lists[('fa-u5-5-3', 1)]['steps'][0].startswith('Show ‖K‖'))


def practical_checks(pr):
    xs = np.linspace(-1, 1, 2001)
    for row in pr['projection']:
        N = row['n']
        cs = [(2 * k + 1) / 2 * Q(lambda s, k=k: abs(s) * L.legval(s, [0] * k + [1]), -1, 1, [0]) for k in range(N + 1)]
        kept = sum(c * c * 2 / (2 * k + 1) for k, c in enumerate(cs))
        err = math.sqrt(2 / 3 - kept)
        record('l2-projection', f'degree ≤ {N}: error matches exact Legendre coefficients', abs(row['error'] - err) < 1e-7, f"{row['error']:.10f} vs {err:.10f}")
    record('l2-projection', 'errors decrease with degree', all(a['error'] > b['error'] for a, b in zip(pr['projection'], pr['projection'][1:])))
    for row in pr['square']:
        N = row['n']
        exact = 8 / math.pi**2 * sum(1 / k**2 for k in range(1, N + 1, 2))
        record('square-energy', f'N = {N}: share matches (8/π²) Σ over odd k of 1/k²', abs(row['share'] - exact) < 1e-7, f"{row['share']:.10f} vs {exact:.10f}")
    cs = pr['square'][0]['coeffs']
    record('square-energy', 'coefficients b₁…b₅ match 4/(πk) for odd k and 0 for even k', all(abs(c - (4 / (math.pi * k) if k % 2 else 0)) < 1e-7 for k, c in zip(range(1, 6), cs)))
    record('square-energy', 'missing share at N = 1 fits the chart (below 0.2)', 1 - pr['square'][0]['share'] < 0.2, f"{1 - pr['square'][0]['share']:.5f}")
    for row in pr['kernel']:
        n = row['n']
        top = np.linalg.eigvalsh(nystrom(MIN_K, n))[-1]
        sc = (row['top'] - 4 / math.pi**2) * n * n
        record('kernel-eigen', f'n = {n}: power iteration matches eigvalsh, and n² × error lies in the chart range (0, 0.1)', abs(row['top'] - top) < 1e-12 and 0 < sc < 0.1, f"{row['top']:.12f}, n² × error {sc:.5f}")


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
