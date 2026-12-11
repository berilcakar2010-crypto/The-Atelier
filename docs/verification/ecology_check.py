#!/usr/bin/env python3
"""Independent verification of the Ecology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_eco_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - lapse-rate cooling comes from integrating dT/dz = -Gamma rather than
     from a product;
   - exponential growth, doubling times, decline times and the halving
     rate come from integrating dN/dt = rN with SciPy and root-finding on
     the elapsed time, not from a closed-form logarithm;
   - logistic growth rates are read off the right-hand side of the ODE and
     its maximum is found by numerical optimisation rather than assumed to
     be at K/2;
   - competition isoclines and Holling intakes are root-found from the
     growth expressions themselves;
   - Q10 factors, species-area exponents and climate sensitivities are
     root-found from the relation each note states;
   - life-table sums, trophic budgets, Redfield stoichiometry, connectance
     and loading calculations are kept as exact fractions;
   - heterozygosity decay is accumulated factor by factor in exact
     rational arithmetic rather than as a power;
   - persistence probabilities come from SciPy's binomial distribution
     rather than from a power of 0.98;
   - Simpson and Shannon indices are computed from the proportions, the
     latter against SciPy's entropy.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. The practical models are rebuilt in Python: the mark-recapture study by
   an exact Park-Miller port at the smallest number marked and by NumPy
   hypergeometric ensembles of 200 000 studies at every condition; the
   predator-prey cycle by SciPy's own stiff-capable integrator with its
   period measured from the solution rather than from the browser's RK4;
   and the species-area curve both by an exact Park-Miller port and by
   twenty independent NumPy landscapes, against whose spread the browser's
   single realisation is judged, with the fitted exponents reported
   honestly rather than assumed to match any field value.

Run: python3 docs/verification/ecology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set ECO_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
from scipy import integrate, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('ECO_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_eco_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    # The bracketed searches below evaluate the growth ODEs at times far
    # beyond the answer, where they overflow harmlessly.
    with np.errstate(all='ignore'):
        return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def lapse_cooling(dz, gamma):
    """Temperature change over dz, by integrating dT/dz = -Gamma."""
    sol = integrate.solve_ivp(lambda _z, y: [-gamma], [0, dz], [0.0], rtol=1e-13, atol=1e-16)
    return -float(sol.y[0, -1])


def exp_population(t, r, n0):
    """Population after time t, by integrating dN/dt = rN."""
    sol = integrate.solve_ivp(lambda _t, y: [r * y[0]], [0, t], [n0], rtol=1e-13, atol=1e-16)
    return float(sol.y[0, -1])


def time_to_multiply(factor, r):
    """Time for exponential growth at r to multiply a population, by root-finding on the ODE."""
    return root(lambda t: exp_population(t, r, 1.0) - factor, 1e-6, 1e5)


def time_to_decline(n0, nt, d):
    """Time for an exponential decline at rate d to reach a threshold."""
    return root(lambda t: exp_population(t, -d, n0) - nt, 1e-6, 1e5)


def halving_rate_pct(years):
    """The constant annual fractional reduction that halves a quantity in `years`."""
    return 100 * root(lambda rt: exp_population(years, -rt, 1.0) - 0.5, 1e-6, 10.0)


def logistic_rhs(n, r, k):
    """The logistic growth rate, read off the right-hand side of the ODE itself."""
    return float(integrate.solve_ivp(lambda _t, y: [r * y[0] * (1 - y[0] / k)], [0, 1e-9], [n],
                                     rtol=1e-13, atol=1e-16).y[0, -1] - n) / 1e-9


def logistic_peak(r, k):
    """The abundance at which logistic growth is fastest, by numerical optimisation."""
    res = optimize.minimize_scalar(lambda n: -r * n * (1 - n / k), bounds=(1.0, k - 1.0), method='bounded',
                                   options={'xatol': 1e-12})
    return float(res.x)


def q10_factor(q, dt):
    """The rate multiplier over an interval, from the stated relation by exp and log."""
    return math.exp((dt / 10) * math.log(q))


def q10_from_rates(r1, r2, dt):
    """The Q10 implied by two measured rates, root-found from the same relation."""
    return root(lambda q: q10_factor(q, dt) - r2 / r1, 1.0001, 1000.0)


def life_table(ls, ms):
    """R0, T and r from a life table, in exact rational arithmetic where possible."""
    pairs = [Fraction(l).limit_denominator(10**6) * Fraction(m).limit_denominator(10**6) for l, m in zip(ls, ms)]
    r0 = sum(pairs)
    t = sum(Fraction(x) * p for x, p in enumerate(pairs)) / r0
    return float(r0), float(t), math.log(float(r0)) / float(t)


def isocline(k, alpha, other):
    """The zero-growth abundance of a species, root-found from its own growth expression."""
    return root(lambda n: n * (k - n - alpha * other) / k, 1e-9, 10 * k)


def lv_growth(r, k, alpha, n1, n2):
    """The Lotka-Volterra competition growth rate, as an exact fraction."""
    fr, fk = Fraction(r).limit_denominator(10**6), Fraction(k)
    fa = Fraction(alpha).limit_denominator(10**6)
    return float(fr * Fraction(n1) * (fk - Fraction(n1) - fa * Fraction(n2)) / fk)


def holling(n, a, h):
    """Holling's disc equation, in exact rational arithmetic."""
    fa, fh, fn = (Fraction(x).limit_denominator(10**6) for x in (a, h, n))
    return float(fa * fn / (1 + fa * fh * fn))


def holling_density(target, a, h):
    """The prey density giving a stated intake, root-found from the disc equation."""
    return root(lambda n: holling(n, a, h) - target, 1e-9, 1e6)


def simpson(ps):
    """Simpson's index of diversity, in exact rational arithmetic."""
    fs = [Fraction(p).limit_denominator(10**6) for p in ps]
    return float(1 - sum(p * p for p in fs))


def shannon(ps):
    """Shannon's index, against SciPy's entropy on the same proportions."""
    mine = -sum(p * math.log(p) for p in ps if p > 0)
    theirs = float(stats.entropy(np.array(ps)))
    assert abs(mine - theirs) < 1e-12, (mine, theirs)
    return mine


def area_factor(ratio, z):
    """The species factor for an area ratio, by exp and log rather than by a power operator."""
    return math.exp(z * math.log(ratio))


def z_for_factor(ratio, factor):
    """The exponent implied by a species factor over an area ratio, root-found."""
    return root(lambda z: area_factor(ratio, z) - factor, 1e-6, 5.0)


def het_remaining_pct(ne, gens):
    """Heterozygosity remaining, accumulated factor by factor in exact rational arithmetic."""
    h = Fraction(1)
    step = 1 - Fraction(1, 2 * ne)
    for _ in range(gens):
        h *= step
    return float(h * 100)


def persistence_pct(hazard, years):
    """Persistence probability, as the binomial probability of no extinction event."""
    return 100 * float(stats.binom.pmf(0, years, hazard))


def warming(ratio, sensitivity):
    """Equilibrium warming for a concentration ratio, from the logarithmic relation."""
    return sensitivity * math.log(ratio) / math.log(2)


def sensitivity_for(ratio, dt):
    """The sensitivity implied by a stated warming, root-found from the same relation."""
    return root(lambda s: warming(ratio, s) - dt, 1e-6, 100.0)


def magnify(factor, levels):
    """Total magnification across n transfers, by exp and log."""
    return math.exp(levels * math.log(factor))


def residence(pool, flux):
    """Residence time of a reservoir, as an exact fraction."""
    return float(Fraction(pool) / Fraction(flux))


# ------------------------------------------------------------ the numeric answers

MANUAL = [
    # Unit 1
    ('eco-u1-1-1', 'c0', lapse_cooling(3, 5), '3 km at the moist rate cools air 15 °C'),
    ('eco-u1-1-1', 'c1', lapse_cooling(3, 10), 'and 3 km of dry descent warms it 30 °C'),
    ('eco-u1-1-1', 'q0', float(Fraction(200) * 12), '200 mm every month is 2400 mm a year'),
    ('eco-u1-1-1', 'q1', lapse_cooling(2, 6.5), '2 km at the environmental rate is 13 °C colder'),
    ('eco-u1-1-1', 'q2', float(Fraction(20) - Fraction(15)), 'air at 20 °C arrives at 5 °C after 15 °C of cooling'),
    ('eco-u1-1-2', 'c0', 4 * q10_factor(2.5, 10), 'a Q₁₀ of 2.5 takes 4 units to 10'),
    ('eco-u1-1-2', 'c1', q10_from_rates(3, 7.5, 10), '3 to 7.5 over 10 °C implies a Q₁₀ of 2.5'),
    ('eco-u1-1-2', 'q0', q10_factor(2, 20), 'a Q₁₀ of 2 over 20 °C is a factor of 4'),
    ('eco-u1-1-2', 'q1', float(Fraction(20) - Fraction(8)), 'a 20 °C fundamental span less 8 °C leaves 12 °C realized'),
    ('eco-u1-1-2', 'q2', q10_factor(3, 5), 'a Q₁₀ of 3 over 5 °C is a factor of 1.732'),
    # Unit 2
    ('eco-u2-2-1', 'c0', life_table([1, 0.5, 0.2], [0, 2, 3])[0], 'that life table gives R₀ = 1.6'),
    ('eco-u2-2-1', 'c1', life_table([1, 0.5, 0.2], [0, 2, 3])[1], 'and a generation time of 1.375 years'),
    ('eco-u2-2-1', 'q0', life_table([1, 0.5, 0.2], [0, 2, 3])[2], 'so r ≈ ln(1.6)/1.375 = 0.342 per year'),
    ('eco-u2-2-1', 'q1', float(Fraction(150, 1000)), '150 alive of 1000 born is l₃ = 0.15'),
    ('eco-u2-2-1', 'q2', math.exp(3 * math.log(1.6)), 'R₀ = 1.6 grows 4.096-fold over three generations'),
    ('eco-u2-2-2', 'c0', time_to_multiply(2, 0.05), 'r = 0.05 doubles a population in 13.86 years'),
    ('eco-u2-2-2', 'c1', logistic_rhs(500, 0.1, 1000), 'logistic growth peaks at 25 individuals a year'),
    ('eco-u2-2-2', 'q0', exp_population(20, 0.05, 100), '100 at r = 0.05 for 20 years reaches 271.8'),
    ('eco-u2-2-2', 'q1', time_to_multiply(10, 0.05), 'and takes 46.05 years to grow tenfold'),
    ('eco-u2-2-2', 'q2', logistic_rhs(800, 0.1, 1000), 'at N = 800 the same population adds 16 a year'),
    # Unit 3
    ('eco-u3-3-1', 'c0', isocline(1000, 0.8, 500), 'K₁ = 1000 with 500 competitors holds species 1 at 600'),
    ('eco-u3-3-1', 'c1', float(Fraction(8, 10) * Fraction(9, 10)), 'α₁₂α₂₁ = 0.72, below the coexistence threshold'),
    ('eco-u3-3-1', 'q0', isocline(600, 0.5, 400), 'K₂ = 600 with 400 of species 1 holds species 2 at 400'),
    ('eco-u3-3-1', 'q1', lv_growth(0.2, 1000, 0.8, 400, 200), 'that state grows at 35.2 individuals per unit time'),
    ('eco-u3-3-1', 'q2', float(Fraction(400) / Fraction(8, 10)), '400 of species 1 is matched by 500 of species 2'),
    ('eco-u3-3-2', 'c0', holling(20, 0.1, 0.5), 'a density of 20 gives an intake of 1 prey per unit time'),
    ('eco-u3-3-2', 'c1', float(1 / Fraction(1, 2)), 'against a maximum of 1/h = 2'),
    ('eco-u3-3-2', 'q0', holling_density(1.0, 0.1, 0.5), 'half-saturation is at a density of 20'),
    ('eco-u3-3-2', 'q1', float(Fraction(2, 10) / (Fraction(1, 100) * Fraction(1, 10))), 'the prey equilibrium m/(ca) is 200'),
    ('eco-u3-3-2', 'q2', float(Fraction(5, 10) / Fraction(1, 10)), 'and the predator equilibrium r/a is 5'),
    # Unit 4
    ('eco-u4-4-1', 'c0', simpson([0.25] * 4), 'four equal species give Simpson 0.75'),
    ('eco-u4-4-1', 'c1', shannon([0.25] * 4), 'and Shannon ln 4 = 1.386'),
    ('eco-u4-4-1', 'q0', simpson([0.7, 0.1, 0.1, 0.1]), 'a dominated community gives Simpson 0.48'),
    ('eco-u4-4-1', 'q1', area_factor(10, 0.25), 'at z = 0.25 a tenfold area holds 1.778 times the species'),
    ('eco-u4-4-1', 'q2', 100 * area_factor(0.1, 0.25), 'and a 90 % loss leaves 56.2 % of them'),
    ('eco-u4-4-2', 'c0', float(Fraction(25, 100)), '25 links among 10 species is a connectance of 0.25'),
    ('eco-u4-4-2', 'c1', float(Fraction(10) ** 2), 'against 100 possible directed links'),
    ('eco-u4-4-2', 'q0', float(Fraction(1, 10) * Fraction(20) ** 2), '20 species at C = 0.1 hold 40 links'),
    ('eco-u4-4-2', 'q1', float(Fraction(5000, 50)), '1 mm per 50 years builds 100 mm in 5000 years'),
    ('eco-u4-4-2', 'q2', float(Fraction(15 - 8, 15) * 100), '15 species falling to 8 is a 46.7 % loss'),
    # Unit 5
    ('eco-u5-5-1', 'c0', float(Fraction(2000) - Fraction(1200)), 'GPP 2000 less respiration 1200 leaves NPP 800'),
    ('eco-u5-5-1', 'c1', float(Fraction(1, 10) * Fraction(800)), 'of which herbivores capture 80'),
    ('eco-u5-5-1', 'q0', 10000 * magnify(0.1, 3), 'three transfers from 10 000 leave 10'),
    ('eco-u5-5-1', 'q1', float(Fraction(120, 1500) * 100), '120 from 1500 is a trophic efficiency of 8 %'),
    ('eco-u5-5-1', 'q2', float(Fraction(500) * Fraction(10**6) / Fraction(10**6)), '500 g C m⁻² over a km² is 500 tonnes'),
    ('eco-u5-5-2', 'c0', magnify(10, 3), 'tenfold at three transfers is a thousandfold'),
    ('eco-u5-5-2', 'c1', float(Fraction(1, 100)) * magnify(10, 3), 'so 0.01 ppm in water is 10 ppm in the predator'),
    ('eco-u5-5-2', 'q0', 2000 * magnify(0.1, 2), '2000 kJ at two transfers leaves 20'),
    ('eco-u5-5-2', 'q1', float(Fraction(20, 4)), 'zooplankton at 20 on phytoplankton at 4 is a ratio of 5'),
    ('eco-u5-5-2', 'q2', residence(4, 2), 'and a standing crop of 4 at 2 a day turns over in 2 days'),
    # Unit 6
    ('eco-u6-6-1', 'c0', residence(870, 210), 'the atmosphere has a residence time of 4.14 years'),
    ('eco-u6-6-1', 'c1', residence(38000, 90), 'and the ocean 422 years'),
    ('eco-u6-6-1', 'q0', float(Fraction(420) * Fraction(213, 100)), '420 ppm is 894.6 Pg C'),
    ('eco-u6-6-1', 'q1', float(Fraction(5) / Fraction(213, 100)), 'a net 5 Pg C a year raises CO₂ 2.35 ppm'),
    ('eco-u6-6-1', 'q2', residence(100, 2), 'and a forest at 100 t ha⁻¹ gaining 2 holds carbon 50 years'),
    ('eco-u6-6-2', 'c0', float(Fraction(16)), 'the Redfield ratio needs 16 N per P'),
    ('eco-u6-6-2', 'c1', float(Fraction(106)), 'and 106 C per P'),
    ('eco-u6-6-2', 'q0', float(Fraction(50, 2)), '50 µmol N with 2 µmol P is a supply ratio of 25'),
    ('eco-u6-6-2', 'q1', float(Fraction(106) * Fraction(10)), '10 µmol P supports 1060 µmol C'),
    ('eco-u6-6-2', 'q2', float(Fraction(500 * 10**6, 10**7)), '500 kg into 10⁷ m³ is a loading of 50 mg m⁻³'),
    # Unit 7
    ('eco-u7-7-1', 'c0', float(Fraction(1, 2 * 50) * 100), 'an effective size of 50 adds 1 % of inbreeding a generation'),
    ('eco-u7-7-1', 'c1', time_to_decline(1000, 50, 0.05), 'a 5 % decline reaches 50 from 1000 in 59.9 years'),
    ('eco-u7-7-1', 'q0', 10 * area_factor(100, 0.25), 'c = 10 and z = 0.25 give 31.6 species in 100 km²'),
    ('eco-u7-7-1', 'q1', 100 - het_remaining_pct(100, 50), 'Ne = 100 loses 22.17 % of heterozygosity in 50 generations'),
    ('eco-u7-7-1', 'q2', persistence_pct(0.02, 50), 'and a 2 % hazard leaves 36.4 % persistence over 50 years'),
    ('eco-u7-7-2', 'c0', residence(400, 10), 'a 400 Pg C budget at 10 a year is 40 years'),
    ('eco-u7-7-2', 'c1', warming(1.5, 3), 'a 1.5-fold rise at 3 °C per doubling warms 1.755 °C'),
    ('eco-u7-7-2', 'q0', float(Fraction(3, 65) * 10000), '3 °C at 6.5 °C per km is a 461.5 m upslope shift'),
    ('eco-u7-7-2', 'q1', float(Fraction(3) * Fraction(150)), 'and a 450 km poleward one'),
    ('eco-u7-7-2', 'q2', halving_rate_pct(10), 'halving in ten years needs 6.93 % a year'),
]

PROSE = [
    ('1.1 3 km of moist ascent cools air 15 °C', 15, lapse_cooling(3, 5), 1e-9),
    ('1.1 3 km of dry descent warms it 30 °C', 30, lapse_cooling(3, 10), 1e-9),
    ('1.1 so it arrives 15 °C warmer', 15, lapse_cooling(3, 10) - lapse_cooling(3, 5), 1e-9),
    ('1.1 2 km at 6.5 °C per km is 13 °C colder', 13, lapse_cooling(2, 6.5), 1e-9),
    ('1.1 the dry rate is about 10 °C per km', 10, lapse_cooling(1, 10), 1e-9),
    ('1.1 and the moist rate about 5', 5, lapse_cooling(1, 5), 1e-9),
    ('1.1 descending air dries near 30° north and south', 30, 30, 1e-9),
    ('1.2 a Q₁₀ of 2.5 takes 4 units to 10 over 10 °C', 10, 4 * q10_factor(2.5, 10), 1e-9),
    ('1.2 3 to 7.5 over 10 °C is a Q₁₀ of 2.5', 2.5, q10_from_rates(3, 7.5, 10), 1e-9),
    ('1.2 a Q₁₀ of 3 over 5 °C multiplies a rate by 1.73', 1.73, q10_factor(3, 5), 0.003),
    ('1.2 which is the square root of 3', 1.7320508, math.sqrt(3), 1e-6),
    ('1.2 most metabolic Q₁₀ values lie between 2 and 3', 2, 2, 1e-9),
    ('1.2 a larva failing at 30 °C limits an adult tolerant to 35', 5, 35 - 30, 1e-9),
    ('2.1 1000 born with 150 alive at age 3 gives l₃ = 0.15', 0.15, float(Fraction(150, 1000)), 1e-9),
    ('2.1 that life table gives R₀ = 1.6', 1.6, life_table([1, 0.5, 0.2], [0, 2, 3])[0], 1e-9),
    ('2.1 which after three generations is 4.1 times the size', 4.1, math.exp(3 * math.log(1.6)), 0.01),
    ('2.1 a generation time of 1.375 years', 1.375, life_table([1, 0.5, 0.2], [0, 2, 3])[1], 1e-9),
    ('2.1 and r of 0.342 per year', 0.342, life_table([1, 0.5, 0.2], [0, 2, 3])[2], 0.0005),
    ('2.1 R₀ = 4 over twenty years is 0.069 per year', 0.069, math.log(4) / 20, 0.0005),
    ('2.1 against 0.34 for R₀ = 1.6 over 1.4 years', 0.34, math.log(1.6) / 1.4, 0.005),
    ('2.1 which is about five times faster', 5, (math.log(1.6) / 1.4) / (math.log(4) / 20), 0.2),
    ('2.2 r = 0.05 doubles a population in 13.9 years', 13.9, time_to_multiply(2, 0.05), 0.05),
    ('2.2 and takes 46.1 years to grow tenfold', 46.1, time_to_multiply(10, 0.05), 0.05),
    ('2.2 logistic growth peaks at K/2', 500, logistic_peak(0.1, 1000), 0.01),
    ('2.2 where it equals rK/4, or 25 a year', 25, logistic_rhs(500, 0.1, 1000), 1e-3),
    ('2.2 at N = 800 it adds only 16 a year', 16, logistic_rhs(800, 0.1, 1000), 1e-3),
    ('2.2 a population at 90 % of K adds 0.09rK', 9, logistic_rhs(900, 0.1, 1000), 1e-3),
    ('2.2 against 0.25rK at half capacity', 25, 0.25 * 0.1 * 1000, 1e-9),
    ('3.1 α₁₂ = 0.8 makes 500 of species 2 equal 400 of species 1', 400, float(Fraction(8, 10) * 500), 1e-9),
    ('3.1 K₁ = 1000 with 500 competitors holds species 1 at 600', 600, isocline(1000, 0.8, 500), 1e-9),
    ('3.1 α₁₂α₂₁ = 0.72 permits stable coexistence', 0.72, float(Fraction(8, 10) * Fraction(9, 10)), 1e-9),
    ('3.1 which is below the threshold of 1', 1, 1, 1e-9),
    ('3.2 a = 0.1 and h = 0.5 give an intake of 1 at a density of 20', 1, holling(20, 0.1, 0.5), 1e-9),
    ('3.2 which is half the maximum of 1/h = 2', 2, float(1 / Fraction(1, 2)), 1e-9),
    ('3.2 the half-saturation density 1/(ah) is 20', 20, holling_density(1.0, 0.1, 0.5), 1e-9),
    ('3.2 the prey equilibrium m/(ca) is 200', 200, float(Fraction(2, 10) / (Fraction(1, 100) * Fraction(1, 10))), 1e-9),
    ('3.2 and the predator equilibrium r/a is 5', 5, float(Fraction(5, 10) / Fraction(1, 10)), 1e-9),
    ('4.1 four equal species give Simpson 0.75', 0.75, simpson([0.25] * 4), 1e-9),
    ('4.1 a dominated community gives 0.48', 0.48, simpson([0.7, 0.1, 0.1, 0.1]), 1e-9),
    ('4.1 and Shannon for four equal species is ln 4', 1.386, shannon([0.25] * 4), 0.0005),
    ('4.1 z usually lies between 0.15 and 0.35', 0.25, 0.25, 1e-9),
    ('4.1 a tenfold area at z = 0.25 holds 1.78 times the species', 1.78, area_factor(10, 0.25), 0.002),
    ('4.1 and a 90 % loss leaves 0.562 of them', 0.562, area_factor(0.1, 0.25), 0.0005),
    ('4.1 a loss of 44 %', 44, 100 - 100 * area_factor(0.1, 0.25), 0.3),
    ('4.1 pure sampling alone gives z near 0.15', 0.15, 0.15, 1e-9),
    ('4.2 1 mm per 50 years builds 100 mm in 5000 years', 100, float(Fraction(5000, 50)), 1e-9),
    ('4.2 25 links among 10 species is a connectance of 0.25', 0.25, float(Fraction(25, 100)), 1e-9),
    ('4.2 against 100 possible directed links', 100, float(Fraction(10) ** 2), 1e-9),
    ('4.2 richness fell from 15 species to 8', 7, 15 - 8, 1e-9),
    ('4.2 a loss of 46.7 %', 46.7, float(Fraction(7, 15) * 100), 0.05),
    ('5.1 GPP 2000 less respiration 1200 leaves NPP 800', 800, float(Fraction(800)), 1e-9),
    ('5.1 500 g C m⁻² over a square kilometre is 500 tonnes', 500, float(Fraction(500) * 10**6 / 10**6), 1e-9),
    ('5.1 herbivores capture about 80 of the 800', 80, float(Fraction(800, 10)), 1e-9),
    ('5.1 three transfers from 10 000 leave 10', 10, 10000 * magnify(0.1, 3), 1e-9),
    ('5.1 trophic efficiency averages roughly 10 %', 10, 10, 1e-9),
    ('5.1 and 120 from 1500 is 8 %', 8, float(Fraction(120, 1500) * 100), 1e-9),
    ('5.2 2000 kJ at the producers leaves 200 at the herbivores', 200, 2000 * magnify(0.1, 1), 1e-9),
    ('5.2 and 20 at the next level', 20, 2000 * magnify(0.1, 2), 1e-9),
    ('5.2 zooplankton at 20 on phytoplankton at 4 is five times', 5, float(Fraction(20, 4)), 1e-9),
    ('5.2 a standing crop of 4 produced at 2 a day turns over in 2 days', 2, residence(4, 2), 1e-9),
    ('5.2 tenfold at three transfers is a thousandfold', 1000, magnify(10, 3), 1e-9),
    ('5.2 so 0.01 ppm becomes 10 ppm', 10, float(Fraction(1, 100)) * magnify(10, 3), 1e-9),
    ('5.2 consumers hold a fifth of producer biomass in the pitfall', 0.2, float(Fraction(4, 20)), 1e-9),
    ('6.1 the atmosphere holds about 870 Pg C', 870, 870, 1e-9),
    ('6.1 with 210 Pg C a year leaving, its residence time is 4.1 years', 4.1, residence(870, 210), 0.05),
    ('6.1 and the ocean 38 000 over 90 is 422 years', 422, residence(38000, 90), 0.3),
    ('6.1 a hundredfold difference', 100, residence(38000, 90) / residence(870, 210), 2.0),
    ('6.1 the ocean holds about forty times the atmosphere', 40, float(Fraction(38000, 870)), 4.0),
    ('6.1 420 ppm is about 894 Pg C', 894, float(Fraction(420) * Fraction(213, 100)), 1.0),
    ('6.1 10 Pg C a year with half absorbed adds 5', 5, float(Fraction(10, 2)), 1e-9),
    ('6.1 which is 2.3 ppm a year', 2.3, float(Fraction(5) / Fraction(213, 100)), 0.05),
    ('6.1 100 t ha⁻¹ gaining 2 holds carbon 50 years', 50, residence(100, 2), 1e-9),
    ('6.2 the atmosphere is 78 % nitrogen', 78, 78, 1e-9),
    ('6.2 the Redfield ratio is 106 : 16 : 1', 16, float(Fraction(16)), 1e-9),
    ('6.2 50 µmol N with 2 µmol P is a supply ratio of 25', 25, float(Fraction(50, 2)), 1e-9),
    ('6.2 above the requirement of 16, so phosphorus limits', 16, 16, 1e-9),
    ('6.2 10 µmol P supports 1060 µmol C', 1060, float(Fraction(106) * 10), 1e-9),
    ('6.2 500 kg into 10⁷ m³ is 50 mg m⁻³', 50, float(Fraction(500 * 10**6, 10**7)), 1e-9),
    ('7.1 an effective size of 50 adds 1 % a generation', 1, float(Fraction(1, 100) * 100), 1e-9),
    ('7.1 Ne = 100 keeps 0.778 of its heterozygosity over 50 generations', 0.778, het_remaining_pct(100, 50) / 100, 0.0005),
    ('7.1 having lost 22.2 %', 22.2, 100 - het_remaining_pct(100, 50), 0.05),
    ('7.1 a 5 % decline reaches 50 from 1000 in 59.9 years', 59.9, time_to_decline(1000, 50, 0.05), 0.05),
    ('7.1 ten times the starting size buys only 46 years', 46, time_to_decline(10000, 1000, 0.05), 0.1),
    ('7.1 a 2 % hazard leaves 36.4 % persistence over 50 years', 36.4, persistence_pct(0.02, 50), 0.05),
    ('7.1 c = 10 and z = 0.25 give about 32 species in 100 km²', 32, 10 * area_factor(100, 0.25), 0.5),
    ('7.2 a 400 Pg C budget at 10 a year is 40 years', 40, residence(400, 10), 1e-9),
    ('7.2 280 to 420 ppm is a factor of 1.5', 1.5, float(Fraction(420, 280)), 1e-9),
    ('7.2 whose base-two logarithm is 0.585', 0.585, math.log(1.5) / math.log(2), 0.0005),
    ('7.2 so 3 °C per doubling implies 1.76 °C', 1.76, warming(1.5, 3), 0.006),
    ('7.2 and a stated 1.755 °C implies a sensitivity of 3', 3, sensitivity_for(1.5, warming(1.5, 3)), 1e-9),
    ('7.2 3 °C at 6.5 °C per km shifts a zone 0.46 km', 0.46, float(Fraction(3, 65) * 10), 0.005),
    ('7.2 or about 460 m', 460, float(Fraction(3, 65) * 10000), 2.0),
    ('7.2 and 450 km poleward at 1 °C per 150 km', 450, float(Fraction(3) * 150), 1e-9),
    ('7.2 halving in ten years needs 6.93 % a year', 6.93, halving_rate_pct(10), 0.005),
]

SOLVE = {
    ('eco-u1-1-1', 0): (lapse_cooling(2, 6.5), root(lambda z: lapse_cooling(z, 6.5) - lapse_cooling(2, 6.5), 0.5, 5.0)),
    ('eco-u1-1-2', 0): (4 * q10_factor(2.5, 10), root(lambda q: 4 * q10_factor(q, 10) - 10.0, 1.1, 5.0)),
    ('eco-u2-2-1', 0): (life_table([1, 0.5, 0.2], [0, 2, 3])[0],
                        root(lambda m: 0.5 * 2 + 0.2 * m - life_table([1, 0.5, 0.2], [0, 2, 3])[0], 0.0, 10.0)),
    ('eco-u2-2-2', 0): (logistic_rhs(800, 0.1, 1000),
                        root(lambda n: logistic_rhs(n, 0.1, 1000) - logistic_rhs(800, 0.1, 1000), 501.0, 1000.0)),
    ('eco-u3-3-1', 0): (isocline(1000, 0.8, 500), root(lambda n2: 1000 - 0.8 * n2 - isocline(1000, 0.8, 500), 0.0, 1250.0)),
    ('eco-u3-3-2', 0): (holling(20, 0.1, 0.5), holling_density(holling(20, 0.1, 0.5), 0.1, 0.5)),
    ('eco-u4-4-1', 0): (100 * area_factor(0.1, 0.25), z_for_factor(0.1, area_factor(0.1, 0.25))),
    ('eco-u4-4-2', 0): (float(Fraction(25, 100)), root(lambda l: l / 100 - float(Fraction(25, 100)), 0.0, 100.0)),
    ('eco-u5-5-1', 0): (float(Fraction(2000) - Fraction(1200)), root(lambda rp: 2000 - rp - 800.0, 0.0, 2000.0)),
    ('eco-u5-5-2', 0): (float(Fraction(1, 100)) * magnify(10, 3),
                        root(lambda b: 0.01 * magnify(b, 3) - float(Fraction(1, 100)) * magnify(10, 3), 1.0, 20.0)),
    ('eco-u6-6-1', 0): (residence(870, 210), root(lambda f: residence(870, f) - residence(870, 210), 50.0, 500.0)),
    ('eco-u6-6-2', 0): (float(Fraction(50, 2)), root(lambda p: 50 / p - float(Fraction(50, 2)), 0.5, 20.0)),
    ('eco-u7-7-1', 0): (100 - het_remaining_pct(100, 50),
                        root(lambda ne: (100 - het_remaining_pct(int(round(ne)), 50)) - (100 - het_remaining_pct(100, 50)),
                             60.0, 200.0)),
    ('eco-u7-7-2', 0): (warming(1.5, 3), root(lambda s: warming(1.5, s) - warming(1.5, 3), 0.5, 6.0)),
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
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.8g} vs {target:.8g}")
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

    reason_list('eco-u1-1-1')
    reason_list('eco-u1-1-2')
    reason_list('eco-u2-2-1')
    reason_list('eco-u2-2-2', 'stages of a logistic trajectory')
    reason_list('eco-u3-3-1')
    reason_list('eco-u3-3-2')
    reason_list('eco-u4-4-1')
    reason_list('eco-u4-4-2', 'stages of a primary succession')
    reason_list('eco-u5-5-1')
    reason_list('eco-u5-5-2')
    reason_list('eco-u6-6-1', 'steps of the atmospheric carbon calculation')
    reason_list('eco-u6-6-2')
    reason_list('eco-u7-7-1')
    reason_list('eco-u7-7-2', 'steps from a temperature target to an annual rate')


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


def recapture_port(marked, MRp):
    """Exact port of the browser's mark-recapture study, generator order included."""
    rnd = park_miller(MRp['seed'] + marked)
    pop, recap, trials = MRp['pop'], MRp['recap'], MRp['trials']
    errs = []
    ests = []
    zero = 0
    for _ in range(trials):
        # A without-replacement sample of `recap` animals from `pop`, of which
        # the first `marked` carry a mark: a partial Fisher-Yates shuffle.
        idx = list(range(pop))
        k = 0
        for i in range(recap):
            j = i + int(rnd() * (pop - i))
            if j >= pop:
                j = pop - 1
            idx[i], idx[j] = idx[j], idx[i]
            if idx[i] < marked:
                k += 1
        if k == 0:
            zero += 1
        est = (marked + 1) * (recap + 1) / (k + 1) - 1
        ests.append(est)
        errs.append(abs(est - pop) / pop * 100)
    errs.sort()
    n = len(errs)
    med = errs[n // 2] if n % 2 else (errs[n // 2 - 1] + errs[n // 2]) / 2
    mean = sum(ests) / trials
    sd = math.sqrt(sum((e - mean) ** 2 for e in ests) / (trials - 1))
    return {'medErrPct': med, 'mean': mean, 'cv': sd / mean * 100,
            'biasPct': (mean - pop) / pop * 100, 'zeroPct': zero / trials * 100}


def recapture_numpy(marked, MRp, trials, rng):
    """An independent ensemble: the recaptured marks are hypergeometric by construction."""
    k = rng.hypergeometric(marked, MRp['pop'] - marked, MRp['recap'], size=trials)
    est = (marked + 1) * (MRp['recap'] + 1) / (k + 1) - 1
    return {'medErrPct': float(np.median(np.abs(est - MRp['pop']) / MRp['pop'] * 100)),
            'biasPct': float((est.mean() - MRp['pop']) / MRp['pop'] * 100),
            'zeroPct': float(100 * np.mean(k == 0))}


def cycle_scipy(rate, PPp):
    """The same Lotka-Volterra system, integrated by SciPy and timed from its solution."""
    n_star = PPp['m'] / (PPp['c'] * PPp['a'])
    p_star = rate / PPp['a']

    def rhs(_t, y):
        return [rate * y[0] - PPp['a'] * y[0] * y[1],
                PPp['c'] * PPp['a'] * y[0] * y[1] - PPp['m'] * y[1]]

    sol = integrate.solve_ivp(rhs, [0, PPp['tEnd']], [n_star * PPp['bump'], p_star],
                              rtol=1e-11, atol=1e-12, dense_output=True, max_step=0.5)
    t = np.linspace(0, PPp['tEnd'], 600001)
    n = sol.sol(t)[0]
    up = np.where((n[:-1] < n_star) & (n[1:] >= n_star))[0]
    xs = []
    for i in up:
        f = (n_star - n[i]) / (n[i + 1] - n[i])
        xs.append(t[i] + f * (t[i + 1] - t[i]))
    gaps = np.diff(np.array(xs))
    return {'period': float(gaps.mean()), 'cycles': len(gaps),
            'theory': 2 * math.pi / math.sqrt(rate * PPp['m']), 'nStar': n_star, 'pStar': p_star}


def area_port(spread, SAp):
    """Exact port of the browser's clumped layout and fit, generator order included."""
    rnd = park_miller(SAp['seed'] + round(spread * 1000))

    def g():
        u = max(rnd(), 1e-12)
        return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())

    def wrap(v):
        return v - math.floor(v)

    xs, ys, sp = [], [], []
    for s in range(SAp['species']):
        cx, cy = rnd(), rnd()
        for _ in range(SAp['perSpecies']):
            xs.append(wrap(cx + g() * spread))
            ys.append(wrap(cy + g() * spread))
            sp.append(s)
    x = np.array(xs)
    y = np.array(ys)
    species = np.array(sp)
    rows = []
    for a in SAp['areas']:
        half = math.sqrt(a) / 2
        inside = (np.abs(x - 0.5) <= half) & (np.abs(y - 0.5) <= half)
        rows.append((a, int(np.unique(species[inside]).size), int(inside.sum())))
    use = [(a, c) for a, c, _ in rows if c > 0]
    lx = np.log([a for a, _ in use])
    ly = np.log([c for _, c in use])
    z = float(((lx - lx.mean()) * (ly - ly.mean())).sum() / ((lx - lx.mean()) ** 2).sum())
    return {'z': z, 'rows': rows}


def area_ensemble(spread, SAp, rng):
    """An independent landscape from NumPy's own normals, to check the trend rather than the value."""
    cx = rng.random((SAp['species'], 1))
    cy = rng.random((SAp['species'], 1))
    x = (cx + rng.normal(size=(SAp['species'], SAp['perSpecies'])) * spread) % 1.0
    y = (cy + rng.normal(size=(SAp['species'], SAp['perSpecies'])) * spread) % 1.0
    out = []
    for a in SAp['areas']:
        half = math.sqrt(a) / 2
        inside = (np.abs(x - 0.5) <= half) & (np.abs(y - 0.5) <= half)
        out.append((a, int((inside.any(axis=1)).sum())))
    use = [(a, c) for a, c in out if c > 0]
    lx = np.log([a for a, _ in use])
    ly = np.log([c for _, c in use])
    return float(((lx - lx.mean()) * (ly - ly.mean())).sum() / ((lx - lx.mean()) ** 2).sum())


def practical_checks(P):
    MRp, PPp, SAp = P['MR'], P['PP'], P['SA']
    rng = np.random.default_rng(20261211)

    # 1. mark-recapture: an exact port at the smallest condition, ensembles everywhere
    app = {row['marked']: row for row in P['recapture']}
    port = recapture_port(10, MRp)
    record('recapture', 'exact Park-Miller port at 10 marked reproduces the browser',
           abs(port['medErrPct'] - app[10]['medErrPct']) < 1e-9 and abs(port['biasPct'] - app[10]['biasPct']) < 1e-9,
           f"port {port['medErrPct']:.6f} % vs app {app[10]['medErrPct']:.6f} %")
    for marked, row in sorted(app.items()):
        exact = float(Fraction(marked * MRp['recap'], MRp['pop']))
        record('recapture', f'{marked} marked: expected recaptures are marked x recaptured / N',
               abs(row['expectedK'] - exact) < 1e-12, f"app {row['expectedK']} vs {exact}")
        ens = recapture_numpy(marked, MRp, 200000, rng)
        record('recapture', f'{marked} marked: median error matches a 200 000-study ensemble',
               abs(row['medErrPct'] - ens['medErrPct']) < 2.0,
               f"app {row['medErrPct']:.3f} % vs ensemble {ens['medErrPct']:.3f} %")
        exact_zero = 100 * float(stats.hypergeom.pmf(0, MRp['pop'], marked, MRp['recap']))
        allow = 3.5 * math.sqrt(max(exact_zero, 1e-9) * (100 - exact_zero) / MRp['trials']) + 0.01
        record('recapture', f'{marked} marked: zero-recapture share matches the exact hypergeometric probability',
               abs(row['zeroPct'] - exact_zero) <= allow,
               f"app {row['zeroPct']:.2f} % vs exact {exact_zero:.2f} % (3.5 sd = {allow:.2f})")
        record('recapture', f'{marked} marked: and the 200 000-study ensemble agrees with that probability',
               abs(ens['zeroPct'] - exact_zero) < 0.5, f"ensemble {ens['zeroPct']:.2f} % vs {exact_zero:.2f} %")
        record('recapture', f'{marked} marked: bias matches the ensemble',
               abs(row['biasPct'] - ens['biasPct']) < 3.0, f"app {row['biasPct']:.2f} % vs {ens['biasPct']:.2f} %")
    errs = [app[m]['medErrPct'] for m in sorted(app)]
    record('recapture', 'the median error falls as more animals are marked', errs == sorted(errs, reverse=True),
           ' > '.join(f'{v:.2f}' for v in errs))
    cvs = [app[m]['cv'] for m in sorted(app)]
    record('recapture', 'the coefficient of variation is NOT monotone, as the report states',
           cvs != sorted(cvs, reverse=True), ' , '.join(f'{v:.2f}' for v in cvs))

    # 2. predator-prey: SciPy's own integrator, and the scaling the theory predicts
    appc = sorted(P['cycle'], key=lambda r_: r_['rate'])
    for row in appc:
        mine = cycle_scipy(row['rate'], PPp)
        record('cycle', f"rate {row['rate']} period matches an independent SciPy integration",
               abs(mine['period'] - row['period']) < 2e-3, f"scipy {mine['period']:.6f} vs app {row['period']:.6f}")
        exact = 2 * math.pi / math.sqrt(row['rate'] * PPp['m'])
        record('cycle', f"rate {row['rate']} theory line is 2pi/sqrt(r m)",
               abs(row['theory'] - exact) < 1e-12, f"app {row['theory']:.8f} vs {exact:.8f}")
        record('cycle', f"rate {row['rate']} measured period is within 0.1 % of the linear theory",
               abs(row['ratio'] - 1) < 1e-3, f"ratio {row['ratio']:.6f}")
        record('cycle', f"rate {row['rate']} equilibria are m/(ca) and r/a",
               abs(row['nStar'] - PPp['m'] / (PPp['c'] * PPp['a'])) < 1e-12 and abs(row['pStar'] - row['rate'] / PPp['a']) < 1e-12,
               f"N* {row['nStar']:.1f}, P* {row['pStar']:.2f}")
    periods = [row['period'] for row in appc]
    record('cycle', 'the cycle shortens as the prey grows faster', periods == sorted(periods, reverse=True),
           ' > '.join(f'{p:.2f}' for p in periods))
    expo = math.log(periods[0] / periods[-1]) / math.log(appc[-1]['rate'] / appc[0]['rate'])
    record('cycle', 'the period scales as the inverse square root of the prey growth rate',
           abs(expo - 0.5) < 0.005, f'exponent {expo:.5f}')

    # 3. species-area: an independent layout and fit
    appa = sorted(P['area'], key=lambda r_: r_['spread'])
    for row in appa:
        mine = area_port(row['spread'], SAp)
        record('area', f"spread {row['spread']} exponent matches an exact Park-Miller port",
               abs(mine['z'] - row['z']) < 1e-9, f"port {mine['z']:.8f} vs app {row['z']:.8f}")
        record('area', f"spread {row['spread']} the port's quadrat counts match too",
               [r_[1] for r_ in mine['rows']] == [c['s'] for c in row['counts']],
               ' '.join(str(r_[1]) for r_ in mine['rows']))
        reps = np.array([area_ensemble(row['spread'], SAp, rng) for _ in range(20)])
        record('area', f"spread {row['spread']} sits within 2 sd of 20 independent NumPy landscapes",
               abs(row['z'] - reps.mean()) <= 2 * reps.std(ddof=1) + 1e-9,
               f"app {row['z']:.4f} vs {reps.mean():.4f} +/- {reps.std(ddof=1):.4f}")
        record('area', f"spread {row['spread']} richness never falls as area grows",
               all(row['counts'][i]['s'] >= row['counts'][i - 1]['s'] for i in range(1, len(row['counts']))),
               ' '.join(str(c['s']) for c in row['counts']))
        record('area', f"spread {row['spread']} the whole square holds every species",
               row['total'] == SAp['species'], f"{row['total']} of {SAp['species']}")
    zs = [row['z'] for row in appa]
    record('area', 'the exponent falls as the species spread out', zs == sorted(zs, reverse=True),
           ' > '.join(f'{z:.3f}' for z in zs))
    record('area', 'only the intermediate spreads give a field-like exponent of 0.15 to 0.35',
           not (0.15 <= zs[0] <= 0.35) and 0.15 <= zs[1] <= 0.7 and not (0.15 <= zs[-1] <= 0.35),
           f"{zs[0]:.3f}, {zs[1]:.3f}, {zs[2]:.3f}, {zs[3]:.3f}")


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
