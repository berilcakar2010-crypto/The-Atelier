import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Relative standard deviation, in %, of five weighings whose standard deviation is 0.38079 mg at a mean of m mg. */
export const rsdAt = (meanMg: number) => (100 * 0.38078866) / meanMg;
/** The one-sample t statistic for a mean of 99.1 with s = 0.5 measured n times against a true 100.0. */
export const tStat = (n: number) => (0.9 * Math.sqrt(n)) / 0.5;
/** Least-squares slope, in L/mg, of the six-standard calibration when the top standard reads y. */
export const calSlope = (yTop: number) => {
  const xs = [0, 2, 4, 6, 8, 10];
  const ys = [0.02, 0.21, 0.42, 0.60, 0.81, yTop];
  const mx = 5;
  const my = ys.reduce((a, b) => a + b, 0) / 6;
  let sxy = 0;
  for (let i = 0; i < 6; i++) sxy += (xs[i] - mx) * (ys[i] - my);
  return sxy / 70;
};
/** pH of an acetate buffer (pKa 4.76) that is 0.100 M in acid and b M in base. */
export const bufferPh = (b: number) => 4.76 + Math.log10(b / 0.100);
/** pH of a 0.1000 M acetic acid titration (Ka = 1.75e-5) at a fraction f titrated, in the buffer region. */
export const bufferPoint = (pct: number) => -Math.log10(1.75e-5) + Math.log10(pct / (100 - pct));
/** Absorbance of a species with ε = 6130 L mol⁻¹ cm⁻¹ at c × 10⁻⁵ M in a 1.00 cm cell. */
export const absorbance = (cMicro: number) => 6130 * 1.0 * cMicro * 1e-5;
/** Excited-state fraction, ×10⁻⁴, of sodium's 589 nm level at temperature t with a degeneracy ratio of 2. */
export const excitedFrac = (t: number) => {
  const gap = (6.62607015e-34 * 2.99792458e8) / 589e-9;
  return 2 * Math.exp(-gap / (1.380649e-23 * t)) * 1e4;
};

export const ANCH_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'anch-u1-1-1',
    title: 'What a Relative Standard Deviation Hides',
    intro: 'The same absolute scatter is excellent precision on a large sample and useless on a small one.',
    rounds: [
      dial({
        prompt: r`Five weighings scatter with $s = 0.381$ mg, whatever the sample weighs. Slide the sample mass until the **relative** standard deviation falls to **0.243 %**.`,
        label: 'sample mass (mg)', range: [20, 400], step: 0.01, start: 60,
        value: rsdAt, target: 0.24347101, tol: 0.003,
        readout: (x) => `RSD = ${rsdAt(x).toFixed(4)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} mg. The answer is 156.40 mg, the mean of the five weighings in the note.`,
        why: 'A balance contributes a roughly constant absolute uncertainty, so the relative uncertainty is inversely proportional to the sample mass. At 156 mg the scatter is 0.24 %; at 20 mg the same balance gives 1.9 %, which is why gravimetric methods specify a minimum sample mass rather than a precision.',
      }),
      sort('Sort these by whether averaging more replicates reduces the error.', ['Averaging helps', 'Averaging does not help'], [
        ['Reading the last digit of a balance display', 0],
        ['Random variation in pipette delivery', 0],
        ['Temperature fluctuation during a measurement', 0],
        ['A balance whose zero is set 0.5 mg high', 1],
        ['A volumetric flask calibrated at the wrong temperature', 1],
        ['An impurity in the primary standard', 1],
      ], 'Random error has independent deviations that partly cancel, so the mean of n measurements is √n times more precise. A systematic error shifts every measurement the same way, so there is nothing to cancel: a thousand replicates on a biased balance give a very precise wrong answer. Only external comparison — a certified material, a recovery, a second method — finds the second kind.'),
    ],
  },
  {
    id: 'anch-u1-1-2',
    title: 'How Many Replicates a Test Needs',
    intro: 'The same difference becomes significant or not depending on how many times you measured it.',
    rounds: [
      dial({
        prompt: r`A reference material certified at 100.0 is measured with a mean of 99.1 and $s = 0.5$. Slide the number of replicates until $t = |\bar{x}-\mu|\sqrt{n}/s$ reaches **4.41**.`,
        label: 'number of replicates', range: [2, 40], step: 1, start: 3,
        value: tStat, target: 4.4090815, tol: 0.15,
        readout: (x) => `t = ${tStat(x).toFixed(3)} on ${x.toFixed(0)} replicates`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 6, which gives t = 4.41 against a critical 2.571.`,
        why: 't grows as √n, so the same 0.9 shortfall gives t = 2.55 on three replicates — just short of its critical value of 4.303 — and t = 4.41 on six, well past 2.571. The difference between a non-significant and a significant result here is entirely the number of replicates, which is why the number should be chosen before the experiment rather than after it.',
      }),
      match('Match each statistical question to the test that answers it.', [
        ['Does a measured mean differ from a certified value?', 'A one-sample t-test'],
        ['Do two methods give different means?', 'A two-sample t-test with a pooled standard deviation'],
        ['Is one method more precise than another?', 'An F-test on the two variances'],
        ['Should one suspicious replicate be discarded?', 'Grubbs’ test for an outlier'],
        ['How many replicates are needed for a stated interval?', 'The expression n = (ts/E)², before the experiment'],
      ], 'Each test compares a difference with the scatter that is relevant to it, and getting the pairing wrong is a common way to over-claim. An F-test compares variances, so a significant F says nothing about the means; a t-test compares means, so a non-significant t says nothing about the precision.'),
    ],
  },
  {
    id: 'anch-u1-1-3',
    title: 'What One Bad Standard Does to a Calibration',
    intro: 'Least squares spreads the damage from a single wrong standard across the whole curve.',
    rounds: [
      dial({
        prompt: r`Five standards read 0.020, 0.210, 0.420, 0.600 and 0.810 at 0–8 mg/L. Slide the reading of the 10 mg/L standard until the least-squares slope is **0.09829** L/mg.`,
        label: 'absorbance of the 10 mg/L standard', range: [0.70, 1.30], step: 0.0005, start: 1.25,
        value: calSlope, target: 0.09828571, tol: 0.0006,
        readout: (x) => `slope = ${calSlope(x).toFixed(5)} L/mg`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 1.0000, the reading in the note.`,
        why: 'The slope depends on the top standard with a leverage of (10 − 5)/70 = 0.0714 per absorbance unit, so a standard prepared 10 % high raises the slope by 7 % and biases every sample low by the same amount. The most distant standards have the most leverage, which is why a calibration curve should be checked by a mid-range standard rather than by r².',
      }),
      order('Put the steps of a standard addition in the order they must be performed.', [
        'Measure the signal of the untreated sample',
        'Add a known amount of analyte to a second aliquot of the same sample',
        'Measure the signal of the spiked aliquot under identical conditions',
        'Take the difference of the two signals as the response to the known addition',
        'Scale the sample’s own signal by that response to obtain its concentration',
      ], 'The order matters because the method works by comparing the sample against itself: the spike must go into the same matrix, and both measurements must be made under identical conditions, or the matrix effect the method exists to defeat creeps back in through the comparison.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'anch-u2-2-1',
    title: 'Setting a Buffer Where You Want It',
    intro: 'The ratio of the two forms sets the pH, and the total concentration sets how much abuse the buffer takes.',
    rounds: [
      dial({
        prompt: r`An acetate buffer (p$K_a$ 4.76) is 0.100 M in acetic acid. Slide the acetate concentration until the pH reaches **4.936**.`,
        label: 'acetate concentration (M)', range: [0.02, 0.40], step: 0.0005, start: 0.05,
        value: bufferPh, target: 4.93609126, tol: 0.008,
        readout: (x) => `pH = ${bufferPh(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(4)} M. The answer is 0.1500 M, a 1.5 : 1 ratio.`,
        why: 'Henderson–Hasselbalch gives pH = 4.76 + log 1.5 = 4.936. Note what the dial does not change: the buffer capacity depends on the total concentration as well as the ratio, so a 1.5 : 1 buffer at a hundredth of these concentrations sits at the same pH and absorbs a hundredth as much acid.',
      }),
      sort('Sort these solutions by whether the Debye–Hückel limiting law can be trusted for them.', ['Limiting law adequate', 'Limiting law inadequate'], [
        ['1 mM NaCl', 0],
        ['2 mM KNO₃ with 1 mM NaCl', 0],
        ['0.5 mM CaCl₂', 0],
        ['0.10 M KCl', 1],
        ['Sea water', 1],
        ['0.05 M Na₂SO₄', 1],
      ], 'The limiting law is the leading term of an expansion in √I and is good below about I = 0.01 M. At I = 0.1 it overestimates the deviation by roughly a third, and in sea water it fails outright. Note that a 0.05 M Na₂SO₄ solution has I = 0.15 M, three times its own concentration, because charge enters squared.'),
    ],
  },
  {
    id: 'anch-u2-2-2',
    title: 'Where a Titration Curve Is Flat',
    intro: 'The buffer region is deliberately insensitive, which is exactly why the end point is elsewhere.',
    rounds: [
      dial({
        prompt: r`0.1000 M acetic acid (p$K_a$ 4.757) is titrated with 0.1000 M NaOH. Slide the percentage titrated until the pH reaches **5.711**.`,
        label: 'percentage titrated', range: [10, 99], step: 0.05, start: 30,
        value: bufferPoint, target: 5.71120446, tol: 0.02,
        readout: (x) => `pH = ${bufferPoint(x).toFixed(4)} at ${x.toFixed(2)} % titrated`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 90.00 %.`,
        why: 'pH = pKa + log(90/10) = 5.711. The curve moves one pH unit between 9 % and 50 % titrated and another between 50 % and 91 %, which is a deliberately insensitive region — a buffer. The sharp rise happens in the last fraction of a per cent, and the equivalence pH of 8.73 is where the indicator must change.',
      }),
      order('Put these titration end points in order of increasing pH.', [
        'The equivalence point of a strong base titrated with a strong acid',
        'The equivalence point of a weak base titrated with a strong acid',
        'The equivalence point of a strong acid titrated with a strong base',
        'The half-equivalence point of 0.1 M acetic acid',
        'The equivalence point of 0.1 M acetic acid with sodium hydroxide',
      ], 'A strong–strong titration lands at pH 7 from either direction; titrating a weak base produces its conjugate acid and lands below 7; titrating a weak acid produces its conjugate base and lands above 7. The half-equivalence point of acetic acid is its pKa, 4.76, below all the others except the weak-base equivalence point.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'anch-u3-3-1',
    title: 'Diluting Into the Useful Range',
    intro: 'There is an absorbance at which a spectrophotometer measures best, and it is not the largest one.',
    rounds: [
      dial({
        prompt: r`A species with $\varepsilon = 6130$ L mol⁻¹ cm⁻¹ is measured in a 1.00 cm cell. Slide its concentration until the absorbance reaches **0.3065**.`,
        label: 'concentration (×10⁻⁵ M)', range: [0.2, 20], step: 0.001, start: 15,
        value: absorbance, target: 0.3065, tol: 0.003,
        readout: (x) => `A = ${absorbance(x).toFixed(4)} (T = ${(100 * Math.pow(10, -absorbance(x))).toFixed(1)} %)`,
        reveal: (x) => `You chose ${x.toFixed(3)} × 10⁻⁵ M. The answer is 5.000 × 10⁻⁵ M.`,
        why: 'A = εbc = 0.3065, which transmits 49.4 % of the light and sits near the photometric optimum of 0.434. At 15 × 10⁻⁵ M the absorbance is 0.92, still usable; at 50 × 10⁻⁵ M it is 3.1, where 0.1 % stray light alone costs 10 %. Dilution is the cheapest correction available in spectrophotometry.',
      }),
      match('Match each departure from Beer’s law to what causes it.', [
        ['Curvature that disappears when the sample is buffered', 'A pH-dependent change in the absorbing species'],
        ['Curvature that appears only above A ≈ 2', 'Stray light reaching the detector'],
        ['Curvature that improves when the slit is narrowed', 'A spectral bandwidth too wide for the band'],
        ['Curvature that depends on the analyte’s total concentration', 'Association of the analyte with itself'],
        ['A constant offset at every concentration', 'An uncorrected blank or a dirty cell'],
      ], 'Grouping all of these as "non-linearity" and fitting a quadratic hides which one is happening, and only one of them is fixed by diluting. The diagnostic question for each is what changes when something other than the concentration is varied: the pH, the slit, the cell or the blank.'),
    ],
  },
  {
    id: 'anch-u3-3-2',
    title: 'Why Emission Needs a Steadier Flame',
    intro: 'The excited fraction depends exponentially on temperature, and the ground-state fraction barely at all.',
    rounds: [
      dial({
        prompt: r`Sodium's 589 nm upper level has a degeneracy ratio of 2. Slide the flame temperature until the excited fraction reaches **1.142 × 10⁻⁴**.`,
        label: 'flame temperature (K)', range: [1500, 4000], step: 1, start: 3600,
        value: excitedFrac, target: 1.14168708, tol: 0.02,
        readout: (x) => `N₁/N₀ = ${excitedFrac(x).toFixed(4)} × 10⁻⁴ at ${x.toFixed(0)} K`,
        reveal: (x) => `You chose ${x.toFixed(0)} K. The answer is 2500 K, an air–acetylene flame.`,
        why: 'Two atoms in ten thousand are excited at 2500 K. The exponential makes the emission steeply temperature-dependent — d ln N₁/d ln T = 9.77, so a 1 % drift moves it 10 % — while absorption samples the other 9998 atoms and is almost unaffected. The same instability that is invisible in absorption is the dominant error in emission.',
      }),
      sort('Sort these determinations by whether a flame or an inductively coupled plasma is the better source.', ['Flame is adequate', 'Plasma is needed'], [
        ['Sodium in drinking water by absorption', 0],
        ['Potassium in a serum sample by emission', 0],
        ['Calcium in a simple aqueous standard', 0],
        ['Sixty elements in one run on a rock digest', 1],
        ['Tungsten, which forms a refractory oxide', 1],
        ['Trace rare-earth elements at parts per billion', 1],
      ], 'A flame at 2500 K excites the alkali metals usefully and atomises simple matrices, which covers a great deal of routine work cheaply. A 7000 K plasma excites almost everything, destroys refractory oxides and reaches parts per trillion — at the cost of ionisation interference, far richer spectra and an instrument an order of magnitude more expensive.'),
    ],
  },
];
