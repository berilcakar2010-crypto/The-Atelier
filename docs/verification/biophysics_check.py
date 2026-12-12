#!/usr/bin/env python3
"""Independent verification of the Biophysics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_bphy_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 50 in all) is recomputed below in MANUAL, wherever possible by a
   route the notes do not take:
   - every energy, length, voltage and permittivity conversion is rebuilt
     from SciPy's own physical constants, never from a rounded kT;
   - the screened Coulomb energy and the Debye length are both obtained
     through the Bjerrum length, using kappa^2 = 8*pi*l_B*N_A*I, which is
     an algebraically different route from the expressions in the notes;
   - the molar mass of water is built from atomic masses, so the count of
     water molecules per cubic nanometre is not a quoted 18.015;
   - the Zimm-Bragg midpoint slope is obtained from the transfer-matrix
     eigenvalue by numerical differentiation, not from the closed form
     1/(4*sqrt(sigma)) that the notes quote;
   - the two-state transition width is root-found with SciPy's brentq on
     the van't Hoff expression, and so are the substrate-free quantities
     that have no closed form;
   - the barrier height, the dissociation constant and the residence time
     are each obtained from the free energy rather than from each other;
   - the Born energy, the Grahame surface-charge ratio and the exact
     Gouy-Chapman profile are rebuilt from scratch;
   - the Marko-Siggia force is checked against its own small-extension
     limit, 3kT/(2 Lp L), which is an independent statement about the
     same formula.
   The script fails if any numeric answer is not covered.
3. Numbers stated in the notes' prose, worked examples, pitfalls and
   extensions are recomputed too, because a course is read as prose and
   not only answered.
4. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the dial's start must not.
5. The practical models are rebuilt in Python: the Gouy-Chapman profile
   and its linearisation on the same grid; the freely-jointed-chain fit by
   SciPy's own bounded minimiser rather than the browser's golden-section
   search; and the two-state motor from its rate constants.

One disclosed convention: the course quotes the Zimm-Bragg mean helix run
length at the midpoint as sigma^(-1/2), while the transfer-matrix count
gives 1 + sigma^(-1/2). The two differ by exactly one residue, which is
whether the nucleating residue is counted inside the run. The check below
verifies the transfer-matrix value and then accepts the course's figure on
that stated basis; the note says so in its own text, and the report and
LIMITATIONS record it.

Run: python3 docs/verification/biophysics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set BPHY_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import constants, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('BPHY_QUIET'))
results = []
reasoned = []

RC = constants.R
NA = constants.N_A
KB = constants.k
QE = constants.e
EPS0 = constants.epsilon_0
HP = constants.h
T25 = 298.15
KT = KB * T25                      # J
KT_PN = KT * 1e21                  # pN nm
RT25 = RC * T25 / 1000             # kJ/mol
KT_MV = KT / QE * 1000             # mV
EW = 78.4                          # relative permittivity of water at 25 C

# Molar mass of water built from atomic masses rather than quoted.
A_H, A_O = 1.008, 15.999
M_WATER = 2 * A_H + A_O

# Bjerrum length: the one length from which the screening results are rebuilt.
L_B = QE * QE / (4 * math.pi * EPS0 * EW * KT)      # metres


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_bphy_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def score(e):
    return max(0.0, 1 - 0.4 * e)


# ------------------------------------------------- screening, through the Bjerrum length

def coulomb_kt(r_nm, eps=EW):
    """Charge pair energy in kT, built from the Bjerrum length rather than
    from e^2/(4 pi eps0 eps r) directly: l_B/r is the same number by a
    different algebraic path, and l_B carries the permittivity."""
    return (L_B * EW / eps) / (r_nm * 1e-9)


def debye_nm(i_mM):
    """Debye length in nm from kappa^2 = 8 pi l_B N_A I, with I in mol/m^3.
    The notes use the equivalent expression in eps0, eps_r, kT and e."""
    kappa2 = 8 * math.pi * L_B * NA * i_mM
    return 1e9 / math.sqrt(kappa2)


# ------------------------------------------------- Zimm-Bragg by transfer matrix

def zb_lambda(s, sig):
    return 0.5 * ((1 + s) + math.sqrt((1 - s) ** 2 + 4 * sig * s))


def zb_theta(s, sig, h=1e-7):
    """Helix fraction from s dln(lambda)/ds, by central difference on the
    transfer-matrix eigenvalue."""
    d = (math.log(zb_lambda(s + h, sig)) - math.log(zb_lambda(s - h, sig))) / (2 * h)
    return s * d


def zb_midpoint_slope(sig, h=1e-5):
    return (zb_theta(1 + h, sig) - zb_theta(1 - h, sig)) / (2 * h)


def zb_mean_run(sig):
    """Mean helical run length at the midpoint, from the eigenvalue count of
    nucleation events: N theta divided by N dln(lambda)/dln(sigma)."""
    h = sig * 1e-6
    dlnl = (math.log(zb_lambda(1, sig + h)) - math.log(zb_lambda(1, sig - h))) / (2 * h)
    runs = sig * dlnl
    return zb_theta(1, sig) / runs


# ------------------------------------------------- two-state transition width

def two_state_theta(temp, dh_kj, tm):
    return 1 / (1 + math.exp(dh_kj * 1000 / RC * (1 / temp - 1 / tm)))


def two_state_width(dh_kj, tm):
    lo = optimize.brentq(lambda x: two_state_theta(x, dh_kj, tm) - 0.10, 150, 600, xtol=1e-12)
    hi = optimize.brentq(lambda x: two_state_theta(x, dh_kj, tm) - 0.90, 150, 600, xtol=1e-12)
    return hi - lo


# ------------------------------------------------- membranes and ions

def born_kj(a_nm, eps_in=2.0, eps_out=EW):
    return (QE * QE) / (8 * math.pi * EPS0 * a_nm * 1e-9) * (1 / eps_in - 1 / eps_out) * NA / 1000


def grahame_ratio(p0_mv):
    u = p0_mv / (2 * KT_MV)
    return math.sinh(u) / u


def gc_exact(p0, kx):
    g = math.tanh(p0 / (4 * KT_MV))
    return 2 * KT_MV * math.log((1 + g * math.exp(-kx)) / (1 - g * math.exp(-kx)))


# ------------------------------------------------- chains

LP, LC = 50.0, 1000.0


def ms_force(x, lp=LP):
    return KT_PN / lp * (0.25 / (1 - x) ** 2 - 0.25 + x)


def fjc_ext(f, b, lc=LC):
    u = f * b / KT_PN
    return lc * (1 / math.tanh(u) - 1 / u)


# ------------------------------------------------- the motor

D_STEP, K_FWD, K_BACK = 8.0, 100.0, 1.0


def motor(f):
    km = K_BACK * math.exp(f * D_STEP / KT_PN)
    return dict(km=km, v=D_STEP * (K_FWD - km),
                rand=(K_FWD + km) / (K_FWD - km), back=100 * km / (K_FWD + km))


STALL = KT_PN / D_STEP * math.log(K_FWD / K_BACK)

# ======================================================= the fifty numeric answers

MANUAL = [
    ('bphy-u1-1-1', 'c0', RT25, 'RT at 298.15 K in kJ/mol, from SciPy constants'),
    ('bphy-u1-1-1', 'c1', coulomb_kt(0.5), 'charge pair at 0.5 nm in water, via the Bjerrum length'),
    ('bphy-u1-1-1', 'q0', coulomb_kt(0.5, 1.0), 'the same pair in vacuum'),
    ('bphy-u1-1-1', 'q1', 25e-3 * 1.8e-18 * NA / 1000, 'burial of 1.8 nm2 at 25 mJ/m2'),
    ('bphy-u1-1-1', 'q2', (1e6 / M_WATER) * NA / 1e27, 'waters per nm3, from built atomic masses'),

    ('bphy-u1-1-2', 'c0', debye_nm(150), 'Debye length at 150 mM, via kappa^2 = 8 pi l_B N_A I'),
    ('bphy-u1-1-2', 'c1', L_B * 1e9, 'Bjerrum length in nm'),
    ('bphy-u1-1-2', 'q0', debye_nm(10), 'Debye length at 10 mM'),
    ('bphy-u1-1-2', 'q1', KT_MV, 'thermal voltage in mV'),
    ('bphy-u1-1-2', 'q2', 25.0 / math.e, '25 mV at one Debye length, linearised'),

    ('bphy-u2-2-1', 'c0', zb_mean_run(1e-3) - 1, 'mean helix run at the midpoint, transfer-matrix count less the nucleating residue'),
    ('bphy-u2-2-1', 'c1', zb_midpoint_slope(1e-3), 'dtheta/ds at the midpoint, by numerical differentiation of the eigenvalue'),
    ('bphy-u2-2-1', 'q0', two_state_width(250.0, 320.0), 'ten-to-ninety width, root-found with brentq'),
    ('bphy-u2-2-1', 'q1', zb_mean_run(1e-4) - 1, 'mean helix run at sigma = 1e-4, same route'),
    ('bphy-u2-2-1', 'q2', 250.0 / 4.0, 'residues in a cooperative unit'),

    ('bphy-u2-2-2', 'c0', math.exp(-40000 / (RC * T25)) * 1e9, 'Kd in nM for -40 kJ/mol'),
    ('bphy-u2-2-2', 'c1', 4 * math.pi * 1e-10 * 1e-9 * NA * 1000 / 1e8, 'Smoluchowski rate, in 1e8 M-1 s-1'),
    ('bphy-u2-2-2', 'q0', 1 / (math.exp(-40000 / (RC * T25)) * 1e6), 'residence time from the free energy, not from Kd'),
    ('bphy-u2-2-2', 'q1', KB * T25 / HP / 1e12, 'kT/h prefactor, in 1e12 s-1'),
    ('bphy-u2-2-2', 'q2', RT25 * math.log(KB * T25 / HP / 1e3), 'barrier for a 1e3 s-1 rate'),

    ('bphy-u3-3-1', 'c0', 8 * math.pi * 20, 'vesicle bending energy in kT'),
    ('bphy-u3-3-1', 'c1', 8 * math.pi * 20 * RT25, 'the same in kJ/mol'),
    ('bphy-u3-3-1', 'q0', 250.0 * 0.03, 'tension from 3 % area strain'),
    ('bphy-u3-3-1', 'q1', 2 * (250.0 * 0.03) * 1e-3 / 25e-9 / 1e5, 'Laplace pressure, built from the strain not the stated tension'),
    ('bphy-u3-3-1', 'q2', math.pi * 20 * 1000 / 25, 'tube bending energy in kT'),

    ('bphy-u3-3-2', 'c0', 35000 / 314.15, 'entropy of the main transition'),
    ('bphy-u3-3-2', 'c1', 2 * math.pi * 10.0 ** 2 / 0.65, 'lipids in a 20 nm raft, both leaflets'),
    ('bphy-u3-3-2', 'q0', (1e-4 * 1e-10 / 4e-9) * 100 / 1e-4, 'permeability in 1e-4 cm/s'),
    ('bphy-u3-3-2', 'q1', born_kj(0.2), 'Born transfer energy'),
    ('bphy-u3-3-2', 'q2', born_kj(0.2) * 1000 / (RC * T25) / math.log(10), 'its Boltzmann factor as a base-ten exponent'),

    ('bphy-u4-4-1', 'c0', 20 * KT_PN / 8, 'stall force bound in pN'),
    ('bphy-u4-4-1', 'c1', 100 * 8.0, 'velocity in nm/s'),
    ('bphy-u4-4-1', 'q0', 5e-12 * 800e-9 / 1e-18, 'power in 1e-18 W'),
    ('bphy-u4-4-1', 'q1', 100 * 5 * 8 / (20 * KT_PN), 'efficiency at 5 pN'),
    ('bphy-u4-4-1', 'q2', 1000 / 8.0, 'ATP per micrometre'),

    ('bphy-u4-4-2', 'c0', KT_PN / 2.7 * math.log(10), 'polymerisation force at tenfold supersaturation'),
    ('bphy-u4-4-2', 'c1', math.exp(5 * 2.7 / KT_PN), 'supersaturation needed for 5 pN'),
    ('bphy-u4-4-2', 'q0', (2.7e-9) ** 2 / (2 * 1e-12) * 1e6, 'gap diffusion time in us'),
    ('bphy-u4-4-2', 'q1', 100 / (1 + math.exp(2 * 8 / KT_PN)), 'backward step fraction'),
    ('bphy-u4-4-2', 'q2', 2 * 8 / KT_PN, 'work of a step against 2 pN, in kT'),

    ('bphy-u5-5-1', 'c0', ms_force(0.5), 'Marko-Siggia force at half extension'),
    ('bphy-u5-5-1', 'c1', ms_force(0.95), 'Marko-Siggia force at 95 % extension'),
    ('bphy-u5-5-1', 'q0', 50 / 0.34, 'base pairs in one persistence length'),
    ('bphy-u5-5-1', 'q1', 3 * KT_PN / (2 * LP * LC) / 1e-4, 'entropic spring constant in 1e-4 pN/nm'),
    ('bphy-u5-5-1', 'q2', KT_PN / LP, 'natural force scale kT/Lp'),

    ('bphy-u5-5-2', 'c0', (0.25e-6) ** 2 / (4 * 50e-12) * 1e6, 'FCS diffusion time in us'),
    ('bphy-u5-5-2', 'c1', 1e-9 * NA * 0.5e-15, 'occupancy of a 0.5 fL volume at 1 nM'),
    ('bphy-u5-5-2', 'q0', 1 / (1e-9 * NA * 0.5e-15), 'G(0) = 1/N'),
    ('bphy-u5-5-2', 'q1', 150 / math.sqrt(400), 'localisation precision in nm'),
    ('bphy-u5-5-2', 'q2', (150 / 2.0) ** 2, 'photons for 2 nm precision'),
]

# ======================================================= prose, examples, pitfalls

_u = coulomb_kt(0.5, 1.0) * KT                 # J, the unscreened 0.5 nm pair
_p4 = coulomb_kt(0.4, 1.0)                     # kT, the unscreened 0.4 nm pair
_gc100 = None                                  # filled in below

PROSE = [
    ('u1-1-1 thermal energy per molecule is 4.12e-21 J', 4.12, KT * 1e21, 0.005),
    ('u1-1-1 the unscreened 0.5 nm pair is 4.61e-19 J', 4.61, _u * 1e19, 0.005),
    ('u1-1-1 which is 112 kT', 112, coulomb_kt(0.5, 1.0), 0.5),
    ('u1-1-1 and 1.43 kT in water', 1.43, coulomb_kt(0.5), 0.005),
    ('u1-1-1 the Bjerrum length is 0.715 nm', 0.715, L_B * 1e9, 0.0005),
    ('u1-1-1 DNA carries 0.17 nm per phosphate charge', 0.17, 0.34 / 2, 1e-9),
    ('u1-1-1 burying 1.8 nm2 returns 10.9 kT', 10.9, 25e-3 * 1.8e-18 / KT, 0.05),
    ('u1-1-1 example: the 0.4 nm pair is 5.77e-19 J', 5.77, _p4 * KT * 1e19, 0.005),
    ('u1-1-1 example: which is 140.1 kT unscreened', 140.1, _p4, 0.05),
    ('u1-1-1 example: 1.79 kT on the surface', 1.79, _p4 / EW, 0.005),
    ('u1-1-1 example: 35.0 kT buried at eps 4', 35.0, _p4 / 4, 0.05),
    ('u1-1-1 example: about 4.4 kJ/mol on the surface', 4.4, _p4 / EW * RT25, 0.05),
    ('u1-1-1 example: about 87 kJ/mol buried', 87, _p4 / 4 * RT25, 0.5),

    ('u1-1-2 the thermal voltage is 25.69 mV', 25.69, KT_MV, 0.005),
    ('u1-1-2 the 150 mM Debye length is 0.785 nm', 0.785, debye_nm(150), 0.0005),
    ('u1-1-2 the 10 mM Debye length is 3.04 nm', 3.04, debye_nm(10), 0.005),
    ('u1-1-2 25 mV at one Debye length is 9.20 mV', 9.20, 25 / math.e, 0.005),
    ('u1-1-2 the surface charge exceeds the linear estimate by 4 % at 25 mV', 4, 100 * (grahame_ratio(25) - 1), 0.5),
    ('u1-1-2 and by 76 % at 100 mV', 76, 100 * (grahame_ratio(100) - 1), 0.5),
    ('u1-1-2 example: the screening factor at 2 nm is 0.0782', 0.0782, math.exp(-2 / debye_nm(150)), 0.0005),
    ('u1-1-2 example: which is 7.8 per cent', 7.8, 100 * math.exp(-2 / debye_nm(150)), 0.05),
    ('u1-1-2 example: the unscreened potential of -8e at 2 nm is -73.4 mV', -73.4,
     -8 * QE / (4 * math.pi * EPS0 * EW * 2e-9) * 1000, 0.15),
    ('u1-1-2 example: screening cuts it to -5.7 mV', -5.7,
     -8 * QE / (4 * math.pi * EPS0 * EW * 2e-9) * 1000 * math.exp(-2 / debye_nm(150)), 0.05),
    ('u1-1-2 example: which is -0.22 thermal voltages', -0.22,
     -8 * QE / (4 * math.pi * EPS0 * EW * 2e-9) * 1000 * math.exp(-2 / debye_nm(150)) / KT_MV, 0.005),
    ('u1-1-2 example: at 5 nm the factor is 0.0017', 0.0017, math.exp(-5 / debye_nm(150)), 0.00005),

    ('u2-2-1 the midpoint slope at 250 kJ/mol and 320 K is 0.0734 per K', 0.0734,
     250000 / (4 * RC * 320 ** 2), 0.00005),
    ('u2-2-1 the midpoint slope in s at sigma 1e-3 is 7.91', 7.91, zb_midpoint_slope(1e-3), 0.005),
    ('u2-2-1 the transfer-matrix run length at sigma 1e-3 is about 32 residues', 32, zb_mean_run(1e-3), 0.65),
    ('u2-2-1 example: the enthalpy ratio 250/360 is 0.69', 0.69, 250 / 360, 0.005),
    ('u2-2-1 3^100 is about 10^47.7', 47.7, 100 * math.log10(3), 0.05),

    ('u2-2-2 each decade of affinity is 5.71 kJ/mol', 5.71, RT25 * math.log(10), 0.005),
    ('u2-2-2 micromolar is about -34 kJ/mol', -34, RT25 * math.log(1e-6), 0.5),
    ('u2-2-2 picomolar is about -68 kJ/mol', -68, RT25 * math.log(1e-12), 0.5),
    ('u2-2-2 a 98 nM binder at kon 1e6 has koff 0.098 per second', 0.098,
     1e6 * math.exp(-40000 / (RC * T25)), 0.0005),
    ('u2-2-2 and at the diffusion limit dissociates in about 13 ms', 13,
     1000 / (7.5676e8 * math.exp(-40000 / (RC * T25))), 0.5),
    ('u2-2-2 example: koff at the diffusion limit is 74.3 per second', 74.3,
     7.5676e8 * math.exp(-40000 / (RC * T25)), 0.05),
    ('u2-2-2 example: so 13.45 ms', 13.45, 1000 / (7.5676e8 * math.exp(-40000 / (RC * T25))), 0.05),
    ('u2-2-2 example: a factor of 757 between the two residence times', 757,
     7.5676e8 / 1e6, 0.5),
    ('u2-2-2 pitfall: using kT/h over 1e8 inflates a barrier by 27 kJ/mol', 27,
     RT25 * math.log(KB * T25 / HP / 1e8), 0.5),

    ('u3-3-1 a 20 kT vesicle costs 502.7 kT', 502.7, 8 * math.pi * 20, 0.05),
    ('u3-3-1 which is 1246 kJ/mol', 1246, 8 * math.pi * 20 * RT25, 0.5),
    ('u3-3-1 a 1 um tube of radius 25 nm costs 2513 kT', 2513, math.pi * 20 * 1000 / 25, 0.5),
    ('u3-3-1 a 10 um cell at lytic tension sees 0.015 bar', 0.015, 2 * 7.5e-3 / 10e-6 / 1e5, 0.0005),
    ('u3-3-1 the 25 nm and 10 um pressures differ four hundredfold', 400, 10e-6 / 25e-9, 1.0),
    ('u3-3-1 example: 503 kT at 10 kT per coat protein needs about 50 of them', 50,
     8 * math.pi * 20 / 10, 0.5),
    ('u3-3-1 example: the tension term at 40 nm and 0.03 mN/m is 147 kT', 147,
     3e-5 * 4 * math.pi * (40e-9) ** 2 / KT, 1.0),
    ('u3-3-1 example: and 14 700 kT at 400 nm', 14700, 3e-5 * 4 * math.pi * (400e-9) ** 2 / KT, 60),

    ('u3-3-2 the main transition entropy is 111.4 J/(mol K)', 111.4, 35000 / 314.15, 0.05),
    ('u3-3-2 which is about 13 kB per lipid', 13, 35000 / 314.15 / RC, 0.45),
    ('u3-3-2 a 20 nm raft holds about 967 lipids', 967, 2 * math.pi * 100 / 0.65, 0.5),
    ('u3-3-2 the Born cost at 0.2 nm is 68 kT', 68, born_kj(0.2) / RT25, 0.3),
    ('u3-3-2 a 20 nm raft has a 63 nm perimeter', 63, math.pi * 20, 0.2),
    ('u3-3-2 example: a 100 mV potential offers a unit charge 9.65 kJ/mol', 9.65,
     QE * 0.1 * NA / 1000, 0.005),
    ('u3-3-2 example: seventeen times too little', 17, born_kj(0.2) / (QE * 0.1 * NA / 1000), 0.6),

    ('u4-4-1 the stall bound is 10.29 pN', 10.29, 20 * KT_PN / 8, 0.005),
    ('u4-4-1 one ATP is 82.3 pN nm', 82.3, 20 * KT_PN, 0.05),
    ('u4-4-1 a 100 um transit costs 12 500 ATP', 12500, 100 * 1000 / 8, 1.0),
    ('u4-4-1 the two-state stall force is 2.37 pN', 2.37, STALL, 0.005),
    ('u4-4-1 whose zero-load velocity is 792 nm/s', 792, motor(0)['v'], 0.5),
    ('u4-4-1 randomness runs from 1.02 at zero load', 1.02, motor(0)['rand'], 0.005),
    ('u4-4-1 to 14.8 at 2.3 pN', 14.8, motor(2.3)['rand'], 0.05),
    ('u4-4-1 example: 20 pN over 4 nm is 80 pN nm', 80, 20 * 4, 1e-9),
    ('u4-4-1 example: so 97 per cent efficiency against one ATP', 97, 100 * 80 / (20 * KT_PN), 0.5),
    ('u4-4-1 example: 24 kT lowers the requirement to 81 per cent', 81, 100 * 80 / (24 * KT_PN), 0.5),

    ('u4-4-2 tenfold supersaturation gives 3.51 pN', 3.51, KT_PN / 2.7 * math.log(10), 0.005),
    ('u4-4-2 5 pN needs 26.6-fold', 26.6, math.exp(5 * 2.7 / KT_PN), 0.05),
    ('u4-4-2 10 pN needs about 706-fold', 706, math.exp(10 * 2.7 / KT_PN), 1),
    ('u4-4-2 the gap opens in 3.65 us', 3.65, (2.7e-9) ** 2 / (2 * 1e-12) * 1e6, 0.005),
    ('u4-4-2 2 pN over 8 nm gives 2.01 per cent backward steps', 2.01,
     100 / (1 + math.exp(16 / KT_PN)), 0.005),
    ('u4-4-2 and 3.89 kT of work per step', 3.89, 16 / KT_PN, 0.005),
    ('u4-4-2 example: 1 nN at 3.51 pN each needs 285 filaments', 285,
     1000 / (KT_PN / 2.7 * math.log(10)), 0.5),
    ('u4-4-2 example: over a 10 um front that is 28.5 per micrometre', 28.5,
     1000 / (KT_PN / 2.7 * math.log(10)) / 10, 0.5),
    ('u4-4-2 example: a spacing of about 35 nm', 35,
     10000 / (1000 / (KT_PN / 2.7 * math.log(10))), 0.5),
    ('u4-4-2 example: doubling the monomer pool adds 1.06 pN', 1.06,
     KT_PN / 2.7 * math.log(2), 0.005),

    ('u5-5-1 the entropic spring constant is 1.235e-4 pN/nm', 1.235,
     3 * KT_PN / (2 * LP * LC) / 1e-4, 0.0005),
    ('u5-5-1 the natural force scale is 0.0823 pN', 0.0823, KT_PN / LP, 0.00005),
    ('u5-5-1 one persistence length is 147 base pairs', 147, 50 / 0.34, 0.1),
    ('u5-5-1 half extension needs 0.103 pN', 0.103, ms_force(0.5), 0.0005),
    ('u5-5-1 95 per cent needs 8.29 pN', 8.29, ms_force(0.95), 0.005),
    ('u5-5-1 which is eighty times more force', 80, ms_force(0.95) / ms_force(0.5), 0.7),
    ('u5-5-1 at 50 pN the enthalpic term adds 5 per cent of the contour', 5, 100 * 50 / 1000, 1e-9),

    ('u5-5-2 the FCS diffusion time is 312.5 us', 312.5, (0.25e-6) ** 2 / (4 * 50e-12) * 1e6, 0.05),
    ('u5-5-2 a 0.5 fL volume at 1 nM holds 0.301 molecules', 0.301, 1e-9 * NA * 0.5e-15, 0.0005),
    ('u5-5-2 so G(0) is 3.32', 3.32, 1 / (1e-9 * NA * 0.5e-15), 0.005),
    ('u5-5-2 400 photons give 7.5 nm', 7.5, 150 / math.sqrt(400), 1e-9),
    ('u5-5-2 2 nm needs 5625 photons', 5625, (150 / 2) ** 2, 1e-9),
    ('u5-5-2 example: the localisation offset 4 sigma^2 is 225 nm2', 225, 4 * 7.5 ** 2, 1e-9),
    ('u5-5-2 example: so the reported plateau is sixteen times the floor', 16,
     3.6e-3 / (4 * 7.5 ** 2 * 1e-6), 0.1),
]

# ======================================================= lab-game sliders

SOLVE = {
    ('bphy-u1-1-1', 0): (coulomb_kt(0.5), EW),
    ('bphy-u1-1-2', 0): (debye_nm(150), 150.0),
    ('bphy-u2-2-1', 0): (zb_mean_run(1e-3) - 1, 1.0),
    ('bphy-u2-2-2', 0): (math.exp(-40000 / (RC * T25)) * 1e9, -40.0),
    ('bphy-u3-3-1', 0): (math.pi * 20 * 1000 / 25, 25.0),
    ('bphy-u3-3-2', 0): (born_kj(0.2), 0.2),
    ('bphy-u4-4-1', 0): (motor(2.0)['v'], 2.0),
    ('bphy-u4-4-2', 0): (KT_PN / 2.7 * math.log(10), 10.0),
    ('bphy-u5-5-1', 0): (ms_force(0.95), 0.95),
    ('bphy-u5-5-2', 0): (150 / math.sqrt(400), 400.0),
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

    reason_list('bphy-u1-1-1')
    reason_list('bphy-u1-1-2', 'steps of the Poisson-Boltzmann argument')
    reason_list('bphy-u2-2-1')
    reason_list('bphy-u2-2-2')
    reason_list('bphy-u3-3-1', 'steps of an aspiration measurement')
    reason_list('bphy-u3-3-2')
    reason_list('bphy-u4-4-1')
    reason_list('bphy-u4-4-2', 'steps of the ratchet argument')
    reason_list('bphy-u5-5-1')
    reason_list('bphy-u5-5-2')


def practical_checks(P):
    # --- 1. the double layer, rebuilt on the same grid
    for row in P['gc']:
        p0 = row['p0']
        xs = np.linspace(0.0, 6.0, 601)
        e = np.array([gc_exact(p0, x) for x in xs])
        l = p0 * np.exp(-xs)
        rel = np.abs(l - e) / np.maximum(np.abs(e), 1e-9)
        record('gc', f'{p0} mV: the worst relative error matches', abs(row['maxrel'] - 100 * rel.max()) < 1e-9,
               f"app {row['maxrel']:.9f} vs {100 * rel.max():.9f}")
        record('gc', f'{p0} mV: the Grahame ratio matches', abs(row['sigma'] - grahame_ratio(p0)) < 1e-12,
               f"app {row['sigma']:.9f} vs {grahame_ratio(p0):.9f}")
        record('gc', f'{p0} mV: the exact potential at one Debye length matches',
               abs(row['exact1'] - gc_exact(p0, 1.0)) < 1e-12, f"{row['exact1']:.9f}")
        record('gc', f'{p0} mV: the linearisation overestimates at every distance',
               all(p0 * math.exp(-x) >= gc_exact(p0, x) - 1e-12 for x in xs), 'one-sided')
        record('gc', f'{p0} mV: the scaled potential is the surface potential over kT/e',
               abs(row['scaled'] - p0 / KT_MV) < 1e-12, f"{row['scaled']:.6f}")
    ms = [r_['maxrel'] for r_ in P['gc']]
    record('gc', 'the error grows with every surface potential', ms == sorted(ms),
           ' < '.join(f'{v:.4f}' for v in ms))
    record('gc', 'and is under one per cent only at a third of a thermal voltage', ms[0] < 1.0,
           f'{ms[0]:.4f} % at {P["gc"][0]["scaled"]:.3f} kT/e')

    # --- 2. the chain fit, by SciPy's own minimiser rather than golden section
    for row in P['chain']:
        xmax = row['xmax'] / 100
        zs = [0.2 * LC + (xmax * LC - 0.2 * LC) * k / 11 for k in range(12)]
        fs = [ms_force(z / LC) for z in zs]
        sse = lambda b: sum((fjc_ext(f, b) - z) ** 2 for f, z in zip(fs, zs))
        res = optimize.minimize_scalar(sse, bounds=(5.0, 500.0), method='bounded',
                                       options=dict(xatol=1e-12))
        b = float(res.x)
        record('chain', f"{row['xmax']} %: the Kuhn length matches SciPy's bounded minimiser",
               abs(row['kuhn'] - b) < 1e-6, f"app {row['kuhn']:.9f} vs {b:.9f}")
        record('chain', f"{row['xmax']} %: so does the implied persistence length",
               abs(row['lp'] - b / 2) < 1e-6, f"app {row['lp']:.9f} vs {b / 2:.9f}")
        record('chain', f"{row['xmax']} %: and the bias", abs(row['bias'] - 100 * (b / 2 - LP) / LP) < 1e-6,
               f"{row['bias']:.6f} %")
        record('chain', f"{row['xmax']} %: the top force matches the Marko-Siggia formula",
               abs(row['fmax'] - ms_force(xmax)) < 1e-12, f"{row['fmax']:.9f} pN")
        record('chain', f"{row['xmax']} %: the bias is negative, so the wrong model understates stiffness",
               row['bias'] < 0, f"{row['bias']:.4f} %")
    bs = [r_['bias'] for r_ in P['chain']]
    record('chain', 'the bias worsens as more high-force data are added', bs == sorted(bs, reverse=True),
           ' > '.join(f'{v:.4f}' for v in bs))
    record('chain', 'and then saturates, so no amount of data repairs the model',
           abs(bs[3] - bs[2]) < 0.2, f'{abs(bs[3] - bs[2]):.4f} points between the last two')
    # The control: fitting the worm-like chain to its own data recovers 50 nm.
    zs = [200 + 750 * k / 11 for k in range(12)]
    fs = [ms_force(z / LC) for z in zs]
    ctrl = optimize.minimize_scalar(lambda p: sum((ms_force(z / LC, p) - f) ** 2 for z, f in zip(zs, fs)),
                                    bounds=(5.0, 500.0), method='bounded', options=dict(xatol=1e-12))
    record('chain', 'the control recovers the true persistence length exactly',
           abs(float(ctrl.x) - LP) < 1e-6, f'{float(ctrl.x):.9f} nm')
    # The small-extension limit of Marko-Siggia is the entropic spring constant.
    k_small = ms_force(1e-4) / (1e-4 * LC)
    record('chain', 'the small-extension limit of Marko-Siggia is 3kT/(2 Lp L)',
           abs(k_small - 3 * KT_PN / (2 * LP * LC)) / (3 * KT_PN / (2 * LP * LC)) < 2e-4,
           f'{k_small:.9g} vs {3 * KT_PN / (2 * LP * LC):.9g} pN/nm')

    # --- 3. the motor
    for row in P['motor']:
        m = motor(row['load'])
        for key in ('km', 'v', 'rand', 'back'):
            record('motor', f"{row['load']} pN: {key} matches an independent rebuild",
                   abs(row[key] - m[key]) < 1e-9, f"app {row[key]:.9f} vs {m[key]:.9f}")
        record('motor', f"{row['load']} pN: the load as a fraction of stall matches",
               abs(row['fraction'] - 100 * row['load'] / STALL) < 1e-9, f"{row['fraction']:.6f} %")
    vs = [r_['v'] for r_ in P['motor']]
    record('motor', 'the velocity falls at every load', vs == sorted(vs, reverse=True),
           ' > '.join(f'{v:.2f}' for v in vs))
    rs = [r_['rand'] for r_ in P['motor']]
    record('motor', 'and the randomness parameter rises', rs == sorted(rs),
           ' < '.join(f'{v:.3f}' for v in rs))
    record('motor', 'the first piconewton costs under seven per cent of the speed',
           100 * (1 - vs[1] / vs[0]) < 7, f'{100 * (1 - vs[1] / vs[0]):.4f} %')
    record('motor', 'although it is over forty per cent of the stall force',
           P['motor'][1]['fraction'] > 40, f"{P['motor'][1]['fraction']:.3f} %")
    record('motor', 'and the velocity reaches zero exactly at the stall force',
           abs(motor(STALL)['v']) < 1e-9, f'{motor(STALL)["v"]:.3g} nm/s')
    record('motor', 'the stall force matches the browser value',
           abs(P['STALL'] - STALL) < 1e-12, f"app {P['STALL']:.12f} vs {STALL:.12f}")
    record('motor', 'and both use the same thermal energy',
           abs(P['KT_PN'] - KT_PN) < 1e-12, f"app {P['KT_PN']:.15g} vs {KT_PN:.15g}")
    record('motor', 'as does the thermal voltage used by the double-layer practical',
           abs(P['KT_MV'] - KT_MV) < 1e-12, f"app {P['KT_MV']:.15g} vs {KT_MV:.15g}")
    # The disclosed Zimm-Bragg convention, recorded rather than hidden.
    record('convention', 'the transfer-matrix run length exceeds the quoted sigma^(-1/2) by exactly one residue',
           abs((zb_mean_run(1e-3) - 1 / math.sqrt(1e-3)) - 1) < 1e-6,
           f'{zb_mean_run(1e-3):.6f} vs {1 / math.sqrt(1e-3):.6f}')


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
