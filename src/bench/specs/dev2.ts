import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Hours to lay down N somites with a 90-minute clock. */
export const somiteTime = (N: number) => (N * 90) / 60;
/** Percentage of the source Shh concentration left x μm away, with λ = 80 μm. */
export const shhLeft = (x: number) => 100 * Math.exp(-x / 80);
/** A window of d days as a percentage of the 266-day embryonic period. */
export const windowShare = (d: number) => (100 * d) / 266;
/** Growth of a stem-cell pool over 50 divisions with self-renewal probability p. */
export const poolGrowth = (p: number) => (2 * p) ** 50;
/** Percentage of cells receiving all four reprogramming factors at per-factor probability p. */
export const allFour = (p: number) => 100 * p ** 4;
/** Combinations of n genes each on or off. */
export const hoxCombos = (n: number) => 2 ** n;
/** Growth factor of a part when the body doubles, at allometric exponent a. */
export const doubleBody = (a: number) => 2 ** a;

export const DEV_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'dev-u4-4-1',
    title: 'Set the Clock',
    intro: 'Somites appear one pair per tick of a 90-minute segmentation clock.',
    rounds: [
      dial({
        prompt: r`Slide the number of somites until segmentation takes **72 hours**.`,
        label: 'somites', range: [10, 100], step: 1, start: 30,
        value: somiteTime, target: 72, tol: 0.2,
        readout: (x) => `${somiteTime(x).toFixed(1)} h`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 48 somites.`,
        why: '72 h is 4320 minutes, and at 90 minutes a somite that is 48 of them: the clock period fixes how long a body plan takes to lay down.',
      }),
      order('Put these embryos in order of how long segmentation takes, shortest first.', [
        '30 somites with a 30-minute clock',
        '50 somites with a 60-minute clock',
        '65 somites with a 90-minute clock',
        '45 somites with a 150-minute clock',
        '60 somites with a 180-minute clock',
      ], 'Total time is number times period: 15, 50, 97.5, 112.5 and 180 hours, so a slow clock costs more than a long body.'),
    ],
  },
  {
    id: 'dev-u4-4-2',
    title: 'Read the Shh',
    intro: 'Sonic hedgehog falls from the posterior margin of a limb bud with a length scale of 80 μm.',
    rounds: [
      dial({
        prompt: r`Slide the distance from the polarizing region until only **2 %** of the source concentration is left.`,
        label: 'distance', unit: 'μm', range: [50, 500], step: 0.01, start: 100,
        value: shhLeft, target: 2, tol: 0.05,
        readout: (x) => `${shhLeft(x).toFixed(2)} % of the source`,
        reveal: (x) => `You chose ${x.toFixed(1)} μm. The answer is about 313 μm.`,
        why: '80 ln50 ≈ 313 μm, about four digit-widths across the bud: the far digits see almost none of the signal.',
      }),
      match('Match each limb signalling centre to what it controls.', [
        ['Apical ectodermal ridge', 'Outgrowth from shoulder to fingertip'],
        ['Zone of polarizing activity', 'Order of the digits from thumb to little finger'],
        ['Dorsal ectoderm', 'Back of the hand against palm'],
        ['Progress zone', 'The dividing mesoderm just under the tip'],
        ['A grafted second polarizing region', 'A mirror-image double set of digits'],
      ], 'Each axis has its own centre, which is why removing one truncates the limb while removing another scrambles the digits.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'dev-u4-4-3',
    title: 'Time the Window',
    intro: 'A 266-day embryonic period holds every critical window, and each one is a small share of it.',
    rounds: [
      dial({
        prompt: r`Slide the length of a critical window until it covers **5 %** of the 266-day embryonic period.`,
        label: 'window', unit: 'days', range: [1, 60], step: 0.01, start: 30,
        value: windowShare, target: 5, tol: 0.05,
        readout: (x) => `${windowShare(x).toFixed(2)} % of development`,
        reveal: (x) => `You chose ${x.toFixed(2)} days. The answer is about 13.3 days.`,
        why: '0.05 × 266 = 13.3 days, about the span from day 21 to day 35, which is long enough to change the heart or the neural tube completely.',
      }),
      sort('Sort these by the period of pregnancy they belong to.', ['Embryonic period (weeks 3–8)', 'Fetal period (week 9 onwards)'], [
        ['Organogenesis lays down the body plan', 0],
        ['The neural tube closes, by about day 28', 0],
        ['The heart tube forms and begins to beat', 0],
        ['Most of the gain in body mass', 1],
        ['The lungs mature enough to breathe air', 1],
        ['The brain builds and myelinates its connections', 1],
      ], 'Structures are built in weeks three to eight and then mostly grow, which is why the sensitive windows for major defects are all early and short.'),
    ],
  },
  {
    id: 'dev-u5-5-1',
    title: 'Hold the Pool',
    intro: 'Each daughter of a stem-cell division stays a stem cell with probability p, so the pool grows as (2p)ⁿ.',
    rounds: [
      dial({
        prompt: r`Slide the self-renewal probability until the pool grows **fourfold** over 50 divisions.`,
        label: 'p', range: [0.4, 0.6], step: 0.0001, start: 0.5,
        value: poolGrowth, target: 4, tol: 0.1,
        readout: (x) => `pool × ${poolGrowth(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.5141.`,
        why: '(2p)⁵⁰ = 4 needs 2p = 4^(1/50) ≈ 1.028, so p ≈ 0.514: a bias of just over one per cent quadruples the pool.',
      }),
      sort('Sort these divisions by what they do to the stem-cell pool.', ['Keeps the pool the same size', 'Changes the pool size'], [
        ['One stem cell and one differentiating daughter', 0],
        ['Two stem cells in one clone, none in another', 0],
        ['Self-renewal probability of exactly one half', 0],
        ['Both daughters stay stem cells, every time', 1],
        ['Both daughters differentiate, every time', 1],
        ['A self-renewal probability of 0.6 throughout the tissue', 1],
      ], 'The pool is steady when each division replaces exactly one stem cell on average, however unevenly individual clones fare.'),
    ],
  },
  {
    id: 'dev-u5-5-2',
    title: 'Deliver Four Factors',
    intro: 'A cell reprograms only if it receives all four factors, each arriving independently with probability p.',
    rounds: [
      dial({
        prompt: r`Slide the per-factor delivery probability until **10 %** of cells receive all four.`,
        label: 'p', range: [0.1, 1], step: 0.0001, start: 0.3,
        value: allFour, target: 10, tol: 0.1,
        readout: (x) => `${allFour(x).toFixed(2)} % get all four`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 0.5623.`,
        why: 'p⁴ = 0.1 needs p = 0.1^(1/4) ≈ 0.562, so even a coin-flip delivery rate per factor leaves most cells short of the full set.',
      }),
      order('Put these reprogramming experiments in order of the colonies they yield, fewest first.', [
        '100 000 cells at 0.01 % efficiency',
        '500 000 cells at 0.01 % efficiency',
        '1 000 000 cells at 0.01 % efficiency',
        '1 000 000 cells at 0.05 % efficiency',
        '2 000 000 cells at 0.1 % efficiency',
      ], 'Colonies are cells times efficiency: 10, 50, 100, 500 and 2000, so a better method beats a bigger dish.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'dev-u6-6-1',
    title: 'Count the Hox Codes',
    intro: 'A cluster of n Hox genes, each on or off, allows 2ⁿ combinations of identity.',
    rounds: [
      dial({
        prompt: r`Slide the number of Hox genes until the cluster allows **4096** combinations.`,
        label: 'Hox genes', range: [1, 20], step: 1, start: 8,
        value: hoxCombos, target: 4096, tol: 10,
        readout: (x) => `${hoxCombos(x).toFixed(0)} combinations`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 12 genes.`,
        why: '2¹² = 4096, already far more identities than any animal uses, which is why only an ordered subset is ever expressed.',
      }),
      sort('Sort these by whether they are shared across animals or differ between them.', ['Shared across animals', 'Differs between animals'], [
        ['The homeodomain sequence of Hox proteins', 0],
        ['Pax6 switching on eye development', 0],
        ['Colinearity of a Hox cluster', 0],
        ['The number of Hox clusters', 1],
        ['Where along the body each Hox gene is expressed', 1],
        ['The enhancers that drive toolkit genes', 1],
      ], 'The toolkit proteins are almost interchangeable between phyla; what evolves is the regulatory sequence that decides where they act.'),
    ],
  },
  {
    id: 'dev-u6-6-2',
    title: 'Scale a Body Part',
    intro: 'A part scales with the body as y = bx^a, so doubling the body multiplies the part by 2^a.',
    rounds: [
      dial({
        prompt: r`Slide the allometric exponent until a doubling of body size makes the part **three times** larger.`,
        label: 'exponent a', range: [0.5, 3], step: 0.0001, start: 1,
        value: doubleBody, target: 3, tol: 0.02,
        readout: (x) => `part × ${doubleBody(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is about 1.585.`,
        why: '2^a = 3 gives a = log₂3 ≈ 1.585: positive allometry, the pattern behind antlers, horns and claws that grow out of proportion.',
      }),
      order('Put these exponents in order of how much the part grows when the body grows 50 %, least first.', [
        'a = 0.5',
        'a = 0.75',
        'a = 1',
        'a = 1.5',
        'a = 2',
      ], 'The factor is 1.5^a: 1.22, 1.36, 1.50, 1.84 and 2.25, so an exponent of one is the line between a part that lags and one that outpaces the body.'),
    ],
  },
];
