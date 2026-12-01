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

export const SIMULATIONS: SimulationMeta[] = [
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

export const SIM_BY_ID: Record<string, SimulationMeta> = Object.fromEntries(SIMULATIONS.map((s) => [s.id, s]));
