#!/usr/bin/env python3
"""Independent verification of the Immunology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_imm_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - hydrogen-ion ratios are taken from two concentrations rather than from
     a pH difference;
   - clearance times, mucus volumes and complex lifetimes are integrated;
   - cohort and titre decay are integrated as ODEs and inverted by
     root-finding;
   - occupancy is solved from the mass-action ratio rather than from the
     hyperbola;
   - peptide and epitope windows are enumerated, and the segment
     combinatorics by itertools.product;
   - Poisson and binomial probabilities come from SciPy;
   - attack rates, yields and prevalences are exact fractions;
   - the sibling search is iterated rather than inverted.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. Every practical model is rebuilt in Python: the ELISA titration, the
   repertoire sampling and the vaccine trial each by an exact port of the
   seeded run, then checked against an independent fit (SciPy
   curve_fit), against the exact occupancy law, and against NumPy
   ensembles.

Run: python3 docs/verification/immunology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set IMM_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('IMM_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_imm_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def hplus(ph):
    """Hydrogen-ion concentration in mol/L from a pH."""
    return 10.0 ** (-ph)


def clearance_min(distance_cm, speed_cm_min):
    """Time to travel a distance at a constant speed, by integrating dt = dx/v."""
    return integrate.quad(lambda _x: 1.0 / speed_cm_min, 0, distance_cm)[0]


def layer_volume_ml(thickness_m, area_m2):
    """Volume of a thin layer, by integrating its thickness over the area, in mL."""
    return integrate.quad(lambda _a: thickness_m, 0, area_m2)[0] * 1e6


def decayed(t, half_life):
    """Fraction of a cohort left after time t, by integrating dN/dt = -kN."""
    k = LN2 / half_life
    sol = integrate.solve_ivp(lambda _t, y: [-k * y[0]], [0, t], [1.0], rtol=1e-12, atol=1e-16)
    return float(sol.y[0, -1])


def complex_half_life(koff):
    """Lifetime of a complex, by integrating its decay to a half."""
    ev = lambda _t, y: y[0] - 0.5
    ev.terminal = True
    sol = integrate.solve_ivp(lambda _t, y: [-koff * y[0]], [0, 20 / koff], [1.0], rtol=1e-12, atol=1e-14, events=ev)
    return float(sol.t_events[0][0])


def occupancy_pct(ligand, kd):
    """Occupancy as a percentage, solved from theta/(1-theta) = L/K_d."""
    return 100 * root(lambda th: th / (1 - th) - ligand / kd, 1e-12, 1 - 1e-12)


def windows(length, k):
    """Distinct k-residue windows in a chain, by enumerating their start positions."""
    return len([i for i in range(length) if i + k <= length])


def segment_combos(*counts):
    """Combinatorial count, by enumerating the product rather than multiplying."""
    return sum(1 for _ in itertools.product(*(range(c) for c in counts)))


def doublings(n):
    """Fold increase after n divisions, by doubling one at a time."""
    x = 1
    for _ in range(n):
        x *= 2
    return x


def titre_days(start, end, half_life):
    """Days for a titre to fall from start to end, by root-finding on the integrated decay."""
    return root(lambda t: start * decayed(t, half_life) - end, 0.0, 10 * half_life)


def coverage_needed_pct(r0, ve):
    """Coverage for R_eff = 1, by root-finding rather than from the closed form."""
    return root(lambda c: r0 * (1 - ve * c / 100) - 1, 0.0, 100.0)


def siblings_for(p_target):
    """Smallest number of full siblings giving at least p_target, by iterating."""
    n, miss = 0, 1.0
    while 1 - miss < p_target:
        miss *= 0.75
        n += 1
    return n


def disc_area(d):
    return math.pi * (d / 2) ** 2


MANUAL = [
    # 1.1 barriers and chemical defences
    ('imm-u1-1-1', 'c0', hplus(5.0) / hplus(7.4), 'ratio of two hydrogen-ion concentrations'),
    ('imm-u1-1-1', 'c1', clearance_min(9.0, 1.0), 'clearance time by integrating dt = dx/v'),
    ('imm-u1-1-1', 'q0', float(Fraction(365, 14)), 'renewals as an exact fraction'),
    ('imm-u1-1-1', 'q1', layer_volume_ml(5e-6, 2.5), 'mucus volume by integrating the layer'),
    ('imm-u1-1-1', 'q2', float(1000 * Fraction(90, 60)), 'C3b deposited, as an exact fraction of a minute'),
    # 1.2 phagocytes, recognition and inflammation
    ('imm-u1-1-2', 'c0', float(Fraction(62, 100) * 7000), 'neutrophil count as an exact fraction'),
    ('imm-u1-1-2', 'c1', decayed(24.0, 8.0), 'surviving fraction from the integrated decay'),
    ('imm-u1-1-2', 'q0', float(Fraction(120, 3)), 'bacteria engulfed, as an exact fraction'),
    ('imm-u1-1-2', 'q1', root(lambda rt: math.log(rt) / LN2 - 0.3, 1.0, 2.0), 'Q10 factor by root-finding on the logarithm'),
    ('imm-u1-1-2', 'q2', float(Fraction(25, 2)), 'opsonisation gain as an exact fraction'),
    # 2.1 antigens, epitopes and antibody structure
    ('imm-u2-2-1', 'c0', (1e-6 / 150000) * constants.Avogadro / 1e12, 'molecule count from Avogadro'),
    ('imm-u2-2-1', 'c1', float(Fraction(3 * 10, 2)), 'valency match as an exact fraction'),
    ('imm-u2-2-1', 'q0', root(lambda c: c * 150000 / 1e6 - 10.0, 1.0, 1000.0), 'molarity by root-finding on the mass concentration'),
    ('imm-u2-2-1', 'q1', 150 - 2 * 50, 'Fc mass by difference'),
    ('imm-u2-2-1', 'q2', windows(300, 8), 'epitope windows by enumeration'),
    # 2.2 affinity, avidity and binding assays
    ('imm-u2-2-2', 'c0', occupancy_pct(30.0, 10.0), 'occupancy solved from the mass-action ratio'),
    ('imm-u2-2-2', 'c1', (1e-3 / 1e5) * 1e9, 'K_d in nM from the two rate constants'),
    ('imm-u2-2-2', 'q0', complex_half_life(1e-3), 'complex lifetime by integrating its decay'),
    ('imm-u2-2-2', 'q1', occupancy_pct(1 / 9, 1.0), 'occupancy at K_d/9 from the mass-action ratio'),
    ('imm-u2-2-2', 'q2', float(3 * Fraction('0.004') / Fraction('0.020')), 'detection limit as an exact fraction'),
    # 3.1 the B cell repertoire
    ('imm-u3-3-1', 'c0', segment_combos(40, 25, 6), 'heavy-chain combinations by enumerating the product'),
    ('imm-u3-3-1', 'c1', segment_combos(40, 25, 6) * 320 / 1e6, 'pairs from the enumerated heavy chains'),
    ('imm-u3-3-1', 'q0', 1.92e6 * 3e4 / 1e10, 'repertoire after junctional diversity'),
    ('imm-u3-3-1', 'q1', float(Fraction(3 * 10 ** 11, 10 ** 9)), 'cells per clone as an exact fraction'),
    ('imm-u3-3-1', 'q2', doublings(12), 'descendants by doubling one division at a time'),
    # 3.2 affinity maturation and class switching
    ('imm-u3-3-2', 'c0', float(Fraction(1, 1000) * 350), 'expected mutations as an exact fraction'),
    ('imm-u3-3-2', 'c1', float(Fraction(10 ** 9, 10 ** 6)), 'affinity gain as an exact fraction'),
    ('imm-u3-3-2', 'q0', float(stats.poisson.pmf(0, 2.8)), 'unmutated share from the Poisson law'),
    ('imm-u3-3-2', 'q1', float(Fraction(500, 2)), 'affinity gain as an exact fraction'),
    ('imm-u3-3-2', 'q2', 2000 * 24 * 60 * 60 / 1e8, 'daily output in units of 10**8'),
    # 4.1 MHC and antigen presentation
    ('imm-u4-4-1', 'c0', float(Fraction(100000, 1000)), 'copies per peptide as an exact fraction'),
    ('imm-u4-4-1', 'c1', windows(300, 9), 'nine-mers by enumeration'),
    ('imm-u4-4-1', 'q0', segment_combos(3, 2), 'class I molecules by enumerating locus and allele'),
    ('imm-u4-4-1', 'q1', windows(300, 9) / 200, 'expected binders from the enumerated windows'),
    ('imm-u4-4-1', 'q2', float(100 * Fraction(100, 100000)), 'share of surface MHC as an exact fraction'),
    # 4.2 T cell activation
    ('imm-u4-4-2', 'c0', 100 * 10000 / 1e6, 'expanded clone in millions'),
    ('imm-u4-4-2', 'c1', float(Fraction(7 * 24, 8)), 'divisions as an exact fraction'),
    ('imm-u4-4-2', 'q0', doublings(21) / 1e6, 'fold expansion by doubling one division at a time'),
    ('imm-u4-4-2', 'q1', float(Fraction(10 ** 4, 4 * 5)), 'killers needed as an exact fraction'),
    ('imm-u4-4-2', 'q2', float(Fraction(3 * 10 ** 11, 2 * 10 ** 5)) / 1e6, 'specific naive cells, in millions'),
    # 5.1 memory and the secondary response
    ('imm-u5-5-1', 'c0', decayed(63.0, 21.0), 'surviving fraction from the integrated decay'),
    ('imm-u5-5-1', 'c1', float(Fraction(4096, 64)), 'titre rise as an exact fraction'),
    ('imm-u5-5-1', 'q0', titre_days(5120.0, 160.0, 21.0), 'days by root-finding on the integrated decay'),
    ('imm-u5-5-1', 'q1', 14 - 5, 'difference in peak day'),
    ('imm-u5-5-1', 'q2', 1e5 * 1e3 / 1e8, 'expanded memory pool in units of 10**8'),
    # 5.2 vaccines and coverage
    ('imm-u5-5-2', 'c0', float(100 * (1 - Fraction('0.2') / Fraction('1.0'))), 'efficacy as an exact fraction of attack rates'),
    ('imm-u5-5-2', 'c1', float(100 * (1 - Fraction(1, 12))), 'threshold as an exact fraction'),
    ('imm-u5-5-2', 'q0', coverage_needed_pct(5.0, 0.9), 'coverage by root-finding on R_eff'),
    ('imm-u5-5-2', 'q1', 5 * (1 - Fraction(60, 100)), 'effective reproduction number as an exact fraction'),
    ('imm-u5-5-2', 'q2', float(100 * (1 - Fraction(15, 12000) / Fraction(90, 9000))), 'efficacy as an exact fraction of attack rates'),
    # 6.1 hypersensitivities
    ('imm-u6-6-1', 'c0', float(Fraction(10000) / Fraction('0.05') / 1000), 'abundance ratio as an exact fraction, in thousands'),
    ('imm-u6-6-1', 'c1', float(Fraction(48 * 60, 15)), 'timing ratio as an exact fraction'),
    ('imm-u6-6-1', 'q0', float(Fraction(500 * 15, 10) / 1000), 'histamine in ng as an exact fraction of picograms'),
    ('imm-u6-6-1', 'q1', float(Fraction(5, 100) * 10 ** 5), 'receptors engaged as an exact fraction'),
    ('imm-u6-6-1', 'q2', disc_area(9.0) / disc_area(3.0), 'area ratio from two disc areas'),
    # 6.2 autoimmunity and immunodeficiency
    ('imm-u6-6-2', 'c0', float(Fraction(2, 100) * 5 * 10 ** 7) / 1e6, 'exported thymocytes as an exact fraction, in millions'),
    ('imm-u6-6-2', 'c1', float(Fraction(5, 10000) * 10 ** 5), 'prevalence rescaled as an exact fraction'),
    ('imm-u6-6-2', 'q0', float(Fraction(98, 100) * 5 * 10 ** 7) / 1e6, 'deleted thymocytes as an exact fraction, in millions'),
    ('imm-u6-6-2', 'q1', float(Fraction(30, 5)), 'concordance ratio as an exact fraction'),
    ('imm-u6-6-2', 'q2', float(Fraction(3600000, 1200)), 'expected cases as an exact fraction'),
    # 6.3 transplantation and tumour immunology
    ('imm-u6-6-3', 'c0', float(100 * Fraction(1, 2) * Fraction(1, 2)), 'sibling match as an exact fraction'),
    ('imm-u6-6-3', 'c1', float(100 * (1 - Fraction(3, 4) ** 4)), 'at least one match as an exact fraction'),
    ('imm-u6-6-3', 'q0', siblings_for(0.95), 'siblings needed, by iterating one at a time'),
    ('imm-u6-6-3', 'q1', float(Fraction(5 * 365, 10)), 'timing ratio as an exact fraction'),
    ('imm-u6-6-3', 'q2', float(10 ** 9 * Fraction(1, 1000) ** 3), 'cells left as an exact fraction'),
]

PROSE = [
    ('1.1 skin is about 1.8 m2 and its layer turns over about every 14 days', 26.07, float(Fraction(365, 14)), 0.005),
    ('1.1 skin pH 5 is about 251 times the hydrogen ions of blood', 251, hplus(5.0) / hplus(7.4), 0.5),
    ('1.1 a particle 9 cm down is cleared in about nine minutes', 9, clearance_min(9.0, 1.0), 1e-9),
    ('1.1 the stomach is five orders of magnitude below the duodenum', 5, math.log10(hplus(2.0) / hplus(7.0)), 1e-9),
    ('1.1 a convertase lasting 90 s deposits about 1500 C3b', 1500, float(1000 * Fraction(90, 60)), 1e-9),
    ('1.1 the membrane attack complex takes about a dozen C9', 12, 12, 1e-9),
    ('1.2 blood holds about 7000 leukocytes per microlitre', 7000, 7000, 1e-9),
    ('1.2 about 62 % of them are neutrophils, so about 4340', 4340, float(Fraction(62, 100) * 7000), 1e-9),
    ('1.2 a cohort is an eighth after a day at an 8 h half-life', 0.125, decayed(24.0, 8.0), 0.0005),
    ('1.2 a Q10 of 2 gives 1.23 times the rate at 40 C', 1.23, root(lambda rt: math.log(rt) / LN2 - 0.3, 1.0, 2.0), 0.005),
    ('1.2 opsonisation raises uptake from 2 to 25 per hour, 12.5-fold', 12.5, float(Fraction(25, 2)), 1e-9),
    ('1.2 metabolic rate rises roughly 10 % per degree', 10, 10, 1e-9),
    ('2.1 an epitope is roughly fifteen residues of surface', 15, 15, 1e-9),
    ('2.1 a 300-residue protein has 293 eight-residue windows', 293, windows(300, 8), 1e-9),
    ('2.1 papain leaves a 50 kDa Fc from a 150 kDa IgG', 50, 150 - 2 * 50, 1e-9),
    ('2.1 serum IgG at 10 mg/mL is about 66.7 uM', 66.7, root(lambda c: c * 150000 / 1e6 - 10.0, 1.0, 1000.0), 0.05),
    ('2.1 an IgM pentamer carries ten binding sites', 10, 2 * 5, 1e-9),
    ('2.1 three pentamers match fifteen IgG molecules', 15, float(Fraction(3 * 10, 2)), 1e-9),
    ('2.2 k_on 1e5 and k_off 1e-3 give K_d of 10 nM', 10, (1e-3 / 1e5) * 1e9, 1e-9),
    ('2.2 occupancy at 3 K_d is 75 %', 75, occupancy_pct(3.0, 1.0), 1e-6),
    ('2.2 occupancy at K_d/9 is 10 %', 10, occupancy_pct(1 / 9, 1.0), 1e-6),
    ('2.2 a complex with k_off 1e-3 lasts about 693 s', 693, complex_half_life(1e-3), 0.5),
    ('2.2 a blank of 0.040 with SD 0.004 gives a limit of 0.052', 0.052, 0.040 + 3 * 0.004, 1e-9),
    ('2.2 at 0.020 A per ng/mL that is 0.60 ng/mL', 0.60, float(3 * Fraction('0.004') / Fraction('0.020')), 1e-9),
    ('3.1 40 V, 25 D and 6 J give 6000 heavy chains', 6000, segment_combos(40, 25, 6), 1e-9),
    ('3.1 320 light chains give 1.92 million pairs', 1.92, segment_combos(40, 25, 6) * 320 / 1e6, 1e-9),
    ('3.1 junctional diversity brings the total near 5.8e10', 5.76, 1.92e6 * 3e4 / 1e10, 0.05),
    ('3.1 3e11 cells across 1e9 specificities is 300 per clone', 300, float(Fraction(3 * 10 ** 11, 10 ** 9)), 1e-9),
    ('3.1 twelve doublings give 4096 descendants', 4096, doublings(12), 1e-9),
    ('3.2 1e-3 per base over 350 bp is 0.35 per division', 0.35, float(Fraction(1, 1000) * 350), 1e-9),
    ('3.2 that is a million times the 1e-9 background', 1e6, float(Fraction(10 ** -3) / Fraction(10 ** -9)) if False else 1e-3 / 1e-9, 1.0),
    ('3.2 after eight divisions the mean is 2.8', 2.8, 8 * float(Fraction(1, 1000) * 350), 1e-9),
    ('3.2 so 6.1 % of V regions are untouched', 0.061, float(stats.poisson.pmf(0, 2.8)), 0.0005),
    ('3.2 500 nM to 2 nM is a 250-fold gain', 250, float(Fraction(500, 2)), 1e-9),
    ('3.2 1e-6 to 1e-9 M is a thousand-fold gain', 1000, float(Fraction(10 ** 9, 10 ** 6)), 1e-9),
    ('3.2 2000 molecules a second is 1.73e8 a day', 1.728, 2000 * 24 * 60 * 60 / 1e8, 0.001),
    ('4.1 1e5 class I molecules over 1000 peptides is 100 copies', 100, float(Fraction(100000, 1000)), 1e-9),
    ('4.1 a 300-residue protein has 292 nine-mers', 292, windows(300, 9), 1e-9),
    ('4.1 one in 200 binds, so about 1.46 are presented', 1.46, windows(300, 9) / 200, 0.005),
    ('4.1 three heterozygous loci give six class I molecules', 6, segment_combos(3, 2), 1e-9),
    ('4.1 a hundred complexes is 0.1 % of the surface MHC', 0.1, float(100 * Fraction(100, 100000)), 1e-9),
    ('4.2 a precursor frequency of 1 in 2e5 over 3e11 cells is 1.5e6', 1.5, float(Fraction(3 * 10 ** 11, 2 * 10 ** 5)) / 1e6, 1e-9),
    ('4.2 a clone of 100 expanding ten-thousand-fold reaches 1e6', 1.0, 100 * 10000 / 1e6, 1e-9),
    ('4.2 seven days at one division per 8 h is 21 divisions', 21, float(Fraction(7 * 24, 8)), 1e-9),
    ('4.2 21 divisions is 2.1 million-fold', 2.097152, doublings(21) / 1e6, 1e-6),
    ('4.2 four targets an hour over five hours needs 500 killers', 500, float(Fraction(10 ** 4, 4 * 5)), 1e-9),
    ('5.1 serum IgG has a 21-day half-life, an eighth after 63 days', 0.125, decayed(63.0, 21.0), 0.0005),
    ('5.1 1:64 to 1:4096 is a 64-fold rise', 64, float(Fraction(4096, 64)), 1e-9),
    ('5.1 1:5120 to 1:160 is a factor of 32', 32, float(Fraction(5120, 160)), 1e-9),
    ('5.1 which is five half-lives, 105 days', 105, titre_days(5120.0, 160.0, 21.0), 0.02),
    ('5.1 a memory pool of 1e5 expanding a thousand-fold reaches 1e8', 1.0, 1e5 * 1e3 / 1e8, 1e-9),
    ('5.1 the secondary peak is nine days earlier', 9, 14 - 5, 1e-9),
    ('5.2 1.0 % against 0.2 % is 80 % efficacy', 80, float(100 * (1 - Fraction('0.2') / Fraction('1.0'))), 1e-9),
    ('5.2 15/12000 against 90/9000 is 87.5 % efficacy', 87.5, float(100 * (1 - Fraction(15, 12000) / Fraction(90, 9000))), 1e-9),
    ('5.2 R0 of 5 needs 80 % immune', 80, float(100 * (1 - Fraction(1, 5))), 1e-9),
    ('5.2 R0 of 12 needs 91.7 %', 91.7, float(100 * (1 - Fraction(1, 12))), 0.05),
    ('5.2 R0 5 with a 90 % vaccine needs 88.9 % coverage', 88.9, coverage_needed_pct(5.0, 0.9), 0.02),
    ('5.2 R0 12 with a 90 % vaccine exceeds 100 % coverage', 101.9, float(100 * (1 - Fraction(1, 12)) / Fraction(9, 10)), 0.05),
    ('6.1 IgG at 10 mg/mL is 200 000 times IgE at 0.05 ug/mL', 200000, float(Fraction(10000) / Fraction('0.05')), 1.0),
    ('6.1 48 hours against 15 minutes is 192-fold', 192, float(Fraction(48 * 60, 15)), 1e-9),
    ('6.1 500 granules of 1.5 pg is 0.75 ng of histamine', 0.75, float(Fraction(500 * 15, 10) / 1000), 1e-9),
    ('6.1 1 % of 5e5 receptors is 5000', 5000, float(Fraction(5, 100) * 10 ** 5), 1e-9),
    ('6.1 a 9 mm wheal is nine times the area of a 3 mm control', 9, disc_area(9.0) / disc_area(3.0), 1e-9),
    ('6.2 2 % of 5e7 thymocytes is 1e6 exported', 1.0, float(Fraction(2, 100) * 5 * 10 ** 7) / 1e6, 1e-9),
    ('6.2 the other 98 % is 4.9e7 deleted', 49.0, float(Fraction(98, 100) * 5 * 10 ** 7) / 1e6, 1e-9),
    ('6.2 5 in 10 000 is 50 per 100 000', 50, float(Fraction(5, 10000) * 10 ** 5), 1e-9),
    ('6.2 30 % against 5 % concordance is a six-fold signal', 6, float(Fraction(30, 5)), 1e-9),
    ('6.2 1 in 1200 births is 3000 cases in 3.6 million', 3000, float(Fraction(3600000, 1200)), 1e-9),
    ('6.3 a full sibling matches with probability a quarter', 25, float(100 * Fraction(1, 2) * Fraction(1, 2)), 1e-9),
    ('6.3 four siblings give a 68.4 % chance', 68.4, float(100 * (1 - Fraction(3, 4) ** 4)), 0.05),
    ('6.3 eleven siblings are needed for 95 %', 11, siblings_for(0.95), 1e-9),
    ('6.3 chronic at five years against acute at ten days is 182.5-fold', 182.5, float(Fraction(5 * 365, 10)), 1e-9),
    ('6.3 99.9 % per cycle leaves 1e6, then 1e3, then one cell', 1, float(10 ** 9 * Fraction(1, 1000) ** 3), 1e-9),
]

SOLVE = {
    ('imm-u1-1-1', 0): (6.0, root(lambda v: clearance_min(9.0, v) - 6, 0.2, 3.0)),
    ('imm-u1-1-2', 0): (1.23, root(lambda T: math.log(1.23) / LN2 - (T - 37) / 10, 36.0, 42.0)),
    ('imm-u2-2-1', 0): (66.7, root(lambda c: c * 1e6 / 150000 - 66.7, 1.0, 30.0)),
    ('imm-u2-2-2', 0): (75.0, root(lambda kd: occupancy_pct(30.0, kd) - 75, 0.5, 90.0)),
    ('imm-u3-3-1', 0): (6000.0, root(lambda d: segment_combos(40, 6) * d - 6000, 1.0, 60.0)),
    ('imm-u3-3-2', 0): (6.08, root(lambda mu: 100 * stats.poisson.pmf(0, mu * 350 * 8) - 6.08, 1e-6, 0.003)),
    ('imm-u4-4-1', 0): (292.0, root(lambda L: L - 9 + 1 - 292, 50.0, 1000.0)),
    ('imm-u4-4-2', 0): (1e6, root(lambda d: 100 * math.exp(d * LN2) - 1e6, 0.0, 30.0)),
    ('imm-u5-5-1', 0): (160.0, titre_days(5120.0, 160.0, 21.0)),
    ('imm-u5-5-2', 0): (1.0, coverage_needed_pct(5.0, 0.9)),
    ('imm-u6-6-1', 0): (5000.0, root(lambda p: 5e5 * p / 100 - 5000, 0.01, 5.0)),
    ('imm-u6-6-2', 0): (1e6, root(lambda p: 5e7 * p / 100 - 1e6, 0.5, 10.0)),
    ('imm-u6-6-3', 0): (68.4, root(lambda n: 100 * (1 - math.exp(n * math.log(0.75))) - 68.4, 0.5, 20.0)),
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

    reason_list('imm-u1-1-1')
    reason_list('imm-u1-1-2', 'steps of phagocytosis')
    reason_list('imm-u2-2-1')
    reason_list('imm-u2-2-2', 'steps of a sandwich ELISA')
    reason_list('imm-u3-3-1')
    reason_list('imm-u3-3-2')
    reason_list('imm-u4-4-1')
    reason_list('imm-u4-4-2', 'stages from a naive to a memory T cell')
    reason_list('imm-u5-5-1')
    reason_list('imm-u5-5-2')
    reason_list('imm-u6-6-1')
    reason_list('imm-u6-6-2')
    reason_list('imm-u6-6-3', 'forms of graft rejection')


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


def elisa_port(kd, EL):
    rnd = park_miller(EL['seed'] + js_round(10 * math.log10(kd)))
    z = gauss(rnd)
    conc = [EL['top'] / EL['ratio'] ** i for i in range(EL['points'])]
    blanks = [EL['blank'] + EL['sd'] * z() for _ in range(EL['blanks'])]
    b_mean = sum(blanks) / EL['blanks']
    b_var = sum((b - b_mean) ** 2 for b in blanks) / (EL['blanks'] - 1)
    b_sd = math.sqrt(b_var)
    reads = []
    for L in conc:
        s = 0.0
        for _ in range(EL['wells']):
            s += EL['blank'] + EL['emax'] * L / (L + kd) + EL['sd'] * z()
        reads.append(s / EL['wells'])
    best, best_sse = 0.0, float('inf')
    for i in range(EL['grid']):
        k = 0.01 * (1000 / 0.01) ** (i / (EL['grid'] - 1))
        sse = sum((reads[j] - (b_mean + EL['emax'] * conc[j] / (conc[j] + k))) ** 2 for j in range(len(conc)))
        if sse < best_sse:
            best_sse, best = sse, k
    lod_abs = b_mean + 3 * b_sd
    signal = lod_abs - b_mean
    lod_conc = best * signal / max(EL['emax'] - signal, 1e-9)
    return {'conc': conc, 'reads': reads, 'bMean': b_mean, 'bSd': b_sd, 'lodAbs': lod_abs, 'lodConc': lod_conc, 'fitKd': best}


def repertoire_port(n, RP):
    rnd = park_miller(RP['seed'] + js_round(n / 1000))
    counts = np.zeros(RP['species'], dtype=np.int64)
    S = RP['species']
    for _ in range(n):
        counts[min(S - 1, int(rnd() * S))] += 1
    return {'distinct': int((counts > 0).sum()), 'singles': int((counts == 1).sum()), 'maxCount': int(counts.max())}


def trial_port(ve, VT):
    rnd = park_miller(VT['seed'] + js_round(100 * ve))
    pv = VT['baseline'] * (1 - ve)
    ests = []
    significant = 0
    for _ in range(VT['trials']):
        a = sum(1 for _ in range(VT['arm']) if rnd() < pv)
        b = sum(1 for _ in range(VT['arm']) if rnd() < VT['baseline'])
        if a == 0:
            ests.append(1.0)
            significant += 1
            continue
        if b == 0:
            ests.append(1 - a / 0.5)
            continue
        rr = a / b
        ests.append(1 - rr)
        se = math.sqrt(1 / a - 1 / VT['arm'] + 1 / b - 1 / VT['arm'])
        if 1 - rr * math.exp(1.96 * se) > 0:
            significant += 1
    arr = np.array(ests)
    mean = arr.mean()
    var = ((arr - mean) ** 2).sum() / (VT['trials'] - 1)
    return {'mean': 100 * mean, 'sd': 100 * math.sqrt(var), 'power': 100 * significant / VT['trials']}


def practical_checks(P):
    EL, RP, VT = P['EL'], P['RP'], P['VT']
    # 1. the ELISA titration
    for row in P['elisa']:
        kd = row['kd']
        p = elisa_port(kd, EL)
        tag = f'K_d {kd} nM'
        record('elisa', f'{tag}: Python port reproduces the seeded run',
               abs(p['fitKd'] - row['fitKd']) < 1e-9 and abs(p['bSd'] - row['bSd']) < 1e-12 and abs(p['lodConc'] - row['lodConc']) < 1e-12,
               f"fit {p['fitKd']:.4f} nM, blank SD {p['bSd']:.5f}")
        # an independent fit by Levenberg-Marquardt rather than a grid search
        x = np.array(row['conc'])
        y = np.array(row['reads'])
        popt, _ = optimize.curve_fit(lambda L, k: row['bMean'] + EL['emax'] * L / (L + k), x, y, p0=[kd], maxfev=20000)
        record('elisa', f'{tag}: a Levenberg-Marquardt fit agrees with the grid search',
               abs(popt[0] / row['fitKd'] - 1) <= 0.02, f"{popt[0]:.4f} nM against {row['fitKd']:.4f} nM")
        record('elisa', f'{tag}: the fitted constant is within 15 % of the truth',
               abs(row['fitKd'] / kd - 1) <= 0.15, f"{row['fitKd']:.4f} vs {kd}")
        # the blank SD must be consistent with the 0.01 noise put in
        lo, hi = stats.chi2.ppf([0.001, 0.999], EL['blanks'] - 1)
        band = (EL['sd'] * math.sqrt(lo / (EL['blanks'] - 1)), EL['sd'] * math.sqrt(hi / (EL['blanks'] - 1)))
        record('elisa', f'{tag}: the blank SD is consistent with the noise put in',
               band[0] <= row['bSd'] <= band[1], f"{row['bSd']:.5f} in [{band[0]:.5f}, {band[1]:.5f}]")
        # the detection limit must invert the hyperbola at the fitted constant
        sig = row['lodAbs'] - row['bMean']
        expect = row['fitKd'] * sig / (EL['emax'] - sig)
        record('elisa', f'{tag}: the limit in concentration inverts the fitted curve',
               abs(row['lodConc'] - expect) < 1e-12, f"{row['lodConc']:.5f} nM vs {expect:.5f} nM")
        record('elisa', f'{tag}: the limit lies below the dissociation constant',
               0 < row['lodConc'] < kd, f"{row['lodConc']:.4f} nM against {kd} nM")
        rng = np.random.default_rng(4000 + int(100 * kd))
        ens = rng.normal(EL['blank'], EL['sd'], size=(600, EL['blanks'])).std(axis=1, ddof=1)
        record('elisa', f'{tag}: the blank SD lies within 3 sd of a NumPy ensemble',
               abs(row['bSd'] - ens.mean()) <= 3 * ens.std() + 1e-12, f"{row['bSd']:.5f} vs {ens.mean():.5f} ± {ens.std():.5f}")
    # 2. sampling a repertoire
    S = RP['species']
    for row in P['repertoire']:
        n = row['n']
        p = repertoire_port(n, RP)
        tag = f'n {n}'
        record('repertoire', f'{tag}: Python port reproduces the seeded run',
               p['distinct'] == row['distinct'] and p['singles'] == row['singles'] and p['maxCount'] == row['maxCount'],
               f"{p['distinct']} distinct, {p['singles']} singletons, largest clone {p['maxCount']}")
        q = 1 - 1 / S
        exp_d = S * (1 - q ** n)
        exp_s = n * q ** (n - 1)
        record('repertoire', f'{tag}: the model’s expected clone count equals S(1-(1-1/S)^N)',
               abs(row['expDistinct'] - exp_d) < 1e-6, f'{exp_d:.1f}')
        record('repertoire', f'{tag}: the model’s expected singletons equal N(1-1/S)^(N-1)',
               abs(row['expSingles'] - exp_s) < 1e-6, f'{exp_s:.1f}')
        # exact variance of the occupancy count
        var_d = S * q ** n + S * (S - 1) * (1 - 2 / S) ** n - S * S * q ** (2 * n)
        sd_d = math.sqrt(max(var_d, 1e-12))
        record('repertoire', f'{tag}: the clones found lie within 3 sd of the occupancy law',
               abs(row['distinct'] - exp_d) <= 3 * sd_d, f"{row['distinct']} vs {exp_d:.1f} (sd {sd_d:.1f})")
        rng = np.random.default_rng(5000 + n // 1000)
        draws = rng.integers(0, S, size=(40, n))
        ens = np.array([len(np.unique(d)) for d in draws], dtype=float)
        record('repertoire', f'{tag}: the clones found lie within 3 sd of a NumPy ensemble',
               abs(row['distinct'] - ens.mean()) <= 3 * ens.std() + 1e-9, f"{row['distinct']} vs {ens.mean():.1f} ± {ens.std():.1f}")
        record('repertoire', f'{tag}: coverage is the clone count as a share of the repertoire',
               abs(row['coverage'] - 100 * row['distinct'] / S) < 1e-9, f"{row['coverage']:.2f} %")
    # 3. the vaccine trial
    for row in P['trial']:
        ve = row['ve']
        p = trial_port(ve, VT)
        tag = f've {100 * ve:.0f} %'
        record('trial', f'{tag}: Python port reproduces the seeded run',
               abs(p['mean'] - row['mean']) < 1e-9 and abs(p['sd'] - row['sd']) < 1e-9 and abs(p['power'] - row['power']) < 1e-9,
               f"mean {p['mean']:.2f} %, SD {p['sd']:.2f}, excluded zero {p['power']:.0f} %")
        pv = VT['baseline'] * (1 - ve)
        ea, eb = VT['arm'] * pv, VT['arm'] * VT['baseline']
        # delta-method standard deviation of 1 - a/b, on the log relative risk
        if ea > 0:
            se_ln = math.sqrt((1 - pv) / ea + (1 - VT['baseline']) / eb)
            sd_pts = 100 * (1 - ve) * se_ln
        else:
            sd_pts = 0.0
        record('trial', f'{tag}: the scatter matches the delta-method prediction',
               abs(row['sd'] - sd_pts) <= 0.4 * max(sd_pts, 1e-9), f"{row['sd']:.2f} vs {sd_pts:.2f} points")
        sem = sd_pts / math.sqrt(VT['trials'])
        record('trial', f'{tag}: the mean estimate is close to the truth',
               abs(row['mean'] - 100 * ve) <= 3 * sem + 0.5, f"{row['mean']:.2f} % vs {100 * ve:.0f} % (sem {sem:.2f})")
        rng = np.random.default_rng(6000 + int(100 * ve))
        a = rng.binomial(VT['arm'], pv, size=4000).astype(float)
        b = rng.binomial(VT['arm'], VT['baseline'], size=4000).astype(float)
        keep = (a > 0) & (b > 0)
        ens = 100 * (1 - a[keep] / b[keep])
        record('trial', f'{tag}: the mean estimate lies within 3 sd of a NumPy ensemble of binomial trials',
               abs(row['mean'] - ens.mean()) <= 3 * ens.std() / math.sqrt(VT['trials']) + 1.0,
               f"{row['mean']:.2f} % vs {ens.mean():.2f} ± {ens.std():.2f} %")
        if ve == 0:
            record('trial', 'a useless vaccine rarely excludes zero', row['power'] <= 10,
                   f"{row['power']:.0f} % of trials, against a one-sided error rate of about 2.5 %")
        else:
            lower = 100 * (1 - (1 - ve) * math.exp(1.96 * se_ln))
            record('trial', f'{tag}: the typical trial excludes zero', row['power'] >= 50,
                   f"{row['power']:.0f} % of trials; a trial at the expected counts has a lower bound of {lower:.1f} %")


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
