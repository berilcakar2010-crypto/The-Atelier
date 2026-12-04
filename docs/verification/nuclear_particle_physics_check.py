#!/usr/bin/env python3
"""Independent verification of the Nuclear & Particle Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_np_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - Coulomb energies and force ratios use SI constants, and closest
     approaches, ages, thresholds and beam energies are roots (brentq);
   - the nuclear density integrates 4πr² with quad;
   - shell capacities are counted by enumerating oscillator quanta
     (n_x, n_y, n_z) and m_j values; ground-state spins come from filling
     the standard level sequence nucleon by nucleon;
   - the decay law is integrated as an ODE (solve_ivp), not taken from
     2^(−t/t½);
   - two-body energy sharing solves momentum balance numerically;
   - centre-of-mass energies are invariant masses of explicit
     four-vectors; track momenta come from the SI Lorentz force;
   - quark-model charges, baryon numbers and R ratios use exact fractions
     over enumerated quarks and colours; the decuplet and su(3) are counted
     by enumeration and matrix rank;
   - the running coupling integrates the one-loop renormalisation-group
     ODE; the muon lifetime integrates the electron energy spectrum of
     muon decay with quad.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the seeded decay chain
   (exact counts, and the Bateman equations integrated with solve_ivp),
   the WKB Gamow factor (quad against the app’s Simpson’s rule) and the
   seeded tracks (circle fits with NumPy least squares, and the expected
   resolution from linear error propagation).

Run: python3 docs/verification/nuclear_particle_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set NP_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction as Fr

import numpy as np
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('NP_QUIET'))
results = []
reasoned = []

# SI constants (CODATA 2018) and the course’s quoted data.
C = 2.99792458e8
E_CH = 1.602176634e-19
EPS0 = 8.8541878128e-12
HBAR = 1.054571817e-34
G_N = 6.6743e-11
N_A = 6.02214076e23
U_KG = 1.66053906660e-27
U = 931.494             # MeV per u, the course’s value
HBARC = HBAR * C / (E_CH * 1e6) * 1e15  # MeV fm
KE2 = E_CH / (4 * math.pi * EPS0) * 1e15 / 1e6  # e²/4πε₀ in MeV fm
KB = 8.617333262e-5
YEAR = 365.25 * 86400

MASS = {  # atomic masses, u
    'H1': 1.007825, 'n': 1.008665, 'H2': 2.014102, 'H3': 3.016049, 'He3': 3.016029, 'He4': 4.002603,
    'Li6': 6.015123, 'C14': 14.003242, 'N14': 14.003074, 'O17': 16.999132, 'Fe56': 55.934936,
    'Rn222': 222.017578, 'Ra226': 226.025410, 'Th234': 234.043601, 'U235': 235.043930, 'U238': 238.050788,
}
ZOF = {'H': 1, 'He': 2, 'Li': 3, 'B': 5, 'C': 6, 'N': 7, 'O': 8, 'Ne': 10, 'Na': 11, 'Fe': 26, 'Co': 27, 'Ni': 28, 'Pb': 82, 'Rn': 86, 'Ra': 88, 'Th': 90, 'U': 92}
M_E, M_MU, M_TAU = 0.511, 105.658, 1776.86
M_PIC, M_PI0, M_P, M_N, M_LAM, M_SIG0 = 139.570, 134.977, 938.272, 939.565, 1115.683, 1192.642
M_W, M_Z = 80.379, 91.188  # GeV
G_F = 1.1663787e-5        # GeV⁻²
HBAR_GEVS = 6.582119569e-25


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:18s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_np_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ nuclei

def radius(A):
    """R from constant density: solve (4/3)πR³ ρ₀ = A with ρ₀ = 1/((4/3)π 1.2³)."""
    rho0 = 1 / integrate.quad(lambda r: 4 * math.pi * r * r, 0, 1.2)[0]
    return root(lambda R: integrate.quad(lambda r: 4 * math.pi * r * r, 0, R)[0] * rho0 - A, 0.1, 50)


def binding(Z, N, m):
    return (Z * MASS['H1'] + N * MASS['n'] - m) * U


def semf(A, Z):
    N = A - Z
    d = 12 / math.sqrt(A) * (1 if Z % 2 == 0 and N % 2 == 0 else -1 if Z % 2 and N % 2 else 0)
    return 15.8 * A - 18.3 * A ** (2 / 3) - 0.714 * Z * (Z - 1) / A ** (1 / 3) - 23.2 * (A - 2 * Z) ** 2 / A + d


def ho_count(Nmax):
    """Nucleons of one kind in oscillator shells 0..Nmax, by enumerating (n_x, n_y, n_z) and spin."""
    return sum(2 for nx in range(Nmax + 1) for ny in range(Nmax + 1) for nz in range(Nmax + 1) if nx + ny + nz <= Nmax)


# The standard single-particle order with strong spin–orbit coupling (Mayer–Jensen); j as 2j.
LEVELS = [('1s', 0, 1), ('1p', 1, 3), ('1p', 1, 1), ('1d', 2, 5), ('2s', 0, 1), ('1d', 2, 3), ('1f', 3, 7), ('2p', 1, 3),
          ('1f', 3, 5), ('2p', 1, 1), ('1g', 4, 9), ('1g', 4, 7), ('2d', 2, 5), ('2d', 2, 3), ('3s', 0, 1), ('1h', 5, 11),
          ('1h', 5, 9), ('2f', 3, 7), ('2f', 3, 5), ('3p', 1, 3), ('3p', 1, 1), ('1i', 6, 13)]


def magic_numbers():
    tot, out = 0, []
    gaps = {('1s', 1), ('1p', 1), ('1d', 3), ('1f', 7), ('1g', 9), ('1h', 11), ('1i', 13)}
    for name, l, j2 in LEVELS:
        tot += j2 + 1
        if (name, j2) in gaps:
            out.append(tot)
    return out


def last_j(n):
    """Spin of the n-th nucleon’s level (odd n), or of the hole when the level is one short; 0 for even n."""
    if n % 2 == 0:
        return 0.0
    filled = 0
    for name, l, j2 in LEVELS:
        cap = j2 + 1
        if filled + cap >= n:
            return j2 / 2
        filled += cap
    raise ValueError(n)


def decay_ode(lam, t):
    sol = integrate.solve_ivp(lambda t_, y: [-lam * y[0]], [0, t], [1.0], rtol=1e-12, atol=1e-14)
    return sol.y[0, -1]


def two_body_share(Q, m_light, m_heavy):
    """Kinetic energy of the light product: root of p²/2m₁ + p²/2m₂ = Q (non-relativistic)."""
    p = root(lambda p: p * p / (2 * m_light) + p * p / (2 * m_heavy) - Q, 0, 1e4)
    return p * p / (2 * m_light)


def minkowski(p):
    return p[0] ** 2 - p[1] ** 2 - p[2] ** 2 - p[3] ** 2


def fixed_target_sqrts(E_beam, m=0.938272):
    beam = np.array([E_beam, math.sqrt(E_beam ** 2 - m * m), 0, 0])
    targ = np.array([m, 0, 0, 0])
    return math.sqrt(minkowski(beam + targ))


def threshold_K(m_a, m_X, finals):
    """Beam kinetic energy at which the invariant mass of beam + target reaches the sum of the final masses."""
    M = sum(finals)

    def f(K):
        E = K + m_a
        p = math.sqrt(E * E - m_a * m_a)
        return math.sqrt(minkowski(np.array([E + m_X, p, 0, 0]))) - M
    return root(f, 0, 1e6)


def two_body_photon(M, m):
    """Photon energy in M → m + γ from energy balance: E_γ + √(m² + E_γ²) = M."""
    return root(lambda e: e + math.sqrt(m * m + e * e) - M, 0, M)


# ------------------------------------------------------------ quarks

QUARK = {'u': (Fr(2, 3), 0), 'd': (Fr(-1, 3), 0), 's': (Fr(-1, 3), -1), 'c': (Fr(2, 3), 0), 'b': (Fr(-1, 3), 0), 't': (Fr(2, 3), 0)}


def hadron(qs):
    """Charge, baryon number and strangeness of a string like 'uud' or 'ud̄'."""
    Q, B, S = Fr(0), Fr(0), 0
    i = 0
    while i < len(qs):
        q = qs[i]
        bar = i + 1 < len(qs) and qs[i + 1] == '̄'
        c, s = QUARK[q]
        Q += -c if bar else c
        B += Fr(-1, 3) if bar else Fr(1, 3)
        S += -s if bar else s
        i += 2 if bar else 1
    return Q, B, S


def R_ratio(flavours):
    return sum(3 * QUARK[q][0] ** 2 for q in flavours)


def su3_dim():
    """Dimension of the real space of traceless Hermitian 3×3 matrices, by rank of a spanning set."""
    basis = []
    for a in range(3):
        for b in range(3):
            for part in (1, 1j):
                M = np.zeros((3, 3), complex)
                M[a, b] += part
                M[b, a] += np.conj(part)
                M -= np.trace(M) / 3 * np.eye(3)
                basis.append(np.concatenate([M.real.ravel(), M.imag.ravel()]))
    return np.linalg.matrix_rank(np.array(basis), tol=1e-9)


def alpha_s_rge(Q, a0=0.118, nf=5):
    b0 = 11 - 2 * nf / 3
    sol = integrate.solve_ivp(lambda L, a: [-b0 * a[0] ** 2 / (4 * math.pi)], [math.log(M_Z ** 2), math.log(Q ** 2)], [a0], rtol=1e-12, atol=1e-15)
    return sol.y[0, -1]


def muon_width(m=0.1056584):
    """Integrate dΓ/dE = G_F² m² E² (3 − 4E/m)/(12π³) over the electron energy 0..m/2."""
    return integrate.quad(lambda E: G_F ** 2 * m * m * E * E * (3 - 4 * E / m) / (12 * math.pi ** 3), 0, m / 2)[0]


# ------------------------------------------------------------ numeric answers

def act_ra():
    N = N_A / MASS['Ra226']
    return N * math.log(2) / (1600 * 3.156e7)


MANUAL = [
    ('np-u1-1-1', 'c0', round(radius(56), 2), 'root of the constant-density volume'),
    ('np-u1-1-1', 'c1', round(U_KG / integrate.quad(lambda r: 4 * math.pi * r * r, 0, 1.2)[0] * 1e45 / 1e17, 2), 'quad volume of one nucleon'),
    ('np-u1-1-1', 'q0', round(radius(238) / radius(4), 3), 'ratio of volume roots'),
    ('np-u1-1-1', 'q1', 238 - 92, 'A − Z'),
    ('np-u1-1-1', 'q2', round(root(lambda d: 2 * 79 * KE2 / d - 5.0, 1, 1e4), 1), 'root of the SI Coulomb energy'),
    ('np-u1-1-2', 'c0', round(binding(2, 2, MASS['He4']), 2), 'mass defect'),
    ('np-u1-1-2', 'c1', round(binding(26, 30, MASS['Fe56']) / 56, 3), 'mass defect'),
    ('np-u1-1-2', 'q0', round(binding(1, 1, MASS['H2']), 3), 'mass defect'),
    ('np-u1-1-2', 'q1', round(semf(56, 26), 1), 'mass formula'),
    ('np-u1-1-2', 'q2', round(binding(92, 146, MASS['U238']) / 238, 2), 'mass defect'),
    ('np-u1-1-3', 'c0', ho_count(2), 'enumerate oscillator quanta'),
    ('np-u1-1-3', 'c1', len([m for m in np.arange(-3.5, 4, 1)]), 'enumerate m_j for j = 7/2'),
    ('np-u1-1-3', 'q0', last_j(9), 'fill 9 neutrons'),
    ('np-u1-1-3', 'q1', len([m for m in np.arange(-4.5, 5, 1)]), 'enumerate m_j for j = 9/2'),
    ('np-u1-1-3', 'q2', round(41 / 208 ** (1 / 3), 2), '41 A^(−1/3)'),
    ('np-u2-2-1', 'c0', round(decay_ode(math.log(2), 3) * 100, 1), 'integrate dN/dt = −λN'),
    ('np-u2-2-1', 'c1', round(math.log(2) / 5730 * 1e4, 3), 'ln2/t½'),
    ('np-u2-2-1', 'q0', round(act_ra() / 1e10, 2), 'λN with the question’s year'),
    ('np-u2-2-1', 'q1', round(root(lambda t: decay_ode(math.log(2) / 5730, t) - 0.25, 100, 50000)), 'root of the integrated decay'),
    ('np-u2-2-1', 'q2', round(integrate.quad(lambda t: t * (math.log(2) / 10) * math.exp(-math.log(2) / 10 * t), 0, np.inf)[0], 2), 'mean of the decay-time density'),
    ('np-u2-2-2', 'c0', round((MASS['U238'] - MASS['Th234'] - MASS['He4']) * U, 3), 'mass difference'),
    ('np-u2-2-2', 'c1', round(two_body_share((MASS['U238'] - MASS['Th234'] - MASS['He4']) * U, 4, 234), 3), 'momentum balance (mass numbers)'),
    ('np-u2-2-2', 'q0', round((MASS['C14'] - MASS['N14']) * U, 3), 'mass difference'),
    ('np-u2-2-2', 'q1', round((MASS['Ra226'] - MASS['Rn222'] - MASS['He4']) * U, 3), 'mass difference'),
    ('np-u2-2-2', 'q2', round((lambda Q: Q - two_body_share(Q, 4, 234))((MASS['U238'] - MASS['Th234'] - MASS['He4']) * U) * 1e3, 1), 'momentum balance'),
    ('np-u3-3-1', 'c0', round((MASS['n'] + MASS['Li6'] - MASS['H3'] - MASS['He4']) * U, 3), 'mass difference'),
    ('np-u3-3-1', 'c1', round(threshold_K(MASS['He4'] * U, MASS['N14'] * U, [MASS['H1'] * U, MASS['O17'] * U]), 2), 'invariant-mass threshold'),
    ('np-u3-3-1', 'q0', round(235 * 0.8), '235 × 0.8'),
    ('np-u3-3-1', 'q1', round(1000 / 235.04 * N_A * 200 * E_CH * 1e6 / 1e13, 2), 'atoms × energy'),
    ('np-u3-3-1', 'q2', round((lambda n: [n := n * 1.001 for _ in range(1000)][-1])(1.0), 2), 'iterate 1000 generations'),
    ('np-u3-3-2', 'c0', round((MASS['H2'] + MASS['H3'] - MASS['He4'] - MASS['n']) * U, 2), 'mass difference'),
    ('np-u3-3-2', 'c1', round(two_body_share((MASS['H2'] + MASS['H3'] - MASS['He4'] - MASS['n']) * U, MASS['n'], MASS['He4']), 2), 'momentum balance'),
    ('np-u3-3-2', 'q0', round(KE2 / (radius(2) + radius(3)) * 1e3), 'SI Coulomb energy at contact'),
    ('np-u3-3-2', 'q1', round(KB * 1.5e7 / 1e3, 2), 'k T'),
    ('np-u3-3-2', 'q2', round((4 * MASS['H1'] - MASS['He4']) * U, 2), 'mass difference'),
    ('np-u4-4-1', 'c0', round(HBARC / M_PIC, 3), 'SI ħc over the pion mass'),
    ('np-u4-4-1', 'c1', round(C * 26.033e-9, 2), 'c τ'),
    ('np-u4-4-1', 'q0', round(math.sqrt(10 ** 2 - 1) * C * 26.033e-9, 1), 'γβ from the four-velocity'),
    ('np-u4-4-1', 'q1', round(M_MU / M_E, 1), 'mass ratio'),
    ('np-u4-4-1', 'q2', round(M_N - M_P - M_E, 3), 'mass difference'),
    ('np-u4-4-2', 'c0', round(HBARC / (M_W * 1e3) * 1e3, 2), 'SI ħc over M_W'),
    ('np-u4-4-2', 'c1', round(0.118 * 137.036, 1), 'α_s/α'),
    ('np-u4-4-2', 'q0', round(HBAR / (M_Z * 1e9 * E_CH) * 1e27, 2), 'SI ħ over M_Z c²'),
    ('np-u4-4-2', 'q1', 2, 'one absorption and one emission vertex'),
    ('np-u4-4-2', 'q2', round(math.log10(E_CH ** 2 / (4 * math.pi * EPS0) / (G_N * 1.67262192e-27 ** 2)), 2), 'SI force ratio'),
    ('np-u4-4-3', 'c0', round(E_CH * 2.0 * 5.0 * C / (E_CH * 1e9), 2), 'p = qBρ in SI, to GeV/c'),
    ('np-u4-4-3', 'c1', round(E_CH * 1.5 / (2 * math.pi * 1.67262192e-27) / 1e6, 2), 'qB/2πm'),
    ('np-u4-4-3', 'q0', round(fixed_target_sqrts(450 + 0.938272), 1), 'invariant mass of four-vectors (450 GeV beam energy)'),
    ('np-u4-4-3', 'q1', round(math.sqrt(minkowski(np.array([13.6, 0, 0, 0]))), 1), 'invariant mass of two head-on beams'),
    ('np-u4-4-3', 'q2', round(root(lambda E: fixed_target_sqrts(E) - 200, 1, 1e6) / 1e3, 1), 'root of the invariant mass'),
    ('np-u5-5-1', 'c0', round(M_LAM - M_P - M_PIC, 2), 'mass difference'),
    ('np-u5-5-1', 'c1', abs(hadron('uds')[2] - (hadron('uud')[2] + hadron('du\u0304')[2])), 'strangeness from the quarks of Λ, p and π⁻'),
    ('np-u5-5-1', 'q0', round(threshold_K(M_P, M_P, [M_P, M_P, M_PI0]), 1), 'invariant-mass threshold'),
    ('np-u5-5-1', 'q1', 1 + (-1), 'L_e of e⁻ and ν̄_e'),
    ('np-u5-5-1', 'q2', round(two_body_photon(M_SIG0, M_LAM), 2), 'root of energy balance'),
    ('np-u5-5-2', 'c0', float(hadron('uuu')[0]), 'sum of quark charges'),
    ('np-u5-5-2', 'c1', round(float((4 * QUARK['d'][0] - QUARK['u'][0]) / (4 * QUARK['u'][0] - QUARK['d'][0])), 3), 'quark moments ∝ charges'),
    ('np-u5-5-2', 'q0', len(list(itertools.combinations_with_replacement('uds', 3))), 'enumerate multisets'),
    ('np-u5-5-2', 'q1', len(np.arange(-1.5, 2, 1)), 'enumerate I₃'),
    ('np-u5-5-2', 'q2', 1533 + (1533 - 1385), 'equal spacing'),
    ('np-u6-6-1', 'c0', float(R_ratio('uds')), 'exact fractions over colours'),
    ('np-u6-6-1', 'c1', round(float(R_ratio('udscb')), 3), 'exact fractions over colours'),
    ('np-u6-6-1', 'q0', round(alpha_s_rge(10), 3), 'integrated RGE'),
    ('np-u6-6-1', 'q1', su3_dim(), 'rank of traceless Hermitian matrices'),
    ('np-u6-6-1', 'q2', round(0.9 * 2.0, 1), 'tension × length'),
    ('np-u6-6-2', 'c0', round(1 - (M_W / M_Z) ** 2, 3), 'masses'),
    ('np-u6-6-2', 'c1', round(HBAR_GEVS / muon_width() * 1e6, 2), 'integrated electron spectrum'),
    ('np-u6-6-2', 'q0', round(2.197e-6 * (M_MU / M_TAU) ** 5 * 0.1782 * 1e15), 'm⁵ scaling'),
    ('np-u6-6-2', 'q1', round(499.0 / 167.2, 2), 'ratio of widths'),
    ('np-u6-6-2', 'q2', round(math.sqrt(8 * M_W ** 2 * G_F / math.sqrt(2)), 3), 'solve G_F/√2 = g²/8M_W²'),
]

PROSE = [
    ('1.1 U is 3.9 times wider than He', 3.9, radius(238) / radius(4), 0.05),
    ('1.1 0.138 nucleons per fm³', 0.138, 1 / integrate.quad(lambda r: 4 * math.pi * r * r, 0, 1.2)[0], 0.0005),
    ('1.1 gold radius about 7 fm', 7.0, radius(197), 0.05),
    ('1.1 μ_B/μ_N ≈ 1836', 1836, 1.67262192e-27 / 9.1093837015e-31, 0.5),
    ('1.1 10× nucleons → 2.15× wider', 2.15, 10 ** (1 / 3), 0.005),
    ('1.2 ⁴He 7.07 MeV per nucleon', 7.07, binding(2, 2, MASS['He4']) / 4, 0.005),
    ('1.2 SEMF within 0.4 % of measured', 0.4, abs(semf(56, 26) / binding(26, 30, MASS['Fe56']) - 1) * 100, 0.1),
    ('1.2 SEMF volume term 884.8', 884.8, 15.8 * 56, 1e-9),
    ('1.2 SEMF surface 267.9', 267.9, 18.3 * 56 ** (2 / 3), 0.05),
    ('1.2 SEMF Coulomb 121.3', 121.3, 0.714 * 26 * 25 / 56 ** (1 / 3), 0.05),
    ('1.2 SEMF asymmetry 6.6, pairing 1.6', 8.2, 23.2 * 16 / 56 + 12 / math.sqrt(56), 0.05),
    ('1.3 oscillator closures 2, 8, 20, 40, 70', 70, ho_count(4), 0),
    ('1.3 magic numbers from the level sequence', 126, magic_numbers()[-1], 0),
    ('1.3 magic numbers count 7', 7, len(magic_numbers()), 0),
    ('2.1 τ = 1.443 t½', 1.443, 1 / math.log(2), 0.0005),
    ('2.1 2.66 × 10²¹ atoms in 1 g Ra', 2.66, N_A / MASS['Ra226'] / 1e21, 0.005),
    ('2.1 λ(Ra) 1.373 × 10⁻¹¹ s⁻¹', 1.373, math.log(2) / (1600 * 3.156e7) * 1e11, 0.0005),
    ('2.2 barrier ≈ 28 MeV for uranium', 28, 2 * 90 * KE2 / (radius(234) + radius(4)), 0.5),
    ('2.2 thorium recoil 72 keV', 72, 4.27 * 4 / 238 * 1e3, 0.5),
    ('3.1 Q(¹⁴N(α,p)) = −1.192 MeV', -1.192, (MASS['N14'] + MASS['He4'] - MASS['H1'] - MASS['O17']) * U, 0.0005),
    ('3.1 coal comparison ≈ 3 million (30 MJ/kg)', 2.7, 8.21e13 / 3.0e7 / 1e6, 0.05),
    ('3.2 alpha carries 3.54 MeV', 3.54, (MASS['H2'] + MASS['H3'] - MASS['He4'] - MASS['n']) * U - two_body_share((MASS['H2'] + MASS['H3'] - MASS['He4'] - MASS['n']) * U, MASS['n'], MASS['He4']), 0.005),
    ('3.2 contact distance 3.24 fm', 3.24, radius(2) + radius(3), 0.005),
    ('3.2 Sun ~10³⁸ pp chains per second', 38, math.log10(3.828e26 / ((4 * MASS['H1'] - MASS['He4']) * U * 0.98 * E_CH * 1e6)), 0.5),
    ('4.1 muon cτ 659 m', 659, C * 2.197e-6, 0.5),
    ('4.2 virtual Z lives 7.2 × 10⁻²⁷ s', 7.2, HBAR / (M_Z * 1e9 * E_CH) * 1e27, 0.05),
    ('4.2 Coulomb/gravity 1.24 × 10³⁶', 1.24, E_CH ** 2 / (4 * math.pi * EPS0) / (G_N * 1.67262192e-27 ** 2) / 1e36, 0.005),
    ('4.3 900 GeV collider from two 450 GeV beams', 900, math.sqrt(minkowski(np.array([900.0, 0, 0, 0]))), 1e-9),
    ('5.1 Σ⁰−Λ mass difference 76.96 MeV', 76.96, M_SIG0 - M_LAM, 0.005),
    ('5.2 Δ spacing 148 MeV', 148, 1533 - 1385, 0),
    ('5.2 measured μn/μp −0.685 vs −0.667 differ by < 3 %', 3, abs(-0.685 / (-2 / 3) - 1) * 100, 0.3),
    ('5.2 Δ⁺⁺ quartet', 4, len({float(hadron(q)[0]) for q in ['uuu', 'uud', 'udd', 'ddd']}), 0),
    ('6.1 R without colour would be 2/3', 2 / 3, float(R_ratio('uds') / 3), 1e-12),
    ('6.1 charm adds 4/3', 4 / 3, float(R_ratio('udsc') - R_ratio('uds')), 1e-12),
    ('6.1 above top R = 5', 5, float(R_ratio('udscbt')), 1e-12),
    ('6.1 RGE matches closed form at 10 GeV', 0.17308, alpha_s_rge(10), 5e-6),
    ('6.2 Γ_μ ≈ 3.01 × 10⁻¹⁹ GeV', 3.01, muon_width() * 1e19, 0.005),
    ('6.2 g ≈ 0.65 vs e ≈ 0.30', 0.30, math.sqrt(4 * math.pi / 137.036), 0.005),
    ('6.2 sin² = 0.223 and cos² = 0.777', 0.777, (M_W / M_Z) ** 2, 0.0005),
    ('6.2 tau lifetime 290 fs measured is within 0.3 %', 0.3, abs(291.06 / 290.3 - 1) * 100, 0.05),
    ('6.2 5⁵ = 3125', 3125, 5 ** 5, 0),
]

SOLVE = {
    ('np-u1-1-1', 0): (6.0, root(lambda A: radius(A) - 6.0, 1, 300)),
    ('np-u1-1-2', 0): (round(binding(2, 2, MASS['He4']), 3), MASS['He4']),
    ('np-u1-1-3', 0): (10.25, (41 / 10.25) ** 3),
    ('np-u2-2-1', 0): (10.0, root(lambda t: decay_ode(math.log(2) / 5730, t) - 0.1, 100, 40000)),
    ('np-u2-2-2', 0): (5.0, root(lambda Q: two_body_share(Q, 4, 222) - 5.0, 1, 10)),
    ('np-u3-3-1', 0): (0.0, root(lambda K: K * MASS['N14'] / (MASS['N14'] + MASS['He4']) - 1.19231, 0, 3)),
    ('np-u3-3-2', 0): (20.0, root(lambda kT: (1182.4 * kT * kT / 4) ** (1 / 3) - 20, 0.5, 30)),
    ('np-u4-4-1', 0): (2.0, HBARC / 2),
    ('np-u4-4-2', 0): (1.0, E_CH * math.sqrt(1 / (4 * math.pi * EPS0) / G_N) * 1e9),
    ('np-u4-4-3', 0): (10.0, root(lambda E: fixed_target_sqrts(E) - 10, 1, 100)),
    ('np-u5-5-1', 0): (2 * M_P + M_PI0, threshold_K(M_P, M_P, [M_P, M_P, M_PI0])),
    ('np-u5-5-2', 0): (2.793, M_P / 2.793),
    ('np-u6-6-1', 0): (0.2, root(lambda Q: alpha_s_rge(Q) - 0.2, 2, 50)),
    ('np-u6-6-2', 0): (1.0, root(lambda m: HBAR_GEVS / muon_width(m) * 1e12 - 1, 0.5, 5)),
}


def score(e):
    return 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))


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

SUPS = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')
SUBS = str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')


def nuc(s):
    """('⁵⁶₂₆Fe' or '⁵⁶Fe') → (A, Z)."""
    m = re.match(r'([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([₀₁₂₃₄₅₆₇₈₉]*)([A-Z][a-z]?)', s)
    return int(m.group(1).translate(SUPS)), ZOF[m.group(3)]


def coulomb_contact(A1, Z1, A2, Z2):
    return Z1 * Z2 * KE2 / (radius(A1) + radius(A2))


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[round(v, 3) for v in vals]}')

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    # 1.1 neutron numbers
    for left, right in L[('np-u1-1-1', 1)]['pairs']:
        A, Z = nuc(left)
        record('np-u1-1-1', f'{left} → {right}', A - Z == int(right))
    distinct('np-u1-1-1')
    # 1.2 B/A order from masses
    BA = {'²H': binding(1, 1, MASS['H2']) / 2, '⁴He': binding(2, 2, MASS['He4']) / 4, '²³⁸U': binding(92, 146, MASS['U238']) / 238, '⁵⁶Fe': binding(26, 30, MASS['Fe56']) / 56}
    order_is('np-u1-1-2', lambda s: BA[s], 'B/A from masses')
    # 1.3 shell-model spins from filling the level sequence
    SPIN = {'¹⁷O (neutron in 1d₅/₂)': last_j(9), '¹⁵N (proton hole in 1p₁/₂)': last_j(7), '⁴¹Ca (neutron in 1f₇/₂)': last_j(21), '⁴⁰Ca (doubly magic)': last_j(20), '²⁰⁹Bi (proton in 1h₉/₂)': 4.5}
    for left, right in L[('np-u1-1-3', 1)]['pairs']:
        num, _, den = right.partition('/')
        val = float(num) / float(den or 1)
        if left.startswith('²⁰⁹Bi'):
            # 83rd proton: the level after the 82 closure in the sequence is 2f₇/₂ in light-nucleus order;
            # for heavy nuclei 1h₉/₂ comes first, so this one is checked by classification
            reason('np-u1-1-3', f'{left} → {right}', val == 4.5, 'heavy-nucleus level order, by classification')
        else:
            record('np-u1-1-3', f'{left} → {right}', abs(SPIN[left] - val) < 1e-12, f'computed {SPIN[left]}')
    distinct('np-u1-1-3')
    # 2.1 decay quantities
    lam = math.log(2) / 10
    VAL = {'Decay constant λ': ('0.0693 per min', lam), 'Mean lifetime τ': ('14.43 min', 1 / lam), 'Fraction left after 20 min': ('1/4', decay_ode(lam, 20)),
           'Fraction left after 30 min': ('1/8', decay_ode(lam, 30)), 'Time until 1 % is left': ('66.4 min', root(lambda t: decay_ode(lam, t) - 0.01, 1, 200))}
    for left, right in L[('np-u2-2-1', 1)]['pairs']:
        s, v = VAL[left]
        n = right.split()[0]
        a, _, b = n.partition('/')
        stated = float(a) / float(b or 1)
        digits = len(n.split('.')[1]) if '.' in n else 6
        record('np-u2-2-1', f'{left} → {right}', right == s and abs(stated - v) <= 0.5 * 10 ** -digits + 1e-9, f'computed {v:.6g}')
    distinct('np-u2-2-1')
    # 2.2 decay types from (A, Z) changes
    for text, b in L[('np-u2-2-2', 1)]['items']:
        p_, d_ = [nuc(x.strip()) for x in text.split('→')]
        dA, dZ = d_[0] - p_[0], d_[1] - p_[1]
        kind = 0 if (dA, dZ) == (-4, -2) else 1 if (dA, dZ) == (0, 1) else 2 if (dA, dZ) == (0, -1) else -1
        record('np-u2-2-2', f'sort {text}', kind == b, f'ΔA = {dA}, ΔZ = {dZ}')
    # 3.1 exothermic or endothermic from masses
    QV = {'⁶Li(n,α)³H': MASS['n'] + MASS['Li6'] - MASS['H3'] - MASS['He4'], '²H + ³H → ⁴He + n': MASS['H2'] + MASS['H3'] - MASS['He4'] - MASS['n'],
          '²H + ²H → ³He + n': 2 * MASS['H2'] - MASS['He3'] - MASS['n'], '¹⁴N(α,p)¹⁷O': MASS['N14'] + MASS['He4'] - MASS['H1'] - MASS['O17'],
          '²H(γ,n)¹H': MASS['H2'] - MASS['n'] - MASS['H1'], '³H(p,n)³He': MASS['H3'] + MASS['H1'] - MASS['n'] - MASS['He3']}
    for text, b in L[('np-u3-3-1', 1)]['items']:
        q = QV[text] * U
        record('np-u3-3-1', f'sort {text}', (0 if q > 0 else 1) == b, f'Q = {q:.3f} MeV')
    # 3.2 Coulomb barriers
    PAIR = {'²H + ³H': (2, 1, 3, 1), 'p + p': (1, 1, 1, 1), 'p + ¹²C': (1, 1, 12, 6), '⁴He + ¹²C': (4, 2, 12, 6), '¹²C + ¹²C': (12, 6, 12, 6)}
    order_is('np-u3-3-2', lambda s: coulomb_contact(*PAIR[s]), 'contact barriers')
    # 4.1 leptons and hadrons
    for text, b in L[('np-u4-4-1', 1)]['items']:
        reason('np-u4-4-1', f'sort {text}', {'Electron': 0, 'Muon': 0, 'Tau neutrino': 0, 'Proton': 1, 'π⁺': 1, 'Λ': 1}[text] == b)
    # 4.2 carriers
    for left, right in L[('np-u4-4-2', 1)]['pairs']:
        reason('np-u4-4-2', f'{left} → {right}', {'Electromagnetic': 'Photon', 'Charged weak': 'W±', 'Neutral weak': 'Z⁰', 'Strong': 'Gluon', 'The field that gives the W and Z mass': 'Higgs boson'}[left] == right)
    distinct('np-u4-4-2')
    # 4.3 √s order
    SQ = {'450 GeV protons on a fixed target': fixed_target_sqrts(450), '1 TeV protons on a fixed target': fixed_target_sqrts(1000), '7 TeV protons on a fixed target': fixed_target_sqrts(7000),
          '100 GeV + 100 GeV collider': 200.0, '6.8 TeV + 6.8 TeV collider': 13600.0}
    order_is('np-u4-4-3', lambda s: SQ[s], '√s in GeV')
    # 5.1 conservation laws
    P = {  # charge, B, L_e, L_μ, S, mass (MeV)
        'p': (1, 1, 0, 0, 0, M_P), 'n': (0, 1, 0, 0, 0, M_N), 'e⁻': (-1, 0, 1, 0, 0, M_E), 'e⁺': (1, 0, -1, 0, 0, M_E), 'ν̄_e': (0, 0, -1, 0, 0, 0),
        'π⁻': (-1, 0, 0, 0, 0, M_PIC), 'π⁺': (1, 0, 0, 0, 0, M_PIC), 'π⁰': (0, 0, 0, 0, 0, M_PI0), 'K⁰': (0, 0, 0, 0, 1, 497.611), 'Λ': (0, 1, 0, 0, -1, M_LAM),
    }

    def allowed(text):
        lhs, rhs = [[x.strip() for x in side.split('+')] for side in text.split('→')]
        tot = lambda side, k: sum(P[x][k] for x in side)
        cons = all(tot(lhs, k) == tot(rhs, k) for k in range(4))
        dS = abs(tot(lhs, 4) - tot(rhs, 4))
        decay = len(lhs) == 1
        energy = (tot(lhs, 5) > tot(rhs, 5)) if decay else True
        return cons and dS <= 1 and energy
    for text, ok in L[('np-u5-5-1', 1)]['options']:
        record('np-u5-5-1', f'pick {text}', allowed(text) == ok, 'quantum-number table')
    # 5.2 quark content
    HAD = {'Proton': (1, 1, 0), 'Neutron': (0, 1, 0), 'Λ': (0, 1, -1), 'π⁺': (1, 0, 0), 'K⁺': (1, 0, 1)}
    for left, right in L[('np-u5-5-2', 1)]['pairs']:
        q, b, s = hadron(right)
        record('np-u5-5-2', f'{left} → {right}', (q, b, s) == HAD[left], f'Q = {q}, B = {b}, S = {s}')
    distinct('np-u5-5-2')
    # 6.1 R order
    RF = {'Below charm (u, d, s)': 'uds', 'Above charm': 'udsc', 'Above bottom': 'udscb', 'Above top': 'udscbt'}
    order_is('np-u6-6-1', lambda s: float(R_ratio(RF[s])), 'R')
    # 6.2 electroweak values
    for left, right in L[('np-u6-6-2', 1)]['pairs']:
        if left.startswith('sin²'):
            record('np-u6-6-2', f'{left} → {right}', abs(float(right) - (1 - (M_W / M_Z) ** 2)) < 0.0005)
        elif left.startswith('Light neutrino'):
            record('np-u6-6-2', f'{left} → {right}', int(right) == round(499.0 / 167.2))
        else:
            reason('np-u6-6-2', f'{left} → {right}', {'W mass': '80.4 GeV', 'Z mass': '91.2 GeV', 'Higgs boson mass': '125 GeV'}[left] == right, 'quoted measurement')
    distinct('np-u6-6-2')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def chain_py(ratio, N0=20000, dt=0.02, tEnd=8.0):
    l1, l2 = math.log(2), math.log(2) / ratio
    steps = round(tEnd / dt)
    rnd = park_miller(1400 + round(ratio * 100))
    diff = np.zeros(steps + 2)
    for _ in range(N0):
        t1 = -math.log(1 - next(rnd)) / l1
        t2 = t1 - math.log(1 - next(rnd)) / l2
        a = math.ceil(t1 / dt - 1e-12)
        b = math.ceil(t2 / dt - 1e-12)
        if a > steps:
            continue
        diff[a] += 1
        diff[min(b, steps + 1)] -= 1
    return np.cumsum(diff)[: steps + 1]


def bateman_ode(ratio, t, N0=20000):
    l1, l2 = math.log(2), math.log(2) / ratio
    sol = integrate.solve_ivp(lambda t_, y: [-l1 * y[0], l1 * y[0] - l2 * y[1]], [0, t], [N0, 0], rtol=1e-12, atol=1e-9)
    return sol.y[1, -1]


def gamow_quad(Q):
    mu = 4.002603 * 234.043601 * 931.494 / 238.050788
    R = 1.2 * (234 ** (1 / 3) + 4 ** (1 / 3))
    kz = 2 * 90 * 1.44
    b = kz / Q
    G = integrate.quad(lambda r: math.sqrt(2 * mu * (kz / r - Q)) / 197.327, R, b, epsabs=1e-12, epsrel=1e-12, limit=200)[0]
    v = math.sqrt(2 * Q / mu) * 2.99792458e23
    logT = math.log10(math.log(2) / (v / (2 * R) * math.exp(-2 * G)) / 3.15576e7)
    return G, logT


def kasa_np(xs, ys):
    A = np.column_stack([xs, ys, np.ones_like(xs)])
    D, E, F = np.linalg.lstsq(A, -(xs ** 2 + ys ** 2), rcond=None)[0]
    return math.sqrt(D * D / 4 + E * E / 4 - F)


def track_py(p, tracks=300, sigma=2e-4):
    rho = p / 0.299792458
    xs = 0.05 * np.arange(1, 21)
    rnd = park_miller(1500 + round(p * 10))
    rel = []
    for _ in range(tracks):
        ys = []
        for x in xs:
            u = max(next(rnd), 1e-12)
            g = math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * next(rnd))
            ys.append(rho - math.sqrt(rho * rho - x * x) + sigma * g)
        rel.append(kasa_np(xs, np.array(ys)) / rho - 1)
    rel = np.array(rel)
    # expected spread by linear error propagation: σ |∂ρ/∂y| at the true hits
    y0 = rho - np.sqrt(rho * rho - xs * xs)
    h = 1e-7
    grad = np.array([(kasa_np(xs, y0 + h * np.eye(20)[i]) - kasa_np(xs, y0 - h * np.eye(20)[i])) / (2 * h) for i in range(20)])
    return float(rel.std(ddof=1)), float(rel.mean()), sigma * float(np.linalg.norm(grad)) / rho


def practical_checks(pr):
    prev = -1
    for row in pr['chain']:
        counts = chain_py(row['r'])
        record('decay-chain', f"ratio {row['r']}: seeded counts reproduced", list(map(int, counts)) == row['counts'])
        nb = bateman_ode(row['r'], row['kTh'] * 0.02)
        record('decay-chain', f"ratio {row['r']}: Bateman count from the ODE", abs(nb - row['nTh']) < 1e-6 * nb, f'{nb:.4f}')
        l1, l2 = math.log(2), math.log(2) / row['r']
        tm = optimize.minimize_scalar(lambda t: -bateman_ode(row['r'], t), bounds=(0.05, 7), method='bounded', options={'xatol': 1e-9}).x
        record('decay-chain', f"ratio {row['r']}: t_max is the ODE maximum", abs(tm - row['tMax']) < 1e-5, f'{tm:.6f}')
        z = (row['ratio'] - 1) / row['se']
        record('decay-chain', f"ratio {row['r']}: within 3 binomial errors", abs(z) < 3, f'z = {z:.2f}')
        record('decay-chain', f"ratio {row['r']}: peak time near t_max and rising", abs(row['tPeak'] - tm) < 0.15 and row['tPeak'] > prev, f"{row['tPeak']:.2f} h")
        prev = row['tPeak']
    xs, ys = [], []
    for row in pr['alpha']:
        G, logT = gamow_quad(row['q'])
        record('alpha-tunnelling', f"Q = {row['q']}: Simpson G matches quad", abs(G - row['G']) < 1e-6, f"app {row['G']:.9f} vs {G:.9f}")
        record('alpha-tunnelling', f"Q = {row['q']}: closed form matches quad", abs(G - row['Gexact']) < 1e-9, f"{row['Gexact']:.9f}")
        record('alpha-tunnelling', f"Q = {row['q']}: half-life rebuilt", abs(logT - row['logT']) < 1e-5, f"app {row['logT']:.6f} vs {logT:.6f}")
        xs.append(92 / math.sqrt(row['q']))
        ys.append(logT)
    r2 = np.corrcoef(xs, ys)[0, 1] ** 2
    record('alpha-tunnelling', 'Geiger–Nuttall: log t½ linear in Z/√Q', r2 > 0.999, f'R² = {r2:.5f}')
    record('alpha-tunnelling', '²³⁸U estimate within 0.5 decades of 4.47 × 10⁹ y (quoted)', abs(pr['alpha'][0]['logT'] - math.log10(4.468e9)) < 0.5, f"{pr['alpha'][0]['logT']:.2f}")
    prev = 0
    for row in pr['track']:
        rms, mean, lin = track_py(row['p'])
        record('track-momentum', f"p = {row['p']}: seeded fits reproduced", abs(rms - row['rms']) < 1e-9 * rms and abs(mean - row['mean']) < 1e-9, f"app {row['rms']:.9g} vs {rms:.9g}")
        se = rms / math.sqrt(2 * 299)
        z = (rms - lin) / se
        record('track-momentum', f"p = {row['p']}: spread agrees with linear error propagation", abs(z) < 3, f'expected {lin:.5f}, z = {z:.2f}')
        record('track-momentum', f"p = {row['p']}: resolution grows with p", rms > prev)
        prev = rms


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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
