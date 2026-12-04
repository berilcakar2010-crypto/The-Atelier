import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const MU0 = 4 * Math.PI * 1e-7;
const QE = 1.6e-19;
const MP = 1.673e-27;
const C = 3e8;

/** Orbit radius (cm) of a proton at 10⁶ m/s in field B (T). */
export const protonRadius = (B: number) => ((MP * 1e6) / (QE * B)) * 100;
/** Field (μT) at the centre of a loop of radius R carrying 2 A. */
export const loopCentre = (R: number) => ((MU0 * 2) / (2 * R)) * 1e6;
/** Field (mT) inside a solenoid with n turns per metre carrying 2 A. */
export const solenoidB = (n: number) => MU0 * n * 2 * 1e3;
/** ∮A·dl (mWb) around a circle of radius 0.1 m in a uniform field B (T). */
export const circulation = (B: number) => 2 * Math.PI * 0.1 * ((B * 0.1) / 2) * 1e3;
/** Peak emf (V) of a 50-turn, 0.01 m² coil in 0.5 T at angular speed ω. */
export const genPeak = (w: number) => 50 * 0.5 * 0.01 * w;
/** RL time constant (ms) for L = 0.02 H and resistance R. */
export const rlTau = (R: number) => (0.02 / R) * 1e3;
/** Resonant frequency (MHz) of 10 μH with C picofarads. */
export const lcFreq = (pf: number) => 1 / (2 * Math.PI * Math.sqrt(1e-5 * pf * 1e-12)) / 1e6;
/** Displacement current (mA) in a 1 μF capacitor charging at dV/dt. */
export const dispCurrent = (rate: number) => 1e-6 * rate * 1e3;
/** Wave speed as a fraction of c in a nonmagnetic medium of permittivity εᵣ. */
export const slowLight = (er: number) => 1 / Math.sqrt(er);
/** Poynting power (W) into a 5 Ω resistor carrying I. */
export const intoWire = (I: number) => I * I * 5;
/** Wavelength (m) at frequency f MHz. */
export const wavelength = (f: number) => C / (f * 1e6);
/** Intensity (W/m²) of 100 W/m² polarised light after a polariser at θ degrees. */
export const malus = (deg: number) => 100 * Math.cos((deg * Math.PI) / 180) ** 2;
/** Force (mN) of 1361 W/m² sunlight reflected by a sail of area A. */
export const sailForce = (A: number) => ((2 * 1361 * A) / C) * 1e3;
/** Dipole scattering at wavelength λ nm relative to 700 nm. */
export const scatterRatio = (nm: number) => (700 / nm) ** 4;

/** Electromagnetism benches, units 4–7. */
export const EM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'em-u4-4-1',
    title: 'Bend the Proton',
    intro: 'A magnetic field curls a charge into a circle of radius mv/(qB).',
    rounds: [
      dial({
        prompt: r`A proton moves at $10^6$ m/s across a uniform field. Slide $B$ until it circles with radius **5 cm**.`,
        label: 'B (T)', range: [0.05, 1], step: 0.001, start: 0.5,
        value: protonRadius, target: 5, tol: 0.05,
        readout: (B) => `r = ${protonRadius(B).toFixed(3)} cm`,
        reveal: (B) => `You chose B = ${B.toFixed(3)} T. B = mv/(qr) ≈ 0.209 T.`,
        why: 'Solve r = mv/(qB) for the field B.',
      }),
      pick('A charge circles in a uniform magnetic field. Pick every true statement.', [
        ['Doubling its speed doubles the radius', true],
        ['Doubling its speed leaves the period unchanged', true],
        ['The magnetic force does no work on it', true],
        ['Doubling B halves the radius', true],
        ['Its speed slowly increases', false],
        ['Doubling its mass halves the period', false],
      ], 'r = mv/(qB) and T = 2πm/(qB).'),
    ],
  },
  {
    id: 'em-u4-4-2',
    title: 'Field at the Centre',
    intro: 'A loop’s central field μ₀I/(2R) grows as the loop shrinks.',
    rounds: [
      dial({
        prompt: r`A circular loop carries 2 A. Slide its radius until the field at its centre is **20 μT**.`,
        label: 'R (m)', range: [0.01, 0.2], step: 0.0001, start: 0.1,
        value: loopCentre, target: 20, tol: 0.2,
        readout: (R) => `B = ${loopCentre(R).toFixed(3)} μT`,
        reveal: (R) => `You chose R = ${R.toFixed(4)} m. R = μ₀I/(2B) ≈ 0.0628 m.`,
        why: 'Solve B = μ₀I/(2R) for the radius R.',
      }),
      sort('Two long parallel wires carry currents. Do they attract or repel?', ['Attract', 'Repel'], [
        ['1 A and 1 A, same direction', 0],
        ['5 A and 2 A, same direction', 0],
        ['3 A and 0.5 A, same direction', 0],
        ['1 A and 1 A, opposite directions', 1],
        ['5 A and 2 A, opposite directions', 1],
        ['3 A and 0.5 A, opposite directions', 1],
      ], 'Parallel currents attract; antiparallel currents repel.'),
    ],
  },
  {
    id: 'em-u4-4-3',
    title: 'Wind the Solenoid',
    intro: 'Inside a long solenoid B = μ₀nI, whatever its radius.',
    rounds: [
      dial({
        prompt: r`A solenoid carries 2 A. Slide the turns per metre until the field inside is **5 mT**.`,
        label: 'n (turns per metre)', range: [0, 5000], step: 1, start: 1000,
        value: solenoidB, target: 5, tol: 0.02,
        readout: (n) => `B = ${solenoidB(n).toFixed(4)} mT`,
        reveal: (n) => `You chose n = ${n.toFixed(0)}. n = B/(μ₀I) ≈ 1989 turns per metre.`,
        why: 'Solve B = μ₀nI for the winding density.',
      }),
      match('Match each current distribution with its field.', [
        ['Outside a long straight wire', 'μ₀I/(2πr)'],
        ['Inside a wire with uniform current', 'μ₀Ir/(2πR²)'],
        ['Inside a long solenoid', 'μ₀nI'],
        ['Inside a toroid', 'μ₀NI/(2πr)'],
        ['Outside a coaxial cable', '0'],
      ], 'Ampère’s law with the loop that fits each symmetry.'),
    ],
  },
  {
    id: 'em-u4-4-4',
    title: 'Flux by Circulation',
    intro: 'The flux through a loop equals the circulation of A around it.',
    rounds: [
      dial({
        prompt: r`A uniform field $B$ has $A_\phi=Br/2$. Slide $B$ until $\oint\mathbf A\cdot d\mathbf l$ around a circle of radius 0.1 m is **10 mWb**.`,
        label: 'B (T)', range: [0, 1], step: 0.001, start: 0.5,
        value: circulation, target: 10, tol: 0.05,
        readout: (B) => `∮A·dl = ${circulation(B).toFixed(3)} mWb`,
        reveal: (B) => `You chose B = ${B.toFixed(3)} T. πr²B = 0.01 Wb at B ≈ 0.318 T.`,
        why: 'Stokes’s theorem: ∮A·dl = ∫B·dA = πr²B.',
      }),
      pick('Which vector potentials give the uniform field B ẑ?', [
        ['(−By/2, Bx/2, 0)', true],
        ['(0, Bx, 0)', true],
        ['(−By, 0, 0)', true],
        ['(By/2, −Bx/2, 0)', false],
        ['(Bx, 0, 0)', false],
        ['(0, 0, Bz)', false],
      ], 'Compute ∂ₓA_y − ∂_yAₓ for each.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'em-u5-5-1',
    title: 'Spin the Generator',
    intro: 'A coil turning in a field gives a peak emf NBAω.',
    rounds: [
      dial({
        prompt: r`A 50-turn coil of 0.01 m² turns in 0.5 T. Slide the angular speed until the peak emf is **120 V**.`,
        label: 'ω (rad/s)', range: [0, 1000], step: 1, start: 100,
        value: genPeak, target: 120, tol: 1,
        readout: (w) => `peak emf = ${genPeak(w).toFixed(2)} V`,
        reveal: (w) => `You chose ω = ${w.toFixed(0)} rad/s. ω = 120/(NBA) = 480 rad/s.`,
        why: 'The flux NBA cos ωt changes at peak rate NBAω.',
      }),
      sort('Is an emf induced in the loop?', ['Yes', 'No'], [
        ['A magnet is pushed into a coil', 0],
        ['A loop rotates in a steady field', 0],
        ['A loop shrinks in a steady field', 0],
        ['A fixed loop sits in a steady field', 1],
        ['A loop slides within a uniform field without turning', 1],
        ['A steady current flows in a nearby fixed wire', 1],
      ], 'Only a changing flux induces an emf.'),
    ],
  },
  {
    id: 'em-u5-5-2',
    title: 'Set the Time Constant',
    intro: 'An RL circuit settles on the time scale L/R.',
    rounds: [
      dial({
        prompt: r`An inductor of 0.02 H is in series with a resistor. Slide $R$ until the time constant is **4 ms**.`,
        label: 'R (Ω)', range: [1, 20], step: 0.1, start: 10,
        value: rlTau, target: 4, tol: 0.05,
        readout: (R) => `τ = ${rlTau(R).toFixed(3)} ms`,
        reveal: (R) => `You chose R = ${R.toFixed(1)} Ω. R = L/τ = 5 Ω.`,
        why: 'τ = L/R, so R = 0.02/0.004.',
      }),
      match('Match each time after switching on with the fraction of the final current.', [
        ['τ', '63.2 %'],
        ['2τ', '86.5 %'],
        ['3τ', '95.0 %'],
        ['5τ', '99.3 %'],
      ], 'I/I_final = 1 − e^(−t/τ).'),
    ],
  },
  {
    id: 'em-u5-5-3',
    title: 'Tune the Radio',
    intro: 'An LC circuit resonates at 1/(2π√(LC)).',
    rounds: [
      dial({
        prompt: r`A 10 μH coil is paired with a variable capacitor. Slide $C$ until the circuit resonates at **1 MHz**.`,
        label: 'C (pF)', range: [500, 5000], step: 1, start: 1000,
        value: lcFreq, target: 1, tol: 0.005,
        readout: (c) => `f = ${lcFreq(c).toFixed(4)} MHz`,
        reveal: (c) => `You chose ${c.toFixed(0)} pF. C = 1/((2πf)²L) ≈ 2533 pF.`,
        why: 'Solve f = 1/(2π√(LC)) for the capacitance C.',
      }),
      pick('Pick every true statement about magnetic energy.', [
        ['A 0.5 H inductor at 2 A stores 1 J', true],
        ['Doubling the current quadruples the stored energy', true],
        ['A 1 T field stores about 400 kJ per cubic metre', true],
        ['In an LC circuit the energy alternates between C and L', true],
        ['The energy of a solenoid is stored mainly in its wire', false],
        ['Halving C halves the LC frequency', false],
      ], 'U = ½LI², u = B²/(2μ₀), ω = 1/√(LC).'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'em-u6-6-1',
    title: 'Current Across the Gap',
    intro: 'Between capacitor plates, the changing field acts as a current C dV/dt.',
    rounds: [
      dial({
        prompt: r`A 1 μF capacitor is charging. Slide $dV/dt$ until the displacement current between its plates is **2 mA**.`,
        label: 'dV/dt (V/s)', range: [0, 5000], step: 10, start: 500,
        value: dispCurrent, target: 2, tol: 0.05,
        readout: (v) => `I_d = ${dispCurrent(v).toFixed(3)} mA`,
        reveal: (v) => `You chose ${v.toFixed(0)} V/s. C dV/dt = 2 mA at 2000 V/s.`,
        why: 'I_d = ε₀ dΦ_E/dt = C dV/dt.',
      }),
      pick('A capacitor is charging. Pick every true statement.', [
        ['The displacement current between the plates equals the current in the wire', true],
        ['A magnetic field circles the gap between the plates', true],
        ['No charge crosses the gap', true],
        ['Ampère’s law without the displacement term gives conflicting answers', true],
        ['The magnetic field in the gap is zero', false],
        ['Electrons jump across the gap to carry the current', false],
      ], 'Maxwell’s displacement current makes the law consistent.'),
    ],
  },
  {
    id: 'em-u6-6-2',
    title: 'Slow Light',
    intro: 'In a nonmagnetic medium light travels at c/√εᵣ.',
    rounds: [
      dial({
        prompt: r`Slide the relative permittivity of a nonmagnetic medium until light travels at **0.6 c** in it.`,
        label: 'εᵣ', range: [1, 10], step: 0.01, start: 1,
        value: slowLight, target: 0.6, tol: 0.01,
        readout: (e) => `v = ${slowLight(e).toFixed(4)} c, n = ${Math.sqrt(e).toFixed(3)}`,
        reveal: (e) => `You chose εᵣ = ${e.toFixed(2)}. n = 1/0.6 ≈ 1.667, so εᵣ = n² ≈ 2.78.`,
        why: 'v = c/n with n = √εᵣ when μᵣ = 1.',
      }),
      match('Match each of Maxwell’s equations with its name.', [
        ['∇·E = ρ/ε₀', 'Gauss’s law'],
        ['∇·B = 0', 'No magnetic monopoles'],
        ['∇×E = −∂B/∂t', 'Faraday’s law'],
        ['∇×B = μ₀J + μ₀ε₀∂E/∂t', 'Ampère–Maxwell law'],
      ], 'Divergences give sources; curls give circulation.'),
    ],
  },
  {
    id: 'em-u6-6-3',
    title: 'Into the Wire',
    intro: 'Energy enters a resistor through the field around it, as Poynting flux.',
    rounds: [
      dial({
        prompt: r`A 5 Ω resistor carries current $I$. Slide $I$ until the Poynting flux into it is **80 W**.`,
        label: 'I (A)', range: [0, 10], step: 0.01, start: 1,
        value: intoWire, target: 80, tol: 1,
        readout: (I) => `inflow = ${intoWire(I).toFixed(2)} W`,
        reveal: (I) => `You chose I = ${I.toFixed(2)} A. I²R = 80 at I = 4 A.`,
        why: 'Poynting’s theorem: the inflow equals I²R.',
      }),
      sort('Which way does the Poynting vector point?', ['Into the object', 'Out of the object'], [
        ['At the surface of a resistor carrying current', 0],
        ['At the surface of a charging capacitor’s gap', 0],
        ['On the face of a solar panel in sunlight', 0],
        ['At the surface of a discharging capacitor’s gap', 1],
        ['On a sphere around a radio antenna', 1],
        ['On a sphere around a lamp', 1],
      ], 'Energy flows in where fields gain energy or do work, out from sources.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'em-u7-7-1',
    title: 'Tune the Wavelength',
    intro: 'In vacuum, λ = c/f.',
    rounds: [
      dial({
        prompt: r`Slide the frequency until the wavelength is **2 m** ($c=3\times10^8$ m/s).`,
        label: 'f (MHz)', range: [10, 500], step: 1, start: 100,
        value: wavelength, target: 2, tol: 0.02,
        readout: (f) => `λ = ${wavelength(f).toFixed(4)} m`,
        reveal: (f) => `You chose ${f.toFixed(0)} MHz. f = c/λ = 150 MHz.`,
        why: 'The wave speed in vacuum is c = fλ.',
      }),
      order('Put these kinds of radiation in order from the longest wavelength to the shortest.', [
        'Radio waves',
        'Microwaves',
        'Infrared',
        'Visible light',
        'Ultraviolet',
        'X-rays',
      ], 'The spectrum runs from radio to gamma rays as frequency rises.'),
    ],
  },
  {
    id: 'em-u7-7-2',
    title: 'Turn the Polariser',
    intro: 'Malus’s law: I = I₀cos²θ.',
    rounds: [
      dial({
        prompt: r`Polarised light of 100 W/m² meets a polariser. Turn it until **30 W/m²** passes.`,
        label: 'θ (°)', range: [0, 90], step: 0.1, start: 0,
        value: malus, target: 30, tol: 0.5,
        readout: (t) => `I = ${malus(t).toFixed(2)} W/m²`,
        reveal: (t) => `You chose θ = ${t.toFixed(1)}°. cos²θ = 0.3 at θ ≈ 56.8°.`,
        why: 'Solve cos²θ = 0.3 for the angle θ.',
      }),
      sort('Unpolarised light of 100 W/m² passes each stack of ideal polarisers. Does more than 20 W/m² emerge?', ['More than 20', '20 or less'], [
        ['One polariser', 0],
        ['Two polarisers at 0° and 30°', 0],
        ['Two polarisers at 0° and 45°', 0],
        ['Two polarisers at 0° and 90°', 1],
        ['Three polarisers at 0°, 45° and 90°', 1],
        ['Two polarisers at 0° and 60°', 1],
      ], 'Halve, then multiply by cos² of each relative angle.'),
    ],
  },
  {
    id: 'em-u7-7-3',
    title: 'Sail on Sunlight',
    intro: 'A mirror sail feels a pressure 2I/c.',
    rounds: [
      dial({
        prompt: r`Sunlight of 1361 W/m² reflects from a perfect mirror sail. Slide its area until the force is **1 mN**.`,
        label: 'area (m²)', range: [0, 300], step: 0.1, start: 50,
        value: sailForce, target: 1, tol: 0.01,
        readout: (a) => `F = ${sailForce(a).toFixed(4)} mN`,
        reveal: (a) => `You chose ${a.toFixed(1)} m². A = Fc/(2I) ≈ 110.2 m².`,
        why: 'Pressure 2I/c times area gives the force.',
      }),
      match('Match each surface with the radiation pressure of light of intensity I on it.', [
        ['Perfect absorber', 'I/c'],
        ['Perfect mirror', '2I/c'],
        ['Perfectly transparent sheet', '0'],
        ['Surface reflecting half and absorbing half', '1.5I/c'],
      ], 'Pressure = (1 + reflectance) × I/c for light that is not transmitted.'),
    ],
  },
  {
    id: 'em-u7-7-4',
    title: 'Bluer Skies',
    intro: 'Small scatterers radiate as dipoles, with power rising as ω⁴.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength until air scatters it **4 times** as strongly as 700 nm red light.`,
        label: 'λ (nm)', range: [350, 750], step: 1, start: 700,
        value: scatterRatio, target: 4, tol: 0.05,
        readout: (l) => `scattering × ${scatterRatio(l).toFixed(3)} relative to 700 nm`,
        reveal: (l) => `You chose ${l.toFixed(0)} nm. (700/λ)⁴ = 4 at λ = 700/√2 ≈ 495 nm.`,
        why: 'Dipole power grows as ω⁴, that is as 1/λ⁴.',
      }),
      sort('Does the charge radiate electromagnetic energy?', ['Radiates', 'Does not radiate'], [
        ['An electron circling at constant speed', 0],
        ['A charge oscillating on a spring', 0],
        ['A charge accelerating in a straight line', 0],
        ['A charge at rest', 1],
        ['A charge moving at constant velocity', 1],
        ['Charges in a steady current around a fixed straight wire', 1],
      ], 'Only acceleration radiates.'),
    ],
  },
];
