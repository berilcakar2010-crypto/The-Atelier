import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Distinct 9-residue peptides in a protein of L residues. */
export const nineMers = (L: number) => L - 8;
/** Cells after d divisions from a clone of 100. */
export const expandedCells = (d: number) => 100 * 2 ** d;
/** Titre remaining after t days from 5120, with a 21-day antibody half-life. */
export const titreAfter = (t: number) => 5120 * 0.5 ** (t / 21);
/** Effective reproduction number at coverage c % with a 90 % efficacious vaccine, R0 = 5. */
export const effectiveR = (c: number) => 5 * (1 - (0.9 * c) / 100);
/** Receptors cross-linked on a mast cell carrying 5e5, at a percentage p. */
export const crossLinked = (p: number) => (5e5 * p) / 100;
/** Thymocytes exported daily (count) from 5e7 produced, at an export percentage p. */
export const exported = (p: number) => (5e7 * p) / 100;
/** Percentage chance at least one of n full siblings is HLA-identical. */
export const siblingMatch = (n: number) => 100 * (1 - 0.75 ** n);

export const IMM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'imm-u4-4-1',
    title: 'Load the Groove',
    intro: 'A class I groove takes a peptide of a fixed length, so the number of candidates a protein offers is set by its length alone.',
    rounds: [
      dial({
        prompt: r`A class I groove holds a 9-residue peptide. Slide the protein length until it offers **292 distinct 9-mers**.`,
        label: 'protein length', unit: 'residues', range: [50, 1000], step: 1, start: 500,
        value: nineMers, target: 292, tol: 2,
        readout: (x) => `${nineMers(x)} distinct 9-mers`,
        reveal: (x) => `You chose ${x} residues. The answer is 300.`,
        why: 'L − 9 + 1 = 292 gives L = 300. Only about one in two hundred of those binds a given allele, so a 300-residue protein typically yields one or two presented peptides per class I allele, which is why being heterozygous at three loci matters.',
      }),
      sort('Sort these statements by which class of MHC they describe.', ['MHC class I', 'MHC class II'], [
        ['Present on essentially every nucleated cell', 0],
        ['Loaded in the endoplasmic reticulum with peptides pumped in by TAP', 0],
        ['Read by CD8 T cells', 0],
        ['Restricted to dendritic cells, macrophages and B cells', 1],
        ['Loaded in an endosome with material taken up from outside', 1],
        ['Read by CD4 T cells', 1],
      ], 'Class I reports what the cell is making and class II reports what it has swallowed, which is why one is universal surveillance and the other is restricted to professional presenters.'),
    ],
  },
  {
    id: 'imm-u4-4-2',
    title: 'Expand the Clone',
    intro: 'Clonal expansion is exponential, so a ten-thousand-fold response is only a couple of dozen divisions.',
    rounds: [
      dial({
        prompt: r`A clone starts at 100 cells. Slide the number of divisions until it reaches **one million cells**.`,
        label: 'divisions', range: [0, 30], step: 0.01, start: 5,
        value: expandedCells, target: 1e6, tol: 20000,
        readout: (x) => `${Math.round(expandedCells(x)).toLocaleString('en-GB')} cells`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is about 13.29.`,
        why: '100 × 2^d = 10⁶ gives d = log₂(10⁴) = 13.29. At one division every eight hours that is four and a half days, which is most of the lag before a primary response is measurable.',
      }),
      order('Put the stages from a naive T cell to a resting memory cell in order.', [
        'A dendritic cell presents peptide on MHC and displays B7',
        'The T cell receives signal 1 from its receptor and signal 2 from CD28',
        'Autocrine interleukin-2 drives repeated division',
        'Effector cells leave the node and act in the tissue',
        'Contraction: 90 to 95 % of the expanded clone dies',
        'The survivors persist as resting memory cells',
      ], 'Both signals must arrive before anything divides, and the contraction at the end is what keeps room in the repertoire for the next infection.'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'imm-u5-5-1',
    title: 'Watch the Titre Fall',
    intro: 'Antibody decays exponentially, so a titre falls by a constant factor in each half-life.',
    rounds: [
      dial({
        prompt: r`A titre peaks at 1:5120 and IgG has a 21-day half-life. Slide the elapsed time until the titre reads **1:160**.`,
        label: 'elapsed time', unit: 'days', range: [0, 200], step: 0.1, start: 30,
        value: titreAfter, target: 160, tol: 2,
        readout: (x) => `titre 1:${titreAfter(x).toFixed(0)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} days. The answer is 105 days.`,
        why: '5120/160 = 32 = 2⁵, so five half-lives, that is 105 days. A titre that keeps going for years is maintained by long-lived plasma cells in the marrow, not by antibody that failed to decay.',
      }),
      match('Match each feature to the response it belongs to.', [
        ['A lag of five to ten days', 'The primary response'],
        ['A lag of one to three days', 'The secondary response'],
        ['Dominated by IgM of modest affinity', 'The early primary response'],
        ['Dominated by matured IgG', 'The secondary response to the same antigen'],
        ['Starts from a few hundred naive cells', 'The first encounter with an antigen'],
      ], 'Everything that makes the second response faster and larger comes from the population left behind by the first: more cells, better cells, already switched.'),
    ],
  },
  {
    id: 'imm-u5-5-2',
    title: 'Reach the Threshold',
    intro: 'An epidemic shrinks once the effective reproduction number falls below one, and coverage is what pushes it there.',
    rounds: [
      dial({
        prompt: r`$R_0$ is 5 and the vaccine is 90 % efficacious. Slide the coverage until the effective reproduction number falls to **1.00**.`,
        label: 'coverage', unit: '%', range: [0, 100], step: 0.1, start: 40,
        value: effectiveR, target: 1, tol: 0.03,
        readout: (x) => `R_eff = ${effectiveR(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} %. The answer is about 88.9 %.`,
        why: '5(1 − 0.9c) = 1 gives c = 0.889. With R₀ = 12 the same vaccine would need (1 − 1/12)/0.9 = 102 % coverage, which is the arithmetic reason a highly transmissible pathogen needs a near-perfect vaccine rather than merely a good one.',
      }),
      sort('Sort these changes by their effect on the effective reproduction number.', ['Lowers it', 'Raises it'], [
        ['Raising vaccination coverage', 0],
        ['A vaccine of higher efficacy at the same coverage', 0],
        ['Recovery leaving a large immune fraction', 0],
        ['A more transmissible variant', 1],
        ['Waning immunity returning people to the susceptible pool', 1],
        ['A longer infectious period', 1],
      ], 'R_eff is R₀ times the susceptible fraction, so anything that shrinks that fraction lowers it and anything that raises transmissibility or duration raises it.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'imm-u6-6-1',
    title: 'Cross-link the Receptors',
    intro: 'A mast cell is preloaded, so triggering it needs only a small fraction of its receptors to be bridged.',
    rounds: [
      dial({
        prompt: r`A mast cell carries $5\times10^5$ IgE receptors. Slide the percentage cross-linked until **5000 receptors** are engaged.`,
        label: 'receptors cross-linked', unit: '%', range: [0, 5], step: 0.01, start: 3,
        value: crossLinked, target: 5000, tol: 50,
        readout: (x) => `${Math.round(crossLinked(x)).toLocaleString('en-GB')} receptors engaged`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 1.00 %.`,
        why: '5 × 10⁵ × 0.01 = 5000. One per cent is enough because nothing has to be synthesised: 500 granules of about 1.5 pg of histamine each are already loaded, which is why the reaction is measured in seconds.',
      }),
      match('Match each hypersensitivity type to its mechanism.', [
        ['Type I', 'IgE on mast cells, cross-linked within minutes'],
        ['Type II', 'Antibody against an antigen fixed on a cell surface'],
        ['Type III', 'Soluble immune complexes depositing in vessels and glomeruli'],
        ['Type IV', 'T cells recruited to the site over 24 to 72 hours'],
      ], 'The scheme sorts by mechanism, not by severity: each type can be trivial or dangerous depending on dose and site. This is mechanism, not advice for any individual.'),
    ],
  },
  {
    id: 'imm-u6-6-2',
    title: 'Delete in the Thymus',
    intro: 'Central tolerance is a filter with a very low pass rate, and the arithmetic shows how low.',
    rounds: [
      dial({
        prompt: r`The thymus produces $5\times10^7$ thymocytes a day. Slide the export fraction until **one million** leave each day.`,
        label: 'exported', unit: '%', range: [0.5, 10], step: 0.01, start: 6,
        value: exported, target: 1e6, tol: 20000,
        readout: (x) => `${Math.round(exported(x)).toLocaleString('en-GB')} cells exported per day`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 2.00 %.`,
        why: '5 × 10⁷ × 0.02 = 10⁶. The other 49 million die, most of them because their receptor binds no self MHC at all and the rest because it binds self peptide too well: only the narrow middle band is useful.',
      }),
      sort('Sort these mechanisms by where tolerance is imposed.', ['Central tolerance', 'Peripheral tolerance'], [
        ['Negative selection of thymocytes against self peptides in the thymus', 0],
        ['Receptor editing of a self-reactive B cell in the marrow', 0],
        ['Deletion of developing lymphocytes before they ever circulate', 0],
        ['Anergy after signal 1 without costimulation', 1],
        ['Suppression by regulatory T cells in a tissue', 1],
        ['Ignorance of an antigen sequestered behind a barrier', 1],
      ], 'Central tolerance removes most self-reactive cells during development; peripheral tolerance exists because that filter is not perfect and some self antigens are never presented in the thymus.'),
    ],
  },
  {
    id: 'imm-u6-6-3',
    title: 'Find a Donor',
    intro: 'Each parent passes one of two haplotypes, so a sibling match is a quarter and the search compounds.',
    rounds: [
      dial({
        prompt: r`A full sibling is HLA-identical with probability $\tfrac14$. Slide the number of siblings until the chance of at least one match reaches **68.4 %**.`,
        label: 'full siblings', range: [0, 20], step: 1, start: 1,
        value: siblingMatch, target: 68.4, tol: 1,
        readout: (x) => `${siblingMatch(x).toFixed(1)} % chance of a match`,
        reveal: (x) => `You chose ${x}. The answer is 4.`,
        why: '1 − 0.75⁴ = 0.684. Reaching 95 % needs eleven siblings, which is why unrelated-donor registries exist at all: for most people no family match will be found.',
      }),
      order('Put the forms of graft rejection in order of how quickly they occur.', [
        'Hyperacute rejection within minutes, from preformed antibody',
        'Acute rejection over days to weeks, driven by recipient T cells',
        'Chronic rejection over months and years, as vascular remodelling',
      ], 'These are three different mechanisms rather than one process at three speeds, which is why preventing one does not prevent the others. This is mechanism, not advice for any individual.'),
    ],
  },
];
