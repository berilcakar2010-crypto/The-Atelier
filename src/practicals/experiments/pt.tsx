/**
 * Probability Theory practicals. Each one runs a real simulation in the
 * browser with a seeded generator and compares it with the exact answer:
 * shared birthdays in rooms of growing size, the central limit theorem for
 * sums of dice, and the gambler's ruin random walk. Nothing is faked; only the
 * condition, the seed and the learner's choices change between runs.
 */
import { normalCdf } from '../../lib/stats';
import { rng, condChart, INK, WINE, CAMEL, SAGE, BEIGE } from '../art';
import type { RunCtx } from '../kit';
import { makePractical } from '../PracticalLab';

const num = (r: RunCtx, id: string, d: number) => {
  const v = r.results[id]?.value;
  return Number.isFinite(v) ? (v as number) : d;
};

/* ================================================================== */
/* 1. The birthday problem by simulation                                */
/* ================================================================== */

export const ROOMS = 2000;

/** Exact P(some two of n people share a birthday), 365 equally likely days. */
export function birthdayExact(n: number) {
  let q = 1;
  for (let i = 0; i < n; i++) q *= (365 - i) / 365;
  return 1 - q;
}

/** Fills 2,000 rooms of n people with independent uniform birthdays and counts rooms with a match. Also returns the first room's birthdays. */
export function birthdayRun(n: number, seed: number) {
  const r = rng(seed);
  let hits = 0;
  let first: number[] = [];
  for (let t = 0; t < ROOMS; t++) {
    const seen = new Uint8Array(365);
    const room: number[] = [];
    let hit = false;
    for (let i = 0; i < n; i++) {
      const d = Math.floor(r() * 365);
      room.push(d);
      if (seen[d]) hit = true;
      seen[d] = 1;
    }
    if (hit) hits++;
    if (t === 0) first = room;
  }
  return { hits, share: hits / ROOMS, first };
}

const BDAY_MODEL = [
  { text: 'Each person’s birthday is one of 365 days, equally likely, independently of the others', score: 1, why: 'The textbook model. Real births are slightly uneven across the year, which only makes matches a little more likely.' },
  { text: 'Only a match with my own birthday counts', score: 0.3, why: 'That asks a different question: matching one fixed day needs about 253 other people for a 50% chance. Any pair counts here.' },
];

function Room({ days, cursor }: { days: number[]; cursor: number }) {
  const count = new Map<number, number>();
  for (const d of days) count.set(d, (count.get(d) ?? 0) + 1);
  const cols = 12;
  return (
    <svg viewBox="0 0 300 150" width="100%" style={{ maxWidth: 400 }} aria-label={`A room of ${days.length} people; shared birthdays are dark`}>
      {days.map((d, i) => (
        <circle key={i} cx={22 + (i % cols) * 22} cy={18 + Math.floor(i / cols) * 22} r="8" fill={(count.get(d) ?? 0) > 1 ? WINE : BEIGE} stroke={INK} strokeWidth="0.5" />
      ))}
      <text x="12" y="144" fontSize="8" fill={INK}>first room: dark circles share a birthday</text>
      <text x="290" y="144" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const BirthdayMatch = makePractical({
  id: 'birthday-match',
  recordTitle: 'Rooms with a shared birthday against room size',
  conditionLabel: 'people in the room',
  conditions: [10, 23, 40, 60].map((n) => ({ value: n, label: `${n} people` })),
  summaryKey: 'share',
  predict: {
    question: 'How many people must be in a room before a shared birthday is more likely than not?',
    options: ['About 23', 'About 183, half of 365', 'About 365'],
    answer: 0,
    explain: '23 people already form 253 pairs, and each pair matches with probability 1/365, so a match is likely long before the room is large.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser fills 2,000 rooms with people whose birthdays are drawn at random from 365 days, and counts the rooms where two people share a birthday. Compare the share with the exact answer from counting.
    </p>
  ),
  steps: [
    () => ({ id: 'model', kind: 'choice', title: 'Choose the model', instruction: 'What exactly are we simulating?', why: 'A probability model fixes the sample space and how likely each outcome is.', options: BDAY_MODEL }),
    (ctx) => {
      const b = birthdayRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Count the rooms with a match',
        instruction: `${b.hits.toLocaleString('en-GB')} of ${ROOMS.toLocaleString('en-GB')} rooms had a shared birthday. Set the dial to that share.`,
        why: 'The share of rooms estimates the probability of a match.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.5,
        unit: '',
        control: 'Share with a match',
        truth: b.share,
        tolerance: 0.001,
        art: (v) => <Room days={b.first} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'exact',
      kind: 'read',
      title: 'Count exactly',
      instruction: `The chance that all ${ctx.cond} birthdays differ is (365/365)(364/365)…((365 − ${ctx.cond} + 1)/365). What is the chance of a match (three decimals)?`,
      why: 'The complement turns “at least one match” into one product.',
      art: <div className="pk-formula">P(match) = 1 − ∏ (365 − i)/365, i = 0 … n − 1</div>,
      truth: birthdayExact(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const b = birthdayRun(ctx.cond, ctx.seed);
    return {
      row: { share: b.share, exact: num(ctx, 'exact', birthdayExact(ctx.cond)) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} people, <strong>{(100 * b.share).toFixed(1)}%</strong> of the simulated rooms had a match; the exact chance is {(100 * birthdayExact(ctx.cond)).toFixed(1)}%. The simulation’s standard error is about {(100 * Math.sqrt((b.share * (1 - b.share)) / ROOMS)).toFixed(1)} points.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'rooms with a match (simulated)', digits: 3 },
    { key: 'exact', label: 'exact', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 70],
      yDomain: [0, 1],
      xLabel: 'people in the room',
      yLabel: 'P(shared birthday)',
      curve: Array.from({ length: 70 }, (_, i) => [i + 1, birthdayExact(i + 1)] as [number, number]),
    }),
});

/* ================================================================== */
/* 2. The central limit theorem with dice                               */
/* ================================================================== */

export const SUMS = 2000;
export const DIE_SD = Math.sqrt(35 / 12);

/** Exact P(sum of n fair dice ≥ 4n), by convolution of the PMF. */
export function diceExact(n: number) {
  let pmf = [1];
  for (let k = 0; k < n; k++) {
    const next = new Array(pmf.length + 6).fill(0);
    pmf.forEach((p, s) => {
      for (let f = 1; f <= 6; f++) next[s + f] += p / 6;
    });
    pmf = next;
  }
  return pmf.reduce((acc, p, s) => (s >= 4 * n ? acc + p : acc), 0);
}
/** CLT estimate of P(S ≥ 4n) with the continuity correction: 1 − Φ((4n − ½ − 3.5n)/(σ√n)). */
export const diceClt = (n: number) => 1 - normalCdf((0.5 * n - 0.5) / (DIE_SD * Math.sqrt(n)));

/** Rolls n dice 2,000 times; returns the share of sums ≥ 4n and a histogram of the means in 25 bins over [1, 6]. */
export function diceRun(n: number, seed: number) {
  const r = rng(seed);
  let hits = 0;
  const hist = new Array(25).fill(0);
  for (let t = 0; t < SUMS; t++) {
    let s = 0;
    for (let i = 0; i < n; i++) s += 1 + Math.floor(r() * 6);
    if (s >= 4 * n) hits++;
    hist[Math.min(24, Math.floor((s / n - 1) * 5))]++;
  }
  return { hits, share: hits / SUMS, hist };
}

const CLT_WAY = [
  { text: 'Standardise the sum: subtract n·3.5 and divide by √n·σ, with σ² = 35/12', score: 1, why: 'The CLT says the standardised sum is approximately N(0, 1); the mean and SD of one die set the scale.' },
  { text: 'Treat the sum of n dice as normal with SD σ, the SD of one die', score: 0.3, why: 'The SD of a sum of n independent dice is σ√n, not σ; variances add.' },
];

function MeanHist({ hist, n, cursor }: { hist: number[]; n: number; cursor: number }) {
  const max = Math.max(...hist, 1);
  const X = (m: number) => 30 + ((m - 1) / 5) * 240;
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label={`Histogram of the mean of ${n} dice over 2,000 rolls`}>
      <line x1="30" y1="130" x2="270" y2="130" stroke={INK} />
      {hist.map((h, i) => (
        <rect key={i} x={30 + i * 9.6 + 0.6} y={130 - (h / max) * 105} width={8.4} height={(h / max) * 105} fill={1 + (i + 0.5) * 0.2 >= 4 ? WINE : CAMEL} stroke={INK} strokeWidth="0.3" />
      ))}
      <line x1={X(4)} y1="20" x2={X(4)} y2="130" stroke={SAGE} strokeDasharray="4 3" />
      {[1, 2, 3, 4, 5, 6].map((m) => (
        <text key={m} x={X(m)} y="141" fontSize="8" textAnchor="middle" fill={INK}>{m}</text>
      ))}
      <text x="150" y="153" fontSize="8" textAnchor="middle" fill={INK}>{`mean of ${n} ${n === 1 ? 'die' : 'dice'} (dark: mean ≥ 4)`}</text>
      <text x="270" y="14" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const CltDice = makePractical({
  id: 'clt-dice',
  recordTitle: 'Share of dice means ≥ 4 against the number of dice',
  conditionLabel: 'dice per roll',
  conditions: [1, 2, 10, 30].map((n) => ({ value: n, label: `${n} ${n === 1 ? 'die' : 'dice'}` })),
  summaryKey: 'share',
  predict: {
    question: 'One die is flat, not bell-shaped. What does the histogram of the mean of 30 dice look like?',
    options: ['Flat, like one die', 'A narrow bell centred at 3.5', 'Two peaks, at 1 and 6'],
    answer: 1,
    explain: 'By the central limit theorem the mean is close to normal with SD σ/√n ≈ 1.71/√30 ≈ 0.31, so it piles up near 3.5.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser rolls n fair dice 2,000 times and records the mean of each roll. Count how often the mean is at least 4, then compare with the normal approximation from the central limit theorem and with the exact answer.
    </p>
  ),
  steps: [
    () => ({ id: 'way', kind: 'choice', title: 'Set up the approximation', instruction: 'How will you approximate the distribution of the sum?', why: 'Means add and variances add for independent dice.', options: CLT_WAY }),
    (ctx) => {
      const d = diceRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Count the high means',
        instruction: `The mean was at least 4 in ${d.hits.toLocaleString('en-GB')} of ${SUMS.toLocaleString('en-GB')} rolls. Set the dial to that share.`,
        why: 'The share estimates P(S ≥ 4n).',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.25,
        unit: '',
        control: 'Share with mean ≥ 4',
        truth: d.share,
        tolerance: 0.001,
        art: (v) => <MeanHist hist={d.hist} n={ctx.cond} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'clt',
      kind: 'read',
      title: 'Approximate with the CLT',
      instruction: `S has mean ${3.5 * ctx.cond} and SD √${ctx.cond} × 1.7078. With the continuity correction, P(S ≥ ${4 * ctx.cond}) ≈ 1 − Φ((${4 * ctx.cond} − 0.5 − ${3.5 * ctx.cond}) / (1.7078 √${ctx.cond})). What is it (three decimals)?`,
      why: 'S takes whole-number values, so the cut-off moves half a unit to the left.',
      art: <div className="pk-formula">z = ({4 * ctx.cond} − 0.5 − {3.5 * ctx.cond}) / {(DIE_SD * Math.sqrt(ctx.cond)).toFixed(4)} = {((0.5 * ctx.cond - 0.5) / (DIE_SD * Math.sqrt(ctx.cond))).toFixed(4)}</div>,
      truth: diceClt(ctx.cond),
      tolerance: 0.0015,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const d = diceRun(ctx.cond, ctx.seed);
    return {
      row: { share: d.share, clt: num(ctx, 'clt', diceClt(ctx.cond)), exact: diceExact(ctx.cond) },
      headline: (
        <p style={{ margin: 0 }}>
          With {ctx.cond} {ctx.cond === 1 ? 'die' : 'dice'} the mean reached 4 in <strong>{(100 * d.share).toFixed(1)}%</strong> of rolls. The CLT estimate is {(100 * diceClt(ctx.cond)).toFixed(1)}% and the exact value, by convolution, is {(100 * diceExact(ctx.cond)).toFixed(1)}%. More dice: a narrower bell and a smaller tail.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'mean ≥ 4 (simulated)', digits: 3 },
    { key: 'clt', label: 'CLT estimate', digits: 3 },
    { key: 'exact', label: 'exact', digits: 3 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0, 32],
      yDomain: [0, 0.55],
      xLabel: 'dice per roll n',
      yLabel: 'P(mean ≥ 4)',
      curve: Array.from({ length: 31 }, (_, i) => [i + 1, diceExact(i + 1)] as [number, number]),
    }),
});

/* ================================================================== */
/* 3. The gambler's ruin                                                */
/* ================================================================== */

export const GAMES = 2000;
export const RUIN_START = 5;
export const RUIN_GOAL = 10;

/** Exact P(reach N before 0 from k) when each bet is won with probability p. */
export function ruinExact(p: number, k = RUIN_START, N = RUIN_GOAL) {
  if (Math.abs(p - 0.5) < 1e-12) return k / N;
  const r = (1 - p) / p;
  return (1 - r ** k) / (1 - r ** N);
}
/** Exact expected number of bets until the game ends. */
export function ruinDuration(p: number, k = RUIN_START, N = RUIN_GOAL) {
  if (Math.abs(p - 0.5) < 1e-12) return k * (N - k);
  const q = 1 - p;
  return k / (q - p) - (N / (q - p)) * ruinExact(p, k, N);
}

/** Plays 2,000 games from 5 to 0 or 10; returns the share won, the mean length and the first three paths. */
export function ruinRun(p: number, seed: number) {
  const r = rng(seed);
  let wins = 0;
  let steps = 0;
  const paths: number[][] = [];
  for (let g = 0; g < GAMES; g++) {
    let x = RUIN_START;
    const path = [x];
    while (x > 0 && x < RUIN_GOAL) {
      x += r() < p ? 1 : -1;
      steps++;
      if (g < 3) path.push(x);
    }
    if (x === RUIN_GOAL) wins++;
    if (g < 3) paths.push(path);
  }
  return { wins, share: wins / GAMES, meanSteps: steps / GAMES, paths };
}

const RUIN_RULE = [
  { text: 'Bet 1 each round; stop at 0 (ruin) or at 10 (goal)', score: 1, why: 'Two absorbing barriers make this a finite Markov chain whose interior states are transient.' },
  { text: 'Double the stake after every loss', score: 0.3, why: 'That is the martingale betting system: it changes the walk’s step sizes, so the formula for unit bets no longer applies, and it cannot beat a fair or unfavourable game.' },
];

function Paths({ paths, cursor }: { paths: number[][]; cursor: number }) {
  const T = Math.max(20, ...paths.map((p) => p.length - 1));
  const X = (t: number) => 30 + (t / T) * 240;
  const Y = (x: number) => 125 - x * 10.5;
  const colours = [WINE, SAGE, CAMEL];
  return (
    <svg viewBox="0 0 300 160" width="100%" style={{ maxWidth: 400 }} aria-label="Three sample games of the gambler's ruin">
      <line x1="30" y1={Y(0)} x2="270" y2={Y(0)} stroke={INK} />
      <line x1="30" y1={Y(10)} x2="270" y2={Y(10)} stroke={INK} strokeDasharray="4 3" />
      <text x="26" y={Y(0) + 3} fontSize="8" textAnchor="end" fill={INK}>0</text>
      <text x="26" y={Y(5) + 3} fontSize="8" textAnchor="end" fill={INK}>5</text>
      <text x="26" y={Y(10) + 3} fontSize="8" textAnchor="end" fill={INK}>10</text>
      {paths.map((p, i) => (
        <path key={i} d={p.map((x, t) => `${t ? 'L' : 'M'}${X(t)} ${Y(x)}`).join(' ')} fill="none" stroke={colours[i]} strokeWidth="1.4" />
      ))}
      <text x="150" y="150" fontSize="8" textAnchor="middle" fill={INK}>{`bets (first three games, up to ${T})`}</text>
      <text x="270" y="12" fontSize="9" textAnchor="end" fill={INK} fontFamily="monospace">{`your value ${cursor.toFixed(3)}`}</text>
    </svg>
  );
}

export const GamblersRuin = makePractical({
  id: 'gamblers-ruin',
  recordTitle: 'Chance of reaching the goal against the win probability per bet',
  conditionLabel: 'win probability p',
  conditions: [0.45, 0.5, 0.55, 0.6].map((p) => ({ value: p, label: `p = ${p}` })),
  summaryKey: 'share',
  predict: {
    question: 'A gambler starts with 5 and stops at 0 or 10. Each bet is won with probability 0.55 instead of 0.5. What happens to the chance of reaching 10?',
    options: ['It rises a little, to about 55%', 'It rises a lot, to about 73%', 'It stays at 50%'],
    answer: 1,
    explain: 'With r = q/p = 9/11, P = 1/(1 + r⁵) ≈ 0.73: a small edge per bet compounds over a whole game.',
  },
  intro: (
    <p style={{ margin: 0 }}>
      Your browser plays 2,000 games of a simple random walk. The gambler starts with 5 units, bets 1 unit at a time, and stops on reaching 0 or 10. Count the games that reach 10 and compare with the gambler’s-ruin formula.
    </p>
  ),
  steps: [
    () => ({ id: 'rule', kind: 'choice', title: 'Fix the rules', instruction: 'How does the gambler play?', why: 'The formula is for unit bets between two absorbing barriers.', options: RUIN_RULE }),
    (ctx) => {
      const g = ruinRun(ctx.cond, ctx.seed);
      return {
        id: 'share',
        kind: 'tune',
        title: 'Count the games won',
        instruction: `${g.wins.toLocaleString('en-GB')} of ${GAMES.toLocaleString('en-GB')} games reached 10. Set the dial to that share.`,
        why: 'The share estimates the probability of reaching the goal before ruin.',
        min: 0,
        max: 1,
        step: 0.0005,
        start: 0.25,
        unit: '',
        control: 'Share reaching 10',
        truth: g.share,
        tolerance: 0.001,
        art: (v) => <Paths paths={g.paths} cursor={v} />,
      };
    },
    (ctx) => ({
      id: 'exact',
      kind: 'read',
      title: 'Use the formula',
      instruction:
        ctx.cond === 0.5
          ? 'In a fair game the fortune is a martingale, so P(reach 10 from 5) = 5/10. Enter it.'
          : `With r = q/p = ${((1 - ctx.cond) / ctx.cond).toFixed(4)}, P(reach 10 from 5) = (1 − r⁵)/(1 − r¹⁰). What is it (three decimals)?`,
      why: 'First-step analysis gives a difference equation whose solution is this formula.',
      art: <div className="pk-formula">P = (1 − (q/p)^5) / (1 − (q/p)^10)</div>,
      truth: ruinExact(ctx.cond),
      tolerance: 0.0005,
      unit: '',
    }),
  ],
  outcome: (ctx) => {
    const g = ruinRun(ctx.cond, ctx.seed);
    return {
      row: { share: g.share, exact: num(ctx, 'exact', ruinExact(ctx.cond)), steps: g.meanSteps },
      headline: (
        <p style={{ margin: 0 }}>
          With p = {ctx.cond} the gambler reached 10 in <strong>{(100 * g.share).toFixed(1)}%</strong> of games (exact {(100 * ruinExact(ctx.cond)).toFixed(1)}%). Games lasted {g.meanSteps.toFixed(1)} bets on average; the exact expected length is {ruinDuration(ctx.cond).toFixed(1)}.
        </p>
      ),
    };
  },
  columns: [
    { key: 'share', label: 'reached 10 (simulated)', digits: 3 },
    { key: 'exact', label: 'exact', digits: 3 },
    { key: 'steps', label: 'mean bets', digits: 1 },
  ],
  chart: (runs) =>
    condChart(runs, 'share', {
      xDomain: [0.4, 0.65],
      yDomain: [0, 1],
      xLabel: 'win probability per bet p',
      yLabel: 'P(reach 10 before 0)',
      curve: Array.from({ length: 26 }, (_, i) => 0.4 + i * 0.01).map((p) => [p, ruinExact(p)] as [number, number]),
    }),
});
