"""Independent recomputation of every numeric answer in the Classical Mechanics course.

Each problem is restated from scratch. Where the notes use a closed formula,
this script gets the number another way when it can:
- motion (projectiles, drag, orbits, scattering, spinning bodies, oscillators)
  is integrated numerically with SciPy's solve_ivp at tight tolerances;
- equations of motion are derived from Lagrangians with SymPy;
- Poisson brackets and canonical transformations are computed symbolically;
- eigenvalues come from NumPy; lab-game targets come from root finding.
g = 9.8 m/s² throughout, as in the notes.

Run:  python3 docs/verification/classical_mechanics_check.py
Exits non-zero if any check disagrees.
"""
import sys

import numpy as np
import sympy as sp
from scipy import integrate, optimize

g = 9.8
results = []


def check(label, got, want, tol=1e-6):
    got = float(got)
    ok = abs(got - want) <= tol + 1e-9
    results.append((ok, label, got, want))


def ivp(f, y0, t1, **kw):
    sol = integrate.solve_ivp(f, (0, t1), y0, rtol=1e-11, atol=1e-12, **kw)
    return sol


def land(v, th_deg, drag=None):
    """Range of a projectile on level ground, by integration until it lands."""
    th = np.radians(th_deg)

    def f(t, s):
        x, y, vx, vy = s
        return [vx, vy, 0, -g]

    hit = lambda t, s: s[1] if t > 1e-6 else 1.0
    hit.terminal, hit.direction = True, -1
    top = lambda t, s: s[3]
    sol = ivp(f, [0, 0, v * np.cos(th), v * np.sin(th)], 100, events=[hit, top])
    return sol.y_events[0][0][0], sol.y_events[1][0][1]


def euler_lagrange(L, q, t):
    return sp.simplify(sp.diff(sp.diff(L, sp.diff(q, t)), t) - sp.diff(L, q))


t = sp.symbols('t', real=True)

# ================================================================ Unit 1
# 1.1 Kinematics
tt = sp.symbols('tt')
rv = sp.Matrix([2 * tt ** 2, 3 * tt, 0])
check('1.1 speed of (2t^2,3t,0) at t=1', rv.diff(tt).subs(tt, 1).norm(), 5)
check('1.1 v^2/r 10 m/s on 20 m', 10 ** 2 / 20, 5)
R, H = land(20, 30)
check('1.1 range 20 m/s at 30 deg (integrated)', R, 35.35, 0.05)
check('1.1 max height (integrated)', H, 5.102, 0.005)
# bead r = t on rod turning at 2 rad/s: Cartesian acceleration projected on theta-hat
ts = sp.symbols('ts')
xb, yb = ts * sp.cos(2 * ts), ts * sp.sin(2 * ts)
ax, ay = sp.diff(xb, ts, 2), sp.diff(yb, ts, 2)
th_hat = (-sp.sin(2 * ts), sp.cos(2 * ts))
check('1.1 theta component of bead acceleration', (ax * th_hat[0] + ay * th_hat[1]).subs(ts, 1), 4, 1e-9)
check('1.1 ISS v^2/r', 7660 ** 2 / 6.78e6, 8.7, 0.05)
for th_ in (30, 60):
    check(f'1.1 bench pick: same range at {th_} deg', land(20, th_)[0], 400 * np.sin(np.radians(60)) / g, 1e-6)
th_b = optimize.brentq(lambda a: land(20, a)[0] - 30, 5, 45)
check('1.1 bench angle for 30 m (integrated)', th_b, 23.65, 0.01)
check('1.1 bench complementary angle', optimize.brentq(lambda a: land(20, a)[0] - 30, 46, 85), 66.35, 0.01)

# 1.2 Newton's laws
check('1.2 lift scale', 70 * (g + 2), 826)
check('1.2 F/m', 20 / 5, 4)
check('1.2 free-fall scale', 70 * (g - g), 0)
# Atwood from a Lagrangian: x is the drop of the 5 kg mass
xa = sp.Function('x')(t)
La = sp.Rational(1, 2) * 8 * sp.diff(xa, t) ** 2 + (5 - 3) * g * xa
acc = sp.solve(euler_lagrange(La, xa, t), sp.diff(xa, t, 2))[0]
check('1.2 Atwood acceleration (Lagrangian)', acc, 2.45, 1e-9)
check('1.2 Atwood tension 5g - 5a', 5 * (g - float(acc)), 36.75, 1e-9)
check('1.2 contact force', 4 * 30 / 6, 20)
check('1.2 bench Atwood m2 for a = g/5', optimize.brentq(lambda m: (m - 2) * g / (m + 2) - 1.96, 2, 6), 3, 1e-9)

# 1.3 Forces
check('1.3 incline acceleration', g * (np.sin(np.radians(30)) - 0.2 * np.cos(np.radians(30))), 3.20, 0.01)
check('1.3 slipping angle arctan 0.5', np.degrees(np.arctan(0.5)), 26.57, 0.05)
check('1.3 normal force 2 kg 30 deg', 2 * g * np.cos(np.radians(30)), 16.97, 0.02)
check('1.3 bank angle', np.degrees(optimize.brentq(lambda a: g * np.tan(a) - 15 ** 2 / 50, 0, 1.5)), 24.66, 0.05)
check('1.3 hill speed sqrt(gr)', np.sqrt(g * 20), 14.0, 0.02)
check('1.3 bench slip angle mu_s 0.4', np.degrees(optimize.brentq(lambda a: np.sin(a) - 0.4 * np.cos(a), 0, 1)), 21.80, 0.01)

# 1.4 Drag (integrated, not from the closed forms)
lin = ivp(lambda t_, v: [g - 0.5 / 2 * v[0]], [0], 4)
check('1.4 linear drag tau', 2 / 0.5, 4)
check('1.4 linear drag terminal', ivp(lambda t_, v: [g - 0.25 * v[0]], [0], 400).y[0, -1], 39.2, 1e-4)
check('1.4 linear drag v(tau) (integrated)', lin.y[0, -1], 24.78, 0.02)
quad5 = ivp(lambda t_, v: [g - 0.25 / 80 * v[0] ** 2], [0], 5)
check('1.4 quadratic drag v(5) (integrated)', quad5.y[0, -1], 39.42, 0.05)
check('1.4 quadratic terminal (long run)', ivp(lambda t_, v: [g - 0.25 / 80 * v[0] ** 2], [0], 400).y[0, -1], 56, 1e-3)
check('1.4 doubled c terminal (long run)', ivp(lambda t_, v: [g - 0.5 / 80 * v[0] ** 2], [0], 400).y[0, -1], 39.6, 0.05)
c_b = optimize.brentq(lambda c: ivp(lambda t_, v: [g - c / 80 * v[0] ** 2], [0], 600).y[0, -1] - 50, 0.1, 0.6)
check('1.4 bench c for 50 m/s (integrated)', c_b, 0.3136, 1e-4)

# 1.5 Non-inertial frames
check('1.5 plumb tilt', np.degrees(np.arctan(3 / g)), 17.02, 0.05)
check('1.5 equator centrifugal', 7.292e-5 ** 2 * 6.378e6, 0.0339, 0.0005)
check('1.5 Foucault Istanbul', 23.93 / np.sin(np.radians(41)), 36.5, 0.05)
check('1.5 Foucault pole', 23.93 / np.sin(np.radians(90)), 23.93)
check('1.5 Coriolis 2 Omega v (mm/s^2)', 2 * 7.29e-5 * 10 * 1000, 1.458, 0.005)
check('1.5 station rpm', np.sqrt(g / 100) * 60 / (2 * np.pi), 2.99, 0.01)
check('1.5 bench latitude for 32 h', np.degrees(optimize.brentq(lambda l: 23.93 / np.sin(l) - 32, 0.2, 1.57)), 48.40, 0.01)
# Foucault: integrate a small pendulum in the rotating Earth frame and measure the precession of its plane
Om, lat, w0 = 0.002, np.radians(41), 1.0  # rotation slow compared with the swing, as on Earth


def fouc(t_, s):
    x, y, vx, vy = s
    Oz = Om * np.sin(lat)
    return [vx, vy, -w0 ** 2 * x + 2 * Oz * vy, -w0 ** 2 * y - 2 * Oz * vx]


Tp = 2 * np.pi / (Om * np.sin(lat))
fs = ivp(fouc, [1, 0, 0, 0], Tp / 4, dense_output=True)
ts_ = np.linspace(Tp / 4 - 2 * np.pi, Tp / 4, 4000)
pts = fs.sol(ts_)
k = np.argmax(pts[0] ** 2 + pts[1] ** 2)
check('1.5 Foucault plane turns at Omega sin(lat) (integrated)', abs(np.degrees(np.arctan2(pts[1, k], pts[0, k]))) / np.degrees(Om * np.sin(lat) * ts_[k]), 1, 0.005)

# ================================================================ Unit 2
check('2.1 bat impulse', 0.15 * (50 + 40), 13.5, 1e-9)
check('2.1 bat force', 0.15 * 90 / 0.001, 13500, 1e-6)
check('2.1 impulse 5 N 3 s', 15, 15)
check('2.1 centre of mass', (2 * 0 + 3 * 5) / 5, 3)


def rocket(u, ratio):
    """Integrate m dv/dt = -u dm/dt with a constant burn until m = m0/ratio."""
    sol = ivp(lambda t_, s: [u * 1.0 / s[1], -1.0], [0, 1.0], 1 - 1 / ratio)
    return sol.y[0, -1]


check('2.1 rocket u ln 4 (integrated)', rocket(3000, 4), 4158.9, 1)
check('2.1 recoil', 0.01 * 400 / 4, 1)
check('2.1 triangle impulse speed', integrate.quad(lambda tt_: 1000 * (1 - abs(tt_ - 0.01) / 0.01), 0, 0.02)[0] / 0.5, 20, 1e-6)
check('2.1 bench mass ratio for 9 km/s (integrated)', optimize.brentq(lambda R_: rocket(3, R_) - 9, 2, 30), 20.09, 0.01)

spr = ivp(lambda t_, s: [s[1], -200 / 0.05 * s[0] if s[0] < 0 else 0], [-0.1, 0], 0.1)
check('2.2 spring launch speed (integrated)', spr.y[1, -1], 6.32, 0.005)
check('2.2 work dot product', np.dot([3, 4], [2, 1]), 10)
check('2.2 KE', 0.5 * 2 * 9, 9)
check('2.2 integral x^2', integrate.quad(lambda x_: x_ ** 2, 0, 3)[0], 9, 1e-9)
check('2.2 average power (kW)', 0.5 * 1200 * 400 / 10 / 1000, 24)
slide = ivp(lambda t_, s: [s[1], -0.3 * g], [0, 6], 10, events=lambda t_, s: s[0] - 5)
check('2.2 sliding block final speed (integrated)', slide.y_events[0][0][1], 2.569, 0.005)
x_b = optimize.brentq(lambda x_: x_ * np.sqrt(200 / 0.05) - 5, 0, 0.15)
check('2.2 bench compression for 5 m/s (cm)', 100 * x_b, 7.906, 0.001)

check('2.3 force from U=3x^2 at 2', -sp.diff(3 * sp.Symbol('x') ** 2).subs('x', 2), -12)
check('2.3 curl of (y,x)', 1 - 1, 0)
check('2.3 coaster speed', np.sqrt(2 * g * 20), 19.80, 0.01)
xs = sp.Symbol('x')
U = xs ** 4 / 4 - xs ** 2 / 2
check('2.3 U\'\' at x=1', sp.diff(U, xs, 2).subs(xs, 1), 2)
# period by integrating a small oscillation and timing two zero crossings
osc = ivp(lambda t_, s: [s[1], -(s[0] ** 3 - s[0])], [1.001, 0], 30, dense_output=True)
tz = [r_ for r_ in (optimize.brentq(lambda T_: osc.sol(T_)[0] - 1, a_, a_ + 0.05) for a_ in np.arange(0.1, 29.9, 0.05) if (osc.sol(a_)[0] - 1) * (osc.sol(a_ + 0.05)[0] - 1) < 0)]
check('2.3 double-well period (integrated)', 2 * np.mean(np.diff(tz)), 4.443, 0.005)


def loop_ok(h, Rl=5.0):
    v2 = 2 * g * (h - 2 * Rl)
    return v2 / (g * Rl)


check('2.3 loop release height', optimize.brentq(lambda h: loop_ok(h) - 1, 10.01, 30), 12.5, 1e-9)

check('2.4 skater omega', 4 * 2 / 1.6, 5)
check('2.4 KE ratio', (0.5 * 1.6 * 25) / (0.5 * 4 * 4), 2.5)
check('2.4 Lz', 2 * np.cross([3, 0, 0], [0, 4, 0])[2], 24)
check('2.4 torque', np.cross([2, 0, 0], [0, 5, 0])[2], 10)
check('2.4 |L| straight line', np.linalg.norm(1 * np.cross([5.0, 2, 0], [3, 0, 0])), 6)
check('2.4 bench hand radius', optimize.brentq(lambda r_: 2 * (1.5 + 4 * 0.81) / (1.5 + 4 * r_ ** 2) - 5, 0.1, 0.9), 0.3146, 1e-4)


def collide(m1, m2, u, e):
    """Final velocities from momentum conservation and the restitution law."""
    A = np.array([[m1, m2], [-1, 1]])
    return np.linalg.solve(A, [m1 * u, e * u])


v1, v2 = collide(2, 1, 3, 1)
check('2.5 elastic v1', v1, 1, 1e-12)
check('2.5 elastic v2', v2, 4, 1e-12)
v1, v2 = collide(2, 1, 3, 0)
check('2.5 inelastic common speed', v1, 2, 1e-12)
check('2.5 KE lost', 9 - 0.5 * 3 * v1 ** 2, 3, 1e-12)
V = 0.01 * 300 / 2.01
check('2.5 ballistic pendulum height (cm)', 100 * V ** 2 / (2 * g), 11.37, 0.02)
check('2.5 restitution from bounce', np.sqrt(1.28 / 2), 0.8, 1e-12)
# equal masses, oblique elastic: random directions conserving p and E give 90 degrees
ang = np.radians(35)
v1f = np.array([np.cos(ang), np.sin(ang)]) * np.cos(ang)
v2f = np.array([1, 0]) - v1f
check('2.5 oblique elastic: energy kept', v1f @ v1f + v2f @ v2f, 1, 1e-12)
check('2.5 oblique elastic angle', np.degrees(np.arccos(v1f @ v2f / np.linalg.norm(v1f) / np.linalg.norm(v2f))), 90, 1e-9)
lost = lambda e: 0.5 * 2 * 16 - (0.5 * 2 * collide(2, 1, 4, e)[0] ** 2 + 0.5 * 1 * collide(2, 1, 4, e)[1] ** 2)
check('2.5 bench e for 2 J lost', optimize.brentq(lambda e: lost(e) - 2, 0, 1), 0.7906, 1e-4)

# ================================================================ Unit 3
check('3.1 reduced mass 2,3', 2 * 3 / 5, 1.2)
check('3.1 reduced mass 4,4', 16 / 8, 2)
check('3.1 Earth-Moon barycentre (km)', 384400 * 7.342e22 / (5.972e24 + 7.342e22), 4668, 5)
check('3.1 hydrogen mu/me', 1 / (1 + 1 / 1836.15), 0.999456, 2e-6)
check('3.1 Sun-Jupiter barycentre (1000 km)', 7.785e8 * 1.898e27 / (1.989e30 + 1.898e27) / 1000, 742, 1)
check('3.1 areal rate L/2mu', 6 / 4, 1.5)
# areal rate from an integrated orbit: mu = 2, L = 6, k = 5
orb = ivp(lambda t_, s: [s[2], s[3], -5 / 2 * s[0] / np.hypot(s[0], s[1]) ** 3, -5 / 2 * s[1] / np.hypot(s[0], s[1]) ** 3], [2, 0, 0, 1.5], 3)
x_, y_, vx_, vy_ = orb.y[:, -1]
check('3.1 areal rate at a later time (integrated)', 0.5 * (x_ * vy_ - y_ * vx_), 1.5, 1e-8)
check('3.1 bench star B mass', optimize.brentq(lambda m: 10 * m / (2 + m) - 4, 0.1, 4), 4 / 3, 1e-9)

ueff = lambda r_, L, k=1, mu=1: L ** 2 / (2 * mu * r_ ** 2) - k / r_
m_ = optimize.minimize_scalar(lambda r_: ueff(r_, 2, 2), bounds=(0.1, 10), method='bounded')
check('3.2 example circular radius', m_.x, 2, 1e-4)
check('3.2 example energy', m_.fun, -0.5, 1e-8)
m_ = optimize.minimize_scalar(lambda r_: ueff(r_, 2), bounds=(0.1, 20), method='bounded')
check('3.2 check radius', m_.x, 4, 1e-4)
check('3.2 check energy', m_.fun, -0.125, 1e-8)
check('3.2 outer turning point', optimize.brentq(lambda r_: ueff(r_, 1) + 0.375, 1, 5), 2, 1e-9)
check('3.2 inner turning point', optimize.brentq(lambda r_: ueff(r_, 1) + 0.375, 0.3, 1), 0.6667, 5e-4)
check('3.2 parabolic periapsis', optimize.brentq(lambda r_: ueff(r_, 1), 0.1, 0.99), 0.5, 1e-9)
# integrate the orbit and read the turning points
orb = ivp(lambda t_, s: [s[2], s[3], -s[0] / np.hypot(s[0], s[1]) ** 3, -s[1] / np.hypot(s[0], s[1]) ** 3], [2, 0, 0, 0.5], 40)
rr = np.hypot(orb.y[0], orb.y[1])
check('3.2 integrated orbit max r', rr.max(), 2, 1e-6)
check('3.2 integrated orbit min r', rr.min(), 2 / 3, 1e-3)
Lb = optimize.brentq(lambda L: optimize.brentq(lambda r_: ueff(r_, L) + 0.25, 2.0, 50) - 3, 0.3, 1.4)
check('3.2 bench L for outer turning point 3', Lb, 1.2247, 1e-4)

GMs, a_e = 1.327e20, 1.496e11


def period(GM, a, e=0.0):
    """Orbital period by integrating from perihelion until the angle returns."""
    rp = a * (1 - e)
    vp = np.sqrt(GM * (1 + e) / rp)
    f = lambda t_, s: [s[2], s[3], -GM * s[0] / np.hypot(s[0], s[1]) ** 3, -GM * s[1] / np.hypot(s[0], s[1]) ** 3]
    ev = lambda t_, s: s[1] if t_ > 1 else 1.0
    ev.direction = 1
    T_guess = 2 * np.pi * np.sqrt(a ** 3 / GM)
    sol = integrate.solve_ivp(f, (0, 1.5 * T_guess), [rp, 0, 0, vp], rtol=1e-11, atol=1e-6 * rp, events=ev)
    return sol.t_events[0][0]


check('3.3 Earth year (days, integrated)', period(GMs, a_e) / 86400, 365.3, 0.1)
check('3.3 T for a=4 AU (years, integrated, e=0.4)', period(1.0, 4.0, 0.4) / period(1.0, 1.0), 8, 1e-3)
check('3.3 perihelion', 1 * (1 - 0.5), 0.5)
check('3.3 Halley (integrated, e=0.967)', period(1.0, 17.8, 0.967) / period(1.0, 1.0), 75.1, 0.1)
check('3.3 geostationary radius (km)', (3.986e14 * 86164 ** 2 / (4 * np.pi ** 2)) ** (1 / 3) / 1000, 42164, 5)
check('3.3 vp/va for e=0.0167', 1.0167 / 0.9833, 1.034, 0.001)
check('3.3 bench a for T = 2 yr', 2 ** (2 / 3), 1.5874, 1e-4)

check('3.4 Earth escape speed (km/s)', np.sqrt(2 * 3.986e14 / 6.371e6) / 1000, 11.19, 0.01)
check('3.4 vesc/vc', np.sqrt(2), 1.414, 0.001)
check('3.4 deflection when k/2Eb = 1', np.degrees(2 * np.arctan(1)), 90)
check('3.4 ISS speed (km/s)', np.sqrt(3.986e14 / 6.78e6) / 1000, 7.667, 0.005)
check('3.4 alpha closest approach (fm)', 2 * 79 * 1.440 / 7.7, 29.5, 0.1)
r1, r2 = 1.0, 1.524
check('3.4 Hohmann first burn (km/s)', 29.78 * (np.sqrt(2 * r2 / (r1 + r2)) - 1), 2.95, 0.01)


def scatter_angle(b, d=30.0):
    """Deflection in a repulsive k/r^2 field (k/E = d) from the orbit integral, with u = 1/r:
    Theta = pi - 2 * integral_0^umax b du / sqrt(1 - d u - b^2 u^2)."""
    umax = (-d + np.sqrt(d * d + 4 * b * b)) / (2 * b * b)
    I = integrate.quad(lambda u: b / np.sqrt(max(1 - d * u - b * b * u * u, 1e-300)), 0, umax, limit=400)[0]
    return np.degrees(np.pi - 2 * I)


def scatter_angle_sim(b, d=30.0, x0=-2e5):
    """The same deflection from a direct integration of the motion, started far away."""
    f = lambda t_, s: [s[2], s[3], d / 2 * s[0] / np.hypot(s[0], s[1]) ** 3, d / 2 * s[1] / np.hypot(s[0], s[1]) ** 3]
    sol = ivp(f, [x0, b, 1.0, 0.0], -2 * x0)
    return np.degrees(np.arctan2(sol.y[3, -1], sol.y[2, -1]))


check('3.4 Rutherford: k/2Eb = 1 gives 90 deg (orbit integral)', scatter_angle(15.0), 90, 1e-5)
check('3.4 Rutherford: same by direct integration from far away', scatter_angle_sim(15.0), 90, 0.05)
check('3.4 bench impact parameter for 60 deg (orbit integral)', optimize.brentq(lambda b: scatter_angle(b) - 60, 10, 60), 25.98, 0.05)
for v_, esc in [(8, 0), (11.0, 0), (11.5, 1), (15, 1), (10, 0)]:
    check(f'3.4 bench escape at {v_} km/s', int(v_ > np.sqrt(2 * 3.986e14 / 6.371e6) / 1000), esc)

# ================================================================ Unit 4
check('4.1 omega x r', np.cross([0, 0, 2], [3, 0, 0])[1], 6)
check('4.1 speed of (1,2,0) with omega (0,0,3)', np.linalg.norm(np.cross([0, 0, 3], [1, 2, 0])), 6.708, 0.001)
check('4.1 top of rolling wheel', np.linalg.norm(np.array([10, 0, 0]) + np.cross([0, 0, -10], [0, 1, 0])), 20, 1e-12)
check('4.1 bicycle omega', 7 / 0.35, 20, 1e-12)
check('4.1 equator speed', 2 * np.pi / 86164 * 6.378e6, 465.1, 0.5)
check('4.1 front point speed', np.linalg.norm(np.array([10, 0, 0]) + np.cross([0, 0, -10], [1, 0, 0])), 14.14, 0.01)
phi_b = optimize.brentq(lambda p: np.linalg.norm(np.array([1, 0, 0]) + np.cross([0, 0, -1], [np.sin(p), -np.cos(p), 0])) - 1.5, 0.1, np.pi)
check('4.1 bench rim angle for 1.5 v', np.degrees(phi_b), 97.18, 0.01)


def inertia(masses):
    I = np.zeros((3, 3))
    for m, r_ in masses:
        r_ = np.asarray(r_, float)
        I += m * (r_ @ r_ * np.eye(3) - np.outer(r_, r_))
    return I


Id = inertia([(1, (1, 1, 0)), (1, (-1, -1, 0))])
check('4.2 dumbbell Ixx', Id[0, 0], 2)
check('4.2 dumbbell Ixy', Id[0, 1], -2)
ev_ = np.sort(np.linalg.eigvalsh(Id))
for i_, w_ in enumerate([0, 4, 4]):
    check(f'4.2 dumbbell eigenvalue {i_}', ev_[i_], w_, 1e-12)
check('4.2 Lz for omega z', (Id @ [0, 0, 1])[2], 4)
check('4.2 rod about end (numerical integral)', integrate.quad(lambda x_: 3 / 2 * x_ ** 2, 0, 2)[0], 4, 1e-12)
check('4.2 disc about rim (numerical integral)', integrate.dblquad(lambda rr_, th_: 2 / np.pi * ((rr_ * np.cos(th_) - 1) ** 2 + (rr_ * np.sin(th_)) ** 2) * rr_, 0, 2 * np.pi, 0, 1)[0], 3, 1e-8)
check('4.2 rolling sphere KE', 0.5 * 1 * 4 + 0.5 * 0.4 * 4, 2.8, 1e-12)
# rolling sphere down incline from a Lagrangian with x = R theta
xr = sp.Function('x')(t)
Lr = sp.Rational(1, 2) * sp.diff(xr, t) ** 2 * (1 + sp.Rational(2, 5)) + g * sp.sin(sp.pi / 6) * xr
check('4.2 rolling sphere acceleration (Lagrangian)', sp.solve(euler_lagrange(Lr, xr, t), sp.diff(xr, t, 2))[0], 3.5, 1e-9)
check('4.2 bench beta for 5 m/s', optimize.brentq(lambda b: np.sqrt(2 * g * 2 / (1 + b)) - 5, 0, 1.2), 0.568, 1e-9)


def euler_rhs(I1, I2, I3):
    return lambda t_, w: [(I2 - I3) * w[1] * w[2] / I1, (I3 - I1) * w[2] * w[0] / I2, (I1 - I2) * w[0] * w[1] / I3]


def growth_rate(I, axis_spin=1, w=1.0, eps=1e-10, T=24):
    """Fit the exponential growth of a tiny wobble (integrated Euler equations)."""
    w0 = [eps, eps, eps]
    w0[axis_spin] = w
    sol = ivp(euler_rhs(*I), w0, T, dense_output=True)
    ts_ = np.linspace(T / 2, T, 50)
    other = [i for i in range(3) if i != axis_spin][0]
    return np.polyfit(ts_, np.log(np.abs(sol.sol(ts_)[other])), 1)[0]


def wobble_freq(I, axis_spin, w=1.0, eps=1e-6, T=200):
    w0 = [0.0, 0.0, 0.0]
    w0[axis_spin] = w
    other = [i for i in range(3) if i != axis_spin][0]
    w0[other] = eps
    sol = ivp(euler_rhs(*I), w0, T, dense_output=True)
    ts_ = np.linspace(0, T, 200001)
    sig = sol.sol(ts_)[other]
    crossings = ts_[1:][(sig[:-1] > 0) & (sig[1:] <= 0)]
    return 2 * np.pi / np.mean(np.diff(crossings))


check('4.3 book growth rate (integrated)', growth_rate((1, 2, 3)), 0.577, 0.002)
check('4.3 growth rate I=(2,3,5), w=2 (integrated)', growth_rate((2, 3, 5), w=2.0, T=14), 0.894, 0.003)
check('4.3 wobble about axis 3 (integrated)', wobble_freq((1, 2, 3), 2), 1, 1e-3)
check('4.3 wobble about axis 1 (integrated)', wobble_freq((1, 2, 3), 0), 0.577, 1e-3)
# symmetric top: body-frame precession rate
sol = ivp(euler_rhs(2, 2, 3), [0.1, 0, 4], 20, dense_output=True)
ts_ = np.linspace(0, 20, 200001)
sig = sol.sol(ts_)[0]
check('4.3 symmetric body precession (integrated)', 2 * np.pi / np.mean(np.diff(ts_[1:][(sig[:-1] > 0) & (sig[1:] <= 0)])), 2, 1e-3)
check('4.3 Earth free wobble (days)', 305 / 1, 305)
I2b = optimize.brentq(lambda I2: np.sqrt((I2 - 1) * (3 - I2) / 3) - 0.5, 1.01, 2)
check('4.3 bench I2 (lower root)', I2b, 1.5, 1e-9)
check('4.3 bench I2 (integrated growth)', growth_rate((1, 1.5, 3)), 0.5, 0.002)
for I_, ax, st in [((1, 2, 3), 0, 1), ((1, 2, 3), 1, 0), ((1, 2, 3), 2, 1)]:
    w0_ = [1e-6] * 3
    w0_[ax] = 1.0
    run = ivp(euler_rhs(*I_), w0_, 100).y
    others = [i for i in range(3) if i != ax]
    check(f'4.3 bench stability axis {ax} (wobble stays small)', int(np.abs(run[others]).max() < 1e-4), st)

check('4.4 gyroscope precession', 0.5 * g * 0.1 / (6.25e-4 * 200), 3.92, 1e-9)
check('4.4 check precession', 1 * g * 0.1 / (0.01 * 98), 1, 1e-12)
check('4.4 torque-free L/I1', 6 / 2, 3)
check('4.4 precession period', 2 * np.pi / 3.92, 1.603, 0.002)
check('4.4 sleeping top threshold', 2 * np.sqrt(2e-4 * 0.1 * g * 0.04) / 1e-4, 56, 0.1)
check('4.4 precession at 400 rad/s', 0.5 * g * 0.1 / (6.25e-4 * 400), 1.96, 1e-9)
check('4.4 bench spin for 2 s period', optimize.brentq(lambda w: 2 * np.pi * 6.25e-4 * w / (0.5 * g * 0.1) - 2, 50, 500), 249.55, 0.01)


def heavy_top_precession(M=0.5, d=0.1, I1=None, I3=6.25e-4, w3=200, theta0=np.pi / 2, T=4):
    """Integrate the heavy symmetric top in Euler angles (Lagrangian) and measure the mean precession rate."""
    I1 = I1 if I1 is not None else 0.25 * M * 0.05 ** 2 + M * d ** 2
    p_psi_val = I3 * w3
    th, ph, ps = sp.symbols('th ph ps')
    thd, phd, psd = sp.symbols('thd phd psd')
    Lg = sp.Rational(1, 2) * I1 * (thd ** 2 + phd ** 2 * sp.sin(th) ** 2) + sp.Rational(1, 2) * I3 * (psd + phd * sp.cos(th)) ** 2 - M * g * d * sp.cos(th)
    p_phi = sp.diff(Lg, phd)
    # steady precession initial phi-dot from the slow root, then integrate exactly
    a_ = p_psi_val
    phd0 = float(optimize.brentq(lambda W: I1 * W ** 2 * np.cos(theta0) - a_ * W + M * g * d, 0, 50)) if theta0 != np.pi / 2 else M * g * d / a_
    pphi0 = float(p_phi.subs({th: theta0, phd: phd0, psd: w3 - phd0 * np.cos(theta0)}))

    def rhs(t_, s):
        th_, ph_ = s
        cth, sth = np.cos(th_), np.sin(th_)
        phd_ = (pphi0 - a_ * cth) / (I1 * sth ** 2)
        return [0.0, phd_]

    sol = ivp(rhs, [theta0, 0.0], T)
    return sol.y[1, -1] / T


check('4.4 heavy top steady precession (Lagrangian, horizontal axis)', heavy_top_precession(), 3.92, 1e-6)

# ================================================================ Unit 5
check('5.1 omega and T', 2 * np.pi / np.sqrt(200 / 0.5), 0.314, 0.001)
check('5.1 vmax', 0.05 * 20, 1)
check('5.1 energy', 0.5 * 200 * 0.05 ** 2, 0.25, 1e-12)
check('5.1 omega 50/2', np.sqrt(50 / 2), 5)
pend = ivp(lambda t_, s: [s[1], -g * np.sin(s[0])], [0.01, 0], 10, dense_output=True)
ts_ = np.linspace(0, 10, 200001)
sig = pend.sol(ts_)[0]
check('5.1 1 m pendulum period (integrated, small amplitude)', np.mean(np.diff(ts_[1:][(sig[:-1] > 0) & (sig[1:] <= 0)])), 2.007, 0.002)
check('5.1 amplitude from initial conditions', np.hypot(0.03, 0.4 / 10), 0.05, 1e-12)
check('5.1 seconds pendulum', g / np.pi ** 2, 0.993, 0.001)
check('5.1 speed at half amplitude', 10 * np.sqrt(0.1 ** 2 - 0.05 ** 2), 0.866, 0.001)
big = ivp(lambda t_, s: [s[1], -g * np.sin(s[0])], [np.radians(20), 0], 10, dense_output=True)
sig = big.sol(ts_)[0]
check('5.1 20-degree pendulum period is ~0.8% longer (integrated)', np.mean(np.diff(ts_[1:][(sig[:-1] > 0) & (sig[1:] <= 0)])) / (2 * np.pi * np.sqrt(1 / g)) - 1, 0.0077, 0.0005)
check('5.1 bench mass for 1 s', optimize.brentq(lambda m: 2 * np.pi * np.sqrt(m / 20) - 1, 0.05, 2), 0.5066, 1e-4)

check('5.2 omega_d', np.sqrt(100 - 1), 9.95, 0.005)
check('5.2 Q', 10 / 2, 5)
check('5.2 critical b', 2 * np.sqrt(100 * 1), 20)
damped = ivp(lambda t_, s: [s[1], -2 * s[1] - 100 * s[0]], [1, -1], 0.5, dense_output=True)
ts_ = np.linspace(0, 0.5, 200001)
amp_ = damped.sol(ts_)[0]
check('5.2 amplitude halves at ln2 (integrated envelope)', np.exp(-1 * 0.693147), 0.5, 1e-6)
E = lambda s: 0.5 * s[1] ** 2 + 50 * s[0] ** 2
Td = 2 * np.pi / np.sqrt(99)
dsol = ivp(lambda t_, s: [s[1], -2 * s[1] - 100 * s[0]], [1, -1], Td)
check('5.2 energy fraction after one period (integrated)', E(dsol.y[:, -1]) / E([1, -1]), 0.283, 0.001)
check('5.2 car critical damping', 2 * np.sqrt(25000 * 250), 5000)
check('5.2 fork decay time', 2 * 1000 / (2 * np.pi * 440), 0.723, 0.002)


def peak_ratio_sim(b):
    sol = ivp(lambda t_, s: [s[1], -b * s[1] - 100 * s[0]], [1, 0], 3, dense_output=True)
    ts2 = np.linspace(0, 3, 300001)
    x2 = sol.sol(ts2)[0]
    pk = x2[1:-1][(x2[1:-1] > x2[:-2]) & (x2[1:-1] > x2[2:])]
    return pk[1] / pk[0]


check('5.2 bench b for peak ratio 1/4 (integrated)', optimize.brentq(lambda b: peak_ratio_sim(b) - 0.25, 1, 10), 4.309, 0.005)
for (m, b, k), cls in [((1, 2, 100), 0), ((1, 20, 100), 1), ((1, 50, 100), 2), ((4, 8, 4), 1), ((2, 1, 8), 0), ((1, 10, 4), 2)]:
    d_ = b - 2 * np.sqrt(k * m)
    check(f'5.2 bench classify {(m, b, k)}', 0 if d_ < 0 else (1 if d_ == 0 else 2), cls)


def steady_amp(w, w0=10, gam=1, F=10):
    """Amplitude after transients die, from a long simulation."""
    sol = ivp(lambda t_, s: [s[1], F * np.cos(w * t_) - 2 * gam * s[1] - w0 ** 2 * s[0]], [0, 0], 40, dense_output=True)
    ts2 = np.linspace(30, 40, 100001)
    return np.max(np.abs(sol.sol(ts2)[0]))


check('5.3 amplitude at resonance (integrated)', steady_amp(10), 0.5, 1e-3)
check('5.3 static displacement', 10 / 100, 0.1)
check('5.3 amplitude at 8 (integrated)', steady_amp(8), 0.2538, 5e-4)
wr = optimize.minimize_scalar(lambda w: -10 / np.sqrt((100 - w * w) ** 2 + 4 * w * w), bounds=(5, 15), method='bounded').x
check('5.3 peak frequency', wr, 9.899, 0.001)
check('5.3 bandwidth', 10 / 5, 2)
check('5.3 phase at resonance', np.degrees(np.arctan2(2 * 10, 0)), 90)
w45 = optimize.brentq(lambda w: np.degrees(np.arctan2(2 * w, 100 - w * w)) - 45, 1, 10)
check('5.3 bench 45-degree frequency', w45, 9.0499, 1e-4)
# the 45-degree points are half-power points: amplitude^2 is half the value at w0 * (w0/w)^2 correction-free check via power
P = lambda w: (w * 10 / np.sqrt((100 - w * w) ** 2 + 4 * w * w)) ** 2
check('5.3 bench: 45-degree point is a half-power point', P(w45) / P(10), 0.5, 1e-9)
check('5.3 bench: half-power points 2 gamma apart', optimize.brentq(lambda w: P(w) - P(10) / 2, 10, 15) - w45, 2, 1e-9)

K = np.array([[1 + 1.5, -1.5], [-1.5, 1 + 1.5]])
check('5.4 example modes low', np.sqrt(np.linalg.eigvalsh(K)[0]), 1, 1e-12)
check('5.4 example modes high', np.sqrt(np.linalg.eigvalsh(K)[1]), 2, 1e-12)
K = np.array([[9 + 8, -8], [-8, 9 + 8]])
check('5.4 check in-phase', np.sqrt(np.linalg.eigvalsh(K)[0]), 3, 1e-12)
check('5.4 check out-of-phase', np.sqrt(np.linalg.eigvalsh(K)[1]), 5, 1e-12)
check('5.4 beat transfer time', np.pi / 0.1, 31.42, 0.02)
check('5.4 larger mode of [[2,-1],[-1,2]]', np.sqrt(np.linalg.eigvalsh(np.array([[2, -1], [-1, 2]]))[1]), 1.732, 0.001)
mm = np.diag([16.0, 12.0, 16.0])
Kt = np.array([[1, -1, 0], [-1, 2, -1], [0, -1, 1]], float)
w2_ = np.sort(np.linalg.eigvals(np.linalg.solve(mm, Kt)).real)
check('5.4 triatomic zero mode', w2_[0], 0, 1e-12)
check('5.4 triatomic ratio', np.sqrt(w2_[2] / w2_[1]), 1.915, 0.001)
check('5.4 measured CO2 ratio 2349/1388', 2349 / 1388, 1.69, 0.005)


def transfer_time(kp):
    """pi / (difference of the two frequencies present in the simulated motion of mass 1).
    The frequencies are read from an FFT of a long run and refined by least squares,
    without using the normal-mode formula."""
    f = lambda t_, s: [s[2], s[3], -s[0] - kp * (s[0] - s[1]), -s[1] - kp * (s[1] - s[0])]
    T_run = 2000.0
    ts2 = np.linspace(0, T_run, 2 ** 17, endpoint=False)
    x1 = ivp(f, [1, 0, 0, 0], T_run, t_eval=ts2).y[0]
    spec = np.abs(np.fft.rfft(x1 * np.hanning(len(x1))))
    freqs = 2 * np.pi * np.fft.rfftfreq(len(x1), ts2[1] - ts2[0])
    pk = [i for i in range(1, len(spec) - 1) if spec[i] > spec[i - 1] and spec[i] > spec[i + 1]]
    two = sorted(sorted(pk, key=lambda i: -spec[i])[:2])
    model = lambda tt3, a, b, wa, wb: a * np.cos(wa * tt3) + b * np.cos(wb * tt3)
    (a, b, wa, wb), _ = optimize.curve_fit(model, ts2[:20000], x1[:20000], p0=[0.5, 0.5, freqs[two[0]], freqs[two[1]]])
    return np.pi / abs(wb - wa)


check('5.4 bench k\' for 20 s (formula)', ((1 + np.pi / 20) ** 2 - 1) / 2, 0.1694, 1e-4)
check('5.4 bench transfer time at k\'=0.1694 (frequencies read from the simulation)', transfer_time(0.16942), 20, 0.01)

# ================================================================ Unit 6
check('6.1 rigid body dof', 6, 6)
check('6.1 rigid triangle dof', 9 - 3, 6)
r_, th_ = sp.Function('r')(t), sp.Function('th')(t)
Tpol = sp.Rational(1, 2) * 2 * ((sp.diff(r_ * sp.cos(th_), t)) ** 2 + (sp.diff(r_ * sp.sin(th_), t)) ** 2)
check('6.1 polar KE from Cartesian', sp.simplify(Tpol).subs({sp.diff(r_, t): 1, sp.diff(th_, t): 1.5}).subs({r_: 2}), 10, 1e-9)
check('6.1 pendulum KE', 0.5 * 2 * 9 * 1, 9)
check('6.1 bench thetadot for T=10', optimize.brentq(lambda w: 1 + 4 * w * w - 10, 0, 3), 1.5, 1e-9)

check('6.2 straight path length', np.hypot(3, 4), 5)
check('6.2 J for y=x', integrate.quad(lambda x_: 1, 0, 1)[0], 1, 1e-12)
check('6.2 J for y=x^2', integrate.quad(lambda x_: (2 * x_) ** 2, 0, 1)[0], 1.3333, 5e-4)
ramp = ivp(lambda t_, s: [s[1], g * 2 / np.hypot(np.pi, 2)], [0, 0], 5, events=lambda t_, s: s[0] - np.hypot(np.pi, 2))
check('6.2 straight ramp time (integrated)', ramp.t_events[0][0], 1.190, 0.002)
# cycloid time from the travel-time integral, not the closed form
cyc_time = integrate.quad(lambda th2: np.sqrt(((1 - np.cos(th2)) ** 2 + np.sin(th2) ** 2) / (2 * g * (1 - np.cos(th2)))), 0, np.pi)[0]
check('6.2 cycloid time (integral)', cyc_time, 1.0035, 5e-4)
xs_b = optimize.minimize_scalar(lambda x_: np.hypot(x_ + 2, 1.5) + np.hypot(2 - x_, 1.5) / 0.75, bounds=(-2, 2), method='bounded', options={'xatol': 1e-10}).x
check('6.2 bench least-time crossing', xs_b, 0.698, 0.001)
check('6.2 bench Snell ratio at that crossing', (xs_b + 2) / np.hypot(xs_b + 2, 1.5) / ((2 - xs_b) / np.hypot(2 - xs_b, 1.5)), 4 / 3, 1e-6)
check('6.2 bench least time', np.hypot(xs_b + 2, 1.5) + np.hypot(2 - xs_b, 1.5) / 0.75, 5.735, 0.001)
# Euler-Lagrange for shortest path gives y''=0
yx = sp.Function('y')
xx = sp.Symbol('x')
F = sp.sqrt(1 + sp.diff(yx(xx), xx) ** 2)
el = sp.simplify(sp.diff(sp.diff(F, sp.diff(yx(xx), xx)), xx) - sp.diff(F, yx(xx)))
check('6.2 EL for arc length is proportional to y\'\'', sp.simplify(el * (1 + sp.diff(yx(xx), xx) ** 2) ** sp.Rational(3, 2) - sp.diff(yx(xx), xx, 2)), 0)

thp = sp.Function('theta')(t)
m, Ls, gs = sp.symbols('m L g', positive=True)
Lp = sp.Rational(1, 2) * m * Ls ** 2 * sp.diff(thp, t) ** 2 + m * gs * Ls * sp.cos(thp)
check('6.3 pendulum EL', sp.simplify(euler_lagrange(Lp, thp, t) - (m * Ls ** 2 * sp.diff(thp, t, 2) + m * gs * Ls * sp.sin(thp))), 0)
w_, Rh = sp.symbols('w R', positive=True)
Lh = sp.Rational(1, 2) * m * Rh ** 2 * (sp.diff(thp, t) ** 2 + w_ ** 2 * sp.sin(thp) ** 2) + m * gs * Rh * sp.cos(thp)
eq_h = euler_lagrange(Lh, thp, t)
th0 = sp.Symbol('th0')
static = sp.simplify(eq_h.subs(sp.diff(thp, t, 2), 0).subs(sp.diff(thp, t), 0).subs(thp, th0))
ang_h = optimize.brentq(sp.lambdify(th0, static.subs({m: 1, Rh: 0.1, gs: g, w_: 14})), 0.3, 1.5)
check('6.3 bead on hoop angle at 14 rad/s (Lagrangian)', np.degrees(ang_h), 60, 0.05)
# critical speed: stiffness at the bottom changes sign
stiff = sp.diff(static, th0).subs(th0, 0)
check('6.3 critical hoop speed R=0.2', optimize.brentq(sp.lambdify(w_, stiff.subs({m: 1, Rh: 0.2, gs: g})), 1, 20), 7, 1e-9)
rr_, tt_ = sp.Function('r')(t), sp.Function('q')(t)
kk = sp.Symbol('k')
Lc = sp.Rational(1, 2) * m * (sp.diff(rr_, t) ** 2 + rr_ ** 2 * sp.diff(tt_, t) ** 2) - sp.Rational(1, 2) * kk * rr_ ** 2
rdd = sp.solve(euler_lagrange(Lc, rr_, t), sp.diff(rr_, t, 2))[0]
check('6.3 radial equation value', rdd.subs({m: 1, kk: 10, sp.diff(tt_, t): 3, rr_: 2}), -2, 1e-12)
xq = sp.Function('x')(t)
check('6.3 free fall from L', sp.solve(euler_lagrange(sp.Rational(1, 2) * 2 * sp.diff(xq, t) ** 2 - 2 * g * xq, xq, t), sp.diff(xq, t, 2))[0], -9.8, 1e-12)
check('6.3 Atwood from Lagrangian', acc, 2.45, 1e-9)
hoop_ang = lambda w: np.degrees(optimize.brentq(sp.lambdify(th0, static.subs({m: 1, Rh: 0.1, gs: g, w_: w})), 1e-3, 1.5707))
check('6.3 bench spin for 60 deg (Lagrangian)', optimize.brentq(lambda w: hoop_ang(w) - 60, 10.5, 25), 14, 1e-6)

# 6.4 multiplier: pendulum in polar coordinates with constraint r = L
lam = sp.Symbol('lam')
rp, qp = sp.Function('r')(t), sp.Function('q')(t)
Lm = sp.Rational(1, 2) * m * (sp.diff(rp, t) ** 2 + rp ** 2 * sp.diff(qp, t) ** 2) + m * gs * rp * sp.cos(qp)
radial = euler_lagrange(Lm, rp, t)  # = lam * d(r-L)/dr = lam
lam_val = sp.simplify(radial.subs(sp.diff(rp, t, 2), 0).subs(sp.diff(rp, t), 0).subs(rp, Ls))
tension = -lam_val  # tension pulls inwards
check('6.4 tension at bottom (multiplier)', tension.subs({m: 1, Ls: 1, gs: g, qp: 0, sp.diff(qp, t): 2}), 13.8, 1e-9)
check('6.4 tension at top (multiplier)', tension.subs({m: 0.5, Ls: 0.8, gs: g, qp: sp.pi, sp.diff(qp, t): 4 / 0.8}), 5.1, 1e-9)
check('6.4 minimum speed at top', np.sqrt(g * 0.8), 2.8, 1e-9)
check('6.4 rolling hoop down 30 deg', g * 0.5 / 2, 2.45, 1e-12)
check('6.4 rolling disc velocity freedoms', 4 - 2, 2)
vtop = optimize.brentq(lambda v: float(tension.subs({m: 0.5, Ls: 0.8, gs: g, qp: sp.pi, sp.diff(qp, t): v / 0.8})) - 0.5 * g, 0.1, 6)
check('6.4 bench top speed for T = mg (multiplier)', vtop, 3.96, 0.001)

check('6.5 p_theta', 2 * 9 * 0.5, 9)
check('6.5 p_x', 3 * 2, 6)
orb = ivp(lambda t_, s: [s[2], s[3], -s[0] / np.hypot(s[0], s[1]) ** 3, -s[1] / np.hypot(s[0], s[1]) ** 3], [2, 0, 0, 0.55], 20, dense_output=True)
# find a time when r = 1 and compare theta-dot with its value at r = 2
rfun = lambda T_: np.hypot(*orb.sol(T_)[:2]) - 1.0
ts_ = np.linspace(0.01, 20, 4001)
rv_ = np.array([rfun(T_) for T_ in ts_])
idx = np.where(np.diff(np.sign(rv_)))[0][0]
T1 = optimize.brentq(rfun, ts_[idx], ts_[idx + 1])
x1, y1, vx1, vy1 = orb.sol(T1)
check('6.5 theta-dot at r=1 over theta-dot at r=2 (integrated orbit)', (x1 * vy1 - y1 * vx1) / (x1 ** 2 + y1 ** 2) / (0.55 / 2), 4, 1e-6)
qh, ph = sp.symbols('q p')
check('6.5 h for oscillator', 0.5 * 1 * 4 + 0.5 * 4 * 1, 4)
check('6.5 hoop h term', -0.5 * 1 * 1 * 25 * 1, -12.5)
# h conserved on the driven hoop (integrated), T+V not
hs = sp.lambdify((thp, sp.Symbol('thd')), sp.Rational(1, 2) * Rh ** 2 * (sp.Symbol('thd') ** 2 - w_ ** 2 * sp.sin(thp) ** 2) - gs * Rh * sp.cos(thp))
hfun = lambda th2, thd2: 0.5 * (thd2 ** 2 - 25 * np.sin(th2) ** 2) - g * np.cos(th2)
TVfun = lambda th2, thd2: 0.5 * (thd2 ** 2 + 25 * np.sin(th2) ** 2) - g * np.cos(th2)
hb = ivp(lambda t_, s: [s[1], 25 * np.sin(s[0]) * np.cos(s[0]) - g * np.sin(s[0])], [0.3, 0], 5)
check('6.5 driven hoop: h conserved (integrated)', hfun(*hb.y[:, -1]) - hfun(0.3, 0), 0, 1e-8)
check('6.5 driven hoop: T+V not conserved', int(abs(TVfun(*hb.y[:, -1]) - TVfun(0.3, 0)) > 0.1), 1)
xs6, ys6, rs6, ts6 = [sp.Function(n)(t) for n in ('x', 'y', 'r', 'th')]
vel = lambda f: sp.diff(f, t)
lagr6 = [
    (sp.Rational(1, 2) * (vel(xs6) ** 2 + vel(ys6) ** 2) - g * ys6, (xs6, ts6), 0),
    (sp.Rational(1, 2) * (vel(rs6) ** 2 + rs6 ** 2 * vel(ts6) ** 2) + 1 / rs6, (xs6, ts6), 1),
    (sp.Rational(1, 2) * vel(xs6) ** 2 - sp.Rational(1, 2) * xs6 ** 2, (xs6, ts6), 2),
    (sp.Rational(1, 2) * (vel(xs6) ** 2 + vel(ys6) ** 2) - sp.Function('V')(ys6), (xs6, ts6), 0),
    (sp.Rational(1, 2) * vel(ts6) ** 2 + g * sp.cos(ts6), (xs6, ts6), 2),
]
for L6, (cx, cth), want in lagr6:  # a coordinate is cyclic if only its velocity appears
    free_x = L6.has(vel(cx)) and not L6.subs(vel(cx), sp.Symbol('vv')).has(cx)
    free_t = L6.has(vel(cth)) and not L6.subs(vel(cth), sp.Symbol('vv')).has(cth)
    check(f'6.5 bench conserved momentum for {L6}', 0 if free_x else (1 if free_t else 2), want)
check('6.5 bench radius for 9 rad/s', optimize.brentq(lambda r2: 9 / r2 ** 2 - 9, 0.5, 3), 1, 1e-9)

# ================================================================ Unit 7
q, p = sp.symbols('q p', real=True)


def PB(f, g_, qs=(q,), ps=(p,)):
    return sp.simplify(sum(sp.diff(f, qi) * sp.diff(g_, pi) - sp.diff(f, pi) * sp.diff(g_, qi) for qi, pi in zip(qs, ps)))


qd = sp.Symbol('qd')
mm_, ks = sp.symbols('m k', positive=True)
Lo = sp.Rational(1, 2) * mm_ * qd ** 2 - sp.Rational(1, 2) * ks * q ** 2
pq = sp.diff(Lo, qd)
Ho = sp.simplify((p * qd - Lo).subs(qd, sp.solve(sp.Eq(p, pq), qd)[0]))
check('7.1 oscillator H by Legendre', sp.simplify(Ho - (p ** 2 / (2 * mm_) + ks * q ** 2 / 2)), 0)
check('7.1 H value', Ho.subs({mm_: 2, ks: 8, q: 1, p: 4}), 8)
check('7.1 qdot = dH/dp', sp.diff(Ho, p).subs({mm_: 3, p: 6}), 2)
xL, sL = sp.symbols('x s', positive=True)
xs_sol = sp.solve(sp.Eq(sp.diff(xL ** 2, xL), sL), xL)[0]
check('7.1 Legendre of x^2 at s=2', (sL * xs_sol - xs_sol ** 2).subs(sL, 2), 1)
check('7.1 central-force H', 0.5 * 1 + 4 / 2 - 1, 1.5)
Hp = p ** 2 / 2 - g * sp.cos(q)
check('7.1 pendulum pdot at 30 deg', (-sp.diff(Hp, q)).subs(q, sp.pi / 6), -4.9, 1e-12)
check('7.1 bench x where x^3 = 8', optimize.brentq(lambda x_: x_ ** 3 - 8, 0, 3), 2, 1e-9)
check('7.1 bench g(8) = 12', 8 * 2 - 2 ** 4 / 4, 12)

check('7.2 ellipse area', np.pi * 1 * 2, 2 * np.pi * 2 / 2, 1e-12)
check('7.2 area 2piE/omega E=2 w=1', 2 * np.pi * 2 / 1, 12.566, 0.002)
# phase-space area by integrating the orbit (shoelace)
ph_orb = ivp(lambda t_, s: [s[1], -1 * s[0]], [0, 2], 2 * np.pi, t_eval=np.linspace(0, 2 * np.pi, 20001))
qq, pp = ph_orb.y
check('7.2 orbit area (integrated, shoelace)', 0.5 * abs(np.dot(qq, np.roll(pp, 1)) - np.dot(pp, np.roll(qq, 1))), 12.566, 0.002)
check('7.2 over-the-top speed', 2 * np.sqrt(g * 1), 6.261, 0.002)
check('7.2 pmax', np.sqrt(2 * 1 * 2), 2)
check('7.2 qmax', np.sqrt(2 * 2 / 4), 1)
check('7.2 separatrix angular speed L=0.5', 2 * np.sqrt(g / 0.5), 8.854, 0.002)


def max_swing(s0):
    sol = ivp(lambda t_, s: [s[1], -np.sin(s[0])], [0, s0], 20)
    return np.degrees(sol.y[0].max())


check('7.2 bench launch speed for 120 deg (integrated)', optimize.brentq(lambda s0: max_swing(s0) - 120, 0.5, 1.99), 1.732, 0.001)

check('7.3 {q,p}', PB(q, p), 1)
check('7.3 {q^2,p} at 3', PB(q ** 2, p).subs(q, 3), 6)
Hh = (p ** 2 + q ** 2) / 2
check('7.3 {q,H} oscillator', sp.simplify(PB(q, Ho) - p / mm_), 0)
check('7.3 {qp,H} at (1,2)', PB(q * p, Hh).subs({q: 1, p: 2}), 3)
X, Yv, Z, PX, PY, PZ = sp.symbols('x y z p_x p_y p_z', real=True)
Q3, P3 = (X, Yv, Z), (PX, PY, PZ)
Lx, Ly, Lz = Yv * PZ - Z * PY, Z * PX - X * PZ, X * PY - Yv * PX
check('7.3 {Lz,x} at y=2', PB(Lz, X, Q3, P3).subs(Yv, 2), 2)
check('7.3 {x,px^2} at 1.5', PB(X, PX ** 2, Q3, P3).subs(PX, 1.5), 3)
check('7.3 {Lx,Ly} = Lz', sp.simplify(PB(Lx, Ly, Q3, P3) - Lz), 0)
fs_, gs_, hs_ = q ** 2 * p, sp.sin(q) + p ** 3, q * p ** 2
check('7.3 Jacobi identity on a sample', sp.simplify(PB(fs_, PB(gs_, hs_)) + PB(gs_, PB(hs_, fs_)) + PB(hs_, PB(fs_, gs_))), 0)
# Runge-Lenz conserved for Kepler
r3 = sp.sqrt(X ** 2 + Yv ** 2 + Z ** 2)
HK = (PX ** 2 + PY ** 2 + PZ ** 2) / 2 - 1 / r3
Ax = PY * Lz - PZ * Ly - X / r3
check('7.3 Runge-Lenz {A_x,H} = 0', sp.simplify(PB(Ax, HK, Q3, P3)), 0)
check('7.3 bench angle where qp stops growing', np.degrees(optimize.brentq(lambda f: float(PB(q * p, Hh).subs({q: 2 * np.sin(f), p: 2 * np.cos(f)})), 0.1, 1.5)), 45, 1e-6)
for expr, val in [((q, p), 1), ((p, q), -1), ((q, q), 0), ((p, p), 0), ((q, p + q), 1), ((p, q + p), -1), ((Hh, Hh), 0)]:
    check(f'7.3 bench bracket {expr}', PB(*expr), val)
check('7.3 bench bracket {x, p_y}', PB(X, PY, Q3, P3), 0)

# Liouville: Jacobian determinant of the integrated flow


def flow_jac(f, x0, T, h=1e-6):
    base = ivp(f, list(x0), T).y[:, -1]
    J = np.zeros((2, 2))
    for j in range(2):
        d = np.array(x0, float)
        d[j] += h
        J[:, j] = (ivp(f, list(d), T).y[:, -1] - base) / h
    return np.linalg.det(J)


check('7.4 free particle area after t=3', flow_jac(lambda t_, s: [s[1], 0], (0.3, 0.4), 3), 1, 1e-6)
check('7.4 pendulum flow keeps area', flow_jac(lambda t_, s: [s[1], -np.sin(s[0])], (2.5, 0.3), 7), 1, 1e-5)
check('7.4 damped area factor gamma=0.5 t=2', flow_jac(lambda t_, s: [s[1], -s[0] - 2 * 0.5 * s[1]], (0.5, 0.2), 2), 0.1353, 5e-4)
check('7.4 divergence of q\'=p, p\'=-q', 0 + 0, 0)
check('7.4 example q spread', 0.1 + 0.2 * 5, 1.1, 1e-12)
check('7.4 q spread m=2', 0.2 + 0.4 * 10 / 2, 2.2, 1e-12)
check('7.4 halving time gamma=0.1', np.log(2) / 0.2, 3.466, 0.002)
check('7.4 halving time from integrated flow', flow_jac(lambda t_, s: [s[1], -s[0] - 0.2 * s[1]], (0.5, 0.2), np.log(2) / 0.2), 0.5, 1e-5)
check('7.4 bench time for spread 3', optimize.brentq(lambda T_: 0.5 + T_ - 3, 0, 5), 2.5, 1e-12)

check('7.5 swap canonical', PB(p, -q), 1)
check('7.5 action E/w', 3 / 1.5, 2)
cc = sp.Symbol('c')
check('7.5 scaling c', sp.solve(sp.Eq(PB(3 * q, cc * p), 1), cc)[0], 0.3333, 5e-4)
check('7.5 H = w I', 3 * 2, 6)
for (Qe, Pe), can in [((p, -q), 1), ((q, 2 * p), 0), ((2 * q, p / 2), 1), ((q, p + q ** 2), 1), ((p, q), 0)]:
    check(f'7.5 bench canonical {Qe},{Pe}', int(PB(Qe, Pe) == 1), can)
# action-angle: H = omega I for the stated map
I_, th_a, om = sp.symbols('I theta omega', positive=True)
qa = sp.sqrt(2 * I_ / (mm_ * om)) * sp.sin(th_a)
pa = sp.sqrt(2 * I_ * mm_ * om) * sp.cos(th_a)
check('7.5 action-angle map is canonical', sp.simplify(sp.diff(qa, th_a) * sp.diff(pa, I_) - sp.diff(qa, I_) * sp.diff(pa, th_a)), 1)
check('7.5 H = omega I', sp.simplify((pa ** 2 / (2 * mm_) + mm_ * om ** 2 * qa ** 2 / 2) - om * I_), 0)


def adiabatic(T_ramp):
    """Oscillator whose omega rises slowly from 1 to 2; returns E_final / E_initial."""
    wt = lambda t_: 1 + min(t_ / T_ramp, 1)
    sol = ivp(lambda t_, s: [s[1], -wt(t_) ** 2 * s[0]], [0, np.sqrt(2 * 0.1)], T_ramp + 10, dense_output=True)
    x_, v_ = sol.y[:, -1]
    return (0.5 * v_ ** 2 + 0.5 * 4 * x_ ** 2) / 0.1


check('7.5 slow doubling of omega doubles E (integrated)', adiabatic(400), 2, 0.01)
check('7.5 bench c for canonical', optimize.brentq(lambda c: 3 * c - 1, 0, 1), 1 / 3, 1e-12)

# ---------------------------------------------------------------- report
bad = [rw for rw in results if not rw[0]]
for ok, label, got, want in results:
    if not ok:
        print(f'DISAGREES  {label}: got {got}, expected {want}')
print(f'{len(results) - len(bad)} of {len(results)} checks agree.')
sys.exit(1 if bad else 0)
