import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const R = 8.314462618;
const NA = 6.02214076e23;
const KB = 1.380649e-23;
const QE = 1.602176634e-19;
const EPS0 = 8.8541878128e-12;
const T25 = 298.15;
const KT = KB * T25;
const EW = 78.4;

/** Coulomb energy of two unit charges 0.50 nm apart, in kBT, as a function of relative permittivity. */
export const coulombKT = (eps: number) => (QE * QE) / (4 * Math.PI * EPS0 * 0.5e-9) / KT / eps;
/** Debye length in nanometres for a 1:1 electrolyte of ionic strength i, in mM. */
export const debyeNm = (i: number) => Math.sqrt((EPS0 * EW * KB * T25) / (2 * NA * QE * QE * i)) * 1e9;
/** Zimm–Bragg mean helix run length at s = 1, for a nucleation parameter of sig times 1e-3. */
export const meanHelixRun = (sig: number) => 1 / Math.sqrt(sig * 1e-3);
/** Dissociation constant in nanomolar for a standard binding free energy of g kJ/mol at 298.15 K. */
export const kdNanomolar = (g: number) => Math.exp((g * 1000) / (R * T25)) * 1e9;
/** Bending energy in kBT of a 1.0 um membrane tube of radius rad nm, at a bending modulus of 20 kBT. */
export const tubeBendingKT = (rad: number) => (Math.PI * 20 * 1000) / rad;
/** Born transfer energy in kJ/mol of an ion of radius a nm from water into a core of permittivity 2. */
export const bornKJ = (a: number) => ((QE * QE) / (8 * Math.PI * EPS0 * a * 1e-9)) * (1 / 2 - 1 / EW) * (NA / 1000);

export const BPHY_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'bphy-u1-1-1',
    title: 'Seventy-Eight Reasons a Salt Bridge Is Weak',
    intro: 'The same pair of charges is a covalent-strength bond in vacuum and a thermal flicker in water. One number does all the work.',
    rounds: [
      dial({
        prompt: r`Two unit charges sit 0.50 nm apart. Slide the relative permittivity of the medium until their interaction energy falls to **1.43** $k_BT$ — the value that makes a surface salt bridge negotiable.`,
        label: 'relative permittivity', range: [1, 100], step: 0.01, start: 20,
        value: coulombKT, target: 1.4297432, tol: 0.05,
        readout: (x) => `εr = ${x.toFixed(2)} gives ${coulombKT(x).toFixed(3)} kBT at 0.50 nm`,
        reveal: (x) => `You chose εr ${x.toFixed(2)}. The answer is 78.4 — bulk water at 25 °C.`,
        why: 'The screened Coulomb energy is e²/(4πε0 εr r), so it is simply the vacuum value divided by the permittivity. At 0.50 nm the vacuum value is 112 kBT, which is why ion pairs in the gas phase are unbreakable. Water, at εr = 78.4, cuts that to 1.43 kBT — below the thermal energy, so the pair forms and breaks many times a nanosecond. Inside a protein the local permittivity is 2 to 20, which puts the same pair back at 5 to 56 kBT and makes it a structural element. This single division is the reason surface salt bridges contribute almost nothing to measured protein stability while buried ones are conserved, and it is also why the permittivity assigned to a protein interior is the most contested parameter in computational electrostatics.',
      }),
      sort('Sort these interaction energies by whether they are comparable to the thermal energy at 298 K, or far above it.', ['Within a few kBT of thermal energy', 'Far above thermal energy'], [
        ['Two unit charges 0.5 nm apart in bulk water', 0],
        ['A surface salt bridge measured by mutagenesis', 0],
        ['A single backbone hydrogen bond in water, net of solvation', 0],
        ['Two unit charges 0.5 nm apart in vacuum', 1],
        ['Burying one leucine-sized nonpolar surface', 1],
        ['The Born cost of putting a bare ion in a hydrocarbon core', 1],
      ], 'The first list is the chemistry a cell can reverse at room temperature, and the second is the chemistry it cannot. Note that the hydrogen bond belongs in the first list only because the comparison is made against the solvated unfolded state: the raw hydrogen bond energy in vacuum is about 8 kBT, and nearly all of it is cancelled by the bond the group was already making with water. The hydrophobic burial of one leucine, at 10.9 kBT, is in the second list, and that asymmetry — reversible electrostatics, irreversible burial — is why hydrophobic core packing rather than hydrogen bonding is what pays for a fold.'),
    ],
  },
  {
    id: 'bphy-u1-1-2',
    title: 'Under a Nanometre of Reach',
    intro: 'Electrostatic steering is real, and its range is shorter than most intuitions about it.',
    rounds: [
      dial({
        prompt: r`Slide the ionic strength of a 1:1 electrolyte until the Debye length falls to **0.785 nm** — the screening length of physiological saline.`,
        label: 'ionic strength (mM)', range: [1, 300], step: 0.1, start: 20,
        value: debyeNm, target: 0.7849554, tol: 0.012,
        readout: (x) => `I = ${x.toFixed(1)} mM gives a Debye length of ${debyeNm(x).toFixed(3)} nm`,
        reveal: (x) => `You chose ${x.toFixed(1)} mM. The answer is 150 mM — the ionic strength of extracellular fluid.`,
        why: 'The Debye length scales as the inverse square root of ionic strength, so it falls from 3.04 nm at 10 mM to 0.785 nm at 150 mM — a factor of 3.87 for a fifteenfold change in salt. The consequence is that at physiological salt a charge is screened over less than the diameter of two water molecules, and at 2 nm its potential is already down to 7.8 % of the unscreened value. Electrostatic rate enhancements of one to two orders of magnitude in protein association are therefore real but short-ranged, and they collapse as the salt is raised, which is the standard experimental signature. Any mechanism that requires a charge to be felt across 5 nm of saline is asking for a factor of e^(−6.4), or 0.0017, and will not work.',
      }),
      order('Put these steps in the order in which they build the Poisson–Boltzmann description of a charged surface.', [
        'Write the mobile ion density as a Boltzmann distribution in the local potential',
        'Substitute that density into Poisson’s equation to get a nonlinear differential equation',
        'Identify the thermal voltage kBT/e as the scale at which the nonlinearity matters',
        'Solve exactly for a planar surface to get the Gouy–Chapman profile',
        'Linearise the sinh for small potentials to recover the Debye–Hückel exponential',
        'Check the surface potential against kBT/e before trusting the linearised form',
      ], 'The order matters because the usual mistake is to start at step five. Debye–Hückel is not an independent theory; it is the small-potential limit of the equation built in steps one and two, and the limit is only legitimate once step three has been evaluated and step six has been checked. Doing it in this order makes the failure mode visible: a lipid membrane at 100 mV is four thermal voltages, where the linearised potential is wrong by nearly 30 % at its worst point and the surface charge inferred from the Grahame relation is wrong by 76 %. Note also that step four is available in closed form, so for a planar geometry there is no computational excuse for linearising at all.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'bphy-u2-2-1',
    title: 'One Parameter, Two Consequences',
    intro: 'In a helix–coil chain the cost of starting a run sets both how long runs are and how sharp the transition is.',
    rounds: [
      dial({
        prompt: r`Slide the Zimm–Bragg nucleation parameter until the mean helical run length at $s = 1$ reaches **31.6 residues**.`,
        label: 'nucleation parameter (×10⁻³)', range: [0.1, 10], step: 0.001, start: 5,
        value: meanHelixRun, target: 31.6227766, tol: 0.4,
        readout: (x) => `σ = ${(x * 1e-3).toExponential(3)} gives a mean run of ${meanHelixRun(x).toFixed(2)} residues`,
        reveal: (x) => `You chose σ = ${(x * 1e-3).toExponential(3)}. The answer is 1.0 × 10⁻³.`,
        why: 'At the transition midpoint the mean helical run length is the inverse square root of the nucleation parameter, so making nucleation ten times harder lengthens the runs by a factor of 3.16 and sharpens the transition by the same factor, since the midpoint slope is 1/(4√σ). One parameter controlling both quantities is the signature of a nucleation-limited process: the penalty that makes a run expensive to start also makes it expensive to interrupt, so there are few boundaries along the chain and the residues between them respond together. The practical use is inverse — measure the sharpness of a helix–coil transition and you have measured σ, with no need to resolve a single run.',
      }),
      match('Match each departure from ideal two-state behaviour to what it indicates.', [
        ['van’t Hoff enthalpy well below the calorimetric enthalpy', 'The molecule melts in more than one piece'],
        ['van’t Hoff enthalpy roughly twice the calorimetric enthalpy', 'Molecules melt in pairs, so the species is a dimer'],
        ['Two probes giving the same Tm but different widths', 'Different regions report different transitions'],
        ['A chevron plot with a rollover at high denaturant', 'A change in the rate-limiting step or a broad barrier'],
        ['A melt that fits well but gives a stability wrong at 25 °C', 'The heat capacity change has been neglected'],
      ], 'Every entry here is a quantitative test rather than an impression, which is the point: a sharp-looking melt is consistent with a hidden intermediate populated to 15 %, so sharpness alone proves nothing. The enthalpy ratio is the strongest single test because it compares the size of the melting unit with the size of the molecule, and it is informative in both directions — below one means fragmentation, above one means association. The probe-dependence test is the cheapest and is skipped most often. The heat capacity entry is a reminder that a fit can be excellent at Tm and badly wrong extrapolated 35 K away, because neglecting ΔCp turns a curved ΔG(T) into a straight line.'),
    ],
  },
  {
    id: 'bphy-u2-2-2',
    title: 'Nanomolar Is Forty Kilojoules',
    intro: 'An affinity and a free energy are the same statement. Having the conversion by heart is most of what binding thermodynamics asks of you.',
    rounds: [
      dial({
        prompt: r`Slide the standard binding free energy until the dissociation constant reaches **98.2 nM** at 298.15 K.`,
        label: 'binding free energy (kJ/mol)', range: [-60, -20], step: 0.001, start: -50,
        value: kdNanomolar, target: 98.2433554, tol: 1.2,
        readout: (x) => `ΔG° = ${x.toFixed(3)} kJ/mol gives Kd = ${kdNanomolar(x).toFixed(2)} nM`,
        reveal: (x) => `You chose ${x.toFixed(3)} kJ/mol. The answer is −40.0 kJ/mol.`,
        why: 'Kd = exp(ΔG°/RT), so every factor of ten in affinity is RT·ln10 = 5.71 kJ/mol. Three landmarks are worth memorising: micromolar is about −34 kJ/mol, nanomolar about −40 (precisely, −40 gives 98 nM), and picomolar about −68. Set against a buried hydrogen bond worth a few kJ/mol and a buried leucine worth around 27 kJ/mol of hydrophobic surface energy, a nanomolar binder is a handful of well-placed contacts rather than an extraordinary construction — which is exactly why antibody affinity maturation routinely climbs four orders of magnitude on a small number of mutations, and why a single buried-charge mutation can cost three orders of magnitude.',
      }),
      sort('Sort these statements by whether they are fixed by the dissociation constant alone, or require the individual rate constants.', ['Fixed by Kd alone', 'Requires kon and koff separately'], [
        ['The occupancy of a site at a given ligand concentration at equilibrium', 0],
        ['The standard binding free energy', 0],
        ['The fraction bound at saturating ligand', 0],
        ['How long a single complex lasts once formed', 1],
        ['Whether the complex equilibrates within a ten-second experiment', 1],
        ['How much the association is accelerated by electrostatic steering', 1],
      ], 'The division here is the one most often blurred in practice. Everything thermodynamic — occupancy, free energy, saturation — depends only on the ratio koff/kon, so two complexes with identical Kd are thermodynamically indistinguishable. Everything about time depends on the rates themselves, and they can differ by three orders of magnitude at fixed Kd: a 98 nM binder with a diffusion-limited on-rate dissociates in 13 ms, and the same affinity with kon = 1e6 M⁻¹s⁻¹ lasts 10.2 s. For a receptor blocker or an imaging label the second column is what matters, which is why residence time has displaced affinity as the design objective in parts of pharmacology.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'bphy-u3-3-1',
    title: 'A Sphere Costs the Same at Any Size; a Tube Does Not',
    intro: 'The bending energy of a closed vesicle is independent of its radius. Pull the same membrane into a tube and the radius comes back.',
    rounds: [
      dial({
        prompt: r`A 1.0 µm membrane tube is pulled at a bending modulus of 20 $k_BT$. Slide its radius until the bending energy reaches **2513** $k_BT$.`,
        label: 'tube radius (nm)', range: [5, 100], step: 0.01, start: 50,
        value: tubeBendingKT, target: 2513.2741, tol: 12,
        readout: (x) => `R = ${x.toFixed(2)} nm gives πκL/R = ${tubeBendingKT(x).toFixed(0)} kBT`,
        reveal: (x) => `You chose ${x.toFixed(2)} nm. The answer is 25 nm.`,
        why: 'For a cylinder the mean curvature is 1/2R and the area is 2πRL, so the Helfrich energy is πκL/R — it grows as the tube is made thinner, and it grows linearly with length. That is the opposite of a sphere, where the 1/R² energy density and the R² area cancel exactly to give 8πκ = 503 kBT at any radius. The contrast explains two observations at once: vesicle budding has no bending-imposed size threshold, so transport vesicle size is set by tension and coat geometry instead; while a membrane tether has a well-defined equilibrium radius √(κ/2σ) that falls as tension rises, and a holding force 2π√(2κσ) that is the standard route to measuring κ.',
      }),
      order('Put these steps in the order of a micropipette aspiration measurement of a bilayer’s two elastic moduli.', [
        'Apply a small suction so the vesicle is just held, with its undulations still thermally excited',
        'Record apparent area change as tension is raised through the sub-0.5 mN/m range',
        'Fit the logarithmic dependence of apparent area on tension to extract the bending modulus',
        'Raise the tension above about 0.5 mN/m, where the undulations are already flattened',
        'Fit the linear dependence of area strain on tension to extract the area expansion modulus',
        'Stop below about 7.5 mN/m, the lytic tension at which the bilayer ruptures',
      ], 'The experiment measures two different physical processes in two tension ranges, which is why one preparation yields both moduli. At low tension the apparent area change is entropic: the membrane is not stretching, it is being unwrinkled, and the coefficient of the logarithm is kBT/8πκ. Above the crossover the undulations are gone and the response is genuinely elastic, with slope 1/K_A. The final step is a real constraint, not a precaution: at 3 % area strain and K_A = 250 mN/m the tension is already 7.5 mN/m, so the whole elastic range available before rupture is a few per cent of area, which is also why cells get extra area from reservoirs rather than by stretching.'),
    ],
  },
  {
    id: 'bphy-u3-3-2',
    title: 'Why an Ion Needs a Protein',
    intro: 'The dielectric cost of putting a bare charge in a hydrocarbon core is the reason channels exist.',
    rounds: [
      dial({
        prompt: r`Slide the ionic radius until the Born cost of moving the ion from water into a core of permittivity 2 reaches **169 kJ/mol**.`,
        label: 'ionic radius (nm)', range: [0.1, 1], step: 0.0001, start: 0.5,
        value: bornKJ, target: 169.23898, tol: 1.2,
        readout: (x) => `a = ${x.toFixed(4)} nm gives a Born transfer energy of ${bornKJ(x).toFixed(1)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(4)} nm. The answer is 0.20 nm — about the size of a hydrated-shell-stripped alkali ion.`,
        why: 'The Born energy goes as 1/a, so a small ion pays more: halving the radius doubles the cost. At 0.20 nm the transfer from water to a hydrocarbon core is 169 kJ/mol, which is 68 kBT and a Boltzmann factor of 10⁻²⁹·⁶. For comparison, a 100 mV membrane potential offers a unit charge only 9.65 kJ/mol, seventeen times too little, so no plausible driving force gets a bare ion across. This is simultaneously why a bilayer can hold an electrochemical gradient for hours and why a channel cannot work by simply providing a void: it must re-solvate the ion with its own carbonyls, and the few kJ/mol by which that re-solvation fits one ion better than another is what selectivity is.',
      }),
      match('Match each membrane observation to the quantity that explains it.', [
        ['A single cis double bond lowers the melting point by 60 K or more', 'Chain packing is disrupted by the kink in the tail'],
        ['Cholesterol broadens and then abolishes the main transition', 'It orders the fluid phase and disorders the gel phase'],
        ['A 20 nm raft holds about 970 lipids but has a boundary energy of a few kBT', 'Line tension is too small to stabilise the domain'],
        ['Permeabilities of small neutral solutes span six orders of magnitude', 'The partition coefficient dominates the product KD/d'],
        ['A bare ion essentially never crosses a bilayer', 'The Born transfer energy is 68 kBT'],
      ], 'Each of these is a case where a single number decides the qualitative behaviour. The raft entry is the one worth dwelling on: 970 lipids is plenty for a well-defined composition, since compositional fluctuations go as the inverse square root and are only about 3 %, but a few piconewtons of line tension around a 63 nm perimeter gives a boundary energy comparable to kBT, so the domain is created and destroyed thermally. That is why nanoscale rafts are expected to be real, compositionally distinct and short-lived all at once, and why single-particle tracking rather than microscopy is the tool that sees them.'),
    ],
  },
];
