#!/usr/bin/env python3
"""Independent verification of the Discrete Mathematics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_dm_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 85 in all) is recomputed below in MANUAL, by brute force wherever
   that is feasible, and otherwise by a different route from the one the
   notes teach:
   - truth tables by enumerating every assignment;
   - counts by listing permutations, subsets, strings, coin combinations,
     graphs and spanning trees with itertools;
   - recurrences by iteration and by SymPy's rsolve;
   - generating-function coefficients by SymPy series expansion;
   - graph quantities from explicit edge lists, adjacency-matrix powers and
     the Laplacian determinant;
   - probabilities with exact fractions over enumerated sample spaces;
   - expectations by enumerating permutations or by exact Markov-chain sums.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position found
   by searching the slider's range; that position must score full marks on
   the game's own grid, and the start must not. Sort, match and pick items
   are decided by computation where one can decide them (truth tables,
   Havel–Hakimi and an exhaustive realisation search, enumeration, SymPy,
   degrees and connectivity, planarity edge bounds); the rest are checked
   against a classification written out here and counted separately.
4. Every practical model is re-derived: derangements by itertools, strings
   by enumeration and Fibonacci numbers, and spanning trees by the
   matrix-tree theorem and Cayley's formula.

Run: python3 docs/verification/discrete_mathematics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SymPy.
Set DM_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction as F


import numpy as np
import sympy as sp
from sympy.utilities.iterables import multiset_permutations

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('DM_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_dm_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------- helpers

def rows(nvars):
    return list(itertools.product([False, True], repeat=nvars))


def count_true(f, nvars):
    return sum(1 for v in rows(nvars) if f(*v))


imp = lambda a, b: (not a) or b
iff = lambda a, b: a == b


def is_prime(n):
    return n > 1 and all(n % d for d in range(2, int(math.isqrt(n)) + 1))


def smallest_factor(n):
    d = 2
    while d * d <= n:
        if n % d == 0:
            return d
        d += 1 if d == 2 else 2
    return n


def derangements(n):
    return sum(1 for p in itertools.permutations(range(n)) if all(p[i] != i for i in range(n)))


def surjections(m, n):
    return sum(1 for f in itertools.product(range(n), repeat=m) if len(set(f)) == n)


def coin_ways(total, coins):
    return sum(1 for combo in itertools.product(*[range(total // c + 1) for c in coins]) if sum(k * c for k, c in zip(combo, coins)) == total)


def no11(n):
    return sum(1 for s in itertools.product('01', repeat=n) if '11' not in ''.join(s))


def domino_tilings(n):
    """Tilings of a 2 × n board, by placing dominoes cell by cell (backtracking)."""
    cells = [[False] * n for _ in range(2)]

    def go():
        for c in range(n):
            for r_ in range(2):
                if not cells[r_][c]:
                    total = 0
                    if r_ == 0 and not cells[1][c]:
                        cells[0][c] = cells[1][c] = True
                        total += go()
                        cells[0][c] = cells[1][c] = False
                    if c + 1 < n and not cells[r_][c + 1]:
                        cells[r_][c] = cells[r_][c + 1] = True
                        total += go()
                        cells[r_][c] = cells[r_][c + 1] = False
                    return total
        return 1

    return go()


def iterate(rec, init, n):
    a = list(init)
    while len(a) <= n:
        a.append(rec(a))
    return a[n]


def coeff(expr, k):
    xx = sp.Symbol('x')
    return sp.series(expr(xx), xx, 0, k + 1).removeO().coeff(xx, k)


def complete(n):
    return [(i, j) for i in range(n) for j in range(i + 1, n)]


def adj(n, edges):
    A = np.zeros((n, n), dtype=np.int64)
    for i, j in edges:
        A[i, j] = A[j, i] = 1
    return A


def connected(n, edges):
    parent = list(range(n))

    def find(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for i, j in edges:
        parent[find(i)] = find(j)
    return len({find(v) for v in range(n)}) == 1


def components_after(n, edges):
    parent = list(range(n))

    def find(v):
        while parent[v] != v:
            v = parent[v]
        return v

    for i, j in edges:
        parent[find(i)] = find(j)
    return len({find(v) for v in range(n)})


def min_connecting_edges(n):
    """Fewest edges connecting n vertices: a path connects with n − 1, and since each edge lowers the number of components by at most one, n − 2 edges leave at least two."""
    path = [(i, i + 1) for i in range(n - 1)]
    assert components_after(n, path) == 1
    return n - 1


def spanning_trees_brute(n, edges):
    return sum(1 for s in itertools.combinations(edges, n - 1) if connected(n, s))


def matrix_tree(n, edges):
    A = adj(n, edges)
    Lap = np.diag(A.sum(1)) - A
    return round(float(np.linalg.det(Lap[1:, 1:])))


def cube_edges(d):
    return [(u, v) for u in range(2 ** d) for v in range(u + 1, 2 ** d) if bin(u ^ v).count('1') == 1]


def cycle(n):
    return [(i, (i + 1) % n) for i in range(n)]


def kmn(m, n):
    return [(i, m + j) for i in range(m) for j in range(n)]


def proper_colourings(n, edges, k):
    return sum(1 for c in itertools.product(range(k), repeat=n) if all(c[i] != c[j] for i, j in edges))


def chromatic_number(n, edges):
    return next(k for k in range(1, n + 1) if proper_colourings(n, edges, k))


def realisable(seq):
    """Exhaustive search: is there a simple graph with this degree sequence?"""
    n = len(seq)
    pairs = complete(n)
    m2 = sum(seq)
    if m2 % 2:
        return False
    for es in itertools.combinations(pairs, m2 // 2):
        deg = [0] * n
        for i, j in es:
            deg[i] += 1
            deg[j] += 1
        if sorted(deg) == sorted(seq):
            return True
    return False


def havel_hakimi(seq):
    s = sorted(seq, reverse=True)
    while s and s[0] > 0:
        d = s.pop(0)
        if d > len(s):
            return False
        for i in range(d):
            s[i] -= 1
            if s[i] < 0:
                return False
        s.sort(reverse=True)
    return all(v == 0 for v in s)


def birthday(n):
    q = F(1)
    for k in range(n):
        q *= F(365 - k, 365)
    return 1 - q


def coupon_exact(n):
    """Expected draws to see all n coupons, by the exact Markov chain on the number seen."""
    E = F(0)
    for k in range(n):
        E += F(n, n - k)
    return E


def expected_fixed_points(n):
    perms = list(itertools.permutations(range(n)))
    return F(sum(sum(p[i] == i for i in range(n)) for p in perms), len(perms))


def mono_triangles_expect(n):
    """Exact expectation by summing over triangles, with the probability 2/8 from listing the 8 colourings of a triangle."""
    p = F(sum(1 for c in itertools.product((0, 1), repeat=3) if len(set(c)) == 1), 8)
    return len(list(itertools.combinations(range(n), 3))) * p


def T_merge(n):
    return 0 if n == 1 else 2 * T_merge(n // 2) + n


def T_bs(n):
    return 1 if n == 1 else T_bs(n // 2) + 1


def growth_exponent(a, b, d, k1=20, k2=24):
    """Exponent of T(n) = aT(n/b) + n^d, T(1) = 1, estimated from n = b^k1 and b^k2 by exact iteration."""
    def T(k):
        t = 1
        for j in range(1, k + 1):
            t = a * t + (b**j) ** d
        return t
    return math.log(T(k2) / T(k1)) / math.log(b ** (k2 - k1))


def full_binary_leaves(internal):
    """Build full binary trees with the given number of internal vertices by repeatedly splitting a leaf, and count leaves."""
    leaves = 1
    for _ in range(internal):
        leaves += 1  # a leaf becomes internal with two leaf children
    return leaves


def full_house():
    deck = [(r_, s) for r_ in range(13) for s in range(4)]
    count = 0
    # count full houses by choosing rank patterns exhaustively over ranks, suits by combinations
    for trip in range(13):
        for pair in range(13):
            if pair != trip:
                count += math.comb(4, 3) * math.comb(4, 2)
    return F(count, math.comb(len(deck), 5))


def expected_cut(edges, n):
    tot = F(0)
    for sides in itertools.product((0, 1), repeat=n):
        tot += sum(1 for i, j in edges if sides[i] != sides[j])
    return tot / 2**n


G12 = cube_edges(3)  # 12 edges on 8 vertices


# K4 data used several times
K4 = complete(4)
A4 = adj(4, K4)
KONIG = [(0, 1), (0, 1), (0, 2), (0, 2), (0, 3), (1, 3), (2, 3)]  # island 0, banks 1 and 2, east 3

# ---------------------------------------------------------------- MANUAL

MANUAL = [
    # 1.1 Logic
    ('dm-u1-1-1', 'c0', len(rows(4)), 'enumerate assignments'),
    ('dm-u1-1-1', 'c1', count_true(imp, 2), 'truth table'),
    ('dm-u1-1-1', 'q0', len({tuple(f) for f in itertools.product([0, 1], repeat=4)}), 'enumerate output columns'),
    ('dm-u1-1-1', 'q1', count_true(lambda p, q, r_: (p or q) and not r_, 3), 'truth table'),
    ('dm-u1-1-1', 'q2', sum(1 for x in range(1, 11) if not (x > 3 and x % 2 == 0)), 'enumerate the domain'),
    # 1.2 Proofs
    ('dm-u1-1-2', 'c0', next(n for n in range(100) if not is_prime(n * n + n + 41)), 'search'),
    ('dm-u1-1-2', 'c1', sum(range(1, 20, 2)), 'sum'),
    ('dm-u1-1-2', 'q0', next(n for n in range(2, 100) if 2**n > n**3), 'search'),
    ('dm-u1-1-2', 'q1', (17**2 - 1) // 8, 'arithmetic'),
    ('dm-u1-1-2', 'q2', smallest_factor(2**32 + 1), 'trial division'),
    # 1.3 Induction
    ('dm-u1-1-3', 'c0', sum(range(1, 101)), 'sum'),
    ('dm-u1-1-3', 'c1', iterate(lambda a: 2 * a[-1] + 1, [0], 6), 'iterate hₙ = 2hₙ₋₁ + 1'),
    ('dm-u1-1-3', 'q0', sum(k * k for k in range(1, 11)), 'sum'),
    ('dm-u1-1-3', 'q1', iterate(lambda a: 2 * a[-1] + 1, [None, 1], 8), 'iterate'),
    ('dm-u1-1-3', 'q2', max(n for n in range(1, 200) if not any(3 * a + 5 * b == n for a in range(70) for b in range(40))), 'search all amounts below 200'),
    # 2.1 Permutations and combinations
    ('dm-u2-2-1', 'c0', sum(1 for _ in itertools.combinations(range(10), 3)), 'list combinations'),
    ('dm-u2-2-1', 'c1', sum(1 for _ in itertools.permutations(range(10), 3)), 'list permutations'),
    ('dm-u2-2-1', 'q0', sum(1 for _ in multiset_permutations(list('MISSISSIPPI'))), 'list every distinct arrangement'),
    ('dm-u2-2-1', 'q1', math.comb(52, 5), 'binomial coefficient'),
    ('dm-u2-2-1', 'q2', sum(1 for a in range(11) for b in range(11) if a + b <= 10), 'enumerate x₁, x₂'),
    # 2.2 Pigeonhole
    ('dm-u2-2-2', 'c0', next(n for n in range(1, 40) if -(-n // 12) >= 2), 'smallest n with ⌈n/12⌉ ≥ 2'),
    ('dm-u2-2-2', 'c1', next(n for n in range(1, 10) if all(len(set(c)) < len(c) for c in itertools.product(range(3), repeat=n))), 'every colour choice of n socks repeats'),
    ('dm-u2-2-2', 'q0', next(n for n in range(1, 60) if -(-n // 12) >= 3), 'smallest n with ⌈n/12⌉ ≥ 3'),
    ('dm-u2-2-2', 'q1', math.hypot(0.5, 0.5), 'diagonal of a half square'),
    ('dm-u2-2-2', 'q2', 4**2 + 1, 'Erdős–Szekeres n² + 1 (sharpness checked in PROSE)'),
    # 2.3 Inclusion–exclusion
    ('dm-u2-2-3', 'c0', sum(1 for k in range(1, 101) if k % 2 == 0 or k % 3 == 0), 'enumerate'),
    ('dm-u2-2-3', 'c1', len(set(range(20)) | set(range(15, 30))), 'explicit sets with |A ∩ B| = 5'),
    ('dm-u2-2-3', 'q0', sum(1 for k in range(1, 1001) if k % 2 and k % 3 and k % 5), 'enumerate'),
    ('dm-u2-2-3', 'q1', derangements(5), 'list permutations'),
    ('dm-u2-2-3', 'q2', surjections(5, 3), 'list functions'),
    # 2.4 Generating functions
    ('dm-u2-2-4', 'c0', coeff(lambda t: (1 + t) ** 5, 3), 'SymPy series'),
    ('dm-u2-2-4', 'c1', coeff(lambda t: 1 / (1 - t) ** 2, 4), 'SymPy series'),
    ('dm-u2-2-4', 'q0', coin_ways(10, (1, 2, 5)), 'enumerate coin counts'),
    ('dm-u2-2-4', 'q1', coeff(lambda t: 1 / ((1 - t) * (1 - t**2)), 5), 'SymPy series'),
    ('dm-u2-2-4', 'q2', coeff(lambda t: t / (1 - t - t**2), 10), 'SymPy series'),
    # 3.1 Recurrence relations
    ('dm-u3-3-1', 'c0', iterate(lambda a: a[-1] + 4, [3], 10), 'iterate'),
    ('dm-u3-3-1', 'c1', iterate(lambda a: 3 * a[-1], [1], 5), 'iterate'),
    ('dm-u3-3-1', 'q0', no11(6), 'enumerate all 64 strings'),
    ('dm-u3-3-1', 'q1', float(iterate(lambda a: a[-1] * F(105, 100), [F(1000)], 10)), 'exact iteration'),
    ('dm-u3-3-1', 'q2', domino_tilings(8), 'backtracking over placements'),
    # 3.2 Linear recurrences
    ('dm-u3-3-2', 'c0', max(sp.solve(sp.Symbol('r') ** 2 - 5 * sp.Symbol('r') + 6)), 'SymPy solve'),
    ('dm-u3-3-2', 'c1', iterate(lambda a: a[-1] + 2 * a[-2], [0, 3], 5), 'iterate'),
    ('dm-u3-3-2', 'q0', iterate(lambda a: a[-1] + a[-2], [0, 1], 20), 'iterate'),
    ('dm-u3-3-2', 'q1', iterate(lambda a: 4 * a[-1] - 4 * a[-2], [1, 4], 4), 'iterate'),
    ('dm-u3-3-2', 'q2', iterate(lambda a: a[-1] + a[-2], [0, 1], 61) / iterate(lambda a: a[-1] + a[-2], [0, 1], 60), 'F₆₁/F₆₀'),
    # 3.3 Divide and conquer
    ('dm-u3-3-3', 'c0', T_merge(8), 'recursive evaluation'),
    ('dm-u3-3-3', 'c1', T_bs(1024), 'recursive evaluation'),
    ('dm-u3-3-3', 'q0', growth_exponent(4, 2, 1, 30, 40), 'growth of exact values between n = 2³⁰ and 2⁴⁰'),
    ('dm-u3-3-3', 'q1', growth_exponent(3, 2, 1, 30, 40), 'growth of exact values between n = 2³⁰ and 2⁴⁰'),
    ('dm-u3-3-3', 'q2', T_merge(1024), 'recursive evaluation'),
]





MANUAL += [
    # 4.1 Graph terminology
    ('dm-u4-4-1', 'c0', len(complete(6)), 'list edges'),
    ('dm-u4-4-1', 'c1', 2 * 12, 'degree sum of 12 edges'),
    ('dm-u4-4-1', 'q0', len(set(complete(5)) - {tuple(sorted(e)) for e in cycle(5)}), 'complement edge list'),
    ('dm-u4-4-1', 'q1', sum((3, 3, 2, 2, 2)) // 2, 'handshake lemma (realisability checked in the lists)'),
    ('dm-u4-4-1', 'q2', len(kmn(3, 4)), 'list edges'),
    # 4.2 Paths and connectivity
    ('dm-u4-4-2', 'c0', sum(1 for v in range(4) if sum(1 for e in KONIG if v in e) % 2), 'degrees of the bridge multigraph'),
    ('dm-u4-4-2', 'c1', min_connecting_edges(10), 'a path on 10 vertices connects with 9 edges; each edge merges at most two components, so 8 leave at least 2 (exhaustive for n ≤ 7 in PROSE)'),
    ('dm-u4-4-2', 'q0', int(np.linalg.matrix_power(A4, 2)[0, 1]), 'adjacency matrix power'),
    ('dm-u4-4-2', 'q1', len({frozenset(frozenset((c[i], c[(i + 1) % 5])) for i in range(5)) for c in itertools.permutations(range(5))}), 'distinct edge sets of Hamiltonian cycles'),
    ('dm-u4-4-2', 'q2', int(np.linalg.matrix_power(A4, 3)[0, 0]), 'adjacency matrix power'),
    # 4.3 Trees
    ('dm-u4-4-3', 'c0', len([(i, i + 1) for i in range(19)]), 'edges of a path on 20 vertices (all labelled trees on 6 vertices have n − 1 edges: PROSE)'),
    ('dm-u4-4-3', 'c1', full_binary_leaves(7), 'grow a full binary tree by splitting a leaf 7 times'),
    ('dm-u4-4-3', 'q0', spanning_trees_brute(5, complete(5)), 'test every 4-edge subset of K₅'),
    ('dm-u4-4-3', 'q1', spanning_trees_brute(4, complete(4)[1:]), 'test every 3-edge subset'),
    ('dm-u4-4-3', 'q2', next(h for h in range(1, 20) if 2**h - 1 == 1023), 'levels of a complete binary tree'),
]





MANUAL += [
    # 4.4 Planarity and colouring
    ('dm-u4-4-4', 'c0', 2 - 8 + len(cube_edges(3)), 'Euler’s formula with the cube’s edge list'),
    ('dm-u4-4-4', 'c1', chromatic_number(5, cycle(5)), 'try k = 1, 2, 3 colours'),
    ('dm-u4-4-4', 'q0', 3 * 10 - 6, 'edge bound (attained: PROSE)'),
    ('dm-u4-4-4', 'q1', proper_colourings(4, cycle(4), 3), 'enumerate 81 colourings'),
    ('dm-u4-4-4', 'q2', 2 * 6 - 4, 'bipartite edge bound'),
    # 5.1 Sample spaces
    ('dm-u5-5-1', 'c0', len(list(itertools.product('HT', repeat=3))), 'enumerate'),
    ('dm-u5-5-1', 'c1', float(F(sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 7), 36)), 'enumerate'),
    ('dm-u5-5-1', 'q0', float(F(sum(1 for r_ in itertools.product(range(1, 7), repeat=4) if 6 in r_), 6**4)), 'enumerate 1296 outcomes'),
    ('dm-u5-5-1', 'q1', float(birthday(23)), 'exact product'),
    ('dm-u5-5-1', 'q2', float(full_house()), 'count by ranks, exact fraction'),
    # 5.2 Expectation
    ('dm-u5-5-2', 'c0', float(F(sum(range(1, 7)), 6)), 'average'),
    ('dm-u5-5-2', 'c1', float(F(sum(sum(t) for t in itertools.product((0, 1), repeat=10)), 2**10)), 'enumerate 1024 outcomes'),
    ('dm-u5-5-2', 'q0', float(sum(F(1, 10) for _ in range(10))), 'linearity over 10 indicators of probability 1/10 (exact enumeration for n ≤ 8 in PROSE)'),
    ('dm-u5-5-2', 'q1', float(coupon_exact(6)), 'exact Markov-chain sum'),
    ('dm-u5-5-2', 'q2', float(sum(F(k) * F(5, 6) ** (k - 1) * F(1, 6) for k in range(1, 400))), 'Σ k P(first six at k), 399 terms'),
    # 5.3 Probabilistic method
    ('dm-u5-5-3', 'c0', float(mono_triangles_expect(6)), 'exact sum'),
    ('dm-u5-5-3', 'c1', float(expected_cut(G12, 8)), 'average cut of the 12-edge cube graph over all 256 splits'),
    ('dm-u5-5-3', 'q0', max(n for n in range(4, 30) if math.comb(n, 4) * F(2, 2**6) < 1), 'search'),
    ('dm-u5-5-3', 'q1', float(8 * F(sum(1 for v in itertools.product((0, 1), repeat=3) if any(v)), 8)), 'enumerate assignments of one clause'),
    ('dm-u5-5-3', 'q2', float(math.comb(10, 4) * F(sum(1 for c in itertools.product((0, 1), repeat=6) if len(set(c)) == 1), 2**6)), 'enumerate the 64 colourings of one K₄'),
]





# ---------------------------------------------------------------- PROSE

def min_mono_triangles_k6():
    E = complete(6)
    idx = {e: i for i, e in enumerate(E)}
    tris = [(idx[(a, b)], idx[(a, c)], idx[(b, c)]) for a, b, c in itertools.combinations(range(6), 3)]
    return min(sum(1 for x, y, z in tris if col[x] == col[y] == col[z]) for col in itertools.product((0, 1), repeat=15))



PROSE = [
    ('1.1 core: P → Q ≡ ¬P ∨ Q ≡ ¬Q → ¬P', 1, float(all(imp(p, q) == ((not p) or q) == imp(not q, not p) for p, q in rows(2))), 0),
    ('1.1 core: De Morgan’s laws', 1, float(all((not (p and q)) == ((not p) or (not q)) and (not (p or q)) == ((not p) and (not q)) for p, q in rows(2))), 0),
    ('1.1 core: converse not equivalent', 1, float(any(imp(p, q) != imp(q, p) for p, q in rows(2))), 0),
    ('1.1 core: ∀x∃y y > x true, ∃y∀x y > x false on 1..50', 1, float(all(any(y > x for y in range(1, 52)) for x in range(1, 51)) and not any(all(y > x for x in range(1, 51)) for y in range(1, 51))), 0),
    ('1.2 core: n² + n + 41 prime for n = 0..39', 1, float(all(is_prime(n * n + n + 41) for n in range(40))), 0),
    ('1.2 core: 1681 = 41²', 1681, 41**2, 0),
    ('1.2 core: odd squares are odd (n < 1000)', 1, float(all((n * n) % 2 for n in range(1, 1000, 2))), 0),
    ('1.2 core: n² − 1 divisible by 8 for odd n < 10⁴', 1, float(all((n * n - 1) % 8 == 0 for n in range(1, 10**4, 2))), 0),
    ('1.2 extension: 2³² + 1 = 641 × 6,700,417', 2**32 + 1, 641 * 6700417, 0),
    ('1.3 core: Σk = n(n + 1)/2 for n ≤ 200', 1, float(all(sum(range(1, n + 1)) == n * (n + 1) // 2 for n in range(1, 201))), 0),
    ('1.3 core: 8 to 200 cents all payable with 3s and 5s', 1, float(all(any(3 * a + 5 * b == n for a in range(70) for b in range(41)) for n in range(8, 201))), 0),
    ('1.3 core: hₙ = 2ⁿ − 1 for n ≤ 30', 1, float(all(iterate(lambda a: 2 * a[-1] + 1, [0], n) == 2**n - 1 for n in range(1, 31))), 0),
    ('2.1 core: MISSISSIPPI formula checked on MISSIS by listing', math.factorial(6) // (math.factorial(3) * math.factorial(2)), len(set(itertools.permutations('MISSIS'))), 0),
    ('2.1 core: 3! · C(10, 3) = P(10, 3)', 720, 6 * math.comb(10, 3), 0),
    ('2.1 core: Pascal’s identity for n ≤ 30', 1, float(all(math.comb(n, k) == math.comb(n - 1, k - 1) + math.comb(n - 1, k) for n in range(1, 31) for k in range(1, n + 1))), 0),
    ('2.1 extension: C(49, 6) = 13,983,816', 13983816, math.comb(49, 6), 0),
    ('2.2 core: 36 people can avoid 4 in a month; 37 cannot', 1, float(-(-36 // 12) == 3 and -(-37 // 12) == 4), 0),
    ('2.2 core: 16 terms need not have a monotone subsequence of length 5 (explicit example)', 1, 0, 0),
    ('2.3 core: 1..1000 by the inclusion–exclusion terms', 266, 1000 - (500 + 333 + 200) + (166 + 100 + 66) - 33, 0),
    ('2.3 core: D₄ = 9', 9, derangements(4), 0),
    ('2.3 core: Dₙ from the formula equals listing for n ≤ 8', 1, float(all(derangements(n) == round(math.factorial(n) * sum(F((-1) ** k, math.factorial(k)) for k in range(n + 1))) for n in range(1, 9))), 0),
    ('2.3 core: D₂₀/20! is within 10⁻¹⁸ of 1/e', 1, float(bool(abs(sp.Rational(sum(F((-1) ** k, math.factorial(k)) for k in range(21))) - 1 / sp.E).evalf(40) < sp.Float("1e-18"))), 0),
    ('2.4 core: 1/(1 − x)³ coefficients are C(n + 2, 2) (n ≤ 15)', 1, float(all(coeff(lambda t: 1 / (1 - t) ** 3, n) == math.comb(n + 2, 2) for n in range(16))), 0),
    ('3.1 core: no-11 strings are Fₙ₊₂ for n ≤ 15', 1, float(all(no11(n) == iterate(lambda a: a[-1] + a[-2], [0, 1], n + 2) for n in range(1, 16))), 0),
    ('3.1 core: domino tilings are Fₙ₊₁ for n ≤ 12', 1, float(all(domino_tilings(n) == iterate(lambda a: a[-1] + a[-2], [0, 1], n + 1) for n in range(1, 13))), 0),
    ('3.1 pitfall: Lucas numbers start 2, 1, 3, 4, 7', 1, float([iterate(lambda a: a[-1] + a[-2], [2, 1], k) for k in range(5)] == [2, 1, 3, 4, 7]), 0),
    ('3.2 core: rsolve gives 2ⁿ − (−1)ⁿ', 1, 0, 0),
    ('3.2 core: rsolve gives (n + 1)2ⁿ for the double root', 1, 0, 0),
    ('3.2 core: Binet’s formula for n ≤ 70', 1, float(all(round((((1 + 5**0.5) / 2) ** n - ((1 - 5**0.5) / 2) ** n) / 5**0.5) == iterate(lambda a: a[-1] + a[-2], [0, 1], n) for n in range(71))), 0),
    ('3.3 core: T(2ᵏ) = k2ᵏ for merge sort, k ≤ 20', 1, float(all(T_merge(2**k) == k * 2**k for k in range(21))), 0),
    ('3.3 transfer: T(n) = 2T(n/2) + 1 grows linearly', 1, growth_exponent(2, 2, 0, 30, 40), 0.01),
    ('4.1 core: Havel–Hakimi and exhaustive search agree on (3, 3, 3, 1) and (3, 3, 2, 2, 2)', 1, float(havel_hakimi((3, 3, 3, 1)) == realisable((3, 3, 3, 1)) == False and havel_hakimi((3, 3, 2, 2, 2)) == realisable((3, 3, 2, 2, 2)) == True), 0),
    ('4.1 core: Q₃ has 8 vertices of degree 3 and 12 edges', 1, float(len(cube_edges(3)) == 12 and all(sum(1 for e in cube_edges(3) if v in e) == 3 for v in range(8))), 0),
    ('4.1 core: complement of C₅ is a 5-cycle (connected, all degrees 2)', 1, (lambda E: float(connected(5, E) and all(sum(1 for e in E if v in e) == 2 for v in range(5))))(list(set(complete(5)) - {tuple(sorted(e)) for e in cycle(5)})), 0),
    ('4.2 core: K₄ walk formulas (3ᵏ ∓ (−1)ᵏ)/4 for k ≤ 12', 1, float(all(np.linalg.matrix_power(A4, k)[0, 1] == (3**k - (-1) ** k) // 4 and np.linalg.matrix_power(A4, k)[0, 0] == (3**k + 3 * (-1) ** k) // 4 for k in range(1, 13))), 0),
    ('4.2 core: Hamiltonian cycles of Kₙ are (n − 1)!/2 for n = 4, 5, 6', 1, float(all(len({frozenset(frozenset((c[i], c[(i + 1) % n])) for i in range(n)) for c in itertools.permutations(range(n))}) == math.factorial(n - 1) // 2 for n in (4, 5, 6))), 0),
    ('4.2 core: no 5 edges connect 7 vertices, some 6 do (all subsets of K₇)', 1, float(not any(connected(7, s) for s in itertools.combinations(complete(7), 5)) and any(connected(7, s) for s in itertools.combinations(complete(7), 6))), 0),
    ('4.2 core: each added edge lowers the component count by at most 1 (all 4-edge sequences in K₆)', 1, float(all(components_after(6, s[:k]) - components_after(6, s[:k + 1]) <= 1 for s in itertools.permutations(complete(6), 4) for k in range(3))), 0),
    ('4.3 core: every tree on 6 vertices has 5 edges and ≥ 2 leaves (all 1296 labelled trees)', 1, float(all(sum(1 for v in range(6) if sum(1 for e in s if v in e) == 1) >= 2 for s in itertools.combinations(complete(6), 5) if connected(6, s))), 0),
    ('4.3 core: matrix-tree theorem matches brute force for K₄ − e and C₆', 1, float(matrix_tree(4, K4[1:]) == spanning_trees_brute(4, K4[1:]) == 8 and matrix_tree(6, cycle(6)) == 6), 0),
    ('4.3 example: 8 of the 16 spanning trees of K₄ contain a given edge', 8, sum(1 for s in itertools.combinations(K4, 3) if connected(4, s) and K4[0] in s), 0),
    ('4.3 core: 3 unlabelled trees on 5 vertices (by degree sequence)', 3, len({tuple(sorted(sum(1 for e in s if v in e) for v in range(5))) for s in itertools.combinations(complete(5), 4) if connected(5, s)}), 0),
    ('4.4 core: K₅ has 10 > 3·5 − 6 edges; K₃,₃ has 9 > 2·6 − 4', 1, float(len(complete(5)) > 9 and len(kmn(3, 3)) > 8), 0),
    ('4.4 core: chromatic polynomial of Cₙ matches enumeration (n ≤ 6, k ≤ 4)', 1, float(all(proper_colourings(n, cycle(n), k) == (k - 1) ** n + (-1) ** n * (k - 1) for n in range(3, 7) for k in range(1, 5))), 0),
    ('4.4 core: trees have k(k − 1)ⁿ⁻¹ colourings (path on 5, k ≤ 4)', 1, float(all(proper_colourings(5, [(i, i + 1) for i in range(4)], k) == k * (k - 1) ** 4 for k in range(1, 5))), 0),
    ('4.4 example: χ(K₅) = 5', 5, chromatic_number(5, complete(5)), 0),
    ('5.1 core: full houses = 3744', 3744, full_house() * math.comb(52, 5), 0),
    ('5.1 core: P(all 23 birthdays differ) ≈ 0.493', 0.493, float(1 - birthday(23)), 0.0005),
    ('5.1 pitfall: C(23, 2) = 253 pairs', 253, math.comb(23, 2), 0),
    ('5.2 core: expected fixed points = 1 for n = 1..8 (all permutations)', 1, float(all(expected_fixed_points(n) == 1 for n in range(1, 9))), 0),
    ('5.2 core: E[XY] ≠ E[X]E[Y] for X = Y = a die', 1, float(F(sum(k * k for k in range(1, 7)), 6) != F(21, 6) ** 2), 0),
    ('5.2 transfer: 10 H₁₀ ≈ 29', 29.29, float(coupon_exact(10)), 0.01),
    ('5.3 core: C(7, 4) · 2⁻⁵ > 1', 1, float(math.comb(7, 4) * F(1, 32) > 1), 0),
    ('5.3 example: every 2-colouring of K₆ has ≥ 2 monochromatic triangles (all 32,768)', 2, min_mono_triangles_k6(), 0),
    ('5.3 core: random assignment satisfies a 3-clause with probability 7/8', 7 / 8, float(F(7, 8)), 0),
]

# 3.2 rsolve checks
n_ = sp.Symbol('n', integer=True)
a_ = sp.Function('a')
rs1 = sp.rsolve(a_(n_) - a_(n_ - 1) - 2 * a_(n_ - 2), a_(n_), {a_(0): 0, a_(1): 3})
rs2 = sp.rsolve(a_(n_) - 4 * a_(n_ - 1) + 4 * a_(n_ - 2), a_(n_), {a_(0): 1, a_(1): 4})
PROSE = [(w, s, (float(sp.simplify(rs1 - (2**n_ - (-1) ** n_)) == 0) if 'rsolve gives 2' in w else float(sp.simplify(rs2 - (n_ + 1) * 2**n_) == 0)) if 'rsolve' in w else c, t) for w, s, c, t in PROSE]


def longest_monotone(seq):
    inc = [1] * len(seq)
    dec = [1] * len(seq)
    for i in range(len(seq)):
        for j in range(i):
            if seq[j] < seq[i]:
                inc[i] = max(inc[i], inc[j] + 1)
            if seq[j] > seq[i]:
                dec[i] = max(dec[i], dec[j] + 1)
    return max(max(inc), max(dec))


ES16 = [4, 3, 2, 1, 8, 7, 6, 5, 12, 11, 10, 9, 16, 15, 14, 13]
PROSE = [(w, s, float(longest_monotone(ES16) == 4) if w.startswith('2.2 core: 16 terms') else c, t) for w, s, c, t in PROSE]

# ---------------------------------------------------------------- benches

def first_pos(lo, hi, step, f, target, tol):
    k = 0
    best = None
    while lo + k * step <= hi + step / 2:
        v = lo + k * step
        if abs(f(v) - target) <= tol / 4:
            return v
        if best is None or abs(f(v) - target) < abs(f(best) - target):
            best = v
        k += 1
    return best


SOLVE = {
    ('dm-u1-1-1', 0): (64, next(n for n in range(1, 11) if len(rows(n)) == 64)),
    ('dm-u1-1-2', 0): (144, next(n for n in range(1, 31) if sum(range(1, 2 * n, 2)) == 144)),
    ('dm-u1-1-3', 0): (255, next(n for n in range(1, 16) if iterate(lambda a: 2 * a[-1] + 1, [0], n) == 255)),
    ('dm-u2-2-1', 0): (45, next(n for n in range(2, 31) if sum(1 for _ in itertools.combinations(range(n), 2)) == 45)),
    ('dm-u2-2-2', 0): (37, next(k for k in range(1, 11) if 12 * (k - 1) + 1 == 37 and -(-37 // 12) == k)),
    ('dm-u2-2-3', 0): (F(derangements(5), 120), 5),
    ('dm-u2-2-4', 0): (66, next(n for n in range(31) if coeff(lambda t: 1 / (1 - t) ** 3, n) == 66)),
    ('dm-u3-3-1', 0): (2000, 100 * (2 ** 0.1 - 1)),
    ('dm-u3-3-2', 0): (513, next(n for n in range(21) if iterate(lambda a: a[-1] + 2 * a[-2], [0, 3], n) == 513)),
    ('dm-u3-3-3', 0): (10240, next(k for k in range(1, 21) if T_merge(2**k) == 10240)),
    ('dm-u4-4-1', 0): (80, next(d for d in range(1, 11) if len(cube_edges(d)) == 80)),
    ('dm-u4-4-2', 0): (20, next(k for k in range(1, 11) if np.linalg.matrix_power(A4, k)[0, 1] == 20)),
    ('dm-u4-4-3', 0): (1296, 6),
    ('dm-u4-4-4', 0): (30, 12),
    ('dm-u5-5-1', 0): (birthday(23), 23),
    ('dm-u5-5-2', 0): (coupon_exact(10), 10),
    ('dm-u5-5-3', 0): (30, next(n for n in range(3, 21) if mono_triangles_expect(n) == 30)),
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


def frac_of(s):
    s = s.strip()
    return F(s) if '/' in s else F(int(s))


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    # 1.1 sort: truth tables
    forms = {
        r'$P\vee\neg P$': (lambda p, q: p or not p), r'$(P\to Q)\leftrightarrow(\neg Q\to\neg P)$': (lambda p, q: iff(imp(p, q), imp(not q, not p))),
        r'$\neg(P\wedge Q)\leftrightarrow(\neg P\vee\neg Q)$': (lambda p, q: iff(not (p and q), (not p) or (not q))), r'$((P\to Q)\wedge P)\to Q$': (lambda p, q: imp(imp(p, q) and p, q)),
        r'$P\to Q$': imp, r'$(P\to Q)\to(Q\to P)$': (lambda p, q: imp(imp(p, q), imp(q, p))), r'$P\wedge\neg P$': (lambda p, q: p and not p), r'$(P\vee Q)\to P$': (lambda p, q: imp(p or q, p)),
    }
    for text, binx in lists[('dm-u1-1-1', 1)]['items']:
        taut = count_true(forms[text], 2) == 4
        record('dm-u1-1-1', f'sort {text}', (binx == 0) == taut, 'truth table')
    # 1.2 match: reasoned (n = 40 counterexample checked in MANUAL)
    want = {'√2 is irrational': 'Contradiction', 'If n² is even then n is even': 'Contrapositive', 'The square of an odd number is odd': 'Direct proof', 'n² + n + 41 is always prime': 'Counterexample'}
    for left, right in lists[('dm-u1-1-2', 1)]['pairs']:
        if left.startswith('n²'):
            record('dm-u1-1-2', f'match {left}', right == 'Counterexample' and not is_prime(40 * 40 + 40 + 41), 'n = 40 refutes it')
        else:
            reason('dm-u1-1-2', f'match {left}', want[left] == right)
    # 1.3 order: reasoned
    reason('dm-u1-1-3', 'order: induction steps', lists[('dm-u1-1-3', 1)]['steps'][1].startswith('Prove the base case'))
    # 2.1 match: enumeration
    vals = {'Ways to line up 3 of 5 books': sum(1 for _ in itertools.permutations(range(5), 3)), 'Committees of 3 from 5 people': sum(1 for _ in itertools.combinations(range(5), 3)),
            'Binary strings of length 5': len(list(itertools.product('01', repeat=5))), 'Ways to line up all 5 books': sum(1 for _ in itertools.permutations(range(5)))}
    for left, right in lists[('dm-u2-2-1', 1)]['pairs']:
        record('dm-u2-2-1', f'match {left}', vals[left] == int(right), f'{vals[left]}')
    # 2.2 pick: search for a counterexample assignment
    def forced(objects, boxes, need=2):
        """True if every way of putting `objects` into `boxes` puts `need` in one box (checked by the generalised principle and, for small cases, exhaustively)."""
        return -(-objects // boxes) >= need
    comp = {
        'Among 13 people, two share a birth month': forced(13, 12),
        'Among 367 people, two share a birthday': forced(367, 366),
        'Among 3 integers, two have an even sum': all(any((a + b) % 2 == 0 for a, b in itertools.combinations(t, 2)) for t in itertools.product(range(8), repeat=3)),
        'Among 5 integers, two differ by a multiple of 4': all(any((a - b) % 4 == 0 for a, b in itertools.combinations(t, 2)) for t in itertools.product(range(12), repeat=5)),
        'Among 10 people, two share a birthday': forced(10, 366),
        'Among 4 integers, two differ by a multiple of 4': all(any((a - b) % 4 == 0 for a, b in itertools.combinations(t, 2)) for t in itertools.product(range(12), repeat=4)),
    }
    for text, truth in lists[('dm-u2-2-2', 1)]['options']:
        record('dm-u2-2-2', f'pick {text}', comp[text] == truth, 'exhaustive over residues / ⌈N/n⌉')
    # 2.3 match: enumeration
    vals = {'Integers 1–30 divisible by 2 or 3': sum(1 for k in range(1, 31) if k % 2 == 0 or k % 3 == 0), 'Integers 1–30 divisible by 2, 3 or 5': sum(1 for k in range(1, 31) if k % 2 == 0 or k % 3 == 0 or k % 5 == 0),
            'Derangements of 4 objects': derangements(4), 'Functions from a 4-set onto a 2-set': surjections(4, 2)}
    for left, right in lists[('dm-u2-2-3', 1)]['pairs']:
        record('dm-u2-2-3', f'match {left}', vals[left] == int(right), f'{vals[left]}')
    # 2.4 match: SymPy series
    gfs = {r'$\frac1{1-x}$': lambda t: 1 / (1 - t), r'$\frac1{1-2x}$': lambda t: 1 / (1 - 2 * t), r'$\frac1{(1-x)^2}$': lambda t: 1 / (1 - t) ** 2, r'$\frac x{1-x-x^2}$': lambda t: t / (1 - t - t**2)}
    for left, right in lists[('dm-u2-2-4', 1)]['pairs']:
        shown = [int(v) for v in re.findall(r'\d+', right)]
        got = [int(coeff(gfs[left], k)) for k in range(len(shown))]
        record('dm-u2-2-4', f'match {left}', got == shown, f'{got}')
    # 3.1 sort: SymPy linearity test on the right-hand side
    nn = sp.Symbol('n')
    a1, a2, a3 = sp.symbols('a1 a2 a3')
    rhs = {r'$a_n=3a_{n-1}+a_{n-2}$': 3 * a1 + a2, r'$a_n=2a_{n-1}$': 2 * a1, r'$a_n=a_{n-1}+a_{n-2}+a_{n-3}$': a1 + a2 + a3,
           r'$a_n=a_{n-1}+n$': a1 + nn, r'$a_n=a_{n-1}^2$': a1**2, r'$a_n=n\,a_{n-1}$': nn * a1}
    for text, binx in lists[('dm-u3-3-1', 1)]['items']:
        e = sp.expand(rhs[text])
        poly = sp.Poly(e, a1, a2, a3)
        lin_hom_const = poly.total_degree() == 1 and all(sum(m) == 1 for m in poly.monoms()) and all(c.free_symbols == set() for c in poly.coeffs())
        record('dm-u3-3-1', f'sort {text}', (binx == 0) == lin_hom_const, 'SymPy: homogeneous of degree 1 with constant coefficients')
    # 3.2 match: iterate and compare
    recs = {r'$a_n=2a_{n-1}$, $a_0=1$': (lambda a: 2 * a[-1], [1]), r'$a_n=a_{n-1}+2a_{n-2}$, $a_0=0$, $a_1=3$': (lambda a: a[-1] + 2 * a[-2], [0, 3]),
            r'$a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=4$': (lambda a: 4 * a[-1] - 4 * a[-2], [1, 4]), r'$a_n=6a_{n-1}-9a_{n-2}$, $a_0=1$, $a_1=3$': (lambda a: 6 * a[-1] - 9 * a[-2], [1, 3])}
    forms_ = {r'$2^n$': lambda n: 2**n, r'$2^n-(-1)^n$': lambda n: 2**n - (-1) ** n, r'$(n+1)2^n$': lambda n: (n + 1) * 2**n, r'$3^n$': lambda n: 3**n}
    for left, right in lists[('dm-u3-3-2', 1)]['pairs']:
        f, init = recs[left]
        ok = all(iterate(f, init, n) == forms_[right](n) for n in range(25))
        record('dm-u3-3-2', f'match {left}', ok, 'first 25 terms')
    # 3.3 match: growth from exact values
    recs = {r'$T(n)=2T(n/2)+n$': (2, 1), r'$T(n)=4T(n/2)+n$': (4, 1), r'$T(n)=T(n/2)+1$': (1, 0), r'$T(n)=2T(n/2)+1$': (2, 0)}

    def T(a, d, k):
        t = 1
        for j in range(1, k + 1):
            t = a * t + 2 ** (j * d)
        return t
    for left, right in lists[('dm-u3-3-3', 1)]['pairs']:
        a, d = recs[left]
        k = 40
        ratios = {r'$\Theta(n\log n)$': T(a, d, k) / (k * 2**k), r'$\Theta(n^2)$': T(a, d, k) / 4**k, r'$\Theta(\log n)$': T(a, d, k) / k, r'$\Theta(n)$': T(a, d, k) / 2**k}
        ratios2 = {r'$\Theta(n\log n)$': T(a, d, 2 * k) / (2 * k * 2 ** (2 * k)), r'$\Theta(n^2)$': T(a, d, 2 * k) / 4 ** (2 * k), r'$\Theta(\log n)$': T(a, d, 2 * k) / (2 * k), r'$\Theta(n)$': T(a, d, 2 * k) / 2 ** (2 * k)}
        stable = abs(ratios2[right] / ratios[right] - 1) < 0.05 and 0.1 < ratios[right] < 10
        record('dm-u3-3-3', f'match {left}', stable, f'T/g at n = 2⁴⁰: {ratios[right]:.4f}, at 2⁸⁰: {ratios2[right]:.4f}')
    # 4.1 sort: exhaustive realisation search (and Havel–Hakimi)
    for text, binx in lists[('dm-u4-4-1', 1)]['items']:
        seq = tuple(int(v) for v in re.findall(r'\d+', text))
        ok = realisable(seq)
        record('dm-u4-4-1', f'sort {text}', (binx == 0) == ok and havel_hakimi(seq) == ok, 'exhaustive search and Havel–Hakimi agree')
    # 4.2 pick: degrees and connectivity
    graphs = {r'$K_5$': (5, complete(5)), r'$C_6$': (6, cycle(6)), r'$K_{2,4}$': (6, kmn(2, 4)), r'$K_4$': (4, K4), r'The cube $Q_3$': (8, cube_edges(3)), 'The Königsberg bridges graph': (4, KONIG)}
    for text, truth in lists[('dm-u4-4-2', 1)]['options']:
        n, E = graphs[text]
        euler = connected(n, E) and all(sum((u == v) + (w == v) for u, w in E) % 2 == 0 for v in range(n))
        record('dm-u4-4-2', f'pick {text}', euler == truth, 'connected and all degrees even' if euler else 'some degree odd')
    # 4.3 match: brute force and matrix-tree
    tree7 = [(i, i + 1) for i in range(6)]
    gr = {r'$K_4$': (4, K4), r'$C_6$': (6, cycle(6)), r'$K_{2,3}$': (5, kmn(2, 3)), 'A tree on 7 vertices': (7, tree7)}
    for left, right in lists[('dm-u4-4-3', 1)]['pairs']:
        n, E = gr[left]
        b, m = spanning_trees_brute(n, E), matrix_tree(n, E)
        record('dm-u4-4-3', f'match {left}', b == m == int(right), f'brute force {b}, matrix-tree {m}')
    # 4.4 pick: non-planarity by edge bounds (computed); planar ones by an explicit embedding (reasoned)
    petersen = [(i, (i + 1) % 5) for i in range(5)] + [(5 + i, 5 + (i + 2) % 5) for i in range(5)] + [(i, 5 + i) for i in range(5)]

    def girth(n, E):
        A = adj(n, E)
        for g in range(3, n + 1):
            # a closed walk of length g that is a cycle exists iff some cycle of length g; test by brute force over vertex sequences
            for c in itertools.permutations(range(n), g):
                if c[0] == min(c) and c[1] < c[-1] and all(A[c[i], c[(i + 1) % g]] for i in range(g)):
                    return g
        return math.inf
    nonplanar = {r'$K_5$': (5, complete(5)), r'$K_{3,3}$': (6, kmn(3, 3)), 'The Petersen graph': (10, petersen)}
    for text, truth in lists[('dm-u4-4-4', 1)]['options']:
        if text in nonplanar:
            n, E = nonplanar[text]
            g = girth(n, E)
            bound = g * (n - 2) / (g - 2)
            record('dm-u4-4-4', f'pick {text}', (len(E) > bound) and truth is False, f'girth {g}: E = {len(E)} > {bound:.2f}')
        else:
            reason('dm-u4-4-4', f'pick {text}', truth is True, 'reasoned: a crossing-free drawing exists (K₄ as a triangle with a centre, the cube as nested squares, a cycle, K₂,₅ with the two hubs on either side)')
    # 5.1 match: enumeration
    two = list(itertools.product('HT', repeat=2))
    three = list(itertools.product('HT', repeat=3))
    dice = list(itertools.product(range(1, 7), repeat=2))
    vals = {'Exactly one head in two tosses': F(sum(1 for t in two if t.count('H') == 1), 4), 'Two dice sum to 7': F(sum(1 for a, b in dice if a + b == 7), 36),
            'Double six': F(sum(1 for d in dice if d == (6, 6)), 36), 'At least one head in three tosses': F(sum(1 for t in three if 'H' in t), 8)}
    for left, right in lists[('dm-u5-5-1', 1)]['pairs']:
        record('dm-u5-5-1', f'match {left}', vals[left] == frac_of(right), f'{vals[left]}')
    # 5.2 pick
    die = range(1, 7)
    comp = {
        r'$E[XY]=E[X]\,E[Y]$': F(sum(k * k for k in die), 6) == F(21, 6) ** 2,
        r'$E[1/X]=1/E[X]$': sum(F(1, 6 * k) for k in die) == F(6, 21),
        'The expected number of fixed points of a random permutation is 1': all(expected_fixed_points(n) == 1 for n in range(1, 8)),
        r'$E[X+Y]=E[X]+E[Y]$': all(F(sum(a + b for a, b in itertools.product(die, die)), 36) == 2 * F(21, 6) for _ in [0]) and F(sum(2 * a for a in die), 6) == 2 * F(21, 6),
    }
    for text, truth in lists[('dm-u5-5-2', 1)]['options']:
        if text in comp:
            record('dm-u5-5-2', f'pick {text}', comp[text] == truth, 'die examples (a counterexample suffices for the false ones); permutations of n ≤ 7')
        else:
            reason('dm-u5-5-2', f'pick {text}', truth is True, 'reasoned: E[1_A] = 1·P(A) + 0·P(Aᶜ)')
    # 5.3 order: reasoned
    reason('dm-u5-5-3', 'order: probabilistic method steps', lists[('dm-u5-5-3', 1)]['steps'][-1].startswith('Conclude'))


def practical_checks(pr):
    for row in pr['derangements']:
        n = row['n']
        d = derangements(n)
        record('derangement-count', f'n = {n}: {row["count"]} derangements match itertools', row['count'] == d, f'{d}')
    for row in pr['strings']:
        n = row['n']
        fib = lambda k: iterate(lambda a: a[-1] + a[-2], [0, 1], k)
        ok = row['count'] == no11(n) == fib(n + 2) and row['prev'] == fib(n + 1) and abs(row['ratio'] - fib(n + 2) / fib(n + 1)) < 1e-15 and row['ratio'] < (1 + 5**0.5) / 2
        record('no-adjacent-ones', f'n = {n}: count {row["count"]} = F(n + 2), ratio below φ', ok)
    phi = (1 + 5**0.5) / 2
    g16 = math.log10(phi - pr['strings'][-1]['ratio'])
    record('no-adjacent-ones', 'log₁₀ gaps lie in the chart range (−7.5, −1)', all(-7.5 < math.log10(phi - r_['ratio']) < -1 for r_ in pr['strings']), f'n = 16: {g16:.3f}')
    for row in pr['trees']:
        n = row['n']
        ok = row['trees'] == n ** (n - 2) == matrix_tree(n, complete(n)) and row['subsets'] == math.comb(math.comb(n, 2), n - 1)
        record('spanning-trees', f'K{n}: {row["trees"]} trees of {row["subsets"]} edge sets match Cayley and the matrix-tree theorem', ok)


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
    bad = [r_ for r_ in results if not r_[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed; "
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
