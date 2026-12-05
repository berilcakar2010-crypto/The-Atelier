#!/usr/bin/env python3
"""Independent verification of the Condensed Matter Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_cmp_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - atoms per cell, nearest-neighbour distances and packing fractions are
     found by enumerating lattice points; lattice constants are roots;
   - plane spacings come from reciprocal vectors (matrix inverse), and the
     allowed reflections from structure factors summed over the basis;
   - phonon frequencies are eigenvalues of dynamical matrices of rings of
     atoms (numpy.linalg.eigvalsh);
   - heat capacities differentiate the mean oscillator energy numerically,
     and the Debye heat capacity integrates the full Debye function (quad);
   - the Hall coefficient solves the Drude force balance in crossed fields;
     the Lorenz number and the electronic heat capacity integrate
     Fermi–Dirac derivatives (quad);
   - Fermi energies are roots of the integrated density of states;
   - band edges are eigenvalues of the two-wave central equation; effective
     masses and bandwidths come from tight-binding ring Hamiltonians;
   - carrier densities and built-in voltages come from charge neutrality
     solved for the chemical potential (brentq); the depletion width from
     the potential drop across two charged slabs;
   - paramagnetic moments and magnetisations are Boltzmann sums over m_J;
     the mean-field magnetisation is a fixed-point iteration, Onsager’s T_c
     a root of sinh(2J/T) = 1;
   - the BCS gap ratio is π e^(−γ) from the weak-coupling gap equation.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the seeded Drude electrons
   and the seeded Metropolis Ising lattice are reproduced exactly, and the
   ring’s normal modes are recomputed with numpy.

Run: python3 docs/verification/condensed_matter_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set CMP_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('CMP_QUIET'))
results = []
reasoned = []

# SI constants (CODATA 2018).
C = 2.99792458e8
E_CH = 1.602176634e-19
H = 6.62607015e-34
HBAR = H / (2 * math.pi)
M_E = 9.1093837015e-31
K_B = 1.380649e-23
N_A = 6.02214076e23
EPS0 = 8.8541878128e-12
MU0 = 4e-7 * math.pi
MU_B = E_CH * HBAR / (2 * M_E)
RYD_EV = M_E * E_CH ** 4 / (8 * EPS0 ** 2 * H ** 2) / E_CH  # 13.606 eV
N_CU = 8.47e28
RHO_CU = 1.68e-8
KT300 = K_B * 300 / E_CH


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:18s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_cmp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ lattices

BASES = {
    'sc': [(0, 0, 0)],
    'bcc': [(0, 0, 0), (0.5, 0.5, 0.5)],
    'fcc': [(0, 0, 0), (0.5, 0.5, 0), (0.5, 0, 0.5), (0, 0.5, 0.5)],
    'diamond': [(0, 0, 0), (0.5, 0.5, 0), (0.5, 0, 0.5), (0, 0.5, 0.5),
                (0.25, 0.25, 0.25), (0.75, 0.75, 0.25), (0.75, 0.25, 0.75), (0.25, 0.75, 0.75)],
}


def lattice_points(kind, n=3):
    pts = []
    for i, j, k in itertools.product(range(-n, n + 1), repeat=3):
        for b in BASES[kind]:
            pts.append((i + b[0], j + b[1], k + b[2]))
    return np.array(pts)


def per_cell(kind, n=4):
    """Atoms per unit cube, by counting points in a big cube [0, n)³ and dividing by n³."""
    pts = lattice_points(kind, n + 1)
    inside = np.all((pts >= -1e-9) & (pts < n - 1e-9), axis=1)
    return int(round(inside.sum() / n ** 3))


def nn(kind):
    """Nearest-neighbour distance (in units of a) and coordination number, by enumeration."""
    pts = lattice_points(kind, 2)
    d = np.linalg.norm(pts, axis=1)
    d = d[d > 1e-9]
    dmin = d.min()
    return float(dmin), int(np.sum(np.abs(d - dmin) < 1e-9))


def packing(kind):
    r = nn(kind)[0] / 2
    return per_cell(kind) * 4 / 3 * math.pi * r ** 3


def density(kind, M, a_ang):
    return per_cell(kind) * M / (N_A * (a_ang * 1e-8) ** 3)


def d_spacing(hkl, a):
    A = np.eye(3) * a
    B = 2 * math.pi * np.linalg.inv(A).T
    G = B @ np.array(hkl, dtype=float)
    return 2 * math.pi / np.linalg.norm(G), np.linalg.norm(G)


def structure_factor(kind, hkl):
    return abs(sum(np.exp(2j * math.pi * np.dot(hkl, b)) for b in BASES[kind]))


def allowed(kind, hkl):
    return structure_factor(kind, hkl) > 1e-9


# ------------------------------------------------------------ phonons

def ring_omegas(masses, K=10.0):
    n = len(masses)
    D = np.zeros((n, n))
    for i in range(n):
        D[i, i] = 2 * K / masses[i]
        j = (i + 1) % n
        D[i, j] = D[j, i] = -K / math.sqrt(masses[i] * masses[j])
    return np.sqrt(np.clip(np.linalg.eigvalsh(D), 0, None))


def diatomic_at(k_a, m, M, K=10.0):
    """Frequencies of the two branches at ka (a = cell length) from the 2 × 2 dynamical matrix."""
    off = -K * (1 + np.exp(-1j * k_a)) / math.sqrt(m * M)
    D = np.array([[2 * K / m, off], [np.conj(off), 2 * K / M]])
    return np.sqrt(np.clip(np.linalg.eigvalsh(D), 0, None))


def einstein_c(T, theta):
    """C/3R by differentiating the mean oscillator energy numerically."""
    U = lambda t: 1 / math.expm1(theta / t)  # mean quanta per mode
    h_ = 1e-4 * T
    return theta * (U(T + h_) - U(T - h_)) / (2 * h_)


def debye_c(T, theta):
    """Full Debye heat capacity in units of R (per mole of atoms)."""
    xd = theta / T
    f = lambda x: x ** 4 * math.exp(x) / math.expm1(x) ** 2 if x > 1e-8 else x * x
    return 9 * (T / theta) ** 3 * integrate.quad(f, 0, xd, limit=200)[0]


# ------------------------------------------------------------ electrons

def hall_drude(n, tau, B=1.0):
    """Solve m v/τ = −e(E + v × B) for E given J = −n e v along x; return E_y/(J_x B)."""
    J = 1.0
    v = np.array([-J / (n * E_CH), 0.0, 0.0])
    Bv = np.array([0, 0, B])
    E = -M_E * v / (E_CH * tau) - np.cross(v, Bv)
    return E[1] / (J * B)


def lorenz_sommerfeld():
    """κ/σT = (k_B/e)² ∫ x² (−∂f/∂x) dx, by quad."""
    I = integrate.quad(lambda x: x * x * math.exp(x) / (1 + math.exp(x)) ** 2, -60, 60)[0]
    return I * (K_B / E_CH) ** 2


def g_free(E):
    return (1 / (2 * math.pi ** 2)) * (2 * M_E / HBAR ** 2) ** 1.5 * math.sqrt(max(E, 0))


def fermi_root(n):
    """E_F (J) as the root of ∫₀^E g = n (integrated in eV so quad’s tolerances fit)."""
    count = lambda x: integrate.quad(lambda y: g_free(y * E_CH) * E_CH, 0, x)[0]
    return root(lambda x: count(x) - n, 0.01, 100) * E_CH


def c_el_ratio(n, T):
    """Electronic heat capacity over (3/2)nk_B by Fermi–Dirac integrals (μ ≈ E_F at 300 K)."""
    EF = fermi_root(n)
    kT = K_B * T

    def dfdT(E):
        x = (E - EF) / kT
        return (x / T) * math.exp(x) / (1 + math.exp(x)) ** 2 if abs(x) < 700 else 0.0
    C = integrate.quad(lambda E: (E - EF) * g_free(E) * dfdT(E), EF - 40 * kT, EF + 40 * kT, points=[EF], limit=200)[0]
    return C / (1.5 * n * K_B)


def two_wave(a_ang, U_eV):
    """Eigenvalues (eV) of the two-wave central equation at k = π/a."""
    a = a_ang * 1e-10
    e1 = HBAR ** 2 * (math.pi / a) ** 2 / (2 * M_E) / E_CH
    e2 = HBAR ** 2 * (math.pi / a - 2 * math.pi / a) ** 2 / (2 * M_E) / E_CH
    return np.linalg.eigvalsh(np.array([[e1, U_eV], [U_eV, e2]]))


def tb_ring(t, N):
    Hm = np.zeros((N, N))
    for i in range(N):
        Hm[i, (i + 1) % N] = Hm[(i + 1) % N, i] = -t
    return np.linalg.eigvalsh(Hm)


def tb_mass(t_eV, a=3e-10, N=2000):
    """m*/mₑ from the two lowest distinct levels of a tight-binding ring: E₁ − E₀ = ħ²k₁²/2m*."""
    E = np.sort(tb_ring(t_eV * E_CH, N))
    k1 = 2 * math.pi / (N * a)
    return HBAR ** 2 * k1 ** 2 / (2 * (E[1] - E[0])) / M_E


def tb_vmax(t_eV, a=3e-10):
    E = lambda k: -2 * t_eV * E_CH * math.cos(k * a)
    h_ = 1e-6 / a
    res = optimize.minimize_scalar(lambda k: -(E(k + h_) - E(k - h_)) / (2 * h_ * HBAR), bounds=(0.1 / a, 3 / a), method='bounded', options={'xatol': 1e-12 / a})
    return -res.fun


# ------------------------------------------------------------ semiconductors

NC, NV, EG = 2.8e19, 1.04e19, 1.12


def neutral_mu(T, ND=0.0, nc=NC, nv=NV):
    """Chemical potential (eV above the valence edge) from n + N_A⁻ = p + N_D⁺ with full ionisation."""
    kT = K_B * T / E_CH
    n = lambda mu: nc * math.exp(-(EG - mu) / kT)
    p = lambda mu: nv * math.exp(-mu / kT)
    mu = root(lambda mu: math.log(n(mu) + 1e-300) - math.log(p(mu) + ND), -1, EG + 1)
    return mu, n(mu), p(mu)


def ni_formula_free(T):
    mu, n, p = neutral_mu(T, 0.0, NC * (T / 300) ** 1.5, NV * (T / 300) ** 1.5)
    return n


def vbi_fermi(NA_, ND_, ni=1e10, kT=0.025852):
    """Built-in voltage as the difference of the two sides’ chemical potentials, found by neutrality."""
    n_side = root(lambda x: x - ni * ni / x - ND_, ND_ / 2, 2 * ND_ + 1)
    p_side = root(lambda x: x - ni * ni / x - NA_, NA_ / 2, 2 * NA_ + 1)
    mu_n = kT * math.log(n_side / ni)
    mu_p = -kT * math.log(p_side / ni)
    return mu_n - mu_p


def depletion_width(NA_, ND_, V, er=11.7):
    """x_n from V = e(N_D x_n² + N_A x_p²)/(2ε) with N_A x_p = N_D x_n (densities in m⁻³)."""
    eps = er * EPS0
    NAm, NDm = NA_ * 1e6, ND_ * 1e6
    xn = root(lambda x: E_CH * (NDm * x * x + NAm * (NDm * x / NAm) ** 2) / (2 * eps) - V, 1e-12, 1e-3)
    return xn * (1 + NDm / NAm)


# ------------------------------------------------------------ magnetism

def brillouin_avg(J, g, B, T):
    ms = np.arange(-J, J + 0.5, 1.0)
    w = np.exp(g * MU_B * ms * B / (K_B * T))
    return g * float((ms * w).sum() / w.sum())


def mu_eff(J, g=2.0):
    ms = np.arange(-J, J + 0.5, 1.0)
    return g * math.sqrt(3 * float((ms ** 2).mean()))


def mf_iter(t):
    m = 1.0
    for _ in range(20000):
        m = math.tanh(m / t)
    return m


def mf_root(t):
    return root(lambda m: m - math.tanh(m / t), 1e-9, 1.0)


def onsager_tc():
    return root(lambda T: math.sinh(2 / T) - 1, 1, 4)


# ------------------------------------------------------------ superconductors

BCS_RATIO = math.pi * math.exp(-np.euler_gamma)  # Δ(0)/k_BT_c = π e^(−γ) ≈ 1.764


MANUAL = [
    ('cmp-u1-1-1', 'c0', round(packing('fcc'), 3), 'enumerated fcc cell'),
    ('cmp-u1-1-1', 'c1', round(density('fcc', 63.546, 3.615), 2), 'enumerated atoms per cell'),
    ('cmp-u1-1-1', 'q0', per_cell('bcc'), 'count bcc points per cube'),
    ('cmp-u1-1-1', 'q1', round(nn('fcc')[0] * 4.05, 2), 'enumerated nearest neighbour'),
    ('cmp-u1-1-1', 'q2', round(root(lambda a: density('bcc', 55.845, a) - 7.874, 2, 4), 3), 'root of the density'),
    ('cmp-u1-1-2', 'c0', round(d_spacing((1, 1, 1), 5.431)[0], 3), 'reciprocal vectors'),
    ('cmp-u1-1-2', 'c1', round(math.degrees(math.asin(1.5406 / (2 * d_spacing((1, 1, 1), 5.431)[0]))), 2), 'Bragg angle'),
    ('cmp-u1-1-2', 'q0', min(h * h + k * k + l * l for h, k, l in itertools.product(range(4), repeat=3) if (h, k, l) != (0, 0, 0) and allowed('fcc', (h, k, l))), 'structure factor over hkl'),
    ('cmp-u1-1-2', 'q1', round(d_spacing((1, 0, 0), 3.0)[1], 3), 'reciprocal vector length'),
    ('cmp-u1-1-2', 'q2', round(root(lambda a: 2 * math.degrees(math.asin(1.5406 / (2 * d_spacing((1, 1, 0), a)[0]))) - 44.67, 2.2, 4), 3), 'root of the peak angle'),
    ('cmp-u2-2-1', 'c0', round(ring_omegas([1e-25] * 64).max() / 1e13, 2), 'ring eigenvalues'),
    ('cmp-u2-2-1', 'c1', round(sorted(ring_omegas([1e-25] * 400))[1] / (2 * math.pi / (400 * 3e-10))), 'slope of the lowest ring mode'),
    ('cmp-u2-2-1', 'q0', 3 * 2 - 3, '3p − 3'),
    ('cmp-u2-2-1', 'q1', round(np.sort(ring_omegas([2e-26, 6e-26] * 24))[24] / 1e13, 2), 'diatomic ring eigenvalues'),
    ('cmp-u2-2-1', 'q2', round(ring_omegas([2e-26, 6e-26] * 24).max() / 1e13, 2), 'diatomic ring eigenvalues'),
    ('cmp-u2-2-2', 'c0', round(3 * N_A * K_B, 2), '3N_Ak_B'),
    ('cmp-u2-2-2', 'c1', round(debye_c(10, 343) * N_A * K_B, 4), 'full Debye integral'),
    ('cmp-u2-2-2', 'q0', round(einstein_c(240, 240), 3), 'numerical dU/dT'),
    ('cmp-u2-2-2', 'q1', round(K_B * 343 / H / 1e12, 2), 'k_BΘ/h'),
    ('cmp-u2-2-2', 'q2', round(root(lambda T: debye_c(T, 343) / 3 - 0.01, 5, 60), 1), 'root of the full Debye integral'),
    ('cmp-u3-3-1', 'c0', round(root(lambda t: N_CU * E_CH ** 2 * t / M_E - 1 / RHO_CU, 1e-16, 1e-12) / 1e-14, 2), 'root of σ(τ)'),
    ('cmp-u3-3-1', 'c1', round(1 / (N_CU * E_CH * 1e-6) / 1e-5, 2), 'I/(neA)'),
    ('cmp-u3-3-1', 'q0', round(hall_drude(N_CU, 2.5e-14) / 1e-11, 2), 'Drude force balance in B'),
    ('cmp-u3-3-1', 'q1', round(E_CH * (M_E / (RHO_CU * N_CU * E_CH ** 2)) / M_E * 1e4, 1), 'eτ/m'),
    ('cmp-u3-3-1', 'q2', round(lorenz_sommerfeld() / 1e-8, 2), 'Fermi–Dirac integral'),
    ('cmp-u3-3-2', 'c0', round(fermi_root(N_CU) / E_CH, 2), 'root of ∫g'),
    ('cmp-u3-3-2', 'c1', round(math.sqrt(2 * fermi_root(N_CU) / M_E) / 1e6, 2), '√(2E_F/m)'),
    ('cmp-u3-3-2', 'q0', round(fermi_root(N_CU) / K_B / 1e4, 2), 'E_F/k_B'),
    ('cmp-u3-3-2', 'q1', round(fermi_root(2.65e28) / E_CH, 2), 'root of ∫g'),
    ('cmp-u3-3-2', 'q2', round(c_el_ratio(N_CU, 300), 4), 'Fermi–Dirac heat capacity'),
    ('cmp-u4-4-1', 'c0', round(two_wave(3.0, 0.0)[0], 2), 'two-wave central equation, U = 0'),
    ('cmp-u4-4-1', 'c1', round(two_wave(3.0, 0.6)[0], 2), 'two-wave central equation'),
    ('cmp-u4-4-1', 'q0', 2 * len({round(j / 1000, 12) for j in range(-499, 501)}), 'count ring wavevectors × 2'),
    ('cmp-u4-4-1', 'q1', round(max(abs(2 * math.pi * j / (1000 * 3e-10)) for j in sorted(range(-499, 501), key=abs)[:500]) * 1e-9, 2), 'fill 1000 electrons two per k'),
    ('cmp-u4-4-1', 'q2', round(H * C / 1100e-9 / E_CH, 2), 'hc/λ'),
    ('cmp-u4-4-2', 'c0', round(tb_mass(1.0), 3), 'tight-binding ring levels'),
    ('cmp-u4-4-2', 'c1', round(tb_vmax(1.0) / 1e5, 2), 'maximum of dE/dk'),
    ('cmp-u4-4-2', 'q0', round((tb_ring(0.25, 400).max() - tb_ring(0.25, 400).min()), 2), 'ring bandwidth'),
    ('cmp-u4-4-2', 'q1', round(root(lambda t: E_CH * 1e6 * t / HBAR - 2 * math.pi / 3e-10, 1e-15, 1e-9) * 1e12, 1), 'time to cross the zone'),
    ('cmp-u4-4-2', 'q2', round(tb_mass(0.5), 3), 'tight-binding ring levels'),
    ('cmp-u5-5-1', 'c0', round(neutral_mu(300)[1] / 1e9, 2), 'neutrality for μ'),
    ('cmp-u5-5-1', 'c1', round(root(lambda p: p + 1e16 - 1e20 / p, 1, 1e8)), 'neutrality with donors'),
    ('cmp-u5-5-1', 'q0', round(1 / (E_CH * (1e10 * 1400 + 1e10 * 450)) / 1e5, 2), 'σ = e(nμₙ + pμₚ)'),
    ('cmp-u5-5-1', 'q1', round(1 / (E_CH * (root(lambda n: n - 1e20 / n - 1e16, 1e15, 1e17) * 1400 + 1e4 * 450)), 3), 'σ with both carriers'),
    ('cmp-u5-5-1', 'q2', round(RYD_EV * 0.26 / 11.7 ** 2 * 1e3, 1), 'scaled Rydberg from SI'),
    ('cmp-u5-5-2', 'c0', round(vbi_fermi(1e16, 1e16), 3), 'difference of chemical potentials'),
    ('cmp-u5-5-2', 'c1', round(depletion_width(1e16, 1e16, vbi_fermi(1e16, 1e16)) * 1e6, 3), 'potential drop across two slabs'),
    ('cmp-u5-5-2', 'q0', round(math.exp(0.1 * E_CH / (K_B * 300)), 1), 'diode exponential'),
    ('cmp-u5-5-2', 'q1', round(root(lambda v: math.exp(v / 0.025852) - 10, 0, 1) * 1e3, 1), 'root of a tenfold current'),
    ('cmp-u5-5-2', 'q2', round(H * C / (1.42 * E_CH) * 1e9), 'hc/E_g'),
    ('cmp-u6-6-1', 'c0', round(MU_B / (K_B * 300) / 1e-3, 2), 'μ_B/k_BT'),
    ('cmp-u6-6-1', 'c1', round(brillouin_avg(0.5, 2, 5, 2), 3), 'Boltzmann sum over m_s'),
    ('cmp-u6-6-1', 'q0', round(mu_eff(3.5), 2), 'enumerate m_J'),
    ('cmp-u6-6-1', 'q1', round(MU0 * 1e28 * (brillouin_avg(0.5, 2, 1e-4, 300) * MU_B / 1e-4) / 1e-4, 2), 'slope of the Boltzmann sum'),
    ('cmp-u6-6-1', 'q2', round(mu_eff(2.5), 2), 'enumerate m_J'),
    ('cmp-u6-6-2', 'c0', round(mf_iter(0.5), 3), 'fixed-point iteration'),
    ('cmp-u6-6-2', 'c1', round(onsager_tc(), 3), 'root of sinh(2J/T) = 1'),
    ('cmp-u6-6-2', 'q0', round(K_B * 1043 / 8 / E_CH * 1e3, 1), 'k_BT_c/z'),
    ('cmp-u6-6-2', 'q1', round(mf_iter(0.9), 3), 'fixed-point iteration'),
    ('cmp-u6-6-2', 'q2', round(8.49e28 * 2.22 * MU_B / 1e6, 2), 'nμ'),
    ('cmp-u7-7-1', 'c0', round(80.3 * (1 - (4.2 / 7.19) ** 2), 1), 'parabolic critical field'),
    ('cmp-u7-7-1', 'c1', round(1 / math.sqrt(MU0 * 1e28 * E_CH ** 2 / M_E) * 1e9, 1), 'London equation'),
    ('cmp-u7-7-1', 'q0', round(H / (2 * E_CH) / 1e-15, 3), 'h/2e'),
    ('cmp-u7-7-1', 'q1', round(10 * integrate.solve_ivp(lambda x, y: [-y[0] / 50], [0, 100], [1.0], rtol=1e-12, atol=1e-14).y[0, -1], 2), 'integrate dB/dx = −B/λ'),
    ('cmp-u7-7-1', 'q2', round(integrate.quad(lambda B: B / MU0, 0, 0.0803)[0]), '∫B dB/μ₀'),
    ('cmp-u7-7-2', 'c0', round(BCS_RATIO * K_B * 9.25 / E_CH * 1e3, 2), 'π e^(−γ) k_BT_c'),
    ('cmp-u7-7-2', 'c1', round(2 * E_CH * 10e-6 / H / 1e9, 3), '2eV/h'),
    ('cmp-u7-7-2', 'q0', round(2 * BCS_RATIO * K_B * 1.18 / H / 1e9, 1), '2Δ/h'),
    ('cmp-u7-7-2', 'q1', round(4.18 * (198 / 202) ** 0.5, 2), 'isotope scaling'),
    ('cmp-u7-7-2', 'q2', round(H / (2 * E_CH) / 1e-6 * 1e9, 2), 'Φ₀/A'),
]

EF_CU = fermi_root(N_CU)
TAU_CU = M_E / (RHO_CU * N_CU * E_CH ** 2)

PROSE = [
    ('1.1 copper 8.93 against 8.96 measured', 8.93, density('fcc', 63.546, 3.615), 0.005),
    ('1.1 sc packing 0.524', 0.524, packing('sc'), 0.0005),
    ('1.1 bcc packing 0.680', 0.680, packing('bcc'), 0.0005),
    ('1.1 diamond packing 0.340 and 4 neighbours', 4.340, packing('diamond') + nn('diamond')[1], 0.0005),
    ('1.1 coordination 6, 8, 12', 6812, nn('sc')[1] * 1000 + nn('bcc')[1] * 100 + nn('fcc')[1], 0),
    ('1.1 bcc neighbours at √3a/2', math.sqrt(3) / 2, nn('bcc')[0], 1e-12),
    ('1.1 NaCl: 4 formula units', 4, per_cell('fcc'), 0),
    ('1.2 bcc first peaks (110), (200), (211)', 246, sum(10 ** i * s for i, s in enumerate(sorted({h * h + k * k + l * l for h, k, l in itertools.product(range(4), repeat=3) if (h, k, l) != (0, 0, 0) and allowed('bcc', (h, k, l))})[:3][::-1])), 0),
    ('1.2 fcc peaks 3, 4, 8, 11, 12', 3481112, int(''.join(str(s) for s in sorted({h * h + k * k + l * l for h, k, l in itertools.product(range(5), repeat=3) if (h, k, l) != (0, 0, 0) and allowed('fcc', (h, k, l))})[:5])), 0),
    ('1.2 diamond loses (200)', 0, structure_factor('diamond', (2, 0, 0)), 1e-9),
    ('2.1 phonon 13.2 meV at 2 × 10¹³ rad/s', 13.2, HBAR * 2e13 / E_CH * 1e3, 0.05),
    ('2.1 2 × 10¹³ rad/s with 3000 m/s for a = 3 Å', 3000, 3e-10 * ring_omegas([1e-25] * 64).max() / 2, 1e-6),
    ('2.2 3R = 24.94', 24.94, 3 * N_A * K_B, 0.005),
    ('2.2 Einstein 0.921 at T = Θ_E', 0.921, einstein_c(100, 100), 0.0005),
    ('2.2 copper ν_D 7.15 THz', 7.15, K_B * 343 / H / 1e12, 0.005),
    ('2.2 0.048 J/(mol K) at 10 K is 0.2 % of 3R', 0.2, debye_c(10, 343) / 3 * 100, 0.01),
    ('2.2 T³ law matches full Debye at 10 K', 1.0, debye_c(10, 343) / (12 * math.pi ** 4 / 5 * (10 / 343) ** 3), 1e-6),
    ('3.1 τ ≈ 2.5 × 10⁻¹⁴ s', 2.5, TAU_CU / 1e-14, 0.05),
    ('3.1 drift 7.4 × 10⁻⁵ m/s', 7.4, 1 / (N_CU * E_CH * 1e-6) / 1e-5, 0.05),
    ('3.1 a quarter of a metre per hour', 0.25, 3600 / (N_CU * E_CH * 1e-6), 0.03),
    ('3.1 mobility about 44 cm²/(V s)', 44, E_CH * TAU_CU / M_E * 1e4, 0.5),
    ('3.1 R_H −7.37 × 10⁻¹¹', -7.37, -1 / (N_CU * E_CH) / 1e-11, 0.005),
    ('3.2 k_F 1.36 × 10¹⁰ m⁻¹', 1.36, math.sqrt(2 * M_E * EF_CU) / HBAR / 1e10, 0.005),
    ('3.2 T_F 8.16 × 10⁴ K', 8.16, EF_CU / K_B / 1e4, 0.005),
    ('3.2 g(E_F) = 3N/2E_F', 1.5, g_free(EF_CU) * EF_CU / N_CU, 1e-9),
    ('3.2 electronic C 1.2 % of classical at 300 K', 1.2, c_el_ratio(N_CU, 300) * 100, 0.05),
    ('3.2 mean free path about 40 nm', 40, math.sqrt(2 * EF_CU / M_E) * TAU_CU * 1e9, 1.5),
    ('3.2 about 150 atomic spacings (2.556 Å)', 150, math.sqrt(2 * EF_CU / M_E) * TAU_CU / (3.615e-10 / math.sqrt(2)), 5),
    ('3.2 doubling n multiplies E_F by 1.59', 1.59, fermi_root(2 * N_CU) / EF_CU, 0.005),
    ('4.1 E₀ = 4.18 eV for a = 3 Å', 4.18, two_wave(3.0, 0.0)[0], 0.005),
    ('4.1 upper gap edge 4.78 eV', 4.78, two_wave(3.0, 0.6)[1], 0.005),
    ('4.1 silicon absorbs below about 1100 nm', 1100, H * C / (1.12 * E_CH) * 1e9, 10),
    ('4.1 400 nm photons carry 3.1 eV', 3.1, H * C / 400e-9 / E_CH, 0.005),
    ('4.2 m* = 0.42 mₑ', 0.42, tb_mass(1.0), 0.005),
    ('4.2 v_max 9.1 × 10⁵ m/s', 9.1, tb_vmax(1.0) / 1e5, 0.05),
    ('4.2 T_B 14 ps at 10⁶ V/m', 14, H / (E_CH * 1e6 * 3e-10) * 1e12, 0.5),
    ('5.1 E_g/2k_BT = 21.7', 21.7, 1.12 / (2 * KT300), 0.05),
    ('5.1 formula 6.7 × 10⁹ cm⁻³', 6.7, neutral_mu(300)[1] / 1e9, 0.05),
    ('5.1 about one carrier per 10¹² atoms (log₁₀ within 1)', 12, math.log10(5.0e22 / 1e10), 1),
    ('5.1 resistivity 3.4 × 10⁵ Ω cm', 3.4, 1 / (E_CH * 1e10 * 1850) / 1e5, 0.05),
    ('5.1 donor ≈ 26 meV', 26, RYD_EV * 0.26 / 11.7 ** 2 * 1e3, 0.5),
    ('5.1 doped 0.45 Ω cm', 0.45, 1 / (E_CH * 1e16 * 1400), 0.005),
    ('5.1 almost a million times lower (ratio > 5 × 10⁵)', 1, float(1 / (E_CH * 1e10 * 1850) / (1 / (E_CH * 1e16 * 1400)) > 5e5), 0),
    ('5.2 V_bi = 0.714 V', 0.714, vbi_fermi(1e16, 1e16), 0.0005),
    ('5.2 W = 0.43 μm', 0.43, depletion_width(1e16, 1e16, vbi_fermi(1e16, 1e16)) * 1e6, 0.005),
    ('5.2 59.5 mV per decade', 59.5, KT300 * math.log(10) * 1e3, 0.05),
    ('5.2 48 times the current for 0.1 V', 48, math.exp(0.1 / KT300), 0.5),
    ('5.2 GaAs at 873 nm', 873, H * C / (1.42 * E_CH) * 1e9, 0.5),
    ('6.1 μ_BB/k_BT = 2.24 × 10⁻³ at 1 T, 300 K', 2.24, MU_B / (K_B * 300) * 1e3, 0.005),
    ('6.1 χ = 2.6 × 10⁻⁴', 2.6, MU0 * 1e28 * MU_B ** 2 / (K_B * 300) / 1e-4, 0.05),
    ('6.1 93 % at 2 K, 5 T', 93, brillouin_avg(0.5, 2, 5, 2) * 100, 0.5),
    ('6.1 Fe³⁺ 5.92 and Gd³⁺ 7.94', 13.86, mu_eff(2.5) + mu_eff(3.5), 0.01),
    ('6.2 iron neighbour dipole energy well under 1 K (2.22 μ_B at 2.48 Å)', 1, float(MU0 / (4 * math.pi) * (2.22 * MU_B) ** 2 / (2.48e-10) ** 3 / K_B < 1), 0),
    ('6.2 iron neighbour dipole energy about 0.2 K', 0.2, MU0 / (4 * math.pi) * (2.22 * MU_B) ** 2 / (2.48e-10) ** 3 / K_B, 0.05),
    ('6.2 thousands of times weaker than T_c = 1043 K', 1, float(1043 / (MU0 / (4 * math.pi) * (2.22 * MU_B) ** 2 / (2.48e-10) ** 3 / K_B) > 2000), 0),
    ('6.2 m = 0.958 at T_c/2 and 0.525 at 0.9T_c', 1.483, mf_iter(0.5) + mf_iter(0.9), 0.001),
    ('6.2 Onsager 2.269', 2.269, onsager_tc(), 0.0005),
    ('6.2 iron J ≈ 11 meV', 11, K_B * 1043 / 8 / E_CH * 1e3, 0.5),
    ('6.2 M_s = 1.75 × 10⁶ A/m', 1.75, 8.49e28 * 2.22 * MU_B / 1e6, 0.005),
    ('6.2 m ∝ (T_c − T)^½ near T_c (log slope)', 0.5, (math.log(mf_root(0.9999)) - math.log(mf_root(0.99999))) / (math.log(1e-4) - math.log(1e-5)), 0.01),
    ('7.1 lead 52.9 mT at 4.2 K', 52.9, 80.3 * (1 - (4.2 / 7.19) ** 2), 0.05),
    ('7.1 lead condensation 2.6 kJ/m³', 2.6, 0.0803 ** 2 / (2 * MU0) / 1e3, 0.05),
    ('7.1 λ_L 53 nm', 53, 1 / math.sqrt(MU0 * 1e28 * E_CH ** 2 / M_E) * 1e9, 0.5),
    ('7.1 Φ₀ = 2.068 × 10⁻¹⁵ Wb', 2.068, H / (2 * E_CH) * 1e15, 0.0005),
    ('7.2 Δ(0)/k_BT_c = 1.764', 1.764, BCS_RATIO, 0.0005),
    ('7.2 Nb Δ = 1.41 meV', 1.41, BCS_RATIO * K_B * 9.25 / E_CH * 1e3, 0.005),
    ('7.2 483.6 MHz per μV', 483.6, 2 * E_CH * 1e-6 / H / 1e6, 0.05),
    ('7.2 SQUID period 2.07 nT for 1 mm²', 2.07, H / (2 * E_CH) / 1e-6 * 1e9, 0.005),
    ('7.2 Al coherence length above 1 μm (v_F 2.03 × 10⁶ m/s quoted)', 1, float(HBAR * 2.03e6 / (math.pi * BCS_RATIO * K_B * 1.18) > 1e-6), 0),
]

SOLVE = {
    ('cmp-u1-1-1', 0): (8.96, root(lambda a: density('fcc', 63.546, a) - 8.96, 3, 4.5)),
    ('cmp-u1-1-2', 0): (44.67, math.sqrt(2) * 1.5406 / (2 * math.sin(math.radians(44.67 / 2)))),
    ('cmp-u2-2-1', 0): (2.0, 1e-25 * (2e13 / 2) ** 2),
    ('cmp-u2-2-2', 0): (0.5, root(lambda T: einstein_c(T, 240) - 0.5, 10, 400)),
    ('cmp-u3-3-1', 0): (1.68, root(lambda t: M_E / (N_CU * E_CH ** 2 * t * 1e-14) - RHO_CU, 0.5, 10)),
    ('cmp-u3-3-2', 0): (5.0, integrate.quad(lambda y: g_free(y * E_CH) * E_CH, 0, 5)[0] / 1e28),
    ('cmp-u4-4-1', 0): (3.0, root(lambda a: two_wave(a, 0.0)[0] - 3, 1.5, 6)),
    ('cmp-u4-4-2', 0): (1.0, root(lambda t: tb_mass(t, N=400) - 1, 0.1, 2)),
    ('cmp-u5-5-1', 0): (12.0, root(lambda T: math.log10(ni_formula_free(T)) - 12, 250, 700)),
    ('cmp-u5-5-2', 0): (0.8, root(lambda x: vbi_fermi(10 ** x, 10 ** x) - 0.8, 14, 19)),
    ('cmp-u6-6-1', 0): (0.5, root(lambda B: brillouin_avg(0.5, 2, B, 2) - 0.5, 0.01, 10)),
    ('cmp-u6-6-2', 0): (0.5, root(lambda t: mf_iter(t) - 0.5, 0.6, 0.99)),
    ('cmp-u7-7-1', 0): (40.0, root(lambda T: 80.3 * (1 - (T / 7.19) ** 2) - 40, 0, 7.19)),
    ('cmp-u7-7-2', 0): (10.0, H * 10e9 / (2 * E_CH) * 1e6),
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

def coordination_2d(kind):
    """Nearest neighbours of the honeycomb and square lattices, by enumeration."""
    if kind == 'square':
        pts = [(i, j) for i in range(-3, 4) for j in range(-3, 4)]
    else:  # honeycomb: triangular lattice with a two-site basis
        a1, a2 = np.array([1.5, math.sqrt(3) / 2]), np.array([1.5, -math.sqrt(3) / 2])
        pts = [tuple(i * a1 + j * a2 + b) for i in range(-3, 4) for j in range(-3, 4) for b in (np.zeros(2), np.array([1.0, 0.0]))]
    d = np.array([math.hypot(*p) for p in pts])
    d = d[d > 1e-9]
    return int(np.sum(np.abs(d - d.min()) < 1e-9))


VALENCE_GROUP = {'Phosphorus': 15, 'Arsenic': 15, 'Antimony': 15, 'Boron': 13, 'Aluminium': 13, 'Gallium': 13}
D_COUNT = {'4f⁷': ('f', 7), '3d⁵': ('d', 5), '3d⁹': ('d', 9), '3d¹⁰': ('d', 10), '2p⁶': ('p', 6)}


def unpaired(shell, n):
    """Hund’s first rule: fill each orbital singly before pairing."""
    orbitals = {'p': 3, 'd': 5, 'f': 7}[shell]
    return n if n <= orbitals else 2 * orbitals - n


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[round(v, 4) for v in vals]}')

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    # 1.1 packing fractions
    kinds = {'Simple cubic': 'sc', 'Body-centred cubic': 'bcc', 'Face-centred cubic': 'fcc', 'Diamond': 'diamond'}
    for left, right in L[('cmp-u1-1-1', 1)]['pairs']:
        record('cmp-u1-1-1', f'{left} → {right}', abs(packing(kinds[left]) - float(right)) < 0.0005, f'{packing(kinds[left]):.4f}')
    distinct('cmp-u1-1-1')
    # 1.2 fcc reflections
    for label, b in L[('cmp-u1-1-2', 1)]['items']:
        hkl = tuple(int(c) for c in label.strip('()'))
        record('cmp-u1-1-2', f'{label} → bin {b}', allowed('fcc', hkl) == (b == 0), f'|S| = {structure_factor("fcc", hkl):.3g}')
    # 2.1 diatomic modes
    m, M = 2e-26, 6e-26
    modes = {'Acoustic at k = 0': diatomic_at(0, m, M)[0], 'Acoustic at k = π/2a': diatomic_at(math.pi / 2, m, M)[0],
             'Acoustic at the zone edge': diatomic_at(math.pi, m, M)[0], 'Optical at the zone edge': diatomic_at(math.pi, m, M)[1],
             'Optical at k = 0': diatomic_at(0, m, M)[1]}
    order_is('cmp-u2-2-1', lambda s: modes[s] / 1e13, '2 × 2 dynamical matrix')
    # 2.2 Debye heat capacity at 100 K
    order_is('cmp-u2-2-2', lambda s: debye_c(100, float(s.split('= ')[1].split(' K')[0])), 'full Debye integral (units of R)')
    # 3.1 Drude formulas (classification)
    formulas = {'Conductivity': 'ne²τ/m', 'Mobility': 'eτ/m', 'Hall coefficient': '1/(nq)', 'Drift velocity': 'eτE/m', 'Lorenz number': 'π²k_B²/3e²'}
    for left, right in L[('cmp-u3-3-1', 1)]['pairs']:
        reason('cmp-u3-3-1', f'{left} → {right}', formulas[left] == right, 'standard Drude–Sommerfeld formula')
    distinct('cmp-u3-3-1')
    # 3.2 Fermi energies
    order_is('cmp-u3-3-2', lambda s: fermi_root(float(s.split('n = ')[1].split(' ×')[0]) * 1e28) / E_CH, 'E_F in eV, root of ∫g')
    # 4.1 band counting
    for label, b in L[('cmp-u4-4-1', 1)]['items']:
        cnt = int(label.split('(')[1].split(' ')[0])
        record('cmp-u4-4-1', f'{label} → bin {b}', (cnt % 2 == 1) == (b == 0), f'{cnt} electrons per cell')
    # 4.2 tight-binding energies
    ks = {'k = 0': 0, 'k = π/3a': math.pi / 3, 'k = π/2a': math.pi / 2, 'k = 2π/3a': 2 * math.pi / 3, 'k = π/a': math.pi}
    words = {'−2t': -2, '−t': -1, '0': 0, '+t': 1, '+2t': 2}
    for left, right in L[('cmp-u4-4-2', 1)]['pairs']:
        Hk = -2 * math.cos(ks[left])  # one-band Bloch sum with t = 1
        record('cmp-u4-4-2', f'{left} → {right}', abs(Hk - words[right]) < 1e-12, f'{Hk:.3f}')
    distinct('cmp-u4-4-2')
    # 5.1 dopants
    for label, b in L[('cmp-u5-5-1', 1)]['items']:
        record('cmp-u5-5-1', f'{label} → bin {b}', (VALENCE_GROUP[label] == 15) == (b == 0), f'group {VALENCE_GROUP[label]} in group-14 silicon')
    # 5.2 LED wavelengths
    order_is('cmp-u5-5-2', lambda s: H * C / (float(s.split('= ')[1].split(' eV')[0]) * E_CH) * 1e9, 'hc/E_g in nm')
    # 6.1 dia- and paramagnetic ions
    for label, b in L[('cmp-u6-6-1', 1)]['items']:
        shell, n = D_COUNT[label.split('(')[1].rstrip(')')]
        u = unpaired(shell, n)
        record('cmp-u6-6-1', f'{label} → bin {b}', (u > 0) == (b == 0), f'{u} unpaired')
    # 6.2 coordination numbers
    zs = {'Honeycomb': coordination_2d('honeycomb'), 'Square': coordination_2d('square'), 'Simple cubic': nn('sc')[1], 'Body-centred cubic': nn('bcc')[1], 'Face-centred cubic': nn('fcc')[1]}
    for left, right in L[('cmp-u6-6-2', 1)]['pairs']:
        record('cmp-u6-6-2', f'{left} → {right}', zs[left] == int(right), f'z = {zs[left]} by enumeration')
    distinct('cmp-u6-6-2')
    # 7.1 type I and II (classification)
    type2 = {'Niobium', 'Niobium–titanium', 'YBa₂Cu₃O₇'}
    for label, b in L[('cmp-u7-7-1', 1)]['items']:
        reason('cmp-u7-7-1', f'{label} → bin {b}', (label in type2) == (b == 1), 'measured magnetisation curves')
    # 7.2 BCS gaps
    order_is('cmp-u7-7-2', lambda s: BCS_RATIO * K_B * float(s.split('= ')[1].split(' K')[0]) / E_CH * 1e3, 'Δ in meV')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def drude_py(tau_fs, electrons=2000, flights=200):
    tau = tau_fs * 1e-15
    a = E_CH / M_E
    total = flights * tau
    rnd = park_miller(1600 + round(tau_fs))
    x, n = 0.0, 0
    for _ in range(electrons):
        t = 0.0
        while True:
            dt = -tau * math.log(1 - next(rnd))
            step = min(dt, total - t)
            x += 0.5 * a * step * step
            n += 1
            t += dt
            if t >= total:
                break
    return x / (electrons * total) * 1e3, n


def drude_expect(flights=200):
    """Mean drift over a window of `flights` τ for an electron starting at rest: ∫₀ᵀ aτ(1 − e^(−t/τ)) dt/T over aτ."""
    return integrate.quad(lambda s: 1 - math.exp(-s), 0, flights)[0] / flights


def ising_py(T, L=24, warm=300, sweeps=1000, blocks=20):
    N = L * L
    s = [1] * N
    rnd = park_miller(1700 + round(T * 100))
    acc = [math.exp(-4 / T), math.exp(-8 / T)]
    M = N
    per = sweeps // blocks
    means, bsum = [], 0.0
    for sw in range(warm + sweeps):
        for i in range(N):
            x, y = i % L, i // L
            nb = s[y * L + (x + 1) % L] + s[y * L + (x - 1) % L] + s[((y + 1) % L) * L + x] + s[((y - 1) % L) * L + x]
            dE = 2 * s[i] * nb
            u = next(rnd)
            if dE <= 0 or u < acc[dE // 4 - 1]:
                s[i] = -s[i]
                M += 2 * s[i]
        if sw >= warm:
            bsum += abs(M) / N
            if (sw - warm + 1) % per == 0:
                means.append(bsum / per)
                bsum = 0.0
    m = sum(means) / blocks
    se = math.sqrt(sum((b - m) ** 2 for b in means) / (blocks - 1) / blocks)
    return m, se


def onsager_py(T):
    return 0.0 if T >= onsager_tc() else (1 - math.sinh(2 / T) ** -4) ** 0.125


def practical_checks(pr):
    prev = 0
    expect = drude_expect()
    for row in pr['drude']:
        vd, n = drude_py(row['tau'])
        record('drude-drift', f"τ = {row['tau']} fs: seeded flights reproduced", n == row['flights'] and abs(vd - row['vd']) < 1e-9 * vd, f"app {row['vd']:.9f} vs {vd:.9f}")
        vth = E_CH / M_E * row['tau'] * 1e-15 * 1e3
        record('drude-drift', f"τ = {row['tau']} fs: eτE/m", abs(vth - row['vth']) < 1e-12 * vth, f'{vth:.6f} mm/s')
        record('drude-drift', f"τ = {row['tau']} fs: start-up value 1 − 1/200 from the integral", abs(expect - row['expect']) < 1e-6, f'{expect:.6f}')
        z = (row['ratio'] - expect) / row['se']
        record('drude-drift', f"τ = {row['tau']} fs: within 3 errors of the expectation", abs(z) < 3, f'z = {z:.2f}')
        record('drude-drift', f"τ = {row['tau']} fs: drift grows with τ", row['vd'] > prev)
        prev = row['vd']
    prev = -1
    for row in pr['ring']:
        r = row['r']
        w = np.sort(ring_omegas([2e-26, r * 2e-26] * 24)) / 1e13
        d2 = np.max(np.abs(w ** 2 - np.array(row['w']) ** 2)) / np.max(w ** 2)
        record('chain-modes', f'M/m = {r}: all 48 squared frequencies match numpy', d2 < 1e-12, f'max relative diff {d2:.2e}')
        edge = diatomic_at(math.pi, 2e-26, r * 2e-26) / 1e13
        record('chain-modes', f'M/m = {r}: gap equals the zone-edge splitting', abs((edge[1] - edge[0]) - row['gap']) < 1e-9, f"{edge[1] - edge[0]:.6f}")
        record('chain-modes', f'M/m = {r}: gap widens with M/m', row['gap'] > prev - 1e-12)
        prev = row['gap']
    prev = 2
    tc = onsager_tc()
    for row in pr['ising']:
        m, se = ising_py(row['T'])
        record('ising-curie', f"T = {row['T']}: Metropolis run reproduced", abs(m - row['mAbs']) < 1e-12 and abs(se - row['se']) < 1e-12, f'{m:.6f} ± {se:.6f}')
        ons = onsager_py(row['T'])
        record('ising-curie', f"T = {row['T']}: Onsager value", abs(ons - row['mOns']) < 1e-12, f'{ons:.6f}')
        if row['T'] < tc:
            record('ising-curie', f"T = {row['T']}: within max(3 errors, 0.01) of Onsager", abs(m - ons) < max(3 * se, 0.01), f'diff {m - ons:.4f}, se {se:.4f}')
        else:
            record('ising-curie', f"T = {row['T']}: well below the ordered value above T_c", m < 0.5 * onsager_py(2.0), f'{m:.4f}')
        record('ising-curie', f"T = {row['T']}: magnetisation falls with T", m < prev)
        prev = m
    for T, v in pr['onsager']:
        record('ising-curie', f'onsagerM({T})', abs(onsager_py(T) - v) < 1e-12, f'{v:.6f}')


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
