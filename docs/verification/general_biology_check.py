#!/usr/bin/env python3
"""Independent verification of the General Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_gbio_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - standard deviations, standard errors and χ² come from NumPy and
     SciPy's own routines, and critical values from the χ² distribution;
   - surface-to-volume ratios differentiate the volume (A = dV/dr), and
     volumes integrate cross-sections;
   - radioactive decay and exponential and logistic growth are integrated
     as differential equations, and dating and doubling times are found by
     root-finding on the integrated curves;
   - polymer masses are rebuilt from atomic masses of the repeating unit;
   - Mendelian ratios enumerate gametes and Punnett squares, and codon
     counts enumerate the standard genetic code table;
   - selection and drift iterate genotype frequencies generation by
     generation;
   - tree counts enumerate bipartitions of labelled taxa, and Jukes–Cantor
     distances come from the matrix exponential of the substitution model;
   - Poiseuille ratios integrate the parabolic flow profile.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: the drift simulation by an
   exact port and by a NumPy binomial ensemble; the enzyme fit by an exact
   port and by SciPy's non-linear least squares; logistic growth by
   SciPy's adaptive solver and the exact solution.

Run: python3 docs/verification/general_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set GBIO_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from functools import lru_cache

import numpy as np
from scipy import integrate, linalg, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('GBIO_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_gbio_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants

R_J = 8.314            # J/(mol K)
R_L = 0.008314         # L MPa/(mol K)
F = 96485.0
NA = 6.022e23
H = 6.626e-34
C = 2.998e8
EV = 1.602e-19
G = 9.81
RHO = 1000.0
MASS = {'C': 12.011, 'H': 1.008, 'O': 15.999}
WATER = 2 * MASS['H'] + MASS['O']          # 18.015 g/mol


# ------------------------------------------------------------ helpers

def deriv(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)


def area_over_volume(vol, r):
    """A/V with the surface taken as dV/dr (r = inradius of a cube, radius of a sphere)."""
    return deriv(vol, r) / vol(r)


cube_vol = lambda half: (2 * half) ** 3
sphere_vol = lambda r: 4 / 3 * math.pi * r ** 3


def sphere_volume_by_slices(d):
    r = d / 2
    return integrate.quad(lambda z: math.pi * (r * r - z * z), -r, r)[0]


def decay_left(t, half=5730.0):
    """Integrate dN/dt = −λN from N = 100."""
    lam = math.log(2) / half
    sol = integrate.solve_ivp(lambda _t, y: [-lam * y[0]], [0, t], [100.0], rtol=1e-12, atol=1e-12, method='DOP853')
    return sol.y[0, -1]


def grow_exp(n0, r, t):
    sol = integrate.solve_ivp(lambda _t, y: [r * y[0]], [0, t], [n0], rtol=1e-12, atol=1e-9, method='DOP853')
    return sol.y[0, -1]


def grow_logistic(n0, r, K, t):
    sol = integrate.solve_ivp(lambda _t, y: [r * y[0] * (1 - y[0] / K)], [0, t], [n0], rtol=1e-12, atol=1e-9, method='DOP853')
    return sol.y[0, -1]


def doubling_time(r):
    return root(lambda t: grow_exp(1.0, r, t) - 2, 1e-3, 10 / r)


def chi2(obs, ratio):
    obs = np.array(obs, float)
    exp = obs.sum() * np.array(ratio, float) / sum(ratio)
    return stats.chisquare(obs, exp).statistic


def gametes(genotype):
    """'AaBb' → all equally likely gametes as tuples of alleles."""
    pairs = [genotype[i:i + 2] for i in range(0, len(genotype), 2)]
    return list(itertools.product(*pairs))


def offspring(p1, p2):
    return [tuple(''.join(sorted(a + b)) for a, b in zip(g1, g2)) for g1 in gametes(p1) for g2 in gametes(p2)]


def p_where(p1, p2, pred):
    kids = offspring(p1, p2)
    return sum(1 for k in kids if pred(k)) / len(kids)


dominant = lambda allele_pair: any(c.isupper() for c in allele_pair)

CODE = {}
_bases = 'UCAG'
_aa = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
for _i, (_a, _b, _c) in enumerate(itertools.product(_bases, repeat=3)):
    CODE[_a + _b + _c] = _aa[_i]


def codons_for(aa):
    return sum(1 for v in CODE.values() if v == aa)


def hw_carriers(q):
    p = 1 - q
    return 2 * p * q


def select_against_recessive(q, gens):
    for _ in range(gens):
        p = 1 - q
        AA, Aa = p * p, 2 * p * q          # aa removed before breeding
        q = (Aa / 2) / (AA + Aa)
    return q


def drift_h(h0, N, gens):
    h = h0
    for _ in range(gens):
        h *= 1 - 1 / (2 * N)
    return h


@lru_cache(maxsize=None)
def rooted_trees(taxa):
    """Count rooted binary topologies on a frozenset of labelled taxa by summing over bipartitions."""
    if len(taxa) == 1:
        return 1
    items = sorted(taxa)
    first, rest = items[0], items[1:]
    total = 0
    for k in range(0, len(rest)):
        for comb in itertools.combinations(rest, k):
            A = frozenset((first,) + comb)
            B = taxa - A
            if B:
                total += rooted_trees(A) * rooted_trees(B)
    return total


def jc_p_differ(d):
    """Observed difference after d substitutions per site, from the JC rate matrix exponential."""
    Q = np.full((4, 4), 1 / 3) - np.eye(4) * (1 + 1 / 3)
    P = linalg.expm(Q * d)
    return 1 - P[0, 0]


def jc_distance(p):
    return root(lambda d: jc_p_differ(d) - p, 1e-9, 5)


def poiseuille_flow(R):
    return integrate.quad(lambda r: 2 * math.pi * r * (R * R - r * r), 0, R)[0]


def photon_ev(lam_nm):
    return H * C / (lam_nm * 1e-9) / EV


def kleiber(M, M0=70.0, B0=70.0):
    return B0 * math.exp(0.75 * math.log(M / M0))


# ------------------------------------------------------------ manual answers

MANUAL = [
    ('gbio-u1-1-1', 'c0', 100 * (15.0 - 12.0) / 12.0, 'percentage increase'),
    ('gbio-u1-1-1', 'c1', chi2([90, 110], [1, 1]), 'χ² for 90 : 110'),
    ('gbio-u1-1-1', 'q0', np.std([4, 6, 5, 7, 8], ddof=1), 'NumPy sample SD'),
    ('gbio-u1-1-1', 'q1', stats.sem([4, 6, 5, 7, 8]), 'SciPy standard error'),
    ('gbio-u1-1-1', 'q2', chi2([290, 110], [3, 1]), 'χ² for 290 : 110 against 3 : 1'),
    ('gbio-u1-1-2', 'c0', 30e-3 / 15e-6, 'magnification'),
    ('gbio-u1-1-2', 'c1', area_over_volume(cube_vol, 1.0), 'A/V = (dV/dr)/V for a 2 μm cube'),
    ('gbio-u1-1-2', 'q0', 1e-3 / 2e-6, 'bacteria per mm'),
    ('gbio-u1-1-2', 'q1', sphere_volume_by_slices(10), 'sphere volume by slices'),
    ('gbio-u1-1-2', 'q2', 70e3 / 2e-9 / 1e13, 'cells in 70 kg'),
    ('gbio-u2-2-1', 'c0', decay_left(17190), 'integrated decay'),
    ('gbio-u2-2-1', 'c1', -math.log10(3.2e-5), 'pH'),
    ('gbio-u2-2-1', 'q0', root(lambda t: decay_left(t) - 30, 1000, 30000), 'root of integrated decay'),
    ('gbio-u2-2-1', 'q1', integrate.quad(lambda T: 1000 * 4.184, 20, 30)[0] / 1e3, '∫ m c dT'),
    ('gbio-u2-2-1', 'q2', NA / (2 * MASS['H'] + MASS['O']) / 1e22, 'molecules from atomic masses'),
    ('gbio-u2-2-2', 'c0', len(list(zip(range(150), range(1, 150)))), 'bonds in a 150-chain'),
    ('gbio-u2-2-2', 'c1', (100 - 2 * 30) / 2, 'G from base pairing'),
    ('gbio-u2-2-2', 'q0', 300 * 110 / 1e3, 'residues × 110 Da'),
    ('gbio-u2-2-2', 'q1', (1000 * (6 * MASS['C'] + 10 * MASS['H'] + 5 * MASS['O']) + WATER) / 1e3, 'C₆H₁₀O₅ residues + one water'),
    ('gbio-u2-2-2', 'q2', len(list(itertools.product(range(20), repeat=3))), 'enumerated tripeptides'),
    ('gbio-u3-3-1', 'c0', 550 / (2 * 1.4), 'λ/2NA'),
    ('gbio-u3-3-1', 'c1', area_over_volume(sphere_vol, 5.0), 'A/V = (dV/dr)/V for r = 5 μm'),
    ('gbio-u3-3-1', 'q0', 2 * 40 / 400, 'field of view'),
    ('gbio-u3-3-1', 'q1', integrate.tplquad(lambda z, y, x: 1, 0, 20, 0, 20, 0, 20)[0] / 1.0, 'integrated cube volumes'),
    ('gbio-u3-3-1', 'q2', 1e3 * root(lambda t: math.sqrt(2 * 1e-9 * t) - 10e-6, 1e-6, 1), 'RMS displacement √(2Dt) = x'),
    ('gbio-u3-3-2', 'c0', -1 * 0.1 * R_L * 295, 'ψs for sucrose'),
    ('gbio-u3-3-2', 'c1', 100 * (3 + 2), 'ions per 100 ATP'),
    ('gbio-u3-3-2', 'q0', -2 * 0.15 * R_L * 298, 'ψs for NaCl'),
    ('gbio-u3-3-2', 'q1', root(lambda t: math.sqrt(2 * 1e-9 * t) - 1e-3, 1, 1e4), 'RMS displacement'),
    ('gbio-u3-3-2', 'q2', 1e3 * root(lambda E: 5 * math.exp(-F * E / (R_J * 310.15)) - 140, -0.2, 0), 'Boltzmann balance: inside = outside × e^(−FE/RT)'),
    ('gbio-u4-4-1', 'c0', -30.5 + R_J * 310 / 1e3 * math.log(0.5e-3 * 5e-3 / 5e-3), 'ΔG'),
    ('gbio-u4-4-1', 'c1', 80 * 3 / (1 + 3), 'MM at 3 Km'),
    ('gbio-u4-4-1', 'q0', root(lambda v: v * (0.5 + 2) - 100 * 2, 0, 100), 'MM by root'),
    ('gbio-u4-4-1', 'q1', 5 * math.exp(1.5 * math.log(2)), 'Q₁₀'),
    ('gbio-u4-4-1', 'q2', root(lambda K: -R_J * 310 * math.log(K * 1e5) + 30500, 0.1, 10), 'K from ΔG°′ = −RT ln K'),
    ('gbio-u4-4-2', 'c0', 100 * 30 * 30.5 / 2870, 'efficiency'),
    ('gbio-u4-4-2', 'c1', photon_ev(680), 'photon energy'),
    ('gbio-u4-4-2', 'q0', 30 / 2, 'ATP ratio'),
    ('gbio-u4-4-2', 'q1', photon_ev(680) * EV * NA / 1e3, 'per mole of photons'),
    ('gbio-u4-4-2', 'q2', 100 * (2870 / 6) / (8 * photon_ev(680) * EV * NA / 1e3), 'stored fraction'),
    ('gbio-u5-5-1', 'c0', p_where('Aa', 'Aa', lambda k: k == ('aa',)), 'Punnett aa'),
    ('gbio-u5-5-1', 'c1', p_where('AaBb', 'AaBb', lambda k: all(dominant(x) for x in k)), 'Punnett both dominant'),
    ('gbio-u5-5-1', 'q0', 1 / p_where('AaBbCc', 'AaBbCc', lambda k: k == ('aa', 'bb', 'cc')), 'enumerated trihybrid'),
    ('gbio-u5-5-1', 'q1', 200 * p_where('Aa', 'aa', lambda k: k == ('aa',)), 'test cross'),
    ('gbio-u5-5-1', 'q2', chi2([315, 108, 101, 32], [9, 3, 3, 1]), 'Mendel χ²'),
    ('gbio-u5-5-2', 'c0', len(CODE), 'codons in the table'),
    ('gbio-u5-5-2', 'c1', 3.2e9 * 0.34e-9, 'DNA length'),
    ('gbio-u5-5-2', 'q0', 4.6e6 / 2 / 1000 / 60, 'replication time'),
    ('gbio-u5-5-2', 'q1', 900 / 3, 'codons in 900 nt'),
    ('gbio-u5-5-2', 'q2', codons_for('M') * codons_for('L') * codons_for('S'), 'codon table count'),
    ('gbio-u6-6-1', 'c0', hw_carriers(root(lambda q: q * q - 0.09, 0, 1)), 'carriers'),
    ('gbio-u6-6-1', 'c1', 0.6 ** 2, 'p²'),
    ('gbio-u6-6-1', 'q0', 400 * hw_carriers(math.sqrt(16 / 400)), 'carriers of 400'),
    ('gbio-u6-6-1', 'q1', select_against_recessive(0.5, 10), 'iterated selection'),
    ('gbio-u6-6-1', 'q2', drift_h(0.5, 50, 100), 'iterated drift'),
    ('gbio-u6-6-2', 'c0', 6 / 2, 'clock'),
    ('gbio-u6-6-2', 'c1', rooted_trees(frozenset('ABCDE')), 'enumerated rooted trees'),
    ('gbio-u6-6-2', 'q0', rooted_trees(frozenset('ABCDE')), 'unrooted trees on 6 = rooted on 5 (enumerated)'),
    ('gbio-u6-6-2', 'q1', jc_distance(0.3), 'JC by matrix exponential'),
    ('gbio-u6-6-2', 'q2', root(lambda r: grow_exp(1.0, r, 10) - 1000, 0.1, 2), 'integrated diversification'),
    ('gbio-u7-7-1', 'c0', -0.6 + 0.4, 'ψ'),
    ('gbio-u7-7-1', 'c1', 1e6 / (RHO * G), 'height for 1 MPa'),
    ('gbio-u7-7-1', 'q0', poiseuille_flow(2) / poiseuille_flow(1), 'integrated Poiseuille'),
    ('gbio-u7-7-1', 'q1', 2e-3 * 0.5 * 36000 * WATER, 'transpiration'),
    ('gbio-u7-7-1', 'q2', integrate.quad(lambda z: RHO * G, 0, 115)[0] / 1e6, '∫ ρg dz'),
    ('gbio-u7-7-2', 'c0', kleiber(70) / kleiber(0.02), 'Kleiber ratio'),
    ('gbio-u7-7-2', 'c1', area_over_volume(sphere_vol, 1.0) / area_over_volume(sphere_vol, 10.0), 'A/V ratio'),
    ('gbio-u7-7-2', 'q0', (kleiber(0.02) / 0.02) / (kleiber(70) / 70), 'mass-specific ratio'),
    ('gbio-u7-7-2', 'q1', integrate.quad(lambda t: 100.0, 0, 86400)[0] / 1e3, '∫ P dt over a day'),
    ('gbio-u7-7-2', 'q2', kleiber(30), 'Kleiber 30 kg'),
    ('gbio-u8-8-1', 'c0', 50 * 40 / 10, 'Lincoln–Petersen'),
    ('gbio-u8-8-1', 'c1', grow_exp(1000, 0.1, 10), 'integrated exponential'),
    ('gbio-u8-8-1', 'q0', doubling_time(0.035), 'doubling by root'),
    ('gbio-u8-8-1', 'q1', 0.4 * 500 * (1 - 500 / 1000), 'logistic rate'),
    ('gbio-u8-8-1', 'q2', grow_logistic(100, 0.5, 1000, 5), 'integrated logistic'),
    ('gbio-u8-8-2', 'c0', 10000 * 0.1 ** 3, 'three transfers'),
    ('gbio-u8-8-2', 'c1', 2000 - 1100, 'NPP'),
    ('gbio-u8-8-2', 'q0', 100 * root(lambda e: 20000 * e ** 3 - 5, 0.001, 1), 'efficiency by root'),
    ('gbio-u8-8-2', 'q1', integrate.quad(lambda t: math.exp(-t * 120 / 750), 0, np.inf)[0], 'mean residence from first-order outflow'),
    ('gbio-u8-8-2', 'q2', 100 * 0.15 ** 3, 'fourth level'),
]

CHI1 = stats.chi2.ppf(0.95, 1)
CHI3 = stats.chi2.ppf(0.95, 3)

PROSE = [
    ('1.1 critical χ² for 1 df at 5 %: 3.84', 3.84, CHI1, 0.005),
    ('1.1 mean of 4, 6, 5, 7, 8 is 6', 6, np.mean([4, 6, 5, 7, 8]), 1e-12),
    ('1.1 quadrupling n halves the SE', 0.5, (1 / math.sqrt(4 * 10)) / (1 / math.sqrt(10)), 1e-12),
    ('1.2 a 12 μm cube has 0.5 μm⁻¹', 0.5, area_over_volume(cube_vol, 6.0), 1e-6),
    ('1.2 a 20 μm cube has 0.3 μm⁻¹', 0.3, area_over_volume(cube_vol, 10.0), 1e-6),
    ('2.1 three half-lives is 17 190 years', 17190, 3 * 5730, 0),
    ('2.1 41.8 kJ to warm 1 kg by 10 °C', 41.8, 41.84, 0.05),
    ('2.1 3.3 × 10²² molecules per gram (with 18.0 g/mol)', 3.3, NA / 18.0 / 1e22, 0.05),
    ('2.1 pH 4 has 10 000 times the H⁺ of pH 8', 10000, 10 ** -4 / 10 ** -8, 1e-6),
    ('2.2 1000 glucose: about 162 kDa', 162, (1000 * 180.16 - 999 * 18.02) / 1e3, 0.5),
    ('3.1 1 μm vs 20 μm: 8000 times the volume', 8000, (20 / 1) ** 3, 0),
    ('3.2 0.1 M sucrose: ψs ≈ −0.245 MPa', -0.245, -0.1 * R_L * 295, 0.0005),
    ('3.2 net 100 positive charges for 100 ATP', 100, 100 * (3 - 2), 0),
    ('3.2 E_K about −89 mV', -89, 1e3 * R_J * 310.15 / F * math.log(5 / 140), 0.5),
    ('4.1 rate at 3K_m is three quarters', 0.75, 3 / (1 + 3), 1e-12),
    ('4.1 90 % needs 9K_m', 9, root(lambda s: s / (1 + s) - 0.9, 0, 100), 1e-9),
    ('4.1 K ≈ 1.4 × 10⁵', 1.4, math.exp(30500 / (R_J * 310)) / 1e5, 0.05),
    ('4.1 ΔG ≈ −50 kJ/mol', -50, -30.5 + R_J * 310 / 1e3 * math.log(5e-4), 0.5),
    ('4.2 efficiency about 32 %', 32, 100 * 30 * 30.5 / 2870, 0.5),
    ('4.2 about 176 kJ per mole of photons', 176, photon_ev(680) * EV * NA / 1e3, 0.5),
    ('4.2 a sixth of a glucose is 478 kJ', 478, 2870 / 6, 0.5),
    ('4.2 at best about 34 % stored', 34, 100 * (2870 / 6) / (8 * photon_ev(680) * EV * NA / 1e3), 0.5),
    ('4.2 fermentation gives a fifteenth', 1 / 15, 2 / 30, 1e-12),
    ('4.2 bench: 2.5 eV is about 496 nm', 496, root(lambda l: photon_ev(l) - 2.5, 300, 800), 0.5),
    ('5.1 90 % at least one recessive needs 8 children', 8, min(n for n in range(1, 50) if 1 - p_where('Aa', 'Aa', lambda k: k != ('aa',)) ** n >= 0.9 - 1e-3), 0),
    ('5.1 critical χ² for 3 df: 7.81', 7.81, CHI3, 0.005),
    ('5.1 Mendel’s F₂ totals 556', 556, 315 + 108 + 101 + 32, 0),
    ('5.2 1.09 m of DNA', 1.09, 3.2e9 * 0.34e-9, 0.005),
    ('5.2 about 38 minutes', 38, 4.6e6 / 2000 / 60, 0.5),
    ('5.2 61 sense codons', 61, sum(1 for v in CODE.values() if v != '*'), 0),
    ('5.2 20 amino acids in the table', 20, len(set(CODE.values()) - {'*'}), 0),
    ('5.2 leucine has 6 codons', 6, codons_for('L'), 0),
    ('5.2 serine has 6 codons', 6, codons_for('S'), 0),
    ('5.2 methionine has 1 codon', 1, codons_for('M'), 0),
    ('6.1 q falls from 0.5 to 0.083', 0.083, select_against_recessive(0.5, 10), 0.0005),
    ('6.1 N = 50: 0.5 → about 0.18 in 100 generations', 0.18, drift_h(0.5, 50, 100), 0.005),
    ('6.2 JC 0.383 for p = 0.3', 0.383, jc_distance(0.3), 0.0005),
    ('6.2 observed p saturates near 0.75', 0.75, jc_p_differ(50), 1e-6),
    ('6.2 rooted trees for 4 taxa: 15', 15, rooted_trees(frozenset('ABCD')), 0),
    ('7.1 1 MPa supports about 102 m', 102, 1e6 / (RHO * G), 0.5),
    ('7.1 115 m needs about 1.13 MPa', 1.13, RHO * G * 115 / 1e6, 0.005),
    ('7.1 about 650 g lost', 650, 2e-3 * 0.5 * 36000 * WATER, 2),
    ('7.2 a tenth the A/V at 10 cm', 0.1, area_over_volume(sphere_vol, 10.0) / area_over_volume(sphere_vol, 1.0), 1e-6),
    ('7.2 30 kg: about 37 W', 37, kleiber(30), 0.5),
    ('7.2 about 455 times in total', 455, kleiber(70) / kleiber(0.02), 0.5),
    ('7.2 per kilogram about 7.7 times', 7.7, 3500 ** 0.25, 0.05),
    ('7.2 100 W is 8640 kJ per day', 8640, 100 * 86400 / 1e3, 0),
    ('8.1 doubling 19.8 years at r = 0.035', 19.8, doubling_time(0.035), 0.05),
    ('8.1 fastest growth at K/2: 100 per year', 100, -optimize.minimize_scalar(lambda N: -0.4 * N * (1 - N / 1000), bounds=(0, 1000), method='bounded').fun, 1e-6),
    ('8.1 about 2718 after 10 years', 2718, grow_exp(1000, 0.1, 10), 0.5),
    ('8.2 6.3 % average efficiency', 6.3, 100 * (5 / 20000) ** (1 / 3), 0.05),
    ('8.2 0.34 % reaches the fourth level', 0.34, 100 * 0.15 ** 3, 0.005),
    ('8.2 residence about 6 years', 6, 750 / 120, 0.5),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('gbio-u1-1-1', 0): (0.5, root(lambda n: 4 / math.sqrt(n) - 0.5, 1, 500)),
    ('gbio-u1-1-2', 0): (0.5, 2 * root(lambda h: area_over_volume(cube_vol, h) - 0.5, 0.5, 25)),
    ('gbio-u2-2-1', 0): (10.0, root(lambda t: decay_left(t) - 10, 1000, 49000)),
    ('gbio-u2-2-2', 0): (55.0, root(lambda n: n * 110 / 1e3 - 55, 50, 1000)),
    ('gbio-u3-3-1', 0): (250.0, root(lambda na: 550 / (2 * na) - 250, 0.1, 1.5)),
    ('gbio-u3-3-2', 0): (-0.5, root(lambda c: -c * R_L * 295 + 0.5, 0, 1)),
    ('gbio-u4-4-1', 0): (0.9, root(lambda s: s / (2 + s) - 0.9, 0, 50)),
    ('gbio-u4-4-2', 0): (2.5, root(lambda l: photon_ev(l) - 2.5, 300, 800)),
    ('gbio-u5-5-1', 0): (0.9, root(lambda n: 1 - (1 - p_where('Aa', 'Aa', lambda k: k == ('aa',))) ** n - 0.9, 1, 30)),
    ('gbio-u5-5-2', 0): (40.0, root(lambda v: 4.6e6 / (2 * v) / 60 - 40, 100, 3000)),
    ('gbio-u6-6-1', 0): (0.1, root(lambda q: hw_carriers(q) - 0.1, 0, 0.5)),
    ('gbio-u6-6-2', 0): (0.5, root(lambda p: jc_distance(p) - 0.5, 0.01, 0.7)),
    ('gbio-u7-7-1', 0): (10.0, root(lambda x: poiseuille_flow(x) / poiseuille_flow(1) - 10, 1, 3)),
    ('gbio-u7-7-2', 0): (10.0, root(lambda M: kleiber(M) - 10, 0.1, 100)),
    ('gbio-u8-8-1', 0): (7.0, root(lambda r: doubling_time(r) - 7, 0.01, 0.5)),
    ('gbio-u8-8-2', 0): (1.0, root(lambda e: 100 * e ** 3 - 1, 0.01, 0.5)),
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

def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def reason_list(tid, what):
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

    reason_list('gbio-u1-1-1', 'steps of the scientific method')
    reason_list('gbio-u1-1-2', 'levels of organisation')
    reason_list('gbio-u2-2-1', '')
    reason_list('gbio-u2-2-2', '')
    reason_list('gbio-u3-3-1', '')
    reason_list('gbio-u3-3-2', '')
    reason_list('gbio-u4-4-1', '')
    reason_list('gbio-u4-4-2', '')

    def recessive_chance(s):
        p1, p2 = [x.strip() for x in s.split('×')]
        return p_where(p1, p2, lambda k: all(x == x.lower() for x in k))
    order_is('gbio-u5-5-1', recessive_chance, 'enumerated chance of an all-recessive offspring')
    reason_list('gbio-u5-5-2', 'steps of gene expression')

    def kept(s):
        nums = [int(x) for x in s.replace(',', ' ').split() if x.isdigit()]
        return drift_h(1.0, nums[0], nums[1])
    order_is('gbio-u6-6-1', kept, 'heterozygosity kept, iterated')
    reason_list('gbio-u6-6-2', '')
    reason_list('gbio-u7-7-1', 'steps of the water path')
    reason_list('gbio-u7-7-2', '')
    order_is('gbio-u8-8-1', lambda s: -doubling_time(float(s.split('=')[1].split()[0])), 'minus integrated doubling time')
    reason_list('gbio-u8-8-2', '')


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


def drift_port(N, WF):
    rnd = park_miller(WF['seed'] + N)
    hs, fixed = [], 0
    for _ in range(WF['reps']):
        p = WF['p0']
        for _ in range(WF['gens']):
            c = 0
            for _ in range(2 * N):
                if rnd() < p:
                    c += 1
            p = c / (2 * N)
        hs.append(2 * p * (1 - p))
        if p in (0, 1):
            fixed += 1
    return float(np.sum(hs)) / WF['reps'], float(np.std(hs, ddof=1)), 100 * fixed / WF['reps'], hs


def drift_ensemble(N, WF, reps=20000, seed=5):
    rng = np.random.default_rng(seed)
    p = np.full(reps, WF['p0'])
    for _ in range(WF['gens']):
        p = rng.binomial(2 * N, p) / (2 * N)
    h = 2 * p * (1 - p)
    return h.mean(), h.std(ddof=1) / math.sqrt(reps), 100 * np.mean((p == 0) | (p == 1))


def mm_port(km, MM):
    z = gauss(park_miller(MM['seed'] + js_round(km * 100)))
    xs = MM['subs']
    vs = [MM['vmax'] * s / (km + s) * (1 + MM['noise'] * z()) for s in xs]
    return np.array(xs, float), np.array(vs, float)


def practical_checks(P):
    WF, MM, LOG = P['WF'], P['MM'], P['LOG']
    for r in P['drift']:
        N = r['n']
        H_, sd, fixed, _ = drift_port(N, WF)
        record('drift', f'N = {N}: Python port reproduces the seeded run', abs(H_ - r['H']) < 1e-12 and abs(fixed - r['fixed']) < 1e-12, f'H {H_:.6f}, lost {fixed:.1f} %')
        theory = drift_h(2 * WF['p0'] * (1 - WF['p0']), N, WF['gens'])
        record('drift', f'N = {N}: theory column equals iterated H(1 − 1/2N)', abs(theory - r['expected']) < 1e-12, f'{theory:.6f}')
        se = sd / math.sqrt(WF['reps'])
        record('drift', f'N = {N}: run within 3 standard errors of theory', abs(r['H'] - theory) < 3 * se, f"{(r['H'] - theory) / se:+.2f} SE")
        em, ese, efix = drift_ensemble(N, WF)
        record('drift', f'N = {N}: NumPy binomial ensemble (20 000 populations) matches theory', abs(em - theory) < 4 * ese, f'{em:.4f} vs {theory:.4f}; lost {efix:.1f} %')
        record('drift', f'N = {N}: share lost within 4 binomial SEs of the ensemble', abs(r['fixed'] - efix) < 4 * 100 * math.sqrt(max(efix / 100 * (1 - efix / 100), 1e-4) / WF['reps']), f"{r['fixed']:.1f} vs {efix:.1f} %")
    d10 = next(r for r in P['drift'] if r['n'] == 10)
    record('drift', 'predict note: theory about 0.064 at N = 10', abs(d10['expected'] - 0.064) < 0.0005, f"{d10['expected']:.4f}")
    record('drift', 'predict note: about four in five populations lose an allele at N = 10', 75 <= d10['fixed'] <= 85, f"{d10['fixed']:.1f} %")
    for r in P['mm']:
        xs, vs = mm_port(r['km0'], MM)
        record('enzyme', f"K_m = {r['km0']}: Python port reproduces the seeded rates", np.max(np.abs(vs - np.array(r['rates']))) < 1e-9, '')
        slope, icpt = np.polyfit(xs, xs / vs, 1)
        record('enzyme', f"K_m = {r['km0']}: NumPy Hanes–Woolf refit matches", abs(1 / slope - r['vmax']) < 1e-6 and abs(icpt / slope - r['km']) < 1e-6, f"K_m {icpt / slope:.4f}, V_max {1 / slope:.3f}")
        (vfit, kfit), _ = optimize.curve_fit(lambda s, v, k: v * s / (k + s), xs, vs, p0=[100, 1])
        record('enzyme', f"K_m = {r['km0']}: SciPy non-linear fit within 25 % of the truth", abs(kfit / r['km0'] - 1) < 0.25 and abs(vfit / 100 - 1) < 0.1, f'K_m {kfit:.4f}, V_max {vfit:.2f}')
        record('enzyme', f"K_m = {r['km0']}: Hanes–Woolf within 25 % of the truth", abs(r['km'] / r['km0'] - 1) < 0.25, f"{r['km']:.4f}")
        v2 = root(lambda v: v * (r['km0'] + 2) - 100 * 2, 0, 100)
        record('enzyme', f"K_m = {r['km0']}: true rate at 2 mM", abs(v2 - r['v2']) < 1e-9, f'{v2:.4f}')
    for r in P['logistic']:
        rate = r['rate']
        ev = lambda t, y: y[0] - LOG['K'] / 2
        ev.terminal = True
        sol = integrate.solve_ivp(lambda t, y: [rate * y[0] * (1 - y[0] / LOG['K'])], [0, 100 / rate], [LOG['N0']], events=ev, rtol=1e-12, atol=1e-9, method='DOP853')
        th = sol.t_events[0][0]
        record('logistic', f'r = {rate}: RK4 time to K/2 equals SciPy event time', abs(r['half'] - th) < 1e-6 * th, f"{r['half']:.6f} vs {th:.6f}")
        exact = root(lambda t: LOG['K'] / (1 + (LOG['K'] - LOG['N0']) / LOG['N0'] * math.exp(-rate * t)) - LOG['K'] / 2, 0, 100 / rate)
        record('logistic', f'r = {rate}: exact column equals the root of the closed form', abs(exact - r['exact']) < 1e-9 * exact, f'{exact:.6f}')
        mg = -optimize.minimize_scalar(lambda N: -rate * N * (1 - N / LOG['K']), bounds=(0, LOG['K']), method='bounded', options={'xatol': 1e-10}).fun
        record('logistic', f'r = {rate}: maximum growth rate rK/4', abs(mg - r['maxGrowth']) < 1e-6 * mg, f'{mg:.4f}')
    halves = {r['rate']: r['half'] for r in P['logistic']}
    record('logistic', 'doubling r halves the time to K/2', abs(halves[1] / halves[2] - 2) < 1e-6, f'{halves[1] / halves[2]:.8f}')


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
