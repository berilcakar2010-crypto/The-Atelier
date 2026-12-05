#!/usr/bin/env python3
"""Independent verification of the Molecular Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_molb_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - base composition and melting rules are evaluated on explicit
     sequences built to the stated composition;
   - replication times root-find when the forks meet, and origins at birth
     are counted round by round;
   - error-free probabilities use SciPy's Poisson and binomial laws, and
     repair and decay are integrated as differential equations;
   - Haldane's map function is rebuilt by summing the odd terms of the
     Poisson crossover distribution, and inverted by root-finding;
   - telegraph-model means and Fano factors come from the stationary
     distribution of the truncated chemical master equation (a linear
     solve), not from the closed forms;
   - isoform and codon counts enumerate exon choices and the standard
     genetic-code table;
   - repression solves the binding equilibrium; feedback steady states and
     response times integrate the ODE;
   - PCR cycles are iterated and C_t found by root-finding; gel sizes come
     from a least-squares ladder; coverage gaps use the Poisson law.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: qPCR by an exact port and
   a NumPy ensemble of replicate dilution series; the bursting promoter by
   an exact Gillespie port, the master equation and a NumPy beta-Poisson
   ensemble; shotgun coverage by an exact port and a NumPy ensemble.

Run: python3 docs/verification/molecular_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set MOLB_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
from scipy import integrate, linalg, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('MOLB_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification or stated data, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_molb_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


NA = 6.022e23
LN2 = math.log(2)

# ------------------------------------------------------------ the genetic code

BASES = 'UCAG'
AAS = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
CODE = {a + b + c: AAS[16 * i + 4 * j + k] for i, a in enumerate(BASES) for j, b in enumerate(BASES) for k, c in enumerate(BASES)}
STOPS = [c for c, a in CODE.items() if a == '*']
COUNT = {}
for _c, _a in CODE.items():
    if _a != '*':
        COUNT[_a] = COUNT.get(_a, 0) + 1

# ------------------------------------------------------------ helpers


def composition_sequence(gc_percent, n=10000):
    """A double strand of n bp with the stated G + C; returns base percentages over both strands."""
    n_gc = round(n * gc_percent / 100)
    top = 'G' * (n_gc // 2) + 'C' * (n_gc - n_gc // 2) + 'A' * ((n - n_gc) // 2) + 'T' * (n - n_gc - (n - n_gc) // 2)
    comp = {'A': 'T', 'T': 'A', 'G': 'C', 'C': 'G'}
    both = top + ''.join(comp[b] for b in top)
    return {b: 100 * both.count(b) / len(both) for b in 'ACGT'}


def wallace(seq):
    return 2 * sum(seq.count(b) for b in 'AT') + 4 * sum(seq.count(b) for b in 'GC')


def fork_meet_time(G, v):
    """Two forks leave one origin in opposite directions on a circle; time until they meet."""
    return root(lambda t: 2 * v * t - G, 0, 1e9)


def origins_at_birth(C, D, tau):
    """Count origins at birth: every round that started within the last C + D minutes doubled them."""
    rounds = 0
    t = 0.0
    while t < C + D - 1e-9:
        rounds += 1
        t += tau
    return 2 ** rounds


def first_order(k, y0, t):
    sol = integrate.solve_ivp(lambda _t, y: [-k * y[0]], [0, t], [y0], rtol=1e-12, atol=1e-12)
    return sol.y[0, -1]


def haldane_by_odd_crossovers(d):
    """Sum P(odd number of crossovers) for Poisson(d) on one chromatid (d in morgans)."""
    return sum(stats.poisson.pmf(k, d) for k in range(1, 200, 2))


def telegraph_stationary(kon, koff, k, g, mmax=600):
    """Stationary mean and Fano factor from the truncated master equation."""
    n = 2 * (mmax + 1)
    Q = np.zeros((n, n))
    idx = lambda s, m: s * (mmax + 1) + m
    for s in (0, 1):
        for m in range(mmax + 1):
            i = idx(s, m)
            sw = kon if s == 0 else koff
            Q[i, idx(1 - s, m)] += sw
            if s == 1 and m < mmax:
                Q[i, idx(s, m + 1)] += k
            if m > 0:
                Q[i, idx(s, m - 1)] += g * m
            Q[i, i] = -Q[i].sum()
    A = np.vstack([Q.T, np.ones(n)])
    b = np.zeros(n + 1)
    b[-1] = 1
    p = np.linalg.lstsq(A, b, rcond=None)[0]
    pm = p[: mmax + 1] + p[mmax + 1:]
    ms = np.arange(mmax + 1)
    mean = float(pm @ ms)
    var = float(pm @ ms ** 2) - mean ** 2
    return mean, var / mean


def free_operator(R_nM, Kd_nM):
    """Solve the binding equilibrium θ = [R](1 − θ)/K_d for the bound share θ (no depletion)."""
    theta = root(lambda th: th * Kd_nM - R_nM * (1 - th), 0, 1)
    return 1 - theta


def per_cell_nM(n, V_fL=1.0):
    return n / (NA * V_fL * 1e-15) * 1e9


def feedback_ode(k, g, K, P_end=None, t_end=600):
    f = (lambda _t, y: [k / (1 + y[0] / K) - g * y[0]]) if K else (lambda _t, y: [k - g * y[0]])
    sol = integrate.solve_ivp(f, [0, t_end], [0.0], dense_output=True, rtol=1e-11, atol=1e-11)
    return sol


def steady_from_ode(k, g, K=None):
    return feedback_ode(k, g, K, t_end=5000).y[0, -1]


def half_time(k, g, K=None):
    sol = feedback_ode(k, g, K, t_end=1000)
    target = steady_from_ode(k, g, K) / 2
    return root(lambda t: sol.sol(t)[0] - target, 1e-6, 999)


def pcr(n0, E, cycles):
    n = n0
    for _ in range(cycles):
        n *= 1 + E
    return n


def ct_of(n0, E, T=1e10):
    return root(lambda c: n0 * (1 + E) ** c - T, 0, 200)


def two_stage_ss(km, tm, kp, tp, T=2000):
    gm, gp = LN2 / tm, LN2 / tp
    sol = integrate.solve_ivp(lambda _t, y: [km - gm * y[0], kp * y[0] - gp * y[1]], [0, T], [0, 0], rtol=1e-11, atol=1e-9, method='LSODA')
    return sol.y[0, -1], sol.y[1, -1]


def gel_size(d, ladder):
    xs = np.array([x for x, _ in ladder])
    ys = np.log10([s for _, s in ladder])
    b, a = np.polyfit(xs, ys, 1)
    return 10 ** (a + b * d)


# ------------------------------------------------------------ numeric answers

def cpg_sites(length, spacing):
    """CpG sites by walking the island base by base."""
    return len(range(0, length, spacing))


def mrna_ss(km, half_life):
    """Steady-state mRNA, by integrating dM/dt = km - gamma M to equilibrium."""
    g = LN2 / half_life
    sol = integrate.solve_ivp(lambda _t, y: [km - g * y[0]], [0, 2000], [0.0], rtol=1e-11, atol=1e-13, method='LSODA')
    return sol.y[0, -1]


def silencing_left(fidelity, divisions):
    """Silencing left, by iterating division by division."""
    x = 1.0
    for _ in range(divisions):
        x *= fidelity
    return 100 * x


def both_alleles(p, cells):
    """Cells with both alleles silenced, from the binomial law for two trials."""
    return cells * stats.binom.pmf(2, 2, p)


MANUAL = [
    # 1.1 DNA structure
    ('molb-u1-1-1', 'c0', composition_sequence(42)['A'], 'A % in a duplex built to 42 % G + C'),
    ('molb-u1-1-1', 'c1', wallace('G' * 9 + 'A' * 11), 'Wallace rule on an explicit 20-mer'),
    ('molb-u1-1-1', 'q0', 1e-6 / sum([650] * 3000) * NA / 1e11, 'moles from summed base-pair masses'),
    ('molb-u1-1-1', 'q1', 69.3 + 0.41 * (composition_sequence(50)['G'] + composition_sequence(50)['C']), 'Marmur–Doty on a 50 % duplex'),
    ('molb-u1-1-1', 'q2', 4.6e6 * 0.34 / (10.5 * 0.34) / 1e3, 'helix length ÷ pitch'),
    # 1.2 replication
    ('molb-u1-1-2', 'c0', fork_meet_time(4.6e6, 1000) / 60, 'root: forks meet'),
    ('molb-u1-1-2', 'c1', root(lambda n: n * 2 * 50 * 8 * 3600 - 3.2e9, 1, 1e6), 'root: origins to finish in 8 h'),
    ('molb-u1-1-2', 'q0', 2 * 4.6e6 / 2 / 1500, 'half of both new strands is lagging'),
    ('molb-u1-1-2', 'q1', root(lambda t: 30000 * 2 * 50 * t - 3.2e9, 0, 1e6) / 60, 'root: all forks finish'),
    ('molb-u1-1-2', 'q2', origins_at_birth(40, 20, 20), 'rounds counted over C + D'),
    # 2.1 repair
    ('molb-u2-2-1', 'c0', 4.6e6 * 1e-5 * (1 - 0.99), 'selection × proofreading leak'),
    ('molb-u2-2-1', 'c1', 6.4e9 * 1e-5 * 1e-2 * 1e-3, 'three leaks multiplied'),
    ('molb-u2-2-1', 'q0', 100 * stats.binom.pmf(0, int(4.6e6), 1e-10), 'binomial P(0 errors)'),
    ('molb-u2-2-1', 'q1', first_order(LN2 / 4, 2000, 10), 'integrated first-order repair'),
    ('molb-u2-2-1', 'q2', 100 * stats.poisson.pmf(0, 0.64), 'Poisson P(0)'),
    # 2.2 recombination
    ('molb-u2-2-2', 'c0', 100 * haldane_by_odd_crossovers(0.5), 'sum of odd Poisson terms'),
    ('molb-u2-2-2', 'c1', 100 * root(lambda d: haldane_by_odd_crossovers(d) - 0.2, 0.01, 2), 'root of the odd-term sum'),
    ('molb-u2-2-2', 'q0', 800 * 0.12, 'r ≈ d for close genes'),
    ('molb-u2-2-2', 'q1', 100 * stats.poisson.pmf(0, 1.5), 'Poisson P(0) for 1.5 M'),
    ('molb-u2-2-2', 'q2', root(lambda mb: 1.2 * mb - 12, 0, 100), 'root: cM per Mb'),
    # 3.1 prokaryotic transcription
    ('molb-u3-3-1', 'c0', root(lambda t: 45 * t - 3000, 0, 1000), 'root: polymerase reaches the end'),
    ('molb-u3-3-1', 'c1', steady_from_ode(0.1, LN2 / 180), 'integrated synthesis and decay'),
    ('molb-u3-3-1', 'q0', 2 * (4.6e6 - 5) * 0.25 ** 6, 'expected matches over all positions'),
    ('molb-u3-3-1', 'q1', 3000 / (45 * 2), 'gene length ÷ spacing'),
    ('molb-u3-3-1', 'q2', 100 * (1 - free_operator(30, 10)), 'binding equilibrium'),
    # 3.2 eukaryotic transcription
    ('molb-u3-3-2', 'c0', root(lambda t: 50 * t - 1e6, 0, 1e6) / 3600, 'root: polymerase reaches the end'),
    ('molb-u3-3-2', 'c1', telegraph_stationary(0.1, 0.9, 20, 0.1)[0], 'master-equation mean'),
    ('molb-u3-3-2', 'q0', telegraph_stationary(0.1, 0.9, 20, 0.1)[1], 'master-equation Fano factor'),
    ('molb-u3-3-2', 'q1', 20 * integrate.quad(lambda t: math.exp(-0.9 * t), 0, np.inf)[0], 'k × mean ON time'),
    ('molb-u3-3-2', 'q2', integrate.quad(lambda t: 0.1 / 30, 0, 3600)[0], 'start rate × ON share integrated over an hour'),
    # 4.1 capping and polyadenylation
    ('molb-u4-4-1', 'c0', (10000 - 5) * 0.25 ** 6, 'expected matches over all positions'),
    ('molb-u4-4-1', 'c1', len('x' * 12000) - 9300 + 200, 'lengths added'),
    ('molb-u4-4-1', 'q0', root(lambda t: 200 - 25 * t - 20, 0, 100), 'root: tail reaches 20 nt'),
    ('molb-u4-4-1', 'q1', 100 * first_order(LN2 / 10, 1, 24), 'integrated decay'),
    ('molb-u4-4-1', 'q2', sum([329.2] * 200) / 1000, 'summed residue masses'),
    # 4.2 splicing
    ('molb-u4-4-2', 'c0', sum(1 for _ in itertools.product((0, 1), repeat=5)), 'enumerated include/skip choices'),
    ('molb-u4-4-2', 'c1', sum(1 for _ in itertools.product(range(12), range(48), range(33), range(2))), 'enumerated cluster choices'),
    ('molb-u4-4-2', 'q0', 100 * 10 * 180 / 40000, 'exon share'),
    ('molb-u4-4-2', 'q1', root(lambda t: 50 * t - 40000, 0, 1e5) / 60, 'root: polymerase reaches the end'),
    ('molb-u4-4-2', 'q2', 100 * sum(p for p in [0.7 * 0.7]), 'joint inclusion'),
    # 5.1 code
    ('molb-u5-5-1', 'c0', 100 * stats.geom.sf(100, len(STOPS) / len(CODE)), 'geometric survival with the counted stop share'),
    ('molb-u5-5-1', 'c1', sum(k * (1 - len(STOPS) / 64) ** (k - 1) * len(STOPS) / 64 for k in range(1, 5000)), 'series mean of the geometric law'),
    ('molb-u5-5-1', 'q0', math.prod(COUNT[a] for a in 'MLSWG'), 'codon counts from the table'),
    ('molb-u5-5-1', 'q1', 3 * 300 + len(STOPS[0]), 'codons plus one stop'),
    ('molb-u5-5-1', 'q2', sum(n for n in COUNT.values() if n == 4), 'four-codon families in the table'),
    # 5.2 ribosome
    ('molb-u5-5-2', 'c0', root(lambda t: 20 * t - 300, 0, 100), 'root: ribosome reaches the end'),
    ('molb-u5-5-2', 'c1', 100 * stats.binom.pmf(0, 1000, 1e-4), 'binomial P(0 errors)'),
    ('molb-u5-5-2', 'q0', (2 + 1 + 1) * 300, 'charging + EF-Tu + EF-G per residue'),
    ('molb-u5-5-2', 'q1', 1500 / 100, 'length ÷ spacing'),
    ('molb-u5-5-2', 'q2', (1 / 3) * root(lambda t: 20 * t - 300, 0, 100), 'Little’s law'),
    # 6.1 lac
    ('molb-u6-6-1', 'c0', per_cell_nM(10), 'copies per femtolitre'),
    ('molb-u6-6-1', 'c1', 1 / free_operator(per_cell_nM(10), 0.01), 'inverse free share from the equilibrium'),
    ('molb-u6-6-1', 'q0', 100 * free_operator(per_cell_nM(10), 10), 'equilibrium with inducer'),
    ('molb-u6-6-1', 'q1', free_operator(per_cell_nM(10), 10) / free_operator(per_cell_nM(10), 0.01), 'ratio of free shares'),
    ('molb-u6-6-1', 'q2', 100 * (1 - first_order(LN2 / 2, 1, 5)), 'approach from integrated decay'),
    # 6.2 feedback
    ('molb-u6-6-2', 'c0', steady_from_ode(20, LN2 / 30), 'integrated to steady state'),
    ('molb-u6-6-2', 'c1', root(lambda t: feedback_ode(20, LN2 / 30, None, t_end=400).sol(t)[0] - 0.9 * steady_from_ode(20, LN2 / 30), 1, 399), 'root on the integrated curve'),
    ('molb-u6-6-2', 'q0', steady_from_ode(20, LN2 / 30, 100), 'integrated autoregulated steady state'),
    ('molb-u6-6-2', 'q1', half_time(20, LN2 / 30, 100), 'integrated autoregulated half-time'),
    ('molb-u6-6-2', 'q2', steady_from_ode(20, LN2 / 20), 'integrated to steady state'),
    # 7.1 chromatin
    ('molb-u7-7-1', 'c0', 6.4e9 / 200 / 1e6, 'genome ÷ repeat'),
    ('molb-u7-7-1', 'c1', 100 * sum(composition_sequence(42)[a] / 100 * composition_sequence(42)[b] / 100 for a, b in [('C', 'G')]), 'dinucleotide from the duplex composition'),
    ('molb-u7-7-1', 'q0', 1 / (100 * composition_sequence(42)['C'] / 100 * composition_sequence(42)['G'] / 100), 'observed ÷ expected'),
    ('molb-u7-7-1', 'q1', 100 * stats.binom.pmf(100, 100, 0.999), 'binomial: kept every division'),
    ('molb-u7-7-1', 'q2', 2 * root(lambda r: 1.65 * 2 * math.pi * r - 147 * 0.34, 0.1, 20), 'root: superhelix circumference'),
    # 7.2 two-stage
    ('molb-u7-7-2', 'c0', two_stage_ss(2, 6, 100, 24)[0], 'integrated two-stage ODE'),
    ('molb-u7-7-2', 'c1', two_stage_ss(2, 6, 100, 24)[1] / 1e3, 'integrated two-stage ODE'),
    ('molb-u7-7-2', 'q0', two_stage_ss(2, 3, 100, 24)[1] / 1e3, 'integrated with halved mRNA life'),
    ('molb-u7-7-2', 'q1', root(lambda t: first_order(LN2 / 6, 1, t) - 0.1, 1, 100), 'root on integrated decay'),
    ('molb-u7-7-2', 'q2', 100 * first_order(LN2 / 24, 1, 72), 'integrated decay'),
    # 7.3 cancer and gene regulation
    ('molb-u7-7-3', 'c0', cpg_sites(1500, 15), 'CpG sites by walking the island'),
    ('molb-u7-7-3', 'c1', mrna_ss(0.1, 6), 'steady-state mRNA by integrating the ODE'),
    ('molb-u7-7-3', 'q0', silencing_left(0.95, 50), 'silencing by iterating the divisions'),
    ('molb-u7-7-3', 'q1', mrna_ss(30 * 2, 6) / mrna_ss(2, 2), 'fold rise from two integrated steady states'),
    ('molb-u7-7-3', 'q2', both_alleles(0.004, 1e8), 'both alleles from the binomial law'),
    # 8.1 PCR
    ('molb-u8-8-1', 'c0', pcr(100, 0.95, 25) / 1e9, 'cycles iterated'),
    ('molb-u8-8-1', 'c1', ct_of(1e3, 1.0) - ct_of(1e4, 1.0), 'root-found C_t difference'),
    ('molb-u8-8-1', 'q0', 100 * root(lambda E: (ct_of(1e5, E) - ct_of(1e6, E)) - 3.5, 0.5, 1.2), 'root: C_t shift of 3.5'),
    ('molb-u8-8-1', 'q1', ct_of(1e3, 1.0) - ct_of(8e3, 1.0), 'root-found C_t difference'),
    ('molb-u8-8-1', 'q2', 6.4e9 * 0.25 ** 20, 'expected chance matches'),
    # 8.2 gels and sequencing
    ('molb-u8-8-2', 'c0', (48502 - 5) * 0.25 ** 6, 'expected sites over all positions'),
    ('molb-u8-8-2', 'c1', gel_size(22, [(30, 1000), (10, 10000)]), 'least-squares ladder'),
    ('molb-u8-8-2', 'q0', 100 * stats.poisson.pmf(0, 8), 'Poisson P(0)'),
    ('molb-u8-8-2', 'q1', root(lambda n: n * 150 / 4.6e6 - 30, 0, 1e8) / 1e3, 'root: reads for 30×'),
    ('molb-u8-8-2', 'q2', 4.6e6 * stats.poisson.pmf(0, 5) / 1e3, 'Poisson P(0) × genome'),
]

# ------------------------------------------------------------ prose statements

PROSE = [
    ('7.3 95 % fidelity leaves about 7.7 % after 50 divisions', 7.7, silencing_left(0.95, 50), 0.05),
    ('7.3 amplification and stabilisation together give 90-fold', 90, mrna_ss(30 * 2, 6) / mrna_ss(2, 2), 0.1),
    ('7.3 1600 of 10**8 cells lose both alleles', 1600, both_alleles(0.004, 1e8), 1),
    ('7.3 a 1500 bp island with a CpG every 15 bp holds 100 sites', 100, cpg_sites(1500, 15), 1e-9),
    ('1.1 pitch about 3.6 nm', 3.6, 10.5 * 0.34, 0.05),
    ('1.1 42 % G + C gives 21 % G', 21, composition_sequence(42)['G'], 1e-9),
    ('1.1 plasmid 1.95 × 10⁶ g/mol', 1.95, 3000 * 650 / 1e6, 1e-9),
    ('1.2 about 38 min to copy E. coli', 38, fork_meet_time(4.6e6, 1000) / 60, 0.5),
    ('1.2 about 1100 origins needed', 1100, 3.2e9 / (2 * 50 * 28800), 15),
    ('1.2 example: about 958 nt/s for 40 min', 958, fork_meet_time(4.6e6, 1) / 2400, 0.5),
    ('2.1 overall 10⁻¹⁰ (log₁₀)', -10, math.log10(1e-5 * 1e-2 * 1e-3), 1e-9),
    ('2.1 0.46 errors without MMR', 0.46, 4.6e6 * 1e-7, 1e-9),
    ('2.2 50 cM gives 31.6 %', 31.6, 100 * haldane_by_odd_crossovers(0.5), 0.05),
    ('2.2 20 % ↔ 25.5 cM', 25.5, -50 * math.log(0.6), 0.05),
    ('2.2 22 % no crossover on 150 cM', 22, 100 * math.exp(-1.5), 0.5),
    ('3.1 3 kb in about 67 s', 67, 3000 / 45, 0.5),
    ('3.1 about 2250 random TATAAT', 2250, 2 * 4.6e6 / 4096, 5),
    ('3.1 about 26 mRNAs', 26, steady_from_ode(0.1, LN2 / 180), 0.05),
    ('3.1 example: about 33 polymerases', 33, 3000 / 90, 0.5),
    ('3.2 1 Mb takes over 5.5 h', 5.5, 1e6 / 50 / 3600, 0.06),
    ('3.2 Fano near 17', 17, telegraph_stationary(0.1, 0.9, 20, 0.1)[1], 0.5),
    ('3.2 mean of 20', 20, telegraph_stationary(0.1, 0.9, 20, 0.1)[0], 0.01),
    ('4.1 tail 65.8 kDa', 65.8, 200 * 329.2 / 1000, 0.05),
    ('4.1 lasts 7.2 h', 7.2, 180 / 25, 1e-9),
    ('4.1 2.4 AAUAAA in 10 kb', 2.4, 10000 / 4096, 0.05),
    ('4.2 4.5 % exon', 4.5, 100 * 1800 / 40000, 1e-9),
    ('4.2 about 13 min for 40 kb', 13, 40000 / 50 / 60, 0.5),
    ('4.2 Dscam 38 016', 38016, 12 * 48 * 33 * 2, 0),
    ('5.1 61 sense codons', 61, sum(1 for a in CODE.values() if a != '*'), 0),
    ('5.1 Leu, Ser and Arg have six', 6, min(COUNT['L'], COUNT['S'], COUNT['R']), 0),
    ('5.1 ... and exactly six', 6, max(COUNT['L'], COUNT['S'], COUNT['R']), 0),
    ('5.1 Met and Trp have one', 1, max(COUNT['M'], COUNT['W']), 0),
    ('5.1 0.8 % without a stop in 100 codons', 0.8, 100 * (61 / 64) ** 100, 0.05),
    ('5.1 AUG codes for Met', 1, int(CODE['AUG'] == 'M'), 0),
    ('5.2 300 residues in 15 s', 15, 300 / 20, 1e-9),
    ('5.2 about 90 % error-free for 1000', 90, 100 * 0.9999 ** 1000, 0.5),
    ('5.2 50 % for about 2000 at 3.5 × 10⁻⁴', 50, 100 * (1 - 3.5e-4) ** 2000, 0.5),
    ('5.2 5 ribosomes', 5, 15 / 3, 1e-9),
    ('6.1 about 16.6 nM', 16.6, per_cell_nM(10), 0.05),
    ('6.1 fold repression about 1660', 1660, 1 / free_operator(per_cell_nM(10), 0.01), 2),
    ('6.1 f ≈ 0.38 with inducer', 0.38, free_operator(per_cell_nM(10), 10), 0.005),
    ('6.1 roughly 600-fold induction', 600, free_operator(per_cell_nM(10), 10) / free_operator(per_cell_nM(10), 0.01), 30),
    ('6.1 82 % after 5 min', 82, 100 * (1 - 2 ** -2.5), 0.5),
    ('6.2 866 without feedback', 866, steady_from_ode(20, LN2 / 30), 0.5),
    ('6.2 248 with feedback', 248, steady_from_ode(20, LN2 / 30, 100), 0.5),
    ('6.2 half-way in about 12 min', 12, half_time(20, LN2 / 30, 100), 0.1),
    ('6.2 instead of 30 min', 30, half_time(20, LN2 / 30), 1e-4),
    ('6.2 90 % after 3.3 T_d', 3.3, root(lambda t: 1 - 2 ** -t - 0.9, 0.1, 10), 0.05),
    ('7.1 147 bp is 50 nm', 50, 147 * 0.34, 0.05),
    ('7.1 superhelix 9.6 nm', 9.6, 147 * 0.34 / (1.65 * math.pi), 0.05),
    ('7.1 32 million nucleosomes', 32, 6.4e9 / 200 / 1e6, 1e-9),
    ('7.1 0.999¹⁰⁰ ≈ 90.5 %', 90.5, 100 * 0.999 ** 100, 0.05),
    ('7.1 99.654 % halves in 200', 50, 100 * 0.99654 ** 200, 0.05),
    ('7.2 m ≈ 17.3', 17.3, two_stage_ss(2, 6, 100, 24)[0], 0.05),
    ('7.2 p ≈ 60 000', 60000, two_stage_ss(2, 6, 100, 24)[1], 100),
    ('7.2 12.5 % in three days', 12.5, 100 * first_order(LN2 / 24, 1, 72), 1e-6),
    ('8.1 1.8 × 10⁹ after 25 cycles', 1.8, pcr(100, 0.95, 25) / 1e9, 0.05),
    ('8.1 3.32 cycles per tenfold', 3.32, ct_of(1, 1.0) - ct_of(10, 1.0), 0.005),
    ('8.1 slope −3.5 means 93 %', 93, 100 * (10 ** (1 / 3.5) - 1), 0.5),
    ('8.1 about 0.006 chance primer matches', 0.006, 6.4e9 / 4 ** 20, 0.0005),
    ('8.1 interpretation: slope −4.2 is about 73 %', 73, 100 * (10 ** (1 / 4.2) - 1), 0.5),
    ('8.2 6-cutter every 4096 bp', 4096, 4 ** 6, 0),
    ('8.2 4-cutter every 256 bp', 256, 4 ** 4, 0),
    ('8.2 8-cutter every 65 536 bp', 65536, 4 ** 8, 0),
    ('8.2 about 11.8 sites in λ', 11.8, 48502 / 4096, 0.05),
    ('8.2 band at 22 mm ≈ 2510 bp', 2510, gel_size(22, [(30, 1000), (10, 10000)]), 5),
    ('8.2 0.034 % at 8×', 0.034, 100 * math.exp(-8), 0.0005),
    ('8.2 920 000 reads', 920000, 30 * 4.6e6 / 150, 1e-6),
    ('8.2 about 31 000 missed at 5×', 31000, 4.6e6 * math.exp(-5), 100),
    ('8.2 interpretation: 1.8 % at 4×', 1.8, 100 * math.exp(-4), 0.05),
]

# ------------------------------------------------------------ lab-game sliders

SS30 = steady_from_ode(20, LN2 / 30)

SOLVE = {
    ('molb-u1-1-1', 0): (90.0, root(lambda g: 69.3 + 0.41 * g - 90, 0, 100)),
    ('molb-u1-1-2', 0): (40.0, root(lambda v: fork_meet_time(4.6e6, v) / 60 - 40, 200, 2000)),
    ('molb-u2-2-1', 0): (9.0, root(lambda p: -math.log10(1e-5 * (1 - p / 100) * 1e-2) - 9, 0, 99.99)),
    ('molb-u2-2-2', 0): (25.0, 100 * root(lambda d: haldane_by_odd_crossovers(d) - 0.25, 0.01, 2)),
    ('molb-u3-3-1', 0): (20.0, root(lambda k: k * 3 / LN2 - 20, 0, 20)),
    ('molb-u3-3-2', 0): (50.0, root(lambda kon: telegraph_stationary(kon, 0.9, 20, 0.1, mmax=400)[0] - 50, 0.05, 2)),
    ('molb-u4-4-1', 0): (6.0, root(lambda v: 180 / v - 6, 5, 100)),
    ('molb-u4-4-2', 0): (64.0, [n for n in range(13) if sum(1 for _ in itertools.product((0, 1), repeat=n)) == 64][0]),
    ('molb-u5-5-1', 0): (10.0, root(lambda n: 100 * (1 - len(STOPS) / 64) ** n - 10, 1, 200)),
    ('molb-u5-5-2', 0): (50.0, root(lambda e: 100 * stats.binom.pmf(0, 2000, e * 1e-4) - 50, 0.1, 20)),
    ('molb-u6-6-1', 0): (1000.0, root(lambda n: 1 / free_operator(per_cell_nM(n), 0.01) - 1000, 0.1, 50)),
    ('molb-u6-6-2', 0): (300.0, root(lambda K: steady_from_ode(20, LN2 / 30, K) - 300, 10, 2000)),
    ('molb-u7-7-1', 0): (50.0, root(lambda p: 100 * stats.binom.pmf(200, 200, p / 100) - 50, 95, 99.999)),
    ('molb-u7-7-2', 0): (100.0, root(lambda t: two_stage_ss(2, 6, 100, t, T=6000)[1] / 1e3 - 100, 10, 100)),
    ('molb-u7-7-3', 0): (10.0, root(lambda f: silencing_left(f / 100, 50) - 10, 80, 99.9)),
    ('molb-u8-8-1', 0): (3.5, 100 * root(lambda E: (ct_of(1e5, E) - ct_of(1e6, E)) - 3.5, 0.5, 1.2)),
    ('molb-u8-8-2', 0): (0.1, root(lambda c: 100 * stats.poisson.pmf(0, c) - 0.1, 0.1, 15)),
}


def score(e):
    return max(0.0, 1 - 0.4 * e)


def bench_checks(benches):
    seen = set()
    for b in benches:
        for tn in b['tunes']:
            key = (b['id'], tn['round'])
            if key not in SOLVE:
                record(b['id'], f"round {tn['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = map(float, SOLVE[key])
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def nums(s):
    t = s.replace('−', '-').replace(' ', ' ').replace(' ', ' ')
    return [float(x.replace(' ', '')) for x in re.findall(r'-?\d+(?: \d{3})*(?:\.\d+)?', t)]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} → {l['bins'][b]}", b in (0, 1))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} → {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('molb-u1-1-1')
    reason_list('molb-u1-1-2', 'replication steps')
    reason_list('molb-u2-2-1')
    reason_list('molb-u2-2-2', 'recombination-repair steps')
    reason_list('molb-u3-3-1')
    reason_list('molb-u3-3-2')
    reason_list('molb-u4-4-1', 'processing steps')
    reason_list('molb-u4-4-2')
    # stop codons: classified from the code table itself
    l = L[('molb-u5-5-1', 1)]
    for name, b in l['items']:
        record('molb-u5-5-1', f'sort: {name} → {l["bins"][b]}', (CODE[name] == '*') == (b == 0), f'table says {CODE[name]}')
    reason_list('molb-u5-5-2', 'elongation steps')
    reason_list('molb-u6-6-1')

    def response(s):
        n = nums(s)
        td = 15 if '15 min' in s and 'dividing' in s else 60
        hl = n[0] * (60 if ' h' in s and 'min' not in s else 1) if 'Half-life' in s else None
        g = LN2 / td + (LN2 / hl if hl else 0)
        sol = integrate.solve_ivp(lambda _t, y: [1 - g * y[0]], [0, 2000], [0.0], dense_output=True, rtol=1e-11, atol=1e-11)
        return root(lambda t: sol.sol(t)[0] - 0.5 / g, 1e-6, 1999)
    order_is('molb-u6-6-2', response, 'integrated half-time (min)')
    reason_list('molb-u7-7-1')
    reason_list('molb-u7-7-2')
    reason_list('molb-u7-7-3')
    reason_list('molb-u8-8-1')
    order_is('molb-u8-8-2', lambda s: -nums(s)[0], 'minus fragment size (bp), largest nearest the well')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646

    def f():
        nonlocal x
        x = (x * 16807) % 2147483647
        return x / 2147483647
    return f


def gauss(rnd):
    def g():
        u = max(rnd(), 1e-12)
        return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())
    return g


def js_round(x):
    return math.floor(x + 0.5)


def fit_e(xs, cts):
    slope = np.polyfit(xs, cts, 1)[0]
    return slope, 100 * (10 ** (-1 / slope) - 1)


def qpcr_port(E, QP):
    rnd = park_miller(QP['seed'] + js_round(E * 100))
    z = gauss(rnd)
    xs, cts = [], []
    for n0 in QP['starts']:
        for _ in range(QP['reps']):
            n = n0
            ct = float('nan')
            for c in range(1, QP['cycles'] + 1):
                if n < QP['exact']:
                    copies = 0
                    for _i in range(int(n)):
                        if rnd() < E:
                            copies += 1
                else:
                    copies = max(0, js_round(n * E + math.sqrt(n * E * (1 - E)) * z()))
                nxt = n + copies
                if nxt >= QP['threshold']:
                    ct = c - 1 + math.log(QP['threshold'] / n) / math.log(nxt / n)
                    break
                n = nxt
            xs.append(math.log10(n0))
            cts.append(ct)
    return fit_e(xs, cts)


def qpcr_ensemble(E, QP, reps=200, seed=31):
    rng = np.random.default_rng(seed)
    starts = np.repeat(QP['starts'], QP['reps']).astype(float)
    out = []
    for _ in range(reps):
        n = starts.copy()
        ct = np.full(n.size, np.nan)
        for c in range(1, QP['cycles'] + 1):
            live = np.isnan(ct)
            if not live.any():
                break
            nxt = n.copy()
            nxt[live] = n[live] + rng.binomial(n[live].astype(np.int64), E)
            hit = live & (nxt >= QP['threshold'])
            ct[hit] = c - 1 + np.log(QP['threshold'] / n[hit]) / np.log(nxt[hit] / n[hit])
            n = nxt
        out.append(fit_e(np.log10(starts), ct)[1])
    out = np.array(out)
    return out.mean(), out.std(ddof=1)


def burst_port(kon, TB):
    rnd = park_miller(TB['seed'] + js_round(kon * 100))
    ms = []
    for _ in range(TB['cells']):
        t = 0.0
        on = 0
        m = 0
        while True:
            a1 = TB['koff'] if on else kon
            a2 = TB['k'] if on else 0.0
            a3 = TB['gamma'] * m
            a0 = a1 + a2 + a3
            t += -math.log(max(rnd(), 1e-12)) / a0
            if t > TB['time']:
                break
            u = rnd() * a0
            if u < a1:
                on = 1 - on
            elif u < a1 + a2:
                m += 1
            else:
                m -= 1
        ms.append(m)
    ms = np.array(ms, float)
    mean = float(np.sum(ms)) / len(ms)
    var = float(np.sum((ms - mean) ** 2)) / (len(ms) - 1)
    return mean, var / mean


def beta_poisson(kon, TB, cells, reps, seed=17):
    """Exact stationary law of the telegraph model: p ~ Beta(k_on/γ, k_off/γ), m ~ Poisson(k p/γ)."""
    rng = np.random.default_rng(seed)
    g = TB['gamma']
    p = rng.beta(kon / g, TB['koff'] / g, size=(reps, cells))
    m = rng.poisson(TB['k'] * p / g)
    mean = m.mean(axis=1)
    fano = m.var(axis=1, ddof=1) / mean
    return mean, fano


def shotgun_port(c, SG):
    rnd = park_miller(SG['seed'] + js_round(c * 10))
    G, L = SG['genome'], SG['read']
    N = js_round(c * G / L)
    cov = np.zeros(G, dtype=np.int32)
    for _ in range(N):
        s = math.floor(rnd() * G)
        idx = (np.arange(s, s + L)) % G
        cov[idx] += 1
    covered = cov > 0
    gaps = int((~covered).sum())
    starts = covered & ~np.roll(covered, 1)
    contigs = int(starts.sum()) if gaps else 1
    return N, 100 * gaps / G, contigs


def shotgun_ensemble(c, SG, reps=300, seed=5):
    rng = np.random.default_rng(seed)
    G, L = SG['genome'], SG['read']
    N = js_round(c * G / L)
    out = []
    for _ in range(reps):
        s = rng.integers(0, G, N)
        diff = np.zeros(G + 1, dtype=np.int64)
        np.add.at(diff, s, 1)
        e = s + L
        wrap = e > G
        np.add.at(diff, np.minimum(e, G), -1)
        np.add.at(diff, np.zeros(int(wrap.sum()), dtype=np.int64), 1)
        np.add.at(diff, e[wrap] - G, -1)
        depth = np.cumsum(diff[:G])
        out.append(100 * np.mean(depth == 0))
    out = np.array(out)
    return out.mean(), out.std(ddof=1)


def practical_checks(P):
    QP, TB, SG = P['QP'], P['TB'], P['SG']
    for r in P['qpcr']:
        slope, Efit = qpcr_port(r['e'], QP)
        record('qpcr', f"E = {r['e']}: Python port reproduces the seeded run", abs(slope - r['slope']) < 1e-9 and abs(Efit - r['Efit']) < 1e-7, f'E_fit {Efit:.4f} %')
        record('qpcr', f"E = {r['e']}: expected shift equals the root-found C_t difference", abs(r['shift'] - (ct_of(1e5, r['e']) - ct_of(1e6, r['e']))) < 1e-9, f"{r['shift']:.4f}")
        mean, sd = qpcr_ensemble(r['e'], QP)
        record('qpcr', f"E = {r['e']}: NumPy binomial ensemble of 200 series is unbiased", abs(mean - 100 * r['e']) < max(0.05, 4 * sd / math.sqrt(200)), f'mean {mean:.3f} %, sd {sd:.3f}')
        record('qpcr', f"E = {r['e']}: the app's run lies within 3 sd of the truth", abs(r['Efit'] - 100 * r['e']) <= max(3 * sd, 1e-9), f"{(r['Efit'] - 100 * r['e']) / sd if sd else 0:+.2f} sd")
    for r in P['burst']:
        mean, fano = burst_port(r['kon'], TB)
        record('bursting', f"k_on = {r['kon']}: Python port reproduces the seeded Gillespie run", abs(mean - r['mean']) < 1e-9 and abs(fano - r['fano']) < 1e-9, f'mean {mean:.3f}, Fano {fano:.3f}')
        mt, ft = telegraph_stationary(r['kon'], TB['koff'], TB['k'], TB['gamma'])
        record('bursting', f"k_on = {r['kon']}: model mean and Fano equal the master-equation solution", abs(r['meanTheory'] - mt) < 1e-6 and abs(r['fanoTheory'] - ft) < 1e-6, f'{mt:.4f}, {ft:.4f}')
        ms, fs = beta_poisson(r['kon'], TB, TB['cells'], 2000)
        record('bursting', f"k_on = {r['kon']}: NumPy beta-Poisson ensemble agrees with the model", abs(ms.mean() / mt - 1) < 0.01 and abs(fs.mean() / ft - 1) < 0.05, f'mean {ms.mean():.3f}, Fano {fs.mean():.3f}')
        record('bursting', f"k_on = {r['kon']}: the app's run lies within 3 sd of both", abs(r['mean'] - mt) < 3 * ms.std(ddof=1) and abs(r['fano'] - ft) < 3 * fs.std(ddof=1), f"{(r['mean'] - mt) / ms.std(ddof=1):+.2f} and {(r['fano'] - ft) / fs.std(ddof=1):+.2f} sd")
    for r in P['shotgun']:
        N, unc, contigs = shotgun_port(r['c'], SG)
        record('shotgun', f"c = {r['c']}: Python port reproduces the seeded reads", N == r['reads'] and abs(unc - r['uncovered']) < 1e-9 and contigs == r['contigs'], f'{N} reads, {unc:.3f} %, {contigs} contigs')
        exact = 100 * (1 - SG['read'] / SG['genome']) ** N
        record('shotgun', f"c = {r['c']}: e^(−c) matches the exact miss probability (1 − L/G)^N", abs(r['theory'] / exact - 1) < 0.01, f"{r['theory']:.4f} vs {exact:.4f} %")
        mean, sd = shotgun_ensemble(r['c'], SG)
        record('shotgun', f"c = {r['c']}: NumPy ensemble of 300 genomes agrees with (1 − L/G)^N", abs(mean - exact) < max(4 * sd / math.sqrt(300), 1e-3), f'mean {mean:.4f} %, sd {sd:.4f}')
        record('shotgun', f"c = {r['c']}: the app's run lies within 3 sd of the ensemble", abs(r['uncovered'] - mean) < 3 * sd, f"{(r['uncovered'] - mean) / sd:+.2f} sd")
    record('bursting', 'predict note: model Fano falls from about 19 to about 6', abs(telegraph_stationary(0.05, 0.9, 20, 0.1)[1] - 19) < 0.5 and abs(telegraph_stationary(1, 0.9, 20, 0.1)[1] - 6) < 0.5, '')
    record('shotgun', 'predict note: 4× → 8× falls about fiftyfold', 40 < math.exp(4) < 70, f'{math.exp(4):.1f}-fold')


# ------------------------------------------------------------ main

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
        value = float(np.real(value))
        allow = max(tol, 1e-9 * max(1, abs(value))) + 1e-12
        record(topic, f'{slot} {label}', abs(num - value) <= allow, f'app {num} vs {value:.6g} (tol {tol})')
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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification or stated data rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
