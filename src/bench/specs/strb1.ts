import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Orders of magnitude of conformations for n residues at three states each. */
export const confDecades = (n: number) => n * Math.log10(3);
/** Equilibrium constant for unfolding at ΔG kJ/mol and 298 K, in units of 1e-5. */
export const unfoldedK = (dg: number) => 1e5 * Math.exp((-dg * 1000) / (8.314 * 298));
/** Bragg angle in degrees for copper Kα at a d-spacing of d Å. */
export const braggAngle = (d: number) => (180 / Math.PI) * Math.asin(1.54 / (2 * d));
/** Root-mean-square displacement in Å for a B-factor of b Å². */
export const rmsDisplacement = (b: number) => Math.sqrt(b / (8 * Math.PI * Math.PI));
/** Proton frequency in MHz at a field of b tesla. */
export const protonMhz = (b: number) => 42.58 * b;
/** Ratio of NOE intensities for a distance ratio of x. */
export const noeRatio = (x: number) => x ** 6;

export const STRB_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'strb-u1-1-1',
    title: 'Count the Conformations',
    intro: 'Three states per residue is a gross underestimate, and it is already more conformations than a chain could ever search.',
    rounds: [
      dial({
        prompt: r`At three states per residue, slide the chain length until the number of conformations reaches **10⁴⁷·⁷¹**.`,
        label: 'residues', range: [10, 200], step: 1, start: 50,
        value: confDecades, target: 47.71, tol: 0.1,
        readout: (x) => `10^${confDecades(x).toFixed(2)} conformations`,
        reveal: (x) => `You chose ${x} residues. The answer is 100.`,
        why: 'n log₁₀3 = 47.71 gives n = 100. Sampling that at 10¹³ per second would outlast the universe, which is Levinthal’s point: folding follows a funnel, it does not search.',
      }),
      match('Match each level of protein structure to what defines it.', [
        ['Primary structure', 'The order of residues in the chain'],
        ['Secondary structure', 'Local backbone hydrogen bonding into helices and strands'],
        ['Tertiary structure', 'The three-dimensional fold of one chain'],
        ['Quaternary structure', 'The arrangement of several chains into a complex'],
        ['Rotamer', 'The staggered conformation of one side chain'],
      ], 'Each level is a different scale of the same chain, and each is fixed by a different kind of interaction.'),
    ],
  },
  {
    id: 'strb-u1-1-2',
    title: 'Pay for the Fold',
    intro: 'Stability is a free energy, and a free energy is an exponential in disguise.',
    rounds: [
      dial({
        prompt: r`At 298 K, slide the free energy of unfolding until the equilibrium constant reaches **4.15 × 10⁻⁵**.`,
        label: 'ΔG of unfolding', unit: 'kJ/mol', range: [5, 60], step: 0.01, start: 10,
        value: unfoldedK, target: 4.15, tol: 0.05,
        readout: (x) => `K = ${unfoldedK(x).toFixed(2)} × 10⁻⁵`,
        reveal: (x) => `You chose ${x.toFixed(2)} kJ/mol. The answer is 25 kJ/mol.`,
        why: 'exp(−ΔG/RT) = 4.15 × 10⁻⁵ gives ΔG = 25 kJ/mol, about one molecule in twenty-four thousand unfolded. That is the energy of two or three hydrogen bonds, left over from burying 450 kJ/mol of hydrophobic surface against an almost equal entropic cost.',
      }),
      sort('Sort these statements by whether they describe an α-helix or a β-sheet.', ['α-helix', 'β-sheet'], [
        ['Hydrogen bonds run from residue i to residue i+4 within one segment', 0],
        ['3.6 residues per turn, rising 1.5 Å each', 0],
        ['All its hydrogen bonds are made locally, so it can fold before the rest of the chain', 0],
        ['Hydrogen bonds run between separate strands', 1],
        ['Antiparallel strands give nearly linear bonds and parallel ones slanted bonds', 1],
        ['Its partners may lie far apart in sequence', 1],
      ], 'Both satisfy the same backbone amides; they differ only in whether the partner is four residues away or in another strand entirely.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'strb-u2-2-1',
    title: 'Satisfy Bragg',
    intro: 'Bragg’s law is one equation with three quantities, so fixing two gives the third.',
    rounds: [
      dial({
        prompt: r`With copper Kα at 1.54 Å, slide the d-spacing until first-order reflection occurs at **12.71°**.`,
        label: 'd-spacing', unit: 'Å', range: [1, 10], step: 0.001, start: 6,
        value: braggAngle, target: 12.71, tol: 0.05,
        readout: (x) => `θ = ${braggAngle(x).toFixed(2)}°`,
        reveal: (x) => `You chose ${x.toFixed(3)} Å. The answer is 3.5 Å.`,
        why: 'sin θ = 1.54/(2 × 3.5) = 0.22, so θ = 12.71°. Note the ceiling the same equation imposes: sin θ cannot exceed one, so a 1.54 Å source can never reach a spacing below 0.77 Å.',
      }),
      match('Match each crystallographic term to what it means.', [
        ['Unit cell', 'The repeating box whose translations build the crystal'],
        ['Reciprocal lattice', 'The lattice of diffraction spots, spaced as one over the cell'],
        ['Structure factor', 'The complex amplitude of one reflection, with a phase'],
        ['Bragg angle', 'The angle at which reflection from a set of planes is constructive'],
        ['Resolution', 'The smallest d-spacing for which data were recorded'],
      ], 'Everything on the detector is a property of the cell and its contents; the terms simply name which property.'),
    ],
  },
  {
    id: 'strb-u2-2-2',
    title: 'Spread the Atom',
    intro: 'A B-factor is a displacement in disguise, and the conversion is worth knowing by heart.',
    rounds: [
      dial({
        prompt: r`Slide the B-factor until the root-mean-square displacement reaches **0.71 Å**.`,
        label: 'B-factor', unit: 'Å²', range: [5, 120], step: 0.01, start: 60,
        value: rmsDisplacement, target: 0.71, tol: 0.01,
        readout: (x) => `u = ${rmsDisplacement(x).toFixed(3)} Å`,
        reveal: (x) => `You chose ${x.toFixed(2)} Å². The answer is 40 Å².`,
        why: 'B = 8π²u² gives u = √(40/78.96) = 0.712 Å. A surface loop at B = 90 is spread over more than an ångström, which is why its coordinates should not be read as precisely as a core atom’s.',
      }),
      order('Put the stages of a crystal structure determination in order.', [
        'Grow crystals and screen them for diffraction',
        'Collect a diffraction data set and index, integrate and scale it',
        'Solve the phase problem, by heavy atoms, anomalous scattering or molecular replacement',
        'Compute an electron density map and build a model into it',
        'Refine the model against the data, watching R and R_free',
        'Validate the geometry and deposit the coordinates',
      ], 'Nothing can be built until the phases exist, and nothing can be trusted until the free R says the model generalises beyond the reflections it was fitted to.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'strb-u3-3-1',
    title: 'Tune the Field',
    intro: 'A spectrometer is named by its proton frequency, and that frequency is simply the field times the gyromagnetic ratio.',
    rounds: [
      dial({
        prompt: r`The proton gyromagnetic ratio is 42.58 MHz/T. Slide the field until the proton frequency reaches **600 MHz**.`,
        label: 'magnetic field', unit: 'T', range: [5, 25], step: 0.001, start: 10,
        value: protonMhz, target: 600, tol: 0.5,
        readout: (x) => `${protonMhz(x).toFixed(1)} MHz`,
        reveal: (x) => `You chose ${x.toFixed(3)} T. The answer is about 14.091 T.`,
        why: '600/42.58 = 14.09 T. Doubling the field doubles the separation of two peaks in hertz while leaving their chemical shifts in ppm untouched, which is the entire argument for building bigger magnets.',
      }),
      match('Match each NMR observable to what it reports.', [
        ['Chemical shift', 'The electronic environment of a nucleus'],
        ['Three-bond scalar coupling', 'The intervening torsion angle, through the Karplus relation'],
        ['Nuclear Overhauser effect', 'A through-space distance, as r to the minus sixth'],
        ['Linewidth and T₂', 'How slowly the molecule tumbles, and so its size'],
        ['Residual dipolar coupling', 'The orientation of a bond vector in a common frame'],
      ], 'Each observable answers a different geometric question, which is why a structure needs several of them rather than more of one.'),
    ],
  },
  {
    id: 'strb-u3-3-2',
    title: 'Read the NOE',
    intro: 'The sixth power is what makes an NOE a distance measurement and what makes it a short-range one.',
    rounds: [
      dial({
        prompt: r`NOE intensity goes as $r^{-6}$. Slide the distance ratio until the intensity ratio reaches **64**.`,
        label: 'distance ratio', range: [1, 3], step: 0.0001, start: 1.2,
        value: noeRatio, target: 64, tol: 0.3,
        readout: (x) => `intensity ratio ${noeRatio(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 2.0000.`,
        why: 'The sixth root of 64 is 2. The same compression means an NOE ten times weaker is only 1.47 times further away, and that anything past about 5 Å gives no signal at all.',
      }),
      order('Put the steps of an NMR structure determination in order.', [
        'Express the protein in medium enriched with ¹⁵N and ¹³C',
        'Record multidimensional spectra and assign the resonances',
        'Measure NOE intensities and convert them into distance bounds',
        'Calculate structures that satisfy the bounds and the covalent geometry',
        'Examine the ensemble and compare its spread with relaxation data',
      ], 'Assignment has to come before interpretation: an NOE whose two nuclei are unknown is a distance between nothing and nothing.'),
    ],
  },
];
