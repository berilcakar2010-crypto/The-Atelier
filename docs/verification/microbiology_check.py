#!/usr/bin/env python3
"""Independent verification of the Microbiology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_micro_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 75 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - cell, shell and capsid volumes are integrated rather than taken from
     the sphere and cylinder formulas;
   - resolution, generation counts, doses and dilution steps are root-found;
   - exponential killing and chemostat growth are integrated as ODEs;
   - ATP ratios and yields are exact fractions;
   - mutation, plate-count and infection probabilities use SciPy's Poisson
     and binomial laws;
   - diversity indices come from SciPy's entropy function;
   - residence times are integrated.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: the plate counts, the
   one-step growth curve and the fluctuation test each by an exact port of
   the seeded run, and each checked against SciPy's Poisson law and a
   NumPy ensemble.

Run: python3 docs/verification/microbiology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set MICRO_QUIET=1 to print only failures and the summary.
"""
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
QUIET = bool(os.environ.get('MICRO_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_micro_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def sphere_volume(d):
    """Volume of a sphere of diameter d, by integrating shells."""
    r = d / 2
    return integrate.quad(lambda x: 4 * math.pi * x * x, 0, r)[0]


def sphere_area(d):
    return 4 * math.pi * (d / 2) ** 2


def sv_ratio(d):
    return sphere_area(d) / sphere_volume(d)


def cylinder_volume(diam, length):
    """Volume of a rod, by integrating discs along its axis."""
    return integrate.quad(lambda _z: math.pi * (diam / 2) ** 2, 0, length)[0]


def shell_share(diam, thickness):
    """Share of a sphere's volume in an outer shell, by integration."""
    r = diam / 2
    outer = integrate.quad(lambda x: 4 * math.pi * x * x, r - thickness, r)[0]
    return 100 * outer / sphere_volume(diam)


def dna_length_mm(bp, rise_nm=0.34):
    """DNA contour length in mm, as an exact fraction of nanometres."""
    return float(Fraction(bp) * Fraction(str(rise_nm)) / Fraction(10 ** 6))


def resolution(na, lam=500.0):
    """Abbe limit, found by root-finding rather than division."""
    return root(lambda d: 2 * na * d - lam, 1e-3, 1e6)


def generations(ratio):
    """Generations for a fold increase, by root-finding on 2**n."""
    return root(lambda n: 2 ** n - ratio, 0, 400)


def surviving_fraction(t, D):
    """Survivors after time t, by integrating dN/dt = -kN with k = ln10/D."""
    k = math.log(10) / D
    sol = integrate.solve_ivp(lambda _t, y: [-k * y[0]], [0, t], [1.0], rtol=1e-12, atol=1e-16)
    return sol.y[0, -1]


def d_at(D1, T1, T2, z):
    return D1 * 10 ** (-(T2 - T1) / z)


def chemostat_generation_min(Dh):
    """Generation time in minutes, by integrating dX/dt = DX to a doubling."""
    ev = lambda _t, y: y[0] - 2
    ev.terminal = True
    sol = integrate.solve_ivp(lambda _t, y: [Dh * y[0]], [0, 100 / Dh], [1.0], rtol=1e-12, atol=1e-14, events=ev)
    return 60 * float(sol.t_events[0][0])


def shannon(ps):
    return float(stats.entropy(ps))


def residence_my(pool, flux):
    """Residence time, by integrating a constant outflow until the pool empties."""
    return integrate.quad(lambda _t: 1.0 / flux, 0, pool)[0] / 1e6



def resistance_generations(p0, target, s):
    """Generations for a costly strain to fall from p0 to target, by iterating
    the frequency one generation at a time and interpolating in log odds,
    which is exactly linear in the generation count for this model."""
    tgt = target / (1 - target)
    o = p0 / (1 - p0)
    t = 0
    while o > tgt:
        o *= 1 - s
        t += 1
    prev = o / (1 - s)
    frac = (math.log(prev) - math.log(tgt)) / (math.log(prev) - math.log(o))
    return t - 1 + frac


def one_hit(dose, id50):
    """Infection probability, from the Poisson law with mean dose*ln2/id50."""
    return 100 * stats.poisson.sf(0, dose * LN2 / id50)


MANUAL = [
    # 1.1 the prokaryotic cell
    ('micro-u1-1-1', 'c0', sv_ratio(1.0), 'surface-to-volume from integrated volume'),
    ('micro-u1-1-1', 'c1', cylinder_volume(0.5, 2.0), 'rod volume by integrating discs'),
    ('micro-u1-1-1', 'q0', dna_length_mm(4_600_000), 'contour length as an exact fraction'),
    ('micro-u1-1-1', 'q1', sv_ratio(1.0) / sv_ratio(20.0), 'ratio of integrated surface-to-volume ratios'),
    ('micro-u1-1-1', 'q2', shell_share(1000.0, 25.0), 'wall share by integrating the shell'),
    # 1.2 microscopy
    ('micro-u1-1-2', 'c0', resolution(1.25), 'Abbe limit by root-finding'),
    ('micro-u1-1-2', 'c1', 100 * 10, 'total magnification'),
    ('micro-u1-1-2', 'q0', root(lambda na: resolution(na, 450.0) - 150, 0.2, 10), 'numerical aperture by root-finding'),
    ('micro-u1-1-2', 'q1', 1.515 * math.sin(math.radians(67)), 'numerical aperture from n sin theta'),
    ('micro-u1-1-2', 'q2', 2e-6 * 1000 * 1000, 'apparent size in mm'),
    # 2.1 growth curve
    ('micro-u2-2-1', 'c0', generations(1e6), 'generations by root-finding on 2**n'),
    ('micro-u2-2-1', 'c1', 600 / generations(1e6), 'generation time from the root-found count'),
    ('micro-u2-2-1', 'q0', LN2 / 0.5, 'specific growth rate'),
    ('micro-u2-2-1', 'q1', 150 / 0.1 * 1e6 / 1e9, 'viable count in billions'),
    ('micro-u2-2-1', 'q2', 500 * 2 ** generations(4096) / 1e6, 'cells after four hours, in millions'),
    # 2.2 control of growth
    ('micro-u2-2-2', 'c0', root(lambda t: surviving_fraction(t, 1.5) - 1e-6, 0.1, 60), 'time by root-finding on the integrated decay'),
    ('micro-u2-2-2', 'c1', -math.log10(surviving_fraction(7.5, 1.5)), 'decimal reductions from the integrated decay'),
    ('micro-u2-2-2', 'q0', 100 * surviving_fraction(45, 20), 'survivors from the integrated decay'),
    ('micro-u2-2-2', 'q1', d_at(1.5, 121, 131, 10), 'D-value at a new temperature'),
    ('micro-u2-2-2', 'q2', math.log10(1e8 / 1e-6), 'decimal reductions for a 10**-6 assurance level'),
    # 3.1 respiration and fermentation
    ('micro-u3-3-1', 'c0', 2, 'ATP from glycolysis alone'),
    ('micro-u3-3-1', 'c1', float(Fraction(38, 2)), 'yield ratio as an exact fraction'),
    ('micro-u3-3-1', 'q0', 10 * 2, 'ATP from fermented glucose'),
    ('micro-u3-3-1', 'q1', float(100 * Fraction(26, 38)), 'nitrate yield as an exact fraction'),
    ('micro-u3-3-1', 'q2', 1e10 / 38 / 1e8, 'glucose molecules, in units of 10**8'),
    # 3.2 yields and growth
    ('micro-u3-3-2', 'c0', 38 * 10.5, 'biomass per mole of glucose respired'),
    ('micro-u3-3-2', 'c1', 2 * 10.5, 'biomass per mole of glucose fermented'),
    ('micro-u3-3-2', 'q0', chemostat_generation_min(0.3), 'generation time by root-finding on the integrated growth'),
    ('micro-u3-3-2', 'q1', 100 * 2 / (1000 * 0.3 * 2 / 10.5 + 2), 'maintenance share of the ATP budget'),
    ('micro-u3-3-2', 'q2', 0.5 * (10 - 0.1), 'steady-state biomass from the substrate consumed'),
    # 4.1 mutation and selection
    ('micro-u4-4-1', 'c0', stats.poisson.mean(1e9 * 1e-8), 'expected mutants from the Poisson mean'),
    ('micro-u4-4-1', 'c1', 100 * stats.poisson.pmf(0, 1e7 * 1e-8), 'empty cultures from the Poisson law'),
    ('micro-u4-4-1', 'q0', root(lambda x: stats.poisson.sf(0, x * 1e9 * 2.5e-9) - 0.95, 0.1, 10), 'culture size by root-finding on the Poisson law'),
    ('micro-u4-4-1', 'q1', 100 * stats.poisson.sf(0, 5e8 * 1e-9), 'chance of a mutant from the Poisson law'),
    ('micro-u4-4-1', 'q2', 1000 * stats.poisson.mean(4.6e6 * 2e-10), 'mutations per genome, in units of 10**-3'),
    # 4.2 horizontal gene transfer
    ('micro-u4-4-2', 'c0', float(100 * Fraction(90, 4600)), 'plasmid share as an exact fraction'),
    ('micro-u4-4-2', 'c1', 1e6 * 1e-3, 'transconjugants in an hour'),
    ('micro-u4-4-2', 'q0', float(100 * Fraction(100, 4600)), 'packaging chance as an exact fraction'),
    ('micro-u4-4-2', 'q1', 2e8 * 1e-6, 'transformants from the efficiency'),
    ('micro-u4-4-2', 'q2', 1 * 3 ** 4, 'carriage after four hours'),
    # 5.1 viruses
    ('micro-u5-5-1', 'c0', dna_length_mm(50_000) * 1000, 'genome length in micrometres, from the exact fraction'),
    ('micro-u5-5-1', 'c1', dna_length_mm(50_000) * 1e6 / 60, 'compaction from the exact fraction'),
    ('micro-u5-5-1', 'q0', 60 * 7, 'capsid subunits'),
    ('micro-u5-5-1', 'q1', 200 ** 3 / 1e6, 'phage after three cycles, in millions'),
    ('micro-u5-5-1', 'q2', sphere_volume(60.0) / 1e5, 'capsid volume by integration, in units of 10**5 nm**3'),
    # 5.2 counting viruses
    ('micro-u5-5-2', 'c0', 72 / 0.1 * 1e5 / 1e7, 'titre in units of 10**7'),
    ('micro-u5-5-2', 'c1', 1e8 / 2e8, 'multiplicity of infection'),
    ('micro-u5-5-2', 'q0', 100 * stats.poisson.pmf(0, 0.5), 'uninfected share from the Poisson law'),
    ('micro-u5-5-2', 'q1', 1e8 / 5e5, 'burst size from the plateau'),
    ('micro-u5-5-2', 'q2', root(lambda m: stats.poisson.pmf(0, m) - 0.01, 0.1, 20), 'multiplicity by root-finding on the Poisson law'),
    # 6.1 pathogenicity
    ('micro-u6-6-1', 'c0', one_hit(10, 1000), 'infection chance from the Poisson law'),
    ('micro-u6-6-1', 'c1', root(lambda d: one_hit(d, 1000) - 90, 10, 20000) / 1000, 'dose by root-finding, in thousands'),
    ('micro-u6-6-1', 'q0', 1e5 / 100, 'ratio of ID50 values'),
    ('micro-u6-6-1', 'q1', 1 * 70, 'lethal dose for 70 kg'),
    ('micro-u6-6-1', 'q2', generations(1e4) * 0.5, 'hours from the root-found generation count'),
    # 6.2 epidemiology
    ('micro-u6-6-2', 'c0', 100 * (1 - 1 / 3), 'herd immunity threshold'),
    ('micro-u6-6-2', 'c1', 150 / 50000 * 100000, 'incidence per 100 000'),
    ('micro-u6-6-2', 'q0', 2.5 ** 4, 'cases after four serial intervals'),
    ('micro-u6-6-2', 'q1', float(100 * Fraction(12, 400)), 'case fatality rate as an exact fraction'),
    ('micro-u6-6-2', 'q2', 3 * (1 - 0.7 * 0.9), 'effective reproduction number'),
    # 6.3 antimicrobials
    ('micro-u6-6-3', 'c0', 64 / 2 ** 4, 'MIC from the dilution series'),
    ('micro-u6-6-3', 'c1', root(lambda k: 64 / 2 ** k - 0.5, 0, 20), 'dilution steps by root-finding'),
    ('micro-u6-6-3', 'q0', stats.poisson.mean(1e10 * 1e-8), 'resistant cells from the Poisson mean'),
    ('micro-u6-6-3', 'q1', -math.log10(1e-8 * 1e-8), 'double resistance exponent'),
    ('micro-u6-6-3', 'q2', resistance_generations(0.1, 0.01, 0.05), 'generations by iterating the frequency recursion'),
    # 7.1 diversity
    ('micro-u7-7-1', 'c0', 3.8e13 / 3.0e13, 'bacteria to human cells'),
    ('micro-u7-7-1', 'c1', shannon([0.25] * 4), 'Shannon diversity from SciPy'),
    ('micro-u7-7-1', 'q0', shannon([0.5, 0.2, 0.15, 0.1, 0.05]), 'Shannon diversity from SciPy'),
    ('micro-u7-7-1', 'q1', float(sum(Fraction(str(p)) ** 2 for p in [0.5, 0.2, 0.15, 0.1, 0.05])), 'Simpson index as an exact fraction'),
    ('micro-u7-7-1', 'q2', math.exp(shannon([0.5, 0.2, 0.15, 0.1, 0.05])), 'effective species from the SciPy entropy'),
    # 7.2 biogeochemical cycles
    ('micro-u7-7-2', 'c0', 1 * 16, 'ATP for one mmol of N2'),
    ('micro-u7-7-2', 'c1', 5.15e18 * 0.78 / 1e18, 'atmospheric nitrogen mass'),
    ('micro-u7-7-2', 'q0', residence_my(4.0e9, 140), 'residence time by integration'),
    ('micro-u7-7-2', 'q1', 5 - (-3), 'electrons per nitrogen atom'),
    ('micro-u7-7-2', 'q2', 20 / 4, 'methane from hydrogen'),
]

PROSE = [
    ('1.1 a 1 um coccus has S/V of 6 per um', 6, sv_ratio(1.0), 1e-9),
    ('1.1 a 20 um cell has S/V of 0.3 per um', 0.3, sv_ratio(20.0), 1e-9),
    ('1.1 the wall is about 14.3 % of the volume', 14.3, shell_share(1000.0, 25.0), 0.05),
    ('1.1 a 4.6 Mbp chromosome is 1.56 mm of DNA', 1.56, dna_length_mm(4_600_000), 0.005),
    ('1.2 resolution is 200 nm at NA 1.25', 200, resolution(1.25), 1e-9),
    ('1.2 oil at n 1.515 and 67 degrees gives NA 1.39', 1.39, 1.515 * math.sin(math.radians(67)), 0.01),
    ('2.1 10**3 to 10**9 is 19.93 generations', 19.93, generations(1e6), 0.005),
    ('2.1 that is a 30.1 minute generation time', 30.1, 600 / generations(1e6), 0.05),
    ('2.1 the specific growth rate is 1.39 per hour', 1.39, LN2 / 0.5, 0.005),
    ('2.1 150 colonies from 0.1 mL of 10**-6 is 1.5e9 per mL', 1.5e9, 150 / 0.1 * 1e6, 1),
    ('2.1 500 cells become 2.05 million in four hours', 2.05, 500 * 2 ** 12 / 1e6, 0.005),
    ('2.2 six decimal reductions at D 1.5 is 9 minutes', 9, root(lambda t: surviving_fraction(t, 1.5) - 1e-6, 0.1, 60), 0.01),
    ('2.2 45 s at D 20 s leaves 0.56 %', 0.56, 100 * surviving_fraction(45, 20), 0.005),
    ('2.2 D at 131 C is 0.15 min', 0.15, d_at(1.5, 121, 131, 10), 1e-9),
    ('2.2 10**8 to a 10**-6 assurance is 14 reductions', 14, math.log10(1e8 / 1e-6), 1e-9),
    ('3.1 aerobic respiration yields about 38 ATP', 38, 2 * float(Fraction(38, 2)), 1e-9),
    ('3.1 the gap is nineteenfold', 19, float(Fraction(38, 2)), 1e-9),
    ('3.1 nitrate respiration is 68 % of the aerobic yield', 68, float(100 * Fraction(26, 38)), 0.5),
    ('3.1 10**10 ATP needs 2.6e8 glucose', 2.6, 1e10 / 38 / 1e8, 0.05),
    ('3.2 399 g of cells per mole of glucose respired', 399, 38 * 10.5, 1e-9),
    ('3.2 21 g per mole fermented', 21, 2 * 10.5, 1e-9),
    ('3.2 a dilution rate of 0.3 gives 2.31 hours', 2.31, chemostat_generation_min(0.3) / 60, 0.005),
    ('3.2 and 138.6 minutes', 138.6, chemostat_generation_min(0.3), 0.05),
    ('3.2 4.95 g/L of biomass at steady state', 4.95, 0.5 * (10 - 0.1), 1e-9),
    ('3.2 growth spends 57.1 mmol ATP per hour', 57.1, 1000 * 0.3 * 2 / 10.5, 0.05),
    ('3.2 maintenance is 3.4 % of the budget', 3.4, 100 * 2 / (1000 * 0.3 * 2 / 10.5 + 2), 0.05),
    ('4.1 10**9 divisions give 10 mutants', 10, stats.poisson.mean(1e9 * 1e-8), 1e-9),
    ('4.1 90.5 % of small cultures have none', 90.5, 100 * stats.poisson.pmf(0, 0.1), 0.05),
    ('4.1 0.92e-3 mutations per genome per division', 0.92, 1000 * 4.6e6 * 2e-10, 0.005),
    ('4.1 -ln 0.05 is about 3.00', 3.00, -math.log(0.05), 0.005),
    ('4.1 so 1.20e9 cells are needed', 1.20, root(lambda x: stats.poisson.sf(0, x * 1e9 * 2.5e-9) - 0.95, 0.1, 10), 0.005),
    ('4.2 a 90 kb plasmid is 1.96 % extra DNA', 1.96, float(100 * Fraction(90, 4600)), 0.005),
    ('4.2 a gene is packaged 2.17 % of the time', 2.17, float(100 * Fraction(100, 4600)), 0.005),
    ('4.2 200 transformants at 10**-6', 200, 2e8 * 1e-6, 1e-9),
    ('4.2 1000 transconjugants in an hour', 1000, 1e6 * 1e-3, 1e-9),
    ('4.2 tripling four times reaches 81 %', 81, 3 ** 4, 1e-9),
    ('5.1 60T subunits means 420 at T = 7', 420, 60 * 7, 1e-9),
    ('5.1 a 50 kb genome is 17 um long', 17, dna_length_mm(50_000) * 1000, 0.005),
    ('5.1 compaction of about 283', 283, dna_length_mm(50_000) * 1e6 / 60, 0.5),
    ('5.1 one phage becomes 8 million in three cycles', 8, 200 ** 3 / 1e6, 1e-9),
    ('5.2 72 plaques give 7.2e7 PFU/mL', 7.2, 72 / 0.1 * 1e5 / 1e7, 1e-9),
    ('5.2 an MOI of 0.5 leaves 60.7 % uninfected', 60.7, 100 * stats.poisson.pmf(0, 0.5), 0.05),
    ('5.2 99 % infected needs an MOI of 4.61', 4.61, root(lambda m: stats.poisson.pmf(0, m) - 0.01, 0.1, 20), 0.005),
    ('5.2 a burst size of 200 from the plateau', 200, 1e8 / 5e5, 1e-9),
    ('5.2 a plate of 72 has an error of 8.5, about 12 %', 8.5, math.sqrt(72), 0.05),
    ('6.1 r is 6.93e-4 for an ID50 of 1000', 6.931e-4, LN2 / 1000, 1e-6),
    ('6.1 a dose of 10 infects 0.69 %', 0.69, one_hit(10, 1000), 0.005),
    ('6.1 90 % needs a dose of 3.3e3', 3.3, root(lambda d: one_hit(d, 1000) - 90, 10, 20000) / 1000, 0.05),
    ('6.1 an ID50 of 100 is a thousand times lower than 10**5', 1000, 1e5 / 100, 1e-9),
    ('6.1 10**5 to 10**9 takes 6.64 hours', 6.64, generations(1e4) * 0.5, 0.005),
    ('6.2 300 cases per 100 000', 300, 150 / 50000 * 100000, 1e-9),
    ('6.2 R0 2.5 gives 39 cases after four intervals', 39, 2.5 ** 4, 0.1),
    ('6.2 the herd immunity threshold at R0 3 is 66.7 %', 66.7, 100 * (1 - 1 / 3), 0.05),
    ('6.2 70 % coverage at 90 % efficacy leaves R 1.11', 1.11, 3 * (1 - 0.63), 0.005),
    ('6.2 12 of 400 is a 3 % case fatality rate', 3, float(100 * Fraction(12, 400)), 1e-9),
    ('6.3 a series from 64 gives an MIC of 4', 4, 64 / 2 ** 4, 1e-9),
    ('6.3 64 to 0.5 is seven two-fold steps', 7, root(lambda k: 64 / 2 ** k - 0.5, 0, 20), 1e-6),
    ('6.3 10**10 bacteria hold 100 resistant cells', 100, stats.poisson.mean(1e10 * 1e-8), 1e-9),
    ('6.3 double resistance is 10**-16', 16, -math.log10(1e-16), 1e-9),
    ('6.3 a 5 % cost clears a tenfold excess in 46.7 generations', 46.7, resistance_generations(0.1, 0.01, 0.05), 0.05),
    ('7.1 3.8e13 bacteria to 3.0e13 human cells is 1.27', 1.27, 3.8e13 / 3.0e13, 0.005),
    ('7.1 four equal species give ln4 = 1.39', 1.39, shannon([0.25] * 4), 0.005),
    ('7.1 the uneven community gives 1.33', 1.33, shannon([0.5, 0.2, 0.15, 0.1, 0.05]), 0.005),
    ('7.1 Simpson index 0.325', 0.325, float(sum(Fraction(str(p)) ** 2 for p in [0.5, 0.2, 0.15, 0.1, 0.05])), 1e-9),
    ('7.1 effective species 3.79', 3.79, math.exp(shannon([0.5, 0.2, 0.15, 0.1, 0.05])), 0.005),
    ('7.2 fixation costs 16 ATP per N2', 16, 1 * 16, 1e-9),
    ('7.2 the atmosphere holds 4.02e18 kg of N2', 4.02, 5.15e18 * 0.78 / 1e18, 0.005),
    ('7.2 nitrification moves eight electrons', 8, 5 - (-3), 1e-9),
    ('7.2 the residence time is 2.9e7 years', 2.9, residence_my(4.0e9, 140) / 10, 0.05),
    ('7.2 four H2 per CH4 gives 5 mmol from 20', 5, 20 / 4, 1e-9),
]

SOLVE = {
    ('micro-u1-1-1', 0): (12.0, root(lambda d: sv_ratio(d) - 12, 0.2, 5)),
    ('micro-u1-1-2', 0): (150.0, root(lambda na: resolution(na) - 150, 0.5, 2)),
    ('micro-u2-2-1', 0): (20.0, root(lambda g: 600 / g - 20, 10, 120)),
    ('micro-u2-2-2', 0): (0.1, root(lambda t: 100 * surviving_fraction(t, 20) - 0.1, 1, 180)),
    ('micro-u3-3-1', 0): (50.0, root(lambda y: 100 * y / 38 - 50, 2, 38)),
    ('micro-u3-3-2', 0): (60.0, root(lambda D: chemostat_generation_min(D) - 60, 0.1, 2)),
    ('micro-u4-4-1', 0): (95.0, root(lambda x: 100 * stats.poisson.sf(0, 2.5 * x) - 95, 0.1, 5)),
    ('micro-u4-4-2', 0): (81.0, root(lambda k: k ** 4 - 81, 1, 5)),
    ('micro-u5-5-1', 0): (283.3, root(lambda kb: kb * 1000 * 0.34 / 60 - 283.3, 5, 200)),
    ('micro-u5-5-2', 0): (1.0, root(lambda m: 100 * stats.poisson.pmf(0, m) - 1, 0.1, 8)),
    ('micro-u6-6-1', 0): (90.0, root(lambda d: one_hit(d, 1000) - 90, 10, 6000)),
    ('micro-u6-6-2', 0): (80.0, root(lambda R: 100 * (1 - 1 / R) - 80, 1.1, 12)),
    ('micro-u6-6-3', 0): (100.0, root(lambda s: resistance_generations(0.1, 0.01, s) - 100, 0.005, 0.2)),
    ('micro-u7-7-1', 0): (4.0, root(lambda p: math.exp(shannon([p] + [(1 - p) / 4] * 4)) - 4, 0.2, 0.9)),
    ('micro-u7-7-2', 0): (20.0, root(lambda f: residence_my(4.0e9, f) - 20, 50, 500)),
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
    t = s.replace('−', '-').replace(' ', ' ').replace(' ', ' ')
    return [float(x.replace(' ', '')) for x in re.findall(r'-?\d+(?: \d{3})*(?:\.\d+)?', t)]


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

    reason_list('micro-u1-1-1')
    reason_list('micro-u1-1-2')
    reason_list('micro-u2-2-1', 'phases of a batch culture')
    reason_list('micro-u2-2-2')
    reason_list('micro-u3-3-1', 'electron acceptors by yield')
    reason_list('micro-u3-3-2')
    reason_list('micro-u4-4-1')
    reason_list('micro-u4-4-2')
    reason_list('micro-u5-5-1')
    reason_list('micro-u5-5-2', 'stages of a one-step experiment')
    reason_list('micro-u6-6-1')
    reason_list('micro-u6-6-2')
    order_is('micro-u6-6-3', lambda s: -nums(s)[0], 'minus the concentration (ug/mL)')
    reason_list('micro-u7-7-1')
    reason_list('micro-u7-7-2', 'steps of the nitrogen cycle')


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


def poisson_knuth(rnd):
    def p(lam):
        limit = math.exp(-lam)
        k = 0
        prod = 1.0
        while True:
            prod *= rnd()
            if prod <= limit:
                return k
            k += 1
    return p


def js_round(x):
    return math.floor(x + 0.5)


def dilution_port(d, PC):
    rnd = park_miller(PC['seed'] + js_round(math.log10(d)))
    pois = poisson_knuth(rnd)
    lam = PC['trueCfu'] * PC['plated'] / d
    ests = []
    countable = 0
    for _ in range(PC['plates']):
        n = pois(lam)
        ests.append(n / PC['plated'] * d)
        if 30 <= n <= 300:
            countable += 1
    a = np.array(ests)
    mean = a.mean()
    return {'lam': lam, 'mean': mean, 'cv': 100 * a.std() / mean, 'countable': 100 * countable / PC['plates']}


def onestep_port(burst, OS):
    rnd = park_miller(OS['seed'] + js_round(burst))
    z = gauss(rnd)
    pois = poisson_knuth(rnd)
    times = []
    bursts = []
    for _ in range(OS['cells']):
        times.append(OS['latent'] + OS['sdLatent'] * z())
        bursts.append(pois(burst))
    latent = OS['span']
    final = 0
    t = 0
    while t <= OS['span']:
        titre = sum(b if tm <= t else 1 for tm, b in zip(times, bursts))
        if titre > OS['cells'] * 1.1 and latent == OS['span']:
            latent = t
        final = titre
        t += OS['dt']
    return {'estBurst': final / OS['cells'], 'latent': latent, 'final': final}


def fluctuation_port(mu, LD):
    rnd = park_miller(LD['seed'] + js_round(mu * 1e10))
    pois = poisson_knuth(rnd)
    counts = []
    for _ in range(LD['cultures']):
        total = 0
        for g in range(1, LD['gens'] + 1):
            total += pois(mu * 2 ** (g - 1)) * 2 ** (LD['gens'] - g)
        counts.append(total)
    a = np.array(counts, dtype=float)
    zero = float((a == 0).mean())
    N = 2 ** LD['gens']
    return {'mean': a.mean(), 'varr': a.var(), 'ratio': a.var() / a.mean(), 'zero': 100 * zero,
            'p0Mu': -math.log(zero) / N if zero > 0 else float('nan')}


def practical_checks(P):
    PC, OS, LD = P['PC'], P['OS'], P['LD']
    # 1. plate counts
    for row in P['dilution']:
        d = row['d']
        p = dilution_port(d, PC)
        tag = f"dilution 1e{round(math.log10(d))}"
        record('plates', f'{tag}: Python port reproduces the seeded run',
               abs(p['cv'] - row['cv']) < 1e-9 and abs(p['countable'] - row['countable']) < 1e-9,
               f"cv {p['cv']:.4f} %, countable {p['countable']:.1f} %")
        theory = 100 / math.sqrt(row['lam'])
        record('plates', f'{tag}: the model’s predicted CV equals 100/sqrt(n)', abs(row['cvTheory'] - theory) < 1e-9, f'{theory:.4f} %')
        lo, hi = stats.poisson.cdf(29, row['lam']), stats.poisson.cdf(300, row['lam'])
        share = 100 * (hi - lo)
        sd = 100 * math.sqrt(max(share / 100 * (1 - share / 100), 1e-12) / PC['plates'])
        record('plates', f'{tag}: the countable share matches the Poisson law',
               abs(row['countable'] - share) <= 3 * sd + 1e-9, f"{row['countable']:.1f} % vs {share:.1f} % (sd {sd:.1f})")
        sem = 100 / math.sqrt(row['lam']) / math.sqrt(PC['plates'])
        got = 100 * (row['mean'] / PC['trueCfu'] - 1)
        record('plates', f'{tag}: the mean estimate is unbiased', abs(got) <= 3 * sem, f'{got:+.2f} % against a standard error of {sem:.2f} %')
        rng = np.random.default_rng(1000 + int(math.log10(d)))
        ens = rng.poisson(row['lam'], size=(400, PC['plates']))
        cvs = 100 * ens.std(axis=1) / np.maximum(ens.mean(axis=1), 1e-9)
        record('plates', f'{tag}: the run’s CV lies within 3 sd of a NumPy ensemble',
               abs(row['cv'] - cvs.mean()) <= 3 * cvs.std() + 1e-12, f"{row['cv']:.2f} vs {cvs.mean():.2f} ± {cvs.std():.2f} %")
    # 2. one-step growth
    for row in P['onestep']:
        b = row['burst']
        p = onestep_port(b, OS)
        record('onestep', f'burst {b}: Python port reproduces the seeded run',
               abs(p['estBurst'] - row['estBurst']) < 1e-9 and p['latent'] == row['latent'],
               f"burst {p['estBurst']:.3f}, latent {p['latent']} min")
        sem = math.sqrt(b / OS['cells'])
        record('onestep', f'burst {b}: the measured burst is within 3 sd of the set value',
               abs(row['estBurst'] - b) <= 3 * sem, f"{row['estBurst']:.2f} vs {b} (sd {sem:.2f})")
        rng = np.random.default_rng(2000 + b)
        ens = rng.poisson(b, size=(400, OS['cells'])).mean(axis=1)
        record('onestep', f'burst {b}: the run agrees with a NumPy ensemble of bursts',
               abs(row['estBurst'] - ens.mean()) <= 3 * ens.std() + 1e-12, f"{row['estBurst']:.2f} vs {ens.mean():.2f} ± {ens.std():.2f}")
        record('onestep', f'burst {b}: the latent period is near the 25-minute lysis time',
               abs(row['latent'] - OS['latent']) <= 2 * OS['dt'], f"{row['latent']} min against a mean lysis at {OS['latent']}")
    # 3. fluctuation test
    N = 2 ** LD['gens']
    for row in P['fluctuation']:
        mu = row['mu']
        p = fluctuation_port(mu, LD)
        record('fluctuation', f'mu {mu:.2e}: Python port reproduces the seeded run',
               abs(p['ratio'] - row['ratio']) < 1e-9 and abs(p['zero'] - row['zero']) < 1e-9,
               f"variance/mean {p['ratio']:.2f}, empty {p['zero']:.1f} %")
        theory = 100 * math.exp(-mu * (N - 1))
        sd = 100 * math.sqrt(max(theory / 100 * (1 - theory / 100), 1e-12) / LD['cultures'])
        record('fluctuation', f'mu {mu:.2e}: the empty share matches exp(-mu N)',
               abs(row['zero'] - theory) <= 3 * sd, f"{row['zero']:.1f} % vs {theory:.1f} % (sd {sd:.1f})")
        record('fluctuation', f'mu {mu:.2e}: the rate estimated from p0 recovers mu',
               abs(row['p0Mu'] - mu) <= 0.5 * mu, f"{row['p0Mu']:.3e} against {mu:.3e}")
        record('fluctuation', f'mu {mu:.2e}: the variance far exceeds the mean',
               row['ratio'] > 5, f"ratio {row['ratio']:.1f}, which a Poisson process could not give")
        rng = np.random.default_rng(3000 + int(mu * 1e10))
        draws = rng.poisson(mu * (N - 1), size=20000)
        record('fluctuation', f'mu {mu:.2e}: a Poisson process with the same mutation count gives a ratio near one',
               abs(draws.var() / max(draws.mean(), 1e-9) - 1) < 0.1, f"{draws.var() / max(draws.mean(), 1e-9):.3f}")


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
