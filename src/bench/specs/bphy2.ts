import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const KB = 1.380649e-23;
const T25 = 298.15;
/** Thermal energy at 298.15 K in pN·nm, the working unit of this unit. */
export const KT_PN = KB * T25 * 1e21;

/** Velocity in nm/s of a two-state stepper (k+ = 100 /s, k−0 = 1 /s, d = 8 nm) under a load of f pN. */
export const motorVelocity = (f: number) => 8 * (100 - Math.exp((f * 8) / KT_PN));
/** Polymerisation stall force in pN for an actin filament at a supersaturation ratio c, with 2.7 nm per subunit. */
export const polymerisationForce = (c: number) => (KT_PN / 2.7) * Math.log(c);
/** Marko–Siggia worm-like chain force in pN at a relative extension x, for Lp = 50 nm. */
export const wlcForce = (x: number) => (KT_PN / 50) * (0.25 / Math.pow(1 - x, 2) - 0.25 + x);
/** Localisation precision in nm for n detected photons and a 150 nm point-spread function. */
export const localisationNm = (n: number) => 150 / Math.sqrt(n);

export const BPHY_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'bphy-u4-4-1',
    title: 'Flat, Then It Falls Off a Cliff',
    intro: 'A motor barely notices a small load and then stops almost all at once. The exponential in the backward rate is why.',
    rounds: [
      dial({
        prompt: r`A two-state stepper has a forward rate of 100 s⁻¹, an unloaded backward rate of 1 s⁻¹ and an 8 nm step. Slide the load until the velocity falls to **410 nm/s**.`,
        label: 'load (pN)', range: [0, 2.3], step: 0.0001, start: 0.5,
        value: motorVelocity, target: 409.9292, tol: 6,
        readout: (x) => `F = ${x.toFixed(4)} pN gives v = ${motorVelocity(x).toFixed(1)} nm/s`,
        reveal: (x) => `You chose ${x.toFixed(4)} pN. The answer is 2.00 pN, about 84 % of this motor's stall force.`,
        why: 'With v = d(k₊ − k₋⁰e^(Fd/kT)), the load enters only through an exponential on the backward rate, and that exponential is near one until Fd approaches kBT. At zero load the velocity is 792 nm/s; at 1 pN it is still 744, a loss of only 6 %; at 2 pN it has halved to 410; and at 2.37 pN it is zero. So three quarters of the stall force costs 6 % of the speed and the last quarter costs all of it. The same exponential drives the randomness parameter (k₊+k₋)/(k₊−k₋) from 1.02 at zero load to 14.8 near stall, because close to stall the motor is taking nearly as many backward steps as forward ones — which is directly visible in optical trap records as the stepping becoming erratic before it stops.',
      }),
      sort('Sort these claims about a molecular motor by whether they are permitted by thermodynamics or forbidden by it.', ['Permitted', 'Forbidden'], [
        ['An 8 nm stepper on one 20 kBT ATP stalls at 7 pN', 0],
        ['A motor is 48 % efficient at one particular load and 0 % at zero load', 0],
        ['A motor takes 2 % of its steps backward under a 2 pN load', 0],
        ['A 4 nm stepper on one 20 kBT ATP stalls at 25 pN', 1],
        ['A motor converts thermal fluctuations into net work with no chemical drive', 1],
        ['A motor is 120 % efficient near stall', 1],
      ], 'The permitted column is ordinary motor behaviour and the forbidden column is arithmetic. A 4 nm step at 25 pN is 100 pN·nm of work against 82.3 pN·nm available, so one ATP per step is impossible — two per step would rescue it, and that is the first control to look for in such a claim. The zero-efficiency-at-zero-load entry is the one most often misstated: efficiency is a function of load, zero at both ends and peaking near half the stall force, so quoting a single efficiency without the load is meaningless. And the ratchet entry is Feynman’s pawl: rectifying noise is thermodynamically costly, so every working ratchet has a drive and stops without it.'),
    ],
  },
  {
    id: 'bphy-u4-4-2',
    title: 'Force by the Logarithm',
    intro: 'A growing filament pushes with the logarithm of its supersaturation, which is why cells regulate filament number instead.',
    rounds: [
      dial({
        prompt: r`An actin filament advances 2.7 nm per subunit. Slide the supersaturation ratio until the stall force reaches **3.51 pN**.`,
        label: 'supersaturation c/c_crit', range: [1.1, 100], step: 0.005, start: 2,
        value: polymerisationForce, target: 3.5105084, tol: 0.06,
        readout: (x) => `c/c_crit = ${x.toFixed(3)} gives a stall force of ${polymerisationForce(x).toFixed(3)} pN`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 10 — a tenfold supersaturation.`,
        why: 'The stall force is (kBT/δ)·ln(c/c_crit), so force is logarithmic in concentration. Tenfold supersaturation gives 3.51 pN; reaching 5 pN needs 26.6-fold and reaching 10 pN needs about 706-fold, which no cell maintains. A single actin filament is therefore a few-piconewton device, and the tens to hundreds of piconewtons a lamellipodium exerts come from having hundreds of filaments. The regulatory consequence is sharp and testable: doubling the monomer pool raises per-filament force by only 1.06 pN, a 30 % gain, while doubling the filament number doubles the force. That is why Arp2/3-driven branching nucleation, not monomer supply, is the variable a migrating cell actually controls.',
      }),
      order('Put these steps in the order of the thermodynamic argument for the polymerisation ratchet’s stall force.', [
        'Note that the load-bearing object diffuses a subunit length in microseconds, far faster than subunit addition',
        'Conclude that the gap for insertion is always available, so the ratchet is chemistry-limited',
        'Write the free energy per subunit addition as −kBT·ln(c/c_crit) plus the work Fδ against the load',
        'Set the free energy per addition to zero to find the load at which growth stalls',
        'Read off F = (kBT/δ)·ln(c/c_crit), logarithmic in supersaturation',
        'Check that the drive is a maintained supersaturation, so the ratchet does not violate the second law',
      ], 'The first two steps are what licenses the rest: if the gap were rare the stall force would be lower than the thermodynamic value and the problem would be a diffusion calculation rather than a thermodynamic one. At D = 1 µm²/s the gap time is δ²/2D = 3.65 µs against a subunit addition time of milliseconds at micromolar concentrations, a margin of a thousand, so the thermodynamic bound is reached. For a large, slowly diffusing load the inequality reverses and one is in the elastic Brownian ratchet regime instead, where the filament’s own bending opens the gap and the load–velocity curve acquires a plateau. The last step is not a formality: remove the supersaturation and the ratchet stops, which is the whole answer to Feynman’s objection.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'bphy-u5-5-1',
    title: 'The Last Five Per Cent Costs Eighty Times',
    intro: 'A worm-like chain is almost free to extend halfway and then fights back as the inverse square of what is left.',
    rounds: [
      dial({
        prompt: r`A chain of persistence length 50 nm is stretched. Slide the relative extension until the Marko–Siggia force reaches **8.29 pN**.`,
        label: 'relative extension x/L', range: [0.1, 0.98], step: 0.0001, start: 0.5,
        value: wlcForce, target: 8.2904397, tol: 0.12,
        readout: (x) => `x/L = ${x.toFixed(4)} needs ${wlcForce(x).toFixed(3)} pN`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 0.95 — ninety-five per cent of the contour length.`,
        why: 'The Marko–Siggia force is (kBT/Lp)[1/4(1−x/L)² − 1/4 + x/L], so it is dominated at high extension by the inverse square term. Holding the chain at half its contour length takes 0.103 pN; holding it at 95 % takes 8.29 pN, eighty times more for less than a doubling of extension. The (1−x/L)⁻² divergence is also the experimental fingerprint of the worm-like chain: a freely-jointed chain diverges only as the inverse first power, so at 95 % extension the two models differ by about a factor of twenty in force. That is why the discriminating data must be taken above about 70 % extension, and why a fit restricted to low extension cannot tell the two models apart and returns a persistence length about 21 % low if the wrong one is chosen.',
      }),
      match('Match each force regime on a DNA tether to what is actually being measured.', [
        ['Below about 0.1 pN', 'Entropic elasticity of a nearly coiled chain'],
        ['A few tenths of a piconewton to about 10 pN', 'The worm-like chain regime where Lp is well determined'],
        ['10 to 60 pN', 'Entropic plus enthalpic stretching, needing the extensible model'],
        ['About 65 pN', 'The overstretching transition to a 1.7-fold longer form'],
        ['Above 65 pN', 'The structure of the tether itself, not the molecule under study'],
      ], 'The practical rule that follows is to work between about 0.3 and 10 pN if the persistence length is the quantity of interest, because below that the signal is small and above it the 1000 pN stretch modulus starts to contribute: at 50 pN the enthalpic term already adds 5 % of the contour length, so fitting the inextensible formula there biases Lp and L together. The 65 pN plateau is genuinely useful as an internal force calibration, since its position is a property of B-DNA and not of the instrument. What it is not is a working range: any quantity measured through a tether above 60 pN is reporting a tether in a mixed structural state.'),
    ],
  },
  {
    id: 'bphy-u5-5-2',
    title: 'Precision Costs Photons, Quadratically',
    intro: 'Every resolution claim in single-molecule fluorescence is a photon budget in disguise.',
    rounds: [
      dial({
        prompt: r`With a 150 nm point-spread function, slide the detected photon count until the localisation precision reaches **7.5 nm**.`,
        label: 'detected photons', range: [50, 5000], step: 1, start: 1000,
        value: localisationNm, target: 7.5, tol: 0.12,
        readout: (x) => `N = ${x.toFixed(0)} photons gives a precision of ${localisationNm(x).toFixed(2)} nm`,
        reveal: (x) => `You chose ${x.toFixed(0)} photons. The answer is 400.`,
        why: 'Localisation precision is s/√N, so improving it by a factor of two costs four times the photons: 400 photons give 7.5 nm, and 2 nm needs 5625. Since an organic dye emits only 10⁵ to 10⁶ photons before bleaching, the whole budget of one fluorophore buys a handful of frames at nanometre precision or thousands at tens of nanometres, and that trade is what sets the time resolution of single-particle tracking. The same arithmetic governs super-resolution, where the diffraction limit is not improved at all — molecules are simply localised one at a time — so a 20 nm image of 10⁴ molecules needs 10⁴ localisations and takes minutes, which is exactly why live-cell super-resolution trades resolution against speed.',
      }),
      sort('Sort these features of a measured mean-squared displacement curve by whether they are physics or instrumental artefact.', ['Physics of the molecule', 'Artefact to be corrected first'], [
        ['A quadratic term in lag time, indicating directed transport', 0],
        ['A power-law exponent below one over two decades of lag time', 0],
        ['A plateau far above the localisation-error floor', 0],
        ['A constant offset equal to four times the squared localisation precision', 1],
        ['A diffusion coefficient biased low by one third of D times the exposure time', 1],
        ['An apparent plateau arising from an immobile subpopulation in an ensemble average', 1],
      ], 'Localisation error adds 4σ² to every displacement and so mimics confinement at short lag, while finite exposure averages motion within the frame and subtracts 4D·t_exp/3, biasing the diffusion coefficient low. Both have exact corrections and both have produced published confinement claims that were instrumental. The third artefact is subtler and has no instrumental fix: an ensemble-averaged curve over a mixture of mobile and immobile molecules plateaus even when no single molecule is confined, because the immobile fraction contributes a constant. The discriminating analysis is per-trajectory, reporting the distribution of single-trajectory diffusion coefficients rather than their mean.'),
    ],
  },
];
