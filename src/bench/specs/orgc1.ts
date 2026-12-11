import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

const RT = (8.314 * 298) / 1000;

/** Interorbital angle in degrees for a hybrid of s fraction f, from cos θ = −f/(1 − f). */
export const angleFromS = (f: number) => (Math.acos(-f / (1 - f)) * 180) / Math.PI;
/** Percentage of a 0.100 M weak acid that is ionised, solving Ka = x²/(C − x) exactly. */
export const fracDissPct = (pka: number) => {
  const ka = Math.pow(10, -pka);
  const c = 0.1;
  return (100 * (Math.sqrt(ka * ka + 4 * ka * c) - ka)) / (2 * c);
};
/** Percentage of a cyclohexane ring that is axial, for a substituent of A value a kJ/mol at 298 K. */
export const axialPct = (a: number) => 100 / (1 + Math.exp(a / RT));
/** Enantiomeric excess, in percent, from the mole fraction x of the major enantiomer. */
export const eeFromFraction = (x: number) => Math.abs(2 * x - 1) * 100;
/** Rate ratio of two pathways differing by dg kJ/mol in activation free energy at 298 K. */
export const rateRatio = (dg: number) => Math.exp(dg / RT);
/** Product ratio at temperature T for a fixed 5.0 kJ/mol difference in activation free energy. */
export const ratioAtT = (t: number) => Math.exp(5000 / (8.314 * t));
/** Degree of unsaturation of a C10 compound with h hydrogens. */
export const degUnsat = (h: number) => (2 * 10 + 2 - h) / 2;
/** Mass of 1-hexanol, in grams, from 0.1000 mol of alkene at a stated percent yield. */
export const alcoholMass = (yieldPct: number) => 0.1 * (yieldPct / 100) * 102.17;

export const ORGC_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'orgc-u1-1-1',
    title: 'Where 109.5 Comes From',
    intro: 'One formula turns the s character of a hybrid orbital into a bond angle.',
    rounds: [
      dial({
        prompt: r`A hybrid orbital of s fraction $f$ has an interorbital angle given by $\cos\theta = -f/(1-f)$. Slide the s fraction until the angle reaches **120.0°**.`,
        label: 's fraction of the hybrid', range: [0.2, 0.49], step: 0.001, start: 0.22,
        value: angleFromS, target: 120, tol: 0.5,
        readout: (x) => `${angleFromS(x).toFixed(2)}° between hybrids`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.333, an sp² hybrid.`,
        why: 'At f = 1/3 the cosine is exactly −1/2 and the angle is exactly 120°, which is sp². Sliding down to 0.25 gives arccos(−1/3) = 109.47° for sp³, and the formula heads for 180° as f approaches 0.5.',
      }),
      sort('Sort these carbons by the hybridisation their geometry implies.', ['sp³', 'sp² or sp'], [
        ['The carbon of methane, with four bonds at 109.5°', 0],
        ['A carbon in cyclohexane’s chair', 0],
        ['The carbon of a tetrahedral alcohol bearing four different groups', 0],
        ['Either carbon of ethylene, planar at 120°', 1],
        ['A carbon of benzene', 1],
        ['Either carbon of acetylene, linear at 180°', 1],
      ], 'Four sigma bonds means sp³; three means sp²; two means sp. Counting attached atoms and lone pairs is faster than counting pi bonds, and it never fails.'),
    ],
  },
  {
    id: 'orgc-u1-1-2',
    title: 'How Weak a Weak Acid Is',
    intro: 'pKa is a logarithm, so a small change in it is a large change in how much ionises.',
    rounds: [
      dial({
        prompt: r`A 0.100 M solution of a weak acid ionises according to $K_a = x^2/(C-x)$. Slide the pKa until **1.310 %** of the acid is ionised.`,
        label: 'pKa of the acid', range: [2, 8], step: 0.001, start: 3,
        value: fracDissPct, target: 1.3096, tol: 0.02,
        readout: (x) => `${fracDissPct(x).toFixed(3)} % ionised`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 4.760, acetic acid.`,
        why: 'Ka = 10^−4.76 = 1.738e−5, and solving the quadratic gives x = 1.310e−3 M of 0.100 M. At the left end of the dial, a pKa of 2 is 27 % ionised — the same formula, three orders of magnitude of Ka apart.',
      }),
      match('Match each compound to its approximate pKa.', [
        ['Hydrochloric acid', '−7'],
        ['Acetic acid', '4.8'],
        ['Phenol', '10'],
        ['Ethanol', '16'],
        ['Acetone’s alpha hydrogen', '19'],
      ], 'The ladder is worth memorising because every acid–base decision in the subject is a comparison on it: a base deprotonates anything above its own conjugate acid and nothing below.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'orgc-u2-2-1',
    title: 'Push a Substituent Equatorial',
    intro: 'An A value is an energy, and the Boltzmann factor turns it into a population.',
    rounds: [
      dial({
        prompt: r`A monosubstituted cyclohexane is $\%\text{axial} = 100/(1+e^{A/RT})$ axial at 298 K. Slide the A value until the axial population falls to **4.45 %**.`,
        label: 'A value', unit: 'kJ/mol', range: [0, 25], step: 0.01, start: 2,
        value: axialPct, target: 4.4467, tol: 0.05,
        readout: (x) => `${axialPct(x).toFixed(3)} % axial`,
        reveal: (x) => `You chose ${x.toFixed(2)} kJ/mol. The answer is 7.60, a methyl group.`,
        why: 'e^(7.6/2.4776) = 21.5, so 100/22.5 = 4.45 % axial and 95.6 % equatorial. Slide to 21 kJ/mol, a tert-butyl group, and the axial population falls to 0.021 % — which is why that group is used to lock a ring.',
      }),
      sort('Sort these strains by whether they come from eclipsing bonds or from groups touching.', ['Torsional', 'Steric'], [
        ['Ethane’s 12 kJ/mol rotational barrier', 0],
        ['The eclipsed bonds of cyclopentane’s planar form', 0],
        ['The aligned C–H bonds in cyclopropane', 0],
        ['Butane’s 3.8 kJ/mol gauche penalty', 1],
        ['The 1,3-diaxial interaction of an axial methyl', 1],
        ['The 21 kJ/mol A value of tert-butyl', 1],
      ], 'Torsional strain is repulsion between bonding electron pairs that are aligned, and it exists even when the atoms are far apart. Steric strain needs the atoms themselves within van der Waals contact. Ethane shows the first with none of the second.'),
    ],
  },
  {
    id: 'orgc-u2-2-2',
    title: 'Read an Enantiomeric Excess',
    intro: 'An ee of 80 % is not 80 % of one enantiomer, and the difference matters.',
    rounds: [
      dial({
        prompt: r`A mixture has mole fraction $x$ of the major enantiomer, giving $\text{ee} = |2x-1|\times100$. Slide $x$ until the enantiomeric excess reaches **80.0 %**.`,
        label: 'fraction of the major enantiomer', range: [0.5, 1], step: 0.001, start: 0.55,
        value: eeFromFraction, target: 80, tol: 0.3,
        readout: (x) => `${eeFromFraction(x).toFixed(1)} % ee`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.900 — 90 % of one enantiomer and 10 % of the other.`,
        why: 'The 20 % that is not in excess is present as a racemate, half of each, so 80 % ee is a 90 : 10 composition and a 9 : 1 ratio. At the left end of the dial, 0.500 is a racemate with zero rotation; at the right, 1.000 is a single enantiomer at 100 % ee.',
      }),
      match('Match each observation to what it establishes about a sample.', [
        ['A single pure compound with two stereocentres and zero rotation', 'It is meso, with an internal mirror plane'],
        ['A 50 : 50 mixture of two enantiomers', 'A racemate, optically inactive'],
        ['An observed specific rotation of +9.6 where the pure compound is +12.0', '80 % ee, a 90 : 10 composition'],
        ['Identical melting points and NMR spectra, opposite rotations', 'A pair of enantiomers'],
        ['Different melting points and different NMR spectra', 'Diastereomers, not enantiomers'],
      ], 'Enantiomers are distinguishable only by a chiral probe, so any difference in an ordinary physical property means the two species are diastereomers instead.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'orgc-u3-3-1',
    title: 'A Thousandfold from Seventeen Kilojoules',
    intro: 'Rate ratios and activation energies are the same information in two currencies.',
    rounds: [
      dial({
        prompt: r`Two pathways differ in activation free energy by $\Delta\Delta G^\ddagger$, giving a rate ratio of $e^{\Delta\Delta G^\ddagger/RT}$ at 298 K. Slide the energy difference until the rate ratio reaches **1000**.`,
        label: 'difference in activation free energy', unit: 'kJ/mol', range: [0, 30], step: 0.01, start: 5,
        value: rateRatio, target: 1000, tol: 20,
        readout: (x) => `${rateRatio(x).toFixed(1)}-fold faster`,
        reveal: (x) => `You chose ${x.toFixed(2)} kJ/mol. The answer is 17.11.`,
        why: 'RT ln 1000 = 2.4776 × 6.908 = 17.11 kJ/mol — a seventh of a C–C bond for a thousandfold rate change. That is why relative SN2 rates span seven orders of magnitude across methyl to tert-butyl without any exotic effect being involved.',
      }),
      sort('Sort these conditions by the substitution mechanism they favour.', ['SN2', 'SN1'], [
        ['A primary alkyl bromide', 0],
        ['Azide in dimethyl sulfoxide', 0],
        ['A strong, small, anionic nucleophile', 0],
        ['A tertiary alkyl bromide', 1],
        ['Water as both solvent and nucleophile', 1],
        ['Silver nitrate added to assist ionisation', 1],
      ], 'Four variables decide it — substrate, nucleophile, solvent and leaving group — and a synthesis sets all four deliberately rather than relying on one. A secondary substrate with a weak nucleophile in a protic solvent is the case where both run at once.'),
    ],
  },
  {
    id: 'orgc-u3-3-2',
    title: 'Heat Up a Product Ratio',
    intro: 'A selectivity set by a few kilojoules is a selectivity that temperature can spoil.',
    rounds: [
      dial({
        prompt: r`Two elimination pathways differ by 5.0 kJ/mol in activation free energy, giving a ratio of $e^{5000/RT}$. Slide the temperature until the product ratio falls to **7.52 : 1**.`,
        label: 'temperature', unit: 'K', range: [250, 500], step: 0.1, start: 400,
        value: ratioAtT, target: 7.524, tol: 0.05,
        readout: (x) => `${ratioAtT(x).toFixed(3)} : 1`,
        reveal: (x) => `You chose ${x.toFixed(1)} K. The answer is 298.0 K.`,
        why: 'At 298 K, e^(5000/2477.6) = 7.52, an 88 : 12 mixture. At 400 K the same energy difference gives only 4.50 : 1, or 82 : 18. Kinetic selectivity always erodes on heating, because the exponent carries T in its denominator.',
      }),
      order('Put these steps of an E2 elimination in order.', [
        'The base approaches a β-hydrogen that is anti-periplanar to the leaving group',
        'The C–H bond begins to break as the base takes the proton',
        'Electron density flows into the C–X antibonding orbital and the pi bond begins to form',
        'The leaving group departs with its pair in the same transition state',
        'The alkene, the protonated base and the leaving group separate',
      ], 'All of the middle steps occur in one transition state rather than in sequence — which is why the reaction is second order and why the primary isotope effect of 6 to 8 is observed. An E1 elimination separates the first and last halves into two steps through a carbocation.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'orgc-u4-4-1',
    title: 'Count the Unsaturation',
    intro: 'One line of arithmetic on a molecular formula, before any spectrum is opened.',
    rounds: [
      dial({
        prompt: r`A compound has ten carbons, so its degree of unsaturation is $(22-h)/2$. Slide the hydrogen count until the degree of unsaturation reaches **3**.`,
        label: 'hydrogens in the formula', range: [2, 22], step: 1, start: 20,
        value: degUnsat, target: 3, tol: 0.1,
        readout: (x) => `${degUnsat(x).toFixed(1)} degrees of unsaturation`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 16, giving C₁₀H₁₆.`,
        why: '(20 + 2 − 16)/2 = 3, so three rings and pi bonds between them — and three equivalents of hydrogen on complete reduction. At the right end of the dial, C₁₀H₂₂ has zero: a saturated alkane.',
      }),
      order('Order these alkenes from least to most stable, using their heats of hydrogenation.', [
        'Ethylene, 137 kJ/mol released',
        '1-Butene, 127 kJ/mol released',
        'cis-2-Butene, 120 kJ/mol released',
        'trans-2-Butene, 116 kJ/mol released',
        '2,3-Dimethyl-2-butene, 111 kJ/mol released',
      ], 'Less energy released means a more stable starting alkene. The trend is hyperconjugation from surrounding C–H bonds into the pi system, and the cis–trans gap of 4 kJ/mol is the same steric penalty that makes gauche butane 3.8 kJ/mol above anti.'),
    ],
  },
  {
    id: 'orgc-u4-4-2',
    title: 'Grams from a Yield',
    intro: 'A hydroboration is only as useful as the mass it puts in the flask.',
    rounds: [
      dial({
        prompt: r`0.1000 mol of 1-hexene is converted to 1-hexanol (102.17 g/mol). Slide the yield until the product mass reaches **8.68 g**.`,
        label: 'yield', unit: '%', range: [0, 100], step: 0.1, start: 40,
        value: alcoholMass, target: 8.6845, tol: 0.05,
        readout: (x) => `${alcoholMass(x).toFixed(3)} g of 1-hexanol`,
        reveal: (x) => `You chose ${x.toFixed(1)} %. The answer is 85.0 %.`,
        why: '0.1000 × 0.85 × 102.17 = 8.68 g. Note that the whole dial is linear: yield converts moles to moles, and the molar mass converts moles to grams. Nothing about the chemistry changes along it.',
      }),
      match('Match each reagent to the stereochemistry or regiochemistry it delivers.', [
        ['Borane then hydrogen peroxide', 'Syn addition, hydroxyl on the less hindered carbon'],
        ['Bromine in an inert solvent', 'Anti addition of two bromines'],
        ['A peracid', 'Syn delivery of one oxygen, giving an epoxide'],
        ['Hydrogen over Lindlar catalyst', 'The cis-alkene from an alkyne'],
        ['Sodium in liquid ammonia', 'The trans-alkene from an alkyne'],
      ], 'Every one of these is the same transformation in outline and a different outcome in fact, selected by the reagent. That is why a synthesis specifies conditions rather than reactions.'),
    ],
  },
];
