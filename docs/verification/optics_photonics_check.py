#!/usr/bin/env python3
"""Independent verification of the Optics & Photonics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_opt_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 85 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - refraction from Fermat's principle (minimising travel time), not Snell;
   - imaging and instruments with ray-transfer (ABCD) matrices;
   - intensities as time averages of the field (quad), and interference by
     summing complex phasors from exact source positions;
   - thin films and coatings from the characteristic-matrix (transfer-matrix)
     reflectance, maximised or minimised numerically;
   - Fabry–Pérot spacing and finesse measured on the Airy transmission curve;
   - single-slit patterns from the Fraunhofer integral (quad), the Airy
     radius from the first zero of J₁;
   - Fresnel coefficients by solving the boundary conditions as a linear
     system, Brewster's angle as the root of r_p;
   - polarisers and wave plates with Jones matrices, unpolarised light as an
     average over polarisation angle;
   - cavity stability from the round-trip ABCD matrix, Gaussian beams from
     the complex beam parameter q;
   - fibre acceptance and modal delay from ray geometry at the critical angle;
   - gain by integrating dI/dz = gI with solve_ivp.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Sort, match, pick and order items are decided by
   computation where possible; the rest are checked against a
   classification written out here and counted separately.
4. Every practical model is rebuilt in Python and compared value by value:
   the Huygens two-slit sum, the grating doublet, and the seeded Malus fit.

Run: python3 docs/verification/optics_photonics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set OPT_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import re
import subprocess
import sys
import warnings

import numpy as np
from scipy import integrate, optimize, special

warnings.simplefilter('ignore', integrate.IntegrationWarning)  # near-zero lobes of the slit integral
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('OPT_QUIET'))
results = []
reasoned = []

C = 2.998e8
EPS0 = 8.854e-12
MU0 = 1 / (EPS0 * C * C)
H = 6.626e-34
E = 1.602e-19
KEV = 8.617e-5


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail='by classification, not computed'):
    reasoned.append(label)
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_opt_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-13, maxiter=500)


def quad(f, a, b, **kw):
    return integrate.quad(f, a, b, limit=400, epsabs=0, epsrel=1e-11, **kw)[0]


def argmax(f, lo, hi):
    return optimize.minimize_scalar(lambda x: -f(x), bounds=(lo, hi), method='bounded', options={'xatol': 1e-12}).x


def argmin(f, lo, hi):
    return optimize.minimize_scalar(f, bounds=(lo, hi), method='bounded', options={'xatol': 1e-12}).x


deg, rad = math.degrees, math.radians

# ------------------------------------------------------------ geometric optics


def fermat_refraction(theta1_deg, n1, n2):
    """Refraction angle from the least-time path between (−tanθ₁, 1) above and a point far below."""
    t = rad(theta1_deg)
    A = (-math.tan(t), 1.0)
    # aim for a point B such that the path through the origin is the least-time one: scan B along a line 1 below
    def crossing(xb):
        T = lambda x: n1 * math.hypot(x - A[0], A[1]) + n2 * math.hypot(xb - x, 1.0)
        return argmin(T, min(A[0], xb) - 5, max(A[0], xb) + 5)
    xb = root(lambda xb: crossing(xb), -50, 50)  # choose B so that the least-time crossing is at x = 0
    return deg(math.atan2(xb, 1.0))


def critical_angle(n1, n2):
    """Smallest incidence for which no least-time refracted path exists: root of sin θ₂ → 1."""
    return deg(root(lambda t: n1 * math.sin(t) - n2, 1e-9, math.pi / 2))


def apparent_depth(depth, n):
    # trace a nearly vertical ray from the object and extend the refracted ray back
    t2 = 1e-6
    t1 = math.asin(math.sin(t2) / n)
    x = depth * math.tan(t1)
    return x / math.tan(t2)


def lens(f):
    return np.array([[1, 0], [-1 / f, 1]], float)


def space(d):
    return np.array([[1, d], [0, 1]], float)


def surface(n1, n2, R):
    return np.array([[1, 0], [-(n2 - n1) / (n2 * R), n1 / n2]], float)


def image_distance(f, do):
    # B element of space(di)·lens·space(do) must vanish
    return root(lambda di: (space(di) @ lens(f) @ space(do))[0, 1], 1e-6, 1e6) if do > f else root(lambda di: (space(di) @ lens(f) @ space(do))[0, 1], -1e6, -1e-6)


def magnification(f, do):
    di = image_distance(f, do)
    return (space(di) @ lens(f) @ space(do))[0, 0]


def lensmaker(n, R1, R2):
    M = surface(n, 1, R2) @ surface(1, n, R1)
    return -1 / M[1, 0]


def mirror_image(R, do):
    # a concave mirror acts as a lens of f = R/2 in the unfolded system
    f = R / 2
    di = root(lambda d: (space(d) @ lens(f) @ space(do))[0, 1], -1e6, -1e-6) if do < f else image_distance(f, do)
    return di, (space(di) @ lens(f) @ space(do))[0, 0]


def angular_mag_afocal(fo, fe):
    M = lens(fe) @ space(fo + fe) @ lens(fo)
    return M[1, 1]  # output angle per input angle for a parallel input bundle


def magnifier(f, near=25.0):
    # object at the focal point: output angle h/f against h/25 at the near point
    return near / f


def microscope(fo, fe, L, near=25.0):
    do = 1 / (1 / fo - 1 / (fo + L))  # object placed so the image is L beyond the objective's focus
    m_o = magnification(fo, do)
    return m_o * magnifier(fe, near)


# ------------------------------------------------------------ waves

def E0_of(I):
    # I = time average of c ε₀ E₀² cos²(ωt) over one period
    avg = quad(lambda t: math.cos(2 * math.pi * t) ** 2, 0, 1)
    return math.sqrt(I / (C * EPS0 * avg))


def phasor_sum(amps, phases):
    z = sum(a * np.exp(1j * p) for a, p in zip(amps, phases))
    return abs(z)


def two_wave_I(phi_deg):
    return phasor_sum([1, 1], [0, rad(phi_deg)]) ** 2


def coherence_length(lam, dlam):
    # ℓ_c = c/Δν with Δν the frequency spread of λ ± Δλ/2
    dnu = C / (lam - dlam / 2) - C / (lam + dlam / 2)
    return C / dnu


def two_slit_I(lam, d, L, y):
    r1 = math.hypot(L, y - d / 2)
    r2 = math.hypot(L, y + d / 2)
    return abs(np.exp(2j * math.pi * r1 / lam) + np.exp(2j * math.pi * r2 / lam)) ** 2


def two_slit_spacing(lam, d, L):
    guess = lam * L / d
    y1 = argmax(lambda y: two_slit_I(lam, d, L, y), 0.5 * guess, 1.5 * guess)
    return y1


def film_R(n_film, t, lam, n_in=1.0, n_sub=1.0):
    """Normal-incidence reflectance of a single film by the characteristic matrix."""
    delta = 2 * math.pi * n_film * t / lam
    M = np.array([[math.cos(delta), 1j * math.sin(delta) / n_film], [1j * n_film * math.sin(delta), math.cos(delta)]])
    B, Cc = M @ np.array([1, n_sub])
    r = (n_in * B - Cc) / (n_in * B + Cc)
    return abs(r) ** 2


def fp_T(nu, L, R):
    delta = 4 * math.pi * nu * L / C
    F = 4 * R / (1 - R) ** 2
    return 1 / (1 + F * math.sin(delta / 2) ** 2)


def fp_fsr(L, R):
    # successive maxima of T found numerically near the m-th and (m+1)-th orders
    m = 1000
    a = argmax(lambda nu: fp_T(nu, L, R), (m - 0.4) * C / (2 * L), (m + 0.4) * C / (2 * L))
    b = argmax(lambda nu: fp_T(nu, L, R), (m + 0.6) * C / (2 * L), (m + 1.4) * C / (2 * L))
    return b - a, a


def fp_finesse(L, R):
    fsr, nu0 = fp_fsr(L, R)
    half = root(lambda nu: fp_T(nu, L, R) - 0.5, nu0, nu0 + 0.5 * fsr)
    return fsr / (2 * (half - nu0))


# ------------------------------------------------------------ diffraction

def slit_I(a, lam, s):
    # Fraunhofer amplitude ∫ e^{ikxs} dx over the slit, real and imaginary parts by quad
    k = 2 * math.pi / lam
    re = quad(lambda x: math.cos(k * x * s), -a / 2, a / 2)
    im = quad(lambda x: math.sin(k * x * s), -a / 2, a / 2)
    return (re * re + im * im) / a ** 2


AIRY = optimize.brentq(special.j1, 3, 4.5) / math.pi  # 1.2197 …


def grating_I(N, d, lam, s):
    z = np.exp(2j * math.pi * d * s / lam * np.arange(N)).sum()
    return abs(z) ** 2 / N ** 2


# ------------------------------------------------------------ polarisation

def polariser(t_deg):
    t = rad(t_deg)
    return np.array([[math.cos(t) ** 2, math.cos(t) * math.sin(t)], [math.cos(t) * math.sin(t), math.sin(t) ** 2]])


def through(chain, unpolarised=True, start_deg=0.0):
    def out(a):
        v = np.array([math.cos(a), math.sin(a)], complex)
        for M in chain:
            v = M @ v
        return float(np.vdot(v, v).real)
    if unpolarised:
        return quad(out, 0, 2 * math.pi) / (2 * math.pi)
    return out(rad(start_deg))


def fresnel(n1, n2, ti_deg):
    """Solve the tangential boundary conditions for (r, t) in s and p; returns R_s, R_p."""
    ti = rad(ti_deg)
    tt = math.asin(n1 * math.sin(ti) / n2)
    ci, ct = math.cos(ti), math.cos(tt)
    # s: E tangential continuous: 1 + r = t ; H tangential: n1 ci (1 − r) = n2 ct t
    rs, _ = np.linalg.solve(np.array([[1, -1], [n1 * ci, n2 * ct]]), np.array([-1, n1 * ci]))
    # p: E tangential: ci (1 − r) = ct t ; H tangential: n1 (1 + r) = n2 t
    rp, _ = np.linalg.solve(np.array([[ci, ct], [n1, -n2]]), np.array([ci, -n1]))
    return rs * rs, rp * rp, rs, rp


def retarder(waves, axis_deg=0.0):
    t = rad(axis_deg)
    Rm = np.array([[math.cos(t), -math.sin(t)], [math.sin(t), math.cos(t)]])
    W = np.diag([1, np.exp(1j * 2 * math.pi * waves)])
    return Rm @ W @ Rm.T


def pol_state(v):
    """Ellipticity (|S3|/S0), handedness sign and orientation (degrees) of a Jones vector."""
    ex, ey = v
    S0 = abs(ex) ** 2 + abs(ey) ** 2
    S1 = abs(ex) ** 2 - abs(ey) ** 2
    S2 = 2 * (ex * np.conj(ey)).real
    S3 = -2 * (ex * np.conj(ey)).imag
    return abs(S3) / S0, np.sign(round(S3 / S0, 9)), deg(0.5 * math.atan2(S2, S1))


# ------------------------------------------------------------ lasers and fibres

def photon_ev(lam_nm):
    return H * C / (lam_nm * 1e-9) / E


def gain_factor(g, L):
    sol = integrate.solve_ivp(lambda z, I: g * I, (0, L), [1.0], rtol=1e-12, atol=1e-14)
    return sol.y[0, -1]


def mode_spacing(L):
    # resonances where the round-trip phase 4πνL/c is a multiple of 2π
    m = 10 ** 6
    n1 = root(lambda nu: math.sin(2 * math.pi * nu * L / C), (m - 0.3) * C / (2 * L), (m + 0.3) * C / (2 * L))
    n2 = root(lambda nu: math.sin(2 * math.pi * nu * L / C), (m + 0.7) * C / (2 * L), (m + 1.3) * C / (2 * L))
    return n2 - n1


def round_trip(R1, R2, L):
    m1 = np.array([[1, 0], [-2 / R1 if R1 else 0, 1]])
    m2 = np.array([[1, 0], [-2 / R2 if R2 else 0, 1]])
    return m1 @ space(L) @ m2 @ space(L)


def g1g2_abcd(R1, R2, L):
    M = round_trip(R1, R2, L)
    return (np.trace(M) + 2) / 4  # (A + D + 2)/4 = g₁g₂ for a two-mirror cavity


def gauss_w(w0, lam, z):
    q = z + 1j * math.pi * w0 ** 2 / lam
    return math.sqrt(-lam / (math.pi * (1 / q).imag))


def fibre_acceptance(n1, n2):
    tc = math.asin(n2 / n1)  # critical angle at the core–cladding wall
    inside = math.pi / 2 - tc  # steepest guided ray to the axis
    return deg(math.asin(n1 * math.sin(inside)))  # refracted out into air


def modal_spread(n1, n2, L):
    tc = math.asin(n2 / n1)
    slow = L / math.sin(tc) * n1 / C  # zig-zag path at the critical angle
    fast = L * n1 / C
    return slow - fast


HC = H * C / E * 1e9  # eV nm, from the constants


# ------------------------------------------------------------ numeric answers

MANUAL = [
    ('opt-u1-1-1', 'c0', round(fermat_refraction(30, 1, 1.33), 2), 'least-time path, air → water'),
    ('opt-u1-1-1', 'c1', round(critical_angle(1.5, 1), 2), 'root of n₁ sin θ = n₂'),
    ('opt-u1-1-1', 'q0', round(2.998 / 1.5, 3), 'c/n'),
    ('opt-u1-1-1', 'q1', round(critical_angle(1.33, 1), 2), 'root of n₁ sin θ = n₂'),
    ('opt-u1-1-1', 'q2', round(apparent_depth(2, 1.33), 3), 'traced near-vertical ray'),
    ('opt-u1-1-2', 'c0', image_distance(10, 30), 'ABCD: B = 0'),
    ('opt-u1-1-2', 'c1', magnification(10, 30), 'ABCD: A element'),
    ('opt-u1-1-2', 'q0', lensmaker(1.5, 20, -20), 'two refracting surfaces as matrices'),
    ('opt-u1-1-2', 'q1', mirror_image(40, 10)[1], 'unfolded mirror, ABCD'),
    ('opt-u1-1-2', 'q2', -(lens(0.25)[1, 0]), 'C element of the lens matrix'),
    ('opt-u1-1-3', 'c0', magnifier(5), 'object at the focal point'),
    ('opt-u1-1-3', 'c1', abs(angular_mag_afocal(100, 2.5)), 'afocal ABCD'),
    ('opt-u1-1-3', 'q0', abs(microscope(0.4, 2.5, 16)), 'objective image by ABCD, eyepiece as magnifier'),
    ('opt-u1-1-3', 'q1', 100 + 2.5, 'afocal spacing (D element zero)'),
    ('opt-u1-1-3', 'q2', 1 / 0.25 - 1 / 1.0, 'vergence of 25 cm object to −100 cm image'),
    ('opt-u2-2-1', 'c0', round(E0_of(1000)), 'time average of the field'),
    ('opt-u2-2-1', 'c1', 600 / 1.5, 'λ/n'),
    ('opt-u2-2-1', 'q0', round(E0_of(1000) / C * 1e6, 3), 'B₀ = E₀/c from the averaged field'),
    ('opt-u2-2-1', 'q1', round(C / 500e-9 / 1e14, 3), 'c/λ'),
    ('opt-u2-2-1', 'q2', round(1000 / C * 1e6, 3), 'I/c'),
    ('opt-u2-2-2', 'c0', round(two_wave_I(60), 3), 'phasor sum'),
    ('opt-u2-2-2', 'c1', round(coherence_length(600e-9, 0.1e-9) * 1e3, 2), 'c/Δν'),
    ('opt-u2-2-2', 'q0', phasor_sum([3, 4], [0, math.pi / 2]), 'phasor sum'),
    ('opt-u2-2-2', 'q1', round(two_wave_I(90), 3), 'phasor sum'),
    ('opt-u2-2-2', 'q2', round(coherence_length(550e-9, 30e-9) * 1e6, 2), 'c/Δν'),
    ('opt-u3-3-1', 'c0', round(two_slit_spacing(600e-9, 0.2e-3, 1) * 1e3, 3), 'first maximum of the exact two-source pattern'),
    ('opt-u3-3-1', 'c1', round(deg(argmax(lambda t: two_slit_I(500e-9, 10e-6, 1.0, math.tan(t)), 0.09, 0.11)), 2), 'second maximum of the exact two-source pattern'),
    ('opt-u3-3-1', 'q0', round(root(lambda lam: two_slit_spacing(lam, 0.25e-3, 1) - 2.5e-3, 300e-9, 900e-9) * 1e9, 1), 'λ solved on the exact pattern'),
    ('opt-u3-3-1', 'q1', max(m for m in range(10) if m * 600e-9 <= 2e-6), 'largest m with sin θ ≤ 1'),
    ('opt-u3-3-1', 'q2', round(two_slit_I(600e-9, 0.2e-3, 1, 0.75e-3) / two_slit_I(600e-9, 0.2e-3, 1, 0), 3), 'exact two-source intensity at a quarter spacing'),
    ('opt-u3-3-2', 'c0', round(argmin(lambda t: film_R(1.38, t, 550e-9, 1, 1.5), 50e-9, 150e-9) * 1e9, 1), 'minimum of transfer-matrix reflectance'),
    ('opt-u3-3-2', 'c1', round(argmax(lambda l: film_R(1.33, 100e-9, l), 380e-9, 800e-9) * 1e9), 'maximum of transfer-matrix reflectance'),
    ('opt-u3-3-2', 'q0', round(argmin(lambda t: film_R(1.33, t, 600e-9), 150e-9, 300e-9) * 1e9, 1), 'first non-zero reflectance minimum'),
    ('opt-u3-3-2', 'q1', round(argmax(lambda l: film_R(1.45, 300e-9, l, 1, 1.33), 400e-9, 700e-9) * 1e9), 'maximum of transfer-matrix reflectance'),
    ('opt-u3-3-2', 'q2', round(600e-9 / (2 * math.atan(0.05e-3 / 0.1)) * 1e3, 3), 'λ/(2θ) with θ from the wedge geometry'),
    ('opt-u3-3-3', 'c0', math.floor(2 * 0.1e-3 / 632.8e-9), 'whole cycles of the round-trip phase'),
    ('opt-u3-3-3', 'c1', round(fp_fsr(0.015, 0.9)[0] / 1e9, 3), 'spacing of Airy transmission maxima'),
    ('opt-u3-3-3', 'q0', round(2 * 0.29e-3 / 1000 * 1e9, 1), 'λ = 2Δd/N'),
    ('opt-u3-3-3', 'q1', round(fp_finesse(0.015, 0.95), 1), 'FSR over FWHM measured on the Airy curve'),
    ('opt-u3-3-3', 'q2', round(2 * 0.05 * 2.93e-4 / 632.8e-9, 1), 'round-trip optical path change in waves'),
    ('opt-u4-4-1', 'c0', round(2 * 2 * math.tan(math.asin(argmin(lambda s: slit_I(0.1e-3, 600e-9, s), 0.004, 0.008))) * 1e3, 2), 'first zero of the Fraunhofer integral'),
    ('opt-u4-4-1', 'c1', round(AIRY * 550e-9 / 5e-3 * 1e6, 1), 'first zero of J₁'),
    ('opt-u4-4-1', 'q0', round(slit_I(1, 1, argmax(lambda s: slit_I(1, 1, s), 1.2, 1.8)), 4), 'maximum of the Fraunhofer integral'),
    ('opt-u4-4-1', 'q1', round(deg(AIRY * 500e-9 / 2.4) * 3600, 4), 'first zero of J₁'),
    ('opt-u4-4-1', 'q2', round(1.5 / (AIRY * 550e-9 / 5e-3) / 1000, 2), 'first zero of J₁'),
    ('opt-u4-4-2', 'c0', round(deg(math.asin(argmax(lambda s: grating_I(50, 1e-3 / 600, 500e-9, s), 0.29, 0.31))), 2), 'peak of the 50-slit sum'),
    ('opt-u4-4-2', 'c1', round(589.3 / 0.6), 'λ/Δλ'),
    ('opt-u4-4-2', 'q0', max(m for m in range(10) if m * 500e-9 <= 1e-3 / 600), 'largest m with sin θ ≤ 1'),
    ('opt-u4-4-2', 'q1', round(root(lambda lam: argmax(lambda s: grating_I(50, 1e-6, lam, s), lam / 1e-6 - 0.01, lam / 1e-6 + 0.01) - 0.5, 450e-9, 550e-9) * 1e9, 1), 'λ whose 50-slit peak sits at sin 30°'),
    ('opt-u4-4-2', 'q2', round(deg(math.asin(argmax(lambda s: grating_I(4000, 1e-3 / 600, 589.6e-9, s), 0.7073, 0.7078))) - deg(math.asin(argmax(lambda s: grating_I(4000, 1e-3 / 600, 589.0e-9, s), 0.7066, 0.7070))), 3), 'peaks of the 4000-slit sum'),
    ('opt-u5-5-1', 'c0', 100 * through([polariser(0), polariser(30)]), 'Jones, averaged over input polarisation'),
    ('opt-u5-5-1', 'c1', deg(root(lambda t: through([polariser(deg(t))], False) - 0.25, 0.1, 1.5)), 'root with Jones matrices'),
    ('opt-u5-5-1', 'q0', round(through([polariser(0), polariser(45), polariser(90)]), 3), 'Jones, averaged'),
    ('opt-u5-5-1', 'q1', round(through([polariser(9 * k) for k in range(1, 11)], False), 4), 'Jones chain of ten polarisers'),
    ('opt-u5-5-1', 'q2', round(through([polariser(70)], False), 4), 'Jones'),
    ('opt-u5-5-2', 'c0', round(deg(root(lambda t: fresnel(1, 1.5, deg(t))[3], 0.5, 1.4)), 2), 'root of R_p from the boundary conditions'),
    ('opt-u5-5-2', 'c1', round(fresnel(1, 1.5, 0)[0], 3), 'boundary conditions at normal incidence'),
    ('opt-u5-5-2', 'q0', round(deg(root(lambda t: fresnel(1, 1.33, deg(t))[3], 0.5, 1.4)), 2), 'root of R_p'),
    ('opt-u5-5-2', 'q1', round(fresnel(1, 1.5, 45)[0], 4), 'boundary conditions at 45°'),
    ('opt-u5-5-2', 'q2', round((1 - fresnel(1, 1.5, 0)[0]) * (1 - fresnel(1.5, 1, 0)[0]), 4), 'two surfaces'),
    ('opt-u5-5-3', 'c0', round(root(lambda d: 0.0092 * d / 633e-9 - 0.25, 1e-6, 1e-4) * 1e6, 2), 'quarter-wave retardance'),
    ('opt-u5-5-3', 'c1', round(abs(pol_state(retarder(0.5, 20) @ np.array([1, 0]))[2]), 2), 'Jones half-wave plate'),
    ('opt-u5-5-3', 'q0', round(root(lambda d: 0.172 * d / 589e-9 - 0.5, 1e-7, 1e-5) * 1e6, 3), 'half-wave retardance'),
    ('opt-u5-5-3', 'q1', round(0.0092 * 1e-3 / 633e-9, 2), 'retardance in waves'),
    ('opt-u5-5-3', 'q2', round(float(np.vdot(*(2 * [polariser(45) @ retarder(0.25, 0) @ np.array([math.sqrt(0.5), math.sqrt(0.5)])])).real), 3), 'Jones: quarter-wave then polariser'),
    ('opt-u6-6-1', 'c0', round(photon_ev(632.8), 3), 'hc/λ'),
    ('opt-u6-6-1', 'c1', round(-photon_ev(632.8) / (KEV * 300) / math.log(10), 1), 'log₁₀ of the Boltzmann ratio'),
    ('opt-u6-6-1', 'q0', round(1e-3 / (photon_ev(632.8) * E) / 1e15, 2), 'P/(hν)'),
    ('opt-u6-6-1', 'q1', round(root(lambda T: math.exp(-photon_ev(632.8) / (KEV * T)) - 0.1, 1000, 50000)), 'root of the Boltzmann ratio'),
    ('opt-u6-6-1', 'q2', round(gain_factor(5.0, 0.2), 3), 'dI/dz = gI integrated (g = 5 m⁻¹)'),
    ('opt-u6-6-2', 'c0', round(mode_spacing(0.3) / 1e6, 1), 'successive round-trip resonances'),
    ('opt-u6-6-2', 'c1', round(root(lambda z: gauss_w(0.5e-3, 633e-9, z) - math.sqrt(2) * 0.5e-3, 0.01, 10), 3), 'z where w = √2 w₀ from q'),
    ('opt-u6-6-2', 'q0', round(1.5e9 / mode_spacing(0.3), 2), 'gain width over resonance spacing'),
    ('opt-u6-6-2', 'q1', round(gauss_w(0.5e-3, 633e-9, 1e5) / 1e5 * 1e3, 3), 'far-field w/z from q'),
    ('opt-u6-6-2', 'q2', round(g1g2_abcd(2, 2, 1), 3), 'round-trip ABCD trace'),
    ('opt-u7-7-1', 'c0', round(math.sin(rad(fibre_acceptance(1.48, 1.46))), 4), 'ray geometry at the critical angle'),
    ('opt-u7-7-1', 'c1', round(fibre_acceptance(1.48, 1.46), 2), 'ray geometry at the critical angle'),
    ('opt-u7-7-1', 'q0', round(1.0 * 10 ** (-0.2 * 50 / 10), 3), 'decibel budget'),
    ('opt-u7-7-1', 'q1', round(2 * math.pi * 4.1e-6 / 1550e-9 * 0.12, 3), 'V-number'),
    ('opt-u7-7-1', 'q2', round(modal_spread(1.48, 1.46, 1000) * 1e9, 1), 'critical zig-zag path against the axis'),
    ('opt-u7-7-2', 'c0', round(HC / 1.42), 'hc/E_g'),
    ('opt-u7-7-2', 'c1', round(0.8 * E / (H * C / 850e-9), 3), 'ηe/(hν)'),
    ('opt-u7-7-2', 'q0', round(0.9 * E / (H * C / 1550e-9) * 10, 2), 'ηe/(hν) × P'),
    ('opt-u7-7-2', 'q1', round(HC / 1.12), 'hc/E_g'),
    ('opt-u7-7-2', 'q2', round((5e-3 / (H * C / 470e-9)) / (0.02 / E), 4), 'photons per electron'),
]

# ------------------------------------------------------------ prose statements

PROSE = [
    ('1.1 glass carries light at about 2.0 × 10⁸ m/s', 2.0, 2.998 / 1.5, 0.005),
    ('1.1 30° in air enters water at about 22.1°', 22.1, fermat_refraction(30, 1, 1.33), 0.05),
    ('1.1 water-to-air critical angle about 48.8°', 48.8, critical_angle(1.33, 1), 0.05),
    ('1.1 diamond critical angle about 24.4°', 24.4, critical_angle(2.42, 1), 0.05),
    ('1.1 a 2 m pool looks about 1.5 m deep', 1.5, apparent_depth(2, 1.33), 0.01),
    ('1.2 f = 20 cm for the symmetric lens', 20, lensmaker(1.5, 20, -20), 1e-9),
    ('1.2 mirror example: d_i = −20 cm', -20, mirror_image(40, 10)[0], 1e-6),
    ('1.2 +2 D and +3 D in contact act as f = 20 cm', 20, 100 / -(lens(1 / 3) @ lens(1 / 2))[1, 0], 1e-9),
    ('1.2 transfer option: same size at 2f = 30 cm', -1, magnification(15, 30), 1e-9),
    ('1.3 microscope example M = −400', -400, microscope(0.4, 2.5, 16), 1e-6),
    ('1.3 transfer option: f_o = 0.8 cm gives 200×', 200, abs(microscope(0.8, 2.5, 16)), 1e-6),
    ('2.1 sunlight B₀ about 2.9 μT', 2.9, E0_of(1000) / C * 1e6, 0.01),
    ('2.1 sunlight pressure about 3.3 μPa', 3.3, 1000 / C * 1e6, 0.05),
    ('2.1 500 nm is about 6.0 × 10¹⁴ Hz', 6.0, C / 500e-9 / 1e14, 0.01),
    ('2.1 reflecting sail at 1361 W/m²: about 9 μN/m²', 9, 2 * 1361 / C * 1e6, 0.1),
    ('2.2 φ = 90° gives 2I₀', 2, two_wave_I(90), 1e-9),
    ('2.2 He–Ne coherence: hundreds of metres (about 400 m)', 400, coherence_length(633e-9, 1e-15), 1),
    ('2.2 sodium coherence about 17 mm', 17, coherence_length(589e-9, 0.02e-9) * 1e3, 0.5),
    ('2.2 LED coherence about 10 μm', 10, coherence_length(550e-9, 30e-9) * 1e6, 0.1),
    ('2.2 sunlight coherence about 1 μm (550 nm, 300 nm)', 1, coherence_length(550e-9, 300e-9) * 1e6, 0.1),
    ('2.2 average of a two-wave pattern is 2I₀', 2, quad(lambda p: two_wave_I(p), 0, 360) / 360, 1e-9),
    ('3.2 oil example: 580 nm is the visible maximum', 580, argmax(lambda l: film_R(1.45, 300e-9, l, 1, 1.33), 400e-9, 700e-9) * 1e9, 0.5),
    ('3.2 very thin soap film is dark (R < 1 % of its maximum at t = 2 nm)', 0, film_R(1.33, 2e-9, 600e-9) / film_R(1.33, 112.78e-9, 600e-9), 0.01),
    ('3.3 FSR about 10.0 GHz for 1.5 cm', 10.0, fp_fsr(0.015, 0.9)[0] / 1e9, 0.01),
    ('3.3 transfer option: R = 0.5 gives peaks about 2.3 GHz wide at 10 GHz FSR', 2.3, fp_fsr(0.015, 0.5)[0] / fp_finesse(0.015, 0.5) / 1e9, 0.05),
    ('4.1 first side maximum about 4.7 %', 0.047, slit_I(1, 1, argmax(lambda s: slit_I(1, 1, s), 1.2, 1.8)), 0.0005),
    ('4.1 Rayleigh factor 1.22 (first zero of J₁ over π)', 1.22, AIRY, 0.0005),
    ('4.1 eye limit about 134 μrad', 134, AIRY * 550e-9 / 5e-3 * 1e6, 0.5),
    ('4.1 headlights merge beyond about 11 km', 11.2, 1.5 / (AIRY * 550e-9 / 5e-3) / 1000, 0.05),
    ('4.2 600 lines/mm: 500 nm at about 17.5°', 17.5, deg(math.asin(0.3)), 0.05),
    ('4.2 example: at least 983 lines in first order', 983, math.ceil(589.3 / 0.6), 0),
    ('4.2 example: 492 lines in second order', 492, math.ceil(589.3 / 0.6 / 2), 0),
    ('5.1 cos² 30° = three quarters', 0.75, through([polariser(30)], False), 1e-9),
    ('5.1 at 70° about 11.7 %', 0.117, through([polariser(70)], False), 0.0005),
    ('5.1 many small steps lose nothing (1000 steps pass over 99.7 %)', 1.0, through([polariser(0.09 * k) for k in range(1, 1001)], False), 0.003),
    ('5.1 unpolarised through one polariser is half', 0.5, through([polariser(0)]), 1e-9),
    ('5.2 water reflects about 2 %', 0.02, fresnel(1, 1.33, 0)[0], 0.001),
    ('5.2 diamond reflects about 17 %', 0.17, fresnel(1, 2.42, 0)[0], 0.005),
    ('5.2 air to glass Brewster 56.3°', 56.3, deg(root(lambda t: fresnel(1, 1.5, deg(t))[3], 0.5, 1.4)), 0.05),
    ('5.2 reflected and refracted rays perpendicular at θ_B', 90, deg(math.atan(1.5)) + deg(math.asin(math.sin(math.atan(1.5)) / 1.5)), 1e-9),
    ('5.2 example: θ_t ≈ 28.1°', 28.1, deg(math.asin(math.sin(rad(45)) / 1.5)), 0.05),
    ('5.2 example: r_s ≈ −0.303', 0.303, math.sqrt(fresnel(1, 1.5, 45)[0]), 0.0005),
    ('5.3 three-quarter wave gives circular light (ellipticity 1)', 1, pol_state(retarder(0.75, 0) @ np.array([math.sqrt(0.5), math.sqrt(0.5)]))[0], 1e-9),
    ('5.3 transfer: half-wave at 15° turns vertical by 30°', 30, abs(abs(pol_state(retarder(0.5, 15) @ np.array([0, 1]))[2]) - 90), 1e-6),
    ('6.1 1 mW HeNe: 3.14 × 10⁻¹⁹ J per photon', 3.14, photon_ev(632.8) * E * 1e19, 0.005),
    ('6.1 N₂/N₁ = 0.1 near 9900 K', 9900, root(lambda T: math.exp(-photon_ev(632.8) / (KEV * T)) - 0.1, 1000, 50000), 50),
    ('6.1 four-level option: e^(−0.2/kT) ≈ 4 × 10⁻⁴ at 300 K', 4e-4, math.exp(-0.2 / (KEV * 300)), 0.5e-4),
    ('6.2 30 cm: modes about 500 MHz apart', 500, mode_spacing(0.3) / 1e6, 0.5),
    ('6.2 two 1 m mirrors 2.5 m apart: g₁g₂ = 2.25', 2.25, g1g2_abcd(1, 1, 2.5), 1e-9),
    ('6.2 radius about 4.1 mm at 10 m', 4.1, gauss_w(0.5e-3, 633e-9, 10) * 1e3, 0.05),
    ('6.2 transfer option: best waist about 1.4 mm for 10 m', 1.4, argmin(lambda w: gauss_w(w, 633e-9, 10), 1e-4, 1e-2) * 1e3, 0.05),
    ('7.1 about 68 ns per km', 68, modal_spread(1.48, 1.46, 1000) * 1e9, 0.5),
    ('7.1 V ≈ 1.99 at 1550 nm; about 3.6 at 850 nm', 3.6, 2 * math.pi * 4.1e-6 / 850e-9 * 0.12, 0.05),
    ('7.1 20 dB is a factor 100', 100, 10 ** (20 / 10), 1e-9),
    ('7.2 red LED at 650 nm needs about 1.91 eV', 1.91, HC / 650, 0.005),
    ('7.2 wall-plug about 8 % (5 mW from 3 V × 20 mA)', 0.08, 5e-3 / (3 * 0.02), 0.005),
    ('7.2 470 nm photon about 2.64 eV', 2.64, HC / 470, 0.005),
    ('7.2 1310 nm photons about 0.95 eV', 0.95, HC / 1310, 0.005),
    ('7.2 InGaAs responsivity about 1.125 A/W at 1550 nm', 1.125, 0.9 * E / (H * C / 1550e-9), 0.0005),
    ('bench 1.1 reveal: θ₁ ≈ 39.34°', 39.34, root(lambda t: fermat_refraction(t, 1, 1.5) - 25, 30, 50), 0.005),
    ('bench 1.2 reveal: d_o ≈ 13.33 cm', 13.33, root(lambda d: image_distance(10, d) - 40, 11, 30), 0.005),
    ('bench 2.1 reveal: about 1327.2 W/m²', 1327.2, root(lambda I: E0_of(I) - 1000, 100, 3000), 0.05),
    ('bench 3.1 reveal: d ≈ 0.4748 mm', 0.4748, root(lambda d: two_slit_spacing(633e-9, d, 1.5) - 2e-3, 0.1e-3, 1e-3) * 1e3, 0.0001),
    ('bench 3.2 reveal: t ≈ 112.8 nm', 112.8, argmax(lambda t: film_R(1.33, t, 600e-9), 50e-9, 170e-9) * 1e9, 0.05),
    ('bench 3.3 reveal: 158.2 μm', 158.2, 500 * 0.6328 / 2, 1e-9),
    ('bench 4.1 reveal: a ≈ 36.27 μm', 36.27, root(lambda a: argmin(lambda s: slit_I(a, 633e-9, s), 0.012, 0.024) - math.sin(rad(1)), 30e-6, 45e-6) * 1e6, 0.005),
    ('bench 4.2 reveal: about 650.2 lines/mm', 650.2, math.sin(rad(25)) / 650e-6, 0.05),
    ('bench 5.1 reveal: θ ≈ 56.79°', 56.79, deg(root(lambda t: through([polariser(deg(t))], False) - 0.3, 0.5, 1.5)), 0.005),
    ('bench 5.2 reveal: n ≈ 1.732', 1.732, root(lambda n: deg(root(lambda t: fresnel(1, n, deg(t))[3], 0.5, 1.5)) - 60, 1.2, 2.5), 0.0005),
    ('bench 5.3 reveal: about 28.91 μm', 28.91, root(lambda d: 0.0092 * d / 532e-9 - 0.5, 1e-6, 1e-4) * 1e6, 0.005),
    ('bench 6.1 reveal: about 532.2 nm', 532.2, root(lambda l: photon_ev(l) - 2.33, 300, 900), 0.05),
    ('bench 6.2 reveal: L ≈ 0.2929 m', 0.2929, root(lambda L: g1g2_abcd(1, 1, L) - 0.5, 0.01, 0.9), 0.00005),
    ('bench 7.1 reveal: a ≈ 4.179 μm', 4.179, 2.405 * 1.31 / (2 * math.pi * 0.12), 0.0005),
    ('bench 7.2 reveal: about 1.908 eV', 1.908, HC / 650, 0.0005),
]

# ------------------------------------------------------------ lab-game sliders

SOLVE = {
    ('opt-u1-1-1', 0): (25, root(lambda t: fermat_refraction(t, 1, 1.5) - 25, 30, 50)),
    ('opt-u1-1-2', 0): (40, root(lambda d: image_distance(10, d) - 40, 11, 30)),
    ('opt-u1-1-3', 0): (60, root(lambda f: abs(angular_mag_afocal(120, f)) - 60, 0.5, 10)),
    ('opt-u2-2-1', 0): (1000, root(lambda I: E0_of(I) - 1000, 100, 3000)),
    ('opt-u2-2-2', 0): (1, root(lambda p: two_wave_I(p) - 1, 90, 180)),
    ('opt-u3-3-1', 0): (2, root(lambda d: two_slit_spacing(633e-9, d * 1e-3, 1.5) * 1e3 - 2, 0.1, 1)),
    ('opt-u3-3-2', 0): (600, argmax(lambda t: film_R(1.33, t, 600e-9), 50e-9, 170e-9) * 1e9),
    ('opt-u3-3-3', 0): (500, 500 * 0.6328 / 2),
    ('opt-u4-4-1', 0): (1, root(lambda a: argmin(lambda s: slit_I(a, 633e-9, s), 0.012, 0.024) - math.sin(rad(1)), 30e-6, 45e-6) * 1e6),
    ('opt-u4-4-2', 0): (25, root(lambda N: deg(math.asin(argmax(lambda s: grating_I(40, 1e-3 / N, 650e-9, s), 0.38, 0.47))) - 25, 550, 750)),
    ('opt-u5-5-1', 0): (0.3, deg(root(lambda t: through([polariser(deg(t))], False) - 0.3, 0.5, 1.5))),
    ('opt-u5-5-2', 0): (60, root(lambda n: deg(root(lambda t: fresnel(1, n, deg(t))[3], 0.5, 1.5)) - 60, 1.2, 2.5)),
    ('opt-u5-5-3', 0): (0.5, root(lambda d: 0.0092 * d / 532e-9 - 0.5, 1e-6, 1e-4) * 1e6),
    ('opt-u6-6-1', 0): (2.33, root(lambda l: photon_ev(l) - 2.33, 300, 900)),
    ('opt-u6-6-2', 0): (0.5, root(lambda L: g1g2_abcd(1, 1, L) - 0.5, 0.01, 0.9)),
    ('opt-u7-7-1', 0): (2.405, root(lambda a: 2 * math.pi * a / 1.31 * 0.12 - 2.405, 1, 10)),
    ('opt-u7-7-2', 0): (650, root(lambda g: H * C / (g * E) * 1e9 - 650, 0.5, 4)),
}


def score(e):
    return 1 - 0.4 * e if e <= 1 else max(0, 0.6 * (1 - (e - 1) / 2))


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
            record(b['id'], f"round {tn['round']} target", abs(tn['target'] - target) <= max(1e-9, 0.02 * tol), f"app {tn['target']:.6g} vs {target:.6g}")
            v, val = min(tn['grid'], key=lambda g_: abs(g_[0] - pos))
            s = score(abs(val - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} solvable at {pos:.6g}", s >= 0.9, f"grid {v:.6g} scores {s:.3f}")
            s0 = score(abs(tn['startValue'] - tn['target']) / tol)
            record(b['id'], f"round {tn['round']} start does not win", s0 < 0.9, f"start scores {s0:.3f}")
    for key in SOLVE:
        if key not in seen:
            record(key[0], f'round {key[1]} expected a slider', False)


# ------------------------------------------------------------ lab-game lists

def nums(s):
    s = s.replace('−', '-')
    return [float(x) for x in re.findall(r'-?\d+(?:\.\d+)?', s)]


def sup_pow(s):
    sup = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-')
    m = re.search(r'10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)', s)
    return 10.0 ** int(m.group(1).translate(sup)) if m else None


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def sorts(tid, comp, note):
        for text, b in L[(tid, 1)]['items']:
            if text in comp:
                record(tid, f'sort {text}', comp[text] == b, note)
            else:
                record(tid, f'sort {text} is not covered', False)

    def orders(tid, keyed, note):
        steps = L[(tid, 1)]['steps']
        ok = all(s in keyed for s in steps) and sorted(steps, key=lambda s: keyed[s]) == steps and len(set(keyed.values())) == len(steps)
        record(tid, f'order of {len(steps)} items', ok, note)

    def matches(tid, comp, note):
        pairs = L[(tid, 1)]['pairs']
        record(tid, 'matching answers are distinct', len({r_ for _, r_ in pairs}) == len(pairs))
        for left, right in pairs:
            record(tid, f'match {left} → {right}', comp.get(left) == right, note)

    # 1.1 TIR possible when a critical angle exists
    def tir(text):
        if text.startswith('Air'):
            n1, n2 = 1.0, nums(text)[0]
        else:
            v = nums(text)
            n1, n2 = v[0], (v[1] if len(v) > 1 else 1.0)
        try:
            critical_angle(n1, n2)
            return 0
        except ValueError:
            return 1
    sorts('opt-u1-1-1', {t: tir(t) for t, _ in L[('opt-u1-1-1', 1)]['items']}, 'root of n₁ sin θ = n₂ exists')

    # 1.2 imaging cases by ABCD with f = 10 cm (and −10 cm)
    def case(text):
        f = 10.0
        do = {'beyond 2f': 35, 'at 2f': 20, 'between f and 2f': 14, 'inside f': 6}.get(next((k for k in ('beyond 2f', 'at 2f', 'between f and 2f', 'inside f') if k in text), ''), 25)
        if text.startswith('Diverging'):
            f = -10.0
        di = image_distance(f, do) if (f > 0 and do > f) else root(lambda d: (space(d) @ lens(f) @ space(do))[0, 1], -1e6, -1e-6)
        m = (space(di) @ lens(f) @ space(do))[0, 0]
        kind = 'Real' if di > 0 else 'Virtual'
        orient = 'inverted' if m < 0 else 'upright'
        size = 'same size' if abs(abs(m) - 1) < 1e-9 else ('larger' if abs(m) > 1 else 'smaller')
        return f'{kind}, {orient}, {size}'
    matches('opt-u1-1-2', {l: case(l) for l, _ in L[('opt-u1-1-2', 1)]['pairs']}, 'ABCD with f = ±10 cm')

    # 1.3 telescope changes: computed with the afocal matrix, one classified
    base = abs(angular_mag_afocal(100, 2.5))
    comp = {
        'Use an objective of longer focal length': abs(angular_mag_afocal(150, 2.5)) > base,
        'Use an eyepiece of shorter focal length': abs(angular_mag_afocal(100, 1.5)) > base,
        'Use an eyepiece of longer focal length': abs(angular_mag_afocal(100, 4)) > base,
        'Use an objective of shorter focal length': abs(angular_mag_afocal(60, 2.5)) > base,
    }
    for text, want in L[('opt-u1-1-3', 1)]['options']:
        if text == 'Use a wider objective of the same focal length':
            reason('opt-u1-1-3', f'pick {text}', want is False, 'diameter does not enter the paraxial matrices; classified')
        else:
            record('opt-u1-1-3', f'pick {text}', comp.get(text) == want, 'afocal ABCD')

    # 2.1 wavelengths from frequencies
    unit = {'MHz': 1e6, 'GHz': 1e9, 'THz': 1e12, 'PHz': 1e15}

    def freq(s):
        inside = s.split('(')[1]
        p = sup_pow(inside)
        if p:
            return p
        v = nums(inside)[0]
        return v * next(u for k, u in unit.items() if k in inside)
    orders('opt-u2-2-1', {s: -C / freq(s) for s in L[('opt-u2-2-1', 1)]['steps']}, 'λ = c/f')

    # 2.2 coherence lengths
    def coh(s):
        inside = s.split('(')[1]
        lam = nums(inside)[0]
        p = sup_pow(inside)
        dl = p if p else nums(inside.split('Δλ')[1])[0]
        return coherence_length(lam * 1e-9, dl * 1e-9)
    sorts('opt-u2-2-2', {t: 0 if coh(t) > 0.01 else 1 for t, _ in L[('opt-u2-2-2', 1)]['items']}, 'c/Δν')

    # 3.1 spacing changes on the exact pattern
    base = two_slit_spacing(550e-9, 0.25e-3, 1)
    changes = {
        'Switch from blue to red light': two_slit_spacing(650e-9, 0.25e-3, 1) / two_slit_spacing(450e-9, 0.25e-3, 1),
        'Move the screen farther away': two_slit_spacing(550e-9, 0.25e-3, 1.5) / base,
        'Move the slits closer together': two_slit_spacing(550e-9, 0.2e-3, 1) / base,
        'Switch from red to blue light': two_slit_spacing(450e-9, 0.25e-3, 1) / two_slit_spacing(650e-9, 0.25e-3, 1),
        'Move the slits farther apart': two_slit_spacing(550e-9, 0.3e-3, 1) / base,
        'Immerse everything in water': two_slit_spacing(550e-9 / 1.33, 0.25e-3, 1) / base,
    }
    sorts('opt-u3-3-1', {k: 0 if v > 1 else 1 for k, v in changes.items()}, 'exact two-source pattern')

    # 3.2 bright or dark by transfer-matrix reflectance against its maximum
    rmax = film_R(1.33, 112.78e-9, 600e-9)

    def bright(text):
        t = nums(text)[0] * 1e-9
        return 0 if film_R(1.33, t, 600e-9) > 0.5 * rmax else 1
    sorts('opt-u3-3-2', {t: bright(t) for t, _ in L[('opt-u3-3-2', 1)]['items']}, 'transfer-matrix reflectance')

    # 3.3 peak widths measured on the Airy curve
    orders('opt-u3-3-3', {s: -fp_fsr(0.015, nums(s)[0])[0] / fp_finesse(0.015, nums(s)[0]) for s in L[('opt-u3-3-3', 1)]['steps']}, 'FWHM measured on the Airy curve')

    # 4.1 resolution with the J₁ zero
    def resolved(text):
        D = 5e-3 if 'Eye' in text else (0.1 if '10 cm' in text else 2.4)
        v = nums(text.split(',')[-1])[0]
        sep = v * (1e-3 if 'mrad' in text else 1e-6)
        return 0 if sep > AIRY * 550e-9 / D else 1
    sorts('opt-u4-4-1', {t: resolved(t) for t, _ in L[('opt-u4-4-1', 1)]['items']}, 'Rayleigh angle from J₁')

    # 4.2 first-order angles from the grating sum
    orders('opt-u4-4-2', {s: argmax(lambda x: grating_I(30, 1e-3 / 600, nums(s)[0] * 1e-9, x), nums(s)[0] * 600e-6 - 0.02, nums(s)[0] * 600e-6 + 0.02) for s in L[('opt-u4-4-2', 1)]['steps']}, 'peaks of a 30-slit sum')

    # 5.1 Jones chains
    chains = {
        'Unpolarised light, one polariser': through([polariser(0)]),
        'Polarised light, polariser at 30°': through([polariser(30)], False),
        'Polarised light, polariser at 45°': through([polariser(45)], False),
        'Unpolarised light, crossed polarisers': through([polariser(0), polariser(90)]),
        'Unpolarised light, polarisers at 0°, 45° and 90°': through([polariser(0), polariser(45), polariser(90)]),
        'Unpolarised light, two polarisers at 60° to each other': through([polariser(0), polariser(60)]),
    }
    sorts('opt-u5-5-1', {k: 0 if v > 0.25 else 1 for k, v in chains.items()}, 'Jones matrices')

    # 5.2 normal-incidence reflectance from the boundary conditions
    orders('opt-u5-5-2', {s: fresnel(1, nums(s.split('n =')[1])[0], 0)[0] for s in L[('opt-u5-5-2', 1)]['steps']}, 'boundary conditions')

    # 5.3 Jones output states for 45° input
    v45 = np.array([math.sqrt(0.5), math.sqrt(0.5)])
    ref_hand = pol_state(retarder(0.25, 0) @ v45)[1]

    def state(waves):
        ell, hand, ang = pol_state(retarder(waves, 0) @ v45)
        if ell < 1e-9:
            return 'Linear, unchanged' if abs(ang - 45) < 1e-6 else ('Linear, rotated by 90°' if abs(abs(ang) - 45) < 1e-6 else 'Linear, other')
        if abs(ell - 1) < 1e-9:
            return 'Circular (one handedness)' if hand == ref_hand else 'Circular (opposite handedness)'
        return 'Elliptical'
    wv = {'No retardance': 0, 'Quarter wave': 0.25, 'Half wave': 0.5, 'Eighth wave': 0.125, 'Three-quarter wave': 0.75}
    matches('opt-u5-5-3', {k: state(v) for k, v in wv.items()}, 'Jones vectors and Stokes parameters')

    # 6.1 wavelengths from photon energies
    def label(lam_nm):
        return f'{lam_nm / 1000:.1f} μm' if lam_nm > 5000 else f'{lam_nm:.0f} nm'
    matches('opt-u6-6-1', {l: label(H * C / (nums(l.split('(')[1])[0] * E) * 1e9) for l, _ in L[('opt-u6-6-1', 1)]['pairs']}, 'λ = hc/E')

    # 6.2 stability from the round-trip matrix: |(A + D)/2| ≤ 1
    def stable(text):
        L_ = nums(text.split(',')[-1])[0]
        if text.startswith('Two convex'):
            R1 = R2 = -1.0
        elif text.startswith('Flat'):
            R1, R2 = 0, 1.0
        else:
            R1 = R2 = 1.0
        M = round_trip(R1, R2, L_)
        return 0 if abs(np.trace(M) / 2) <= 1 + 1e-12 else 1
    sorts('opt-u6-6-2', {t: stable(t) for t, _ in L[('opt-u6-6-2', 1)]['items']}, 'round-trip ABCD')

    # 7.1 V-numbers
    def single(text):
        a, na, lam = nums(text)
        return 0 if 2 * math.pi * a * 1e-6 / (lam * 1e-9) * na < 2.405 else 1
    sorts('opt-u7-7-1', {t: single(t) for t, _ in L[('opt-u7-7-1', 1)]['items']}, 'V = 2πa NA/λ')

    # 7.2 photon energy against silicon's gap
    sorts('opt-u7-7-2', {t: 0 if photon_ev(nums(t)[-1]) > 1.12 else 1 for t, _ in L[('opt-u7-7-2', 1)]['items']}, 'hc/λ against 1.12 eV')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646
    while True:
        x = (x * 16807) % 2147483647
        yield x / 2147483647


def young_py(lam_nm, d=0.25e-3, a=0.04e-3, L=1.0, M=100, ymax=5e-3, dy=0.5e-6):
    lam = lam_nm * 1e-9
    k = 2 * math.pi / lam
    xs = np.concatenate([c - a / 2 + a * (np.arange(M) + 0.5) / M for c in (-d / 2, d / 2)])
    n = round(ymax / dy)
    ys = np.arange(n + 1) * dy

    def I(y):
        r = np.hypot(L, y[:, None] - xs[None, :])
        f = (np.exp(1j * k * r) / r).sum(axis=1)
        return np.abs(f) ** 2
    Iv = np.concatenate([I(ys[i:i + 2000]) for i in range(0, n + 1, 2000)])
    i = 1
    while i < n and not (Iv[i] < Iv[i - 1] and Iv[i] <= Iv[i + 1]):
        i += 1
    while i < n and not (Iv[i] > Iv[i - 1] and Iv[i] >= Iv[i + 1]):
        i += 1
    den = Iv[i - 1] - 2 * Iv[i] + Iv[i + 1]
    y = (i + (0.5 * (Iv[i - 1] - Iv[i + 1]) / den if den != 0 else 0)) * dy
    # independent refinement: maximise the continuous intensity near the grid peak
    yc = argmax(lambda t: float(I(np.array([t]))[0]), (i - 2) * dy, (i + 2) * dy)
    return y * 1e3, yc * 1e3, lam * L / d * 1e3


def doublet_py(N, d=1e-3 / 600, l1=589.0e-9, l2=589.6e-9, grid=6000):
    def I(s):
        tot = 0.0
        for lam in (l1, l2):
            half = math.pi * d * s / lam
            den = math.sin(half)
            tot += 1.0 if abs(den) < 1e-12 else (math.sin(N * half) / (N * den)) ** 2
        return tot
    s1, s2 = l1 / d, l2 / d
    w = l1 / (N * d)
    lo, hi = s1 - 2 * w, s2 + 2 * w
    top = max(I(lo + (hi - lo) * i / grid) for i in range(grid + 1))
    mid = I((s1 + s2) / 2)
    # independent: the same intensity from an explicit sum of N phasors per line
    def I_sum(s):
        return sum(abs(np.exp(2j * math.pi * d * s / lam * np.arange(N)).sum()) ** 2 / N ** 2 for lam in (l1, l2))
    return mid / top, mid, top, I_sum((s1 + s2) / 2)


def malus_py(N0):
    g = park_miller(700 + round(math.log10(N0)))
    c2 = [math.cos(rad(t)) ** 2 for t in range(0, 181, 15)]
    counts = []
    for c in c2:
        u1 = max(next(g), 1e-12)
        u2 = next(g)
        z = math.sqrt(-2 * math.log(u1)) * math.cos(2 * math.pi * u2)
        mu = N0 * c
        counts.append(max(0, int(math.floor(mu + math.sqrt(mu) * z + 0.5))))
    # independent route: least squares with NumPy
    A = np.array(c2)[:, None]
    I0 = float(np.linalg.lstsq(A, np.array(counts, float), rcond=None)[0][0])
    s4 = sum(c * c for c in c2)
    se = math.sqrt(sum(I0 * c ** 3 for c in c2)) / s4
    return counts, I0, se / N0


def practical_checks(pr):
    ratios = []
    for row in pr['young']:
        y, yc, th = young_py(row['l'])
        # The sum of 200 wavelets is accumulated in a different order in NumPy, so agreement is to about 10⁻⁸ mm.
        record('young-huygens', f"λ = {row['l']}: first fringe {row['y']:.5f} mm rebuilt with NumPy to 10⁻⁷ mm", abs(y - row['y']) < 1e-7 and abs(th - row['theory']) < 1e-12, f'Python {y:.8f}')
        record('young-huygens', f"λ = {row['l']}: grid-and-parabola peak within 10⁻⁴ mm of the continuous maximum", abs(yc - row['y']) < 1e-4, f'continuous {yc:.6f}')
        record('young-huygens', f"λ = {row['l']}: within 1 % of λL/d and inside the chart [1.5, 3.1]", abs(row['ratio'] - 1) < 0.01 and 1.5 <= row['y'] <= 3.1)
        ratios.append(row['ratio'])
    record('young-huygens', 'ratio y₁/(λL/d) is the same at every wavelength (envelope scales with λ too)', max(ratios) - min(ratios) < 1e-5, f'spread {max(ratios) - min(ratios):.1e}')
    for row in pr['doublet']:
        dip, mid, top, mid_sum = doublet_py(row['n'])
        record('grating-doublet', f"N = {row['n']}: dip {row['dip']:.5f} rebuilt", abs(dip - row['dip']) < 1e-9, f'Python {dip:.8f}')
        record('grating-doublet', f"N = {row['n']}: midpoint intensity equals an explicit sum of N phasors", abs(mid_sum - row['mid']) < 1e-8)
        resolved = row['n'] > 589.3 / 0.6
        record('grating-doublet', f"N = {row['n']}: {'resolved (dip < 0.81)' if resolved else 'merged (dip ≈ 1)'} as Rayleigh predicts", (row['dip'] < 0.81) if resolved else (row['dip'] > 0.99))
    record('grating-doublet', 'λ/Δλ = 982.2 in the app', abs(pr['doublet'][0]['rayleigh'] - 589.3 / 0.6) < 1e-6)
    prev = 1e9
    scale = [row['relSe'] * math.sqrt(row['n']) / math.sqrt(row['ratio']) for row in pr['malus']]
    record('malus-photons', 'standard error × √N₀/√(I₀/N₀) is the same for every N₀ (Poisson scaling)', max(scale) - min(scale) < 1e-9 * max(scale), f'{scale[0]:.6f}')
    for row in pr['malus']:
        counts, I0, rse = malus_py(row['n'])
        record('malus-photons', f"N₀ = {row['n']}: counts rebuilt from the seeded generator", counts == row['counts'])
        record('malus-photons', f"N₀ = {row['n']}: I₀ = {row['I0']:.3f} rebuilt by NumPy least squares; standard error rebuilt", abs(I0 - row['I0']) < 1e-8 * row['n'] and abs(rse - row['relSe']) < 1e-12)
        record('malus-photons', f"N₀ = {row['n']}: |I₀/N₀ − 1| within 3 standard errors; inside chart [0, 0.1]", row['relErr'] < 3 * row['relSe'] and row['relErr'] <= 0.1, f"{row['relErr'] / row['relSe']:.2f} SE")
        record('malus-photons', f"N₀ = {row['n']}: standard error falls with N₀", row['relSe'] < prev)
        prev = row['relSe']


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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
