#!/usr/bin/env python3
"""Independent verification of the Plasma Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_pla_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - the Debye length is found as v_th/ω_pe, and the plasma frequency by
     integrating the displaced-slab equation of motion and timing it;
   - cyclotron frequencies, Larmor radii and E × B drifts come from
     integrating the Lorentz force (solve_ivp) and measuring the orbit;
   - loss-cone angles are roots of v∥ = 0 at B_max with μ conserved, and
     the lost fraction integrates the isotropic solid angle (quad);
   - critical densities are roots of ω_pe(n) = ω, and refractive indices
     solve the dispersion relation for k;
   - Maxwellian speeds and tail fractions integrate the distribution
     numerically (quad), not the closed forms;
   - the full Vlasov dispersion relation of Langmuir waves is solved with
     the plasma dispersion function, to test the damping formula;
   - fusion Q-values come from atomic masses, the alpha’s share from
     momentum and energy conservation solved as a root;
   - the poloidal field integrates Biot–Savart along a straight current.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python: the Boris pushes, the seeded
   mirror particles and the particle-in-cell plasma are reproduced, and
   their results compared with the drift formula, the loss cone and the
   grid-corrected plasma frequency.

Run: python3 docs/verification/plasma_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set PLA_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize
from scipy.special import wofz

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('PLA_QUIET'))
results = []
reasoned = []

# SI constants (CODATA 2018).
C = 2.99792458e8
E_CH = 1.602176634e-19
M_E = 9.1093837015e-31
M_P = 1.67262192369e-27
K_B = 1.380649e-23
EPS0 = 8.8541878128e-12
MU0 = 4e-7 * math.pi
U = 1.66053906660e-27
U_MEV = 931.49410242
ATM = 101325.0
# Atomic masses (u), AME 2020.
MASS = {'n': 1.00866491595, 'p': 1.00782503207, 'D': 2.01410177812, 'T': 3.01604927790,
        'He3': 3.01602932265, 'He4': 4.00260325413, 'B11': 11.00930536}
M_ALPHA_NUC = 4.001506179127  # alpha-particle (nuclear) mass, u
M_N_NUC = 1.00866491595


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_pla_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ basic plasma

def v_th(T_eV, m=M_E):
    return math.sqrt(T_eV * E_CH / m)


def omega_p(n, m=M_E):
    return math.sqrt(n * E_CH ** 2 / (EPS0 * m))


def debye(n, T_eV):
    """λ_D as the distance a thermal electron moves in 1/ω_pe."""
    return v_th(T_eV) / omega_p(n)


def slab_frequency(n):
    """Integrate m x'' = −(ne²/ε₀) x for a displaced electron slab and time it."""
    k = n * E_CH ** 2 / (EPS0 * M_E)
    T_guess = 2 * math.pi / math.sqrt(k)
    sol = integrate.solve_ivp(lambda t, y: [y[1], -k * y[0]], [0, 3 * T_guess], [1.0, 0.0],
                              rtol=1e-12, atol=1e-14, dense_output=True)
    crossings = []
    ts = np.linspace(0, 3 * T_guess, 3001)
    xs = sol.sol(ts)[0]
    for i in range(1, len(ts)):
        if xs[i - 1] * xs[i] < 0:
            crossings.append(optimize.brentq(lambda t: sol.sol(t)[0], ts[i - 1], ts[i], xtol=1e-22))
    period = 2 * (crossings[-1] - crossings[0]) / (len(crossings) - 1)
    return 1 / period


def gyro_orbit(m, q, W_perp_eV, B):
    """Integrate the Lorentz force for a particle in uniform B; return (f, r)."""
    v = math.sqrt(2 * W_perp_eV * E_CH / m)
    Om = abs(q) * B / m

    def rhs(t, y):
        return [y[2], y[3], q / m * y[3] * B, -q / m * y[2] * B]
    T = 2 * math.pi / Om
    sol = integrate.solve_ivp(rhs, [0, 2 * T], [0, 0, v, 0], rtol=1e-12, atol=1e-30, dense_output=True,
                              max_step=T / 200)
    ts = np.linspace(0, 2 * T, 4001)
    ys = sol.sol(ts)
    r = (ys[1].max() - ys[1].min()) / 2
    # first return of v_y to zero from above after half a turn gives the period
    vy = ys[3]
    idx = [i for i in range(1, len(ts)) if vy[i - 1] < 0 <= vy[i] or vy[i - 1] > 0 >= vy[i]]
    cr = [optimize.brentq(lambda t: sol.sol(t)[3], ts[i - 1], ts[i]) for i in idx]
    period = 2 * (cr[-1] - cr[0]) / (len(cr) - 1)
    return 1 / period, r


def exb_drift(E, B, m=M_P, q=E_CH):
    """Guiding-centre drift from an integrated orbit in crossed E (x) and B (z)."""
    Om = q * B / m
    T = 2 * math.pi / Om

    def rhs(t, y):
        return [y[2], y[3], q / m * (E + y[3] * B), -q / m * y[2] * B]
    sol = integrate.solve_ivp(rhs, [0, 10 * T], [0, 0, 0, 0], rtol=1e-12, atol=1e-20)
    return abs(sol.y[1, -1]) / sol.t[-1]


def loss_angle(R):
    """Pitch angle at which μ conservation brings v∥ to zero exactly at B_max."""
    return math.degrees(root(lambda th: 1 - R * math.sin(th) ** 2, 1e-9, math.pi / 2))


def lost_fraction(R):
    """Isotropic solid angle inside both loss cones, by quadrature."""
    th = math.radians(loss_angle(R))
    return 2 * integrate.quad(lambda t: math.sin(t) / 2, 0, th, epsabs=1e-14)[0]


def n_crit(f):
    return root(lambda n: omega_p(n * 1e10) - 2 * math.pi * f, 1e-6, 1e30) * 1e10


def refractive(f_over_fp):
    w = f_over_fp
    k = math.sqrt(w * w - 1)  # ω² = ω_p² + c²k² with ω_p = c = 1
    return k / w


def maxwell_moment(T_eV, m, power):
    a = m / (2 * T_eV * E_CH)
    f = lambda v: 4 * math.pi * (a / math.pi) ** 1.5 * v * v * math.exp(-a * v * v)
    vmax = 20 / math.sqrt(a)
    return integrate.quad(lambda v: f(v) * v ** power, 0, vmax, limit=200)[0]


def tail(x):
    """Fraction of a Maxwellian with energy above x k_BT, by integrating the energy distribution."""
    g = lambda e: 2 * math.sqrt(e / math.pi) * math.exp(-e)
    return integrate.quad(g, x, 200, limit=200, epsabs=1e-15)[0]


def landau_formula(k):
    return math.sqrt(math.pi / 8) * k ** -3 * math.exp(-1 / (2 * k * k) - 1.5)


def Zp(z):
    Z = 1j * math.sqrt(math.pi) * wofz(z)
    return -2 * (1 + z * Z)


def vlasov_root(k):
    """Least-damped Langmuir root of 1 − Z′(ω/√2k)/(2k²) = 0 (units of ω_pe, λ_D)."""
    def F(p):
        w = complex(p[0], p[1])
        d = 1 - Zp(w / (math.sqrt(2) * k)) / (2 * k * k)
        return [d.real, d.imag]
    w0 = math.sqrt(1 + 3 * k * k)
    sol = optimize.fsolve(F, [w0, -landau_formula(k)], xtol=1e-13)
    return sol[0], -sol[1]


def q_value(reac, prod):
    return (sum(MASS[x] for x in reac) - sum(MASS[x] for x in prod)) * U_MEV


def alpha_share(Q):
    """Solve p_α = p_n with E_α + E_n = Q (non-relativistic) for E_α."""
    return root(lambda Ea: math.sqrt(2 * M_ALPHA_NUC * Ea) - math.sqrt(2 * M_N_NUC * (Q - Ea)), 0, Q)


def biot_savart_wire(I, a):
    return MU0 * I / (4 * math.pi) * integrate.quad(lambda z: a / (a * a + z * z) ** 1.5, -np.inf, np.inf)[0]


def pressure(n, T_eV):
    return 2 * n * T_eV * E_CH


def mag_pressure(B):
    return B * B / (2 * MU0)


def v_alfven(B, n, m):
    return B / math.sqrt(MU0 * n * m)


f_ce1, _ = gyro_orbit(M_E, -E_CH, 1.0, 1.0)
f_cp5, r_p = gyro_orbit(M_P, E_CH, 1e4, 5.0)
_, r_e = gyro_orbit(M_E, -E_CH, 1e4, 5.0)
lam_lab = debye(1e18, 10)
lam_fus = debye(1e20, 1e4)
P_FUS = pressure(1e20, 1e4)
Q_DT = q_value(['D', 'T'], ['He4', 'n'])
B_P = biot_savart_wire(15e6, 2.0)
W_PI = {k: vlasov_root(k) for k in (0.2, 0.3, 0.4)}

MANUAL = [
    ('pla-u1-1-1', 'c0', lam_lab * 1e6, 'v_th/ω_pe'),
    ('pla-u1-1-1', 'c1', 4 / 3 * math.pi * 1e18 * lam_lab ** 3 / 1e4, 'N_D from λ_D'),
    ('pla-u1-1-1', 'q0', debye(1e12, 0.1) * 1e3, 'v_th/ω_pe'),
    ('pla-u1-1-1', 'q1', round(E_CH / K_B), 'e/k_B'),
    ('pla-u1-1-1', 'q2', lam_fus * 1e6, 'v_th/ω_pe'),
    ('pla-u1-1-2', 'c0', slab_frequency(1e18) / 1e9, 'integrated slab oscillation'),
    ('pla-u1-1-2', 'c1', omega_p(1e18) * lam_lab / 1e6, 'ω_pe × λ_D'),
    ('pla-u1-1-2', 'q0', slab_frequency(1e12) / 1e6, 'integrated slab oscillation'),
    ('pla-u1-1-2', 'q1', 5.2e-5 * 17 / 1000 ** 1.5 / 1e-8, 'Spitzer formula'),
    ('pla-u1-1-2', 'q2', math.log(12 * math.pi * 1e20 * lam_fus ** 3), 'ln Λ'),
    ('pla-u2-2-1', 'c0', f_ce1 / 1e9, 'integrated electron orbit'),
    ('pla-u2-2-1', 'c1', r_p * 1e3, 'integrated proton orbit'),
    ('pla-u2-2-1', 'q0', r_e * 1e6, 'integrated electron orbit'),
    ('pla-u2-2-1', 'q1', f_cp5 / 1e6, 'integrated proton orbit'),
    ('pla-u2-2-1', 'q2', 1e4 * E_CH / 5 / 1e-16, 'μ = W⊥/B'),
    ('pla-u2-2-2', 'c0', exb_drift(1000, 0.1), 'integrated orbit in crossed fields'),
    ('pla-u2-2-2', 'c1', 1000 * E_CH / (E_CH * 1 * 1), 'W⊥/(qBL)'),
    ('pla-u2-2-2', 'q0', (2 * 1000 + 1000) * E_CH / (E_CH * 1 * 1), '(2W∥ + W⊥)/(qBR_c)'),
    ('pla-u2-2-2', 'q1', exb_drift(M_P * 9.81 / E_CH, 3e-5) * 1e3, 'integrated orbit with F = mg'),
    ('pla-u2-2-2', 'q2', exb_drift(0.01, 5e-5), 'integrated orbit in crossed fields'),
    ('pla-u2-2-3', 'c0', loss_angle(4), 'root of v∥ = 0 at B_max'),
    ('pla-u2-2-3', 'c1', lost_fraction(4), 'solid-angle quadrature'),
    ('pla-u2-2-3', 'q0', loss_angle(10), 'root of v∥ = 0 at B_max'),
    ('pla-u2-2-3', 'q1', root(lambda r: 1 - r * math.sin(math.radians(45)) ** 2, 1, 10), 'root of v∥ = 0'),
    ('pla-u2-2-3', 'q2', 1.0 * 3 / 1, 'μ conserved'),
    ('pla-u3-3-1', 'c0', P_FUS / 1e3, 'p = Σ nk_BT'),
    ('pla-u3-3-1', 'c1', 1000 * E_CH / (E_CH * 1 * 0.1), 'k_BT/(qBL)'),
    ('pla-u3-3-1', 'q0', 320435 / ATM, 'pressure in atm'),
    ('pla-u3-3-1', 'q1', P_FUS / 0.5 / 5 / 1e5, '|∇p|/B'),
    ('pla-u3-3-1', 'q2', 100 / (16 * 1), 'k_BT/(16eB)'),
    ('pla-u3-3-2', 'c0', mag_pressure(5) / 1e6, 'B²/2μ₀'),
    ('pla-u3-3-2', 'c1', 3.204e5 / mag_pressure(5), 'p/(B²/2μ₀)'),
    ('pla-u3-3-2', 'q0', root(lambda B: mag_pressure(B) - 1e5, 0.01, 10), 'root of B²/2μ₀ = p'),
    ('pla-u3-3-2', 'q1', 1 / 0.25, 'flux BA conserved'),
    ('pla-u3-3-2', 'q2', MU0 * 1 / 2.8e-8, 'μ₀L²/η'),
    ('pla-u4-4-1', 'c0', n_crit(2.45e9) / 1e16, 'root of ω_pe(n) = ω'),
    ('pla-u4-4-1', 'c1', refractive(2), 'k from the dispersion relation'),
    ('pla-u4-4-1', 'q0', slab_frequency(2e12) / 1e6, 'integrated slab oscillation'),
    ('pla-u4-4-1', 'q1', math.sqrt(1 + 3 * 0.2 ** 2), 'Bohm–Gross'),
    ('pla-u4-4-1', 'q2', n_crit(C / 10.6e-6) / 1e24, 'root of ω_pe(n) = ω'),
    ('pla-u4-4-2', 'c0', v_th(10, M_P) / 1e3, '√(k_BT_e/m_i)'),
    ('pla-u4-4-2', 'c1', v_alfven(1, 1e20, M_P) / 1e6, 'B/√(μ₀ρ)'),
    ('pla-u4-4-2', 'q0', v_alfven(5e-9, 5e6, M_P) / 1e3, 'B/√(μ₀ρ)'),
    ('pla-u4-4-2', 'q1', v_alfven(1, 1e20, 2 * M_P) / v_alfven(1, 1e20, M_P), 'ratio of Alfvén speeds'),
    ('pla-u4-4-2', 'q2', v_th(10, M_P) / 1e5, 'c_s/f'),
    ('pla-u5-5-1', 'c0', maxwell_moment(10, M_E, 1) / 1e6, '∫v f(v) dv'),
    ('pla-u5-5-1', 'c1', tail(3), '∫ energy distribution'),
    ('pla-u5-5-1', 'q0', math.sqrt(maxwell_moment(10, M_E, 2)) / 1e6, '√∫v² f(v) dv'),
    ('pla-u5-5-1', 'q1', tail(1), '∫ energy distribution'),
    ('pla-u5-5-1', 'q2', tail(5), '∫ energy distribution'),
    ('pla-u5-5-2', 'c0', landau_formula(0.3), 'formula'),
    ('pla-u5-5-2', 'c1', math.sqrt(1 + 3 * 0.09) / 0.3, 'ω/k in thermal units'),
    ('pla-u5-5-2', 'q0', landau_formula(0.4), 'formula'),
    ('pla-u5-5-2', 'q1', math.sqrt(1 + 3 * 0.09) / (2 * math.pi * landau_formula(0.3)), 'ω/(2πγ)'),
    ('pla-u5-5-2', 'q2', landau_formula(0.2) / 1e-5, 'formula'),
    ('pla-u6-6-1', 'c0', Q_DT, 'atomic masses'),
    ('pla-u6-6-1', 'c1', alpha_share(Q_DT), 'momentum and energy conservation'),
    ('pla-u6-6-1', 'q0', 3e21 / (1e20 * 15), 'nTτ_E/(nT)'),
    ('pla-u6-6-1', 'q1', 0.25 * 1e40 * 3e-22 * 17.6e6 * E_CH / 1e6, '¼n²⟨σv⟩Q'),
    ('pla-u6-6-1', 'q2', 17.6e6 * E_CH / (5.030 * U) / 1e14, 'Q per reactant mass'),
    ('pla-u6-6-2', 'c0', B_P, 'Biot–Savart quadrature'),
    ('pla-u6-6-2', 'c1', 2 * 5.3 / (6.2 * B_P), 'aB_T/(RB_p)'),
    ('pla-u6-6-2', 'q0', 5.3 * 6.2 / 8.2, 'B_T ∝ 1/R'),
    ('pla-u6-6-2', 'q1', 300 * 0.01, 'ρR'),
    ('pla-u6-6-2', 'q2', root(lambda s: s ** 3 - 1200, 1, 20), 'root of s³ = 1200'),
]

PROSE = [
    ('1.1 ionosphere λ_D 2.35 mm', 2.35, debye(1e12, 0.1) * 1e3, 0.005),
    ('1.1 fusion λ_D 74 μm', 74, lam_fus * 1e6, 0.5),
    ('1.1 N_D = 5.4 × 10⁴', 5.4, 4 / 3 * math.pi * 1e18 * lam_lab ** 3 / 1e4, 0.05),
    ('1.1 10 keV ≈ 116 million K', 116, 1e4 * E_CH / K_B / 1e6, 0.5),
    ('1.2 8.98 GHz at 10¹⁸ m⁻³', 8.98, slab_frequency(1e18) / 1e9, 0.005),
    ('1.2 ln Λ = 21 at 10²⁰, 10 keV', 21, math.log(12 * math.pi * 1e20 * lam_fus ** 3), 0.5),
    ('1.2 Spitzer 2.8 × 10⁻⁸ within a factor 2 of copper 1.68 × 10⁻⁸', 1, float(1 < 2.8 / 1.68 < 2), 0),
    ('2.1 proton 15.2 MHz per tesla', 15.2, gyro_orbit(M_P, E_CH, 1e3, 1.0)[0] / 1e6, 0.05),
    ('2.1 electron 67 μm', 67, r_e * 1e6, 0.5),
    ('2.1 170 GHz at about 6 T', 6, 170e9 / (f_ce1), 0.1),
    ('2.2 gravitational drift 3.4 mm/s', 3.4, exb_drift(M_P * 9.81 / E_CH, 3e-5) * 1e3, 0.05),
    ('2.3 45° turns back where B doubles', 2, 1 / math.sin(math.radians(45)) ** 2, 1e-12),
    ('2.3 R_m = 8 loses 6.5 %', 6.5, lost_fraction(8) * 100, 0.05),
    ('3.1 3.2 atm', 3.2, P_FUS / ATM, 0.05),
    ('3.1 1.3 × 10⁵ A/m²', 1.3, P_FUS / 0.5 / 5 / 1e5, 0.05),
    ('3.2 9.95 MPa ≈ 100 atm', 100, mag_pressure(5) / ATM, 2),
    ('3.2 β = 0.032', 0.032, P_FUS / mag_pressure(5), 0.0005),
    ('3.2 0.5 T holds 1 atm at β = 1', 0.5, math.sqrt(2 * MU0 * ATM), 0.005),
    ('3.2 τ_R = 45 s', 45, MU0 / 2.8e-8, 0.5),
    ('4.1 351 nm reaches about 900 × the CO₂ density', 900, (10.6e-6 / 351e-9) ** 2, 15),
    ('4.1 1.33 × 10⁶ m/s thermal speed at 10 eV', 1.33, v_th(10) / 1e6, 0.005),
    ('4.2 λ = 0.31 m at 100 kHz', 0.31, v_th(10, M_P) / 1e5, 0.005),
    ('4.2 v_A ≈ 49 km/s in the solar wind', 49, v_alfven(5e-9, 5e6, M_P) / 1e3, 0.5),
    ('4.2 D slower by √2', math.sqrt(2), v_alfven(1, 1e20, M_P) / v_alfven(1, 1e20, 2 * M_P), 1e-12),
    ('5.1 57 % above k_BT', 57, tail(1) * 100, 0.5),
    ('5.1 11 % above 3k_BT', 11, tail(3) * 100, 0.5),
    ('5.1 1.9 % above 5k_BT', 1.9, tail(5) * 100, 0.05),
    ('5.1 example 0.0973 + 0.0143', 0.0973 + 0.0143, 2 * math.sqrt(3 / math.pi) * math.exp(-3) + math.erfc(math.sqrt(3)), 0.0002),
    ('5.2 Vlasov root 5.5 × 10⁻⁵ at kλ_D = 0.2', 5.5, W_PI[0.2][1] / 1e-5, 0.05),
    ('5.2 Vlasov root 0.0126 at kλ_D = 0.3', 0.0126, W_PI[0.3][1], 0.00005),
    ('5.2 Vlasov root 0.066 at kλ_D = 0.4', 0.066, W_PI[0.4][1], 0.0005),
    ('5.2 formula about a third high at 0.3 and 0.4', 1, float(0.25 < 1 - W_PI[0.3][1] / landau_formula(0.3) < 0.45 and 0.25 < 1 - W_PI[0.4][1] / landau_formula(0.4) < 0.45), 0),
    ('5.2 about 9 periods per e-fold', 9, math.sqrt(1.27) / (2 * math.pi * landau_formula(0.3)), 0.1),
    ('5.2 bench: full Vlasov root of γ = 0.01 near kλ_D = 0.29', 0.29, root(lambda k: vlasov_root(k)[1] - 0.01, 0.25, 0.35), 0.005),
    ('6.1 alpha 3.5 MeV, neutron 14.1 MeV', 14.1, Q_DT - alpha_share(Q_DT), 0.1),
    ('6.1 D–D branches 3.3 and 4.0 MeV', 3.3, q_value(['D', 'D'], ['He3', 'n']), 0.05),
    ('6.1 D–D (T + p) 4.0 MeV', 4.0, q_value(['D', 'D'], ['T', 'p']), 0.05),
    ('6.1 D–³He 18.3 MeV', 18.3, q_value(['D', 'He3'], ['He4', 'p']), 0.1),
    ('6.1 Coulomb barrier at 4 fm several hundred keV', 360, E_CH / (4 * math.pi * EPS0 * 4e-15) / 1e3, 10),
    ('6.1 eight million times oil (42 MJ/kg)', 8, 17.6e6 * E_CH / (5.030 * U) / 42e6 / 1e6, 0.1),
    ('6.1 2.1 MW/m³', 2.1, 0.25 * 1e40 * 3e-22 * 17.6e6 * E_CH / 1e6, 0.05),
    ('6.2 4.0 T at 8.2 m', 4.0, 5.3 * 6.2 / 8.2, 0.05),
]

SOLVE = {
    ('pla-u1-1-1', 0): (10.0, root(lambda n: debye(n * 1e18, 10) * 1e6 - 10, 0.5, 20)),
    ('pla-u1-1-2', 0): (10.0, root(lambda n: omega_p(n * 1e18) / (2 * math.pi) / 1e9 - 10, 0.1, 5)),
    ('pla-u2-2-1', 0): (170.0, 170 / (f_ce1 / 1e9)),
    ('pla-u2-2-2', 0): (10000.0, 1e4 / (exb_drift(1000, 0.5) / 1000)),
    ('pla-u2-2-3', 0): (20.0, root(lambda R: loss_angle(R) - 20, 1.5, 20)),
    ('pla-u3-3-1', 0): (1.0, root(lambda T: pressure(1e20, T * 1e3) / ATM - 1, 0.1, 10)),
    ('pla-u3-3-2', 0): (0.05, root(lambda B: 3.204e5 / mag_pressure(B) - 0.05, 1, 10)),
    ('pla-u4-4-1', 0): (1.0, root(lambda f: n_crit(f * 1e9) / 1e19 - 1, 1, 100)),
    ('pla-u4-4-2', 0): (1.0, root(lambda n: v_alfven(1, n * 1e20, M_P) / 1e6 - 1, 0.1, 10)),
    ('pla-u5-5-1', 0): (1.0, root(lambda T: maxwell_moment(T, M_E, 1) / 1e6 - 1, 0.1, 20)),
    ('pla-u5-5-2', 0): (0.01, root(lambda k: landau_formula(k) - 0.01, 0.15, 0.45)),
    ('pla-u6-6-1', 0): (3.0, 3e21 / (1e20 * 15)),
    ('pla-u6-6-2', 0): (3.0, root(lambda I: 2 * 5.3 / (6.2 * biot_savart_wire(I * 1e6, 2.0)) - 3, 2, 20)),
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

def sup(s):
    """Parse numbers written like 5 × 10⁶ or 10¹⁸."""
    tr = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
    s = s.strip()
    if '× 10' in s:
        a, b = s.split('× 10')
        return float(a) * 10 ** int(b.strip().translate(tr))
    if s.startswith('10'):
        return 10 ** int(s[2:].translate(tr))
    return float(s)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def distinct(tid):
        rights = [p[1] for p in L[(tid, 1)]['pairs']]
        record(tid, 'match answers are distinct', len(set(rights)) == len(rights))

    def nT(s):
        inner = s.split('(')[1].rstrip(')')
        n, T = [x.strip() for x in inner.split(',')[:2]]
        n = sup(n.replace(' m⁻³', ''))
        T = float(T.split(' ')[0]) * (1e3 if 'keV' in T else 1)
        return n, T

    # 1.1 Debye lengths
    order_is('pla-u1-1-1', lambda s: debye(*nT(s)), 'λ_D in m')
    # 1.2 plasma frequencies
    for left, right in L[('pla-u1-1-2', 1)]['pairs']:
        n = sup(left.split('(')[1].split(' m⁻³')[0])
        f = slab_frequency(n) if n < 1e25 else omega_p(n) / (2 * math.pi)
        unit = {'MHz': 1e6, 'GHz': 1e9, 'Hz': 1}[right.split(' ')[-1]]
        val = sup(right.rsplit(' ', 1)[0]) * unit
        record('pla-u1-1-2', f'{left} → {right}', abs(f / val - 1) < 0.003, f'{f:.4g} Hz')
    distinct('pla-u1-1-2')
    # 2.1 Larmor radii at equal energy
    species = {'Electron': (M_E, 1), 'Helion (³He²⁺)': (MASS['He3'] * U - 2 * M_E, 2), 'Proton': (M_P, 1),
               'Deuteron': (MASS['D'] * U - M_E, 1), 'Triton': (MASS['T'] * U - M_E, 1)}
    order_is('pla-u2-2-1', lambda s: gyro_orbit(species[s][0], species[s][1] * E_CH, 1e3, 1.0)[1], 'integrated r_L at 1 keV, 1 T (m)')
    # 2.2 drift directions: flip the sign of q and see whether the drift reverses
    forces = {'E × B drift': lambda q: q * 1.0, 'Grad-B drift': lambda q: -1.0, 'Curvature drift': lambda q: -1.0,
              'Gravitational drift': lambda q: -1.0, 'Diamagnetic drift': lambda q: -1.0}
    for label, b in L[('pla-u2-2-2', 1)]['items']:
        F = forces[label]
        same = np.sign(F(1) / 1) == np.sign(F(-1) / -1)  # v ∝ F/q
        record('pla-u2-2-2', f'{label} → bin {b}', same == (b == 0), 'sign of F × B/(qB²) under q → −q (F ∝ q only for E)')
    # 2.3 pitch angles at R_m = 4
    th = loss_angle(4)
    for label, b in L[('pla-u2-2-3', 1)]['items']:
        a = float(label.rstrip('°'))
        record('pla-u2-2-3', f'{label} → bin {b}', (a < th) == (b == 0), f'loss cone {th:.2f}°')
    # 3.1 fluid terms (classification)
    terms = {'mn du/dt': 'Inertia of the fluid element', 'qnE': 'Electric force on the charge density',
             'qn u × B': 'Magnetic force on the flowing charges', '−∇p': 'Push from the pressure gradient',
             'Friction term': 'Momentum exchanged by collisions with the other species'}
    for left, right in L[('pla-u3-3-1', 1)]['pairs']:
        reason('pla-u3-3-1', f'{left} → {right}', terms[left] == right, 'standard two-fluid momentum equation')
    distinct('pla-u3-3-1')

    # 3.2 β
    def beta_of(s):
        inner = s.split('(')[1].rstrip(')')
        n, T, B = [x.strip() for x in inner.split(',')]
        n = sup(n.replace(' m⁻³', ''))
        T = float(T.split(' ')[0]) * (1e3 if 'keV' in T else 1)
        Bv = float(B.split(' ')[0]) * {'T': 1, 'nT': 1e-9}[B.split(' ')[1]]
        return pressure(n, T) / mag_pressure(Bv)
    order_is('pla-u3-3-2', beta_of, 'β')
    # 4.1 cutoff at 9 GHz
    for label, b in L[('pla-u4-4-1', 1)]['items']:
        f = float(label.split(' ')[0])
        record('pla-u4-4-1', f'{label} → bin {b}', (f > 9) == (b == 0), 'real k only above f_pe')

    # 4.2 Alfvén speeds
    def va_of(s):
        inner = s.split('(')[1].rstrip(')')
        B, rest = [x.strip() for x in inner.split(',')]
        Bv = float(B.split(' ')[0]) * {'T': 1, 'mT': 1e-3, 'μT': 1e-6, 'nT': 1e-9}[B.split(' ')[1]]
        n = sup(rest.split(' ')[0] if '×' not in rest else ' '.join(rest.split(' ')[:3]))
        m = 16 * M_P if 'O⁺' in rest else (2 * M_P if 'deuteron' in rest else M_P)
        return v_alfven(Bv, n, m)
    order_is('pla-u4-4-2', va_of, 'v_A in m/s')
    # 5.1 tail fractions
    xs = {'Energy above 5k_BT': 5, 'Energy above 3k_BT': 3, 'Energy above 2k_BT': 2, 'Energy above k_BT': 1, 'Energy above k_BT/2': 0.5}
    order_is('pla-u5-5-1', lambda s: tail(xs[s]), 'integrated tail fraction')
    # 5.2 weak and strong damping, by the formula and by the full Vlasov root
    for label, b in L[('pla-u5-5-2', 1)]['items']:
        k = float(label.split('= ')[1])
        g = landau_formula(k)
        if k >= 0.2:
            gv = vlasov_root(k)[1]
            record('pla-u5-5-2', f'{label} → bin {b}', (g < 0.01) == (b == 0) and (gv < 0.01) == (b == 0), f'formula {g:.3g}, Vlasov root {gv:.3g}')
        else:
            record('pla-u5-5-2', f'{label} → bin {b}', (g < 0.01) == (b == 0), f'formula {g:.3g} (too small for the root finder; below the 0.2 value)')
    # 6.1 reaction energies
    reac = {'D + D → ³He + n': (['D', 'D'], ['He3', 'n']), 'D + D → T + p': (['D', 'D'], ['T', 'p']),
            'p + ¹¹B → 3 ⁴He': (['p', 'B11'], ['He4'] * 3), 'D + T → ⁴He + n': (['D', 'T'], ['He4', 'n']),
            'D + ³He → ⁴He + p': (['D', 'He3'], ['He4', 'p'])}
    order_is('pla-u6-6-1', lambda s: q_value(*reac[s]), 'Q in MeV from atomic masses')
    # 6.2 confinement concepts (classification)
    dev = {'Plasma current makes the poloidal twist': 'Tokamak', 'Twisted external coils make the whole field': 'Stellarator',
           'Rising field at the ends reflects particles': 'Magnetic mirror', 'Fuel areal density ρR stops the alphas': 'Laser-driven implosion',
           'An axial current’s own field squeezes the plasma': 'Z-pinch'}
    for left, right in L[('pla-u6-6-2', 1)]['pairs']:
        reason('pla-u6-6-2', f'{left} → {right}', dev[left] == right, 'standard device descriptions')
    distinct('pla-u6-6-2')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def boris(v, B, dt):
    h = dt / 2
    tx, ty, tz = B[0] * h, B[1] * h, B[2] * h
    t2 = tx * tx + ty * ty + tz * tz
    sx, sy, sz = 2 * tx / (1 + t2), 2 * ty / (1 + t2), 2 * tz / (1 + t2)
    px = v[0] + (v[1] * tz - v[2] * ty)
    py = v[1] + (v[2] * tx - v[0] * tz)
    pz = v[2] + (v[0] * ty - v[1] * tx)
    return (v[0] + (py * sz - pz * sy), v[1] + (pz * sx - px * sz), v[2] + (px * sy - py * sx))


def gradb_py(L, dt=0.02, periods=50, x0=-1.0):
    steps = round(periods * 2 * math.pi / dt)
    x, y, v = x0, 0.0, (0.0, 1.0, 0.0)
    gy0 = y - v[0] / (1 + x / L)
    for _ in range(steps):
        v = boris(v, (0.0, 0.0, 1 + x / L), dt)
        x += v[0] * dt
        y += v[1] * dt
    gy = y - v[0] / (1 + x / L)
    return (gy - gy0) / (steps * dt)


def mirror_py(R, N=400, Lm=50.0, dt=0.05, tmax=600.0):
    rnd = park_miller(4200 + R)
    vs = []
    while len(vs) < N:
        a, b, c = 2 * next(rnd) - 1, 2 * next(rnd) - 1, 2 * next(rnd) - 1
        r2 = a * a + b * b + c * c
        if r2 > 1 or r2 < 1e-6:
            continue
        m = math.sqrt(r2)
        vs.append((a / m, b / m, c / m))
    V = np.array(vs)
    vx, vy, vz = V[:, 0].copy(), V[:, 1].copy(), V[:, 2].copy()
    x = np.zeros(N)
    y = np.zeros(N)
    z = np.zeros(N)
    alive = np.ones(N, bool)
    k = (R - 1) / (Lm * Lm)
    h = dt / 2
    for _ in range(round(tmax / dt)):
        d = 2 * k * z
        tx, ty, tz = (-x / 2 * d) * h, (-y / 2 * d) * h, (1 + k * z * z) * h
        t2 = tx * tx + ty * ty + tz * tz
        sx, sy, sz = 2 * tx / (1 + t2), 2 * ty / (1 + t2), 2 * tz / (1 + t2)
        px = vx + (vy * tz - vz * ty)
        py = vy + (vz * tx - vx * tz)
        pz = vz + (vx * ty - vy * tx)
        vx, vy, vz = vx + (py * sz - pz * sy), vy + (pz * sx - px * sz), vz + (px * sy - py * sx)
        x, y, z = x + vx * dt, y + vy * dt, z + vz * dt
        alive &= ~(np.abs(z) > Lm)
    cone = np.sum(V[:, 0] ** 2 + V[:, 1] ** 2 < 1 / R) / N
    return (N - alive.sum()) / N, cone


def pic_py(n0, Ng=64, N=2048, A=0.01, dt=0.05, steps=800):
    Lb = 2 * math.pi
    dx = Lb / Ng
    w = n0 * Lb / N
    x = [(i + 0.5) * Lb / N + A * math.sin((i + 0.5) * Lb / N) for i in range(N)]
    v = [0.0] * N
    E1 = []
    for _ in range(steps):
        rho = [n0] * Ng
        for i in range(N):
            g = x[i] / dx
            j = math.floor(g)
            f = g - j
            j %= Ng
            rho[j] -= w * (1 - f) / dx
            rho[(j + 1) % Ng] -= w * f / dx
        Eh = [0.0] * Ng
        acc = 0.0
        for j in range(Ng):
            acc += rho[j] * dx
            Eh[j] = acc
        En = [(Eh[(j + Ng - 1) % Ng] + Eh[j]) / 2 for j in range(Ng)]
        mean = 0.0
        for j in range(Ng):
            mean += En[j]
        mean /= Ng
        e1 = 0.0
        for j in range(Ng):
            En[j] -= mean
            e1 += En[j] * math.sin(j * dx)
        E1.append(e1 * 2 / Ng)
        for i in range(N):
            g = x[i] / dx
            j = math.floor(g)
            f = g - j
            j %= Ng
            Ei = En[j] * (1 - f) + En[(j + 1) % Ng] * f
            v[i] -= Ei * dt
            xi = x[i] + v[i] * dt
            if xi < 0:
                xi += Lb
            elif xi >= Lb:
                xi -= Lb
            x[i] = xi
    cr = []
    for s in range(1, steps):
        a, b = E1[s - 1], E1[s]
        if (a < 0) != (b < 0):
            cr.append((s - 1 + a / (a - b)) * dt)
    return math.pi * (len(cr) - 1) / (cr[-1] - cr[0]), len(cr)


def pic_expect(n0, Ng=64, dt=0.05):
    """Cold-plasma ω on the grid: CIC deposit and gather (sinc⁴), the averaged
    Gauss solver (θ/tan θ) and the leapfrog shift sin(ωdt/2) = ω_g dt/2."""
    th = (2 * math.pi / Ng) / 2
    sinc = math.sin(th) / th
    wg = math.sqrt(n0 * sinc ** 4 * th / math.tan(th))
    return 2 / dt * math.asin(wg * dt / 2)


def practical_checks(pr):
    prev_err = 1
    for row in pr['gradb']:
        d = gradb_py(row['L'])
        record('gradb-drift', f"L = {row['L']}: Boris orbit reproduced", abs(d - row['drift']) < 1e-12, f'{d:.9f}')
        record('gradb-drift', f"L = {row['L']}: speed conserved", abs(row['energy'] - 1) < 1e-12, f"|v|² − 1 = {row['energy'] - 1:.1e}")
        err = abs(row['ratio'] - 1)
        record('gradb-drift', f"L = {row['L']}: within 1 % of W⊥/(qBL)", err < 0.01, f"ratio {row['ratio']:.5f}")
        record('gradb-drift', f"L = {row['L']}: error shrinks with L", err < prev_err)
        prev_err = err
    prev = 1
    for row in pr['mirror']:
        f, cone = mirror_py(row['R'])
        th = 1 - math.sqrt(1 - 1 / row['R'])
        record('mirror-loss', f"R_m = {row['R']}: seeded particles reproduced", f == row['frac'] and cone == row['cone'], f'{f:.4f} lost, {cone:.4f} in the cone')
        record('mirror-loss', f"R_m = {row['R']}: loss-cone formula", abs(th - lost_fraction(row['R'])) < 1e-9 and abs(th - row['theory']) < 1e-12, f'{th:.4f}')
        record('mirror-loss', f"R_m = {row['R']}: losses match the launched cone within 1 point", abs(f - cone) <= 0.01, f'{f:.4f} vs {cone:.4f}')
        z = (f - th) / row['se']
        record('mirror-loss', f"R_m = {row['R']}: within 3 errors of the isotropic expectation", abs(z) < 3, f'z = {z:.2f}')
        record('mirror-loss', f"R_m = {row['R']}: fewer losses as R_m grows", f < prev)
        prev = f
    for row in pr['pic']:
        w, n = pic_py(row['n0'])
        record('plasma-oscillation', f"n₀ = {row['n0']}: PIC run reproduced", abs(w - row['omega']) < 1e-9 and n == row['crossings'], f'ω = {w:.7f}, {n} crossings')
        we = pic_expect(row['n0'])
        record('plasma-oscillation', f"n₀ = {row['n0']}: within 10⁻⁴ of the grid-corrected ω_pe", abs(row['omega'] / we - 1) < 1e-4, f"ratio to √n₀ {row['ratio']:.5f}, expected {we / math.sqrt(row['n0']):.5f}")
        record('plasma-oscillation', f"n₀ = {row['n0']}: within 0.2 % of √n₀", abs(row['ratio'] - 1) < 0.002)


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
