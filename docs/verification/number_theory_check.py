#!/usr/bin/env python3
"""Independent verification of the Number Theory course.

1. The note specs, the lab-game sliders and the practical models are
   exported as JSON by dump_nt_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists: brute-force search over
   residues, divisors and integer pairs; SymPy's number theory (factorint,
   totient, mobius, divisor_sigma, n_order, primitive_root, legendre_symbol,
   continued fractions, crt, mod_inverse, diophantine); and Python's
   built-in pow with modular inverses. The script fails if any numeric
   answer is not covered.
3. Every lab-game slider target is recomputed, and the slider position that
   solves the problem must score full marks on the game's own grid while
   the starting position must not.
4. Every practical model is re-derived: the prime race with SymPy's prime
   generator, coprime pairs by counting all N² pairs (N ≤ 1,000) and by the
   identity 2·Σφ(k) − 1 with a NumPy totient sieve (N = 10⁶), and Fermat
   liars by testing every base with Python's pow.

Run: python3 docs/verification/number_theory_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SymPy.
Set NT_QUIET=1 to print only failures and the summary.
"""
import itertools as it
import json
import math
import os
import subprocess
import sys
from fractions import Fraction

import numpy as np
import sympy
from sympy import sqrt, symbols, pi, Rational
from sympy.ntheory.continued_fraction import continued_fraction_periodic, continued_fraction_reduce, continued_fraction_iterator, continued_fraction_convergents
from sympy.ntheory.modular import crt
from sympy.solvers.diophantine.diophantine import diop_DN

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('NT_QUIET'))
results = []
x = symbols('x')


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_nt_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Helpers that do not reuse the notes' formulas.
# ---------------------------------------------------------------------------
def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def euclid_steps(a, b):
    k = 0
    while b:
        a, b = b, a % b
        k += 1
    return k


def solutions(a, b, n):
    return [x for x in range(n) if (a * x - b) % n == 0]


def to_base(n, b):
    d = ''
    while n:
        d = str(n % b) + d
        n //= b
    return d


def primes_upto(n):
    return list(sympy.primerange(2, n + 1))


def order(a, n):
    k, p = 1, a % n
    while p != 1:
        p = p * a % n
        k += 1
    return k


def is_carmichael(n):
    return not sympy.isprime(n) and all(pow(a, n - 1, n) == 1 for a in range(1, n) if math.gcd(a, n) == 1)


def qr_set(p):
    return sorted({a * a % p for a in range(1, p)})


def legendre_brute(a, p):
    return 1 if a % p in qr_set(p) else -1


def cf_rational(p, q):
    out = []
    while q:
        out.append(p // q)
        p, q = q, p % q
    return out


def cf_value(terms):
    v = Fraction(terms[-1])
    for t in reversed(terms[:-1]):
        v = t + 1 / v
    return v


def payable(c, a, b):
    return any((c - a * i) % b == 0 for i in range(c // a + 1))


def primitive_triples(limit):
    out = set()
    for a in range(1, limit):
        for b in range(a, limit):
            c2 = a * a + b * b
            c = math.isqrt(c2)
            if c * c == c2 and c < limit and math.gcd(a, b) == 1:
                out.add((a, b, c))
    return out


def rsa_d(e, phi):
    return next(d for d in range(1, phi) if e * d % phi == 1)


def mod_digit_sum(n, m):
    return sum(int(c) for c in str(n)) % m


def alt_sum(n):
    return sum(int(c) * (-1) ** i for i, c in enumerate(reversed(str(n))))


MANUAL = [
    # 1.1
    ('nt-u1-1-1', 'c0', divmod(100, 7)[0], 'quotient of 100 by 7'),
    ('nt-u1-1-1', 'c1', divmod(100, 7)[1], 'remainder of 100 by 7'),
    ('nt-u1-1-1', 'q0', next(r for r in range(5) if (-17 - r) % 5 == 0), 'remainder of -17 mod 5 by search'),
    ('nt-u1-1-1', 'q1', sum(1 for k in range(1, 1001) if k % 7 == 0), 'multiples of 7 by listing'),
    ('nt-u1-1-1', 'q2', sum(1 for k in range(1, 101) if k % 3 == 0 or k % 5 == 0), 'divisible by 3 or 5 by listing'),
    # 1.2
    ('nt-u1-1-2', 'c0', sympy.gcd(1071, 462), 'gcd from SymPy'),
    ('nt-u1-1-2', 'c1', euclid_steps(1071, 462), 'divisions counted'),
    ('nt-u1-1-2', 'q0', sympy.ilcm(21, 6), 'lcm from SymPy'),
    ('nt-u1-1-2', 'q1', next(x for x in range(5) if (1 - 17 * x) % 5 == 0), 'x with 17x + 5y = 1 by search'),
    ('nt-u1-1-2', 'q2', sympy.gcd(2**12 - 1, 2**18 - 1), 'gcd of Mersenne numbers directly'),
    # 1.3
    ('nt-u1-1-3', 'c0', len(divisors(720)), 'divisors of 720 by listing'),
    ('nt-u1-1-3', 'c1', sympy.factorint(sympy.factorial(100))[2], 'exponent of 2 in 100! from SymPy'),
    ('nt-u1-1-3', 'q0', len(str(math.factorial(100))) - len(str(math.factorial(100)).rstrip('0')), 'trailing zeros of 100! counted'),
    ('nt-u1-1-3', 'q1', min(sympy.factorint(2047)), 'smallest factor of 2047'),
    ('nt-u1-1-3', 'q2', sum(divisors(28)), 'sigma(28) by listing'),
    # 1.4
    ('nt-u1-1-4', 'c0', len(primes_upto(100)), 'primes up to 100'),
    ('nt-u1-1-4', 'c1', len(list(sympy.primerange(101, 201))), 'primes between 100 and 200'),
    ('nt-u1-1-4', 'q0', sum(1 for p in primes_upto(97) if sympy.isprime(p + 2) and p + 2 < 100), 'twin pairs below 100'),
    ('nt-u1-1-4', 'q1', max(b - a for a, b in zip(primes_upto(100), primes_upto(100)[1:])), 'largest gap below 100'),
    ('nt-u1-1-4', 'q2', sum(1 for p in primes_upto(50) if sympy.isprime(100 - p)), 'Goldbach partitions of 100'),
    # 2.1
    ('nt-u2-2-1', 'c0', pow(2, 10, 11), 'pow'),
    ('nt-u2-2-1', 'c1', 17 * 23 % 7, 'product mod 7'),
    ('nt-u2-2-1', 'q0', pow(7, 100, 5), 'pow'),
    ('nt-u2-2-1', 'q1', int(str(3**20)[-2:]), 'last two digits of the full number'),
    ('nt-u2-2-1', 'q2', 123456789 % 9, 'direct remainder'),
    # 2.2
    ('nt-u2-2-2', 'c0', solutions(3, 4, 7)[0], 'search'),
    ('nt-u2-2-2', 'c1', len(solutions(4, 8, 12)), 'solutions by search'),
    ('nt-u2-2-2', 'q0', sympy.mod_inverse(11, 26), 'SymPy mod_inverse'),
    ('nt-u2-2-2', 'q1', len(solutions(6, 9, 15)), 'solutions by search'),
    ('nt-u2-2-2', 'q2', pow(7, -1, 40), 'Python modular inverse'),
    # 2.3
    ('nt-u2-2-3', 'c0', crt([3, 5], [2, 3])[0], 'SymPy crt'),
    ('nt-u2-2-3', 'c1', crt([3, 5], [2, 3])[1], 'SymPy crt modulus'),
    ('nt-u2-2-3', 'q0', crt([3, 5, 7], [2, 3, 2])[0], 'SymPy crt'),
    ('nt-u2-2-3', 'q1', crt([4, 9], [1, 2])[0], 'SymPy crt'),
    ('nt-u2-2-3', 'q2', sum(1 for a in range(15) if a * a % 15 == 1), 'square roots of 1 mod 15 by search'),
    # 2.4
    ('nt-u2-2-4', 'c0', sympy.totient(36), 'SymPy totient'),
    ('nt-u2-2-4', 'c1', pow(3, 12, 13), 'pow'),
    ('nt-u2-2-4', 'q0', pow(2, 1000, 13), 'pow'),
    ('nt-u2-2-4', 'q1', math.factorial(10) % 11, 'direct factorial'),
    ('nt-u2-2-4', 'q2', pow(2, 340, 341), 'pow'),
    # 3.1
    ('nt-u3-3-1', 'c0', sympy.divisor_count(72), 'SymPy divisor_count'),
    ('nt-u3-3-1', 'c1', sum(divisors(12)), 'divisors of 12 summed'),
    ('nt-u3-3-1', 'q0', sum(1 for k in range(1, 101) if math.gcd(k, 100) == 1), 'coprime residues counted'),
    ('nt-u3-3-1', 'q1', sympy.mobius(30), 'SymPy mobius'),
    ('nt-u3-3-1', 'q2', sympy.divisor_sigma(496), 'SymPy divisor_sigma'),
    # 3.2
    ('nt-u3-3-2', 'c0', sympy.n_order(2, 7), 'SymPy n_order'),
    ('nt-u3-3-2', 'c1', sum(1 for g in range(1, 13) if order(g, 13) == 12), 'primitive roots mod 13 by brute force'),
    ('nt-u3-3-2', 'q0', sympy.primitive_root(7), 'SymPy primitive_root'),
    ('nt-u3-3-2', 'q1', sympy.discrete_log(7, 6, 3), 'SymPy discrete_log'),
    ('nt-u3-3-2', 'q2', sum(1 for g in range(1, 23) if sympy.is_primitive_root(g, 23)), 'SymPy is_primitive_root counted'),
    # 3.3
    ('nt-u3-3-3', 'c0', len(qr_set(11)), 'squares mod 11 listed'),
    ('nt-u3-3-3', 'c1', sympy.legendre_symbol(2, 7), 'SymPy legendre_symbol'),
    ('nt-u3-3-3', 'q0', sympy.legendre_symbol(3, 11), 'SymPy legendre_symbol'),
    ('nt-u3-3-3', 'q1', legendre_brute(5, 7), 'squares mod 7 listed'),
    ('nt-u3-3-3', 'q2', legendre_brute(-1, 13), 'squares mod 13 listed'),
    # 4.1
    ('nt-u4-4-1', 'c0', sum(1 for a in range(11) for b in range(7) if 3 * a + 5 * b == 30), 'nonnegative pairs by search'),
    ('nt-u4-4-1', 'c1', next(c for c in range(1, 20) if any(6 * a + 9 * b == c for a in range(-10, 11) for b in range(-10, 11))), 'smallest reachable c by search'),
    ('nt-u4-4-1', 'q0', 3**2 + 2**2, 'm² + n², then checked as a triple in PROSE'),
    ('nt-u4-4-1', 'q1', max(c for c in range(1, 100) if not payable(c, 5, 7)), 'largest unpayable amount by search'),
    ('nt-u4-4-1', 'q2', len(primitive_triples(30)), 'primitive triples by search'),
    # 4.2
    ('nt-u4-4-2', 'c0', cf_value([2, 3, 4]).numerator, 'exact fraction'),
    ('nt-u4-4-2', 'c1', cf_rational(43, 19)[1], 'Euclid on 43/19'),
    ('nt-u4-4-2', 'q0', sympy.fraction(list(it.islice(continued_fraction_convergents(continued_fraction_iterator(sqrt(2))), 3))[2])[0], 'SymPy convergents of sqrt 2'),
    ('nt-u4-4-2', 'q1', len(continued_fraction_periodic(0, 1, 7)[1]), 'SymPy periodic expansion of sqrt 7'),
    ('nt-u4-4-2', 'q2', next(x for x in range(2, 50) if any(x * x - 2 * y * y == 1 for y in range(1, 50))), 'Pell by search'),
    # 4.3
    ('nt-u4-4-3', 'c0', 61 * 53, 'product'),
    ('nt-u4-4-3', 'c1', sympy.totient(61 * 53), 'SymPy totient'),
    ('nt-u4-4-3', 'q0', rsa_d(17, 3120), 'd by search'),
    ('nt-u4-4-3', 'q1', pow(65, 17, 3233), 'pow'),
    ('nt-u4-4-3', 'q2', rsa_d(3, sympy.totient(55)), 'd by search'),
]

SIM = []

PI_DIGITS = list(it.islice(continued_fraction_iterator(pi), 6))

PROSE = [
    ('1.1 bench: 2026 in base 7', 5623, int(to_base(2026, 7)), 0),
    ('1.2 core: Bézout 17·3 − 5·10 = 1', 1, 17 * 3 - 5 * 10, 0),
    ('1.2 interpretation: 21 = 7·462 − 3·1071', 21, 7 * 462 - 3 * 1071, 0),
    ('1.2 core: Lamé, steps ≤ 5 × digits of the smaller number (all pairs below 2000)', 1, float(all(euclid_steps(a, b) <= 5 * len(str(b)) for a in range(1, 2000) for b in range(1, a + 1))), 0),
    ('1.3 example: sigma(360)', 1170, sum(divisors(360)), 0),
    ('1.3 concept: lcm(360, 84)', 2520, sympy.ilcm(360, 84), 0),
    ('1.3 bench: 30031 = 59 · 509 = 2·3·5·7·11·13 + 1', 1, float(59 * 509 == 30031 == 2 * 3 * 5 * 7 * 11 * 13 + 1), 0),
    ('1.3 bench: 1001 = 7·11·13 and 2310 = 2·3·5·7·11', 1, float(sympy.factorint(1001) == {7: 1, 11: 1, 13: 1} and sympy.factorint(2310) == {2: 1, 3: 1, 5: 1, 7: 1, 11: 1}), 0),
    ('1.4 example: 1000/ln 1000', 144.8, 1000 / math.log(1000), 0.05),
    ('1.4 example: about 14% too low', 0.14, 1 - (1000 / math.log(1000)) / 168, 0.005),
    ('1.4 example: ratio at 1000', 1.16, 168 / (1000 / math.log(1000)), 0.005),
    ('1.4 example: ratio at 10^6', 1.08, sympy.primepi(10**6) / (1e6 / math.log(1e6)), 0.005),
    ('1.4 check: pi(200)', 46, sympy.primepi(200), 0),
    ('1.4 concept: millionth prime about 15.5 million', 15.5e6, sympy.prime(10**6), 0.05e6),
    ('1.4 concept: n ln n about 13.8 million', 13.8e6, 1e6 * math.log(1e6), 0.05e6),
    ('1.4 transfer: ln(2^1024)/2', 355, 1024 * math.log(2) / 2, 0.5),
    ('1.4 bench: x/ln x at 100', 21.7, 100 / math.log(100), 0.05),
    ('2.1 example: 5^13 mod 7', 5, pow(5, 13, 7), 0),
    ('2.1 transfer: 2736 and 2376 have equal digit sums', 1, float(mod_digit_sum(2736, 9) == mod_digit_sum(2376, 9) and 2736 != 2376), 0),
    ('2.1 concept: 1² ≡ 4² mod 5 and 1 ≡ 4 mod 3 but 2 ≢ 16 mod 3', 1, float(1 % 5 == 16 % 5 and 1 % 3 == 4 % 3 and 2 % 3 != 16 % 3), 0),
    ('2.2 example: 7 · 29 ≡ 3 mod 40', 3, 7 * 29 % 40, 0),
    ('2.2 example: 1 = 3·40 − 17·7', 1, 3 * 40 - 17 * 7, 0),
    ('2.2 pitfall: 6x ≡ 9 mod 15 gives 4, 9, 14', 1, float(solutions(6, 9, 15) == [4, 9, 14]), 0),
    ('2.2 concept: 4x ≡ 6 mod 10 gives 4, 9', 1, float(solutions(4, 6, 10) == [4, 9]), 0),
    ('2.2 core: 4x ≡ 8 mod 12 gives 2, 5, 8, 11', 1, float(solutions(4, 8, 12) == [2, 5, 8, 11]), 0),
    ('2.2 transfer: 13x + 5 mod 26 takes only 2 values, so letters collide', 2, len({(13 * a + 5) % 26 for a in range(26)}), 0),
    ('2.3 q2: x² ≡ 1 mod 15 gives 1, 4, 11, 14', 1, float([a for a in range(15) if a * a % 15 == 1] == [1, 4, 11, 14]), 0),
    ('2.3 transfer: periods 4, 9, 25 meet after 900', 900, sympy.ilcm(4, 9, 25), 0),
    ('2.4 bench: 2^90 mod 91', 64, pow(2, 90, 91), 0),
    ('2.4 core: 561 is a Carmichael number', 1, float(is_carmichael(561)), 0),
    ('2.4 interpretation: order of 7 mod 100', 4, sympy.n_order(7, 100), 0),
    ('2.4 core: 341 = 11 · 31 and 2^340 ≡ 1', 1, float(11 * 31 == 341 and pow(2, 340, 341) == 1), 0),
    ('3.1 core: sigma(72)', 195, sympy.divisor_sigma(72), 0),
    ('3.1 example: tau(360)', 24, sympy.divisor_count(360), 0),
    ('3.1 example: phi(360)', 96, sympy.totient(360), 0),
    ('3.1 pitfall: phi(8)', 4, sympy.totient(8), 0),
    ('3.1 core: even perfect numbers below 10^4 are 6, 28, 496, 8128', 1, float([n for n in range(2, 10**4) if sum(divisors(n)) == 2 * n] == [6, 28, 496, 8128]), 0),
    ('3.1 interpretation: Gauss identity for n ≤ 20', 1, float(all(sum(sympy.totient(d) for d in divisors(n)) == n for n in range(1, 21))), 0),
    ('3.1 transfer: lockers left open', 10, sum(1 for n in range(1, 101) if len(divisors(n)) % 2 == 1), 0),
    ('3.1 concept: n + 1 is not multiplicative (6 vs 2, 3)', 1, float(7 != 3 * 4), 0),
    ('3.2 core: powers of 3 mod 7', 1, float([pow(3, k, 7) for k in range(1, 7)] == [3, 2, 6, 4, 5, 1]), 0),
    ('3.2 check: primitive roots mod 13 are 2, 6, 7, 11', 1, float([g for g in range(1, 13) if sympy.is_primitive_root(g, 13)] == [2, 6, 7, 11]), 0),
    ('3.2 example: 2 is a primitive root mod 11', 1, float(sympy.is_primitive_root(2, 11)), 0),
    ('3.2 concept: no primitive root mod 8; 2 mod 9 and 3 mod 10 are', 1, float(not any(sympy.is_primitive_root(a, 8) for a in (1, 3, 5, 7)) and sympy.is_primitive_root(2, 9) and sympy.is_primitive_root(3, 10)), 0),
    ('3.2 interpretation: orders mod 31 all divide 30', 1, float(all(30 % order(a, 31) == 0 for a in range(1, 31)) and 7 not in {order(a, 31) for a in range(1, 31)}), 0),
    ('3.3 core: QRs mod 7 are 1, 2, 4', 1, float(qr_set(7) == [1, 2, 4]), 0),
    ('3.3 core: QRs mod 11 are 1, 3, 4, 5, 9', 1, float(qr_set(11) == [1, 3, 4, 5, 9]), 0),
    ('3.3 example: (2/5) = -1', -1, sympy.legendre_symbol(2, 5), 0),
    ('3.3 q2: 5² ≡ -1 mod 13', 12, 25 % 13, 0),
    ('3.3 concept: -1 is a QR exactly for p ≡ 1 mod 4 (odd p < 200)', 1, float(all((legendre_brute(-1, p) == 1) == (p % 4 == 1) for p in sympy.primerange(3, 200))), 0),
    ('3.3 core: reciprocity for odd primes below 60', 1, float(all(sympy.legendre_symbol(p, q) * sympy.legendre_symbol(q, p) == (-1) ** ((p - 1) // 2 * (q - 1) // 2) for p in sympy.primerange(3, 60) for q in sympy.primerange(3, 60) if p != q)), 0),
    ('3.3 interpretation: exactly (p - 1)/2 residues for odd p < 200', 1, float(all(len(qr_set(p)) == (p - 1) // 2 for p in sympy.primerange(3, 200))), 0),
    ('4.1 core: nonnegative solutions of 3x + 5y = 30', 1, float(sorted((a, b) for a in range(11) for b in range(7) if 3 * a + 5 * b == 30) == [(0, 6), (5, 3), (10, 0)]), 0),
    ('4.1 core: (5, 12, 13) from m = 3, n = 2', 1, float((9 - 4, 2 * 3 * 2, 13) == (5, 12, 13) and 25 + 144 == 169), 0),
    ('4.1 example: 7x + 11y = 100 has only (8, 4) with x, y ≥ 0', 1, float([(a, b) for a in range(15) for b in range(10) if 7 * a + 11 * b == 100] == [(8, 4)]), 0),
    ('4.1 transfer: largest number not a sum of 6, 9, 20', 43, max(c for c in range(1, 200) if not any(6 * a + 9 * b + 20 * d == c for a in range(34) for b in range(23) for d in range(11))), 0),
    ('4.1 interpretation: m = 3, n = 1 gives (8, 6, 10)', 1, float((9 - 1, 6, 10) == (8, 6, 10)), 0),
    ('4.1 pitfall: 6(-1) + 9(1) = 3', 3, 6 * -1 + 9 * 1, 0),
    ('4.2 core: 43/19 = [2; 3, 1, 4]', 1, float(cf_rational(43, 19) == [2, 3, 1, 4]), 0),
    ('4.2 core: convergents of sqrt 2 are 1, 3/2, 7/5, 17/12', 1, float(list(it.islice(continued_fraction_convergents(continued_fraction_iterator(sqrt(2))), 4)) == [1, Rational(3, 2), Rational(7, 5), Rational(17, 12)]), 0),
    ('4.2 core: pi = [3; 7, 15, 1, 292, ...]', 1, float(PI_DIGITS[:5] == [3, 7, 15, 1, 292]), 0),
    ('4.2 pitfall: |pi - 355/113|', 2.7e-7, abs(math.pi - 355 / 113), 0.05e-7),
    ('4.2 core: sqrt 7 = [2; 1, 1, 1, 4]', 1, float(continued_fraction_periodic(0, 1, 7) == [2, [1, 1, 1, 4]]), 0),
    ('4.2 core: Pell x² - 2y² = 1 smallest (3, 2)', 1, float(tuple(diop_DN(2, 1)[0]) == (3, 2)), 0),
    ('4.2 concept: golden ratio = [1; 1, 1, ...]', 1, float(continued_fraction_periodic(1, 2, 5) == [[1]]), 0),
    ('4.2 transfer: 17/12 is the closest p/q to sqrt 2 with p, q ≤ 20', 1, float(min(((p, q) for p in range(1, 21) for q in range(1, 21)), key=lambda t: abs(t[0] / t[1] - math.sqrt(2))) == (17, 12)), 0),
    ('4.2 interpretation: 333/106 ≈ 3.14151 and 22/7 ≈ 3.1429', 1, float(round(333 / 106, 5) == 3.14151 and round(22 / 7, 4) == 3.1429 and round(355 / 113, 8) == 3.14159292), 0),
    ('4.3 core: 17 · 2753 = 15 · 3120 + 1', 1, float(17 * 2753 == 46801 == 15 * 3120 + 1), 0),
    ('4.3 interpretation: 2790^2753 mod 3233 = 65', 65, pow(2790, 2753, 3233), 0),
    ('4.3 pitfall: p, q are roots of x² - (n - phi + 1)x + n', 1, float(set(sympy.solve(x**2 - (3233 - 3120 + 1) * x + 3233, x)) == {53, 61}), 0),
    ('4.3 transfer: shared prime found by gcd', 61, math.gcd(61 * 53, 61 * 71), 0),
    ('4.3 bench: 8^27 mod 55 = 2 (m = 2, e = 3)', 2, pow(pow(2, 3, 55), 27, 55), 0),
    ('bench 1.1: 100 mod b = 2 for b = 7, 14 only (3 ≤ b ≤ 20)', 1, float([b for b in range(3, 21) if 100 % b == 2] == [7, 14]), 0),
    ('bench 1.2: gcd(84, b) = 12 for b = 12, 24, 36, 48, 60', 1, float([b for b in range(1, 61) if math.gcd(84, b) == 12] == [12, 24, 36, 48, 60]), 0),
    ('bench 1.3: tau(n) = 10 only for 48 (n ≤ 60)', 1, float([n for n in range(2, 61) if sympy.divisor_count(n) == 10] == [48]), 0),
    ('bench 1.4: pick list of primes', 1, float([sympy.isprime(n) for n in (97, 101, 89, 113, 91, 51, 87, 119)] == [True] * 4 + [False] * 4), 0),
    ('bench 2.1: 12348 = 9 · 1372', 12348, 9 * 1372, 0),
    ('bench 2.1: divisible-by-11 sort', 1, float([n % 11 == 0 for n in (121, 2728, 5005, 2024, 1234, 100, 999, 2025)] == [True] * 4 + [False] * 4 and all((alt_sum(n) % 11 == 0) == (n % 11 == 0) for n in (121, 2728, 5005, 2024, 1234, 100, 999, 2025))), 0),
    ('bench 2.2: solvable pick list', 1, float([len(solutions(a, b, n)) > 0 for a, b, n in ((4, 6, 10), (6, 9, 15), (9, 3, 12), (14, 7, 21), (6, 4, 9), (8, 3, 12), (15, 4, 25))] == [True] * 4 + [False] * 3), 0),
    ('bench 2.3: lock opens only at 59', 1, float([v for v in range(60) if v % 3 == 2 and v % 4 == 3 and v % 5 == 4] == [59]), 0),
    ('bench 2.4: residues 4, 3, 1, 64', 1, float([pow(3, 100, 7), pow(2, 100, 13), pow(5, 30, 11), pow(2, 90, 91)] == [4, 3, 1, 64]), 0),
    ('bench 3.1: perfect numbers up to 100 are 6, 28', 1, float([n for n in range(2, 101) if sum(divisors(n)) == 2 * n] == [6, 28]), 0),
    ('bench 3.1: phi of 9, 10, 16, 13, 25', 1, float([sympy.totient(n) for n in (9, 10, 16, 13, 25)] == [6, 4, 8, 12, 20]), 0),
    ('bench 3.2: primitive roots mod 7 are 3, 5', 1, float([g for g in range(1, 7) if sympy.is_primitive_root(g, 7)] == [3, 5]), 0),
    ('bench 3.3: x² ≡ 10 mod 13 for x = 6, 7', 1, float([v for v in range(13) if v * v % 13 == 10] == [6, 7]), 0),
    ('bench 3.3: Euler criterion 10^6 mod 13', 1, pow(10, 6, 13), 0),
    ('bench 4.1: payable with 5 and 7 sort', 1, float([payable(c, 5, 7) for c in (12, 19, 24, 31, 13, 16, 18, 23)] == [True] * 4 + [False] * 4), 0),
    ('bench 4.2: x² - 2y² = +1 at y = 2, 12 only (y ≤ 15)', 1, float([y for y in range(1, 16) if round(math.sqrt(2) * y) ** 2 - 2 * y * y == 1] == [2, 12]), 0),
    ('bench 4.2: continued fraction matches', 1, float([cf_value(t) for t in ([2, 3, 4], [1, 1, 1, 1], [3, 7], [0, 2, 2])] == [Fraction(30, 13), Fraction(5, 3), Fraction(22, 7), Fraction(2, 5)]), 0),
    ('practical: first N where primes ≡ 1 mod 4 lead', 26861, next(p for p in sympy.primerange(3, 30000) if sum(1 for q in sympy.primerange(3, p + 1) if q % 4 == 1) > sum(1 for q in sympy.primerange(3, p + 1) if q % 4 == 3)), 0),
    ('practical: 6/pi² ≈ 60.79%', 60.79, 600 / math.pi**2, 0.005),
    ('practical: standard error of 2,000 pairs ≈ 1.1 points', 1.1, 100 * math.sqrt(0.608 * 0.392 / 2000), 0.05),
]


SOLVE = {
    ('nt-u1-1-1', 0): (2, 7),
    ('nt-u1-1-2', 0): (12, 12),
    ('nt-u1-1-3', 0): (10, 48),
    ('nt-u1-1-4', 0): (25, 100),
    ('nt-u2-2-1', 0): (0, next(d for d in range(10) if int(f'1234{d}') % 9 == 0)),
    ('nt-u2-2-2', 0): (1, sympy.mod_inverse(11, 26)),
    ('nt-u2-2-3', 0): (3, crt([3, 4, 5], [2, 3, 4])[0]),
    ('nt-u2-2-4', 0): (1, sympy.n_order(2, 11)),
    ('nt-u3-3-1', 0): (0, 6),
    ('nt-u3-3-2', 0): (12, sympy.primitive_root(13)),
    ('nt-u3-3-3', 0): (10, min(sympy.sqrt_mod(10, 13, all_roots=True))),
    ('nt-u4-4-1', 0): (0, next(y for y in range(10) if (100 - 11 * y) % 7 == 0)),
    ('nt-u4-4-2', 0): (1, int(diop_DN(2, 1)[0][1])),
    ('nt-u4-4-3', 0): (1, sympy.mod_inverse(3, 40)),
}


def totients(N):
    phi = np.arange(N + 1, dtype=np.int64)
    for p in range(2, N + 1):
        if phi[p] == p:
            phi[p::p] -= phi[p::p] // p
    return phi


def practical_checks(pr):
    for row in pr['race']:
        N = row['N']
        ps = list(sympy.primerange(3, N + 1))
        threes = sum(1 for p in ps if p % 4 == 3)
        ones = len(ps) - threes
        record('prime-race', f'N = {N} counts', row['ones'] == ones and row['threes'] == threes, f"app {row['ones']}/{row['threes']}, SymPy {ones}/{threes}")
        record('prime-race', f'N = {N} share', abs(row['share'] - threes / len(ps)) < 1e-12, f"{threes / len(ps):.5f}")
    phi = totients(10**6)
    for row in pr['coprime']:
        N = row['N']
        if N <= 1000:
            exact = sum(1 for a in range(1, N + 1) for b in range(1, N + 1) if math.gcd(a, b) == 1) / N**2
        else:
            exact = (2 * int(phi[1:N + 1].sum()) - 1) / N**2
        record('coprime-chance', f'N = {N} exact share', abs(row['exact'] - exact) < 1e-12, f"app {row['exact']:.6f}, independent {exact:.6f}")
        se = math.sqrt(exact * (1 - exact) / 2000)
        record('coprime-chance', f'N = {N} app sample', abs(row['share'] - exact) < 4 * se, f"app {row['share']:.4f} vs {exact:.4f}")
    for row in pr['liars']:
        n = row['n']
        exact = sum(1 for a in range(1, n) if pow(a, n - 1, n) == 1) / (n - 1)
        record('fermat-liars', f'n = {n} exact share', abs(row['exact'] - exact) < 1e-12 and abs(row['formula'] - exact) < 1e-12, f"{exact:.4f}")
        se = math.sqrt(exact * (1 - exact) / 2000)
        record('fermat-liars', f'n = {n} app sample', abs(row['share'] - exact) < 4 * se, f"app {row['share']:.4f} vs {exact:.4f}")
    record('fermat-liars', '561 and 1105 are Carmichael; 91 and 341 are not', is_carmichael(561) and is_carmichael(1105) and not is_carmichael(91) and not is_carmichael(341))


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
        value = float(value)
        ok = abs(num - value) <= max(tol, 1e-9) + 1e-12
        record(topic, f'{slot} {label}', ok, f'app {num} vs {float(value):.6g} (tol {tol})')
    for topic, slot, value, tol, label in SIM:
        num, _ = claimed[(topic, slot)]
        record(topic, f'{slot} {label}', abs(num - value) <= tol * max(1, abs(num)), f'app {num} vs simulated {value:.5g}')
    for where, stated, computed, tol in PROSE:
        computed = float(computed)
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
