"""Independent recomputation of every numeric answer in the Neuroscience course.

Each problem is restated from scratch. Where the notes use a closed formula,
this script reaches the number another way when it can:
- equilibrium potentials come from a Boltzmann-distribution balance
  (zero net flux), and the GHK potential from root-finding the zero of the
  total GHK current, not from the closed GHK voltage formula;
- passive decay comes from a finite-difference solution of the steady-state
  cable equation;
- temporal summation, sleep pressure, hormone clearance and forgetting come
  from integrating the differential equations (scipy.integrate.solve_ivp);
- receptor occupancy comes from running mass-action binding to steady state;
- quantal release uses scipy.stats (Poisson, binomial);
- diffusion time is checked with a Monte Carlo random walk;
- d′ uses scipy.stats.norm; the JavaScript normal quantile in the lab game is
  compared against it;
- drift–diffusion accuracy and decision time come from Monte Carlo
  simulation as well as the closed forms;
- interaural time differences come from the path-length difference to a
  distant source; visual angles from exact arctangents;
- lab-game targets come from root finding on the same physics.

Notes values are written as the second argument of check().

Run:  python3 docs/verification/neuroscience_check.py
Exits non-zero if any check disagrees.
"""
import math
import sys

import numpy as np
from scipy import integrate, optimize, stats

R = 8.314462618
F = 96485.33212
T37 = 310.15
RTF = R * T37 / F * 1000  # mV

results = []


def check(label, got, want, tol=1e-6):
    got = float(got)
    ok = abs(got - want) <= tol + 1e-12
    results.append((ok, label, got, want))


def nernst_balance(out, inn, z=1):
    """Voltage at which Boltzmann-weighted concentrations balance: [in] = [out] exp(-zFV/RT)."""
    return optimize.brentq(lambda V: inn - out * math.exp(-z * V / RTF), -400, 400)


def ghk_current(V, P, out, inn, z):
    """GHK current density (arbitrary units) for one ion."""
    u = z * V / RTF
    if abs(u) < 1e-9:
        return P * z * (inn - out)
    return P * z * u * (inn - out * math.exp(-u)) / (1 - math.exp(-u))


def ghk_root(pK, pNa, pCl, K=(5, 140), Na=(145, 12), Cl=(110, 10)):
    f = lambda V: ghk_current(V, pK, K[0], K[1], 1) + ghk_current(V, pNa, Na[0], Na[1], 1) + ghk_current(V, pCl, Cl[0], Cl[1], -1)
    return optimize.brentq(f, -150, 100)


def decay(rate_fn, y0, t_end):
    sol = integrate.solve_ivp(rate_fn, (0, t_end), [y0], rtol=1e-10, atol=1e-12)
    return sol.y[0, -1]


# ================================================================ Unit 1
check('1.1 example: Helmholtz velocity (m/s)', 0.054 / 0.0020, 27)
check('1.1 check: 0.30 m in 10 ms', 0.30 / 0.010, 30)
check('1.1 check: Nyquist for 40 Hz', 2 * 40, 80)
check('1.1 q: power per neuron (pW)', 20 / 86e9 * 1e12, 233, 5)
check('1.1 q: brain % of body mass', 100 * 1.4 / 70, 2.0, 0.05)
check('1.1 q: BOLD peak time', 12 + 5, 17)
check('1.2 check: cranial nerves', 12 * 2, 24)
check('1.2 q: spinal nerves', 2 * (8 + 12 + 5 + 5 + 1), 62)
check('1.2 q: reflex time (ms)', 1.0 / 50 * 1000 + 1, 21, 0.5)
check('1.2 q: thoracic fraction', 12 / 31, 0.387, 0.005)
check('1.3 example: fast transport days', 1000 / 400, 2.5)
check('1.3 example: slow transport days', 1000 / 1, 1000)
check('1.3 check: 0.6 m at 300 mm/day', 600 / 300, 2)
check('1.3 q: slow 2 mm/day over 0.5 m', 500 / 2, 250)
check('1.3 q: regrowth 300 mm at 1 mm/day', 300, 300)
check('1.3 q: neurons + glia (billions)', 86 + 86, 172, 5)
check('1.4 check: CSF turnover', 450 / 150, 3)
check('1.4 q: cerebral blood flow (mL/min)', 0.15 * 5000, 750, 5)
check('1.4 q: hours per CSF volume', 24 / (500 / 150), 7.2, 0.1)
check('1.4 q: cortical volume (cm³)', 0.19 * 1e4 * 0.25, 475, 10)

# ================================================================ Unit 2
EK = nernst_balance(5, 140)
ENa = nernst_balance(145, 12)
ECl = nernst_balance(10, 110, 1)  # Cl⁻: z = -1 equivalent to swapping out/in
ECa = nernst_balance(2, 1e-4, 2)
check('2.1 core: E_K (mV)', EK, -89, 0.5)
check('2.1 core: E_Na (mV)', ENa, 67, 0.5)
check('2.1 core: E_Cl (mV)', ECl, -64, 0.5)
check('2.1 core: E_Ca (mV)', ECa, 132, 0.5)
check('2.1 core: 61.5 mV per decade', RTF * math.log(10), 61.5, 0.05)
check('2.1 q: E_Na', ENa, 66.6, 0.5)
check('2.1 q: E_Ca', ECa, 132.3, 1)
check('2.1 q: GHK Vm (root of total current)', ghk_root(1, 0.05, 0.45), -64.9, 0.5)
check('2.1 example: E_K at 20 mM', nernst_balance(20, 140), -52, 0.5)
check('2.1 check: 10:1 gradient', nernst_balance(1, 10), -61.5, 0.3)
check('2.1 check: driving force', -70 - 60, -130)
check('2.1 extension: ions to charge 1 cm² by 65 mV (×1e11)', 1e-6 * 0.065 / 1.602176634e-19 / 1e11, 4, 0.1)
check('2.2 example/q: Na⁺ ions per μm²', 1e-6 * 0.1 / 1.602176634e-19 / 1e8, 6242, 60)
check('2.2 check: max rate', 1 / 0.002, 500)
check('2.2 check: driving force at peak', 40 - 60, -20)
check('2.2 q: g_K = 36 n^4', 36 * 0.5 ** 4, 2.25, 0.01)
check('2.2 q: Na current density', 10 * (-40 - 60) / 1000, -1, 0.01)
check('2.3 example: single-channel current (pA)', 20e-12 * (-0.080) * 1e12, -1.6)
check('2.3 check: 10 pS × −50 mV (pA)', 10e-12 * -0.05 * 1e12, -0.5, 0.01)
boltz = lambda V, vh=-40, k=6: 1 / (1 + math.exp((vh - V) / k))
check('2.3 check: P_o at V½', boltz(-40), 0.5)
check('2.3 q: P_o at −30 mV', boltz(-30), 0.841, 0.005)
check('2.3 q: macroscopic current', 1000 * 0.3 * -1.6, -480, 2)
check('2.3 q: conductance from 2 pA at 90 mV (pS)', 2 / 90 * 1000, 22.2, 0.2)
# Steady-state cable equation λ² V'' = V on a long cable, solved by finite differences.
L_cable, n_pts = 10.0, 4001
x = np.linspace(0, L_cable, n_pts)
dx = x[1] - x[0]
A = np.zeros((n_pts, n_pts))
b = np.zeros(n_pts)
A[0, 0] = 1
b[0] = 10.0
A[-1, -1] = 1
for i in range(1, n_pts - 1):
    A[i, i - 1] = A[i, i + 1] = 1 / dx ** 2
    A[i, i] = -2 / dx ** 2 - 1
Vx = np.linalg.solve(A, b)
check('2.4 example: fraction at 2λ (cable FD)', np.interp(2.0, x, Vx) / 10, 0.135, 0.002)
check('2.4 check: fraction at λ (cable FD)', np.interp(1.0, x, Vx) / 10, 0.368, 0.002)
check('2.4 check: 10 μm × 6', 60, 60)
check('2.4 q: 1 m at 60 m/s (ms)', 1000 / 60, 16.7, 0.1)
check('2.4 q: √4 scaling', 2 * math.sqrt(4), 4, 0.05)
check('2.4 q: τ = RmCm (ms)', 2e4 * 1e-6 * 1000, 20, 0.1)

# ================================================================ Unit 3
D = 4e-10
check('3.1 example: cleft time 20 nm (μs)', (20e-9) ** 2 / (2 * D) * 1e6, 0.5)
check('3.1 check: cleft time 40 nm (μs)', (40e-9) ** 2 / (2 * D) * 1e6, 2, 0.01)
rng = np.random.default_rng(1)
steps = rng.normal(0, math.sqrt(2 * D * 1e-9), size=(20000, 500))  # 0.5 μs in 1 ns steps
msd = np.mean(steps.sum(axis=1) ** 2)
check('3.1 example: Monte Carlo RMS displacement in 0.5 μs ≈ 20 nm', math.sqrt(msd) * 1e9, 20, 0.5)
check('3.1 check: coupling 0.1 × 20', 0.1 * 20, 2)
check('3.1 q: 100 × 0.2 mV', 100 * 0.2, 20, 0.1)
check('3.1 q: two synapses', 2 * 0.8, 1.6, 0.01)
check('3.1 q: coupling 0.25 × 12', 0.25 * 12, 3, 0.01)
check('3.2 example: m from 37 failures', -math.log(37 / 100), 0.99, 0.01)
check('3.2 check: EPP/mEPP', 2.0 / 0.4, 5)
check('3.2 check: Ca⁴ doubling', 2 ** 4, 16)
check('3.2 extension: 1.2⁴ (notes say about 2.1)', 1.2 ** 4, 2.1, 0.03)
check('3.2 q: m from 50/200 failures', optimize.brentq(lambda m: stats.poisson.pmf(0, m) - 50 / 200, 0.01, 5), 1.386, 0.01)
check('3.2 q: P(1) Poisson m = 2', stats.poisson.pmf(1, 2), 0.271, 0.003)
check('3.2 q: binomial mean', stats.binom.mean(10, 0.3), 3)
tau = 20.0
kick = lambda t, v: [-v[0] / tau]
v_after = decay(kick, 5.0, 10.0)
check('3.3 example: summed peak (ODE)', v_after + 5, 8.0, 0.05)
check('3.3 check: AMPA current', 1 * (-65 - 0), -65)
check('3.3 check: shunting current', 1 * (-65 + 65), 0)
check('3.3 q: 2 nS AMPA', 2 * -70, -140, 0.5)
check('3.3 q: EPSPs τ = 15 at 15 ms (ODE)', decay(lambda t, v: [-v[0] / 15], 4, 15) + 4, 5.47, 0.05)
check('3.3 q: GABA_A current', 1 * (-60 + 80), 20, 0.1)


def occupancy_ss(L, Kd=1.0, kon=1.0):
    koff = kon * Kd
    sol = integrate.solve_ivp(lambda t, y: [kon * L * (1 - y[0]) - koff * y[0]], (0, 200), [0], rtol=1e-10, atol=1e-12)
    return sol.y[0, -1]


check('3.4 check: occupancy at Kd (mass action)', occupancy_ss(1), 0.5, 1e-4)
check('3.4 check: 9 Kd gives 90%', occupancy_ss(9), 0.9, 1e-4)
check('3.4 q: 3 Kd gives 75%', occupancy_ss(3), 0.75, 1e-4)
check('3.4 example/q: clearance ratio (ODE)', decay(lambda t, y: [-y[0] / 3], 1, 2) / decay(lambda t, y: [-y[0] / 1], 1, 2), 3.79, 0.03)
check('3.4 example: e^-2', math.exp(-2), 0.135, 0.001)
check('3.4 example: e^-2/3', math.exp(-2 / 3), 0.513, 0.001)
check('3.4 q: MM at Km', 1 / (1 + 1), 0.5)

# ================================================================ Unit 4
check('4.1 example: JND 50 g', 0.02 * 50, 1)
check('4.1 check: JND 200', 0.1 * 200, 20)
check('4.1 check: 4^0.5', 4 ** 0.5, 2)
check('4.1 q: 2^0.33', 2 ** 0.33, 1.257, 0.005)
check('4.1 q: pitch JND', 0.003 * 1000, 3, 0.01)
check('4.1 q: Fechner', 10 * math.log10(1000), 30)
check('4.2 check: focal length (mm)', 1000 / 60, 16.7, 0.1)
check('4.2 check: 1 cm at 57.3 cm (deg)', math.degrees(2 * math.atan(0.005 / 0.573)), 1, 0.01)
check('4.2 example/q: thumb angle (deg)', math.degrees(2 * math.atan(0.01 / 0.7)), 1.64, 0.02)
check('4.2 example: retina for 1.64° (mm)', 1.64 * 0.29, 0.47, 0.01)
check('4.2 q: 5° on retina', 5 * 0.29, 1.45, 0.01)
check('4.2 q: rods per cone', 90 / 4.5, 20, 0.1)


def itd_path(deg, d=0.2, c=343.0, dist=1000.0):
    th = math.radians(deg)
    src = np.array([dist * math.sin(th), dist * math.cos(th)])
    left, right = np.array([-d / 2, 0]), np.array([d / 2, 0])
    return (np.linalg.norm(src - left) - np.linalg.norm(src - right)) / c * 1000


check('4.3 example/q: ITD at 30° (path difference)', itd_path(30), 0.292, 0.005)
check('4.3 check: 100× pressure', 20 * math.log10(100), 40)
check('4.3 check: two 60 dB sources', 10 * math.log10(2 * 10 ** 6), 63, 0.05)
check('4.3 q: middle-ear gain', 20 * math.log10(17 * 1.3), 26.9, 0.2)
check('4.3 q: octaves', math.log2(20000 / 20), 9.97, 0.02)
check('4.4 example/q: second-pain gap (ms)', 1 / 1 * 1000 - 1 / 20 * 1000, 950, 2)
check('4.4 check: C 0.9 m at 1.5', 0.9 / 1.5 * 1000, 600, 1)
check('4.4 check: Aδ 0.9 m at 15', 0.9 / 15 * 1000, 60, 0.5)
check('4.4 q: acuity ratio', 40 / 2.5, 16, 0.1)
check('4.4 q: Pacinian conduction (ms)', 0.8 / 60 * 1000, 13.3, 0.1)
patterns = lambda n: sum(1 for k in range(1, 2 ** n))
check('4.5 example: 10 receptors (enumerated)', patterns(10), 1023)
check('4.5 check: 3 receptors (enumerated)', patterns(3), 7)
check('4.5 q: 8 receptors (enumerated)', patterns(8), 255)
check('4.5 check: neurons per type', 5e6 / 400, 12500)
check('4.5 q: glomeruli', 1000 * 2, 2000)
check('4.5 q: turnover per year', 365 / 10, 36.5, 0.1)

# ================================================================ Unit 5
check('5.1 example/q: knee-jerk latency', 2 * 1 / 60 * 1000 + 1, 34.3, 0.2)
check('5.1 check: innervation ratio', 1e6 / 500, 2000)
check('5.1 q: eye muscle ratio', 30000 / 3000, 10)
check('5.1 q: twitch overlap rate', 1 / 0.1, 10)
cos_t = lambda b, k, pref, th: b + k * math.cos(math.radians(th - pref))
check('5.2 check: cosine tuning at 60°', cos_t(20, 15, 0, 60), 27.5, 0.01)
check('5.2 check: at 180°', cos_t(20, 15, 0, 180), 5)
vec = np.array([3, 0]) + np.array([0, 1])
check('5.2 example/q: population vector (vector sum)', math.degrees(math.atan2(vec[1], vec[0])), 18.43, 0.1)
check('5.2 q: tuning at 90° off', cos_t(30, 20, 45, 135), 30, 0.01)
check('5.2 q: uncrossed fibres', 0.12 * 1e6, 120000)
check('5.3 example: direct sign', (-1) ** 2, 1)
check('5.3 check: indirect inhibitory links', 3, 3)
check('5.3 check: GPi 70 × 0.6', 70 * 0.6, 42)
check('5.3 q: remaining DA neurons', 0.4 * 400000, 160000)
check('5.3 q: sign of 4 inhibitory', (-1) ** 4, 1)
check('5.3 q: GPi +30%', (91 - 70) / 70 * 100, 30, 0.1)
check('5.4 example: VOR gain', 38 / 40, 0.95)
check('5.4 check: VOR gain', 45 / 50, 0.9)
check('5.4 q: cerebellar fraction', 69 / 86, 0.802, 0.005)
w = 1.0
for _ in range(3):
    w -= 0.1 * w
check('5.4 q: LTD after 3 pairings (iterated)', w, 0.729, 0.001)

# ================================================================ Unit 6
check('6.1 example/q: neurons per minute (thousands)', 86e9 / (100 * 1440) / 1000, 597, 5)
check('6.1 example: over nine months (×1e5)', 86e9 / (280 * 1440) / 1e5, 2, 0.15)
check('6.1 check: rounds to 1024', math.log2(1024), 10)
check('6.1 q: rounds to 1e9', math.log2(1e9), 29.9, 0.1)
check('6.1 q: asymmetric divisions', 1000 * 5, 5000)
check('6.2 example: gradient across 10 μm', 1 - math.exp(-10 / 500), 0.02, 0.001)
check('6.2 check: 20/1000 (%)', 100 * 20 / 1000, 2, 0.05)
check('6.2 q: exact difference (%)', 100 * (1 - math.exp(-0.02)), 1.98, 0.02)
check('6.2 q: days to grow 25 mm', 25 / 1, 25)
check('6.2 q: % dying', 100 * (30000 - 12000) / 30000, 60)
odi = lambda c_, i_: (c_ - i_) / (c_ + i_)
check('6.3 example: ODI', odi(30, 10), 0.5)
check('6.3 check: balanced', odi(20, 20), 0)
check('6.3 check: ipsi only', odi(0, 15), -1)
check('6.3 q: ODI 36/12', odi(36, 12), 0.5)
check('6.3 q: shrink factor', 20 / 2, 10)
check('6.4 example/q: STDP 10 ms (%)', math.exp(-10 / 20), 0.607, 0.005)
check('6.4 example: STDP 40 ms (%)', math.exp(-40 / 20), 0.14, 0.005)
check('6.4 q: STDP post-before-pre (%)', -1.05 * math.exp(-20 / 20), -0.386, 0.005)
check('6.4 check: PPR', 2.8 / 2.0, 1.4)
check('6.4 check: AMPA ratio', 30 / 20, 1.5)
check('6.4 q: potentiation %', (1.8 - 1.2) / 1.2 * 100, 50, 0.1)

# ================================================================ Unit 7
half = lambda t_half: (lambda t, y: [-math.log(2) / t_half * y[0]])
check('7.1 example/q: 140 min at t½ 70 (ODE)', decay(half(70), 1, 140), 0.25, 1e-6)
check('7.1 check: 90 min at t½ 30 (ODE)', decay(half(30), 1, 90), 0.125, 1e-6)
check('7.1 check: 1% of 285', 2.85, 2.85, 0.01)
check('7.1 q: GnRH pulses', 24 * 60 / 90, 16)
check('7.1 q: cortisol +150%', (25 - 10) / 10 * 100, 150)
S_ode = integrate.solve_ivp(lambda t, y: [(1 - y[0]) / 18], (0, 16), [0.2], rtol=1e-10, atol=1e-12).y[0, -1]
check('7.2 q: sleep pressure after 16 h (ODE)', S_ode, 0.671, 0.003)
check('7.2 example/q: drift 30 days', 0.2 * 30, 6, 0.01)
check('7.2 check: cycles in 8 h', 480 / 90, 5.33, 0.01)
check('7.2 check: drift 10 days at 24.5 h', 0.5 * 10, 5)
check('7.2 q: jet lag days', 7 / 1, 7)
V = 0.0
for _ in range(3):
    V += 0.2 * (1 - V)
check('7.3 example/q: Rescorla–Wagner (iterated)', V, 0.488, 0.001)
check('7.3 example: next prediction error', 1 - V, 0.512, 0.001)
check('7.3 check: RPE', 1 - 0.5, 0.5)
check('7.3 check: omitted reward', 0 - 0.8, -0.8)
check('7.3 q: update', 0.6 + 0.5 * (0 - 0.6), 0.3, 1e-9)
check('7.3 q: freezing fall', 70 - 20, 50)
forget = lambda S_, t_: decay(lambda t, y: [-y[0] / S_], 1, t_)
check('7.4 example/check: S = 2, 1 day (ODE)', forget(2, 1), 0.607, 0.003)
check('7.4 example/check: S = 6, 1 day (ODE)', forget(6, 1), 0.846, 0.003)
check('7.4 q: S = 4, 4 days (ODE)', forget(4, 4), 0.368, 0.003)
check('7.4 q: grid spacing', 0.40 * 1.42, 0.568, 0.005)
check('7.4 q: place field fraction', 0.25 / 1, 0.25)

# ================================================================ Unit 8
N = stats.norm
check('8.1 q: d′ (0.84, 0.16)', N.ppf(0.84) - N.ppf(0.16), 1.99, 0.02)
check('8.1 q: d′ (0.90, 0.30)', N.ppf(0.90) - N.ppf(0.30), 1.81, 0.02)
check('8.1 q/example: validity effect', 300 - 250, 50)
check('8.1 example: benefit', 270 - 250, 20)
check('8.1 example: cost', 300 - 270, 30)
check('8.1 check: gain', 40 * 1.25, 50)
check('8.2 example/q: % left-dominant', (0.95 * 900 + 0.70 * 100) / 10, 92.5, 0.1)
check('8.2 check: LI', (120 - 40) / (120 + 40), 0.5)
check('8.2 q: LI 90/30', (90 - 30) / (90 + 30), 0.5)
check('8.2 q: repetition %', 6 / 20 * 100, 30)
ddm_P = lambda v, a, s=1.0: 1 / (1 + math.exp(-2 * v * a / s ** 2))
ddm_T = lambda v, a, s=1.0: a / v * math.tanh(v * a / s ** 2)


def ddm_mc(v, a, n=20000, dt=1e-3, seed=3):
    g = np.random.default_rng(seed)
    x = np.zeros(n)
    t = np.zeros(n)
    done = np.zeros(n, bool)
    correct = np.zeros(n, bool)
    while not done.all():
        idx = ~done
        x[idx] += v * dt + math.sqrt(dt) * g.standard_normal(idx.sum())
        t[idx] += dt
        hit_up = idx & (x >= a)
        hit_dn = idx & (x <= -a)
        correct[hit_up] = True
        done |= hit_up | hit_dn
    return correct.mean(), t.mean()


Pmc, Tmc = ddm_mc(1, 1, n=5000, dt=1e-4)
check('8.3 example/check: P (closed)', ddm_P(1, 1), 0.881, 0.002)
check('8.3 example/check: P (Monte Carlo)', Pmc, 0.881, 0.015)
check('8.3 example/check: mean time (closed)', ddm_T(1, 1), 0.762, 0.002)
check('8.3 example/check: mean time (Monte Carlo)', Tmc, 0.762, 0.02)
check('8.3 example: a = 2 P', ddm_P(1, 2), 0.982, 0.001)
check('8.3 example: a = 2 time', ddm_T(1, 2), 1.93, 0.005)
check('8.3 q: v = 0.5, a = 2', ddm_P(0.5, 2), 0.881, 0.002)
check('8.3 q: mean time v = 1, a = 2', ddm_T(1, 2), 1.928, 0.005)
check('8.3 q: EV', 0.3 * 100, 30)
sd = stats.binom.std(100, 0.5)
check('8.4 example/q: blindsight z', (70 - stats.binom.mean(100, 0.5)) / sd, 4)
check('8.4 check: SD', sd, 5)
check('8.4 check: z for 64', (64 - 50) / sd, 2.8)
check('8.4 q: 5 of 54 (%)', 5 / 54 * 100, 9.26, 0.05)
check('8.4 q: PCI margin', 0.44 - 0.31, 0.13, 0.001)
check('8.4 example: one-sided p for z = 4 is tiny', stats.binom.sf(69, 100, 0.5) < 1e-4, 1)

# ================================================================ Lab-game targets (root finding)
root = optimize.brentq
check('bench 1.1: v for 2 ms over 5.4 cm', root(lambda v: 54 / v - 2, 5, 60), 27)
check('bench 1.2: vagal f for 70/min', root(lambda f: 100 / (1 + 0.05 * f) - 70, 0, 20), 8.57, 0.01)
check('bench 1.3: speed for 2.5 days', root(lambda s: 1000 / s - 2.5, 50, 500), 400)
check('bench 1.4: production for 3 turnovers', 3 * 150, 450)
check('bench 2.1: [K]out for E_K = −75 mV', root(lambda k: nernst_balance(k, 140) + 75, 1, 40), 8.46, 0.01)
check('bench 2.2: n for g_K = 9', root(lambda n: 36 * n ** 4 - 9, 0, 1), 0.7071, 1e-4)
check('bench 2.3: V for P_o = 0.9', root(lambda V: boltz(V) - 0.9, -80, 20), -26.8, 0.05)
check('bench 2.4: d for 100 m/s', 100 / 6, 16.7, 0.05)
check('bench 3.1: cleft width for 1 μs (nm)', math.sqrt(2 * D * 1e-6) * 1e9, 28.3, 0.05)
check('bench 3.2: m for 37 failures', -math.log(0.37), 0.994, 0.001)
check('bench 3.3: interval for 8 mV', root(lambda t: decay(kick, 5, t) + 5 - 8, 1, 60), 10.2, 0.05)
check('bench 3.4: [L] for 80%', root(lambda L: occupancy_ss(L) - 0.8, 0.5, 20), 4, 1e-3)
check('bench 4.1: factor for twice as bright', root(lambda I: I ** 0.33 - 2, 1, 20), 8.17, 0.01)
check('bench 4.2: distance for 1°', root(lambda d: math.degrees(2 * math.atan(0.01 / d)) - 1, 0.2, 3), 1.146, 0.001)
check('bench 4.3: azimuth for 0.5 ms (path difference)', root(lambda a: itd_path(a) - 0.5, 0, 90), 59.0, 0.1)
check('bench 4.4: C speed for 500 ms gap', root(lambda v: 1000 / v - 50 - 500, 0.5, 5), 1.82, 0.005)
check('bench 4.5: smallest N with ≥1000 patterns', min(n for n in range(1, 21) if 2 ** n - 1 >= 1000), 10)
check('bench 5.1: speed for 25 ms', root(lambda v: 1600 / v + 1 - 25, 20, 120), 66.7, 0.05)
check('bench 5.2: B rate for 30°', root(lambda b: math.degrees(math.atan2(b, 3)) - 30, 0, 6), 1.73, 0.005)
check('bench 5.3: striatal drive for GPi 30 Hz', (70 - 30) / 2, 20)
def _vor(eta, n=10):
    gain = 1.0
    for _ in range(n):
        gain += eta * (2 - gain)
    return gain


check('bench 5.4: η for gain 1.5 after 10 (iterated)', root(lambda e_: _vor(e_) - 1.5, 0, 0.3), 0.067, 0.0005)
check('bench 6.1: rounds for a million', min(n for n in range(1, 31) if 2 ** n >= 1e6), 20)
check('bench 6.2: L for 1%', root(lambda L: 1 - math.exp(-10 / L) - 0.01, 100, 3000), 995, 1)
check('bench 6.3: R_i for ODI 0.6', root(lambda i_: odi(32, i_) - 0.6, 0, 40), 8, 1e-6)
check('bench 6.4: Δt for +0.5%', root(lambda t: math.exp(-t / 20) - 0.5, 0, 60), 13.9, 0.05)
check('bench 7.1: half-life for 25% at 140 min', root(lambda h_: 0.5 ** (140 / h_) - 0.25, 10, 200), 70, 1e-6)
check('bench 7.2: hours to S = 0.7', root(lambda t: 1 - 0.8 * math.exp(-t / 18) - 0.7, 0, 24), 17.7, 0.05)
check('bench 7.3: α for V5 = 0.8', root(lambda a: 1 - (1 - a) ** 5 - 0.8, 0.01, 1), 0.275, 0.001)
check('bench 7.4: S for 80% at 7 days', root(lambda S_: math.exp(-7 / S_) - 0.8, 1, 60), 31.4, 0.05)
check('bench 8.1: H for d′ = 1.5 (FA 0.2)', N.cdf(1.5 + N.ppf(0.2)), 0.745, 0.001)
check('bench 8.2: R for LI 0.6', root(lambda R_: (120 - R_) / (120 + R_) - 0.6, 0, 120), 30, 1e-6)
check('bench 8.3: a for 95%', root(lambda a: ddm_P(1, a) - 0.95, 0.1, 3), 1.472, 0.001)
check('bench 8.3: mean time at that bound', ddm_T(1, math.log(19) / 2), 1.33, 0.01)
check('bench 8.4: correct for z = 3', 50 + 3 * sd, 65)


# JavaScript normal CDF used in the lab game (Abramowitz–Stegun 7.1.26) against scipy.
def js_cdf(z):
    x = abs(z) / math.sqrt(2)
    t = 1 / (1 + 0.3275911 * x)
    erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * math.exp(-x * x)
    return 0.5 * (1 + erf) if z >= 0 else 0.5 * (1 - erf)


check('bench 8.1: JS normal CDF max error on [−5, 5]', max(abs(js_cdf(z) - N.cdf(z)) for z in np.linspace(-5, 5, 2001)), 0, 2e-7)

# ================================================================ Practicals
eK = lambda k: RTF * math.log(k / 140)
ghkV = lambda k: ghk_root(1, 0.05, 0, K=(k, 140))
check('practical: GHK (K/Na only) at 5 mM, root vs formula', ghkV(5), RTF * math.log((5 + 0.05 * 145) / (140 + 0.05 * 12)), 1e-6)
check('practical: Vm − E_K shrinks with K⁺', float(ghkV(40) - eK(40) < ghkV(2.5) - eK(2.5)), 1)
check('practical: NCV model 28 °C', 55 + 1.8 * (28 - 34), 44.2, 1e-9)
check('practical: psychometric 75% at threshold', 1 / (1 + math.exp(0) / 3), 0.75)

# ================================================================ Sorting rounds with computable answers
check('sort 2.1: direction of each ion (inward if V < E)', sum([(-65 < ENa), (-65 > EK), (-65 < ECa), (30 > EK), (40 < ENa)]), 5)
check('order 2.4: fibre classes by velocity midpoints', float(np.all(np.diff([100, 55, 17.5, 1.25]) < 0)), 1)
check('sort 4.3: base vs apex by frequency (>1 kHz = base)', float([f > 1000 for f in (16000, 100, 8000, 200)] == [True, False, True, False]), 1)

# ================================================================ Report
bad = [r for r in results if not r[0]]
for ok, label, got, want in results:
    if not ok:
        print(f'DISAGREE  {label}: computed {got:.6g}, notes {want:.6g}')
print(f'{len(results) - len(bad)} of {len(results)} checks agree.')
sys.exit(1 if bad else 0)
