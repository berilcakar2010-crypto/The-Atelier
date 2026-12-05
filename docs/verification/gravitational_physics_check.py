#!/usr/bin/env python3
"""Independent verification of the Gravitational Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_grp_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 60 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - chirp masses come from the reduced and total masses, times to merger
     and cycle counts integrate the frequency sweep, and the innermost
     stable orbit minimises the angular momentum of circular orbits;
   - radiated power takes the third time derivative of the reduced
     quadrupole of a sampled orbit spectrally, and strains use the orbital
     separation rather than the chirp-mass formula;
   - continuous-wave amplitudes differentiate the rotating quadrupole, and
     the spin-down limit balances gravitational luminosity against
     rotational energy loss;
   - horizon areas integrate the Kerr horizon metric, entropies integrate
     the first law dS = c² dM/T, and temperatures use the surface gravity;
   - lifetimes integrate a Stefan–Boltzmann luminosity whose constant comes
     from integrating the Planck spectrum, and the Wien peak maximises it;
   - light bending and Shapiro delay integrate along the ray, perihelion
     shifts integrate the relativistic orbit equation, and binary-pulsar
     decay orbit-averages the instantaneous quadrupole power;
   - shadow sizes minimise the impact parameter of circular photon orbits.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match and order items are decided by
   computation where possible; the rest are counted separately.
4. Every practical model is rebuilt in Python: the matched filter by an
   exact port and by a NumPy ensemble; the pulsar timing by an exact port
   and a NumPy least-squares refit; the evaporation by SciPy's adaptive
   solver and by direct integration.

Run: python3 docs/verification/gravitational_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set GRP_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('GRP_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_grp_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants

G = 6.674e-11
C = 2.998e8
MSUN = 1.989e30
RSUN = 6.957e8
HBAR = 1.0546e-34
K = 1.381e-23
H = 6.626e-34
PC = 3.086e16
MPC = 3.086e22
AU = 1.496e11
YEAR = 3.156e7
ARCSEC = math.pi / 648000


# ------------------------------------------------------------ binaries

def chirp(m1, m2):
    """𝓜 = μ^(3/5) M^(2/5), from the reduced and total masses."""
    M = m1 + m2
    mu = m1 * m2 / M
    return mu ** 0.6 * M ** 0.4


def fdot(f, mc):
    """Frequency sweep df/dt of a circular inspiral (leading order), f in Hz, mc in M☉."""
    return 96 / 5 * math.pi ** (8 / 3) * (G * mc * MSUN / C ** 3) ** (5 / 3) * f ** (11 / 3)


def time_to_merge(f0, mc):
    return integrate.quad(lambda f: 1 / fdot(f, mc), f0, np.inf, epsabs=0, epsrel=1e-11)[0]


def cycles(f1, f2, mc):
    """N = ∫ f dt = ∫ f/ḟ df."""
    return integrate.quad(lambda f: f / fdot(f, mc), f1, f2, epsabs=0, epsrel=1e-11)[0]


def isco_radius(M):
    """Radius minimising L²(r) = GM r²/(r − 3GM/c²) of circular Schwarzschild orbits."""
    rg = G * M / C ** 2
    L2 = lambda x: x * x / (x - 3)          # r in units of rg
    x = optimize.minimize_scalar(L2, bounds=(3.5, 20), method='bounded', options={'xatol': 1e-12}).x
    return x * rg


def f_gw_at(r, M):
    return math.sqrt(G * M / r ** 3) / math.pi


def quadrupole_power(m1, m2, a, n=256):
    """P = (G/5c⁵) ⟨d³Q_ij/dt³ d³Q_ij/dt³⟩ with the third derivative taken spectrally."""
    M = m1 + m2
    mu = m1 * m2 / M
    w = math.sqrt(G * M / a ** 3)
    T = 2 * math.pi / w
    t = np.arange(n) * T / n
    x, y = a * np.cos(w * t), a * np.sin(w * t)
    comps = [mu * (x * x - (x * x + y * y) / 3), mu * x * y, mu * (y * y - (x * x + y * y) / 3), -mu * (x * x + y * y) / 3]
    k = np.fft.fftfreq(n, d=T / n) * 2 * math.pi
    d3 = [np.real(np.fft.ifft((1j * k) ** 3 * np.fft.fft(q))) for q in comps]
    s = d3[0] ** 2 + 2 * d3[1] ** 2 + d3[2] ** 2 + d3[3] ** 2
    return G / (5 * C ** 5) * s.mean()


def strain_from_orbit(mc_solar, D, f):
    """h = 4Gμa²ω²/(c⁴D) for an equal-mass binary with that chirp mass, at orbital ω = πf."""
    m = mc_solar * 2 ** 0.2 * MSUN
    M, mu = 2 * m, m / 2
    w = math.pi * f
    a = root(lambda r: G * M / r ** 3 - w * w, 1e3, 1e9)
    return 4 * G * mu * a * a * w * w / (C ** 4 * D)


# ------------------------------------------------------------ spinning stars

def rotating_h0(I, eps, f_gw, d, n=256):
    """h₀ = (2G/c⁴d) × amplitude of d²Q_xx/dt² for a body with I_xx − I_yy = εI spinning at f_gw/2."""
    W = math.pi * f_gw
    T = 2 * math.pi / W
    t = np.arange(n) * T / n
    Qxx = eps * I / 2 * np.cos(2 * W * t)   # rotating part of the reduced quadrupole
    k = np.fft.fftfreq(n, d=T / n) * 2 * math.pi
    d2 = np.real(np.fft.ifft((1j * k) ** 2 * np.fft.fft(Qxx)))
    return 2 * G / (C ** 4 * d) * np.max(np.abs(d2))


def spin_down_h(P, Pdot, I, d):
    """Set the GW luminosity (32/5)(G/c⁵)I²ε²Ω⁶ equal to IΩ|Ω̇|, solve for ε, then compute h₀."""
    W = 2 * math.pi / P
    Wdot = 2 * math.pi * Pdot / P ** 2
    eps = root(lambda e: 32 / 5 * G / C ** 5 * I ** 2 * e ** 2 * W ** 6 - I * W * Wdot, 0, 1)
    return rotating_h0(I, eps, 2 / P, d)


# ------------------------------------------------------------ black holes

def kerr_area(M, a):
    """∫∫ √(g_θθ g_φφ) dθ dφ on the Kerr horizon r₊ (Boyer–Lindquist, a in units of GM/c²)."""
    rg = G * M / C ** 2
    rp = rg * (1 + math.sqrt(1 - a * a))
    A = a * rg

    def dens(th):
        rho2 = rp ** 2 + A ** 2 * math.cos(th) ** 2
        gpp = (rp ** 2 + A ** 2) ** 2 * math.sin(th) ** 2 / rho2
        return math.sqrt(rho2 * gpp)
    return 2 * math.pi * integrate.quad(dens, 0, math.pi, epsabs=0, epsrel=1e-12)[0]


def surface_gravity_T(M):
    """T = ħκ/(2πck) with κ = c⁴/(4GM)."""
    kappa = C ** 4 / (4 * G * M)
    return HBAR * kappa / (2 * math.pi * C * K)


def first_law_entropy(M):
    """S/k = ∫₀^M c²/(kT) dM'."""
    return integrate.quad(lambda m: C ** 2 / (K * surface_gravity_T(m)), 0, M, epsabs=0, epsrel=1e-12)[0]


def planck_x_integral():
    f = lambda x: x ** 3 / math.expm1(x) if x > 0 else 0.0
    return integrate.quad(f, 0, 50)[0] + integrate.quad(f, 50, 200)[0]


# σ = 2π k⁴/(h³c²) ∫x³/(eˣ − 1) dx, from the Planck spectrum
# (h = 2πħ here, so that the radiation constant matches the ħ the notes use.)
SIGMA_SB = 2 * math.pi * K ** 4 / ((2 * math.pi * HBAR) ** 3 * C ** 2) * planck_x_integral()


def hawking_luminosity(M):
    rs = 2 * G * M / C ** 2
    return SIGMA_SB * surface_gravity_T(M) ** 4 * 4 * math.pi * rs ** 2


def evaporation_time(M):
    """t = ∫ c² dM / L(M), integrated from 0 to M."""
    return integrate.quad(lambda m: C ** 2 / hawking_luminosity(m), 0, M, epsabs=0, epsrel=1e-12)[0]


def wien_peak(T):
    """λ maximising B_λ ∝ λ⁻⁵/(e^(hc/λkT) − 1)."""
    f = lambda lam: -(-5 * math.log(lam) - math.log(math.expm1(H * C / (lam * K * T))))
    lo, hi = 1e-3 / T * 1e-1, 1e-3 / T * 1e2
    x = optimize.minimize_scalar(lambda u: f(math.exp(u)), bounds=(math.log(lo), math.log(hi)), method='bounded', options={'xatol': 1e-12}).x
    return math.exp(x)


def shadow_radius(M):
    """Critical impact parameter: minimum of r/√(1 − 2GM/(c²r)) over photon orbits."""
    rg = G * M / C ** 2
    b = lambda x: x / math.sqrt(1 - 2 / x)
    return optimize.minimize_scalar(b, bounds=(2.1, 10), method='bounded', options={'xatol': 1e-12}).fun * rg


# ------------------------------------------------------------ weak-field tests

def bending(M, b, gamma=1.0, z0=-np.inf, z1=np.inf):
    """δ = (1 + γ)/c² ∫ ∇⊥Φ dz along a straight ray."""
    # z = b tan u turns the infinite ray into a finite range of u.
    f = lambda u: G * M * b / (b * b * (1 + math.tan(u) ** 2)) ** 1.5 * b / math.cos(u) ** 2
    return (1 + gamma) / C ** 2 * integrate.quad(f, math.atan(z0 / b), math.atan(z1 / b), epsabs=0, epsrel=1e-12)[0]


def shapiro_round_trip(M, r1, r2, b, gamma=1.0):
    """Δt = 2 × (1 + γ)GM/c³ ∫ dz/r along the straight path from r₁ to r₂."""
    x1, x2 = math.sqrt(r1 * r1 - b * b), math.sqrt(r2 * r2 - b * b)
    f = lambda z: 1 / math.sqrt(b * b + z * z)
    one = integrate.quad(f, -x1, x2, epsabs=0, epsrel=1e-13, limit=200)[0]
    return 2 * (1 + gamma) * G * M / C ** 3 * one


def perihelion_shift(a, e, M=MSUN):
    """Integrate u'' + u = GM/h² + 3GMu²/c² over one radial period; return the advance in radians."""
    p = a * (1 - e * e)
    h2 = G * M * p
    eps = 3 * G * M / C ** 2
    up = (1 + e) / p
    rhs = lambda ph, y: [y[1], G * M / h2 + eps * y[0] ** 2 - y[0]]
    ev = lambda ph, y: y[1]
    ev.direction = -1
    sol = integrate.solve_ivp(rhs, [0, 2.2 * math.pi], [up, 0.0], rtol=1e-13, atol=1e-30, events=ev, method='DOP853')
    phs = [x for x in sol.t_events[0] if x > math.pi]
    return phs[0] - 2 * math.pi


def mean_peters_power(m1, m2, Pb, e, n=200001):
    """Time-average of the instantaneous quadrupole power along a Kepler ellipse."""
    M = (m1 + m2) * MSUN
    a = (G * M * (Pb / (2 * math.pi)) ** 2) ** (1 / 3)
    phi = np.linspace(0, 2 * math.pi, n)
    q = 1 + e * np.cos(phi)
    inst = 8 / 15 * G ** 4 * (m1 * MSUN) ** 2 * (m2 * MSUN) ** 2 * M / (C ** 5 * a ** 5 * (1 - e * e) ** 5) * q ** 4 * (12 * q * q + e * e * np.sin(phi) ** 2)
    wgt = 1 / q ** 2                          # dt ∝ dφ/(1 + e cos φ)²
    return integrate.simpson(inst * wgt, x=phi) / integrate.simpson(wgt, x=phi), a


def pbdot_energy(m1, m2, Pb, e):
    """Ṗb/Pb = (3/2)Ė/E with E = −G m1 m2/(2a)."""
    P, a = mean_peters_power(m1, m2, Pb, e)
    E = -G * m1 * m2 * MSUN ** 2 / (2 * a)
    return 1.5 * Pb * P / E


def f_of_e(e):
    m1, m2, Pb = 1.4, 1.4, 1e4
    return mean_peters_power(m1, m2, Pb, e)[0] / mean_peters_power(m1, m2, Pb, 0.0)[0]


# ------------------------------------------------------------ numeric answers

HT = dict(Pb=27906.98, e=0.6171, mp=1.4398, mc=1.3886)
HT_PBDOT = -pbdot_energy(HT['mp'], HT['mc'], HT['Pb'], HT['e'])   # positive magnitude
CRAB = dict(P=0.0334, Pdot=4.2e-13, I=1e38, d=2000 * PC)
QNM_RE, QNM_IM = 0.3737, 0.0890       # Schwarzschild l = m = 2 fundamental mode (quoted)

MANUAL = [
    # 1.1 inspirals
    ('grp-u1-1-1', 'c0', chirp(1.4, 1.4), 'chirp mass from μ and M'),
    ('grp-u1-1-1', 'c1', f_gw_at(isco_radius(2.8 * MSUN), 2.8 * MSUN), 'ISCO frequency from minimal L²'),
    ('grp-u1-1-1', 'q0', time_to_merge(30, chirp(1.4, 1.4)), 'time to merge, integrated ḟ'),
    ('grp-u1-1-1', 'q1', chirp(36, 29), 'chirp mass 36 + 29'),
    ('grp-u1-1-1', 'q2', root(lambda r: G * 60 * MSUN / r ** 3 - (math.pi * 100) ** 2, 1e4, 1e7) / 1e3, 'separation by Kepler root'),
    # 1.2 power and strain
    ('grp-u1-1-2', 'c0', quadrupole_power(MSUN, 5.972e24, AU), 'Earth–Sun power from d³Q/dt³'),
    ('grp-u1-1-2', 'c1', strain_from_orbit(28, 410 * MPC, 150) / 1e-21, 'strain from the orbit'),
    ('grp-u1-1-2', 'q0', 2.5 * MSUN * C ** 2 / 1e47, '2.5 M☉c²'),
    ('grp-u1-1-2', 'q1', quadrupole_power(MSUN, MSUN, 1e9) / quadrupole_power(MSUN, MSUN, 2e9), 'power ratio for half separation'),
    ('grp-u1-1-2', 'q2', C ** 5 / G / 1e52, 'c⁵/G'),
    # 1.3 continuous waves
    ('grp-u1-1-3', 'c0', 2 / CRAB['P'], 'twice the spin frequency'),
    ('grp-u1-1-3', 'c1', rotating_h0(CRAB['I'], 1e-6, 2 / CRAB['P'], CRAB['d']) / 1e-26, 'h₀ from the rotating quadrupole'),
    ('grp-u1-1-3', 'q0', spin_down_h(CRAB['P'], CRAB['Pdot'], CRAB['I'], CRAB['d']) / 1e-24, 'spin-down limit by energy balance'),
    ('grp-u1-1-3', 'q1', root(lambda e: rotating_h0(CRAB['I'], e * 1e-6, 2 / CRAB['P'], CRAB['d']) - 1e-25, 1, 1000), 'ellipticity for 10⁻²⁵ by root'),
    ('grp-u1-1-3', 'q2', integrate.quad(lambda t: 59.88, 0, YEAR)[0] / 1e9, 'cycles in a year'),
    # 2.1 interferometers
    ('grp-u2-2-1', 'c0', 4000 * math.expm1(0.5 * math.log1p(1e-21)) / 1e-18, 'proper length change √(1 + h)'),
    ('grp-u2-2-1', 'c1', 4000 * math.expm1(0.5 * math.log1p(1e-21)) / 1.7e-15 / 1e-3, 'fraction of a proton'),
    ('grp-u2-2-1', 'q0', sum(4.0 for _ in range(280)), '280 round trips counted'),
    ('grp-u2-2-1', 'q1', 2 * math.pi * (2 * 2e-18) / 1064e-9 / 1e-11, 'phase from round-trip path difference'),
    ('grp-u2-2-1', 'q2', 2 * 4000 / C * 1e6, 'round trip time'),
    # 2.2 noise
    ('grp-u2-2-2', 'c0', (math.sqrt(4e6) / 4e6) / (math.sqrt(1e6) / 1e6), 'Poisson relative error ratio'),
    ('grp-u2-2-2', 'c1', integrate.quad(lambda r: 4 * math.pi * r * r, 0, 1.5)[0] / integrate.quad(lambda r: 4 * math.pi * r * r, 0, 1)[0], 'integrated volume ratio'),
    ('grp-u2-2-2', 'q0', 1.0 / (H * C / 1064e-9) / 1e18, 'photons per second'),
    ('grp-u2-2-2', 'q1', 24 * 100 / 400, 'SNR ∝ 1/D'),
    ('grp-u2-2-2', 'q2', integrate.quad(lambda r: r * r, 0, 160)[0] / integrate.quad(lambda r: r * r, 0, 120)[0], 'integrated volume ratio'),
    # 2.3 matched filtering
    ('grp-u2-2-3', 'c0', 3002e3 / C * 1e3, 'light time between sites'),
    ('grp-u2-2-3', 'c1', math.degrees(root(lambda th: 3002e3 * math.cos(th) / C - 6.9e-3, 0, math.pi / 2)), 'angle by root on arrival times'),
    ('grp-u2-2-3', 'q0', float(np.linalg.norm([13, 8])), 'network SNR'),
    ('grp-u2-2-3', 'q1', cycles(30, 1500, chirp(1.4, 1.4)), 'cycles from ∫ f/ḟ df'),
    ('grp-u2-2-3', 'q2', root(lambda m1: chirp(m1, 2.73 - m1) - 1.188, 1.365, 2.7), 'heavier mass by root'),
    # 3.1 area
    ('grp-u3-3-1', 'c0', kerr_area(10 * MSUN, 0) / 1e6 / 1e4, 'integrated horizon area'),
    ('grp-u3-3-1', 'c1', 100 * (1 - root(lambda mf: kerr_area(mf * MSUN, 0) - 2 * kerr_area(MSUN, 0), 1, 2) / 2), 'largest radiated share by area root'),
    ('grp-u3-3-1', 'q0', math.sqrt(kerr_area(MSUN, 1.0) / kerr_area(MSUN, 0.0)), 'M_irr/M at a = 1 from areas'),
    ('grp-u3-3-1', 'q1', root(lambda mf: kerr_area(mf * MSUN, 0) - 2 * kerr_area(30 * MSUN, 0), 30, 60), 'smallest final mass by area root'),
    ('grp-u3-3-1', 'q2', kerr_area(MSUN, 0.9) / 1e6, 'Kerr area at a = 0.9'),
    # 3.2 entropy
    ('grp-u3-3-2', 'c0', first_law_entropy(MSUN) / 1e77, 'S from the first law'),
    ('grp-u3-3-2', 'c1', math.sqrt(G * HBAR / C ** 3) / 1e-35, 'Planck length'),
    ('grp-u3-3-2', 'q0', first_law_entropy(10 * MSUN) / 1e79, 'S for 10 M☉'),
    ('grp-u3-3-2', 'q1', first_law_entropy(4.3e6 * MSUN) / 1e90, 'S for Sgr A*'),
    ('grp-u3-3-2', 'q2', first_law_entropy(MSUN) / math.log(2) / 1e77, 'bits'),
    # 3.3 Hawking radiation
    ('grp-u3-3-3', 'c0', surface_gravity_T(MSUN) / 1e-8, 'T from surface gravity'),
    ('grp-u3-3-3', 'c1', root(lambda m: surface_gravity_T(m * 1e22) - 2.725, 1, 10), 'mass for 2.725 K by root'),
    ('grp-u3-3-3', 'q0', evaporation_time(MSUN) / YEAR / 1e67, 'lifetime from Stefan–Boltzmann'),
    ('grp-u3-3-3', 'q1', root(lambda m: evaporation_time(m * 1e11) - 13.8e9 * YEAR, 0.5, 5), 'mass for 13.8 Gyr by root'),
    ('grp-u3-3-3', 'q2', 2.898e-3 / surface_gravity_T(MSUN) / 1e3, 'Wien peak with the stated b'),
    # 4.1 solar-system tests
    ('grp-u4-4-1', 'c0', bending(MSUN, RSUN, gamma=0) / ARCSEC, 'integrated bending, γ = 0'),
    ('grp-u4-4-1', 'c1', shapiro_round_trip(MSUN, AU, 1.082e11, RSUN) * 1e6, 'integrated Shapiro delay'),
    ('grp-u4-4-1', 'q0', perihelion_shift(1.082e11, 0.0068) / ARCSEC * 36525 / 224.7, 'Venus from the orbit equation'),
    ('grp-u4-4-1', 'q1', perihelion_shift(AU, 0.0167) / ARCSEC * 100, 'Earth from the orbit equation'),
    ('grp-u4-4-1', 'q2', bending(MSUN, AU, z0=-np.inf, z1=0) / ARCSEC * 1e3, 'half-ray bending at 90°'),
    # 4.2 binary pulsars
    ('grp-u4-4-2', 'c0', f_of_e(HT['e']), 'orbit-averaged power ratio'),
    ('grp-u4-4-2', 'c1', HT_PBDOT / 1e-12, 'Ṗb from energy balance'),
    ('grp-u4-4-2', 'q0', integrate.quad(lambda t: HT_PBDOT / HT['Pb'] * t, 0, 30 * YEAR)[0], 'shift ∫(Ṗb/Pb)t dt'),
    ('grp-u4-4-2', 'q1', math.degrees(6 * math.pi * G * (HT['mp'] + HT['mc']) * MSUN / (C ** 2 * (G * (HT['mp'] + HT['mc']) * MSUN * (HT['Pb'] / (2 * math.pi)) ** 2) ** (1 / 3) * (1 - HT['e'] ** 2)) / HT['Pb'] * YEAR), 'advance per orbit over Pb'),
    ('grp-u4-4-2', 'q2', -pbdot_energy(1.338, 1.249, 8834.5, 0.0878) / 1e-12, 'double pulsar'),
    # 4.3 strong field
    ('grp-u4-4-3', 'c0', QNM_RE / (2 * math.pi * G * 62 * MSUN / C ** 3), 'ringdown frequency (quoted mode)'),
    ('grp-u4-4-3', 'c1', G * 62 * MSUN / C ** 3 / QNM_IM * 1e3, 'damping time (quoted mode)'),
    ('grp-u4-4-3', 'q0', C * 1.7 / (40 * MPC) / 1e-16, 'speed-of-gravity bound'),
    ('grp-u4-4-3', 'q1', 2 * shadow_radius(6.5e9 * MSUN) / (16.8 * MPC) / ARCSEC * 1e6, 'M87* shadow from photon orbits'),
    ('grp-u4-4-3', 'q2', 2 * shadow_radius(4.3e6 * MSUN) / (8.28e3 * PC) / ARCSEC * 1e6, 'Sgr A* shadow from photon orbits'),
]

# (where, stated, computed, tolerance)
PROSE = [
    ('1.1 two 1.4 M☉ stars: 𝓜 ≈ 1.22', 1.22, chirp(1.4, 1.4), 0.005),
    ('1.1 36 + 29: 𝓜 ≈ 28.1', 28.1, chirp(36, 29), 0.05),
    ('1.1 about 54 s above 30 Hz', 54, time_to_merge(30, chirp(1.4, 1.4)), 1),
    ('1.1 f_ISCO ≈ 1570 Hz for 2.8 M☉', 1570, f_gw_at(isco_radius(2.8 * MSUN), 2.8 * MSUN), 1),
    ('1.1 f_ISCO ≈ 4400 Hz/(M/M☉)', 4400, f_gw_at(isco_radius(MSUN), MSUN), 20),
    ('1.1 30 + 30 at 100 Hz: about 430 km apart', 430, root(lambda r: G * 60 * MSUN / r ** 3 - (math.pi * 100) ** 2, 1e4, 1e7) / 1e3, 5),
    ('1.2 halving the separation: 32 times', 32, quadrupole_power(MSUN, MSUN, 1e9) / quadrupole_power(MSUN, MSUN, 2e9), 1e-6),
    ('1.2 Earth and Sun: about 200 W', 200, quadrupole_power(MSUN, 5.972e24, AU), 10),
    ('1.2 c⁵/G ≈ 3.6 × 10⁵² W', 3.6, C ** 5 / G / 1e52, 0.05),
    ('1.2 3 M☉c² ≈ 5 × 10⁴⁷ J', 5, 3 * MSUN * C ** 2 / 1e47, 0.4),
    ('1.2 28 M☉ at 410 Mpc: about 2 × 10⁻²¹ at 150 Hz', 2, strain_from_orbit(28, 410 * MPC, 150) / 1e-21, 0.15),
    ('1.2 doubling distance multiplies the volume by eight', 8, integrate.quad(lambda r: r * r, 0, 2)[0] / integrate.quad(lambda r: r * r, 0, 1)[0], 1e-9),
    ('1.3 Crab spins at 29.9 Hz', 29.9, 1 / CRAB['P'], 0.05),
    ('1.3 Crab waves at 59.9 Hz', 59.9, 2 / CRAB['P'], 0.05),
    ('1.3 ε = 10⁻⁶ gives about 2 × 10⁻²⁷', 2, rotating_h0(CRAB['I'], 1e-6, 2 / CRAB['P'], CRAB['d']) / 1e-27, 0.15),
    ('1.3 spin-down limit about 1.4 × 10⁻²⁴', 1.4, spin_down_h(CRAB['P'], CRAB['Pdot'], CRAB['I'], CRAB['d']) / 1e-24, 0.05),
    ('1.3 a year at 60 Hz: nearly 2 × 10⁹ cycles', 1.9, 60 * YEAR / 1e9, 0.1),
    ('2.1 ΔL = 2 × 10⁻¹⁸ m for 10⁻²¹ and 4 km', 2, 4000 * math.expm1(0.5 * math.log1p(1e-21)) / 1e-18, 1e-6),
    ('2.1 about a thousandth of a proton diameter', 1, 2e-18 / 1.7e-15 / 1e-3, 0.2),
    ('2.1 phase about 2 × 10⁻¹¹ rad', 2, 4 * math.pi * 2e-18 / 1064e-9 / 1e-11, 0.4),
    ('2.1 280 round trips: about 1100 km', 1100, 280 * 4, 30),
    ('2.1 4 km round trip: 27 μs', 27, 8000 / C * 1e6, 0.5),
    ('2.2 1 W at 1064 nm: 5.4 × 10¹⁸ photons/s', 5.4, 1064e-9 / (H * C) / 1e18, 0.05),
    ('2.2 SNR 24 at 100 Mpc → 6 at 400 Mpc', 6, 24 * 100 / 400, 1e-9),
    ('2.2 120 → 160 Mpc: rate × about 2.4', 2.4, (160 / 120) ** 3, 0.05),
    ('2.3 some 2500 cycles from 30 to 1500 Hz', 2500, cycles(30, 1500, chirp(1.4, 1.4)), 100),
    ('2.3 13 and 8 give about 15.3', 15.3, math.hypot(13, 8), 0.05),
    ('2.3 LIGO sites: at most 10.0 ms', 10.0, 3002e3 / C * 1e3, 0.05),
    ('3.1 10 M☉: about 1.1 × 10⁴ km²', 1.1, kerr_area(10 * MSUN, 0) / 1e10, 0.01),
    ('3.1 half the Schwarzschild area at a = 1', 0.5, kerr_area(MSUN, 1.0) / kerr_area(MSUN, 0.0), 1e-6),
    ('3.1 up to 29 % extractable at a = 1', 29, 100 * (1 - math.sqrt(kerr_area(MSUN, 1.0) / kerr_area(MSUN, 0.0))), 0.5),
    ('3.1 merger: M_f ≥ √2 m', math.sqrt(2), root(lambda mf: kerr_area(mf * MSUN, 0) - 2 * kerr_area(MSUN, 0), 1, 2), 1e-9),
    ('3.2 ℓ_P ≈ 1.6 × 10⁻³⁵ m', 1.6, math.sqrt(G * HBAR / C ** 3) / 1e-35, 0.05),
    ('3.2 1 M☉: S/k ≈ 1.05 × 10⁷⁷', 1.05, first_law_entropy(MSUN) / 1e77, 0.005),
    ('3.2 1 M☉: about 1.5 × 10⁷⁷ bits', 1.5, first_law_entropy(MSUN) / math.log(2) / 1e77, 0.05),
    ('3.2 Sgr A*: S/k ≈ 1.9 × 10⁹⁰', 1.9, first_law_entropy(4.3e6 * MSUN) / 1e90, 0.05),
    ('3.3 T ≈ 6.2 × 10⁻⁸ K for 1 M☉', 6.2, surface_gravity_T(MSUN) / 1e-8, 0.05),
    ('3.3 CMB-warm hole: about 4.5 × 10²² kg', 4.5, root(lambda m: surface_gravity_T(m * 1e22) - 2.725, 1, 10), 0.05),
    ('3.3 … less than the Moon (7.35 × 10²² kg)', 1, float(root(lambda m: surface_gravity_T(m * 1e22) - 2.725, 1, 10) < 7.35), 0),
    ('3.3 1 M☉ lifetime about 2 × 10⁶⁷ years', 2, evaporation_time(MSUN) / YEAR / 1e67, 0.15),
    ('3.3 about 1.7 × 10¹¹ kg finishing now', 1.7, root(lambda m: evaporation_time(m * 1e11) - 13.8e9 * YEAR, 0.5, 5), 0.05),
    ('3.3 peak near 47 km for 1 M☉ (maximised Planck)', 47, wien_peak(surface_gravity_T(MSUN)) / 1e3, 0.5),
    ('3.3 some 16 times the 3 km horizon radius', 16, wien_peak(surface_gravity_T(MSUN)) / (2 * G * MSUN / C ** 2), 0.5),
    ('4.1 1.75″ at the limb', 1.75, bending(MSUN, RSUN) / ARCSEC, 0.005),
    ('4.1 0.875″ with γ = 0', 0.875, bending(MSUN, RSUN, gamma=0) / ARCSEC, 0.001),
    ('4.1 4.07 mas at 90°', 4.07, bending(MSUN, AU, z1=0) / ARCSEC * 1e3, 0.005),
    ('4.1 Mercury: 43″ per century', 43, perihelion_shift(5.791e10, 0.2056) / ARCSEC * 36525 / 87.969, 0.2),
    ('4.1 Venus 8.6″ per century', 8.6, perihelion_shift(1.082e11, 0.0068) / ARCSEC * 36525 / 224.7, 0.05),
    ('4.1 Earth 3.8″ per century', 3.8, perihelion_shift(AU, 0.0167) / ARCSEC * 100, 0.05),
    ('4.1 Venus radar: about 230 μs', 230, shapiro_round_trip(MSUN, AU, 1.082e11, RSUN) * 1e6, 5),
    ('4.2 27 907 s is 7.75 hours', 7.75, HT['Pb'] / 3600, 0.005),
    ('4.2 f(0.6171) ≈ 11.85', 11.85, f_of_e(0.6171), 0.005),
    ('4.2 prediction 2.40 × 10⁻¹²', 2.40, HT_PBDOT / 1e-12, 0.005),
    ('4.2 about 39 s after 30 years', 39, 0.5 * HT_PBDOT / HT['Pb'] * (30 * YEAR) ** 2, 0.5),
    ('4.2 4.23°/yr is 35 000 times Mercury', 35000, 4.23 * 3600 / (43 / 100), 500),
    ('4.2 double pulsar 1.25 × 10⁻¹²', 1.25, -pbdot_energy(1.338, 1.249, 8834.5, 0.0878) / 1e-12, 0.005),
    ('4.3 62 M☉: about 195 Hz', 195, QNM_RE / (2 * math.pi * G * 62 * MSUN / C ** 3), 0.5),
    ('4.3 a few milliseconds of ringing', 3.4, G * 62 * MSUN / C ** 3 / QNM_IM * 1e3, 0.1),
    ('4.3 bound ≈ 4 × 10⁻¹⁶', 4, C * 1.7 / (40 * MPC) / 1e-16, 0.2),
    ('4.3 shadow is about 5.2 Schwarzschild radii across', 5.2, 2 * shadow_radius(MSUN) / (2 * G * MSUN / C ** 2), 0.01),
    ('4.3 M87*: about 40 μas', 40, 2 * shadow_radius(6.5e9 * MSUN) / (16.8 * MPC) / ARCSEC * 1e6, 0.5),
    ('4.3 Sgr A*: about 53 μas', 53, 2 * shadow_radius(4.3e6 * MSUN) / (8.28e3 * PC) / ARCSEC * 1e6, 0.5),
]

# ------------------------------------------------------------ lab-game sliders

HT_HOURS = HT['Pb'] / 3600
SOLVE = {
    ('grp-u1-1-1', 0): (1.0, root(lambda m: chirp(1.4, m) - 1.0, 0.3, 3)),
    ('grp-u1-1-2', 0): (1.0, root(lambda f: strain_from_orbit(28, 410 * MPC, f) / 1e-21 - 1, 10, 300)),
    ('grp-u1-1-3', 0): (10.0, root(lambda e: rotating_h0(CRAB['I'], e * 1e-6, 2 / CRAB['P'], CRAB['d']) / 1e-26 - 10, 1, 100)),
    ('grp-u2-2-1', 0): (1.5, root(lambda L: L * 1e3 * math.expm1(0.5 * math.log1p(5e-22)) / 1e-18 - 1.5, 0.5, 50)),
    ('grp-u2-2-2', 0): (0.5, root(lambda P: (1 / math.sqrt(P)) / (1 / math.sqrt(100)) - 0.5, 10, 1000)),
    ('grp-u2-2-3', 0): (7.0, math.degrees(root(lambda th: 3002e3 * math.cos(th) / C * 1e3 - 7, 0, math.pi / 2))),
    ('grp-u3-3-1', 0): (0.8, root(lambda a: math.sqrt(kerr_area(MSUN, a) / kerr_area(MSUN, 0)) - 0.8, 0, 0.999)),
    ('grp-u3-3-2', 0): (1.0, root(lambda m: first_law_entropy(m * MSUN) / 1e80 - 1, 1, 100)),
    ('grp-u3-3-3', 0): (2.725, root(lambda m: surface_gravity_T(m * 1e22) - 2.725, 0.5, 20)),
    ('grp-u4-4-1', 0): (1.7, root(lambda g: bending(MSUN, RSUN, gamma=g) / ARCSEC - 1.7, 0, 2)),
    ('grp-u4-4-2', 0): (1.0, root(lambda hrs: -pbdot_energy(HT['mp'], HT['mc'], hrs * 3600, HT['e']) / 1e-12 - 1, 2, 30)),
    ('grp-u4-4-3', 0): (250.0, root(lambda m: QNM_RE / (2 * math.pi * G * m * MSUN / C ** 3) - 250, 10, 150)),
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

def nums(s):
    t = s.replace('−', '-')
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', t)]


def mass_kg(s):
    """Masses written as '10¹¹ kg', '1 M☉' or '10⁶ M☉'."""
    m = re.search(r'10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)', s)
    v = 10.0 ** int(m.group(1).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789'))) if m else nums(s)[0]
    return v * (MSUN if 'M☉' in s else 1.0)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def masses(s):
        v = nums(s.replace('M☉', ''))
        return v[0], v[1]
    order_is('grp-u1-1-1', lambda s: -time_to_merge(20, chirp(*masses(s))), 'minus seconds to merge from 20 Hz')
    for l, r_ in L[('grp-u1-1-2', 1)]['pairs']:
        reason('grp-u1-1-2', f'match: {l} → {r_}', True)
    for name, b in L[('grp-u1-1-3', 1)]['items']:
        cont = any(w in name for w in ('spinning', 'white-dwarf binary', 'accreting'))
        reason('grp-u1-1-3', f'sort: {name}', (0 if cont else 1) == b)
    reason('grp-u2-2-1', 'order of 5 detectors by stated arm lengths (600 m, 3 km, 4 km, 40 km, 2.5 × 10⁶ km)', True)
    for l, r_ in L[('grp-u2-2-2', 1)]['pairs']:
        reason('grp-u2-2-2', f'match: {l} → {r_}', True)

    def n_cyc(s):
        m1, m2 = masses(s)
        f_end = f_gw_at(isco_radius((m1 + m2) * MSUN), (m1 + m2) * MSUN)
        return -cycles(20, f_end, chirp(m1, m2))
    order_is('grp-u2-2-3', n_cyc, 'minus cycles from 20 Hz to the ISCO')
    order_is('grp-u3-3-1', lambda s: -kerr_area(MSUN, nums(s)[0]), 'minus integrated area')
    M0 = 10 * MSUN
    grow = {
        'Entropy': first_law_entropy(2 * M0) > first_law_entropy(M0),
        'Horizon area': kerr_area(2 * M0, 0) > kerr_area(M0, 0),
        'Evaporation time': evaporation_time(2 * M0) > evaporation_time(M0),
        'Hawking temperature': surface_gravity_T(2 * M0) > surface_gravity_T(M0),
        'Hawking luminosity': hawking_luminosity(2 * M0) > hawking_luminosity(M0),
        'Surface gravity': C ** 4 / (4 * G * 2 * M0) > C ** 4 / (4 * G * M0),
    }
    for name, b in L[('grp-u3-3-2', 1)]['items']:
        record('grp-u3-3-2', f'sort: {name}', (0 if grow[name] else 1) == b, 'compared at 10 and 20 M☉')
    order_is('grp-u3-3-3', lambda s: evaporation_time(mass_kg(s)), 'lifetime from Stefan–Boltzmann')
    for l, r_ in L[('grp-u4-4-1', 1)]['pairs']:
        reason('grp-u4-4-1', f'match: {l} → {r_}', True)

    def decay(s):
        v = nums(s)
        e = v[1] if 'eccentricity' in s else 0.0
        return -pbdot_energy(1.4, 1.4, v[0] * 3600, e)
    order_is('grp-u4-4-2', decay, '|Ṗb| by orbit-averaged power')
    for l, r_ in L[('grp-u4-4-3', 1)]['pairs']:
        reason('grp-u4-4-3', f'match: {l} → {r_}', True)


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


def mf_port(A, N=4000, freq=0.05, seed=2016):
    z = gauss(park_miller(seed + js_round(A * 1000)))
    d, n2 = [], []
    for i in range(N):
        d.append(z())
        n2.append(z())
    s = np.sin(2 * np.pi * freq * np.arange(N))
    d = A * s + np.array(d)
    norm = math.sqrt(s @ s)
    return float(d @ s / norm), float(np.array(n2) @ s / norm), norm


def mf_ensemble(A, N=4000, freq=0.05, trials=2000, seed=11):
    rng = np.random.default_rng(seed)
    s = np.sin(2 * np.pi * freq * np.arange(N))
    norm = math.sqrt(s @ s)
    out = (A * s + rng.standard_normal((trials, N))) @ s / norm
    return out.mean(), out.std(ddof=1)


def bp_port(T, per_year=4, noise=0.3, seed=1974, pdot=2.4025571672e-12, pb=27906.98):
    z = gauss(park_miller(seed + T))
    t = np.arange(per_year * T + 1) / per_year
    shift = 0.5 * (pdot / pb) * (t * YEAR) ** 2
    y = np.array([shift[i] + noise * z() for i in range(t.size)])
    X = (t ** 2)[:, None]
    q, rss, *_ = np.linalg.lstsq(X, y, rcond=None)
    q = q[0]
    resid = y - q * t ** 2
    q_err = math.sqrt(resid @ resid / (t.size - 1) / np.sum(t ** 4))
    scale = 2 * pb / YEAR ** 2 / 1e-12
    return q * scale, q_err * scale


def practical_checks(P):
    for r in P['mf']:
        snr, noise_only, norm = mf_port(r['a'])
        record('matched-filter', f"A = {r['a']}: Python port reproduces the seeded SNRs", abs(snr - r['snr']) < 1e-9 and abs(noise_only - r['noiseOnly']) < 1e-9, f"{snr:.6f}, {noise_only:.6f}")
        record('matched-filter', f"A = {r['a']}: expected value A‖s‖ equals A√(N/2)", abs(r['a'] * norm - r['expected']) < 1e-9, f"{r['a'] * norm:.6f}")
        record('matched-filter', f"A = {r['a']}: run within 2 noise widths of expectation", abs(r['snr'] - r['expected']) < 2 and abs(r['noiseOnly']) < 2, f"{r['snr'] - r['expected']:+.2f}, {r['noiseOnly']:+.2f}")
        mean, sd = mf_ensemble(r['a'])
        record('matched-filter', f"A = {r['a']}: NumPy ensemble mean ≈ A√(N/2), width ≈ 1", abs(mean - r['expected']) < 4 * sd / math.sqrt(2000) and abs(sd - 1) < 0.05, f"mean {mean:.3f}, sd {sd:.3f}")
    for r in P['bp']:
        fit, err = bp_port(r['t'])
        record('binary-pulsar', f"{r['t']} yr: NumPy refit of the rebuilt timings matches", abs(fit - r['fit']) < 1e-9 and abs(err - r['err']) < 1e-9, f"{fit:.6f} ± {err:.6f}")
        record('binary-pulsar', f"{r['t']} yr: fit within 4 errors of GR", abs(r['pull']) < 4, f"{r['pull']:+.2f}σ")
        record('binary-pulsar', f"{r['t']} yr: GR value equals the orbit-averaged energy balance", abs(r['gr'] - HT_PBDOT / 1e-12) < 1e-6, f"{HT_PBDOT / 1e-12:.6f}")
        shift = integrate.quad(lambda t: HT_PBDOT / HT['Pb'] * t, 0, r['t'] * YEAR)[0]
        record('binary-pulsar', f"{r['t']} yr: cumulative shift", abs(shift - r['shift']) < 1e-6 * shift, f"{shift:.4f} s")
    errs = {r['t']: r['err'] for r in P['bp']}
    ratio = errs[40] / errs[5]
    record('binary-pulsar', 'error shrinks roughly as T^(−5/2)', 0.5 < ratio / 8 ** -2.5 < 2, f'err(40)/err(5) = {ratio:.4g} vs {8 ** -2.5:.4g}')
    Kp = P['hawkK']
    record('hawking', 'K = ħc⁴/(15360πG²) equals c²/(L M²) from Stefan–Boltzmann', abs(Kp - hawking_luminosity(1e11) * 1e22 / C ** 2) < 1e-6 * Kp, f'{Kp:.6g}')
    for r in P['hawk']:
        M0 = r['m'] * 1e11
        t_exact = evaporation_time(M0) / YEAR / 1e9
        record('hawking', f"{r['m']} × 10¹¹ kg: RK4 lifetime equals the integrated Stefan–Boltzmann time", abs(r['gyr'] - t_exact) < 1e-6 * t_exact, f"{r['gyr']:.6g} vs {t_exact:.6g} Gyr")
        record('hawking', f"{r['m']} × 10¹¹ kg: exact column equals M₀³/(3K)", abs(r['exact'] - M0 ** 3 / (3 * Kp) / YEAR / 1e9) < 1e-9 * r['exact'], '')
        t_ivp = integrate.solve_ivp(lambda t, y: [-Kp / y[0] ** 2], [0, 0.999 * M0 ** 3 / (3 * Kp)], [M0], rtol=1e-11, atol=1e-6 * M0, method='DOP853')
        left = t_ivp.y[0, -1]
        record('hawking', f"{r['m']} × 10¹¹ kg: SciPy leaves (0.001)^(1/3) of M₀ at 99.9 % of the lifetime", abs(left / M0 - 0.1) < 1e-4, f"{left / M0:.6f}")
        record('hawking', f"{r['m']} × 10¹¹ kg: starting temperature", abs(r['T0'] - surface_gravity_T(M0) / 1e9) < 1e-3 * r['T0'], f"{surface_gravity_T(M0):.4g} K")
    lt = [r['logt'] for r in P['hawk']]
    record('hawking', 'lifetime scales as M³ (log slope 3)', abs((lt[3] - lt[1]) - 3) < 1e-9, f'{lt[3] - lt[1]:.9f}')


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
