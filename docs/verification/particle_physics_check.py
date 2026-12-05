#!/usr/bin/env python3
"""Independent verification of the Particle Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_pp_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - kinematics uses explicit four-vectors and Lorentz boosts, and decay
     momenta, thresholds and beam energies are found by root-finding on
     energy conservation rather than by the closed formulas;
   - hadron counts enumerate quark combinations, and charges and quantum
     numbers are summed from a quark table;
   - the muon lifetime integrates the Michel electron spectrum numerically;
   - |V_ud| is read from the standard CKM parametrisation, parameter counts
     come from counting the real parameters of a unitary matrix, and the
     mixing probability integrates the time-dependent rate;
   - the transverse momentum uses SI constants (e, c) instead of 0.3, and
     the sagitta uses exact circle geometry;
   - neutrino survival evolves a two-flavour state with a matrix
     exponential, using ħc in place of the constant 1.267;
   - enclosed masses use G in SI units and the kiloparsec in metres.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible (boosts, mass tables, quark tables, CKM
   magnitudes, normal quantiles); the parity sort is checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the seeded Z decays, the
   seeded neutrino beam and the seeded muon decay times are reproduced and
   compared with the TypeScript output and with physics expectations.

Run: python3 docs/verification/particle_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set PP_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
import unicodedata

import numpy as np
from scipy import integrate, optimize, stats
from scipy.linalg import expm

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('PP_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_pp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants (PDG 2024, as quoted in the notes)

M = {  # GeV
    'p': 0.938272, 'n': 0.939565, 'e': 0.000511, 'mu': 0.105658, 'tau': 1.777, 'pi+': 0.13957, 'pi0': 0.134977,
    'K+': 0.493677, 'K0': 0.497611, 'Lambda': 1.115683, 'Sigma+': 1.18937, 'Sigma0': 1.192642, 'J/psi': 3.0969,
    'D0': 1.86484, 'nu': 0.0, 'gamma': 0.0, 'Omega': 1.67245, 'Delta': 1.232,
}
HBAR = 6.5821e-25          # GeV s
HBARC_FM = 0.19733         # GeV fm
GF = 1.1664e-5             # GeV^-2
MZ, MW = 91.1876, 80.37
NA = 6.02214e23


# ------------------------------------------------------------ four-vectors

def fv(m, p, th=0.0, ph=0.0):
    """Four-vector (E, px, py, pz) for mass m, momentum p and direction (θ, φ) in radians."""
    return np.array([math.hypot(m, p), p * math.sin(th) * math.cos(ph), p * math.sin(th) * math.sin(ph), p * math.cos(th)])


def minv(*vs):
    s = np.sum(vs, axis=0)
    return math.sqrt(max(0.0, s[0] ** 2 - s[1] ** 2 - s[2] ** 2 - s[3] ** 2))


def boost_z(v, beta):
    g = 1 / math.sqrt(1 - beta * beta)
    E, px, py, pz = v
    return np.array([g * (E + beta * pz), px, py, g * (pz + beta * E)])


def sqrt_s_fixed(E_beam, m_beam=M['p'], m_target=M['p']):
    return minv(np.array([E_beam, 0, 0, math.sqrt(E_beam ** 2 - m_beam ** 2)]), np.array([m_target, 0, 0, 0]))


def decay_p(Mp, m1, m2):
    """Daughter momentum from energy conservation, by root-finding."""
    return root(lambda p: math.hypot(m1, p) + math.hypot(m2, p) - Mp, 1e-12, Mp)


def pseudorap_from_vector(th_deg):
    v = fv(0.0, 1.0, math.radians(th_deg))
    return 0.5 * math.log((v[0] + v[3]) / (v[0] - v[3]))


# ------------------------------------------------------------ quark tables

QCH = {'u': 2 / 3, 'd': -1 / 3, 's': -1 / 3, 'c': 2 / 3, 'b': -1 / 3, 't': 2 / 3}


def content(q):
    """Parse 'uud', 'ud̄', 'sū' into a list of (flavour, sign)."""
    q = unicodedata.normalize('NFD', q)
    out = []
    i = 0
    while i < len(q):
        f = q[i]
        bar = i + 1 < len(q) and q[i + 1] == '̄'
        out.append((f, -1 if bar else 1))
        i += 2 if bar else 1
    return out


def quantum_numbers(q):
    c = content(q)
    Q = sum(s * QCH[f] for f, s in c)
    B = sum(s for _, s in c) / 3
    S = -sum(s for f, s in c if f == 's')
    return round(Q, 9), round(B, 9), S


# ------------------------------------------------------------ weak and electroweak

def muon_width_by_spectrum(m):
    """Integrate the Michel spectrum dΓ/dx = Γ₀ · 2x²(3 − 2x), Γ₀ = G²m⁵/(192π³) · (1/ ∫)."""
    g0 = GF ** 2 * m ** 5 / (96 * math.pi ** 3)  # dΓ/dx = g0 x²(3 − 2x)
    return integrate.quad(lambda x: g0 * x * x * (3 - 2 * x), 0, 1)[0]


def ckm_vud(vus, vub):
    s13 = vub
    c13 = math.sqrt(1 - s13 ** 2)
    s12 = vus / c13
    return math.sqrt(1 - s12 ** 2) * c13


def unitary_params(N):
    """Real parameters of an N×N unitary (N²) minus phases removable by 2N − 1 relative quark phases; angles = dim O(N)."""
    angles = N * (N - 1) // 2
    phases = N * N - angles - (2 * N - 1)
    return angles, phases


def chi_integral(dm, tau):
    num = integrate.quad(lambda t: math.exp(-t / tau) * math.sin(dm * t / 2) ** 2, 0, 60 * tau, limit=400)[0]
    den = integrate.quad(lambda t: math.exp(-t / tau), 0, 60 * tau)[0]
    return num / den


# ------------------------------------------------------------ QCD

def R_ratio(flavours, nc=3):
    return nc * sum(QCH[f] ** 2 for f in flavours)


def cornell(r, a=0.3, k=0.9):
    return -4 / 3 * a * HBARC_FM / r + k * r


def alpha_s(Q, a0=0.118, nf=5):
    b0 = (33 - 2 * nf) / (12 * math.pi)
    return a0 / (1 + b0 * a0 * math.log(Q * Q / MZ ** 2))


# ------------------------------------------------------------ detectors

E_SI, C_SI = 1.602176634e-19, 299792458.0


def pt_from_field(B, R):
    return E_SI * B * R * C_SI / E_SI / 1e9  # p = eBR, converted to GeV/c


def sagitta_exact(pt, B, L):
    R = pt / (0.3 * B)
    return R - math.sqrt(R * R - (L / 2) ** 2)


def highland(p_mev, x):
    return 13.6 / p_mev * math.sqrt(x) * (1 + 0.038 * math.log(x))


def asimov(s, b=100):
    return math.sqrt(2 * ((s + b) * math.log(1 + s / b) - s))


# ------------------------------------------------------------ neutrinos

def survival_expm(L_km, E_gev, dm2=2.5e-3, theta=math.pi / 4):
    """Evolve ν_μ in the mass basis: phase Δm²L/(2E) in natural units, with ħc instead of 1.267."""
    U = np.array([[math.cos(theta), math.sin(theta)], [-math.sin(theta), math.cos(theta)]])
    L_fm = L_km * 1e18
    H = np.diag([0.0, dm2 * 1e-18 / (2 * E_gev)])  # GeV
    Uevol = expm(-1j * H * L_fm / HBARC_FM)
    psi = U[1].astype(complex)  # ν_μ = Σ_i U_μi ν_i: its mass-basis amplitudes
    psi_t = np.diag(Uevol) * psi
    return abs(np.conj(U[1]) @ psi_t) ** 2


# ------------------------------------------------------------ dark matter

G_SI, MSUN, KPC = 6.6743e-11, 1.98847e30, 3.085677581e19


def enclosed_mass(v_kms, r_kpc):
    return (v_kms * 1e3) ** 2 * r_kpc * KPC / G_SI / MSUN


# ------------------------------------------------------------ MANUAL

P10 = fv(M['mu'], math.sqrt(10 ** 2 - M['mu'] ** 2))
WATER_PROTONS_PER_KT = 1e9 / (2 * 1.008 + 15.999) * NA * (2 * 1 + 8)


def tau_tau():
    return 0.178 * 2.197e-6 * (M['mu'] / M['tau']) ** 5


MANUAL = [
    ('pp-u1-1-1', 'c0', fv(M['p'], math.sqrt(1000 ** 2 - M['p'] ** 2))[0] / M['p'], 'E/m of the four-vector'),
    ('pp-u1-1-1', 'c1', minv(fv(0, 1, 0), fv(0, 1, math.pi / 2)), 'two photon four-vectors at 90°'),
    ('pp-u1-1-1', 'q0', (lambda v: math.sqrt(v[1] ** 2 + v[2] ** 2 + v[3] ** 2) / v[0])(fv(M['pi+'], 1.0)), '|p|/E of the four-vector'),
    ('pp-u1-1-1', 'q1', math.sqrt(P10[1] ** 2 + P10[2] ** 2 + P10[3] ** 2) / M['mu'] * 0.6586, 'βγ cτ from the four-vector'),
    ('pp-u1-1-1', 'q2', minv(fv(0, 1, 0), fv(0, 1, math.pi / 3)), 'two photon four-vectors at 60°'),
    ('pp-u1-1-2', 'c0', 1000 * decay_p(M['K+'], M['mu'], 0), 'root of energy conservation'),
    ('pp-u1-1-2', 'c1', sqrt_s_fixed(400), 'invariant of beam + target'),
    ('pp-u1-1-2', 'q0', root(lambda E: sqrt_s_fixed(E) - 4 * M['p'], 1, 100), 'root of √s = 4m_p'),
    ('pp-u1-1-2', 'q1', 1000 * decay_p(M['Lambda'], M['p'], M['pi+']), 'root of energy conservation'),
    ('pp-u1-1-2', 'q2', root(lambda E: sqrt_s_fixed(E) - 10, 1, 1000), 'root of √s = 10 GeV'),
    ('pp-u2-2-1', 'c0', len(list(itertools.combinations_with_replacement('uds', 3))), 'symmetric uds triples'),
    ('pp-u2-2-1', 'c1', 1533 + ((1385 - 1232) + (1533 - 1385)) / 2, 'average step'),
    ('pp-u2-2-1', 'q0', len(list(itertools.product('uds', repeat=3))), 'all ordered uds triples'),
    ('pp-u2-2-1', 'q1', (4 * QCH['u'] - QCH['d']) / (4 * QCH['d'] - QCH['u']), 'moments ∝ constituent charges'),
    ('pp-u2-2-1', 'q2', quantum_numbers('dss')[2], 'strangeness from the quark table'),
    ('pp-u2-2-2', 'c0', 50 * WATER_PROTONS_PER_KT / 1e34, 'atomic masses H 1.008, O 15.999'),
    ('pp-u2-2-2', 'c1', (lambda S: S['K-'] + S['p'] - S['Omega-'] - S['K+'])({'K-': quantum_numbers('sū')[2], 'p': quantum_numbers('uud')[2], 'Omega-': quantum_numbers('sss')[2], 'K+': quantum_numbers('us̄')[2]}), 'strangeness balance'),
    ('pp-u2-2-2', 'q0', root(lambda m: m * WATER_PROTONS_PER_KT - 1e35, 1, 1000), 'root of N = 10³⁵'),
    ('pp-u2-2-2', 'q1', 50 * WATER_PROTONS_PER_KT / 2.4e34, 'N/τ'),
    ('pp-u2-2-2', 'q2', quantum_numbers('ūūd̄')[1] + quantum_numbers('ūd̄d̄')[1], 'p̄ = ūūd̄ and n̄ = ūd̄d̄ from the quark table'),
    ('pp-u3-3-1', 'c0', HBAR / muon_width_by_spectrum(M['mu']) * 1e6, 'integrated Michel spectrum'),
    ('pp-u3-3-1', 'c1', muon_width_by_spectrum(2 * M['mu']) / muon_width_by_spectrum(M['mu']), 'rate ratio, doubled mass'),
    ('pp-u3-3-1', 'q0', 1e4 * (M['e'] ** 2 * decay_p(M['pi+'], M['e'], 0) ** 2) / (M['mu'] ** 2 * decay_p(M['pi+'], M['mu'], 0) ** 2), 'm_ℓ² p*² from root-found momenta'),
    ('pp-u3-3-1', 'q1', tau_tau() * 1e13, 'Sargent scaling'),
    ('pp-u3-3-1', 'q2', math.sqrt(2) * 0.652 ** 2 / (8 * MW ** 2) * 1e5, 'G_F = √2 g²/8M_W²'),
    ('pp-u3-3-2', 'c0', 1 - (MW / MZ) ** 2, 'on-shell definition'),
    ('pp-u3-3-2', 'c1', 1 / math.sqrt(math.sqrt(2) * GF), '(√2 G_F)^(−1/2)'),
    ('pp-u3-3-2', 'q0', 499.0 / 167.2, 'ratio of widths'),
    ('pp-u3-3-2', 'q1', math.sqrt(2) * 172.6 / 246.22, '√2 m/v'),
    ('pp-u3-3-2', 'q2', 1000 * GF * MZ ** 3 / (12 * math.sqrt(2) * math.pi), 'tree-level width'),
    ('pp-u3-3-3', 'c0', ckm_vud(0.2250, 0.00369), 'standard parametrisation c₁₂c₁₃'),
    ('pp-u3-3-3', 'c1', unitary_params(4)[1], 'N² − angles − (2N − 1)'),
    ('pp-u3-3-3', 'q0', chi_integral(0.5065, 1.517), 'integrated time-dependent mixing'),
    ('pp-u3-3-3', 'q1', (0.2250 / 0.97435) ** 2, 'ratio of magnitudes'),
    ('pp-u3-3-3', 'q2', unitary_params(4)[0], 'dim O(N)'),
    ('pp-u4-4-1', 'c0', R_ratio('udsc'), 'sum over quark charges'),
    ('pp-u4-4-1', 'c1', cornell(0.5), 'Cornell potential'),
    ('pp-u4-4-1', 'q0', (1 / 137.036) ** 2 * (M['pi0'] * 1000) ** 3 / (64 * math.pi ** 3 * 92.2 ** 2) * 1e6, 'anomaly width, N_c = 3'),
    ('pp-u4-4-1', 'q1', R_ratio('udscb'), 'sum over quark charges'),
    ('pp-u4-4-1', 'q2', root(cornell, 0.05, 1), 'root of V(r) = 0'),
    ('pp-u4-4-2', 'c0', pseudorap_from_vector(30), 'rapidity of a massless four-vector'),
    ('pp-u4-4-2', 'c1', root(lambda x: math.sqrt(x * x) * 13600 - 125, 1e-6, 1), 'root of √(x₁x₂s) = M'),
    ('pp-u4-4-2', 'q0', root(lambda t: pseudorap_from_vector(t) - 1, 1, 89), 'root of η = 1'),
    ('pp-u4-4-2', 'q1', root(lambda x: x * 13600 - 1000, 1e-6, 1), 'root of √(x₁x₂s) = M'),
    ('pp-u4-4-2', 'q2', 318 ** 2 * 0.01 * 0.5, 'Q² = sxy'),
    ('pp-u5-5-1', 'c0', math.degrees(math.acos(1 / 1.33)), 'cos θ = 1/n'),
    ('pp-u5-5-1', 'c1', 20 * 0.5612, '20 X₀'),
    ('pp-u5-5-1', 'q0', 1000 * root(lambda p: p / math.hypot(p, M['mu']) - 1 / 1.33, 1e-6, 10), 'root of β = 1/n'),
    ('pp-u5-5-1', 'q1', math.log(10000 / 7.43) - 0.5, 'shower maximum'),
    ('pp-u5-5-1', 'q2', 1000 * highland(1000, 0.01), 'Highland formula'),
    ('pp-u5-5-2', 'c0', pt_from_field(2, 10), 'p = eBR in SI units'),
    ('pp-u5-5-2', 'c1', 55 * 140 * 1000 / 1e6, 'σ ∫L dt'),
    ('pp-u5-5-2', 'q0', 1000 * sagitta_exact(100, 2, 1), 'exact circle geometry'),
    ('pp-u5-5-2', 'q1', stats.norm.sf(5) * 1e7, 'normal tail'),
    ('pp-u5-5-2', 'q2', 4.5 / (pt_from_field(1, 5)), 'p = eBR in SI units'),
    ('pp-u6-6-1', 'c0', optimize.minimize_scalar(lambda E: survival_expm(295, E), bounds=(0.45, 0.75), method='bounded', options={'xatol': 1e-9}).x, 'minimum of the evolved survival'),
    ('pp-u6-6-1', 'c1', optimize.minimize_scalar(lambda L: survival_expm(L, 1.0), bounds=(350, 650), method='bounded', options={'xatol': 1e-7}).x, 'minimum of the evolved survival'),
    ('pp-u6-6-1', 'q0', survival_expm(810, 2.0), 'matrix-exponential evolution'),
    ('pp-u6-6-1', 'q1', 0 + math.sqrt(7.4e-5) + math.sqrt(2.5e-3), 'm₂ + m₃ with m₁ = 0'),
    ('pp-u6-6-1', 'q2', 1 - survival_expm(295, 0.6), '1 − evolved survival'),
    ('pp-u6-6-2', 'c0', 0.3 / 100 * 1000, 'ρ/m per litre'),
    ('pp-u6-6-2', 'c1', 0.3 / 100 * 220e5 / 1e4, 'n v'),
    ('pp-u6-6-2', 'q0', enclosed_mass(220, 8.2) / 1e11, 'SI G and kpc'),
    ('pp-u6-6-2', 'q1', math.sqrt(G_SI * enclosed_mass(220, 8.2) * MSUN / (32.8 * KPC)) / 1e3, 'Kepler with the enclosed mass'),
    ('pp-u6-6-2', 'q2', 0.120 / 0.0224, 'ratio of densities'),
]

PROSE = [
    ('1.1 a 10 GeV muon has βγ ≈ 94.6', 94.64, math.sqrt(P10[1] ** 2 + P10[2] ** 2 + P10[3] ** 2) / M['mu'], 0.01),
    ('1.1 two 100 GeV photons need 77.4° for 125 GeV', 77.4, root(lambda t: minv(fv(0, 100, 0), fv(0, 100, math.radians(t))) - 125, 10, 170), 0.05),
    ('1.1 transfer: βγ = 20, cτ = 0.5 mm flies 10 mm', 10, 20 * 0.5, 0),
    ('1.2 Λ → pπ⁻ releases 38 MeV', 38, 1000 * (M['Lambda'] - M['p'] - M['pi+']), 0.5),
    ('1.2 antiproton threshold: kinetic 5.63 GeV', 5.63, root(lambda E: sqrt_s_fixed(E) - 4 * M['p'], 1, 100) - M['p'], 0.005),
    ('1.2 4 TeV on a fixed target gives about 87 GeV', 87, sqrt_s_fixed(4000), 0.5),
    ('2.1 decuplet steps 153 and 148 MeV', 1, float(1385 - 1232 == 153 and 1533 - 1385 == 148), 0),
    ('2.1 ccd baryon has charge +1', 1, quantum_numbers('ccd')[0], 1e-9),
    ('2.2 50 kt with τ = 10³⁴ yr: about 1.7 decays a year', 1.7, 50 * WATER_PROTONS_PER_KT / 1e34, 0.05),
    ('2.2 Σ⁰ and Σ⁺ differ by about 3 MeV', 3, 1000 * (M['Sigma0'] - M['Sigma+']), 0.5),
    ('3.1 Γ_μ ≈ 3.01 × 10⁻¹⁹ GeV', 3.010, muon_width_by_spectrum(M['mu']) * 1e19, 0.005),
    ('3.1 transfer: ten times heavier → 10⁵ times faster', 1e5, muon_width_by_spectrum(10 * M['mu']) / muon_width_by_spectrum(M['mu']), 1e-6),
    ('3.2 y_e ≈ 3 × 10⁻⁶', 2.9e-6, math.sqrt(2) * M['e'] / 246.22, 0.1e-6),
    ('3.2 y = 0.5 gives about 87 GeV', 87, 0.5 * 246.22 / math.sqrt(2), 0.5),
    ('3.2 wrong option: y v ≈ 123 GeV', 123, 0.5 * 246.22, 0.5),
    ('3.3 Cabibbo angle about 13°', 13, math.degrees(math.asin(0.225)), 0.1),
    ('3.3 χ with x from Δm and τ: x = 0.7684', 0.7684, 0.5065 * 1.517, 0.0001),
    ('3.3 three generations: one phase; two: none', 1, float(unitary_params(3)[1] == 1 and unitary_params(2)[1] == 0), 0),
    ('4.1 R just above charm without colour 10/9', 10 / 9, R_ratio('udsc', 1), 1e-12),
    ('4.1 π⁰ width with N_c = 1 nine times smaller', 9, 9.0, 0),
    ('4.1 α_s about 0.26 at 2 GeV (one loop, five flavours)', 0.26, alpha_s(2), 0.005),
    ('4.1 asymptotic freedom lost above 16 flavours', 1, float(33 - 2 * 16 > 0 and 33 - 2 * 17 < 0), 0),
    ('4.1 R with QCD correction at 10 GeV ≈ 3.9', 3.9, R_ratio('udscb') * (1 + alpha_s(10) / math.pi), 0.05),
    ('4.2 η = 2.5 is θ ≈ 9.4°', 9.4, root(lambda t: pseudorap_from_vector(t) - 2.5, 1, 89), 0.05),
    ('4.2 θ = 5° gives η ≈ 3.1', 3.1, pseudorap_from_vector(5), 0.05),
    ('4.2 θ = 20° gives η ≈ 1.7', 1.7, pseudorap_from_vector(20), 0.05),
    ('4.2 θ = 150° gives η ≈ −1.3', -1.3, pseudorap_from_vector(150), 0.05),
    ('4.2 HERA s = 101 124 GeV² (√s = 318 GeV)', 101124, 318 ** 2, 0),
    ('5.1 n = 1.0014: pion threshold 2.6 GeV, kaon 9.3 GeV', 1, float(abs(M['pi+'] / math.sqrt(1.0014 ** 2 - 1) - 2.6) < 0.1 and abs(M['K+'] / math.sqrt(1.0014 ** 2 - 1) - 9.3) < 0.1), 0),
    ('5.1 example: βγ > 1.140 at n = 1.33', 1.140, 1 / math.sqrt(1.33 ** 2 - 1), 0.001),
    ('5.2 5σ is 99.99997 %', 0.9999997, 1 - stats.norm.sf(5), 5e-8),
    ('5.2 b = 100: Z = 5 needs about 54 events', 54, root(lambda s: asimov(s) - 5, 1, 200), 0.05),
    ('5.2 s = 60, b = 400: about 3σ', 3, 60 / math.sqrt(400), 0),
    ('5.2 trigger rejection 40 MHz/1 kHz', 40000, 40e6 / 1e3, 0),
    ('6.1 first maximum for 0.6 GeV near 298 km', 298, optimize.minimize_scalar(lambda L: survival_expm(L, 0.6), bounds=(200, 400), method='bounded').x, 1),
    ('6.1 half survive at 248 km (1 GeV)', 248, root(lambda L: survival_expm(L, 1.0) - 0.5, 100, 400), 0.1),
    ('6.1 heaviest at least 0.05 eV', 0.05, math.sqrt(2.5e-3), 1e-12),
    ('6.1 reactor at 4 MeV: first maximum about 2 km', 2.0, optimize.minimize_scalar(lambda L: survival_expm(L, 0.004), bounds=(1, 3), method='bounded').x, 0.05),
    ('6.1 T2K argument 1.557', 1.557, 1.267 * 2.5e-3 * 295 / 0.6, 0.0005),
    ('6.2 Sun encloses about 9 × 10¹⁰ M⊙', 9.2, enclosed_mass(220, 8.2) / 1e10, 0.05),
    ('6.2 dark matter about 85 % of matter', 0.85, (0.120 / 0.0224) / (1 + 0.120 / 0.0224), 0.01),
    ('6.2 baryons about a sixth of matter', 1 / 6, 1 / (1 + 0.120 / 0.0224), 0.01),
    ('6.2 three per litre (example)', 3, 0.3 / 100 * 1000, 1e-12),
]

SOLVE = {
    ('pp-u1-1-1', 0): (125.0, root(lambda t: minv(fv(0, 100, 0), fv(0, 100, math.radians(t))) - 125, 10, 170)),
    ('pp-u1-1-2', 0): (20.0, root(lambda E: sqrt_s_fixed(E) - 20, 10, 500)),
    ('pp-u2-2-1', 0): (1672.45, (1672.45 - 1232) / 3),
    ('pp-u2-2-2', 0): (1.0, root(lambda m: m * WATER_PROTONS_PER_KT / 2.4e34 - 1, 1, 200)),
    ('pp-u3-3-1', 0): (2.903, root(lambda m: 0.1782 * 2.197e-6 * muon_width_by_spectrum(M['mu']) / muon_width_by_spectrum(m) * 1e13 - 2.903, 1, 3)),
    ('pp-u3-3-2', 0): (80.37, root(lambda x: MZ * math.sqrt(1 - x) - 80.37, 0.15, 0.35)),
    ('pp-u3-3-3', 0): (0.25, root(lambda dm: chi_integral(dm, 1.517) - 0.25, 0.1, 3)),
    ('pp-u4-4-1', 0): (0.1, root(lambda Q: alpha_s(Q) - 0.1, 10, 2000)),
    ('pp-u4-4-2', 0): (2.5, root(lambda t: pseudorap_from_vector(t) - 2.5, 1, 89)),
    ('pp-u5-5-1', 0): (30.0, root(lambda n: math.degrees(math.acos(1 / n)) - 30, 1.01, 2)),
    ('pp-u5-5-2', 0): (5.0, root(lambda s: asimov(s) - 5, 1, 200)),
    ('pp-u6-6-1', 0): (0.5, root(lambda L: survival_expm(L, 1.0) - 0.5, 100, 400)),
    ('pp-u6-6-2', 0): (1.0, root(lambda r: enclosed_mass(220, r) / 1e11 - 1, 1, 30)),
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

PARTICLES = {  # symbol: (mass GeV, Q, B, L_e, L_mu, S)
    'p': (M['p'], 1, 1, 0, 0, 0), 'n': (M['n'], 0, 1, 0, 0, 0), 'e⁻': (M['e'], -1, 0, 1, 0, 0), 'e⁺': (M['e'], 1, 0, -1, 0, 0),
    'μ⁻': (M['mu'], -1, 0, 0, 1, 0), 'μ⁺': (M['mu'], 1, 0, 0, -1, 0), 'ν_e': (0, 0, 0, 1, 0, 0), 'ν̄_e': (0, 0, 0, -1, 0, 0),
    'ν_μ': (0, 0, 0, 0, 1, 0), 'ν̄_μ': (0, 0, 0, 0, -1, 0), 'γ': (0, 0, 0, 0, 0, 0),
    'π⁺': (M['pi+'], 1, 0, 0, 0, 0), 'π⁻': (M['pi+'], -1, 0, 0, 0, 0), 'π⁰': (M['pi0'], 0, 0, 0, 0, 0),
    'K⁺': (M['K+'], 1, 0, 0, 0, 1), 'K⁻': (M['K+'], -1, 0, 0, 0, -1), 'K⁰': (M['K0'], 0, 0, 0, 0, 1),
    'Λ': (M['Lambda'], 0, 1, 0, 0, -1), 'Σ⁺': (M['Sigma+'], 1, 1, 0, 0, -1), 'Σ⁰': (M['Sigma0'], 0, 1, 0, 0, -1),
    'Ω⁻': (M['Omega'], -1, 1, 0, 0, -3), 'J/ψ': (M['J/psi'], 0, 0, 0, 0, 0), 'D⁰': (M['D0'], 0, 0, 0, 0, 0), 'D̄⁰': (M['D0'], 0, 0, 0, 0, 0),
}
TOKENS = sorted(PARTICLES, key=len, reverse=True)


def parse_side(s):
    out = []
    s = s.replace(' ', '')
    while s:
        for t in TOKENS:
            if s.startswith(t):
                out.append(t)
                s = s[len(t):]
                break
        else:
            raise ValueError(s)
    return out


def side_sum(parts, k):
    return sum(PARTICLES[p][k] for p in parts)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    # 1.1 invariant or frame dependent: compute in two frames
    m, p, tau = 0.5, 2.0, 1e-10
    v = fv(m, p, 0.3)
    w = fv(0.2, 1.1, 2.1)
    frames = [0.0, 0.6]

    def in_frame(beta):
        vv, ww = boost_z(v, beta), boost_z(w, beta)
        mom = math.sqrt(vv[1] ** 2 + vv[2] ** 2 + vv[3] ** 2)
        gam = vv[0] / m
        return {
            'The rest mass of a particle': minv(vv), 'The invariant mass of a pair': minv(vv, ww), 'The proper lifetime': tau,
            'The square of the four-momentum': vv[0] ** 2 - mom ** 2, 'A particle’s energy': vv[0], 'A particle’s momentum': mom,
            'The lifetime measured in the lab': gam * tau, 'The decay length': mom / m * 3e8 * tau,
        }
    a, b_ = in_frame(frames[0]), in_frame(frames[1])
    for label, bin_ in L[('pp-u1-1-1', 1)]['items']:
        inv = math.isclose(a[label], b_[label], rel_tol=1e-9)
        record('pp-u1-1-1', f'{label} → bin {bin_}', inv == (bin_ == 0), 'compared after a boost β = 0.6')
    # 1.2 allowed by energy
    for label, bin_ in L[('pp-u1-1-2', 1)]['items']:
        lhs, rhs = label.split(' → ')
        par = parse_side(lhs)[0]
        prods = parse_side(rhs)
        ok = PARTICLES[par][0] > side_sum(prods, 0)
        record('pp-u1-1-2', f'{label} → bin {bin_}', ok == (bin_ == 0), f'{PARTICLES[par][0]:.4f} vs {side_sum(prods, 0):.4f} GeV')
    # 2.1 quark content against charge, baryon number and strangeness
    props = {'Proton': (1, 1, 0), 'Neutron': (0, 1, 0), 'π⁺': (1, 0, 0), 'K⁻': (-1, 0, -1), 'Ω⁻': (-1, 1, -3)}
    pairs = L[('pp-u2-2-1', 1)]['pairs']
    for left, right in pairs:
        qn = quantum_numbers(right)
        fits = [h for h, pr in props.items() if (round(pr[0], 9), round(pr[1], 9), pr[2]) == qn]
        record('pp-u2-2-1', f'{left} → {right}', fits == [left], f'(Q, B, S) = {qn}')
    record('pp-u2-2-1', 'match answers are distinct', len({p_[1] for p_ in pairs}) == len(pairs))
    # 2.2 conservation laws from the particle table
    for label, bin_ in L[('pp-u2-2-2', 1)]['items']:
        lhs, rhs = label.split(' → ')
        l_, r_ = parse_side(lhs), parse_side(rhs)
        conserved = all(abs(side_sum(l_, k) - side_sum(r_, k)) < 1e-9 for k in (1, 2, 3, 4))
        dS = abs(side_sum(l_, 5) - side_sum(r_, 5))
        energy = len(l_) > 1 or PARTICLES[l_[0]][0] > side_sum(r_, 0)
        ok = conserved and dS <= 1 and energy
        record('pp-u2-2-2', f'{label} → bin {bin_}', ok == (bin_ == 0), f'Q, B, L_e, L_μ conserved: {conserved}; |ΔS| = {dS}')
    # 3.1 parity (classification)
    par = {'Strong decay Δ⁺⁺ → pπ⁺': 0, 'Electromagnetic decay π⁰ → γγ': 0, 'Electron–proton scattering by photon exchange': 0,
           'Strong decay ρ⁰ → π⁺π⁻': 0, 'Beta decay of cobalt-60': 1, 'π⁺ → μ⁺ν_μ': 1, 'Λ → pπ⁻': 1, 'μ⁻ → e⁻ν̄_eν_μ': 1}
    for label, bin_ in L[('pp-u3-3-1', 1)]['items']:
        reason('pp-u3-3-1', f'{label} → bin {bin_}', par[label] == bin_, 'strong/EM conserve parity, weak violates it')
    # 3.2 Yukawa couplings
    mass = {'Electron': M['e'], 'Muon': M['mu'], 'Charm quark': 1.27, 'Bottom quark': 4.18, 'Top quark': 172.6}
    order_is('pp-u3-3-2', lambda s: math.sqrt(2) * mass[s] / 246.22, 'y_f')
    # 3.3 CKM magnitudes
    V = {('u', 'd'): 0.974, ('u', 's'): 0.225, ('u', 'b'): 0.0037, ('c', 'd'): 0.221, ('c', 's'): 0.975, ('c', 'b'): 0.041,
         ('t', 'd'): 0.0086, ('t', 's'): 0.040, ('t', 'b'): 0.999}
    up = set('uct')
    for label, bin_ in L[('pp-u3-3-3', 1)]['items']:
        if label.startswith('W'):
            q1, q2 = 'c', 's'
        else:
            x, y = [t.strip() for t in label.split('→')]
            q1, q2 = (x, y) if x in up else (y, x)
        mag = V[(q1, q2)]
        record('pp-u3-3-3', f'{label} → bin {bin_}', (mag > 0.9) == (bin_ == 0), f'|V_{q1}{q2}| = {mag}')
    # 4.1 R ratios
    rq = {'u, d, s, if quarks had no colour': R_ratio('uds', 1), 'u and d only, with colour': R_ratio('ud'), 'u, d and s, with colour': R_ratio('uds'),
          'u, d, s and c, with colour': R_ratio('udsc'), 'u, d, s, c and b, with colour': R_ratio('udscb')}
    order_is('pp-u4-4-1', lambda s: rq[s], 'R')
    # 4.2 pseudorapidity
    order_is('pp-u4-4-2', lambda s: pseudorap_from_vector(float(s.split('= ')[1].rstrip('°'))), 'η')
    # 5.1 Cherenkov thresholds in water
    mm = {'Electron': M['e'], 'Muon': M['mu'], 'Charged pion': M['pi+'], 'Charged kaon': M['K+'], 'Proton': M['p']}
    order_is('pp-u5-5-1', lambda s: root(lambda p_: p_ / math.hypot(p_, mm[s]) - 1 / 1.33, 1e-9, 100), 'p_th (GeV)')
    # 5.2 five sigma
    for label, bin_ in L[('pp-u5-5-2', 1)]['items']:
        pv = float(label.split('= ')[1].replace(' × 10', 'e').replace('⁻', '-').translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')))
        z = stats.norm.isf(pv)
        record('pp-u5-5-2', f'{label} → bin {bin_}', (z >= 5) == (bin_ == 0), f'z = {z:.2f}')
    # 6.1 L/E
    def l_over_e(s):
        body = s.split(': ')[1]
        Ls, Es = body.split(' at ')
        Lk = float(Ls.replace(' km', '').replace(' ', ''))
        val, unit = Es.split(' ')
        return Lk / (float(val) * (1e-3 if unit == 'MeV' else 1))
    order_is('pp-u6-6-1', l_over_e, 'L/E (km/GeV)')
    # 6.2 masses (GeV)
    ms = {'The heaviest neutrino (at least 0.05 eV, below 1 eV)': 0.05e-9, 'Electron': M['e'], 'Proton': M['p'], 'Higgs boson': 125.1, 'Top quark': 172.6}
    order_is('pp-u6-6-2', lambda s: ms[s], 'mass (GeV)')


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


def zpeak_py(sig, n=2000, seed=1983, mz=91.1876, gz=2.4955, mmu=0.105658):
    rnd = park_miller(seed + round(sig * 100))
    g = gauss(rnd)
    s = sig / 100
    sumM = sumR2 = 0.0
    for _ in range(n):
        mt = mz + gz / 2 * math.tan(math.pi * (rnd() - 0.5) * 0.98)
        cth = 2 * rnd() - 1
        sth = math.sqrt(1 - cth * cth)
        ph = 2 * math.pi * rnd()
        beta = rnd() - 0.5
        gam = 1 / math.sqrt(1 - beta * beta)
        ps = math.sqrt((mt / 2) ** 2 - mmu ** 2)
        es = mt / 2
        mus = []
        for sg in (1, -1):
            px, py, pzs = sg * ps * sth * math.cos(ph), sg * ps * sth * math.sin(ph), sg * ps * cth
            pz = gam * (pzs + beta * es)
            p = math.sqrt(px * px + py * py + pz * pz)
            k = 1 + s * g()
            mus.append((px * k, py * k, pz * k, p * k))
        E = [math.sqrt(v[3] ** 2 + mmu ** 2) for v in mus]
        tot = [mus[0][i] + mus[1][i] for i in range(3)]
        mr = math.sqrt(max(0.0, (E[0] + E[1]) ** 2 - sum(t * t for t in tot)))
        sumM += mr
        sumR2 += (mr / mt - 1) ** 2
    return sumM / n, 100 * math.sqrt(sumR2 / n)


def osc_py(L, n=5000, seed=1998, dm2=2.5e-3, peak=0.6, spread=0.2):
    rnd = park_miller(seed + L)
    g = gauss(rnd)
    kept = 0
    exp_ = 0.0
    for _ in range(n):
        E = peak * math.exp(spread * g())
        p = 1 - math.sin(1.267 * dm2 * L / E) ** 2
        exp_ += p
        if rnd() < p:
            kept += 1
    return kept, exp_ / n


def osc_spectrum_integral(L, peak=0.6, spread=0.2):
    f = lambda z: stats.norm.pdf(z) * survival_expm(L, peak * math.exp(spread * z))
    return integrate.quad(f, -8, 8, limit=400)[0]


def muon_py(N, tau=2.197, T=10.0, seed=1940):
    rnd = park_miller(seed + N)
    ts = []
    for _ in range(N):
        t = math.inf
        while not t < T:
            t = -tau * math.log(max(rnd(), 1e-12))
        ts.append(t)
    ts = np.array(ts)

    def nll(tt):
        return -np.sum(-ts / tt - math.log(tt) - math.log(1 - math.exp(-T / tt)))
    fit = optimize.minimize_scalar(nll, bounds=(0.5, 10), method='bounded', options={'xatol': 1e-10}).x
    return float(ts.mean()), fit


def practical_checks(P):
    for r in P['zpeak']:
        mM, res = zpeak_py(r['s'])
        record('zpeak', f"σ = {r['s']} %: Python rebuild matches", math.isclose(mM, r['meanM'], rel_tol=1e-9) and math.isclose(res, r['resPct'], rel_tol=1e-9), f'{res:.6f} vs {r["resPct"]:.6f}')
        record('zpeak', f"σ = {r['s']} %: spread within 8 % of σ/√2", abs(res / (r['s'] / math.sqrt(2)) - 1) < 0.08, f'{res:.4f} vs {r["s"] / math.sqrt(2):.4f}')
        record('zpeak', f"σ = {r['s']} %: mean mass near M_Z", abs(mM - 91.1876) < 0.6, f'{mM:.3f}')
    fr = {}
    for r in P['osc']:
        kept, ex = osc_py(r['L'])
        fr[r['L']] = kept / 5000
        record('osc', f"L = {r['L']} km: Python rebuild matches", kept == r['kept'] and math.isclose(ex, r['expected'], rel_tol=1e-9), f'{kept} vs {r["kept"]}')
        integ = osc_spectrum_integral(r['L'])
        record('osc', f"L = {r['L']} km: fraction within 4σ of the spectrum integral", abs(kept / 5000 - integ) < 4 * r['se'] + 1e-9, f'{kept / 5000:.4f} vs {integ:.4f}')
        ev = survival_expm(r['L'], 0.6)
        record('osc', f"L = {r['L']} km: single-energy value (1.267 vs ħc differ by 2 × 10⁻⁵ relative)", abs(r['atPeak'] - ev) < 1e-3, f'{r["atPeak"]:.5f} vs {ev:.5f}')
    record('osc', 'fewest survive at 295 km', fr[295] == min(fr.values()), str(fr))
    for r in P['muon']:
        mean, fit = muon_py(r['N'])
        record('muon', f"N = {r['N']}: Python rebuild matches", math.isclose(mean, r['mean'], rel_tol=1e-9), f'{mean:.6f} vs {r["mean"]:.6f}')
        record('muon', f"N = {r['N']}: bisection fit equals scipy likelihood fit", abs(fit - r['tauHat']) < 1e-6, f'{fit:.6f} vs {r["tauHat"]:.6f}')
        record('muon', f"N = {r['N']}: within 3.5 errors of 2.197 μs", abs(r['pull']) < 3.5, f'pull {r["pull"]:.2f}')
    T, tau = 10.0, 2.197
    tm = integrate.quad(lambda t: t * math.exp(-t / tau), 0, T)[0] / integrate.quad(lambda t: math.exp(-t / tau), 0, T)[0]
    record('muon', 'window bias about 0.1 μs (choice text)', abs((tau - tm) - 0.107) < 0.002, f'{tau - tm:.4f}')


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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
