#!/usr/bin/env python3
"""Independent verification of the Thermodynamics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_thermo_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 75 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - work as the integral of P dV (SciPy quad), not the closed forms;
   - adiabats by integrating n C_V dT = −P dV with solve_ivp, so that
     T V^(γ−1) = const and the Otto and Brayton efficiencies are found by
     running the cycles state by state, not by formula;
   - entropy as the integral of δQ_rev/T along an explicit path;
   - Maxwell relations and the energy equation from SymPy derivatives of a
     Helmholtz free energy;
   - the Curzon–Ahlborn efficiency by numerically maximising the power of
     an engine with finite heat conductances;
   - vapour pressures by integrating dP/dT = LP/(RT²) with solve_ivp, and
     the latent heat from two points by a least-squares line;
   - the lever rule by solving the mass balance as a linear system.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value:
   the reservoir ladder (with its 1/N limit), the Carnot cycle (integrated
   with SciPy rather than the trapezoid rule), and the seeded vapour-pressure
   fit (with NumPy's polyfit).

Run: python3 docs/verification/thermodynamics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set THERMO_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
import sympy as sp
from scipy import integrate, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('THERMO_QUIET'))
results = []
reasoned = []

R = 8.314
CW = 4186.0
LF = 3.34e5
LVKG = 2.26e6
LV = 40700.0


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_thermo_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


def quad(f, a, b):
    return integrate.quad(f, a, b, limit=200, epsabs=1e-12, epsrel=1e-12)[0]


# ------------------------------------------------------------ physics by integration

def work_iso(n, T, V1, V2):
    """∫P dV along an isotherm."""
    return quad(lambda V: n * R * T / V, V1, V2)


def adiabat_T(n, Cv, T0, V0, V1):
    """Temperature after a reversible adiabatic volume change, from n C_V dT = −P dV."""
    sol = integrate.solve_ivp(lambda V, T: [-(n * R * T[0] / V) / (n * Cv)], (V0, V1), [T0], rtol=1e-12, atol=1e-12)
    return sol.y[0, -1]


def adiabat_V(n, Cv, T0, V0, T1):
    """Volume at which a reversible adiabat from (T0, V0) reaches T1."""
    return root(lambda V: adiabat_T(n, Cv, T0, V0, V) - T1, V0 * 1e-3, V0 * 1e3)


def dS_heat(C, T1, T2):
    """∫C dT/T."""
    return quad(lambda T: C / T, T1, T2)


def dS_gas(n, Cv, T1, T2, V1, V2):
    """Entropy along (heat at constant V) then (isothermal volume change): ∫δQ/T on each leg."""
    return quad(lambda T: n * Cv / T, T1, T2) + quad(lambda V: (n * R * T2 / V) / T2, V1, V2)


def mixing_entropy(moles):
    """Each gas expands isothermally from its own volume into the total volume."""
    N = sum(moles)
    return sum(quad(lambda V, ni=ni: ni * R / V, ni / N, 1.0) for ni in moles)


def otto_eff(r, g=1.4):
    Cv = R / (g - 1)
    T1, V1 = 300.0, 1.0
    T2 = adiabat_T(1, Cv, T1, V1, V1 / r)
    T3 = T2 + 1000.0
    T4 = adiabat_T(1, Cv, T3, V1 / r, V1)
    qin = Cv * (T3 - T2)
    qout = Cv * (T4 - T1)
    return 1 - qout / qin


def brayton_eff(rp, g=1.4):
    Cv = R / (g - 1)
    Cp = Cv + R
    P1, T1 = 1e5, 300.0
    V1 = R * T1 / P1
    # Adiabatic compression to P2 = rp·P1: find V with P = RT/V.
    V2 = root(lambda V: R * adiabat_T(1, Cv, T1, V1, V) / V - rp * P1, V1 / 1e3, V1)
    T2 = adiabat_T(1, Cv, T1, V1, V2)
    T3 = T2 + 800.0
    V3 = R * T3 / (rp * P1)
    V4 = root(lambda V: R * adiabat_T(1, Cv, T3, V3, V) / V - P1, V3, V3 * 1e3)
    T4 = adiabat_T(1, Cv, T3, V3, V4)
    return 1 - Cp * (T4 - T1) / (Cp * (T3 - T2))


def curzon_ahlborn(Th, Tc):
    """Efficiency at maximum power of an endoreversible engine with equal hot and cold conductances.

    The working fluid absorbs q = Th − Ti at Ti and rejects q·Tj/Ti at Tj; the
    cold conductance carries that heat, Tj − Tc = q·Tj/Ti. The power is
    maximised numerically over Ti; the closed form is not used.
    """
    def power(Ti):
        q = Th - Ti
        Tj = Tc / (1 - q / Ti)
        if not (Tc < Tj < Ti):
            return -1e9
        return q - q * Tj / Ti
    grid = np.linspace(Tc + 1e-6, Th - 1e-6, 20001)
    k = int(np.argmax([power(t) for t in grid]))
    res = optimize.minimize_scalar(lambda Ti: -power(Ti), bounds=(grid[max(k - 1, 0)], grid[min(k + 1, len(grid) - 1)]), method='bounded', options={'xatol': 1e-12})
    Ti = res.x
    Tj = Tc / (1 - (Th - Ti) / Ti)
    return 1 - Tj / Ti


def vapour_P(T, P0=101325.0, T0=373.15, L=LV):
    sol = integrate.solve_ivp(lambda t, p: [L * p[0] / (R * t * t)], (T0, T), [P0], rtol=1e-12, atol=1e-9)
    return sol.y[0, -1]


def lever(z, a, b):
    """Solve n_a + n_b = 1, a n_a + b n_b = z for the fraction in phase b."""
    M = np.array([[1.0, 1.0], [a, b]])
    return np.linalg.solve(M, [1.0, z])[1]


# SymPy: Helmholtz free energies
Ts, Vs, ns, a_, b_ = sp.symbols('T V n a b', positive=True)
F_ideal = -ns * R * Ts * (sp.log(Vs / ns) + sp.Rational(3, 2) * sp.log(Ts))
S_ideal = -sp.diff(F_ideal, Ts)
P_ideal = -sp.diff(F_ideal, Vs)
F_vdw = -ns * R * Ts * (sp.log((Vs - ns * b_) / ns) + sp.Rational(3, 2) * sp.log(Ts)) - a_ * ns ** 2 / Vs
U_vdw = sp.simplify(F_vdw - Ts * sp.diff(F_vdw, Ts))
internal_vdw = sp.diff(U_vdw, Vs)


def ideal_dSdV(n, V):
    return float(sp.diff(S_ideal, Vs).subs({ns: n, Vs: V, Ts: 300}))


def vdw_internal(a, Vm):
    return float(internal_vdw.subs({a_: a, b_: 4e-5, ns: 1, Vs: Vm, Ts: 300}))


def gibbs_change_ideal(n, T, P1, P2):
    """∫V dP at constant T."""
    return quad(lambda P: n * R * T / P, P1, P2)


def lake_example():
    m, T1, T2 = 0.5, 363.15, 283.15
    water = dS_heat(m * CW, T1, T2)
    lake = m * CW * (T1 - T2) / T2
    return water, lake


def mix_hot_cold():
    Tf = root(lambda T: CW * (T - 293.15) + CW * (T - 353.15), 293.15, 353.15)
    return dS_heat(CW, 353.15, Tf) + dS_heat(CW, 293.15, Tf)


def carnot_cycle_py(Th, Tc=300.0, Va=0.01, Vb=0.02, Cv=1.5 * R):
    Vc = adiabat_V(1, Cv, Th, Vb, Tc)
    Vd = adiabat_V(1, Cv, Th, Va, Tc)
    Qh = work_iso(1, Th, Va, Vb)
    Qc = -work_iso(1, Tc, Vc, Vd)
    w_ad = quad(lambda V: R * adiabat_T(1, Cv, Th, Vb, V) / V, Vb, Vc) + quad(lambda V: R * adiabat_T(1, Cv, Tc, Vd, V) / V, Vd, Va)
    W = Qh - Qc + w_ad
    return W, Qh, Qc, Vc, Vd


# ------------------------------------------------------------ MANUAL

lake_w, lake_l = lake_example()
ice_dv = 1 / 1000 - 1 / 917
L_two = np.polyfit([1 / 353.15, 1 / 373.15], [math.log(47.4e3), math.log(101.325e3)], 1)[0] * -R / 1000
boil70 = root(lambda T: vapour_P(T) - 70000, 340, 373.15) - 273.15
Wc, Qhc, Qcc, Vcc, Vdc = carnot_cycle_py(600)
Wc2, Qh2, Qc2, _, _ = carnot_cycle_py(800)

MANUAL = [
    # 1.1
    ('thermo-u1-1-1', 'c0', 25 + 273.15, 'Celsius to kelvin'),
    ('thermo-u1-1-1', 'c1', 273.16 * 1.366, 'gas-thermometer scale'),
    ('thermo-u1-1-1', 'q0', root(lambda c: (9 / 5 * c + 32) - c, -100, 100), 'brentq where the scales agree'),
    ('thermo-u1-1-1', 'q1', R * 273.15 / 101325 * 1000, 'V = nRT/P'),
    ('thermo-u1-1-1', 'q2', root(lambda T: CW * (T - 20) + CW * (T - 80), 20, 80), 'heat balance solved'),
    # 1.2
    ('thermo-u1-1-2', 'c0', 500 - 200, 'ΔU = Q − W'),
    ('thermo-u1-1-2', 'c1', work_iso(1, 300, 1.0, 2.0), '∫P dV on an isotherm'),
    ('thermo-u1-1-2', 'q0', quad(lambda V: 2e5, 0, 0.003), '∫P dV at constant P'),
    ('thermo-u1-1-2', 'q1', quad(lambda T: 2 * 1.5 * R, 300, 310), '∫nC_V dT'),
    ('thermo-u1-1-2', 'q2', root(lambda dT: quad(lambda T: 1.5 * R, 300, 300 + dT) - 1000, 1, 500), 'ΔU = ∫C_V dT solved'),
    # 1.3
    ('thermo-u1-1-3', 'c0', (1000 - 600) / 1000, 'W/Q_h'),
    ('thermo-u1-1-3', 'c1', carnot_cycle_py(600)[0] / carnot_cycle_py(600)[1], 'integrated Carnot cycle W/Q_h'),
    ('thermo-u1-1-3', 'q0', carnot_cycle_py(500)[0] / carnot_cycle_py(500)[1], 'integrated Carnot cycle W/Q_h'),
    ('thermo-u1-1-3', 'q1', 600 / 0.3 - 600, 'Q_c = Q_h − W'),
    ('thermo-u1-1-3', 'q2', carnot_cycle_py(373.15, 273.15)[0] / carnot_cycle_py(373.15, 273.15)[1], 'integrated Carnot cycle W/Q_h'),
    # 1.4
    ('thermo-u1-1-4', 'c0', 0.5 * (5 / 10) ** 3, 'Debye scaling'),
    ('thermo-u1-1-4', 'c1', quad(lambda T: 0.5 / 1000 * T ** 3 / T, 0, 10), '∫C/T dT with C = aT³'),
    ('thermo-u1-1-4', 'q0', R * math.log(2), 'R ln W with W = 2 per molecule'),
    ('thermo-u1-1-4', 'q1', (2e-4 * 20 ** 3) / (2e-4 * 10 ** 3), 'C(20)/C(10)'),
    ('thermo-u1-1-4', 'q2', quad(lambda T: 2e-4 * T ** 2, 0, 15), '∫C/T dT'),
    # 2.1
    ('thermo-u2-2-1', 'c0', quad(lambda q: 1 / 250, 0, 1000), '∫δQ/T at fixed T'),
    ('thermo-u2-2-1', 'c1', quad(lambda q: 1 / 273.15, 0, LF), '∫δQ/T while melting'),
    ('thermo-u2-2-1', 'q0', quad(lambda q: 1 / 373.15, 0, LVKG), '∫δQ/T while boiling'),
    ('thermo-u2-2-1', 'q1', 1000 / 500 - 700 / 300, 'Σ Q/T over the cycle'),
    ('thermo-u2-2-1', 'q2', dS_gas(1, 1.5 * R, 300, 300, 1, 2), 'path integral of δQ/T'),
    # 2.2
    ('thermo-u2-2-2', 'c0', dS_heat(CW, 293.15, 353.15), '∫mc dT/T'),
    ('thermo-u2-2-2', 'c1', mixing_entropy([1, 1]), 'each gas expanded into the whole volume'),
    ('thermo-u2-2-2', 'q0', dS_gas(2, 1.5 * R, 300, 600, 1, 1), '∫nC_V dT/T'),
    ('thermo-u2-2-2', 'q1', dS_gas(1, 1.5 * R, 300, 600, 1, 2), 'heat at constant V, then expand to keep P fixed'),
    ('thermo-u2-2-2', 'q2', dS_gas(1, 1.5 * R, 300, 300, 1, 3), 'isothermal path between the same states'),
    # 2.3
    ('thermo-u2-2-3', 'c0', 1000 / 300 - 1000 / 400, 'reservoir entropies summed'),
    ('thermo-u2-2-3', 'c1', 300 * (1000 / 300 - 1000 / 400), 'T₀ S_gen'),
    ('thermo-u2-2-3', 'q0', mix_hot_cold(), 'final temperature solved, ∫C dT/T for each'),
    ('thermo-u2-2-3', 'q1', lake_w + lake_l, 'water integrated plus lake Q/T'),
    ('thermo-u2-2-3', 'q2', 300 * dS_gas(2, 1.5 * R, 300, 300, 1, 2), 'T₀ × path entropy of free expansion'),
    # 3.1
    ('thermo-u3-3-1', 'c0', -100 - 298 * (-0.2), 'ΔH − TΔS'),
    ('thermo-u3-3-1', 'c1', root(lambda T: -100 - T * (-0.2), 1, 2000), 'brentq on ΔG = 0'),
    ('thermo-u3-3-1', 'q0', 6010 - 263.15 * 22.0, 'ΔH − TΔS'),
    ('thermo-u3-3-1', 'q1', gibbs_change_ideal(1, 300, 1.0, 2.0), '∫V dP'),
    ('thermo-u3-3-1', 'q2', work_iso(1, 300, 1, 10), '∫P dV on an isotherm'),
    # 3.2
    ('thermo-u3-3-2', 'c0', ideal_dSdV(1, 0.025), 'SymPy ∂S/∂V from F'),
    ('thermo-u3-3-2', 'c1', vdw_internal(0.137, 0.0224), 'SymPy ∂U/∂V from the van der Waals F'),
    ('thermo-u3-3-2', 'q0', -quad(lambda P: R / P, 1e5, 5e5), '−∫(∂V/∂T)_P dP'),
    ('thermo-u3-3-2', 'q1', -quad(lambda P: 2.1e-4 * 1.8e-5, 0, 1e7), '−∫αV dP'),
    ('thermo-u3-3-2', 'q2', vdw_internal(0.364, 0.0224), 'SymPy ∂U/∂V from the van der Waals F'),
    # 3.3
    ('thermo-u3-3-3', 'c0', gibbs_change_ideal(1, 298.15, 1, 10), '∫V dP per mole'),
    ('thermo-u3-3-3', 'c1', math.exp(10000 / (R * 298.15)), 'K = e^(−ΔG°/RT)'),
    ('thermo-u3-3-3', 'q0', -300 * mixing_entropy([1, 1]) / 2, 'μ − μ° = −T ΔS_mix per mole of an equimolar ideal mixture'),
    ('thermo-u3-3-3', 'q1', -R * 298.15 * math.log(100) / 1000, '−RT ln K'),
    ('thermo-u3-3-3', 'q2', gibbs_change_ideal(2, 300, 2, 1), '∫V dP'),
    # 4.1
    ('thermo-u4-4-1', 'c0', Qhc, '∫P dV on the hot isotherm'),
    ('thermo-u4-4-1', 'c1', Wc, 'all four strokes integrated'),
    ('thermo-u4-4-1', 'q0', adiabat_V(1, 1.5 * R, 600, 1.0, 300), 'solve_ivp along the adiabat'),
    ('thermo-u4-4-1', 'q1', carnot_cycle_py(500, 350)[0] / carnot_cycle_py(500, 350)[1], 'integrated Carnot cycle'),
    ('thermo-u4-4-1', 'q2', 2000 * Qc2 / Qh2, 'integrated heat ratio scaled to 2000 J'),
    # 4.2
    ('thermo-u4-4-2', 'c0', carnot_cycle_py(300, 275)[2] / (carnot_cycle_py(300, 275)[1] - carnot_cycle_py(300, 275)[2]), 'reversed integrated cycle Q_c/W'),
    ('thermo-u4-4-2', 'c1', carnot_cycle_py(293, 273)[1] / carnot_cycle_py(293, 273)[0], 'reversed integrated cycle Q_h/W'),
    ('thermo-u4-4-2', 'q0', 800 + 800 / 4, 'Q_c + W'),
    ('thermo-u4-4-2', 'q1', carnot_cycle_py(295, 265)[1] / carnot_cycle_py(295, 265)[0], 'reversed integrated cycle Q_h/W'),
    ('thermo-u4-4-2', 'q2', carnot_cycle_py(300, 255)[2] / carnot_cycle_py(300, 255)[0], 'reversed integrated cycle Q_c/W'),
    # 4.3
    ('thermo-u4-4-3', 'c0', otto_eff(8), 'Otto cycle run state by state'),
    ('thermo-u4-4-3', 'c1', curzon_ahlborn(600, 300), 'power maximised numerically'),
    ('thermo-u4-4-3', 'q0', brayton_eff(10), 'Brayton cycle run state by state'),
    ('thermo-u4-4-3', 'q1', otto_eff(10), 'Otto cycle run state by state'),
    ('thermo-u4-4-3', 'q2', curzon_ahlborn(900, 300), 'power maximised numerically'),
    # 5.1
    ('thermo-u5-5-1', 'c0', 1 - 3 + 2, 'C − P + 2'),
    ('thermo-u5-5-1', 'c1', 2 - 2 + 2, 'C − P + 2'),
    ('thermo-u5-5-1', 'q0', 1 - 2 + 2, 'C − P + 2'),
    ('thermo-u5-5-1', 'q1', lever(0.4, 0.2, 0.7), 'mass balance solved'),
    ('thermo-u5-5-1', 'q2', lever(0.5, 0.001, 1.673), 'volume balance solved'),
    # 5.2
    ('thermo-u5-5-2', 'c0', vapour_P(363.15) / 1000, 'solve_ivp on dP/dT = LP/RT²'),
    ('thermo-u5-5-2', 'c1', (vapour_P(373.16) - vapour_P(373.14)) / 0.02, 'finite difference of the integrated curve'),
    ('thermo-u5-5-2', 'q0', boil70, 'brentq on the integrated curve'),
    ('thermo-u5-5-2', 'q1', L_two, 'least-squares line through ln P against 1/T'),
    ('thermo-u5-5-2', 'q2', LF / (273.15 * ice_dv) / 1e6, 'Clapeyron with Δv from the densities'),
]

# Statements in the lesson text, examples, explanations and options.
PROSE = [
    ('1.1 core: −40 is where the scales cross', -40, root(lambda c: 1.8 * c + 32 - c, -100, 0), 1e-9),
    ('1.1 core: 22.41 L per mole', 22.41, R * 273.15 / 101325 * 1000, 0.005),
    ('1.1 example: about 100 °C', 100, 273.16 * 1.366 - 273.15, 0.05),
    ('1.2 core: about 1729 J', 1729, work_iso(1, 300, 1, 2), 0.5),
    ('1.2 example: about 249.4 J', 249.4, 2 * 1.5 * R * 10, 0.05),
    ('1.3 core: 0.268 between 100 °C and 0 °C', 0.268, 1 - 273.15 / 373.15, 0.0005),
    ('1.3 example: limit 0.4 between 500 K and 300 K', 0.4, 1 - 300 / 500, 1e-12),
    ('1.4 core: R ln 2 ≈ 5.76', 5.76, R * math.log(2), 0.005),
    ('1.4 core: 0.0625 at 5 K', 0.0625, 0.5 / 8, 1e-12),
    ('1.4 example: S = 0.225', 0.225, quad(lambda T: 2e-4 * T ** 2, 0, 15), 1e-9),
    ('2.1 core: Clausius sum −0.333', -0.333, 1000 / 500 - 700 / 300, 0.0005),
    ('2.1 core: about 1223 J/K melting', 1223, LF / 273.15, 0.5),
    ('2.1 example: about 6057 J/K boiling', 6057, LVKG / 373.15, 0.5),
    ('2.2 core: about 779.5 J/K', 779.5, dS_heat(CW, 293.15, 353.15), 0.05),
    ('2.2 core: 2R ln 2 ≈ 11.53', 11.53, mixing_entropy([1, 1]), 0.005),
    ('2.2 example: (5/2)R ln 2 ≈ 14.41', 14.41, 2.5 * R * math.log(2), 0.005),
    ('2.3 core: 0.833 J/K', 0.833, 1000 / 300 - 1000 / 400, 0.0005),
    ('2.3 core: 250 J lost', 250, 300 * (1000 / 300 - 1000 / 400), 1e-9),
    ('2.3 core: 36.2 J/K mixing', 36.2, mix_hot_cold(), 0.05),
    ('2.3 example: water −520.8 J/K', -520.8, lake_w, 0.05),
    ('2.3 example: 167 440 J into the lake', 167440, 0.5 * CW * 80, 1e-6),
    ('2.3 example: lake +591.3 J/K', 591.3, lake_l, 0.05),
    ('2.3 example: total ≈ 70.5 J/K', 70.5, lake_w + lake_l, 0.05),
    ('3.1 core: crossover 500 K', 500, -100 / -0.2, 1e-12),
    ('3.1 example: +220.7 J/mol', 220.7, 6010 - 263.15 * 22.0, 0.05),
    ('3.2 example: −13.38 J/K', -13.38, -R * math.log(5), 0.005),
    ('3.3 core: about 5708 J/mol', 5708, R * 298.15 * math.log(10), 0.5),
    ('3.3 core: K = e^4.034 ≈ 56.5', 56.5, math.exp(10000 / (R * 298.15)), 0.05),
    ('3.3 core: exponent 4.034', 4.034, 10000 / (R * 298.15), 0.0005),
    ('3.3 example: −11.42 kJ/mol', -11.42, -R * 298.15 * math.log(100) / 1000, 0.005),
    ('4.1 core: about 3458 J absorbed', 3458, Qhc, 0.5),
    ('4.1 core: 1729 J of work', 1729, Wc, 0.5),
    ('4.1 core: volume ratio ≈ 2.83', 2.83, adiabat_V(1, 1.5 * R, 600, 1.0, 300), 0.005),
    ('4.2 core: Carnot COP 11', 11, 275 / 25, 1e-12),
    ('4.2 core: heat pump 14.65', 14.65, 293 / 20, 1e-12),
    ('4.2 example: 200 J and 1000 J', 1000, 800 + 800 / 4, 1e-12),
    ('4.2 mc: 30 kWh at COP 3 needs 10 kWh', 10, 30 / 3, 1e-12),
    ('4.3 core: Otto r = 8 gives 0.565', 0.565, otto_eff(8), 0.0005),
    ('4.3 core: Curzon–Ahlborn 0.293 at 600/300 K', 0.293, curzon_ahlborn(600, 300), 0.0005),
    ('4.3 example: Brayton ratio 10 gives 0.482', 0.482, brayton_eff(10), 0.0005),
    ('4.3 mc: Carnot about 64 % between 840 K and 300 K', 0.64, 1 - 300 / 840, 0.005),
    ('4.3 mc: Curzon–Ahlborn about 40 % between 840 K and 300 K', 0.40, curzon_ahlborn(840, 300), 0.005),
    ('5.1 core: quality ≈ 0.298', 0.298, lever(0.5, 0.001, 1.673), 0.0005),
    ('5.1 example: vapour fraction 0.4', 0.4, lever(0.4, 0.2, 0.7), 1e-12),
    ('5.2 core: about 70.6 kPa at 90 °C', 70.6, vapour_P(363.15) / 1000, 0.05),
    ('5.2 core: boils at about 89.8 °C under 70 kPa', 89.8, boil70, 0.05),
    ('5.2 core: Δv ≈ −9.05 × 10⁻⁵ m³/kg', -9.05e-5, ice_dv, 0.005e-5),
    ('5.2 core: about −13.5 MPa/K', -13.5, LF / (273.15 * ice_dv) / 1e6, 0.05),
    ('5.2 core: about 133 atmospheres per kelvin', 133, -LF / (273.15 * ice_dv) / 101325, 0.5),
    ('5.2 example: about 41.6 kJ/mol', 41.6, L_two, 0.05),
    ('5.2 mc: about 120 °C at 2 atm', 120, root(lambda T: vapour_P(T) - 2 * 101325, 373.15, 420) - 273.15, 1.0),
    ('5.2 mc: slope −5000 K gives about 41.6 kJ/mol', 41.6, 5000 * R / 1000, 0.05),
    ('5.2 extension: 6 to 7 % per kelvin (L = 45 kJ/mol, 0–25 °C), low end', 6, 45000 / (R * 298.15 ** 2) * 100, 0.1),
    ('5.2 extension: 6 to 7 % per kelvin (L = 45 kJ/mol, 0–25 °C), high end', 7, 45000 / (R * 273.15 ** 2) * 100, 0.3),
    ('bench 1.1 reveal: 1.3660', 1.3660, 373.15 / 273.16, 5e-5),
    ('bench 1.2 reveal: 0.02230 m³', 0.02230, root(lambda V: work_iso(1, 300, 0.01, V) - 2000, 0.011, 0.05), 5e-6),
    ('bench 1.3 reveal: 750 K', 750, root(lambda T: 1 - 300 / T - 0.6, 301, 1500), 1e-9),
    ('bench 1.4 reveal: 24.66 K', 24.66, root(lambda T: quad(lambda t: 2e-4 * t * t, 0, T) - 1, 1, 50), 0.005),
    ('bench 2.1 reveal: 0.4089 kg', 0.4089, 500 * 273.15 / LF, 5e-5),
    ('bench 2.2 reveal: 330.34 K', 330.34, root(lambda T: dS_heat(CW, 293.15, T) - 500, 294, 400), 0.005),
    ('bench 2.3 reveal: 333.3 K', 333.3, root(lambda T: 1000 / T - 1000 / 500 - 1, 200, 499), 0.05),
    ('bench 3.1 reveal: 273.18 K', 273.18, 6010 / 22.0, 0.005),
    ('bench 3.2 reveal: 0.019079', 0.019079, root(lambda V: vdw_internal(0.364, V) - 1000, 0.005, 0.05), 5e-7),
    ('bench 3.3 reveal: −17.123 kJ/mol', -17.123, -R * 298.15 * math.log(1000) / 1000, 5e-4),
    ('bench 4.1 reveal: 2.2297', 2.2297, root(lambda x: carnot_cycle_py(600, 300, 0.01, 0.01 * x)[0] - 2000, 1.5, 3), 5e-5),
    ('bench 4.2 reveal: 234.4 K', 234.4, root(lambda T: 293 / (293 - T) - 5, 200, 290), 1e-9),
    ('bench 4.3 reveal: r ≈ 7.36', 7.36, root(lambda x: otto_eff(x) - 0.55, 2, 20), 0.005),
    ('bench 5.1 reveal: 1.255 m³/kg', 1.255, 0.001 + 0.75 * 1.672, 1e-9),
    ('bench 5.2 reveal: about 197.5 kPa', 197.5, vapour_P(393.15) / 1000, 0.05),
]


# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('thermo-u1-1-1', 0): (373.15, 373.15 / 273.16),
    ('thermo-u1-1-2', 0): (2000, root(lambda V: work_iso(1, 300, 0.01, V) - 2000, 0.011, 0.05)),
    ('thermo-u1-1-3', 0): (0.6, root(lambda T: carnot_cycle_py(T)[0] / carnot_cycle_py(T)[1] - 0.6, 400, 1500)),
    ('thermo-u1-1-4', 0): (1, root(lambda T: quad(lambda t: 2e-4 * t * t, 0, T) - 1, 1, 50)),
    ('thermo-u2-2-1', 0): (500, root(lambda m: quad(lambda q: 1 / 273.15, 0, m * LF) - 500, 0.01, 1)),
    ('thermo-u2-2-2', 0): (500, root(lambda T: dS_heat(CW, 293.15, T) - 500, 294, 400)),
    ('thermo-u2-2-3', 0): (1, root(lambda T: 1000 / T - 1000 / 500 - 1, 200, 499)),
    ('thermo-u3-3-1', 0): (0, root(lambda T: 6010 - T * 22.0, 250, 300)),
    ('thermo-u3-3-2', 0): (1000, root(lambda V: vdw_internal(0.364, V) - 1000, 0.005, 0.05)),
    ('thermo-u3-3-3', 0): (1000, root(lambda g: math.exp(-g * 1000 / (R * 298.15)) - 1000, -30, 10)),
    ('thermo-u4-4-1', 0): (2000, root(lambda x: carnot_cycle_py(600, 300, 0.01, 0.01 * x)[0] - 2000, 1.5, 3)),
    ('thermo-u4-4-2', 0): (5, root(lambda T: carnot_cycle_py(293, T)[1] / carnot_cycle_py(293, T)[0] - 5, 200, 290)),
    ('thermo-u4-4-3', 0): (0.55, root(lambda x: otto_eff(x) - 0.55, 2, 20)),
    ('thermo-u5-5-1', 0): (0.75, root(lambda v: lever(v, 0.001, 1.673) - 0.75, 0.01, 1.6)),
    ('thermo-u5-5-2', 0): (120, root(lambda P: root(lambda T: vapour_P(T) - P * 1000, 300, 450) - 273.15 - 120, 120, 300)),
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
            target, pos = SOLVE[key]
            target, pos = float(target), float(pos)
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            e = abs(val - tn['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", score >= 0.9, f"grid {v:.6g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def num_in(s):
    s = s.replace('−', '-').replace('\u202f', ' ')
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', s)]


def jac(f, g, x, y):
    return sp.diff(f, x) * sp.diff(g, y) - sp.diff(f, y) * sp.diff(g, x)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def picks(tid, comp, note, reasoned_items=None):
        for text, want in L[(tid, 1)]['options']:
            if reasoned_items and text in reasoned_items:
                reason(tid, f'pick {text}', reasoned_items[text] == want)
            else:
                record(tid, f'pick {text}', comp[text] == want, note)

    def sorts(tid, comp, note, reasoned_items=None):
        bins = L[(tid, 1)]['bins']
        record(tid, 'sort: every item covered', set(t for t, _ in L[(tid, 1)]['items']) == set(comp) | set(reasoned_items or {}))
        for text, b in L[(tid, 1)]['items']:
            if reasoned_items and text in reasoned_items:
                reason(tid, f'sort {text} → {bins[b]}', reasoned_items[text] == b)
            else:
                record(tid, f'sort {text} → {bins[b]}', comp[text] == b, note)

    def matches(tid, comp, note, reasoned_only=False):
        pairs = L[(tid, 1)]['pairs']
        rights = [r_ for _, r_ in pairs]
        record(tid, 'match: right-hand values are distinct', len(set(rights)) == len(rights))
        for left, right in pairs:
            if reasoned_only:
                reason(tid, f'match {left} → {right}', comp[left] == right)
            else:
                record(tid, f'match {left} → {right}', comp[left] == right, note)

    def orders(tid, keyed, note, reasoned_only=False):
        steps = L[(tid, 1)]['steps']
        if reasoned_only:
            reason(tid, 'order: ' + ' → '.join(steps), steps == keyed)
        else:
            vals = [keyed[s] for s in steps]
            record(tid, 'order: ' + ' → '.join(steps), all(vals[i] < vals[i + 1] for i in range(len(vals) - 1)), note)

    # 1.1 temperature conversions
    def to_c(s):
        v = num_in(s)[0]
        if s.endswith('°F'):
            return (v - 32) / 1.8
        if s.endswith(' K'):
            return v - 273.15
        return v
    rights = [r_ for _, r_ in L[('thermo-u1-1-1', 1)]['pairs']]
    matches('thermo-u1-1-1', {l: min(rights, key=lambda r_: abs(to_c(r_) - to_c(l))) for l, _ in L[('thermo-u1-1-1', 1)]['pairs']}, 'converted to Celsius')

    # 1.2 which quantity vanishes: classification of the process type
    sorts('thermo-u1-1-2', {}, '', {
        'Gas compressed in an insulated cylinder': 0,
        'Rapid expansion with no time for heat exchange': 0,
        'Heating gas in a rigid sealed tank': 1,
        'Cooling a rigid sealed tank': 1,
        'Slow expansion in contact with a reservoir': 2,
        'Slow compression in a water bath at fixed temperature': 2,
    })

    # 1.3 possible efficiencies against the integrated Carnot limit
    lim = carnot_cycle_py(500)[0] / carnot_cycle_py(500)[1]
    picks('thermo-u1-1-3', {t: float(t) < lim for t, _ in L[('thermo-u1-1-3', 1)]['options']}, f'below the Carnot limit {lim:.4f}')

    # 1.4 coldest to hottest by the stated kelvin values
    orders('thermo-u1-1-4', {s: num_in(s.split('(')[1])[0] for s in L[('thermo-u1-1-4', 1)]['steps']}, 'kelvin values increasing')

    # 2.1 sign of ΔS of the system
    comp = {
        'Ice melts': 0 if quad(lambda q: 1 / 273.15, 0, LF) > 0 else 1,
        'Gas expands isothermally': 0 if dS_gas(1, 1.5 * R, 300, 300, 1, 2) > 0 else 1,
        'Steam condenses': 1 if -LVKG / 373.15 < 0 else 0,
        'Gas is compressed isothermally': 1 if dS_gas(1, 1.5 * R, 300, 300, 2, 1) < 0 else 0,
        'Reversible adiabatic expansion': 2 if abs(dS_gas(1, 1.5 * R, 300, adiabat_T(1, 1.5 * R, 300, 1, 2), 1, 2)) < 1e-6 else 0,
    }
    sorts('thermo-u2-2-1', comp, 'entropy computed along a reversible path', {'The working gas over one full engine cycle': 2})

    # 2.2 formulas checked against path integrals with sample values n = 1, 300 → 400 K, V ratio 2, L = 6010 at 273.15 K
    sample = {
        'nC_V ln(T₂/T₁)': 1.5 * R * math.log(400 / 300),
        'nC_P ln(T₂/T₁)': 2.5 * R * math.log(400 / 300),
        'nR ln(V₂/V₁)': R * math.log(2),
        'L/T_m': 6010 / 273.15,
        '0': 0.0,
    }
    integrated = {
        'Heating at constant volume': dS_gas(1, 1.5 * R, 300, 400, 1, 1),
        'Heating at constant pressure': dS_gas(1, 1.5 * R, 300, 400, 1, 400 / 300),
        'Isothermal ideal-gas expansion': dS_gas(1, 1.5 * R, 300, 300, 1, 2),
        'Melting at T_m': quad(lambda q: 1 / 273.15, 0, 6010),
        'Reversible adiabatic process': dS_gas(1, 1.5 * R, 300, adiabat_T(1, 1.5 * R, 300, 1, 2), 1, 2),
    }
    matches('thermo-u2-2-2', {k: min(sample, key=lambda f: abs(sample[f] - v)) for k, v in integrated.items()}, 'path integral matched to the formula value')

    # 2.3 entropy generated with sample values
    gen = {
        'Friction in a sliding piston': 100 / 300,
        'Free expansion into a vacuum': dS_gas(1, 1.5 * R, 300, 300, 1, 2),
        'Heat flowing across a finite temperature difference': 1000 / 300 - 1000 / 400,
        'Two different gases mixing freely': mixing_entropy([1, 1]),
        'Reversible isothermal expansion': dS_gas(1, 1.5 * R, 300, 300, 1, 2) - work_iso(1, 300, 1, 2) / 300,
        'Quasi-static frictionless adiabatic compression': dS_gas(1, 1.5 * R, 300, adiabat_T(1, 1.5 * R, 300, 2, 1), 2, 1),
    }
    picks('thermo-u2-2-3', {k: v > 1e-6 for k, v in gen.items()}, 'S_gen computed for a sample case')

    # 3.1 sign of ΔG scanned over temperature
    def regime(dH, dS):
        Tg = np.linspace(1, 5000, 50000)
        neg = dH - Tg * dS < 0
        if neg.all():
            return 0
        if not neg.any():
            return 3
        return 1 if neg[-1] else 2
    comp = {}
    for text, _ in L[('thermo-u3-3-1', 1)]['items']:
        if text == 'Ice melting':
            comp[text] = regime(6010, 22.0)
        elif text == 'Water freezing':
            comp[text] = regime(-6010, -22.0)
        else:
            v = num_in(text)
            comp[text] = regime(v[0] * 1000, v[1] * 1000)
    sorts('thermo-u3-3-1', comp, 'sign of ΔH − TΔS scanned over 1–5000 K')

    # 3.2 Maxwell partners from Jacobians of the van der Waals system in (T, V)
    Fv = F_vdw.subs({ns: 1})
    Sv = -sp.diff(Fv, Ts)
    Pv = -sp.diff(Fv, Vs)
    pt = {Ts: 310.0, Vs: 0.003, a_: 0.364, b_: 4.3e-5}

    def d(f, g, h):  # (∂f/∂g)_h
        return float((jac(f, h, Ts, Vs) / jac(g, h, Ts, Vs)).subs(pt))
    left = {
        '(∂S/∂V)_T': d(Sv, Vs, Ts), '(∂S/∂P)_T': d(Sv, Pv, Ts),
        '(∂T/∂V)_S': d(Ts, Vs, Sv), '(∂T/∂P)_S': d(Ts, Pv, Sv),
    }
    right = {
        '(∂P/∂T)_V': d(Pv, Ts, Vs), '−(∂V/∂T)_P': -d(Vs, Ts, Pv),
        '−(∂P/∂S)_V': -d(Pv, Sv, Vs), '(∂V/∂S)_P': d(Vs, Sv, Pv),
    }
    matches('thermo-u3-3-2', {k: min(right, key=lambda r_: abs(right[r_] - v) / abs(v)) for k, v in left.items()}, 'Jacobians of a van der Waals free energy')

    # 3.3 direction from μ_A − μ_B
    def mu_from(text):
        v = num_in(text)
        if text.startswith('μ_A = μ_B'):
            return 0.0
        if 'mole fraction lower in B' in text:
            return -R * 300 * (math.log(0.2) - math.log(0.6))  # μ_A − μ_B with x_A = 0.6, x_B = 0.2
        if 'higher pressure in B' in text:
            return gibbs_change_ideal(1, 300, 2e5, 1e5)  # μ_A − μ_B with P_A = 1 bar, P_B = 2 bar
        return v[0] - v[1]
    picks('thermo-u3-3-3', {t: mu_from(t) > 0 for t, _ in L[('thermo-u3-3-3', 1)]['options']}, 'μ_A − μ_B computed')

    # 4.1 stroke order: classification
    orders('thermo-u4-4-1', ['Isothermal expansion at T_h', 'Adiabatic expansion to T_c', 'Isothermal compression at T_c', 'Adiabatic compression to T_h'], '', True)
    # check the engine run in that order does positive work
    record('thermo-u4-4-1', 'that order run as integrated does positive work', carnot_cycle_py(600)[0] > 0)

    # 4.2 device classification
    sorts('thermo-u4-4-2', {}, '', {
        'A freezer': 0, 'An air conditioner cooling a room': 0,
        'Ground-source heating of a house': 1, 'A heat-pump water heater': 1,
        'A steam turbine in a power plant': 2, 'A petrol car engine': 2,
    })

    # 4.3 cycle → machine: classification
    matches('thermo-u4-4-3', {
        'Otto': 'Petrol engine', 'Diesel': 'Compression-ignition engine', 'Brayton': 'Gas turbine',
        'Rankine': 'Steam power plant', 'Stirling': 'Regenerative external-combustion engine',
    }, '', True)

    # 5.1 phase counts are classified, the phase rule is computed
    phases = {
        'Liquid water alone': 1, 'Steam alone': 1, 'Boiling water': 2, 'Ice melting in water': 2,
        'Solid CO₂ in equilibrium with its vapour': 2, 'Ice, water and vapour together': 3,
    }
    for text, b in L[('thermo-u5-5-1', 1)]['items']:
        reason('thermo-u5-5-1', f'phase count of {text}', text in phases)
        F = 1 - phases.get(text, 0) + 2
        record('thermo-u5-5-1', f'sort {text}: F = {F}', {2: 0, 1: 1, 0: 2}[F] == b, 'phase rule')

    # 5.2 boiling points from the integrated vapour-pressure curve
    def bp(text):
        v = num_in(text.split('(')[1])[0]
        P = v * 1e6 if 'MPa' in text else v * 1e3
        return root(lambda T: vapour_P(T) - P, 250, 600)
    orders('thermo-u5-5-2', {s: bp(s) for s in L[('thermo-u5-5-2', 1)]['steps']}, 'boiling points from the integrated curve')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def vapour_py(sigma):
    g = park_miller(900 + round(1000 * sigma))
    T = np.array([300, 310, 320, 330, 340, 350, 360, 370], float)
    P = []
    for t in T:
        u1 = max(next(g), 1e-12)
        u2 = next(g)
        z = math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)
        P.append(vapour_P(t) * (1 + sigma * z))
    P = np.array(P)
    (slope, icpt), cov = np.polyfit(1 / T, np.log(P), 1, cov='unscaled')
    resid = np.log(P) - (icpt + slope / T)
    se = math.sqrt(resid @ resid / (len(T) - 2) * cov[0, 0])
    return P, -slope * R / 1000, se * R / 1000


def practical_checks(pr):
    for row in pr['ladder']:
        N = row['n']
        steps = np.linspace(300, 400, N + 1)
        body = dS_heat(1000, 300, 400)
        res = -sum(1000 * (steps[k + 1] - steps[k]) / steps[k + 1] for k in range(N))
        record('reservoir-ladder', f'N = {N}: S_gen {row["gen"]:.4f} rebuilt (body by quad)', abs(row['gen'] - (body + res)) < 1e-6 and abs(row['body'] - body) < 1e-6, f'Python {body + res:.6f}')
        record('reservoir-ladder', f'N = {N}: positive and inside the dial [0, 50] and chart [0, 50]', 0 < row['gen'] < 50)
    prev = 1e9
    for row in pr['ladder']:
        record('reservoir-ladder', f'N = {row["n"]}: less than with fewer reservoirs', row['gen'] < prev)
        prev = row['gen']
    limit = 1000 * 100 / 2 * (1 / 300 - 1 / 400)
    record('reservoir-ladder', 'N × S_gen at N = 20 is within 0.5 of the limit (ΔT/2)C(1/300 − 1/400) = 41.67', abs(pr['ladder'][-1]['scaled'] - limit) < 0.5, f'{pr["ladder"][-1]["scaled"]:.4f} vs {limit:.4f}')
    for row in pr['carnot']:
        W, Qh, Qc, Vc, Vd = carnot_cycle_py(row['t'])
        rel = max(abs(row['W'] / W - 1), abs(row['Qh'] / Qh - 1), abs(row['Qc'] / Qc - 1))
        # The app integrates with the trapezoid rule (2000 steps per stroke), so agreement is to that rule's error, about 10⁻⁸.
        record('carnot-integration', f'T_h = {row["t"]}: W {row["W"]:.3f} J, Q_h, Q_c rebuilt with quad and solve_ivp to 10⁻⁶ relative', rel < 1e-6, f'Python W {W:.4f}; largest relative gap {rel:.1e}')
        record('carnot-integration', f'T_h = {row["t"]}: corners V_c, V_d agree with the integrated adiabats', abs(row['Vc'] - Vc) < 1e-8 and abs(row['Vd'] - Vd) < 1e-9)
        record('carnot-integration', f'T_h = {row["t"]}: efficiency {row["e"]:.6f} within 10⁻⁶ of 1 − 300/T_h; inside chart [0, 0.7]', abs(row['e'] - (1 - 300 / row['t'])) < 1e-6 and 0 <= row['e'] <= 0.7)
    for row in pr['vapour']:
        P, Lf, se = vapour_py(row['s'])
        record('vapour-pressure-fit', f'σ = {row["s"]}: pressures rebuilt from the seeded generator', np.allclose(P, row['P'], rtol=1e-8), f'max rel {np.max(np.abs(P / np.array(row["P"]) - 1)):.2e}')
        record('vapour-pressure-fit', f'σ = {row["s"]}: L = {row["L"]:.4f} ± {row["seL"]:.4f} rebuilt by polyfit', abs(Lf - row['L']) < 1e-6 and abs(se - row['seL']) < 1e-6, f'Python {Lf:.6f} ± {se:.6f}')
        record('vapour-pressure-fit', f'σ = {row["s"]}: within 3 standard errors of 40.7 (exact at σ = 0); inside dial [30, 50] and chart [38, 43]',
               (abs(row['L'] - 40.7) < 1e-9 if row['s'] == 0 else abs(row['L'] - 40.7) <= 3 * row['seL']) and 38 <= row['L'] <= 43)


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
        # Integer and exact answers must agree to rounding; others within the stated tolerance.
        allow = max(tol, 1e-9 * max(1, abs(value))) + 1e-12
        ok = abs(num - value) <= allow
        record(topic, f'{slot} {label}', ok, f'app {num} vs {value:.6g} (tol {tol})')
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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
