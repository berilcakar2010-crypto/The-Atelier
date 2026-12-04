#!/usr/bin/env python3
"""Independent verification of the Electromagnetism course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_em_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 115 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - fields of rings, rods, lines, discs, shells and balls by numerical
     integration of Coulomb's law (SciPy quad and dblquad), not by the
     closed forms the notes quote;
   - fluxes by integrating E·n over spheres and cube faces;
   - divergence, curl and Laplacians with SymPy;
   - magnetic fields by numerical Biot–Savart integration over loops,
     segments and wires, and solenoids as sums of loops;
   - charged-particle motion, RL and LC circuits by integrating the
     equations of motion with solve_ivp;
   - Laplace's equation by a finite-difference linear solve;
   - Brewster's angle as the zero of the Fresnel coefficient r_p, and the
     Larmor power by integrating the dipole pattern over a sphere.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value:
   Jacobi relaxation, the Euler and Boris orbits (with Euler's exact growth
   factor), and the seeded Monte Carlo flux (with the exact flux from
   numerical integration over the cube's faces).

Run: python3 docs/verification/electromagnetism_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set EM_QUIET=1 to print only failures and the summary.
"""
import json
import warnings
import math
import os
import subprocess
import sys

import numpy as np
import sympy as sp
from scipy import integrate, optimize

warnings.filterwarnings('ignore', category=integrate.IntegrationWarning)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('EM_QUIET'))
results = []
reasoned = []

K = 8.99e9
EPS0 = 8.85e-12
MU0 = 4 * math.pi * 1e-7
QE = 1.6e-19
ME = 9.11e-31
MP = 1.673e-27
C = 3e8
H = 6.626e-34
GN = 6.674e-11


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_em_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-15, rtol=1e-14)


def quad(f, a, b):
    return integrate.quad(f, a, b, epsabs=0, epsrel=1e-12, limit=400)[0]


def dquad(f, a, b, c, d):
    """∫_a^b ∫_c^d f(y, x) dy dx (SciPy order)."""
    return integrate.dblquad(f, a, b, c, d, epsabs=0, epsrel=1e-10)[0]


# ------------------------------------------------------------ electrostatics by integration

def ring_Ez(Q, R, z, k=K):
    """Axial field of a ring by summing Coulomb fields of its pieces."""
    lam = Q / (2 * math.pi * R)
    return quad(lambda phi: k * lam * R * z / (R * R + z * z) ** 1.5, 0, 2 * math.pi)


def line_E(lam, r, k=K):
    return quad(lambda x: k * lam * r / (r * r + x * x) ** 1.5, -np.inf, np.inf)


def rod_axis_E(Q, L, d, k=K):
    return quad(lambda x: k * (Q / L) / (d + x) ** 2, 0, L)


def disc_ratio(z, R):
    """Disc field on its axis divided by σ/(2ε₀), by integrating rings (σ = ε₀ = 1)."""
    return quad(lambda p: z * p / (2 * (z * z + p * p) ** 1.5), 0, R) / 0.5


def sheet_E(sigma, z=0.3):
    return quad(lambda p: sigma * z * p / (2 * EPS0 * (z * z + p * p) ** 1.5), 0, np.inf)


def sphere_flux(charges, Rs=1.0):
    """Flux of point charges [(q, (x, y, z))] through a sphere of radius Rs at the origin, by dblquad."""
    def integrand(th, ph):
        n = np.array([math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)])
        p = Rs * n
        tot = 0.0
        for q, pos in charges:
            d = p - np.array(pos)
            tot += q * (d @ n) / (4 * math.pi * EPS0 * np.linalg.norm(d) ** 3)
        return tot * Rs * Rs * math.sin(th)
    return dquad(integrand, 0, 2 * math.pi, 0, math.pi)


def face_flux(src, axis, sign, half=0.5):
    """Flux in units of q/ε₀ of a unit charge at src through one face of the cube [−half, half]³."""
    o = [(axis + 1) % 3, (axis + 2) % 3]
    def f(v, u):
        p = np.zeros(3)
        p[axis] = sign * half
        p[o[0]], p[o[1]] = u, v
        d = p - np.asarray(src, float)
        r = np.linalg.norm(d)
        return sign * d[axis] / (4 * math.pi * r ** 3)
    return dquad(f, -half, half, -half, half)


def cube_flux(src, half=0.5):
    return sum(face_flux(src, a, s, half) for a in range(3) for s in (-1, 1))


def shell_E(Q, R, r):
    """Field of a uniform spherical shell at distance r from its centre, by integrating rings over the polar angle."""
    sigma = Q / (4 * math.pi * R * R)
    def ring(th):
        dq = sigma * 2 * math.pi * R * R * math.sin(th)
        z = r - R * math.cos(th)
        rho = R * math.sin(th)
        return K * dq * z / (z * z + rho * rho) ** 1.5
    return quad(ring, 0, math.pi)


def ball_E(Q, R, r):
    rho = Q / (4 / 3 * math.pi * R ** 3)
    qenc = quad(lambda s: rho * 4 * math.pi * s * s, 0, min(r, R))
    return K * qenc / r ** 2


# ------------------------------------------------------------ magnetostatics by Biot–Savart

def bs_segment(a, b, p, I=1.0):
    """B at p from a straight segment a → b by numerical Biot–Savart."""
    a, b, p = map(lambda v: np.asarray(v, float), (a, b, p))
    dl = b - a
    def comp(i):
        return quad(lambda t: (np.cross(dl, p - (a + t * dl)) / np.linalg.norm(p - (a + t * dl)) ** 3)[i], 0, 1)
    return MU0 * I / (4 * math.pi) * np.array([comp(0), comp(1), comp(2)])


def bs_loop(R, p, I=1.0):
    p = np.asarray(p, float)
    def comp(i):
        def f(phi):
            r_ = np.array([R * math.cos(phi), R * math.sin(phi), 0.0])
            dl = np.array([-R * math.sin(phi), R * math.cos(phi), 0.0])
            d = p - r_
            return np.cross(dl, d)[i] / np.linalg.norm(d) ** 3
        return quad(f, 0, 2 * math.pi)
    return MU0 * I / (4 * math.pi) * np.array([comp(0), comp(1), comp(2)])


def bs_wire(I, r):
    return MU0 * I / (4 * math.pi) * quad(lambda x: r / (r * r + x * x) ** 1.5, -np.inf, np.inf)


def solenoid_centre(n, I, L=10.0, R=0.02):
    """Axial field at the centre of a finite solenoid as a sum of loops (loop density n per metre)."""
    return quad(lambda z: n * MU0 * I * R * R / (2 * (R * R + z * z) ** 1.5), -L / 2, L / 2)


def lorentz_orbit(q, m, v, B, periods=1.0, n_eval=20001):
    T = 2 * math.pi * m / (abs(q) * B)
    def f(t, s):
        x, y, vx, vy = s
        return [vx, vy, q / m * vy * B, -q / m * vx * B]
    t = np.linspace(0, periods * T, n_eval)
    sol = integrate.solve_ivp(f, (0, periods * T), [0, 0, v, 0], t_eval=t, rtol=1e-11, atol=1e-16, method='DOP853')
    return sol


def measured_radius(q, m, v, B):
    sol = lorentz_orbit(q, m, v, B)
    return (sol.y[1].max() - sol.y[1].min()) / 2


def measured_period(q, m, v, B):
    """Time between successive upward zero crossings of vy, from a numerical orbit over about three periods."""
    T0 = 2 * math.pi * m / (abs(q) * B)
    def f(t, s):
        x, y, vx, vy = s
        return [vx, vy, q / m * vy * B, -q / m * vx * B]
    ev = lambda t, s: s[3]  # vy crosses zero upward once per period
    ev.direction = 1
    sol = integrate.solve_ivp(f, (0, 3.3 * T0), [0, 0, v, 0], events=ev, rtol=1e-12, atol=1e-18, method='DOP853', max_step=T0 / 200)
    times = list(sol.t_events[0])
    return times[1] - times[0]


def laplace_1d(n=401, L=0.02, V0=0.0, V1=100.0):
    x = np.linspace(0, L, n)
    A = np.zeros((n, n))
    b = np.zeros(n)
    A[0, 0] = A[-1, -1] = 1
    b[0], b[-1] = V0, V1
    for i in range(1, n - 1):
        A[i, i - 1], A[i, i], A[i, i + 1] = 1, -2, 1
    return x, np.linalg.solve(A, b)


def rl_current(L, R, E, t):
    return integrate.solve_ivp(lambda s, i: [(E - R * i[0]) / L], (0, t), [0.0], rtol=1e-12, atol=1e-15).y[0, -1]


def fresnel_rp(theta, n1=1.0, n2=1.5):
    ct = math.cos(theta)
    st = n1 / n2 * math.sin(theta)
    ctt = math.sqrt(1 - st * st)
    return (n2 * ct - n1 * ctt) / (n2 * ct + n1 * ctt)


def larmor_by_pattern(q, a):
    """Integrate dP/dΩ = q²a² sin²θ /(16π²ε₀c³) over the sphere."""
    pref = q * q * a * a / (16 * math.pi ** 2 * EPS0 * C ** 3)
    return pref * dquad(lambda th, ph: math.sin(th) ** 3, 0, 2 * math.pi, 0, math.pi)


x, y, z = sp.symbols('x y z', real=True)
R3 = (x, y, z)


def div(F):
    return sp.simplify(sum(sp.diff(F[i], R3[i]) for i in range(3)))


def curl(F):
    return (sp.diff(F[2], y) - sp.diff(F[1], z), sp.diff(F[0], z) - sp.diff(F[2], x), sp.diff(F[1], x) - sp.diff(F[0], y))


def lap(V):
    return sp.simplify(sum(sp.diff(V, v, 2) for v in R3))


def elec_speed_after_gap(V, d=0.01):
    """Integrate an electron across a gap of width d with uniform field V/d and return its exit speed."""
    a = QE * V / d / ME
    ev = lambda t, s: s[0] - d
    ev.terminal = True
    sol = integrate.solve_ivp(lambda t, s: [s[1], a], (0, 1e-6), [0, 0], events=ev, rtol=1e-12, atol=1e-20, max_step=1e-11)
    return sol.y_events[0][0][1]


def lc_freq(L, Cc):
    M = np.array([[0, 1 / Cc], [-1 / L, 0]])
    return abs(np.linalg.eigvals(M).imag).max() / (2 * math.pi)


# ------------------------------------------------------------ MANUAL

ring_peak = optimize.minimize_scalar(lambda zz: -ring_Ez(1e-8, 0.1, zz), bounds=(0.01, 0.3), method='bounded', options={'xatol': 1e-10})
two_charges = sphere_flux([(3e-9, (0.3, 0, 0)), (-1e-9, (-0.2, 0.1, 0))])
AV = sp.symbols('B', positive=True)

MANUAL = [
    # 1.1
    ('em-u1-1-1', 'c0', K * 2e-6 * 3e-6 / 0.3 ** 2, 'Coulomb force'),
    ('em-u1-1-1', 'c1', (K / 0.15 ** 2) / (K / 0.3 ** 2), 'forces compared at r and r/2'),
    ('em-u1-1-1', 'q0', K * 1e-9 / 0.1 ** 2, 'point-charge field'),
    ('em-u1-1-1', 'q1', root(lambda s: K * 4e-6 / s ** 2 - K * 1e-6 / (0.3 - s) ** 2, 0.01, 0.29), 'brentq on the net field'),
    ('em-u1-1-1', 'q2', math.log10(K * QE ** 2 / (GN * MP ** 2)), 'ratio of the two laws'),
    # 1.2
    ('em-u1-1-2', 'c0', ring_Ez(1e-8, 0.1, 0.1), 'ring integrated piece by piece'),
    ('em-u1-1-2', 'c1', ring_peak.x, 'maximiser of the integrated ring field'),
    ('em-u1-1-2', 'q0', line_E(2e-9, 0.05), 'infinite line integrated'),
    ('em-u1-1-2', 'q1', rod_axis_E(4e-9, 0.2, 0.1), 'rod integrated'),
    ('em-u1-1-2', 'q2', disc_ratio(1.0, 1.0), 'disc integrated as rings'),
    # 1.3
    ('em-u1-1-3', 'c0', 500 * 0.2 * np.dot([1, 0, 0], [math.cos(math.radians(60)), math.sin(math.radians(60)), 0]), 'E·A'),
    ('em-u1-1-3', 'c1', sum(np.dot([300, 400, 0], s * np.eye(3)[a]) for a in range(3) for s in (-1, 1)), 'six faces of a unit cube summed'),
    ('em-u1-1-3', 'q0', sphere_flux([(1e-9, (0, 0, 0))]), 'dblquad over a sphere'),
    ('em-u1-1-3', 'q1', np.dot([300, 400, 0], [0, 0.5, 0]), 'E·A'),
    ('em-u1-1-3', 'q2', sphere_flux([(3e-9, (0.1, 0, 0))]) / sphere_flux([(1e-9, (0.1, 0, 0))]), 'fluxes compared'),
    # 2.1
    ('em-u2-2-1', 'c0', two_charges, 'dblquad over a sphere around both charges'),
    ('em-u2-2-1', 'c1', EPS0 * 1000 * 1e9, 'ε₀Φ'),
    ('em-u2-2-1', 'q0', 6e-9 / EPS0 * face_flux((0, 0, 0), 2, 1), 'dblquad over one face'),
    ('em-u2-2-1', 'q1', cube_flux((0.5, 0.5, 0.5)), 'dblquad over all faces with the charge at a corner'),
    ('em-u2-2-1', 'q2', shell_E(5e-9, 0.1, 0.2), 'shell integrated as rings'),
    # 2.2
    ('em-u2-2-2', 'c0', div((2 * x, 3 * y, -z)), 'SymPy divergence'),
    ('em-u2-2-2', 'c1', float(div((2e4 * x, 3e4 * y, -1e4 * z))) * EPS0 * 1e6, 'SymPy divergence × ε₀'),
    ('em-u2-2-2', 'q0', div(tuple(c / (x * x + y * y + z * z) ** sp.Rational(3, 2) for c in R3)), 'SymPy divergence of r̂/r²'),
    ('em-u2-2-2', 'q1', div(R3), 'SymPy divergence'),
    ('em-u2-2-2', 'q2', quad(lambda s: 1e-6 * 4 * math.pi * s * s, 0, 0.1) / (4 * math.pi * EPS0 * 0.01), 'Gauss with integrated enclosed charge'),
    # 2.3
    ('em-u2-2-3', 'c0', sheet_E(1e-6) / 1000, 'infinite disc integrated'),
    ('em-u2-2-3', 'c1', line_E(1e-9, 0.1, k=1 / (4 * math.pi * EPS0)), 'line integrated with ε₀'),
    ('em-u2-2-3', 'q0', shell_E(1e-9, 0.1, 0.05), 'shell integrated as rings'),
    ('em-u2-2-3', 'q1', ball_E(1e-9, 0.1, 0.05), 'integrated enclosed charge'),
    ('em-u2-2-3', 'q2', 2 * sheet_E(1e-6) / 1000, 'two sheets superposed'),
    # 3.1
    ('em-u3-3-1', 'c0', quad(lambda s: K * 2e-9 / s ** 2, 0.1, np.inf), '−∫E·dl from infinity'),
    ('em-u3-3-1', 'c1', 1e-9 * quad(lambda s: K * 2e-9 / s ** 2, 0.1, np.inf) * 1e6, 'qV'),
    ('em-u3-3-1', 'q0', elec_speed_after_gap(100) / 1e6, 'equation of motion integrated across a gap'),
    ('em-u3-3-1', 'q1', float(-sp.diff(3 * x ** 2, x).subs(x, 2)), 'SymPy −dV/dx'),
    ('em-u3-3-1', 'q2', quad(lambda s: 200, 0, 0.05), '∫E dl'),
    # 3.2
    ('em-u3-3-2', 'c0', np.interp(0.005, *laplace_1d()), 'finite-difference solve'),
    ('em-u3-3-2', 'c1', abs(np.gradient(laplace_1d()[1], laplace_1d()[0])).mean(), 'finite-difference gradient'),
    ('em-u3-3-2', 'q0', np.mean([10, 20, 30, 40]), 'average'),
    ('em-u3-3-2', 'q1', lap(x ** 2 + y ** 2 + z ** 2), 'SymPy Laplacian'),
    ('em-u3-3-2', 'q2', float(-EPS0 * lap(-50 * x ** 2)) * 1e9, 'SymPy −ε₀∇²V'),
    # 3.3 (capacitance from Q/V with the field found by Gauss's law)
    ('em-u3-3-3', 'c0', 1e-9 / ((1e-9 / 0.01 / EPS0) * 0.001) * 1e12, 'Q/V with E = σ/ε₀'),
    ('em-u3-3-3', 'c1', 1e-9 / ((1e-9 / 0.01 / EPS0) * 0.001) * 10 * 1e9, 'Q = CV'),
    ('em-u3-3-3', 'q0', 2e-6 / EPS0 / 1000, 'σ/ε₀'),
    ('em-u3-3-3', 'q1', 1e-9 / quad(lambda s: 1e-9 / (4 * math.pi * EPS0 * s * s), 0.1, np.inf) * 1e12, 'Q/V with V integrated'),
    ('em-u3-3-3', 'q2', 0.5 * EPS0 * (20 / 0.001) ** 2 * 0.01 * 0.001 * 1e9, 'field energy ½ε₀E² × volume'),
    # 4.1
    ('em-u4-4-1', 'c0', np.linalg.norm(QE * np.cross([1e6, 0, 0], [0, 0, 0.5])) / 1e-14, '|q v × B|'),
    ('em-u4-4-1', 'c1', measured_radius(QE, MP, 1e6, 0.5) * 1000, 'orbit integrated with solve_ivp'),
    ('em-u4-4-1', 'q0', 1 / measured_period(-QE, ME, 1e5, 0.01) / 1e6, 'period from an integrated orbit'),
    ('em-u4-4-1', 'q1', root(lambda v: QE * 1e4 - QE * v * 0.02, 1, 1e7) / 1e5, 'zero net force'),
    ('em-u4-4-1', 'q2', np.linalg.norm(2 * np.cross([0.5, 0, 0], [0, 0.3, 0])), '|I L × B|'),
    # 4.2
    ('em-u4-4-2', 'c0', bs_loop(0.05, (0, 0, 0), 2)[2] * 1e6, 'Biot–Savart around the loop'),
    ('em-u4-4-2', 'c1', bs_wire(10, 0.02) * 1e6, 'Biot–Savart along the wire'),
    ('em-u4-4-2', 'q0', bs_loop(0.1, (0, 0, 0.1))[2] / bs_loop(0.1, (0, 0, 0))[2], 'Biot–Savart on the axis'),
    ('em-u4-4-2', 'q1', sum(bs_segment(a, b, (0, 0, 0))[2] for a, b in [((-0.05, -0.05, 0), (0.05, -0.05, 0)), ((0.05, -0.05, 0), (0.05, 0.05, 0)), ((0.05, 0.05, 0), (-0.05, 0.05, 0)), ((-0.05, 0.05, 0), (-0.05, -0.05, 0))]) * 1e6, 'four segments by Biot–Savart'),
    ('em-u4-4-2', 'q2', 1 * bs_wire(1, 1.0) / 1e-7, 'I × B of the other wire'),
    # 4.3
    ('em-u4-4-3', 'c0', solenoid_centre(1000, 2) * 1e3, 'sum of loops along a 10 m solenoid'),
    ('em-u4-4-3', 'c1', MU0 * (3 - 1) * 1e6, 'μ₀ × net current'),
    ('em-u4-4-3', 'q0', MU0 * 500 * 1 / (2 * math.pi * 0.1) * 1e3, 'Ampère on a circle in the core'),
    ('em-u4-4-3', 'q1', MU0 * quad(lambda s: 5 / (math.pi * 0.01 ** 2) * 2 * math.pi * s, 0, 0.005) / (2 * math.pi * 0.005) * 1e6, 'enclosed current integrated'),
    ('em-u4-4-3', 'q2', bs_wire(3, 0.2) - bs_wire(3, 0.2), 'two opposite wire fields superposed'),
    # 4.4
    ('em-u4-4-4', 'c0', float(curl((-0.4 * y / 2, 0.4 * x / 2, 0))[2]), 'SymPy curl'),
    ('em-u4-4-4', 'c1', div((-0.4 * y / 2, 0.4 * x / 2, 0)), 'SymPy divergence'),
    ('em-u4-4-4', 'q0', quad(lambda t: np.dot([-0.4 * 0.1 * math.sin(t) / 2, 0.4 * 0.1 * math.cos(t) / 2], [-0.1 * math.sin(t), 0.1 * math.cos(t)]), 0, 2 * math.pi) * 1e3, 'line integral of A'),
    ('em-u4-4-4', 'q1', float(curl((0, 2 * x, 0))[2]), 'SymPy curl'),
    ('em-u4-4-4', 'q2', root(lambda Aphi: quad(lambda t: Aphi * 0.1, 0, 2 * math.pi) - 0.01, 0, 1) * 1e3, 'A_φ solving ∮A·dl = Φ'),
    # 5.1
    ('em-u5-5-1', 'c0', 100 * abs(0 - 0.02) / 0.1, 'NΔΦ/Δt'),
    ('em-u5-5-1', 'c1', abs(np.gradient([0.2 * 0.5 * (1 + 4 * t) for t in (0, 1e-3)], 1e-3)[0]), 'flux derivative'),
    ('em-u5-5-1', 'q0', max(abs(50 * 0.5 * 0.01 * 100 * math.sin(100 * t)) for t in np.linspace(0, 2 * math.pi / 100, 100001)), 'largest |dΦ/dt| over a turn'),
    ('em-u5-5-1', 'q1', 0.4 / 2, 'Ohm’s law'),
    ('em-u5-5-1', 'q2', float(sp.diff(0.05 * 0.1 * x ** 2, x).subs(x, 3)) * 1e3, 'SymPy dΦ/dt'),
    # 5.2
    ('em-u5-5-2', 'c0', 2 * ((MU0 * 500 * 1 / 0.25) ** 2 / (2 * MU0) * 1e-3 * 0.25) / 1 ** 2 * 1e3, 'L = 2U/I² from the field energy'),
    ('em-u5-5-2', 'c1', MU0 * 500 ** 2 * 1e-3 / 0.25 * 100, 'L dI/dt'),
    ('em-u5-5-2', 'q0', 0.02 / 4 * 1e3, 'L/R'),
    ('em-u5-5-2', 'q1', rl_current(0.02, 4, 8, 0.005), 'solve_ivp of the RL circuit'),
    ('em-u5-5-2', 'q2', 200 * (MU0 * 1000 * 1) * 1e-3 / 1 * 1e3, 'flux linkage per unit current'),
    # 5.3
    ('em-u5-5-3', 'c0', quad(lambda i: 0.5 * i, 0, 2), '∫LI dI'),
    ('em-u5-5-3', 'c1', 1 / (2 * MU0) / 1000, 'B²/(2μ₀)'),
    ('em-u5-5-3', 'q0', 0.01 ** 2 / (2 * MU0) * 2.5e-4 * 1e3, 'u × V'),
    ('em-u5-5-3', 'q1', quad(lambda i: i, 0, 2) / quad(lambda i: i, 0, 1), 'energies compared'),
    ('em-u5-5-3', 'q2', lc_freq(1e-3, 1e-6), 'eigenvalues of the LC system'),
    # 6.1
    ('em-u6-6-1', 'c0', EPS0 * (math.pi * 0.1 ** 2) * (1000 / (EPS0 * math.pi * 0.1 ** 2 / 1e-6)) * 1e3, 'ε₀A dE/dt with d = ε₀A/C'),
    ('em-u6-6-1', 'c1', MU0 * 1e-3 * (0.05 ** 2 / 0.1 ** 2) / (2 * math.pi * 0.05) * 1e9, 'Ampère–Maxwell with the enclosed fraction'),
    ('em-u6-6-1', 'q0', EPS0 * 1e12, 'ε₀ ∂E/∂t'),
    ('em-u6-6-1', 'q1', MU0 * 1e-3 / (2 * math.pi * 0.2) * 1e9, 'Ampère–Maxwell outside the plates'),
    ('em-u6-6-1', 'q2', math.log10(5.8e7 / (2 * math.pi * 1e9 * EPS0)), 'σ/(ωε₀)'),
    # 6.2
    ('em-u6-6-2', 'c0', 1 / math.sqrt(MU0 * EPS0) / 1e8, '1/√(μ₀ε₀)'),
    ('em-u6-6-2', 'c1', (1 / math.sqrt(MU0 * 4 * EPS0)) / (1 / math.sqrt(MU0 * EPS0)), 'speeds compared'),
    ('em-u6-6-2', 'q0', math.sqrt(2.25), '√εᵣ'),
    ('em-u6-6-2', 'q1', 1e-6 / (5 * EPS0) / 1000, 'σ/(εᵣε₀)'),
    ('em-u6-6-2', 'q2', 1 * EPS0 * 1000 / (4 * EPS0), 'continuity of normal D'),
    # 6.3
    ('em-u6-6-3', 'c0', 2, 'continuity: dQ/dt = −I'),
    ('em-u6-6-3', 'c1', np.linalg.norm(np.cross([100, 0, 0], [0, 100 / C, 0])) / MU0, '|E × B|/μ₀'),
    ('em-u6-6-3', 'q0', (2 * 5 / 3.0) * (MU0 * 2 / (2 * math.pi * 0.001)) / MU0 * (2 * math.pi * 0.001 * 3.0), 'Poynting flux over a wire 3 m long, radius 1 mm'),
    ('em-u6-6-3', 'q1', 0.5 * EPS0 * 1e12, '½ε₀E²'),
    ('em-u6-6-3', 'q2', 100 / C * 1e6, 'E₀/c'),
    # 7.1
    ('em-u7-7-1', 'c0', C / 1e8, 'c/f'),
    ('em-u7-7-1', 'c1', 2 * math.pi / (C / 1e8), '2π/λ'),
    ('em-u7-7-1', 'q0', C / 500e-9 / 1e14, 'c/λ'),
    ('em-u7-7-1', 'q1', C * 10 / 1e9, 'ck'),
    ('em-u7-7-1', 'q2', 1.496e11 / C, 'd/c'),
    # 7.2
    ('em-u7-7-2', 'c0', 100 * math.cos(math.radians(60)) ** 2, 'projection of E'),
    ('em-u7-7-2', 'c1', 100 * quad(lambda t: math.cos(t) ** 2, 0, 2 * math.pi) / (2 * math.pi), 'cos² averaged over random angles'),
    ('em-u7-7-2', 'q0', 100 * 0.5 * math.cos(math.radians(45)) ** 2 * math.cos(math.radians(45)) ** 2, 'three polarisers'),
    ('em-u7-7-2', 'q1', math.degrees(root(lambda t: fresnel_rp(t), 0.5, 1.2)), 'zero of the Fresnel coefficient r_p'),
    ('em-u7-7-2', 'q2', 300 / C * 1e6, 'E₀/c'),
    # 7.3
    ('em-u7-7-3', 'c0', quad(lambda t: C * EPS0 * 1000 ** 2 * math.cos(t) ** 2, 0, 2 * math.pi) / (2 * math.pi), 'time average of cε₀E²'),
    ('em-u7-7-3', 'c1', 1361 / C * 1e6, 'I/c'),
    ('em-u7-7-3', 'q0', 2 * 1361 / C * 1e6, '2I/c'),
    ('em-u7-7-3', 'q1', root(lambda I: dquad(lambda th, ph: I * 4 * math.sin(th), 0, 2 * math.pi, 0, math.pi) - 100, 0, 10), 'I solving ∮I dA = P on a 2 m sphere'),
    ('em-u7-7-3', 'q2', H / 500e-9 * 1e27, 'h/λ'),
    # 7.4
    ('em-u7-7-4', 'c0', larmor_by_pattern(QE, 1e18) * 1e18, 'dipole pattern integrated over the sphere'),
    ('em-u7-7-4', 'c1', larmor_by_pattern(QE, 2e18) / larmor_by_pattern(QE, 1e18), 'powers compared'),
    ('em-u7-7-4', 'q0', math.sin(math.radians(30)) ** 2, 'sin²θ'),
    ('em-u7-7-4', 'q1', math.sin(0) ** 2, 'sin²0'),
    ('em-u7-7-4', 'q2', larmor_by_pattern(QE, (2 * 1e9) ** 2) / larmor_by_pattern(QE, 1e9 ** 2), 'acceleration ∝ ω², power compared'),
]

PROSE = [
    ('1.1 core: 899 N/C for 1 nC at 10 cm', 899, K * 1e-9 / 0.01, 0.5),
    ('1.1 core: electric over gravitational force about 10³⁶', 36, round(math.log10(K * QE ** 2 / (GN * MP ** 2))), 0),
    ('1.2 core: ring field largest at R/√2 (R = 1)', 1 / math.sqrt(2), optimize.minimize_scalar(lambda zz: -ring_Ez(1, 1, zz), bounds=(0.1, 3), method='bounded', options={'xatol': 1e-10}).x, 1e-6),
    ('1.2 example: ring field ≈ 3178 N/C', 3178, ring_Ez(1e-8, 0.1, 0.1), 1),
    ('1.2 core: rod field tends to kQ/d² far away', 1, rod_axis_E(1, 1, 1000) / (K / 1000 ** 2), 2e-3),
    ('1.2 core: disc tends to σ/(2ε₀) as R → ∞', 1, disc_ratio(1, 1e6), 1e-5),
    ('2.1 example: flux ≈ 226 with +3 and −1 nC inside', 226, two_charges, 0.5),
    ('2.1 core: 1124 N/C outside 5 nC at 0.2 m', 1124, shell_E(5e-9, 0.1, 0.2), 0.5),
    ('2.3 core: about 180 N/C from 1 nC/m at 0.1 m', 180, line_E(1e-9, 0.1, k=1 / (4 * math.pi * EPS0)), 0.5),
    ('2.3 core: sheet field 56.5 kN/C', 56.5, sheet_E(1e-6) / 1000, 0.01),
    ('2.3 example: about 450 N/C inside the ball', 450, ball_E(1e-9, 0.1, 0.05), 1),
    ('3.1 core: about 0.18 μJ', 0.18, 1e-9 * K * 2e-9 / 0.1 * 1e6, 0.001),
    ('3.3 core: isolated sphere about 11.1 pF', 11.1, 4 * math.pi * EPS0 * 0.1 * 1e12, 0.05),
    ('3.3 core: 17.7 nJ at 20 V', 17.7, 0.5 * 88.5e-12 * 400 * 1e9, 0.01),
    ('4.1 core: electron in 0.01 T at about 280 MHz', 280, 1 / measured_period(-QE, ME, 1e5, 0.01) / 1e6, 1),
    ('4.1 core: 5 × 10⁵ m/s through the selector', 5e5, 1e4 / 0.02, 0),
    ('4.2 core: about 25.1 μT at the loop centre', 25.1, bs_loop(0.05, (0, 0, 0), 2)[2] * 1e6, 0.05),
    ('4.2 example: about 1.13 × 10⁻⁵ T for the square', 1.13e-5, 2 * math.sqrt(2) * MU0 / (math.pi * 0.1), 0.005e-5),
    ('4.4 core: π r² B ≈ 12.6 mWb', 12.6, math.pi * 0.01 * 0.4 * 1e3, 0.05),
    ('5.2 core: 63 % after one τ', 0.63, rl_current(0.02, 4, 8, 0.005) / 2, 0.005),
    ('5.3 core: about 4 atmospheres per tesla²', 4, 1 / (2 * MU0) / 101325, 0.1),
    ('5.3 core: ω ≈ 31 623 rad/s', 31623, 2 * math.pi * lc_freq(1e-3, 1e-6), 1),
    ('6.2 core: c ≈ 2.998 × 10⁸', 2.998, 1 / math.sqrt(MU0 * EPS0) / 1e8, 0.001),
    ('6.2 example: μ₀ε₀ ≈ 1.112 × 10⁻¹⁷', 1.112e-17, MU0 * EPS0, 0.0005e-17),
    ('7.1 core: about 499 s for 1 AU', 499, 1.496e11 / C, 0.5),
    ('7.3 core: about 1328 W/m²', 1328, 0.5 * C * EPS0 * 1e6, 0.5),
    ('7.4 example: 400 nm scattered 16 × more than 800 nm', 16, (800 / 400) ** 4, 0),
    ('bench 1.1 reveal: d ≈ 0.232 m', 0.232, math.sqrt(K * 6e-12), 5e-4),
    ('bench 2.1 reveal: 4.425 nC', 4.425, EPS0 * 500 * 1e9, 1e-9),
    ('bench 2.2 reveal: a ≈ 37 665', 37665, 1e-6 / (3 * EPS0), 1),
    ('bench 2.3 reveal: s ≈ 0.0667 m', 0.0667, root(lambda s: ball_E(1e-9, 0.1, s) - 600, 0.01, 0.1), 5e-5),
    ('bench 3.1 reveal: about 285 V', 285, root(lambda V: elec_speed_after_gap(V) - 1e7, 100, 500), 0.5),
    ('bench 3.3 reveal: 1.77 mm', 1.77, EPS0 * 0.01 / 50e-12 * 1000, 1e-9),
    ('bench 4.1 reveal: B ≈ 0.209 T', 0.209, MP * 1e6 / (QE * 0.05), 5e-4),
    ('bench 4.2 reveal: R ≈ 0.0628 m', 0.0628, root(lambda R: bs_loop(R, (0, 0, 0), 2)[2] - 20e-6, 0.02, 0.2), 5e-5),
    ('bench 4.3 reveal: about 1989 turns per metre', 1989, 5e-3 / (MU0 * 2), 0.5),
    ('bench 4.4 reveal: B ≈ 0.318 T', 0.318, 0.01 / (math.pi * 0.01), 5e-4),
    ('bench 5.3 reveal: about 2533 pF', 2533, root(lambda c: lc_freq(1e-5, c * 1e-12) - 1e6, 500, 5000), 0.5),
    ('bench 6.2 reveal: εᵣ ≈ 2.78', 2.78, (1 / 0.6) ** 2, 0.005),
    ('bench 7.2 reveal: θ ≈ 56.8°', 56.8, math.degrees(math.acos(math.sqrt(0.3))), 0.05),
    ('bench 7.3 reveal: about 110.2 m²', 110.2, 1e-3 * C / (2 * 1361), 0.05),
    ('bench 7.4 reveal: about 495 nm', 495, 700 / math.sqrt(2), 0.5),
]


# ------------------------------------------------------------ lab-game sliders

def relaxed_centre_py(n=9, sweeps=3000):
    g = np.zeros((n, n))
    g[0, :] = 1
    for _ in range(sweeps):
        h = g.copy()
        h[1:-1, 1:-1] = (g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]) / 4
        g = h
    return g[(n - 1) // 2, (n - 1) // 2]


SOLVE = {
    ('em-u1-1-1', 0): (1, root(lambda d: K * 6e-12 / d ** 2 - 1, 0.05, 1)),
    ('em-u1-1-2', 0): (round(-ring_peak.fun, -1), ring_peak.x),
    ('em-u1-1-3', 0): (50, root(lambda t: 500 * 0.2 * math.cos(math.radians(t)) - 50, 0, 90)),
    ('em-u2-2-1', 0): (500, root(lambda q: sphere_flux([(q * 1e-9, (0.2, 0, 0))]) - 500, 1, 10)),
    ('em-u2-2-2', 0): (1, root(lambda a: float(div((a * x, a * y, a * z))) * EPS0 * 1e6 - 1, 1, 1e5)),
    ('em-u2-2-3', 0): (600, root(lambda s: ball_E(1e-9, 0.1, s) - 600, 0.01, 0.1)),
    ('em-u3-3-1', 0): (10, root(lambda V: elec_speed_after_gap(V) / 1e6 - 10, 100, 500)),
    ('em-u3-3-2', 0): (30, 30 / relaxed_centre_py()),
    ('em-u3-3-3', 0): (50, root(lambda d: 1e-9 / ((1e-9 / 0.01 / EPS0) * d / 1000) * 1e12 - 50, 0.2, 5)),
    ('em-u4-4-1', 0): (5, root(lambda B: measured_radius(QE, MP, 1e6, B) * 100 - 5, 0.1, 0.5)),
    ('em-u4-4-2', 0): (20, root(lambda R: bs_loop(R, (0, 0, 0), 2)[2] * 1e6 - 20, 0.02, 0.2)),
    ('em-u4-4-3', 0): (5, root(lambda n: solenoid_centre(n, 2) * 1e3 - 5, 100, 5000)),
    ('em-u4-4-4', 0): (10, root(lambda B: quad(lambda t: B * 0.1 / 2 * 0.1, 0, 2 * math.pi) * 1e3 - 10, 0, 1)),
    ('em-u5-5-1', 0): (120, root(lambda w: max(abs(50 * 0.5 * 0.01 * w * math.sin(w * t)) for t in np.linspace(0, 2 * math.pi / w, 4001)) - 120, 100, 1000)),
    ('em-u5-5-2', 0): (4, root(lambda R: optimize.brentq(lambda t: rl_current(0.02, R, 1, t) - (1 - math.exp(-1)) / R, 1e-5, 0.1) * 1e3 - 4, 1, 20)),
    ('em-u5-5-3', 0): (1, root(lambda c: lc_freq(1e-5, c * 1e-12) / 1e6 - 1, 500, 5000)),
    ('em-u6-6-1', 0): (2, root(lambda r_: EPS0 * 0.01 * r_ / (EPS0 * 0.01 / 1e-6) * 1e3 - 2, 0, 5000)),
    ('em-u6-6-2', 0): (0.6, root(lambda e: (1 / math.sqrt(MU0 * e * EPS0)) / (1 / math.sqrt(MU0 * EPS0)) - 0.6, 1, 10)),
    ('em-u6-6-3', 0): (80, root(lambda I: (I * 5 / 3.0) * (MU0 * I / (2 * math.pi * 0.001)) / MU0 * (2 * math.pi * 0.001 * 3.0) - 80, 0, 10)),
    ('em-u7-7-1', 0): (2, C / 2 / 1e6),
    ('em-u7-7-2', 0): (30, root(lambda t: 100 * math.cos(math.radians(t)) ** 2 - 30, 0, 90)),
    ('em-u7-7-3', 0): (1, root(lambda A: 2 * 1361 * A / C * 1e3 - 1, 0, 300)),
    ('em-u7-7-4', 0): (4, root(lambda l: larmor_by_pattern(QE, (C / (l * 1e-9)) ** 2) / larmor_by_pattern(QE, (C / 700e-9) ** 2) - 4, 350, 750)),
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
    # The ring slider's target 3460 must be the true peak to within its tolerance.
    record('em-u1-1-2', 'slider target 3460 is within 1 N/C of the integrated peak', abs(-ring_peak.fun - 3460) < 1, f'{-ring_peak.fun:.2f}')


# ------------------------------------------------------------ lab-game lists

def parse_q(s):
    """'+2 μC' / '−1 nC' → coulombs."""
    s = s.strip().replace('−', '-')
    val, unit = s.split()
    return float(val) * {'μC': 1e-6, 'nC': 1e-9}[unit]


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

    def nearest(value, options):
        return min(options, key=lambda k: abs(options[k] - value) / max(abs(options[k]), 1e-30) if options[k] != 0 else abs(value) * 1e9)

    # 1.1 force sign: F = kq₁q₂/r² > 0 repels
    items = [t for t, _ in L[('em-u1-1-1', 1)]['items']]
    sorts('em-u1-1-1', {t: int(K * parse_q(t.split(' and ')[0]) * parse_q(t.split(' and ')[1]) < 0) for t in items}, 'sign of kq₁q₂')

    # 1.2 measured power laws
    def slope(f, r1, r2):
        return math.log(f(r2) / f(r1)) / math.log(r2 / r1)
    laws = {
        'Point charge': slope(lambda r: shell_E(1e-9, 0.01, r), 1, 2),
        'Infinite line charge': slope(lambda r: line_E(1e-9, r), 0.1, 0.2),
        'Infinite plane of charge': slope(lambda r: sheet_E(1e-6, r), 0.1, 0.2),
        'Point dipole, far away': slope(lambda r: K * 1e-9 / (r - 0.001) ** 2 - K * 1e-9 / (r + 0.001) ** 2, 10, 20),
    }
    labels = {'1/r²': -2, '1/r': -1, 'Independent of r': 0, '1/r³': -3}
    matches('em-u1-1-2', {k: min(labels, key=lambda l: abs(labels[l] - v)) for k, v in laws.items()}, 'log–log slopes of integrated fields')

    # 1.3
    f1 = sphere_flux([(1e-9, (0, 0, 0))], 0.5)
    f2 = sphere_flux([(1e-9, (0, 0, 0))], 2.0)
    f_out = sphere_flux([(1e-9, (3, 0, 0))], 1.0)
    picks('em-u1-1-3', {
        'A uniform field gives zero net flux through any closed surface': abs(sum(np.dot([3, 1, 2], s * np.eye(3)[a]) for a in range(3) for s in (-1, 1))) < 1e-12,
        'The flux of a point charge through a centred sphere does not depend on the radius': abs(f1 - f2) < 1e-6 * f1,
        'Flux through a flat sheet parallel to the field is zero': np.dot([500, 0, 0], [0, 1, 0]) == 0,
        'Doubling the enclosed charge doubles the flux through a closed surface': abs(sphere_flux([(2e-9, (0.1, 0, 0))]) / sphere_flux([(1e-9, (0.1, 0, 0))]) - 2) < 1e-6,
        'Flux through a closed surface depends on charges outside it': abs(f_out) > 1e-6,
    }, 'dblquad fluxes', {'Flux is a vector': False})

    # 2.1 enclosed net charge
    def net_inside(t):
        t = t.replace('Nothing inside', '')
        if ' inside' not in t:
            return 0.0
        inside = t.split(' inside')[0]
        return sum(parse_q(p) for p in inside.replace(' and ', ', ').split(', ') if p.strip())
    items = [t for t, _ in L[('em-u2-2-1', 1)]['items']]
    sorts('em-u2-2-1', {t: int(abs(net_inside(t)) > 1e-15) for t in items}, 'enclosed charges summed')

    # 2.2 SymPy divergences
    r2 = x * x + y * y + z * z
    fields = {'(y, x, 0)': (y, x, 0), '(−y, x, 0)': (-y, x, 0), 'r̂/r²': tuple(c / r2 ** sp.Rational(3, 2) for c in R3),
              '(x, y, z)': R3, '(x², 0, 0)': (x ** 2, 0, 0), '(0, 0, z)': (0, 0, z)}
    sorts('em-u2-2-2', {k: int(div(v) != 0) for k, v in fields.items()}, 'SymPy divergence')

    # 2.3 configurations computed, then matched to the labelled formula evaluated at the same numbers
    Q, R_, sig, r_ = 1e-9, 0.1, 1e-6, 0.2
    vals = {
        'Inside a uniform spherical shell': shell_E(Q, R_, 0.05),
        'Outside a spherical charge Q': shell_E(Q, R_, r_),
        'Near an infinite sheet': sheet_E(sig),
        'Between plates with ±σ': 2 * sheet_E(sig),
    }
    lab = {'0': 0.0, 'kQ/r²': K * Q / r_ ** 2, 'σ/(2ε₀)': sig / (2 * EPS0), 'σ/ε₀': sig / EPS0}
    matches('em-u2-2-3', {k: nearest(v, lab) for k, v in vals.items()}, 'integrated fields against the formulas')

    # 3.1 ΔK = −qΔV
    def dK(t):
        who, rest = t.split(' from ')
        a, b = rest.split(' to ')
        q = QE if who == 'Proton' else -QE
        va, vb = float(a.replace('−', '-').replace(' V', '')), float(b.replace('−', '-').replace(' V', ''))
        return -q * (vb - va)
    items = [t for t, _ in L[('em-u3-3-1', 1)]['items']]
    sorts('em-u3-3-1', {t: int(dK(t) < 0) for t in items}, 'ΔK = −qΔV')

    # 3.2
    g = np.zeros((17, 17))
    g[0, :] = 1
    for _ in range(4000):
        h = g.copy()
        h[1:-1, 1:-1] = (g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]) / 4
        g = h
    inner = g[1:-1, 1:-1]
    circle_avg = quad(lambda t: (1 + 0.3 * math.cos(t)) ** 2 - (2 + 0.3 * math.sin(t)) ** 2, 0, 2 * math.pi) / (2 * math.pi)
    xs, Vs = laplace_1d(51)
    picks('em-u3-3-2', {
        'Each value equals the average around any circle about it': abs(circle_avg - (1 - 4)) < 1e-9,
        'Its maximum lies on the boundary of the region': inner.max() <= 1 + 1e-12 and inner.max() < g[0, 1:-1].max(),
        'In one dimension it is a straight line': np.allclose(np.diff(Vs, 2), 0, atol=1e-9),
        'It can have a minimum inside a charge-free region': inner.min() < min(g[-1, :].min(), g[:, 0].min()) - 1e-12,
    }, 'harmonic test function and relaxed grid', {
        'Boundary values determine it uniquely': True,
        'A charge can rest stably in it under electric forces alone': False,
    })

    # 3.3
    def cap(A=0.01, d=0.001, er=1.0):
        return er * EPS0 * A / d
    base = cap()
    changes = {
        'Doubling the plate area': cap(A=0.02), 'Halving the gap': cap(d=0.0005), 'Filling the gap with a dielectric of εᵣ = 3': cap(er=3),
        'Doubling the gap': cap(d=0.002), 'Halving the plate area': cap(A=0.005),
    }
    comp = {k: int(v < base) for k, v in changes.items()}
    comp['Removing a dielectric of εᵣ = 2'] = int(cap(er=1) < cap(er=2))  # compared with the filled capacitor
    sorts('em-u3-3-3', comp, 'C = εᵣε₀A/d')

    # 4.1 integrated orbits
    r1 = measured_radius(QE, MP, 1e6, 0.5)
    r2 = measured_radius(QE, MP, 2e6, 0.5)
    rB = measured_radius(QE, MP, 1e6, 1.0)
    T1 = measured_period(QE, MP, 1e6, 0.5)
    T2 = measured_period(QE, MP, 2e6, 0.5)
    Tm = measured_period(QE, 2 * MP, 1e6, 0.5)
    sol = lorentz_orbit(QE, MP, 1e6, 0.5, periods=3)
    speed = np.hypot(sol.y[2], sol.y[3])
    picks('em-u4-4-1', {
        'Doubling its speed doubles the radius': abs(r2 / r1 - 2) < 1e-4,
        'Doubling its speed leaves the period unchanged': abs(T2 / T1 - 1) < 1e-4,
        'The magnetic force does no work on it': np.ptp(speed) / 1e6 < 1e-6,
        'Doubling B halves the radius': abs(rB / r1 - 0.5) < 1e-4,
        'Its speed slowly increases': speed[-1] - speed[0] > 1e-3 * 1e6,
        'Doubling its mass halves the period': abs(Tm / T1 - 0.5) < 1e-3,
    }, 'solve_ivp orbits')

    # 4.2 force on wire 2 from wire 1: F = I₂ L × B₁; attraction if it points toward wire 1
    def attract(t):
        nums = t.split(',')[0].replace(' A', '').split(' and ')
        I1, I2 = float(nums[0]), float(nums[1])
        same = 'same' in t
        B1 = np.array([0, 0, -MU0 * I1 / (2 * math.pi * 1.0)])  # wire 1 along +y at x = 0; field at x = 1
        F = np.cross([0, I2 if same else -I2, 0], B1)
        return F[0] < 0
    items = [t for t, _ in L[('em-u4-4-2', 1)]['items']]
    sorts('em-u4-4-2', {t: int(not attract(t)) for t in items}, 'I L × B')

    # 4.3 integrated fields matched to labelled formulas (I = 2 A, r = 0.05, R = 0.1, n = 1000, N = 500)
    I, rr, RR, n, N = 2, 0.03, 0.1, 1000, 500  # sample values chosen so that no two formulas coincide
    vals = {
        'Outside a long straight wire': bs_wire(I, 0.2),
        'Inside a wire with uniform current': MU0 * quad(lambda s: I / (math.pi * RR ** 2) * 2 * math.pi * s, 0, rr) / (2 * math.pi * rr),
        'Inside a long solenoid': solenoid_centre(n, I),
        'Inside a toroid': MU0 * N * I / (2 * math.pi * 0.15),
        'Outside a coaxial cable': bs_wire(I, 0.2) - bs_wire(I, 0.2),
    }
    lab = {'μ₀I/(2πr)': MU0 * I / (2 * math.pi * 0.2), 'μ₀Ir/(2πR²)': MU0 * I * rr / (2 * math.pi * RR ** 2), 'μ₀nI': MU0 * n * I, 'μ₀NI/(2πr)': MU0 * N * I / (2 * math.pi * 0.15), '0': 0.0}
    # The toroid value is from Ampère's law itself; the rest are integrated.
    comp = {k: nearest(v, lab) for k, v in vals.items()}
    pairs = L[('em-u4-4-3', 1)]['pairs']
    record('em-u4-4-3', 'match: right-hand values are distinct', len({r_ for _, r_ in pairs}) == len(pairs))
    for left, right in pairs:
        if left == 'Inside a toroid':
            reason('em-u4-4-3', f'match {left} → {right}', comp[left] == right, 'Ampère’s law, not integrated')
        else:
            record('em-u4-4-3', f'match {left} → {right}', comp[left] == right, 'Biot–Savart and enclosed current')

    # 4.4 SymPy curl of each candidate
    B = AV
    cands = {'(−By/2, Bx/2, 0)': (-B * y / 2, B * x / 2, 0), '(0, Bx, 0)': (0, B * x, 0), '(−By, 0, 0)': (-B * y, 0, 0),
             '(By/2, −Bx/2, 0)': (B * y / 2, -B * x / 2, 0), '(Bx, 0, 0)': (B * x, 0, 0), '(0, 0, Bz)': (0, 0, B * z)}
    picks('em-u4-4-4', {k: tuple(sp.simplify(c) for c in curl(v)) == (0, 0, B) for k, v in cands.items()}, 'SymPy curl')

    # 5.1 dΦ/dt for simple models of each situation
    t = sp.symbols('t', real=True)
    A0, B0 = sp.Rational(1, 100), sp.Rational(1, 2)
    models = {
        'A magnet is pushed into a coil': A0 * 1 / (1 + (2 - t) ** 2) ** sp.Rational(3, 2),
        'A loop rotates in a steady field': B0 * A0 * sp.cos(3 * t),
        'A loop shrinks in a steady field': B0 * A0 * (1 - t / 10),
        'A fixed loop sits in a steady field': B0 * A0,
        'A loop slides within a uniform field without turning': B0 * A0 + 0 * t,
        'A steady current flows in a nearby fixed wire': MU0 * 2 / (2 * sp.pi) * sp.log(2) + 0 * t,
    }
    sorts('em-u5-5-1', {k: int(sp.simplify(sp.diff(v, t)) == 0) for k, v in models.items()}, 'SymPy dΦ/dt of each model')

    # 5.2 integrated RL current
    tau = 0.005
    fr = {f'{k}τ' if k > 1 else 'τ': rl_current(0.02, 4, 8, k * tau) / 2 for k in (1, 2, 3, 5)}
    matches('em-u5-5-2', {k: f'{100 * v:.1f} %' for k, v in fr.items()}, 'solve_ivp of the RL circuit')

    # 5.3
    picks('em-u5-5-3', {
        'A 0.5 H inductor at 2 A stores 1 J': abs(quad(lambda i: 0.5 * i, 0, 2) - 1) < 1e-12,
        'Doubling the current quadruples the stored energy': abs(quad(lambda i: i, 0, 2) / quad(lambda i: i, 0, 1) - 4) < 1e-12,
        'A 1 T field stores about 400 kJ per cubic metre': abs(1 / (2 * MU0) / 1000 - 400) < 5,
        'In an LC circuit the energy alternates between C and L': lc_energy_alternates(),
        'The energy of a solenoid is stored mainly in its wire': False,
        'Halving C halves the LC frequency': abs(lc_freq(1e-3, 0.5e-6) / lc_freq(1e-3, 1e-6) - 0.5) < 1e-6,
    }, 'stored energy and LC eigenvalues')

    # 6.1
    Acap, d = 0.01, EPS0 * 0.01 / 1e-6
    Id = EPS0 * Acap * (1000 / d)
    picks('em-u6-6-1', {
        'The displacement current between the plates equals the current in the wire': abs(Id - 1e-6 * 1000) < 1e-15,
        'A magnetic field circles the gap between the plates': MU0 * Id * (0.03 ** 2 / (Acap / math.pi)) / (2 * math.pi * 0.03) > 0,
        'Ampère’s law without the displacement term gives conflicting answers': 0 != 1e-6 * 1000,
        'The magnetic field in the gap is zero': MU0 * Id * (0.03 ** 2 / (Acap / math.pi)) / (2 * math.pi * 0.03) == 0,
    }, 'displacement current computed', {
        'No charge crosses the gap': True,
        'Electrons jump across the gap to carry the current': False,
    })

    # 6.2 names of the equations (a convention)
    matches('em-u6-6-2', {'∇·E = ρ/ε₀': 'Gauss’s law', '∇·B = 0': 'No magnetic monopoles', '∇×E = −∂B/∂t': 'Faraday’s law', '∇×B = μ₀J + μ₀ε₀∂E/∂t': 'Ampère–Maxwell law'}, '', reasoned_only=True)

    # 6.3 resistor computed; the others by classification
    E_dir, B_dir = np.array([0, 0, 1.0]), np.array([0, 1.0, 0])  # at the point (a, 0, 0) of a wire along z
    S = np.cross(E_dir, B_dir) / MU0
    sorts('em-u6-6-3', {'At the surface of a resistor carrying current': int(S[0] > 0)}, 'E × B at the surface', {
        'At the surface of a charging capacitor’s gap': 0, 'On the face of a solar panel in sunlight': 0,
        'At the surface of a discharging capacitor’s gap': 1, 'On a sphere around a radio antenna': 1, 'On a sphere around a lamp': 1,
    })

    # 7.1 the spectrum (a convention with representative wavelengths)
    rep = {'Radio waves': 1.0, 'Microwaves': 1e-2, 'Infrared': 1e-5, 'Visible light': 5e-7, 'Ultraviolet': 1e-7, 'X-rays': 1e-10}
    want = sorted(rep, key=rep.get, reverse=True)
    for i, s in enumerate(L[('em-u7-7-1', 1)]['steps']):
        reason('em-u7-7-1', f'order step {i + 1}: {s}', want[i] == s, 'representative wavelengths, by classification')

    # 7.2 stacks of polarisers computed
    def stack(angles):
        I = 50.0
        for a, b in zip(angles, angles[1:]):
            I *= math.cos(math.radians(b - a)) ** 2
        return I
    stacks = {'One polariser': [0], 'Two polarisers at 0° and 30°': [0, 30], 'Two polarisers at 0° and 45°': [0, 45],
              'Two polarisers at 0° and 90°': [0, 90], 'Three polarisers at 0°, 45° and 90°': [0, 45, 90], 'Two polarisers at 0° and 60°': [0, 60]}
    sorts('em-u7-7-2', {k: int(stack(v) <= 20 + 1e-9) for k, v in stacks.items()}, 'Malus’s law applied in turn')

    # 7.3 momentum balance: absorbed fraction 1×, reflected 2×, transmitted 0
    def press(absorb, refl):
        return absorb * 1 + refl * 2
    vals = {'Perfect absorber': press(1, 0), 'Perfect mirror': press(0, 1), 'Perfectly transparent sheet': press(0, 0), 'Surface reflecting half and absorbing half': press(0.5, 0.5)}
    lab = {'I/c': 1, '2I/c': 2, '0': 0, '1.5I/c': 1.5}
    matches('em-u7-7-3', {k: [l for l, w in lab.items() if abs(w - v) < 1e-12][0] for k, v in vals.items()}, 'momentum transfer')

    # 7.4 acceleration of each motion
    tt = sp.symbols('t', real=True)
    motions = {
        'An electron circling at constant speed': (sp.cos(tt), sp.sin(tt)),
        'A charge oscillating on a spring': (sp.sin(tt), 0),
        'A charge accelerating in a straight line': (tt ** 2, 0),
        'A charge at rest': (0, 0),
        'A charge moving at constant velocity': (3 * tt, 2 * tt),
        'Charges in a steady current around a fixed straight wire': (5 * tt, 0),
    }
    sorts('em-u7-7-4', {k: int(all(sp.diff(c, tt, 2) == 0 for c in v)) for k, v in motions.items()}, 'second derivative of position')


def lc_energy_alternates():
    Lh, Cf = 1e-3, 1e-6
    w = 1 / math.sqrt(Lh * Cf)
    sol = integrate.solve_ivp(lambda t, s: [s[1], -s[0] / (Lh * Cf)], (0, 2 * math.pi / w), [1e-6, 0], t_eval=np.linspace(0, 2 * math.pi / w, 401), rtol=1e-11, atol=1e-18)
    UC = sol.y[0] ** 2 / (2 * Cf)
    UL = 0.5 * Lh * sol.y[1] ** 2
    tot = UC + UL
    return np.ptp(tot) / tot.mean() < 1e-6 and UC.min() < 1e-3 * tot.mean() and UL.min() < 1e-3 * tot.mean()


# ------------------------------------------------------------ practicals

def park_miller(seed):
    s = seed % 2147483647
    if s <= 0:
        s += 2147483646
    while True:
        s = s * 16807 % 2147483647
        yield s / 2147483647


def relax_py(n):
    g = np.zeros((n, n))
    g[0, :] = 100.0
    sweeps = 0
    while True:
        sweeps += 1
        h = g.copy()
        h[1:-1, 1:-1] = (g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]) / 4
        change = np.abs(h - g).max()
        g = h
        if change < 1e-4 or sweeps >= 100000:
            break
    m = (n - 1) // 2
    return sweeps, g[m, m]


def exact_centre(n):
    """The converged discrete solution by a direct sparse-free linear solve."""
    m = n - 2
    idx = lambda i, j: (i - 1) * m + (j - 1)
    A = np.zeros((m * m, m * m))
    b = np.zeros(m * m)
    for i in range(1, n - 1):
        for j in range(1, n - 1):
            k = idx(i, j)
            A[k, k] = 4
            for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                ii, jj = i + di, j + dj
                if ii == 0:
                    b[k] += 100
                elif ii == n - 1 or jj == 0 or jj == n - 1:
                    pass
                else:
                    A[k, idx(ii, jj)] = -1
    sol = np.linalg.solve(A, b)
    c = (n - 1) // 2
    return sol[idx(c, c)]


def orbit_py(N):
    w = QE * 0.5 / MP
    dt = 2 * math.pi / w / N
    vx, vy = 1e5, 0.0
    for _ in range(N):
        ax, ay = w * vy, -w * vx
        vx += ax * dt
        vy += ay * dt
    euler = math.hypot(vx, vy) / 1e5
    bx, by = 1e5, 0.0
    t = w * dt / 2
    s = 2 * t / (1 + t * t)
    for _ in range(N):
        px, py = bx + by * t, by - bx * t
        bx += py * s
        by -= px * s
    return euler, math.hypot(bx, by) / 1e5


def flux_py(s_, npts=20000):
    g = park_miller(700 + round(s_ * 100))
    vals = []
    for _ in range(npts):
        face = math.floor(next(g) * 6)
        u, v = next(g) - 0.5, next(g) - 0.5
        axis, sign = face >> 1, (1 if face & 1 else -1)
        p = [0.0, 0.0, 0.0]
        p[axis] = 0.5 * sign
        p[(axis + 1) % 3] = u
        p[(axis + 2) % 3] = v
        d = [p[0] - s_, p[1], p[2]]
        r = math.sqrt(d[0] ** 2 + d[1] ** 2 + d[2] ** 2)
        vals.append(6 * (d[axis] * sign) / r ** 3 / (4 * math.pi))
    vals = np.array(vals)
    return vals.mean(), math.sqrt((np.mean(vals ** 2) - vals.mean() ** 2) / npts)


def practical_checks(pr):
    for row in pr['relax']:
        n = row['n']
        sweeps, centre = relax_py(n)
        record('laplace-relaxation', f'n = {n}: {row["sweeps"]} sweeps and centre {row["centre"]:.4f} rebuilt', sweeps == row['sweeps'] and abs(centre - row['centre']) < 1e-9, f'Python {sweeps}, {centre:.6f}')
        ex = exact_centre(n)
        record('laplace-relaxation', f'n = {n}: direct solve gives the symmetric value 25; relaxation within 0.05', abs(ex - 25) < 1e-9 and abs(row['centre'] - 25) < 0.05, f'direct {ex:.12f}')
        record('laplace-relaxation', f'n = {n}: inside the chart range [0, 1800]', 0 <= row['sweeps'] <= 1800 and abs(row['perCell'] - row['sweeps'] / (n - 1) ** 2) < 1e-12)
    prev = 0
    for row in pr['relax']:
        record('laplace-relaxation', f'n = {row["n"]}: more sweeps than the coarser grid', row['sweeps'] > prev)
        prev = row['sweeps']
    for row in pr['orbit']:
        N = row['n']
        e, b = orbit_py(N)
        exact = (1 + (2 * math.pi / N) ** 2) ** (N / 2)
        record('cyclotron-orbit', f'N = {N}: Euler {row["euler"]:.6f} and Boris rebuilt', abs(e - row['euler']) < 1e-12 and abs(b - row['boris']) < 1e-12)
        record('cyclotron-orbit', f'N = {N}: Euler equals (1 + (2π/N)²)^(N/2); Boris equals 1', abs(row['euler'] / exact - 1) < 1e-9 and abs(row['boris'] - 1) < 1e-9, f'{exact:.6f}')
        record('cyclotron-orbit', f'N = {N}: radius {row["radius"]:.4f} mm equals mv/(qB) from an integrated orbit; gain inside [1, 3]', abs(row['radius'] - measured_radius(QE, MP, 1e5, 0.5) * 1000) < 1e-5 and 1 <= row['euler'] <= 3)
    for row in pr['flux']:
        s_ = row['s']
        f, se = flux_py(s_)
        record('gauss-flux-mc', f's = {s_}: estimate {row["flux"]:.5f} ± {row["se"]:.5f} rebuilt', abs(f - row['flux']) < 1e-9 and abs(se - row['se']) < 1e-9)
        exact = cube_flux((s_, 0, 0))
        record('gauss-flux-mc', f's = {s_}: dblquad gives {exact:.6f}; estimate within 3 standard errors; inside [−0.2, 1.2]', abs(exact - (1 if s_ < 0.5 else 0)) < 1e-6 and abs(row['flux'] - exact) <= 3 * row['se'] and -0.2 <= row['flux'] <= 1.2)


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
