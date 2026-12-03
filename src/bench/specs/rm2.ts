import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { sqrt, exp, log10 } = Math;

/** Spearman–Brown: reliability of a k-item scale built from items of reliability 0.25. */
export const spearmanBrown = (k: number) => (k * 0.25) / (1 + (k - 1) * 0.25);
/** log10 of the chance of losing every copy when each of k independent copies fails with probability 0.01. */
export const logLoss = (k: number) => log10(0.01 ** k);
/** Storage (GB) for n participants at 12 GB each, kept in two copies. */
export const storage = (n: number) => 24 * n;
/** χ² goodness of fit for 100 coin tosses with 50 + x heads. */
export const chi2 = (x: number) => (2 * x * x) / 50;
/** Chance of at least one false positive across m independent tests at α = 0.05. */
export const familywise = (m: number) => 1 - 0.95 ** m;
/** Cohen's kappa with chance agreement 0.6. */
export const kappa6 = (po: number) => (po - 0.6) / 0.4;
/** Standard error of a mean with SD 12. */
export const se12 = (n: number) => 12 / sqrt(n);
/** z statistic for an estimate of 0.6 whose symmetric 95% CI has upper limit U. */
export const zFromCI = (U: number) => (0.6 * 1.96) / (U - 0.6);
/** E-value for a risk ratio RR > 1. */
export const eValue = (RR: number) => RR + sqrt(RR * (RR - 1));
/** z for a 0.3-point difference on a scale with SD 15, n per group. */
export const zTrivial = (n: number) => 0.3 / (15 * sqrt(2 / n));
/** Average sentence length of a 600-word abstract written in s sentences. */
export const wordsPer = (s: number) => 600 / s;
/** Pixels across a figure w inches wide at 600 dpi. */
export const pixels = (w: number) => 600 * w;
/** Poster letter size (pt) readable at d metres (1 inch per 10 feet, point size ≈ 1.4 × cap height). */
export const fontPoints = (d: number) => (d / 3.048) * 72 * 1.4;
/** Chance of seeing at least one adverse event that affects 1 in 2,000 people among n participants. */
export const atLeastOne = (n: number) => 1 - (1 - 1 / 2000) ** n;
/** Standard normal CDF (Abramowitz–Stegun erf approximation, error < 1.5e-7). */
export function phi(z: number): number {
  const x = z / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * exp(-x * x);
  return 0.5 * (1 + Math.sign(x) * y);
}
/** Power of a two-sided two-sample test at α = 0.05 for d = 0.3 and n per group. */
export const power3 = (n: number) => phi(0.3 * sqrt(n / 2) - 1.959964);
/** Share of dataset links still working after t years if 5% break each year. */
export const linksAlive = (t: number) => 0.95 ** t;
/** 95% margin of error for a 2% prevalence estimated from n survey respondents. */
export const moe2 = (n: number) => 1.96 * sqrt((0.02 * 0.98) / n);

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** Research Methodology benches, units 6–10. */
export const RM_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'rm-u6-6-1',
    title: 'Building a Scale',
    intro: 'Classify levels of measurement and lengthen a scale until it is reliable.',
    rounds: [
      sort('Which level of measurement is each?', ['Nominal', 'Ordinal', 'Interval', 'Ratio'], [
        ['Blood group', 0],
        ['Country of birth', 0],
        ['Agreement on a 5-point Likert item', 1],
        ['Finishing position in a race', 1],
        ['Temperature in °C', 2],
        ['Calendar year', 2],
        ['Reaction time in ms', 3],
        ['Mass in kg', 3],
      ], 'Stevens: names, order, equal intervals, a true zero.'),
      dial({
        prompt: r`Each item has reliability 0.25. By the Spearman–Brown formula a k-item scale has reliability $k\rho/(1+(k-1)\rho)$. Set k so the scale reaches **0.8**.`,
        label: 'k', unit: 'items', range: [1, 30], step: 1, start: 2,
        value: spearmanBrown, target: 0.8, tol: 0.02,
        readout: (k) => `reliability = ${fmt(spearmanBrown(k), 3)}`,
        reveal: (k) => `You chose ${k}. 12 × 0.25 / (1 + 11 × 0.25) = 3 / 3.75 = 0.8.`,
        plot: plot([1, 30], [0, 1], 'items k', 'scale reliability', spearmanBrown, [0.8]),
        why: 'Averaging items cancels their independent errors.',
      }),
      sort('Is each survey question well written?', ['Good', 'Flawed'], [
        ['In the past 7 days, on how many days did you exercise for 30 minutes or more?', 0],
        ['How many hours did you sleep last night?', 0],
        ['Don’t you agree that homework is too long?', 1],
        ['How satisfied are you with the food and the staff?', 1],
      ], 'Avoid leading and double-barrelled questions (Schwarz; Krosnick).'),
    ],
  },
  {
    id: 'rm-u6-6-2',
    title: 'Notebook and Backups',
    intro: 'Keep a notebook that someone else could follow, and back it up properly.',
    rounds: [
      pick('Which belong in a lab or computational notebook entry?', [
        ['The date and the aim of the session', true],
        ['Exact versions of software and reagents', true],
        ['Failed attempts and why they failed', true],
        ['Only the results that worked', false],
      ], 'Schnell: record everything needed to reproduce the work, including dead ends.'),
      dial({
        prompt: r`Each independent copy of your data has a 1% chance of being lost in a year. The chance of losing every copy is $0.01^k$. Set the number of copies k so that $\log_{10}$ of the loss probability is **−6** (one in a million).`,
        label: 'k', unit: 'copies', range: [1, 6], step: 1, start: 1,
        value: logLoss, target: -6, tol: 0.5,
        readout: (k) => `loss chance = 10^${fmt(logLoss(k), 0)}`,
        reveal: (k) => `You chose ${k}. 0.01³ = 10⁻⁶: the 3-2-1 rule (three copies, two media, one off site) keeps copies independent.`,
        plot: plot([1, 6], [-12, 0], 'copies k', 'log₁₀ loss chance', logLoss, [-6]),
        why: 'Copies only multiply safety if they fail independently, so one must be off site.',
      }),
      sort('Is each file name good practice?', ['Good', 'Poor'], [
        ['2026-03-14_plantA_height.csv', 0],
        ['2026-03-15_plantB_height.csv', 0],
        ['final FINAL v2 (copy).csv', 1],
        ['data.csv', 1],
      ], 'ISO dates sort in order; no spaces; say what the file holds.'),
    ],
  },
  {
    id: 'rm-u6-6-3',
    title: 'Planning the Data',
    intro: 'Estimate storage and match the FAIR principles.',
    rounds: [
      dial({
        prompt: r`Each participant produces 12 GB of raw recordings, kept in two copies. Set the number of participants so that storage is **960 GB**.`,
        label: 'n', unit: 'participants', range: [5, 100], step: 1, start: 10,
        value: storage, target: 960, tol: 6,
        readout: (n) => `storage = ${fmt(storage(n), 0)} GB`,
        reveal: (n) => `You chose ${n}. 24 GB × 40 = 960 GB.`,
        plot: plot([5, 100], [0, 2400], 'participants', 'storage (GB)', storage, [960]),
        why: 'A data management plan estimates volume before the first recording.',
      }),
      match('Match each FAIR principle with a practice.', [
        ['Findable', 'A persistent identifier such as a DOI'],
        ['Accessible', 'Retrievable by a standard protocol'],
        ['Interoperable', 'Open formats and shared vocabularies'],
        ['Reusable', 'A clear licence and provenance'],
      ], 'Wilkinson and colleagues set out the FAIR principles.'),
      order('Order the data life cycle.', ['Plan', 'Collect', 'Process and analyse', 'Preserve', 'Share and reuse'], 'Michener: plan for every stage before collecting.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'rm-u7-7-1',
    title: 'Which Test?',
    intro: 'Match questions to analyses and find how far a count must drift to look surprising.',
    rounds: [
      match('Match each question with a standard analysis.', [
        ['Do two independent groups differ in mean score?', 'Two-sample t-test'],
        ['Is a coin fair, given 100 tosses?', 'Chi-square goodness of fit'],
        ['Is height linearly related to arm span?', 'Correlation and regression'],
        ['Do three diets differ in mean weight loss?', 'One-way ANOVA'],
        ['Do the same people score differently before and after?', 'Paired t-test'],
      ], 'The design and the variable types choose the test.'),
      dial({
        prompt: r`A coin gives 50 + x heads in 100 tosses. The chi-square statistic is $2x^2/50$. Set x so that $\chi^2=$ **4**.`,
        label: 'x', unit: 'extra heads', range: [0, 30], step: 1, start: 2,
        value: chi2, target: 4, tol: 0.2,
        readout: (x) => `χ² = ${fmt(chi2(x), 2)}`,
        reveal: (x) => `You chose ${x}. 2 × 10² / 50 = 4, just above the 5% critical value 3.84 (1 df).`,
        plot: plot([0, 30], [0, 20], 'extra heads x', 'χ²', chi2, [4]),
        why: '60 heads in 100 is borderline evidence against a fair coin.',
      }),
      sort('Is each analysis choice sound?', ['Sound', 'Unsound'], [
        ['Choosing the test in the protocol before seeing data', 0],
        ['Using a paired test for before–after data on the same people', 0],
        ['Running several tests and reporting only the significant one', 1],
        ['Taking the mean of nominal codes such as 1 = red, 2 = blue', 1],
      ], 'Plan the analysis; respect the level of measurement.'),
    ],
  },
  {
    id: 'rm-u7-7-2',
    title: 'Many Tests, Few Truths',
    intro: 'Watch false positives accumulate and order the Benjamini–Hochberg procedure.',
    rounds: [
      dial({
        prompt: r`With m independent tests of true nulls at $\alpha=0.05$, the chance of at least one false positive is $1-0.95^m$. Set m so this is **0.40**.`,
        label: 'm', unit: 'tests', range: [1, 60], step: 1, start: 1,
        value: familywise, target: 0.4, tol: 0.02,
        readout: (m) => `P(≥1 false positive) = ${fmt(familywise(m), 3)}`,
        reveal: (m) => `You chose ${m}. 1 − 0.95¹⁰ ≈ 0.401.`,
        plot: plot([1, 60], [0, 1], 'number of tests m', 'familywise error', familywise, [0.4]),
        why: 'Simmons and colleagues showed how flexible analysis inflates false positives far above 5%.',
      }),
      order('Order the Benjamini–Hochberg procedure.', [
        'Sort the m p-values from smallest to largest',
        'Compare the i-th smallest with (i/m) × q',
        'Find the largest i whose p-value is below its threshold',
        'Reject that hypothesis and all with smaller p-values',
      ], 'It controls the expected share of false discoveries.'),
      pick('Which statements follow the ASA statement on p-values?', [
        ['A p-value does not measure the size of an effect', true],
        ['Conclusions should not rest only on whether p passes 0.05', true],
        ['p is the probability that the null hypothesis is true', false],
        ['p > 0.05 shows there is no effect', false],
      ], 'Wasserstein and Lazar; Greenland and colleagues list common misreadings.'),
    ],
  },
  {
    id: 'rm-u7-7-3',
    title: 'Coding Interviews',
    intro: 'Order thematic analysis and check how consistently two coders agree.',
    rounds: [
      order('Order the phases of thematic analysis.', [
        'Familiarise yourself with the data',
        'Generate initial codes',
        'Search for themes',
        'Review themes',
        'Define and name themes',
        'Write the report',
      ], 'Braun and Clarke’s six phases (in practice you move back and forth).'),
      dial({
        prompt: r`Two coders would agree 60% of the time by chance. Cohen’s $\kappa=(p_o-0.6)/0.4$. Set the observed agreement so that $\kappa=$ **0.75**.`,
        label: 'pₒ', range: [0.6, 1], step: 0.01, start: 0.7,
        value: kappa6, target: 0.75, tol: 0.02,
        readout: (p) => `κ = ${fmt(kappa6(p), 3)}`,
        reveal: (p) => `You chose ${p}. (0.9 − 0.6) / 0.4 = 0.75: 90% raw agreement.`,
        plot: plot([0.6, 1], [0, 1], 'observed agreement', 'κ', kappa6, [0.75]),
        why: 'When categories are lopsided, chance agreement is high and raw agreement flatters.',
      }),
      match('Match each quality criterion with a practice (Tracy’s big-tent criteria).', [
        ['Rich rigour', 'Enough data, time in the field and careful analysis'],
        ['Sincerity', 'Reflexivity about the researcher’s own influence'],
        ['Credibility', 'Thick description and member reflections'],
        ['Ethical', 'Care for participants beyond the consent form'],
      ], 'Qualitative quality has its own criteria.'),
    ],
  },
  {
    id: 'rm-u7-7-4',
    title: 'Error Bars That Mean Something',
    intro: 'Choose good plots and size an error bar.',
    rounds: [
      match('Match each error bar with what it shows.', [
        ['± 1 SD', 'Spread of individual values'],
        ['± 1 SE', 'Uncertainty in the mean, about a 68% interval'],
        ['95% CI', 'A range that would capture the mean in 95% of repeated studies'],
        ['Range', 'Smallest to largest value'],
      ], 'Always say which error bar you drew.'),
      dial({
        prompt: r`Scores have SD 12. Set the group size n so that the standard error of the mean is **1.5**.`,
        label: 'n', range: [4, 200], step: 1, start: 9,
        value: se12, target: 1.5, tol: 0.05,
        readout: (n) => `SE = ${fmt(se12(n), 3)}`,
        reveal: (n) => `You chose ${n}. (12 / 1.5)² = 64.`,
        plot: plot([4, 200], [0, 6], 'group size n', 'SE', se12, [1.5]),
        why: 'SE bars shrink with n; SD bars do not.',
      }),
      sort('Is each plotting choice good?', ['Good', 'Poor'], [
        ['Show every data point for small samples', 0],
        ['Use a perceptually uniform colour map', 0],
        ['A bar chart of means for n = 5 per group with no points', 1],
        ['A rainbow colour map for a continuous variable', 1],
      ], 'Weissgerber and colleagues; Crameri and colleagues.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'rm-u8-8-1',
    title: 'Report, Then Interpret',
    intro: 'Separate results from discussion and read a p-value off a confidence interval.',
    rounds: [
      sort('Does each sentence belong in Results or Discussion?', ['Results', 'Discussion'], [
        ['Mean recall was 6.1 points higher in the practice group (95% CI 3.2 to 9.0)', 0],
        ['Twelve of 120 participants withdrew before the second session', 0],
        ['This suggests retrieval strengthens memory more than re-reading', 1],
        ['Unlike earlier studies, we tested after one week rather than one day', 1],
      ], 'Results report; the discussion interprets.'),
      dial({
        prompt: r`An estimate of 0.6 has a symmetric 95% CI from $1.2-U$ to U. Then $\text{SE}=(U-0.6)/1.96$ and $z=0.6/\text{SE}$. Set U so that $z=$ **1.96**.`,
        label: 'U', range: [0.7, 2], step: 0.01, start: 0.8,
        value: zFromCI, target: 1.96, tol: 0.05,
        readout: (U) => `z = ${fmt(zFromCI(U), 3)}`,
        reveal: (U) => `You chose ${U}. U = 1.2 makes the interval 0 to 1.2: a 95% CI that just touches 0 means p = 0.05.`,
        plot: plot([0.7, 2], [0, 8], 'upper CI limit U', 'z', zFromCI, [1.96]),
        why: 'Altman and Bland show how to recover a P value from a confidence interval.',
      }),
      order('Order a discussion section (one common structure).', [
        'Restate the main finding',
        'Compare it with earlier work',
        'Discuss strengths and limitations',
        'State implications and next questions',
      ], 'Mensh and Kording: end by saying what the work means.'),
    ],
  },
  {
    id: 'rm-u8-8-2',
    title: 'Owning the Limitations',
    intro: 'Name biases and ask how strong an unmeasured confounder would need to be.',
    rounds: [
      sort('Which kind of bias is each?', ['Selection', 'Information', 'Confounding'], [
        ['Only volunteers who like exercise joined the study', 0],
        ['Sicker patients dropped out of one arm', 0],
        ['People with the disease remember past exposures better', 1],
        ['Assessors who knew the group scored outcomes differently', 1],
        ['Smokers drink more coffee, and smoking causes the disease', 2],
        ['Healthier people both take vitamins and exercise more', 2],
      ], 'Who got in, how things were measured, or a third variable (Sackett catalogued many).'),
      dial({
        prompt: r`The E-value for an observed risk ratio RR is $RR+\sqrt{RR(RR-1)}$. Set RR so the E-value is about **3.41**.`,
        label: 'RR', range: [1.05, 5], step: 0.05, start: 4,
        value: eValue, target: 3.41, tol: 0.05,
        readout: (v) => `E-value = ${fmt(eValue(v), 3)}`,
        reveal: (v) => `You chose ${v}. RR = 2 gives 2 + √2 ≈ 3.41: an unmeasured confounder would need risk ratios of 3.41 with both exposure and outcome to explain it away.`,
        plot: plot([1.05, 5], [1, 10], 'observed risk ratio', 'E-value', eValue, [3.41]),
        why: 'VanderWeele and Ding introduced the E-value as a plain-language sensitivity analysis.',
      }),
      pick('Which make a good limitations paragraph?', [
        ['Saying which direction each bias would push the result', true],
        ['Saying how the limitation could be fixed in future work', true],
        ['Listing every possible flaw with no assessment', false],
        ['Hiding limitations so reviewers do not notice', false],
      ], 'Explain the likely size and direction, not just the existence.'),
    ],
  },
  {
    id: 'rm-u8-8-3',
    title: 'Significant but Trivial',
    intro: 'See how a huge sample makes a tiny effect “significant”, and weigh causal claims.',
    rounds: [
      dial({
        prompt: r`Two groups differ by 0.3 points on a scale with SD 15 (d = 0.02). Then $z=0.3/(15\sqrt{2/n})$. Set n per group so that $z=$ **1.96**.`,
        label: 'n', unit: 'per group', range: [1000, 50000], step: 100, start: 2000,
        value: zTrivial, target: 1.96, tol: 0.05,
        readout: (n) => `z = ${fmt(zTrivial(n), 3)}`,
        reveal: (n) => `You chose ${n}. About 19,200 per group make a 0.3-point difference “significant”, though it matters to no one.`,
        plot: plot([1000, 50000], [0, 4], 'n per group', 'z', zTrivial, [1.96]),
        why: 'Statistical significance is not practical importance; report the effect size and its interval.',
      }),
      sort('Is each conclusion justified by an observational study?', ['Justified', 'Overclaims'], [
        ['Coffee drinking was associated with lower mortality', 0],
        ['After adjustment for age and smoking, the association remained', 0],
        ['Coffee prevents death', 1],
        ['Everyone should drink three cups a day', 1],
      ], 'Match the verb to the design.'),
      match('Match each Bradford Hill consideration with an example.', [
        ['Strength', 'Smokers had about ten times the lung cancer rate'],
        ['Dose–response', 'Risk rose with cigarettes per day'],
        ['Temporality', 'Exposure came before the disease'],
        ['Consistency', 'Seen in many populations and designs'],
      ], 'Hill offered these as considerations, not a checklist.'),
    ],
  },
  /* ---------------- Unit 9 ---------------- */
  {
    id: 'rm-u9-9-1',
    title: 'Shaping the Paper',
    intro: 'Place content in IMRaD and tighten long sentences.',
    rounds: [
      sort('Which IMRaD section does each belong in?', ['Introduction', 'Methods', 'Results', 'Discussion'], [
        ['The gap in what is known', 0],
        ['The aim of this study', 0],
        ['How participants were randomised', 1],
        ['The software and version used for analysis', 1],
        ['Table of baseline characteristics', 2],
        ['The main effect and its confidence interval', 2],
        ['How the findings fit earlier work', 3],
        ['Limitations of the study', 3],
      ], 'Why, how, what, and what it means.'),
      dial({
        prompt: r`A 600-word abstract draft averages 30 words per sentence. Set the number of sentences so the average falls to **20**.`,
        label: 's', unit: 'sentences', range: [5, 60], step: 1, start: 10,
        value: wordsPer, target: 20, tol: 0.5,
        readout: (s) => `words per sentence = ${fmt(wordsPer(s), 1)}`,
        reveal: (s) => `You chose ${s}. 600 / 30 = 20 words per sentence.`,
        plot: plot([5, 60], [0, 120], 'sentences', 'words per sentence', wordsPer, [20]),
        why: 'Shorter sentences keep subject and verb close together.',
      }),
      order('Order the abstract’s parts (structured abstract).', ['Background', 'Methods', 'Results', 'Conclusions'], 'The abstract mirrors the paper.'),
    ],
  },
  {
    id: 'rm-u9-9-2',
    title: 'Figures That Print',
    intro: 'Size a figure for print and choose between figures and tables.',
    rounds: [
      dial({
        prompt: r`Line art needs 600 dpi. Set the printed width w (inches) so the figure is **2,100 pixels** wide.`,
        label: 'w', unit: 'inches', range: [1, 10], step: 0.1, start: 7,
        value: pixels, target: 2100, tol: 10,
        readout: (w) => `${fmt(pixels(w), 0)} px`,
        reveal: (w) => `You chose ${w}. 2,100 / 600 = 3.5 inches, a typical single-column width.`,
        plot: plot([1, 10], [0, 6000], 'width (inches)', 'pixels', pixels, [2100]),
        why: 'Pixels = inches × dpi.',
      }),
      sort('Figure or table?', ['Figure', 'Table'], [
        ['Showing a trend over 20 time points', 0],
        ['Showing the spread of individual values by group', 0],
        ['Exact baseline values for 12 variables', 1],
        ['Precise coefficients from several models', 1],
      ], 'Figures for patterns, tables for exact values.'),
      pick('Which are acceptable image edits?', [
        ['Adjusting brightness uniformly across the whole image', true],
        ['Cropping, with the crop stated in the legend', true],
        ['Removing a band from a blot', false],
        ['Reusing one image to stand for two conditions', false],
      ], 'Bik and colleagues found inappropriate duplication in about 4% of papers they screened.'),
    ],
  },
  {
    id: 'rm-u9-9-3',
    title: 'When to Cite',
    intro: 'Decide what needs a citation, order a paraphrase, and recognise styles.',
    rounds: [
      sort('Does each need a citation?', ['Cite', 'No citation needed'], [
        ['A statistic on how many adults sleep under six hours', 0],
        ['A direct quotation from an interview study', 0],
        ['A theory you summarise in your own words', 0],
        ['Water boils at 100 °C at sea level', 1],
        ['Your own results', 1],
        ['Paris is the capital of France', 1],
      ], 'Cite facts, ideas and words that came from someone else.'),
      order('Order a sound way to paraphrase.', [
        'Read the passage until you understand it',
        'Close the source',
        'Write the idea in your own words and structure',
        'Check against the source for accuracy and unintended copying',
        'Add the citation',
      ], 'Paraphrase still needs a citation.'),
      match('Match each citation style with its in-text form.', [
        ['APA', '(Smith, 2020)'],
        ['Vancouver', 'A bracketed number such as [3]'],
        ['Harvard', 'Smith (2020) in author–date form'],
        ['Chicago notes', 'A superscript note number'],
      ], 'Author–date or numbered.'),
    ],
  },
  {
    id: 'rm-u9-9-4',
    title: 'Talks and Posters',
    intro: 'Size poster text for its reading distance and structure a talk.',
    rounds: [
      dial({
        prompt: r`By a signage rule of thumb (1 inch of letter height per 10 feet, point size ≈ 1.4 × capital height), text read at d metres needs about $33.07d$ pt. Set d so the size is **66 pt**.`,
        label: 'd', unit: 'm', range: [0.5, 8], step: 0.1, start: 6,
        value: fontPoints, target: 66, tol: 2,
        readout: (d) => `${fmt(fontPoints(d), 1)} pt`,
        reveal: (d) => `You chose ${d}. 66 / 33.07 ≈ 2 m: a title size, while body text read at under 1 m can be 24–32 pt.`,
        plot: plot([0.5, 8], [0, 280], 'reading distance (m)', 'point size', fontPoints, [66]),
        why: 'Size text for the distance it is read from.',
      }),
      pick('Which follow ten simple rules for talks and posters?', [
        ['Have one take-home message', true],
        ['Practise the talk and keep to time', true],
        ['Use the poster title to state the main finding', true],
        ['Paste the whole paper onto the poster', false],
      ], 'Bourne; Erren and Bourne.'),
      order('Order a 10-minute talk.', [
        'The question and why it matters',
        'What you did',
        'What you found',
        'What it means and the take-home message',
      ], 'Tell a story with one message.'),
    ],
  },
  /* ---------------- Unit 10 ---------------- */
  {
    id: 'rm-u10-10-1',
    title: 'Before You Start',
    intro: 'Match ethical principles to practice and see how big a study must be to notice rare harms.',
    rounds: [
      match('Match each Belmont principle with a practice.', [
        ['Respect for persons', 'Informed, voluntary consent'],
        ['Beneficence', 'Minimise risks and maximise benefits'],
        ['Justice', 'Fair selection of who bears the burdens'],
      ], 'The Belmont Report’s three principles.'),
      dial({
        prompt: r`A side effect affects 1 person in 2,000. The chance that a study of n people sees at least one case is $1-(1-1/2000)^n$. Set n so the chance is **0.5**.`,
        label: 'n', unit: 'participants', range: [100, 5000], step: 10, start: 100,
        value: atLeastOne, target: 0.5, tol: 0.01,
        readout: (n) => `P(≥1 case) = ${fmt(atLeastOne(n), 3)}`,
        reveal: (n) => `You chose ${n}. About 1,390 people give an even chance of seeing one case; the “rule of three” says about 6,000 are needed for 95%.`,
        plot: plot([100, 5000], [0, 1], 'participants n', 'P(at least one case)', atLeastOne, [0.5]),
        why: 'Trials are too small to rule out rare harms, so monitoring continues after approval.',
      }),
      pick('Which belong in a consent form?', [
        ['The purpose of the study and what participants will do', true],
        ['Foreseeable risks and benefits', true],
        ['That participants may withdraw at any time without penalty', true],
        ['A promise that the treatment will work', false],
      ], 'The Declaration of Helsinki sets out what consent requires.'),
    ],
  },
  {
    id: 'rm-u10-10-2',
    title: 'Will It Replicate?',
    intro: 'Size a study for replication and sort reproducibility terms.',
    rounds: [
      dial({
        prompt: r`For a true effect d = 0.3, a two-sample test at $\alpha=0.05$ has power $\Phi(0.3\sqrt{n/2}-1.96)$. Set n per group so that power is **0.8**.`,
        label: 'n', unit: 'per group', range: [10, 400], step: 1, start: 25,
        value: power3, target: 0.8, tol: 0.01,
        readout: (n) => `power = ${fmt(power3(n), 3)}`,
        reveal: (n) => `You chose ${n}. About 175 per group; with 25 per group power is only about 0.18.`,
        plot: plot([10, 400], [0, 1], 'n per group', 'power', power3, [0.8]),
        why: 'Underpowered originals and replications both make the record unreliable (Button and colleagues).',
      }),
      match('Match each term with its meaning.', [
        ['Reproducible', 'Same data and code give the same result'],
        ['Replicable', 'New data from a new study give a consistent result'],
        ['Robust', 'Different reasonable analyses give the same conclusion'],
        ['Generalisable', 'Holds in other populations and settings'],
      ], 'The terms are used inconsistently; define them when you use them.'),
      sort('Does each practice help or harm reproducibility?', ['Helps', 'Harms'], [
        ['Sharing analysis scripts under version control', 0],
        ['Recording random seeds', 0],
        ['Publishing null results', 0],
        ['Stopping data collection when p dips below 0.05', 1],
        ['Editing data by hand in a spreadsheet without a record', 1],
        ['Reporting only the outcome that worked', 1],
      ], 'Sandve; Munafò and colleagues; Head and colleagues on p-hacking.'),
    ],
  },
  {
    id: 'rm-u10-10-3',
    title: 'Opening the Work',
    intro: 'Match open-science practices to their purpose and see why links rot.',
    rounds: [
      match('Match each open practice with what it prevents or provides.', [
        ['Preregistration', 'Separates planned from exploratory analyses'],
        ['Registered report', 'Acceptance decided before results are known'],
        ['Open data', 'Lets others check and reuse the data'],
        ['Preprint', 'Early access before peer review'],
      ], 'Nosek and colleagues: preregistration makes the distinction visible.'),
      dial({
        prompt: r`If 5% of links to data on personal websites break each year, a fraction $0.95^t$ still work after t years. Set t so that about **60%** still work.`,
        label: 't', unit: 'years', range: [1, 30], step: 1, start: 2,
        value: linksAlive, target: 0.6, tol: 0.01,
        readout: (t) => `${fmt(100 * linksAlive(t), 1)}% working`,
        reveal: (t) => `You chose ${t}. 0.95¹⁰ ≈ 0.599: a repository with a DOI does not depend on one website surviving.`,
        plot: plot([1, 30], [0, 1], 'years t', 'links still working', linksAlive, [0.6]),
        why: 'The 5% rate is an illustration; the lesson is to deposit data where identifiers persist.',
      }),
      sort('Which kind of open access is each?', ['Gold', 'Green', 'Closed'], [
        ['Published open in the journal under a CC BY licence', 0],
        ['Published open in a fully open-access journal', 0],
        ['Accepted manuscript placed in a university repository', 1],
        ['Preprint version posted on an archive server', 1],
        ['Readable only with a subscription', 2],
      ], 'Piwowar and colleagues measured how common each route is.'),
    ],
  },
  {
    id: 'rm-u10-10-4',
    title: 'Integrity and Reflection',
    intro: 'Sort misconduct from questionable practice, and size a survey of integrity.',
    rounds: [
      sort('Which is each?', ['Misconduct', 'Questionable practice', 'Good practice'], [
        ['Inventing data points', 0],
        ['Copying text without attribution', 0],
        ['Dropping outliers after seeing which choice gives p < 0.05', 1],
        ['Giving authorship to someone who did no work', 1],
        ['Reporting all outcomes measured', 2],
        ['Correcting an error publicly once found', 2],
      ], 'Fabrication, falsification and plagiarism are misconduct (Steneck).'),
      dial({
        prompt: r`Fanelli’s meta-analysis put the share of scientists admitting fabrication or falsification at about 2%. A survey estimating a 2% rate has 95% margin of error $1.96\sqrt{0.02\times0.98/n}$. Set n so the margin is **±0.5 percentage points**.`,
        label: 'n', unit: 'respondents', range: [200, 6000], step: 10, start: 200,
        value: moe2, target: 0.005, tol: 0.0002,
        readout: (n) => `MoE = ±${fmt(100 * moe2(n), 2)} points`,
        reveal: (n) => `You chose ${n}. (1.96 / 0.005)² × 0.0196 ≈ 3,012 respondents.`,
        plot: plot([200, 6000], [0, 0.025], 'respondents n', 'margin of error', moe2, [0.005]),
        why: 'Rare behaviours need large samples for a precise estimate, and self-report likely underestimates them.',
      }),
      match('Match each CRediT role with a contribution.', [
        ['Conceptualization', 'Formulating the research goals'],
        ['Formal analysis', 'Applying statistical techniques to the data'],
        ['Writing – original draft', 'Writing the first version of the paper'],
        ['Supervision', 'Oversight and mentorship of the work'],
      ], 'Allen and colleagues proposed this taxonomy of contributor roles.'),
    ],
  },
];
