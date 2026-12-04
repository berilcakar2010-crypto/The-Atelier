#!/usr/bin/env python3
"""Independent verification of the Quantum Field Theory course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_qft_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - ħc is built from the SI constants, and Compton wavelengths from it;
   - wave averages integrate T⁰⁰ and T⁰¹ over a period (quad), and group
     velocities differentiate ω(k) numerically;
   - mode counts integrate the density of states; Casimir pressures
     differentiate the energy per area; Fock-space norms use explicit
     truncated ladder matrices;
   - boson and fermion state counts enumerate occupations; thermal
     occupations sum the Boltzmann series;
   - Wick pairings and symmetry factors are enumerated pairing by pairing;
   - Mandelstam variables come from explicit four-vectors, and two-body
     momenta from energy conservation solved as a root;
   - gamma-matrix traces and the count of σ^μν use explicit Dirac matrices;
   - cross-sections integrate dσ/dΩ over the sphere (quad);
   - running couplings integrate the one-loop RG equation (solve_ivp).
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the lattice Klein–Gordon
   packet, the regulated Casimir mode sum and the zero-dimensional φ⁴
   integral are reproduced and compared with the lattice group velocity,
   the closed-form regulated sum and an exact rational perturbation series.

Run: python3 docs/verification/quantum_field_theory_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set QFT_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('QFT_QUIET'))
results = []
reasoned = []

# SI constants (CODATA 2018) and particle data (PDG).
C = 2.99792458e8
HBAR = 1.054571817e-34
E_CH = 1.602176634e-19
K_B = 1.380649e-23
H = 2 * math.pi * HBAR
M_E_KG = 9.1093837015e-31
EPS0 = 8.8541878128e-12
HBARC = HBAR * C / E_CH * 1e15 / 1e6       # MeV fm, from SI
HBAR_MEVS = HBAR / E_CH / 1e6             # MeV s
ALPHA = E_CH ** 2 / (4 * math.pi * EPS0 * HBAR * C)
M_E = M_E_KG * C ** 2 / E_CH / 1e6        # MeV
M_MU = 105.6583755
M_TAU = 1776.86
M_PI = 139.57039
M_P = 938.27208816
M_Z = 91187.6                              # MeV
G_F = 1.1663788e-5                         # GeV⁻²


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_qft_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


def deriv(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


# ------------------------------------------------------------ classical fields

def wave_avgs(A, w, k, m):
    """Average T⁰⁰ and T⁰¹ of φ = A cos(ωt − kx) over one period at x = 0."""
    T = 2 * math.pi / w
    def phi_t(t): return -A * w * math.sin(w * t)
    def phi_x(t): return A * k * math.sin(w * t)
    def phi(t): return A * math.cos(w * t)
    e = integrate.quad(lambda t: 0.5 * phi_t(t) ** 2 + 0.5 * phi_x(t) ** 2 + 0.5 * m * m * phi(t) ** 2, 0, T, epsabs=1e-14)[0] / T
    p = integrate.quad(lambda t: -phi_t(t) * phi_x(t), 0, T, epsabs=1e-14)[0] / T
    return e, p


def kg_group(k, m):
    return deriv(lambda q: math.sqrt(q * q + m * m), k)


# ------------------------------------------------------------ Fock space

def ladder(N=12):
    a = np.diag(np.sqrt(np.arange(1, N)), 1)
    return a, a.T


def fock_norm(n_create):
    a, ad = ladder()
    v = np.zeros(12)
    v[0] = 1
    for _ in range(n_create):
        v = ad @ v
    return float(v @ v)


def fermion_norm2():
    b = np.array([[0, 1], [0, 0]], dtype=float)  # annihilates |1⟩ → |0⟩
    v = np.array([1.0, 0.0])
    v = b.T @ (b.T @ v)
    return float(v @ v)


def bose_states(N, M):
    return sum(1 for occ in itertools.product(range(N + 1), repeat=M) if sum(occ) == N)


def fermi_states(N, M):
    return sum(1 for occ in itertools.product((0, 1), repeat=M) if sum(occ) == N)


def bose_occ(x):
    """Σ n e^(−nx)/Σ e^(−nx), summed term by term."""
    ns = np.arange(0, 4000)
    w = np.exp(-ns * x)
    return float((ns * w).sum() / w.sum())


def fermi_occ(x):
    return math.exp(-x) / (1 + math.exp(-x))


def planck_x(f, T):
    return H * f / (K_B * T)


# ------------------------------------------------------------ Casimir

def casimir_energy_area(a):
    """E/A = −π²ħc/(720 a³) (J/m²)."""
    return -math.pi ** 2 * HBAR * C / (720 * a ** 3)


def casimir_pressure(a):
    """P = −d(E/A)/da, differentiated numerically (Pa, magnitude)."""
    return abs(deriv(casimir_energy_area, a, a * 1e-5))


def casimir_closed(L, a=1.0):
    """Σ ½ nπ/a e^(−nπ/(aΛ)) as a geometric-series closed form, minus aΛ²/2π."""
    q = math.exp(-math.pi / (a * L))
    E = (math.pi / (2 * a)) * q / (1 - q) ** 2
    return E - a * L * L / (2 * math.pi)


# ------------------------------------------------------------ Wick pairings

def all_pairings(items):
    if not items:
        yield []
        return
    first, rest = items[0], items[1:]
    for i in range(len(rest)):
        for p in all_pairings(rest[:i] + rest[i + 1:]):
            yield [(first, rest[i])] + p


def count_pairings(n):
    return sum(1 for _ in all_pairings(list(range(n))))


def pairings_xy():
    """φ(x)⁴φ(y)⁴: pairings that join every φ(x) to a φ(y)."""
    f = [('x', i) for i in range(4)] + [('y', i) for i in range(4)]
    return sum(1 for p in all_pairings(f) if all(a[0] != b[0] for a, b in p))


def pairings_tadpole():
    """φ(x₁)φ(x₂)φ(y)⁴: both externals on the vertex, the rest a loop."""
    f = [('x1', 0), ('x2', 0)] + [('y', i) for i in range(4)]
    return sum(1 for p in all_pairings(f) if all(not (a[0].startswith('x') and b[0].startswith('x')) for a, b in p))


def sym_figure_eight():
    return math.factorial(4) / count_pairings(4)


def sym_tadpole():
    return math.factorial(4) / pairings_tadpole()


# ------------------------------------------------------------ kinematics

def minkowski(p, q):
    return p[0] * q[0] - p[1] * q[1] - p[2] * q[2] - p[3] * q[3]


def mandelstam(m, p, th_deg):
    E = math.sqrt(p * p + m * m)
    th = math.radians(th_deg)
    p1 = (E, 0, 0, p)
    p2 = (E, 0, 0, -p)
    p3 = (E, p * math.sin(th), 0, p * math.cos(th))
    p4 = (E, -p * math.sin(th), 0, -p * math.cos(th))
    d = lambda u, v, sgn: tuple(a + sgn * b for a, b in zip(u, v))
    s = minkowski(d(p1, p2, 1), d(p1, p2, 1))
    t = minkowski(d(p1, p3, -1), d(p1, p3, -1))
    u = minkowski(d(p1, p4, -1), d(p1, p4, -1))
    return s, t, u


def two_body_p(M, m1, m2):
    return root(lambda p: math.sqrt(p * p + m1 * m1) + math.sqrt(p * p + m2 * m2) - M, 0, M)


def sphere(f):
    return integrate.quad(lambda c: 2 * math.pi * f(c), -1, 1, epsabs=1e-20, epsrel=1e-12)[0]


GEV2_MB = (HBARC / 1000) ** 2 * 10  # GeV⁻² → mb (1 fm² = 10 mb)


def sigma_mumu_nb(rs):
    s = rs * rs
    return sphere(lambda c: ALPHA ** 2 / (4 * s) * (1 + c * c)) * GEV2_MB * 1e6


def thomson_b():
    r_e = E_CH ** 2 / (4 * math.pi * EPS0 * M_E_KG * C ** 2)
    return sphere(lambda c: r_e ** 2 * (1 + c * c) / 2) / 1e-28


def phi4_sigma_ub(lam, s):
    return 0.5 * sphere(lambda c: lam ** 2 / (64 * math.pi ** 2 * s)) * GEV2_MB * 1e3


# ------------------------------------------------------------ Dirac matrices

I2 = np.eye(2)
SX = np.array([[0, 1], [1, 0]], dtype=complex)
SY = np.array([[0, -1j], [1j, 0]])
SZ = np.array([[1, 0], [0, -1]], dtype=complex)
Z2 = np.zeros((2, 2))
G0 = np.block([[I2, Z2], [Z2, -I2]]).astype(complex)
GS = [np.block([[Z2, s], [-s, Z2]]) for s in (SX, SY, SZ)]
GAM = [G0] + GS
G5 = 1j * G0 @ GS[0] @ GS[1] @ GS[2]
METRIC = np.diag([1, -1, -1, -1])


def tr(*ms):
    out = np.eye(4, dtype=complex)
    for m in ms:
        out = out @ m
    return np.trace(out)


def sigma_count():
    mats = []
    for mu in range(4):
        for nu in range(4):
            s = 0.5j * (GAM[mu] @ GAM[nu] - GAM[nu] @ GAM[mu])
            mats.append(s.flatten())
    return np.linalg.matrix_rank(np.array(mats), tol=1e-10)


def clifford_span():
    basis = [np.eye(4)] + GAM + [0.5j * (GAM[m] @ GAM[n] - GAM[n] @ GAM[m]) for m in range(4) for n in range(m + 1, 4)] \
        + [g @ G5 for g in GAM] + [G5]
    return np.linalg.matrix_rank(np.array([b.flatten() for b in basis]), tol=1e-10)


# ------------------------------------------------------------ power counting

def phi4_degree(E, loops=1, d=4):
    """Superficial degree d·L − 2I for a φ⁴ graph with E external legs at the given loop order."""
    V = loops + (E - 2) // 2      # from L = I − V + 1 and 4V = 2I + E
    I_ = (4 * V - E) // 2
    L = I_ - V + 1
    assert L == loops
    return d * L - 2 * I_


def qed_degree(loops, I_f, I_g):
    """Superficial degree 4L − I_f − 2I_γ: each fermion propagator falls as 1/k, each photon as 1/k²."""
    return 4 * loops - I_f - 2 * I_g


def coupling_dim(n_phi=0, n_psi=0, n_A=0, n_F=0, d=4):
    return d - n_phi * (d - 2) / 2 - n_psi * (d - 1) / 2 - n_A * (d - 2) / 2 - n_F * d / 2


# ------------------------------------------------------------ running couplings

def run_alpha_s(a0, Q0, Q1, nf=5):
    b0 = (33 - 2 * nf) / (12 * math.pi)
    sol = integrate.solve_ivp(lambda t, a: [-b0 * a[0] ** 2], [math.log(Q0 ** 2), math.log(Q1 ** 2)], [a0], rtol=1e-12, atol=1e-14)
    return sol.y[0, -1]


def run_alpha_qed(Q1_mev, masses):
    """dα/d ln Q = (2/3π) α² × (number of charged leptons lighter than Q), from α(0) at m_e."""
    def rhs(t, a):
        Q = math.exp(t)
        return [2 / (3 * math.pi) * a[0] ** 2 * sum(1 for m in masses if Q > m)]
    pts = sorted(masses) + [Q1_mev]
    a = ALPHA
    for lo, hi in zip(pts[:-1], pts[1:]):
        a = integrate.solve_ivp(rhs, [math.log(lo) + 1e-12, math.log(hi)], [a], rtol=1e-12, atol=1e-16).y[0, -1]
    return 1 / a


# ------------------------------------------------------------ MANUAL

r_pi = HBARC / M_PI
MANUAL = [
    ('qft-u1-1-1', 'c0', HBARC / M_PI, 'ħc from SI over m'),
    ('qft-u1-1-1', 'c1', math.sqrt(1 + (M_P / 1000) ** 2), 'p² + m²'),
    ('qft-u1-1-1', 'q0', HBARC / 1000, 'ħc from SI'),
    ('qft-u1-1-1', 'q1', kg_group(1.0, 1.0), 'dω/dk numerically'),
    ('qft-u1-1-1', 'q2', HBAR / (M_E_KG * C) * 1e15, 'ħ/mc in SI'),
    ('qft-u1-1-2', 'c0', wave_avgs(0.5, 2, 1.6, 1.2)[0], 'T⁰⁰ averaged over a period'),
    ('qft-u1-1-2', 'c1', wave_avgs(0.5, 2, 1.6, 1.2)[1] / wave_avgs(0.5, 2, 1.6, 1.2)[0], 'T⁰¹/T⁰⁰ averaged'),
    ('qft-u1-1-2', 'q0', (1j * (np.conj(math.sqrt(0.5)) * (-3j * math.sqrt(0.5)) - math.sqrt(0.5) * np.conj(-3j * math.sqrt(0.5)))).real * 2, 'i(φ*φ̇ − φφ̇*) × V'),
    ('qft-u1-1-2', 'q1', 4 + 4 * 3 // 2, '4 translations + dim so(1,3)'),
    ('qft-u1-1-2', 'q2', 3 ** 2, 'dim u(3)'),
    ('qft-u2-2-1', 'c0', 1000 / (2 * math.pi) ** 3 * integrate.quad(lambda p: 4 * math.pi * p * p, 0, 1)[0], 'density of states integrated'),
    ('qft-u2-2-1', 'c1', casimir_pressure(1e-6) * 1e3, '−d(E/A)/da'),
    ('qft-u2-2-1', 'q0', -casimir_energy_area(1e-6) * 1e9, 'π²ħc/720a³'),
    ('qft-u2-2-1', 'q1', casimir_closed(2000.0), 'regulated mode sum at Λ = 2000'),
    ('qft-u2-2-1', 'q2', fock_norm(3), 'ladder matrices'),
    ('qft-u2-2-2', 'c0', bose_occ(1.0), 'Boltzmann series'),
    ('qft-u2-2-2', 'c1', bose_states(3, 4), 'enumerated occupations'),
    ('qft-u2-2-2', 'q0', fermi_states(3, 4), 'enumerated occupations'),
    ('qft-u2-2-2', 'q1', bose_occ(planck_x(160e9, 2.7255)), 'Boltzmann series'),
    ('qft-u2-2-2', 'q2', math.sqrt(0.75 ** 2 + 1) + 1, 'ω_p + ω_q'),
    ('qft-u2-2-3', 'c0', math.exp(-2 / r_pi), 'e^(−r/λ_C)'),
    ('qft-u2-2-3', 'c1', math.exp(-3), 'e^(−mr)'),
    ('qft-u2-2-3', 'q0', HBARC / 80370 * 1e3, 'ħc/m'),
    ('qft-u2-2-3', 'q1', (1 / (0 + 1)) / (1 / (1 + 1)), 'static propagator'),
    ('qft-u2-2-3', 'q2', root(lambda r: math.exp(-r / r_pi) - 0.01, 0.1, 20), 'root of e^(−r/λ_C) = 0.01'),
    ('qft-u3-3-1', 'c0', count_pairings(6), 'enumerated pairings'),
    ('qft-u3-3-1', 'c1', count_pairings(8), 'enumerated pairings'),
    ('qft-u3-3-1', 'q0', count_pairings(10), 'enumerated pairings'),
    ('qft-u3-3-1', 'q1', pairings_xy(), 'enumerated pairings'),
    ('qft-u3-3-1', 'q2', pairings_tadpole(), 'enumerated pairings'),
    ('qft-u3-3-2', 'c0', mandelstam(0.938, 1.0, 60)[1], 'four-vectors'),
    ('qft-u3-3-2', 'c1', mandelstam(M_E / 1000, math.sqrt(45.6 ** 2 - (M_E / 1000) ** 2), 0)[0], 'four-vectors'),
    ('qft-u3-3-2', 'q0', sum(mandelstam(0.13957, 0.4, 37)), 'four-vectors'),
    ('qft-u3-3-2', 'q1', sym_figure_eight(), '4!/pairings'),
    ('qft-u3-3-2', 'q2', sym_tadpole(), '4!/pairings'),
    ('qft-u3-3-3', 'c0', HBAR_MEVS / 2495.5 / 1e-25, 'ħ/Γ'),
    ('qft-u3-3-3', 'c1', GEV2_MB, '(ħc)²'),
    ('qft-u3-3-3', 'q0', two_body_p(M_PI, M_MU, 0), 'root of energy conservation'),
    ('qft-u3-3-3', 'q1', phi4_sigma_ub(1, 1), 'dσ/dΩ over the sphere'),
    ('qft-u3-3-3', 'q2', HBAR_MEVS / 149 / 1e-24, 'ħ/Γ'),
    ('qft-u4-4-1', 'c0', math.sqrt(1 + M_E ** 2), 'p² + m²'),
    ('qft-u4-4-1', 'c1', E_CH * HBAR / (2 * M_E_KG) / E_CH / 1e-5, 'eħ/2m'),
    ('qft-u4-4-1', 'q0', 2 * M_E_KG * C ** 2 / HBAR / 1e21, '2mc²/ħ'),
    ('qft-u4-4-1', 'q1', tr(*[GAM[m] @ GAM[m] * METRIC[m, m] for m in range(4)][:1]) + sum(tr(GAM[m] @ GAM[m]) * METRIC[m, m] for m in range(1, 4)), 'explicit Dirac matrices'),
    ('qft-u4-4-1', 'q2', sigma_count(), 'rank of the σ^μν'),
    ('qft-u4-4-2', 'c0', fermi_states(2, 4), 'enumerated occupations'),
    ('qft-u4-4-2', 'c1', fermi_occ(1), 'two-state average'),
    ('qft-u4-4-2', 'q0', 2 * 2, 'spin states × particle/antiparticle'),
    ('qft-u4-4-2', 'q1', 4 * 2 / 2, 'zero-point ½ω per mode: 4 fermion modes cancel 4 scalars'),
    ('qft-u4-4-2', 'q2', fermion_norm2(), 'fermion ladder matrix'),
    ('qft-u4-4-3', 'c0', sigma_mumu_nb(10), 'dσ/dΩ over the sphere'),
    ('qft-u4-4-3', 'c1', thomson_b(), 'dσ/dΩ over the sphere'),
    ('qft-u4-4-3', 'q0', ALPHA / (2 * math.pi) * 1e3, 'α/2π'),
    ('qft-u4-4-3', 'q1', float(3 * sum(Fraction(q) ** 2 for q in ['2/3', '-1/3', '-1/3', '2/3', '-1/3'])), 'exact fractions'),
    ('qft-u4-4-3', 'q2', sigma_mumu_nb(10) / sigma_mumu_nb(20), 'ratio of integrated σ'),
    ('qft-u5-5-1', 'c0', phi4_degree(4), 'd·L − 2I'),
    ('qft-u5-5-1', 'c1', coupling_dim(n_phi=4, d=3), 'dimension count'),
    ('qft-u5-5-1', 'q0', phi4_degree(2), 'd·L − 2I'),
    ('qft-u5-5-1', 'q1', coupling_dim(n_phi=6), 'dimension count'),
    ('qft-u5-5-1', 'q2', qed_degree(loops=1, I_f=1, I_g=1), '4L − I_f − 2I_γ (one fermion, one photon line)'),
    ('qft-u5-5-2', 'c0', run_alpha_s(0.118, 91.19, 1000), 'RG equation integrated'),
    ('qft-u5-5-2', 'c1', run_alpha_qed(M_Z, [M_E, M_MU, M_TAU]), 'RG equation integrated'),
    ('qft-u5-5-2', 'q0', root(lambda Q: run_alpha_s(0.118, 91.19, Q) - 0.1, 100, 1000), 'root of the integrated RG'),
    ('qft-u5-5-2', 'q1', (33 - 12) / (12 * math.pi), 'b₀'),
    ('qft-u5-5-2', 'q2', max(n for n in range(30) if 33 - 2 * n > 0), 'largest n_f with b₀ > 0'),
]

LHC_RATE = 2e34 * 50e-36  # cm⁻² s⁻¹ × cm²
PROSE = [
    ('1.1 ħc = 197.327 MeV fm', 197.327, HBARC, 0.0005),
    ('1.1 electron Compton wavelength 386 fm', 386, HBAR / (M_E_KG * C) * 1e15, 0.5),
    ('1.2 example ⟨T⁰⁰⟩ = ½A²ω²', 0.5 * 0.25 * 4, wave_avgs(0.5, 2, 1.6, 1.2)[0], 1e-9),
    ('1.2 momentum/energy = group velocity 0.8', 0.8, kg_group(1.6, 1.2), 1e-6),
    ('2.1 16.9 modes', 16.9, 1000 / (6 * math.pi ** 2), 0.05),
    ('2.1 1.30 mPa', 1.30, casimir_pressure(1e-6) * 1e3, 0.005),
    ('2.1 0.433 nJ/m²', 0.433, -casimir_energy_area(1e-6) * 1e9, 0.0005),
    ('2.1 regulated sum = aΛ²/2π − π/24a + O(Λ⁻²) (Λ = 100)', -math.pi / 24, casimir_closed(100.0), 1e-4),
    ('2.2 4³ = 64 distinguishable states', 64, sum(1 for _ in itertools.product(range(4), repeat=3)), 0),
    ('2.2 CMB 0.064 at 160 GHz', 0.064, bose_occ(planck_x(160e9, 2.7255)), 0.0005),
    ('2.3 0.050 at r = 3/m', 0.050, math.exp(-3), 0.0005),
    ('2.3 W range 2.46 × 10⁻³ fm', 2.46, HBARC / 80369 * 1e3, 0.005),
    ('2.3 1 % at 6.51 fm', 6.51, math.log(100) * r_pi, 0.005),
    ('2.3 Yukawa: 1–2 fm range means 100–200 MeV', 1, float(95 < HBARC / 2 < 105 and 190 < HBARC / 1 < 200), 0),
    ('3.2 two 45.6 GeV beams near the Z mass', 91.2, math.sqrt(mandelstam(M_E / 1000, 45.6, 0)[0]), 0.01),
    ('3.2 4m_π² = 0.0779', 0.0779, 4 * 0.13957 ** 2, 0.00005),
    ('3.3 Z lives 2.64 × 10⁻²⁵ s', 2.64, HBAR_MEVS / 2495.5 / 1e-25, 0.005),
    ('3.3 ρ lives 4.4 × 10⁻²⁴ s', 4.4, HBAR_MEVS / 149 / 1e-24, 0.05),
    ('3.3 3.87 μb', 3.87, phi4_sigma_ub(1, 1), 0.005),
    ('3.3 a 50 pb process about once a second at 2 × 10³⁴', 1.0, LHC_RATE, 1e-9),
    ('3.3 a barn is about the size of a heavy nucleus (π(1.2·208^⅓ fm)² in b)', 1.6, math.pi * (1.2 * 208 ** (1 / 3)) ** 2 / 100, 0.1),
    ('3.3 each neutrino species adds about 0.17 GeV to Γ_Z', 0.17, G_F * (M_Z / 1000) ** 3 / (12 * math.sqrt(2) * math.pi), 0.005),
    ('4.1 γ^μγ_μ = 4 (identity)', 0, float(np.abs(sum(GAM[m] @ GAM[m] * METRIC[m, m] for m in range(4)) - 4 * np.eye(4)).max()), 1e-12),
    ('4.1 the 16 matrices span all 4×4 matrices', 16, clifford_span(), 0),
    ('4.1 μ_B = 5.79 × 10⁻⁵ eV/T', 5.79, HBAR / (2 * M_E_KG) / 1e-5, 0.005),
    ('4.1 Zitterbewegung 1.55 × 10²¹ s⁻¹', 1.55, 2 * M_E_KG * C ** 2 / HBAR / 1e21, 0.005),
    ('4.3 σ = 86.9 nb / (s/GeV²)', 86.9, sigma_mumu_nb(1), 0.05),
    ('4.3 σ_T = 0.665 b', 0.665, thomson_b(), 0.0005),
    ('4.3 r_e = α/m_e = 2.82 fm', 2.82, ALPHA * HBARC / M_E, 0.005),
    ('4.3 R = 11/3 above the b threshold', 3.67, 11 / 3, 0.005),
    ('5.1 1/√G_F ≈ 300 GeV', 300, 1 / math.sqrt(G_F), 10),
    ('5.1 QED photon self-energy D = 2, vertex D = 0', 1, float(qed_degree(1, 2, 0) == 2 and qed_degree(1, 2, 1) == 0), 0),
    ('5.2 1/α falls to 132.2 with leptons only', 132.2, run_alpha_qed(M_Z, [M_E, M_MU, M_TAU]), 0.05),
    ('5.2 α_s = 0.100 at 318 GeV', 0.100, run_alpha_s(0.118, 91.19, 318), 0.0002),
    ('5.2 α_s = 0.088 at 1 TeV', 0.088, run_alpha_s(0.118, 91.19, 1000), 0.0005),
    ('5.2 α_s ≈ 0.26 at 2 GeV', 0.26, run_alpha_s(0.118, 91.19, 2), 0.005),
    ('5.2 b₀ = 0.610 for five flavours', 0.610, (33 - 10) / (12 * math.pi), 0.0005),
    ('5.2 example 1/α_s = 8.475 + 2.923 = 11.40', 11.40, 1 / run_alpha_s(0.118, 91.19, 1000), 0.005),
]

SOLVE = {
    ('qft-u1-1-1', 0): (1.0, HBARC / 1.0),
    ('qft-u1-1-2', 0): (1.0, root(lambda A: wave_avgs(A, 2, 1.6, 1.2)[0] - 1, 0.1, 2)),
    ('qft-u2-2-1', 0): (1.0, root(lambda a: casimir_pressure(a * 1e-9) - 1, 50, 1000)),
    ('qft-u2-2-2', 0): (1.0, root(lambda T: bose_occ(1e-3 * E_CH / (K_B * T)) - 1, 1, 100)),
    ('qft-u2-2-3', 0): (0.5, root(lambda r: math.exp(-r / r_pi) - 0.5, 0.01, 5)),
    ('qft-u3-3-1', 0): (10395.0, next(n for n in range(2, 21, 2) if count_pairings(n) == 10395)),
    ('qft-u3-3-2', 0): (-1.0, root(lambda th: mandelstam(0.938, 1.0, th)[1] + 1, 1, 179)),
    ('qft-u3-3-3', 0): (1.0, HBAR_MEVS / 1e-23),
    ('qft-u4-4-1', 0): (1.0, root(lambda p: math.sqrt(p * p + M_E ** 2) - 1, 0, 1)),
    ('qft-u4-4-2', 0): (252.0, next(N for N in range(11) if fermi_states(N, 10) == 252)),
    ('qft-u4-4-3', 0): (1.0, root(lambda rs: sigma_mumu_nb(rs) - 1, 1, 50)),
    ('qft-u5-5-1', 0): (0.0, root(lambda d: coupling_dim(n_phi=6, d=d), 2.5, 5)),
    ('qft-u5-5-2', 0): (0.1, root(lambda Q: run_alpha_s(0.118, 91.1876, Q) - 0.1, 100, 1000)),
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

def mev_in(s):
    inner = s.rsplit('(', 1)[1].rstrip(')')
    if 'massless' in inner:
        return 0.0
    if 'Γ =' in inner:
        inner = inner.split('= ')[1]
    num, unit = inner.rsplit(' ', 1)
    return float(num.replace(' ', '')) * {'MeV': 1, 'keV': 1e-3, 'GeV': 1e3}[unit]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    # 1.1 Compton wavelengths
    order_is('qft-u1-1-1', lambda s: HBARC / mev_in(s), 'ħc/m in fm')
    # 1.2 symmetries and conserved quantities (classification)
    noether = {'Translation in time': 'Energy', 'Translation in space': 'Momentum', 'Rotation': 'Angular momentum',
               'Lorentz boost': 'Motion of the centre of energy', 'Phase rotation φ → e^(iα)φ': 'Charge'}
    for left, right in L[('qft-u1-1-2', 1)]['pairs']:
        reason('qft-u1-1-2', f'{left} → {right}', noether[left] == right, 'Noether’s theorem, standard pairs')
    distinct('qft-u1-1-2')
    # 2.1 Casimir pressures
    order_is('qft-u2-2-1', lambda s: casimir_pressure(float(s.split(' ')[0]) * {'μm': 1e-6, 'nm': 1e-9}[s.split(' ')[1]]), 'P in Pa')
    # 2.2 Fock states: allowed for fermions only if every occupation ≤ 1
    for label, b in L[('qft-u2-2-2', 1)]['items']:
        occ = [int(x) for x in label.strip('|⟩').split(',')]
        ok_f = fermi_states(sum(occ), len(occ)) > 0 and max(occ) <= 1
        record('qft-u2-2-2', f'{label} → bin {b}', ok_f == (b == 0), 'occupations ≤ 1 for fermions')
    # 2.3 force ranges
    order_is('qft-u2-2-3', lambda s: math.inf if mev_in(s) == 0 else HBARC / mev_in(s), 'range ħc/m in fm')
    # 3.1 field counts and pairings, by enumeration
    for left, right in L[('qft-u3-3-1', 1)]['pairs']:
        n = int(left.split(' ')[0])
        c = count_pairings(n)
        record('qft-u3-3-1', f'{left} → {right}', c == int(right), f'{c} enumerated')
    distinct('qft-u3-3-1')
    # 3.2 QED channels (classification)
    ch = {'e⁺e⁻ → μ⁺μ⁻': 's only', 'e⁻μ⁻ → e⁻μ⁻': 't only', 'e⁺e⁻ → e⁺e⁻ (Bhabha)': 's and t',
          'e⁻e⁻ → e⁻e⁻ (Møller)': 't and u', 'γe⁻ → γe⁻ (Compton)': 's and u'}
    for left, right in L[('qft-u3-3-2', 1)]['pairs']:
        reason('qft-u3-3-2', f'{left} → {right}', ch[left] == right, 'tree-level QED diagrams')
    distinct('qft-u3-3-2')
    # 3.3 lifetimes from widths
    order_is('qft-u3-3-3', lambda s: HBAR_MEVS / mev_in(s), 'τ = ħ/Γ in s')
    # 4.1 gamma traces with explicit matrices
    names = {'γ⁰': GAM[0], 'γ¹': GAM[1], 'γ²': GAM[2], 'γ³': GAM[3], 'γ⁵': G5}
    for label, b in L[('qft-u4-4-1', 1)]['items']:
        inner = label[3:-1]
        mats = [names[inner[i:i + 2]] for i in range(0, len(inner), 2)] if inner != '1' else []
        t = tr(*mats)
        record('qft-u4-4-1', f'{label} → bin {b}', (abs(t) < 1e-12) == (b == 0), f'trace {complex(t):.3g}')
    # 4.2 spin-statistics from the stated spins
    for label, b in L[('qft-u4-4-2', 1)]['items']:
        spin = Fraction(label.split('spin ')[1].rstrip(')').replace('½', '1/2'))
        record('qft-u4-4-2', f'{label} → bin {b}', ((2 * spin) % 2 == 1) == (b == 1), 'half-integer spin → fermion (spins quoted)')
    # 4.3 cross-sections
    def xs(s):
        if 'Thomson' in s:
            return thomson_b() * 1e9
        return sigma_mumu_nb(float(s.split('√s = ')[1].split(' ')[0]))
    order_is('qft-u4-4-3', xs, 'σ in nb')
    # 5.1 renormalisable couplings: mass dimension ≥ 0 in four dimensions
    dims = {'φ³': coupling_dim(n_phi=3), 'φ⁴': coupling_dim(n_phi=4), 'Yukawa ψ̄ψφ': coupling_dim(n_phi=1, n_psi=2),
            'QED ψ̄γ^μψA_μ': coupling_dim(n_psi=2, n_A=1), 'φ⁶': coupling_dim(n_phi=6),
            'Fermi four-fermion ψ̄ψψ̄ψ': coupling_dim(n_psi=4), 'Pauli term ψ̄σ^μνψF_μν': coupling_dim(n_psi=2, n_F=1)}
    for label, b in L[('qft-u5-5-1', 1)]['items']:
        record('qft-u5-5-1', f'{label} → bin {b}', (dims[label] >= 0) == (b == 0), f'[g] = {dims[label]:g}')
    # 5.2 α_s at several scales
    order_is('qft-u5-5-2', lambda s: run_alpha_s(0.118, 91.19, float(s.split('at ')[1].split(' ')[0])), 'integrated α_s')


# ------------------------------------------------------------ practicals

def kg_py(m, N=480, k=0.5, sigma=12, start=120, dt=0.2, steps=750):
    Om = math.sqrt(m * m + 4 * math.sin(k / 2) ** 2)
    w = (2 / dt) * math.asin(dt * Om / 2)
    vlat = dt * math.sin(k) / math.sin(w * dt)
    j = np.arange(N, dtype=float)
    env = lambda x: np.exp(-((x - start) ** 2) / (2 * sigma * sigma))
    cur = env(j) * np.cos(k * j)
    prev = env(j + vlat * dt) * np.cos(k * j + w * dt)

    def centroid(p, c, n):
        v = (n - p) / (2 * dt)
        g = np.append(c[1:] - c[:-1], -c[-1])
        e = 0.5 * v * v + 0.5 * g * g + 0.5 * m * m * c * c
        return float((e * j).sum() / e.sum())
    marks = []
    for s in range(steps + 1):
        right = np.append(cur[1:], 0.0)
        left = np.insert(cur[:-1], 0, 0.0)
        lap = right - 2 * cur + left
        nxt = 2 * cur - prev + dt * dt * (lap - m * m * cur)
        if s in (1, steps):
            marks.append((s * dt, centroid(prev, cur, nxt)))
        prev, cur = cur, nxt
    return (marks[1][1] - marks[0][1]) / (marks[1][0] - marks[0][0])


def lattice_vg(m, k=0.5, dt=0.2):
    """dω/dk from cos(ω dt) = 1 − (dt²/2)(m² + 4 sin²(k/2)), differentiated numerically."""
    w = lambda q: math.acos(1 - dt * dt / 2 * (m * m + 4 * math.sin(q / 2) ** 2)) / dt
    return deriv(w, k, 1e-6)


def casimir_py(L, a=1.0):
    E = 0.0
    n = 1
    while True:
        w = n * math.pi / a
        t = 0.5 * w * math.exp(-w / L)
        E += t
        if t < 1e-18 * E and w > L:
            break
        n += 1
    return E - a * L * L / (2 * math.pi)


def dfact(n):
    p = 1
    for k in range(n, 1, -2):
        p *= k
    return p


def z0_exact_series(K=17):
    """⟨x²⟩ = N(λ)/Z(λ) with Gaussian moments ⟨x^2k⟩ = (2k−1)!!, as exact fractions."""
    Zs = [Fraction(-1, 24) ** n / math.factorial(n) * dfact(4 * n - 1) for n in range(K)]
    Ns = [Fraction(-1, 24) ** n / math.factorial(n) * dfact(4 * n + 1) for n in range(K)]
    c = []
    for n in range(K):
        s = Ns[n] - sum(c[k] * Zs[n - k] for k in range(n))
        c.append(s / Zs[0])
    return c


def z0_quad(lam):
    w = lambda x: math.exp(-x * x / 2 - lam * x ** 4 / 24)
    Z = integrate.quad(w, -np.inf, np.inf, epsabs=1e-14, epsrel=1e-13)[0]
    X = integrate.quad(lambda x: x * x * w(x), -np.inf, np.inf, epsabs=1e-14, epsrel=1e-13)[0]
    return X / Z


def z0_simpson(lam, half=12, M=4800):
    x = np.linspace(-half, half, M + 1)
    wts = np.where(np.arange(M + 1) % 2 == 1, 4.0, 2.0)
    wts[0] = wts[-1] = 1
    f = np.exp(-x * x / 2 - lam * x ** 4 / 24)
    return float((wts * x * x * f).sum() / (wts * f).sum())


def practical_checks(pr):
    for row in pr['kg']:
        v = kg_py(row['m'])
        record('kg-packet', f"m = {row['m']}: lattice run reproduced", abs(v - row['speed']) < 1e-9, f'{v:.9f}')
        vg = lattice_vg(row['m'])
        record('kg-packet', f"m = {row['m']}: lattice group velocity", abs(vg - row['vLat']) < 1e-8, f'{vg:.8f}')
        record('kg-packet', f"m = {row['m']}: centroid within 0.5 % of it", abs(row['speed'] / vg - 1) < 0.005, f"ratio {row['speed'] / vg:.5f}")
        vc = kg_group(0.5, row['m'])
        record('kg-packet', f"m = {row['m']}: lattice slightly slower than the continuum k/√(k² + m²) (under 5 %)", 0.95 < row['vLat'] / vc < 1 and abs(row['vCont'] - vc) < 1e-8, f'{row["vLat"]:.4f} vs {vc:.4f}')
    speeds = [r_['speed'] for r_ in pr['kg']]
    record('kg-packet', 'heavier fields travel slower', all(speeds[i] < speeds[i - 1] for i in range(1, len(speeds))))
    prev = 1
    for row in pr['casimir']:
        f = casimir_py(row['L'])
        record('casimir-modes', f"Λ = {row['L']}: mode sum reproduced", abs(f - row['finite']) < 1e-9 * max(1, abs(row['E'])), f'{f:.10f}')
        cf = casimir_closed(row['L'])
        record('casimir-modes', f"Λ = {row['L']}: matches the geometric-series closed form", abs(cf - row['finite']) < 1e-8 * row['E'], f'{cf:.10f}')
        err = 1 - row['ratio']
        pred = math.pi ** 2 / (20 * row['L'] ** 2)
        record('casimir-modes', f"Λ = {row['L']}: deviation from −π/24 is the O(Λ⁻²) term π²/20Λ²", abs(err / pred - 1) < 0.05, f'{err:.5f} vs {pred:.5f}')
        record('casimir-modes', f"Λ = {row['L']}: approaches −π/24 as Λ grows", abs(err) < prev)
        prev = abs(err)
    exact = z0_exact_series(len(pr['z0coef']))
    worst = max(abs(float(e) - c) / abs(float(e)) for e, c in zip(exact, pr['z0coef']))
    record('zero-dim-phi4', f'{len(exact)} series coefficients match exact fractions', worst < 1e-12, f'worst relative error {worst:.1e}')
    record('zero-dim-phi4', 'first coefficients 1, −1/2, 2/3, −11/8, 34/9', exact[:5] == [Fraction(1), Fraction(-1, 2), Fraction(2, 3), Fraction(-11, 8), Fraction(34, 9)])
    bests = []
    for row in pr['z0']:
        lam = row['lam']
        q = z0_quad(lam)
        s = z0_simpson(lam)
        record('zero-dim-phi4', f'λ = {lam}: Simpson reproduced', abs(s - row['exact']) < 1e-12, f'{s:.12f}')
        record('zero-dim-phi4', f'λ = {lam}: agrees with adaptive quadrature on ℝ', abs(q - row['exact']) < 1e-10, f'{q:.10f}')
        partial = list(itertools.accumulate(float(c) * lam ** n for n, c in enumerate(exact)))
        best = min(range(1, len(partial)), key=lambda n: abs(partial[n] - q))
        if abs(partial[0] - q) < abs(partial[best] - q):
            best = 0
        record('zero-dim-phi4', f'λ = {lam}: best truncation order {best}', best == row['best'], f"app {row['best']}, error {abs(partial[best] - q):.2e}")
        bests.append(best)
    record('zero-dim-phi4', 'best order falls as λ grows', all(bests[i] < bests[i - 1] for i in range(1, len(bests))), str(bests))
    record('zero-dim-phi4', 'at λ = 0.1 the best partial sum is within 10⁻⁵', pr['z0'][0]['bestErr'] < 1e-5, f"{pr['z0'][0]['bestErr']:.2e}")
    big = [abs(float(c)) for c in exact]
    record('zero-dim-phi4', 'coefficients grow factorially (|c₁₆/c₁₅| > 10)', big[16] / big[15] > 10, f'{big[16] / big[15]:.1f}')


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
