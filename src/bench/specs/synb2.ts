import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, sort } from './helpers';

const r = String.raw;

/** Theoretical mass yield, as a percentage, for n moles of ethanol per mole of glucose. */
export const ethanolYield = (n: number) => (n * 46.07 * 100) / 180.16;
/** Productivity in g/L/h for a titre of 80 g/L reached in t hours. */
export const productivity = (t: number) => 80 / t;
/** Expected escapers among 10^12 cells at an escape frequency of 10^-x. */
export const escapers = (x: number) => 1e12 * 10 ** -x;
/** Percentage of flags that are genuine, for a false-positive rate of f per cent on 2 000 000 orders. */
export const flagPrecision = (f: number) => (495 * 100) / (495 + (2e6 * f) / 100);

export const SYNB_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'synb-u3-3-1',
    title: 'Balance the Carbon',
    intro: 'A yield ceiling is arithmetic. No strain gets past it, and knowing it early saves years.',
    rounds: [
      dial({
        prompt: r`Ethanol is 46.07 g/mol and glucose 180.16 g/mol. Slide the moles of ethanol per mole of glucose until the mass yield reaches **51.14 %**.`,
        label: 'ethanol per glucose', unit: 'mol/mol', range: [0.5, 4], step: 0.001, start: 1,
        value: ethanolYield, target: 51.14, tol: 0.05,
        readout: (x) => `mass yield ${ethanolYield(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 2.000.`,
        why: '2 × 46.07/180.16 = 51.14 %. The missing 48.9 % leaves as CO₂ by stoichiometry, which is why routes that fix that carbon back in — rather than better fermenters — are where the remaining yield is.',
      }),
      sort('Sort these questions by whether a stoichiometric model alone can answer them.', ['It can answer this', 'It cannot'], [
        ['The maximum yield of product per mole of substrate', 0],
        ['Which single gene deletions make growth impossible', 0],
        ['Whether a proposed pathway balances its carbon, nitrogen and redox', 0],
        ['How fast the pathway will actually run', 1],
        ['Which enzyme holds most of the control over the flux', 1],
        ['What the product concentration will be after 48 hours', 1],
      ], 'Stoichiometry fixes what is possible and says nothing about what is fast: everything on the right needs rate constants the matrix does not contain.'),
    ],
  },
  {
    id: 'synb-u3-3-2',
    title: 'Cost the Batch',
    intro: 'Yield, titre and productivity are three different questions, and a process is only ever good at two of them.',
    rounds: [
      dial({
        prompt: r`A fermentation reaches a titre of 80 g/L. Slide the fermentation time until the productivity falls to **1.667 g/L/h**.`,
        label: 'fermentation time', unit: 'h', range: [10, 200], step: 0.01, start: 100,
        value: productivity, target: 1.6667, tol: 0.005,
        readout: (x) => `${productivity(x).toFixed(3)} g/L/h`,
        reveal: (x) => `You chose ${x.toFixed(2)} h. The answer is 48.00 h.`,
        why: '80/48 = 1.667 g/L/h. Add the 12-hour turnaround and the vessel gives 133 batches a year, so six hours saved on cleaning is worth exactly as much as six hours saved on the fermentation.',
      }),
      match('Match each process figure to the cost it governs.', [
        ['Yield, in g product per g substrate', 'The raw-material bill, which dominates for a bulk chemical'],
        ['Titre, in g per litre', 'The cost of separating product from broth, which dominates for a high-value molecule'],
        ['Productivity, in g per litre per hour', 'The capital charge, through how long a vessel is occupied'],
        ['Turnaround time between batches', 'The number of batches a vessel gives in a year'],
        ['Oxygen transfer at scale', 'Whether a strain selected in a flask performs in a tank'],
      ], 'Each figure answers a different question about money, which is why improving one at the expense of another is so often a step backwards.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'synb-u4-4-1',
    title: 'Contain the Strain',
    intro: 'An escape frequency is only meaningful once it is multiplied by the number of cells you intend to grow.',
    rounds: [
      dial({
        prompt: r`A culture holds $10^{12}$ cells. Slide the escape frequency exponent until the expected number of escapers per generation reaches **10 000**.`,
        label: 'escape frequency exponent', range: [4, 14], step: 0.001, start: 6,
        value: escapers, target: 10000, tol: 10,
        readout: (x) => `about ${escapers(x).toExponential(2)} escapers`,
        reveal: (x) => `You chose 10⁻${x.toFixed(3)}. The answer is 10⁻⁸.`,
        why: '10¹² × 10⁻⁸ = 10⁴. To expect fewer than one you need 10⁻¹², and no single mechanism reaches that — which is the whole argument for layering two at 10⁻⁸ to get 10⁻¹⁶.',
      }),
      sort('Sort these containment measures by whether they are physical or biological.', ['Physical containment', 'Biological containment'], [
        ['A sealed vessel at negative pressure', 0],
        ['HEPA filtration of the exhaust air', 0],
        ['Chemical inactivation of the waste stream before disposal', 0],
        ['A requirement for a non-natural amino acid', 1],
        ['A toxin released when an inducer is withdrawn', 1],
        ['Deletion of a biosynthetic gene the environment cannot supply', 1],
      ], 'Physical measures fail when equipment or procedure fails; biological ones fail by mutation, at a rate you can measure — which is why a design uses both.'),
    ],
  },
  {
    id: 'synb-u4-4-2',
    title: 'Screen the Orders',
    intro: 'A screen is judged by what a flag means, and that depends on the base rate far more than on the sensitivity.',
    rounds: [
      dial({
        prompt: r`A screen catches 495 of 500 genuine hits among 2 000 000 orders. Slide the false-positive rate until the share of flags that are genuine falls to **19.84 %**.`,
        label: 'false-positive rate', unit: '%', range: [0.001, 1], step: 0.0001, start: 0.5,
        value: flagPrecision, target: 19.84, tol: 0.02,
        readout: (x) => `${flagPrecision(x).toFixed(2)} % of flags are genuine`,
        reveal: (x) => `You chose ${x.toFixed(4)} %. The answer is 0.1000 %.`,
        why: '495/(495 + 2000) = 19.84 %. Cut the rate tenfold to 0.01 % and precision rises to 71.2 %; raising sensitivity from 99 % to 100 % instead would recover five hits and change nothing about the reviewer’s workload.',
      }),
      match('Match each governance term to what it means in practice.', [
        ['Dual use', 'The same technique serves a benign and a harmful purpose and cannot be separated at the level of the science'],
        ['Sequence screening', 'Comparing synthesis orders against a watch list before anything is made'],
        ['Precision of a screen', 'The share of flagged items that turn out to be genuine'],
        ['Institutional review', 'A board deciding what may be built, under a stated quorum and majority'],
        ['Responsible design', 'Containment and screening written into the specification rather than added afterwards'],
      ], 'None of these is a statement of values: each names a specific place where a decision gets made and a number gets chosen.'),
    ],
  },
];
