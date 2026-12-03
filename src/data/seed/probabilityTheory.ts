import type { CourseSpec } from '../build';

/**
 * Probability Theory: probability spaces, conditional probability, random
 * variables and their distributions, joint distributions, expectation, the
 * limit theorems and Markov chains. Built to the full standard (lesson,
 * guided steps, six questions and a lab game per topic).
 *
 * Scope follows Grinstead & Snell's Introduction to Probability (free under
 * the GNU FDL) and MIT OpenCourseWare 18.05; wording, examples and questions
 * are original. Every numeric answer is recomputed by
 * docs/verification/probability_theory_check.py.
 * Verification: docs/verification/probability-theory.md.
 */
export const probabilityTheory: CourseSpec = {
  subject: {
    id: 'pt',
    name: 'Probability Theory',
    shortName: 'Probability',
    description: 'Probability spaces, conditional probability and Bayes’ theorem, random variables and the standard distributions, joint distributions, expectation and variance, the limit theorems and Markov chains.',
    level: 'University (upper division)',
    category: 'Mathematics',
    objectives: [
      'Model a random experiment with a sample space, events and a probability that obeys the axioms.',
      'Count equally likely outcomes with permutations and combinations.',
      'Condition on information, test independence, and update beliefs with the law of total probability and Bayes’ theorem.',
      'Describe random variables by their mass functions, densities and distribution functions, and transform them.',
      'Recognise and use the binomial, geometric, Poisson, uniform, exponential, normal, gamma and beta distributions.',
      'Work with joint distributions, independence, covariance and correlation.',
      'Compute expectations, variances, moment-generating functions and conditional expectations.',
      'Apply Markov and Chebyshev inequalities, the law of large numbers and the central limit theorem.',
      'Analyse Markov chains: transition matrices, classes of states, stationary distributions and random walks.',
    ],
    scope: 'Eight units: probability spaces; conditional probability; random variables; distributions; joint distributions; expectation and variance; limit theorems; Markov chains. Discrete and continuous cases side by side; measure theory is left to the Measure Theory course.',
    priorKnowledge: 'Single-variable calculus (AP Calculus BC): sums, integrals and series. Some linear algebra helps for Markov chains.',
    targetProficiency: 'A first university course in probability, preparing for Mathematical Statistics, Stochastic Processes, Machine Learning and Statistical Mechanics.',
    weeklyHours: 5,
    emblem: 'bell',
    provenance: 'scope-reference',
    catalog: { facultyId: 'math', departmentId: 'math-prob', courseId: 'probability-theory', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'pt-ref-gs', title: 'Introduction to Probability, 2nd rev. ed.', author: 'C. M. Grinstead & J. L. Snell (American Mathematical Society; free under the GNU FDL)', url: 'https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/book.html', note: 'Topics cite its chapter titles.' },
      { id: 'pt-ref-ocw', title: '18.05 Introduction to Probability and Statistics (Spring 2022)', author: 'J. Orloff & J. Bloom, MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/', note: 'Topics cite its class readings.' },
    ],
  },
  courseId: 'pt-c',
  courseTitle: 'Probability Theory',
  courseSummary: 'Eight units from sample spaces to Markov chains, with every answer recomputed and simulated.',
  units: [
    {
      id: 'pt-u1', code: '1', title: 'Probability Spaces',
      summary: 'Sample spaces and events, the axioms of probability, and counting equally likely outcomes.',
      rationale: 'Every probability statement needs a precise list of what can happen and a rule that assigns chances consistently.',
      objectives: ['Write down a sample space and describe events as subsets.', 'Derive complement, union and inclusion–exclusion rules from the axioms.', 'Count outcomes with the multiplication rule, permutations and combinations.'],
      terms: ['sample space', 'event', 'axioms of probability', 'inclusion–exclusion', 'permutation', 'combination'],
      topics: [
        { t: '1.1|Sample Spaces and Events', minutes: 40 },
        { t: '1.2|The Axioms of Probability', minutes: 45 },
        { t: '1.3|Counting and Equally Likely Outcomes', minutes: 55 },
      ],
    },
    {
      id: 'pt-u2', code: '2', title: 'Conditional Probability', prereqs: ['pt-u1'],
      summary: 'Conditional probability, independence, the law of total probability and Bayes’ theorem.',
      rationale: 'Information changes probabilities; conditioning is how to update them correctly.',
      objectives: ['Compute P(A | B) and use the multiplication rule.', 'Test events for independence and avoid confusing it with disjointness.', 'Split a problem into cases with the law of total probability.', 'Invert conditional probabilities with Bayes’ theorem, including base rates.'],
      terms: ['conditional probability', 'multiplication rule', 'independence', 'partition', 'law of total probability', 'Bayes’ theorem'],
      topics: [
        { t: '2.1|Conditional Probability', minutes: 45 },
        { t: '2.2|Independence', minutes: 45 },
        { t: '2.3|The Law of Total Probability', minutes: 45 },
        { t: '2.4|Bayes’ Theorem', minutes: 50 },
      ],
    },
    {
      id: 'pt-u3', code: '3', title: 'Random Variables', prereqs: ['pt-u2'],
      summary: 'Discrete and continuous random variables, distribution functions, and transformations.',
      rationale: 'Random variables turn outcomes into numbers, so that calculus and algebra can work on chance.',
      objectives: ['Write and check a probability mass function.', 'Use a density: normalise it and integrate it over intervals.', 'Move between a CDF and a PMF or PDF, and read quantiles.', 'Find the distribution of a function of a random variable.'],
      terms: ['random variable', 'probability mass function', 'probability density function', 'cumulative distribution function', 'quantile', 'change of variables'],
      topics: [
        { t: '3.1|Discrete Random Variables', minutes: 45 },
        { t: '3.2|Continuous Random Variables', minutes: 50 },
        { t: '3.3|Cumulative Distribution Functions', minutes: 45 },
        { t: '3.4|Transformations', minutes: 50 },
      ],
    },
    {
      id: 'pt-u4', code: '4', title: 'Distributions', prereqs: ['pt-u3'],
      summary: 'The standard discrete and continuous families and the stories behind them.',
      rationale: 'A handful of distributions model most of the randomness met in science; knowing their stories tells you which to use.',
      objectives: ['Use the Bernoulli, binomial, geometric and Poisson distributions and the Poisson limit of the binomial.', 'Use the uniform, exponential and normal distributions, memorylessness and standardisation.', 'Use the gamma and beta families and their links to the exponential and to proportions.'],
      terms: ['binomial distribution', 'Poisson distribution', 'memoryless', 'standard normal', 'gamma distribution', 'beta distribution'],
      topics: [
        { t: '4.1|Bernoulli, Binomial, Geometric and Poisson', minutes: 60 },
        { t: '4.2|Uniform, Exponential and Normal', minutes: 60 },
        { t: '4.3|Gamma and Beta', minutes: 50 },
      ],
    },
    {
      id: 'pt-u5', code: '5', title: 'Joint Distributions', prereqs: ['pt-u4'],
      summary: 'Joint, marginal and conditional distributions, independence of random variables, covariance and correlation.',
      rationale: 'Most questions involve several quantities at once, and how they move together.',
      objectives: ['Read marginals and conditionals from a joint table or density.', 'Decide whether random variables are independent.', 'Compute covariance and correlation and know what they miss.'],
      terms: ['joint distribution', 'marginal distribution', 'conditional distribution', 'independent random variables', 'covariance', 'correlation'],
      topics: [
        { t: '5.1|Joint, Marginal and Conditional Distributions', minutes: 55 },
        { t: '5.2|Independence of Random Variables', minutes: 45 },
        { t: '5.3|Covariance and Correlation', minutes: 50 },
      ],
    },
    {
      id: 'pt-u6', code: '6', title: 'Expectation and Variance', prereqs: ['pt-u5'],
      summary: 'Expectation and its linearity, variance, moment-generating functions and conditional expectation.',
      rationale: 'Averages and spreads summarise distributions, and linearity makes hard expectations easy.',
      objectives: ['Compute expectations, using indicators and linearity.', 'Compute variances, including of sums.', 'Use moment-generating functions to find moments and identify distributions.', 'Use conditional expectation and the law of total expectation.'],
      terms: ['expected value', 'linearity of expectation', 'indicator variable', 'variance', 'moment-generating function', 'conditional expectation'],
      topics: [
        { t: '6.1|Expectation and Its Linearity', minutes: 50 },
        { t: '6.2|Variance', minutes: 45 },
        { t: '6.3|Moment-Generating Functions', minutes: 50 },
        { t: '6.4|Conditional Expectation', minutes: 55 },
      ],
    },
    {
      id: 'pt-u7', code: '7', title: 'Limit Theorems', prereqs: ['pt-u6'],
      summary: 'Markov and Chebyshev inequalities, the law of large numbers and the central limit theorem.',
      rationale: 'Limit theorems explain why averages of many random quantities become predictable, and how fast.',
      objectives: ['Bound tail probabilities with Markov and Chebyshev.', 'State and use the weak law of large numbers.', 'Approximate sums and averages with the central limit theorem.'],
      terms: ['Markov inequality', 'Chebyshev inequality', 'law of large numbers', 'convergence in probability', 'central limit theorem', 'continuity correction'],
      topics: [
        { t: '7.1|Markov and Chebyshev Inequalities', minutes: 45 },
        { t: '7.2|The Law of Large Numbers', minutes: 45 },
        { t: '7.3|The Central Limit Theorem', minutes: 55 },
      ],
    },
    {
      id: 'pt-u8', code: '8', title: 'Markov Chains', prereqs: ['pt-u6'],
      summary: 'Transition matrices, classification of states, stationary distributions and random walks.',
      rationale: 'Markov chains model systems whose future depends only on the present, from weather to web pages to molecules.',
      objectives: ['Compute multi-step transition probabilities with matrix powers.', 'Classify states as communicating, recurrent, transient or periodic.', 'Find stationary distributions and use them for long-run behaviour.', 'Analyse random walks and the gambler’s ruin.'],
      terms: ['Markov property', 'transition matrix', 'recurrent state', 'transient state', 'stationary distribution', 'random walk'],
      topics: [
        { t: '8.1|Transition Matrices', minutes: 50 },
        { t: '8.2|Classification of States', minutes: 50 },
        { t: '8.3|Stationary Distributions', minutes: 55 },
        { t: '8.4|Random Walks', minutes: 55 },
      ],
    },
  ],
};
