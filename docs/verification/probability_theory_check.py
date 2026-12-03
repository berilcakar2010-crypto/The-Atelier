#!/usr/bin/env python3
"""Independent verification of the Probability Theory course.

1. The note specs, the lab-game sliders and the practical models are
   exported as JSON by dump_pt_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 140 in all) is recomputed below in MANUAL, by a different route
   from the one the notes teach where one exists: brute-force enumeration
   with itertools, exact fractions, scipy.stats distributions, numerical
   integration with scipy.integrate, matrix powers and linear solves with
   NumPy, and Monte Carlo simulation with NumPy's generator as a second
   opinion. The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed, and the slider position that
   solves the problem must score full marks on the game's own grid.
4. Every practical model is re-derived: birthday matches by enumeration of
   the complement and by simulation, dice sums by NumPy convolution, the
   gambler's ruin by solving the Markov chain's absorption equations.

Run: python3 docs/verification/probability_theory_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set PT_QUIET=1 to print only failures and the summary.
"""
import functools
import itertools as it
import json
import math
import os
import subprocess
import sys
from fractions import Fraction as F

import numpy as np
import sympy
from scipy import integrate, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('PT_QUIET'))
RNG = np.random.default_rng(20261203)
results = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, ok, detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:12s} {label}  {detail}")


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_pt_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


# ---------------------------------------------------------------------------
# Helpers that do not reuse the notes' formulas.
# ---------------------------------------------------------------------------
DIE = range(1, 7)
two_dice = list(it.product(DIE, DIE))


def prob(event, space):
    """Exact probability of an event over an equally likely finite space."""
    space = list(space)
    return F(sum(1 for w in space if event(w)), len(space))


def markov_power(P, n):
    return np.linalg.matrix_power(np.array(P, float), n)


def stationary(P):
    P = np.array(P, float)
    w, v = np.linalg.eig(P.T)
    x = np.real(v[:, np.argmin(abs(w - 1))])
    return x / x.sum()


def mc(fn, n=400_000):
    """Monte Carlo mean of a vectorised indicator or value."""
    return float(np.mean(fn(n)))


WEATHER = [[0.8, 0.2], [0.4, 0.6]]
TABLE = {(0, 0): 0.1, (0, 1): 0.3, (1, 0): 0.2, (1, 1): 0.4}
CHAIN3 = np.array([[0, 1, 0], [0.5, 0, 0.5], [0, 0, 1]], float)


def ruin_solve(p, k, N):
    """P(hit N before 0) from k, by solving h = P h on the interior states."""
    A = np.zeros((N + 1, N + 1)); b = np.zeros(N + 1)
    A[0, 0] = A[N, N] = 1; b[N] = 1
    for i in range(1, N):
        A[i, i] = 1; A[i, i + 1] = -p; A[i, i - 1] = -(1 - p)
    return np.linalg.solve(A, b)[k]


def ruin_steps(p, k, N):
    """Expected bets until absorption, from the fundamental matrix of the chain."""
    Q = np.zeros((N - 1, N - 1))
    for i in range(1, N):
        if i + 1 < N: Q[i - 1, i] = p
        if i - 1 > 0: Q[i - 1, i - 2] = 1 - p
    t = np.linalg.solve(np.eye(N - 1) - Q, np.ones(N - 1))
    return t[k - 1]


def binom_walk_zero(n):
    return prob(lambda w: sum(w) == 0, it.product([-1, 1], repeat=n))


def mc_birthday_pairs(people, n=200_000):
    d = RNG.integers(0, 365, size=(n, people))
    d.sort(axis=1)
    # Pairs sharing a day: sum over days of C(count, 2).
    tot = 0
    for row in d[:20000]:
        _, c = np.unique(row, return_counts=True)
        tot += int((c * (c - 1) // 2).sum())
    return tot / 20000


# ---------------------------------------------------------------------------
# MANUAL: (topic, slot, independently computed value, label).
# Slots: c0, c1 are the guided steps; q0, q1, q2 the numeric questions.
# ---------------------------------------------------------------------------
heads2 = list(it.product('HT', repeat=2))
heads3 = list(it.product('HT', repeat=3))
deck = [(r, s) for r in range(13) for s in range(4)]
child2 = list(it.product('BG', repeat=2))
dice4 = list(it.product(DIE, repeat=4))

MANUAL = [
    # 1.1
    ('pt-u1-1-1', 'c0', len(heads2), 'outcomes of two tosses'),
    ('pt-u1-1-1', 'c1', sum(1 for x in DIE if x % 2), 'complement of even'),
    ('pt-u1-1-1', 'q0', len(two_dice), 'outcomes of two dice'),
    ('pt-u1-1-1', 'q1', sum(1 for w in heads3 if 'H' in w), 'at least one head in 3'),
    ('pt-u1-1-1', 'q2', sum(1 for r in range(5) for _ in it.combinations(range(4), r)), 'subsets of a 4-set'),
    # 1.2
    ('pt-u1-1-2', 'c0', 1 - 0.3, 'complement'),
    ('pt-u1-1-2', 'c1', 0.5 + 0.4 - 0.2, 'union'),
    ('pt-u1-1-2', 'q0', 0.6 + 0.5 - 0.3, 'union'),
    ('pt-u1-1-2', 'q1', 3 * 0.3 - 3 * 0.1 + 0.05, 'inclusion-exclusion, three events'),
    ('pt-u1-1-2', 'q2', max(0.0, 0.7 + 0.6 - 1), 'Bonferroni lower bound'),
    # 1.3
    ('pt-u1-1-3', 'c0', sum(1 for _ in it.permutations(range(5))), 'orders of 5 books'),
    ('pt-u1-1-3', 'c1', sum(1 for _ in it.combinations(range(6), 2)), '2 toppings from 6'),
    ('pt-u1-1-3', 'q0', float(prob(lambda w: sum(w) == 7, two_dice)), 'sum 7 by enumeration'),
    ('pt-u1-1-3', 'q1', math.comb(52, 5), 'C(52,5)'),
    ('pt-u1-1-3', 'q2', 1 - math.perm(365, 23) / 365 ** 23, 'birthday, 23 people'),
    # 2.1
    ('pt-u2-2-1', 'c0', float(prob(lambda x: x == 6, [x for x in DIE if x % 2 == 0])), '6 given even'),
    ('pt-u2-2-1', 'c1', 0.12 / 0.4, 'P(A|B)'),
    ('pt-u2-2-1', 'q0', float(prob(lambda w: w[0][0] == 0 and w[1][0] == 0, it.permutations(deck, 2))), 'two aces by enumeration'),
    ('pt-u2-2-1', 'q1', float(prob(lambda w: sum(w) == 8, [w for w in two_dice if w[0] == 3])), 'sum 8 given first 3'),
    ('pt-u2-2-1', 'q2', float(prob(lambda w: w == ('G', 'G'), [w for w in child2 if 'G' in w])), 'two girls given one'),
    # 2.2
    ('pt-u2-2-2', 'c0', 0.5 * 0.4, 'product rule'),
    ('pt-u2-2-2', 'c1', float(prob(lambda w: 6 not in w, dice4)), 'no six in 4, enumeration'),
    ('pt-u2-2-2', 'q0', float(prob(lambda w: 6 in w, dice4)), 'a six in 4, enumeration'),
    ('pt-u2-2-2', 'q1', float(prob(all, it.product([True] * 9 + [False], repeat=3))), 'series system: 3 draws from 9 good of 10'),
    ('pt-u2-2-2', 'q2', 1 - 0.1 * 0.1, 'parallel system'),
    # 2.3
    ('pt-u2-2-3', 'c0', 0.6 * 0.02 + 0.4 * 0.05, 'total probability'),
    ('pt-u2-2-3', 'c1', float(F(1, 2) * F(1, 2) + F(1, 2) * 1), 'fair or two-headed'),
    ('pt-u2-2-3', 'q0', 0.02 * 0.9 + 0.98 * 0.05, 'P(positive)'),
    ('pt-u2-2-3', 'q1', 0.3 * 0.4 + 0.7 * 0.1, 'bus late'),
    ('pt-u2-2-3', 'q2', float(prob(lambda w: w[1] == 'r', [(1, b) for b in 'rrrbb'] + [(2, b) for b in 'rbbbb'])), 'red ball, enumeration'),
    # 2.4
    ('pt-u2-2-4', 'c0', 0.02 * 0.9 / (0.02 * 0.9 + 0.98 * 0.05), 'posterior'),
    ('pt-u2-2-4', 'c1', 0.5 / 0.75, 'two-headed given heads'),
    ('pt-u2-2-4', 'q0', 0.4 * 0.05 / 0.032, 'machine 2 given defective'),
    ('pt-u2-2-4', 'q1', 0.12 / 0.19, 'rain given late'),
    ('pt-u2-2-4', 'q2', float(prob(lambda w: w[0] == 1, [w for w in [(1, b) for b in 'rrrbb'] + [(2, b) for b in 'rbbbb'] if w[1] == 'r'])), 'urn 1 given red'),
    # 3.1
    ('pt-u3-3-1', 'c0', 1 / sum(range(1, 5)), 'normalising c'),
    ('pt-u3-3-1', 'c1', float(prob(lambda w: w.count('H') == 1, heads2)), 'one head in two'),
    ('pt-u3-3-1', 'q0', float(prob(lambda w: max(w) == 6, two_dice)), 'max of two dice is 6'),
    ('pt-u3-3-1', 'q1', 1 / (1 + 1 / 2 + 1 / 3), 'normalising c/k'),
    ('pt-u3-3-1', 'q2', float(prob(lambda w: w.count('H') >= 2, heads3)), 'at least 2 heads in 3'),
    # 3.2
    ('pt-u3-3-2', 'c0', 1 / integrate.quad(lambda x: x, 0, 2)[0], 'normalising density'),
    ('pt-u3-3-2', 'c1', integrate.quad(lambda x: x / 2, 0, 1)[0], 'area on [0,1]'),
    ('pt-u3-3-2', 'q0', integrate.quad(lambda x: 3 * x * x, 0, 0.5)[0], 'area of 3x^2'),
    ('pt-u3-3-2', 'q1', integrate.quad(lambda x: 2 * math.exp(-2 * x), 1, math.inf)[0], 'exponential tail'),
    ('pt-u3-3-2', 'q2', stats.uniform(2, 4).cdf(4) - stats.uniform(2, 4).cdf(3), 'uniform interval'),
    # 3.3
    ('pt-u3-3-3', 'c0', 0.5 ** 2, 'F(0.5)'),
    ('pt-u3-3-3', 'c1', __import__('scipy.optimize', fromlist=['brentq']).brentq(lambda x: x * x - 0.5, 0, 1), 'median by root finding'),
    ('pt-u3-3-3', 'q0', stats.expon(scale=2).cdf(3) - stats.expon(scale=2).cdf(1), 'exponential interval'),
    ('pt-u3-3-3', 'q1', stats.expon(scale=0.5).median(), 'exponential median'),
    ('pt-u3-3-3', 'q2', float(prob(lambda x: x <= 4, DIE)), 'die CDF'),
    # 3.4
    ('pt-u3-3-4', 'c0', integrate.quad(lambda x: float(2 * x + 3 <= 4), 0, 1, points=[0.5])[0], 'P(2X+3 <= 4) by integration'),
    ('pt-u3-3-4', 'c1', float(prob(lambda x: x * x == 1, [-1, 0, 1])), 'P(X^2 = 1)'),
    ('pt-u3-3-4', 'q0', integrate.quad(lambda x: float(x * x <= 0.25), 0, 1, points=[0.5])[0], 'P(X^2 <= 1/4) by integration'),
    ('pt-u3-3-4', 'q1', float(sympy.diff(sympy.sqrt(sympy.Symbol('y')), 'y').subs('y', sympy.Rational(1, 4))), 'derivative of the CDF sqrt(y), symbolic'),
    ('pt-u3-3-4', 'q2', stats.expon(scale=2).sf(2), 'P(2X > 2)'),
    # 4.1
    ('pt-u4-4-1', 'c0', stats.binom(10, 0.5).pmf(5), 'binomial pmf'),
    ('pt-u4-4-1', 'c1', stats.poisson(2).pmf(0), 'Poisson pmf'),
    ('pt-u4-4-1', 'q0', stats.geom(0.2).pmf(3), 'geometric pmf'),
    ('pt-u4-4-1', 'q1', stats.poisson(3).cdf(2), 'Poisson cdf'),
    ('pt-u4-4-1', 'q2', stats.binom(100, 0.02).pmf(0), 'binomial, exact'),
    # 4.2
    ('pt-u4-4-2', 'c0', stats.expon(scale=2).sf(2), 'exponential tail'),
    ('pt-u4-4-2', 'c1', stats.norm.cdf(1.96) - stats.norm.cdf(-1.96), 'normal central area'),
    ('pt-u4-4-2', 'q0', stats.norm(100, 15).sf(130), 'normal tail'),
    ('pt-u4-4-2', 'q1', stats.expon(scale=10).sf(12) / stats.expon(scale=10).sf(5), 'memoryless ratio'),
    ('pt-u4-4-2', 'q2', stats.uniform(0, 10).var(), 'uniform variance'),
    # 4.3
    ('pt-u4-4-3', 'c0', stats.gamma(3, scale=1 / 2).mean(), 'gamma mean'),
    ('pt-u4-4-3', 'c1', stats.beta(2, 3).mean(), 'beta mean'),
    ('pt-u4-4-3', 'q0', stats.gamma(2).sf(2), 'gamma tail'),
    ('pt-u4-4-3', 'q1', stats.beta(2, 1).cdf(0.5), 'beta cdf'),
    ('pt-u4-4-3', 'q2', stats.beta(3, 2).var(), 'beta variance'),
    # 5.1
    ('pt-u5-5-1', 'c0', TABLE[1, 0] + TABLE[1, 1], 'marginal'),
    ('pt-u5-5-1', 'c1', TABLE[1, 1] / (TABLE[1, 0] + TABLE[1, 1]), 'conditional'),
    ('pt-u5-5-1', 'q0', integrate.dblquad(lambda y, x: x + y, 0, 0.5, 0, 1)[0], 'double integral'),
    ('pt-u5-5-1', 'q1', 1 / integrate.dblquad(lambda y, x: 1, 0, 1, 0, lambda x: x)[0], 'triangle normalisation'),
    ('pt-u5-5-1', 'q2', integrate.dblquad(lambda y, x: 1, 0, 1, 0, lambda x: 1 - x)[0], 'P(X+Y <= 1) by double integral'),
    # 5.2
    ('pt-u5-5-2', 'c0', (TABLE[1, 0] + TABLE[1, 1]) * (TABLE[0, 1] + TABLE[1, 1]), 'product of marginals'),
    ('pt-u5-5-2', 'c1', 0.5 * 0.5, 'independent box'),
    ('pt-u5-5-2', 'q0', stats.expon.sf(1) ** 2, 'min of two exponentials'),
    ('pt-u5-5-2', 'q1', integrate.dblquad(lambda y, x: 1, 0, 0.8, 0, 0.8)[0], 'max of two uniforms by double integral'),
    ('pt-u5-5-2', 'q2', float(prob(lambda w: min(w) >= 5, two_dice)), 'both at least 5'),
    # 5.3
    ('pt-u5-5-3', 'c0', sum(x * y * p for (x, y), p in TABLE.items()) - 0.6 * 0.7, 'covariance from table'),
    ('pt-u5-5-3', 'c1', 4, 'Cov(X,X) = Var X'),
    ('pt-u5-5-3', 'q0', np.ones(2) @ np.array([[4, 2], [2, 9]]) @ np.ones(2), 'variance of a sum via covariance matrix'),
    ('pt-u5-5-3', 'q1', 3 / (2 * 5), 'correlation'),
    ('pt-u5-5-3', 'q2', float(sum(F(1, 3) * x ** 3 for x in (-1, 0, 1)) - 0 * sum(F(1, 3) * x * x for x in (-1, 0, 1))), 'Cov(X, X^2)'),
    # 6.1
    ('pt-u6-6-1', 'c0', float(np.mean(list(DIE))), 'die mean'),
    ('pt-u6-6-1', 'c1', 2 * 4 + 3, 'linearity'),
    ('pt-u6-6-1', 'q0', float(np.mean([sum(1 for i, j in enumerate(pm) if i == j) for pm in it.permutations(range(8))])), 'fixed points, enumerated for n = 8 (independent of n)'),
    ('pt-u6-6-1', 'q1', 10 * 3.5, 'sum of 10 dice'),
    ('pt-u6-6-1', 'q2', math.comb(30, 2) / 365, 'expected shared pairs'),
    # 6.2
    ('pt-u6-6-2', 'c0', float(np.var(list(DIE))), 'die variance'),
    ('pt-u6-6-2', 'c1', 9 * 2, 'Var(3X)'),
    ('pt-u6-6-2', 'q0', stats.binom(20, 0.3).var(), 'binomial variance'),
    ('pt-u6-6-2', 'q1', (lambda pmf: float(np.dot(np.arange(pmf.size) ** 2, pmf) - np.dot(np.arange(pmf.size), pmf) ** 2))(functools.reduce(np.convolve, [np.r_[0, np.full(6, 1 / 6)]] * 10)), 'variance of the convolved PMF of 10 dice'),
    ('pt-u6-6-2', 'q2', stats.poisson(9).std(), 'Poisson SD'),
    # 6.3
    ('pt-u6-6-3', 'c0', 1.0, 'M(0) = E[1]'),
    ('pt-u6-6-3', 'c1', stats.poisson(2).mean(), 'Poisson(2) mean'),
    ('pt-u6-6-3', 'q0', stats.expon(scale=2).moment(2), 'E[X^2] of Exp(mean 2)'),
    ('pt-u6-6-3', 'q1', integrate.quad(lambda x: math.exp(x) * stats.norm(1, 2).pdf(x), -40, 40)[0], 'E[e^X] by integration'),
    ('pt-u6-6-3', 'q2', stats.poisson(5).pmf(0), 'Poisson(5) at 0'),
    # 6.4
    ('pt-u6-6-4', 'c0', TABLE[1, 1] / (TABLE[1, 0] + TABLE[1, 1]), 'E[Y|X=1]'),
    ('pt-u6-6-4', 'c1', float(sum(F(1, 6) * F(n, 2) for n in DIE)), 'E[heads]'),
    ('pt-u6-6-4', 'q0', TABLE[0, 1] / (TABLE[0, 0] + TABLE[0, 1]), 'E[Y|X=0]'),
    ('pt-u6-6-4', 'q1', 10 * 20, 'Wald'),
    ('pt-u6-6-4', 'q2', float(sum(F(1, 6) * F(math.comb(n, h), 2 ** n) * h * h for n in DIE for h in range(n + 1)) - F(7, 4) ** 2), 'variance by full enumeration'),
    # 7.1
    ('pt-u7-7-1', 'c0', 2 / 10, 'Markov'),
    ('pt-u7-7-1', 'c1', 1 / 2 ** 2, 'Chebyshev k = 2'),
    ('pt-u7-7-1', 'q0', 1 / 3 ** 2, 'Chebyshev k = 3'),
    ('pt-u7-7-1', 'q1', stats.expon.mean() / 3, 'Markov for Exp(1)'),
    ('pt-u7-7-1', 'q2', next(n for n in range(1, 10 ** 6) if 0.25 / (n * 0.05 ** 2) <= 0.1), 'smallest n'),
    # 7.2
    ('pt-u7-7-2', 'c0', float(np.std(list(DIE))) / 10, 'SD of mean of 100 dice'),
    ('pt-u7-7-2', 'c1', math.sqrt(0.25 / 400), 'SD of share'),
    ('pt-u7-7-2', 'q0', (35 / 12 / 100) / 0.5 ** 2, 'Chebyshev for mean of dice'),
    ('pt-u7-7-2', 'q1', math.sqrt(0.3 * 0.7 / 10_000), 'Monte Carlo SE'),
    ('pt-u7-7-2', 'q2', next(n for n in range(1, 10 ** 6) if 1 / math.sqrt(n) <= 0.01 + 1e-15), 'smallest n'),
    # 7.3
    ('pt-u7-7-3', 'c0', math.sqrt(100 * float(np.var(list(DIE)))), 'SD of sum'),
    ('pt-u7-7-3', 'c1', stats.norm.cdf(1), 'Phi(1)'),
    ('pt-u7-7-3', 'q0', stats.norm(350, math.sqrt(100 * 35 / 12)).sf(369.5), 'CLT with continuity correction'),
    ('pt-u7-7-3', 'q1', stats.norm(50, 5).sf(59.5), 'normal approx to binomial'),
    ('pt-u7-7-3', 'q2', stats.norm(50, 12 / 6).sf(53), 'mean of 36'),
    # 8.1
    ('pt-u8-8-1', 'c0', WEATHER[0][1], 'P(S -> R)'),
    ('pt-u8-8-1', 'c1', markov_power(WEATHER, 2)[0, 0], 'P^2 (S,S)'),
    ('pt-u8-8-1', 'q0', markov_power(WEATHER, 2)[1, 1], 'P^2 (R,R)'),
    ('pt-u8-8-1', 'q1', (np.array([0.5, 0.5]) @ np.array(WEATHER))[0], 'mu P'),
    ('pt-u8-8-1', 'q2', WEATHER[0][0] * WEATHER[0][0], 'path probability'),
    # 8.2
    ('pt-u8-8-2', 'c0', math.gcd(*[n for n in range(1, 13) if markov_power([[0, 1], [1, 0]], n)[0, 0] > 0]), 'period by gcd of return times'),
    ('pt-u8-8-2', 'c1', len({frozenset(j for j in range(3) if (markov_power(CHAIN3 + np.eye(3), 3)[i, j] > 0 and markov_power(CHAIN3 + np.eye(3), 3)[j, i] > 0)) for i in range(3)}), 'communicating classes'),
    ('pt-u8-8-2', 'q0', math.gcd(*[n for n in range(1, 13) if markov_power(0.5 * (np.roll(np.eye(4), 1, 1) + np.roll(np.eye(4), -1, 1)), n)[0, 0] > 0]), 'period of the 4-cycle walk'),
    ('pt-u8-8-2', 'q1', CHAIN3[1, 0] * 1.0, 'return to 2 only via 1'),
    ('pt-u8-8-2', 'q2', np.linalg.inv(np.eye(2) - CHAIN3[:2, :2])[1, 1], 'fundamental matrix entry'),
    # 8.3
    ('pt-u8-8-3', 'c0', stationary(WEATHER)[0], 'stationary by eigenvector'),
    ('pt-u8-8-3', 'c1', 1 / stationary(WEATHER)[1], 'mean return time'),
    ('pt-u8-8-3', 'q0', stationary([[0.5, 0.5], [0.2, 0.8]])[0], 'stationary by eigenvector'),
    ('pt-u8-8-3', 'q1', stationary([[0.2, 0.5, 0.3], [0.5, 0.3, 0.2], [0.3, 0.2, 0.5]])[0], 'a doubly stochastic example'),
    ('pt-u8-8-3', 'q2', stationary([[0, 1 / 3, 1 / 3, 1 / 3], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]])[0], 'star graph centre'),
    # 8.4
    ('pt-u8-8-4', 'c0', float(binom_walk_zero(2)), 'P(S2 = 0), enumeration'),
    ('pt-u8-8-4', 'c1', ruin_solve(0.5, 3, 10), 'fair ruin, linear solve'),
    ('pt-u8-8-4', 'q0', ruin_solve(0.6, 3, 10), 'biased ruin, linear solve'),
    ('pt-u8-8-4', 'q1', ruin_steps(0.5, 3, 10), 'expected duration, fundamental matrix'),
    ('pt-u8-8-4', 'q2', float(binom_walk_zero(4)), 'P(S4 = 0), enumeration'),
]

# Statistical second opinions on a few answers (a looser tolerance).
SIM = [
    ('pt-u1-1-3', 'q2', mc(lambda n: np.array([len(set(r)) < 23 for r in RNG.integers(0, 365, (n, 23))]), 60_000), 0.01, 'birthday by simulation'),
    ('pt-u6-6-1', 'q2', mc_birthday_pairs(30), 0.05, 'shared pairs by simulation'),
    ('pt-u7-7-3', 'q0', mc(lambda n: RNG.integers(1, 7, (n, 100)).sum(axis=1) >= 370, 200_000), 0.004, 'sum of 100 dice by simulation'),
    ('pt-u2-2-2', 'q1', mc(lambda n: (RNG.random((n, 3)) < 0.9).all(axis=1)), 0.01, 'series system by simulation'),
    ('pt-u3-3-4', 'q0', mc(lambda n: RNG.random(n) ** 2 <= 0.25), 0.01, 'P(X^2 <= 1/4) by simulation'),
    ('pt-u5-5-1', 'q2', mc(lambda n: RNG.random(n) + RNG.random(n) <= 1), 0.01, 'P(X+Y <= 1) by simulation'),
    ('pt-u5-5-2', 'q1', mc(lambda n: np.maximum(RNG.random(n), RNG.random(n)) <= 0.8), 0.01, 'max of two uniforms by simulation'),
    ('pt-u2-2-4', 'c0', (lambda c, t: float(np.mean(c[t])))(*(lambda c: (c, np.where(c, RNG.random(c.size) < 0.9, RNG.random(c.size) < 0.05)))(RNG.random(2_000_000) < 0.02)), 0.01, 'Bayes by simulation'),
]

# Numbers stated in prose (worked examples, multiple-choice explanations,
# lab-game and practical text): (where, stated, computed, tolerance).
PROSE = [
    ('1.3 example: committee', 40 / 84, float(prob(lambda c: c.count('W') == 2, [tuple('W' if i < 5 else 'M' for i in c) for c in it.combinations(range(9), 3)])), 1e-12),
    ('1.3 bench: pairs among 23 people', 253, math.comb(23, 2), 0),
    ('2.1 bench: both aces', 0.00452, 1 / 221, 0.000005),
    ('2.4 extension: second positive test', 0.87, (lambda o: o / (1 + o))(0.018 / 0.049 * 0.9 / 0.05), 0.005),
    ('2.4 transfer: spam filter', 0.976, 0.5 * 0.4 / (0.5 * 0.4 + 0.5 * 0.01), 0.0005),
    ('7.1 bench: normal two-sigma tail', 0.0455, 2 * stats.norm.sf(2), 0.00005),
    ('6.2 bench: variances in order', 1, float([0.25, stats.binom(10, 0.5).var(), float(np.var(list(DIE))), stats.uniform(0, 6).var(), stats.expon(scale=2).var()] == sorted([0.25, stats.binom(10, 0.5).var(), float(np.var(list(DIE))), stats.uniform(0, 6).var(), stats.expon(scale=2).var()])), 0),
    ('8.4 bench: p = 0.6 from 5', 0.8836, ruin_solve(0.6, 5, 10), 0.00005),
    ('practical: p = 0.55 from 5 is about 73%', 0.73, ruin_solve(0.55, 5, 10), 0.005),
    ('practical: about 253 others to match your birthday', 0.5, 1 - (364 / 365) ** 253, 0.001),
    ('practical: SD of the mean of 30 dice', 0.31, math.sqrt(35 / 12 / 30), 0.005),
    ('7.3 bench: cut-off one SD above 350', 367.1, 350 + math.sqrt(100 * 35 / 12), 0.05),
]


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
    from scipy.optimize import brentq
    solve = {
        ('pt-u1-1-1', 0): (6, 7),
        ('pt-u1-1-2', 0): (0.7, 0.2),
        ('pt-u1-1-3', 0): (0.5, next(n for n in range(2, 61) if 1 - math.perm(365, n) / 365 ** n > 0.5)),
        ('pt-u2-2-1', 0): (0.6, 0.6 * 0.5),
        ('pt-u2-2-2', 0): (0.2, 0.4 * 0.5),
        ('pt-u2-2-3', 0): (0.032, brentq(lambda w: 0.02 * w + 0.05 * (1 - w) - 0.032, 0, 1)),
        ('pt-u2-2-4', 0): (0.5, brentq(lambda p: 0.95 * p / (0.95 * p + 0.05 * (1 - p)) - 0.5, 1e-6, 0.3)),
        ('pt-u3-3-1', 0): (1, 1 / 10),
        ('pt-u3-3-2', 0): (1, 1 / integrate.quad(lambda x: x, 0, 2)[0]),
        ('pt-u3-3-3', 0): (0.5, math.sqrt(0.5)),
        ('pt-u3-3-4', 0): (0.5, stats.expon.median()),
        ('pt-u4-4-1', 0): (stats.poisson(2).pmf(0), 2),
        ('pt-u4-4-2', 0): (stats.norm.sf(2), 2),
        ('pt-u4-4-2', 1): (math.exp(-1), stats.expon(scale=2).mean()),
        ('pt-u4-4-3', 0): (2 / 3, brentq(lambda a: stats.beta(a, 4).mean() - 2 / 3, 1, 20)),
        ('pt-u5-5-1', 0): (1, 1 - 0.6),
        ('pt-u5-5-2', 0): (0.42, 0.6 * 0.7),
        ('pt-u5-5-3', 0): (0.5, 0.5 * 1 * 2),
        ('pt-u6-6-1', 0): (3, float(np.dot([1, 2, 3, 4], [0.1, 0.2, 0.3, 0.4]))),
        ('pt-u6-6-2', 0): (4, 2),
        ('pt-u6-6-3', 0): (8, brentq(lambda l: stats.expon(scale=1 / l).moment(2) - 8, 0.2, 2)),
        ('pt-u6-6-4', 0): (5.5, brentq(lambda w: 10 * (0.3 * w + 0.8 * (1 - w)) - 5.5, 0, 1)),
        ('pt-u7-7-1', 0): (0.75, 2 * 5),
        ('pt-u7-7-2', 0): (0.01, 0.25 / (0.01 * 0.05 ** 2)),
        ('pt-u7-7-3', 0): (stats.norm.sf(1), 350 + math.sqrt(100 * 35 / 12)),
        ('pt-u7-7-3', 1): (1, (10 / 1) ** 2),
        ('pt-u8-8-1', 0): (0.72, brentq(lambda a: markov_power([[a, 1 - a], [0.4, 0.6]], 2)[0, 0] - 0.72, 0.5, 1)),
        ('pt-u8-8-3', 0): (0, stationary(WEATHER)[0]),
        ('pt-u8-8-4', 0): (ruin_solve(0.6, 5, 10), 0.6),
    }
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


def practical_checks(pr):
    for row in pr['birthday']:
        n = row['n']
        exact = 1 - math.prod(F(365 - i, 365) for i in range(n))
        record('birthday', f'n = {n} exact', abs(row['exact'] - float(exact)) < 1e-12, f"{row['exact']:.6f}")
        sim = np.mean([len(set(r)) < n for r in RNG.integers(0, 365, (40_000, n))])
        se = math.sqrt(float(exact) * (1 - float(exact)) / 2000)
        record('birthday', f'n = {n} app simulation', abs(row['share'] - float(exact)) < 4 * se, f"app {row['share']:.4f}, numpy {sim:.4f}, exact {float(exact):.4f}")
    for row in pr['dice']:
        n = row['n']
        pmf = np.array([1.0])
        for _ in range(n):
            pmf = np.convolve(pmf, np.r_[0, np.full(6, 1 / 6)])
        exact = pmf[4 * n:].sum()
        clt = stats.norm(3.5 * n, math.sqrt(n * 35 / 12)).sf(4 * n - 0.5)
        record('clt-dice', f'n = {n} exact', abs(row['exact'] - exact) < 1e-12, f"{row['exact']:.6f}")
        record('clt-dice', f'n = {n} CLT', abs(row['clt'] - clt) < 1e-6 and abs(clt - exact) < 0.01, f"CLT {clt:.4f} vs exact {exact:.4f}")
        se = math.sqrt(exact * (1 - exact) / 2000)
        record('clt-dice', f'n = {n} app simulation', abs(row['share'] - exact) < 4 * se, f"app {row['share']:.4f}")
    for row in pr['ruin']:
        p = row['p']
        exact = ruin_solve(p, 5, 10)
        steps = ruin_steps(p, 5, 10)
        record('gamblers-ruin', f'p = {p} exact', abs(row['exact'] - exact) < 1e-12, f"{row['exact']:.6f}")
        record('gamblers-ruin', f'p = {p} duration', abs(row['duration'] - steps) < 1e-9, f"{row['duration']:.4f}")
        se = math.sqrt(exact * (1 - exact) / 2000)
        record('gamblers-ruin', f'p = {p} app simulation', abs(row['share'] - exact) < 4 * se and abs(row['meanSteps'] / steps - 1) < 0.08, f"app {row['share']:.4f}, mean bets {row['meanSteps']:.2f} vs {steps:.2f}")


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
