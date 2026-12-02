import { Plot, pathFrom } from '../../components/Plot';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

/**
 * Agarose gel electrophoresis. Idealised model: a fragment's migration
 * distance is linear in log10(size), as a fraction of the dye-front distance.
 * Real gels depart from this at the extremes of the size range.
 */

export const LADDER = [10000, 6000, 3000, 2000, 1500, 1000, 500, 250];
export const SAMPLES = [
  { value: 0, label: 'Sample A', bp: 4200 },
  { value: 1, label: 'Sample B', bp: 1800 },
  { value: 2, label: 'Sample C', bp: 700 },
];
const GEL_MM = 60;
const B = 0.8 / Math.log10(10000 / 250);
const A = 0.95 + B * Math.log10(250);
export const mobility = (bp: number) => Math.max(0.05, Math.min(1, A - B * Math.log10(bp)));

function run(ctx: RunCtx) {
  const r = ctx.results;
  const wrongEnd = (r.comb?.value ?? 0) === 1;
  const front = Math.min(1.25, r.run?.value ?? 0.75) * GEL_MM;
  const spill = Math.min(1, Math.max(0, ((r.load?.aux ?? 0) - 0.6) / 2));
  const bp = SAMPLES[ctx.cond].bp;
  const dist = mobility(bp) * front;
  const ranOff = dist > GEL_MM;
  return { wrongEnd, front, spill, bp, dist, ranOff, visible: !wrongEnd && !ranOff };
}

function GelImage({ ctx, stained, frontFrac }: { ctx: RunCtx; stained: boolean; frontFrac?: number }) {
  const g = run(ctx);
  const px = 3.4;
  const top = 30;
  const front = frontFrac !== undefined ? frontFrac * GEL_MM : g.front;
  const lanes = [70, 120];
  return (
    <svg viewBox="-4 0 304 270" width="100%" style={{ maxWidth: 340 }} aria-label="Agarose gel">
      <rect x="40" y={top - 10} width="140" height={GEL_MM * px + 20} fill="#e9ece0" stroke="#292723" strokeWidth="1.5" />
      <rect x="40" y={top - 10} width="140" height={GEL_MM * px + 20} fill="url(#hatch-light)" opacity="0.25" />
      <text x="110" y={top - 14} textAnchor="middle" fontSize="11" fill="#292723">
        − (black)
      </text>
      <text x="110" y={top + GEL_MM * px + 24} textAnchor="middle" fontSize="11" fill="#74313d">
        + (red)
      </text>
      {lanes.map((x) => (
        <rect key={x} x={x - 10} y={top - 4} width="20" height="5" fill="#f7f2e8" stroke="#292723" strokeWidth="0.8" />
      ))}
      {!stained && !g.wrongEnd && <rect x="52" y={top + Math.min(front, GEL_MM) * px - 2} width="116" height="4" fill="rgba(70,90,160,0.6)" />}
      {stained &&
        !g.wrongEnd &&
        LADDER.map((bp) => {
          const d = mobility(bp) * g.front;
          if (d > GEL_MM) return null;
          return (
            <g key={bp}>
              <rect x={lanes[0] - 10} y={top + d * px - 1.5} width="20" height="3" fill="#292723" opacity="0.85" />
              <text x={36} y={top + d * px + 3} fontSize="7.5" textAnchor="end" fill="#292723">
                {bp}
              </text>
            </g>
          );
        })}
      {stained && g.visible && <rect x={lanes[1] - 10} y={top + g.dist * px - 1.8} width="20" height="3.6" fill="#292723" opacity={0.9 - 0.7 * g.spill} />}
      {stained && (
        <g>
          <rect x="200" y={top} width="24" height={GEL_MM * px} fill="#efe5cf" stroke="#292723" />
          {Array.from({ length: GEL_MM + 1 }, (_, i) => (
            <g key={i}>
              <line x1="200" x2={200 + (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4)} y1={top + i * px} y2={top + i * px} stroke="#292723" strokeWidth={i % 10 === 0 ? 1 : 0.5} />
              {i % 10 === 0 && (
                <text x="226" y={top + i * px + 3} fontSize="8" fontFamily="var(--font-mono)">
                  {i}
                </text>
              )}
            </g>
          ))}
          <text x="248" y={top + 6} fontSize="8" fontStyle="italic">
            mm
          </text>
          <line x1="40" x2="200" y1={top} y2={top} stroke="#74313d" strokeDasharray="3 2" />
        </g>
      )}
      <text x={lanes[0]} y={top + GEL_MM * px + 12} fontSize="8" textAnchor="middle">
        ladder
      </text>
      <text x={lanes[1]} y={top + GEL_MM * px + 12} fontSize="8" textAnchor="middle">
        {ctx.condLabel}
      </text>
      {!stained && <line x1="40" x2="180" y1={top + 0.75 * GEL_MM * px} y2={top + 0.75 * GEL_MM * px} stroke="#74313d" strokeDasharray="5 3" />}
      {!stained && (
        <text x="184" y={top + 0.75 * GEL_MM * px + 3} fontSize="9" fill="#74313d" fontStyle="italic">
          stop line
        </text>
      )}
    </svg>
  );
}

export const GelElectrophoresis = makePractical({
  id: 'gel-electrophoresis',
  recordTitle: 'Gel electrophoresis: estimating DNA fragment size',
  conditionLabel: 'DNA sample',
  conditions: SAMPLES.map((s) => ({ value: s.value, label: s.label })),
  summaryKey: 'error',
  predict: {
    question: 'Smaller DNA fragments travel…',
    options: ['further through the gel', 'less far', 'the same distance'],
    answer: 0,
    explain: 'All DNA has the same charge per length, so separation comes from the gel’s sieving: short fragments slip through the pores more easily and run further.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      DNA is negatively charged, so in an electric field it moves through a gel towards the positive electrode. Smaller fragments slip through the gel’s pores faster and travel further. Run your sample beside a <strong>ladder</strong> of known sizes and use it to estimate how long your fragment is.
    </p>
  ),
  steps: [
    () => ({
      id: 'pour',
      kind: 'pour',
      title: 'Cast the gel',
      instruction: 'Pour molten agarose into the casting tray up to the 30 mL mark.',
      why: 'Too thin and the wells tear; too thick and bands blur and the gel takes longer to run.',
      vessel: 'tray',
      max: 50,
      target: 30,
      tolerance: 3,
      unit: 'mL',
      rate: 10,
      liquid: 'rgba(216,197,167,0.7)',
      label: 'agarose 1%',
    }),
    () => ({
      id: 'comb',
      kind: 'drag',
      title: 'Place the comb',
      instruction: 'The comb makes the wells where DNA is loaded. Drag it into the slot at the correct end of the gel box.',
      why: 'DNA’s phosphate backbone is negative, so it runs towards the positive (red) electrode. The wells must be at the negative (black) end, or the DNA leaves the gel straight away. “Run to red.”',
      width: 320,
      height: 250,
      start: { x: 270, y: 125 },
      showTarget: false,
      targets: [
        { x: 160, y: 52, r: 10, value: 0 },
        { x: 160, y: 200, r: 10, value: 1 },
      ],
      scene: (
        <g>
          <rect x="60" y="30" width="200" height="190" fill="#e9ece0" stroke="#292723" strokeWidth="1.6" />
          <rect x="40" y="38" width="16" height="12" fill="#292723" />
          <text x="34" y="48" fontSize="12" textAnchor="end">
            −
          </text>
          <rect x="40" y="198" width="16" height="12" fill="#74313d" />
          <text x="34" y="209" fontSize="12" textAnchor="end" fill="#74313d">
            +
          </text>
          <rect x="95" y="46" width="130" height="12" fill="none" stroke="#292723" strokeDasharray="3 3" />
          <rect x="95" y="194" width="130" height="12" fill="none" stroke="#292723" strokeDasharray="3 3" />
        </g>
      ),
      item: (
        <g>
          <rect x="-62" y="-14" width="124" height="12" fill="#c4a47c" stroke="#292723" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={-58 + i * 15} y="-2" width="9" height="10" fill="#c4a47c" stroke="#292723" strokeWidth="0.8" />
          ))}
        </g>
      ),
    }),
    () => ({
      id: 'load',
      kind: 'drag',
      title: 'Load your sample',
      instruction: 'Steady hands! Drag the micropipette tip right into the middle of the second well.',
      why: 'A tip that misses the well, or pierces through its bottom, loses sample into the buffer, so the band comes out faint.',
      width: 320,
      height: 200,
      start: { x: 60, y: 70 },
      targets: [{ x: 190, y: 150, r: 5 }],
      showTarget: false,
      scene: (
        <g>
          <rect x="40" y="140" width="250" height="50" fill="#e9ece0" stroke="#292723" />
          {[130, 190, 250].map((x) => (
            <rect key={x} x={x - 10} y="142" width="20" height="10" fill="#f7f2e8" stroke="#292723" strokeWidth="0.8" />
          ))}
          <text x="130" y="176" fontSize="9" textAnchor="middle">
            ladder
          </text>
          <text x="190" y="176" fontSize="9" textAnchor="middle" fill="#74313d">
            yours
          </text>
        </g>
      ),
      item: (
        <g>
          <path d="M0 0 L-3 -30 H3 Z" fill="#f7f2e8" stroke="#292723" strokeWidth="1" />
          <path d="M-1.5 -6 L0 0 L1.5 -6 Z" fill="rgba(70,90,160,0.7)" />
          <rect x="-7" y="-80" width="14" height="50" rx="3" fill="#858b72" stroke="#292723" />
          <rect x="-10" y="-90" width="20" height="10" rx="2" fill="#74313d" stroke="#292723" />
        </g>
      ),
    }),
    () => ({
      id: 'volts',
      kind: 'band',
      title: 'Switch on the power',
      instruction: 'Set the power supply to 100 V (±8) and hold it there for 6 seconds.',
      why: 'Voltage sets how fast DNA moves. Too high and the gel heats up and bands smear; too low and the run takes forever.',
      label: 'Voltage',
      unit: 'V',
      min: 0,
      max: 150,
      target: 100,
      band: 8,
      seconds: 6,
      start: 0,
      drift: 10,
      control: 'Voltage dial',
    }),
    (ctx) => {
      const v = Math.max(40, ctx.results.volts?.value ?? 100);
      return {
        id: 'run',
        kind: 'timer',
        title: 'Run the gel',
        instruction: 'The blue loading dye moves ahead of the DNA. Stop the run when the dye front reaches the stop line (three quarters of the way).',
        why: 'Stop too early and the bands are squashed together; run too long and small fragments run off the end of the gel.',
        target: 0.75,
        tolerance: 0.04,
        speed: 0.06 * (v / 100),
        max: 1.25,
        unit: 'of the gel',
        startLabel: 'Start the run',
        render: (f: number) => <GelImage ctx={ctx} stained={false} frontFrac={f} />,
      };
    },
    (ctx) => {
      const g = run(ctx);
      return {
        id: 'dist',
        kind: 'read',
        title: 'Measure your band',
        instruction: g.visible ? 'The gel has been stained. Measure how far your sample’s band travelled from the well, in mm.' : 'The gel has been stained, but your lane shows no band. Enter 0.',
        why: 'Distance from the well is the raw measurement. The ladder converts it into a size.',
        art: <GelImage ctx={ctx} stained />,
        truth: g.visible ? g.dist : 0,
        tolerance: 1,
        unit: 'mm',
      };
    },
    (ctx) => {
      const g = run(ctx);
      const d = ctx.results.dist?.value ?? 0;
      const pts = LADDER.map((bp) => [mobility(bp) * g.front, Math.log10(bp)] as [number, number]).filter(([x]) => x <= GEL_MM);
      return {
        id: 'size',
        kind: 'read',
        title: 'Estimate the size',
        instruction: g.visible ? 'This standard curve plots the ladder bands (log scale). Find where your distance meets the line and read off the size in base pairs.' : 'No band to size this time. Enter 0 and try the run again.',
        why: 'Migration distance is roughly linear in the logarithm of fragment size, so a ladder of known sizes gives a calibration (standard) curve. Interpolating on it estimates the unknown.',
        art: g.visible ? (
          <Plot xDomain={[0, GEL_MM]} yDomain={[2.2, 4.2]} width={420} height={280} xLabel="distance (mm)" yLabel="size (bp, log scale)" yTicks={[Math.log10(250), Math.log10(500), 3, Math.log10(2000), Math.log10(5000), 4]} yTickFormat={(v) => String(Math.round(10 ** v))} ariaLabel="Standard curve from the ladder">
            {(s) => (
              <g>
                <path d={pathFrom([[0, A / B], [GEL_MM, (A - GEL_MM / g.front) / B]].map(([x, y]) => [x, y]) as [number, number][], s)} stroke="#858b72" strokeWidth="1.6" fill="none" />
                {pts.map(([x, y], i) => (
                  <circle key={i} cx={s.x(x)} cy={s.y(y)} r="4" fill="#292723" />
                ))}
                <line x1={s.x(d)} x2={s.x(d)} y1={s.pad.t} y2={s.h - s.pad.b} stroke="#74313d" strokeDasharray="5 3" strokeWidth="1.5" />
              </g>
            )}
          </Plot>
        ) : (
          <p className="muted">{g.wrongEnd ? 'The wells were at the positive end, so the DNA ran out of the gel into the buffer.' : 'The run went on so long that your fragment ran off the end of the gel.'}</p>
        ),
        truth: g.visible ? g.bp : 0,
        tolerance: g.visible ? g.bp * 0.08 : 1,
        unit: 'bp',
      };
    },
  ],
  outcome: (ctx) => {
    const g = run(ctx);
    const est = ctx.results.size?.value ?? 0;
    return {
      row: { dist: ctx.results.dist?.value ?? 0, estimate: est, actual: g.bp, error: g.visible && est ? ((est - g.bp) / g.bp) * 100 : 0 },
      headline: g.visible ? (
        <p style={{ margin: 0 }}>
          You estimated <strong>{est} bp</strong>. The fragment’s actual size is <strong>{g.bp} bp</strong> ({(((est - g.bp) / g.bp) * 100).toFixed(0)}% off). Within about 10% is a good result for reading a gel by eye.
        </p>
      ) : (
        <p style={{ margin: 0 }}>{g.wrongEnd ? 'No bands: the DNA ran the wrong way, out of the gel. Remember: “run to red”.' : 'Your fragment ran off the gel. Stop the run at the line next time.'}</p>
      ),
    };
  },
  columns: [
    { key: 'dist', label: 'Distance (mm)', digits: 1 },
    { key: 'estimate', label: 'Your estimate (bp)', digits: 0 },
    { key: 'actual', label: 'Actual (bp)', digits: 0 },
    { key: 'error', label: 'Error (%)', digits: 0 },
  ],
});
