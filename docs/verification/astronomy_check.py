#!/usr/bin/env python3
"""Independent verification of the Astronomy course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_ast_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - Kepler's third law is evaluated in SI units with G and the masses
     instead of P² = a³, escape speeds integrate the work against gravity,
     and orbital periods of planets around other stars use Newton's form;
   - the Sun's noon altitude is the angle between the zenith and a solar
     direction vector, and the synodic month is the root of the relative
     angle of Moon and Sun;
   - Wien peaks maximise Planck's law numerically, flux ratios integrate
     it, photon energies use h, c and e, and the Doppler speed uses the
     relativistic formula;
   - the diffraction limit uses the first zero of the Airy pattern (Bessel
     J₁), not the rounded 1.22;
   - equilibrium temperatures solve the energy balance by root-finding with
     the Sun's luminosity from σT⁴, and decay ages use e^(−λt);
   - parallax distances use AU/tan p, magnitudes use flux ratios, radii and
     masses use SI forms of L = 4πR²σT⁴ and Kepler's law;
   - remnant sizes, densities and spin-up use SI constants and the moment
     of inertia; galactic masses and Hubble numbers use SI units;
   - the stellar wobble uses the two-body reduced orbit.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort and order items are decided by computation
   where possible; the stellar-population sort and the order of solar
   system regions use stated data or classification and are counted
   separately.
4. Every practical model is rebuilt in Python: the seeded light curves,
   parallax measurements and Hubble diagrams are reproduced and compared
   with the TypeScript output and with statistical expectations.

Run: python3 docs/verification/astronomy_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set AST_QUIET=1 to print only failures and the summary.
"""
import json
import re
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize, special

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('AST_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_ast_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants (as quoted in the notes)

G = 6.674e-11
MSUN = 1.989e30
AU = 1.496e11
RSUN = 6.957e8
TSUN = 5772.0
MEARTH = 5.972e24
REARTH = 6.371e6
C = 2.998e8
SIGMA = 5.670e-8
H = 6.62607015e-34
KB = 1.380649e-23
EV = 1.602176634e-19
YEAR = 3.156e7
DAY = 86400.0
PC = 3.086e16
KPC = 3.086e19
MPC_KM = 3.086e19
LSUN_SB = 4 * math.pi * RSUN ** 2 * SIGMA * TSUN ** 4  # Sun's luminosity from its radius and temperature
ARCSEC = math.pi / (180 * 3600)

# ------------------------------------------------------------ orbits and sky


def period_si(a_m, M):
    return 2 * math.pi * math.sqrt(a_m ** 3 / (G * M))


def period_years(a_au, M_sun=1.0):
    return period_si(a_au * AU, M_sun * MSUN) / period_si(AU, MSUN)


def escape_speed(M, R):
    work = integrate.quad(lambda r: G * M / r ** 2, R, np.inf)[0]
    return math.sqrt(2 * work)


def noon_altitude(lat_deg, decl_deg):
    lat, dec = math.radians(lat_deg), math.radians(decl_deg)
    zenith = np.array([math.cos(lat), 0, math.sin(lat)])
    sun = np.array([math.cos(dec), 0, math.sin(dec)])  # on the meridian at noon
    return 90 - math.degrees(math.acos(np.clip(zenith @ sun, -1, 1)))


def synodic(sid=27.32, year=365.25):
    return root(lambda t: (2 * math.pi * t / sid - 2 * math.pi * t / year) - 2 * math.pi, 20, 40)


def lit_fraction(elong_deg):
    """Fraction of the Moon's visible disc that is lit, from the phase angle of a sphere."""
    phase = math.radians(180 - elong_deg)
    return (1 + math.cos(phase)) / 2


# ------------------------------------------------------------ light

def planck(lam, T):
    with np.errstate(over='ignore'):
        return 2 * H * C ** 2 / lam ** 5 / np.expm1(H * C / (lam * KB * T))


def wien_peak(T):
    res = optimize.minimize_scalar(lambda x: -planck(x * 1e-9, T) / planck(2.898e-3 / T, T), bounds=(10, 1e5), method='bounded', options={'xatol': 1e-9})
    return res.x  # nm


def planck_flux(T):
    return math.pi * integrate.quad(lambda lam: planck(lam, T), 1e-9, 1e-3, limit=400, points=[2.898e-3 / T])[0]


def photon_ev(nm):
    return H * C / (nm * 1e-9) / EV


def doppler_kms(lam0, lam):
    s = (lam / lam0) ** 2
    return C * (s - 1) / (s + 1) / 1e3


AIRY = special.jn_zeros(1, 1)[0] / math.pi  # 1.2197, the exact first-zero factor


def diff_arcsec(lam, D):
    return AIRY * lam / D / ARCSEC


# ------------------------------------------------------------ planets

def t_eq(d_au, albedo):
    absorbed = lambda T: LSUN_SB / (4 * math.pi * (d_au * AU) ** 2) * (1 - albedo) * math.pi - 4 * math.pi * SIGMA * T ** 4
    return root(absorbed, 10, 2000)


def density(M, R):
    return M / (4 / 3 * math.pi * R ** 3)


PLANETS = {  # mass kg, radius km (as quoted)
    'Mercury': (3.301e23, 2439.7), 'Venus': (4.867e24, 6051.8), 'Earth': (5.972e24, 6371), 'Mars': (6.417e23, 3389.5),
    'Jupiter': (1.898e27, 69911), 'Saturn': (5.683e26, 58232), 'Uranus': (8.681e25, 25362), 'Neptune': (1.024e26, 24622),
}


def remaining(t, half):
    return math.exp(-math.log(2) / half * t)


# ------------------------------------------------------------ stars

def parallax_pc(p_arcsec):
    return AU / math.tan(p_arcsec * ARCSEC) / PC


def dist_from_mags(m, M):
    """Distance (pc) at which a star of absolute magnitude M has flux ratio 10^(−0.4(m−M)) of its 10 pc flux."""
    ratio = 10 ** (-0.4 * (m - M))
    return 10 / math.sqrt(ratio)


def radius_rsun(L_lsun, T):
    return math.sqrt(L_lsun * LSUN_SB / (4 * math.pi * SIGMA * T ** 4)) / RSUN


def lum_lsun(R_rsun, T):
    return 4 * math.pi * (R_rsun * RSUN) ** 2 * SIGMA * T ** 4 / LSUN_SB


def binary_mass(a_au, P_yr):
    return 4 * math.pi ** 2 * (a_au * AU) ** 3 / (G * (P_yr * YEAR * (period_si(AU, MSUN) / YEAR)) ** 2) / MSUN


def schwarzschild_km(M_msun):
    return 2 * G * M_msun * MSUN / C ** 2 / 1e3


LSUN = 3.828e26

# ------------------------------------------------------------ numeric answers

T1 = t_eq(1.0, 0.0)

MANUAL = [
    ('ast-u1-1-1', 'c0', period_years(1.524), 'Newton’s form in SI, ratio to Earth'),
    ('ast-u1-1-1', 'c1', math.sqrt(G * MSUN / AU) / 1e3, 'centripetal balance'),
    ('ast-u1-1-1', 'q0', root(lambda a: period_years(a) - 8, 1, 10), 'root of the SI period'),
    ('ast-u1-1-1', 'q1', period_years((0.5 + 35.5) / 2), 'SI period of the ellipse'),
    ('ast-u1-1-1', 'q2', escape_speed(MEARTH, REARTH) / 1e3, 'work against gravity integrated'),
    ('ast-u1-1-2', 'c0', noon_altitude(41, 23.44), 'zenith–Sun vector angle'),
    ('ast-u1-1-2', 'c1', noon_altitude(41, -23.44), 'zenith–Sun vector angle'),
    ('ast-u1-1-2', 'q0', synodic(), 'root of the relative angle'),
    ('ast-u1-1-2', 'q1', math.sin(math.radians(noon_altitude(41, 23.44))) / math.sin(math.radians(noon_altitude(41, -23.44))), 'ratio of projected flux'),
    ('ast-u1-1-2', 'q2', math.degrees(2 * math.atan(1737 / 384400)), 'exact angular diameter'),
    ('ast-u2-2-1', 'c0', wien_peak(5772), 'maximum of Planck’s law'),
    ('ast-u2-2-1', 'c1', doppler_kms(656.28, 656.50), 'relativistic Doppler'),
    ('ast-u2-2-1', 'q0', planck_flux(10000) / planck_flux(5000), 'integrated Planck spectra'),
    ('ast-u2-2-1', 'q1', root(lambda T: wien_peak(T) - 290, 5000, 20000), 'root of the Planck maximum'),
    ('ast-u2-2-1', 'q2', photon_ev(500), 'hc/λ in SI'),
    ('ast-u2-2-2', 'c0', diff_arcsec(550e-9, 2.4), 'first Airy zero'),
    ('ast-u2-2-2', 'c1', (math.pi * 5 ** 2) / (math.pi * 0.0035 ** 2) / 1e6, 'ratio of areas'),
    ('ast-u2-2-2', 'q0', 1200 / 25, 'focal-length ratio'),
    ('ast-u2-2-2', 'q1', AIRY * 0.21 / ARCSEC / 1e3, 'first Airy zero'),
    ('ast-u2-2-2', 'q2', (math.pi * 4 ** 2) / (math.pi * 2 ** 2), 'ratio of areas'),
    ('ast-u3-3-1', 'c0', t_eq(1.0, 0.30), 'energy balance root'),
    ('ast-u3-3-1', 'c1', 1361 * (AU / (1.524 * AU)) ** 2, 'inverse-square flux'),
    ('ast-u3-3-1', 'q0', T1, 'energy balance root'),
    ('ast-u3-3-1', 'q1', t_eq(5.20, 0.34), 'energy balance root'),
    ('ast-u3-3-1', 'q2', density(MEARTH, REARTH), 'mass over volume'),
    ('ast-u3-3-2', 'c0', period_years(2.8), 'SI period'),
    ('ast-u3-3-2', 'c1', 2 * 17.8 - 0.586, 'ellipse geometry'),
    ('ast-u3-3-2', 'q0', remaining(4.5, 1.25), 'e^(−λt)'),
    ('ast-u3-3-2', 'q1', root(lambda t: remaining(t, 0.704) - 1 / 8, 0.1, 10), 'root of e^(−λt) = 1/8'),
    ('ast-u3-3-2', 'q2', root(lambda d: t_eq(d, 0.0) - 170, 1, 10), 'root of the energy balance'),
    ('ast-u4-4-1', 'c0', parallax_pc(0.1), 'AU / tan p'),
    ('ast-u4-4-1', 'c1', dist_from_mags(10, 0), 'inverse-square flux'),
    ('ast-u4-4-1', 'q0', 10 ** (0.4 * 5), 'definition of magnitudes'),
    ('ast-u4-4-1', 'q1', 5 + 2.5 * math.log10((100 / 10) ** -2), 'flux at 10 pc'),
    ('ast-u4-4-1', 'q2', parallax_pc(0.7685) * PC / (C * 365.25 * DAY), 'AU / tan p in light-years'),
    ('ast-u4-4-2', 'c0', radius_rsun(100, TSUN), 'L = 4πR²σT⁴ in SI'),
    ('ast-u4-4-2', 'c1', binary_mass(4, 2), 'Newton’s form in SI'),
    ('ast-u4-4-2', 'q0', lum_lsun(2, 2 * TSUN), 'L = 4πR²σT⁴ in SI'),
    ('ast-u4-4-2', 'q1', 1e3 * lum_lsun(0.01, 10000), 'L = 4πR²σT⁴ in SI'),
    ('ast-u4-4-2', 'q2', binary_mass(10, 10), 'Newton’s form in SI'),
    ('ast-u5-5-1', 'c0', LSUN / C ** 2 / 1e9, 'L/c²'),
    ('ast-u5-5-1', 'c1', 10 * 4 ** -2.5, 'fuel/burn rate scaling'),
    ('ast-u5-5-1', 'q0', 1e3 * (4 * 1.007825 - 4.002603) / (4 * 1.007825), 'atomic masses'),
    ('ast-u5-5-1', 'q1', 2 ** 3.5, 'mass–luminosity relation'),
    ('ast-u5-5-1', 'q2', 0.1 * 0.007 * MSUN * C ** 2 / LSUN / YEAR / 1e9, 'energy over power'),
    ('ast-u5-5-2', 'c0', schwarzschild_km(10), '2GM/c² in SI'),
    ('ast-u5-5-2', 'c1', density(1.4 * MSUN, 12e3) / 1e17, 'mass over volume'),
    ('ast-u5-5-2', 'q0', schwarzschild_km(1), '2GM/c² in SI'),
    ('ast-u5-5-2', 'q1', 1e3 * 30 * DAY * (0.4 * 10e3 ** 2) / (0.4 * 1e9 ** 2), 'L = Iω with I = 0.4MR²'),
    ('ast-u5-5-2', 'q2', escape_speed(1.4 * MSUN, 12e3) / C, 'work against gravity integrated'),
    ('ast-u6-6-1', 'c0', (2.3e5) ** 2 * 8.2 * KPC / G / MSUN / 1e11, 'v²R/G in SI'),
    ('ast-u6-6-1', 'c1', 2 * math.pi * 8.2 * KPC / 2.3e5 / YEAR / 1e6, 'circumference over speed'),
    ('ast-u6-6-1', 'q0', ((2.3e5) ** 2 * 16.4 * KPC / G) / ((2.3e5) ** 2 * 8.2 * KPC / G), 'ratio of enclosed masses'),
    ('ast-u6-6-1', 'q1', 4.6e9 * YEAR / (2 * math.pi * 8.2 * KPC / 2.3e5), 'age over orbit time'),
    ('ast-u6-6-1', 'q2', math.sqrt(G * ((2.3e5) ** 2 * 8.2 * KPC / G) / (16.4 * KPC)) / 1e3, 'Keplerian speed from the enclosed mass'),
    ('ast-u6-6-2', 'c0', 0.05 * C / 1e3 / 70, 'cz/H₀'),
    ('ast-u6-6-2', 'c1', MPC_KM / 70 / YEAR / 1e9, '1/H₀ in seconds'),
    ('ast-u6-6-2', 'q0', 70 * 50, 'H₀d'),
    ('ast-u6-6-2', 'q1', dist_from_mags(26, -4) / 1e6, 'inverse-square flux'),
    ('ast-u6-6-2', 'q2', 656.28 * (1 + 0.05), 'stretched wavelength'),
    ('ast-u7-7-1', 'c0', 100 * (math.pi * 71492 ** 2) / (math.pi * 695700 ** 2), 'ratio of disc areas'),
    ('ast-u7-7-1', 'c1', 1e6 * (math.pi * 6371 ** 2) / (math.pi * 695700 ** 2), 'ratio of disc areas'),
    ('ast-u7-7-1', 'q0', root(lambda R: (R * 6371 / 695700) ** 2 - 0.0025, 0.1, 30), 'root of the area ratio'),
    ('ast-u7-7-1', 'q1', 1.898e27 / (MSUN + 1.898e27) * math.sqrt(G * (MSUN + 1.898e27) / (5.204 * AU)), 'two-body reduced orbit'),
    ('ast-u7-7-1', 'q2', 100 * RSUN / AU, 'R⋆/a'),
    ('ast-u7-7-2', 'c0', root(lambda d: 0.25 / d ** 2 - 1, 0.01, 10), 'root of equal flux'),
    ('ast-u7-7-2', 'c1', period_years(0.5, 0.5), 'Newton’s form in SI'),
    ('ast-u7-7-2', 'q0', root(lambda d: 4 / d ** 2 - 1, 0.01, 10), 'root of equal flux'),
    ('ast-u7-7-2', 'q1', period_years(root(lambda d: 0.01 / d ** 2 - 1, 0.01, 10), 0.15) * 365.25, 'Newton’s form in SI'),
    ('ast-u7-7-2', 'q2', root(lambda T: (T / t_eq(1.0, 0.30)) ** 4 - 2, 100, 600), 'σT⁴ balance at twice the flux'),
]

PROSE = [
    ('1.1 Earth moves at about 29.8 km/s', 29.8, math.sqrt(G * MSUN / AU) / 1e3, 0.05),
    ('1.1 escape from Earth about 11.2 km/s', 11.2, escape_speed(MEARTH, REARTH) / 1e3, 0.05),
    ('1.1 Moon at 384 000 km moves at about 1 km/s', 1.0, math.sqrt(G * MEARTH / 3.844e8) / 1e3, 0.05),
    ('1.1 low orbits at about 7.7 km/s (400 km up)', 7.7, math.sqrt(G * MEARTH / (REARTH + 4e5)) / 1e3, 0.05),
    ('1.2 Istanbul: summer ground gets 2.2 × the noon power', 2.2, math.sin(math.radians(72.44)) / math.sin(math.radians(25.56)), 0.05),
    ('1.2 the Moon spans about half a degree', 0.5, math.degrees(2 * math.atan(1737 / 384400)), 0.05),
    ('1.2 the Sun spans about half a degree', 0.5, math.degrees(2 * math.atan(RSUN / AU)), 0.05),
    ('2.1 Sun peaks near 502 nm', 502, wien_peak(5772), 0.5),
    ('2.1 hydrogen line shift gives about 100.5 km/s', 100.5, doppler_kms(656.28, 656.50), 0.05),
    ('2.1 Stefan–Boltzmann σ from Planck integration (×10⁻⁸)', 5.670, planck_flux(5000) / 5000 ** 4 * 1e8, 0.001),
    ('2.2 a 10 m mirror collects about 2 × 10⁶ times an eye', 2.0, (10 / 0.007) ** 2 / 1e6, 0.05),
    ('2.2 the 1.22 factor (first Airy zero)', 1.22, AIRY, 0.0005),
    ('2.2 0.138″/D at 550 nm', 0.138, AIRY * 550e-9 / ARCSEC, 0.0005),
    ('3.1 about 278 K at 1 AU without reflection', 278, T1, 0.5),
    ('3.1 about 255 K with albedo 0.30', 255, t_eq(1, 0.3), 0.5),
    ('3.1 Earth about 33 K above equilibrium (288 K)', 33, 288 - t_eq(1, 0.3), 0.5),
    ('3.1 rocky planets 3.9 to 5.5 g/cm³ (lowest)', 3.9, min(density(m, r * 1e3) for k, (m, r) in PLANETS.items() if k in ('Mercury', 'Venus', 'Earth', 'Mars')) / 1e3, 0.05),
    ('3.1 rocky planets 3.9 to 5.5 g/cm³ (highest)', 5.5, max(density(m, r * 1e3) for k, (m, r) in PLANETS.items() if k in ('Mercury', 'Venus', 'Earth', 'Mars')) / 1e3, 0.05),
    ('3.1 giants 0.7 to 1.6 g/cm³ (lowest)', 0.7, min(density(m, r * 1e3) for k, (m, r) in PLANETS.items() if k in ('Jupiter', 'Saturn', 'Uranus', 'Neptune')) / 1e3, 0.05),
    ('3.1 giants 0.7 to 1.6 g/cm³ (highest)', 1.6, max(density(m, r * 1e3) for k, (m, r) in PLANETS.items() if k in ('Jupiter', 'Saturn', 'Uranus', 'Neptune')) / 1e3, 0.05),
    ('3.2 Halley swings out to about 35 AU', 35, 2 * 17.8 - 0.586, 0.05),
    ('4.1 Proxima at 1.30 pc', 1.30, parallax_pc(0.7685), 0.005),
    ('4.1 one magnitude is a factor of 2.512', 2.512, 100 ** 0.2, 0.0005),
    ('4.1 Sun at m = 6 from about 17 pc', 17, root(lambda d: 4.83 - 2.5 * math.log10((10 / d) ** 2) - 6, 1, 100), 0.2),
    ('4.1 a parsec is 3.26 light-years', 3.26, parallax_pc(1) * PC / (C * 365.25 * DAY), 0.005),
    ('4.1 Sirius vs Polaris, about 24 times', 24, 10 ** (0.4 * (1.98 + 1.46)), 0.5),
    ('4.2 a 3500 K, 1000 L☉ star is about 86 R☉', 86, radius_rsun(1000, 3500), 0.5),
    ('5.1 0.71 % of the mass is released', 0.71, 100 * (4 * 1.007825 - 4.002603) / (4 * 1.007825), 0.005),
    ('5.1 Sun lasts about 10 Gyr', 10, 0.1 * 0.007 * MSUN * C ** 2 / LSUN / YEAR / 1e9, 0.5),
    ('5.1 a 4 M☉ star lasts about 0.3 Gyr', 0.3, 10 * 4 ** -2.5, 0.02),
    ('5.2 R_s ≈ 2.95 km per solar mass', 2.95, schwarzschild_km(1), 0.005),
    ('5.2 escape about 0.59c from a 12 km neutron star', 0.59, escape_speed(1.4 * MSUN, 12e3) / C, 0.005),
    ('5.2 neutron star about 4 × 10¹⁷ kg/m³', 4, density(1.4 * MSUN, 12e3) / 1e17, 0.2),
    ('5.2 shrinking by 10⁵ shortens the period by 10¹⁰', 1e10, (1e5) ** 2, 0),
    ('6.1 about 10¹¹ M☉ inside the Sun’s orbit', 1.0, (2.3e5) ** 2 * 8.2 * KPC / G / MSUN / 1e11, 0.05),
    ('6.1 about 21 laps since the Sun formed', 21, 4.6e9 * YEAR / (2 * math.pi * 8.2 * KPC / 2.3e5), 0.5),
    ('6.2 z = 0.05 recedes at about 15 000 km/s', 15000, 0.05 * C / 1e3, 20),
    ('6.2 Hubble time about 14 Gyr', 14, MPC_KM / 70 / YEAR / 1e9, 0.1),
    ('6.2 a Hubble time of 977.8 Gyr / H₀ (bench)', 977.8, MPC_KM / YEAR / 1e9, 0.05),
    ('7.1 Jupiter dims the Sun by about 1 %', 1.0, 100 * (71492 / 695700) ** 2, 0.06),
    ('7.1 Earth dims the Sun by 84 ppm', 84, 1e6 * (6371 / 695700) ** 2, 0.5),
    ('7.1 Earth moves the Sun at about 9 cm/s', 9, 100 * MEARTH / MSUN * math.sqrt(G * MSUN / AU), 0.1),
    ('7.1 Jupiter’s wobble has a period of about 12 years', 12, period_years(5.204), 0.2),
    ('7.2 at 0.1 AU around 0.15 M☉ the year is about 30 days', 30, period_years(0.1, 0.15) * 365.25, 0.5),
    ('7.2 twice Earth’s flux gives about 303 K', 303, root(lambda T: (T / t_eq(1.0, 0.30)) ** 4 - 2, 100, 600), 0.5),
]

SOLVE = {
    ('ast-u1-1-1', 0): (23.934, root(lambda r: period_si(r * 1e3, MEARTH) / 3600 - 23.934, 7000, 60000)),
    ('ast-u1-1-2', 0): (50.0, root(lambda lat: noon_altitude(lat, 23.44) - 50, 0, 66)),
    ('ast-u2-2-1', 0): (400.0, root(lambda T: wien_peak(T) - 400, 3000, 20000)),
    ('ast-u2-2-2', 0): (0.1, root(lambda D: AIRY * 550e-9 / D / ARCSEC - 0.1, 0.1, 5)),
    ('ast-u3-3-1', 0): (273.0, root(lambda d: t_eq(d, 0.3) - 273, 0.3, 3)),
    ('ast-u3-3-2', 0): (0.5, root(lambda t: (1 - remaining(t, 1.25)) / remaining(t, 1.25) - 0.5, 0, 5)),
    ('ast-u4-4-1', 0): (6.0, root(lambda d: 4.83 - 2.5 * math.log10((10 / d) ** 2) - 6, 1, 100)),
    ('ast-u4-4-2', 0): (1000.0, radius_rsun(1000, 3500)),
    ('ast-u5-5-1', 0): (1.0, root(lambda M: 10 * M ** -2.5 - 1, 0.5, 10)),
    ('ast-u5-5-2', 0): (0.5, root(lambda R: escape_speed(1.4 * MSUN, R * 1e3) / C - 0.5, 5, 40)),
    ('ast-u6-6-1', 0): (2.0, root(lambda R: (2.3e5) ** 2 * R * KPC / G / MSUN / 1e11 - 2, 1, 40)),
    ('ast-u6-6-2', 0): (13.8, root(lambda H0: MPC_KM / H0 / YEAR / 1e9 - 13.8, 40, 100)),
    ('ast-u7-7-1', 0): (1000.0, root(lambda R: 1e6 * (math.pi * (R * 6371) ** 2) / (math.pi * 695700 ** 2) - 1000, 0.5, 15)),
    ('ast-u7-7-2', 0): (1.0, root(lambda d: 0.04 / d ** 2 - 1, 0.05, 1)),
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

def first_number(s):
    t = s.replace('−', '-').replace('\u202f', '')
    t = re.sub(r'(?<=\d) (?=\d{3})', '', t)
    return float(re.search(r'-?\d+(?:\.\d+)?', t).group())


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def sort_by(tid, decide, note):
        for name, b in L[(tid, 1)]['items']:
            got = decide(name)
            record(tid, f'sort: {name}', got == b, f'{note} gives bin {got}')

    order_is('ast-u1-1-1', lambda s: math.sqrt(G * MSUN / (float(s.split('(')[1].split(' AU')[0]) * AU)), 'circular speed')
    elong = {'New moon': 0, 'Waxing crescent': 45, 'First quarter': 90, 'Waxing gibbous': 135, 'Full moon': 180}
    order_is('ast-u1-1-2', lambda s: lit_fraction(elong[s]), 'lit fraction of a sphere')
    order_is('ast-u2-2-1', lambda s: -wien_peak(first_number(s)), 'minus Planck peak')
    order_is('ast-u2-2-2', lambda s: -photon_ev(first_number(s.split('(')[1]) * {'nm': 1, 'μm': 1e3, 'cm': 1e7}[s.split(')')[0].split(' ')[-1]]), 'minus photon energy')
    sort_by('ast-u3-3-1', lambda n: 0 if density(PLANETS[n][0], PLANETS[n][1] * 1e3) > 2500 else 1, 'density from the mass and radius table')
    regions = {'Mercury': 0.387, 'The main asteroid belt': 2.7, 'Jupiter': 5.2, 'The Kuiper belt': 40, 'The Oort cloud': 1e4}
    steps = L[('ast-u3-3-2', 1)]['steps']
    vals = [regions[s] for s in steps]
    reason('ast-u3-3-2', 'order of 5 regions by typical distance', all(vals[i] > vals[i - 1] for i in range(1, 5)), f'stated typical distances {vals} AU')
    order_is('ast-u4-4-1', lambda s: -10 ** (-0.4 * first_number(s)), 'minus flux')

    def rad(n):
        L_ = first_number(n.split('L = ')[1])
        T = first_number(n.split('T = ')[1])
        return 0 if radius_rsun(L_, T) > 1 else 1
    sort_by('ast-u4-4-2', rad, 'radius from L = 4πR²σT⁴')
    order_is('ast-u5-5-1', lambda s: 10 * first_number(s) ** -2.5, 'lifetime')
    dens = {
        'A red giant of 1 M☉ and 100 R☉': density(MSUN, 100 * RSUN),
        'Jupiter': density(1.898e27, 69911e3),
        'The Sun': density(MSUN, RSUN),
        'A white dwarf of 0.6 M☉ with Earth’s radius': density(0.6 * MSUN, REARTH),
        'A neutron star of 1.4 M☉ and radius 12 km': density(1.4 * MSUN, 12e3),
    }
    order_is('ast-u5-5-2', lambda s: dens[s], 'mean density')
    for name, b in L[('ast-u6-6-1', 1)]['items']:
        pop = 0 if any(k in name for k in ('Young', 'The Sun', 'Open', 'forming')) else 1
        reason('ast-u6-6-1', f'sort: {name}', pop == b)
    order_is('ast-u6-6-2', lambda s: dist_from_mags(first_number(s), -19.3), 'distance from flux')
    order_is('ast-u7-7-1', lambda s: (first_number(s.split('(')[1]) / 695700) ** 2, 'transit depth')
    order_is('ast-u7-7-2', lambda s: root(lambda d: first_number(s) / d ** 2 - 1, 1e-3, 100), 'root of equal flux')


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


def transit_py(rE, points=400, nin=120, noise=300, seed=1995):
    rnd = park_miller(seed + js_round(rE * 100))
    g = gauss(rnd)
    depth = (rE * 6371 / 695700) ** 2
    start = (points - nin) / 2
    fin, fout = [], []
    for i in range(points):
        inside = start <= i < start + nin
        f = 1 - (depth if inside else 0) + 1e-6 * noise * g()
        (fin if inside else fout).append(f)
    mo, mi = sum(fout) / len(fout), sum(fin) / len(fin)
    return 1e6 * (mo - mi) / mo, np.std(fout, ddof=1) * 1e6, 1e6 * depth


def parallax_py(d, n=25, sigma=1.0, seed=1838):
    rnd = park_miller(seed + d)
    g = gauss(rnd)
    s = sum(1000 / d + sigma * g() for _ in range(n))
    return s / n


def hubble_py(dmax, n=30, H0=70, vpec=300, derr=0.1, seed=1929):
    rnd = park_miller(seed + dmax)
    g = gauss(rnd)
    x, y = [], []
    for i in range(n):
        d = dmax / 10 + (dmax - dmax / 10) * i / (n - 1)
        v = H0 * d + vpec * g()
        x.append(d * (1 + derr * g()))
        y.append(v)
    x, y = np.array(x), np.array(y)
    slope, *_ = np.linalg.lstsq(x[:, None], y, rcond=None)
    return float(slope[0])


def practical_checks(P):
    for r in P['transit']:
        dep, sd, true = transit_py(r['x'])
        record('transit', f"R = {r['x']} R⊕: Python rebuild matches", math.isclose(dep, r['depth'], rel_tol=1e-9, abs_tol=1e-9), f'{dep:.6f} vs {r["depth"]:.6f}')
        record('transit', f"R = {r['x']} R⊕: noise of out-of-transit readings near 300 ppm", abs(sd - 300) < 30, f'{sd:.1f} ppm')
        record('transit', f"R = {r['x']} R⊕: depth within 4 errors of (R_p/R⋆)²", abs(dep - true) < 4 * r['err'], f'{dep:.1f} vs {true:.1f} ± {r["err"]:.1f}')
        record('transit', f"R = {r['x']} R⊕: radius from √depth", abs(math.sqrt(max(dep, 0) / 1e6) * 695700 / 6371 - r['radius']) < 1e-9, f'{r["radius"]:.4f}')
    record('transit', 'error of a difference of means = 300√(1/120 + 1/280)', abs(P['transit'][0]['err'] - 300 * math.sqrt(1 / 120 + 1 / 280)) < 1e-9, f'{P["transit"][0]["err"]:.3f}')
    record('transit', 'an Earth is a weak (<5σ) detection, a Jupiter a strong one', P['transit'][0]['signif'] < 5 and P['transit'][3]['signif'] > 100, f'{P["transit"][0]["signif"]:.2f}σ, {P["transit"][3]["signif"]:.0f}σ')
    for r in P['parallax']:
        p = parallax_py(r['d'])
        record('parallax', f"d = {r['d']} pc: Python rebuild matches", math.isclose(p, r['pHat'], rel_tol=1e-9), f'{p:.6f} vs {r["pHat"]:.6f}')
        record('parallax', f"d = {r['d']} pc: mean parallax within 4 errors of the truth", abs(p - 1000 / r['d']) < 4 * 0.2, f'{p:.3f} vs {1000 / r["d"]:.3f}')
        record('parallax', f"d = {r['d']} pc: distance = 1000/p", abs(1000 / p - r['dist']) < 1e-9 * r['dist'], f'{r["dist"]:.2f}')
    record('parallax', 'relative error grows roughly in proportion to distance', P['parallax'][3]['relErr'] > 50 * P['parallax'][0]['relErr'], f'{[round(r["relErr"], 2) for r in P["parallax"]]}')
    for r in P['hubble']:
        h = hubble_py(r['d'])
        record('hubble', f"to {r['d']} Mpc: Python least-squares slope matches", math.isclose(h, r['H'], rel_tol=1e-9), f'{h:.6f} vs {r["H"]:.6f}')
        record('hubble', f"to {r['d']} Mpc: within 4 errors (plus 1 for the distance-error bias) of 70", abs(h - 70) < 4 * r['err'] + 1, f'{h:.2f} ± {r["err"]:.2f}')
        record('hubble', f"to {r['d']} Mpc: Hubble time 977.8/H", abs(977.8 / h - r['age']) < 1e-9, f'{r["age"]:.3f}')
    record('hubble', 'the 300 Mpc sample is at least five times more precise than the 10 Mpc one', P['hubble'][3]['err'] < P['hubble'][0]['err'] / 5, f'{P["hubble"][0]["err"]:.2f} vs {P["hubble"][3]["err"]:.2f}')
    bias = 1 / (1 + 0.1 ** 2)
    record('hubble', 'distance-error bias in the assumptions (about 1 %)', abs((1 - bias) * 100 - 1) < 0.05, f'{(1 - bias) * 100:.2f} %')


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
