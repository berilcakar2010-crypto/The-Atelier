#!/usr/bin/env python3
"""Independent verification of the Scientific Computing (Python) course.

The same method as programming_fundamentals_check.py, whose block runner
this script reuses:

1. The note specs are exported as JSON by dump_sci_notes.ts (vite-node).
2. Every fenced ```python block in every topic is executed in a fresh
   namespace inside a scratch directory; "# Output:" lines must match
   exactly, "# raises X" blocks must raise X, and a block in a guided step
   or numeric question must print that answer as its last line (or, for
   "how many lines" questions, that many lines).
3. Every ```sh block is replayed with bash in a scratch Git repository.
4. Numeric answers with no code are recomputed below, in MANUAL.
5. Every lab-game target and every practical model is recomputed.
6. Every numeric answer must be covered, or the script fails.

Run: python3 docs/verification/scientific_computing_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, Matplotlib,
pandas and pytest, and Git.
"""
import json
import math
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import programming_fundamentals_check as pf  # noqa: E402  (block runner)

ROOT = pf.ROOT


def record(topic, label, ok, detail=''):
    pf.record(topic, label, ok, detail)


def load_specs():
    out = subprocess.run(
        ['npx', 'vite-node', 'docs/verification/dump_sci_notes.ts'],
        cwd=ROOT, capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Numeric answers that have no code block, recomputed independently.
# (topic, claimed value, computed value, tolerance, label)
# ---------------------------------------------------------------------------
MANUAL = [
    ('sci-u1-1-4', 200, 50e6 * (8 - 4) / 1e6, 0, 'MB saved, float64 -> float32, 5e7 values'),
    ('sci-u2-2-1', 2008, 85 / 25.4 * 600, 1, 'pixels for 85 mm at 600 dpi'),
    ('sci-u2-2-2', 0.231, math.log(2) / 3, 0.0005, 'semilog slope for doubling every 3 h'),
    ('sci-u2-2-3', 2.82, 8 / 72 * 25.4, 0.005, '8 pt in mm'),
    ('sci-u3-3-2', 0.005, 0.08 / 2 ** 4 * 1, 1e-12, 'second-order error at h/4'),
    ('sci-u3-3-3', 75.7, 79.5 + 0.4 * (70.1 - 79.5), 0.05, 'pressure at 2.4 km'),
    ('sci-u3-3-4', 6, 16 - math.log10(1e10), 0, 'digits left with cond 1e10'),
    ('sci-u5-5-2', 0.004, math.sqrt(0.2 * 0.8 / 10000), 1e-12, 'SE of p = 0.2 with N = 10^4'),
    ('sci-u5-5-3', 100, math.sqrt(10000), 0, 'rms distance after 10^4 unit steps'),
    ('sci-u6-6-3', 4, 5e8 * 8 / 1e9, 0, 'GB for 5e8 float64'),
    ('sci-u7-7-2', 0.484, round(0.4836, 3), 0, 'value rounded to match SE 0.021'),
    ('sci-u7-7-3', 5.1, 100 * math.log(48 / 50) + 2 * math.log(100), 0.05, 'BIC(B) - BIC(A)'),
    ('sci-u8-8-2', 6, 5 + 1, 0, 'tags: 5 chapters + submission'),
    ('sci-u8-8-3', 45, 8 + 37, 0, 'pinned packages'),
    ('sci-u8-8-4', 0.002, 0.032 / 4 / 4, 1e-12, 'second-order error after two halvings'),
    ('sci-u4-4-1', 40, 0.02 / 0.0005, 1e-9, 'Euler step reduction for 40x smaller error'),
    ('sci-u4-4-2', 6.12, 2 * 30 / 9.81, 0.005, 'flight time at 30 m/s'),
    ('sci-u4-4-3', 25000, 5 / (2 / 1e4), 1e-6, 'explicit steps for 5 s at lambda 1e4'),
    ('sci-u4-4-4', 2, sum(1 for l in __import__('numpy').roots([1, 3, 2]) if l < 0), 0, 'negative eigenvalues, trace -3 det 2'),
]


def bench_and_practical_checks():
    import numpy as np
    from scipy.integrate import trapezoid
    from scipy.optimize import brentq, minimize_scalar
    B = 'benches'

    def chk(label, claimed, computed, tol):
        ok = abs(claimed - computed) <= tol
        record(B, f'{label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')

    chk('1.2 linspace points for spacing 0.05 on [0, 2]', 41, round(2 / 0.05) + 1, 0)
    chk('1.4 fraction p for 5x overall with a 10x part', 0.89, brentq(lambda p: 1 / ((1 - p) + p / 10) - 5, 0.01, 0.99), 0.005)
    chk('2.1 dpi for 1050 px at 3.5 in', 300, 1050 / 3.5, 0)
    chk('2.2 k for a 2 h half-life', 0.347, math.log(2) / 2, 0.0005)
    chk('2.3 inches for 85 mm', 3.35, 85 / 25.4, 0.005)
    chk('3.1 halvings to reach 1e-6', 20, math.ceil(math.log2(1e6)), 0)
    errs = {n: abs(trapezoid(np.sin(np.linspace(0, np.pi, n + 1)), np.linspace(0, np.pi, n + 1)) - 2) for n in range(4, 121)}
    chk('3.2 n with trapezoid error nearest 1e-3', 41, min(errs, key=lambda n: abs(math.log10(errs[n]) + 3)), 0)
    chk('3.2 error at n = 41 vs pi^2/(6 n^2)', errs[41], math.pi ** 2 / (6 * 41 ** 2), 2e-6)
    chk('3.4 b giving y = 1.4', 5, (1.4 * 5 + 3) / 2, 1e-12)
    record(B, '3.4 solve([[2,1],[1,3]], [3,5]) = (0.8, 1.4)', bool(np.allclose(np.linalg.solve([[2, 1], [1, 3]], [3, 5.0]), [0.8, 1.4])))

    def euler_err(n):
        y = 1.0
        for _ in range(n):
            y -= y / n
        return abs(y - math.exp(-1))
    chk('4.1 Euler steps for error nearest 0.01', 19, min(range(2, 61), key=lambda n: abs(euler_err(n) - 0.01)), 0)
    chk('4.3 edge-of-stability step for lambda 500', 0.004, 2 / 500, 0)
    chk('4.4 gamma for x* = 4 with delta 0.2', 0.8, 4 * 0.2, 1e-12)
    chk('5.1 rate for mean wait 0.25 s', 4, 1 / 0.25, 0)
    sigma = 4 * math.sqrt(math.pi / 4 * (1 - math.pi / 4))
    chk('5.2 sigma of one dart', 1.642, sigma, 0.0005)
    chk('5.2 darts for SE 0.001 (millions)', 2.7, (sigma / 0.001) ** 2 / 1e6, 0.05)
    m = math.log(0.2) / (0.2 - 1)
    chk('5.3 Poisson mean for extinction 0.2', 2.01, m, 0.005)
    q = brentq(lambda q: math.exp(2.01 * (q - 1)) - q, 0, 0.99)
    chk('5.3 extinction at m = 2.01', 0.2, q, 0.005)
    chk('6.2 weighing columns for 150 rows', 6, 150 / 25, 0)
    x = np.arange(1, 6.0)
    y = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
    chk('7.1 slope through origin', 2.004, (x * y).sum() / (x * x).sum(), 0.0005)
    chk('7.1 minimum RSS', 0.1093, ((y - (x * y).sum() / (x * x).sum() * x) ** 2).sum(), 0.0005)
    chk('7.2 points for SE 0.0075', 100, 25 * (0.015 / 0.0075) ** 2, 0)
    chk('7.3 RSS of B for an AIC tie', 18.46, 20 * math.exp(-4 / 50), 0.005)

    P = 'practicals'

    def pchk(label, claimed, computed, tol):
        ok = abs(claimed - computed) <= tol
        record(P, f'{label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')

    rng = np.random.default_rng(0)
    for n in (10 ** 4, 10 ** 6):
        pts = rng.random((2, n))
        hits = (pts ** 2).sum(axis=0) <= 1
        est, se = 4 * hits.mean(), 4 * hits.std() / math.sqrt(n)
        record(P, f'mc-pi: N = {n}, |estimate - pi| < 4 SE (NumPy, independent of the browser generator)', abs(est - math.pi) < 4 * se)
    pchk('mc-pi: SE at N = 10^6 (x 1e3)', 1.642, sigma / 1e3 * 1e3, 0.001)

    def ode_err(h, method):
        f = lambda t, y: y * math.cos(t)
        n, y, t = round(2 / h), 1.0, 0.0
        for _ in range(n):
            if method == 0:
                y += h * f(t, y)
            else:
                k1 = f(t, y); k2 = f(t + h / 2, y + h / 2 * k1); k3 = f(t + h / 2, y + h / 2 * k2); k4 = f(t + h, y + h * k3)
                y += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
            t += h
        return abs(y - math.exp(math.sin(2)))
    pchk('rk-order: Euler error ratio, h 0.1 -> 0.05', 2, ode_err(0.1, 0) / ode_err(0.05, 0), 0.1)
    pchk('rk-order: RK4 error ratio, h 0.1 -> 0.05', 16, ode_err(0.1, 1) / ode_err(0.05, 1), 1.0)
    from scipy.integrate import solve_ivp
    ref = solve_ivp(lambda t, y: y * np.cos(t), (0, 2), [1.0], rtol=1e-12, atol=1e-14).y[0, -1]
    pchk('rk-order: exact solution e^(sin 2) vs solve_ivp', math.exp(math.sin(2)), ref, 1e-9)

    from scipy.optimize import curve_fit
    t = np.linspace(0, 5, 25)
    rng = np.random.default_rng(1)
    ks = []
    for sig in (0.1, 0.4):
        sd = []
        for _ in range(300):
            yy = 8 * np.exp(-0.7 * t) + rng.normal(0, sig, t.size)
            p, _ = curve_fit(lambda t, A, k: A * np.exp(-k * t), t, yy, p0=[8, 0.7])
            sd.append(p[1])
        ks.append(np.std(sd))
    pchk('fit-decay: scatter of k grows in proportion to sigma (ratio for 4x noise)', 4, ks[1] / ks[0], 0.6)
    yy = 8 * np.exp(-0.7 * t)
    res = minimize_scalar(lambda k: ((yy - (yy @ np.exp(-k * t)) / (np.exp(-k * t) @ np.exp(-k * t)) * np.exp(-k * t)) ** 2).sum(), bounds=(0.05, 3), method='bounded', options={'xatol': 1e-10})
    pchk('fit-decay: profiled least squares recovers k from exact data', 0.7, res.x, 1e-5)


def main():
    specs = load_specs()
    only = os.environ.get('SCI_ONLY')
    for spec in specs:
        t = spec['id']
        if only and not t.startswith(only):
            continue
        texts = [('core', spec.get('core', ''))]
        ex = spec.get('example') or {}
        texts += [('example question', ex.get('q', '')), ('example answer', ex.get('a', ''))]
        texts += [('pitfall', ' '.join(spec.get('pitfall') or [])), ('extension', ' '.join(spec.get('extension') or []))]
        for where, text in texts:
            for k, (lang, code) in enumerate(pf.FENCE.findall(text)):
                pf.check_block(t, f'{where} block {k + 1}', lang, code)
        for where, value, tol, text in pf.numeric_answers(spec):
            blocks = pf.FENCE.findall(text)
            if blocks:
                for k, (lang, code) in enumerate(blocks[:-1]):
                    pf.check_block(t, f'{where} block {k + 1}', lang, code)
                pf.check_block(t, where, blocks[-1][0], blocks[-1][1], answer=value, tol=tol,
                               count_lines=bool(re.search(r'how many lines', text, re.I)))
        for i, q in enumerate(spec.get('qs', [])):
            if q.get('num') is None:
                for k, (lang, code) in enumerate(pf.FENCE.findall(q['stem'])):
                    pf.check_block(t, f'question {i + 1} block {k + 1}', lang, code)

    for topic, claimed, computed, tol, label in MANUAL:
        ok = abs(claimed - computed) <= tol + 1e-9 * max(1, abs(claimed))
        record(topic, f'recomputed: {label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')
        pf.COVERED.add((topic, round(float(claimed), 9)))

    if not only:
        bench_and_practical_checks()

    uncovered = []
    for spec in specs:
        if only and not spec['id'].startswith(only):
            continue
        for where, value, tol, text in pf.numeric_answers(spec):
            if (spec['id'], round(float(value), 9)) not in pf.COVERED:
                uncovered.append((spec['id'], where, value))

    results = pf.results
    bad = [r for r in results if r[2] is False]
    for topic, label, ok, detail in results:
        if ok and os.environ.get('SCI_QUIET'):
            continue
        mark = 'ok ' if ok else ('BAD' if ok is False else '---')
        print(f'{mark} {topic:14} {label}' + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ok = sum(1 for r in results if r[2])
    print(f'\n{n_ok} of {sum(1 for r in results if r[2] is not None)} checks agree; '
          f'{len(specs)} topics parsed; {len(uncovered)} numeric answers not covered.')
    if bad or uncovered or (not only and len(specs) != 28):
        sys.exit(1)


if __name__ == '__main__':
    main()
