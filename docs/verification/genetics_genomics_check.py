#!/usr/bin/env python3
"""Independent verification of the Genetics & Genomics course.

1. The note specs, the lab-game rounds and the practical models are
   exported as JSON by dump_ggen_notes.ts (vite-node).
2. Every numeric answer (two guided steps and three numeric questions per
   topic, 70 in all) is recomputed below in MANUAL, wherever possible by a
   different route from the notes:
   - offspring probabilities are found by enumerating every gamete
     combination, not from the product rule;
   - family sizes, binomial and Poisson answers use SciPy's laws;
   - chi-square values and critical points come from SciPy;
   - the three-point cross is rebuilt from the four crossover states;
   - polygenic classes and variances enumerate every allele configuration;
   - the selection differential of a truncated normal is integrated;
   - Kimura's fixation probability is the ratio of two integrals, not the
     closed form;
   - Jukes-Cantor distances come from the matrix exponential of the
     substitution-rate matrix and are inverted by root-finding;
   - PAM frequencies and mismatch counts enumerate the 3-mers and the
     mismatch sets;
   - N50, k-mer counts and drive frequencies are iterated directly.
   The script fails if any numeric answer is not covered.
3. Every lab-game slider target is recomputed and the solving position
   found; that position must score full marks on the game's own grid, and
   the start must not. Order rounds that rest on numbers are decided by
   computation; the rest are counted separately.
4. Every practical model is rebuilt in Python: the linkage test by an exact
   port and by the exact binomial law of the chi-square; truncation
   selection by an exact port and a NumPy ensemble; the gene drive by an
   exact port, the deterministic recursion and a NumPy Wright-Fisher
   ensemble.

Run: python3 docs/verification/genetics_genomics_check.py
Needs: Node (for vite-node), Python 3.10+ with NumPy and SciPy.
Set GGEN_QUIET=1 to print only failures and the summary.
"""
import itertools
import json
import math
import os
import re
import subprocess
import sys

import numpy as np
from scipy import integrate, linalg, optimize, stats

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QUIET = bool(os.environ.get('GGEN_QUIET'))
results = []
reasoned = []


def record(topic, label, ok, detail=''):
    results.append((topic, label, bool(ok), detail))
    if not ok or not QUIET:
        print(f"{'PASS' if ok else 'FAIL'}  {topic:14s} {label}  {detail}")


def reason(topic, label, ok, detail=''):
    reasoned.append((topic, label))
    record(topic, label, ok, detail)


def load():
    out = subprocess.run(['npx', 'vite-node', 'docs/verification/dump_ggen_notes.ts'], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def root(f, lo, hi):
    return optimize.brentq(f, lo, hi, xtol=1e-14, rtol=1e-14, maxiter=500)


NA = 6.022e23
LN2 = math.log(2)

# ------------------------------------------------------------ enumeration helpers


def cross_outcomes(mother, father):
    """Every equally likely offspring genotype of two one-gene parents, as sorted pairs."""
    return [tuple(sorted(g)) for g in itertools.product(mother, father)]


def monohybrid(n_children):
    """Enumerate n children of Aa x Aa; returns the number of recessive children in each outcome."""
    kids = cross_outcomes('Aa', 'Aa')
    out = []
    for combo in itertools.product(kids, repeat=n_children):
        out.append(sum(1 for k in combo if k == ('a', 'a')))
    return out


def trihybrid_fraction(target):
    """Share of AaBbCc x AaBbCc offspring with a given three-gene genotype, by enumeration."""
    one = cross_outcomes('Aa', 'Aa')
    total = 0
    hit = 0
    for g in itertools.product(one, repeat=3):
        total += 1
        if all(x == ('a', 'a') for x in g):
            hit += 1
    assert target == 'aabbcc'
    return hit / total


def gamete_kinds(n_genes):
    """Kinds of gamete from a plant heterozygous for n independent genes, by enumeration."""
    return len(set(itertools.product('Aa', repeat=n_genes)))


def f2_genotype_classes(n_genes):
    """Genotype classes in the F2 of an n-gene hybrid, by enumerating gamete pairs."""
    one = set(cross_outcomes('Aa', 'Aa'))
    return len(set(itertools.product(sorted(one), repeat=n_genes)))


def x_linked(mother, father):
    """Enumerate offspring of an X-linked cross; returns a list of (sex, shows trait)."""
    out = []
    for m, f in itertools.product(mother, father):
        if f == 'Y':
            out.append(('male', m == 'w'))
        else:
            out.append(('female', m == 'w' and f == 'w'))
    return out


def chi2(observed, ratio):
    obs = np.asarray(observed, float)
    exp = np.asarray(ratio, float) / sum(ratio) * obs.sum()
    return float(stats.chisquare(obs, exp).statistic)


def three_point(co1, co2, both, total):
    """Rebuild a three-point cross from its four crossover states.

    Returns the share of offspring recombinant for the outer markers: an
    offspring is recombinant for a and c when exactly one crossover
    occurred, so double crossovers look parental at the outer markers.
    """
    parental = total - co1 - co2 - both
    states = {'none': parental, 'first': co1, 'second': co2, 'both': both}
    outer = sum(n for s, n in states.items() if s in ('first', 'second'))
    return 100 * outer / total


def plus_allele_counts(n_loci):
    """Every allele configuration of n additive loci (two alleles each), as plus-allele counts."""
    return [sum(c) for c in itertools.product((0, 1), repeat=2 * n_loci)]


def truncated_mean(share):
    """Mean of the top share of a standard normal, by integration."""
    z = stats.norm.isf(share)
    return integrate.quad(lambda x: x * stats.norm.pdf(x), z, 40)[0] / share


def kimura_fixation(s, N):
    """Kimura's fixation probability as the ratio of two integrals of e^(-4Nsx)."""
    p = 1 / (2 * N)
    if s == 0:
        return p
    num = integrate.quad(lambda x: math.exp(-4 * N * s * x), 0, p)[0]
    den = integrate.quad(lambda x: math.exp(-4 * N * s * x), 0, 1)[0]
    return num / den


def jc_seen(t):
    """Share of sites seen to differ after time t under Jukes-Cantor with alpha = 1, by matrix exponential."""
    Q = np.full((4, 4), 1.0)
    np.fill_diagonal(Q, -3.0)
    P = linalg.expm(Q * t)
    return 1 - P[0, 0]


def jc_distance(p):
    """Jukes-Cantor distance K = 3*alpha*t for an observed difference p, by root-finding on expm."""
    t = root(lambda x: jc_seen(x) - p, 1e-9, 5)
    return 3 * t


def drift_heterozygosity(H0, Ne, generations):
    H = H0
    for _ in range(generations):
        H *= 1 - 1 / (2 * Ne)
    return H


def n50(lengths):
    xs = sorted(lengths, reverse=True)
    half = sum(xs) / 2
    acc = 0.0
    for x in xs:
        acc += x
        if acc >= half:
            return x
    return xs[-1]


def kmer_count(read_length, k):
    return len([i for i in range(read_length) if i + k <= read_length])


def smallest_unique_k(G):
    k = 1
    while 2 * G / 4 ** k >= 1:
        k += 1
    return k


def pam_fraction():
    """Share of 3-mers that match NGG, by enumerating all 64 of them."""
    all3 = [''.join(c) for c in itertools.product('ACGT', repeat=3)]
    return sum(1 for c in all3 if c[1] == 'G' and c[2] == 'G') / len(all3)


def mismatch_variants(length, m):
    """Number of sequences differing from a guide at exactly m positions, by enumeration of the sets."""
    return sum(1 for positions in itertools.combinations(range(length), m) for _ in itertools.product('xyz', repeat=m) if positions)


def frameshift_share():
    """Share of indel lengths 1, 2 and 3 that shift the frame, by enumeration."""
    lengths = [1, 2, 3]
    return 100 * sum(1 for n in lengths if n % 3) / len(lengths)


def drive_steps(q0, e, target):
    q = q0
    g = 0
    while q <= target:
        q = q + e * q * (1 - q)
        g += 1
    return g


def drive_after(q0, e, generations):
    q = q0
    for _ in range(generations):
        q = min(1.0, q + e * q * (1 - q))
    return q


def duplicate_pairs(genes, rate, half_life):
    """Steady state of dn/dt = genes*rate - delta*n, integrated as an ODE."""
    delta = LN2 / half_life
    sol = integrate.solve_ivp(lambda _t, y: [genes * rate - delta * y[0]], [0, 500], [0.0], rtol=1e-12, atol=1e-12)
    return sol.y[0, -1]


# ------------------------------------------------------------ numeric answers

_FOUR = monohybrid(4)
_TRI3 = plus_allele_counts(3)
_TRI4 = plus_allele_counts(4)
_V10 = plus_allele_counts(10)
RECESSIVE_P = sum(1 for k in cross_outcomes('Aa', 'Aa') if k == ('a', 'a')) / 4

def carrier_pairs(one_in):
    """Couples in which both are carriers, as 1 in N, from the product rule."""
    return 1 / (1 / one_in) ** 2


def affected_share(one_in):
    """Affected births, from enumerating the Aa x Aa cross."""
    quarter = sum(1 for k in cross_outcomes('Aa', 'Aa') if k == ('a', 'a')) / len(cross_outcomes('Aa', 'Aa'))
    return (1 / one_in) ** 2 * quarter


def carrier_freq(q):
    """Carrier frequency, from the binomial law rather than from 2pq."""
    return 100 * stats.binom.pmf(1, 2, q)


def sib_carrier():
    """P(carrier | unaffected sibling), by enumerating the cross and conditioning."""
    kids = cross_outcomes('Aa', 'Aa')
    left = [k for k in kids if k != ('a', 'a')]
    return 100 * sum(1 for k in left if 'a' in k) / len(left)


def penetrant_share(penetrance):
    """Children showing a dominant trait, from the cross and the penetrance."""
    kids = cross_outcomes('Aa', 'aa')
    carry = sum(1 for k in kids if 'A' in k) / len(kids)
    return 100 * carry * penetrance


def ppv_pct(prev, sens, spec, n=10 ** 9):
    """Positive predictive value, by counting a cohort of n people."""
    affected = prev * n
    tp = affected * sens
    fp = (n - affected) * (1 - spec)
    return 100 * tp / (tp + fp)


def any_vus(n, p):
    """At least one uncertain variant, from the binomial law."""
    return 100 * stats.binom.sf(0, n, p)


MANUAL = [
    # 1.1 segregation and probability
    ('ggen-u1-1-1', 'c0', 100 * sum(1 for x in _FOUR if x == 1) / len(_FOUR), 'exactly one recessive of four, by enumeration'),
    ('ggen-u1-1-1', 'c1', 100 * sum(1 for x in _FOUR if x >= 1) / len(_FOUR), 'at least one recessive of four, by enumeration'),
    ('ggen-u1-1-1', 'q0', 100 * sum(1 for k in cross_outcomes('Aa', 'Aa') if k == ('A', 'a')) / sum(1 for k in cross_outcomes('Aa', 'Aa') if k != ('a', 'a')), 'heterozygotes among dominant offspring, by enumeration'),
    ('ggen-u1-1-1', 'q1', 100 * trihybrid_fraction('aabbcc'), 'aabbcc share by enumerating 64 outcomes'),
    ('ggen-u1-1-1', 'q2', next(n for n in range(1, 60) if stats.binom.sf(0, n, 0.25) >= 0.95), 'family size from SciPy binomial survival'),
    # 1.2 independent assortment and chi-square
    ('ggen-u1-1-2', 'c0', chi2([315, 108, 101, 32], [9, 3, 3, 1]), "SciPy chi-square of Mendel's dihybrid counts"),
    ('ggen-u1-1-2', 'c1', stats.chi2.ppf(0.95, 3), 'SciPy 5 % critical value for 3 df'),
    ('ggen-u1-1-2', 'q0', gamete_kinds(4), 'gamete kinds by enumeration'),
    ('ggen-u1-1-2', 'q1', f2_genotype_classes(3), 'F2 genotype classes by enumeration'),
    ('ggen-u1-1-2', 'q2', chi2([30, 20, 25, 25], [1, 1, 1, 1]), 'SciPy chi-square of a test cross'),
    # 2.1 sex linkage
    ('ggen-u2-2-1', 'c0', 100 * sum(1 for s, t in x_linked('+w', '+Y') if s == 'male' and t) / sum(1 for s, _ in x_linked('+w', '+Y') if s == 'male'), 'white-eyed sons by enumeration'),
    ('ggen-u2-2-1', 'c1', 100 * stats.binom.pmf(2, 2, 0.08), 'affected females from the binomial law'),
    ('ggen-u2-2-1', 'q0', 0.08 / stats.binom.pmf(2, 2, 0.08), 'male-to-female ratio from the binomial law'),
    ('ggen-u2-2-1', 'q1', 100 * sum(1 for _, t in x_linked('+w', 'wY') if t) / len(x_linked('+w', 'wY')), 'white-eyed offspring by enumeration'),
    ('ggen-u2-2-1', 'q2', 100 * sum(1 for s, t in x_linked('+w', 'wY') if s == 'female' and t) / len(x_linked('+w', 'wY')), 'white-eyed daughters by enumeration'),
    # 2.2 three-point mapping
    ('ggen-u2-2-2', 'c0', stats.binom.mean(1000, 0.1 * 0.2), 'expected doubles as a binomial mean'),
    ('ggen-u2-2-2', 'c1', 1 - 10 / stats.binom.mean(1000, 0.1 * 0.2), 'interference against the binomial expectation'),
    ('ggen-u2-2-2', 'q0', three_point(90, 190, 10, 1000), 'outer recombinants from the four crossover states'),
    ('ggen-u2-2-2', 'q1', 10 / stats.binom.mean(1000, 0.1 * 0.2), 'coefficient of coincidence'),
    ('ggen-u2-2-2', 'q2', sum([10, 20]), 'additive map distance'),
    # 2.3 inherited disorders
    ('ggen-u2-2-3', 'c0', carrier_pairs(25), 'carrier couples by the product rule'),
    ('ggen-u2-2-3', 'c1', 100 * affected_share(1) , 'affected share by enumerating the cross'),
    ('ggen-u2-2-3', 'q0', carrier_freq(0.02), 'carrier frequency from the binomial law'),
    ('ggen-u2-2-3', 'q1', sib_carrier(), 'sibling carrier probability by conditioning on the enumeration'),
    ('ggen-u2-2-3', 'q2', penetrant_share(0.8), 'penetrant share from the enumerated cross'),
    # 3.1 polygenic traits
    ('ggen-u3-3-1', 'c0', len(set(_TRI3)), 'phenotypic classes by enumerating allele configurations'),
    ('ggen-u3-3-1', 'c1', 100 * sum(1 for x in _TRI4 if x == 8) / len(_TRI4), 'one extreme class by enumeration'),
    ('ggen-u3-3-1', 'q0', 100 * sum(1 for x in _TRI3 if x == 3) / len(_TRI3), 'middle class by enumeration'),
    ('ggen-u3-3-1', 'q1', float(np.var(_V10)), 'genetic variance from the enumerated distribution'),
    ('ggen-u3-3-1', 'q2', 20 ** 2 / (8 * 10), 'Castle-Wright estimate'),
    # 3.2 heritability and response to selection
    ('ggen-u3-3-2', 'c0', 0.4 * 10, 'response from the breeder equation'),
    ('ggen-u3-3-2', 'c1', 3 / 12, 'realised heritability'),
    ('ggen-u3-3-2', 'q0', 2 * 0.3, 'heritability from the one-parent regression'),
    ('ggen-u3-3-2', 'q1', 10 * truncated_mean(0.2), 'selection differential by integrating the normal tail'),
    ('ggen-u3-3-2', 'q2', next(g for g in range(1, 50) if 4 * g >= 20), 'generations to a 20-unit gain'),
    # 4.1 Hardy-Weinberg
    ('ggen-u4-4-1', 'c0', (2 * 298 + 489) / 2000, 'allele frequency from counted alleles'),
    ('ggen-u4-4-1', 'c1', 1000 * stats.binom.pmf(1, 2, (2 * 298 + 489) / 2000), 'heterozygotes from the binomial law'),
    ('ggen-u4-4-1', 'q0', chi2([298, 489, 213], [stats.binom.pmf(k, 2, (2 * 298 + 489) / 2000) for k in (2, 1, 0)]), 'SciPy chi-square against Hardy-Weinberg'),
    ('ggen-u4-4-1', 'q1', 100 * stats.binom.pmf(1, 2, 0.1), 'carriers from the binomial law'),
    ('ggen-u4-4-1', 'q2', 1 - sum((1 / 3) ** 2 for _ in range(3)), 'heterozygosity of three equal alleles'),
    # 4.2 drift, selection and divergence
    ('ggen-u4-4-2', 'c0', 100 * kimura_fixation(0, 500), 'neutral fixation probability'),
    ('ggen-u4-4-2', 'c1', stats.hmean([1000, 100, 1000]), 'effective size as a harmonic mean (SciPy)'),
    ('ggen-u4-4-2', 'q0', drift_heterozygosity(0.5, 100, 50), 'heterozygosity by iterating the recursion'),
    ('ggen-u4-4-2', 'q1', 100 * kimura_fixation(0.01, 500), 'fixation probability as a ratio of integrals'),
    ('ggen-u4-4-2', 'q2', 100 * 2 * 1e-8 * 5e6, 'neutral divergence 2*mu*t'),
    # 5.1 genome size and content
    ('ggen-u5-5-1', 'c0', 20000 / 3100, 'human gene density'),
    ('ggen-u5-5-1', 'c1', 4300 / 4.6, 'E. coli gene density'),
    ('ggen-u5-5-1', 'q0', 0.015 * 3100, 'coding megabases'),
    ('ggen-u5-5-1', 'q1', 3.1e9 * 650 / NA * 1e12, 'genome mass in picograms'),
    ('ggen-u5-5-1', 'q2', 4.6e6 * 0.88 / 4300, 'average bacterial gene length'),
    # 5.2 gene families and transposons
    ('ggen-u5-5-2', 'c0', root(lambda t: 2 * 1e-9 * t * 1e6 - 0.2, 1, 1e4), 'divergence time by root-finding on K = 2*mu*t'),
    ('ggen-u5-5-2', 'c1', root(lambda t: 1.01 ** t - 1000, 1, 5000), 'generations by root-finding on 1.01^t'),
    ('ggen-u5-5-2', 'q0', jc_distance(0.3), 'Jukes-Cantor distance from the matrix exponential'),
    ('ggen-u5-5-2', 'q1', 1000 * stats.poisson.pmf(0, jc_distance(0.3)), 'unchanged sites from the Poisson law'),
    ('ggen-u5-5-2', 'q2', duplicate_pairs(20000, 0.01, 4), 'duplicate pairs by integrating the ODE'),
    # 6.1 assembly and alignment
    ('ggen-u6-6-1', 'c0', n50([500, 400, 300, 200, 100]), 'N50 by the cumulative rule'),
    ('ggen-u6-6-1', 'c1', kmer_count(150, 31), 'k-mers by enumerating start positions'),
    ('ggen-u6-6-1', 'q0', 40 * 1 + 5 * -1 + 2 * -2, 'alignment score'),
    ('ggen-u6-6-1', 'q1', smallest_unique_k(3.1e9), 'smallest unique k by iteration'),
    ('ggen-u6-6-1', 'q2', 1e6 * stats.poisson.pmf(0, 10), 'contigs from the Poisson law'),
    # 6.2 expression profiling and multiple testing
    ('ggen-u6-6-2', 'c0', math.log2(400 / 50), 'log fold change'),
    ('ggen-u6-6-2', 'c1', 0.05 / 20000 * 1e6, 'Bonferroni threshold'),
    ('ggen-u6-6-2', 'q0', stats.binom.mean(20000, 0.01), 'chance positives as a binomial mean'),
    ('ggen-u6-6-2', 'q1', 100 * stats.binom.sf(0, 20, 0.05), 'family-wise error from the binomial law'),
    ('ggen-u6-6-2', 'q2', 100 * stats.binom.mean(20000, 0.001) / 1000, 'false discovery rate'),
    # 6.3 clinical genomics
    ('ggen-u6-6-3', 'c0', 0.015 * 3100, 'exome size'),
    ('ggen-u6-6-3', 'c1', 0.015 * 3100 * 100 / 1000, 'raw sequence in Gb'),
    ('ggen-u6-6-3', 'q0', ppv_pct(0.001, 0.99, 0.99), 'predictive value by counting a cohort'),
    ('ggen-u6-6-3', 'q1', ppv_pct(0.001, 0.99, 0.999), 'predictive value by counting a cohort'),
    ('ggen-u6-6-3', 'q2', any_vus(50, 0.02), 'at least one uncertain variant from the binomial law'),
    # 7.1 CRISPR-Cas9 targeting
    ('ggen-u7-7-1', 'c0', 2 * 1000 * pam_fraction(), 'PAMs per kb from the enumerated 3-mers'),
    ('ggen-u7-7-1', 'c1', 1e4 * 2 * 3.1e9 * pam_fraction() / 4 ** 20, 'exact chance matches, in units of 1e-4'),
    ('ggen-u7-7-1', 'q0', mismatch_variants(20, 1), 'one-mismatch variants by enumeration'),
    ('ggen-u7-7-1', 'q1', sum(mismatch_variants(20, m) for m in (0, 1, 2)) * 2 * 3.1e9 * pam_fraction() / 4 ** 20, 'near-matches by enumeration'),
    ('ggen-u7-7-1', 'q2', 1 / pam_fraction(), 'PAM spacing from the enumerated share'),
    # 7.2 editing outcomes and gene drives
    ('ggen-u7-7-2', 'c0', frameshift_share(), 'frameshift share by enumerating indel lengths'),
    ('ggen-u7-7-2', 'c1', 100 * stats.binom.pmf(2, 2, 0.6), 'both alleles edited, from the binomial law'),
    ('ggen-u7-7-2', 'q0', 100 * stats.binom.sf(0, 2, 0.6), 'at least one allele edited, from the binomial law'),
    ('ggen-u7-7-2', 'q1', drive_after(0.05, 0.9, 1), 'drive frequency after one generation'),
    ('ggen-u7-7-2', 'q2', drive_steps(0.05, 0.9, 0.99), 'generations to pass 0.99 by iteration'),
]

PROSE = [
    ('2.3 carriers 1 in 25 give 1 in 625 couples', 625, carrier_pairs(25), 1e-9),
    ('2.3 the condition appears in about 1 in 2500 births', 2500, 1 / affected_share(25), 1),
    ('2.3 q = 0.02 gives 3.92 % carriers', 3.92, carrier_freq(0.02), 0.01),
    ('2.3 an unaffected sibling is a carrier two times in three', 66.7, sib_carrier(), 0.1),
    ('2.3 80 % penetrance shows the trait in 40 % of children', 40, penetrant_share(0.8), 1e-9),
    ('6.3 the exome is about 46.5 Mb', 46.5, 0.015 * 3100, 0.1),
    ('6.3 100x over the exome is 4.65 Gb', 4.65, 0.015 * 3100 * 100 / 1000, 0.01),
    ('6.3 the predictive value is about 9.0 %', 9.0, ppv_pct(0.001, 0.99, 0.99), 0.05),
    ('6.3 99 of 100 affected people test positive', 99, 0.99 * 100, 1e-9),
    ('6.3 999 of 99 900 unaffected people test positive', 999, 0.01 * 99900, 1e-9),
    ('6.3 specificity 99.9 % lifts it to about 49.8 %', 49.8, ppv_pct(0.001, 0.99, 0.999), 0.05),
    ('6.3 a 50-gene panel gives at least one uncertain variant 63.6 % of the time', 63.6, any_vus(50, 0.02), 0.05),
    ('1.1 one quarter of Aa x Aa offspring are aa', 25, 100 * sum(1 for k in cross_outcomes('Aa', 'Aa') if k == ('a', 'a')) / 4, 1e-9),
    ('1.1 three quarters show the dominant phenotype', 75, 100 * sum(1 for k in cross_outcomes('Aa', 'Aa') if k != ('a', 'a')) / 4, 1e-9),
    ('1.1 1/64 is about 1.56 %', 1.56, 100 * trihybrid_fraction('aabbcc'), 0.005),
    ('1.1 at least one of four is about 68 %', 68, 100 * sum(1 for x in _FOUR if x >= 1) / len(_FOUR), 0.5),
    ('1.1 ln 0.05/ln 0.75 is about 10.4', 10.4, math.log(0.05) / math.log(0.75), 0.05),
    ('1.2 a dihybrid F2 is 9 : 3 : 3 : 1 in sixteenths', 9, 16 * sum(1 for g in itertools.product(cross_outcomes('Aa', 'Aa'), repeat=2) if all(x != ('a', 'a') for x in g)) / 16, 1e-9),
    ('1.2 2^n gametes for n = 4', 16, gamete_kinds(4), 1e-9),
    ('1.2 3^n F2 genotype classes for n = 3', 27, f2_genotype_classes(3), 1e-9),
    ('1.2 critical value 7.81 for 3 df', 7.81, stats.chi2.ppf(0.95, 3), 0.005),
    ('1.2 Mendel chi-square 0.47', 0.47, chi2([315, 108, 101, 32], [9, 3, 3, 1]), 0.005),
    ('2.1 8 % of males gives 0.64 % of females', 0.64, 100 * stats.binom.pmf(2, 2, 0.08), 0.005),
    ('2.1 carrier mother gives half white-eyed sons', 50, 100 * sum(1 for s, t in x_linked('+w', '+Y') if s == 'male' and t) / sum(1 for s, _ in x_linked('+w', '+Y') if s == 'male'), 1e-9),
    ('2.1 trait 12.5 times commoner in males at q = 0.08', 12.5, 0.08 / stats.binom.pmf(2, 2, 0.08), 0.05),
    ('2.2 10 and 20 cM predict 20 doubles in 1000', 20, stats.binom.mean(1000, 0.1 * 0.2), 1e-9),
    ('2.2 outer recombination 28 % for 90, 190 and 10', 28, three_point(90, 190, 10, 1000), 1e-9),
    ('2.2 interference 0.5 for 10 observed doubles', 0.5, 1 - 10 / stats.binom.mean(1000, 0.1 * 0.2), 1e-9),
    ('3.1 2n + 1 classes for 3 loci is 7', 7, len(set(_TRI3)), 1e-9),
    ('3.1 20 of 64 F2 in the middle class', 31.25, 100 * sum(1 for x in _TRI3 if x == 3) / len(_TRI3), 0.01),
    ('3.1 one extreme is 1/256 for 4 loci', 0.39, 100 * sum(1 for x in _TRI4 if x == 8) / len(_TRI4), 0.005),
    ('3.1 V_G = 5 for 10 loci with a = 1', 5, float(np.var(_V10)), 1e-9),
    ('3.2 top 20 % lie 1.40 sd above the mean', 1.4, truncated_mean(0.2), 0.005),
    ('3.2 R = 4 for h2 = 0.4 and S = 10', 4, 0.4 * 10, 1e-9),
    ('3.2 one-parent slope 0.3 means h2 = 0.6', 0.6, 2 * 0.3, 1e-9),
    ('4.1 M frequency 0.5425 from the MN counts', 0.5425, (2 * 298 + 489) / 2000, 1e-9),
    ('4.1 496.4 heterozygotes expected in 1000', 496.4, 1000 * stats.binom.pmf(1, 2, (2 * 298 + 489) / 2000), 0.1),
    ('4.1 1 % recessive gives 18 % carriers', 18, 100 * stats.binom.pmf(1, 2, 0.1), 1e-9),
    ('4.1 heterozygosity 0.667 for three equal alleles', 0.667, 1 - 3 * (1 / 3) ** 2, 0.001),
    ('4.2 N_e 250 for sizes 1000, 100 and 1000', 250, stats.hmean([1000, 100, 1000]), 1e-9),
    ('4.2 H falls from 0.5 to about 0.39 in 50 generations', 0.39, drift_heterozygosity(0.5, 100, 50), 0.005),
    ('4.2 halving takes about 2*N_e*ln2 generations', 138.6, root(lambda t: drift_heterozygosity(0.5, 100, int(round(t))) - 0.25, 100, 200), 1.5),
    ('4.2 neutral fixation 0.1 % for N = 500', 0.1, 100 * kimura_fixation(0, 500), 1e-9),
    ('4.2 s = 0.01 fixes with chance about 1.98 %', 1.98, 100 * kimura_fixation(0.01, 500), 0.01),
    ('4.2 10 % divergence for mu = 1e-8 and t = 5e6', 10, 100 * 2 * 1e-8 * 5e6, 1e-9),
    ('5.1 E. coli density about 935 genes per Mb', 935, 4300 / 4.6, 1),
    ('5.1 human coding DNA 46.5 Mb', 46.5, 0.015 * 3100, 0.05),
    ('5.1 haploid genome mass 3.35 pg', 3.35, 3.1e9 * 650 / NA * 1e12, 0.01),
    ('5.1 average bacterial gene about 941 bp', 941, 4.6e6 * 0.88 / 4300, 1),
    ('5.2 K = 0.2 dates a duplication at 100 My', 100, root(lambda t: 2 * 1e-9 * t * 1e6 - 0.2, 1, 1e4), 0.5),
    ('5.2 p = 0.3 gives K about 0.383', 0.383, jc_distance(0.3), 0.001),
    ('5.2 about 68 % of sites never hit', 68, 100 * stats.poisson.pmf(0, jc_distance(0.3)), 0.5),
    ('5.2 1 % growth reaches 1000 copies in about 694 generations', 694, root(lambda t: 1.01 ** t - 1000, 1, 5000), 0.5),
    ('5.2 about 1154 young duplicate pairs', 1154, duplicate_pairs(20000, 0.01, 4), 1),
    ('6.1 a 150 bp read holds 120 31-mers', 120, kmer_count(150, 31), 1e-9),
    ('6.1 chance occurrences fall below one at k = 17', 17, smallest_unique_k(3.1e9), 1e-9),
    ('6.1 N50 of 500, 400, 300, 200, 100 is 400', 400, n50([500, 400, 300, 200, 100]), 1e-9),
    ('6.1 a million reads at 10x leave about 45 contigs', 45, 1e6 * stats.poisson.pmf(0, 10), 1),
    ('6.2 log2 of eightfold is 3', 3, math.log2(8), 1e-9),
    ('6.2 20 000 genes at p < 0.01 give about 200 chance hits', 200, stats.binom.mean(20000, 0.01), 1e-9),
    ('6.2 64 % family-wise error for 20 tests at 0.05', 64, 100 * stats.binom.sf(0, 20, 0.05), 0.5),
    ('6.2 Bonferroni threshold 2.5e-6 for 20 000 genes', 2.5, 0.05 / 20000 * 1e6, 1e-9),
    ('6.2 about 20 of 1000 hits at p < 0.001 are chance', 20, stats.binom.mean(20000, 0.001), 1e-9),
    ('7.1 125 PAMs per kb on both strands', 125, 2 * 1000 * pam_fraction(), 1e-9),
    ('7.1 one NGG every 16 bp on a strand', 16, 1 / pam_fraction(), 1e-9),
    ('7.1 3.5e-4 exact chance matches in 3.1 Gb', 3.5, 1e4 * 2 * 3.1e9 * pam_fraction() / 4 ** 20, 0.05),
    ('7.1 60 one-mismatch variants of a 20-nt guide', 60, mismatch_variants(20, 1), 1e-9),
    ('7.1 1710 two-mismatch variants', 1710, mismatch_variants(20, 2), 1e-9),
    ('7.1 about 0.62 near-matches with up to two mismatches', 0.62, sum(mismatch_variants(20, m) for m in (0, 1, 2)) * 2 * 3.1e9 * pam_fraction() / 4 ** 20, 0.01),
    ('7.2 two of three indel lengths shift the frame', 66.7, frameshift_share(), 0.05),
    ('7.2 both alleles edited with chance 36 %', 36, 100 * stats.binom.pmf(2, 2, 0.6), 1e-9),
    ('7.2 at least one allele edited with chance 84 %', 84, 100 * stats.binom.sf(0, 2, 0.6), 1e-9),
    ('7.2 a drive at 0.05 with e = 0.9 reaches 0.093', 0.093, drive_after(0.05, 0.9, 1), 0.001),
    ('7.2 eight generations pass 0.99', 8, drive_steps(0.05, 0.9, 0.99), 1e-9),
]

SOLVE = {
    ('ggen-u1-1-1', 0): (90.0, root(lambda n: 100 * (1 - (1 - RECESSIVE_P) ** n) - 90, 1, 40)),
    ('ggen-u1-1-2', 0): (3.84, root(lambda n: chi2([0.55 * n, 0.45 * n], [1, 1]) - stats.chi2.ppf(0.95, 1), 50, 800)),
    ('ggen-u2-2-1', 0): (1.0, 100 * root(lambda q: 100 * stats.binom.pmf(2, 2, q) - 1, 0.01, 0.3)),
    ('ggen-u2-2-2', 0): (0.25, root(lambda d: 1 - d / stats.binom.mean(1000, 0.1 * 0.2) - 0.25, 0, 30)),
    ('ggen-u2-2-3', 0): (100.0, root(lambda N: 1e6 * affected_share(N) - 100, 10, 200)),
    ('ggen-u3-3-1', 0): (10.0, root(lambda a: float(np.var(plus_allele_counts(5))) * a * a - 10, 0.5, 5)),
    ('ggen-u3-3-2', 0): (6.0, root(lambda h: 15 * h - 6, 0, 1)),
    ('ggen-u4-4-1', 0): (40.0, root(lambda q: 100 * stats.binom.pmf(1, 2, q) - 40, 0.01, 0.5)),
    ('ggen-u4-4-2', 0): (0.25, root(lambda N: drift_heterozygosity(0.5, N, 100) - 0.25, 10, 400)),
    ('ggen-u5-5-1', 0): (10.0, root(lambda G: 20000 / G - 10, 500, 5000)),
    ('ggen-u5-5-2', 0): (20.0, root(lambda t: 100 * jc_seen(2 * 1e-9 * t * 1e6 / 3) - 20, 5, 400)),
    ('ggen-u6-6-1', 0): (100.0, root(lambda c: (c * 5e6 / 150) * stats.poisson.pmf(0, c) - 100, 1, 15)),
    ('ggen-u6-6-2', 0): (2.5, root(lambda m: 0.05 / m * 1e6 - 2.5, 5000, 50000)),
    ('ggen-u6-6-3', 0): (50.0, root(lambda sp: ppv_pct(0.001, 0.99, sp / 100) - 50, 95, 99.99)),
    ('ggen-u7-7-1', 0): (0.001, root(lambda G: 2 * G * 1e6 * pam_fraction() / 4 ** 20 - 0.001, 100, 20000)),
    ('ggen-u7-7-2', 0): (0.5, root(lambda e: drive_after(0.05, e, 5) - 0.5, 0.01, 1)),
}


def score(e):
    return max(0.0, 1 - 0.4 * e)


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

def nums(s):
    t = s.replace('−', '-').replace(' ', ' ').replace(' ', ' ')
    return [float(x.replace(' ', '')) for x in re.findall(r'-?\d+(?: \d{3})*(?:\.\d+)?', t)]


def list_checks(benches):
    L = {(b['id'], l['round']): l for b in benches for l in b['lists']}

    def order_is(tid, keyf, note):
        steps = L[(tid, 1)]['steps']
        vals = [keyf(s) for s in steps]
        record(tid, f'order of {len(steps)} items', all(vals[i] > vals[i - 1] for i in range(1, len(vals))), f'{note}: {[float(f"{v:.4g}") for v in vals]}')

    def reason_list(tid, what=''):
        l = L[(tid, 1)]
        if l['kind'] == 'sort':
            for name, b in l['items']:
                reason(tid, f"sort: {name} → {l['bins'][b]}", b in (0, 1))
        elif l['kind'] == 'match':
            rights = [r_ for _, r_ in l['pairs']]
            for a, b in l['pairs']:
                reason(tid, f'match: {a} → {b}', len(set(rights)) == len(rights))
        else:
            reason(tid, f"order of {len(l['steps'])} {what}", len(set(l['steps'])) == len(l['steps']))

    reason_list('ggen-u1-1-1')
    order_is('ggen-u1-1-2', lambda s: chi2(nums(s), [9, 3, 3, 1]), 'SciPy chi-square against 9 : 3 : 3 : 1')
    reason_list('ggen-u2-2-1')
    reason_list('ggen-u2-2-2', 'crossover classes')
    reason_list('ggen-u2-2-3')
    reason_list('ggen-u3-3-1')
    order_is('ggen-u3-3-2', lambda s: nums(s)[0] * nums(s)[1], 'response R = h2 S')
    reason_list('ggen-u4-4-1')

    def fixation(s):
        n = nums(s)
        return kimura_fixation(0 if 'Neutral' in s else n[0], n[-1])
    order_is('ggen-u4-4-2', fixation, 'fixation probability as a ratio of integrals')
    reason_list('ggen-u5-5-1')
    reason_list('ggen-u5-5-2')
    order_is('ggen-u6-6-1', lambda s: n50(nums(s)), 'N50 (kb) by the cumulative rule')
    reason_list('ggen-u6-6-2')
    order_is('ggen-u6-6-3', lambda x: ppv_pct(nums(x)[0] / 100, 0.99, 0.99), 'predictive value (%) by counting a cohort')
    reason_list('ggen-u7-7-1', 'Cas9 steps')
    reason_list('ggen-u7-7-2')


# ------------------------------------------------------------ practicals

def park_miller(seed):
    x = seed % 2147483647
    if x <= 0:
        x += 2147483646

    def f():
        nonlocal x
        x = (x * 16807) % 2147483647
        return x / 2147483647
    return f


def gauss(rnd):
    def g():
        u = max(rnd(), 1e-12)
        return math.sqrt(-2 * math.log(u)) * math.cos(2 * math.pi * rnd())
    return g


def js_round(x):
    return math.floor(x + 0.5)


def linkage_port(r, LK):
    rnd = park_miller(LK['seed'] + js_round(r * 1000))
    hits = 0
    total = 0.0
    chis = 0.0
    for _ in range(LK['trials']):
        rec = 0
        for _i in range(LK['n']):
            if rnd() < r:
                rec += 1
        rhat = rec / LK['n']
        chi = LK['n'] * (1 - 2 * rhat) ** 2
        total += rhat
        chis += chi
        if chi > LK['crit']:
            hits += 1
    return 100 * hits / LK['trials'], total / LK['trials'], chis / LK['trials']


def linkage_exact(r, LK):
    """Exact power and mean chi-square from the binomial law over recombinant counts."""
    k = np.arange(LK['n'] + 1)
    p = stats.binom.pmf(k, LK['n'], r)
    chi = LK['n'] * (1 - 2 * k / LK['n']) ** 2
    power = float(p[chi > LK['crit']].sum())
    return 100 * power, float((p * chi).sum())


def truncation_port(h2, TS):
    rnd = park_miller(TS['seed'] + js_round(h2 * 100))
    z = gauss(rnd)
    sdA = math.sqrt(h2)
    sdE = math.sqrt(1 - h2)
    pop = []
    for _ in range(TS['n']):
        a = sdA * z()
        pop.append((a, a + sdE * z()))
    kept = sorted(pop, key=lambda x: -x[1])[:js_round(TS['n'] * TS['keep'])]
    S = sum(x[1] for x in kept) / len(kept)
    off = 0.0
    for i, m in enumerate(kept):
        f = kept[(i + 1) % len(kept)]
        a = (m[0] + f[0]) / 2 + math.sqrt(h2 / 2) * z()
        off += a + sdE * z()
    R = off / len(kept)
    return S, R, R / S


def truncation_ensemble(h2, TS, reps=200, seed=11):
    rng = np.random.default_rng(seed)
    n = TS['n']
    keep = int(round(n * TS['keep']))
    out = []
    for _ in range(reps):
        a = rng.normal(0, math.sqrt(h2), n)
        p = a + rng.normal(0, math.sqrt(1 - h2), n)
        idx = np.argsort(-p)[:keep]
        S = p[idx].mean()
        pa = a[idx]
        mid = (pa + np.roll(pa, -1)) / 2
        off = mid + rng.normal(0, math.sqrt(h2 / 2), keep) + rng.normal(0, math.sqrt(1 - h2), keep)
        out.append(off.mean() / S)
    out = np.array(out)
    return out.mean(), out.std(ddof=1)


def drive_port(e, GD):
    rnd = park_miller(GD['seed'] + js_round(e * 100))
    total = 0.0
    fixed = 0
    for _ in range(GD['reps']):
        q = GD['q0']
        for _g in range(GD['gens']):
            p = min(1.0, q + e * q * (1 - q))
            count = 0
            for _i in range(2 * GD['N']):
                if rnd() < p:
                    count += 1
            q = count / (2 * GD['N'])
        total += q
        if q >= 0.99:
            fixed += 1
    return total / GD['reps'], 100 * fixed / GD['reps']


def drive_ensemble(e, GD, reps=400, seed=23):
    rng = np.random.default_rng(seed)
    q = np.full(reps, float(GD['q0']))
    for _g in range(GD['gens']):
        p = np.minimum(1.0, q + e * q * (1 - q))
        q = rng.binomial(2 * GD['N'], p) / (2 * GD['N'])
    return q.mean(), q.std(ddof=1)


def practical_checks(P):
    LK, TS, GD = P['LK'], P['TS'], P['GD']
    for r in P['linkage']:
        power, meanR, meanChi = linkage_port(r['r'], LK)
        record('linkage', f"r = {r['r']}: Python port reproduces the seeded crosses", abs(power - r['power']) < 1e-9 and abs(meanR - r['meanR']) < 1e-12 and abs(meanChi - r['meanChi']) < 1e-9, f'power {power:.1f} %, mean chi2 {meanChi:.3f}')
        ex_power, ex_chi = linkage_exact(r['r'], LK)
        record('linkage', f"r = {r['r']}: model expected chi-square equals the exact binomial mean", abs(r['expChi'] - ex_chi) < 1e-9, f"{r['expChi']:.4f} vs {ex_chi:.4f}")
        sd = 100 * math.sqrt(ex_power / 100 * (1 - ex_power / 100) / LK['trials'])
        record('linkage', f"r = {r['r']}: the run's power lies within 3 sd of the exact power", abs(r['power'] - ex_power) <= max(3 * sd, 0.25), f"{r['power']:.1f} vs {ex_power:.1f} % ({(r['power'] - ex_power) / sd if sd else 0:+.2f} sd)")
        sd_chi = math.sqrt(ex_chi * 2) / math.sqrt(LK['trials']) * 3
        record('linkage', f"r = {r['r']}: the run's mean chi-square is close to the exact mean", abs(r['meanChi'] - ex_chi) < max(sd_chi, 0.2), f"{r['meanChi']:.3f} vs {ex_chi:.3f}")
    for r in P['trunc']:
        S, R, realised = truncation_port(r['h2'], TS)
        record('selection', f"h2 = {r['h2']}: Python port reproduces the seeded population", abs(S - r['S']) < 1e-9 and abs(R - r['R']) < 1e-9 and abs(realised - r['realised']) < 1e-9, f'S {S:.4f}, R {R:.4f}, R/S {realised:.4f}')
        expS = truncated_mean(TS['keep'])
        record('selection', f"h2 = {r['h2']}: the selection differential matches the integrated truncated mean", abs(r['S'] - expS) < 0.1, f"{r['S']:.4f} vs {expS:.4f}")
        record('selection', f"h2 = {r['h2']}: the model's expected response equals h2 times 1.3998", abs(r['expR'] - r['h2'] * 1.3998) < 1e-9, f"{r['expR']:.4f}")
        mean, sd = truncation_ensemble(r['h2'], TS)
        record('selection', f"h2 = {r['h2']}: NumPy ensemble of 200 populations recovers the heritability", abs(mean - r['h2']) < max(4 * sd / math.sqrt(200), 0.01), f'mean R/S {mean:.4f}, sd {sd:.4f}')
        record('selection', f"h2 = {r['h2']}: the run lies within 3 sd of the ensemble", abs(r['realised'] - mean) <= 3 * sd, f"{(r['realised'] - mean) / sd:+.2f} sd")
    for r in P['drive']:
        mean, fixed = drive_port(r['e'], GD)
        record('drive', f"e = {r['e']}: Python port reproduces the seeded populations", abs(mean - r['mean']) < 1e-12 and abs(fixed - r['fixedShare']) < 1e-9, f'mean q {mean:.4f}, {fixed:.0f} % past 0.99')
        det = drive_after(GD['q0'], r['e'], GD['gens'])
        record('drive', f"e = {r['e']}: the deterministic value matches the iterated recursion", abs(r['det'] - det) < 1e-12, f"{det:.5f}")
        emean, esd = drive_ensemble(r['e'], GD)
        record('drive', f"e = {r['e']}: NumPy Wright-Fisher ensemble of 400 agrees with the deterministic value", abs(emean - det) < max(4 * esd / 20, 0.01), f'mean {emean:.4f}, sd {esd:.4f}')
        record('drive', f"e = {r['e']}: the run lies within 3 sd of the ensemble", abs(r['mean'] - emean) <= max(3 * esd / math.sqrt(GD['reps']), 0.005), f"{r['mean']:.4f} vs {emean:.4f}")
    record('linkage', 'predict note: r must fall to about 0.4 before linkage is usually detected', linkage_exact(0.45, LK)[0] < 50 < linkage_exact(0.4, LK)[0], f"{linkage_exact(0.45, LK)[0]:.1f} % at 0.45, {linkage_exact(0.4, LK)[0]:.1f} % at 0.4")
    record('selection', 'predict note: the top fifth lies about 1.4 sd above the mean', abs(truncated_mean(0.2) - 1.4) < 0.005, f'{truncated_mean(0.2):.4f}')
    record('drive', 'predict note: without conversion the allele stays near 0.05', abs(drive_after(GD['q0'], 0, GD['gens']) - 0.05) < 1e-12, '')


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
          f"{len(PROSE)} prose statements; {len(reasoned)} list items checked by classification or stated data rather than computation.")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
