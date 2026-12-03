#!/usr/bin/env python3
"""Independent verification of the Advanced Graph Theory course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_agt_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 90 in all) is recomputed below in MANUAL, by brute force wherever
   that is feasible, and otherwise by a different route from the one the
   notes teach:
   - matchings, vertex covers and edge covers by exhaustive search over
     edge and vertex subsets, and perfect matchings by recursive listing;
   - connectivity and disjoint paths with NetworkX's flow-based routines
     and by deleting every vertex set of a given size;
   - maximum flows with NetworkX and by listing every s–t cut;
   - chromatic numbers and indices by backtracking over colourings, and
     chromatic polynomials by counting colourings;
   - extremal numbers by building the Turán graphs, with exhaustive search
     over all graphs on up to 6 vertices;
   - Ramsey facts by checking all 2^15 colourings of K6 and the Paley graph;
   - projective planes built from vector subspaces over F_q;
   - spectra with NumPy, spanning trees by listing edge subsets, and
     Cheeger constants by checking every vertex set;
   - random-graph expectations with exact fractions over enumerated graphs,
     and fixed points by Brent's method instead of iteration.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position found
   by searching the slider's range; that position must score full marks on
   the game's own grid, and the start must not. Sort, match and pick items
   are decided by computation where possible; the rest are checked against
   a classification written out here and counted separately.
4. Every practical model is re-derived: the seeded random graphs are rebuilt
   from the same Park–Miller generator and measured with NetworkX, the
   matchings are recomputed with Hopcroft–Karp and an independent greedy
   pass, and the cycles' μ₂ and Cheeger constants come from NumPy and an
   exhaustive search.

Run: python3 docs/verification/advanced_graph_theory_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and NetworkX.
Set AGT_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F

import networkx as nx
import numpy as np
import sympy as sp
from scipy.optimize import brentq

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('AGT_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_agt_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------- graphs

K = nx.complete_graph
C = nx.cycle_graph
P = nx.path_graph
KB = nx.complete_bipartite_graph
PET = nx.petersen_graph()
HEA = nx.heawood_graph()


def Q(d):
    return nx.convert_node_labels_to_integers(nx.hypercube_graph(d))


def wheel(rim):
    return nx.wheel_graph(rim + 1)


def prism():
    return nx.circular_ladder_graph(3)


def glued_k4s():
    g = nx.complete_graph(4)
    g.add_edges_from([(3, 4), (3, 5), (3, 6), (4, 5), (4, 6), (5, 6)])
    return g


def grid2(n):
    return nx.convert_node_labels_to_integers(nx.grid_2d_graph(2, n))


def crown(m):
    g = nx.Graph()
    for i in range(m):
        for j in range(m):
            if i != j:
                g.add_edge(('a', i), ('b', j))
    return g


def turan(n, r):
    parts = [list(range(n))[i::r] for i in range(r)]
    g = nx.complete_multipartite_graph(*[len(p) for p in parts])
    return g


def paley(q):
    sq = {(x * x) % q for x in range(1, q)}
    g = nx.Graph()
    g.add_nodes_from(range(q))
    g.add_edges_from((a, b) for a in range(q) for b in range(a + 1, q) if (b - a) % q in sq)
    return g


def projective_incidence(q):
    """Point–line incidence graph of PG(2, q), q prime, from 1- and 2-dimensional subspaces of F_q^3."""
    vecs = [v for v in itertools.product(range(q), repeat=3) if any(v)]
    def norm(v):
        i = next(k for k in range(3) if v[k])
        inv = pow(v[i], -1, q)
        return tuple((x * inv) % q for x in v)
    pts = sorted({norm(v) for v in vecs})
    g = nx.Graph()
    for p in pts:
        for l in pts:
            if sum(a * b for a, b in zip(p, l)) % q == 0:
                g.add_edge(('p', p), ('l', l))
    return g, len(pts)


# ---------------------------------------------------------------- brute force

def perfect_matchings(g):
    nodes = list(g.nodes)
    adjs = {v: set(g[v]) for v in nodes}
    def rec(rest):
        if not rest:
            return 1
        v = rest[0]
        return sum(rec([x for x in rest[1:] if x != u]) for u in adjs[v] if u in rest[1:])
    return rec(nodes)


def matching_number_brute(g):
    edges = list(g.edges)
    best = 0
    for k in range(1, len(g) // 2 + 1):
        if any(len({x for e in s for x in e}) == 2 * k for s in itertools.combinations(edges, k)):
            best = k
        else:
            break
    return best


def nu(g):
    return len(nx.max_weight_matching(g, maxcardinality=True))


def min_vertex_cover(g):
    nodes = list(g.nodes)
    for k in range(len(nodes) + 1):
        for s in itertools.combinations(nodes, k):
            ss = set(s)
            if all(u in ss or v in ss for u, v in g.edges):
                return k


def min_edge_cover(g):
    edges = list(g.edges)
    for k in range(1, len(edges) + 1):
        for s in itertools.combinations(edges, k):
            if len({x for e in s for x in e}) == len(g):
                return k


def kappa_brute(g):
    nodes = list(g.nodes)
    n = len(nodes)
    for k in range(n - 1):
        for s in itertools.combinations(nodes, k):
            h = g.copy()
            h.remove_nodes_from(s)
            if len(h) <= 1 or not nx.is_connected(h):
                return k
    return n - 1


def kappa_edge_brute(g):
    edges = list(g.edges)
    for k in range(1, len(edges) + 1):
        for s in itertools.combinations(edges, k):
            h = g.copy()
            h.remove_edges_from(s)
            if not nx.is_connected(h):
                return k


def colourable(g, k):
    nodes = sorted(g.nodes, key=lambda v: -g.degree(v))
    col = {}
    def rec(i):
        if i == len(nodes):
            return True
        v = nodes[i]
        used = {col[u] for u in g[v] if u in col}
        for c in range(k):
            if c not in used:
                col[v] = c
                if rec(i + 1):
                    return True
                del col[v]
        return False
    return rec(0)


def chi(g):
    k = 1
    while not colourable(g, k):
        k += 1
    return k


def chi_edge(g):
    return chi(nx.line_graph(g))


def count_colourings(g, k):
    nodes = list(g.nodes)
    idx = {v: i for i, v in enumerate(nodes)}
    count = 0
    for cols in itertools.product(range(k), repeat=len(nodes)):
        if all(cols[idx[u]] != cols[idx[v]] for u, v in g.edges):
            count += 1
    return count


def clique_number(g):
    return max(len(c) for c in nx.find_cliques(g))


def independence_number(g):
    return clique_number(nx.complement(g))


def cheeger(g):
    nodes = list(g.nodes)
    n = len(nodes)
    best = math.inf
    for k in range(1, n // 2 + 1):
        for s in itertools.combinations(nodes, k):
            best = min(best, nx.cut_size(g, s) / k)
    return best


def spanning_trees_brute(g):
    n = len(g)
    return sum(1 for s in itertools.combinations(g.edges, n - 1) if nx.is_tree(nx.Graph(list(s))) and len(nx.Graph(list(s))) == n)


def adj_spec(g):
    return np.sort(np.linalg.eigvalsh(nx.to_numpy_array(g)))


def lap_spec(g):
    return np.sort(np.linalg.eigvalsh(nx.laplacian_matrix(g).toarray().astype(float)))


def count_c4(g):
    return sum(1 for c in nx.simple_cycles(g, length_bound=4) if len(c) == 4)


def extremal_brute(n, forbidden_clique):
    """Most edges on n vertices with no K_forbidden_clique, by checking every graph."""
    pairs = list(itertools.combinations(range(n), 2))
    best = 0
    for mask in range(1 << len(pairs)):
        e = bin(mask).count('1')
        if e <= best:
            continue
        g = nx.Graph()
        g.add_nodes_from(range(n))
        g.add_edges_from(p for i, p in enumerate(pairs) if mask >> i & 1)
        if clique_number(g) < forbidden_clique:
            best = e
    return best


def every_k6_colouring_has_mono_triangle():
    pairs = list(itertools.combinations(range(6), 2))
    tris = [[pairs.index(e) for e in itertools.combinations(t, 2)] for t in itertools.combinations(range(6), 3)]
    for mask in range(1 << 15):
        if not any(len({mask >> i & 1 for i in t}) == 1 for t in tris):
            return False
    return True


def pentagon_good():
    red = C(5)
    blue = nx.complement(red)
    return clique_number(red) < 3 and clique_number(blue) < 3


def flow_net(caps):
    g = nx.DiGraph()
    for (u, v), c in caps.items():
        g.add_edge(u, v, capacity=c)
    return g


def cut_capacities(caps, inner):
    out = {}
    for k in range(len(inner) + 1):
        for s in itertools.combinations(inner, k):
            A = {'s', *s}
            out[tuple(sorted(A))] = sum(c for (u, v), c in caps.items() if u in A and v not in A)
    return out


NET1 = {('s', 'a'): 3, ('s', 'b'): 2, ('a', 'b'): 1, ('a', 't'): 2, ('b', 't'): 3}
NET2 = {('s', 'a'): 4, ('s', 'b'): 3, ('a', 'b'): 2, ('a', 't'): 1, ('b', 't'): 6}


def zeta(c):
    if c <= 1:
        return 0.0
    return brentq(lambda z: 1 - z - math.exp(-c * z), 1e-9, 1)


def greedy_colour_count(g, order):
    col = {}
    for v in order:
        used = {col[u] for u in g[v] if u in col}
        col[v] = next(c for c in range(len(order)) if c not in used)
    return len(set(col.values()))


def expected_over_graphs(n, stat, p=F(1, 2)):
    pairs = list(itertools.combinations(range(n), 2))
    tot = F(0)
    for mask in range(1 << len(pairs)):
        e = bin(mask).count('1')
        g = nx.Graph()
        g.add_nodes_from(range(n))
        g.add_edges_from(pp for i, pp in enumerate(pairs) if mask >> i & 1)
        tot += p**e * (1 - p) ** (len(pairs) - e) * stat(g)
    return tot


def round_robin_ok(n):
    """Circle-method 1-factorisation of K_n (n even): n − 1 rounds, each a perfect matching, every pair once."""
    rounds = []
    for r in range(n - 1):
        m = [(n - 1, r)] + [((r + i) % (n - 1), (r - i) % (n - 1)) for i in range(1, n // 2)]
        rounds.append(m)
    seen = [frozenset(e) for m in rounds for e in m]
    return len(rounds) == n - 1 and all(len({x for e in m for x in e}) == n for m in rounds) and len(set(seen)) == len(seen) == math.comb(n, 2)


# ---------------------------------------------------------------- MANUAL

APPLICANTS = nx.Graph([('a', 1), ('b', 1), ('c', 1), ('c', 2), ('c', 3)])
Q3 = Q(3)
o, opp = 0, max(Q3.nodes, key=lambda v: nx.shortest_path_length(Q3, 0, v))
K34 = KB(3, 4)
PG3, _ = projective_incidence(3)
CROWN = crown(4)
CROWN_ORDER = [x for i in range(4) for x in (('a', i), ('b', i))]


def petersen_poly_coeff():
    poly = sp.Poly(nx.chromatic_polynomial(PET), sp.symbols('x'))
    return poly.all_coeffs()[1]


def mu2(g):
    return lap_spec(g)[1]


MANUAL = [
    # 1.1
    ('agt-u1-1-1', 'c0', matching_number_brute(C(9)), 'exhaustive search over edge sets'),
    ('agt-u1-1-1', 'c1', perfect_matchings(K(6)), 'recursive listing'),
    ('agt-u1-1-1', 'q0', perfect_matchings(K(8)), 'recursive listing'),
    ('agt-u1-1-1', 'q1', min_edge_cover(C(7)), 'exhaustive search over edge sets'),
    ('agt-u1-1-1', 'q2', matching_number_brute(PET), 'exhaustive search over edge sets'),
    # 1.2
    ('agt-u1-1-2', 'c0', perfect_matchings(KB(4, 4)), 'recursive listing'),
    ('agt-u1-1-2', 'c1', matching_number_brute(APPLICANTS), 'exhaustive search'),
    ('agt-u1-1-2', 'q0', perfect_matchings(Q3), 'recursive listing'),
    ('agt-u1-1-2', 'q1', perfect_matchings(grid2(6)), 'recursive listing on the 2 × 6 grid'),
    ('agt-u1-1-2', 'q2', min_vertex_cover(KB(3, 5)), 'exhaustive search over vertex sets'),
    # 1.3
    ('agt-u1-1-3', 'c0', matching_number_brute(KB(1, 5)), 'exhaustive search (equals the Tutte–Berge value)'),
    ('agt-u1-1-3', 'c1', perfect_matchings(PET), 'recursive listing'),
    ('agt-u1-1-3', 'q0', perfect_matchings(prism()), 'recursive listing'),
    ('agt-u1-1-3', 'q1', matching_number_brute(KB(2, 7)), 'exhaustive search'),
    ('agt-u1-1-3', 'q2', perfect_matchings(C(10)), 'recursive listing'),
    # 2.1
    ('agt-u2-2-1', 'c0', kappa_brute(KB(3, 5)), 'delete every vertex set'),
    ('agt-u2-2-1', 'c1', kappa_brute(Q(4)), 'delete every vertex set'),
    ('agt-u2-2-1', 'q0', kappa_edge_brute(K(6)), 'delete every edge set'),
    ('agt-u2-2-1', 'q1', kappa_brute(glued_k4s()), 'delete every vertex set'),
    ('agt-u2-2-1', 'q2', max(math.ceil(3 * 10 / 2), PET.number_of_edges()) if nx.edge_connectivity(PET) == 3 and len(PET) == 10 else -1, 'degree bound, attained by the Petersen graph (κ′ = 3, 15 edges)'),
    # 2.2
    ('agt-u2-2-2', 'c0', nx.node_connectivity(Q3, o, opp), 'max-flow local connectivity'),
    ('agt-u2-2-2', 'c1', nx.node_connectivity(K34, 0, 1), 'max-flow local connectivity'),
    ('agt-u2-2-2', 'q0', nx.edge_connectivity(K(5), 0, 1), 'max-flow local edge connectivity'),
    ('agt-u2-2-2', 'q1', min(nx.node_connectivity(PET, u, v) for u in PET for v in PET if u < v and not PET.has_edge(u, v)), 'all non-adjacent pairs'),
    ('agt-u2-2-2', 'q2', nx.node_connectivity(C(8), 0, 4), 'max-flow local connectivity'),
    # 2.3
    ('agt-u2-2-3', 'c0', nx.maximum_flow_value(flow_net(NET1), 's', 't'), 'NetworkX max flow'),
    ('agt-u2-2-3', 'c1', len(cut_capacities(NET1, ['a', 'b'])), 'list the cuts'),
    ('agt-u2-2-3', 'q0', min(cut_capacities(NET2, ['a', 'b']).values()), 'minimum over all cuts'),
    ('agt-u2-2-3', 'q1', cut_capacities(NET2, ['a', 'b'])[('s',)], 'cut capacity'),
    ('agt-u2-2-3', 'q2', len(cut_capacities({('s', 't'): 1}, ['a', 'b', 'c'])), 'list the cuts'),
    # 3.1
    ('agt-u3-3-1', 'c0', chi(PET), 'backtracking'),
    ('agt-u3-3-1', 'c1', max(d for _, d in nx.circulant_graph(9, [1, 2]).degree) if chi(nx.circulant_graph(9, [1, 2])) <= 4 else -1, 'Δ of a 4-regular example, which is 4-colourable'),
    ('agt-u3-3-1', 'q0', chi(wheel(5)), 'backtracking'),
    ('agt-u3-3-1', 'q1', len(nx.mycielski_graph(4)), 'NetworkX Mycielski graph'),
    ('agt-u3-3-1', 'q2', greedy_colour_count(CROWN, CROWN_ORDER), 'run greedy colouring'),
    # 3.2
    ('agt-u3-3-2', 'c0', math.ceil(K(7).number_of_edges() / matching_number_brute(K(7))) if colourable(nx.line_graph(K(7)), 7) else -1, '21 edges / ν = 3 lower bound, and a 7-colouring found'),
    ('agt-u3-3-2', 'c1', chi_edge(PET), 'backtracking on the line graph'),
    ('agt-u3-3-2', 'q0', 9 if round_robin_ok(10) else -1, 'circle-method schedule checked, and Δ = 9'),
    ('agt-u3-3-2', 'q1', 6 if all(((i + j) % 6) != ((i + k) % 6) for i in range(4) for j in range(6) for k in range(6) if j != k) and all(((i + j) % 6) != ((l + j) % 6) for j in range(6) for i in range(4) for l in range(4) if i != l) else -1, 'colour (i + j) mod 6 is proper; Δ = 6'),
    ('agt-u3-3-2', 'q2', chi_edge(C(9)), 'backtracking on the line graph'),
    # 3.3
    ('agt-u3-3-3', 'c0', count_colourings(C(5), 3), 'count colourings'),
    ('agt-u3-3-3', 'c1', count_colourings(P(5), 3), 'count colourings'),
    ('agt-u3-3-3', 'q0', count_colourings(nx.Graph([(0, 1), (0, 2), (0, 3), (1, 2), (1, 3)]), 3), 'count colourings'),
    ('agt-u3-3-3', 'q1', None, 'chromatic polynomial by NetworkX'),
    ('agt-u3-3-3', 'q2', count_colourings(C(6), 2), 'count colourings'),
    # 4.1
    ('agt-u4-4-1', 'c0', KB(5, 5).number_of_edges() if clique_number(KB(5, 5)) < 3 else -1, 'K₅,₅ is triangle-free (Mantel, exhaustive for n ≤ 6)'),
    ('agt-u4-4-1', 'c1', turan(10, 3).number_of_edges(), 'build T(10, 3)'),
    ('agt-u4-4-1', 'q0', turan(12, 4).number_of_edges(), 'build T(12, 4)'),
    ('agt-u4-4-1', 'q1', turan(9, 3).number_of_edges() if clique_number(turan(9, 3)) < 4 else -1, 'build T(9, 3)'),
    ('agt-u4-4-1', 'q2', KB(5, 6).number_of_edges() if clique_number(KB(5, 6)) < 3 else -1, 'build K₅,₆'),
    # 4.2
    ('agt-u4-4-2', 'c0', math.comb(6, 3), 'binomial'),
    ('agt-u4-4-2', 'c1', 6 if every_k6_colouring_has_mono_triangle() and pentagon_good() else -1, 'all 2^15 colourings of K₆, and the pentagon on K₅'),
    ('agt-u4-4-2', 'q0', 5 + 9, 'R(2, 5) = 5 and R(3, 4) = 9 (stated)'),
    ('agt-u4-4-2', 'q1', math.comb(8, 3), 'binomial'),
    ('agt-u4-4-2', 'q2', clique_number(paley(17)), 'all maximal cliques'),
    # 4.3
    ('agt-u4-4-3', 'c0', HEA.number_of_edges(), 'NetworkX Heawood graph'),
    ('agt-u4-4-3', 'c1', 13 / 4 * (1 + math.sqrt(4 * 13 - 3)), 'arithmetic'),
    ('agt-u4-4-3', 'q0', PG3.number_of_edges() if count_c4(PG3) == 0 else -1, 'build PG(2, 3) from subspaces of F₃³'),
    ('agt-u4-4-3', 'q1', nx.girth(HEA), 'girth search'),
    ('agt-u4-4-3', 'q2', 21 / 4 * (1 + math.sqrt(4 * 21 - 3)), 'arithmetic'),
    # 5.1
    ('agt-u5-5-1', 'c0', adj_spec(KB(4, 9))[-1], 'NumPy eigenvalues'),
    ('agt-u5-5-1', 'c1', sum(nx.triangles(K(5)).values()) / 3, 'count triangles directly'),
    ('agt-u5-5-1', 'q0', adj_spec(C(6))[0], 'NumPy eigenvalues'),
    ('agt-u5-5-1', 'q1', int(np.sum(np.abs(adj_spec(Q(4))) < 1e-9)), 'NumPy eigenvalues'),
    ('agt-u5-5-1', 'q2', adj_spec(C(8))[-2], 'NumPy eigenvalues'),
    # 5.2
    ('agt-u5-5-2', 'c0', spanning_trees_brute(Q3), 'list edge subsets'),
    ('agt-u5-5-2', 'c1', mu2(K(5)), 'NumPy eigenvalues'),
    ('agt-u5-5-2', 'q0', spanning_trees_brute(PET), 'list edge subsets'),
    ('agt-u5-5-2', 'q1', mu2(P(4)), 'NumPy eigenvalues'),
    ('agt-u5-5-2', 'q2', mu2(C(6)), 'NumPy eigenvalues'),
    # 5.3
    ('agt-u5-5-3', 'c0', cheeger(C(8)), 'check every vertex set'),
    ('agt-u5-5-3', 'c1', 2 * math.sqrt(2), 'arithmetic'),
    ('agt-u5-5-3', 'q0', cheeger(K(6)), 'check every vertex set'),
    ('agt-u5-5-3', 'q1', cheeger(PET), 'check every vertex set'),
    ('agt-u5-5-3', 'q2', mu2(Q(4)) / 2, 'NumPy eigenvalues'),
    # 6.1
    ('agt-u6-6-1', 'c0', sum(F(1, 2) for _ in itertools.combinations(range(10), 2)), 'sum over pairs'),
    ('agt-u6-6-1', 'c1', sum(F(1, 8) for _ in itertools.combinations(range(10), 3)), 'sum over triples'),
    ('agt-u6-6-1', 'q0', sum(F(1, 64) for _ in itertools.combinations(range(8), 4)), 'sum over 4-sets'),
    ('agt-u6-6-1', 'q1', expected_over_graphs(5, lambda g: sum(1 for v in g if g.degree(v) == 0)), 'all 1024 graphs on 5 vertices'),
    ('agt-u6-6-1', 'q2', sum(1 for _ in itertools.product([0, 1], repeat=6)), 'enumerate edge sets'),
    # 6.2
    ('agt-u6-6-2', 'c0', math.exp(-math.comb(10**6, 3) / (10**6) ** 3), 'Poisson limit at n = 10⁶'),
    ('agt-u6-6-2', 'c1', math.exp(-math.exp(0)), 'arithmetic'),
    ('agt-u6-6-2', 'q0', 4 / 6, 'v/e for K₄'),
    ('agt-u6-6-2', 'q1', math.exp(-math.exp(-2)), 'arithmetic'),
    ('agt-u6-6-2', 'q2', 3**3 / 6, 'arithmetic'),
    # 6.3
    ('agt-u6-6-3', 'c0', zeta(2), 'Brent root'),
    ('agt-u6-6-3', 'c1', sum(0.5**k for k in range(200)), 'series 1 + c + c² + ⋯'),
    ('agt-u6-6-3', 'q0', zeta(3), 'Brent root'),
    ('agt-u6-6-3', 'q1', zeta(1.5), 'Brent root'),
    ('agt-u6-6-3', 'q2', sum(0.8**k for k in range(400)), 'series'),
]
MANUAL = [(t, s, petersen_poly_coeff() if v is None else v, l) for t, s, v, l in MANUAL]

# ---------------------------------------------------------------- PROSE

def cospectral():
    a = adj_spec(KB(1, 4))
    g = C(4).copy()
    g.add_node(9)
    return float(np.allclose(a, adj_spec(g)) and not nx.is_isomorphic(KB(1, 4), g))


def augment_example():
    path = P(6)
    M = {(1, 2), (3, 4)}
    aug = {(0, 1), (1, 2), (2, 3), (3, 4), (4, 5)}
    new = M ^ aug
    return float(len(new) == 3 and len({x for e in new for x in e}) == 6 and all(path.has_edge(*e) for e in new))


def q3_paths():
    ps = [[0, 1, 3, 7], [0, 2, 6, 7], [0, 4, 5, 7]]
    g = Q3
    ok = all(g.has_edge(p[i], p[i + 1]) for p in ps for i in range(3))
    inner = [set(p[1:-1]) for p in ps]
    return float(ok and all(not (a & b) for a, b in itertools.combinations(inner, 2)))


def flow_split_ok(caps, paths, value):
    used = {}
    for path, amt in paths:
        for e in zip(path, path[1:]):
            used[e] = used.get(e, 0) + amt
    return float(all(used[e] <= caps[e] for e in used) and sum(a for _, a in paths) == value)


def series_iter(c, steps):
    z, out = 1.0, []
    for _ in range(steps):
        z = 1 - math.exp(-c * z)
        out.append(z)
    return out


def tutte_checks():
    star = KB(1, 3)
    h = star.copy()
    h.remove_node(0)
    odd = sum(1 for comp in nx.connected_components(h) if len(comp) % 2)
    return float(odd == 3 > 1 and perfect_matchings(star) == 0)


def symmetrisation_unique(n, r):
    """T(n, r) is the only K_(r+1)-free graph with ex edges on n vertices (exhaustive for small n)."""
    pairs = list(itertools.combinations(range(n), 2))
    ex = turan(n, r).number_of_edges()
    hits = []
    for s in itertools.combinations(pairs, ex):
        g = nx.Graph()
        g.add_nodes_from(range(n))
        g.add_edges_from(s)
        if clique_number(g) <= r:
            hits.append(g)
    return float(len(hits) > 0 and all(nx.is_isomorphic(g, turan(n, r)) for g in hits))


def wilf_hoffman():
    s = adj_spec(PET)
    hoff = 10 * (-s[0]) / (3 - s[0])
    return float(abs(hoff - 4) < 1e-9 and independence_number(PET) == 4 and chi(PET) <= 1 + s[-1])


PROSE = [
    ('1.1 core: augmenting the path example gives a perfect matching of P₆', 1, augment_example(), 0),
    ('1.1 core: maximal {bc} on P₄ has size 1, maximum 2', 2, nu(P(4)), 0),
    ('1.1 core: ν(Pₙ) = ν(Cₙ) = ⌊n/2⌋ for n = 3..12', 1, float(all(nu(P(n)) == nu(C(n)) == n // 2 for n in range(3, 13))), 0),
    ('1.1 core: K_2m has (2m − 1)!! perfect matchings, m = 1..5', 1, float(all(perfect_matchings(K(2 * m)) == math.prod(range(1, 2 * m, 2)) for m in range(1, 6))), 0),
    ('1.1 core: Gallai ρ = n − ν on C₇, P₆, K₁,₃, Petersen', 1, float(all(min_edge_cover(g) == len(g) - nu(g) for g in [C(7), P(6), KB(1, 3), PET])), 0),
    ('1.1 core: the five spokes of the Petersen graph are a perfect matching', 1, float(all(PET.has_edge(i, i + 5) for i in range(5))), 0),
    ('1.1 pitfall: maximal matching at least half the maximum (all maximal matchings of P₆, C₇, Petersen)', 1, float(all(2 * len(m) >= nu(g) for g in [P(6), C(7), PET] for k in range(1, 6) for m in itertools.combinations(g.edges, k) if len({x for e in m for x in e}) == 2 * k and nx.is_maximal_matching(g, set(m)))), 0),
    ('1.2 core: regular bipartite graphs Q₃, K₃,₃, C₈, Heawood have perfect matchings', 1, float(all(perfect_matchings(g) > 0 for g in [Q3, KB(3, 3), C(8), HEA])), 0),
    ('1.2 core: the triangle has ν = 1, τ = 2', 1, float(nu(K(3)) == 1 and min_vertex_cover(K(3)) == 2), 0),
    ('1.2 core: König ν = τ on K₃,₅, Q₃, C₈, Heawood', 1, float(all(nu(g) == min_vertex_cover(g) for g in [KB(3, 5), Q3, C(8), HEA])), 0),
    ('1.2 core: 2 × n grid has F(n + 1) perfect matchings, n = 1..8', 1, float(all(perfect_matchings(grid2(n)) == [1, 2, 3, 5, 8, 13, 21, 34][n - 1] for n in range(1, 9))), 0),
    ('1.2 example: {1, c} is a vertex cover of the applicants graph', 1, float(all(u in {1, 'c'} or v in {1, 'c'} for u, v in APPLICANTS.edges)), 0),
    ('1.3 core: K₁,₃ fails Tutte at its centre', 1, tutte_checks(), 0),
    ('1.3 core: C₂ₘ has 2 perfect matchings, m = 2..7', 1, float(all(perfect_matchings(C(2 * m)) == 2 for m in range(2, 8))), 0),
    ('1.3 core: Petersen graph is cubic and bridgeless', 1, float(all(d == 3 for _, d in PET.degree) and not list(nx.bridges(PET))), 0),
    ('1.3 extension: benzene (C₆) has 2 Kekulé structures', 2, perfect_matchings(C(6)), 0),
    ('2.1 core: Whitney κ ≤ κ′ ≤ δ on glued K₄s (1, 3, 3)', 1, float((kappa_brute(glued_k4s()), kappa_edge_brute(glued_k4s()), min(d for _, d in glued_k4s().degree)) == (1, 3, 3)), 0),
    ('2.1 table: κ = κ′ for K₆ (5), K₃,₅ (3), C₇ (2), Q₃ (3), Petersen (3), a tree (1)', 1, float(all(nx.node_connectivity(g) == nx.edge_connectivity(g) == v for g, v in [(K(6), 5), (KB(3, 5), 3), (C(7), 2), (Q3, 3), (PET, 3), (nx.balanced_tree(2, 2), 1)])), 0),
    ('2.2 example: three internally disjoint paths across Q₃', 1, q3_paths(), 0),
    ('2.3 core: NET1 flow 2 + 2 + 1 is feasible with value 5', 1, flow_split_ok(NET1, [(['s', 'a', 't'], 2), (['s', 'b', 't'], 2), (['s', 'a', 'b', 't'], 1)], 5), 0),
    ('2.3 example: NET2 cuts {s}: 7, {s,a}: 6, {s,b}: 10, {s,a,b}: 7', 1, float(cut_capacities(NET2, ['a', 'b']) == {('s',): 7, ('a', 's'): 6, ('b', 's'): 10, ('a', 'b', 's'): 7}), 0),
    ('2.3 example: NET2 flow 1 + 2 + 3 is feasible with value 6', 1, flow_split_ok(NET2, [(['s', 'a', 't'], 1), (['s', 'a', 'b', 't'], 2), (['s', 'b', 't'], 3)], 6), 0),
    ('3.1 core: C₇ has α = 3', 3, independence_number(C(7)), 0),
    ('3.1 core: K₄,₄ minus a perfect matching is bipartite (χ = 2)', 2, chi(CROWN), 0),
    ('3.1 core: Grötzsch graph is triangle-free with χ = 4', 1, float(clique_number(nx.mycielski_graph(4)) == 2 and chi(nx.mycielski_graph(4)) == 4), 0),
    ('3.1 core: wheels χ(W₆) = 3, χ(W₅) = 4', 1, float(chi(wheel(6)) == 3 and chi(wheel(5)) == 4), 0),
    ('3.1 core: Brooks χ ≤ Δ holds for random connected graphs that are not complete or odd cycles (20 samples)', 1, float(all(chi(g) <= max(d for _, d in g.degree) for g in [nx.gnp_random_graph(9, 0.4, seed=s) for s in range(40)] if nx.is_connected(g) and not (nx.density(g) == 1) and not (all(d == 2 for _, d in g.degree) and len(g) % 2))), 0),
    ('3.2 core: χ′(Kₙ) = n − 1 (n even), n (n odd), n = 3..6', 1, float(all(chi_edge(K(n)) == (n - 1 if n % 2 == 0 else n) for n in range(3, 7))), 0),
    ('3.2 core: χ′(K₃,₄) = 4 (König)', 4, chi_edge(KB(3, 4)), 0),
    ('3.2 core: χ′(C₈) = 2, χ′(C₇) = 3', 1, float(chi_edge(C(8)) == 2 and chi_edge(C(7)) == 3), 0),
    ('3.2 example: K₈ needs 7 rounds (circle-method schedule)', 1, float(round_robin_ok(8)), 0),
    ('3.3 core: P(Cₙ, k) formula for n = 3..7, k = 2..4', 1, float(all(count_colourings(C(n), k) == (k - 1) ** n + (-1) ** n * (k - 1) for n in range(3, 8) for k in range(2, 5))), 0),
    ('3.3 core: P(Kₙ, k) and trees k(k − 1)^(n−1), small cases', 1, float(all(count_colourings(K(n), k) == math.perm(k, n) for n in range(1, 5) for k in range(1, 5)) and all(count_colourings(nx.balanced_tree(2, 2), k) == k * (k - 1) ** 6 for k in range(1, 4))), 0),
    ('3.3 example: P(P₄, 3) = 24 and P(K₃, 3) = 6', 1, float(count_colourings(P(4), 3) == 24 and count_colourings(K(3), 3) == 6), 0),
    ('3.3 core: leading coefficients 1, −|E|, alternating signs (Petersen)', 1, float((lambda c: c[0] == 1 and c[1] == -15 and all((-1) ** i * x >= 0 for i, x in enumerate(c)))(sp.Poly(nx.chromatic_polynomial(PET), sp.symbols('x')).all_coeffs())), 0),
    ('4.1 core: Mantel ex(n, K₃) = ⌊n²/4⌋ for n = 3..6 (exhaustive)', 1, float(all(extremal_brute(n, 3) == n * n // 4 for n in range(3, 7))), 0),
    ('4.1 core: Turán ex(n, K₄) = e(T(n, 3)) for n = 4..6 (exhaustive)', 1, float(all(extremal_brute(n, 4) == turan(n, 3).number_of_edges() for n in range(4, 7))), 0),
    ('4.1 core: T(n, r) has no K_(r+1) (n ≤ 12, r ≤ 4)', 1, float(all(clique_number(turan(n, r)) == r for n in range(5, 13) for r in range(2, 5))), 0),
    ('4.1 core: Turán bound (1 − 1/r)n²/2 attained when r | n', 1, float(all(turan(n, r).number_of_edges() <= (1 - 1 / r) * n * n / 2 + 1e-9 and (n % r or abs(turan(n, r).number_of_edges() - (1 - 1 / r) * n * n / 2) < 1e-9) for n in range(4, 16) for r in range(2, 5))), 0),
    ('4.1 core: T(6, 2) is the unique triangle-free graph with 9 edges on 6 vertices', 1, symmetrisation_unique(6, 2), 0),
    ('4.2 core: R(3,3) recursion: R(2,3) + R(3,2) = 6', 6, 3 + 3, 0),
    ('4.2 core: Paley(17) is self-complementary with α = 3', 1, float(nx.is_isomorphic(paley(17), nx.complement(paley(17))) and independence_number(paley(17)) == 3), 0),
    ('4.2 core: Erdős bound: C(n, k)·2^(1 − C(k, 2)) < 1 at n = ⌊2^(k/2)⌋, k = 3..20', 1, float(all(math.comb(int(2 ** (k / 2)), k) * 2 ** (1 - math.comb(k, 2)) < 1 for k in range(3, 21))), 0),
    ('4.3 core: Heawood graph is cubic, 14 vertices, C₄-free', 1, float(len(HEA) == 14 and all(d == 3 for _, d in HEA.degree) and count_c4(HEA) == 0), 0),
    ('4.3 core: cherry inequality holds on the Heawood and Petersen graphs', 1, float(all(sum(math.comb(d, 2) for _, d in g.degree) <= math.comb(len(g), 2) for g in [HEA, PET])), 0),
    ('4.3 core: PG(2, q) incidence graph sizes for q = 2, 3, 5', 1, float(all((lambda gn: gn[0].number_of_edges() == (q + 1) * (q * q + q + 1) and gn[1] == q * q + q + 1 and count_c4(gn[0]) == 0)(projective_incidence(q)) for q in [2, 3]) and projective_incidence(5)[0].number_of_edges() == 186), 0),
    ('4.3 core: PG(2, 2) incidence graph is the Heawood graph', 1, float(nx.is_isomorphic(projective_incidence(2)[0], HEA)), 0),
    ('5.1 core: trA² = 2|E| and trA³ = 6·triangles (Petersen, K₅, wheel W₆)', 1, float(all(abs(np.sum(adj_spec(g) ** 2) - 2 * g.number_of_edges()) < 1e-8 and abs(np.sum(adj_spec(g) ** 3) - 2 * sum(nx.triangles(g).values())) < 1e-8 for g in [PET, K(5), wheel(6)])), 0),
    ('5.1 table: spectra of K₆, C₉, K₃,₅, Q₄, Petersen', 1, float(np.allclose(adj_spec(K(6)), sorted([5] + [-1] * 5)) and np.allclose(adj_spec(C(9)), sorted(2 * math.cos(2 * math.pi * j / 9) for j in range(9))) and np.allclose(adj_spec(KB(3, 5)), sorted([math.sqrt(15), -math.sqrt(15)] + [0] * 6)) and np.allclose(adj_spec(Q(4)), sorted(4 - 2 * k for k in range(5) for _ in range(math.comb(4, k)))) and np.allclose(adj_spec(PET), sorted([3] + [1] * 5 + [-2] * 4))), 0),
    ('5.1 core: bipartite ⇔ symmetric spectrum (Q₃, C₈ yes; Petersen, C₇ no)', 1, float(all(np.allclose(adj_spec(g), -adj_spec(g)[::-1]) == nx.is_bipartite(g) for g in [Q3, C(8), PET, C(7)])), 0),
    ('5.1 core: Wilf and Hoffman on the Petersen graph (α = 4)', 1, wilf_hoffman(), 0),
    ('5.1 pitfall: K₁,₄ and C₄ ∪ K₁ are cospectral', 1, cospectral(), 0),
    ('5.1 interpretation: K₃,₃ has spectrum 3, 0, 0, 0, 0, −3', 1, float(np.allclose(adj_spec(KB(3, 3)), [-3, 0, 0, 0, 0, 3])), 0),
    ('5.2 core: zero multiplicity = components (3 components)', 3, int(np.sum(np.abs(lap_spec(nx.disjoint_union_all([C(4), P(3), K(5)]))) < 1e-9)), 0),
    ('5.2 core: μ₂ ≤ κ for Petersen, Q₃, C₈, K₃,₅', 1, float(all(mu2(g) <= nx.node_connectivity(g) + 1e-9 for g in [PET, Q3, C(8), KB(3, 5)])), 0),
    ('5.2 core: μ₂(Pₙ) = 2 − 2cos(π/n), n = 2..10', 1, float(all(abs(mu2(P(n)) - (2 - 2 * math.cos(math.pi / n))) < 1e-9 for n in range(2, 11))), 0),
    ('5.2 core: Laplacian spectra of Q₃ and Petersen', 1, float(np.allclose(lap_spec(Q3), [0, 2, 2, 2, 4, 4, 4, 6]) and np.allclose(lap_spec(PET), [0] + [2] * 5 + [5] * 4)), 0),
    ('5.2 core: Kirchhoff product formula equals brute force on K₅, Q₃, wheel W₅', 1, float(all(round(np.prod(lap_spec(g)[1:]) / len(g)) == spanning_trees_brute(g) for g in [K(5), Q3, wheel(5)])), 0),
    ('5.2 core: Cayley nⁿ⁻² from the Laplacian, n = 2..8', 1, float(all(round(np.prod(lap_spec(K(n))[1:]) / n) == n ** (n - 2) for n in range(2, 9))), 0),
    ('5.3 core: h(Kₙ) = ⌈n/2⌉, n = 3..8', 1, float(all(abs(cheeger(K(n)) - (n + 1) // 2) < 1e-12 for n in range(3, 9))), 0),
    ('5.3 core: h(Cₙ) = 2/⌊n/2⌋, n = 4..14', 1, float(all(abs(cheeger(C(n)) - 2 / (n // 2)) < 1e-12 for n in range(4, 15))), 0),
    ('5.3 core: h(Q₃) = h(Q₄) = 1', 1, float(abs(cheeger(Q3) - 1) < 1e-12 and abs(cheeger(Q(4)) - 1) < 1e-12), 0),
    ('5.3 core: Cheeger bounds hold for Q₃, Petersen, C₈, K₃,₃', 1, float(all(mu2(g) / 2 <= cheeger(g) + 1e-9 <= math.sqrt(2 * max(d for _, d in g.degree) * mu2(g)) + 2e-9 for g in [Q3, PET, C(8), KB(3, 3)])), 0),
    ('5.3 core: Petersen is Ramanujan (|λ| ≤ 2√2 for nontrivial λ)', 1, float(max(abs(x) for x in adj_spec(PET)[:-1]) <= 2 * math.sqrt(2)), 0),
    ('5.3 pitfall: two K₁₀₀ joined by an edge: one cut edge over 100 vertices', 0.01, 1 / 100, 0),
    ('6.1 core: E[edges], E[triangles] in G(5, 1/2) by enumeration match the formulas', 1, float(expected_over_graphs(5, lambda g: g.number_of_edges()) == F(10, 2) and expected_over_graphs(5, lambda g: sum(nx.triangles(g).values()) // 3) == F(10, 8)), 0),
    ('6.1 transfer: (n − 1)p at n = 1000, p = 0.01', 9.99, 999 * 0.01, 1e-9),
    ('6.2 core: E[isolated] → e^(−c) at p = (ln n + c)/n, n = 10⁷, c = 1', math.exp(-1), 10**7 * (1 - (math.log(10**7) + 1) / 10**7) ** (10**7 - 1), 1e-3),
    ('6.2 core: K₄ is balanced: no subgraph has larger e/v', 1, float(all(math.comb(k, 2) / k <= 6 / 4 for k in range(2, 5))), 0),
    ('6.3 core: ζ = 0 is the only root for c ≤ 1 (c = 0.5, 0.9, 1)', 1, float(all(1 - z - math.exp(-c * z) < 0 for c in [0.5, 0.9, 1.0] for z in np.linspace(1e-6, 1, 2000))), 0),
    ('6.3 table: ζ(1.5), ζ(2), ζ(3) to 3 places', 1, float(round(zeta(1.5), 3) == 0.583 and round(zeta(2), 3) == 0.797 and round(zeta(3), 3) == 0.94), 0),
    ('6.3 example: iteration from 1 gives 0.865, 0.823, 0.807', 1, float([round(x, 3) for x in series_iter(2, 3)] == [0.865, 0.823, 0.807]), 0),
]


# ---------------------------------------------------------------- benches

SOLVE = {
    ('agt-u1-1-1', 0): (945, next(n for n in range(2, 17, 2) if perfect_matchings(K(n)) == 945)),
    ('agt-u1-1-2', 0): (720, next(n for n in range(1, 11) if sum(1 for _ in itertools.permutations(range(n))) == 720)),
    ('agt-u1-1-3', 0): (89, next(n for n in range(1, 21) if perfect_matchings(grid2(n)) == 89)),
    ('agt-u2-2-1', 0): (35, next(k for k in range(1, 10) if math.ceil(10 * k / 2) == 35)),
    ('agt-u2-2-2', 0): (720, next(d for d in range(1, 10) if sum(1 for _ in nx.all_shortest_paths(Q(d), 0, 2**d - 1)) == 720)),
    ('agt-u2-2-3', 0): (256, next(k for k in range(13) if sum(1 for _ in itertools.product([0, 1], repeat=k)) == 256)),
    ('agt-u3-3-1', 0): (47, next(k for k in range(2, 10) if len(nx.mycielski_graph(k)) == 47)),
    ('agt-u3-3-2', 0): (66, next(n for n in range(2, 31) if K(n).number_of_edges() == 66)),
    ('agt-u3-3-3', 0): (66, next(n for n in range(3, 16) if count_colourings(C(n), 3) == 66)),
    ('agt-u4-4-1', 0): (64, next(n for n in range(2, 31) if turan(n, 2).number_of_edges() == 64)),
    ('agt-u4-4-2', 0): (252, next(k for k in range(2, 13) if math.comb(2 * k - 2, k - 1) == 252)),
    ('agt-u4-4-3', 0): (186, 5),
    ('agt-u5-5-1', 0): (8, next(n for n in range(1, 31) if abs(adj_spec(KB(4, n))[-1] - 8) < 1e-9)),
    ('agt-u5-5-2', 0): (448, next(n for n in range(1, 16) if round(nx.number_of_spanning_trees(KB(2, n))) == 448)),
    ('agt-u5-5-3', 0): (6, next(d for d in range(2, 21) if abs(2 * math.sqrt(d - 1) - 6) < 1e-12)),
    ('agt-u6-6-1', 0): (70, next(n for n in range(3, 31) if sum(F(1, 8) for _ in itertools.combinations(range(n), 3)) == 70)),
    ('agt-u6-6-2', 0): (0.9, brentq(lambda c: math.exp(-math.exp(-c)) - 0.9, -2, 5)),
    ('agt-u6-6-3', 0): (zeta(2), 2),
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


def cube_with_face_diagonals():
    g = Q3.copy()
    for face in [c for c in nx.simple_cycles(Q3, length_bound=4) if len(c) == 4]:
        g.add_edge(face[0], face[2])
        g.add_edge(face[1], face[3])
    return g


GRAPHS = {
    r'Path $P_7$': P(7), r'Cycle $C_9$': C(9), 'Petersen graph': PET, r'Star $K_{1,6}$': KB(1, 6),
    r'$K_{3,5}$': KB(3, 5), r'Cube $Q_3$': Q3, r'Path $P_3$': P(3), r'$K_{2,2}$': KB(2, 2),
    r'$K_4$': K(4), 'Triangular prism': prism(), r'Cycle $C_8$': C(8), r'Star $K_{1,3}$': KB(1, 3), r'Cycle $C_7$': C(7), r'$K_{2,4}$': KB(2, 4),
    'Two triangles sharing one vertex': nx.Graph([(0, 1), (1, 2), (0, 2), (0, 3), (3, 4), (0, 4)]),
    r'$K_6$': K(6), r'Cycle $C_{10}$': C(10), r'Cube $Q_4$': Q(4),
    r'$K_{3,3}$': KB(3, 3), r'Wheel $W_5$': wheel(5), r'$K_5$': K(5),
    r'$C_8$': C(8), r'$K_{3,4}$': KB(3, 4), r'$C_7$': C(7), r'$K_3$': K(3),
    r'Turán graph $T(9,3)$': turan(9, 3), r'$K_{5,5}$': KB(5, 5), r'Turán graph $T(8,4)$': turan(8, 4), r'Wheel $W_3$': wheel(3),
    r'Cube $Q_3$ plus all face diagonals': cube_with_face_diagonals(),
    'Heawood graph': HEA, r'Cycle $C_5$': C(5), r'$K_{2,3}$': KB(2, 3), r'$3\times3$ grid': nx.grid_2d_graph(3, 3),
    r'$K_{3,12}$': KB(3, 12),
}


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    for left, right in lists[('agt-u1-1-1', 1)]['pairs']:
        record('agt-u1-1-1', f'match {left}', nu(GRAPHS[left]) == int(right), f'ν = {nu(GRAPHS[left])}')
    for left, right in lists[('agt-u1-1-2', 1)]['pairs']:
        record('agt-u1-1-2', f'match {left}', min_vertex_cover(GRAPHS[left]) == int(right), 'exhaustive vertex cover')
    for text, want in lists[('agt-u1-1-3', 1)]['options']:
        record('agt-u1-1-3', f'pick {text}', (perfect_matchings(GRAPHS[text]) > 0) == want, 'recursive listing')
    for left, right in lists[('agt-u2-2-1', 1)]['pairs']:
        record('agt-u2-2-1', f'match {left}', nx.node_connectivity(GRAPHS[left]) == int(right), 'max-flow connectivity')
    # 2.2 pick
    comp = {
        'Opposite corners of Q₃ are joined by 3 internally disjoint paths': nx.node_connectivity(Q3, o, opp) == 3,
        'Two vertices of K₅ are joined by 4 edge-disjoint paths': nx.edge_connectivity(K(5), 0, 1) == 4,
        'Opposite vertices of C₈ are joined by 2 internally disjoint paths': nx.node_connectivity(C(8), 0, 4) == 2,
        'The number of disjoint paths equals the number of shortest paths': sum(1 for _ in nx.all_shortest_paths(Q3, o, opp)) == nx.node_connectivity(Q3, o, opp),
    }
    for text, want in lists[('agt-u2-2-2', 1)]['options']:
        if text in comp:
            record('agt-u2-2-2', f'pick {text}', comp[text] == want, 'computed')
        elif text.startswith('A graph is 2-connected'):
            reason('agt-u2-2-2', f'pick {text}', want is True, 'Whitney’s theorem: two internally disjoint u–v paths form a cycle through u and v')
        else:
            reason('agt-u2-2-2', f'pick {text}', want is False, 'no vertex set other than u, v meets the edge uv')
    reason('agt-u2-2-3', 'order: Ford–Fulkerson steps', lists[('agt-u2-2-3', 1)]['steps'][0] == 'Start with the zero flow' and lists[('agt-u2-2-3', 1)]['steps'][-1].startswith('When no path remains'))
    for left, right in lists[('agt-u3-3-1', 1)]['pairs']:
        record('agt-u3-3-1', f'match {left}', chi(GRAPHS[left]) == int(right), 'backtracking')
    for text, binx in lists[('agt-u3-3-2', 1)]['items']:
        g = GRAPHS[text]
        cls = 0 if chi_edge(g) == max(d for _, d in g.degree) else 1
        record('agt-u3-3-2', f'sort {text}', cls == binx, f'χ′ = {chi_edge(g)}')
    polys = {r'$k(k-1)(k-2)$': lambda k: k * (k - 1) * (k - 2), r'$k(k-1)^3$': lambda k: k * (k - 1) ** 3, r'$(k-1)^4+(k-1)$': lambda k: (k - 1) ** 4 + (k - 1), r'$k(k-1)(k-2)^2$': lambda k: k * (k - 1) * (k - 2) ** 2}
    named = {'Triangle K₃': K(3), 'Any tree on 4 vertices': P(4), 'Cycle C₄': C(4), 'K₄ minus an edge': nx.Graph([(0, 1), (0, 2), (0, 3), (1, 2), (1, 3)])}
    for left, right in lists[('agt-u3-3-3', 1)]['pairs']:
        ok = all(count_colourings(named[right], k) == polys[left](k) for k in range(0, 6)) and count_colourings(KB(1, 3), 3) == 24
        record('agt-u3-3-3', f'match {right}', ok, 'colourings for k = 0..5 (degree ≤ 4 polynomials)')
    for text, want in lists[('agt-u4-4-1', 1)]['options']:
        record('agt-u4-4-1', f'pick {text}', (clique_number(GRAPHS[text]) < 4) == want, f'ω = {clique_number(GRAPHS[text])}')
    for left, right in lists[('agt-u4-4-2', 1)]['pairs']:
        if left == 'R(3, 3)':
            record('agt-u4-4-2', f'match {left}', right == '6' and every_k6_colouring_has_mono_triangle() and pentagon_good(), 'all colourings of K₆')
        else:
            reason('agt-u4-4-2', f'match {left}', {'R(3, 4)': '9', 'R(3, 5)': '14', 'R(4, 4)': '18'}[left] == right, 'stated from standard knowledge (Greenwood & Gleason, 1955)')
    for text, want in lists[('agt-u4-4-3', 1)]['options']:
        if text == 'Any tree':
            ok = all(count_c4(nx.random_labeled_tree(12, seed=s)) == 0 for s in range(20))
            record('agt-u4-4-3', 'pick Any tree', ok == want, '20 random trees; trees have no cycles at all')
        else:
            record('agt-u4-4-3', f'pick {text}', (count_c4(GRAPHS[text]) == 0) == want, f'{count_c4(GRAPHS[text])} four-cycles')
    lam = {r'$K_5$': K(5), r'Cycle $C_7$': C(7), r'Cube $Q_3$': Q3, r'$K_{3,12}$': KB(3, 12)}
    for left, right in lists[('agt-u5-5-1', 1)]['pairs']:
        record('agt-u5-5-1', f'match {left}', abs(adj_spec(lam[left])[-1] - int(right)) < 1e-9, 'NumPy')
    lg = {'Cube Q₃': Q3, 'K₅': K(5), 'Star K₁,₃': KB(1, 3), 'Two disjoint edges': nx.Graph([(0, 1), (2, 3)])}
    for left, right in lists[('agt-u5-5-2', 1)]['pairs']:
        spec = [float(x) for x in left.split(', ')]
        record('agt-u5-5-2', f'match {right}', np.allclose(lap_spec(lg[right]), spec), 'NumPy')
    pk = {
        'The cycle Cₙ has Cheeger constant tending to 0 as n grows': all(cheeger(C(n + 2)) < cheeger(C(n)) for n in range(4, 13, 2)),
        'The cube Q_d has Cheeger constant 1': all(abs(cheeger(Q(d)) - 1) < 1e-12 for d in [2, 3, 4]),
        'For d-regular graphs, μ₂/2 ≤ h': all(mu2(g) / 2 <= cheeger(g) + 1e-9 for g in [Q3, PET, C(8), K(6), HEA]),
        'The Petersen graph is a Ramanujan graph': max(abs(x) for x in adj_spec(PET)[:-1]) <= 2 * math.sqrt(2),
        'Larger square grids have the same Cheeger constant': abs(cheeger(nx.grid_2d_graph(3, 3)) - cheeger(nx.grid_2d_graph(4, 4))) < 1e-12,
    }
    for text, want in lists[('agt-u5-5-3', 1)]['options']:
        if text in pk:
            record('agt-u5-5-3', f'pick {text}', pk[text] == want, 'computed')
        else:
            reason('agt-u5-5-3', f'pick {text}', want is False, 'a star’s centre has unbounded degree')
    pp = sp.symbols('p')
    sym = {
        'Edges': (lambda g: g.number_of_edges(), 10 * pp),
        'Triangles': (lambda g: sum(nx.triangles(g).values()) // 3, 10 * pp**3),
        'Degree of a vertex': (lambda g: g.degree(0), 4 * pp),
        'Isolated vertices': (lambda g: sum(1 for v in g if g.degree(v) == 0), 5 * (1 - pp) ** 4),
    }
    pairs5 = list(itertools.combinations(range(5), 2))
    graphs5 = []
    for mask in range(1 << 10):
        g = nx.Graph()
        g.add_nodes_from(range(5))
        g.add_edges_from(q for i, q in enumerate(pairs5) if mask >> i & 1)
        graphs5.append(g)
    formula = {'C(n, 2) p': 10 * pp, 'C(n, 3) p³': 10 * pp**3, '(n − 1) p': 4 * pp, 'n (1 − p)^(n − 1)': 5 * (1 - pp) ** 4}
    for left, right in lists[('agt-u6-6-1', 1)]['pairs']:
        stat, _ = sym[left]
        e = sum(pp ** g.number_of_edges() * (1 - pp) ** (10 - g.number_of_edges()) * stat(g) for g in graphs5)
        record('agt-u6-6-1', f'match {left}', sp.expand(e - formula[right]) == 0, 'symbolic expectation over all graphs on 5 vertices')
    thr = {'Has an edge': (2, 1), 'Has a triangle': (3, 3), 'Has a K₄': (4, 6)}
    want = {'Has an edge': 'n^(−2)', 'Has a triangle': '1/n', 'Has a K₄': 'n^(−2/3)'}
    for left, right in lists[('agt-u6-6-2', 1)]['pairs']:
        if left in thr:
            v, e = thr[left]
            got = {2.0: 'n^(−2)', 1.0: '1/n', 2 / 3: 'n^(−2/3)'}[v / e]
            record('agt-u6-6-2', f'match {left}', got == right == want[left], f'v/e = {v}/{e}')
        else:
            reason('agt-u6-6-2', f'match {left}', right == 'ln n / n', 'Erdős–Rényi connectivity threshold, stated')
    reason('agt-u6-6-3', 'order: stages of G(n, c/n)', lists[('agt-u6-6-3', 1)]['steps'][0].startswith('All components') and lists[('agt-u6-6-3', 1)]['steps'][-1].startswith('The graph becomes connected'))


# ---------------------------------------------------------------- practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def rebuild_gnp(c, n=1500):
    rnd = park_miller(1000 + round(100 * c))
    p = c / n
    g = nx.Graph()
    g.add_nodes_from(range(n))
    for i in range(n):
        for j in range(i + 1, n):
            if next(rnd) < p:
                g.add_edge(i, j)
    return g


def rebuild_bip(d, n=200):
    rnd = park_miller(7000 + round(10 * d))
    g = nx.Graph()
    g.add_nodes_from([('L', i) for i in range(n)] + [('R', j) for j in range(n)])
    adj = []
    for i in range(n):
        row = []
        for j in range(n):
            if next(rnd) < d / n:
                g.add_edge(('L', i), ('R', j))
                row.append(j)
        adj.append(row)
    return g, adj


def practical_checks(pr):
    for row in pr['giant']:
        g = rebuild_gnp(row['c'])
        share = max(len(cc) for cc in nx.connected_components(g)) / len(g)
        ok = abs(share - row['share']) < 1e-12 and abs(row['zeta'] - zeta(row['c'])) < 1e-6
        near = share < 0.05 if row['c'] < 1 else abs(share - zeta(row['c'])) < 0.05
        record('giant-component', f'c = {row["c"]}: share {row["share"]:.4f} rebuilt with NetworkX, ζ by Brent', ok, f'ζ = {zeta(row["c"]):.4f}')
        record('giant-component', f'c = {row["c"]}: sample within 0.05 of ζ (or below 0.05 when c < 1)', near, f'{share - zeta(row["c"]):+.4f}')
        record('giant-component', f'c = {row["c"]}: share and ζ inside the chart range [0, 1]', 0 <= share <= 1)
    for row in pr['matching']:
        g, adj = rebuild_bip(row['d'])
        same = adj == row['adj']
        m = len(nx.bipartite.hopcroft_karp_matching(g, top_nodes=[('L', i) for i in range(200)])) // 2
        taken, gr = set(), 0
        for nb in adj:
            for j in nb:
                if j not in taken:
                    taken.add(j)
                    gr += 1
                    break
        ok = same and m == row['maximum'] and gr == row['greedy'] and 2 * gr >= m
        record('greedy-vs-maximum', f'd = {row["d"]}: greedy {row["greedy"]}, maximum {row["maximum"]} (Hopcroft–Karp)', ok, f'ratio {row["greedy"] / row["maximum"]:.3f}')
        record('greedy-vs-maximum', f'd = {row["d"]}: ratio inside the chart range [0.5, 1]', 0.5 <= row['greedy'] / row['maximum'] <= 1)
    for row in pr['cycles']:
        n = row['n']
        ok = abs(row['mu2'] - mu2(C(n))) < 1e-9 and abs(row['h'] - cheeger(C(n))) < 1e-12
        q = row['h'] / math.sqrt(4 * row['mu2'])
        record('cheeger-cycles', f'C{n}: μ₂ = {row["mu2"]:.5f} and h = {row["h"]:.4f} match NumPy and exhaustive search', ok)
        record('cheeger-cycles', f'C{n}: ratio {q:.4f} = 1/(n sin(π/n)) and inside the chart range [0.31, 0.34]', abs(q - 1 / (n * math.sin(math.pi / n))) < 1e-9 and 0.31 < q < 0.34)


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
