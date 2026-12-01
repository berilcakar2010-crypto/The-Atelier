import type { NoteSpec } from './build';

const r = String.raw;

/** AP Statistics Units 1–4. */
export const statsA: NoteSpec[] = [
  /* ---------------- Unit 1: One-variable data ---------------- */
  {
    id: 'stats-u1-1-1',
    title: 'What Can We Learn from Data?',
    core: r`Statistics is the science of learning from data in the presence of **variability**. Individuals differ, measurements differ, samples differ. A statistical question anticipates variability ("How many hours do students at my school sleep?") rather than having one fixed answer ("How many hours did I sleep?").

The cycle: ask a question → collect data → analyse (graphs, numbers) → interpret in context. Every conclusion must refer back to the context and acknowledge uncertainty.`,
    checks: [{
      p: 'Which is a statistical question?',
      hint: 'Does it anticipate variability?',
      choices: ['How long do batteries of this brand typically last?', 'How old is my teacher?', 'What is 2 + 2?', 'What time does school start?'],
      correct: 0,
      why: 'Battery lifetimes vary; the question is about a distribution.',
    }],
    qs: [
      {
        stem: 'What makes statistics necessary?',
        opts: [['Variability in data', 'Correct.'], ['Large numbers', 'Size is not the issue.'], ['Computers', 'No.'], ['Exact measurements', 'Exactness would remove the need.']],
        sol: 'If everything were identical there would be nothing to analyse.',
        concept: 'Variability',
      },
    ],
  },
  {
    id: 'stats-u1-1-2',
    title: 'Variables',
    core: r`A **variable** is a characteristic that changes from one individual to another.
- **Categorical** (qualitative): places individuals in groups, e.g. eye colour, postcode, yes/no.
- **Quantitative**: numerical values where arithmetic makes sense, e.g. height, number of siblings. Can be **discrete** (countable) or **continuous** (any value in an interval).

Numbers are not automatically quantitative: a phone number or ZIP code is categorical.`,
    checks: [{
      p: 'Jersey numbers of football players are',
      hint: 'Does averaging them mean anything?',
      choices: ['Categorical', 'Quantitative discrete', 'Quantitative continuous', 'Neither'],
      correct: 0,
      why: 'They are labels; the average jersey number is meaningless.',
    }],
    qs: [
      {
        stem: 'Which variable is quantitative continuous?',
        opts: [['Time to finish a race', 'Correct.'], ['Number of pets', 'Discrete.'], ['Favourite sport', 'Categorical.'], ['Shirt size (S, M, L)', 'Categorical (ordinal).']],
        sol: 'Time can take any value in an interval.',
        concept: 'Types of variables',
      },
    ],
  },
  {
    id: 'stats-u1-1-3',
    title: 'Categorical Data in Tables',
    core: r`A **frequency table** lists counts for each category; a **relative frequency table** lists proportions or percentages (count ÷ total). Relative frequencies let you compare groups of different sizes and should sum to 1 (or 100%, allowing for rounding).`,
    checks: [{ p: 'In a class of 40, 14 prefer tea. Relative frequency of tea?', hint: '14/40', num: 0.35, tol: 0.001, why: '0.35 or 35%.' }],
    qs: [
      {
        stem: 'Why use relative frequencies to compare two schools\' favourite subjects?',
        opts: [['The schools may have different numbers of students', 'Correct.'], ['Counts are always wrong', 'No.'], ['Relative frequencies remove variability', 'They do not.'], ['They are easier to graph', 'Not the main reason.']],
        sol: 'Proportions put groups of different sizes on the same scale.',
        concept: 'Relative frequency',
      },
    ],
  },
  {
    id: 'stats-u1-1-4',
    title: 'Categorical Data in Graphs',
    core: r`**Bar charts** show counts or percentages per category, with gaps between bars; order of categories is flexible. **Pie charts** show parts of a whole and need all categories (which must sum to 100%).

Watch for misleading graphs: truncated vertical axes exaggerate differences, and pictographs scaled in two dimensions distort comparisons.`,
    checks: [{
      p: 'A bar chart\'s y-axis starts at 90%, making 92% look three times as tall as 91%. This is',
      hint: 'Where does the axis start?',
      choices: ['Misleading: truncated axis', 'Correct practice', 'A pie chart error', 'Fine because bars are labelled'],
      correct: 0,
      why: 'Bar heights should be proportional to values, starting at 0.',
    }],
    qs: [
      {
        stem: 'When is a pie chart inappropriate?',
        opts: [['When respondents can choose more than one category', 'Correct: parts no longer sum to a whole.'], ['When there are 3 categories', 'That is fine.'], ['When using percentages', 'Pie charts use them.'], ['When data are categorical', 'Pie charts are for categorical data.']],
        sol: 'A pie chart requires parts of one whole that sum to 100%.',
        concept: 'Choosing graphs',
      },
    ],
  },
  {
    id: 'stats-u1-1-5',
    title: 'Graphs of Quantitative Data',
    core: r`- **Dotplot**: one dot per value; good for small data sets.
- **Stemplot**: stems (leading digits) and leaves (last digit); keeps actual values. Include a key.
- **Histogram**: bars for counts in equal-width intervals, no gaps. Good for large data sets. Bin width changes how it looks.
- **Cumulative graph (ogive)**: shows percentiles.`,
    checks: [{
      p: 'Which display keeps every original data value?',
      hint: 'Leaves are actual digits.',
      choices: ['Stemplot', 'Histogram', 'Box plot', 'Bar chart'],
      correct: 0,
      why: 'Histograms and box plots summarise; stemplots retain values.',
    }],
    qs: [
      {
        stem: 'A histogram differs from a bar chart in that it',
        opts: [['Displays quantitative data in adjacent intervals', 'Correct.'], ['Displays categorical data', 'That is a bar chart.'], ['Must have gaps between bars', 'Bar charts have gaps.'], ['Shows each individual value', 'No.']],
        sol: 'Histograms bin a quantitative variable; bars touch.',
        concept: 'Histogram vs bar chart',
      },
    ],
  },
  {
    id: 'stats-u1-1-6',
    title: 'Describing a Distribution',
    core: r`Describe a quantitative distribution with **SOCS**, always in context:
- **Shape**: symmetric, skewed right (long tail to the right), skewed left; unimodal/bimodal.
- **Outliers**: values far from the rest.
- **Centre**: median or mean.
- **Spread**: range, IQR or SD.

Comparing distributions needs explicit comparison words ("greater than", "about the same as").`,
    checks: [{
      p: 'Incomes in a town: most are moderate, a few very high. Shape?',
      hint: 'Where is the long tail?',
      choices: ['Skewed right', 'Skewed left', 'Symmetric', 'Uniform'],
      correct: 0,
      why: 'The tail stretches toward the high values.',
    }],
    qs: [
      {
        stem: 'A distribution has a long tail to the left. It is',
        opts: [['Skewed left', 'Correct: skew is named after the tail.'], ['Skewed right', 'Named after the tail, not the peak.'], ['Symmetric', 'No.'], ['Bimodal', 'Unrelated.']],
        sol: 'The direction of skew is the direction of the tail.',
        concept: 'Skewness',
      },
    ],
  },
  {
    id: 'stats-u1-1-7',
    title: 'Summary Statistics',
    core: r`**Centre**: mean $\bar x=\frac{\sum x_i}{n}$ (sensitive to outliers) or median (middle value; resistant).
**Spread**: range; **IQR** $=Q_3-Q_1$ (resistant); **standard deviation**
$$s_x=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}},$$
roughly the typical distance of values from the mean.

**Outlier rule** (1.5 × IQR): below $Q_1-1.5\,\text{IQR}$ or above $Q_3+1.5\,\text{IQR}$.

Skewed data → report median and IQR. Symmetric data → mean and SD.`,
    checks: [{ p: 'Q1 = 20, Q3 = 30. Upper outlier fence?', hint: 'Q3 + 1.5·IQR', num: 45, tol: 0, why: '30 + 1.5·10 = 45.' }],
    qs: [
      {
        stem: 'Data: 2, 4, 4, 5, 6, 30. Which is larger, and why?',
        opts: [['Mean, because 30 pulls it up', 'Correct: mean ≈ 8.5, median 4.5.'], ['Median, because it is resistant', 'Resistant does not mean larger.'], ['They are equal', 'No.'], ['Median, because data are skewed left', 'Skewed right.']],
        sol: 'Mean 51/6 = 8.5; median (4 + 5)/2 = 4.5.',
        concept: 'Mean vs median with skew',
      },
      {
        stem: 'Standard deviation of 4, 6, 8 (sample)?',
        skill: 'application',
        num: 2,
        tol: 0.001,
        sol: 'Mean 6; deviations −2, 0, 2; sum of squares 8; 8/(3 − 1) = 4; √4 = 2.',
        concept: 'Computing SD',
      },
    ],
  },
  {
    id: 'stats-u1-1-8',
    title: 'Box Plots and Five-Number Summaries',
    core: r`The **five-number summary**: min, $Q_1$, median, $Q_3$, max. A **box plot** draws a box from $Q_1$ to $Q_3$ with a line at the median, and whiskers to the most extreme non-outliers; outliers are plotted individually.

Box plots show centre, spread and skew quickly, and are good for comparing groups, but hide features such as gaps and bimodality.`,
    checks: [{ p: 'Five-number summary: 3, 10, 14, 17, 40. What is the IQR?', hint: 'Q3 − Q1', num: 7, tol: 0, why: '17 − 10 = 7.' }],
    qs: [
      {
        stem: 'Using the five-number summary 3, 10, 14, 17, 40, is 40 an outlier?',
        opts: [['Yes: above 17 + 1.5·7 = 27.5', 'Correct.'], ['No: it is the maximum', 'Maximums can be outliers.'], ['No: 40 < 2·17', 'Wrong rule.'], ['Cannot tell', 'The rule can be applied.']],
        sol: 'Upper fence 27.5; 40 exceeds it.',
        concept: '1.5 × IQR rule',
      },
    ],
  },
  {
    id: 'stats-u1-1-9',
    title: 'Comparing Distributions',
    core: r`To compare two or more groups, use parallel box plots, back-to-back stemplots, or dotplots on a common scale. Compare **all four** of shape, outliers, centre and spread, with comparative language and numbers, in context:

"The median commute for Group A (22 min) is greater than for Group B (15 min), and A is more variable (IQR 12 vs 6 min). Both are skewed right; A has a high outlier at 70 min."`,
    checks: [{
      p: 'Which phrase is a proper comparison?',
      hint: 'Comparative language.',
      choices: ['The median for A (30) is greater than for B (24)', 'A has a median of 30 and B has a median of 24', 'A is good, B is bad', 'Both have medians'],
      correct: 0,
      why: 'Listing values is not comparing.',
    }],
    qs: [
      {
        stem: 'Two box plots on the same scale: A has a longer box than B. This means',
        opts: [['A has a larger IQR', 'Correct.'], ['A has more data values', 'Box length is spread, not count.'], ['A has a larger median', 'Box length says nothing about the median.'], ['A has more outliers', 'No.']],
        sol: 'Box length = Q3 − Q1.',
        concept: 'Comparing spread',
      },
    ],
  },
  {
    id: 'stats-u1-normal',
    title: 'The Normal Distribution',
    core: r`A **normal distribution** is symmetric, unimodal and bell-shaped, described by mean $\mu$ and SD $\sigma$: $N(\mu,\sigma)$.

**Empirical rule** (68–95–99.7): about 68% of values lie within $1\sigma$ of $\mu$, 95% within $2\sigma$, 99.7% within $3\sigma$.

A **z-score** measures how many SDs a value is from the mean:
$$z=\frac{x-\mu}{\sigma}.$$
Use a table or calculator (normalcdf / invNorm) for exact proportions. Always draw and label a curve.`,
    checks: [{ p: 'Heights are N(170, 8) cm. What percentage are between 154 and 186 cm?', hint: 'Within 2σ.', num: 95, tol: 0.5, why: '±2σ → about 95%.' }],
    qs: [
      {
        stem: 'Test scores are N(70, 10). What is the z-score of 85?',
        skill: 'application',
        num: 1.5,
        tol: 0.001,
        sol: '(85 − 70)/10 = 1.5.',
        concept: 'z-score',
      },
      {
        stem: 'For N(70, 10), what proportion score above 85 (3 d.p.)?',
        skill: 'application',
        num: 0.067,
        tol: 0.002,
        sol: 'P(Z > 1.5) ≈ 0.0668.',
        concept: 'Normal probabilities',
      },
    ],
  },

  /* ---------------- Unit 2: Two-variable data ---------------- */
  {
    id: 'stats-u2-2-1',
    title: 'Are Variables Related?',
    core: r`Two variables are **associated** if knowing one helps predict the other. Association does not mean causation: a **lurking (confounding) variable** may drive both (ice-cream sales and drownings both rise in summer).

The **explanatory** variable explains or predicts; the **response** variable measures the outcome.`,
    checks: [{
      p: 'Studying whether hours of revision predict exam score, the explanatory variable is',
      hint: 'Which explains which?',
      choices: ['Hours of revision', 'Exam score', 'Both', 'Neither'],
      correct: 0,
      why: 'Revision is used to predict the score.',
    }],
    qs: [
      {
        stem: 'Towns with more firefighters have more fire damage. The best explanation is',
        opts: [['Bigger fires bring more firefighters (a common cause)', 'Correct: fire size confounds.'], ['Firefighters cause damage', 'Association ≠ causation.'], ['A coincidence', 'There is a clear lurking variable.'], ['Measurement error', 'No.']],
        sol: 'Fire size drives both variables.',
        concept: 'Confounding',
      },
    ],
  },
  {
    id: 'stats-u2-2-2',
    title: 'Two Categorical Variables',
    core: r`A **two-way table** shows counts for combinations of two categorical variables. Graph with **side-by-side** bar charts, **segmented** bar charts or **mosaic** plots, using conditional percentages so groups of different sizes can be compared.`,
    checks: [{
      p: 'Best graph to compare the proportion of each grade choosing each lunch option?',
      hint: 'Proportions within each grade.',
      choices: ['Segmented bar chart of conditional percentages', 'Pie chart of all students', 'Histogram', 'Scatterplot'],
      correct: 0,
      why: 'Each bar shows the distribution within one grade.',
    }],
    qs: [
      {
        stem: 'A mosaic plot differs from a segmented bar chart because',
        opts: [['Bar widths show the relative size of each group', 'Correct.'], ['It shows quantitative data', 'Both are categorical.'], ['It uses counts not percentages', 'No.'], ['It has no colours', 'No.']],
        sol: 'In a mosaic plot, column widths are proportional to group sizes.',
        concept: 'Graphs for two-way tables',
      },
    ],
  },
  {
    id: 'stats-u2-2-3',
    title: 'Statistics for Two Categorical Variables',
    core: r`- **Marginal** relative frequency: a row or column total ÷ grand total.
- **Joint**: a cell ÷ grand total.
- **Conditional**: a cell ÷ its row (or column) total. E.g. "Of the students who walk, what proportion are seniors?"

The variables are **associated** if the conditional distributions differ across groups.`,
    checks: [{ p: '60 students: 25 seniors, of whom 10 walk. Conditional proportion of seniors who walk?', hint: '10/25', num: 0.4, tol: 0.001, why: '10/25 = 0.4.' }],
    qs: [
      {
        stem: 'Of 200 people, 80 are smokers. Of smokers, 20 have condition X; of non-smokers, 12 do. P(X | smoker) − P(X | non-smoker)?',
        skill: 'application',
        num: 0.15,
        tol: 0.001,
        sol: '20/80 = 0.25; 12/120 = 0.10; difference 0.15.',
        concept: 'Comparing conditional proportions',
      },
    ],
  },
  {
    id: 'stats-u2-2-4',
    title: 'Scatterplots',
    core: r`A **scatterplot** shows two quantitative variables (explanatory on $x$). Describe with **DUFS** in context:
- **Direction**: positive or negative;
- **Unusual** features: outliers, clusters;
- **Form**: linear or curved;
- **Strength**: how closely the points follow the form.`,
    checks: [{
      p: 'As car age increases, price falls steadily, with points tightly along a line. Description?',
      hint: 'Direction, form, strength.',
      choices: ['Strong, negative, linear', 'Weak, positive, curved', 'Strong, positive, linear', 'No association'],
      correct: 0,
      why: 'Price decreases (negative), along a line, tightly (strong).',
    }],
    qs: [
      {
        stem: 'Which feature is NOT part of describing a scatterplot?',
        opts: [['The mean of the y-variable', 'Correct: not part of DUFS.'], ['Direction', 'Part.'], ['Form', 'Part.'], ['Strength', 'Part.']],
        sol: 'Direction, unusual features, form, strength.',
        concept: 'Describing scatterplots',
      },
    ],
  },
  {
    id: 'stats-u2-2-5',
    title: 'Correlation',
    core: r`The **correlation** $r$ measures the direction and strength of a **linear** relationship: $-1\le r\le1$.

- $r$ has no units and does not change if you rescale or swap $x$ and $y$.
- $r$ is **not resistant**: outliers can change it a lot.
- $r$ near 0 means no *linear* association; there may still be a strong curved one.
- Correlation is not causation.`,
    checks: [{
      p: 'Heights are converted from cm to inches. The correlation with weight',
      hint: 'Is r affected by units?',
      choices: ['Stays the same', 'Increases', 'Decreases', 'Becomes 0'],
      correct: 0,
      why: 'r is unit-free and unaffected by linear rescaling (with positive factor).',
    }],
    qs: [
      {
        stem: 'A scatterplot shows a perfect U-shaped curve. Its correlation is close to',
        opts: [['0', 'Correct: no linear trend, though strongly related.'], ['1', 'Not linear.'], ['−1', 'Not linear.'], ['0.5', 'No.']],
        sol: 'r measures linear association only.',
        concept: 'Correlation only measures linear association',
      },
    ],
  },
  {
    id: 'stats-u2-2-6',
    title: 'Linear Regression Models',
    core: r`A regression line $\hat y=a+bx$ predicts the response. $\hat y$ ("y-hat") is a **predicted** value.

- **Slope $b$**: the predicted change in $y$ for each one-unit increase in $x$.
- **Intercept $a$**: the predicted $y$ when $x=0$ (may be meaningless in context).

**Extrapolation**, predicting outside the range of observed $x$, is unreliable.`,
    checks: [{ p: r`$\hat y=12+3.5x$. Predict $y$ when $x=4$.`, hint: 'Substitute.', num: 26, tol: 0, why: '12 + 14 = 26.' }],
    qs: [
      {
        stem: 'Predicted price = 25 000 − 1800(age in years). Interpret the slope.',
        opts: [['Each additional year of age is associated with a predicted price $1800 lower', 'Correct.'], ['Cars lose $1800 each year exactly', 'Predicted, not exact.'], ['A new car costs $1800', 'That is not the slope.'], ['Price decreases by 25 000', 'That is the intercept.']],
        sol: 'Slope = predicted change in y per unit increase in x.',
        concept: 'Interpreting slope',
      },
    ],
  },
  {
    id: 'stats-u2-2-7',
    title: 'Residuals',
    core: r`A **residual** is actual minus predicted:
$$\text{residual}=y-\hat y.$$
Positive residual: the point lies above the line (model underpredicted). A **residual plot** (residuals vs $x$) checks the model: random scatter around 0 means a linear model is appropriate; a curved pattern means it is not.`,
    checks: [{ p: r`$\hat y=10+2x$. A point is $(5,23)$. Residual?`, hint: 'ŷ = 20.', num: 3, tol: 0, why: '23 − 20 = 3.' }],
    qs: [
      {
        stem: 'A residual plot shows a clear U-shape. Conclusion?',
        opts: [['A linear model is not appropriate', 'Correct.'], ['The linear model is excellent', 'Patterns indicate a poor fit.'], ['r = 0', 'Not necessarily.'], ['There are outliers', 'A pattern is not the same as outliers.']],
        sol: 'Curved residual patterns mean the form is not linear.',
        concept: 'Residual plots',
      },
    ],
  },
  {
    id: 'stats-u2-2-8',
    title: 'Least Squares Regression',
    core: r`The **least-squares regression line** minimises the sum of squared residuals. Its slope and intercept:
$$b=r\frac{s_y}{s_x},\qquad a=\bar y-b\bar x,$$
so the line always passes through $(\bar x,\bar y)$.

**$r^2$** (coefficient of determination): the proportion of variation in $y$ explained by the linear model with $x$. **$s$**: the typical size of a residual.

Points with extreme $x$ have high **leverage**; an **influential** point changes the line substantially when removed.`,
    checks: [{ p: 'r = 0.8, sₓ = 2, s_y = 5. Slope of the LSRL?', hint: 'r·s_y/sₓ', num: 2, tol: 0, why: '0.8·5/2 = 2.' }],
    qs: [
      {
        stem: 'r² = 0.64 for predicting weight from height. Interpret.',
        opts: [['64% of the variation in weight is explained by the linear relationship with height', 'Correct.'], ['64% of predictions are correct', 'No.'], ['The correlation is 0.64', 'r = ±0.8.'], ['Height causes 64% of weight', 'No causation.']],
        sol: 'r² is the proportion of variation in y explained by the model.',
        concept: 'Interpreting r²',
      },
    ],
  },
  {
    id: 'stats-u2-2-9',
    title: 'Departures from Linearity',
    core: r`If a residual plot shows curvature, **transform** the data to straighten it, then fit a line to the transformed data:
- exponential growth: plot $\ln y$ vs $x$;
- power relationships: plot $\ln y$ vs $\ln x$.

Choose the model whose residual plot shows no pattern and whose $r^2$ is higher. Back-transform to make predictions.`,
    checks: [{
      p: 'Bacteria counts double every hour. Which transformation linearises count vs time?',
      hint: 'Exponential.',
      choices: ['ln(count) vs time', 'count vs ln(time)', 'ln(count) vs ln(time)', 'count² vs time'],
      correct: 0,
      why: 'y = ab^x ⟹ ln y = ln a + x ln b, linear in x.',
    }],
    qs: [
      {
        stem: r`After transformation, $\widehat{\ln y}=1.2+0.3x$. Predict $y$ at $x=2$ (2 d.p.).`,
        skill: 'application',
        num: 6.05,
        tol: 0.02,
        sol: 'ln ŷ = 1.8 ⟹ ŷ = e^{1.8} ≈ 6.05.',
        concept: 'Back-transforming predictions',
      },
    ],
  },

  /* ---------------- Unit 3: Collecting data ---------------- */
  {
    id: 'stats-u3-3-1',
    title: 'Do the Data Tell the Truth?',
    core: r`How data are collected determines what conclusions are allowed. Random **sampling** allows generalising to the population. Random **assignment** of treatments allows cause-and-effect conclusions. Without them, results may reflect bias rather than truth.`,
    checks: [{
      p: 'A study randomly assigns volunteers to a diet. What conclusion does this design allow?',
      hint: 'Random assignment, not random sampling.',
      choices: ['Cause-and-effect for these volunteers', 'Generalise to all people', 'Both', 'Neither'],
      correct: 0,
      why: 'Volunteers were not randomly sampled, so generalisation is limited.',
    }],
    qs: [
      {
        stem: 'Which allows generalising results to a population?',
        opts: [['Random sampling', 'Correct.'], ['Random assignment', 'That allows causal conclusions.'], ['Large sample size alone', 'A large biased sample is still biased.'], ['Using volunteers', 'Volunteers are self-selected.']],
        sol: 'Random selection from the population.',
        concept: 'Scope of inference',
      },
    ],
  },
  {
    id: 'stats-u3-3-2',
    title: 'Planning a Study',
    core: r`- **Population**: everyone of interest. **Sample**: those actually measured. **Census**: the whole population.
- **Observational study**: observe without intervening. Shows association only.
- **Experiment**: deliberately impose treatments. Can show causation.

Generalise only to the population that was sampled.`,
    checks: [{
      p: 'Researchers record the diets of 2000 adults and track heart disease. This is',
      hint: 'Were treatments imposed?',
      choices: ['An observational study', 'An experiment', 'A census', 'A simulation'],
      correct: 0,
      why: 'Nothing was imposed.',
    }],
    qs: [
      {
        stem: 'Why can\'t an observational study prove that coffee prevents headaches?',
        opts: [['Confounding variables may explain the association', 'Correct.'], ['The sample is always too small', 'Size is not the issue.'], ['Coffee cannot be measured', 'No.'], ['Observational studies never find associations', 'They do.']],
        sol: 'Without random assignment, other differences between groups can explain results.',
        concept: 'Observational vs experimental',
      },
    ],
  },
  {
    id: 'stats-u3-3-3',
    title: 'Random Sampling',
    core: r`- **SRS** (simple random sample): every group of $n$ is equally likely.
- **Stratified**: divide into similar groups (strata), take an SRS from each. Reduces variability when strata differ on the response.
- **Cluster**: divide into groups that each resemble the population, randomly choose whole clusters. Cheaper.
- **Systematic**: random start, then every $k$th individual.

Describe how to choose: label individuals, use a random number generator, ignore repeats.`,
    connect: ['Try the bead-sampling bench: scooping from the top versus a random draw.', ['stats-u3-3-4']],
    checks: [{
      p: 'Choosing 5 students at random from each grade is',
      hint: 'Each grade is a group of similar students.',
      choices: ['Stratified random sampling', 'Cluster sampling', 'SRS', 'Convenience sampling'],
      correct: 0,
      why: 'Grades are strata; an SRS is taken within each.',
    }],
    qs: [
      {
        stem: 'A school randomly picks 4 classrooms and surveys every student in them. This is',
        opts: [['Cluster sampling', 'Correct.'], ['Stratified sampling', 'Not every classroom is sampled.'], ['SRS', 'Not every group of n is equally likely.'], ['Systematic', 'No.']],
        sol: 'Whole groups (clusters) are randomly selected.',
        concept: 'Sampling methods',
      },
    ],
  },
  {
    id: 'stats-u3-3-4',
    title: 'Problems with Sampling',
    core: r`**Bias** is a systematic tendency to over- or underestimate. Sources:
- **Undercoverage**: part of the population cannot be chosen.
- **Voluntary response**: people choose themselves; strong opinions over-represented.
- **Convenience**: easy-to-reach individuals.
- **Nonresponse**: chosen individuals don't answer.
- **Response bias**: wording, interviewer effects, lying.

A larger sample does **not** fix bias; it only reduces random variability.`,
    checks: [{
      p: 'A radio station asks listeners to phone in opinions. The main bias is',
      hint: 'Who chooses to respond?',
      choices: ['Voluntary response', 'Undercoverage', 'Nonresponse', 'Response bias'],
      correct: 0,
      why: 'Listeners self-select.',
    }],
    qs: [
      {
        stem: 'Increasing a biased sample from 500 to 5000 will',
        opts: [['Not reduce the bias', 'Correct.'], ['Remove the bias', 'Bias is systematic.'], ['Increase the bias', 'No.'], ['Make the sample random', 'No.']],
        sol: 'Sample size reduces variability, not bias.',
        concept: 'Bias vs variability',
      },
    ],
  },
  {
    id: 'stats-u3-3-5',
    title: 'Experimental Design',
    core: r`Vocabulary: **experimental units** (subjects if human), **factors** (explanatory variables), **levels**, **treatments** (combinations of levels), **response**.

Principles:
1. **Comparison** of two or more treatments (often including a control).
2. **Random assignment** of treatments to units, to balance confounding variables.
3. **Replication**: enough units in each group.
4. **Control** of other variables.

**Placebo**: a fake treatment. **Blinding**: subjects (single) or also evaluators (double) don't know who gets what.`,
    checks: [{ p: 'Factors: fertiliser (3 types) and watering (2 levels). How many treatments?', hint: '3 × 2', num: 6, tol: 0, why: 'All combinations.' }],
    qs: [
      {
        stem: 'The purpose of random assignment is to',
        opts: [['Create roughly equivalent groups so confounding variables are balanced', 'Correct.'], ['Allow generalisation to a population', 'That is random sampling.'], ['Increase sample size', 'No.'], ['Eliminate the placebo effect', 'Blinding/placebo controls do that.']],
        sol: 'Random assignment makes treatment groups comparable.',
        concept: 'Random assignment',
      },
    ],
  },
  {
    id: 'stats-u3-3-6',
    title: 'Selecting an Experimental Design',
    core: r`- **Completely randomised**: assign all units to treatments at random.
- **Randomised block**: first group units by a variable expected to affect the response (blocks), then randomise within each block. Reduces variability.
- **Matched pairs**: a block of size 2 (similar pairs, or each subject gets both treatments in random order).

"Block what you can; randomise what you cannot."`,
    checks: [{
      p: 'Each subject tries both shoe types in random order. Design?',
      hint: 'Each person is their own pair.',
      choices: ['Matched pairs', 'Completely randomised', 'Stratified sample', 'Observational'],
      correct: 0,
      why: 'Each subject gets both treatments.',
    }],
    qs: [
      {
        stem: 'Why block by gender in a drug trial?',
        opts: [['If gender affects the response, blocking reduces unexplained variability', 'Correct.'], ['To generalise to both genders', 'Sampling does that.'], ['To remove the need for randomisation', 'Randomise within blocks.'], ['Because the law requires it', 'No.']],
        sol: 'Blocks control a known source of variability.',
        concept: 'Blocking',
      },
    ],
  },
  {
    id: 'stats-u3-3-7',
    title: 'Inference and Experiments',
    core: r`A difference between treatment groups is **statistically significant** if it is larger than would plausibly happen by the chance of random assignment alone. If so, and the experiment was well designed, we can conclude the treatment *caused* the difference, but only for units like those in the experiment unless they were randomly selected.`,
    checks: [{
      p: 'A well-designed experiment on volunteer students finds a significant effect. We can conclude',
      hint: 'Causation yes; generalisation?',
      choices: ['The treatment caused the effect for students like these', 'The treatment works for everyone', 'Nothing', 'Only association'],
      correct: 0,
      why: 'Random assignment ⟹ causation; volunteers limit generalisation.',
    }],
    qs: [
      {
        stem: 'Statistically significant means',
        opts: [['Unlikely to occur by chance alone', 'Correct.'], ['Large and important', 'Not necessarily.'], ['Proven true', 'No.'], ['Caused by bias', 'No.']],
        sol: 'The observed difference is too large to be explained by random variation.',
        concept: 'Statistical significance',
      },
    ],
  },

  /* ---------------- Unit 4: Probability ---------------- */
  {
    id: 'stats-u4-prob-4-1',
    title: 'Random and Non-Random Patterns',
    core: r`Random processes are unpredictable in the short run but have regular long-run patterns. The **law of large numbers**: as the number of trials grows, the relative frequency of an outcome approaches its true probability.

There is no "law of averages" in the short run: after five heads, the next toss is still 50/50.`,
    checks: [{
      p: 'A fair coin has landed heads 6 times in a row. P(heads next)?',
      hint: 'Independent tosses.',
      choices: ['0.5', 'Less than 0.5', 'More than 0.5', '1/64'],
      correct: 0,
      why: 'Coins have no memory.',
    }],
    qs: [
      {
        stem: 'The law of large numbers says',
        opts: [['Long-run relative frequency approaches the true probability', 'Correct.'], ['Short-run outcomes balance out', 'Gambler\'s fallacy.'], ['Large samples are always unbiased', 'No.'], ['Every outcome eventually occurs equally often in counts', 'Relative, not absolute.']],
        sol: 'Proportions stabilise in the long run.',
        concept: 'Law of large numbers',
      },
    ],
  },
  {
    id: 'stats-u4-prob-4-2',
    title: 'Estimating Probabilities by Simulation',
    core: r`A **simulation** imitates a random process to estimate probabilities:
1. State the question.
2. Describe how to use a random device (random digits, a calculator) to imitate one trial, including what each outcome represents.
3. Perform many trials.
4. Estimate the probability as the proportion of trials with the outcome.
5. Conclude in context.`,
    checks: [{ p: 'In 200 simulated trials, the event happened 34 times. Estimated probability?', hint: '34/200', num: 0.17, tol: 0.001, why: '0.17.' }],
    qs: [
      {
        stem: 'To simulate a 30% free-throw shooter with random digits 0–9, a good assignment is',
        opts: [['0–2 = make, 3–9 = miss', 'Correct: 3 of 10 digits.'], ['0–3 = make, 4–9 = miss', 'That is 40%.'], ['0–2 = make, 3–9 = miss, skipping repeated digits', 'Do not skip repeats: shots are independent.'], ['0 = make', '10%.']],
        sol: 'Three of the ten digits represent a make.',
        concept: 'Designing a simulation',
      },
    ],
  },
  {
    id: 'stats-u4-prob-4-3',
    title: 'Introduction to Probability',
    core: r`The **sample space** $S$ lists all outcomes. For equally likely outcomes, $P(A)=\frac{\text{outcomes in }A}{\text{outcomes in }S}$.

Rules: $0\le P(A)\le1$; $P(S)=1$; **complement** $P(A^c)=1-P(A)$. "At least one" problems are usually easiest via the complement.`,
    checks: [{ p: 'Roll two dice. P(sum = 7)? (3 d.p.)', hint: '6 of 36 outcomes.', num: 0.167, tol: 0.002, why: '6/36 = 1/6.' }],
    qs: [
      {
        stem: 'P(at least one six in 4 rolls of a die) (3 d.p.)?',
        skill: 'application',
        num: 0.518,
        tol: 0.002,
        sol: '1 − (5/6)⁴ ≈ 0.518.',
        concept: 'Complement rule',
      },
    ],
  },
  {
    id: 'stats-u4-prob-4-4',
    title: 'Mutually Exclusive Events',
    core: r`Events are **mutually exclusive** (disjoint) if they cannot happen together: $P(A\cap B)=0$. Then $P(A\cup B)=P(A)+P(B)$.

Disjoint is not the same as independent. Disjoint events with positive probabilities are always *dependent*: if one happens, the other cannot.`,
    checks: [{
      p: 'Drawing one card: "heart" and "club" are',
      hint: 'Can a card be both?',
      choices: ['Mutually exclusive', 'Independent', 'Both', 'Neither'],
      correct: 0,
      why: 'One card cannot be both suits.',
    }],
    qs: [
      {
        stem: 'If A and B are mutually exclusive with P(A) = 0.3, P(B) = 0.4, then P(A or B) =',
        skill: 'application',
        num: 0.7,
        tol: 0.001,
        sol: '0.3 + 0.4 = 0.7.',
        concept: 'Addition rule for disjoint events',
      },
    ],
  },
  {
    id: 'stats-u4-prob-4-5',
    title: 'Conditional Probability',
    core: r`The probability of $A$ given that $B$ has occurred:
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$
Rearranged: the **general multiplication rule** $P(A\cap B)=P(B)\,P(A\mid B)$. Tree diagrams organise multi-stage problems: multiply along branches, add across branches.

$P(A\mid B)$ is usually not equal to $P(B\mid A)$.`,
    checks: [{ p: 'P(A ∩ B) = 0.12 and P(B) = 0.4. P(A | B)?', hint: '0.12/0.4', num: 0.3, tol: 0.001, why: '0.3.' }],
    qs: [
      {
        stem: '1% have a disease. A test is positive for 95% of those with it and 5% of those without. P(disease | positive) (3 d.p.)?',
        skill: 'transfer',
        num: 0.161,
        tol: 0.002,
        sol: 'P(+) = 0.0095 + 0.0495 = 0.059. P(D | +) = 0.0095/0.059 ≈ 0.161.',
        concept: 'Conditional probability with a tree',
        mis: 'Confusing P(+ | D) = 0.95 with P(D | +).',
      },
    ],
  },
  {
    id: 'stats-u4-prob-4-6',
    title: 'Independent Events and Unions',
    core: r`$A$ and $B$ are **independent** if knowing one occurred does not change the probability of the other: $P(A\mid B)=P(A)$. Then $P(A\cap B)=P(A)P(B)$.

**General addition rule** (any events):
$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$`,
    checks: [{ p: 'P(A) = 0.5, P(B) = 0.4, independent. P(A or B)?', hint: '0.5 + 0.4 − 0.2', num: 0.7, tol: 0.001, why: 'P(A ∩ B) = 0.2.' }],
    qs: [
      {
        stem: 'P(A) = 0.6, P(B) = 0.5, P(A ∩ B) = 0.3. Are A and B independent?',
        opts: [['Yes: 0.6 × 0.5 = 0.3', 'Correct.'], ['No: they overlap', 'Overlap does not imply dependence.'], ['No: P(A) ≠ P(B)', 'Irrelevant.'], ['Cannot tell', 'You can check.']],
        sol: 'P(A)P(B) = P(A ∩ B), so independent.',
        concept: 'Checking independence',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-7',
    title: 'Random Variables and Probability Distributions',
    core: r`A **random variable** assigns a number to each outcome of a random process. A **discrete** random variable has a countable list of values; its **probability distribution** lists each value with its probability. Probabilities must be between 0 and 1 and sum to 1.

**Continuous** random variables (e.g. normal) give probabilities as areas under a density curve; $P(X=x)=0$ for any single value.`,
    checks: [{ p: 'X takes 0, 1, 2 with P = 0.2, 0.5, k. Find k.', hint: 'Sum to 1.', num: 0.3, tol: 0.001, why: '1 − 0.7.' }],
    qs: [
      {
        stem: 'X: values 1, 2, 3 with probabilities 0.3, 0.5, 0.2. P(X ≥ 2)?',
        skill: 'application',
        num: 0.7,
        tol: 0.001,
        sol: '0.5 + 0.2.',
        concept: 'Discrete distributions',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-8',
    title: 'Mean and Standard Deviation of Random Variables',
    core: r`For a discrete random variable:
$$\mu_X=E(X)=\sum x_i p_i,\qquad \sigma_X=\sqrt{\sum(x_i-\mu_X)^2p_i}.$$
The **expected value** is the long-run average over many repetitions, not necessarily a possible value.`,
    checks: [{ p: 'X: 0, 10 with probabilities 0.7, 0.3. E(X)?', hint: 'Σxp', num: 3, tol: 0, why: '0 + 3 = 3.' }],
    qs: [
      {
        stem: 'A game costs $2. You win $10 with probability 0.15, else nothing. Expected net gain per game?',
        skill: 'application',
        num: -0.5,
        tol: 0.001,
        unit: '$',
        sol: 'Net: 8 w.p. 0.15, −2 w.p. 0.85. E = 1.2 − 1.7 = −0.50.',
        concept: 'Expected value',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-9',
    title: 'Combining Random Variables',
    core: r`Linear transformation $Y=a+bX$: $\mu_Y=a+b\mu_X$, $\sigma_Y=|b|\sigma_X$ (adding a constant does not change spread).

Sums and differences: $\mu_{X\pm Y}=\mu_X\pm\mu_Y$ always. If $X$ and $Y$ are **independent**,
$$\sigma^2_{X\pm Y}=\sigma_X^2+\sigma_Y^2.$$
Variances add **even for differences**; standard deviations do not add.`,
    pitfall: ['σ(X − Y) = σX − σY', 'Variances add for both sums and differences of independent variables: σ = √(σX² + σY²).'],
    checks: [{ p: 'Independent X (σ = 3) and Y (σ = 4). σ of X − Y?', hint: '√(9 + 16)', num: 5, tol: 0, why: '5.' }],
    qs: [
      {
        stem: 'Temperature X in °C has mean 20, SD 5. F = 32 + 1.8X. SD of F?',
        skill: 'application',
        num: 9,
        tol: 0,
        sol: '|1.8|·5 = 9 °F. The +32 does not affect spread.',
        concept: 'Linear transformations',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-10',
    title: 'The Binomial Distribution',
    core: r`A **binomial** setting (BINS): **B**inary outcomes (success/failure), **I**ndependent trials, fixed **N**umber $n$, same **S**uccess probability $p$. $X$ = number of successes:
$$P(X=k)=\binom nk p^k(1-p)^{n-k}.$$
Calculator: binompdf (exactly $k$), binomcdf (at most $k$). When sampling without replacement, treat as independent if $n\le10\%$ of the population.`,
    checks: [{ p: 'n = 5, p = 0.5. P(X = 2)? (4 d.p.)', hint: 'C(5,2)/32', num: 0.3125, tol: 0.0005, why: '10/32.' }],
    qs: [
      {
        stem: 'Which is NOT binomial?',
        opts: [['Rolling a die until a six appears; X = number of rolls', 'Correct: no fixed n (geometric).'], ['Number of heads in 10 tosses', 'Binomial.'], ['Number of defective items in 20 from a large batch with 3% defective', 'Binomial (10% condition).'], ['Number of correct guesses on 15 four-option MCQs', 'Binomial.']],
        sol: 'No fixed number of trials.',
        concept: 'BINS conditions',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-11',
    title: 'Parameters of a Binomial Distribution',
    core: r`For $X\sim B(n,p)$:
$$\mu_X=np,\qquad\sigma_X=\sqrt{np(1-p)}.$$
The shape is skewed right for small $p$, skewed left for large $p$, and approximately normal when $np\ge10$ and $n(1-p)\ge10$.`,
    checks: [{ p: 'n = 100, p = 0.2. SD of X?', hint: '√(100·0.2·0.8)', num: 4, tol: 0, why: '√16 = 4.' }],
    qs: [
      {
        stem: 'A 70% free-throw shooter takes 20 shots. Expected makes?',
        skill: 'application',
        num: 14,
        tol: 0,
        sol: 'np = 14.',
        concept: 'Binomial mean',
      },
    ],
  },
  {
    id: 'stats-u4-rv-4-12',
    title: 'The Geometric Distribution',
    core: r`In a geometric setting (independent trials, same $p$), $X$ = the trial on which the **first success** occurs:
$$P(X=k)=(1-p)^{k-1}p,\qquad \mu_X=\frac1p,\qquad\sigma_X=\frac{\sqrt{1-p}}{p}.$$
$P(X>k)=(1-p)^k$: the first $k$ trials are all failures. The distribution is always skewed right.`,
    checks: [{ p: 'p = 0.25. Expected number of trials to the first success?', hint: '1/p', num: 4, tol: 0, why: '4.' }],
    qs: [
      {
        stem: 'p = 0.2. P(first success on the 3rd trial) (3 d.p.)?',
        skill: 'application',
        num: 0.128,
        tol: 0.001,
        sol: '0.8²·0.2 = 0.128.',
        concept: 'Geometric probability',
      },
    ],
  },
];
