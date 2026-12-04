#!/usr/bin/env python3
"""Independent verification of the Optimization & Operations Research course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_or_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - linear programs with SciPy's HiGHS (linprog), including its dual values
     and re-solves with changed data for sensitivity ranges;
   - vertices by intersecting every pair of boundary lines;
   - simplex pivots run as an explicit tableau with the minimum-ratio test;
   - knapsacks by enumerating all subsets and by SciPy's milp;
   - shortest paths and maximum flows with NetworkX (Dijkstra, Bellman–Ford,
     preflow-push) and cuts by enumeration;
   - convexity by NumPy eigenvalues, SymPy derivatives and random chord tests;
   - KKT points by SciPy's SLSQP and multipliers from finite differences of
     the optimal value;
   - gradient descent and SGD by running the iterations;
   - queues by formula and by a discrete-event simulation of an M/M/1 queue.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and pick items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value:
   the seeded Park–Miller streams, dynamic programming and SciPy milp for the
   knapsacks, branch and bound re-implemented, the least-squares line from
   NumPy, SGD re-run, and the newsvendor's profits and the exact critical
   ratio.

Run: python3 docs/verification/optimization_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and NetworkX.
Set OR_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from itertools import combinations

import networkx as nx
import numpy as np
import sympy as sp
from scipy import optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('OR_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_or_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14)


# ------------------------------------------------------------ the running LP

A_RUN = np.array([[1.0, 1.0], [2.0, 1.0], [0.0, 1.0]])
B_RUN = np.array([8.0, 12.0, 6.0])


def lp_max(c, A=A_RUN, b=B_RUN):
    """max cᵀx s.t. Ax ≤ b, x ≥ 0 by HiGHS; returns (x, value, duals)."""
    res = optimize.linprog(-np.asarray(c, float), A_ub=A, b_ub=b, bounds=[(0, None)] * len(c), method='highs')
    assert res.status == 0
    return res.x, -res.fun, -res.ineqlin.marginals


def vertices(A=A_RUN, b=B_RUN):
    rows = [(a, bb) for a, bb in zip(A, b)] + [(np.array([1.0, 0.0]), 0.0), (np.array([0.0, 1.0]), 0.0)]
    pts, meets = [], 0
    for (a1, b1), (a2, b2) in combinations(rows, 2):
        M = np.array([a1, a2])
        if abs(np.linalg.det(M)) < 1e-12:
            continue
        meets += 1
        p = np.linalg.solve(M, [b1, b2])
        if np.all(A @ p <= b + 1e-9) and np.all(p >= -1e-9) and not any(np.allclose(p, q) for q in pts):
            pts.append(p)
    return pts, meets


def simplex_trace(c, A=A_RUN, b=B_RUN):
    """Dantzig's rule on the slack tableau; returns the list of (min ratio, z after pivot)."""
    m, n = A.shape
    T = np.hstack([A, np.eye(m), b[:, None]]).astype(float)
    obj = np.concatenate([-np.asarray(c, float), np.zeros(m), [0.0]])
    trace = []
    while obj[:-1].min() < -1e-12:
        k = int(np.argmin(obj[:-1]))
        ratios = [T[i, -1] / T[i, k] if T[i, k] > 1e-12 else np.inf for i in range(m)]
        i = int(np.argmin(ratios))
        T[i] /= T[i, k]
        for j in range(m):
            if j != i:
                T[j] -= T[j, k] * T[i]
        obj -= obj[k] * T[i]
        trace.append((ratios[i], obj[-1]))
    return trace


BASIS = [0, 1, 4]  # x, y and s₃ in the columns of [A | I]


def basis_ranges():
    """Allowable ranges for b₁, b₂ (B⁻¹b ≥ 0) and c_x (reduced costs ≥ 0) of the optimal basis {x, y, s₃}."""
    full = np.hstack([A_RUN, np.eye(3)])
    Binv = np.linalg.inv(full[:, BASIS])
    out = {}
    for i in (0, 1):
        e = np.zeros(3)
        e[i] = 1
        base, slope = Binv @ B_RUN, Binv @ e
        # base + t·slope ≥ 0, with t the change in b_i
        lo = max((-base[j] / slope[j] for j in range(3) if slope[j] > 1e-12), default=-np.inf)
        hi = min((-base[j] / slope[j] for j in range(3) if slope[j] < -1e-12), default=np.inf)
        out[f'b{i + 1}'] = (B_RUN[i] + lo, B_RUN[i] + hi)
    nonbasic = [j for j in range(5) if j not in BASIS]
    def reduced(cx):
        c = np.array([cx, 3, 0, 0, 0])
        return c[BASIS] @ Binv @ full[:, nonbasic] - c[nonbasic]
    out['cx'] = (root(lambda t: min(reduced(t)), 0, 4), root(lambda t: min(reduced(t)), 4, 10))
    return out


def basis_same(c, A=A_RUN, b=B_RUN):
    """True if constraints 1 and 2 are both binding and 3 slack at the optimum."""
    x, _, _ = lp_max(c, A, b)
    s = b - A @ x
    return abs(s[0]) < 1e-9 and abs(s[1]) < 1e-9 and s[2] > 1e-9


# ------------------------------------------------------------ knapsack

KW, KV = [5, 4, 3, 2], [10, 7, 5, 3]
NAMES = 'ABCD'


def knap_enum(w, v, cap):
    best = 0
    for mask in range(1 << len(w)):
        tw = sum(w[i] for i in range(len(w)) if mask >> i & 1)
        if tw <= cap:
            best = max(best, sum(v[i] for i in range(len(w)) if mask >> i & 1))
    return best


def knap_lp(w, v, cap):
    res = optimize.linprog(-np.array(v, float), A_ub=[w], b_ub=[cap], bounds=[(0, 1)] * len(w), method='highs')
    return -res.fun


def knap_greedy(w, v, cap):
    order = sorted(range(len(w)), key=lambda i: -v[i] / w[i])
    tot = 0
    for i in order:
        if w[i] <= cap:
            cap -= w[i]
            tot += v[i]
    return tot


def knap_milp(w, v, cap):
    res = optimize.milp(-np.array(v, float), constraints=optimize.LinearConstraint([w], -np.inf, cap), integrality=np.ones(len(w)), bounds=optimize.Bounds(0, 1))
    return round(-res.fun)


# ------------------------------------------------------------ networks

def sp_graph(drop=()):
    G = nx.DiGraph()
    for u, v_, w in [('S', 'A', 4), ('S', 'B', 2), ('B', 'A', 1), ('A', 'C', 5), ('B', 'C', 8), ('B', 'D', 10), ('C', 'D', 2), ('C', 'T', 6), ('D', 'T', 3)]:
        if (u, v_) not in drop:
            G.add_edge(u, v_, weight=w)
    return G


def flow_graph(at=7, bt=10):
    G = nx.DiGraph()
    for u, v_, c in [('s', 'a', 10), ('s', 'b', 8), ('a', 'b', 4), ('a', 't', at), ('b', 't', bt)]:
        G.add_edge(u, v_, capacity=c)
    return G


def cut_caps(G):
    inner = [n for n in G if n not in ('s', 't')]
    out = {}
    for k in range(len(inner) + 1):
        for S in combinations(inner, k):
            side = {'s', *S}
            out[side_name(side)] = sum(d['capacity'] for u, v_, d in G.edges(data=True) if u in side and v_ not in side)
    return out


def side_name(side):
    return '{' + ', '.join(sorted(side, key=lambda n: (n != 's', n))) + '}'


# ------------------------------------------------------------ convexity and KKT

x, y = sp.symbols('x y', real=True)


def hessian(expr):
    return np.array(sp.hessian(expr, (x, y)).subs({x: 0, y: 0}), dtype=float)


def kkt(b):
    """Projection of (2, 1) onto x + y ≤ b by SLSQP; λ from −d(value)/db."""
    def val(bb):
        res = optimize.minimize(lambda p: (p[0] - 2) ** 2 + (p[1] - 1) ** 2, [0.0, 0.0], method='SLSQP',
                                constraints=[{'type': 'ineq', 'fun': lambda p: bb - p[0] - p[1]}], options={'ftol': 1e-14, 'maxiter': 200})
        return res.x, res.fun
    p, f = val(b)
    h = 1e-5
    lam = -(val(b + h)[1] - val(b - h)[1]) / (2 * h)
    return p, f, max(lam, 0.0)


def chord_convex(f, lo, hi, seed=0):
    rng = np.random.default_rng(seed)
    a, b = rng.uniform(lo, hi, 4000), rng.uniform(lo, hi, 4000)
    t = rng.uniform(0, 1, 4000)
    return bool(np.all(f(t * a + (1 - t) * b) <= t * f(a) + (1 - t) * f(b) + 1e-9))


# ------------------------------------------------------------ gradient methods, SGD, queues

def gd_quad(alpha, x0=(1.0, 1.0), n=1):
    p = np.array(x0)
    for _ in range(n):
        p = p - alpha * np.array([2 * p[0], 8 * p[1]])
    return p


def gd_factor(alpha, n=200):
    """Measured per-step factor of the error norm after n steps from (1, 1)."""
    p = gd_quad(alpha, n=n)
    q = gd_quad(alpha, n=n + 1)
    return np.linalg.norm(q) / np.linalg.norm(p)


SGD_A = np.array([1.0, 2.0, 3.0, 6.0])


def mm1_sim(lam, mu, n=400000, seed=3):
    """Mean time in system by the Lindley recursion; L by Little's law."""
    rng = np.random.default_rng(seed)
    inter = rng.exponential(1 / lam, n)
    serv = rng.exponential(1 / mu, n)
    wq = np.zeros(n)
    for i in range(1, n):
        wq[i] = max(0.0, wq[i - 1] + serv[i - 1] - inter[i])
    return float(np.mean(wq + serv))


_verts, _meets = vertices()
_x_run, _z_run, _u_run = lp_max([4, 3])
_trace = simplex_trace([4, 3])

MANUAL = [
    # 1.1
    ('or-u1-1-1', 'c0', optimize.linprog([-0.0, -1.0], A_ub=[[3, 1]], b_ub=[40], bounds=[(10, 10), (0, None)], method='highs').x[1], 'HiGHS: max chairs with x = 10'),
    ('or-u1-1-1', 'c1', len([(f, s) for f in range(3) for s in range(4)]), 'enumerate routes'),
    ('or-u1-1-1', 'q0', optimize.linprog([1.0], A_ub=[[-15.0]], b_ub=[-(60 - 30)], bounds=[(0, None)], method='highs').fun, 'HiGHS: min B'),
    ('or-u1-1-1', 'q1', len(range(3)) + len(range(5)), 'one row per warehouse and store'),
    ('or-u1-1-1', 'q2', (B_RUN - A_RUN @ [3, 4])[1], 'slack vector at (3, 4)'),
    # 1.2
    ('or-u1-1-2', 'c0', sp.nsimplify(120 - 40 - 2 * 15), 'price minus costs'),
    ('or-u1-1-2', 'c1', np.dot([4, 3], [4, 4]), 'dot product'),
    ('or-u1-1-2', 'q0', np.dot([3, -2], [2, 5]), 'dot product'),
    ('or-u1-1-2', 'q1', 0.7 * 100 - 0.3 * 40, 'weighted sum'),
    ('or-u1-1-2', 'q2', optimize.linprog([1.0], A_ub=[[-1.0], [-1.0]], b_ub=[-abs(2 - 5), -abs(7 - 3)], bounds=[(None, None)], method='highs').fun, 'HiGHS: min t, t ≥ dᵢ'),
    # 2.1
    ('or-u2-2-1', 'c0', len(_verts), 'feasible pairwise intersections'),
    ('or-u2-2-1', 'c1', _z_run, 'HiGHS'),
    ('or-u2-2-1', 'q0', np.linalg.solve([[1, 1], [0, 1]], [8, 6])[0], 'solve x + y = 8, y = 6'),
    ('or-u2-2-1', 'q1', lp_max([2, 3])[1], 'HiGHS'),
    ('or-u2-2-1', 'q2', _meets, 'nonsingular pairs of boundary lines'),
    # 2.2
    ('or-u2-2-2', 'c0', _trace[0][0], 'tableau: first minimum ratio'),
    ('or-u2-2-2', 'c1', _trace[0][1], 'tableau: z after first pivot'),
    ('or-u2-2-2', 'q0', A_RUN.shape[0], 'one basic variable per row'),
    ('or-u2-2-2', 'q1', _trace[1][0], 'tableau: second minimum ratio'),
    ('or-u2-2-2', 'q2', len(_trace), 'tableau: pivots to optimality'),
    # 2.3
    ('or-u2-2-3', 'c0', B_RUN @ _u_run, 'HiGHS dual values'),
    ('or-u2-2-3', 'c1', B_RUN @ [4, 0, 0] if np.all(A_RUN.T @ [4, 0, 0] >= [4, 3]) else np.nan, 'feasibility checked, then bᵀu'),
    ('or-u2-2-3', 'q0', B_RUN @ [0, 2, 1] if np.all(A_RUN.T @ [0, 2, 1] >= [4, 3]) else np.nan, 'feasibility checked, then bᵀu'),
    ('or-u2-2-3', 'q1', (B_RUN - A_RUN @ _x_run)[2], 'slack of row 3 at the HiGHS optimum'),
    ('or-u2-2-3', 'q2', B_RUN @ [4, 0, 0] - np.dot([4, 3], [6, 0]), 'bound minus plan value'),
    # 2.4
    ('or-u2-2-4', 'c0', lp_max([4, 3], b=np.array([9.0, 12, 6]))[1], 'HiGHS re-solve with b₁ = 9'),
    ('or-u2-2-4', 'c1', basis_ranges()['cx'][1], 'reduced costs of the basis {x, y, s₃} reach 0'),
    ('or-u2-2-4', 'q0', _u_run[1], 'HiGHS dual of row 2'),
    ('or-u2-2-4', 'q1', basis_ranges()['b1'][0], 'B⁻¹b ≥ 0 for the basis {x, y, s₃}'),
    ('or-u2-2-4', 'q2', lp_max([4, 3], b=np.array([8.0, 14, 6]))[1], 'HiGHS re-solve with b₂ = 14'),
    # 3.1
    ('or-u3-3-1', 'c0', knap_lp(KW, KV, 10), 'HiGHS on the relaxation'),
    ('or-u3-3-1', 'c1', knap_milp(KW, KV, 10), 'SciPy milp'),
    ('or-u3-3-1', 'q0', knap_greedy(KW, KV, 10), 'greedy run'),
    ('or-u3-3-1', 'q1', knap_lp(KW, KV, 10) - knap_enum(KW, KV, 10), 'relaxation minus enumeration'),
    ('or-u3-3-1', 'q2', 1 << len(KW), 'subsets'),
    # 3.2
    ('or-u3-3-2', 'c0', nx.dijkstra_path_length(sp_graph(), 'S', 'C'), 'NetworkX Dijkstra'),
    ('or-u3-3-2', 'c1', nx.bellman_ford_path_length(sp_graph(), 'S', 'T'), 'NetworkX Bellman–Ford'),
    ('or-u3-3-2', 'q0', len(nx.dijkstra_path(sp_graph(), 'S', 'T')) - 1, 'arcs on the Dijkstra path'),
    ('or-u3-3-2', 'q1', nx.dijkstra_path_length(sp_graph(drop={('B', 'A')}), 'S', 'T'), 'Dijkstra without B→A'),
    ('or-u3-3-2', 'q2', sp_graph().number_of_nodes() - 1, 'n − 1'),
    # 3.3
    ('or-u3-3-3', 'c0', cut_caps(flow_graph())['{s, a}'], 'cut enumeration'),
    ('or-u3-3-3', 'c1', nx.maximum_flow_value(flow_graph(), 's', 't'), 'NetworkX preflow-push'),
    ('or-u3-3-3', 'q0', len(cut_caps(flow_graph())), 'cut enumeration'),
    ('or-u3-3-3', 'q1', nx.maximum_flow_value(flow_graph(bt=12), 's', 't'), 'NetworkX with b→t = 12'),
    ('or-u3-3-3', 'q2', min(d['capacity'] for d in (flow_graph().edges['s', 'a'], flow_graph().edges['a', 't'])), 'bottleneck of s→a→t'),
    # 4.1
    ('or-u4-4-1', 'c0', (1 + 9) / 2 - 2 ** 2, 'chord minus function'),
    ('or-u4-4-1', 'c1', min(np.linalg.eigvalsh(hessian(x ** 2 + x * y + y ** 2))), 'NumPy eigenvalues'),
    ('or-u4-4-1', 'q0', sp.diff(sp.exp(2 * x), x, 2).subs(x, 0), 'SymPy'),
    ('or-u4-4-1', 'q1', np.sum(((np.array([2, 0]) + np.array([0, 2])) / 2) ** 2), 'midpoint norm²'),
    ('or-u4-4-1', 'q2', np.linalg.det(hessian(x ** 2 + 4 * x * y + y ** 2)), 'NumPy determinant'),
    # 4.2
    ('or-u4-4-2', 'c0', kkt(2)[0][0], 'SLSQP'),
    ('or-u4-4-2', 'c1', kkt(2)[2], 'λ = −d(value)/db by SLSQP re-solves'),
    ('or-u4-4-2', 'q0', kkt(2)[1], 'SLSQP'),
    ('or-u4-4-2', 'q1', kkt(4)[1], 'SLSQP'),
    ('or-u4-4-2', 'q2', (lambda v: (v(1 + 1e-5) - v(1 - 1e-5)) / 2e-5)(lambda b: optimize.minimize(lambda t: t[0] ** 2, [3.0], method='SLSQP', constraints=[{'type': 'ineq', 'fun': lambda t: t[0] - b}], options={'ftol': 1e-15}).fun), 'd(value)/d(bound) by SLSQP re-solves for min x², x ≥ b'),
    # 5.1
    ('or-u5-5-1', 'c0', gd_quad(0.1)[1], 'one step run'),
    ('or-u5-5-1', 'c1', root(lambda a: gd_factor(a, 400) - 1, 0.2, 0.3), 'measured factor reaches 1'),
    ('or-u5-5-1', 'q0', optimize.minimize_scalar(lambda a: max(abs(1 - 2 * a), abs(1 - 8 * a)), bounds=(0.01, 0.3), method='bounded', options={'xatol': 1e-12}).x, 'minimise the rate'),
    ('or-u5-5-1', 'q1', gd_factor(0.2, 40), 'measured per-step factor'),
    ('or-u5-5-1', 'q2', np.linalg.norm(gd_quad(0.2, x0=(0.0, 1.0), n=10)) * 1000, '10 steps on the y-mode run'),
    # 5.2
    ('or-u5-5-2', 'c0', np.mean(2 * (0 - SGD_A)), 'mean sample gradient'),
    ('or-u5-5-2', 'c1', 0 - 0.1 * 2 * (0 - 6), 'one SGD step'),
    ('or-u5-5-2', 'q0', optimize.minimize_scalar(lambda t: np.mean((t - SGD_A) ** 2)).x, 'minimise the average'),
    ('or-u5-5-2', 'q1', np.var(2 * (3 - SGD_A)), 'population variance of sample gradients'),
    ('or-u5-5-2', 'q2', np.var(np.mean(2 * (3 - np.random.default_rng(5).choice(SGD_A, size=(400000, 7))), axis=1)), 'simulated batches of 7 (tolerance 0 needs exact: see below)'),
    # 5.3
    ('or-u5-5-3', 'c0', 4 * mm1_sim(4, 5), 'simulated W, Little’s law'),
    ('or-u5-5-3', 'c1', 60 * mm1_sim(4, 5), 'simulated W in minutes'),
    ('or-u5-5-3', 'q0', 12 * 0.25, 'Little’s law'),
    ('or-u5-5-3', 'q1', 1 - 0.75, '1 − ρ'),
    ('or-u5-5-3', 'q2', 10 / math.sqrt(400), 'σ/√n'),
]

# Simulated values are compared with their own tolerances (the app’s tolerance is 0 for exact answers).
SIM = {('or-u5-5-2', 'q2'): 0.03, ('or-u5-5-3', 'c0'): 0.1, ('or-u5-5-3', 'c1'): 1.5,
       # numerical solvers: SLSQP to ~1e-7, multipliers by finite differences
       ('or-u4-4-2', 'c0'): 1e-6, ('or-u4-4-2', 'c1'): 1e-4, ('or-u4-4-2', 'q0'): 1e-6, ('or-u4-4-2', 'q1'): 1e-6, ('or-u4-4-2', 'q2'): 1e-4,
       ('or-u5-5-1', 'c1'): 1e-6, ('or-u5-5-1', 'q0'): 1e-6, ('or-u5-5-1', 'q1'): 1e-9, ('or-u5-5-2', 'q0'): 1e-6}


def mm1_formulas(lam, mu):
    rho = lam / mu
    return {'ρ': rho, 'L': rho / (1 - rho), 'W': 1 / (mu - lam), 'Lq': rho ** 2 / (1 - rho), 'Wq': rho / (mu - lam)}


PROSE = [
    ('1.1 core: slack of 2x + y ≤ 12 at (3, 4) is 2', 2, 12 - (6 + 4), 0),
    ('1.2 core: plan (4, 4) earns 28', 28, np.dot([4, 3], [4, 4]), 0),
    ('2.1 core: vertex values 0, 24, 28, 26, 18 (sum 96)', 96, sum(np.dot([4, 3], v) for v in _verts), 1e-9),
    ('2.1 core: z = 6x + 3y has optimum 36', 36, lp_max([6, 3])[1], 1e-9),
    ('2.1 core: z = 6x + 3y gives 36 at both (4, 4) and (6, 0)', 0, np.dot([6, 3], [4, 4]) - np.dot([6, 3], [6, 0]), 0),
    ('2.1 pitfall: y ≤ 6 has slack 2 at (4, 4)', 2, 6 - 4, 0),
    ('2.2 core: optimum after two pivots is 28', 28, _trace[-1][1], 1e-9),
    ('2.2 core: final reduced costs 2 and 1 (sum of duals 3)', 3, _u_run[0] + _u_run[1], 1e-9),
    ('2.3 core: dual optimum u* = (2, 1, 0) (HiGHS dual of the dual)', 0, np.abs(optimize.linprog([8, 12, 6], A_ub=-A_RUN.T, b_ub=[-4, -3], bounds=[(0, None)] * 3, method='highs').x - [2, 1, 0]).sum(), 1e-9),
    ('2.4 core: b₂ allowable range [10, 16] (lower end)', 10, basis_ranges()['b2'][0], 1e-9),
    ('2.4 core: b₂ allowable range [10, 16] (upper end)', 16, basis_ranges()['b2'][1], 1e-9),
    ('2.4 core: b₁ upper end 9', 9, basis_ranges()['b1'][1], 1e-9),
    ('2.4 core: c_x lower end 3', 3, basis_ranges()['cx'][0], 1e-9),
    ('2.4 core: z*(b₁) = 28 + 2(b₁ − 8) at b₁ = 6.5 (HiGHS)', 25, lp_max([4, 3], b=np.array([6.5, 12, 6]))[1], 1e-9),
    ('2.4 interpretation: c_x = 5 earns 32', 32, lp_max([5, 3])[1], 1e-9),
    ('2.4 interpretation: c_x = 5 gives duals (1, 2, 0)', 0, np.abs(lp_max([5, 3])[2] - [1, 2, 0]).sum(), 1e-9),
    ('2.4 transfer: b₁ = 11 gives optimum 30', 30, lp_max([4, 3], b=np.array([11.0, 12, 6]))[1], 1e-9),
    ('3.1 core: integer optimum is A + C + D', 18, KV[0] + KV[2] + KV[3], 0),
    ('3.1 example: relaxation with x_C = 1 is 18.5', 18.5, 5 + knap_lp([5, 4, 2], [10, 7, 3], 7), 1e-9),
    ('3.2 core: d(A) = 3, d(D) = 10 (sum 13)', 13, nx.single_source_dijkstra_path_length(sp_graph(), 'S')['A'] + nx.single_source_dijkstra_path_length(sp_graph(), 'S')['D'], 0),
    ('3.2 pitfall: S→B→D→T has length 15', 15, nx.path_weight(sp_graph(), ['S', 'B', 'D', 'T'], 'weight'), 0),
    ('3.3 core: cut capacities 18, 19, 20, 17', 0, sum(abs(cut_caps(flow_graph())[k] - v_) for k, v_ in {'{s}': 18, '{s, a}': 19, '{s, b}': 20, '{s, a, b}': 17}.items()), 0),
    ('3.3 core: augmenting paths 7 + 8 + 2 = 17', 17, 7 + 8 + 2, 0),
    ('3.3 example: with b→t = 12 the cuts are 18, 19, 22, 19', 0, sum(abs(cut_caps(flow_graph(bt=12))[k] - v_) for k, v_ in {'{s}': 18, '{s, a}': 19, '{s, b}': 22, '{s, a, b}': 19}.items()), 0),
    ('4.1 core: eigenvalues of [[2, 1], [1, 2]] are 1 and 3 (largest)', 3, max(np.linalg.eigvalsh([[2, 1], [1, 2]])), 1e-12),
    ('4.1 pitfall: x⁴ − x² has f″ = 4 at its minima', 4, float(sp.diff(x ** 4 - x ** 2, x, 2).subs(x, 1 / sp.sqrt(2))), 1e-12),
    ('4.1 interpretation: eigenvalues 6 and −2 belong to [[2, 4], [4, 2]]', 0, np.abs(np.sort(np.linalg.eigvalsh([[2, 4], [4, 2]])) - [-2, 6]).sum(), 1e-12),
    ('4.2 core: y* = 0.5', 0.5, kkt(2)[0][1], 1e-6),
    ('4.2 core: value (3 − b)²/2 at b = 2.5 is 0.125', 0.125, kkt(2.5)[1], 1e-8),
    ('4.2 transfer: value at b = 2.1 is 0.405', 0.405, kkt(2.1)[1], 1e-8),
    ('5.1 core: after 10 steps the error factor is ≈ 0.006', 0.006, 0.6 ** 10, 0.0001),
    ('5.1 example: f falls from 5 to 0.8', 0.8, (lambda p: p[0] ** 2 + 4 * p[1] ** 2)(gd_quad(0.1)), 1e-12),
    ('5.1 interpretation: α = 0.25 flips y (factor −1)', -1, gd_quad(0.25, x0=(0, 1.0))[1], 1e-12),
    ('5.2 example: the full-gradient step from 0 lands at 0.6', 0.6, 0 - 0.1 * np.mean(2 * (0 - SGD_A)), 1e-12),
    ('5.3 core: λ = 2, μ = 5 gives L ≈ 0.667', 0.667, mm1_formulas(2, 5)['L'], 0.0005),
    ('5.3 core: and W_q ≈ 0.133 h', 0.133, mm1_formulas(2, 5)['Wq'], 0.0005),
    ('5.3 core: ρ = 0.9 gives L = 9', 9, mm1_formulas(9, 10)['L'], 1e-9),
    ('5.3 example: W_q = 0.8 h for λ = 4, μ = 5', 0.8, mm1_formulas(4, 5)['Wq'], 1e-12),
    ('5.3 interpretation: four times the runs halve the error', 0.5, math.sqrt(100 / 400), 0),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('or-u1-1-1', 0): (0, root(lambda t: 40 - 3 * t - 10, 0, 15)),
    ('or-u1-1-2', 0): (58, root(lambda w: w * 100 - (1 - w) * 40 - 58, 0, 1)),
    ('or-u2-2-1', 0): (0, root(lambda p: np.dot([p, 3], [4, 4]) - np.dot([p, 3], [6, 0]), 2, 10)),
    ('or-u2-2-2', 0): (0, _trace[0][0]),
    ('or-u2-2-3', 0): (28, optimize.minimize_scalar(lambda u: B_RUN @ [4 - 2 * u, u, max(0, u - 1)], bounds=(0, 2), method='bounded', options={'xatol': 1e-10}).x),
    ('or-u2-2-4', 0): (29, root(lambda b: lp_max([4, 3], b=np.array([b, 12, 6]))[1] - 29, 6, 9)),
    ('or-u3-3-1', 0): (18, root(lambda W: knap_lp(KW, KV, W) - 18, 9, 12)),
    ('or-u3-3-2', 0): (0, root(lambda w: nx.dijkstra_path_length(sp_graph(drop={('D', 'T')}), 'S', 'C') + w - nx.path_weight(sp_graph(), ['S', 'B', 'A', 'C', 'D', 'T'], 'weight'), 0, 12)),
    ('or-u3-3-3', 0): (16, root(lambda c: nx.maximum_flow_value(flow_graph(at=c), 's', 't') - 16, 0, 8)),
    ('or-u4-4-1', 0): (0, root(lambda b: min(np.linalg.eigvalsh([[2, b], [b, 2]])), 0, 4)),
    ('or-u4-4-2', 0): (0.5, root(lambda b: kkt(b)[2] - 0.5, 1.5, 2.9)),
    ('or-u5-5-1', 0): (0.6, optimize.minimize_scalar(lambda a: gd_factor(a, 300), bounds=(0.15, 0.24), method='bounded', options={'xatol': 1e-8}).x),
    ('or-u5-5-2', 0): (1, root(lambda b: np.var(2 * (3 - SGD_A)) / b - 1, 1, 64)),
    ('or-u5-5-3', 0): (4, root(lambda lam: mm1_formulas(lam, 10)['L'] - 4, 1, 9.8)),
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

    def orders(tid, want, computed=False, note=''):
        steps = L[(tid, 1)]['steps']
        for i, s in enumerate(steps):
            if computed:
                record(tid, f'order step {i + 1}: {s}', want[i] == s, note)
            else:
                reason(tid, f'order step {i + 1}: {s}', want[i] == s)

    # 1.1
    orders('or-u1-1-1', ['Name the decision variables and their units', 'Write the objective in terms of the variables', 'Write a constraint for each limit and requirement',
                         'Add the sign restrictions', 'Solve and check the answer against reality'])
    # 1.2 linear: degree ≤ 1 polynomials only
    def linear(expr):
        e = sp.sympify(expr)
        return bool(e.is_polynomial(x, y)) and sp.Poly(e, x, y).total_degree() <= 1
    sorts('or-u1-1-2', {
        '4x + 3y': 1 - linear(4 * x + 3 * y), '3x − 2y + 7': 1 - linear(3 * x - 2 * y + 7), '0.5x': 1 - linear(sp.Rational(1, 2) * x),
        'xy': 1 - linear(x * y), 'x² + y': 1 - linear(x ** 2 + y), '|x − 3|': 1 - linear(sp.Abs(x - 3)),
    }, 'SymPy polynomial degree')
    # 2.1 feasibility
    feas = lambda p: bool(np.all(A_RUN @ p <= B_RUN + 1e-12) and np.all(np.array(p) >= 0))
    picks('or-u2-2-1', {t: feas(p) for t, p in {'(3, 4)': (3, 4), '(2, 6)': (2, 6), '(6, 0)': (6, 0), '(1, 1)': (1, 1), '(5, 3)': (5, 3), '(0, 7)': (0, 7), '(4, 5)': (4, 5)}.items()}, 'Ax ≤ b tested')
    # 2.2
    orders('or-u2-2-2', ['Write the objective in terms of the nonbasic variables', 'Choose an entering variable with an improving coefficient', 'Apply the minimum-ratio test to choose the leaving variable',
                         'Pivot: solve the leaving row for the entering variable', 'Substitute into the other rows and the objective'])
    # 2.3
    matches('or-u2-2-3', {}, '', {'Maximise the primal objective': 'Minimise the dual objective', 'A “≤” constraint': 'A nonnegative dual variable',
                                  'An equality constraint': 'A free dual variable', 'The primal objective coefficients': 'The dual right-hand sides'})
    # 2.4
    sorts('or-u2-2-4', {
        'b₁ = 7': 1 - basis_same([4, 3], b=np.array([7.0, 12, 6])), 'b₂ = 15': 1 - basis_same([4, 3], b=np.array([8.0, 15, 6])), 'c_x = 5': 1 - basis_same([5, 3]),
        'b₁ = 10': 1 - basis_same([4, 3], b=np.array([10.0, 12, 6])), 'b₂ = 9': 1 - basis_same([4, 3], b=np.array([8.0, 9, 6])), 'c_x = 7': 1 - basis_same([7, 3]),
    }, 'HiGHS re-solves, binding set compared')
    # 3.1
    wt = dict(zip(NAMES, KW))
    sorts('or-u3-3-1', {t: int(sum(wt[c] for c in t.split(' + ')) > 10) for t in ['A + B', 'A + C + D', 'B + C + D', 'C + D', 'A + B + D', 'A + B + C']}, 'weights summed')
    # 3.2 settle order: Dijkstra distances, sorted
    dist = nx.single_source_dijkstra_path_length(sp_graph(), 'S')
    orders('or-u3-3-2', sorted(dist, key=dist.get), True, 'NetworkX distances sorted')
    # 3.3
    caps = cut_caps(flow_graph())
    matches('or-u3-3-3', {k: str(v_) for k, v_ in caps.items()}, 'cut enumeration')
    # 4.1 random chord tests on each domain
    fns = {
        'x²': (lambda t: t ** 2, -5, 5), 'e^x': (np.exp, -3, 3), '|x|': (np.abs, -5, 5), '−log x on x > 0': (lambda t: -np.log(t), 0.01, 10),
        'max(x, 2x)': (lambda t: np.maximum(t, 2 * t), -5, 5), 'x³': (lambda t: t ** 3, -3, 3), 'sin x': (np.sin, -6, 6), '√x on x ≥ 0': (np.sqrt, 0, 10),
    }
    sorts('or-u4-4-1', {t: int(not chord_convex(f, lo, hi)) for t, (f, lo, hi) in fns.items()}, '4000 random chords')
    # 4.2
    p, fval, lam = kkt(2)
    grad_f = np.array([2 * (p[0] - 2), 2 * (p[1] - 1)])
    picks('or-u4-4-2', {
        'The constraint is active': abs(p[0] + p[1] - 2) < 1e-7, 'λ ≥ 0': lam >= 0, '∇f + λ∇g = 0': np.linalg.norm(grad_f + lam * np.array([1, 1])) < 1e-4,
        'The optimal value is 0.5': abs(fval - 0.5) < 1e-8, '(2, 1) is feasible': 2 + 1 <= 2, 'Complementary slackness forces λ = 0': abs(p[0] + p[1] - 2) > 1e-7,
    }, 'SLSQP solution tested')
    # 5.1 behaviour from measured factors
    def behaviour(a):
        f = gd_factor(a, 100)
        if f > 1 + 1e-6:
            return 'Diverges'
        if abs(f - 1) < 1e-6:
            return 'Oscillates without converging'
        best = optimize.minimize_scalar(lambda b: gd_factor(b, 100), bounds=(0.01, 0.24), method='bounded', options={'xatol': 1e-8}).x
        return 'Converges fastest' if abs(a - best) < 1e-3 else 'Converges slowly'
    matches('or-u5-5-1', {f'α = {a}': behaviour(a) for a in [0.05, 0.2, 0.25, 0.3]}, 'gradient descent run')
    # 5.2 Robbins–Monro via the p-series test on SymPy sums
    k = sp.symbols('k', positive=True, integer=True)
    def rm(expr):
        conv1 = sp.Sum(expr, (k, 1, sp.oo)).is_convergent()
        conv2 = sp.Sum(expr ** 2, (k, 1, sp.oo)).is_convergent()
        return bool(conv1 == sp.false and conv2 == sp.true)
    picks('or-u5-5-2', {
        'ηₖ = 1/k': rm(1 / k), 'ηₖ = 1/(k + 10)': rm(1 / (k + 10)), 'ηₖ = 1/k^0.75': rm(k ** sp.Rational(-3, 4)),
        'ηₖ = 1/√k': rm(1 / sp.sqrt(k)), 'ηₖ = 1/k²': rm(1 / k ** 2), 'ηₖ = 0.01': rm(sp.Rational(1, 100) + 0 * k),
    }, 'SymPy convergence tests on Σηₖ and Σηₖ²')
    # 5.3
    f = mm1_formulas(2, 5)
    W_sim = mm1_sim(2, 5)
    record('or-u5-5-3', 'simulated W agrees with 1/(μ − λ)', abs(W_sim - f['W']) < 0.005, f'{W_sim:.4f}')
    matches('or-u5-5-3', {'Utilisation ρ': f'{f["ρ"]:.1f}', 'Mean number in system L': f'{f["L"]:.3f}', 'Mean time in system W (hours)': f'{f["W"]:.3f}',
                          'Mean number waiting L_q': f'{f["Lq"]:.3f}', 'Mean wait W_q (hours)': f'{f["Wq"]:.3f}'}, 'M/M/1 formulas')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    s = seed % 2147483647
    if s <= 0:
        s += 2147483646
    while True:
        s = s * 16807 % 2147483647
        yield s / 2147483647


def knap_instance(n):
    g = park_miller(1000 + n)
    w, v = [], []
    for _ in range(n):
        w.append(5 + math.floor(next(g) * 26))
        v.append(10 + math.floor(next(g) * 41))
    return w, v, sum(w) // 2


def bb_nodes(w, v, cap):
    idx = sorted(range(len(w)), key=lambda i: (-v[i] / w[i], i))
    W, V, n = [w[i] for i in idx], [v[i] for i in idx], len(w)

    def bound(j, c, val):
        for i in range(j, n):
            if W[i] <= c:
                c -= W[i]
                val += V[i]
            else:
                return val + V[i] * c / W[i]
        return val
    state = {'best': 0, 'nodes': 0}

    def dfs(j, c, val):
        state['nodes'] += 1
        state['best'] = max(state['best'], val)
        if j == n or bound(j, c, val) <= state['best']:
            return
        if W[j] <= c:
            dfs(j + 1, c - W[j], val + V[j])
        dfs(j + 1, c, val)
    dfs(0, cap, 0)
    return state['nodes'], state['best']


def dp_knap(w, v, cap):
    best = [0] * (cap + 1)
    for wi, vi in zip(w, v):
        for c in range(cap, wi - 1, -1):
            best[c] = max(best[c], best[c - wi] + vi)
    return best[cap]


def practical_checks(pr):
    for row in pr['knap']:
        n = row['n']
        w, v, cap = knap_instance(n)
        record('knapsack-bound', f'n = {n}: seeded instance rebuilt', (w, v, cap) == (row['w'], row['v'], row['cap']))
        opt = knap_milp(w, v, cap)
        record('knapsack-bound', f'n = {n}: optimum {row["opt"]} = SciPy milp = Python DP', row['opt'] == opt == dp_knap(w, v, cap) == row['bb'], f'milp {opt}')
        record('knapsack-bound', f'n = {n}: LP bound {row["lp"]:.4f} = HiGHS relaxation', abs(row['lp'] - knap_lp(w, v, cap)) < 1e-7)
        record('knapsack-bound', f'n = {n}: greedy {row["greedy"]} rebuilt', row['greedy'] == knap_greedy(w, v, cap))
        nodes, best = bb_nodes(w, v, cap)
        record('knapsack-bound', f'n = {n}: {row["nodes"]} B&B nodes rebuilt, inside the chart range [0, 110]', nodes == row['nodes'] and best == opt and 0 <= nodes <= 110, f'Python {nodes}')
    g = park_miller(4242)
    xs, ys = [], []
    for _ in range(100):
        xi = next(g)
        xs.append(xi)
        ys.append(2 * xi + 1 + (next(g) - 0.5))
    record('sgd-batch', 'seeded data set rebuilt', np.allclose(xs, pr['sgdData']['xs'], atol=0, rtol=1e-15) and np.allclose(ys, pr['sgdData']['ys'], atol=1e-15))
    X, Y = np.array(xs), np.array(ys)
    coef = np.polyfit(X, Y, 1)
    loss = lambda a, c: np.mean((a * X + c - Y) ** 2) / 2
    prev = math.inf
    for row in pr['sgd']:
        b = row['b']
        tot = 0.0
        for run in range(20):
            gp = park_miller(77 + b + 1000 * run)
            a = c = 0.0
            for _ in range(300):
                ga = gc = 0.0
                for _ in range(b):
                    i = math.floor(next(gp) * 100)
                    r_ = a * X[i] + c - Y[i]
                    ga += r_ * X[i]
                    gc += r_
                a -= 0.5 * ga / b
                c -= 0.5 * gc / b
            tot += loss(a, c) - loss(*coef)
        ex = tot / 20
        record('sgd-batch', f'b = {b}: mean excess {row["excess"]:.6g} rebuilt against NumPy’s least-squares line', abs(ex - row['excess']) < 1e-9 * max(1, ex) + 1e-12, f'Python {ex:.6g}')
        record('sgd-batch', f'b = {b}: excess falls with b; log₁₀ inside the chart range [−4.5, −1]', row['excess'] < prev and -4.5 <= math.log10(row['excess']) <= -1)
        prev = row['excess']
    g = park_miller(2024)
    D = np.array([50 + 100 * next(g) for _ in range(2000)])
    for row in pr['news']:
        c = row['c']
        profits = [10 * np.minimum(Q, D).mean() - c * Q for Q in range(50, 151)]
        qsim = 50 + int(np.argmax(profits))
        record('newsvendor-sim', f'c = {c}: simulated best Q = {row["qsim"]} rebuilt', qsim == row['qsim'] and abs(max(profits) - row['simProfit']) < 1e-8, f'Python {qsim}')
        exact = optimize.minimize_scalar(lambda q: -(10 * (q - (q - 50) ** 2 / 200) - c * q), bounds=(50, 150), method='bounded', options={'xatol': 1e-10})
        record('newsvendor-sim', f'c = {c}: Q* = {row["qstar"]} maximises the exact expected profit {row["expProfit"]:.1f}', abs(exact.x - row['qstar']) < 1e-5 and abs(-exact.fun - row['expProfit']) < 1e-8)
        record('newsvendor-sim', f'c = {c}: simulation within 3 of Q*, inside the chart range [50, 150]', abs(row['qsim'] - row['qstar']) <= 3 and 50 <= row['qsim'] <= 150)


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
        allow = SIM.get(key, max(tol, 1e-9)) + 1e-12
        ok = abs(num - value) <= allow
        record(topic, f'{slot} {label}', ok, f'app {num} vs {value:.6g} (tol {tol}{", simulated" if key in SIM else ""})')
    # The simulated answers also have exact closed forms; check those exactly.
    record('or-u5-5-2', 'q2 exact: σ²/b = 14/7', claimed[('or-u5-5-2', 'q2')][0] == np.var(2 * (3 - SGD_A)) / 7)
    record('or-u5-5-3', 'c0 and c1 exact: ρ/(1 − ρ) and 60/(μ − λ)', math.isclose(claimed[('or-u5-5-3', 'c0')][0], mm1_formulas(4, 5)['L'], rel_tol=1e-12) and math.isclose(claimed[('or-u5-5-3', 'c1')][0], 60 * mm1_formulas(4, 5)['W'], rel_tol=1e-12))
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
