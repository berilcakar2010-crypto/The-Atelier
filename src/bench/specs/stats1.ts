import type { BenchSpec } from '../types';
import { match, order, pick, sort } from './helpers';
import { bars, dialTo, fitLine, fmt, shadeNormal } from './statsKit';
import { slideX } from './calcKit';

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const choose = (n: number, k: number): number => (k === 0 ? 1 : (n * choose(n - 1, k - 1)) / k);

/** AP Statistics benches, units 1–4. */
export const STATS_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'stats-u1-1-1',
    title: 'Question Desk',
    intro: 'Decide which questions statistics can answer, and why variation is the whole point.',
    rounds: [
      sort('Is it a statistical question (one that expects variability in the answers)?', ['Statistical', 'Not statistical'], [
        ['How many hours do students at my school sleep?', 0], ['How tall am I?', 1], ['Do heavier dogs live shorter lives?', 0], ['What is the capital of Turkey?', 1], ['How long do phone batteries last?', 0], ['How many days are in June?', 1],
      ], 'A statistical question anticipates variation: different individuals give different answers, so we need data and summaries.'),
      order('Put the steps of a statistical investigation in order.', ['Ask a question that anticipates variability', 'Collect appropriate data', 'Analyse the data with graphs and numbers', 'Interpret the results in context'], 'Question → data → analysis → conclusion in context. Every unit of the course is a step in this cycle.'),
      pick('Which statements about variation are true?', [
        ['Different individuals give different values', true], ['Two random samples usually give different statistics', true], ['Variation means the data are wrong', false], ['With enough data, variation disappears', false],
      ], 'Variation is a property of the world, not an error. Statistics asks whether a pattern is bigger than that natural variation.'),
    ],
  },
  {
    id: 'stats-u1-1-2',
    title: 'Variable Sorter',
    intro: 'Sort the columns of a data table into categorical and quantitative.',
    rounds: [
      sort('Sort each variable.', ['Categorical', 'Quantitative'], [
        ['Eye colour', 0], ['Height in cm', 1], ['Postal code', 0], ['Number of pets', 1], ['Favourite subject', 0], ['Reaction time (s)', 1],
      ], 'Ask whether arithmetic on the values makes sense. Postal codes are numbers but labels; averaging them is meaningless.'),
      sort('Discrete or continuous? (all quantitative)', ['Discrete', 'Continuous'], [
        ['Number of siblings', 0], ['Mass of an apple', 1], ['Goals in a match', 0], ['Time to run 100 m', 1], ['Cars in a car park', 0], ['Temperature', 1],
      ], 'Discrete values can be counted; continuous values fill an interval and are measured.'),
      match('Match the term to its meaning.', [
        ['Individual', 'The object described by a row of data'], ['Variable', 'A characteristic recorded for each individual'], ['Distribution', 'The values a variable takes and how often'],
      ], 'A data table has individuals as rows and variables as columns.'),
    ],
  },
  {
    id: 'stats-u1-1-3',
    title: 'Tally Table',
    intro: 'Turn raw categories into counts and relative frequencies.',
    rounds: [
      dialTo({
        prompt: 'Of 40 students, how many must choose “apple” for apple’s relative frequency to be **0.35**? Turn the dial.',
        label: 'Apple count', range: [0, 40], step: 1, start: 5, value: (k) => k / 40, target: 0.35, tol: 0.01,
        show: (k) => `relative frequency = ${k}/40 = ${fmt(k / 40, 3)}`,
        why: 'Relative frequency = count / total, so 0.35 × 40 = 14.',
      }),
      match('Match each table to what it reports.', [
        ['Frequency table', 'Counts in each category'], ['Relative frequency table', 'Proportions that sum to 1'], ['Percent table', 'Proportions × 100'],
      ], 'Relative frequencies let you compare groups of different sizes.'),
      pick('A relative frequency table for fruit shows apple 0.35, banana 0.30, orange 0.25. What is true?', [
        ['The remaining categories have 0.10 together', true], ['Apple is the most common', true], ['Exactly 35 students chose apple', false], ['The proportions can sum to more than 1', false],
      ], 'Relative frequencies sum to 1; you need the total to recover the counts.'),
    ],
  },
  {
    id: 'stats-u1-1-4',
    title: 'Chart Picker',
    intro: 'Choose and read the right graph for a categorical variable.',
    rounds: [
      sort('Which graphs suit a single categorical variable?', ['Suitable', 'Not suitable'], [
        ['Bar chart', 0], ['Pie chart', 0], ['Histogram', 1], ['Boxplot', 1], ['Segmented bar chart', 0], ['Stemplot', 1],
      ], 'Bar and pie charts show categories. Histograms, boxplots and stemplots need a quantitative scale.'),
      pick('Which features make a bar chart honest?', [
        ['The vertical axis starts at zero', true], ['Bars have equal widths', true], ['Bars touch, like a histogram', false], ['3-D effects make larger bars look bigger', false],
      ], 'Bar heights compare counts, so a truncated axis or 3-D effects exaggerate differences.'),
      order('Order these categories from tallest bar to shortest: bus 0.42, walk 0.28, car 0.20, bike 0.10.', ['Bus', 'Walk', 'Car', 'Bike'], 'Ordering bars by frequency (a Pareto chart) makes comparison easier.'),
    ],
  },
  {
    id: 'stats-u1-1-5',
    title: 'Histogram Studio',
    intro: 'Match quantitative data to histograms, dotplots and stemplots.',
    rounds: [
      match('Match the graph to its strength.', [
        ['Dotplot', 'Shows every value for small data sets'], ['Stemplot', 'Keeps the actual digits while showing shape'], ['Histogram', 'Shows the shape of large data sets'], ['Cumulative graph', 'Reads off percentiles'],
      ], 'All four show a quantitative distribution, at different levels of detail.'),
      sort('Stemplot with stems as tens. Which stem does each value go on?', ['Stem 2', 'Stem 3', 'Stem 4'], [
        ['23', 0], ['28', 0], ['31', 1], ['35', 1], ['39', 1], ['42', 2],
      ], 'The stem is every digit but the last; the leaf is the last digit.'),
      pick('Which statements about histograms are true?', [
        ['Bars touch because the scale is continuous', true], ['Changing the bin width can change the apparent shape', true], ['The order of bars can be rearranged', false], ['Each bar shows one individual', false],
      ], 'A histogram groups values into equal-width bins along a number line.'),
    ],
  },
  {
    id: 'stats-u1-1-6',
    title: 'Shape Describer',
    intro: 'Describe a distribution: shape, centre, spread and unusual features.',
    rounds: [
      match('Match the shape to its description.', [
        ['Right-skewed', 'Long tail towards large values'], ['Left-skewed', 'Long tail towards small values'], ['Symmetric', 'Mirror image about the centre'], ['Bimodal', 'Two clear peaks'],
      ], 'The tail names the skew.'),
      sort('Which variable is likely right- or left-skewed?', ['Right-skewed', 'Left-skewed'], [
        ['Household income', 0], ['Age at death in a rich country', 1], ['House prices', 0], ['Scores on an easy test', 1], ['Number of social-media followers', 0], ['Gestation length', 1],
      ], 'A natural floor with a few huge values gives right skew; a ceiling with a few low values gives left skew.'),
      pick('A full description of a distribution should mention…', [
        ['Shape', true], ['Centre', true], ['Spread', true], ['Unusual features such as outliers', true], ['The colour of the graph', false],
      ], 'Shape, Outliers, Centre, Spread (SOCS), all in context.'),
    ],
  },
  {
    id: 'stats-u1-1-7',
    title: 'Outlier Tug',
    intro: 'Drag one extreme value and watch the mean chase it while the median stays put.',
    rounds: [
      dialTo({
        prompt: 'Data: 4, 5, 6, 7, 8 and one more value $v$. Turn $v$ until the **mean is 8**.',
        label: 'v', range: [0, 40], step: 0.5, start: 5, value: (v) => mean([4, 5, 6, 7, 8, v]), target: 8, tol: 0.2,
        show: (v) => `mean = ${fmt(mean([4, 5, 6, 7, 8, v]), 2)}, median = ${fmt(median([4, 5, 6, 7, 8, v]), 2)}`,
        why: 'Total must be 6 × 8 = 48, so v = 48 − 30 = 18. The median barely moved: it is resistant, the mean is not.',
      }),
      match('Match each statistic to what it measures.', [
        ['Mean', 'Balance point of the data'], ['Median', 'Middle value'], ['Standard deviation', 'Typical distance from the mean'], ['IQR', 'Range of the middle half'],
      ], 'Mean and SD go together; median and IQR go together.'),
      sort('Resistant to outliers?', ['Resistant', 'Not resistant'], [
        ['Median', 0], ['IQR', 0], ['Mean', 1], ['Standard deviation', 1], ['Range', 1], ['Q1', 0],
      ], 'Statistics based on position (median, quartiles, IQR) ignore how far an extreme value is.'),
    ],
  },
  {
    id: 'stats-u1-1-8',
    title: 'Boxplot Builder',
    intro: 'Build a boxplot and flag outliers with the 1.5 × IQR rule.',
    rounds: [
      order('Put the five-number summary in order.', ['Minimum', 'Q1', 'Median', 'Q3', 'Maximum'], 'A boxplot draws these five numbers, with outliers shown separately.'),
      dialTo({
        prompt: 'Q1 = 10 and Q3 = 18. Slide the fence to the **upper outlier boundary**.',
        label: 'Upper fence', range: [15, 45], step: 0.5, start: 20, value: (v) => v, target: 30, tol: 1,
        show: (v) => `fence at ${fmt(v, 1)}`,
        why: 'IQR = 8, so Q3 + 1.5 × IQR = 18 + 12 = 30. Values above 30 are outliers.',
      }),
      pick('A boxplot’s whisker stops at 27 and a dot sits at 34. What do you know?', [
        ['34 is an outlier', true], ['27 is the largest value that is not an outlier', true], ['The mean is inside the box', false], ['Half the data lie between the whiskers', false],
      ], 'Whiskers reach the most extreme non-outliers; the box holds the middle 50%.'),
    ],
  },
  {
    id: 'stats-u1-1-9',
    title: 'Side-by-Side',
    intro: 'Compare two distributions properly: with comparison words and context.',
    rounds: [
      pick('Class A median 72, IQR 10; Class B median 65, IQR 22. Which comparisons are correct?', [
        ['Class A has a higher typical score', true], ['Class B’s scores are more variable', true], ['Every student in A beat every student in B', false], ['Both classes have the same centre', false],
      ], 'Compare centre and spread with explicit comparison words (“higher than”, “more variable than”).'),
      sort('Which summary should you use?', ['Median and IQR', 'Mean and SD'], [
        ['Strongly skewed incomes', 0], ['Roughly symmetric heights', 1], ['Data with big outliers', 0], ['Symmetric test scores with no outliers', 1],
      ], 'Skew and outliers → resistant measures; symmetric → mean and SD.'),
      order('Order the steps to compare two groups.', ['Graph both groups on a common scale', 'Compare shapes', 'Compare centres', 'Compare spreads and outliers', 'Conclude in context'], 'A common scale is essential: otherwise comparisons mislead.'),
    ],
  },
  {
    id: 'stats-u1-normal',
    title: 'Bell Curve Bench',
    intro: 'Shade areas under a normal curve and find percentiles.',
    rounds: [
      shadeNormal({
        prompt: 'IQ scores are $N(100, 15)$. Drag the cut-off until **84%** of scores lie to its left.',
        mu: 100, sigma: 15, side: 'left', target: 0.8413, start: 80, xLabel: 'IQ',
        why: 'About 84% lies below μ + σ (68% within one SD, plus 16% below it), so the cut-off is 115.',
      }),
      match('Match by the empirical rule.', [
        ['Within 1 SD of the mean', 'About 68%'], ['Within 2 SD of the mean', 'About 95%'], ['Within 3 SD of the mean', 'About 99.7%'],
      ], 'The 68–95–99.7 rule holds for any normal distribution.'),
      shadeNormal({
        prompt: 'Heights are $N(170, 8)$ cm. Drag the cut-off until the **tallest 10%** are shaded.',
        mu: 170, sigma: 8, side: 'right', target: 0.1, start: 172, xLabel: 'height (cm)',
        why: 'The 90th percentile is z ≈ 1.28, so 170 + 1.28 × 8 ≈ 180.3 cm.',
      }),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'stats-u2-2-1',
    title: 'Relationship Radar',
    intro: 'Decide which pairs of variables are related and how to study them.',
    rounds: [
      sort('Which display fits each pair?', ['Two-way table', 'Scatterplot'], [
        ['Gender and favourite sport', 0], ['Height and arm span', 1], ['Smoker (yes/no) and lung disease (yes/no)', 0], ['Hours studied and test score', 1], ['School and preferred lunch', 0], ['Age and price of a car', 1],
      ], 'Two categorical variables → a two-way table; two quantitative variables → a scatterplot.'),
      match('Match the role.', [
        ['Explanatory variable', 'May help explain or predict changes'], ['Response variable', 'Measures the outcome'], ['Association', 'Knowing one variable helps predict the other'],
      ], 'Explanatory goes on the x-axis; response on the y-axis.'),
      pick('Which are examples of an association?', [
        ['Taller people tend to weigh more', true], ['Smokers are more likely to get lung disease', true], ['Coin flips and the day of the week', false], ['Shoe size and favourite colour', false],
      ], 'Association is about tendencies, not certainty; it does not prove causation.'),
    ],
  },
  {
    id: 'stats-u2-2-2',
    title: 'Two-Way Table',
    intro: 'Read joint and marginal frequencies from a two-way table.',
    rounds: [
      match('A table: 30 boys like maths, 20 do not; 25 girls like maths, 25 do not. Match each quantity.', [
        ['Joint frequency (girls who like maths)', '25'], ['Marginal frequency (all who like maths)', '55'], ['Grand total', '100'], ['Marginal frequency (boys)', '50'],
      ], 'Joint frequencies are inside cells; marginals are row or column totals.'),
      pick('Which graphs show two categorical variables?', [
        ['Side-by-side bar chart', true], ['Segmented bar chart', true], ['Mosaic plot', true], ['Scatterplot', false], ['Histogram', false],
      ], 'Segmented and mosaic plots show conditional proportions visually.'),
      order('Order the steps to make a segmented bar chart.', ['Choose which variable defines the bars', 'Compute conditional proportions within each bar', 'Stack segments to a height of 1', 'Compare segments across bars'], 'Bars all have height 1 so groups of different sizes compare fairly.'),
    ],
  },
  {
    id: 'stats-u2-2-3',
    title: 'Conditional Lens',
    intro: 'Use conditional proportions to see whether two categorical variables are associated.',
    rounds: [
      dialTo({
        prompt: 'Group A: 30 of 50 like maths. Group B has 50 people. How many in B must like maths for **no association** (equal conditional proportions)?',
        label: 'B count', range: [0, 50], step: 1, start: 10, value: (k) => k / 50, target: 0.6, tol: 0.01,
        show: (k) => `A: 0.60, B: ${fmt(k / 50, 2)}`,
        why: 'No association means the conditional proportions match: 30/50 = 0.6, so 30 of 50.',
      }),
      match('Match the proportion to its type.', [
        ['P(likes maths)', 'Marginal'], ['P(likes maths and is a girl)', 'Joint'], ['P(likes maths | girl)', 'Conditional'],
      ], 'Conditional proportions restrict to one row or column.'),
      pick('Smokers: 12% get the disease. Non-smokers: 4%. What is true?', [
        ['The variables are associated', true], ['Smokers have three times the risk', true], ['Smoking is proven to cause it', false], ['There is no association', false],
      ], 'Different conditional proportions show association; causation needs an experiment.'),
    ],
  },
  {
    id: 'stats-u2-2-4',
    title: 'Scatter Reader',
    intro: 'Describe scatterplots by direction, form, strength and unusual features.',
    rounds: [
      match('Match the feature to the question it answers.', [
        ['Direction', 'Up or down from left to right?'], ['Form', 'Straight or curved?'], ['Strength', 'How tightly do points follow the form?'], ['Unusual features', 'Outliers or clusters?'],
      ], 'Always describe all four, in context.'),
      sort('Positive or negative association?', ['Positive', 'Negative'], [
        ['Hours studied vs test score', 0], ['Car age vs price', 1], ['Height vs weight', 0], ['Altitude vs air temperature', 1], ['Outside temperature vs ice-cream sales', 0], ['Hours of TV vs exam score', 1],
      ], 'Positive: both rise together. Negative: one rises as the other falls.'),
      pick('Which descriptions are good?', [
        ['“A strong, positive, linear association between hours studied and score”', true], ['“A moderate, negative, curved relationship between speed and fuel economy”', true], ['“The correlation is high”', false], ['“It goes up”', false],
      ], 'Name direction, form and strength and use the variable names.'),
    ],
  },
  {
    id: 'stats-u2-2-5',
    title: 'Correlation Meter',
    intro: 'Estimate r from a scatter and learn what it ignores.',
    rounds: [
      match('Match each pattern to its r.', [
        ['Points on a perfect rising line', 'r = 1'], ['Tight falling band', 'r ≈ −0.9'], ['Shapeless cloud', 'r ≈ 0'], ['Loose rising band', 'r ≈ 0.5'],
      ], 'r measures the strength and direction of a linear relationship only.'),
      pick('Which properties of r are true?', [
        ['r has no units', true], ['r does not change if you swap x and y', true], ['r is resistant to outliers', false], ['r = 0 means no relationship of any kind', false],
      ], 'r = 0 can hide a strong curved relationship; one outlier can change r a lot.'),
      sort('Does r change?', ['r unchanged', 'r changes'], [
        ['Convert x from cm to inches', 0], ['Add 10 to every y', 0], ['Swap x and y', 0], ['Add one far outlier', 1], ['Multiply every y by −1', 1],
      ], 'Linear unit changes keep r (a negative multiple flips its sign); outliers can move r a lot.'),
    ],
  },
  {
    id: 'stats-u2-2-6',
    title: 'Prediction Line',
    intro: 'Use a regression line to predict, and know when not to.',
    rounds: [
      slideX({
        prompt: 'Price = 25000 − 1800·(age). Slide to the **age** at which the predicted price is **16000**.',
        f: (x) => 25000 - 1800 * x, x: [0, 12], y: [0, 26000], target: 5, tol: 0.1, step: 0.05, start: 1, label: 'age', xLabel: 'age (years)', yLabel: 'price', guides: [16000],
        readout: (v) => `predicted price = ${fmt(25000 - 1800 * v, 0)}`,
        why: '25000 − 1800a = 16000 gives a = 5 years.',
      }),
      match('Match the part of ŷ = a + bx to its meaning.', [
        ['b', 'Predicted change in y per unit increase in x'], ['a', 'Predicted y when x = 0'], ['ŷ', 'Predicted value of the response'],
      ], 'Interpret the slope as a predicted (average) change, in context.'),
      pick('Which predictions from a model fitted to ages 1–10 are risky?', [
        ['Age 40', true], ['Age −2', true], ['Age 6', false], ['Age 3.5', false],
      ], 'Predictions far outside the data (extrapolation) are unreliable.'),
    ],
  },
  {
    id: 'stats-u2-2-7',
    title: 'Residual Lab',
    intro: 'Measure residuals and read a residual plot.',
    rounds: [
      dialTo({
        prompt: 'ŷ = 3 + 2x. A point at x = 4 has residual **−1.5**. Turn the dial to its actual y.',
        label: 'y', range: [0, 20], step: 0.1, start: 14, value: (y) => y - (3 + 2 * 4), target: -1.5, tol: 0.1,
        show: (y) => `residual = ${fmt(y, 1)} − 11 = ${fmt(y - 11, 2)}`,
        why: 'Residual = y − ŷ, so y = 11 − 1.5 = 9.5.',
      }),
      match('Match the residual plot to its message.', [
        ['Random scatter around 0', 'A linear model is appropriate'], ['Clear curve', 'The relationship is not linear'], ['Fan shape', 'Spread changes with x'],
      ], 'A good linear model leaves only random noise in the residuals.'),
      pick('Which statements about residuals are true?', [
        ['A positive residual means the point is above the line', true], ['Least-squares residuals sum to zero', true], ['A residual is ŷ − y', false], ['A small residual proves causation', false],
      ], 'Residual = actual − predicted.'),
    ],
  },
  {
    id: 'stats-u2-2-8',
    title: 'Least-Squares Fitter',
    intro: 'Tilt a line by hand until the squared residuals are as small as possible.',
    rounds: [
      fitLine({
        prompt: 'The line always passes through $(\\bar x,\\bar y)$. Tilt it until the **sum of squared residuals is smallest**.',
        xs: [1, 2, 3, 4, 5, 6], ys: [2.1, 3.9, 6.2, 7.8, 10.1, 12.2], range: [-1, 4], step: 0.01, start: 0.5, tol: 0.05, x: [0, 7], y: [0, 14], xLabel: 'x', yLabel: 'y',
        why: 'The least-squares slope b = r·(s_y/s_x) ≈ 2.01 minimises Σ(y − ŷ)².',
      }),
      match('Match each formula.', [
        ['Slope', 'b = r·s_y / s_x'], ['Intercept', 'a = ȳ − b·x̄'], ['Coefficient of determination', 'r²'],
      ], 'The line passes through (x̄, ȳ); its slope scales r by the ratio of SDs.'),
      pick('r² = 0.81 for score vs hours. Which interpretations are right?', [
        ['81% of the variation in score is accounted for by the linear model with hours', true], ['r = 0.9 (if the association is positive)', true], ['81% of predictions are correct', false], ['Scores increase by 0.81 per hour', false],
      ], 'r² is the fraction of variation in y explained by the line.'),
    ],
  },
  {
    id: 'stats-u2-2-9',
    title: 'Straightening Bench',
    intro: 'Spot curved patterns and influential points, and straighten data with logs.',
    rounds: [
      sort('Which transformation would straighten the data?', ['Take log of y', 'Take square root of y'], [
        ['Bacteria doubling every hour', 0], ['Investment growing 5% a year', 0], ['Area of a square vs side length', 1], ['Distance fallen vs time (∝ t²)', 1],
      ], 'Exponential growth becomes linear in log y; power 2 becomes linear in √y.'),
      match('Match the point to its type.', [
        ['Far from the line in y', 'Outlier (large residual)'], ['Far from the others in x', 'High-leverage point'], ['Removing it changes the slope a lot', 'Influential point'],
      ], 'High-leverage points pull the line towards themselves.'),
      pick('After taking log y, the residual plot is random scatter. What follows?', [
        ['An exponential model fits the original data well', true], ['A linear model for log y is appropriate', true], ['The original data were linear', false], ['Logs always improve a model', false],
      ], 'Check the residual plot after every transformation.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'stats-u3-3-1',
    title: 'Truth Detector',
    intro: 'Find out whether data can be trusted to answer a question.',
    rounds: [
      pick('Which data collection plans give trustworthy conclusions?', [
        ['A random sample of all students', true], ['A randomised experiment comparing two treatments', true], ['An online poll anyone can answer', false], ['Asking your friends', false],
      ], 'Randomness protects against bias, whether sampling or assigning treatments.'),
      match('Match the method to what it allows.', [
        ['Random sampling', 'Generalise to the population'], ['Random assignment', 'Conclude cause and effect'], ['Neither', 'Conclusions only about these individuals'],
      ], 'The scope of a conclusion depends on how the data were produced.'),
      order('Order the investigation steps.', ['Define the population and question', 'Choose a sampling or experimental method', 'Collect data', 'Analyse and conclude'], 'Plan first: bad data cannot be rescued by analysis.'),
    ],
  },
  {
    id: 'stats-u3-3-2',
    title: 'Study Planner',
    intro: 'Tell observational studies from experiments, and populations from samples.',
    rounds: [
      sort('Observational study or experiment?', ['Observational', 'Experiment'], [
        ['Survey students about sleep and grades', 0], ['Randomly give half the plants fertiliser', 1], ['Compare cancer rates of smokers and non-smokers', 0], ['Assign volunteers to a new drug or a placebo', 1], ['Record traffic at two junctions', 0], ['Randomly assign classes to two teaching methods', 1],
      ], 'An experiment imposes a treatment; an observational study does not.'),
      match('Match the term.', [
        ['Population', 'Everyone we want to know about'], ['Sample', 'The part we actually collect data from'], ['Census', 'Data from the entire population'], ['Parameter', 'A number describing the population'],
      ], 'Statistics from samples estimate parameters of populations.'),
      pick('Why can observational studies not show causation?', [
        ['Confounding variables may explain the association', true], ['Individuals choose their own “treatment”', true], ['They use too few people', false], ['They never use random sampling', false],
      ], 'Without random assignment, groups may differ in other ways.'),
    ],
  },
  {
    id: 'stats-u3-3-3',
    title: 'Sampling Machine',
    intro: 'Choose random sampling methods that fit the population.',
    rounds: [
      match('Match the method.', [
        ['Simple random sample', 'Every group of n individuals is equally likely'], ['Stratified', 'Random samples within similar groups'], ['Cluster', 'Randomly choose whole groups'], ['Systematic', 'Random start, then every kth individual'],
      ], 'All four involve chance; they differ in how the chance is organised.'),
      order('Order the steps for an SRS using random numbers.', ['Label every individual 1 to N', 'Generate random integers from 1 to N', 'Skip repeats', 'Stop when you have n distinct labels'], 'Labelling and skipping repeats keeps every individual equally likely.'),
      pick('When is stratified sampling better than an SRS?', [
        ['When strata differ on the response but are similar inside', true], ['When you want precise estimates for each subgroup', true], ['When strata are all identical', false], ['When you want to avoid randomness', false],
      ], 'Stratifying on a related variable reduces variability.'),
    ],
  },
  {
    id: 'stats-u3-3-4',
    title: 'Bias Hunter',
    intro: 'Spot the bias that ruins a survey.',
    rounds: [
      match('Match the scenario to its bias.', [
        ['Phone survey of landlines only', 'Undercoverage'], ['Only 20% reply to a mailed survey', 'Nonresponse bias'], ['“Don’t you agree the new park is a waste?”', 'Response bias (wording)'], ['Radio listeners call in to vote', 'Voluntary response bias'],
      ], 'Bias is systematic; larger samples do not fix it.'),
      pick('Which fixes reduce bias?', [
        ['Use a random sample from a complete frame', true], ['Follow up with non-respondents', true], ['Neutral question wording', true], ['Simply take a bigger convenience sample', false],
      ], 'Fix how data are collected, not how many.'),
      sort('Bias or variability?', ['Bias (systematic)', 'Sampling variability (random)'], [
        ['Always overestimating because of the wording', 0], ['Different random samples giving different results', 1], ['Missing everyone without internet', 0], ['A small sample giving a wide spread of estimates', 1],
      ], 'Larger random samples reduce variability, not bias.'),
    ],
  },
  {
    id: 'stats-u3-3-5',
    title: 'Experiment Builder',
    intro: 'Assemble an experiment: units, treatments, control and randomisation.',
    rounds: [
      match('Match the term.', [
        ['Experimental units', 'What treatments are applied to'], ['Factor', 'An explanatory variable that is manipulated'], ['Treatment', 'A specific condition applied'], ['Control group', 'A baseline for comparison'],
      ], 'Experiments compare treatments applied to units.'),
      order('Order the steps of a completely randomised design.', ['Recruit experimental units', 'Randomly assign units to treatments', 'Apply the treatments', 'Measure the response', 'Compare the groups'], 'Random assignment happens before treatment.'),
      pick('Which are principles of good experimental design?', [
        ['Comparison', true], ['Random assignment', true], ['Replication', true], ['Control of other variables', true], ['Letting units choose their treatment', false],
      ], 'Compare, randomise, replicate, control.'),
    ],
  },
  {
    id: 'stats-u3-3-6',
    title: 'Design Selector',
    intro: 'Choose between completely randomised, block and matched-pairs designs.',
    rounds: [
      match('Match the situation to the design.', [
        ['Units are similar in every way that matters', 'Completely randomised'], ['Units differ by gender, which affects the response', 'Randomised block'], ['Each person tries both treatments', 'Matched pairs'],
      ], 'Block on a variable you know affects the response.'),
      pick('Why use a placebo and blinding?', [
        ['To control the placebo effect', true], ['To stop expectations influencing the measurements', true], ['To make the sample larger', false], ['To allow generalisation to everyone', false],
      ], 'Double-blind: neither subjects nor those measuring know the treatment.'),
      sort('Which design is it?', ['Matched pairs', 'Randomised block'], [
        ['Twins: one gets each treatment', 0], ['Left hand vs right hand on the same person', 0], ['Separate random assignment for boys and girls', 1], ['Random assignment within each farm', 1],
      ], 'Matched pairs is a block design with blocks of size two.'),
    ],
  },
  {
    id: 'stats-u3-3-7',
    title: 'Scope Judge',
    intro: 'Decide what an experiment lets you conclude, and about whom.',
    rounds: [
      sort('What conclusion is allowed?', ['Cause and effect', 'Association only'], [
        ['Random assignment of volunteers to diets', 0], ['Survey of a random sample about diets', 1], ['Random assignment of plots to fertilisers', 0], ['Records of patients who chose a treatment', 1],
      ], 'Only random assignment supports causal conclusions.'),
      match('Match the design to the population we can generalise to.', [
        ['Random sample, random assignment', 'The population, with causation'], ['Volunteers, random assignment', 'People like the volunteers, with causation'], ['Random sample, no assignment', 'The population, association only'],
      ], 'Sampling → who; assignment → why.'),
      pick('A difference between groups is “statistically significant”. What does that mean?', [
        ['It is too large to be plausibly due to random assignment alone', true], ['The difference is important in practice', false], ['Every subject responded', false], ['The result cannot be wrong', false],
      ], 'Significant means unlikely by chance, not necessarily large.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'stats-u4-prob-4-1',
    title: 'Pattern or Chance',
    intro: 'Tell random patterns from real ones, and short runs from the long run.',
    rounds: [
      pick('Which statements about randomness are true?', [
        ['Short random sequences often contain streaks', true], ['In the long run the relative frequency settles near the probability', true], ['After five heads, tails is “due”', false], ['Random means evenly alternating', false],
      ], 'The law of large numbers is about the long run, not the next flip.'),
      dialTo({
        prompt: 'A fair coin is flipped $n$ times. The typical gap between the proportion of heads and 0.5 is about $0.5/\\sqrt n$. Turn $n$ until it is **0.01**.',
        label: 'n', range: [10, 5000], step: 10, start: 50, value: (n) => 0.5 / Math.sqrt(n), target: 0.01, tol: 0.001,
        show: (n) => `typical gap ≈ ${fmt(0.5 / Math.sqrt(n), 4)}`,
        why: '0.5/√n = 0.01 gives √n = 50, n = 2500. Long-run frequencies settle, slowly.',
      }),
      match('Match the term.', [
        ['Random process', 'Individual outcomes are unpredictable'], ['Probability', 'Long-run relative frequency'], ['Law of large numbers', 'Proportion settles as trials increase'],
      ], 'Randomness is unpredictable in the short run but regular in the long run.'),
    ],
  },
  {
    id: 'stats-u4-prob-4-2',
    title: 'Simulation Table',
    intro: 'Design a simulation with random digits.',
    rounds: [
      order('Order the steps of a simulation.', ['State the question', 'Assign digits to outcomes', 'Run many trials', 'Record the outcome of each trial', 'Estimate the probability as a proportion'], 'A simulation imitates the random process many times.'),
      pick('Assign digits for an event with probability 0.3. Which assignments work?', [
        ['0, 1, 2 = success; 3–9 = failure', true], ['00–29 = success; 30–99 = failure', true], ['1, 2, 3 = success; 0, 4–9 = failure', true], ['0–3 = success; 4–9 = failure', false],
      ], 'Three of ten single digits, or 30 of 100 pairs, gives 0.3.'),
      match('Match the simulation to the digit assignment.', [
        ['Fair coin', 'Even = heads, odd = tails'], ['Die roll', 'Digits 1–6, skip 0, 7, 8, 9'], ['Free-throw shooter with 70% success', 'Digits 0–6 = make'],
      ], 'Skipping unused digits keeps outcomes equally likely.'),
    ],
  },
  {
    id: 'stats-u4-prob-4-3',
    title: 'Probability Rules',
    intro: 'Use the basic rules: sample spaces, complements and equally likely outcomes.',
    rounds: [
      dialTo({
        prompt: 'Two dice are rolled. Count the outcomes in the event **sum = 7** (out of 36).',
        label: 'Outcomes', range: [0, 36], step: 1, start: 1, value: (k) => k / 36, target: 6 / 36, tol: 0.01,
        show: (k) => `P = ${k}/36 = ${fmt(k / 36, 3)}`,
        why: '(1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 outcomes, P = 1/6.',
      }),
      match('Match the rule.', [
        ['Complement', 'P(not A) = 1 − P(A)'], ['Equally likely outcomes', 'P(A) = favourable / total'], ['Sum of all outcomes', 'Probabilities add to 1'],
      ], 'The complement rule is often the quickest route.'),
      pick('Which are valid probabilities?', [
        ['0', true], ['0.999', true], ['1', true], ['1.2', false], ['−0.1', false],
      ], 'Every probability lies between 0 and 1.'),
    ],
  },
  {
    id: 'stats-u4-prob-4-4',
    title: 'Overlap Bench',
    intro: 'Decide whether events overlap, and add probabilities correctly.',
    rounds: [
      sort('Mutually exclusive?', ['Mutually exclusive', 'Can happen together'], [
        ['Rolling a 2 and rolling a 5 on one die', 0], ['Drawing a heart and drawing a king', 1], ['Being 15 and being 16 years old', 0], ['Being a student and having a job', 1],
      ], 'Mutually exclusive events have no outcomes in common.'),
      dialTo({
        prompt: 'P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.15. Turn the dial to P(A or B).',
        label: 'P(A or B)', range: [0, 1], step: 0.01, start: 0.9, value: (v) => v, target: 0.75, tol: 0.02,
        show: (v) => `your answer: ${fmt(v, 2)}`,
        why: 'P(A or B) = 0.5 + 0.4 − 0.15 = 0.75: subtract the overlap so it is not counted twice.',
      }),
      match('Match the formula to the situation.', [
        ['P(A) + P(B)', 'A and B are mutually exclusive'], ['P(A) + P(B) − P(A and B)', 'A and B may overlap'], ['1 − P(A)', 'Not A'],
      ], 'The general addition rule always works.'),
    ],
  },
  {
    id: 'stats-u4-prob-4-5',
    title: 'Given-That Bench',
    intro: 'Narrow the sample space and compute conditional probabilities.',
    rounds: [
      dialTo({
        prompt: '1% of people have a disease. The test is 95% sensitive and 90% specific. Turn the dial to P(disease | positive).',
        label: 'P(disease | +)', range: [0, 1], step: 0.005, start: 0.9, value: (v) => v, target: 0.0095 / (0.0095 + 0.099), tol: 0.02,
        show: (v) => `your answer: ${fmt(v, 3)}`,
        why: 'P(+) = 0.01·0.95 + 0.99·0.10 = 0.1085, so P(D | +) = 0.0095/0.1085 ≈ 0.088. Most positives are false positives when the disease is rare.',
      }),
      order('Order the steps for P(A | B) from a two-way table.', ['Find the row or column for B', 'Read the count of A within B', 'Divide by the total for B'], 'Conditioning on B shrinks the sample space to B.'),
      pick('Which equal P(A | B)?', [
        ['P(A and B) / P(B)', true], ['Count(A and B) / Count(B)', true], ['P(B | A)', false], ['P(A) · P(B)', false],
      ], 'Do not swap the condition.'),
    ],
  },
  {
    id: 'stats-u4-prob-4-6',
    title: 'Independence Test',
    intro: 'Decide whether events are independent and combine them.',
    rounds: [
      sort('Independent or dependent?', ['Independent', 'Dependent'], [
        ['Two flips of a fair coin', 0], ['Drawing two cards without replacement', 1], ['Rolling two different dice', 0], ['Rain today and rain tomorrow', 1],
      ], 'Independent: knowing one does not change the probability of the other.'),
      dialTo({
        prompt: 'Each of $n$ independent components works with probability 0.95. Turn $n$ until **P(all work) ≈ 0.6**.',
        label: 'n', range: [1, 30], step: 1, start: 2, value: (n) => 0.95 ** n, target: 0.6, tol: 0.02,
        show: (n) => `0.95^${n} = ${fmt(0.95 ** n, 3)}`,
        why: '0.95^10 ≈ 0.599: many reliable parts in series still fail together often.',
      }),
      pick('P(A) = 0.4, P(B) = 0.5, P(A and B) = 0.2. What is true?', [
        ['A and B are independent', true], ['P(A | B) = 0.4', true], ['A and B are mutually exclusive', false], ['P(A or B) = 0.9', false],
      ], 'Independent because 0.4 × 0.5 = 0.2; P(A or B) = 0.7.'),
    ],
  },
  {
    id: 'stats-u4-rv-4-7',
    title: 'Distribution Table',
    intro: 'Build a valid probability distribution for a discrete random variable.',
    rounds: [
      dialTo({
        prompt: 'X = 0, 1, 2, 3 with P = 0.1, 0.3, 0.4 and $p$. Turn the dial to the value of $p$ that makes this a valid distribution.',
        label: 'p', range: [0, 1], step: 0.01, start: 0.5, value: (p) => 0.1 + 0.3 + 0.4 + p, target: 1, tol: 0.02,
        show: (p) => `total = ${fmt(0.8 + p, 2)}`,
        plot: { x: [-0.5, 3.5], y: [0, 1], xLabel: 'x', yLabel: 'P(X = x)', series: (p) => [bars([0.1, 0.3, 0.4, p])] },
        why: 'Probabilities must sum to 1, so p = 0.2.',
      }),
      sort('Discrete or continuous random variable?', ['Discrete', 'Continuous'], [
        ['Number of heads in 10 flips', 0], ['Time to finish a race', 1], ['Number of customers in an hour', 0], ['Weight of a newborn', 1],
      ], 'Continuous variables take any value in an interval.'),
      pick('Which tables are valid probability distributions?', [
        ['0.2, 0.3, 0.5', true], ['0.25, 0.25, 0.25, 0.25', true], ['0.5, 0.6', false], ['0.4, −0.1, 0.7', false],
      ], 'Each probability is in [0, 1] and they sum to 1.'),
    ],
  },
  {
    id: 'stats-u4-rv-4-8',
    title: 'Fair Game Bench',
    intro: 'Price a game so it is fair, using expected value.',
    rounds: [
      dialTo({
        prompt: 'A game pays 50 with probability 0.1 and nothing otherwise. Turn the ticket price until the game is **fair** (expected profit 0).',
        label: 'Ticket price', range: [0, 20], step: 0.1, start: 1, value: (c) => 0.1 * 50 - c, target: 0, tol: 0.2,
        show: (c) => `expected profit to player = ${fmt(5 - c, 2)}`,
        why: 'E(winnings) = 0.1 × 50 = 5, so a fair price is 5.',
      }),
      match('Match the quantity to its formula.', [
        ['E(X)', 'Σ x·P(x)'], ['Var(X)', 'Σ (x − μ)²·P(x)'], ['SD(X)', '√Var(X)'],
      ], 'The mean of a random variable is a long-run average.'),
      pick('E(X) = 2.3 goals per match. What does that mean?', [
        ['Over many matches the average is about 2.3 goals', true], ['No match ever has exactly 2.3 goals', true], ['Every match has 2 or 3 goals', false], ['The most common score is 2.3', false],
      ], 'An expected value need not be a possible outcome.'),
    ],
  },
  {
    id: 'stats-u4-rv-4-9',
    title: 'Combine & Shift',
    intro: 'Transform and combine random variables.',
    rounds: [
      match('X has mean 10 and SD 2. Match each new variable to its mean and SD.', [
        ['X + 5', 'Mean 15, SD 2'], ['3X', 'Mean 30, SD 6'], ['−X', 'Mean −10, SD 2'], ['X/2', 'Mean 5, SD 1'],
      ], 'Adding shifts the mean only; multiplying scales both mean and SD by |b|.'),
      dialTo({
        prompt: 'X and Y are independent, SD(X) = 3, SD(Y) = 4. Turn the dial to SD(X − Y).',
        label: 'SD(X − Y)', range: [0, 10], step: 0.1, start: 1, value: (v) => v, target: 5, tol: 0.2,
        show: (v) => `your answer: ${fmt(v, 1)}`,
        why: 'Variances add: 9 + 16 = 25, so SD = 5, for X − Y as well as X + Y.',
      }),
      pick('Which rules are right for independent X and Y?', [
        ['E(X + Y) = E(X) + E(Y)', true], ['Var(X − Y) = Var(X) + Var(Y)', true], ['SD(X + Y) = SD(X) + SD(Y)', false], ['Var(X − Y) = Var(X) − Var(Y)', false],
      ], 'Means add or subtract; variances always add.'),
    ],
  },
  {
    id: 'stats-u4-rv-4-10',
    title: 'Binomial Checker',
    intro: 'Recognise binomial settings and compute their probabilities.',
    rounds: [
      sort('Is X binomial?', ['Binomial', 'Not binomial'], [
        ['Heads in 10 fair coin flips', 0], ['Defective bulbs in a random sample of 20 from a large batch', 0], ['Flips until the first head', 1], ['Aces in 5 cards dealt without replacement from one deck', 1], ['Free throws made in 8 shots (independent, p = 0.7)', 0], ['Height of 10 students', 1],
      ], 'BINS: Binary outcomes, Independent trials, fixed Number, Same probability.'),
      dialTo({
        prompt: 'X ~ Binomial(6, 0.5). Turn $k$ to the value with the **largest** probability P(X = k).',
        label: 'k', range: [0, 6], step: 1, start: 0, value: (k) => k, target: 3, tol: 0.2,
        show: (k) => `P(X = ${k}) = ${fmt(choose(6, k) * 0.5 ** 6, 4)}`,
        plot: { x: [-0.5, 6.5], y: [0, 0.4], xLabel: 'k', yLabel: 'P(X = k)', series: () => [bars([0, 1, 2, 3, 4, 5, 6].map((k) => choose(6, k) * 0.5 ** 6))], dots: (k) => [[k, choose(6, k) * 0.5 ** 6]] },
        why: 'C(6, 3)/64 = 20/64 ≈ 0.3125 is the peak: the distribution is centred at np = 3.',
      }),
      match('Match the part of the formula.', [
        ['C(n, k)', 'Number of arrangements of k successes'], ['p^k', 'Probability of k successes'], ['(1 − p)^(n − k)', 'Probability of the failures'],
      ], 'P(X = k) = C(n, k)·p^k·(1 − p)^(n − k).'),
    ],
  },
  {
    id: 'stats-u4-rv-4-11',
    title: 'Binomial Dials',
    intro: 'Set the number of trials to hit a target mean and see the spread.',
    rounds: [
      dialTo({
        prompt: 'p = 0.3. Turn $n$ until the binomial mean $np$ is **15**.',
        label: 'n', range: [1, 100], step: 1, start: 10, value: (n) => n * 0.3, target: 15, tol: 0.3,
        show: (n) => `mean = ${fmt(n * 0.3, 1)}, SD = ${fmt(Math.sqrt(n * 0.21), 2)}`,
        why: 'np = 15 gives n = 50, and SD = √(50·0.3·0.7) ≈ 3.24.',
      }),
      match('Match the binomial formula.', [
        ['Mean', 'np'], ['Variance', 'np(1 − p)'], ['Standard deviation', '√(np(1 − p))'],
      ], 'These follow from adding n independent Bernoulli trials.'),
      pick('X ~ Binomial(100, 0.5). Which are true?', [
        ['Mean 50', true], ['SD 5', true], ['Shape roughly normal', true], ['Strongly right-skewed', false],
      ], 'np and n(1 − p) are both at least 10, so the shape is close to normal.'),
    ],
  },
  {
    id: 'stats-u4-rv-4-12',
    title: 'First Success',
    intro: 'Wait for the first success with the geometric distribution.',
    rounds: [
      dialTo({
        prompt: 'Each try succeeds with p = 0.1. Turn $n$ until **P(first success within n tries) ≈ 0.95**.',
        label: 'n', range: [1, 60], step: 1, start: 5, value: (n) => 1 - 0.9 ** n, target: 0.95, tol: 0.01,
        show: (n) => `P(X ≤ ${n}) = ${fmt(1 - 0.9 ** n, 4)}`,
        why: '1 − 0.9^n ≥ 0.95 first happens at n ≈ 28–29.',
      }),
      sort('Binomial or geometric?', ['Binomial', 'Geometric'], [
        ['Heads in 20 flips', 0], ['Flips until the first head', 1], ['Rolls until a six', 1], ['Sixes in 30 rolls', 0],
      ], 'Binomial: fixed number of trials. Geometric: count trials until the first success.'),
      match('Match the geometric quantity (p = 0.25).', [
        ['Mean number of trials', '4'], ['P(X = 1)', '0.25'], ['P(X = 2)', '0.1875'],
      ], 'Mean = 1/p; P(X = k) = (1 − p)^(k − 1)·p.'),
    ],
  },
];

