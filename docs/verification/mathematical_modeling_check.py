#!/usr/bin/env python3
"""Independent verification of the Mathematical Modeling course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_mod_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - differential equations integrated numerically with SciPy's solve_ivp
     instead of read from their closed forms;
   - fixed points, equilibria and stability from SymPy (solve, diff);
   - eigenvalues, traces and determinants with NumPy;
   - dimensionless groups as the null space of a dimension matrix;
   - extinction probabilities as the smallest root of the offspring
     generating-function equation;
   - Rule 90 and the Game of Life run as automata;
   - least squares with NumPy's polyfit, AIC from its definition.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value
   (the logistic map, the seeded Park–Miller random walks and birth–death
   runs), and compared with theory: the periods and Lyapunov exponents of
   the stable cycles, √n for the walks, and the exact gambler's-ruin
   probability for the birth–death processes.

Run: python3 docs/verification/mathematical_modeling_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set MOD_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from itertools import product

import numpy as np
import sympy as sp
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('MOD_QUIET'))
results = []
reasoned = []
G = 9.8


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_mod_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14)


def ode_end(f, y0, t1, **kw):
    """Integrate y′ = f(t, y) from 0 to t1 with tight tolerances and return y(t1)."""
    sol = integrate.solve_ivp(f, (0, t1), np.atleast_1d(np.asarray(y0, float)), rtol=1e-11, atol=1e-11, **kw)
    return sol.y[:, -1]


# ------------------------------------------------------------ helpers

y = sp.symbols('y', real=True)


def stable_equilibria(expr):
    """Real equilibria of y′ = expr and whether each is stable (f′ < 0)."""
    d = sp.diff(expr, y)
    return {float(e): float(d.subs(y, e)) < 0 for e in sp.solve(sp.Eq(expr, 0), y) if e.is_real}


def n_groups(dims):
    """Buckingham Π: number of variables minus the rank of the dimension matrix (rows M, L, T)."""
    M = np.array(dims, float).T
    return M.shape[1] - np.linalg.matrix_rank(M)


def dimensionless(*powers):
    """True if a product of quantities with exponent vectors (M, L, T) has total exponent 0."""
    return bool(np.allclose(np.sum(powers, axis=0), 0))


DIM = {  # exponents of M, L, T
    'ρ': (1, -3, 0), 'v': (0, 1, -1), 'd': (0, 1, 0), 'μ': (1, -1, -1), 'g': (0, 1, -2), 'T': (0, 0, 1), 'L': (0, 1, 0),
    'm': (1, 0, 0), 'k': (1, 0, -2), 'F': (1, 1, -2),
}


def scale(name, k):
    return tuple(k * c for c in DIM[name])


def logistic_map(r, x):
    return r * x * (1 - x)


def rule90(steps):
    w = 2 * steps + 3
    row = [0] * w
    row[steps + 1] = 1
    for _ in range(steps):
        row = [row[i - 1] ^ row[i + 1] if 0 < i < w - 1 else 0 for i in range(w)]
    return sum(row)


def life_next(alive, neighbours):
    """Run one Game of Life step on a 3 × 3 block whose centre is `alive` with `neighbours` live cells around it."""
    grid = np.zeros((5, 5), int)
    grid[2, 2] = alive
    ring = [(1, 1), (1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2), (3, 3)]
    for i, j in ring[:neighbours]:
        grid[i, j] = 1
    nb = grid[1:4, 1:4].sum() - grid[2, 2]
    return int((grid[2, 2] and nb in (2, 3)) or (not grid[2, 2] and nb == 3))


def blinker_period():
    grid = np.zeros((5, 5), int)
    grid[2, 1:4] = 1
    start = grid.copy()
    for p in range(1, 10):
        nb = sum(np.roll(np.roll(grid, a, 0), b, 1) for a in (-1, 0, 1) for b in (-1, 0, 1)) - grid
        grid = ((grid == 1) & ((nb == 2) | (nb == 3)) | (grid == 0) & (nb == 3)).astype(int)
        if np.array_equal(grid, start):
            return p
    return None


def extinction_root(pgf):
    """Smallest root in [0, 1] of q = pgf(q)."""
    q = sp.symbols('q')
    roots = [float(r_) for r_ in sp.solve(sp.Eq(q, pgf(q)), q) if r_.is_real and -1e-12 <= float(r_) <= 1 + 1e-12]
    return min(roots)


def walk_dist(n):
    """Exact distribution of a symmetric walk after n steps by enumerating all 2ⁿ paths."""
    out = {}
    for steps in product((1, -1), repeat=n):
        s = sum(steps)
        out[s] = out.get(s, 0) + 1 / 2 ** n
    return out


XS = np.array([1, 2, 3, 4], float)
YS = np.array([2, 3, 5, 6], float)
B_FIT, A_FIT = np.polyfit(XS, YS, 1)
SSE_FIT = float(np.sum((YS - (A_FIT + B_FIT * XS)) ** 2))
R2_FIT = 1 - SSE_FIT / float(np.sum((YS - YS.mean()) ** 2))


def aic(sse, n, k):
    return n * math.log(sse / n) + 2 * k


def rel_sens(f, p, h=1e-6):
    """Relative sensitivity (p/f)·df/dp by central differences of log f."""
    return (math.log(abs(f(p * (1 + h)))) - math.log(abs(f(p * (1 - h))))) / (math.log(1 + h) - math.log(1 - h))


def lv(a, b, c, d):
    return lambda t, z: [a * z[0] - b * z[0] * z[1], -c * z[1] + d * z[0] * z[1]]


def harvest_eq(r, K, h):
    N = sp.symbols('N', real=True)
    sols = [float(s) for s in sp.solve(sp.Eq(r * N * (1 - N / K) - h, 0), N) if s.is_real]
    d = sp.diff(r * N * (1 - N / K) - h, N)
    return max((s for s in sols if float(d.subs(N, s)) < 0), default=None)


def sir_final(R0):
    return root(lambda z: z - 1 + math.exp(-R0 * z), 1e-6, 1)


# ------------------------------------------------------------ MANUAL

MANUAL = [
    # 1.1
    ('mod-u1-1-1', 'c0', root(lambda t: G * t ** 2 / 2 - 20, 0, 10), 'fall time by solving gt²/2 = 20'),
    ('mod-u1-1-1', 'c1', 100 * (2.1 - round(math.sqrt(40 / G), 2)) / 2.1, 'relative error of the rounded prediction 2.02'),
    ('mod-u1-1-1', 'q0', 100 * (120 - 100) / 100, 'relative error'),
    ('mod-u1-1-1', 'q1', math.sqrt(2 * 2 * 7 / G) / math.sqrt(2 * 7 / G), 'ratio of fall times for 14 m and 7 m'),
    ('mod-u1-1-1', 'q2', len(sp.Poly(sp.Symbol('a') + sp.Symbol('b') * sp.Symbol('x') + sp.Symbol('c') * sp.Symbol('x') ** 2, sp.Symbol('x')).all_coeffs()), 'coefficients of a quadratic'),
    # 1.2
    ('mod-u1-1-2', 'c0', 24 * 60 * 60, 'hours × minutes × seconds'),
    ('mod-u1-1-2', 'c1', 72 * 1000 / 3600, '72 000 m per 3600 s'),
    ('mod-u1-1-2', 'q0', 70 * 60 * 24 * 365.25 * 80 / 1e9, 'beats per minute × minutes in 80 years'),
    ('mod-u1-1-2', 'q1', 2 * 1 * 0.5 * 1000, 'm³ × 1000 L/m³'),
    ('mod-u1-1-2', 'q2', math.log10(365.25 * 86400), 'log₁₀ of seconds per year'),
    # 2.1
    ('mod-u2-2-1', 'c0', n_groups([DIM['T'], DIM['L'], DIM['g'], DIM['m']]), 'Π count from the dimension matrix'),
    ('mod-u2-2-1', 'c1', math.sqrt(4), 'T ∝ √L'),
    ('mod-u2-2-1', 'q0', np.linalg.solve(np.array([[1, 1], [0, -2]], float), [0, 1])[0], 'solve L: a + b = 0, T: −2b = 1'),
    ('mod-u2-2-1', 'q1', n_groups([DIM['F'], DIM['ρ'], DIM['v'], DIM['d'], DIM['μ']]), 'Π count from the dimension matrix'),
    ('mod-u2-2-1', 'q2', 1000 * 0.1 * 0.01 / 0.001, 'ρvd/μ'),
    # 2.2
    ('mod-u2-2-2', 'c0', 2 / 0.5, 't = τ/r'),
    ('mod-u2-2-2', 'c1', 250 / 1000, 'N/K'),
    ('mod-u2-2-2', 'q0', 0, 'du/dτ = u(1 − u) has no symbols other than u'),
    ('mod-u2-2-2', 'q1', 20 / G, 'v₀/g'),
    ('mod-u2-2-2', 'q2', math.sqrt(4 / 1), '√(m/k)'),
    # 3.1
    ('mod-u3-3-1', 'c0', float(sp.solve(sp.Eq(y, 0.5 * y + 3), y)[0]), 'SymPy fixed point'),
    ('mod-u3-3-1', 'c1', max(float(s) for s in sp.solve(sp.Eq(y, 2.5 * y * (1 - y)), y)), 'SymPy fixed points'),
    ('mod-u3-3-1', 'q0', logistic_map(3.2, 0.5), 'one iterate'),
    ('mod-u3-3-1', 'q1', float(sp.diff(2.5 * y * (1 - y), y).subs(y, 0.6)), 'SymPy derivative at 0.6'),
    ('mod-u3-3-1', 'q2', 0.5 * (0.5 * 0 + 3) + 3, 'two iterates'),
    # 3.2
    ('mod-u3-3-2', 'c0', ode_end(lambda t, T: -0.1 * (T - 20), 90, 10)[0], 'solve_ivp'),
    ('mod-u3-3-2', 'c1', float(sp.diff(y * (1 - y), y).subs(y, 1)), 'SymPy derivative'),
    ('mod-u3-3-2', 'q0', [e for e, s in stable_equilibria(y ** 2 - 4).items() if s][0], 'stable root of y² − 4'),
    ('mod-u3-3-2', 'q1', root(lambda t: ode_end(lambda s, u: -0.2 * u, 1, t)[0] - 0.5, 1, 6), 'solve_ivp until half'),
    ('mod-u3-3-2', 'q2', len(stable_equilibria(y * (1 - y) * (y - 2))), 'SymPy roots'),
    # 3.3
    ('mod-u3-3-3', 'c0', np.trace([[0, 1], [-2, -3]]), 'NumPy trace'),
    ('mod-u3-3-3', 'c1', np.linalg.det([[0, 1], [-2, -3]]), 'NumPy determinant'),
    ('mod-u3-3-3', 'q0', np.linalg.eigvals([[0, 1], [-1, 0]]).real.max(), 'NumPy eigenvalues'),
    ('mod-u3-3-3', 'q1', np.linalg.det([[1, 2], [2, 1]]), 'NumPy determinant'),
    ('mod-u3-3-3', 'q2', np.linalg.eigvals([[-1, 4], [-1, -1]]).imag.max(), 'NumPy eigenvalues'),
    # 4.1
    ('mod-u4-4-1', 'c0', -optimize.minimize_scalar(lambda N: -0.4 * N * (1 - N / 1000), bounds=(0, 1000), method='bounded').fun, 'largest growth rate'),
    ('mod-u4-4-1', 'c1', ode_end(lambda t, N: 0.4 * N * (1 - N / 1000), 100, 5)[0], 'solve_ivp'),
    ('mod-u4-4-1', 'q0', optimize.minimize_scalar(lambda N: -0.4 * N * (1 - N / 1000), bounds=(0, 1000), method='bounded', options={'xatol': 1e-9}).x, 'maximiser of the growth rate'),
    ('mod-u4-4-1', 'q1', harvest_eq(0.4, 1000, 64), 'SymPy stable equilibrium'),
    ('mod-u4-4-1', 'q2', root(lambda t: ode_end(lambda s, N: 0.4 * N, 1, t)[0] - 2, 0.5, 5), 'solve_ivp until doubled'),
    # 4.2 (a = 1, b = 0.1, c = 0.5, d = 0.02)
    ('mod-u4-4-2', 'c0', 0.5 / 0.02, 'from y′ = 0 with y ≠ 0'),
    ('mod-u4-4-2', 'c1', 1 / 0.1, 'from x′ = 0 with x ≠ 0'),
    ('mod-u4-4-2', 'q0', 2 * math.pi / np.linalg.eigvals([[0, -0.1 * 25], [0.02 * 10, 0]]).imag.max(), '2π / imaginary part of the Jacobian eigenvalues'),
    ('mod-u4-4-2', 'q1', np.trace([[1 - 0.1 * 10, -0.1 * 25], [0.02 * 10, -0.5 + 0.02 * 25]]), 'Jacobian trace at (25, 10)'),
    ('mod-u4-4-2', 'q2', 1 / 0.02, 'c/d with c = 1'),
    # 4.3
    ('mod-u4-4-3', 'c0', 0.3 / 0.1, 'β/γ'),
    ('mod-u4-4-3', 'c1', 100 * root(lambda p: 3 * (1 - p) - 1, 0, 1), 'solve R₀(1 − p) = 1'),
    ('mod-u4-4-3', 'q0', sir_final(2), 'brentq on z = 1 − e^(−2z)'),
    ('mod-u4-4-3', 'q1', 1 / 0.1, '1/γ'),
    ('mod-u4-4-3', 'q2', 3 * 0.25, 'R₀ S₀/N'),
    # 5.1
    ('mod-u5-5-1', 'c0', math.sqrt(sum(p * s * s for s, p in walk_dist(10).items()) * 10), 'E[S²] = n by enumeration (n = 10), scaled to 100'),
    ('mod-u5-5-1', 'c1', walk_dist(2)[0], 'enumerated paths'),
    ('mod-u5-5-1', 'q0', 50 * sum(p * s * s for s, p in walk_dist(1).items()), 'n × single-step variance'),
    ('mod-u5-5-1', 'q1', integrate.quad(lambda x: math.sqrt(1 - x * x), 0, 1)[0], 'area of the quarter disc'),
    ('mod-u5-5-1', 'q2', 1000 * math.sqrt(math.pi / 4 * (1 - math.pi / 4) / 10000), 'binomial standard error × 1000'),
    # 5.2
    ('mod-u5-5-2', 'c0', extinction_root(lambda q: (1 + 2 * q * q) / 3), 'embedded jump chain: death 1/3, birth 2/3'),
    ('mod-u5-5-2', 'c1', extinction_root(lambda q: (1 + 2 * q * q) / 3) ** 3, 'three independent lineages'),
    ('mod-u5-5-2', 'q0', extinction_root(lambda q: 0.4 + 0.6 * q * q), 'smallest root of q = 0.4 + 0.6q²'),
    ('mod-u5-5-2', 'q1', 2 * 0.6, 'mean offspring'),
    ('mod-u5-5-2', 'q2', ode_end(lambda t, m: m, 1, 2)[0], 'solve_ivp of m′ = m'),
    # 5.3
    ('mod-u5-5-3', 'c0', 2 ** (2 ** 3), 'one output bit for each of the 8 patterns'),
    ('mod-u5-5-3', 'c1', sum(1 for a in (-1, 0, 1) for b in (-1, 0, 1) if (a, b) != (0, 0)), 'cells counted'),
    ('mod-u5-5-3', 'q0', rule90(3), 'Rule 90 run'),
    ('mod-u5-5-3', 'q1', blinker_period(), 'Game of Life run'),
    ('mod-u5-5-3', 'q2', len(list(product((0, 1), repeat=3))), 'patterns enumerated'),
    # 6.1
    ('mod-u6-6-1', 'c0', B_FIT, 'NumPy polyfit'),
    ('mod-u6-6-1', 'c1', A_FIT, 'NumPy polyfit'),
    ('mod-u6-6-1', 'q0', SSE_FIT, 'residuals summed'),
    ('mod-u6-6-1', 'q1', R2_FIT, '1 − SSE/SST'),
    ('mod-u6-6-1', 'q2', A_FIT + 5 * B_FIT, 'prediction'),
    # 6.2
    ('mod-u6-6-2', 'c0', aic(40, 20, 2), 'n ln(SSE/n) + 2k'),
    ('mod-u6-6-2', 'c1', aic(36, 20, 3), 'n ln(SSE/n) + 2k'),
    ('mod-u6-6-2', 'q0', aic(40, 20, 2) - aic(36, 20, 3), 'difference'),
    ('mod-u6-6-2', 'q1', 100 / 5, 'points per fold'),
    ('mod-u6-6-2', 'q2', next(d for d in range(10) if np.linalg.matrix_rank(np.vander(np.arange(6.0), d + 1)) == 6), 'smallest degree whose Vandermonde matrix has rank 6'),
    # 6.3
    ('mod-u6-6-3', 'c0', rel_sens(lambda L: 2 * math.pi * math.sqrt(L / G), 1.3), 'log-derivative'),
    ('mod-u6-6-3', 'c1', 100 * (2 * math.pi * math.sqrt(1.1 / G) / (2 * math.pi * math.sqrt(1 / G)) - 1), 'periods compared'),
    ('mod-u6-6-3', 'q0', rel_sens(lambda g: 0.3 / g, 0.1), 'log-derivative'),
    ('mod-u6-6-3', 'q1', float(sp.diff(3 * y ** 2, y).subs(y, 2)), 'SymPy derivative'),
    ('mod-u6-6-3', 'q2', rel_sens(lambda p: math.exp(0.5 * p), 4), 'log-derivative'),
]

# The relative error in 1.1 c1 uses the rounded prediction 2.02 s on purpose
# (the topic's own guided step 1); check that 2.02 is the rounded model value.
PROSE = [
    ('1.1 the guided prediction 2.02 s is √(40/9.8) to two decimals', 2.02, round(math.sqrt(40 / G), 2), 0),
    ('bench 1.1 reveal: h = 44.1 m', 44.1, root(lambda h: math.sqrt(2 * h / G) - 3, 0, 80), 1e-9),
    ('bench 1.2 reveal: 90 km/h', 90, 25 * 3.6, 1e-9),
    ('bench 1.2 explanation: 525 600 minutes', 525600, 365 * 24 * 60, 0),
    ('bench 1.2 explanation: 876 000 hours', 876000, 100 * 365 * 24, 0),
    ('bench 1.2 explanation: 36 792 000 heartbeats', 36792000, 70 * 60 * 24 * 365, 0),
    ('bench 2.1 reveal: L ≈ 0.993 m', 0.993, G * (2 / (2 * math.pi)) ** 2, 5e-4),
    ('bench 3.2 reveal: k ≈ 0.125', 0.125, root(lambda k: ode_end(lambda t, T: -k * (T - 20), 90, 10)[0] - 40, 0.01, 0.5), 5e-4),
    ('bench 4.1 reveal: harvest 36 keeps 900', 900, harvest_eq(0.4, 1000, 36), 1e-9),
    ('bench 6.2 reveal: tie at SSE ≈ 36.19', 36.19, root(lambda s: aic(s, 20, 3) - aic(40, 20, 2), 30, 40), 5e-3),
    ('example 2.2: v₀²/g ≈ 40.8 m', 40.8, 400 / G, 0.05),
    ('example 2.2: peak at scaled time 1', 1, root(lambda t: 20 - G * t, 0, 5) / (20 / G), 1e-12),
    ('example 2.2: peak at scaled height 1/2', 0.5, (20 * (20 / G) - G * (20 / G) ** 2 / 2) / (400 / G), 1e-12),
    ('example 3.3: τ² − 4Δ = −16', -16, np.trace([[-1, 4], [-1, -1]]) ** 2 - 4 * np.linalg.det([[-1, 4], [-1, -1]]), 1e-9),
    ('example 4.1: unstable equilibrium 200', 200, min(float(s) for s in sp.solve(sp.Eq(0.4 * y * (1 - y / 1000) - 64, 0), y)), 1e-9),
    ('example 4.3: first iterate 0.632', 0.632, 1 - math.exp(-1), 5e-4),
    ('example 4.3: second iterate 0.718', 0.718, 1 - math.exp(-2 * (1 - math.exp(-1))), 5e-4),
    ('example 4.3: third iterate 0.762', 0.762, 1 - math.exp(-2 * (1 - math.exp(-2 * (1 - math.exp(-1))))), 5e-4),
    ('example 5.3: 2 live cells after 1 step', 2, rule90(1), 0),
    ('example 5.3: 2 live cells after 2 steps', 2, rule90(2), 0),
    ('example 6.3: S_L = 1/2 predicts about 5 %', 5, 100 * 0.5 * 0.1, 0),
]


# ------------------------------------------------------------ lab-game sliders

def walk_rms_sim(n):
    return math.sqrt(sum(p * s * s for s, p in walk_dist(n).items()))


SOLVE = {
    ('mod-u1-1-1', 0): (3, root(lambda h: math.sqrt(2 * h / G) - 3, 0, 80)),
    ('mod-u1-1-2', 0): (25, 25 * 3.6),
    ('mod-u2-2-1', 0): (2, root(lambda L: 2 * math.pi * math.sqrt(L / G) - 2, 0.1, 2)),
    ('mod-u2-2-2', 0): (3, 3 / 10),
    ('mod-u3-3-1', 0): (1, root(lambda r: abs(float(sp.diff(r * y * (1 - y), y).subs(y, 1 - 1 / r))) - 1, 2, 4)),
    ('mod-u3-3-2', 0): (40, root(lambda k: ode_end(lambda t, T: -k * (T - 20), 90, 10)[0] - 40, 0.01, 0.5)),
    ('mod-u3-3-3', 0): (0, root(lambda c: np.trace([[0, 1], [-4, -c]]) ** 2 - 4 * np.linalg.det([[0, 1], [-4, -c]]), 0, 8)),
    ('mod-u4-4-1', 0): (900, root(lambda h: harvest_eq(0.4, 1000, h) - 900, 1, 99)),
    ('mod-u4-4-2', 0): (40, 0.5 / 40),
    ('mod-u4-4-3', 0): (2.5, 0.3 / 2.5),
    ('mod-u5-5-1', 0): (15, 225),
    ('mod-u5-5-2', 0): (0.25, root(lambda mu: extinction_root(lambda q: (mu + q * q) / (1 + mu)) - 0.25, 0.05, 0.9)),
    ('mod-u5-5-3', 0): (8, next(n for n in range(1, 11) if rule90(n) == 8)),
    ('mod-u6-6-1', 0): (SSE_FIT, optimize.minimize_scalar(lambda b: float(np.sum((YS - 0.5 - b * XS) ** 2)), bounds=(0.5, 2.5), method='bounded', options={'xatol': 1e-10}).x),
    ('mod-u6-6-2', 0): (0, root(lambda s: aic(s, 20, 3) - aic(40, 20, 2), 30, 45)),
    ('mod-u6-6-3', 0): (21, root(lambda n: 1.1 ** n - 1.21, 0, 4)),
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
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            e = abs(val - tn['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", score >= 0.9, f"grid {v:.6g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)
    # The 5.1 slider uses √n; confirm it against the enumerated walk for small n.
    record('mod-u5-5-1', 'slider √n equals the enumerated RMS for n = 1…12', all(abs(walk_rms_sim(n) - math.sqrt(n)) < 1e-12 for n in range(1, 13)))


# ------------------------------------------------------------ lab-game lists

def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def picks(tid, comp, note):
        for text, want in L[(tid, 1)]['options']:
            record(tid, f'pick {text}', comp[text] == want, note)

    def sorts(tid, comp, note, reasoned_items=None):
        bins = L[(tid, 1)]['bins']
        record(tid, 'sort: every item covered', set(t for t, _ in L[(tid, 1)]['items']) == set(comp) | set(reasoned_items or {}))
        for text, b in L[(tid, 1)]['items']:
            if reasoned_items and text in reasoned_items:
                reason(tid, f'sort {text} → {bins[b]}', reasoned_items[text] == b)
            else:
                record(tid, f'sort {text} → {bins[b]}', comp[text] == b, note)

    def matches(tid, comp, note, reasoned_only=False):
        pairs = L[(tid, 1)]['pairs']
        rights = [r_ for _, r_ in pairs]
        record(tid, 'match: right-hand values are distinct', len(set(rights)) == len(rights))
        for left, right in pairs:
            if reasoned_only:
                reason(tid, f'match {left} → {right}', comp[left] == right)
            else:
                record(tid, f'match {left} → {right}', comp[left] == right, note)

    # 1.1 the modelling cycle (a convention, not a computation)
    cycle = ['State the question', 'Make simplifying assumptions', 'Formulate the equations', 'Solve the model', 'Interpret the solution', 'Validate against data and revise']
    for i, s in enumerate(L[('mod-u1-1-1', 1)]['steps']):
        reason('mod-u1-1-1', f'order step {i + 1}: {s}', cycle[i] == s)
    # 1.2
    counts = {
        'Seconds in a day': 86400, 'Minutes in a 365-day year': 365 * 1440, 'Hours in a century of 365-day years': 100 * 365 * 24,
        'Seconds in a 365-day year': 365 * 86400, 'Heartbeats in a year at 70 per minute': 70 * 60 * 24 * 365, 'Millimetres in 10 km': 10 * 1000 * 1000,
    }
    sorts('mod-u1-1-2', {k: int(v > 1e6) for k, v in counts.items()}, 'counted')
    # 2.1 exponents of M, L, T summed
    combos = {
        'ρvd/μ': dimensionless(DIM['ρ'], DIM['v'], DIM['d'], scale('μ', -1)),
        'gT²/L': dimensionless(DIM['g'], scale('T', 2), scale('L', -1)),
        'v²/(gL)': dimensionless(scale('v', 2), scale('g', -1), scale('L', -1)),
        'ρv²': dimensionless(DIM['ρ'], scale('v', 2)),
        'gL': dimensionless(DIM['g'], DIM['L']),
        'μ/ρ': dimensionless(DIM['μ'], scale('ρ', -1)),
    }
    sorts('mod-u2-2-1', {k: int(not v) for k, v in combos.items()}, 'dimension exponents summed')
    # 2.2 each scale must have the dimension of the variable it scales (by classification: which scale is natural is a modelling choice)
    TIME = (0, 0, 1)
    dims_ok = {
        '√(m/k)': np.allclose(np.add(DIM['m'], scale('k', -1)) / 2, TIME),
        'v₀/g': np.allclose(np.add(DIM['v'], scale('g', -1)), TIME),
    }
    record('mod-u2-2-2', 'match: √(m/k) and v₀/g have the dimension of time', all(dims_ok.values()))
    matches('mod-u2-2-2', {'N in logistic growth': 'K, the carrying capacity', 't in logistic growth': '1/r', 't for a mass on a spring': '√(m/k)', 't for a ball thrown up at v₀': 'v₀/g'}, '', reasoned_only=True)

    # 3.1 iterate the map and test convergence to x*
    def converges(r):
        x = 0.3
        for _ in range(20000):
            x = logistic_map(r, x)
        return abs(x - (1 - 1 / r)) < 1e-6
    sorts('mod-u3-3-1', {f'r = {r}': int(not converges(r)) for r in [1.5, 2.5, 2.9, 3.2, 3.5, 3.9]}, '20 000 iterates')
    # 3.2
    def stab(expr, at):
        return stable_equilibria(expr)[at]
    T = y
    sorts('mod-u3-3-2', {
        'y* = 1 of y′ = y(1 − y)': int(not stab(y * (1 - y), 1.0)), 'T* = 20 of T′ = −0.1(T − 20)': int(not stab(-0.1 * (T - 20), 20.0)),
        'y* = −2 of y′ = y² − 4': int(not stab(y ** 2 - 4, -2.0)), 'y* = 0 of y′ = y(1 − y)': int(not stab(y * (1 - y), 0.0)),
        'y* = 2 of y′ = y² − 4': int(not stab(y ** 2 - 4, 2.0)), 'y* = 0 of y′ = y': int(not stab(y, 0.0)),
    }, 'SymPy f′(y*)')

    # 3.3 classify by eigenvalues
    def classify(A):
        ev = np.linalg.eigvals(np.array(A, float))
        re, im = ev.real, ev.imag
        if np.all(np.abs(im) > 1e-12):
            return 'Centre' if np.all(np.abs(re) < 1e-12) else ('Stable spiral' if re[0] < 0 else 'Unstable spiral')
        if re.min() < 0 < re.max():
            return 'Saddle'
        return 'Stable node' if re.max() < 0 else 'Unstable node'
    mats = {'[[−1, 0], [0, −2]]': [[-1, 0], [0, -2]], '[[1, 0], [0, −1]]': [[1, 0], [0, -1]], '[[0, 1], [−1, 0]]': [[0, 1], [-1, 0]],
            '[[−1, 2], [−2, −1]]': [[-1, 2], [-2, -1]], '[[1, 0], [0, 2]]': [[1, 0], [0, 2]]}
    matches('mod-u3-3-3', {k: classify(v) for k, v in mats.items()}, 'NumPy eigenvalues')

    # 4.1 integrate with harvest from N = 1000 for 200 years
    def persists(h):
        ev = lambda t, N: N[0]
        ev.terminal = True
        sol = integrate.solve_ivp(lambda t, N: [0.4 * N[0] * (1 - N[0] / 1000) - h], (0, 200), [1000.0], events=ev, rtol=1e-9, atol=1e-9)
        return sol.status == 0 and sol.y[0, -1] > 1
    sorts('mod-u4-4-1', {f'h = {h}': int(not persists(h)) for h in [20, 60, 90, 99, 101, 150]}, 'solve_ivp for 200 years')

    # 4.2 run Lotka–Volterra from a prey peak and record the order of extrema
    a, b, c, d = 1, 0.1, 0.5, 0.02
    x_eq, y_eq = c / d, a / b
    # A prey peak happens where x′ = 0 with y = y*, x > x* … that is, on y = a/b with y′ > 0 just passed; start there.
    t_ = np.linspace(0, 40, 400001)
    sol = integrate.solve_ivp(lv(a, b, c, d), (0, 40), [x_eq * 1.6, y_eq], t_eval=t_, rtol=1e-11, atol=1e-11)
    X, Y = sol.y
    def extrema(z, kind):
        dz = np.diff(z)
        idx = np.where((dz[:-1] > 0) & (dz[1:] <= 0))[0] if kind == 'max' else np.where((dz[:-1] < 0) & (dz[1:] >= 0))[0]
        return t_[idx + 1]
    events = sorted([(0.0, 'Prey at their peak')] + [(t, 'Predators at their peak') for t in extrema(Y, 'max')]
                    + [(t, 'Prey at their lowest') for t in extrema(X, 'min')] + [(t, 'Predators at their lowest') for t in extrema(Y, 'min')])
    record('mod-u4-4-2', 'start point is a prey peak (x′ = 0, x″ < 0)', abs(lv(a, b, c, d)(0, [x_eq * 1.6, y_eq])[0]) < 1e-9 and X[1] < X[0])
    seq = [e for _, e in events[:4]]
    for i, s in enumerate(L[('mod-u4-4-2', 1)]['steps']):
        record('mod-u4-4-2', f'order step {i + 1}: {s}', seq[i] == s, 'solve_ivp extrema')

    # 4.3 initial growth of I: I′ = (β S/N − γ) I > 0 ⇔ R₀ S/N > 1
    def grows(R0, s):
        gamma = 0.1
        beta = R0 * gamma
        dI = beta * s * 0.001 - gamma * 0.001
        return dI > 0
    sorts('mod-u4-4-3', {
        'R₀ = 3, half the population susceptible': int(not grows(3, 0.5)), 'R₀ = 1.5, 90 % susceptible': int(not grows(1.5, 0.9)),
        'R₀ = 2.5, half susceptible': int(not grows(2.5, 0.5)), 'R₀ = 2, 40 % susceptible': int(not grows(2, 0.4)),
        'R₀ = 4, 20 % susceptible': int(not grows(4, 0.2)), 'R₀ = 0.9, everyone susceptible': int(not grows(0.9, 1)),
    }, 'sign of I′ from the SIR equation')

    # 5.1 enumerate paths
    d10, d2, d3 = walk_dist(10), walk_dist(2), walk_dist(3)
    var10 = sum(p * s * s for s, p in d10.items()) - sum(p * s for s, p in d10.items()) ** 2
    picks('mod-u5-5-1', {
        'Its mean position after 10 steps is 0': abs(sum(p * s for s, p in d10.items())) < 1e-12,
        'It cannot be at 0 after 3 steps': d3.get(0, 0) == 0,
        'P(at 0 after 2 steps) = 1/2': abs(d2[0] - 0.5) < 1e-12,
        'The variance of its position after 10 steps is 10': abs(var10 - 10) < 1e-9,
        'P(at +2 after 2 steps) = 1/2': abs(d2[2] - 0.5) < 1e-12,
        'Its typical distance after 100 steps is 100': abs(math.sqrt(100) - 100) < 1e-9,
    }, 'all paths enumerated')

    # 5.2 extinction certain ⇔ smallest root of q = (μ + λq²)/(λ + μ) is 1
    def certain(lam, mu):
        return abs(extinction_root(lambda q: (mu + lam * q * q) / (lam + mu)) - 1) < 1e-9
    sorts('mod-u5-5-2', {f'λ = {lam}, μ = {mu}': int(not certain(lam, mu)) for lam, mu in [(1, 2), (2, 2), (1, 1.1), (3, 1), (1.5, 1), (0.5, 0.4)]}, 'generating-function root')
    # 5.3 run the Life rule
    sorts('mod-u5-5-3', {
        'Live, 2 live neighbours': 1 - life_next(1, 2), 'Live, 3 live neighbours': 1 - life_next(1, 3), 'Dead, 3 live neighbours': 1 - life_next(0, 3),
        'Live, 1 live neighbour': 1 - life_next(1, 1), 'Live, 4 live neighbours': 1 - life_next(1, 4), 'Dead, 2 live neighbours': 1 - life_next(0, 2),
    }, 'one Game of Life step')
    # 6.1
    res = YS - (A_FIT + B_FIT * XS)
    picks('mod-u6-6-1', {
        'Its residuals sum to 0': abs(res.sum()) < 1e-12, 'It passes through (2.5, 4)': abs(A_FIT + 2.5 * B_FIT - 4) < 1e-12,
        'Its SSE is 0.2': abs(SSE_FIT - 0.2) < 1e-12, 'Its slope is 1.4': abs(B_FIT - 1.4) < 1e-12,
        'It passes through (1, 2)': abs(A_FIT + B_FIT - 2) < 1e-12, 'Its R² is exactly 1': abs(R2_FIT - 1) < 1e-12,
    }, 'NumPy polyfit')
    # 6.2 (definitions)
    matches('mod-u6-6-2', {'Low training error, high test error': 'Overfitting', 'High training error, high test error': 'Underfitting', 'Low training error, low test error': 'A good fit'}, '', reasoned_only=True)
    # 6.3 numerical log-derivatives
    sens = {
        'r in MSY = rK/4': rel_sens(lambda r: r * 1000 / 4, 0.4), 'γ in R₀ = β/γ': rel_sens(lambda g: 0.3 / g, 0.1),
        'v in kinetic energy ½mv²': rel_sens(lambda v: 0.5 * 2 * v * v, 3), 'L in T = 2π√(L/g)': rel_sens(lambda L: 2 * math.pi * math.sqrt(L / G), 1),
        'g in T = 2π√(L/g)': rel_sens(lambda g: 2 * math.pi * math.sqrt(1 / g), G), 'h in fall time √(2h/g)': rel_sens(lambda h: math.sqrt(2 * h / G), 20),
    }
    sorts('mod-u6-6-3', {k: int(abs(v) < 1 - 1e-6) for k, v in sens.items()}, 'central differences of log y')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    s = seed % 2147483647
    if s <= 0:
        s += 2147483646
    while True:
        s = s * 16807 % 2147483647
        yield s / 2147483647


def js_fixed6(v):
    # JS toFixed rounds the exact binary value half away from zero, as Python's Decimal does here.
    from decimal import Decimal, ROUND_HALF_UP
    return str(Decimal(v).quantize(Decimal('0.000001'), rounding=ROUND_HALF_UP))


def logistic_orbit(r):
    x = 0.2
    for _ in range(1000):
        x = r * x * (1 - x)
    sample = []
    for _ in range(64):
        x = r * x * (1 - x)
        sample.append(x)
    period = len({js_fixed6(v) for v in sample})
    s = 0.0
    for _ in range(4000):
        s += math.log(abs(r * (1 - 2 * x)))
        x = r * x * (1 - x)
    return period, sample, s / 4000


def practical_checks(pr):
    theory = {2.8: (1, math.log(abs(2 - 2.8))), 3.2: (2, math.log(abs(4 + 2 * 3.2 - 3.2 ** 2)) / 2)}
    for row in pr['map']:
        r = row['r']
        period, sample, lyap = logistic_orbit(r)
        record('logistic-map-orbits', f'r = {r}: orbit rebuilt', sample == row['sample'] and period == row['period'] and abs(lyap - row['lyap']) < 1e-12, f'period {period}, λ {lyap:.4f}')
        if r in theory:
            p, lam = theory[r]
            record('logistic-map-orbits', f'r = {r}: period {p} and exponent {lam:.4f} from theory', row['period'] == p and abs(row['lyap'] - lam) < 1e-6)
        if r == 3.5:
            x4 = sample[-1]
            prod_ = 1.0
            for _ in range(4):
                prod_ *= r * (1 - 2 * x4)
                x4 = r * x4 * (1 - x4)
            record('logistic-map-orbits', 'r = 3.5: 4-cycle, exponent = ln|multiplier|/4', row['period'] == 4 and abs(row['lyap'] - math.log(abs(prod_)) / 4) < 1e-6, f'{math.log(abs(prod_)) / 4:.4f}')
        if r == 3.9:
            record('logistic-map-orbits', 'r = 3.9: no short cycle and a positive exponent', row['period'] == 64 and row['lyap'] > 0)
        record('logistic-map-orbits', f'r = {r}: exponent inside the chart range [−1.2, 0.8]', -1.2 <= row['lyap'] <= 0.8)
    for row in pr['walk']:
        n = row['n']
        g = park_miller(500 + n)
        sq = ab = 0
        for _ in range(2000):
            s = 0
            for _ in range(n):
                s += 1 if next(g) < 0.5 else -1
            sq += s * s
            ab += abs(s)
        rms = math.sqrt(sq / 2000)
        record('random-walk-spread', f'n = {n}: RMS {row["rms"]:.3f} rebuilt', abs(rms - row['rms']) < 1e-12 and ab / 2000 == row['meanAbs'])
        # E[S²] = n; the sample mean of S² over 2000 walks has sd √(2n(n−1)/2000) for a ±1 walk (Var S² = 2n² − 2n).
        sd = math.sqrt((2 * n * n - 2 * n) / 2000)
        record('random-walk-spread', f'n = {n}: mean S² within 3 sd of n, inside the chart range [0, 36]', abs(row['rms'] ** 2 - n) <= 3 * sd and 0 <= row['rms'] <= 36, f'mean S² {row["rms"] ** 2:.1f} vs {n} (sd {sd:.1f})')
    for row in pr['bd']:
        mu = row['mu']
        g = park_miller(9000 + round(mu * 100))
        pb = 1 / (1 + mu)
        ext = 0
        for _ in range(4000):
            n = 1
            while 0 < n < 100:
                n += 1 if next(g) < pb else -1
            ext += n == 0
        record('birth-death-extinction', f'μ = {mu}: {row["extinct"]} extinctions rebuilt', ext == row['extinct'])
        exact = (mu - mu ** 100) / (1 - mu ** 100)  # gambler's ruin from 1 with absorbing barriers 0 and 100, ratio q/p = μ
        sd = math.sqrt(exact * (1 - exact) / 4000)
        record('birth-death-extinction', f'μ = {mu}: fraction {row["frac"]} within 3 sd of the exact {exact:.4f}, inside [0, 1]', abs(row['frac'] - exact) <= 3 * sd and 0 <= row['frac'] <= 1, f'sd {sd:.4f}')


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
        allow = max(tol, 1e-9) + 1e-12
        ok = abs(num - value) <= allow
        record(topic, f'{slot} {label}', ok, f'app {num} vs {value:.6g} (tol {tol})')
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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
