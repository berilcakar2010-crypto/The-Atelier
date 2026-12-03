import type { CourseSpec } from '../build';

/**
 * Mathematical Statistics: sampling distributions, point estimation,
 * interval estimation, hypothesis testing, linear models and Bayesian
 * inference. Built to the
 * full standard (lesson, guided steps, six questions and a lab game per
 * topic).
 *
 * Scope follows Penn State's STAT 415 course notes, Introduction to
 * Mathematical Statistics (free under CC BY-NC 4.0); wording, examples and
 * questions are original. Every numeric answer is recomputed by
 * docs/verification/mathematical_statistics_check.py.
 * Verification: docs/verification/mathematical-statistics.md.
 */
const T = (unit: string, titles: string[], minutes = 50) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const mathematicalStatistics: CourseSpec = {
  subject: {
    id: 'ms',
    name: 'Mathematical Statistics',
    shortName: 'Math Stats',
    description: 'The theory behind statistical inference: sampling distributions and the chi-square, t and F families; the method of moments, maximum likelihood, bias, variance and sufficiency; pivotal and asymptotic confidence intervals; the Neyman–Pearson lemma, likelihood-ratio tests and power; and least squares, inference in regression and analysis of variance; and Bayesian inference with priors, conjugate updating and credible intervals.',
    level: 'University (upper division)',
    category: 'Statistics & data',
    objectives: [
      'Derive sampling distributions of the mean and variance, and use the chi-square, t and F distributions.',
      'Construct estimators by moments and maximum likelihood, and compare them by bias, variance and mean squared error.',
      'Recognise sufficient statistics with the factorisation theorem and improve estimators with Rao–Blackwell.',
      'Build confidence intervals from pivots and from large-sample approximations, and judge their coverage.',
      'Derive most powerful and likelihood-ratio tests, and compute power and sample sizes.',
      'Fit linear models by least squares and test their coefficients, and analyse variance between groups.',
      'Update priors to posteriors, use conjugate families and report credible intervals.',
    ],
    scope: 'Six units at advanced undergraduate level, after Probability Theory. Nonparametric methods, multiple regression in matrix form and simulation-based Bayesian computation are outside the course.',
    priorKnowledge: 'Probability Theory (random variables, expectation, the normal distribution and the central limit theorem) and Calculus.',
    targetProficiency: 'A first course in mathematical statistics for mathematics and statistics students.',
    weeklyHours: 5,
    emblem: 'bell',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-prob', courseId: 'mathematical-statistics', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'ms-ref-psu', title: 'STAT 415: Introduction to Mathematical Statistics (course notes)', author: 'Penn State Eberly College of Science (CC BY-NC 4.0)', url: 'https://online.stat.psu.edu/stat415/', note: 'Every unit cites its sections.' },
    ],
  },
  courseId: 'ms-c',
  courseTitle: 'Mathematical Statistics',
  courseSummary: 'Six units from sampling distributions to Bayesian inference, with every answer recomputed.',
  units: [
    {
      id: 'ms-u1', code: '1', title: 'Sampling Distributions',
      summary: 'Statistics and their sampling distributions, and the chi-square, t and F distributions.',
      rationale: 'Every inference compares an observed statistic with the distribution it would have under a model.',
      objectives: ['Compute the mean and standard error of the sample mean.', 'Use the chi-square, t and F distributions built from normal samples.'],
      terms: ['statistic', 'sampling distribution', 'standard error', 'chi-square distribution', 't distribution', 'F distribution'],
      topics: T('1', ['Statistics and Sampling Distributions', 'Chi-square, t and F Distributions']),
    },
    {
      id: 'ms-u2', code: '2', title: 'Point Estimation', prereqs: ['ms-u1'],
      summary: 'The method of moments, maximum likelihood, bias, variance and mean squared error, and sufficiency.',
      rationale: 'An estimator turns data into a single best guess; theory says which guesses are good.',
      objectives: ['Construct method-of-moments and maximum-likelihood estimators.', 'Compute bias, variance and mean squared error, and the Cramér–Rao bound.', 'Find sufficient statistics and apply Rao–Blackwell.'],
      terms: ['estimator', 'method of moments', 'likelihood', 'bias', 'mean squared error', 'sufficient statistic'],
      topics: T('2', ['Method of Moments', 'Maximum Likelihood', 'Bias, Variance and MSE', 'Sufficiency']),
    },
    {
      id: 'ms-u3', code: '3', title: 'Interval Estimation', prereqs: ['ms-u2'],
      summary: 'Confidence intervals from pivotal quantities, and large-sample intervals.',
      rationale: 'An interval says how far the estimate can be trusted.',
      objectives: ['Build exact intervals from pivots for means, variances and uniform endpoints.', 'Build Wald, Wilson and delta-method intervals, and judge their coverage.'],
      terms: ['confidence interval', 'pivotal quantity', 'coverage', 'Wald interval', 'Wilson interval', 'delta method'],
      topics: T('3', ['Pivotal Quantities', 'Asymptotic Intervals']),
    },
    {
      id: 'ms-u4', code: '4', title: 'Hypothesis Testing', prereqs: ['ms-u3'],
      summary: 'The Neyman–Pearson lemma, likelihood-ratio tests and power.',
      rationale: 'Tests turn a question about a parameter into a decision with controlled error rates.',
      objectives: ['Derive most powerful tests with the Neyman–Pearson lemma.', 'Build likelihood-ratio tests and use Wilks’ chi-square approximation.', 'Compute power functions and the sample size a study needs.'],
      terms: ['null hypothesis', 'size', 'power', 'most powerful test', 'likelihood ratio', 'p-value'],
      topics: T('4', ['Neyman–Pearson Lemma', 'Likelihood-Ratio Tests', 'Power']),
    },
    {
      id: 'ms-u5', code: '5', title: 'Linear Models', prereqs: ['ms-u4'],
      summary: 'Least squares, inference in regression, and analysis of variance.',
      rationale: 'Linear models are the workhorse of applied statistics, and their theory ties the course together.',
      objectives: ['Fit a line by least squares and compute R².', 'Test and estimate the slope with the t distribution.', 'Compare group means with one-way ANOVA.'],
      terms: ['least squares', 'residual', 'R²', 'standard error of the slope', 'ANOVA', 'F statistic'],
      topics: T('5', ['Least Squares', 'Inference in Regression', 'ANOVA']),
    },
    {
      id: 'ms-u6', code: '6', title: 'Bayesian Inference', prereqs: ['ms-u2'],
      summary: 'Priors and posteriors, conjugate families, and credible intervals.',
      rationale: 'Bayesian inference answers probability questions about parameters directly, by combining data with prior knowledge.',
      objectives: ['Compute posteriors with Bayes’ theorem.', 'Update Beta–binomial, Gamma–Poisson and normal–normal models.', 'Report credible intervals and posterior probabilities, and check prior sensitivity.'],
      terms: ['prior', 'posterior', 'conjugate prior', 'precision', 'credible interval', 'posterior probability'],
      topics: T('6', ['Priors and Posteriors', 'Conjugacy', 'Credible Intervals']),
    },
  ],
};
