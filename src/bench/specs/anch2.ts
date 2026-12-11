import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Retention factor of a peak at tr minutes when the unretained solute elutes at 1.20 min. */
export const retentionFactor = (tr: number) => (tr - 1.2) / 1.2;
/** Optimum mobile-phase velocity, in mm/s, for a van Deemter C coefficient of c seconds with B = 12.0 mm²/s. */
export const optVelocity = (c: number) => Math.sqrt(12.0 / c);
/** Resolving power m/Δm needed to separate two ions of mass 27.99491 and 27.99491 + d. */
export const resolvingPower = (dMilli: number) => 27.9949146 / (dMilli * 1e-3);
/** M+2 as a percentage of M for an ion containing n chlorines, from the natural abundance ratio. */
export const chlorinePattern = (n: number) => {
  const q = 24.24 / 75.76;
  return 100 * n * q;
};
/** Nernst slope, in mV per decade, for a singly charged ion at temperature t. */
export const nernstSlope = (t: number) => (1000 * Math.LN10 * 8.314 * t) / 96485;
/** Charge, in C, needed to oxidise m mg of iron(II) at one electron per ion. */
export const faradayCharge = (mMg: number) => ((mMg * 1e-3) / 55.845) * 96485;

export const ANCH_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'anch-u4-4-1',
    title: 'Reading a Chromatogram',
    intro: 'A retention time means nothing on its own; it means something once the unretained time is subtracted.',
    rounds: [
      dial({
        prompt: r`An unretained solute elutes at 1.20 min on this column. Slide a peak's retention time until its retention factor $k = (t_r-t_m)/t_m$ reaches **6.05**.`,
        label: 'retention time (min)', range: [1.5, 20], step: 0.01, start: 15,
        value: retentionFactor, target: 6.05, tol: 0.02,
        readout: (x) => `k = ${retentionFactor(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} min. The answer is 8.46 min.`,
        why: 'k = (8.46 − 1.20)/1.20 = 6.05, so the solute spends six times as long in the stationary phase as in the mobile one. The subtraction matters: a 6 % error in t_m becomes a 7 % error in k, and k values below about 1 or above 10 are where resolution falls away for reasons that have nothing to do with the plate count.',
      }),
      match('Match each chromatographic quantity to what it tells you.', [
        ['The retention factor k', 'How long the solute is held relative to the mobile phase'],
        ['The selectivity α', 'How differently the column treats two solutes'],
        ['The plate number N', 'How narrow the peaks are relative to their retention time'],
        ['The resolution R', 'Whether two peaks are actually separated'],
        ['The asymmetry factor', 'Whether the peak shape departs from Gaussian'],
      ], 'Only the resolution answers the question the separation was performed to answer, and it depends on the first three multiplicatively: a plate term √N, a selectivity term (α − 1)/α and a retention term k/(1 + k). Reporting N alone, which validation reports often do, leaves the question open.'),
    ],
  },
  {
    id: 'anch-u4-4-2',
    title: 'Finding the Best Flow Rate',
    intro: 'Two broadening mechanisms pull in opposite directions, so there is a velocity that beats both.',
    rounds: [
      dial({
        prompt: r`A column has $B = 12.0$ mm² s⁻¹. Slide its mass-transfer coefficient $C$ until the optimum velocity $\sqrt{B/C}$ falls to **31.6 mm/s**.`,
        label: 'C coefficient (s)', range: [0.002, 0.060], step: 0.00002, start: 0.050,
        value: optVelocity, target: 31.6227766, tol: 0.1,
        readout: (x) => `u_opt = ${optVelocity(x).toFixed(3)} mm/s`,
        reveal: (x) => `You chose ${x.toFixed(5)} s. The answer is 0.01200 s.`,
        why: 'u_opt = √(B/C) = 31.6 mm/s, where H = A + 2√(BC) = 0.909 mm. A thinner stationary-phase film lowers C and raises the optimum velocity, which is why thin-film capillary columns can be run fast; a thicker film holds more sample and must be run slower. The dial is the whole design trade-off in one parameter.',
      }),
      order('Put these in order of how early they broaden a band as it travels down the column.', [
        'Injection, which places the band with a finite initial width',
        'Multipath spreading, as molecules take routes of different length through the packing',
        'Longitudinal diffusion along the column axis while the band travels',
        'Mass-transfer resistance, as molecules lag entering and leaving the stationary phase',
        'Extra-column volume in the tubing and detector cell after the column',
      ], 'Variances add, so the total peak width is the quadrature sum of every contribution along the path — which means the largest one dominates and the smallest ones can be ignored. On a modern column delivering very narrow peaks, injection and extra-column volume are often the largest terms, which is why a good column on an old instrument underperforms.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'anch-u5-5-1',
    title: 'What Resolving Power Buys',
    intro: 'Two ions of the same nominal mass are separable or not depending on one number.',
    rounds: [
      dial({
        prompt: r`Carbon monoxide has an exact mass of 27.99491 u. Slide the mass difference to a second ion until the required resolving power $m/\Delta m$ falls to **2492**.`,
        label: 'mass difference (mu)', range: [2, 60], step: 0.001, start: 5,
        value: resolvingPower, target: 2492.1167, tol: 6,
        readout: (x) => `R = ${resolvingPower(x).toFixed(0)} needed for a gap of ${x.toFixed(3)} mu`,
        reveal: (x) => `You chose ${x.toFixed(3)} mu. The answer is 11.233 mu, the gap to dinitrogen at 28.006148 u.`,
        why: 'R = 27.99491/0.011233 = 2492. A quadrupole at unit resolution reaches R = 28 at this mass and cannot begin to separate them; a high-resolution instrument at R = 30 000 separates them with a factor of twelve to spare. The same arithmetic is why ⁴⁰Ar¹⁶O⁺ on ⁵⁶Fe⁺ is a resolution problem rather than a chemical one.',
      }),
      sort('Sort these analytical questions by whether unit resolution is enough.', ['Unit resolution suffices', 'High resolution needed'], [
        ['Monitoring three known pesticides after chromatographic separation', 0],
        ['Counting the chlorines in a compound from its isotope pattern', 0],
        ['Confirming a compound against a standard run the same day', 0],
        ['Assigning an elemental formula from an exact mass', 1],
        ['Separating ⁴⁰Ar¹⁶O⁺ from ⁵⁶Fe⁺ in an ICP-MS', 1],
        ['Distinguishing two isobaric peptides of the same nominal mass', 1],
      ], 'Resolving power answers "what is this?" and duty cycle answers "how little of it can I see?". For a known target that chromatography has already separated, a quadrupole dwelling on three masses is often ten times more sensitive than a scanning high-resolution instrument, which is why quadrupoles still outnumber everything else in routine laboratories.'),
    ],
  },
  {
    id: 'anch-u5-5-2',
    title: 'Counting Chlorines from Two Peaks',
    intro: 'Natural isotopic abundances turn a peak-height ratio into an element count.',
    rounds: [
      dial({
        prompt: r`³⁵Cl and ³⁷Cl are 75.76 % and 24.24 % abundant. Slide the number of chlorine atoms until the M+2 peak reaches **64.0 %** of M.`,
        label: 'number of chlorine atoms', range: [1, 6], step: 1, start: 5,
        value: chlorinePattern, target: 63.99155227, tol: 1,
        readout: (x) => `M+2 = ${chlorinePattern(x).toFixed(2)} % of M for ${x.toFixed(0)} Cl`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 2.`,
        why: 'For n chlorines the pattern is binomial, so M+2/M = n(0.3200). One chlorine gives 32 % and no M+4; two give 64 % with M+4 at 10.2 %; three give 96 % with a distinctive four-peak cluster. The pattern is read off rather than fitted, because the abundances are fixed by nature and not by the sample.',
      }),
      match('Match each mass-spectral observation to what it establishes.', [
        ['M and M+2 of nearly equal height', 'One bromine atom'],
        ['M+2 at 32 % of M', 'One chlorine atom'],
        ['An odd nominal molecular mass in a CHNO compound', 'An odd number of nitrogen atoms'],
        ['A loss of 18 from the molecular ion', 'Elimination of water'],
        ['A stable analyte-to-standard ratio across a dirty run', 'An isotopically labelled internal standard doing its job'],
      ], 'Each of these is arithmetic on nuclide masses and natural abundances rather than chemistry, which is what makes them reliable: they do not depend on the instrument’s tuning, the source temperature or the operator. Relative fragment intensities, by contrast, do depend on all three, which is why a missing fragment is weak evidence.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'anch-u6-6-1',
    title: 'Why a Potentiometer Needs Its Temperature',
    intro: 'The Nernst slope is proportional to temperature, so an uncompensated electrode reads wrong when warm.',
    rounds: [
      dial({
        prompt: r`The Nernst slope for a singly charged ion is $2.303RT/F$. Slide the temperature until the slope reaches **59.16 mV per decade**.`,
        label: 'temperature (K)', range: [273, 373], step: 0.05, start: 350,
        value: nernstSlope, target: 59.1562617, tol: 0.1,
        readout: (x) => `slope = ${nernstSlope(x).toFixed(3)} mV/decade at ${x.toFixed(2)} K`,
        reveal: (x) => `You chose ${x.toFixed(2)} K. The answer is 298.15 K, the usual reference temperature.`,
        why: '2.303RT/F = 59.16 mV at 298.15 K and 61.51 mV at 310 K, a 4 % difference. A pH meter calibrated at room temperature and used at body temperature reads about 0.04 pH units wrong per unit away from the calibration pH, which is why temperature compensation is not an optional feature.',
      }),
      sort('Sort these contributions to a potentiometric cell potential by whether they can be calculated or must be calibrated out.', ['Calculable', 'Must be calibrated'], [
        ['The Nernst slope at a known temperature', 0],
        ['The charge dependence of that slope', 0],
        ['The activity of the ion given its concentration and ionic strength', 0],
        ['The liquid junction potential at the salt bridge', 1],
        ['The asymmetry potential of the glass membrane', 1],
        ['The internal reference potential of the electrode', 1],
      ], 'The theory gives the slope and nothing else: everything in the constant term is a property of this electrode on this day, worth a millivolt or two and drifting. That is why potentiometry is always a comparison against standards, and why the measured slope — not the measured potential — is the diagnostic of whether the electrode is healthy.'),
    ],
  },
  {
    id: 'anch-u6-6-2',
    title: 'A Measurement With No Standard',
    intro: 'Faraday’s constant replaces the calibration curve, provided every electron goes where you intended.',
    rounds: [
      dial({
        prompt: r`Iron(II) is oxidised at one electron per ion, with $M = 55.845$ g/mol and $F = 96485$ C/mol. Slide the mass until the charge required reaches **1.728 C**.`,
        label: 'mass of iron(II) (mg)', range: [0.1, 5], step: 0.001, start: 3.5,
        value: faradayCharge, target: 1.72772853, tol: 0.008,
        readout: (x) => `Q = ${faradayCharge(x).toFixed(4)} C`,
        reveal: (x) => `You chose ${x.toFixed(3)} mg. The answer is 1.000 mg.`,
        why: 'Q = (0.001/55.845) × 96485 = 1.728 C, which at 25.0 mA takes 69.1 s. Nothing in that calculation is calibrated: the constant is the Faraday constant and the measurements are a current and a time. What is assumed is 100 % current efficiency, and that assumption does not check itself.',
      }),
      order('Put the steps of an anodic stripping voltammetry determination in order.', [
        'Destroy organic matter in the sample, which would otherwise foul the electrode surface',
        'Deposit the metal onto the electrode at a fixed potential, for a fixed time, with fixed stirring',
        'Allow a brief quiescent period for the solution to stop moving',
        'Sweep the potential anodically to strip the deposited metal back off',
        'Integrate or measure the stripping peak, then repeat after a standard addition',
      ], 'The deposition is the quantitative step, not the measurement, so its time, stirring and potential must be identical for samples and standards — and because the deposition efficiency depends on the electrode surface, the sample must be cleaned up first and the quantitation done by standard addition rather than against an external curve.'),
    ],
  },
];
