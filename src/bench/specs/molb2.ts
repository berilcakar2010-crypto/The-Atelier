import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Percentage of random n-codon stretches without a stop codon. */
export const noStop = (n: number) => 100 * (61 / 64) ** n;
/** Percentage of 2000-residue proteins made error-free at e errors per 10⁴ residues. */
export const errorFree = (e: number) => 100 * (1 - e * 1e-4) ** 2000;
/** Fold repression 1 + [R]/K_d for n repressors in 1 fL with K_d = 0.01 nM. */
export const foldRep = (n: number) => 1 + (n / (6.022e23 * 1e-15)) * 1e9 / 0.01;
/** Steady state k/γ of a stable protein at 20 per min in cells doubling every 30 min. */
export const SS30 = (20 * 30) / Math.LN2;
/** Steady state of a negatively autoregulated gene, P(1 + P/K) = SS30. */
export const autoSS = (K: number) => (-K + Math.sqrt(K * K + 4 * K * SS30)) / 2;
/** Percentage of methylation kept after 200 divisions at fidelity p %. */
export const retained = (p: number) => 100 * (p / 100) ** 200;
/** Percentage of silencing left after 50 divisions at maintenance fidelity p %. */
export const silencingLeft = (p: number) => 100 * (p / 100) ** 50;
/** Steady-state mRNA for k_m = 2 per hour and a 6-hour half-life. */
export const M_SS = (2 * 6) / Math.LN2;
/** Protein (thousands) at 100 per mRNA per hour for protein half-life t (h). */
export const proteinSS = (t: number) => (100 * M_SS * t) / Math.LN2 / 1000;
/** Cycles of C_t shift per tenfold dilution at efficiency E %. */
export const ctShift = (E: number) => Math.log(10) / Math.log(1 + E / 100);
/** Percentage of bases uncovered at coverage c. */
export const uncovered = (c: number) => 100 * Math.exp(-c);

export const MOLB_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'molb-u5-5-1',
    title: 'Hunt a Reading Frame',
    intro: 'In random sequence each codon is a stop with probability 3/64.',
    rounds: [
      dial({
        prompt: r`Slide the stretch length until only **10 %** of random stretches lack a stop codon.`,
        label: 'codons', range: [0, 200], step: 0.01, start: 10,
        value: noStop, target: 10, tol: 0.05,
        readout: (x) => `no stop: ${noStop(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} codons. The answer is about 48.`,
        why: 'n = ln 0.1/ln(61/64) ≈ 47.96 codons.',
      }),
      sort('Sort these codons.', ['Stop codon', 'Sense codon'], [
        ['UAA', 0],
        ['UAG', 0],
        ['UGA', 0],
        ['AUG', 1],
        ['UGG', 1],
        ['UUU', 1],
      ], 'Three of the 64 codons are stops; AUG also starts most proteins.'),
    ],
  },
  {
    id: 'molb-u5-5-2',
    title: 'Proofread a Protein',
    intro: 'A 2000-residue protein is error-free with probability (1 − ε)²⁰⁰⁰.',
    rounds: [
      dial({
        prompt: r`Slide the error rate until **half** of 2000-residue proteins are error-free.`,
        label: 'ε', unit: 'per 10⁴', range: [0.1, 20], step: 0.001, start: 10,
        value: errorFree, target: 50, tol: 0.2,
        readout: (x) => `error-free: ${errorFree(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)} per 10⁴. The answer is about 3.47.`,
        why: 'ε = 1 − 0.5^(1/2000) ≈ 3.47 × 10⁻⁴.',
      }),
      order('Put the steps of one elongation cycle in order.', [
        'An aminoacyl-tRNA arrives with EF-Tu·GTP',
        'Codon–anticodon pairing is checked',
        'GTP is hydrolysed and EF-Tu leaves',
        'The peptide bond forms',
        'EF-G·GTP moves the ribosome one codon on',
        'The empty tRNA leaves from the E site',
      ], 'Deliver, check, accept, join, move and release.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'molb-u6-6-1',
    title: 'Repress the Operon',
    intro: 'In a 1 fL cell each repressor adds 1.66 nM; the operator’s K_d is 0.01 nM.',
    rounds: [
      dial({
        prompt: r`Slide the repressor copy number until repression is **1000-fold**.`,
        label: 'repressors', range: [0, 50], step: 0.001, start: 20,
        value: foldRep, target: 1000, tol: 2,
        readout: (x) => `fold repression = ${foldRep(x).toFixed(1)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is about 6.0 copies.`,
        why: 'n = 999 × 0.01 nM/1.66 nM ≈ 6.0.',
      }),
      sort('Sort these situations for the lac operon.', ['High expression', 'Low or no expression'], [
        ['Lactose present, no glucose', 0],
        ['No sugars, repressor gene deleted', 0],
        ['Lactose present, no glucose, operator deleted', 0],
        ['Glucose and lactose both present', 1],
        ['Glucose present, no lactose', 1],
        ['Neither sugar present', 1],
      ], 'Full expression needs the repressor off and cAMP–CAP on.'),
    ],
  },
  {
    id: 'molb-u6-6-2',
    title: 'Speed the Response',
    intro: 'A stable protein made at 20 per minute in cells doubling every 30 minutes would reach 866; it represses its own gene.',
    rounds: [
      dial({
        prompt: r`Slide the repression constant K until the autoregulated steady state is **300**.`,
        label: 'K', range: [1, 2000], step: 0.01, start: 1000,
        value: autoSS, target: 300, tol: 1,
        readout: (x) => `P = ${autoSS(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is about 159.`,
        why: 'P(1 + P/K) = 866 with P = 300 gives K = 300/(866/300 − 1) ≈ 159.',
      }),
      order('Cells divide every 60 minutes unless stated. Order these proteins from fastest to slowest response.', [
        'Half-life 5 min',
        'Stable, cells dividing every 15 min',
        'Half-life 30 min',
        'Half-life 3 h',
        'Stable',
      ], 'Response time is ln 2/γ with γ = ln 2/t½ + ln 2/T_d.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'molb-u7-7-1',
    title: 'Keep the Marks',
    intro: 'Each methylated site is copied to the new strand with probability p per division.',
    rounds: [
      dial({
        prompt: r`Slide the maintenance fidelity until **half** the marks survive 200 divisions.`,
        label: 'fidelity', unit: '%', range: [95, 100], step: 0.001, start: 99,
        value: retained, target: 50, tol: 0.5,
        readout: (x) => `kept = ${retained(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)} %. The answer is about 99.654 %.`,
        why: 'p = 0.5^(1/200) ≈ 0.99654.',
      }),
      sort('Sort these chromatin features.', ['Tends to activate', 'Tends to silence'], [
        ['Histone acetylation', 0],
        ['Trimethylated H3 lysine 4', 0],
        ['An unmethylated CpG island at the promoter', 0],
        ['Trimethylated H3 lysine 9', 1],
        ['Trimethylated H3 lysine 27', 1],
        ['A methylated CpG-rich promoter', 1],
      ], 'Acetylation and H3K4me3 mark activity; H3K9me3, H3K27me3 and promoter methylation mark silence.'),
    ],
  },
  {
    id: 'molb-u7-7-2',
    title: 'Set a Protein Level',
    intro: 'm = 17.3 mRNAs, each translated 100 times per hour.',
    rounds: [
      dial({
        prompt: r`Slide the protein half-life until the cell holds **100 000** copies.`,
        label: 't½', unit: 'h', range: [1, 100], step: 0.01, start: 10,
        value: proteinSS, target: 100, tol: 0.2,
        readout: (x) => `p = ${proteinSS(x).toFixed(2)} thousand`,
        reveal: (x) => `You chose ${x.toFixed(2)} h. The answer is about 40 h.`,
        why: 't½ = 10⁵ ln 2/(100 × 17.3) ≈ 40.0 h.',
      }),
      match('Match each regulator to its action.', [
        ['MicroRNA', 'Pairs with 3′ UTR sites to repress'],
        ['Ubiquitin chain', 'Tags a protein for the proteasome'],
        ['Poly(A)-binding protein', 'Protects the tail and aids initiation'],
        ['Phosphorylated eIF2', 'Slows translation initiation globally'],
      ], 'Regulation continues after transcription at every step.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'molb-u8-8-1',
    title: 'Calibrate the qPCR',
    intro: 'C_t falls by log 10/log(1 + E) cycles for each tenfold more template.',
    rounds: [
      dial({
        prompt: r`Slide the efficiency until a tenfold dilution shifts C_t by **3.5 cycles**.`,
        label: 'E', unit: '%', range: [50, 100], step: 0.01, start: 70,
        value: ctShift, target: 3.5, tol: 0.01,
        readout: (x) => `ΔC_t = ${ctShift(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is about 93.1 %.`,
        why: 'E = 10^(1/3.5) − 1 ≈ 0.931.',
      }),
      sort('Sort these for a standard PCR mix.', ['Needed', 'Not needed'], [
        ['A heat-stable DNA polymerase', 0],
        ['Two primers', 0],
        ['dNTPs', 0],
        ['Mg²⁺ ions', 0],
        ['Ribosomes', 1],
        ['DNA ligase', 1],
      ], 'PCR needs template, primers, dNTPs, polymerase and Mg²⁺.'),
    ],
  },
  {
    id: 'molb-u8-8-2',
    title: 'Cover the Genome',
    intro: 'Lander–Waterman: a fraction e^(−c) of bases is left uncovered.',
    rounds: [
      dial({
        prompt: r`Slide the coverage until only **0.1 %** of bases are uncovered.`,
        label: 'c', unit: '×', range: [0, 15], step: 0.001, start: 3,
        value: uncovered, target: 0.1, tol: 0.005,
        readout: (x) => `uncovered = ${uncovered(x).toFixed(4)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)}×. The answer is about 6.91×.`,
        why: 'c = ln 1000 ≈ 6.91.',
      }),
      order('Order these phage λ HindIII fragments from the well downward on a gel.', [
        '23 130 bp',
        '9416 bp',
        '6557 bp',
        '4361 bp',
        '2322 bp',
      ], 'Larger fragments move more slowly and stay nearer the well.'),
    ],
  },
  {
    id: 'molb-u7-7-3',
    title: 'Keep the Mark',
    intro: 'Silencing survives only as well as maintenance methylation copies it at each division.',
    rounds: [
      dial({
        prompt: r`Slide the maintenance fidelity until **10 %** of the silencing is left after 50 divisions.`,
        label: 'fidelity', unit: '%', range: [80, 99.9], step: 0.001, start: 95,
        value: silencingLeft, target: 10, tol: 0.1,
        readout: (x) => `${silencingLeft(x).toFixed(2)} % left`,
        reveal: (x) => `You chose ${x.toFixed(3)} %. The answer is about 95.499 %.`,
        why: 'f⁵⁰ = 0.1 gives f = 0.1^(1/50) ≈ 0.955: half a per cent of extra fidelity is the difference between a mark that survives 50 divisions and one that does not.',
      }),
      sort('Sort these changes by what they do to a gene’s output.', ['Raises it', 'Lowers it'], [
        ['Amplification of the gene to 30 copies', 0],
        ['Loss of a microRNA that targets its mRNA', 0],
        ['A stronger enhancer brought in by a translocation', 0],
        ['Hypermethylation of its CpG island', 1],
        ['Histone deacetylation across its promoter', 1],
        ['Overexpression of a microRNA against its mRNA', 1],
      ], 'Copy number, chromatin state and message stability all set the steady level, so a tumour can change any of them.'),
    ],
  },
];
