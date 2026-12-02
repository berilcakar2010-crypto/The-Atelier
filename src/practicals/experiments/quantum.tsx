/**
 * Quantum Mechanics practicals: the photoelectric effect (stopping voltage
 * against frequency), electron diffraction through graphite, and counting
 * single photons through two polarisers.
 */
import { rng, gauss, condChart, HRuler, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

const HC = 1239.84; // eV·nm
const C_14 = 2997.92; // c in units of 10¹⁴ Hz·nm

/* ================================================================== */
/* 1. Photoelectric effect                                             */
/* ================================================================== */

/** Illustrative work function of the clean cathode (eV). */
export const PHI = 2.1;
/** Stopping voltage (V) for wavelength λ (nm) and work function φ (eV). */
export const stopV = (lam: number, phi = PHI) => Math.max(HC / lam - phi, 0);

const PREP = [
  { text: 'Scrape the cathode clean under vacuum first', score: 1, why: 'A fresh surface has the metal’s own work function.' },
  { text: 'Use the cathode as it is, slightly oxidised', score: 0.4, why: 'An oxide layer raises the effective work function, here by about 0.3 eV, so every stopping voltage comes out low.' },
  { text: 'Skip the light shield around the tube', score: 0.5, why: 'Stray room light adds photoelectrons of other energies and makes the zero-current point hard to judge.' },
];
const prepShift = (k: number) => (k === 1 ? 0.3 : 0);

function Ammeter({ nA }: { nA: number }) {
  const a = (-60 + Math.min(nA, 12) * 10) * (Math.PI / 180);
  return (
    <svg viewBox="0 0 260 170" width="100%" style={{ maxWidth: 320 }} aria-label={`Ammeter reading ${nA.toFixed(2)} nA`}>
      <rect x="20" y="10" width="220" height="150" rx="10" fill={PAPER} stroke={INK} />
      <path d="M 60 120 A 70 70 0 0 1 200 120" fill="none" stroke={INK} />
      {Array.from({ length: 13 }, (_, i) => {
        const t = (-60 + i * 10) * (Math.PI / 180);
        return <line key={i} x1={130 + 62 * Math.sin(t)} y1={130 - 62 * Math.cos(t)} x2={130 + 70 * Math.sin(t)} y2={130 - 70 * Math.cos(t)} stroke={INK} strokeWidth={i % 2 ? 0.6 : 1.2} />;
      })}
      <line x1="130" y1="130" x2={130 + 64 * Math.sin(a)} y2={130 - 64 * Math.cos(a)} stroke={WINE} strokeWidth="2" />
      <circle cx="130" cy="130" r="4" fill={INK} />
      <text x="130" y="152" fontSize="10" textAnchor="middle" fill={INK}>
        photocurrent (nA)
      </text>
      <text x="62" y="140" fontSize="8" fill={INK}>0</text>
      <text x="192" y="140" fontSize="8" fill={INK}>12</text>
    </svg>
  );
}

export const PhotoelectricH = makePractical({
  id: 'photoelectric-h',
  recordTitle: 'The photoelectric effect: stopping voltage against frequency',
  conditionLabel: 'LED wavelength',
  conditions: [365, 405, 470, 525].map((l) => ({ value: l, label: `${l} nm` })),
  summaryKey: 'Vs',
  predict: {
    question: 'You make the 405 nm LED twice as bright. What happens to the stopping voltage?',
    options: ['Nothing: it depends only on the colour', 'It doubles', 'It halves'],
    answer: 0,
    explain: 'eV_s = hf − φ. A brighter lamp sends more photons, so the current rises, but each electron still gets one photon’s energy.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Shine an LED on the cathode of a vacuum photocell. Raise a retarding voltage until the photocurrent just reaches zero: that is the stopping voltage V_s, with eV_s = hf − φ. Repeat with other colours and plot V_s against f; the slope is h/e.
    </p>
  ),
  steps: [
    () => ({
      id: 'prep',
      kind: 'choice',
      title: 'Prepare the cathode',
      instruction: 'How will you prepare the photocell?',
      why: 'The work function depends on the surface. Contamination and stray light are the classic errors in this experiment.',
      options: PREP,
    }),
    (ctx) => {
      const k = num(ctx, 'prep', 0);
      const Vs = Math.max(stopV(ctx.cond, PHI + prepShift(k)) + 0.01 * gauss(rng(ctx.seed)), 0.02);
      const stray = k === 2 ? 0.6 : 0;
      return {
        id: 'V',
        kind: 'tune',
        title: 'Find the stopping voltage',
        instruction: 'Raise the retarding voltage until the needle just reaches zero.',
        why: 'The retarding field turns back electrons with kinetic energy below eV. At V_s even the fastest ones are stopped.',
        min: 0,
        max: 2.5,
        step: 0.005,
        start: 0,
        unit: 'V',
        control: 'Retarding voltage',
        truth: Vs,
        tolerance: 0.03,
        art: (v) => <Ammeter nA={10 * Math.max(0, 1 - v / Vs) ** 2 + stray} />,
      };
    },
    (ctx) => ({
      id: 'E',
      kind: 'read',
      title: 'Photon energy',
      instruction: `Energy of a ${ctx.cond} nm photon, E = hc/λ with hc = 1239.84 eV·nm.`,
      why: 'Each photon gives all its energy to one electron.',
      art: <div className="pk-formula">E = 1239.84 / {ctx.cond} = ?</div>,
      truth: HC / ctx.cond,
      tolerance: 0.01,
      unit: 'eV',
    }),
    (ctx) => {
      const E = num(ctx, 'E', HC / ctx.cond);
      const V = num(ctx, 'V', 0);
      return {
        id: 'phi',
        kind: 'read',
        title: 'Work function',
        instruction: `φ = E − eV_s with E = ${E.toFixed(3)} eV and V_s = ${V.toFixed(3)} V.`,
        why: 'Energy conservation for the fastest electron.',
        art: <div className="pk-formula">φ = {E.toFixed(3)} − {V.toFixed(3)} = ?</div>,
        truth: E - V,
        tolerance: 0.02,
        unit: 'eV',
      };
    },
  ],
  outcome: (ctx) => {
    const Vs = num(ctx, 'V', 0);
    const phi = num(ctx, 'phi', 0);
    const f = C_14 / ctx.cond;
    return {
      row: { f, Vs, phi },
      headline: (
        <p style={{ margin: 0 }}>
          At {f.toFixed(2)} × 10¹⁴ Hz you measured <strong>V_s = {Vs.toFixed(3)} V</strong>, giving φ = {phi.toFixed(2)} eV (the clean cathode here has {PHI} eV). Across colours, the slope of V_s against f should be h/e ≈ 4.14 × 10⁻¹⁵ V·s.
        </p>
      ),
    };
  },
  columns: [
    { key: 'f', label: 'f (10¹⁴ Hz)', digits: 2 },
    { key: 'Vs', label: 'V_s (V)', digits: 3 },
    { key: 'phi', label: 'φ (eV)', digits: 2 },
  ],
  chart: (runs) => condChart(runs, 'Vs', { xDomain: [5, 8.5], yDomain: [0, 1.6], xLabel: 'f (10¹⁴ Hz)', yLabel: 'V_s (V)', x: (l) => C_14 / l, curve: [[5.08, 0], [8.5, 0.4135667 * 8.5 - PHI]] }),
});

/* ================================================================== */
/* 2. Electron diffraction through graphite                            */
/* ================================================================== */

/** Graphite inner-ring spacing (nm) and target–screen distance (mm). */
export const D_GRAPHITE = 0.213;
export const L_TUBE = 135;
/** Electron wavelength (nm) at V kilovolts, non-relativistic. */
export const lamKV = (kv: number) => 1.2264 / Math.sqrt(kv * 1000);
/** Inner ring diameter (mm), small-angle geometry. */
export const ringD = (kv: number) => (2 * L_TUBE * lamKV(kv)) / D_GRAPHITE;

function Tube({ kv, D }: { kv: number; D: number }) {
  const px = 3.5; // svg units per mm
  return (
    <svg viewBox="0 0 260 200" width="100%" style={{ maxWidth: 320 }} aria-label={`Diffraction rings at ${kv.toFixed(2)} kV`}>
      <circle cx="130" cy="82" r="72" fill="#203028" stroke={INK} strokeWidth="2" />
      <circle cx="130" cy="82" r="3" fill="#cfe8b0" />
      <circle cx="130" cy="82" r={(D * px) / 2} fill="none" stroke="#bfe3a0" strokeWidth="2.2" opacity="0.9" />
      <circle cx="130" cy="82" r={(D * px * 1.732) / 2} fill="none" stroke="#bfe3a0" strokeWidth="1.4" opacity="0.6" />
      <HRuler x={25} y={160} mm={60} px={px} />
      <text x="130" y="196" fontSize="8" textAnchor="middle" fill={INK}>
        ruler in cm; ring centred at 3 cm
      </text>
      <line x1={130 - (D * px) / 2} y1="82" x2={130 - (D * px) / 2} y2="160" stroke={CAMEL} strokeDasharray="2 2" />
      <line x1={130 + (D * px) / 2} y1="82" x2={130 + (D * px) / 2} y2="160" stroke={CAMEL} strokeDasharray="2 2" />
    </svg>
  );
}

export const ElectronDiffraction = makePractical({
  id: 'electron-diffraction',
  recordTitle: 'Electron diffraction: measuring the de Broglie wavelength',
  conditionLabel: 'Accelerating voltage',
  conditions: [2, 3, 4, 5].map((v) => ({ value: v, label: `${v} kV` })),
  summaryKey: 'lam',
  predict: {
    question: 'You raise the accelerating voltage. What happens to the diffraction rings?',
    options: ['They shrink', 'They grow', 'They stay the same'],
    answer: 0,
    explain: 'Faster electrons have more momentum and a shorter wavelength λ = h/p, so they diffract through smaller angles.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Electrons accelerated through a few kilovolts pass a thin graphite film and land on a phosphor screen 13.5 cm away. Rings appear, as for X-rays through a powder. Measure the inner ring and work out the wavelength from the graphite spacing d = 0.213 nm; compare with λ = h/√(2meV).
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'kv',
      kind: 'tune',
      title: 'Set the voltage',
      instruction: `Turn the high-voltage supply to ${ctx.cond} kV and watch the rings.`,
      why: 'Higher voltage means shorter wavelength and smaller rings.',
      min: 1.5,
      max: 5.5,
      step: 0.01,
      start: 1.5,
      unit: 'kV',
      control: 'Accelerating voltage',
      truth: ctx.cond,
      tolerance: 0.02,
      art: (v) => <Tube kv={v} D={ringD(v)} />,
    }),
    (ctx) => {
      const kv = num(ctx, 'kv', ctx.cond);
      const D = ringD(kv) * (1 + 0.01 * gauss(rng(ctx.seed + 5)));
      return {
        id: 'D',
        kind: 'read',
        title: 'Measure the inner ring',
        instruction: 'Read the diameter of the bright inner ring between the dashed lines (in mm).',
        why: 'Measuring a diameter rather than a radius halves the error from guessing the centre.',
        art: <Tube kv={kv} D={D} />,
        truth: D,
        tolerance: 0.5,
        unit: 'mm',
      };
    },
    (ctx) => {
      const D = num(ctx, 'D', 30);
      return {
        id: 'lam',
        kind: 'read',
        title: 'Wavelength from the ring',
        instruction: `For small angles, λ ≈ dD/(2L) with d = 0.213 nm, D = ${D.toFixed(1)} mm and L = 135 mm.`,
        why: 'The ring is at angle 2θ ≈ R/L, and Bragg’s law gives λ = 2d sin θ ≈ dR/L.',
        art: <div className="pk-formula">λ = 0.213 × {D.toFixed(1)} / 270 = ?</div>,
        truth: (D_GRAPHITE * D) / (2 * L_TUBE),
        tolerance: 0.0004,
        unit: 'nm',
      };
    },
    (ctx) => {
      const kv = num(ctx, 'kv', ctx.cond);
      return {
        id: 'theory',
        kind: 'read',
        title: 'Compare with de Broglie',
        instruction: `Theory: λ = 1.2264/√V nm with V = ${(kv * 1000).toFixed(0)} volts.`,
        why: 'λ = h/p with p = √(2meV). At a few kV the relativistic correction is under 0.3%.',
        art: <div className="pk-formula">λ = 1.2264 / √{(kv * 1000).toFixed(0)} = ?</div>,
        truth: lamKV(kv),
        tolerance: 0.0003,
        unit: 'nm',
      };
    },
  ],
  outcome: (ctx) => {
    const lam = num(ctx, 'lam', 0);
    const theory = num(ctx, 'theory', 0);
    return {
      row: { lam, theory, D: num(ctx, 'D', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          The ring gives <strong>λ = {lam.toFixed(4)} nm</strong>; de Broglie predicts {theory.toFixed(4)} nm. Electrons diffract exactly like waves of wavelength h/p.
        </p>
      ),
    };
  },
  columns: [
    { key: 'D', label: 'ring D (mm)', digits: 1 },
    { key: 'lam', label: 'λ measured (nm)', digits: 4 },
    { key: 'theory', label: 'λ = h/p (nm)', digits: 4 },
  ],
  chart: (runs) => condChart(runs, 'lam', { xDomain: [1.5, 5.5], yDomain: [0, 0.035], xLabel: 'V (kV)', yLabel: 'λ (nm)', curve: Array.from({ length: 41 }, (_, i) => { const v = 1.5 + i * 0.1; return [v, lamKV(v)] as [number, number]; }) }),
});

/* ================================================================== */
/* 3. Single photons through two polarisers                            */
/* ================================================================== */

export const N_PHOTONS = 200;
/** Seeded binomial count of photons passing at angle θ (degrees). */
export function passCount(theta: number, seed: number) {
  const r = rng(seed + 11);
  const p = Math.cos((theta * Math.PI) / 180) ** 2;
  let n = 0;
  for (let i = 0; i < N_PHOTONS; i++) if (r() < p) n++;
  return n;
}

function Polarisers({ theta }: { theta: number }) {
  const t = (theta * Math.PI) / 180;
  return (
    <svg viewBox="0 0 260 150" width="100%" style={{ maxWidth: 320 }} aria-label={`Analyser at ${theta.toFixed(1)} degrees`}>
      <line x1="10" y1="75" x2="250" y2="75" stroke={WINE} strokeDasharray="4 4" />
      <circle cx="80" cy="75" r="45" fill={PAPER} stroke={INK} />
      <line x1="80" y1="35" x2="80" y2="115" stroke={INK} strokeWidth="2" />
      <circle cx="180" cy="75" r="45" fill={PAPER} stroke={INK} />
      <line x1={180 - 40 * Math.sin(t)} y1={75 + 40 * Math.cos(t)} x2={180 + 40 * Math.sin(t)} y2={75 - 40 * Math.cos(t)} stroke={SAGE} strokeWidth="2.5" />
      <text x="80" y="142" fontSize="9" textAnchor="middle" fill={INK}>polariser 0°</text>
      <text x="180" y="142" fontSize="9" textAnchor="middle" fill={INK}>analyser {theta.toFixed(1)}°</text>
    </svg>
  );
}

function Counter({ n }: { n: number }) {
  return (
    <svg viewBox="0 0 260 90" width="100%" style={{ maxWidth: 320 }} aria-label="Single-photon counter">
      <rect x="20" y="10" width="220" height="70" rx="8" fill={INK} />
      <text x="130" y="58" fontSize="34" textAnchor="middle" fontFamily="var(--font-mono)" fill="#e6d48a">
        {String(n).padStart(4, '0')}
      </text>
      <text x="130" y="74" fontSize="8" textAnchor="middle" fill={CAMEL}>
        clicks after {N_PHOTONS} photons
      </text>
    </svg>
  );
}

export const PhotonPolarisers = makePractical({
  id: 'photon-polarisers',
  recordTitle: 'Counting single photons through two polarisers',
  conditionLabel: 'Analyser angle',
  conditions: [0, 30, 45, 60, 75].map((a) => ({ value: a, label: `${a}°` })),
  summaryKey: 'frac',
  predict: {
    question: 'The analyser is at 60° to the first polariser. What fraction of single photons get through?',
    options: ['About a quarter', 'About two thirds', 'None, or all: a photon cannot be split'],
    answer: 0,
    explain: 'Each photon either passes or is absorbed, at random, with probability cos²60° = 1/4. The classical intensity law (Malus) is the average of many such events.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A faint source sends photons one at a time through a polariser at 0°, then an analyser at angle θ, onto a single-photon counter. Each photon either clicks or not. Count clicks for 200 photons and compare the fraction with cos²θ.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'angle',
      kind: 'tune',
      title: 'Rotate the analyser',
      instruction: `Turn the analyser to ${ctx.cond}° from the first polariser.`,
      why: 'Only the relative angle matters: the first polariser prepares the state, the analyser measures it.',
      min: 0,
      max: 90,
      step: 0.5,
      start: 90,
      unit: '°',
      control: 'Analyser angle',
      truth: ctx.cond,
      tolerance: 1,
      art: (v) => <Polarisers theta={v} />,
    }),
    (ctx) => {
      const th = num(ctx, 'angle', ctx.cond);
      const n = passCount(th, ctx.seed);
      return {
        id: 'n',
        kind: 'read',
        title: 'Read the counter',
        instruction: `${N_PHOTONS} photons were sent. How many clicks did the counter record?`,
        why: 'Each click is one whole photon. There are no half photons.',
        art: <Counter n={n} />,
        truth: n,
        tolerance: 0.5,
        unit: 'clicks',
      };
    },
    (ctx) => {
      const n = num(ctx, 'n', 0);
      return {
        id: 'frac',
        kind: 'read',
        title: 'Fraction transmitted',
        instruction: `${n.toFixed(0)} of ${N_PHOTONS} photons passed. What fraction is that?`,
        why: `With ${N_PHOTONS} photons, random scatter of a few percent is expected (binomial counting).`,
        art: <div className="pk-formula">fraction = {n.toFixed(0)} / {N_PHOTONS} = ?</div>,
        truth: n / N_PHOTONS,
        tolerance: 0.003,
        unit: '',
      };
    },
    () => ({
      id: 'meaning',
      kind: 'choice',
      title: 'What does it mean?',
      instruction: 'Which picture fits single clicks that average to cos²θ?',
      why: 'The polariser prepares a state; the analyser measures it in a rotated basis; Born’s rule gives |⟨θ|0⟩|² = cos²θ.',
      options: [
        { text: 'Each photon passes whole, at random, with probability cos²θ', score: 1, why: 'Yes: quantum measurement with Born probabilities.' },
        { text: 'Each photon loses part of its energy in the analyser', score: 0, why: 'Transmitted photons keep their colour, so their energy is unchanged.' },
        { text: 'A fixed fraction of photons were secretly polarised at θ all along', score: 0.3, why: 'After the first polariser every photon is in the same state; the randomness is in the measurement.' },
      ],
    }),
  ],
  outcome: (ctx) => {
    const frac = num(ctx, 'frac', 0);
    const th = num(ctx, 'angle', ctx.cond);
    const theory = Math.cos((th * Math.PI) / 180) ** 2;
    return {
      row: { frac, theory },
      headline: (
        <p style={{ margin: 0 }}>
          <strong>{(frac * 100).toFixed(1)}%</strong> of photons passed at {th.toFixed(1)}°; cos²θ predicts {(theory * 100).toFixed(1)}%. The intensity law is a probability law for single photons.
        </p>
      ),
    };
  },
  columns: [
    { key: 'frac', label: 'fraction passed', digits: 3 },
    { key: 'theory', label: 'cos²θ', digits: 3 },
  ],
  chart: (runs) => condChart(runs, 'frac', { xDomain: [0, 90], yDomain: [0, 1.05], xLabel: 'θ (°)', yLabel: 'fraction', curve: Array.from({ length: 46 }, (_, i) => [i * 2, Math.cos((i * 2 * Math.PI) / 180) ** 2] as [number, number]) }),
});
