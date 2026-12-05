import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Minutes to clear a particle 9 cm down the trachea at v cm/min. */
export const clearMin = (v: number) => 9 / v;
/** Rate factor of a Q10 = 2 reaction at core temperature T °C, relative to 37 °C. */
export const feverFactor = (T: number) => 2 ** ((T - 37) / 10);
/** Molar concentration (μM) of IgG at c mg/mL, taking 150 kDa. */
export const iggMicromolar = (c: number) => (c * 1e6) / 150000;
/** Percentage occupancy at 30 nM free antigen for a dissociation constant of kd nM. */
export const occupancy30 = (kd: number) => (100 * 30) / (30 + kd);
/** Heavy-chain combinations for 40 V, d D and 6 J segments. */
export const heavyCombos = (d: number) => 40 * d * 6;
/** Percentage of V regions still unmutated after 8 divisions over 350 bp at rate mu. */
export const unmutatedPct = (mu: number) => 100 * Math.exp(-mu * 350 * 8);

export const IMM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'imm-u1-1-1',
    title: 'Clear the Airway',
    intro: 'The mucociliary escalator is a conveyor belt, so clearance time is simply distance over speed.',
    rounds: [
      dial({
        prompt: r`A particle lands 9 cm down the trachea. Slide the escalator speed until it is cleared in **6 minutes**.`,
        label: 'mucus speed', unit: 'cm/min', range: [0.1, 3], step: 0.001, start: 0.6,
        value: clearMin, target: 6, tol: 0.05,
        readout: (x) => `cleared in ${clearMin(x).toFixed(2)} min`,
        reveal: (x) => `You chose ${x.toFixed(3)} cm/min. The answer is 1.5 cm/min.`,
        why: '9/v = 6 gives v = 1.5 cm/min. The real escalator runs near 1 cm/min, so most of what we inhale is swallowed within about ten minutes and never meets a lymphocyte.',
      }),
      sort('Sort these defences by whether they are physical or chemical.', ['Physical', 'Chemical'], [
        ['Shedding of the outer layer of the epidermis', 0],
        ['The mucociliary escalator carrying mucus upward', 0],
        ['Tears flushing the surface of the eye', 0],
        ['Lysozyme hydrolysing peptidoglycan', 1],
        ['Gastric acid at pH 2', 1],
        ['Defensins forming pores in microbial membranes', 1],
      ], 'A physical defence removes or blocks; a chemical one attacks a molecule. Both are innate, and both act before any lymphocyte is involved.'),
    ],
  },
  {
    id: 'imm-u1-1-2',
    title: 'Raise the Temperature',
    intro: 'A fever is only two or three degrees, but reaction rates respond to it geometrically.',
    rounds: [
      dial({
        prompt: r`A reaction has a $Q_{10}$ of 2. Slide the core temperature until the rate is **1.23 times** its value at 37 °C.`,
        label: 'core temperature', unit: '°C', range: [36, 42], step: 0.01, start: 37.5,
        value: feverFactor, target: 1.23, tol: 0.008,
        readout: (x) => `${feverFactor(x).toFixed(3)} × the rate at 37 °C`,
        reveal: (x) => `You chose ${x.toFixed(2)} °C. The answer is about 40.0 °C.`,
        why: '2^((T−37)/10) = 1.23 gives T = 40.0 °C. A quarter faster is a modest gain for the host, but many bacterial enzymes have a narrower optimum than ours, so the same three degrees costs them more.',
      }),
      order('Put the steps of phagocytosis in the order they occur.', [
        'Chemotaxis towards the complement fragments and chemokines at the site',
        'Adherence, usually to a particle already coated with C3b or antibody',
        'Ingestion by pseudopods that enclose the particle in a phagosome',
        'Fusion of the phagosome with a lysosome',
        'Digestion by enzymes and reactive oxygen species',
        'Exocytosis of the indigestible debris',
      ], 'Recognition must come before engulfment, and the killing chemistry is kept inside the fused vesicle so that the phagocyte survives what it uses.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'imm-u2-2-1',
    title: 'Convert the Titre',
    intro: 'A serum concentration in mg/mL only becomes comparable with a dissociation constant once it is in molar units.',
    rounds: [
      dial({
        prompt: r`IgG is 150 kDa. Slide the serum concentration until it reaches **66.7 μM**.`,
        label: 'serum IgG', unit: 'mg/mL', range: [1, 30], step: 0.01, start: 20,
        value: iggMicromolar, target: 66.7, tol: 0.4,
        readout: (x) => `${iggMicromolar(x).toFixed(1)} μM`,
        reveal: (x) => `You chose ${x.toFixed(2)} mg/mL. The answer is 10 mg/mL.`,
        why: '10 g/L ÷ 150 000 g/mol = 6.67 × 10⁻⁵ M. Serum IgG sits four orders of magnitude above a typical nanomolar dissociation constant, which is why circulating antibody is effectively saturating for its antigen.',
      }),
      match('Match each isotype to what distinguishes it.', [
        ['IgM', 'A pentamer with ten binding sites, made first'],
        ['IgG', 'The monomeric workhorse of serum, crossing the placenta'],
        ['IgA', 'A dimer secreted across mucosal epithelium'],
        ['IgE', 'Rarest in serum, bound to receptors on mast cells'],
        ['IgD', 'A surface receptor on naive B cells'],
      ], 'The isotype is set by the heavy-chain constant region, so it fixes where the antibody goes and what it does, never what it binds.'),
    ],
  },
  {
    id: 'imm-u2-2-2',
    title: 'Fill the Sites',
    intro: 'Occupancy is a hyperbola in the free ligand concentration, and the dissociation constant is where it reaches a half.',
    rounds: [
      dial({
        prompt: r`Free antigen is held at 30 nM. Slide the dissociation constant until occupancy falls to **75 %**.`,
        label: 'dissociation constant', unit: 'nM', range: [0.1, 100], step: 0.01, start: 50,
        value: occupancy30, target: 75, tol: 0.3,
        readout: (x) => `${occupancy30(x).toFixed(1)} % occupied`,
        reveal: (x) => `You chose ${x.toFixed(2)} nM. The answer is 10 nM.`,
        why: '30/(30 + K_d) = 0.75 gives K_d = 10 nM, so the ligand is being held at three times K_d. Note the direction: a larger K_d is a weaker antibody and gives less occupancy at the same concentration.',
      }),
      order('Put the steps of a sandwich ELISA in the order they are performed.', [
        'Coat the well with a capture antibody and block the remaining surface',
        'Add the sample so that the antigen is captured',
        'Wash away everything unbound',
        'Add an enzyme-linked detection antibody against a second epitope',
        'Wash again, then add the substrate',
        'Read the absorbance against a standard curve',
      ], 'Every wash is what turns a binding equilibrium into a measurement: the enzyme amplifies only what survived the washes, so the blank is set by what the washes left behind.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'imm-u3-3-1',
    title: 'Build the Repertoire',
    intro: 'Combinatorial diversity is a product of segment counts, so one family of segments sets the scale.',
    rounds: [
      dial({
        prompt: r`There are 40 V and 6 J heavy-chain segments. Slide the number of D segments until the heavy chain reaches **6000 combinations**.`,
        label: 'D segments', range: [1, 60], step: 1, start: 10,
        value: heavyCombos, target: 6000, tol: 60,
        readout: (x) => `${heavyCombos(x).toLocaleString('en-GB')} heavy chains`,
        reveal: (x) => `You chose ${x}. The answer is 25.`,
        why: '40 × 25 × 6 = 6000. Pairing those with 320 light chains gives only 1.92 million, which is four orders of magnitude short of the real repertoire: the rest comes from imprecise joining.',
      }),
      sort('Sort these sources of antibody diversity by when they act.', ['Before any antigen is met', 'Only after an antigen is met'], [
        ['Combinatorial choice of V, D and J segments', 0],
        ['Nucleotides lost and added at the joins', 0],
        ['Free pairing of any heavy chain with any light chain', 0],
        ['Somatic hypermutation of the variable exon', 1],
        ['Selection of the better binders in a germinal centre', 1],
        ['Class switching to a different constant region', 1],
      ], 'The naive repertoire is built blind, before any antigen exists; everything in the second bin needs an antigen and, for the last two, T cell help as well.'),
    ],
  },
  {
    id: 'imm-u3-3-2',
    title: 'Mutate the V Region',
    intro: 'Hypermutation over a 350 bp exon is a Poisson process, so the unmutated fraction decays exponentially with the rate.',
    rounds: [
      dial({
        prompt: r`After 8 divisions over a 350 bp V region, slide the mutation rate until only **6.1 %** of regions are still unmutated.`,
        label: 'mutation rate', unit: 'per base per division', range: [0, 0.003], step: 0.000001, start: 0.0003,
        value: unmutatedPct, target: 6.08, tol: 0.15,
        readout: (x) => `${unmutatedPct(x).toFixed(2)} % unmutated`,
        reveal: (x) => `You chose ${x.toFixed(6)}. The answer is about 0.001.`,
        why: 'exp(−μ × 350 × 8) = 0.0608 gives μ = 10⁻³ per base per division, a million times the background rate. A mutator that fast running genome-wide would kill the cell, which is why it is aimed at the transcribed variable exon alone.',
      }),
      match('Match each germinal-centre process to what it changes.', [
        ['Somatic hypermutation', 'The sequence of the variable region'],
        ['Selection on captured antigen', 'Which mutated clones survive'],
        ['Class switch recombination', 'The constant region, and so the effector function'],
        ['Differentiation to a plasma cell', 'Secretion rate, at the cost of further division'],
        ['Differentiation to a memory cell', 'How large and how fast the next response will be'],
      ], 'Mutation is random and selection is not: the affinity rises because only the better binders capture enough antigen to win the limited T cell help.'),
    ],
  },
];
