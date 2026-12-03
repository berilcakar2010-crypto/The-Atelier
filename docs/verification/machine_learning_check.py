#!/usr/bin/env python3
"""Independent verification of the Machine Learning course.

The same method as programming_fundamentals_check.py, whose block runner
this script reuses:

1. The note specs are exported as JSON by dump_ml_notes.ts (vite-node).
2. Every fenced ```python block in every topic is executed in a fresh
   namespace inside a scratch directory; "# Output:" lines must match
   exactly, "# raises X" blocks must raise X, and a block in a guided step
   or numeric question must print that answer as its last line (or, for
   "how many lines" questions, that many lines).
3. Numeric answers with no code are recomputed below, in MANUAL.
4. Every lab-game target and every practical model is recomputed.
5. Every numeric answer must be covered, or the script fails.

Run: python3 docs/verification/machine_learning_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, pandas,
Matplotlib and scikit-learn.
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
        ['npx', 'vite-node', 'docs/verification/dump_ml_notes.ts'],
        cwd=ROOT, capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Numeric answers that have no code block, recomputed independently.
# (topic, claimed value, computed value, tolerance, label)
# ---------------------------------------------------------------------------
MANUAL = [
    ('ml-u1-1-2', 0.02, math.sqrt(0.8 * 0.2 / 400), 0.0005, 'SE of accuracy 0.8 on 400'),
    ('ml-u1-1-2', 0.006, math.sqrt(0.9 * 0.1 / 2500), 0.0005, 'SE of accuracy 0.9 on 2500'),
    ('ml-u1-1-3', 0.693, -math.log(0.5), 0.0005, 'cross-entropy at p = 0.5'),
    ('ml-u1-1-4', 0.15, 0.50 - 0.10 - 0.25, 1e-12, 'variance = MSE - bias^2 - noise'),
    ('ml-u3-3-2', 0.3333, 2 / 6, 0.0005, 'largest stable step for J = 3w^2'),
    ('ml-u4-4-1', 4, 2 / 0.5, 0, 'x where 0.5 x - 2 = 0'),
    ('ml-u4-4-4', 0.162, 0.95 * 0.02 / (0.95 * 0.02 + 0.10 * 0.98), 0.0005, 'posterior for prevalence 2%'),
    ('ml-u5-5-1', 200, 10 * 4 * 5, 0, 'grid-search fits'),
    ('ml-u5-5-2', 0.6667, 40 / 60, 0.0005, 'precision 40 of 60 alarms'),
    ('ml-u5-5-2', 0.09, 0.99 * 0.001 / (0.99 * 0.001 + 0.01 * 0.999), 0.0005, 'precision at prevalence 0.001'),
    ('ml-u5-5-2', 0.038, 20 / (20 + 500), 0.0005, 'cost-based threshold'),
    ('ml-u5-5-4', 7.53, (25 - 9) ** 2 / (25 + 9), 0.005, 'McNemar chi-squared'),
    ('ml-u5-5-4', 0.64, 1 - 0.95 ** 20, 0.005, 'family-wise false positive, 20 tests'),
    ('ml-u6-6-1', 0.4, 2 / math.hypot(3, 4), 1e-12, 'margin for w = (3, 4)'),
    ('ml-u6-6-2', 9, (1 * 2 + 2 * 0 + 1) ** 2, 0, 'polynomial kernel value'),
    ('ml-u6-6-3', 0, 1 - 1 ** 2 / 1, 0, 'posterior variance at a noise-free point'),
    ('ml-u7-7-1', 0.3, 0.3 * 1, 1e-12, 'limit of ensemble variance'),
    ('ml-u7-7-1', 1.05, 0.5 * 2 + 0.5 * 2 / 20, 1e-12, 'variance of 20 correlated trees'),
    ('ml-u7-7-2', 0.693, 0.5 * math.log(0.8 / 0.2), 0.0005, 'AdaBoost alpha at error 0.2'),
    ('ml-u7-7-2', 0, 0.5 * math.log(0.5 / 0.5), 0, 'AdaBoost alpha at error 0.5'),
    ('ml-u8-8-1', 0.6, (5 - 2) / 5, 1e-12, 'silhouette with a = 2, b = 5'),
    ('ml-u8-8-2', 49, 50 - 1, 0, 'merges for 50 points'),
    ('ml-u8-8-3', 0.5, (0.9 + 0.8 + 0.1 + 0.2) / 4, 1e-12, 'M-step mixing weight'),
    ('ml-u8-8-3', 17, (3 - 1) + 3 * 2 + 3 * 3, 0, 'parameters of a 3-component 2-D GMM'),
    ('ml-u9-9-1', 36, (3 / 0.5) ** 2, 0, 'Novikoff bound R = 3, gamma = 0.5'),
    ('ml-u9-9-1', 10000, (10 / 0.1) ** 2, 1e-6, 'Novikoff bound R = 10, gamma = 0.1'),
    ('ml-u9-9-2', 451, 10 * 32 + 32 + 32 * 3 + 3, 0, 'MLP parameters 10-32-3'),
    ('ml-u9-9-3', -6, (3 * 1 - 5) * 3, 0, 'dL/dw for a linear unit'),
    ('ml-u9-9-4', 0.0625, math.sqrt(2 / 512), 0.0005, 'He initialisation SD for 512 inputs'),
    ('ml-u9-9-4', 0.005, 2 / (300 + 100), 1e-12, 'Glorot variance 300 -> 100'),
    ('ml-u10-10-1', 0.3, 0.5 - 0.2, 1e-12, 'parity gap of a perfect classifier'),
    ('ml-u10-10-1', 0.5, 0.15 / 0.30, 1e-12, 'approval-rate ratio'),
    ('ml-u10-10-2', 0.15, 0.60 - 0.45, 1e-12, 'permutation importance as a score drop'),
    ('ml-u10-10-2', 0.15, 0.8 - 0.3 - 0.35, 1e-12, 'Shapley values add up'),
    ('ml-u10-10-3', 2, 1 / 0.5, 0, 'Laplace scale for epsilon 0.5'),
    ('ml-u10-10-3', 0.1, (100 / 1000) / 1, 1e-12, 'Laplace scale for a mean'),
]


def bench_and_practical_checks():
    """Recomputes every bench dial target and the three practicals' models."""
    import numpy as np
    from scipy.optimize import brentq
    from scipy.stats import norm
    B = 'benches'

    def chk(label, claimed, computed, tol):
        ok = abs(claimed - computed) <= tol
        record(B, f'{label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')

    chk('1.2 test size for SE 0.01 at accuracy 0.9', 900, 0.9 * 0.1 / 0.01 ** 2, 1e-9)
    data = np.array([1, 2, 2, 3, 20.0])
    grid = np.linspace(0, 20, 2001)
    chk('1.3 MSE minimiser (mean)', 5.6, grid[np.argmin([np.mean((data - c) ** 2) for c in grid])], 0.01)
    chk('1.3 MAE minimiser (median)', 2, grid[np.argmin([np.mean(np.abs(data - c)) for c in grid])], 0.01)
    chk('1.4 k minimising 1/k^2 + k/20 + 0.1', 3.42, brentq(lambda k: -2 / k ** 3 + 1 / 20, 1, 10), 0.005)
    chk('2.1 positives for baseline 0.85 of 1000', 150, 1000 * (1 - 0.85), 1e-9)
    chk('2.3 d with d + d + C(d,2) = 65', 10, next(d for d in range(1, 30) if 2 * d + d * (d - 1) // 2 == 65), 0)
    chk('2.4 raw value mapped to 0.25 on [10, 50]', 20, 10 + 0.25 * 40, 0)
    x = np.array([0, 1, 2, 3.0]); y = np.array([1, 3, 5, 7.0])
    chk('3.1 least-squares slope', 2, np.polyfit(x, y, 1)[0], 1e-9)
    chk('3.2 eta giving w = 0 in one step on 3w^2', 1 / 6, brentq(lambda e: 1 - 6 * e, 0, 1), 1e-12)
    x3 = np.array([1, 2, 3.0])
    chk('3.3 ridge alpha for slope 1.4 (no intercept)', 6, brentq(lambda a: (x3 @ (2 * x3)) / (x3 @ x3 + a) - 1.4, 0, 100), 1e-9)
    errs = {d: 0.4 / d + 0.004 * d * d for d in range(1, 13)}
    chk('3.4 degree with lowest validation error', 4, min(errs, key=errs.get), 0)
    chk('4.1 x for p = 0.8 with sigma(0.5x - 2)', 6.77, (math.log(4) + 2) / 0.5, 0.005)
    chk('4.2 first d with 0.1^(1/d) >= 0.9', 22, next(d for d in range(1, 100) if 0.1 ** (1 / d) >= 0.9), 0)
    H = lambda p: -p * math.log2(p) - (1 - p) * math.log2(1 - p)
    chk('4.3 p < 0.5 with entropy 0.5 bits', 0.11, brentq(lambda p: H(p) - 0.5, 1e-6, 0.5), 0.0005)
    chk('4.4 prevalence for PPV 0.5 (sens 0.9, spec 0.95)', 0.0526, brentq(lambda q: 0.9 * q / (0.9 * q + 0.05 * (1 - q)) - 0.5, 1e-6, 0.99), 0.0001)
    chk('5.1 gamma values for 120 fits', 6, 120 / (5 * 4), 0)
    chk('5.2 cost ratio for threshold 0.1', 9, brentq(lambda c: 1 / (1 + c) - 0.1, 0.1, 100), 1e-9)
    chk('5.3 separation d for AUC 0.9', 1.81, norm.ppf(0.9) * math.sqrt(2), 0.005)
    chk('5.4 smallest b of 60 with McNemar >= 3.84', 38, next(b for b in range(30, 61) if (2 * b - 60) ** 2 / 60 >= 3.84), 0)
    chk('6.1 w1 for margin 0.4 with w2 = 4', 3, math.sqrt((2 / 0.4) ** 2 - 16), 1e-9)
    chk('6.2 gamma for RBF 0.5 at d = 2', 0.173, math.log(2) / 4, 0.0005)
    from sklearn.gaussian_process import GaussianProcessRegressor
    from sklearn.gaussian_process.kernels import RBF
    gp = GaussianProcessRegressor(RBF(1.0), optimizer=None, alpha=1e-10).fit([[0.0]], [0.0])
    d = brentq(lambda d: gp.predict([[d]], return_std=True)[1][0] - 0.9, 0.1, 5)
    chk('6.3 distance where GP std reaches 0.9 (sklearn)', 1.29, d, 0.005)
    chk('7.1 trees for forest variance 0.202', 400, 0.8 / 0.002, 1e-9)
    chk('7.2 nu closing 90% in 10 rounds', 0.206, 1 - 0.1 ** 0.1, 0.0005)
    pts = np.array([1, 2, 3, 10, 11, 12.0])
    cs = np.linspace(0, 15, 1501)
    inert = [np.minimum((pts - 2) ** 2, (pts - c) ** 2).sum() for c in cs]
    chk('8.1 best second centre', 11, cs[int(np.argmin(inert))], 0.01)
    chk('8.1 minimum inertia', 4, min(inert), 1e-9)
    from scipy.cluster.hierarchy import fcluster, linkage
    Z = linkage(np.array([[0.0], [1], [2], [6], [15]]), 'single')
    chk('8.2 merge heights of example points', 1 + 1 + 4 + 9, Z[:, 2].sum(), 1e-9)
    chk('8.2 clusters when cut at 2.5', 3, len(set(fcluster(Z, 2.5, 'distance'))), 0)
    chk('8.3 x with responsibility 0.9', 2.55, 2 + math.log(9) / 4, 0.005)
    r = brentq(lambda x: norm.pdf(x, 4) / (norm.pdf(x, 0) + norm.pdf(x, 4)) - 0.9, 0, 4)
    chk('8.3 same, from the densities', 2 + math.log(9) / 4, r, 1e-9)
    C = np.array([[1, 0.7], [0.7, 1]])
    chk('8.4 PC1 share at rho = 0.7', 0.85, np.linalg.eigvalsh(C).max() / 2, 1e-12)
    chk('9.1 margin for 400 mistakes', 0.05, 1 / math.sqrt(400), 1e-12)
    chk('9.2 parameters of 20-50-3 network', 1203, 20 * 50 + 50 + 50 * 3 + 3, 0)
    f = lambda w: w ** 3
    e = 1e-2
    chk('9.3 central-difference error equals eps^2', e ** 2, (f(1 + e) - f(1 - e)) / (2 * e) - 3, 1e-12)
    chk('9.4 He initialisation SD for width 256', 0.0884, math.sqrt(2 / 256), 0.0001)
    chk('10.1 base rate for parity gap 0.3', 0.5, 0.2 + 0.3, 1e-12)
    chk('10.2 shuffled R^2 for importance 0.18', 0.54, 0.72 - 0.18, 1e-12)
    rng = np.random.default_rng(0)
    chk('10.3 mean |Laplace(1/0.25)| (simulated)', 4, np.abs(rng.laplace(0, 4, 400_000)).mean(), 0.03)

    P = 'practicals'

    def pchk(label, ok, detail=''):
        record(P, label, bool(ok), detail)

    from sklearn.datasets import make_moons
    from sklearn.neighbors import KNeighborsClassifier
    Xtr, ytr = make_moons(200, noise=0.3, random_state=1)
    Xva, yva = make_moons(400, noise=0.3, random_state=2)
    acc = {k: KNeighborsClassifier(k).fit(Xtr, ytr) for k in (1, 3, 9, 27, 81)}
    tr = {k: m.score(Xtr, ytr) for k, m in acc.items()}
    va = {k: m.score(Xva, yva) for k, m in acc.items()}
    pchk(f'knn-k: sklearn train accuracy at k=1 is {tr[1]:.3f} (expect 1)', tr[1] == 1)
    best = max(va, key=va.get)
    pchk(f'knn-k: sklearn validation accuracy peaks at middle k={best} ({va[best]:.3f}; k=1 {va[1]:.3f}, k=81 {va[81]:.3f})', best not in (1, 81) and va[best] > va[1] and va[best] > va[81])
    z = np.random.default_rng(3).standard_normal(100)
    pchk('gd-rate: MSE Hessian for standardised z is about 2, so eta must stay below about 1', abs(2 * np.mean(z ** 2) - 2) < 0.4)
    pchk('gd-rate: x scaled by 10 multiplies the curvature by 100', abs(2 * np.mean((10 * z) ** 2) / (2 * np.mean(z ** 2)) - 100) < 1e-9)
    chk('pr-threshold: theoretical AUC of N(0,1) vs N(2,1)', 0.921, norm.cdf(2 / math.sqrt(2)), 0.0005)
    ts = np.array([0, 0.5, 1, 1.5, 2, 2.5])
    prec = 0.1 * norm.sf(ts - 2) / (0.1 * norm.sf(ts - 2) + 0.9 * norm.sf(ts))
    pchk('pr-threshold: expected precision rises with t ' + ', '.join(f'{p:.3f}' for p in prec), np.all(np.diff(prec) > 0))
    rec = norm.sf(ts - 2)
    pchk('pr-threshold: expected recall falls with t ' + ', '.join(f'{p:.3f}' for p in rec), np.all(np.diff(rec) < 0))


def main():
    specs = load_specs()
    only = os.environ.get('ML_ONLY')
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
        if ok and os.environ.get('ML_QUIET'):
            continue
        mark = 'ok ' if ok else ('BAD' if ok is False else '---')
        print(f'{mark} {topic:14} {label}' + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ok = sum(1 for r in results if r[2])
    print(f'\n{n_ok} of {sum(1 for r in results if r[2] is not None)} checks agree; '
          f'{len(specs)} topics parsed; {len(uncovered)} numeric answers not covered.')
    if bad or uncovered or (not only and len(specs) != 36):
        sys.exit(1)


if __name__ == '__main__':
    main()
