#!/usr/bin/env python3
"""Independent verification of the nine hands-on practicals for Linear
Algebra, Multivariable Calculus and Differential Equations.

1. dump_math_practicals.ts runs the browser models through vite-node and
   prints their outputs as JSON, together with every seeded parameter
   (matrix orientation, starting angle, a and c, gamma, ...).
2. This script recomputes each output from the same parameters with code
   written separately in NumPy and SciPy (eigh, invhilbert, solve_ivp with
   tight tolerances, quad and dblquad, brentq), and checks every
   mathematical claim the practicals make: the power-iteration count
   formula, cond(H) x eps, the PageRank eigenvector and the 1/sqrt(N) law,
   16/3, the best gradient-descent step, Green's theorem and the 1/n^2 gap,
   the Lotka-Volterra linear period, the resonance formula and the SIR
   final-size equation.
3. Random experiments are re-simulated with NumPy's own generator, so the
   statistics are checked, not just the arithmetic.

Run: python3 docs/verification/math_practicals_check.py
Needs: Node (for vite-node) and Python 3.10+ with NumPy and SciPy.
Set MATHP_QUIET=1 to print only failures.
"""
import json
import math
import os
import subprocess
import sys

import numpy as np
from scipy import integrate, linalg, optimize

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = os.environ.get('MATHP_QUIET') == '1'
RESULTS = []


def record(group, label, ok, detail=''):
    RESULTS.append((group, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'ok ' if ok else 'FAIL'} [{group}] {label} {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_math_practicals.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------- LA ----
def check_power(rows):
    for row in rows:
        r, th, a0 = row['r'], row['theta'], row['a0']
        v1 = np.array([math.cos(th), math.sin(th)])
        v2 = np.array([-math.sin(th), math.cos(th)])
        A = 3 * (np.outer(v1, v1) + r * np.outer(v2, v2))
        w, V = np.linalg.eigh(A)
        top = V[:, np.argmax(w)]
        x = math.cos(a0) * v1 + math.sin(a0) * v2
        k = 0
        while True:
            s = abs(top[0] * x[1] - top[1] * x[0]) / np.linalg.norm(x)
            if s < 1e-6:
                break
            x = A @ x
            x /= np.linalg.norm(x)
            k += 1
        theory = math.log(1e-6 / math.tan(a0)) / math.log(r)
        record('power-iteration', f"seed {row['seed']} r={r}: steps", k == row['k'] == math.ceil(theory), f"js {row['k']} numpy {k} ceil(theory) {math.ceil(theory)}")
        record('power-iteration', f"seed {row['seed']} r={r}: eigenvalues 3 and 3r, Rayleigh quotient", abs(max(w) - 3) < 1e-12 and abs(min(w) - 3 * r) < 1e-12 and abs(row['rayleigh'] - 3) < 1e-9)
    ks = {r: np.mean([x['k'] for x in rows if x['r'] == r]) for r in (0.2, 0.5, 0.7, 0.9)}
    record('power-iteration', 'mean steps grow as r approaches 1', ks[0.2] < ks[0.5] < ks[0.7] < ks[0.9], str({k: round(v, 1) for k, v in ks.items()}))


def ge_pp(A, b):
    """Gaussian elimination with partial pivoting, written separately."""
    A = [list(map(float, r)) for r in A]
    b = list(map(float, b))
    n = len(b)
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(A[r][c]))
        A[c], A[p] = A[p], A[c]
        b[c], b[p] = b[p], b[c]
        for r in range(c + 1, n):
            m = A[r][c] / A[c][c]
            for k in range(c, n):
                A[r][k] -= m * A[c][k]
            b[r] -= m * b[c]
    x = [0.0] * n
    for r in range(n - 1, -1, -1):
        x[r] = (b[r] - sum(A[r][k] * x[k] for k in range(r + 1, n))) / A[r][r]
    return np.array(x)


def check_hilbert(rows):
    eps = np.finfo(float).eps
    for n in sorted({x['n'] for x in rows}):
        row = next(x for x in rows if x['n'] == n)
        inv = linalg.invhilbert(n, exact=True)
        same = all(int(inv[i][j]) == round(row['inv'][i][j]) for i in range(n) for j in range(n))
        record('hilbert-condition', f'n={n}: inverse equals scipy invhilbert(exact=True)', same)
        H = linalg.hilbert(n)
        cond = np.abs(H).sum(axis=1).max() * max(sum(abs(int(v)) for v in r_) for r_ in inv)
        record('hilbert-condition', f'n={n}: cond_inf', abs(cond / row['cond'] - 1) < 1e-12, f'{row["cond"]:.4e}')
    errs = {}
    for row in rows:
        n = row['n']
        H = linalg.hilbert(n)
        xt = np.array(row['xt'])
        b = np.array([sum(H[i][j] * xt[j] for j in range(n)) for i in range(n)])
        x = np.linalg.solve(H, b)
        e_np = np.abs(x - xt).max() / np.abs(xt).max()
        e_ge = np.abs(ge_pp(H, b) - xt).max() / np.abs(xt).max()
        bound = row['cond'] * eps
        ok = row['err'] < 10 * bound and e_np < 10 * bound and row['res'] < 1e-14 and abs(math.log10(row['err']) - math.log10(e_ge)) < 0.5
        record('hilbert-condition', f"n={n} seed {row['seed']}: JS and LAPACK errors below 10 cond eps, residual tiny, JS matches a separate GEPP", ok, f"js {row['err']:.2e} gepp {e_ge:.2e} lapack {e_np:.2e} bound {bound:.2e}")
        errs.setdefault(n, []).append(math.log10(row['err']))
    means = [np.mean(errs[n]) for n in sorted(errs)]
    record('hilbert-condition', 'mean log error rises with n', all(b > a for a, b in zip(means, means[1:])), str([round(m, 2) for m in means]))


def check_surfer(d):
    links, damp = d['links'], d['damp']
    n = len(links)
    G = np.zeros((n, n))
    for i, out in enumerate(links):
        for j in range(n):
            follow = (1 / len(out) if j in out else 0) if out else 1 / n
            G[i, j] = (1 - damp) / n + damp * follow
    w, V = np.linalg.eig(G.T)
    p = np.real(V[:, np.argmin(abs(w - 1))])
    p /= p.sum()
    record('pagerank-surfer', 'PageRank equals the eigenvector of G^T for eigenvalue 1', np.abs(p - np.array(d['pagerank'])).max() < 1e-12, np.round(p, 4).tolist())
    record('pagerank-surfer', 'second eigenvalue modulus at most 0.85 (Google matrix)', sorted(abs(w))[-2] <= damp + 1e-12, f'{sorted(abs(w))[-2]:.4f}')
    rng = np.random.default_rng(20261203)

    def walk(N):
        at, counts = 0, np.zeros(n)
        u = rng.random((N, 2))
        for s in range(N):
            out = links[at]
            if u[s, 0] < 1 - damp or not out:
                at = int(u[s, 1] * n)
            else:
                at = out[int(u[s, 1] * len(out))]
            counts[at] += 1
        return counts / N

    scaled = []
    for N in (100, 1000, 10000, 100000):
        reps = 40 if N < 100000 else 12
        tv = np.mean([0.5 * np.abs(walk(N) - p).sum() for _ in range(reps)])
        scaled.append(tv * math.sqrt(N))
        js = np.mean([0.5 * np.abs(np.array(r['f']) - p).sum() for r in d['runs'] if r['N'] == N])
        record('pagerank-surfer', f'N={N}: JS and NumPy walks give similar distances', abs(math.log10(js) - math.log10(tv)) < 0.3, f'js {js:.4f} numpy {tv:.4f}')
    c = float(np.mean(scaled))
    record('pagerank-surfer', 'distance x sqrt(N) is roughly constant (1/sqrt(N) law)', max(scaled) / min(scaled) < 1.4, str([round(s, 3) for s in scaled]))
    record('pagerank-surfer', 'reference constant TV_CONST within 20% of the simulated one', abs(d['tvConst'] / c - 1) < 0.2, f'TV_CONST {d["tvConst"]} simulated {c:.3f}')


# --------------------------------------------------------------- MVC ----
def check_stein(rows):
    exact, _ = integrate.quad(lambda x: 4 * (1 - x * x), -1, 1)
    record('steinmetz-volume', 'slicing integral equals 16/3', abs(exact - 16 / 3) < 1e-12, f'{exact:.12f}')
    tpl, _ = integrate.tplquad(lambda z, y, x: 1.0, -1, 1, lambda x: -math.sqrt(1 - x * x), lambda x: math.sqrt(1 - x * x), lambda x, y: -math.sqrt(1 - x * x), lambda x, y: math.sqrt(1 - x * x))
    record('steinmetz-volume', 'triple integral (tplquad) equals 16/3', abs(tpl - 16 / 3) < 1e-8, f'{tpl:.10f}')
    rng = np.random.default_rng(7)
    P = rng.uniform(-1, 1, (2_000_000, 3))
    hit = (P[:, 0] ** 2 + P[:, 1] ** 2 <= 1) & (P[:, 0] ** 2 + P[:, 2] ** 2 <= 1)
    V = 8 * hit.mean()
    se = 8 * math.sqrt(hit.mean() * (1 - hit.mean()) / len(hit))
    record('steinmetz-volume', 'NumPy Monte Carlo (2e6 points) within 4 SE of 16/3', abs(V - 16 / 3) < 4 * se, f'{V:.4f} +- {se:.4f}')
    for row in rows:
        p = row['V'] / 8
        se_ok = abs(row['se'] - 8 * math.sqrt(p * (1 - p) / row['N'])) < 1e-12
        record('steinmetz-volume', f"N={row['N']} seed {row['seed']}: within 4 SE of 16/3, SE formula", se_ok and abs(row['V'] - 16 / 3) < 4 * row['se'], f"{row['V']:.4f} +- {row['se']:.4f}")


def gd_steps(kappa, eta, phi):
    """Separately written descent loop (plain floats for speed)."""
    x, y = math.cos(phi), math.sin(phi)
    g0 = math.hypot(x, kappa * y)
    k = 0
    while math.hypot(x, kappa * y) >= 1e-6 * g0 and k < 3000:
        x, y = (1 - eta) * x, (1 - eta * kappa) * y
        k += 1
        if abs(x) + abs(y) > 1e6:
            return 3000
    return k


def check_gd(rows):
    for row in rows:
        kappa, phi = row['kappa'], row['phi']
        eta_star = 2 / (1 + kappa)
        rho = (kappa - 1) / (kappa + 1)
        k_theory = 1 if kappa == 1 else math.ceil(math.log(1e-6) / math.log(rho))
        k_np = gd_steps(kappa, eta_star, phi)
        record('gd-condition', f"kappa={kappa} seed {row['seed']}: steps at 2/(1+kappa)", k_np == row['kTheoryEta'] == k_theory, f'{k_np}')
        grid = 10 ** (-2.3 + 0.002 * np.arange(0, 1191))
        counts = np.array([gd_steps(kappa, e, phi) for e in grid])
        best = grid[np.argmin(counts)]
        record('gd-condition', f"kappa={kappa} seed {row['seed']}: best dial step", abs(best / row['bestEta'] - 1) < 1e-9 and counts.min() == row['kBest'] <= k_theory, f"eta {best:.4f} steps {counts.min()} (2/(1+k) = {eta_star:.4f})")
        record('gd-condition', f"kappa={kappa} seed {row['seed']}: half the step is slower", row['kHalf'] == gd_steps(kappa, eta_star / 2, phi) and (kappa == 1 or row['kHalf'] > row['kTheoryEta']))
        # the eigenvalues of the Hessian are 1 and kappa: the rate of the best fixed step is (kappa-1)/(kappa+1)
        lam = np.linalg.eigvalsh(np.diag([1.0, kappa]))
        record('gd-condition', f"kappa={kappa} seed {row['seed']}: rate max|1 - eta lambda| at eta*", abs(max(abs(1 - eta_star * lam)) - rho) < 1e-12)


def check_green(rows):
    disc, _ = integrate.dblquad(lambda r, t: 3 * r * r * r, 0, 2 * math.pi, 0, 1)
    record('green-polygon', 'curl integral over the unit disc equals 3 pi/2', abs(disc - 1.5 * math.pi) < 1e-10, f'{disc:.10f}')
    gaps = {}
    for row in rows:
        n, phi = row['n'], row['phi']
        ang = phi + 2 * math.pi * np.arange(n) / n
        V = np.c_[np.cos(ang), np.sin(ang)]
        circ = 0.0
        for k in range(n):
            (x0, y0), (x1, y1) = V[k], V[(k + 1) % n]
            dx, dy = x1 - x0, y1 - y0
            circ += integrate.quad(lambda t: -(y0 + t * dy) ** 3 * dx + (x0 + t * dx) ** 3 * dy, 0, 1)[0]
        # curl integrated over the polygon in polar form: r from 0 to the edge
        a = math.pi / n
        wedge = integrate.dblquad(lambda r, t: 3 * r ** 3, -a, a, 0, lambda t: math.cos(a) / math.cos(t))[0]
        area_int = n * wedge
        ok = abs(circ - row['C']) < 1e-10 and abs(area_int - row['A']) < 1e-9 and abs(circ - area_int) < 1e-9
        record('green-polygon', f"n={n} seed {row['seed']}: circulation = curl integral (Green)", ok, f"{circ:.10f}")
        gaps.setdefault(n, 1.5 * math.pi - circ)
    ns = sorted(gaps)
    ratios = [gaps[a] / gaps[b] for a, b in zip(ns, ns[1:])]
    record('green-polygon', 'gap shrinks about fourfold when n doubles (1/n^2)', abs(ratios[-1] - 4) < 0.05 and all(r > 3.5 for r in ratios[1:]), str([round(r, 3) for r in ratios]))


# ---------------------------------------------------------------- DE ----
def check_lv(rows):
    for row in rows:
        a, c, A = row['a'], row['c'], row['A']

        def f(t, s):
            x, y = s
            return [a * x - x * y, -c * y + x * y]

        def back(t, s):
            return s[1] - a
        back.direction = 1
        back.terminal = False
        sol = integrate.solve_ivp(f, (0, 60), [c * (1 + A), a], method='DOP853', rtol=1e-11, atol=1e-12, events=back)
        ts = [t for t, s in zip(sol.t_events[0], sol.y_events[0]) if t > 0.5 and s[0] > c]
        T = ts[0]
        # conserved quantity V = x - c ln x + y - a ln y is constant along the orbit
        V = lambda x, y: x - c * math.log(x) + y - a * math.log(y)  # noqa: E731
        drift = abs(V(*sol.y[:, -1]) - V(*sol.y[:, 0]))
        record('lotka-volterra', f"seed {row['seed']} A={A}: RK4 period vs DOP853", abs(row['T'] / T - 1) < 1e-4 and drift < 1e-8, f"js {row['T']:.5f} scipy {T:.5f}")
        lin = 2 * math.pi / math.sqrt(a * c)
        J = np.array([[a - a, -c], [a, -c + c]])  # Jacobian at (c, a)
        ev = np.linalg.eigvals(J)
        record('lotka-volterra', f"seed {row['seed']} A={A}: Jacobian eigenvalues +-i sqrt(ac)", abs(abs(ev[0].imag) - math.sqrt(a * c)) < 1e-12 and abs(ev[0].real) < 1e-12)
        if A == 0.05:
            record('lotka-volterra', f"seed {row['seed']}: small swing matches 2 pi/sqrt(ac)", abs(T / lin - 1) < 0.002, f'ratio {T / lin:.5f}')
    for seed in {r['seed'] for r in rows}:
        Ts = [r['T'] for r in rows if r['seed'] == seed]
        record('lotka-volterra', f'seed {seed}: period grows with the swing', all(b > a_ for a_, b in zip(Ts, Ts[1:])), str([round(t, 3) for t in Ts]))


def check_res(rows):
    for row in rows:
        z, W = row['z'], row['W']
        # steady state from undetermined coefficients: solve the 2x2 system for M cos + N sin
        Mx = np.array([[1 - W * W, 2 * z * W], [-2 * z * W, 1 - W * W]])
        M, N = np.linalg.solve(Mx, [1, 0])
        amp = math.hypot(M, N)
        sol = integrate.solve_ivp(lambda t, s: [s[1], math.cos(W * t) - 2 * z * s[1] - s[0]], (0, 8 / z + 4 * math.pi / W), [row['x0'], row['v0']], method='DOP853', rtol=1e-10, atol=1e-12, dense_output=True)
        tt = np.linspace(8 / z, 8 / z + 4 * math.pi / W, 4000)
        sim = np.abs(sol.sol(tt)[0]).max()
        ok = abs(row['amp'] / amp - 1) < 0.01 and abs(sim / amp - 1) < 0.005
        record('resonance', f"zeta={z} W={W:.3f} seed {row['seed']}: simulated steady amplitude", ok, f"js {row['amp']:.4f} scipy {sim:.4f} formula {amp:.4f}")
    for z in sorted({r['z'] for r in rows}):
        res = optimize.minimize_scalar(lambda W: -1 / math.sqrt((1 - W * W) ** 2 + (2 * z * W) ** 2), bounds=(0.3, 1.5), method='bounded', options={'xatol': 1e-10})
        record('resonance', f'zeta={z}: peak at sqrt(1-2 zeta^2) with height 1/(2 zeta sqrt(1-zeta^2))', abs(res.x - math.sqrt(1 - 2 * z * z)) < 1e-5 and abs(-res.fun - 1 / (2 * z * math.sqrt(1 - z * z))) < 1e-9, f'{res.x:.5f}, {-res.fun:.4f}')


def check_sir(rows):
    for R0 in sorted({r['R0'] for r in rows}):
        z = optimize.brentq(lambda z: z - 1 + math.exp(-R0 * z), 1e-9, 1)
        row0 = next(r for r in rows if r['R0'] == R0)
        record('sir-final-size', f'R0={R0}: final-size root', abs(z - row0['zEq']) < 1e-10, f'{z:.6f}')
    for row in rows:
        R0, g, I0 = row['R0'], row['gamma'], row['I0']
        b = R0 * g
        sol = integrate.solve_ivp(lambda t, s: [-b * s[0] * s[1], b * s[0] * s[1] - g * s[1], g * s[1]], (0, 3000), [1 - I0, I0, 0], method='LSODA', rtol=1e-10, atol=1e-13)
        R_end = sol.y[2, -1] + sol.y[1, -1]
        S0 = 1 - I0
        exact = optimize.brentq(lambda Rf: (1 - Rf) - S0 * math.exp(-R0 * Rf), 1e-9, 1 - 1e-12)
        ok = abs(row['Rinf'] - R_end) < 1e-5 and abs(R_end - exact) < 1e-6 and abs(row['Rinf'] - row['zEq']) < 0.003
        record('sir-final-size', f"R0={R0} seed {row['seed']}: final size", ok, f"js {row['Rinf']:.5f} scipy {R_end:.5f} S=S0 e^(-R0 R) {exact:.5f} eq {row['zEq']:.5f}")


def main():
    d = load()
    check_power(d['power'])
    check_hilbert(d['hilbert'])
    check_surfer(d['surfer'])
    check_stein(d['stein'])
    check_gd(d['gd'])
    check_green(d['green'])
    check_lv(d['lv'])
    check_res(d['res'])
    check_sir(d['sir'])
    ok = sum(1 for r in RESULTS if r[2])
    print(f'\nResult: {ok} of {len(RESULTS)} checks agree.')
    sys.exit(0 if ok == len(RESULTS) else 1)


if __name__ == '__main__':
    main()
