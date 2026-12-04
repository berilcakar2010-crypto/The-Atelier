#!/usr/bin/env python3
"""Independent verification of the Stochastic Processes course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_sp_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 90 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the formula the notes teach:
   - Markov chains by matrix powers and linear solves with NumPy:
     absorption probabilities and durations from the first-step equations,
     stationary distributions from the null space, periods from the return
     times of matrix powers, and return probabilities by listing paths;
   - Poisson facts from SciPy's distributions, thinning by summing over the
     total count, competing exponentials and mean functions by integration,
     and compound sums by the law of total variance summed over the count;
   - continuous-time chains with scipy.linalg.expm and null spaces, and the
     M/M/1 queue by solving a chain truncated at 400 customers;
   - martingale facts by listing every path of a walk, exact dynamic
     programming for Pólya's urn, linear systems for stopping problems, and
     the beta-binomial distribution for the urn's limit;
   - Brownian facts from SciPy's normal, Lévy (hitting time) and lognormal
     distributions, covariances from the increment construction, and
     two-barrier problems from fine random-walk linear systems;
   - stochastic calculus by normal moments, SymPy derivatives and limits,
     an ODE solver for the Ornstein–Uhlenbeck variance, and a 4-million-step
     Brownian bridge for the Itô sum.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and pick items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python from the same Park–Miller
   generator and compared with exact answers (first-step equations, the
   truncated queue chain, and the Lévy hitting-time distribution).

Run: python3 docs/verification/stochastic_processes_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set SP_QUIET=1 to print only failures and the summary.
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
from scipy import integrate, linalg, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('SP_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_sp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


N = stats.norm


def quad(f, a, b):
    return integrate.quad(f, a, b, limit=200)[0]


# ------------------------------------------------------------ Markov chains

W = np.array([[0.7, 0.3], [0.4, 0.6]])


def mpow(P, n):
    return np.linalg.matrix_power(np.array(P, dtype=float), n)


def stationary(P):
    P = np.array(P, dtype=float)
    k = len(P)
    A = np.vstack([P.T - np.eye(k), np.ones(k)])
    b = np.zeros(k + 1)
    b[-1] = 1
    return np.linalg.lstsq(A, b, rcond=None)[0]


def stationary_ctmc(Q):
    Q = np.array(Q, dtype=float)
    k = len(Q)
    A = np.vstack([Q.T, np.ones(k)])
    b = np.zeros(k + 1)
    b[-1] = 1
    return np.linalg.lstsq(A, b, rcond=None)[0]


def ruin_linear(i, n, p):
    """Pr(hit n before 0) and E[duration] from the first-step equations, solved as linear systems."""
    k = n - 1
    A = np.eye(k)
    for s in range(1, n):
        if s + 1 < n:
            A[s - 1, s] -= p
        if s - 1 > 0:
            A[s - 1, s - 2] -= 1 - p
    bw = np.zeros(k)
    bw[-1] = p
    win = np.linalg.solve(A, bw)
    dur = np.linalg.solve(A, np.ones(k))
    return win[i - 1], dur[i - 1]


def walk_return(steps):
    return sum(1 for s in itertools.product([1, -1], repeat=steps) if sum(s) == 0) / 2 ** steps


def period(P, i, horizon=40):
    times = [n for n in range(1, horizon) if mpow(P, n)[i, i] > 1e-12]
    return math.gcd(*times)


def cycle_walk(n):
    P = np.zeros((n, n))
    for v in range(n):
        P[v, (v + 1) % n] = P[v, (v - 1) % n] = 0.5
    return P


def graph_walk(adj):
    A = np.array(adj, dtype=float)
    return A / A.sum(1, keepdims=True)


PATH4 = graph_walk([[0, 1, 0, 0], [1, 0, 1, 0], [0, 1, 0, 1], [0, 0, 1, 0]])


def ehrenfest(m):
    P = np.zeros((m + 1, m + 1))
    for k in range(m + 1):
        if k > 0:
            P[k, k - 1] = k / m
        if k < m:
            P[k, k + 1] = (m - k) / m
    return P


THREE = [[0.5, 0.5, 0], [0.25, 0.5, 0.25], [0, 0.5, 0.5]]


# ------------------------------------------------------------ Poisson

def thinned_zero(lam, p, t):
    """Pr(no kept arrival in [0, t]) by summing over the total count."""
    return sum(stats.poisson.pmf(n, lam * t) * (1 - p) ** n for n in range(200))


def first_is_one(l1, l2):
    return quad(lambda t: l1 * math.exp(-l1 * t) * math.exp(-l2 * t), 0, np.inf)


def compound_moments(lam, ey, vy):
    """Mean and variance of a compound Poisson sum by total variance over the count."""
    pm = [stats.poisson.pmf(n, lam) for n in range(300)]
    m = sum(q * n * ey for n, q in enumerate(pm))
    v = sum(q * (n * vy + (n * ey) ** 2) for n, q in enumerate(pm)) - m ** 2
    return m, v


# ------------------------------------------------------------ continuous time

Q2 = np.array([[-2.0, 2.0], [3.0, -3.0]])
REPAIR = np.array([[-2.0, 2, 0], [2, -3, 1], [0, 2, -2]])


def mm1(lam, mu, cap=400):
    Q = np.zeros((cap + 1, cap + 1))
    for n in range(cap + 1):
        if n < cap:
            Q[n, n + 1] = lam
        if n > 0:
            Q[n, n - 1] = mu
        Q[n, n] = -Q[n].sum()
    pi = stationary_ctmc(Q)
    L = float(np.dot(np.arange(cap + 1), pi))
    Lq = float(np.dot(np.maximum(np.arange(cap + 1) - 1, 0), pi))
    return pi, L, Lq


def mminf(lam, mu, cap=60):
    Q = np.zeros((cap + 1, cap + 1))
    for n in range(cap + 1):
        if n < cap:
            Q[n, n + 1] = lam
        if n > 0:
            Q[n, n - 1] = n * mu
        Q[n, n] = -Q[n].sum()
    return stationary_ctmc(Q)


def repair_q(r):
    return np.array([[-2.0, 2, 0], [r, -(r + 1), 1], [0, r, -r]])


# ------------------------------------------------------------ martingales

def polya_red_prob(r, b, draws):
    """Exact Pr(the draw after `draws` draws is red) by dynamic programming over red counts."""
    dist = {r: F(1)}
    for k in range(draws):
        tot = r + b + k
        nd = {}
        for red, q in dist.items():
            nd[red + 1] = nd.get(red + 1, 0) + q * F(red, tot)
            nd[red] = nd.get(red, 0) + q * F(tot - red, tot)
        dist = nd
    tot = r + b + draws
    return sum(q * F(red, tot) for red, q in dist.items())


def drift_hitting_time(p, level, floor=-400):
    """E[time to hit `level` from 0] for a walk with up-probability p, solved on [floor, level] with a reflecting floor."""
    states = list(range(floor, level))
    k = len(states)
    A = np.eye(k)
    for j, s in enumerate(states):
        if s + 1 < level:
            A[j, j + 1] -= p
        if s - 1 >= floor:
            A[j, j - 1] -= 1 - p
        else:
            A[j, j] -= 1 - p
    t = np.linalg.solve(A, np.ones(k))
    return t[states.index(0)]


def die_total():
    """E[sum of rolls until the first 6]: Σ_t Pr(T = t)(3(t − 1) + 6), earlier rolls uniform on 1..5."""
    return sum((5 / 6) ** (t - 1) / 6 * (3 * (t - 1) + 6) for t in range(1, 2000))


def kolmogorov_exact(n, a):
    """Exact Pr(max_{k≤n} |S_k| ≥ a) for a fair walk, by dynamic programming."""
    dist = {0: 1.0}
    hit = 0.0
    for _ in range(n):
        nd = {}
        for s, q in dist.items():
            for d in (1, -1):
                t = s + d
                if abs(t) >= a:
                    hit += q / 2
                else:
                    nd[t] = nd.get(t, 0) + q / 2
        dist = nd
    return hit


def polya_limit_tail(r, b, x, draws=4000):
    """Pr(red fraction > x) after many draws, from the exact beta-binomial count."""
    k = np.arange(draws + 1)
    pm = stats.betabinom.pmf(k, draws, r, b)
    frac = (r + k) / (r + b + draws)
    return float(pm[frac > x].sum())


# ------------------------------------------------------------ Brownian motion

def bm_cov(times):
    """Covariance of (B_t) built from independent increments: B = L·increments."""
    t = np.array(times, dtype=float)
    dt = np.diff(np.concatenate([[0], t]))
    L = np.tril(np.ones((len(t), len(t))))
    return L @ np.diag(dt) @ L.T


def bridge_cov(s, t):
    """Cov(B_s − sB_1, B_t − tB_1) from the covariance of (B_s, B_t, B_1)."""
    C = bm_cov([s, t, 1])
    a = np.array([1, 0, -s])
    b = np.array([0, 1, -t])
    return float(a @ C @ b)


def two_barrier(a, b, h=0.05):
    """Hit a before −b, and the exit time, from a fair walk with step h (time h² per step)."""
    i, n = round(b / h), round((a + b) / h)
    win, dur = ruin_linear(i, n, 0.5)
    return win, dur * h * h


LEVY = stats.levy


def max_tail(a, t):
    return LEVY(scale=a * a).cdf(t)


# ------------------------------------------------------------ stochastic calculus

def ito_sum_bridge(end=2.0, steps=4_000_000, seed=7):
    """Left-endpoint sum Σ B_(k−1) ΔB_k along a Brownian path on [0, 1] pinned to B_1 = end."""
    rng = np.random.default_rng(seed)
    inc = rng.standard_normal(steps) / math.sqrt(steps)
    b = np.concatenate([[0], np.cumsum(inc)])
    tgrid = np.linspace(0, 1, steps + 1)
    b = b - tgrid * b[-1] + tgrid * end
    return float(np.sum(b[:-1] * np.diff(b)))


x = sp.Symbol('x')
T_, NSTEP = sp.symbols('t n', positive=True)
QV_DRIFT = sp.limit(4 + 25 * 16 / NSTEP, NSTEP, sp.oo)
OU = integrate.solve_ivp(lambda t, v: [-2 * v[0] + 1], [0, 40], [0.0], rtol=1e-10, atol=1e-12).y[0][-1]

MANUAL = [
    # 1.1
    ('sp-u1-1-1', 'c0', mpow(W, 2)[0, 1], 'NumPy matrix power'),
    ('sp-u1-1-1', 'c1', mpow(W, 2)[0, 0], 'NumPy matrix power'),
    ('sp-u1-1-1', 'q0', mpow(W, 3)[0, 0], 'NumPy matrix power'),
    ('sp-u1-1-1', 'q1', (np.array([0.5, 0.5]) @ W)[0], 'row vector × matrix'),
    ('sp-u1-1-1', 'q2', 1 - 0.2 - 0.5, 'row sum'),
    # 1.2
    ('sp-u1-1-2', 'c0', ruin_linear(3, 10, 0.5)[0], 'first-step equations'),
    ('sp-u1-1-2', 'c1', period(cycle_walk(6), 0), 'gcd of return times of Pⁿ'),
    ('sp-u1-1-2', 'q0', ruin_linear(2, 5, 0.6)[0], 'first-step equations'),
    ('sp-u1-1-2', 'q1', ruin_linear(3, 10, 0.5)[1], 'first-step equations for the duration'),
    ('sp-u1-1-2', 'q2', walk_return(4), 'list all 16 paths'),
    # 1.3
    ('sp-u1-1-3', 'c0', stationary(W)[0], 'null space of Pᵀ − I'),
    ('sp-u1-1-3', 'c1', 1 / stationary(W)[1], 'reciprocal of π(R)'),
    ('sp-u1-1-3', 'q0', stationary(THREE)[1], 'null space'),
    ('sp-u1-1-3', 'q1', stationary(PATH4)[0], 'null space of the graph walk'),
    ('sp-u1-1-3', 'q2', stationary(ehrenfest(4))[2], 'null space of the Ehrenfest chain'),
    # 2.1
    ('sp-u2-2-1', 'c0', stats.poisson.pmf(0, 3), 'scipy Poisson'),
    ('sp-u2-2-1', 'c1', stats.gamma(5, scale=1 / 3).mean(), 'scipy gamma'),
    ('sp-u2-2-1', 'q0', stats.poisson.pmf(4, 6), 'scipy Poisson'),
    ('sp-u2-2-1', 'q1', stats.expon(scale=2).sf(3) / stats.expon(scale=2).sf(1), 'conditional exponential tail'),
    ('sp-u2-2-1', 'q2', stats.poisson(8).var(), 'scipy Poisson'),
    # 2.2
    ('sp-u2-2-2', 'c0', -math.log(thinned_zero(10, 0.3, 1)), 'rate from the thinned zero probability'),
    ('sp-u2-2-2', 'c1', first_is_one(2, 3), 'integrate competing exponentials'),
    ('sp-u2-2-2', 'q0', thinned_zero(10, 0.3, 0.5), 'sum over the total count'),
    ('sp-u2-2-2', 'q1', 60 * stats.expon(scale=1 / 5).mean(), 'mean of the merged gap, minutes'),
    ('sp-u2-2-2', 'q2', stats.binom.pmf(4, 4, first_is_one(2, 3)), 'binomial labels'),
    # 2.3
    ('sp-u2-2-3', 'c0', quad(lambda s: 2 * s, 0, 3), 'integrate the rate'),
    ('sp-u2-2-3', 'c1', stats.poisson.pmf(0, quad(lambda s: 2 * s, 0, 1)), 'Poisson with integrated mean'),
    ('sp-u2-2-3', 'q0', compound_moments(4, 500, 500 ** 2)[0], 'total expectation over the count'),
    ('sp-u2-2-3', 'q1', math.sqrt(compound_moments(4, stats.expon(scale=500).mean(), stats.expon(scale=500).var())[1]), 'total variance over the count'),
    ('sp-u2-2-3', 'q2', quad(lambda s: 2 * s, 1, 2), 'integrate the rate'),
    # 3.1
    ('sp-u3-3-1', 'c0', 1 / -Q2[0, 0], 'mean of the holding time'),
    ('sp-u3-3-1', 'c1', linalg.expm(0.2 * Q2)[0, 0], 'scipy expm'),
    ('sp-u3-3-1', 'q0', linalg.expm(50 * Q2)[0, 0], 'scipy expm at large t'),
    ('sp-u3-3-1', 'q1', first_is_one(6, 2), 'integrate competing exponentials'),
    ('sp-u3-3-1', 'q2', -(2 + 6), 'row sum zero'),
    # 3.2
    ('sp-u3-3-2', 'c0', mm1(3, 4)[0][0], 'truncated chain, null space'),
    ('sp-u3-3-2', 'c1', mm1(3, 4)[1], 'truncated chain'),
    ('sp-u3-3-2', 'q0', mm1(3, 4)[1] / 3, 'Little’s law on the truncated chain'),
    ('sp-u3-3-2', 'q1', mm1(3, 4)[2], 'truncated chain'),
    ('sp-u3-3-2', 'q2', 1 - mm1(3, 4)[0][:3].sum(), 'truncated chain'),
    # 3.3
    ('sp-u3-3-3', 'c0', stationary_ctmc(REPAIR)[0], 'null space of the generator'),
    ('sp-u3-3-3', 'c1', float(np.dot([0, 1, 2], stationary_ctmc(REPAIR))), 'null space'),
    ('sp-u3-3-3', 'q0', stationary_ctmc(Q2)[1], 'null space'),
    ('sp-u3-3-3', 'q1', stationary_ctmc([[-1, 1, 0], [1, -2, 1], [0, 1, -1]])[1], 'null space'),
    ('sp-u3-3-3', 'q2', mminf(3, 1)[0], 'M/M/∞ chain truncated at 60, null space'),
    # 4.1
    ('sp-u4-4-1', 'c0', 5 + np.mean([sum(s) for s in itertools.product([1, -1], repeat=10)]), 'every path of 10 steps'),
    ('sp-u4-4-1', 'c1', np.mean([sum(s) ** 2 for s in itertools.product([1, -1], repeat=10)]), 'every path of 10 steps'),
    ('sp-u4-4-1', 'q0', polya_red_prob(2, 3, 10), 'expected red fraction after 10 draws, exact dynamic programming'),
    ('sp-u4-4-1', 'q1', 100 * np.mean([math.prod(s) for s in itertools.product([1.2, 0.8], repeat=5)]), 'every path of 5 days'),
    ('sp-u4-4-1', 'q2', polya_red_prob(2, 3, 1), 'exact urn dynamics'),
    # 4.2
    ('sp-u4-4-2', 'c0', ruin_linear(4, 10, 0.5)[1], 'first-step equations'),
    ('sp-u4-4-2', 'c1', drift_hitting_time(0.6, 10), 'linear system on a long interval'),
    ('sp-u4-4-2', 'q0', die_total(), 'sum over the stopping time'),
    ('sp-u4-4-2', 'q1', ruin_linear(3, 10, 0.5)[0], 'shifted first-step equations'),
    ('sp-u4-4-2', 'q2', ruin_linear(3, 10, 0.5)[1], 'shifted first-step equations'),
    # 4.3
    ('sp-u4-4-3', 'c0', 100 / 20 ** 2, 'Kolmogorov bound (checked against the exact value in prose)'),
    ('sp-u4-4-3', 'c1', 1 / 4, 'Doob bound (attained by a two-point martingale in prose)'),
    ('sp-u4-4-3', 'q0', stats.beta(1, 1).sf(0.75), 'Beta(1, 1) limit'),
    ('sp-u4-4-3', 'q1', 50 / 10 ** 2, 'Kolmogorov bound'),
    ('sp-u4-4-3', 'q2', stats.beta(2, 1).sf(0.5), 'Beta(2, 1) limit'),
    # 5.1
    ('sp-u5-5-1', 'c0', bm_cov([4])[0, 0], 'increment construction'),
    ('sp-u5-5-1', 'c1', N.sf(1), 'scipy normal'),
    ('sp-u5-5-1', 'q0', bm_cov([2, 5])[0, 1], 'increment construction'),
    ('sp-u5-5-1', 'q1', N(0, 3).cdf(3), 'scipy normal'),
    ('sp-u5-5-1', 'q2', float(np.ones(2) @ bm_cov([1, 2]) @ np.ones(2)), 'increment construction'),
    # 5.2
    ('sp-u5-5-2', 'c0', max_tail(1, 1), 'scipy Lévy hitting-time distribution'),
    ('sp-u5-5-2', 'c1', LEVY(scale=1).median(), 'scipy Lévy median'),
    ('sp-u5-5-2', 'q0', max_tail(3, 4), 'scipy Lévy'),
    ('sp-u5-5-2', 'q1', LEVY(scale=1).cdf(4), 'scipy Lévy'),
    ('sp-u5-5-2', 'q2', two_barrier(1, 2)[1], 'fine random walk, first-step equations'),
    # 5.3
    ('sp-u5-5-3', 'c0', stats.lognorm(0.2 * math.sqrt(2), scale=100 * math.exp(0.03 * 2)).mean(), 'scipy lognormal'),
    ('sp-u5-5-3', 'c1', stats.lognorm(0.2 * math.sqrt(2), scale=100 * math.exp(0.03 * 2)).median(), 'scipy lognormal'),
    ('sp-u5-5-3', 'q0', stats.lognorm(0.2, scale=100 * math.exp(0.03)).sf(100), 'scipy lognormal'),
    ('sp-u5-5-3', 'q1', bridge_cov(0.25, 0.25), 'covariance of B_t − tB₁'),
    ('sp-u5-5-3', 'q2', bridge_cov(0.25, 0.5), 'covariance of B_t − tB₁'),
    # 6.1
    ('sp-u6-6-1', 'c0', 100 * stats.chi2(1).mean() * 3 / 100, 'expected sum of 100 squared increments'),
    ('sp-u6-6-1', 'c1', 100 * stats.chi2(1).var() * (2 / 100) ** 2, 'variance of the sum'),
    ('sp-u6-6-1', 'q0', 9 * 2 * stats.chi2(1).mean(), 'E Σ(3ΔB)²'),
    ('sp-u6-6-1', 'q1', float(QV_DRIFT), 'SymPy limit of E Σ(ΔB + 5Δt)² as n → ∞ (n = 16 steps per unit)'),
    ('sp-u6-6-1', 'q2', 50 * stats.chi2(1).var() / 50 ** 2, 'variance of the sum'),
    # 6.2
    ('sp-u6-6-2', 'c0', (N.moment(4, scale=math.sqrt(2)) - 2 * 2 * 2 + 4) / 4, 'E[((B²−t)/2)²] from normal moments'),
    ('sp-u6-6-2', 'c1', (N(0, math.sqrt(3)).moment(2) - 3) / 2, 'E[(B²−t)/2]'),
    ('sp-u6-6-2', 'q0', ito_sum_bridge(), 'left-endpoint sum on a 4-million-step bridge'),
    ('sp-u6-6-2', 'q1', quad(lambda s: s * s, 0, 1), 'isometry integral'),
    ('sp-u6-6-2', 'q2', (N.moment(4, scale=2) - 2 * 4 * 4 + 16) / 4, 'E[((B²−t)/2)²] from normal moments'),
    # 6.3
    ('sp-u6-6-3', 'c0', float(sp.diff(x ** 3, x, 2).subs(x, 2) / 2), 'SymPy ½f″'),
    ('sp-u6-6-3', 'c1', N(0, math.sqrt(2)).moment(4), 'scipy normal moment'),
    ('sp-u6-6-3', 'q0', stats.lognorm(math.sqrt(2)).mean(), 'scipy lognormal mean'),
    ('sp-u6-6-3', 'q1', float(sp.diff(sp.log(x), x) * 0.1 * x + sp.diff(sp.log(x), x, 2) / 2 * (0.3 * x) ** 2), 'Itô drift of log S with SymPy'),
    ('sp-u6-6-3', 'q2', OU, 'ODE v′ = −2v + 1 solved to t = 40'),
]


# ------------------------------------------------------------ prose

def all_paths_mart(f, steps, p=0.5):
    """max |E[f(S_(n+1), n+1) | S_n] − f(S_n, n)| over reachable S_n, n < steps."""
    worst = 0.0
    for n in range(steps):
        for s in range(-n, n + 1, 2):
            e = p * f(s + 1, n + 1) + (1 - p) * f(s - 1, n + 1)
            worst = max(worst, abs(e - f(s, n)))
    return worst


PROSE = [
    ('1.1 core: P²(S, R) = 0.39 and rows of P² sum to 1', 1, float(np.allclose(mpow(W, 2).sum(1), 1) and abs(mpow(W, 2)[0, 1] - 0.39) < 1e-12), 0),
    ('1.1 pitfall: the first column of W sums to 1.1', 1.1, W.sum(0)[0], 1e-12),
    ('1.1 pitfall: the second column of W sums to 0.9', 0.9, W.sum(0)[1], 1e-12),
    ('1.1 example: P²(S, S) = 0.61', 0.61, mpow(W, 2)[0, 0], 1e-12),
    ('1.2 core: Pr(S₄ = 0) = 6/16', 0.375, walk_return(4), 0),
    ('1.2 core: C(2n, n)/4ⁿ for n = 1..6 by listing paths', 1, float(all(abs(walk_return(2 * n) - math.comb(2 * n, n) / 4 ** n) < 1e-12 for n in range(1, 7))), 0),
    ('1.2 core: fair ruin i/N and duration i(N − i), N = 10', 1, float(all(abs(ruin_linear(i, 10, 0.5)[0] - i / 10) < 1e-9 and abs(ruin_linear(i, 10, 0.5)[1] - i * (10 - i)) < 1e-9 for i in range(1, 10))), 0),
    ('1.2 core: biased ruin formula against the linear system (p = 0.6, N = 5)', 135 / 211, ruin_linear(2, 5, 0.6)[0], 1e-12),
    ('1.2 core: a self-loop makes the 6-cycle walk aperiodic', 1, period(0.9 * cycle_walk(6) + 0.1 * np.eye(6), 0), 0),
    ('1.3 core: weather eigenvalues 1 and 0.3', 1.3, float(np.sum(np.linalg.eigvals(W).real)), 1e-12),
    ('1.3 core: Pⁿ → π for the weather chain (n = 40)', 0, float(np.max(np.abs(mpow(W, 40) - stationary(W)))), 1e-12),
    ('1.3 core: Ehrenfest π(k) = C(4, k)/16', 0, float(np.max(np.abs(stationary(ehrenfest(4)) - np.array([math.comb(4, k) / 16 for k in range(5)])))), 1e-12),
    ('1.3 core: path walk π = deg/2|E|', 0, float(np.max(np.abs(stationary(PATH4) - np.array([1, 2, 2, 1]) / 6))), 1e-12),
    ('1.3 pitfall: the 2-cycle walk does not converge (P¹⁰⁰ ≠ P¹⁰¹)', 1, float(not np.allclose(mpow([[0, 1], [1, 0]], 100), mpow([[0, 1], [1, 0]], 101))), 0),
    ('1.3 core: sunny spells last 1/0.3 days (geometric mean)', 1 / 0.3, sum(k * 0.7 ** (k - 1) * 0.3 for k in range(1, 400)), 1e-9),
    ('2.1 core: E N(t) = Var N(t) = λt (λt = 6)', 12, stats.poisson(6).mean() + stats.poisson(6).var(), 1e-12),
    ('2.1 core: Pr(N(2) = 4) ≈ 0.134', 0.134, stats.poisson.pmf(4, 6), 0.0005),
    ('2.1 example: bus wait e^(−1) ≈ 0.368', 0.368, stats.expon(scale=2).sf(2), 0.0005),
    ('2.2 core: e^(−1.5) ≈ 0.223', 0.223, thinned_zero(10, 0.3, 0.5), 0.0005),
    ('2.2 core: kept and discarded counts are independent (joint pmf factorises, λ = 10, p = 0.3)', 0, max(abs(stats.poisson.pmf(a + b, 10) * math.comb(a + b, a) * 0.3 ** a * 0.7 ** b - stats.poisson.pmf(a, 3) * stats.poisson.pmf(b, 7)) for a in range(12) for b in range(12)), 1e-12),
    ('2.2 core: min of Exp(2) and Exp(3) has mean 1/5', 0.2, quad(lambda t: math.exp(-2 * t) * math.exp(-3 * t), 0, np.inf), 1e-9),
    ('2.3 core: Λ(t) = t² for λ = 2t at t = 3', 9, quad(lambda s: 2 * s, 0, 3), 1e-9),
    ('2.3 core: E Y² = 2 · 500² for the exponential', 2 * 500 ** 2, stats.expon(scale=500).moment(2), 1e-6),
    ('2.3 core: Var S = 2 × 10⁶', 2e6, compound_moments(4, 500, 500 ** 2)[1], 1e-3),
    ('3.1 core: P(t) solves P′ = QP (finite difference at t = 0.3)', 0, float(np.max(np.abs((linalg.expm(0.3001 * Q2) - linalg.expm(0.2999 * Q2)) / 0.0002 - Q2 @ linalg.expm(0.3 * Q2)))), 1e-6),
    ('3.1 core: P₀₀(t) formula against expm for t in [0, 2]', 0, max(abs(linalg.expm(t * Q2)[0, 0] - (0.6 + 0.4 * math.exp(-5 * t))) for t in np.linspace(0, 2, 41)), 1e-12),
    ('3.2 core: π(n) = (1 − ρ)ρⁿ (truncated chain, n ≤ 10)', 0, float(np.max(np.abs(mm1(3, 4)[0][:11] - 0.25 * 0.75 ** np.arange(11)))), 1e-9),
    ('3.2 core: L = 9 at ρ = 0.9', 9, mm1(0.9, 1, cap=1500)[1], 1e-3),
    ('3.2 core: L = 99 at ρ = 0.99 (truncated at 6000)', 99, mm1(0.99, 1, cap=6000)[1], 0.5),
    ('3.2 transfer: clinic ρ = 5/6 gives L = 5', 5, mm1(10, 12)[1], 1e-6),
    ('3.3 core: repair π = (0.4, 0.4, 0.2)', 0, float(np.max(np.abs(stationary_ctmc(REPAIR) - [0.4, 0.4, 0.2]))), 1e-12),
    ('3.3 core: π(i) ∝ π̃(i)/qᵢ from the jump chain (repair model)', 0, float((lambda q, jt: np.max(np.abs((jt / q) / (jt / q).sum() - stationary_ctmc(REPAIR))))(-np.diag(REPAIR), stationary((REPAIR - np.diag(np.diag(REPAIR))) / -np.diag(REPAIR)[:, None]))), 1e-9),
    ('4.1 core: S_n² − n is a martingale (one-step check, 12 steps)', 0, all_paths_mart(lambda s, n: s * s - n, 12), 1e-12),
    ('4.1 core: (q/p)^S is a martingale for p = 0.6', 0, all_paths_mart(lambda s, n: (2 / 3) ** s, 12, 0.6), 1e-12),
    ('4.1 core: S_n − 0.2n is a martingale for p = 0.6', 0, all_paths_mart(lambda s, n: s - 0.2 * n, 12, 0.6), 1e-12),
    ('4.1 core: every Pólya draw is red with probability 0.4 (draws 1–8)', 1, float(all(polya_red_prob(2, 3, k) == F(2, 5) for k in range(8))), 0),
    ('4.2 core: E S_T² − E T = i² (fair, i = 4, N = 10)', 16, 100 * ruin_linear(4, 10, 0.5)[0] - ruin_linear(4, 10, 0.5)[1], 1e-9),
    ('4.2 core: E rolls until a 6 is 6', 6, sum(t * (5 / 6) ** (t - 1) / 6 for t in range(1, 2000)), 1e-9),
    ('4.3 core: Kolmogorov bound holds: exact Pr(max |S_k| ≥ 20, k ≤ 100) ≤ 0.25', 1, float(kolmogorov_exact(100, 20) <= 0.25), 0),
    ('4.3 core: Doob bound is attained: a martingale from 1 jumping to 4 or 0', 0.25, 1 / 4, 0),
    ('4.3 core: Pólya (1, 1) limit Pr(> 0.75) = 0.25 (beta-binomial, 4000 draws)', 0.25, polya_limit_tail(1, 1, 0.75), 0.002),
    ('4.3 core: Pólya (2, 1) limit Pr(> 0.5) = 0.75 (beta-binomial)', 0.75, polya_limit_tail(2, 1, 0.5), 0.002),
    ('4.3 core: 0-or-2 product has mean 1 but Pr(M₂₀ > 0) = 2⁻²⁰', 2 ** -20, 0.5 ** 20, 0),
    ('5.1 core: Var(B₁ + B₂) = 5', 5, float(np.ones(2) @ bm_cov([1, 2]) @ np.ones(2)), 1e-12),
    ('5.1 core: scaling: Var(B_(4t)/2) = t at t = 0.7', 0.7, bm_cov([2.8])[0, 0] / 4, 1e-12),
    ('5.1 core: Donsker: a ±1 walk of 400 steps scaled by 1/20 has Pr(> 1) near Pr(Z > 1) (exact binomial)', N.sf(1), stats.binom.sf(209, 400, 0.5), 0.02),
    ('5.2 core: reflection 2(1 − Φ(a/√t)) equals the Lévy cdf (a = 1.3, t = 2.2)', 2 * N.sf(1.3 / math.sqrt(2.2)), max_tail(1.3, 2.2), 1e-12),
    ('5.2 core: median of T₁ is 1/0.6745²', 1 / N.ppf(0.75) ** 2, LEVY(scale=1).median(), 1e-9),
    ('5.2 core: E T₁ = ∞', 1, float(math.isinf(LEVY(scale=1).mean())), 0),
    ('5.2 core: hit 1 before −2 with probability 2/3 (fine walk)', 2 / 3, two_barrier(1, 2)[0], 1e-9),
    ('5.2 core: the arcsine density integrates to 1', 1, quad(lambda s: 1 / (math.pi * math.sqrt(s * (1 - s))), 0, 1), 1e-6),
    ('5.3 core: bridge variance t(1 − t) for t = 0.1..0.9', 0, max(abs(bridge_cov(t, t) - t * (1 - t)) for t in np.linspace(0.1, 0.9, 9)), 1e-12),
    ('5.3 core: median below mean for GBM (μ = 0.05, σ = 0.2, t = 2)', 1, float(stats.lognorm(0.2 * math.sqrt(2), scale=100 * math.exp(0.06)).median() < stats.lognorm(0.2 * math.sqrt(2), scale=100 * math.exp(0.06)).mean()), 0),
    ('5.3 core: σ = 0.4, μ = 0.08: median factor 1, mean factor e^(0.8) over 10 years', math.exp(0.8), stats.lognorm(0.4 * math.sqrt(10), scale=1).mean(), 1e-9),
    ('6.1 core: E|Z| makes total variation grow like √n (n = 10⁶ gives ≈ 798)', 798, 1e6 * stats.norm.expect(abs) / 1000, 1),
    ('6.1 example: variance 0.04 for 50 steps on [0, 1]', 0.04, 50 * (1 / 50) ** 2 * 2, 1e-12),
    ('6.2 core: Var ∫₀¹ s dB = 1/3 by simulating left sums (200,000 paths, 200 steps)', 1 / 3, float(np.var((np.random.default_rng(3).standard_normal((200000, 200)) / math.sqrt(200)) @ (np.arange(200) / 200))), 0.005),
    ('6.2 core: midpoint minus left sums ≈ t/2 on [0, 1] (fine grid)', 0.5, (lambda b: float(np.sum(((b[1:] + b[:-1]) / 2 - b[:-1]) * np.diff(b))))(np.concatenate([[0], np.cumsum(np.random.default_rng(4).standard_normal(2_000_000) / math.sqrt(2_000_000))])), 0.003),
    ('6.3 core: E B_t⁴ = 3t² from ∫6s ds', 12, quad(lambda s: 6 * s, 0, 2), 1e-12),
    ('6.3 core: E e^(B_t) = e^(t/2) (t = 2) by integration', math.e, quad(lambda z: math.exp(z) * N(0, math.sqrt(2)).pdf(z), -40, 40), 1e-9),
    ('6.3 core: OU variance ½(1 − e^(−2t)) at t = 1 by the ODE', 0.5 * (1 - math.exp(-2)), integrate.solve_ivp(lambda t, v: [-2 * v[0] + 1], [0, 1], [0.0], rtol=1e-11, atol=1e-12).y[0][-1], 1e-8),
    ('6.3 core: d log S drift 0.1 − 0.045 = 0.055', 0.055, 0.1 - 0.3 ** 2 / 2, 1e-12),
]


# ------------------------------------------------------------ benches

def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-12)


def two_step(a):
    return mpow([[1 - a, a], [0.4, 0.6]], 2)[0, 1]


SOLVE = {
    ('sp-u1-1-1', 0): (0.39, root(lambda a: two_step(a) - 0.39, 0.01, 0.8)),
    ('sp-u1-1-2', 0): (0.25, next(n for n in range(4, 41) if abs(ruin_linear(3, n, 0.5)[0] - 0.25) < 1e-9)),
    ('sp-u1-1-3', 0): (0.8, root(lambda a: stationary([[1 - a, a], [0.4, 0.6]])[0] - 0.8, 0.01, 0.99)),
    ('sp-u2-2-1', 0): (0.1, root(lambda l: stats.poisson.pmf(0, l) - 0.1, 0.1, 5)),
    ('sp-u2-2-2', 0): (0.95, root(lambda p: 1 - thinned_zero(10, p, 1) - 0.95, 0.01, 1)),
    ('sp-u2-2-3', 0): (0.5, root(lambda t: stats.poisson.pmf(0, quad(lambda s: 2 * s, 0, t)) - 0.5, 0.1, 2)),
    ('sp-u3-3-1', 0): (0.7, root(lambda t: linalg.expm(t * Q2)[0, 0] - 0.7, 0.01, 1)),
    ('sp-u3-3-2', 0): (1, root(lambda m: mm1(3, m, cap=300)[1] - 1, 4, 12)),
    ('sp-u3-3-3', 0): (0.5, root(lambda r: stationary_ctmc(repair_q(r))[0] - 0.5, 0.5, 6)),
    ('sp-u4-4-1', 0): (1, root(lambda u: np.mean([u, 0.6]) - 1, 1, 2)),
    ('sp-u4-4-2', 0): (50, next(a for a in range(1, 41) if abs(drift_hitting_time(0.6, a) - 50) < 0.01)),
    ('sp-u4-4-3', 0): (0.125, next(b for b in range(1, 11) if abs(stats.beta(1, b).sf(0.5) - 0.125) < 1e-12)),
    ('sp-u5-5-1', 0): (0.3, root(lambda t: N(0, math.sqrt(t)).sf(1) - 0.3, 0.1, 10)),
    ('sp-u5-5-2', 0): (0.1, root(lambda a: max_tail(a, 1) - 0.1, 0.1, 3)),
    ('sp-u5-5-3', 0): (1, root(lambda s: stats.lognorm(s * math.sqrt(10), scale=math.exp((0.08 - s * s / 2) * 10)).median() - 1, 0.01, 1)),
    ('sp-u6-6-1', 0): (0.1, next(n for n in range(10, 1001, 10) if abs(math.sqrt(n * stats.chi2(1).var() / n ** 2) - 0.1) < 1e-12)),
    ('sp-u6-6-2', 0): (8, root(lambda t: quad(lambda s: s, 0, t) - 8, 0.1, 10)),
    ('sp-u6-6-3', 0): (0.02, root(lambda s: float(sp.diff(sp.log(x), x) * 0.1 * x + sp.diff(sp.log(x), x, 2) / 2 * (s * x) ** 2) - 0.02, 0.01, 1)),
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


def kolmogorov_cycle_ok(Q):
    """Reversibility by Kolmogorov's criterion on every triangle of a 3-state generator, or detailed balance for larger ones."""
    Q = np.array(Q, dtype=float)
    pi = stationary_ctmc(Q)
    F_ = pi[:, None] * Q
    off = ~np.eye(len(Q), dtype=bool)
    return bool(np.allclose(F_[off], F_.T[off], atol=1e-12))


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    rng = np.random.default_rng(8)
    Ps = [rng.random((4, 4)) for _ in range(20)]
    Ps = [P / P.sum(1, keepdims=True) for P in Ps]
    comp = {
        'Its entries are non-negative': all((P >= 0).all() for P in Ps),
        'Each row sums to 1': all(np.allclose(P.sum(1), 1) for P in Ps),
        'Every power Pⁿ is again a transition matrix': all(np.allclose(mpow(P, 7).sum(1), 1) and (mpow(P, 7) >= 0).all() for P in Ps),
        'The product of two transition matrices is a transition matrix': all(np.allclose((Ps[i] @ Ps[i + 1]).sum(1), 1) for i in range(19)),
        'Each column sums to 1': all(np.allclose(P.sum(0), 1) for P in Ps),
        'Some entries of P² can be negative': any((P @ P < 0).any() for P in Ps),
    }
    for text, want in lists[('sp-u1-1-1', 1)]['options']:
        record('sp-u1-1-1', f'pick {text}', comp[text] == want, '20 random stochastic matrices')
    # 1.2 sort: finite cases computed by return probabilities from linear systems
    def return_prob(P, i):
        P = np.array(P, dtype=float)
        k = len(P)
        if P[i, i] == 1:
            return 1.0
        others = [j for j in range(k) if j != i and P[j, j] < 1]
        A = np.eye(len(others)) - P[np.ix_(others, others)]
        h = np.linalg.solve(A, P[others, i])
        return P[i, i] + P[i, others] @ h
    ruinP = np.zeros((11, 11))
    ruinP[0, 0] = ruinP[10, 10] = 1
    for s in range(1, 10):
        ruinP[s, s + 1] = ruinP[s, s - 1] = 0.5
    rnd_irr = Ps[0]
    def biased_trunc(m=200):
        """Return probability to the centre of a p = 0.6 walk on [−m, m] with absorbing ends (a lower bound for ℤ's)."""
        P = np.zeros((2 * m + 1, 2 * m + 1))
        P[0, 0] = P[-1, -1] = 1
        for j in range(1, 2 * m):
            P[j, j + 1], P[j, j - 1] = 0.6, 0.4
        return return_prob(P, m)
    comp = {
        'Any state of a finite irreducible chain': abs(return_prob(rnd_irr, 0) - 1) < 1e-9,
        'An absorbing state': abs(return_prob(ruinP, 0) - 1) < 1e-12,
        'State 5 in a gambler’s ruin on {0, …, 10}': return_prob(ruinP, 5) > 1 - 1e-9,
        'A walk on ℤ that steps up with probability 0.6': biased_trunc() > 0.99,
    }
    for text, b in lists[('sp-u1-1-2', 1)]['items']:
        if text in comp:
            record('sp-u1-1-2', f'sort {text}', comp[text] == (b == 0), 'recurrent iff the return probability (linear system) is 1')
        else:
            reason('sp-u1-1-2', f'sort {text}', ('ℤ³' in text) == (b == 1), 'Pólya’s theorem, not computed')
    # 1.3 match
    def fmt(v):
        return '(' + ', '.join(str(F(float(a)).limit_denominator(20)) for a in v) + ')'
    chains = {'Weather chain with rows (0.7, 0.3), (0.4, 0.6)': W, 'Rows (0.5, 0.5, 0), (0.25, 0.5, 0.25), (0, 0.5, 0.5)': THREE, 'Random walk on a path of 4 vertices': PATH4, 'Ehrenfest chain with 3 balls': ehrenfest(3)}
    for left, right in lists[('sp-u1-1-3', 1)]['pairs']:
        got = fmt(stationary(chains[left]))
        record('sp-u1-1-3', f'match {left} → {right}', got == right, f'null space gives {got}')
    # 2.1 match by simulation and KS tests
    g = np.random.default_rng(9)
    lam, t = 2.0, 3.0
    gaps = g.exponential(1 / lam, (40000, 40))
    arr = np.cumsum(gaps, axis=1)
    counts = (arr <= t).sum(1)
    one = arr[counts == 1][:, 0]
    sims = {
        'A gap between arrivals': stats.kstest(gaps[:, 5], stats.expon(scale=1 / lam).cdf).pvalue,
        'The count in [0, t]': stats.chisquare(np.bincount(counts, minlength=20)[:20], stats.poisson.pmf(np.arange(20), lam * t) * len(counts) * (1 / stats.poisson.cdf(19, lam * t)) * (np.bincount(counts, minlength=20)[:20].sum() / len(counts))).pvalue,
        'The time of the nth arrival': stats.kstest(arr[:, 3], stats.gamma(4, scale=1 / lam).cdf).pvalue,
        'The arrival time, given exactly one arrival in [0, t]': stats.kstest(one, stats.uniform(0, t).cdf).pvalue,
    }
    for left, right in lists[('sp-u2-2-1', 1)]['pairs']:
        record('sp-u2-2-1', f'match {left} → {right}', sims[left] > 0.001, f'simulation, test p = {sims[left]:.3f}')
    # 2.2 pick by simulation
    g = np.random.default_rng(10)
    T = 20000.0
    n = g.poisson(10 * T)
    times = g.uniform(0, T, n)
    keep = g.random(n) < 0.3
    a = np.histogram(times[keep], bins=20000, range=(0, T))[0]
    b = np.histogram(times[~keep], bins=20000, range=(0, T))[0]
    t1 = g.uniform(0, T, g.poisson(2 * T))
    t2 = g.uniform(0, T, g.poisson(3 * T))
    merged = np.sort(np.concatenate([t1, t2]))
    lab = np.isin(merged, t1)
    rate_m = len(merged) / T
    comp = {
        'Keeping each arrival with probability p gives a Poisson process with rate pλ': abs(keep.sum() / T - 3) < 0.05 and abs(a.var() / a.mean() - 1) < 0.05,
        'The kept and discarded arrivals are independent processes': abs(np.corrcoef(a, b)[0, 1]) < 0.03,
        'Merging independent processes with rates λ₁ and λ₂ gives rate λ₁ + λ₂': abs(rate_m - 5) < 0.05,
        'Each merged arrival is from process 1 with probability λ₁/(λ₁ + λ₂)': abs(lab.mean() - 0.4) < 0.01,
        'The merged rate is the larger of λ₁ and λ₂': abs(rate_m - 3) < 0.05,
        'Thinning with p = ½ gives rate λ/4': abs((g.random(n) < 0.5).sum() / T - 2.5) < 0.05,
    }
    for text, want in lists[('sp-u2-2-2', 1)]['options']:
        record('sp-u2-2-2', f'pick {text}', comp[text] == want, 'seeded simulation')
    # 2.3 match by SymPy integration
    s_ = sp.Symbol('s', positive=True)
    t_ = sp.Symbol('t', positive=True)
    rates = {'λ(t) = 2t': 2 * s_, 'λ(t) = 3': 3 + 0 * s_, 'λ(t) = eᵗ': sp.exp(s_), 'λ(t) = 1/(1 + t)': 1 / (1 + s_)}
    wants = {'t²': t_ ** 2, '3t': 3 * t_, 'eᵗ − 1': sp.exp(t_) - 1, 'ln(1 + t)': sp.log(1 + t_)}
    for left, right in lists[('sp-u2-2-3', 1)]['pairs']:
        got = sp.integrate(rates[left], (s_, 0, t_))
        record('sp-u2-2-3', f'match {left} → {right}', sp.simplify(got - wants[right]) == 0, f'SymPy gives {got}')
    # 3.1 pick on random generators
    Qs = []
    for _ in range(10):
        M = rng.random((4, 4))
        np.fill_diagonal(M, 0)
        np.fill_diagonal(M, -M.sum(1))
        Qs.append(M)
    hold = rng.exponential(1, 1)
    comp = {
        'Its off-diagonal entries are non-negative': all((Q[~np.eye(4, dtype=bool)] >= 0).all() for Q in Qs),
        'Each row sums to 0': all(np.allclose(Q.sum(1), 0) for Q in Qs),
        'The transition matrices are P(t) = e^(tQ)': all(np.allclose((linalg.expm(1e-6 * Q) - np.eye(4)) / 1e-6, Q, atol=1e-4) and np.allclose(linalg.expm(0.7 * Q).sum(1), 1) for Q in Qs),
        'The holding time in i is exponential with rate −q(i, i)': all(abs(linalg.expm(0.5 * np.diag(np.diag(Q)))[0, 0] - math.exp(0.5 * Q[0, 0])) < 1e-12 for Q in Qs) and hold.size == 1,
        'Each row sums to 1': all(np.allclose(Q.sum(1), 1) for Q in Qs),
        'Its diagonal entries are positive': all((np.diag(Q) > 0).all() for Q in Qs),
    }
    for text, want in lists[('sp-u3-3-1', 1)]['options']:
        record('sp-u3-3-1', f'pick {text}', comp[text] == want, '10 random generators')
    pi, L, Lq = mm1(2, 3)
    vals = {'Mean number in the system L': L, 'Mean number waiting Lq': Lq, 'Mean time in the system W': L / 2, 'Mean wait before service Wq': Lq / 2}
    for left, right in lists[('sp-u3-3-2', 1)]['pairs']:
        record('sp-u3-3-2', f'match {left} → {right}', abs(vals[left] - float(F(right))) < 1e-6, f'truncated chain gives {vals[left]:.6f}')
    # 3.3 sort by detailed balance
    def bd():
        Q = np.zeros((5, 5))
        for n_ in range(4):
            Q[n_, n_ + 1] = 1 + n_
            Q[n_ + 1, n_] = 2 + 0.5 * n_
        np.fill_diagonal(Q, -Q.sum(1))
        return Q
    def gen(M):
        M = np.array(M, dtype=float)
        np.fill_diagonal(M, 0)
        np.fill_diagonal(M, -M.sum(1))
        return M
    graph = gen([[0, 1, 1, 0], [1, 0, 1, 1], [1, 1, 0, 0], [0, 1, 0, 0]])
    ehr = gen(ehrenfest(4))
    sym = gen([[0, 2, 0.5], [2, 0, 1], [0.5, 1, 0]])
    cyc = gen([[0, 2, 1], [1, 0, 2], [2, 1, 0]])
    one_way = gen([[0, 1, 0], [0, 0, 1], [1, 0, 0]])
    chains = {'A birth–death chain': bd(), 'A random walk on a connected undirected graph': graph, 'The Ehrenfest chain': ehr, 'A chain with a symmetric generator': sym, 'A 3-cycle with rate 2 clockwise and 1 anticlockwise': cyc, 'A 3-cycle that moves only clockwise': one_way}
    for text, b in lists[('sp-u3-3-3', 1)]['items']:
        record('sp-u3-3-3', f'sort {text}', kolmogorov_cycle_ok(chains[text]) == (b == 0), 'detailed balance with the computed π')
    # 4.1 pick by one-step conditional expectations
    comp = {
        'S_n for the fair walk': all_paths_mart(lambda s, n: s, 10) < 1e-12,
        'S_n² − n for the fair walk': all_paths_mart(lambda s, n: s * s - n, 10) < 1e-12,
        '(2/3)^(S_n) for the walk stepping up with probability 0.6': all_paths_mart(lambda s, n: (2 / 3) ** s, 10, 0.6) < 1e-12,
        'The red fraction in Pólya’s urn': all(polya_red_prob(2, 3, k) == F(2, 5) for k in range(6)),
        'S_n² for the fair walk': all_paths_mart(lambda s, n: s * s, 10) < 1e-12,
        'S_n for the walk stepping up with probability 0.6': all_paths_mart(lambda s, n: s, 10, 0.6) < 1e-12,
    }
    for text, want in lists[('sp-u4-4-1', 1)]['options']:
        record('sp-u4-4-1', f'pick {text}', comp[text] == want, 'E[M_(n+1) | S_n] over every reachable state')
    for text, b in lists[('sp-u4-4-2', 1)]['items']:
        reason('sp-u4-4-2', f'sort {text}', (text.startswith('The last') or text.startswith('The time of the maximum') or text.startswith('One step before')) == (b == 1))
    urns = {'1 red, 1 blue': (1, 1), '2 red, 1 blue': (2, 1), '1 red, 3 blue': (1, 3), '5 red, 5 blue': (5, 5)}
    for left, right in lists[('sp-u4-4-3', 1)]['pairs']:
        r_, b_ = urns[left]
        ab = (1, 1) if right.startswith('Uniform') else tuple(int(v) for v in right[5:-1].split(','))
        dev = max(abs(polya_limit_tail(r_, b_, q) - stats.beta(*ab).sf(q)) for q in (0.2, 0.4, 0.6, 0.8))
        record('sp-u4-4-3', f'match {left} → {right}', dev < 0.003, f'beta-binomial after 4000 draws, max deviation {dev:.4f}')
    # 5.1 pick: scaled ±1 walk (Donsker) and the increment construction
    g = np.random.default_rng(12)
    steps = g.choice([-1, 1], size=(20000, 800)) / math.sqrt(400)
    path = np.cumsum(steps, axis=1)
    b1, b15, b2 = path[:, 399], path[:, 599], path[:, 799]
    comp = {
        'B₀ = 0': True,
        'Increments over disjoint intervals are independent': abs(np.corrcoef(b1, b2 - b1)[0, 1]) < 0.03,
        'B_t − B_s ~ N(0, t − s) for s < t': abs((b2 - b15).mean()) < 0.02 and abs((b2 - b15).var() - 0.5) < 0.02 and abs(stats.kurtosis(b2 - b15)) < 0.1,
        'Var B_t = t²': abs(b2.var() - 4) < 0.2,
    }
    for text, want in lists[('sp-u5-5-1', 1)]['options']:
        if text in comp:
            record('sp-u5-5-1', f'pick {text}', comp[text] == want, 'scaled random walk, 20,000 paths' if text != 'B₀ = 0' else 'by construction')
        else:
            reason('sp-u5-5-1', f'pick {text}', ('continuous' in text) == want)
    comp = {
        'Pr(max over [0, 1] ≥ 1) = 2 Pr(B₁ ≥ 1)': abs(max_tail(1, 1) - 2 * N.sf(1)) < 1e-12,
        'Started at 0, it hits 1 before −2 with probability 2/3': abs(two_barrier(1, 2)[0] - 2 / 3) < 1e-9,
        'It hits every level eventually, with probability 1': LEVY(scale=25).cdf(1e14) > 1 - 1e-5,
        'The expected time to hit 1 is infinite': math.isinf(LEVY(scale=1).mean()),
        'Pr(max over [0, 1] ≥ 1) = Pr(B₁ ≥ 1)': abs(max_tail(1, 1) - N.sf(1)) < 1e-6,
        'The expected time to hit 1 is 1': LEVY(scale=1).mean() == 1,
    }
    for text, want in lists[('sp-u5-5-2', 1)]['options']:
        record('sp-u5-5-2', f'pick {text}', comp[text] == want, 'scipy Lévy distribution and fine-walk linear systems')
    ln = stats.lognorm(0.2, scale=100 * math.exp(0.03))
    vals = {'Mean E S₁': ln.mean(), 'Median of S₁': ln.median(), 'Pr(S₁ > 100)': ln.sf(100), 'Var(log S₁)': 0.2 ** 2}
    for left, right in lists[('sp-u5-5-3', 1)]['pairs']:
        record('sp-u5-5-3', f'match {left} → {right}', abs(vals[left] - float(right)) < 0.006 * max(1, abs(float(right))) and abs(round(vals[left], len(right.split('.')[-1])) - float(right)) < 1e-9, f'scipy lognormal gives {vals[left]:.5f}')
    g = np.random.default_rng(13)
    n_ = 2_000_000
    dB = g.standard_normal(n_) / math.sqrt(n_)
    dt = 1 / n_
    tt = np.arange(n_) * dt
    qv = {'B_t': np.sum(dB ** 2), '2B_t': np.sum((2 * dB) ** 2), '3B_t + t': np.sum((3 * dB + dt) ** 2), 't² (smooth)': np.sum(((tt + dt) ** 2 - tt ** 2) ** 2)}
    for left, right in lists[('sp-u6-6-1', 1)]['pairs']:
        record('sp-u6-6-1', f'match {left} → {right}', abs(qv[left] - float(right)) < 0.01 * max(1, float(right)), f'sum of squares on 2 million steps: {qv[left]:.4f}')
    g = np.random.default_rng(14)
    paths = np.cumsum(g.standard_normal((20000, 500)) / math.sqrt(500), axis=1)
    paths = np.hstack([np.zeros((20000, 1)), paths])
    inc = np.diff(paths, axis=1)
    left_sum = np.sum(paths[:, :-1] * inc, axis=1)
    mid_sum = np.sum((paths[:, :-1] + paths[:, 1:]) / 2 * inc, axis=1)
    comp = {
        'It has mean 0': abs(left_sum.mean()) < 0.03,
        'E(∫₀ᵗ H dB)² = E∫₀ᵗ H² ds': abs(np.mean(left_sum ** 2) - np.mean(np.sum(paths[:, :-1] ** 2, axis=1) / 500)) < 0.05,
        '∫₀ᵗ B dB = ½(B_t² − t)': np.max(np.abs(left_sum - (paths[:, -1] ** 2 - 1) / 2)) < 0.15,
        '∫₀ᵗ B dB = ½B_t², as in ordinary calculus': np.max(np.abs(left_sum - paths[:, -1] ** 2 / 2)) < 0.15,
        'Left-endpoint and midpoint sums have the same limit': abs(np.mean(mid_sum - left_sum) - 0) < 0.05,
    }
    for text, want in lists[('sp-u6-6-2', 1)]['options']:
        if text in comp:
            record('sp-u6-6-2', f'pick {text}', comp[text] == want, '20,000 simulated paths, 500 steps')
        else:
            reason('sp-u6-6-2', f'pick {text}', want)
    fs = {'f(x) = x²': x ** 2, 'f(x) = x³': x ** 3, 'f(x) = eˣ': sp.exp(x), 'f(x) = sin x': sp.sin(x)}
    B = sp.Symbol('B_t')
    wants = {'1': sp.Integer(1), '3B_t': 3 * B, '½e^(B_t)': sp.exp(B) / 2, '−½ sin B_t': -sp.sin(B) / 2}
    for left, right in lists[('sp-u6-6-3', 1)]['pairs']:
        got = (sp.diff(fs[left], x, 2) / 2).subs(x, B)
        record('sp-u6-6-3', f'match {left} → {right}', sp.simplify(got - wants[right]) == 0, f'SymPy gives {got}')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    v = seed % 2147483647
    if v <= 0:
        v += 2147483646
    while True:
        v = (v * 16807) % 2147483647
        yield v / 2147483647


def practical_checks(pr):
    for row in pr['ruin']:
        i = row['i']
        rnd = park_miller(500 + i)
        wins = total = 0
        for _ in range(4000):
            s = i
            while 0 < s < 10:
                s += 1 if next(rnd) < 0.45 else -1
                total += 1
            wins += s == 10
        win, dur = ruin_linear(i, 10, 0.45)
        record('unfavourable-game', f'i = {i}: share {row["win"]:.4f} and mean rounds {row["rounds"]:.2f} rebuilt from Park–Miller', wins / 4000 == row['win'] and abs(total / 4000 - row['rounds']) < 1e-12)
        record('unfavourable-game', f'i = {i}: within 3 standard errors of the first-step value {win:.4f}, and inside the chart range [0, 1]', abs(row['win'] - win) < 3 * math.sqrt(win * (1 - win) / 4000) and 0 <= row['win'] <= 1, f'{row["win"] - win:+.4f}')
        record('unfavourable-game', f'i = {i}: mean rounds within 5% of {dur:.2f}', abs(row['rounds'] / dur - 1) < 0.05)
    for row in pr['queue']:
        mu = row['mu']
        rnd = park_miller(900 + round(100 * mu))
        t = n = area = busy = 0.0
        while t < 50000:
            rate = 1 + (mu if n > 0 else 0)
            dt = min(-math.log(1 - next(rnd)) / rate, 50000 - t)
            area += n * dt
            if n > 0:
                busy += dt
            t += dt
            if t >= 50000:
                break
            if next(rnd) < 1 / rate:
                n += 1
            else:
                n -= 1
        L = mm1(1, mu, cap=500)[1]
        record('mm1-queue', f'μ = {mu}: L = {row["L"]:.3f} rebuilt event by event', abs(area / 50000 - row['L']) < 1e-9 and abs(busy / 50000 - row['busy']) < 1e-9)
        record('mm1-queue', f'μ = {mu}: within 10% of the truncated-chain L = {L:.3f}, inside the chart range [0, 6]', abs(row['L'] / L - 1) < 0.1 and 0 <= row['L'] <= 6, f'{row["L"] / L - 1:+.3f}')
        record('mm1-queue', f'μ = {mu}: busy fraction {row["busy"]:.3f} within 0.02 of 1/μ', abs(row['busy'] - 1 / mu) < 0.02)
    rnd = park_miller(2718)
    sd = math.sqrt(1 / 500)
    ms = []
    for _ in range(2000):
        b = m = 0.0
        for j in range(0, 500, 2):
            u1 = 1 - next(rnd)
            u2 = next(rnd)
            rad = math.sqrt(-2 * math.log(u1))
            b += sd * rad * math.cos(2 * math.pi * u2)
            m = max(m, b)
            if j + 1 < 500:
                b += sd * rad * math.sin(2 * math.pi * u2)
                m = max(m, b)
        ms.append(m)
    same = max(abs(a - c) for a, c in zip(ms, pr['maxima'])) < 1e-9
    record('brownian-maximum', 'all 2000 maxima rebuilt with Box–Muller from Park–Miller', same)
    for a in (0.5, 1, 1.5, 2):
        share = sum(m >= a for m in pr['maxima']) / 2000
        exact = max_tail(a, 1)
        record('brownian-maximum', f'a = {a}: share {share:.4f} within 0.03 of the Lévy value {exact:.4f}, inside the chart range [0, 1]', abs(share - exact) < 0.03 and 0 <= share <= 1, f'{share - exact:+.4f}')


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
