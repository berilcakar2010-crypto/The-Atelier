/**
 * The third set of hands-on practicals: experiments for the V2 priority
 * courses (Classical Mechanics first; more courses add theirs here).
 */
import type { SimulationMeta } from '../sims/types';
import { FrictionRamp, PendulumG, SpringK } from './experiments/phys';
import { ElectronDiffraction, PhotoelectricH, PhotonPolarisers } from './experiments/quantum';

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
  /* ---------------- Physics: Quantum Mechanics ---------------- */
  P({
    id: 'photoelectric-h',
    title: 'Photoelectric Effect: Measuring h',
    discipline: 'Physics',
    emblem: 'atom',
    summary: 'Prepare a photocell, shine LEDs of four colours and turn up a retarding voltage until the photocurrent stops. Plot stopping voltage against frequency: the slope is h/e.',
    researchQuestion: 'How does the stopping voltage of photoelectrons depend on the frequency of the light?',
    hypothesisPrompt: 'e.g. "V_s will rise linearly with frequency, with slope h/e ≈ 4.1 × 10⁻¹⁵ V·s, whatever the brightness."',
    independent: 'LED wavelength (365, 405, 470, 525 nm), hence frequency.',
    dependent: 'Stopping voltage V_s; work function φ = hf − eV_s.',
    controlled: 'Cathode material and surface, light shielding, LED brightness.',
    procedure: ['Clean the cathode and shield the tube.', 'Raise the retarding voltage until the current reaches zero.', 'Compute the photon energy hc/λ.', 'Compute φ = E − eV_s.', 'Repeat for other LEDs and plot V_s against f.'],
    assumptions: ['The clean cathode has an illustrative work function of 2.1 eV; an oxidised one is modelled as 0.3 eV higher.', 'Photocurrent falls as (1 − V/V_s)² near cut-off; the cut-off scatters by about 0.01 V between runs.', 'LEDs are treated as monochromatic at their nominal wavelength (real LEDs have a spread of about 10–30 nm, which rounds the cut-off).'],
    component: PhotoelectricH,
  }),
  P({
    id: 'electron-diffraction',
    title: 'Electron Diffraction Tube',
    discipline: 'Physics',
    emblem: 'atom',
    summary: 'Turn up the voltage on a graphite diffraction tube, measure the inner ring with a ruler, and compare the wavelength it gives with de Broglie’s λ = h/p.',
    researchQuestion: 'Do electrons diffract with the wavelength λ = h/p that de Broglie predicted?',
    hypothesisPrompt: 'e.g. "The ring diameter will shrink as 1/√V, and λ from the rings will match 1.226/√V nm."',
    independent: 'Accelerating voltage (2–5 kV).',
    dependent: 'Inner ring diameter D; λ = dD/2L.',
    controlled: 'Graphite spacing d = 0.213 nm, target–screen distance L = 135 mm.',
    procedure: ['Set the accelerating voltage.', 'Measure the inner ring’s diameter.', 'Compute λ = dD/(2L).', 'Compute h/p = 1.2264/√V nm and compare.', 'Repeat at other voltages.'],
    assumptions: ['Small-angle geometry, λ ≈ dD/2L, and non-relativistic momentum (both good to better than 1% at these voltages).', 'Ring diameter scatters by about 1% between readings; the tube geometry is idealised (a flat screen).', 'The second ring is drawn at √3 times the first, as for graphite’s 0.123 nm spacing.'],
    component: ElectronDiffraction,
  }),
  P({
    id: 'photon-polarisers',
    title: 'Single Photons and Polarisers',
    discipline: 'Physics',
    emblem: 'atom',
    summary: 'Send photons one at a time through two polarisers, read the click counter and compare the fraction that passes with cos²θ.',
    researchQuestion: 'How does the probability that a single photon passes an analyser depend on its angle?',
    hypothesisPrompt: 'e.g. "The fraction passing will follow cos²θ, with random scatter of a few percent."',
    independent: 'Angle θ between polariser and analyser.',
    dependent: 'Fraction of 200 photons that click.',
    controlled: 'Source, detector, number of photons.',
    procedure: ['Set the analyser angle.', 'Send 200 single photons and read the counter.', 'Compute the fraction.', 'Interpret the result.', 'Repeat at other angles and plot.'],
    assumptions: ['Ideal polarisers and a perfectly efficient detector with no dark counts.', 'Each photon passes independently with probability cos²θ (Born’s rule), so counts are binomial.'],
    component: PhotonPolarisers,
  }),
];
