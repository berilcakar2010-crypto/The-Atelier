import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Barbed-end growth (subunits/s) at actin concentration C (μM). */
export const actinRate = (C: number) => 11.6 * C - 1.4;
/** Mean growth (μm) before catastrophe at 1.5 μm/min for catastrophe frequency f (per min). */
export const growLength = (f: number) => 1.5 / f;
/** Kinesin speed (μm/s) at ATP concentration (μM), V_max 0.8 μm/s, K_m 50 μM. */
export const kinesinSpeed = (atp: number) => (0.8 * atp) / (50 + atp);
/** Receptor occupancy at ligand L (nM) for K_d = 2 nM. */
export const occupancy = (L: number) => L / (2 + L);
/** cAMP concentration (μM) from n thousand molecules in a 1 pL cell. */
export const campConc = (n: number) => ((n * 1000) / (6.022e23 * 1e-12)) * 1e6;
/** Fold rise in signal from 10 % to 90 % response for Hill coefficient n. */
export const hillRatio = (n: number) => 81 ** (1 / n);
/** Years for 30 doublings at a doubling time of d days. */
export const detectYears = (d: number) => (30 * d) / 365.25;
/** Percentage of an exponentially growing population in a final phase of t h (24 h cycle). */
export const mitoticFraction = (t: number) => 100 * (2 ** (t / 24) - 1);
/** Diameter (μm) of each of two equal daughters of a sphere of diameter D (μm). */
export const daughterDiam = (D: number) => D / 2 ** (1 / 3);
/** Percentage of cells visibly apoptotic for a death rate d (% per day) and 1 h duration. */
export const apoptoticShare = (d: number) => d / 24;

export const CBIO_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'cbio-u4-4-1',
    title: 'Feed a Filament',
    intro: 'A barbed end grows at 11.6 C − 1.4 subunits per second, with C in μM.',
    rounds: [
      dial({
        prompt: r`Slide the actin concentration until the end grows by **50 subunits per second**.`,
        label: 'C', unit: 'μM', range: [0, 10], step: 0.001, start: 2,
        value: actinRate, target: 50, tol: 0.1,
        readout: (x) => `rate = ${actinRate(x).toFixed(2)} /s`,
        reveal: (x) => `You chose ${x.toFixed(3)} μM. The answer is about 4.43 μM.`,
        why: 'Growth rises linearly with free actin above the critical concentration.',
      }),
      sort('Sort these structures by the filament that builds them.', ['Actin filaments', 'Microtubules'], [
        ['Microvilli', 0],
        ['Lamellipodia of crawling cells', 0],
        ['The contractile ring', 0],
        ['The mitotic spindle', 1],
        ['The axoneme of a cilium', 1],
        ['Tracks for kinesin', 1],
      ], 'Actin shapes the cortex and protrusions; microtubules organise long-range transport and the spindle.'),
    ],
  },
  {
    id: 'cbio-u4-4-2',
    title: 'Tame the Catastrophes',
    intro: 'A plus end grows at 1.5 μm/min and travels v₊/f_cat before a catastrophe.',
    rounds: [
      dial({
        prompt: r`Slide the catastrophe frequency until microtubules grow **5.00 μm** on average.`,
        label: 'f_cat', unit: 'per min', range: [0.05, 2], step: 0.001, start: 0.6,
        value: growLength, target: 5, tol: 0.05,
        readout: (x) => `length = ${growLength(x).toFixed(3)} μm`,
        reveal: (x) => `You chose ${x.toFixed(3)} per minute. The answer is 0.3.`,
        why: 'Fewer catastrophes let ends grow longer between collapses.',
      }),
      order('With v₊ = 1.5 and v₋ = 15 μm/min, order these from fastest net shrinkage to fastest net growth.', [
        'f_cat = 1.0, f_res = 0.5 per min',
        'f_cat = 0.6, f_res = 1 per min',
        'f_cat = 0.3, f_res = 1 per min',
        'f_cat = 0.1, f_res = 1 per min',
        'f_cat = 0.05, f_res = 2 per min',
      ], 'Net drift is (v₊f_res − v₋f_cat)/(f_cat + f_res).'),
    ],
  },
  {
    id: 'cbio-u4-4-3',
    title: 'Fuel a Motor',
    intro: 'Kinesin moves at v = 0.8[ATP]/(50 + [ATP]) μm/s, with ATP in μM.',
    rounds: [
      dial({
        prompt: r`Slide the ATP concentration until kinesin moves at **0.500 μm/s**.`,
        label: '[ATP]', unit: 'μM', range: [0, 500], step: 0.01, start: 50,
        value: kinesinSpeed, target: 0.5, tol: 0.002,
        readout: (x) => `v = ${kinesinSpeed(x).toFixed(4)} μm/s`,
        reveal: (x) => `You chose ${x.toFixed(2)} μM. The answer is about 83.3 μM.`,
        why: 'The stepping rate saturates like an enzyme’s.',
      }),
      match('Match each motor to its track and direction.', [
        ['Kinesin-1', 'Microtubules, towards the plus end'],
        ['Cytoplasmic dynein', 'Microtubules, towards the minus end'],
        ['Myosin II', 'Actin, contracting muscle and the contractile ring'],
        ['Myosin V', 'Actin, carrying cargo along cables'],
      ], 'Motors are specific to their filament and direction.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cbio-u5-5-1',
    title: 'Occupy the Receptors',
    intro: 'A receptor with K_d = 2 nM is occupied θ = L/(K_d + L).',
    rounds: [
      dial({
        prompt: r`Slide the ligand concentration until **80 %** of receptors are bound.`,
        label: 'L', unit: 'nM', range: [0, 30], step: 0.01, start: 2,
        value: occupancy, target: 0.8, tol: 0.002,
        readout: (x) => `θ = ${occupancy(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} nM. The answer is 8 nM.`,
        why: 'θ = 0.8 needs L = 4K_d.',
      }),
      sort('Sort these signals by where their receptors sit.', ['Cell surface', 'Inside the cell'], [
        ['A peptide hormone', 0],
        ['A neurotransmitter opening a channel', 0],
        ['A growth factor activating a tyrosine kinase', 0],
        ['A steroid hormone', 1],
        ['Thyroid hormone', 1],
        ['Nitric oxide gas', 1],
      ], 'Hydrophilic signals bind surface receptors; small hydrophobic ones enter the cell.'),
    ],
  },
  {
    id: 'cbio-u5-5-2',
    title: 'Fill a Cell with cAMP',
    intro: 'A cell holds 1 pL. Each thousand cAMP molecules adds about 1.66 nM.',
    rounds: [
      dial({
        prompt: r`Slide the number of molecules (in thousands) until cAMP reaches **1.000 μM**.`,
        label: 'cAMP', unit: 'thousand', range: [0, 2000], step: 0.1, start: 100,
        value: campConc, target: 1, tol: 0.005,
        readout: (x) => `[cAMP] = ${campConc(x).toFixed(4)} μM`,
        reveal: (x) => `You chose ${x.toFixed(1)} thousand. The answer is about 602 thousand.`,
        why: 'n = c N_A V: a micromolar in a picolitre is about 6 × 10⁵ molecules.',
      }),
      order('Put the steps of a GPCR–cAMP pathway in order.', [
        'The ligand binds the receptor',
        'The receptor makes the G protein swap GDP for GTP',
        'Gα-GTP activates adenylyl cyclase',
        'Adenylyl cyclase makes cAMP',
        'cAMP activates protein kinase A',
        'Phosphodiesterase breaks cAMP down',
      ], 'Each step activates the next, and breakdown ends the signal.'),
    ],
  },
  {
    id: 'cbio-u5-5-3',
    title: 'Sharpen a Switch',
    intro: 'A Hill response with coefficient n goes from 10 % to 90 % over an 81^(1/n)-fold rise in signal.',
    rounds: [
      dial({
        prompt: r`Slide the Hill coefficient until that rise is **5-fold**.`,
        label: 'n', range: [0.5, 6], step: 0.001, start: 1,
        value: hillRatio, target: 5, tol: 0.02,
        readout: (x) => `L₉₀/L₁₀ = ${hillRatio(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is about 2.73.`,
        why: 'n = ln 81/ln 5: steeper switches need higher n.',
      }),
      order('Order these responses from most graded to most switch-like.', [
        'Hill coefficient 0.5',
        'Hill coefficient 1',
        'Hill coefficient 2',
        'Hill coefficient 4',
        'Hill coefficient 8',
      ], 'The 10–90 % range shrinks as 81^(1/n).'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cbio-u6-6-1',
    title: 'Time the Mitosis',
    intro: 'In a growing culture with a 24 h cycle, the share of cells in a final phase of t hours is 2^(t/24) − 1.',
    rounds: [
      dial({
        prompt: r`Slide the length of M phase until **5.00 %** of cells are in mitosis.`,
        label: 't_M', unit: 'h', range: [0, 6], step: 0.001, start: 1.2,
        value: mitoticFraction, target: 5, tol: 0.02,
        readout: (x) => `mitotic index = ${mitoticFraction(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)} h. The answer is about 1.69 h.`,
        why: 'Young cells outnumber old ones, so the simple 1.2 h estimate is too short.',
      }),
      order('Put the phases of the cell cycle in order, starting after division.', ['G₁', 'S', 'G₂', 'Mitosis', 'Cytokinesis'], 'Growth, copying, preparation, then division.'),
    ],
  },
  {
    id: 'cbio-u6-6-2',
    title: 'Halve a Cell',
    intro: 'A sphere of diameter D divides into two equal spheres of diameter D/2^(1/3).',
    rounds: [
      dial({
        prompt: r`Slide the parent’s diameter until each daughter is **10.00 μm** across.`,
        label: 'D', unit: 'μm', range: [5, 30], step: 0.001, start: 10,
        value: daughterDiam, target: 10, tol: 0.01,
        readout: (x) => `daughter = ${daughterDiam(x).toFixed(3)} μm`,
        reveal: (x) => `You chose ${x.toFixed(3)} μm. The answer is about 12.6 μm.`,
        why: 'Halving the volume shrinks the diameter only by 2^(1/3).',
      }),
      order('Put the stages of mitosis in order.', ['Prophase', 'Prometaphase', 'Metaphase', 'Anaphase', 'Telophase'], 'Condense, attach, align, separate, re-form nuclei.'),
    ],
  },
  {
    id: 'cbio-u6-6-3',
    title: 'Spot the Dying',
    intro: 'Each apoptotic cell is visible for about 1 hour, so the share seen at once is the daily death rate ÷ 24.',
    rounds: [
      dial({
        prompt: r`Slide the death rate until **0.100 %** of cells look apoptotic at any moment.`,
        label: 'deaths', unit: '% per day', range: [0, 10], step: 0.01, start: 1,
        value: apoptoticShare, target: 0.1, tol: 0.002,
        readout: (x) => `visible = ${apoptoticShare(x).toFixed(4)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} % per day. The answer is 2.4 % per day.`,
        why: 'Quick clearance hides even fast turnover.',
      }),
      sort('Sort these features of cell death.', ['Apoptosis', 'Necrosis'], [
        ['The cell shrinks and its chromatin condenses', 0],
        ['DNA is cut into a regular ladder', 0],
        ['Fragments are engulfed by neighbours', 0],
        ['The cell swells', 1],
        ['The plasma membrane bursts', 1],
        ['Spilled contents provoke inflammation', 1],
      ], 'Apoptosis is orderly; necrosis is accidental.'),
    ],
  },
  {
    id: 'cbio-u6-6-4',
    title: 'Count the Doublings',
    intro: 'Thirty doublings take one cell to the 10⁹ cells of a tumour that can first be found.',
    rounds: [
      dial({
        prompt: r`Slide the doubling time until those 30 doublings take **5 years**.`,
        label: 'doubling time', unit: 'days', range: [10, 200], step: 0.01, start: 100,
        value: detectYears, target: 5, tol: 0.02,
        readout: (x) => `${detectYears(x).toFixed(2)} years to 10⁹ cells`,
        reveal: (x) => `You chose ${x.toFixed(2)} days. The answer is about 60.88 days.`,
        why: '30d/365.25 = 5 gives d = 60.9 days: even a tumour that doubles every two months spends five years below the size at which anything can be seen.',
      }),
      sort('Sort these changes by the kind of gene they affect.', ['Oncogene (a gain of function)', 'Tumour suppressor (a loss of function)'], [
        ['A Ras protein locked in its GTP-bound form', 0],
        ['A growth factor receptor that signals without its ligand', 0],
        ['Extra copies of a cyclin gene', 0],
        ['Rb no longer holding E2F back', 1],
        ['p53 unable to arrest the cycle after DNA damage', 1],
        ['A mismatch repair gene silenced in both copies', 1],
      ], 'One altered allele is enough to gain an activity, but a brake is only gone once both copies are lost.'),
    ],
  },
];
