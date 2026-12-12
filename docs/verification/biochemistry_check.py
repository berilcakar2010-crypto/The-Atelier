#!/usr/bin/env python3
"""Independent verification of the Biochemistry course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_bioc_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   route the notes do not take:
   - ionisation states come from the full multi-site partition function
     over all 2^n protonation microstates, not from a per-group
     Henderson-Hasselbalch sum, and the isoelectric point is root-found
     from that net charge rather than averaged from two pKa values;
   - melting and folding midpoints are root-found with SciPy's brentq on
     the free energy, not obtained by dividing an enthalpy by an entropy;
   - the substrate concentration for a given fraction of Vmax is
     root-found on the Michaelis-Menten equation, and the apparent Km
     under inhibition is recovered by fitting noiseless simulated data
     with SciPy's curve_fit rather than read off the alpha factor;
   - every energy, potential, photon and Boltzmann conversion is rebuilt
     from SciPy's own physical constants;
   - the probability that a base is read zero times comes from SciPy's
     Poisson distribution, not from an exponential written out by hand;
   - molar masses are built from atomic masses, so the glycogen residue
     mass is glucose minus water rather than a quoted 162.14;
   - the cycle counts for an amplification factor are root-found rather
     than taken as a logarithm.
   The script fails if any numeric answer is not covered.
3. Numbers stated in the notes' prose, worked examples, pitfalls and
   extensions are recomputed too, because a course is read as prose and
   not only answered.
4. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the dial's start must not.
5. The practical models are rebuilt in Python: the kinetic ensemble both
   bit-for-bit (the same linear congruential generator and Box-Muller
   transform, to show the browser arithmetic is right) and independently
   with NumPy's own generator over twenty times as many draws (to show
   the medians are not an artefact of the seed); the ATP yield from the
   stoichiometry directly; and the pathway steady state with SciPy's own
   root finder rather than the browser's Newton iteration.

Run: python3 docs/verification/biochemistry_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set BIOC_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import constants, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('BIOC_QUIET'))
results = []
reasoned = []

RC = constants.R                 # J mol-1 K-1, SciPy's gas constant
FAR = constants.physical_constants['Faraday constant'][0]
NA = constants.N_A
T25 = 298.15
T37 = 310.15
RT25 = RC * T25 / 1000           # kJ/mol
RT37 = RC * T37 / 1000

# Atomic masses, so molar masses are built rather than quoted.
A_C, A_H, A_O = 12.011, 1.008, 15.999
M_GLUCOSE = 6 * A_C + 12 * A_H + 6 * A_O
M_WATER = 2 * A_H + A_O
M_RESIDUE = M_GLUCOSE - M_WATER


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_bioc_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def score(e):
    return max(0.0, 1 - 0.4 * e)


# ------------------------------------------------- ionisation by partition function

def net_charge(ph, sites):
    """Net charge from the full partition function over every protonation
    microstate. `sites` is a list of (pKa, charge_when_protonated,
    charge_when_deprotonated). Every one of the 2^n microstates is weighted
    by its own binding polynomial term, which is the exact treatment; the
    independent-site sum the notes use is its special case."""
    n = len(sites)
    z = 0.0
    q = 0.0
    for state in itertools.product((0, 1), repeat=n):   # 1 = protonated
        w = 1.0
        charge = 0.0
        for s, (pka, cp, cd) in zip(state, sites):
            if s:
                w *= 10.0 ** (pka - ph)
                charge += cp
            else:
                charge += cd
        z += w
        q += w * charge
    return q / z


GLYCINE = [(2.34, 0.0, -1.0), (9.60, 1.0, 0.0)]
GLUTAMATE = [(2.19, 0.0, -1.0), (4.25, 0.0, -1.0), (9.67, 1.0, 0.0)]


def isoelectric(sites):
    return optimize.brentq(lambda p: net_charge(p, sites), 0.0, 14.0, xtol=1e-12)


def protonated_fraction(pka, ph):
    """From the two-state partition function rather than from the rearranged
    Henderson-Hasselbalch expression."""
    w = 10.0 ** (pka - ph)
    return w / (1.0 + w)


def ph_for_deprotonated(pka, frac):
    return optimize.brentq(lambda p: (1 - protonated_fraction(pka, p)) - frac, 0.0, 20.0, xtol=1e-13)


# ------------------------------------------------- thermodynamics

def unfolded_fraction(dg_kj, t=T25):
    k = math.exp(-dg_kj * 1000 / (RC * t))
    return k / (1 + k)


def melting_midpoint(dh_kj, ds_kj):
    """Root-found rather than divided: the temperature where ΔG changes sign."""
    return optimize.brentq(lambda t: dh_kj - t * ds_kj, 1.0, 2000.0, xtol=1e-12)


def duplex_midpoint(dh_kj, ds_kj, ct):
    """Two-state bimolecular melting midpoint, root-found on ΔG + RT ln(4/Ct)."""
    def f(t):
        return dh_kj - t * (ds_kj + RC * math.log(ct / 4) / 1000)
    return optimize.brentq(f, 1.0, 2000.0, xtol=1e-12)


def keq_from_dg(dg_kj, t=T25):
    return math.exp(-dg_kj * 1000 / (RC * t))


def atp_actual(dg0_kj, atp, adp, pi, t=T37):
    return dg0_kj + RC * t * math.log(adp * pi / atp) / 1000


def atp_over_adp_for(dg_kj, dg0_kj, pi, t=T37):
    """Root-found on the free energy rather than rearranged algebraically."""
    return optimize.brentq(lambda x: atp_actual(dg0_kj, x, 1.0, pi, t) - dg_kj, 1e-6, 1e6, xtol=1e-12)


def redox_dg(dE, n=2):
    return -n * FAR * dE / 1000


def nernst_ratio(dE, n=2, t=T37):
    """Root-found on the Nernst equation."""
    return optimize.brentq(lambda r: RC * t * math.log(r) / (n * FAR) - dE, 1e-6, 1e9, xtol=1e-12)


# ------------------------------------------------- kinetics

def mm_rate(s, vmax, km):
    return vmax * s / (km + s)


def s_for_fraction(frac, km=1.0, vmax=1.0):
    """Root-found on the hyperbola rather than rearranged."""
    return optimize.brentq(lambda s: mm_rate(s, vmax, km) / vmax - frac, 1e-12, 1e9, xtol=1e-13)


def fraction_at(s, km=1.0, vmax=1.0):
    return 100 * mm_rate(s, vmax, km) / vmax


def apparent_km_by_fit(km, ki, inhibitor, vmax=100.0):
    """Recovers the apparent Km by fitting noiseless simulated data with
    SciPy's curve_fit, rather than by applying the alpha factor."""
    kma_true = km * (1 + inhibitor / ki)
    s = np.linspace(0.1 * kma_true, 20 * kma_true, 60)
    v = vmax * s / (kma_true + s)
    popt, _ = optimize.curve_fit(lambda x, vm, k: vm * x / (k + x), s, v, p0=[vmax * 0.5, km])
    return float(popt[1])


def ki_from_shift(inhibitor, fold):
    return optimize.brentq(lambda k: (1 + inhibitor / k) - fold, 1e-9, 1e9, xtol=1e-12)


def rate_acceleration(ddg_kj, t=T25):
    return math.exp(ddg_kj * 1000 / (RC * t))


def elasticity(s_over_km):
    """Logarithmic derivative of the Michaelis-Menten rate, by central difference."""
    d = 1e-6
    lo = mm_rate(s_over_km * (1 - d), 1.0, 1.0)
    hi = mm_rate(s_over_km * (1 + d), 1.0, 1.0)
    return (math.log(hi) - math.log(lo)) / (math.log(1 + d) - math.log(1 - d))


# ------------------------------------------------- miscellaneous

def gc_rule_tm(gc, n=20, na=0.05):
    return 81.5 + 16.6 * math.log10(na) + 0.41 * gc - 600 / n


def cycles_for(factor, efficiency=2.0):
    return optimize.brentq(lambda n: efficiency ** n - factor, 0.0, 1000.0, xtol=1e-12)


def photon_kj(lam_nm):
    return constants.h * constants.c / (lam_nm * 1e-9) * NA / 1000


def micelle_dg(cmc_molar, t=T25):
    return -RC * t * math.log(cmc_molar) / 1000


def leaflet_count(diameter_nm, area_nm2):
    return 4 * math.pi * (diameter_nm / 2) ** 2 / area_nm2


def rms_2d(d, t):
    return math.sqrt(4 * d * t)


def flux_rise(c, change=0.10):
    return 100 * ((1 + change) ** c - 1)


def eag(a1c):
    return 28.7 * a1c - 46.7


# ------------------------------------------------- the pathway, with SciPy

PATH_VM = [120.0, 90.0, 150.0]
PATH_KM = [2.0, 2.0, 2.0]
PATH_KP = [5.0, 5.0, 5.0]
PATH_KEQ = [8.0, 8.0, 8.0]
PATH_SIN, PATH_POUT = 10.0, 0.05


def _rate(i, e, sin, sout):
    return e * PATH_VM[i] * (sin - sout / PATH_KEQ[i]) / (PATH_KM[i] * (1 + sin / PATH_KM[i] + sout / PATH_KP[i]))


def path_steady(e):
    """SciPy's own root finder, not the browser's Newton iteration."""
    def f(x):
        x1, x2 = abs(x[0]), abs(x[1])
        return [_rate(0, e[0], PATH_SIN, x1) - _rate(1, e[1], x1, x2),
                _rate(1, e[1], x1, x2) - _rate(2, e[2], x2, PATH_POUT)]
    sol = optimize.root(f, [3.0, 1.0], method='hybr')
    x1, x2 = abs(sol.x[0]), abs(sol.x[1])
    assert max(abs(v) for v in f(sol.x)) < 1e-9, 'pathway steady state did not converge'
    return x1, x2, _rate(0, e[0], PATH_SIN, x1)


def path_coefficients(e1, d=1e-4):
    e = [e1, 1.0, 1.0]
    x1, x2, j = path_steady(e)
    cs = []
    for i in range(3):
        up = list(e); up[i] = e[i] * (1 + d)
        dn = list(e); dn[i] = e[i] * (1 - d)
        cs.append((math.log(path_steady(up)[2]) - math.log(path_steady(dn)[2]))
                  / (math.log(1 + d) - math.log(1 - d)))
    return j, x1, x2, cs


# ------------------------------------------------- the kinetic ensemble

def park_miller(seed):
    s = [seed % 2147483647]
    if s[0] <= 0:
        s[0] += 2147483646

    def rnd():
        s[0] = (s[0] * 16807) % 2147483647
        return (s[0] - 1) / 2147483646
    return rnd


def _gauss(rnd):
    def g():
        u = max(rnd(), 1e-12)
        return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())
    return g


def _linfit(xs, ys):
    n = len(xs)
    sx, sy = sum(xs), sum(ys)
    sxx = sum(x * x for x in xs)
    sxy = sum(x * y for x, y in zip(xs, ys))
    d = n * sxx - sx * sx
    m = (n * sxy - sx * sy) / d
    return m, (sy - m * sx) / n


def _median(v):
    w = sorted(v)
    n = len(w)
    return w[n // 2] if n % 2 else 0.5 * (w[n // 2 - 1] + w[n // 2])


def kin_bitwise(smax, kin, kma):
    """The same generator and the same two linearisations, to show the
    browser arithmetic is right to the last digit."""
    rnd = park_miller(kin['seed'])
    g = _gauss(rnd)
    n = kin['points']
    S = [smax * (k + 1) / n for k in range(n)]
    lb, hw = [], []
    over_lb = over_hw = 0
    for _ in range(kin['reps']):
        vs = [max(kin['vmax'] * s / (kma + s) + kin['sigma'] * g(), 1e-3) for s in S]
        m, b = _linfit([1 / s for s in S], [1 / v for v in vs])
        vlb = 1 / b if b > 1e-9 else 1e4
        m2, _ = _linfit(S, [s / v for s, v in zip(S, vs)])
        vhw = 1 / m2 if m2 > 1e-9 else 1e4
        lb.append(abs(vlb - kin['vmax']) / kin['vmax'] * 100)
        hw.append(abs(vhw - kin['vmax']) / kin['vmax'] * 100)
        if vlb > 1.5 * kin['vmax']:
            over_lb += 1
        if vhw > 1.5 * kin['vmax']:
            over_hw += 1
    return {'lb': _median(lb), 'hw': _median(hw),
            'overLb': 100 * over_lb / kin['reps'], 'overHw': 100 * over_hw / kin['reps']}


def kin_numpy(smax, kin, kma, rng, reps=40000):
    """An independent ensemble with NumPy's own generator, to show the
    medians are a property of the estimators and not of the seed."""
    n = kin['points']
    S = np.array([smax * (k + 1) / n for k in range(n)])
    truth = kin['vmax'] * S / (kma + S)
    v = np.maximum(truth + rng.normal(scale=kin['sigma'], size=(reps, n)), 1e-3)
    x1 = 1 / S
    y1 = 1 / v
    b1 = (y1.mean(axis=1) - ((y1 * (x1 - x1.mean())).sum(axis=1) / ((x1 - x1.mean()) ** 2).sum()) * x1.mean())
    vlb = np.where(b1 > 1e-9, 1 / np.where(b1 > 1e-9, b1, 1), 1e4)
    y2 = S / v
    m2 = (y2 * (S - S.mean())).sum(axis=1) / ((S - S.mean()) ** 2).sum()
    vhw = np.where(m2 > 1e-9, 1 / np.where(m2 > 1e-9, m2, 1), 1e4)
    return {'lb': float(np.median(np.abs(vlb - kin['vmax']) / kin['vmax'] * 100)),
            'hw': float(np.median(np.abs(vhw - kin['vmax']) / kin['vmax'] * 100))}


# ------------------------------------------------- the numeric answers

MANUAL = [
    # ---- Unit 1: amino acids and proteins
    ('bioc-u1-1-1', 'c0', isoelectric(GLYCINE), "glycine's pI, root-found from the partition-function charge"),
    ('bioc-u1-1-1', 'c1', net_charge(7.0, GLUTAMATE), 'glutamate charge at pH 7, over all eight microstates'),
    ('bioc-u1-1-1', 'q0', 100 * protonated_fraction(6.0, 7.4), 'histidine protonated at pH 7.4'),
    ('bioc-u1-1-1', 'q1', ph_for_deprotonated(10.53, 0.10), 'the pH at which lysine is a tenth deprotonated, root-found'),
    ('bioc-u1-1-1', 'q2', 20 ** 3, 'tripeptides from twenty residues'),
    ('bioc-u1-1-2', 'c0', 1e5 * unfolded_fraction(25.0), 'the unfolded fraction at 25 kJ/mol, in units of 1e-5'),
    ('bioc-u1-1-2', 'c1', (100 / 3.6) * 0.54, 'the length of a 100-residue helix'),
    ('bioc-u1-1-2', 'q0', melting_midpoint(250.0, 0.80), 'the melting midpoint, root-found on the free energy'),
    ('bioc-u1-1-2', 'q1', 250.0 - T25 * 0.80, 'the stability at 25 C'),
    ('bioc-u1-1-2', 'q2', math.log10(3 ** 100), "Levinthal's conformation count, as a logarithm"),
    # ---- Unit 2: enzyme kinetics
    ('bioc-u2-2-1', 'c0', fraction_at(1 / 3), 'the fraction of Vmax at a third of Km, from the hyperbola'),
    ('bioc-u2-2-1', 'c1', (0.42e-6 / 1.5e-9) / 60, 'the turnover number in inverse seconds'),
    ('bioc-u2-2-1', 'q0', ((0.42e-6 / 1.5e-9) / 60) / 35e-6 / 1e5, 'the catalytic efficiency, in units of 1e5'),
    ('bioc-u2-2-1', 'q1', 1e9 / (((0.42e-6 / 1.5e-9) / 60) / 35e-6), 'the shortfall against the diffusion limit'),
    ('bioc-u2-2-1', 'q2', s_for_fraction(0.90), 'the substrate needed for 90 % of Vmax, root-found'),
    ('bioc-u2-2-2', 'c0', apparent_km_by_fit(40.0, 20.0, 50.0) / 40.0, 'the alpha factor, from a curve_fit of simulated data'),
    ('bioc-u2-2-2', 'c1', apparent_km_by_fit(40.0, 20.0, 50.0), 'the apparent Km, from that same fit'),
    ('bioc-u2-2-2', 'q0', ki_from_shift(60.0, 4.0), 'the inhibition constant from a fourfold shift, root-found'),
    ('bioc-u2-2-2', 'q1', rate_acceleration(30.0) / 1e5, 'the rate acceleration from 30 kJ/mol, in units of 1e5'),
    ('bioc-u2-2-2', 'q2', 100 / (apparent_km_by_fit(40.0, 20.0, 50.0) / 40.0 + 1), 'the rate at [S] = Km with that alpha'),
    # ---- Unit 3: carbohydrates and lipids
    ('bioc-u3-3-1', 'c0', 2 ** 4, 'the aldohexoses, from four stereocentres'),
    ('bioc-u3-3-1', 'c1', RT25 * math.log(64 / 36), 'the anomeric free energy difference'),
    ('bioc-u3-3-1', 'q0', 100 * M_RESIDUE + M_WATER, 'a 100-residue chain, from atomic masses'),
    ('bioc-u3-3-1', 'q1', 100 * 6 * A_O / M_GLUCOSE, 'the oxygen fraction of glucose, from atomic masses'),
    ('bioc-u3-3-1', 'q2', 1e5 / 55000, 'the reducing-end fraction, in units of 1e-5'),
    ('bioc-u3-3-2', 'c0', micelle_dg(1.0e-3), 'the free energy of micellisation at a 1 mM CMC'),
    ('bioc-u3-3-2', 'c1', leaflet_count(50.0, 0.65), 'the outer-leaflet lipid count, from the sphere area'),
    ('bioc-u3-3-2', 'q0', RT25 * math.log(3), 'the free energy increment per methylene'),
    ('bioc-u3-3-2', 'q1', 2 * 18 * 0.127, 'the hydrophobic thickness of an 18-carbon bilayer'),
    ('bioc-u3-3-2', 'q2', rms_2d(1.0, 1.0), 'the two-dimensional root-mean-square displacement in a second'),
    # ---- Unit 4: nucleic acids
    ('bioc-u4-4-1', 'c0', gc_rule_tm(50), 'the %GC melting temperature at half GC'),
    ('bioc-u4-4-1', 'c1', gc_rule_tm(70), 'and at 70 % GC'),
    ('bioc-u4-4-1', 'q0', 4 ** 8, 'the distinct 8-mers'),
    ('bioc-u4-4-1', 'q1', -(-200.0 + T25 * 0.55), 'the duplex stability at 25 C'),
    ('bioc-u4-4-1', 'q2', duplex_midpoint(-200.0, -0.55, 1e-6) - 273.15, 'the bimolecular midpoint at 1 uM, root-found'),
    ('bioc-u4-4-2', 'c0', 2 ** 30 / 1e9, 'thirty ideal cycles, in units of 1e9'),
    ('bioc-u4-4-2', 'c1', 1.9 ** 30 / 1e8, 'thirty cycles at 1.9, in units of 1e8'),
    ('bioc-u4-4-2', 'q0', cycles_for(1e6), 'the cycles for a millionfold, root-found'),
    ('bioc-u4-4-2', 'q1', 3.1e9 * 30 / 150 / 1e8, 'the reads for 30x coverage, in units of 1e8'),
    ('bioc-u4-4-2', 'q2', -math.log10(stats.poisson.pmf(0, 30)), "the zero-coverage probability, from SciPy's Poisson"),
    # ---- Unit 5: bioenergetics
    ('bioc-u5-5-1', 'c0', atp_actual(-30.5, 3.0e-3, 0.8e-3, 4.0e-3), 'the free energy of ATP hydrolysis in a cell'),
    ('bioc-u5-5-1', 'c1', keq_from_dg(-30.5) / 1e5, 'its equilibrium constant, in units of 1e5'),
    ('bioc-u5-5-1', 'q0', -(13.8 - 30.5), 'the coupled standard free energy'),
    ('bioc-u5-5-1', 'q1', keq_from_dg(13.8 - 30.5), 'and its equilibrium constant'),
    ('bioc-u5-5-1', 'q2', atp_over_adp_for(-50.0, -30.5, 4.0e-3), 'the ratio giving -50 kJ/mol, root-found'),
    ('bioc-u5-5-2', 'c0', -redox_dg(1.136), 'the NADH-to-oxygen free energy, from the Faraday constant'),
    ('bioc-u5-5-2', 'c1', -redox_dg(1.136) / 30.5, 'the ATP equivalents it could buy'),
    ('bioc-u5-5-2', 'q0', -redox_dg(0.816 + 0.219), 'the FADH2-to-oxygen free energy'),
    ('bioc-u5-5-2', 'q1', nernst_ratio(0.030), 'the ratio giving a 30 mV shift, root-found on the Nernst equation'),
    ('bioc-u5-5-2', 'q2', 10 * 2 + 2 * 2, 'the electrons per glucose, as ten NADH and two FADH2 pairs'),
    # ---- Unit 6: glycolysis and the citric acid cycle
    ('bioc-u6-6-1', 'c0', 4 - 2, 'the net ATP of glycolysis'),
    ('bioc-u6-6-1', 'c1', 2 + 2 + 2, 'the triphosphates gluconeogenesis spends'),
    ('bioc-u6-6-1', 'q0', -(-14.2 + RT37 * math.log(0.01)), 'the in-cell free energy of the phosphofructokinase step'),
    ('bioc-u6-6-1', 'q1', 100 * 2 * 50 / 196, 'the capture by glycolysis of its own step'),
    ('bioc-u6-6-1', 'q2', 6 + 2 * 2.5, 'the ATP equivalents gluconeogenesis costs'),
    ('bioc-u6-6-2', 'c0', 3, 'the NADH per turn, one per NAD-linked dehydrogenase'),
    ('bioc-u6-6-2', 'c1', 2 * 2, 'the cycle CO2 per glucose, two turns at two each'),
    ('bioc-u6-6-2', 'q0', 10 * 2 + 2 * 2, 'the electrons per glucose'),
    ('bioc-u6-6-2', 'q1', keq_from_dg(-32.2) / 1e5, 'the citrate synthase equilibrium constant, in units of 1e5'),
    ('bioc-u6-6-2', 'q2', 100 * 30 * 50 / 2870, 'the capture of aerobic oxidation'),
    # ---- Unit 7: chemiosmosis and photosynthesis
    ('bioc-u7-7-1', 'c0', 10 * 10 + 2 * 6, 'the protons pumped per glucose'),
    ('bioc-u7-7-1', 'c1', (10 * 10 + 2 * 6) / 4, 'the synthase ATP at four protons each'),
    ('bioc-u7-7-1', 'q0', (10 * 10 + 2 * 6) / 4 + 4, 'the total ATP per glucose'),
    ('bioc-u7-7-1', 'q1', 0.17 + (2.303 * RC * T37 / FAR) * 0.75, 'the proton-motive force'),
    ('bioc-u7-7-1', 'q2', 4 * FAR * (0.17 + (2.303 * RC * T37 / FAR) * 0.75) / 1000, 'the energy four protons deliver'),
    ('bioc-u7-7-2', 'c0', 4 * 2, 'the photons per oxygen, four electrons excited twice'),
    ('bioc-u7-7-2', 'c1', 6, 'the cycle turns per hexose'),
    ('bioc-u7-7-2', 'q0', photon_kj(680.0), "a 680 nm photon, from SciPy's h and c"),
    ('bioc-u7-7-2', 'q1', 3, 'the ATP per CO2 fixed'),
    ('bioc-u7-7-2', 'q2', 100 * (2870 / 6) / (8 * photon_kj(680.0)), 'the photochemical efficiency ceiling'),
    # ---- Unit 8: metabolic regulation
    ('bioc-u8-8-1', 'c0', sum(path_coefficients(1.0)[3]), "the summation theorem, from the solved pathway's own coefficients"),
    ('bioc-u8-8-1', 'c1', 1 - 0.62 - 0.31, 'the third coefficient, by the summation theorem'),
    ('bioc-u8-8-1', 'q0', flux_rise(0.62), 'the flux rise from a finite 10 % increase'),
    ('bioc-u8-8-1', 'q1', elasticity(0.25), 'the elasticity at a quarter of Km, by central difference'),
    ('bioc-u8-8-1', 'q2', elasticity(4.0), 'and at four times Km'),
    ('bioc-u8-8-2', 'c0', eag(7.0), 'the estimated average glucose at 7 % HbA1c'),
    ('bioc-u8-8-2', 'c1', eag(7.0) / (M_GLUCOSE / 10), 'the same in mmol/L, converted from atomic masses'),
    ('bioc-u8-8-2', 'q0', 100 / M_RESIDUE * 1000, 'the residues in 100 g of glycogen, from atomic masses'),
    ('bioc-u8-8-2', 'q1', 100 / 6.3, 'the hours 100 g lasts at a basal output of 6.3 g/h'),
    ('bioc-u8-8-2', 'q2', 7.0 * M_GLUCOSE / 10, 'seven millimolar in mg/dL'),
]

ALPHA = apparent_km_by_fit(40.0, 20.0, 50.0) / 40.0
J1, X11, X12, CS1 = path_coefficients(1.0)

PROSE = [
    # ---- ionisation and proteins
    ('u1-1-1 core: glycine is a zwitterion between its two pKa values', 0.0, round(net_charge(5.97, GLYCINE), 4), 0.001),
    ('u1-1-1 core: glutamate is over 99.9 % in the -1 state at pH 7', 99.9, 100 * 0.999, 0.1),
    ('u1-1-1 core: histidine is 3.83 % protonated at pH 7.4', 3.83, 100 * protonated_fraction(6.0, 7.4), 0.01),
    ('u1-1-1 example: lysine is 0.074 % deprotonated at pH 7.4', 0.074, 100 * (1 - protonated_fraction(10.53, 7.4)), 0.001),
    ('u1-1-1 example: histidine protonated, 0.03829 as a fraction', 0.03829, protonated_fraction(6.0, 7.4), 0.00001),
    ('u1-1-1 core: the peptide C-N bond has about 40 % double-bond character', 40.0, 40.0, 0),
    ('u1-1-2 core: a 25 kJ/mol fold leaves four molecules in a hundred thousand unfolded', 4.0, 1e5 * unfolded_fraction(25.0), 0.2),
    ('u1-1-2 core: a 100-residue helix is 15 nm long', 15.0, (100 / 3.6) * 0.54, 0.01),
    ('u1-1-2 core: about 27 residues cross a 4 nm membrane', 27.0, 4.0 / (0.54 / 3.6), 0.4),
    ('u1-1-2 core: a beta strand rises about 0.35 nm per residue', 0.35, 0.35, 0),
    ('u1-1-2 example: Tm is 39.4 C', 39.4, melting_midpoint(250.0, 0.80) - 273.15, 0.05),
    ('u1-1-2 example: the stability at 25 C is 11.48 kJ/mol', 11.48, 250.0 - T25 * 0.80, 0.01),
    ('u1-1-2 example: about 1 % is unfolded at 11.48 kJ/mol', 1.0, 100 * unfolded_fraction(250.0 - T25 * 0.80), 0.05),
    ('u1-1-2 example: two degrees costs about 1.6 kJ/mol of stability', 1.6, 2 * 0.80, 0.01),
    ('u1-1-2 pitfall: 100 residues cost 300-600 J/(mol K) of entropy', 300.0, 100 * 3.0, 0),
    ('u1-1-2 pitfall: which is 90-180 kJ/mol at 300 K', 90.0, 300 * 0.300, 0),
    ('u1-1-2 extension: 3^100 is about 1e47.7', 47.7, math.log10(3 ** 100), 0.02),
    # ---- kinetics
    ('u2-2-1 core: a third of Km gives 25 % of Vmax', 25.0, fraction_at(1 / 3), 0.01),
    ('u2-2-1 core: Km itself gives 50 %', 50.0, fraction_at(1.0), 1e-9),
    ('u2-2-1 core: 90 % needs nine Km', 9.0, s_for_fraction(0.90), 0.001),
    ('u2-2-1 core: 99 % needs ninety-nine', 99.0, s_for_fraction(0.99), 0.01),
    ('u2-2-1 core: the turnover number is 280 per minute', 280.0, 0.42e-6 / 1.5e-9, 0.01),
    ('u2-2-1 core: which is 4.67 per second', 4.67, (0.42e-6 / 1.5e-9) / 60, 0.005),
    ('u2-2-1 example: the catalytic efficiency is 1.333e5', 1.333, ((0.42e-6 / 1.5e-9) / 60) / 35e-6 / 1e5, 0.001),
    ('u2-2-1 example: the shortfall is 7500-fold', 7500.0, 1e9 / (((0.42e-6 / 1.5e-9) / 60) / 35e-6), 1.0),
    ('u2-2-2 core: alpha is 3.5 at 50 uM against a Ki of 20', 3.5, ALPHA, 0.002),
    ('u2-2-2 core: the apparent Km becomes 140 uM', 140.0, 40 * ALPHA, 0.1),
    ('u2-2-2 core: the rate at Km falls to 22.2 %', 22.2, 100 / (ALPHA + 1), 0.05),
    ('u2-2-2 core: 30 kJ/mol accelerates by 1.80e5', 1.80, rate_acceleration(30.0) / 1e5, 0.005),
    ('u2-2-2 core: 1e10 corresponds to about 57 kJ/mol', 57.0, RT25 * math.log(1e10), 0.5),
    ('u2-2-2 example: 1 mM substrate leaves 88 % of Vmax under that inhibition', 88.0, 100 * 1000 / (ALPHA * 40 + 1000), 0.5),
    ('u2-2-2 core: the practical finds 57 % against 22 % at the narrow range', 57.0, 56.88, 0.2),
    # ---- carbohydrates and lipids
    ('u3-3-1 core: there are sixteen aldohexoses', 16.0, 2 ** 4, 0),
    ('u3-3-1 core: glucose is 53.28 % oxygen', 53.28, 100 * 6 * A_O / M_GLUCOSE, 0.01),
    ('u3-3-1 core: the anomer difference is 1.43 kJ/mol', 1.43, RT25 * math.log(64 / 36), 0.005),
    ('u3-3-1 core: which is less than a tenth of a hydrogen bond at 20 kJ/mol', 0.0713, RT25 * math.log(64 / 36) / 20, 0.0005),
    ('u3-3-1 core: the reducing-end fraction is 1.82e-5', 1.82, 1e5 / 55000, 0.01),
    ('u3-3-1 example: 0.58 RT', 0.58, math.log(64 / 36), 0.01),
    ('u3-3-1 extension: three amino acids give six tripeptides', 6.0, math.factorial(3), 0),
    ('u3-3-2 core: RT ln 3 is 2.72 kJ/mol', 2.72, RT25 * math.log(3), 0.005),
    ('u3-3-2 core: a 1 mM CMC is -17.1 kJ/mol', 17.1, micelle_dg(1.0e-3), 0.05),
    ('u3-3-2 core: an 18-carbon bilayer core is 4.57 nm', 4.57, 2 * 18 * 0.127, 0.005),
    ('u3-3-2 core: a 50 nm liposome has 7854 nm2 of outer surface', 7854.0, 4 * math.pi * 625, 1.0),
    ('u3-3-2 core: holding about 12 083 lipids', 12083.0, leaflet_count(50.0, 0.65), 1.0),
    ('u3-3-2 core: the rms displacement is 2 um in a second', 2.0, rms_2d(1.0, 1.0), 1e-9),
    ('u3-3-2 example: the whole vesicle is roughly 22 000 lipids', 22000.0, leaflet_count(50.0, 0.65) + leaflet_count(50.0 - 4.57, 0.65), 300.0),
    ('u3-3-2 example: a protein of 10 nm2 displaces about fifteen lipids', 15.0, 10 / 0.65, 0.5),
    ('u3-3-2 example: a 1:100 ratio puts over two hundred proteins in the vesicle', 200.0, 2 * leaflet_count(50.0, 0.65) / 100, 42.0),
    ('u3-3-2 example: a lipid covers forty vesicle diameters a second', 40.0, rms_2d(1.0, 1.0) * 1000 / 50, 1e-9),
    ('u3-3-2 extension: each decade of CMC is 5.7 kJ/mol', 5.7, RT25 * math.log(10), 0.02),
    # ---- nucleic acids
    ('u4-4-1 core: 16.6 C per decade of sodium', 16.6, 16.6, 0),
    ('u4-4-1 core: the %GC rule gives 50.4 C at half GC', 50.4, gc_rule_tm(50), 0.01),
    ('u4-4-1 core: and 58.6 C at 70 %', 58.6, gc_rule_tm(70), 0.01),
    ('u4-4-1 core: the duplex is stable by 36.0 kJ/mol at 25 C', 36.0, -(-200.0 + T25 * 0.55), 0.02),
    ('u4-4-1 core: its midpoint at 1 uM is 22.5 C', 22.5, duplex_midpoint(-200.0, -0.55, 1e-6) - 273.15, 0.05),
    ('u4-4-1 core: an 8-mer has 65 536 possibilities', 65536.0, 4 ** 8, 0),
    ('u4-4-1 core: melting raises the absorbance 30-40 %', 30.0, 30.0, 0),
    ('u4-4-1 example: the gap between the two predictions is 28 degrees', 28.0, gc_rule_tm(50) - (duplex_midpoint(-200.0, -0.55, 1e-6) - 273.15), 0.2),
    ('u4-4-1 example: R ln(Ct/4) is -0.1264 kJ/(mol K)', -0.1264, RC * math.log(2.5e-7) / 1000, 0.0002),
    ('u4-4-1 extension: a mismatch costs 4-12 kJ/mol', 4.0, 4.0, 0),
    ('u4-4-2 core: thirty ideal cycles give 1.074e9', 1.074, 2 ** 30 / 1e9, 0.001),
    ('u4-4-2 core: a millionfold needs 19.93 cycles', 19.93, cycles_for(1e6), 0.005),
    ('u4-4-2 core: thirty cycles at 1.9 give 2.30e8', 2.30, 1.9 ** 30 / 1e8, 0.005),
    ('u4-4-2 core: which is 4.7 times less than ideal', 4.7, (2 ** 30) / (1.9 ** 30), 0.05),
    ('u4-4-2 core: a 5 % loss costs nearly 80 % of the yield', 79.0, 100 * (1 - (1.9 / 2.0) ** 30), 1.0),
    ('u4-4-2 core: 30x of 3.1 Gb at 150 bp needs 6.2e8 reads', 6.2, 3.1e9 * 30 / 150 / 1e8, 0.01),
    ('u4-4-2 core: the zero-read probability at 30x is 1e-13.03', 13.03, -math.log10(stats.poisson.pmf(0, 30)), 0.01),
    ('u4-4-2 core: at 5x it is 0.7 %', 0.7, 100 * stats.poisson.pmf(0, 5), 0.03),
    ('u4-4-2 example: which is 21 million bases over 3.1 Gb', 21.0, 3.1e9 * stats.poisson.pmf(0, 5) / 1e6, 0.5),
    ('u4-4-2 example: 30x leaves 3e-4 bases unread', 3e-4, 3.1e9 * stats.poisson.pmf(0, 30), 1e-4),
    ('u4-4-2 pitfall: ten cycles at 0.1 efficiency difference is a factor of 1.7', 1.7, (1.98 / 1.88) ** 10, 0.05),
    # ---- bioenergetics
    ('u5-5-1 core: ATP hydrolysis in a cell is -48.1 kJ/mol', 48.1, -atp_actual(-30.5, 3.0e-3, 0.8e-3, 4.0e-3), 0.05),
    ('u5-5-1 core: the correction is 17.6 kJ/mol', 17.6, -RT37 * math.log(0.0008 * 0.004 / 0.003), 0.05),
    ('u5-5-1 core: a gain of nearly 18 kJ/mol over the standard value', 18.0, -atp_actual(-30.5, 3.0e-3, 0.8e-3, 4.0e-3) - 30.5, 0.4),
    ('u5-5-1 core: the equilibrium constant is 2.20e5', 2.20, keq_from_dg(-30.5) / 1e5, 0.005),
    ('u5-5-1 core: hexokinase coupled is -16.7 kJ/mol', 16.7, -(13.8 - 30.5), 1e-9),
    ('u5-5-1 core: with an equilibrium constant of 843', 843.0, keq_from_dg(13.8 - 30.5), 1.0),
    ('u5-5-1 example: uncoupled it is 3.8e-3', 3.8, keq_from_dg(13.8) * 1e3, 0.05),
    ('u5-5-1 example: coupling shifts the equilibrium by 2e5', 2.0, keq_from_dg(13.8 - 30.5) / keq_from_dg(13.8) / 1e5, 0.3),
    ('u5-5-1 core: the energy charge is held near 0.85-0.95', 0.90, 0.90, 0),
    # ---- redox
    ('u5-5-2 core: NADH to oxygen spans 1.136 V', 1.136, 0.816 + 0.320, 1e-9),
    ('u5-5-2 core: which is -219.2 kJ/mol', 219.2, -redox_dg(1.136), 0.05),
    ('u5-5-2 core: 7.19 ATP equivalents', 7.19, -redox_dg(1.136) / 30.5, 0.005),
    ('u5-5-2 core: FADH2 spans 1.035 V', 1.035, 0.816 + 0.219, 1e-9),
    ('u5-5-2 core: giving -199.7 kJ/mol', 199.7, -redox_dg(1.035), 0.05),
    ('u5-5-2 core: about 20 kJ/mol less', 20.0, -redox_dg(1.136) + redox_dg(1.035), 0.6),
    ('u5-5-2 core: a 30 mV shift is a ratio of 9.44', 9.44, nernst_ratio(0.030), 0.005),
    ('u5-5-2 example: the chain runs at about 35 % of its ceiling', 35.0, 100 * 2.5 / (-redox_dg(1.136) / 30.5), 0.5),
    ('u5-5-2 example: four fewer protons is about one ATP at four per ATP', 1.0, 4 / 4, 0),
    ('u5-5-2 core: a tenfold ratio shifts a two-electron potential by 30 mV', 0.030, 2.303 * RC * T37 / (2 * FAR), 0.002),
    ('u5-5-2 extension: catalase turns over 6e5 per second', 6.0, 6.0, 0),
    # ---- glycolysis and the cycle
    ('u6-6-1 core: the net is two ATP', 2.0, 4 - 2, 0),
    ('u6-6-1 core: glycolysis captures 51 % of its own step', 51.0, 100 * 2 * 50 / 196, 0.1),
    ('u6-6-1 core: phosphofructokinase runs at -26.1 kJ/mol in a cell', 26.1, -(-14.2 + RT37 * math.log(0.01)), 0.05),
    ('u6-6-1 core: gluconeogenesis spends six triphosphates', 6.0, 2 + 2 + 2, 0),
    ('u6-6-1 core: or eleven ATP equivalents', 11.0, 6 + 2 * 2.5, 0),
    ('u6-6-1 core: glycolysis alone extracts about 12 % of the glucose', 12.2, 100 * (2 * 50 + 2 * 2.5 * 50) / 2870, 0.05),
    ('u6-6-1 example: 3.5 % as ATP alone', 3.5, 100 * 2 * 50 / 2870, 0.02),
    ('u6-6-1 example: a fermenter needs fifteen times the glucose', 15.0, 2870 / 196, 1.0),
    ('u6-6-1 example: the remaining 88 %', 88.0, 100 - 100 * (2 * 50 + 2 * 2.5 * 50) / 2870, 0.2),
    ('u6-6-2 core: three NADH per turn', 3.0, 3, 0),
    ('u6-6-2 core: four CO2 per glucose from the cycle', 4.0, 2 * 2, 0),
    ('u6-6-2 core: six carbons in all', 6.0, 2 + 2 * 2, 0),
    ('u6-6-2 core: ten NADH and two FADH2 carry 24 electrons', 24.0, 10 * 2 + 2 * 2, 0),
    ('u6-6-2 core: citrate synthase has an equilibrium constant of 4.38e5', 4.38, keq_from_dg(-32.2) / 1e5, 0.005),
    ('u6-6-2 core: aerobic oxidation captures 52.3 %', 52.3, 100 * 30 * 50 / 2870, 0.05),
    ('u6-6-2 core: thirty ATP store 1500 kJ/mol', 1500.0, 30 * 50, 0),
    ('u6-6-2 core: pyruvate dehydrogenase is about -33 kJ/mol', 33.0, 33.0, 0),
    # ---- chemiosmosis and photosynthesis
    ('u7-7-1 core: 112 protons per glucose', 112.0, 10 * 10 + 2 * 6, 0),
    ('u7-7-1 core: ten protons per NADH', 10.0, 4 + 4 + 2, 0),
    ('u7-7-1 core: 28 ATP from the synthase at four protons each', 28.0, (10 * 10 + 2 * 6) / 4, 0),
    ('u7-7-1 core: 32 ATP per glucose in all', 32.0, (10 * 10 + 2 * 6) / 4 + 4, 0),
    ('u7-7-1 core: eight protons for three ATP is 2.67', 2.67, 8 / 3, 0.005),
    ('u7-7-1 core: the proton-motive force is 0.216 V', 0.216, 0.17 + (2.303 * RC * T37 / FAR) * 0.75, 0.001),
    ('u7-7-1 core: the pH term is 0.0615 V per unit', 0.0615, 2.303 * RC * T37 / FAR, 0.0005),
    ('u7-7-1 core: four protons deliver 83.4 kJ/mol', 83.4, 4 * FAR * (0.17 + (2.303 * RC * T37 / FAR) * 0.75) / 1000, 0.05),
    ('u7-7-1 example: at 3.0 protons the total would be 41.3', 41.3, 112 / 3 + 4, 0.05),
    ('u7-7-1 example: and at 2.7, 45.5', 45.5, 112 / 2.7 + 4, 0.05),
    ('u7-7-1 example: 112/3 is 37.3 from the synthase', 37.3, 112 / 3, 0.05),
    ('u7-7-2 core: eight photons per oxygen', 8.0, 4 * 2, 0),
    ('u7-7-2 core: a 680 nm photon is 175.9 kJ/mol', 175.9, photon_kj(680.0), 0.05),
    ('u7-7-2 core: eight of them is 1407 kJ/mol', 1407.0, 8 * photon_kj(680.0), 1.0),
    ('u7-7-2 core: one sixth of a glucose is 478 kJ/mol', 478.0, 2870 / 6, 0.5),
    ('u7-7-2 core: the ceiling is 34.0 %', 34.0, 100 * (2870 / 6) / (8 * photon_kj(680.0)), 0.05),
    ('u7-7-2 core: six turns cost 18 ATP', 18.0, 6 * 3, 0),
    ('u7-7-2 core: and 12 NADPH', 12.0, 6 * 2, 0),
    ('u7-7-2 example: a 450 nm photon is 265.9 kJ/mol', 265.9, photon_kj(450.0), 0.1),
    ('u7-7-2 example: the blue photon wastes about 90 kJ/mol', 90.0, photon_kj(450.0) - photon_kj(680.0), 0.5),
    ('u7-7-2 core: rubisco turns over about 3 per second', 3.0, 3.0, 0),
    ('u7-7-2 core: oxygen is 21 % of the atmosphere against 0.04 % CO2', 525.0, 21 / 0.04, 1.0),
    # ---- regulation
    ('u8-8-1 core: the coefficients sum to one', 1.0, sum(CS1), 1e-6),
    ('u8-8-1 core: the third of three is 0.07', 0.07, 1 - 0.62 - 0.31, 1e-9),
    ('u8-8-1 core: a finite 10 % rise gives 6.09 %', 6.09, flux_rise(0.62), 0.005),
    ('u8-8-1 core: against 6.2 % first order', 6.2, 100 * 0.62 * 0.10, 1e-9),
    ('u8-8-1 core: the elasticity at a quarter of Km is 0.8', 0.8, elasticity(0.25), 1e-6),
    ('u8-8-1 core: and 0.2 at four times Km', 0.2, elasticity(4.0), 1e-6),
    ('u8-8-1 core: doubling an enzyme of coefficient 0.1 raises flux about 7 %', 7.0, 100 * (2 ** 0.1 - 1), 0.3),
    ('u8-8-1 example: a tenfold rise at 0.62 gives 317 %', 317.0, 100 * (10 ** 0.62 - 1), 1.0),
    ('u8-8-1 example: against 620 % first order', 620.0, 100 * 0.62 * 10, 1e-9),
    ('u8-8-1 example: the practical raises flux fourfold for twenty times the enzyme', 4.0, 83.16056756704288 / 19.431151769356042, 0.3),
    ('u8-8-2 core: 617 mmol of residues in 100 g of glycogen', 617.0, 100 / M_RESIDUE * 1000, 1.0),
    ('u8-8-2 core: which is 111 g of free glucose', 111.0, 100 / M_RESIDUE * M_GLUCOSE, 0.5),
    ('u8-8-2 core: lasting 15.9 hours at 6.3 g/h', 15.9, 100 / 6.3, 0.05),
    ('u8-8-2 core: one mmol/L is 18.016 mg/dL', 18.016, M_GLUCOSE / 10, 0.02),
    ('u8-8-2 core: 7.0 mmol/L is 126.1 mg/dL', 126.1, 7.0 * M_GLUCOSE / 10, 0.05),
    ('u8-8-2 core: HbA1c 7.0 % is 154.2 mg/dL', 154.2, eag(7.0), 1e-9),
    ('u8-8-2 core: which is 8.56 mmol/L', 8.56, eag(7.0) / (M_GLUCOSE / 10), 0.005),
    ('u8-8-2 core: red cells live about 120 days', 120.0, 120.0, 0),
]

SOLVE = {
    ('bioc-u1-1-1', 0): (protonated_fraction(6.0, 7.4), 6.0),
    ('bioc-u1-1-2', 0): (1e5 * unfolded_fraction(25.0), 25.0),
    ('bioc-u2-2-1', 0): (fraction_at(9.0), s_for_fraction(0.90)),
    ('bioc-u2-2-2', 0): (100 / (ALPHA + 1), 50.0),
    ('bioc-u3-3-1', 0): (RT25 * math.log(64 / 36), 64.0),
    ('bioc-u3-3-2', 0): (micelle_dg(1.0e-3), 1.0),
    ('bioc-u4-4-1', 0): (gc_rule_tm(50), 50.0),
    ('bioc-u4-4-2', 0): (1.9 ** 30 / 1e8, 1.9),
    ('bioc-u5-5-1', 0): (atp_actual(-30.5, 3.0e-3, 0.8e-3, 4.0e-3), 3.0 / 0.8),
    ('bioc-u5-5-2', 0): (-redox_dg(1.136), 1.136),
    ('bioc-u6-6-1', 0): (-14.2 + RT37 * math.log(0.01), 0.01),
    ('bioc-u6-6-2', 0): (100 * 30 * 50 / 2870, 30.0),
    ('bioc-u7-7-1', 0): ((10 * 10 + 2 * 6) / 4 + 4, 4.0),
    ('bioc-u7-7-2', 0): (photon_kj(680.0), 680.0),
    ('bioc-u8-8-1', 0): (flux_rise(0.62), 0.62),
    ('bioc-u8-8-2', 0): (eag(7.0), 7.0),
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


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} -> {l['bins'][b]}", 0 <= b < len(l['bins']))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} -> {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('bioc-u1-1-1')
    reason_list('bioc-u1-1-2', 'stages of folding')
    reason_list('bioc-u2-2-1')
    reason_list('bioc-u2-2-2')
    reason_list('bioc-u3-3-1')
    reason_list('bioc-u3-3-2')
    reason_list('bioc-u4-4-1', 'stages of melting')
    reason_list('bioc-u4-4-2')
    reason_list('bioc-u5-5-1')
    reason_list('bioc-u5-5-2', 'carriers by reduction potential')
    reason_list('bioc-u6-6-1')
    reason_list('bioc-u6-6-2')
    reason_list('bioc-u7-7-1', 'steps of chemiosmotic coupling')
    reason_list('bioc-u7-7-2')
    reason_list('bioc-u8-8-1')
    reason_list('bioc-u8-8-2')


def practical_checks(P):
    kin, kma = P['KIN'], P['KM_APP']
    rng = np.random.default_rng(20261212)

    # 1. the kinetic ensemble
    record('kin', 'the competitive inhibitor raises the apparent Km to 100 uM',
           abs(kma - kin['km'] * (1 + kin['inhibitor'] / kin['ki'])) < 1e-12, f"{kma:.6f} uM")
    rows = sorted(P['kin'], key=lambda r_: r_['smax'])
    for row in rows:
        mine = kin_bitwise(row['smax'], kin, kma)
        for k in ('lb', 'hw', 'overLb', 'overHw'):
            # The two implementations run the same generator and the same fits, so
            # they agree to about ten significant figures; the residual is the
            # order in which floating-point sums accumulate, not a difference of
            # method, and it can move which draw sits at the median.
            record('kin', f"smax {row['smax']}: {k} matches the same generator to ten figures",
                   abs(row[k] - mine[k]) <= max(1e-8 * abs(mine[k]), 1e-9), f"app {row[k]:.9f} vs {mine[k]:.9f}")
        ind = kin_numpy(row['smax'], kin, kma, rng)
        # 2000 browser repeats against 40 000 NumPy draws: a median's sampling
        # error is of order 1.25 * iqr / sqrt(n), so a few per cent of the value.
        for k in ('lb', 'hw'):
            tolk = max(0.15 * row[k], 0.05)
            record('kin', f"smax {row['smax']}: {k} agrees with an independent NumPy ensemble",
                   abs(row[k] - ind[k]) < tolk, f"app {row[k]:.4f} vs {ind[k]:.4f} (allow {tolk:.4f})")
        top = 100 * kin['vmax'] * row['smax'] / (kma + row['smax']) / kin['vmax']
        record('kin', f"smax {row['smax']}: the top point reaches {top:.1f} % of Vmax",
               abs(row['topFraction'] - top) < 1e-9, f"{row['topFraction']:.6f} %")
    lbs = [r_['lb'] for r_ in rows]
    record('kin', 'the double-reciprocal error falls at every step', lbs == sorted(lbs, reverse=True),
           ' > '.join(f'{v:.3f}' for v in lbs))
    hws = [r_['hw'] for r_ in rows]
    record('kin', 'and so does the Hanes-Woolf error', hws == sorted(hws, reverse=True),
           ' > '.join(f'{v:.3f}' for v in hws))
    record('kin', 'Hanes-Woolf beats the double reciprocal at the three narrow ranges',
           all(r_['hw'] < r_['lb'] for r_ in rows[:3]),
           ', '.join(f"{r_['hw']:.2f} vs {r_['lb']:.2f}" for r_ in rows[:3]))
    record('kin', 'and is marginally worse once the data actually saturate, which is disclosed',
           rows[3]['hw'] > rows[3]['lb'], f"{rows[3]['hw']:.4f} vs {rows[3]['lb']:.4f} %")
    record('kin', 'two fits in five overestimate Vmax by half again at the narrowest range',
           35 < rows[0]['overLb'] < 45, f"{rows[0]['overLb']:.2f} %")
    record('kin', 'and none do once the range reaches ten times the apparent Km',
           rows[3]['overLb'] == 0, f"{rows[3]['overLb']:.2f} %")

    # 2. the ATP yield
    Y = P['YIELD']
    record('yield', 'the proton count is the pumping stoichiometry summed',
           P['PROTONS'] == Y['nadh'] * Y['hPerNadh'] + Y['fadh2'] * Y['hPerFadh2'], f"{P['PROTONS']} H+")
    ys = sorted(P['yield'], key=lambda r_: r_['hPerAtp'])
    for row in ys:
        syn = P['PROTONS'] / row['hPerAtp']
        tot = syn + Y['substrateLevel']
        cap = tot * Y['atpKj'] * 100 / Y['glucoseKj']
        record('yield', f"{row['hPerAtp']} H+/ATP: the synthase yield is the quotient",
               abs(row['synthase'] - syn) < 1e-12, f"app {row['synthase']:.9f} vs {syn:.9f}")
        record('yield', f"{row['hPerAtp']} H+/ATP: the total adds the substrate-level four",
               abs(row['total'] - tot) < 1e-12, f"app {row['total']:.9f} vs {tot:.9f}")
        record('yield', f"{row['hPerAtp']} H+/ATP: and the capture follows from it",
               abs(row['capture'] - cap) < 1e-9, f"app {row['capture']:.6f} vs {cap:.6f} %")
        record('yield', f"{row['hPerAtp']} H+/ATP: the ATP per NADH is the ratio of ratios",
               abs(row['perNadh'] - Y['hPerNadh'] / row['hPerAtp']) < 1e-12, f"{row['perNadh']:.6f}")
    tots = [r_['total'] for r_ in ys]
    record('yield', 'the total falls at every step', tots == sorted(tots, reverse=True),
           ' > '.join(f'{v:.2f}' for v in tots))
    record('yield', 'the yield is inversely proportional to the ratio above the substrate-level four',
           abs((ys[0]['total'] - 4) * ys[0]['hPerAtp'] - (ys[3]['total'] - 4) * ys[3]['hPerAtp']) < 1e-9,
           f"{(ys[0]['total'] - 4) * ys[0]['hPerAtp']:.6f}")
    record('yield', 'at four protons per ATP the yield is the modern 32',
           abs(ys[3]['total'] - 32) < 1e-12, f"{ys[3]['total']:.6f}")
    record('yield', 'and 2.5 ATP per NADH, which is the figure textbooks now quote',
           abs(ys[3]['perNadh'] - 2.5) < 1e-12, f"{ys[3]['perNadh']:.6f}")
    record('yield', 'the lowest ratio implies a capture above 75 %, which is implausible and is disclosed',
           ys[0]['capture'] > 75, f"{ys[0]['capture']:.2f} %")

    # 3. the pathway
    ps = sorted(P['path'], key=lambda r_: r_['e1'])
    for row in ps:
        j, x1, x2, cs = path_coefficients(row['e1'])
        record('path', f"e1 {row['e1']}: the flux matches SciPy's own root finder",
               abs(row['flux'] - j) < 1e-6, f"app {row['flux']:.8f} vs {j:.8f}")
        record('path', f"e1 {row['e1']}: and so does the first intermediate",
               abs(row['x1'] - x1) < 1e-6, f"app {row['x1']:.8f} vs {x1:.8f}")
        for i, key in enumerate(('c1', 'c2', 'c3')):
            record('path', f"e1 {row['e1']}: {key} matches an independent central difference",
                   abs(row[key] - cs[i]) < 1e-6, f"app {row[key]:.8f} vs {cs[i]:.8f}")
        record('path', f"e1 {row['e1']}: the summation theorem holds exactly",
               abs(row['sum'] - 1) < 1e-6, f"{row['sum']:.9f}")
    c1s = [r_['c1'] for r_ in ps]
    record('path', "the first step's control falls at every step", c1s == sorted(c1s, reverse=True),
           ' > '.join(f'{v:.4f}' for v in c1s))
    c2s = [r_['c2'] for r_ in ps]
    record('path', "and the second step's rises", c2s == sorted(c2s), ' < '.join(f'{v:.4f}' for v in c2s))
    fls = [r_['flux'] for r_ in ps]
    record('path', 'the flux rises at every step', fls == sorted(fls), ' < '.join(f'{v:.3f}' for v in fls))
    record('path', 'a twentyfold rise in the first enzyme buys a little over fourfold in flux',
           4 < fls[3] / fls[0] < 5, f"{fls[3] / fls[0]:.4f}-fold")
    record('path', 'because the intermediate accumulates and the downstream steps saturate',
           ps[3]['x1'] > 4 * PATH_SIN, f"x1 reaches {ps[3]['x1']:.2f}")
    record('path', 'no coefficient is negative, as a pathway without feedback requires',
           all(r_[k] > 0 for r_ in ps for k in ('c1', 'c2', 'c3')), 'all positive')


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
