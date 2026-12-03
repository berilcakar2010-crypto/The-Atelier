/**
 * History of Philosophy practicals. Each one runs a real computation in the
 * browser: a truth-table search for valid argument forms, an iterated
 * prisoner's dilemma tournament (Hobbes and the social contract), and
 * simulated juries for Condorcet's jury theorem (Rousseau's general will).
 * Nothing is faked; the only things that change between runs are the
 * condition, the seed and the learner's choices.
 */
import { rng, condChart, INK, WINE, CAMEL, SAGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. Truth tables: how often is a random argument form valid?          */
/* ================================================================== */

export const FORMS = 500;

/** A random formula over n atoms: a truth table chosen uniformly, stored as a bit list of length 2^n. */
function randomTable(n: number, r: () => number) {
  return Array.from({ length: 2 ** n }, () => r() < 0.5);
}

/**
 * Generates 500 argument forms over n atoms, each with two premises and a
 * conclusion whose truth tables are chosen at random, and checks validity
 * row by row: valid if no row makes both premises true and the conclusion
 * false. Returns the rows per table, the count and share of valid forms,
 * and the rows examined.
 */
export function validityRun(n: number, seed: number) {
  const r = rng(seed);
  const rows = 2 ** n;
  let valid = 0;
  for (let f = 0; f < FORMS; f++) {
    const p1 = randomTable(n, r);
    const p2 = randomTable(n, r);
    const c = randomTable(n, r);
    let ok = true;
    for (let i = 0; i < rows; i++) if (p1[i] && p2[i] && !c[i]) ok = false;
    if (ok) valid++;
  }
  return { rows, valid, share: valid / FORMS, checked: FORMS * rows };
}
/** Probability that a random two-premise form over n atoms is valid: each row fails with probability 1/8. */
export const validityTheory = (n: number) => (7 / 8) ** (2 ** n);

/** Checks modus ponens, modus tollens, affirming the consequent and denying the antecedent over p, q. */
export function classicForms() {
  const imp = (a: boolean, b: boolean) => !a || b;
  const rows: [boolean, boolean][] = [[true, true], [true, false], [false, true], [false, false]];
  const valid = (prem: (p: boolean, q: boolean) => boolean[], concl: (p: boolean, q: boolean) => boolean) => rows.every(([p, q]) => !prem(p, q).every(Boolean) || concl(p, q));
  return {
    modusPonens: valid((p, q) => [imp(p, q), p], (_p, q) => q),
    modusTollens: valid((p, q) => [imp(p, q), !q], (p) => !p),
    affirmingConsequent: valid((p, q) => [imp(p, q), q], (p) => p),
    denyingAntecedent: valid((p, q) => [imp(p, q), !p], (_p, q) => !q),
  };
}

const TT_METHOD = [
  { text: 'Check every row: the form is valid only if no row has true premises and a false conclusion', score: 1, why: 'Validity is about all possible cases, not the actual one.' },
  { text: 'Check whether the premises and conclusion are actually true', score: 0.2, why: 'A valid argument can have false premises; truth and validity are different properties.' },
];

function Rows({ n, cursor }: { n: number; cursor: number }) {
  const rows = 2 ** n;
  const shown = Math.min(rows, 32);
  const w = 260 / shown;
  return (
    <svg viewBox="0 0 300 120" width="100%" style={{ maxWidth: 400 }} aria-label={`A truth table with ${rows} rows`}>
      {Array.from({ length: shown }, (_, i) => (
        <rect key={i} x={20 + i * w} y={30} width={Math.max(1, w - 1)} height={50} fill={i % 2 ? CAMEL : SAGE} opacity="0.6" stroke={INK} strokeWidth="0.3" />
      ))}
      <text x="20" y="20" fontSize="8" fill={INK}>{rows > 32 ? `first 32 of ${rows} rows` : `${rows} rows: one for each assignment of true and false`}</text>
      <text x="280" y="104" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const ValidityTable = makePractical({
  id: 'validity-table',
  recordTitle: 'Valid argument forms against the number of atoms',
  conditionLabel: 'atomic sentences',
  conditions: [1, 2, 3, 4].map((n) => ({ value: n, label: `${n} ${n === 1 ? 'atom' : 'atoms'}` })),
  summaryKey: 'share',
  predict: {
    question: 'As arguments mention more atomic sentences, what happens to the share of randomly built argument forms that are valid?',
    options: ['It falls quickly, because there are more rows where things can go wrong', 'It stays the same', 'It rises, because there are more ways to be right'],
    answer: 0,
    explain: 'With n atoms a truth table has 2ⁿ rows, and a form is valid only if every row passes, so random forms are almost never valid when n is large.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      An argument form is valid when no assignment of true and false to its atomic sentences makes all the premises true and the conclusion false. Your browser builds 500 random two-premise argument forms over the given number of atoms and checks every row of every truth table. Choose the method, read off how many are valid, and compare with theory.
    </p>
  ),
  steps: [
    () => ({ id: 'method', kind: 'choice', title: 'What does validity require?', instruction: 'How will you decide whether an argument form is valid?', why: 'Frege, Russell and Wittgenstein made this test precise.', options: TT_METHOD }),
    (ctx) => {
      const v = validityRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Count the valid forms',
        instruction: `Each truth table has ${v.rows} rows (${v.checked.toLocaleString('en-GB')} rows checked in all). ${v.valid} of the ${FORMS} forms are valid. Set the dial to the share that are valid.`,
        why: 'The share estimates the chance that a randomly built form is valid.',
        min: 0,
        max: 1,
        step: 0.002,
        start: 0.5,
        unit: '',
        control: 'Share valid',
        truth: v.share,
        tolerance: 0.002,
        art: (x) => <Rows n={ctx.cond} cursor={x} />,
      };
    },
    (ctx) => ({
      id: 'theory',
      kind: 'read',
      title: 'Compare with theory',
      instruction: `A row is bad when both random premises are true and the conclusion false, which happens with probability 1/2 × 1/2 × 1/2 = 1/8. With ${2 ** ctx.cond} rows, what is the probability (7/8) raised to the number of rows?`,
      why: 'Independent rows multiply.',
      art: <div className="pk-formula">P(valid) = (7/8)^(2ⁿ)</div>,
      truth: validityTheory(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const v = validityRun(ctx.cond, ctx.seed);
    return {
      row: { share: v.share, theory: num(ctx, 'theory', validityTheory(ctx.cond)), rows: v.rows },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} {ctx.cond === 1 ? 'atom' : 'atoms'}, <strong>{v.valid}</strong> of {FORMS} random forms were valid ({(100 * v.share).toFixed(1)}%; theory {(100 * validityTheory(ctx.cond)).toFixed(1)}%). {ctx.cond >= 4 ? 'Valid forms are rare: the ones logicians name, such as modus ponens, are special.' : 'Try more atoms and watch valid forms become rare.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'rows', label: 'rows per table', digits: 0 },
    { key: 'share', label: 'share valid (simulated)', digits: 3 },
    { key: 'theory', label: 'share valid (theory)', digits: 4 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0.5, 4.5],
      yDomain: [0, 1],
      xLabel: 'atomic sentences n',
      yLabel: 'share of forms valid',
      curve: Array.from({ length: 41 }, (_, i) => [0.5 + i / 10, validityTheory(0.5 + i / 10)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. Iterated prisoner's dilemma: can cooperation emerge without a sovereign? */
/* ================================================================== */

/** Payoffs (row player): temptation 5, reward 3, punishment 1, sucker 0. */
export const PAYOFF = { T: 5, R: 3, P: 1, S: 0 };
export const STRATEGIES = ['Always cooperate', 'Always defect', 'Tit for tat', 'Grim trigger', 'Random'] as const;
type Move = boolean; // true = cooperate

function move(s: number, _mine: Move[], theirs: Move[], r: () => number): Move {
  const t = theirs.length;
  switch (s) {
    case 0: return true;
    case 1: return false;
    case 2: return t === 0 ? true : theirs[t - 1];
    case 3: return theirs.every(Boolean);
    default: return r() < 0.5;
  }
}

function pay(a: Move, b: Move) {
  if (a && b) return PAYOFF.R;
  if (a && !b) return PAYOFF.S;
  if (!a && b) return PAYOFF.T;
  return PAYOFF.P;
}

/**
 * A round-robin tournament: each of the five strategies plays every strategy
 * (including a copy of itself) for `rounds` rounds. Returns each strategy's
 * average payoff per round.
 */
export function tournament(rounds: number, seed: number) {
  const r = rng(seed);
  const k = STRATEGIES.length;
  const total = new Array(k).fill(0);
  for (let a = 0; a < k; a++) {
    for (let b = 0; b < k; b++) {
      const ma: Move[] = [];
      const mb: Move[] = [];
      for (let t = 0; t < rounds; t++) {
        const x = move(a, ma, mb, r);
        const y = move(b, mb, ma, r);
        ma.push(x);
        mb.push(y);
        total[a] += pay(x, y);
      }
    }
  }
  const avg = total.map((s) => s / (k * rounds));
  return { avg, tft: avg[2], alld: avg[1], gap: avg[2] - avg[1] };
}

const PD_VIEW = [
  { text: 'In a single game defecting is best whatever the other does, so we need a reason to cooperate', score: 1, why: 'Defection dominates in a one-shot game; Hobbes’s sovereign is one way out, repetition is another.' },
  { text: 'Rational players always cooperate because it gives the best joint result', score: 0.2, why: 'The joint best is not individually stable: each gains by defecting.' },
];

function Bars({ avg, cursor }: { avg: number[]; cursor: number }) {
  const X = (v: number) => 120 + (v / 5) * 160;
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label="Average payoff per round of each strategy">
      {avg.map((v, i) => (
        <g key={i}>
          <text x="114" y={22 + i * 24} fontSize="8" textAnchor="end" fill={INK}>{STRATEGIES[i]}</text>
          <rect x="120" y={12 + i * 24} width={Math.max(0, X(v) - 120)} height="14" fill={i === 2 ? WINE : CAMEL} stroke={INK} strokeWidth="0.4" />
        </g>
      ))}
      <line x1={X(Math.max(0, Math.min(5, cursor)))} y1="6" x2={X(Math.max(0, Math.min(5, cursor)))} y2="128" stroke={SAGE} strokeWidth="2" />
      <text x="280" y="146" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const IteratedDilemma = makePractical({
  id: 'iterated-dilemma',
  recordTitle: 'Tit for tat against always defect over repeated games',
  conditionLabel: 'rounds per match',
  conditions: [1, 5, 20, 100].map((n) => ({ value: n, label: `${n} ${n === 1 ? 'round' : 'rounds'}` })),
  summaryKey: 'gap',
  predict: {
    question: 'In a tournament, how does a cooperative but retaliating strategy (tit for tat) do against always defecting as matches get longer?',
    options: ['It does worse in one-shot games but better in long ones', 'It always does worse', 'It always does better'],
    answer: 0,
    explain: 'In one round defecting pays; over many rounds, cooperators earn the reward with each other while defectors are punished.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Hobbes argued that without a sovereign, people in a state of nature cannot trust one another. The prisoner’s dilemma models this: cooperating together pays 3 each, defecting together 1 each, and a defector against a cooperator gets 5 while the cooperator gets 0. Five strategies play a round-robin tournament with the given number of rounds per match. Compare tit for tat with always defect.
    </p>
  ),
  steps: [
    () => ({ id: 'view', kind: 'choice', title: 'The one-shot game', instruction: 'Which statement about a single prisoner’s dilemma is correct?', why: 'The dilemma is that individual and collective rationality come apart.', options: PD_VIEW }),
    (ctx) => {
      const t = tournament(ctx.cond, ctx.seed);
      return {
        id: 'tft',
        kind: 'tune',
        title: 'Read the scores',
        instruction: `Average payoff per round: always defect ${t.alld.toFixed(3)}; tit for tat earned ${(t.tft * 5 * ctx.cond).toFixed(0)} points over ${5 * ctx.cond} rounds. Set the dial to tit for tat’s average per round.`,
        why: 'Averages make matches of different lengths comparable.',
        min: 0,
        max: 5,
        step: 0.001,
        start: 2.5,
        unit: 'points',
        control: 'Tit for tat',
        truth: t.tft,
        tolerance: 0.002,
        art: (v) => <Bars avg={t.avg} cursor={v} />,
      };
    },
    (ctx) => {
      const t = tournament(ctx.cond, ctx.seed);
      return {
        id: 'gap',
        kind: 'read',
        title: 'Who wins?',
        instruction: `Tit for tat averaged ${t.tft.toFixed(3)} and always defect ${t.alld.toFixed(3)}. What is the difference (tit for tat − always defect)?`,
        why: 'A positive gap means reciprocity beats exploitation in this population.',
        art: <div className="pk-formula">gap = average(tit for tat) − average(always defect)</div>,
        truth: t.gap,
        tolerance: 0.002,
        unit: 'points',
      };
    },
  ],
  outcome: (ctx) => {
    const t = tournament(ctx.cond, ctx.seed);
    return {
      row: { tft: t.tft, alld: t.alld, gap: num(ctx, 'gap', t.gap) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} {ctx.cond === 1 ? 'round' : 'rounds'} per match, tit for tat averaged <strong>{t.tft.toFixed(2)}</strong> and always defect {t.alld.toFixed(2)}. {t.gap > 0 ? 'Reciprocity wins once the shadow of the future is long enough.' : 'In short matches exploitation pays, as Hobbes feared.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'tft', label: 'tit for tat', digits: 3 },
    { key: 'alld', label: 'always defect', digits: 3 },
    { key: 'gap', label: 'gap', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'gap', {
      xDomain: [-0.2, 2.2],
      yDomain: [-3, 1],
      xLabel: 'log₁₀ rounds per match',
      yLabel: 'tit for tat − always defect',
      x: (n) => Math.log10(n),
    }),
});

/* ================================================================== */
/* 3. Condorcet's jury theorem                                          */
/* ================================================================== */

export const JURY_TRIALS = 2000;
export const COMPETENCE = 0.6;

/** Exact probability that a majority of n independent voters, each right with probability p, is right (n odd). */
export function juryTheory(n: number, p = COMPETENCE) {
  let s = 0;
  let c = 1; // C(n, 0)
  for (let k = 0; k <= n; k++) {
    if (k > n / 2) s += c * p ** k * (1 - p) ** (n - k);
    c = (c * (n - k)) / (k + 1);
  }
  return s;
}

/** Simulates 2,000 juries of n voters, each right with probability 0.6, and counts correct majorities. */
export function juryRun(n: number, seed: number) {
  const r = rng(seed);
  let right = 0;
  for (let t = 0; t < JURY_TRIALS; t++) {
    let yes = 0;
    for (let i = 0; i < n; i++) if (r() < COMPETENCE) yes++;
    if (yes > n / 2) right++;
  }
  return { right, share: right / JURY_TRIALS };
}

const JURY_ASSUME = [
  { text: 'Voters judge independently and each is more likely right than wrong', score: 1, why: 'Both conditions are needed; with correlated or worse-than-chance voters the theorem fails.' },
  { text: 'Voters copy the most confident person in the room', score: 0.2, why: 'Copying destroys independence, so a large group is no wiser than its leader.' },
];

function Votes({ n, cursor }: { n: number; cursor: number }) {
  const shown = Math.min(n, 101);
  const cols = Math.min(shown, 17);
  return (
    <svg viewBox="0 0 300 140" width="100%" style={{ maxWidth: 400 }} aria-label={`A jury of ${n}`}>
      {Array.from({ length: shown }, (_, i) => (
        <circle key={i} cx={30 + (i % cols) * 15} cy={20 + Math.floor(i / cols) * 15} r="5" fill={i % 5 < 3 ? SAGE : CAMEL} stroke={INK} strokeWidth="0.4" />
      ))}
      <text x="20" y="134" fontSize="8" fill={INK}>{`${n} voters, each right with probability 0.6`}</text>
      <text x="280" y="134" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const CondorcetJury = makePractical({
  id: 'condorcet-jury',
  recordTitle: 'Majority accuracy against jury size',
  conditionLabel: 'jury size',
  conditions: [1, 5, 25, 101].map((n) => ({ value: n, label: `${n} ${n === 1 ? 'voter' : 'voters'}` })),
  summaryKey: 'share',
  predict: {
    question: 'Each voter is right 60% of the time and votes independently. What happens to the chance that the majority is right as the group grows?',
    options: ['It rises towards certainty', 'It stays at 60%', 'It falls, because large groups are confused'],
    answer: 0,
    explain: 'Independent errors cancel out, so the majority becomes reliable: Condorcet’s jury theorem (1785).',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Rousseau held that the general will can be found by voting when citizens judge independently. Condorcet proved a version of this. Your browser simulates 2,000 juries of the given size, each member right with probability 0.6, and counts how often the majority is right.
    </p>
  ),
  steps: [
    () => ({ id: 'assume', kind: 'choice', title: 'The conditions', instruction: 'Under what conditions does a larger group decide better?', why: 'Rousseau warned against factions for a similar reason.', options: JURY_ASSUME }),
    (ctx) => {
      const j = juryRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Count the right majorities',
        instruction: `The majority was right in ${j.right.toLocaleString('en-GB')} of ${JURY_TRIALS.toLocaleString('en-GB')} juries. Set the dial to that share.`,
        why: 'This estimates the probability that the majority is right.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.5,
        unit: '',
        control: 'Majority right',
        truth: j.share,
        tolerance: 0.001,
        art: (v) => <Votes n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'theory',
      kind: 'read',
      title: 'Compare with the binomial',
      instruction: `The exact probability that more than half of ${ctx.cond} voters are right is a binomial sum. What is it (three decimals)?`,
      why: 'The simulation should scatter around the exact value.',
      art: <div className="pk-formula">P = Σ_(k &gt; n/2) C(n,k) 0.6^k 0.4^(n−k)</div>,
      truth: juryTheory(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const j = juryRun(ctx.cond, ctx.seed);
    return {
      row: { share: j.share, theory: num(ctx, 'theory', juryTheory(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          A jury of {ctx.cond} was right <strong>{(100 * j.share).toFixed(1)}%</strong> of the time (exact {(100 * juryTheory(ctx.cond)).toFixed(1)}%). {ctx.cond >= 101 ? 'Independent judgement makes large majorities very reliable, but only if each voter is better than chance and votes independently.' : 'Try larger juries.'}
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'majority right (simulated)', digits: 3 },
    { key: 'theory', label: 'majority right (exact)', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [-0.2, 2.2],
      yDomain: [0.5, 1],
      xLabel: 'log₁₀ jury size',
      yLabel: 'probability majority is right',
      x: (n) => Math.log10(n),
      curve: [1, 3, 5, 9, 15, 25, 41, 61, 101, 151].map((n) => [Math.log10(n), juryTheory(n)] as [number, number]),
    }),
});
