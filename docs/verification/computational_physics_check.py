#!/usr/bin/env python3
"""Independent verification of the Computational Physics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_cph_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 65 in all) is recomputed below in MANUAL, wherever possible by
   running the method itself rather than using the closed formula the
   notes give:
   - integrators are stepped, from general Butcher tableaus (RK4,
     Dormand–Prince) or from their update rules, and their periods,
     energy errors and stability limits are read from the simulation or
     from the eigenvalues of the one-step matrix found by root-finding;
   - Monte Carlo errors use exact variances found by quadrature and the
     binomial distribution, and the ten-ball volume uses the recursion
     V_n = 2π V_(n−2)/n;
   - the Ising numbers flip spins on an explicit lattice;
   - finite-difference stability limits are spectral radii of the actual
     update matrices on a periodic grid, and Jacobi, Gauss–Seidel and SOR
     sweep counts come from the eigenvalues of the 2401 × 2401 iteration
     matrices of the 50 × 50 problem;
   - the Lennard-Jones numbers use numerical minimisation and
     differentiation, and the thermal numbers integrate the Maxwell
     distribution;
   - the quantum numbers diagonalise the grid Hamiltonian, propagate a
     Gaussian by FFT, solve the barrier by matching plane waves, and step
     Crank–Nicolson on a grid.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Every sort and order item is decided by
   computation (tableaus, one-step determinants, amplification matrices,
   spectral radii, unitarity of propagators, chi-squared spreads).
4. Every practical model is rebuilt in Python: the Verlet pendulum, the
   SOR relaxation and the FTCS rod are reproduced and compared with the
   TypeScript output and with theory.

Run: python3 docs/verification/computational_physics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set CPH_QUIET=1 to print only failures and the summary.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, optimize, stats
from scipy.linalg import eigh_tridiagonal, expm

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('CPH_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_cph_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


KB = 1.380649e-23
AMU = 1.66053907e-27

# ------------------------------------------------------------ integrators

RK4 = (np.array([[0, 0, 0, 0], [0.5, 0, 0, 0], [0, 0.5, 0, 0], [0, 0, 1, 0]]), np.array([1, 2, 2, 1]) / 6)
HEUN = (np.array([[0, 0], [1, 0]]), np.array([0.5, 0.5]))
KUTTA3 = (np.array([[0, 0, 0], [0.5, 0, 0], [-1, 2, 0]]), np.array([1, 4, 1]) / 6)
EULER = (np.array([[0.0]]), np.array([1.0]))
DP5 = (np.array([
    [0, 0, 0, 0, 0, 0, 0],
    [1 / 5, 0, 0, 0, 0, 0, 0],
    [3 / 40, 9 / 40, 0, 0, 0, 0, 0],
    [44 / 45, -56 / 15, 32 / 9, 0, 0, 0, 0],
    [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729, 0, 0, 0],
    [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656, 0, 0],
    [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84, 0]]),
    np.array([35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84, 0]))


def erk_step(tab, f, t, y, h, counter=None):
    A, b = tab
    c = A.sum(axis=1)
    k = []
    for i in range(len(b)):
        yi = y + h * sum(A[i, j] * k[j] for j in range(i))
        k.append(f(t + c[i] * h, yi))
        if counter is not None:
            counter[0] += 1
    return y + h * sum(bi * ki for bi, ki in zip(b, k))


def erk_solve(tab, f, y0, T, n, counter=None):
    y, h = np.asarray(y0, dtype=complex if np.iscomplexobj(y0) else float), T / n
    for i in range(n):
        y = erk_step(tab, f, i * h, y, h, counter)
    return y


def empirical_order(tab):
    f = lambda t, y: -2 * t * y
    e = [abs(erk_solve(tab, f, 1.0, 1.0, n) - math.exp(-1)) for n in (40, 80)]
    return math.log2(e[0] / e[1])


def rk_amp(tab, z):
    """Amplification factor of an explicit RK method on y' = λy (z = λh), by stepping."""
    return erk_step(tab, lambda t, y: z * y, 0, 1 + 0j, 1.0)


def oscillator_step_matrix(step, h):
    """One-step matrix of a method on x'' = −x, found by stepping the unit vectors."""
    cols = [np.array(step(np.array(e, dtype=float), h)) for e in ([1, 0], [0, 1])]
    return np.array(cols).T


def verlet(z, h, counter=None):
    x, v = z
    a = -x
    v = v + 0.5 * h * a
    x = x + h * v
    a = -x
    if counter is not None:
        counter[0] += 1
    v = v + 0.5 * h * a
    return np.array([x, v])


def leapfrog(z, h):  # kick–drift–kick written as drift–kick–drift
    x, v = z
    x = x + 0.5 * h * v
    v = v - h * x
    x = x + 0.5 * h * v
    return np.array([x, v])


def euler_cromer(z, h):
    x, v = z
    v = v - h * x
    x = x + h * v
    return np.array([x, v])


def fwd_euler(z, h):
    x, v = z
    return np.array([x + h * v, v - h * x])


def bwd_euler(z, h):
    return np.linalg.solve(np.array([[1, -h], [h, 1]]), z)


def imp_midpoint(z, h):
    A = np.array([[0, 1], [-1, 0]])
    return np.linalg.solve(np.eye(2) - 0.5 * h * A, (np.eye(2) + 0.5 * h * A) @ z)


def rk_sys(tab):
    return lambda z, h: erk_step(tab, lambda t, y: np.array([y[1], -y[0]]), 0, z, h)


def verlet_energy_dev(h, periods=20):
    z, dev = np.array([1.0, 0.0]), 0.0
    for _ in range(int(periods * 2 * math.pi / h)):
        z = verlet(z, h)
        dev = max(dev, abs(0.5 * (z[0] ** 2 + z[1] ** 2) - 0.5) / 0.5)
    return dev


def verlet_period(h):
    """Period from linear interpolation of upward zero crossings of v."""
    z, t, prev, cross = np.array([1.0, 0.0]), 0.0, None, []
    while len(cross) < 6:
        zn = verlet(z, h)
        t += h
        if z[0] < 0 <= zn[0]:
            cross.append(t - h + h * (-z[0]) / (zn[0] - z[0]))
        z = zn
    # interpolation error is O(h^2) per crossing, so use the eigenvalue angle as well
    M = oscillator_step_matrix(verlet, h)
    ang = abs(np.angle(np.linalg.eigvals(M)[0]))
    return 2 * math.pi * h / ang, (cross[-1] - cross[0]) / (len(cross) - 1)


def spectral_radius(M):
    return max(abs(np.linalg.eigvals(M)))


def max_stable(amp_radius, lo, hi, slack=1e-12):
    """Largest step for which the spectral radius stays ≤ 1 (bisection).

    The leapfrog companion matrix has a Jordan block for the uniform mode
    (and for the shortest mode at the limit), so its computed radius can
    exceed 1 by about √ε there; it is tested with slack 10⁻⁶.
    """
    for _ in range(200):
        mid = 0.5 * (lo + hi)
        if amp_radius(mid) <= 1 + slack:
            lo = mid
        else:
            hi = mid
    return lo


# ------------------------------------------------------------ finite differences

def periodic_lap(N):
    L = -2 * np.eye(N) + np.eye(N, k=1) + np.eye(N, k=-1)
    L[0, -1] = L[-1, 0] = 1
    return L


def lap_d(N, d):
    L1, I = periodic_lap(N), np.eye(N)
    if d == 1:
        return L1
    if d == 2:
        return np.kron(L1, I) + np.kron(I, L1)
    return np.kron(np.kron(L1, I), I) + np.kron(np.kron(I, L1), I) + np.kron(np.kron(I, I), L1)


def diffusion_update(scheme, r, N=16):
    """The actual one-step update matrix of a diffusion scheme on a periodic grid (Δx = 1, Δt = r)."""
    if scheme.endswith('2D') or scheme == 'adi':
        L1, I = periodic_lap(8), np.eye(8)
        Lx, Ly = np.kron(L1, I), np.kron(I, L1)
        E = np.eye(64)
        if scheme == 'adi':
            h1 = np.linalg.solve(E - 0.5 * r * Lx, E + 0.5 * r * Ly)
            h2 = np.linalg.solve(E - 0.5 * r * Ly, E + 0.5 * r * Lx)
            return h2 @ h1
        return E + r * (Lx + Ly)
    L, E = periodic_lap(N), np.eye(N)
    if scheme == 'ftcs':
        return E + r * L
    if scheme.startswith('theta'):
        th = float(scheme[5:])
        return np.linalg.solve(E - th * r * L, E + (1 - th) * r * L)
    if scheme == 'rk4':
        Z = r * L
        return E + Z + Z @ Z / 2 + Z @ Z @ Z / 6 + Z @ Z @ Z @ Z / 24
    raise ValueError(scheme)


def unconditional(scheme):
    return all(spectral_radius(diffusion_update(scheme, r)) <= 1 + 1e-9 for r in np.logspace(-2, 3, 40))


def leapfrog_radius(d, C, N=8):
    L = lap_d(N, d)
    n = L.shape[0]
    Mx = np.block([[2 * np.eye(n) + C * C * L, -np.eye(n)], [np.eye(n), np.zeros((n, n))]])
    return spectral_radius(Mx)


def leapfrog_speed_ratio(P, C=0.5):
    """Speed ratio from the roots of the leapfrog recurrence for a mode with P points per wavelength."""
    k = 2 * math.pi / P
    lam = np.roots([1, -(2 - 4 * C * C * math.sin(k / 2) ** 2), 1])
    return abs(np.angle(lam[0])) / (C * k)


def sor_matrices(n):
    m = n - 1
    T = np.eye(m, k=1) + np.eye(m, k=-1)
    I = np.eye(m)
    A = np.kron(T, I) + np.kron(I, T)
    return np.tril(A), np.triu(A), 4 * np.eye(m * m), A


def sor_radius(n, w):
    L, U, D, _ = sor_matrices(n)
    return spectral_radius(np.linalg.solve(D - w * L, (1 - w) * D + w * U))


def jacobi_radius(n):
    m = n - 1
    mu = eigh_tridiagonal(np.zeros(m), np.ones(m - 1), eigvals_only=True)
    return 2 * max(abs(mu)) / 4


def young_omega(n):
    rj = jacobi_radius(n)
    return 2 / (1 + math.sqrt(1 - rj * rj))


SWEEPS = {}


def sweeps_for(label, rho):
    SWEEPS[label] = math.log(1e-6) / math.log(rho)
    return SWEEPS[label]


# ------------------------------------------------------------ Monte Carlo, Ising, molecular dynamics

P_CIRCLE = integrate.quad(lambda x: math.sqrt(1 - x * x), 0, 1)[0]  # π/4 by quadrature


def hit_miss_se(N):
    return 4 * stats.binom(int(N), P_CIRCLE).std() / int(N)


def mean_value_se(N):
    m1 = integrate.quad(lambda x: x ** 2, 0, 1)[0]
    m2 = integrate.quad(lambda x: x ** 4, 0, 1)[0]
    return math.sqrt(m2 - m1 * m1) / math.sqrt(N)


def ball_fraction(n):
    V = {0: 1.0, 1: 2.0}
    for k in range(2, n + 1):
        V[k] = 2 * math.pi * V[k - 2] / k
    return V[n] / 2 ** n


def park_miller(seed):
    s = seed % 2147483647

    def nxt():
        nonlocal s
        s = (s * 16807) % 2147483647
        return s
    return nxt


def lattice_energy(s):
    return -float(np.sum(s * np.roll(s, 1, 0)) + np.sum(s * np.roll(s, 1, 1)))


def flip_cost(s, i, j):
    t = s.copy()
    t[i, j] *= -1
    return lattice_energy(t) - lattice_energy(s)


def onsager(T):
    x = math.sinh(2 / T) ** -4
    return 0.0 if x >= 1 else (1 - x) ** 0.125


TC = root(lambda T: math.sinh(2 / T) - 1, 2, 2.5)


def lj(r):
    return 4 * (r ** -12 - r ** -6)


LJ_MIN = optimize.minimize_scalar(lj, bounds=(0.9, 1.5), method='bounded', options={'xatol': 1e-12}).x


def maxwell_vrms(T, m):
    a = m / (2 * KB * T)
    pdf = lambda v: 4 * math.pi * (a / math.pi) ** 1.5 * v * v * math.exp(-a * v * v)
    scale = math.sqrt(1 / a)
    return math.sqrt(integrate.quad(lambda v: v * v * pdf(v), 0, 20 * scale)[0])


# ------------------------------------------------------------ quantum

def box_ratio(N, n=1):
    """Grid / exact energy for level n in a box of width 1 with N interior points."""
    dx = 1 / (N + 1)
    e = eigh_tridiagonal(np.full(N, 1 / dx ** 2), np.full(N - 1, -0.5 / dx ** 2), eigvals_only=True, select='i', select_range=(n - 1, n - 1))[0]
    return e / (n * n * math.pi ** 2 / 2)


def ho_grid(nstates=6, Lx=12.0, N=2400):
    x = np.linspace(-Lx / 2, Lx / 2, N + 2)[1:-1]
    dx = x[1] - x[0]
    w, v = eigh_tridiagonal(1 / dx ** 2 + 0.5 * x * x, np.full(N - 1, -0.5 / dx ** 2), select='i', select_range=(0, nstates - 1))
    return w, v


def nodes(vec):
    big = vec[np.abs(vec) > 1e-6 * np.max(np.abs(vec))]
    return int(np.sum(np.sign(big[1:]) != np.sign(big[:-1])))


def fft_packet(t, k0=0.0, sigma0=1.0, L=400.0, N=8192):
    x = np.linspace(-L / 2, L / 2, N, endpoint=False)
    psi = np.exp(-x * x / (4 * sigma0 ** 2) + 1j * k0 * x)
    k = 2 * math.pi * np.fft.fftfreq(N, d=x[1] - x[0])
    psi = np.fft.ifft(np.exp(-0.5j * k * k * t) * np.fft.fft(psi))
    p = np.abs(psi) ** 2
    p /= p.sum()
    mean = float(np.sum(x * p))
    return mean, float(math.sqrt(np.sum((x - mean) ** 2 * p)))


def barrier_T(a, E=0.5, V0=1.0):
    """Transmission by matching ψ and ψ' at both edges (4 × 4 linear system)."""
    k, q = math.sqrt(2 * E), np.sqrt(complex(2 * (E - V0)))
    # unknowns r, B, C, t: ψ = e^{ikx} + r e^{-ikx}; B e^{iqx} + C e^{-iqx}; t e^{ikx}
    M = np.array([
        [-1, 1, 1, 0],
        [1j * k, 1j * q, -1j * q, 0],
        [0, np.exp(1j * q * a), np.exp(-1j * q * a), -np.exp(1j * k * a)],
        [0, 1j * q * np.exp(1j * q * a), -1j * q * np.exp(-1j * q * a), -1j * k * np.exp(1j * k * a)]], dtype=complex)
    rhs = np.array([1, 1j * k, 0, 0], dtype=complex)
    return float(abs(np.linalg.solve(M, rhs)[3]) ** 2)


def grid_H(N=60, seed=3):
    rng = np.random.default_rng(seed)
    dx = 0.2
    V = rng.uniform(0, 2, N)
    return np.diag(1 / dx ** 2 + V) + np.diag(np.full(N - 1, -0.5 / dx ** 2), 1) + np.diag(np.full(N - 1, -0.5 / dx ** 2), -1), V, dx


def propagators(dt=0.01):
    H, V, dx = grid_H()
    I = np.eye(len(V))
    T = H - np.diag(V)
    Z = -1j * H * dt
    return {
        'Crank–Nicolson (Cayley form)': np.linalg.solve(I + 0.5j * H * dt, I - 0.5j * H * dt),
        'Split-operator with exact phase factors': np.diag(np.exp(-0.5j * V * dt)) @ expm(-1j * T * dt) @ np.diag(np.exp(-0.5j * V * dt)),
        'Exact propagator e^(−iHΔt)': expm(-1j * H * dt),
        'Forward Euler': I + Z,
        'Backward Euler': np.linalg.inv(I - Z),
        'Classical RK4': I + Z + Z @ Z / 2 + Z @ Z @ Z / 6 + Z @ Z @ Z @ Z / 24,
        'Second-order Taylor series': I + Z + Z @ Z / 2,
    }


def unitarity_defect(U):
    return float(np.max(np.abs(U.conj().T @ U - np.eye(U.shape[0]))))


def cn_norm_after(steps=1000, N=200, dt=0.05):
    x = np.linspace(-20, 20, N)
    dx = x[1] - x[0]
    H = np.diag(1 / dx ** 2 + 0.05 * x * x) + np.diag(np.full(N - 1, -0.5 / dx ** 2), 1) + np.diag(np.full(N - 1, -0.5 / dx ** 2), -1)
    I = np.eye(N)
    U = np.linalg.solve(I + 0.5j * H * dt, I - 0.5j * H * dt)
    psi = np.exp(-(x - 3) ** 2 / 2 + 2j * x).astype(complex)
    psi /= math.sqrt(np.sum(np.abs(psi) ** 2))
    for _ in range(steps):
        psi = U @ psi
    return float(np.sum(np.abs(psi) ** 2))


def schrod_euler_growth(Edt=0.1, steps=100):
    psi = np.array([1 + 0j])
    for _ in range(steps):
        psi = psi + (-1j * Edt) * psi
    return float(abs(psi[0]) ** 2)


# ------------------------------------------------------------ numeric answers

FWD = lambda t, y: -y
EUL_OSC = oscillator_step_matrix(fwd_euler, 0.1)
COUNT_V = [0]
_z = np.array([1.0, 0.0])
for _ in range(10):
    _z = verlet(_z, 0.1, COUNT_V)
COUNT_RK = [0]
erk_solve(RK4, FWD, 1.0, 10.0, 100, COUNT_RK)
ISING10 = np.ones((10, 10))
ISING5 = np.ones((5, 5))
HO_W, HO_V = ho_grid()
L50 = sor_matrices(50)

MANUAL = [
    ('cph-u1-1-1', 'c0', erk_solve(EULER, FWD, 1.0, 1.0, 10), 'ten Euler steps by tableau'),
    ('cph-u1-1-1', 'c1', np.linalg.det(np.linalg.matrix_power(EUL_OSC, 100)), 'energy factor = det of 100 Euler steps'),
    ('cph-u1-1-1', 'q0', math.exp(-1) - erk_solve(EULER, FWD, 1.0, 1.0, 20), 'twenty Euler steps'),
    ('cph-u1-1-1', 'q1', (math.exp(-1) - erk_solve(EULER, FWD, 1.0, 1.0, 10)) / (math.exp(-1) - erk_solve(EULER, FWD, 1.0, 1.0, 20)), 'ratio of simulated errors'),
    ('cph-u1-1-1', 'q2', max_stable(lambda h: abs(rk_amp(EULER, -50 * h)), 0.001, 1), 'bisection on |amplification|'),
    ('cph-u1-1-2', 'c0', verlet_period(0.1)[0], 'eigenvalue angle of the Verlet step'),
    ('cph-u1-1-2', 'c1', max_stable(lambda h: spectral_radius(oscillator_step_matrix(verlet, 10 * h)), 0.001, 1), 'bisection on the step matrix (ω = 10)'),
    ('cph-u1-1-2', 'q0', 1000 * (abs(np.angle(np.linalg.eigvals(oscillator_step_matrix(verlet, 0.2))[0])) / 0.2 - 1), 'eigenvalue angle at h = 0.2'),
    ('cph-u1-1-2', 'q1', verlet_energy_dev(0.1), 'largest deviation over 20 periods'),
    ('cph-u1-1-2', 'q2', COUNT_V[0] / 10, 'force calls counted per step'),
    ('cph-u1-1-3', 'c0', erk_step(RK4, FWD, 0, 1.0, 0.1), 'RK4 tableau step'),
    ('cph-u1-1-3', 'c1', 2 ** empirical_order(RK4), '2^(measured order) on y′ = −2ty'),
    ('cph-u1-1-3', 'q0', 0.1 * (1e-6 / 1e-4) ** (1 / 5), 'step rule h(tol/err)^(1/(p+1))'),
    ('cph-u1-1-3', 'q1', COUNT_RK[0], 'f calls counted'),
    ('cph-u1-1-3', 'q2', max_stable(lambda h: abs(rk_amp(RK4, -100 * h)), 0.001, 0.05), 'bisection on |R(z)| from the tableau'),
    ('cph-u2-2-1', 'c0', hit_miss_se(10000), 'binomial std, π/4 by quadrature'),
    ('cph-u2-2-1', 'c1', park_miller(1)(), 'one generator step'),
    ('cph-u2-2-1', 'q0', mean_value_se(100), 'variance of x² by quadrature'),
    ('cph-u2-2-1', 'q1', root(lambda f: mean_value_se(100) / mean_value_se(100 * f) - 10, 2, 1000), 'root of a tenfold smaller error'),
    ('cph-u2-2-1', 'q2', ball_fraction(10), 'recursion V_n = 2πV_(n−2)/n'),
    ('cph-u2-2-2', 'c0', min(1, math.exp(-2)), 'Metropolis rule'),
    ('cph-u2-2-2', 'c1', 10000 / (1 + 2 * 4.5), 'N/(1 + 2τ)'),
    ('cph-u2-2-2', 'q0', integrate.quad(lambda x: x * x * math.exp(-x), 0, np.inf)[0] - integrate.quad(lambda x: x * math.exp(-x), 0, np.inf)[0] ** 2, 'variance of f/p = x under e^(−x)'),
    ('cph-u2-2-2', 'q1', min(1, math.exp(1)), 'Metropolis rule'),
    ('cph-u2-2-2', 'q2', root(lambda T: math.exp(-1 / T) - 0.5, 0.5, 5), 'root of e^(−1/kT) = 1/2'),
    ('cph-u2-2-3', 'c0', TC, 'root of sinh(2J/kT) = 1'),
    ('cph-u2-2-3', 'c1', flip_cost(ISING5, 2, 2), 'energy difference on a lattice'),
    ('cph-u2-2-3', 'q0', onsager(2.0), 'Onsager–Yang formula'),
    ('cph-u2-2-3', 'q1', lattice_energy(ISING10), 'bond sum on a 10 × 10 torus'),
    ('cph-u2-2-3', 'q2', math.exp(-flip_cost(ISING5, 2, 2) / TC), 'e^(−8J/kT_c) with the root T_c'),
    ('cph-u3-3-1', 'c0', 1e5 * max_stable(lambda dt: spectral_radius(diffusion_update('ftcs', dt / 1e-4)), 1e-7, 1e-3), 'bisection on the FTCS matrix'),
    ('cph-u3-3-1', 'c1', 1e3 * math.sqrt(2 * 1e-9 * 100), '√(2Dt)'),
    ('cph-u3-3-1', 'q0', min(np.linalg.eigvals(diffusion_update('ftcs', 0.6)).real), 'lowest eigenvalue of the FTCS matrix'),
    ('cph-u3-3-1', 'q1', (lambda lam: math.exp(-lam * 0.1))(-eigh_tridiagonal(np.full(1999, -2.0), np.ones(1998), eigvals_only=True)[-1] * 2000 ** 2), 'slowest fine-grid eigenvalue'),
    ('cph-u3-3-1', 'q2', round(1 / 5e-5), 'step count'),
    ('cph-u3-3-2', 'c0', young_omega(50), 'Young’s ω from the Jacobi eigenvalues'),
    ('cph-u3-3-2', 'c1', None, 'converged grid centre (set in main)'),
    ('cph-u3-3-2', 'q0', None, 'Jacobi iteration-matrix eigenvalues (set in main)'),
    ('cph-u3-3-2', 'q1', None, 'Gauss–Seidel iteration-matrix eigenvalues (set in main)'),
    ('cph-u3-3-2', 'q2', None, 'SOR iteration-matrix eigenvalues (set in main)'),
    ('cph-u3-3-3', 'c0', 1e5 * max_stable(lambda dt: leapfrog_radius(1, 340 * dt / 0.01), 1e-7, 1e-4, 1e-6), 'bisection on the leapfrog companion matrix'),
    ('cph-u3-3-3', 'c1', leapfrog_speed_ratio(8), 'roots of the leapfrog recurrence'),
    ('cph-u3-3-3', 'q0', 100 / (2 * 0.5), 'f = c/2L'),
    ('cph-u3-3-3', 'q1', max_stable(lambda C: leapfrog_radius(2, C), 0.1, 1.0, 1e-6), 'bisection on the 2D companion matrix'),
    ('cph-u3-3-3', 'q2', round(1 / 0.01), 'one cell per step'),
    ('cph-u4-4-1', 'c0', LJ_MIN, 'numerical minimisation'),
    ('cph-u4-4-1', 'c1', lj(2.5), 'direct evaluation'),
    ('cph-u4-4-1', 'q0', 0.3405 * LJ_MIN, 'scaled minimum'),
    ('cph-u4-4-1', 'q1', -(lj(1 + 1e-6) - lj(1 - 1e-6)) / 2e-6, 'numerical −dV/dr'),
    ('cph-u4-4-1', 'q2', sum(1 for i in range(1000) for j in range(i + 1, 1000)), 'pairs counted'),
    ('cph-u4-4-2', 'c0', maxwell_vrms(100, 6e-26) / maxwell_vrms(120, 6e-26), 'ratio of Maxwell rms speeds'),
    ('cph-u4-4-2', 'c1', 1e9 * 1.8e-17 / (6 * 1e-9), 'MSD = 6Dt in 3D'),
    ('cph-u4-4-2', 'q0', 1e21 * 0.5 * 6.63e-26 * maxwell_vrms(120, 6.63e-26) ** 2, '½m⟨v²⟩ from the Maxwell integral'),
    ('cph-u4-4-2', 'q1', maxwell_vrms(120, 39.948 * AMU), 'Maxwell integral'),
    ('cph-u4-4-2', 'q2', 1e6 * 10e-15 / 1e-9, 'steps × Δt'),
    ('cph-u5-5-1', 'c0', box_ratio(10), 'grid eigenvalue'),
    ('cph-u5-5-1', 'c1', HO_W[2], 'grid eigenvalue of the oscillator'),
    ('cph-u5-5-1', 'q0', nodes(HO_V[:, 4]), 'sign changes of the fifth grid eigenvector'),
    ('cph-u5-5-1', 'q1', (1 - box_ratio(20)) / (1 - box_ratio(41)), 'grid errors at Δx and Δx/2'),
    ('cph-u5-5-1', 'q2', 1e5 * (1 - box_ratio(100)), 'grid eigenvalue'),
    ('cph-u5-5-2', 'c0', schrod_euler_growth(), '100 explicit steps'),
    ('cph-u5-5-2', 'c1', fft_packet(4.0)[1], 'FFT propagation'),
    ('cph-u5-5-2', 'q0', fft_packet(2.0, k0=5.0)[0], 'FFT propagation'),
    ('cph-u5-5-2', 'q1', barrier_T(2.0), 'plane-wave matching'),
    ('cph-u5-5-2', 'q2', cn_norm_after(), '1000 Crank–Nicolson steps on a grid'),
]

PROSE = [
    ('1.1 the Euler error at h = 0.1 is 0.0192', 0.0192, math.exp(-1) - erk_solve(EULER, FWD, 1.0, 1.0, 10), 0.0001),
    ('1.1 Euler energy grows by 1.01 per step', 1.01, np.linalg.det(EUL_OSC), 1e-12),
    ('1.2 Verlet frequency 1.000417 at h = 0.1', 1.000417, abs(np.angle(np.linalg.eigvals(oscillator_step_matrix(verlet, 0.1))[0])) / 0.1, 1e-6),
    ('1.2 period about 0.04 % short', 0.04, 100 * (1 - verlet_period(0.1)[0] / (2 * math.pi)), 0.005),
    ('1.2 zero crossings agree with the eigenvalue period', verlet_period(0.1)[0], verlet_period(0.1)[1], 1e-3),
    ('1.2 energy within 0.25 % at h = 0.1', 0.25, 100 * verlet_energy_dev(0.1), 0.001),
    ('1.3 exact e^(−0.1) = 0.9048374', 0.9048374, math.exp(-0.1), 1e-7),
    ('1.3 RK4 stable for λh < 2.785', 2.785, max_stable(lambda z: abs(rk_amp(RK4, -z)), 0.1, 5), 0.0005),
    ('1.3 RK4 measured order 4', 4, empirical_order(RK4), 0.1),
    ('2.1 100 points give 0.030 for ∫x²', 0.030, mean_value_se(100), 0.0005),
    ('2.1 the ten-ball fills 0.25 % of its cube', 0.25, 100 * ball_fraction(10), 0.005),
    ('2.1 σ ∝ N^(−1/2): 100 × N cuts the error tenfold', 10, hit_miss_se(100) / hit_miss_se(10000), 1e-9),
    ('2.2 ΔE = 2kT is accepted 13.5 %', 13.5, 100 * math.exp(-2), 0.05),
    ('2.3 kT_c = 2/ln(1 + √2) ≈ 2.269', 2.269, TC, 0.0005),
    ('2.3 an 8J flip at T_c is accepted about 3 %', 3, 100 * math.exp(-8 / TC), 0.1),
    ('3.1 σ = 0.45 mm after 100 s', 0.45, 1e3 * math.sqrt(2e-7), 0.005),
    ('3.1 the mode halves at t ≈ 0.070', 0.070, math.log(2) / math.pi ** 2, 0.0005),
    ('3.2 cos(π/50) = 0.99803', 0.99803, jacobi_radius(50), 5e-6),
    ('3.2 optimal SOR about sixty times fewer sweeps than Jacobi', 60, None, 5),
    ('3.3 leapfrog limit 0.577 in 3D', 0.577, None, 0.0005),
    ('3.3 99 % speed needs about 11 points per wavelength', 11.1, root(lambda P: leapfrog_speed_ratio(P) - 0.99, 4, 40), 0.05),
    ('3.3 ωΔt = 0.3851 at 8 points', 0.3851, 0.5 * 2 * math.pi / 8 * leapfrog_speed_ratio(8), 0.0001),
    ('4.1 argon minimum 0.382 nm', 0.382, 0.3405 * LJ_MIN, 0.0005),
    ('4.2 temperature fluctuation 2.6 % for 1000 atoms', 2.6, 100 * stats.chi2(3000).std() / stats.chi2(3000).mean(), 0.05),
    ('4.2 rms speed of argon ≈ 274 m/s at 120 K', 274, maxwell_vrms(120, 39.948 * AMU), 0.5),
    ('5.1 N = 10 is 0.68 % low', 0.68, 100 * (1 - box_ratio(10)), 0.005),
    ('5.1 oscillator levels 0.5 and 1.5', 2.0, HO_W[0] + HO_W[1], 1e-4),
    ('5.2 √5 ≈ 2.24 at t = 4', 2.24, fft_packet(4.0)[1], 0.005),
    ('5.2 T ≈ 0.071 for width 2', 0.071, barrier_T(2.0), 0.0005),
    ('5.2 sinh²2 = 13.15', 13.15, math.sinh(2) ** 2, 0.005),
]

SOLVE = {
    ('cph-u1-1-1', 0): (1.5, root(lambda h: abs(np.linalg.det(oscillator_step_matrix(fwd_euler, h))) ** (10 / h) - 1.5, 0.005, 0.3)),
    ('cph-u1-1-2', 0): (0.1, root(lambda h: 100 * (abs(np.angle(np.linalg.eigvals(oscillator_step_matrix(verlet, h))[0])) / h - 1) - 0.1, 0.01, 1)),
    ('cph-u1-1-3', 0): (-8.0, min(range(3, 60), key=lambda n: abs(math.log10(abs(erk_solve(RK4, FWD, 1.0, 1.0, n) - math.exp(-1))) + 8))),
    ('cph-u2-2-1', 0): (0.01, root(lambda N: 4 * math.sqrt(P_CIRCLE * (1 - P_CIRCLE) / N) - 0.01, 1000, 1e6)),
    ('cph-u2-2-2', 0): (0.25, root(lambda T: math.exp(-1 / T) - 0.25, 0.1, 5)),
    ('cph-u2-2-3', 0): (0.8, root(lambda T: onsager(T) - 0.8, 1.5, 2.26)),
    ('cph-u3-3-1', 0): (0.5, root(lambda t: math.exp(-t * -eigh_tridiagonal(np.full(1999, -2.0), np.ones(1998), eigvals_only=True)[-1] * 2000 ** 2) - 0.5, 0.01, 0.3)),
    ('cph-u3-3-2', 0): (1.9, min(range(20, 200), key=lambda n: abs(young_omega(n) - 1.9))),
    ('cph-u3-3-3', 0): (0.99, root(lambda P: leapfrog_speed_ratio(P) - 0.99, 4, 40)),
    ('cph-u4-4-1', 0): (-0.5, root(lambda r: lj(r) + 0.5, LJ_MIN, 3)),
    ('cph-u4-4-2', 0): (300.0, root(lambda T: maxwell_vrms(T, 39.948 * AMU) - 300, 50, 400)),
    ('cph-u5-5-1', 0): (0.001, min(n for n in range(3, 200) if 1 - box_ratio(n) < 0.001)),
    ('cph-u5-5-2', 0): (0.01, root(lambda a: barrier_T(a) - 0.01, 1, 6)),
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

# Each integrator's stages: Butcher (or partitioned) matrices. A method is
# explicit when every stage depends only on earlier stages (strictly lower
# triangular), implicit when some stage depends on itself or later stages.
STAGE_MATRICES = {
    'Forward Euler': [EULER[0]],
    'Euler–Cromer': [np.array([[0, 0], [1, 0]])],  # v from old x, then x from new v
    'Velocity Verlet': [np.array([[0, 0, 0], [1, 0, 0], [0, 1, 0]])],  # half kick, drift, half kick with new force
    'Classical RK4': [RK4[0]],
    'Backward Euler': [np.array([[1.0]])],
    'Crank–Nicolson': [np.array([[0, 0], [0.5, 0.5]])],
    'Trapezoidal rule': [np.array([[0, 0], [0.5, 0.5]])],
    'Implicit midpoint rule': [np.array([[0.5]])],
}

OSC_METHODS = {
    'Velocity Verlet': verlet,
    'Leapfrog': leapfrog,
    'Euler–Cromer': euler_cromer,
    'Implicit midpoint rule': imp_midpoint,
    'Forward Euler': fwd_euler,
    'Backward Euler': bwd_euler,
    'Classical RK4': rk_sys(RK4),
    'Heun’s method': rk_sys(HEUN),
}

ORDER_TABS = {
    'Forward Euler': EULER,
    'Heun’s method': HEUN,
    'Kutta’s third-order method': KUTTA3,
    'Classical RK4': RK4,
    'Dormand–Prince fifth-order solution': DP5,
}

DIFF_SCHEMES = {
    'Crank–Nicolson': 'theta0.5',
    'Backward Euler in time (BTCS)': 'theta1',
    'Peaceman–Rachford ADI in 2D': 'adi',
    'θ-method with θ = 0.75': 'theta0.75',
    'FTCS in 1D': 'ftcs',
    'FTCS in 2D': 'ftcs2D',
    'RK4 in time with centred space': 'rk4',
    'θ-method with θ = 0.25': 'theta0.25',
}


def digits(s):
    return int(''.join(ch for ch in s if ch.isdigit()))


def se_item(s):
    N = digits(s.split('N = ')[1])
    return mean_value_se(N) if s.startswith('∫') else hit_miss_se(N)


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def sort_by(tid, decide, note):
        for name, b in L[(tid, 1)]['items']:
            got = decide(name)
            record(tid, f'sort: {name}', got == b, f'{note} gives bin {got}')

    sort_by('cph-u1-1-1', lambda n: 0 if all(np.allclose(np.triu(A), 0) for A in STAGE_MATRICES[n]) else 1, 'stage matrix strictly lower triangular')
    sort_by('cph-u1-1-2', lambda n: 0 if abs(np.linalg.det(oscillator_step_matrix(OSC_METHODS[n], 0.3)) - 1) < 1e-12 else 1, 'det of the one-step map = 1')
    order_is('cph-u1-1-3', lambda s: empirical_order(ORDER_TABS[s]), 'measured order')
    record('cph-u1-1-3', 'Dormand–Prince weights sum to 1', abs(DP5[1].sum() - 1) < 1e-12, f'{DP5[1].sum():.15f}')
    order_is('cph-u2-2-1', lambda s: se_item(s), 'standard error')
    sort_by('cph-u2-2-2', lambda n: 0 if min(1, math.exp(-float(n.split('= ')[1].replace('−', '-').replace('+', '')))) == 1 else 1, 'min(1, e^(−ΔE/kT))')
    order_is('cph-u2-2-3', lambda s: onsager(float(s.split('= ')[1].rstrip('J'))), 'Onsager magnetisation')
    sort_by('cph-u3-3-1', lambda n: 0 if unconditional(DIFF_SCHEMES[n]) else 1, 'spectral radius ≤ 1 for r up to 1000')
    order_is('cph-u3-3-2', lambda s: SWEEPS[s], 'sweeps from iteration-matrix eigenvalues')

    def leap(n):
        d = int(n[0])
        C = float(n.split('C = ')[1])
        return 0 if leapfrog_radius(d, C) <= 1 + 1e-6 else 1
    sort_by('cph-u3-3-3', leap, 'companion-matrix spectral radius')
    lj_facts = {
        'Position of the minimum': ('r = 2^(1/6) σ', abs(LJ_MIN - 2 ** (1 / 6)) < 1e-6),
        'Depth of the well': ('V = −ε', abs(lj(LJ_MIN) + 1) < 1e-9),
        'Where V crosses zero': ('r = σ', abs(root(lj, 0.9, 1.1) - 1) < 1e-9),
        'Short-range repulsion': ('the term in r⁻¹²', 4 * 0.5 ** -12 > 4 * 0.5 ** -6),
        'Van der Waals attraction': ('the term in r⁻⁶', 4 * 3.0 ** -6 > 4 * 3.0 ** -12),
    }
    pairs = L[('cph-u4-4-1', 1)]['pairs']
    record('cph-u4-4-1', 'match answers are distinct', len({p[1] for p in pairs}) == len(pairs))
    for a, bb in pairs:
        want, ok = lj_facts[a]
        record('cph-u4-4-1', f'match: {a}', bb == want and ok, 'numerical minimum, root and term sizes')
    order_is('cph-u4-4-2', lambda s: (lambda N: stats.chi2(3 * N).std() / stats.chi2(3 * N).mean())(digits(s.split('atoms')[0])), 'chi-squared spread of 3N kinetic terms')

    def box_e(s):
        n = int(s.split('n = ')[1].split(',')[0])
        Lb = float(s.split('L = ')[1])
        return box_ratio(400, n) * n * n * math.pi ** 2 / 2 / Lb ** 2
    order_is('cph-u5-5-1', box_e, 'grid eigenvalue × n²π²/2L²')
    props = propagators()
    sort_by('cph-u5-5-2', lambda n: 0 if unitarity_defect(props[n]) < 1e-10 else 1, '‖U†U − I‖')


# ------------------------------------------------------------ practicals

def pend_py(h, theta0=1.0, tEnd=50):
    steps = round(tEnd / h)
    th, w = theta0, 0.0
    E0 = 1 - math.cos(th)
    a = -math.sin(th)
    devs = []
    for _ in range(steps):
        w += 0.5 * h * a
        th += h * w
        a = -math.sin(th)
        w += 0.5 * h * a
        devs.append(abs(0.5 * w * w + 1 - math.cos(th) - E0) / E0)
    return max(devs), max(devs[: steps // 2]), max(devs[steps // 2:])


def sor_py(w, n=20, tol=1e-6):
    V = np.zeros((n + 1, n + 1))
    V[n, 1:n] = 1
    sweeps = 0
    while True:
        big = 0.0
        for i in range(1, n):
            for j in range(1, n):
                d = w * (0.25 * (V[i + 1, j] + V[i - 1, j] + V[i, j + 1] + V[i, j - 1]) - V[i, j])
                V[i, j] += d
                big = max(big, abs(d))
        sweeps += 1
        if big < tol or sweeps >= 5000:
            return sweeps, V[n // 2, n // 2]


def laplace_direct(n):
    L, U, D, A = sor_matrices(n)
    m = n - 1
    b = np.zeros(m * m)
    for j in range(m):
        b[(m - 1) * m + j] = 1  # neighbours on the top edge (V = 1)
    v = np.linalg.solve(D - A, b)
    return v.reshape(m, m)[m // 2, m // 2] if m % 2 else v.reshape(m, m)[n // 2 - 1, n // 2 - 1]


def ftcs_py(r, N=20, tEnd=0.05, kick=1e-3):
    dx = 1 / N
    u = np.array([0 if j in (0, N) else math.sin(math.pi * j * dx) + kick * (1 if j % 2 else -1) for j in range(N + 1)])
    dt, t, steps = r * dx * dx, 0.0, 0
    while t < tEnd - 1e-12:
        h = min(dt, tEnd - t)
        rh = h / (dx * dx)
        nu = u.copy()
        nu[1:N] = u[1:N] + rh * (u[2:] - 2 * u[1:N] + u[:N - 1])
        u = nu
        t += h
        steps += 1
    x = np.arange(N + 1) * dx
    return steps, float(np.max(np.abs(u - math.exp(-math.pi ** 2 * tEnd) * np.sin(math.pi * x))))


def practical_checks(P):
    for r in P['pend']:
        mx, first, second = pend_py(r['h'])
        record('pendulum', f"h = {r['h']}: Python rebuild matches", math.isclose(mx, r['maxDev'], rel_tol=1e-9), f'{mx:.8g} vs {r["maxDev"]:.8g}')
        record('pendulum', f"h = {r['h']}: error does not grow (second half ≤ 1.05 × first)", second <= 1.05 * first, f'{first:.3g}, {second:.3g}')
    sc = [r['scaled'] for r in P['pend']]
    record('pendulum', 'error/h² constant to 1 %', max(sc) / min(sc) < 1.01, str([round(s, 5) for s in sc]))
    centre = laplace_direct(20)
    record('sor', 'direct solve gives a centre of exactly 1/4', abs(centre - 0.25) < 1e-12, f'{centre:.15f}')
    sw = {}
    for r in P['sor']:
        s, c = sor_py(r['w'])
        sw[r['w']] = s
        record('sor', f"ω = {r['w']}: Python rebuild matches", s == r['sweeps'] and math.isclose(c, r['centre'], rel_tol=1e-9), f'{s} vs {r["sweeps"]}')
        record('sor', f"ω = {r['w']}: centre within 10⁻⁴ of the direct solve", abs(c - centre) < 1e-4, f'{c:.6f}')
    record('sor', 'fewest sweeps at ω = 1.73', sw[1.73] == min(sw.values()), str(sw))
    scan = {round(w, 2): sor_py(w)[0] for w in np.arange(1.60, 1.86, 0.01)}
    best = min(scan, key=scan.get)
    record('sor', 'scan minimum within 0.05 of 2/(1 + sin(π/20))', abs(best - young_omega(20)) < 0.05, f'best {best}, {scan[best]} sweeps; Young {young_omega(20):.4f}')
    for r in P['ftcs']:
        steps, err = ftcs_py(r['r'])
        record('ftcs', f"r = {r['r']}: Python rebuild matches", steps == r['steps'] and math.isclose(err, r['err'], rel_tol=1e-9), f'{err:.6g} vs {r["err"]:.6g}')
        N = 20
        Mx = np.eye(N - 1) + r['r'] * (-2 * np.eye(N - 1) + np.eye(N - 1, k=1) + np.eye(N - 1, k=-1))
        lo = min(np.linalg.eigvalsh(Mx))
        record('ftcs', f"r = {r['r']}: G equals the lowest eigenvalue of the update matrix", abs(lo - r['G']) < 1e-12, f'{lo:.6f} vs {r["G"]:.6f}')
    errs = {r['r']: r['err'] for r in P['ftcs']}
    record('ftcs', 'stable runs stay below 0.005 and r = 0.55 exceeds 0.05', max(errs[0.25], errs[0.45], errs[0.5]) < 0.005 and errs[0.55] > 0.05, str({k: f'{v:.3g}' for k, v in errs.items()}))


# ------------------------------------------------------------ main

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


def fill_iterative():
    """The 50 × 50 Laplace numbers: eigenvalues of the actual iteration matrices."""
    w_opt = young_omega(50)
    L, U, D, A = L50
    jac = spectral_radius(np.linalg.solve(D, L + U))
    vals = {
        'Jacobi': sweeps_for('Jacobi', jac),
        'Gauss–Seidel': sweeps_for('Gauss–Seidel', sor_radius(50, 1.0)),
        'SOR with ω = 1.5': sweeps_for('SOR with ω = 1.5', sor_radius(50, 1.5)),
        'SOR with ω = 1.95': sweeps_for('SOR with ω = 1.95', sor_radius(50, 1.95)),
        'SOR with the optimal ω': sweeps_for('SOR with the optimal ω', sor_radius(50, w_opt)),
    }
    fill = {('cph-u3-3-2', 'c1'): laplace_direct(50), ('cph-u3-3-2', 'q0'): vals['Jacobi'],
            ('cph-u3-3-2', 'q1'): vals['Gauss–Seidel'], ('cph-u3-3-2', 'q2'): vals['SOR with the optimal ω']}
    for i, (t, s, v, lab) in enumerate(MANUAL):
        if (t, s) in fill:
            MANUAL[i] = (t, s, fill[(t, s)], lab)
    for i, (w, st, c, tol) in enumerate(PROSE):
        if w.startswith('3.2 optimal'):
            PROSE[i] = (w, st, vals['Jacobi'] / vals['SOR with the optimal ω'], tol)
        if w.startswith('3.3 leapfrog limit'):
            PROSE[i] = (w, st, max_stable(lambda C: leapfrog_radius(3, C), 0.1, 1.0, 1e-6), tol)


def main():
    data = load()
    fill_iterative()
    claimed = note_values(data['notes'])
    covered = set()
    for topic, slot, value, label in MANUAL:
        key = (topic, slot)
        if key not in claimed:
            record(topic, f'{slot} {label}: no such numeric answer', False)
            continue
        covered.add(key)
        num, tol = claimed[key]
        value = float(np.real(value))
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
