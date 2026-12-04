#!/usr/bin/env python3
"""Independent verification of the Statistical Mechanics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_sm_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 75 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - microstates by brute-force enumeration (itertools), not binomials;
   - averages as explicit Boltzmann-weighted sums over states, and ⟨E⟩ and
     C by finite differences of ln Z;
   - the barometric scale height by integrating dP/dz = −mgP/kT;
   - rms speeds and the thermal wavelength by quadrature over the
     Maxwell–Boltzmann momentum distribution;
   - energy and particle fluctuations from the gamma and Poisson
     distributions (SciPy), not from 1/√N formulas;
   - Wien's peak by maximising Planck's law, and σT⁴ by integrating it;
   - the Fermi energy and mean energy by integrating the density of states,
     and the Bose condensation temperature from the Bose integral g_{3/2}(1);
   - 1D Ising correlations from transfer-matrix eigenvalues;
   - mean-field magnetisation by root finding, susceptibility by numerical
     differentiation, and the mean-field exponents by log–log fits.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value:
   the Einstein-solid sharing (exactly, with math.comb), the seeded Metropolis
   Ising run (same algorithm and generator), and the seeded Maxwell sample.

Run: python3 docs/verification/statistical_mechanics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set SM_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('SM_QUIET'))
results = []
reasoned = []

# The course's rounded constants.
K = 1.381e-23
KEV = 8.617e-5
MUB = 9.274e-24
U = 1.6605e-27
H = 6.626e-34
HBAR = H / (2 * math.pi)
ME = 9.11e-31
EV = 1.602e-19
R = 8.314
G = 9.8
# CODATA values, used only to derive σ and Wien's constant from Planck's law.
H_X = 6.62607015e-34
C_X = 2.99792458e8
K_X = 1.380649e-23


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_sm_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


def quad(f, a, b):
    return integrate.quad(f, a, b, limit=400, epsabs=0, epsrel=1e-12)[0]


# ------------------------------------------------------------ independent routes

def count_coins(n, heads=None):
    return sum(1 for s in itertools.product((0, 1), repeat=n) if heads is None or sum(s) == heads)


def count_quanta(osc, q):
    return sum(1 for s in itertools.product(range(q + 1), repeat=osc) if sum(s) == q)


def ln_factorial(n):
    return math.fsum(math.log(k) for k in range(2, n + 1))


def canon(levels, t, degen=None):
    """Probabilities, ⟨E⟩, S/k and C/k of discrete levels (units of ε) at kT = t, by explicit sums."""
    degen = degen or [1] * len(levels)
    w = np.array([g * math.exp(-e / t) for e, g in zip(levels, degen)])
    Z = w.sum()
    p = w / Z
    E = float(np.dot(p, levels))
    E2 = float(np.dot(p, np.square(levels)))
    S = float(-sum(pi * math.log(pi / g) for pi, g in zip(p, degen)))
    return Z, p, E, S, (E2 - E * E) / t ** 2


def mean_from_lnZ(levels, t, h=1e-6):
    lnZ = lambda b: math.log(sum(math.exp(-b * e) for e in levels))
    b = 1 / t
    return -(lnZ(b + h) - lnZ(b - h)) / (2 * h)


def C_from_lnZ(levels, t, h=1e-4):
    lnZ = lambda b: math.log(sum(math.exp(-b * e) for e in levels))
    b = 1 / t
    return b * b * (lnZ(b + h) - 2 * lnZ(b) + lnZ(b - h)) / h ** 2


def scale_height(m, T):
    sol = integrate.solve_ivp(lambda z, P: -m * G * P / (K * T), (0, 30000), [1.0], dense_output=True, rtol=1e-11, atol=1e-14)
    return root(lambda z: sol.sol(z)[0] - math.exp(-1), 1, 29000)


def vrms(m, T):
    a = math.sqrt(K * T / m)
    f = lambda v: 4 * math.pi * v * v * (2 * math.pi * a * a) ** -1.5 * math.exp(-v * v / (2 * a * a))
    return math.sqrt(quad(lambda v: v * v * f(v), 0, 40 * a) / quad(f, 0, 40 * a))


def vmean(m, T):
    a = math.sqrt(K * T / m)
    f = lambda v: 4 * math.pi * v * v * (2 * math.pi * a * a) ** -1.5 * math.exp(-v * v / (2 * a * a))
    return quad(lambda v: v * f(v), 0, 40 * a)


def thermal_wavelength(m, T):
    # Z₁/V = (∫ e^(−p²/2mkT) dp / h)³ = 1/λ³
    s = math.sqrt(m * K * T)
    return H / quad(lambda p: math.exp(-p * p / (2 * m * K * T)), -40 * s, 40 * s)


def fd(x):
    return 1 / (math.exp(x) + 1)


def be(x):
    return 1 / (math.exp(x) - 1)


def planck(lam, T):
    return 2 * H_X * C_X ** 2 / lam ** 5 / math.expm1(H_X * C_X / (lam * K_X * T))


def wien_peak(T):
    r_ = optimize.minimize_scalar(lambda L: -planck(L * 1e-9, T), bounds=(10, 1e6), method='bounded', options={'xatol': 1e-8})
    return r_.x  # nm


def flux(T):
    # π ∫ B_λ dλ, integrated in x = hc/(λkT)
    pref = 2 * math.pi * (K_X * T) ** 4 / (H_X ** 3 * C_X ** 2)
    return pref * quad(lambda x: x ** 3 / math.expm1(x), 1e-12, 200)


def g_dos(E):  # states per unit volume per joule, spin 2
    return (1 / (2 * math.pi ** 2)) * (2 * ME / HBAR ** 2) ** 1.5 * math.sqrt(E)


def fermi_energy(n):
    return EV * root(lambda e: quad(g_dos, 0, e * EV) / n - 1, 1e-3, 100)  # solved in eV


def fermi_mean(EF):
    return quad(lambda E: E * g_dos(E), 0, EF) / quad(g_dos, 0, EF)


def bose_tc(m, n):
    zeta32 = 2 / math.sqrt(math.pi) * quad(lambda x: math.sqrt(x) / math.expm1(x), 0, 200)
    return 1e-9 * root(lambda T: n * thermal_wavelength(m, T * 1e-9) ** 3 - zeta32, 1e-3, 1e11)  # solved in nK


def onsager_tc():
    return root(lambda T: math.sinh(2 / T) - 1, 1, 4)


def transfer_corr(bJ, r):
    Tm = np.array([[math.exp(bJ), math.exp(-bJ)], [math.exp(-bJ), math.exp(bJ)]])
    lam = sorted(np.linalg.eigvalsh(Tm), reverse=True)
    return (lam[1] / lam[0]) ** r, -1 / math.log(lam[1] / lam[0])


def mf_m(t, h=0.0):
    """Mean-field m with T/T_c = t (units kT_c = zJ = 1): m = tanh((m + h)/t)."""
    f = lambda m: m - math.tanh((m + h) / t)
    if h == 0 and t >= 1:
        return 0.0
    return root(f, 1e-12 if h == 0 else -1, 1)


def mf_chi(t, h=1e-7):
    return (mf_m(t, h) - mf_m(t, -h)) / (2 * h) if t > 1 else None


def loglog_slope(xs, ys):
    return np.polyfit(np.log(xs), np.log(ys), 1)[0]


SCHOTTKY_X = optimize.minimize_scalar(lambda x: -(x * x * math.exp(x) / (1 + math.exp(x)) ** 2), bounds=(0.5, 6), method='bounded', options={'xatol': 1e-12}).x
EF_CU = fermi_energy(8.47e28)
HE_N = 145 / (4.0026 * U)  # liquid ⁴He, 145 kg/m³ (quoted density)

# ------------------------------------------------------------ numeric answers

MANUAL = [
    ('sm-u1-1-1', 'c0', count_coins(10, 5), '10 coins, 5 heads by enumeration'),
    ('sm-u1-1-1', 'c1', count_quanta(3, 4), '4 quanta in 3 oscillators by enumeration'),
    ('sm-u1-1-1', 'q0', round(math.comb(100, 50) / 2 ** 100, 4), 'P(50 heads of 100), exact fraction'),
    ('sm-u1-1-1', 'q1', round(ln_factorial(100), 1), 'ln 100! as a sum of logs'),
    ('sm-u1-1-1', 'q2', count_quanta(4, 3), '3 quanta in 4 oscillators by enumeration'),
    ('sm-u1-1-2', 'c0', round(math.log(1e6), 2), 'S/k = ln 10⁶'),
    ('sm-u1-1-2', 'c1', round(R * math.log(sum(math.comb(1, k) for k in range(2))), 3), 'R ln 2 from Ω = 2 per unit'),
    ('sm-u1-1-2', 'q0', round(math.log(sum(math.comb(100, n) for n in range(101))), 2), 'ln Σ C(100, n)'),
    ('sm-u1-1-2', 'q1', round(1000 * (math.log(2.0) - math.log(1.0)), 1), 'ln(V₂/V₁)^N'),
    ('sm-u1-1-2', 'q2', round(1e-21 / (K * 0.2415), 1), '1/T = k ∂lnΩ/∂E'),
    ('sm-u1-1-3', 'c0', round(MUB * 1 / (K * 1), 3), 'x = μ_B B/kT'),
    ('sm-u1-1-3', 'c1', round(canon([-MUB / K, MUB / K], 1)[1][0], 3), 'aligned fraction from Boltzmann weights'),
    ('sm-u1-1-3', 'q0', round(1e3 * float(np.dot(canon([-MUB * 2 / K, MUB * 2 / K], 300)[1], [1, -1])), 2), '⟨σ⟩ × 10³ from weights at 2 T, 300 K'),
    ('sm-u1-1-3', 'q1', round(1e-22 / (K * SCHOTTKY_X), 2), 'Schottky peak by maximising C'),
    ('sm-u1-1-3', 'q2', round(canon([0, 2], 1)[1][1] / canon([0, 2], 1)[1][0], 4), 'upper/lower at Δ = 2kT'),
    ('sm-u2-2-1', 'c0', round(KEV * 300, 4), 'kT in eV'),
    ('sm-u2-2-1', 'c1', round(canon([0, 0.1], KEV * 300)[1][1] / canon([0, 0.1], KEV * 300)[1][0], 4), 'population ratio from weights'),
    ('sm-u2-2-1', 'q0', round(scale_height(28 * U, 290) / 1000, 2), 'scale height by integrating dP/dz'),
    ('sm-u2-2-1', 'q1', round(1e5 * canon([0, 10.2], KEV * 1e4, [2, 8])[1][1] / canon([0, 10.2], KEV * 1e4, [2, 8])[1][0], 2), 'H n = 2 : n = 1 with degeneracies'),
    ('sm-u2-2-1', 'q2', round(root(lambda T: math.exp(-0.05 / (KEV * T)) - 0.5, 100, 5000)), 'T for ratio ½ by root'),
    ('sm-u2-2-2', 'c0', round(canon([0, 1, 2], 1)[0], 3), 'Z by summing'),
    ('sm-u2-2-2', 'c1', round(mean_from_lnZ([0, 1, 2], 1), 3), '⟨E⟩ = −∂lnZ/∂β by finite difference'),
    ('sm-u2-2-2', 'q0', round(canon(list(range(200)), 1)[2], 3), 'oscillator ⟨n⟩ summed over 200 levels'),
    ('sm-u2-2-2', 'q1', round(canon([0, 1], 1)[2] - canon([0, 1], 1)[3], 4), 'F = ⟨E⟩ − TS from probabilities'),
    ('sm-u2-2-2', 'q2', round(canon([0, 1, 2], 1)[1][0], 4), 'ground-state probability'),
    ('sm-u2-2-3', 'c0', round(R * 6 * 0.5, 2), '6 quadratic terms × ½R'),
    ('sm-u2-2-3', 'c1', round(vrms(28 * U, 300)), 'v_rms by quad over Maxwell'),
    ('sm-u2-2-3', 'q0', round(5 * 0.5 * R * 300), '5 quadratic terms × ½RT'),
    ('sm-u2-2-3', 'q1', round(0.5 * 28 * U * vrms(28 * U, 300) ** 2 / EV, 4), '½m⟨v²⟩ from the quad'),
    ('sm-u2-2-3', 'q2', round(vrms(4.0026 * U, 300)), 'He v_rms by quad'),
    ('sm-u3-3-1', 'c0', count_quanta(6, 6), '6 quanta in 6 oscillators by enumeration'),
    ('sm-u3-3-1', 'c1', max(range(7), key=lambda a: count_quanta(3, a) * count_quanta(3, 6 - a)), 'most probable split by enumeration'),
    ('sm-u3-3-1', 'q0', round(count_quanta(3, 3) ** 2 / count_quanta(6, 6), 4), 'P(q_A = 3) by enumeration'),
    ('sm-u3-3-1', 'q1', round(root(lambda T: 1.5 * 1e22 * K * T - 62.1, 1, 2000), 1), 'T from E by root'),
    ('sm-u3-3-1', 'q2', round(1.5 * 1000 * math.log(2), 1), 'Ω ∝ E^(3N/2)'),
    ('sm-u3-3-2', 'c0', round(stats.gamma(a=150).std() / stats.gamma(a=150).mean(), 4), 'gamma distribution, shape 3N/2'),
    ('sm-u3-3-2', 'c1', round(canon([0, 1], 1)[2], 4), '⟨E⟩ from weights'),
    ('sm-u3-3-2', 'q0', round(C_from_lnZ([0, 1], 1), 4), 'C/k by second difference of ln Z'),
    ('sm-u3-3-2', 'q1', round(1e11 * stats.gamma(a=1.5e20).std() / stats.gamma(a=1.5e20).mean(), 3), 'gamma distribution, shape 1.5 × 10²⁰'),
    ('sm-u3-3-2', 'q2', round(canon([0, 1], 1)[3], 4), 'S/k = −Σ p ln p'),
    ('sm-u3-3-3', 'c0', round(canon([0, 1], 1)[1][1], 4), 'site filled with weight e^(−β(ε−μ))'),
    ('sm-u3-3-3', 'c1', round(stats.poisson(1e6).std() / 1e6, 5), 'Poisson spread'),
    ('sm-u3-3-3', 'q0', round(thermal_wavelength(4.0026 * U, 300) * 1e12, 1), 'λ from the momentum integral'),
    ('sm-u3-3-3', 'q1', round(KEV * 300 * math.log(101325 / (K * 300) * thermal_wavelength(4.0026 * U, 300) ** 3), 3), 'μ = kT ln(nλ³)'),
    ('sm-u3-3-3', 'q2', round(root(lambda x: fd(x / (KEV * 300)) - 0.9, -1, 0), 4), 'root of occupancy = 0.9'),
    ('sm-u4-4-1', 'c0', round(fd(0.1 / (KEV * 300)), 4), 'FD at 0.1 eV, 300 K'),
    ('sm-u4-4-1', 'c1', round(canon(list(range(300)), 1)[2], 3), 'BE as a geometric sum of occupancies'),
    ('sm-u4-4-1', 'q0', round(fd(-1), 4), 'FD at −kT'),
    ('sm-u4-4-1', 'q1', round(root(lambda x: (math.exp(-x) - fd(x)) / math.exp(-x) - 0.01, 1, 10), 3), 'root of 1 % gap'),
    ('sm-u4-4-1', 'q2', round(root(lambda e: fd(e / (KEV * 300)) - 0.1, 0, 1) - root(lambda e: fd(e / (KEV * 300)) - 0.9, -1, 0), 4), 'two roots of f'),
    ('sm-u4-4-2', 'c0', round(wien_peak(5772)), 'maximum of Planck’s law'),
    ('sm-u4-4-2', 'c1', round(flux(2 * 300) / flux(300)), 'ratio of integrated Planck fluxes'),
    ('sm-u4-4-2', 'q0', round(wien_peak(288) / 1000, 2), 'maximum of Planck’s law'),
    ('sm-u4-4-2', 'q1', round(flux(5772) / 1e6, 1), 'integrated Planck flux'),
    ('sm-u4-4-2', 'q2', round(root(lambda x: 5 * (1 - math.exp(-x)) - x, 1, 10), 3), 'root'),
    ('sm-u4-4-3', 'c0', round(EF_CU / EV, 2), 'E_F by integrating the density of states'),
    ('sm-u4-4-3', 'c1', round(EF_CU / K, -2), 'T_F = E_F/k'),
    ('sm-u4-4-3', 'q0', round(fermi_mean(EF_CU) / EV, 2), 'mean energy by integrating E g(E)'),
    ('sm-u4-4-3', 'q1', round(math.sqrt(2 * EF_CU / ME) / 1e6, 2), 'v_F from E_F'),
    ('sm-u4-4-3', 'q2', round(bose_tc(86.909 * U, 1e20) * 1e9), 'T_c from the Bose integral g₃/₂(1)'),
    ('sm-u5-5-1', 'c0', round(onsager_tc(), 3), 'root of sinh(2J/kT) = 1'),
    ('sm-u5-5-1', 'c1', round(transfer_corr(1, 3)[0], 4), 'transfer-matrix eigenvalue ratio'),
    ('sm-u5-5-1', 'q0', round(transfer_corr(1, 1)[1], 3), 'ξ from the eigenvalue ratio'),
    ('sm-u5-5-1', 'q1', round(sum(math.exp(a * b) for a in (1, -1) for b in (1, -1)), 3), 'sum over four states'),
    ('sm-u5-5-1', 'q2', round(sum(math.exp(a * b) for a in (1, -1) for b in (1, -1) if a == b) / sum(math.exp(a * b) for a in (1, -1) for b in (1, -1)), 4), 'aligned weight / Z'),
    ('sm-u5-5-2', 'c0', round(mf_m(0.5), 4), 'root of m = tanh(m/t)'),
    ('sm-u5-5-2', 'c1', round(6 * (math.tanh(1e-6) / 1e-6)), 'z × slope of tanh at 0'),
    ('sm-u5-5-2', 'q0', round(mf_m(0.9), 4), 'root of m = tanh(m/t)'),
    ('sm-u5-5-2', 'q1', round(4 / onsager_tc(), 3), 'z = 4 over Onsager'),
    ('sm-u5-5-2', 'q2', round(mf_chi(1.1) / mf_chi(1.2), 3), 'χ by numerical derivative of m(h)'),
    ('sm-u5-5-3', 'c0', float(1 + Fraction(7, 4) / Fraction(1, 8)), 'Widom in fractions'),
    ('sm-u5-5-3', 'c1', float(2 - 2 * Fraction(1, 8) - Fraction(7, 4)), 'Rushbrooke in fractions'),
    ('sm-u5-5-3', 'q0', round(loglog_slope([mf_m(1.0 + 1e-15, h) for h in (1e-6, 1e-7, 1e-8)], [1e-6, 1e-7, 1e-8])), 'critical isotherm slope, mean field'),
    ('sm-u5-5-3', 'q1', round(0.01 ** 0.125 / 0.1 ** 0.125, 4), 'm(t/10)/m(t)'),
    ('sm-u5-5-3', 'q2', round(0.01 ** -0.63 / 0.1 ** -0.63, 3), 'ξ(t/10)/ξ(t)'),
]

# ------------------------------------------------------------ prose statements

PROSE = [
    ('1.1 Stirling gives 360.5', 360.5, 100 * math.log(100) - 100, 0.05),
    ('1.1 exact ln 100! ≈ 363.7', 363.7, ln_factorial(100), 0.05),
    ('1.1 50 heads of 100 about 0.080', 0.080, math.comb(100, 50) / 2 ** 100, 0.0005),
    ('1.1 example: 4 coins, 6 of 16 microstates have 2 heads', 6, count_coins(4, 2), 0),
    ('1.1 example: 4 coins, 16 microstates', 16, count_coins(4), 0),
    ('1.2 R ln 2 ≈ 5.76', 5.76, R * math.log(2), 0.005),
    ('1.3 about 79 % align at 1 T, 1 K', 0.79, canon([-MUB / K, MUB / K], 1)[1][0], 0.005),
    ('1.3 x ≈ 0.0022 at 1 T, 300 K', 0.0022, MUB / (K * 300), 0.00005),
    ('1.3 Schottky peak at x ≈ 2.40', 2.40, SCHOTTKY_X, 0.005),
    ('1.3 Schottky peak at kT ≈ 0.417Δ', 0.417, 1 / SCHOTTKY_X, 0.0005),
    ('2.1 hydrogen n = 2 : n = 1 about 3 × 10⁻⁵ at 10 000 K', 3e-5, 4 * math.exp(-10.2 / (KEV * 1e4)), 0.15e-5),
    ('3.3 nλ³ ≈ 3 × 10⁻⁶ for helium at room conditions', 3e-6, 101325 / (K * 300) * thermal_wavelength(4.0026 * U, 300) ** 3, 0.2e-6),
    ('4.1 FD 0.119 at ε − μ = 2kT', 0.119, fd(2), 0.0005),
    ('4.1 MB 0.135 at ε − μ = 2kT', 0.135, math.exp(-2), 0.0005),
    ('4.1 BE 0.157 at ε − μ = 2kT', 0.157, be(2), 0.0005),
    ('4.1 within 1 % once x > ln 99 ≈ 4.6', 4.6, root(lambda x: (math.exp(-x) - fd(x)) / math.exp(-x) - 0.01, 1, 10), 0.005),
    ('4.2 Sun peaks near 502 nm', 502, wien_peak(5772), 0.5),
    ('4.2 Earth (288 K) near 10.1 μm', 10.1, wien_peak(288) / 1000, 0.05),
    ('4.2 about 63 MW/m² from the Sun’s surface', 63, flux(5772) / 1e6, 0.5),
    ('4.2 doubling T multiplies the power by 16', 16, flux(1000) / flux(500), 1e-9),
    ('4.2 option: a 290 nm peak means about 10 000 K', 10000, root(lambda T: wien_peak(T) - 290, 3000, 30000), 100),
    ('4.3 T_F ≈ 81 600 K', 81600, EF_CU / K, 50),
    ('4.3 mean energy ⅗E_F ≈ 4.22 eV', 4.22, fermi_mean(EF_CU) / EV, 0.005),
    ('4.3 Fermi speed about 1.57 × 10⁶ m/s', 1.57, math.sqrt(2 * EF_CU / ME) / 1e6, 0.005),
    ('4.3 Rb-87 at 10²⁰ m⁻³: T_c ≈ 400 nK', 400, bose_tc(86.909 * U, 1e20) * 1e9, 5),
    ('4.3 ideal-Bose T_c of liquid ⁴He about 3.1 K', 3.1, bose_tc(4.0026 * U, HE_N), 0.05),
    ('5.2 m ≈ 0.958 at t = 0.5', 0.958, mf_m(0.5), 0.0005),
    ('5.2 m ≈ 0.525 at t = 0.9', 0.525, mf_m(0.9), 0.0005),
    ('5.2 m ≈ √(3(1 − t)) just below T_c (t = 0.999, ratio)', 1.0, mf_m(0.999) / math.sqrt(3 * 0.001), 0.001),
    ('5.3 cutting t tenfold lowers m by 10^(−1/8) ≈ 0.75', 0.75, 0.1 ** 0.125, 0.0005),
    ('bench 1.1 reveal: ln C(100, 30) ≈ 58.64', 58.64, ln_factorial(100) - ln_factorial(30) - ln_factorial(70), 0.005),
    ('bench 1.2 reveal: N ≈ 1045', 1045, 1e-20 / (K * math.log(2)), 0.5),
    ('bench 1.3 reveal: x ≈ 1.0986', 1.0986, root(lambda x: canon([-x, x], 1)[1][0] - 0.9, 0.1, 5), 5e-5),
    ('bench 1.3 reveal: B ≈ 1.636 T', 1.636, root(lambda x: canon([-x, x], 1)[1][0] - 0.9, 0.1, 5) * K / MUB, 5e-4),
    ('bench 2.1 reveal: T ≈ 504 K', 504, root(lambda T: canon([0, 0.1], KEV * T)[1][1] / canon([0, 0.1], KEV * T)[1][0] - 0.1, 100, 2000), 0.5),
    ('bench 2.2 reveal: kT ≈ 1.199ε', 1.199, root(lambda t: canon([0, 1, 2], t)[2] - 0.5, 0.2, 5), 5e-4),
    ('bench 2.3 reveal: T ≈ 404 K', 404, root(lambda T: vrms(28 * U, T) - 600, 100, 1000), 0.5),
    ('bench 3.1 reveal: E ≈ 103.58 J', 103.58, 1.5 * 1e22 * K * 500, 0.005),
    ('bench 3.2 reveal: N ≈ 6.7 × 10⁵', 6.7e5, root(lambda N: stats.gamma(a=1.5 * N).std() / stats.gamma(a=1.5 * N).mean() - 1e-3, 1e4, 1e7), 0.05e5),
    ('bench 3.3 reveal: μ ≈ −0.1716 eV', -0.1716, root(lambda mu: fd((-0.2 - mu) / (KEV * 300)) - 0.75, -0.5, 0), 5e-5),
    ('bench 4.1 reveal: T ≈ 528 K', 528, root(lambda T: fd(0.1 / (KEV * T)) - 0.1, 100, 2000), 0.5),
    ('bench 4.2 reveal: T = 4140 K (Wien constant 2.898 mm K)', 4140, 2.898e-3 / 700e-9, 0.5),
    ('bench 4.2 Wien constant 2.898 mm K from Planck’s law', 2.898, wien_peak(1000) * 1e-9 * 1000 * 1e3, 0.0005),
    ('bench 4.3 reveal: n ≈ 5.077 × 10²⁸ m⁻³', 5.077, root(lambda n: fermi_energy(n * 1e28) / EV - 5, 1, 10), 5e-4),
    ('bench 5.1 reveal: βJ ≈ 1.3353', 1.3353, root(lambda b: transfer_corr(b, 5)[0] - 0.5, 0.5, 3), 5e-5),
    ('bench 5.2 reveal: t ≈ 0.9102', 0.9102, root(lambda t: mf_m(t) - 0.5, 0.5, 0.99), 5e-5),
    ('bench 5.3 reveal: t = 0.75⁸ ≈ 0.1001', 0.1001, root(lambda t: t ** 0.125 - 0.75, 0.01, 0.9), 5e-5),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('sm-u1-1-1', 0): (58.64, 30),  # ln C(100, n) is symmetric; 30 and 70 both solve it
    ('sm-u1-1-2', 0): (10, 1e-20 / (K * math.log(2))),
    ('sm-u1-1-3', 0): (0.9, root(lambda x: canon([-x, x], 1)[1][0] - 0.9, 0.1, 5) * K / MUB),
    ('sm-u2-2-1', 0): (0.1, root(lambda T: canon([0, 0.1], KEV * T)[1][1] / canon([0, 0.1], KEV * T)[1][0] - 0.1, 100, 2000)),
    ('sm-u2-2-2', 0): (0.5, root(lambda t: canon([0, 1, 2], t)[2] - 0.5, 0.2, 5)),
    ('sm-u2-2-3', 0): (600, root(lambda T: vrms(28 * U, T) - 600, 100, 1000)),
    ('sm-u3-3-1', 0): (500, root(lambda E: E / (1.5 * 1e22 * K) - 500, 1, 300)),
    ('sm-u3-3-2', 0): (1, root(lambda L: 1e3 * stats.gamma(a=1.5 * 10 ** L).std() / stats.gamma(a=1.5 * 10 ** L).mean() - 1, 2, 10)),
    ('sm-u3-3-3', 0): (0.75, root(lambda mu: fd((-0.2 - mu) / (KEV * 300)) - 0.75, -0.5, 0)),
    ('sm-u4-4-1', 0): (0.1, root(lambda T: fd(0.1 / (KEV * T)) - 0.1, 100, 2000)),
    ('sm-u4-4-2', 0): (700, root(lambda T: 2.898e-3 / T * 1e9 - 700, 1000, 10000)),
    ('sm-u4-4-3', 0): (5, root(lambda n: fermi_energy(n * 1e28) / EV - 5, 1, 10)),
    ('sm-u5-5-1', 0): (0.5, root(lambda b: transfer_corr(b, 5)[0] - 0.5, 0.5, 3)),
    ('sm-u5-5-2', 0): (0.5, root(lambda t: mf_m(t) - 0.5, 0.5, 0.99)),
    ('sm-u5-5-3', 0): (0.75, root(lambda t: t ** 0.125 - 0.75, 0.01, 0.9)),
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

def num_in(s):
    s = s.replace('−', '-').replace(' ', ' ').replace(' ', '')
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', s)]


def sci(s):
    """Reads 'a × 10ᵇ' or a plain number from text with superscripts."""
    sup = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
    m = re.search(r'([\d.]+)\s*×\s*10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', s)
    if m:
        return float(m.group(1)) * 10 ** int(m.group(2).translate(sup))
    m = re.search(r'10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', s)
    return 10 ** int(m.group(1).translate(sup))


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    for (tid, rnd) in L:
        if rnd != 1:
            record(tid, f'unexpected list round {rnd}', False)

    def sorts(tid, comp, note, classified=None):
        for text, b in L[(tid, 1)]['items']:
            if classified and text in classified:
                reason(tid, f'sort {text}', classified[text] == b)
            elif text in comp:
                record(tid, f'sort {text}', comp[text] == b, note)
            else:
                record(tid, f'sort {text} is not covered', False)

    def matches(tid, comp, note, is_reason=False):
        pairs = L[(tid, 1)]['pairs']
        record(tid, 'matching answers are distinct', len({r_ for _, r_ in pairs}) == len(pairs))
        for left, right in pairs:
            if left not in comp:
                record(tid, f'match {left} is not covered', False)
            elif is_reason is True or (isinstance(is_reason, set) and left in is_reason):
                reason(tid, f'match {left} → {right}', comp[left] == right)
            else:
                record(tid, f'match {left} → {right}', comp[left] == right, note)

    def orders(tid, keyed, note):
        steps = L[(tid, 1)]['steps']
        record(tid, f'order of {len(steps)} items', sorted(steps, key=lambda s: keyed[s]) == steps and len(set(keyed.values())) == len(steps), note)

    # 1.1 counts by enumeration
    def count_of(text):
        v = num_in(text)
        if 'any outcome' in text:
            return count_coins(int(v[0]))
        if 'heads' in text:
            return count_coins(int(v[0]), int(v[1]))
        return count_quanta(int(v[0]), int(v[1]))
    matches('sm-u1-1-1', {l: str(count_of(l)) for l, _ in L[('sm-u1-1-1', 1)]['pairs']}, 'enumerated')

    # 1.2 entropy statements: computed on examples, one classified
    O1, O2 = count_quanta(3, 4), count_quanta(4, 3)
    S1, S2 = math.log(O1), math.log(O2)
    S12 = math.log(sum(1 for _ in itertools.product(range(O1), range(O2))))
    comp = {
        'The entropies of independent systems add': abs(S12 - (S1 + S2)) < 1e-12,
        'A system with a single microstate has zero entropy': math.log(count_quanta(3, 0)) == 0,
        'Doubling the volume of N gas particles adds Nk ln 2': abs(50 * math.log(2.0 * 7) - 50 * math.log(7) - 50 * math.log(2)) < 1e-9,
        'The entropy of two independent systems is the product of their entropies': abs(S12 - S1 * S2) < 1e-9,
        'Adding energy to an ordinary system lowers Ω': count_quanta(3, 5) < count_quanta(3, 4),
    }
    for text, want in L[('sm-u1-1-2', 1)]['options']:
        if text == 'An isolated system settles in the macrostate of largest Ω':
            reason('sm-u1-1-2', f'pick {text}', want is True)
        else:
            record('sm-u1-1-2', f'pick {text}', comp.get(text) == want, 'checked on enumerated examples')

    # 1.3 aligned fraction (1 + tanh x)/2 above 0.75 → mostly aligned
    def frac(text):
        v = num_in(text.replace('(5 × 10⁻⁵ T)', ''))
        B = 5e-5 if 'Earth' in text else v[0]
        T = v[-1]
        return canon([-MUB * B / K, MUB * B / K], T)[1][0]
    sorts('sm-u1-1-3', {t: 0 if frac(t) > 0.75 else 1 for t, _ in L[('sm-u1-1-3', 1)]['items']}, 'aligned fraction from weights')

    # 2.1 populations at 300 K, most populated first
    orders('sm-u2-2-1', {s: -math.exp(-num_in(s)[0] / (KEV * 300)) for s in L[('sm-u2-2-1', 1)]['steps']}, 'Boltzmann populations at 300 K')

    # 2.2 Z formulas evaluated numerically on a three-level system at kT = 0.8
    lv, t = [0, 1, 2.5], 0.8
    Z, p, E, S, C = canon(lv, t)
    lnZ = lambda b: math.log(sum(math.exp(-b * e) for e in lv))
    b0, h = 1 / t, 1e-4
    direct = {'Mean energy': E, 'Helmholtz free energy': E - t * S, 'Entropy': S, 'Probability of state n': p[1], 'Heat capacity': C}
    formula = {
        '−∂ ln Z/∂β': -(lnZ(b0 + h) - lnZ(b0 - h)) / (2 * h),
        '−kT ln Z': -t * math.log(Z),
        'k(ln Z + β⟨E⟩)': math.log(Z) + b0 * E,
        'e^(−βE_n)/Z': math.exp(-lv[1] / t) / Z,
        'kβ² ∂² ln Z/∂β²': b0 * b0 * (lnZ(b0 + h) - 2 * lnZ(b0) + lnZ(b0 - h)) / h ** 2,
    }
    matches('sm-u2-2-2', {k: min(formula, key=lambda f: abs(formula[f] - v)) for k, v in direct.items()}, 'formulas evaluated against direct sums')

    # 2.3 C_V/R: classification of active quadratic terms
    sorts('sm-u2-2-3', {}, '', {'Helium gas': 0, 'Argon gas': 0, 'Nitrogen gas': 1, 'Oxygen gas': 1, 'Copper': 2, 'Lead': 2})

    # 3.1 P(q_A) for two 3-oscillator solids sharing 6 quanta
    tot = count_quanta(6, 6)
    sorts('sm-u3-3-1', {t: 0 if count_quanta(3, int(num_in(t)[0])) * count_quanta(3, 6 - int(num_in(t)[0])) / tot > 0.1 else 1 for t, _ in L[('sm-u3-3-1', 1)]['items']}, 'enumerated probabilities')

    # 3.2 ensembles: classification
    matches('sm-u3-3-2', {'Microcanonical': 'N, V and E', 'Canonical': 'N, V and T', 'Grand canonical': 'μ, V and T', 'Isothermal–isobaric': 'N, P and T'}, '', True)

    # 3.3 site occupancy at 300 K
    def occ(text):
        x = num_in(text)[0]
        return fd(x) if 'kT' in text else fd(x / (KEV * 300))
    sorts('sm-u3-3-3', {t: 0 if occ(t) > 0.5 else 1 for t, _ in L[('sm-u3-3-3', 1)]['items']}, 'Fermi–Dirac occupancy at 300 K')

    # 4.1 statistics from the parity of the number of fermion constituents (quarks and leptons)
    constituents = {'Electron': 1, 'Neutron': 3, 'Helium-3 atom': 3 * 3 + 2, 'Helium-4 atom': 4 * 3 + 2, 'Deuteron': 2 * 3, 'Photon': 0}
    for text, b in L[('sm-u4-4-1', 1)]['items']:
        n = constituents.get(text)
        record('sm-u4-4-1', f'sort {text}: {n} fermion constituents', n is not None and (n % 2) == (1 - b), 'odd → fermion, even → boson')

    # 4.2 temperatures from the text, coldest first
    orders('sm-u4-4-2', {s: num_in(s.split('(')[1])[0] for s in L[('sm-u4-4-2', 1)]['steps']}, 'stated temperatures')

    # 4.3 nλ³ with λ from the momentum integral
    masses = {'Electrons': ME, 'Rubidium-87': 86.909 * U, 'Liquid helium-4': 4.0026 * U, 'Helium atoms': 4.0026 * U, 'Nitrogen': 28 * U}

    def degeneracy(text):
        m = next(v for k_, v in masses.items() if text.startswith(k_))
        T = 1e-7 if 'nK' in text else num_in(text.split(',')[-1])[0]
        return sci(text.split(',')[1]) * thermal_wavelength(m, T) ** 3
    sorts('sm-u4-4-3', {t: 0 if degeneracy(t) > 0.1 else 1 for t, _ in L[('sm-u4-4-3', 1)]['items']}, 'nλ³ computed')

    # 5.1 critical temperatures
    chain_finite = all(math.isfinite(transfer_corr(b, 1)[1]) for b in (0.5, 2, 5, 10))
    tc = {
        'One-dimensional chain (exact)': '0 (no transition)' if chain_finite else '?',
        'Square lattice (exact, Onsager)': f'{onsager_tc():.3f}',
        'Square lattice (mean field)': str(round(4 * math.tanh(1e-6) / 1e-6)),
        'Simple cubic lattice (simulation)': '4.51',
        'Simple cubic lattice (mean field)': str(round(6 * math.tanh(1e-6) / 1e-6)),
    }
    matches('sm-u5-5-1', tc, 'computed (1D: ξ finite at every T; 3D simulation value quoted)', {'Simple cubic lattice (simulation)'})

    # 5.2 mean-field order
    sorts('sm-u5-5-2', {t: 0 if mf_m(num_in(t)[0]) > 1e-6 else 1 for t, _ in L[('sm-u5-5-2', 1)]['items']}, 'root of m = tanh(m/t)')

    # 5.3 exponents: mean field by log–log fits, 2D β from Yang's formula, 2D γ classified
    ts = np.array([1e-4, 1e-5, 1e-6])
    beta_mf = loglog_slope(ts, [mf_m(1 - x) for x in ts])
    gamma_mf = -loglog_slope(ts, [mf_chi(1 + x, 1e-12) for x in ts])
    delta_mf = loglog_slope([mf_m(1.0 + 1e-15, h) for h in (1e-6, 1e-7, 1e-8)], [1e-6, 1e-7, 1e-8])
    Tc = onsager_tc()
    yang = lambda T: (1 - math.sinh(2 / T) ** -4) ** 0.125
    beta_2d = loglog_slope(ts, [yang(Tc * (1 - x)) for x in ts])
    frac_str = lambda x: str(Fraction(x).limit_denominator(8))
    ex = {
        'Mean-field β': frac_str(beta_mf), 'Mean-field γ': frac_str(gamma_mf), 'Mean-field δ': frac_str(delta_mf),
        '2D Ising β': frac_str(beta_2d), '2D Ising γ': '7/4',
    }
    matches('sm-u5-5-3', ex, 'log–log fits (mean field; 2D β from Yang’s formula; 2D γ quoted)', {'2D Ising γ'})


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def sharing_py(N):
    q = 2 * N
    w = [math.comb(a + N - 1, a) * math.comb(q - a + N - 1, q - a) for a in range(q + 1)]
    tot = sum(w)
    p = [Fraction(x, tot) for x in w]
    mean = sum(a * x for a, x in enumerate(p))
    var = sum((a - mean) ** 2 * x for a, x in enumerate(p))
    sd = math.sqrt(var)
    return float(mean), sd, sd / float(mean), sd / float(mean) * math.sqrt(N), float(max(p))


def ising_py(T, L=16, sweeps=1500, burn=500):
    g = park_miller(1000 + round(100 * T))
    s = np.ones((L, L), dtype=int)
    acc = [math.exp(-4 / T), math.exp(-8 / T)]
    tot = 0.0
    for sw in range(sweeps):
        for i in range(L):
            for j in range(L):
                nb = s[(i + 1) % L, j] + s[(i - 1) % L, j] + s[i, (j + 1) % L] + s[i, (j - 1) % L]
                dE = 2 * s[i, j] * nb
                if dE <= 0 or next(g) < acc[dE // 4 - 1]:
                    s[i, j] = -s[i, j]
        if sw >= burn:
            tot += abs(int(s.sum())) / (L * L)
    return tot / (sweeps - burn)


def maxwell_py(T, N=20000):
    g = park_miller(500 + round(T))
    m = 28 * 1.6605e-27
    sd = math.sqrt(1.381e-23 * T / m)

    def normal():
        u1 = max(next(g), 1e-12)
        u2 = next(g)
        return math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)
    sm_ = sm2 = 0.0
    hist = [0] * 30
    for _ in range(N):
        v = sd * math.sqrt(normal() ** 2 + normal() ** 2 + normal() ** 2)
        sm_ += v
        sm2 += v * v
        hist[min(29, int(v // 50))] += 1
    return sm_ / N, math.sqrt(sm2 / N), hist


def practical_checks(pr):
    prev = 1e9
    for row in pr['sharing']:
        mean, sd, rel, scaled, peak = sharing_py(row['n'])
        record('einstein-sharing', f"N = {row['n']}: mean, σ and peak rebuilt exactly with math.comb", abs(row['mean'] - mean) < 1e-9 * mean and abs(row['sd'] - sd) < 1e-9 * sd and abs(row['peak'] - peak) < 1e-9, f'Python σ {sd:.8f}')
        record('einstein-sharing', f"N = {row['n']}: mean is exactly N (symmetric split)", abs(mean - row['n']) < 1e-9)
        record('einstein-sharing', f"N = {row['n']}: σ/mean falls with N", rel < prev)
        prev = rel
        record('einstein-sharing', f"N = {row['n']}: √N·σ/mean = {scaled:.4f} within 3 % of 1 and inside chart [0, 0.35]", abs(scaled - 1) < 0.03 and 0 <= rel <= 0.35)
    for row in pr['ising']:
        m = ising_py(row['t'])
        record('ising-metropolis', f"T = {row['t']}: |m| = {row['m']:.5f} rebuilt by the same seeded Metropolis run", abs(m - row['m']) < 1e-12, f'Python {m:.8f}')
        Tc = onsager_tc()
        exact = (1 - math.sinh(2 / row['t']) ** -4) ** 0.125 if row['t'] < Tc else 0.0
        record('ising-metropolis', f"T = {row['t']}: Onsager–Yang value {exact:.5f} matches", abs(row['exact'] - exact) < 1e-9)
        ok = abs(row['m'] - exact) < 0.01 if row['t'] < 2.1 else 0 < row['m'] < 0.45
        record('ising-metropolis', f"T = {row['t']}: simulation agrees with Onsager below T_c (within 0.01), finite-size |m| < 0.45 above", ok)
    for row in pr['maxwell']:
        mean, rms, hist = maxwell_py(row['t'])
        record('maxwell-speeds', f"T = {row['t']}: mean, rms and histogram rebuilt from the seeded generator", abs(mean / row['mean'] - 1) < 1e-9 and abs(rms / row['rms'] - 1) < 1e-9 and hist == row['hist'], f'Python mean {mean:.6f}')
        theory = vmean(28 * U, row['t'])
        record('maxwell-speeds', f"T = {row['t']}: theory {row['theory']:.3f} m/s equals ⟨v⟩ by quad", abs(row['theory'] / theory - 1) < 1e-9)
        record('maxwell-speeds', f"T = {row['t']}: ratio {row['ratio']:.4f} within 1 % of 1; rms within 1 % of √(3kT/m) by quad", abs(row['ratio'] - 1) < 0.01 and abs(row['rms'] / vrms(28 * U, row['t']) - 1) < 0.01)
        record('maxwell-speeds', f"T = {row['t']}: all 20 000 molecules counted", sum(row['hist']) == 20000)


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
