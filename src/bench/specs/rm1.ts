import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;
const { sqrt, log } = Math;

/** Standard error of a proportion near 0.5 measured on n observations. */
export const seHalf = (n: number) => 0.5 / sqrt(n);
/** Fraction of research that survives three stages that each lose a fraction w. */
export const survive3 = (w: number) => (1 - w) ** 3;
/** Positive predictive value of a significant finding: power 0.8, α 0.05, prior odds R. */
export const ppv = (R: number) => (0.8 * R) / (0.8 * R + 0.05);
/** Weeks needed to recruit 120 participants at a rate of r per week. */
export const weeks = (rate: number) => 120 / rate;
/** Participants per group for 80% power, two-sided α = 0.05, standardised effect d. */
export const nPerGroup = (d: number) => (2 * (1.959964 + 0.841621) ** 2) / d ** 2;
/** Design effect for clusters of size m with intraclass correlation 0.1. */
export const deff = (m: number) => 1 + (m - 1) * 0.1;
/** Precision of a search that finds 36 relevant papers among N hits. */
export const precision = (N: number) => 36 / N;
/** Minutes to triage 200 papers: 5-minute first pass for all, 60-minute second pass for a fraction f. */
export const triage = (f: number) => 200 * 5 + 200 * 60 * f;
/** Fixed-effect pooled estimate of study A (0.4, SE 0.1) and study B (0.1, SE s). */
export const pooled = (s: number) => (0.4 / 0.01 + 0.1 / s ** 2) / (1 / 0.01 + 1 / s ** 2);
/** Doubling time (years) of a literature growing g% per year. */
export const doubling = (g: number) => log(2) / log(1 + g / 100);
/** Expected false positives among 200 tests of true null hypotheses at level α. */
export const falsePos = (a: number) => 200 * a;
/** Total effect with direct effect 0.2 and path a = 0.5 through a mediator with path b. */
export const totalEffect = (b: number) => 0.2 + 0.5 * b;
/** Logistic growth: years to rise from 1% to 50% of capacity at rate r. */
export const halfTime = (rate: number) => log(99) / rate;
/** Standard error of a difference in means, SD 10, n per group. */
export const seDiff = (n: number) => sqrt(200 / n);
/** Odds ratio when a fraction p of cases and half the controls were exposed. */
export const oddsRatio = (p: number) => p / (1 - p);
/** 95% margin of error of a proportion near 0.5 with n respondents. */
export const moe = (n: number) => 1.96 * sqrt(0.25 / n);
/** Cohen's kappa with chance agreement 0.5. */
export const kappaHalf = (po: number) => (po - 0.5) / 0.5;

const plot = (x: [number, number], y: [number, number], xLabel: string, yLabel: string, f: (v: number) => number, guides: number[]) => ({
  x, y, xLabel, yLabel, series: () => [curve(f, x[0], x[1])], dots: (v: number): [number, number][] => [[v, f(v)]], guides,
});

/** Research Methodology benches, units 1–5. */
export const RM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'rm-u1-1-1',
    title: 'What Kind of Study?',
    intro: 'Classify research by purpose and data, and see why a handful of observations proves little.',
    rounds: [
      sort('What is the main purpose of each study?', ['Descriptive', 'Correlational', 'Experimental'], [
        ['Measuring how many students own a laptop', 0],
        ['Recording the average sleep of first-year students', 0],
        ['Checking whether screen time and sleep go together', 1],
        ['Relating rainfall to crop yield across farms', 1],
        ['Randomly assigning plants to fertiliser or none', 2],
        ['Randomly assigning students to two study methods', 2],
      ], 'Describe, relate, or intervene with random assignment.'),
      dial({
        prompt: r`You estimate a proportion near 0.5. Its standard error is $0.5/\sqrt n$. Set the number of observations n so the standard error is **0.05**.`,
        label: 'n', unit: 'observations', range: [10, 400], step: 10, start: 20,
        value: seHalf, target: 0.05, tol: 0.004,
        readout: (n) => `SE = ${fmt(seHalf(n), 4)}`,
        reveal: (n) => `You chose ${n}. (0.5 / 0.05)² = 100 observations. Ten observations give an SE of 0.16, so a 7-out-of-10 result is weak evidence.`,
        plot: plot([10, 400], [0, 0.17], 'observations n', 'standard error', seHalf, [0.05]),
        why: 'Tversky and Kahneman called the habit of trusting small samples “the law of small numbers”.',
      }),
      pick('Which statements are true?', [
        ['Qualitative research can be systematic and checkable', true],
        ['A correlation alone cannot show which variable causes the other', true],
        ['An opinion article counts as research if it is well written', false],
        ['Applied research never produces general knowledge', false],
      ], 'Research is systematic and open to checking.'),
    ],
  },
  {
    id: 'rm-u1-1-2',
    title: 'Around the Research Cycle',
    intro: 'Put the cycle in order and see how losses at each stage compound.',
    rounds: [
      order('Order the stages of a research project.', [
        'Read the literature and find a gap',
        'State a question and hypothesis',
        'Design the study and write the protocol',
        'Collect and analyse the data',
        'Interpret, write up and share',
      ], 'Each stage feeds the next, and the write-up raises new questions.'),
      dial({
        prompt: r`Suppose a fraction w of research is lost at each of three stages: poor design, non-publication, and unusable reporting. The useful fraction is $(1-w)^3$. Set w so that only **12.5%** survives.`,
        label: 'w', range: [0, 0.8], step: 0.01, start: 0.1,
        value: survive3, target: 0.125, tol: 0.01,
        readout: (w) => `surviving = ${fmt(survive3(w), 3)}`,
        reveal: (w) => `You chose ${w}. 0.5³ = 0.125: losing half at each of three stages wastes 87.5% overall.`,
        plot: plot([0, 0.8], [0, 1], 'loss per stage w', 'useful fraction', survive3, [0.125]),
        why: 'Chalmers and Glasziou used this compounding argument to estimate that most research investment is avoidably wasted.',
      }),
      sort('Is each practice sound or a problem?', ['Sound', 'Problem'], [
        ['Writing the hypothesis down before collecting data', 0],
        ['Checking a systematic review before starting a trial', 0],
        ['Presenting a hypothesis made up after seeing the results as if planned', 1],
        ['Leaving a null result unpublished', 1],
      ], 'HARKing and unpublished nulls distort the record.'),
    ],
  },
  {
    id: 'rm-u1-1-3',
    title: 'How Believable Is a Finding?',
    intro: 'Rank kinds of evidence and find how prior odds change what “significant” means.',
    rounds: [
      order('Order these designs from weakest to strongest evidence for a treatment effect (other things equal).', [
        'Expert opinion',
        'Case series',
        'Cohort study',
        'Randomised controlled trial',
        'Systematic review of randomised trials',
      ], 'Evidence hierarchies are a starting point; GRADE also weighs bias, imprecision and consistency.'),
      dial({
        prompt: r`With power 0.8 and $\alpha=0.05$, the probability that a significant result is true is $\text{PPV}=0.8R/(0.8R+0.05)$, where R is the prior odds that the tested hypothesis is true. Set R so that PPV = **0.8**.`,
        label: 'R', range: [0.01, 2], step: 0.01, start: 1,
        value: ppv, target: 0.8, tol: 0.01,
        readout: (R) => `PPV = ${fmt(ppv(R), 3)}`,
        reveal: (R) => `You chose ${R}. 0.16R = 0.04 gives R = 0.25 (one true hypothesis for every four false).`,
        plot: plot([0.01, 2], [0, 1], 'prior odds R', 'PPV', ppv, [0.8]),
        why: 'Ioannidis showed that long-shot hypotheses make most “significant” results false, even with good power.',
      }),
      match('Match each idea with its author.', [
        ['Strong inference', 'Platt'],
        ['Multiple working hypotheses', 'Chamberlin'],
        ['Why most published findings are false', 'Ioannidis'],
        ['Falsifiability', 'Popper'],
      ], 'Competing hypotheses and tests that could fail.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'rm-u2-2-1',
    title: 'Narrowing a Topic',
    intro: 'Turn topics into questions and check one for feasibility.',
    rounds: [
      sort('Is each a topic or a researchable question?', ['Topic', 'Question'], [
        ['Social media and teenagers', 0],
        ['Climate change', 0],
        ['Sleep', 0],
        ['Does banning phones in class change test scores in Year 9?', 1],
        ['How does soil pH affect germination rate of cress?', 1],
        ['What do nurses report as barriers to hand hygiene?', 1],
      ], 'A question names the population, variables and outcome.'),
      dial({
        prompt: r`A study needs 120 participants and must recruit within **10 weeks**. Set the recruitment rate (participants per week).`,
        label: 'rate', unit: 'per week', range: [4, 30], step: 1, start: 5,
        value: weeks, target: 10, tol: 0.3,
        readout: (v) => `weeks = ${fmt(weeks(v), 1)}`,
        reveal: (v) => `You chose ${v}. 120 / 12 = 10 weeks.`,
        plot: plot([4, 30], [0, 30], 'participants per week', 'weeks', weeks, [10]),
        why: 'Feasibility (the F in FINER) is often the first thing to fail.',
      }),
      match('Match each FINER criterion with its check.', [
        ['Feasible', 'Enough participants, time and money'],
        ['Interesting', 'Someone wants the answer'],
        ['Novel', 'Adds to what is known'],
        ['Ethical', 'Risks are acceptable and consent is possible'],
        ['Relevant', 'Could change practice or theory'],
      ], 'FINER, as taught in clinical research design.'),
    ],
  },
  {
    id: 'rm-u2-2-2',
    title: 'Making It Answerable',
    intro: 'Fill in PICO and see how the effect you care about sets the sample size.',
    rounds: [
      match('Match each PICO element for “Does daily vitamin D reduce colds in office workers compared with placebo?”', [
        ['Population', 'Office workers'],
        ['Intervention', 'Daily vitamin D'],
        ['Comparison', 'Placebo'],
        ['Outcome', 'Number of colds'],
      ], 'PICO makes a clinical question specific.'),
      dial({
        prompt: r`For 80% power at two-sided $\alpha=0.05$, each group needs about $n=2(1.96+0.84)^2/d^2$ participants. Set the standardised effect d so that n is about **63** per group.`,
        label: 'd', range: [0.1, 1], step: 0.01, start: 0.2,
        value: nPerGroup, target: 62.8, tol: 1.5,
        readout: (d) => `n per group = ${fmt(nPerGroup(d), 1)}`,
        reveal: (d) => `You chose ${d}. d = 0.5 (a “medium” effect) needs about 63 per group; d = 0.2 needs about 393.`,
        plot: plot([0.1, 1], [0, 400], 'effect size d', 'n per group', nPerGroup, [62.8]),
        why: 'Cohen’s power primer tabulates about 64 per group for d = 0.5 (the t-test version of this normal approximation).',
      }),
      sort('Is each outcome well defined?', ['Well defined', 'Vague'], [
        ['Systolic blood pressure after 12 weeks, mmHg', 0],
        ['Number of days absent in one term', 0],
        ['Whether students feel better', 1],
        ['General health', 1],
      ], 'A measurable outcome with a time point.'),
    ],
  },
  {
    id: 'rm-u2-2-3',
    title: 'Clusters and Investigative Questions',
    intro: 'See how clustering inflates the sample you need, and classify statistical questions.',
    rounds: [
      sort('What kind of investigative question is each?', ['Summary', 'Comparison', 'Relationship'], [
        ['What is the typical commute time of students at this school?', 0],
        ['What proportion of trees in the park are oaks?', 0],
        ['Do Year 12 students sleep less than Year 9 students?', 1],
        ['Are reaction times faster with the dominant hand?', 1],
        ['Is arm span related to height?', 2],
        ['Does study time predict exam score?', 2],
      ], 'One variable, a variable across groups, or two variables together.'),
      dial({
        prompt: r`Pupils are sampled in whole classes of size m. With intraclass correlation 0.1 the design effect is $1+(m-1)\times0.1$. Set m so that the design effect is **3.4**.`,
        label: 'm', unit: 'pupils per class', range: [2, 50], step: 1, start: 5,
        value: deff, target: 3.4, tol: 0.1,
        readout: (m) => `design effect = ${fmt(deff(m), 2)}`,
        reveal: (m) => `You chose ${m}. 1 + 24 × 0.1 = 3.4 at m = 25: a class sample needs 3.4 times as many pupils.`,
        plot: plot([2, 50], [1, 6], 'class size m', 'design effect', deff, [3.4]),
        why: 'Pupils in one class resemble each other, so each adds less new information.',
      }),
      order('Order the statistical enquiry cycle (PPDAC).', ['Problem', 'Plan', 'Data', 'Analysis', 'Conclusion'], 'Wild and Pfannkuch describe this cycle.'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'rm-u3-3-1',
    title: 'Searching Well',
    intro: 'Build Boolean searches and balance recall against precision.',
    rounds: [
      match('Match each search with what it finds.', [
        ['sleep AND adolescents', 'Records with both words'],
        ['adolescent OR teenager', 'Records with either word'],
        ['caffeine NOT coffee', 'Caffeine records without coffee'],
        ['adolescen*', 'Adolescent, adolescents, adolescence'],
        ['"sleep quality"', 'The exact phrase'],
      ], 'AND narrows, OR widens, NOT excludes.'),
      dial({
        prompt: r`A search finds 36 of the 40 relevant papers (recall 0.9). Set the number of hits N so that precision (relevant hits ÷ all hits) is **0.12**.`,
        label: 'N', unit: 'hits', range: [50, 1000], step: 10, start: 50,
        value: precision, target: 0.12, tol: 0.005,
        readout: (N) => `precision = ${fmt(precision(N), 3)}`,
        reveal: (N) => `You chose ${N}. 36 / 300 = 0.12: high recall usually costs many hits to screen.`,
        plot: plot([50, 1000], [0, 0.8], 'hits N', 'precision', precision, [0.12]),
        why: 'Systematic searches favour recall; screening handles the low precision.',
      }),
      sort('Which source is each?', ['Bibliographic database', 'Search engine', 'Register'], [
        ['PubMed', 0],
        ['Web of Science', 0],
        ['Google Scholar', 1],
        ['ClinicalTrials.gov', 2],
        ['PROSPERO', 2],
      ], 'Gusenbauer and Haddaway found Google Scholar unsuitable as a principal source for systematic reviews.'),
    ],
  },
  {
    id: 'rm-u3-3-2',
    title: 'Three Passes',
    intro: 'Read in passes and budget your reading time.',
    rounds: [
      order('Order the three-pass method.', [
        'Read title, abstract, headings and conclusions',
        'Read the paper with care, looking at figures, but skip proofs',
        'Re-create the work and challenge every assumption',
      ], 'Keshav’s three passes deepen only for papers that earn it.'),
      dial({
        prompt: r`You have 200 candidate papers. Each gets a 5-minute first pass; a fraction f also gets a 60-minute second pass. Set f so the total is **2,200 minutes**.`,
        label: 'f', range: [0, 0.5], step: 0.01, start: 0.4,
        value: triage, target: 2200, tol: 40,
        readout: (f) => `total = ${fmt(triage(f), 0)} min`,
        reveal: (f) => `You chose ${f}. 1,000 + 12,000f = 2,200 gives f = 0.1 (20 papers).`,
        plot: plot([0, 0.5], [0, 7000], 'fraction read in depth f', 'minutes', triage, [2200]),
        why: 'The first pass decides where the expensive time goes.',
      }),
      match('Match each question with the section that answers it.', [
        ['What did they want to find out?', 'Introduction'],
        ['How was the sample chosen?', 'Methods'],
        ['What is the size of the effect?', 'Results'],
        ['What do the authors think it means?', 'Discussion'],
      ], 'Greenhalgh starts by asking what the paper is about and how it was done.'),
    ],
  },
  {
    id: 'rm-u3-3-3',
    title: 'Pooling Studies',
    intro: 'Name kinds of review and pool two studies by inverse variance.',
    rounds: [
      match('Match each review type with its defining feature.', [
        ['Systematic review', 'Pre-specified, reproducible search and appraisal'],
        ['Meta-analysis', 'Statistical pooling of effect estimates'],
        ['Scoping review', 'Maps the size and nature of a literature'],
        ['Narrative review', 'Expert summary without a stated method'],
      ], 'Grant and Booth describe 14 review types.'),
      dial({
        prompt: r`Study A estimates 0.40 (SE 0.10); study B estimates 0.10 (SE s). The fixed-effect estimate weights each by $1/\text{SE}^2$. Set s so that the pooled estimate is **0.34**.`,
        label: 's', range: [0.05, 0.5], step: 0.01, start: 0.1,
        value: pooled, target: 0.34, tol: 0.01,
        readout: (s) => `pooled = ${fmt(pooled(s), 3)}`,
        reveal: (s) => `You chose ${s}. With s = 0.2 the weights are 100 and 25, so (40 + 2.5) / 125 = 0.34.`,
        plot: plot([0.05, 0.5], [0, 0.45], 'SE of study B', 'pooled estimate', pooled, [0.34]),
        why: 'Precise studies dominate a fixed-effect pool.',
      }),
      sort('What does each tool assess?', ['Heterogeneity', 'Publication bias'], [
        ['I² statistic', 0],
        ['Cochran’s Q test', 0],
        ['Funnel plot', 1],
        ['Egger’s regression test', 1],
      ], 'Higgins and Thompson proposed I²; Egger’s test checks funnel asymmetry.'),
    ],
  },
  {
    id: 'rm-u3-3-4',
    title: 'Keeping Sources in Order',
    intro: 'See why a reference manager pays off, and file sources correctly.',
    rounds: [
      dial({
        prompt: r`If a literature grows by g% a year, it doubles every $\ln 2/\ln(1+g/100)$ years. Set g so the literature doubles every **10 years**.`,
        label: 'g', unit: '% per year', range: [1, 15], step: 0.1, start: 2,
        value: doubling, target: 10, tol: 0.2,
        readout: (g) => `doubling time = ${fmt(doubling(g), 2)} years`,
        reveal: (g) => `You chose ${g}. ln 2 / ln 1.072 ≈ 9.97 years, so about 7.2% a year.`,
        plot: plot([1, 15], [0, 40], 'growth g (%)', 'doubling time (years)', doubling, [10]),
        why: 'Bornmann and Mutz measured steady exponential growth in publications, so no one can keep sources in their head.',
      }),
      match('Match each identifier with what it names.', [
        ['DOI', 'A digital object such as an article'],
        ['ORCID', 'A researcher'],
        ['ISBN', 'A book edition'],
        ['PMID', 'A PubMed record'],
      ], 'Persistent identifiers make citations checkable.'),
      pick('Which are good habits?', [
        ['Storing the DOI with every reference', true],
        ['Writing a one-line note on why each source matters', true],
        ['Copying references from another paper’s list without reading them', false],
        ['Keeping PDFs named only “download(3).pdf”', false],
      ], 'Read what you cite and keep it findable.'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'rm-u4-4-1',
    title: 'Testable Hypotheses',
    intro: 'Tell hypotheses from predictions, and control false positives across many tests.',
    rounds: [
      sort('Is each a testable hypothesis?', ['Testable', 'Not testable'], [
        ['Plants given more light grow taller in four weeks', 0],
        ['Caffeine shortens reaction time', 0],
        ['Some unknown force affects plants in ways no one can detect', 1],
        ['Things happen for a reason', 1],
      ], 'A testable hypothesis could be shown wrong by data.'),
      dial({
        prompt: r`You test 200 hypotheses that are all, in fact, false (true nulls). The expected number of false positives is $200\alpha$. Set $\alpha$ so you expect **1**.`,
        label: 'α', range: [0.001, 0.1], step: 0.001, start: 0.05,
        value: falsePos, target: 1, tol: 0.1,
        readout: (a) => `expected false positives = ${fmt(falsePos(a), 2)}`,
        reveal: (a) => `You chose ${a}. 200 × 0.005 = 1. At α = 0.05 you would expect 10.`,
        plot: plot([0.001, 0.1], [0, 20], 'α', 'expected false positives', falsePos, [1]),
        why: 'With many tests, some “discoveries” are expected by chance alone.',
      }),
      pick('Which statements are true?', [
        ['A non-significant result is not evidence that there is no effect', true],
        ['Hypotheses should be stated before the data are seen', true],
        ['A null hypothesis is “proved” when p > 0.05', false],
        ['Changing the hypothesis after seeing the data is harmless if reported as planned', false],
      ], 'Absence of evidence is not evidence of absence.'),
    ],
  },
  {
    id: 'rm-u4-4-2',
    title: 'Roles of Variables',
    intro: 'Classify variables and add up direct and indirect effects.',
    rounds: [
      sort('Studying whether exercise lowers blood pressure, what role does each variable play?', ['Confounder', 'Mediator', 'Moderator'], [
        ['Age, which affects both exercise and blood pressure', 0],
        ['Income, which affects both gym use and diet', 0],
        ['Weight loss caused by the exercise', 1],
        ['Improved blood-vessel function caused by exercise', 1],
        ['Sex, if the effect is larger in women', 2],
        ['Baseline blood pressure, if the effect is larger when it starts high', 2],
      ], 'Confounders cause both; mediators carry the effect; moderators change its size.'),
      dial({
        prompt: r`Exercise affects blood pressure directly (0.2) and through weight loss (path a = 0.5, then path b). The total effect is $0.2+0.5b$. Set b so the total effect is **0.5**.`,
        label: 'b', range: [0, 2], step: 0.05, start: 1.5,
        value: totalEffect, target: 0.5, tol: 0.01,
        readout: (b) => `total = ${fmt(totalEffect(b), 3)}`,
        reveal: (b) => `You chose ${b}. 0.2 + 0.5 × 0.6 = 0.5: 60% of the effect runs through the mediator.`,
        plot: plot([0, 2], [0, 1.3], 'path b', 'total effect', totalEffect, [0.5]),
        why: 'Adjusting for a mediator removes part of the effect you want to measure.',
      }),
      match('Match each concept with an operational definition.', [
        ['Stress', 'Score on a 10-item validated questionnaire'],
        ['Plant growth', 'Height in mm after 14 days'],
        ['Reading ability', 'Words read correctly per minute'],
        ['Physical activity', 'Steps per day from a pedometer'],
      ], 'An operational definition says exactly how a concept is measured.'),
    ],
  },
  {
    id: 'rm-u4-4-3',
    title: 'Models as Simplifications',
    intro: 'Use a simple growth model and judge what models can claim.',
    rounds: [
      dial({
        prompt: r`In logistic growth at rate r, the time to rise from 1% to 50% of capacity is $\ln 99/r$. Set r so this takes about **9.2 years**.`,
        label: 'r', unit: 'per year', range: [0.1, 2], step: 0.01, start: 1,
        value: halfTime, target: log(99) / 0.5, tol: 0.2,
        readout: (v) => `time = ${fmt(halfTime(v), 2)} years`,
        reveal: (v) => `You chose ${v}. ln 99 / 0.5 ≈ 9.19 years.`,
        plot: plot([0.1, 2], [0, 30], 'growth rate r', 'years from 1% to 50%', halfTime, [log(99) / 0.5]),
        why: 'A one-parameter model gives a sharp, testable prediction.',
      }),
      pick('Which statements about models are sound?', [
        ['A model can be useful even though it is not exactly true', true],
        ['Simple models are easier to test and to falsify', true],
        ['A model that fits past data perfectly must predict well', false],
        ['Adding parameters always makes a model more scientific', false],
      ], 'Box: worry about the important ways a model is wrong.'),
      match('Match each term with its meaning.', [
        ['Theory', 'A well-tested explanation of many observations'],
        ['Model', 'A simplified representation used to reason or predict'],
        ['Hypothesis', 'A specific, testable claim'],
        ['Law', 'A regularity that describes what happens'],
      ], 'Theories explain; laws describe; hypotheses are tested.'),
    ],
  },
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'rm-u5-5-1',
    title: 'Designing an Experiment',
    intro: 'Order the steps of a trial and size its groups.',
    rounds: [
      order('Order the steps of a randomised trial.', [
        'Register the protocol',
        'Recruit and check eligibility',
        'Randomise with concealed allocation',
        'Deliver the interventions, blinded where possible',
        'Measure outcomes and analyse by intention to treat',
      ], 'CONSORT asks authors to report each of these steps.'),
      dial({
        prompt: r`With outcome SD 10, the standard error of the difference between two group means is $10\sqrt{2/n}=\sqrt{200/n}$. Set n per group so it is **2**.`,
        label: 'n', unit: 'per group', range: [5, 200], step: 1, start: 10,
        value: seDiff, target: 2, tol: 0.05,
        readout: (n) => `SE = ${fmt(seDiff(n), 3)}`,
        reveal: (n) => `You chose ${n}. 200 / 4 = 50 per group.`,
        plot: plot([5, 200], [0, 5], 'n per group', 'SE of difference', seDiff, [2]),
        why: 'Precision grows only with the square root of the sample size.',
      }),
      match('Match each safeguard with the bias it prevents.', [
        ['Random allocation', 'Systematic differences between groups at the start'],
        ['Allocation concealment', 'Recruiters steering patients into groups'],
        ['Blinding of assessors', 'Biased measurement of outcomes'],
        ['Intention-to-treat analysis', 'Bias from who drops out'],
      ], 'Schulz and colleagues found larger effects in trials with inadequate concealment.'),
    ],
  },
  {
    id: 'rm-u5-5-2',
    title: 'Observing and Interviewing',
    intro: 'Choose observational designs and compute an odds ratio.',
    rounds: [
      sort('Which design is each?', ['Cohort', 'Case–control', 'Cross-sectional', 'Qualitative'], [
        ['Follow smokers and non-smokers for 20 years', 0],
        ['Track a birth cohort’s diet and later health', 0],
        ['Compare past exposures of people with and without a rare cancer', 1],
        ['Ask patients with and without asthma about childhood pets', 1],
        ['Survey sleep and screen use on one day', 2],
        ['Measure blood pressure and salt intake once', 2],
        ['Interview 15 carers about their daily routines', 3],
        ['Run focus groups on attitudes to vaccination', 3],
      ], 'Forward in time, backward from outcome, one time point, or meanings.'),
      dial({
        prompt: r`In a case–control study half of the controls were exposed. If a fraction p of cases were exposed, the odds ratio is $p/(1-p)$. Set p so the odds ratio is **4**.`,
        label: 'p', range: [0.05, 0.95], step: 0.01, start: 0.5,
        value: oddsRatio, target: 4, tol: 0.1,
        readout: (p) => `OR = ${fmt(oddsRatio(p), 2)}`,
        reveal: (p) => `You chose ${p}. 0.8 / 0.2 = 4.`,
        plot: plot([0.05, 0.95], [0, 20], 'exposed fraction of cases', 'odds ratio', oddsRatio, [4]),
        why: 'Case–control studies estimate odds ratios because the case fraction is fixed by design.',
      }),
      pick('Which statements are true?', [
        ['STROBE is a reporting guideline for observational studies', true],
        ['In qualitative work, sample size is often judged by saturation', true],
        ['A cohort study can estimate risk directly', true],
        ['A cross-sectional survey shows which came first', false],
      ], 'Guest and colleagues found most themes within about twelve interviews in their study.'),
    ],
  },
  {
    id: 'rm-u5-5-3',
    title: 'How Many to Ask?',
    intro: 'Pick a sampling method and size a survey.',
    rounds: [
      sort('Which sampling method is each?', ['Probability', 'Non-probability'], [
        ['Simple random sample from the electoral roll', 0],
        ['Stratified sample by year group', 0],
        ['Random sample of whole classes', 0],
        ['Volunteers who answer a social-media post', 1],
        ['Snowball sample of people who know each other', 1],
        ['Whoever passes the library entrance', 1],
      ], 'Only probability samples have a known chance of selection for everyone.'),
      dial({
        prompt: r`The 95% margin of error of a proportion near 0.5 is $1.96\sqrt{0.25/n}$. Set n so it is **±5 percentage points**.`,
        label: 'n', unit: 'respondents', range: [50, 1500], step: 1, start: 100,
        value: moe, target: 0.05, tol: 0.002,
        readout: (n) => `MoE = ±${fmt(100 * moe(n), 2)} points`,
        reveal: (n) => `You chose ${n}. (1.96 / 0.05)² × 0.25 ≈ 384 respondents.`,
        plot: plot([50, 1500], [0, 0.15], 'respondents n', 'margin of error', moe, [0.05]),
        why: 'Halving the margin of error needs four times the sample.',
      }),
      pick('Which statements about power are true?', [
        ['Small studies that do find an effect tend to overestimate it', true],
        ['Power depends on the effect size you assume', true],
        ['A larger sample cannot fix a biased sampling frame', true],
        ['Power is the probability the null hypothesis is true', false],
      ], 'Button and colleagues: low power also lowers the chance that a significant result is real.'),
    ],
  },
  {
    id: 'rm-u5-5-4',
    title: 'Valid and Reliable',
    intro: 'Sort threats to validity and correct agreement for chance.',
    rounds: [
      sort('Which kind of validity does each threaten?', ['Internal', 'External', 'Construct'], [
        ['Groups differed in age before treatment', 0],
        ['Participants dropped out more in one group', 0],
        ['Only male university students were tested', 1],
        ['The lab task is unlike real-world driving', 1],
        ['A “stress” scale actually measures tiredness', 2],
        ['Participants guessed the hypothesis and behaved to please', 2],
      ], 'Cause, generalisation, or what is really being measured.'),
      dial({
        prompt: r`Two raters each say “yes” half the time, so chance agreement is 0.5. Cohen’s $\kappa=(p_o-0.5)/0.5$. Set the observed agreement $p_o$ so that $\kappa=$ **0.6**.`,
        label: 'pₒ', range: [0.5, 1], step: 0.01, start: 0.6,
        value: kappaHalf, target: 0.6, tol: 0.02,
        readout: (p) => `κ = ${fmt(kappaHalf(p), 3)}`,
        reveal: (p) => `You chose ${p}. (0.8 − 0.5) / 0.5 = 0.6: 80% raw agreement is only “moderate” after chance.`,
        plot: plot([0.5, 1], [0, 1], 'observed agreement', 'κ', kappaHalf, [0.6]),
        why: 'Landis and Koch labelled 0.41–0.60 moderate and 0.61–0.80 substantial.',
      }),
      match('Match each reliability statistic with its use.', [
        ['Cronbach’s α', 'Internal consistency of a multi-item scale'],
        ['Cohen’s κ', 'Agreement of two raters on categories'],
        ['Test–retest correlation', 'Stability over time'],
        ['Intraclass correlation', 'Agreement of raters on a continuous score'],
      ], 'Different kinds of reliability need different statistics.'),
    ],
  },
];
