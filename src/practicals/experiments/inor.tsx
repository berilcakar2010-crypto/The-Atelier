/**
 * Inorganic chemistry practicals. Each one runs the real computation in
 * the browser: the two-orbital secular problem solved exactly at four
 * energy mismatches, to show how fast orbital mixing collapses when the
 * energies stop matching; two thousand simulated magnetic measurements
 * per condition, analysed once at a single temperature and once from a
 * Curie plot, to show which analysis survives a temperature-independent
 * contribution; and a direct lattice sum against Evjen's fractional
 * surface charges, to show that the Madelung series is only
 * conditionally convergent.
 */
import { condChart, INK, WINE, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';
import { parkMiller } from './agt';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/** Standard normal draws (Box–Muller, one value per call, two uniforms consumed). */
const gauss = (rnd: () => number) => () => {
  const u = Math.max(rnd(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd());
};

/* ================================================================== */
/* 1. How fast orbital mixing collapses with energy mismatch           */
/* ================================================================== */

export const MIX = { hab: -3.0, eA: -10.0 };

/**
 * Solves the 2 × 2 secular problem exactly for two atomic orbitals at
 * MIX.eA and MIX.eA + gap interacting through MIX.hab, and reports the
 * bonding and antibonding energies, the stabilisation of the lower
 * orbital and the percentage weight of each atomic orbital in it.
 */
export function mixRun(gap: number) {
  const eB = MIX.eA + gap;
  const mid = 0.5 * (MIX.eA + eB);
  const rad = Math.sqrt(0.25 * (eB - MIX.eA) ** 2 + MIX.hab * MIX.hab);
  const lo = mid - rad;
  const hi = mid + rad;
  // The bonding eigenvector satisfies (eA − lo) c_A = H_AB c_B.
  const ratio = (MIX.eA - lo) / MIX.hab;
  const wA = 1 / (1 + ratio * ratio);
  return {
    gap,
    lo,
    hi,
    stab: MIX.eA - lo,
    destab: hi - eB,
    pctA: 100 * wA,
    pctB: 100 * (1 - wA),
  };
}

const MIX_WAY = [
  { text: 'Solve the two-orbital secular problem exactly at each mismatch and read both the stabilisation and the orbital weights off the eigenvector', score: 1, why: 'The whole energy-match rule is contained in one 2 × 2 determinant, and solving it exactly shows both effects at once.' },
  { text: 'Assume the stabilisation is the interaction integral divided by the mismatch', score: 0, why: 'That perturbation formula diverges at zero mismatch, which is exactly the case the experiment is about.' },
];

function MixArt({ g }: { g: ReturnType<typeof mixRun> }) {
  const ey = (e: number) => 100 - ((e + 14) * 80) / 8;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Energy levels of the two atomic orbitals and the two molecular orbitals they give">
      <line x1="40" y1={ey(MIX.eA).toFixed(1)} x2="90" y2={ey(MIX.eA).toFixed(1)} stroke={INK} strokeWidth="2" />
      <line x1="210" y1={ey(MIX.eA + g.gap).toFixed(1)} x2="260" y2={ey(MIX.eA + g.gap).toFixed(1)} stroke={INK} strokeWidth="2" />
      <line x1="125" y1={ey(g.lo).toFixed(1)} x2="175" y2={ey(g.lo).toFixed(1)} stroke={WINE} strokeWidth="2" />
      <line x1="125" y1={ey(g.hi).toFixed(1)} x2="175" y2={ey(g.hi).toFixed(1)} stroke={SAGE} strokeWidth="2" />
      <text x="40" y={(ey(MIX.eA) - 4).toFixed(1)} fontSize="7" fill={INK}>{MIX.eA.toFixed(1)} eV</text>
      <text x="210" y={(ey(MIX.eA + g.gap) - 4).toFixed(1)} fontSize="7" fill={INK}>{(MIX.eA + g.gap).toFixed(1)} eV</text>
      <text x="125" y={(ey(g.lo) + 9).toFixed(1)} fontSize="7" fill={WINE}>bonding {g.lo.toFixed(3)}</text>
      <text x="125" y={(ey(g.hi) - 4).toFixed(1)} fontSize="7" fill={SAGE}>antibonding {g.hi.toFixed(3)}</text>
      <text x="20" y="106" fontSize="7" fill={INK}>mismatch {g.gap.toFixed(1)} eV, lower orbital {g.pctA.toFixed(2)} % on the lower atom</text>
    </svg>
  );
}

const mixCache = new Map<number, ReturnType<typeof mixRun>>();
const mixr = (x: number) => {
  if (!mixCache.has(x)) mixCache.set(x, mixRun(x));
  return mixCache.get(x) as ReturnType<typeof mixRun>;
};

export const OrbitalMixing = makePractical({
  id: 'orbital-mixing-energy-match',
  recordTitle: 'How fast orbital mixing collapses',
  conditionLabel: 'energy mismatch (eV)',
  conditions: [0, 4, 8, 16].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'stab',
  predict: {
    question: 'Two atomic orbitals interact through a fixed integral of 3.0 eV. As their energy mismatch grows from zero to sixteen electronvolts, what happens to the stabilisation of the bonding orbital and to its composition?',
    options: [
      'The stabilisation collapses towards zero while the bonding orbital becomes almost entirely the lower atomic orbital',
      'The stabilisation is unchanged, because it is set by the interaction integral alone',
      'The stabilisation collapses and the bonding orbital stays an equal mixture of the two',
      'The stabilisation grows, because a larger mismatch means a larger energy difference to exploit',
    ],
    answer: 0,
    explain: 'Both effects come from the same square root. The stabilisation ½(√(Δ² + 4H²) − Δ) equals |H| at perfect match and tends to H²/Δ when the mismatch is large, so it dies away; and the eigenvector tips towards the lower orbital, so the bonding molecular orbital becomes an atomic orbital in all but name. A pair of orbitals that do not match in energy neither bond nor mix.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser solves the 2 × 2 secular problem exactly for two atomic orbitals, the lower fixed at {MIX.eA.toFixed(1)} eV, interacting through an integral of {MIX.hab.toFixed(1)} eV. Changing the condition raises the upper orbital and nothing else.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish what the energy mismatch does?', why: 'The usual perturbation shortcut fails at the one condition that matters most.', options: MIX_WAY }),
    (ctx) => {
      const g = mixr(ctx.cond);
      return {
        id: 'stab',
        kind: 'tune',
        title: 'Record the stabilisation',
        instruction: `At a mismatch of ${g.gap.toFixed(1)} eV the bonding orbital falls ${g.stab.toFixed(4)} eV below the lower atomic orbital. Set the dial to that stabilisation.`,
        why: 'This is the energy that bonding is worth, and it is the quantity the energy-match rule is about.',
        min: 0,
        max: 3.5,
        step: 0.0001,
        start: 2,
        unit: 'eV',
        control: 'stabilisation of the bonding orbital',
        truth: g.stab,
        tolerance: 0.01,
        art: () => <MixArt g={g} />,
      };
    },
    (ctx) => {
      const g = mixr(ctx.cond);
      return {
        id: 'pct',
        kind: 'read',
        title: 'Read off the bonding orbital’s composition',
        instruction: 'What percentage of the bonding molecular orbital is the lower atomic orbital at this mismatch? (Two decimals.)',
        why: 'The composition is the other half of the rule: a badly matched pair does not share the electron pair either.',
        art: <div className="pk-formula">weight = 1 / (1 + ((ε_A − E_−)/H_AB)²)</div>,
        truth: g.pctA,
        tolerance: 0.05,
        unit: '%',
      };
    },
  ],
  outcome: (ctx) => {
    const g = mixr(ctx.cond);
    return {
      row: { gap: g.gap, stab: g.stab, destab: g.destab, pctA: g.pctA, lo: g.lo, yours: num(ctx, 'stab', g.stab) },
      headline: (
        <p style={{ margin: 0 }}>
          At a mismatch of {g.gap.toFixed(1)} eV the stabilisation is <strong>{g.stab.toFixed(3)} eV</strong>, against 3.000 eV at perfect match, and the bonding orbital is {g.pctA.toFixed(1)} % the lower atom. Mixing collapses far faster than the mismatch grows.
        </p>
      ),
    };
  },
  columns: [
    { key: 'gap', label: 'energy mismatch (eV)', digits: 1 },
    { key: 'lo', label: 'bonding orbital (eV)', digits: 4 },
    { key: 'stab', label: 'stabilisation (eV)', digits: 4 },
    { key: 'pctA', label: 'lower-atom weight (%)', digits: 2 },
  ],
  chart: (runs) =>
    condChart(runs, 'stab', {
      xDomain: [0, 16],
      yDomain: [0, 3.2],
      xLabel: 'energy mismatch (eV)',
      yLabel: 'stabilisation (eV)',
    }),
});

/* ================================================================== */
/* 2. Which magnetic analysis survives a temperature-independent term  */
/* ================================================================== */

export const MAG = {
  nTrue: 1,
  sigma: 2.0e-5,
  reps: 2000,
  seed: 4409,
  tMin: 50,
  tMax: 300,
  tStep: 10,
};

const MU_TRUE = Math.sqrt(MAG.nTrue * (MAG.nTrue + 2));
/** Curie constant, in emu K/mol, for the true spin-only moment. */
export const C_TRUE = (MU_TRUE * MU_TRUE) / 8;
/** Unpaired-electron count implied by a spin-only moment. */
export const nFromMu = (mu: number) => -1 + Math.sqrt(1 + mu * mu);

const TEMPS = (() => {
  const out: number[] = [];
  for (let t = MAG.tMin; t <= MAG.tMax + 1e-9; t += MAG.tStep) out.push(t);
  return out;
})();

/**
 * Simulates a variable-temperature magnetic measurement on a complex
 * with one unpaired electron whose susceptibility also carries a
 * temperature-independent paramagnetism of `tipPpm` × 10⁻⁶ emu/mol, and
 * analyses it two ways: the single-temperature moment at 300 K, which
 * ignores the extra term, and the slope of a Curie plot, which absorbs
 * it into the intercept.
 */
export function magRun(tipPpm: number) {
  const tip = tipPpm * 1e-6;
  const chi0 = TEMPS.map((t) => C_TRUE / t + tip);
  const mu300 = Math.sqrt(8) * Math.sqrt(chi0[chi0.length - 1] * 300);
  const n300 = nFromMu(mu300);
  const xs = TEMPS.map((t) => 1 / t);
  const xbar = xs.reduce((a, b) => a + b, 0) / xs.length;
  const xc = xs.map((x) => x - xbar);
  const sxx = xc.reduce((a, b) => a + b * b, 0);
  const rnd = parkMiller(MAG.seed + Math.round(tipPpm));
  const g = gauss(rnd);
  let nSum = 0;
  let nSq = 0;
  let slopeSum = 0;
  for (let i = 0; i < MAG.reps; i++) {
    let sxy = 0;
    for (let j = 0; j < TEMPS.length; j++) sxy += (chi0[j] + MAG.sigma * g()) * xc[j];
    const slope = sxy / sxx;
    slopeSum += slope;
    const mu = Math.sqrt(8) * Math.sqrt(Math.max(slope, 1e-12));
    const n = nFromMu(mu);
    nSum += n;
    nSq += (n - MAG.nTrue) ** 2;
  }
  return {
    tipPpm,
    mu300,
    n300,
    errN300: n300 - MAG.nTrue,
    nCurie: nSum / MAG.reps,
    nCurieRms: Math.sqrt(nSq / MAG.reps),
    slopeBias: slopeSum / MAG.reps - C_TRUE,
  };
}

const MAG_WAY = [
  { text: 'Analyse the same simulated data both ways — once at 300 K alone and once as a Curie plot over the whole range — on a sample whose true count is known', score: 1, why: 'Only a known truth separates a biased analysis from a noisy one, and both analyses must see the same data for the comparison to mean anything.' },
  { text: 'Measure the moment at 300 K and compare it with the spin-only value for each candidate count', score: 0, why: 'That is the analysis under test; using it to judge itself cannot reveal its bias.' },
];

function MagArt({ g }: { g: ReturnType<typeof magRun> }) {
  const sx = (v: number) => 30 + ((v - 0.8) * 250) / 1.2;
  const bars = [
    { label: 'single temperature', v: g.n300, c: WINE },
    { label: 'Curie plot', v: g.nCurie, c: SAGE },
  ];
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Unpaired-electron count from each analysis against the true value of one">
      <line x1="30" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1={sx(1).toFixed(1)} y1="18" x2={sx(1).toFixed(1)} y2="95" stroke={INK} strokeDasharray="2 2" />
      <text x={(sx(1) + 3).toFixed(1)} y="24" fontSize="7" fill={INK}>truth n = 1</text>
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect x="30" y={34 + i * 24} width={Math.max(sx(b.v) - 30, 1).toFixed(1)} height="14" fill={b.c} opacity="0.8" />
          <text x="33" y={44 + i * 24} fontSize="7" fill="#F2EBDD">{b.label} {b.v.toFixed(3)}</text>
        </g>
      ))}
      <text x="30" y="106" fontSize="7" fill={INK}>temperature-independent term {g.tipPpm} × 10⁻⁶ emu/mol</text>
    </svg>
  );
}

const magCache = new Map<number, ReturnType<typeof magRun>>();
const magr = (x: number) => {
  if (!magCache.has(x)) magCache.set(x, magRun(x));
  return magCache.get(x) as ReturnType<typeof magRun>;
};

export const MagneticMoment = makePractical({
  id: 'magnetic-moment-tip-bias',
  recordTitle: 'Counting unpaired electrons two ways',
  conditionLabel: 'temperature-independent term (10⁻⁶ emu/mol)',
  conditions: [0, 200, 600, 1200].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'errN300',
  predict: {
    question: 'A complex with one unpaired electron also has a temperature-independent contribution to its susceptibility. What happens to the unpaired-electron count obtained from a single measurement at 300 K, and to the count obtained from the slope of a Curie plot?',
    options: [
      'The single measurement reads too many electrons, while the Curie slope stays correct because the extra term goes into the intercept',
      'Both read too many, since the extra susceptibility is in the data either way',
      'The single measurement is correct and the Curie plot is biased, because fitting introduces error',
      'Neither is affected, because the extra term is far too small to matter',
    ],
    answer: 0,
    explain: 'A temperature-independent term adds a constant to the susceptibility. Treating that sum as pure Curie behaviour at one temperature inflates the apparent moment, and because the moment is squared in the count the inflation is amplified. Plotting susceptibility against the reciprocal of temperature puts the constant in the intercept, where it is harmless, and leaves the slope — and therefore the count — unbiased.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser measures the susceptibility of a one-electron complex at {TEMPS.length} temperatures from {MAG.tMin} to {MAG.tMax} K, with noise of {MAG.sigma.toExponential(0)} emu/mol on every point, and repeats the whole variable-temperature run {MAG.reps} times. The true Curie constant is {C_TRUE.toFixed(4)} emu K/mol, that is a spin-only moment of {MU_TRUE.toFixed(4)} Bohr magnetons.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish which analysis survives the extra term?', why: 'An analysis cannot be used as its own reference.', options: MAG_WAY }),
    (ctx) => {
      const g = magr(ctx.cond);
      return {
        id: 'err',
        kind: 'tune',
        title: 'Record the single-temperature error',
        instruction: `With a temperature-independent term of ${g.tipPpm} × 10⁻⁶ emu/mol, the 300 K measurement alone gives ${g.n300.toFixed(3)} unpaired electrons. Set the dial to how far that is above the true count of one.`,
        why: 'This is a bias, not scatter: repeating the measurement a thousand times moves it nowhere.',
        min: 0,
        max: 1.5,
        step: 0.001,
        start: 0.8,
        unit: 'electrons',
        control: 'error in the apparent unpaired-electron count',
        truth: g.errN300,
        tolerance: 0.01,
        art: () => <MagArt g={g} />,
      };
    },
    (ctx) => {
      const g = magr(ctx.cond);
      return {
        id: 'curie',
        kind: 'read',
        title: 'Read off the Curie-plot count',
        instruction: `Averaged over all ${MAG.reps} simulated runs, what unpaired-electron count does the slope of the Curie plot give at this condition? (Three decimals.)`,
        why: 'The analysis that absorbs the extra term should return the true count at every condition, and that is worth checking rather than assuming.',
        art: <div className="pk-formula">χ = C/T + χ_TIP, so a plot against 1/T has slope C and intercept χ_TIP</div>,
        truth: g.nCurie,
        tolerance: 0.01,
        unit: 'electrons',
      };
    },
  ],
  outcome: (ctx) => {
    const g = magr(ctx.cond);
    return {
      row: { tipPpm: g.tipPpm, mu300: g.mu300, n300: g.n300, errN300: g.errN300, nCurie: g.nCurie, nCurieRms: g.nCurieRms, yours: num(ctx, 'err', g.errN300) },
      headline: (
        <p style={{ margin: 0 }}>
          With {g.tipPpm} × 10⁻⁶ emu/mol of temperature-independent paramagnetism, the 300 K moment reads {g.mu300.toFixed(3)} Bohr magnetons — <strong>{g.n300.toFixed(3)} electrons</strong> rather than one — while the Curie slope returns {g.nCurie.toFixed(3)} with a scatter of {g.nCurieRms.toFixed(4)}. The second analysis sees the same data and the same noise; it simply puts the constant where it belongs.
        </p>
      ),
    };
  },
  columns: [
    { key: 'tipPpm', label: 'temperature-independent term (10⁻⁶ emu/mol)', digits: 0 },
    { key: 'mu300', label: 'moment at 300 K (μB)', digits: 4 },
    { key: 'n300', label: 'count from 300 K alone', digits: 4 },
    { key: 'errN300', label: 'error in that count', digits: 4 },
    { key: 'nCurie', label: 'count from the Curie slope', digits: 4 },
    { key: 'nCurieRms', label: 'scatter of the Curie count', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'errN300', {
      xDomain: [0, 1200],
      yDomain: [0, 0.75],
      xLabel: 'temperature-independent term (10⁻⁶ emu/mol)',
      yLabel: 'error in the apparent electron count',
    }),
});

/* ================================================================== */
/* 3. Why the Madelung sum needs Evjen's fractional charges            */
/* ================================================================== */

export const MAD = { target: 1.7475645946 };

/**
 * Sums ±1/r over a cube of half-width n of rock-salt lattice points
 * around one cation, twice: directly, and with Evjen's weights, which
 * give an ion on the cube's surface a fractional charge of one half per
 * coordinate at the boundary.
 */
export function madRun(n: number) {
  let direct = 0;
  let evjen = 0;
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      for (let k = -n; k <= n; k++) {
        if (i === 0 && j === 0 && k === 0) continue;
        const rr = Math.sqrt(i * i + j * j + k * k);
        const q = (i + j + k) % 2 === 0 ? 1 : -1;
        direct += q / rr;
        let w = 1;
        if (Math.abs(i) === n) w *= 0.5;
        if (Math.abs(j) === n) w *= 0.5;
        if (Math.abs(k) === n) w *= 0.5;
        evjen += (w * q) / rr;
      }
    }
  }
  return {
    n,
    points: (2 * n + 1) ** 3 - 1,
    direct: Math.abs(direct),
    evjen: Math.abs(evjen),
    directErr: Math.abs(Math.abs(direct) - MAD.target),
    evjenErr: Math.abs(Math.abs(evjen) - MAD.target),
    directSigned: Math.abs(direct) - MAD.target,
  };
}

const MAD_WAY = [
  { text: 'Sum the same shells both ways at each size and compare each result with the accepted Madelung constant', score: 1, why: 'The accepted value is known independently, so each sum can be scored rather than merely compared with the other.' },
  { text: 'Sum directly over larger and larger cubes until the answer stops changing', score: 0, why: 'It never stops changing in a useful way: the direct sum oscillates and converges far too slowly, which is the point of the experiment.' },
];

function MadArt({ g }: { g: ReturnType<typeof madRun> }) {
  const bars = [
    { label: 'direct sum', v: g.direct, c: WINE },
    { label: 'Evjen weights', v: g.evjen, c: SAGE },
  ];
  const sx = (v: number) => 30 + ((v - 1.3) * 250) / 0.95;
  return (
    <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 440 }} aria-label="Madelung constant from each summation method against the accepted value">
      <line x1="30" y1="95" x2="292" y2="95" stroke={INK} />
      <line x1={sx(MAD.target).toFixed(1)} y1="18" x2={sx(MAD.target).toFixed(1)} y2="95" stroke={INK} strokeDasharray="2 2" />
      <text x={(sx(MAD.target) - 44).toFixed(1)} y="24" fontSize="7" fill={INK}>accepted 1.74756</text>
      {bars.map((b, i) => (
        <g key={b.label}>
          <rect x="30" y={34 + i * 24} width={Math.max(sx(b.v) - 30, 1).toFixed(1)} height="14" fill={b.c} opacity="0.8" />
          <text x="33" y={44 + i * 24} fontSize="7" fill="#F2EBDD">{b.label} {b.v.toFixed(5)}</text>
        </g>
      ))}
      <text x="30" y="106" fontSize="7" fill={INK}>cube of half-width {g.n}, {g.points} lattice points</text>
    </svg>
  );
}

const madCache = new Map<number, ReturnType<typeof madRun>>();
const madr = (x: number) => {
  if (!madCache.has(x)) madCache.set(x, madRun(x));
  return madCache.get(x) as ReturnType<typeof madRun>;
};

export const MadelungConvergence = makePractical({
  id: 'madelung-shell-convergence',
  recordTitle: 'Why a lattice sum needs fractional charges',
  conditionLabel: 'cube half-width',
  conditions: [1, 2, 3, 5].map((x) => ({ value: x, label: `${x}` })),
  summaryKey: 'evjenErr',
  predict: {
    question: 'The Madelung constant of rock salt is summed over cubes of lattice points of increasing size, once directly and once with Evjen’s fractional charges for the ions on the surface. What do the two sums do as the cubes grow?',
    options: [
      'The direct sum oscillates around the right answer and converges very slowly, while the Evjen sum closes on it by orders of magnitude',
      'Both converge steadily, with Evjen’s merely a little faster',
      'The direct sum converges and the Evjen sum does not, because the fractional charges are an approximation',
      'Neither converges, because the series has no limit',
    ],
    answer: 0,
    explain: 'A cube cut through a neutral lattice leaves a charged surface, and the net surface charge falls off only as fast as the surface grows, so the direct sum is conditionally convergent: its value depends on the shape of the region and it oscillates in sign. Splitting the surface ions between neighbouring cells makes every cube neutral, and the error then falls by about a factor of ten for each unit of half-width.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser sums ±1/r over every lattice point of a cube around one cation, twice. The accepted Madelung constant for rock salt is {MAD.target.toFixed(7)}, obtained by methods that do not sum over cubes at all, so each result here can be scored rather than merely compared with the other.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Choose the method', instruction: 'How will you establish whether either sum converges?', why: 'A sum that oscillates can look settled over any two steps you happen to compare.', options: MAD_WAY }),
    (ctx) => {
      const g = madr(ctx.cond);
      return {
        id: 'ev',
        kind: 'tune',
        title: 'Record the Evjen sum',
        instruction: `Over a cube of half-width ${g.n}, that is ${g.points} lattice points, the Evjen sum gives ${g.evjen.toFixed(5)}. Set the dial to that value.`,
        why: 'This is the number the ionic model of the next topic needs, and here it is being earned rather than quoted.',
        min: 1.3,
        max: 2.3,
        step: 0.00001,
        start: 2,
        unit: '',
        control: 'Madelung constant from the Evjen sum',
        truth: g.evjen,
        tolerance: 0.0005,
        art: () => <MadArt g={g} />,
      };
    },
    (ctx) => {
      const g = madr(ctx.cond);
      return {
        id: 'dir',
        kind: 'read',
        title: 'Read off the direct sum’s error',
        instruction: 'By how much does the unweighted direct sum over the same cube miss the accepted value, in magnitude? (Six decimals.)',
        why: 'The direct error is the size of the artefact that the fractional charges remove, and it is worth seeing how large it stays.',
        art: <div className="pk-formula">error = |Σ ±1/r| − 1.7475645946</div>,
        truth: g.directErr,
        tolerance: 0.0005,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const g = madr(ctx.cond);
    return {
      row: { n: g.n, points: g.points, direct: g.direct, directErr: g.directErr, evjen: g.evjen, evjenErr: g.evjenErr, yours: num(ctx, 'ev', g.evjen) },
      headline: (
        <p style={{ margin: 0 }}>
          Over {g.points} lattice points the direct sum is out by {g.directErr.toFixed(6)} while the Evjen sum is out by <strong>{g.evjenErr.toFixed(6)}</strong>. The two sums use the same points and the same distances; only the treatment of the cube’s charged surface differs.
        </p>
      ),
    };
  },
  columns: [
    { key: 'n', label: 'cube half-width', digits: 0 },
    { key: 'points', label: 'lattice points summed', digits: 0 },
    { key: 'direct', label: 'direct sum', digits: 6 },
    { key: 'directErr', label: 'direct error', digits: 6 },
    { key: 'evjen', label: 'Evjen sum', digits: 6 },
    { key: 'evjenErr', label: 'Evjen error', digits: 6 },
  ],
  chart: (runs) =>
    condChart(runs, 'evjenErr', {
      xDomain: [1, 5],
      yDomain: [0, 0.3],
      xLabel: 'cube half-width',
      yLabel: 'error of the Evjen sum',
    }),
});
