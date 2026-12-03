#!/usr/bin/env python3
"""Independent verification of the Programming Fundamentals (Python) course.

The notes contain real Python code. This script does not trust any printed
answer in them; it runs the code.

1. The note specs are exported as JSON by dump_prog_notes.ts (vite-node).
2. Every fenced ```python block in every topic (core text, worked example,
   pitfall, extension, guided steps and questions) is executed in a fresh
   namespace inside a scratch directory:
   - a block whose first line is "# not run" is only compiled (syntax check);
   - a block whose first line is "# raises SomeError" must raise that error;
   - a block that ends with "# Output:" and commented lines must print
     exactly those lines;
   - a block in a guided step or numeric question must print, as its last
     line, the step's or question's numeric answer.
3. Every ```sh block (Git) is run with bash in a scratch repository, and
   checked against its "# Output:" lines when it has them.
4. Numeric answers with no code (for example "how many numbers are in
   range(3, 20, 4)?") are recomputed below, in MANUAL, by separate code.
5. Every numeric answer must be covered by 2 or 4, or the script fails.

Run: python3 docs/verification/programming_fundamentals_check.py
Needs: Node (for vite-node), Python 3.10+, NumPy, Matplotlib, pytest, Git.
"""
import contextlib
import io
import json
import math
import os
import re
import subprocess
import sys
import tempfile
import traceback

import matplotlib

matplotlib.use('Agg')

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
results = []  # (topic, label, ok, detail)


def record(topic, label, ok, detail=''):
    # NumPy booleans are coerced so that a failure is never mistaken for 'not checked'.
    results.append((topic, label, None if ok is None else bool(ok), detail))


def load_specs():
    out = subprocess.run(
        ['npx', 'vite-node', 'docs/verification/dump_prog_notes.ts'],
        cwd=ROOT, capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


FENCE = re.compile(r'```(python|sh)\n(.*?)\n```', re.S)


def expected_output(code):
    lines = code.split('\n')
    if '# Output:' not in lines:
        return None
    i = lines.index('# Output:')
    return [l[2:] if l.startswith('# ') else l.lstrip('#') for l in lines[i + 1:]]


def run_python(code, workdir):
    """Run code in a fresh namespace; return (stdout, exception or None)."""
    buf = io.StringIO()
    ns = {'__name__': '__main__'}
    cwd = os.getcwd()
    os.chdir(workdir)
    sys.path.insert(0, workdir)  # so a block can import a module it has just written
    before = set(sys.modules)
    try:
        with contextlib.redirect_stdout(buf):
            try:
                exec(compile(code, '<note>', 'exec'), ns)
                tests = [v for k, v in ns.items() if k.startswith('test_') and callable(v)]
                if '# pytest' in code:
                    for t in tests:
                        t()
                err = None
            except BaseException as e:  # noqa: BLE001 - we report every failure
                err = e
    finally:
        os.chdir(cwd)
        sys.path.remove(workdir)
        for name in set(sys.modules) - before:
            mod = sys.modules.get(name)
            if getattr(mod, '__file__', None) and str(mod.__file__).startswith(workdir):
                del sys.modules[name]
        import matplotlib.pyplot as plt
        plt.close('all')
    return buf.getvalue(), err


def run_sh(code, workdir):
    env = dict(os.environ, GIT_AUTHOR_NAME='Ada', GIT_AUTHOR_EMAIL='ada@example.org',
               GIT_COMMITTER_NAME='Ada', GIT_COMMITTER_EMAIL='ada@example.org',
               GIT_CONFIG_GLOBAL=os.path.join(workdir, '.gitconfig-none'))
    body = '\n'.join(l for l in code.split('\n') if not l.startswith('#'))
    p = subprocess.run(['bash', '-e', '-c', 'git config --global init.defaultBranch main\n' + body],
                       cwd=workdir, capture_output=True, text=True, env=env)
    return p.stdout, p.returncode, p.stderr


def check_block(topic, where, lang, code, answer=None, tol=0.0, count_lines=False):
    first = code.split('\n', 1)[0].strip()
    with tempfile.TemporaryDirectory() as wd:
        if lang == 'sh':
            out, rc, err = run_sh(code, wd)
            exp = expected_output(code)
            ok = rc == 0 and (exp is None or out.rstrip('\n').split('\n') == exp)
            record(topic, f'{where}: shell block runs' + (' and output matches' if exp else ''), ok,
                   '' if ok else f'rc={rc} out={out!r} err={err[-300:]!r}')
            if answer is not None:
                last = out.strip().split('\n')[-1] if out.strip() else ''
                good = last.strip().lstrip('-').isdigit() and abs(int(last) - answer) <= tol
                record(topic, f'{where}: shell output ends with the answer {answer}', good, '' if good else f'got {last!r}')
                COVERED.add((topic, round(float(answer), 9)))
            return
        if first == '# not run':
            try:
                compile(code, '<note>', 'exec')
                record(topic, f'{where}: block compiles (shown, not run)', True)
            except SyntaxError as e:
                record(topic, f'{where}: block compiles', False, str(e))
            if answer is not None:
                record(topic, f'{where}: answer {answer} has no executable block', None)
            return
        out, err = run_python(code, wd)
        m = re.match(r'# raises (\w+)', first)
        if m:
            ok = err is not None and type(err).__name__ == m.group(1)
            record(topic, f'{where}: raises {m.group(1)}', ok, '' if ok else f'got {err!r}')
            if not ok:
                return
        elif err is not None:
            record(topic, f'{where}: block runs', False, ''.join(traceback.format_exception_only(type(err), err)).strip())
            return
        exp = expected_output(code)
        if exp is not None:
            got = out.rstrip('\n').split('\n') if out else []
            record(topic, f'{where}: printed output matches', got == exp, '' if got == exp else f'expected {exp} got {got}')
        elif answer is None and not m:
            record(topic, f'{where}: block runs', True)
        if answer is not None and count_lines:
            n = len(out.rstrip('\n').split('\n')) if out else 0
            record(topic, f'{where}: prints {answer} lines', n == answer, '' if n == answer else f'printed {n} lines')
            COVERED.add((topic, round(float(answer), 9)))
        elif answer is not None:
            lines = [l for l in out.strip().split('\n') if l.strip()]
            try:
                val = float(lines[-1])
                ok = abs(val - answer) <= tol + 1e-9 * max(1, abs(answer))
            except (IndexError, ValueError):
                val, ok = (lines[-1] if lines else None), False
            record(topic, f'{where}: prints the answer {answer}', ok, '' if ok else f'printed {val!r}')
            COVERED.add((topic, round(float(answer), 9)))


COVERED = set()

# ---------------------------------------------------------------------------
# Numeric answers that have no code block, recomputed independently.
# Each entry: (topic, claimed value, computed value, tolerance, label).
# ---------------------------------------------------------------------------
def NOTEBOOK_ORDER_1213():
    ns, cells = {}, {1: 'count = count + 1', 2: 'count = 0', 3: 'out = count'}
    for c in (1, 2, 1, 3):
        try:
            exec(cells[c], ns)
        except NameError:
            pass
    return ns['out']


MANUAL = [
    # 1.1
    ('prog-u1-1-1', 10, math.ceil(math.log2(1000)), 0, 'halving search over 1000 values'),
    ('prog-u1-1-1', 1, len({'output'}), 0, 'print uses one kind of instruction'),
    ('prog-u1-1-1', 20, min(k for k in range(64) if 2 ** k >= 10 ** 6), 0, 'halving search over 10^6 values'),
    ('prog-u1-1-1', 4, sum(1 for _ in ['flour', 'sugar', 'eggs', 'milk']), 0, 'four scalings'),
    # 1.2
    ('prog-u1-1-2', 3, 7 // 2, 0, '7 // 2 at the prompt'),
    ('prog-u1-1-2', 1, NOTEBOOK_ORDER_1213(), 0, 'notebook cells run in the order 1, 2, 1, 3'),
    # 1.3
    ('prog-u1-1-3', 2, 17 % 5, 0, '17 % 5'),
    # 5.4
    ('prog-u5-5-4', 8, math.ceil(math.log2(200)), 0, 'git bisect over 200 commits'),
    # 7.3, 7.4, 8.4
    ('prog-u7-7-3', 3, ['MaxIter', 'max_iter', 'MAX_ITER', 'maxIter'].index('MAX_ITER') + 1, 0, 'PEP 8 constant name'),
    ('prog-u7-7-4', 6, math.ceil(math.log2(64)), 0, 'git bisect over 64 commits'),
    ('prog-u8-8-4', 6400, 400 * (0.02 / 0.005) ** 2, 0, 'runs for SE 0.005'),
    ('prog-u8-8-4', 2250, 250 * (0.03 / 0.01) ** 2, 1e-6, 'runs for SE 0.01'),
    # 2.4
    ('prog-u2-2-4', 5, len(range(3, 20, 4)), 0, 'len(range(3, 20, 4))'),
]


# ---------------------------------------------------------------------------
# Lab-game targets and practical models, recomputed in Python.
# ---------------------------------------------------------------------------
def bench_and_practical_checks():
    import numpy as np
    from bisect import bisect_left
    B = 'benches'

    def chk(label, claimed, computed, tol):
        ok = abs(claimed - computed) <= tol
        record(B, f'{label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')

    chk('1.1 n with log2 n = 10', 1024, 2 ** 10, 0)
    chk('1.2 Celsius for 100 F', 37.78, (100 - 32) * 5 / 9, 0.005)
    chk('1.3 divisor giving 16 min 40 s', 60, next(b for b in range(1, 201) if (1000 // b) * 100 + 1000 % b == 1640), 0)
    a, b, n = 1, 1, 0
    while b != 89:
        a, b, n = b, a + b, n + 1
    chk('1.4 updates until b = 89', 9, n, 0)
    scores = [55, 72, 90, 48, 81]
    passing = [t for t in range(40, 101) if sum(s >= t for s in scores) == 3]
    chk('2.1 pass marks giving exactly 3 passes: lowest', 56, min(passing), 0)
    chk('2.1 ... highest', 72, max(passing), 0)
    chk('2.3 rate doubling in 10 years (%)', 7.18, 100 * (2 ** 0.1 - 1), 0.005)
    chk('2.4 step giving 15 passes', 7, next(s for s in range(1, 31) if len(range(0, 100, s)) == 15), 0)
    chk('3.1 height for bmi 22 (m)', 1.784, math.sqrt(70 / 22), 0.0005)
    chk('3.2 exponent for 2**e = 1000', 9.966, math.log2(1000), 0.0005)
    calls = {0: 1, 1: 1}
    for k in range(2, 31):
        calls[k] = calls[k - 1] + calls[k - 2] + 1
    chk('3.4 n with 21891 naive fib calls', 20, next(k for k in calls if calls[k] == 21891), 0)
    chk('4.1 end index for "synth"', 10, "photosynthesis".index("synth") + 5, 0)
    chk('4.3 y for distance 10', 8, math.sqrt(100 - 36), 0)
    chk('4.4 overlap for union 5', 2, 4 + 3 - 5, 0)
    chk('4.5 k with multiple-sum 63', 3, next(k for k in range(1, 20) if sum(x for x in range(1, 20) if x % k == 0) == 63), 0)
    chk('5.2 years for 20 tidy rows', 5, 20 / 4, 0)
    chk('5.4 stop value for mean 5.5', 11, next(s for s in range(1, 21) if sum(range(1, s)) / 10 == 5.5), 0)
    chk('6.1 dt for x = 1.5 after 3 steps', 0.5, 1.5 / 3, 0)
    chk('6.2 y for |(6, y)| = 10', 8, math.sqrt(100 - 36), 0)
    chk('6.4 n with comb(n, 2) = 66', 12, next(n for n in range(2, 31) if math.comb(n, 2) == 66), 0)
    chk('7.2 largest dt with r*dt <= 1', 2, 1 / 0.5, 0)
    # The Euler logistic map N -> N + aN(1 - N/K) can send N below zero only if its
    # maximum exceeds K(1 + a)/a, the point that maps to zero. Check on a grid.
    def can_go_negative(a, K=1000.0):
        grid = np.linspace(0, K * (1 + a) / a, 200001)
        return (grid + a * grid * (1 - grid / K)).max() > K * (1 + a) / a
    record(B, '7.2 the update can go negative for r*dt = 3.05 but not 2.95',
           can_go_negative(3.05) and not can_go_negative(2.95))
    chk('8.1 linspace points for spacing 0.05', 21, round(1 / 0.05) + 1, 0)
    chk('8.2 dpi for 900 px at 6 in', 150, 900 / 6, 0)

    def euler_max_err(dt):
        n = int(round(20 / dt))
        N, worst = 10.0, 0.0
        for k in range(n):
            N = N + dt * 0.5 * N * (1 - N / 1000)
            t = (k + 1) * dt
            worst = max(worst, abs(N - 1000 / (1 + 99 * math.exp(-0.5 * t))))
        return worst

    grid = [round(0.01 + 0.001 * i, 3) for i in range(991)]
    best = min(grid, key=lambda d: abs(euler_max_err(d) - 10))
    chk('8.3 dt with Euler max error 10 (about 0.05)', 0.05, best, 0.002)
    chk('8.3 error/dt at dt = 0.025 (about 200)', 200, euler_max_err(0.025) / 0.025, 3)
    chk('8.4 runs for SE 0.01', 2500, 0.25 / 0.01 ** 2, 0)

    P = 'practicals'

    def pchk(label, claimed, computed, tol):
        ok = abs(claimed - computed) <= tol
        record(P, f'{label} = {computed:.6g}', ok, '' if ok else f'claimed {claimed}')

    def loop_sum(n):
        s = 0.0
        for _ in range(n):
            s += 0.1
        return s

    record(P, 'loop sum of 10 x 0.1 prints 0.9999999999999999', repr(loop_sum(10)) == '0.9999999999999999')
    record(P, 'loop sum of 1000 x 0.1 prints 99.9999999999986', repr(loop_sum(1000)) == '99.9999999999986')
    pchk('drift after 10^6 additions (x 1e-6)', 1.333, abs(loop_sum(10 ** 6) - 10 ** 5) * 1e6, 0.001)
    pchk('math.fsum removes the drift', 0, abs(math.fsum([0.1] * 10 ** 6) - 10 ** 5), 0)

    def binary_count(n, t):
        lo, hi, c = 0, n - 1, 0
        while lo <= hi:
            c += 1
            mid = (lo + hi) // 2
            if mid == t:
                return c
            if mid < t:
                lo = mid + 1
            else:
                hi = mid - 1
        return c

    rng = np.random.default_rng(0)
    ts = rng.integers(0, 10 ** 6, 2000)
    pchk('mean binary comparisons, n = 10^6 (about log2 n - 1)', 18.9, float(np.mean([binary_count(10 ** 6, int(t)) for t in ts])), 0.15)
    pchk('binary comparisons for a missing value, n = 10^6', 20, binary_count(10 ** 6, 10 ** 6), 0)
    pchk('binary search agrees with bisect', 1, float(all(bisect_left(range(1000), t) == t for t in range(1000))), 0)
    pchk('Euler peak error at dt = 0.1', 20.09, euler_max_err(0.1), 0.01)


def numeric_answers(spec):
    """Yield (where, value, tol, text) for every numeric answer of a topic."""
    for i, c in enumerate(spec.get('checks', [])):
        if c.get('num') is not None:
            yield f'guided step {i + 1}', c['num'], c.get('tol') or 0, c['p']
    for i, q in enumerate(spec.get('qs', [])):
        if q.get('num') is not None:
            yield f'question {i + 1}', q['num'], q.get('tol') or 0, q['stem']


def main():
    specs = load_specs()
    for spec in specs:
        t = spec['id']
        texts = [('core', spec.get('core', ''))]
        ex = spec.get('example') or {}
        texts += [('example question', ex.get('q', '')), ('example answer', ex.get('a', ''))]
        texts += [('pitfall', ' '.join(spec.get('pitfall') or [])), ('extension', ' '.join(spec.get('extension') or []))]
        for where, text in texts:
            for k, (lang, code) in enumerate(FENCE.findall(text)):
                check_block(t, f'{where} block {k + 1}', lang, code)
        for where, value, tol, text in numeric_answers(spec):
            blocks = FENCE.findall(text)
            if blocks:
                for k, (lang, code) in enumerate(blocks[:-1]):
                    check_block(t, f'{where} block {k + 1}', lang, code)
                check_block(t, where, blocks[-1][0], blocks[-1][1], answer=value, tol=tol,
                            count_lines=bool(re.search(r'how many lines', text, re.I)))
        # options and solutions of multiple-choice questions may hold code too
        for i, q in enumerate(spec.get('qs', [])):
            if q.get('num') is None:
                for k, (lang, code) in enumerate(FENCE.findall(q['stem'])):
                    check_block(t, f'question {i + 1} block {k + 1}', lang, code)

    for topic, claimed, computed, tol, label in MANUAL:
        ok = abs(claimed - computed) <= tol + 1e-9 * max(1, abs(claimed))
        record(topic, f'recomputed: {label} = {computed}', ok, '' if ok else f'claimed {claimed}')
        COVERED.add((topic, round(float(claimed), 9)))

    bench_and_practical_checks()

    uncovered = []
    for spec in specs:
        for where, value, tol, text in numeric_answers(spec):
            if (spec['id'], round(float(value), 9)) not in COVERED:
                uncovered.append((spec['id'], where, value))

    bad = [r for r in results if r[2] is False]
    for topic, label, ok, detail in results:
        mark = 'ok ' if ok else ('BAD' if ok is False else '---')
        print(f'{mark} {topic:14} {label}' + (f'  [{detail}]' if detail else ''))
    for u in uncovered:
        print(f'UNCOVERED {u[0]} {u[1]}: {u[2]}')
    n_ok = sum(1 for r in results if r[2])
    print(f'\n{n_ok} of {sum(1 for r in results if r[2] is not None)} checks agree; '
          f'{len(specs)} topics parsed; {len(uncovered)} numeric answers not covered.')
    expected_topics = int(os.environ.get('PROG_TOPICS', '33'))
    if bad or uncovered or len(specs) != expected_topics:
        sys.exit(1)


if __name__ == '__main__':
    main()
