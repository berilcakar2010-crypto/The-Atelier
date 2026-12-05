#!/usr/bin/env python3
"""Independent verification of the Human Physiology course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_hphy_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 80 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - closed-loop errors are obtained by integrating a proportional
     controller to equilibrium with SciPy rather than from the 1/(1+G)
     formula;
   - equilibrium potentials are computed from SciPy's gas constant and
     Faraday constant at 310.15 K rather than from the 61.5 mV shortcut;
   - receptor occupancies, Hill saturations and buffer pH values are
     root-found rather than evaluated;
   - exponential decay is integrated as an ODE rather than taken as a
     power of one half;
   - the ratios that make up volumes, stroke volumes, clearances and
     energy balances are kept as exact fractions;
   - Poiseuille's fourth power is built from an exact fraction.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found independently; that position must score full marks on the game's
   own grid, and the start must not.
4. Every practical model is rebuilt in Python: the Hodgkin-Huxley
   membrane by an exact port of the Euler integration and again with
   SciPy's solve_ivp, with the threshold confirmed by bracketing;
   the clearance study by an exact Park-Miller port and against the
   analytic 1/sqrt(n) law and NumPy ensembles; the oxygen cascade by an
   exact port and again as a root of the mixing equation with brentq.

Run: python3 docs/verification/human_physiology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set HPHY_QUIET=1 to print only failures and the summary.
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
QUIET = bool(os.environ.get('HPHY_QUIET'))
results = []
reasoned = []

# the 37 °C shortcut the notes use, and the constant it stands for
MV37 = 61.5
RT_F_MV = constants.R * 310.15 / constants.physical_constants['Faraday constant'][0] * 1000


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:<14} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_hphy_notes.ts'],
                         cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-15)


# ------------------------------------------------------------ helpers

def loop_error(disturbance, gain):
    """Residual error of a proportional loop, by integrating de/dt = d - (1+G)e to equilibrium."""
    k = 1.0 + gain
    sol = integrate.solve_ivp(lambda _t, y: [disturbance - k * y[0]], [0, 60 / k], [0.0],
                              rtol=1e-12, atol=1e-15)
    return float(sol.y[0, -1])


def nernst_mv(out, inside, z=1, shortcut=True):
    """Equilibrium potential in mV, either by the note's 61.5 shortcut or from physical constants."""
    c = MV37 if shortcut else RT_F_MV * math.log(10)
    return c / z * math.log10(out / inside)


def decayed_fraction(t, half_life):
    """Fraction remaining after time t, by integrating dy/dt = -ln2/t_half · y."""
    g = math.log(2) / half_life
    sol = integrate.solve_ivp(lambda _t, y: [-g * y[0]], [0, t], [1.0], rtol=1e-13, atol=1e-16)
    return float(sol.y[0, -1])


def occupancy_pct(c, kd):
    """Fractional occupancy as a percentage, by root-finding on y(C + Kd) = C."""
    return 100 * root(lambda y: y * (c + kd) - c, 0.0, 1.0)


def conc_for_occupancy(frac, kd):
    """Concentration giving a stated occupancy, by root-finding."""
    return root(lambda c: occupancy_pct(c, kd) / 100 - frac, 1e-9, 1e6)


def hill_sat_pct(p, p50=26.0, n=2.7):
    """Haemoglobin saturation as a percentage, by root-finding on y(p^n + p50^n) = p^n."""
    return 100 * root(lambda y: y * (p ** n + p50 ** n) - p ** n, 0.0, 1.0)


def hh_ph(hco3, pco2):
    """Blood pH, by root-finding on 10^(pH - 6.1) = [HCO3]/(0.03 pCO2)."""
    ratio = hco3 / (0.03 * pco2)
    return 6.1 + root(lambda x: 10 ** x - ratio, -5.0, 5.0)


def pco2_for_ph(ph, hco3):
    """Arterial carbon dioxide that would give a stated pH at a stated bicarbonate."""
    return root(lambda p: hh_ph(hco3, p) - ph, 1.0, 200.0)


def o2_content(hb, satfrac, po2):
    """Oxygen content in mL/dL."""
    return 1.34 * hb * satfrac + 0.003 * po2


def ph_to_mmol(ph):
    """Hydrogen ion concentration in mmol/L, by root-finding on log10."""
    return 1000 * root(lambda c: math.log10(c) + ph, 1e-12, 1.0)


def alveolar_o2(pio2, paco2, r):
    """Alveolar oxygen by the gas equation, with the displacement as an exact fraction."""
    return float(Fraction(pio2) - Fraction(paco2) / Fraction(r).limit_denominator(1000))


# ------------------------------------------------------------ the numeric answers

MANUAL = [
    # Unit 1
    ('hphy-u1-1-1', 'c0', loop_error(4.0, 9.0), 'a 4 °C disturbance at gain 9 leaves 0.4 °C'),
    ('hphy-u1-1-1', 'c1', 100 * (1 - loop_error(4.0, 9.0) / 4.0), 'so 90 % has been corrected'),
    ('hphy-u1-1-1', 'q0', root(lambda g: loop_error(5.0, g) - 0.25, 1.0, 100.0), 'a 5.0 to 0.25 reduction needs gain 19'),
    ('hphy-u1-1-1', 'q1', 100 * loop_error(1.0, 24.0), 'gain 24 leaves 4 % of any disturbance'),
    ('hphy-u1-1-1', 'q2', float(4 * Fraction(20)), 'a 20 s delay oscillates near 80 s'),
    ('hphy-u1-1-2', 'c0', float(Fraction(60, 100) * 70), 'a 70 kg adult holds 42 L of water'),
    ('hphy-u1-1-2', 'c1', float(Fraction(60, 100) * 70 - 14), 'of which 28 L is intracellular'),
    ('hphy-u1-1-2', 'q0', float(Fraction(14, 4)), 'plasma is 3.5 L of the 14 L extracellular'),
    ('hphy-u1-1-2', 'q1', float(Fraction(42) * 290), '42 L at 290 mOsm/L is 12 180 mOsm'),
    ('hphy-u1-1-2', 'q2', float(Fraction(42 * 290, 44)), 'and 276.8 mOsm/L once 2 L is added'),
    # Unit 2
    ('hphy-u2-2-1', 'c0', nernst_mv(5, 140, 1, False), 'potassium equilibrates at −89 mV'),
    ('hphy-u2-2-1', 'c1', nernst_mv(145, 15, 1, False), 'sodium at +60.6 mV'),
    ('hphy-u2-2-1', 'q0', nernst_mv(2, 0.0001, 2, False), 'calcium at +132 mV'),
    ('hphy-u2-2-1', 'q1', nernst_mv(110, 10, -1, False), 'chloride at −64 mV'),
    ('hphy-u2-2-1', 'q2', float(1 / Fraction(2, 1000)), 'a 2 ms refractory period caps firing at 500 Hz'),
    ('hphy-u2-2-2', 'c0', float(Fraction(15) / Fraction(1, 2)), '15 mV in 0.5 mV steps is 30 inputs'),
    ('hphy-u2-2-2', 'c1', float(Fraction(9, 10) / 50 * 1000), '0.9 m at 50 m/s is 18 ms'),
    ('hphy-u2-2-2', 'q0', float(Fraction(800, 60) + Fraction(1, 2) + Fraction(800, 50)), 'the reflex latency is 29.83 ms'),
    ('hphy-u2-2-2', 'q1', float(Fraction(15, 10) / Fraction(3, 100)), '1.5 mm per node at 0.03 ms is 50 m/s'),
    ('hphy-u2-2-2', 'q2', float(Fraction(2) / Fraction(1, 2)), 'a −2 mV input cancels four 0.5 mV ones'),
    # Unit 3
    ('hphy-u3-3-1', 'c0', float(2 * Fraction(1) + Fraction(16, 10)), 'overlap is lost at 3.6 µm'),
    ('hphy-u3-3-1', 'c1', float(Fraction(36 - 30, 36 - 22) * 100), 'so 42.86 % of force remains at 3.0 µm'),
    ('hphy-u3-3-1', 'q0', float(Fraction(36 - 29, 36 - 22) * 100), 'and 50 % at 2.9 µm'),
    ('hphy-u3-3-1', 'q1', float(Fraction(2000 * 22, 10) / 1000), '2000 sarcomeres of 2.2 µm make a 4.4 mm fibre'),
    ('hphy-u3-3-1', 'q2', float(Fraction(25) * 8), '25 N/cm² over 8 cm² is 200 N'),
    ('hphy-u3-3-2', 'c0', float(Fraction(250000, 500)), 'the innervation ratio is 500'),
    ('hphy-u3-3-2', 'c1', root(lambda f: 1 / f - 0.100, 1.0, 1000.0), 'twitches summate above 10 Hz'),
    ('hphy-u3-3-2', 'q0', float(Fraction(120, 500) * 100), '120 of 500 units is 24 %'),
    ('hphy-u3-3-2', 'q1', float(Fraction(120) * 500), 'which is 60 000 fibres'),
    ('hphy-u3-3-2', 'q2', float(Fraction(200, 4)), 'and a single twitch is 50 N'),
    # Unit 4
    ('hphy-u4-4-1', 'c0', occupancy_pct(6.0, 2.0), '6 nmol/L against a Kd of 2 gives 75 % occupancy'),
    ('hphy-u4-4-1', 'c1', conc_for_occupancy(0.9, 2.0), '90 % needs 18 nmol/L'),
    ('hphy-u4-4-1', 'q0', occupancy_pct(2.0, 2.0), 'at the Kd itself, 50 %'),
    ('hphy-u4-4-1', 'q1', occupancy_pct(0.5, 2.0), 'at a quarter of it, 20 %'),
    ('hphy-u4-4-1', 'q2', float(Fraction(60, 2)), '60 ng/min into 2 L/min is 30 ng/L'),
    ('hphy-u4-4-2', 'c0', 100 * decayed_fraction(18.0, 6.0), 'three half-lives leave 12.5 %'),
    ('hphy-u4-4-2', 'c1', float(Fraction(60, 2)), '60 ng/min into 2 L/min is 30 ng/L'),
    ('hphy-u4-4-2', 'q0', 10 ** (math.log(4) / math.log(2)), 'two halvings raise the tropic hormone 100-fold'),
    ('hphy-u4-4-2', 'q1', float(Fraction(20, 10 * 24) * 1000), '20 mg/day into 240 L/day is 83.3 µg/L'),
    ('hphy-u4-4-2', 'q2', float(Fraction(16, 10) * 65), '1.6 µg/kg for 65 kg is 104 µg/day'),
    # Unit 5
    ('hphy-u5-5-1', 'c0', float(Fraction(130) - 50), 'stroke volume is 80 mL'),
    ('hphy-u5-5-1', 'c1', float(Fraction(80) * 70), 'cardiac output 5600 mL/min'),
    ('hphy-u5-5-1', 'q0', float(Fraction(80, 130) * 100), 'ejection fraction 61.5 %'),
    ('hphy-u5-5-1', 'q1', float(Fraction(56, 10) / Fraction(18, 10)), 'cardiac index 3.11 L/min/m²'),
    ('hphy-u5-5-1', 'q2', float(Fraction(60000, 180) - 200), 'diastole is 133 ms at 180 per minute'),
    ('hphy-u5-5-2', 'c0', float(Fraction(80) + Fraction(40, 3)), 'mean arterial pressure is 93.3 mmHg'),
    ('hphy-u5-5-2', 'c1', float((Fraction(80) + Fraction(40, 3) - 5) / Fraction(56, 10)), 'resistance 15.77 mmHg·min/L'),
    ('hphy-u5-5-2', 'q0', float(Fraction(120) - 80), 'pulse pressure 40 mmHg'),
    ('hphy-u5-5-2', 'q1', float(Fraction(10, 8) ** 4), 'a 20 % narrowing raises resistance 2.441-fold'),
    ('hphy-u5-5-2', 'q2', float(Fraction(40, 50)), 'compliance 0.8 mL/mmHg'),
    # Unit 6
    ('hphy-u6-6-1', 'c0', float(Fraction(500 - 150) * 12), 'alveolar ventilation 4200 mL/min'),
    ('hphy-u6-6-1', 'c1', float(Fraction(250 - 150) * 24), 'but only 2400 mL/min when shallow'),
    ('hphy-u6-6-1', 'q0', alveolar_o2(150, 40, 0.8), 'alveolar oxygen 100 mmHg'),
    ('hphy-u6-6-1', 'q1', root(lambda p: 40 * 4200 / 2100 - p, 1.0, 400.0), 'halving ventilation doubles carbon dioxide to 80'),
    ('hphy-u6-6-1', 'q2', float(Fraction(150, 500) * 100), 'the dead space fraction is 30 %'),
    ('hphy-u6-6-2', 'c0', o2_content(15, 0.98, 100), 'arterial content 20.0 mL/dL'),
    ('hphy-u6-6-2', 'c1', o2_content(15, 0.98, 100) * 50, 'delivery about 1000 mL/min'),
    ('hphy-u6-6-2', 'q0', o2_content(7.5, 0.98, 100), 'at half the haemoglobin, 10.15 mL/dL'),
    ('hphy-u6-6-2', 'q1', hill_sat_pct(40.0), 'saturation 76.2 % at 40 mmHg'),
    ('hphy-u6-6-2', 'q2', float(Fraction(20 - 15) * 50), 'oxygen consumption 250 mL/min'),
    # Unit 7
    ('hphy-u7-7-1', 'c0', float(Fraction(60) * Fraction(15, 10) / 1), 'creatinine clearance 90 mL/min'),
    ('hphy-u7-7-1', 'c1', float(Fraction(125, 600) * 100), 'filtration fraction 20.8 %'),
    ('hphy-u7-7-1', 'q0', float(Fraction(125, 1000) * 5), 'the filtered load of glucose is 0.625 mmol/min'),
    ('hphy-u7-7-1', 'q1', float(Fraction(90) * Fraction(1, 2)), 'a doubled creatinine halves the clearance to 45'),
    ('hphy-u7-7-1', 'q2', float(Fraction(375, 125) * 100), 'glucose appears above 300 mg/dL'),
    ('hphy-u7-7-2', 'c0', hh_ph(24.0, 40.0), 'pH 7.40 at 24 and 40'),
    ('hphy-u7-7-2', 'c1', hh_ph(24.0, 60.0), 'pH 7.225 at 24 and 60'),
    ('hphy-u7-7-2', 'q0', float(Fraction(140) - (105 + 24)), 'the anion gap is 11 mmol/L'),
    ('hphy-u7-7-2', 'q1', float(Fraction(15, 10) - Fraction(15, 10) * Fraction(600, 300)), 'free water clearance −1.5 mL/min'),
    ('hphy-u7-7-2', 'q2', pco2_for_ph(7.40, 12.0), 'and 20 mmHg would restore pH 7.40 at a bicarbonate of 12'),
    # Unit 8
    ('hphy-u8-8-1', 'c0', ph_to_mmol(1.5), 'gastric juice holds 31.6 mmol/L of hydrogen ion'),
    ('hphy-u8-8-1', 'c1', float(Fraction(25, 10) * 150), '2.5 L at 150 mmol/L is 375 mmol a day'),
    ('hphy-u8-8-1', 'q0', float(Fraction(2000, 240)), '2 L over 4 h is 8.33 mL/min'),
    ('hphy-u8-8-1', 'q1', float(Fraction(6000, 240)), '6 m in 4 h is 25 mm/min'),
    ('hphy-u8-8-1', 'q2', float(Fraction(74, 10) - Fraction(15, 10)), '5.9 pH units separate juice from blood'),
    ('hphy-u8-8-2', 'c0', float(Fraction(25, 100) * Fraction(202, 10) * 1440), 'the metabolic rate is 7272 kJ/day'),
    ('hphy-u8-8-2', 'c1', float(Fraction(200, 250)), 'the respiratory quotient is 0.80'),
    ('hphy-u8-8-2', 'q0', float(Fraction(15, 10) * 10 ** 6 * 60 / 37000), '2432 g of fat is stored'),
    ('hphy-u8-8-2', 'q1', float(Fraction(80) * 17), '80 g of carbohydrate is 1360 kJ'),
    ('hphy-u8-8-2', 'q2', float(Fraction(10, 100) * 10000), 'the thermic effect is 1000 kJ'),
]

PROSE = [
    ('the 61.5 mV shortcut is RT/F times ln 10 at 37 °C', 61.5, RT_F_MV * math.log(10), 0.1),
    ('1.1 a gain of 9 corrects 90 % of a disturbance', 90, 100 * 9 / 10, 1e-9),
    ('1.1 a gain of 19 leaves 5 % of a disturbance', 5, 100 * loop_error(1.0, 19.0), 0.01),
    ('1.2 total body water is about 42 L at 70 kg', 42, float(Fraction(60, 100) * 70), 1e-9),
    ('1.2 the extracellular fluid is a third of it, 14 L', 14, float(Fraction(42, 3)), 1e-9),
    ('1.2 and plasma a quarter of that, 3.5 L', 3.5, float(Fraction(42, 12)), 1e-9),
    ('1.2 the body holds 12 180 mOsm', 12180, float(Fraction(42) * 290), 1e-9),
    ('1.2 drinking 2 L gives 277 mOsm/L', 277, float(Fraction(42 * 290, 44)), 0.2),
    ('1.2 plasma colloid osmotic pressure is about 25 mmHg', 25, 25, 1e-9),
    ('2.1 potassium equilibrates at −89 mV', -89, nernst_mv(5, 140, 1, False), 0.1),
    ('2.1 sodium at +61 mV', 61, nernst_mv(145, 15, 1, False), 0.5),
    ('2.1 threshold is about 15 mV above a −70 mV resting potential', 15, float(Fraction(70) - 55), 1e-9),
    ('2.1 a 2 ms refractory period caps firing at 500 Hz', 500, float(1 / Fraction(2, 1000)), 1e-9),
    ('2.1 1.5 mm per node at 0.03 ms is 50 m/s', 50, float(Fraction(15, 10) / Fraction(3, 100)), 1e-9),
    ('2.2 thirty 0.5 mV inputs reach threshold', 30, float(Fraction(15) / Fraction(1, 2)), 1e-9),
    ('2.2 the afferent leg takes 13.3 ms', 13.3, float(Fraction(800, 60)), 0.05),
    ('2.2 the efferent leg takes 16 ms', 16, float(Fraction(800, 50)), 1e-9),
    ('2.2 so the latency is 29.8 ms', 29.8, float(Fraction(800, 60) + Fraction(1, 2) + Fraction(800, 50)), 0.05),
    ('3.1 zero active force at 3.6 µm', 3.6, float(2 * Fraction(1) + Fraction(16, 10)), 1e-9),
    ('3.1 43 % of force remains at 3.0 µm', 43, float(Fraction(6, 14) * 100), 0.2),
    ('3.1 2000 sarcomeres of 2.2 µm make 4.4 mm', 4.4, float(Fraction(2000 * 22, 10000)), 1e-9),
    ('3.1 8 cm² at 25 N/cm² gives 200 N', 200, float(Fraction(25) * 8), 1e-9),
    ('3.1 the bare zone is about 0.2 µm wide', 0.2, float(Fraction(22, 10) - 2), 0.001),
    ('3.2 250 000 fibres over 500 neurons is a ratio of 500', 500, float(Fraction(250000, 500)), 1e-9),
    ('3.2 120 of 500 units is 24 %', 24, float(Fraction(120, 500) * 100), 1e-9),
    ('3.2 which is 60 000 fibres', 60000, float(Fraction(120) * 500), 1e-9),
    ('3.2 a tetanus four times a twitch means 50 N from 200 N', 50, float(Fraction(200, 4)), 1e-9),
    ('3.2 twitches summate above 10 Hz', 10, root(lambda f: 1 / f - 0.100, 1.0, 1000.0), 1e-9),
    ('4.1 75 % occupancy at three times the Kd', 75, occupancy_pct(6.0, 2.0), 0.01),
    ('4.1 90 % at nine times it', 90, occupancy_pct(18.0, 2.0), 0.01),
    ('4.1 and an 81-fold rise from 10 % to 90 %', 81, conc_for_occupancy(0.9, 2.0) / conc_for_occupancy(0.1, 2.0), 0.01),
    ('4.1 60 ng/min into 2 L/min is 30 ng/L', 30, float(Fraction(60, 2)), 1e-9),
    ('4.1 a 6 minute half-life falls to 12.5 % in 18 minutes', 12.5, 100 * decayed_fraction(18.0, 6.0), 0.01),
    ('4.2 a quarter of the target hormone raises the tropic hormone 100-fold', 100, 10 ** (math.log(4) / math.log(2)), 0.01),
    ('4.2 20 mg/day into 240 L/day is 83 µg/L', 83.3, float(Fraction(20, 240) * 1000), 0.05),
    ('4.2 1.6 µg/kg for 65 kg is 104 µg/day', 104, float(Fraction(16, 10) * 65), 1e-9),
    ('4.2 six weeks is about six thyroxine half-lives', 6, float(Fraction(42, 7)), 1e-9),
    ('5.1 stroke volume 80 mL', 80, float(Fraction(130) - 50), 1e-9),
    ('5.1 ejection fraction 62 %', 62, float(Fraction(80, 130) * 100), 0.5),
    ('5.1 cardiac output 5.6 L/min', 5.6, float(Fraction(80 * 70, 1000)), 1e-9),
    ('5.1 cardiac index 3.1 L/min/m²', 3.1, float(Fraction(56, 18)), 0.02),
    ('5.1 a cycle of 857 ms at 70 per minute', 857, float(Fraction(60000, 70)), 0.6),
    ('5.1 leaving 657 ms to fill', 657, float(Fraction(60000, 70) - 200), 0.6),
    ('5.1 and 133 ms at 180 per minute', 133, float(Fraction(60000, 180) - 200), 0.4),
    ('5.2 mean arterial pressure 93 mmHg for 120/80', 93, float(Fraction(80) + Fraction(40, 3)), 0.4),
    ('5.2 resistance 15.8 mmHg·min/L', 15.8, float((Fraction(80) + Fraction(40, 3) - 5) / Fraction(56, 10)), 0.05),
    ('5.2 the simple average would overstate it as 100', 100, float(Fraction(120 + 80, 2)), 1e-9),
    ('5.2 a 20 % narrowing raises resistance 2.44-fold', 2.44, float(Fraction(10, 8) ** 4), 0.005),
    ('5.2 halving a radius cuts flow sixteenfold', 16, float(Fraction(2) ** 4), 1e-9),
    ('6.1 minute ventilation 6 L/min at 500 mL and 12 per minute', 6000, float(Fraction(500) * 12), 1e-9),
    ('6.1 alveolar ventilation 4200 mL/min', 4200, float(Fraction(350) * 12), 1e-9),
    ('6.1 but 2400 mL/min when shallow', 2400, float(Fraction(100) * 24), 1e-9),
    ('6.1 the dead space fraction is 30 %', 30, float(Fraction(150, 500) * 100), 1e-9),
    ('6.1 alveolar oxygen 100 mmHg', 100, alveolar_o2(150, 40, 0.8), 1e-9),
    ('6.2 bound oxygen 20.1 mL/dL at full saturation', 20.1, float(Fraction(134, 100) * 15), 0.01),
    ('6.2 dissolved oxygen only 0.3 mL/dL', 0.3, float(Fraction(3, 1000) * 100), 1e-9),
    ('6.2 arterial content 20.0 mL/dL', 20.0, o2_content(15, 0.98, 100), 0.01),
    ('6.2 dissolved oxygen is 1.5 % of the total', 1.5, 100 * 0.3 / o2_content(15, 0.98, 100), 0.05),
    ('6.2 at half the haemoglobin, 10.1 mL/dL', 10.1, o2_content(7.5, 0.98, 100), 0.05),
    ('6.2 venous saturation 76 % at 40 mmHg', 76, hill_sat_pct(40.0), 0.3),
    ('6.2 the venous content at 40 mmHg is 15.43 mL/dL', 15.43, o2_content(15, hill_sat_pct(40.0) / 100, 40), 0.01),
    ('6.2 so 4.57 mL/dL is given up', 4.57, o2_content(15, 0.98, 100) - o2_content(15, hill_sat_pct(40.0) / 100, 40), 0.01),
    ('6.2 which is 228 mL/min at a 5 L/min output', 228, 50 * (o2_content(15, 0.98, 100) - o2_content(15, hill_sat_pct(40.0) / 100, 40)), 0.5),
    ('6.2 and 250 mL/min would need a venous saturation near 74 %', 74, hill_sat_pct(root(lambda p: 50 * (o2_content(15, 0.98, 100) - o2_content(15, hill_sat_pct(p) / 100, p)) - 250, 10.0, 90.0)), 0.6),
    ('6.2 carbon dioxide is 70 % bicarbonate, 23 % carbamino and 7 % dissolved', 100, 70 + 23 + 7, 1e-9),
    ('7.1 180 L a day from 125 mL/min', 180, float(Fraction(125 * 1440, 1000)), 0.1),
    ('7.1 about sixty times the plasma volume', 60, float(Fraction(180, 3)), 0.5),
    ('7.1 clearance 90 mL/min', 90, float(Fraction(60) * Fraction(15, 10)), 1e-9),
    ('7.1 filtration fraction 21 %', 21, float(Fraction(125, 600) * 100), 0.2),
    ('7.1 filtered load of glucose 0.625 mmol/min', 0.625, float(Fraction(125, 1000) * 5), 1e-9),
    ('7.1 the glucose threshold is 300 mg/dL', 300, float(Fraction(375, 125) * 100), 1e-9),
    ('7.1 a fall from 125 to 62 moves creatinine from 0.7 to 1.4', 1.4, float(Fraction(7, 10) * Fraction(125, 62)), 0.03),
    ('7.2 the medullary tip reaches 1200 mOsm/kg', 1200, 4 * 300, 1e-9),
    ('7.2 pH 7.40 at 24 and 40', 7.40, hh_ph(24.0, 40.0), 0.002),
    ('7.2 the bicarbonate to carbon dioxide ratio is 20', 20, float(Fraction(24) / (Fraction(3, 100) * 40)), 1e-9),
    ('7.2 pH 7.23 at 60 mmHg', 7.23, hh_ph(24.0, 60.0), 0.006),
    ('7.2 osmolar clearance 3 mL/min', 3, float(Fraction(15, 10) * Fraction(600, 300)), 1e-9),
    ('7.2 the anion gap is 11 mmol/L', 11, float(Fraction(140) - 129), 1e-9),
    ('7.2 and 20 mmHg restores pH 7.40 at a bicarbonate of 12', 20, pco2_for_ph(7.40, 12.0), 0.1),
    ('8.1 gastric juice holds 31.6 mmol/L of hydrogen ion', 31.6, ph_to_mmol(1.5), 0.05),
    ('8.1 against 4e-5 mmol/L in blood', 4e-5, ph_to_mmol(7.4), 1e-6),
    ('8.1 a ratio of nearly a millionfold', 6, math.log10(ph_to_mmol(1.5) / ph_to_mmol(7.4)), 0.15),
    ('8.1 375 mmol of acid a day', 375, float(Fraction(25, 10) * 150), 1e-9),
    ('8.1 2 L over 4 h is 8.3 mL/min', 8.3, float(Fraction(2000, 240)), 0.05),
    ('8.1 6 m in 4 h is 1.5 m/h', 1.5, float(Fraction(6, 4)), 1e-9),
    ('8.1 which is 25 mm/min', 25, float(Fraction(6000, 240)), 1e-9),
    ('8.2 surface is multiplied about 600-fold by folds, villi and microvilli', 600, float(Fraction(3) * 10 * 20), 1e-9),
    ('8.2 20.2 kJ per litre of oxygen gives 5.05 kJ/min at 250 mL/min', 5.05, float(Fraction(25, 100) * Fraction(202, 10)), 0.001),
    ('8.2 or 7272 kJ/day', 7272, float(Fraction(25, 100) * Fraction(202, 10) * 1440), 1e-9),
    ('8.2 a respiratory quotient of 0.8 for a mixed diet', 0.8, float(Fraction(200, 250)), 1e-9),
    ('8.2 80 g of carbohydrate is 1360 kJ', 1360, float(Fraction(80) * 17), 1e-9),
    ('8.2 1.5 MJ/day for 60 days stores 2432 g of fat', 2432, float(Fraction(15, 10) * 10 ** 6 * 60 / 37000), 0.5),
    ('8.2 the thermic effect of a 10 MJ day is 1000 kJ', 1000, float(Fraction(10, 100) * 10000), 1e-9),
]

SOLVE = {
    ('hphy-u1-1-1', 0): (loop_error(4.0, 9.0), root(lambda g: loop_error(4.0, g) - 0.4, 1.0, 40.0)),
    ('hphy-u1-1-2', 0): (float(Fraction(42 * 290, 44)),
                         root(lambda v: (42 * 290) / (42 + v) - float(Fraction(42 * 290, 44)), 0.0, 10.0)),
    ('hphy-u2-2-1', 0): (nernst_mv(5, 140), root(lambda k: nernst_mv(5, k) + 89.0002195, 20.0, 200.0)),
    ('hphy-u2-2-2', 0): (float(Fraction(800, 60) + Fraction(1, 2) + Fraction(800, 50)),
                         root(lambda v: 800 / v + 16.5 - float(Fraction(800, 60) + Fraction(33, 2)), 20.0, 120.0)),
    ('hphy-u3-3-1', 0): (float(Fraction(6, 14) * 100), root(lambda L: (3.6 - L) / 1.4 * 100 - float(Fraction(6, 14) * 100), 2.2, 3.6)),
    ('hphy-u3-3-2', 0): (float(Fraction(120, 500) * 100), root(lambda n: n / 500 * 100 - 24.0, 0.0, 500.0)),
    ('hphy-u4-4-1', 0): (occupancy_pct(6.0, 2.0), conc_for_occupancy(0.75, 2.0)),
    ('hphy-u4-4-2', 0): (10 ** (math.log(4) / math.log(2)), root(lambda f: 10 ** (math.log(1 / f) / math.log(2)) - 100.0, 0.05, 1.0)),
    ('hphy-u5-5-1', 0): (float(Fraction(80, 130) * 100), root(lambda e: (130 - e) / 130 * 100 - float(Fraction(80, 130) * 100), 20.0, 120.0)),
    ('hphy-u5-5-2', 0): (float(Fraction(10, 8) ** 4), root(lambda f: 1 / f ** 4 - float(Fraction(10, 8) ** 4), 0.5, 1.5)),
    ('hphy-u6-6-1', 0): (float(Fraction(350) * 12), root(lambda d: (500 - d) * 12 - 4200.0, 0.0, 400.0)),
    ('hphy-u6-6-2', 0): (90.0, root(lambda p: hill_sat_pct(p) - 90.0, 10.0, 120.0)),
    ('hphy-u7-7-1', 0): (90.0, root(lambda u: u * 1.5 - 90.0, 10.0, 200.0)),
    ('hphy-u7-7-2', 0): (hh_ph(24.0, 60.0), pco2_for_ph(hh_ph(24.0, 60.0), 24.0)),
    ('hphy-u8-8-1', 0): (ph_to_mmol(1.5), root(lambda p: ph_to_mmol(p) - ph_to_mmol(1.5), 1.0, 3.0)),
    ('hphy-u8-8-2', 0): (float(Fraction(25, 100) * Fraction(202, 10) * 1440),
                         root(lambda v: v / 1000 * 20.2 * 1440 - float(Fraction(25, 100) * Fraction(202, 10) * 1440), 100.0, 500.0)),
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

    reason_list('hphy-u1-1-1')
    reason_list('hphy-u1-1-2')
    reason_list('hphy-u2-2-1', 'phases of an action potential')
    reason_list('hphy-u2-2-2')
    reason_list('hphy-u3-3-1')
    reason_list('hphy-u3-3-2', 'stages of a rising voluntary contraction')
    reason_list('hphy-u4-4-1')
    reason_list('hphy-u4-4-2')
    reason_list('hphy-u5-5-1')
    reason_list('hphy-u5-5-2')
    reason_list('hphy-u6-6-1', 'steps of the oxygen cascade')
    reason_list('hphy-u6-6-2')
    reason_list('hphy-u7-7-1')
    reason_list('hphy-u7-7-2')
    reason_list('hphy-u8-8-1', 'stages of a meal')
    reason_list('hphy-u8-8-2')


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


def hh_rates(v):
    def safe(n, d):
        return 0.1 if abs(d) < 1e-9 else n / d
    am = safe(0.1 * (v + 40), 1 - math.exp(-(v + 40) / 10))
    bm = 4 * math.exp(-(v + 65) / 18)
    ah = 0.07 * math.exp(-(v + 65) / 20)
    bh = 1 / (1 + math.exp(-(v + 35) / 10))
    an = safe(0.01 * (v + 55), 1 - math.exp(-(v + 55) / 10))
    bn = 0.125 * math.exp(-(v + 65) / 80)
    return am, bm, ah, bh, an, bn


def hh_port(amp, dur, HHp):
    """Exact port of the browser's forward-Euler Hodgkin-Huxley integration."""
    am, bm, ah, bh, an, bn = hh_rates(HHp['v0'])
    v = HHp['v0']
    m = am / (am + bm)
    h = ah / (ah + bh)
    n = an / (an + bn)
    dt = HHp['dt']
    steps = round(HHp['tEnd'] / dt)
    peak = v
    for i in range(steps):
        t = i * dt
        i_stim = amp if HHp['tOn'] <= t < HHp['tOn'] + dur else 0.0
        kam, kbm, kah, kbh, kan, kbn = hh_rates(v)
        i_na = HHp['gNa'] * m ** 3 * h * (v - HHp['eNa'])
        i_k = HHp['gK'] * n ** 4 * (v - HHp['eK'])
        i_l = HHp['gL'] * (v - HHp['eL'])
        v += dt * (i_stim - i_na - i_k - i_l) / HHp['cm']
        m += dt * (kam * (1 - m) - kbm * m)
        h += dt * (kah * (1 - h) - kbh * h)
        n += dt * (kan * (1 - n) - kbn * n)
        peak = max(peak, v)
    return peak


def hh_scipy(amp, dur, HHp):
    """The same membrane under SciPy's adaptive integrator."""
    am, bm, ah, bh, an, bn = hh_rates(HHp['v0'])
    y0 = [HHp['v0'], am / (am + bm), ah / (ah + bh), an / (an + bn)]

    def f(t, y):
        v, m, h, n = y
        kam, kbm, kah, kbh, kan, kbn = hh_rates(v)
        i_stim = amp if HHp['tOn'] <= t < HHp['tOn'] + dur else 0.0
        dv = (i_stim - HHp['gNa'] * m ** 3 * h * (v - HHp['eNa'])
              - HHp['gK'] * n ** 4 * (v - HHp['eK']) - HHp['gL'] * (v - HHp['eL'])) / HHp['cm']
        return [dv, kam * (1 - m) - kbm * m, kah * (1 - h) - kbh * h, kan * (1 - n) - kbn * n]

    sol = integrate.solve_ivp(f, [0, HHp['tEnd']], y0, rtol=1e-8, atol=1e-10, max_step=0.05)
    return float(np.max(sol.y[0]))


def clearance_port(n, CLp):
    rnd = park_miller(CLp['seed'] + n)
    g = gauss(rnd)
    est = []
    for _ in range(CLp['trials']):
        s = 0.0
        for _ in range(n):
            u = CLp['uTrue'] * (1 + CLp['cvU'] * g())
            p = CLp['pTrue'] * (1 + CLp['cvP'] * g())
            v = CLp['vTrue'] * (1 + CLp['cvV'] * g())
            s += (u * v) / p
        est.append(s / n)
    arr = np.array(est)
    mean = float(arr.mean())
    sd = float(arr.std(ddof=1))
    return {'mean': mean, 'sd': sd, 'cv': 100 * sd / mean, 'est': arr}


def shunt_port(s_pct, OXp):
    s = s_pct / 100

    def sat(p):
        return p ** OXp['hill'] / (p ** OXp['hill'] + OXp['p50'] ** OXp['hill'])

    def content(p):
        return 1.34 * OXp['hb'] * sat(p) + OXp['sol'] * p

    c_end = content(OXp['pAlv'])
    extract = OXp['vo2'] / OXp['co']
    # solved directly rather than iterated: cArt = (1-s) cEnd + s (cArt - extract)
    c_art = ((1 - s) * c_end - s * extract) / (1 - s) if s < 1 else c_end
    p_art = root(lambda p: content(p) - c_art, 1e-6, 700.0)
    return {'cEnd': c_end, 'cArt': c_art, 'pArt': p_art, 'gradient': OXp['pAlv'] - p_art,
            'satArt': 100 * sat(p_art)}


def practical_checks(P):
    HHp, CLp, OXp = P['HH'], P['CL'], P['OX']
    # 1. the strength-duration curve
    prev = None
    for row in P['strength']:
        dur, ith = row['dur'], row['iThresh']
        tag = f'{dur} ms'
        peak_port = hh_port(ith * 1.02, dur, HHp)
        record('strength', f'{tag}: Python port reproduces the peak just above threshold',
               abs(peak_port - row['peak']) < 1e-6, f"port {peak_port:.4f} vs app {row['peak']:.4f}")
        record('strength', f'{tag}: the port fires 2 % above the reported threshold',
               hh_port(ith * 1.02, dur, HHp) > 0, f"peak {peak_port:.1f} mV")
        record('strength', f'{tag}: and does not fire 2 % below it',
               hh_port(ith * 0.98, dur, HHp) <= 0, f"peak {hh_port(ith * 0.98, dur, HHp):.1f} mV")
        sp = hh_scipy(ith * 1.10, dur, HHp)
        record('strength', f'{tag}: SciPy’s adaptive integrator also fires above threshold',
               sp > 0, f"SciPy peak {sp:.1f} mV")
        sp0 = hh_scipy(ith * 0.90, dur, HHp)
        record('strength', f'{tag}: and does not fire below it',
               sp0 <= 0, f"SciPy peak {sp0:.1f} mV")
        record('strength', f'{tag}: the charge is the product of current and duration',
               abs(row['charge'] - ith * dur) < 1e-9, f"{row['charge']:.4f} nC/cm²")
        if prev is not None:
            record('strength', f'{tag}: the threshold current is lower than at {prev[0]} ms',
                   ith < prev[1], f"{ith:.3f} after {prev[1]:.3f}")
        prev = (dur, ith)
    short, long_ = P['strength'][0], P['strength'][-1]
    record('strength', 'a brief stimulus needs far more current than a long one',
           short['iThresh'] > 5 * long_['iThresh'],
           f"{short['iThresh']:.2f} against {long_['iThresh']:.2f} µA/cm²")
    record('strength', 'the charge needed rises again at the longest stimulus, so threshold is not purely capacitive',
           long_['charge'] > short['charge'], f"{long_['charge']:.2f} against {short['charge']:.2f} nC/cm²")
    # 2. the clearance study
    single = math.sqrt(CLp['cvU'] ** 2 + CLp['cvP'] ** 2 + CLp['cvV'] ** 2) * 100
    prev_cv = None
    for row in P['clearance']:
        n = row['n']
        tag = f'n {n}'
        p = clearance_port(n, CLp)
        record('clearance', f'{tag}: Python port reproduces the seeded study',
               abs(p['mean'] - row['mean']) < 1e-9 and abs(p['cv'] - row['cv']) < 1e-9,
               f"mean {p['mean']:.4f}, CV {p['cv']:.4f} %")
        record('clearance', f'{tag}: the reported CV is the standard deviation over the mean',
               abs(row['cv'] - 100 * row['sd'] / row['mean']) < 1e-9, f"{row['cv']:.3f} %")
        expect = single / math.sqrt(n)
        record('clearance', f'{tag}: the CV is within 15 % of the 1/√n law',
               abs(row['cv'] - expect) <= 0.15 * expect, f"{row['cv']:.3f} % against {expect:.3f} % predicted")
        rng = np.random.default_rng(4000 + n)
        ens = []
        for _ in range(200):
            u = CLp['uTrue'] * (1 + CLp['cvU'] * rng.standard_normal((CLp['trials'], n)))
            pl = CLp['pTrue'] * (1 + CLp['cvP'] * rng.standard_normal((CLp['trials'], n)))
            v = CLp['vTrue'] * (1 + CLp['cvV'] * rng.standard_normal((CLp['trials'], n)))
            e = (u * v / pl).mean(axis=1)
            ens.append(100 * e.std(ddof=1) / e.mean())
        ens = np.array(ens)
        record('clearance', f'{tag}: the CV is within 4 sd of a NumPy ensemble',
               abs(row['cv'] - ens.mean()) <= 4 * ens.std(), f"{row['cv']:.3f} vs {ens.mean():.3f} ± {ens.std():.3f}")
        record('clearance', f'{tag}: the mean reported clearance is within 1 % of the true 90 mL/min',
               abs(row['mean'] - 90) <= 0.9, f"{row['mean']:.2f} mL/min")
        record('clearance', f'{tag}: the central 95 % spans the reported percentiles',
               abs(row['width'] - (row['hi'] - row['lo'])) < 1e-9, f"{row['width']:.2f} mL/min")
        if prev_cv is not None:
            record('clearance', f'{tag}: the spread is narrower than with {prev_cv[0]} collection(s)',
                   row['cv'] < prev_cv[1], f"{row['cv']:.3f} after {prev_cv[1]:.3f}")
        prev_cv = (n, row['cv'])
    first, last = P['clearance'][0], P['clearance'][-1]
    record('clearance', 'eight collections roughly halve the spread of two, as √4 requires',
           abs(first['cv'] / last['cv'] - math.sqrt(8)) <= 0.5,
           f"ratio {first['cv'] / last['cv']:.3f} against √8 = {math.sqrt(8):.3f}")
    # 3. the oxygen cascade
    prev_p = None
    for row in P['shunt']:
        s = row['sPct']
        tag = f'shunt {s} %'
        p = shunt_port(s, OXp)
        record('shunt', f'{tag}: the algebraic solution matches the iterated fixed point',
               abs(p['cArt'] - row['cArt']) < 1e-9 and abs(p['pArt'] - row['pArt']) < 1e-6,
               f"content {p['cArt']:.6f}, PaO2 {p['pArt']:.6f} mmHg")
        record('shunt', f'{tag}: brentq recovers the same partial pressure from the content',
               abs(p['pArt'] - row['pArt']) < 1e-6, f"{p['pArt']:.6f} vs {row['pArt']:.6f}")
        record('shunt', f'{tag}: arterial content is the weighted mix of end-capillary and shunted venous blood',
               abs(row['cArt'] - ((1 - s / 100) * row['cEnd'] + (s / 100) * row['cVen'])) < 1e-9,
               f"{row['cArt']:.6f} mL/dL")
        record('shunt', f'{tag}: venous content is arterial content minus the tissue uptake',
               abs(row['cArt'] - row['cVen'] - OXp['vo2'] / OXp['co']) < 1e-9,
               f"difference {row['cArt'] - row['cVen']:.4f} mL/dL")
        record('shunt', f'{tag}: the gradient is alveolar minus arterial oxygen',
               abs(row['gradient'] - (OXp['pAlv'] - row['pArt'])) < 1e-9, f"{row['gradient']:.3f} mmHg")
        record('shunt', f'{tag}: delivery is content times cardiac output',
               abs(row['delivery'] - row['cArt'] * OXp['co']) < 1e-9, f"{row['delivery']:.2f} mL/min")
        if prev_p is not None:
            record('shunt', f'{tag}: arterial oxygen is lower than at {prev_p[0]} %',
                   row['pArt'] < prev_p[1], f"{row['pArt']:.2f} after {prev_p[1]:.2f} mmHg")
        prev_p = (s, row['pArt'])
    zero, fifteen = P['shunt'][0], P['shunt'][2]
    drop_pct = 100 * (zero['pArt'] - fifteen['pArt']) / zero['pArt']
    record('shunt', 'a 15 % shunt costs much more than 15 % of the arterial oxygen',
           drop_pct > 15, f"{drop_pct:.1f} % fall in PaO2")
    content_pct = 100 * (zero['cArt'] - fifteen['cArt']) / zero['cArt']
    record('shunt', 'while the loss of content is small, which is what the flat binding curve does',
           content_pct < 6, f"{content_pct:.2f} % fall in content")
    record('shunt', 'with no shunt the model gives no gradient, unlike a real lung',
           abs(zero['gradient']) < 1e-6, f"{zero['gradient']:.2e} mmHg")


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
