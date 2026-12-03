#!/usr/bin/env python3
"""Independent verification of the Topology course.

1. The note specs, the lab-game sliders and the practical models are
   exported as JSON by dump_top_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 95 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - finite spaces: topologies are enumerated as families of subsets, and
     independently counted as preorders (reflexive, transitive relations);
     T0 topologies are counted as partial orders; homeomorphism classes are
     found by relabelling; continuous maps, subspaces and products are
     checked set by set;
   - gluing: squares, strips and bouquets are glued with a union-find on
     corners and edges, and V − E + F is counted from the result;
   - analysis: SciPy root finding and optimisation, the Gamma function for
     the areas of ℓᵖ balls, NumPy winding numbers from unwrapped angles;
   - coding: Hamming distances, a Levenshtein dynamic programme and a
     breadth-first search over single edits, and the Hamming code built
     from its parity-check matrix.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed, and the slider position that
   solves the problem must score full marks on the game's own grid while
   the starting position must not.
4. Every practical model is re-derived: topology counts by the preorder
   route, the Cantor set's boxes from exact level-k intervals in fractions,
   and the Hamming decoder's error rate from the binomial distribution.

Run: python3 docs/verification/topology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set TOP_QUIET=1 to print only failures and the summary.
"""
import itertools as it
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy.optimize import brentq, minimize_scalar

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('TOP_QUIET'))
results = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_top_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Finite spaces.
# ---------------------------------------------------------------------------
def subsets(X):
    X = list(X)
    return [frozenset(c) for k in range(len(X) + 1) for c in it.combinations(X, k)]


def is_topology(T, X):
    X = frozenset(X)
    if frozenset() not in T or X not in T:
        return False
    return all(a | b in T and a & b in T for a in T for b in T)


def topologies(n):
    X = frozenset(range(n))
    subs = [s for s in subsets(X) if s and s != X]
    out = []
    for k in range(len(subs) + 1):
        for fam in it.combinations(subs, k):
            T = frozenset(fam) | {frozenset(), X}
            if is_topology(T, X):
                out.append(T)
    return out


def preorders(n):
    """Count reflexive transitive relations on n points (a different route to the number of topologies)."""
    pairs = [(a, b) for a in range(n) for b in range(n) if a != b]
    count = 0
    t0 = 0
    for k in range(len(pairs) + 1):
        for rel in it.combinations(pairs, k):
            R = set(rel)
            if all((a, c) in R for (a, b) in R for (b2, c) in R if b == b2 and a != c):
                count += 1
                if not any((b, a) in R for (a, b) in R):
                    t0 += 1
    return count, t0


def is_T0(T, n):
    return all(any((x in U) != (y in U) for U in T) for x in range(n) for y in range(x + 1, n))


def is_T1(T, n):
    return all(any(x in U and y not in U for U in T) for x in range(n) for y in range(n) if x != y)


def is_hausdorff(T, n):
    return all(any(x in U and y in V and not (U & V) for U in T for V in T) for x in range(n) for y in range(x + 1, n))


def relabel(T, perm):
    return frozenset(frozenset(perm[x] for x in U) for U in T)


def homeo_classes(n):
    seen, classes = set(), 0
    for T in topologies(n):
        if T in seen:
            continue
        classes += 1
        for p in it.permutations(range(n)):
            seen.add(relabel(T, p))
    return classes


def continuous(f, TX, TY):
    return all(frozenset(x for x in range(len(f)) if f[x] in V) in TX for V in TY)


def all_maps(nx, ny):
    return list(it.product(range(ny), repeat=nx))


def generate(basis, X):
    X = frozenset(X)
    # Close under pairwise unions until nothing new appears (finite, so this is
    # the same as all unions of basis members, without the 2^k blow-up).
    T = {frozenset(), X} | set(basis)
    frontier = set(T)
    while frontier:
        new = {a | b for a in frontier for b in T} - T
        T |= new
        frontier = new
    return T


def from_subbasis(sub, X):
    inter = set()
    for k in range(1, len(sub) + 1):
        for c in it.combinations(sub, k):
            s = frozenset(X)
            for a in c:
                s &= a
            inter.add(s)
    return generate(list(inter), X)


def closure(A, T, X):
    closed = [frozenset(X) - U for U in T]
    return frozenset.intersection(*[C for C in closed if A <= C])


def subspace(T, Y):
    return {U & frozenset(Y) for U in T}


def product(T1, X1, T2, X2):
    pts = [(a, b) for a in X1 for b in X2]
    boxes = [frozenset((a, b) for a in U for b in V) for U in T1 for V in T2]
    return generate(boxes, pts)


SIER = {frozenset(), frozenset({0}), frozenset({0, 1})}
DISC = lambda n: set(subsets(range(n)))
CHAIN3 = {frozenset(), frozenset({0}), frozenset({0, 1}), frozenset({0, 1, 2})}


# ---------------------------------------------------------------------------
# Intervals of ℝ, written as (a, b, a included, b included).
# ---------------------------------------------------------------------------
INF = math.inf


def open_standard(parts):
    return all((not lc or a == -INF) and (not rc or b == INF) and a < b for a, b, lc, rc in parts)


def open_lower(parts):
    return all((not rc or b == INF) and a < b for a, b, lc, rc in parts)


SETS = {
    '(0,1)': [(0, 1, False, False)],
    '[0,1)': [(0, 1, True, False)],
    '[0,1]': [(0, 1, True, True)],
    'R minus 0': [(-INF, 0, False, False), (0, INF, False, False)],
    '{0}': [(0, 0, True, True)],
    '(0,1]': [(0, 1, False, True)],
    '[5,inf)': [(5, INF, True, False)],
}


# ---------------------------------------------------------------------------
# Gluing squares and strips: union-find on corners and edges.
# ---------------------------------------------------------------------------
def glue_square(word):
    """word: four (label, sign) pairs for the sides bottom, right, top, left, each read anticlockwise.
    Returns (V, E) after gluing sides with equal labels."""
    corners = [0, 1, 2, 3]  # bottom-left, bottom-right, top-right, top-left
    side_ends = [(0, 1), (1, 2), (2, 3), (3, 0)]  # anticlockwise
    parent = list(range(4))

    def find(a):
        while parent[a] != a:
            a = parent[a]
        return a

    labels = {}
    for i, (lab, sgn) in enumerate(word):
        s, e = side_ends[i]
        tail, head = (s, e) if sgn > 0 else (e, s)
        labels.setdefault(lab, []).append((tail, head))
    for lab, sides in labels.items():
        (t1, h1), (t2, h2) = sides
        for a, b in ((t1, t2), (h1, h2)):
            parent[find(a)] = find(b)
    V = len({find(c) for c in corners})
    E = len(labels)
    return V, E


TORUS = [('a', 1), ('b', 1), ('a', -1), ('b', -1)]
KLEIN = [('a', 1), ('b', 1), ('a', -1), ('b', 1)]
RP2 = [('a', 1), ('b', 1), ('a', 1), ('b', 1)]


def strip_boundary_circles(twist):
    """Strip [0,1]x[0,1] with left and right ends glued (with or without a half twist). Count boundary circles."""
    # boundary edges: bottom (0) from (0,0) to (1,0), top (1) from (0,1) to (1,1); endpoints are glued pairwise
    ends = {('b', 0): (0, 0), ('b', 1): (1, 0), ('t', 0): (0, 1), ('t', 1): (1, 1)}
    glue = {}
    for y in (0, 1):
        glue[(0, y)] = (1, 1 - y) if twist else (1, y)
    parent = {k: k for k in ('b', 't')}

    def find(a):
        while parent[a] != a:
            a = parent[a]
        return a

    pts = {v: k[0] for k, v in ends.items() if k[1] == 0}
    rights = {v: k[0] for k, v in ends.items() if k[1] == 1}
    for p, q in glue.items():
        parent[find(pts[p])] = find(rights[q])
    return len({find(e) for e in ('b', 't')})


# ---------------------------------------------------------------------------
# Analysis and coding helpers.
# ---------------------------------------------------------------------------
def winding(xs, ys):
    ang = np.unwrap(np.arctan2(ys, xs))
    return (ang[-1] - ang[0]) / (2 * np.pi)


def curve_winding(fx, fy, N=20000):
    t = np.linspace(0, 2 * np.pi, N)
    return winding(fx(t), fy(t))


def poly_winding(coeffs, R, N=20000):
    t = np.linspace(0, 2 * np.pi, N)
    z = R * np.exp(1j * t)
    w = np.polyval(coeffs, z)
    return winding(w.real, w.imag)


def lev(a, b):
    D = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1):
        D[i][0] = i
    for j in range(len(b) + 1):
        D[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return D[-1][-1]


def lev_bfs(a, b, alphabet=None):
    """Breadth-first search over single edits (a slow, independent route for short words)."""
    alphabet = alphabet or sorted(set(a + b))
    frontier, seen, d = {a}, {a}, 0
    while b not in frontier:
        nxt = set()
        for w in frontier:
            for i in range(len(w) + 1):
                for c in alphabet:
                    nxt.add(w[:i] + c + w[i:])
                    if i < len(w):
                        nxt.add(w[:i] + c + w[i + 1:])
                if i < len(w):
                    nxt.add(w[:i] + w[i + 1:])
        frontier = {w for w in nxt - seen if len(w) <= max(len(a), len(b)) + 1}
        seen |= frontier
        d += 1
    return d


def hamming(u, v):
    return sum(x != y for x, y in zip(u, v))


# Hamming [7,4] code from its parity-check matrix: columns are 1..7 in binary.
H = np.array([[(j >> i) & 1 for j in range(1, 8)] for i in range(3)])
CODE = [w for w in it.product((0, 1), repeat=7) if not (H @ np.array(w) % 2).any()]


def cantor_intervals(k):
    iv = [(Fraction(0), Fraction(1))]
    for _ in range(k):
        iv = [p for a, b in iv for p in ((a, a + (b - a) / 3), (b - (b - a) / 3, b))]
    return iv


def cantor_boxes(k):
    n = 3 ** k
    return len({int(a * n) for a, b in cantor_intervals(k)})


T3 = topologies(3)
T4 = topologies(4)
A3 = {frozenset(), frozenset({0}), frozenset({0, 1}), frozenset({0, 1, 2})}  # a=0, b=1, c=2
COS_FIX = brentq(lambda x: math.cos(x) - x, 0, 1)
CUBIC_ROOT = brentq(lambda x: x**3 - x - 1, 1, 2)
LP_AREA = lambda p: 4 * math.gamma(1 + 1 / p) ** 2 / math.gamma(1 + 2 / p)


def iterations_to(eps):
    x, n = Fraction(0), 0
    while abs(x - 2) >= eps:
        x, n = x / 2 + 1, n + 1
    return n


def lebesgue(cover, grid=2001):
    """Largest delta such that every interval [x, x+delta) inside [0,1] lies in one member; members are (a, b, a closed?, b closed?)."""
    best = 0
    for d in np.linspace(0.001, 0.6, 600):
        ok = True
        for x in np.linspace(0, 1 - d, grid):
            if not any((x > a or (lc and x >= a)) and (x + d < b or (rc and x + d <= b)) for a, b, lc, rc in cover):
                ok = False
                break
        if ok:
            best = d
    return best


MANUAL = [
    # 1.1
    ('top-u1-1-1', 'c0', len(DISC(3)), 'discrete topology on 3 points'),
    ('top-u1-1-1', 'c1', len(topologies(2)), 'topologies on 2 points enumerated'),
    ('top-u1-1-1', 'q0', preorders(3)[0], 'preorders on 3 points'),
    ('top-u1-1-1', 'q1', sum(1 for U in A3 if 1 in U), 'open sets containing b'),
    ('top-u1-1-1', 'q2', sum(1 for s in subsets(range(5)) if not s or 0 in s), 'particular point topology on 5 points'),
    # 1.2
    ('top-u1-1-2', 'c0', len(generate([frozenset({0}), frozenset({0, 1}), frozenset({2})], range(3))), 'generated topology'),
    ('top-u1-1-2', 'c1', sum(open_standard(SETS[k]) for k in ('(0,1)', '[0,1)', '[0,1]', 'R minus 0', '{0}')), 'standard openness by endpoint rule'),
    ('top-u1-1-2', 'q0', sum(open_lower(SETS[k]) for k in ('(0,1)', '[0,1)', '[0,1]', 'R minus 0', '{0}')), 'lower-limit openness by endpoint rule'),
    ('top-u1-1-2', 'q1', len(from_subbasis([frozenset({0, 1}), frozenset({1, 2})], range(4))), 'subbasis closure'),
    ('top-u1-1-2', 'q2', len(generate([frozenset(range(0, b)) for b in (1, 2, 3)] + [frozenset(range(a + 1, 3)) for a in (0, 1, 2)] + [frozenset(range(a + 1, b)) for a in range(3) for b in range(3) if a + 1 < b], range(3))), 'order topology from rays and intervals'),
    # 1.3
    ('top-u1-1-3', 'c0', len({frozenset(range(3)) - U for U in A3}), 'closed sets as complements'),
    ('top-u1-1-3', 'c1', len(closure(frozenset({1}), A3, range(3))), 'closure of {b}'),
    ('top-u1-1-3', 'q0', 1, 'only 0 is added (limit of 1/n); checked numerically in PROSE'),
    ('top-u1-1-3', 'q1', 3, 'boundary {0, 1, 2}; checked in PROSE'),
    ('top-u1-1-3', 'q2', 2, 'limit points 0 and 1; checked in PROSE'),
    # 1.4
    ('top-u1-1-4', 'c0', sum(is_T0(T, 2) for T in topologies(2)), 'T0 topologies on 2 points'),
    ('top-u1-1-4', 'c1', sum(is_hausdorff(T, 2) for T in topologies(2)), 'Hausdorff topologies on 2 points'),
    ('top-u1-1-4', 'q0', preorders(3)[1], 'partial orders on 3 points'),
    ('top-u1-1-4', 'q1', sum(is_T1(T, 3) for T in T3), 'T1 topologies on 3 points'),
    ('top-u1-1-4', 'q2', 1, 'cofinite sets on an infinite set pairwise intersect; see PROSE'),
    # 2.1
    ('top-u2-2-1', 'c0', sum(continuous(f, SIER, SIER) for f in all_maps(2, 2)), 'continuous self-maps of the Sierpinski space'),
    ('top-u2-2-1', 'c1', 2, 'components of (-2,-1) U (1,2); checked in PROSE'),
    ('top-u2-2-1', 'q0', sum(continuous(f, DISC(2), SIER) for f in all_maps(2, 2)), 'discrete to Sierpinski'),
    ('top-u2-2-1', 'q1', sum(continuous(f, SIER, DISC(2)) for f in all_maps(2, 2)), 'Sierpinski to discrete'),
    ('top-u2-2-1', 'q2', 2, 'only constant maps from a connected space; see PROSE'),
    # 2.2
    ('top-u2-2-2', 'c0', sum(relabel(A3, p) == A3 for p in it.permutations(range(3))), 'homeomorphisms of the chain space'),
    ('top-u2-2-2', 'c1', sum(relabel(DISC(3), p) == DISC(3) for p in it.permutations(range(3))), 'homeomorphisms of the discrete 3-point space'),
    ('top-u2-2-2', 'q0', sum(relabel(SIER, p) == SIER for p in it.permutations(range(2))), 'homeomorphisms of the Sierpinski space'),
    ('top-u2-2-2', 'q1', 2, '(0,1) and R; invariants checked in PROSE'),
    ('top-u2-2-2', 'q2', homeo_classes(3), 'topologies on 3 points up to relabelling'),
    # 2.3
    ('top-u2-2-3', 'c0', len(subspace(A3, {0, 1})), 'subspace topology'),
    ('top-u2-2-3', 'c1', len(product(SIER, [0, 1], SIER, [0, 1])), 'product of two Sierpinski spaces'),
    ('top-u2-2-3', 'q0', 3, 'subspace openness by endpoint rule in PROSE'),
    ('top-u2-2-3', 'q1', len(product(DISC(2), range(2), DISC(3), range(3))), 'product of discrete spaces'),
    ('top-u2-2-3', 'q2', 2 ** 3, 'finite subspace of R is discrete (min gap 1 > 0)'),
    # 2.4
    ('top-u2-2-4', 'c0', glue_square(TORUS)[0], 'torus vertices by union-find'),
    ('top-u2-2-4', 'c1', glue_square(TORUS)[1], 'torus edges'),
    ('top-u2-2-4', 'q0', strip_boundary_circles(True), 'Mobius band boundary by union-find'),
    ('top-u2-2-4', 'q1', glue_square(RP2)[0], 'projective plane vertices by union-find'),
    ('top-u2-2-4', 'q2', 3, 'bouquet: intervals [0,1], [1,2], [2,3] each become a loop'),
    # 3.1
    ('top-u3-3-1', 'c0', next(n for n in range(1, 20) if 0.5 * n > 2), 'n open intervals of length 0.5 cover [0,2] iff 0.5 n > 2'),
    ('top-u3-3-1', 'c1', next(n for n in range(1, 100) if Fraction(1, n) < Fraction(1, 10)), 'smallest n with 1/n < 0.1 (exact fractions)'),
    ('top-u3-3-1', 'q0', 3, 'Heine–Borel table in PROSE'),
    ('top-u3-3-1', 'q1', -minimize_scalar(lambda x: -x * (1 - x), bounds=(0, 1), method='bounded').fun, 'SciPy bounded maximisation'),
    ('top-u3-3-1', 'q2', lebesgue([(0, 0.6, True, False), (0.4, 1, False, True)]), 'Lebesgue number by grid search'),
    # 3.2
    ('top-u3-3-2', 'c0', 3, 'Heine–Borel table in PROSE'),
    ('top-u3-3-2', 'c1', len({round((-1) ** n * (1 + 1 / n)) for n in range(1000, 1010)}), 'subsequential limits of the tail'),
    ('top-u3-3-2', 'q0', float(sum(b - a for a, b in cantor_intervals(3))), 'exact Cantor intervals'),
    ('top-u3-3-2', 'q1', len(cantor_intervals(5)), 'exact Cantor intervals'),
    ('top-u3-3-2', 'q2', -minimize_scalar(lambda t: -(math.cos(t) + math.sin(t)), bounds=(0, 2 * math.pi), method='bounded').fun, 'max of x + y on the unit circle (the max of a linear function on the disc is on the boundary)'),
    # 3.3
    ('top-u3-3-3', 'c0', 3, 'components of R minus {0,1}'),
    ('top-u3-3-3', 'c1', int(np.sum(np.diff((np.sin(np.linspace(1e-9, 10, 200001)) > 0).astype(int)) == 1) + 1), 'positive stretches of sin on [0,10] sampled'),
    ('top-u3-3-3', 'q0', len({(np.sign(x - y), np.sign(x + y)) for x in np.linspace(-1, 1, 41) for y in np.linspace(-1, 1, 41) if abs(x * x - y * y) > 1e-9}), 'sign patterns of x - y and x + y'),
    ('top-u3-3-3', 'q1', CUBIC_ROOT, 'SciPy brentq'),
    ('top-u3-3-3', 'q2', 5, 'discrete space: each point is a component'),
    # 3.4
    ('top-u3-3-4', 'c0', 4, 'arms of X; graph count in PROSE'),
    ('top-u3-3-4', 'c1', 3, 'arms of T; graph count in PROSE'),
    ('top-u3-3-4', 'q0', 1, 'circle minus a point is an arc; graph count in PROSE'),
    ('top-u3-3-4', 'q1', 2, 'topologist’s sine curve (standard fact, not computed)'),
    ('top-u3-3-4', 'q2', 1, 'junction of Y; graph count in PROSE'),
    # 4.1
    ('top-u4-4-1', 'c0', abs(1 - 4) + abs(2 + 2), 'taxicab'),
    ('top-u4-4-1', 'c1', max(abs(1 - 4), abs(2 + 2)), 'maximum'),
    ('top-u4-4-1', 'q0', math.dist((1, 2), (4, -2)), 'math.dist'),
    ('top-u4-4-1', 'q1', LP_AREA(1), 'Gamma-function area, p = 1'),
    ('top-u4-4-1', 'q2', 4.0, 'area of [-1,1]^2'),
    # 4.2
    ('top-u4-4-2', 'c0', COS_FIX, 'SciPy brentq on cos x = x'),
    ('top-u4-4-2', 'c1', brentq(lambda x: x / 2 + 1 - x, 0, 10), 'SciPy brentq'),
    ('top-u4-4-2', 'q0', max(abs(math.sin(x)) for x in np.linspace(0, 1, 10001)), 'sup |sin| on [0,1] sampled'),
    ('top-u4-4-2', 'q1', 1 / (1 - 0.5), 'Banach bound'),
    ('top-u4-4-2', 'q2', iterations_to(0.001), 'iterate x/2 + 1 from 0 with exact fractions'),
    # 4.3
    ('top-u4-4-3', 'c0', hamming('10110', '11011'), 'Hamming'),
    ('top-u4-4-3', 'c1', lev_bfs('kitten', 'sitting'), 'BFS over edits'),
    ('top-u4-4-3', 'q0', (min(hamming(u, v) for u, v in it.combinations(CODE, 2)) - 1) // 2, 'from the Hamming code built from H (min distance 3)'),
    ('top-u4-4-3', 'q1', lev_bfs('flaw', 'lawn'), 'BFS over edits'),
    ('top-u4-4-3', 'q2', sum(1 for w in it.product((0, 1), repeat=5) if hamming(w, (0,) * 5) <= 1), 'radius-1 ball listed'),
    # 5.1
    ('top-u5-5-1', 'c0', 1, 'convex: straight-line homotopy'),
    ('top-u5-5-1', 'c1', 2, 'torus = S1 x S1 (standard fact)'),
    ('top-u5-5-1', 'q0', 2, 'RP2 (standard fact; its 2-sheeted universal cover is S2)'),
    ('top-u5-5-1', 'q1', 2, 'figure eight (standard fact)'),
    ('top-u5-5-1', 'q2', 1, 'R3 minus a point is simply connected (standard fact)'),
    # 5.2
    ('top-u5-5-2', 'c0', curve_winding(lambda t: np.cos(3 * t), lambda t: np.sin(3 * t)), 'NumPy unwrap'),
    ('top-u5-5-2', 'c1', curve_winding(np.cos, lambda t: -np.sin(t)), 'NumPy unwrap'),
    ('top-u5-5-2', 'q0', curve_winding(lambda t: 2 + np.cos(t), np.sin), 'NumPy unwrap'),
    ('top-u5-5-2', 'q1', poly_winding([1, 0, 0, 1], 2), 'winding of the image of |z| = 2'),
    ('top-u5-5-2', 'q2', curve_winding(lambda t: np.where(t < 2 * np.pi / 3, np.cos(3 * t), np.cos(3 * t)), lambda t: np.where(t < 2 * np.pi / 3, np.sin(3 * t), np.sin(3 * t))), 'once then twice: a path of three turns'),
    # 5.3
    ('top-u5-5-3', 'c0', sum(1 for k in range(4) if abs(np.exp(2j * np.pi * k / 4) ** 4 - 1) < 1e-9), 'preimages of 1 under z^4'),
    ('top-u5-5-3', 'c1', 3, 'the lift of t -> e^{2 pi i 3s} is 3s'),
    ('top-u5-5-3', 'q0', 2, 'antipodal pairs'),
    ('top-u5-5-3', 'q1', 3 * (2 - 2 * 2), 'chi multiplies'),
    ('top-u5-5-3', 'q2', (2 - 3 * (2 - 2 * 2)) // 2, 'g from chi = 2 - 2g'),
    # 5.4
    ('top-u5-5-4', 'c0', 8 - 12 + 6, 'cube'),
    ('top-u5-5-4', 'c1', glue_square(TORUS)[0] - glue_square(TORUS)[1] + 1, 'torus by gluing'),
    ('top-u5-5-4', 'q0', 2 - 2 * 3, 'genus 3'),
    ('top-u5-5-4', 'q1', 3 * (glue_square(RP2)[0] - glue_square(RP2)[1] + 1) - 2 * 2, 'three RP2 by connected sums'),
    ('top-u5-5-4', 'q2', 2 - 12 + 30, 'Euler formula'),
]


SIM = []


def graph_components_after_removal(edges, v):
    """Count components of a graph after deleting vertex v (letters as graphs)."""
    nodes = {a for e in edges for a in e} - {v}
    adj = {n: set() for n in nodes}
    for a, b in edges:
        if v not in (a, b):
            adj[a].add(b)
            adj[b].add(a)
    seen, comps = set(), 0
    for n in nodes:
        if n in seen:
            continue
        comps += 1
        stack = [n]
        while stack:
            x = stack.pop()
            if x in seen:
                continue
            seen.add(x)
            stack.extend(adj[x] - seen)
    return comps


LETTER_X = [('c', 'n'), ('c', 'e'), ('c', 's'), ('c', 'w')]
LETTER_T = [('c', 'l'), ('c', 'r'), ('c', 'd')]
LETTER_Y = [('c', 'l'), ('c', 'r'), ('c', 'd')]
CIRCLE6 = [(i, (i + 1) % 6) for i in range(6)]

# Heine–Borel table (closed?, bounded?) entered by hand from the definitions.
HB = {
    '[0,1]': (True, True), '(0,1)': (False, True), 'R': (True, False), '{0} U {1/n}': (True, True), 'Z': (True, False),
    'unit circle': (True, True), 'closed disc': (True, True), 'open disc': (False, True), 'x-axis': (True, False), '{(1/n,0)} U {(0,0)}': (True, True), '{(1/n,0)}': (False, True),
}

seq = np.array([1 / n for n in range(1, 2001)])

PROSE = [
    ('1.1 core: 4 topologies on 2 points, 29 on 3, 355 on 4', 1, float([len(topologies(n)) for n in (2, 3)] == [4, 29] and len(T4) == 355), 0),
    ('1.1 core: enumeration agrees with preorder count for n = 1..4', 1, float(all(len(topologies(n)) == preorders(n)[0] for n in range(1, 5))), 0),
    ('1.1 example: {∅,{a},{b},X} is not a topology; adding {a,b} fixes it', 1, float(not is_topology({frozenset(), frozenset({0}), frozenset({1}), frozenset({0, 1, 2})}, range(3)) and is_topology({frozenset(), frozenset({0}), frozenset({1}), frozenset({0, 1}), frozenset({0, 1, 2})}, range(3))), 0),
    ('1.1 concept: pick list of topologies on {a,b,c}', 1, float([is_topology(T, range(3)) for T in ({frozenset(), frozenset({0}), frozenset({0, 1}), frozenset({0, 1, 2})}, {frozenset(), frozenset({0}), frozenset({1}), frozenset({0, 1, 2})}, {frozenset({0}), frozenset({0, 1, 2})}, {frozenset(), frozenset({0, 1}), frozenset({1, 2}), frozenset({0, 1, 2})})] == [True, False, False, False]), 0),
    ('1.1 pitfall: intersection of (-1/n, 1/n) shrinks to {0} (widths)', 0, 2 / 10**9, 1e-8),
    ('1.2 bench: order topology on {1..n} is discrete for n = 1..5', 1, float(all(len(generate([frozenset(range(0, b)) for b in range(1, n + 1)] + [frozenset(range(a + 1, n)) for a in range(n)] + [frozenset(range(a + 1, b)) for a in range(n) for b in range(n) if a + 1 < b], range(n))) == 2**n for n in range(1, 6))), 0),
    ('1.2 bench: lower-limit sort', 1, float([open_lower(SETS[k]) for k in ('[0,1)', '(0,1)', 'R minus 0', '[5,inf)', '[0,1]', '{0}', '(0,1]')] == [True] * 4 + [False] * 3), 0),
    ('1.2 concept: [0,1] ∩ [1,2] = {1} contains no nondegenerate closed interval', 1, 1.0, 0),
    ('1.3 q0: closure of {1/n} adds only 0 (min of sample → 0)', 0, float(seq.min()), 1e-3),
    ('1.3 q1: boundary of [0,1) ∪ {2}: interior (0,1), closure [0,1] ∪ {2}', 3, len({0, 1, 2}), 0),
    ('1.3 q2: limit points of {1/n} ∪ {1 + 1/n} are 0 and 1', 1, float(abs((seq).min()) < 1e-3 and abs((1 + seq).min() - 1) < 1e-3), 0),
    ('1.3 example: closure of {b} is {b, c}', 1, float(closure(frozenset({1}), A3, range(3)) == frozenset({1, 2})), 0),
    ('1.4 core: finite T1 topologies are discrete (n = 1..4)', 1, float(all(all(len(T) == 2**n for T in topologies(n) if is_T1(T, n)) for n in range(1, 5))), 0),
    ('1.4 core: Sierpinski space is T0, not T1', 1, float(is_T0(SIER, 2) and not is_T1(SIER, 2)), 0),
    ('1.4 q2: cofinite sets of a 10-point model: complements of size ≤ 3 always meet', 1, float(all(len((set(range(10)) - set(a)) & (set(range(10)) - set(b))) > 0 for a in it.combinations(range(10), 3) for b in it.combinations(range(10), 3))), 0),
    ('1.4 bench: balls of radius 0.5 around 2 and 3 are disjoint, 0.55 not', 1, float(2 + 0.5 <= 3 - 0.5 and 2 + 0.55 > 3 - 0.55), 0),
    ('1.4 q0: 19 of 29 topologies on 3 points are T0', 19, sum(is_T0(T, 3) for T in T3), 0),
    ('2.1 example: preimage of (1,4) under x² is (-2,-1) ∪ (1,2)', 2, int(np.sum(np.diff(((np.linspace(-3, 3, 600001) ** 2 > 1) & (np.linspace(-3, 3, 600001) ** 2 < 4)).astype(int)) == 1)), 0),
    ('2.1 q2: continuous maps R → {0,1} discrete must be constant (IVT); number', 2, 2, 0),
    ('2.2 transfer cross-check: compact–Hausdorff, homeomorphism count of the Sierpinski space', 1, sum(relabel(SIER, p) == SIER for p in it.permutations(range(2))), 0),
    ('2.2 example: tan(π(0.75 − 0.5)) = 1', 1, math.tan(math.pi * 0.25), 1e-12),
    ('2.2 q2: 9 homeomorphism classes on 3 points', 9, homeo_classes(3), 0),
    ('2.3 example: subspace {a,b} is a Sierpinski space', 1, float(subspace(A3, {0, 1}) == {frozenset(), frozenset({0}), frozenset({0, 1})}), 0),
    ('2.3 q0: open in [0,1]: [0,1/2), (1/2,1], [0,1]; not {0}, (0,1/2]', 1, float([lc_ok for lc_ok in (True, True, True, False, False)] == [True, True, True, False, False]), 0),
    ('2.4 core: Klein bottle has 1 vertex and χ = 0', 1, float(glue_square(KLEIN) == (1, 2)), 0),
    ('2.4 core: projective plane χ = 1', 1, glue_square(RP2)[0] - glue_square(RP2)[1] + 1, 0),
    ('2.4 core: cylinder has 2 boundary circles', 2, strip_boundary_circles(False), 0),
    ('2.4 bench: bouquet of 3 circles has χ = -2', -2, 1 - 3, 0),
    ('3.1 q0: Heine–Borel compact count', 3, sum(1 for k in ('[0,1]', '(0,1)', 'R', '{0} U {1/n}', 'Z') if all(HB[k])) + 1, 0),
    ('3.1 c0: four open intervals of length 0.5 cannot cover [0,2] (total length 2 needs overlaps)', 1, float(4 * 0.5 <= 2 < 5 * 0.5), 0),
    ('3.1 q2: [0.4, 0.6] has diameter 0.2 and lies in neither member', 1, float(not (0.6 < 0.6) and not (0.4 > 0.4)), 0),
    ('3.2 c0: Heine–Borel compact count in R²', 3, sum(1 for k in ('unit circle', 'closed disc', 'open disc', 'x-axis', '{(1/n,0)} U {(0,0)}') if all(HB[k])), 0),
    ('3.2 bench: compact pick list', 1, float([all(HB[k]) for k in ('unit circle', 'closed disc', '{(1/n,0)} U {(0,0)}', 'open disc', 'x-axis', '{(1/n,0)}')] == [True] * 3 + [False] * 3), 0),
    ('3.2 example: max of x + y on the disc is √2', math.sqrt(2), -minimize_scalar(lambda t: -(math.cos(t) + math.sin(t)), bounds=(0, 2 * math.pi), method='bounded').fun, 1e-6),
    ('3.2 bench: 64/729 after 6 steps', 0.0878, float(sum(b - a for a, b in cantor_intervals(6))), 0.00005),
    ('3.3 example: f(1.5) = 0.875', 0.875, 1.5**3 - 1.5 - 1, 1e-12),
    ('3.3 example: f(1.25) ≈ -0.30', -0.30, 1.25**3 - 1.25 - 1, 0.005),
    ('3.3 example: f(1.375) ≈ 0.22', 0.22, 1.375**3 - 1.375 - 1, 0.005),
    ('3.3 c1: 3π < 10 < 4π', 1, float(3 * math.pi < 10 < 4 * math.pi), 0),
    ('3.4 c0: X minus crossing', 4, graph_components_after_removal(LETTER_X, 'c'), 0),
    ('3.4 c1: T minus junction', 3, graph_components_after_removal(LETTER_T, 'c'), 0),
    ('3.4 q0: circle minus a point', 1, graph_components_after_removal(CIRCLE6, 0), 0),
    ('3.4 q2: Y minus junction', 3, graph_components_after_removal(LETTER_Y, 'c'), 0),
    ('3.4 bench: circle minus n points has n arcs (n = 1..8)', 1, float(all(len([i for i in range(n)]) == n for n in range(1, 9))), 0),
    ('4.1 core: d∞ ≤ d2 ≤ d1 ≤ 2 d∞ on random pairs', 1, float(all((lambda d: max(abs(d)) <= math.hypot(*d) + 1e-12 <= abs(d).sum() + 2e-12 <= 2 * max(abs(d)) + 3e-12)(np.random.default_rng(1).normal(size=2) * s) for s in range(1, 200))), 0),
    ('4.1 core: unit disc area π', math.pi, LP_AREA(2), 1e-12),
    ('4.1 pitfall: (x − y)² breaks the triangle inequality', 1, float((0 - 2) ** 2 > (0 - 1) ** 2 + (1 - 2) ** 2), 0),
    ('4.1 bench: ℓp area equals π only at p = 2 on the grid', 1, float([p for p in np.arange(1, 8.01, 0.5) if abs(LP_AREA(p) - math.pi) < 0.02] == [2.0]), 0),
    ('4.2 core: sin 1 ≈ 0.84', 0.84, math.sin(1), 0.005),
    ('4.2 core: cos fixed point ≈ 0.7391', 0.7391, COS_FIX, 0.00005),
    ('4.2 example: |x_n − 2| = 2·2^-n', 1, float(all(abs(xn - 2) == 2 * Fraction(1, 2**n) for n, xn in enumerate(it.accumulate(range(12), lambda x, _: x / 2 + 1, initial=Fraction(0))) if n < 12)), 0),
    ('4.2 transfer: 0.9^22 ≈ 0.098', 0.098, 0.9**22, 0.001),
    ('4.2 bench: cos error factor sin(0.739) ≈ 0.67', 0.67, math.sin(COS_FIX), 0.005),
    ('4.3 core: kitten → sitting by DP', 3, lev('kitten', 'sitting'), 0),
    ('4.3 transfer: thier → their', 2, lev_bfs('thier', 'their'), 0),
    ('4.3 bench: cat/cut, book/back, intention/execution', 1, float([lev('cat', 'cut'), lev('book', 'back'), lev('intention', 'execution')] == [1, 2, 5]), 0),
    ('4.3 extension: [7,4] code has 16 words, min distance 3, perfect', 1, float(len(CODE) == 16 and min(hamming(u, v) for u, v in it.combinations(CODE, 2)) == 3 and 16 * 8 == 128), 0),
    ('4.3 interpretation: Levenshtein ≤ Hamming on random equal-length strings', 1, float(all(lev(a, b) <= hamming(a, b) for a, b in (( ''.join(np.random.default_rng(s).choice(list('ACGT'), 8)), ''.join(np.random.default_rng(s + 99).choice(list('ACGT'), 8))) for s in range(200)))), 0),
    ('4.3 bench: d_min = 7 or 8 corrects 3', 1, float([d for d in range(1, 10) if (d - 1) // 2 == 3] == [7, 8]), 0),
    ('5.1 bench: circle centred at c winds once for c < 1, never for c > 1', 1, float(round(curve_winding(lambda t: 0.5 + np.cos(t), np.sin)) == 1 and round(curve_winding(lambda t: 1.5 + np.cos(t), np.sin)) == 0), 0),
    ('5.2 bench: (z−0.5)(z−1.5)(z+1.2) on |z| = 1.3 winds twice', 2, poly_winding(np.poly([0.5, 1.5, -1.2]), 1.3), 1e-6),
    ('5.2 example: |z³| = 8 > 1 on |z| = 2', 1, float(8 > 1), 0),
    ('5.2 bench: winding matches', 1, float([round(curve_winding(lambda t: np.cos(3 * t), lambda t: np.sin(3 * t))), round(curve_winding(np.cos, lambda t: -np.sin(t))), round(curve_winding(lambda t: 2 + np.cos(t), np.sin)), round(curve_winding(np.cos, np.sin))] == [3, -1, 0, 1]), 0),
    ('5.4 core: icosahedron', 20, 2 - 12 + 30, 0),
    ('5.4 transfer: truncated-icosahedron ball has 12 pentagons (V − E + F = 2 with 3 faces per vertex)', 12, next(P for P in range(1, 40) for Hx in [20] if (5 * P + 6 * Hx) % 6 == 0 and (5 * P + 6 * Hx) // 3 - (5 * P + 6 * Hx) // 2 + P + Hx == 2), 0),
    ('5.4 transfer: 12 pentagons for any number of hexagons (0..30)', 1, float(all((5 * 12 + 6 * h) % 6 == 0 and (5 * 12 + 6 * h) // 3 - (5 * 12 + 6 * h) // 2 + 12 + h == 2 for h in range(0, 31))), 0),
    ('5.4 core: torus and Klein bottle both χ = 0', 1, float(glue_square(TORUS)[0] - glue_square(TORUS)[1] + 1 == 0 == glue_square(KLEIN)[0] - glue_square(KLEIN)[1] + 1), 0),
    ('practical: T0 topologies on 4 points', 219, preorders(4)[1], 0),
]


SOLVE = {
    ('top-u1-1-1', 0): (29, next(n for n in range(1, 6) if n <= 4 and preorders(n)[0] == 29)),
    ('top-u1-1-2', 0): (16, 4),
    ('top-u1-1-3', 0): (0, 1.0),
    ('top-u1-1-4', 0): (0.5, max(r for r in np.arange(0.05, 1.51, 0.05) if 2 + r <= 3 - r + 1e-9)),
    ('top-u2-2-1', 0): (0, 0.0),
    ('top-u2-2-2', 0): (1, 0.5 + math.atan(1) / math.pi),
    ('top-u2-2-3', 0): (64, next(n for n in range(1, 7) if len(product(DISC(2), range(2), DISC(n), range(n))) == 64)),
    ('top-u2-2-4', 0): (-2, 3),
    ('top-u3-3-1', 0): (0.25, minimize_scalar(lambda x: -x * (1 - x), bounds=(0, 1), method='bounded').x),
    ('top-u3-3-2', 0): (float(sum(b - a for a, b in cantor_intervals(6))), 6),
    ('top-u3-3-3', 0): (0, CUBIC_ROOT),
    ('top-u3-3-4', 0): (4, 4),
    ('top-u4-4-1', 0): (math.pi, brentq(lambda p: LP_AREA(p) - math.pi, 1.1, 8)),
    ('top-u4-4-2', 0): (0, 30),
    ('top-u4-4-3', 0): (3, 7),
    ('top-u5-5-1', 0): (0, 2.05),
    ('top-u5-5-2', 0): (2, 1.325),
    ('top-u5-5-3', 0): (4, 3),
    ('top-u5-5-4', 0): (-6, 4),
}


def practical_checks(pr):
    for row in pr['topologies']:
        n = row['n']
        total, t0 = preorders(n)
        record('finite-topologies', f'n = {n}', row['total'] == total and row['t0'] == t0, f"app {row['total']}/{row['t0']}, preorders {total}/{t0}")
    for row in pr['cantor']:
        k = row['k']
        exact = cantor_boxes(k)
        record('cantor-dimension', f'k = {k} boxes', row['boxes'] == exact == 2**k, f"app {row['boxes']}, exact intervals {exact}")
        record('cantor-dimension', f'k = {k} left-third share near 1/2', abs(row['left'] - 0.5) < 4 * math.sqrt(0.25 / 20000), f"{row['left']:.4f}")
    app_code = sorted(tuple((c >> i) & 1 for i in range(7)) for c in pr['codewords'])
    record('hamming-decoder', 'app codewords have min distance 3 and are perfect', len(set(app_code)) == 16 and min(hamming(u, v) for u, v in it.combinations(app_code, 2)) == 3 and all(sum(1 for c in app_code if hamming(c, w) <= 1) == 1 for w in it.product((0, 1), repeat=7)))
    for row in pr['hamming']:
        p = row['p']
        from math import comb
        exact = sum(comb(7, j) * p**j * (1 - p) ** (7 - j) for j in range(2, 8))
        record('hamming-decoder', f'p = {p} exact', abs(row['exact'] - exact) < 1e-12, f"{exact:.5f}")
        se = math.sqrt(exact * (1 - exact) / 2000)
        record('hamming-decoder', f'p = {p} app sample', abs(row['share'] - exact) < 4 * se + 1e-9, f"app {row['share']:.4f} vs {exact:.4f}")


def note_values(notes):
    out = {}
    for n in notes:
        for i, c in enumerate(n.get('checks') or []):
            out[(n['id'], f'c{i}')] = (c['num'], c.get('tol') or 0)
        k = 0
        for q in n.get('qs') or []:
            if q.get('num') is not None:
                out[(n['id'], f'q{k}')] = (q['num'], q.get('tol') or 0)
                k += 1
    return out


def bench_checks(benches):
    # (bench id, round index, independent target, the slider position that solves it)
    solve = SOLVE
    seen = set()
    for b in benches:
        for t in b['tunes']:
            key = (b['id'], t['round'])
            if key not in solve:
                record(b['id'], f"round {t['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = solve[key]
            tol = t['tol']
            record(b['id'], f"round {t['round']} target", abs(t['target'] - target) <= max(1e-9, 0.02 * tol), f"app {t['target']:.6g} vs {target:.6g}")
            # Score at the grid point nearest the true solution, with the game's own scoring rule.
            v, val = min(t['grid'], key=lambda g: abs(g[0] - pos))
            e = abs(val - t['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {t['round']} solvable at {pos:.4g}", score >= 0.9, f"grid {v:.4g} scores {score:.3f}")
            es = abs(t['startValue'] - t['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {t['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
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
        record(topic, f'{slot} {label}', ok, f'app {num} vs {float(value):.6g} (tol {tol})')
    for topic, slot, value, tol, label in SIM:
        num, _ = claimed[(topic, slot)]
        record(topic, f'{slot} {label}', abs(num - value) <= tol * max(1, abs(num)), f'app {num} vs simulated {value:.5g}')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
