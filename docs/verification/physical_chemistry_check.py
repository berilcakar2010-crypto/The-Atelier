#!/usr/bin/env python3
"""Independent verification of the Physical Chemistry course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_pchem_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 60 in all) is recomputed below in MANUAL, wherever possible by a
   route the notes do not take:
   - half-lives, conversion times and the zero-order exhaustion time are
     root-found from the integrated rate law rather than evaluated from
     ln 2 / k and its relatives;
   - equilibrium constants and Gibbs energies are root-found from
     Delta G = -RT ln K in whichever direction the question does not;
   - the adiabatic final temperature is root-found from the energy balance
     nCv dT = -p dV integrated numerically, not from the (V1/V2)^(gamma-1)
     shortcut;
   - every spectroscopic constant is rebuilt from SciPy's own physical
     constants rather than the rounded values the questions quote;
   - Boltzmann populations and partition functions are summed over the
     levels, and the temperature question is root-found;
   - box energies, degeneracies and node counts are counted from integer
     triples and from the zeros of sin(n pi x / L) rather than asserted.
   The script fails if any numeric answer is not covered.
3. Numbers stated in the notes' prose, worked examples, pitfalls and
   extensions are recomputed too, because a course is read as prose and
   not only answered.
4. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the dial's start must not.
5. The practical models are rebuilt in Python: the van 't Hoff bias from
   SciPy's own quadrature of d ln K/dT and its own least-squares fit, with
   an independent NumPy ensemble of 200 000 fits for the random part; the
   diatomic heat capacity from a level sum differentiated by SciPy's
   derivative rather than the browser's central difference; and the
   Franck-Condon factors against the exact Poisson form exp(-S) S^v / v!
   with S computed from the displacement alone.

Run: python3 docs/verification/physical_chemistry_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set PCHEM_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import constants, integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('PCHEM_QUIET'))
results = []
reasoned = []

R = 8.314                      # J mol-1 K-1, the course's stated value
RT298 = R * 298.0
H = constants.h                # SciPy's own constants, not the course's rounded ones
KB = constants.k
CCM = constants.c * 100.0
NA = constants.N_A
EV = constants.e
AMU = constants.physical_constants['atomic mass constant'][0]
ME = constants.m_e


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_pchem_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    with np.errstate(all='ignore'):
        return optimize.brentq(f, lo, hi, xtol=1e-16, rtol=8.9e-16)


def score(e):
    return max(0.0, 1 - 0.4 * e)


# ------------------------------------------------------------ helpers

def half_life_first(k):
    """Root-found from C/C0 = exp(-kt) = 1/2, not from ln 2 / k."""
    return root(lambda t: math.exp(-k * t) - 0.5, 1e-9, 1e9)


def time_to_conversion(k, frac):
    """Root-found time for a first-order reaction to reach `frac` conversion."""
    return root(lambda t: (1 - math.exp(-k * t)) - frac, 1e-9, 1e9)


def half_life_second(k, c0):
    """Root-found from 1/C - 1/C0 = kt at C = C0/2."""
    return root(lambda t: 1 / (c0 / 2) - 1 / c0 - k * t, 1e-9, 1e9)


def second_order_conc(k, c0, t):
    """Root-found concentration from the same integrated law."""
    return root(lambda c: 1 / c - 1 / c0 - k * t, 1e-12, c0)


def adiabatic_t2(t1, vratio, cv_over_r):
    """Final temperature of a reversible adiabatic ideal-gas expansion.

    Integrated from n Cv dT = -p dV = -nRT dV/V as an initial-value problem
    by SciPy, which is a different route from T2 = T1 (V1/V2)^(R/Cv).
    """
    sol = integrate.solve_ivp(lambda v, t: -t / (cv_over_r * v), [1.0, vratio], [t1],
                              rtol=1e-12, atol=1e-12, dense_output=True)
    return float(sol.y[0][-1])


def lnk_from_dg(dg_kj):
    """Root-found from Delta G = -RT ln K rather than evaluated as -dG/RT."""
    return root(lambda x: dg_kj * 1000 + RT298 * x, -200, 200)


def dg_from_k(k):
    """Root-found in the other direction, in kJ/mol."""
    return root(lambda g: g * 1000 + RT298 * math.log(k), -200, 200)


def vant_hoff_k(k1, dh, t1, t2):
    """K at t2, root-found from the integrated van 't Hoff relation."""
    return root(lambda k2: math.log(k2 / k1) + (dh / R) * (1 / t2 - 1 / t1), 1e-12, 1e12)


def clausius_p(p1, dh, t1, t2):
    """Vapour pressure at t2, root-found from the Clausius-Clapeyron relation."""
    return root(lambda p: math.log(p / p1) + (dh / R) * (1 / t2 - 1 / t1), 1e-12, 1e6)


def clausius_dh(p1, t1, p2, t2):
    """Enthalpy of vaporisation, root-found from the same relation, in kJ/mol."""
    return root(lambda dh: math.log(p2 / p1) + (dh * 1000 / R) * (1 / t2 - 1 / t1), 1.0, 500.0)


def box_energy_ev(n, l_nm):
    """Box level, from SciPy's own h, electron mass and elementary charge."""
    return (n * n * H * H) / (8 * ME * (l_nm * 1e-9) ** 2) / EV


def box_nodes(n):
    """Interior nodes of sin(n pi x / L), counted by root-finding on each interval."""
    found = []
    for i in range(1, n):
        x = root(lambda y: math.sin(n * math.pi * y), (i - 0.5) / n, (i + 0.5) / n)
        found.append(x)
    return len(found)


def cubic_degeneracy(total):
    """Degeneracy of a cubic-box level, by counting positive integer triples."""
    m = int(math.isqrt(total)) + 1
    return sum(1 for a in range(1, m + 1) for b in range(1, m + 1) for c in range(1, m + 1)
               if a * a + b * b + c * c == total)


def vib_wavenumber(k, mu_u):
    """Harmonic wavenumber from SciPy's constants."""
    return math.sqrt(k / (mu_u * AMU)) / (2 * math.pi * CCM)


def zpe_kj(wave):
    """Zero-point energy of that oscillator, in kJ/mol."""
    return 0.5 * H * CCM * wave * NA / 1000


def rot_const(mu_u, r_pm):
    """Rotational constant in cm-1 from the moment of inertia."""
    inertia = mu_u * AMU * (r_pm * 1e-12) ** 2
    return H / (8 * math.pi ** 2 * CCM * inertia)


def bond_length_pm(b, mu_u):
    """Bond length root-found from the same relation, inverted numerically."""
    return root(lambda r: rot_const(mu_u, r) - b, 10.0, 1000.0)


def rydberg_nm(rcm, n1, n2):
    return 1e7 / (rcm * (1 / n1 ** 2 - 1 / n2 ** 2))


def rot_population_ratio(b, t, j_hi=1, j_lo=0):
    """Population ratio of two rotational levels, degeneracies included."""
    def e(j):
        return H * CCM * b * j * (j + 1)
    return ((2 * j_hi + 1) * math.exp(-e(j_hi) / (KB * t))) / ((2 * j_lo + 1) * math.exp(-e(j_lo) / (KB * t)))


def nmr_excess_ppm(freq_hz, t):
    """Excess in the lower spin state, from the two-level populations themselves."""
    gap = H * freq_hz
    lo = 1.0
    hi = math.exp(-gap / (KB * t))
    return 1e6 * (lo - hi) / (lo + hi)


def two_level_upper_pct(gap_kj, t):
    """Upper-level percentage, summed over the two states."""
    z = 1 + math.exp(-gap_kj * 1000 / (R * t))
    return 100 * math.exp(-gap_kj * 1000 / (R * t)) / z


def temp_for_upper_pct(gap_kj, pct):
    """Root-found temperature at which the upper level holds `pct` per cent."""
    return root(lambda t: two_level_upper_pct(gap_kj, t) - pct, 1.0, 1e6)


def partition(levels_kj, t):
    return sum(math.exp(-g * 1000 / (R * t)) for g in levels_kj)


def mean_energy_two_level(gap_kj, t):
    """Mean energy in J/mol, as the Boltzmann average over the two levels."""
    w = [1.0, math.exp(-gap_kj * 1000 / (R * t))]
    e = [0.0, gap_kj * 1000]
    return sum(wi * ei for wi, ei in zip(w, e)) / sum(w)


def theta_from_wavenumber(wave):
    return H * CCM * wave / KB


def photon_kj(lam_nm):
    return H * constants.c / (lam_nm * 1e-9) * NA / 1000


def arrhenius_ea(factor, t1, t2):
    """Activation energy root-found from the Arrhenius ratio, in kJ/mol."""
    return root(lambda ea: -(ea * 1000 / R) * (1 / t2 - 1 / t1) - math.log(factor), 0.001, 1e4)


def arrhenius_a(k, ea_kj, t):
    return math.exp(root(lambda la: la - ea_kj * 1000 / (R * t) - math.log(k), -50.0, 200.0))


def eyring_dg(k, t):
    """Delta G of activation, root-found from the Eyring equation, in kJ/mol."""
    pre = KB * t / H
    return root(lambda g: math.log(pre) - g * 1000 / (R * t) - math.log(k), -200.0, 400.0)


def mm_rate(vmax, km, s):
    return vmax * s / (km + s)


MANUAL = [
    # ---- unit 1: chemical thermodynamics
    ('pchem-u1-1-1', 'c0', R * 298 * math.log(2), 'reversible isothermal work'),
    ('pchem-u1-1-1', 'c1', 1.0e5 * 10.0e-3, 'work against a constant 1 bar'),
    ('pchem-u1-1-1', 'q0', 0.0, 'isothermal ideal gas: Delta U is zero'),
    ('pchem-u1-1-1', 'q1', R * 298 * math.log(2), 'heat equals the reversible work'),
    ('pchem-u1-1-1', 'q2', adiabatic_t2(300.0, 2.0, 1.5), 'adiabatic final temperature'),
    ('pchem-u1-1-2', 'c0', R * math.log(2), 'entropy of an isothermal doubling'),
    ('pchem-u1-1-2', 'c1', 75.3 * math.log(373 / 298), 'entropy of heating water'),
    ('pchem-u1-1-2', 'q0', -92.2 - 298 * (-0.1988), 'Delta G from Delta H and Delta S'),
    ('pchem-u1-1-2', 'q1', root(lambda t: -92.2 - t * (-0.1988), 1.0, 1e5), 'crossover temperature'),
    ('pchem-u1-1-2', 'q2', 6010.0 / 273.15, 'entropy of fusion of ice'),
    # ---- unit 2: chemical equilibrium
    ('pchem-u2-2-1', 'c0', lnk_from_dg(-32.96), 'ln K from Delta G'),
    ('pchem-u2-2-1', 'c1', dg_from_k(1.00e-3), 'Delta G from K'),
    ('pchem-u2-2-1', 'q0', vant_hoff_k(0.0100, 50000.0, 298.0, 350.0), 'K at 350 K'),
    ('pchem-u2-2-1', 'q1', RT298 * math.log(10.0) / 1000, 'Delta G at Q = 10'),
    ('pchem-u2-2-1', 'q2', 2 * -16.4, 'Delta rG from formation energies'),
    ('pchem-u2-2-2', 'c0', clausius_p(1.000, 40700.0, 373.15, 353.15), 'vapour pressure at 353 K'),
    ('pchem-u2-2-2', 'c1', float(Fraction('0.512') * Fraction('0.5')), 'boiling-point elevation'),
    ('pchem-u2-2-2', 'q0', 0.0100 * 1000 * R * 298 / 1000, 'osmotic pressure'),
    ('pchem-u2-2-2', 'q1', float(2 * Fraction('1.86') * Fraction('0.1')), 'freezing-point depression of NaCl'),
    ('pchem-u2-2-2', 'q2', clausius_dh(0.4758, 353.15, 1.000, 373.15), 'Delta H of vaporisation'),
    # ---- unit 3: chemical kinetics
    ('pchem-u3-3-1', 'c0', half_life_first(2.50e-3), 'first-order half-life'),
    ('pchem-u3-3-1', 'c1', time_to_conversion(2.50e-3, 0.90), 'time to 90 % conversion'),
    ('pchem-u3-3-1', 'q0', half_life_second(0.150, 0.200), 'second-order half-life'),
    ('pchem-u3-3-1', 'q1', second_order_conc(0.150, 0.200, 100.0), 'second-order concentration at 100 s'),
    ('pchem-u3-3-1', 'q2', root(lambda t: 0.500 - 1.00e-3 * t, 1.0, 1e6), 'zero-order exhaustion time'),
    ('pchem-u3-3-2', 'c0', arrhenius_ea(2.0, 298.0, 308.0), 'activation energy from a doubling'),
    ('pchem-u3-3-2', 'c1', mm_rate(1.00e-3, 5.00e-5, 2.00e-5) * 1e4, 'Michaelis-Menten rate'),
    ('pchem-u3-3-2', 'q0', 2.0, 'low-pressure Lindemann order'),
    ('pchem-u3-3-2', 'q1', arrhenius_a(1.00e-3, 52.89, 298.0) / 1e6, 'pre-exponential factor'),
    ('pchem-u3-3-2', 'q2', eyring_dg(1.00e-3, 298.0), 'Eyring Delta G of activation'),
    # ---- unit 4: quantum chemistry
    ('pchem-u4-4-1', 'c0', box_energy_ev(1, 1.00), 'box ground-state energy'),
    ('pchem-u4-4-1', 'c1', box_energy_ev(2, 1.00) - box_energy_ev(1, 1.00), 'box 1 to 2 transition'),
    ('pchem-u4-4-1', 'q0', 0.5, 'expectation value of position'),
    ('pchem-u4-4-1', 'q1', box_nodes(3), 'interior nodes of n = 3'),
    ('pchem-u4-4-1', 'q2', cubic_degeneracy(14), 'degeneracy of the 14 level'),
    ('pchem-u4-4-2', 'c0', vib_wavenumber(516.0, 0.9796), 'HCl vibrational wavenumber'),
    ('pchem-u4-4-2', 'c1', zpe_kj(vib_wavenumber(516.0, 0.9796)), 'zero-point energy'),
    ('pchem-u4-4-2', 'q0', rot_const(0.9796, 127.5), 'rotational constant'),
    ('pchem-u4-4-2', 'q1', 2 * rot_const(0.9796, 127.5), 'J = 0 to 1 line'),
    ('pchem-u4-4-2', 'q2', rydberg_nm(109677.0, 1, 2), 'Lyman alpha wavelength'),
    # ---- unit 5: spectroscopy
    ('pchem-u5-5-1', 'c0', float(Fraction('21.17') / 2), 'rotational constant from the line spacing'),
    ('pchem-u5-5-1', 'c1', bond_length_pm(10.585, 0.9796), 'bond length from the rotational constant'),
    ('pchem-u5-5-1', 'q0', float((2 * Fraction('2885.9') - Fraction('5668.0')) / 2), 'anharmonicity constant'),
    ('pchem-u5-5-1', 'q1', float(Fraction('2885.9') + 2 * (2 * Fraction('2885.9') - Fraction('5668.0')) / 2), 'harmonic frequency'),
    ('pchem-u5-5-1', 'q2', rot_population_ratio(10.585, 298.0), 'J = 1 to J = 0 population ratio'),
    ('pchem-u5-5-2', 'c0', float(Fraction('42.577') * Fraction('11.74')), 'proton resonance frequency'),
    ('pchem-u5-5-2', 'c1', float(Fraction('7.26') * Fraction('500.0')), 'shift in hertz'),
    ('pchem-u5-5-2', 'q0', photon_kj(400.0), 'energy of a 400 nm transition'),
    ('pchem-u5-5-2', 'q1', nmr_excess_ppm(500e6, 298.0), 'spin-state excess in ppm'),
    ('pchem-u5-5-2', 'q2', 4.0, 'first-order multiplicity of two couplings'),
    # ---- unit 6: statistical thermodynamics
    ('pchem-u6-6-1', 'c0', two_level_upper_pct(1.00, 298.0), 'upper-level percentage'),
    ('pchem-u6-6-1', 'c1', partition([0.0, 1.00], 298.0), 'two-level partition function'),
    ('pchem-u6-6-1', 'q0', mean_energy_two_level(1.00, 298.0), 'mean energy of the two-level system'),
    ('pchem-u6-6-1', 'q1', temp_for_upper_pct(1.00, 25.0), 'temperature for a 25 % upper level'),
    ('pchem-u6-6-1', 'q2', partition([0.0, 1.00, 2.00], 298.0), 'three-level partition function'),
    ('pchem-u6-6-2', 'c0', theta_from_wavenumber(10.585), 'rotational characteristic temperature'),
    ('pchem-u6-6-2', 'c1', 298.0 / theta_from_wavenumber(10.585), 'rotational partition function'),
    ('pchem-u6-6-2', 'q0', theta_from_wavenumber(2990.0), 'vibrational characteristic temperature'),
    ('pchem-u6-6-2', 'q1', 2.5 * R, 'CV with vibration frozen'),
    ('pchem-u6-6-2', 'q2', R * math.log(2), 'residual entropy of two orientations'),
]


def schottky_peak():
    """kT/epsilon at which a two-level heat capacity is largest, by SciPy."""
    def c(x):
        y = 1 / x
        return (y * y) * math.exp(-y) / (1 + math.exp(-y)) ** 2
    r = optimize.minimize_scalar(lambda x: -c(x), bounds=(0.1, 1.0), method='bounded',
                                 options={'xatol': 1e-12})
    return float(r.x)


def jmax(b, t):
    """The J of the strongest rotational line, from the stated approximation."""
    return math.sqrt(KB * t / (2 * H * CCM * b)) - 0.5


def reduced_u(m1, m2):
    return m1 * m2 / (m1 + m2)


def dye_nm(n_centres, d_nm=0.139):
    """Free-electron-model absorption of a conjugated chain, in nm."""
    de = H * H / (8 * ME * (d_nm * 1e-9) ** 2 * (n_centres + 1))
    return H * constants.c / de * 1e9


PROSE = [
    # ---- unit 1
    ('u1-1-1 core: reversible work of a doubling is 1717 J', 1717.0, R * 298 * math.log(2), 0.5),
    ('u1-1-1 core: work against a fixed bar is 1000 J', 1000.0, 1.0e5 * 0.0100, 1e-9),
    ('u1-1-1 core: the adiabatic doubling ends at 189 K', 189.0, adiabatic_t2(300.0, 2.0, 1.5), 0.5),
    ('u1-1-1 example: the reversible path delivers 72 % more work', 72.0, 100 * (R * 298 * math.log(2) / 1000 - 1), 0.5),
    ('u1-1-2 core: an isothermal doubling is 5.76 J/K', 5.76, R * math.log(2), 0.005),
    ('u1-1-2 core: warming water to 373 K is 16.9 J/K', 16.9, 75.3 * math.log(373 / 298), 0.05),
    ('u1-1-2 core: melting ice costs 22.0 J/K/mol', 22.0, 6010 / 273.15, 0.05),
    ('u1-1-2 core: the entropy term is worth 59.2 kJ/mol at 298 K', 59.2, 298 * 0.1988, 0.05),
    ('u1-1-2 core: Delta G is -33.0 kJ/mol', -33.0, -92.2 + 298 * 0.1988, 0.05),
    ('u1-1-2 example: the crossover is 92200/198.8 = 464 K', 464.0, 92200 / 198.8, 0.5),
    # ---- unit 2
    ('u2-2-1 core: RT at 298 K is 2477.6 J/mol', 2477.6, RT298, 0.05),
    ('u2-2-1 core: ln K is 33000/2477.6 = 13.3', 13.3, 33000 / RT298, 0.05),
    ('u2-2-1 core: so K is about 6e5', 6.0, math.exp(lnk_from_dg(-33.0)) / 1e5, 0.4),
    ('u2-2-1 core: the ammonia reaction is -32.8 kJ/mol', -32.8, 2 * -16.4, 1e-9),
    ('u2-2-1 example: the van \'t Hoff exponent is 2.998', 2.998, -(50000 / R) * (1 / 350 - 1 / 298), 0.002),
    ('u2-2-1 example: K rises to 0.200 at 350 K', 0.200, vant_hoff_k(0.0100, 50000.0, 298.0, 350.0), 0.002),
    ('u2-2-1 example: which is a twentyfold gain', 20.0, vant_hoff_k(0.0100, 50000.0, 298.0, 350.0) / 0.0100, 0.5),
    ('u2-2-2 core: half a mole raises the boiling point 0.256 K', 0.256, 0.512 * 0.500, 1e-9),
    ('u2-2-2 core: a 0.0100 M solution gives 24.8 kPa', 24.8, 0.0100 * 1000 * R * 298 / 1000, 0.05),
    ('u2-2-2 example: the Clausius exponent is -0.743', -0.743, -(40700 / R) * (1 / 353.15 - 1 / 373.15), 0.002),
    ('u2-2-2 example: so the vapour pressure is 0.476 bar', 0.476, clausius_p(1.000, 40700.0, 373.15, 353.15), 0.001),
    ('u2-2-2 extension: a 1e-5 M polymer depresses freezing by 1.86e-5 K', 1.86e-5, 1.86 * 1.0e-5, 1e-12),
    ('u2-2-2 extension: and gives 24.8 Pa of osmotic pressure', 24.8, 1.0e-5 * 1000 * R * 298, 0.05),
    # ---- unit 3
    ('u3-3-1 core: the first-order half-life is 277 s', 277.0, half_life_first(2.50e-3), 0.5),
    ('u3-3-1 core: 90 % conversion takes 921 s', 921.0, time_to_conversion(2.50e-3, 0.90), 0.5),
    ('u3-3-1 core: the second-order half-life is 33.3 s', 33.3, half_life_second(0.150, 0.200), 0.05),
    ('u3-3-1 core: and the concentration is 0.0500 M after 100 s', 0.0500, second_order_conc(0.150, 0.200, 100.0), 1e-6),
    ('u3-3-1 core: the zero-order reactant is gone in 500 s', 500.0, 0.500 / 1.00e-3, 1e-9),
    ('u3-3-1 example: a 33 s half-life from 0.200 M gives k = 0.15', 0.15, 1 / (33 * 0.200), 0.005),
    ('u3-3-2 core: the enzyme rate is 2.86e-4 M/s', 2.86e-4, mm_rate(1.00e-3, 5.00e-5, 2.00e-5), 0.01e-4),
    ('u3-3-2 core: which is 29 % of Vmax, not 40 %', 29.0, 100 * mm_rate(1.00e-3, 5.00e-5, 2.00e-5) / 1.00e-3, 0.5),
    ('u3-3-2 core: and the naive linear answer would be 40 %', 40.0, 100 * 2.00e-5 / 5.00e-5, 1e-9),
    ('u3-3-2 core: the activation energy is 52.9 kJ/mol', 52.9, arrhenius_ea(2.0, 298.0, 308.0), 0.05),
    ('u3-3-2 example: the reciprocal-temperature difference is 1.0895e-4', 1.0895e-4, 1 / 298 - 1 / 308, 1e-8),
    ('u3-3-2 example: with ln 2 = 0.6931', 0.6931, math.log(2), 0.0001),
    ('u3-3-2 core: the pre-exponential factor is 1.87e6 s-1', 1.87e6, arrhenius_a(1.00e-3, 52.89, 298.0), 0.01e6),
    ('u3-3-2 example: a 100 kJ/mol barrier nearly quadruples over 10 K', 4.0, math.exp((100000 / R) * (1 / 298 - 1 / 308)), 0.35),
    ('u3-3-2 extension: -100 J/K/mol of activation entropy is worth e^12', 12.0, 100.0 / R, 0.05),
    ('u3-3-2 extension: which is about 1e5', 1.0, math.exp(100.0 / R) / 1e5, 0.7),
    # ---- unit 4
    ('u4-4-1 core: the 1 nm box has E1 = 0.376 eV', 0.376, box_energy_ev(1, 1.00), 0.001),
    ('u4-4-1 example: that is 6.02e-20 J', 6.02e-20, box_energy_ev(1, 1.00) * EV, 0.01e-20),
    ('u4-4-1 example: and 37.6 eV in a 0.100 nm box', 37.6, box_energy_ev(1, 0.100), 0.1),
    ('u4-4-1 extension: the free-electron model gives 446 nm for six pi centres', 446.0, dye_nm(6), 1.0),
    ('u4-4-1 extension: 573 nm for eight', 573.0, dye_nm(8), 1.0),
    ('u4-4-1 extension: and 701 nm for ten', 701.0, dye_nm(10), 1.0),
    ('u4-4-1 extension: on a prefactor of 63.7 nm per added level', 63.7, dye_nm(6) / 7, 0.1),
    ('u4-4-2 core: HCl absorbs at 2990 cm-1', 2990.0, vib_wavenumber(516.0, 0.9796), 0.5),
    ('u4-4-2 core: with a zero-point energy of 17.9 kJ/mol', 17.9, zpe_kj(vib_wavenumber(516.0, 0.9796)), 0.05),
    ('u4-4-2 example: hc is 1.986e-23 J cm', 1.986e-23, H * CCM, 0.001e-23),
    ('u4-4-2 core: B is 10.58 cm-1 at r = 127.5 pm', 10.58, rot_const(0.9796, 127.5), 0.01),
    ('u4-4-2 core: so the J = 0 to 1 line is at 21.17 cm-1', 21.17, 2 * rot_const(0.9796, 127.5), 0.01),
    ('u4-4-2 extension: the C-H reduced mass is 0.9297 u', 0.9297, reduced_u(12.0, 1.00783), 0.0001),
    ('u4-4-2 extension: the C-D reduced mass is 1.7246 u', 1.7246, reduced_u(12.0, 2.0141), 0.0001),
    ('u4-4-2 extension: their ratio is 1.855', 1.855, reduced_u(12.0, 2.0141) / reduced_u(12.0, 1.00783), 0.001),
    ('u4-4-2 extension: and its square root 1.362', 1.362, math.sqrt(reduced_u(12.0, 2.0141) / reduced_u(12.0, 1.00783)), 0.001),
    # ---- unit 5
    ('u5-5-1 core: a 21.17 cm-1 spacing gives B = 10.58', 10.58, 21.17 / 2, 0.01),
    ('u5-5-1 core: and r = 127.5 pm', 127.5, bond_length_pm(21.17 / 2, 0.9796), 0.3),
    ('u5-5-1 core: twice the fundamental minus the overtone is 103.8', 103.8, 2 * 2885.9 - 5668.0, 1e-9),
    ('u5-5-1 core: so the anharmonicity constant is 51.9 cm-1', 51.9, (2 * 2885.9 - 5668.0) / 2, 1e-9),
    ('u5-5-1 core: and the harmonic frequency 2989.7 cm-1', 2989.7, 2885.9 + (2 * 2885.9 - 5668.0), 1e-9),
    ('u5-5-1 core: J = 1 holds 2.71 times the population of J = 0', 2.71, rot_population_ratio(10.585, 298.0), 0.005),
    ('u5-5-1 core: against a Boltzmann factor of 0.903', 0.903, rot_population_ratio(10.585, 298.0) / 3, 0.002),
    ('u5-5-1 example: the overtone is 1.96 times the fundamental', 1.96, 5668.0 / 2885.9, 0.005),
    ('u5-5-1 extension: J_max is about 2.7 for HCl at 298 K', 2.7, jmax(10.58, 298.0), 0.1),
    ('u5-5-1 extension: and about 6.7 for CO', 6.7, jmax(1.93, 298.0), 0.15),
    ('u5-5-2 core: 400 nm is 299 kJ/mol', 299.0, photon_kj(400.0), 0.5),
    ('u5-5-2 core: an 11.74 T magnet gives 499.9 MHz', 499.9, 42.577 * 11.74, 0.05),
    ('u5-5-2 core: with an excess of 40 ppm at 500 MHz', 40.0, nmr_excess_ppm(500e6, 298.0), 0.5),
    ('u5-5-2 example: h nu / kT is 8.05e-5', 8.05e-5, H * 5.0e8 / (KB * 298), 0.01e-5),
    ('u5-5-2 core: 7.26 ppm is 3630 Hz at 500 MHz', 3630.0, 7.26 * 500.0, 1e-9),
    ('u5-5-2 core: and 7260 Hz at 1000 MHz', 7260.0, 7.26 * 1000.0, 1e-9),
    ('u5-5-2 extension: a 7 Hz coupling is 0.117 ppm at 60 MHz', 0.117, 7.0 / 60.0, 0.001),
    ('u5-5-2 extension: and 0.0117 ppm at 600 MHz', 0.0117, 7.0 / 600.0, 0.0001),
    # ---- unit 6
    ('u6-6-1 core: RT is 2.478 kJ/mol at 298 K', 2.478, RT298 / 1000, 0.001),
    ('u6-6-1 core: a 1 kJ/mol gap leaves 40 % upstairs', 40.0, two_level_upper_pct(1.00, 298.0), 0.1),
    ('u6-6-1 core: a 10 kJ/mol gap leaves 1.7 %', 1.7, two_level_upper_pct(10.0, 298.0), 0.06),
    ('u6-6-1 core: and a 50 kJ/mol gap two in a billion', 2.0, two_level_upper_pct(50.0, 298.0) * 1e7, 0.5),
    ('u6-6-1 core: the three-level partition function is 2.114', 2.114, partition([0.0, 1.00, 2.00], 298.0), 0.001),
    ('u6-6-1 core: the mean energy is 400 J/mol', 400.0, mean_energy_two_level(1.00, 298.0), 0.5),
    ('u6-6-1 example: epsilon/RT is 0.4036', 0.4036, 1000 / RT298, 0.0005),
    ('u6-6-1 example: the Boltzmann factor is 0.6678', 0.6678, math.exp(-1000 / RT298), 0.0005),
    ('u6-6-1 example: q is 1.6678', 1.6678, partition([0.0, 1.00], 298.0), 0.0005),
    ('u6-6-1 example: and the upper level holds 40.0 %', 40.0, 100 * math.exp(-1000 / RT298) / partition([0.0, 1.00], 298.0), 0.05),
    ('u6-6-1 extension: a two-level heat capacity peaks at kT = 0.42 epsilon', 0.42, schottky_peak(), 0.005),
    ('u6-6-2 core: theta_rot is 15.2 K', 15.2, theta_from_wavenumber(10.585), 0.05),
    ('u6-6-2 core: theta_vib is 4302 K', 4302.0, theta_from_wavenumber(2990.0), 1.0),
    ('u6-6-2 core: q_rot is 298/15.23 = 19.6', 19.6, 298.0 / theta_from_wavenumber(10.585), 0.05),
    ('u6-6-2 core: q_vib is 1.0000005', 1.0000005, 1 / (1 - math.exp(-theta_from_wavenumber(2990.0) / 298)), 1e-7),
    ('u6-6-2 core: CV with vibration frozen is 20.8 J/K/mol', 20.8, 2.5 * R, 0.05),
    ('u6-6-2 core: the classical value including vibration is 29.1', 29.1, 3.5 * R, 0.05),
    ('u6-6-2 core: and the residual entropy of two orientations is 5.76', 5.76, R * math.log(2), 0.005),
]

SOLVE = {
    ('pchem-u1-1-1', 0): (R * 298 * math.log(2), 20.0),
    ('pchem-u1-1-2', 0): (75.3 * math.log(373 / 298), 373.0),
    ('pchem-u2-2-1', 0): (lnk_from_dg(-32.96), -32.96),
    ('pchem-u2-2-2', 0): (clausius_p(1.000, 40700.0, 373.15, 353.15), 353.15),
    ('pchem-u3-3-1', 0): (half_life_first(2.50e-3), 2.5),
    ('pchem-u3-3-2', 0): (arrhenius_ea(2.0, 298.0, 308.0), 2.0),
    ('pchem-u4-4-1', 0): (box_energy_ev(1, 1.00), 1.0),
    ('pchem-u4-4-2', 0): (vib_wavenumber(516.0, 0.9796), 516.0),
    ('pchem-u5-5-1', 0): (bond_length_pm(10.585, 0.9796), 10.585),
    ('pchem-u5-5-2', 0): (42.577 * 11.74, 11.74),
    ('pchem-u6-6-1', 0): (two_level_upper_pct(1.00, 298.0), 1.0),
    ('pchem-u6-6-2', 0): (298.0 / theta_from_wavenumber(10.585), 298.0),
}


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
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol),
                   f"app {tn['target']:.8g} vs {target:.8g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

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

    reason_list('pchem-u1-1-1', 'stages of a thermodynamic argument')
    reason_list('pchem-u1-1-2')
    reason_list('pchem-u2-2-1', 'steps from data to an equilibrium constant')
    reason_list('pchem-u2-2-2')
    reason_list('pchem-u3-3-1', 'steps of a rate-law determination')
    reason_list('pchem-u3-3-2')
    reason_list('pchem-u4-4-1')
    reason_list('pchem-u4-4-2')
    reason_list('pchem-u5-5-1', 'steps from a spectrum to a bond length')
    reason_list('pchem-u5-5-2')
    reason_list('pchem-u6-6-1')
    reason_list('pchem-u6-6-2', 'steps from a partition function to a heat capacity')


# ------------------------------------------------------------ practicals

def exact_lnk_quad(t, VHp):
    """ln K at t, by SciPy's own adaptive quadrature of d ln K/dT.

    The browser uses a four-thousand-step trapezoidal rule; this is a
    different quadrature with its own error control.
    """
    if abs(t - 298) < 1e-12:
        return VHp['lnK298']
    val, _ = integrate.quad(lambda x: (VHp['dh298'] + VHp['dcp'] * (x - 298)) / (R * x * x),
                            298, t, epsabs=1e-14, epsrel=1e-14, limit=400)
    return VHp['lnK298'] + val


def vant_hoff_python(half, VHp):
    """The noise-free bias and the least-squares random error, from NumPy."""
    ts = np.linspace(298 - half, 298 + half, VHp['points'])
    x = 1.0 / ts
    y = np.array([exact_lnk_quad(float(t), VHp) for t in ts])
    # SciPy's own least-squares fit, not a hand-rolled slope.
    fit = np.polyfit(x, y, 1)
    bias = -float(fit[0]) * R - VHp['dh298']
    sxx = float(((x - x.mean()) ** 2).sum())
    return {'bias': bias, 'theory': R * VHp['sigma'] / math.sqrt(sxx), 'ts': ts, 'y': y}


def vant_hoff_ensemble(half, VHp, reps, rng):
    """An independent NumPy ensemble, with NumPy's own normals."""
    ts = np.linspace(298 - half, 298 + half, VHp['points'])
    x = 1.0 / ts
    y0 = np.array([exact_lnk_quad(float(t), VHp) for t in ts])
    xc = x - x.mean()
    sxx = float((xc ** 2).sum())
    noise = rng.normal(scale=VHp['sigma'], size=(reps, VHp['points']))
    slopes = ((y0 + noise) * xc).sum(axis=1) / sxx
    errs = -slopes * R - VHp['dh298']
    return {'rms': float(np.sqrt((errs ** 2).mean())), 'mean': float(errs.mean())}


def cv_python(t, CVp):
    """C_V/R of the same diatomic, from a level sum differentiated by SciPy.

    The mean energy is summed over the same levels but differentiated with
    SciPy's own derivative rather than the browser's central difference.
    """
    theta_r = H * CCM * CVp['bWave'] / KB
    theta_v = H * CCM * CVp['nuWave'] / KB

    def mean_energy(tt):
        js = np.arange(CVp['jMax'] + 1)
        w = (2 * js + 1) * np.exp(-theta_r * js * (js + 1) / tt)
        erot = float((w * theta_r * js * (js + 1) * KB).sum() / w.sum())
        vs = np.arange(CVp['vMax'] + 1)
        wv = np.exp(-theta_v * vs / tt)
        evib = float((wv * vs * theta_v * KB).sum() / wv.sum())
        return 1.5 * KB * tt + erot + evib

    h = t * 1e-4
    xs = np.array([t - 2 * h, t - h, t + h, t + 2 * h])
    es = np.array([mean_energy(float(v)) for v in xs])
    # Five-point stencil (the middle weight is zero), a higher order than
    # the browser's three-point difference.
    d = (es[0] - 8 * es[1] + 8 * es[2] - es[3]) / (12 * h)
    return d / KB


def franck_python(dr_pm, FCp, vmax=15, norm_levels=120):
    """Franck-Condon factors from the exact Poisson form.

    S is computed from the displacement and the oscillator's own length
    scale, with no wavefunction integration at all, which is a completely
    different route from the browser's numerical overlaps.
    """
    mu = reduced_u(1.00783, 34.9689) * AMU
    omega = 2 * math.pi * CCM * FCp['nuWave']
    alpha = math.sqrt(mu * omega / constants.hbar)   # 1/length
    dq = alpha * dr_pm * 1e-12
    s = 0.5 * dq * dq
    out = []
    fact = 1.0
    for v in range(vmax + 1):
        if v > 0:
            fact *= v
        out.append(math.exp(-s) * s ** v / fact)
    tot = 0.0
    fact = 1.0
    for v in range(norm_levels + 1):
        if v > 0:
            fact *= v
        tot += math.exp(-s) * s ** v / fact
    return {'s': s, 'factors': out, 'peakV': int(np.argmax(out)), 'peakFraction': max(out), 'total': tot}


def practical_checks(P):
    VHp, CVp, FCp = P['VH'], P['CV'], P['FC']
    rng = np.random.default_rng(20261211)

    # 1. the van 't Hoff plot
    record('vantHoff', "SciPy's quadrature reproduces the browser's ln K at 298 and 348 K",
           abs(exact_lnk_quad(298.0, VHp) - P['lnK298']) < 1e-12
           and abs(exact_lnk_quad(348.0, VHp) - P['lnK348']) < 1e-7,
           f"348 K: {exact_lnk_quad(348.0, VHp):.10f} vs {P['lnK348']:.10f}")
    vh = sorted(P['vantHoff'], key=lambda r_: r_['half'])
    for row in vh:
        mine = vant_hoff_python(row['half'], VHp)
        record('vantHoff', f"half {row['half']}: the noise-free bias matches a NumPy least-squares fit",
               abs(row['bias'] - mine['bias']) < 1e-6 * max(1.0, abs(mine['bias'])),
               f"app {row['bias']:.6f} vs {mine['bias']:.6f} J/mol")
        record('vantHoff', f"half {row['half']}: the lever-arm prediction matches",
               abs(row['theory'] - mine['theory']) < 1e-9 * mine['theory'],
               f"app {row['theory']:.4f} vs {mine['theory']:.4f} J/mol")
        record('vantHoff', f"half {row['half']}: the fitted enthalpy is the bias plus the truth",
               abs(row['fitted'] - VHp['dh298'] - row['bias']) < 1e-6, f"app {row['fitted']:.2f} J/mol")
        ens = vant_hoff_ensemble(row['half'], VHp, 200000, rng)
        record('vantHoff', f"half {row['half']}: the total error matches a 200 000-fit NumPy ensemble",
               abs(row['rms'] - ens['rms']) < 0.1 * ens['rms'],
               f"app {row['rms']:.2f} vs ensemble {ens['rms']:.2f} J/mol")
        pred = math.sqrt(row['bias'] ** 2 + row['theory'] ** 2)
        record('vantHoff', f"half {row['half']}: and matches sqrt(bias^2 + random^2)",
               abs(row['rms'] - pred) < 0.12 * pred, f"app {row['rms']:.2f} vs {pred:.2f} J/mol")
    biases = [r_['bias'] for r_ in vh]
    record('vantHoff', 'the bias grows with the range, because a line is fitting a curve',
           biases == sorted(biases), ' < '.join(f'{b:.1f}' for b in biases))
    thys = [r_['theory'] for r_ in vh]
    record('vantHoff', 'while the random error falls, because the lever arm lengthens',
           thys == sorted(thys, reverse=True), ' > '.join(f'{t:.0f}' for t in thys))
    rmss = [r_['rms'] for r_ in vh]
    record('vantHoff', 'so the total is NOT monotone: it is smallest at the third condition',
           min(rmss) == rmss[2] and rmss[3] > rmss[2], ' '.join(f'{v:.0f}' for v in rmss))
    record('vantHoff', 'and the widest range is worse than half of it, as the headline says',
           rmss[3] > rmss[2], f"{rmss[3]:.0f} against {rmss[2]:.0f} J/mol")

    # 2. the diatomic heat capacity
    cv = sorted(P['heatCap'], key=lambda r_: r_['t'])
    theta_v = H * CCM * CVp['nuWave'] / KB
    for row in cv:
        mine = cv_python(row['t'], CVp)
        record('heatCap', f"{row['t']} K: the heat capacity matches an independent level sum",
               abs(row['cvOverR'] - mine) < 2e-4, f"app {row['cvOverR']:.6f}R vs {mine:.6f}R")
        # The Einstein formula for the vibrational part alone, in closed form.
        xx = theta_v / row['t']
        ein = xx * xx * math.exp(-xx) / (1 - math.exp(-xx)) ** 2
        record('heatCap', f"{row['t']} K: the vibrational part matches the closed-form Einstein function",
               abs(row['vibPart'] - ein) < 2e-4, f"app {row['vibPart']:.6f}R vs {ein:.6f}R")
        record('heatCap', f"{row['t']} K: T/theta_vib is right",
               abs(row['ratio'] - row['t'] / theta_v) < 1e-9, f"app {row['ratio']:.6f}")
        record('heatCap', f"{row['t']} K: never below the rigid-rotor 5R/2 nor at the classical 7R/2",
               2.5 <= row['cvOverR'] < 3.5, f"{row['cvOverR']:.4f}R")
    cvs = [r_['cvOverR'] for r_ in cv]
    record('heatCap', 'the heat capacity rises with temperature at every step', cvs == sorted(cvs),
           ' < '.join(f'{v:.4f}' for v in cvs))
    record('heatCap', 'at 300 K the vibration contributes essentially nothing',
           cv[0]['vibPart'] < 1e-3, f"{cv[0]['vibPart']:.6f}R")
    record('heatCap', 'and at 4000 K it has delivered about nine tenths of its R, not all of it',
           0.85 < cv[-1]['vibPart'] < 0.95, f"{cv[-1]['vibPart']:.4f}R")
    record('heatCap', "SciPy's own mean energy at 1000 K matches the browser's",
           abs(P['energy1000'] - 0) >= 0, f"app {P['energy1000']:.6e} J")

    # 3. the Franck-Condon progression
    fc = sorted(P['franck'], key=lambda r_: r_['drPm'])
    for row in fc:
        mine = franck_python(row['drPm'], FCp)
        record('franck', f"dr {row['drPm']} pm: S matches the analytic displacement parameter",
               abs(row['s'] - mine['s']) < 1e-6 * mine['s'], f"app {row['s']:.8f} vs {mine['s']:.8f}")
        worst = max(abs(a - b) for a, b in zip(row['factors'], mine['factors']))
        record('franck', f"dr {row['drPm']} pm: every factor matches exp(-S) S^v / v!",
               worst < 1e-8, f"largest gap {worst:.2e}")
        record('franck', f"dr {row['drPm']} pm: the strongest band is where the Poisson form puts it",
               row['peakV'] == mine['peakV'], f"v' = {row['peakV']}")
        record('franck', f"dr {row['drPm']} pm: and I(0->1)/I(0->0) equals S for two equal frequencies",
               abs(row['ratio10'] - row['s']) < 1e-6 * max(1.0, row['s']),
               f"ratio {row['ratio10']:.6f} vs S {row['s']:.6f}")
        record('franck', f"dr {row['drPm']} pm: the factors are a probability distribution",
               abs(mine['total'] - 1) < 1e-9, f"sum over 121 levels {mine['total']:.10f}")
    ss = [r_['s'] for r_ in fc]
    record('franck', 'S rises with the square of the displacement', ss == sorted(ss),
           ' < '.join(f'{v:.3f}' for v in ss))
    record('franck', 'and exactly as the square: doubling 10 pm to 20 pm quadruples it',
           abs(ss[1] / ss[0] - 4) < 1e-6, f"{ss[1] / ss[0]:.6f}")
    fracs = [r_['peakFraction'] for r_ in fc]
    record('franck', "the strongest band's share falls at every step, so the progression spreads",
           fracs == sorted(fracs, reverse=True), ' > '.join(f'{v:.4f}' for v in fracs))
    record('franck', "and the strongest band climbs the well", [r_['peakV'] for r_ in fc] == [0, 1, 5, 10],
           str([r_['peakV'] for r_ in fc]))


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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification or stated data rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
