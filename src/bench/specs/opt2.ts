import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const C = 2.998e8;
const H = 6.626e-34;
const E = 1.602e-19;
/** hc in eV nm (≈ 1240). */
export const HC_EV_NM = ((H * C) / E) * 1e9;
const deg = (x: number) => (x * 180) / Math.PI;

/** First single-slit minimum (degrees) at 633 nm for slit width a (μm). */
export const firstMin = (a: number) => deg(Math.asin(Math.min(1, 0.633 / a)));
/** First-order angle (degrees) of 650 nm light for a grating of N lines/mm. */
export const gratingAngle = (N: number) => deg(Math.asin(Math.min(1, 650e-6 * N)));
/** Malus’s law: fraction of polarised light through a polariser at θ (degrees). */
export const malus = (t: number) => Math.cos((t * Math.PI) / 180) ** 2;
/** Brewster angle (degrees) from air into index n. */
export const brewster = (n: number) => deg(Math.atan(n));
/** Retardance in waves of quartz (Δn = 0.0092) of thickness d (μm) at 532 nm. */
export const quartzWaves = (d: number) => (0.0092 * d) / 0.532;
/** Photon energy (eV) at wavelength λ (nm). */
export const photonEv = (l: number) => HC_EV_NM / l;
/** g₁g₂ for two R = 1 m mirrors a distance L (m) apart. */
export const g1g2 = (L: number) => (1 - L) ** 2;
/** V-number of a fibre with NA 0.12 at 1310 nm and core radius a (μm). */
export const vNumber = (a: number) => ((2 * Math.PI * a) / 1.31) * 0.12;
/** Emission wavelength (nm) of an LED with band gap E_g (eV). */
export const ledNm = (g: number) => HC_EV_NM / g;

/** Optics & Photonics benches, units 4–7. */
export const OPT_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'opt-u4-4-1',
    title: 'Dark at One Degree',
    intro: 'A single slit of width a has its first minimum where a sin θ = λ.',
    rounds: [
      dial({
        prompt: r`A 633 nm laser lights a single slit. Slide the slit width until the first dark minimum is at **1°**.`,
        label: 'a (μm)', range: [5, 100], step: 0.01, start: 20,
        value: firstMin, target: 1, tol: 0.005,
        readout: (a) => `θ₁ = ${firstMin(a).toFixed(4)}°`,
        reveal: (a) => `You chose a = ${a.toFixed(2)} μm. a = λ/sin 1° ≈ 36.27 μm.`,
        why: 'Solve a sin 1° = 633 nm for a.',
      }),
      sort('At 550 nm, are the two points resolved by the Rayleigh criterion?', ['Resolved', 'Not resolved'], [
        ['Eye (5 mm pupil), points 0.5 mrad apart', 0],
        ['10 cm telescope, stars 10 μrad apart', 0],
        ['2.4 m telescope, stars 0.5 μrad apart', 0],
        ['Eye (5 mm pupil), stars 20 μrad apart', 1],
        ['10 cm telescope, stars 5 μrad apart', 1],
        ['2.4 m telescope, stars 0.2 μrad apart', 1],
      ], 'Resolved when the separation exceeds 1.22λ/D.'),
    ],
  },
  {
    id: 'opt-u4-4-2',
    title: 'Red at 25°',
    intro: 'A grating sends wavelength λ into first order where d sin θ = λ.',
    rounds: [
      dial({
        prompt: r`Slide the grating’s line density until 650 nm light leaves in first order at **25°**.`,
        label: 'lines/mm', range: [100, 1500], step: 0.1, start: 600,
        value: gratingAngle, target: 25, tol: 0.05,
        readout: (N) => `θ₁ = ${gratingAngle(N).toFixed(3)}°`,
        reveal: (N) => `You chose ${N.toFixed(1)} lines/mm. sin 25°/650 nm ≈ 650.2 lines/mm.`,
        why: 'Solve sin θ = λN for N.',
      }),
      order('A white-light beam hits a grating. Put these colours in order of first-order angle, smallest first.', [
        'Violet (400 nm)',
        'Blue (470 nm)',
        'Green (530 nm)',
        'Yellow (580 nm)',
        'Red (680 nm)',
      ], 'sin θ = λ/d grows with wavelength.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'opt-u5-5-1',
    title: 'Thirty Per Cent Through',
    intro: 'Polarised light passes a polariser at θ with fraction cos²θ.',
    rounds: [
      dial({
        prompt: r`Polarised light meets a polariser. Slide its angle until **30 %** of the light gets through.`,
        label: 'θ (°)', range: [0, 90], step: 0.01, start: 30,
        value: malus, target: 0.3, tol: 0.002,
        readout: (t) => `I/I₀ = ${malus(t).toFixed(4)}`,
        reveal: (t) => `You chose θ = ${t.toFixed(2)}°. cos²θ = 0.3 gives θ ≈ 56.79°.`,
        why: 'Solve cos²θ = 0.3.',
      }),
      sort('Does more or less than a quarter of the light get through?', ['More than 25 %', 'Less than 25 %'], [
        ['Unpolarised light, one polariser', 0],
        ['Polarised light, polariser at 30°', 0],
        ['Polarised light, polariser at 45°', 0],
        ['Unpolarised light, crossed polarisers', 1],
        ['Unpolarised light, polarisers at 0°, 45° and 90°', 1],
        ['Unpolarised light, two polarisers at 60° to each other', 1],
      ], 'Half for unpolarised light, then cos² for each later polariser.'),
    ],
  },
  {
    id: 'opt-u5-5-2',
    title: 'Brewster at 60°',
    intro: 'p-polarised light does not reflect at tan θ_B = n₂/n₁.',
    rounds: [
      dial({
        prompt: r`Slide the refractive index of a glass until its Brewster angle from air is **60°**.`,
        label: 'n', range: [1, 3], step: 0.001, start: 1.5,
        value: brewster, target: 60, tol: 0.05,
        readout: (n) => `θ_B = ${brewster(n).toFixed(3)}°`,
        reveal: (n) => `You chose n = ${n.toFixed(3)}. tan 60° = √3 ≈ 1.732.`,
        why: 'Solve tan θ_B = n.',
      }),
      order('Put these surfaces in order of normal-incidence reflectance in air, lowest first.', [
        'Water (n = 1.33)',
        'Glass (n = 1.5)',
        'Sapphire (n = 1.77)',
        'Diamond (n = 2.42)',
        'Silicon in the infrared (n = 3.5)',
      ], 'R = ((n − 1)/(n + 1))² rises with n.'),
    ],
  },
  {
    id: 'opt-u5-5-3',
    title: 'Half a Wave of Quartz',
    intro: 'A birefringent plate of thickness d delays one polarisation by Δn d/λ waves.',
    rounds: [
      dial({
        prompt: r`Slide the thickness of a quartz plate ($\Delta n=0.0092$) until it is a zero-order **half-wave** plate at 532 nm.`,
        label: 'd (μm)', range: [0, 60], step: 0.01, start: 10,
        value: quartzWaves, target: 0.5, tol: 0.002,
        readout: (d) => `retardance = ${quartzWaves(d).toFixed(4)} waves`,
        reveal: (d) => `You chose d = ${d.toFixed(2)} μm. d = 0.5 × 532 nm/0.0092 ≈ 28.91 μm.`,
        why: 'Solve Δn d/λ = 0.5 for d.',
      }),
      match('Linear light at 45° to a plate’s axes. Match the plate’s retardance with what comes out.', [
        ['No retardance', 'Linear, unchanged'],
        ['Quarter wave', 'Circular (one handedness)'],
        ['Half wave', 'Linear, rotated by 90°'],
        ['Eighth wave', 'Elliptical'],
        ['Three-quarter wave', 'Circular (opposite handedness)'],
      ], 'Equal components with a phase lag Δφ: 0 linear, π/2 circular, π linear at −45°, others elliptical.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'opt-u6-6-1',
    title: 'Green Photons',
    intro: 'A photon of wavelength λ carries E = hc/λ.',
    rounds: [
      dial({
        prompt: r`Slide the wavelength until each photon carries **2.33 eV**.`,
        label: 'λ (nm)', range: [200, 1200], step: 0.1, start: 633,
        value: photonEv, target: 2.33, tol: 0.005,
        readout: (l) => `E = ${photonEv(l).toFixed(4)} eV`,
        reveal: (l) => `You chose λ = ${l.toFixed(1)} nm. 1240/2.33 ≈ 532.2 nm, the green of a doubled Nd:YAG laser.`,
        why: 'Solve hc/λ = 2.33 eV.',
      }),
      match('Match each laser’s photon energy with its wavelength.', [
        ['Nd:YAG (1.165 eV)', '1064 nm'],
        ['Frequency-doubled Nd:YAG (2.33 eV)', '532 nm'],
        ['Helium–neon (1.959 eV)', '633 nm'],
        ['Carbon dioxide (0.117 eV)', '10.6 μm'],
        ['Argon fluoride excimer (6.42 eV)', '193 nm'],
      ], 'λ = hc/E with hc ≈ 1240 eV nm.'),
    ],
  },
  {
    id: 'opt-u6-6-2',
    title: 'A Half-Stable Cavity',
    intro: 'A two-mirror cavity is stable when 0 ≤ g₁g₂ ≤ 1, with g = 1 − L/R.',
    rounds: [
      dial({
        prompt: r`Two concave mirrors with $R=1$ m face each other. Slide their spacing until $g_1g_2=$ **0.5**.`,
        label: 'L (m)', range: [0, 1], step: 0.0001, start: 0.5,
        value: g1g2, target: 0.5, tol: 0.005,
        readout: (L) => `g₁g₂ = ${g1g2(L).toFixed(4)}`,
        reveal: (L) => `You chose L = ${L.toFixed(4)} m. (1 − L)² = 0.5 gives L = 1 − 1/√2 ≈ 0.2929 m.`,
        why: 'Solve (1 − L/R)² = 0.5 with R = 1 m.',
      }),
      sort('Is the cavity stable?', ['Stable', 'Unstable'], [
        ['Two R = 1 m mirrors, 0.5 m apart', 0],
        ['Two R = 1 m mirrors, 1.5 m apart', 0],
        ['Flat mirror and R = 1 m mirror, 0.5 m apart', 0],
        ['Two R = 1 m mirrors, 2.5 m apart', 1],
        ['Flat mirror and R = 1 m mirror, 1.5 m apart', 1],
        ['Two convex mirrors, R = −1 m, 0.5 m apart', 1],
      ], 'Compute g = 1 − L/R for each mirror and test 0 ≤ g₁g₂ ≤ 1.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'opt-u7-7-1',
    title: 'The Edge of Single-Mode',
    intro: 'A fibre is single-mode when V = (2πa/λ)NA < 2.405.',
    rounds: [
      dial({
        prompt: r`A fibre has NA 0.12 and carries 1310 nm light. Slide the core radius until $V$ is exactly at the single-mode cutoff **2.405**.`,
        label: 'a (μm)', range: [1, 10], step: 0.001, start: 4.1,
        value: vNumber, target: 2.405, tol: 0.005,
        readout: (a) => `V = ${vNumber(a).toFixed(4)}`,
        reveal: (a) => `You chose a = ${a.toFixed(3)} μm. a = 2.405 × 1.31/(2π × 0.12) ≈ 4.179 μm.`,
        why: 'Solve (2πa/λ)NA = 2.405 for a.',
      }),
      sort('Single-mode or multimode?', ['Single-mode (V < 2.405)', 'Multimode'], [
        ['a = 4.1 μm, NA 0.12, at 1550 nm', 0],
        ['a = 4.1 μm, NA 0.12, at 1310 nm', 0],
        ['a = 1.8 μm, NA 0.12, at 633 nm', 0],
        ['a = 4.1 μm, NA 0.12, at 850 nm', 1],
        ['a = 2.5 μm, NA 0.12, at 633 nm', 1],
        ['a = 25 μm, NA 0.2, at 850 nm', 1],
      ], 'Compute V = 2πa NA/λ for each.'),
    ],
  },
  {
    id: 'opt-u7-7-2',
    title: 'A Red LED',
    intro: 'An LED emits near λ = hc/E_g.',
    rounds: [
      dial({
        prompt: r`Slide the band gap until an LED emits at **650 nm**.`,
        label: 'E_g (eV)', range: [0.5, 4], step: 0.0001, start: 1.42,
        value: ledNm, target: 650, tol: 0.5,
        readout: (g) => `λ = ${ledNm(g).toFixed(2)} nm`,
        reveal: (g) => `You chose E_g = ${g.toFixed(4)} eV. 1240/650 ≈ 1.908 eV.`,
        why: 'Solve hc/E_g = 650 nm.',
      }),
      sort('Can a silicon photodiode (E_g = 1.12 eV) detect this light?', ['Silicon detects it', 'Beyond silicon’s cutoff'], [
        ['Blue, 450 nm', 0],
        ['Red, 650 nm', 0],
        ['Near infrared, 850 nm', 0],
        ['Nd:YAG, 1064 nm', 0],
        ['Telecom O-band, 1310 nm', 1],
        ['Telecom C-band, 1550 nm', 1],
      ], 'Silicon absorbs only photons above 1.12 eV, i.e. below about 1107 nm.'),
    ],
  },
];
