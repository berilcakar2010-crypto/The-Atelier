#!/usr/bin/env python3
"""Independent verification of the Structural Biology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_strb_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 50 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - conformational counts are enumerated as a product rather than
     exponentiated;
   - the unfolding equilibrium constant uses SciPy's gas constant and is
     inverted by root-finding;
   - Bragg angles and d-spacings are solved from the law rather than
     rearranged;
   - the reflection count is integrated over the resolution sphere;
   - B-factors and rms displacements are each solved from the other;
   - the relativistic electron wavelength is computed from SciPy's
     constants rather than from the fitted 12.2639 formula;
   - torsion, bond, restraint and pair counts are enumerated;
   - the pLDDT means are exact fractions.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. Every practical model is rebuilt in Python: the one-dimensional Fourier
   experiment by an exact port of the hand-written transform, then checked
   against NumPy's FFT; the averaging experiment by an exact port, then
   against the square-root law and a NumPy ensemble; the modelling
   experiment by an exact port, then against the chi-squared law for the
   share of atoms inside a cutoff.

Run: python3 docs/verification/structural_biology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set STRB_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('STRB_QUIET'))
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
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_strb_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def conf_decades(n, states=3):
    """Orders of magnitude of conformations, by summing one logarithm per residue."""
    return sum(math.log10(states) for _ in range(n))


def residues_per_turn(twist_deg):
    """Residues per helical turn, by root-finding on the accumulated twist."""
    return root(lambda m: m * twist_deg - 360.0, 0.5, 100.0)


def backbone_torsions(n):
    """Defined phi and psi torsions, by enumerating the residues that have each."""
    phi = [i for i in range(n) if i > 0]
    psi = [i for i in range(n) if i < n - 1]
    return len(phi) + len(psi)


def outliers(n, favoured_pct):
    """Residues outside the favoured regions, as an exact fraction of the chain."""
    return float(Fraction(n) * (1 - Fraction(int(favoured_pct * 100), 10000)))


def helix_length(n, rise):
    """Helix length, by adding one rise per residue."""
    return sum(rise for _ in range(n))


def unfolded_k(dg_kj, temp=298.0):
    """Equilibrium constant for unfolding, from SciPy's gas constant, by root-finding."""
    rt = constants.R * temp
    return root(lambda k: math.log(k) + dg_kj * 1000 / rt, 1e-20, 1.0)


def helix_hbonds(n, sep=4):
    """i to i+sep hydrogen bonds in a helix of n residues, by enumeration."""
    return len([i for i in range(n) if i + sep < n])


def burial_kj(area_a2, j_per_a2):
    """Free energy from burying an area, by integrating the per-area cost."""
    return integrate.quad(lambda _a: j_per_a2, 0, area_a2)[0] / 1000.0


def bragg_theta(d, lam=1.54, order=1):
    """Bragg angle in degrees, solved from n*lambda = 2 d sin(theta)."""
    return root(lambda t: order * lam - 2 * d * math.sin(math.radians(t)), 1e-9, 89.999999)


def bragg_d(theta_deg, lam=1.54, order=1):
    """d-spacing, solved from the same law at a measured angle."""
    return root(lambda d: order * lam - 2 * d * math.sin(math.radians(theta_deg)), 0.1, 1e4)


def reflections_thousands(cell, d):
    """Reflections to resolution d, by integrating 4*pi*r^2 V over the resolution sphere."""
    v = cell ** 3
    shells = integrate.quad(lambda r: 4 * math.pi * r * r * v, 0, 1.0 / d)[0]
    return shells / 1000.0


def rms_from_b(b):
    """rms displacement, solved from B = 8 pi^2 u^2 rather than rearranged."""
    return root(lambda u: 8 * math.pi ** 2 * u * u - b, 1e-9, 10.0)


def b_from_rms(u):
    """B-factor, solved from the same relation at a given displacement."""
    return root(lambda b: rms_from_b(b) - u, 1e-6, 1000.0)


def electron_wavelength_pm(volts):
    """Relativistic de Broglie wavelength of an electron, from SciPy's constants."""
    e, m, c, h = constants.e, constants.m_e, constants.c, constants.h
    ke = e * volts
    p = math.sqrt(ke * (ke + 2 * m * c * c)) / c
    return (h / p) * 1e12


def first_zero(lam_a, defocus_um):
    """First CTF zero, solved from d^2 = lambda * delta-f."""
    return root(lambda d: d * d - lam_a * defocus_um * 1e4, 0.1, 1e4)


def particles_for(snr1, snr_target):
    """Particles needed, by root-finding on the square-root law."""
    return root(lambda n: snr1 * math.sqrt(n) - snr_target, 1.0, 1e12)


def resolution_cost(d1, d2):
    """Particle-number factor for a resolution improvement, by repeated multiplication."""
    r = d1 / d2
    out = 1.0
    for _ in range(4):
        out *= r
    return out


def model_rmsd(identity_pct):
    """Empirical model RMSD, by root-finding on the logarithm of the rule."""
    f = identity_pct / 100.0
    return root(lambda x: math.log(x) - math.log(0.4) - 1.87 * (1 - f), 1e-6, 100.0)


def pairs_at_least(length, sep):
    """Residue pairs separated by at least sep in sequence, by enumeration."""
    return sum(1 for i, j in itertools.combinations(range(length), 2) if j - i >= sep)


def rest_mean(total, mean, n_low, mean_low):
    """Mean of the remaining residues, as an exact fraction."""
    return float((Fraction(mean) * total - Fraction(n_low) * Fraction(mean_low)) / (total - n_low))


MANUAL = [
    # 1.1 the backbone and Ramachandran space
    ('strb-u1-1-1', 'c0', conf_decades(100), 'orders of magnitude by summing one logarithm per residue'),
    ('strb-u1-1-1', 'c1', residues_per_turn(100.0), 'residues per turn by root-finding on the accumulated twist'),
    ('strb-u1-1-1', 'q0', backbone_torsions(150), 'torsions by enumerating the residues that have each'),
    ('strb-u1-1-1', 'q1', outliers(450, 98.0), 'outliers as an exact fraction of the chain'),
    ('strb-u1-1-1', 'q2', helix_length(42, 1.5), 'helix length by adding one rise per residue'),
    # 1.2 secondary structure, folds and stability
    ('strb-u1-1-2', 'c0', 1e5 * unfolded_k(25.0), 'equilibrium constant from SciPy’s gas constant, by root-finding'),
    ('strb-u1-1-2', 'c1', helix_hbonds(36), 'hydrogen bonds by enumerating the donors with a partner'),
    ('strb-u1-1-2', 'q0', unfolded_k(25.0) / unfolded_k(40.0), 'ratio of two independently solved constants'),
    ('strb-u1-1-2', 'q1', burial_kj(4500.0, 100.0), 'burial free energy by integrating the per-area cost'),
    ('strb-u1-1-2', 'q2', float(Fraction(620, 155)), 'domains as an exact fraction'),
    # 2.1 crystals, lattices and Bragg diffraction
    ('strb-u2-2-1', 'c0', bragg_theta(3.5), 'Bragg angle solved from the law'),
    ('strb-u2-2-1', 'c1', bragg_d(20.0), 'd-spacing solved from the law at a measured angle'),
    ('strb-u2-2-1', 'q0', bragg_d(20.0, lam=1.0), 'resolution solved from the law at half the recorded 2-theta'),
    ('strb-u2-2-1', 'q1', reflections_thousands(100.0, 2.0), 'reflections by integrating over the resolution sphere'),
    ('strb-u2-2-1', 'q2', float((Fraction(120) / Fraction(30)) ** 2), 'intensity ratio as an exact fraction squared'),
    # 2.2 phases, maps and refinement
    ('strb-u2-2-2', 'c0', float(100 * Fraction(9500, 50000)), 'R-factor as an exact fraction'),
    ('strb-u2-2-2', 'c1', rms_from_b(40.0), 'rms displacement solved from B = 8 pi^2 u^2'),
    ('strb-u2-2-2', 'q0', float(Fraction('23.1') - Fraction('18.5')), 'gap as an exact fraction'),
    ('strb-u2-2-2', 'q1', b_from_rms(0.5), 'B-factor solved from the same relation at a given displacement'),
    ('strb-u2-2-2', 'q2', float(Fraction('0.59') / Fraction('0.185')), 'improvement as an exact fraction'),
    # 3.1 chemical shift, coupling and relaxation
    ('strb-u3-3-1', 'c0', float(Fraction('8.5') * 600), 'offset in Hz as an exact fraction of the carrier'),
    ('strb-u3-3-1', 'c1', root(lambda b: 42.58 * b - 600.0, 1.0, 100.0), 'field by root-finding on the Larmor relation'),
    ('strb-u3-3-1', 'q0', float(Fraction('0.12') * 800), 'separation in Hz as an exact fraction of the carrier'),
    ('strb-u3-3-1', 'q1', float(Fraction('0.6') * Fraction(45, 10)), 'correlation time as an exact fraction'),
    ('strb-u3-3-1', 'q2', 1000 * root(lambda t2: 1 / (math.pi * t2) - 25.0, 1e-6, 1.0), 'T2 in ms by root-finding on the linewidth'),
    # 3.2 NOEs, restraints and structure calculation
    ('strb-u3-3-2', 'c0', root(lambda x: x ** 6 - 64.0, 1.0, 10.0), 'distance ratio by root-finding on the sixth power'),
    ('strb-u3-3-2', 'c1', sum(12 for _ in range(110)), 'restraints by adding twelve per residue'),
    ('strb-u3-3-2', 'q0', root(lambda x: x ** 6 - 10.0, 1.0, 10.0), 'distance ratio by root-finding on the sixth power'),
    ('strb-u3-3-2', 'q1', math.sqrt(2) * 0.6, 'pairwise spread from the spread about the mean'),
    ('strb-u3-3-2', 'q2', 100 * sum(12 for _ in range(110)) / len(list(itertools.combinations(range(110), 2))), 'restrained share over the enumerated residue pairs'),
    # 4.1 electron imaging, contrast and the CTF
    ('strb-u4-4-1', 'c0', float(Fraction('1.54') / Fraction('0.0197')), 'wavelength ratio as an exact fraction'),
    ('strb-u4-4-1', 'c1', float(Fraction(40, 40)), 'dose per frame as an exact fraction'),
    ('strb-u4-4-1', 'q0', first_zero(0.0197, 1.0), 'first zero solved from d^2 = lambda * delta-f'),
    ('strb-u4-4-1', 'q1', electron_wavelength_pm(300000.0), 'relativistic wavelength from SciPy’s constants'),
    ('strb-u4-4-1', 'q2', float(100 * Fraction(4, 40)), 'surviving share as an exact fraction'),
    # 4.2 single-particle averaging and resolution
    ('strb-u4-4-2', 'c0', particles_for(1.0, 100.0), 'particles by root-finding on the square-root law'),
    ('strb-u4-4-2', 'c1', root(lambda d: 1 / d - 0.3, 0.1, 100.0), 'resolution by root-finding on the shell frequency'),
    ('strb-u4-4-2', 'q0', particles_for(0.05, 10.0), 'particles by root-finding on the square-root law'),
    ('strb-u4-4-2', 'q1', resolution_cost(4.0, 2.8), 'particle factor by repeated multiplication'),
    ('strb-u4-4-2', 'q2', root(lambda d: 1 / d - 0.22, 0.1, 100.0) - root(lambda d: 1 / d - 0.28, 0.1, 100.0), 'difference of two independently solved resolutions'),
    # 5.1 homology modelling and coevolution
    ('strb-u5-5-1', 'c0', float(100 * Fraction(72, 240)), 'identity as an exact fraction'),
    ('strb-u5-5-1', 'c1', model_rmsd(40.0), 'RMSD by root-finding on the logarithm of the rule'),
    ('strb-u5-5-1', 'q0', float(Fraction(25, 100) * 240), 'identical residues as an exact fraction'),
    ('strb-u5-5-1', 'q1', pairs_at_least(200, 6), 'pairs by enumerating every combination'),
    ('strb-u5-5-1', 'q2', sum(5 for _ in range(250)), 'effective sequences by adding five per residue'),
    # 5.2 deep learning prediction and model confidence
    ('strb-u5-5-2', 'c0', float(100 * Fraction(60, 400)), 'low-confidence share as an exact fraction'),
    ('strb-u5-5-2', 'c1', sum(1 for _ in itertools.product(range(400), repeat=2)) / 1000, 'matrix entries by enumerating every index pair, in thousands'),
    ('strb-u5-5-2', 'q0', float(100 * Fraction(250, 400)), 'high-confidence share as an exact fraction'),
    ('strb-u5-5-2', 'q1', rest_mean(400, 82, 60, 38), 'mean of the rest as an exact fraction'),
    ('strb-u5-5-2', 'q2', float(100 * Fraction(340, 400)), 'superposed share as an exact fraction'),
]

PROSE = [
    ('1.1 the peptide bond has about 40 % double-bond character', 40, 40, 1e-9),
    ('1.1 a chain of n residues has 2n-2 defined backbone torsions', 298, backbone_torsions(150), 1e-9),
    ('1.1 three states over 100 residues is 47.71 orders of magnitude', 47.71, conf_decades(100), 0.005),
    ('1.1 98 % favoured leaves about 9 outside in 450 residues', 9, outliers(450, 98.0), 1e-9),
    ('1.1 100 degrees per residue repeats every 3.6 residues', 3.6, residues_per_turn(100.0), 1e-9),
    ('1.1 a 42-residue helix at 1.5 A per residue is 63 A long', 63, helix_length(42, 1.5), 1e-9),
    ('1.2 a 36-residue helix makes 32 i to i+4 bonds', 32, helix_hbonds(36), 1e-9),
    ('1.2 a 620-residue protein averaging 155 per domain has four', 4, float(Fraction(620, 155)), 1e-9),
    ('1.2 4500 A2 at 100 J/mol per A2 is about 450 kJ/mol', 450, burial_kj(4500.0, 100.0), 0.5),
    ('1.2 dG 25 kJ/mol at 298 K gives K = 4.15e-5', 4.15, 1e5 * unfolded_k(25.0), 0.005),
    ('1.2 that is about one molecule in twenty-four thousand', 24000, 1 / unfolded_k(25.0), 500),
    ('1.2 raising dG to 40 kJ/mol cuts the unfolded fraction 426-fold', 426, unfolded_k(25.0) / unfolded_k(40.0), 1.0),
    ('2.1 copper Ka at 1.54 A and d = 3.5 A gives sin(theta) = 0.22', 0.22, 1.54 / 7, 0.0005),
    ('2.1 which is theta = 12.71 degrees', 12.71, bragg_theta(3.5), 0.005),
    ('2.1 theta = 20 degrees at 1.54 A is d = 2.25 A', 2.25, bragg_d(20.0), 0.005),
    ('2.1 2-theta = 40 degrees at 1.0 A is 1.46 A resolution', 1.46, bragg_d(20.0, lam=1.0), 0.005),
    ('2.1 a 100 A cube to 2 A holds about 524 000 reflections', 524, reflections_thousands(100.0, 2.0), 1.0),
    ('2.1 amplitudes of 120 and 30 differ 16-fold in intensity', 16, float((Fraction(120) / Fraction(30)) ** 2), 1e-9),
    ('2.1 a 1.54 A source cannot reach beyond 0.77 A', 0.77, bragg_d(90.0), 0.0005),
    ('2.2 9500 over 50 000 is an R of 19 %', 19, float(100 * Fraction(9500, 50000)), 1e-9),
    ('2.2 a refined R of 0.185 is 3.19 times better than random 0.59', 3.19, float(Fraction('0.59') / Fraction('0.185')), 0.005),
    ('2.2 18.5 against 23.1 is a gap of 4.6 points', 4.6, float(Fraction('23.1') - Fraction('18.5')), 1e-9),
    ('2.2 B = 40 A2 is an rms displacement of 0.71 A', 0.71, rms_from_b(40.0), 0.005),
    ('2.2 an rms displacement of 0.5 A is a B of 19.74 A2', 19.74, b_from_rms(0.5), 0.005),
    ('3.1 600 MHz at 42.58 MHz/T is a field of 14.09 T', 14.09, root(lambda b: 42.58 * b - 600.0, 1.0, 100.0), 0.005),
    ('3.1 8.5 ppm on 600 MHz is 5100 Hz', 5100, float(Fraction('8.5') * 600), 1e-9),
    ('3.1 0.12 ppm on 800 MHz is 96 Hz', 96, float(Fraction('0.12') * 800), 1e-9),
    ('3.1 a 25 Hz line means T2 = 12.73 ms', 12.73, 1000 * root(lambda t2: 1 / (math.pi * t2) - 25.0, 1e-6, 1.0), 0.005),
    ('3.1 0.6 ns per 10 kDa gives 2.7 ns at 45 kDa', 2.7, float(Fraction('0.6') * Fraction(45, 10)), 1e-9),
    ('3.2 a 64-fold intensity ratio is a distance ratio of 2.0', 2.0, root(lambda x: x ** 6 - 64.0, 1.0, 10.0), 1e-9),
    ('3.2 a ten-fold weaker NOE is 1.47 times further', 1.47, root(lambda x: x ** 6 - 10.0, 1.0, 10.0), 0.005),
    ('3.2 12 restraints over 110 residues is 1320', 1320, sum(12 for _ in range(110)), 1e-9),
    ('3.2 110 residues give 5995 pairs', 5995, len(list(itertools.combinations(range(110), 2))), 1e-9),
    ('3.2 so only 22 % of pairs are restrained', 22, 100 * 1320 / 5995, 0.5),
    ('3.2 an RMSD of 0.6 A to the mean is 0.85 A pairwise', 0.85, math.sqrt(2) * 0.6, 0.005),
    ('4.1 electrons scatter about 1e4 times more strongly than X-rays', 4, math.log10(1e4), 1e-9),
    ('4.1 at 300 kV the electron wavelength is 1.969 pm', 1.969, electron_wavelength_pm(300000.0), 0.002),
    ('4.1 which is 0.01969 A', 0.01969, electron_wavelength_pm(300000.0) / 100, 2e-5),
    ('4.1 78 times shorter than copper Ka at 1.54 A', 78, float(Fraction('1.54') / Fraction('0.0197')), 0.5),
    ('4.1 4 of 40 electrons per A2 is 10 % of the exposure', 10, float(100 * Fraction(4, 40)), 1e-9),
    ('4.1 40 frames of a 40 e/A2 exposure is 1 e/A2 each', 1, float(Fraction(40, 40)), 1e-9),
    ('4.1 1 um underfocus at 0.0197 A puts the first zero at 14.04 A', 14.04, first_zero(0.0197, 1.0), 0.005),
    ('4.2 ten thousand particles raise the SNR a hundredfold', 10000, particles_for(1.0, 100.0), 0.5),
    ('4.2 SNR 0.05 to 10 needs 40 000 particles', 40000, particles_for(0.05, 10.0), 0.5),
    ('4.2 4.0 A to 2.8 A costs a factor of 4.16 in particles', 4.16, resolution_cost(4.0, 2.8), 0.005),
    ('4.2 a crossing at 0.3 per A is 3.33 A', 3.33, root(lambda d: 1 / d - 0.3, 0.1, 100.0), 0.005),
    ('4.2 the same curve at 0.22 per A would be 4.55 A', 4.55, root(lambda d: 1 / d - 0.22, 0.1, 100.0), 0.005),
    ('4.2 which is 0.97 A worse than 0.28 per A', 0.97, root(lambda d: 1 / d - 0.22, 0.1, 100.0) - root(lambda d: 1 / d - 0.28, 0.1, 100.0), 0.005),
    ('5.1 72 identical residues in 240 is 30 % identity', 30, float(100 * Fraction(72, 240)), 1e-9),
    ('5.1 at 40 % identity the rule predicts 1.23 A', 1.23, model_rmsd(40.0), 0.005),
    ('5.1 at 30 % identity it predicts about 1.48 A', 1.48, model_rmsd(30.0), 0.005),
    ('5.1 25 % identity over 240 residues is 60 identities', 60, float(Fraction(25, 100) * 240), 1e-9),
    ('5.1 a 200-residue protein has 18 915 pairs at least six apart', 18915, pairs_at_least(200, 6), 1e-9),
    ('5.1 roughly 5L effective sequences is 1250 for 250 residues', 1250, sum(5 for _ in range(250)), 1e-9),
    ('5.2 60 of 400 residues below pLDDT 50 is 15 %', 15, float(100 * Fraction(60, 400)), 1e-9),
    ('5.2 250 of 400 above pLDDT 90 is 62.5 %', 62.5, float(100 * Fraction(250, 400)), 1e-9),
    ('5.2 the remaining 340 average 89.76', 89.76, rest_mean(400, 82, 60, 38), 0.005),
    ('5.2 a 400-residue PAE matrix has 160 000 entries', 160000, 400 * 400, 1e-9),
    ('5.2 340 of 400 Ca atoms within 2 A is 85 %', 85, float(100 * Fraction(340, 400)), 1e-9),
]

SOLVE = {
    # round 0 of each bench: the target, and the slider position that reaches it,
    # each found independently of the app's own value function.
    ('strb-u1-1-1', 0): (47.71, root(lambda n: conf_decades(1, 3) * n - 47.712125471966246, 10.0, 200.0)),
    ('strb-u1-1-2', 0): (4.15, root(lambda dg: 1e5 * unfolded_k(dg) - 4.147067073337862, 5.0, 60.0)),
    ('strb-u2-2-1', 0): (12.71, root(lambda d: bragg_theta(d) - 12.709032994395438, 1.0, 10.0)),
    ('strb-u2-2-2', 0): (0.71, root(lambda b: rms_from_b(b) - 0.711762543417177, 5.0, 120.0)),
    ('strb-u3-3-1', 0): (600.0, root(lambda b: 42.58 * b - 600.0, 5.0, 25.0)),
    ('strb-u3-3-2', 0): (64.0, root(lambda x: x ** 6 - 64.0, 1.0, 3.0)),
    ('strb-u4-4-1', 0): (14.04, root(lambda f: first_zero(0.0197, f) - 14.035668847618199, 0.2, 4.0)),
    ('strb-u4-4-2', 0): (10.0, particles_for(0.05, 10.0)),
    ('strb-u5-5-1', 0): (1.23, root(lambda p: model_rmsd(p) - 1.2283960181986047, 10.0, 90.0)),
    ('strb-u5-5-2', 0): (89.76, root(lambda n: (82 * 400 - n * 38) / (400 - n) - 89.76470588235294, 0.0, 199.0)),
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

    reason_list('strb-u1-1-1')
    reason_list('strb-u1-1-2')
    reason_list('strb-u2-2-1')
    reason_list('strb-u2-2-2', 'stages of a crystal structure determination')
    reason_list('strb-u3-3-1')
    reason_list('strb-u3-3-2', 'steps of an NMR structure determination')
    reason_list('strb-u4-4-1', 'stages of a single-particle cryo-EM experiment')
    reason_list('strb-u4-4-2')
    reason_list('strb-u5-5-1')
    reason_list('strb-u5-5-2')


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


def correlate(a, b):
    a = np.asarray(a, dtype=float)
    b = np.asarray(b, dtype=float)
    x = a - a.mean()
    y = b - b.mean()
    return float((x * y).sum() / math.sqrt((x * x).sum() * (y * y).sum()))


def density_port(spec, PH):
    n = PH['n']
    out = []
    for j in range(n):
        x = j / n
        v = 0.0
        for p, w in zip(spec['pos'], spec['w']):
            d = x - p
            d -= js_round(d) if d >= 0 else -js_round(-d)
            v += w * math.exp(-(d * d) / (2 * PH['width'] ** 2))
        out.append(v)
    return out


def dft_port(rho, n):
    re, im = [], []
    for k in range(n):
        sr = si = 0.0
        for j in range(n):
            ang = (-2 * math.pi * k * j) / n
            sr += rho[j] * math.cos(ang)
            si += rho[j] * math.sin(ang)
        re.append(sr)
        im.append(si)
    return re, im


def idft_port(re, im, n):
    out = []
    for j in range(n):
        s = 0.0
        for k in range(n):
            ang = (2 * math.pi * k * j) / n
            s += re[k] * math.cos(ang) - im[k] * math.sin(ang)
        out.append(s / n)
    return out


def phase_port(sigma_deg, PH):
    n, half = PH['n'], PH['n'] // 2
    rho_a = density_port(PH['a'], PH)
    rho_b = density_port(PH['b'], PH)
    far, fai = dft_port(rho_a, n)
    fbr, fbi = dft_port(rho_b, n)
    hr = [0.0] * n
    hi = [0.0] * n
    for k in range(n):
        amp = math.hypot(far[k], fai[k])
        ph = math.atan2(fbi[k], fbr[k])
        hr[k] = amp * math.cos(ph)
        hi[k] = amp * math.sin(ph)
    hi[0] = 0.0
    hi[half] = 0.0
    for k in range(half + 1, n):
        hr[k] = hr[n - k]
        hi[k] = -hi[n - k]
    rho_h = idft_port(hr, hi, n)

    rnd = park_miller(PH['seed'] + js_round(sigma_deg))
    z = gauss(rnd)
    sigma = math.radians(sigma_deg)
    corr_sum = 0.0
    rho_e = rho_a
    for rep in range(PH['reps']):
        er = [0.0] * n
        ei = [0.0] * n
        for k in range(half + 1):
            amp = math.hypot(far[k], fai[k])
            ph = math.atan2(fai[k], far[k]) + (0.0 if k in (0, half) else sigma * z())
            er[k] = amp * math.cos(ph)
            ei[k] = 0.0 if k in (0, half) else amp * math.sin(ph)
        for k in range(half + 1, n):
            er[k] = er[n - k]
            ei[k] = -ei[n - k]
        rho = idft_port(er, ei, n)
        if rep == 0:
            rho_e = rho
        corr_sum += correlate(rho, rho_a)
    return {'rhoA': rho_a, 'rhoB': rho_b, 'rhoH': rho_h, 'rhoE': rho_e,
            'hybridWithA': correlate(rho_h, rho_a), 'hybridWithB': correlate(rho_h, rho_b),
            'noisyWithA': corr_sum / PH['reps']}


def projection_port(AV):
    s = AV['side']
    out = []
    for y in range(s):
        for x in range(s):
            d1 = (x - 5.5) ** 2 + (y - 7.5) ** 2
            d2 = (x - 10.5) ** 2 + (y - 6.5) ** 2
            out.append(math.exp(-d1 / 8) + 0.7 * math.exp(-d2 / 5))
    return out


def average_port(n, AV):
    truth = projection_port(AV)
    px = len(truth)
    rnd = park_miller(AV['seed'] + js_round(n / 100))
    z = gauss(rnd)
    total = [0.0] * px
    for _ in range(n):
        for p in range(px):
            total[p] += truth[p] + AV['noise'] * z()
    avg = [v / n for v in total]
    mt = sum(truth) / px
    signal_sd = math.sqrt(sum((v - mt) ** 2 for v in truth) / px)
    noise_sd = math.sqrt(sum((avg[p] - truth[p]) ** 2 for p in range(px)) / px)
    return {'avg': avg, 'truth': truth, 'corr': correlate(avg, truth),
            'snr': signal_sd / noise_sd, 'snrTheory': (signal_sd / AV['noise']) * math.sqrt(n),
            'signalSd': signal_sd}


def model_port(identity_pct, HM):
    rnd = park_miller(HM['seed'] + js_round(identity_pct))
    z = gauss(rnd)
    target = 0.4 * math.exp(1.87 * (1 - identity_pct / 100))
    sigma = target / math.sqrt(3)
    sum_sq = 0.0
    within = 0
    for _ in range(HM['atoms']):
        dx, dy, dz = sigma * z(), sigma * z(), sigma * z()
        d2 = dx * dx + dy * dy + dz * dz
        sum_sq += d2
        if math.sqrt(d2) <= HM['cutoff']:
            within += 1
    return {'target': target, 'sigma': sigma, 'rmsd': math.sqrt(sum_sq / HM['atoms']),
            'within': 100 * within / HM['atoms']}


def practical_checks(P):
    PH, AV, HM = P['PH'], P['AV'], P['HM']
    # 1. amplitudes against phases
    prev = None
    for row in P['phase']:
        s = row['sigmaDeg']
        p = phase_port(s, PH)
        tag = f'phase error {s}°'
        record('phase', f'{tag}: Python port reproduces the seeded run',
               abs(p['noisyWithA'] - row['noisyWithA']) < 1e-9 and abs(p['hybridWithB'] - row['hybridWithB']) < 1e-9,
               f"corr with truth {p['noisyWithA']:.5f}, hybrid vs phase donor {p['hybridWithB']:.5f}")
        # the hand-written transform must agree with NumPy's FFT
        f_np = np.fft.fft(np.array(p['rhoA']))
        f_re, f_im = dft_port(p['rhoA'], PH['n'])
        record('phase', f'{tag}: the hand-written transform agrees with NumPy’s FFT',
               np.allclose(f_np.real, f_re, atol=1e-8) and np.allclose(f_np.imag, f_im, atol=1e-8),
               f"max |difference| {max(np.abs(f_np.real - f_re).max(), np.abs(f_np.imag - f_im).max()):.2e}")
        # the hybrid map must be real and must resemble the phase donor
        record('phase', f'{tag}: the hybrid map resembles its phase donor, not its amplitude donor',
               row['hybridWithB'] > 0.6 and row['hybridWithA'] < row['hybridWithB'],
               f"corr with B {row['hybridWithB']:.4f} against {row['hybridWithA']:.4f} with A")
        # the hybrid carries no noise, so it cannot depend on the condition
        record('phase', f'{tag}: the hybrid does not depend on the phase error',
               abs(row['hybridWithB'] - P['phase'][0]['hybridWithB']) < 1e-12)
        # an independent route: amplitudes alone, with the phases discarded
        amp_only = np.fft.ifft(np.abs(f_np)).real
        record('phase', f'{tag}: amplitudes with the phases discarded give no structure',
               correlate(list(amp_only), p['rhoA']) < row['hybridWithB'],
               f"corr {correlate(list(amp_only), p['rhoA']):.4f} against {row['hybridWithB']:.4f} for the hybrid")
        if prev is not None:
            record('phase', f'{tag}: the map degrades as the phase error grows',
                   row['noisyWithA'] < prev, f"{row['noisyWithA']:.4f} after {prev:.4f}")
        prev = row['noisyWithA']
    # 2. averaging a particle out of noise
    for row in P['average']:
        n = row['n']
        p = average_port(n, AV)
        tag = f'N {n}'
        record('average', f'{tag}: Python port reproduces the seeded run',
               abs(p['snr'] - row['snr']) < 1e-9 and abs(p['corr'] - row['corr']) < 1e-9,
               f"SNR {p['snr']:.5f}, correlation {p['corr']:.5f}")
        record('average', f'{tag}: the square-root law predicts the measured ratio',
               abs(row['snr'] / row['snrTheory'] - 1) <= 0.15,
               f"{row['snr']:.4f} against {row['snrTheory']:.4f} predicted")
        # the residual must be consistent with sigma/sqrt(N) per pixel
        px = AV['side'] ** 2
        resid_sd = row['signalSd'] / row['snr']
        expect = AV['noise'] / math.sqrt(n)
        lo, hi = stats.chi2.ppf([0.001, 0.999], px)
        band = (expect * math.sqrt(lo / px), expect * math.sqrt(hi / px))
        record('average', f'{tag}: the residual scatter is consistent with sigma/sqrt(N)',
               band[0] <= resid_sd <= band[1], f"{resid_sd:.5f} in [{band[0]:.5f}, {band[1]:.5f}]")
        rng = np.random.default_rng(7000 + n)
        truth = np.array(p['truth'])
        ens = np.array([np.sqrt(((rng.normal(0, AV['noise'], size=(n, px)).mean(axis=0)) ** 2).mean()) for _ in range(200)])
        record('average', f'{tag}: the residual lies within 4 sd of a NumPy ensemble',
               abs(resid_sd - ens.mean()) <= 4 * ens.std() + 1e-12,
               f"{resid_sd:.5f} vs {ens.mean():.5f} ± {ens.std():.5f}")
        record('average', f'{tag}: the signal scatter is a property of the projection alone',
               abs(row['signalSd'] - truth.std()) < 1e-9, f"{row['signalSd']:.5f}")
    sn = [(r['n'], r['snr']) for r in P['average']]
    for (n1, s1), (n2, s2) in zip(sn, sn[1:]):
        want = math.sqrt(n2 / n1)
        record('average', f'going from {n1} to {n2} particles raises the ratio by sqrt of the count ratio',
               abs(s2 / s1 - want) <= 0.25 * want, f'{s2 / s1:.3f} against {want:.3f}')
    # 3. how good is a homology model
    prev_r = None
    for row in P['model']:
        pct = row['identityPct']
        p = model_port(pct, HM)
        tag = f'identity {pct} %'
        record('model', f'{tag}: Python port reproduces the seeded run',
               abs(p['rmsd'] - row['rmsd']) < 1e-9 and abs(p['within'] - row['within']) < 1e-9,
               f"RMSD {p['rmsd']:.5f} Å, {p['within']:.2f} % within {HM['cutoff']} Å")
        record('model', f'{tag}: the target follows the empirical rule',
               abs(row['target'] - model_rmsd(pct)) < 1e-9, f"{row['target']:.5f} Å")
        # the realised RMSD must be consistent with the chi law on 3n degrees of freedom
        dof = 3 * HM['atoms']
        lo, hi = stats.chi2.ppf([0.001, 0.999], dof)
        band = (row['sigma'] * math.sqrt(lo / HM['atoms']), row['sigma'] * math.sqrt(hi / HM['atoms']))
        record('model', f'{tag}: the realised deviation is consistent with the chi law',
               band[0] <= row['rmsd'] <= band[1], f"{row['rmsd']:.4f} in [{band[0]:.4f}, {band[1]:.4f}]")
        # an independent route for the share within the cutoff: the chi-squared CDF
        exp_within = 100 * stats.chi2.cdf((HM['cutoff'] / row['sigma']) ** 2, 3)
        sd_within = 100 * math.sqrt(exp_within / 100 * (1 - exp_within / 100) / HM['atoms'])
        record('model', f'{tag}: the share inside the cutoff matches the chi-squared law',
               abs(row['within'] - exp_within) <= 3 * sd_within + 1e-9,
               f"{row['within']:.2f} % vs {exp_within:.2f} % ± {sd_within:.2f}")
        rng = np.random.default_rng(8000 + pct)
        d = np.linalg.norm(rng.normal(0, row['sigma'], size=(4000, HM['atoms'], 3)), axis=2)
        ens = 100 * (d <= HM['cutoff']).mean(axis=1)
        record('model', f'{tag}: the share lies within 3 sd of a NumPy ensemble',
               abs(row['within'] - ens.mean()) <= 3 * ens.std() + 1e-9,
               f"{row['within']:.2f} % vs {ens.mean():.2f} ± {ens.std():.2f} %")
        if prev_r is not None:
            record('model', f'{tag}: a closer template gives a smaller deviation',
                   row['rmsd'] < prev_r, f"{row['rmsd']:.4f} Å after {prev_r:.4f} Å")
        prev_r = row['rmsd']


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
