/**
 * The third set of hands-on practicals: experiments for the V2 priority
 * courses (Classical Mechanics first; more courses add theirs here).
 */
import type { SimulationMeta } from '../sims/types';
import { FrictionRamp, PendulumG, SpringK } from './experiments/phys';

const P = (m: Omit<SimulationMeta, 'handsOn'>): SimulationMeta => ({ ...m, handsOn: true });

export const PRACTICALS_3: SimulationMeta[] = [
  /* ---------------- Physics: Classical Mechanics ---------------- */
  P({
    id: 'pendulum-g',
    title: 'Measuring g with a Pendulum',
    discipline: 'Physics',
    emblem: 'scales',
    summary: 'Set the string length, choose a release angle, time ten swings with a stopwatch and work out g. Plot T² against L to get g from the slope.',
    researchQuestion: 'How does the period of a simple pendulum depend on its length, and what value of g does it give?',
    hypothesisPrompt: 'e.g. "T² will be proportional to L, with slope 4π²/g ≈ 4.0 s²/m."',
    independent: 'String length L (0.25, 0.5, 0.75, 1 m).',
    dependent: 'Period T = t₁₀/10, and g = 4π²L/T².',
    controlled: 'Release angle (small), bob mass, number of swings timed.',
    procedure: ['Set the length from the pivot to the centre of the bob.', 'Choose a release angle.', 'Time ten complete swings.', 'Read off T.', 'Compute g = 4π²L/T².', 'Repeat for other lengths and plot T² against L.'],
    assumptions: ['g = 9.81 m/s²; the string is massless and the bob a point mass; no air resistance.', 'The period includes the leading finite-amplitude correction, T = 2π√(L/g)(1 + θ₀²/16), so a 45° release gives about a 4% longer period and a low g.', 'Reaction-time error is that of your own stopwatch press; timing ten swings divides it by ten.'],
    component: PendulumG,
  }),
  P({
    id: 'spring-k',
    title: 'Spring Constant and Oscillation',
    discipline: 'Physics',
    emblem: 'scales',
    summary: 'Weigh a mass, hang it on a spring and read the stretch on a ruler to find k. Then set it bouncing, time ten oscillations and compare T with 2π√(m/k).',
    researchQuestion: 'Does a mass on a spring obey Hooke’s law, and does its period follow T = 2π√(m/k)?',
    hypothesisPrompt: 'e.g. "The extension will be proportional to the mass, and T² will be proportional to m."',
    independent: 'Hanging mass (100–400 g).',
    dependent: 'Extension x, spring constant k = mg/x, period T.',
    controlled: 'The same spring, g, number of oscillations timed.',
    procedure: ['Weigh the mass on the balance.', 'Hang it and read the extension.', 'Compute k = mg/x.', 'Pull down a little, release and time ten oscillations.', 'Read off T and compare with 2π√(m/k).'],
    assumptions: ['The spring is ideal (Hooke’s law), with k ≈ 25 N/m varying by about 2% between runs; its own mass is neglected.', 'g = 9.81 m/s²; no damping during the ten oscillations.'],
    component: SpringK,
  }),
  P({
    id: 'friction-ramp',
    title: 'Friction on a Tilting Ramp',
    discipline: 'Physics',
    emblem: 'scales',
    summary: 'Tilt a ramp slowly until the block slips to find μₛ = tan θ, then time its slide over 1 m to find μₖ. Compare wood, rubber, felt and PTFE.',
    researchQuestion: 'How do the static and kinetic friction coefficients differ, and how do they depend on the surface?',
    hypothesisPrompt: 'e.g. "μₖ will be smaller than μₛ for every surface, and rubber will have the largest coefficients."',
    independent: 'Surface material (wood, rubber, felt, PTFE).',
    dependent: 'Slip angle (μₛ = tan θ) and slide time over 1 m (μₖ).',
    controlled: 'Block mass, ramp length, how gently the ramp is tilted.',
    procedure: ['Choose how to tilt the ramp.', 'Raise the ramp until the block just slips.', 'Compute μₛ = tan θ.', 'Time the slide over 1 m from rest.', 'Compute a = 2d/t² and μₖ = tan θ − a/(g cos θ).'],
    assumptions: ['Illustrative coefficients (μₛ/μₖ): wood on wood 0.45/0.30, rubber 0.8/0.6, felt 0.3/0.22, PTFE 0.12/0.08. Real values vary widely with cleanliness and finish.', 'The slip angle scatters by about 0.6° between runs; tilting jerkily or nudging the ramp makes it slip early.', 'Amontons–Coulomb friction (independent of speed and contact area); no air resistance.'],
    component: FrictionRamp,
  }),
];
