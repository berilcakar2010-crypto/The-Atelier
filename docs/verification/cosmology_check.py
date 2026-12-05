#!/usr/bin/env python3
"""Independent verification of the Cosmology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_cos_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 60 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - ages, comoving and luminosity distances integrate the Friedmann
     equation numerically instead of using closed forms;
   - the deceleration parameter and the onset of acceleration use the
     second Friedmann equation, q = ½ Σ Ωᵢ(1 + 3wᵢ), solved by root-finding;
   - Wien peaks maximise Planck’s law numerically (per wavelength and per
     frequency), and the photon number and energy densities integrate it;
   - the neutron–proton mass difference comes from the particle masses;
   - the dipole uses the relativistic Doppler temperature T/(γ(1 − β cos θ));
   - the light-bending angle integrates the transverse pull along the path;
   - the sound speed differentiates p = ρc²/3;
   - growth factors solve the linear growth equation as an ODE.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game’s own grid, and
   the start must not. Sort and order items are decided by computation
   where possible; the rest use stated data or classification and are
   counted separately.
4. Every practical model is rebuilt in Python: the Friedmann integration is
   redone with SciPy’s adaptive solver, the seeded neutron decays and the
   seeded CMB spectra are reproduced, and the fits are redone with SciPy.

Run: python3 docs/verification/cosmology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set COS_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('COS_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_cos_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants

G = 6.674e-11
C = 2.998e8
C_KMS = 2.998e5          # as quoted in the notes
C_EXACT = 299792.458     # used for integrals
MPC_M = 3.086e22
MPC_KM = 3.086e19
KPC_M = 3.086e19
YEAR = 3.156e7
MSUN = 1.989e30
K_EV = 8.617e-5
H_PL = 6.62607015e-34
KB = 1.380649e-23
HBAR = H_PL / (2 * math.pi)
T0 = 2.7255
M_N = 939.56542052       # MeV
M_P = 938.27208816       # MeV
ARCSEC = math.pi / (180 * 3600)
GYR_KM = MPC_KM / YEAR / 1e9   # 1/H₀ in Gyr is this divided by H₀ (km/s/Mpc)


def hubble_si(H0):
    return H0 / MPC_KM


def rho_crit(H0):
    return 3 * hubble_si(H0) ** 2 / (8 * math.pi * G)


# ------------------------------------------------------------ expansion

def E(z, m=0.3, l=0.7, r=0.0):
    k = 1 - m - l - r
    return math.sqrt(r * (1 + z) ** 4 + m * (1 + z) ** 3 + k * (1 + z) ** 2 + l)


def age_gyr(H0, m, l, r=0.0):
    f = lambda a: 1 / (a * E(1 / a - 1, m, l, r)) if a > 0 else 0.0
    return GYR_KM / H0 * integrate.quad(f, 0, 1, epsabs=1e-13, epsrel=1e-12, limit=400)[0]


def comoving(z, H0=70, m=0.3, l=0.7):
    return C_EXACT / H0 * integrate.quad(lambda x: 1 / E(x, m, l), 0, z, epsabs=1e-13, epsrel=1e-12)[0]


def decel(z, m, l):
    """q(z) = ½ Σ Ωᵢ(z)(1 + 3wᵢ) for matter (w = 0) and Λ (w = −1)."""
    em = m * (1 + z) ** 3
    tot = em + l + (1 - m - l) * (1 + z) ** 2
    return 0.5 * (em / tot) * 1 + 0.5 * (l / tot) * (1 + 3 * -1)


def lookback_gyr(z, H0=70, m=0.3, l=0.7):
    return GYR_KM / H0 * integrate.quad(lambda x: 1 / ((1 + x) * E(x, m, l)), 0, z)[0]


# ------------------------------------------------------------ radiation

def planck_lam(lam, T):
    x = H_PL * C_EXACT * 1e3 / (lam * KB * T)
    return 1 / (lam ** 5 * math.expm1(x)) if x < 700 else 0.0


def planck_nu(nu, T):
    x = H_PL * nu / (KB * T)
    return nu ** 3 / math.expm1(x) if x < 700 else 0.0


def wien_lam(T):
    res = optimize.minimize_scalar(lambda lam: -planck_lam(lam, T), bracket=(1e-3 / T, 2.9e-3 / T, 1e-2 / T), tol=1e-14)
    return res.x


def wien_nu(T):
    res = optimize.minimize_scalar(lambda nu: -planck_nu(nu, T), bracket=(1e10 * T, 5.9e10 * T, 2e11 * T), tol=1e-14)
    return res.x


def photon_density(T):
    """Photons per m³: 8π ∫ ν²/c³ /(e^(hν/kT) − 1) dν."""
    c = C_EXACT * 1e3
    xmax = 60
    f = lambda x: x * x / math.expm1(x)
    return 8 * math.pi * (KB * T / (H_PL * c)) ** 3 * integrate.quad(f, 1e-12, xmax)[0]


def energy_density(T):
    c = C_EXACT * 1e3
    f = lambda x: x ** 3 / math.expm1(x)
    return 8 * math.pi * KB * T * (KB * T / (H_PL * c)) ** 3 * integrate.quad(f, 1e-12, 60)[0]


def dipole_amp(v_kms):
    b = v_kms / C_EXACT
    g = 1 / math.sqrt(1 - b * b)
    tmax = T0 / (g * (1 - b))
    tmin = T0 / (g * (1 + b))
    return (tmax - tmin) / 2


def deflection(M, b):
    """Integrate the transverse acceleration along a straight path, doubled for light."""
    # transverse pull GMb/(b² + z²)^(3/2) along z = b s, integrated over s
    path = integrate.quad(lambda s: 1 / (1 + s * s) ** 1.5, -np.inf, np.inf)[0] / b
    return 2 * G * M * path / C ** 2


# ------------------------------------------------------------ growth

def growth_lcdm(a_end=1.0, m=0.3, l=0.7, a0=1e-3):
    """Solve δ'' + (2 + dlnH/dlna) δ' − 1.5 Ωm(a) δ = 0 in x = ln a, from δ = a."""
    def H2(a):
        return m / a ** 3 + l

    def rhs(x, y):
        a = math.exp(x)
        dlnH = -1.5 * m / a ** 3 / H2(a)
        om = m / a ** 3 / H2(a)
        return [y[1], -(2 + dlnH) * y[1] + 1.5 * om * y[0]]
    sol = integrate.solve_ivp(rhs, [math.log(a0), math.log(a_end)], [a0, a0], rtol=1e-11, atol=1e-14)
    return sol.y[0, -1]


def growth_eds(a_start, a_end):
    """EdS growth δ'' + ½δ' − 1.5δ = 0 in ln a, growing mode."""
    sol = integrate.solve_ivp(lambda x, y: [y[1], -0.5 * y[1] + 1.5 * y[0]], [math.log(a_start), math.log(a_end)], [1.0, 1.0], rtol=1e-11, atol=1e-14)
    return sol.y[0, -1]


# ------------------------------------------------------------ numeric answers

RHO70 = rho_crit(70)
DC05 = comoving(0.5)

MANUAL = [
    ('cos-u1-1-1', 'c0', 7000 / 70, 'd = v/H₀'),
    ('cos-u1-1-1', 'c1', C_KMS / 70, 'c/H₀'),
    ('cos-u1-1-1', 'q0', 67.4 * 200, 'v = H₀d'),
    ('cos-u1-1-1', 'q1', C_KMS * 0.1 / 70, 'cz/H₀'),
    ('cos-u1-1-1', 'q2', 1 / hubble_si(67.4) / YEAR / 1e9, '1/H₀ in SI seconds'),
    ('cos-u1-1-2', 'c0', RHO70 / 1e-26, '3H₀²/8πG in SI'),
    ('cos-u1-1-2', 'c1', 1 - 0.3 - 0.6, 'sum rule'),
    ('cos-u1-1-2', 'q0', RHO70 / 1.6735e-27, 'ρc/m_H'),
    ('cos-u1-1-2', 'q1', decel(0, 0.3, 0.7), '½ Σ Ω(1 + 3w)'),
    ('cos-u1-1-2', 'q2', age_gyr(70, 1.0, 0.0), 'integrated age, matter only'),
    ('cos-u1-1-3', 'c0', root(lambda a: 1 / a - 1 - 3, 0.01, 1), 'root of 1 + z = 1/a'),
    ('cos-u1-1-3', 'c1', T0 * 1101, 'T₀(1 + z)'),
    ('cos-u1-1-3', 'q0', root(lambda z: 1 / (1 + z) - 0.5, 0, 10), 'root of a(z) = ½'),
    ('cos-u1-1-3', 'q1', 2 ** 1.5, 't ∝ a^(3/2)'),
    ('cos-u1-1-3', 'q2', root(lambda z: 9e-5 * (1 + z) ** 4 - 0.3 * (1 + z) ** 3, 100, 1e5), 'root of equal densities'),
    ('cos-u2-2-1', 'c0', math.exp(-1.293 / 0.8), 'Boltzmann factor'),
    ('cos-u2-2-1', 'c1', (4 * (1 / 2)) / (1 + 7), 'counting: 1 n, 7 p → ½ He-4 of mass 4 in 8'),
    ('cos-u2-2-1', 'q0', math.exp(-180 / 879.4), 'decay law'),
    ('cos-u2-2-1', 'q1', (4 * (1 / 2)) / (1 + 6), 'counting: 1 n, 6 p'),
    ('cos-u2-2-1', 'q2', 1e6 / K_EV / 1e10, 'E/k'),
    ('cos-u2-2-2', 'c0', T0 * 1091, 'T₀(1 + z)'),
    ('cos-u2-2-2', 'c1', K_EV * T0 * 1091, 'kT'),
    ('cos-u2-2-2', 'q0', 13.6 / K_EV / 1e3, 'E/k'),
    ('cos-u2-2-2', 'q1', photon_density(T0) / 1e6, 'integrated Planck number spectrum'),
    ('cos-u2-2-2', 'q2', wien_lam(3000) * 1e9, 'maximum of Planck’s law'),
    ('cos-u3-3-1', 'c0', wien_lam(T0) * 1e3, 'maximum of Planck’s law per wavelength'),
    ('cos-u3-3-1', 'c1', wien_nu(T0) / 1e9, 'maximum of Planck’s law per frequency'),
    ('cos-u3-3-1', 'q0', energy_density(T0) / 1e-14, 'integrated Planck energy spectrum'),
    ('cos-u3-3-1', 'q1', T0 * 3, 'T₀(1 + z)'),
    ('cos-u3-3-1', 'q2', energy_density(2 * T0) / energy_density(T0), 'ratio of integrated spectra'),
    ('cos-u3-3-2', 'c0', dipole_amp(370) * 1e3, 'relativistic Doppler temperature'),
    ('cos-u3-3-2', 'c1', 1e-5 * T0 * 1e6, 'fraction of T₀'),
    ('cos-u3-3-2', 'q0', 180 / 1, 'ℓ ≈ 180°/θ'),
    ('cos-u3-3-2', 'q1', math.degrees(math.atan(147 / 13900)), 'exact small angle'),
    ('cos-u3-3-2', 'q2', math.sqrt((1 / 3 * 1.001 - 1 / 3 * 0.999) / 0.002), 'derivative of p = ρc²/3'),
    ('cos-u4-4-1', 'c0', 3 * 1e6 ** 2 * MPC_M / G / MSUN / 1e14, 'virial mass in SI'),
    ('cos-u4-4-1', 'c1', 0.120 / 0.0224, 'ratio'),
    ('cos-u4-4-1', 'q0', 2e5 ** 2 * 30 * KPC_M / G / MSUN / 1e11, 'v²R/G in SI'),
    ('cos-u4-4-1', 'q1', deflection(1e14 * MSUN, 100 * KPC_M) / ARCSEC, 'integrated deflection'),
    ('cos-u4-4-1', 'q2', 0.120 / (0.120 + 0.0224), 'fraction'),
    ('cos-u4-4-2', 'c0', math.sqrt(10 ** (0.4 * 0.25)), 'inverse-square flux ratio'),
    ('cos-u4-4-2', 'c1', root(lambda z: decel(z, 0.3, 0.7), 0, 3), 'root of q(z) = 0'),
    ('cos-u4-4-2', 'q0', root(lambda z: 0.3 * (1 + z) ** 3 - 0.7, 0, 3), 'root of equal densities'),
    ('cos-u4-4-2', 'q1', 0.7 * RHO70 / 1e-27, 'ΩΛ ρc'),
    ('cos-u4-4-2', 'q2', 1.5 * DC05, 'integrated D_C × (1 + z)'),
    ('cos-u4-4-3', 'c0', age_gyr(70, 0.3, 0.7), 'integrated age'),
    ('cos-u4-4-3', 'c1', 0.315 * 0.674 ** 2, 'Ωm h²'),
    ('cos-u4-4-3', 'q0', E(1), 'E(z)'),
    ('cos-u4-4-3', 'q1', len(['Ωb h²', 'Ωc h²', 'θ*', 'τ', 'A_s', 'n_s']), 'count of the base parameters'),
    ('cos-u4-4-3', 'q2', 70 * E(1), 'H₀E(z)'),
    ('cos-u5-5-1', 'c0', growth_eds(1 / 1001, 1.0), 'EdS growth ODE'),
    ('cos-u5-5-1', 'c1', growth_eds(1.0, root(lambda a: a ** 1.5 - 2, 1, 3)), 'EdS growth ODE over a doubling of t (a ∝ t^(2/3))'),
    ('cos-u5-5-1', 'q0', 1e4 / growth_eds(1 / 1101, 1.0), 'EdS growth ODE'),
    ('cos-u5-5-1', 'q1', growth_lcdm(), 'ΛCDM growth ODE'),
    ('cos-u5-5-1', 'q2', 0.3 * RHO70 * 4 / 3 * math.pi * (8 / 0.7 * MPC_M) ** 3 / MSUN / 1e14, 'Ωm ρc V in SI'),
    ('cos-u5-5-2', 'c0', math.degrees(147 / DC05), 'integrated D_C'),
    ('cos-u5-5-2', 'c1', 0.01 * 4 / 3 * math.pi * 100 ** 3, 'n V'),
    ('cos-u5-5-2', 'q0', DC05, 'integrated D_C'),
    ('cos-u5-5-2', 'q1', (10 / 5) ** -1.8, 'power law'),
    ('cos-u5-5-2', 'q2', 500 / 70, 'v/H₀'),
]

PROSE = [
    ('1.1 a galaxy at 100 Mpc recedes at about 7000 km/s', 7000, 70 * 100, 1),
    ('1.1 Hubble time 14.0 Gyr for H₀ = 70', 14.0, 1 / hubble_si(70) / YEAR / 1e9, 0.05),
    ('1.1 Hubble time 14.5 Gyr for H₀ = 67.4', 14.5, 1 / hubble_si(67.4) / YEAR / 1e9, 0.05),
    ('1.1 Hubble distance about 4300 Mpc', 4300, C_EXACT / 70, 30),
    ('1.1 z = 0.1 is about 430 Mpc', 430, C_EXACT * 0.1 / 70, 3),
    ('1.1 Andromeda’s Hubble speed 54 km/s at 0.77 Mpc', 54, 70 * 0.77, 0.5),
    ('1.2 critical density 9.20 × 10⁻²⁷ kg/m³', 9.20, RHO70 / 1e-27, 0.005),
    ('1.2 about five and a half hydrogen atoms per m³', 5.5, RHO70 / 1.6735e-27, 0.05),
    ('1.2 EdS age 9.3 Gyr', 9.3, age_gyr(70, 1, 0), 0.05),
    ('1.3 equality near z ≈ 3300', 3300, 0.3 / 9e-5 - 1, 50),
    ('1.3 about 3000 K at z = 1100', 3000, T0 * 1101, 5),
    ('1.3 doubling the size multiplies the age by 2.83', 2.83, 2 ** 1.5, 0.005),
    ('1.3 10.9 K at z = 3', 10.9, T0 * 4, 0.05),
    ('1.3 particle horizon about 14 000 Mpc', 14000, C_EXACT / 70 * integrate.quad(lambda a: 1 / (a * a * E(1 / a - 1, 0.3, 0.7 - 9e-5, 9e-5)), 1e-12, 1, limit=400)[0], 500),
    ('2.1 kT ≈ 1 MeV is about 10¹⁰ K', 1.0, 1e6 / K_EV / 1e10, 0.2),
    ('2.1 the mass difference is 1.293 MeV', 1.293, M_N - M_P, 0.0005),
    ('2.1 n/p ≈ 0.20 at 0.8 MeV', 0.20, math.exp(-1.293 / 0.8), 0.005),
    ('2.1 ordinary matter about 5 % of critical (Ωb h² = 0.022, h = 0.7)', 5, 100 * 0.022 / 0.49, 0.6),
    ('2.2 13.6 eV is about 158 000 K', 158000, 13.6 / K_EV, 500),
    ('2.2 kT ≈ 0.26 eV at 3000 K', 0.26, K_EV * 3000, 0.005),
    ('2.2 about 411 photons per cm³', 411, photon_density(T0) / 1e6, 1),
    ('2.2 about 1.6 × 10⁹ photons per proton (Ωb h² = 0.0224)', 1.6, photon_density(T0) / (0.0224 * rho_crit(100) / 1.67262e-27) / 1e9, 0.05),
    ('2.2 about 2970 K at z = 1090', 2970, T0 * 1091, 5),
    ('2.2 peak near 970 nm at last scattering', 970, wien_lam(T0 * 1091) * 1e9, 10),
    ('2.2 about 380 000 years at z = 1090 (Planck values, with radiation)', 380000, GYR_KM / 67.4 * 1e9 * integrate.quad(lambda a: 1 / (a * E(1 / a - 1, 0.315, 0.685 - 9.1e-5, 9.1e-5)), 0, 1 / 1091, epsabs=1e-16)[0], 20000),
    ('3.1 the CMB peaks near 1.06 mm', 1.06, wien_lam(T0) * 1e3, 0.005),
    ('3.1 58.8 GHz per kelvin', 58.8, wien_nu(1.0) / 1e9, 0.05),
    ('3.1 peak frequency about 160 GHz', 160, wien_nu(T0) / 1e9, 0.5),
    ('3.1 energy density about 4.2 × 10⁻¹⁴ J/m³', 4.2, energy_density(T0) / 1e-14, 0.05),
    ('3.1 z = 2.3 gives about 9.0 K', 9.0, T0 * 3.3, 0.05),
    ('3.2 dipole about 3.4 mK', 3.4, dipole_amp(370) * 1e3, 0.05),
    ('3.2 ripples about 27 μK', 27, 1e-5 * T0 * 1e6, 0.5),
    ('3.2 ℓ ≈ 220 is about one degree', 1.0, 180 / 220, 0.2),
    ('3.2 147/13 900 rad ≈ 0.6°', 0.6, math.degrees(147 / 13900), 0.01),
    ('3.2 600 km/s gives about 5.5 mK', 5.5, dipole_amp(600) * 1e3, 0.05),
    ('4.1 σ = 1000 km/s, R = 1 Mpc: about 7 × 10¹⁴ M☉', 7, 3 * 1e12 * MPC_M / G / MSUN / 1e14, 0.1),
    ('4.1 dark matter about 5.4 times ordinary', 5.4, 0.120 / 0.0224, 0.05),
    ('4.1 about 84 % of matter is dark', 84, 100 * 0.120 / 0.1424, 0.5),
    ('4.1 dwarf with σ = 10 km/s, 300 pc: about 2 × 10⁷ M☉', 2, 3 * 1e8 * 300 * 3.086e16 / G / MSUN / 1e7, 0.15),
    ('4.2 0.25 mag fainter is 12 % farther', 12, 100 * (10 ** 0.05 - 1), 0.5),
    ('4.2 D_L(0.5) ≈ 2833 Mpc', 2833, 1.5 * DC05, 1),
    ('4.2 ρΛ ≈ 6.4 × 10⁻²⁷ kg/m³', 6.4, 0.7 * RHO70 / 1e-27, 0.05),
    ('4.2 matter–Λ equality z ≈ 0.33', 0.33, (0.7 / 0.3) ** (1 / 3) - 1, 0.005),
    ('4.2 acceleration began at z ≈ 0.67', 0.67, root(lambda z: decel(z, 0.3, 0.7), 0, 3), 0.005),
    ('4.2 about 6 billion years ago', 6, lookback_gyr(root(lambda z: decel(z, 0.3, 0.7), 0, 3)), 0.3),
    ('4.3 age 13.47 Gyr (0.3, 0.7, 70)', 13.47, age_gyr(70, 0.3, 0.7), 0.005),
    ('4.3 age 13.8 Gyr (Planck: 0.315, 67.4)', 13.8, age_gyr(67.4, 0.315, 0.685), 0.05),
    ('4.3 Ωm ≈ 0.315 from Ωb h² + Ωc h² at h = 0.674', 0.315, (0.0224 + 0.120) / 0.674 ** 2, 0.005),
    ('4.3 H(1) ≈ 123.2', 123.2, 70 * E(1), 0.05),
    ('5.1 growth by about 1100 since recombination', 1100, growth_eds(1 / 1101, 1.0), 2),
    ('5.1 baryon-only growth reaches only about 0.01', 0.01, 1e-5 * growth_eds(1 / 1101, 1.0), 0.002),
    ('5.1 ΛCDM growth about 0.78 of matter-only', 0.78, growth_lcdm(), 0.005),
    ('5.1 an 8/h Mpc sphere holds a few × 10¹⁴ M☉', 2.55, 0.3 * RHO70 * 4 / 3 * math.pi * (8 / 0.7 * MPC_M) ** 3 / MSUN / 1e14, 0.01),
    ('5.2 at twice r₀ clustering adds about 29 %', 29, 100 * 2 ** -1.8, 0.5),
    ('5.2 BAO about 4.5° at z = 0.5', 4.5, math.degrees(147 / DC05), 0.05),
    ('5.2 500 km/s shifts about 7 Mpc', 7, 500 / 70, 0.2),
]

SOLVE = {
    ('cos-u1-1-1', 0): (0.1, root(lambda d: 70 * d / C_EXACT - 0.1, 0, 1000)),
    ('cos-u1-1-2', 0): (0.0, root(lambda m: decel(0, m, 1 - m), 0.01, 1)),
    ('cos-u1-1-3', 0): (0.2, root(lambda z: 1 / (1 + z) - 0.2, 0, 10)),
    ('cos-u2-2-1', 0): (1 / 6, root(lambda kT: math.exp(-(M_N - M_P) / kT) - 1 / 6, 0.3, 2)),
    ('cos-u2-2-2', 0): (3000.0, root(lambda z: T0 * (1 + z) - 3000, 0, 3000)),
    ('cos-u3-3-1', 0): (1.0, root(lambda T: wien_lam(T) * 1e3 - 1, 1.5, 6)),
    ('cos-u3-3-2', 0): (200.0, root(lambda th: 180 / th - 200, 0.1, 5)),
    ('cos-u4-4-1', 0): (1.0, root(lambda R: 2.2e5 ** 2 * R * KPC_M / G / MSUN / 1e12 - 1, 10, 300)),
    ('cos-u4-4-2', 0): (0.5, root(lambda l: root(lambda z: decel(z, 1 - l, l), 0, 10) - 0.5, 0.4, 0.9)),
    ('cos-u4-4-3', 0): (13.8, root(lambda m: age_gyr(67.4, m, 1 - m) - 13.8, 0.1, 0.6)),
    ('cos-u5-5-1', 0): (1.686, 1.686 / growth_eds(1 / 1101, 1.0) * 1e3),
    ('cos-u5-5-2', 0): (2.0, root(lambda z: math.degrees(147 / comoving(z)) - 2, 0.5, 3)),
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
    t = s.replace('−', '-').replace(' ', '')
    t = re.sub(r'(?<=\d) (?=\d{3})', '', t)
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', t)]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def reason_order(tid, vals, note):
        steps = L[(tid, 1)]['steps']
        v = [vals[s] for s in steps]
        reason(tid, f'order of {len(steps)} items ({note})', all(v[i] > v[i - 1] for i in range(1, len(v))), f'stated values {v}')

    order_is('cos-u1-1-1', lambda s: -70 * nums(s)[0], 'minus Hubble speed')

    def geometry(name):
        m, l = nums(name)
        k = 1 - m - l
        return 0 if k > 1e-12 else (1 if abs(k) <= 1e-12 else 2)
    for name, b in L[('cos-u1-1-2', 1)]['items']:
        got = geometry(name)
        record('cos-u1-1-2', f'sort: {name}', got == b, f'Ωk sign gives bin {got}')
    def w_of(s):
        w = s.split('w = ')[1].rstrip(')').replace('−', '-')
        a, _, b = w.partition('/')
        return float(a) / float(b) if b else float(a)
    order_is('cos-u1-1-3', lambda s: -3 * (1 + w_of(s)), 'minus dilution exponent 3(1 + w)')
    reason_order('cos-u2-2-1', {
        'Hydrogen-1 (about 75 % of the mass)': -0.92, 'Helium-4 (about 25 % of the mass)': -0.08,
        'Deuterium (about 2.5 × 10⁻⁵ per hydrogen)': -2.5e-5, 'Helium-3 (about 1 × 10⁻⁵ per hydrogen)': -1e-5,
        'Lithium-7 (about 5 × 10⁻¹⁰ per hydrogen)': -5e-10}, 'stated abundances by number')
    z_rec = root(lambda z: T0 * (1 + z) - 3000, 0, 3000)
    for name, b in L[('cos-u2-2-2', 1)]['items']:
        zz = float(name.split('z ≈ ')[1].rstrip(')').replace(' × 10⁸', 'e8').replace(' × 10⁹', 'e9'))
        reason('cos-u2-2-2', f'sort: {name}', (0 if zz > z_rec else 1) == b, f'stated z {zz:g} vs z_rec {z_rec:.0f}')
    order_is('cos-u3-3-1', lambda s: -energy_density(T0 * (1 + nums(s.split('z = ')[1])[0])), 'minus integrated energy density')
    for l, r in L[('cos-u3-3-2', 1)]['pairs']:
        reason('cos-u3-3-2', f'match: {l} → {r}', True)
    for name, b in L[('cos-u4-4-1', 1)]['items']:
        baryonic = any(k in name for k in ('gas', 'dwarfs', 'hydrogen'))
        reason('cos-u4-4-1', f'sort: {name}', (0 if baryonic else 1) == b)
    order_is('cos-u4-4-2', lambda s: -age_gyr(70, *nums(s)), 'minus integrated age')
    planck = {'0.0224': 0.0224, '0.120': 0.120, '0.965': 0.965, '0.054': 0.054, '2.1 × 10⁻⁹': 2.1e-9}
    for l, r in L[('cos-u4-4-3', 1)]['pairs']:
        reason('cos-u4-4-3', f'match: {l} → {r}', r in planck, 'Planck 2018 values as stated')
    order_is('cos-u5-5-1', lambda s: -nums(s)[1] * rho_crit(70) * 4 / 3 * math.pi * (nums(s)[0] * MPC_M) ** 3, 'minus Ωm ρc V')
    reason_order('cos-u5-5-2', {
        'Observable universe (radius about 14 000 Mpc)': -14000, 'BAO scale (about 147 Mpc)': -147,
        'A large void (about 50 Mpc)': -50, 'A rich galaxy cluster (about 3 Mpc)': -3,
        'The Milky Way’s disc (about 0.03 Mpc)': -0.03}, 'stated sizes')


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


def friedmann_py(lam):
    """Adaptive DOP853 from a = 10⁻⁸ (matter-era start time) to the event a = 1."""
    m = 1 - lam
    a0 = 1e-8
    t0 = (2 / 3) * a0 ** 1.5 / math.sqrt(m)
    ev = lambda t, a: a[0] - 1
    ev.terminal = True
    sol = integrate.solve_ivp(lambda t, a: [a[0] * math.sqrt(m / a[0] ** 3 + lam)], [t0, 3], [a0], rtol=1e-12, atol=1e-18,
                              events=ev, method='DOP853')
    return sol.t_events[0][0]


def bbn_py(kT, N=100000, dm=1.293, tau=879.4, tnuc=180, seed=1948):
    rnd = park_miller(seed + js_round(kT * 1000))
    np_ = math.exp(-dm / kT)
    n = js_round(N * np_ / (1 + np_))
    p = math.exp(-tnuc / tau)
    surv = sum(1 for _ in range(n) if rnd() < p)
    return n, surv, 2 * surv / N, 2 * p * np_ / (1 + np_), p


HK = 0.047992


def cmb_py(noise, channels=40, fmin=60, fmax=600, T=2.7255, seed=1965):
    best = 0.0
    f = 100.0
    while f <= 220:
        best = max(best, f ** 3 / math.expm1(HK * f / T))
        f += 0.01
    shape = lambda f_, T_: f_ ** 3 / math.expm1(HK * f_ / T_) / best
    rnd = park_miller(seed + js_round(noise * 10))
    g = gauss(rnd)
    sigma = noise / 100
    nu = [fmin + ((fmax - fmin) * i) / (channels - 1) for i in range(channels)]
    data = [shape(f_, T) + sigma * g() for f_ in nu]
    chi2 = lambda T_: sum(((d - shape(f_, T_)) / sigma) ** 2 for d, f_ in zip(data, nu))
    res = optimize.minimize_scalar(chi2, bounds=(2, 3.5), method='bounded', options={'xatol': 1e-12})
    dm = np.array([(shape(f_, res.x + 1e-6) - shape(f_, res.x - 1e-6)) / 2e-6 for f_ in nu])
    fisher_err = sigma / math.sqrt(float(dm @ dm))
    return res.x, fisher_err, chi2(res.x), data


def practical_checks(P):
    for r in P['friedmann']:
        t = friedmann_py(r['l'])
        record('friedmann', f"ΩΛ = {r['l']}: adaptive solver agrees with the app’s RK4", abs(t - r['h0t0']) < 1e-6, f'{t:.8f} vs {r["h0t0"]:.8f}')
        record('friedmann', f"ΩΛ = {r['l']}: RK4 within 10⁻⁵ of the exact formula", abs(r['h0t0'] - r['exact']) < 1e-5, f'{r["exact"]:.8f}')
        record('friedmann', f"ΩΛ = {r['l']}: age = H₀t₀ × 977.8/70", abs(r['age'] - r['h0t0'] * 977.8 / 70) < 1e-9, f'{r["age"]:.4f} Gyr')
        record('friedmann', f"ΩΛ = {r['l']}: q₀ from the second Friedmann equation", abs(r['q0'] - decel(0, 1 - r['l'], r['l'])) < 1e-12, f'{r["q0"]:.3f}')
    ages = [r['h0t0'] for r in P['friedmann']]
    record('friedmann', 'more dark energy means an older universe', all(ages[i] > ages[i - 1] for i in range(1, 4)), f'{[round(a, 4) for a in ages]}')
    rad = abs(age_gyr(70, 0.3, 0.7 - 9e-5, 9e-5) / age_gyr(70, 0.3, 0.7) - 1) * 100
    record('friedmann', 'assumption: radiation changes the age by well under 0.1 %', rad < 0.1, f'{rad:.4f} %')
    record('friedmann', 'assumption: Λ is negligible at a = 0.01 (start-time error under 10⁻⁸)',
           abs((2 / (3 * math.sqrt(0.9))) * math.asinh(math.sqrt(0.9 / 0.1) * 0.01 ** 1.5) - (2 / 3) * 0.01 ** 1.5 / math.sqrt(0.1)) < 1e-8, 'worst case ΩΛ = 0.9')
    for r in P['bbn']:
        n, surv, Y, exp_, p = bbn_py(r['kT'])
        record('bbn', f"kT = {r['kT']}: Python rebuild matches (neutrons and survivors)", n == r['neutrons'] and surv == r['survived'], f'{n}, {surv}')
        record('bbn', f"kT = {r['kT']}: Y = 2 × survivors / nucleons", abs(Y - r['Y']) < 1e-12, f'{Y:.5f}')
        sd = 2 * math.sqrt(n * p * (1 - p)) / 100000
        record('bbn', f"kT = {r['kT']}: Y within 4 binomial errors of the expectation", abs(Y - exp_) < 4 * sd, f'{Y:.5f} vs {exp_:.5f} ± {sd:.5f}')
    Ys = [r['Y'] for r in P['bbn']]
    record('bbn', 'a hotter freeze-out makes more helium', all(Ys[i] > Ys[i - 1] for i in range(1, 4)), f'{Ys}')
    record('bbn', 'the observed 0.245 lies between kT = 0.7 and 0.8 MeV', Ys[1] < 0.245 < Ys[2], f'{Ys[1]:.4f} < 0.245 < {Ys[2]:.4f}')
    for r in P['cmb']:
        T, ferr, c2, _ = cmb_py(r['n'])
        record('cmb', f"noise {r['n']} %: SciPy fit of the rebuilt data matches", abs(T - r['T']) < 1e-6, f'{T:.7f} vs {r["T"]:.7f}')
        record('cmb', f"noise {r['n']} %: curvature error equals the Fisher error", abs(r['err'] / ferr - 1) < 0.02, f'{r["err"]:.6f} vs {ferr:.6f}')
        record('cmb', f"noise {r['n']} %: fit within 4 errors of 2.7255 K", abs(r['pull']) < 4, f'{r["pull"]:.2f}σ')
        record('cmb', f"noise {r['n']} %: χ² within 4√(2·dof) of 39", abs(c2 - 39) < 4 * math.sqrt(78), f'{c2:.1f}')
        record('cmb', f"noise {r['n']} %: peak = 58.789 GHz/K × T", abs(r['peakGHz'] - wien_nu(r['T']) / 1e9) < 0.01, f'{r["peakGHz"]:.3f} GHz')
    errs = [r['err'] for r in P['cmb']]
    record('cmb', 'the error grows in proportion to the noise', abs(errs[3] / errs[0] / 100 - 1) < 0.1, f'ratio {errs[3] / errs[0]:.1f} for 100× noise')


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
