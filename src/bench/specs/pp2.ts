import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { order, sort } from './helpers';

const r = String.raw;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** One-loop α_s at scale Q (GeV) from α_s(M_Z) = 0.118 with five flavours. */
export const alphaS = (Q: number) => 0.118 / (1 + (23 / (12 * Math.PI)) * 0.118 * Math.log((Q * Q) / (91.1876 * 91.1876)));
/** Pseudorapidity of polar angle θ (degrees). */
export const etaOf = (th: number) => -Math.log(Math.tan(rad(th) / 2));
/** Cherenkov angle (degrees) of a β = 1 particle in a medium of index n. */
export const cherenkovDeg = (n: number) => (Math.acos(1 / n) * 180) / Math.PI;
/** Asimov significance of s signal events over b = 100 background. */
export const asimovZ = (s: number) => { const b = 100; return Math.sqrt(Math.max(0, 2 * ((s + b) * Math.log(1 + s / b) - s))); };
/** ν_μ survival at E = 1 GeV, Δm² = 2.5 × 10⁻³ eV², maximal mixing, baseline L (km). */
export const survival = (L: number) => 1 - Math.sin(1.267 * 2.5e-3 * L) ** 2;
/** Mass (units of 10¹¹ M_⊙) inside radius r (kpc) for a flat 220 km/s curve. */
export const enclosed = (rk: number) => (220 * 220 * rk) / 4.301e-6 / 1e11;

export const PP_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'pp-u4-4-1',
    title: 'Run the Strong Coupling',
    intro: 'At one loop α_s(Q) = α_s(M_Z)/[1 + b₀α_s(M_Z) ln(Q²/M_Z²)], with α_s(M_Z) = 0.118 and b₀ = 23/12π for five flavours.',
    rounds: [
      dial({
        prompt: r`Slide the energy scale until **α_s = 0.100**.`,
        label: 'Q (GeV)', range: [10, 2000], step: 0.1, start: 30,
        value: alphaS, target: 0.1, tol: 0.001,
        readout: (q) => `α_s = ${alphaS(q).toFixed(4)}`,
        reveal: (q) => `You chose Q = ${q.toFixed(1)} GeV. ln(Q²/M_Z²) = 2.50 gives Q ≈ 318 GeV.`,
        why: 'The coupling falls only logarithmically, so large changes in Q move it slowly.',
      }),
      order('Put these e⁺e⁻ energy ranges in order of the predicted R ratio, lowest first.', [
        'u, d, s, if quarks had no colour',
        'u and d only, with colour',
        'u, d and s, with colour',
        'u, d, s and c, with colour',
        'u, d, s, c and b, with colour',
      ], 'R = N_c ΣQ²: 2/3, 5/3, 2, 10/3 and 11/3.'),
    ],
  },
  {
    id: 'pp-u4-4-2',
    title: 'Find the Tracker Edge',
    intro: 'Pseudorapidity is η = −ln tan(θ/2), where θ is the angle from the beam.',
    rounds: [
      dial({
        prompt: r`Slide the polar angle until **η = 2.5**, the edge of a typical tracker.`,
        label: 'θ (°)', range: [1, 90], step: 0.001, start: 45,
        value: etaOf, target: 2.5, tol: 0.005,
        readout: (t) => `η = ${etaOf(t).toFixed(4)}`,
        reveal: (t) => `You chose θ = ${t.toFixed(3)}°. 2 arctan(e^(−2.5)) ≈ 9.385°.`,
        why: 'Large η means small angles to the beam, where particle density per degree climbs.',
      }),
      order('Put these polar angles in order of pseudorapidity, lowest first.', [
        'θ = 90°',
        'θ = 45°',
        'θ = 20°',
        'θ = 10°',
        'θ = 2°',
      ], 'η = 0, 0.88, 1.73, 2.44 and 4.05.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'pp-u5-5-1',
    title: 'Open the Cherenkov Cone',
    intro: 'A particle with β > 1/n emits Cherenkov light at cos θ_c = 1/(nβ).',
    rounds: [
      dial({
        prompt: r`For β = 1, slide the refractive index until the cone opens at **30°**.`,
        label: 'n', range: [1.01, 2], step: 0.0001, start: 1.5,
        value: cherenkovDeg, target: 30, tol: 0.05,
        readout: (n) => `θ_c = ${cherenkovDeg(n).toFixed(3)}°`,
        reveal: (n) => `You chose n = ${n.toFixed(4)}. 1/cos 30° ≈ 1.1547.`,
        why: 'A larger index opens the cone; water at 1.33 gives about 41°.',
      }),
      order('Put these particles in order of Cherenkov threshold momentum in water, lowest first.', [
        'Electron',
        'Muon',
        'Charged pion',
        'Charged kaon',
        'Proton',
      ], 'p_th = m/√(n² − 1): about 0.58, 120, 159, 563 and 1070 MeV.'),
    ],
  },
  {
    id: 'pp-u5-5-2',
    title: 'Reach Five Sigma',
    intro: 'For s signal events over b background, the Asimov significance is Z = √(2[(s + b) ln(1 + s/b) − s]).',
    rounds: [
      dial({
        prompt: r`With b = 100 background events, slide the signal until **Z = 5**.`,
        label: 'signal s', range: [0, 200], step: 0.01, start: 20,
        value: asimovZ, target: 5, tol: 0.02,
        readout: (s) => `Z = ${asimovZ(s).toFixed(3)}σ`,
        reveal: (s) => `You chose s = ${s.toFixed(2)}. Z = 5 needs about 54.0 events; s/√b would say 50.`,
        why: 'For small s/b the formula reduces to s/√b; here s/b is not small.',
      }),
      sort('Does each one-sided p-value reach the 5σ discovery threshold?', ['Reaches 5σ', 'Falls short'], [
        ['p = 1 × 10⁻⁷', 0],
        ['p = 2 × 10⁻⁷', 0],
        ['p = 1 × 10⁻⁸', 0],
        ['p = 1 × 10⁻⁹', 0],
        ['p = 3 × 10⁻⁷', 1],
        ['p = 5 × 10⁻⁷', 1],
        ['p = 1 × 10⁻⁶', 1],
        ['p = 1 × 10⁻³', 1],
      ], '5σ is p = 2.87 × 10⁻⁷: the z-values are 5.20, 5.07, 5.61, 6.00, 4.99, 4.89, 4.75 and 3.09.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'pp-u6-6-1',
    title: 'Place the Far Detector',
    intro: 'With maximal mixing, P(ν_μ → ν_μ) = 1 − sin²(1.267 Δm² L/E). Here E = 1 GeV and Δm² = 2.5 × 10⁻³ eV².',
    rounds: [
      dial({
        prompt: r`Slide the baseline until **half** the muon neutrinos survive.`,
        label: 'L (km)', range: [0, 400], step: 0.01, start: 100,
        value: survival, target: 0.5, tol: 0.005,
        readout: (l) => `P = ${survival(l).toFixed(4)}`,
        reveal: (l) => `You chose L = ${l.toFixed(2)} km. The phase is π/4 at L ≈ 247.96 km.`,
        why: 'The first full disappearance is at twice this, about 496 km.',
      }),
      order('Put these set-ups in order of L/E, smallest first.', [
        'Short beam line: 1 km at 1 GeV',
        'Reactor near site: 1.6 km at 4 MeV',
        'Accelerator beam: 295 km at 0.6 GeV',
        'Upward atmospheric: 12 700 km at 1 GeV',
        'Distant reactors: 180 km at 4 MeV',
      ], 'L/E = 1, 400, 492, 12 700 and 45 000 km/GeV.'),
    ],
  },
  {
    id: 'pp-u6-6-2',
    title: 'Weigh the Galaxy',
    intro: 'A circular orbit at speed v and radius r encloses M = v²r/G. The Milky Way’s curve stays near 220 km/s.',
    rounds: [
      dial({
        prompt: r`Slide the radius until the enclosed mass is **10¹¹ solar masses**.`,
        label: 'r (kpc)', range: [1, 30], step: 0.001, start: 20,
        value: enclosed, target: 1, tol: 0.005,
        readout: (x) => `M = ${enclosed(x).toFixed(4)} × 10¹¹ M⊙`,
        reveal: (x) => `You chose r = ${x.toFixed(3)} kpc. 10¹¹ × 4.301 × 10⁻⁶/220² ≈ 8.886 kpc.`,
        why: 'A flat curve means the enclosed mass grows in proportion to r.',
      }),
      order('Put these masses in order, lightest first.', [
        'The heaviest neutrino (at least 0.05 eV, below 1 eV)',
        'Electron',
        'Proton',
        'Higgs boson',
        'Top quark',
      ], 'About 0.05 eV, 0.511 MeV, 938 MeV, 125 GeV and 173 GeV.'),
    ],
  },
];
