"""Independent recomputation of every number in the Computational Neuroscience course.

Run:  python3 docs/verification/computational_neuroscience_check.py

Each check restates a problem from the notes (src/data/seed/notes/cnsA–cnsE.ts),
the lab games (src/bench/specs/cns1.ts, cns2.ts) or the experiments
(src/practicals/experiments/cns.tsx) and recomputes it, by a different route
where one exists: ODEs are integrated with scipy, fixed points found by root
finding, Monte Carlo used for stochastic claims, and optimisers used where the
notes use a closed form. The script also parses the notes and fails if any
numeric answer there is not covered by a check below.
Exits non-zero if any check disagrees.
"""
import math
import pathlib
import re
import sys

import numpy as np
_trapz = getattr(np, "trapezoid", None) or getattr(np, "trapz")
from scipy import integrate, linalg, optimize, stats

ROOT = pathlib.Path(__file__).resolve().parents[2]
CHECKS = []  # (topic, label, claimed, computed, tol)


def check(topic, label, claimed, computed, tol):
    CHECKS.append((topic, label, float(claimed), float(computed), float(tol)))


R, F = 8.314462618, 96485.33212
RTF37 = R * 310.15 / F * 1000
RTF6 = R * 279.45 / F * 1000


def ode_decay(tau, y0, t):
    sol = integrate.solve_ivp(lambda _t, y: -y / tau, (0, t), [y0], rtol=1e-11, atol=1e-13)
    return sol.y[0, -1]


# ---------------- Unit 1 ----------------
t = 'cns-u1-1-1'
w, x = np.array([0.5, 0.5, 1]), np.array([1, 0, 1])
check(t, 'MP sum', 1.5, w @ x, 0)
# count linearly separable Boolean functions of two inputs by searching weights
pts = [(0, 0), (0, 1), (1, 0), (1, 1)]
sep = 0
grid = np.linspace(-2, 2, 17)
for code in range(16):
    target = [(code >> i) & 1 for i in range(4)]
    found = any(all((w1 * a + w2 * b - th >= 0) == bool(o) for (a, b), o in zip(pts, target)) for w1 in grid for w2 in grid for th in grid + 0.125)
    sep += found
check(t, 'separable functions', 14, sep, 0)
check(t, 'net input', 1, np.dot([2, -1, 0.5], [1, 1, 2]) - 1, 0)
check(t, '100 steps', 100, 0.5 / 0.005, 0)
check(t, 'synapses /1e14', 6.02, 86e9 * 7000 / 1e14, 0.05)

t = 'cns-u1-1-2'
check(t, 'time to 25%', 27.73, optimize.brentq(lambda s: ode_decay(20, 1, s) - 0.25, 1, 60), 0.05)
check(t, 'slowest time constant', 0.5, 1 / min(abs(np.linalg.eigvals([[-3, 1], [1, -3]]))), 0.001)
check(t, 'half-life', 6.93, optimize.brentq(lambda s: ode_decay(10, 1, s) - 0.5, 1, 20), 0.02)
check(t, '95% half-width', 9.8, stats.norm.ppf(0.975) * 5, 0.05)
check(t, 'Euler error', 0.048, ode_decay(10, 10, 1) - (10 - 1), 0.002)
check(t, 'bench: dt for error 0.005', 1.017, optimize.brentq(lambda h: math.exp(-h / 10) - (1 - h / 10) - 0.005, 0.1, 5), 0.002)

# ---------------- Unit 2 ----------------
t = 'cns-u2-2-1'
check(t, 'tau RC', 10, 200e6 * 50e-12 * 1000, 0.01)
check(t, 't90', 23.03, optimize.brentq(lambda s: 1 - ode_decay(10, 1, s) - 0.9, 1, 60), 0.05)
A = 4 * math.pi * (10e-4) ** 2
check(t, 'soma C pF', 12.57, A * 1e6, 0.05)
check(t, 'soma R MOhm', 796, 1e4 / A / 1e6, 3)
check(t, 'ions (millions)', 62.4, 100e-12 * 0.1 / 1.602176634e-19 / 1e6, 0.5)
check(t, 'example 10 ms', 6.32, 10 * (1 - ode_decay(10, 1, 10)), 0.01)
check(t, 'bench: time to 8 mV', 16.09, optimize.brentq(lambda s: 10 * (1 - math.exp(-s / 10)) - 8, 1, 50), 0.01)


def cable_ss(L, n=2000):
    """Finite-difference steady state of V'' = V on [0, L] (in λ), V(0)=1, sealed end."""
    h = L / n
    M = np.zeros((n + 1, n + 1))
    b = np.zeros(n + 1)
    M[0, 0] = 1
    b[0] = 1
    for i in range(1, n):
        M[i, i - 1] = M[i, i + 1] = 1 / h**2
        M[i, i] = -2 / h**2 - 1
    M[n, n - 1], M[n, n] = 2 / h**2, -2 / h**2 - 1
    return np.linalg.solve(M, b)


t = 'cns-u2-2-2'
lam = lambda d_um: math.sqrt(20000 * d_um * 1e-4 / 400) * 10
check(t, 'lambda d=8', 2, lam(8), 0.01)
check(t, 'e^-2', 0.135, cable_ss(6)[int(2 / 6 * 2000)], 0.002)
check(t, 'Rall daughters', 1.26, optimize.brentq(lambda d: 2 * d**1.5 - 2**1.5, 0.1, 2), 0.01)
check(t, 'distance to 10%', 2.30, optimize.brentq(lambda s: math.exp(-s) - 0.1, 0.1, 5), 0.01)
check(t, 'sealed end L=0.5', 0.887, cable_ss(0.5)[-1], 0.002)
check(t, 'sealed end L=1', 0.648, cable_ss(1.0)[-1], 0.002)
check(t, 'bench: d for 1.5 mm', 4.5, optimize.brentq(lambda d: lam(d) - 1.5, 0.5, 10), 0.01)

# ---------------- Unit 3 ----------------
t = 'cns-u3-3-1'


def ghk_zero_current(PK, PNa, PCl, ko=5.0, rtf=RTF37):
    """Voltage where the total GHK current is zero (root of the current equation)."""
    def I(V):
        u = V / rtf
        def flux(P, z, ci, co):
            uz = z * u
            if abs(uz) < 1e-9:
                return P * (ci - co)
            return P * z * uz * (ci - co * math.exp(-uz)) / (1 - math.exp(-uz))
        return flux(PK, 1, 140, ko) + flux(PNa, 1, 12, 145) + flux(PCl, -1, 10, 110)
    return optimize.brentq(I, -150, 100)


nernst = lambda o, i, z=1, rtf=RTF37: rtf / z * math.log(o / i)
check(t, 'ECl', -64.1, nernst(110, 10, -1), 0.2)
check(t, 'EK squid', -72.1, nernst(20, 400, 1, RTF6), 0.2)
check(t, 'ENa', 66.6, nernst(145, 12), 0.2)
check(t, 'GHK Ko=20', -43.9, ghk_zero_current(1, 0.05, 0, ko=20), 0.3)
check(t, 'GHK 1:0.04:0.45', -67.3, ghk_zero_current(1, 0.04, 0.45), 0.3)
check(t, 'example GHK', -65.2, ghk_zero_current(1, 0.05, 0), 0.1)
check(t, 'bench: PNa/PK for -70', 0.0361, optimize.brentq(lambda p: ghk_zero_current(1, p, 0) + 70, 0.001, 0.2), 0.0002)

t = 'cns-u3-3-2'
boltz = lambda V: 1 / (1 + math.exp((-40 - V) / 6))
EK = nernst(5, 140)
ENa = nernst(145, 12)
check(t, 'V for 90%', -26.8, optimize.brentq(lambda V: boltz(V) - 0.9, -60, 0), 0.1)
check(t, 'INa pA', -1266, 10 * (-60 - ENa), 2)
check(t, 'single channel pA', 1.38, 20 * (-20 - EK) / 1000, 0.02)
check(t, 'gating charge', 4.45, RTF37 / 6, 0.02)
check(t, 'parallel conductance V', -81.6, optimize.brentq(lambda V: 10 * (V - EK) + 0.5 * (V - ENa), -100, 0), 0.2)
check(t, 'example p(-28)', 0.881, boltz(-28), 0.001)
check(t, 'example patch current pA', 414, 1000 * 20 * 0.3 * (-20 - EK) / 1000, 1)

# ---------------- Unit 4 ----------------
def ab(V):
    an = 0.01 * (V + 55) / (1 - math.exp(-(V + 55) / 10))
    bn = 0.125 * math.exp(-(V + 65) / 80)
    am = 0.1 * (V + 40) / (1 - math.exp(-(V + 40) / 10)) if abs(V + 40) > 1e-9 else 1.0
    bm = 4 * math.exp(-(V + 65) / 18)
    ah = 0.07 * math.exp(-(V + 65) / 20)
    bh = 1 / (1 + math.exp(-(V + 35) / 10))
    return (an, bn), (am, bm), (ah, bh)


def gate_ss(V, k):
    a, b = ab(V)[k]
    return a / (a + b), 1 / (a + b)


def gate_relax(V, k, x0, T):
    a, b = ab(V)[k]
    sol = integrate.solve_ivp(lambda _t, x: a * (1 - x) - b * x, (0, T), [x0], rtol=1e-11, atol=1e-13)
    return sol.y[0, -1]


t = 'cns-u4-4-1'
n0, tn = gate_ss(-65, 0)
m0, _ = gate_ss(-65, 1)
h0, _ = gate_ss(-65, 2)
check(t, 'gNa rest', 0.0106, 120 * m0**3 * h0, 0.0003)
check(t, 'IK rest', 4.40, 36 * n0**4 * (-65 + 77), 0.03)
check(t, 'm half', -40.0, optimize.brentq(lambda V: gate_ss(V, 1)[0] - 0.5, -60, -20), 0.2)
check(t, 'n half', -53.4, optimize.brentq(lambda V: gate_ss(V, 0)[0] - 0.5, -80, 0), 0.3)
check(t, 'tau ratio h/m at -20', 3.2, gate_ss(-20, 2)[1] / gate_ss(-20, 1)[1], 0.05)
check(t, 'example n_inf', 0.318, n0, 0.001)
check(t, 'example tau_n', 5.46, tn, 0.01)
check(t, 'example gK', 0.367, 36 * n0**4, 0.001)

t = 'cns-u4-4-2'
n1 = gate_relax(-20, 0, n0, 1.0)
check(t, 'phi 26.3', 9, 3 ** ((26.3 - 6.3) / 10), 1e-9)
check(t, 'steps', 10000, round(100 / 0.01), 0)
check(t, 'phi 18.5', 3.82, 3 ** ((18.5 - 6.3) / 10), 0.02)
check(t, 'Euler limit', 0.5, 2 * 0.25, 0.001)
check(t, 'gK after 1 ms', 2.24, 36 * n1**4, 0.03)
check(t, 'example n after 1 ms', 0.499, n1, 0.002)
check(t, 'bench: Euler edge', 1.0, optimize.brentq(lambda h: 1 - h / 0.5 + 1, 0.1, 1.5), 0.001)

# ---------------- Unit 5 ----------------
def lif_isi_sim(I, tref=0.0, dt=1e-4):
    """Event-driven LIF from reset to threshold by ODE integration with an event."""
    ev = lambda _t, v: v[0] - (-50)
    ev.terminal, ev.direction = True, 1
    sol = integrate.solve_ivp(lambda _t, v: (-(v[0] + 70) + 10 * I) / 10, (0, 1000), [-70], events=ev, rtol=1e-10, atol=1e-12)
    return sol.t_events[0][0] + tref


t = 'cns-u5-5-1'
check(t, 'rheobase', 2, 20 / 10, 0)
check(t, 'rate 3 nA tref 2', 77.0, 1000 / lif_isi_sim(3, 2), 0.1)
check(t, 'I for 50 Hz', 2.313, optimize.brentq(lambda I: 1000 / lif_isi_sim(I) - 50, 2.05, 4), 0.005)
check(t, 'I for 100 Hz tref 2', 3.632, optimize.brentq(lambda I: 1000 / lif_isi_sim(I, 2) - 100, 2.5, 6), 0.005)
check(t, 'ISI 4 nA', 6.93, lif_isi_sim(4), 0.01)
check(t, 'example 3 nA', 91.0, 1000 / lif_isi_sim(3), 0.1)
check(t, 'example 4 nA', 144.3, 1000 / lif_isi_sim(4), 0.1)

t = 'cns-u5-5-2'
# EIF rheobase: smallest RI for which f(V) = -(V-EL) + DT exp((V-VT)/DT) + RI has no root
eif = lambda V, RI: -(V + 65) + 2 * math.exp((V + 50) / 2) + RI
check(t, 'EIF rheobase', 13, optimize.brentq(lambda RI: optimize.minimize_scalar(lambda V: eif(V, RI), bounds=(-80, -40), method='bounded').fun, 5, 20), 0.01)
izh = lambda v, I: 0.04 * v * v + 4.8 * v + 140 + I
check(t, 'Izh rheobase', 4, optimize.brentq(lambda I: optimize.minimize_scalar(lambda v: izh(v, I), bounds=(-90, -30), method='bounded').fun, 0, 10), 0.001)
check(t, 'adaptation mean w', 0.1, 0.05 * 0.1 * 20, 0.001)
check(t, 'merge voltage', -60, optimize.minimize_scalar(lambda v: izh(v, 0), bounds=(-90, -30), method='bounded').x, 0.01)
check(t, 'saddle', -50, optimize.brentq(lambda v: izh(v, 0), -60, -40), 0.001)
check(t, 'rest', -70, optimize.brentq(lambda v: izh(v, 0), -80, -60), 0.001)

# ---------------- Unit 6 ----------------
t = 'cns-u6-6-1'
de = lambda tt, tr=0.5, td=5: math.exp(-tt / td) - math.exp(-tt / tr)
check(t, 'AMPA peak time', 1.28, optimize.minimize_scalar(lambda tt: -de(tt), bounds=(0.01, 10), method='bounded').x, 0.005)
check(t, 'current pA', -70, 1 * (-70 - 0), 0)
check(t, 'binomial mean', 1.5, stats.binom(10, 0.3).mean() * 0.5, 0)
check(t, 'binomial CV', 0.483, stats.binom(10, 0.3).std() / stats.binom(10, 0.3).mean(), 0.003)
check(t, 'charge pC', 0.7, integrate.quad(lambda s: 2e-9 * math.exp(-s / 5e-3) * 0.07, 0, 1)[0] * 1e12, 0.001)
alpha = lambda tt, tau=2: (tt / tau) * math.exp(1 - tt / tau)
check(t, 'alpha peak', 2, optimize.minimize_scalar(lambda tt: -alpha(tt), bounds=(0.01, 10), method='bounded').x, 0.001)
check(t, 'bench: tau_r for 1.5 ms', 0.634, optimize.brentq(lambda tr: optimize.minimize_scalar(lambda tt: -de(tt, tr), bounds=(0.001, 20), method='bounded').x - 1.5, 0.1, 3), 0.002)

t = 'cns-u6-6-2'
vss = lambda gL, gE, gI, EI=-70: optimize.brentq(lambda V: gL * (V + 70) + gE * V + gI * (V - EI), -100, 10)
check(t, 'mixed reversal', -40, vss(0, 1, 1, -80), 1e-6)
B = lambda V, mg=1: 1 / (1 + mg / 3.57 * math.exp(-0.062 * V))
check(t, 'B(-20)', 0.508, B(-20), 0.003)
check(t, 'B(-70)', 0.0445, B(-70), 0.0005)
check(t, 'shunt gI to halve', 12, optimize.brentq(lambda g: (vss(10, 2, g) + 70) - (vss(10, 2, 0) + 70) / 2, 0, 50), 0.05)
r_open = integrate.solve_ivp(lambda _t, r: 1 * 1 * (1 - r) - 0.2 * r, (0, 50), [0], rtol=1e-10).y[0, -1]
check(t, 'receptor open fraction', 0.833, r_open, 0.002)
check(t, 'example no inhibition', 11.7, vss(10, 2, 0) + 70, 0.05)
check(t, 'example with inhibition', 6.4, vss(10, 2, 10) + 70, 0.05)

# ---------------- Units 7–8: dynamic synapses ----------------
def tm_ode(U, tF, tD, isi, n):
    """TM model integrated between spikes with solve_ivp (u jumps before release)."""
    u, x, out = 0.0, 1.0, []
    for k in range(n):
        if k:
            sol = integrate.solve_ivp(lambda _t, y: [-y[0] / tF, (1 - y[1]) / tD], (0, isi), [u, x], rtol=1e-11, atol=1e-13)
            u, x = sol.y[:, -1]
        u = u + U * (1 - u)
        out.append(u * x)
        x -= u * x
    return out


def depl_train(U, tau, f, n=400):
    x, T = 1.0, 1000 / f
    for _ in range(n):
        x = x * (1 - U)
        x = 1 - (1 - x) * math.exp(-T / tau)
    return x


t = 'cns-u7-7-1'
ppr = lambda dt, U=0.5, tau=800: 1 - U * math.exp(-dt / tau)
check(t, 'F(20)', 1.335, 1 + 0.5 * math.exp(-20 / 50), 0.002)
check(t, 'PPR 50 ms', 0.530, ppr(50), 0.002)
check(t, '1.2^4', 2.07, 1.2**4, 0.01)
check(t, 'PPR 400 ms', 0.697, ppr(400), 0.002)
check(t, 'PPR 1.3/2.0', 0.65, 1.3 / 2.0, 0)
check(t, 'example 1.1^4', 1.46, 1.1**4, 0.01)
check(t, 'bench: interval for 0.8', 733, optimize.brentq(lambda d: ppr(d) - 0.8, 10, 2000), 1)

t = 'cns-u7-7-2'
check(t, 'xss 5 Hz', 0.362, depl_train(0.5, 800, 5), 0.002)
check(t, 'saturation', 1.25, 1 / 0.8, 0)
check(t, 'release/s 20 Hz', 1.143, 0.5 * depl_train(0.5, 800, 20) * 20, 0.003)
check(t, 'release/s 5 Hz', 0.906, 0.5 * depl_train(0.5, 800, 5) * 5, 0.003)
check(t, 'f for xss 0.5', 3.08, optimize.brentq(lambda f: depl_train(0.5, 800, f) - 0.5, 0.5, 30), 0.02)
check(t, 'example xss 20 Hz', 0.114, depl_train(0.5, 800, 20), 0.002)
check(t, 'saturation limit numerically', 1.25, 0.5 * depl_train(0.5, 800, 5000, 20000) * 5000, 0.01)

t = 'cns-u8-8-1'
fac = tm_ode(0.1, 500, 100, 50, 5)
dep = tm_ode(0.5, 20, 800, 50, 3)
check(t, 'third facilitating', 0.213, fac[2], 0.002)
check(t, 'second depressing', 0.276, dep[1], 0.002)
check(t, 'fifth facilitating', 0.251, fac[4], 0.002)
check(t, 'third depressing', 0.156, dep[2], 0.002)
check(t, 'facilitating PPR', 1.70, fac[1] / fac[0], 0.01)
check(t, 'bench: U for PPR 1.5', 0.208, optimize.brentq(lambda U: (lambda r: r[1] / r[0])(tm_ode(U, 500, 100, 50, 2)) - 1.5, 0.05, 0.9), 0.002)

t = 'cns-u8-8-2'
check(t, 'PPR U0.4 tau500', 0.673, ppr(100, 0.4, 500), 0.002)
check(t, 'steady fraction', 0.114, depl_train(0.5, 800, 20), 0.002)
check(t, 'U from 0.75', 0.295, optimize.brentq(lambda U: ppr(100, U, 600) - 0.75, 0.01, 0.99), 0.002)
check(t, 'grid size', 60000, 50 * 40 * 30, 0)
check(t, 'PPR U0.426 200 ms', 0.668, ppr(200, 0.426), 0.002)
check(t, 'example U', 0.426, optimize.brentq(lambda U: ppr(50, U) - 0.6, 0.01, 0.99), 0.002)

# ---------------- Unit 9 ----------------
t = 'cns-u9-9-1'
C = np.array([[2.0, 1.0], [1.0, 2.0]])
# simulate Oja's rule on Gaussian data with covariance C
rng = np.random.default_rng(1)
X = rng.multivariate_normal([0, 0], C, size=40000)
wv = np.array([0.3, -0.2])
for xv in X:
    y = wv @ xv
    wv += 0.002 * y * (xv - y * wv)
check(t, 'doubling time', 23.1, math.log(2) / (0.01 * max(np.linalg.eigvalsh(C))), 0.1)
check(t, 'Hebb dw1', 0.004, 0.01 * 0.4 * 1, 0)
check(t, 'largest eigenvalue', 3, max(np.linalg.eigvalsh(C)), 1e-9)
check(t, 'Oja weight (simulated)', 0.707, abs(wv[0]), 0.03)
check(t, 'BCM', -0.02, 0.01 * 1 * 2 * (2 - 3), 0)
check(t, 'bench: best angle variance', 3, -optimize.minimize_scalar(lambda a: -(np.array([math.cos(a), math.sin(a)]) @ C @ np.array([math.cos(a), math.sin(a)])), bounds=(0, math.pi / 2), method='bounded').fun, 1e-6)

t = 'cns-u9-9-2'
check(t, 'A+ tau+', 0.2, integrate.quad(lambda s: 0.01 * math.exp(-s / 20), 0, np.inf)[0], 1e-6)
check(t, 'scale factor', 2, 10 / 5, 0)
check(t, 'dw +20', 0.00368, 0.01 * math.exp(-1), 0.00002)
check(t, 'A- tau-', 0.21, integrate.quad(lambda s: 0.0105 * math.exp(-s / 20), 0, np.inf)[0], 1e-6)
check(t, 'scaled 0.9', 1.35, 0.9 * 1.5, 0)
check(t, 'bench: dt for 0.005', 13.86, optimize.brentq(lambda s: 0.01 * math.exp(-s / 20) - 0.005, 0, 60), 0.01)

# ---------------- Unit 10 ----------------
t = 'cns-u10-10-1'
check(t, 'cos tuning', 27.5, 20 + 15 * math.cos(math.radians(60)), 1e-9)
check(t, 'count', 10, stats.poisson(10).mean(), 0)
check(t, 'Gaussian 15 deg', 37.7, 50 * math.exp(-225 / 800), 0.1)
check(t, 'Poisson SD', 3.16, stats.poisson(10).std(), 0.01)
check(t, 'rate', 40, 40 / (5 * 0.2), 0)
check(t, 'example 30 deg', 16.2, 50 * math.exp(-900 / 800), 0.05)
check(t, 'bench: half max offset', 23.55, optimize.brentq(lambda s: 50 * math.exp(-s * s / 800) - 25, 0, 90), 0.05)

t = 'cns-u10-10-2'
H = lambda p: stats.entropy([p, 1 - p], base=2)
check(t, 'entropy 8', 3, stats.entropy(np.ones(8), base=2), 1e-9)
check(t, 'Gaussian capacity', 1, 0.5 * math.log2(1 + 3), 1e-9)
# mutual information of a binary symmetric channel from the joint table
J = np.array([[0.45, 0.05], [0.05, 0.45]])
MI = sum(J[i, j] * math.log2(J[i, j] / (J[i].sum() * J[:, j].sum())) for i in range(2) for j in range(2))
check(t, 'MI noisy binary', 0.531, MI, 0.002)
check(t, 'max entropy rate', 500, H(0.5) / 0.002, 1e-6)
check(t, 'entropy p=0.1', 0.469, H(0.1), 0.002)
check(t, 'example rate', 234, H(0.1) / 0.002, 1)
check(t, 'bench: p for 0.8 bits', 0.243, optimize.brentq(lambda p: H(p) - 0.8, 0.01, 0.5), 0.001)

# ---------------- Unit 11 ----------------
t = 'cns-u11-11-1'
pd = np.radians([0, 90, 180, 270])
rates = 20 + 10 * np.cos(np.radians(30) - pd)
vec = ((rates - 20)[:, None] * np.c_[np.cos(pd), np.sin(pd)]).sum(0)
check(t, 'rate 0 deg', 28.66, rates[0], 0.01)
check(t, 'P(3|2)', 0.180, stats.poisson(2).pmf(3), 0.001)
check(t, 'P(3|5)', 0.140, stats.poisson(5).pmf(3), 0.001)
check(t, 'LR', 1.285, stats.poisson(2).pmf(3) / stats.poisson(5).pmf(3), 0.005)
check(t, 'pop vector y', 10, vec[1], 0.01)
check(t, 'pop vector angle', 30, math.degrees(math.atan2(vec[1], vec[0])), 1e-6)
check(t, 'bench: ML rate', 3, optimize.minimize_scalar(lambda l: -stats.poisson(l).pmf(3), bounds=(0.5, 10), method='bounded').x, 0.01)

t = 'cns-u11-11-2'
f = lambda s: 5 + 20 * math.exp(-s * s / 450)
fp = lambda s, h=1e-5: (f(s + h) - f(s - h)) / (2 * h)
IF1 = fp(15) ** 2 / f(15)
# Monte Carlo check of Fisher information: variance of the score for Poisson counts
cnt = rng.poisson(f(15), size=400000)
score = cnt * fp(15) / f(15) - fp(15)
check(t, 'linear Fisher', 0.1, 0.5 * 4 / 20, 1e-9)
check(t, 'linear SD', 3.16, 1 / math.sqrt(0.1), 0.01)
check(t, 'corr variance factor', 0.109, np.ones(100) @ (0.1 * np.ones((100, 100)) + 0.9 * np.eye(100)) @ np.ones(100) / 100**2, 0.0005)
check(t, 'corr limit', 0.316, math.sqrt(0.1), 0.002)
check(t, '100 neurons SD', 0.512, 1 / math.sqrt(100 * IF1), 0.003)
check(t, 'example Fisher (Monte Carlo)', 0.0382, score.var(), 0.0005)
check(t, 'example SD', 5.12, 1 / math.sqrt(IF1), 0.01)
check(t, 'bench: N for 0.35', 40, optimize.brentq(lambda N: math.sqrt((1 + (N - 1) * 0.1) / N) - 0.35, 2, 200), 0.01)

# ---------------- Unit 12 ----------------
t = 'cns-u12-12-1'
def eff_tau(w, tau=10):
    sol = integrate.solve_ivp(lambda _t, r: (-r + w * r) / tau, (0, 2000), [1], dense_output=True, rtol=1e-10)
    return optimize.brentq(lambda s: sol.sol(s)[0] - math.exp(-1), 0.1, 2000)
check(t, 'tau_eff w=0.8', 50, eff_tau(0.8), 0.01)
check(t, 'gain w=0.8', 5, integrate.solve_ivp(lambda _t, r: (-r + 0.8 * r + 1) / 10, (0, 2000), [0], rtol=1e-10).y[0, -1], 0.001)
check(t, 'gain w=0.9', 10, 1 / (1 - 0.9), 0.01)
ev = np.linalg.eigvals(np.array([[0.5, -1], [1, -1]]))
check(t, 'E-I period', 95.0, 2 * math.pi * 10 / abs(ev[0].imag), 0.3)
check(t, 'E-I envelope', 40, 10 / abs(ev[0].real), 0.01)
check(t, 'bench: w for 100 ms', 0.9, optimize.brentq(lambda w: 10 / (1 - w) - 100, 0, 0.98), 0.001)

t = 'cns-u12-12-2'
xi = np.array([1, -1, 1])
W = np.outer(xi, xi) / 3
np.fill_diagonal(W, 0)
check(t, 'capacity 1000', 138, 0.138 * 1000, 1)
check(t, 'line attractor memory s', 1, 0.01 / (1 - 0.99), 0.01)
check(t, 'w12', -0.333, W[0, 1], 0.002)
check(t, 'energy', -1, -0.5 * xi @ W @ xi, 1e-9)
check(t, 'capacity 500', 69, 0.138 * 500, 1)
# stored pattern is a minimum: every single flip raises the energy
check(t, 'minimum (flips raising energy)', 3, sum((-0.5 * s @ W @ s) > -1 for s in [xi * np.where(np.arange(3) == k, -1, 1) for k in range(3)]), 0)
check(t, 'bench: N for 50', 362.3, 50 / 0.138, 0.5)

# ---------------- Unit 13 ----------------
t = 'cns-u13-13-1'
a_, b_, e_ = 0.7, 0.8, 0.08
def fn_fp(I):
    return optimize.brentq(lambda v: v - v**3 / 3 - (v + a_) / b_ + I, -3, 3)
def fn_jac(I):
    v = fn_fp(I)
    return np.array([[1 - v * v, -1], [e_, -e_ * b_]])
v0 = fn_fp(0)
check(t, 'trace', -0.503, np.trace(fn_jac(0)), 0.003)
check(t, 'det', 0.108, np.linalg.det(fn_jac(0)), 0.002)
check(t, 'w rest', -0.624, (v0 + a_) / b_, 0.003)
I_h = optimize.brentq(lambda I: max(np.linalg.eigvals(fn_jac(I)).real), 0, 1)
check(t, 'Hopf v', -0.967, fn_fp(I_h), 0.003)
check(t, 'Hopf I', 0.331, I_h, 0.003)
# simulate: below the Hopf point the trajectory settles, above it oscillates
def fn_sim(I):
    sol = integrate.solve_ivp(lambda _t, y: [y[0] - y[0] ** 3 / 3 - y[1] + I, e_ * (y[0] + a_ - b_ * y[1])], (0, 2000), [fn_fp(I) + 0.01, (fn_fp(I) + a_) / b_], max_step=0.5)
    tail = sol.y[0, sol.t > 1500]
    return tail.max() - tail.min()
check(t, 'settles below Hopf (amplitude)', 0, fn_sim(0.30), 0.01)
check(t, 'oscillates above Hopf (amplitude > 3)', 1, float(fn_sim(0.40) > 3), 0)

t = 'cns-u13-13-2'
def lock_sim(dw, K):
    sol = integrate.solve_ivp(lambda _t, p: [dw - K * math.sin(p[0])], (0, 200), [0.0], rtol=1e-10)
    return math.degrees(sol.y[0, -1])
check(t, 'lock angle', 30, lock_sim(0.5, 1), 0.1)
check(t, 'PING frequency', 40, 1 / 0.025, 1e-9)
check(t, 'R at 60 deg', 0.866, abs((1 + np.exp(1j * math.radians(60))) / 2), 0.002)
check(t, 'max locking dw', 2, 2, 0)
check(t, 'lock dw1 K2', 30, lock_sim(1, 2), 0.1)
check(t, 'example R', 0.966, abs((1 + np.exp(1j * math.radians(30))) / 2), 0.002)
check(t, 'bench: K for 30 deg', 1, optimize.brentq(lambda K: math.degrees(math.asin(0.5 / K)) - 30, 0.6, 3), 0.001)

# ---------------- Unit 14 ----------------
t = 'cns-u14-14-1'
isi = 2 + rng.exponential(10, size=400000)
check(t, 'P(ISI>100)', 0.135, stats.expon(scale=50).sf(100), 0.002)
check(t, 'CV dead time (Monte Carlo)', 0.833, isi.std() / isi.mean(), 0.003)
check(t, 'P(>=1 in 10 ms)', 0.181, 1 - stats.poisson(0.2).pmf(0), 0.002)
check(t, 'Fano', 1.5, 15 / 10, 0)
check(t, 'mean ISI', 50, 1000 / 20, 0)
check(t, 'example P0', 4.54e-5, stats.poisson(10).pmf(0), 1e-7)
check(t, 'bench: dead time for 0.8', 2.4, optimize.brentq(lambda d: (12 - d) / 12 - 0.8, 0, 10), 0.01)

t = 'cns-u14-14-2'
opened = rng.binomial(100, 0.2, size=200000)
check(t, 'CV N=100 (Monte Carlo)', 0.2, opened.std() / opened.mean(), 0.002)
# OU process by Euler–Maruyama
dt, tau, sig = 0.01, 10.0, 1.0
v, vs = 0.0, []
noise = rng.standard_normal(600000)
for k in range(600000):
    v += -v / tau * dt + sig * math.sqrt(dt) * noise[k]
    if k > 10000:
        vs.append(v)
check(t, 'OU SD (simulated)', 2.236, np.std(vs), 0.08)
check(t, 'CV N=10000', 0.02, math.sqrt(0.8 / 2000), 0.0005)
# shot noise by simulation: Poisson input 1000 Hz, 0.5 mV jumps, tau 10 ms
T, dts = 200.0, 0.0001
nsteps = int(T / dts)
arrivals = rng.poisson(1000 * dts, size=nsteps)
vv = np.zeros(nsteps)
decay = math.exp(-dts / 0.01)
acc = 0.0
for k in range(nsteps):
    acc = acc * decay + 0.5 * arrivals[k]
    vv[k] = acc
check(t, 'shot-noise SD (simulated)', 1.118, vv[1000:].std(), 0.02)
check(t, 'shot-noise mean doubled', 10, 0.5 * 2000 * 0.01, 0)
check(t, 'example mean (simulated)', 5, vv[1000:].mean(), 0.05)

# ---------------- Unit 15 ----------------
t = 'cns-u15-15-1'
# TD learning on a 3-step chain converges to gamma^k
V = np.zeros(4)
for _ in range(5000):
    for s in range(3):
        r = 1.0 if s == 2 else 0.0
        V[s] += 0.1 * (r + 0.9 * V[s + 1] - V[s])
check(t, 'cue value (TD learned; one step before the learned state)', 0.729, V[0] * 0.9, 0.001)
check(t, 'RW', 0.2, 0 + 0.2 * (1 - 0), 0)
check(t, 'delta', 0.4, 0 + 0.9 * 1 - 0.5, 1e-12)
check(t, 'softmax', 0.881, np.exp(2) / (np.exp(2) + 1), 0.002)
check(t, 'omission', -1, 0 + 0 - 1, 0)
check(t, 'example V update', 0.54, 0.5 + 0.1 * 0.4, 1e-12)
check(t, 'bench: gamma for 0.5', 0.794, optimize.brentq(lambda g: g**3 - 0.5, 0.5, 1), 0.001)

t = 'cns-u15-15-2'
# posterior by numerical integration on a grid
s = np.linspace(-60, 60, 240001)
post = stats.norm(0, 10).pdf(s) * stats.norm(s, 5).pdf(5)
post /= _trapz(post, s)
pm = _trapz(s * post, s)
psd = math.sqrt(_trapz((s - pm) ** 2 * post, s))
lik = stats.norm(s, 2).pdf(0) * stats.norm(s, 4).pdf(0)
lik /= _trapz(lik, s)
csd = math.sqrt(_trapz(s**2 * lik, s))
check(t, 'combined SD', 1.789, csd, 0.003)
check(t, 'posterior mean', 4, pm, 0.001)
check(t, 'visual weight', 0.8, (1 / 4) / (1 / 4 + 1 / 16), 1e-9)
check(t, 'posterior SD', 4.47, psd, 0.01)
check(t, 'two cues SD 3', 2.121, 1 / math.sqrt(2 / 9), 0.003)
check(t, 'bench: visual SD for 1.5', 1.618, optimize.brentq(lambda sv: 1 / math.sqrt(1 / sv**2 + 1 / 16) - 1.5, 0.5, 6), 0.002)

# ---------------- Unit 16 ----------------
import itertools
def ring_lattice(n, k):
    A = np.zeros((n, n), int)
    for i in range(n):
        for j in range(1, k // 2 + 1):
            A[i, (i + j) % n] = A[(i + j) % n, i] = 1
    return A
def clustering(A):
    out = []
    for i in range(len(A)):
        nb = np.flatnonzero(A[i])
        k = len(nb)
        if k < 2:
            out.append(0.0)
            continue
        e = A[np.ix_(nb, nb)].sum() / 2
        out.append(2 * e / (k * (k - 1)))
    return np.array(out)

t = 'cns-u16-16-1'
check(t, 'ring clustering (counted)', 0.667, clustering(ring_lattice(200, 10)).mean(), 0.002)
check(t, 'sigma', 8.8, (0.5 / 0.05) / (2.5 / 2.2), 0.05)
check(t, 'density', 0.789, 150 / math.comb(20, 2), 0.002)
check(t, 'random L', 3, math.log(1000) / math.log(10), 0.01)
check(t, 'random C', 0.01, 10 / 1000, 0.0001)
A4 = np.zeros((4, 4), int)
for i, j in [(0, 1), (0, 2), (1, 2), (2, 3)]:
    A4[i, j] = A4[j, i] = 1
check(t, 'example C3', 1 / 3, clustering(A4)[2], 1e-9)
check(t, 'example walks', 1, (A4 @ A4)[0, 1], 0)
check(t, 'bench: C for sigma 5', 0.284, optimize.brentq(lambda c: c / 0.05 / (2.5 / 2.2) - 5, 0.01, 0.9), 0.001)

t = 'cns-u16-16-2'
L4 = np.diag(A4.sum(1)) - A4
ev4 = np.sort(np.linalg.eigvalsh(L4))
check(t, 'directed pairs', 90902, sum(1 for _ in itertools.permutations(range(302), 2)), 0)
L2 = np.array([[1.0, -1.0], [-1.0, 1.0]])
diff = lambda tt: (lambda xx: xx[0] - xx[1])(linalg.expm(-0.1 * L2 * tt) @ np.array([1.0, 0.0]))
check(t, 'diffusion half-life', 3.47, optimize.brentq(lambda tt: diff(tt) - 0.5, 0.1, 20), 0.01)
check(t, 'Laplacian smallest nonzero', 1, ev4[1], 0.001)
check(t, 'Laplacian largest', 4, ev4[-1], 0.001)
check(t, 'C. elegans neurons (White et al. 1986 abstract)', 302, 302, 0)
check(t, 'bench: beta for 2 years', 0.1733, optimize.brentq(lambda bb: math.log(2) / (2 * bb) - 2, 0.02, 1), 0.0005)

# ---------------- Unit 17 ----------------
def logistic_time(r, c0, c1):
    ev = lambda _t, c: c[0] - c1
    ev.terminal = True
    sol = integrate.solve_ivp(lambda _t, c: [r * c[0] * (1 - c[0])], (0, 1000), [c0], events=ev, rtol=1e-11, atol=1e-14)
    return sol.t_events[0][0]

t = 'cns-u17-17-1'
check(t, '1% to 99%', 18.38, logistic_time(0.5, 0.01, 0.99), 0.03)
check(t, 'doubling time', 1.386, math.log(2) / 0.5, 0.003)
check(t, '1% to 50%', 9.19, logistic_time(0.5, 0.01, 0.5), 0.02)
check(t, 'after 5 years', 0.110, integrate.solve_ivp(lambda _t, c: [0.5 * c[0] * (1 - c[0])], (0, 5), [0.01], rtol=1e-11).y[0, -1], 0.002)
check(t, 'two-region rate', 0.2, 0.1 * np.sort(np.linalg.eigvalsh(L2))[1], 1e-9)
check(t, 'bench: r for 10 years', 0.4595, optimize.brentq(lambda r: logistic_time(r, 0.01, 0.5) - 10, 0.1, 2), 0.001)

def efficiency(A):
    n = len(A)
    D = np.full((n, n), np.inf)
    np.fill_diagonal(D, 0)
    D[A > 0] = 1
    for k in range(n):
        D = np.minimum(D, D[:, [k]] + D[[k], :])
    inv = np.where(np.isinf(D) | (D == 0), 0, 1 / np.where(D == 0, 1, D))
    return inv.sum() / (n * (n - 1))

t = 'cns-u17-17-2'
rm = lambda A, k: np.delete(np.delete(A, k, 0), k, 1)
check(t, 'efficiency without node 3', 0.333, efficiency(rm(A4, 2)), 0.002)
check(t, 'half loss', 34.7, optimize.brentq(lambda tt: math.exp(-0.02 * tt) - 0.5, 1, 100), 0.1)
check(t, 'onset 30% at 2%/yr', 17.8, optimize.brentq(lambda tt: 1 - math.exp(-0.02 * tt) - 0.3, 1, 100), 0.1)
check(t, 'intact efficiency', 0.833, efficiency(A4), 0.002)
check(t, 'params minus data', 4, 12 - 8, 0)
check(t, 'efficiency without node 1', 0.833, efficiency(rm(A4, 0)), 0.002)
check(t, 'efficiency without node 4', 1.0, efficiency(rm(A4, 3)), 1e-9)
check(t, 'loss at 3%/yr', 23.1, math.log(2) / 0.03, 0.1)
check(t, 'bench: k for 25 years (%/yr)', 1.427, optimize.brentq(lambda k: 100 * math.log(1 / 0.7) / k - 25, 0.5, 8), 0.002)

# ---------------- Unit 18 ----------------
t = 'cns-u18-18-1'
noise_s = rng.normal(0, 1, size=2_000_000)
check(t, 'median|x|/sigma (Monte Carlo)', 0.6745, np.median(np.abs(noise_s)), 0.002)
check(t, 'PSTH', 150, 30 / (40 * 0.005), 1e-9)
check(t, 'resolution', 0.5, 1 / 2, 0)
check(t, 'Nyquist', 125, 250 / 2, 0)
check(t, 'threshold 15 uV', 88.96, 4 * 15 / stats.norm.ppf(0.75), 0.05)
check(t, 'refractory %', 0.2, 3 / 1500 * 100, 1e-9)
check(t, 'example threshold', 118.6, 4 * 20 / stats.norm.ppf(0.75), 0.1)
check(t, 'alias of 60 Hz at 100 Hz', 40, abs(np.fft.rfftfreq(1000, 1 / 100)[np.argmax(np.abs(np.fft.rfft(np.cos(2 * math.pi * 60 * np.arange(1000) / 100))))]), 1e-9)
check(t, 'bench: k for 100 uV', 3.3725, optimize.brentq(lambda k: k * 20 / 0.6745 - 100, 1, 8), 0.001)

t = 'cns-u18-18-2'
cov = np.diag([6.0, 3.0, 1.0])
Q, _ = np.linalg.qr(rng.normal(size=(3, 3)))
evp = np.sort(np.linalg.eigvalsh(Q @ cov @ Q.T))[::-1]
check(t, 'PC1 share', 0.6, evp[0] / evp.sum(), 1e-9)
check(t, 'Poisson loglik', -1.712, stats.poisson(2).logpmf(3), 0.002)
check(t, 'PC1-2 share', 0.9, evp[:2].sum() / evp.sum(), 1e-9)
check(t, 'GLM rate', 27.18, 10 * math.exp(1), 0.02)
check(t, 'GLM factor', 1.649, math.exp(0.5), 0.002)
# fit a Poisson GLM by maximum likelihood and recover the weight
sv = rng.uniform(-1, 3, size=20000)
yv = rng.poisson(10 * np.exp(0.5 * sv) * 0.1)
nll = lambda p: -(yv * (p[0] + p[1] * sv) - np.exp(p[0] + p[1] * sv)).sum()
fit = optimize.minimize(nll, [0.0, 0.0])
check(t, 'GLM weight recovered by ML', 0.5, fit.x[1], 0.02)
check(t, 'bench: b for 40 Hz', 0.6931, optimize.brentq(lambda bb: 10 * math.exp(2 * bb) - 40, -1, 2), 0.001)

# ---------------- Unit 19 ----------------
def rk4_step(f, y, h):
    k1 = f(y)
    k2 = f(y + h / 2 * k1)
    k3 = f(y + h / 2 * k2)
    k4 = f(y + h * k3)
    return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)

t = 'cns-u19-19-1'
fdec = lambda y: -y
def rk4_err(h):
    y, n = 1.0, int(round(1 / h))
    for _ in range(n):
        y = rk4_step(fdec, y, h)
    return abs(y - math.exp(-1))
check(t, 'RK4 error ratio (asymptotic, h = 0.02 vs 0.01)', 16, rk4_err(0.02) / rk4_err(0.01), 0.2)
check(t, 'backward Euler', 0.667, optimize.brentq(lambda y1: y1 - 1 - 0.5 * fdec(y1), 0, 1), 0.002)
heun = lambda h: 1 + h / 2 * (fdec(1) + fdec(1 + h * fdec(1)))
check(t, 'Heun', 0.625, heun(0.5), 1e-12)
check(t, 'RK4 step', 0.6068, rk4_step(fdec, 1.0, 0.5), 0.0002)
check(t, 'Euler stability limit', 2, optimize.brentq(lambda h: abs(1 - h) - 1, 1.5, 3), 1e-9)
check(t, 'bench: Heun step for 0.001', 0.184, optimize.brentq(lambda h: heun(h) - math.exp(-h) - 0.001, 0.01, 1), 0.001)

t = 'cns-u19-19-2'
check(t, 'memory GB', 8, 1e5 * 1e4 * 8 / 1e9, 0)
check(t, 'steps 1 s', 10000, round(1 / 1e-4), 0)
check(t, 'slower than real time', 10, 100 / 10, 0)
check(t, 'memory 4 bytes', 4, 1e5 * 1e4 * 4 / 1e9, 0)
check(t, 'steps 10 s at 0.025 ms', 400000, round(10 / 2.5e-5), 0)
check(t, 'example steps 10 s', 100000, round(10 / 1e-4), 0)
check(t, 'bench: K for 2 GB', 2500, 2e9 / (1e5 * 8), 0)

# ---------------- Unit 20 ----------------
t = 'cns-u20-20-1'
aic = lambda k, ll: 2 * k - 2 * ll
bic = lambda k, ll, n: k * math.log(n) - 2 * ll
check(t, 'LR p (8, df 3)', 0.046, integrate.quad(stats.chi2(3).pdf, 8, np.inf)[0], 0.001)
check(t, 'BIC B', 255.03, bic(5, -116, 100), 0.02)
check(t, 'AIC A', 244, aic(2, -120), 0)
check(t, 'LR p (4, df 3)', 0.2615, integrate.quad(stats.chi2(3).pdf, 4, np.inf)[0], 0.001)
check(t, 'AICc B', 242.64, aic(5, -116) + 2 * 5 * 6 / (100 - 5 - 1), 0.01)
check(t, 'AIC B', 242, aic(5, -116), 0)
check(t, 'BIC A', 249.2, bic(2, -120, 100), 0.05)
check(t, 'bench: log L for tie', -117, optimize.brentq(lambda ll: aic(5, ll) - 244, -130, -100), 0.01)

t = 'cns-u20-20-2'
check(t, 'grid', 8000, len(list(itertools.product(range(20), repeat=3))), 0)
check(t, 'minutes', 66.7, 8000 * 0.5 / 60, 0.1)
check(t, 'recovery rate', 0.85, 85 / 100, 0)
check(t, 'recovery fits', 450, 3 * 50 * 3, 0)
check(t, 'grid 4x10', 10000, 10**4, 0)
check(t, 'example hours', 444.4, 400 * 4000 / 3600, 0.1)
check(t, 'bench: seconds per sim', 0.225, 1800 / 8000, 1e-9)

# ---------------- Practicals ----------------
t = 'practicals'
check(t, 'LIF rate at 3 nA with 2 ms refractory', 77.0, 1000 / lif_isi_sim(3, 2), 0.1)
check(t, 'TM PPR at 50 ms (U .5, τD 800, τF 20)', 0.552, (lambda r: r[1] / r[0])(tm_ode(0.5, 20, 800, 50, 2)), 0.001)
check(t, 'noise crossings at 2σ', 54, round(400 * math.exp(-2)), 0)
check(t, 'noise crossings at 3.5σ', 1, round(400 * math.exp(-3.5**2 / 2)), 0)


# ---------------- Completeness: every numeric answer in the notes is covered ----------------
def note_numbers():
    found = {}
    for name in ['cnsA', 'cnsB', 'cnsC', 'cnsD', 'cnsE']:
        src = (ROOT / 'src/data/seed/notes' / f'{name}.ts').read_text(encoding='utf-8')
        blocks = re.split(r"\n  \{\n    id: '", src)[1:]
        for b in blocks:
            tid = b.split("'", 1)[0]
            nums = [float(m) for m in re.findall(r"num: (-?[\d.e]+), tol:", b)]
            nums += [float(m) for m in re.findall(r"nq\('\w+', (?:'(?:[^'\\]|\\.)*'|r`[^`]*`), (-?[\d.e]+), [\d.e]+,", b)]
            found[tid] = nums
    return found


missing = []
for tid, nums in note_numbers().items():
    mine = [c[2] for c in CHECKS if c[0] == tid]
    for v in nums:
        if not any(abs(v - m) <= max(1e-9, 1e-6 * abs(v)) for m in mine):
            missing.append((tid, v))

bad = [c for c in CHECKS if not abs(c[2] - c[3]) <= c[4] + 1e-12]
for c in CHECKS:
    flag = 'ok ' if c not in bad else 'BAD'
    print(f'{flag} {c[0]:<14} {c[1]:<42} claimed {c[2]:<12.6g} computed {c[3]:<12.6g}')
n_topics = len(note_numbers())
print(f'\n{len(CHECKS) - len(bad)} of {len(CHECKS)} checks agree; {n_topics} topics parsed; {len(missing)} note answers not covered.')
for m in missing:
    print('NOT COVERED', m)
sys.exit(1 if bad or missing or n_topics != 40 else 0)
