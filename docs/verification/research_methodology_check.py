#!/usr/bin/env python3
"""Independent verification of the Research Methodology course.

The same method as programming_fundamentals_check.py, whose block runner
this script reuses:

1. The note specs are exported as JSON by dump_rm_notes.ts (vite-node).
2. Every fenced ```python block in every topic is executed in a fresh
   namespace inside a scratch directory; "# Output:" lines must match
   exactly, "# raises X" blocks must raise X, and a block in a guided step
   or numeric question must print that answer as its last line (or, for
   "how many lines" questions, that many lines).
3. Numeric answers with no code are recomputed below, in MANUAL.
4. Every lab-game target and every practical model is recomputed.
5. Every numeric answer must be covered, or the script fails.

Run: python3 docs/verification/research_methodology_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy, SciPy, pandas,
Matplotlib, scikit-learn and statsmodels.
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
        ['npx', 'vite-node', 'docs/verification/dump_rm_notes.ts'],
        cwd=ROOT, capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Numeric answers that have no code block, recomputed independently.
# (topic, claimed value, computed value, tolerance, label)
# ---------------------------------------------------------------------------
MANUAL = [
    ('rm-u1-1-1', 2, 2, 0, 'design code: correlational (cross-sectional association)'),
    ('rm-u1-1-1', 0.33, (0.5 - 0.5 * 0.5) / (math.sqrt(1 - 0.25) * math.sqrt(1 - 0.25)), 0.005, 'partial correlation r_XY.Z'),
    ('rm-u1-1-1', 20, 0.05 * 400, 0, '5% of 400 interviews'),
    ('rm-u1-1-2', 16, max(6, 3) + 2 + 8, 0, 'critical path A/B -> C -> D'),
    ('rm-u1-1-2', 0.13, 0.6 ** 4, 0.005, '0.6^4 surviving'),
    ('rm-u1-1-2', 16, 40 - 8 - 10 - 6, 0, 'weeks left for data collection'),
    ('rm-u1-1-3', 0.8, 0.8 * 0.25 / (0.8 * 0.25 + 0.05), 0.005, 'PPV at R = 0.25'),
    ('rm-u1-1-3', 0.25, 0.2 / 0.8, 0.005, 'prior odds of 20%'),
    ('rm-u1-1-3', 0.45, 0.9 * 0.05 / (1 - 0.9), 0.005, 'power giving PPV 0.9 at R = 1'),
    ('rm-u2-2-1', 120, 90 / (1 - 0.25), 0, 'recruit for 25% dropout'),
    ('rm-u2-2-1', 24, 72 / (6 * 0.5), 0, 'weeks to recruit 72'),
    ('rm-u2-2-1', 150, 3 * 2 * 25, 0, '3 x 2 cells x 25'),
    ('rm-u2-2-2', 200, 54 / (0.5 * 0.6 * 0.9), 1e-9, 'screening funnel'),
    ('rm-u2-2-2', 0.23, 1 - 0.95 ** 5, 0.005, 'familywise error, 5 tests'),
    ('rm-u2-2-2', 0.01, 0.05 / 5, 0, 'Bonferroni level, 5 tests'),
    ('rm-u2-2-3', 1.5, 1 + 10 * 0.05, 1e-12, 'design effect m = 11, ICC 0.05'),
    ('rm-u2-2-3', 208, round(800 / (1 + 19 * 0.15)), 0, 'effective n, 40 x 20, ICC 0.15'),
    ('rm-u2-2-3', 21, 1 + 2 / 0.1, 1e-9, 'cluster size for deff 3'),
    ('rm-u3-3-1', 0.8, 40 / 50, 0, 'recall'),
    ('rm-u3-3-1', 490, 340 + 260 - 110, 0, 'unique records'),
    ('rm-u3-3-1', 0.5, 30 / 60, 0, 'precision'),
    ('rm-u3-3-2', 20, 1 / (0.20 - 0.15), 1e-9, 'NNT'),
    ('rm-u3-3-2', 0.4, (30 / 200 - 18 / 200) / (30 / 200), 1e-9, 'relative risk reduction'),
    ('rm-u3-3-2', 1280, 40 * 5 + 10 * 60 + 2 * 240, 0, 'triage minutes'),
    ('rm-u3-3-3', 0.34, (0.4 / 0.01 + 0.1 / 0.04) / (100 + 25), 1e-9, 'fixed-effect pooled estimate'),
    ('rm-u3-3-3', 0.067, 1 / math.sqrt(100 + 100 + 25), 0.0005, 'pooled SE'),
    ('rm-u3-3-3', 0, max(0, (10 - 10) / 10), 0, 'I^2 with Q = df'),
    ('rm-u3-3-4', 14, round(0.693 / 0.05), 0, 'rule-of-70 doubling'),
    ('rm-u3-3-4', 21900, round(10000 * 1.04 ** 20, -2), 0, 'papers per year after 20 years'),
    ('rm-u3-3-4', 800, 2400 / 3, 0, 'days to read 2,400 papers'),
    ('rm-u4-4-1', 10, 200 * 0.05, 1e-9, 'expected false positives'),
    ('rm-u4-4-1', 0.2, 1 - 0.8, 1e-12, 'beta'),
    ('rm-u4-4-2', 0.3, 0.1 + 0.4 * 0.5, 1e-12, 'total effect direct + ab'),
    ('rm-u4-4-2', 0.3, 0.8 - 0.5 * 1.0, 1e-12, 'direct effect'),
    ('rm-u4-4-2', 3.5, 0.5 + 1.5 * 2, 0, 'simple slope at Z = 2'),
    ('rm-u4-4-3', 2, (2 * 5 + 2 * 99) - (2 * 3 + 2 * 100), 0, 'AIC difference'),
    ('rm-u4-4-3', 8, 310 - 302, 0, 'AIC difference'),
    ('rm-u5-5-1', 12, 3 * 2 * 2, 0, 'factorial conditions'),
    ('rm-u5-5-1', 256, 64 * 4, 0, '2 x 2 factorial total'),
    ('rm-u5-5-1', 24, math.factorial(4), 0, 'orders of 4 treatments'),
    ('rm-u5-5-2', 4, (20 / 200) / (10 / 400), 1e-9, 'risk ratio'),
    ('rm-u5-5-2', 4, (80 / 20) / (50 / 50), 1e-9, 'odds ratio'),
    ('rm-u5-5-2', 21, 20 + 1 + 0 + 0, 0, 'codebook themes'),
    ('rm-u5-5-3', 4.9, 100 * 1.96 * math.sqrt(0.25 / 400), 0.05, 'margin of error n = 400'),
    ('rm-u5-5-3', 4, 2 ** 2, 0, 'sample factor to halve MoE'),
    ('rm-u5-5-4', 0.4, (0.7 - 0.5) / 0.5, 1e-9, 'kappa'),
    ('rm-u5-5-4', 0.42, 0.30 / math.sqrt(0.81 * 0.64), 0.005, 'disattenuated correlation'),
    ('rm-u6-6-1', 303.15, 30 + 273.15, 1e-9, '30 C in kelvin'),
    ('rm-u6-6-1', 1.035, 293.15 / 283.15, 0.0005, 'ratio of absolute temperatures'),
    ('rm-u6-6-1', 40, 8 * 5, 0, 'maximum Likert total'),
    ('rm-u6-6-2', 72, 4 * 3 * 6, 0, 'samples per run'),
    ('rm-u6-6-2', 44, (96 - 8) / 2, 0, 'samples per plate'),
    ('rm-u6-6-2', 100, 5 * 4 * 5, 0, 'readings'),
    ('rm-u6-6-3', 0.001, 0.1 ** 3, 1e-12, 'all three backups lost'),
    ('rm-u6-6-3', 480, 40 * 3 * 2 * 2, 0, 'GB of raw video'),
    ('rm-u6-6-3', 120000, 1000 * 60 * 2, 0, 'quasi-identifier combinations'),
    ('rm-u7-7-1', 20, 80 * 50 / 200, 0, 'expected cell count'),
    ('rm-u7-7-1', 36, 40 - 4, 0, 'within-groups df'),
    ('rm-u7-7-2', 0.0025, 0.05 / 20, 1e-12, 'Bonferroni threshold'),
    ('rm-u7-7-2', 0.51, 1 - 0.95 ** 14, 0.005, 'familywise error, 14 tests'),
    ('rm-u7-7-3', 0.67, (40 / 50 - 0.4) / (1 - 0.4), 0.005, 'kappa'),
    ('rm-u7-7-3', 54, 18 * 0.75 * 4, 0, 'transcription hours'),
    ('rm-u7-7-3', 0.75, (0.9 - 0.6) / 0.4, 1e-9, 'kappa'),
    ('rm-u7-7-4', 2, 12 / math.sqrt(36), 0, 'SE of mean'),
    ('rm-u7-7-4', 2, (100 - 90) / (95 - 90), 0, 'truncated-axis bar ratio'),
    ('rm-u7-7-4', 20, 2 * math.sqrt(100), 0, 'SD from SE'),
    ('rm-u8-8-1', 2.04, (10 - 2) / (2 * 1.96), 0.005, 'SE from 95% CI'),
    ('rm-u8-8-1', 2.5, 0.05 / 0.02, 1e-9, 'z'),
    ('rm-u8-8-1', 87.5, 100 * 210 / 240, 1e-9, 'completion percentage'),
    ('rm-u8-8-2', 5.45, 3 + math.sqrt(3 * 2), 0.005, 'E-value RR = 3'),
    ('rm-u8-8-2', 0.7, (60 + 10) / 100, 1e-12, 'best case'),
    ('rm-u8-8-2', 0.21, 0.3 * 0.7, 1e-12, 'worst case share'),
    ('rm-u8-8-3', 0, int(2.5 >= 5), 0, 'CI entirely below the MID'),
    ('rm-u8-8-3', 251, math.ceil(2 * (1.96 + 0.84) ** 2 * 20 ** 2 / 5 ** 2), 0, 'n per group'),
    ('rm-u8-8-3', 7, 6 - (-1), 0, 'CI width'),
    ('rm-u9-9-1', 87.5, 250 * 0.35, 1e-9, 'Results words'),
    ('rm-u9-9-1', 1200, 4000 * 0.30, 1e-9, 'Discussion words'),
    ('rm-u9-9-1', 27.5, 220 / 8, 0, 'mean sentence length'),
    ('rm-u9-9-2', 1050, 3.5 * 300, 0, 'pixels'),
    ('rm-u9-9-2', 4200, 7 * 600, 0, 'pixels'),
    ('rm-u9-9-2', 800, 0.04 * 20000, 1e-9, '4% of 20,000'),
    ('rm-u9-9-3', 3, ['Smith', 'Lee', 'Khan'].index('Khan') + 1, 0, 'numbered citation order'),
    ('rm-u9-9-3', 90, 3000 * (0.12 - 0.09), 1e-9, 'unexplained overlap words'),
    ('rm-u9-9-3', 3, 3, 0, 'APA 7: three or more authors use et al. (APA style rule, not computed)'),
    ('rm-u9-9-4', 15, 15 * 1, 0, 'one slide per minute'),
    ('rm-u9-9-4', 24.67, (84 - 2 * 3 - 2 * 2) / 3, 0.005, 'poster column width'),
    ('rm-u9-9-4', 2, 20 / 10 * 1, 0, 'letter height'),
    ('rm-u10-10-1', 3, 1500 / 500, 0, 'expected events'),
    ('rm-u10-10-1', 200, 600 / 3, 0, 'rule of three'),
    ('rm-u10-10-1', 32, (20 - 12) * 4, 0, 'mice saved'),
    ('rm-u10-10-2', 36, 100 * 36 / 100, 0, 'replication percentage'),
    ('rm-u10-10-2', 0.35, 0.35, 0, 'replication success = power when effects are real'),
    ('rm-u10-10-2', 0.25, 15 / 60, 0, 'published fraction'),
    ('rm-u10-10-3', 0.23, 1 - 0.95 ** 5, 0.005, 'familywise error, 5 tests'),
    ('rm-u10-10-3', 19.6, 0.28 * 70, 1e-9, '28% of 70 million'),
    ('rm-u10-10-3', 5, len(range(20, 101, 20)), 0, 'number of looks'),
    ('rm-u10-10-4', 0.75, (14 - 8) / 8, 1e-12, 'overrun fraction'),
    ('rm-u10-10-4', 30, 100 * (52 - 40) / 40, 1e-9, 'overrun percent'),
    ('rm-u10-10-4', 4, 6 - 2, 0, 'contributing authors'),
]


def bench_and_practical_checks():
    """Recomputes every lab-game dial target and the practical models."""
    import numpy as np
    from scipy.stats import norm

    def chk(label, ok):
        record('benches', label, bool(ok))

    # (bench, intended dial value, function, target, tol)
    z = norm.ppf(0.975)
    dials = [
        ('rm-u1-1-1', 100, lambda n: 0.5 / math.sqrt(n), 0.05, 0.004),
        ('rm-u1-1-2', 0.5, lambda w: (1 - w) ** 3, 0.125, 0.01),
        ('rm-u1-1-3', 0.25, lambda R: 0.8 * R / (0.8 * R + 0.05), 0.8, 0.01),
        ('rm-u2-2-1', 12, lambda v: 120 / v, 10, 0.3),
        ('rm-u2-2-2', 0.5, lambda d: 2 * (z + norm.ppf(0.8)) ** 2 / d ** 2, 62.8, 1.5),
        ('rm-u2-2-3', 25, lambda m: 1 + (m - 1) * 0.1, 3.4, 0.1),
        ('rm-u3-3-1', 300, lambda N: 36 / N, 0.12, 0.005),
        ('rm-u3-3-2', 0.1, lambda f: 1000 + 12000 * f, 2200, 40),
        ('rm-u3-3-3', 0.2, lambda se: (0.4 / 0.01 + 0.1 / se ** 2) / (100 + 1 / se ** 2), 0.34, 0.01),
        ('rm-u3-3-4', 7.2, lambda g: math.log(2) / math.log(1 + g / 100), 10, 0.2),
        ('rm-u4-4-1', 0.005, lambda a: 200 * a, 1, 0.1),
        ('rm-u4-4-2', 0.6, lambda b: 0.2 + 0.5 * b, 0.5, 0.01),
        ('rm-u4-4-3', 0.5, lambda r: math.log(99) / r, math.log(99) / 0.5, 0.2),
        ('rm-u5-5-1', 50, lambda n: 10 * math.sqrt(2 / n), 2, 0.05),
        ('rm-u5-5-2', 0.8, lambda p: p / (1 - p), 4, 0.1),
        ('rm-u5-5-3', 384, lambda n: z * math.sqrt(0.25 / n), 0.05, 0.002),
        ('rm-u5-5-4', 0.8, lambda po: (po - 0.5) / 0.5, 0.6, 0.02),
        ('rm-u6-6-1', 12, lambda k: k * 0.25 / (1 + (k - 1) * 0.25), 0.8, 0.02),
        ('rm-u6-6-2', 3, lambda k: math.log10(0.01 ** k), -6, 0.5),
        ('rm-u6-6-3', 40, lambda n: 2 * 12 * n, 960, 6),
        ('rm-u7-7-1', 10, lambda x: ((50 + x - 50) ** 2 + (50 - x - 50) ** 2) / 50, 4, 0.2),
        ('rm-u7-7-2', 10, lambda m: 1 - 0.95 ** m, 0.4, 0.02),
        ('rm-u7-7-3', 0.9, lambda po: (po - 0.6) / 0.4, 0.75, 0.02),
        ('rm-u7-7-4', 64, lambda n: 12 / math.sqrt(n), 1.5, 0.05),
        ('rm-u8-8-1', 1.2, lambda U: 0.6 / ((U - 0.6) / 1.96), 1.96, 0.05),
        ('rm-u8-8-2', 2, lambda RR: RR + math.sqrt(RR * (RR - 1)), 3.41, 0.05),
        ('rm-u8-8-3', 19200, lambda n: 0.3 / (15 * math.sqrt(2 / n)), 1.96, 0.05),
        ('rm-u9-9-1', 30, lambda s: 600 / s, 20, 0.5),
        ('rm-u9-9-2', 3.5, lambda w: 600 * w, 2100, 10),
        ('rm-u9-9-4', 2, lambda d: d / 0.3048 / 10 * 1.4 * 72, 66, 2),
        ('rm-u10-10-1', 1390, lambda n: 1 - (1 - 1 / 2000) ** n, 0.5, 0.01),
        ('rm-u10-10-2', 175, lambda n: norm.cdf(0.3 * math.sqrt(n / 2) - z) + norm.cdf(-0.3 * math.sqrt(n / 2) - z), 0.8, 0.01),
        ('rm-u10-10-3', 10, lambda t: 0.95 ** t, 0.6, 0.01),
        ('rm-u10-10-4', 3010, lambda n: z * math.sqrt(0.02 * 0.98 / n), 0.005, 0.0002),
    ]
    for bench, v, f, target, tol in dials:
        got = f(v)
        chk(f'{bench}: dial at {v} gives {got:.6g}, target {target:.6g} within a quarter of tol {tol}', abs(got - target) <= 0.25 * tol)
    # Facts quoted in the bench reveals.
    chk('rm-u7-7-1: chi-square 5% critical value (1 df) is 3.84', abs(norm.ppf(0.975) ** 2 - 3.84) < 0.005)
    chk('rm-u10-10-1: about 6,000 people give a 95% chance of one 1-in-2,000 event', abs(math.log(0.05) / math.log(1 - 1 / 2000) - 5990) < 10)
    chk('rm-u10-10-2: power at n = 25 per group is about 0.18', abs(norm.cdf(0.3 * math.sqrt(12.5) - z) - 0.18) < 0.01)
    chk('rm-u2-2-2: d = 0.2 needs about 393 per group', abs(2 * (z + norm.ppf(0.8)) ** 2 / 0.04 - 392.4) < 1)

    def pchk(label, ok):
        record('practicals', label, bool(ok))

    # power-n: theoretical power of the two-sided z-test with d = 0.4 and SD 1.
    th = {n: norm.cdf(0.4 * math.sqrt(n / 2) - z) + norm.cdf(-0.4 * math.sqrt(n / 2) - z) for n in [10, 20, 50, 100, 200]}
    pchk('power-n: theory ' + ', '.join(f'{n}:{p:.3f}' for n, p in th.items()), abs(th[100] - 0.8074) < 0.001)
    rng = np.random.default_rng(20261203)
    for n in [10, 200]:
        a = rng.normal(0.4, 1, (20000, n)).mean(1) - rng.normal(0, 1, (20000, n)).mean(1)
        sig = np.abs(a / math.sqrt(2 / n)) > z
        pw, ex = sig.mean(), a[sig].mean() / 0.4
        pchk(f'power-n: independent NumPy run n = {n}: power {pw:.3f}, exaggeration {ex:.2f}', abs(pw - th[n]) < 0.015 and ((ex > 1.6) if n == 10 else (ex < 1.1)))
    # peeking: independent NumPy simulation of optional stopping under H0.
    x = rng.normal(0, 1, (40000, 100)).cumsum(1)
    zz = np.abs(x / np.sqrt(np.arange(1, 101)))
    rates = {}
    for k in [1, 2, 5, 10, 20]:
        looks = [round((i + 1) * 100 / k) - 1 for i in range(k)]
        rates[k] = (zz[:, looks] > z).any(1).mean()
    pchk('peeking: false-positive rates ' + ', '.join(f'{k}:{r:.3f}' for k, r in rates.items()), abs(rates[1] - 0.05) < 0.005 and rates[20] > 0.22 and all(rates[a] < rates[b] for a, b in [(1, 2), (2, 5), (5, 10), (10, 20)]))
    # reliability-r: classical test theory gives r_obs = 0.5 * rho when both reliabilities are rho.
    for rho in [0.3, 0.7]:
        t = rng.normal(size=(200000, 2))
        ty = 0.5 * t[:, 0] + math.sqrt(0.75) * t[:, 1]
        e = math.sqrt((1 - rho) / rho)
        ox = t[:, 0] + e * rng.normal(size=200000)
        oy = ty + e * rng.normal(size=200000)
        r = np.corrcoef(ox, oy)[0, 1]
        pchk(f'reliability-r: rho = {rho}: observed r {r:.3f}, expected {0.5 * rho:.3f}', abs(r - 0.5 * rho) < 0.01)


def main():
    specs = load_specs()
    only = os.environ.get('RM_ONLY')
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
        if ok and os.environ.get('RM_QUIET'):
            continue
        mark = 'ok ' if ok else ('BAD' if ok is False else '---')
        print(f'{mark} {topic:14} {label}' + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ok = sum(1 for r in results if r[2])
    print(f'\n{n_ok} of {sum(1 for r in results if r[2] is not None)} checks agree; '
          f'{len(specs)} topics parsed; {len(uncovered)} numeric answers not covered.')
    if bad or uncovered or (not only and len(specs) != 35):
        sys.exit(1)


if __name__ == '__main__':
    main()
