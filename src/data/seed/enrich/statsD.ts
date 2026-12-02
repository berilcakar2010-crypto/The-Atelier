import type { Enrichment } from './kit';

const r = String.raw;

/** AP Statistics: Unit 8 (chi-square) and Unit 9 (inference for slopes). */
export const statsEnrichD: Record<string, Enrichment> = {
  'stats-u8-8-1': {
    terms: [['Observed count (O)', 'How many individuals actually fell in a category.'], ['Expected count (E)', 'How many we would expect in that category if the null hypothesis were true.'], ['Chi-square statistic', r`$\chi^2=\sum\frac{(O-E)^2}{E}$: a total measure of how far observed counts are from expected.`]],
    ex: ['A first chi-square', 'A spinner should land on red, blue and green equally. In 60 spins it shows 30, 20 and 10. Compute χ².', r`Each expected count is 20. $\chi^2=\frac{(30-20)^2}{20}+\frac{0^2}{20}+\frac{(10-20)^2}{20}=5+0+5=10$. That is large for 3 categories, so the spinner looks unfair.`],
    pf: ['A big difference O − E always means a big contribution to χ².', r`Each difference is divided by E. A gap of 10 when E = 1000 adds only 0.1, while the same gap when E = 20 adds 5.`],
    x: ['Why square and divide?', 'Squaring stops positive and negative gaps from cancelling out. Dividing by E puts gaps on a relative scale, so the statistic follows a known chi-square distribution when the null hypothesis is true and counts are large enough.'],
    steps: [
      ['One category has O = 25 and E = 20. What does it add to χ²?', r`$(O-E)^2/E$.`, 1.25, '25/20 = 1.25.'],
    ],
    qs: [
      { stem: 'A fair die is rolled 60 times. What is the expected count for each face?', skill: 'application', num: 10, tol: 0.01, sol: '60 × 1/6 = 10.', concept: 'Expected counts' },
      { stem: 'Two studies get the same pattern of percentages, but one used 10 times as many people. How does its χ² compare?', skill: 'transfer', opts: [['It is 10 times larger, so the evidence is stronger', 'Correct: every O and E scales by 10, so each (O − E)²/E scales by 10.'], ['It is the same', 'Counts, not percentages, go into χ².'], ['It is smaller', 'Larger samples give more evidence, not less.'], ['It cannot be compared', 'It can.']], sol: 'χ² depends on counts, so with the same proportions it grows in step with the sample size.', concept: 'Why χ²' },
    ],
  },
  'stats-u8-8-2': {
    terms: [['Goodness of fit (GOF)', 'A test of whether one categorical variable follows a claimed distribution.'], ['Expected count', 'n × claimed proportion for each category.'], ['Degrees of freedom', 'Number of categories − 1.'], ['Large Counts condition', 'All expected counts are at least 5.']],
    ex: ['Setting up a GOF test', 'A candy company claims its bags are 30% red, 20% yellow and 50% brown. A random bag sample has 200 candies. State hypotheses, expected counts and df.', 'H₀: the colour proportions are 0.3, 0.2, 0.5. Hₐ: at least one proportion differs. Expected counts are 60, 40 and 100, all at least 5. df = 3 − 1 = 2.'],
    pf: ['Hₐ says that every proportion differs from the claim.', 'Hₐ only says that at least one proportion differs. One wrong category is enough to make the claim false.'],
    x: ['Why df = k − 1', 'Once k − 1 counts are known, the last one is fixed because counts must add to n. Only k − 1 counts are free to vary, which is what "degrees of freedom" counts.'],
    steps: [
      ['Claim: 30% of 200 candies are red. Expected red count?', 'n × p.', 60, '200 × 0.3 = 60.'],
      ['How many degrees of freedom for 4 categories?', 'Categories − 1.', 3, '4 − 1 = 3.'],
    ],
    qs: [
      { stem: '150 students choose among 5 lunch options. H₀ says all are equally popular. Expected count per option?', skill: 'application', num: 30, tol: 0.01, sol: '150 × 1/5 = 30.', concept: 'Expected counts' },
      { stem: 'In a GOF test one expected count is 3.2. What is the best response?', skill: 'transfer', opts: [['Combine that category with a similar one, or collect more data, so every expected count is at least 5', 'Correct.'], ['Carry on: only observed counts must be at least 5', 'The condition is about expected counts.'], ['Round 3.2 up to 5', 'You cannot change expected counts.'], ['Drop that category', 'That changes the question and n.']], sol: 'The Large Counts condition is not met, so the chi-square distribution may be a poor approximation.', concept: 'Conditions for GOF' },
    ],
  },
  'stats-u8-8-3': {
    terms: [['p-value for χ²', r`$P(\chi^2_{df}\ge\text{observed value})$: always a right-tail area.`], ['Component', r`One cell’s $(O-E)^2/E$.`], ['Follow-up', 'After a significant result, the largest components show which categories differ most.']],
    ex: ['Carrying out a GOF test', 'Spinner data (30, 20, 10) with expected counts 20 each give χ² = 10, df = 2. Conclude at α = 0.05.', r`p-value $=P(\chi^2_2\ge10)\approx0.0067$. Since 0.0067 < 0.05, reject H₀. There is convincing evidence the spinner does not land on the colours equally often. Red (too many) and green (too few) contribute most.`],
    pf: ['A large p-value proves the claimed distribution is correct.', 'Failing to reject H₀ only means the data are consistent with the claim. Other distributions could fit just as well.'],
    x: ['A handy fact for df = 2', r`For 2 degrees of freedom the tail area has an exact form: $P(\chi^2_2\ge x)=e^{-x/2}$. For other df use a table or calculator (χ²cdf).`],
    steps: [
      ['χ² = 7.2 with df = 2. p-value? (use e^(−x/2), 4 d.p.)', r`$e^{-3.6}$.`, 0.0273, 'e^(−3.6) ≈ 0.0273.'],
      ['Is that significant at α = 0.05?', 'Compare with 0.05.', ['Yes, reject H₀', 'No, fail to reject H₀'], '0.0273 < 0.05.'],
    ],
    qs: [
      { stem: 'Observed (18, 22, 40), expected (20, 20, 40). Compute χ².', skill: 'application', num: 0.4, tol: 0.001, sol: '4/20 + 4/20 + 0 = 0.4.', concept: 'Chi-square statistic' },
      { stem: 'A GOF test of a genetics ratio rejects H₀. The largest component comes from the "wrinkled yellow" category, where O < E. What is the most useful follow-up statement?', skill: 'transfer', opts: [['Fewer wrinkled yellow offspring than predicted was the main source of the misfit', 'Correct: name the cell and the direction.'], ['Every category disagrees with the ratio', 'Only some need to.'], ['The test is invalid because one cell dominates', 'That is just what follow-up shows.'], ['The ratio is proved wrong for every cross', 'Too broad.']], sol: 'Look at the largest component and compare O with E to describe the departure in context.', concept: 'Components' },
    ],
  },
  'stats-u8-8-4': {
    terms: [['Two-way table', 'Counts for two categorical variables, arranged in rows and columns.'], ['Expected count', r`$E=\frac{\text{row total}\times\text{column total}}{\text{grand total}}$.`], ['df for a two-way table', '(rows − 1)(columns − 1).']],
    ex: ['Finding an expected count', 'In a table of 200 people, 80 are in the "under 30" row and 50 in the "prefers tea" column. Find the expected count for under-30 tea drinkers.', r`$E=\frac{80\times50}{200}=20$. If age and preference were unrelated, 25% of under-30s (like 25% of everyone) would prefer tea: 0.25 × 80 = 20.`],
    pf: ['Expected counts must be whole numbers.', 'They are long-run averages, so 12.6 is a perfectly good expected count. Never round them.'],
    x: ['Where the formula comes from', 'Under independence, P(row and column) = P(row) × P(column) = (row total / n)(column total / n). Multiply by n to get a count: row × column / n.'],
    steps: [
      ['Row total 40, column total 50, grand total 200. Expected count?', 'Row × column / total.', 10, '40 × 50 / 200 = 10.'],
      ['Degrees of freedom for a 3 × 4 table?', '(r − 1)(c − 1).', 6, '2 × 3 = 6.'],
    ],
    qs: [
      { stem: 'Row total 120, column total 90, grand total 300. Expected count?', skill: 'application', num: 36, tol: 0.01, sol: '120 × 90 / 300 = 36.', concept: 'Expected counts in two-way tables' },
      { stem: 'In a 2 × 2 table, three expected counts are known. Why can the fourth be found without the formula?', skill: 'transfer', opts: [['Expected counts keep the same row and column totals as the data', 'Correct: that is also why df = 1.'], ['All expected counts are equal', 'Not in general.'], ['The fourth is always zero', 'No.'], ['It cannot be found', 'It can, by subtraction.']], sol: 'Once one cell is set, the margins fix the rest, so a 2 × 2 table has 1 degree of freedom.', concept: 'Degrees of freedom' },
    ],
  },
  'stats-u8-8-5': {
    terms: [['Test for homogeneity', 'Several independent samples, one categorical variable. H₀: the distribution is the same in every population.'], ['Test for independence', 'One sample, two categorical variables. H₀: no association between the variables.'], ['Conditions', 'Random, 10%, all expected counts at least 5.']],
    ex: ['Which test?', 'Researchers randomly sample 100 students from each of three schools and record each student’s favourite subject. Which chi-square test?', 'Homogeneity: there are three separate samples (one per school) and one categorical variable. H₀: the distribution of favourite subject is the same at all three schools.'],
    pf: ['Independence and homogeneity give different χ² values for the same table.', 'The arithmetic is identical. What differs is how the data were collected and how the hypotheses and conclusion are worded.'],
    x: ['Design decides the test', 'Ask "how many samples were taken?" Several samples with a fixed size each means homogeneity. One sample split two ways after the fact means independence.'],
    steps: [
      ['One random sample of 500 adults is classified by age group and news source. Which test?', 'How many samples?', ['Independence', 'Homogeneity', 'Goodness of fit'], 'One sample, two variables.'],
      ['Degrees of freedom for 4 age groups × 3 news sources?', '(r − 1)(c − 1).', 6, '3 × 2 = 6.'],
    ],
    qs: [
      { stem: 'Degrees of freedom for a table with 5 rows and 2 columns?', skill: 'application', num: 4, tol: 0.01, sol: '(5 − 1)(2 − 1) = 4.', concept: 'Degrees of freedom' },
      { stem: 'A hospital randomly assigns patients to three treatments and records whether each recovers. Which test fits?', skill: 'transfer', opts: [['Homogeneity: three treatment groups compared on one categorical outcome', 'Correct.'], ['Independence: one sample', 'Groups were created by assignment, not cross-classified.'], ['Goodness of fit', 'There is no claimed distribution.'], ['Two-sample t', 'The outcome is categorical.']], sol: 'Separate groups with one categorical response means a test for homogeneity.', concept: 'Independence vs homogeneity' },
    ],
  },
  'stats-u8-8-6': {
    terms: [['Contribution', r`$(O-E)^2/E$ for one cell.`], ['Association', 'Knowing one variable changes the distribution of the other.'], ['Context conclusion', 'Reject or fail to reject H₀, then state what that means for the two variables or populations.']],
    ex: ['Concluding a two-way test', 'A 2 × 3 table gives χ² = 9.21 with df = 2. Conclude at α = 0.05.', r`p-value $=P(\chi^2_2\ge9.21)=e^{-4.605}\approx0.010$. Since 0.010 < 0.05, reject H₀. There is convincing evidence of an association between the two variables. Then name the cells with the largest contributions and the direction of each.`],
    pf: ['A significant χ² test of independence shows that one variable causes the other.', 'Association is not causation. Only a randomised experiment supports a causal conclusion.'],
    x: ['Reading residuals', r`Some software prints standardised residuals $(O-E)/\sqrt E$. Values beyond about ±2 mark the cells driving the result.`],
    steps: [
      ['A cell has O = 30 and E = 24. Its contribution?', r`$(O-E)^2/E$.`, 1.5, '36/24 = 1.5.'],
      ['χ² = 9.21 with df = 2. p-value? (3 d.p.)', r`$e^{-x/2}$ for df 2.`, 0.01, 'e^(−4.605) ≈ 0.010.'],
    ],
    qs: [
      { stem: 'χ² = 6 with df = 2. p-value? (4 d.p.)', skill: 'application', num: 0.0498, tol: 0.0005, sol: 'e^(−3) ≈ 0.0498.', concept: 'Chi-square for a two-way table' },
      { stem: 'A survey (no experiment) finds a significant association between screen time and sleep quality. Which conclusion is justified?', skill: 'transfer', opts: [['The variables are associated in the population; we cannot say screen time causes poor sleep', 'Correct.'], ['Screen time causes poor sleep', 'Observational data.'], ['Nothing, because the test is invalid', 'Nothing suggests that.'], ['Sleep quality causes screen time', 'Also causal.']], sol: 'A random sample allows generalising the association, not claiming cause.', concept: 'Concluding a χ² test' },
    ],
  },
  'stats-u8-8-7': {
    terms: [['Categorical procedures', 'One-proportion z, two-proportion z, χ² GOF, χ² homogeneity, χ² independence.'], ['Key questions', 'How many variables? How many samples or groups? Two outcomes or more?'], ['z and χ²', r`For a 2 × 2 table, χ² for homogeneity equals $z^2$ from the two-sided two-proportion z test.`]],
    ex: ['Choosing a procedure', 'A town wants to know whether the proportion of residents who recycle differs between two neighbourhoods. Separate random samples are taken. Which procedure?', 'Two groups, one yes/no variable: a two-proportion z test (or, equivalently for a two-sided test, χ² homogeneity on the 2 × 2 table).'],
    pf: ['Any categorical question needs a chi-square test.', 'With a single yes/no variable, use one- or two-proportion z procedures. They also give confidence intervals, which χ² tests do not.'],
    x: ['Why z² = χ²', r`With two groups and two outcomes, both tests measure the same gap between proportions. Squaring a standard Normal gives a $\chi^2_1$ variable, so the p-values match for a two-sided test.`],
    steps: [
      ['Is a die fair? Record 120 rolls. Which procedure?', 'One variable, six categories, claimed distribution.', ['χ² goodness of fit', 'χ² independence', 'One-proportion z'], 'One variable vs a claim.'],
      ['A two-sided two-proportion z test gives z = 2. χ² for the same 2 × 2 table?', 'Square it.', 4, '2² = 4.'],
    ],
    qs: [
      { stem: 'A 2 × 2 chi-square test gives χ² = 6.25. What is |z| for the matching two-proportion test?', skill: 'application', num: 2.5, tol: 0.005, sol: '√6.25 = 2.5.', concept: 'Relationship between z and χ²' },
      { stem: 'A random sample of 800 voters records party (3 levels) and opinion on a bill (support/oppose/unsure). Which procedure?', skill: 'transfer', opts: [['χ² test for independence', 'Correct: one sample, two categorical variables.'], ['χ² homogeneity', 'Only one sample.'], ['Two-proportion z', 'More than two groups and outcomes.'], ['χ² goodness of fit', 'Two variables, no claimed distribution.']], sol: 'One sample cross-classified by two variables means independence.', concept: 'Selecting a procedure' },
    ],
  },
  'stats-u9-9-1': {
    terms: [['Population regression line', r`$\mu_y=\alpha+\beta x$: the true mean of y at each x.`], ['Sample slope b', r`An estimate of β. It changes from sample to sample.`], ['Standard error of the slope', r`$SE_b=\frac{s}{s_x\sqrt{n-1}}$.`], ['Residual SD s', 'The typical size of a residual: how far points fall from the line.']],
    ex: ['Computing SE of the slope', 'A regression of 26 points has s = 4 and s_x = 2. Find SE_b.', r`$SE_b=\frac{4}{2\sqrt{25}}=\frac{4}{10}=0.4$. Sample slopes typically vary by about 0.4 from the true slope β.`],
    pf: ['The sample slope b equals the true slope β.', 'b is a statistic. A different random sample gives a different b. Inference asks which values of β are plausible.'],
    x: ['Three levers on SE_b', r`SE_b is smaller when points sit closer to the line (small s), when x values are more spread out (large $s_x$), and when n is larger. Designing a study with widely spread x values sharpens the slope estimate.`],
    steps: [
      ['s = 4, s_x = 2, n = 26. SE_b?', r`$s/(s_x\sqrt{n-1})$.`, 0.4, '4/(2 × 5) = 0.4.'],
    ],
    qs: [
      { stem: 's = 6, s_x = 3, n = 37. SE_b? (3 d.p.)', skill: 'application', num: 0.333, tol: 0.002, sol: '6/(3 × 6) = 0.333.', concept: 'Standard error of the slope' },
      { stem: 'A researcher can choose which x values to test (e.g. fertiliser doses). How should they choose them to estimate the slope most precisely?', skill: 'transfer', opts: [['Spread them widely across the range of interest', 'Correct: larger s_x gives smaller SE_b.'], ['Cluster them near the middle', 'That shrinks s_x.'], ['Use only one x value', 'Then no slope can be estimated.'], ['It makes no difference', 's_x is in the formula.']], sol: r`$SE_b$ has $s_x$ in the denominator.`, concept: 'Sampling variability of slopes' },
    ],
  },
  'stats-u9-9-2': {
    terms: [['CI for slope', r`$b\pm t^*SE_b$ with df = n − 2.`], ['LINER', 'Linear, Independent, Normal residuals, Equal SD, Random.'], ['Residual plot', 'Checks Linear (no curve) and Equal SD (no fan shape).']],
    ex: ['Building a slope interval', 'n = 20, b = 2.4, SE_b = 0.5. Build a 95% CI.', r`df = 18, $t^*=2.101$. $2.4\pm2.101(0.5)=2.4\pm1.05$, about (1.35, 3.45). We are 95% confident the population slope is between 1.35 and 3.45.`],
    pf: ['df for a slope interval is n − 1.', 'Two parameters (slope and intercept) are estimated, so df = n − 2.'],
    x: ['Checking Normal residuals', 'Use a histogram, dotplot or Normal probability plot of residuals. With large n the interval is robust to mild skew, but outliers and influential points can still distort b.'],
    steps: [
      ['n = 20. Degrees of freedom?', 'n − 2.', 18, '18.'],
      ['b = 2.4, SE_b = 0.5, t* = 2.101. Upper limit? (2 d.p.)', 'b + t*SE_b.', 3.45, '2.4 + 1.05 = 3.45.'],
    ],
    qs: [
      { stem: 'n = 27, b = 1.8, SE_b = 0.4, t* = 2.060. Lower limit of the 95% CI? (3 d.p.)', skill: 'application', num: 0.976, tol: 0.002, sol: '1.8 − 2.060(0.4) = 0.976.', concept: 'CI for a slope' },
      { stem: 'A residual plot shows a fan shape, with spread growing as x grows. Which condition is in doubt?', skill: 'transfer', opts: [['Equal SD', 'Correct.'], ['Linear', 'Fan shape is about spread, not curvature.'], ['Random', 'Not visible in a residual plot.'], ['None: fans are fine', 'They violate Equal SD.']], sol: 'A fan means the SD of y changes with x.', concept: 'Conditions for slope inference' },
    ],
  },
  'stats-u9-9-3': {
    terms: [['Plausible slope', 'Any value inside the interval for β.'], ['Zero in the interval', 'No linear relationship is plausible.'], ['Interpretation', 'For each one-unit increase in x, the mean of y changes by between the two limits.']],
    ex: ['Justifying a claim', 'A 95% CI for the slope relating study hours to test score is (1.3, 3.5). Does this support "more study is linked to higher scores"?', 'Yes. Every plausible slope is positive, so there is convincing evidence of a positive linear relationship. For each extra hour, the mean score rises by between 1.3 and 3.5 points.'],
    pf: ['If the interval contains 0, the slope is 0.', 'Zero is only plausible. The data do not give convincing evidence of a relationship, but do not prove there is none.'],
    x: ['Intervals and tests agree', 'A two-sided test of H₀: β = 0 at α = 0.05 rejects exactly when 0 is outside the 95% CI. The interval also says how big the slope might be.'],
    steps: [
      ['CI (−0.3, 1.2). Convincing evidence of a linear relationship?', 'Is 0 inside?', ['No', 'Yes'], '0 is a plausible slope.'],
      ['CI (1.3, 3.5). Point estimate b?', 'Midpoint.', 2.4, '(1.3 + 3.5)/2 = 2.4.'],
    ],
    qs: [
      { stem: 'CI for slope (1.3, 3.5). Margin of error?', skill: 'application', num: 1.1, tol: 0.005, sol: '(3.5 − 1.3)/2 = 1.1.', concept: 'Margin of error' },
      { stem: 'From an observational study, a 95% CI for the slope of blood pressure on salt intake is (0.4, 0.9). Which claim is justified?', skill: 'transfer', opts: [['Higher salt intake is associated with higher mean blood pressure', 'Correct.'], ['Eating more salt causes higher blood pressure', 'Observational data.'], ['There is no relationship', '0 is not in the interval.'], ['Each person’s blood pressure rises 0.4 to 0.9 per unit', 'The slope is about mean y.']], sol: 'Positive interval means a positive association. Causation needs an experiment.', concept: 'Claims from a slope CI' },
    ],
  },
  'stats-u9-9-4': {
    terms: [['Null hypothesis', r`$H_0:\beta=0$: no linear relationship in the population.`], ['Alternative', r`$H_a:\beta>0$, $\beta<0$ or $\beta\ne0$, chosen before seeing data.`], ['β in context', 'The true change in mean y per one-unit increase in x.']],
    ex: ['Stating a slope test', 'Does more daily exercise go with lower resting heart rate? Write the hypotheses.', 'Let β be the slope of the population line relating minutes of exercise to mean resting heart rate. H₀: β = 0. Hₐ: β < 0.'],
    pf: ['The hypotheses use b.', 'Hypotheses are about the parameter β, never the statistic b.'],
    x: ['Testing other values', r`You can test $H_0:\beta=\beta_0$ for any value, e.g. whether a calibration line has slope 1: $t=(b-\beta_0)/SE_b$.`],
    steps: [
      ['A study of 30 points. df for the slope test?', 'n − 2.', 28, '28.'],
      ['A researcher suspects more fertiliser means less weed growth. Hₐ?', 'Direction of the claim.', ['β < 0', 'β > 0', 'β ≠ 0'], 'Negative relationship.'],
    ],
    qs: [
      { stem: 'n = 15. Degrees of freedom for a slope test?', skill: 'application', num: 13, tol: 0.01, sol: '15 − 2 = 13.', concept: 'Degrees of freedom' },
      { stem: 'A scatterplot is clearly curved. Before testing H₀: β = 0, what should you do?', skill: 'transfer', opts: [['Note that the Linear condition fails; consider transforming the data', 'Correct.'], ['Carry on: the t test is robust', 'Not to non-linearity.'], ['Use a one-sided test', 'That does not fix curvature.'], ['Remove the curved points', 'Never delete data to fit a model.']], sol: 'Slope inference assumes a linear mean relationship.', concept: 'Conditions for slope inference' },
    ],
  },
  'stats-u9-9-5': {
    terms: [['t for a slope', r`$t=\frac{b-0}{SE_b}$, df = n − 2.`], ['Computer output', 'The explanatory variable’s row gives Coef (b), SE Coef (SE_b), T and P (two-sided).'], ['One-sided p-value', 'Halve the two-sided p-value if b points the way Hₐ says.']],
    ex: ['Reading output', 'Output for hours vs score: Coef 0.84, SE Coef 0.30, n = 25. Test Hₐ: β > 0.', r`$t=0.84/0.30=2.8$, df = 23. One-sided p ≈ 0.005. Reject H₀: there is convincing evidence of a positive linear relationship between hours and score.`],
    pf: ['The row labelled "Constant" tests the slope.', 'That row is the intercept. Use the row named after the explanatory variable.'],
    x: ['Significant is not strong', 'With large n, even a tiny slope or small r can give a tiny p-value. Report b and r² as well, to show how large and how useful the relationship is.'],
    steps: [
      ['b = 0.84, SE_b = 0.30. t?', 'b / SE_b.', 2.8, '2.8.'],
      ['Output two-sided p = 0.048, b > 0, Hₐ: β > 0. One-sided p?', 'Halve it.', 0.024, '0.024.'],
    ],
    qs: [
      { stem: 'b = −1.2, SE_b = 0.48. t?', skill: 'application', num: -2.5, tol: 0.005, sol: '−1.2/0.48 = −2.5.', concept: 't for a slope' },
      { stem: 'With n = 2000, a slope test gives p = 0.002 but r = 0.07. What is the best summary?', skill: 'transfer', opts: [['Convincing evidence of a linear relationship, but it is very weak', 'Correct: r² ≈ 0.005.'], ['A strong relationship', 'r is tiny.'], ['No relationship', 'p is small.'], ['The test is wrong', 'Large n detects small effects.']], sol: 'Statistical significance is not practical importance.', concept: 'Concluding a slope test' },
    ],
  },
  'stats-u9-9-6': {
    terms: [['Data type first', 'Categorical or quantitative? One variable or two?'], ['Design second', 'One sample, two independent groups, or paired?'], ['Goal third', 'Estimate (interval) or test a claim?']],
    ex: ['Picking from the full menu', 'Each of 40 runners is timed with and without new shoes. Which procedure?', 'The same runners are measured twice, so the data are paired and quantitative: paired t on the differences.'],
    pf: ['Two quantitative variables means a two-sample t test.', 'Two-sample t compares one quantitative variable across two groups. Two quantitative variables measured on the same individuals call for regression (t for β).'],
    x: ['Make a decision tree', 'Many students write: categorical → proportions or χ²; quantitative → means; two quantitative → slope. Then split by number of groups and whether data are paired.'],
    steps: [
      ['Height and arm span measured on 50 students. Relationship?', 'Two quantitative variables.', ['t test for slope', 'Two-sample t', 'χ² independence'], 'Regression inference.'],
      ['Slope test with n = 42. df?', 'n − 2.', 40, '40.'],
    ],
    qs: [
      { stem: 'A paired t test uses 18 pairs. df?', skill: 'application', num: 17, tol: 0.01, sol: 'Number of pairs − 1 = 17.', concept: 'Degrees of freedom' },
      { stem: 'Random samples of cars from two brands are tested for fuel efficiency (km per litre). Which procedure compares the brands?', skill: 'transfer', opts: [['Two-sample t for μ₁ − μ₂', 'Correct.'], ['Paired t', 'Different cars, not pairs.'], ['Two-proportion z', 'The response is quantitative.'], ['t for slope', 'Brand is categorical.']], sol: 'Two independent groups and a quantitative response.', concept: 'Selecting a procedure' },
    ],
  },
};
