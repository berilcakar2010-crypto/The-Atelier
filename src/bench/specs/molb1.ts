import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Marmur–Doty melting temperature (°C) of long DNA with gc % G + C. */
export const tmMD = (gc: number) => 69.3 + 0.41 * gc;
/** Minutes for two forks at v nt/s to copy the 4.6 Mb E. coli chromosome. */
export const replTime = (v: number) => 4.6e6 / (2 * v) / 60;
/** −log₁₀ of the overall error rate when proofreading removes p % (selection 10⁻⁵, mismatch repair leaves 10⁻²). */
export const errExp = (p: number) => -Math.log10(1e-5 * (1 - p / 100) * 1e-2);
/** Haldane recombination frequency (%) for d cM. */
export const haldane = (d: number) => 50 * (1 - Math.exp((-2 * d) / 100));
/** Steady-state mRNA for k starts per minute and a 3-minute half-life. */
export const mrnaSS = (k: number) => (k * 3) / Math.LN2;
/** Telegraph-model mean mRNA for k_on (per min), with k_off = 0.9, k = 20 and γ = 0.1 per min. */
export const burstMean = (kon: number) => (kon / (kon + 0.9)) * 200;
/** Hours for a poly(A) tail to shorten from 200 to 20 nt at v nt/h. */
export const tailTime = (v: number) => 180 / v;
/** Isoforms from n independent cassette exons. */
export const isoforms = (n: number) => 2 ** n;

export const MOLB_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'molb-u1-1-1',
    title: 'Melt the Helix',
    intro: 'For long DNA in standard saline, T_m ≈ 69.3 + 0.41 × %GC °C.',
    rounds: [
      dial({
        prompt: r`Slide the G + C content until the DNA melts at **90 °C**.`,
        label: 'G + C', unit: '%', range: [20, 80], step: 0.01, start: 30,
        value: tmMD, target: 90, tol: 0.2,
        readout: (x) => `T_m = ${tmMD(x).toFixed(2)} °C`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is about 50.5 %.`,
        why: 'Solve 69.3 + 0.41 x = 90: x = 20.7/0.41 ≈ 50.49 %.',
      }),
      sort('Sort these bases.', ['Purine (two rings)', 'Pyrimidine (one ring)'], [
        ['Adenine', 0],
        ['Guanine', 0],
        ['Hypoxanthine (the base of inosine)', 0],
        ['Cytosine', 1],
        ['Thymine', 1],
        ['Uracil', 1],
      ], 'Each base pair joins a purine to a pyrimidine, keeping the helix width constant.'),
    ],
  },
  {
    id: 'molb-u1-1-2',
    title: 'Race the Forks',
    intro: 'E. coli copies its 4.6 Mb chromosome with two forks from one origin.',
    rounds: [
      dial({
        prompt: r`Slide the fork speed until copying takes **40 minutes**.`,
        label: 'fork speed', unit: 'nt/s', range: [200, 2000], step: 0.1, start: 500,
        value: replTime, target: 40, tol: 0.1,
        readout: (x) => `t = ${replTime(x).toFixed(2)} min`,
        reveal: (x) => `You chose ${x.toFixed(1)} nt/s. The answer is about 958 nt/s.`,
        why: 'v = 4.6 × 10⁶/(2 × 2400 s) ≈ 958 nucleotides per second.',
      }),
      order('Put the steps of starting and finishing replication in order.', [
        'An initiator protein binds the origin',
        'Helicase unwinds the DNA',
        'Primase lays down RNA primers',
        'DNA polymerase extends the primers',
        'The primers are replaced with DNA',
        'Ligase seals the nicks',
      ], 'Opening, priming, extending, then cleaning up the lagging strand.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'molb-u2-2-1',
    title: 'Tune the Proofreader',
    intro: 'Base selection errs once in 10⁵; mismatch repair leaves one in 100 of the errors that reach it.',
    rounds: [
      dial({
        prompt: r`Slide the share of errors that proofreading removes until the overall rate is **10⁻⁹** (shown as −log₁₀ of the rate).`,
        label: 'removed', unit: '%', range: [0, 99.99], step: 0.01, start: 50,
        value: errExp, target: 9, tol: 0.02,
        readout: (x) => `−log₁₀ ε = ${errExp(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 99 %.`,
        why: '10⁻⁵ × (1 − p) × 10⁻² = 10⁻⁹ needs 1 − p = 10⁻², so p = 99 %.',
      }),
      sort('Sort these problems by the repair that mainly fixes them.', ['Mismatch repair', 'Excision repair'], [
        ['A G·T mispair left behind the fork', 0],
        ['A one-base loop from polymerase slippage', 0],
        ['A UV-induced thymine dimer', 1],
        ['A bulky chemical adduct', 1],
        ['Uracil from a deaminated cytosine', 1],
        ['An oxidised guanine', 1],
      ], 'Mismatch repair follows replication; excision repair fixes damage at any time.'),
    ],
  },
  {
    id: 'molb-u2-2-2',
    title: 'Map the Crossovers',
    intro: 'Haldane: r = ½(1 − e^(−2d)), with d in morgans.',
    rounds: [
      dial({
        prompt: r`Slide the map distance until **25 %** of offspring are recombinant.`,
        label: 'd', unit: 'cM', range: [0, 200], step: 0.01, start: 10,
        value: haldane, target: 25, tol: 0.1,
        readout: (x) => `r = ${haldane(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} cM. The answer is about 34.7 cM.`,
        why: 'd = −½ ln(1 − 0.5) ≈ 0.3466 M.',
      }),
      order('Put the steps of repairing a double-strand break by homologous recombination in order.', [
        'The broken ends are trimmed to 3′ single-stranded tails',
        'RecA or Rad51 coats a single strand',
        'The coated strand invades the homologous duplex',
        'DNA is synthesised from the invading end',
        'Holliday junctions form',
        'The junctions are cut and resolved',
      ], 'Resection, strand invasion, synthesis and resolution.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'molb-u3-3-1',
    title: 'Fill a Cell with Messages',
    intro: 'Steady state: m = k t½/ln 2, here with a 3-minute half-life.',
    rounds: [
      dial({
        prompt: r`Slide the initiation rate until the cell holds **20 mRNAs** on average.`,
        label: 'k', unit: 'per min', range: [0, 20], step: 0.001, start: 1,
        value: mrnaSS, target: 20, tol: 0.05,
        readout: (x) => `m = ${mrnaSS(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} per minute. The answer is about 4.62.`,
        why: 'k = 20 ln 2/3 ≈ 4.62 per minute.',
      }),
      match('Match each element to its role.', [
        ['−10 box (TATAAT)', 'Where the DNA first opens'],
        ['−35 box (TTGACA)', 'Read by sigma with the −10 box'],
        ['Sigma factor', 'Guides polymerase to promoters'],
        ['Rho protein', 'Releases RNA at some terminators'],
        ['G·C hairpin then a run of U', 'Ends transcription on its own'],
      ], 'Promoter boxes start transcription; hairpins and Rho end it.'),
    ],
  },
  {
    id: 'molb-u3-3-2',
    title: 'Switch a Promoter',
    intro: 'Telegraph model with k_off = 0.9, k = 20 and γ = 0.1 per minute.',
    rounds: [
      dial({
        prompt: r`Slide the switching-on rate until the mean is **50 mRNAs**.`,
        label: 'k_on', unit: 'per min', range: [0, 5], step: 0.001, start: 0.05,
        value: burstMean, target: 50, tol: 0.2,
        readout: (x) => `mean = ${burstMean(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} per minute. The answer is 0.3.`,
        why: 'k_on/(k_on + 0.9) = 0.25 gives k_on = 0.3 per minute.',
      }),
      match('Match each part to its job.', [
        ['RNA polymerase I', 'Makes the large ribosomal RNAs'],
        ['RNA polymerase II', 'Makes messenger RNA precursors'],
        ['RNA polymerase III', 'Makes tRNAs and 5S rRNA'],
        ['TFIID', 'Binds the TATA box first'],
        ['Mediator', 'Links activators to polymerase II'],
      ], 'Three polymerases share the work; factors bring polymerase II to promoters.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'molb-u4-4-1',
    title: 'Shorten the Tail',
    intro: 'A 200-nt poly(A) tail is trimmed at a steady rate; decay begins at 20 nt.',
    rounds: [
      dial({
        prompt: r`Slide the deadenylation rate until the message lasts **6 hours**.`,
        label: 'rate', unit: 'nt/h', range: [5, 100], step: 0.01, start: 10,
        value: tailTime, target: 6, tol: 0.02,
        readout: (x) => `t = ${tailTime(x).toFixed(3)} h`,
        reveal: (x) => `You chose ${x.toFixed(2)} nt/h. The answer is 30 nt/h.`,
        why: '180 nt/6 h = 30 nt per hour.',
      }),
      order('Put the steps of making a mature mRNA in order.', [
        'Polymerase II starts transcription',
        'The 5′ cap is added after about 25 nucleotides',
        'Introns are spliced out',
        'The RNA is cut downstream of AAUAAA',
        'Poly(A) polymerase adds the tail',
        'The mRNA is exported through a nuclear pore',
      ], 'Capping comes first, splicing mostly during transcription, tailing at the end.'),
    ],
  },
  {
    id: 'molb-u4-4-2',
    title: 'Mix the Exons',
    intro: 'Each independent cassette exon doubles the number of possible isoforms.',
    rounds: [
      dial({
        prompt: r`Slide the number of cassette exons until the gene can make **64 isoforms**.`,
        label: 'cassette exons', range: [0, 12], step: 1, start: 2,
        value: isoforms, target: 64, tol: 0.5,
        readout: (x) => `isoforms = ${isoforms(x)}`,
        reveal: (x) => `You chose ${x}. The answer is 6.`,
        why: 'Each cassette exon doubles the count: 2⁶ = 64.',
      }),
      sort('Sort these features.', ['Exon', 'Intron'], [
        ['Kept in the mature mRNA', 0],
        ['Can carry the start codon', 0],
        ['Can be skipped to make a new isoform', 0],
        ['Removed as a lariat', 1],
        ['Starts with GU at its 5′ end', 1],
        ['Holds the branch-point adenine', 1],
      ], 'Exons are joined; introns are cut out as lariats.'),
    ],
  },
];
