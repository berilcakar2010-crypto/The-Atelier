import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;

/** Percentage chance of at least one recessive child among n from Aa × Aa. */
export const atLeastOne = (n: number) => 100 * (1 - 0.75 ** n);
/** Chi-square of a 55 : 45 split in n offspring against 1 : 1 (1 df). */
export const chiSplit = (n: number) => 0.01 * n;
/** Percentage of females showing an X-linked recessive trait when q % of males do. */
export const femaleShare = (q: number) => (q * q) / 100;
/** Interference when d doubles are observed against 20 expected. */
export const interference = (d: number) => 1 - d / 20;
/** Genetic variance of 5 additive loci at p = ½ with allele effect a. */
export const vGenetic = (a: number) => 2.5 * a * a;
/** Response to selection with S = 15 and heritability h². */
export const response = (h2: number) => 15 * h2;
/** Percentage of heterozygotes 2q(1 − q) at allele frequency q. */
export const hetShare = (q: number) => 200 * q * (1 - q);
/** Heterozygosity after 100 generations of drift from 0.5 at effective size N. */
export const driftH = (N: number) => 0.5 * (1 - 1 / (2 * N)) ** 100;

/** Affected births per million when carriers are 1 in N and a quarter of their children are affected. */
export const affectedPerMillion = (N: number) => 1e6 / (N * N) / 4;

export const GGEN_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'ggen-u1-1-1',
    title: 'Count the Children',
    intro: 'Each child of Aa × Aa shows the recessive phenotype with probability ¼, independently.',
    rounds: [
      dial({
        prompt: r`Slide the family size until there is a **90 %** chance of at least one recessive-phenotype child.`,
        label: 'children', range: [1, 20], step: 1, start: 3,
        value: atLeastOne, target: 90, tol: 0.5,
        readout: (x) => `at least one: ${atLeastOne(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 8 children.`,
        why: '1 − 0.75ⁿ = 0.90 needs n = ln 0.10/ln 0.75 ≈ 8.0, and 8 children already give 89.99 %.',
      }),
      sort('Sort Mendel’s pea phenotypes by whether they are dominant or recessive.', ['Dominant', 'Recessive'], [
        ['Round seeds', 0],
        ['Yellow cotyledons', 0],
        ['Purple flowers', 0],
        ['Wrinkled seeds', 1],
        ['Green cotyledons', 1],
        ['White flowers', 1],
      ], 'Mendel named the form that appeared in every F1 plant the dominant one; the form that reappeared in a quarter of the F2 is recessive.'),
    ],
  },
  {
    id: 'ggen-u1-1-2',
    title: 'Reach the Critical Value',
    intro: 'A test cross scores one gene and gives offspring in a 55 : 45 split, so χ² = 0.01 × N against 1 : 1.',
    rounds: [
      dial({
        prompt: r`Slide the number of offspring until χ² reaches **3.84**, the 5 % critical value for one degree of freedom.`,
        label: 'offspring', range: [50, 800], step: 1, start: 150,
        value: chiSplit, target: 3.84, tol: 0.05,
        readout: (x) => `χ² = ${chiSplit(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 384 offspring.`,
        why: 'A fixed 5 percentage-point deviation gives χ² = 4Nx² = 0.01N, so 3.84 needs N = 384: the same bias only becomes significant in a large enough sample.',
      }),
      order('Put these dihybrid results in order of χ² against a 9 : 3 : 3 : 1 ratio, smallest first.', [
        '90 : 30 : 30 : 10',
        '315 : 108 : 101 : 32',
        '100 : 30 : 20 : 10',
        '80 : 40 : 25 : 15',
        '60 : 40 : 40 : 20',
      ], 'The values are 0, 0.47, 4.44, 7.78 and 26.7; only the first two fall under the 7.81 critical value for 3 degrees of freedom.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'ggen-u2-2-1',
    title: 'Mind the Hemizygotes',
    intro: 'For an X-linked recessive allele at frequency q, a share q of males and q² of females show the trait.',
    rounds: [
      dial({
        prompt: r`Slide the share of males showing the trait until **1 %** of females show it.`,
        label: 'affected males', unit: '%', range: [1, 30], step: 0.01, start: 20,
        value: femaleShare, target: 1, tol: 0.02,
        readout: (x) => `females: ${femaleShare(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 10 %.`,
        why: 'The male share equals q and the female share q², so q = √0.01 = 0.10: the trait is ten times commoner in males.',
      }),
      sort('Sort these observations by the inheritance they point to.', ['X-linked recessive', 'Autosomal recessive'], [
        ['Affected sons of unaffected carrier mothers', 0],
        ['Reciprocal crosses give different results', 0],
        ['Far more affected males than females', 0],
        ['Affected children of two unaffected parents, equally in both sexes', 1],
        ['Reciprocal crosses give the same result', 1],
        ['Equal numbers of affected sons and daughters', 1],
      ], 'A gene on the X gives different results in reciprocal crosses and a strong excess of affected males, because males carry one copy.'),
    ],
  },
  {
    id: 'ggen-u2-2-2',
    title: 'Measure the Interference',
    intro: 'Two intervals of 10 and 20 cM in 1000 offspring predict 20 double crossovers without interference.',
    rounds: [
      dial({
        prompt: r`Slide the observed number of double crossovers until the interference is **0.25**.`,
        label: 'observed doubles', range: [0, 30], step: 1, start: 20,
        value: interference, target: 0.25, tol: 0.02,
        readout: (x) => `I = ${interference(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 15 doubles.`,
        why: 'I = 1 − observed/expected, so 0.25 means three quarters of the 20 expected doubles are seen: 15.',
      }),
      order('Put the eight classes of a three-point test cross in order of how common they are, commonest first.', [
        'Parental, non-recombinant',
        'Recombinant in the longer interval only',
        'Recombinant in the shorter interval only',
        'Double crossover, recombinant in both',
      ], 'Parentals dominate, single crossovers follow in order of interval length, and double crossovers are rarest because two events must coincide.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'ggen-u2-2-3',
    title: 'Square the Carriers',
    intro: 'Two carriers meet with probability (1/N)², and a quarter of their children are affected.',
    rounds: [
      dial({
        prompt: r`Slide the carrier frequency until the condition appears in **100 births per million**.`,
        label: 'carriers are 1 in', range: [10, 200], step: 0.01, start: 25,
        value: affectedPerMillion, target: 100, tol: 0.5,
        readout: (x) => `${affectedPerMillion(x).toFixed(1)} per million`,
        reveal: (x) => `You chose 1 in ${x.toFixed(2)}. The answer is 1 in 50.`,
        why: 'The incidence goes as the square of the carrier frequency, so halving the carriers from 1 in 25 to 1 in 50 quarters the births affected.',
      }),
      sort('Sort these pedigree patterns by the kind of inheritance they indicate.', ['Autosomal recessive', 'X-linked recessive'], [
        ['Affected children born to two unaffected parents', 0],
        ['Sons and daughters affected about equally', 0],
        ['Risk rises sharply when the parents are related', 0],
        ['Far more affected males than females', 1],
        ['Never passed from father to son', 1],
        ['Every daughter of an affected man is a carrier', 1],
      ], 'A sex bias and no father-to-son transmission are the signature of a gene on the X; an equal sex ratio with a jump under consanguinity is the signature of a rare autosomal allele.'),
    ],
  },
  {
    id: 'ggen-u3-3-1',
    title: 'Build a Bell Curve',
    intro: 'Five additive loci, each with plus and minus alleles at frequency ½, give V_G = 2.5a².',
    rounds: [
      dial({
        prompt: r`Slide the effect of one plus allele until the genetic variance reaches **10**.`,
        label: 'allele effect a', range: [0.5, 5], step: 0.01, start: 1,
        value: vGenetic, target: 10, tol: 0.1,
        readout: (x) => `V_G = ${vGenetic(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is a = 2.`,
        why: 'The number of plus alleles is binomial with variance 10 × ¼ = 2.5, so V_G = 2.5a² and a = √4 = 2.',
      }),
      sort('Sort these changes by which part of the variance they raise.', ['Genetic variance V_G', 'Environmental variance V_E'], [
        ['Crossing two inbred lines that differ at many loci', 0],
        ['Adding a locus with a large additive effect', 0],
        ['Mixing seed from several unrelated populations', 0],
        ['Growing plants in pots with uneven watering', 1],
        ['Measuring with a poorly calibrated balance', 1],
        ['Spreading sowing dates over three weeks', 1],
      ], 'Anything that makes the genotypes more varied raises V_G; anything that makes the conditions or the measurement more varied raises V_E.'),
    ],
  },
  {
    id: 'ggen-u3-3-2',
    title: 'Predict the Response',
    intro: 'One generation of selection with differential S = 15 gives R = h²S.',
    rounds: [
      dial({
        prompt: r`Slide the heritability until the response reaches **6** units.`,
        label: 'h²', range: [0, 1], step: 0.01, start: 0.1,
        value: response, target: 6, tol: 0.05,
        readout: (x) => `R = ${response(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is h² = 0.4.`,
        why: 'R = h²S, so h² = 6/15 = 0.40: the same selection moves a highly heritable trait much further.',
      }),
      order('Put these breeding programmes in order of the response they achieve in one generation, smallest first.', [
        'h² = 0.8, S = 2',
        'h² = 0.5, S = 6',
        'h² = 0.2, S = 20',
        'h² = 0.3, S = 15',
        'h² = 0.6, S = 10',
      ], 'R = h²S gives 1.6, 3.0, 4.0, 4.5 and 6.0: strong selection on a barely heritable trait loses to mild selection on a heritable one.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'ggen-u4-4-1',
    title: 'Fill the Equilibrium',
    intro: 'Under Hardy–Weinberg the heterozygotes are 2pq, which is largest at q = ½.',
    rounds: [
      dial({
        prompt: r`Slide the allele frequency q until **40 %** of the population are heterozygotes.`,
        label: 'q', range: [0, 0.5], step: 0.0001, start: 0.05,
        value: hetShare, target: 40, tol: 0.2,
        readout: (x) => `2pq = ${hetShare(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.2764.`,
        why: 'Solving 2q(1 − q) = 0.40 gives q = (1 − √0.2)/2 ≈ 0.2764; the other root, 0.7236, is the same split seen from the other allele.',
      }),
      sort('Sort these populations by whether the Hardy–Weinberg assumptions hold.', ['Assumptions hold', 'An assumption is broken'], [
        ['A large population mating at random with no selection', 0],
        ['A single generation of random union of gametes', 0],
        ['A big population with negligible mutation and migration', 0],
        ['A self-fertilising plant population', 1],
        ['Twenty founders on a new island', 1],
        ['A population where one homozygote rarely survives', 1],
      ], 'Equilibrium needs a large population, random mating and no selection, migration or mutation; selfing, tiny size and selection each break one.'),
    ],
  },
  {
    id: 'ggen-u4-4-2',
    title: 'Drift a Population Down',
    intro: 'Heterozygosity falls by a factor 1 − 1/(2N_e) each generation.',
    rounds: [
      dial({
        prompt: r`Slide the effective population size until heterozygosity falls from 0.5 to **0.25** in 100 generations.`,
        label: 'N_e', range: [10, 400], step: 0.005, start: 300,
        value: driftH, target: 0.25, tol: 0.002,
        readout: (x) => `H = ${driftH(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is about 72.4.`,
        why: 'Halving needs (1 − 1/2N)¹⁰⁰ = ½, so N ≈ 100/(2 ln 2) ≈ 72.4: only small populations lose variation this fast.',
      }),
      order('Put these new alleles in order of their chance of eventually fixing, smallest first.', [
        'Neutral, N = 1000',
        'Advantage s = 0.001, N = 1000',
        'Neutral, N = 100',
        'Advantage s = 0.01, N = 1000',
        'Advantage s = 0.05, N = 100',
      ], 'The chances are 0.05 %, 0.20 %, 0.5 %, 1.98 % and 9.5 %: a neutral allele fixes with chance 1/(2N), and selection helps only once 2N_e s exceeds about 1.'),
    ],
  },
];
