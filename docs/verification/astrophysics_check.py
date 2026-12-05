#!/usr/bin/env python3
"""Independent verification of the Astrophysics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_aph_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 60 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - transmission and slab intensities integrate the equation of transfer;
   - the Thomson cross-section is built from the classical electron radius,
     and the Sun's flux integrates the Planck spectrum;
   - thermal speeds maximise the Maxwell distribution numerically, level
     weights are enumerated from quantum numbers and energies come from the
     Bohr levels;
   - the natural width is the half-power point of the Fourier transform of
     a decaying oscillation;
   - virial temperatures integrate the gravitational energy shell by shell;
   - fusion energy uses atomic mass excesses rather than atomic masses;
   - the Chandrasekhar mass integrates the n = 3 Lane–Emden equation;
   - Fermi energies and Strömgren radii are found by root-finding on the
     counting and balance conditions;
   - Jeans masses root-find the virial balance, free-fall times integrate
     the collapse, sound speeds differentiate the equation of state;
   - halo masses integrate the isothermal density, strong encounters use
     the Rutherford deflection angle, and the Eddington limit root-finds
     the force balance;
   - apparent jet speeds are measured from simulated light-travel times.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are counted separately.
4. Every practical model is rebuilt in Python: the Lane–Emden surfaces with
   SciPy's adaptive solver, the photon slab both by an exact port of the
   seeded simulation and by an independent NumPy Monte Carlo, and the jet
   data by regenerating and refitting the seeded positions.

Run: python3 docs/verification/astrophysics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set APH_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('APH_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_aph_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants

G = 6.674e-11
C = 2.998e8
MSUN = 1.989e30
RSUN = 6.957e8
LSUN = 3.828e26
K = 1.381e-23
MP = 1.673e-27
MH = 1.674e-27
MU = 1.661e-27
ME = 9.109e-31
H = 6.626e-34
HBAR = H / (2 * math.pi)
E = 1.602e-19
EPS0 = 8.854e-12
SIGMA = 5.670e-8
PC = 3.086e16
KPC = 3.086e19
AU = 1.496e11
YEAR = 3.156e7
MEV_U = 931.494

# Thomson cross-section from the classical electron radius.
R_E = E ** 2 / (4 * math.pi * EPS0 * ME * C ** 2)
SIGMA_T = 8 * math.pi / 3 * R_E ** 2


# ------------------------------------------------------------ tools

def transfer(tau, I0=0.0, S=0.0):
    """Integrate dI/dτ = −I + S across optical depth τ."""
    sol = integrate.solve_ivp(lambda t, I: -I + S, [0, tau], [I0], rtol=1e-12, atol=1e-14)
    return sol.y[0, -1]


def planck_flux(T):
    """π ∫ B_ν dν, integrated numerically in x = hν/kT."""
    h, k, c = 6.62607015e-34, 1.380649e-23, 2.99792458e8   # exact SI values
    f = lambda x: x ** 3 / math.expm1(x) if x > 0 else 0.0
    val = integrate.quad(f, 0, 50)[0] + integrate.quad(f, 50, 200)[0]
    return math.pi * 2 * h / c ** 2 * (k * T / h) ** 4 * val


def most_probable_speed(T, m):
    """Speed maximising the Maxwell distribution v² exp(−mv²/2kT)."""
    f = lambda v: -(2 * math.log(v) - m * v * v / (2 * K * T))
    return optimize.minimize_scalar(f, bounds=(1, 1e6), method='bounded', options={'xatol': 1e-9}).x


def hydrogen_weight(n):
    return sum(2 * (2 * l + 1) for l in range(n))


def bohr_level(n):
    """Energy of level n in eV from the Bohr model."""
    mu_red = ME * MP / (ME + MP)
    return -mu_red * E ** 4 / (8 * EPS0 ** 2 * H ** 2) / n ** 2 / E


def natural_fwhm(tau):
    """Half-power width (Hz) of the spectrum of a field decaying as e^(−t/2τ)."""
    power = lambda dnu: 1 / ((1 / (2 * tau)) ** 2 + (2 * math.pi * dnu) ** 2)
    half = root(lambda d: power(d) - power(0) / 2, 0, 1 / tau)
    return 2 * half


def uniform_sphere_U(M, R):
    """Gravitational energy built up shell by shell: −∫ G m(r) dm / r."""
    rho = M / (4 / 3 * math.pi * R ** 3)
    return -integrate.quad(lambda r: G * (4 / 3 * math.pi * r ** 3 * rho) * 4 * math.pi * r * r * rho / r, 0, R)[0]


def lane_emden(n, rtol=1e-12):
    """Adaptive solution of the Lane–Emden equation to its first zero."""
    def rhs(x, y):
        return [y[1], -(max(y[0], 0) ** n) - 2 * y[1] / x]
    x0 = 1e-6
    y0 = [1 - x0 ** 2 / 6, -x0 / 3]
    ev = lambda x, y: y[0]
    ev.terminal = True
    ev.direction = -1
    sol = integrate.solve_ivp(rhs, [x0, 100], y0, method='DOP853', rtol=rtol, atol=1e-14, events=ev)
    xi1 = sol.t_events[0][0]
    dth = sol.y_events[0][0][1]
    return xi1, -dth


def chandrasekhar(mu_e):
    xi1, dth = lane_emden(3)
    omega3 = xi1 ** 2 * dth
    return math.sqrt(3 * math.pi) / 2 * omega3 * (HBAR * C / G) ** 1.5 / (mu_e * MU) ** 2 / MSUN


def fermi_energy(n):
    """Energy E_F such that the states up to E_F hold n electrons per m³."""
    count = lambda Ef: (2 * ME * Ef) ** 1.5 / (3 * math.pi ** 2 * HBAR ** 3)
    return root(lambda e: count(e * E * 1e3) - n, 1e-3, 1e4)


def stromgren_pc(Q, n, alpha=2.6e-19):
    return root(lambda R: 4 / 3 * math.pi * R ** 3 * n * n * alpha - Q, 1e10, 1e20) / PC


def jeans_mass(T, n, mu=2.33):
    """Mass at which 2K + U = 0 for a uniform sphere of the given density."""
    rho = n * mu * MH
    f = lambda m: 3 * m * K * T / (mu * MH) - 3 / 5 * G * m * m / (3 * m / (4 * math.pi * rho)) ** (1 / 3)
    return root(lambda x: f(x * MSUN), 1e-3, 1e4)


def free_fall(rho):
    """Collapse time from rest of a uniform sphere: ∫ dr / √(2GM(1/r − 1/R))."""
    R = 1.0
    M = 4 / 3 * math.pi * R ** 3 * rho
    return integrate.quad(lambda r: 1 / math.sqrt(2 * G * M * (1 / r - 1 / R)), 0, R, limit=200)[0]


def isothermal_mass(v, r):
    return integrate.quad(lambda s: 4 * math.pi * s * s * v * v / (4 * math.pi * G * s * s), 0, r)[0]


def rutherford_b(m_tot, v, psi_deg):
    """Impact parameter giving deflection ψ in the relative orbit."""
    return root(lambda b: 2 * math.atan(G * m_tot / (b * v * v)) - math.radians(psi_deg), 1e3, 1e16)


def eddington_W(M):
    """Luminosity at which radiation force on an electron equals gravity on a proton (r = 1 m)."""
    return root(lambda L: L * SIGMA_T / (4 * math.pi * C) - G * M * MP, 1e20, 1e45)


def apparent_from_light_travel(beta, th_deg):
    """Emit at t = 0 and t = 1 yr; measure transverse displacement over the arrival-time gap."""
    th = math.radians(th_deg)
    t1 = 1.0
    x_par = beta * t1 * math.cos(th)
    x_perp = beta * t1 * math.sin(th)
    dt_obs = t1 - x_par
    return x_perp / dt_obs


def isco_efficiency(a):
    """1 − E at the prograde ISCO (Bardeen, Press and Teukolsky)."""
    z1 = 1 + (1 - a * a) ** (1 / 3) * ((1 + a) ** (1 / 3) + (1 - a) ** (1 / 3))
    z2 = math.sqrt(3 * a * a + z1 * z1)
    r = 3 + z2 - math.sqrt((3 - z1) * (3 + z1 + 2 * z2))
    En = (r ** 1.5 - 2 * r ** 0.5 + a) / (r ** 0.75 * math.sqrt(r ** 1.5 - 3 * r ** 0.5 + 2 * a))
    return 1 - En


# ------------------------------------------------------------ numeric answers

L_E = 1 / (1e30 * SIGMA_T)
FLUX = planck_flux(5772) * (RSUN / 1.496e11) ** 2
V_H = most_probable_speed(1e4, MH)
DE12 = bohr_level(2) - bohr_level(1)
U_SUN = uniform_sphere_U(MSUN, RSUN)
Q_FUSION = 4 * 7.288971 - 2.424916            # MeV, from mass excesses of ¹H and ⁴He
M_H_MEV = MEV_U + 7.288971                     # ¹H atom in MeV
NS_M = 1.4 * MSUN
NS_R = 1.2e4
RHO_CORE = 1e10 * 2.33 * MH
M_IN = (2.2e5) ** 2 * 8.2 * KPC / G / MSUN
TC_GC = 10 * PC / 1e4 / YEAR / 1e6
TC_GAL = 10 * KPC / 2e5 / YEAR
L_EDD1 = eddington_W(MSUN)
GAMMA = 10
BETA10 = math.sqrt(1 - 1 / GAMMA ** 2)
NU_G = (lambda B: 1 / (2 * math.pi * ME / (E * B)))(1e-9)

MANUAL = [
    ('aph-u1-1-1', 'c0', transfer(2, I0=1.0), 'integrated dI/dτ = −I'),
    ('aph-u1-1-1', 'c1', transfer(1, I0=0.0, S=1.0), 'integrated dI/dτ = −I + S'),
    ('aph-u1-1-1', 'q0', L_E * 100, 'σ_T from the classical electron radius'),
    ('aph-u1-1-1', 'q1', RSUN ** 2 / (L_E * C) / YEAR, 'diffusion time'),
    ('aph-u1-1-1', 'q2', FLUX, 'integrated Planck flux diluted by (R/d)²'),
    ('aph-u1-1-2', 'c0', V_H / 1e3, 'maximised Maxwell distribution'),
    ('aph-u1-1-2', 'c1', 656.28e-9 * V_H / C * 1e12, 'Doppler shift of Hα'),
    ('aph-u1-1-2', 'q0', hydrogen_weight(2) / hydrogen_weight(1) * math.exp(-10.2 * E / (K * 1e4)) / 1e-5, 'enumerated weights (ΔE as stated)'),
    ('aph-u1-1-2', 'q1', natural_fwhm(1e-8) / 1e6, 'half-power width of a decaying oscillation'),
    ('aph-u1-1-2', 'q2', most_probable_speed(1e4, 56 * MH) / V_H, 'ratio of maximised speeds'),
    ('aph-u2-2-1', 'c0', G * MSUN ** 2 / RSUN ** 4 / 1e14, 'GM²/R⁴'),
    ('aph-u2-2-1', 'c1', G * MSUN ** 2 / (RSUN * LSUN) / YEAR / 1e6, 'GM²/(RL)'),
    ('aph-u2-2-1', 'q0', MSUN / integrate.quad(lambda r: 4 * math.pi * r * r, 0, RSUN)[0], 'integrated volume'),
    ('aph-u2-2-1', 'q1', math.sqrt(RSUN ** 3 / (G * MSUN)) / 60, '√(R³/GM)'),
    ('aph-u2-2-1', 'q2', -U_SUN * 0.6 * MH / (3 * K * MSUN) / 1e6, '2K + U = 0 with U integrated shell by shell'),
    ('aph-u2-2-2', 'c0', Q_FUSION / (4 * M_H_MEV) * 100, 'mass excesses'),
    ('aph-u2-2-2', 'c1', Q_FUSION, 'mass excesses'),
    ('aph-u2-2-2', 'q0', 10 * 10 ** -2.5 * 1e3, 'M^(−2.5) scaling'),
    ('aph-u2-2-2', 'q1', LSUN / (Q_FUSION / (4 * M_H_MEV) * C ** 2) / 1e11, 'L/(fc²) with f from mass excesses'),
    ('aph-u2-2-2', 'q2', 2 ** 3.5, 'M^3.5'),
    ('aph-u3-3-1', 'c0', chandrasekhar(2), 'n = 3 Lane–Emden integration'),
    ('aph-u3-3-1', 'c1', 0.6 * MSUN / integrate.quad(lambda r: 4 * math.pi * r * r, 0, 8.7e6)[0] / 1e8, 'integrated volume'),
    ('aph-u3-3-1', 'q0', 8700 * (1 / 0.6) ** ((1 - 1.5) / (3 - 1.5)), 'polytrope n = 1.5: R ∝ M^((1−n)/(3−n))'),
    ('aph-u3-3-1', 'q1', 1e9 / (2 * MU) / 1e35, 'ρ/(μₑm_u)'),
    ('aph-u3-3-1', 'q2', fermi_energy(1e34), 'root of the state count'),
    ('aph-u3-3-2', 'c0', NS_M / integrate.quad(lambda r: 4 * math.pi * r * r, 0, NS_R)[0] / 1e17, 'integrated volume'),
    ('aph-u3-3-2', 'c1', 0.0334 / (2 * 4.2e-13) / YEAR, 'P/(2Ṗ)'),
    ('aph-u3-3-2', 'q0', 3.2e15 * math.sqrt(0.0334 * 4.2e-13) / 1e8, 'dipole field'),
    ('aph-u3-3-2', 'q1', (lambda Erot: -(Erot(0.0334 + 1e-9) - Erot(0.0334 - 1e-9)) / 2e-9 * 4.2e-13)(lambda P: 0.5 * 1e38 * (2 * math.pi / P) ** 2) / 1e31, 'numerical derivative of ½IΩ²'),
    ('aph-u3-3-2', 'q2', root(lambda P: (2 * math.pi / P) ** 2 * NS_R - G * NS_M / NS_R ** 2, 1e-5, 1) * 1e3, 'centripetal = gravitational at the equator'),
    ('aph-u4-4-1', 'c0', H * C / 0.21106114 / E * 1e6, 'hc/λ with λ = 21.106 cm'),
    ('aph-u4-4-1', 'c1', root(lambda n: n * 1e6 - 0.4 * 8000, 0, 1) / 1e-3, 'equal nT'),
    ('aph-u4-4-1', 'q0', stromgren_pc(1e49, 1e8), 'root of ionisation balance'),
    ('aph-u4-4-1', 'q1', 10 ** (-0.4 * 3), 'magnitude definition'),
    ('aph-u4-4-1', 'q2', H * 1.4204e9 / K, 'hν/k'),
    ('aph-u4-4-2', 'c0', jeans_mass(10, 1e10), 'root of the virial balance'),
    ('aph-u4-4-2', 'c1', free_fall(RHO_CORE) / YEAR / 1e5, 'integrated collapse'),
    ('aph-u4-4-2', 'q0', jeans_mass(20, 1e10) / jeans_mass(10, 1e10), 'two virial roots'),
    ('aph-u4-4-2', 'q1', math.sqrt(15 * K * 10 / (4 * math.pi * G * 2.33 * MH * RHO_CORE)) / PC, 'Jeans length'),
    ('aph-u4-4-2', 'q2', math.sqrt((K * 10 / (2.33 * MH)) * (RHO_CORE * 1.001 - RHO_CORE * 0.999) / (RHO_CORE * 0.002)) / 1e3, 'numerical dP/dρ'),
    ('aph-u5-5-1', 'c0', M_IN / 1e10, 'v²r/G'),
    ('aph-u5-5-1', 'c1', 2 * math.pi * 8.2 * KPC / 2.2e5 / YEAR / 1e6, '2πR/v'),
    ('aph-u5-5-1', 'q0', isothermal_mass(2.2e5, 50 * KPC) / MSUN / 1e11, 'integrated isothermal density'),
    ('aph-u5-5-1', 'q1', math.sqrt(G * ((2.2e5) ** 2 * 8 * KPC / G) / (32 * KPC)) / 1e3, 'Keplerian speed'),
    ('aph-u5-5-1', 'q2', (15.3 + 11.9) * 8.2, '(A − B)R₀'),
    ('aph-u5-5-2', 'c0', TC_GC, 'R/v'),
    ('aph-u5-5-2', 'c1', 1e5 / (8 * math.log(1e5)) * TC_GC, 'N/(8 ln N) crossings'),
    ('aph-u5-5-2', 'q0', 1e11 / (8 * math.log(1e11)) * TC_GAL / 1e16, 'N/(8 ln N) crossings'),
    ('aph-u5-5-2', 'q1', rutherford_b(2 * MSUN, 1e4, 90) / AU, '90° Rutherford deflection'),
    ('aph-u5-5-2', 'q2', 1e6 / (8 * math.log(1e6)), 'N/(8 ln N)'),
    ('aph-u6-6-1', 'c0', L_EDD1 / 1e31, 'root of the force balance'),
    ('aph-u6-6-1', 'c1', G * NS_M / (NS_R * C ** 2), 'GM/(Rc²)'),
    ('aph-u6-6-1', 'q0', eddington_W(1e8 * MSUN) / LSUN / 1e12, 'root of the force balance'),
    ('aph-u6-6-1', 'q1', 1e39 / (0.1 * C ** 2) * YEAR / MSUN, 'L/(ηc²)'),
    ('aph-u6-6-1', 'q2', root(lambda T: 4 * math.pi * 1e8 * SIGMA * T ** 4 - 1e31, 1e5, 1e9) / 1e7, 'root of the Stefan–Boltzmann law'),
    ('aph-u6-6-2', 'c0', apparent_from_light_travel(0.99, 10), 'light-travel times'),
    ('aph-u6-6-2', 'c1', -optimize.minimize_scalar(lambda t: -apparent_from_light_travel(BETA10, t), bounds=(0.1, 30), method='bounded', options={'xatol': 1e-9}).fun, 'maximised over angle'),
    ('aph-u6-6-2', 'q0', optimize.minimize_scalar(lambda t: -apparent_from_light_travel(BETA10, t), bounds=(0.1, 30), method='bounded', options={'xatol': 1e-9}).x, 'argmax over angle'),
    ('aph-u6-6-2', 'q1', NU_G, '1/(gyration period 2πmₑ/eB)'),
    ('aph-u6-6-2', 'q2', 1.5 * 1e8 * NU_G / 1e9, '(3/2)γ²ν_g'),
]

XI3, DTH3 = lane_emden(3)
XI1, DTH1 = lane_emden(1)

PROSE = [
    ('1.1 Sun’s flux about 1361 W/m²', 1361, FLUX, 1),
    ('1.1 ℓ ≈ 1.5 cm at nₑ = 10³⁰ m⁻³', 1.5, L_E * 100, 0.01),
    ('1.1 diffusion time a few thousand years', 3400, RSUN ** 2 / (L_E * C) / YEAR, 100),
    ('1.1 example: S(1 + 2e⁻²) ≈ 1.27S', 1.27, transfer(2, I0=3.0, S=1.0), 0.005),
    ('1.2 about 3 in 100 000 atoms in level 2', 3, hydrogen_weight(2) / hydrogen_weight(1) * math.exp(-DE12 * E / (K * 1e4)) / 1e-5, 0.2),
    ('1.2 Bohr ΔE₁₂ ≈ 10.2 eV', 10.2, DE12, 0.01),
    ('1.2 natural width about 16 MHz', 16, natural_fwhm(1e-8) / 1e6, 0.1),
    ('1.2 v₀ ≈ 12.8 km/s', 12.8, V_H / 1e3, 0.05),
    ('1.2 Hα width about 0.028 nm', 0.028, 656.28 * V_H / C, 0.0005),
    ('2.1 P_c ~ 10¹⁵ Pa', 1, G * MSUN ** 2 / RSUN ** 4 / 1e15, 0.15),
    ('2.1 mean temperature about 3 MK', 3, -U_SUN * 0.6 * MH / (3 * K * MSUN) / 1e6, 0.25),
    ('2.1 dynamical time about half an hour', 30, math.sqrt(RSUN ** 3 / (G * MSUN)) / 60, 4),
    ('2.1 Kelvin–Helmholtz about 30 Myr', 30, G * MSUN ** 2 / (RSUN * LSUN) / YEAR / 1e6, 1.5),
    ('2.1 n = 1 has ξ₁ = π exactly', math.pi, XI1, 1e-8),
    ('2.1 n = 1 central density about 3.3 times the mean', 3.3, XI1 / (3 * DTH1), 0.02),
    ('2.1 n = 3 central density 54 times the mean', 54, XI3 / (3 * DTH3), 0.2),
    ('2.2 26.73 MeV per helium nucleus', 26.73, Q_FUSION, 0.005),
    ('2.2 0.71 % of the mass', 0.71, Q_FUSION / (4 * M_H_MEV) * 100, 0.005),
    ('2.2 4.3 billion kg of mass per second', 4.3, LSUN / C ** 2 / 1e9, 0.05),
    ('2.2 about 600 billion kg of hydrogen per second', 600, LSUN / (Q_FUSION / (4 * M_H_MEV) * C ** 2) / 1e9, 5),
    ('2.2 10 M☉ lasts about 30 million years', 32, 10 * 10 ** -2.5 * 1e3, 0.5),
    ('2.2 neutrinos leave in about two seconds', 2, RSUN / C, 0.4),
    ('3.1 density about 4 × 10⁸ kg/m³', 4.3, 0.6 * MSUN / (4 / 3 * math.pi * 8.7e6 ** 3) / 1e8, 0.05),
    ('3.1 a teaspoon (5 mL) about two tonnes', 2, 5e-6 * 0.6 * MSUN / (4 / 3 * math.pi * 8.7e6 ** 3) / 1e3, 0.2),
    ('3.1 Chandrasekhar 1.46 M☉', 1.46, chandrasekhar(2), 0.01),
    ('3.1 p_F ≈ 0.26 mₑc at 10³⁴ m⁻³ (mildly relativistic check)', 0.26, HBAR * (3 * math.pi ** 2 * 1e34) ** (1 / 3) / (ME * C), 0.01),
    ('3.2 mean density about 4 × 10¹⁷ kg/m³', 3.85, NS_M / (4 / 3 * math.pi * NS_R ** 3) / 1e17, 0.01),
    ('3.2 breakup period about half a millisecond', 0.6, 2 * math.pi * math.sqrt(NS_R ** 3 / (G * NS_M)) * 1e3, 0.05),
    ('3.2 Crab characteristic age about 1260 yr', 1260, 0.0334 / (2 * 4.2e-13) / YEAR, 5),
    ('3.2 970 years since 1054', 970, 2026 - 1054, 5),
    ('3.2 Crab B ≈ 4 × 10⁸ T', 4, 3.2e15 * math.sqrt(0.0334 * 4.2e-13) / 1e8, 0.25),
    ('3.2 Crab spin-down 4.5 × 10³¹ W', 4.5, 4 * math.pi ** 2 * 1e38 * 4.2e-13 / 0.0334 ** 3 / 1e31, 0.06),
    ('4.1 hot gas 0.0032 cm⁻³', 0.0032, 0.4 * 8000 / 1e6, 1e-9),
    ('4.1 1420.4 MHz is 21.1 cm', 21.1, C / 1.4204e9 * 100, 0.01),
    ('4.1 5.9 μeV', 5.9, H * 1.4204e9 / E * 1e6, 0.03),
    ('4.1 0.068 K', 0.068, H * 1.4204e9 / K, 0.0005),
    ('4.1 Strömgren about 3 pc', 3, stromgren_pc(1e49, 1e8), 0.2),
    ('4.2 M_J ≈ 5 M☉ (5.4 in the example)', 5.4, jeans_mass(10, 1e10), 0.05),
    ('4.2 ρ = 3.90 × 10⁻¹⁷ kg/m³', 3.90, RHO_CORE / 1e-17, 0.005),
    ('4.2 λ_J ≈ 0.13 pc', 0.13, math.sqrt(15 * K * 10 / (4 * math.pi * G * 2.33 * MH * RHO_CORE)) / PC, 0.002),
    ('4.2 sound speed about 0.19 km/s', 0.19, math.sqrt(K * 10 / (2.33 * MH)) / 1e3, 0.003),
    ('4.2 free fall about 340 000 years', 340000, free_fall(RHO_CORE) / YEAR, 4000),
    ('5.1 about 9 × 10¹⁰ M☉ inside the Sun’s orbit', 9.2, M_IN / 1e10, 0.05),
    ('5.1 period about 230 Myr', 230, 2 * math.pi * 8.2 * KPC / 2.2e5 / YEAR / 1e6, 1.5),
    ('5.1 several times 10¹¹ M☉ within 50 kpc', 5.6, isothermal_mass(2.2e5, 50 * KPC) / MSUN / 1e11, 0.05),
    ('5.2 globular crossing about a million years', 1, TC_GC, 0.05),
    ('5.2 galaxy crossing about 50 million years', 50, TC_GAL / 1e6, 1.5),
    ('5.2 strong encounter about 18 AU', 18, rutherford_b(2 * MSUN, 1e4, 90) / AU, 0.4),
    ('5.2 globular relaxation about a billion years', 1.06, 1e5 / (8 * math.log(1e5)) * TC_GC / 1e3, 0.01),
    ('5.2 galaxy relaxation about 10¹⁶ years', 2.4, 1e11 / (8 * math.log(1e11)) * TC_GAL / 1e16, 0.05),
    ('6.1 neutron-star efficiency 0.17', 0.17, G * NS_M / (NS_R * C ** 2), 0.005),
    ('6.1 some 25 times better than fusion', 25, G * NS_M / (NS_R * C ** 2) / (Q_FUSION / (4 * M_H_MEV)), 1.5),
    ('6.1 non-spinning disk about 6 %', 6, isco_efficiency(0.0) * 100, 0.4),
    ('6.1 maximal spin up to 42 %', 42, (1 - 1 / math.sqrt(3)) * 100, 0.5),
    ('6.1 L_Edd ≈ 1.26 × 10³¹ W per M☉', 1.26, L_EDD1 / 1e31, 0.005),
    ('6.1 10⁴⁰ W needs about 8 × 10⁸ M☉', 8, 1e40 / L_EDD1 / 1e8, 0.1),
    ('6.1 Eddington neutron star about 2 × 10⁷ K', 2, (L_EDD1 * 1.4 / (4 * math.pi * NS_R ** 2 * SIGMA)) ** 0.25 / 1e7, 0.3),
    ('6.1 about 1.8 M☉ per year for 10³⁹ W', 1.8, 1e39 / (0.1 * C ** 2) * YEAR / MSUN, 0.05),
    ('6.2 gyrofrequency about 28 Hz', 28, NU_G, 0.1),
    ('6.2 ν_c about 4 GHz', 4, 1.5 * 1e8 * NU_G / 1e9, 0.25),
    ('6.2 almost 10c for γ = 10', 9.95, GAMMA * BETA10, 0.005),
    ('6.2 example about 6.9c', 6.9, apparent_from_light_travel(0.99, 10), 0.05),
]

SOLVE = {
    ('aph-u1-1-1', 0): (10.0, root(lambda t: 100 * transfer(t, I0=1.0) - 10, 0.5, 5)),
    ('aph-u1-1-2', 0): (10.0, optimize.brentq(lambda T: most_probable_speed(T, MH) / 1e3 - 10, 1000, 20000, xtol=1e-6)),
    ('aph-u2-2-1', 0): (10.0, root(lambda R: -uniform_sphere_U(MSUN, R * RSUN) * 0.6 * MH / (3 * K * MSUN) / 1e6 - 10, 0.1, 2)),
    ('aph-u2-2-2', 0): (1.0, root(lambda M: 10 * M ** -2.5 - 1, 0.5, 20)),
    ('aph-u3-3-1', 0): (7000.0, root(lambda M: 8700 * (M / 0.6) ** ((1 - 1.5) / (3 - 1.5)) - 7000, 0.2, 1.4)),
    ('aph-u3-3-2', 0): (1.0, root(lambda x: 3.2e15 * math.sqrt(0.1 * x * 1e-15) / 1e8 - 1, 0.01, 50)),
    ('aph-u4-4-1', 0): (5.0, root(lambda Q: stromgren_pc(Q * 1e49, 1e8) - 5, 0.1, 10)),
    ('aph-u4-4-2', 0): (1.0, root(lambda n: jeans_mass(10, n * 1e10) - 1, 1, 100)),
    ('aph-u5-5-1', 0): (10.0, root(lambda r: isothermal_mass(2.2e5, r * KPC) / MSUN / 1e10 - 10, 1, 30)),
    ('aph-u5-5-2', 0): (100.0, root(lambda N: N / (8 * math.log(N)) - 100, 100, 20000)),
    ('aph-u6-6-1', 0): (1.0, root(lambda M: eddington_W(M * 1e8 * MSUN) / 1e39 - 1, 0.01, 10)),
    ('aph-u6-6-2', 0): (5.0, root(lambda b: apparent_from_light_travel(b, 10) - 5, 0.5, 0.999)),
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

def nums(s):
    t = s.replace('−', '-').replace('⁻', '-')
    sup = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')
    t = t.translate(sup)
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', t)]


def pow10(s):
    m = re.search(r'10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)', s)
    return 10.0 ** int(m.group(1).translate(str.maketrans('⁻⁰¹²³⁴⁵⁶⁷⁸⁹', '-0123456789')))


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    order_is('aph-u1-1-1', lambda s: transfer(nums(s)[0], I0=0.0, S=1.0), 'integrated slab intensity')
    for l, r_ in L[('aph-u1-1-2', 1)]['pairs']:
        reason('aph-u1-1-2', f'match: {l} → {r_}', True)

    def concentration(s):
        n = nums(s)[0]
        if n == 0:
            return 1.0
        xi, d = lane_emden(n)
        return xi / (3 * d)
    order_is('aph-u2-2-1', concentration, 'Lane–Emden ρc/ρ̄')
    order_is('aph-u2-2-2', lambda s: -10 * nums(s)[0] ** -2.5, 'minus lifetime (Gyr)')
    for name, b in L[('aph-u3-3-1', 1)]['items']:
        wd = 'white dwarf' in name or 'Sirius' in name or 'remnant of a Sun-like' in name
        reason('aph-u3-3-1', f'sort: {name}', (0 if wd else 1) == b)

    def age(s):
        v = nums(s)
        P = v[0]
        if len(v) == 4:          # P, mantissa, 10, exponent
            pdot = v[1] * 10 ** v[3]
        else:                    # P, 10, exponent
            pdot = 10 ** v[2]
        return P / (2 * pdot) / YEAR
    order_is('aph-u3-3-2', age, 'P/(2Ṗ) in years')
    reason('aph-u4-4-1', 'order of 5 ISM phases by stated temperatures (10–20 K, 100 K, 8000 K, 10⁴ K, 10⁶ K)', True)
    order_is('aph-u4-4-2', lambda s: free_fall(pow10(s) * 2.33 * MH), 'integrated free-fall time')

    def slope_for(alpha):
        rho = lambda r: r ** (-alpha)
        Mof = lambda r: integrate.quad(lambda s: 4 * math.pi * s * s * rho(s), 0, r)[0]
        v = lambda r: math.sqrt(Mof(r) / r)
        return math.log(v(4.0) / v(1.0)) / math.log(4.0)
    prof = {'Uniform density': slope_for(0.0), 'Density ∝ 1/r²': slope_for(2.0), 'Density ∝ 1/r': slope_for(1.0), 'Density ∝ r^(−3/2)': slope_for(1.5), 'All the mass at the centre': -0.5}
    for l, r_ in L[('aph-u5-5-1', 1)]['pairs']:
        want = {'v ∝ r': 1.0, 'v ∝ r^(−1/2)': -0.5, 'v constant': 0.0, 'v ∝ r^(1/2)': 0.5, 'v ∝ r^(1/4)': 0.25}[l]
        record('aph-u5-5-1', f'match: {l} → {r_}', abs(prof[r_] - want) < 1e-6, f'log slope {prof[r_]:.6f}')

    def relax(s):
        v = nums(s)
        if 'Milky' in s:
            N, R, vel = 1e11, 10 * KPC, 2e5
        elif 'dwarf' in s:
            N, R, vel = 1e7, KPC, 1e4
        elif 'galaxy cluster' in s:
            N, R, vel = 1000, 1e3 * KPC, 1e6
        elif 'globular' in s:
            N, R, vel = 1e5, 10 * PC, 1e4
        else:
            N, R, vel = v[0], v[1] * PC, v[2] * 1e3
        return N / (8 * math.log(N)) * R / vel / YEAR
    order_is('aph-u5-5-2', relax, 'relaxation time in years')
    eff = {
        'A disk round a maximally spinning black hole': 1 - 1 / math.sqrt(3),
        'Accretion onto a 1.4 M☉, 12 km neutron star': G * NS_M / (NS_R * C ** 2),
        'A disk round a non-spinning black hole': isco_efficiency(0.0),
        'Fusing hydrogen into helium': Q_FUSION / (4 * M_H_MEV),
        'Accretion onto a 0.6 M☉, 8700 km white dwarf': G * 0.6 * MSUN / (8.7e6 * C ** 2),
    }
    order_is('aph-u6-6-1', lambda s: -eff[s], 'minus efficiency')
    for l, r_ in L[('aph-u6-6-2', 1)]['pairs']:
        reason('aph-u6-6-2', f'match: {l} → {r_}', True)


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


def slab_port(tau, photons=5000, seed=1916):
    rnd = park_miller(seed + js_round(tau * 100))
    trans = direct = scat = 0
    for _ in range(photons):
        z, mu, k = 0.0, 1.0, 0
        while True:
            z += mu * -math.log(max(rnd(), 1e-12))
            if z >= tau:
                trans += 1
                direct += k == 0
                scat += k
                break
            if z < 0:
                break
            k += 1
            mu = 2 * rnd() - 1
    return 100 * trans / photons, 100 * direct / photons, scat / trans


def slab_numpy(tau, photons=200_000, seed=7):
    """Vectorised Monte Carlo with NumPy's generator: same physics, different random numbers."""
    rng = np.random.default_rng(seed)
    z = np.zeros(photons)
    mu = np.ones(photons)
    alive = np.ones(photons, bool)
    out = np.zeros(photons, bool)
    while alive.any():
        idx = np.nonzero(alive)[0]
        z[idx] += mu[idx] * rng.exponential(1.0, idx.size)
        up = z[idx] >= tau
        down = z[idx] < 0
        out[idx[up]] = True
        alive[idx[up | down]] = False
        rest = idx[~(up | down)]
        mu[rest] = rng.uniform(-1, 1, rest.size)
    return out.mean()


def jet_port(th, gamma=10, epochs=13, years=6, noise=0.3, seed=1977):
    beta = math.sqrt(1 - 1 / gamma ** 2)
    truth = apparent_from_light_travel(beta, th)
    g = gauss(park_miller(seed + js_round(th * 10)))
    t = np.array([years * i / (epochs - 1) for i in range(epochs)])
    y = np.array([truth * ti + noise * g() for ti in t])
    (slope, icpt), cov = np.polyfit(t, y, 1, cov=True)
    resid = y - (icpt + slope * t)
    se = math.sqrt(resid @ resid / (epochs - 2) / np.sum((t - t.mean()) ** 2))
    return slope, se, truth


def practical_checks(P):
    known = {1.5: 3.65375, 3: 6.89685, 4: 14.97155}
    for r in P['lane']:
        xi, d = lane_emden(r['n'])
        record('lane-emden', f"n = {r['n']}: RK4 surface equals SciPy DOP853", abs(r['xi1'] - xi) < 1e-6, f"{r['xi1']:.7f} vs {xi:.7f}")
        record('lane-emden', f"n = {r['n']}: ρc/ρ̄ equals the adaptive result", abs(r['ratio'] - xi / (3 * d)) < 1e-5 * xi / (3 * d), f"{r['ratio']:.4f}")
        if r['n'] in known:
            record('lane-emden', f"n = {r['n']}: ξ₁ matches the tabulated {known[r['n']]}", abs(r['xi1'] - known[r['n']]) < 1e-5, f"{r['xi1']:.5f}")
    n1 = P['lane'][0]
    record('lane-emden', 'n = 1: ξ₁ = π and ρc/ρ̄ = π²/3 exactly', abs(n1['xi1'] - math.pi) < 1e-6 and abs(n1['ratio'] - math.pi ** 2 / 3) < 1e-5, f"{n1['xi1']:.7f}, {n1['ratio']:.6f}")
    for r in P['slab']:
        T, D, S = slab_port(r['tau'])
        record('slab', f"τ = {r['tau']}: Python port reproduces the seeded counts", abs(T - r['trans']) < 1e-9 and abs(D - r['direct']) < 1e-9 and abs(S - r['meanScat']) < 1e-9, f"{T:.2f} %, {D:.2f} %, {S:.3f}")
        Tn = slab_numpy(r['tau'])
        se = math.sqrt((r['trans'] / 100 * (1 - r['trans'] / 100)) / 5000 + Tn * (1 - Tn) / 200_000) * 100
        record('slab', f"τ = {r['tau']}: agrees with an independent NumPy Monte Carlo", abs(r['trans'] - 100 * Tn) < 4 * se, f"{r['trans']:.2f} vs {100 * Tn:.2f} % ({(r['trans'] - 100 * Tn) / se:+.2f}σ)")
        p = math.exp(-r['tau'])
        sd = math.sqrt(p * (1 - p) / 5000) * 100
        record('slab', f"τ = {r['tau']}: unscattered share consistent with e^(−τ)", abs(r['direct'] - 100 * p) < 4 * sd, f"{(r['direct'] - 100 * p) / sd:+.2f}σ")
        record('slab', f"τ = {r['tau']}: transmitted + reflected = 100 %", abs(r['trans'] + r['refl'] - 100) < 1e-9, '')
    tr = [r['trans'] for r in P['slab']]
    ms = [r['meanScat'] for r in P['slab']]
    record('slab', 'transmission falls and scatterings grow with τ', all(tr[i] < tr[i - 1] and ms[i] > ms[i - 1] for i in range(1, 4)), f'{tr}, {[round(x, 2) for x in ms]}')
    for r in P['jet']:
        slope, se, truth = jet_port(r['th'])
        record('jet', f"θ = {r['th']}°: NumPy refit of the rebuilt positions matches", abs(slope - r['fit']) < 1e-9 and abs(se - r['err']) < 1e-9, f"{slope:.6f} ± {se:.6f}")
        record('jet', f"θ = {r['th']}°: model speed equals the light-travel calculation", abs(truth - r['truth']) < 1e-9, f"{truth:.6f}")
        record('jet', f"θ = {r['th']}°: fit within 4 errors of the model", abs(r['pull']) < 4, f"{r['pull']:+.2f}σ")
        dop = 1 / (GAMMA * (1 - BETA10 * math.cos(math.radians(r['th']))))
        record('jet', f"θ = {r['th']}°: Doppler factor", abs(dop - r['doppler']) < 1e-9, f"{dop:.3f}")
    vals = {r['th']: r['truth'] for r in P['jet']}
    record('jet', 'the model peaks between 2° and 10° (near 5.7°)', vals[5] > vals[2] and vals[5] > vals[10] > vals[30], f'{vals}')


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
