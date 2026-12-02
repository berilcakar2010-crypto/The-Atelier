import type { Enrichment } from './kit';

const r = String.raw;

/** AP Statistics: Unit 1 (one-variable data), Unit 2 (two-variable data), Unit 3 (collecting data). */
export const statsEnrichA: Record<string, Enrichment> = {
  'stats-u1-1-1': {
    terms: [['Statistics', 'The science of collecting, describing and drawing conclusions from data in the presence of variability.'], ['Data', 'Recorded values of variables for a set of individuals.'], ['Variability', 'The fact that values differ from individual to individual and sample to sample.'], ['Statistical question', 'A question that anticipates variability in the answers, e.g. "How long do students sleep?"']],
    ex: ['Statistical or not?', 'Which are statistical questions? (a) How tall is the tallest student in my class? (b) How do heights of students in my school vary? (c) Do students who sleep more get higher grades?', '(a) is not statistical: one fixed answer. (b) is statistical: it expects a distribution of heights. (c) is statistical: it compares variable outcomes between groups, and variability decides whether a difference is meaningful.'],
    pf: ['If data vary a lot, statistics cannot tell us anything.', 'Variability is exactly what statistics is designed for. By describing how much values vary, we can tell whether a pattern is bigger than what chance alone would produce.'],
    x: ['The four-step process', 'Statistical problem solving follows four steps: formulate a question, collect data (design), analyse the data, and interpret results in context. The AP exam rewards conclusions that link back to the original question with context.'],
    steps: [
      ['Which is a statistical question?', 'Look for expected variation in answers.', ['How many hours do teenagers in Istanbul spend online per day?', 'How many days are in March?', 'What is my phone number?'], 'Only the first anticipates many different answers.'],
      ['In a class of 30, 12 students walk to school. What proportion walk?', '12 out of 30.', 0.4, '12/30 = 0.4.'],
    ],
    qs: [
      { stem: 'Two classes take the same test. Class A’s scores range from 60 to 95, Class B’s from 78 to 82. Both have mean 80. What differs?', skill: 'application', opts: [['Variability: Class A’s scores are much more spread out', 'Correct.'], ['Centre', 'Both have mean 80.'], ['Nothing', 'Spread differs.'], ['Sample size', 'Not given.']], sol: 'Same centre, very different spread.', concept: 'Centre vs spread' },
      { stem: 'A cereal company says boxes contain 500 g. You weigh 10 boxes and get values from 494 g to 507 g. What is the best first interpretation?', skill: 'transfer', opts: [['Some variability between boxes is expected; we need to judge whether the average is consistent with 500 g', 'Correct.'], ['The company is lying because not every box is 500 g', 'Variation is normal.'], ['The scale is broken', 'No evidence.'], ['Ten boxes prove the claim', 'A small sample shows variation, not proof.']], sol: 'Statistics asks whether differences exceed natural variability.', concept: 'Variability and claims' },
    ],
  },
  'stats-u1-1-2': {
    terms: [['Individual', 'The object described by data: a person, animal, plant or thing.'], ['Categorical variable', 'Places individuals into groups (e.g. eye colour, postcode).'], ['Quantitative variable', 'Takes numerical values for which arithmetic makes sense (e.g. height).'], ['Discrete vs continuous', 'Countable values (number of siblings) vs any value in an interval (time).']],
    ex: ['Classifying variables', 'A survey records for each student: age in years, favourite subject, number of pets, height in cm, student ID number. Classify each variable.', 'Age: quantitative (discrete as recorded). Favourite subject: categorical. Number of pets: quantitative, discrete. Height: quantitative, continuous. Student ID: categorical, since averaging IDs is meaningless even though they are numbers.'],
    pf: ['Any variable recorded with numbers is quantitative.', 'Postcodes, phone numbers and jersey numbers are numbers used as labels. If averaging makes no sense, the variable is categorical.'],
    x: ['Ordinal variables', 'Some categorical variables have a natural order: survey responses (strongly disagree … strongly agree), or shirt sizes S, M, L. Their medians can make sense, but differences between levels are not necessarily equal, so means can mislead.'],
    steps: [
      ['"Type of phone (iOS/Android)" is…', 'Does it place into groups?', ['categorical', 'quantitative discrete', 'quantitative continuous'], 'It names a group.'],
      ['"Time to run 100 m" is…', 'Can it take any value in an interval?', ['quantitative continuous', 'categorical', 'quantitative discrete'], 'Time is measured, not counted.'],
    ],
    qs: [
      { stem: 'A data set has 120 rows (students) and records hair colour, shoe size, and minutes spent on homework. How many quantitative variables are there?', skill: 'application', num: 2, tol: 0, sol: 'Shoe size and minutes are quantitative; hair colour is categorical.', concept: 'Types of variables' },
      { stem: 'A hospital records pain level on a scale 1 (no pain) to 10 (worst). A researcher reports the mean pain level as 4.7. What caution is needed?', skill: 'transfer', opts: [['The scale is ordinal: the gap between 1 and 2 may not equal the gap between 8 and 9', 'Correct.'], ['Pain cannot be measured at all', 'It can be recorded.'], ['Means are never allowed', 'They are sometimes used with care.'], ['No caution is needed', 'The scale is not truly quantitative.']], sol: 'Ordinal data have order but not necessarily equal spacing.', concept: 'Ordinal variables' },
    ],
  },
  'stats-u1-1-3': {
    terms: [['Frequency table', 'Lists each category with its count.'], ['Relative frequency', 'The proportion (or percentage) of individuals in a category.'], ['Distribution', 'The values a variable takes and how often it takes them.']],
    ex: ['Building a relative frequency table', 'In a survey of 80 students, 28 prefer football, 20 basketball, 22 volleyball and 10 other. Give the relative frequencies.', 'Divide each count by 80: football 0.35, basketball 0.25, volleyball 0.275, other 0.125. They sum to 1, a quick check.'],
    pf: ['Comparing counts is always enough to compare groups.', 'If the groups have different sizes, compare proportions. 30 left-handers out of 200 (15%) is a higher rate than 40 out of 400 (10%).'],
    x: ['Rounding and totals', 'Rounded percentages may sum to 99% or 101%. That is not an error in the data, just rounding. Report the total sample size so readers can recover approximate counts.'],
    steps: [
      ['42 of 120 people chose tea. What is the relative frequency?', '42/120.', 0.35, '35%.'],
      ['Relative frequencies for all categories must sum to…', 'Every individual is in exactly one category.', ['1', '100', 'the sample size'], '1 (or 100%).'],
    ],
    qs: [
      { stem: 'School A: 45 of 150 students cycle. School B: 60 of 250 cycle. What is the difference in proportions (A − B)?', skill: 'application', num: 0.06, tol: 0.001, sol: '0.30 − 0.24 = 0.06.', concept: 'Comparing proportions' },
      { stem: 'A news site says "More accidents involve drivers aged 30–50 than drivers over 70". Why is this not evidence that older drivers are safer?', skill: 'transfer', opts: [['There are many more drivers aged 30–50; rates per driver are needed', 'Correct.'], ['Older drivers never have accidents', 'False.'], ['Counts are always better than rates', 'The opposite here.'], ['Accidents are random', 'Not the point.']], sol: 'Counts reflect group sizes; compare rates.', concept: 'Counts vs proportions' },
    ],
  },
  'stats-u1-1-4': {
    terms: [['Bar chart', 'Bars (with gaps) whose heights show counts or proportions of categories.'], ['Pie chart', 'A circle split into sectors proportional to each category’s share of the whole.'], ['Misleading graph', 'A display whose scale, baseline or area exaggerates differences.']],
    ex: ['Spotting a truncated axis', 'A bar chart shows sales of 96 and 100 units, with the vertical axis starting at 95. The second bar looks five times taller. What is the real difference?', '100 is only about 4% more than 96. Starting the axis at 95 makes the bars 1 and 5 units tall, exaggerating the difference. Bar charts should start at zero.'],
    pf: ['A pie chart can show any set of percentages.', 'A pie chart needs parts of one whole that add to 100%. Survey questions where people could choose several answers produce percentages that sum to more than 100%: use a bar chart.'],
    x: ['Area tricks', 'Pictographs that scale an icon in both width and height make a value twice as big look four times as big, because area grows with the square of the scale factor. Honest displays vary only one dimension.'],
    steps: [
      ['A category has 25% of the data. What angle does it get in a pie chart?', '25% of 360°.', 90, '90°.'],
      ['Which display can show "percentage of students using each app" when students can use several apps?', 'Do percentages sum to 100?', ['bar chart', 'pie chart', 'either'], 'Overlapping categories cannot form a pie.'],
    ],
    qs: [
      { stem: 'In a pie chart, a category has an angle of 54°. What percentage of the data is it?', skill: 'application', num: 15, tol: 0, unit: '%', sol: '54/360 = 0.15.', concept: 'Pie chart angles' },
      { stem: 'A graph shows a company’s profit rising from €2.0 m to €2.2 m, with the y-axis from €1.9 m to €2.3 m. What is the fairest description?', skill: 'transfer', opts: [['Profit rose by 10%, a modest increase exaggerated by the axis', 'Correct.'], ['Profit tripled', 'The axis misleads.'], ['Profit fell', 'It rose.'], ['The graph is accurate as drawn', 'The truncated axis exaggerates.']], sol: '0.2/2.0 = 10%.', concept: 'Misleading graphs' },
    ],
  },
  'stats-u1-1-5': {
    terms: [['Histogram', 'Adjacent bars over intervals (bins) of a quantitative variable; heights show counts.'], ['Dotplot', 'One dot per value above a number line.'], ['Stem-and-leaf plot', 'Splits each value into a stem and a final-digit leaf, keeping the actual data.'], ['Bin width', 'The width of each interval in a histogram.']],
    ex: ['Reading a stem-and-leaf plot', 'Stems 4 | 2 5 8, 5 | 0 3 3 7, 6 | 1 (key 4|2 = 42). List the data and find the median.', 'Data: 42, 45, 48, 50, 53, 53, 57, 61. Eight values, so the median is the average of the 4th and 5th: (50 + 53)/2 = 51.5.'],
    pf: ['Histograms and bar charts are the same thing.', 'Bar charts show categories (gaps between bars, order can change). Histograms show intervals of a quantitative variable (bars touch, order is fixed by the number line).'],
    x: ['Bin width changes the story', 'Very wide bins hide features (a two-peaked distribution can look single-peaked); very narrow bins make noise look like structure. Try several widths before describing shape.'],
    steps: [
      ['A histogram has bins 0–10, 10–20, 20–30 with heights 4, 9, 7. How many values?', 'Add the heights.', 20, '4 + 9 + 7.'],
      ['Which display keeps every original value?', 'Which one writes the digits?', ['stem-and-leaf plot', 'histogram', 'box plot'], 'Leaves record each value.'],
    ],
    qs: [
      { stem: 'A histogram of 50 commute times has the 20–30 minute bar at height 12. What percentage of commutes are 20–30 minutes?', skill: 'application', num: 24, tol: 0, unit: '%', sol: '12/50 = 0.24.', concept: 'Reading histograms' },
      { stem: 'A histogram of waiting times at a clinic shows two peaks, near 5 min and 40 min. What is the most useful next step?', skill: 'transfer', opts: [['Look for two groups, e.g. appointments vs walk-ins, and analyse them separately', 'Correct.'], ['Report the mean only', 'It would fall in the valley between peaks.'], ['Delete the second peak as outliers', 'They are many values, not outliers.'], ['Use a pie chart', 'Not suitable.']], sol: 'Bimodal shapes often signal mixed groups.', concept: 'Bimodal distributions' },
    ],
  },
  'stats-u1-1-6': {
    terms: [['Shape', 'Symmetric, skewed left or right, unimodal or bimodal, uniform.'], ['Centre', 'A typical value, such as the median or mean.'], ['Spread', 'How much values vary, such as range or IQR.'], ['Outlier', 'A value that falls far outside the overall pattern.']],
    ex: ['Describing a distribution (SOCS)', 'Exam scores of 25 students: most between 70 and 90, a long tail down to 30, one score of 30. Describe the distribution.', 'Shape: skewed left (long tail toward low values). Outlier: the 30 is possibly an outlier. Centre: median about 80. Spread: range 30 to 95, IQR roughly 72 to 87. Always describe in context: "exam scores".'],
    pf: ['Skewed right means most of the data is on the right.', 'Skew is named for the tail. Right-skewed data have most values on the left and a long tail stretching to the right (e.g. incomes).'],
    x: ['Why skew matters for summaries', 'In right-skewed data the mean is pulled toward the tail and exceeds the median. That is why house prices and incomes are usually reported with medians.'],
    steps: [
      ['Incomes in a town have a long tail to the right. The distribution is…', 'Named for the tail.', ['skewed right', 'skewed left', 'symmetric'], 'Few very large values.'],
      ['Data: 2, 3, 3, 5, 7, 9, 30. What is the median?', 'Middle of 7 values.', 5, 'The 4th value.'],
    ],
    qs: [
      { stem: 'A data set is 4, 6, 7, 7, 8, 9, 11, 40. What is the range?', skill: 'application', num: 36, tol: 0, sol: '40 − 4 = 36.', concept: 'Range' },
      { stem: 'A report describes reaction times as "centre 250 ms, spread 40 ms". What is missing for a complete description?', skill: 'transfer', opts: [['Shape and any unusual features such as outliers', 'Correct: SOCS.'], ['The sample size only', 'Useful, but not the main gap.'], ['Nothing', 'Shape and outliers are missing.'], ['The units', 'Units are given.']], sol: 'Describe shape, outliers, centre and spread in context.', concept: 'Describing distributions' },
    ],
  },
  'stats-u1-1-7': {
    terms: [['Mean', r`$\bar x=\frac{\sum x_i}{n}$.`], ['Standard deviation', r`$s_x=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}}$, roughly the typical distance from the mean.`], ['Resistant statistic', 'One not strongly affected by extreme values (median, IQR).'], ['Quartiles', 'Q1 and Q3 mark the 25th and 75th percentiles.']],
    ex: ['Computing a standard deviation', 'Find the mean and SD of 2, 4, 4, 6, 9.', r`$\bar x=5$. Deviations: $-3,-1,-1,1,4$; squares $9,1,1,1,16$ sum to 28. $s=\sqrt{28/4}=\sqrt7\approx2.65$.`],
    pf: ['Standard deviation measures how far the data are from zero.', 'It measures spread around the mean. Data 100, 101, 102 have a small SD (1) even though they are far from zero.'],
    x: ['Why divide by n − 1?', r`The deviations from $\bar x$ always sum to zero, so only $n-1$ of them are free. Dividing by $n-1$ makes $s^2$ an unbiased estimate of the population variance.`],
    steps: [
      ['Mean of 3, 7, 8, 10, 12?', 'Sum ÷ 5.', 8, '40/5.'],
      ['Every value in a data set is increased by 5. What happens to the SD?', 'Spread does not change when everything shifts.', ['It stays the same', 'It increases by 5', 'It is multiplied by 5'], 'Adding a constant shifts the centre only.'],
    ],
    qs: [
      { stem: 'Temperatures have mean 20 °C and SD 4 °C. Converted to °F (F = 1.8C + 32), what is the SD?', skill: 'application', num: 7.2, tol: 0.001, sol: 'Multiplying by 1.8 scales the SD; adding 32 does not change it.', concept: 'Linear transformations' },
      { stem: 'A company reports mean salary €80 000 and median €45 000. What does this suggest?', skill: 'transfer', opts: [['The distribution is strongly right-skewed by a few high salaries', 'Correct.'], ['Most employees earn about €80 000', 'The median shows otherwise.'], ['The data are symmetric', 'Mean ≫ median.'], ['There is an error', 'This is common.']], sol: 'Mean pulled up by the tail.', concept: 'Mean vs median' },
    ],
  },
  'stats-u1-1-8': {
    terms: [['Five-number summary', 'Minimum, Q1, median, Q3, maximum.'], ['IQR', 'Q3 − Q1: the spread of the middle 50%.'], ['1.5 × IQR rule', 'Values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR are outliers.'], ['Modified box plot', 'A box plot whose whiskers stop at the most extreme non-outliers, with outliers plotted separately.']],
    ex: ['Checking for outliers', 'Five-number summary: 12, 20, 25, 30, 58. Is 58 an outlier?', 'IQR = 30 − 20 = 10. Upper fence = 30 + 15 = 45. 58 > 45, so it is an outlier. Lower fence 20 − 15 = 5; nothing is below it.'],
    pf: ['The box in a box plot contains half of the values, so a longer whisker means more data.', 'Each whisker contains about 25% of the data whatever its length. A long whisker means those values are more spread out, not more numerous.'],
    x: ['What box plots hide', 'Box plots summarise five numbers, so they cannot show gaps or two peaks. A bimodal distribution and a uniform one can have identical box plots. Use them for comparing groups, alongside a histogram or dotplot.'],
    steps: [
      ['Q1 = 14, Q3 = 22. What is the upper fence?', '22 + 1.5 × 8.', 34, 'IQR = 8.'],
      ['What fraction of data lies between Q1 and the median?', 'Quartiles split data into quarters.', 0.25, 'About 25%.'],
    ],
    qs: [
      { stem: 'Q1 = 40, Q3 = 52. What is the lower fence for outliers?', skill: 'application', num: 22, tol: 0, sol: 'IQR 12, 40 − 18 = 22.', concept: '1.5 × IQR rule' },
      { stem: 'Two box plots of exam scores: Class A has a much longer upper whisker. Which statement is correct?', skill: 'transfer', opts: [['The top 25% of Class A’s scores are more spread out', 'Correct.'], ['More students in Class A scored highly', 'Whiskers do not show counts.'], ['Class A has a higher mean', 'Box plots do not show the mean.'], ['Class A has outliers', 'Not necessarily.']], sol: 'Each whisker holds about a quarter of the data.', concept: 'Reading box plots' },
    ],
  },
  'stats-u1-1-9': {
    terms: [['Comparative language', 'Use "greater than", "less than", "similar to" with values, not just a list for each group.'], ['Parallel box plots', 'Box plots on a common scale for comparing groups.'], ['Back-to-back stem plot', 'Two stem-and-leaf plots sharing stems.']],
    ex: ['A full comparison', 'Boys’ heights: median 175, IQR 10, roughly symmetric. Girls’ heights: median 163, IQR 9, roughly symmetric, one low outlier. Compare.', 'The median height of boys (175 cm) is greater than girls’ (163 cm). The spreads are similar (IQR 10 vs 9 cm). Both are roughly symmetric; the girls have one low outlier. Comparison words and context are what earn credit.'],
    pf: ['To compare distributions, describe each one separately.', 'Separate descriptions are not a comparison. Use comparative statements: "Group A’s median is higher than Group B’s."'],
    x: ['Overlap matters', 'Even when one median is higher, distributions may overlap heavily: many girls are taller than many boys. The size of a difference relative to the spread is what makes it meaningful, the idea behind effect sizes and t-tests.'],
    steps: [
      ['Which statement compares centres?', 'Look for a comparison word.', ['The median of A (12) is greater than the median of B (9)', 'A has median 12. B has median 9.', 'A is skewed right'], 'A comparison links both groups.'],
      ['Group A: IQR 6. Group B: IQR 15. Which is more variable?', 'Larger IQR.', ['B', 'A', 'They are equal'], 'B is more than twice as spread.'],
    ],
    qs: [
      { stem: 'Median battery life: Brand X 11.2 h, Brand Y 9.8 h. What is the difference in medians (X − Y)?', skill: 'application', num: 1.4, tol: 0.001, unit: 'h', sol: '11.2 − 9.8.', concept: 'Comparing centres' },
      { stem: 'Plant heights with fertiliser have median 30 cm (IQR 4), without fertiliser median 28 cm (IQR 12). Which is the best conclusion?', skill: 'transfer', opts: [['Fertilised plants are slightly taller on average and much more consistent', 'Correct.'], ['Fertiliser has no effect', 'Both centre and spread differ.'], ['Unfertilised plants are taller', 'Lower median.'], ['The groups cannot be compared', 'They can.']], sol: 'Compare both centre and spread.', concept: 'Comparing distributions' },
    ],
  },
  'stats-u1-normal': {
    terms: [['Normal distribution', 'A symmetric, bell-shaped model described by mean μ and SD σ.'], ['z-score', r`$z=\frac{x-\mu}{\sigma}$: how many SDs a value is from the mean.`], ['Empirical rule', 'About 68%, 95% and 99.7% of values lie within 1, 2 and 3 SDs of the mean.'], ['Percentile', 'The percentage of values at or below a given value.']],
    ex: ['Using a z-score', 'IQ scores are N(100, 15). What proportion of people score above 130?', 'z = (130 − 100)/15 = 2. About 95% lie within 2 SDs, so 5% lie outside, split equally: about 2.5% (exactly 0.0228 from tables) score above 130.'],
    pf: ['Any data with a peak in the middle are Normal.', 'Normal is a specific shape. Many symmetric, single-peaked distributions have heavier or lighter tails. Check with a Normal probability plot before using Normal calculations.'],
    x: ['Why Normal is everywhere', 'Sums and averages of many small independent effects tend to be approximately Normal (the Central Limit Theorem). Heights, measurement errors and sample means all behave this way, which is why the Normal model is central to inference.'],
    steps: [
      ['A value is 82 in a N(70, 6) distribution. What is its z-score?', '(82 − 70)/6.', 2, '2 SDs above the mean.'],
      ['About what percentage of a Normal distribution lies within 1 SD of the mean?', 'Empirical rule.', 68, '68%.'],
    ],
    qs: [
      { stem: 'Battery lifetimes are N(500, 40) hours. What proportion last less than 420 hours? (Use the empirical rule.)', skill: 'application', num: 0.025, tol: 0.003, sol: 'z = −2; 2.5% below.', concept: 'Empirical rule' },
      { stem: 'Ali scored 78 on a test with mean 70, SD 4. Elif scored 85 on a test with mean 75, SD 10. Who did better relative to their class?', skill: 'transfer', opts: [['Ali: z = 2 vs Elif’s z = 1', 'Correct.'], ['Elif: higher raw score', 'Raw scores are on different scales.'], ['They did equally well', 'z-scores differ.'], ['Cannot be compared', 'z-scores make it possible.']], sol: 'Standardise to compare across distributions.', concept: 'Comparing with z-scores' },
    ],
  },
  'stats-u2-2-1': {
    terms: [['Explanatory variable', 'The variable that may help explain or predict changes in another.'], ['Response variable', 'The outcome measured.'], ['Association', 'Knowing one variable’s value tells you something about the other.'], ['Confounding variable', 'A variable related to both explanatory and response that makes their effects impossible to separate.']],
    ex: ['Ice cream and drowning', 'Months with higher ice-cream sales also have more drownings. Does ice cream cause drowning?', 'No. Hot weather (a confounding variable) increases both ice-cream sales and swimming, and more swimming means more drownings. Association does not establish causation; an experiment or careful design is needed.'],
    pf: ['If two variables are strongly associated, one must cause the other.', 'Associations can come from confounding, reverse causation, or chance. Only a well-designed randomised experiment can establish cause and effect.'],
    x: ['Simpson’s paradox', 'A treatment can look better in every subgroup yet worse overall, when group sizes differ a lot. In a famous kidney-stone study, treatment A was better for both small and large stones but worse overall, because it was used mainly for the harder, large stones.'],
    steps: [
      ['In a study of hours studied and exam score, the response variable is…', 'Which is the outcome?', ['exam score', 'hours studied', 'neither'], 'Score depends on study time.'],
      ['Cities with more firefighters have more fire damage. The likely lurking variable is…', 'What drives both?', ['size of the fires (or city)', 'colour of fire trucks', 'number of fire stations closed'], 'Bigger fires bring more firefighters and more damage.'],
    ],
    qs: [
      { stem: 'In a two-way table, 30% of smokers and 10% of non-smokers have a cough. Is there an association?', skill: 'application', opts: [['Yes: the cough rate differs between groups', 'Correct.'], ['No: we need to know counts', 'Proportions are enough to show association.'], ['No: 30% is a minority', 'Comparison is what matters.'], ['Only if it is an experiment', 'Association can be observed.']], sol: 'Different conditional proportions indicate association.', concept: 'Association' },
      { stem: 'Students who eat breakfast have higher grades. Which is a plausible alternative explanation to "breakfast causes better grades"?', skill: 'transfer', opts: [['Families who ensure breakfast may also support study in other ways', 'Correct: confounding.'], ['Grades cause breakfast', 'Unlikely direction.'], ['Breakfast has no nutrients', 'Irrelevant.'], ['The association must be causal', 'Not from observational data.']], sol: 'Look for variables linked to both.', concept: 'Confounding' },
    ],
  },
  'stats-u2-2-2': {
    terms: [['Two-way table', 'Counts for combinations of two categorical variables.'], ['Marginal distribution', 'The distribution of one variable alone (row or column totals).'], ['Conditional distribution', 'The distribution of one variable within one category of the other.'], ['Segmented bar chart', 'Bars of height 100%, each split by the conditional distribution.']],
    ex: ['Conditional distributions', 'Of 100 adults: 40 young (25 prefer streaming, 15 TV), 60 older (20 streaming, 40 TV). Find the distribution of preference for each age group.', 'Young: 25/40 = 62.5% streaming, 37.5% TV. Older: 20/60 ≈ 33.3% streaming, 66.7% TV. The conditional distributions differ, so age and preference are associated.'],
    pf: ['Conditional and marginal distributions are interchangeable.', 'The marginal distribution of preference (45% streaming) ignores age. Conditional distributions show how preference changes across ages, which is what reveals association.'],
    x: ['Mosaic plots', 'A mosaic plot is a segmented bar chart where bar widths are proportional to group size. It shows marginal and conditional distributions in one picture.'],
    steps: [
      ['Using the table above, what is the marginal proportion who prefer streaming?', '(25 + 20)/100.', 0.45, '45%.'],
      ['P(streaming | young)?', '25/40.', 0.625, '62.5%.'],
    ],
    qs: [
      { stem: 'Of 200 students, 80 play sport. Of those, 60 passed. Of the 120 non-players, 72 passed. What proportion of sport players passed?', skill: 'application', num: 0.75, tol: 0.001, sol: '60/80.', concept: 'Conditional proportions' },
      { stem: 'A segmented bar chart shows bars for "Rural" and "Urban" with almost identical colour splits for voting preference. What does this suggest?', skill: 'transfer', opts: [['Little or no association between location and voting preference', 'Correct.'], ['A strong association', 'Similar splits mean no association.'], ['More urban voters', 'Bars are scaled to 100%.'], ['The data are wrong', 'No.']], sol: 'Similar conditional distributions mean little association.', concept: 'Reading segmented bar charts' },
    ],
  },
  'stats-u2-2-3': {
    terms: [['Conditional proportion', 'A proportion within one group of a two-way table.'], ['Difference of proportions', 'p₁ − p₂: how much more common an outcome is in group 1.'], ['Relative risk', 'p₁ / p₂: how many times as likely the outcome is in group 1.']],
    ex: ['Absolute vs relative', 'A side effect occurs in 2% of patients on drug A and 1% on drug B. Compute the difference and the relative risk.', 'Difference: 2% − 1% = 1 percentage point. Relative risk: 2/1 = 2, "twice the risk". Both are true; headlines often quote the relative risk because it sounds bigger.'],
    pf: ['A relative risk of 2 means the outcome is common in group 1.', 'Relative risk compares groups. Doubling a 1-in-10 000 risk is still only 2 in 10 000. Always look at the baseline.'],
    x: ['Odds ratios', 'Medical studies often report odds ratios: odds = p/(1 − p). For rare outcomes, the odds ratio is close to the relative risk; for common outcomes it is larger and can exaggerate the effect.'],
    steps: [
      ['p₁ = 0.18, p₂ = 0.12. Relative risk p₁/p₂?', 'Divide.', 1.5, '1.5 times as likely.'],
      ['Same data: difference p₁ − p₂?', 'Subtract.', 0.06, '6 percentage points.'],
    ],
    qs: [
      { stem: 'Of 250 vaccinated people, 5 caught flu; of 250 unvaccinated, 25 did. What is the relative risk (vaccinated vs unvaccinated)?', skill: 'application', num: 0.2, tol: 0.001, sol: '0.02/0.10 = 0.2.', concept: 'Relative risk' },
      { stem: 'A headline says "Eating X doubles your risk of a rare disease". What extra information do you most need?', skill: 'transfer', opts: [['The baseline risk, to see the absolute increase', 'Correct.'], ['The colour of X', 'Irrelevant.'], ['Nothing: doubling is serious', 'Doubling a tiny risk is still tiny.'], ['The relative risk', 'Already given.']], sol: 'Absolute and relative risk tell different stories.', concept: 'Interpreting relative risk' },
    ],
  },
  'stats-u2-2-4': {
    terms: [['Scatterplot', 'Each individual plotted as a point (x, y) for two quantitative variables.'], ['Direction', 'Positive (up to the right) or negative.'], ['Form', 'Linear or curved, clusters.'], ['Strength', 'How closely points follow the form.']],
    ex: ['Describing a scatterplot (DUFS)', 'A scatterplot of car weight (x) against fuel economy (y) shows points falling from left to right in a fairly tight, slightly curved band, with one very light car far below the rest.', 'Direction: negative. Unusual: one light car with unusually poor economy. Form: slightly curved. Strength: fairly strong. In context: heavier cars tend to have lower fuel economy.'],
    pf: ['A scatterplot with a clear curve shows no association.', 'Curved patterns are associations too. "No association" means knowing x tells you nothing about y: a shapeless cloud.'],
    x: ['Influential points', 'A single point far from others in the x-direction can tilt a regression line or change the correlation dramatically. Always plot first, and report results with and without such points.'],
    steps: [
      ['As study time increases, phone-use time decreases. Direction?', 'One up, the other down.', ['negative', 'positive', 'none'], 'Negative association.'],
      ['Points fit closely around a straight line. Strength?', 'Close fit.', ['strong', 'weak', 'none'], 'Little scatter around the form.'],
    ],
    qs: [
      { stem: 'Which description of a scatterplot is complete?', skill: 'application', opts: [['Strong, positive, linear association between age and height of children, with no outliers', 'Correct.'], ['It goes up', 'Missing strength, form, context.'], ['Correlation is high', 'Not a description.'], ['Linear', 'Missing direction, strength, context.']], sol: 'Direction, form, strength, unusual features, in context.', concept: 'Describing scatterplots' },
      { stem: 'A scatterplot of hours of sunlight and plant growth shows growth rising then levelling off. A student says there is a weak association. Is that right?', skill: 'transfer', opts: [['No: the association is strong but non-linear', 'Correct.'], ['Yes: it is not linear', 'Non-linear is not weak.'], ['Yes: growth stops', 'It levels, but still follows a pattern.'], ['No: it is negative', 'It is positive.']], sol: 'Strength refers to scatter around the form, whatever the form.', concept: 'Form vs strength' },
    ],
  },
  'stats-u2-2-5': {
    terms: [['Correlation r', 'Measures direction and strength of a linear association, from −1 to 1.'], ['Unitless', 'r does not change when units change or variables are rescaled.'], ['Not resistant', 'r is strongly affected by outliers.']],
    ex: ['Correlation is not everything', 'Data y = x² for x = −3, −2, …, 3 give r = 0. Is there no relationship?', 'There is a perfect relationship, but it is curved and symmetric, so the linear correlation is 0. r measures only linear association. Always plot the data.'],
    pf: ['r = 0.9 means 90% of the points lie on the line.', 'r is not a percentage. r² = 0.81 is the proportion of variation in y explained by the linear model.'],
    x: ['Ecological correlation', 'Correlations based on averages (e.g. country-level income vs life expectancy) are usually much stronger than for individuals, because averaging removes individual scatter. Do not apply them to individuals.'],
    steps: [
      ['Switching x and y changes r how?', 'Correlation is symmetric.', ['It does not change', 'It changes sign', 'It becomes 1/r'], 'r treats both variables the same.'],
      ['r = −0.8. What is r²?', 'Square.', 0.64, '64% of variation explained.'],
    ],
    qs: [
      { stem: 'Heights are measured in cm and r = 0.62 with weight. Heights are converted to inches. New r?', skill: 'application', num: 0.62, tol: 0, sol: 'Correlation is unitless.', concept: 'Properties of correlation' },
      { stem: 'Across countries, chocolate consumption and Nobel prizes per capita have r = 0.79. What is the best interpretation?', skill: 'transfer', opts: [['There is a strong linear association, but it could be due to confounding (e.g. wealth)', 'Correct.'], ['Chocolate makes people smarter', 'Causation is not shown.'], ['79% of Nobel winners eat chocolate', 'Not what r means.'], ['The association is weak', '0.79 is strong.']], sol: 'Strong correlation, no causal claim.', concept: 'Correlation and causation' },
    ],
  },
  'stats-u2-2-6': {
    terms: [['Regression line', r`$\hat y=a+bx$, predicting y from x.`], ['Slope b', 'Predicted change in y for a one-unit increase in x.'], ['Intercept a', 'Predicted y when x = 0 (may be meaningless).'], ['Extrapolation', 'Predicting outside the range of observed x values; unreliable.']],
    ex: ['Interpreting a regression line', r`$\widehat{\text{price}}=12\,000-850\cdot\text{age}$ for used cars (price in €, age in years, ages 1–10 in the data). Interpret slope and intercept, and predict for age 4.`, r`Slope: for each additional year of age, predicted price decreases by €850. Intercept: a new car (age 0) is predicted at €12 000 (just outside the data). Age 4: $12\,000-3400=€8600$.`],
    pf: ['The slope tells you how much y increases when x increases by 1.', 'It is the predicted (average) change. Individual points vary around the line; say "predicted" or "on average".'],
    x: ['Regression to the mean', 'Tall parents tend to have children shorter than themselves, and short parents taller ones. Galton called this "regression"; it happens whenever two variables are imperfectly correlated, and it gave the method its name.'],
    steps: [
      [r`$\hat y=3+2x$. Predict y when x = 5.`, 'Substitute.', 13, '3 + 10.'],
      ['Data range x from 10 to 50. Predicting at x = 200 is…', 'Outside the data range.', ['extrapolation', 'interpolation', 'a residual'], 'Unreliable.'],
    ],
    qs: [
      { stem: r`$\widehat{\text{score}}=45+4.2\cdot\text{hours}$. How much higher is the predicted score for 6 hours than for 4 hours?`, skill: 'application', num: 8.4, tol: 0.001, sol: '2 × 4.2.', concept: 'Slope as rate of change' },
      { stem: r`A model of tree height on age (5–40 years) predicts a 300-year-old tree is 120 m tall. What is wrong?`, skill: 'transfer', opts: [['Extrapolation far beyond the data; growth slows with age', 'Correct.'], ['The slope is negative', 'Not indicated.'], ['Trees cannot be 300 years old', 'They can.'], ['Nothing', 'Extrapolation is risky.']], sol: 'Linear trends rarely continue far outside the data.', concept: 'Extrapolation' },
    ],
  },
  'stats-u2-2-7': {
    terms: [['Residual', r`$y-\hat y$: actual minus predicted.`], ['Residual plot', 'Residuals against x (or ŷ); a random scatter means a linear model fits.'], ['Positive residual', 'The point lies above the line: the model underpredicted.']],
    ex: ['Computing and interpreting a residual', r`$\hat y=20+3x$. A student with x = 10 has y = 46. Find the residual.`, r`$\hat y=50$. Residual $46-50=-4$: the student scored 4 points less than the model predicted.`],
    pf: ['A residual plot with no pattern means the correlation is zero.', 'A patternless residual plot means the linear form is appropriate. The original variables can still be strongly correlated.'],
    x: ['Patterns in residuals', 'A U-shape signals curvature (try a transformation). A fan shape (spread growing with x) signals non-constant variability, which weakens inference about the slope.'],
    steps: [
      ['Actual 18, predicted 21. Residual?', 'Actual − predicted.', -3, 'Below the line.'],
      ['A residual plot shows a clear curve. The linear model is…', 'Pattern means poor fit.', ['not appropriate', 'appropriate', 'perfect'], 'Try a curved model or transformation.'],
    ],
    qs: [
      { stem: r`$\hat y=1.5+0.8x$. Point (10, 8). Residual?`, skill: 'application', num: -1.5, tol: 0.001, sol: '8 − 9.5.', concept: 'Residuals' },
      { stem: 'A residual plot for house price vs size shows residuals spreading wider for larger houses. What does this mean?', skill: 'transfer', opts: [['Predictions are less precise for large houses', 'Correct.'], ['The model is curved', 'That is a U shape.'], ['Large houses are cheaper', 'No.'], ['The model is perfect', 'No.']], sol: 'A fan shape indicates increasing variability.', concept: 'Interpreting residual plots' },
    ],
  },
  'stats-u2-2-8': {
    terms: [['Least-squares line', 'The line minimising the sum of squared residuals.'], ['Slope formula', r`$b=r\frac{s_y}{s_x}$.`], ['Point of averages', r`The line passes through $(\bar x,\bar y)$.`], ['Coefficient of determination', r`$r^2$: proportion of variation in y explained by the line.`]],
    ex: ['Building the line from summaries', r`$\bar x=10$, $s_x=2$, $\bar y=50$, $s_y=8$, $r=0.6$. Find the least-squares line.`, r`$b=0.6\cdot\frac82=2.4$. $a=\bar y-b\bar x=50-24=26$. $\hat y=26+2.4x$.`],
    pf: [r`$r^2=0.64$ means the predictions are right 64% of the time.`, r`$r^2$ is the fraction of the variability in y accounted for by the linear relationship with x. Individual predictions can still be off.`],
    x: ['s: typical prediction error', r`The standard deviation of the residuals, $s$, tells how far actual values typically fall from the line. Report it with $r^2$: $r^2$ says how much is explained, $s$ says how big the leftovers are, in y’s units.`],
    steps: [
      [r`$r=0.5$, $s_y=10$, $s_x=4$. Slope?`, r`$r\cdot s_y/s_x$.`, 1.25, '0.5 × 2.5.'],
      [r`With $\bar x=6$, $\bar y=20$ and $b=1.25$, intercept?`, r`$\bar y-b\bar x$.`, 12.5, '20 − 7.5.'],
    ],
    qs: [
      { stem: r`A regression of weight on height has $r^2=0.49$. What is $r$ if the association is positive?`, skill: 'application', num: 0.7, tol: 0, sol: '√0.49.', concept: 'r and r²' },
      { stem: r`Model A: $r^2=0.81$, $s=12$. Model B: $r^2=0.64$, $s=3$, for different data. Which gives more precise predictions in y-units?`, skill: 'transfer', opts: [['Model B: residuals are typically only 3 units', 'Correct.'], ['Model A: higher r²', 'r² is relative to each data set’s spread.'], ['They are equal', 'No.'], ['Cannot compare r² values', 'You can, but s answers this question.']], sol: 's measures typical prediction error.', concept: 'Interpreting s and r²' },
    ],
  },
  'stats-u2-2-9': {
    terms: [['Transformation', 'Applying a function (log, square root, reciprocal) to straighten a curved pattern.'], ['Exponential model', r`$y=ab^x$: becomes linear in $\log y$ vs $x$.`], ['Power model', r`$y=ax^p$: becomes linear in $\log y$ vs $\log x$.`], ['Back-transform', 'Undo the transformation to predict in original units.']],
    ex: ['Back-transforming a log model', r`Bacteria counts give $\widehat{\log y}=0.8+0.15t$ (log base 10). Predict the count at $t=10$.`, r`$\widehat{\log y}=0.8+1.5=2.3$. Back-transform: $y=10^{2.3}\approx200$ bacteria.`],
    pf: ['If r is high, a linear model is appropriate.', 'A curved pattern can still have r close to 1. Check the residual plot: curvature in residuals means a transformation is needed.'],
    x: ['Choosing a transformation', 'If log y vs x is straight, the data are exponential. If log y vs log x is straight, they follow a power law. Kepler’s third law (T² ∝ a³) shows up as a straight line on log–log axes.'],
    steps: [
      [r`$\widehat{\ln y}=1+0.5x$. Predict y at x = 2 (2 d.p.).`, r`$e^{2}$.`, 7.39, r`$e^2\approx7.39$.`],
      ['Residuals from y vs x show a curve; log y vs x residuals are random. The data are best modelled as…', 'Log of y linear in x.', ['exponential', 'linear', 'power'], 'Exponential growth or decay.'],
    ],
    qs: [
      { stem: r`$\widehat{\sqrt y}=2+0.3x$. Predict y at x = 10.`, skill: 'application', num: 25, tol: 0, sol: r`$\sqrt y=5\Rightarrow y=25$.`, concept: 'Back-transforming a root model' },
      { stem: 'Brain mass vs body mass for mammals is straight on log–log axes with slope 0.75. What model does this suggest?', skill: 'transfer', opts: [[r`A power model $y=ax^{0.75}$`, 'Correct.'], ['An exponential model', 'That would be straight on semi-log.'], ['A linear model', 'Straight on log–log, not on original axes.'], ['No relationship', 'There is a clear one.']], sol: 'Log–log linearity means a power law.', concept: 'Choosing a transformation' },
    ],
  },
  'stats-u3-3-1': {
    terms: [['Population', 'The entire group we want information about.'], ['Sample', 'The part of the population actually measured.'], ['Census', 'Data from every individual in the population.'], ['Sampling variability', 'Different samples give different results.']],
    ex: ['Population vs sample', 'A school surveys 60 randomly chosen students from its 1200 to estimate the proportion who use the library weekly. 21 say yes. Identify the population, sample and statistic.', 'Population: all 1200 students. Sample: the 60 surveyed. Statistic: 21/60 = 0.35, an estimate of the unknown population proportion (the parameter).'],
    pf: ['A larger sample always removes bias.', 'Larger samples reduce variability, not bias. A huge online poll of volunteers can be badly biased; a small random sample can be unbiased.'],
    x: ['The Literary Digest poll', 'In 1936 a magazine polled 2.4 million people and predicted a landslide defeat for Roosevelt. He won easily. Its lists (car owners, phone subscribers) over-represented wealthier voters, and response was voluntary. Size could not fix the bias.'],
    steps: [
      ['A poll asks 1000 adults; the population is…', 'Who do we want to know about?', ['all adults in the region', 'the 1000 adults', 'the pollsters'], 'The sample is the 1000.'],
      ['Two random samples give 0.42 and 0.47. This illustrates…', 'Different samples, different results.', ['sampling variability', 'bias', 'a mistake'], 'Natural variation from sample to sample.'],
    ],
    qs: [
      { stem: 'In a random sample of 400 voters, 228 support a proposal. What is the sample proportion?', skill: 'application', num: 0.57, tol: 0.001, sol: '228/400.', concept: 'Statistic from a sample' },
      { stem: 'A study randomly samples students from one school and finds that 70% feel stressed. To which population can the result be generalised?', skill: 'transfer', opts: [['Students at that school', 'Correct.'], ['All students in the country', 'Only one school was sampled.'], ['All people', 'No.'], ['Only the sampled students', 'Random sampling allows generalisation to the school.']], sol: 'Inference extends to the population that was sampled.', concept: 'Scope of inference' },
    ],
  },
  'stats-u3-3-2': {
    terms: [['Observational study', 'Observes individuals and measures variables without imposing treatments.'], ['Experiment', 'Deliberately imposes treatments to see their effect on a response.'], ['Retrospective / prospective', 'Looks back at past data / follows individuals forward.'], ['Scope of inference', 'To whom results generalise (random sampling) and whether cause can be claimed (random assignment).']],
    ex: ['Choosing the study type', 'A researcher wants to know whether a new reading app improves reading scores. Describe an observational study and an experiment.', 'Observational: compare scores of students who already chose to use the app with those who did not (confounded by motivation). Experiment: randomly assign students to use the app or not for 8 weeks, then compare scores. Only the experiment can show causation.'],
    pf: ['An observational study with a large sample can prove causation.', 'Without random assignment, the groups may differ in other ways. Size does not fix confounding.'],
    x: ['When experiments are impossible', 'We cannot randomly assign people to smoke. The case for smoking causing cancer was built from consistent observational evidence: strong associations, dose–response, timing, biological mechanism and animal experiments.'],
    steps: [
      ['Researchers record diets of 5000 adults and track heart disease for 10 years. This is…', 'No treatment imposed.', ['a prospective observational study', 'an experiment', 'a retrospective study'], 'They follow forward but do not assign diets.'],
      ['Which feature allows cause-and-effect conclusions?', 'Who decides the treatment?', ['random assignment of treatments', 'a large sample', 'random sampling'], 'Random assignment balances confounders.'],
    ],
    qs: [
      { stem: 'A study randomly selects 500 adults and randomly assigns half to take vitamin D. Which conclusions are possible?', skill: 'application', opts: [['Causal conclusions generalisable to the population sampled', 'Correct: both random sampling and assignment.'], ['Causal conclusions only for these 500', 'Random sampling allows generalisation.'], ['Association only', 'Random assignment allows causation.'], ['None', 'Both are possible.']], sol: 'Random sampling → generalise; random assignment → causation.', concept: 'Scope of inference' },
      { stem: 'A news report: "People who drink green tea live longer" from a survey of 10 000 adults. What is the most important limitation?', skill: 'transfer', opts: [['It is observational, so lifestyle differences could explain the result', 'Correct.'], ['10 000 is too small', 'It is large.'], ['Tea cannot be measured', 'It can.'], ['None', 'Confounding is a key issue.']], sol: 'Observational studies cannot rule out confounding.', concept: 'Observational vs experimental' },
    ],
  },
  'stats-u3-3-3': {
    terms: [['Simple random sample (SRS)', 'Every group of n individuals has the same chance to be the sample.'], ['Stratified random sample', 'SRS from each of several similar groups (strata), combined.'], ['Cluster sample', 'Randomly select whole groups (clusters) and include everyone in them.'], ['Systematic sample', 'Random start, then every kth individual.']],
    ex: ['Choosing a sampling method', 'A university wants student opinions about housing; students live in 20 halls, and first-years differ from others in housing needs. Suggest a stratified and a cluster design.', 'Stratified: split students by year and take an SRS from each year, guaranteeing representation of each year. Cluster: randomly choose 4 of the 20 halls and survey everyone in them, which is cheaper to run but may be less precise if halls differ.'],
    pf: ['Stratified and cluster sampling are the same: both use groups.', 'Stratified samples a few from every group (strata are internally similar). Cluster samples all from a few groups (clusters ideally mirror the population). They use groups in opposite ways.'],
    x: ['Why stratify?', 'If strata differ in the response but are similar within, stratified sampling gives more precise estimates than an SRS of the same size, because it removes variation between strata from the error.'],
    steps: [
      ['Choosing every 10th customer after a random start is…', 'Fixed interval.', ['systematic sampling', 'stratified sampling', 'cluster sampling'], 'Random start, then every kth.'],
      ['A school has 600 boys and 400 girls. A stratified sample of 50 proportional to size has how many girls?', '40% of 50.', 20, '20 girls, 30 boys.'],
    ],
    qs: [
      { stem: 'A city randomly selects 15 of its 120 neighbourhoods and surveys every household in them. This is…', skill: 'application', opts: [['a cluster sample', 'Correct.'], ['a stratified sample', 'Not all neighbourhoods are sampled.'], ['an SRS of households', 'Households are not chosen individually.'], ['a convenience sample', 'Selection is random.']], sol: 'Whole groups selected at random.', concept: 'Sampling methods' },
      { stem: 'A researcher wants precise estimates of average income for each of three regions with very different incomes. Which design is best?', skill: 'transfer', opts: [['Stratified by region', 'Correct.'], ['Cluster by region', 'Would miss some regions.'], ['Convenience sample', 'Biased.'], ['Systematic sample of a phone list', 'Does not guarantee each region.']], sol: 'Strata guarantee each region and improve precision.', concept: 'Choosing a sampling method' },
    ],
  },
  'stats-u3-3-4': {
    terms: [['Bias', 'A systematic tendency to over- or underestimate the parameter.'], ['Undercoverage', 'Some groups are left out of the sampling process.'], ['Nonresponse', 'Selected individuals do not respond.'], ['Response bias', 'Answers are systematically wrong (wording, social desirability).'], ['Voluntary response', 'People choose to respond, often those with strong opinions.']],
    ex: ['Diagnosing bias', 'A survey asks "Don’t you agree that the beautiful old park should be protected from developers?" Of those asked, 85% say yes. Identify the bias and its likely direction.', 'Response bias from leading wording ("beautiful", "protected", "don’t you agree"). It probably overestimates support for protecting the park.'],
    pf: ['Bias can be calculated from a single sample.', 'Bias is a property of the method. You see it by thinking about how the design would behave across many samples, or by comparing with known values.'],
    x: ['Social desirability', 'People underreport behaviours they see as bad (smoking, speeding) and overreport good ones (voting, exercise). Anonymous surveys and randomised-response techniques can reduce this.'],
    steps: [
      ['An online poll on a news site gets 10 000 votes. The main problem is…', 'Who chooses to respond?', ['voluntary response bias', 'too small a sample', 'undercoverage of internet users only'], 'Strong opinions are overrepresented.'],
      ['A phone survey uses only landlines. Which group is underrepresented?', 'Who has no landline?', ['young people', 'older people', 'nobody'], 'Undercoverage.'],
    ],
    qs: [
      { stem: 'A survey is mailed to 2000 randomly chosen residents; 340 reply. What is the response rate?', skill: 'application', num: 0.17, tol: 0.001, sol: '340/2000.', concept: 'Nonresponse' },
      { stem: 'A gym surveys members at 7 am about whether early opening hours should be extended. What is the most likely bias?', skill: 'transfer', opts: [['Undercoverage/convenience bias: early-morning users are overrepresented, overestimating support', 'Correct.'], ['Response bias from wording', 'Not described.'], ['No bias', 'Timing selects a subgroup.'], ['Nonresponse underestimates support', 'Direction is likely the opposite.']], sol: 'Who is sampled depends on the timing.', concept: 'Bias in sampling' },
    ],
  },
  'stats-u3-3-5': {
    terms: [['Experimental units', 'The individuals to which treatments are assigned (subjects if people).'], ['Factor / level', 'An explanatory variable manipulated / its specific values.'], ['Treatment', 'A specific condition (combination of factor levels) applied.'], ['Control group', 'A group receiving a placebo, standard treatment or no treatment for comparison.'], ['Blinding', 'Subjects (single) or also evaluators (double) do not know who gets which treatment.']],
    ex: ['Designing a completely randomised experiment', 'Test whether caffeine (0, 100, 200 mg) affects reaction time using 60 volunteers.', 'Number the volunteers 1–60, randomly assign 20 to each dose (e.g. draw numbers from a hat), give identical-looking drinks (double-blind), measure reaction time, and compare mean times between groups.'],
    pf: ['Random assignment makes the groups identical.', 'It makes them similar on average, balancing both known and unknown variables, so differences in response can be attributed to the treatment. Groups will still differ somewhat by chance.'],
    x: ['The placebo effect', 'Patients given sugar pills often report improvement. Without a placebo group we cannot separate the drug’s effect from the effect of believing you are treated. Placebo effects are especially strong for pain and mood.'],
    steps: [
      ['An experiment tests 2 fertilisers × 3 watering levels. How many treatments?', 'Multiply levels.', 6, '2 × 3.'],
      ['Why give the control group a placebo?', 'Both groups should believe they are treated.', ['to separate the treatment effect from expectation effects', 'to save money', 'to make the treatment stronger'], 'Placebos control for psychological effects.'],
    ],
    qs: [
      { stem: 'An experiment has factors temperature (3 levels) and humidity (4 levels), with 5 plants per treatment. How many plants are needed?', skill: 'application', num: 60, tol: 0, sol: '3 × 4 × 5.', concept: 'Factors and treatments' },
      { stem: 'In a drug trial, doctors who rate patient improvement know which patients got the drug. What problem might arise?', skill: 'transfer', opts: [['Their expectations could bias ratings; the study should be double-blind', 'Correct.'], ['None: doctors are objective', 'Expectations affect judgement.'], ['Patients will be harmed', 'Not the issue.'], ['The sample is too small', 'Not stated.']], sol: 'Blind the evaluators.', concept: 'Blinding' },
    ],
  },
  'stats-u3-3-6': {
    terms: [['Completely randomised design', 'Units are assigned to treatments entirely at random.'], ['Randomised block design', 'Units are first grouped into similar blocks; treatments are randomised within each block.'], ['Matched pairs', 'A block design with blocks of size 2 (or each subject receives both treatments in random order).']],
    ex: ['Blocking by a known variable', 'Test two teaching methods with 40 students; prior maths ability strongly affects scores.', 'Block by prior ability: rank students and form 20 pairs of similar ability, randomly assign one in each pair to each method, then compare within pairs. Blocking removes variation due to ability, making the method effect easier to detect.'],
    pf: ['Blocking replaces random assignment.', 'Blocking groups similar units; randomisation still happens within each block. Block what you can, randomise the rest.'],
    x: ['Crossover designs', 'In a matched-pairs crossover, each subject gets both treatments in random order with a "washout" period between. Each person serves as their own control, which is very efficient when individual differences are large.'],
    steps: [
      ['Each subject tries both shoe types in random order. This is…', 'Each person is their own block.', ['a matched pairs design', 'a completely randomised design', 'an observational study'], 'Two treatments per subject.'],
      ['Why block by gender in a diet study?', 'Gender may affect weight loss.', ['to reduce variability due to gender', 'to make groups larger', 'to avoid randomisation'], 'Blocking removes a known source of variation.'],
    ],
    qs: [
      { stem: 'A farm tests 3 fertilisers in 4 fields with different soil; each field is split into 3 plots and fertilisers are randomly assigned to plots. How many blocks?', skill: 'application', num: 4, tol: 0, sol: 'Each field is a block.', concept: 'Randomised block design' },
      { stem: 'Researchers compare two sunscreens. Which design best controls for differences in skin type?', skill: 'transfer', opts: [['Each person gets sunscreen A on one arm and B on the other, arms chosen randomly', 'Correct: matched pairs.'], ['Randomly assign people to A or B', 'Skin type varies between groups.'], ['Let people choose', 'Self-selection.'], ['Use A in summer and B in winter', 'Confounded with season.']], sol: 'Within-person comparison removes skin-type variation.', concept: 'Choosing a design' },
    ],
  },
  'stats-u3-3-7': {
    terms: [['Statistically significant', 'A difference too large to be plausibly explained by the chance variation of random assignment alone.'], ['Simulation', 'Re-randomising the observed data many times to see what differences chance produces.'], ['Randomisation distribution', 'The distribution of differences under "no treatment effect".']],
    ex: ['Judging significance by simulation', 'Group A’s mean is 6 points higher than group B’s. Re-randomising the 40 scores 1000 times gives a difference of 6 or more only 12 times. Is the result significant?', 'Under no effect, a difference this big happens about 1.2% of the time. That is rare, so the result is statistically significant: evidence the treatment causes higher scores (because treatments were randomly assigned).'],
    pf: ['Statistically significant means the effect is large or important.', 'It means the effect is unlikely to be due to chance alone. With large samples, a tiny, unimportant difference can be significant.'],
    x: ['Replication', 'One significant experiment can still be a fluke (about 1 in 20 at the 5% level when there is no effect). Independent replications are how science gains confidence.'],
    steps: [
      ['In 1000 re-randomisations, 230 gave a difference at least as large as observed. Estimated probability?', '230/1000.', 0.23, 'Not unusual: not significant.'],
      ['A significant result in a randomised experiment supports…', 'What does random assignment allow?', ['a cause-and-effect conclusion', 'only association', 'nothing'], 'Randomisation rules out confounding.'],
    ],
    qs: [
      { stem: 'A simulation of 500 random re-assignments gives 4 differences at least as large as the observed one. What is the estimated p-value?', skill: 'application', num: 0.008, tol: 0.0001, sol: '4/500.', concept: 'Simulation-based p-values' },
      { stem: 'An experiment with 50 000 participants finds a statistically significant 0.2 kg difference in weight loss between diets. What is the best reading?', skill: 'transfer', opts: [['The effect is real but probably too small to matter in practice', 'Correct.'], ['The diet is highly effective', 'Significance ≠ size.'], ['The result is due to chance', 'It is significant.'], ['Large samples make results meaningless', 'They make small effects detectable.']], sol: 'Distinguish statistical from practical significance.', concept: 'Statistical vs practical significance' },
    ],
  },
};
