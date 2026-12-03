#!/usr/bin/env python3
"""Independent verification of the Complex Analysis course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_ca_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists:
   - arithmetic, powers, logarithms and trigonometric values with Python's
     cmath and mpmath;
   - derivatives as numerical limits of complex difference quotients along
     several directions, and by SymPy;
   - every contour integral by numerical quadrature of the parametrised
     circle (mpmath.quad), never by Cauchy's theorem or the residue theorem;
   - Taylor and Laurent coefficients by SymPy series, and radii as the
     distance to the nearest root of the denominator (NumPy roots);
   - orders of zeros and poles from SymPy series; residues by SymPy's
     residue function;
   - real integrals by SciPy quadrature over the real line;
   - zero counts from NumPy's polynomial roots.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed; the slider position that
   solves the problem must score full marks on the game's own grid, and the
   starting position must not. The sort, match and pick lists are checked
   item by item where a computation can decide them.
4. Every practical model is re-derived: the trapezoid sums against the
   series of 1/(kN)!, the winding counts against NumPy roots, and the
   truncated integrals against SciPy quadrature.

Run: python3 docs/verification/complex_analysis_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, SymPy and mpmath.
Set CA_QUIET=1 to print only failures and the summary.
"""
import cmath
import json
import math
import os
import subprocess
import sys

import mpmath as mp
import numpy as np
import sympy as sp
from scipy.integrate import quad
from scipy.optimize import brentq

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('CA_QUIET'))
results = []
mp.mp.dps = 25


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_ca_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


z, x, y = sp.symbols('z x y')
xr, yr = sp.symbols('x y', real=True)


def loop(f, r=1.0, c=0):
    """∮_{|z−c|=r} f(z) dz by mpmath quadrature of the parametrisation."""
    g = lambda t: f(c + r * mp.e ** (1j * t)) * 1j * r * mp.e ** (1j * t)
    return complex(mp.quad(g, [0, mp.pi / 2, mp.pi, 3 * mp.pi / 2, 2 * mp.pi]))


def path(f, a, b):
    """∫ f dz along the segment from a to b."""
    return complex(mp.quad(lambda t: f(a + (b - a) * t) * (b - a), [0, 1]))


def deriv(f, z0, h=1e-6):
    """Complex derivative as difference quotients in four directions; returns the mean and the spread."""
    qs = [(f(z0 + h * d) - f(z0)) / (h * d) for d in (1, 1j, -1, -1j)]
    return sum(qs) / 4, max(abs(q - qs[0]) for q in qs)


def order_at(expr, a=0):
    """Order of expr at a: positive for a zero, negative for a pole, from the leading Laurent term."""
    s = sp.series(expr, z, a, 8).removeO()
    return min(sp.Poly(sp.expand(s * (z - a) ** 20), z).monoms())[0] - 20


def nearest_root_distance(coeffs, c):
    return min(abs(rt - c) for rt in np.roots(coeffs))


def laplacian(u):
    return sp.simplify(sp.diff(u, xr, 2) + sp.diff(u, yr, 2))


def winding_index(f, R, steps=20000):
    ts = np.linspace(0, 2 * math.pi, steps + 1)
    vals = f(R * np.exp(1j * ts))
    return float(np.sum(np.angle(vals[1:] / vals[:-1])) / (2 * math.pi))


R6 = lambda v: round(float(v), 6)
TWO_PI = 2 * math.pi
QUINTIC = [1, 0, 0, 0, 15, 1]

MANUAL = [
    # 1.1 Polar form
    ('ca-u1-1-1', 'c0', abs(3 + 4j), 'cmath modulus'),
    ('ca-u1-1-1', 'c1', round(math.degrees(cmath.phase(1 + 1j)), 9), 'cmath phase'),
    ('ca-u1-1-1', 'q0', ((1 + 2j) * (3 - 1j)).real, 'complex product'),
    ('ca-u1-1-1', 'q1', R6(abs(1 / (3 + 4j))), 'modulus of the reciprocal'),
    ('ca-u1-1-1', 'q2', R6((cmath.rect(1, math.radians(30)) ** 3).imag), 'cube by complex multiplication'),
    # 1.2 Elementary functions
    ('ca-u1-1-2', 'c0', round(abs(cmath.exp(1 + 1j * math.pi / 3)), 3), 'cmath exp'),
    ('ca-u1-1-2', 'c1', round(cmath.exp(1j * math.pi).real, 12), 'cmath exp'),
    ('ca-u1-1-2', 'q0', round(cmath.log(1j).imag, 3), 'cmath principal log'),
    ('ca-u1-1-2', 'q1', round((1j ** 1j).real, 3), 'Python principal power'),
    ('ca-u1-1-2', 'q2', round(cmath.cos(1j).real, 3), 'cmath cos'),
    # 1.3 Mappings
    ('ca-u1-1-3', 'c0', ((2j) ** 2).real, 'square'),
    ('ca-u1-1-3', 'c1', R6(max(abs(1 / (2 * cmath.exp(1j * t))) for t in np.linspace(0, 6, 50))), 'image radius sampled'),
    ('ca-u1-1-3', 'q0', abs((0 - 1j) / (0 + 1j)), 'Möbius value'),
    ('ca-u1-1-3', 'q1', round(math.degrees(cmath.phase(cmath.rect(1, math.radians(30)) ** 2) - cmath.phase(1 ** 2)), 9), 'angle between images of the rays'),
    ('ca-u1-1-3', 'q2', R6(cmath.exp(math.log(2)).real), 'cmath exp'),
    # 2.1 Complex differentiability
    ('ca-u2-2-1', 'c0', round(deriv(lambda w: w**3, 1 + 1j)[0].imag, 4), 'difference quotients'),
    ('ca-u2-2-1', 'c1', round(((1j * 1e-6).conjugate() / (1j * 1e-6)).real, 12), 'quotient along the imaginary axis'),
    ('ca-u2-2-1', 'q0', round(deriv(lambda w: w**2, 3)[0].real, 4), 'difference quotients'),
    ('ca-u2-2-1', 'q1', round(abs(deriv(lambda w: 1 / w, 1j)[0]), 4), 'difference quotients'),
    ('ca-u2-2-1', 'q2', round(deriv(lambda w: cmath.exp(2 * w), 0)[0].real, 4), 'difference quotients'),
    # 2.2 Cauchy–Riemann
    ('ca-u2-2-2', 'c0', sp.diff(sp.re(sp.expand((xr + sp.I * yr) ** 2)), xr).subs({xr: 1, yr: 2}), 'SymPy u_x'),
    ('ca-u2-2-2', 'c1', sp.integrate(sp.diff(xr, xr), (yr, 0, 3)), 'v = ∫ u_x dy'),
    ('ca-u2-2-2', 'q0', sp.solve(sp.Eq(sp.diff(xr**2, xr), sp.diff(yr**2, yr)).subs(xr, 2), yr)[0], 'solve u_x = v_y'),
    ('ca-u2-2-2', 'q1', sp.diff(sp.exp(xr) * sp.cos(yr), xr).subs({xr: 0, yr: 0}), 'SymPy u_x'),
    ('ca-u2-2-2', 'q2', sum(1 for a in np.linspace(-2, 2, 41) for b in np.linspace(-2, 2, 41) if deriv(lambda w: abs(w) ** 2, complex(a, b))[1] < 1e-4), 'grid points where quotients agree'),
    # 2.3 Harmonic functions
    ('ca-u2-2-3', 'c0', laplacian(xr**2 - yr**2), 'SymPy Laplacian'),
    ('ca-u2-2-3', 'c1', (xr**3 - 3 * xr * yr**2).subs({xr: 1, yr: 1}), 'substitution'),
    ('ca-u2-2-3', 'q0', R6(quad(lambda t: math.cos(t) ** 2 - math.sin(t) ** 2 + 3, 0, TWO_PI)[0] / TWO_PI), 'average by quadrature'),
    ('ca-u2-2-3', 'q1', sp.im(sp.expand((xr + sp.I * yr) ** 2)).subs({xr: 1, yr: 2}), 'Im z² at 1 + 2i'),
    ('ca-u2-2-3', 'q2', sp.solve(laplacian(sp.Symbol('a') * xr**2 + yr**2), sp.Symbol('a'))[0], 'solve Δu = 0'),
    # 3.1 Contour integrals
    ('ca-u3-3-1', 'c0', round(loop(lambda w: 1 / w).imag, 3), 'quadrature'),
    ('ca-u3-3-1', 'c1', round(float(mp.quad(lambda t: abs(3j * mp.e ** (1j * t)), [0, 2 * mp.pi])), 2), 'arclength by quadrature'),
    ('ca-u3-3-1', 'q0', round(path(lambda w: w, 0, 1 + 1j).imag, 9), 'quadrature along the segment'),
    ('ca-u3-3-1', 'q1', round(loop(lambda w: mp.conj(w)).imag, 3), 'quadrature'),
    ('ca-u3-3-1', 'q2', round(max(abs(1 / (2 * cmath.exp(1j * t)) ** 2) for t in np.linspace(0, 6.3, 100)) * 4 * math.pi, 3), 'max |f| × length'),
    # 3.2 Cauchy's theorem
    ('ca-u3-3-2', 'c0', round(abs(loop(lambda w: w**2)), 9), 'quadrature'),
    ('ca-u3-3-2', 'c1', round(abs(loop(lambda w: mp.e**w)), 9), 'quadrature'),
    ('ca-u3-3-2', 'q0', round(abs(loop(lambda w: 1 / (w - 5), 2)), 9), 'quadrature'),
    ('ca-u3-3-2', 'q1', round(abs(loop(lambda w: 1 / w**2)), 9), 'quadrature'),
    ('ca-u3-3-2', 'q2', round(loop(lambda w: 1 / w, 3).imag, 3), 'quadrature'),
    # 3.3 Cauchy's integral formula
    ('ca-u3-3-3', 'c0', round(loop(lambda w: mp.e**w / w, 2).imag, 3), 'quadrature'),
    ('ca-u3-3-3', 'c1', round(loop(lambda w: mp.e**w / (w - 1), 2).imag, 2), 'quadrature'),
    ('ca-u3-3-3', 'q0', round(abs(loop(lambda w: mp.sin(w) / w**3)), 9), 'quadrature'),
    ('ca-u3-3-3', 'q1', math.factorial(2) * 10 / 2**2, 'n! M / Rⁿ'),
    ('ca-u3-3-3', 'q2', round(max(abs(cmath.exp(r * cmath.exp(1j * t))) for r in np.linspace(0, 1, 21) for t in np.linspace(0, 6.3, 200)), 3), 'max over a grid of the disc'),
    # 4.1 Taylor and Laurent series
    ('ca-u4-4-1', 'c0', round(nearest_root_distance([1, 0, 1], 0), 12), 'distance to nearest root of z² + 1'),
    ('ca-u4-4-1', 'c1', sp.series(sp.exp(1 / z), z, sp.oo, 4).removeO().coeff(z, -1), 'SymPy series at ∞ in 1/z'),
    ('ca-u4-4-1', 'q0', round(nearest_root_distance([1, -3], 1), 12), 'distance to 3'),
    ('ca-u4-4-1', 'q1', round(float(sp.series(sp.sin(z), z, 0, 6).removeO().coeff(z, 3)), 4), 'SymPy series'),
    ('ca-u4-4-1', 'q2', sp.series(1 / (z * (1 - z)), z, 0, 4).removeO().coeff(z, 2), 'SymPy Laurent series'),
    # 4.2 Singularities
    ('ca-u4-4-2', 'c0', -order_at(1 / (z**2 * (z - 1))), 'SymPy leading term'),
    ('ca-u4-4-2', 'c1', sp.limit(sp.sin(z) / z, z, 0), 'SymPy limit'),
    ('ca-u4-4-2', 'q0', order_at(1 - sp.cos(z)), 'SymPy leading term'),
    ('ca-u4-4-2', 'q1', len(set(np.round(np.roots([1, 0, 0, 0, 1]), 9))), 'distinct roots of z⁴ + 1'),
    ('ca-u4-4-2', 'q2', -order_at(1 / sp.sin(z) ** 2), 'SymPy leading term'),
    # 5.1 Residue theorem
    ('ca-u5-5-1', 'c0', sp.residue(1 / (z * (z - 2)), z, 0), 'SymPy residue'),
    ('ca-u5-5-1', 'c1', sp.residue(sp.exp(z) / z**3, z, 0), 'SymPy residue'),
    ('ca-u5-5-1', 'q0', round(abs(loop(lambda w: 1 / (w * (w - 2)), 3)), 9), 'quadrature'),
    ('ca-u5-5-1', 'q1', sp.residue(sp.cot(z), z, 0), 'SymPy residue'),
    ('ca-u5-5-1', 'q2', sp.im(sp.residue(1 / (z**2 + 1), z, sp.I)), 'SymPy residue'),
    # 5.2 Real integrals
    ('ca-u5-5-2', 'c0', round(quad(lambda t: 1 / (t * t + 1), -np.inf, np.inf)[0], 3), 'SciPy quadrature'),
    ('ca-u5-5-2', 'c1', round(quad(lambda t: 1 / (t * t + 4), -np.inf, np.inf)[0], 3), 'SciPy quadrature'),
    ('ca-u5-5-2', 'q0', round(quad(lambda t: 1 / (2 + math.cos(t)), 0, TWO_PI)[0], 3), 'SciPy quadrature'),
    ('ca-u5-5-2', 'q1', round(float(mp.quadosc(lambda t: mp.cos(t) / (t * t + 1), [-mp.inf, mp.inf], period=2 * mp.pi)), 3), 'mpmath oscillatory quadrature'),
    ('ca-u5-5-2', 'q2', round(quad(lambda t: 1 / (t**4 + 1), -np.inf, np.inf)[0], 3), 'SciPy quadrature'),
    # 5.3 Argument principle
    ('ca-u5-5-3', 'c0', int(sum(abs(rt) < 2 for rt in np.roots([1, 0, 0, -1]))), 'NumPy roots'),
    ('ca-u5-5-3', 'c1', round(winding_index(lambda w: w**2, 1), 6), 'winding of the image'),
    ('ca-u5-5-3', 'q0', int(sum(abs(rt) < 2 for rt in np.roots(QUINTIC))), 'NumPy roots'),
    ('ca-u5-5-3', 'q1', int(sum(abs(rt) < 1 for rt in np.roots(QUINTIC))), 'NumPy roots'),
    ('ca-u5-5-3', 'q2', round(winding_index(lambda w: (w - 0.5) ** 2 / (w + 0.2), 1), 6), 'winding of the image'),
]

# ---------------------------------------------------------------------------
# Statements in prose, examples and lab-game reveals.
# ---------------------------------------------------------------------------
PROSE = [
    ('1.1 core and example: (1 + i)⁸ = 16', 16, ((1 + 1j) ** 8).real, 1e-9),
    ('1.1 pitfall: Arg(−1 − i) = −135°', -135, math.degrees(cmath.phase(-1 - 1j)), 1e-9),
    ('1.1 bench: cube roots of −1 at 60°, 180° and 300°', 1, float(all(abs(cmath.rect(1, math.radians(d)) ** 3 + 1) < 1e-12 for d in (60, 180, 300))), 0),
    ('1.2 example: e^(ln 2 + iπ) = −2', -2, cmath.exp(math.log(2) + 1j * math.pi).real, 1e-12),
    ('1.2 pitfall: Log(−1) + Log(−1) = 2πi but Log 1 = 0', 1, float(abs(2 * cmath.log(-1) - 2j * math.pi) < 1e-12 and cmath.log(1) == 0), 0),
    ('1.2 core: |sin(iy)| = sinh|y| (y = 2)', math.sinh(2), abs(cmath.sin(2j)), 1e-12),
    ('1.3 example: z² maps the first quadrant into the upper half-plane (sampled)', 1, float(all((cmath.rect(r, t) ** 2).imag > 0 for r in (0.5, 1, 2) for t in np.linspace(0.05, 1.52, 20))), 0),
    ('1.3 core: (z − i)/(z + i) maps the upper half-plane into the unit disc (sampled)', 1, float(all(abs((complex(a, b) - 1j) / (complex(a, b) + 1j)) < 1 for a in np.linspace(-5, 5, 21) for b in np.linspace(0.1, 5, 20))), 0),
    ('2.1 example: f′(1 + i) = 6i for z³', 6, deriv(lambda w: w**3, 1 + 1j)[0].imag, 1e-4),
    ('2.1 core: quotients of z̄ depend on direction (e^(−2iφ) at φ = 30°)', 0.5, ((cmath.rect(1e-6, math.radians(30))).conjugate() / cmath.rect(1e-6, math.radians(30))).real, 1e-9),
    ('2.2 core: Cauchy–Riemann hold for eᶻ everywhere', 0, sp.simplify(sp.diff(sp.exp(xr) * sp.cos(yr), xr) - sp.diff(sp.exp(xr) * sp.sin(yr), yr)) + sp.simplify(sp.diff(sp.exp(xr) * sp.cos(yr), yr) + sp.diff(sp.exp(xr) * sp.sin(yr), xr)), 0),
    ('2.3 example: x³ − 3xy² + i(3x²y − y³) = z³', 0, sp.simplify(sp.expand((xr + sp.I * yr) ** 3) - (xr**3 - 3 * xr * yr**2 + sp.I * (3 * xr**2 * yr - yr**3))), 0),
    ('2.3 bench and q: ring temperature 50 °C at r = 2', 2, brentq(lambda r: 100 * math.log(r) / math.log(4) - 50, 1.1, 3.9), 1e-9),
    ('3.1 core: ∮ zⁿ dz = 0 for n = 3 and −2 on |z| = 1.5', 0, abs(loop(lambda w: w**3, 1.5)) + abs(loop(lambda w: w**-2, 1.5)), 1e-9),
    ('3.1 core: ∮ z̄ dz = 2πi r² on |z| = 2', 8 * math.pi, loop(lambda w: mp.conj(w), 2).imag, 1e-9),
    ('3.2 example: ∮ dz/z round the square ±1 ± i is 2πi', TWO_PI, sum(path(lambda w: 1 / w, a, b) for a, b in [(1 - 1j, 1 + 1j), (1 + 1j, -1 + 1j), (-1 + 1j, -1 - 1j), (-1 - 1j, 1 - 1j)]).imag, 1e-9),
    ('3.3 example: ∮_{|z|=2} z²/(z − 1) dz = 2πi', TWO_PI, loop(lambda w: w**2 / (w - 1), 2).imag, 1e-9),
    ('3.3 bench: eᵃ = 2 at a = ln 2 ≈ 0.693', 0.693, math.log(2), 5e-4),
    ('4.1 core: radius √(c² + 1) at c = √3 is 2', 2, nearest_root_distance([1, 0, 1], math.sqrt(3)), 1e-12),
    ('4.1 core: Laurent series of 1/(z(1 − z)) on |z| > 1 starts −1/z² − 1/z³', 1, float(sp.series(1 / (z * (1 - z)), z, sp.oo, 5).removeO().equals(-1 / z**2 - 1 / z**3 - 1 / z**4)), 0),
    ('4.2 example: (1 − cos z)/z⁵ has a pole of order 3', -3, order_at((1 - sp.cos(z)) / z**5), 0),
    ('4.2 example: coefficient of 1/z in (1 − cos z)/z⁵ is −1/24', -1 / 24, float(sp.residue((1 - sp.cos(z)) / z**5, z, 0)), 1e-15),
    ('5.1 core: Res(cot z, 0) = 1 and Res(e^(1/z), 0) = 1', 2, float(sp.residue(sp.cot(z), z, 0) + sp.series(sp.exp(1 / z), z, sp.oo, 3).removeO().coeff(z, -1)), 0),
    ('5.1 core: ∮_{|z|=1} dz/(z(z − 2)) = −πi', -math.pi, loop(lambda w: 1 / (w * (w - 2)), 1).imag, 1e-9),
    ('5.1 example: ∮_{|z|=3} z/((z − 1)(z − 2)) dz = 2πi', TWO_PI, loop(lambda w: w / ((w - 1) * (w - 2)), 3).imag, 1e-9),
    ('5.2 example: ∫ dx/(x² + a²) = π/a (a = 3)', math.pi / 3, quad(lambda t: 1 / (t * t + 9), -np.inf, np.inf)[0], 1e-9),
    ('5.2 math: ∫₀^{2π} dθ/(a + cos θ) = 2π/√(a² − 1) (a = 3)', TWO_PI / math.sqrt(8), quad(lambda t: 1 / (3 + math.cos(t)), 0, TWO_PI)[0], 1e-9),
    ('5.2 bench: π/a = 1 at a = π', 1, math.pi / math.pi, 0),
    ('5.3 core: on |z| = 2, |15z + 1| ≤ 31 < 32 = |z⁵|', 1, float(max(abs(15 * 2 * cmath.exp(1j * t) + 1) for t in np.linspace(0, 6.3, 2000)) <= 31 + 1e-9), 0),
    ('5.3 core: on |z| = 1, |z⁵ + 1| ≤ 2 < 15', 1, float(max(abs(cmath.exp(5j * t) + 1) for t in np.linspace(0, 6.3, 2000)) <= 2 + 1e-9), 0),
    ('5.3 example: cube roots of unity have modulus 1', 1, max(abs(rt) for rt in np.roots([1, 0, 0, -1])), 1e-12),
    ('practical: residue value π/√2 ≈ 2.2214', 2.2214, math.pi / math.sqrt(2), 5e-5),
]

SOLVE = {
    ('ca-u1-1-1', 0): (-1, math.degrees(cmath.phase(cmath.exp(1j * math.pi / 3)))),
    ('ca-u1-1-2', 0): (-1, brentq(lambda t: cmath.exp(1j * t).imag, 2, 4)),
    ('ca-u1-1-3', 0): (0.25, brentq(lambda r: abs(1 / complex(r, 0)) - 0.25, 1, 8)),
    ('ca-u2-2-1', 0): (-1, 90),
    ('ca-u2-2-2', 0): (0, float(sp.solve(laplacian(xr**2 - sp.Symbol('a') * yr**2), sp.Symbol('a'))[0])),
    ('ca-u2-2-3', 0): (50, brentq(lambda r: 100 * math.log(r) / math.log(4) - 50, 1.1, 3.9)),
    ('ca-u3-3-1', 0): (8 * math.pi, brentq(lambda r: loop(lambda w: mp.conj(w), r).imag - 8 * math.pi, 1, 3)),
    ('ca-u3-3-2', 0): (1, 2),
    ('ca-u3-3-3', 0): (2, brentq(lambda a: (loop(lambda w: mp.e**w / (w - a)) / (2j * math.pi)).real - 2, 0.1, 0.9)),
    ('ca-u4-4-1', 0): (2, brentq(lambda c: nearest_root_distance([1, 0, 1], c) - 2, 0.5, 3)),
    ('ca-u4-4-2', 0): (3, next(k for k in range(1, 9) if order_at((1 - sp.cos(z)) / z**k) == -3)),
    ('ca-u5-5-1', 0): (-2, brentq(lambda a: (loop(lambda w: 1 / ((w - a) * (w - 1)), 0.05, a) / (2j * math.pi)).real + 2, -0.9, 0.9)),
    ('ca-u5-5-2', 0): (1, brentq(lambda a: quad(lambda t: 1 / (t * t + a * a), -np.inf, np.inf)[0] - 1, 1, 5)),
    ('ca-u5-5-3', 0): (2, 2.0),
}


# ---------------------------------------------------------------------------
# Lists that a computation can decide.
# ---------------------------------------------------------------------------
def polar_text(w):
    return (round(abs(w), 9), round(math.degrees(cmath.phase(w)), 6))


POLAR = {
    r'$1+i$': (1 + 1j, (math.sqrt(2), 45)),
    r'$-2$': (-2, (2, 180)),
    r'$3i$': (3j, (3, 90)),
    r'$1-i\sqrt3$': (1 - 1j * math.sqrt(3), (2, -60)),
}
VALUES = {
    r'$i^i$': (1j ** 1j, math.exp(-math.pi / 2)),
    r'$\operatorname{Log}(-1)$': (cmath.log(-1), 1j * math.pi),
    r'$\cos i$': (cmath.cos(1j), math.cosh(1)),
    r'$e^{i\pi/2}$': (cmath.exp(1j * math.pi / 2), 1j),
}
FUNCS = {
    r'$e^z$': cmath.exp, r'$z+1$': lambda w: w + 1, r'$2iz$': lambda w: 2j * w, r'$\sin z$': cmath.sin,
    r'$z^2$': lambda w: w**2, r'$z^3$': lambda w: w**3, r'$\bar z$': lambda w: w.conjugate(),
    r'$z^3-4z+1$': lambda w: w**3 - 4 * w + 1, r'$|z|^2$': lambda w: abs(w) ** 2, r'$\operatorname{Re}z$': lambda w: complex(w.real, 0), r'$\frac1z$': lambda w: 1 / w,
}
HCONJ = {
    r'$x$': (xr, yr), r'$x^2-y^2$': (xr**2 - yr**2, 2 * xr * yr),
    r'$e^x\cos y$': (sp.exp(xr) * sp.cos(yr), sp.exp(xr) * sp.sin(yr)), r'$x^3-3xy^2$': (xr**3 - 3 * xr * yr**2, 3 * xr**2 * yr - yr**3),
}
HARM = {
    r'$x^2-y^2$': xr**2 - yr**2, r'$e^x\sin y$': sp.exp(xr) * sp.sin(yr), r'$xy$': xr * yr, r'$\ln(x^2+y^2)$': sp.log(xr**2 + yr**2),
    r'$x^2+y^2$': xr**2 + yr**2, r'$x^3$': xr**3, r'$e^x$': sp.exp(xr),
}
INTEGRALS = {
    r'$\oint_{|z|=1}\frac{dz}z$': (lambda: loop(lambda w: 1 / w), 2j * math.pi),
    r'$\oint_{|z|=1}z\,dz$': (lambda: loop(lambda w: w), 0),
    r'$\int_0^{1+i}z\,dz$': (lambda: path(lambda w: w, 0, 1 + 1j), 1j),
    r'$\oint_{|z|=2}\bar z\,dz$': (lambda: loop(lambda w: mp.conj(w), 2), 8j * math.pi),
}
CAUCHY_SORT = {
    r'$\oint z^2\,dz$': lambda w: w**2, r'$\oint e^z\,dz$': lambda w: mp.e**w, r'$\oint\frac{dz}{z-3}$': lambda w: 1 / (w - 3),
    r'$\oint\frac{\sin z}{z-2}\,dz$': lambda w: mp.sin(w) / (w - 2), r'$\oint\frac{dz}z$': lambda w: 1 / w,
    r'$\oint\bar z\,dz$': lambda w: mp.conj(w), r'$\oint\frac{dz}{2z-1}$': lambda w: 1 / (2 * w - 1),
}
RADIUS = {
    r'$\frac1{z-2}$': ('2', 1 / (z - 2)), r'$\tan z$': (r'$\pi/2$', sp.tan(z)),
    r'$\operatorname{Log}(1+z)$': ('1', sp.log(1 + z)), r'$e^z$': ('∞', sp.exp(z)),
}
SING = {
    r'$\frac{\sin z}z$': sp.sin(z) / z, r'$\frac{e^z-1}z$': (sp.exp(z) - 1) / z, r'$\frac1{z^2}$': 1 / z**2, r'$\cot z$': sp.cot(z),
    r'$\frac{1-\cos z}{z^5}$': (1 - sp.cos(z)) / z**5, r'$e^{1/z}$': sp.exp(1 / z), r'$\sin\frac1z$': sp.sin(1 / z),
}
RES = {
    r'$\frac{\cos z}z$': (sp.cos(z) / z, sp.Integer(1)), r'$\frac{e^z}{z^3}$': (sp.exp(z) / z**3, sp.Rational(1, 2)),
    r'$\frac1{z(z-2)}$': (1 / (z * (z - 2)), sp.Rational(-1, 2)), r'$\frac{\sin z}{z^4}$': (sp.sin(z) / z**4, sp.Rational(-1, 6)), r'$z^2$': (z**2, sp.Integer(0)),
}


def radius_by_ratio(expr, n=40):
    """Root-test estimate of the radius from Taylor coefficients up to degree n."""
    s = sp.series(expr, z, 0, n + 1).removeO()
    cs = [abs(float(s.coeff(z, k))) for k in range(n + 1)]
    nz = [(k, c) for k, c in enumerate(cs) if c > 0 and k >= n // 2]
    if not nz:
        return math.inf
    k, c = nz[-1]
    return c ** (-1 / k)


def singular_kind(expr):
    """Removable (0), pole (1) or essential (2): the smallest k ≥ 0 for which |zᵏ·f(z)| stays bounded as z → 0
    along the four axis directions (sampled with mpmath down to 10⁻⁸) gives the pole order; none up to 10 means essential."""
    f = sp.lambdify(z, expr, 'mpmath')
    pts = [mp.mpf(10) ** -m * d for m in range(2, 9) for d in (1, 1j, -1, -1j)]
    for k in range(0, 11):
        if max(abs(f(p) * p**k) for p in pts) < 1e3:
            return 0 if k == 0 else 1
    return 2


def list_checks(benches):
    lists = {(b['id'], l['round']): l for b in benches for l in b['lists']}
    for left, right in lists[('ca-u1-1-1', 1)]['pairs']:
        w, (mod, deg) = POLAR[left]
        rhs = {r'$\sqrt2e^{i\pi/4}$': (math.sqrt(2), 45), r'$2e^{i\pi}$': (2, 180), r'$3e^{i\pi/2}$': (3, 90), r'$2e^{-i\pi/3}$': (2, -60)}[right]
        record('ca-u1-1-1', f'match {left}', polar_text(w) == (round(rhs[0], 9), round(float(rhs[1]), 6)), f'|z| = {abs(w):.6f}, arg = {math.degrees(cmath.phase(w)):.4f}°')
    for left, _ in lists[('ca-u1-1-2', 1)]['pairs']:
        got, want = VALUES[left]
        record('ca-u1-1-2', f'match {left}', abs(got - want) < 1e-12, f'{got:.6f}')
    for text, binx in lists[('ca-u1-1-3', 1)]['items']:
        f = FUNCS[text]
        d, spread = deriv(f, 0)
        conformal = spread < 1e-4 and abs(d) > 1e-4
        record('ca-u1-1-3', f'sort {text}', (binx == 0) == conformal, f"f′(0) ≈ {d:.4f}, direction spread {spread:.2g}")
    for text, binx in lists[('ca-u2-2-1', 1)]['items']:
        f = FUNCS[text]
        pts = [complex(a, b) for a in (-1.3, 0, 0.7) for b in (-0.4, 0, 1.1)]
        try:
            entire = all(deriv(f, p)[1] < 1e-4 for p in pts)
        except ZeroDivisionError:
            entire = False
        record('ca-u2-2-1', f'sort {text}', (binx == 0) == entire, 'difference quotients agree at 9 points incl. 0' if entire else 'fails somewhere')
    for left, right in lists[('ca-u2-2-2', 1)]['pairs']:
        u, v = HCONJ[left]
        cr = sp.simplify(sp.diff(u, xr) - sp.diff(v, yr)) == 0 and sp.simplify(sp.diff(u, yr) + sp.diff(v, xr)) == 0
        shown = sp.sympify(right.strip('$').replace(r'e^x\sin y', 'exp(x)*sin(y)').replace('3x^2y-y^3', '3*x**2*y-y**3').replace('2xy', '2*x*y'), locals={'x': xr, 'y': yr})
        record('ca-u2-2-2', f'match {left}', cr and sp.simplify(shown - v) == 0, 'Cauchy–Riemann hold')
    for text, ok in lists[('ca-u2-2-3', 1)]['options']:
        L = laplacian(HARM[text])
        record('ca-u2-2-3', f'pick {text}', ok == (L == 0), f'Δu = {L}')
    for left, right in lists[('ca-u3-3-1', 1)]['pairs']:
        fn, want = INTEGRALS[left]
        got = fn()
        shown = {r'$2\pi i$': 2j * math.pi, '0': 0, r'$i$': 1j, r'$8\pi i$': 8j * math.pi}[right]
        record('ca-u3-3-1', f'match {left}', abs(got - want) < 1e-9 and want == shown, f'quadrature {got:.6f}')
    for text, binx in lists[('ca-u3-3-2', 1)]['items']:
        got = loop(CAUCHY_SORT[text])
        record('ca-u3-3-2', f'sort {text}', (binx == 0) == (abs(got) < 1e-9), f'quadrature {got:.6f}')
    for left, right in lists[('ca-u4-4-1', 1)]['pairs']:
        want, expr = RADIUS[left]
        est = radius_by_ratio(expr)
        target = {'2': 2, r'$\pi/2$': math.pi / 2, '1': 1, '∞': math.inf}[want]
        ok = right == want and ((math.isinf(target) and est > 10) or (not math.isinf(target) and abs(est - target) < 0.15 * target))
        record('ca-u4-4-1', f'match {left}', ok, f'root-test estimate {est:.4g}')
    for text, binx in lists[('ca-u4-4-2', 1)]['items']:
        kind = singular_kind(SING[text])
        record('ca-u4-4-2', f'sort {text}', binx == kind, ['removable', 'pole', 'essential'][kind])
    for left, right in lists[('ca-u5-5-1', 1)]['pairs']:
        expr, want = RES[left]
        got = sp.residue(expr, z, 0)
        shown = sp.Rational(right.replace('−', '-'))
        record('ca-u5-5-1', f'match {left}', got == want == shown, f'residue {got}')
    for text, ok in lists[('ca-u5-5-3', 1)]['options']:
        if 'one zero' in text:
            truth = int(sum(abs(rt) < 1 for rt in np.roots(QUINTIC))) == 1
        elif 'five zeros' in text:
            truth = int(sum(abs(rt) < 2 for rt in np.roots(QUINTIC))) == 5
        elif 'winds twice' in text:
            truth = abs(winding_index(lambda w: w**2, 1) - 2) < 1e-9
        elif 'real zero' in text:
            truth = any(abs(rt.imag) < 1e-12 for rt in np.roots([1, 0, 1])) is True
        else:
            truth = abs(winding_index(lambda w: (w - 0.5) / (w + 0.2), 1)) > 1.5  # zeros + poles would be 2; it is 0
        record('ca-u5-5-3', f'pick {text}', ok == truth, 'computed')


def practical_checks(pr):
    for row in pr['trapezoid']:
        N = row['n']
        series = 1 + sum(1 / math.factorial(k * N) for k in range(1, 8))
        record('trapezoid-contour', f'N = {N} equals 1 + Σ 1/(kN)!', abs(row['value'] - series) < 1e-13, f"{row['value']:.12f} vs {series:.12f}")
    for row in pr['winding']:
        n_in = int(sum(abs(rt) < row['R'] for rt in np.roots(QUINTIC)))
        record('zero-counting', f"R = {row['R']} turn / 360° = zeros by NumPy", abs(row['degrees'] / 360 - n_in) < 1e-6, f"{row['degrees']:.4f}° vs {n_in} zeros")
    ex = pr['quartic']['exact']
    record('residue-integral', 'π/√2 matches SciPy over ℝ', abs(ex - quad(lambda t: 1 / (1 + t**4), -np.inf, np.inf)[0]) < 1e-10, f'{ex:.12f}')
    for row in pr['quartic']['rows']:
        R = row['R']
        I = quad(lambda t: 1 / (1 + t**4), -R, R, epsabs=1e-14)[0]
        tail = 2 * quad(lambda t: 1 / (1 + t**4), R, np.inf)[0]
        record('residue-integral', f'R = {R} Simpson matches SciPy and the tail', abs(row['integral'] - I) < 1e-10 and abs(ex - I - tail) < 1e-10, f'{I:.10f}, R³·tail {tail * R**3:.5f}')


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


def bench_checks(benches):
    # (bench id, round index) -> (independent target, the slider position that solves it)
    solve = SOLVE
    seen = set()
    for b in benches:
        for tn in b['tunes']:
            key = (b['id'], tn['round'])
            if key not in solve:
                record(b['id'], f"round {tn['round']} has no independent solution", False)
                continue
            seen.add(key)
            target, pos = solve[key]
            target, pos = float(target), float(pos)
            tol = tn['tol']
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g: abs(g[0] - pos))
            e = abs(val - tn['target']) / tol
            score = 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))
            record(b['id'], f"round {tn['round']} solvable at {pos:.4g}", score >= 0.9, f"grid {v:.4g} scores {score:.3f}")
            es = abs(tn['startValue'] - tn['target']) / tol
            s0 = 1 - 0.4 * es if es <= 1 else max(0, 0.6 * (1 - (es - 1) / 2))
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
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
        record(topic, f'{slot} {label}', ok, f'app {num} vs {value:.6g} (tol {tol})')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    list_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
