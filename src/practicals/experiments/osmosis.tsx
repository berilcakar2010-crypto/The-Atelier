import { Plot } from '../../components/Plot';
import { Balance, type RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

/**
 * Potato cores in sucrose solutions. Idealised model: the equilibrium mass
 * change is proportional to the water-potential difference between solution
 * and tissue, approached exponentially in time. Tissue water potential is set
 * to −7.35 bar (isotonic near 0.30 M sucrose), a typical textbook value; real
 * potatoes vary.
 */

const RT = 0.0831 * 295; // L·bar/mol at 22 °C
const PSI_CELL = -7.35; // bar
const AREA = Math.PI * 4 * 4; // mm², 8 mm cork borer
const DENSITY = 1.07e-3; // g/mm³
const TARE_ERR = 0.37;

export const psiSolution = (molar: number) => -1 * molar * RT;
export function pctChangeModel(molar: number, minutes: number, coverage = 1) {
  const eq = Math.max(-30, Math.min(25, 2 * (psiSolution(molar) - PSI_CELL)));
  return eq * (1 - Math.exp(-minutes / 25)) * coverage;
}

function masses(ctx: RunCtx) {
  const r = ctx.results;
  const len = r.cut?.value ?? 30;
  const m0 = len * AREA * DENSITY;
  const offset = (r.tare?.value ?? 0) === 0 ? 0 : TARE_ERR;
  const coverage = Math.min(1, (r.pour?.value ?? 20) / 12);
  const pct = pctChangeModel(ctx.cond, r.soak?.value ?? 30, coverage);
  const surfaceWater = 0.06 * (1 - (r.blot?.value ?? 1));
  const m1 = m0 * (1 + pct / 100) + surfaceWater;
  return { m0, m1, offset, len };
}

const Core = () => (
  <g>
    <rect x="-28" y="-10" width="56" height="20" rx="9" fill="#efe0b6" stroke="#292723" strokeWidth="1.3" />
    <rect x="-28" y="-10" width="56" height="20" rx="9" fill="url(#stipple)" opacity="0.4" />
  </g>
);

export const PotatoOsmosis = makePractical({
  id: 'potato-osmosis',
  recordTitle: 'Potato cores in sucrose: finding the isotonic point',
  conditionLabel: 'Sucrose concentration',
  conditions: [0, 0.2, 0.4, 0.6, 0.8].map((c) => ({ value: c, label: `${c.toFixed(1)} M` })),
  summaryKey: 'pct',
  predict: {
    question: 'In 0.8 M sucrose, the potato core will…',
    options: ['gain mass', 'lose mass', 'stay the same'],
    answer: 1,
    explain: '0.8 M sucrose has a much lower water potential than potato cells (about −20 bar against −7 bar), so water leaves the cells by osmosis.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Water moves by osmosis from higher to lower <strong>water potential</strong> (ψ). Cut a potato core, weigh it, soak it in a sucrose solution and weigh it again. The percentage change in mass tells you which way water moved. Run several concentrations, then find where the line crosses zero: that is the solution isotonic to the potato cells.
    </p>
  ),
  steps: [
    () => ({
      id: 'cut',
      kind: 'drag',
      title: 'Cut the core',
      instruction: 'Slide the scalpel along the ruler and let go at exactly 30 mm (3.0 cm) to cut the core to length.',
      why: 'Cores of different sizes have different surface-area-to-volume ratios and so gain or lose water at different rates. Using % change, and cores of equal length, keeps the comparison fair.',
      width: 340,
      height: 150,
      axis: 'x',
      start: { x: 290, y: 60 },
      targets: [{ x: 40 + 30 * 4, y: 60, r: 4 }],
      showTarget: false,
      measure: (x) => Math.max(5, (x - 40) / 4),
      scene: (
        <g>
          <rect x="40" y="50" width="250" height="22" rx="10" fill="#efe0b6" stroke="#292723" strokeWidth="1.3" />
          <rect x="40" y="50" width="250" height="22" rx="10" fill="url(#stipple)" opacity="0.4" />
          <rect x="30" y="84" width="280" height="34" fill="#efe5cf" stroke="#292723" />
          {Array.from({ length: 61 }, (_, i) => (
            <g key={i}>
              <line x1={40 + i * 4} x2={40 + i * 4} y1="84" y2={84 + (i % 10 === 0 ? 14 : i % 5 === 0 ? 10 : 6)} stroke="#292723" strokeWidth={i % 10 === 0 ? 1 : 0.6} />
              {i % 10 === 0 && (
                <text x={40 + i * 4} y="112" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fill="#292723">
                  {i / 10}
                </text>
              )}
            </g>
          ))}
          <text x="300" y="112" fontSize="8" fontStyle="italic" fill="#292723">
            cm
          </text>
        </g>
      ),
      item: (
        <g>
          <path d="M0 -40 L6 -36 L2 22 L-2 22 Z" fill="#d8c5a7" stroke="#292723" strokeWidth="1.2" />
          <rect x="-5" y="-62" width="10" height="24" rx="2" fill="#74313d" stroke="#292723" />
          <line x1="0" x2="0" y1="22" y2="30" stroke="#74313d" strokeWidth="1" strokeDasharray="2 2" />
        </g>
      ),
    }),
    () => ({
      id: 'tare',
      kind: 'choice',
      title: 'Check the balance',
      instruction: 'With nothing on the pan, the balance reads 0.37 g. What do you do?',
      why: 'A balance that does not read zero adds the same error to every mass. Taring (zeroing) removes this systematic error before you weigh anything.',
      options: [
        { text: 'Press TARE to zero it', score: 1, why: 'Right: now the display reads 0.00 g and your masses are true.' },
        { text: 'Ignore it, it’s small', score: 0, why: 'Every reading will now be 0.37 g too high. Watch what that does to your percentage change.' },
        { text: 'Subtract it in my head later', score: 0.4, why: 'Possible, but easy to forget. Taring is the reliable habit. (The balance stays un-zeroed for this run.)' },
      ],
    }),
    (ctx) => {
      const { m0, offset } = masses(ctx);
      return {
        id: 'm0',
        kind: 'read',
        title: 'Initial mass',
        instruction: 'Blot the core, place it on the pan and record the mass shown.',
        why: 'The initial mass is the reference for the percentage change: % change = (final − initial) / initial × 100.',
        art: <Balance grams={m0 + offset} item={<Core />} />,
        truth: m0 + offset,
        tolerance: 0.01,
        unit: 'g',
      };
    },
    (ctx) => ({
      id: 'pour',
      kind: 'pour',
      title: 'Prepare the solution',
      instruction: `Pour 20 mL of ${ctx.condLabel} sucrose solution into the beaker.`,
      why: 'The core must be fully covered, or part of it is exchanging water with air instead of the solution.',
      vessel: 'beaker',
      max: 50,
      target: 20,
      tolerance: 2,
      unit: 'mL',
      rate: 9,
      liquid: 'rgba(196,164,124,0.35)',
      label: `${ctx.condLabel} sucrose`,
    }),
    () => ({
      id: 'drop',
      kind: 'drag',
      title: 'Into the solution',
      instruction: 'Drop the core into the beaker.',
      why: 'Start timing the moment the core is submerged so every core soaks for the same time.',
      width: 320,
      height: 220,
      start: { x: 60, y: 60 },
      targets: [{ x: 210, y: 160, r: 22 }],
      scene: (
        <g>
          <path d="M150 70 V200 H270 V70" fill="#f7f2e8" stroke="#292723" strokeWidth="1.8" />
          <rect x="151" y="130" width="118" height="69" fill="rgba(196,164,124,0.35)" />
          <rect x="151" y="130" width="118" height="69" fill="url(#hatch-light)" opacity="0.5" />
        </g>
      ),
      item: <Core />,
    }),
    () => ({
      id: 'soak',
      kind: 'timer',
      title: 'Let osmosis happen',
      instruction: 'Time-lapse! Stop the clock at 30 minutes.',
      why: 'Mass change keeps going until the water potentials inside and outside are equal, so all cores must soak for the same time.',
      target: 30,
      tolerance: 1.5,
      speed: 6,
      max: 60,
      unit: 'minutes',
      startLabel: 'Start soaking',
    }),
    () => ({
      id: 'blot',
      kind: 'scrub',
      title: 'Blot it dry',
      instruction: 'Roll the core on the paper towel to remove surface liquid: 8 strokes in 5 seconds.',
      why: 'Solution clinging to the outside is not water the cells absorbed. It inflates the final mass.',
      strokes: 8,
      seconds: 5,
      width: 320,
      height: 160,
      art: (progress, p) => (
        <g>
          <rect x="20" y="40" width="280" height="90" fill="#fbf8f1" stroke="#292723" strokeWidth="1.2" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={30 + i * 23} x2={30 + i * 23} y1="44" y2="126" stroke="#d8c5a7" strokeDasharray="2 3" />
          ))}
          {Array.from({ length: Math.round(8 * (1 - progress)) }, (_, i) => (
            <circle key={i} cx={(p?.x ?? 160) - 20 + (i % 4) * 12} cy={(p?.y ?? 85) - 14 + Math.floor(i / 4) * 26} r="2.6" fill="rgba(133,139,114,0.7)" />
          ))}
          <g transform={`translate(${p?.x ?? 160} ${p?.y ?? 85})`}>
            <Core />
          </g>
        </g>
      ),
    }),
    (ctx) => {
      const { m1, offset } = masses(ctx);
      return {
        id: 'm1',
        kind: 'read',
        title: 'Final mass',
        instruction: 'Weigh the core again and record the mass.',
        why: 'Comparing with the initial mass shows whether the core gained water (hypotonic solution) or lost it (hypertonic solution).',
        art: <Balance grams={m1 + offset} item={<Core />} />,
        truth: m1 + offset,
        tolerance: 0.01,
        unit: 'g',
      };
    },
  ],
  outcome: (ctx) => {
    const a = ctx.results.m0?.value ?? 1;
    const b = ctx.results.m1?.value ?? 1;
    const pct = ((b - a) / a) * 100;
    return {
      row: { m0: a, m1: b, pct, len: masses(ctx).len },
      headline: (
        <p style={{ margin: 0 }}>
          In {ctx.condLabel} sucrose the core changed by <strong>{pct >= 0 ? '+' : ''}{pct.toFixed(1)}%</strong>.{' '}
          {pct > 1 ? 'It gained water: the solution was hypotonic (higher ψ than the cells).' : pct < -1 ? 'It lost water: the solution was hypertonic (lower ψ than the cells).' : 'Almost no change: this solution is close to isotonic.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'm0', label: 'Initial (g)' },
    { key: 'm1', label: 'Final (g)' },
    { key: 'pct', label: '% change', digits: 1 },
    { key: 'len', label: 'Core length (mm)', digits: 1 },
  ],
  chart: (runs: RunRecord[]) => {
    const fit = isotonicFit(runs);
    return (
      <Plot xDomain={[0, 0.9]} yDomain={[-30, 25]} width={560} height={280} xLabel="sucrose concentration (M)" yLabel="% change in mass" ariaLabel="Percentage mass change against sucrose concentration">
        {(s) => (
          <g>
            {fit && <line x1={s.x(0)} x2={s.x(0.9)} y1={s.y(fit.b)} y2={s.y(fit.b + fit.m * 0.9)} stroke="#858b72" strokeWidth="1.8" strokeDasharray="6 4" />}
            {fit && fit.x0 > 0 && fit.x0 < 0.9 && <circle cx={s.x(fit.x0)} cy={s.y(0)} r="7" fill="none" stroke="#74313d" strokeWidth="2" />}
            {runs.map((r, i) => (
              <circle key={i} cx={s.x(r.cond)} cy={s.y(Number(r.row.pct))} r="5" fill="#74313d" stroke="#292723" />
            ))}
          </g>
        )}
      </Plot>
    );
  },
  analysis: (runs) => {
    const fit = isotonicFit(runs);
    if (!fit) return <p className="muted">Run at least three different concentrations to draw the best-fit line and find the isotonic point.</p>;
    const psi = psiSolution(fit.x0);
    return (
      <p>
        Best-fit line crosses 0% at <strong>{fit.x0.toFixed(2)} M</strong>. At that concentration there is no net water movement, so the cells’ water potential equals the solution’s: ψ = ψ<sub>s</sub> = −iCRT = −(1)({fit.x0.toFixed(2)})(0.0831)(295) ≈ <strong>{psi.toFixed(1)} bar</strong>. (ψ<sub>p</sub> = 0 for an open beaker.)
      </p>
    );
  },
});

export function isotonicFit(runs: RunRecord[]) {
  const pts = runs.map((r) => [r.cond, Number(r.row.pct)] as const).filter(([, y]) => Number.isFinite(y));
  if (new Set(pts.map((p) => p[0])).size < 3) return null;
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p[0], 0) / n;
  const my = pts.reduce((a, p) => a + p[1], 0) / n;
  const sxy = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0);
  const sxx = pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  const m = sxy / sxx;
  const b = my - m * mx;
  return { m, b, x0: -b / m };
}
