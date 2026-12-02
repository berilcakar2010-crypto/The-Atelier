import { buildCourse, type CourseSpec, type TopicSpec, type UnitSpec } from '../build';

/**
 * AP Statistics, LEGACY nine-unit structure (CED in force until 2025–26).
 *
 * Kept only as the source of the topic records (ids, titles, objectives,
 * lessons and labs) and so that saved data from before content pack 9 can be
 * migrated. The curriculum the app actually uses is `apStatistics` below,
 * which regroups the very same topics into the revised five-unit framework
 * effective 2026–27. Topic ids never change, so lessons, questions, attempts
 * and mastery records stay attached to them.
 */
export const LEGACY_STATS: CourseSpec = {
  subject: {
    id: 'stats',
    name: 'AP Statistics',
    shortName: 'Statistics',
    description:
      'Reasoning from data under uncertainty: describing distributions, designing studies, modelling chance and drawing inferences with stated confidence.',
    level: 'AP / first-year university',
    category: 'Statistics & data',
    objectives: [
      'Describe and compare distributions in context (shape, centre, variability, unusual features).',
      'Design sampling plans and experiments that support the conclusions you want to draw.',
      'Model random phenomena with probability, random variables and sampling distributions.',
      'Carry out and interpret confidence intervals and significance tests, checking conditions.',
    ],
    scope:
      'AP Statistics course scope (nine units of the CED). Mathematical derivations beyond the course are labelled as extensions.',
    priorKnowledge: 'Algebra; comfort with fractions, percentages and graphs.',
    targetProficiency: 'Score of 5 and readiness for a university statistics or research-methods course.',
    weeklyHours: 4,
    emblem: 'bell',
    provenance: 'scope-reference',
    references: [
      {
        id: 'stats-ref-ced',
        title: 'AP Statistics Course and Exam Description',
        author: 'College Board',
        url: 'https://apcentral.collegeboard.org/courses/ap-statistics',
        note: 'Scope reference for units and topics.',
      },
      {
        id: 'stats-ref-openintro',
        title: 'OpenIntro Statistics (4th ed.)',
        author: 'Diez, Çetinkaya-Rundel, Barr',
        url: 'https://www.openintro.org/book/os/',
        note: 'Free, openly licensed introductory statistics text.',
      },
    ],
  },
  courseId: 'stats-c',
  courseTitle: 'AP Statistics',
  courseSummary: 'Nine framework units: exploring data, collecting data, probability and inference.',
  units: [
    {
      id: 'stats-u1',
      code: '1',
      title: 'Exploring One-Variable Data',
      summary: 'Variables, graphs, summary statistics and the normal distribution.',
      rationale: 'Describing a single distribution is the language in which every later idea is expressed.',
      objectives: [
        'Classify variables as categorical or quantitative.',
        'Represent and describe distributions: shape, centre, variability, outliers.',
        'Compute and interpret mean, median, standard deviation and IQR.',
        'Use z-scores and the normal model to find proportions.',
      ],
      terms: ['distribution', 'skew', 'standard deviation', 'IQR', 'z-score'],
      topics: [
        '1.1|Introducing Statistics: What Can We Learn from Data?',
        '1.2|The Language of Variation: Variables',
        '1.3|Representing a Categorical Variable with Tables',
        '1.4|Representing a Categorical Variable with Graphs',
        '1.5|Representing a Quantitative Variable with Graphs',
        '1.6|Describing the Distribution of a Quantitative Variable',
        '1.7|Summary Statistics for a Quantitative Variable',
        '1.8|Graphical Representations of Summary Statistics',
        '1.9|Comparing Distributions of a Quantitative Variable',
        { t: '1.10|The Normal Distribution', id: 'stats-u1-normal', sims: ['clt-sampling'] },
      ],
    },
    {
      id: 'stats-u2',
      code: '2',
      title: 'Exploring Two-Variable Data',
      summary: 'Two-way tables, scatterplots, correlation and least-squares regression.',
      rationale: 'Relationships are described with the same ideas of centre and spread, extended to pairs.',
      prereqs: ['stats-u1'],
      objectives: [
        'Summarise relationships between categorical variables with two-way tables.',
        'Describe scatterplots: direction, form, strength, unusual features.',
        'Interpret correlation, slope, intercept, r² and residuals in context.',
      ],
      terms: ['correlation', 'residual', 'least-squares line', 'coefficient of determination'],
      topics: [
        '2.1|Introducing Statistics: Are Variables Related?',
        '2.2|Representing Two Categorical Variables',
        '2.3|Statistics for Two Categorical Variables',
        '2.4|Representing the Relationship Between Two Quantitative Variables',
        '2.5|Correlation',
        '2.6|Linear Regression Models',
        '2.7|Residuals',
        '2.8|Least Squares Regression',
        '2.9|Analyzing Departures from Linearity',
      ],
    },
    {
      id: 'stats-u3',
      code: '3',
      title: 'Collecting Data',
      summary: 'Sampling methods, bias, and the design of experiments.',
      rationale:
        'Before inference, you need to know what conclusions a study design can support: random sampling licenses generalisation, random assignment licenses causation.',
      prereqs: ['stats-u1'],
      objectives: [
        'Distinguish observational studies from experiments.',
        'Describe simple random, stratified, cluster and systematic sampling.',
        'Identify sources of bias in sampling and measurement.',
        'Design completely randomised, block and matched-pairs experiments.',
      ],
      terms: ['random sampling', 'bias', 'confounding', 'random assignment', 'blocking'],
      topics: [
        '3.1|Introducing Statistics: Do the Data We Collected Tell the Truth?',
        '3.2|Introduction to Planning a Study',
        '3.3|Random Sampling and Data Collection',
        '3.4|Potential Problems with Sampling',
        '3.5|Introduction to Experimental Design',
        '3.6|Selecting an Experimental Design',
        '3.7|Inference and Experiments',
      ],
    },
    {
      id: 'stats-u4',
      code: '4',
      title: 'Probability, Random Variables, and Probability Distributions',
      summary: 'Probability rules, random variables, binomial and geometric distributions.',
      rationale: 'Probability is the bridge from describing data to quantifying uncertainty in inference.',
      prereqs: ['stats-u1'],
      objectives: [
        'Estimate probabilities by simulation and calculate them with the addition and multiplication rules.',
        'Compute conditional probabilities and test for independence.',
        'Find the mean and standard deviation of discrete random variables and their combinations.',
        'Use binomial and geometric models.',
      ],
      terms: ['sample space', 'conditional probability', 'independence', 'expected value', 'binomial'],
      chapters: [
        {
          id: 'stats-u4-prob',
          title: 'Probability',
          topics: [
            '4.1|Introducing Statistics: Random and Non-Random Patterns?',
            '4.2|Estimating Probabilities Using Simulation',
            '4.3|Introduction to Probability',
            '4.4|Mutually Exclusive Events',
            '4.5|Conditional Probability',
            '4.6|Independent Events and Unions of Events',
          ],
        },
        {
          id: 'stats-u4-rv',
          title: 'Random Variables and Distributions',
          topics: [
            { t: '4.7|Introduction to Random Variables and Probability Distributions', prereqs: ['stats-u4-prob-4-6'] },
            '4.8|Mean and Standard Deviation of Random Variables',
            '4.9|Combining Random Variables',
            '4.10|Introduction to the Binomial Distribution',
            '4.11|Parameters for a Binomial Distribution',
            '4.12|The Geometric Distribution',
          ],
        },
      ],
    },
    {
      id: 'stats-u5',
      code: '5',
      title: 'Sampling Distributions',
      summary: 'How statistics vary from sample to sample; the Central Limit Theorem.',
      rationale:
        'A sampling distribution is the probability distribution of a statistic (Unit 4) over repeated random samples (Unit 3). It is the foundation of all inference.',
      prereqs: ['stats-u3', 'stats-u4'],
      objectives: [
        'Describe the sampling distribution of a sample proportion and a sample mean.',
        'Explain the Central Limit Theorem and when it applies.',
        'Distinguish biased from unbiased estimators and explain the effect of sample size on variability.',
      ],
      terms: ['sampling distribution', 'standard error', 'Central Limit Theorem', 'unbiased estimator'],
      topics: [
        '5.1|Introducing Statistics: Why Is My Sample Not Like Yours?',
        { t: '5.2|The Normal Distribution, Revisited', prereqs: ['stats-u1-normal'] },
        {
          t: '5.3|The Central Limit Theorem',
          id: 'stats-u5-clt',
          summary:
            'For random samples of size n from any population with finite variance, the distribution of the sample mean approaches a normal distribution with mean μ and standard deviation σ/√n as n grows.',
          objectives: [
            'State the Central Limit Theorem and the conditions under which it applies.',
            'Derive the mean and standard deviation of the sampling distribution of x̄.',
            'Explain why skewed populations need larger n before x̄ is approximately normal.',
            'Use the normal approximation to compute probabilities about x̄.',
          ],
          terms: ['sample mean', 'standard error', 'σ/√n', 'independence condition (10% rule)'],
          minutes: 110,
          sims: ['clt-sampling'],
          lessonId: 'lesson-clt',
        },
        '5.4|Biased and Unbiased Point Estimates',
        '5.5|Sampling Distributions for Sample Proportions',
        '5.6|Sampling Distributions for Differences in Sample Proportions',
        { t: '5.7|Sampling Distributions for Sample Means', sims: ['clt-sampling'] },
        '5.8|Sampling Distributions for Differences in Sample Means',
      ],
    },
    {
      id: 'stats-u6',
      code: '6',
      title: 'Inference for Categorical Data: Proportions',
      summary: 'Confidence intervals and significance tests for one and two proportions.',
      rationale: 'Inference procedures are built directly on the sampling distribution of p̂ from Unit 5.',
      prereqs: ['stats-u5'],
      objectives: [
        'Construct and interpret confidence intervals for a proportion and a difference of proportions.',
        'Interpret the confidence level as a long-run capture rate.',
        'Set up, carry out and conclude significance tests; interpret p-values.',
        'Describe Type I and Type II errors and power.',
      ],
      terms: ['confidence interval', 'margin of error', 'p-value', 'significance level', 'Type I error', 'power'],
      topics: [
        '6.1|Introducing Statistics: Why Be Normal?',
        {
          t: '6.2|Constructing a Confidence Interval for a Population Proportion',
          id: 'stats-u6-ci',
          summary: 'p̂ ± z*·√(p̂(1−p̂)/n): a method that captures the true proportion in a stated fraction of repeated samples.',
          objectives: [
            'Check the conditions (random, 10%, large counts) for a one-proportion z-interval.',
            'Construct the interval and interpret it in context.',
            'Interpret the confidence level as the long-run proportion of intervals that capture p.',
          ],
          terms: ['point estimate', 'critical value z*', 'standard error', 'confidence level'],
          minutes: 90,
          sims: ['ci-coverage'],
          lessonId: 'lesson-ci',
        },
        '6.3|Justifying a Claim Based on a Confidence Interval for a Population Proportion',
        '6.4|Setting Up a Test for a Population Proportion',
        '6.5|Interpreting p-Values',
        '6.6|Concluding a Test for a Population Proportion',
        '6.7|Potential Errors When Performing Tests',
        '6.8|Confidence Intervals for the Difference of Two Proportions',
        '6.9|Justifying a Claim Based on a CI for a Difference of Proportions',
        '6.10|Setting Up a Test for the Difference of Two Population Proportions',
        '6.11|Carrying Out a Test for the Difference of Two Population Proportions',
      ],
    },
    {
      id: 'stats-u7',
      code: '7',
      title: 'Inference for Quantitative Data: Means',
      summary: 't-intervals and t-tests for one mean, paired data and two means.',
      rationale: 'Same logic as Unit 6, with the t distribution replacing z because σ is estimated.',
      prereqs: ['stats-u6'],
      objectives: [
        'Explain why the t distribution is used when σ is unknown.',
        'Construct and interpret t-intervals; carry out t-tests for one and two means and paired data.',
        'Select, implement and communicate the appropriate procedure.',
      ],
      topics: [
        '7.1|Introducing Statistics: Should I Worry About Error?',
        '7.2|Constructing a Confidence Interval for a Population Mean',
        '7.3|Justifying a Claim About a Population Mean Based on a CI',
        '7.4|Setting Up a Test for a Population Mean',
        '7.5|Carrying Out a Test for a Population Mean',
        '7.6|Confidence Intervals for the Difference of Two Means',
        '7.7|Justifying a Claim About the Difference of Two Means Based on a CI',
        '7.8|Setting Up a Test for the Difference of Two Population Means',
        '7.9|Carrying Out a Test for the Difference of Two Population Means',
        '7.10|Skills Focus: Selecting, Implementing, and Communicating Inference Procedures',
      ],
    },
    {
      id: 'stats-u8',
      code: '8',
      title: 'Inference for Categorical Data: Chi-Square',
      summary: 'Goodness-of-fit, homogeneity and independence tests.',
      rationale: 'Extends proportion inference to more than two categories; uses the testing logic of Unit 6.',
      prereqs: ['stats-u6'],
      objectives: [
        'Compute expected counts and the chi-square statistic.',
        'Choose among goodness-of-fit, homogeneity and independence tests.',
        'Interpret results in context.',
      ],
      topics: [
        '8.1|Introducing Statistics: Are My Results Unexpected?',
        '8.2|Setting Up a Chi-Square Goodness of Fit Test',
        '8.3|Carrying Out a Chi-Square Test for Goodness of Fit',
        '8.4|Expected Counts in Two-Way Tables',
        '8.5|Setting Up a Chi-Square Test for Homogeneity or Independence',
        '8.6|Carrying Out a Chi-Square Test for Homogeneity or Independence',
        '8.7|Skills Focus: Selecting an Appropriate Inference Procedure for Categorical Data',
      ],
    },
    {
      id: 'stats-u9',
      code: '9',
      title: 'Inference for Quantitative Data: Slopes',
      summary: 'Confidence intervals and tests for the slope of a regression model.',
      rationale: 'Combines regression (Unit 2) with t-procedures (Unit 7).',
      prereqs: ['stats-u2', 'stats-u7'],
      objectives: [
        'Check conditions for regression inference (LINER).',
        'Construct and interpret a confidence interval for the slope.',
        'Carry out and interpret a t-test for the slope.',
      ],
      topics: [
        '9.1|Introducing Statistics: Do Those Points Align?',
        '9.2|Confidence Intervals for the Slope of a Regression Model',
        '9.3|Justifying a Claim About the Slope Based on a CI',
        '9.4|Setting Up a Test for the Slope of a Regression Model',
        '9.5|Carrying Out a Test for the Slope of a Regression Model',
        '9.6|Skills Focus: Selecting an Appropriate Inference Procedure',
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Revised five-unit framework (effective 2026–27)                      */
/* ------------------------------------------------------------------ */

/**
 * Topics the revised CED removes from the exam (as reported by several
 * secondary summaries of the 2026–27 CED; to be checked against the CED itself).
 * They are kept as optional extensions so nobody's notes or progress disappear.
 */
export const STATS_RETIRED_TOPICS = new Set([
  'stats-u2-2-9', // Analyzing departures from linearity
  'stats-u4-rv-4-9', // Combining random variables
  'stats-u4-rv-4-12', // The geometric distribution
  'stats-u8-8-2', // Chi-square goodness of fit (set-up)
  'stats-u8-8-3', // Chi-square goodness of fit (carrying out)
  'stats-u9-9-1',
  'stats-u9-9-2',
  'stats-u9-9-3',
  'stats-u9-9-4',
  'stats-u9-9-5',
  'stats-u9-9-6',
]);

export const RETIRED_RATIONALE =
  'Removed from the 2026–27 AP Statistics exam framework. Kept as an optional extension so your notes, answers and mastery are preserved.';

interface ChapterPlan {
  id: string;
  title: string;
  summary: string;
  /** Legacy topic ids, in the order they are studied. */
  topics: string[];
}

interface UnitPlan {
  id: string;
  title: string;
  weight: string;
  summary: string;
  rationale: string;
  objectives: string[];
  terms: string[];
  prereqs: string[];
  chapters: ChapterPlan[];
}

const legacyTopics = (prefix: string, codes: string[]) => codes.map((c) => `${prefix}-${c}`);

/** Legacy unit/chapter ids that become chapters, with their old titles (used by the saved-data migration). */
export const STATS_PLAN: UnitPlan[] = [
  {
    id: 'stats-n1',
    title: 'Exploring One-Variable Data and Collecting Data',
    weight: '20–30%',
    summary: 'Variables, graphs, summary statistics and the normal model; then how data are collected: sampling, bias and experimental design.',
    rationale: 'Describing one distribution and knowing where data came from are the language and the licence for every later inference.',
    objectives: [
      'Classify variables and represent and describe distributions in context.',
      'Compute and interpret measures of centre and variability, z-scores and normal proportions.',
      'Distinguish observational studies from experiments and choose a sampling method.',
      'Identify bias and design experiments that support causal conclusions.',
    ],
    terms: ['distribution', 'standard deviation', 'z-score', 'random sampling', 'bias', 'random assignment'],
    prereqs: [],
    chapters: [
      {
        id: 'stats-u1',
        title: 'Exploring One-Variable Data',
        summary: 'Variables, graphs, summary statistics and the normal distribution.',
        topics: [...legacyTopics('stats-u1', ['1-1', '1-2', '1-3', '1-4', '1-5', '1-6', '1-7', '1-8', '1-9']), 'stats-u1-normal'],
      },
      {
        id: 'stats-u3',
        title: 'Collecting Data',
        summary: 'Sampling methods, bias, and the design of experiments.',
        topics: legacyTopics('stats-u3', ['3-1', '3-2', '3-3', '3-4', '3-5', '3-6', '3-7']),
      },
    ],
  },
  {
    id: 'stats-n2',
    title: 'Probability, Random Variables, and Probability Distributions',
    weight: '15–25%',
    summary: 'Probability rules, conditional probability and independence, discrete random variables and the binomial model.',
    rationale: 'Probability is the bridge from describing data to quantifying uncertainty in inference.',
    objectives: [
      'Estimate probabilities by simulation and calculate them with the addition and multiplication rules.',
      'Compute conditional probabilities and check independence.',
      'Find and interpret the mean and standard deviation of a discrete random variable.',
      'Use the binomial model and its parameters.',
    ],
    terms: ['sample space', 'conditional probability', 'independence', 'expected value', 'binomial'],
    prereqs: ['stats-n1'],
    chapters: [
      { id: 'stats-u4-prob', title: 'Probability', summary: '', topics: legacyTopics('stats-u4-prob', ['4-1', '4-2', '4-3', '4-4', '4-5', '4-6']) },
      {
        id: 'stats-u4-rv',
        title: 'Random Variables and Distributions',
        summary: '',
        topics: legacyTopics('stats-u4-rv', ['4-7', '4-8', '4-10', '4-11', '4-9', '4-12']),
      },
    ],
  },
  {
    id: 'stats-n3',
    title: 'Inference for Categorical Data: Proportions',
    weight: '15–25%',
    summary: 'The sampling distribution of p̂, confidence intervals and tests for one and two proportions, and chi-square tests for two-way tables.',
    rationale: 'All of inference rests on a sampling distribution; proportions are the simplest place to build it, and chi-square tests extend the same logic to two-way tables.',
    objectives: [
      'Describe the sampling distribution of a sample proportion and of a difference of proportions.',
      'Construct and interpret confidence intervals for proportions; interpret the confidence level.',
      'Set up, carry out and conclude significance tests; interpret p-values and errors.',
      'Carry out chi-square tests for homogeneity and independence.',
    ],
    terms: ['sampling distribution', 'standard error', 'confidence interval', 'p-value', 'Type I error', 'chi-square'],
    prereqs: ['stats-n2'],
    chapters: [
      {
        id: 'stats-n3-sd',
        title: 'Sampling Distributions for Proportions',
        summary: 'How a sample proportion varies from sample to sample.',
        topics: ['stats-u5-5-1', 'stats-u5-5-2', 'stats-u5-5-4', 'stats-u5-5-5', 'stats-u5-5-6'],
      },
      {
        id: 'stats-u6',
        title: 'Confidence Intervals and Tests for Proportions',
        summary: 'Confidence intervals and significance tests for one and two proportions.',
        topics: ['stats-u6-6-1', 'stats-u6-ci', ...legacyTopics('stats-u6', ['6-3', '6-4', '6-5', '6-6', '6-7', '6-8', '6-9', '6-10', '6-11'])],
      },
      {
        id: 'stats-u8',
        title: 'Chi-Square Tests',
        summary: 'Expected counts, homogeneity and independence tests (goodness of fit kept as an optional extension).',
        topics: legacyTopics('stats-u8', ['8-1', '8-4', '8-5', '8-6', '8-7', '8-2', '8-3']),
      },
    ],
  },
  {
    id: 'stats-n4',
    title: 'Inference for Quantitative Data: Means',
    weight: '10–20%',
    summary: 'The sampling distribution of x̄ and the Central Limit Theorem; t-intervals and t-tests for one mean, paired data and two means.',
    rationale: 'Same inferential logic as proportions, with the t distribution replacing z because σ is estimated.',
    objectives: [
      'Describe the sampling distribution of a sample mean and apply the Central Limit Theorem.',
      'Explain why the t distribution is used when σ is unknown.',
      'Construct and interpret t-intervals; carry out t-tests for one mean, paired data and two means.',
    ],
    terms: ['Central Limit Theorem', 't distribution', 'degrees of freedom', 'paired data'],
    prereqs: ['stats-n3'],
    chapters: [
      {
        id: 'stats-n4-sd',
        title: 'Sampling Distributions for Means',
        summary: 'The Central Limit Theorem and the behaviour of x̄.',
        topics: ['stats-u5-clt', 'stats-u5-5-7', 'stats-u5-5-8'],
      },
      {
        id: 'stats-u7',
        title: 'Confidence Intervals and Tests for Means',
        summary: 't-intervals and t-tests for one mean, paired data and two means.',
        topics: legacyTopics('stats-u7', ['7-1', '7-2', '7-3', '7-4', '7-5', '7-6', '7-7', '7-8', '7-9', '7-10']),
      },
    ],
  },
  {
    id: 'stats-n5',
    title: 'Regression Analysis',
    weight: '10–20%',
    summary: 'Two-way tables, scatterplots, correlation, least-squares regression and residuals.',
    rationale: 'Relationships between variables are described with the same ideas of centre and spread, extended to pairs.',
    objectives: [
      'Describe scatterplots: direction, form, strength and unusual features.',
      'Interpret correlation, slope, intercept, r² and residuals in context.',
      'Use residual plots to judge whether a linear model is appropriate.',
    ],
    terms: ['correlation', 'residual', 'least-squares line', 'coefficient of determination'],
    prereqs: ['stats-n1'],
    chapters: [
      {
        id: 'stats-u2',
        title: 'Exploring Two-Variable Data',
        summary: 'Two-way tables, scatterplots, correlation and least-squares regression.',
        topics: legacyTopics('stats-u2', ['2-1', '2-2', '2-3', '2-4', '2-5', '2-6', '2-7', '2-8', '2-9']),
      },
      {
        id: 'stats-u9',
        title: 'Inference for Slopes (optional extension)',
        summary: 'Removed from the 2026–27 exam; kept for learners who want regression inference.',
        topics: legacyTopics('stats-u9', ['9-1', '9-2', '9-3', '9-4', '9-5', '9-6']),
      },
    ],
  },
];

/** Legacy structural nodes that no longer exist in the five-unit course, and where their contents go. */
export const STATS_DROPPED: Record<string, string> = { 'stats-u4': 'stats-n2', 'stats-u5': 'stats-n3' };
export const STATS_LEGACY_TITLES: Record<string, string> = Object.fromEntries(LEGACY_STATS.units.map((u) => [u.id, u.title]));
export const STATS_LEGACY_COURSE_SUMMARY = LEGACY_STATS.courseSummary;
export const STATS_LEGACY_SCOPE = LEGACY_STATS.subject.scope;

function remapToFiveUnits(): CourseSpec {
  const legacy = buildCourse(LEGACY_STATS).nodes;
  const units: UnitSpec[] = STATS_PLAN.map((u, ui) => {
    let n = 0;
    return {
      id: u.id,
      code: String(ui + 1),
      title: u.title,
      summary: `${u.summary} Exam weighting ${u.weight}.`,
      rationale: u.rationale,
      objectives: u.objectives,
      terms: u.terms,
      prereqs: u.prereqs,
      chapters: u.chapters.map((c) => ({
        id: c.id,
        title: c.title,
        summary: c.summary,
        topics: c.topics.map((tid): TopicSpec => {
          const t = legacy[tid];
          if (!t) throw new Error(`AP Statistics remap: unknown legacy topic ${tid}`);
          n++;
          const retired = STATS_RETIRED_TOPICS.has(tid);
          return {
            t: `${ui + 1}.${n}|${t.title}`,
            id: tid,
            summary: t.summary,
            objectives: t.objectives.map((o) => o.text),
            terms: t.terminology,
            prereqs: t.prerequisiteIds,
            noChain: true,
            minutes: t.estMinutes,
            sims: t.simulationIds,
            lessonId: t.lessonId,
            optional: retired || t.optional,
            rationale: retired ? RETIRED_RATIONALE : t.rationale,
          };
        }),
      })),
    };
  });
  const placed = new Set(units.flatMap((u) => u.chapters!.flatMap((c) => c.topics.map((t) => (t as TopicSpec).id))));
  const missing = Object.values(legacy).filter((x) => x.kind === 'topic' && !placed.has(x.id));
  if (missing.length) throw new Error(`AP Statistics remap lost topics: ${missing.map((m) => m.id).join(', ')}`);
  return {
    ...LEGACY_STATS,
    subject: {
      ...LEGACY_STATS.subject,
      scope:
        'AP Statistics, revised five-unit Course and Exam Description effective 2026–27. Topics removed from the exam are kept as optional extensions; derivations beyond the course are labelled as extensions.',
      references: LEGACY_STATS.subject.references.map((r) =>
        r.id === 'stats-ref-ced' ? { ...r, note: 'Scope reference for the five units (2026–27 revision). Topic numbering inside units is The Atelier’s own.' } : r,
      ),
    },
    courseSummary: 'Five framework units (2026–27): one-variable data and data collection, probability, inference for proportions, inference for means, and regression.',
    units,
  };
}

export const apStatistics: CourseSpec = remapToFiveUnits();
