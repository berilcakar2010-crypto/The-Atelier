import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Standard error of a mean with standard deviation 4 and n replicates. */
export const stdErr = (n: number) => 4 / Math.sqrt(n);
/** Surface-to-volume ratio (μm⁻¹) of a cube of side s (μm). */
export const cubeRatio = (s: number) => 6 / s;
/** Percentage of carbon-14 left after t years (half-life 5730 years). */
export const c14Left = (t: number) => 100 * 0.5 ** (t / 5730);
/** Mass (kDa) of a protein of n residues at 110 Da each. */
export const proteinMass = (n: number) => 0.11 * n;
/** Light-microscope resolution (nm) at 550 nm for numerical aperture NA. */
export const resolution = (na: number) => 550 / (2 * na);
/** Solute potential (MPa) of sucrose at concentration C (M) and 295 K. */
export const sucrosePsi = (C: number) => -C * 0.008314 * 295;
/** Michaelis–Menten rate as a fraction of V_max for K_m = 2 mM. */
export const mmFraction = (s: number) => s / (2 + s);
/** Photon energy (eV) at wavelength λ (nm). */
export const photonEV = (lam: number) => (6.626e-34 * 2.998e8) / (lam * 1e-9 * 1.602e-19);

export const GBIO_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'gbio-u1-1-1',
    title: 'Size an Experiment',
    intro: 'Plant heights vary with standard deviation 4 cm. The standard error of the mean is 4/√n.',
    rounds: [
      dial({
        prompt: r`Slide the number of replicates until the standard error is **0.5 cm**.`,
        label: 'n', range: [4, 200], step: 1, start: 16,
        value: stdErr, target: 0.5, tol: 0.01,
        readout: (x) => `SE = ${stdErr(x).toFixed(3)} cm`,
        reveal: (x) => `You chose n = ${x}. The answer is 64.`,
        why: 'Halving the error from 1 cm needs four times the replicates.',
      }),
      order('Put the steps of a scientific investigation in order.', [
        'Make an observation',
        'Ask a question',
        'Propose a testable hypothesis',
        'Predict what an experiment should show',
        'Run a controlled experiment',
        'Analyse the data and draw a conclusion',
      ], 'Each step builds on the last; conclusions lead to new questions.'),
    ],
  },
  {
    id: 'gbio-u1-1-2',
    title: 'Grow a Cell',
    intro: 'A cube of side s has surface-to-volume ratio 6/s.',
    rounds: [
      dial({
        prompt: r`Slide the side length until the ratio falls to **0.5 μm⁻¹**.`,
        label: 's', unit: 'μm', range: [1, 50], step: 0.01, start: 4,
        value: cubeRatio, target: 0.5, tol: 0.005,
        readout: (x) => `A/V = ${cubeRatio(x).toFixed(4)} μm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(2)} μm. The answer is 12 μm.`,
        why: '6/s = 0.5 gives s = 12 μm.',
      }),
      order('Put these levels of organisation in order, smallest first.', [
        'Molecule',
        'Organelle',
        'Cell',
        'Tissue',
        'Organ',
        'Organism',
      ], 'Each level is built from the one before.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'gbio-u2-2-1',
    title: 'Date a Bone',
    intro: 'Carbon-14 halves every 5730 years.',
    rounds: [
      dial({
        prompt: r`Slide the age until only **10 %** of the carbon-14 is left.`,
        label: 't', unit: 'years', range: [0, 50000], step: 1, start: 5730,
        value: c14Left, target: 10, tol: 0.05,
        readout: (x) => `${c14Left(x).toFixed(3)} % left`,
        reveal: (x) => `You chose ${x} years. The answer is about 19 035 years.`,
        why: 't = 5730 × log₂ 10.',
      }),
      sort('Sort these substances by how they behave in water.', ['Hydrophilic', 'Hydrophobic'], [
        ['Glucose', 0],
        ['Sodium chloride', 0],
        ['The amino acid glycine', 0],
        ['A triglyceride fat', 1],
        ['Beeswax', 1],
        ['Octane', 1],
      ], 'Polar and charged substances dissolve; non-polar ones do not.'),
    ],
  },
  {
    id: 'gbio-u2-2-2',
    title: 'Build a Protein',
    intro: 'An average amino-acid residue weighs about 110 Da.',
    rounds: [
      dial({
        prompt: r`Slide the chain length until the protein weighs **55 kDa**.`,
        label: 'n', unit: 'residues', range: [50, 1000], step: 1, start: 300,
        value: proteinMass, target: 55, tol: 0.05,
        readout: (x) => `${proteinMass(x).toFixed(2)} kDa`,
        reveal: (x) => `You chose ${x} residues. The answer is 500.`,
        why: '55 000/110 = 500.',
      }),
      match('Match each kind of monomer with the bond that joins it into a polymer.', [
        ['Monosaccharides', 'Glycosidic bond'],
        ['Amino acids', 'Peptide bond'],
        ['Nucleotides', 'Phosphodiester bond'],
        ['Fatty acids and glycerol', 'Ester bond'],
      ], 'Each bond forms by dehydration synthesis.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'gbio-u3-3-1',
    title: 'Focus a Lens',
    intro: 'A light microscope resolves about λ/(2NA); here λ = 550 nm.',
    rounds: [
      dial({
        prompt: r`Slide the numerical aperture until the resolution is **250 nm**.`,
        label: 'NA', range: [0.1, 1.5], step: 0.001, start: 1.4,
        value: resolution, target: 250, tol: 1,
        readout: (x) => `d = ${resolution(x).toFixed(2)} nm`,
        reveal: (x) => `You chose NA = ${x.toFixed(3)}. The answer is 1.1.`,
        why: 'NA = 550/(2 × 250).',
      }),
      sort('Sort these features by the kind of cell that has them.', ['Prokaryotic only', 'Eukaryotic only'], [
        ['A nucleoid with no membrane', 0],
        ['A peptidoglycan cell wall', 0],
        ['A single circular chromosome as its main genome', 0],
        ['A membrane-bound nucleus', 1],
        ['Mitochondria', 1],
        ['An endoplasmic reticulum', 1],
      ], 'Eukaryotes have membrane-bound organelles; prokaryotes do not.'),
    ],
  },
  {
    id: 'gbio-u3-3-2',
    title: 'Balance a Cell',
    intro: 'Sucrose lowers water potential by ψs = −CRT; here T = 295 K.',
    rounds: [
      dial({
        prompt: r`Slide the sucrose concentration until ψs is **−0.500 MPa**.`,
        label: 'C', unit: 'M', range: [0, 1], step: 0.0001, start: 0.1,
        value: sucrosePsi, target: -0.5, tol: 0.002,
        readout: (x) => `ψs = ${sucrosePsi(x).toFixed(4)} MPa`,
        reveal: (x) => `You chose ${x.toFixed(4)} M. The answer is about 0.2039 M.`,
        why: 'C = 0.5/(0.008314 × 295).',
      }),
      match('Match each kind of transport with an example.', [
        ['Simple diffusion', 'O₂ crossing the lipid bilayer'],
        ['Facilitated diffusion', 'Glucose moving down its gradient through a carrier'],
        ['Primary active transport', 'The sodium–potassium pump'],
        ['Secondary active transport', 'The sodium–glucose symporter'],
        ['Endocytosis', 'A cell engulfing a large particle'],
      ], 'Downhill needs no energy; uphill needs ATP or another gradient.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'gbio-u4-4-1',
    title: 'Saturate an Enzyme',
    intro: 'An enzyme with K_m = 2 mM runs at v/V_max = [S]/(K_m + [S]).',
    rounds: [
      dial({
        prompt: r`Slide the substrate concentration until the enzyme runs at **90 %** of V_max.`,
        label: '[S]', unit: 'mM', range: [0, 50], step: 0.01, start: 2,
        value: mmFraction, target: 0.9, tol: 0.002,
        readout: (x) => `v/V_max = ${mmFraction(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(2)} mM. The answer is 18 mM.`,
        why: '[S] = 9K_m.',
      }),
      sort('Sort these reactions by their free-energy change under cell conditions.', ['Exergonic', 'Endergonic'], [
        ['Hydrolysis of ATP', 0],
        ['Oxidation of glucose to CO₂', 0],
        ['Hydrolysis of a peptide bond', 0],
        ['Joining amino acids into a protein', 1],
        ['Making ATP from ADP and phosphate', 1],
        ['Making glucose from CO₂ and water', 1],
      ], 'Breaking down releases energy; building up needs it.'),
    ],
  },
  {
    id: 'gbio-u4-4-2',
    title: 'Pick a Colour',
    intro: 'A photon of wavelength λ carries hc/λ.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength until each photon carries **2.50 eV**.`,
        label: 'λ', unit: 'nm', range: [300, 800], step: 0.1, start: 680,
        value: photonEV, target: 2.5, tol: 0.005,
        readout: (x) => `E = ${photonEV(x).toFixed(4)} eV`,
        reveal: (x) => `You chose ${x.toFixed(1)} nm. The answer is about 496 nm, blue-green light.`,
        why: 'Shorter wavelengths carry more energy, since λ = hc/E.',
      }),
      sort('Sort these stages by where they happen in a eukaryotic cell.', ['Cytosol', 'Mitochondrion'], [
        ['Glycolysis', 0],
        ['Lactic acid fermentation', 0],
        ['Alcoholic fermentation (in yeast)', 0],
        ['Pyruvate oxidation', 1],
        ['The citric acid cycle', 1],
        ['Oxidative phosphorylation', 1],
      ], 'Glycolysis and fermentation are cytosolic; the rest of aerobic respiration is mitochondrial.'),
    ],
  },
];
