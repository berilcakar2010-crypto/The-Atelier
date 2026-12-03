#!/usr/bin/env python3
"""Independent verification of the Differential Geometry course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_dg_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 90 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - curves: SymPy derivatives and SciPy quadrature for arclength; curvature
     as one over the radius of the circle through three nearby points;
     torsion from the Frenet frame built from its definitions (T, N = T'/|T'|,
     B = T x N, tau = -B'.N/|alpha'|); turning numbers by unwrapping the
     tangent angle;
   - surfaces: E, F, G, e, f, g from SymPy; principal curvatures as the
     eigenvalues of I^-1 II; Gaussian curvature from the metric alone by
     Brioschi's formula; areas and total curvatures by numerical double
     integrals; Mercator's scale by differentiating the integral of sec;
     geodesics by integrating the geodesic equations with SciPy;
   - manifolds and tensors: dimensions of SO(3) and of the rigid motions as
     9 minus the rank of the constraint Jacobian; vector-field indices as
     winding numbers; tensor and Riemann component counts as dimensions of
     solution spaces of the symmetry equations (NumPy ranks);
   - Riemannian geometry: Christoffel symbols and the scalar curvature from
     the metric by SymPy; hyperbolic distances by integrating the metric
     along the geodesic semicircle; holonomy by integrating the transport
     equations.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed; the slider position that
   solves the problem must score full marks on the game's own grid, and the
   starting position must not. The sort, match and pick lists are checked
   item by item where a computation can decide them.
4. Every practical model is re-derived: the ellipse's length from the
   complete elliptic integral, the polygons independently, the triangles'
   angles by the spherical law of cosines with the sampling error bounded,
   and the transport turn from the exact solution.

Run: python3 docs/verification/differential_geometry_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy and SymPy.
Set DG_QUIET=1 to print only failures and the summary.
"""
import itertools as it
import json
import math
import os
import subprocess
import sys

import numpy as np
import sympy as sp
from scipy.integrate import dblquad, quad, solve_ivp
from scipy.linalg import null_space
from scipy.optimize import brentq, minimize_scalar
from scipy.special import ellipe

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('DG_QUIET'))
results = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_dg_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


t, u, v = sp.symbols('t u v', real=True)


# ---------------------------------------------------------------------------
# Curves.
# ---------------------------------------------------------------------------
def arclength(curve, a, b):
    d = [sp.diff(c, t) for c in curve]
    speed = sp.lambdify(t, sp.sqrt(sum(x**2 for x in d)), 'math')
    return quad(speed, a, b, limit=200)[0]


def speed_at(curve, t0):
    d = [sp.diff(c, t) for c in curve]
    return float(sp.sqrt(sum(x**2 for x in d)).subs(t, t0))


def kappa_three_points(curve, t0, h=1e-4):
    """Curvature as 1/R for the circle through three nearby points."""
    f = sp.lambdify(t, sp.Matrix(curve), 'numpy')
    P = [np.array(f(t0 + s), dtype=float).flatten() for s in (-h, 0, h)]
    if len(P[0]) == 2:
        P = [np.append(p, 0.0) for p in P]
    a, b, c = np.linalg.norm(P[1] - P[2]), np.linalg.norm(P[0] - P[2]), np.linalg.norm(P[0] - P[1])
    area2 = np.linalg.norm(np.cross(P[1] - P[0], P[2] - P[0]))
    return 2 * area2 / (a * b * c)


def frenet_torsion(curve, t0):
    r = sp.Matrix(curve)
    r1 = r.diff(t)
    sp_ = sp.sqrt(r1.dot(r1))
    T = r1 / sp_
    Tp = T.diff(t)
    N = Tp / sp.sqrt(Tp.dot(Tp))
    B = T.cross(N)
    tau = -(B.diff(t).dot(N)) / sp_
    return float(sp.N(tau.subs(t, t0)))


def frenet_kappa(curve, t0):
    r = sp.Matrix(curve)
    r1 = r.diff(t)
    sp_ = sp.sqrt(r1.dot(r1))
    T = r1 / sp_
    Tp = T.diff(t)
    return float(sp.N(sp.sqrt(Tp.dot(Tp)).subs(t, t0) / sp_.subs(t, t0)))


def turning_number(fx, fy, N=20000):
    """Adds up the (wrapped) changes in the direction of the chords of a closed curve."""
    s = np.linspace(0, 2 * np.pi, N, endpoint=False)
    x, y = fx(s), fy(s)
    dx, dy = np.roll(x, -1) - x, np.roll(y, -1) - y
    ang = np.arctan2(dy, dx)
    d = np.roll(ang, -1) - ang
    d = (d + np.pi) % (2 * np.pi) - np.pi
    return d.sum() / (2 * np.pi)


def count_vertices(curve, N=720):
    """Number of local extrema of curvature along a closed curve, counted cyclically."""
    k = np.array([kappa_three_points(curve, s) for s in np.linspace(0, 2 * np.pi, N, endpoint=False) + 0.001])
    dk = np.sign(np.roll(k, -1) - k)
    return int(np.sum(dk != np.roll(dk, -1)))


# ---------------------------------------------------------------------------
# Surfaces.
# ---------------------------------------------------------------------------
def forms(X):
    X = sp.Matrix(X)
    Xu, Xv = X.diff(u), X.diff(v)
    n = Xu.cross(Xv)
    n = n / sp.sqrt(n.dot(n))
    E, F, G = Xu.dot(Xu), Xu.dot(Xv), Xv.dot(Xv)
    e, f, g = X.diff(u, 2).dot(n), X.diff(u, v).dot(n), X.diff(v, 2).dot(n)
    return E, F, G, e, f, g


def principal(X, pt):
    E, F, G, e, f, g = [sp.N(sp.simplify(q).subs(pt)) for q in forms(X)]
    I = np.array([[E, F], [F, G]], dtype=float)
    II = np.array([[e, f], [f, g]], dtype=float)
    return sorted(np.linalg.eigvals(np.linalg.solve(I, II)).real)


def brioschi(E, F, G):
    """Gaussian curvature from E, F, G alone (Brioschi's formula)."""
    Eu, Ev, Fu, Fv, Gu, Gv = (sp.diff(E, u), sp.diff(E, v), sp.diff(F, u), sp.diff(F, v), sp.diff(G, u), sp.diff(G, v))
    M1 = sp.Matrix([[-sp.diff(E, v, 2) / 2 + sp.diff(F, u, v) - sp.diff(G, u, 2) / 2, Eu / 2, Fu - Ev / 2], [Fv - Gu / 2, E, F], [Gv / 2, F, G]])
    M2 = sp.Matrix([[0, Ev / 2, Gu / 2], [Ev / 2, E, F], [Gu / 2, F, G]])
    return sp.simplify((M1.det() - M2.det()) / (E * G - F**2) ** 2)


def surface_area(X, ur, vr):
    E, F, G, *_ = forms(X)
    dA = sp.lambdify((u, v), sp.sqrt(E * G - F**2), 'math')
    return dblquad(lambda vv, uu: dA(uu, vv), ur[0], ur[1], vr[0], vr[1])[0]


def total_K(X, ur, vr):
    E, F, G, e, f, g = forms(X)
    integrand = sp.lambdify((u, v), (e * g - f**2) / sp.sqrt(E * G - F**2), 'math')
    return dblquad(lambda vv, uu: integrand(uu, vv), ur[0], ur[1], vr[0], vr[1])[0]


SPHERE = lambda R: [R * sp.sin(u) * sp.cos(v), R * sp.sin(u) * sp.sin(v), R * sp.cos(u)]
TORUS = lambda R, r: [(R + r * sp.cos(u)) * sp.cos(v), (R + r * sp.cos(u)) * sp.sin(v), r * sp.sin(u)]
GRAPH = lambda expr: [u, v, expr]


def mercator_y(phi):
    return quad(lambda p: 1 / math.cos(p), 0, phi)[0]


def central_angle(lat1, lon1, lat2, lon2):
    p = np.array([math.cos(lat1) * math.cos(lon1), math.cos(lat1) * math.sin(lon1), math.sin(lat1)])
    q = np.array([math.cos(lat2) * math.cos(lon2), math.cos(lat2) * math.sin(lon2), math.sin(lat2)])
    return math.acos(max(-1, min(1, p @ q)))


def christoffel(g, coords):
    ginv = g.inv()
    n = len(coords)
    return [[[sp.simplify(sum(ginv[k, l] * (sp.diff(g[j, l], coords[i]) + sp.diff(g[i, l], coords[j]) - sp.diff(g[i, j], coords[l])) for l in range(n)) / 2) for j in range(n)] for i in range(n)] for k in range(n)]


def scalar_curvature(g, coords):
    n = len(coords)
    Gm = christoffel(g, coords)
    def Riem(r, s, m, nn):
        return sp.diff(Gm[r][nn][s], coords[m]) - sp.diff(Gm[r][m][s], coords[nn]) + sum(Gm[r][m][l] * Gm[l][nn][s] - Gm[r][nn][l] * Gm[l][m][s] for l in range(n))
    Ric = sp.Matrix(n, n, lambda s, nn: sum(Riem(r, s, r, nn) for r in range(n)))
    return sp.simplify(sum(g.inv()[i, j] * Ric[i, j] for i in range(n) for j in range(n)))


def geodesic_min_radius_on_cone(r0, psi0):
    """Integrates a geodesic on the cone (v cos u, v sin u, v) from radius r0 at angle psi0 to the parallel; returns min radius and the range of r cos(psi)."""
    X = sp.Matrix([v * sp.cos(u), v * sp.sin(u), v])
    E, F, G, *_ = forms(X)  # E = v^2 (u is the angle), G = 2
    g = sp.Matrix([[sp.simplify(E), sp.simplify(F)], [sp.simplify(F), sp.simplify(G)]])
    Gm = christoffel(g, [u, v])
    fG = [[[sp.lambdify((u, v), Gm[k][i][j], 'math') for j in range(2)] for i in range(2)] for k in range(2)]
    fE = sp.lambdify((u, v), g[0, 0], 'math')
    fGv = sp.lambdify((u, v), g[1, 1], 'math')

    def rhs(_, y):
        x = y[:2]
        dx = y[2:]
        acc = [-sum(fG[k][i][j](*x) * dx[i] * dx[j] for i in range(2) for j in range(2)) for k in range(2)]
        return [dx[0], dx[1], acc[0], acc[1]]

    # Unit-speed start: along the parallel component cos(psi), along the meridian -sin(psi) (moving inwards).
    du0 = math.cos(psi0) / math.sqrt(fE(0, r0))
    dv0 = -math.sin(psi0) / math.sqrt(fGv(0, r0))
    sol = solve_ivp(rhs, (0, 20), [0, r0, du0, dv0], rtol=1e-10, atol=1e-12, max_step=0.01)
    rs = sol.y[1]
    cl = [rr * (math.sqrt(fE(0, rr)) * duu) for rr, duu in zip(rs, sol.y[2])]  # r cos psi = r * (|x_u| du/ds) / r ... with |x_u| = r
    return rs.min(), min(cl), max(cl)


def winding_index(Fx, Fy, R=0.3, N=4000):
    s = np.linspace(0, 2 * np.pi, N + 1)
    x, y = R * np.cos(s), R * np.sin(s)
    ang = np.unwrap(np.arctan2(Fy(x, y), Fx(x, y)))
    return (ang[-1] - ang[0]) / (2 * np.pi)


def sphere_height_gradient_index_sum():
    """Projects e_z onto the unit sphere's tangent planes; sums the indices of its zeros (the poles) in stereographic-like local charts."""
    total = 0
    for pole in (1, -1):
        def field(x, y, pole=pole):
            z = pole * np.sqrt(1 - x**2 - y**2)
            p = np.stack([x, y, z])
            w = np.array([0, 0, 1.0])[:, None] - z * p  # e_z - (p.e_z) p
            return w[0], w[1]  # chart (x, y) near the pole; orientation flips at the south pole
        idx = winding_index(lambda x, y: field(x, y)[0], lambda x, y: field(x, y)[1], R=0.2)
        total += round(idx) * (1 if pole == 1 else 1)  # (x, y) chart is orientation-reversing at the south pole, but a source/sink index is ±1 symmetric
    return total


def independent_components(n, k, sym):
    """Dimension of the space of k-index arrays in n dimensions satisfying the linear constraints sym(index) -> list of (coeffs)."""
    idx = list(it.product(range(n), repeat=k))
    pos = {ix: i for i, ix in enumerate(idx)}
    rows = []
    for ix in idx:
        for constraint in sym(ix):
            row = np.zeros(len(idx))
            for c, j in constraint:
                row[pos[j]] += c
            if row.any():
                rows.append(row)
    if not rows:
        return len(idx)
    return len(idx) - np.linalg.matrix_rank(np.array(rows))


def riemann_constraints(ix):
    a, b, c, d = ix
    return [
        [(1, (a, b, c, d)), (1, (b, a, c, d))],
        [(1, (a, b, c, d)), (1, (a, b, d, c))],
        [(1, (a, b, c, d)), (-1, (c, d, a, b))],
        [(1, (a, b, c, d)), (1, (a, c, d, b)), (1, (a, d, b, c))],
    ]


def constraint_dim(jac_rank_fn, ambient):
    return ambient - jac_rank_fn()


def so3_rank():
    M = sp.Matrix(3, 3, sp.symbols('m0:9'))
    cons = list((M.T * M - sp.eye(3)).values())
    cons = list({sp.simplify(c) for c in cons})
    J = sp.Matrix(cons).jacobian(list(M))
    return J.subs({s: (1 if i in (0, 4, 8) else 0) for i, s in enumerate(M)}).rank()


def hyperbolic_semicircle_length(p, q):
    (x1, y1), (x2, y2) = p, q
    c = ((x2**2 + y2**2) - (x1**2 + y1**2)) / (2 * (x2 - x1))
    R = math.hypot(x1 - c, y1)
    a1, a2 = math.atan2(y1, x1 - c), math.atan2(y2, x2 - c)
    return abs(quad(lambda s: R / (R * math.sin(s)), a2, a1)[0])


def transport_turn(colat_deg):
    c = math.cos(math.radians(colat_deg))
    sol = solve_ivp(lambda _, y: [c * y[1], -c * y[0]], (0, 2 * math.pi), [1, 0], rtol=1e-12, atol=1e-12)
    a, b = sol.y[:, -1]
    return math.degrees(math.atan2(b, a)) % 360


def mollweide_scale_det(phi, lam):
    """Area scale of the Mollweide projection (R = 1) relative to the sphere, by numerical Jacobian."""
    def proj(ph, la):
        th = brentq(lambda x: 2 * x + math.sin(2 * x) - math.pi * math.sin(ph), -math.pi / 2, math.pi / 2) if abs(ph) < math.pi / 2 else math.copysign(math.pi / 2, ph)
        return np.array([2 * math.sqrt(2) / math.pi * la * math.cos(th), math.sqrt(2) * math.sin(th)])
    h = 1e-6
    J = np.column_stack([(proj(phi + h, lam) - proj(phi - h, lam)) / (2 * h), (proj(phi, lam + h) - proj(phi, lam - h)) / (2 * h)])
    return abs(np.linalg.det(J)) / math.cos(phi)


def projection_type(proj):
    """Returns (conformal?, equal-area?) for a map (phi, lambda) -> (x, y), testing at several points."""
    conf, eq = True, True
    h = 1e-6
    for phi in (0.2, 0.6, 1.0):
        for lam in (0.3, 1.0):
            J = np.column_stack([(np.array(proj(phi + h, lam)) - np.array(proj(phi - h, lam))) / (2 * h), (np.array(proj(phi, lam + h)) - np.array(proj(phi, lam - h))) / (2 * h)])
            # Sphere metric: d(phi)^2 + cos^2(phi) d(lambda)^2; orthonormal frame e1 = d/dphi, e2 = d/dlambda / cos(phi)
            A = J @ np.diag([1, 1 / math.cos(phi)])
            s = np.linalg.svd(A, compute_uv=False)
            conf &= abs(s[0] - s[1]) < 1e-5 * s[0]
            eq &= abs(s[0] * s[1] - 1) < 1e-5
    return conf, eq


PROJECTIONS = {
    'Mercator': lambda p, l: (l, math.log(math.tan(math.pi / 4 + p / 2))),
    'Stereographic': lambda p, l: (2 * math.tan((math.pi / 2 - p) / 2) * math.cos(l), 2 * math.tan((math.pi / 2 - p) / 2) * math.sin(l)),
    'Lambert cylindrical equal-area': lambda p, l: (l, math.sin(p)),
    'Sinusoidal': lambda p, l: (l * math.cos(p), p),
    'Equirectangular (plate carrée)': lambda p, l: (l, p),
    'Gnomonic': lambda p, l: (math.tan(math.pi / 2 - p) * math.cos(l), math.tan(math.pi / 2 - p) * math.sin(l)),
}


R6 = lambda x: round(float(x), 6)
HELIX = lambda a, b: [a * sp.cos(t), a * sp.sin(t), b * t]


def kappa_n_graph(expr, deg):
    E, F, G, e, f, g = [sp.simplify(q).subs({u: 0, v: 0}) for q in forms(GRAPH(expr))]
    a, b = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return float((e * a * a + 2 * f * a * b + g * b * b) / (E * a * a + 2 * F * a * b + G * b * b))


def inv_stereo_N(p):
    x, y = p
    d = 1 + x * x + y * y
    return np.array([2 * x / d, 2 * y / d, (x * x + y * y - 1) / d])


def stereo_S(q):
    return np.array([q[0] / (1 + q[2]), q[1] / (1 + q[2])])


def antisym_constraints(ix):
    a, b = ix
    return [[(1, (a, b)), (1, (b, a))]]


def sym_constraints(ix):
    a, b = ix
    return [[(1, (a, b)), (-1, (b, a))]]


def lune_area(colat):
    """Area of the practical's triangle (pole, colat at lon 0, colat at lon 90°) by integrating over the region, using the great-circle edge B–C."""
    th = math.radians(colat)
    B = np.array([math.sin(th), 0, math.cos(th)])
    C = np.array([0, math.sin(th), math.cos(th)])
    nrm = np.cross(B, C)  # points inside satisfy p . nrm >= 0 on the pole side

    def edge_colat(lon):
        # Colatitude where the meridian at lon meets the great circle through B and C.
        f = lambda s: np.array([math.sin(s) * math.cos(lon), math.sin(s) * math.sin(lon), math.cos(s)]) @ nrm
        return brentq(f, 1e-9, math.pi - 1e-9)

    return quad(lambda lon: 1 - math.cos(edge_colat(lon)), 0, math.pi / 2, limit=200)[0]


def spherical_angle_sum(colat):
    """Angles by the spherical law of cosines from the side lengths."""
    th = math.radians(colat)
    A = np.array([0, 0, 1.0])
    B = np.array([math.sin(th), 0, math.cos(th)])
    C = np.array([0, math.sin(th), math.cos(th)])
    a, b, c = math.acos(B @ C), math.acos(A @ C), math.acos(A @ B)
    ang = lambda opp, s1, s2: math.acos((math.cos(opp) - math.cos(s1) * math.cos(s2)) / (math.sin(s1) * math.sin(s2)))
    return ang(a, b, c) + ang(b, a, c) + ang(c, a, b)


x_, y_ = sp.symbols('x y', real=True)
r_, th_, ph_ = sp.symbols('r theta phi', positive=True)
POLAR = christoffel(sp.Matrix([[1, 0], [0, r_**2]]), [r_, th_])
SPH = christoffel(sp.Matrix([[1, 0], [0, sp.sin(th_) ** 2]]), [th_, ph_])
SPHERE_CURV = lambda R: scalar_curvature(sp.Matrix([[R**2, 0], [0, R**2 * sp.sin(th_) ** 2]]), [th_, ph_])
HELIX_TORSION_B = sp.symbols('b', positive=True)
HELIX_TAU = sp.simplify(sp.Matrix(HELIX(1, HELIX_TORSION_B)).diff(t).cross(sp.Matrix(HELIX(1, HELIX_TORSION_B)).diff(t, 2)).dot(sp.Matrix(HELIX(1, HELIX_TORSION_B)).diff(t, 3)) / sp.Matrix(HELIX(1, HELIX_TORSION_B)).diff(t).cross(sp.Matrix(HELIX(1, HELIX_TORSION_B)).diff(t, 2)).norm() ** 2)
TORUS_K = sp.lambdify(u, brioschi(sp.Integer(1), sp.Integer(0), (3 + sp.cos(u)) ** 2), 'math')
UNIT_TORUS_AREA_R1 = surface_area(TORUS(2, 1), (0, 2 * math.pi), (0, 2 * math.pi))
CLAIRAUT = geodesic_min_radius_on_cone(2, math.radians(60))


def cyl_path_length(a):
    th = lambda s: math.pi * s
    z = lambda s: math.pi * s + a * math.sin(math.pi * s)
    dz = lambda s: math.pi + a * math.pi * math.cos(math.pi * s)
    return quad(lambda s: math.hypot(math.pi, dz(s)), 0, 1)[0]


MANUAL = [
    # 1.1
    ('dg-u1-1-1', 'c0', arclength(HELIX(1, 1), 0, 2 * math.pi), 'helix length by quadrature'),
    ('dg-u1-1-1', 'c1', R6(speed_at([sp.cos(2 * t), sp.sin(2 * t)], 0.4)), 'speed'),
    ('dg-u1-1-1', 'q0', arclength([3 * sp.cos(t), 3 * sp.sin(t)], 0, 2 * math.pi), 'circle length by quadrature'),
    ('dg-u1-1-1', 'q1', arclength([t, sp.cosh(t)], 0, 1), 'catenary length by quadrature'),
    ('dg-u1-1-1', 'q2', R6(speed_at(HELIX(3, 4), 0.7)), 'helix speed'),
    # 1.2
    ('dg-u1-1-2', 'c0', round(kappa_three_points([4 * sp.cos(t), 4 * sp.sin(t)], 0.3), 6), 'circle through three points'),
    ('dg-u1-1-2', 'c1', round(kappa_three_points([t, t**2], 0), 5), 'parabola vertex, three points'),
    ('dg-u1-1-2', 'q0', kappa_three_points([t, t**2], 1), 'parabola at x = 1, three points'),
    ('dg-u1-1-2', 'q1', round(1 / kappa_three_points([t, t**2], 0), 5), 'radius of curvature'),
    ('dg-u1-1-2', 'q2', round(kappa_three_points([3 * sp.cos(t), sp.sin(t)], 0), 5), 'ellipse at (3, 0), three points'),
    # 1.3
    ('dg-u1-1-3', 'c0', R6(frenet_kappa(HELIX(3, 4), 0.5)), 'curvature from |T′|/|α′|'),
    ('dg-u1-1-3', 'c1', R6(frenet_torsion(HELIX(3, 4), 0.5)), 'torsion from the Frenet frame'),
    ('dg-u1-1-3', 'q0', R6(frenet_torsion([t, t**2, 0 * t], 1)), 'plane curve torsion'),
    ('dg-u1-1-3', 'q1', R6(frenet_kappa(HELIX(1, 1), 0.2)), 'helix curvature'),
    ('dg-u1-1-3', 'q2', R6(frenet_torsion([t, t**2, t**3], 0)), 'twisted cubic torsion'),
    # 1.4
    ('dg-u1-1-4', 'c0', round(turning_number(np.sin, lambda s: np.sin(2 * s) / 2), 3), 'figure-eight turning number by unwrapping'),
    ('dg-u1-1-4', 'c1', 144 / (4 * 10**6 * math.tan(math.pi / 10**6)), 'regular million-gon with perimeter 12'),
    ('dg-u1-1-4', 'q0', 2 * math.pi * round(turning_number(lambda s: 5 * np.cos(s), lambda s: 5 * np.sin(s)), 6), 'total curvature = 2π × turning'),
    ('dg-u1-1-4', 'q1', round(turning_number(lambda s: np.cos(2 * s), lambda s: np.sin(2 * s)), 6), 'doubly traced circle'),
    ('dg-u1-1-4', 'q2', 4 * math.pi * 1 / 4**2, 'unit square'),
    # 2.1
    ('dg-u2-2-1', 'c0', float((sp.Matrix([2 * x_, 2 * y_, 2 * sp.Symbol('z')]).subs({x_: 1, y_: 2, sp.Symbol('z'): 2}) / sp.Matrix([2, 4, 4]).norm())[2]), 'gradient normal'),
    ('dg-u2-2-1', 'c1', float((x_**2 + y_**2).subs({x_: 1, y_: 1}) + sp.diff(x_**2 + y_**2, x_).subs({x_: 1, y_: 1}) * (0 - 1) + sp.diff(x_**2 + y_**2, y_).subs({x_: 1, y_: 1}) * (0 - 1)), 'tangent plane at the axis'),
    ('dg-u2-2-1', 'q0', R6(sp.sqrt(sp.simplify(forms([sp.cos(u), sp.sin(u), v])[0] * forms([sp.cos(u), sp.sin(u), v])[2] - forms([sp.cos(u), sp.sin(u), v])[1] ** 2))), 'cylinder area element'),
    ('dg-u2-2-1', 'q1', R6(sp.N(sp.sqrt(forms(SPHERE(1))[0] * forms(SPHERE(1))[2] - forms(SPHERE(1))[1] ** 2).subs({u: sp.pi / 6, v: 0.3}))), 'sphere area element'),
    ('dg-u2-2-1', 'q2', float((x_ * y_).subs({x_: 2, y_: 3}) + 3 * (0 - 2) + 2 * (0 - 3)), 'tangent plane of z = xy'),
    # 2.2
    ('dg-u2-2-2', 'c0', float(sp.simplify(forms([u * sp.cos(v), u * sp.sin(v), 0 * u])[2]).subs(u, 3)), 'polar G'),
    ('dg-u2-2-2', 'c1', surface_area(SPHERE(2), (0, math.pi), (0, 2 * math.pi)), 'sphere area by double integral'),
    ('dg-u2-2-2', 'q0', surface_area(TORUS(3, 1), (0, 2 * math.pi), (0, 2 * math.pi)), 'torus area by double integral'),
    ('dg-u2-2-2', 'q1', float(sp.simplify(forms([v * sp.cos(u), v * sp.sin(u), u])[0]).subs(v, 2)), 'helicoid E'),
    ('dg-u2-2-2', 'q2', math.degrees(math.acos(0)), 'cos θ = F/√(EG) with F = 0'),
    # 2.3
    ('dg-u2-2-3', 'c0', round((mercator_y(math.radians(60) + 1e-6) - mercator_y(math.radians(60) - 1e-6)) / 2e-6, 5), 'Mercator scale by differentiating ∫ sec'),
    ('dg-u2-2-3', 'c1', dblquad(lambda ph, th: math.sin(th), math.pi / 3, math.pi / 2, 0, 2 * math.pi)[0], 'zone area by double integral'),
    ('dg-u2-2-3', 'q0', round((mercator_y(1e-6) - mercator_y(-1e-6)) / 2e-6, 6), 'scale at the equator'),
    ('dg-u2-2-3', 'q1', dblquad(lambda ph, th: math.sin(th), math.pi / 3, 2 * math.pi / 3, 0, 2 * math.pi)[0] / (4 * math.pi), 'share of the band |z| ≤ 0.5'),
    ('dg-u2-2-3', 'q2', mercator_y(math.radians(45)), 'Mercator height by ∫ sec'),
    # 3.1
    ('dg-u3-3-1', 'c0', R6(kappa_n_graph(u**2 + 3 * v**2, 0)), 'II/I in the x-direction'),
    ('dg-u3-3-1', 'c1', R6(kappa_n_graph(u**2 + 3 * v**2, 90)), 'II/I in the y-direction'),
    ('dg-u3-3-1', 'q0', R6(kappa_n_graph(u**2 + 3 * v**2, 45)), 'II/I at 45°'),
    ('dg-u3-3-1', 'q1', R6(abs(principal(SPHERE(2), {u: 1.1, v: 0.4})[0])), 'sphere principal curvature'),
    ('dg-u3-3-1', 'q2', R6(sp.simplify(forms([sp.cos(u), sp.sin(u), v])[5] / forms([sp.cos(u), sp.sin(u), v])[2])), 'cylinder along the ruling'),
    # 3.2
    ('dg-u3-3-2', 'c0', R6(np.prod(principal(GRAPH(u**2 + 3 * v**2), {u: 0, v: 0}))), 'eigenvalues of I⁻¹II'),
    ('dg-u3-3-2', 'c1', R6(np.mean(principal(GRAPH(u**2 + 3 * v**2), {u: 0, v: 0}))), 'mean of the eigenvalues'),
    ('dg-u3-3-2', 'q0', np.prod(principal(SPHERE(3), {u: 0.9, v: 0.2})), 'sphere K'),
    ('dg-u3-3-2', 'q1', R6(np.prod(principal(GRAPH(u * v), {u: 0, v: 0}))), 'saddle K'),
    ('dg-u3-3-2', 'q2', R6(abs(np.mean(principal([2 * sp.cos(u), 2 * sp.sin(u), v], {u: 0.3, v: 0})))), 'cylinder |H|'),
    # 3.3
    ('dg-u3-3-3', 'c0', R6(brioschi(sp.Integer(1), sp.Integer(0), sp.sin(u) ** 2).subs(u, 0.7)), 'Brioschi formula'),
    ('dg-u3-3-3', 'c1', R6(brioschi(sp.Integer(1), sp.Integer(0), sp.cosh(u) ** 2).subs(u, 0.7)), 'Brioschi formula'),
    ('dg-u3-3-3', 'q0', R6(brioschi(sp.Integer(1), sp.Integer(0), u**2).subs(u, 0.7)), 'Brioschi formula'),
    ('dg-u3-3-3', 'q1', R6(brioschi(sp.Integer(1), sp.Integer(0), 4 * sp.sin(u / 2) ** 2).subs(u, 0.7)), 'Brioschi formula'),
    ('dg-u3-3-3', 'q2', R6(brioschi(sp.Integer(1), sp.Integer(0), sp.cosh(2 * u) ** 2).subs(u, 0.7)), 'Brioschi formula'),
    # 3.4
    ('dg-u3-3-4', 'c0', central_angle(0, 0, 0, math.pi / 2), 'central angle from vectors'),
    ('dg-u3-3-4', 'c1', minimize_scalar(cyl_path_length, bounds=(-2, 2), method='bounded').fun, 'shortest of a family of paths on the cylinder'),
    ('dg-u3-3-4', 'q0', 6371 * central_angle(math.pi / 2, 0, math.pi / 6, 0), 'pole to 30° N'),
    ('dg-u3-3-4', 'q1', round(CLAIRAUT[0], 3), 'geodesic on a cone integrated with SciPy'),
    ('dg-u3-3-4', 'q2', central_angle(math.pi / 3, 0, math.pi / 3, math.pi), 'over the pole'),
    # 3.5
    ('dg-u3-3-5', 'c0', dblquad(lambda ph, th: math.sin(th), 0, math.pi / 2, 0, math.pi / 2)[0], 'octant area by double integral'),
    ('dg-u3-3-5', 'c1', round(total_K(TORUS(3, 1), (0, 2 * math.pi), (0, 2 * math.pi)), 6), 'torus ∫K dA by double integral'),
    ('dg-u3-3-5', 'q0', total_K(SPHERE(7), (0, math.pi), (0, 2 * math.pi)), 'sphere ∫K dA by double integral'),
    ('dg-u3-3-5', 'q1', math.pi + 0.5, 'Gauss–Bonnet (area 0.5 triangles exist; family checked in PROSE)'),
    ('dg-u3-3-5', 'q2', 2 * math.pi * (1 - 4 + 1), 'χ of the octagon with sides abāb̄cdc̄d̄: V − E + F = 1 − 4 + 1'),
    # 4.1
    ('dg-u4-4-1', 'c0', 0.6 / (1 - 0.8), 'stereographic image'),
    ('dg-u4-4-1', 'c1', 2, 'one chart would make S¹ non-compact; two arcs suffice'),
    ('dg-u4-4-1', 'q0', R6(stereo_S(inv_stereo_N((2, 0)))[0]), 'transition map via the inverse projection'),
    ('dg-u4-4-1', 'q1', 9 - so3_rank(), '9 minus the rank of d(MᵀM)'),
    ('dg-u4-4-1', 'q2', 3 + 9 - so3_rank(), 'positions plus orientations'),
    # 4.2
    ('dg-u4-4-2', 'c0', sp.Matrix(SPHERE(1)).jacobian([u, v]).subs({u: 1.0, v: 0.5}).rank(), 'rank of the sphere’s Jacobian'),
    ('dg-u4-4-2', 'c1', float((sp.Matrix([x_**2 - y_**2, 2 * x_ * y_]).jacobian([x_, y_]).subs({x_: 1, y_: 1}) * sp.Matrix([1, 0])).norm()), 'Jacobian times ∂x'),
    ('dg-u4-4-2', 'q0', float((-y_ * sp.diff(x_**2 + y_**2, x_) + x_ * sp.diff(x_**2 + y_**2, y_)).subs({x_: 3, y_: 4})), 'X f'),
    ('dg-u4-4-2', 'q1', float((x_ * sp.diff(x_**2 + y_**2, x_) + y_ * sp.diff(x_**2 + y_**2, y_)).subs({x_: 1, y_: 2})), 'X f'),
    ('dg-u4-4-2', 'q2', sphere_height_gradient_index_sum(), 'indices of the height gradient on the sphere'),
    # 4.3
    ('dg-u4-4-3', 'c0', independent_components(4, 3, lambda ix: []), 'unconstrained 3-index arrays'),
    ('dg-u4-4-3', 'c1', independent_components(4, 2, antisym_constraints), 'antisymmetric arrays'),
    ('dg-u4-4-3', 'q0', independent_components(4, 2, sym_constraints), 'symmetric arrays'),
    ('dg-u4-4-3', 'q1', float(np.linalg.det(np.array([[1, 3], [2, 4]]))), 'determinant of [u v]'),
    ('dg-u4-4-3', 'q2', quad(lambda s: math.cos(s) * math.cos(s), 0, 2 * math.pi)[0], '∮ x dy by quadrature'),
    # 5.1
    ('dg-u5-5-1', 'c0', quad(lambda y: 1 / y, 1, math.e)[0], '∫ dy/y'),
    ('dg-u5-5-1', 'c1', quad(lambda y: 1 / y, 1, 10)[0], '∫ dy/y'),
    ('dg-u5-5-1', 'q0', quad(lambda x: 1 / 2, 0, 1)[0], '∫ dx/y at y = 2'),
    ('dg-u5-5-1', 'q1', hyperbolic_semicircle_length((0, 1), (1, 1)), 'metric integrated along the semicircle'),
    ('dg-u5-5-1', 'q2', math.pi - math.radians(30 + 45 + 60), 'Gauss–Bonnet with K = −1'),
    # 5.2
    ('dg-u5-5-2', 'c0', float(POLAR[0][1][1].subs(r_, 2)), 'Γ^r_θθ from the metric'),
    ('dg-u5-5-2', 'c1', float(POLAR[1][0][1].subs(r_, 4)), 'Γ^θ_rθ from the metric'),
    ('dg-u5-5-2', 'q0', round(360 - transport_turn(60), 6), 'Foucault turn from integrating transport'),
    ('dg-u5-5-2', 'q1', math.radians(transport_turn(60)), 'holonomy by integrating transport'),
    ('dg-u5-5-2', 'q2', R6(SPH[0][1][1].subs(th_, sp.pi / 4)), 'Γ^θ_φφ from the metric'),
    # 5.3
    ('dg-u5-5-3', 'c0', independent_components(4, 4, riemann_constraints), 'solution space of the Riemann symmetries'),
    ('dg-u5-5-3', 'c1', R6(SPHERE_CURV(1)), 'scalar curvature from the metric'),
    ('dg-u5-5-3', 'q0', independent_components(3, 4, riemann_constraints), 'solution space of the Riemann symmetries'),
    ('dg-u5-5-3', 'q1', 2 * 1.327e20 / (3.00e8) ** 2 / 1000, 'r_s = 2GM/c²'),
    ('dg-u5-5-3', 'q2', R6(SPHERE_CURV(2)), 'scalar curvature from the metric'),
]

SIM = []

# ---------------------------------------------------------------------------
# Statements in prose, examples and lab-game reveals.
# ---------------------------------------------------------------------------
OCTANT_AREA = dblquad(lambda ph, th: math.sin(th), 0, math.pi / 2, 0, math.pi / 2)[0]
PROSE = [
    ('1.1 core: catenary arclength element is cosh x (length sinh x at x = 0.8)', math.sinh(0.8), arclength([t, sp.cosh(t)], 0, 0.8), 1e-9),
    ('1.1 core: (t², t³) has zero velocity at t = 0', 0, speed_at([t**2, t**3], 0), 1e-12),
    ('1.1 bench: arsinh 1 ≈ 0.881', 0.881, brentq(lambda x: arclength([t, sp.cosh(t)], 0, x) - 1, 0.1, 2), 0.0005),
    ('1.2 core: parabola curvature largest (2) at the vertex', 1, float(max(kappa_three_points([t, t**2], s) for s in np.linspace(-2, 2, 41)) <= 2 + 1e-6), 0),
    ('1.2 bench: κ = 1 on y = x² at x ≈ 0.383', 0.383, brentq(lambda x: kappa_three_points([t, t**2], x) - 1, 0.1, 1), 0.0005),
    ('1.3 example: twisted cubic κ = 2 at t = 0', 2, frenet_kappa([t, t**2, t**3], 0), 1e-9),
    ('1.3 core: helix κ = a/(a²+b²), τ = b/(a²+b²) for a = 2, b = 5', 1, float(abs(frenet_kappa(HELIX(2, 5), 0.3) - 2 / 29) < 1e-9 and abs(frenet_torsion(HELIX(2, 5), 0.3) - 5 / 29) < 1e-9), 0),
    ('1.3 bench: τ = b/(1+b²) for the helix (cos t, sin t, bt), maximum 1/2 at b = 1', 1, float(sp.simplify(HELIX_TAU - HELIX_TORSION_B / (1 + HELIX_TORSION_B**2)) == 0 and abs(minimize_scalar(lambda b: -float(HELIX_TAU.subs(HELIX_TORSION_B, b)), bounds=(0.01, 3), method='bounded').x - 1) < 1e-4), 0),
    ('1.4 bench: square roundness π/4, circle with perimeter 4 holds 4/π ≈ 1.27', 1.27, 16 / (4 * math.pi), 0.005),
    ('1.4 extension: ellipse (2cos t, sin t) has 4 vertices (extrema of κ)', 4, count_vertices([2 * sp.cos(t), sp.sin(t)]), 0),
    ('2.1 core: sphere area element is sin φ', 1, float(sp.simplify(forms(SPHERE(1))[0] * forms(SPHERE(1))[2] - forms(SPHERE(1))[1] ** 2 - sp.sin(u) ** 2) == 0), 0),
    ('2.2 core: torus E = r², F = 0, G = (R + r cos u)²', 1, float([sp.simplify(q - w) for q, w in zip(forms(TORUS(3, 1))[:3], [1, 0, (3 + sp.cos(u)) ** 2])] == [0, 0, 0]), 0),
    ('2.2 core: helicoid F = 0, G = 1', 1, float([sp.simplify(q) for q in forms([v * sp.cos(u), v * sp.sin(u), u])[1:3]] == [0, 1]), 0),
    ('2.2 example: torus R = 3, r = 1 area 12π² ≈ 118.4', 118.4, surface_area(TORUS(3, 1), (0, 2 * math.pi), (0, 2 * math.pi)), 0.05),
    ('2.2 bench: torus R = 2 matches sphere radius 2 at r = 2/π ≈ 0.637', 0.637, 16 * math.pi / UNIT_TORUS_AREA_R1, 0.0005),
    ('2.3 core: Mercator area scale at 60° is 4', 4, ((mercator_y(math.radians(60) + 1e-6) - mercator_y(math.radians(60) - 1e-6)) / 2e-6) ** 2, 1e-4),
    ('2.3 core: Mercator closed form ln tan(π/4 + φ/2) equals ∫ sec at 70°', math.log(math.tan(math.pi / 4 + math.radians(35))), mercator_y(math.radians(70)), 1e-9),
    ('3.1 core: normal curvature from II/I at 30° equals Euler’s 2cos² + 6sin²', 2 * math.cos(math.radians(30)) ** 2 + 6 * math.sin(math.radians(30)) ** 2, kappa_n_graph(u**2 + 3 * v**2, 30), 1e-9),
    ('3.2 core: torus K = cos u/(r(R + r cos u)) at u = 0.4 (principal curvatures)', math.cos(0.4) / (3 + math.cos(0.4)), np.prod(principal(TORUS(3, 1), {u: 0.4, v: 0.2})), 1e-9),
    ('3.2 core: saddle z = xy has H = 0', 0, np.mean(principal(GRAPH(u * v), {u: 0, v: 0})), 1e-12),
    ('3.2 core: catenoid K < 0 at sample points', 1, float(all(np.prod(principal([sp.cosh(v) * sp.cos(u), sp.cosh(v) * sp.sin(u), v], {u: 0.3, v: s})) < 0 for s in (-1.5, -0.2, 0, 0.7, 2))), 0),
    ('3.2 core: catenoid H = 0', 0, np.mean(principal([sp.cosh(v) * sp.cos(u), sp.cosh(v) * sp.sin(u), v], {u: 0.3, v: 0.8})), 1e-9),
    ('3.3 core: geodesic circle of radius 0.5 on the unit sphere has length 2π sin 0.5 (metric integrated round the parallel)', 2 * math.pi * math.sin(0.5), quad(lambda ph, g=sp.lambdify((u, v), sp.sqrt(forms(SPHERE(1))[2]), 'math'): g(0.5, ph), 0, 2 * math.pi)[0], 1e-9),
    ('3.3 core: C(ρ) ≈ 2πρ − (π/3)Kρ³ (K = 1, ρ = 0.01; error O(ρ⁵))', 2 * math.pi * 0.01 - math.pi / 3 * 0.01**3, 2 * math.pi * math.sin(0.01), 1e-10),
    ('3.3 bench: K = 1 gives 2π sin 1 ≈ 5.287', 5.287, 2 * math.pi * math.sin(1), 0.0005),
    ('3.3 pitfall: rolled sheet of radius 1 has |H| = 1/2', 0.5, abs(np.mean(principal([sp.cos(u), sp.sin(u), v], {u: 0.2, v: 0}))), 1e-9),
    ('3.4 example: along the 60° parallel, half a circle is π/2', math.pi / 2, math.pi * math.cos(math.pi / 3), 1e-12),
    ('3.4 bench: h = 2π√3 ≈ 10.88', 10.88, brentq(lambda h: math.hypot(2 * math.pi, h) - 4 * math.pi, 1, 15), 0.005),
    ('3.4 Clairaut: r cos ψ stays 1 along the integrated cone geodesic', 1, float(abs(CLAIRAUT[1] - 1) < 1e-6 and abs(CLAIRAUT[2] - 1) < 1e-6), 0),
    ('3.5 example: octant is one-eighth of the sphere', 4 * math.pi / 8, OCTANT_AREA, 1e-9),
    ('3.5 core: practical triangles: area by integration equals angle excess (θ₀ = 30°, 60°, 90°, 120°)', 1, float(all(abs(lune_area(c) - (spherical_angle_sum(c) - math.pi)) < 1e-7 for c in (30, 60, 90, 120))), 0),
    ('4.1 example: stereographic image of (0.6, 0, 0.8) is (3, 0), inverse returns the point', 1, float(np.allclose(inv_stereo_N((3, 0)), [0.6, 0, 0.8])), 0),
    ('4.1 core: transition map u/|u|² at (1, 2)', 1, float(np.allclose(stereo_S(inv_stereo_N((1, 2))), np.array([1, 2]) / 5)), 0),
    ('4.1 bench: u = 3 at θ ≈ 53.1°', 53.1, math.degrees(brentq(lambda th: math.cos(th) / (1 - math.sin(th)) - 3, 0.1, 1.5)), 0.05),
    ('4.2 core: rotation field kills x² + y², expansion gives 2(x² + y²)', 1, float(sp.simplify(x_ * sp.diff(x_**2 + y_**2, x_) + y_ * sp.diff(x_**2 + y_**2, y_) - 2 * (x_**2 + y_**2)) == 0), 0),
    ('4.2 bench: level direction at (1, 2) is θ ≈ 153.4°', 153.4, math.degrees(math.atan2(2, -4)), 0.05),
    ('4.3 example: ∮ x dy = π equals ∬ dx∧dy over the disc', math.pi, dblquad(lambda y, x: 1, -1, 1, lambda x: -math.sqrt(1 - x * x), lambda x: math.sqrt(1 - x * x))[0], 1e-7),
    ('4.3 core: wedge of unit vectors at 30° is sin 30°', 0.5, float(np.linalg.det(np.array([[1, math.cos(math.pi / 6)], [0, math.sin(math.pi / 6)]]))), 1e-12),
    ('4.3 concept: 3-forms on a 2-manifold vanish (antisymmetric 3-index arrays in 2D)', 0, independent_components(2, 3, lambda ix: [[(1, ix), (1, (ix[1], ix[0], ix[2]))], [(1, ix), (1, (ix[0], ix[2], ix[1]))]]), 0),
    ('5.1 pitfall: straight segment (0,1)–(1,1) has hyperbolic length 1', 1, quad(lambda x: 1, 0, 1)[0], 1e-12),
    ('5.1 core: arccosh formula agrees with semicircle integral for (0,1)–(2,3)', math.acosh(1 + (4 + 4) / (2 * 3)), hyperbolic_semicircle_length((0, 1), (2, 3)), 1e-7),
    ('5.1 core: half-plane metric has K = −1 (Brioschi with E = G = 1/v²)', -1, float(brioschi(1 / v**2, sp.Integer(0), 1 / v**2).subs({u: 0.3, v: 0.7})), 1e-12),
    ('5.1 bench: e² ≈ 7.39', 7.39, math.e**2, 0.005),
    ('5.2 core: Γ^φ_θφ = cot θ on the sphere', 1, float(sp.simplify(SPH[1][0][1] - sp.cot(th_)) == 0), 0),
    ('5.2 core: only Γ^r_θθ and Γ^θ_rθ are non-zero in polar coordinates', 3, sum(1 for k in range(2) for i in range(2) for j in range(2) if sp.simplify(POLAR[k][i][j]) != 0), 0),
    ('5.2 bench: cap area above colatitude 60° is π', math.pi, 2 * math.pi * (1 - math.cos(math.pi / 3)), 1e-12),
    ('5.2 Foucault at the pole: 360° per day (colatitude → 0)', 360, 360 * math.cos(0), 0),
    ('5.3 example: Ricci has 10 independent components in 4D (symmetric)', 10, independent_components(4, 2, sym_constraints), 0),
    ('5.3 core: Riemann count 1 in 2D', 1, independent_components(2, 4, riemann_constraints), 0),
    ('5.3 core: Riemann count 50 in 5 dimensions (formula n²(n²−1)/12)', 50, independent_components(5, 4, riemann_constraints), 0),
    ('5.3 q1: Schwarzschild radius ≈ 2949 m', 2949, 2 * 1.327e20 / 9e16, 0.5),
    ('practical: ellipse length 9.6884 (complete elliptic integral)', 9.6884, 8 * ellipe(0.75), 0.00005),
]

SOLVE = {
    ('dg-u1-1-1', 0): (1, brentq(lambda x: arclength([t, sp.cosh(t)], 0, x) - 1, 0.1, 2)),
    ('dg-u1-1-2', 0): (1, brentq(lambda x: kappa_three_points([t, t**2], x) - 1, 0.1, 1)),
    ('dg-u1-1-3', 0): (0.5, minimize_scalar(lambda b: -float(HELIX_TAU.subs(HELIX_TORSION_B, b)), bounds=(0.01, 3), method='bounded').x),
    ('dg-u1-1-4', 0): (1, minimize_scalar(lambda w: -w * (2 - w), bounds=(0.1, 1.9), method='bounded').x),
    ('dg-u2-2-1', 0): (0.5, brentq(lambda p, ae=sp.lambdify((u, v), sp.sqrt(forms(SPHERE(1))[0] * forms(SPHERE(1))[2] - forms(SPHERE(1))[1] ** 2), 'math'): ae(p, 0.3) - 0.5, 0.1, 1.5)),
    ('dg-u2-2-2', 0): (surface_area(SPHERE(2), (0, math.pi), (0, 2 * math.pi)), 16 * math.pi / UNIT_TORUS_AREA_R1),
    ('dg-u2-2-3', 0): (2, math.degrees(brentq(lambda p: (mercator_y(p + 1e-6) - mercator_y(p - 1e-6)) / 2e-6 - 2, 0.1, 1.5))),
    ('dg-u3-3-1', 0): (4, brentq(lambda d: kappa_n_graph(u**2 + 3 * v**2, d) - 4, 1, 89)),
    ('dg-u3-3-2', 0): (0, math.degrees(brentq(lambda x: TORUS_K(x), 0.1, 3))),
    ('dg-u3-3-3', 0): (2 * math.pi * math.sin(1), 1),
    ('dg-u3-3-4', 0): (4 * math.pi, brentq(lambda h: math.hypot(2 * math.pi, h) - 4 * math.pi, 1, 15)),
    ('dg-u3-3-5', 0): (270, OCTANT_AREA),
    ('dg-u4-4-1', 0): (3, math.degrees(math.atan2(0.8, 0.6))),
    ('dg-u4-4-2', 0): (0, math.degrees(math.atan2(2, -4))),
    ('dg-u4-4-3', 0): (0.5, math.degrees(math.asin(0.5))),
    ('dg-u5-5-1', 0): (2, brentq(lambda y: quad(lambda s: 1 / s, 1, y)[0] - 2, 1.5, 12)),
    ('dg-u5-5-2', 0): (180, brentq(lambda lat: (360 - transport_turn(90 - lat)) - 180, 5, 80)),
    ('dg-u5-5-3', 0): (20, next(n for n in range(2, 7) if independent_components(n, 4, riemann_constraints) == 20)),
}


# ---------------------------------------------------------------------------
# Sort, match and pick lists that a computation can decide.
# ---------------------------------------------------------------------------
def min_speed(curve, a=-2, b=2):
    d = sp.lambdify(t, sp.sqrt(sum(sp.diff(c, t) ** 2 for c in curve)), 'math')
    return min(d(s) for s in np.linspace(a, b, 4001))


REGULAR = {
    '$(t,t^2)$': [t, t**2], r'$(\cos t,\sin t)$': [sp.cos(t), sp.sin(t)], r'$(\cos t,\sin t,t)$': [sp.cos(t), sp.sin(t), t], '$(t^3,t)$': [t**3, t],
    '$(t^2,t^3)$': [t**2, t**3], '$(t^3,t^3)$': [t**3, t**3], r'$(t-\sin t,1-\cos t)$': [t - sp.sin(t), 1 - sp.cos(t)],
}
CURV_MATCH = {'a straight line': [t, 2 * t], 'a circle of radius 2': [2 * sp.cos(t), 2 * sp.sin(t)], '$y=x^2$ at its vertex': [t, t**2], 'a circle of radius 1/3': [sp.cos(t) / 3, sp.sin(t) / 3]}
TURN_MATCH = {
    'a circle traced anticlockwise': (np.cos, np.sin), 'a circle traced clockwise': (np.cos, lambda s: -np.sin(s)),
    'a figure-eight': (np.sin, lambda s: np.sin(2 * s) / 2), 'a circle traced twice anticlockwise': (lambda s: np.cos(2 * s), lambda s: np.sin(2 * s)),
}
REG_SURF = {
    '$(u,v,u^2+v^2)$ at $(0,0)$': ([u, v, u**2 + v**2], {u: 0, v: 0}), r'$(\cos u,\sin u,v)$ at $(0,0)$': ([sp.cos(u), sp.sin(u), v], {u: 0, v: 0}),
    '$(u,u,v)$ at $(0,0)$': ([u, u, v], {u: 0, v: 0}), 'latitude–longitude on the sphere, at the equator': (SPHERE(1), {u: sp.pi / 2, v: 0}),
    '$(u+v,u+v,0)$ at $(0,0)$': ([u + v, u + v, 0 * u], {u: 0, v: 0}), 'latitude–longitude on the sphere, at the north pole': (SPHERE(1), {u: 0, v: 0}),
    '$(u^2,v,0)$ at $(0,0)$': ([u**2, v, 0 * u], {u: 0, v: 0}),
}
FFF = {
    'the plane in polar coordinates': ([u * sp.cos(v), u * sp.sin(v), 0 * u], r'$dr^2+r^2d\theta^2$', (1, 0, u**2)),
    'the unit sphere': (SPHERE(1), r'$d\varphi^2+\sin^2\varphi\,d\theta^2$', (1, 0, sp.sin(u) ** 2)),
    r'the cylinder $(\cos u,\sin u,v)$': ([sp.cos(u), sp.sin(u), v], '$du^2+dv^2$', (1, 0, 1)),
    r'the helicoid $(v\cos u,v\sin u,u)$': ([v * sp.cos(u), v * sp.sin(u), u], '$(1+v^2)du^2+dv^2$', (1 + v**2, 0, 1)),
}
K_POINTS = {
    'any point of a sphere': (SPHERE(1), {u: 1.0, v: 0.3}), 'any point of an ellipsoid': ([2 * sp.sin(u) * sp.cos(v), sp.sin(u) * sp.sin(v), 3 * sp.cos(u)], {u: 1.0, v: 0.3}),
    'the outer equator of a torus': (TORUS(3, 1), {u: 0, v: 0.2}), '$z=xy$': (GRAPH(u * v), {u: 0, v: 0}), 'the origin on $z=xy$': (GRAPH(u * v), {u: 0, v: 0}),
    'any point of a catenoid': ([sp.cosh(v) * sp.cos(u), sp.cosh(v) * sp.sin(u), v], {u: 0.3, v: 0.5}), 'the inner equator of a torus': (TORUS(3, 1), {u: sp.pi, v: 0.2}),
    'any point of a cylinder': ([sp.cos(u), sp.sin(u), v], {u: 0.3, v: 0}), 'a point of a cone away from its tip': ([v * sp.cos(u), v * sp.sin(u), v], {u: 0.3, v: 1.5}),
    'any point of a plane': ([u, v, 0 * u], {u: 0.3, v: 0.2}),
}


def geodesic_curvature(X, uc, vc, s0=0.37):
    """|tangential part of the acceleration| for the curve (u(s), v(s)) on the surface X, at unit speed."""
    X = sp.Matrix(X)
    c = X.subs({u: uc, v: vc})
    d1 = c.diff(t)
    spd = sp.sqrt(d1.dot(d1))
    T = d1 / spd
    acc = T.diff(t) / spd
    Xu, Xv = X.diff(u).subs({u: uc, v: vc}), X.diff(v).subs({u: uc, v: vc})
    n = Xu.cross(Xv)
    n = n / sp.sqrt(n.dot(n))
    tang = acc - acc.dot(n) * n
    return float(sp.N(sp.sqrt(tang.dot(tang)).subs(t, s0)))


GEOD = {
    'the equator of a sphere': (SPHERE(1), sp.pi / 2 + 0 * t, t), 'a meridian of a sphere': (SPHERE(1), t, sp.Float(0.4) + 0 * t),
    'a helix on a cylinder': ([sp.cos(u), sp.sin(u), v], t, 2 * t), 'a horizontal circle on a cylinder': ([sp.cos(u), sp.sin(u), v], t, 0 * t + 1),
    'a straight line in a plane': ([u, v, 0 * u], t, 3 * t), 'the parallel at latitude 45° on a sphere': (SPHERE(1), sp.pi / 4 + 0 * t, t),
    'a small circle on a sphere': (SPHERE(1), sp.Float(0.3) + 0 * t, t), 'a circle in a plane': ([u, v, 0 * u], sp.cos(t), sp.sin(t)),
}
INDEX = {'a source': (lambda x, y: x, lambda x, y: y), 'a saddle': (lambda x, y: x, lambda x, y: -y), r'a dipole, like $z\mapsto z^2$': (lambda x, y: x * x - y * y, lambda x, y: 2 * x * y), r'a monkey saddle, like $z\mapsto\bar z^2$': (lambda x, y: x * x - y * y, lambda x, y: -2 * x * y)}
CHRIS = {
    r'$\Gamma^r_{\theta\theta}$ in polar coordinates': (POLAR[0][1][1], '$-r$', -r_), r'$\Gamma^\theta_{r\theta}$ in polar coordinates': (POLAR[1][0][1], '$1/r$', 1 / r_),
    r'$\Gamma^\theta_{\phi\phi}$ on the unit sphere': (SPH[0][1][1], r'$-\sin\theta\cos\theta$', -sp.sin(th_) * sp.cos(th_)), r'$\Gamma^\phi_{\theta\phi}$ on the unit sphere': (SPH[1][0][1], r'$\cot\theta$', sp.cot(th_)),
}


def gauss_map_kind(X):
    E, F, G, *_ = forms(X)
    Xm = sp.Matrix(X)
    n = Xm.diff(u).cross(Xm.diff(v))
    n = sp.lambdify((u, v), n / sp.sqrt(n.dot(n)), 'numpy')
    pts = np.array([np.array(n(a, b), dtype=float).flatten() for a in np.linspace(0.2, 2.9, 9) for b in np.linspace(-2.5, 2.5, 9)])
    if np.ptp(pts, axis=0).max() < 1e-9:
        return 'a single point'
    nz = pts[:, 2]
    if np.ptp(nz) < 1e-9:
        return 'a great circle' if abs(nz[0]) < 1e-9 else 'a circle that is not a great circle'
    return 'the whole sphere'


GMAP = {'a plane': [u, v, 0 * u], 'a cylinder': [sp.cos(v), sp.sin(v), u], 'a sphere': SPHERE(1), 'a cone': [u * sp.cos(v), u * sp.sin(v), u]}


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    l = lists[('dg-u1-1-1', 1)]
    for text, binx in l['items']:
        regular = min_speed(REGULAR[text]) > 1e-6
        record('dg-u1-1-1', f'sort {text}', (binx == 0) == regular, f'min speed {min_speed(REGULAR[text]):.3g}')
    for left, right in lists[('dg-u1-1-2', 1)]['pairs']:
        k = kappa_three_points(CURV_MATCH[left], 0)
        record('dg-u1-1-2', f'match {left}', abs(k - float(sp.Rational(right))) < 1e-5, f'κ = {k:.6f}')
    for left, right in lists[('dg-u1-1-4', 1)]['pairs']:
        n = turning_number(*TURN_MATCH[left])
        record('dg-u1-1-4', f'match {left}', round(n) == int(right.replace('−', '-')) and abs(n - round(n)) < 1e-6, f'turning {n:.6f}')
    for text, ok in lists[('dg-u2-2-1', 1)]['options']:
        X, pt = REG_SURF[text]
        Xm = sp.Matrix(X)
        cr = Xm.diff(u).cross(Xm.diff(v)).subs(pt)
        record('dg-u2-2-1', f'pick {text}', ok == (sp.N(cr.norm()) > 1e-12), f'|x_u × x_v| = {float(sp.N(cr.norm())):.3g}')
    for left, right in lists[('dg-u2-2-2', 1)]['pairs']:
        X, want_text, want = FFF[left]
        got = [sp.simplify(q) for q in forms(X)[:3]]
        record('dg-u2-2-2', f'match {left}', right == want_text and all(sp.simplify(g - w) == 0 for g, w in zip(got, want)), f'E, F, G = {got}')
    bins = lists[('dg-u2-2-3', 1)]['bins']
    for text, binx in lists[('dg-u2-2-3', 1)]['items']:
        if text == 'Mollweide':
            eq = all(abs(mollweide_scale_det(p, l0) - 1) < 1e-5 for p in (0.2, 0.6, 1.0) for l0 in (0.3, 1.0))
            conf = False
        else:
            conf, eq = projection_type(PROJECTIONS[text])
        want = 0 if conf else 1 if eq else 2
        record('dg-u2-2-3', f'sort {text}', binx == want and not (conf and eq), f'conformal {conf}, equal-area {eq} → {bins[want]}')
    for left, right in lists[('dg-u3-3-1', 1)]['pairs']:
        kind = gauss_map_kind(GMAP[left])
        record('dg-u3-3-1', f'match {left}', kind == right, kind)
    for text, binx in lists[('dg-u3-3-2', 1)]['items']:
        X, pt = K_POINTS[text]
        K = float(np.prod(principal(X, pt)))
        want = 0 if K > 1e-9 else 1 if K < -1e-9 else 2
        record('dg-u3-3-2', f'sort {text}', binx == want, f'K = {K:.4g}')
    for text, binx in lists[('dg-u3-3-4', 1)]['items']:
        X, uc, vc = GEOD[text]
        kg = geodesic_curvature(X, uc, vc)
        record('dg-u3-3-4', f'sort {text}', (binx == 0) == (kg < 1e-9), f'κ_g = {kg:.3g}')
    for left, right in lists[('dg-u4-4-2', 1)]['pairs']:
        idx = winding_index(*INDEX[left])
        record('dg-u4-4-2', f'match {left}', abs(idx - int(right.replace('−', '-').replace('+', ''))) < 1e-6, f'index {idx:.4f}')
    for left, right in lists[('dg-u5-5-2', 1)]['pairs']:
        val, want_text, want = CHRIS[left]
        record('dg-u5-5-2', f'match {left}', right == want_text and sp.simplify(val - want) == 0, str(val))


def practical_checks(pr):
    exact = 8 * ellipe(0.75)
    record('curve-polygons', 'Simpson length matches the elliptic integral', abs(pr['ellipse'] - exact) < 1e-9, f"{pr['ellipse']:.12f} vs {exact:.12f}")
    for row in pr['polygons']:
        n = row['n']
        P = [(2 * math.cos(2 * math.pi * k / n), math.sin(2 * math.pi * k / n)) for k in range(n + 1)]
        L = sum(math.dist(P[k], P[k + 1]) for k in range(n))
        record('curve-polygons', f'n = {n} polygon length', abs(row['length'] - L) < 1e-12 and L < exact, f'{L:.6f}')
    errs = [exact - r['length'] for r in pr['polygons']]
    record('curve-polygons', 'error ratio for 16 → 32 is about 1/4', 0.24 < errs[3] / errs[2] < 0.26, f'{errs[3] / errs[2]:.4f}')
    for row in pr['triangles']:
        c = row['colat']
        s = spherical_angle_sum(c)
        record('sphere-triangles', f'θ₀ = {c}° angle sum (law of cosines)', abs(row['angleSum'] - s) < 1e-9, f'{s:.6f}')
        p = row['inside'] / pr['points']
        se = 4 * math.pi * math.sqrt(p * (1 - p) / pr['points'])
        record('sphere-triangles', f'θ₀ = {c}° sampled area within 4 SE of the integrated area', abs(row['area'] - lune_area(c)) < 4 * se, f"app {row['area']:.4f} vs {lune_area(c):.4f} (SE {se:.4f})")
    for row in pr['transport']:
        exact_turn = (360 * (1 - math.cos(math.radians(row['colat'])))) % 360
        record('parallel-transport', f"θ₀ = {row['colat']}° turn", abs(row['turn'] - exact_turn) < 1e-5 and abs(row['cap'] - exact_turn) < 1e-9, f"app {row['turn']:.6f} vs {exact_turn:.6f}")
def note_values(notes):
    out = {}
    for n in notes:
        for i, c in enumerate(n.get('checks') or []):
            out[(n['id'], f'c{i}')] = (c['num'], c.get('tol') or 0)
        k = 0
        for q in n.get('qs') or []:
            if q.get('num') is not None:
                out[(n['id'], f'q{k}')] = (q['num'], q.get('tol') or 0)
                k += 1
    return out


def bench_checks(benches):
    # (bench id, round index, independent target, the slider position that solves it)
    solve = SOLVE
    seen = set()
    for b in benches:
        for t in b['tunes']:
            key = (b['id'], t['round'])
            if key not in solve:
                record(b['id'], f"round {t['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = solve[key]
            tol = t['tol']
            record(b['id'], f"round {t['round']} target", abs(t['target'] - target) <= max(1e-9, 0.02 * tol), f"app {t['target']:.6g} vs {target:.6g}")
            # Score at the grid point nearest the true solution, with the game's own scoring rule.
            v, val = min(t['grid'], key=lambda g: abs(g[0] - pos))
            e = abs(val - t['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {t['round']} solvable at {pos:.4g}", score >= 0.9, f"grid {v:.4g} scores {score:.3f}")
            es = abs(t['startValue'] - t['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {t['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in solve:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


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
        ok = abs(num - value) <= max(tol, 1e-9) + 1e-12
        record(topic, f'{slot} {label}', ok, f'app {num} vs {float(value):.6g} (tol {tol})')
    for topic, slot, value, tol, label in SIM:
        num, _ = claimed[(topic, slot)]
        record(topic, f'{slot} {label}', abs(num - value) <= tol * max(1, abs(num)), f'app {num} vs simulated {value:.5g}')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data["benches"])
    list_checks(data["benches"])
    practical_checks(data['practicals'])
    bad = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
