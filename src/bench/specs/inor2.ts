import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

/** Wavenumber, in cm^-1, of an absorption maximum at l nanometres. */
export const bandWavenumber = (l: number) => 1e7 / l;
/** Base-ten logarithm of the first-order rate constant, in s^-1, that the Eyring equation gives for a barrier of g kJ/mol at 298.15 K. */
export const eyringLogK = (g: number) =>
  Math.log10(((1.380649e-23 * 298.15) / 6.62607015e-34) * Math.exp((-g * 1000) / (8.314462618 * 298.15)));
/** Percentage ionic character of a bond 127.4 pm long whose measured dipole moment is m debye. */
export const ionicCharacter = (m: number) => (m / ((1.602176634e-19 * 1.274e-10) / 3.33564e-30)) * 100;
/** Skeletal electron pairs of a hexaborane anion B6H6 with charge c-, by Wade's rules. */
export const wadePairs = (c: number) => (12 + c) / 2;
/** Valence electron count of a group-6 metal carbonyl with k CO ligands. */
export const carbonylCount = (k: number) => 6 + 2 * k;
/** Turnover frequency, per hour, of a catalyst that reaches 10 000 turnovers in t hours. */
export const turnoverFreq = (t: number) => 10000 / t;
/** Magnitude of the Born-Lande lattice energy of sodium chloride, in kJ/mol, for an interionic distance of r0 picometres with n = 8. */
export const bornLande = (r0: number) =>
  ((6.02214076e23 * 1.747565 * 1.602176634e-19 * 1.602176634e-19) / (4 * Math.PI * 8.8541878128e-12 * r0 * 1e-12)) * (1 - 1 / 8) / 1000;
/** The intrinsic carrier factor exp(-Eg/2kT) at 300 K, as a multiple of 10^-12, for a band gap of g eV. */
export const carrierFactor = (g: number) => Math.exp((-g * 1.602176634e-19) / (2 * 1.380649e-23 * 300)) * 1e12;

export const INOR_BENCHES_2: BenchSpec[] = [
  {
    id: 'inor-u3-3-3',
    title: 'Reading a Splitting off a Spectrum',
    intro: 'A single absorption maximum of a d¹ complex is the ligand field splitting itself, once the wavelength is in the right units.',
    rounds: [
      dial({
        prompt: r`A $d^1$ octahedral complex shows one band. Slide its wavelength until the splitting it reports reaches **20 000** cm$^{-1}$.`,
        label: 'band maximum (nm)', range: [300, 900], step: 0.1, start: 700,
        value: bandWavenumber, target: 20000, tol: 40,
        readout: (x) => `${x.toFixed(1)} nm is ${bandWavenumber(x).toFixed(0)} cm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(1)} nm. The answer is 500.0 nm, close to the hexaaquatitanium(III) band at 510 nm.`,
        why: 'Wavenumbers are proportional to energy and wavelengths are not, so a spectrum has to be converted before any splitting can be read: 10⁷ divided by the wavelength in nanometres gives cm⁻¹ directly. For d¹ there is only one d–d transition and its maximum is Δo itself, which is why [Ti(H₂O)₆]³⁺ is the standard calibration case. For every other configuration the bands are combinations of Δo and the Racah parameter B, which is what Tanabe–Sugano diagrams exist to untangle; taking the first maximum as Δo for a d⁵ or d⁶ ion can be wrong by thousands of wavenumbers.',
      }),
      sort('Sort these absorptions by the molar absorptivity they are expected to show.', ['Weak, below about 100 L mol⁻¹ cm⁻¹', 'Intense, above about 1000 L mol⁻¹ cm⁻¹'], [
        ['A d–d band of octahedral [Ni(H₂O)₆]²⁺', 0],
        ['A d–d band of [Mn(H₂O)₆]²⁺, also spin-forbidden', 0],
        ['A d–d band of a centrosymmetric d⁹ copper complex', 0],
        ['The ligand-to-metal charge transfer band of permanganate', 1],
        ['A d–d band of tetrahedral [CoCl₄]²⁻, which has no inversion centre', 1],
        ['A π→π* band of a coordinated aromatic ligand', 1],
      ], 'The Laporte rule forbids transitions between orbitals of the same parity, so d–d bands in a centrosymmetric complex are allowed only by vibrational mixing and come out two to four orders of magnitude weaker than a charge-transfer band. Removing the inversion centre, as a tetrahedral geometry does, relaxes the rule and raises the intensity by a factor of about a hundred — which is why [CoCl₄]²⁻ is an intense blue and [Co(H₂O)₆]²⁺ a pale pink at similar concentrations. Permanganate has no d electrons at all: its colour is charge transfer, fully allowed, with ε above 2000.'),
    ],
  },
  {
    id: 'inor-u3-3-4',
    title: 'From a Rate Constant to a Barrier',
    intro: 'The Eyring equation converts a measured rate into a free energy of activation, and the conversion is steep.',
    rounds: [
      dial({
        prompt: r`At 298.15 K, slide the activation free energy until the Eyring equation gives a first-order rate constant of $1.0\times10^{-3}$ s$^{-1}$, that is $\log_{10}k = -3.00$.`,
        label: 'ΔG‡ (kJ/mol)', range: [60, 120], step: 0.001, start: 70,
        value: eyringLogK, target: -3, tol: 0.02,
        readout: (x) => `ΔG‡ = ${x.toFixed(3)} kJ/mol gives log₁₀k = ${eyringLogK(x).toFixed(4)}`,
        reveal: (x) => `You chose ${x.toFixed(3)} kJ/mol. The answer is 90.143 kJ/mol, a half-life of 693 s.`,
        why: 'The prefactor kBT/h is 6.21 × 10¹² s⁻¹ at room temperature, so every rate constant is that number times an exponential penalty. One decade of rate costs RT ln 10 = 5.71 kJ/mol, which means the whole range from a stopped-flow experiment to a reaction that takes a year spans about 50 kJ/mol. That narrowness is why substitution rates across the first transition series — from microseconds for [Cu(H₂O)₆]²⁺ to days for [Cr(H₂O)₆]³⁺, fourteen orders of magnitude — correspond to barriers differing by only about 80 kJ/mol, and why a small change in ligand field stabilisation changes an observed rate so dramatically.',
      }),
      order('Put the steps of an outer-sphere electron transfer in order.', [
        'The two complexes diffuse together into a precursor assembly',
        'Both coordination spheres distort until the donor and acceptor levels match in energy',
        'The electron tunnels, with the nuclei momentarily fixed',
        'Each coordination sphere relaxes to the bond lengths of its new oxidation state',
        'The successor assembly separates into the two products',
      ], 'The Franck–Condon principle is doing the work: an electron moves far faster than nuclei, so it can only move between states of equal energy, which means the reorganisation has to be paid for before the transfer rather than after. That prepayment is the reorganisation energy λ of Marcus theory, and because it depends on how much the bond lengths change with oxidation state it explains the self-exchange rates directly: [Ru(bipy)₃]³⁺/²⁺ changes its bonds hardly at all and exchanges at 10⁹ M⁻¹ s⁻¹, while [Co(NH₃)₆]³⁺/²⁺ changes them by 18 pm and exchanges at 10⁻⁶.'),
    ],
  },
  {
    id: 'inor-u4-4-1',
    title: 'How Ionic a Bond Really Is',
    intro: 'A dipole moment and a bond length together say what fraction of an electron actually moved.',
    rounds: [
      dial({
        prompt: r`Hydrogen chloride has a bond length of $127.4$ pm, so a full unit charge would give $6.12$ D. Slide the measured dipole moment until the ionic character reaches **17.65 %**.`,
        label: 'dipole moment (D)', range: [0, 6], step: 0.001, start: 3,
        value: ionicCharacter, target: 17.649122068653885, tol: 0.2,
        readout: (x) => `${x.toFixed(3)} D is ${ionicCharacter(x).toFixed(2)} % ionic`,
        reveal: (x) => `You chose ${x.toFixed(3)} D. The answer is 1.080 D, the measured value for HCl.`,
        why: 'Dividing the measured dipole by the dipole a fully separated pair of unit charges would give turns an electrostatic measurement into a statement about charge transfer: about 0.18 of an electron has moved from hydrogen to chlorine, not one. The series runs 43 % for HF, 18 % for HCl, 12 % for HBr and 6 % for HI, tracking electronegativity difference, and it shows why "ionic" and "covalent" are the ends of a continuum rather than two kinds of bond. The same calculation on an alkali halide gas molecule gives 70 to 90 %, which is as close to the ionic limit as real molecules come.',
      }),
      match('Match each periodic trend to the reason behind it.', [
        ['Atomic radii fall across a period', 'Each added proton is screened by only about 0.35 of the electron added with it'],
        ['Atomic radii of the 5d metals barely exceed the 4d', 'The filled 4f shell screens poorly, so the nucleus pulls the valence shell in'],
        ['The second ionisation energy of an alkali metal is enormous', 'It removes an electron from a closed noble-gas core'],
        ['Electron affinity of fluorine is lower than that of chlorine', 'The small 2p shell forces the added electron into severe repulsion'],
        ['Heavier p-block elements prefer oxidation states two below the group number', 'The s pair is stabilised relativistically and becomes chemically inert'],
      ], 'Slater screening accounts for most of the first two: within a shell an added electron screens an added proton only partly, so the effective nuclear charge climbs across a period, while a filled inner shell screens almost completely, so radii jump down a group. The lanthanide contraction and the inert-pair effect are the two places where this simple picture needs help, and both come from the same source — the poor screening of f electrons and the relativistic contraction of 6s — which together make hafnium almost the size of zirconium, gold dense and yellow, and lead(II) rather than lead(IV) the stable state.'),
    ],
  },
  {
    id: 'inor-u4-4-2',
    title: 'Wade’s Rules on a Cage',
    intro: 'Counting skeletal electron pairs tells you the shape of a borane cage before any structure is measured.',
    rounds: [
      dial({
        prompt: r`For $\mathrm{B_6H_6}^{c-}$ the skeletal pairs are $(n_\mathrm{B}+n_\mathrm{H}+c)/2$. Slide the charge until the count reaches **7** pairs, the closo value for six borons.`,
        label: 'charge c on B₆H₆ᶜ⁻', range: [0, 8], step: 1, start: 0,
        value: wadePairs, target: 7, tol: 0.1,
        readout: (x) => `charge ${x.toFixed(0)}− gives ${wadePairs(x).toFixed(1)} skeletal pairs`,
        reveal: (x) => `You chose ${x.toFixed(0)}−. The answer is 2−: B₆H₆²⁻ is the closo octahedral borane.`,
        why: 'Wade’s rules say that n + 1 skeletal pairs give a closo deltahedron of n vertices, n + 2 a nido cage missing one vertex, and n + 3 an arachno cage missing two. For six borons, closo needs seven pairs, which the neutral B₆H₆ cannot supply — and indeed neutral B₆H₆ does not exist, while B₆H₆²⁻ is a stable octahedron and B₆H₁₀, with eight pairs, is nido. The rules work because the cage bonding is delocalised over the whole polyhedron rather than localised in edges, which is also why two-centre two-electron bookkeeping fails on boranes and why they were so puzzling before 1971.',
      }),
      sort('Sort these p-block observations by whether they follow from the inert-pair effect.', ['Inert-pair effect', 'A different cause'], [
        ['Lead(II) salts are stable while lead(IV) salts are strong oxidants', 0],
        ['Thallium(I) is the common state of thallium rather than thallium(III)', 0],
        ['Bismuth(III) dominates the chemistry of bismuth', 0],
        ['Nitrogen forms no pentahalide while phosphorus forms PF₅', 1],
        ['Fluorine has a lower electron affinity than chlorine', 1],
        ['Silicon forms SiO₂ networks while carbon forms discrete CO₂ molecules', 1],
      ], 'The inert-pair effect is about oxidation states two below the group number becoming preferred down groups 13 to 15, and its origin is the relativistic contraction and stabilisation of the 6s orbital rather than any failure of bonding. The three distractors are real trends with other explanations: nitrogen has no accessible d orbitals and is too small to hold five substituents, fluorine’s electron affinity is depressed by interelectron repulsion in a very compact 2p shell, and silicon’s preference for single bonds over π bonding is a matter of orbital overlap at a longer bond length. Attributing all of them to one effect is the commonest error in main-group chemistry.'),
    ],
  },
  {
    id: 'inor-u5-5-1',
    title: 'Eighteen Electrons, Counted Twice',
    intro: 'The electron count predicts which carbonyls exist, and the arithmetic is quick enough to do in the margin.',
    rounds: [
      dial({
        prompt: r`A group-6 metal contributes six electrons and each CO donates two. Slide the number of carbonyl ligands until the valence count reaches **18**.`,
        label: 'CO ligands', range: [1, 12], step: 1, start: 3,
        value: carbonylCount, target: 18, tol: 0.1,
        readout: (x) => `${x.toFixed(0)} CO ligands give a count of ${carbonylCount(x).toFixed(0)}`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 6: Cr(CO)₆, Mo(CO)₆ and W(CO)₆ are all air-stable solids.`,
        why: 'Eighteen electrons fill the nine orbitals a transition metal has available — five d, one s and three p — so a complex that reaches it has a closed shell and no low-lying vacancy to react through. The count explains the carbonyl series directly: group 6 takes six CO, group 8 takes five as Fe(CO)₅, and group 7 with an odd electron count cannot reach eighteen as a monomer, so manganese forms the metal–metal bonded dimer Mn₂(CO)₁₀ instead. Where the rule fails it fails informatively: square-planar d⁸ complexes stop at sixteen because one p orbital is pushed too high to use, and that empty site is exactly what makes them catalysts.',
      }),
      match('Match each carbonyl stretching frequency to the compound it belongs to.', [
        ['2143 cm⁻¹', 'Free carbon monoxide'],
        ['2090 cm⁻¹', 'The cation [Mn(CO)₆]⁺'],
        ['2057 cm⁻¹', 'Neutral Ni(CO)₄'],
        ['1859 cm⁻¹', 'The anion [V(CO)₆]⁻'],
      ], 'The carbonyl stretch is the most useful single number in organometallic chemistry because it reads the electron density on the metal. Back-donation from a filled metal d orbital into the CO π* orbital weakens the C–O bond, so the more electron-rich the metal, the lower the frequency: an anionic metal pushes the stretch nearly 300 cm⁻¹ below free CO, while a cationic metal barely moves it. An infrared spectrum therefore ranks ligands by donor strength, confirms an oxidation state assignment, and shows within minutes whether a new phosphine has made its metal more electron-rich.'),
    ],
  },
  {
    id: 'inor-u5-5-2',
    title: 'Turnover Number against Turnover Frequency',
    intro: 'The two standard measures of a catalyst answer different questions, and confusing them flatters a slow catalyst.',
    rounds: [
      dial({
        prompt: r`A catalyst reaches 10 000 turnovers in a run. Slide the run time until its turnover frequency is **2000** per hour.`,
        label: 'run time (h)', range: [0.5, 40], step: 0.01, start: 20,
        value: turnoverFreq, target: 2000, tol: 20,
        readout: (x) => `${x.toFixed(2)} h gives a TOF of ${turnoverFreq(x).toFixed(0)} h⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(2)} h. The answer is 5.00 h.`,
        why: 'Turnover number counts how many times a catalyst works before it dies and so measures durability; turnover frequency divides that by time and so measures speed. The two can disagree completely: an enzyme-like catalyst with a TON of 10⁶ over a week is far more durable and far slower than an industrial one with a TON of 10⁴ in five hours. Quoting a TON without a time, or a TOF without saying over what interval it was averaged, is how a catalyst paper hides a deactivation curve, because an initial TOF measured in the first minute can be ten times the figure the whole run supports.',
      }),
      order('Put the steps of the Monsanto acetic acid cycle in order, starting from the rhodium(I) anion.', [
        'Methyl iodide adds oxidatively to [Rh(CO)₂I₂]⁻, raising the count by two',
        'The methyl group migrates onto a coordinated carbonyl, opening a site',
        'Carbon monoxide coordinates at the vacant site',
        'Acetyl iodide is eliminated reductively, returning rhodium(I)',
        'Acetyl iodide is hydrolysed off the metal to acetic acid, regenerating methyl iodide',
      ], 'Each step changes the electron count by exactly two, and the cycle only closes because they alternate: oxidative addition and reductive elimination move the count and the oxidation state up and down by two, while migratory insertion and ligand coordination trade a site for a bond. Tracking the count is the fastest check on a proposed mechanism — a step that leaves a 20-electron intermediate is almost certainly wrong, and the rate-determining step here is the oxidative addition of methyl iodide, which is why the process runs on iodide promoters rather than on a better rhodium source.'),
    ],
  },
  {
    id: 'inor-u6-6-1',
    title: 'What the Ionic Model Gets Wrong',
    intro: 'Born–Landé predicts a lattice energy from geometry alone, and comparing it with experiment measures the covalency it left out.',
    rounds: [
      dial({
        prompt: r`For sodium chloride with $M = 1.747565$ and a Born exponent $n = 8$, slide the interionic distance until the Born–Landé lattice energy reaches **753.4** kJ/mol in magnitude.`,
        label: 'r₀ (pm)', range: [200, 400], step: 0.01, start: 350,
        value: bornLande, target: 753.3648941791363, tol: 3,
        readout: (x) => `r₀ = ${x.toFixed(2)} pm gives |U| = ${bornLande(x).toFixed(2)} kJ/mol`,
        reveal: (x) => `You chose ${x.toFixed(2)} pm. The answer is 282.00 pm, the measured Na–Cl distance.`,
        why: 'The lattice energy is inversely proportional to r₀, so it is the structure determination that fixes it: get the distance right and the ionic model lands within a few per cent without any adjustable parameter. For sodium chloride it gives 753 kJ/mol against the Born–Haber value of 787, and that 34 kJ/mol gap is not an error to be fixed but a measurement of what the model omits, namely covalency and dispersion. The same comparison across the silver halides opens to more than 10 %, which is why silver chloride is insoluble and sodium chloride is not: the extra binding the ionic model cannot see is real.',
      }),
      sort('Sort these quantities by whether a Born–Haber cycle measures them or a Born–Landé calculation predicts them.', ['Measured in the cycle', 'Predicted by the model'], [
        ['The enthalpy of formation of the solid', 0],
        ['The ionisation energy of the metal', 0],
        ['The electron affinity of the halogen', 0],
        ['The enthalpy of sublimation of the metal', 0],
        ['The Madelung constant of the structure type', 1],
        ['The Born exponent from compressibility', 1],
        ['The interionic distance contribution to the energy', 1],
      ], 'The point of running both routes is that they share no inputs. Every term in the cycle is a separate calorimetric or spectroscopic measurement, so the lattice energy it returns is experimental; every term in Born–Landé comes from the crystal structure and a short-range repulsion, so the value it returns is a prediction of a purely ionic model. Only because the two are independent does their difference mean anything, and that is the general shape of a good verification: not a better calculation, but a second route that could have disagreed.'),
    ],
  },
  {
    id: 'inor-u6-6-2',
    title: 'Why a Band Gap Has to Be Measured Precisely',
    intro: 'The number of intrinsic carriers depends exponentially on the gap, so a few tenths of an electronvolt change a material’s use.',
    rounds: [
      dial({
        prompt: r`At 300 K the intrinsic carrier factor is $e^{-E_g/2k_BT}$. Slide the band gap until that factor falls to **1.18** $\times 10^{-12}$.`,
        label: 'band gap (eV)', range: [1, 3], step: 0.0001, start: 1.1,
        value: carrierFactor, target: 1.1817482323816009, tol: 0.01,
        readout: (x) => `Eg = ${x.toFixed(4)} eV gives a factor of ${carrierFactor(x).toFixed(3)} × 10⁻¹²`,
        reveal: (x) => `You chose ${x.toFixed(4)} eV. The answer is 1.4200 eV, the gap of gallium arsenide.`,
        why: 'The factor of two in the exponent is because the Fermi level sits mid-gap, so each carrier costs half a gap. Silicon at 1.11 eV gives 475 × 10⁻¹² and gallium arsenide at 1.42 eV gives 1.18 × 10⁻¹², four hundred times fewer thermally generated carriers for a gap only 0.31 eV wider. That is why gallium arsenide devices tolerate higher temperatures and why the same exponential makes germanium, at 0.67 eV, leak badly above about 70 °C. The same sensitivity is why doping works at all: one boron atom per 10⁸ silicon atoms already supplies more carriers than the intrinsic thermal population.',
      }),
      match('Match each defect or dopant to what it does to a crystal.', [
        ['A Schottky defect', 'A cation and an anion vacancy together, keeping the crystal neutral'],
        ['A Frenkel defect', 'An ion displaced into an interstitial site, leaving a vacancy behind'],
        ['Phosphorus in silicon', 'Donates an electron to the conduction band, giving n-type conduction'],
        ['Boron in silicon', 'Accepts an electron and leaves a mobile hole, giving p-type conduction'],
        ['Oxygen vacancies in zirconia', 'Carry current as ions rather than as electrons, which a sensor reads'],
      ], 'Defects are not flaws to be eliminated but the mechanism of almost every useful solid-state property. Thermodynamics guarantees a population of them, since the configurational entropy of a few vacancies always outweighs their formation enthalpy at any finite temperature, and that population carries ionic conduction, diffusion and colour centres. Deliberate defects do more: four parts per million of phosphorus raise silicon’s conductivity by six orders of magnitude, which is why semiconductor silicon is purified to parts per billion first — the dopant has to be the only impurity that matters.'),
    ],
  },
];
