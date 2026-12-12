import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;

const H = 6.62607015e-34;
const ME = 9.1093837015e-31;
const EV = 1.602176634e-19;
const AMU = 1.66053906660e-27;
const CCM = 2.99792458e10;
const KB = 1.380649e-23;
const R = 8.314;
const RT = (R * 298) / 1000;
/** The reduced mass of H–Cl, in kilograms, from 1.00783 u and 34.9689 u. */
const MU_HCL = ((1.00783 * 34.9689) / (1.00783 + 34.9689)) * AMU;

/** Ground-state energy, in eV, of an electron in a one-dimensional box of length L nanometres. */
export const boxEnergyEv = (lNm: number) => (H * H) / (8 * ME * (lNm * 1e-9) ** 2) / EV;
/** Harmonic wavenumber, in cm⁻¹, of H–Cl at force constant k in N/m. */
export const vibWavenumber = (k: number) => Math.sqrt(k / MU_HCL) / (2 * Math.PI * CCM);
/** Bond length, in pm, implied for H–Cl by a rotational constant b in cm⁻¹. */
export const bondLengthPm = (b: number) => Math.sqrt(H / (8 * Math.PI * Math.PI * CCM * b) / MU_HCL) * 1e12;
/** Proton resonance frequency, in MHz, at field b0 in tesla, with γ/2π = 42.577 MHz/T. */
export const protonFreq = (b0: number) => 42.577 * b0;
/** Percentage of molecules in the upper of two nondegenerate levels gap kJ/mol apart at 298 K. */
export const upperPct = (gap: number) => 100 / (1 + Math.exp(gap / RT));
/** Rotational partition function at temperature t for a molecule of rotational constant 10.585 cm⁻¹ and σ = 1. */
export const qRot = (t: number) => t / ((H * CCM * 10.585) / KB);

export const PCHEM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'pchem-u4-4-1',
    title: 'What Confinement Costs',
    intro: 'The energy of a confined particle goes as the inverse square of the box, which is why quantisation is a property of small things.',
    rounds: [
      dial({
        prompt: r`An electron in a one-dimensional box has $E_1 = h^2/8mL^2$. Slide the box length until the ground-state energy reaches **0.376 eV**.`,
        label: 'box length (nm)', range: [0.5, 5], step: 0.001, start: 3,
        value: boxEnergyEv, target: 0.3760302, tol: 0.004,
        readout: (x) => `E₁ = ${boxEnergyEv(x).toFixed(4)} eV`,
        reveal: (x) => `You chose ${x.toFixed(3)} nm. The answer is 1.000 nm.`,
        why: 'At 1.00 nm the ground state sits 0.376 eV above the bottom of the box, and the first transition is three times that, 1.13 eV, in the near infrared. Because E goes as 1/L², shrinking the box to 0.100 nm — an atomic dimension — raises the energy a hundredfold to 37.6 eV, which is why confinement energies matter for electrons in molecules and not for billiard balls.',
      }),
      match('Match each feature of the particle-in-a-box solution to what it tells you.', [
        ['There is no n = 0 state', 'A confined particle must have zero-point energy'],
        ['The nth state has n − 1 interior nodes', 'More curvature means more kinetic energy'],
        ['⟨x⟩ = L/2 for every state', 'The probability density is symmetric about the centre'],
        ['⟨p⟩ = 0 for every state', 'A standing wave carries no net momentum'],
        ['A cubic box has degenerate levels', 'Equivalent axes give states of equal energy'],
      ], 'Each item is read straight off the wavefunctions rather than added as an extra assumption. The absence of n = 0 is the sharpest: it is not that zero energy is forbidden by decree, but that a wavefunction which is zero everywhere describes no particle.'),
    ],
  },
  {
    id: 'pchem-u4-4-2',
    title: 'A Bond as a Spring',
    intro: 'A force constant and a reduced mass are all it takes to predict where a bond absorbs.',
    rounds: [
      dial({
        prompt: r`H–Cl has a reduced mass of 0.9796 u, and $\tilde\nu = (1/2\pi c)\sqrt{k/\mu}$. Slide the force constant until the wavenumber reaches **2990 cm⁻¹**.`,
        label: 'force constant (N/m)', range: [100, 1200], step: 0.1, start: 200,
        value: vibWavenumber, target: 2990.0328, tol: 4,
        readout: (x) => `${vibWavenumber(x).toFixed(0)} cm⁻¹`,
        reveal: (x) => `You chose ${x.toFixed(1)} N/m. The answer is 516.0 N/m.`,
        why: 'A force constant of 516 N/m puts H–Cl at 2990 cm⁻¹, within 4 % of the observed fundamental at 2886 — the gap being anharmonicity. Because the wavenumber goes as the square root of k, doubling the force constant raises the frequency by only 41 %, which is why single, double and triple bonds absorb at roughly 1100, 1700 and 2200 cm⁻¹ rather than in the ratio 1 : 2 : 3.',
      }),
      sort('Sort these changes by whether they alter a vibrational frequency.', ['Changes the frequency', 'Leaves it essentially unchanged'], [
        ['Replacing hydrogen by deuterium', 0],
        ['Changing a single bond to a double bond', 0],
        ['Conjugating the bond with an adjacent π system', 0],
        ['Replacing ¹²C by ¹³C in a C–H stretch', 1],
        ['Raising the temperature of the sample by 20 K', 1],
        ['Doubling the concentration in an inert solvent', 1],
      ], 'Frequency depends on the force constant and the reduced mass, so changing either changes it. Deuterium changes the reduced mass by a factor of 1.86; ¹³C in a C–H stretch barely changes it, because the reduced mass is dominated by the light atom. Temperature and concentration change populations and line shapes but not the level spacing.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'pchem-u5-5-1',
    title: 'A Bond Length from a Line Spacing',
    intro: 'A rotational constant converts into a moment of inertia and then into a distance, with nothing fitted.',
    rounds: [
      dial({
        prompt: r`For H–Cl, $\tilde B = h/8\pi^2cI$ with $I = \mu r^2$ and $\mu = 0.9796$ u. Slide the rotational constant until the bond length reaches **127.5 pm**.`,
        label: 'rotational constant (cm⁻¹)', range: [5, 30], step: 0.001, start: 25,
        value: bondLengthPm, target: 127.5055, tol: 0.3,
        readout: (x) => `r = ${bondLengthPm(x).toFixed(2)} pm`,
        reveal: (x) => `You chose ${x.toFixed(3)} cm⁻¹. The answer is 10.585 cm⁻¹.`,
        why: 'A measured line spacing of 21.17 cm⁻¹ gives B̃ = 10.585 cm⁻¹, hence I = 2.644 × 10⁻⁴⁷ kg m² and r = 127.5 pm. Every step is an identity, which is why microwave spectroscopy is the reference method for bond lengths in small molecules. Note the inverse square-root dependence: a molecule with a quarter of this rotational constant has twice the bond length.',
      }),
      order('Put these in order, from a measured spectrum to a bond length.', [
        'Measure the spacing between adjacent lines in the pure rotational spectrum',
        'Halve it, because the ΔJ = ±1 rule spaces the lines by twice the rotational constant',
        'Convert the rotational constant to a moment of inertia with B̃ = h/8π²cI',
        'Divide by the reduced mass computed from the atomic masses',
        'Take the square root to obtain the internuclear distance',
      ], 'Nothing in the chain is fitted, and the atomic masses are known to nine figures, so the precision of the bond length is set by the precision of the line positions. The method needs a permanent dipole moment, which is why homonuclear diatomics show no pure rotational spectrum at all.'),
    ],
  },
  {
    id: 'pchem-u5-5-2',
    title: 'Why a Spectrometer Is Sold by Its Frequency',
    intro: 'A magnetic field and a nuclear constant give a resonance frequency directly.',
    rounds: [
      dial({
        prompt: r`Protons have $\gamma/2\pi = 42.577$ MHz/T, so $\nu = \gamma B_0/2\pi$. Slide the field until the resonance frequency reaches **500 MHz**.`,
        label: 'magnetic field (T)', range: [1, 25], step: 0.01, start: 5,
        value: protonFreq, target: 499.85, tol: 2,
        readout: (x) => `${protonFreq(x).toFixed(2)} MHz`,
        reveal: (x) => `You chose ${x.toFixed(2)} T. The answer is 11.74 T.`,
        why: 'A "500 MHz" spectrometer is an 11.74 T magnet, and the number quoted is the proton frequency rather than the field. That convention exists because the useful quantities scale with frequency: a chemical shift in ppm is the same on every instrument, while the hertz separation of two signals — and therefore the resolution against a fixed coupling constant — is proportional to it.',
      }),
      match('Match each NMR observable to what it reports, and to how it scales with field.', [
        ['The chemical shift in ppm', 'The electronic environment; independent of field'],
        ['The separation of two signals in Hz', 'The same shift difference; proportional to field'],
        ['The coupling constant in Hz', 'A through-bond interaction; independent of field'],
        ['The area under a signal', 'How many equivalent nuclei give it'],
        ['The excess population in the lower spin state', 'The intrinsic sensitivity; proportional to field'],
      ], 'The whole convention follows from which quantities scale with the applied field and which do not. Shielding is a fraction of the field, so δ in ppm is transferable; coupling is a molecular property, so J in Hz is transferable. Reporting either in the other unit makes spectra from different instruments incomparable.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'pchem-u6-6-1',
    title: 'What a Kilojoule Buys at Room Temperature',
    intro: 'RT is 2.478 kJ/mol at 298 K, and every population ratio in chemistry is measured against it.',
    rounds: [
      dial({
        prompt: r`Two nondegenerate levels are separated by some energy, and the upper is occupied in proportion to $e^{-\Delta E/RT}$. Slide the gap until the upper level holds **40.0 %** of the molecules at 298 K.`,
        label: 'energy gap (kJ/mol)', range: [0.1, 10], step: 0.001, start: 5,
        value: upperPct, target: 40.0442676, tol: 0.05,
        readout: (x) => `${upperPct(x).toFixed(2)} % in the upper level`,
        reveal: (x) => `You chose ${x.toFixed(3)} kJ/mol. The answer is 1.000 kJ/mol.`,
        why: 'One kilojoule per mole is 0.40 RT at 298 K, so it leaves 40 % of the molecules upstairs — a gap of one kilojoule is almost no gap at all. Ten kilojoules leaves 1.8 %, and fifty leaves two in a billion. This is why conformational mixtures are the rule and why selectivities of 99:1 need only about 11 kJ/mol of discrimination.',
      }),
      sort('Sort these energy gaps by whether the upper state is appreciably populated at 298 K.', ['Appreciably populated', 'Essentially empty'], [
        ['A rotational level 0.1 kJ/mol up', 0],
        ['A conformer 2 kJ/mol up', 0],
        ['A hydrogen-bonded pair 10 kJ/mol up', 0],
        ['A vibrational level 36 kJ/mol up', 1],
        ['An electronic excited state 300 kJ/mol up', 1],
        ['A transition state 90 kJ/mol up', 1],
      ], 'The scale is RT = 2.478 kJ/mol. Anything within a few RT is mixed; anything beyond about ten RT is empty for practical purposes. The 10 kJ/mol case is the interesting one — 1.8 % is small but far from negligible, and it is enough to carry a catalytic cycle.'),
    ],
  },
  {
    id: 'pchem-u6-6-2',
    title: 'Counting the States in Play',
    intro: 'A rotational partition function is a ratio of temperatures, and its value says how many levels are thermally awake.',
    rounds: [
      dial({
        prompt: r`A diatomic with $\tilde B = 10.585$ cm⁻¹ has $\theta_{\text{rot}} = hc\tilde B/k_B$ and $q_{\text{rot}} = T/\theta_{\text{rot}}$. Slide the temperature until the rotational partition function reaches **19.57**.`,
        label: 'temperature (K)', range: [50, 500], step: 0.1, start: 100,
        value: qRot, target: 19.568, tol: 0.05,
        readout: (x) => `q_rot = ${qRot(x).toFixed(3)}`,
        reveal: (x) => `You chose ${x.toFixed(1)} K. The answer is 298.0 K.`,
        why: 'θ_rot is 15.23 K here, so at 298 K about twenty rotational states are in play — which is consistent with the band envelope peaking near J = 3 and extending well beyond. The same molecule’s vibration has θ_vib = 4302 K, giving q_vib = 1.0000005: one state, and the reason its heat capacity is 5R/2 rather than 7R/2.',
      }),
      order('Put these degrees of freedom in order of the temperature at which they become excited, lowest first.', [
        'Translation, whose levels are spaced by less than a microkelvin in a macroscopic container',
        'Rotation of a heavy diatomic, with a characteristic temperature of a few kelvin',
        'Rotation of a hydride, with a characteristic temperature of tens of kelvin',
        'Vibration of a bond, with a characteristic temperature of thousands of kelvin',
        'Electronic excitation, with a characteristic temperature of tens of thousands of kelvin',
      ], 'The ordering is the ordering of energy gaps, and it is why the heat capacity of a gas climbs in steps as it is heated. At 298 K the first three are fully classical and contribute to equipartition, while the last two are frozen out — which is the whole reason a diatomic measures 5R/2 and not 7R/2.'),
    ],
  },
];
