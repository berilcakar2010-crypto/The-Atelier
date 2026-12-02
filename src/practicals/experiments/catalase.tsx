import { Plot, pathFrom, sample } from '../../components/Plot';
import { tempFactor } from '../../sims/EnzymeKinetics';
import { Ruler, type RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

/**
 * Catalase foam tower. Potato catalase breaks down hydrogen peroxide into
 * water and oxygen; the oxygen is trapped as foam. Foam height after a fixed
 * time is used as a proxy for initial rate. The temperature curve is the same
 * idealised one used by the Enzyme Activity Bench (not fitted to potato data).
 */

const CAP_MM = 60; // foam from 5 mL of 3% H2O2 if the reaction ran to completion
const K = Math.log(4) / 30; // at optimum, 75% of capacity after 30 s

export function foamModel(tempC: number, volML: number, mash: number, lostFrac: number, seconds: number) {
  const m = 0.45 + 0.55 * mash;
  return CAP_MM * (volML / 5) * (1 - lostFrac) * (1 - Math.exp(-K * tempFactor(tempC) * m * seconds));
}

function trueFoam(ctx: RunCtx) {
  const r = ctx.results;
  const vol = r.pour?.value ?? 5;
  const frac = r.bath?.aux ?? 1;
  const tEff = ctx.cond * frac + (r.bath?.value ?? ctx.cond) * (1 - frac);
  const lost = Math.min(0.3, 0.12 * Math.max(0, (r.spoon?.aux ?? 0) - 0.5));
  const h = foamModel(tEff, vol, r.mash?.value ?? 1, lost, r.clock?.value ?? 30);
  // A little run-to-run variability, as with real potatoes.
  const seeded = Math.abs(Math.sin((vol + tEff) * 12.9898) * 43758.5453) % 1;
  return { h: Math.max(0, h * (1 + 0.05 * (seeded - 0.5) * 2)), tEff };
}

function Mortar({ progress, p }: { progress: number; p: { x: number; y: number } | null }) {
  const chunks = Math.round(9 * (1 - progress));
  return (
    <g>
      <path d="M40 90 Q160 230 280 90 Z" fill="#ebe2d0" stroke="#292723" strokeWidth="2" />
      <path d="M40 90 Q160 230 280 90 Z" fill="url(#hatch-light)" opacity="0.5" />
      <ellipse cx="160" cy="92" rx="120" ry="12" fill="#f7f2e8" stroke="#292723" strokeWidth="1.6" />
      <ellipse cx="160" cy="128" rx={30 + 50 * progress} ry={8 + 6 * progress} fill="#d8c5a7" stroke="#292723" strokeWidth="0.8" />
      {Array.from({ length: chunks }, (_, i) => (
        <rect key={i} x={120 + (i % 5) * 16} y={112 + Math.floor(i / 5) * 12} width="12" height="10" rx="2" fill="#e8d6a8" stroke="#292723" strokeWidth="0.8" transform={`rotate(${i * 23} ${126 + (i % 5) * 16} ${117})`} />
      ))}
      <g transform={`translate(${p?.x ?? 200} ${(p?.y ?? 100) - 10}) rotate(25)`}>
        <rect x="-9" y="-80" width="18" height="90" rx="9" fill="#c4a47c" stroke="#292723" strokeWidth="1.6" />
        <rect x="-9" y="-80" width="18" height="90" rx="9" fill="url(#hatch-camel)" opacity="0.6" />
      </g>
      <text x="160" y="30" textAnchor="middle" fontSize="13" fontStyle="italic" fill="#292723">
        {progress >= 1 ? 'Smooth purée!' : 'Grind the potato'}
      </text>
    </g>
  );
}

function FoamTube({ h }: { h: number }) {
  const px = 2.2;
  const base = 230;
  return (
    <svg viewBox="0 0 200 260" width="100%" style={{ maxWidth: 260 }} aria-label="Test tube with foam beside a ruler">
      <path d={`M70 20 V${base + 10} a20 20 0 0 0 40 0 V20`} fill="#f7f2e8" stroke="#292723" strokeWidth="1.6" />
      <rect x="70" y={base} width="40" height="22" fill="rgba(133,139,114,0.45)" />
      <rect x="70" y={base - h * px} width="40" height={h * px} fill="#fbf8f1" />
      <rect x="70" y={base - h * px} width="40" height={h * px} fill="url(#stipple)" opacity="0.7" />
      <path d={`M70 ${base - h * px} q10 -6 20 0 t20 0`} fill="#fbf8f1" stroke="#292723" strokeWidth="0.8" />
      <line x1="60" x2="122" y1={base} y2={base} stroke="#74313d" strokeDasharray="3 2" />
      <Ruler x={122} y={base} mm={90} px={px} />
      <text x="20" y={base + 4} fontSize="9" fill="#74313d" fontStyle="italic">
        liquid
      </text>
      <text x="20" y={base + 14} fontSize="9" fill="#74313d" fontStyle="italic">
        surface
      </text>
    </svg>
  );
}

export const CatalaseFoam = makePractical({
  id: 'catalase-foam',
  recordTitle: 'Catalase foam tower: temperature and enzyme activity',
  conditionLabel: 'Water-bath temperature',
  conditions: [0, 20, 37, 50, 70].map((t) => ({ value: t, label: `${t} °C` })),
  summaryKey: 'foam',
  predict: {
    question: 'At which temperature will the foam tower be tallest?',
    options: ['0 °C', 'around 37 °C', '70 °C'],
    answer: 1,
    explain: 'Warmth speeds up collisions between enzyme and substrate until about body temperature; beyond that the active site loses its shape (denaturation) and activity collapses.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Potatoes contain <strong>catalase</strong>, an enzyme that splits hydrogen peroxide: 2 H₂O₂ → 2 H₂O + O₂. The oxygen bubbles are trapped as foam, so a taller foam column after 30 seconds means a faster reaction. Pick a temperature, run the experiment, then come back for the others and watch the pattern appear.
    </p>
  ),
  steps: [
    () => ({
      id: 'safety',
      kind: 'choice',
      title: 'Get ready',
      instruction: 'Before you touch the hydrogen peroxide, what do you put on?',
      why: 'Even 3% hydrogen peroxide irritates eyes. Goggles are the minimum for any splash risk.',
      options: [
        { text: '🥽 Safety goggles', score: 1, why: 'Correct. Goggles protect your eyes from splashes.' },
        { text: '🧤 Oven gloves', score: 0.2, why: 'Oven gloves are for hot objects and make handling glassware clumsy. Goggles are what you need.' },
        { text: 'Nothing, it’s only 3%', score: 0, why: 'Dilute peroxide still stings eyes. Always wear goggles.' },
      ],
    }),
    () => ({
      id: 'pour',
      kind: 'pour',
      title: 'Measure the substrate',
      instruction: 'Pour exactly 5.0 mL of 3% hydrogen peroxide into the graduated cylinder.',
      why: 'Substrate amount sets how much oxygen can be made in total. If each tube gets a different volume, temperature is no longer the only thing you changed.',
      vessel: 'cylinder',
      max: 10,
      target: 5,
      tolerance: 0.3,
      unit: 'mL',
      rate: 2.4,
      liquid: 'rgba(150,180,190,0.5)',
      label: 'H₂O₂ 3%',
    }),
    (ctx) => ({
      id: 'bath',
      kind: 'band',
      title: 'Bring it to temperature',
      instruction: `Hold the water bath at ${ctx.cond} °C (±2) for 7 seconds while the peroxide warms or cools.`,
      why: 'Temperature is the independent variable, so it must actually be the value you claim. Molecules move faster when warmer, but above the optimum the enzyme’s shape starts to unfold (denature).',
      label: 'Bath',
      unit: '°C',
      min: -5,
      max: 85,
      target: ctx.cond,
      band: 2,
      seconds: 7,
      start: 20,
      drift: 3.5,
      control: 'Heater ←cold · hot→',
    }),
    () => ({
      id: 'mash',
      kind: 'scrub',
      title: 'Release the enzyme',
      instruction: 'Grind 1 g of potato in the mortar. Rub side to side as fast as you can: 14 strokes in 7 seconds.',
      why: 'Catalase is inside the potato cells. Grinding breaks cell walls and membranes so more enzyme meets the substrate. Poor grinding means less enzyme and a slower reaction.',
      strokes: 14,
      seconds: 7,
      width: 320,
      height: 200,
      art: (progress, p) => <Mortar progress={progress} p={p} />,
    }),
    () => ({
      id: 'spoon',
      kind: 'drag',
      title: 'Add the potato',
      instruction: 'Drag the spoonful of purée into the mouth of the test tube.',
      why: 'Purée spilled on the rim never reaches the peroxide, which is like using less enzyme.',
      width: 320,
      height: 220,
      start: { x: 70, y: 170 },
      targets: [{ x: 230, y: 52, r: 10 }],
      scene: (
        <g>
          <rect x="170" y="150" width="120" height="14" fill="#c4a47c" stroke="#292723" />
          <path d="M215 40 V180 a15 15 0 0 0 30 0 V40" fill="#f7f2e8" stroke="#292723" strokeWidth="1.6" />
          <rect x="215" y="150" width="30" height="40" fill="rgba(150,180,190,0.5)" />
        </g>
      ),
      item: (
        <g>
          <ellipse cx="0" cy="0" rx="14" ry="8" fill="#d8c5a7" stroke="#292723" strokeWidth="1.4" />
          <ellipse cx="0" cy="-2" rx="9" ry="5" fill="#e8d6a8" />
          <path d="M-14 2 L-60 22" stroke="#292723" strokeWidth="4" strokeLinecap="round" />
        </g>
      ),
    }),
    () => ({
      id: 'clock',
      kind: 'timer',
      title: 'Time the reaction',
      instruction: 'Start the clock as the purée drops in, and stop it at exactly 30 seconds.',
      why: 'Comparing foam heights is only fair at the same reaction time. A tube measured at 35 s gets extra foam that has nothing to do with temperature.',
      target: 30,
      tolerance: 1.5,
      speed: 3,
      max: 60,
      unit: 'seconds',
      startLabel: 'Drop in and start the clock',
    }),
    (ctx) => {
      const { h } = trueFoam(ctx);
      return {
        id: 'read',
        kind: 'read',
        title: 'Measure the foam',
        instruction: 'Read the height of the foam above the liquid surface, in millimetres (1 small division = 1 mm).',
        why: 'Your measurement, not the “true” value, is what goes in your data table. Reading to the nearest millimetre is the precision this ruler allows.',
        art: <FoamTube h={h} />,
        truth: h,
        tolerance: 1.5,
        unit: 'mm',
      };
    },
  ],
  outcome: (ctx) => {
    const { tEff } = trueFoam(ctx);
    const read = ctx.results.read?.value ?? 0;
    return {
      row: { foam: read, temp: tEff, time: ctx.results.clock?.value ?? 30, vol: ctx.results.pour?.value ?? 5 },
      headline: (
        <p style={{ margin: 0 }}>
          At about <strong>{tEff.toFixed(0)} °C</strong> you measured <strong>{read} mm</strong> of foam after {(ctx.results.clock?.value ?? 30).toFixed(1)} s. {tEff >= 60 ? 'Little or no foam: the enzyme has denatured.' : tEff <= 8 ? 'Very little foam: at low temperature molecules collide less often and with less energy.' : 'Run the other temperatures to see where activity peaks.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'foam', label: 'Foam (mm)', digits: 0 },
    { key: 'temp', label: 'Actual temp (°C)', digits: 1 },
    { key: 'time', label: 'Time (s)', digits: 1 },
    { key: 'vol', label: 'H₂O₂ (mL)', digits: 2 },
  ],
  chart: (runs: RunRecord[]) => {
    const conds = new Set(runs.map((r) => r.cond));
    return (
      <Plot xDomain={[-5, 80]} yDomain={[0, 60]} width={560} height={280} xLabel="temperature (°C)" yLabel="foam height (mm)" ariaLabel="Foam height against temperature">
        {(s) => (
          <g>
            {conds.size >= 3 && <path d={pathFrom(sample((t) => foamModel(t, 5, 1, 0, 30), -5, 80, 120), s)} fill="none" stroke="#858b72" strokeDasharray="6 4" strokeWidth="1.6" />}
            {runs.map((r, i) => (
              <circle key={i} cx={s.x(Number(r.row.temp))} cy={s.y(Number(r.row.foam))} r="5" fill="#74313d" stroke="#292723" />
            ))}
          </g>
        )}
      </Plot>
    );
  },
  analysis: (runs) => {
    const conds = new Set(runs.map((r) => r.cond));
    if (conds.size < 3) return <p className="muted">Run at least three temperatures to see the pattern. The dashed idealised model curve appears then.</p>;
    const best = runs.reduce((a, b) => (Number(b.row.foam) > Number(a.row.foam) ? b : a));
    return (
      <p>
        Highest foam so far at <strong>{best.condLabel}</strong>. The dashed line is the app’s idealised model (perfect technique), not real potato data. Points below it usually trace back to technique: less peroxide, poor grinding, or timing. Some scatter is part of every real data set.
      </p>
    );
  },
});
