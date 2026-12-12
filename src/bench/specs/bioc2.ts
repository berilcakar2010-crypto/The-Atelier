import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const R = 8.314462618;
const F = 96485.33212;
const RT37 = (R * 310.15) / 1000;

/** Free energy of ATP hydrolysis, in kJ/mol at 310.15 K, for an ATP/ADP ratio of x with phosphate at 4.0 mM. */
export const atpFreeEnergy = (x: number) => -30.5 + RT37 * Math.log(0.004 / x);
/** Magnitude of the standard free energy change, in kJ/mol, for a two-electron transfer across a potential difference of e volts. */
export const redoxFreeEnergy = (e: number) => (2 * F * e) / 1000;
/** Free energy of the phosphofructokinase step, in kJ/mol at 310.15 K, at a product-to-reactant ratio of q. */
export const pfkFreeEnergy = (q: number) => -14.2 + RT37 * Math.log(q);
/** Percentage of glucose’s 2870 kJ/mol captured when n ATP are made at a cellular cost of 50 kJ/mol each. */
export const capturePercent = (n: number) => (n * 50 * 100) / 2870;
/** Total ATP per glucose when the synthase consumes h protons per ATP, with 112 protons pumped and 4 from substrate-level phosphorylation. */
export const atpPerGlucose = (h: number) => 112 / h + 4;
/** Molar energy of a photon, in kJ/mol, at a wavelength of l nanometres. */
export const photonEnergy = (l: number) => (6.62607015e-34 * 2.99792458e8 * 6.02214076e23) / (l * 1e-9) / 1000;
/** Percentage rise in flux produced by a finite 10 % increase in an enzyme whose flux control coefficient is c. */
export const fluxRise = (c: number) => 100 * (Math.pow(1.1, c) - 1);
/** Estimated average glucose, in mg/dL, from the population regression on an HbA1c of a per cent. */
export const estimatedAverageGlucose = (a: number) => 28.7 * a - 46.7;

export const BIOC_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'bioc-u5-5-1',
    title: 'What the Cell Gains by Staying Away from Equilibrium',
    intro: 'The standard free energy of ATP hydrolysis is a tabulated constant; the one the cell works with is larger and is maintained.',
    rounds: [
      dial({
        prompt: r`Slide the ATP/ADP ratio, at 310 K with phosphate at 4.0 mM, until $\Delta G$ of hydrolysis reaches **−48.15** kJ/mol.`,
        label: 'ATP/ADP ratio', range: [1, 50], step: 0.01, start: 1,
        value: atpFreeEnergy, target: -48.1468, tol: 0.1,
        readout: (x) => `ATP/ADP = ${x.toFixed(2)} gives ΔG = ${atpFreeEnergy(x).toFixed(3)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 3.75 — ATP at 3.0 mM over ADP at 0.8 mM.`,
        why: 'ΔG = ΔG°′ + RT ln([ADP][Pi]/[ATP]), so holding ATP above ADP and phosphate low makes the logarithmic term negative and adds to the tabulated −30.5 kJ/mol. At the cellular ratios the gain is nearly 18 kJ/mol, more than half the standard value again. The deeper point is where the energy lives: the equilibrium constant for ATP hydrolysis is 2.2 × 10⁵, so the cell holds its adenylate pool about five orders of magnitude from equilibrium, and that displacement is the currency. An ATP molecule at equilibrium with its products would be worth nothing at all, however many phosphoanhydride bonds it had.',
      }),
      sort('Sort these phosphorylated compounds by whether their hydrolysis is more or less exergonic than ATP’s.', ['More exergonic than ATP', 'Less exergonic than ATP'], [
        ['Phosphoenolpyruvate, −61.9 kJ/mol', 0],
        ['Carbamoyl phosphate, −51.4 kJ/mol', 0],
        ['Creatine phosphate, −43.1 kJ/mol', 0],
        ['Glucose 1-phosphate, −20.9 kJ/mol', 1],
        ['Glucose 6-phosphate, −13.8 kJ/mol', 1],
        ['Glycerol 3-phosphate, −9.2 kJ/mol', 1],
      ], 'ATP sits in the middle of this series at −30.5 kJ/mol, and that position is the whole reason it works as a currency rather than a dead end. The compounds above it can regenerate it — phosphoenolpyruvate does so at pyruvate kinase and creatine phosphate does so in muscle within milliseconds — and the compounds below it are the ones ATP can make, which is why hexokinase phosphorylating glucose is thermodynamically straightforward. A molecule at either extreme would be useless as an intermediary: one at the top could be made by nothing, one at the bottom could phosphorylate nothing. The intermediate value is the design, not a compromise.'),
    ],
  },
  {
    id: 'bioc-u5-5-2',
    title: 'Turning a Voltage into Kilojoules',
    intro: 'Every statement about biological oxidation is a potential difference times a charge, and the conversion is exact.',
    rounds: [
      dial({
        prompt: r`Slide the potential difference of a two-electron couple until $\Delta G^{\circ\prime}$ reaches **219.2** kJ/mol in magnitude.`,
        label: 'ΔE°′ (V)', range: [0.2, 1.4], step: 0.0001, start: 0.5,
        value: redoxFreeEnergy, target: 219.215, tol: 0.5,
        readout: (x) => `ΔE°′ = ${x.toFixed(4)} V gives |ΔG°′| = ${redoxFreeEnergy(x).toFixed(2)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(4)} V. The answer is 1.1360 V — NADH to oxygen.`,
        why: 'ΔG°′ = −nFΔE°′, so with n = 2 every volt is worth 193 kJ/mol. NADH to oxygen spans 1.136 V and releases 219 kJ/mol, enough in principle for 7.19 ATP at 30.5 kJ/mol each; the cell takes 2.5, operating at about 35 % of the ceiling. FADH₂ enters at a potential 0.101 V more positive and so carries 19.5 kJ/mol less — which is exactly one ATP’s worth at the proton stoichiometry involved, and exactly the difference between the 2.5 and 1.5 ATP the two carriers are credited with. The thermodynamic and the mechanical accounts give the same answer, which is the strongest agreement available in bioenergetics.',
      }),
      order('Put these carriers in the order electrons pass through them, from the most negative reduction potential to oxygen.', [
        'NAD⁺/NADH, −0.320 V',
        'Flavoprotein FAD/FADH₂, −0.219 V',
        'Ubiquinone, +0.045 V',
        'Cytochrome c, +0.254 V',
        'O₂/H₂O, +0.816 V',
      ], 'The chain’s order is the order of its potentials, which is why each transfer is exergonic and why the sequence needs no mechanism to enforce it beyond the carriers’ own chemistry. Two things follow. First, FADH₂ entering at ubiquinone rather than at the start skips the first proton pump, which is the mechanical reason its ATP yield is lower. Second, the tabulated values are standard potentials at equal concentrations of both forms, and real potentials shift by about 30 mV per decade of concentration ratio for a two-electron couple — so where two carriers sit within 50 mV of each other, as several here do, the actual direction of flow is set by the concentrations and not by the table.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'bioc-u6-6-1',
    title: 'How Far From Equilibrium a Control Point Sits',
    intro: 'The regulated steps of glycolysis are identified by a measurement, not by a diagram: they are the ones held far from equilibrium.',
    rounds: [
      dial({
        prompt: r`Phosphofructokinase has $\Delta G^{\circ\prime} = -14.2$ kJ/mol. Slide the product-to-reactant ratio until the in-cell $\Delta G$ reaches **−26.08** kJ/mol.`,
        label: 'product-to-reactant ratio', range: [0.001, 1], step: 0.0001, start: 0.5,
        value: pfkFreeEnergy, target: -26.0755, tol: 0.1,
        readout: (x) => `ratio ${x.toFixed(4)} gives ΔG = ${pfkFreeEnergy(x).toFixed(3)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(4)}. The answer is 0.0100, a hundredfold displacement.`,
        why: 'A ratio of 0.01 against an equilibrium constant near 300 means the step is held about four orders of magnitude from equilibrium, and the free energy of that displacement is 11.9 kJ/mol on top of the standard value. Comparing the actual mass-action ratio with the equilibrium constant is how the regulated steps of a pathway are identified: hexokinase, phosphofructokinase and pyruvate kinase are three or more decades away and carry no reverse flux, while the other seven glycolytic steps sit within a factor of a few of equilibrium and run in whichever direction the surrounding concentrations push them. That measurement, not the textbook arrow, is also what tells gluconeogenesis which three steps it has to bypass.',
      }),
      match('Match each glycolytic or gluconeogenic step to its role in the pathway’s accounting.', [
        ['Hexokinase', 'Spends one ATP and commits glucose by trapping it as a phosphate'],
        ['Phosphofructokinase', 'The committed step, inhibited by ATP and citrate and activated by AMP'],
        ['Glyceraldehyde 3-phosphate dehydrogenase', 'Reduces NAD⁺, which fermentation must reoxidise for the pathway to continue'],
        ['Pyruvate kinase', 'Makes ATP by substrate-level phosphorylation from a higher-potential donor'],
        ['Pyruvate carboxylase', 'Replenishes oxaloacetate and begins the bypass of the irreversible pyruvate kinase step'],
      ], 'The accounting is what makes the net yield two rather than four: hexokinase and phosphofructokinase each spend an ATP before any is made. The third entry is the one that explains fermentation’s existence — the cytosolic NAD⁺ pool is small, so without reoxidation the pathway stops within seconds, and lactate or ethanol production yields no additional ATP at all. The last entry marks where gluconeogenesis diverges: the seven near-equilibrium steps reverse on the same enzymes, and only the three irreversible ones need separate bypass enzymes, at a total cost of six nucleoside triphosphates per glucose.'),
    ],
  },
  {
    id: 'bioc-u6-6-2',
    title: 'What Fraction of a Glucose a Cell Actually Captures',
    intro: 'Complete oxidation releases 2870 kJ/mol; how much is stored depends entirely on how many ATP the accounting credits.',
    rounds: [
      dial({
        prompt: r`Slide the ATP yield per glucose until the captured fraction reaches **52.26 %** of the 2870 kJ/mol available, at 50 kJ/mol per ATP.`,
        label: 'ATP per glucose', range: [2, 40], step: 0.01, start: 10,
        value: capturePercent, target: 52.2648, tol: 0.1,
        readout: (x) => `${x.toFixed(2)} ATP per glucose captures ${capturePercent(x).toFixed(3)} % of 2870 kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 30.00 ATP per glucose.`,
        why: 'Thirty ATP at a cellular cost near 50 kJ/mol stores 1500 of the 2870 kJ/mol glucose releases, so the capture is 52 %. Two comparisons make the number mean something. Glycolysis alone captures about 3.5 % of the glucose, which is why the citric acid cycle and the respiratory chain exist and why an obligate fermenter must consume glucose roughly fifteen times as fast for the same ATP output. And the remaining 48 % is not avoidable waste: a process at 100 % capture would be at equilibrium and would carry no flux, so the dissipated fraction is the price of going anywhere at all. Fifty-two per cent at 37 °C and one atmosphere is better than most engineered heat engines manage.',
      }),
      sort('Sort these statements about the citric acid cycle by whether they are true of it.', ['True of the cycle', 'Not true of the cycle'], [
        ['Three NADH, one FADH₂, one GTP and two CO₂ per turn', 0],
        ['Its committed step, citrate synthase, is effectively irreversible', 0],
        ['Its regulated dehydrogenases are inhibited by NADH and ATP', 0],
        ['Intermediates are withdrawn for biosynthesis and replaced anaplerotically', 0],
        ['One of its steps uses molecular oxygen directly', 1],
        ['Its flux through every step must be equal, since it is a cycle', 1],
      ], 'The two false entries are the most common misreadings. No step of the cycle uses oxygen: every oxidation reduces NAD⁺ or FAD, the added oxygen atoms come from water, and the dependence on oxygen is entirely through the need to reoxidise those carriers — which is why organisms with nitrate or fumarate as terminal acceptor run the cycle anaerobically unchanged. And flux is not equal around the loop, because citrate leaves for lipid synthesis while oxaloacetate is made from pyruvate, so the segments carry different fluxes. That is measurable by isotope labelling and is invisible in the diagram, which is why the anaplerotic contribution had to be quantified experimentally rather than inferred.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'bioc-u7-7-1',
    title: 'Where “32 ATP Per Glucose” Comes From',
    intro: 'The famous yield is a quotient of two stoichiometries, and sliding the denominator shows how little it is a constant.',
    rounds: [
      dial({
        prompt: r`112 protons are pumped per glucose and four ATP come from substrate-level phosphorylation. Slide the protons consumed per ATP until the total reaches **32** per glucose.`,
        label: 'protons per ATP', range: [2, 6], step: 0.001, start: 2.7,
        value: atpPerGlucose, target: 32, tol: 0.1,
        readout: (x) => `${x.toFixed(3)} H⁺ per ATP gives ${atpPerGlucose(x).toFixed(2)} ATP per glucose`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 4.000, the mammalian value once transport costs are charged.`,
        why: 'At 2.7 protons per ATP — the bare c-ring ratio of a mammalian synthase, eight subunits for three ATP — the total is 45.5 per glucose. Charging the cost of importing phosphate and exchanging ATP for ADP against the membrane potential brings the effective ratio to about 4, and the total to 32. The older textbook figure of 38 embedded a ratio near 3.3 and ignored transport entirely. Note what this means: the ATP yield per glucose has never been measured directly. What is measured is the proton current and the ATP flux, and the yield is their quotient — which is why the number moved from 38 to 30–32 within a generation without any new discovery about the pathway.',
      }),
      order('Put these events in the order the chemiosmotic mechanism requires, from a reduced carrier to a new ATP.', [
        'NADH delivers two electrons to Complex I',
        'Electrons pass down the carriers towards oxygen, each transfer exergonic',
        'Protons are pumped into the intermembrane space, building a gradient and a membrane potential',
        'Protons return through the Fo ring of the synthase, turning the c-ring and the γ shaft',
        'The rotating shaft forces each F1 site through a conformational cycle that releases ATP',
      ], 'The ordering is the hypothesis. Mitchell’s claim was that steps two and four are connected by nothing but the gradient — no chemical intermediate — and the decisive evidence was that an artificially imposed gradient drives step five with no electron transport at all, while an uncoupler that lets protons leak abolishes ATP synthesis and accelerates electron transport. Both results are impossible under a chemical-intermediate model and required under this one. The last step is Boyer’s binding-change mechanism, and the detail that energy is spent releasing ATP rather than forming it was confirmed when single F1 molecules were watched rotating in discrete 120° steps under a microscope.'),
    ],
  },
  {
    id: 'bioc-u7-7-2',
    title: 'The Photon Sets the Ceiling',
    intro: 'Photosynthetic efficiency is limited by how much energy one usable photon carries, not by the chemistry of carbon.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength until a mole of photons carries **175.9** kJ — the energy at the long-wavelength limit of Photosystem II.`,
        label: 'wavelength (nm)', range: [400, 800], step: 0.1, start: 450,
        value: photonEnergy, target: 175.921, tol: 0.5,
        readout: (x) => `${x.toFixed(1)} nm gives ${photonEnergy(x).toFixed(2)} kJ/mol of photons`,
        reveal: (x) => `You chose ${x.toFixed(1)} nm. The answer is 680.0 nm.`,
        why: 'E = hcN_A/λ, so a 680 nm photon carries 175.9 kJ/mol and a 450 nm photon carries 265.9. Eight photons are needed per CO₂ fixed, which is 1407 kJ/mol against the 478 kJ/mol stored in one sixth of a glucose: a ceiling of 34 %. Two consequences follow. A photon longer than about 680 nm cannot drive Photosystem II at all, so that part of the spectrum is unavailable; and a photon shorter than 680 nm has its excess energy dissipated as heat within picoseconds, so the blue photon’s extra 90 kJ/mol is simply lost. Raising the ceiling therefore means changing the pigments, not the Calvin cycle — which is why engineering efforts target light harvesting and photorespiration rather than carbon chemistry.',
      }),
      match('Match each feature of photosynthesis to the problem it solves or creates.', [
        ['Two photosystems in series', 'No usable photon alone spans water to NADP⁺, so each electron is excited twice'],
        ['Rubisco’s oxygenase side reaction', 'Fixes O₂ instead of CO₂, consuming ATP and losing fixed carbon'],
        ['The C4 pathway', 'Concentrates CO₂ at rubisco in a second cell type, worth its 2 ATP above about 25 °C'],
        ['The CAM pathway', 'Separates capture from fixation in time, opening stomata at night to save water'],
        ['Light regulation of the Calvin cycle', 'Stops carbon fixation consuming ATP in the dark'],
      ], 'Three of these five are responses to the same problem: rubisco cannot distinguish CO₂ from O₂ on electronic grounds, because its enediolate intermediate is reactive towards both, and oxygen is 21 % of the atmosphere while CO₂ is 0.04 %. The competition worsens with temperature because CO₂ solubility falls faster than O₂’s, which is why C4 and CAM are advantageous in hot or dry conditions and not otherwise. Both evolved repeatedly and recently, which is itself evidence that photorespiration became a serious cost only as atmospheric CO₂ fell — the enzyme was adequate in the atmosphere it evolved in.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'bioc-u8-8-1',
    title: 'What Doubling an Enzyme Actually Buys',
    intro: 'A flux control coefficient converts a change in one enzyme into a change in a pathway, and the conversion is usually disappointing.',
    rounds: [
      dial({
        prompt: r`An enzyme's activity is raised by 10 %. Slide its flux control coefficient until the flux rise reaches **6.09 %**.`,
        label: 'flux control coefficient', range: [0, 1], step: 0.001, start: 0.1,
        value: fluxRise, target: 6.08732, tol: 0.05,
        readout: (x) => `C = ${x.toFixed(3)} gives a flux rise of ${fluxRise(x).toFixed(3)} %`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.620, a step holding most of the control.`,
        why: 'The finite response is (1 + Δe/e)^C − 1, so a coefficient of 0.62 turns a 10 % enzyme increase into 6.09 %, against the 6.2 % the first-order form predicts. Note the upper end of the dial: even a coefficient of 1, the entire control of the pathway, converts 10 % into only 10 %. And extrapolating is worse than the linearisation suggests — a tenfold increase at C = 0.62 gives 317 % rather than the 620 % first order predicts, because as the enzyme is raised its own coefficient falls and control passes downstream. This is the quantitative reason metabolic engineering’s early record of single-gene overexpressions was so poor.',
      }),
      sort('Sort these claims by whether metabolic control analysis supports them.', ['Supported', 'Not supported'], [
        ['The flux control coefficients of a pathway sum to exactly one at steady state', 0],
        ['Control is generally shared across several steps rather than held by one', 0],
        ['Control relocates towards whichever step is nearest saturation as conditions change', 0],
        ['An overexpression producing no flux change shows the control coefficient is small at that state', 0],
        ['Every pathway has a rate-limiting step that holds all of its control', 1],
        ['A strongly regulated step must be the one holding most of the control', 1],
      ], 'The summation theorem is exact and follows from nothing more than the definition of a steady state plus the fact that scaling every enzyme equally scales the flux equally, so it holds whatever the individual kinetics. That makes the single-bottleneck picture a limiting case — possible, but requiring every other coefficient to be zero. The last false claim is the subtler one: a step can be heavily regulated precisely so that it does not limit flux, since the regulation adjusts its activity to match demand and thereby keeps its coefficient low. Phosphofructokinase is the standard example, and in several measured systems the largest coefficient sits on glucose transport or on downstream ATP consumption instead.'),
    ],
  },
  {
    id: 'bioc-u8-8-2',
    title: 'A Regression Is Not a Conversion',
    intro: 'Glycated haemoglobin reports a time-averaged glucose, and the relation between the two is a fitted line with real scatter. None of this is advice for any individual.',
    rounds: [
      dial({
        prompt: r`Using the population regression $\mathrm{eAG} = 28.7A_{1c} - 46.7$, slide the HbA1c until the estimated average glucose reaches **154.2** mg/dL.`,
        label: 'HbA1c (%)', range: [4, 14], step: 0.01, start: 10,
        value: estimatedAverageGlucose, target: 154.2, tol: 0.5,
        readout: (x) => `HbA1c ${x.toFixed(2)} % gives eAG = ${estimatedAverageGlucose(x).toFixed(1)} mg/dL`,
        reveal: (x) => `You chose ${x.toFixed(2)} %. The answer is 7.00 %, which is 154.2 mg/dL or 8.56 mmol/L.`,
        why: 'The line is a regression fitted across a population by comparing HbA1c with weeks of continuous glucose monitoring, and its residual scatter is substantial: people with the same HbA1c can differ by tens of mg/dL in average glucose, because glycation rate and red cell lifespan both vary. So the output is a population estimate, not a measurement of one person’s average. The general point is one this course meets repeatedly: a fitted relation between two quantities is not a conversion between them, and treating the line as a formula discards the scatter, which is precisely the information that says how much to trust it. None of this is advice for any individual about interpreting a test result.',
      }),
      match('Match each element of glucose regulation to what it does. None of this is advice for any individual.', [
        ['Protein kinase A', 'Phosphorylates glycogen synthase to inactivate it and phosphorylase kinase to activate it'],
        ['Reciprocal regulation', 'Lets one signal switch synthesis off and breakdown on, preventing a futile cycle'],
        ['Glucose 6-phosphatase', 'Present in liver and absent in muscle, which is why only liver glycogen reaches the blood'],
        ['Cascade amplification', 'Turns a nanomolar hormone signal into a millimolar metabolic change'],
        ['Insulin resistance', 'Blunted downstream effects at normal or raised hormone concentration'],
      ], 'The architecture answers a quantitative problem. Liver glycogen is about 100 g, which is 617 mmol of glucose residues and lasts roughly sixteen hours at basal output, so the store is an overnight buffer and the regulation has to be fast. A kinase cascade supplies both the speed and the amplification, and using one kinase on two substrates with opposite effects supplies the reciprocity that stops the two pathways running simultaneously. The third entry explains why muscle’s larger store does not help: without the phosphatase, muscle glycogen cannot leave as glucose, and its carbon returns to the liver as lactate instead.'),
    ],
  },
];
