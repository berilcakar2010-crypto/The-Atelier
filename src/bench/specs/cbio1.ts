import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Concentration (μM) of n molecules in a 1.5708 μm³ bacterium. */
export const ecoliConc = (n: number) => (n / (6.022e23 * 1.5708e-15)) * 1e6;
/** Relative centrifugal force (× g) at 10 cm for a speed in rpm. */
export const rcf = (rpm: number) => 1.118e-5 * 10 * rpm ** 2;
/** Percentage of a 5000 μm³ cell taken by a spherical nucleus of diameter d (μm). */
export const nucleusShare = (d: number) => (100 * (Math.PI / 6) * d ** 3) / 5000;
/** Lipids (thousands) in a vesicle of outer diameter d (nm), 5 nm bilayer, 0.65 nm² per lipid. */
export const vesicleLipids = (d: number) => (4 * Math.PI * ((d / 2) ** 2 + (d / 2 - 5) ** 2)) / 0.65 / 1000;
/** Length (nm) of an α-helix of n residues. */
export const helixLength = (n: number) => 0.15 * n;
/** RMS lateral displacement (μm) in 10 s for diffusion coefficient D (μm²/s). */
export const rmsDisp = (D: number) => Math.sqrt(4 * D * 10);
/** Current (pA) through a 20 pS channel with driving force V (mV). */
export const chanCurrent = (V: number) => 0.02 * V;
/** Free energy (kJ/mol) to export Ca²⁺ to 1 mM from c (μM) inside across −70 mV at 310 K. */
export const caCost = (c: number) => (8.314 * 310 * Math.log(1000 / c) + 2 * 96485 * 0.07) / 1000;
/** Membrane area (nm²) of a vesicle of diameter d (nm). */
export const vesArea = (d: number) => Math.PI * d ** 2;
/** Capacitance (pF) added by n fusing 100 nm vesicles at 1 μF/cm². */
export const capSteps = (n: number) => n * Math.PI * 1e-10 * 1e-6 * 1e12;

export const CBIO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'cbio-u1-1-1',
    title: 'Count the Copies',
    intro: 'An E. coli cell holds about 1.57 μm³. Each molecule inside adds about 1.06 nM.',
    rounds: [
      dial({
        prompt: r`Slide the number of copies until a protein is at **1.00 μM** in the cell.`,
        label: 'copies', range: [0, 3000], step: 1, start: 300,
        value: ecoliConc, target: 1, tol: 0.01,
        readout: (x) => `c = ${ecoliConc(x).toFixed(4)} μM`,
        reveal: (x) => `You chose ${x} copies. The answer is about 946.`,
        why: 'n = c N_A V = 10⁻⁶ × 6.022 × 10²³ × 1.57 × 10⁻¹⁵ ≈ 946.',
      }),
      sort('Sort these structures by where they are found.', ['Prokaryotes and eukaryotes', 'Eukaryotes only'], [
        ['Ribosomes', 0],
        ['A plasma membrane', 0],
        ['DNA as genetic material', 0],
        ['A nucleus', 1],
        ['An endoplasmic reticulum', 1],
        ['A Golgi apparatus', 1],
      ], 'All cells share a membrane, ribosomes and DNA; membrane-bound organelles are eukaryotic.'),
    ],
  },
  {
    id: 'cbio-u1-1-2',
    title: 'Spin the Rotor',
    intro: 'RCF = 1.118 × 10⁻⁵ × r × rpm², here with r = 10 cm.',
    rounds: [
      dial({
        prompt: r`Slide the speed until the rotor gives **10 000 g**, enough to pellet mitochondria.`,
        label: 'speed', unit: 'rpm', range: [1000, 20000], step: 10, start: 3000,
        value: rcf, target: 10000, tol: 50,
        readout: (x) => `RCF = ${rcf(x).toFixed(0)} g`,
        reveal: (x) => `You chose ${x} rpm. The answer is about 9460 rpm.`,
        why: 'Force grows with the square of the speed, so ten times the force needs about 3.2 times the rpm.',
      }),
      order('Put these in the order they pellet during differential centrifugation, first to last.', [
        'Nuclei (about 1000 g)',
        'Mitochondria (about 10 000 g)',
        'Microsomes (about 100 000 g)',
        'Ribosomes (hours at higher force)',
      ], 'Larger, denser particles sediment at lower forces.'),
    ],
  },
  {
    id: 'cbio-u1-1-3',
    title: 'Size a Nucleus',
    intro: 'A liver cell has a volume of 5000 μm³. A nucleus of diameter d occupies (π/6)d³.',
    rounds: [
      dial({
        prompt: r`Slide the diameter until the nucleus takes **5.00 %** of the cell.`,
        label: 'd', unit: 'μm', range: [2, 15], step: 0.01, start: 6,
        value: nucleusShare, target: 5, tol: 0.05,
        readout: (x) => `share = ${nucleusShare(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)} μm. The answer is about 7.82 μm.`,
        why: 'Volume grows as the cube of the diameter.',
      }),
      match('Match each organelle to its main job.', [
        ['Rough ER', 'Making secreted and membrane proteins'],
        ['Golgi apparatus', 'Modifying and sorting proteins'],
        ['Lysosome', 'Digesting macromolecules at low pH'],
        ['Mitochondrion', 'Making most of the ATP'],
        ['Peroxisome', 'Breaking down fatty acids and peroxides'],
      ], 'Each compartment specialises in a set of reactions.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'cbio-u2-2-1',
    title: 'Fill a Liposome',
    intro: 'A vesicle bilayer is 5 nm thick, and each lipid takes 0.65 nm² in each leaflet.',
    rounds: [
      dial({
        prompt: r`Slide the vesicle’s outer diameter until it holds **100 000 lipids**.`,
        label: 'd', unit: 'nm', range: [20, 300], step: 0.01, start: 100,
        value: vesicleLipids, target: 100, tol: 0.2,
        readout: (x) => `lipids = ${vesicleLipids(x).toFixed(2)} thousand`,
        reveal: (x) => `You chose ${x.toFixed(2)} nm. The answer is about 107 nm.`,
        why: 'Both leaflets count: the outer at radius d/2, the inner 5 nm further in.',
      }),
      sort('Sort these parts of membrane lipids.', ['Polar head region', 'Hydrophobic tail region'], [
        ['The phosphate group', 0],
        ['A choline head group', 0],
        ['A serine head group', 0],
        ['A palmitate chain', 1],
        ['An oleate chain', 1],
        ['The terminal methyl groups', 1],
      ], 'Heads face the water; hydrocarbon chains fill the core.'),
    ],
  },
  {
    id: 'cbio-u2-2-2',
    title: 'Span the Core',
    intro: 'An α-helix rises 0.15 nm per residue.',
    rounds: [
      dial({
        prompt: r`Slide the number of residues until the helix spans **3.0 nm**.`,
        label: 'residues', range: [5, 40], step: 1, start: 10,
        value: helixLength, target: 3, tol: 0.01,
        readout: (x) => `length = ${helixLength(x).toFixed(2)} nm`,
        reveal: (x) => `You chose ${x} residues. The answer is 20.`,
        why: 'About 20 hydrophobic residues cross the hydrophobic core.',
      }),
      sort('Sort these membrane proteins.', ['Integral', 'Peripheral'], [
        ['A seven-helix receptor', 0],
        ['A potassium channel', 0],
        ['A bacterial β-barrel porin', 0],
        ['Spectrin bound under the red-cell membrane', 1],
        ['Cytochrome c on the outer face of the inner mitochondrial membrane', 1],
        ['A protein released by a high-salt wash', 1],
      ], 'Integral proteins enter the core; peripheral ones sit on the surface.'),
    ],
  },
  {
    id: 'cbio-u2-2-3',
    title: 'Wander the Membrane',
    intro: 'In two dimensions ⟨r²⟩ = 4Dt. Watch for 10 seconds.',
    rounds: [
      dial({
        prompt: r`Slide the diffusion coefficient until the RMS displacement in 10 s is **5.00 μm**.`,
        label: 'D', unit: 'μm²/s', range: [0.01, 5], step: 0.001, start: 1,
        value: rmsDisp, target: 5, tol: 0.02,
        readout: (x) => `RMS = ${rmsDisp(x).toFixed(3)} μm`,
        reveal: (x) => `You chose ${x.toFixed(3)} μm²/s. The answer is 0.625.`,
        why: 'Displacement grows as √D, so D = r²/(4t).',
      }),
      sort('Sort these changes by their effect on membrane fluidity.', ['Increases fluidity', 'Decreases fluidity'], [
        ['More cis double bonds in the tails', 0],
        ['Shorter fatty-acid tails', 0],
        ['Warming the membrane', 0],
        ['Longer fatty-acid tails', 1],
        ['Fully saturated tails', 1],
        ['Cooling the membrane', 1],
      ], 'Loose packing means a more fluid membrane.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'cbio-u3-3-1',
    title: 'Open a Channel',
    intro: 'A 20 pS channel passes i = γ(V − E).',
    rounds: [
      dial({
        prompt: r`Slide the driving force until the channel passes **2.00 pA**.`,
        label: 'V − E', unit: 'mV', range: [0, 150], step: 1, start: 60,
        value: chanCurrent, target: 2, tol: 0.02,
        readout: (x) => `i = ${chanCurrent(x).toFixed(2)} pA`,
        reveal: (x) => `You chose ${x} mV. The answer is 100 mV.`,
        why: 'Current is proportional to driving force (Ohm’s law).',
      }),
      match('Match each membrane protein to its kind.', [
        ['Aquaporin', 'Water channel'],
        ['Voltage-gated K⁺ channel', 'Gated ion channel'],
        ['GLUT glucose transporter', 'Uniporter'],
        ['Na⁺–glucose cotransporter', 'Symporter'],
        ['Na⁺/Ca²⁺ exchanger', 'Antiporter'],
      ], 'Channels form pores; carriers move one, two the same way, or two opposite ways.'),
    ],
  },
  {
    id: 'cbio-u3-3-2',
    title: 'Pump the Calcium',
    intro: 'Exporting Ca²⁺ to 1 mM outside across −70 mV costs RT ln(1000/c) + 2F(0.07), with c in μM.',
    rounds: [
      dial({
        prompt: r`Slide the cytosolic Ca²⁺ level until export costs **40.0 kJ/mol**.`,
        label: '[Ca²⁺] in', unit: 'μM', range: [0.01, 1], step: 0.0001, start: 0.1,
        value: caCost, target: 40, tol: 0.05,
        readout: (x) => `ΔG = ${caCost(x).toFixed(3)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(4)} μM. The answer is about 0.0343 μM.`,
        why: 'Lower cytosolic Ca²⁺ means a steeper gradient to pump against.',
      }),
      order('Put the steps of the Na⁺/K⁺ pump cycle in order.', [
        'Three Na⁺ bind from the cytosol',
        'ATP phosphorylates the pump',
        'The pump opens outwards and releases Na⁺',
        'Two K⁺ bind from outside',
        'The phosphate is released',
        'The pump opens inwards and releases K⁺',
      ], 'Phosphorylation and dephosphorylation flip the pump between its two shapes.'),
    ],
  },
  {
    id: 'cbio-u3-3-3',
    title: 'Bud a Vesicle',
    intro: 'A vesicle of diameter d carries πd² of membrane.',
    rounds: [
      dial({
        prompt: r`Slide the diameter until the vesicle carries **10 000 nm²** of membrane.`,
        label: 'd', unit: 'nm', range: [20, 200], step: 0.01, start: 50,
        value: vesArea, target: 10000, tol: 20,
        readout: (x) => `A = ${vesArea(x).toFixed(0)} nm²`,
        reveal: (x) => `You chose ${x.toFixed(2)} nm. The answer is about 56.4 nm.`,
        why: 'Area grows as the square of the diameter.',
      }),
      order('Put the stops of a secreted protein in order.', [
        'Ribosome on the rough ER',
        'ER lumen',
        'COPII vesicle',
        'Cis-Golgi',
        'Trans-Golgi',
        'Secretory vesicle fusing with the plasma membrane',
      ], 'The secretory pathway runs from the ER through the Golgi to the surface.'),
    ],
  },
  {
    id: 'cbio-u3-3-4',
    title: 'Count the Fusions',
    intro: 'Each 100 nm vesicle that fuses adds about 0.314 fF of membrane capacitance.',
    rounds: [
      dial({
        prompt: r`Slide the number of fusions until capacitance rises by **0.500 pF**.`,
        label: 'fusions', range: [0, 5000], step: 1, start: 1000,
        value: capSteps, target: 0.5, tol: 0.002,
        readout: (x) => `ΔC = ${capSteps(x).toFixed(4)} pF`,
        reveal: (x) => `You chose ${x}. The answer is about 1592.`,
        why: 'Capacitance is proportional to membrane area.',
      }),
      sort('Sort these events.', ['Endocytosis', 'Exocytosis'], [
        ['A macrophage engulfs a bacterium', 0],
        ['LDL enters through clathrin-coated pits', 0],
        ['A cell takes in droplets of fluid', 0],
        ['A gland cell releases a hormone after a Ca²⁺ rise', 1],
        ['A nerve terminal releases transmitter', 1],
        ['New membrane proteins reach the cell surface', 1],
      ], 'Endocytosis brings material in; exocytosis sends it out.'),
    ],
  },
];
