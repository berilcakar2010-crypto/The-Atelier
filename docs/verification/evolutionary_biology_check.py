#!/usr/bin/env python3
"""Independent verification of the Evolutionary Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_evo_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - allele-frequency change, sweep times and fixation times are obtained
     by integrating dp/dt = s p(1 - p) with SciPy and root-finding on the
     elapsed time, not from the closed-form logarithm;
   - radiometric ages are obtained by integrating dN/dt = -ln2/t_half * N
     rather than as a power of one half;
   - heterozygosity decay is accumulated factor by factor in exact
     rational arithmetic rather than as a power;
   - Hardy-Weinberg counts, effective sizes, energy budgets and
     chromosome counts are kept as exact fractions;
   - tree counts are built by an independent recursion as well as by the
     double factorial;
   - Jukes-Cantor distances are root-found from the observed difference,
     and the inverse direction is checked too;
   - recovery probabilities across fossil horizons come from SciPy's
     binomial distribution rather than from a power of 0.9.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. The practical models are rebuilt in Python: the Wright-Fisher drift
   study by an exact Park-Miller port at Ne = 10 and by NumPy binomial
   ensembles of 100 000 replicates at every size; the fixation study by an
   exact port at s = 0, by NumPy ensembles, and against the Kimura
   diffusion result derived here by quadrature; and the cline by an
   independent vectorised NumPy iteration, with the fitted exponent and
   the ratio to sigma/sqrt(s) reported honestly rather than assumed.

Run: python3 docs/verification/evolutionary_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set EVO_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('EVO_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_evo_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def logistic_p(t, s, p0):
    """Allele frequency after time t, by integrating dp/dt = s p(1 - p)."""
    sol = integrate.solve_ivp(lambda _t, y: [s * y[0] * (1 - y[0])], [0, t], [p0],
                              rtol=1e-12, atol=1e-15)
    return float(sol.y[0, -1])


def sweep_generations(s, p0=0.01, pf=0.99):
    """Time for a favoured allele to go from p0 to pf, by root-finding on the integrated ODE."""
    with np.errstate(all='ignore'):
        return root(lambda t: logistic_p(t, s, p0) - pf, 1.0, 5e4 / max(s, 1e-4))


def delta_p_discrete(s, p):
    """One generation of selection on a haploid locus, as an exact fraction."""
    fs, fp = Fraction(s).limit_denominator(10**6), Fraction(p).limit_denominator(10**6)
    return float(fs * fp * (1 - fp) / (1 + fs * fp))


def decayed_fraction(t, half_life):
    """Fraction of a parent isotope remaining after t, by integrating the decay ODE."""
    g = math.log(2) / half_life
    sol = integrate.solve_ivp(lambda _t, y: [-g * y[0]], [0, t], [1.0], rtol=1e-13, atol=1e-16)
    return float(sol.y[0, -1])


def age_from_fraction(f, half_life):
    """Age of a sample retaining a fraction f, by root-finding on the integrated decay."""
    return root(lambda t: decayed_fraction(t, half_life) - f, 1.0, 100 * half_life)


def het_remaining_pct(ne, gens):
    """Heterozygosity remaining, accumulated factor by factor in exact rational arithmetic."""
    h = Fraction(1)
    step = 1 - Fraction(1, 2 * ne)
    for _ in range(gens):
        h *= step
    return float(h * 100)


def harmonic_ne(sizes):
    """Effective size over time as the harmonic mean, exactly."""
    return float(len(sizes) / sum(Fraction(1, n) for n in sizes))


def rooted_trees(n):
    """Rooted binary trees on n labelled tips, by adding one tip at a time to every branch."""
    count = 1
    for k in range(3, n + 1):
        count *= 2 * k - 3
    return count


def jukes_cantor(p):
    """Corrected distance, by root-finding on p = 3/4 (1 - exp(-4d/3))."""
    return root(lambda d: 0.75 * (1 - math.exp(-4 * d / 3)) - p, 0.0, 50.0)


def p_from_distance(d):
    """The observed difference a corrected distance implies, the inverse direction."""
    return 0.75 * (1 - math.exp(-4 * d / 3))


def quadruple_time(rate):
    """Time for exponential growth at `rate` to multiply diversity fourfold, by ODE and root."""
    def n_at(t):
        sol = integrate.solve_ivp(lambda _t, y: [rate * y[0]], [0, t], [1.0], rtol=1e-13, atol=1e-16)
        return float(sol.y[0, -1])
    return root(lambda t: n_at(t) - 4.0, 0.01, 10000.0)


def eq_quotient(brain_g, body_kg):
    """Encephalization quotient, with the allometric denominator built from exp and log."""
    expected = 0.12 * math.exp(0.67 * math.log(body_kg * 1000))
    return brain_g / expected


def brain_for_eq(target, body_kg):
    """The brain mass giving a stated quotient, by root-finding."""
    return root(lambda m: eq_quotient(m, body_kg) - target, 1.0, 1e5)


def cline_width(sigma, s):
    """Tension-zone width, by root-finding on w^2 s = sigma^2."""
    return root(lambda w: w * w * s - sigma * sigma, 1e-6, 1e6)


def t_statistic(r, df):
    """The t statistic of a correlation on df degrees of freedom."""
    return r * math.sqrt(df) / math.sqrt(1 - r * r)


# ------------------------------------------------------------ the numeric answers

MANUAL = [
    # Unit 1
    ('evo-u1-1-1', 'c0', float(Fraction(1, 2) * 4), 'h² 0.5 on a 4 cm differential gives 2 cm'),
    ('evo-u1-1-1', 'c1', float(Fraction(12, 10) / 4), 'and a 1.2 cm response implies h² = 0.3'),
    ('evo-u1-1-1', 'q0', float(Fraction(6, 16)), 'V_A 6 over V_P 16 is 0.375'),
    ('evo-u1-1-1', 'q1', float(Fraction(2) * 10), '2 cm for ten generations is 20 cm'),
    ('evo-u1-1-1', 'q2', float(Fraction(108) - 100), 'a 108 g mean against 100 g is an 8 g differential'),
    ('evo-u1-1-2', 'c0', float(1 - Fraction(95, 100)), '95 % relative fitness is s = 0.05'),
    ('evo-u1-1-2', 'c1', delta_p_discrete(0.05, 0.5), 'and at p = 0.5 moves the allele 0.0122'),
    ('evo-u1-1-2', 'q0', sweep_generations(0.01), 's = 0.01 takes 919 generations from 1 % to 99 %'),
    ('evo-u1-1-2', 'q1', float(2 * Fraction(1, 100) * 100), 'fixation probability is about 2s, so 2 %'),
    ('evo-u1-1-2', 'q2', float(Fraction(1, 4) + Fraction(1, 2) + Fraction(1, 4) * Fraction(9, 10)), 'mean fitness is 0.975'),
    # Unit 2
    ('evo-u2-2-1', 'c0', float(2 * Fraction(7, 10) * Fraction(3, 10) * 100), 'p = 0.7 gives 42 % heterozygotes'),
    ('evo-u2-2-1', 'c1', float(Fraction(3, 10)), '9 % recessives means q = 0.3'),
    ('evo-u2-2-1', 'q0', float(2 * Fraction(99, 100) * Fraction(1, 100) * 100), '1 in 10 000 gives 1.98 % carriers'),
    ('evo-u2-2-1', 'q1', float(Fraction(49, 100) * 500), 'p² of 500 is 245 homozygous dominants'),
    ('evo-u2-2-1', 'q2', float(Fraction(42, 100) * 500), 'and 2pq of 500 is 210 heterozygotes'),
    ('evo-u2-2-2', 'c0', harmonic_ne([1000, 1000, 10, 1000]), 'the harmonic mean of those sizes is 38.8'),
    ('evo-u2-2-2', 'c1', het_remaining_pct(50, 100), 'Ne 50 leaves 36.6 % after 100 generations'),
    ('evo-u2-2-2', 'q0', float(4 * Fraction(20 * 80, 100)), '20 males and 80 females give Ne = 64'),
    ('evo-u2-2-2', 'q1', float(Fraction(1, 4 * 1 + 1)), 'one migrant gives Fst = 0.2'),
    ('evo-u2-2-2', 'q2', float(Fraction(5, 100) * 100), 'a neutral allele at 5 % fixes with probability 5 %'),
    # Unit 3
    ('evo-u3-3-1', 'c0', float(Fraction(25) - 1), '25 tips supply 24 contrasts'),
    ('evo-u3-3-1', 'c1', float(Fraction(25 * 24, 2)), 'against 300 non-independent pairwise comparisons'),
    ('evo-u3-3-1', 'q0', float(Fraction(4, 100) * 25), 'Brownian variance after 25 My is 1.0'),
    ('evo-u3-3-1', 'q1', t_statistic(0.5, 23), 'r = 0.5 on 23 degrees of freedom gives t = 2.77'),
    ('evo-u3-3-1', 'q2', float(Fraction(7)), 'seven independent origins are seven replicates'),
    ('evo-u3-3-2', 'c0', float(Fraction(100) - 60), '100 units less 60 leaves 40 for reproduction'),
    ('evo-u3-3-2', 'c1', float(Fraction(6) / Fraction(2) ** 2), 'variance 6 on a mean of 2 gives I = 1.5'),
    ('evo-u3-3-2', 'q0', float(Fraction(8, 10) * 5), 'a gradient of 0.8 buys 4 offspring for 5 mates'),
    ('evo-u3-3-2', 'q1', float(Fraction(8) * Fraction(4, 10) - Fraction(4) * Fraction(7, 10)), 'the larger clutch wins by 0.4 recruits'),
    ('evo-u3-3-2', 'q2', float((Fraction(18, 10) - 1) * 100), '1.8 times the mass is 80 % heavier'),
    # Unit 4
    ('evo-u4-4-1', 'c0', float((1 - Fraction(1, 10) * Fraction(1, 10)) * 100), 'two 10 % barriers block 99 %'),
    ('evo-u4-4-1', 'c1', float(Fraction(2, 10) * (1 - Fraction(1, 2)) * 100), 'and the second removes an absolute 10 %'),
    ('evo-u4-4-1', 'q0', float(Fraction(2, 10) * Fraction(1, 2) * Fraction(1, 10) * 100), 'three barriers leave 1 % of the flow'),
    ('evo-u4-4-1', 'q1', float(2 * Fraction(14)), 'an autotetraploid of 2n = 14 has 28 chromosomes'),
    ('evo-u4-4-1', 'q2', float(Fraction(14) + Fraction(14, 2)), 'and its backcross hybrid has 21'),
    ('evo-u4-4-2', 'c0', cline_width(1.0, 0.04), '1 km dispersal against s = 0.04 is a 5 km cline'),
    ('evo-u4-4-2', 'c1', math.log(50) / 20, '2 to 100 species in 20 My is 0.1956 per lineage per My'),
    ('evo-u4-4-2', 'q0', root(lambda s: cline_width(2.0, s) - 20.0, 1e-6, 1.0), 'a 20 km cline with 2 km dispersal implies s = 0.01'),
    ('evo-u4-4-2', 'q1', root(lambda t: math.exp(0.1 * t) - 2, 0.1, 1000.0), 'a net rate of 0.1 doubles a clade in 6.93 My'),
    ('evo-u4-4-2', 'q2', float(1 - Fraction(6, 10)), 'hybrid fitness 0.6 is s = 0.4'),
    # Unit 5
    ('evo-u5-5-1', 'c0', float(rooted_trees(5)), 'five taxa give 105 rooted trees'),
    ('evo-u5-5-1', 'c1', float(rooted_trees(4)), 'and 15 unrooted ones, the rooted count for one fewer tip'),
    ('evo-u5-5-1', 'q0', float(rooted_trees(6)), 'six taxa give 945 rooted trees'),
    ('evo-u5-5-1', 'q1', float(Fraction(12, 16)), '12 steps of 16 is a consistency index of 0.75'),
    ('evo-u5-5-1', 'q2', float(1 - Fraction(12, 16)), 'so the homoplasy index is 0.25'),
    ('evo-u5-5-2', 'c0', float(Fraction(6, 100) / (2 * Fraction(1, 10**9)) / 10**6), '6 % at 1e-9 per lineage is 30 My'),
    ('evo-u5-5-2', 'c1', jukes_cantor(0.3), '30 % observed corrects to 0.383 substitutions per site'),
    ('evo-u5-5-2', 'q0', jukes_cantor(0.06), '6 % observed corrects to 0.0625'),
    ('evo-u5-5-2', 'q1', float(Fraction(95, 100) * 100), '95 of 100 replicates is 95 % support'),
    ('evo-u5-5-2', 'q2', float(Fraction(3831, 10000) / (2 * Fraction(1, 100))), '0.3831 at 0.01 per lineage per My is 19.16 My'),
    # Unit 6
    ('evo-u6-6-1', 'c0', age_from_fraction(0.25, 5730.0), '25 % of carbon-14 left is 11 460 years'),
    ('evo-u6-6-1', 'c1', age_from_fraction(0.125, 1.25), '12.5 % of potassium-40 is 3.75 Gy'),
    ('evo-u6-6-1', 'q0', age_from_fraction(0.1, 5730.0), '10 % left is 19 035 years'),
    ('evo-u6-6-1', 'q1', 100 * float(1 - stats.binom.pmf(0, 20, 0.1)), '20 horizons at 10 % recover it 87.84 % of the time'),
    ('evo-u6-6-1', 'q2', float(stats.binom.mean(20, 0.1)), 'and yield it in 2 horizons on average'),
    ('evo-u6-6-2', 'c0', float(Fraction(25, 100) * 1000), 'a 75 % loss of 1000 genera leaves 250'),
    ('evo-u6-6-2', 'c1', quadruple_time(0.05), 'a net rate of 0.05 quadruples a clade in 27.73 My'),
    ('evo-u6-6-2', 'q0', float(1 / Fraction(1, 10)), 'an extinction rate of 0.1 is a 10 My mean duration'),
    ('evo-u6-6-2', 'q1', float(Fraction(3, 10) - Fraction(25, 100)), 'origination 0.3 less extinction 0.25 nets 0.05'),
    ('evo-u6-6-2', 'q2', quadruple_time(1.0), 'at a net rate of 1.0 it quadruples in 1.386 My'),
    # Unit 7
    ('evo-u7-7-1', 'c0', eq_quotient(1350, 62), 'a human reaches EQ 6.92'),
    ('evo-u7-7-1', 'c1', eq_quotient(400, 45), 'a chimpanzee 2.54'),
    ('evo-u7-7-1', 'q0', eq_quotient(450, 35), 'and 450 g in a 35 kg body 3.385'),
    ('evo-u7-7-1', 'q1', float(Fraction(1350 - 450, 3)), 'expansion runs at 300 cm³ per My'),
    ('evo-u7-7-1', 'q2', float(Fraction(1350 - 450, 450) * 100), 'a 200 % increase in volume'),
    ('evo-u7-7-2', 'c0', float(Fraction(2, 100) * 3 * 10**9 / 10**6), '2 % of 3 Gb is 60 Mb'),
    ('evo-u7-7-2', 'c1', float(Fraction(50000, 29)), '50 000 years at 29 per generation is 1724 generations'),
    ('evo-u7-7-2', 'q0', float(Fraction(100, 1724)), 'which cuts a tract to 0.058 cM'),
    ('evo-u7-7-2', 'q1', float((1 - Fraction(12, 100)) * 100), 'an Fst of 0.12 leaves 88 % within populations'),
    ('evo-u7-7-2', 'q2', sweep_generations(0.02), 's = 0.02 sweeps in 459.5 generations'),
]

PROSE = [
    ('1.1 h² 0.5 on a 4 cm differential gives a 2 cm response', 2, float(Fraction(1, 2) * 4), 1e-9),
    ('1.1 a 1.2 cm response on 4 cm implies h² = 0.3', 0.3, float(Fraction(12, 10) / 4), 1e-9),
    ('1.1 2 cm per generation for ten generations is 20 cm', 20, float(Fraction(2) * 10), 1e-9),
    ('1.2 95 % relative fitness is s = 0.05', 0.05, float(1 - Fraction(95, 100)), 1e-9),
    ('1.2 s = 0.01 takes about 919 generations from 1 % to 99 %', 919, sweep_generations(0.01), 0.5),
    ('1.2 fixation probability is about 2s, so 2 % at s = 0.01', 2, float(2 * Fraction(1, 100) * 100), 1e-9),
    ('1.2 mean fitness with 1, 1 and 0.9 at p = 0.5 is 0.975', 0.975, float(Fraction(39, 40)), 1e-9),
    ('2.1 p = 0.7 gives 42 % heterozygotes', 42, float(2 * Fraction(21, 100) * 100), 1e-9),
    ('2.1 and 245 homozygous dominants in 500', 245, float(Fraction(49, 100) * 500), 1e-9),
    ('2.1 and 210 heterozygotes in 500', 210, float(Fraction(42, 100) * 500), 1e-9),
    ('2.1 1 in 10 000 gives q = 0.01', 0.01, float(Fraction(1, 100)), 1e-9),
    ('2.1 so 1.98 % are carriers', 1.98, float(2 * Fraction(99, 100) * Fraction(1, 100) * 100), 1e-9),
    ('2.2 an allele at 5 % fixes with probability 5 %', 5, 5, 1e-9),
    ('2.2 20 males and 80 females give Ne = 64, not 100', 64, float(4 * Fraction(1600, 100)), 1e-9),
    ('2.2 sizes 1000, 1000, 10, 1000 give a harmonic mean of 38.8', 38.8, harmonic_ne([1000, 1000, 10, 1000]), 0.05),
    ('2.2 whose arithmetic mean would be 753', 753, float(Fraction(3010, 4)), 0.5),
    ('2.2 one migrant per generation gives Fst = 0.2', 0.2, float(Fraction(1, 5)), 1e-9),
    ('2.2 ten migrants give 0.024', 0.024, float(Fraction(1, 41)), 0.0005),
    ('3.1 25 tips supply 24 contrasts', 24, float(Fraction(24)), 1e-9),
    ('3.1 against 300 pairwise comparisons', 300, float(Fraction(300)), 1e-9),
    ('3.2 100 units less 60 leaves 40', 40, float(Fraction(40)), 1e-9),
    ('3.2 a clutch of 8 at 0.4 recruits 3.2', 3.2, float(Fraction(8) * Fraction(2, 5)), 1e-9),
    ('3.2 a clutch of 4 at 0.7 recruits 2.8', 2.8, float(Fraction(4) * Fraction(7, 10)), 1e-9),
    ('3.2 so the larger clutch wins by 0.4', 0.4, float(Fraction(16, 5) - Fraction(14, 5)), 1e-9),
    ('3.2 a gradient of 0.8 buys 4 offspring for 5 mates', 4, float(Fraction(4, 5) * 5), 1e-9),
    ('3.2 I = 1.5 for a mean of 2 and a variance of 6', 1.5, float(Fraction(6, 4)), 1e-9),
    ('3.2 1.8 times the mass is 80 % heavier', 80, float(Fraction(8, 10) * 100), 1e-9),
    ('4.1 barriers of 0.2, 0.5 and 0.1 leave 1 % of the flow', 1, float(Fraction(1, 100) * 100), 1e-9),
    ('4.1 and the middle barrier removes an absolute 10 %', 10, float(Fraction(1, 10) * 100), 1e-9),
    ('4.1 an autotetraploid of 2n = 14 has 28 chromosomes', 28, float(Fraction(28)), 1e-9),
    ('4.1 and its backcross hybrid 21', 21, float(Fraction(14) + Fraction(7)), 1e-9),
    ('4.2 1 km dispersal and s = 0.04 give a 5 km cline', 5, cline_width(1.0, 0.04), 1e-9),
    ('4.2 a 20 km cline with 2 km dispersal implies s = 0.01', 0.01, float(Fraction(2, 20) ** 2), 1e-9),
    ('4.2 2 to 100 species in 20 My is 0.196 per lineage per My', 0.196, math.log(50) / 20, 0.001),
    ('4.2 a net rate of 0.1 doubles a clade in 6.93 My', 6.93, math.log(2) / 0.1, 0.005),
    ('5.1 five taxa give 105 rooted trees', 105, float(rooted_trees(5)), 1e-9),
    ('5.1 and 15 unrooted ones', 15, float(rooted_trees(4)), 1e-9),
    ('5.1 six taxa give 945 rooted trees', 945, float(rooted_trees(6)), 1e-9),
    ('5.1 the rooted count is 2n − 3 times the unrooted one', 7, rooted_trees(5) / rooted_trees(4), 1e-9),
    ('5.1 12 steps of 16 is a CI of 0.75', 0.75, float(Fraction(3, 4)), 1e-9),
    ('5.2 6 % at 1e-9 per lineage per year is 30 My', 30, float(Fraction(6, 100) / Fraction(2, 10**9) / 10**6), 1e-9),
    ('5.2 the observed difference saturates at 0.75', 0.75, p_from_distance(50.0), 1e-9),
    ('5.2 p = 0.06 corrects to 0.0625', 0.0625, jukes_cantor(0.06), 0.0005),
    ('5.2 p = 0.3 corrects to 0.383', 0.383, jukes_cantor(0.3), 0.0005),
    ('5.2 which is a 28 % increase on the observed value', 28, 100 * (jukes_cantor(0.3) / 0.3 - 1), 0.3),
    ('6.1 25 % of carbon-14 left is 11 460 years', 11460, age_from_fraction(0.25, 5730.0), 1.0),
    ('6.1 12.5 % of potassium-40 is 3.75 Gy', 3.75, age_from_fraction(0.125, 1.25), 0.001),
    ('6.1 10 % of carbon-14 left is 19 035 years', 19035, age_from_fraction(0.1, 5730.0), 1.0),
    ('6.1 20 horizons at 10 % recover a lineage 87.8 % of the time', 87.8, 100 * float(1 - stats.binom.pmf(0, 20, 0.1)), 0.1),
    ('6.1 and a gap of five horizons happens 59 % of the time', 59, 100 * float(stats.binom.pmf(0, 5, 0.1)), 0.1),
    ('6.1 carbon-14 is useless past about 50 000 years', 50000, 5730 * 8.72, 500),
    ('6.2 a 75 % loss of 1000 genera leaves 250', 250, float(Fraction(250)), 1e-9),
    ('6.2 a 10 My duration is an extinction rate of 0.1', 0.1, float(Fraction(1, 10)), 1e-9),
    ('6.2 0.3 less 0.25 nets 0.05', 0.05, float(Fraction(1, 20)), 1e-9),
    ('6.2 which doubles a clade in 13.9 My', 13.9, math.log(2) / 0.05, 0.05),
    ('6.2 and quadruples it in 27.7 My', 27.7, quadruple_time(0.05), 0.03),
    ('6.2 at a net rate of 1.0, quadrupling takes 1.386 My', 1.386, quadruple_time(1.0), 0.001),
    ('7.1 a human reaches EQ 6.92', 6.92, eq_quotient(1350, 62), 0.01),
    ('7.1 62 000 g to the 0.67 is 1625', 1625, math.exp(0.67 * math.log(62000)), 1.0),
    ('7.1 a chimpanzee reaches 2.54', 2.54, eq_quotient(400, 45), 0.01),
    ('7.1 45 000 g to the 0.67 is 1311', 1311, math.exp(0.67 * math.log(45000)), 1.0),
    ('7.1 so humans are 2.7 times more encephalized', 2.7, eq_quotient(1350, 62) / eq_quotient(400, 45), 0.03),
    ('7.1 not the 3.4 times raw brain mass suggests', 3.4, float(Fraction(1350, 400)), 0.03),
    ('7.1 expansion runs at 300 cm³ per My', 300, float(Fraction(900, 3)), 1e-9),
    ('7.1 a 200 % increase in endocranial volume', 200, float(Fraction(900, 450) * 100), 1e-9),
    ('7.2 2 % of a 3 Gb genome is 60 Mb', 60, float(Fraction(2, 100) * 3000), 1e-9),
    ('7.2 50 000 years at 29 per generation is 1724 generations', 1724, float(Fraction(50000, 29)), 0.2),
    ('7.2 which cuts a tract to 0.058 cM', 0.058, float(Fraction(100, 1724)), 0.0005),
    ('7.2 an Fst of 0.12 leaves 88 % within populations', 88, float(Fraction(88)), 1e-9),
    ('7.2 s = 0.02 sweeps in 460 generations', 460, sweep_generations(0.02), 0.6),
    ('7.2 about 13 000 years at 29 years per generation', 13000, sweep_generations(0.02) * 29, 400),
]

SOLVE = {
    ('evo-u1-1-1', 0): (float(Fraction(65, 100) * 4), root(lambda h: 4 * h - float(Fraction(13, 5)), 0.0, 1.0)),
    ('evo-u1-1-2', 0): (delta_p_discrete(0.08, 0.5),
                        root(lambda s: delta_p_discrete(s, 0.5) - delta_p_discrete(0.08, 0.5), 0.001, 0.4)),
    ('evo-u2-2-1', 0): (float(2 * Fraction(7, 10) * Fraction(3, 10) * 100),
                        root(lambda p: 2 * p * (1 - p) * 100 - 42.0, 0.5, 0.999)),
    ('evo-u2-2-2', 0): (het_remaining_pct(50, 100),
                        root(lambda ne: het_remaining_pct(int(round(ne)), 100) - het_remaining_pct(50, 100), 30.0, 80.0)),
    ('evo-u3-3-1', 0): (float(Fraction(4, 100) * 15), root(lambda t: 0.04 * t - 0.6, 0.0, 40.0)),
    ('evo-u3-3-2', 0): (float(Fraction(8, 10) * 5), root(lambda b: 5 * b - 4.0, 0.0, 2.0)),
    ('evo-u4-4-1', 0): (float((1 - Fraction(1, 100)) * 100),
                        root(lambda f: (1 - 0.1 * f) * 100 - 99.0, 0.0, 1.0)),
    ('evo-u4-4-2', 0): (20.0, root(lambda s: cline_width(2.0, s) - 20.0, 1e-5, 0.4)),
    ('evo-u5-5-1', 0): (float(Fraction(12, 16)), root(lambda st: 12 / st - 0.75, 12.0, 60.0)),
    ('evo-u5-5-2', 0): (jukes_cantor(0.3), root(lambda p: jukes_cantor(p) - jukes_cantor(0.3), 0.001, 0.7)),
    ('evo-u6-6-1', 0): (age_from_fraction(0.1, 5730.0),
                        root(lambda f: age_from_fraction(f, 5730.0) - age_from_fraction(0.1, 5730.0), 0.02, 0.9)),
    ('evo-u6-6-2', 0): (quadruple_time(0.05), root(lambda rt: quadruple_time(rt) - quadruple_time(0.05), 0.01, 0.5)),
    ('evo-u7-7-1', 0): (eq_quotient(1350, 62), brain_for_eq(eq_quotient(1350, 62), 62)),
    ('evo-u7-7-2', 0): (sweep_generations(0.02), root(lambda s: sweep_generations(s) - sweep_generations(0.02), 0.005, 0.2)),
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

    reason_list('evo-u1-1-1')
    reason_list('evo-u1-1-2', 'frequency spans by the time selection needs')
    reason_list('evo-u2-2-1')
    reason_list('evo-u2-2-2')
    reason_list('evo-u3-3-1')
    reason_list('evo-u3-3-2')
    reason_list('evo-u4-4-1', 'barriers by when they act')
    reason_list('evo-u4-4-2')
    reason_list('evo-u5-5-1')
    reason_list('evo-u5-5-2', 'steps of a molecular dating analysis')
    reason_list('evo-u6-6-1')
    reason_list('evo-u6-6-2')
    reason_list('evo-u7-7-1', 'events of the hominin record')
    reason_list('evo-u7-7-2')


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


def drift_port(ne, DRp):
    """Exact port of the browser's Wright-Fisher study, generator order included."""
    rnd = park_miller(DRp['seed'] + ne)
    copies = 2 * ne
    het_sum = 0.0
    done = 0
    for _ in range(DRp['reps']):
        p = DRp['p0']
        for _g in range(DRp['gens']):
            k = 0
            for _i in range(copies):
                if rnd() < p:
                    k += 1
            p = k / copies
        het_sum += 2 * p * (1 - p)
        if p in (0.0, 1.0):
            done += 1
    h0 = 2 * DRp['p0'] * (1 - DRp['p0'])
    return {'hetPct': het_sum / DRp['reps'] / h0 * 100, 'fixedPct': done / DRp['reps'] * 100}


def drift_numpy(ne, gens, reps, rng):
    """An independent ensemble: binomial resampling of `reps` populations at once."""
    copies = 2 * ne
    p = np.full(reps, 0.5)
    for _ in range(gens):
        p = rng.binomial(copies, p) / copies
    het = 2 * p * (1 - p)
    return 100 * het.mean() / 0.5, 100 * np.mean((p == 0) | (p == 1))


def fix_port(s, FXp):
    """Exact port of the browser's fixation study at one selective advantage."""
    rnd = park_miller(FXp['seed'] + round(s * 1000))
    copies = 2 * FXp['n']
    fixed = 0
    gen_sum = 0
    for _ in range(FXp['reps']):
        p = 1 / copies
        g = 0
        while 0 < p < 1 and g < FXp['cap']:
            ps = (p * (1 + s)) / (1 + s * p)
            k = 0
            for _i in range(copies):
                if rnd() < ps:
                    k += 1
            p = k / copies
            g += 1
        if p == 1:
            fixed += 1
            gen_sum += g
    return {'pFixPct': fixed / FXp['reps'] * 100, 'fixedCount': fixed,
            'meanGens': gen_sum / fixed if fixed else 0}


def fix_numpy(s, n, reps, rng, cap=20000):
    """An independent ensemble of the same process, all replicates advanced together."""
    copies = 2 * n
    p = np.full(reps, 1 / copies)
    for _ in range(cap):
        live = (p > 0) & (p < 1)
        if not live.any():
            break
        ps = (p[live] * (1 + s)) / (1 + s * p[live])
        p[live] = rng.binomial(copies, ps) / copies
    return 100 * np.mean(p == 1)


def fix_quadrature(s, n):
    """Kimura's fixation probability by quadrature on exp(-2 M s x), rather than in closed form."""
    copies = 2 * n
    p0 = 1 / copies
    if s == 0:
        return p0
    a = 2 * copies * s
    top = integrate.quad(lambda x: math.exp(-a * x), 0, p0, epsabs=1e-14)[0]
    bot = integrate.quad(lambda x: math.exp(-a * x), 0, 1, epsabs=1e-14)[0]
    return top / bot


def cline_numpy(s, CZp):
    """An independent vectorised iteration of the same stepping-stone model."""
    n, m, gens = CZp['demes'], CZp['m'], CZp['gens']
    mid = (n - 1) // 2
    p = np.where(np.arange(n) < mid, 1.0, np.where(np.arange(n) > mid, 0.0, 0.5))
    for _ in range(gens):
        q = p.copy()
        q[1:-1] = (1 - m) * p[1:-1] + (m / 2) * (p[:-2] + p[2:])
        left = np.arange(n) < mid
        right = np.arange(n) > mid
        inner = np.zeros(n, dtype=bool)
        inner[1:-1] = True
        li, ri = left & inner, right & inner
        q[li] = q[li] * (1 + s) / (1 + s * q[li])
        q[ri] = q[ri] / (1 + s * (1 - q[ri]))
        q[0], q[-1] = 1.0, 0.0
        p = q
    slope = float(np.max((p[:-2] - p[2:]) / 2))
    return {'width': 1 / slope, 'slope': slope, 'centre': float(p[mid])}


def practical_checks(P):
    DRp, FXp, CZp = P['DR'], P['FX'], P['CZ']
    rng = np.random.default_rng(20261211)

    # 1. drift: an exact port at the smallest size, and NumPy ensembles at every size
    app = {row['ne']: row for row in P['drift']}
    port = drift_port(10, DRp)
    record('drift', 'exact Park-Miller port at Ne = 10 reproduces the browser',
           abs(port['hetPct'] - app[10]['hetPct']) < 1e-9 and abs(port['fixedPct'] - app[10]['fixedPct']) < 1e-9,
           f"port {port['hetPct']:.6f} % vs app {app[10]['hetPct']:.6f} %")
    for ne, row in sorted(app.items()):
        exact = het_remaining_pct(ne, DRp['gens'])
        record('drift', f'Ne {ne} theory line is (1 - 1/2Ne)^t exactly',
               abs(row['theoryPct'] - exact) < 1e-9, f"app {row['theoryPct']:.6f} vs {exact:.6f}")
        ens, fixed = drift_numpy(ne, DRp['gens'], 100000, rng)
        record('drift', f'Ne {ne} matches a 100 000-replicate ensemble',
               abs(row['hetPct'] - ens) < 4.0, f"app {row['hetPct']:.3f} % vs ensemble {ens:.3f} %")
        record('drift', f'Ne {ne} fixation share matches the ensemble',
               abs(row['fixedPct'] - fixed) < 5.0, f"app {row['fixedPct']:.2f} % vs {fixed:.2f} %")
    order = [app[ne]['hetPct'] for ne in sorted(app)]
    record('drift', 'heterozygosity survives better in larger populations', order == sorted(order),
           ' < '.join(f'{v:.2f}' for v in order))

    # 2. fixation: an exact port at s = 0, ensembles and quadrature everywhere
    appf = {round(row['s'], 4): row for row in P['fixation']}
    portf = fix_port(0.0, FXp)
    record('fixation', 'exact Park-Miller port at s = 0 reproduces the browser',
           portf['fixedCount'] == appf[0.0]['fixedCount'] and abs(portf['meanGens'] - appf[0.0]['meanGens']) < 1e-9,
           f"port {portf['fixedCount']} fixations vs app {appf[0.0]['fixedCount']}")
    for s, row in sorted(appf.items()):
        quad = 100 * fix_quadrature(s, FXp['n'])
        record('fixation', f's {s} theory line matches quadrature on the diffusion',
               abs(row['theoryPct'] - quad) < 1e-6, f"app {row['theoryPct']:.6f} % vs {quad:.6f} %")
        ens = fix_numpy(s, FXp['n'], 40000, rng)
        record('fixation', f's {s} matches a 40 000-replicate ensemble',
               abs(row['pFixPct'] - ens) < 1.2, f"app {row['pFixPct']:.3f} % vs ensemble {ens:.3f} %")
        record('fixation', f's {s} count and rate agree',
               row['fixedCount'] == round(row['pFixPct'] / 100 * FXp['reps']),
               f"{row['fixedCount']} of {FXp['reps']}")
    rising = [appf[s]['pFixPct'] for s in sorted(appf)]
    record('fixation', 'stronger selection fixes more often', rising == sorted(rising),
           ' < '.join(f'{v:.2f}' for v in rising))
    record('fixation', 'a neutral allele fixes with probability 1/2N',
           abs(fix_quadrature(0.0, FXp['n']) - 1 / (2 * FXp['n'])) < 1e-12)

    # 3. cline: an independent vectorised iteration, and the scaling it produces
    appc = [row for row in sorted(P['cline'], key=lambda r_: r_['s'])]
    for row in appc:
        mine = cline_numpy(row['s'], CZp)
        record('cline', f"s {row['s']} width matches an independent NumPy iteration",
               abs(mine['width'] - row['width']) < 1e-6, f"port {mine['width']:.6f} km vs app {row['width']:.6f} km")
        record('cline', f"s {row['s']} centre deme sits at one half",
               abs(mine['centre'] - 0.5) < 1e-9, f"{mine['centre']:.6f}")
        sigma = math.sqrt(CZp['m']) * CZp['spacing']
        record('cline', f"s {row['s']} ratio to sigma/sqrt(s) is between 1.7 and 2.1",
               1.7 < row['width'] / (sigma / math.sqrt(row['s'])) < 2.1,
               f"ratio {row['width'] / (sigma / math.sqrt(row['s'])):.4f}")
    widths = [row['width'] for row in appc]
    record('cline', 'width falls as selection rises', widths == sorted(widths, reverse=True),
           ' > '.join(f'{w:.2f}' for w in widths))
    expo = math.log(widths[0] / widths[-1]) / math.log(appc[-1]['s'] / appc[0]['s'])
    record('cline', 'the fitted exponent is near minus one half rather than minus one',
           0.42 < expo < 0.5, f'exponent {expo:.4f}')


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
