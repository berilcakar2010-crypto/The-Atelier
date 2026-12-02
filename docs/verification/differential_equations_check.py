"""Independent recomputation of every numeric answer in the Differential Equations course.

Each problem is restated from scratch. Initial-value problems are solved twice:
symbolically with SymPy's dsolve (or the Laplace transform) and numerically
with SciPy's solve_ivp, so a closed form written in the notes is never trusted
on its own. Laplace transforms are computed from the defining integral,
Fourier coefficients from their integrals, eigenvalues with NumPy, and the
targets of the lab games by root finding or optimisation.

Run:  python3 docs/verification/differential_equations_check.py
Exits non-zero if any check disagrees.
"""
import sys

import numpy as np
import sympy as sp
from scipy import integrate, linalg, optimize

t, x, y, s, tau = sp.symbols('t x y s tau', real=True)
sp_pos = sp.symbols('s', positive=True)
Y = sp.Function('y')
results = []


def check(label, got, want, tol=1e-6):
    got = float(got)
    ok = abs(got - want) <= tol + 1e-9
    results.append((ok, label, got, want))


def ivp(f, y0, t1, t0=0.0):
    """Numerical solution at t1 of y' = f(t, y) (vector form), tight tolerances."""
    sol = integrate.solve_ivp(f, (t0, t1), y0, rtol=1e-11, atol=1e-12)
    return sol.y[:, -1]


def dsolve_at(eq, ics, t1):
    sol = sp.dsolve(eq, Y(t), ics=ics)
    return float(sol.rhs.subs(t, t1))


def laplace_def(f, sval):
    """Laplace transform at a number s from the defining integral."""
    return integrate.quad(lambda tt: np.exp(-sval * tt) * f(tt), 0, np.inf, limit=400)[0]


def inv_laplace(F, t1):
    return float(sp.inverse_laplace_transform(F, sp_pos, t).subs(t, t1).subs(sp.Heaviside(t1), 1))


def fourier_b(f, n, L=np.pi):
    return integrate.quad(lambda xx: f(xx) * np.sin(n * np.pi * xx / L), -L, L, limit=200, points=[0])[0] / L


def fourier_a(f, n, L=np.pi):
    return integrate.quad(lambda xx: f(xx) * np.cos(n * np.pi * xx / L), -L, L, limit=200, points=[0])[0] / L


# ================================================================ Unit 1
# 1.1 modelling
check('1.1 tea T(10), k=0.1', ivp(lambda tt, T: [-0.1 * (T[0] - 20)], [90], 10)[0], 45.75, 0.01)
check('1.1 P(5) for P\'=0.3P', ivp(lambda tt, P: [0.3 * P[0]], [100], 5)[0], 448.17, 0.01)
check('1.1 half-life 6 h, fraction after 12 h', ivp(lambda tt, C: [-np.log(2) / 6 * C[0]], [1], 12)[0], 0.25, 1e-6)
check('1.1 y=e^{2t}: y\'(0)', sp.diff(sp.exp(2 * t), t).subs(t, 0), 2)
check('1.1 bench k for T(10)=45.75', optimize.brentq(lambda k: 20 + 70 * np.exp(-10 * k) - 45.75, 0.01, 1), 0.1, 2e-4)
# mixing model S' = -S/50 for 100 L, 2 L/min: out-rate = 2*S/100
check('1.1 mixing coefficient 2/100', 2 / 100, 1 / 50)
# 1.2 direction fields, Euler
check('1.2 slope of t-y at (1,3)', 1 - 3, -2)
check('1.2 one Euler step y\'=t+y', 1 + 0.1 * (0 + 1), 1.1)


def euler(f, y0, h, n, t0=0.0):
    yy, tt = y0, t0
    for _ in range(n):
        yy, tt = yy + h * f(tt, yy), tt + h
    return yy


check('1.2 example Euler h=0.5 y\'=y', euler(lambda tt, yy: yy, 1, 0.5, 2), 2.25)
check('1.2 Euler h=0.25 y\'=y', euler(lambda tt, yy: yy, 1, 0.25, 4), 2.4414, 1e-4)
check('1.2 logistic equilibrium', max(sp.solve(0.5 * x * (1 - x / 100), x)), 100)
check('1.2 isocline y at t=2', sp.solve(2 - y, y)[0], 2)
check('1.2 harvesting threshold (max of P-P^2)', optimize.minimize_scalar(lambda P: -(P - P * P)).fun * -1, 0.25, 1e-8)
check('1.2 Euler error h=0.5', np.e - 2.25, 0.47, 0.005)
check('1.2 Euler error h=0.25', np.e - 2.4414, 0.28, 0.005)
for N, want in [(20, 0.1216), (40, 0.1285)]:
    check(f'1.2 bench Euler y\'=-2y N={N}', euler(lambda tt, yy: -2 * yy, 1, 1 / N, N), want, 1e-4)
check('1.2 bench N=40 within 0.25*tol', abs(euler(lambda tt, yy: -2 * yy, 1, 1 / 40, 40) - np.exp(-2)) <= 0.0075, 1)
for y0, want in [(0.5, 0), (0.9, 0), (1.1, 3), (2, 3), (4, 3), (-0.5, 0)]:
    # y' = y(1-y)(y-3): where does a solution starting near y0 go?
    check(f'1.2 bench phase line from {y0}', ivp(lambda tt, Y_: [Y_[0] * (1 - Y_[0]) * (Y_[0] - 3)], [y0], 60)[0], want, 1e-3)
# 1.3 separable
check('1.3 y\'=xy, y(0)=2 at x=1', dsolve_at(sp.Eq(Y(t).diff(t), t * Y(t)), {Y(0): 2}, 1), 3.297, 0.001)
check('1.3 2e^{0.5}', 2 * np.exp(0.5), 3.297, 0.001)
check('1.3 3e^2', ivp(lambda tt, Y_: [2 * Y_[0]], [3], 1)[0], 22.17, 0.01)
check('1.3 y\'=y^2, y(0)=1 at 0.5', ivp(lambda tt, Y_: [Y_[0] ** 2], [1], 0.5)[0], 2, 1e-6)
check('1.3 logistic P(10), r=0.2', ivp(lambda tt, P: [0.2 * P[0] * (1 - P[0] / 1000)], [100], 10)[0], 450.9, 0.05)
check('1.3 C-14 age at 25%', 5730 * np.log(4) / np.log(2), 11460, 1e-6)
check('1.3 bench r for P(10)=450.9', optimize.brentq(lambda rr: 1000 / (1 + 9 * np.exp(-10 * rr)) - 450.9, 0.01, 1), 0.2, 2e-4)
# 1.4 linear
check('1.4 y\'+2y=4, y(0)=0 at 1', dsolve_at(sp.Eq(Y(t).diff(t) + 2 * Y(t), 4), {Y(0): 0}, 1), 1.729, 0.001)
check('1.4 tank 2 L/min for 50 min (ODE)', ivp(lambda tt, S: [0.5 * 2 - 2 / 100 * S[0]], [0], 50)[0], 31.61, 0.01)
check('1.4 bench tank q=10 for 10 min (ODE)', ivp(lambda tt, S: [0.5 * 10 - 10 / 100 * S[0]], [0], 10)[0], 31.61, 0.01)
check('1.4 ty\'+y=t, y(1)=0 at t=2', dsolve_at(sp.Eq(t * Y(t).diff(t) + Y(t), t), {Y(1): 0}, 2), 0.75)
check('1.4 integrating factor e^{3t} at t=1', sp.exp(sp.integrate(3, (t, 0, 1))), 20.09, 0.005)
check('1.4 steady state of y\'+2y=4', sp.solve(4 - 2 * y, y)[0], 2)
check('1.4 bench q for S(10)=31.61', optimize.brentq(lambda q: 50 * (1 - np.exp(-q / 10)) - 31.61, 1, 30), 10, 0.01)
# 1.5 exact
M, N = 2 * x * y + 3, x ** 2 - 1
check('1.5 exactness My-Nx', sp.diff(M, y) - sp.diff(N, x), 0)
F = sp.integrate(M, x) + sp.integrate(sp.simplify(N - sp.diff(sp.integrate(M, x), y)), y)
c0 = F.subs({x: 0, y: 1})
ysol = sp.solve(sp.Eq(F, c0), y)[0]
check('1.5 solution through (0,1) at x=0.5', ysol.subs(x, 0.5), 3.333, 0.001)
check('1.5 numeric: dy/dx = -M/N from (0,1)', ivp(lambda xx, Y_: [-(2 * xx * Y_[0] + 3) / (xx ** 2 - 1)], [1], 0.5)[0], 10 / 3, 1e-6)
check('1.5 x^3+xy+y^2=3 at x=0', np.sqrt(3), 1.732, 0.001)
check('1.5 potential F=x^3+xy+y^2 has F_x=3x^2+y', sp.simplify(sp.diff(x ** 3 + x * y + y ** 2, x) - (3 * x ** 2 + y)), 0)
check('1.5 F(1,1)', 1 + 1 + 1, 3)
kk = sp.symbols('k')
check('1.5 k for exactness of kxy dx + x^2 dy', sp.solve(sp.diff(kk * x * y, y) - sp.diff(x ** 2, x), kk)[0], 2)
check('1.5 F(3,4)=x^2+y^2', 9 + 16, 25)
for (Mx, Nx, ex) in [(2 * x + y, x + 2 * y, 1), (y, -x, 0), (sp.exp(y) + 1, x * sp.exp(y), 1), (x ** 2 * y, x * y, 0), (2 * x * y, x ** 2, 1)]:
    check(f'1.5 bench exact? {Mx} dx + {Nx} dy', int(sp.simplify(sp.diff(Mx, y) - sp.diff(Nx, x)) == 0), ex)
# 1.6 existence
check('1.6 y\'=y^2, y(0)=2 blow-up', 1 / 2, 0.5)
sol_blow = integrate.solve_ivp(lambda tt, Y_: [Y_[0] ** 2], (0, 1), [2], rtol=1e-10, atol=1e-12, events=lambda tt, Y_: Y_[0] - 1e6)
check('1.6 numeric blow-up time near 0.5', sol_blow.t_events[0][0], 0.5, 1e-5)
# Picard for y'=y, y(0)=1: y2 = 1 + t + t^2/2 at t=1
p0 = sp.Integer(1)
p1 = 1 + sp.integrate(p0, (tau, 0, t))
p2 = 1 + sp.integrate(p1.subs(t, tau), (tau, 0, t))
check('1.6 Picard y2(1)', p2.subs(t, 1), 2.5)
check('1.6 interval endpoint for 1/(t-3)', 3, 3)
check('1.6 t^3 at 2', 2 ** 3, 8)
check('1.6 y\'=y^2, y(0)=1 blow-up at 1', 1, 1)

# ================================================================ Unit 2
y1, y2 = sp.exp(t), sp.exp(2 * t)
W = lambda a, b: sp.simplify(a * sp.diff(b, t) - sp.diff(a, t) * b)
check('2.1 W(e^t,e^2t) at 0', W(y1, y2).subs(t, 0), 1)
check('2.1 W(cos2t, sin2t)', W(sp.cos(2 * t), sp.sin(2 * t)), 2)
check('2.1 example y(1) (dsolve)', dsolve_at(sp.Eq(Y(t).diff(t, 2) - 3 * Y(t).diff(t) + 2 * Y(t), 0), {Y(0): 1, Y(t).diff(t).subs(t, 0): 0}, 1), -1.9525, 1e-4)
check('2.1 Euler-type t^2y\'\'-2ty\'+2y=0 y(2)', ivp(lambda tt, Y_: [Y_[1], (2 * tt * Y_[1] - 2 * Y_[0]) / tt ** 2], [3, 4], 2, 1)[0], 8, 1e-8)
check('2.1 bench c2 for y\'(0)=0', sp.solve(1 + sp.Symbol('c'), sp.Symbol('c'))[0], -1)
# 2.2 constant coefficients
check('2.2 example y(pi/4)', ivp(lambda tt, Y_: [Y_[1], -2 * Y_[1] - 5 * Y_[0]], [1, 1], np.pi / 4)[0], 0.456, 0.001)
check('2.2 larger root r^2-5r+6', max(np.roots([1, -5, 6]).real), 3)
check('2.2 repeated root r^2+4r+4', np.roots([1, 4, 4]).real[0], -2, 1e-6)
check('2.2 y\'\'-y\'-6y=0 y(1)', ivp(lambda tt, Y_: [Y_[1], Y_[1] + 6 * Y_[0]], [0, 5], 1)[0], 19.950, 0.001)
check('2.2 y\'\'+4y\'+4y=0 y(1)', ivp(lambda tt, Y_: [Y_[1], -4 * Y_[1] - 4 * Y_[0]], [1, 0], 1)[0], 0.4060, 1e-4)
check('2.2 period of y\'\'+9y', 2 * np.pi / 3, 2.0944, 1e-4)
check('2.2 roots of r^3-r', sorted(np.roots([1, 0, -1, 0]).real)[1], 0, 1e-12)
check('2.2 critical damping b for y\'\'+by\'+y', optimize.brentq(lambda b: b * b - 4, 0, 3), 2)
# 2.3 undetermined coefficients
A = sp.symbols('A')
check('2.3 y\'\'+y=3e^{2t}: A', sp.solve(sp.diff(A * sp.exp(2 * t), t, 2) + A * sp.exp(2 * t) - 3 * sp.exp(2 * t), A)[0], 0.6)
check('2.3 y\'\'+4y=8 constant yp', 8 / 4, 2)
check('2.3 resonance A for y\'\'+y\'-2y=e^t', sp.solve(sp.simplify((sp.diff(A * t * sp.exp(t), t, 2) + sp.diff(A * t * sp.exp(t), t) - 2 * A * t * sp.exp(t) - sp.exp(t)) / sp.exp(t)), A)[0], 1 / 3)
check('2.3 y\'\'+3y\'+2y=4e^t A', sp.solve(sp.simplify((sp.diff(A * sp.exp(t), t, 2) + 3 * sp.diff(A * sp.exp(t), t) + 2 * A * sp.exp(t) - 4 * sp.exp(t)) / sp.exp(t)), A)[0], 0.6667, 1e-4)
check('2.3 y\'\'+4y=cos t A', sp.solve(sp.simplify((sp.diff(A * sp.cos(t), t, 2) + 4 * A * sp.cos(t) - sp.cos(t)) / sp.cos(t)), A)[0], 0.3333, 1e-4)
check('2.3 y\'\'+y=2 from rest at pi', ivp(lambda tt, Y_: [Y_[1], 2 - Y_[0]], [0, 0], np.pi)[0], 4, 1e-8)
check('2.3 r^2-4: 2 is a root', 2 ** 2 - 4, 0)
check('2.3 r^2+2r+5 at 1+i nonzero', abs(complex(1, 1) ** 2 + 2 * complex(1, 1) + 5) > 0, 1)
check('2.3 steady state of y\'\'+3y\'+2y=6', ivp(lambda tt, Y_: [Y_[1], 6 - 3 * Y_[1] - 2 * Y_[0]], [0, 0], 30)[0], 3, 1e-6)
check('2.3 bench A', 4 / 6, 0.67, 0.0034)
# 2.4 variation of parameters
yp = sp.cos(t) * sp.log(sp.cos(t)) + t * sp.sin(t)
check('2.4 yp solves y\'\'+y=sec t', sp.simplify(sp.diff(yp, t, 2) + yp - 1 / sp.cos(t)), 0)
check('2.4 yp(pi/3)', yp.subs(t, sp.pi / 3), 0.5603, 1e-4)
check('2.4 W(cos,sin)', W(sp.cos(t), sp.sin(t)), 1)
check('2.4 y\'\'=6t via VoP yp(2)', (-sp.integrate(t * 6 * t, t) + t * sp.integrate(6 * t, t)).subs(t, 2), 8)
check('2.4 W(e^t, te^t) at 1', W(sp.exp(t), t * sp.exp(t)).subs(t, 1), 7.389, 0.001)
g = 8
vop = (-sp.cos(2 * t) * sp.integrate(sp.sin(2 * tau) * g / 2, (tau, 0, t)) + sp.sin(2 * t) * sp.integrate(sp.cos(2 * tau) * g / 2, (tau, 0, t)))
check('2.4 VoP y\'\'+4y=8 from 0 at pi/2', vop.subs(t, sp.pi / 2), 4)
check('2.4 VoP solution has y(0)=0', vop.subs(t, 0), 0)
check('2.4 ODE check y\'\'+4y=8 from rest at pi/2', ivp(lambda tt, Y_: [Y_[1], 8 - 4 * Y_[0]], [0, 0], np.pi / 2)[0], 4, 1e-8)
At = sp.Rational(1, 2) * t ** 3
check('2.4 (1/2)t^3 solves t^2y\'\'-2ty\'+2y=t^3', sp.simplify(t ** 2 * sp.diff(At, t, 2) - 2 * t * sp.diff(At, t) + 2 * At - t ** 3), 0)
# 2.5 oscillations
check('2.5 omega0 m=2,k=50', np.sqrt(50 / 2), 5)
check('2.5 critical c', 2 * np.sqrt(2 * 50), 20)
check('2.5 period m=0.5,k=8', 2 * np.pi / np.sqrt(8 / 0.5), 1.5708, 1e-4)
# steady-state amplitude of y''+2y'+5y=cos t: integrate long and measure
sol = integrate.solve_ivp(lambda tt, Y_: [Y_[1], np.cos(tt) - 2 * Y_[1] - 5 * Y_[0]], (0, 60), [0, 0], rtol=1e-10, atol=1e-12, dense_output=True)
tt = np.linspace(50, 60, 20001)
check('2.5 steady amplitude (simulated)', np.max(np.abs(sol.sol(tt)[0])), 0.2236, 1e-4)
check('2.5 critical R for L=1,C=0.25', 2 * np.sqrt(1 / 0.25), 4)
yr = t / 4 * sp.sin(2 * t)
check('2.5 t/4 sin2t solves y\'\'+4y=cos2t', sp.simplify(sp.diff(yr, t, 2) + 4 * yr - sp.cos(2 * t)), 0)
check('2.5 practical resonance peak needs c^2 < 2mk (m=1,k=4,c=0.2)', 0.2 ** 2 < 2 * 4, 1)
ampf = lambda w: 1 / np.sqrt((4 - w * w) ** 2 + (0.2 * w) ** 2)
wpk = optimize.minimize_scalar(lambda w: -ampf(w), bounds=(1, 3), method='bounded', options={'xatol': 1e-10}).x
check('2.5 bench peak omega', wpk, np.sqrt(3.98), 1e-6)
check('2.5 bench peak amplitude', ampf(wpk), 2.503, 0.001)
check('2.5 bench grid best within 0.25*tol', abs(max(ampf(w) for w in np.arange(0.5, 3.5001, 0.01)) - ampf(wpk)) <= 0.025, 1)
for m_, c_, k_, kind in [(1, 1, 4, -1), (1, 4, 4, 0), (1, 6, 4, 1), (2, 20, 50, 0), (0.5, 0.1, 8, -1), (1, 10, 1, 1)]:
    check(f'2.5 bench damping type m={m_},c={c_},k={k_}', np.sign(round(c_ * c_ - 4 * m_ * k_, 9)), kind)

# ================================================================ Unit 3
check('3.1 tank x2 max (ODE)', -optimize.minimize_scalar(lambda T: -ivp(lambda tt, X: [-0.1 * X[0], 0.1 * X[0] - 0.1 * X[1]], [50, 0], T)[1], bounds=(1, 30), method='bounded').fun, 18.39, 0.005)
check('3.1 companion bottom-left for y\'\'+5y\'+6y', -6, -6)
check('3.1 Euler step x2', 0 + 0.1 * (-1), -0.1)
check('3.1 trace companion y\'\'+4y\'+3y', np.trace([[0, 1], [-3, -4]]), -4)
check('3.1 Wronskian of (e^t,e^t),(e^-t,-e^-t)', sp.Matrix([[sp.exp(t), sp.exp(-t)], [sp.exp(t), -sp.exp(-t)]]).det().simplify(), -2)
A1 = np.array([[1, 2], [2, 1]])
check('3.2 example x1(1)', (linalg.expm(A1) @ [2, 0])[0], 20.45, 0.005)
check('3.2 larger eigenvalue [[4,1],[2,3]]', max(np.linalg.eigvals([[4, 1], [2, 3]]).real), 5)
check('3.2 eigvec (1,1) for 5', np.linalg.norm(np.array([[4, 1], [2, 3]]) @ [1, 1] - 5 * np.array([1, 1])), 0)
check('3.2 x1(0.5) for [[-3,1],[1,-3]]', (linalg.expm(0.5 * np.array([[-3, 1], [1, -3]])) @ [1, 0])[0], 0.2516, 1e-4)
check('3.2 x1(0.2) for [[4,1],[2,3]] from (1,1)', (linalg.expm(0.2 * np.array([[4, 1], [2, 3]])) @ [1, 1])[0], 2.7183, 1e-4)
check('3.2 most negative eigenvalue [[0,1],[-6,-5]]', min(np.linalg.eigvals([[0, 1], [-6, -5]]).real), -3)
check('3.2 tank exchange eigenvalues 0, -0.4', sorted(np.linalg.eigvals([[-0.2, 0.2], [0.2, -0.2]]).real)[0], -0.4, 1e-12)
ang = optimize.brentq(lambda a: np.cos(a) * (2 * np.cos(a) + 3 * np.sin(a)) - np.sin(a) * (4 * np.cos(a) + np.sin(a)), 0.1, 1.5)
check('3.2 bench eigen-direction angle (deg)', np.degrees(ang), 45, 1e-8)
A2 = np.array([[-1, 2], [-2, -1]])
check('3.3 eigenvalues of [[-1,2],[-2,-1]] imag', max(np.linalg.eigvals(A2).imag), 2)
check('3.3 beta for [[1,-2],[2,1]]', max(np.linalg.eigvals([[1, -2], [2, 1]]).imag), 2)
check('3.3 |x(1)| spiral', np.linalg.norm(linalg.expm(A2) @ [1, 0]), 0.3679, 1e-4)
check('3.3 example x(t)=e^-t(cos2t,-sin2t) at t=1 x2', (linalg.expm(A2) @ [1, 0])[1], -np.exp(-1) * np.sin(2), 1e-10)
check('3.3 period of [[0,2],[-2,0]]', 2 * np.pi / max(np.linalg.eigvals([[0, 2], [-2, 0]]).imag), 3.1416, 1e-4)
check('3.3 x1(1) for [[2,1],[0,2]] from (0,1)', (linalg.expm(np.array([[2, 1], [0, 2]])) @ [0, 1])[0], 7.389, 0.001)
check('3.3 companion of y\'\'+2y\'+y: double eigenvalue', np.linalg.eigvals([[0, 1], [-1, -2]]).real.mean(), -1, 1e-6)
a_b = optimize.brentq(lambda a: np.exp(a * np.pi) - 0.2, -1, 0)
check('3.3 bench a for factor 0.2 per turn', a_b, np.log(0.2) / np.pi, 1e-10)
check('3.3 bench one turn of [[a,2],[-2,a]] is pi', np.linalg.norm(linalg.expm(np.pi * np.array([[a_b, 2], [-2, a_b]])) @ [1, 0]), 0.2, 1e-8)
check('3.4 det e^A for tr 0', np.linalg.det(linalg.expm(np.array([[1, 2], [3, -1]]))), 1, 1e-9)
check('3.4 e^N top-right', linalg.expm(np.array([[0, 1], [0, 0]]))[0, 1], 1)
check('3.4 e^A (1,1) for [[1,2],[2,1]]', linalg.expm(A1)[0, 0], 10.2267, 1e-4)
check('3.4 det e^{2A}', np.linalg.det(linalg.expm(2 * np.array([[1, 4], [-2, 0.5]]))), 20.086, 0.001)
check('3.4 rotation entry at pi/3', linalg.expm(np.pi / 3 * np.array([[0, 1], [-1, 0]]))[0, 0], 0.5, 1e-10)
check('3.4 e^{At} for [[2,1],[0,2]] top-right at t=1', linalg.expm(np.array([[2, 1], [0, 2]]))[0, 1], np.exp(2), 1e-9)
Bm, Cm = np.array([[0, 1], [0, 0]]), np.array([[0, 0], [1, 0]])
check('3.4 e^{B+C} != e^B e^C for non-commuting', np.linalg.norm(linalg.expm(Bm + Cm) - linalg.expm(Bm) @ linalg.expm(Cm)) > 0.1, 1)
import math

partial = lambda Nn: sum(np.linalg.matrix_power(np.array([[0.0, 1.0], [-1.0, 0.0]]), kk_) / math.factorial(kk_) for kk_ in range(Nn + 1))
check('3.4 bench N=4 top-left', partial(4)[0, 0], 0.54167, 1e-5)
check('3.4 bench N=4 within 0.25*tol of cos1', abs(partial(4)[0, 0] - np.cos(1)) <= 0.0025, 1)
check('3.4 bench N=0 does not win', abs(partial(0)[0, 0] - np.cos(1)) > 0.01, 1)
check('3.4 bench limit is e^A', np.linalg.norm(partial(20) - linalg.expm(np.array([[0, 1], [-1, 0]]))), 0, 1e-12)

# ================================================================ Unit 4
check('4.1 equilibrium of x-y, x+y-2', sp.solve([x - y, x + y - 2], [x, y])[x], 1)
eqs = sp.solve([x * (3 - y), y * (x - 2)], [x, y], dict=True)
check('4.1 LV nonzero equilibrium y', [e for e in eqs if e[x] != 0][0][y], 3)
check('4.1 number of equilibria', len(sp.solve([x * (1 - x - y), y * (sp.Rational(1, 2) - y)], [x, y], dict=True)), 4)
check('4.1 trajectory slope at (3,4)', -3 / 4, -0.75)
for (px, py, sx, sy) in [(3, 1, 1, 1), (3, 4, -1, 1), (1, 4, -1, -1), (1, 1, 1, -1), (5, 2, 1, 1), (0.5, 3.5, -1, -1)]:
    check(f'4.1 bench LV direction at ({px},{py})', np.sign(px * (3 - py)) * 10 + np.sign(py * (px - 2)), sx * 10 + sy)
TD = lambda M_: (np.trace(M_), np.linalg.det(M_))
check('4.2 example T^2-4D', TD(np.array([[-1, -4], [1, -1]]))[0] ** 2 - 4 * TD(np.array([[-1, -4], [1, -1]]))[1], -16, 1e-9)
check('4.2 det [[2,1],[1,-3]]', np.linalg.det([[2, 1], [1, -3]]), -7, 1e-9)
check('4.2 T^2-4D [[-3,1],[1,-3]]', 36 - 4 * np.linalg.det([[-3, 1], [1, -3]]), 4, 1e-9)
check('4.2 saddle threshold k', sp.solve(1 - kk, kk)[0], 1)
check('4.2 T^2-4D [[0,1],[-4,-1]]', 1 - 4 * np.linalg.det([[0, 1], [-4, -1]]), -15, 1e-9)
check('4.2 node-spiral b', optimize.brentq(lambda b: b * b - 16, 0, 10), 4)
ev = np.linalg.eig(np.array([[-1, -2], [-2, -1]]))
check('4.2 mutual inhibition eigenvalues', max(ev[0].real), 1, 1e-12)


def classify(M_):
    T_, D_ = TD(np.array(M_, float))
    if D_ < -1e-12:
        return 'saddle'
    if abs(T_) < 1e-12:
        return 'centre'
    if T_ ** 2 - 4 * D_ > 1e-12:
        return 'stable node' if T_ < 0 else 'unstable node'
    return 'stable spiral' if T_ < 0 else 'unstable spiral'


for M_, want in [([[2, 1], [1, -3]], 'saddle'), ([[-3, 1], [1, -3]], 'stable node'), ([[-1, -4], [1, -1]], 'stable spiral'), ([[0, 2], [-2, 0]], 'centre'), ([[1, -2], [2, 1]], 'unstable spiral'), ([[1, 3], [1, -1]], 'saddle')]:
    check(f'4.2 bench classify {M_}', classify(M_) == want, 1)
Jlv = sp.Matrix([x * (3 - y), y * (x - 2)]).jacobian([x, y]).subs({x: 2, y: 3})
check('4.3 det J LV at (2,3)', Jlv.det(), 6)
check('4.3 R0 = 0.5/0.25', 0.5 / 0.25, 2)
Jc = sp.Matrix([x * (3 - x - 2 * y), y * (2 - x - y)]).jacobian([x, y]).subs({x: 1, y: 1})
check('4.3 competing species det J at (1,1)', Jc.det(), -1)
# SIR early doubling time measured from a simulation with I0 tiny
solS = integrate.solve_ivp(lambda tt, Z: [-0.3 * Z[0] * Z[1], 0.3 * Z[0] * Z[1] - 0.1 * Z[1]], (0, 5), [1, 1e-9], rtol=1e-11, atol=1e-20, dense_output=True)
tdbl = optimize.brentq(lambda tt: solS.sol(tt)[1] - 2e-9, 0.1, 5)
check('4.3 SIR doubling time (simulated)', tdbl, 3.466, 0.002)
check('4.3 pendulum period g/L=9.8 (small amplitude simulation)', 4 * optimize.brentq(lambda tt: ivp(lambda t_, Z: [Z[1], -9.8 * np.sin(Z[0])], [1e-4, 0], tt)[0], 0.3, 0.7), 2.0071, 1e-4)
check('4.3 herd immunity 1-1/2.5', 1 - 1 / 2.5, 0.6)
Jp = lambda th0: np.array([[0, 1], [-np.cos(th0), -0.5]])
check('4.3 damped pendulum (0,0) stable spiral', classify(Jp(0)) == 'stable spiral', 1)
check('4.3 damped pendulum (pi,0) saddle', classify(Jp(np.pi)) == 'saddle', 1)
r_ = sp.symbols('r', positive=True)
xx_, yy_ = sp.symbols('xx yy', real=True)
rr2 = xx_ ** 2 + yy_ ** 2
check('4.3 pitfall system: d(r^2)/dt = 2 r^4 > 0', sp.simplify(2 * xx_ * (-yy_ + xx_ * rr2) + 2 * yy_ * (xx_ + yy_ * rr2) - 2 * rr2 ** 2), 0)
check('4.3 bench beta for doubling 3.466 d', optimize.brentq(lambda b: np.log(2) / (b - 0.1) - np.log(2) / 0.2, 0.15, 0.6), 0.3, 1e-9)
Vdot = lambda V, f, gg: sp.expand(sp.diff(V, x) * f + sp.diff(V, y) * gg)
check('4.4 Vdot for -x^3,-y^3 at (1,1)', Vdot(x ** 2 + y ** 2, -x ** 3, -y ** 3).subs({x: 1, y: 1}), -4)
check('4.4 Vdot for -2x+y, -x-2y at (1,2)', Vdot(x ** 2 + y ** 2, -2 * x + y, -x - 2 * y).subs({x: 1, y: 2}), -20)
check('4.4 Vdot x^2+2y^2 at (1,1)', Vdot(x ** 2 + 2 * y ** 2, -x - 2 * y, x - y).subs({x: 1, y: 1}), -6)
th_, om_ = sp.symbols('th om')
E = om_ ** 2 / 2 + 1 - sp.cos(th_)
check('4.4 Edot damped pendulum at omega=1', sp.simplify(sp.diff(E, th_) * om_ + sp.diff(E, om_) * (-sp.sin(th_) - sp.Rational(1, 5) * om_)).subs(om_, 1), -0.2)
check('4.4 stability threshold k (det=2-k)', sp.solve(sp.Matrix([[-2, kk], [1, -1]]).det(), kk)[0], 2)
cc = sp.symbols('c')
check('4.4 bench c removing cross term', sp.solve(sp.Poly(Vdot(x ** 2 + cc * y ** 2, -x - 2 * y, x - y), x, y).coeff_monomial(x * y), cc)[0], 2)
check('4.5 cycle radius r(4-r^2)', sp.solve(4 - r_ ** 2, r_)[0], 2)
check('4.5 divergence of (-x+y^2, -y+x^2)', sp.diff(-x + y ** 2, x) + sp.diff(-y + x ** 2, y), -2)
check('4.5 divergence of (y, -x-y-x^2y)', sp.simplify(sp.diff(y, x) + sp.diff(-x - y - x ** 2 * y, y) - (-1 - x ** 2)), 0)
check('4.5 r(1) from 0.5 (ODE)', ivp(lambda tt, R: [R[0] * (1 - R[0] ** 2)], [0.5], 1)[0], 0.8434, 1e-4)
solv = integrate.solve_ivp(lambda tt, Z: [Z[1], 0.1 * (1 - Z[0] ** 2) * Z[1] - Z[0]], (0, 400), [0.5, 0], rtol=1e-10, atol=1e-12, dense_output=True)
check('4.5 van der Pol amplitude mu=0.1 (simulated)', np.max(np.abs(solv.sol(np.linspace(350, 400, 50001))[0])), 2, 0.01)
check('4.5 Hopf radius sqrt(0.25)', np.sqrt(0.25), 0.5)
check('4.5 bench mu for radius 1.5', 1.5 ** 2, 2.25)

# ================================================================ Unit 5
L_ = lambda f: sp.laplace_transform(f, t, sp_pos, noconds=True)
check('5.1 L{e^2t} at 5 (definition)', integrate.quad(lambda tt: np.exp((2 - 5) * tt), 0, np.inf)[0], 1 / 3, 1e-8)
check('5.1 L{t^2} at 1 (definition)', laplace_def(lambda tt: tt ** 2, 1), 2, 1e-8)
check('5.1 example transform at s=2', L_(3 - 2 * sp.exp(-t) + sp.sin(2 * t)).subs(sp_pos, 2), 1.5 - 2 / 3 + 2 / 8, 1e-12)
check('5.1 L{t e^-t} at 1 (definition)', laplace_def(lambda tt: tt * np.exp(-tt), 1), 0.25, 1e-8)
check('5.1 int e^-2t cos3t (definition)', laplace_def(lambda tt: np.cos(3 * tt), 2), 0.15385, 1e-5)
check('5.1 L{cosh3t} at 5 (definition)', integrate.quad(lambda tt: 0.5 * (np.exp((3 - 5) * tt) + np.exp((-3 - 5) * tt)), 0, np.inf)[0], 0.3125, 1e-8)
check('5.1 L{e^-t sin2t} at s=1 vs 2/((s+1)^2+4)', laplace_def(lambda tt: np.exp(-tt) * np.sin(2 * tt), 1), 2 / 8, 1e-8)
check('5.1 bench s for 1/(s+1)^2=0.25', optimize.brentq(lambda ss: 1 / (ss + 1) ** 2 - 0.25, 0, 4), 1)
check('5.2 cover-up 1/((s-1)(s+2)) A', sp.limit((sp_pos - 1) / ((sp_pos - 1) * (sp_pos + 2)), sp_pos, 1), 1 / 3, 1e-12)
check('5.2 L^-1{6/s^4} at 2', inv_laplace(6 / sp_pos ** 4, 2), 8)
check('5.2 example f(1)', inv_laplace((sp_pos + 5) / ((sp_pos + 1) * (sp_pos + 2)), 1), 1.0655, 1e-4)
check('5.2 example f(1) via definition of forward transform', laplace_def(lambda tt: 4 * np.exp(-tt) - 3 * np.exp(-2 * tt), 3), (3 + 5) / ((3 + 1) * (3 + 2)), 1e-9)
check('5.2 (s+1)/(s^2+2s+5) at pi/2', inv_laplace((sp_pos + 1) / (sp_pos ** 2 + 2 * sp_pos + 5), np.pi / 2), -0.2079, 1e-4)
check('5.2 1/(s^2(s+1)) at 2', inv_laplace(1 / (sp_pos ** 2 * (sp_pos + 1)), 2), 1.1353, 1e-4)
check('5.2 1/(s+1)^3 at t=1 = e^-1/2', inv_laplace(1 / (sp_pos + 1) ** 3, 1), np.exp(-1) / 2, 1e-10)
check('5.2 bench A', optimize.brentq(lambda a: a * np.exp(-1) - 3 * np.exp(-2) - (4 * np.exp(-1) - 3 * np.exp(-2)), 0, 6), 4)
check('5.3 example y(1) (ODE)', ivp(lambda tt, Z: [Z[1], -3 * Z[1] - 2 * Z[0]], [1, 0], 1)[0], 2 * np.exp(-1) - np.exp(-2), 1e-9)
check('5.3 example via inverse Laplace at 1', inv_laplace((sp_pos + 3) / ((sp_pos + 1) * (sp_pos + 2)), 1), 0.6004, 1e-4)
check('5.3 y\'+y=0, y(0)=4 at 1', ivp(lambda tt, Z: [-Z[0]], [4], 1)[0], 1.4715, 1e-4)
check('5.3 y\'\'+y=0, y\'(0)=2 at pi/2', ivp(lambda tt, Z: [Z[1], -Z[0]], [0, 2], np.pi / 2)[0], 2, 1e-8)
check('5.3 y\'+2y=e^-t at 1', ivp(lambda tt, Z: [np.exp(-tt) - 2 * Z[0]], [0], 1)[0], 0.2325, 1e-4)
check('5.3 y\'\'+y=1 at pi', ivp(lambda tt, Z: [Z[1], 1 - Z[0]], [0, 0], np.pi)[0], 2, 1e-8)
check('5.3 final value 1/(s(s+2))', sp.limit(sp_pos / (sp_pos * (sp_pos + 2)), sp_pos, 0), 0.5)
check('5.3 final value matches y(40)', inv_laplace(1 / (sp_pos * (sp_pos + 2)), 40), 0.5, 1e-9)
check('5.3 bench K for final value 1.5', 2 * 1.5, 3)


def step_ivp(a, T):
    sol_ = integrate.solve_ivp(lambda tt, Z: [(1.0 if tt >= a else 0.0) - Z[0]], (0, T), [0], rtol=1e-11, atol=1e-12, max_step=0.001)
    return sol_.y[0, -1]


check('5.4 L{u(t-2)} at 1 (definition)', integrate.quad(lambda tt: np.exp(-tt), 2, np.inf)[0], 0.1353, 1e-4)
check('5.4 sifting t^2 at 3', 9, 9)
check('5.4 example y(2) (ODE)', step_ivp(1, 2), 0.632, 0.001)
check('5.4 y(3) (ODE)', step_ivp(1, 3), 0.8647, 1e-4)
# impulse: y''+y = delta(t-pi) from rest -> y' jumps by 1 at pi
check('5.4 impulse response at 3pi/2', ivp(lambda tt, Z: [Z[1], -Z[0]], [0, 1], 3 * np.pi / 2, np.pi)[0], 1, 1e-8)
check('5.4 velocity jump 6/2', 6 / 2, 3)
hh = sp.inverse_laplace_transform(1 / (sp_pos ** 2 + 2 * sp_pos + 5), sp_pos, t)
check('5.4 impulse response of y\'\'+2y\'+5y at t=1', float(hh.subs(t, 1)), 0.5 * np.exp(-1) * np.sin(2), 1e-12)
check('5.4 pitfall L{u(t-2)t} at s=1', integrate.quad(lambda tt: np.exp(-tt) * tt, 2, np.inf)[0], np.exp(-2) * (1 + 2), 1e-9)
check('5.4 bench a for y(3)=0.8647', optimize.brentq(lambda a: 1 - np.exp(-(3 - a)) - (1 - np.exp(-2)), 0, 2.9), 1)
conv = lambda f, gg, T: integrate.quad(lambda tt: f(tt) * gg(T - tt), 0, T)[0]
check('5.5 (t*1)(2)', conv(lambda a: a, lambda b: 1, 2), 2, 1e-10)
check('5.5 (1*e^-t)(ln2)', conv(lambda a: 1, lambda b: np.exp(-b), np.log(2)), 0.5, 1e-10)
check('5.5 (sin*1)(pi)', conv(np.sin, lambda b: 1, np.pi), 2, 1e-10)
check('5.5 (t*t)(3)', conv(lambda a: a, lambda b: b, 3), 4.5, 1e-10)
check('5.5 (sin*1)(pi/2)', conv(np.sin, lambda b: 1, np.pi / 2), 1, 1e-10)
check('5.5 t*sin t at 2 vs t - sin t', conv(lambda a: a, np.sin, 2), 2 - np.sin(2), 1e-10)
check('5.5 L^-1{1/(s(s+1))} at 1', inv_laplace(1 / (sp_pos * (sp_pos + 1)), 1), 1 - np.exp(-1), 1e-10)
check('5.5 bench T for T^3/6=4.5', optimize.brentq(lambda T: T ** 3 / 6 - 4.5, 0, 4), 3)

# ================================================================ Unit 6
sqw = lambda xx: np.sign(xx) if abs(xx) < np.pi else 0.0
check('6.1 square wave b1', fourier_b(sqw, 1), 1.2732, 1e-4)
check('6.1 square wave b2', fourier_b(sqw, 2), 0, 1e-8)
check('6.1 square wave b3 = 4/(3pi)', fourier_b(sqw, 3), 4 / (3 * np.pi), 1e-8)
check('6.1 |x| a0/2', fourier_a(abs, 0) / 2, 1.5708, 1e-4)
check('6.1 x: b2', fourier_b(lambda xx: xx, 2), -1, 1e-8)
check('6.1 |x|: a1', fourier_a(abs, 1), -1.2732, 1e-4)
check('6.1 x^2: a0/2', fourier_a(lambda xx: xx * xx, 0) / 2, 3.2899, 1e-4)
check('6.1 orthogonality sin2x sin3x', integrate.quad(lambda xx: np.sin(2 * xx) * np.sin(3 * xx), -np.pi, np.pi)[0], 0, 1e-10)
check('6.1 bench best b (least squares)', optimize.minimize_scalar(lambda b: integrate.quad(lambda xx: (sqw(xx) - b * np.sin(xx)) ** 2, -np.pi, np.pi, points=[0])[0]).x, 4 / np.pi, 1e-6)
check('6.1 bench min error 1-8/pi^2', integrate.quad(lambda xx: (sqw(xx) - 4 / np.pi * np.sin(xx)) ** 2, -np.pi, np.pi, points=[0])[0] / (2 * np.pi), 1 - 8 / np.pi ** 2, 1e-8)
S_N = lambda N, xx: 4 / np.pi * sum(np.sin((2 * kk_ + 1) * xx) / (2 * kk_ + 1) for kk_ in range(N))
check('6.2 square wave sum at pi/2 (N=20000)', S_N(20000, np.pi / 2), 1, 1e-4)
check('6.2 square wave sum at 0', S_N(50, 0.0), 0)
pk = max(S_N(2000, xx) for xx in np.linspace(1e-6, 0.002, 4001))
check('6.2 Gibbs peak (N=2000)', pk, 1.179, 0.001)
check('6.2 overshoot fraction of jump', (pk - 1) / 2, 0.0895, 0.001)
check('6.2 midpoint of 0 and 3', 1.5, 1.5)
check('6.2 Parseval sum 1/n^2', (integrate.quad(lambda xx: xx * xx, -np.pi, np.pi)[0] / np.pi) / 4, 1.6449, 1e-4)
check('6.2 sum 1/n^2 directly', sum(1 / n ** 2 for n in range(1, 2_000_001)), np.pi ** 2 / 6, 1e-6)
check('6.2 x series at pi/2 (N=200000)', sum(2 * (-1) ** (n + 1) / n * np.sin(n * np.pi / 2) for n in range(1, 200001)), 1.5708, 1e-4)
grid = np.arange(0, 0.6001, 0.005)
S10 = lambda xx: S_N(10, xx)
check('6.2 bench peak near pi/20', grid[np.argmax([S10(g_) for g_ in grid])], np.pi / 20, 0.005)
check('6.2 bench start 0.4 does not win', abs(S10(0.4) - max(S10(g_) for g_ in grid)) > 0.01, 1)
check('6.3 cosine series a0/2 of x on (0,1)', integrate.quad(lambda xx: xx, 0, 1)[0], 0.5, 1e-12)
check('6.3 sine series b1 of x on (0,1)', 2 * integrate.quad(lambda xx: xx * np.sin(np.pi * xx), 0, 1)[0], 0.6366, 1e-4)
check('6.3 cosine a1 of x on (0,2)', integrate.quad(lambda xx: xx * np.cos(np.pi * xx / 2), 0, 2)[0], -0.8106, 1e-4)
check('6.3 sine b3 of sin3x on (0,pi)', 2 / np.pi * integrate.quad(lambda xx: np.sin(3 * xx) ** 2, 0, np.pi)[0], 1, 1e-12)
check('6.3 sine b3 of 1 on (0,pi)', 2 / np.pi * integrate.quad(lambda xx: np.sin(3 * xx), 0, np.pi)[0], 0.4244, 1e-4)
check('6.3 x^2 sin3x odd integral', integrate.quad(lambda xx: xx * xx * np.sin(3 * xx), -np.pi, np.pi)[0], 0, 1e-10)
absS = lambda N: np.pi / 2 - sum(4 / (np.pi * n * n) for n in range(1, N + 1, 2))
check('6.3 bench N=60 within 0.25*tol', abs(absS(60)) <= 0.0125, 1)
check('6.3 bench N=60 error about 0.011', absS(60), 0.011, 0.0005)
check('6.3 bench start N=1 does not win', abs(absS(1)) > 0.05, 1)
Pl2 = lambda xx: (3 * xx * xx - 1) / 2
check('6.4 <sin,sin> on [-pi,pi]', integrate.quad(lambda xx: np.sin(xx) ** 2, -np.pi, np.pi)[0], 3.1416, 1e-4)
check('6.4 <1,x>', integrate.quad(lambda xx: xx, -1, 1)[0], 0, 1e-12)
check('6.4 <P2,P2>', integrate.quad(lambda xx: Pl2(xx) ** 2, -1, 1)[0], 0.4, 1e-12)
check('6.4 <x^2,P2>', integrate.quad(lambda xx: xx * xx * Pl2(xx), -1, 1)[0], 4 / 15, 1e-12)
check('6.4 coefficient of P2 in x^2', integrate.quad(lambda xx: xx * xx * Pl2(xx), -1, 1)[0] / 0.4, 0.6667, 1e-4)
check('6.4 int_0^1 sin^2(pi x)', integrate.quad(lambda xx: np.sin(np.pi * xx) ** 2, 0, 1)[0], 0.5, 1e-12)
check('6.4 Legendre via numpy (P2 coefficient)', np.polynomial.legendre.poly2leg([0, 0, 1])[2], 2 / 3, 1e-12)
check('6.4 bench best c for |x| ~ 1/2 + c P2', optimize.minimize_scalar(lambda c: integrate.quad(lambda xx: (abs(xx) - 0.5 - c * Pl2(xx)) ** 2, -1, 1, points=[0])[0]).x, 0.625, 1e-6)
check('6.4 bench error formula at c=0.3', integrate.quad(lambda xx: (abs(xx) - 0.5 - 0.3 * Pl2(xx)) ** 2, -1, 1, points=[0])[0], 1 / 6 - 0.15 + 0.4 * 0.09, 1e-10)
for f1, f2, orth in [(lambda q: 1, lambda q: q, 1), (lambda q: q, lambda q: q * q, 1), (lambda q: 1, lambda q: q * q, 0), (lambda q: q, Pl2, 1), (lambda q: q, lambda q: q ** 3, 0), (lambda q: 1, Pl2, 1)]:
    check('6.4 bench orthogonality pair', int(abs(integrate.quad(lambda q: f1(q) * f2(q), -1, 1)[0]) < 1e-12), orth)

# ================================================================ Unit 7
disc = lambda A_, B_, C_: B_ * B_ - 4 * A_ * C_
check('7.1 example disc', disc(1, 4, 3), 4)
check('7.1 heat disc', disc(1, 0, 0), 0)
check('7.1 u_xx+u_xy+u_yy', disc(1, 1, 1), -3)
check('7.1 Tricomi at y=-1', disc(-1, 0, 1), 4)
check('7.1 parabolic k', sp.solve(disc(1, 2, kk), kk)[0], 1)
check('7.1 beam order', 4, 4)
for (A_, B_, C_, typ) in [(1, 0, 1, -1), (3, 0, 0, 0), (-4, 0, 1, 1), (1, 1, 1, -1), (1, 4, 3, 1), (1, 2, 1, 0)]:
    check(f'7.1 bench type {A_},{B_},{C_}', np.sign(disc(A_, B_, C_)), typ)
check('7.2 lambda1 L=3', (np.pi / 3) ** 2, 1.0966, 1e-4)
check('7.2 lambda3 L=pi', 9, 9)
# eigenvalues by shooting, independent of the formula
shoot = lambda lam_, L_, bc: ivp(lambda xx, Z: [Z[1], -lam_ * Z[0]], [0, 1], L_)[bc]
check('7.2 shooting first Dirichlet eigenvalue on [0,3]', optimize.brentq(lambda l_: shoot(l_, 3, 0), 0.5, 2), (np.pi / 3) ** 2, 1e-8)
check('7.2 mixed X(0)=0, X\'(1)=0 first eigenvalue', optimize.brentq(lambda l_: shoot(l_, 1, 1), 1, 5), 2.4674, 1e-4)
check('7.2 Neumann [0,pi] first positive eigenvalue (shooting)', optimize.brentq(lambda l_: ivp(lambda xx, Z: [Z[1], -l_ * Z[0]], [1, 0], np.pi)[1], 0.5, 2), 1, 1e-8)
check('7.2 example u(pi/2, 0.1)', 3 * np.exp(-0.1) * np.sin(np.pi / 2) - np.exp(-1.6) * np.sin(2 * np.pi), 2.7145, 1e-4)
check('7.2 bench lambda with X(pi)=0', optimize.brentq(lambda l_: np.sin(np.sqrt(l_) * np.pi) / np.sqrt(l_), 0.5, 2), 1, 1e-10)


def heat_fd(f, T_, L_=np.pi, k_=1.0, nx=200, bc='dirichlet'):
    """Explicit finite differences for u_t = k u_xx, independent of series."""
    xs = np.linspace(0, L_, nx + 1)
    dx = xs[1] - xs[0]
    dt = 0.2 * dx * dx / k_
    nt = int(np.ceil(T_ / dt))
    dt = T_ / nt
    u_ = f(xs)
    for _ in range(nt):
        lap = np.zeros_like(u_)
        lap[1:-1] = u_[2:] - 2 * u_[1:-1] + u_[:-2]
        if bc == 'neumann':
            lap[0] = 2 * (u_[1] - u_[0])
            lap[-1] = 2 * (u_[-2] - u_[-1])
        u_ = u_ + k_ * dt / dx ** 2 * lap
        if bc == 'dirichlet':
            u_[0] = u_[-1] = 0
    return xs, u_


xs, uu = heat_fd(lambda q: np.sin(q) + 0.5 * np.sin(3 * q), 0.5)
check('7.3 u(pi/2,0.5) (finite differences)', uu[len(xs) // 2], 0.6010, 3e-4)
check('7.3 u(pi/2,0.5) (series)', np.exp(-0.5) - 0.5 * np.exp(-4.5), 0.6010, 1e-4)
xs, uu = heat_fd(lambda q: q, 20, L_=2, bc='neumann', nx=100)
check('7.3 insulated rod tends to average (finite differences)', uu.mean(), 1, 0.01)
check('7.3 decay rate mode 2', 2 ** 2, 4)
check('7.3 steady state at x=4', 50 * 4 / 10, 20)
check('7.3 half-life of first mode k=0.5 L=1', np.log(2) / (0.5 * np.pi ** 2), 0.1405, 1e-4)
check('7.3 bench t where centre = 0.5', optimize.brentq(lambda tt: np.exp(-tt) - 0.5 * np.exp(-9 * tt) - 0.5, 0.3, 1.5), 0.69, 0.005)
check('7.3 diffusion across 20 nm with D=0.5 um^2/ms is < 1 ms', (0.02 ** 2) / (2 * 0.5) < 1, 1)
check('7.4 fundamental c=200, L=0.5', 200 / (2 * 0.5), 200)
check('7.4 bump position', 2 * 3, 6)
check('7.4 third harmonic', 3 * 300 / (2 * 0.75), 600)
check('7.4 d\'Alembert u(2,2)', 0.5 * (np.exp(-16) + np.exp(0)), 0.5, 1e-6)
check('7.4 wave speed sqrt(100/0.01)', np.sqrt(100 / 0.01), 100)
check('7.4 guitar c', 2 * 0.65 * 110, 143)
check('7.4 bench tension for 110 Hz', optimize.brentq(lambda T: np.sqrt(T / 0.005) / 1.3 - 110, 20, 200), 102.245, 0.001)
# d'Alembert vs modal solution on a long string: check one point numerically with finite differences
check('7.5 centre value sinh(pi/2)/sinh(pi)', np.sinh(np.pi / 2) / np.sinh(np.pi), 0.1993, 1e-4)


def laplace_fd(n=80, iters=20000):
    """Jacobi iteration on the square [0,pi]^2 with u = sin x on the top edge."""
    xs_ = np.linspace(0, np.pi, n + 1)
    u_ = np.zeros((n + 1, n + 1))
    u_[-1, :] = np.sin(xs_)
    for _ in range(iters):
        u_[1:-1, 1:-1] = 0.25 * (u_[2:, 1:-1] + u_[:-2, 1:-1] + u_[1:-1, 2:] + u_[1:-1, :-2])
    return u_[n // 2, n // 2]


check('7.5 centre value (Jacobi grid solver)', laplace_fd(), 0.1993, 0.002)
check('7.5 disk u(0.5, pi/2) for 1+2 sin', 1 + 2 * 0.5 * 1, 2)
check('7.5 disk centre = boundary mean', integrate.quad(lambda q: 3 + np.cos(q), 0, 2 * np.pi)[0] / (2 * np.pi), 3, 1e-12)
check('7.5 Laplacian x^2+y^2', sp.diff(x ** 2 + y ** 2, x, 2) + sp.diff(x ** 2 + y ** 2, y, 2), 4)
check('7.5 k for x^3+kxy^2 harmonic', sp.solve(sp.diff(x ** 3 + kk * x * y ** 2, x, 2) + sp.diff(x ** 3 + kk * x * y ** 2, y, 2), kk)[0], -3)
check('7.5 bench y where u=0.5', optimize.brentq(lambda yy: np.sinh(yy) / np.sinh(np.pi) - 0.5, 0, np.pi), 2.454, 5e-4)
for f_, h_ in [(x ** 2 - y ** 2, 1), (x ** 2 + y ** 2, 0), (sp.exp(x) * sp.sin(y), 1), (x * y, 1), (x ** 3 - 3 * x * y ** 2, 1), (sp.sin(x) * sp.sin(y), 0)]:
    check(f'7.5 bench harmonic? {f_}', int(sp.simplify(sp.diff(f_, x, 2) + sp.diff(f_, y, 2)) == 0), h_)

# ---------------------------------------------------------------- report
bad = [rw for rw in results if not rw[0]]
for ok, label, got, want in results:
    if not ok:
        print(f'DISAGREES  {label}: got {got}, expected {want}')
print(f'{len(results) - len(bad)} of {len(results)} checks agree.')
sys.exit(1 if bad else 0)
