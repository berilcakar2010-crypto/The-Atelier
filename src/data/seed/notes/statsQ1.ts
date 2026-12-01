/** Extra Statistics questions, units 1–4. Numeric answers are computed from the data in the stem. */
import type { QSpec } from './build';
import { mcq, num } from './calcKit';
import { mean, normalCdf, sd } from '../../../lib/stats';

const r = String.raw;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
/** Quartiles by the median-of-halves method used in AP Statistics. */
const quartiles = (xs: number[]): [number, number] => {
  const s = [...xs].sort((a, b) => a - b);
  const h = s.length >> 1;
  return [median(s.slice(0, h)), median(s.slice(s.length % 2 ? h + 1 : h))];
};
const corr = (xs: number[], ys: number[]) => {
  const mx = mean(xs);
  const my = mean(ys);
  const sx = sd(xs);
  const sy = sd(ys);
  return xs.reduce((a, x, i) => a + ((x - mx) / sx) * ((ys[i] - my) / sy), 0) / (xs.length - 1);
};
const choose = (n: number, k: number): number => (k === 0 ? 1 : (n * choose(n - 1, k - 1)) / k);
const binom = (n: number, p: number, k: number) => choose(n, k) * p ** k * (1 - p) ** (n - k);

const D1 = [12, 15, 15, 18, 20, 22, 40];
const XS = [1, 2, 3, 4, 5];
const YS = [2, 4, 5, 4, 5];

export const statsQ1: Record<string, QSpec[]> = {
  'stats-u1-1-1': [
    num(r`Ten students’ sleep times (hours) are 6, 7, 7, 8, 8, 8, 9, 9, 6, 7. What fraction slept at least 8 hours?`, 5 / 10, 'Five of the ten values are 8 or 9.', 'Summarising data', 1),
    num(r`In a survey, 132 of 400 students walk to school. What percentage is that?`, (132 / 400) * 100, '132 / 400 = 0.33.', 'Proportions from counts', 1),
    mcq('interpretation', 'Two classes take the same test; their average scores differ by 3 points. Why might a statistician not conclude the classes differ in ability?', [
      ['Scores vary from student to student, so a 3-point gap could arise by chance alone', 'Correct: statistics asks whether a difference is larger than natural variation.'],
      ['Averages are always equal in the long run', 'Different groups can differ.'],
      ['3 points is always meaningless', 'It depends on the variability.'],
      ['Only medians can be compared', 'Means can be compared too.'],
    ], 'Variation is why we need statistics.', 'Role of variation'),
  ],
  'stats-u1-1-2': [
    mcq('application', 'Which variable is categorical?', [
      ['Blood type', 'Correct: values are categories, not amounts.'],
      ['Height in cm', 'Quantitative continuous.'],
      ['Number of siblings', 'Quantitative discrete.'],
      ['Reaction time', 'Quantitative continuous.'],
    ], 'Categorical variables place individuals into groups.', 'Types of variables', 1),
    num(r`A data set records 5 variables for each of 120 students. How many individual values are there?`, 5 * 120, '120 × 5.', 'Individuals and variables'),
    mcq('interpretation', 'ZIP codes are numbers. Are they a quantitative variable?', [
      ['No: they label places, and averaging them is meaningless', 'Correct: numbers can be category labels.'],
      ['Yes, because they are numbers', 'Being written as a number is not enough.'],
      ['Yes, discrete', 'Arithmetic on them has no meaning.'],
      ['Only if sorted', 'Sorting does not make them amounts.'],
    ], 'Ask whether arithmetic on the values makes sense.', 'Categorical numbers'),
  ],
  'stats-u1-1-3': [
    num(r`Favourite fruit counts: apple 18, banana 12, orange 10. What is the relative frequency of banana?`, 12 / 40, '12 / 40.', 'Relative frequency', 2),
    num(r`School A: 45 of 150 prefer maths. School B: 40 of 100 prefer maths. What is B’s proportion minus A’s?`, 40 / 100 - 45 / 150, '0.40 − 0.30.', 'Comparing proportions', 2),
    mcq('interpretation', 'School A has more students preferring maths (45) than School B (40). Does A have a stronger preference for maths?', [
      ['No: as proportions, A is 30% and B is 40%', 'Correct: different group sizes need relative frequencies.'],
      ['Yes, 45 > 40', 'Counts ignore group size.'],
      ['They are equal', 'The proportions differ.'],
      ['It cannot be compared', 'Proportions make it comparable.'],
    ], 'Compare proportions when group sizes differ.', 'Counts vs proportions'),
  ],
  'stats-u1-1-4': [
    num(r`In a pie chart, a category with 25% of the data gets what angle (degrees)?`, 0.25 * 360, '0.25 × 360.', 'Pie chart angles'),
    num(r`A bar chart shows 30 cats, 45 dogs and 25 fish. What proportion are dogs?`, 45 / 100, '45 / 100.', 'Reading bar charts', 2),
    mcq('interpretation', 'A bar chart’s vertical axis starts at 40 instead of 0, and one bar looks three times taller than another. What is the problem?', [
      ['The truncated axis exaggerates the difference between bars', 'Correct: bar lengths no longer match the values.'],
      ['Nothing; axes can start anywhere for bar charts', 'Bar charts should start at 0.'],
      ['It should be a pie chart', 'Chart type is not the issue.'],
      ['The bars should touch', 'That is for histograms.'],
    ], 'Bar heights must be proportional to counts.', 'Misleading graphs'),
  ],
  'stats-u1-1-5': [
    num(r`A histogram has bins 0–10, 10–20, 20–30 with counts 4, 10, 6. What proportion of values are below 20?`, 14 / 20, '(4 + 10) / 20.', 'Reading histograms', 2),
    num(r`A stem-and-leaf plot row reads "3 | 2 5 8" (stem = tens). What is the largest value in that row?`, 38, '3 | 8 means 38.', 'Stem-and-leaf plots'),
    mcq('interpretation', 'A dotplot of commute times shows most values between 10 and 20 minutes and a few near 60. What best describes it?', [
      ['Right-skewed, with possible high outliers', 'Correct.'],
      ['Left-skewed', 'The tail is to the right.'],
      ['Symmetric', 'The long tail breaks symmetry.'],
      ['Uniform', 'Values cluster.'],
    ], 'Describe shape by the direction of the long tail.', 'Shape of a distribution'),
  ],
  'stats-u1-1-6': [
    num(r`Data: ${D1.join(', ')}. Find the range.`, Math.max(...D1) - Math.min(...D1), 'Max − min.', 'Range'),
    num(r`Data: ${D1.join(', ')}. Find the median.`, median(D1), 'The 4th of 7 ordered values.', 'Median'),
    mcq('interpretation', 'House prices in a town are strongly right-skewed. Which centre is more typical of a house?', [
      ['The median, because a few very expensive houses pull the mean up', 'Correct.'],
      ['The mean, because it uses every value', 'Skew distorts the mean.'],
      ['The maximum', 'Not a measure of centre.'],
      ['The range', 'That is spread.'],
    ], 'Use median and IQR for skewed data.', 'Resistant measures'),
  ],
  'stats-u1-1-7': [
    num(r`Data: ${D1.join(', ')}. Find the mean.`, mean(D1), 'Sum / 7.', 'Mean', 2),
    mcq('transfer', 'A teacher adds 5 points to every student’s score. What happens to the mean and standard deviation?', [
      ['Mean increases by 5; SD unchanged', 'Correct: shifting does not change spread.'],
      ['Both increase by 5', 'Spread is unchanged.'],
      ['Mean unchanged; SD increases by 5', 'Backwards.'],
      ['Both unchanged', 'The centre moves.'],
    ], 'Adding a constant shifts centre but not spread.', 'Linear transformations of data'),
  ],
  'stats-u1-1-8': [
    num(r`Data: ${D1.join(', ')}. Find the IQR (median-of-halves quartiles).`, quartiles(D1)[1] - quartiles(D1)[0], 'Q1 = 15, Q3 = 22.', 'Interquartile range'),
    num(r`Using the same data, what is the upper fence $Q_3+1.5\cdot\text{IQR}$?`, quartiles(D1)[1] + 1.5 * (quartiles(D1)[1] - quartiles(D1)[0]), '22 + 1.5 × 7 = 32.5, so 40 is an outlier.', 'Outlier rule', 1),
    mcq('interpretation', 'A box plot has a long right whisker and the median is closer to Q1. What shape is the distribution?', [
      ['Right-skewed', 'Correct.'],
      ['Left-skewed', 'The long side is the right.'],
      ['Symmetric', 'The parts are unequal.'],
      ['Bimodal', 'Box plots cannot show modes.'],
    ], 'Box plots show skew through unequal halves.', 'Reading box plots'),
  ],
  'stats-u1-1-9': [
    num(r`Group A has median 50 and IQR 10; group B has median 58 and IQR 12. By how much do the medians differ?`, 8, '58 − 50.', 'Comparing centres'),
    num(r`For the same groups, what is the ratio of B’s IQR to A’s?`, 12 / 10, '12 / 10.', 'Comparing spreads', 1),
    mcq('interpretation', 'Which sentence is the best comparison of two distributions?', [
      ['Group B’s typical value is higher (median 58 vs 50), and B is slightly more variable (IQR 12 vs 10); both are roughly symmetric', 'Correct: centre, spread and shape in context.'],
      ['B is bigger', 'Too vague.'],
      ['The medians are 50 and 58', 'Lists without comparing.'],
      ['A is better than B', 'Value judgements are not comparisons.'],
    ], 'Compare shape, centre, spread and unusual features using comparative words.', 'Comparing distributions'),
  ],
  'stats-u1-normal': [
    num(r`Heights are $N(170,\,8)$ cm. What proportion are between 162 and 178 cm?`, normalCdf(1) - normalCdf(-1), 'Within one SD: about 68%.', 'Empirical rule', 3),
    mcq('transfer', 'Ana scored 85 on a test with mean 70 and SD 10. Ben scored 30 on a test with mean 24 and SD 3. Who did relatively better?', [
      ['Ben: z = 2 versus Ana’s z = 1.5', 'Correct: z-scores put both on the same scale.'],
      ['Ana, because 85 > 30', 'Raw scores on different tests cannot be compared.'],
      ['They did equally well', 'Their z-scores differ.'],
      ['It cannot be compared', 'Standardising compares them.'],
    ], 'Standardise to compare across distributions.', 'z-scores'),
  ],
  'stats-u2-2-1': [
    mcq('application', 'In a study of exercise and sleep quality, which is the explanatory variable?', [
      ['Amount of exercise', 'Correct: it is thought to explain changes in sleep quality.'],
      ['Sleep quality', 'That is the response.'],
      ['The number of participants', 'Not a variable of interest.'],
      ['The date', 'Not part of the question.'],
    ], 'Explanatory → response.', 'Explanatory and response variables', 1),
    num(r`Of 50 people who exercise, 35 sleep well; of 50 who do not, 20 sleep well. What is the difference in proportions (exercise − none)?`, 35 / 50 - 20 / 50, '0.70 − 0.40.', 'Association in a two-way table', 2),
    mcq('interpretation', 'Ice cream sales and drownings rise together over a year. What is the most likely explanation?', [
      ['A confounding variable, hot weather, increases both', 'Correct.'],
      ['Ice cream causes drowning', 'Association is not causation.'],
      ['Drowning causes ice cream sales', 'No mechanism.'],
      ['It is pure coincidence', 'A lurking variable explains it well.'],
    ], 'Look for lurking variables before claiming causation.', 'Association vs causation'),
  ],
  'stats-u2-2-2': [
    num(r`A two-way table: Male–Yes 30, Male–No 20, Female–Yes 45, Female–No 5. What proportion of females said Yes?`, 45 / 50, '45 / 50.', 'Conditional distributions', 2),
    num(r`Same table: what is the marginal proportion of Yes overall?`, 75 / 100, '(30 + 45) / 100.', 'Marginal distributions', 2),
    mcq('interpretation', 'Segmented bars for males and females show very different Yes/No splits. What does this suggest?', [
      ['An association between gender and response', 'Correct: conditional distributions differ.'],
      ['No association', 'Equal bars would mean no association.'],
      ['Gender causes the response', 'Association only.'],
      ['The sample is biased', 'Not shown by the bars.'],
    ], 'Different conditional distributions indicate association.', 'Reading segmented bar charts'),
  ],
  'stats-u2-2-3': [
    num(r`P(Yes | Male) = 30/50 and P(Yes | Female) = 45/50. What is the difference (female − male)?`, 45 / 50 - 30 / 50, '0.9 − 0.6.', 'Comparing conditional proportions', 1),
    num(r`What is the ratio P(Yes | Female) / P(Yes | Male)?`, 45 / 50 / (30 / 50), '0.9 / 0.6.', 'Relative risk', 1),
    mcq('transfer', 'A drug trial: 8% of the treated group and 12% of the placebo group got sick. How would you describe the relative risk of illness for treated vs placebo?', [
      ['About 0.67: treated patients had two-thirds the risk', 'Correct: 0.08 / 0.12.'],
      ['1.5: treated had higher risk', 'Inverted.'],
      ['0.04', 'That is the difference.'],
      ['It cannot be computed', 'It can from the two proportions.'],
    ], 'Relative risk = ratio of conditional proportions.', 'Relative risk in context'),
  ],
  'stats-u2-2-4': [
    mcq('application', 'A scatterplot of hours studied vs test score shows points rising from left to right in a roughly straight band. Which description fits?', [
      ['Positive, linear, moderately strong', 'Correct.'],
      ['Negative, linear', 'Scores rise.'],
      ['No association', 'There is a clear trend.'],
      ['Curved', 'The band is roughly straight.'],
    ], 'Direction, form, strength, unusual features.', 'Describing scatterplots', 1),
    num(r`How many of the points (1, 3), (2, 5), (3, 4), (4, 8), (5, 9) lie above the line $y=2x$?`, [[1, 3], [2, 5], [3, 4], [4, 8], [5, 9]].filter(([x, y]) => y > 2 * x).length, 'Compare y with 2x: 3 > 2 and 5 > 4 are above; 4 < 6, 8 = 8 (on the line) and 9 < 10 are not.', 'Points relative to a line'),
    mcq('interpretation', 'In a scatterplot of car age vs price, one new car has a very low price. What is this point?', [
      ['An outlier in the relationship that may influence the fitted line', 'Correct.'],
      ['Proof that age does not matter', 'One point does not erase a pattern.'],
      ['A residual of zero', 'It is far from the trend.'],
      ['Impossible', 'It may be a data error, but it is possible.'],
    ], 'Note unusual points when describing relationships.', 'Unusual features'),
  ],
  'stats-u2-2-5': [
    num(r`Find $r$ for $x$: ${XS.join(', ')} and $y$: ${YS.join(', ')}.`, corr(XS, YS), r`$r=\frac{1}{n-1}\sum z_xz_y$.`, 'Computing correlation', 3),
    num(r`If every $y$ above is converted from metres to centimetres, what is the new $r$?`, corr(XS, YS.map((y) => y * 100)), 'Correlation has no units; it is unchanged.', 'Properties of correlation', 3),
    mcq('interpretation', 'Across countries, r = 0.8 between chocolate consumption and Nobel prizes per capita. What can you conclude?', [
      ['There is a strong positive linear association, but not that chocolate causes prizes', 'Correct.'],
      ['Chocolate causes prizes', 'Correlation does not show causation.'],
      ['80% of prizes are due to chocolate', 'r is not a percentage of cause.'],
      ['The relationship is curved', 'r measures linear association.'],
    ], 'Interpret r as strength and direction of a linear association.', 'Correlation and causation'),
  ],
  'stats-u2-2-6': [
    num(r`$\widehat{\text{price}}=25000-1800(\text{age})$. Predict the price of a 4-year-old car.`, 25000 - 1800 * 4, '25000 − 7200.', 'Prediction from a regression line'),
    num(r`For the same model, by how much does the predicted price change from age 2 to age 5?`, -1800 * 3, '3 years × (−1800).', 'Slope as rate of change'),
    mcq('interpretation', 'Why is using the car model to predict the price of a 40-year-old car risky?', [
      ['It is extrapolation far beyond the ages in the data; the prediction is negative and meaningless', 'Correct.'],
      ['Because the slope is negative', 'Negative slopes are fine.'],
      ['Because r is unknown', 'The issue is the range of x.'],
      ['It is not risky', 'The prediction is −47000.'],
    ], 'Avoid extrapolation.', 'Extrapolation'),
  ],
  'stats-u2-2-7': [
    num(r`$\hat y=2+3x$. A point is $(4,\,15)$. Find its residual.`, 15 - (2 + 3 * 4), 'Residual = observed − predicted = 15 − 14.', 'Residuals'),
    num(r`$\hat y=10-0.5x$. A point is $(6,\,5)$. Find its residual.`, 5 - (10 - 3), '5 − 7.', 'Residuals'),
    mcq('interpretation', 'A residual of −4 for a student’s test score means', [
      ['The student scored 4 points lower than the model predicted', 'Correct.'],
      ['The student scored −4', 'Residuals are differences.'],
      ['The model is wrong for everyone', 'One residual says little about the model.'],
      ['The student scored 4 points higher than predicted', 'Sign is wrong.'],
    ], 'Residual = actual − predicted.', 'Interpreting residuals'),
  ],
  'stats-u2-2-8': [
    num(r`$r=0.6$, $s_x=2$, $s_y=5$. Find the least-squares slope.`, 0.6 * (5 / 2), r`$b=r\frac{s_y}{s_x}$.`, 'Least-squares slope', 1),
    num(r`With $\bar x=10$, $\bar y=40$ and slope 1.5, find the intercept.`, 40 - 1.5 * 10, r`The line passes through $(\bar x,\bar y)$: $a=\bar y-b\bar x$.`, 'Least-squares intercept'),
    mcq('interpretation', 'A regression of exam score on hours studied has s = 6. What does s mean?', [
      ['Predictions are typically off by about 6 points', 'Correct: s is the typical residual size.'],
      ['Scores rise 6 points per hour', 'That is the slope.'],
      ['6% of the variation is explained', 'That is r².'],
      ['The average score is 6', 'Not related.'],
    ], 's measures the typical prediction error.', 'Standard deviation of residuals'),
  ],
  'stats-u2-2-9': [
    num(r`A model is $\widehat{\ln y}=0.5+0.2x$. Predict $y$ at $x=5$.`, Math.exp(0.5 + 0.2 * 5), r`$e^{1.5}$.`, 'Back-transforming a log model', 2),
    num(r`A model is $\widehat{\sqrt y}=1+0.5x$. Predict $y$ at $x=4$.`, (1 + 0.5 * 4) ** 2, r`$(1+2)^2$.`, 'Back-transforming a root model'),
    mcq('interpretation', 'After taking ln(y), the residual plot loses its curve and shows random scatter. What does this mean?', [
      ['The exponential model (linear in ln y) fits better than the original linear model', 'Correct.'],
      ['The data are now linear in y', 'They are linear in ln y.'],
      ['r is now 1', 'Random scatter does not mean perfect fit.'],
      ['The transformation was a mistake', 'It improved the fit.'],
    ], 'A good transformation straightens the pattern.', 'Departures from linearity'),
  ],
  'stats-u3-3-1': [
    mcq('application', 'A news site polls its readers online. Why might the results not represent all adults?', [
      ['Only readers who choose to respond are included (voluntary response)', 'Correct.'],
      ['The sample is too large', 'Size does not fix bias.'],
      ['Polls are always accurate', 'Not with biased samples.'],
      ['Online answers are random', 'They are self-selected.'],
    ], 'Who is in the sample matters more than how many.', 'Sampling bias', 1),
    num(r`A census of a school of 1200 students is replaced by a sample of 60. What fraction of the population is sampled?`, 60 / 1200, '60 / 1200.', 'Sample vs population', 2),
    mcq('interpretation', 'A random sample of 1000 voters shows 52% support. Another random sample shows 49%. What explains the difference?', [
      ['Sampling variability', 'Correct: different random samples give different results.'],
      ['One poll is fraudulent', 'Not necessary.'],
      ['Voters changed their minds between polls', 'Possible but not needed.'],
      ['Random samples must agree exactly', 'They vary.'],
    ], 'Statistics vary from sample to sample.', 'Sampling variability'),
  ],
  'stats-u3-3-2': [
    mcq('application', 'Researchers assign half of volunteers to a new diet and half to a standard diet. This is', [
      ['an experiment', 'Correct: a treatment is imposed.'],
      ['an observational study', 'Treatments are assigned.'],
      ['a census', 'Not everyone in the population is measured.'],
      ['a survey', 'Treatments are imposed.'],
    ], 'Imposing treatments makes it an experiment.', 'Experiments vs observational studies', 1),
    num(r`A study follows 500 smokers and 500 non-smokers for 10 years. How many people are observed in total?`, 1000, '500 + 500.', 'Study size'),
    mcq('interpretation', 'An observational study finds people who take vitamin D have fewer colds. Why can’t it prove vitamin D prevents colds?', [
      ['People who choose vitamin D may differ in other ways (diet, exercise) that also reduce colds', 'Correct: confounding.'],
      ['The sample is too small', 'Not stated, and not the main issue.'],
      ['Colds are random', 'They have causes.'],
      ['It can prove it', 'Only an experiment can show causation.'],
    ], 'Observational studies cannot rule out confounding.', 'Scope of inference'),
  ],
  'stats-u3-3-3': [
    mcq('application', 'A school lists students by grade and randomly selects 20 from each grade. This is', [
      ['stratified random sampling', 'Correct: strata = grades.'],
      ['cluster sampling', 'Clusters are whole groups.'],
      ['simple random sampling', 'Not every group of 80 is equally likely.'],
      ['systematic sampling', 'No fixed interval is used.'],
    ], 'Stratify into similar groups, sample from each.', 'Sampling methods', 1),
    num(r`A systematic sample takes every $k$th name from a list of 800 to get 40 names. What is $k$?`, 800 / 40, '800 / 40.', 'Systematic sampling'),
    mcq('transfer', 'A city wants opinions from residents of 50 neighbourhoods but has a small budget. Which design saves the most travel?', [
      ['Cluster: randomly pick a few neighbourhoods and survey everyone there', 'Correct.'],
      ['Stratified by neighbourhood', 'Requires visiting all 50.'],
      ['Simple random sample of all residents', 'Spreads interviews over the whole city.'],
      ['Voluntary response', 'Cheap but biased.'],
    ], 'Cluster sampling trades precision for convenience.', 'Choosing a sampling method'),
  ],
  'stats-u3-3-4': [
    mcq('application', 'A survey asks "Don’t you agree the new park is a waste of money?" This causes', [
      ['response bias from a leading question', 'Correct.'],
      ['undercoverage', 'Who is asked is not the issue.'],
      ['nonresponse', 'People did respond.'],
      ['sampling variability', 'Bias is systematic.'],
    ], 'Wording can push answers.', 'Response bias', 1),
    num(r`A survey mails 2000 questionnaires and gets 340 back. What is the response rate?`, 340 / 2000, '340 / 2000.', 'Nonresponse', 2),
    mcq('interpretation', 'A phone survey only calls landlines. Which bias results?', [
      ['Undercoverage of people without landlines (often younger)', 'Correct.'],
      ['Response bias', 'The question wording is not mentioned.'],
      ['Nonresponse', 'This is about who can be reached.'],
      ['None', 'Part of the population cannot be sampled.'],
    ], 'Undercoverage leaves groups out of the frame.', 'Undercoverage'),
  ],
  'stats-u3-3-5': [
    mcq('application', 'In an experiment on fertiliser and plant growth, which is a confounding risk?', [
      ['Fertilised plants were all placed by the sunny window', 'Correct: sunlight is mixed up with the treatment.'],
      ['Plants were randomly assigned', 'That prevents confounding.'],
      ['Growth was measured in cm', 'Measurement is fine.'],
      ['A control group was used', 'That is good practice.'],
    ], 'Random assignment spreads lurking variables evenly.', 'Confounding in experiments', 1),
    num(r`An experiment has 3 fertiliser levels and 2 watering schedules. How many treatments are there?`, 3 * 2, '3 × 2 combinations.', 'Factors and treatments'),
    mcq('interpretation', 'Why give the control group a placebo pill rather than nothing?', [
      ['So both groups have the same expectations, separating the drug’s effect from the placebo effect', 'Correct.'],
      ['To save money', 'Not the reason.'],
      ['Because placebos cure illness', 'They can affect perceived symptoms, which is why we control for them.'],
      ['It is not needed', 'Without it, expectations confound the result.'],
    ], 'Placebos and blinding control expectations.', 'Placebo and blinding'),
  ],
  'stats-u3-3-6': [
    mcq('application', 'Each patient tries both drugs, in random order. This design is', [
      ['matched pairs', 'Correct: each subject is their own control.'],
      ['completely randomised', 'Each subject would get one treatment.'],
      ['stratified sample', 'This is an experiment design.'],
      ['observational', 'Treatments are imposed.'],
    ], 'Matched pairs reduce variability between subjects.', 'Matched pairs', 1),
    num(r`120 subjects are split into 4 blocks of 30 by age, and within each block half get each of 2 treatments. How many subjects get treatment A in one block?`, 15, '30 / 2.', 'Randomised block design'),
    mcq('transfer', 'Testing a running shoe, why might a researcher give each runner one new shoe and one old shoe (left/right randomly)?', [
      ['To control for differences between runners, making the shoe effect easier to see', 'Correct: a matched-pairs design.'],
      ['Because runners have only two feet', 'True but not the reason.'],
      ['To double the sample size', 'It does not create new runners.'],
      ['To avoid random assignment', 'Randomising which foot is still needed.'],
    ], 'Pairing removes subject-to-subject variation.', 'Choosing a design'),
  ],
  'stats-u3-3-7': [
    mcq('application', 'A randomised experiment on volunteers finds a significant effect. To whom can the causal conclusion be applied?', [
      ['To subjects like the volunteers in the study', 'Correct: no random sample, so limited generalisation.'],
      ['To the whole population', 'That needs random sampling.'],
      ['To no one', 'Random assignment supports causation for the subjects.'],
      ['Only to the control group', 'The comparison is between groups.'],
    ], 'Random assignment → cause; random sampling → generalise.', 'Scope of inference', 1),
    num(r`In a simulation of 200 random re-assignments, 6 gave a difference as large as the one observed. What is the approximate p-value?`, 6 / 200, '6 / 200.', 'Simulation-based p-values', 2),
    mcq('interpretation', 'A difference between treatment groups is "statistically significant". What does that mean?', [
      ['A difference this large would rarely happen by chance alone if the treatment had no effect', 'Correct.'],
      ['The difference is large and important', 'Significance is not importance.'],
      ['The treatment works for every person', 'Not implied.'],
      ['There is no chance of error', 'Errors remain possible.'],
    ], 'Significance is about chance as an explanation.', 'Statistical significance'),
  ],
  'stats-u4-prob-4-1': [
    num(r`A coin is flipped 1000 times with 512 heads. What is the relative frequency of heads?`, 512 / 1000, '512 / 1000.', 'Relative frequency', 3),
    mcq('application', 'A fair coin lands heads 5 times in a row. What is the probability of heads on the next flip?', [
      ['0.5', 'Correct: flips are independent.'],
      ['Less than 0.5, because tails is "due"', 'The gambler’s fallacy.'],
      ['More than 0.5, because heads is "hot"', 'Flips have no memory.'],
      ['0', 'Heads is still possible.'],
    ], 'Independent trials have no memory.', 'Gambler’s fallacy', 1),
    mcq('interpretation', 'Why does the proportion of heads get closer to 0.5 over many flips, even though the count of heads minus tails can grow?', [
      ['The law of large numbers concerns proportions, not differences in counts', 'Correct.'],
      ['Heads and tails balance out exactly', 'They need not.'],
      ['The coin changes over time', 'It does not.'],
      ['It does not get closer', 'It does, in the long run.'],
    ], 'Long-run relative frequency stabilises.', 'Law of large numbers'),
  ],
  'stats-u4-prob-4-2': [
    num(r`In 50 simulated trials, an event happened 18 times. Estimate its probability.`, 18 / 50, '18 / 50.', 'Estimating probability by simulation', 2),
    num(r`Using digits 0–9, a 30% event is assigned digits 0–2. How many digits represent "failure"?`, 7, 'Digits 3–9.', 'Designing a simulation'),
    mcq('interpretation', 'Two students simulate the same game with 20 trials each and get 0.35 and 0.50. What should they do?', [
      ['Run many more trials; small simulations vary a lot', 'Correct.'],
      ['Average the two and stop', 'Better, but still few trials.'],
      ['Conclude the game is unfair', 'Not supported.'],
      ['Discard the lower result', 'Both are valid samples.'],
    ], 'More trials give a more precise estimate.', 'Simulation precision'),
  ],
  'stats-u4-prob-4-3': [
    num(r`A bag has 3 red, 5 blue and 2 green marbles. What is P(not blue)?`, 1 - 5 / 10, 'Complement: 1 − 5/10.', 'Complement rule', 1),
    num(r`Two fair dice are rolled. What is P(sum = 7)?`, 6 / 36, '6 outcomes out of 36.', 'Equally likely outcomes', 4),
    mcq('transfer', 'A password is 4 digits (0–9, repeats allowed). A guesser tries one random code. What is the chance of success?', [
      ['1/10000', 'Correct: 10⁴ equally likely codes.'],
      ['4/10', 'That is not how combinations work.'],
      ['1/40', 'Multiply the choices, do not add.'],
      ['1/9999', 'There are 10000 codes.'],
    ], 'Count outcomes with the multiplication principle.', 'Counting outcomes'),
  ],
  'stats-u4-prob-4-4': [
    num(r`P(A) = 0.45, P(B) = 0.3, P(A and B) = 0.1. Find P(A or B).`, 0.45 + 0.3 - 0.1, 'General addition rule.', 'Addition rule', 2),
    num(r`One card is drawn. What is P(heart or king)?`, (13 + 4 - 1) / 52, '13 + 4 − 1 = 16 cards.', 'Overlapping events', 4),
    mcq('interpretation', 'Events A and B are mutually exclusive and both have positive probability. Can they be independent?', [
      ['No: if A happens, B cannot, so knowing A changes P(B) to 0', 'Correct.'],
      ['Yes, always', 'Exclusivity creates dependence.'],
      ['Only if P(A) = P(B)', 'Still dependent.'],
      ['Mutually exclusive means independent', 'A common confusion.'],
    ], 'Disjoint ≠ independent.', 'Mutually exclusive vs independent'),
  ],
  'stats-u4-prob-4-5': [
    num(r`Of 200 students, 80 play sport; of those, 30 also play music. Find P(music | sport).`, 30 / 80, '30 / 80.', 'Conditional probability', 3),
    num(r`P(A) = 0.5, P(B | A) = 0.4. Find P(A and B).`, 0.5 * 0.4, 'Multiplication rule.', 'General multiplication rule', 1),
    mcq('interpretation', 'P(positive test | disease) = 0.95. Is P(disease | positive test) also 0.95?', [
      ['No: it depends on how common the disease is, and is often much lower', 'Correct.'],
      ['Yes, conditional probabilities are symmetric', 'They are not.'],
      ['It is 0.05', 'That is a different quantity.'],
      ['It must be higher', 'Usually lower for rare diseases.'],
    ], 'Do not swap the condition.', 'Direction of conditioning'),
  ],
  'stats-u4-prob-4-6': [
    num(r`A and B are independent with P(A) = 0.3 and P(B) = 0.6. Find P(A and B).`, 0.3 * 0.6, 'Multiply.', 'Independence', 2),
    num(r`Three independent components each work with probability 0.9. What is P(all three work)?`, 0.9 ** 3, '0.9³.', 'Independent events', 3),
    mcq('transfer', 'A plane has 2 independent engines, each failing with probability 0.01. It can fly on one engine. What is the chance both fail?', [
      ['0.0001', 'Correct: 0.01².'],
      ['0.02', 'That adds the chances.'],
      ['0.01', 'That is one engine.'],
      ['0.0199', 'That is the chance at least one fails.'],
    ], 'Redundancy works because independent failures multiply.', 'Independence in context'),
  ],
  'stats-u4-rv-4-7': [
    num(r`X takes values 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.4 and $p$. Find $p$.`, 1 - 0.1 - 0.3 - 0.4, 'Probabilities sum to 1.', 'Valid distributions', 1),
    num(r`For the same X, find P(X ≤ 1).`, 0.1 + 0.3, '0.1 + 0.3.', 'Cumulative probability', 1),
    mcq('interpretation', 'Which is a continuous random variable?', [
      ['The time a runner takes to finish', 'Correct: any value in an interval.'],
      ['The number of goals in a match', 'Discrete.'],
      ['The number on a die', 'Discrete.'],
      ['The number of heads in 10 flips', 'Discrete.'],
    ], 'Discrete: countable values; continuous: intervals.', 'Discrete vs continuous'),
  ],
  'stats-u4-rv-4-8': [
    num(r`X: values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find E(X).`, 0 * 0.2 + 1 * 0.5 + 2 * 0.3, 'Σ x·p.', 'Expected value', 1),
    num(r`For the same X, find SD(X).`, Math.sqrt(0.2 * (0 - 1.1) ** 2 + 0.5 * (1 - 1.1) ** 2 + 0.3 * (2 - 1.1) ** 2), r`$\sqrt{\sum(x-\mu)^2p}$.`, 'Standard deviation of a random variable', 3),
    mcq('interpretation', 'An insurance policy has an expected payout of 120 dollars and costs 150 dollars. What does the expected value mean here?', [
      ['Over many policies, the insurer pays about 120 dollars per policy on average, keeping about 30', 'Correct.'],
      ['Every customer receives 120 dollars', 'Most receive nothing.'],
      ['The insurer loses money', 'It gains on average.'],
      ['Payouts are always 120', 'Expected value is a long-run average.'],
    ], 'Expected value is a long-run mean.', 'Interpreting expected value'),
  ],
  'stats-u4-rv-4-9': [
    num(r`X has mean 10, SD 3; Y has mean 5, SD 4; independent. Find SD(X + Y).`, Math.sqrt(9 + 16), 'Variances add: √(9 + 16).', 'Combining independent variables'),
    num(r`Same X, Y. Find the mean of X − Y.`, 10 - 5, 'Means subtract.', 'Mean of a difference'),
    mcq('interpretation', 'Why is SD(X − Y) not 3 − 4 (or 4 − 3)?', [
      ['Variability adds for both sums and differences of independent variables', 'Correct: Var(X − Y) = Var(X) + Var(Y).'],
      ['Because SDs cannot be negative', 'Partly, but variances add regardless.'],
      ['It is 3 − 4', 'That would make spread shrink.'],
      ['Because X and Y are dependent', 'They are independent.'],
    ], 'Add variances, then take the square root.', 'Variance of a difference'),
  ],
  'stats-u4-rv-4-10': [
    num(r`A fair coin is flipped 5 times. Find P(exactly 3 heads).`, binom(5, 0.5, 3), r`$\binom53(0.5)^5=\frac{10}{32}$.`, 'Binomial probability', 4),
    num(r`A 70% shooter takes 4 shots. Find P(all 4 make it).`, binom(4, 0.7, 4), '0.7⁴.', 'Binomial probability', 4),
    mcq('interpretation', 'Drawing 5 cards without replacement and counting hearts: why is this not exactly binomial?', [
      ['Trials are not independent; the chance of a heart changes after each draw', 'Correct.'],
      ['There are not two outcomes', 'Heart / not heart.'],
      ['The number of trials is not fixed', 'It is 5.'],
      ['It is binomial', 'Without replacement breaks independence.'],
    ], 'BINS: binary, independent, number fixed, same p.', 'Binomial conditions'),
  ],
  'stats-u4-rv-4-11': [
    num(r`X ~ B(20, 0.7). Find SD(X).`, Math.sqrt(20 * 0.7 * 0.3), r`$\sqrt{np(1-p)}$.`, 'Binomial SD', 3),
    num(r`X ~ B(50, 0.1). Find the mean.`, 5, 'np.', 'Binomial mean'),
    mcq('transfer', 'A multiple-choice quiz has 20 questions with 4 options each. A student guesses all. Around how many should they get right?', [
      ['About 5, give or take about 2', 'Correct: mean 5, SD ≈ 1.94.'],
      ['10', 'That would be p = 0.5.'],
      ['Exactly 5', 'There is variation.'],
      ['0', 'Guessing gets some right.'],
    ], 'Mean np and SD √(np(1−p)).', 'Binomial parameters in context'),
  ],
  'stats-u4-rv-4-12': [
    num(r`p = 0.25 per trial. Find P(first success on trial 4).`, 0.75 ** 3 * 0.25, '(0.75)³(0.25).', 'Geometric probability', 4),
    num(r`p = 0.2. What is the expected number of trials to the first success?`, 1 / 0.2, '1/p.', 'Geometric mean'),
    mcq('interpretation', 'For a geometric variable, which trial number is most likely to be the first success?', [
      ['Trial 1', 'Correct: probabilities decrease each trial.'],
      ['Trial 1/p', 'That is the mean, not the mode.'],
      ['The last trial', 'There is no last trial.'],
      ['All are equally likely', 'They decrease geometrically.'],
    ], 'The geometric distribution is right-skewed with mode 1.', 'Shape of the geometric distribution'),
  ],
};
