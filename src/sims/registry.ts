/**
 * Simulation registry. A curriculum node links to simulations by id
 * (`simulationIds`), so adding a laboratory means adding one entry here and
 * referencing it from any topic: no page needs to change.
 */
import { CICoverage } from './CICoverage';
import { CLTSampling } from './CLTSampling';
import { DerivativeExplorer } from './DerivativeExplorer';
import { EnzymeKinetics } from './EnzymeKinetics';
import { RiemannSum } from './RiemannSum';
import type { SimulationMeta } from './types';
import { BENCH_SIMS } from '../bench/registry';
import { BeadSampling } from '../practicals/experiments/beads';
import { CatalaseFoam } from '../practicals/experiments/catalase';
import { FillingFlask } from '../practicals/experiments/flask';
import { GelElectrophoresis } from '../practicals/experiments/gel';
import { PotatoOsmosis } from '../practicals/experiments/osmosis';
import { PRACTICALS_2 } from '../practicals/catalog';
import { PRACTICALS_3 } from '../practicals/catalog3';

/** Hands-on bench games: every action is played, scored and turned into data. */
const PRACTICALS: SimulationMeta[] = [
  {
    id: 'catalase-foam',
    handsOn: true,
    title: 'Catalase Foam Tower',
    discipline: 'Biology',
    emblem: 'flasks',
    summary: 'Measure peroxide, keep a water bath on temperature, grind potato, time the reaction and measure the foam. Find catalase’s best temperature.',
    researchQuestion: 'How does temperature affect the activity of catalase from potato?',
    hypothesisPrompt: 'e.g. "Foam height will rise with temperature up to about 37 °C and then fall, because the enzyme denatures."',
    independent: 'Water-bath temperature (0–70 °C).',
    dependent: 'Foam height after 30 s (mm), a proxy for reaction rate.',
    controlled: 'Volume and concentration of H₂O₂, mass of potato, reaction time.',
    procedure: ['Put on goggles.', 'Measure 5.0 mL of 3% H₂O₂.', 'Hold the tube in the water bath at the chosen temperature.', 'Grind 1 g of potato and add it.', 'Stop the clock at 30 s and measure the foam.', 'Repeat at other temperatures.'],
    assumptions: ['Temperature dependence uses the same idealised curve as the Enzyme Activity Bench (optimum 37 °C); real potato catalase differs in detail.', 'Foam height is treated as proportional to oxygen released; real foam collapses and varies.', 'Your technique (volume, temperature control, grinding, timing) changes the result through the model.'],
    component: CatalaseFoam,
  },
  {
    id: 'potato-osmosis',
    handsOn: true,
    title: 'Potato Osmosis',
    discipline: 'Biology',
    emblem: 'microscope',
    summary: 'Cut and weigh potato cores, soak them in sucrose solutions, blot and reweigh. Find the isotonic point and the cells’ water potential.',
    researchQuestion: 'At what sucrose concentration is there no net movement of water into or out of potato tissue?',
    hypothesisPrompt: 'e.g. "Cores will gain mass in dilute solutions and lose mass in concentrated ones; the isotonic point will be about 0.3 M."',
    independent: 'Sucrose concentration (0–0.8 M).',
    dependent: 'Percentage change in mass.',
    controlled: 'Core length and diameter, solution volume, soaking time, temperature.',
    procedure: ['Cut a 3.0 cm core.', 'Tare the balance and weigh the core.', 'Soak it in 20 mL of solution for 30 min.', 'Blot and reweigh.', 'Repeat for each concentration, plot % change and find where the line crosses zero.'],
    assumptions: ['Mass change is modelled as proportional to the water-potential difference, approached exponentially over time.', 'Tissue water potential is set to −7.35 bar (isotonic ≈ 0.30 M); real potatoes vary.', 'Solute potential uses ψs = −iCRT with i = 1 and T = 295 K.'],
    component: PotatoOsmosis,
  },
  {
    id: 'gel-electrophoresis',
    handsOn: true,
    title: 'Gel Electrophoresis',
    discipline: 'Biology',
    emblem: 'helix',
    summary: 'Cast a gel, place the comb, load DNA with a micropipette, run it and size your fragment against a ladder.',
    researchQuestion: 'How long is the unknown DNA fragment?',
    hypothesisPrompt: 'e.g. "My fragment will run between the 1000 and 2000 bp ladder bands."',
    independent: 'DNA sample.',
    dependent: 'Migration distance (mm) and estimated size (bp).',
    controlled: 'Gel concentration, voltage, run length, ladder.',
    procedure: ['Cast a 1% agarose gel.', 'Place the comb at the negative end.', 'Load the ladder and your sample.', 'Run at 100 V until the dye front reaches the line.', 'Stain, measure distances and size your band from the ladder’s standard curve.'],
    assumptions: ['Migration distance is modelled as exactly linear in log10(size) relative to the dye front; real gels curve at the extremes.', 'Band intensity drops if the sample is loaded off-target.'],
    component: GelElectrophoresis,
  },
  {
    id: 'bead-sampling',
    handsOn: true,
    title: 'Bead Jar Sampling',
    discipline: 'Statistics',
    emblem: 'bell',
    summary: 'Shake the jar, scoop, count red beads and compute p̂. See sampling variability shrink with n, and see how bad technique creates bias.',
    researchQuestion: 'How does the variability of p̂ depend on sample size, and what makes p̂ biased?',
    hypothesisPrompt: 'e.g. "Samples of 50 will give p̂ values closer together than samples of 10."',
    independent: 'Sample size n; sampling technique.',
    dependent: 'Sample proportion p̂.',
    controlled: 'The jar (population proportion p).',
    procedure: ['Mix the jar.', 'Scoop without looking.', 'Count red beads.', 'Compute p̂.', 'Repeat for different n; add classmates’ samples; reveal p and compare.'],
    assumptions: ['The jar is large enough that sampling without replacement behaves like independent draws.', 'Poor mixing and non-random choosing shift the chance of drawing red by fixed amounts chosen for teaching.'],
    component: BeadSampling,
  },
  {
    id: 'filling-flask',
    handsOn: true,
    title: 'Filling the Flask',
    discipline: 'Mathematics',
    emblem: 'curve',
    summary: 'Predict how fast the water level rises in different vessels, pour at a steady rate, read the graph and do the related-rates calculation.',
    researchQuestion: 'How does a vessel’s shape determine how fast the water level rises at constant inflow?',
    hypothesisPrompt: 'e.g. "In the round flask the level will rise slowly around the middle and fastest in the neck."',
    independent: 'Vessel shape.',
    dependent: 'Height of water against time; dh/dt.',
    controlled: 'Inflow rate dV/dt = 20 cm³/s.',
    procedure: ['Predict the h–t graph.', 'Pour at a steady 20 cm³/s.', 'Find when the level rose fastest.', 'Use dV/dt = A·dh/dt to compute dh/dt at a given depth.'],
    assumptions: ['Heights come from integrating dh/dt = Q/(πr(h)²) numerically; an unsteady pour adds a wobble to Q.'],
    component: FillingFlask,
  },
];

const EXPLORERS: SimulationMeta[] = [
  {
    id: 'enzyme-kinetics',
    title: 'Enzyme Activity Bench',
    discipline: 'Biology',
    emblem: 'flasks',
    summary: 'Measure initial reaction rates while varying substrate concentration, temperature, pH and inhibitors.',
    researchQuestion: 'How do substrate concentration, temperature, pH and inhibitors affect the initial rate of an enzyme-catalysed reaction?',
    hypothesisPrompt: 'e.g. "If substrate concentration increases, the rate will rise and then level off, because active sites become saturated."',
    independent: 'One of: substrate concentration [S], temperature, or pH (selectable).',
    dependent: 'Initial reaction rate v₀ (µmol of product per minute).',
    controlled: 'Enzyme concentration, Km, and whichever of temperature / pH / [S] / inhibitor levels are not being varied.',
    procedure: [
      'Choose the independent variable.',
      'Set the controlled conditions and write them down.',
      'Run a series of trials across a range of the independent variable (or single trials at chosen values).',
      'Compare measured points with the model curve; change one condition (e.g. add inhibitor) and repeat.',
      'Record the run in the notebook and interpret the pattern.',
    ],
    assumptions: [
      'Michaelis–Menten kinetics: initial rates, substrate in excess over enzyme, steady state for the enzyme–substrate complex.',
      'Temperature and pH effects are idealised bell-shaped multipliers on Vmax (optimum 37 °C, pH 7.2). They show the qualitative pattern only and are not data for a specific enzyme.',
      'Inhibition is modelled as ideal competitive (Ki = 1 mM) and pure noncompetitive (Ki = 2 mM).',
      'Measurement noise is simulated (≈3% relative + small absolute error).',
    ],
    component: EnzymeKinetics,
  },
  {
    id: 'derivative-explorer',
    title: 'Secant & Tangent Explorer',
    discipline: 'Mathematics',
    emblem: 'curve',
    summary: 'Drag a point along a curve and shrink h to watch secant slopes converge to the derivative.',
    researchQuestion: 'What value do the slopes of secant lines through (a, f(a)) approach as h → 0, and does it match the derivative formula?',
    hypothesisPrompt: 'e.g. "For f(x) = x² at a = 1, the secant slopes will approach 2."',
    independent: 'Step size h (and the point a).',
    dependent: 'Difference quotient (f(a+h) − f(a))/h.',
    controlled: 'The function f and the point a while h varies.',
    procedure: ['Choose a function and a point a.', 'Decrease |h| from both sides.', 'Read the table of difference quotients and their errors.', 'Compare with the exact derivative.'],
    assumptions: ['Values are computed in floating-point arithmetic; for extremely small h, rounding error can dominate (not visible at the h values shown).'],
    component: DerivativeExplorer,
  },
  {
    id: 'riemann-sum',
    title: 'Riemann Sum Simulator',
    discipline: 'Mathematics',
    emblem: 'compass',
    summary: 'Approximate a definite integral with left, right, midpoint and trapezoidal sums and study how the error shrinks.',
    researchQuestion: 'How does the error of each Riemann-sum method depend on the number of subintervals n?',
    hypothesisPrompt: 'e.g. "Doubling n halves the error of the left sum but quarters the error of the midpoint sum."',
    independent: 'Number of subintervals n; method.',
    dependent: 'Approximation error (approximation − exact integral).',
    controlled: 'Function and interval [a, b].',
    procedure: ['Pick a function and interval.', 'Compare methods at a fixed n.', 'Double n repeatedly and record the errors.', 'Estimate the ratio of successive errors.'],
    assumptions: ['Exact integrals use the antiderivative F(b) − F(a), so the error column is exact up to floating-point rounding.'],
    component: RiemannSum,
  },
  {
    id: 'clt-sampling',
    title: 'Sampling Distribution & CLT',
    discipline: 'Statistics',
    emblem: 'bell',
    summary: 'Draw thousands of random samples from different populations and watch the distribution of x̄ take shape.',
    researchQuestion: 'How do the centre, spread and shape of the sampling distribution of x̄ depend on the population and on n?',
    hypothesisPrompt: 'e.g. "For the exponential population, x̄ will look approximately normal once n ≥ 30, with SD close to 4/√n."',
    independent: 'Population shape; sample size n.',
    dependent: 'Distribution of sample means (centre, SD, shape).',
    controlled: 'Number of samples drawn when comparing settings.',
    procedure: ['Choose a population.', 'Set n and draw 1000 samples.', 'Compare observed mean and SD of x̄ with μ and σ/√n.', 'Repeat for larger n and compare shapes.'],
    assumptions: ['Sampling is with replacement from an idealised model population, so observations are independent.', 'Pseudo-random numbers from the browser (Math.random).'],
    component: CLTSampling,
  },
  {
    id: 'ci-coverage',
    title: 'Confidence Interval Coverage',
    discipline: 'Statistics',
    emblem: 'atom',
    summary: 'Build hundreds of intervals from repeated samples and check how often they capture the true proportion.',
    researchQuestion: 'Does a 95% confidence interval procedure capture the true proportion in about 95% of samples, and when does it fail?',
    hypothesisPrompt: 'e.g. "When the large-counts condition fails, Wald interval coverage will fall below 95%."',
    independent: 'True p, sample size n, confidence level, method.',
    dependent: 'Observed coverage rate.',
    controlled: 'All settings except the one being investigated.',
    procedure: ['Set p and n.', 'Generate 500 intervals.', 'Compare observed coverage with the nominal level.', 'Repeat with a small n or extreme p; compare Wald and plus-four.'],
    assumptions: ['Binomial sampling (independent trials); the true p is known to the simulator so capture can be checked.'],
    component: CICoverage,
  },
];

export const SIMULATIONS: SimulationMeta[] = [...PRACTICALS, ...PRACTICALS_2, ...PRACTICALS_3, ...EXPLORERS];

/** Every simulation, including the per-topic benches (which are listed separately in the Laboratory). */
export const SIM_BY_ID: Record<string, SimulationMeta> = Object.fromEntries([...SIMULATIONS, ...BENCH_SIMS].map((s) => [s.id, s]));
