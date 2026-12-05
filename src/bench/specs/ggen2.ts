import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Gene density (genes per Mb) for 20 000 genes in a genome of G Mb. */
export const density = (G: number) => 20000 / G;
/** Percentage of sites seen to differ after t My at μ = 10⁻⁹ per site per year (Jukes–Cantor). */
export const seenDiff = (t: number) => 75 * (1 - Math.exp((-4 * 0.002 * t) / 3));
/** Lander–Waterman contigs for coverage c on a 5 Mb genome with 150 bp reads. */
export const contigs = (c: number) => ((c * 5e6) / 150) * Math.exp(-c);
/** Bonferroni threshold (in units of 10⁻⁶) for a 5 % family-wise error over m tests. */
export const bonf = (m: number) => (0.05 / m) * 1e6;
/** Expected chance exact matches of a 20-nt guide plus NGG in a genome of G Mb, both strands. */
export const exactHits = (G: number) => (2 * G * 1e6) / (4 ** 20 * 16);
/** Drive allele frequency after five generations from 0.05 at conversion efficiency e. */
export const drive5 = (e: number) => {
  let q = 0.05;
  for (let i = 0; i < 5; i++) q = q + e * q * (1 - q);
  return q;
};

/** Positive predictive value (%) at prevalence 1/1000, sensitivity 99 % and specificity s (%). */
export const ppv = (s: number) => (100 * (0.001 * 0.99)) / (0.001 * 0.99 + 0.999 * (1 - s / 100));

export const GGEN_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'ggen-u5-5-1',
    title: 'Pack the Genome',
    intro: 'A genome with 20 000 protein-coding genes has a density of 20 000 divided by its size in Mb.',
    rounds: [
      dial({
        prompt: r`Slide the genome size until the gene density reaches **10 genes per Mb**.`,
        label: 'genome size', unit: 'Mb', range: [500, 5000], step: 1, start: 3100,
        value: density, target: 10, tol: 0.05,
        readout: (x) => `${density(x).toFixed(2)} genes/Mb`,
        reveal: (x) => `You chose ${x.toFixed(0)} Mb. The answer is 2000 Mb.`,
        why: '20 000/G = 10 gives G = 2000 Mb, still 200 times less dense than E. coli at about 935 genes per Mb.',
      }),
      sort('Sort these sequences by whether they are repetitive or present once.', ['Repetitive', 'Present once (or nearly)'], [
        ['Transposon-derived copies', 0],
        ['Satellite DNA at a centromere', 0],
        ['Ribosomal RNA gene arrays', 0],
        ['A single-copy protein-coding gene', 1],
        ['A gene’s own promoter', 1],
        ['A unique k-mer used to anchor an assembly', 1],
      ], 'Repeats are what make large genomes large, and they are exactly the sequences a short-read assembly cannot place uniquely.'),
    ],
  },
  {
    id: 'ggen-u5-5-2',
    title: 'Read the Clock',
    intro: 'Two lineages diverge at K = 2μt with μ = 10⁻⁹ per site per year; the seen difference is 0.75(1 − e^(−4K/3)).',
    rounds: [
      dial({
        prompt: r`Slide the divergence time until **20 %** of sites are seen to differ.`,
        label: 'time', unit: 'My', range: [5, 400], step: 0.01, start: 50,
        value: seenDiff, target: 20, tol: 0.05,
        readout: (x) => `seen difference: ${seenDiff(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} My. The answer is about 116.3 My.`,
        why: 'Inverting Jukes–Cantor, 20 % seen means K = 0.2326 substitutions per site, so t = K/(2μ) ≈ 116.3 My: a sixth of the changes are already hidden.',
      }),
      match('Match each kind of sequence to what it is.', [
        ['Paralogs', 'Two copies in one genome made by duplication'],
        ['Orthologs', 'The same gene in two species, separated by speciation'],
        ['Pseudogene', 'A disabled copy that makes no working product'],
        ['Retrotransposon', 'A mobile element that copies itself through RNA'],
        ['DNA transposon', 'A mobile element that cuts itself out and pastes elsewhere'],
      ], 'Duplication within a genome gives paralogs, speciation gives orthologs, and copy-and-paste elements multiply while cut-and-paste elements only move.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'ggen-u6-6-1',
    title: 'Close the Gaps',
    intro: 'On a 5 Mb genome with 150 bp reads, coverage c means N = cG/L reads and about Ne^(−c) contigs.',
    rounds: [
      dial({
        prompt: r`Slide the coverage until the assembly is expected to leave only **100 contigs**.`,
        label: 'coverage', unit: '×', range: [1, 15], step: 0.0001, start: 4,
        value: contigs, target: 100, tol: 0.5,
        readout: (x) => `${contigs(x).toFixed(1)} contigs`,
        reveal: (x) => `You chose ${x.toFixed(2)}×. The answer is about 7.87×.`,
        why: 'Ne^(−c) falls steeply because the exponential beats the linear growth in read number, so 7.87× already leaves only about 100 gaps.',
      }),
      order('Put these assemblies in order of their N50, smallest first.', [
        'Contigs of 250, 250, 200, 200 and 100 kb',
        'Contigs of 300, 300, 300 and 300 kb',
        'Contigs of 500, 400, 300, 200 and 100 kb',
        'Contigs of 900, 100, 50 and 50 kb',
        'Contigs of 1200, 200 and 100 kb',
      ], 'The N50 values are 250, 300, 400, 900 and 1200 kb: the measure follows the longest contigs that together hold half the assembly, not the count of contigs.'),
    ],
  },
  {
    id: 'ggen-u6-6-2',
    title: 'Correct for Many Tests',
    intro: 'The Bonferroni threshold is α/m, shown here in units of 10⁻⁶.',
    rounds: [
      dial({
        prompt: r`Slide the number of genes tested until the Bonferroni threshold falls to **2.5 × 10⁻⁶**.`,
        label: 'genes tested', range: [5000, 50000], step: 1, start: 10000,
        value: bonf, target: 2.5, tol: 0.01,
        readout: (x) => `α/m = ${bonf(x).toFixed(3)} × 10⁻⁶`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 20 000 genes.`,
        why: '0.05/m = 2.5 × 10⁻⁶ gives m = 20 000, the rough number of protein-coding genes in a human expression study.',
      }),
      sort('Sort these choices by their effect on the number of false positives reported.', ['Raises false positives', 'Lowers false positives'], [
        ['Reporting every gene with p < 0.05 from 20 000 tests', 0],
        ['Testing more genes at the same threshold', 0],
        ['Dropping the correction to get a longer candidate list', 0],
        ['Applying a Bonferroni threshold of α/m', 1],
        ['Controlling the false discovery rate at 5 %', 1],
        ['Replicating the hits in an independent sample', 1],
      ], 'False positives scale with the number of tests at a fixed threshold, so either the threshold must tighten or the hits must be replicated.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'ggen-u6-6-3',
    title: 'Weigh the Positives',
    intro: 'At a prevalence of 1 in 1000 the false positives come from a group a thousand times larger.',
    rounds: [
      dial({
        prompt: r`Slide the specificity until half of all positive results are true (**50 %**).`,
        label: 'specificity', unit: '%', range: [95, 99.99], step: 0.0001, start: 99,
        value: ppv, target: 50, tol: 0.2,
        readout: (x) => `${ppv(x).toFixed(2)} % of positives are true`,
        reveal: (x) => `You chose ${x.toFixed(4)} %. The answer is about 99.9010 %.`,
        why: 'Half the positives are true only once the false positive rate falls to about the prevalence itself, 1 in 1000, which takes a specificity of 99.9 %.',
      }),
      order('Put these screening settings in order of predictive value, lowest first.', [
        'Prevalence 0.01 %',
        'Prevalence 0.1 %',
        'Prevalence 1 %',
        'Prevalence 10 %',
        'Prevalence 50 %',
      ], 'With sensitivity and specificity both at 99 %, the predictive value climbs from about 1 % to 99 % across this range: the prevalence does most of the work.'),
    ],
  },
  {
    id: 'ggen-u7-7-1',
    title: 'Aim a Guide RNA',
    intro: 'A 20-nt guide plus an NGG motif is expected 2G/(4²⁰ × 16) times by chance in a genome of G bases, counting both strands.',
    rounds: [
      dial({
        prompt: r`Slide the genome size until **0.001** exact chance matches are expected.`,
        label: 'genome size', unit: 'Mb', range: [100, 20000], step: 1, start: 3100,
        value: exactHits, target: 0.001, tol: 0.00002,
        readout: (x) => `${exactHits(x).toExponential(3)} expected matches`,
        reveal: (x) => `You chose ${x.toFixed(0)} Mb. The answer is about 8796 Mb.`,
        why: 'A 20-nt match plus NGG occurs with chance 1/(4²⁰ × 16), so even a genome of 8800 Mb is expected to hold a chance exact match only once in a thousand guides.',
      }),
      order('Put the steps of a Cas9 cut in order.', [
        'The guide RNA loads into Cas9',
        'Cas9 recognises an NGG motif on the DNA',
        'The DNA next to the motif unwinds',
        'The guide pairs with the 20-nucleotide target',
        'Both strands are cut about 3 bp from the motif',
        'The cell’s repair machinery binds the broken ends',
      ], 'Protein contact with the PAM comes before base pairing, and only a full pairing licenses the cut.'),
    ],
  },
  {
    id: 'ggen-u7-7-2',
    title: 'Spread a Drive',
    intro: 'A drive at frequency q is passed to a share q + eq(1 − q) of gametes, with conversion efficiency e.',
    rounds: [
      dial({
        prompt: r`Slide the conversion efficiency until a drive starting at 0.05 reaches **0.5** after five generations.`,
        label: 'efficiency e', range: [0, 1], step: 0.0001, start: 0.2,
        value: drive5, target: 0.5, tol: 0.005,
        readout: (x) => `q₅ = ${drive5(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.704.`,
        why: 'Conversion turns heterozygotes into drive-passing parents, so the frequency grows faster than the logistic curve of ordinary selection; e ≈ 0.70 is enough to reach half in five generations.',
      }),
      sort('Sort these features by which repair pathway they belong to.', ['Non-homologous end joining', 'Homology-directed repair'], [
        ['Rejoins the ends directly', 0],
        ['Often gains or loses a few base pairs', 0],
        ['The usual outcome when no template is supplied', 0],
        ['Copies a homologous template', 1],
        ['Can write in a chosen sequence', 1],
        ['Is what a gene drive uses to convert the other allele', 1],
      ], 'End joining is quick but imprecise, which is how knockouts arise; template-based repair is what makes a precise edit, and a drive possible.'),
    ],
  },
];
