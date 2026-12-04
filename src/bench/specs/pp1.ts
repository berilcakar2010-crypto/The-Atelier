import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';

const r = String.raw;
const rad = (deg: number) => (deg * Math.PI) / 180;
const MP = 0.938272;

/** Invariant mass (GeV) of two 100 GeV photons at opening angle θ (degrees). */
export const diphotonM = (th: number) => 200 * Math.sin(rad(th) / 2);
/** √s (GeV) of a proton beam of energy E (GeV) on a proton at rest. */
export const fixedSqrtS = (E: number) => Math.sqrt(2 * MP * MP + 2 * MP * E);
/** Predicted Ω⁻ mass (MeV) from the Δ at 1232 MeV and an equal step (MeV). */
export const omegaMass = (step: number) => 1232 + 3 * step;
/** Expected proton decays per year in M kt of water for τ = 2.4 × 10³⁴ years. */
export const protonDecays = (M: number) => (M * 1e9 / 18.015 * 6.02214e23 * 10) / 2.4e34;
/** Tau lifetime (units of 10⁻¹³ s) from Sargent’s rule with BR(τ → eνν̄) = 0.1782. */
export const tauLife = (m: number) => 0.1782 * 2.197e-6 * (0.105658 / m) ** 5 * 1e13;
/** M_W (GeV) from sin²θ_W at tree level, M_Z = 91.1876 GeV. */
export const wMass = (s2: number) => 91.1876 * Math.sqrt(1 - s2);
/** Time-integrated B_d mixing probability for Δm (ps⁻¹) and τ = 1.517 ps. */
export const chiMix = (dm: number) => { const x = dm * 1.517; return (x * x) / (2 * (1 + x * x)); };

export const PP_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'pp-u1-1-1',
    title: 'Find the Higgs Angle',
    intro: 'Two massless photons of energies E₁ and E₂ at opening angle θ have invariant mass M² = 2E₁E₂(1 − cos θ).',
    rounds: [
      dial({
        prompt: r`Two 100 GeV photons fly apart. Slide the opening angle until their invariant mass is **125 GeV**.`,
        label: 'θ (°)', range: [0, 180], step: 0.01, start: 150,
        value: diphotonM, target: 125, tol: 0.5,
        readout: (t) => `M = ${diphotonM(t).toFixed(2)} GeV`,
        reveal: (t) => `You chose θ = ${t.toFixed(2)}°. 2 arcsin(0.625) ≈ 77.36°.`,
        why: 'For equal energies M = 2E sin(θ/2), so θ = 2 arcsin(M/2E).',
      }),
      sort('Is each quantity the same in every inertial frame?', ['Lorentz invariant', 'Frame dependent'], [
        ['The rest mass of a particle', 0],
        ['The invariant mass of a pair', 0],
        ['The proper lifetime', 0],
        ['The square of the four-momentum', 0],
        ['A particle’s energy', 1],
        ['A particle’s momentum', 1],
        ['The lifetime measured in the lab', 1],
        ['The decay length', 1],
      ], 'Squares of four-vectors are invariant; components such as E, p and lab times change with the frame.'),
    ],
  },
  {
    id: 'pp-u1-1-2',
    title: 'Reach a Collision Energy',
    intro: 'A proton beam of energy E on a proton at rest gives s = 2m_p² + 2m_pE, so √s grows only like √E.',
    rounds: [
      dial({
        prompt: r`Slide the beam energy until the fixed-target collision has **√s = 20 GeV**.`,
        label: 'E (GeV)', range: [10, 500], step: 0.1, start: 400,
        value: fixedSqrtS, target: 20, tol: 0.05,
        readout: (e) => `√s = ${fixedSqrtS(e).toFixed(3)} GeV`,
        reveal: (e) => `You chose E = ${e.toFixed(1)} GeV. (400 − 2m_p²)/2m_p ≈ 212.2 GeV.`,
        why: 'Most of a fixed-target beam’s energy goes into moving the centre of mass.',
      }),
      sort('Is each decay allowed by energy (the parent outweighs the products)?', ['Allowed', 'Forbidden'], [
        ['π⁺ → μ⁺ν_μ', 0],
        ['K⁺ → π⁺π⁰', 0],
        ['Λ → pπ⁻', 0],
        ['n → pe⁻ν̄_e', 0],
        ['Σ⁰ → Λγ', 0],
        ['p → ne⁺ν_e', 1],
        ['K⁰ → π⁰π⁰π⁰π⁰', 1],
        ['J/ψ → D⁰D̄⁰', 1],
        ['Λ → Σ⁺π⁻', 1],
      ], 'Compare the parent mass with the sum of the products: 4m_π⁰ = 540 > 498 MeV, 2m_D = 3730 > 3097 MeV, and Σ⁺π⁻ = 1329 > 1116 MeV.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'pp-u2-2-1',
    title: 'Predict the Omega',
    intro: 'In the baryon decuplet each s quark adds roughly the same mass. Starting from the Δ at 1232 MeV, the Ω⁻ = sss is three steps up.',
    rounds: [
      dial({
        prompt: r`Slide the step until the predicted Ω⁻ mass matches the measured **1672.45 MeV**.`,
        label: 'step (MeV)', range: [100, 200], step: 0.01, start: 170,
        value: omegaMass, target: 1672.45, tol: 0.5,
        readout: (s) => `m(Ω⁻) = ${omegaMass(s).toFixed(2)} MeV`,
        reveal: (s) => `You chose ${s.toFixed(2)} MeV. (1672.45 − 1232)/3 ≈ 146.82 MeV.`,
        why: 'Equal spacing reflects the extra mass of an s quark over a u or d quark.',
      }),
      match('Match each hadron with its quark content.', [
        ['Proton', 'uud'],
        ['Neutron', 'udd'],
        ['π⁺', 'ud̄'],
        ['K⁻', 'sū'],
        ['Ω⁻', 'sss'],
      ], 'Baryons have three quarks and mesons a quark–antiquark pair; the charges add up to the hadron’s charge.'),
    ],
  },
  {
    id: 'pp-u2-2-2',
    title: 'Watch for Proton Decay',
    intro: 'Water holds ten protons per molecule. With a lifetime τ, N protons give N/τ decays per year.',
    rounds: [
      dial({
        prompt: r`For τ = 2.4 × 10³⁴ years, slide the water mass until you expect **one decay per year**.`,
        label: 'water (kt)', range: [1, 200], step: 0.1, start: 20,
        value: protonDecays, target: 1, tol: 0.01,
        readout: (m) => `${protonDecays(m).toFixed(3)} decays per year`,
        reveal: (m) => `You chose ${m.toFixed(1)} kt. 2.4 × 10³⁴ protons is about 71.8 kt of water.`,
        why: 'One kilotonne of water holds 3.34 × 10³² protons.',
      }),
      sort('Is each reaction allowed by the conservation laws, or forbidden?', ['Allowed', 'Forbidden'], [
        ['π⁻p → K⁰Λ', 0],
        ['K⁻p → Ω⁻K⁺K⁰', 0],
        ['n → pe⁻ν̄_e', 0],
        ['μ⁻ → e⁻ν̄_eν_μ', 0],
        ['p → e⁺π⁰', 1],
        ['μ⁻ → e⁻γ', 1],
        ['n → pe⁻', 1],
        ['pp → pπ⁺', 1],
      ], 'p → e⁺π⁰ and pp → pπ⁺ break baryon number; μ⁻ → e⁻γ breaks muon and electron number; n → pe⁻ breaks lepton number.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'pp-u3-3-1',
    title: 'Weigh the Tau',
    intro: 'Weak decay rates grow like m⁵. The tau decays to eνν̄ 17.82 % of the time, so τ_τ = 0.1782 τ_μ (m_μ/m_τ)⁵.',
    rounds: [
      dial({
        prompt: r`Slide the lepton mass until the predicted lifetime is the measured **2.903 × 10⁻¹³ s**.`,
        label: 'm (GeV)', range: [1, 3], step: 0.0001, start: 2.5,
        value: tauLife, target: 2.903, tol: 0.02,
        readout: (m) => `τ = ${tauLife(m).toFixed(3)} × 10⁻¹³ s`,
        reveal: (m) => `You chose m = ${m.toFixed(4)} GeV. The answer is near 1.778 GeV; the measured tau mass is 1.777 GeV.`,
        why: 'Lepton universality: the same G_F governs μ and τ decays.',
      }),
      sort('Does each process conserve parity?', ['Conserves parity', 'Violates parity'], [
        ['Strong decay Δ⁺⁺ → pπ⁺', 0],
        ['Electromagnetic decay π⁰ → γγ', 0],
        ['Electron–proton scattering by photon exchange', 0],
        ['Strong decay ρ⁰ → π⁺π⁻', 0],
        ['Beta decay of cobalt-60', 1],
        ['π⁺ → μ⁺ν_μ', 1],
        ['Λ → pπ⁻', 1],
        ['μ⁻ → e⁻ν̄_eν_μ', 1],
      ], 'Strong and electromagnetic forces respect parity; every weak process violates it.'),
    ],
  },
  {
    id: 'pp-u3-3-2',
    title: 'Tune the Mixing Angle',
    intro: 'At tree level M_W = M_Z cos θ_W, with M_Z = 91.1876 GeV.',
    rounds: [
      dial({
        prompt: r`Slide sin²θ_W until **M_W = 80.37 GeV**.`,
        label: 'sin²θ_W', range: [0.15, 0.35], step: 0.0001, start: 0.3,
        value: wMass, target: 80.37, tol: 0.05,
        readout: (s) => `M_W = ${wMass(s).toFixed(3)} GeV`,
        reveal: (s) => `You chose ${s.toFixed(4)}. 1 − (80.37/91.1876)² ≈ 0.2232.`,
        why: 'The W and Z masses differ because the Z contains a share of the U(1) field.',
      }),
      order('Put these fermions in order of their Yukawa coupling to the Higgs, smallest first.', [
        'Electron',
        'Muon',
        'Charm quark',
        'Bottom quark',
        'Top quark',
      ], 'y = √2 m/v: masses 0.000511, 0.106, 1.27, 4.18 and 172.6 GeV.'),
    ],
  },
  {
    id: 'pp-u3-3-3',
    title: 'Mix a B Meson',
    intro: 'A B⁰ turns into a B̄⁰ with time-integrated probability χ = x²/2(1 + x²), x = Δm τ, τ = 1.517 ps.',
    rounds: [
      dial({
        prompt: r`Slide the mass difference until **χ = 0.25**.`,
        label: 'Δm (ps⁻¹)', range: [0.1, 3], step: 0.0001, start: 2,
        value: chiMix, target: 0.25, tol: 0.002,
        readout: (d) => `χ = ${chiMix(d).toFixed(4)}`,
        reveal: (d) => `You chose Δm = ${d.toFixed(4)} ps⁻¹. χ = 1/4 needs x = 1, Δm = 1/1.517 ≈ 0.6592 ps⁻¹; B_d has 0.5065.`,
        why: 'χ approaches 1/2 when the meson oscillates many times before decaying.',
      }),
      sort('Is each quark transition Cabibbo-favoured or suppressed?', ['Favoured (|V| near 1)', 'Suppressed'], [
        ['c → s', 0],
        ['d → u', 0],
        ['t → b', 0],
        ['W⁺ → cs̄', 0],
        ['s → u', 1],
        ['c → d', 1],
        ['b → c', 1],
        ['b → u', 1],
      ], '|V_cs|, |V_ud| and |V_tb| are near 1; |V_us| ≈ 0.225, |V_cd| ≈ 0.22, |V_cb| ≈ 0.041 and |V_ub| ≈ 0.0037.'),
    ],
  },
];
