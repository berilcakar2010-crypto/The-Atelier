import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const C = 2.998e8;
const EPS0 = 8.854e-12;
const deg = (x: number) => (x * 180) / Math.PI;
const rad = (x: number) => (x * Math.PI) / 180;

/** Refraction angle (degrees) in glass (n = 1.5) for incidence θ from air. */
export const refractGlass = (t: number) => deg(Math.asin(Math.sin(rad(t)) / 1.5));
/** Image distance (cm) for a thin lens with f = 10 cm and object distance d_o. */
export const imageDist = (d: number) => 1 / (1 / 10 - 1 / d);
/** Telescope magnification with a 120 cm objective and eyepiece f_e (cm). */
export const teleMag = (fe: number) => 120 / fe;
/** Electric field amplitude (V/m) for intensity I (W/m²). */
export const fieldOf = (I: number) => Math.sqrt((2 * I) / (C * EPS0));
/** I/I₀ for two equal coherent waves with phase difference φ (degrees). */
export const twoWave = (p: number) => 4 * Math.cos(rad(p) / 2) ** 2;
/** Fringe spacing (mm) for 633 nm, L = 1.5 m and slit separation d (mm). */
export const fringeMm = (d: number) => ((633e-9 * 1.5) / (d * 1e-3)) * 1e3;
/** Strongest reflected wavelength (nm, m = 0) of a soap film (n = 1.33) of thickness t (nm). */
export const soapPeak = (t: number) => 4 * 1.33 * t;
/** Michelson fringes passed at 632.8 nm for a mirror move of d (μm). */
export const michelsonN = (d: number) => (2 * d) / 0.6328;

/** Optics & Photonics benches, units 1–3. */
export const OPT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'opt-u1-1-1',
    title: 'Bend It to 25°',
    intro: 'Snell’s law, n₁ sin θ₁ = n₂ sin θ₂, sets how far a ray bends.',
    rounds: [
      dial({
        prompt: r`A ray goes from air into glass ($n=1.5$). Slide the angle of incidence until the refracted ray makes **25°** with the normal.`,
        label: 'θ₁ (°)', range: [0, 89], step: 0.01, start: 30,
        value: refractGlass, target: 25, tol: 0.1,
        readout: (t) => `θ₂ = ${refractGlass(t).toFixed(3)}°`,
        reveal: (t) => `You chose θ₁ = ${t.toFixed(2)}°. sin θ₁ = 1.5 sin 25° gives θ₁ ≈ 39.34°.`,
        why: 'Solve sin θ₁ = 1.5 sin 25° for θ₁.',
      }),
      sort('Can total internal reflection occur for light going this way?', ['Total internal reflection possible', 'Not possible'], [
        ['Glass (1.5) into air', 0],
        ['Water (1.33) into air', 0],
        ['Diamond (2.42) into glass (1.5)', 0],
        ['Air into glass (1.5)', 1],
        ['Air into water (1.33)', 1],
        ['Water (1.33) into glass (1.5)', 1],
      ], 'It needs n₁ > n₂, so that sin θ₂ can exceed 1.'),
    ],
  },
  {
    id: 'opt-u1-1-2',
    title: 'Throw the Image to 40 cm',
    intro: 'A thin lens obeys 1/d_o + 1/d_i = 1/f.',
    rounds: [
      dial({
        prompt: r`A converging lens has $f=10$ cm. Slide the object distance until the real image forms **40 cm** behind the lens.`,
        label: 'd_o (cm)', range: [10.5, 60], step: 0.01, start: 30,
        value: imageDist, target: 40, tol: 0.2,
        readout: (d) => `d_i = ${imageDist(d).toFixed(3)} cm`,
        reveal: (d) => `You chose d_o = ${d.toFixed(2)} cm. 1/d_o = 1/10 − 1/40 gives d_o ≈ 13.33 cm.`,
        why: 'Solve the thin-lens equation for d_o.',
      }),
      match('Match each object position with the image it gives.', [
        ['Converging lens, object beyond 2f', 'Real, inverted, smaller'],
        ['Converging lens, object at 2f', 'Real, inverted, same size'],
        ['Converging lens, object between f and 2f', 'Real, inverted, larger'],
        ['Converging lens, object inside f', 'Virtual, upright, larger'],
        ['Diverging lens, any real object', 'Virtual, upright, smaller'],
      ], 'Apply 1/d_o + 1/d_i = 1/f and m = −d_i/d_o in each case.'),
    ],
  },
  {
    id: 'opt-u1-1-3',
    title: 'A Sixty-Power Telescope',
    intro: 'A refracting telescope magnifies by f_o/f_e.',
    rounds: [
      dial({
        prompt: r`The objective has $f_o=120$ cm. Slide the eyepiece focal length until the angular magnification is **60**.`,
        label: 'f_e (cm)', range: [0.5, 10], step: 0.01, start: 5,
        value: teleMag, target: 60, tol: 0.2,
        readout: (f) => `|M| = ${teleMag(f).toFixed(3)}`,
        reveal: (f) => `You chose f_e = ${f.toFixed(2)} cm. 120/60 = 2.00 cm.`,
        why: 'Solve f_o/f_e = 60 for f_e.',
      }),
      pick('Which changes increase a refracting telescope’s angular magnification?', [
        ['Use an objective of longer focal length', true],
        ['Use an eyepiece of shorter focal length', true],
        ['Use an eyepiece of longer focal length', false],
        ['Use an objective of shorter focal length', false],
        ['Use a wider objective of the same focal length', false],
      ], 'M = f_o/f_e; the objective’s diameter sets brightness and resolution, not magnification.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'opt-u2-2-1',
    title: 'A Kilovolt per Metre',
    intro: 'Intensity and field amplitude are linked by I = ½cε₀E₀².',
    rounds: [
      dial({
        prompt: r`Slide the intensity of a light beam until its electric field amplitude is **1000 V/m**.`,
        label: 'I (W/m²)', range: [0, 3000], step: 0.1, start: 500,
        value: fieldOf, target: 1000, tol: 2,
        readout: (I) => `E₀ = ${fieldOf(I).toFixed(2)} V/m`,
        reveal: (I) => `You chose I = ${I.toFixed(1)} W/m². ½cε₀(1000)² ≈ 1327.2 W/m².`,
        why: 'Invert I = ½cε₀E₀².',
      }),
      order('Put these in order from the longest wavelength to the shortest.', [
        'FM radio (100 MHz)',
        'Microwave oven (2.45 GHz)',
        'Thermal infrared (30 THz)',
        'Green light (545 THz)',
        'Ultraviolet C (1.2 PHz)',
        'Medical X-ray (10¹⁸ Hz)',
      ], 'λ = c/f: higher frequency, shorter wavelength.'),
    ],
  },
  {
    id: 'opt-u2-2-2',
    title: 'Back to One',
    intro: 'Two equal coherent waves give I = 4I₀ cos²(φ/2).',
    rounds: [
      dial({
        prompt: r`Two equal coherent waves overlap. Slide their phase difference until the total intensity equals **one wave’s intensity** $I_0$.`,
        label: 'φ (°)', range: [0, 180], step: 0.1, start: 60,
        value: twoWave, target: 1, tol: 0.01,
        readout: (p) => `I/I₀ = ${twoWave(p).toFixed(4)}`,
        reveal: (p) => `You chose φ = ${p.toFixed(1)}°. cos²(φ/2) = 1/4 gives φ = 120°.`,
        why: 'Solve 4cos²(φ/2) = 1.',
      }),
      sort('Is the source’s coherence length λ²/Δλ above or below 1 cm?', ['Coherence length above 1 cm', 'Below 1 cm'], [
        ['Stabilised He–Ne laser (633 nm, Δλ = 10⁻⁶ nm)', 0],
        ['Sodium lamp line (589 nm, Δλ = 0.02 nm)', 0],
        ['Single-mode diode laser (780 nm, Δλ = 0.001 nm)', 0],
        ['Green LED (550 nm, Δλ = 30 nm)', 1],
        ['Sunlight (550 nm, Δλ = 300 nm)', 1],
        ['Incandescent bulb (600 nm, Δλ = 400 nm)', 1],
      ], 'Narrow bandwidth means long coherence.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'opt-u3-3-1',
    title: 'Two-Millimetre Fringes',
    intro: 'Young’s fringes are spaced λL/d apart.',
    rounds: [
      dial({
        prompt: r`A 633 nm laser lights two slits; the screen is 1.5 m away. Slide the slit separation until the fringes are **2 mm** apart.`,
        label: 'd (mm)', range: [0.05, 2], step: 0.0001, start: 0.25,
        value: fringeMm, target: 2, tol: 0.005,
        readout: (d) => `Δy = ${fringeMm(d).toFixed(4)} mm`,
        reveal: (d) => `You chose d = ${d.toFixed(4)} mm. d = λL/Δy ≈ 0.4748 mm.`,
        why: 'Solve λL/d = 2 mm for d.',
      }),
      sort('Starting from a working setup, does the change spread the fringes or squeeze them?', ['Fringes spread', 'Fringes squeeze'], [
        ['Switch from blue to red light', 0],
        ['Move the screen farther away', 0],
        ['Move the slits closer together', 0],
        ['Switch from red to blue light', 1],
        ['Move the slits farther apart', 1],
        ['Immerse everything in water', 1],
      ], 'Δy = (λ/n)L/d.'),
    ],
  },
  {
    id: 'opt-u3-3-2',
    title: 'An Orange Soap Film',
    intro: 'A soap film in air reflects most strongly where 2nt = (m + ½)λ.',
    rounds: [
      dial({
        prompt: r`A soap film ($n=1.33$) in air. Slide its thickness until the strongest first-order reflection ($m=0$) is at **600 nm**.`,
        label: 't (nm)', range: [0, 400], step: 0.1, start: 100,
        value: soapPeak, target: 600, tol: 1,
        readout: (t) => `λ_peak = ${soapPeak(t).toFixed(2)} nm`,
        reveal: (t) => `You chose t = ${t.toFixed(1)} nm. t = 600/(4 × 1.33) ≈ 112.8 nm.`,
        why: 'Solve 4nt = 600 nm.',
      }),
      sort('In 600 nm light, does a soap film (n = 1.33) of this thickness look bright or dark in reflection?', ['Bright', 'Dark'], [
        ['113 nm thick', 0],
        ['338 nm thick', 0],
        ['564 nm thick', 0],
        ['Thinning toward 5 nm', 1],
        ['226 nm thick', 1],
        ['451 nm thick', 1],
      ], 'One π shift: bright when 2nt = (m + ½)λ, dark when 2nt = mλ.'),
    ],
  },
  {
    id: 'opt-u3-3-3',
    title: 'Count Five Hundred Fringes',
    intro: 'A Michelson mirror move of Δd passes 2Δd/λ fringes.',
    rounds: [
      dial({
        prompt: r`A Michelson interferometer runs at 632.8 nm. Slide the mirror displacement until **500 fringes** pass.`,
        label: 'Δd (μm)', range: [0, 400], step: 0.01, start: 100,
        value: michelsonN, target: 500, tol: 0.5,
        readout: (d) => `N = ${michelsonN(d).toFixed(2)}`,
        reveal: (d) => `You chose Δd = ${d.toFixed(2)} μm. Δd = 500 × 0.6328/2 = 158.2 μm.`,
        why: 'The path changes by twice the mirror move.',
      }),
      order('Put these Fabry–Pérot mirror reflectances in order from the broadest transmission peaks to the narrowest.', [
        'R = 0.5',
        'R = 0.8',
        'R = 0.9',
        'R = 0.95',
        'R = 0.99',
      ], 'Peak width is the free spectral range divided by the finesse π√R/(1 − R).'),
    ],
  },
];
