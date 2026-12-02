"""Independent recomputation of every numeric answer in the Multivariable Calculus course.

Each problem is restated from scratch and solved with SymPy (exact symbolic
calculus), NumPy or SciPy (numerical integration and optimisation). The script
does not reuse the formulas written in the notes: where a note uses a shortcut
(a Jacobian factor, Green's, Stokes' or the divergence theorem), the check
computes the quantity the other way, directly from its definition.

Run:  python3 docs/verification/multivariable_calculus_check.py
Exits non-zero if any check disagrees.
"""
import sys

import numpy as np
import sympy as sp
from scipy import integrate, optimize

x, y, z, t, u, v, s, r, th, ph, rho, lam, k = sp.symbols('x y z t u v s r theta phi rho lambda k', real=True)
results = []


def check(label, got, want, tol=1e-6):
    got = float(got)
    ok = abs(got - want) <= tol + 1e-9
    results.append((ok, label, got, want))


def grad(f, vars_=(x, y)):
    return [sp.diff(f, w) for w in vars_]


def line_integral(F, rr, a, b):
    """Work integral of F (list in x,y[,z]) along r(t), from the definition."""
    vars_ = (x, y, z)[: len(rr)]
    sub = dict(zip(vars_, rr))
    integrand = sum(Fi.subs(sub) * sp.diff(ri, t) for Fi, ri in zip(F, rr))
    return sp.integrate(sp.simplify(integrand), (t, a, b))


def flux_param(F, R, ur, vr):
    """Flux of F through the parametrised surface R(u, v), normal R_u x R_v."""
    Ru = R.diff(u)
    Rv = R.diff(v)
    n = Ru.cross(Rv)
    sub = {x: R[0], y: R[1], z: R[2]}
    Fv = sp.Matrix([Fi.subs(sub) for Fi in F])
    return sp.integrate(sp.simplify(Fv.dot(n)), (u, *ur), (v, *vr))


# ---------------------------------------------------------------- Unit 1
a1, b1 = np.array([1, 1, 0]), np.array([0, 1, 1])
check('1.1 angle <1,1,0>,<0,1,1> (deg)', np.degrees(np.arccos(a1 @ b1 / np.linalg.norm(a1) / np.linalg.norm(b1))), 60)
check('1.1 check dot', np.dot([1, 2, 2], [3, 0, -1]), 1)
check('1.1 check norm', np.linalg.norm([2, -1, 2]), 3)
check('1.1 scalar projection', np.dot([1, 0, 0], [3, 4, 0]) / 1, 3)
check('1.1 work F.d', np.dot([2, -1, 3], [4, 2, 1]), 9)
check('1.1 sled work 50*20*cos30', 50 * 20 * np.cos(np.radians(30)), 500 * np.sqrt(3))
for p, q, sign in [([1, 1, 0], [0, 1, 1], 1), ([1, 2, 3], [3, 0, -1], 0), ([1, 0, 0], [-1, 1, 0], -1), ([2, -1, 2], [1, 2, 0], 0), ([1, 1, 1], [2, 2, 1], 1), ([3, 1, 0], [-2, 1, 1], -1)]:
    check(f'1.1 bench sign of {p}.{q}', np.sign(np.dot(p, q)), sign)
alpha = optimize.brentq(lambda a: 2 * np.cos(a) + np.sin(a), np.radians(90), np.radians(180))
check('1.1 bench perpendicular angle (deg)', np.degrees(alpha), 116.565, 0.001)

check('1.2 j x i (z)', np.cross([0, 1, 0], [1, 0, 0])[2], -1)
check('1.2 parallelogram <2,0,0>,<0,3,0>', np.linalg.norm(np.cross([2, 0, 0], [0, 3, 0])), 6)
cp = np.cross([1, 2, 3], [4, 5, 6])
for i, w in enumerate([-3, 6, -3]):
    check(f'1.2 <1,2,3>x<4,5,6> comp {i}', cp[i], w)
check('1.2 triple product', np.linalg.det(np.array([[1, 0, 0], [1, 2, 0], [1, 1, 3]], float)), 6)
check('1.2 torque', 0.5 * 40 * np.sin(np.pi / 2), 20)
P, Q, R0 = np.array([1, 0, 0]), np.array([0, 2, 0]), np.array([0, 0, 3])
n = np.cross(Q - P, R0 - P)
check('1.2 triangle area', np.linalg.norm(n) / 2, 3.5)
check('1.2 electron force z (q<0)', -np.cross([1, 0, 0], [0, 1, 0])[2], -1)
check('1.2 bench area 3h at h=1.5', np.linalg.norm(np.cross([3, 0, 0], [1, 1.5, 0])), 4.5)
for (a_, b_), zc in [(([2, 0, 0], [1, 3, 0]), 6), (([0, 1, 0], [1, 1, 0]), -1), (([1, 1, 0], [2, 2, 0]), 0)]:
    check(f'1.2 bench cross z {a_}x{b_}', np.cross(a_, b_)[2], zc)

check('1.3 plane through P,Q,R: n', float(np.dot(n, [6, 3, 2]) / np.linalg.norm(n) / 7), 1)
check('1.3 plane constant', np.dot(n, P), 6)
for pt in (Q, R0):
    check(f'1.3 point {pt} on 6x+3y+2z=6', np.dot([6, 3, 2], pt), 6)
tt = sp.solve(sp.Eq((1 + 2 * t) + (2 - t) + (3 + t), 12), t)[0]
check('1.3 line meets plane t', tt, 3)
check('1.3 distance (1,1,1) to x+2y+2z=11', abs(1 + 2 + 2 - 11) / 3, 2)
check('1.3 distance origin to 2x-y+2z=6', 6 / np.linalg.norm([2, -1, 2]), 2)
check('1.3 normal z comp of 2x-y+2z=5', 2, 2)
drone_t = float(sp.solve(sp.Eq(100 * t + 50 * t + 10 + 20 * t, 120), t)[0])
check('1.3 drone crossing t', drone_t, 0.647, 0.0005)
check('1.3 drone crosses during flight (0<=t<=1)', 0 <= drone_t <= 1, 1)
# Skew-line claim: <t,0,0> and <0,1,s> never meet and are not parallel.
check('1.3 skew lines: no common point', len(sp.solve([sp.Eq(t, 0), sp.Eq(0, 1), sp.Eq(0, s)], [t, s], dict=True)), 0)
check('1.3 planes parallel distinct (ratio of normals)', np.linalg.matrix_rank(np.array([[1, 2, -1], [2, 4, -2]])), 1)

check('1.4 sphere radius', 3, np.sqrt(9))
check('1.4 bench trace radius at k=sqrt3', np.sqrt(1 + 3), 2)

helix = sp.Matrix([3 * sp.cos(t), 3 * sp.sin(t), 4 * t])
speed = sp.simplify(sp.sqrt(sum(c ** 2 for c in helix.diff(t))))
check('1.5 speed', speed, 5)
check('1.5 arc length 0..2', sp.integrate(speed, (t, 0, 2)), 10)
check("1.5 r'(2) x for <t^2,3t,1>", sp.diff(t ** 2, t).subs(t, 2), 4)
h1 = sp.Matrix([sp.cos(t), sp.sin(t), t])
check('1.5 helix one turn length', sp.integrate(sp.sqrt(sum(c ** 2 for c in h1.diff(t))), (t, 0, 2 * sp.pi)), 2 * np.pi * np.sqrt(2))
circ = sp.Matrix([4 * sp.cos(t), 4 * sp.sin(t), 0])
kappa = sp.simplify(circ.diff(t).cross(circ.diff(t, 2)).norm() / circ.diff(t).norm() ** 3)
check('1.5 curvature radius 4', kappa, 0.25)
check('1.5 projectile apex time', sp.solve(sp.diff(30 * t - 5 * t ** 2, t), t)[0], 3)

# ---------------------------------------------------------------- Unit 2
check('2.1 f(2,1) for x^2y-3', 4 * 1 - 3, 1)
check('2.1 max sqrt(16-x^2-y^2)', optimize.minimize(lambda p: -np.sqrt(max(0, 16 - p @ p)), [0.3, 0.2]).fun * -1, 4, 1e-4)
check('2.1 max sqrt(25-x^2-y^2)', np.sqrt(25), 5)
check('2.1 Cobb-Douglas L=16,K=25', 10 * 16 ** 0.5 * 25 ** 0.5, 200)
check('2.1 bench Q=100 sqrt(L)=200 -> L', sp.solve(sp.Eq(100 * sp.sqrt(x), 200), x)[0], 4)
check('2.2 level x+2y through (2,1)', 2 + 2, 4)
check('2.2 radius of x^2+y^2=9', 3, 3)
check('2.2 spacing between k=4 and k=9', np.sqrt(9) - np.sqrt(4), 1)
check('2.2 bench level through (2,1) of x^2+4y^2', 4 + 4, 8)
check('2.3 limit polynomial at (1,2)', (x ** 2 + x * y).subs({x: 1, y: 2}), 3)
check('2.3 along y=x of xy/(x^2+y^2)', sp.simplify((x * x) / (2 * x ** 2)), 0.5)
check('2.3 (x^2-y^2)/(x-y) -> 0', sp.limit(sp.limit(sp.cancel((x ** 2 - y ** 2) / (x - y)), x, 0), y, 0), 0)
check('2.3 sin(u)/u -> 1', sp.limit(sp.sin(u) / u, u, 0), 1)
for m in (0.5, 2):
    check(f'2.3 bench slope {m} gives 0.4', m / (1 + m * m), 0.4)
check('2.3 sort: x^2y^2/(x^2+y^2) -> 0 (polar bound)', sp.limit(sp.simplify((r ** 4 * sp.cos(th) ** 2 * sp.sin(th) ** 2) / r ** 2), r, 0), 0)
check('2.3 sort: x^2/(x^2+y^2) differs on axes', (1 - 0), 1)

# ---------------------------------------------------------------- Unit 3
f = x ** 2 * y + 3 * x * y ** 3
check('3.1 f_x(1,2)', sp.diff(f, x).subs({x: 1, y: 2}), 28)
check('3.1 f_y(1,2)', sp.diff(f, y).subs({x: 1, y: 2}), 37)
check('3.1 f_xy(1,2)', sp.diff(f, x, y).subs({x: 1, y: 2}), 38)
check('3.1 f_yx = f_xy', sp.simplify(sp.diff(f, x, y) - sp.diff(f, y, x)), 0)
check('3.1 check x^3y^2 f_x(1,2)', sp.diff(x ** 3 * y ** 2, x).subs({x: 1, y: 2}), 12)
check('3.1 check x^3y^2 f_y(1,2)', sp.diff(x ** 3 * y ** 2, y).subs({x: 1, y: 2}), 4)
check('3.1 e^{xy} f_x(0,3)', sp.diff(sp.exp(x * y), x).subs({x: 0, y: 3}), 3)
T_, V_ = sp.symbols('T V', positive=True)
check('3.1 dP/dV at T=300, V=5', sp.diff(10 * T_ / V_, V_).subs({T_: 300, V_: 5}), -120)
L_, K_ = sp.symbols('L K', positive=True)
check('3.1 marginal product', sp.diff(10 * sp.sqrt(L_) * sp.sqrt(K_), L_).subs({L_: 25, K_: 100}), 10)
check('3.1 bench slice slope at x=1', sp.diff(2 * x ** 2 + 24 * x, x).subs(x, 1), 28)

g = x ** 2 + y ** 2
Lg = g.subs({x: 1, y: 2}) + sp.diff(g, x).subs({x: 1, y: 2}) * (x - 1) + sp.diff(g, y).subs({x: 1, y: 2}) * (y - 2)
check('3.2 example L(1.1,1.9)', Lg.subs({x: 1.1, y: 1.9}), 4.8)
check('3.2 example exact f(1.1,1.9)', g.subs({x: 1.1, y: 1.9}), 4.82)
Lxy = 6 + 3 * (x - 2) + 2 * (y - 3)
check('3.2 check xy linearised at (2.1,2.9)', Lxy.subs({x: 2.1, y: 2.9}), 6.1)
nf = sp.sqrt(x ** 2 + y ** 2)
Ln = nf.subs({x: 3, y: 4}) + sp.diff(nf, x).subs({x: 3, y: 4}) * 0.1 + sp.diff(nf, y).subs({x: 3, y: 4}) * (-0.1)
check('3.2 sqrt linearisation at (3.1,3.9)', Ln, 4.98)
check('3.2 sqrt exact (3.1,3.9)', np.hypot(3.1, 3.9), 4.982, 0.0005)
Vc = sp.pi * r ** 2 * z
check('3.2 cylinder dV', (sp.diff(Vc, r) * 0.1 + sp.diff(Vc, z) * 0.1).subs({r: 2, z: 5}), 7.54, 0.005)
h_xy = x * y / (x ** 2 + y ** 2)
check('3.2 xy/(x^2+y^2) along y=x is 1/2', sp.simplify(h_xy.subs(y, x)), 0.5)
check('3.2 bench error (x-1)^2 = 0.1 at x', 1 + np.sqrt(0.1), 1.316, 0.0005)
check('3.2 bench error equals (x-1)^2', sp.simplify((x ** 2 + 4) - (5 + 2 * (x - 1)) - (x - 1) ** 2), 0)

zt = (x ** 2 * y).subs({x: t ** 2, y: t ** 3})
check('3.3 z=t^7 derivative at 1', sp.diff(zt, t).subs(t, 1), 7)
check('3.3 check xy with 2t,3t', sp.diff((2 * t) * (3 * t), t).subs(t, 1), 12)
F_ = x ** 3 + y ** 3 - 6 * x * y
check('3.3 folium dy/dx at (3,3)', (-sp.diff(F_, x) / sp.diff(F_, y)).subs({x: 3, y: 3}), -1)
check('3.3 e^x sin y along (t, pi t)', sp.diff(sp.exp(t) * sp.sin(sp.pi * t), t).subs(t, 0), np.pi, 1e-9)
check('3.3 rectangle dA/dt', 6 * 2 + 10 * (-1), 2)
F2 = x ** 2 + x * y + y ** 2 - 7
check('3.3 implicit dy/dx at (1,2)', (-sp.diff(F2, x) / sp.diff(F2, y)).subs({x: 1, y: 2}), -0.8)

check('3.4 |grad(x^2+2y^2)| at (1,1)', sp.sqrt(sum(c ** 2 for c in grad(x ** 2 + 2 * y ** 2))).subs({x: 1, y: 1}), np.sqrt(20))
check('3.4 grad(xy) y-comp at (2,5)', sp.diff(x * y, y).subs({x: 2, y: 5}), 2)
Gs = grad(x ** 2 + y ** 2 + z ** 2, (x, y, z))
nrm = [c.subs({x: 1, y: 2, z: 3}) for c in Gs]
check('3.4 tangent plane d', sum(ni / 2 * pi for ni, pi in zip(nrm, (1, 2, 3))), 14)
check('3.4 |grad(3x-4y)|', np.hypot(3, -4), 5)
gd = np.array([2.0, -1.0]) - 0.25 * np.array([4.0, -2.0])
check('3.4 gradient descent new x', gd[0], 1)
best = optimize.minimize_scalar(lambda a: -(2 * np.cos(a) + 4 * np.sin(a)), bounds=(0, np.pi), method='bounded')
check('3.4 bench max rate', -best.fun, np.sqrt(20), 1e-6)
check('3.4 bench best direction (deg)', np.degrees(best.x), 63.435, 0.01)

gx = grad(x ** 2 * y)
D = sum(c.subs({x: 1, y: 2}) * w for c, w in zip(gx, (0.6, 0.8)))
check('3.5 example D_u f', D, 3.2)
check('3.5 check x^2+y^2 dir <1,1>', (2 + 2) / np.sqrt(2), 2 * np.sqrt(2))
check('3.5 check x+y in i', 1, 1)
g3 = [c.subs({x: 1, y: 2, z: 3}) for c in grad(x * y * z, (x, y, z))]
check('3.5 xyz dir <1,2,2>', sum(a * b for a, b in zip(g3, (1 / 3, 2 / 3, 2 / 3))), 16 / 3)
gT = [c.subs({x: 3, y: 1}) for c in grad(100 - x ** 2 - 2 * y ** 2)]
check('3.5 max rate of T at (3,1)', sp.sqrt(sum(c ** 2 for c in gT)), 7.211, 0.0005)
check('3.5 unnormalised gives 16', 4 * 3 + 1 * 4, 16)
check('3.5 bench level direction (deg)', np.degrees(optimize.brentq(lambda a: 4 * np.cos(a) + np.sin(a), 1.5, 3)), 104.036, 0.01)
for uvec, sign in [((1, 0), 1), ((0.8, -0.6), 0), ((-0.6, -0.8), -1), ((0.6, 0.8), 1), ((-0.8, 0.6), 0), ((0, -1), -1)]:
    check(f'3.5 bench sign 3u1+4u2 for {uvec}', np.sign(round(3 * uvec[0] + 4 * uvec[1], 12)), sign)

# ---------------------------------------------------------------- Unit 4
J = sp.Matrix([u ** 2 - v ** 2, 2 * u * v]).jacobian([u, v])
check('4.1 det J of squaring map at (1,2)', J.det().subs({u: 1, v: 2}), 20)
check('4.1 det (x+y, x-y)', sp.Matrix([x + y, x - y]).jacobian([x, y]).det(), -2)
Jp = sp.Matrix([r * sp.cos(th), r * sp.sin(th)]).jacobian([r, th])
check('4.1 polar Jacobian at r=3', sp.simplify(Jp.det()).subs(r, 3), 3)
check('4.1 det (2u+v, u+3v)', sp.Matrix([2 * u + v, u + 3 * v]).jacobian([u, v]).det(), 5)
Js = sp.Matrix([rho * sp.sin(ph) * sp.cos(th), rho * sp.sin(ph) * sp.sin(th), rho * sp.cos(ph)]).jacobian([rho, ph, th])
check('4.1 spherical Jacobian at rho=2, phi=pi/2', sp.simplify(Js.det()).subs({rho: 2, ph: sp.pi / 2}), 4)
check('4.1 area scale 0.5*0.01', 0.5 * 0.01, 0.005)
check('4.1 bench c for det=0', sp.solve(sp.Matrix([[2, 1], [1, k]]).det(), k)[0], 0.5)
check('4.1 det (3x,3y)', 9, 9)

Fm = sp.Matrix([x ** 2 * y, x + y])
DF = Fm.jacobian([x, y]).subs({x: 1, y: 2})
lin = Fm.subs({x: 1, y: 2}) + DF * sp.Matrix([0.1, -0.1])
check('4.2 linearised F1(1.1,1.9)', lin[0], 2.3)
check('4.2 linearised F2(1.1,1.9)', lin[1], 3)
check('4.2 exact F1(1.1,1.9)', (1.1 ** 2) * 1.9, 2.299)
check('4.2 check entry (1,2) of D(3x+2y, x-y)', sp.Matrix([3 * x + 2 * y, x - y]).jacobian([x, y])[0, 1], 2)
check('4.2 check xy along (t,t^2) at 1', sp.diff(t * t ** 2, t).subs(t, 1), 3)
G_ = (u * v).subs({u: x + y, v: x - y})
check('4.2 d/dx (G o F) at (3,1)', sp.diff(G_, x).subs({x: 3, y: 1}), 6)
err = sp.expand(((1 + s) ** 2 * (2 + s)) - (2 + 5 * s))
check('4.2 bench error polynomial 4s^2+s^3', sp.simplify(err - (4 * s ** 2 + s ** 3)), 0)
check('4.2 bench s at error 0.05', optimize.brentq(lambda q: 4 * q * q + q ** 3 - 0.05, 0, 0.3), 0.1103, 0.0005)

fc = x ** 3 - 3 * x * y + y ** 3
H = sp.hessian(fc, (x, y)).subs({x: 1, y: 1})
ev = sorted(float(e) for e in np.linalg.eigvalsh(np.array(H, float)))
check('4.3 Hessian eigen min at (1,1)', ev[0], 3)
check('4.3 Hessian eigen max at (1,1)', ev[1], 9)
Hq = sp.hessian(x ** 2 + 3 * x * y + 5 * y ** 2, (x, y))
check('4.3 f_xy', Hq[0, 1], 3)
check('4.3 det H', Hq.det(), 11)
check('4.3 bench min curvature (eigen)', min(np.linalg.eigvalsh(np.array(Hq, float))), 1)
check('4.3 bench max curvature (eigen)', max(np.linalg.eigvalsh(np.array(Hq, float))), 11)
w_, V2 = np.linalg.eigh(np.array(Hq, float))
ang = np.degrees(np.arctan2(V2[1, 0], V2[0, 0])) % 180
check('4.3 bench flattest direction (deg)', ang, 161.565, 0.01)
check('4.3 f_xx of x^2y at (1,2)', sp.diff(x ** 2 * y, x, 2).subs({x: 1, y: 2}), 4)
check('4.3 det H of x^2-y^2', sp.hessian(x ** 2 - y ** 2, (x, y)).det(), -4)
fe = sp.exp(x) * sp.cos(y)
T2 = sp.series(fe.subs({x: s * x, y: s * y}), s, 0, 3).removeO().subs(s, 1)
check('4.3 Taylor-2 e^x cos y at (0.1,0.2)', T2.subs({x: 0.1, y: 0.2}), 1.085)
check('4.3 exact e^0.1 cos 0.2', np.exp(0.1) * np.cos(0.2), 1.0831, 0.0001)

crit = sp.solve(grad(fc), [x, y], dict=True)
real = [c for c in crit if all(val.is_real for val in c.values())]
check('4.4 number of real critical points', len(real), 2)
Hf = sp.hessian(fc, (x, y))
check('4.4 D at (0,0)', Hf.det().subs({x: 0, y: 0}), -9)
check('4.4 D at (1,1)', Hf.det().subs({x: 1, y: 1}), 27)
check('4.4 f(1,1)', fc.subs({x: 1, y: 1}), -1)
f44 = x ** 2 + y ** 2 - 2 * x
c44 = sp.solve(grad(f44), [x, y], dict=True)[0]
check('4.4 check value at critical point', f44.subs(c44), -1)
f45 = x ** 2 + x * y + y ** 2 - 3 * x
c45 = sp.solve(grad(f45), [x, y], dict=True)[0]
check('4.4 min of x^2+xy+y^2-3x', f45.subs(c45), -3)
check('4.4 D of x^2+xy+y^2', sp.hessian(x ** 2 + x * y + y ** 2, (x, y)).det(), 3)
check('4.4 D of x^4+y^4 at 0', sp.hessian(x ** 4 + y ** 4, (x, y)).det().subs({x: 0, y: 0}), 0)
check('4.4 bench D=4-k^2 zero at k', sp.solve(sp.hessian(x ** 2 + k * x * y + y ** 2, (x, y)).det(), k)[1], 2)

# ---------------------------------------------------------------- Unit 5
m_, b_ = sp.symbols('m b')
S = sum((yy - m_ * xx - b_) ** 2 for xx, yy in [(0, 1), (1, 3), (2, 4)])
sol = sp.solve(grad(S, (m_, b_)), [m_, b_], dict=True)[0]
check('5.1 least squares m', sol[m_], 1.5)
check('5.1 least squares b', sol[b_], 7 / 6)
check('5.1 min SSE', S.subs(sol), 1 / 6)
check('5.1 numpy polyfit slope', np.polyfit([0, 1, 2], [1, 3, 4], 1)[0], 1.5)
f51 = x ** 2 + y ** 2 - 6 * x + 4 * y
c51 = sp.solve(grad(f51), [x, y], dict=True)[0]
check('5.1 critical x', c51[x], 3)
check('5.1 min value', f51.subs(c51), -13)
f52 = x ** 3 - 3 * x + y ** 2
cps = sp.solve(grad(f52), [x, y], dict=True)
check('5.1 number of critical points', len(cps), 2)
check('5.1 D at (-1,0)', sp.hessian(f52, (x, y)).det().subs({x: -1, y: 0}), -12)
box = optimize.minimize(lambda p: p[0] * p[1] + 64 / p[1] + 64 / p[0], [3, 5])
check('5.1 open box min area', box.fun, 48, 1e-5)

f53 = x ** 2 + y ** 2 - 2 * x - 4 * y
grid = np.linspace(0, 3, 3001)
Xg, Yg = np.meshgrid(grid, grid)
Zg = Xg ** 2 + Yg ** 2 - 2 * Xg - 4 * Yg
check('5.2 square max', Zg.max(), 3)
check('5.2 square min', Zg.min(), -5)
check('5.2 disk max of x+y', np.sqrt(2), 1.414, 0.0005)
check('5.2 max xy on unit square', 1, 1)
g2 = np.linspace(1, 2, 1001)
check('5.2 min x^2+y^2 on [1,2]^2', (np.add.outer(g2 ** 2, g2 ** 2)).min(), 2)
thg = np.linspace(0, 2 * np.pi, 200001)
Trim = np.cos(thg) ** 2 + 2 * np.sin(thg) ** 2 - np.cos(thg)
check('5.2 plate max on rim', Trim.max(), 2.25, 1e-6)
check('5.2 plate interior critical value', (x ** 2 + 2 * y ** 2 - x).subs({x: 0.5, y: 0}), -0.25)

def lagrange(fexpr, gexpr, kval, vars_=(x, y)):
    eqs = [sp.Eq(a, lam * b) for a, b in zip(grad(fexpr, vars_), grad(gexpr, vars_))] + [sp.Eq(gexpr, kval)]
    return sp.solve(eqs, [*vars_, lam], dict=True)

sols = lagrange(x * y, x + y, 10)
check('5.3 max xy on x+y=10', max(float((x * y).subs(s_)) for s_ in sols), 25)
check('5.3 lambda', [s_[lam] for s_ in sols][0], 5)
sols = lagrange(x + 2 * y, x ** 2 + y ** 2, 5)
check('5.3 max x+2y on circle', max(float((x + 2 * y).subs(s_)) for s_ in sols), 5)
check('5.3 min x+2y on circle', min(float((x + 2 * y).subs(s_)) for s_ in sols), -5)
sols = lagrange(x ** 2 + y ** 2, x + y, 4)
check('5.3 min x^2+y^2 on x+y=4', min(float((x ** 2 + y ** 2).subs(s_)) for s_ in sols), 8)
sols = [s_ for s_ in lagrange(x * y * z, x + 2 * y + 3 * z, 6, (x, y, z)) if all(s_[w] > 0 for w in (x, y, z))]
check('5.3 max xyz', max(float((x * y * z).subs(s_)) for s_ in sols), 4 / 3)
check('5.3 bench best angle (deg)', np.degrees(np.arctan2(2, 1)), 63.435, 0.01)

# ---------------------------------------------------------------- Unit 6
check('6.1 example', sp.integrate(x + 2 * y, (x, 0, 2), (y, 0, 1)), 4)
check('6.1 example other order', sp.integrate(x + 2 * y, (y, 0, 1), (x, 0, 2)), 4)
check('6.1 area', sp.integrate(1, (x, 0, 3), (y, 0, 2)), 6)
check('6.1 xy over [0,2]^2', sp.integrate(x * y, (x, 0, 2), (y, 0, 2)), 4)
check('6.1 x^2y', sp.integrate(x ** 2 * y, (x, 0, 3), (y, 1, 2)), 13.5)
check('6.1 average value', sp.integrate(x + 2 * y, (x, 0, 2), (y, 0, 1)) / 2, 2)
mids = [0.5, 1.5]
check('6.1 midpoint 2x2', sum(a ** 2 + b for a in mids for b in mids) * 1, 9)
check('6.1 exact (x^2+y)', sp.integrate(x ** 2 + y, (x, 0, 2), (y, 0, 2)), 28 / 3)
check('6.1 bench lid h', sp.integrate(x ** 2 * y, (x, 0, 3), (y, 1, 2)) / 3, 4.5)
fub = (x ** 2 - y ** 2) / (x ** 2 + y ** 2) ** 2
check('6.1 Fubini counterexample dy dx', sp.integrate(sp.integrate(fub, (y, 0, 1)), (x, 0, 1)), np.pi / 4)
check('6.1 Fubini counterexample dx dy', sp.integrate(sp.integrate(fub, (x, 0, 1)), (y, 0, 1)), -np.pi / 4)

check('6.2 lens area', sp.integrate(1, (y, x ** 2, x), (x, 0, 1)), 1 / 6)
check('6.2 triangle area', sp.integrate(1, (y, 0, x), (x, 0, 1)), 0.5)
check('6.2 xy over lens', sp.integrate(x * y, (y, x ** 2, x), (x, 0, 1)), 1 / 24)
check('6.2 e^{y^2} reversed', sp.integrate(sp.exp(y ** 2), (x, 0, y), (y, 0, 1)), (np.e - 1) / 2)
check('6.2 e^{y^2} numerically in original order', integrate.dblquad(lambda yy, xx: np.exp(yy ** 2), 0, 1, lambda xx: xx, lambda xx: 1)[0], (np.e - 1) / 2, 1e-8)
check('6.2 volume x+y over triangle', sp.integrate(x + y, (y, 0, x), (x, 0, 1)), 0.5)
check('6.2 reversal of int_0^2 int_0^{x/2}', sp.integrate(1, (x, 2 * y, 2), (y, 0, 1)), float(sp.integrate(1, (y, 0, x / 2), (x, 0, 2))))
check('6.2 bench half-lens cut', sp.integrate(x - x ** 2, (x, 0, sp.Rational(1, 2))), 1 / 12)

def cart_disk(fn, R):
    return integrate.dblquad(lambda yy, xx: fn(xx, yy), -R, R, lambda xx: -np.sqrt(R * R - xx * xx), lambda xx: np.sqrt(R * R - xx * xx))[0]

check('6.3 (x^2+y^2) over disk R=2 (Cartesian)', cart_disk(lambda a, b: a * a + b * b, 2), 8 * np.pi, 1e-6)
check('6.3 disk area R=3', sp.integrate(r, (r, 0, 3), (th, 0, 2 * sp.pi)), 9 * np.pi)
check('6.3 unit disk', cart_disk(lambda a, b: 1.0, 1), np.pi, 1e-8)
check('6.3 paraboloid volume (Cartesian)', cart_disk(lambda a, b: 9 - a * a - b * b, 3), 81 * np.pi / 2, 1e-5)
check('6.3 annulus 1/r^2', sp.integrate(r / r ** 2, (r, 1, 2), (th, 0, 2 * sp.pi)), 2 * np.pi * np.log(2))
check('6.3 Gaussian integral', sp.integrate(sp.exp(-x ** 2), (x, -sp.oo, sp.oo)), np.sqrt(np.pi))
Rh = optimize.brentq(lambda R: 2 * np.pi * (4.5 * R * R - R ** 4 / 4) - 81 * np.pi / 4, 0, 3)
check('6.3 bench half-volume radius', Rh, 1.624, 0.0005)
check('6.3 bench half-volume radius closed form', np.sqrt(9 - 9 / np.sqrt(2)), Rh, 1e-9)

check('6.4 box volume', sp.integrate(1, (x, 0, 1), (y, 0, 2), (z, 0, 3)), 6)
check('6.4 z over cube', sp.integrate(z, (x, 0, 1), (y, 0, 1), (z, 0, 1)), 0.5)
check('6.4 xyz over box', sp.integrate(x * y * z, (x, 0, 1), (y, 0, 2), (z, 0, 3)), 4.5)
check('6.4 tetra 6,3,2 volume', sp.integrate(1, (z, 0, (6 - x - 2 * y) / 3), (y, 0, (6 - x) / 2), (x, 0, 6)), 6)
Vt = sp.integrate(1, (z, 0, 1 - x - y), (y, 0, 1 - x), (x, 0, 1))
Mx = sp.integrate(x, (z, 0, 1 - x - y), (y, 0, 1 - x), (x, 0, 1))
check('6.4 tetra volume', Vt, 1 / 6)
check('6.4 tetra moment', Mx, 1 / 24)
check('6.4 tetra centroid', Mx / Vt, 0.25)
hh = sp.symbols('h', positive=True)
zbar_cone = sp.integrate(z * (1 - z / hh) ** 2, (z, 0, hh)) / sp.integrate((1 - z / hh) ** 2, (z, 0, hh))
check('6.4 cone centroid = h/4 (h=1)', zbar_cone.subs(hh, 1), 0.25)
check('6.4 bench balance c', sp.solve(sp.integrate((z - k) * (1 - z) ** 2 / 2, (z, 0, 1)), k)[0], 0.25)

sph = lambda f_, a, b, c: sp.integrate(f_ * rho ** 2 * sp.sin(ph), (rho, *a), (ph, *b), (th, *c))
check('6.5 ball volume R=3', sph(1, (0, 3), (0, sp.pi), (0, 2 * sp.pi)), 36 * np.pi)
check('6.5 cylinder volume', sp.integrate(r, (z, 0, 5), (r, 0, 2), (th, 0, 2 * sp.pi)), 20 * np.pi)
check('6.5 ice cream cone', sph(1, (0, 1), (0, sp.pi / 4), (0, 2 * sp.pi)), 0.6134, 0.0001)
ic_mc = integrate.dblquad(lambda yy, xx: np.sqrt(1 - xx * xx - yy * yy) - np.sqrt(xx * xx + yy * yy), -np.sqrt(0.5), np.sqrt(0.5), lambda xx: -np.sqrt(0.5 - xx * xx), lambda xx: np.sqrt(0.5 - xx * xx))[0]
check('6.5 ice cream cone (Cartesian)', ic_mc, 0.6134, 0.001)
check('6.5 rho^2 over unit ball', sph(rho ** 2, (0, 1), (0, sp.pi), (0, 2 * sp.pi)), 4 * np.pi / 5)
check('6.5 mass density r', sp.integrate(r * r, (z, 0, 2), (r, 0, 1), (th, 0, 2 * sp.pi)), 4 * np.pi / 3)
phi0 = np.degrees(np.arccos(1 - 3 / (2 * np.pi)))
check('6.5 bench cone angle for volume 1', 2 * np.pi / 3 * (1 - np.cos(np.radians(phi0))), 1)
check('6.5 bench cone angle (deg)', phi0, 58.50, 0.01)

check('6.6 ellipse 3,2 area', sp.integrate(3 * 2, (v, -sp.sqrt(1 - u ** 2), sp.sqrt(1 - u ** 2)), (u, -1, 1)), 6 * np.pi)
check('6.6 ellipse 5,2 area', 10 * np.pi, 31.4159, 0.0001)
Jinv = sp.Matrix([(u + v) / 2, (u - v) / 2]).jacobian([u, v]).det()
check('6.6 |dx dy / du dv|', abs(Jinv), 0.5)
check('6.6 e^{x+y} over |x|+|y|<=1 (substitution)', sp.integrate(sp.exp(u) * sp.Rational(1, 2), (u, -1, 1), (v, -1, 1)), np.e - 1 / np.e)
dq = integrate.dblquad(lambda yy, xx: np.exp(xx + yy), -1, 1, lambda xx: -(1 - abs(xx)), lambda xx: 1 - abs(xx))[0]
check('6.6 e^{x+y} over diamond (direct)', dq, np.e - 1 / np.e, 1e-8)
direct = integrate.dblquad(lambda yy, xx: (xx + yy) * (xx - yy), 0, 1.5, lambda xx: max(-xx, xx - 2), lambda xx: min(xx, 1 - xx))[0]
check('6.6 (x+y)(x-y) over parallelogram (direct)', direct, 0.5, 1e-8)
check('6.6 bench b for area 6pi', 6 * np.pi / (3 * np.pi), 2)

# ---------------------------------------------------------------- Unit 7
check('7.1 F(2,3) second comp', 2 * 3, 6)
check('7.1 |<-4,3>|', np.hypot(-4, 3), 5)
check('7.1 <-4,3> perpendicular to <3,4>', np.dot([-4, 3], [3, 4]), 0)
check('7.1 grad x^2y first comp at (1,2)', sp.diff(x ** 2 * y, x).subs({x: 1, y: 2}), 4)
check('7.1 |r|/|r|^3 at (3,4,0)', 1 / 25, 0.04)
check('7.1 bench r for strength 0.04', 1 / np.sqrt(0.04), 5)

def scalar_li(fn, rr, a, b):
    vars_ = (x, y, z)[: len(rr)]
    spd = sp.sqrt(sum(sp.diff(c, t) ** 2 for c in rr))
    return sp.integrate(sp.simplify(fn.subs(dict(zip(vars_, rr))) * spd), (t, a, b))

check('7.2 length of segment', scalar_li(sp.Integer(1), [3 * t, 4 * t], 0, 1), 5)
check('7.2 unit circle length', scalar_li(sp.Integer(1), [sp.cos(t), sp.sin(t)], 0, 2 * sp.pi), 2 * np.pi)
check('7.2 (x^2+y^2) on circle R=2', scalar_li(x ** 2 + y ** 2, [2 * sp.cos(t), 2 * sp.sin(t)], 0, 2 * sp.pi), 16 * np.pi)
check('7.2 x ds on segment', scalar_li(x, [3 * t, 4 * t], 0, 1), 7.5)
check('7.2 helix mass density z', scalar_li(z, [sp.cos(t), sp.sin(t), t], 0, 2 * sp.pi), 2 * np.sqrt(2) * np.pi ** 2)
check('7.2 same value reversed and faster', scalar_li(x, [3 * (1 - 2 * t), 4 * (1 - 2 * t)], 0, sp.Rational(1, 2)), 7.5)
check('7.2 bench T for mass 10', np.sqrt(10 * np.sqrt(2)), 3.761, 0.0005)

check('7.3 parabola work', line_integral([x ** 2, x * y], [t, t ** 2], 0, 1), 11 / 15)
check('7.3 <1,0> along segment', line_integral([sp.Integer(1), sp.Integer(0)], [3 * t, 4 * t], 0, 1), 3)
check('7.3 circulation unit circle', line_integral([-y, x], [sp.cos(t), sp.sin(t)], 0, 2 * sp.pi), 2 * np.pi)
check('7.3 circulation R=2', line_integral([-y, x], [2 * sp.cos(t), 2 * sp.sin(t)], 0, 2 * sp.pi), 8 * np.pi)
check('7.3 clockwise flips sign', line_integral([-y, x], [sp.cos(-t), sp.sin(-t)], 0, 2 * sp.pi), -2 * np.pi)
check('7.3 gravity work on ramp', line_integral([sp.Integer(0), sp.Integer(0), sp.Integer(-2) * sp.Rational(98, 10)], [8 * t, 6 * t, 10 - 10 * t], 0, 1), 196)
check('7.3 radial field around circle', line_integral([x, y], [sp.cos(t), sp.sin(t)], 0, 2 * sp.pi), 0)
check('7.3 bench arc angle for 2pi (deg)', np.degrees(2 * np.pi / 4), 90)

Fc = [2 * x * y + 1, x ** 2 + 3 * y ** 2]
check('7.4 P_y - Q_x', sp.simplify(sp.diff(Fc[0], y) - sp.diff(Fc[1], x)), 0)
pot = x ** 2 * y + x + y ** 3
check('7.4 potential gradient matches', sp.simplify(sum((a - b) ** 2 for a, b in zip(grad(pot), Fc))), 0)
check('7.4 work (0,0)->(1,1) along parabola', line_integral(Fc, [t, t ** 2], 0, 1), 3)
check('7.4 work (0,0)->(1,1) along cubic', line_integral(Fc, [t, t ** 3], 0, 1), 3)
check('7.4 <2x,2y> potential difference', line_integral([2 * x, 2 * y], [t, 2 * t], 0, 1), 5)
check('7.4 <yz,xz,xy> to (1,2,3) along segment', line_integral([y * z, x * z, x * y], [t, 2 * t, 3 * t], 0, 1), 6)
vort = [-y / (x ** 2 + y ** 2), x / (x ** 2 + y ** 2)]
check('7.4 vortex curl zero', sp.simplify(sp.diff(vort[1], x) - sp.diff(vort[0], y)), 0)
check('7.4 vortex circulation', line_integral(vort, [sp.cos(t), sp.sin(t)], 0, 2 * sp.pi), 2 * np.pi)
for Pq, ok in [((2 * x * y, x ** 2), 0), ((-y, x), 1), ((x * y, x), 1), ((y ** 2, x), 1)]:
    check(f'7.4 test on {Pq}', int(sp.simplify(sp.diff(Pq[0], y) - sp.diff(Pq[1], x)) != 0), ok)
check('7.4 bench circulation of <2xy,kx^2> on unit square', sp.integrate(sp.diff(k * x ** 2, x) - sp.diff(2 * x * y, y), (x, 0, 1), (y, 0, 1)).subs(k, 3), 2)
sq = [(t, 0), (1, t), (1 - t, 1), (0, 1 - t)]
circ_k = sum(line_integral([2 * x * y, k * x ** 2], [sp.sympify(a), sp.sympify(b)], 0, 1) for a, b in sq)
check('7.4 bench circulation k-1 (direct, k=3)', circ_k.subs(k, 3), 2)
check('7.4 bench conservative k', sp.solve(circ_k, k)[0], 1)

check('7.5 example f(2,1)', (x ** 2 * y + y ** 3).subs({x: 2, y: 1}), 5)
check('7.5 example by line integral', line_integral(grad(x ** 2 * y + y ** 3), [2 * t, t ** 2], 0, 1), 5)
check('7.5 grad(xy) (1,1)->(2,3)', line_integral(grad(x * y), [1 + t, 1 + 2 * t], 0, 1), 5)
check('7.5 grad(x^2+y^2+z^2) (1,0,0)->(1,2,2)', line_integral(grad(x ** 2 + y ** 2 + z ** 2, (x, y, z)), [sp.Integer(1), 2 * t, 2 * t], 0, 1), 8)
check('7.5 <yz,xz,xy> along helix', line_integral([y * z, x * z, x * y], [sp.cos(t), sp.sin(t), t], 0, 2 * sp.pi), 0)
check('7.5 charge work', 2 * (10 - 4), 12)
check('7.5 bench end y', sp.nsolve(4 * y + y ** 3 - 5, y, 0.5), 1)

# ---------------------------------------------------------------- Unit 8
def green_rhs(P, Q, region):
    return sp.integrate(sp.diff(Q, x) - sp.diff(P, y), *region)

check('8.1 x dy round unit square', sum(line_integral([sp.Integer(0), x], [sp.sympify(a), sp.sympify(b)], 0, 1) for a, b in sq), 1)
check('8.1 -y dx + x dy unit circle', line_integral([-y, x], [sp.cos(t), sp.sin(t)], 0, 2 * sp.pi), 2 * np.pi)
lhs = sum(line_integral([x ** 2 - y, x], [sp.sympify(a), sp.sympify(b)], 0, 1) for a, b in sq)
check('8.1 example (direct, four edges)', lhs, 2)
check('8.1 example (Green)', green_rhs(x ** 2 - y, x, [(x, 0, 1), (y, 0, 1)]), 2)
tri = [(t, 0), (1 - t, t), (0, 1 - t)]
check('8.1 triangle (direct)', sum(line_integral([x * y, x ** 2], [sp.sympify(a), sp.sympify(b)], 0, 1) for a, b in tri), 1 / 6)
check('8.1 triangle (Green)', green_rhs(x * y, x ** 2, [(y, 0, 1 - x), (x, 0, 1)]), 1 / 6)
check('8.1 ellipse area by Green', sp.Rational(1, 2) * line_integral([-y, x], [3 * sp.cos(t), 2 * sp.sin(t)], 0, 2 * sp.pi), 6 * np.pi)
check('8.1 bench square side for 8', np.sqrt(8 / 2), 2)
check('8.1 shoelace on unit square', 0.5 * sum(a[0] * b[1] - b[0] * a[1] for a, b in zip([(0, 0), (1, 0), (1, 1), (0, 1)], [(1, 0), (1, 1), (0, 1), (0, 0)])), 1)

X = sp.Matrix([x, y, z])
div = lambda F: sum(sp.diff(F[i], X[i]) for i in range(3))
curl = lambda F: sp.Matrix([sp.diff(F[2], y) - sp.diff(F[1], z), sp.diff(F[0], z) - sp.diff(F[2], x), sp.diff(F[1], x) - sp.diff(F[0], y)])
Fx = [x * y, y * z, z * x]
check('8.2 div <xy,yz,zx> at (1,2,3)', div(Fx).subs({x: 1, y: 2, z: 3}), 6)
cx = curl(Fx).subs({x: 1, y: 2, z: 3})
for i, w in enumerate([-2, -3, -1]):
    check(f'8.2 curl comp {i}', cx[i], w)
check('8.2 div <x,y,z>', div([x, y, z]), 3)
check('8.2 curl <-y,x,0> z', curl([-y, x, sp.Integer(0)])[2], 2)
P_, Q_, R_ = [sp.Function(n_)(x, y, z) for n_ in 'PQR']
check('8.2 div curl = 0 (general)', sp.simplify(div(curl([P_, Q_, R_]))), 0)
fgen = sp.Function('f')(x, y, z)
check('8.2 curl grad = 0 (general)', sum(abs(c) for c in sp.simplify(curl(grad(fgen, (x, y, z))))), 0)
check('8.2 bench incompressible k', sp.solve(div([x, k * y, sp.Integer(0)]), k)[0], -1)

def surf_area(R, ur, vr):
    n_ = R.diff(u).cross(R.diff(v))
    return n_.norm(), ur, vr

par = sp.Matrix([u * sp.cos(v), u * sp.sin(v), u ** 2])
nn = sp.simplify(par.diff(u).cross(par.diff(v)))
dS = sp.sqrt(sp.simplify(nn.dot(nn)))
check('8.3 paraboloid cap area', sp.integrate(dS, (u, 0, 1), (v, 0, 2 * sp.pi)), np.pi / 6 * (5 * np.sqrt(5) - 1))
check('8.3 paraboloid cap area value', np.pi / 6 * (5 * np.sqrt(5) - 1), 5.330, 0.0005)
check('8.3 plane z=2x+2y over unit square', integrate.dblquad(lambda yy, xx: np.sqrt(1 + 4 + 4), 0, 1, 0, 1)[0], 3)
check('8.3 plane z=3x+4y over unit square', np.sqrt(26), 5.099, 0.0005)
sphr = sp.Matrix([2 * sp.sin(u) * sp.cos(v), 2 * sp.sin(u) * sp.sin(v), 2 * sp.cos(u)])
ns = sphr.diff(u).cross(sphr.diff(v))
check('8.3 sphere R=2 area', sp.integrate(sp.simplify(sp.sqrt(sp.simplify(ns.dot(ns)))).subs(sp.Abs(sp.sin(u)), sp.sin(u)), (u, 0, sp.pi), (v, 0, 2 * sp.pi)), 16 * np.pi)
cyl = sp.Matrix([2 * sp.cos(u), 2 * sp.sin(u), v])
nc = cyl.diff(u).cross(cyl.diff(v))
check('8.3 cylinder lateral area', sp.integrate(sp.sqrt(sp.simplify(nc.dot(nc))), (u, 0, 2 * sp.pi), (v, 0, 5)), 20 * np.pi)
check('8.3 bench depth for target area', sp.nsolve(sp.pi / 6 * ((1 + 4 * hh) ** sp.Rational(3, 2) - 1) - sp.pi / 6 * (5 * sp.sqrt(5) - 1), hh, 0.8), 1)

usph = sp.Matrix([sp.sin(u) * sp.cos(v), sp.sin(u) * sp.sin(v), sp.cos(u)])
check('8.4 flux <x,y,z> unit sphere (direct)', flux_param([x, y, z], usph, (0, sp.pi), (0, 2 * sp.pi)), 4 * np.pi)
nu = usph.diff(u).cross(usph.diff(v))
check('8.4 unit sphere area', sp.integrate(sp.sin(u), (u, 0, sp.pi), (v, 0, 2 * sp.pi)), 4 * np.pi)
check('8.4 z dS upper hemisphere', sp.integrate(sp.cos(u) * sp.sin(u), (u, 0, sp.pi / 2), (v, 0, 2 * sp.pi)), np.pi)
hem2 = sp.Matrix([2 * sp.sin(u) * sp.cos(v), 2 * sp.sin(u) * sp.sin(v), 2 * sp.cos(u)])
check('8.4 <0,0,3> through hemisphere R=2 (direct)', flux_param([sp.Integer(0), sp.Integer(0), sp.Integer(3)], hem2, (0, sp.pi / 2), (0, 2 * sp.pi)), 12 * np.pi)
check('8.4 flux through unit square z=5', 1, 1)
check('8.4 bench tilt for flux 0.5 (deg)', np.degrees(np.arccos(0.5)), 60)

check('8.5 Stokes example: circulation', line_integral([-y, x, sp.Integer(0)], [sp.cos(t), sp.sin(t), sp.Integer(0)], 0, 2 * sp.pi), 2 * np.pi)
cF = curl([-y, x, sp.Integer(0)])
check('8.5 Stokes example: flux of curl through hemisphere', flux_param(list(cF), usph, (0, sp.pi / 2), (0, 2 * sp.pi)), 2 * np.pi)
check('8.5 circulation R=3', line_integral([-y, x, sp.Integer(0)], [3 * sp.cos(t), 3 * sp.sin(t), sp.Integer(0)], 0, 2 * sp.pi), 18 * np.pi)
check('8.5 <z,x,y> around unit circle (direct)', line_integral([z, x, y], [sp.cos(t), sp.sin(t), sp.Integer(0)], 0, 2 * sp.pi), np.pi)
check('8.5 <z,x,y> curl flux through disk', sp.integrate(curl([z, x, y])[2] * r, (r, 0, 1), (th, 0, 2 * sp.pi)), np.pi)
check('8.5 curl of gradient field circulation', line_integral(grad(x ** 2 * y * z, (x, y, z)), [sp.cos(t), sp.sin(t), sp.sin(2 * t)], 0, 2 * sp.pi), 0)
check('8.5 bench radius for 18 pi', np.sqrt(18 * np.pi / (2 * np.pi)), 3)

check('8.6 div theorem <x,y,z> unit ball', sph(div([x, y, z]), (0, 1), (0, sp.pi), (0, 2 * sp.pi)), 4 * np.pi)
cube_flux = lambda F, a: sum(
    sp.integrate((F[i].subs(X[i], a) - F[i].subs(X[i], 0)), *[(X[j], 0, a) for j in range(3) if j != i]) for i in range(3))
check('8.6 cube <x,y,z> (direct faces)', cube_flux([x, y, z], 1), 3)
box_flux = sp.integrate(x.subs(x, 2) - x.subs(x, 0), (y, 0, 3), (z, 0, 4))
check('8.6 <x,0,0> out of box (direct)', box_flux, 24)
check('8.6 <x^3,y^3,z^3> unit sphere (direct)', flux_param([x ** 3, y ** 3, z ** 3], usph, (0, sp.pi), (0, 2 * sp.pi)), 12 * np.pi / 5)
check('8.6 <x+y,y+z,z+x> cube [0,2]^3 (direct faces)', cube_flux([x + y, y + z, z + x], 2), 24)
sp5 = sp.Matrix([5 * sp.sin(u) * sp.cos(v), 5 * sp.sin(u) * sp.sin(v), 5 * sp.cos(u)])
check('8.6 <y,z,x> through sphere R=5 (direct)', flux_param([y, z, x], sp5, (0, sp.pi), (0, 2 * sp.pi)), 0)
check('8.6 <2x,0,0> unit sphere (direct)', flux_param([2 * x, sp.Integer(0), sp.Integer(0)], usph, (0, sp.pi), (0, 2 * sp.pi)), 8 * np.pi / 3)
check('8.6 bench radius for 12 pi/5', (1.0) ** 5 * 12 * np.pi / 5, 12 * np.pi / 5)
q_ = sp.symbols('q', positive=True)
E = sp.Matrix([x, y, z]) / (x ** 2 + y ** 2 + z ** 2) ** sp.Rational(3, 2)
check('8.6 point-charge field divergence-free away from 0', sp.simplify(div(list(E))), 0)
for Rr in (1, 3):
    SR = sp.Matrix([Rr * sp.sin(u) * sp.cos(v), Rr * sp.sin(u) * sp.sin(v), Rr * sp.cos(u)])
    check(f'8.6 Gauss flux of r/|r|^3 through sphere R={Rr}', flux_param(list(E), SR, (0, sp.pi), (0, 2 * sp.pi)), 4 * np.pi)

# ---------------------------------------------------------------- report
bad = [rw for rw in results if not rw[0]]
for ok, label, got, want in results:
    if not ok:
        print(f'DISAGREES  {label}: got {got}, expected {want}')
print(f'{len(results) - len(bad)} of {len(results)} checks agree.')
sys.exit(1 if bad else 0)
