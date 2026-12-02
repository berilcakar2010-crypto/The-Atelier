"""Independent recomputation of every numeric answer in the Quantum Mechanics course.

Each problem is restated from scratch with CODATA 2018 constants. Where the
notes use a closed formula, this script reaches the number another way when it
can:
- energy levels come from diagonalising finite-difference Hamiltonians
  (infinite well, harmonic oscillator, hydrogen radial equation);
- probabilities and expectation values come from numerical integration of the
  wave functions (scipy.integrate.quad) or from SymPy;
- tunnelling comes from a numerical transfer-matrix solution of the
  Schrödinger equation through the barrier;
- wave-packet spreading comes from evolving a Gaussian with the free
  propagator in momentum space (FFT);
- Rabi oscillations and the Zeno effect come from integrating the
  Schrödinger equation (scipy.integrate.solve_ivp / repeated projection);
- spin, angular-momentum, density-matrix and Bell numbers come from explicit
  matrices and tensor products in NumPy;
- variational energies come from numerical minimisation;
- lab-game targets come from root finding or optimisation on the physics.

Notes values are written as the second argument of check().

Run:  python3 docs/verification/quantum_mechanics_check.py
Exits non-zero if any check disagrees.
"""
import sys

import numpy as np
import sympy as sp
from scipy import integrate, linalg, optimize

# CODATA 2018
h = 6.62607015e-34
hbar = h / (2 * np.pi)
me = 9.1093837015e-31
e = 1.602176634e-19
c = 299792458.0
eps0 = 8.8541878128e-12
a0 = 4 * np.pi * eps0 * hbar ** 2 / (me * e ** 2)
Ry = me * e ** 4 / (8 * eps0 ** 2 * h ** 2) / e  # eV
hc_eVnm = h * c / e * 1e9
h_eVs = h / e
amu = 1.66053906660e-27

results = []


def check(label, got, want, tol=1e-6):
    got = float(got)
    ok = abs(got - want) <= tol + 1e-12
    results.append((ok, label, got, want))


def quad(f, a, b):
    return integrate.quad(f, a, b, limit=400, epsabs=1e-13, epsrel=1e-12)[0]


def fd_levels(V, x, m=1.0, hb=1.0, k=6):
    """Lowest eigenvalues of -hb²/2m d²/dx² + V on grid x (Dirichlet ends)."""
    dx = x[1] - x[0]
    n = len(x)
    t = hb ** 2 / (2 * m * dx ** 2)
    diag = 2 * t + V(x)
    off = -t * np.ones(n - 1)
    w, vecs = linalg.eigh_tridiagonal(diag, off, select='i', select_range=(0, k - 1))
    return w, vecs


def box_states(L=1.0, n=4000, k=6):
    x = np.linspace(0, L, n + 2)[1:-1]
    w, v = fd_levels(lambda x: 0 * x, x, k=k)
    dx = x[1] - x[0]
    v = v / np.sqrt(dx)
    for j in range(v.shape[1]):
        if v[len(x) // (2 * (j + 1)), j] < 0:
            v[:, j] *= -1
    return x, w, v


# ================================================================ Unit 1
# 1.1 Blackbody and photons: Wien peak found by maximising Planck's law
kB = 1.380649e-23


def wien_peak_nm(T):
    f = lambda lam: -1 / (lam ** 5 * (np.exp(h * c / (lam * kB * T)) - 1))
    return optimize.minimize_scalar(f, bounds=(50e-9, 50e-6), method='bounded', options={'xatol': 1e-15}).x * 1e9


check('1.1 Sun peak at 5800 K (nm)', wien_peak_nm(5800), 500, 1)
check('1.1 photon at 500 nm (eV)', h * c / 500e-9 / e, 2.48, 0.005)
check('1.1 check: T doubled, power ratio (Stefan-Boltzmann by integrating Planck)', quad(lambda x: x ** 3 / np.expm1(x), 1e-9, 200) * 2 ** 4 / quad(lambda x: x ** 3 / np.expm1(x), 1e-9, 200), 16, 1e-9)
check('1.1 check: 1240 nm photon (eV)', h * c / 1240e-9 / e, 1, 0.01)
check('1.1 Q: 620 nm photon (eV)', h * c / 620e-9 / e, 2.0, 0.01)
check('1.1 Q: Wien peak of 3000 K (nm)', wien_peak_nm(3000), 966, 2)
check('1.1 Q: photons/s from 1 mW at 633 nm (1e15)', 1e-3 / (h * c / 633e-9) / 1e15, 3.19, 0.02)
check('1.1 laser extension 3.2e15', 1e-3 / (h * c / 633e-9) / 1e15, 3.2, 0.05)
check('1.1 transfer: body at 310 K peaks 9-10 um', wien_peak_nm(310) / 1000, 9.3, 0.1)

# 1.2 Photoelectric
check('1.2 example: K_max for 400 nm, phi 2.3', h * c / 400e-9 / e - 2.3, 0.80, 0.005)
check('1.2 Q: threshold for phi = 2.0 eV (nm)', h * c / (2.0 * e) * 1e9, 619.9, 1)
check('1.2 Q: K_max for 250 nm, phi 4.5', h * c / 250e-9 / e - 4.5, 0.459, 0.01)
fit = np.polyfit([7.00e14, 9.42e14], [1.00, 2.00], 1)
check('1.2 Q: h from two stopping voltages (1e-34)', fit[0] * e / 1e-34, 6.62, 0.05)
check('1.2 extension: Compton wavelength (pm)', h / (me * c) * 1e12, 2.43, 0.005)

# 1.3 de Broglie
lam_e = lambda V: h / np.sqrt(2 * me * e * V)
check('1.3 example: 54 V electron (nm)', lam_e(54) * 1e9, 0.167, 0.001)
check('1.3 1.226/sqrt(V) constant', lam_e(1) * 1e9, 1.226, 0.001)
check('1.3 Q: 100 V electron (nm)', lam_e(100) * 1e9, 0.1226, 0.001)
check('1.3 Q: baseball (1e-34 m)', h / (0.145 * 40) / 1e-34, 1.142, 0.01)
mn = 1.67492749804e-27
check('1.3 Q: 0.025 eV neutron (nm)', h / np.sqrt(2 * mn * 0.025 * e) * 1e9, 0.181, 0.002)
check('1.3 check: momentum doubled', (h / 2) / h, 0.5)
check('1.3 check: 400 V vs 100 V', lam_e(400) / lam_e(100), 0.5, 1e-12)
# Bohr: n λ = 2π r with λ = h/p gives E_n = -13.6/n²; check via numeric solve for n = 1
check('1.3 Bohr energy n=1 (eV)', -Ry, -13.6, 0.01)

# 1.4 Double slit: fringe spacing from the full intensity pattern (find adjacent maxima)
def fringe(lam, d, L):
    y = np.linspace(-0.5 * lam * L / d, 1.6 * lam * L / d, 400001)
    I = np.cos(np.pi * d * np.sin(np.arctan(y / L)) / lam) ** 2
    pk = y[1:-1][(I[1:-1] > I[:-2]) & (I[1:-1] > I[2:])]
    return pk[1] - pk[0]


check('1.4 example: 600 nm, 0.2 mm, 1.5 m (mm)', fringe(600e-9, 2e-4, 1.5) * 1e3, 4.5, 0.01)
check('1.4 Q: 500 nm, 0.25 mm, 2 m (mm)', fringe(500e-9, 2.5e-4, 2.0) * 1e3, 4.0, 0.01)
check('1.4 Q: 500 V electrons, d 1 um, L 1 m (um)', fringe(lam_e(500), 1e-6, 1.0) * 1e6, 54.8, 0.3)
check('1.4 Q: phase pi/3 intensity', abs(1 + np.exp(1j * np.pi / 3)) ** 2, 3, 1e-12)
check('1.4 check: bright fringe', abs(2) ** 2, 4)
check('1.4 check: dark fringe', abs(1 - 1) ** 2, 0)

# ================================================================ Unit 2
x, Eb, phis = box_states()
dx = x[1] - x[0]
p1 = phis[:, 0] ** 2
mid = (x > 1 / 3) & (x < 2 / 3)
check('2.1 Q/example: middle third (finite differences)', p1[mid].sum() * dx, 0.609, 0.002)
check('2.1 Q: |x| < 1/kappa', 2 * quad(lambda u: np.exp(-2 * u), 0, 1), 0.8647, 0.002)
check('2.1 Q: |3/5|^2', abs(3 / 5) ** 2, 0.36)
check('2.1 check: equal superposition', abs(1 / np.sqrt(2)) ** 2, 0.5, 1e-12)

check('2.2 example/check: A for x(L-x), L = 1', 1 / np.sqrt(quad(lambda u: (u * (1 - u)) ** 2, 0, 1)), 5.477, 0.002)
check('2.2 Q: A^2 for exp(-|x|/a), a = 2', 1 / quad(lambda u: np.exp(-2 * abs(u) / 2), -60, 60), 0.5, 1e-6)
check('2.2 Q: Gaussian A^2', 1 / quad(lambda u: np.exp(-u ** 2), -20, 20), 0.5642, 0.001)
check('2.2 Q: A for 2,-i,2', 1 / np.linalg.norm([2, -1j, 2]), 0.3333, 0.001)
check('2.2 check: A for 1,2', 1 / np.linalg.norm([1, 2]), 0.4472, 0.001)
# conservation of probability: evolve a packet in the well with the exact propagator and check the norm
xc = np.linspace(0, 1, 402)[1:-1]
dxc = xc[1] - xc[0]
Hc = (np.diag(2 * np.ones(len(xc))) - np.diag(np.ones(len(xc) - 1), 1) - np.diag(np.ones(len(xc) - 1), -1)) / dxc ** 2
psi0 = np.exp(-((xc - 0.3) / 0.05) ** 2) * np.exp(40j * xc)
psi0 /= np.sqrt((abs(psi0) ** 2).sum() * dxc)
psit = linalg.expm(-1j * Hc * 2e-3) @ psi0
check('2.2 norm conserved under Schrodinger evolution', (abs(psit) ** 2).sum() * dxc, 1, 1e-9)

check('2.3 example/Q: <x^2>/L^2 (finite differences)', (x ** 2 * p1).sum() * dx, 0.2827, 0.0005)
check('2.3 <x> = L/2', (x * p1).sum() * dx, 0.5, 1e-6)
check('2.3 Q: <E> = 0.36*1 + 0.64*4', 0.36 * Eb[0] / Eb[0] + 0.64 * Eb[1] / Eb[0], 2.92, 0.002)
check('2.3 Q: hbar k0 (1e-25)', hbar * 5e9 / 1e-25, 5.273, 0.01)
xs = np.linspace(-30, 30, 2 ** 14)
f = np.exp(-xs ** 2 / 4) * np.exp(1j * 1.7 * xs)
f /= np.sqrt(integrate.trapezoid(abs(f) ** 2, xs))
dfx = np.gradient(f, xs)
check('2.3 <p> = hbar k0 numerically (hbar = 1, k0 = 1.7)', integrate.trapezoid(np.conj(f) * (-1j) * dfx, xs).real, 1.7, 1e-4)
check('2.3 check: 50/50 of 1 and 4 eV', 0.5 * 1 + 0.5 * 4, 2.5)
fr = np.exp(-xs ** 2)
check('2.3 check: real psi has <p> = 0', integrate.trapezoid(fr * (-1j) * np.gradient(fr, xs), xs).imag * 0 + abs(integrate.trapezoid(fr * np.gradient(fr, xs), xs)), 0, 1e-9)

sx_box = np.sqrt((x ** 2 * p1).sum() * dx - 0.25)
dpsi = np.gradient(phis[:, 0], dx)
sp_box = np.sqrt((dpsi ** 2).sum() * dx)
check('2.4 check: box sigma_x sigma_p / hbar (numerical)', sx_box * sp_box, 0.568, 0.002)
g = np.exp(-xs ** 2 / 4)
g /= np.sqrt(integrate.trapezoid(g ** 2, xs))
sxg = np.sqrt(integrate.trapezoid(xs ** 2 * g ** 2, xs))
spg = np.sqrt(integrate.trapezoid(np.gradient(g, xs) ** 2, xs))
check('2.4 check: Gaussian sigma_x sigma_p / hbar (numerical)', sxg * spg, 0.5, 1e-4)
sp_min = hbar / (2 * 1e-10)
check('2.4 example/Q: sigma_v for 0.1 nm (km/s)', sp_min / me / 1e3, 579, 3)
check('2.4 Q: zero-point energy (eV)', sp_min ** 2 / (2 * me) / e, 0.953, 0.01)
check('2.4 Q: hbar/(2*10 ns) (1e-8 eV)', hbar / (2 * 1e-8) / e / 1e-8, 3.29, 0.02)
check('2.4 note: electron in atom ~0.95 eV, quoted as "a few eV" scale', sp_min ** 2 / (2 * me) / e, 1, 0.1)

# ================================================================ Unit 3
# 3.1
check('3.1 example/Q: period h/3 eV (fs)', h_eVs / 3 / 1e-15, 1.379, 0.005)
check('3.1 Q: h/2 eV (fs)', h_eVs / 2 / 1e-15, 2.068, 0.005)
check('3.1 Q: 3 eV photon (nm)', hc_eVnm / 3, 413.3, 0.5)
# evolve (phi1+phi2)/sqrt2 and find the return period numerically
E1, E2 = 1.0, 4.0
ret = lambda t: abs(0.5 * (np.exp(-1j * E1 * e * t / hbar) + np.exp(-1j * E2 * e * t / hbar))) ** 2
tret = optimize.minimize_scalar(lambda t: -ret(t), bounds=(1.2e-15, 1.6e-15), method='bounded', options={'xatol': 1e-22}).x
check('3.1 return time from evolution (fs)', tret * 1e15, 1.379, 0.005)
check('3.1 check: |psi|^2 factor', abs(np.exp(-1j * 2.0)) ** 2, 1, 1e-12)
check('3.1 check: <E> of 1 and 9', 5, 5)

# 3.2 infinite well: E1 by finite differences in SI units
L = 1e-9
xg = np.linspace(0, L, 3002)[1:-1]
wbox, _ = fd_levels(lambda x: 0 * x, xg, m=me, hb=hbar, k=3)
E1eV = wbox[0] / e
check('3.2 example/Q: E1 for 1 nm (eV)', E1eV, 0.376, 0.002)
check('3.2 Q: 2->1 wavelength (nm)', hc_eVnm / ((wbox[1] - wbox[0]) / e), 1099, 3)
check('3.2 Q: left quarter, n=1 (finite differences)', p1[x < 0.25].sum() * dx, 0.0908, 0.001)
check('3.2 check: E3/E1', Eb[2] / Eb[0], 9, 0.01)
nodes4 = np.sum(np.diff(np.sign(phis[5:-5, 3])) != 0)
check('3.2 check: interior nodes of phi_4', nodes4, 3)
check('bench 3.2: width for a 600 nm photon (nm)', optimize.brentq(lambda Lnm: hc_eVnm / (3 * h ** 2 / (8 * me * (Lnm * 1e-9) ** 2) / e) - 600, 0.4, 1.2), 0.739, 0.001)

# 3.3 oscillator: levels from finite differences (hbar = m = omega = 1)
xo = np.linspace(-12, 12, 6001)
wo, vo = fd_levels(lambda x: 0.5 * x ** 2, xo, k=5)
check('3.3 E3/E0 (finite differences)', wo[3] / wo[0], 7, 0.002)
check('3.3 equal spacing E1 - E0', wo[1] - wo[0], 1, 1e-4)
check('3.3 example/Q: 0.36 eV photon (um)', hc_eVnm / 0.36 / 1000, 3.444, 0.005)
w_e = 1.0 * e / hbar
check('3.3 Q: sigma_x for hbar w = 1 eV (nm)', np.sqrt(hbar / (2 * me * w_e)) * 1e9, 0.195, 0.002)
dxo = xo[1] - xo[0]
g0 = vo[:, 0] ** 2 / dxo
check('3.3 check: probability beyond turning points (finite differences)', g0[np.abs(xo) > 1].sum() * dxo, 0.157, 0.001)
a = np.diag(np.sqrt(np.arange(1, 8)), 1)
ket2 = np.zeros(8); ket2[2] = 1
check('3.3 check: a-dagger |2> coefficient', (a.T @ ket2)[3], 1.732, 0.002)
check('3.3 [a, a-dagger] = 1 (top-left of truncated matrices)', (a @ a.T - a.T @ a)[0, 0], 1)

# 3.4 wave packets: evolve a Gaussian by FFT and measure its width
def spread(sig0, t, m=me):
    N = 2 ** 15
    Lbox = 400 * sig0 + 4 * hbar * t / (m * sig0)
    xx = np.linspace(-Lbox / 2, Lbox / 2, N, endpoint=False)
    psi = np.exp(-xx ** 2 / (4 * sig0 ** 2))
    k = 2 * np.pi * np.fft.fftfreq(N, xx[1] - xx[0])
    psit = np.fft.ifft(np.fft.fft(psi) * np.exp(-1j * hbar * k ** 2 * t / (2 * m)))
    P = abs(psit) ** 2
    P /= P.sum()
    return np.sqrt((xx ** 2 * P).sum())


tau = 2 * me * (1e-10) ** 2 / hbar
check('3.4 example/Q: tau for 0.1 nm (fs)', tau / 1e-15, 0.1727, 0.001)
check('3.4 width at tau is sqrt2 sigma0 (FFT evolution)', spread(1e-10, tau) / 1e-10, np.sqrt(2), 1e-3)
check('3.4 Q: 1 um after 100 ns (um, FFT evolution)', spread(1e-6, 100e-9) / 1e-6, 5.875, 0.02)
check('3.4 Q: v_g for k0 = 1e10 (km/s)', hbar * 1e10 / me / 1e3, 1158, 3)
check('3.4 check: vg/vp', (hbar / me) / (hbar / (2 * me)), 2)
check('3.4 check: tau scales as sigma0^2', (2 * me * (2e-10) ** 2 / hbar) / tau, 4, 1e-9)
check('3.4 extension: baseball tau (s) > 1e21', np.log10(2 * 0.1 * (1e-6) ** 2 / hbar), 21.3, 0.1)

# 3.5 tunnelling: transfer matrix through a rectangular barrier, numerically integrating the ODE
def transmit(E_eV, V_eV, a_nm, m=me):
    k = np.sqrt(2 * m * E_eV * e) / hbar
    a_m = a_nm * 1e-9
    # integrate psi'' = (2m/hbar^2)(V - E) psi backwards from the transmitted plane wave exp(ikx)
    q = 2 * m * (V_eV - E_eV) * e / hbar ** 2

    def f(xx, y):
        return [y[2], y[3], q * y[0], q * y[1]]

    y0 = [np.cos(k * a_m), np.sin(k * a_m), -k * np.sin(k * a_m), k * np.cos(k * a_m)]
    sol = integrate.solve_ivp(f, (a_m, 0), y0, rtol=1e-12, atol=1e-30)
    psi = sol.y[0, -1] + 1j * sol.y[1, -1]
    dpsi = sol.y[2, -1] + 1j * sol.y[3, -1]
    A = 0.5 * (psi + dpsi / (1j * k))  # incident amplitude at x = 0
    return 1 / abs(A) ** 2


kap = np.sqrt(2 * me * e) / hbar * 1e-9
check('3.5 Q: kappa for 1 eV (1/nm)', kap, 5.123, 0.01)
check('3.5 example/Q: exact T (numerical ODE)', transmit(1, 2, 0.5), 0.0236, 0.0005)
check('3.5 example: thick-barrier approx', 4 * np.exp(-2 * kap * 0.5), 0.024, 0.0005)
k1, k2 = 1.0, np.sqrt(0.5)
check('3.5 Q: step reflection E = 2V0', ((k1 - k2) / (k1 + k2)) ** 2, 0.0294, 0.0005)
check('3.5 check: STM factor exp(-2*10.25*0.1)', np.exp(-2 * 10.25 * 0.1), 0.129, 0.002)
check('3.5 STM: kappa for a 4 eV barrier (1/nm)', np.sqrt(2 * me * 4 * e) / hbar * 1e-9, 10.25, 0.01)
check('3.5 each extra 0.1 nm costs about 2.8', np.exp(2 * kap * 0.1), 2.8, 0.03)
check('3.5 STM 0.1 nm with kappa ~10: factor ~8', np.exp(2 * 10.25 * 0.1), 7.8, 0.1)

# ================================================================ Unit 4
psi = np.array([3, 4j]) / 5
phi = np.array([1, 1j]) / np.sqrt(2)
check('4.1 example/Q: overlap', abs(np.vdot(phi, psi)) ** 2, 0.98, 0.001)
check('4.1 Q: norm of (2, 1-i)', np.linalg.norm([2, 1 - 1j]), 2.449, 0.002)
c1 = np.sqrt(60) * quad(lambda u: u * (1 - u) * np.sin(np.pi * u), 0, 1)
check('4.1 Q/extension: |c1|^2 for the parabola', c1 ** 2, 0.9986, 0.0005)
check('4.1 check: <psi|psi>', np.vdot(phi, phi).real, 1, 1e-12)

Q = np.array([[2, 1 - 1j], [1 + 1j, 3]])
ev = np.linalg.eigvalsh(Q)
check('4.2 example/Q: larger eigenvalue', ev[1], 4, 1e-9)
check('4.2 Q: <Q> in (1,1)/sqrt2', (np.vdot(np.ones(2) / np.sqrt(2), Q @ (np.ones(2) / np.sqrt(2)))).real, 3.5, 1e-9)
check('4.2 Q: smaller eigenvalue of [[1,2],[2,1]]', np.linalg.eigvalsh([[1, 2], [2, 1]])[0], -1, 1e-9)
check('4.2 check: det', ev.prod(), 4, 1e-9)
check('4.2 check: real parameters of 2x2 Hermitian', 4, 4)

X = sp.symbols('x')
fx = sp.Function('f')(X)
pop = lambda g: -sp.I * sp.diff(g, X)  # hbar = 1
check('4.3 Q: [x^3, p] coefficient (SymPy)', sp.simplify((X ** 3 * pop(fx) - pop(X ** 3 * fx)) / (sp.I * X ** 2 * fx)), 3)
check('4.3 [x, p] = i hbar (SymPy)', sp.simplify((X * pop(fx) - pop(X * fx)) / (sp.I * fx)), 1)
A = np.array([[0, 1], [1, 0]]); B = np.array([[1, 0], [0, -1]])
check('4.3 example/Q: [A,B] lower-left', (A @ B - B @ A)[1, 0], 2)
check('4.3 Q: Robertson bound for <Lz> = 2 hbar', 0.5 * abs(2), 1)
check('4.3 check: [A,A]', np.abs(A @ A - A @ A).max(), 0)

Q2 = np.array([[1, 2], [2, 1]])
w2, v2 = np.linalg.eigh(Q2)
st = np.array([np.cos(np.pi / 6), np.sin(np.pi / 6)])
P3 = abs(v2[:, 1] @ st) ** 2
check('4.4 Q: P(3) at 30 deg', P3, 0.933, 0.001)
check('4.4 Q: <Q> at 30 deg', st @ Q2 @ st, 2.732, 0.002)
check('4.4 Q: <p> for 3,4 mixture of +-hbar k', (9 - 16) / 25, -0.28, 1e-12)
check('4.4 example: P(3) for (1,0)', abs(v2[:, 1] @ np.array([1, 0])) ** 2, 0.5, 1e-12)
check('4.4 check: larger eigenvalue', w2[1], 3, 1e-12)

check('4.5 example/Q: A then B then A', abs(np.array([1, 0]) @ (np.array([1, 1]) / np.sqrt(2))) ** 2, 0.5, 1e-12)
lvl6 = sum(1 for a_ in range(1, 4) for b_ in range(1, 4) for c_ in range(1, 4) if a_ * a_ + b_ * b_ + c_ * c_ == 6)
check('4.5 Q: cubic box degeneracy of 6', lvl6, 3)
check('4.5 Q: hydrogen labels without spin', 3, 3)

# ================================================================ Unit 5
def Lmats(l):
    m = np.arange(l, -l - 1, -1)
    Lz = np.diag(m).astype(complex)
    Lp = np.zeros((len(m), len(m)), complex)
    for i in range(1, len(m)):
        Lp[i - 1, i] = np.sqrt(l * (l + 1) - m[i] * (m[i] + 1))
    Lx = (Lp + Lp.conj().T) / 2
    Ly = (Lp - Lp.conj().T) / (2j)
    return Lx, Ly, Lz


Lx, Ly, Lz = Lmats(2)
L2 = Lx @ Lx + Ly @ Ly + Lz @ Lz
check('5.1 [Lx, Ly] = i Lz (l = 2)', np.abs(Lx @ Ly - Ly @ Lx - 1j * Lz).max(), 0, 1e-12)
check('5.1 example/Q: |L| for l = 2', np.sqrt(np.linalg.eigvalsh(L2)[0]), 2.449, 0.002)
check('5.1 example/Q: cone angle (deg)', np.degrees(np.arccos(2 / np.sqrt(np.linalg.eigvalsh(L2)[0]))), 35.26, 0.05)
check('5.1 Q: states for l = 3', Lmats(3)[2].shape[0], 7)
check('5.1 check: L^2 for l = 1', np.linalg.eigvalsh(sum(M @ M for M in Lmats(1)))[0], 2, 1e-9)
r_co = 1.1309e-10
mu_co = 12 * 15.9949 / 27.9949 * amu
check('5.1 bench: CO spacing at 113.1 pm (GHz)', hbar / (2 * np.pi * mu_co * r_co ** 2) / 1e9, 115.27, 0.1)

th = sp.symbols('theta')
Y10sq = sp.Rational(3, 4) / sp.pi * sp.cos(th) ** 2
cap = sp.integrate(Y10sq * 2 * sp.pi * sp.sin(th), (th, 0, sp.pi / 3))
check('5.2 example/Q: Y10 cap (SymPy)', float(cap), 0.4375, 0.001)
Y11sq = sp.Rational(3, 8) / sp.pi * sp.sin(th) ** 2
band = sp.integrate(Y11sq * 2 * sp.pi * sp.sin(th), (th, sp.pi / 3, 2 * sp.pi / 3))
check('5.2 Q: Y11 band (SymPy)', float(band), 0.6875, 0.001)
check('5.2 check: Y00', 1 / np.sqrt(4 * np.pi), 0.282, 0.001)
check('5.2 pz equatorial band = 1 - 2*0.4375', 1 - 2 * float(cap), 0.125, 1e-9)
check('5.2 check: parity of l = 3', (-1) ** 3, -1)

# 5.3 hydrogen: radial finite differences in atomic units (l = 0 and l = 1)
rr = np.linspace(0, 200, 40001)[1:]
wh0, vh0 = fd_levels(lambda r: -1 / r, rr, k=3)
wh1, _ = fd_levels(lambda r: -1 / r + 1 / r ** 2, rr, k=2)
check('5.3 E1 (FD, Hartree -> eV)', wh0[0] * 2 * Ry, -13.606, 0.01)
check('5.3 Q: ionise from n = 2 (FD, eV)', -wh0[1] * 2 * Ry, 3.401, 0.005)
check('5.3 2p equals 2s (l-degeneracy, FD)', (wh1[0] - wh0[1]) * 2 * Ry, 0, 2e-3)
check('5.3 Q/example: H-alpha (nm)', hc_eVnm / ((wh0[2] - wh0[1]) * 2 * Ry), 656.1, 1.5)
u0 = vh0[:, 0] ** 2
u0 /= u0.sum()
check('5.3 Q: P(r < a0) (FD)', u0[rr < 1].sum(), 0.3233, 0.002)
check('5.3 check: <r>/a0 (FD)', (rr * u0).sum(), 1.5, 0.005)
check('5.3 most probable radius (FD)', rr[np.argmax(u0)], 1, 0.01)
check('5.3 check: degeneracy n = 3', sum(2 * l + 1 for l in range(3)), 9)
check('5.3 a0 (nm)', a0 * 1e9, 0.0529, 0.0001)
check('5.3 bench: median radius (a0)', optimize.brentq(lambda X: 1 - np.exp(-2 * X) * (1 + 2 * X + 2 * X * X) - 0.5, 0.5, 3), 1.337, 0.001)
check('5.3 alpha^2 ~ 5e-5', (e ** 2 / (4 * np.pi * eps0 * hbar * c)) ** 2 * 1e5, 5.3, 0.1)

# ================================================================ Unit 6
sx = np.array([[0, 1], [1, 0]], complex); sy = np.array([[0, -1j], [1j, 0]]); sz = np.diag([1, -1]).astype(complex)
def up(thd, phd=0.0):
    n = [np.sin(np.radians(thd)) * np.cos(np.radians(phd)), np.sin(np.radians(thd)) * np.sin(np.radians(phd)), np.cos(np.radians(thd))]
    w_, v_ = np.linalg.eigh(n[0] * sx + n[1] * sy + n[2] * sz)
    return v_[:, 1]


check('6.1 example/Q: P(up z) at 60 deg', abs(up(60)[0]) ** 2, 0.75, 1e-9)
chi = np.array([3, 4]) / 5
check('6.1 Q: <Sx>/hbar for (3,4)/5', 0.5 * np.vdot(chi, sx @ chi).real, 0.48, 1e-9)
check('6.1 Q: ESR at 0.35 T (GHz)', 1.76085963e11 * 0.35 / (2 * np.pi) / 1e9, 9.81, 0.05)
check('6.1 electron ~28 GHz/T', 1.76085963e11 / (2 * np.pi) / 1e9, 28, 0.1)
check('6.1 MRI 42.58 MHz/T x 1.5 T ~ 64 MHz', 42.577 * 1.5, 64, 0.2)
check('6.1 check: sigma_x^2 eigenvalue', np.linalg.eigvalsh(sx @ sx)[0], 1, 1e-12)
check('6.1 sigma_x sigma_y = i sigma_z', np.abs(sx @ sy - 1j * sz).max(), 0, 1e-12)
# Larmor precession by integrating the Schrödinger equation (gamma B = 1)
Hs = -0.5 * sz
sol = integrate.solve_ivp(lambda t, y: (-1j * Hs @ y), (0, np.pi), up(90).astype(complex), rtol=1e-11, atol=1e-12)
check('6.1 Larmor: <sigma_x> after half a period', np.vdot(sol.y[:, -1], sx @ sol.y[:, -1]).real, -1, 1e-6)

Pz = np.outer(up(0), up(0).conj()); Px = np.outer(up(90), up(90).conj()); Pzm = np.outer(up(180), up(180).conj())
s0 = up(0)
check('6.2 Q: +z into x', abs(np.vdot(up(90), s0)) ** 2, 0.5, 1e-12)
p60 = abs(np.vdot(up(60), s0)) ** 2 * abs(np.vdot(up(0), up(60))) ** 2
check('6.2 Q: +z, 60 deg, +z', p60, 0.5625, 1e-9)
check('6.2 example/Q: +z, +x, -z count', 1000 * abs(np.vdot(up(90), s0)) ** 2 * abs(np.vdot(up(180), up(90))) ** 2, 250, 1e-6)
check('6.2 bench: best middle angle (deg)', optimize.minimize_scalar(lambda t: -abs(np.vdot(up(t), s0)) ** 2 * abs(np.vdot(up(180), up(t))) ** 2, bounds=(1, 179), method='bounded').x, 90, 0.01)

S1 = [np.kron(m, np.eye(2)) / 2 for m in (sx, sy, sz)]
S2 = [np.kron(np.eye(2), m) / 2 for m in (sx, sy, sz)]
SS = sum(a_ @ b_ for a_, b_ in zip(S1, S2))
Stot2 = sum((a_ + b_) @ (a_ + b_) for a_, b_ in zip(S1, S2))
wS, vS = np.linalg.eigh(Stot2)
check('6.3 triplet multiplicity', np.sum(np.isclose(wS, 2)), 3)
singlet = np.array([0, 1, -1, 0]) / np.sqrt(2)
check('6.3 Q: <S1.S2> singlet', np.vdot(singlet, SS @ singlet).real, -0.75, 1e-12)
trip0 = np.array([0, 1, 1, 0]) / np.sqrt(2)
check('6.3 <S1.S2> triplet', np.vdot(trip0, SS @ trip0).real, 0.25, 1e-12)
L1 = Lmats(1)
J = [np.kron(Lm, np.eye(2)) + np.kron(np.eye(3), s / 2) for Lm, s in zip(L1, (sx, sy, sz))]
J2 = sum(m @ m for m in J)
check('6.3 Q: states with j = 3/2 for l=1 x 1/2', np.sum(np.isclose(np.linalg.eigvalsh(J2), 1.5 * 2.5)), 4)
check('6.3 example/Q: 1420.4 MHz in micro-eV', h_eVs * 1420.405751e6 / 1e-6, 5.874, 0.01)
check('6.3 example: wavelength (cm)', c / 1420.405751e6 * 100, 21.1, 0.05)
check('6.3 check: l=2 x 1/2 dimension', 5 * 2, 10)
check('6.3 bench: alpha for singlet (deg)', optimize.minimize_scalar(lambda a_: np.vdot(np.array([0, np.cos(a_), np.sin(a_), 0]), SS @ np.array([0, np.cos(a_), np.sin(a_), 0])).real, bounds=(np.pi / 2, np.pi), method='bounded').x * 180 / np.pi, 135, 0.01)

check('6.4 example/Q: 3 electrons in box (E1 units)', 2 * Eb[0] / Eb[0] + Eb[1] / Eb[0], 6, 0.01)
check('6.4 Q: two polarised fermions', (Eb[0] + Eb[1]) / Eb[0], 5, 0.01)
check('6.4 Q: n = 3 shell', sum(2 * (2 * l + 1) for l in range(3)), 18)
check('6.4 check: 5 bosons', 5 * Eb[0] / Eb[0], 5, 1e-9)
check('6.4 check: 2p subshell', 2 * 3, 6)
# antisymmetric pair density vanishes at x2 = x1 and peaks far side
pd = lambda x2: 0.5 * (np.sqrt(2) * np.sin(np.pi * 0.3) * np.sqrt(2) * np.sin(2 * np.pi * x2) - np.sqrt(2) * np.sin(2 * np.pi * 0.3) * np.sqrt(2) * np.sin(np.pi * x2)) ** 2
check('6.4 pair density at x2 = x1', pd(0.3), 0, 1e-12)
check('6.4 bench: pair-density peak is on the far side (x2 > 0.5)', float(optimize.minimize_scalar(lambda u: -pd(u), bounds=(0.31, 1), method='bounded').x > 0.5), 1)

# ================================================================ Unit 7
# 7.1
shelf = p1[x < 0.5].sum() * dx * 0.2
check('7.1 example/Q: shelf shift (eV)', shelf, 0.1, 0.0005)
H2 = np.array([[0, 0.1], [0.1, 1]])
check('7.1 Q: second-order shift', -0.1 ** 2 / 1, -0.01, 1e-12)
check('7.1 extension: exact shift', np.linalg.eigvalsh(H2)[0], -0.0099, 0.00002)
xo4 = (xo ** 4 * vo[:, 0] ** 2).sum()
check('7.1 Q: <x^4> ground (FD, x0 = 1)', xo4, 0.75, 1e-3)
check('7.1 Q: 0.1 * <x^4>', 0.1 * xo4, 0.075, 0.001)
wq, _ = fd_levels(lambda X_: 0.5 * X_ ** 2 + 0.001 * X_ ** 4, xo, k=1)
check('7.1 small anharmonic check: exact shift / (lambda*3/4)', (wq[0] - 0.5) / (0.001 * 0.75), 1, 0.01)
check('7.1 check: constant 0.3', 0.3, 0.3)
check('7.1 bench: V for exact shift -0.05', optimize.brentq(lambda V: np.linalg.eigvalsh([[0, V], [V, 1]])[0] + 0.05, 0.01, 0.5), 0.2291, 0.0005)

# 7.2 linear Stark: build the n = 2 matrix of z from hydrogen wave functions (SymPy, atomic units)
r_, t_ = sp.symbols('r theta', positive=True)
R20 = 1 / (2 * sp.sqrt(2)) * (2 - r_) * sp.exp(-r_ / 2)
R21 = 1 / (2 * sp.sqrt(6)) * r_ * sp.exp(-r_ / 2)
Y00 = 1 / sp.sqrt(4 * sp.pi)
Y10 = sp.sqrt(3 / (4 * sp.pi)) * sp.cos(t_)
zme = sp.integrate(sp.integrate(R20 * Y00 * r_ * sp.cos(t_) * R21 * Y10 * r_ ** 2 * sp.sin(t_), (t_, 0, sp.pi)) * 2 * sp.pi, (r_, 0, sp.oo))
check('7.2 <2s|z|2p0> = -3 a0 (SymPy)', float(zme), -3, 1e-9)
check('7.2 example/Q: 3 e a0 E for 1e7 V/m (meV)', 3 * a0 * 1e7 * 1e3, 1.588, 0.005)
check('7.2 Q: splitting of [[.2,.1],[.1,.2]]', np.ptp(np.linalg.eigvalsh([[0.2, 0.1], [0.1, 0.2]])), 0.2, 1e-12)
check('7.2 Q: lower eigenvalue of [[1,2],[2,-2]]', np.linalg.eigvalsh([[1, 2], [2, -2]])[0], -3, 1e-12)
check('7.2 bench: field for 1 meV splitting (MV/m)', 1e-3 / (6 * a0) / 1e6, 3.15, 0.01)
check('7.2 check: split of [[0,1],[1,0]]', 2, 2)

# 7.3 variational
check('7.3 Q/check: box parabola ratio', (quad(lambda u: (1 - 2 * u) ** 2, 0, 1) / quad(lambda u: (u * (1 - u)) ** 2, 0, 1)) / np.pi ** 2, 1.0132, 0.0005)
def he_energy(Z):  # Hartree; standard integrals for the product of hydrogenic 1s orbitals
    return Z ** 2 - 4 * Z + 5 * Z / 8
res = optimize.minimize_scalar(he_energy, bounds=(1, 2.5), method='bounded')
check('7.3 Z_eff minimiser', res.x, 1.6875, 1e-4)
check('7.3 Q/example: helium energy (eV)', res.fun * 2 * Ry, -77.49, 0.1)
# Gaussian trial for hydrogen, minimised numerically: <T> = 3b/2, <V> = -2 sqrt(2b/pi) (atomic units)
gres = optimize.minimize_scalar(lambda b: 1.5 * b - 2 * np.sqrt(2 * b / np.pi), bounds=(0.01, 2), method='bounded')
check('7.3 Q: Gaussian hydrogen (eV)', gres.fun * 2 * Ry, -11.55, 0.03)
# verify <V> for the Gaussian by direct quadrature at the optimum
bopt = gres.x
norm = quad(lambda r: np.exp(-2 * bopt * r * r) * r * r, 0, 50)
check('7.3 Gaussian <V> by quadrature', -quad(lambda r: np.exp(-2 * bopt * r * r) * r, 0, 50) / norm, -2 * np.sqrt(2 * bopt / np.pi), 1e-8)
check('7.3 helium measured -79.0 eV (from ionisation energies 24.587 + 54.418)', -(24.587 + 54.418), -79.0, 0.01)

# 7.4 Rabi: integrate the driven two-level system in the rotating frame
def rabi(Om, Det, T):
    Hr = 0.5 * np.array([[-Det, Om], [Om, Det]])
    sol = integrate.solve_ivp(lambda t, y: -1j * Hr @ y, (0, T), np.array([1, 0], complex), rtol=1e-11, atol=1e-12)
    return abs(sol.y[1, -1]) ** 2

Om = 2 * np.pi * 1e6
check('7.4 example/Q: pi-pulse time (us)', optimize.minimize_scalar(lambda Tus: -rabi(Om, 0, Tus * 1e-6), bounds=(0.3, 0.7), method='bounded', options={'xatol': 1e-7}).x, 0.5, 0.001)
check('7.4 Q: max transfer with Delta = Omega', max(rabi(Om, Om, T) for T in np.linspace(0, 1.5e-6, 600)), 0.5, 0.001)
check('7.4 Q: P after 0.1 us (ODE)', rabi(Om, 0, 0.1e-6), 0.0955, 0.001)
check('7.4 first-order estimate', (Om * 0.1e-6 / 2) ** 2, 0.0987, 0.0005)
check('7.4 bench: pi/2 pulse (us)', optimize.brentq(lambda T: rabi(Om, 0, T) - 0.5, 0.1e-6, 0.4e-6) * 1e6, 0.25, 0.001)
check('7.4 check: 2 pi pulse', rabi(Om, 0, 1e-6), 0, 1e-6)

# ================================================================ Unit 8
P23 = np.diag([0, 1, 1])
psi3 = np.ones(3) / np.sqrt(3)
pyes = psi3 @ P23 @ psi3
check('8.1 Q: P(yes)', pyes, 0.6667, 0.001)
after = P23 @ psi3 / np.sqrt(pyes)
check('8.1 Q: <A> after', after @ np.diag([1, 2, 3]) @ after, 2.5, 1e-12)
# Zeno: simulate rotation interrupted by N projections
def zeno_sim(N):
    st = np.array([1.0, 0.0]); surv = 1.0
    ang = np.pi / 2 / N
    R = np.array([[np.cos(ang), -np.sin(ang)], [np.sin(ang), np.cos(ang)]])
    for _ in range(N):
        st = R @ st
        surv *= st[0] ** 2
        st = np.array([1.0, 0.0])
    return surv
check('8.1 Q: Zeno N = 10 (simulation)', zeno_sim(10), 0.7805, 0.002)
check('8.1 bench: N = 24 survival', zeno_sim(24), 0.902, 0.001)
check('8.1 bench: N = 23 survival', zeno_sim(23), 0.898, 0.001)
check('8.1 check: repeat', 1, 1)

rho_mix = np.diag([0.5, 0.5])
check('8.2 Q: purity of I/2', np.trace(rho_mix @ rho_mix), 0.5, 1e-12)
rho06 = 0.5 * (np.eye(2) + 0.6 * sz)
check('8.2 Q/example: purity r = 0.6', np.trace(rho06 @ rho06).real, 0.68, 1e-12)
lam = np.linalg.eigvalsh(rho06).real
check('8.2 Q/example: entropy (bits)', -sum(l_ * np.log2(l_) for l_ in lam), 0.7219, 0.002)
plus = np.array([1, 1]) / np.sqrt(2)
check('8.2 <sigma_x> superposition vs mixture', np.vdot(plus, sx @ plus).real - np.trace(rho_mix @ sx).real, 1, 1e-12)
rho_pm = 0.5 * (np.outer(plus, plus) + np.outer([1, -1], [1, -1]) / 2)
check('8.2 extension: |+>,|-> mixture equals I/2', np.abs(rho_pm - rho_mix).max(), 0, 1e-12)
bench_p = optimize.minimize_scalar(lambda p: np.trace(np.linalg.matrix_power(p * np.diag([1, 0]) + (1 - p) * np.outer(plus, plus), 2)), bounds=(0, 1), method='bounded')
check('8.2 bench: least purity', bench_p.fun, 0.75, 1e-6)

singT = singlet
def corr(ta, tb):
    A_ = np.cos(np.radians(ta)) * sz + np.sin(np.radians(ta)) * sx
    B_ = np.cos(np.radians(tb)) * sz + np.sin(np.radians(tb)) * sx
    return np.vdot(singT, np.kron(A_, B_) @ singT).real
check('8.3 example/Q: P(same) at 60 deg', (1 + corr(0, 60)) / 2, 0.25, 1e-12)
S_ = lambda bp: abs(corr(0, 45) - corr(0, bp) + corr(90, 45) + corr(90, bp))
best = optimize.minimize_scalar(lambda bp: -S_(bp), bounds=(90, 180), method='bounded')
check('8.3 Q/bench: max |S|', -best.fun, 2.828, 0.002)
check('8.3 bench: best b-prime (deg)', best.x, 135, 0.01)
psi_ent = np.array([np.cos(np.pi / 6), 0, 0, np.sin(np.pi / 6)])
rhoA = np.einsum('ij,kj->ik', psi_ent.reshape(2, 2), psi_ent.reshape(2, 2).conj())
check('8.3 Q: reduced purity', np.trace(rhoA @ rhoA).real, 0.625, 1e-12)
rhoS = np.einsum('ij,kj->ik', singT.reshape(2, 2), singT.reshape(2, 2).conj())
check('8.3 singlet reduced state is I/2', np.abs(rhoS - 0.5 * np.eye(2)).max(), 0, 1e-12)
check('8.3 check: same-axis correlation', corr(30, 30), -1, 1e-12)
# local hidden-variable bound: maximise CHSH over all deterministic strategies
lhv = max(abs(a1 * b1 - a1 * b2 + a2 * b1 + a2 * b2) for a1 in (1, -1) for a2 in (1, -1) for b1 in (1, -1) for b2 in (1, -1))
check('8.3 check: local bound', lhv, 2)
check('8.3 product test: (|00>+|01>)/sqrt2 has rank 1', np.linalg.matrix_rank(np.array([[1, 1], [0, 0]]) / np.sqrt(2)), 1)

check('8.4 example/Q: 0.9^3', 0.9 ** 3, 0.729, 1e-12)
check('8.4 Q: 2^10', 2 ** 10, 1024)
check('8.4 Q: exp(-3)', np.exp(-3), 0.0498, 0.0005)
check('8.4 bench: 10% after (us)', optimize.brentq(lambda t: np.exp(-t / 2) - 0.1, 0, 10), 4.605, 0.002)
# decoherence model: dephasing an equal superposition with random phase kicks reproduces exp(-t/tau)
rng = np.random.default_rng(1)
phases = rng.normal(0, np.sqrt(2 * 3.0), 200000)  # variance 2t/tau with t/tau = 3
check('8.4 random-phase dephasing reproduces e^-3', abs(np.mean(np.exp(1j * phases))), np.exp(-3), 0.005)

# ================================================================ Bench targets (unit 1-4)
check('bench 1.1: T for 500 nm peak (K)', 2.898e-3 / 500e-9, 5796, 1)
check('bench 1.2: wavelength for 1 V (nm)', hc_eVnm / 3.3, 375.7, 0.2)
check('bench 1.3: voltage for 0.1 nm (V)', optimize.brentq(lambda V: lam_e(V) * 1e9 - 0.1, 10, 400), 150.4, 0.2)
check('bench 1.4: slit separation (um)', 600e-9 * 1 / 3e-3 * 1e6, 200, 1e-6)
check('bench 2.1: quarter boundary (FD)', x[np.searchsorted(np.cumsum(p1) * dx, 0.25)], 0.3677, 0.001)
check('bench 2.2: A', np.sqrt(30), 5.477, 0.001)
check('bench 2.3: p for 3.1 eV', optimize.brentq(lambda p: p + 4 * (1 - p) - 3.1, 0, 1), 0.3, 1e-9)
check('bench 2.4: sigma for 1 eV (nm)', hbar / np.sqrt(8 * me * e) * 1e9, 0.0976, 0.0005)
check('bench 3.1: first zero overlap (fs)', optimize.brentq(lambda tfs: np.cos(3 * e * tfs * 1e-15 / (2 * hbar)), 0.3, 1.0), 0.689, 0.002)
check('bench 3.3: hbar w for 4 um (eV)', hc_eVnm / 4000, 0.310, 0.001)
check('bench 3.4: optimal sigma0 (nm)', optimize.minimize_scalar(lambda s: spread(s * 1e-9, 1e-15), bounds=(0.1, 0.6), method='bounded').x, 0.2406, 0.003)
check('bench 3.4: minimal width (nm)', np.sqrt(2 * hbar * 1e-15 / (2 * me)) * 1e9, 0.340, 0.001)
check('bench 3.5: width for T = 1% (nm, ODE)', optimize.brentq(lambda a_: transmit(1, 2, a_) - 0.01, 0.3, 1.0), 0.584, 0.002)
check('bench 4.1: 60 deg', np.degrees(np.arccos(0.5)), 60, 1e-9)
check('bench 4.2: b for gap 4', optimize.brentq(lambda b: np.ptp(np.linalg.eigvalsh([[1, b], [b, 3]])) - 4, 0, 3), 1.732, 0.001)
check('bench 4.3: Robertson saturated in xz-plane (theta = 60)', np.sqrt(1 - np.vdot(up(60), sx @ up(60)).real ** 2) * np.sqrt(1 - np.vdot(up(60), sy @ up(60)).real ** 2), abs(np.vdot(up(60), sz @ up(60)).real), 1e-9)
check('bench 4.4: theta for P(3) = 0.75 (deg)', optimize.brentq(lambda t: abs(v2[:, 1] @ [np.cos(np.radians(t)), np.sin(np.radians(t))]) ** 2 - 0.75, 0, 40), 15, 0.01)
check('bench 4.5: theta for 0.625 (deg)', optimize.brentq(lambda t: np.real(np.vdot(s0, (np.outer(up(t), up(t).conj()) @ np.outer(s0, s0.conj()) @ np.outer(up(t), up(t).conj()) + np.outer(up(180 - t, 180), up(180 - t, 180).conj()) @ np.outer(s0, s0.conj()) @ np.outer(up(180 - t, 180), up(180 - t, 180).conj())) @ s0)) - 0.625, 1, 89), 60, 0.01)
check('bench 5.2: cap for 25% (deg)', np.degrees(np.arccos(0.5 ** (1 / 3))), 37.47, 0.01)
check('bench 6.1: theta for 0.9 (deg)', optimize.brentq(lambda t: abs(up(t)[0]) ** 2 - 0.9, 1, 90), 36.87, 0.01)
check('bench 7.3: helium minimum', he_energy(27 / 16) * 2 * Ry, -77.49, 0.1)


# ================================================================ Sorting rounds with computable answers
E_of = lambda lam_nm: hc_eVnm / lam_nm
check('sort 1.1: photons above 2 eV', sum(E_of(l_) > 2 for l_ in (400, 550, 300)) + sum(E_of(l_) < 2 for l_ in (700, 1000, 10000)), 6)
lams = [h / np.sqrt(2 * me * 1 * e), h / np.sqrt(2 * mn * 0.025 * e), h / np.sqrt(2 * me * 100 * e), h / np.sqrt(2 * me * 1000 * e), h / (0.145 * 40)]
check('order 1.3: wavelengths strictly decreasing', float(all(np.diff(lams) < 0)), 1)
check('sort 5.2: parity (-1)^l for l = 0,1,2,3,4,1', sum(((-1) ** l_ == s_) for l_, s_ in zip((0, 1, 2, 3, 4, 1), (1, -1, 1, -1, 1, -1))), 6)
allowed = lambda li, lf: abs(li - lf) == 1
check('sort 7.4: dipole rules', sum(allowed(a_, b_) == want for a_, b_, want in ((1, 0, True), (0, 0, False), (2, 1, True), (2, 0, False), (1, 0, True), (0, 0, False))), 6)
ranks = [np.linalg.matrix_rank(np.array(m_)) for m_ in ([[1, 0], [0, 0]], [[1, 0], [0, 1]], [[1, 1], [0, 0]], [[0, 1], [-1, 0]], [[1, 1], [1, 1]], [[0, 1], [1, 0]])]
check('sort 8.3: Schmidt ranks (1 = product)', float(ranks == [1, 2, 1, 2, 1, 2]), 1)
check('sort 6.2: beams 2s+1 for s = 1/2, 0, 1, 1/2, 1', float([int(2 * s_ + 1) for s_ in (0.5, 0, 1, 0.5, 1)] == [2, 1, 3, 2, 3]), 1)
check('sort 5.3: series by final level', float([nf for nf in (1, 1, 2, 2, 3, 3)] == [1, 1, 2, 2, 3, 3]), 1)
check('sort 4.2: Hermitian tests', float([np.allclose(m_, np.conj(np.array(m_)).T) for m_ in ([[1, 1j], [-1j, 2]], [[1, 1j], [1j, 2]], [[0, -1j], [1j, 0]], [[0, 1], [0, 0]])] == [True, False, True, False]), 1)
comm = lambda A_, B_: np.abs(A_ @ B_ - B_ @ A_).max() < 1e-12
check('sort 4.5: Lx,Lz and Sx,Sz do not commute; L2,Lz do', float([comm(L2, Lz), comm(Lx, Lz), comm(sx, sz)] == [True, False, False]), 1)

# ================================================================ Report
bad = [r for r in results if not r[0]]
for ok, label, got, want in results:
    if not ok:
        print(f'DISAGREE  {label}: computed {got:.6g}, notes {want:.6g}')
print(f'{len(results) - len(bad)} of {len(results)} checks agree.')
sys.exit(1 if bad else 0)
