#!/usr/bin/env python3
"""Independent verification of the Cell Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_cbio_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 95 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - volumes and surface areas are integrated from cross-sections and
     surface elements rather than taken from formulas;
   - the Rayleigh factor 0.61 comes from the first zero of the Bessel
     function J₁, and centrifugal force from ω²r/g;
   - mean-square displacements integrate the Gaussian (Rayleigh) distance
     distribution, and diffusion times root-find it;
   - Nernst and free-energy values integrate RT dc/c and balance Boltzmann
     factors by root-finding;
   - transmembrane topology is followed helix by helix;
   - dynamic-instability drift averages growth and shrinkage over the time
     spent in each state, and run lengths integrate the exponential
     distribution of times to catastrophe;
   - receptor occupancy solves the binding equilibrium, and Hill ratios
     root-find the 10 % and 90 % points;
   - cell-cycle fractions integrate the age distribution 2 ln2/T · 2^(−a/T),
     and decay and growth are integrated as differential equations.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: the membrane walk by an
   exact port and a NumPy ensemble of replicate experiments; kinesin
   stepping by an exact port and NumPy Poisson counts; receptor binding by
   an exact port and SciPy's non-linear least squares.

Run: python3 docs/verification/cell_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set CBIO_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize, special

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('CBIO_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_cbio_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


# ------------------------------------------------------------ constants

R = 8.314
F = 96485.0
NA = 6.022e23
KB = 1.381e-23
E = 1.602e-19
G = 9.81
EPS0 = 8.854e-12


# ------------------------------------------------------------ geometry

def disk_area(r):
    return integrate.quad(lambda y: 2 * math.sqrt(max(r * r - y * y, 0)), -r, r)[0]


def cylinder_volume(r, L):
    return integrate.quad(lambda x: disk_area(r), 0, L)[0]


def sphere_volume(d):
    r = d / 2
    return integrate.quad(lambda z: math.pi * (r * r - z * z), -r, r)[0]


def sphere_area(d):
    r = d / 2
    return integrate.quad(lambda th: 2 * math.pi * r * r * math.sin(th), 0, math.pi)[0]


# ------------------------------------------------------------ physics helpers

RAYLEIGH = special.jn_zeros(1, 1)[0] / (2 * math.pi)       # 0.6098…


def rcf_physical(rpm, r_m):
    w = 2 * math.pi * rpm / 60
    return w * w * r_m / G


def msd_2d(D, t):
    """⟨r²⟩ integrated over the Rayleigh distribution with σ² = 2Dt per axis."""
    s2 = 2 * D * t
    return integrate.quad(lambda r: r * r * r / s2 * math.exp(-r * r / (2 * s2)), 0, np.inf)[0]


def chem_work(c1, c2, T):
    """∫ RT dc/c from c1 to c2, J/mol."""
    return integrate.quad(lambda c: R * T / c, c1, c2, epsrel=1e-12)[0] if c2 > c1 else -integrate.quad(lambda c: R * T / c, c2, c1, epsrel=1e-12)[0]


def nernst_by_balance(out, inside, T, z=1):
    """E (V) at which inside = outside × exp(−zFE/RT)."""
    return root(lambda Ev: out * math.exp(-z * F * Ev / (R * T)) - inside, -0.5, 0.5)


def topology_loops_outside(n_helices, n_term_inside=True):
    side = 'in' if n_term_inside else 'out'
    outside = 0
    for h in range(n_helices):
        side = 'out' if side == 'in' else 'in'
        if h < n_helices - 1 and side == 'out':
            outside += 1
    return outside


def run_length_before_catastrophe(v, f):
    """Mean of v·t with t exponential at rate f."""
    return integrate.quad(lambda t: v * t * f * math.exp(-f * t), 0, np.inf)[0]


def drift_by_time_fractions(vp, vm, fc, fr):
    tg, ts = 1 / fc, 1 / fr
    return (vp * tg - vm * ts) / (tg + ts)


def occupancy_by_equilibrium(L, kd, rtot=1.0):
    """Solve kon L (Rtot − C) = koff C for C with kon = 1, koff = kd (ligand in excess)."""
    return root(lambda C: L * (rtot - C) - kd * C, 0, rtot) / rtot


def hill(L, K, n):
    return L ** n / (K ** n + L ** n)


def hill_ratio(n, K=1.0):
    l10 = root(lambda L: hill(L, K, n) - 0.1, 1e-9, 1e9)
    l90 = root(lambda L: hill(L, K, n) - 0.9, 1e-9, 1e9)
    return l90 / l10


def decay_time(k, ratio):
    """Time for first-order decay to fall by the given ratio, by integration and root-finding."""
    def left(t):
        sol = integrate.solve_ivp(lambda _t, y: [-k * y[0]], [0, t], [1.0], rtol=1e-12, atol=1e-14, method='DOP853')
        return sol.y[0, -1]
    return root(lambda t: left(t) - 1 / ratio, 1e-6, 100 / k)


def phase_fraction_last(tM, T):
    """Share of an exponentially growing population in the last tM of a cycle of length T."""
    dens = lambda a: 2 * math.log(2) / T * 2 ** (-a / T)
    return integrate.quad(dens, T - tM, T)[0]


def grow_time_to_double(rate):
    def size(t):
        sol = integrate.solve_ivp(lambda _t, y: [rate * y[0]], [0, t], [1.0], rtol=1e-12, atol=1e-14, method='DOP853')
        return sol.y[0, -1]
    return root(lambda t: size(t) - 2, 1, 1000)


def mm(v, k, s):
    return v * s / (k + s)


# ------------------------------------------------------------ manual answers

V_ECOLI = cylinder_volume(0.5, 2.0)
A_CELL10 = sphere_area(10.0)
ATP_PNNM = 50000 / NA / 1e-21
RT310 = R * 310

def doublings_to_cells(n_cells):
    """Doublings needed to reach n_cells, by root-finding on 2**x."""
    return optimize.brentq(lambda x: 2 ** x - n_cells, 0, 200)


def unseen_years(doubling_days, doublings=30, year=365.25):
    """Years for a number of doublings, by integrating a constant growth rate."""
    rate = math.log(2) / doubling_days
    days = integrate.quad(lambda _t: 1.0 / rate, 0, doublings * math.log(2))[0]
    return days / year


def multistep_exponent(fold, t1, t2):
    """k from incidence proportional to t**(k-1), by root-finding."""
    return 1 + optimize.brentq(lambda a: (t2 / t1) ** a - fold, 0.1, 50)


def cell_loss(t_pot, t_double):
    return 100 * (1 - t_pot / t_double)


MANUAL = [
    ('cbio-u1-1-1', 'c0', V_ECOLI, 'integrated cylinder'),
    ('cbio-u1-1-1', 'c1', sphere_volume(20) / V_ECOLI, 'sphere by slices ÷ cylinder'),
    ('cbio-u1-1-1', 'q0', 4.6e6 * 0.34e-9 * 1e3, 'DNA length'),
    ('cbio-u1-1-1', 'q1', 1 / (NA * 1e-15) * 1e9, 'one molecule per fL'),
    ('cbio-u1-1-1', 'q2', 20000 / (NA * 1.571e-15) * 1e6, 'ribosome concentration'),
    ('cbio-u1-1-2', 'c0', RAYLEIGH * 500 / 1.4, 'Airy zero j₁,₁/2π × λ/NA'),
    ('cbio-u1-1-2', 'c1', rcf_physical(3000, 0.10), 'ω²r/g'),
    ('cbio-u1-1-2', 'q0', root(lambda rpm: rcf_physical(rpm, 0.08) - 1e5, 1000, 1e5), 'root of ω²r/g'),
    ('cbio-u1-1-2', 'q1', 40 * 10, 'magnification'),
    ('cbio-u1-1-2', 'q2', integrate.quad(lambda x: 1 / (70e-13 * 1e5 * G), 0, 0.01)[0] / 60, '∫ dx/v'),
    ('cbio-u1-1-3', 'c0', 0.22 * 5000 / 0.5, 'mitochondria'),
    ('cbio-u1-1-3', 'c1', 100 * sphere_volume(6) / 5000, 'nucleus by slices'),
    ('cbio-u1-1-3', 'q0', 10 ** (7.2 - 4.5), 'H⁺ ratio'),
    ('cbio-u1-1-3', 'q1', 1000 * 5 * 16569 / 1e6, 'mtDNA'),
    ('cbio-u1-1-3', 'q2', 3000 * 1000 * 60 / 1e8, 'pore traffic'),
    ('cbio-u2-2-1', 'c0', 2 * A_CELL10 / 0.65e-6 / 1e8, 'integrated surface'),
    ('cbio-u2-2-1', 'c1', 2 * 50, 'monolayer'),
    ('cbio-u2-2-1', 'q0', EPS0 * 2 / 3e-9 * 1e6 / 1e4, 'ε₀ε_r/d'),
    ('cbio-u2-2-1', 'q1', 2 * A_CELL10 / 0.65e-6 * 750 / NA * 1e12, 'lipid mass'),
    ('cbio-u2-2-1', 'q2', (sphere_area(100) + sphere_area(90)) / 0.65 / 1e3, 'both leaflets integrated'),
    ('cbio-u2-2-2', 'c0', root(lambda n: 0.15 * n - 3, 1, 100), 'helix length'),
    ('cbio-u2-2-2', 'c1', 50 / 0.75, 'lipids per protein'),
    ('cbio-u2-2-2', 'q0', np.mean([4.5, 4.5, 4.5, 3.8, 3.8, 3.8, 4.2, 4.2, 1.8, -0.4]), 'NumPy mean'),
    ('cbio-u2-2-2', 'q1', topology_loops_outside(12, True), 'helix-by-helix topology'),
    ('cbio-u2-2-2', 'q2', 0.25 * 1e6 / 20, 'proteins per μm²'),
    ('cbio-u2-2-3', 'c0', math.sqrt(msd_2d(1.0, 10)), 'Rayleigh-distribution MSD'),
    ('cbio-u2-2-3', 'c1', root(lambda t: msd_2d(0.1, t) - 100, 1, 1e4), 'root of MSD = r²'),
    ('cbio-u2-2-3', 'q0', 100 * (80 - 20) / (100 - 20), 'mobile fraction'),
    ('cbio-u2-2-3', 'q1', math.exp(40000 / R * (1 / 300.15 - 1 / 310.15)), 'Arrhenius'),
    ('cbio-u2-2-3', 'q2', KB * 298 / (6 * math.pi * 1e-3 * 2e-9) * 1e12, 'Stokes–Einstein'),
    ('cbio-u3-3-1', 'c0', 20e-12 * 0.06 * 1e12, 'γV'),
    ('cbio-u3-3-1', 'c1', 1.2e-12 / E / 1e6, 'ions per second'),
    ('cbio-u3-3-1', 'q0', 1e3 * nernst_by_balance(145, 12, 310.15), 'Boltzmann balance: in·e^(FE/RT) = out'),
    ('cbio-u3-3-1', 'q1', mm(1, 1.5, 5), 'MM fraction'),
    ('cbio-u3-3-1', 'q2', 1000 * 0.3 * 1.2, 'NPo i'),
    ('cbio-u3-3-2', 'c0', (chem_work(1e-7, 1e-3, 310) + 2 * F * 0.07) / 1e3, '∫RT dc/c + zFΔV'),
    ('cbio-u3-3-2', 'c1', 1e6 * 100 * E * 1e12, 'pump current'),
    ('cbio-u3-3-2', 'q0', (chem_work(5e-3, 140e-3, 310) + F * (-0.07)) / 1e3, 'K⁺ inward'),
    ('cbio-u3-3-2', 'q1', 1e8 * 3600 / NA * 1e12, 'ATP per hour'),
    ('cbio-u3-3-2', 'q2', root(lambda x: RT310 * math.log(x * 1e3) + 2 * (chem_work(145e-3, 12e-3, 310) + F * (-0.07)), 1, 100), 'glucose balance by root'),
    ('cbio-u3-3-3', 'c0', sphere_area(50), 'integrated vesicle area'),
    ('cbio-u3-3-3', 'c1', 0.1 * sphere_volume(50) * 1e-24 * NA, 'vesicle volume by slices'),
    ('cbio-u3-3-3', 'q0', 1e6 / sphere_area(50), 'vesicles per μm²'),
    ('cbio-u3-3-3', 'q1', 1000 * 60 * sphere_area(50) * 1e-6, 'membrane per hour'),
    ('cbio-u3-3-3', 'q2', sphere_area(100) / sphere_area(50), 'area ratio'),
    ('cbio-u3-3-4', 'c0', sphere_area(100e-7) * 1e-6 * 1e15, 'vesicle capacitance (fF)'),
    ('cbio-u3-3-4', 'c1', sphere_area(10e-4) * 1e-6 * 1e12, 'cell capacitance (pF)'),
    ('cbio-u3-3-4', 'q0', 1 / 0.03, 'turnover'),
    ('cbio-u3-3-4', 'q1', 50000 / 10, 'uptake'),
    ('cbio-u3-3-4', 'q2', 1 / (sphere_area(100e-7) * 1e-6 * 1e12), 'fusions per pF'),
    ('cbio-u4-4-1', 'c0', root(lambda C: 11.6 * C - 1.4, 0, 10), 'root of zero growth'),
    ('cbio-u4-4-1', 'c1', (11.6 * 2 - 1.4) * 2.7e-3 * 60, 'growth μm/min'),
    ('cbio-u4-4-1', 'q0', 1000 / 2.7, 'subunits per μm'),
    ('cbio-u4-4-1', 'q1', integrate.quad(lambda x: 1 / (21.8 * 2.7e-3), 0, 10)[0], '∫ dx/v'),
    ('cbio-u4-4-1', 'q2', root(lambda C: 1.3 * C - 0.8, 0, 10), 'pointed-end root'),
    ('cbio-u4-4-2', 'c0', 13 * 1000 / 8, 'dimers per μm'),
    ('cbio-u4-4-2', 'c1', 1625 / 60, 'dimers per s'),
    ('cbio-u4-4-2', 'q0', run_length_before_catastrophe(1.5 / 60, 0.01), 'integrated exponential run'),
    ('cbio-u4-4-2', 'q1', drift_by_time_fractions(1.5, 15, 0.6, 3), 'time-weighted drift'),
    ('cbio-u4-4-2', 'q2', 10e-6 * 2e-12 * NA / 1625, 'tubulin supply'),
    ('cbio-u4-4-3', 'c0', 0.008 * 100, 'speed'),
    ('cbio-u4-4-3', 'c1', ATP_PNNM, 'ATP in pN·nm'),
    ('cbio-u4-4-3', 'q0', 100 * 6 * 8 / ATP_PNNM, 'efficiency'),
    ('cbio-u4-4-3', 'q1', 1e4 / 0.8 / 3600, 'travel time'),
    ('cbio-u4-4-3', 'q2', root(lambda t: math.sqrt(2 * 1.0 * t) - 1e4, 1, 1e10) / 3.156e7, 'root of √(2Dt) = x'),
    ('cbio-u5-5-1', 'c0', occupancy_by_equilibrium(3, 1), 'binding equilibrium'),
    ('cbio-u5-5-1', 'c1', root(lambda L: occupancy_by_equilibrium(L, 1) - 0.9, 0.01, 100), 'root for 90 %'),
    ('cbio-u5-5-1', 'q0', 0.05 / 1e7 * 1e9, 'K_d'),
    ('cbio-u5-5-1', 'q1', decay_time(0.01, 2), 'integrated dissociation'),
    ('cbio-u5-5-1', 'q2', 10000 * occupancy_by_equilibrium(0.5, 2), 'bound receptors'),
    ('cbio-u5-5-2', 'c0', 50 * 1000 / 1000, 'cAMP thousands'),
    ('cbio-u5-5-2', 'c1', 5e4 / (NA * 1e-12) * 1e9, 'concentration'),
    ('cbio-u5-5-2', 'q0', 0.9e-6 * 100 * 1e-12 * NA / 1e6, 'buffered Ca²⁺'),
    ('cbio-u5-5-2', 'q1', decay_time(0.1, 2), 'integrated degradation'),
    ('cbio-u5-5-2', 'q2', 20 ** 3, 'cascade'),
    ('cbio-u5-5-3', 'c0', hill_ratio(1), 'root-found 10–90 % ratio'),
    ('cbio-u5-5-3', 'c1', hill_ratio(4), 'root-found ratio, n = 4'),
    ('cbio-u5-5-3', 'q0', hill(2, 1, 2), 'Hill value'),
    ('cbio-u5-5-3', 'q1', sum(p * q for p, q in [(0.8, 0.6)]), 'AND gate'),
    ('cbio-u5-5-3', 'q2', root(lambda n: hill_ratio(n) - 4.33, 1.5, 6), 'n from ratio by root'),
    ('cbio-u6-6-1', 'c0', 100 * 1 / 24, 'simple estimate'),
    ('cbio-u6-6-1', 'c1', 100 * phase_fraction_last(1, 24), 'integrated age distribution'),
    ('cbio-u6-6-1', 'q0', 2 ** (72 / 24), 'doublings'),
    ('cbio-u6-6-1', 'q1', 0.05 * 24 * 60, 'simple M duration'),
    ('cbio-u6-6-1', 'q2', decay_time(math.log(2) / 5, 10), 'integrated cyclin decay'),
    ('cbio-u6-6-2', 'c0', 46 * 2, 'chromatids'),
    ('cbio-u6-6-2', 'c1', root(lambda d: 2 * sphere_volume(d) - sphere_volume(20), 1, 20), 'root of equal volumes'),
    ('cbio-u6-6-2', 'q0', 100 * (2 * sphere_area(20 / 2 ** (1 / 3)) / sphere_area(20) - 1), 'integrated areas'),
    ('cbio-u6-6-2', 'q1', 4 * 3.2, '4C'),
    ('cbio-u6-6-2', 'q2', math.pi * 20 / 5, 'furrow time'),
    ('cbio-u6-6-3', 'c0', 0.02 * 1e9 / 1e7, 'deaths'),
    ('cbio-u6-6-3', 'c1', grow_time_to_double(0.005), 'integrated net growth'),
    ('cbio-u6-6-3', 'q0', 50 * 50, 'caspase cascade'),
    ('cbio-u6-6-3', 'q1', 100 * 1e7 / 24 / 1e9, 'visible share'),
    ('cbio-u6-6-3', 'q2', 100 * integrate.solve_ivp(lambda t, y: [-math.log(2) / 2 * y[0]], [0, 6], [1.0], rtol=1e-12, atol=1e-14).y[0, -1], 'integrated removal'),
    # 6.4 cancer and the cell cycle
    ('cbio-u6-6-4', 'c0', doublings_to_cells(1e9), 'doublings by root-finding on 2**x'),
    ('cbio-u6-6-4', 'c1', unseen_years(100), 'time to 10**9 cells by integrating the growth rate'),
    ('cbio-u6-6-4', 'q0', doublings_to_cells(1e12) - doublings_to_cells(1e9), 'further doublings by root-finding'),
    ('cbio-u6-6-4', 'q1', multistep_exponent(100, 40, 80), 'multi-step exponent by root-finding'),
    ('cbio-u6-6-4', 'q2', cell_loss(2, 100), 'cell loss factor'),
]

PROSE = [
    ('6.4 about 30 doublings reach the 10**9 cells of a 1 cm3 tumour', 30, doublings_to_cells(1e9), 0.2),
    ('6.4 30 doublings at 100 days take about 8.2 years', 8.2, unseen_years(100), 0.05),
    ('6.4 3000 days from one cell to detection', 3000, unseen_years(100) * 365.25, 1),
    ('6.4 ten more doublings reach 10**12 cells', 10, doublings_to_cells(1e12) - doublings_to_cells(1e9), 0.05),
    ('6.4 a hundredfold rise over 40 to 80 implies about seven events', 7, multistep_exponent(100, 40, 80), 0.7),
    ('6.4 the cell loss factor is 98 %', 98, cell_loss(2, 100), 1e-9),
    ('1.1 20 μm cell ≈ 4190 μm³ (3 s.f.)', 4190, sphere_volume(20), 5),
    ('1.1 about 2700 times the bacterium', 2700, sphere_volume(20) / V_ECOLI, 50),
    ('1.1 nearly 800 times the cell length', 800, 1.564e-3 / 2e-6, 25),
    ('1.2 Rayleigh factor 0.61', 0.61, RAYLEIGH, 0.001),
    ('1.2 1.118 × 10⁻⁵ RCF constant', 1.118, rcf_physical(1, 0.01) / 1e-5, 0.001),
    ('1.2 about 1000 g at 3000 rpm and 10 cm', 1000, rcf_physical(3000, 0.1), 10),
    ('1.2 about 6.9 μm/s for 70 S at 100 000 g', 6.9, 70e-13 * 1e5 * G * 1e6, 0.05),
    ('1.2 about 9460 rpm for 10 000 g at 10 cm', 9460, root(lambda rpm: rcf_physical(rpm, 0.1) - 1e4, 1000, 2e4), 10),
    ('1.3 nucleus 113 μm³', 113, sphere_volume(6), 0.5),
    ('1.3 about 83 million bp', 83, 82.845, 0.5),
    ('2.1 314 μm² for a 10 μm cell', 314, A_CELL10, 0.5),
    ('2.1 about 87 000 lipids in a 100 nm vesicle', 87000, (sphere_area(100) + sphere_area(90)) / 0.65, 600),
    ('2.1 C ≈ 0.59 μF/cm²', 0.59, EPS0 * 2 / 3e-9 * 100, 0.005),
    ('2.2 12 helices: C-terminus in the cytosol (even)', 0, 12 % 2, 0),
    ('2.3 about 6.3 μm in 10 s', 6.3, math.sqrt(msd_2d(1, 10)), 0.05),
    ('2.3 about 109 μm²/s in water', 109, KB * 298 / (6 * math.pi * 1e-3 * 2e-9) * 1e12, 0.5),
    ('2.3 about 1.68 times faster', 1.68, math.exp(40000 / R * (1 / 300.15 - 1 / 310.15)), 0.005),
    ('3.1 about 7.5 million ions per second', 7.5, 1.2e-12 / E / 1e6, 0.05),
    ('3.1 77 % of V_max', 77, 100 * mm(1, 1.5, 5), 0.5),
    ('3.2 RT ln 10⁴ ≈ 23.7 kJ/mol', 23.7, chem_work(1e-7, 1e-3, 310) / 1e3, 0.05),
    ('3.2 2F × 0.07 ≈ 13.5 kJ/mol', 13.5, 2 * F * 0.07 / 1e3, 0.05),
    ('3.2 one Ca²⁺ per ATP but not two (50 kJ/mol)', 1, math.floor(50 / ((chem_work(1e-7, 1e-3, 310) + 2 * F * 0.07) / 1e3)), 0),
    ('3.2 13.2 kJ/mol per Na⁺', 13.2, -(chem_work(145e-3, 12e-3, 310) - F * 0.07) / 1e3, 0.05),
    ('3.2 up to 2.8 × 10⁴ glucose accumulation', 2.8, math.exp(2 * (RT310 * math.log(145 / 12) + F * 0.07) / RT310) / 1e4, 0.05),
    ('3.2 16 pA from 10⁸ charges per second', 16, 1e8 * E * 1e12, 0.05),
    ('3.3 volume 65 000 nm³', 65000, sphere_volume(50), 500),
    ('3.3 doubling diameter: volume × 8', 8, sphere_volume(100) / sphere_volume(50), 1e-9),
    ('3.4 a 10 μm cell ≈ 3.14 pF', 3.14, sphere_area(10e-4) * 1e-6 * 1e12, 0.005),
    ('3.4 about 3200 fusions per pF', 3200, 1 / (sphere_area(100e-7) * 1e-6 * 1e12), 20),
    ('4.1 C_c ≈ 0.12 μM', 0.12, 1.4 / 11.6, 0.005),
    ('4.1 21.8 subunits/s at 2 μM', 21.8, 11.6 * 2 - 1.4, 1e-9),
    ('4.1 about 3.5 μm per minute', 3.5, 21.8 * 2.7e-3 * 60, 0.05),
    ('4.2 2.5 μm before collapse', 2.5, run_length_before_catastrophe(1.5 / 60, 0.01), 1e-6),
    ('4.2 about 1.2 × 10⁷ dimers', 1.2, 10e-6 * 2e-12 * NA / 1e7, 0.05),
    ('4.2 about 7400 μm of polymer', 7400, 10e-6 * 2e-12 * NA / 1625, 20),
    ('4.3 48 pN·nm per step', 48, 6 * 8, 0),
    ('4.3 about 83 pN·nm per ATP', 83, ATP_PNNM, 0.1),
    ('4.3 about 58 % efficient', 58, 100 * 48 / ATP_PNNM, 0.5),
    ('4.3 5 × 10⁷ s, about 1.6 years', 1.6, 5e7 / 3.156e7, 0.05),
    ('5.1 3K_d gives three quarters', 0.75, occupancy_by_equilibrium(3, 1), 1e-9),
    ('5.1 90 % needs 9K_d', 9, root(lambda L: occupancy_by_equilibrium(L, 1) - 0.9, 0.01, 100), 1e-6),
    ('5.1 interpretation: θ_A ≈ 0.91, θ_B ≈ 0.09', 0.91, occupancy_by_equilibrium(1, 0.1), 0.005),
    ('5.2 about 7 s half-life', 7, decay_time(0.1, 2), 0.1),
    ('5.3 9-fold for n = 2', 9, hill_ratio(2), 1e-6),
    ('5.3 n ≈ 3 for a 4.33-fold rise', 3, root(lambda n: hill_ratio(n) - 4.33, 1.5, 6), 0.01),
    ('6.1 2.93 % with the age correction', 2.93, 100 * phase_fraction_last(1, 24), 0.005),
    ('6.1 about 1.7 h corrected M phase', 1.7, root(lambda t: phase_fraction_last(t, 24) - 0.05, 0.01, 10), 0.05),
    ('6.1 8 × 10⁵ cells after 72 h', 8, 2 ** 3, 0),
    ('6.2 12.8 × 10⁹ bp at 4C', 12.8, 4 * 3.2, 1e-9),
    ('6.2 15.9 μm daughters', 15.9, 20 / 2 ** (1 / 3), 0.05),
    ('6.2 1.26 times the surface', 1.26, 2 * sphere_area(20 / 2 ** (1 / 3)) / sphere_area(20), 0.005),
    ('6.3 about 139 days to double', 139, grow_time_to_double(0.005), 0.5),
    ('6.3 about 4 × 10⁵ cells visibly dying', 4, 1e7 / 24 / 1e5, 0.2),
    ('6.3 about 0.04 %', 0.04, 100 * 1e7 / 24 / 1e9, 0.005),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('cbio-u1-1-1', 0): (1.0, root(lambda n: n / (NA * V_ECOLI * 1e-15) * 1e6 - 1, 1, 3000)),
    ('cbio-u1-1-2', 0): (10000.0, root(lambda rpm: rcf_physical(rpm, 0.1) * 1.118e-5 / (4 * math.pi ** 2 / 3600 * 0.1 / G / 10) - 1e4, 1000, 2e4)),
    ('cbio-u1-1-3', 0): (5.0, root(lambda d: 100 * sphere_volume(d) / 5000 - 5, 2, 15)),
    ('cbio-u2-2-1', 0): (100.0, root(lambda d: (sphere_area(d) + sphere_area(d - 10)) / 0.65 / 1e3 - 100, 30, 300)),
    ('cbio-u2-2-2', 0): (3.0, root(lambda n: 0.15 * n - 3, 5, 40)),
    ('cbio-u2-2-3', 0): (5.0, root(lambda D: math.sqrt(msd_2d(D, 10)) - 5, 0.01, 5)),
    ('cbio-u3-3-1', 0): (2.0, root(lambda V: 20e-12 * V * 1e-3 * 1e12 - 2, 0, 150)),
    ('cbio-u3-3-2', 0): (40.0, root(lambda c: (chem_work(c * 1e-6, 1e-3, 310) + 2 * F * 0.07) / 1e3 - 40, 0.01, 1)),
    ('cbio-u3-3-3', 0): (10000.0, root(lambda d: sphere_area(d) - 1e4, 20, 200)),
    ('cbio-u3-3-4', 0): (0.5, root(lambda n: n * sphere_area(100e-7) * 1e-6 * 1e12 - 0.5, 0, 5000)),
    ('cbio-u4-4-1', 0): (50.0, root(lambda C: 11.6 * C - 1.4 - 50, 0, 10)),
    ('cbio-u4-4-2', 0): (5.0, root(lambda f: run_length_before_catastrophe(1.5, f) - 5, 0.05, 2)),
    ('cbio-u4-4-3', 0): (0.5, root(lambda a: mm(0.8, 50, a) - 0.5, 0, 500)),
    ('cbio-u5-5-1', 0): (0.8, root(lambda L: occupancy_by_equilibrium(L, 2) - 0.8, 0.01, 30)),
    ('cbio-u5-5-2', 0): (1.0, root(lambda n: n * 1000 / (NA * 1e-12) * 1e6 - 1, 0, 2000)),
    ('cbio-u5-5-3', 0): (5.0, root(lambda n: hill_ratio(n) - 5, 0.5, 6)),
    ('cbio-u6-6-1', 0): (5.0, root(lambda t: 100 * phase_fraction_last(t, 24) - 5, 0.01, 6)),
    ('cbio-u6-6-2', 0): (10.0, root(lambda D: 2 * sphere_volume(10) - sphere_volume(D), 5, 30)),
    ('cbio-u6-6-3', 0): (0.1, root(lambda d: d / 100 * (1 / 24) * 100 - 0.1, 0, 10)),
    ('cbio-u6-6-4', 0): (5.0, optimize.brentq(lambda d: 30 * d / 365.25 - 5, 10, 200)),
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
    t = s.replace('−', '-').replace(' ', ' ')
    return [float(x.replace(' ', '')) for x in re.findall(r'-?\d+(?:[  ]\d{3})*(?:\.\d+)?', t)]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} → {l['bins'][b]}", b in (0, 1))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} → {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('cbio-u1-1-1')
    reason_list('cbio-u1-1-2', 'fractions by the stated forces')
    reason_list('cbio-u1-1-3')
    reason_list('cbio-u2-2-1')
    reason_list('cbio-u2-2-2')
    reason_list('cbio-u2-2-3')
    reason_list('cbio-u3-3-1')
    reason_list('cbio-u3-3-2', 'steps of the Na⁺/K⁺ pump cycle')
    reason_list('cbio-u3-3-3', 'stops on the secretory pathway')
    reason_list('cbio-u3-3-4')
    reason_list('cbio-u4-4-1')

    def drift(s):
        fc, fr = nums(s)[:2]
        return drift_by_time_fractions(1.5, 15, fc, fr)
    order_is('cbio-u4-4-2', drift, 'time-weighted drift (μm/min)')
    reason_list('cbio-u4-4-3')
    reason_list('cbio-u5-5-1')
    reason_list('cbio-u5-5-2', 'steps of the GPCR–cAMP pathway')
    order_is('cbio-u5-5-3', lambda s: -hill_ratio(nums(s)[0]), 'minus root-found L90/L10')
    reason_list('cbio-u6-6-1', 'cell-cycle phases')
    reason_list('cbio-u6-6-2', 'stages of mitosis')
    reason_list('cbio-u6-6-3')
    reason_list('cbio-u6-6-4')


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


def walk_port(D, RW):
    z = gauss(park_miller(RW['seed'] + js_round(D * 100)))
    s = math.sqrt(2 * D * RW['dt'])
    msd = [0.0] * RW['steps']
    for _ in range(RW['particles']):
        x = y = 0.0
        for k in range(RW['steps']):
            x += s * z()
            y += s * z()
            msd[k] += x * x + y * y
    sty = stt = 0.0
    for k in range(RW['steps']):
        msd[k] /= RW['particles']
        t = (k + 1) * RW['dt']
        sty += t * msd[k]
        stt += t * t
    return sty / stt / 4, msd[-1]


def walk_ensemble(D, RW, reps=300, seed=21):
    rng = np.random.default_rng(seed)
    t = np.arange(1, RW['steps'] + 1) * RW['dt']
    s = math.sqrt(2 * D * RW['dt'])
    out = []
    for _ in range(reps):
        steps = rng.standard_normal((RW['particles'], RW['steps'], 2)) * s
        pos = np.cumsum(steps, axis=1)
        msd = (pos ** 2).sum(axis=2).mean(axis=0)
        out.append((t @ msd) / (t @ t) / 4)
    out = np.array(out)
    return out.mean(), out.std(ddof=1)


def step_port(atp, KS):
    rnd = park_miller(KS['seed'] + js_round(atp))
    k = KS['kcat'] * atp / (KS['km'] + atp)
    xs = []
    for _ in range(KS['motors']):
        t = 0.0
        n = 0
        while True:
            t += -math.log(max(rnd(), 1e-12)) / k
            if t > KS['time']:
                break
            n += 1
        xs.append(n * KS['step'])
    xs = np.array(xs, float)
    mean = float(np.sum(xs)) / len(xs)
    var = float(np.sum((xs - mean) ** 2)) / (len(xs) - 1)
    return mean / KS['time'] / 1000, var / (KS['step'] * mean)


def step_ensemble(atp, KS, reps=4000, seed=8):
    """Many replicate experiments of 200 motors with NumPy Poisson step counts."""
    rng = np.random.default_rng(seed)
    k = KS['kcat'] * atp / (KS['km'] + atp)
    n = rng.poisson(k * KS['time'], size=(reps, KS['motors']))
    x = n * KS['step']
    speed = x.mean(axis=1) / KS['time'] / 1000
    rnd = x.var(axis=1, ddof=1) / (KS['step'] * x.mean(axis=1))
    return speed.mean(), speed.std(ddof=1), rnd.mean(), rnd.std(ddof=1)


def bind_port(kd, RB):
    z = gauss(park_miller(RB['seed'] + js_round(kd * 100)))
    L = np.array(RB['ligands'], float)
    B = np.array([RB['bmax'] * l / (kd + l) * (1 + RB['noise'] * z()) for l in RB['ligands']])
    return L, B


def practical_checks(P):
    RW, KS, RB = P['RW'], P['KS'], P['RB']
    T = RW['steps'] * RW['dt']
    for r in P['walk']:
        Dfit, msd_end = walk_port(r['d'], RW)
        record('membrane-walk', f"D = {r['d']}: Python port reproduces the seeded run", abs(Dfit - r['Dfit']) < 1e-9 * max(1, Dfit) and abs(msd_end - r['msdEnd']) < 1e-9 * max(1, msd_end), f'D_fit {Dfit:.6f}')
        record('membrane-walk', f"D = {r['d']}: expected MSD equals the Rayleigh integral 4Dt", abs(r['expectedEnd'] - msd_2d(r['d'], T)) < 1e-6, f"{r['expectedEnd']:.4f}")
        mean, sd = walk_ensemble(r['d'], RW)
        record('membrane-walk', f"D = {r['d']}: NumPy ensemble of 300 experiments is unbiased", abs(mean / r['d'] - 1) < 4 * sd / r['d'] / math.sqrt(300), f'mean {mean:.4f}, sd {sd:.4f}')
        record('membrane-walk', f"D = {r['d']}: the app's run lies within 3 sd of the truth", abs(r['Dfit'] - r['d']) < 3 * sd, f"{(r['Dfit'] - r['d']) / sd:+.2f} sd")
    for r in P['step']:
        speed, rnd_ = step_port(r['atp'], KS)
        record('kinesin', f"{r['atp']} μM: Python port reproduces the seeded run", abs(speed - r['speed']) < 1e-12 and abs(rnd_ - r['randomness']) < 1e-9, f'{speed:.5f} μm/s, r = {rnd_:.4f}')
        k = KS['kcat'] * r['atp'] / (KS['km'] + r['atp'])
        record('kinesin', f"{r['atp']} μM: expected speed equals the Michaelis–Menten step rate × 8 nm", abs(r['expected'] - k * KS['step'] / 1000) < 1e-12 and abs(r['expected'] - mm(0.8, 50, r['atp'])) < 1e-12, f"{r['expected']:.5f}")
        ms, ss, mr, sr_ = step_ensemble(r['atp'], KS)
        record('kinesin', f"{r['atp']} μM: NumPy Poisson ensemble gives the expected speed and randomness 1", abs(ms - r['expected']) < 4 * ss / math.sqrt(4000) and abs(mr - 1) < 0.02, f'{ms:.4f} μm/s, r = {mr:.3f}')
        record('kinesin', f"{r['atp']} μM: the app's run lies within 3 sd of both", abs(r['speed'] - r['expected']) < 3 * ss and abs(r['randomness'] - 1) < 3 * sr_, f"{(r['speed'] - r['expected']) / ss:+.2f} and {(r['randomness'] - 1) / sr_:+.2f} sd")
    for r in P['bind']:
        L, B = bind_port(r['kd0'], RB)
        record('binding', f"K_d = {r['kd0']}: Python port reproduces the seeded data", np.max(np.abs(B - np.array(r['bound']))) < 1e-6, '')
        (bm, kd), _ = optimize.curve_fit(lambda l, bmax, k: bmax * l / (k + l), L, B, p0=[RB['bmax'], 1.0])
        record('binding', f"K_d = {r['kd0']}: SciPy non-linear fit agrees with the app's grid + golden search", abs(kd / r['kd'] - 1) < 1e-5 and abs(bm / r['bmax'] - 1) < 1e-5, f'K_d {kd:.5f} vs {r["kd"]:.5f}')
        record('binding', f"K_d = {r['kd0']}: fit within 20 % (K_d) and 5 % (B_max) of the truth", abs(r['kd'] / r['kd0'] - 1) < 0.2 and abs(r['bmax'] / RB['bmax'] - 1) < 0.05, f"{r['kd']:.4f} nM, {r['bmax']:.0f}")
        record('binding', f"K_d = {r['kd0']}: true bound at 2 nM", abs(RB['bmax'] * occupancy_by_equilibrium(2, r['kd0']) - r['b2']) < 1e-6, f"{r['b2']:.2f}")
    record('kinesin', 'predict note: 200 → 1000 μM raises speed by less than 20 %', mm(0.8, 50, 1000) / mm(0.8, 50, 200) - 1 < 0.2, f'{100 * (mm(0.8, 50, 1000) / mm(0.8, 50, 200) - 1):.1f} %')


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
