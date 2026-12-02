/**
 * Botany practicals: leaf-pigment chromatography, a bubble potometer,
 * stomatal peels, a gibberellin germination assay and a dichotomous key.
 */
import { ScopeField, HRuler, rng, gauss, noisyCount, scatter, condChart, range, INK, WINE, CAMEL, PAPER, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Paper chromatography of leaf pigments                            */
/* ================================================================== */

export const SOLVENTS = [
  { label: 'Petroleum ether : acetone (9:1)', rf: [0.95, 0.71, 0.53, 0.42] },
  { label: 'Acetone only', rf: [0.98, 0.96, 0.93, 0.9] },
  { label: 'Water', rf: [0, 0, 0.02, 0.03] },
];
export const PIGMENTS = [
  { name: 'β-carotene', color: '#e3b23c' },
  { name: 'xanthophyll', color: '#d6c64a' },
  { name: 'chlorophyll a', color: '#3f7a4a' },
  { name: 'chlorophyll b', color: '#8aa84f' },
];
const STRIP = 8; // cm the solvent front reaches at the right time

function Strip({ front, rf, spread, origin = 1.5, washed }: { front: number; rf: number[]; spread: number; origin?: number; washed?: boolean }) {
  const px = 22;
  const y = (cm: number) => 230 - cm * px;
  return (
    <svg viewBox="0 0 200 260" width="100%" style={{ maxWidth: 230 }} aria-label="Chromatography strip">
      <rect x="70" y="10" width="50" height="230" fill="#fbf8f1" stroke={INK} strokeWidth="1.3" />
      <rect x="71" y={y(origin + front)} width="48" height={front * px} fill="rgba(216,197,167,0.35)" />
      <line x1="70" x2="120" y1={y(origin)} y2={y(origin)} stroke="#555" strokeWidth="0.8" />
      {!washed &&
        PIGMENTS.map((p, i) => (
          <ellipse key={p.name} cx="95" cy={y(origin + rf[i] * front)} rx="16" ry={3 + spread} fill={p.color} opacity="0.85" />
        ))}
      {washed && <rect x="71" y={y(0.6)} width="48" height="12" fill="#6f8a4a" opacity="0.5" />}
      <line x1="66" x2="124" y1={y(origin + front)} y2={y(origin + front)} stroke={WINE} strokeDasharray="3 2" />
      <g transform={`translate(128 ${y(0)})`}>
        <rect x="0" y={-10.5 * px} width="22" height={10.5 * px} fill="#efe5cf" stroke={INK} />
        {range(106).map((i) => (
          <line key={i} x1="0" x2={i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4} y1={-(i * px) / 10} y2={-(i * px) / 10} stroke={INK} strokeWidth={i % 10 === 0 ? 0.9 : 0.4} />
        ))}
        {range(11).map((i) => (
          <text key={i} x="12" y={-i * px + 3} fontSize="7" fill={INK}>
            {i}
          </text>
        ))}
      </g>
      <text x="30" y={y(origin) + 3} fontSize="7" fill={INK} fontStyle="italic">
        origin
      </text>
    </svg>
  );
}

export const LeafChromatography = makePractical({
  id: 'leaf-chromatography',
  recordTitle: 'Paper chromatography of photosynthetic pigments',
  conditionLabel: 'Solvent',
  conditions: SOLVENTS.map((s, i) => ({ value: i, label: s.label })),
  summaryKey: 'rf',
  intro: (
    <p style={{ margin: 0 }}>
      Leaves hold several pigments. A solvent climbing a paper strip carries each one at a different speed, depending on how soluble it is in the solvent and how strongly it sticks to the paper. Rf = distance moved by the pigment ÷ distance moved by the solvent front.
    </p>
  ),
  steps: [
    () => ({
      id: 'grind',
      kind: 'scrub',
      title: 'Extract the pigments',
      instruction: 'Grind spinach leaf with a little sand and acetone: 10 strokes in 6 seconds.',
      why: 'Grinding breaks cell walls and chloroplast membranes; the pigments dissolve in the organic solvent. A weak extract gives faint bands.',
      strokes: 10,
      seconds: 6,
      width: 320,
      height: 180,
      art: (progress, p) => (
        <g>
          <path d="M50 70 Q160 200 270 70 Z" fill="#ebe2d0" stroke={INK} strokeWidth="2" />
          <ellipse cx="160" cy="72" rx="110" ry="10" fill={PAPER} stroke={INK} />
          <ellipse cx="160" cy="110" rx={40 + 40 * progress} ry={8 + 5 * progress} fill={`rgba(63,122,74,${0.25 + 0.6 * progress})`} />
          <rect x={(p?.x ?? 200) - 8} y={(p?.y ?? 90) - 70} width="16" height="80" rx="8" fill={CAMEL} stroke={INK} transform={`rotate(20 ${p?.x ?? 200} ${p?.y ?? 90})`} />
        </g>
      ),
    }),
    () => ({
      id: 'pencil',
      kind: 'choice',
      title: 'Draw the origin line',
      instruction: 'Draw a line 1.5 cm from the bottom of the strip. What with?',
      why: 'Ink is itself a mixture of dyes that would dissolve and run with the solvent. Graphite does not move.',
      options: [
        { text: 'A soft pencil', score: 1, why: 'Correct: graphite is insoluble and stays put.' },
        { text: 'A ballpoint pen', score: 0.1, why: 'The ink will separate into its own coloured bands and confuse your results.' },
      ],
    }),
    () => ({
      id: 'spot',
      kind: 'drag',
      title: 'Spot the extract',
      instruction: 'Drag the capillary tube to the middle of the origin line and let go: a small, concentrated spot.',
      why: 'A small spot gives sharp, separate bands. A big or off-line spot gives smeared, overlapping bands and errors in distance.',
      width: 300,
      height: 240,
      start: { x: 60, y: 50 },
      targets: [{ x: 160, y: 190, r: 6 }],
      showTarget: false,
      scene: (
        <g>
          <rect x="130" y="20" width="60" height="210" fill="#fbf8f1" stroke={INK} />
          <line x1="130" x2="190" y1="190" y2="190" stroke="#555" strokeWidth="1" />
        </g>
      ),
      item: (
        <g>
          <rect x="-2" y="-50" width="4" height="50" fill="#dfe8e0" stroke={INK} strokeWidth="0.8" />
          <circle r="3" fill="#3f7a4a" />
        </g>
      ),
    }),
    () => ({
      id: 'solvent',
      kind: 'pour',
      vessel: 'beaker',
      title: 'Add the solvent',
      instruction: 'Pour solvent into the tank to a depth of 1 cm (10 mL). It must stay below the origin line at 1.5 cm.',
      why: 'If the solvent is above the origin, the pigments dissolve straight into the tank instead of climbing the paper.',
      max: 50,
      target: 10,
      tolerance: 2,
      unit: 'mL',
      rate: 6,
      liquid: 'rgba(216,197,167,0.5)',
      label: 'solvent',
    }),
    (ctx) => {
      const washed = num(ctx, 'solvent', 10) > 15;
      const sv = SOLVENTS[ctx.cond];
      const spread = Math.min(4, (ctx.results.spot?.aux ?? 0) * 1.5) + ((ctx.results.grind?.value ?? 1) < 0.6 ? 1 : 0);
      return {
        id: 'run',
        kind: 'timer',
        title: 'Develop the chromatogram',
        instruction: `Lid on. Stop the run when the solvent front reaches about ${STRIP} cm above the origin, before it hits the top.`,
        why: 'A longer run separates the bands more, but if the front runs off the paper you can no longer measure its distance.',
        target: STRIP,
        tolerance: 0.6,
        speed: 0.6,
        max: 10.4,
        unit: 'cm',
        startLabel: 'Strip into the tank',
        render: (v) => <Strip front={v} rf={sv.rf} spread={spread} washed={washed} />,
      };
    },
    (ctx) => {
      const front = Math.min(10.4, num(ctx, 'run', STRIP));
      const washed = num(ctx, 'solvent', 10) > 15;
      const sv = SOLVENTS[ctx.cond];
      const rr = rng(ctx.seed);
      const rf = sv.rf.map((x) => Math.max(0, Math.min(1, x + 0.015 * gauss(rr))));
      const dA = washed ? 0 : rf[2] * front;
      return {
        id: 'dist',
        kind: 'read',
        title: 'Measure chlorophyll a',
        instruction: 'Measure from the origin line to the centre of the blue-green chlorophyll a band (the third band from the top), to 0.1 cm. Enter 0 if there is no band.',
        why: 'Measure to the centre of each band, and to the solvent front marked with a pencil as soon as the strip comes out (it evaporates fast).',
        art: <Strip front={front} rf={rf} spread={0} washed={washed} />,
        truth: dA,
        tolerance: 0.15,
        unit: 'cm',
      };
    },
    (ctx) => {
      const front = Math.min(10.4, num(ctx, 'run', STRIP));
      const d = num(ctx, 'dist', 0);
      return {
        id: 'rf',
        kind: 'read',
        title: 'Calculate Rf',
        instruction: `Chlorophyll a moved ${d.toFixed(1)} cm; the solvent front moved ${front.toFixed(1)} cm.`,
        why: 'Rf is a ratio, so it does not depend on how long you ran the strip, only on the pigment, the solvent and the paper. That is what makes it useful for identification.',
        art: <div className="pk-formula">Rf = {d.toFixed(1)} / {front.toFixed(1)} = ?</div>,
        truth: d / front,
        tolerance: 0.015,
        unit: '',
      };
    },
  ],
  outcome: (ctx) => {
    const rf = num(ctx, 'rf', 0);
    const washed = num(ctx, 'solvent', 10) > 15;
    return {
      row: { rf, front: num(ctx, 'run', STRIP) },
      headline: (
        <p style={{ margin: 0 }}>
          {washed ? 'The solvent covered the origin and the pigments washed into the tank. ' : ''}With {ctx.condLabel}, chlorophyll a has <strong>Rf = {rf.toFixed(2)}</strong>.{' '}
          {ctx.cond === 0 ? 'Four clear bands: carotene (most soluble, top), xanthophyll, chlorophyll a, chlorophyll b.' : ctx.cond === 1 ? 'Acetone is too polar a solvent for these pigments: they all run near the front and barely separate.' : 'The pigments are non-polar and do not dissolve in water: they stay at the origin.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'rf', label: 'Rf chlorophyll a', digits: 2 },
    { key: 'front', label: 'Solvent front (cm)', digits: 1 },
  ],
});

/* ================================================================== */
/* 2. Bubble potometer                                                 */
/* ================================================================== */

export const POTOMETER = [
  { label: 'Still air', rate: 4 },
  { label: 'Fan', rate: 11 },
  { label: 'Bright lamp', rate: 8 },
  { label: 'Plastic bag (humid)', rate: 1.5 },
];
const CAP_R = 0.5; // mm, capillary radius

function Capillary({ mm }: { mm: number }) {
  const px = 3;
  return (
    <svg viewBox="0 0 340 120" width="100%" style={{ maxWidth: 380 }} aria-label="Potometer capillary with an air bubble">
      <path d="M320 46 v-30 h-10" fill="none" stroke={INK} strokeWidth="1.2" />
      <path d="M310 16 l-8 -4 m8 4 l-6 8" stroke="#5c7a44" strokeWidth="3" fill="none" />
      <rect x="14" y="46" width="306" height="10" fill="rgba(133,139,114,0.3)" stroke={INK} />
      <rect x={20 + Math.min(90, mm) * px} y="47" width="14" height="8" rx="4" fill="#fbfbf7" stroke={INK} strokeWidth="0.7" />
      <HRuler x={20} y={62} mm={90} px={px} />
      <text x="170" y="108" textAnchor="middle" fontSize="8" fill={INK} fontStyle="italic">
        read the left edge of the bubble · scale in cm (1 cm = 10 mm) · shoot on the right
      </text>
    </svg>
  );
}

export const Potometer = makePractical({
  id: 'potometer',
  recordTitle: 'Potometer: environmental conditions and transpiration rate',
  conditionLabel: 'Condition',
  conditions: POTOMETER.map((p, i) => ({ value: i, label: p.label })),
  summaryKey: 'rate',
  predict: {
    question: 'Which condition will make the bubble move fastest?',
    options: ['Fan', 'Plastic bag', 'Still air'],
    answer: 0,
    explain: 'Moving air sweeps away the humid layer around the leaf, keeping the water-potential gradient from leaf to air steep. A bag traps humid air, so transpiration nearly stops.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      A potometer measures water uptake by a leafy shoot, which is almost equal to water lost by transpiration. As the shoot draws water, an air bubble moves along a capillary. Rate = volume ÷ time, where volume = πr² × distance.
    </p>
  ),
  steps: [
    () => ({
      id: 'cut',
      kind: 'choice',
      title: 'Cut the shoot',
      instruction: 'How do you cut the shoot and fit it into the potometer?',
      why: 'If air enters the cut xylem vessels it breaks the continuous water column (an air lock), and the shoot draws far less water.',
      options: [
        { text: 'Cut it under water, at a slant, and fit it under water', score: 1, why: 'Right: no air enters the xylem.' },
        { text: 'Cut it on the bench, then push it in', score: 0.2, why: 'Air enters the xylem. Expect a very slow bubble.' },
      ],
    }),
    () => ({
      id: 'seal',
      kind: 'scrub',
      title: 'Seal the joints',
      instruction: 'Smear petroleum jelly around the rubber joint: 6 strokes in 5 seconds.',
      why: 'A leaky joint lets water in or out of the system that did not pass through the shoot, so the bubble no longer measures uptake.',
      strokes: 6,
      seconds: 5,
      width: 300,
      height: 140,
      art: (progress, p) => (
        <g>
          <rect x="60" y="55" width="180" height="30" rx="8" fill="#c8b48e" stroke={INK} />
          <rect x="60" y="55" width={180 * progress} height="30" rx="8" fill="rgba(255,250,230,0.8)" />
          <circle cx={p?.x ?? 150} cy={p?.y ?? 50} r="8" fill={CAMEL} stroke={INK} />
        </g>
      ),
    }),
    (ctx) => ({
      id: 'clock',
      kind: 'timer',
      title: 'Time the bubble',
      instruction: 'The bubble is at zero. Time-lapse: stop the clock at 5 minutes.',
      why: 'The shoot should first settle for a few minutes in the new conditions, then every condition is timed for the same 5 minutes.',
      target: 5,
      tolerance: 0.25,
      speed: 0.5,
      max: 10,
      unit: 'minutes',
      startLabel: 'Start',
      render: (v) => (
        <div style={{ textAlign: 'center' }}>
          <Capillary mm={bubble(ctx, v)} />
          <div className="pk-readout">{v.toFixed(2)} min</div>
        </div>
      ),
    }),
    (ctx) => {
      const d = bubble(ctx, num(ctx, 'clock', 5));
      return {
        id: 'dist',
        kind: 'read',
        title: 'Read the distance',
        instruction: 'How far did the left edge of the bubble move from zero? (in mm)',
        why: 'Read the same edge of the bubble every time, at eye level.',
        art: <Capillary mm={d} />,
        truth: d,
        tolerance: 1,
        unit: 'mm',
      };
    },
    (ctx) => {
      const d = num(ctx, 'dist', 0);
      const t = num(ctx, 'clock', 5);
      return {
        id: 'rate',
        kind: 'read',
        title: 'Rate of water uptake',
        instruction: `Capillary radius ${CAP_R} mm. The bubble moved ${d} mm in ${t.toFixed(2)} min. Rate in mm³ per minute?`,
        why: 'The bubble measures length; the volume of water is a cylinder of that length: V = πr²d.',
        art: <div className="pk-formula">rate = π × {CAP_R}² × {d} ÷ {t.toFixed(2)} = ?</div>,
        truth: (Math.PI * CAP_R ** 2 * d) / t,
        tolerance: 0.1,
        unit: 'mm³/min',
      };
    },
  ],
  outcome: (ctx) => {
    const rate = num(ctx, 'rate', 0);
    return {
      row: { rate, dist: num(ctx, 'dist', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: water uptake <strong>{rate.toFixed(2)} mm³/min</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'rate', label: 'Rate (mm³/min)', digits: 2 },
    { key: 'dist', label: 'Distance (mm)', digits: 0 },
  ],
});

function bubble(ctx: RunCtx, minutes: number) {
  const base = POTOMETER[ctx.cond].rate;
  const lock = (ctx.results.cut?.value ?? 0) === 0 ? 1 : 0.25;
  const leak = 0.6 + 0.4 * (ctx.results.seal?.value ?? 1);
  const r = rng(ctx.seed);
  return Math.max(0, base * lock * leak * minutes * (1 + 0.06 * gauss(r)));
}

/* ================================================================== */
/* 3. Stomatal peel                                                    */
/* ================================================================== */

export const STOMATA = [
  { label: 'Upper surface, sun leaf', perField: 4 },
  { label: 'Lower surface, sun leaf', perField: 22 },
  { label: 'Lower surface, shade leaf', perField: 13 },
];
const FIELD_MM2 = 0.15;

function Stoma() {
  return (
    <g>
      <ellipse rx="6.5" ry="9" fill="#cfe0b8" stroke={INK} strokeWidth="0.8" />
      <path d="M0 -7 Q2.6 0 0 7 Q-2.6 0 0 -7" fill="#3c4a2e" />
      <circle cx="-3.6" cy="-3" r="0.9" fill="#4f7a3a" />
      <circle cx="3.6" cy="2" r="0.9" fill="#4f7a3a" />
    </g>
  );
}

function Epidermis({ seed }: { seed: number }) {
  const r = rng(seed);
  return (
    <g>
      {range(42).map((i) => {
        const x = 20 + (i % 7) * 46 + (r() - 0.5) * 8;
        const y = 22 + Math.floor(i / 7) * 42 + (r() - 0.5) * 8;
        return <path key={i} d={`M${x - 22} ${y} q8 -20 22 -18 q16 -4 22 16 q-6 22 -22 20 q-18 4 -22 -18`} fill="none" stroke="#9aa486" strokeWidth="0.9" />;
      })}
    </g>
  );
}

export const StomatalPeel = makePractical({
  id: 'stomatal-peel',
  recordTitle: 'Stomatal density on different leaf surfaces',
  conditionLabel: 'Leaf sample',
  conditions: STOMATA.map((s, i) => ({ value: i, label: s.label })),
  summaryKey: 'density',
  intro: (
    <p style={{ margin: 0 }}>
      Paint clear nail varnish on a leaf, peel off the imprint and count stomata under the microscope. Stomatal density = stomata ÷ field area. Compare surfaces and leaves grown in sun and shade.
    </p>
  ),
  steps: [
    () => ({
      id: 'paint',
      kind: 'scrub',
      title: 'Paint the leaf',
      instruction: 'Brush a thin, even layer of clear varnish on a 1 cm² patch: 6 strokes in 5 seconds.',
      why: 'A thin, even layer copies every guard cell. Thick blobs dry unevenly and hide stomata.',
      strokes: 6,
      seconds: 5,
      width: 300,
      height: 160,
      art: (progress, p) => (
        <g>
          <path d="M20 80 Q150 -10 280 80 Q150 170 20 80" fill="#7c9a55" stroke={INK} strokeWidth="1.4" />
          <rect x="120" y="60" width="60" height="40" fill={`rgba(255,255,255,${0.15 + 0.45 * progress})`} stroke={INK} strokeDasharray="3 2" />
          <rect x={(p?.x ?? 150) - 4} y={(p?.y ?? 80) - 40} width="8" height="40" fill={CAMEL} stroke={INK} />
        </g>
      ),
    }),
    () => ({
      id: 'dry',
      kind: 'timer',
      title: 'Let it dry',
      instruction: 'Stop the clock at 5 minutes. Peel too early and the film tears; much later and it cracks.',
      why: 'The varnish must set fully to hold the shape of the epidermis.',
      target: 5,
      tolerance: 0.7,
      speed: 1,
      max: 12,
      unit: 'minutes',
      startLabel: 'Start drying',
    }),
    (ctx) => {
      const f = 15 + rng(ctx.seed + 3)() * 70;
      return {
        id: 'focus',
        kind: 'tune',
        hideValue: true,
        title: 'Focus at ×400',
        instruction: 'Tape the peel to a slide and focus until the guard cells are sharp.',
        why: 'Guard cells are small and the film is thin: only fine focus at high power shows them clearly.',
        min: 0,
        max: 100,
        step: 0.5,
        start: 0,
        unit: '',
        control: 'Fine focus',
        truth: f,
        tolerance: 4,
        describe: (v) => (Math.abs(v - f) < 4 ? 'Sharp!' : 'Not quite sharp.'),
        art: (v) => (
          <ScopeField id="peel-focus" blur={Math.abs(v - f) / 4} label="Leaf peel under the microscope">
            <Epidermis seed={ctx.seed} />
            {[[100, 120], [180, 160], [140, 200]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <Stoma />
              </g>
            ))}
          </ScopeField>
        ),
      };
    },
    (ctx) => {
      const r = rng(ctx.seed);
      const k = noisyCount(r, STOMATA[ctx.cond].perField);
      const pts = scatter(r, k, 300, 260, 22);
      const tear = num(ctx, 'dry', 5) < 3.5;
      return {
        id: 'count',
        kind: 'tap',
        title: 'Count the stomata',
        instruction: `Tap every stoma (a pair of bean-shaped guard cells around a pore). Field area = ${FIELD_MM2} mm².${tear ? ' The peel tore at one edge: count only what you see.' : ''}`,
        why: 'Count only stomata wholly inside the field, plus those cut by the top and left edges, so none are counted twice across fields.',
        width: 300,
        height: 260,
        targetName: 'stomata',
        blur: (ctx.results.focus?.score ?? 1) < 0.6 ? 1.6 : 0,
        background: (
          <g>
            <rect width="300" height="260" fill="#f6f3e6" />
            <Epidermis seed={ctx.seed} />
            {tear && <path d="M240 0 L300 0 L300 260 L270 260 Q250 200 262 120 Q246 60 240 0" fill="#e8e1cd" />}
          </g>
        ),
        items: pts.filter((p) => !tear || p.x < 245).map((p) => ({ x: p.x, y: p.y, r: 9, fill: 'transparent', isTarget: true, art: <Stoma /> })),
      };
    },
    (ctx) => {
      const k = num(ctx, 'count', 0);
      return {
        id: 'density',
        kind: 'read',
        title: 'Stomatal density',
        instruction: `${k} stomata in ${FIELD_MM2} mm². Density per mm²?`,
        why: 'Dividing by field area turns a count into a density you can compare between microscopes and magnifications.',
        art: <div className="pk-formula">density = {k} ÷ {FIELD_MM2} = ?</div>,
        truth: k / FIELD_MM2,
        tolerance: 1,
        unit: 'per mm²',
      };
    },
  ],
  outcome: (ctx) => {
    const d = num(ctx, 'density', 0);
    return {
      row: { density: d, count: num(ctx, 'count', 0) },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel}: <strong>{d.toFixed(0)} stomata per mm²</strong>. {ctx.cond === 0 ? 'Few on the upper surface, which faces the sun and would lose most water.' : ctx.cond === 2 ? 'Shade leaves make fewer stomata: less light means less demand for CO₂.' : ''}
        </p>
      ),
    };
  },
  columns: [
    { key: 'density', label: 'Density (per mm²)', digits: 0 },
    { key: 'count', label: 'Count', digits: 0 },
  ],
});

/* ================================================================== */
/* 4. Gibberellin germination assay                                    */
/* ================================================================== */

/** Germination fraction after 5 days and shoot length against gibberellic acid (µM). */
export const gaGerm = (c: number) => 0.3 + 0.6 * (c / (c + 2));
export const gaShoot = (c: number) => 8 + 22 * (c / (c + 8));
const GA = [0, 1, 10, 100];

function Seedlings({ day, germ, shoot, seed }: { day: number; germ: number; shoot: number; seed: number }) {
  const r = rng(seed);
  const pts = range(20).map((i) => ({ x: 40 + (i % 5) * 55 + (r() - 0.5) * 8, y: 50 + Math.floor(i / 5) * 55 + (r() - 0.5) * 8, on: r() < germ, d: 1.5 + r() * 2 }));
  return (
    <svg viewBox="0 0 320 280" width="100%" style={{ maxWidth: 320 }} aria-label="Petri dish of seeds">
      <circle cx="160" cy="140" r="136" fill="#f4efe0" stroke={INK} strokeWidth="2" />
      {pts.map((p, i) => {
        const g = p.on && day > p.d ? Math.min(1, (day - p.d) / 3) : 0;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <ellipse rx="6" ry="4" fill="#b88e5c" stroke={INK} strokeWidth="0.7" />
            {g > 0 && <path d={`M3 2 q6 ${8 * g} ${2} ${14 * g}`} stroke="#f2ead2" strokeWidth="2" fill="none" />}
            {g > 0.5 && <path d={`M-2 -2 q-3 ${-shoot * 0.4 * g} ${4} ${-shoot * 0.7 * g}`} stroke="#6f8a4a" strokeWidth="2" fill="none" />}
          </g>
        );
      })}
    </svg>
  );
}

export const GibberellinAssay = makePractical({
  id: 'gibberellin-assay',
  recordTitle: 'Gibberellic acid and seed germination',
  conditionLabel: 'Gibberellic acid',
  conditions: GA.map((c, i) => ({ value: i, label: `${c} µM` })),
  summaryKey: 'germ',
  intro: (
    <p style={{ margin: 0 }}>
      Gibberellins break seed dormancy: they switch on the genes for amylase in the aleurone layer, which mobilises the starch store. Soak seeds on filter paper with different concentrations of gibberellic acid (GA₃) and count germination after 5 days.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'pour',
      kind: 'pour',
      vessel: 'tray',
      title: 'Wet the filter paper',
      instruction: `Pour 5 mL of ${ctx.condLabel} GA₃ solution onto the filter paper in the dish.`,
      why: 'All dishes get the same volume, so only the concentration differs. Too much liquid drowns the seeds (no oxygen); too little and they dry out.',
      max: 10,
      target: 5,
      tolerance: 0.6,
      unit: 'mL',
      rate: 2.5,
      liquid: 'rgba(196,164,124,0.4)',
      label: 'GA₃',
    }),
    () => ({
      id: 'label',
      kind: 'choice',
      title: 'Label and randomise',
      instruction: 'Where do the four dishes go in the incubator?',
      why: 'Incubators are warmer near the heater and brighter near the door. Randomising positions stops location being confounded with concentration.',
      options: [
        { text: 'Labelled, in random positions', score: 1, why: 'Good design: any position effect is spread across treatments by chance.' },
        { text: 'In a row, 0 µM nearest the door', score: 0.4, why: 'Now concentration and position change together. Any difference could be due to either.' },
      ],
    }),
    () => ({
      id: 'temp',
      kind: 'band',
      title: 'Incubate',
      instruction: 'Hold the incubator at 25 °C (time-lapse, 8 s).',
      why: 'Germination enzymes are temperature sensitive. Temperature is a controlled variable.',
      label: 'Incubator',
      unit: '°C',
      min: 10,
      max: 40,
      target: 25,
      band: 2,
      seconds: 8,
      start: 18,
      drift: 1.5,
      control: 'Thermostat',
    }),
    (ctx) => {
      const c = GA[ctx.cond];
      const germ = Math.min(0.98, gaGerm(c) * (0.7 + 0.3 * (ctx.results.temp?.aux ?? 1)) * (Math.abs(num(ctx, 'pour', 5) - 5) > 2 ? 0.7 : 1));
      return {
        id: 'days',
        kind: 'timer',
        title: 'Five days later',
        instruction: 'Time-lapse: stop the clock on day 5.',
        why: 'A fixed counting day makes the germination percentages comparable.',
        target: 5,
        tolerance: 0.25,
        speed: 0.7,
        max: 10,
        unit: 'days',
        startLabel: 'Start',
        render: (v) => (
          <div style={{ textAlign: 'center' }}>
            <Seedlings day={v} germ={germ} shoot={gaShoot(c)} seed={ctx.seed} />
            <div className="pk-readout">day {v.toFixed(1)}</div>
          </div>
        ),
      };
    },
    (ctx) => {
      const c = GA[ctx.cond];
      const germ = Math.min(0.98, gaGerm(c) * (0.7 + 0.3 * (ctx.results.temp?.aux ?? 1)) * (Math.abs(num(ctx, 'pour', 5) - 5) > 2 ? 0.7 : 1));
      const r = rng(ctx.seed);
      const day = num(ctx, 'days', 5);
      const pts = range(20).map((i) => ({ x: 40 + (i % 5) * 55 + (r() - 0.5) * 8, y: 50 + Math.floor(i / 5) * 55 + (r() - 0.5) * 8, on: r() < germ, d: 1.5 + r() * 2 }));
      return {
        id: 'count',
        kind: 'tap',
        title: 'Count germinated seeds',
        instruction: 'Tap every seed whose white radicle (root) has broken through the seed coat.',
        why: 'Germination is defined by radicle emergence. Agree the definition before counting so every dish is scored the same way.',
        width: 320,
        height: 280,
        targetName: 'germinated seeds',
        background: <Seedlings day={day} germ={germ} shoot={gaShoot(c)} seed={ctx.seed} />,
        items: pts.map((p) => ({ x: p.x, y: p.y, r: 12, fill: 'transparent', isTarget: p.on && day > p.d, art: <g /> })),
      };
    },
  ],
  outcome: (ctx) => {
    const k = num(ctx, 'count', 0);
    return {
      row: { germ: (k / 20) * 100, ga: GA[ctx.cond] },
      headline: (
        <p style={{ margin: 0 }}>
          {ctx.condLabel} GA₃: <strong>{k} of 20</strong> seeds germinated ({((k / 20) * 100).toFixed(0)}%).
        </p>
      ),
    };
  },
  columns: [{ key: 'germ', label: '% germinated', digits: 0 }],
  chart: (runs) =>
    condChart(runs, 'germ', { xDomain: [-0.3, 3.3], yDomain: [0, 100], xLabel: 'GA₃ (0, 1, 10, 100 µM)', yLabel: '% germinated', curve: range(31).map((i) => { const x = i / 10; const c = x < 1 ? x : 10 ** (x - 1); return [x, 100 * gaGerm(c)]; }) }),
});

/* ================================================================== */
/* 5. Dichotomous key                                                  */
/* ================================================================== */

export const SPECIMENS = [
  { label: 'Specimen 1', family: 'Lamiaceae (mint family)', traits: { veins: 'net', stem: 'square', flower: 'two-lipped, 5 fused petals', leaves: 'opposite', smell: 'strongly aromatic when crushed' } },
  { label: 'Specimen 2', family: 'Poaceae (grass family)', traits: { veins: 'parallel', stem: 'round and hollow, with solid nodes', flower: 'tiny, in spikelets with no petals', leaves: 'alternate, sheathing the stem', smell: 'none' } },
  { label: 'Specimen 3', family: 'Fabaceae (pea family)', traits: { veins: 'net', stem: 'round', flower: 'butterfly-like: banner, wings and keel', leaves: 'alternate, compound with tendrils', smell: 'none' } },
  { label: 'Specimen 4', family: 'Apiaceae (carrot family)', traits: { veins: 'net', stem: 'round, hollow and ridged', flower: 'tiny, in flat-topped umbrellas (umbels)', leaves: 'alternate, finely divided', smell: 'aromatic when crushed' } },
];

function card(i: number) {
  const s = SPECIMENS[i];
  return (
    <div className="pk-formula" style={{ textAlign: 'left', fontSize: '0.95rem' }}>
      <strong>{s.label}</strong>
      <br />
      Leaf veins: {s.traits.veins} · Stem: {s.traits.stem}
      <br />
      Leaves: {s.traits.leaves}
      <br />
      Flowers: {s.traits.flower}
      <br />
      Smell: {s.traits.smell}
    </div>
  );
}

export const DichotomousKey = makePractical({
  id: 'dichotomous-key',
  recordTitle: 'Identifying plant families with a dichotomous key',
  conditionLabel: 'Specimen',
  conditions: SPECIMENS.map((s, i) => ({ value: i, label: s.label })),
  intro: (
    <p style={{ margin: 0 }}>
      A dichotomous key offers two contrasting statements at each step (a couplet). Observe the specimen, choose the statement that fits, and follow the key to a family. One wrong turn sends you down the wrong branch.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'c1',
      kind: 'choice',
      title: 'Couplet 1',
      instruction: (
        <div>
          {card(ctx.cond)}
          <p>1a. Leaf veins parallel; flower parts in threes or reduced → monocots (go to 2)<br />1b. Leaf veins netted → dicots (go to 3)</p>
        </div>
      ),
      why: 'Venation is quick to see and splits monocots from eudicots, the first big division of flowering plants.',
      options: [
        { text: '1a: parallel veins', score: ctx.cond === 1 ? 1 : 0, why: ctx.cond === 1 ? 'Correct.' : 'Look again: this specimen’s veins are netted.' },
        { text: '1b: netted veins', score: ctx.cond === 1 ? 0 : 1, why: ctx.cond === 1 ? 'This specimen’s veins run parallel.' : 'Correct.' },
      ],
    }),
    (ctx) => ({
      id: 'c2',
      kind: 'choice',
      title: 'Couplet 2 / 3',
      instruction: (
        <div>
          {card(ctx.cond)}
          <p>(Monocots) 2a. Hollow round stem with solid nodes; flowers in spikelets → Poaceae<br />(Dicots) 3a. Stem square in cross-section; leaves opposite → go to 4<br />(Dicots) 3b. Stem round → go to 5</p>
        </div>
      ),
      why: 'A square stem with opposite leaves is a strong field character of the mint family.',
      options: [
        { text: '2a: Poaceae', score: ctx.cond === 1 ? 1 : 0, why: ctx.cond === 1 ? 'Correct.' : 'This specimen is not a monocot.' },
        { text: '3a: square stem', score: ctx.cond === 0 ? 1 : 0, why: ctx.cond === 0 ? 'Correct.' : 'Roll the stem between your fingers: it is round.' },
        { text: '3b: round stem', score: ctx.cond === 2 || ctx.cond === 3 ? 1 : 0, why: ctx.cond === 2 || ctx.cond === 3 ? 'Correct.' : ctx.cond === 0 ? 'Feel the corners: this stem is square.' : 'This is a monocot: couplet 2 applies.' },
      ],
    }),
    (ctx) => ({
      id: 'c3',
      kind: 'choice',
      title: 'Couplet 4 / 5',
      instruction: (
        <div>
          {card(ctx.cond)}
          <p>4. Flowers two-lipped; plant aromatic → Lamiaceae<br />5a. Flowers butterfly-like (banner, wings, keel); fruit a pod → Fabaceae<br />5b. Flowers tiny, in umbels; stem hollow, ridged → Apiaceae</p>
        </div>
      ),
      why: 'Flower structure is the most reliable character for families, because it changes little with environment.',
      options: [
        { text: 'Lamiaceae', score: ctx.cond === 0 ? 1 : 0, why: ctx.cond === 0 ? 'Correct: mint family.' : 'Not this one.' },
        { text: 'Fabaceae', score: ctx.cond === 2 ? 1 : 0, why: ctx.cond === 2 ? 'Correct: pea family.' : 'Not this one.' },
        { text: 'Apiaceae', score: ctx.cond === 3 ? 1 : 0, why: ctx.cond === 3 ? 'Correct: carrot family. Take care: this family includes deadly hemlocks, so never taste a wild umbellifer.' : 'Not this one.' },
        { text: 'Already keyed out (Poaceae)', score: ctx.cond === 1 ? 1 : 0, why: ctx.cond === 1 ? 'Correct: a grass.' : 'This specimen is not a grass.' },
      ],
    }),
    (ctx) => ({
      id: 'confirm',
      kind: 'sort',
      title: 'Check against the family description',
      instruction: 'Which of these characters fit the family you reached? Sort each one.',
      why: 'Keys can mislead if one character was misread. Checking a full description confirms the identification.',
      bins: ['Fits', 'Doesn’t fit'],
      items: [
        { label: SPECIMENS[ctx.cond].traits.flower, answer: 0 },
        { label: SPECIMENS[ctx.cond].traits.leaves, answer: 0 },
        { label: SPECIMENS[(ctx.cond + 1) % 4].traits.flower, answer: 1, why: `“${SPECIMENS[(ctx.cond + 1) % 4].traits.flower}” belongs to ${SPECIMENS[(ctx.cond + 1) % 4].family}.` },
      ],
    }),
  ],
  outcome: (ctx) => {
    const right = ['c1', 'c2', 'c3'].every((k) => (ctx.results[k]?.score ?? 0) >= 1);
    return {
      row: { correct: right ? 1 : 0, family: SPECIMENS[ctx.cond].family },
      headline: (
        <p style={{ margin: 0 }}>
          {right ? 'Correctly keyed out: ' : 'Not quite. The answer is '}
          <strong>{SPECIMENS[ctx.cond].family}</strong>.
        </p>
      ),
    };
  },
  columns: [
    { key: 'family', label: 'Family' },
    { key: 'correct', label: 'Correct (1/0)', digits: 0 },
  ],
});

export const _botTest = { bubble, SAGE };
