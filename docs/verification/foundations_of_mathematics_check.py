#!/usr/bin/env python3
"""Independent verification of the Foundations of Mathematics course.

1. The note specs, the lab-game sliders and the practical models are
   exported as JSON by dump_fm_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 85 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists: truth tables and
   brute-force enumeration with itertools, SymPy (primes, divisors, Bell
   numbers, exact sums, polynomial roots and limits), exact fractions,
   cmath for complex numbers, long division for repeating decimals and
   NumPy. The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed, and the slider position that
   solves the problem must score full marks on the game's own grid while
   the starting position must not.
4. Every practical model is re-derived: prime counts by SymPy against the
   published values, Euclid step counts by a recursive gcd, the average
   step count by an independent NumPy simulation, and the compound-interest
   gap against its series expansion.

Run: python3 docs/verification/foundations_of_mathematics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SymPy.
Set FM_QUIET=1 to print only failures and the summary.
"""
import cmath
import itertools as it
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F

import numpy as np
import sympy
from sympy.functions.combinatorial.numbers import bell

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('FM_QUIET'))
RNG = np.random.default_rng(20261203)
results = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_fm_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Helpers that do not reuse the notes' formulas.
# ---------------------------------------------------------------------------
TF = (False, True)


def rows(k):
    return list(it.product(TF, repeat=k))


def implies(p, q):
    return (not p) or q


def relations(n):
    """Every relation on {0..n-1}, as a frozenset of pairs."""
    pairs = list(it.product(range(n), repeat=2))
    for mask in range(1 << len(pairs)):
        yield frozenset(p for i, p in enumerate(pairs) if mask >> i & 1)


def is_equivalence(R, n):
    if any((a, a) not in R for a in range(n)):
        return False
    if any((b, a) not in R for a, b in R):
        return False
    return all((a, d) in R for a, b in R for c, d in R if b == c)


def functions(n, m):
    return list(it.product(range(m), repeat=n))


def cantor_walk(x, y):
    """Position of (x, y) when N x N is listed diagonal by diagonal, (0,0) first, y rising within a diagonal."""
    k = 0
    for s in it.count():
        for yy in range(s + 1):
            if (s - yy, yy) == (x, y):
                return k
            k += 1


def repetend(q):
    """Length of the repeating block of 1/q by long division, tracking remainders."""
    seen, r, i = {}, 1 % q, 0
    while r and r not in seen:
        seen[r] = i
        r = r * 10 % q
        i += 1
    return 0 if r == 0 else i - seen[r]


def gcd_rec(a, b):
    return a if b == 0 else gcd_rec(b, a % b)


def div_steps(a, b):
    a, b = max(a, b), min(a, b)
    k = 0
    while b:
        a, b = b, a % b
        k += 1
    return k



def tilings(n):
    """Domino tilings of a 2 x n strip: ordered sequences of 1s (upright) and 2s (stacked pair) summing to n."""
    return sum(1 for k in range(n + 1) for c in it.product((1, 2), repeat=k) if sum(c) == n)


def bisect_width(f, lo, hi, steps):
    for _ in range(steps):
        mid = (lo + hi) / 2
        if f(lo) * f(mid) <= 0:
            hi = mid
        else:
            lo = mid
    return hi - lo


def subtraction_steps(a, b):
    k = 0
    while a != b:
        a, b = (a - b, b) if a > b else (a, b - a)
        k += 1
    return k


x = sympy.symbols('x')
A4, B3 = {1, 2, 3, 4}, {3, 4, 5}

# ---------------------------------------------------------------------------
# MANUAL: (topic, slot, independently computed value, label).
# Slots: c0, c1 are the guided steps; q0, q1, q2 the numeric questions.
# ---------------------------------------------------------------------------
MANUAL = [
    # 1.1 Propositions
    ('fm-u1-1-1', 'c0', len(rows(3)), 'rows for 3 propositions'),
    ('fm-u1-1-1', 'c1', sum(1 for p, q in rows(2) if not implies(p, q)), 'rows where p => q is false'),
    ('fm-u1-1-1', 'q0', len(rows(4)), 'rows for 4 propositions'),
    ('fm-u1-1-1', 'q1', sum(1 for p, q, r in rows(3) if p and (q or r)), 'p and (q or r) true'),
    ('fm-u1-1-1', 'q2', len(set(it.product(TF, repeat=4))), 'distinct 4-row columns'),
    # 1.2 Quantifiers
    ('fm-u1-1-2', 'c0', sum(1 for v in range(1, 11) if v * v > 50), 'x^2 > 50 on 1..10'),
    ('fm-u1-1-2', 'c1', sum(1 for v in range(1, 11) if not v * v >= 2 * v), 'counterexamples to x^2 >= 2x'),
    ('fm-u1-1-2', 'q0', sum(1 for n in range(1, 21) if n % 2 and not sympy.isprime(n)), 'odd non-primes up to 20'),
    ('fm-u1-1-2', 'q1', sum(1 for a, b in it.product(range(1, 4), repeat=2) if a < b), 'pairs with x < y'),
    ('fm-u1-1-2', 'q2', sum(1 for a in range(1, 7) if all(a >= b for b in range(1, 7))), 'x >= every y'),
    # 1.3 Direct proof
    ('fm-u1-1-3', 'c0', (6 + 10) // 2, '(a+b)/2'),
    ('fm-u1-1-3', 'c1', ((2 * 4 + 1) ** 2 - 1) // 2, '((2k+1)^2 - 1)/2 at k = 4'),
    ('fm-u1-1-3', 'q0', (7 ** 2 - 1) // 2, '(49 - 1)/2'),
    ('fm-u1-1-3', 'q1', (3 * 4 * 5) // 3, 'c / a'),
    ('fm-u1-1-3', 'q2', sum(range(1, 20, 2)), 'sum of odd numbers to 19'),
    # 1.4 Contradiction and contrapositive
    ('fm-u1-1-4', 'c0', 9 ** 2 % 2, '81 mod 2'),
    ('fm-u1-1-4', 'c1', math.prod([2, 3, 5, 7]) + 1, 'Euclid number'),
    ('fm-u1-1-4', 'q0', min(sympy.factorint(math.prod(sympy.primerange(2, 14)) + 1)), 'smallest factor of 30031'),
    ('fm-u1-1-4', 'q1', next(n for n in range(1, 30) if math.perm(12, n) == 0), 'smallest n with no injection into 12 months'),
    ('fm-u1-1-4', 'q2', sum(1 for f in [lambda p, q: implies(p, q), lambda p, q: implies(q, p), lambda p, q: implies(not p, not q), lambda p, q: implies(not q, not p)] if all(f(p, q) == implies(p, q) for p, q in rows(2))), 'equivalent forms by truth table'),
    # 1.5 Induction
    ('fm-u1-1-5', 'c0', sympy.summation(sympy.Symbol('k'), (sympy.Symbol('k'), 1, 100)), 'sum 1..100'),
    ('fm-u1-1-5', 'c1', int('1' * 10, 2), 'ten 1-bits'),
    ('fm-u1-1-5', 'q0', sum(k * k for k in range(1, 11)), 'squares to 10'),
    ('fm-u1-1-5', 'q1', min(N for N in range(1, 40) if all(2 ** n > n * n for n in range(N, 200))), 'base case for 2^n > n^2'),
    ('fm-u1-1-5', 'q2', tilings(8), 'domino tilings by enumeration'),
    # 2.1 Sets
    ('fm-u2-2-1', 'c0', len(A4 | B3), '|A u B|'),
    ('fm-u2-2-1', 'c1', len(list(it.product(A4, B3))), '|A x B|'),
    ('fm-u2-2-1', 'q0', sum(1 for r in range(5) for _ in it.combinations(A4, r)), 'subsets of a 4-set'),
    ('fm-u2-2-1', 'q1', (lambda Fr, Sp: 30 - len(Fr | Sp))(set(range(18)), set(range(10, 25))), 'neither, with explicit sets'),
    ('fm-u2-2-1', 'q2', sum(1 for m in range(1 << 10) if m & 1), 'subsets containing 1'),
    # 2.2 Relations
    ('fm-u2-2-2', 'c0', len({n % 5 for n in range(-50, 50)}), 'residues mod 5'),
    ('fm-u2-2-2', 'c1', sum(1 for _ in relations(3)), 'relations on 3 elements'),
    ('fm-u2-2-2', 'q0', sum(1 for R in relations(4) if is_equivalence(R, 4)), 'equivalence relations on 4 elements, brute force'),
    ('fm-u2-2-2', 'q1', sum(1 for R in relations(3) if all((a, a) in R for a in range(3))), 'reflexive relations on 3 elements'),
    ('fm-u2-2-2', 'q2', 17 % 5, '17 mod 5'),
    # 2.3 Functions
    ('fm-u2-2-3', 'c0', len(functions(3, 4)), 'functions 3 -> 4'),
    ('fm-u2-2-3', 'c1', sum(1 for f in functions(3, 4) if len(set(f)) == 3), 'injections 3 -> 4'),
    ('fm-u2-2-3', 'q0', sum(1 for f in functions(5, 5) if len(set(f)) == 5), 'bijections 5 -> 5'),
    ('fm-u2-2-3', 'q1', sum(1 for f in functions(4, 2) if len(set(f)) == 2), 'surjections 4 -> 2'),
    ('fm-u2-2-3', 'q2', sympy.solve(3 * x + 2 - 11, x)[0], 'solve 3x + 2 = 11'),
    # 2.4 Cardinality
    ('fm-u2-2-4', 'c0', len(list(it.chain.from_iterable(it.combinations('abc', r) for r in range(4)))), 'power set of {a,b,c}'),
    ('fm-u2-2-4', 'c1', cantor_walk(2, 1), 'diagonal walk to (2,1)'),
    ('fm-u2-2-4', 'q0', cantor_walk(3, 4), 'diagonal walk to (3,4)'),
    ('fm-u2-2-4', 'q1', len({F(p, q) for q in range(1, 6) for p in range(1, q + 1)}), 'distinct fractions in (0,1], q <= 5'),
    ('fm-u2-2-4', 'q2', 2 ** (2 ** 0), '|P(P(empty))|'),
    # 3.1 Integers
    ('fm-u3-3-1', 'c0', max(d for d in range(1, 37) if 84 % d == 0 and 36 % d == 0), 'gcd by trial'),
    ('fm-u3-3-1', 'c1', 84 - 36 * (84 // 36), 'remainder'),
    ('fm-u3-3-1', 'q0', min(m for m in range(1, 217) if m % 12 == 0 and m % 18 == 0), 'lcm by search'),
    ('fm-u3-3-1', 'q1', len(sympy.divisors(360)), 'divisors of 360'),
    ('fm-u3-3-1', 'q2', sympy.primepi(49), 'pi(49)'),
    # 3.2 Rationals
    ('fm-u3-3-2', 'c0', sympy.nsimplify(sympy.Rational(27, 99)).p, '27/99 reduced'),
    ('fm-u3-3-2', 'c1', F('0.125').denominator, '0.125 reduced'),
    ('fm-u3-3-2', 'q0', (F(1, 10) + F(6, 90)).denominator, '0.1666... reduced'),
    ('fm-u3-3-2', 'q1', abs(17 ** 2 - 2 * 12 ** 2), 'Pell check'),
    ('fm-u3-3-2', 'q2', repetend(7), '1/7 by long division'),
    # 3.3 The real line
    ('fm-u3-3-3', 'c0', sympy.limit(1 - 1 / sympy.Symbol('n'), sympy.Symbol('n'), sympy.oo), 'limit of 1 - 1/n'),
    ('fm-u3-3-3', 'c1', 5 - 1, 'interval (1, 5)'),
    ('fm-u3-3-3', 'q0', float(sympy.nsolve(x ** 2 - 5, x, 2)), 'root of x^2 = 5 by Newton'),
    ('fm-u3-3-3', 'q1', bisect_width(lambda t: t * t - 2, 1.0, 2.0, 10), 'run bisection on x^2 - 2'),
    ('fm-u3-3-3', 'q2', len([k for k in range(-10, 10) if -2.5 < k < 3.7]), 'integers in (-2.5, 3.7)'),
    # 3.4 Complex numbers
    ('fm-u3-3-4', 'c0', abs(complex(3, 4)), '|3 + 4i|'),
    ('fm-u3-3-4', 'c1', (complex(3, 4) ** 2).real, 'Re (3 + 4i)^2'),
    ('fm-u3-3-4', 'q0', (complex(1, 1) ** 8).real, '(1 + i)^8'),
    ('fm-u3-3-4', 'q1', math.degrees(cmath.phase(1 + 1j)), 'arg(1 + i)'),
    ('fm-u3-3-4', 'q2', sum(1 for r in np.roots([1, 0, 0, 0, 0, 0, -1]) if r.real > 1e-9), 'roots of z^6 = 1 with Re > 0'),
    # 4.1 Polynomials
    ('fm-u4-4-1', 'c0', sympy.rem(x ** 3 - 2 * x + 5, x - 2), 'polynomial remainder'),
    ('fm-u4-4-1', 'c1', sum(sympy.solve(x ** 2 - 5 * x + 6, x)), 'sum of roots by solving'),
    ('fm-u4-4-1', 'q0', len(sympy.real_roots(x ** 3 - x)), 'real roots of x^3 - x'),
    ('fm-u4-4-1', 'q1', sympy.limit((3 * x ** 2 + 1) / (x ** 2 - 4), x, sympy.oo), 'limit at infinity'),
    ('fm-u4-4-1', 'q2', len(sympy.solve(sympy.denom(sympy.cancel((3 * x ** 2 + 1) / (x ** 2 - 4))), x)), 'zeros of the reduced denominator'),
    # 4.2 Exponentials and logarithms
    ('fm-u4-4-2', 'c0', (1024).bit_length() - 1, 'bit length of 1024'),
    ('fm-u4-4-2', 'c1', next(k for k in range(10) if 3 ** k == 81), '3^k = 81'),
    ('fm-u4-4-2', 'q0', float(sympy.nsolve(sympy.exp(0.05 * x) - 2, x, 10)), 'solve e^(0.05t) = 2 numerically'),
    ('fm-u4-4-2', 'q1', len(str(2 ** 100)), 'digits of 2^100'),
    ('fm-u4-4-2', 'q2', float(F(1, 2) ** (11460 // 5730)), 'two half-lives'),
    # 4.3 Trigonometry
    ('fm-u4-4-3', 'c0', math.sin(math.pi / 6), 'sin 30 degrees'),
    ('fm-u4-4-3', 'c1', math.radians(135), '135 degrees in radians'),
    ('fm-u4-4-3', 'q0', math.cos(2 * math.pi / 3), 'cos 120 degrees'),
    ('fm-u4-4-3', 'q1', float(sympy.periodicity(sympy.sin(3 * x), x)), 'period by SymPy'),
    ('fm-u4-4-3', 'q2', math.sin(1.2) ** 2 + math.cos(1.2) ** 2, 'Pythagorean identity numerically'),
    # 4.4 Series notation
    ('fm-u4-4-4', 'c0', sum(k * k for k in range(1, 6)), 'squares to 5'),
    ('fm-u4-4-4', 'c1', list(range(3, 100, 4))[6], '7th term by listing'),
    ('fm-u4-4-4', 'q0', sum(3 * 2 ** k for k in range(10)), 'geometric sum'),
    ('fm-u4-4-4', 'q1', sympy.summation(sympy.Rational(1, 3) ** sympy.Symbol('k'), (sympy.Symbol('k'), 0, sympy.oo)), 'infinite geometric series'),
    ('fm-u4-4-4', 'q2', sum(range(1, 24, 2)), 'first 12 odd numbers'),
]

# No answers here rest on simulation; the list is kept for the shared runner.
SIM = []

# Numbers stated in prose (worked examples, multiple-choice explanations,
# lab-game and practical text): (where, stated, computed, tolerance).
PROSE = [
    ('1.4 example: 30031 = 59 * 509', 1, float(sympy.factorint(30031) == {59: 1, 509: 1}), 0),
    ('1.3 bench: first failure of n^2+n+41 is n = 40', 40, next(n for n in range(100) if not sympy.isprime(n * n + n + 41)), 0),
    ('1.3 bench: 1681 = 41^2', 1681, 41 ** 2, 0),
    ('3.1 example: gcd(252, 198)', 18, math.gcd(252, 198), 0),
    ('3.1 example: 4*252 - 5*198', 18, 4 * 252 - 5 * 198, 0),
    ('3.1 transfer: gears 84 and 36 meet after', 252, math.lcm(84, 36), 0),
    ('3.2 bench: 1/13 repeats every', 6, repetend(13), 0),
    ('3.2 bench: 1/7 = 0.(142857)', 142857, int(str(F(10 ** 6, 7) // 1)), 0),
    ('3.2 bench: 1/13 = 0.(076923)', 76923, int(F(10 ** 6, 13) // 1), 0),
    ('3.3 concept: 2^-20 about 9.5e-7', 9.5e-7, 2 ** -20, 5e-9),
    ('3.3 concept: 2^-19 about 1.9e-6', 1.9e-6, 2 ** -19, 1e-8),
    ('4.2 example: doubling time 13.86 years', 13.86, math.log(2) / 0.05, 0.005),
    ('4.2 example: rule of 70 gives 14', 14, 70 / 5, 0),
    ('4.2 transfer: 100x intensity is 20 dB', 20, 10 * math.log10(100), 1e-12),
    ('4.3 example: sin 75 degrees', 0.9659, math.sin(math.radians(75)), 0.00005),
    ('4.3 transfer: tide omega 2pi/12.4', 0.507, 2 * math.pi / 12.4, 0.0005),
    ('4.3 transfer distractor: 12.4/2pi', 1.97, 12.4 / (2 * math.pi), 0.005),
    ('4.3 transfer distractor: 1/12.4', 0.081, 1 / 12.4, 0.0005),
    ('4.4 transfer: bouncing ball total distance', 6, float(2 + 2 * sympy.summation(sympy.Rational(1, 2) ** sympy.Symbol('k'), (sympy.Symbol('k'), 0, sympy.oo))), 1e-12),
    ('practical: gcd(1000, 1) by subtraction', 999, subtraction_steps(1000, 1), 0),
    ('practical: gcd(1000, 1) by division', 1, div_steps(1000, 1), 0),
]



# (bench id, round index) -> (independent target, the slider position that solves it)
SOLVE = {
    ('fm-u1-1-1', 0): (len(rows(5)), next(k for k in range(1, 9) if len(rows(k)) == 32)),
    ('fm-u1-1-2', 0): (1, next(N for N in range(1, 13) if sum(1 for v in range(1, N + 1) if not v * v < 50) == 1)),
    ('fm-u1-1-3', 1): (1, next(n for n in range(46) if not sympy.isprime(n * n + n + 41))),
    ('fm-u1-1-4', 2): (4, next(n for n in range(1, 11) if all(len(set(c)) < n for c in it.product(range(3), repeat=n)))),
    ('fm-u1-1-5', 0): (sum(range(101)), 100),
    ('fm-u2-2-1', 0): (5, next(b for b in range(3, 16) if 30 - len(set(range(18)) | set(range(18 - b, 33 - b))) == 5)),
    ('fm-u2-2-2', 1): (int(bell(5)), next(n for n in range(1, 9) if bell(n) == 52)),
    ('fm-u2-2-3', 0): (sum(1 for f in functions(3, 5) if len(set(f)) == 3), 3),
    ('fm-u2-2-4', 0): (18, next(y for y in range(9) if cantor_walk(2, y) == 18)),
    ('fm-u3-3-1', 0): (12, next(b for b in range(1, 101) if math.gcd(84, b) == 12)),
    ('fm-u3-3-2', 0): (6, next(q for q in range(2, 21) if repetend(q) == 6)),
    ('fm-u3-3-3', 0): (1 / 1024, next(k for k in range(21) if bisect_width(lambda t: t * t - 2, 1.0, 2.0, k) <= 1 / 1024)),
    ('fm-u3-3-4', 0): (-1, math.degrees(cmath.phase(-1)) / 4),
    ('fm-u4-4-1', 0): (0, float(min(sympy.real_roots(x ** 3 - 6 * x ** 2 + 11 * x - 6)))),
    ('fm-u4-4-2', 0): (10, float(sympy.nsolve(sympy.exp(x / 100 * 10) - 2, x, 7))),
    ('fm-u4-4-3', 0): (0.5, math.degrees(math.asin(0.5))),
    ('fm-u4-4-3', 2): (math.pi, float(sympy.solve(2 * sympy.pi / x - sympy.pi, x)[0])),
    ('fm-u4-4-4', 0): (4, float(sympy.solve(1 / (1 - x) - 4, x)[0])),
}


def practical_checks(pr):
    published = {100: 25, 1000: 168, 10000: 1229, 100000: 9592}
    for row in pr['primes']:
        N = row['N']
        record('prime-sieve', f'pi({N})', row['count'] == published[N] == sympy.primepi(N), f"app {row['count']}")
        record('prime-sieve', f'1/ln {N}', abs(row['density'] - 1 / math.log(N)) < 1e-12, f"{row['density']:.5f}")
    for row in pr['euclidPairs']:
        steps = 0
        a, b = row['a'], row['b']
        while gcd_rec(a, b) != b:
            a, b = b, a % b
            steps += 1
        record('euclid-steps', f"steps for ({row['a']}, {row['b']})", row['steps'] == steps + 1, f"app {row['steps']}")
    lead = 12 * math.log(2) / math.pi ** 2
    gaps = []
    for row in pr['euclid']:
        N = row['N']
        a = RNG.integers(1, N + 1, 100_000)
        b = RNG.integers(1, N + 1, 100_000)
        s = np.array([div_steps(int(p), int(q)) for p, q in zip(a, b)])
        se = s.std() / math.sqrt(2000)
        record('euclid-steps', f'N = {N} leading term', abs(row['lead'] - lead * math.log(N)) < 1e-12, f"{row['lead']:.4f}")
        record('euclid-steps', f'N = {N} app mean vs numpy', abs(row['mean'] - s.mean()) < 4 * se, f"app {row['mean']:.3f}, numpy {s.mean():.3f} (SE {se:.3f})")
        gaps.append(s.mean() - lead * math.log(N))
    if len(gaps) > 2:
        record('euclid-steps', 'gap stays roughly constant for N >= 100', max(gaps[1:]) - min(gaps[1:]) < 0.1, f"gaps {', '.join(f'{g:.3f}' for g in gaps)}")
        record('euclid-steps', 'catalog text: about 0.4 steps below the leading term', all(-0.5 < g < -0.3 for g in gaps[1:]), f"gaps {', '.join(f'{g:.3f}' for g in gaps[1:])}")
    for row in pr['compound']:
        n = row['n']
        exact = float(sympy.Rational(n + 1, n) ** n) if n <= 365 else math.exp(n * math.log1p(1 / n))
        record('compound-e', f'n = {n} value', abs(row['value'] - exact) < 1e-9, f"{row['value']:.6f}")
        record('compound-e', f'n = {n} scaled gap', abs(row['gap'] - n * (math.e - exact)) < 1e-4, f"{row['gap']:.4f}")
    big = pr['compound'][-1]
    record('compound-e', 'n * gap tends to e/2 (series: e - (1+1/n)^n = e/(2n) - 11e/(24n^2) + ...)', abs(big['gap'] - (math.e / 2 - 11 * math.e / 24 / big['n'])) < 1e-4, f"{big['gap']:.5f} vs e/2 = {math.e / 2:.5f}")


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
        ok = abs(num - float(value)) <= max(tol, 1e-9) + 1e-12
        record(topic, f'{slot} {label}', ok, f'app {num} vs {float(value):.6g} (tol {tol})')
    for topic, slot, value, tol, label in SIM:
        num, _ = claimed[(topic, slot)]
        record(topic, f'{slot} {label}', abs(num - value) <= tol * max(1, abs(num)), f'app {num} vs simulated {value:.5g}')
    for where, stated, computed, tol in PROSE:
        record('prose', where, abs(stated - computed) <= tol, f'stated {stated} vs {computed:.6g}')
    for key in sorted(set(claimed) - covered):
        record(key[0], f'{key[1]} is not covered by MANUAL', False)
    bench_checks(data['benches'])
    practical_checks(data['practicals'])
    bad = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(bad)}/{len(results)} checks passed; {len(covered)} of {len(claimed)} numeric answers recomputed.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
