#!/usr/bin/env python3
"""Independent verification of the Atomic & Molecular Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_amp_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - hydrogen levels are eigenvalues of the radial Schrödinger equation on
     a grid (three-point differences, two grids and Richardson
     extrapolation), never 13.606/n²; orbit sizes are read from where the
     grid eigenvector peaks;
   - fine structure comes from the exact Dirac energy formula, not the
     α² expansion;
   - shell and subshell capacities, microstate counts and the states in a
     term are counted by enumerating quantum numbers; ground terms come
     from peeling terms off the microstate table, then Hund’s rules;
   - Landé g-factors and the interval rule come from explicit angular
     momentum matrices (coupled basis found by diagonalising J²);
   - the n = 2 Stark matrix element is integrated with quad from the
     hydrogen wavefunctions, and the polarisability from the
     Dalgarno–Lewis function, also with quad;
   - Morse levels, D₀, the number of bound levels and the HCl term values
     are eigenvalues of the Morse Schrödinger equation on a grid; force
     constants and ħω come from numerical second derivatives;
   - the most populated rotational level is an argmax over J;
   - stimulated over spontaneous emission is the mean photon number of a
     geometric (Bose–Einstein) distribution summed term by term;
   - Doppler widths are the half-maximum points of the Maxwell velocity
     distribution, found by root search.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the finite-difference Morse
   levels (eigh_tridiagonal against the app’s Sturm bisection), the seeded
   rotational line counts and their weighted Boltzmann fit, and the seeded
   two-level atoms driven by Einstein’s rates.

Run: python3 docs/verification/atomic_molecular_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set AMP_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize
from scipy.linalg import eigh_tridiagonal

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('AMP_QUIET'))
results = []
reasoned = []

# Course conventions (scope line of the subject) and SI constants.
RY = 13.606            # eV, infinite nuclear mass
HC = 1239.84           # eV nm
ALPHA = 1 / 137.036
MU_B = 5.788e-5        # eV/T
H_EV = 4.135667696e-15  # eV s
H_SI = 6.62607015e-34
E_CH = 1.602176634e-19
C = 2.99792458e8
EPS0 = 8.8541878128e-12
KB = 8.617333262e-5    # eV/K
U_KG = 1.66053906660e-27
U_EV = 931.49410242e6
A0_NM = 0.0529177
HBARC_EV_A = 1973.27   # eV Å
DEBYE = 3.336e-30      # C m, as the question states
NA_E = 96.4853         # kJ/mol per eV/molecule


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:22s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_amp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ hydrogen on a grid

def _radial(l, h, rmax, k):
    N = int(rmax / h)
    r = h * np.arange(1, N + 1)
    d = 1 / h ** 2 + l * (l + 1) / (2 * r * r) - 1 / r
    e = -0.5 / h ** 2 * np.ones(N - 1)
    return eigh_tridiagonal(d, e, select='i', select_range=(0, k - 1), eigvals_only=True)


_HCACHE = {}


def h_level(n, l=0):
    """Energy (eV) of hydrogen level n from the radial equation, Richardson-extrapolated over two grids."""
    key = (n, l)
    if key not in _HCACHE:
        k = n - l
        a = _radial(l, 0.01, 60 * n, k)[k - 1]
        b = _radial(l, 0.005, 60 * n, k)[k - 1]
        _HCACHE[key] = (b + (b - a) / 3) * 2 * RY  # Hartree = 2 Ry
    return _HCACHE[key]


def peak_radius_nm(n):
    """Most probable radius of the l = n − 1 state, from the grid eigenvector."""
    l = n - 1
    h = 0.001
    N = int(40 * n / h)
    r = h * np.arange(1, N + 1)
    d = 1 / h ** 2 + l * (l + 1) / (2 * r * r) - 1 / r
    e = -0.5 / h ** 2 * np.ones(N - 1)
    _, v = eigh_tridiagonal(d, e, select='i', select_range=(0, 0))
    return r[int(np.argmax(v[:, 0] ** 2))] * A0_NM


def line_nm(nu, nl):
    return HC / (h_level(nu) - h_level(nl))


def dirac(n, j):
    """Exact Dirac energy (eV, rest energy removed) with mc² = 2 Ry/α²."""
    mc2 = 2 * RY / ALPHA ** 2
    k = j + 0.5
    d = k - math.sqrt(k * k - ALPHA ** 2)
    return mc2 * (1 / math.sqrt(1 + (ALPHA / (n - d)) ** 2) - 1)


# ------------------------------------------------------------ counting

def orbitals(n):
    return [(n_, l, ml, ms) for n_ in [n] for l in range(n) for ml in range(-l, l + 1) for ms in (0.5, -0.5)]


def madelung(subs):
    L = {'s': 0, 'p': 1, 'd': 2, 'f': 3}
    return sorted(subs, key=lambda s: (int(s[0]) + L[s[1]], int(s[0])))


SUP = {1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵'}
SUB = {'0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '/': '/'}
LET = 'SPDFGH'


def terms(l, ne):
    """Russell–Saunders terms of l^ne by peeling the (M_L, M_S) microstate table."""
    so = [(ml, ms) for ml in range(-l, l + 1) for ms in (0.5, -0.5)]
    tab = {}
    for c in itertools.combinations(so, ne):
        k = (sum(x[0] for x in c), sum(x[1] for x in c))
        tab[k] = tab.get(k, 0) + 1
    out = []
    while any(v > 0 for v in tab.values()):
        ML = max(k[0] for k, v in tab.items() if v > 0)
        MS = max(k[1] for k, v in tab.items() if v > 0 and k[0] == ML)
        out.append((MS, ML))
        for a in range(-ML, ML + 1):
            for b in np.arange(-MS, MS + 0.5, 1.0):
                tab[(a, float(b))] -= 1
    return out, math.comb(len(so), ne)


def hund_ground(l, ne):
    ts, _ = terms(l, ne)
    S = max(t[0] for t in ts)
    L = max(t[1] for t in ts if t[0] == S)
    J = abs(L - S) if ne <= 2 * l + 1 else L + S
    js = str(int(J)) if float(J).is_integer() else f'{int(2 * J)}/2'
    return f"{SUP[int(2 * S + 1)]}{LET[L]}{''.join(SUB[ch] for ch in js)}"


def term_states(S, L):
    return sum(int(2 * J + 1) for J in np.arange(abs(L - S), L + S + 0.5, 1.0))


# ------------------------------------------------------------ angular momentum matrices

def ang(j):
    m = np.arange(j, -j - 1, -1)
    jp = np.diag(np.sqrt(j * (j + 1) - m[1:] * (m[1:] + 1)), 1)
    return (jp + jp.T) / 2, (jp - jp.T) / 2j, np.diag(m)


def coupled(L, S):
    Lx, Ly, Lz = ang(L)
    Sx, Sy, Sz = ang(S)
    IL, IS = np.eye(len(Lz)), np.eye(len(Sz))
    Lv = [np.kron(o, IS) for o in (Lx, Ly, Lz)]
    Sv = [np.kron(IL, o) for o in (Sx, Sy, Sz)]
    Jv = [a + b for a, b in zip(Lv, Sv)]
    return Lv, Sv, Jv


def lande(L, S, J):
    """g_J = ⟨L_z + 2S_z⟩/M_J in the |J, M_J = J⟩ state, found by diagonalising J² + ε J_z."""
    Lv, Sv, Jv = coupled(L, S)
    J2 = sum(o @ o for o in Jv).real
    w, V = np.linalg.eigh(J2 + 1e-3 * Jv[2].real)
    target = J * (J + 1) + 1e-3 * J
    k = int(np.argmin(abs(w - target)))
    v = V[:, k]
    mu = (Lv[2] + 2 * Sv[2]).real
    return float(v @ mu @ v) / J


def so_levels(L, S, A):
    """Eigenvalues of A L·S grouped by J."""
    Lv, Sv, Jv = coupled(L, S)
    LS = sum(a @ b for a, b in zip(Lv, Sv)).real
    J2 = sum(o @ o for o in Jv).real
    w, V = np.linalg.eigh(J2)
    out = {}
    for k in range(len(w)):
        J = round((-1 + math.sqrt(1 + 4 * w[k])) / 2 * 2) / 2
        out[J] = float(V[:, k] @ (A * LS) @ V[:, k])
    return out


# ------------------------------------------------------------ Stark effect

def R20(r):
    return (2 - r) * math.exp(-r / 2) / (2 * math.sqrt(2))


def R21(r):
    return r * math.exp(-r / 2) / (2 * math.sqrt(6))


def z_2s2p():
    """⟨2s|z|2p₀⟩ in units of a₀: radial integral times the angular factor, both by quad."""
    rad = integrate.quad(lambda r: R20(r) * R21(r) * r ** 3, 0, np.inf)[0]
    angf = integrate.quad(lambda t: (1 / math.sqrt(4 * math.pi)) * math.sqrt(3 / (4 * math.pi)) * math.cos(t) ** 2 * math.sin(t) * 2 * math.pi, 0, math.pi)[0]
    return rad * angf


def stark_n2_split(E_Vm):
    """Largest eigenvalue (eV) of the n = 2 Stark matrix e ℰ z, built from the quad matrix element."""
    zme = z_2s2p() * A0_NM * 1e-9
    M = np.zeros((4, 4))
    M[0, 1] = M[1, 0] = zme * E_Vm  # basis 2s, 2p0, 2p+1, 2p−1
    return float(np.max(np.linalg.eigvalsh(M)))


def polarisability_a03():
    """Dalgarno–Lewis: α = 2⟨ψ₀|z (r + r²/2) cosθ|ψ₀⟩ in atomic units, by quad over r and θ."""
    rad = integrate.quad(lambda r: (math.exp(-2 * r) / math.pi) * (r + r * r / 2) * r * r ** 2, 0, np.inf)[0]
    angf = integrate.quad(lambda t: math.cos(t) ** 2 * math.sin(t) * 2 * math.pi, 0, math.pi)[0]
    return 2 * rad * angf


# ------------------------------------------------------------ Morse on a grid

def morse_red(K, De, k, x0=-3.0, x1=40.0, n=20000):
    """Lowest k eigenvalues of −K d²/dx² + De(1 − e^(−x))², Richardson over two grids."""
    def run(nn):
        h = (x1 - x0) / (nn + 1)
        x = x0 + h * np.arange(1, nn + 1)
        d = 2 * K / h ** 2 + De * (1 - np.exp(-x)) ** 2
        e = -K / h ** 2 * np.ones(nn - 1)
        return eigh_tridiagonal(d, e, select='i', select_range=(0, k - 1), eigvals_only=True)
    a, b = run(n), run(2 * n + 1)
    return b + (b - a) / 3


def morse_count(K, De, x0=-3.0, x1=60.0, n=40000):
    h = (x1 - x0) / (n + 1)
    x = x0 + h * np.arange(1, n + 1)
    d = 2 * K / h ** 2 + De * (1 - np.exp(-x)) ** 2
    e = -K / h ** 2 * np.ones(n - 1)
    return len(eigh_tridiagonal(d, e, select='v', select_range=(-1, De), eigvals_only=True))


H2 = dict(De=4.75, a=1.94, re=0.741, mu=0.504)


def morse_V(r, De=4.75, a=1.94, re=0.741):
    return De * (1 - math.exp(-a * (r - re))) ** 2


def curvature(f, x, h=1e-4):
    return (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2


def hw_from_curvature(a):
    k = curvature(lambda r: morse_V(r, a=a), H2['re'])  # eV/Å²
    return HBARC_EV_A * math.sqrt(k / (H2['mu'] * U_EV))


HW_H2 = hw_from_curvature(1.94)
K_H2 = HW_H2 ** 2 / (4 * H2['De'])
E_H2 = morse_red(K_H2, H2['De'], 3)
HCL = dict(we=2990.9, wexe=52.8, mu=0.9796)
G_HCL = morse_red(HCL['wexe'], HCL['we'] ** 2 / (4 * HCL['wexe']), 3, x0=-2.5, x1=20.0)


# ------------------------------------------------------------ molecules, light

def rot_B(mu_u, r_nm):
    I = mu_u * U_KG * (r_nm * 1e-9) ** 2
    return H_SI / (8 * math.pi ** 2 * C * 100 * I)  # cm⁻¹


def nbar(x):
    """Mean of the geometric photon-number distribution p(n) ∝ e^(−n x), summed term by term."""
    n = np.arange(0, 20000)
    w = np.exp(-n * x)
    return float((n * w).sum() / w.sum())


def doppler_frac(T, m_u):
    """FWHM/ν from the half-maximum speeds of the Maxwell v_z distribution."""
    s2 = KB * T / (m_u * U_EV)  # (v/c)² units
    vh = root(lambda v: math.exp(-v * v / (2 * s2)) - 0.5, 0, 50 * math.sqrt(s2))
    return 2 * vh


def sg_deflect_mm(G):
    """Silver atoms (107.87 u, 500 m/s) through a 0.10 m magnet: integrate z'' = μ_B G/m with solve_ivp."""
    acc = 9.2740100783e-24 * G / (107.87 * U_KG)
    sol = integrate.solve_ivp(lambda t, s: [s[1], acc], [0, 0.1 / 500], [0, 0], rtol=1e-12, atol=1e-15)
    return sol.y[0, -1] * 1e3


# ------------------------------------------------------------ numeric answers

MANUAL = [
    ('amp-u1-1-1', 'c0', round(line_nm(3, 2), 1), 'grid levels n = 3, 2'),
    ('amp-u1-1-1', 'c1', round(-h_level(2), 3), 'grid level n = 2'),
    ('amp-u1-1-1', 'q0', round(line_nm(2, 1), 1), 'grid levels n = 2, 1'),
    ('amp-u1-1-1', 'q1', round(peak_radius_nm(3), 3), 'peak of the 3d grid eigenvector'),
    ('amp-u1-1-1', 'q2', round(HC / -h_level(2), 1), 'grid level n = 2 to the limit'),
    ('amp-u1-1-2', 'c0', round((dirac(2, 1.5) - dirac(2, 0.5)) * 1e6, 1), 'exact Dirac energies'),
    ('amp-u1-1-2', 'c1', round(C / 1420.406e6 * 100, 2), 'c/f'),
    ('amp-u1-1-2', 'q0', round(ALPHA * 1e3, 3), '1/137.036'),
    ('amp-u1-1-2', 'q1', round(45.28e-6 / H_EV / 1e9, 2), 'E/h'),
    ('amp-u1-1-2', 'q2', round(H_EV * 1420.406e6 * 1e6, 3), 'h f'),
    ('amp-u2-2-1', 'c0', len(orbitals(3)), 'enumerate (n, l, m_l, m_s)'),
    ('amp-u2-2-1', 'c1', len([1 for ml in range(-3, 4) for ms in (0.5, -0.5)]), 'enumerate (m_l, m_s) for l = 3'),
    ('amp-u2-2-1', 'q0', sum(2 * (2 * {'s': 0, 'p': 1, 'd': 2}[s[1]] + 1) for s in madelung(['3d', '4p', '4s'])), 'Madelung row 4'),
    ('amp-u2-2-1', 'q1', round(math.sqrt(np.linalg.eigvalsh(sum(o @ o for o in ang(0.5)).real)[0]), 3), '√⟨S²⟩ from Pauli matrices'),
    ('amp-u2-2-1', 'q2', round(math.degrees(math.acos(0.5 / math.sqrt(0.75))), 2), 'arccos(m_s/|s|)'),
    ('amp-u2-2-2', 'c0', terms(1, 2)[1], 'enumerated microstates of p²'),
    ('amp-u2-2-2', 'c1', term_states(1, 1), 'sum of 2J + 1 over ³P'),
    ('amp-u2-2-2', 'q0', term_states(1, 2), 'sum of 2J + 1 over ³D'),
    ('amp-u2-2-2', 'q1', terms(1, 3)[1], 'enumerated microstates of p³'),
    ('amp-u2-2-2', 'q2', round((lambda e: (e[2] - e[1]) / (e[1] - e[0]))(so_levels(1, 1, 1.0)), 6), 'eigenvalues of L·S'),
    ('amp-u2-2-3', 'c0', round(28 ** 2 * (h_level(2) - h_level(1)) / 1e3, 2), 'screened grid levels (Z − 1)²'),
    ('amp-u2-2-3', 'c1', round(HC / 8000, 3), 'hc/E'),
    ('amp-u2-2-3', 'q0', round(41 ** 2 * (h_level(2) - h_level(1)) / 1e3, 2), 'screened grid levels (Z − 1)²'),
    ('amp-u2-2-3', 'q1', round(1 + root(lambda z: z * z * (h_level(2) - h_level(1)) - 6400, 1, 100)), 'root of Moseley’s law'),
    ('amp-u2-2-3', 'q2', round(HC / 30e3 * 1e3, 2), 'hc/eV'),
    ('amp-u3-3-1', 'c0', round(MU_B * 0.5 * 1e6, 2), 'μ_B B'),
    ('amp-u3-3-1', 'c1', round(lande(1, 0.5, 1.5), 3), 'angular momentum matrices'),
    ('amp-u3-3-1', 'q0', round(lande(1, 0.5, 0.5), 3), 'angular momentum matrices'),
    ('amp-u3-3-1', 'q1', round(MU_B / H_EV / 1e9, 2), 'μ_B/h'),
    ('amp-u3-3-1', 'q2', round((HC / (HC / 656.3 - MU_B) - HC / (HC / 656.3 + MU_B)) / 2 * 1e3, 2), 'half the gap between hc/(E ± μ_B B)'),
    ('amp-u3-3-2', 'c0', round(stark_n2_split(1e7) * 1e3, 3), 'Stark matrix from the quad matrix element'),
    ('amp-u3-3-2', 'c1', round(0.5 * 4 * math.pi * EPS0 * polarisability_a03() * (A0_NM * 1e-9) ** 3 * 1e16 / E_CH * 1e6, 2), 'Dalgarno–Lewis α'),
    ('amp-u3-3-2', 'q0', round(polarisability_a03() * (A0_NM * 10) ** 3, 3), 'Dalgarno–Lewis α'),
    ('amp-u3-3-2', 'q1', round(root(lambda E: stark_n2_split(E) - 1e-3, 1e5, 1e8) / 1e6, 2), 'root of the Stark eigenvalue'),
    ('amp-u3-3-2', 'q2', round(abs(z_2s2p()) * A0_NM, 4), 'quad matrix element'),
    ('amp-u4-4-1', 'c0', round(5.14 - 3.61, 2), 'ionisation minus affinity'),
    ('amp-u4-4-1', 'c1', round(E_CH / (4 * math.pi * EPS0 * 0.236e-9), 2), 'SI Coulomb energy'),
    ('amp-u4-4-1', 'q0', round(root(lambda r: E_CH / (4 * math.pi * EPS0 * r * 1e-9) - 1.53, 0.1, 5), 3), 'root of the Coulomb energy'),
    ('amp-u4-4-1', 'q1', round(E_CH * 0.236e-9 / DEBYE, 2), 'e d'),
    ('amp-u4-4-1', 'q2', round(4.34 - 3.61, 2), 'ionisation minus affinity'),
    ('amp-u4-4-2', 'c0', round(HW_H2, 3), 'numerical curvature of the Morse well'),
    ('amp-u4-4-2', 'c1', round(H2['De'] - E_H2[0], 2), 'grid ground state'),
    ('amp-u4-4-2', 'q0', morse_count(K_H2, H2['De']), 'count grid eigenvalues below D_e'),
    ('amp-u4-4-2', 'q1', round(curvature(morse_V, H2['re']) * E_CH * 1e20), 'numerical curvature, eV/Å² to N/m'),
    ('amp-u4-4-2', 'q2', round(4.48 * NA_E, 1), 'eV per molecule to kJ/mol'),
    ('amp-u5-5-1', 'c0', round(rot_B(6.856, 0.1128), 3), 'B = h/(8π²cI)'),
    ('amp-u5-5-1', 'c1', round(2 * rot_B(6.856, 0.1128) * C * 100 / 1e9, 1), '2Bc'),
    ('amp-u5-5-1', 'q0', int(np.argmax([(2 * J + 1) * math.exp(-1.932 * J * (J + 1) / 208.5) for J in range(60)])), 'argmax over J'),
    ('amp-u5-5-1', 'q1', round(2 * 1.9324, 3), 'difference of adjacent lines 2B(J + 1)'),
    ('amp-u5-5-1', 'q2', round(root(lambda r: rot_B(0.9796, r) - 10.59, 0.05, 0.3), 4), 'root of B(r)'),
    ('amp-u5-5-2', 'c0', round(G_HCL[1] - G_HCL[0], 1), 'grid Morse levels'),
    ('amp-u5-5-2', 'c1', round(HCL['mu'] * U_KG * (2 * math.pi * C * 100 * HCL['we']) ** 2), 'μ(2πcω̃)²'),
    ('amp-u5-5-2', 'q0', round(G_HCL[2] - G_HCL[0], 1), 'grid Morse levels'),
    ('amp-u5-5-2', 'q1', round((sum(max(0.0, HCL['we'] - 2 * HCL['wexe'] * (v + 1)) for v in range(200)) + G_HCL[0]) * 1.23984e-4, 2), 'discrete sum of the gaps plus the grid G(0)'),
    ('amp-u5-5-2', 'q2', round(G_HCL[0], 2), 'grid Morse ground state'),
    ('amp-u6-6-1', 'c0', round(nbar(HC / 500 / (KB * 3000)) * 1e5, 2), 'Bose–Einstein mean'),
    ('amp-u6-6-1', 'c1', round(1 / 6.27e8 * 1e9, 3), '1/A'),
    ('amp-u6-6-1', 'q0', round(root(lambda l: nbar(HC / (l * 1e3) / (KB * 300)) - 1, 10, 500), 1), 'root of n̄ = 1'),
    ('amp-u6-6-1', 'q1', round(4 * math.exp(-10.2 / (KB * 1e4)) * 1e6, 1), 'Boltzmann with g = 8, 2'),
    ('amp-u6-6-1', 'q2', round(6.27e8 / (2 * math.pi) / 1e6, 1), 'A/2π'),
    ('amp-u6-6-2', 'c0', round(656.3 * doppler_frac(1e4, 1.008) * 1e3, 1), 'Maxwell half-maximum'),
    ('amp-u6-6-2', 'c1', round(C / 589e-9 * doppler_frac(500, 22.99) / 1e9, 2), 'Maxwell half-maximum'),
    ('amp-u6-6-2', 'q0', sum(1 for a in range(-2, 3) for b in range(-1, 2) if abs(a - b) <= 1), 'enumerate m_l pairs'),
    ('amp-u6-6-2', 'q1', round(1420.406e6 * doppler_frac(100, 1.008) / 1e3, 1), 'Maxwell half-maximum'),
    ('amp-u6-6-2', 'q2', round(C / 121.57e-9 * doppler_frac(300, 1.008) / 1e9, 1), 'Maxwell half-maximum'),
]

PROSE = [
    ('1.1 He⁺ ground state −54.4 eV', -54.4, 4 * h_level(1), 0.05),
    ('1.1 Bohr radius 0.0529 nm', 0.0529, peak_radius_nm(1), 0.00005),
    ('1.1 13.6 eV from the ground state', 13.6, -h_level(1), 0.01),
    ('1.1 example ΔE 1.890 eV', 1.890, h_level(3) - h_level(2), 0.0005),
    ('1.2 n = 2 splitting ≈ 10.9 GHz', 10.9, (dirac(2, 1.5) - dirac(2, 0.5)) / H_EV / 1e9, 0.05),
    ('1.2 α²/16 factor 5.325 × 10⁻⁵ (as α²)', 5.325e-5, ALPHA ** 2, 5e-9),
    ('1.2 hyperfine 5.87 μeV', 5.87, H_EV * 1420.406e6 * 1e6, 0.005),
    ('2.1 spin angle ≈ 54.7°', 54.7, math.degrees(math.acos(0.5 / math.sqrt(0.75))), 0.05),
    ('2.1 shells hold 2, 8, 18, 32 (32 for n = 4)', 32, len(orbitals(4)), 0),
    ('2.2 p² terms ³P + ¹D + ¹S = 9 + 5 + 1', 15, sum(term_states(S, L) for S, L in terms(1, 2)[0]), 0),
    ('2.3 Moseley prefactor 10.20 eV', 10.20, h_level(2) - h_level(1), 0.005),
    ('2.3 molybdenum ≈ 17.2 keV', 17.2, 41 ** 2 * (h_level(2) - h_level(1)) / 1e3, 0.05),
    ('2.3 (Z − 1)² ≈ 627 for 6.40 keV', 627, 6400 / 10.20, 0.5),
    ('3.1 μ_B B at 1 T is 57.9 μeV', 57.9, MU_B * 1e6, 0.05),
    ('3.1 about 14.0 GHz per tesla', 14.0, MU_B / H_EV / 1e9, 0.05),
    ('3.1 20.1 pm at 1 T for 656.3 nm', 20.1, 656.3 ** 2 * MU_B / HC * 1e3, 0.05),
    ('3.2 4.5 a₀³ from Dalgarno–Lewis', 4.5, polarisability_a03(), 1e-9),
    ('3.2 ⟨2s|z|2p₀⟩ = 3a₀ in magnitude', 3.0, abs(z_2s2p()), 1e-9),
    ('3.2 about 2.3 μeV at 10⁸ V/m', 2.3, 0.5 * 4 * math.pi * EPS0 * 4.5 * (A0_NM * 1e-9) ** 3 * 1e16 / E_CH * 1e6, 0.05),
    ('3.2 1.59 meV at 10⁷ V/m', 1.59, stark_n2_split(1e7) * 1e3, 0.005),
    ('3.2 about 6.3 MV/m for 1 meV', 6.3, root(lambda E: stark_n2_split(E) - 1e-3, 1e5, 1e8) / 1e6, 0.05),
    ('4.1 1.440 eV nm', 1.440, E_CH / (4 * math.pi * EPS0 * 1e-9), 0.0005),
    ('4.1 dipole 3.78 × 10⁻²⁹ C m', 3.78, E_CH * 0.236e-9 * 1e29, 0.005),
    ('4.1 96.485 kJ/mol per eV', 96.485, E_CH * 6.02214076e23 / 1e3, 0.0005),
    ('4.2 ħω ≈ 0.545 eV', 0.545, HW_H2, 0.0005),
    ('4.2 E₀ ≈ 0.2684 eV', 0.2684, E_H2[0], 0.00005),
    ('4.2 force constant 35.8 eV/Å²', 35.8, curvature(morse_V, H2['re']), 0.05),
    ('4.2 D₀ ≈ 432 kJ/mol', 432, (H2['De'] - E_H2[0]) * NA_E, 0.5),
    ('4.2 17 bound levels, v = 0 to 16 (v_max)', 16, morse_count(K_H2, H2['De']) - 1, 0),
    ('5.1 I(CO) = 1.449 × 10⁻⁴⁶ kg m²', 1.449, 6.856 * U_KG * (0.1128e-9) ** 2 * 1e46, 0.0005),
    ('5.1 kT/hc = 208.5 cm⁻¹ at 300 K', 208.5, KB * 300 / (HC * 1e-7), 0.05),
    ('5.1 peak formula √(kT/2hcB) − ½ ≈ 7', 7, round(math.sqrt(208.5 / (2 * 1.932)) - 0.5), 0),
    ('5.2 fundamental 2885.3 cm⁻¹ (formula)', 2885.3, HCL['we'] - 2 * HCL['wexe'], 1e-9),
    ('5.2 overtone 5665.0 cm⁻¹ (formula)', 5665.0, 2 * HCL['we'] - 6 * HCL['wexe'], 1e-9),
    ('5.2 Birge–Sponer 42 360 cm⁻¹', 42360, HCL['we'] ** 2 / (4 * HCL['wexe']), 5),
    ('5.2 grid G(0) matches 1482.25 cm⁻¹', 1482.25, G_HCL[0], 0.005),
    ('6.1 example hν/kT ≈ 9.59', 9.59, HC / 500 / (KB * 3000), 0.005),
    ('6.1 τ(2p) ≈ 1.59 ns', 1.59, 1 / 6.27e8 * 1e9, 0.005),
    ('6.1 ratio ≈ 2.9 × 10⁻⁵ at 10 000 K', 2.9, 4 * math.exp(-10.2 / (KB * 1e4)) * 1e5, 0.05),
    ('6.2 d → p: 9 of 15 pairs (15 total)', 15, 5 * 3, 0),
    ('6.2 H-α Doppler 7.13 × 10⁻⁵', 7.13, doppler_frac(1e4, 1.008) * 1e5, 0.005),
    ('6.2 Lyman-α Doppler about 300 × natural', 300, (C / 121.57e-9 * doppler_frac(300, 1.008)) / (6.27e8 / (2 * math.pi)), 10),
]

SOLVE = {
    ('amp-u1-1-1', 0): (round(-h_level(2), 4), HC / -h_level(2)),
    ('amp-u1-1-2', 0): (1420.406, 2.998e10 / 1420.406e6),  # the game states c = 2.998 × 10¹⁰ cm/s
    ('amp-u2-2-1', 0): (1.0, root(lambda G: sg_deflect_mm(G) - 1, 10, 5000)),
    ('amp-u2-2-2', 0): (10.0, root(lambda A: (lambda e: e[2] - e[1])(so_levels(1, 1, A)) - 10, 0.1, 20)),
    ('amp-u2-2-3', 0): (0.05, HC / 0.05 / 1e3),
    ('amp-u3-3-1', 0): (100.0, 100e-6 / MU_B),
    ('amp-u3-3-2', 0): (2.0, root(lambda E: stark_n2_split(E * 1e6) - 2e-3, 0.1, 50)),
    ('amp-u4-4-1', 0): (round(5.14 - 3.61, 2), root(lambda r: 1.44 / r - 1.53, 0.1, 5)),
    ('amp-u4-4-2', 0): (0.5, root(lambda a: hw_from_curvature(a) - 0.5, 0.5, 3)),
    ('amp-u5-5-1', 0): (115.271, root(lambda r: 2 * rot_B(6.856, r) * C * 100 / 1e9 - 115.271, 0.05, 0.3)),
    ('amp-u5-5-2', 0): (2990.9, HCL['mu'] * U_KG * (2 * math.pi * C * 100 * HCL['we']) ** 2),
    ('amp-u6-6-1', 0): (1.0, root(lambda T: nbar(0.123984 / (KB * T)) - 1, 100, 1e4)),
    ('amp-u6-6-2', 0): (40.0, root(lambda T: 656.3 * doppler_frac(T, 1.008) * 1e3 - 40, 100, 1e5)),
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

LINES = {'Lyman-α (2 → 1)': (2, 1), 'Balmer limit (∞ → 2)': (None, 2), 'H-δ (6 → 2)': (6, 2), 'H-β (4 → 2)': (4, 2), 'H-α (3 → 2)': (3, 2), 'Paschen-α (4 → 3)': (4, 3)}


def lam_of(pair):
    u, l = pair
    return HC / (-h_level(l)) if u is None else line_nm(u, l)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note, reverse=False):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        ok = all((vals[i] > vals[i - 1]) if not reverse else (vals[i] < vals[i - 1]) for i in range(1, len(vals)))
        record(tid, f'order of {len(steps)} items', ok, note)

    def sorts(tid, comp, by_reason, note=''):
        for text, b in L[(tid, 1)]['items']:
            if text in comp:
                if by_reason:
                    reason(tid, f'sort {text}', comp[text] == b)
                else:
                    record(tid, f'sort {text}', comp[text] == b, note)
            else:
                record(tid, f'sort {text} is not covered', False)

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    # 1.1 hydrogen lines by wavelength, from grid levels
    order_is('amp-u1-1-1', lambda s: lam_of(LINES[s]), 'wavelengths from grid levels')
    # 1.2 fine against hyperfine
    sorts('amp-u1-1-2', {
        'Spin–orbit coupling of the electron': 0,
        'The relativistic kinetic-energy correction': 0,
        'The 2P₃/₂–2P₁/₂ splitting of about 10.9 GHz': 0,
        'Electron spin interacting with the proton’s magnetic moment': 1,
        'The 21 cm radio line': 1,
        'F = 1 against F = 0 in the ground state': 1,
    }, True)
    # 2.1 Madelung order
    steps = L[('amp-u2-2-1', 1)]['steps']
    record('amp-u2-2-1', 'filling order equals the n + l, then n, sort', steps == madelung(steps), str(madelung(steps)))
    # 2.2 Hund ground terms from microstates
    p = L[('amp-u2-2-2', 1)]['pairs']
    for left, right in p:
        ne = int(re.search(r'2p(.)', left).group(1).translate(str.maketrans('¹²³⁴⁵', '12345')))
        g = hund_ground(1, ne)
        record('amp-u2-2-2', f'{left} → {right}', g == right, f'computed {g}')
    distinct('amp-u2-2-2')
    # 2.3 Kα order by Moseley
    order_is('amp-u2-2-3', lambda s: (int(re.search(r'Z = (\d+)', s).group(1)) - 1) ** 2 * (h_level(2) - h_level(1)), 'Moseley energies')
    # 3.1 g-factors from matrices
    TERM = {'²S₁/₂': (0, 0.5, 0.5), '²P₁/₂': (1, 0.5, 0.5), '²P₃/₂': (1, 0.5, 1.5), '³P₁': (1, 1, 1), '¹P₁': (1, 0, 1)}
    for left, right in L[('amp-u3-3-1', 1)]['pairs']:
        Lq, S, J = TERM[left]
        g = lande(Lq, S, J)
        num, _, den = right.partition('/')
        val = float(num) / float(den or 1)
        record('amp-u3-3-1', f'{left} → {right}', abs(g - val) < 1e-9, f'computed {g:.6f}')
    distinct('amp-u3-3-1')
    # 3.2 linear or quadratic Stark
    sorts('amp-u3-3-2', {
        'Hydrogen n = 2': 0, 'Hydrogen n = 3': 0,
        'Hydrogen ground state': 1, 'Helium ground state': 1, 'Sodium 3s': 1, 'Lithium 2s': 1,
    }, True)
    # n = 2 really is linear: the Stark eigenvalue doubles when the field doubles
    record('amp-u3-3-2', 'hydrogen n = 2 shift is linear in the field', abs(stark_n2_split(2e7) / stark_n2_split(1e7) - 2) < 1e-12)
    # 4.1 bond types
    sorts('amp-u4-4-1', {
        'Na and Cl in NaCl': 0, 'K and Br in KBr': 0, 'The two atoms of H₂': 1, 'The two atoms of Cl₂': 1,
        'Two water molecules in ice': 2, 'Two argon atoms in Ar₂': 3,
    }, True)
    # 4.2 Morse statements, from the grid levels
    lev = morse_red(K_H2, H2['De'], 17)
    gaps = np.diff(lev)
    comp = {
        'It has a finite number of bound levels': morse_count(K_H2, H2['De']) < 100,
        'Its levels get closer together toward dissociation': bool(np.all(np.diff(gaps) < 0)),
        'D₀ is smaller than D_e': H2['De'] - lev[0] < H2['De'],
        'Near the bottom it behaves like a harmonic oscillator': abs(lev[0] / (HW_H2 / 2) - 1) < 0.02,
        'Its levels are equally spaced all the way up': bool(np.ptp(gaps) < 1e-3),
        'D₀ is larger than D_e': H2['De'] - lev[0] > H2['De'],
    }
    for text, ok in L[('amp-u4-4-2', 1)]['options']:
        record('amp-u4-4-2', f'pick {text}', comp.get(text) == ok, 'from grid levels')
    # 5.1 rotational constants
    MOL = {'H₂ (0.0741 nm)': (0.504, 0.0741), 'HCl (0.1275 nm)': (0.9796, 0.1275), 'CO (0.1128 nm)': (6.856, 0.1128), 'I₂ (0.2666 nm)': (126.904 / 2, 0.2666)}
    order_is('amp-u5-5-1', lambda s: rot_B(*MOL[s]), 'B = h/(8π²cμr²)', reverse=True)
    # 5.2 infrared activity
    sorts('amp-u5-5-2', {
        'The HCl stretch': 0, 'The CO stretch': 0, 'The bend of CO₂': 0,
        'The N₂ stretch': 1, 'The O₂ stretch': 1, 'The symmetric stretch of CO₂': 1,
    }, True)
    # 6.1 Einstein coefficients
    for left, right in L[('amp-u6-6-1', 1)]['pairs']:
        if left == 'A₂₁ / B₂₁':
            # detailed balance: with A/B = 8πhν³/c³ and equal B, rates balance at Boltzmann populations
            nu, T = 3e14, 2500.0
            rho = 8 * math.pi * H_SI * nu ** 3 / C ** 3 / (math.exp(H_SI * nu / (KB * E_CH * T)) - 1)
            A_over_B = 8 * math.pi * H_SI * nu ** 3 / C ** 3
            n2n1 = math.exp(-H_SI * nu / (KB * E_CH * T))
            bal = (rho * n2n1 + A_over_B * n2n1) / rho
            record('amp-u6-6-1', f'{left} → {right}', right == '8πhν³/c³' and abs(bal - 1) < 1e-12, 'detailed balance with Planck ρ')
        else:
            ok = {'Spontaneous emission': 'A₂₁', 'Stimulated emission': 'B₂₁ρ', 'Absorption': 'B₁₂ρ', 'Detailed balance of the B coefficients': 'g₁B₁₂ = g₂B₂₁'}.get(left) == right
            reason('amp-u6-6-1', f'{left} → {right}', ok)
    distinct('amp-u6-6-1')
    # 6.2 dipole-allowed transitions
    LL = {'s': 0, 'p': 1, 'd': 2, 'f': 3}
    for text, ok in L[('amp-u6-6-2', 1)]['options']:
        a, b = re.findall(r'\d([spdf])', text)
        record('amp-u6-6-2', f'pick {text}', (abs(LL[a] - LL[b]) == 1) == ok, 'Δl = ±1')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def morse_fd_py(N, De=4.75, a=1.94, re_=0.741, lo=0.2, hi=3.0):
    K = 1973.27 ** 2 / (2 * 0.504 * 931.494e6)
    h = (hi - lo) / (N + 1)
    r = lo + h * np.arange(1, N + 1)
    d = 2 * K / h ** 2 + De * (1 - np.exp(-a * (r - re_))) ** 2
    e = -K / h ** 2 * np.ones(N - 1)
    return eigh_tridiagonal(d, e, select='i', select_range=(0, 1), eigvals_only=True)


def rot_py(T, B=1.9313, c2=1.4388, N=100000, Jmax=80, minc=10):
    w = [(2 * J + 1) * math.exp(-B * J * (J + 1) * c2 / T) for J in range(Jmax + 1)]
    Z = sum(w)
    rnd = park_miller(1200 + T)
    counts = []
    for x in w:
        mu = N * x / Z
        u = max(next(rnd), 1e-12)
        g = math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * next(rnd))
        counts.append(max(0, math.floor(mu + math.sqrt(mu) * g + 0.5)))
    J = np.array([j for j, n in enumerate(counts) if n >= minc], dtype=float)
    n = np.array([counts[int(j)] for j in J], dtype=float)
    slope, _ = np.polyfit(J * (J + 1), np.log(n / (2 * J + 1)), 1, w=np.sqrt(n))
    return counts, -B * c2 / slope


def ein_py(T, lam_um=10, atoms=1000, dt=0.02, steps=3000, burn=1000):
    x = 1.23984 / lam_um / (8.617e-5 * T)
    nb = 1 / (math.exp(x) - 1)
    up, down = nb * dt, (1 + nb) * dt
    rnd = park_miller(1300 + T)
    state = bytearray(atoms)
    n2 = 0
    series = []
    for s in range(steps):
        for i in range(atoms):
            u = next(rnd)
            if state[i] == 0:
                if u < up:
                    state[i] = 1
                    n2 += 1
            elif u < down:
                state[i] = 0
                n2 -= 1
        if s >= burn:
            series.append(n2)
    m2 = sum(series) / len(series)
    ratio = m2 / (atoms - m2)
    # batch-means standard error of the mean upper population (20 batches of 100 steps)
    b = np.array(series, dtype=float).reshape(20, -1).mean(axis=1)
    se_m2 = b.std(ddof=1) / math.sqrt(len(b))
    se_ratio = se_m2 * atoms / (atoms - m2) ** 2
    return ratio, math.exp(-x), se_ratio, up / down


def practical_checks(pr):
    ex = pr['morseExact']
    hw = HBARC_EV_A * 1.94 * math.sqrt(2 * 4.75 / (0.504 * 931.494e6))
    record('morse-levels', 'exact ħω rebuilt', abs(ex['hw'] - hw) < 1e-12, f"{hw:.10g}")
    E0x = hw / 2 - hw ** 2 / (16 * 4.75)
    record('morse-levels', 'exact E₀ rebuilt', abs(ex['E0'] - E0x) < 1e-12, f'{E0x:.10g}')
    record('morse-levels', 'exact E₀ agrees with a fine Richardson grid', abs(ex['E0'] - morse_red(hw ** 2 / 19, 4.75, 1)[0]) < 1e-6)
    errs = []
    for row in pr['morse']:
        e0, e1 = morse_fd_py(row['n'])
        record('morse-levels', f"N = {row['n']}: E₀ rebuilt", abs(e0 - row['E0']) < 1e-9, f"app {row['E0']:.10f} vs {e0:.10f}")
        record('morse-levels', f"N = {row['n']}: E₁ rebuilt", abs(e1 - row['E1']) < 1e-9, f"app {row['E1']:.10f} vs {e1:.10f}")
        errs.append(abs(e0 - E0x))
    for i in range(1, len(errs)):
        q = errs[i - 1] / errs[i]
        record('morse-levels', f'error falls about fourfold, step {i}', 3.5 < q < 4.5, f'ratio {q:.3f}')
    prev = -1
    for row in pr['rot']:
        counts, Tf = rot_py(row['t'])
        record('rotational-thermometry', f"T = {row['t']}: seeded counts reproduced", counts == row['counts'])
        record('rotational-thermometry', f"T = {row['t']}: weighted fit rebuilt", abs(Tf - row['Tfit']) < 1e-9 * row['t'], f"app {row['Tfit']:.9g} vs {Tf:.9g}")
        z = (row['ratio'] - 1) / row['relSe']
        record('rotational-thermometry', f"T = {row['t']}: within 3 standard errors of the truth", abs(z) < 3, f'z = {z:.2f}')
        pk = int(np.argmax(counts))
        record('rotational-thermometry', f"T = {row['t']}: brightest line moves up", pk == row['peak'] and pk > prev, f'J = {pk}')
        prev = pk
    for row in pr['ein']:
        ratio, boltz, se, stat = ein_py(row['t'])
        record('einstein-rates', f"T = {row['t']}: seeded simulation reproduced", abs(ratio - row['ratio']) < 1e-12, f"app {row['ratio']:.10g} vs {ratio:.10g}")
        record('einstein-rates', f"T = {row['t']}: step rates have the Boltzmann stationary ratio", abs(stat - boltz) < 1e-12 * max(1, boltz), f'{stat:.8g}')
        z = (ratio - boltz) / se
        record('einstein-rates', f"T = {row['t']}: within 3 batch-mean errors of e^(−hν/kT)", abs(z) < 3, f'z = {z:.2f}')
        record('einstein-rates', f"T = {row['t']}: no inversion", ratio < 1)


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
