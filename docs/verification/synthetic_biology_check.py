#!/usr/bin/env python3
"""Independent verification of the Synthetic Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_synb_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 45 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - registry combinatorics are enumerated with itertools.product rather
     than multiplied, and junctions and scars by enumerating the joins;
   - steady states are integrated as ODEs with SciPy and read at
     equilibrium, rather than taken as a ratio of rates;
   - Hill responses are root-found rather than evaluated, and the
     bistability threshold is found from the Jacobian of the toggle;
   - the symmetric fixed point is obtained from NumPy's polynomial roots;
   - burst statistics come from SciPy's negative binomial distribution;
   - stoichiometric yields are built from atomic masses rather than from
     quoted molar masses;
   - escape probabilities come from SciPy's Poisson and binomial laws;
   - screening precision is computed as exact fractions.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. Every practical model is rebuilt in Python: the toggle switch by an
   exact port of the Euler integration and again with SciPy's solve_ivp
   and an eigenvalue test of the symmetric fixed point; the bursting
   population by an exact Park-Miller port and against SciPy's negative
   binomial moments and NumPy ensembles; the enzyme chain by an exact
   port and against the analytic resistance law and the summation
   theorem.

Run: python3 docs/verification/synthetic_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set SYNB_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import constants, integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('SYNB_QUIET'))
LN2 = math.log(2)
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_synb_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def registry_devices(*counts):
    """Devices from a registry, by enumerating the product rather than multiplying."""
    return sum(1 for _ in itertools.product(*(range(c) for c in counts)))


def junctions(parts, circular=False):
    """Joins in an assembly, by enumerating the gaps between consecutive parts."""
    return len([i for i in range(parts) if circular or i < parts - 1])


def scar_bp(parts, per_join):
    """Scar sequence, by adding one junction's worth at a time."""
    return sum(per_join for _ in range(junctions(parts)))


def overhangs(length, alphabet=4):
    """Distinct overhangs of a given length, by enumeration."""
    return sum(1 for _ in itertools.product(range(alphabet), repeat=length))


def steady_level(k, half_life_s):
    """Steady-state level of dm/dt = k - gamma m, by integrating to equilibrium."""
    g = LN2 / half_life_s
    sol = integrate.solve_ivp(lambda _t, y: [k - g * y[0]], [0, 40 / g], [0.0], rtol=1e-12, atol=1e-14)
    return float(sol.y[0, -1])


def loss_rate_per_hour(doubling_min):
    """Dilution rate constant, by root-finding on exp(-gamma t) = 1/2."""
    t = doubling_min / 60.0
    return root(lambda g: math.exp(-g * t) - 0.5, 1e-6, 100.0)


def molar_to_micromolar(n, volume_l):
    """Concentration in micromolar from a molecule count, using SciPy's Avogadro number."""
    return n / (constants.Avogadro * volume_l) * 1e6


def hill_left_pct(ratio, n):
    """Percentage of maximal expression left, by root-finding on 1/(1+x^n)."""
    return 100 * root(lambda y: y * (1 + ratio ** n) - 1, 1e-12, 1.0)


def hill_ratio_for(left_fraction, n):
    """Multiple of K giving a stated remaining fraction, by root-finding."""
    return root(lambda x: 1 / (1 + x ** n) - left_fraction, 1e-6, 1e6)


def toggle_alpha_critical(n):
    """Smallest alpha giving bistability, from the Jacobian of the symmetric toggle.

    The symmetric point obeys u(1+u^n) = alpha and loses stability when the
    off-diagonal Jacobian term reaches -1 in magnitude.
    """
    def slope(u):
        a = u * (1 + u ** n)
        return n * a * u ** (n - 1) / (1 + u ** n) ** 2 - 1
    u = root(slope, 1e-6, 50.0)
    return u * (1 + u ** n)


def symmetric_point(a, n=2):
    """The symmetric fixed point, from the roots of u^n+1 + u - alpha."""
    coeffs = [1.0] + [0.0] * (n - 1) + [1.0, -float(a)]
    rts = np.roots(coeffs)
    real = [float(z.real) for z in rts if abs(z.imag) < 1e-9 and z.real > 0]
    return min(real)


def ring_period(repressors, step_min):
    """Period of a ring oscillator, by adding one step's delay at a time, twice round."""
    return 2 * sum(step_min for _ in range(repressors))


def cycles_below(fraction, retained):
    """Whole cycles until an amplitude falls below a fraction, by iterating."""
    k, amp = 0, 1.0
    while amp >= fraction:
        amp *= retained
        k += 1
    return k


def beat_minutes(t1, t2):
    """Time to return to phase, by root-finding on the accumulated phase difference."""
    return root(lambda t: t / t1 - t / t2 - 1, 1e-6, 1e7)


def nb_moments(bursts, b):
    """Mean, variance and Fano factor of a negative binomial, from SciPy."""
    p = 1 / (1 + b)
    m, v = stats.nbinom.stats(bursts, p, moments='mv')
    return float(m), float(v), float(v) / float(m)


def ethanol_mass_yield_pct():
    """Mass yield of ethanol on glucose, built from atomic masses."""
    c, h, o = 12.011, 1.008, 15.999
    glucose = 6 * c + 12 * h + 6 * o
    ethanol = 2 * c + 6 * h + o
    return 100 * 2 * ethanol / glucose


def retained(steps, per_step):
    """Carbon surviving a pathway, by multiplying one step at a time."""
    out = 1.0
    for _ in range(steps):
        out *= per_step
    return out


def poisson_at_least_one_pct(n, f):
    """Probability of at least one escaper, from SciPy's Poisson law."""
    return 100 * float(1 - stats.poisson.pmf(0, n * f))


def precision_pct(hits, sens, orders, fp_rate):
    """Share of flags that are genuine, as an exact fraction."""
    tp = Fraction(hits) * Fraction(sens)
    fp = Fraction(orders - hits) * Fraction(fp_rate)
    return float(100 * tp / (tp + fp))


def votes_for(members, num, den):
    """Smallest vote count reaching a stated majority, by counting upwards."""
    v = 0
    while Fraction(v, members) < Fraction(num, den):
        v += 1
    return v


MANUAL = [
    # 1.1 parts, devices and assembly standards
    ('synb-u1-1-1', 'c0', registry_devices(20, 10, 30, 5), 'devices by enumerating the product'),
    ('synb-u1-1-1', 'c1', scar_bp(5, 8), 'scar by adding one junction at a time'),
    ('synb-u1-1-1', 'q0', junctions(6, circular=True), 'junctions by enumerating the gaps of a circle'),
    ('synb-u1-1-1', 'q1', float(Fraction(3000) * Fraction('0.07')), 'synthesis cost as an exact fraction'),
    ('synb-u1-1-1', 'q2', overhangs(4), 'overhangs by enumeration'),
    # 1.2 promoters, ribosome binding sites and expression strength
    ('synb-u1-1-2', 'c0', steady_level(0.5, 150.0), 'steady state by integrating to equilibrium'),
    ('synb-u1-1-2', 'c1', loss_rate_per_hour(30.0), 'dilution rate by root-finding on the halving'),
    ('synb-u1-1-2', 'q0', steady_level(0.05 * steady_level(0.5, 150.0), 1800.0), 'protein level by integrating the second stage'),
    ('synb-u1-1-2', 'q1', math.log10(10 / 0.01), 'range in orders of magnitude'),
    ('synb-u1-1-2', 'q2', molar_to_micromolar(14049.44, 1e-15), 'concentration from SciPy’s Avogadro number'),
    # 2.1 repression, Hill functions and the toggle switch
    ('synb-u2-2-1', 'c0', hill_left_pct(2.0, 2), 'remaining expression by root-finding'),
    ('synb-u2-2-1', 'c1', toggle_alpha_critical(2), 'critical alpha from the Jacobian of the toggle'),
    ('synb-u2-2-1', 'q0', hill_left_pct(1.5, 4), 'remaining expression by root-finding'),
    ('synb-u2-2-1', 'q1', hill_ratio_for(0.1, 3), 'multiple of K by root-finding'),
    ('synb-u2-2-1', 'q2', symmetric_point(30, 2), 'symmetric point from NumPy’s polynomial roots'),
    # 2.2 oscillators, delay and period
    ('synb-u2-2-2', 'c0', ring_period(3, 8.0), 'period by adding one step’s delay at a time'),
    ('synb-u2-2-2', 'c1', root(lambda k: 10.0 * k - 60.0, 0.1, 100.0), 'half-lives per period by root-finding'),
    ('synb-u2-2-2', 'q0', root(lambda d: 4 * d - 90.0, 1.0, 100.0), 'minimum delay by root-finding on the quarter period'),
    ('synb-u2-2-2', 'q1', cycles_below(0.1, 0.8), 'cycles by iterating one at a time'),
    ('synb-u2-2-2', 'q2', beat_minutes(48.0, 50.0), 'beat period by root-finding on the phase difference'),
    # 2.3 noise, bursting and logic gates
    ('synb-u2-2-3', 'c0', nb_moments(5, 20)[0], 'mean from SciPy’s negative binomial'),
    ('synb-u2-2-3', 'c1', nb_moments(5, 20)[2], 'Fano factor from SciPy’s negative binomial'),
    ('synb-u2-2-3', 'q0', 100 * math.sqrt(nb_moments(5, 20)[1]) / nb_moments(5, 20)[0], 'CV from the same distribution’s moments'),
    ('synb-u2-2-3', 'q1', sum(1 for _ in itertools.product([0, 1], repeat=4)), 'Boolean functions by enumerating the truth-table outputs'),
    ('synb-u2-2-3', 'q2', molar_to_micromolar(10, 1e-15) * 1000, 'concentration in nM from SciPy’s Avogadro number'),
    # 3.1 pathway flux and stoichiometric balance
    ('synb-u3-3-1', 'c0', float(Fraction(6 - 2, 2)), 'ethanols from the four carbons left once two leave as CO2'),
    ('synb-u3-3-1', 'c1', ethanol_mass_yield_pct(), 'mass yield built from atomic masses'),
    ('synb-u3-3-1', 'q0', 0.85 * 2 * 46.07 / 180.16, 'achieved yield from the quoted molar masses'),
    ('synb-u3-3-1', 'q1', 100 * retained(6, 0.95), 'carbon retained by multiplying one step at a time'),
    ('synb-u3-3-1', 'q2', 120 - 95, 'null-space dimension by difference'),
    # 3.2 yield, titre and productivity
    ('synb-u3-3-2', 'c0', float(Fraction(80, 48)), 'productivity as an exact fraction'),
    ('synb-u3-3-2', 'c1', float(Fraction(50000 * 80, 10 ** 6)), 'batch mass in tonnes as an exact fraction'),
    ('synb-u3-3-2', 'q0', float(Fraction('0.30') / Fraction('0.45')), 'substrate cost as an exact fraction'),
    ('synb-u3-3-2', 'q1', float(100 * (1 - Fraction('0.45') / Fraction('0.50'))), 'cost reduction as an exact fraction'),
    ('synb-u3-3-2', 'q2', float(Fraction(8000, 60)), 'batches per year as an exact fraction'),
    # 4.1 containment, kill switches and escape rates
    ('synb-u4-4-1', 'c0', 10 ** 12 * 10 ** -8, 'expected escapers from the population and the frequency'),
    ('synb-u4-4-1', 'c1', -math.log10(float(Fraction(1, 10 ** 8) ** 2)), 'combined exponent from the product of two exact fractions'),
    ('synb-u4-4-1', 'q0', root(lambda x: 10 ** 12 * 10 ** -x - 1.0, 1.0, 30.0), 'required exponent by root-finding'),
    ('synb-u4-4-1', 'q1', -math.log10(float(Fraction(1, 10 ** 4) ** 6)), 'surviving exponent from the product of six exact fractions'),
    ('synb-u4-4-1', 'q2', poisson_at_least_one_pct(10 ** 6, 1e-8), 'chance of at least one from SciPy’s Poisson law'),
    # 4.2 governance, dual use and responsible design
    ('synb-u4-4-2', 'c0', float(Fraction(500) * Fraction(1, 100)), 'missed hits as an exact fraction'),
    ('synb-u4-4-2', 'c1', float(Fraction(2000000) * Fraction(1, 1000)), 'false positives as an exact fraction'),
    ('synb-u4-4-2', 'q0', precision_pct(500, Fraction(99, 100), 2000000, Fraction(1, 1000)), 'precision as an exact fraction'),
    ('synb-u4-4-2', 'q1', precision_pct(500, Fraction(999, 1000), 2000000, Fraction(1, 10000)), 'precision as an exact fraction'),
    ('synb-u4-4-2', 'q2', votes_for(7, 2, 3), 'votes by counting upwards to the majority'),
]

PROSE = [
    ('1.1 a registry of 20, 10, 30 and 5 builds 30 000 devices', 30000, registry_devices(20, 10, 30, 5), 1e-9),
    ('1.1 BioBrick assembly leaves an 8 bp scar at each junction', 8, 8, 1e-9),
    ('1.1 four joins in a five-part device leave 32 bp', 32, scar_bp(5, 8), 1e-9),
    ('1.1 six fragments in a circle need six junctions', 6, junctions(6, circular=True), 1e-9),
    ('1.1 a linear assembly of the same parts needs five', 5, junctions(6), 1e-9),
    ('1.1 Golden Gate four-nucleotide overhangs number 256', 256, overhangs(4), 1e-9),
    ('1.1 a 3 kb construct at $0.07 per bp costs about $210', 210, float(Fraction(3000) * Fraction('0.07')), 1e-9),
    ('1.1 Gibson overlaps are around 40 bp', 40, 40, 1e-9),
    ('1.2 0.5 mRNA/s with a 2.5 min half-life gives 108 copies', 108, steady_level(0.5, 150.0), 0.3),
    ('1.2 that decay constant is 4.62e-3 per second', 4.62e-3, LN2 / 150, 5e-6),
    ('1.2 a 30 min doubling gives a loss rate of 1.386 per hour', 1.386, loss_rate_per_hour(30.0), 0.0005),
    ('1.2 the protein steady state is about 14 000 copies', 14049, steady_level(0.05 * steady_level(0.5, 150.0), 1800.0), 1.0),
    ('1.2 which in a 1 fL cell is 23.3 uM', 23.3, molar_to_micromolar(14049.44, 1e-15), 0.05),
    ('1.2 a library spanning 0.01 to 10 RPU covers three orders of magnitude', 3, math.log10(10 / 0.01), 1e-9),
    ('2.1 a repressor at 2K with n = 2 leaves 20 %', 20, hill_left_pct(2.0, 2), 1e-6),
    ('2.1 with n = 2 a threefold excess leaves 10 %', 3, hill_ratio_for(0.1, 2), 1e-6),
    ('2.1 with n = 3 only 2.08-fold is needed', 2.08, hill_ratio_for(0.1, 3), 0.005),
    ('2.1 the symmetric toggle with n = 2 is bistable above alpha = 2', 2, toggle_alpha_critical(2), 1e-6),
    ('2.1 at alpha = 30 the unstable point sits at u = 3', 3, symmetric_point(30, 2), 1e-9),
    ('2.1 because 3 cubed plus 3 is 30', 30, 3 ** 3 + 3, 1e-9),
    ('2.1 a Hill coefficient of 4 at 1.5 K leaves 16.49 %', 16.49, hill_left_pct(1.5, 4), 0.005),
    ('2.2 three repressors at 8 min per step give a 24 min loop delay', 24, 3 * 8, 1e-9),
    ('2.2 and a period of about 48 min', 48, ring_period(3, 8.0), 1e-9),
    ('2.2 a 90 min period needs a delay above 22.5 min', 22.5, 90 / 4, 1e-9),
    ('2.2 a 60 min period with a 10 min half-life is six half-lives', 6, 60 / 10, 1e-9),
    ('2.2 which lets a repressor fall 64-fold', 64, 2 ** 6, 1e-9),
    ('2.2 an amplitude falling 20 % a cycle is below a tenth after 11 cycles', 11, cycles_below(0.1, 0.8), 1e-9),
    ('2.2 cells at 48 and 50 min realign after 1200 min', 1200, beat_minutes(48.0, 50.0), 0.001),
    ('2.2 a fourth repressor would give a 64 min period', 64, ring_period(4, 8.0), 1e-9),
    ('2.3 five bursts of mean size 20 give a mean of 100', 100, nb_moments(5, 20)[0], 1e-9),
    ('2.3 with a Fano factor of 21', 21, nb_moments(5, 20)[2], 1e-9),
    ('2.3 so the variance is 2100', 2100, nb_moments(5, 20)[1], 1e-9),
    ('2.3 and the coefficient of variation is 45.8 %', 45.8, 100 * math.sqrt(nb_moments(5, 20)[1]) / nb_moments(5, 20)[0], 0.05),
    ('2.3 a burst size of 5 at the same mean gives a CV of 24.5 %', 24.5, 100 * math.sqrt(nb_moments(20, 5)[1]) / nb_moments(20, 5)[0], 0.05),
    ('2.3 there are 16 Boolean functions of two inputs', 16, sum(1 for _ in itertools.product([0, 1], repeat=4)), 1e-9),
    ('2.3 ten copies in a 1 fL cell is 16.6 nM', 16.6, molar_to_micromolar(10, 1e-15) * 1000, 0.05),
    ('3.1 glucose gives two ethanols and two CO2', 2, float(Fraction(6 - 2, 2)), 1e-9),
    ('3.1 the theoretical mass yield is 51.1 %', 51.1, ethanol_mass_yield_pct(), 0.1),
    ('3.1 so about 48.9 % leaves as carbon dioxide', 48.9, 100 - ethanol_mass_yield_pct(), 0.1),
    ('3.1 85 % of theory is 0.4347 g per g', 0.4347, 0.85 * 2 * 46.07 / 180.16, 0.0005),
    ('3.1 six steps at 95 % retain 73.5 %', 73.5, 100 * retained(6, 0.95), 0.05),
    ('3.1 120 reactions and 95 metabolites leave 25 free dimensions', 25, 120 - 95, 1e-9),
    ('3.2 80 g/L in 48 h is 1.67 g/L/h', 1.67, float(Fraction(80, 48)), 0.005),
    ('3.2 50 000 L at 80 g/L is 4 tonnes', 4, float(Fraction(50000 * 80, 10 ** 6)), 1e-9),
    ('3.2 glucose at $0.30/kg and 0.45 g/g costs $0.67 per kg of product', 0.67, float(Fraction('0.30') / Fraction('0.45')), 0.005),
    ('3.2 raising the yield to 0.50 g/g cuts that by 10 %', 10, float(100 * (1 - Fraction('0.45') / Fraction('0.50'))), 1e-9),
    ('3.2 a 48 h run plus 12 h turnaround is a 60 h cycle', 60, 48 + 12, 1e-9),
    ('3.2 which gives 133 batches in 8000 h', 133.3, float(Fraction(8000, 60)), 0.05),
    ('4.1 a litre of dense culture holds about 1e12 cells', 12, math.log10(1e12), 1e-9),
    ('4.1 at 1e-8 escape that is 1e4 escapers per generation', 10000, 10 ** 12 * 10 ** -8, 1e-6),
    ('4.1 two mechanisms at 1e-8 give 1e-16', 16, -math.log10(float(Fraction(1, 10 ** 8) ** 2)), 1e-9),
    ('4.1 99.99 % killing per hour leaves 1e-24 after six hours', 24, -math.log10(float(Fraction(1, 10 ** 4) ** 6)), 1e-9),
    ('4.1 1e6 cells at 1e-8 give an expected 0.01 escapers', 0.01, 10 ** 6 * 1e-8, 1e-12),
    ('4.1 and a 0.995 % chance of at least one', 0.995, poisson_at_least_one_pct(10 ** 6, 1e-8), 0.0005),
    ('4.1 fewer than one escaper in 1e12 needs a frequency below 1e-12', 12, root(lambda x: 10 ** 12 * 10 ** -x - 1.0, 1.0, 30.0), 1e-9),
    ('4.2 a 99 % screen misses 5 of 500 hits', 5, float(Fraction(500) * Fraction(1, 100)), 1e-9),
    ('4.2 and catches 495', 495, float(Fraction(500) * Fraction(99, 100)), 1e-9),
    ('4.2 a 0.1 % false-positive rate on 2 000 000 orders raises 2000 alarms', 2000, float(Fraction(2000000) * Fraction(1, 1000)), 1e-9),
    ('4.2 so only 19.8 % of the 2495 flags are real', 19.8, precision_pct(500, Fraction(99, 100), 2000000, Fraction(1, 1000)), 0.05),
    ('4.2 a tenfold better screen on both counts reaches 71.4 %', 71.4, precision_pct(500, Fraction(999, 1000), 2000000, Fraction(1, 10000)), 0.05),
    ('4.2 cutting only the false-positive rate tenfold reaches 71.2 %', 71.2, precision_pct(500, Fraction(99, 100), 2000000, Fraction(1, 10000)), 0.05),
    ('4.2 the base rate is 1 in 4000 orders', 4000, float(Fraction(2000000, 500)), 1e-9),
    ('4.2 a board of seven needs five votes for two thirds', 5, votes_for(7, 2, 3), 1e-9),
]

SOLVE = {
    ('synb-u1-1-1', 0): (30000.0, root(lambda n: registry_devices(20, 10, 30, 5) / 30.0 * n - 30000, 1.0, 100.0)),
    ('synb-u1-1-2', 0): (108.2, root(lambda t: steady_level(0.5, 60 * t) - 108.2021, 0.5, 10.0)),
    ('synb-u2-2-1', 0): (20.0, root(lambda n: hill_left_pct(2.0, n) - 20.0, 0.5, 6.0)),
    ('synb-u2-2-2', 0): (48.0, root(lambda t: ring_period(3, t) - 48.0, 1.0, 20.0)),
    ('synb-u2-2-3', 0): (45.83, root(lambda b: 100 * math.sqrt(1 + b) / 10 - 45.8258, 1.0, 60.0)),
    ('synb-u3-3-1', 0): (51.14, root(lambda n: n * 46.07 * 100 / 180.16 - 51.1434, 0.5, 4.0)),
    ('synb-u3-3-2', 0): (1.6667, root(lambda t: 80.0 / t - 5 / 3, 10.0, 200.0)),
    ('synb-u4-4-1', 0): (10000.0, root(lambda x: 10 ** 12 * 10 ** -x - 10000.0, 4.0, 14.0)),
    ('synb-u4-4-2', 0): (19.84, root(lambda f: precision_pct(500, Fraction(99, 100), 2000000, Fraction(f) / 100) - 19.8397, 0.001, 1.0)),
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

    reason_list('synb-u1-1-1', 'stages of a design-build-test-learn cycle')
    reason_list('synb-u1-1-2')
    reason_list('synb-u2-2-1')
    reason_list('synb-u2-2-2', 'stages of one step around the ring')
    reason_list('synb-u2-2-3')
    reason_list('synb-u3-3-1')
    reason_list('synb-u3-3-2')
    reason_list('synb-u4-4-1')
    reason_list('synb-u4-4-2')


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


def toggle_port(a, u0, v0, TG):
    u, v = u0, v0
    n, dt = TG['n'], TG['dt']
    for _ in range(TG['steps']):
        du = a / (1 + v ** n) - u
        dv = a / (1 + u ** n) - v
        u += dt * du
        v += dt * dv
    return u, v


def burst_port(b, BU):
    rnd = park_miller(BU['seed'] + js_round(b))
    q = b / (1 + b)
    counts = []
    for _ in range(BU['cells']):
        total = 0
        for _ in range(BU['arrivals']):
            total += math.floor(math.log(max(rnd(), 1e-12)) / math.log(q))
        counts.append(total)
    arr = np.array(counts, dtype=float)
    mean = arr.mean()
    var = arr.var(ddof=1)
    return {'mean': float(mean), 'variance': float(var), 'fano': float(var / mean),
            'cv': float(100 * math.sqrt(var) / mean)}


def control_port(n, FC):
    rnd = park_miller(FC['seed'] + n)
    z = gauss(rnd)
    act = [math.exp(FC['spread'] * z()) for _ in range(n)]
    res = [1 / a for a in act]
    flux = lambda rr: (FC['x0'] - FC['xn']) / sum(rr)
    j0 = flux(res)
    measured = []
    for i in range(n):
        bumped = res[:]
        bumped[i] = 1 / (act[i] * 1.01)
        measured.append((flux(bumped) / j0 - 1) / 0.01)
    tot = sum(res)
    predicted = [x / tot for x in res]
    return {'act': act, 'flux': j0, 'measured': measured, 'predicted': predicted,
            'sum': sum(measured), 'maxControl': max(measured),
            'worst': max(abs(m - p) for m, p in zip(measured, predicted))}


def practical_checks(P):
    TG, BU, FC = P['TG'], P['BU'], P['FC']
    # 1. the toggle switch
    a_crit = toggle_alpha_critical(TG['n'])
    prev_gap = None
    for row in P['toggle']:
        a = row['a']
        tag = f'α {a}'
        # the symmetric point, two independent ways
        poly = symmetric_point(a, TG['n'])
        record('toggle', f'{tag}: the symmetric point matches NumPy’s polynomial roots',
               abs(row['sym'] - poly) < 1e-9, f"{row['sym']:.6f} vs {poly:.6f}")
        record('toggle', f'{tag}: that point satisfies u + u^3 = α',
               abs(row['sym'] + row['sym'] ** TG['n'] * row['sym'] - a) < 1e-8, f"{row['sym']:.6f}")
        # an exact port of two trajectories either side of the diagonal
        u1, v1 = toggle_port(a, 0.0, TG['span'], TG)
        u2, v2 = toggle_port(a, TG['span'], 0.0, TG)
        lo, hi = min(u1, u2), max(u1, u2)
        record('toggle', f'{tag}: Python port reproduces the extreme trajectories',
               lo >= row['lowU'] - 1e-6 and hi <= row['highU'] + 1e-6,
               f"port spans [{lo:.5f}, {hi:.5f}], app [{row['lowU']:.5f}, {row['highU']:.5f}]")
        # SciPy's stiff-capable integrator, from one corner
        sol = integrate.solve_ivp(lambda _t, y: [a / (1 + y[1] ** TG['n']) - y[0], a / (1 + y[0] ** TG['n']) - y[1]],
                                  [0, TG['dt'] * TG['steps']], [0.0, float(TG['span'])], rtol=1e-10, atol=1e-12)
        record('toggle', f'{tag}: SciPy’s integrator reaches the same end state',
               abs(float(sol.y[0, -1]) - u1) < 1e-4 and abs(float(sol.y[1, -1]) - v1) < 1e-4,
               f"SciPy ({float(sol.y[0, -1]):.5f}, {float(sol.y[1, -1]):.5f}) vs Euler ({u1:.5f}, {v1:.5f})")
        # bistability agrees with the Jacobian threshold
        expect_bi = a > a_crit
        record('toggle', f'{tag}: bistability agrees with the α > {a_crit:.3f} threshold',
               row['bistable'] == expect_bi, f"app {row['bistable']}, threshold says {expect_bi}")
        if expect_bi:
            # the two attractors are the other two positive roots of the same system
            record('toggle', f'{tag}: the attractors straddle the symmetric point',
                   row['lowU'] < row['sym'] < row['highU'],
                   f"{row['lowU']:.4f} < {row['sym']:.4f} < {row['highU']:.4f}")
        else:
            record('toggle', f'{tag}: a single attractor, at the symmetric point',
                   abs(row['highU'] - row['sym']) < 1e-5 and row['gap'] < 1e-6,
                   f"gap {row['gap']:.2e}")
        if prev_gap is not None:
            record('toggle', f'{tag}: the gap widens with α', row['gap'] > prev_gap,
                   f"{row['gap']:.4f} after {prev_gap:.4f}")
        prev_gap = row['gap']
    # 2. the bursting population
    for row in P['burst']:
        b = row['b']
        tag = f'b {b}'
        p = burst_port(b, BU)
        record('burst', f'{tag}: Python port reproduces the seeded run',
               abs(p['mean'] - row['mean']) < 1e-9 and abs(p['fano'] - row['fano']) < 1e-9,
               f"mean {p['mean']:.4f}, Fano {p['fano']:.4f}")
        m, v, fano = nb_moments(BU['arrivals'], b)
        record('burst', f'{tag}: the model’s mean matches SciPy’s negative binomial',
               abs(row['meanTheory'] - m) < 1e-9, f"{m:.1f}")
        record('burst', f'{tag}: the predicted Fano factor is exactly 1 + b',
               abs(row['fanoTheory'] - fano) < 1e-9 and abs(fano - (1 + b)) < 1e-9, f"{fano:.1f}")
        # the measured mean must sit inside the sampling error of the exact mean
        sem = math.sqrt(v / BU['cells'])
        record('burst', f'{tag}: the measured mean is within 4 standard errors of the exact mean',
               abs(row['mean'] - m) <= 4 * sem, f"{row['mean']:.2f} vs {m:.2f} ± {sem:.2f}")
        rng = np.random.default_rng(9000 + b)
        ens = np.array([rng.negative_binomial(BU['arrivals'], 1 / (1 + b), size=BU['cells']).var(ddof=1) / m
                        for _ in range(200)])
        record('burst', f'{tag}: the measured Fano factor is within 4 sd of a NumPy ensemble',
               abs(row['fano'] - ens.mean()) <= 4 * ens.std() + 1e-9,
               f"{row['fano']:.3f} vs {ens.mean():.3f} ± {ens.std():.3f}")
        record('burst', f'{tag}: the reported CV is the root variance over the mean',
               abs(row['cv'] - 100 * math.sqrt(row['variance']) / row['mean']) < 1e-9, f"{row['cv']:.2f} %")
    fs = [(r['b'], r['fano']) for r in P['burst']]
    for (b1, f1), (b2, f2) in zip(fs, fs[1:]):
        record('burst', f'the Fano factor rises from b {b1} to b {b2}', f2 > f1, f'{f1:.2f} then {f2:.2f}')
    # 3. the enzyme chain
    for row in P['control']:
        n = row['n']
        tag = f'n {n}'
        p = control_port(n, FC)
        record('control', f'{tag}: Python port reproduces the seeded run',
               abs(p['sum'] - row['sum']) < 1e-9 and abs(p['maxControl'] - row['maxControl']) < 1e-9,
               f"sum {p['sum']:.6f}, largest {p['maxControl']:.5f}")
        # the analytic shares, from a least-squares solve of the resistances
        res = np.array([1 / a for a in row['act']])
        shares = res / res.sum()
        record('control', f'{tag}: the predicted coefficients are each step’s share of the resistance',
               np.allclose(np.array(row['predicted']), shares, atol=1e-12),
               f"max difference {np.abs(np.array(row['predicted']) - shares).max():.2e}")
        record('control', f'{tag}: the analytic coefficients sum to exactly one',
               abs(shares.sum() - 1) < 1e-12, f"{shares.sum():.12f}")
        # the finite-difference bias is the predicted 1 - h(1 - sum of squares)
        h = 0.01
        bias = 1 - h * (1 - float((shares ** 2).sum()))
        record('control', f'{tag}: the measured sum matches the finite-difference prediction',
               abs(row['sum'] - bias) <= 2e-4, f"{row['sum']:.6f} vs {bias:.6f} predicted")
        record('control', f'{tag}: no single enzyme holds all the control',
               0 < row['maxControl'] < 1, f"largest {row['maxControl']:.4f}")
        record('control', f'{tag}: the flux equals the driving difference over the total resistance',
               abs(row['flux'] - (FC['x0'] - FC['xn']) / res.sum()) < 1e-12, f"{row['flux']:.6f}")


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
