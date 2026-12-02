/**
 * Philosophy "practicals": a truth-table workbench for argument forms,
 * a trolley-problem laboratory comparing your judgments across variants,
 * and the veil of ignorance as a distribution experiment.
 */
import { Plot } from '../../components/Plot';
import { range, INK, WINE, CAMEL, SAGE, PAPER } from '../art';
import type { RunCtx } from '../kit';
import { makePractical, type RunRecord } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Truth-table workbench                                            */
/* ================================================================== */

type Fn = (p: boolean, q: boolean) => boolean;
const imp: Fn = (p, q) => !p || q;
export const FORMS: { label: string; prem: [string, Fn][]; concl: [string, Fn]; valid: boolean; name: string }[] = [
  { label: 'Modus ponens', name: 'P → Q, P ∴ Q', prem: [['P → Q', imp], ['P', (p) => p]], concl: ['Q', (_p, q) => q], valid: true },
  { label: 'Affirming the consequent', name: 'P → Q, Q ∴ P', prem: [['P → Q', imp], ['Q', (_p, q) => q]], concl: ['P', (p) => p], valid: false },
  { label: 'Modus tollens', name: 'P → Q, ¬Q ∴ ¬P', prem: [['P → Q', imp], ['¬Q', (_p, q) => !q]], concl: ['¬P', (p) => !p], valid: true },
  { label: 'Denying the antecedent', name: 'P → Q, ¬P ∴ ¬Q', prem: [['P → Q', imp], ['¬P', (p) => !p]], concl: ['¬Q', (_p, q) => !q], valid: false },
  { label: 'Disjunctive syllogism', name: 'P ∨ Q, ¬P ∴ Q', prem: [['P ∨ Q', (p, q) => p || q], ['¬P', (p) => !p]], concl: ['Q', (_p, q) => q], valid: true },
];
export const ROWS: [boolean, boolean][] = [
  [true, true],
  [true, false],
  [false, true],
  [false, false],
];
const TF = (b: boolean) => (b ? 'T' : 'F');
/** Rows where every premise is true and the conclusion false. */
export const counterRows = (k: number) => ROWS.map((r, i) => ({ r, i })).filter(({ r }) => FORMS[k].prem.every(([, f]) => f(...r)) && !FORMS[k].concl[1](...r)).map(({ i }) => i);

const colStep = (which: 'p0' | 'p1' | 'c') => (ctx: RunCtx) => {
  const f = FORMS[ctx.cond];
  const [label, fn] = which === 'c' ? f.concl : f.prem[which === 'p0' ? 0 : 1];
  return {
    id: which,
    kind: 'sort' as const,
    title: which === 'c' ? `Conclusion: ${label}` : `Premise ${which === 'p0' ? 1 : 2}: ${label}`,
    instruction: `Fill in the column for ${label} on each row of the truth table. Argument: ${f.name}.`,
    why: label.includes('→') ? 'A conditional P → Q is false only when P is true and Q is false. When P is false, it is (vacuously) true.' : label.includes('∨') ? 'An inclusive “or” is true when at least one side is true.' : '¬ flips the truth value.',
    bins: ['T', 'F'],
    items: ROWS.map(([p, q]) => ({ label: `P = ${TF(p)}, Q = ${TF(q)}`, answer: fn(p, q) ? 0 : 1, why: `When P = ${TF(p)}, Q = ${TF(q)}, ${label} is ${TF(fn(p, q))}.` })),
  };
};

export const TruthTable = makePractical({
  id: 'truth-table',
  recordTitle: 'Truth-table tests of argument forms',
  conditionLabel: 'Argument form',
  conditions: FORMS.map((f, i) => ({ value: i, label: f.label })),
  intro: (
    <p style={{ margin: 0 }}>
      An argument is <strong>valid</strong> when no row of its truth table makes every premise true and the conclusion false. Build the table column by column, then search for a counterexample row. Two of these famous forms are fallacies.
    </p>
  ),
  steps: [
    colStep('p0'),
    colStep('p1'),
    colStep('c'),
    (ctx) => {
      const rows = counterRows(ctx.cond);
      return {
        id: 'row',
        kind: 'choice',
        title: 'Hunt the counterexample',
        instruction: 'Which row has all premises true and the conclusion false?',
        why: 'One such row is enough to show invalidity: it describes a possible situation where the premises hold and the conclusion fails.',
        options: [
          ...ROWS.map(([p, q], i) => ({ text: `P = ${TF(p)}, Q = ${TF(q)}`, score: rows.includes(i) ? 1 : 0, why: rows.includes(i) ? 'Yes: premises true, conclusion false.' : 'On this row a premise is false or the conclusion is true.' })),
          { text: 'No such row', score: rows.length ? 0 : 1, why: rows.length ? `There is one: P = ${TF(ROWS[rows[0]][0])}, Q = ${TF(ROWS[rows[0]][1])}.` : 'Right: every row that makes all premises true also makes the conclusion true.' },
        ],
      };
    },
    (ctx) => {
      const v = FORMS[ctx.cond].valid;
      return {
        id: 'verdict',
        kind: 'choice',
        title: 'Verdict',
        instruction: `So is “${FORMS[ctx.cond].name}” valid?`,
        why: 'Validity is about form: any argument with this shape, about anything at all, inherits the verdict. That is why naming the fallacies is useful.',
        options: [
          { text: 'Valid', score: v ? 1 : 0, why: v ? 'Correct.' : 'There is a counterexample row, so it is invalid.' },
          { text: 'Invalid', score: v ? 0 : 1, why: v ? 'No counterexample row exists, so it is valid.' : `Correct: this is the fallacy of ${FORMS[ctx.cond].label.toLowerCase()}.` },
        ],
      };
    },
  ],
  outcome: (ctx) => {
    const ok = (ctx.results.verdict?.score ?? 0) === 1;
    return {
      row: { valid: FORMS[ctx.cond].valid ? 'valid' : 'invalid', correct: ok ? 1 : 0, cells: (['p0', 'p1', 'c'] as const).reduce((a, k) => a + num(ctx, k, 0), 0) },
      headline: (
        <p style={{ margin: 0 }}>
          <strong>{FORMS[ctx.cond].label}</strong> ({FORMS[ctx.cond].name}) is <strong>{FORMS[ctx.cond].valid ? 'valid' : 'invalid'}</strong>. You filled {(['p0', 'p1', 'c'] as const).reduce((a, k) => a + num(ctx, k, 0), 0)} of 12 cells correctly.
        </p>
      ),
    };
  },
  columns: [
    { key: 'valid', label: 'Form is' },
    { key: 'cells', label: 'Cells right (of 12)', digits: 0 },
    { key: 'correct', label: 'Verdict right', digits: 0 },
  ],
});

/* ================================================================== */
/* 2. Trolley laboratory                                               */
/* ================================================================== */

export const TROLLEY = [
  { label: 'Switch', text: 'A runaway trolley will kill five workers. You can pull a lever to divert it onto a side track where it will kill one.', means: false, act: 'Pull the lever', survey: 0.85 },
  { label: 'Footbridge', text: 'You stand on a footbridge beside a large stranger. Pushing him onto the track would stop the trolley, killing him and saving the five.', means: true, act: 'Push him', survey: 0.12 },
  { label: 'Loop', text: 'The side track loops back to the five; it saves them only because the one worker on it is heavy enough to stop the trolley.', means: true, act: 'Pull the lever', survey: 0.55 },
  { label: 'Transplant', text: 'A surgeon could kill one healthy visitor and use his organs to save five dying patients.', means: true, act: 'Operate', survey: 0.03 },
];

export const TrolleyLab = makePractical({
  id: 'trolley-lab',
  recordTitle: 'The trolley laboratory: my judgments across variants',
  conditionLabel: 'Case',
  conditions: TROLLEY.map((t, i) => ({ value: i, label: t.label })),
  intro: (
    <p style={{ margin: 0 }}>
      Thought experiments are philosophy’s laboratory: hold everything fixed (five lives against one) and vary one feature. Give your verdict on each case, classify the reasons, and see which feature is doing the work in your judgments. Your verdicts are not graded; your analysis is.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'verdict',
      kind: 'choice',
      title: 'Your verdict',
      instruction: <p style={{ margin: 0 }}>{TROLLEY[ctx.cond].text} What should you do?</p>,
      why: 'Record your first intuition before reasoning about it. Philosophers treat intuitions as data that a theory must explain or explain away.',
      options: [
        { text: TROLLEY[ctx.cond].act, score: 1, why: 'Recorded.' },
        { text: 'Do nothing', score: 1, why: 'Recorded.' },
      ],
    }),
    () => ({
      id: 'reasons',
      kind: 'sort',
      title: 'Classify the reasons',
      instruction: 'Sort each reason by the ethical theory it expresses.',
      why: 'Seeing which theory each reason comes from shows why the theories split on these cases.',
      bins: ['Consequentialist', 'Deontological', 'Virtue'],
      items: [
        { label: 'Five deaths are worse than one, so minimise deaths.', answer: 0, why: '“Minimise deaths” judges only outcomes: consequentialist.' },
        { label: 'You may not use a person merely as a means.', answer: 1, why: 'Kant’s Formula of Humanity: deontological.' },
        { label: 'What would a compassionate, practically wise person do here?', answer: 2, why: 'Asking what the virtuous person would do: virtue ethics.' },
        { label: 'There is a duty not to kill that is stronger than the duty to rescue.', answer: 1, why: 'Ranking duties of non-harm over aid is deontological.' },
      ],
    }),
    (ctx) => ({
      id: 'structure',
      kind: 'choice',
      title: 'Means or side effect?',
      instruction: 'In this case, is the one person’s death the means by which the five are saved, or a foreseen side effect?',
      why: 'The doctrine of double effect (from Aquinas) allows foreseen harm as a side effect of a good act, but not harm intended as a means. Many think this explains why Switch and Footbridge feel different.',
      options: [
        { text: 'A side effect: the five would be saved even if the one weren’t there', score: TROLLEY[ctx.cond].means ? 0 : 1, why: TROLLEY[ctx.cond].means ? 'Here the plan works only because the one person is hit: the death (or body) is the means.' : 'Correct: diverting the trolley saves the five whether or not anyone is on the side track.' },
        { text: 'A means: the plan works only because the one is harmed', score: TROLLEY[ctx.cond].means ? 1 : 0, why: TROLLEY[ctx.cond].means ? 'Correct.' : 'If the side track were empty the five would still be saved, so the death is not the means.' },
      ],
    }),
  ],
  outcome: (ctx) => {
    const acted = num(ctx, 'verdict', 1) === 0;
    const t = TROLLEY[ctx.cond];
    return {
      row: { acted: acted ? 1 : 0, means: t.means ? 'means' : 'side effect', survey: t.survey },
      headline: (
        <p style={{ margin: 0 }}>
          You chose to <strong>{acted ? t.act.toLowerCase() : 'do nothing'}</strong> in {t.label}. In large online surveys roughly {Math.round(t.survey * 100)}% of people choose to act here (approximate, varies by study and wording).
        </p>
      ),
    };
  },
  columns: [
    { key: 'acted', label: 'I act (1/0)', digits: 0 },
    { key: 'means', label: 'Harm is a' },
    { key: 'survey', label: 'Survey share acting (approx.)', digits: 2 },
  ],
  chart: (runs: RunRecord[]) => (
    <Plot xDomain={[-0.5, 3.5]} yDomain={[0, 1]} width={560} height={260} xLabel="case (Switch, Footbridge, Loop, Transplant)" yLabel="share who act" xTicks={[0, 1, 2, 3]} tickFormat={(v) => TROLLEY[v]?.label ?? ''} ariaLabel="Your verdicts against survey shares">
      {(s) => (
        <g>
          {TROLLEY.map((t, i) => (
            <rect key={i} x={s.x(i - 0.25)} width={s.x(0.5) - s.x(0)} y={s.y(t.survey)} height={s.y(0) - s.y(t.survey)} fill={CAMEL} stroke={INK} opacity="0.7" />
          ))}
          {runs.map((r, i) => (
            <circle key={i} cx={s.x(r.cond + ((i % 3) - 1) * 0.08)} cy={s.y(Number(r.row.acted) ? 0.95 : 0.05)} r="7" fill={WINE} stroke={INK} />
          ))}
        </g>
      )}
    </Plot>
  ),
  analysis: (runs) => {
    const last = new Map<number, number>();
    runs.forEach((r) => last.set(r.cond, Number(r.row.acted)));
    if (last.size < 2) return <p className="muted">Judge at least two cases to compare your pattern. Bars: approximate survey shares; dots: your verdicts.</p>;
    const se = [...last].filter(([c]) => !TROLLEY[c].means);
    const mn = [...last].filter(([c]) => TROLLEY[c].means);
    const actSE = se.length ? se.every(([, a]) => a === 1) : null;
    const actMN = mn.length ? mn.every(([, a]) => a === 1) : null;
    return (
      <p>
        {actSE && actMN === false ? 'Your verdicts track the means/side-effect distinction, as double effect predicts.' : actSE && actMN ? 'You act in every case, as a consistent act-consequentialist would: the numbers decide.' : actSE === false && actMN === false ? 'You refuse to act in every case: a strong doing/allowing distinction (killing is worse than letting die).' : 'Your pattern does not fit a single principle yet. Which feature of the cases is driving your judgments?'}
      </p>
    );
  },
});

/* ================================================================== */
/* 3. Veil of ignorance                                                */
/* ================================================================== */

export const SOCIETIES = [
  { label: 'Equal', incomes: [40, 40, 40, 40, 40] },
  { label: 'Market', incomes: [10, 30, 50, 90, 170] },
  { label: 'Welfare floor', incomes: [45, 50, 60, 75, 100] },
  { label: 'Winner takes most', incomes: [2, 10, 25, 60, 278] },
];
const avg = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;

export const VeilOfIgnorance = makePractical({
  id: 'veil-of-ignorance',
  recordTitle: 'Behind the veil of ignorance: choosing a society',
  conditionLabel: 'Society',
  conditions: SOCIETIES.map((s, i) => ({ value: i, label: s.label })),
  intro: (
    <p style={{ margin: 0 }}>
      Rawls asks: which society would you choose if you did not know which place in it you would occupy? Each society has five equal-sized classes with the incomes shown (thousands per year). Analyse each society, then spin to find out where you landed.
    </p>
  ),
  steps: [
    (ctx) => ({
      id: 'avg',
      kind: 'read',
      title: 'Average income',
      instruction: `${SOCIETIES[ctx.cond].label}: incomes ${SOCIETIES[ctx.cond].incomes.join(', ')}. What is the average?`,
      why: 'Average utility is what a classical utilitarian would maximise (assuming utility tracks income, a big assumption).',
      art: <IncomeBars k={ctx.cond} />,
      truth: avg(SOCIETIES[ctx.cond].incomes),
      tolerance: 0.5,
      unit: 'k',
    }),
    (ctx) => ({
      id: 'min',
      kind: 'read',
      title: 'The worst-off',
      instruction: 'What income does the worst-off class receive?',
      why: 'Rawls’s difference principle allows inequalities only if they make the worst-off as well off as possible (maximin).',
      art: <IncomeBars k={ctx.cond} />,
      truth: Math.min(...SOCIETIES[ctx.cond].incomes),
      tolerance: 0.5,
      unit: 'k',
    }),
    () => ({
      id: 'theories',
      kind: 'sort',
      title: 'Which society would each theory choose?',
      instruction: 'Compare all four societies (Equal 40/40; Market 70/10; Welfare floor 66/45; Winner takes most 75/2 as average/worst-off).',
      why: 'Maximin looks only at the bottom row; average utilitarianism only at the mean; strict egalitarianism at the gaps. Each is a different answer to what justice cares about.',
      bins: SOCIETIES.map((s) => s.label),
      items: [
        { label: 'Average utilitarian: maximise the average', answer: 3, why: 'Winner takes most has the highest average (75).' },
        { label: 'Rawls’s maximin: maximise the minimum', answer: 2, why: 'Welfare floor gives the worst-off 45, more than Equal’s 40: inequality that helps the bottom is allowed.' },
        { label: 'Strict egalitarian: no inequality at all', answer: 0, why: 'Only Equal has no gaps.' },
      ],
    }),
    (ctx) => ({
      id: 'spin',
      kind: 'timer',
      title: 'Lift the veil',
      instruction: 'Spin the wheel and stop it whenever you like: where you land is your class.',
      why: 'Behind the veil you can’t game this. That is the point: principles chosen without knowing your place are impartial.',
      target: 0,
      tolerance: 1,
      free: true,
      speed: 2.3,
      max: 100,
      unit: 'spin',
      startLabel: 'Spin',
      render: (v) => <Wheel v={v} k={ctx.cond} />,
    }),
  ],
  outcome: (ctx) => {
    const s = SOCIETIES[ctx.cond];
    const slot = Math.floor((((num(ctx, 'spin', 0) * 7.3) % 5) + 5) % 5);
    return {
      row: { mine: s.incomes[slot], avg: avg(s.incomes), min: Math.min(...s.incomes), slot: slot + 1 },
      headline: (
        <p style={{ margin: 0 }}>
          In <strong>{s.label}</strong> you landed in class {slot + 1} with <strong>{s.incomes[slot]}k</strong> (average {avg(s.incomes)}k, worst-off {Math.min(...s.incomes)}k). Would you have chosen this society knowing that could happen?
        </p>
      ),
    };
  },
  columns: [
    { key: 'mine', label: 'My income (k)', digits: 0 },
    { key: 'avg', label: 'Average (k)', digits: 0 },
    { key: 'min', label: 'Worst-off (k)', digits: 0 },
  ],
});

function IncomeBars({ k }: { k: number }) {
  const inc = SOCIETIES[k].incomes;
  return (
    <svg viewBox="0 0 300 170" width="100%" style={{ maxWidth: 340 }} aria-label="Incomes by class">
      {inc.map((v, i) => (
        <g key={i}>
          <rect x={20 + i * 56} y={150 - Math.min(140, v / 2)} width="40" height={Math.min(140, v / 2)} fill={i === 0 ? WINE : SAGE} stroke={INK} />
          <text x={40 + i * 56} y={146 - Math.min(140, v / 2)} fontSize="9" textAnchor="middle" fill={INK}>
            {v}
          </text>
          <text x={40 + i * 56} y="164" fontSize="8" textAnchor="middle" fill={INK}>
            class {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Wheel({ v, k }: { v: number; k: number }) {
  const inc = SOCIETIES[k].incomes;
  const ang = v * 7.3 * 72;
  return (
    <svg viewBox="0 0 200 210" width="200" height="210" aria-label="Wheel of fortune">
      <g transform={`rotate(${-ang} 100 105)`}>
        {range(5).map((i) => {
          const a0 = ((i * 72 - 90) * Math.PI) / 180;
          const a1 = (((i + 1) * 72 - 90) * Math.PI) / 180;
          const am = (a0 + a1) / 2;
          return (
            <g key={i}>
              <path d={`M100 105 L${100 + 90 * Math.cos(a0)} ${105 + 90 * Math.sin(a0)} A90 90 0 0 1 ${100 + 90 * Math.cos(a1)} ${105 + 90 * Math.sin(a1)} Z`} fill={i % 2 ? PAPER : '#ebe2d0'} stroke={INK} />
              <text x={100 + 58 * Math.cos(am)} y={108 + 58 * Math.sin(am)} fontSize="12" textAnchor="middle" fill={INK}>
                {inc[i]}k
              </text>
            </g>
          );
        })}
      </g>
      <path d="M100 8 l-8 -6 h16 z" fill={WINE} transform="translate(0 10)" />
    </svg>
  );
}
