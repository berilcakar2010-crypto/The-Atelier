import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

const LIGHT = 2.99792458e10;
const AMU = 1.66053906660e-27;

/** Resonance energy of benzene, in kJ/mol, from its heat of hydrogenation dh against three cyclohexenes. */
export const resonanceEnergy = (dh: number) => 3 * 120 - dh;
/** Partial rate factor for the para position of toluene, from the para percentage at an overall ratio of 25. */
export const paraFactor = (pct: number) => (25 * (pct / 100) * 6) / 1;
/** Percentage hydrated at a carbonyl hydration equilibrium constant K. */
export const hydratePct = (k: number) => (100 * k) / (1 + k);
/**
 * Percentage of a substrate of the stated alpha pKa present as its enolate, from equal
 * starting concentrations of substrate and ethoxide (conjugate acid pKa 16).
 */
export const deprotPct = (pka: number) => {
  const s = Math.sqrt(Math.pow(10, 16 - pka));
  return (100 * s) / (1 + s);
};
/** Stretching wavenumber in cm⁻¹ for masses m1 and m2 in u at force constant k in N/m. */
export const wavenumber = (k: number, m1: number, m2: number) => {
  const mu = ((m1 * m2) / (m1 + m2)) * AMU;
  return Math.sqrt(k / mu) / (2 * Math.PI * LIGHT);
};
/** Carbonyl stretching wavenumber at force constant k, with carbon 12 u and oxygen 16 u. */
export const coWave = (k: number) => wavenumber(k, 12, 16);
/** Separation of two signals 0.10 ppm apart, in multiples of a 7 Hz coupling, at field nu0 in MHz. */
export const resolution = (mhz: number) => (0.1 * mhz) / 7;
/** Overall yield, in percent, of a five-step route at the stated per-step percent yield. */
export const overallYield = (perStep: number) => Math.pow(perStep / 100, 5) * 100;
/** Mass intensity of a process using 2500 g of everything to make m grams of product. */
export const massIntensity = (m: number) => 2500 / m;

export const ORGC_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'orgc-u5-5-1',
    title: 'Weigh the Aromaticity',
    intro: 'Benzene’s stability is not a feeling about the structure; it is a calorimetric measurement.',
    rounds: [
      dial({
        prompt: r`Cyclohexene releases 120 kJ/mol on hydrogenation, so three isolated alkenes would release 360. Slide benzene's own heat of hydrogenation until the resonance energy reaches **152 kJ/mol**.`,
        label: 'heat of hydrogenation of benzene', unit: 'kJ/mol', range: [150, 400], step: 1, start: 300,
        value: resonanceEnergy, target: 152, tol: 1,
        readout: (x) => `${resonanceEnergy(x).toFixed(0)} kJ/mol of resonance energy`,
        reveal: (x) => `You chose ${x.toFixed(0)} kJ/mol. The answer is 208.`,
        why: '3 × 120 − 208 = 152 kJ/mol below a hypothetical cyclohexatriene. That is more than benzene could recover by adding across a pi bond, which is why it substitutes instead — the whole reactivity of the unit follows from this one number.',
      }),
      sort('Sort these rings by whether Hückel’s rule makes them aromatic.', ['Aromatic', 'Not aromatic'], [
        ['Benzene, six pi electrons in a planar ring', 0],
        ['The cyclopentadienyl anion, six pi electrons over five carbons', 0],
        ['The cycloheptatrienyl cation, six pi electrons over seven carbons', 0],
        ['Cyclobutadiene, four pi electrons in a planar ring', 1],
        ['Cyclooctatetraene, eight pi electrons in a puckered tub', 1],
        ['Cyclopentadiene, with one sp³ carbon breaking the conjugation', 1],
      ], 'Four conditions in order: cyclic, planar, fully conjugated, and 4n + 2 pi electrons. Cyclobutadiene fails the count and is antiaromatic; cyclooctatetraene fails planarity on purpose to escape the same fate; cyclopentadiene fails conjugation at its sp³ carbon.'),
    ],
  },
  {
    id: 'orgc-u5-5-2',
    title: 'Fifty-Five Times One Carbon',
    intro: 'An isomer distribution looks like a preference. Per position, it is a rate.',
    rounds: [
      dial({
        prompt: r`Toluene nitrates 25 times faster than benzene overall, and benzene has six equivalent positions against toluene's single para one. Slide the para percentage until the partial rate factor reaches **55.5**.`,
        label: 'para product', unit: '%', range: [0, 100], step: 0.1, start: 10,
        value: paraFactor, target: 55.5, tol: 0.3,
        readout: (x) => `partial rate factor ${paraFactor(x).toFixed(1)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} %. The answer is 37.0 %.`,
        why: '25 × 0.37 × 6/1 = 55.5, so one para carbon of toluene is 55 times more reactive than one carbon of benzene. Doing the same for the two meta positions gives 3.0 — the 7.2 kJ/mol between them is all that a 37 : 4 product ratio needs.',
      }),
      sort('Sort these substituents by where they direct an incoming electrophile.', ['Ortho and para', 'Meta'], [
        ['Methyl, which donates by hyperconjugation', 0],
        ['Methoxy, which donates a lone pair into the ring', 0],
        ['Chloro, which deactivates but still donates a lone pair', 0],
        ['Nitro, which withdraws strongly by resonance', 1],
        ['Carbonyl, which withdraws into the ring', 1],
        ['Trifluoromethyl, which withdraws inductively', 1],
      ], 'Only the ortho and para arenium ions place the positive charge on the substituted carbon, so a donor stabilises exactly those and a withdrawer destabilises exactly those. Chlorine is the instructive case: it deactivates overall by induction and still directs ortho–para by resonance.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'orgc-u6-6-1',
    title: 'Half a Carbonyl in Water',
    intro: 'Seven orders of magnitude in an equilibrium constant, from two methyl groups.',
    rounds: [
      dial({
        prompt: r`A carbonyl in water is $\%\text{hydrate} = 100K/(1+K)$ hydrated. Slide the equilibrium constant until exactly **50.0 %** is present as the geminal diol.`,
        label: 'hydration equilibrium constant', range: [0.001, 20], step: 0.001, start: 5,
        value: hydratePct, target: 50, tol: 0.3,
        readout: (x) => `${hydratePct(x).toFixed(2)} % hydrated`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 1.000, acetaldehyde.`,
        why: 'K = 1 means an even split. Formaldehyde’s K of 2000 puts it at 99.95 % hydrated and acetone’s 0.0014 at 0.14 % — a factor of 1.4 million in K from replacing two hydrogens with two methyls, both sterically and electronically.',
      }),
      order('Order these steps of acid-catalysed acetal formation.', [
        'The carbonyl oxygen is protonated, raising the electrophilicity of the carbon',
        'An alcohol adds to the carbon to give a protonated hemiacetal',
        'Water leaves, giving a resonance-stabilised oxocarbenium ion',
        'A second alcohol adds to that cation',
        'Loss of a proton gives the acetal, and removing water drives the equilibrium forwards',
      ], 'Every step is reversible, which is exactly why the acetal is a protecting group: removing water drives it forwards and adding aqueous acid drives it back, with no change of reagent class. The oxocarbenium ion is the step that requires an acid catalyst rather than a base.'),
    ],
  },
  {
    id: 'orgc-u6-6-2',
    title: 'Two Per Cent of an Enolate',
    intro: 'Ethoxide and a ketone reach an equilibrium, and the equilibrium is mostly ketone.',
    rounds: [
      dial({
        prompt: r`Equal concentrations of a substrate and ethoxide (conjugate acid pKa 16) give a deprotonated fraction of $\sqrt K/(1+\sqrt K)$. Slide the substrate's alpha pKa until **2.19 %** is present as the enolate.`,
        label: 'alpha pKa of the substrate', range: [10, 30], step: 0.01, start: 14,
        value: deprotPct, target: 2.1897, tol: 0.05,
        readout: (x) => `${deprotPct(x).toFixed(3)} % deprotonated`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 19.30, acetone.`,
        why: 'K = 10^(16 − 19.3) = 5.01e−4, so √K = 0.0224 and the fraction is 2.19 %. Slide to 11, a β-ketoester, and ethoxide deprotonates it 99.7 % — which is why a Claisen condensation can be driven to completion through its product’s acidity.',
      }),
      order('Order these species by decreasing reactivity towards nucleophilic acyl substitution.', [
        'An acid chloride, expelling chloride',
        'An anhydride, expelling a carboxylate',
        'An ester, expelling an alkoxide',
        'An amide, expelling an amide anion',
        'A carboxylate, with nothing good to expel',
      ], 'The ordering is a leaving-group ordering from the tetrahedral intermediate, and it is one-directional: any member can be converted to any member below it and none to any above without activating the carbonyl first. That single fact shapes most acyl synthesis planning.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'orgc-u7-7-1',
    title: 'Tune a Bond Like a Spring',
    intro: 'Hooke’s law and a reduced mass predict an infrared band with no fitting at all.',
    rounds: [
      dial({
        prompt: r`A C=O bond stretches at $\tilde\nu = \sqrt{k/\mu}/(2\pi c)$ with $\mu = 6.857$ u. Slide the force constant until the band reaches **1723 cm⁻¹**.`,
        label: 'force constant', unit: 'N/m', range: [200, 2500], step: 1, start: 400,
        value: coWave, target: 1723.43, tol: 5,
        readout: (x) => `${coWave(x).toFixed(0)} cm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(0)} N/m. The answer is 1200.`,
        why: 'A force constant of 1200 N/m puts the band at 1723 cm⁻¹, within 10 of where carbonyls are actually observed. Halving k to 600 drops it to 1219 — the frequency goes as the square root, so a single bond at roughly half the stiffness lands near 1100 for C–O.',
      }),
      match('Match each infrared band to the group that produces it.', [
        ['3300 cm⁻¹, broad', 'O–H of an alcohol or acid'],
        ['2960 cm⁻¹', 'C–H of an alkyl group'],
        ['2150 cm⁻¹, weak', 'C≡C of an alkyne'],
        ['1715 cm⁻¹, strong', 'C=O of a ketone'],
        ['1100 cm⁻¹', 'C–O of an ether or alcohol'],
      ], 'Position is set by stiffness and reduced mass; the table is just those two quantities tabulated. The carbonyl region identifies a class rather than a compound: aldehyde 1725, ester 1740, amide 1650, acid chloride 1800.'),
    ],
  },
  {
    id: 'orgc-u7-7-2',
    title: 'Buy a Bigger Magnet',
    intro: 'Chemical shifts in Hz scale with the field. Coupling constants do not.',
    rounds: [
      dial({
        prompt: r`Two signals 0.10 ppm apart are coupled with $J = 7$ Hz. Slide the spectrometer frequency until their separation reaches **8.57 times** the coupling constant.`,
        label: 'spectrometer frequency', unit: 'MHz', range: [40, 900], step: 1, start: 100,
        value: resolution, target: 8.5714, tol: 0.05,
        readout: (x) => `separation is ${resolution(x).toFixed(3)} × J`,
        reveal: (x) => `You chose ${x.toFixed(0)} MHz. The answer is 600.`,
        why: 'At 600 MHz, 0.10 ppm is 60 Hz against a 7 Hz coupling, so the multiplets stand clearly apart and first-order analysis is valid. At 60 MHz the same pair is 6 Hz apart — less than J — and the signals merge into an uninterpretable second-order pattern.',
      }),
      match('Match each nuclear magnetic resonance observation to what it reports.', [
        ['The chemical shift in ppm', 'The electronic environment of the nucleus'],
        ['The area under a signal', 'How many equivalent hydrogens give it'],
        ['The number of lines in a multiplet', 'How many equivalent neighbours there are'],
        ['The spacing between those lines in Hz', 'The coupling constant, independent of the field'],
        ['The number of carbon-13 signals', 'How many distinct carbon environments exist'],
      ], 'Four independent read-outs from one spectrum, and together they usually settle a structure that neither mass spectrometry nor infrared can. The coupling constant must be quoted in Hz, because it is the one quantity here that does not scale with the field.'),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'orgc-u8-8-1',
    title: 'Watch Five Good Steps Decay',
    intro: 'Every step is a success and the route still loses more than half its material.',
    rounds: [
      dial({
        prompt: r`A five-step route gives $y^5$ overall. Slide the per-step yield until the overall yield reaches **44.4 %**.`,
        label: 'yield per step', unit: '%', range: [50, 100], step: 0.01, start: 60,
        value: overallYield, target: 44.3705, tol: 0.3,
        readout: (x) => `${overallYield(x).toFixed(2)} % overall`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 85.00 %.`,
        why: '0.85⁵ = 44.4 %, so five steps that would each be reported as successful lose 56 % of the material between them. Even at 90 % per step the overall yield falls below half after ln0.5/ln0.9 = 6.58 steps, which is why a route one step shorter usually beats a route one step better.',
      }),
      order('Order these stages of planning a synthesis.', [
        'Identify the target’s functional groups and carbon skeleton',
        'Choose a bond to disconnect, naming the two synthons it gives',
        'Match each synthon to a real reagent with a dependable forward reaction',
        'Repeat on the simpler fragments until commercial starting materials are reached',
        'Reorder the forward steps and add protecting groups where two groups would clash',
      ], 'Planning runs backwards and execution runs forwards, and the order of the forward steps is decided last — which is why a disconnection sequence is not a procedure. The final stage is where most routes are won or lost, because protecting two groups costs two steps and roughly a fifth of the material.'),
    ],
  },
  {
    id: 'orgc-u8-8-2',
    title: 'Weigh Everything the Flask Saw',
    intro: 'A 95 % yield tells you nothing about how much went into the waste drum.',
    rounds: [
      dial({
        prompt: r`A process uses 2500 g of reagents, catalysts and solvents in all. Slide the mass of product obtained until the mass intensity falls to **25.0**.`,
        label: 'product obtained', unit: 'g', range: [20, 500], step: 0.1, start: 300,
        value: massIntensity, target: 25, tol: 0.2,
        readout: (x) => `mass intensity ${massIntensity(x).toFixed(2)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} g. The answer is 100.0 g.`,
        why: '2500/100 = 25 g of input per g of product, so an E factor of 24: twenty-four kilograms of waste per kilogram sold. Typically 80 to 90 % of that is solvent, which is why concentration and solvent recovery beat reaction redesign for improving it.',
      }),
      sort('Sort these quantities by whether solvent is counted in them.', ['Solvent counted', 'Solvent excluded'], [
        ['Mass intensity', 0],
        ['E factor', 0],
        ['Process mass efficiency', 0],
        ['Atom economy', 1],
        ['Percent yield', 1],
        ['Reaction mass efficiency', 1],
      ], 'The boundary a metric is drawn around decides what it can tell you. Atom economy is a property of the balanced equation and ignores solvent entirely; mass intensity counts every gram that entered the vessel. Quoting one without saying which is a claim rather than a measurement.'),
    ],
  },
];
