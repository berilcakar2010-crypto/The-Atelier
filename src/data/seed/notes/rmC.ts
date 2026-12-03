import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Research Methodology Units 5–6: methodology and design; data collection.
 * Every code block and numeric answer is executed or recomputed by
 * docs/verification/research_methodology_check.py.
 */
export const rmC: NoteSpec[] = [
  /* ---------------- Unit 5: Methodology and Design ---------------- */
  {
    id: 'rm-u5-5-1',
    title: 'Experimental Designs',
    core: r`In an **experiment** the researcher assigns the conditions. Done well, this is the strongest design for causal questions, because the only systematic difference between groups is the one the researcher made.

**Core ingredients.**
- **Control condition**: what the treatment is compared with: no treatment, a placebo, usual care or an active alternative. The comparison defines the question (“better than nothing?” differs from “better than the current best?”).
- **Random assignment**: each unit has a known chance of each condition, decided by a random process. It balances known *and unknown* confounders on average.
- **Allocation concealment**: the person enrolling participants cannot know or influence the next assignment. Trials without it report exaggerated effects (Schulz et al., 1995).
- **Blinding**: participants, those delivering treatment and outcome assessors do not know who received what, where possible. It prevents expectations from changing behaviour or measurements.
- **Replication**: enough independent units per condition to estimate variability.

**Common designs.**
- **Between-subjects (parallel groups)**: each unit gets one condition.
- **Within-subjects (repeated measures, crossover)**: each unit gets all conditions, in a counterbalanced order. More power, because each unit is its own control, but risks carry-over and order effects.
- **Factorial**: two or more factors crossed (a 2 × 3 design has 6 cells). Estimates each factor’s effect and their **interaction** in one study.
- **Blocked / stratified randomisation**: randomise *within* blocks of similar units (by site, sex or baseline score) to guarantee balance on the blocking variable.

**Randomisation balances what you did not measure.** Below, an unmeasured trait is unevenly distributed in the population, yet random assignment gives two groups with almost the same average:

${py`
import numpy as np

rng = np.random.default_rng(8)
n = 400
motivation = rng.gamma(2.0, 1.0, n)        # unmeasured, skewed trait
assignment = rng.permutation(np.repeat([0, 1], n // 2))
gap_random = motivation[assignment == 1].mean() - motivation[assignment == 0].mean()

volunteers = motivation > np.median(motivation)   # self-selection instead
gap_selected = motivation[volunteers].mean() - motivation[~volunteers].mean()
print(round(gap_random, 2), round(gap_selected, 2))
# Output:
# 0.06 2.25
`}

When people choose their own condition, the most motivated may choose the treatment, and the comparison is biased before the treatment has done anything.

**Reporting.** Randomised trials are reported following CONSORT 2010 (Schulz et al., 2010), including a flow diagram of how many units were assigned, received treatment, were lost and were analysed.`,
    terms: [
      ['Random assignment', 'Allocating units to conditions by a chance process, so each has a known probability of each condition.'],
      ['Allocation concealment', 'Keeping the upcoming assignment hidden from those enrolling participants.'],
      ['Blinding', 'Keeping participants, providers or assessors unaware of which condition each unit received.'],
      ['Placebo', 'An inactive treatment that looks like the real one, used to separate specific effects from expectation.'],
      ['Factorial design', 'A design in which every level of each factor is combined with every level of the others.'],
      ['Crossover design', 'A within-subjects design in which each participant receives every treatment in sequence.'],
    ],
    math: [
      [r`\text{cells}=\prod_{j} L_j`, 'Number of conditions in a factorial design with L_j levels of factor j.'],
      [r`\hat\tau=\bar y_T-\bar y_C,\qquad \operatorname{SE}=\sqrt{\frac{s_T^2}{n_T}+\frac{s_C^2}{n_C}}`, 'Estimated treatment effect and its standard error in a two-group experiment.'],
    ],
    example: {
      title: 'Designing a fair test of a study technique',
      q: 'Design an experiment to test whether practice testing (self-quizzing) improves recall of a biology chapter compared with re-reading.',
      a: 'Recruit 120 students; randomly assign 60 to each condition using a computer-generated sequence held by someone not involved in recruitment (concealment). Both groups study the same chapter for 30 minutes: one re-reads, one answers practice questions. One week later, all take the same 40-item test, scored by a marker who does not know the condition (assessor blinding). Primary outcome: test score. Compare means with a confidence interval. Participants cannot be blinded to their technique, so instructions avoid telling them which is expected to work better.',
    },
    pitfall: ['Random assignment means picking participants haphazardly.', 'Haphazard choices are not random: people unconsciously choose differently. Use a documented random process (computer-generated sequence), and keep it concealed from those enrolling participants.'],
    extension: ['Cluster and stepped-wedge trials', 'When treatment must be delivered to whole groups (schools, wards, villages), clusters are randomised. In a stepped-wedge trial all clusters eventually receive the intervention, in a random order of start times, which is useful when withholding it permanently would be unacceptable.'],
    checks: [
      { p: r`A design crosses diet (3 levels), exercise (2 levels) and sleep advice (2 levels). How many conditions are there?`, hint: 'Multiply the numbers of levels.', num: 12, tol: 0, why: r`$3\times2\times2=12$.` },
      { p: r`What does this print?

${py`
import itertools
orders = list(itertools.permutations(['A', 'B', 'C']))
print(len(orders))
`}`, hint: 'All orders of three treatments.', num: 6, tol: 0, why: '3! = 6 possible orders; full counterbalancing needs participants in multiples of 6.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
blocks = [rng.permutation(['T', 'T', 'C', 'C']) for _ in range(25)]
sequence = np.concatenate(blocks)
print(int((sequence[:40] == 'T').sum()))
`}`, 20, 0, 'With blocks of 4 (2 T, 2 C), every complete block is balanced, so after 40 participants (10 blocks) exactly 20 are in T.', 'Block randomisation'),
      nq('application', r`A trial needs 64 per group in a 2 × 2 factorial design analysed cell by cell. How many participants are needed in total?`, 256, 0, r`Four cells × 64 = 256.`, 'Factorial design'),
      nq('application', r`In a crossover trial with 4 treatments, how many distinct treatment orders are possible?`, 24, 0, '4! = 24. A Latin square uses only 4 of them, each treatment appearing once in each position.', 'Counterbalancing'),
      mc('concept', 'What problem does allocation concealment prevent?', [
        ['Recruiters steering particular participants into a particular group', 'Correct: if the next assignment is known, enrolment decisions can be biased.'],
        ['Participants knowing which treatment they received', 'That is prevented by blinding.'],
        ['Unequal group sizes', 'Block randomisation controls group sizes.'],
        ['Drop-out after assignment', 'Concealment does not affect drop-out.'],
      ], 'Concealment protects the randomisation itself.', 'Allocation concealment', 1),
      mc('transfer', 'A new physiotherapy is compared with usual care. The therapists obviously know what they deliver. What can still be blinded?', [
        ['The outcome assessors who measure mobility', 'Correct: assessor blinding prevents biased measurement even when providers cannot be blinded.'],
        ['Nothing; the trial is invalid', 'Partial blinding still removes important bias.'],
        ['The therapists', 'They cannot avoid knowing.'],
        ['The randomisation list', 'Concealing the list is concealment, not blinding of outcomes.'],
      ], 'Blind whoever can be blinded, especially assessors.', 'Blinding'),
      mc('interpretation', 'A study lets teachers choose which classes get a new curriculum; those classes score higher. What is the strongest alternative explanation?', [
        ['Teachers chose classes that were already stronger or more motivated (selection bias)', 'Correct: without random assignment, groups may differ before the treatment.'],
        ['Regression to the mean in both groups', 'That would affect both groups alike.'],
        ['Measurement was too precise', 'Precision does not create a difference.'],
        ['The sample was too large', 'Large samples do not create bias.'],
      ], 'Self-selection biases comparisons.', 'Selection bias', 3),
    ],
  },
  {
    id: 'rm-u5-5-2',
    title: 'Observational and Qualitative Designs',
    core: r`Many questions cannot be answered by experiment: exposures may be harmful (smoking), impossible to assign (sex, earthquakes) or already in the past. **Observational designs** measure without assigning.

**Quantitative observational designs.**
- **Cross-sectional**: measures exposure and outcome at one time. Good for prevalence; weak on which came first.
- **Cohort (prospective or retrospective)**: follows exposed and unexposed groups over time and compares how often the outcome develops. Gives **incidence** and the **relative risk**; establishes time order.
- **Case–control**: starts from people *with* the outcome (cases) and comparable people *without* it (controls), and looks back at exposures. Efficient for rare outcomes; estimates the **odds ratio**; vulnerable to recall bias and to badly chosen controls.
- **Ecological**: compares groups (countries, regions), not individuals. Patterns across groups need not hold for individuals (the ecological fallacy).

Observational studies are reported following STROBE (von Elm et al., 2007). Their central threat is **confounding**, handled by design (matching, restriction) and analysis (adjustment), but never fully removed.

${py`
# Cohort: 1,000 smokers and 1,000 non-smokers followed for 10 years
a, b = 30, 970      # smokers: disease, no disease
c, d = 10, 990      # non-smokers: disease, no disease
risk_ratio = (a / (a + b)) / (c / (c + d))
odds_ratio = (a * d) / (b * c)
print(round(risk_ratio, 2), round(odds_ratio, 2))
# Output:
# 3.0 3.06
`}

For rare outcomes the odds ratio approximates the risk ratio, which is why case–control studies (which can estimate only the odds ratio) are still informative about risk.

**Qualitative designs** ask how and why, and what experiences mean:
- **Case study**: an in-depth study of one or a few cases in context.
- **Ethnography**: prolonged fieldwork and participant observation in a community.
- **Phenomenology**: describes the lived experience of a phenomenon.
- **Grounded theory**: builds theory from data by constant comparison.
- **Data sources**: semi-structured interviews, focus groups, observation, documents.

Qualitative samples are chosen **purposively** for the information they offer, not for statistical representativeness. Sample size is often justified by **saturation**: the point at which new data add no new themes. In one study of 60 interviews, most themes had appeared within the first 12 (Guest et al., 2006); the number depends on how varied the participants and how broad the question are. Reporting checklists include COREQ and SRQR.`,
    terms: [
      ['Cohort study', 'An observational study that follows exposed and unexposed groups over time to compare outcome rates.'],
      ['Case–control study', 'An observational study that compares past exposures of people with and without an outcome.'],
      ['Cross-sectional study', 'An observational study that measures exposure and outcome at a single time.'],
      ['Odds ratio', 'The odds of the outcome (or exposure) in one group divided by the odds in another.'],
      ['Ecological fallacy', 'Inferring individual-level relationships from group-level data.'],
      ['Saturation', 'The point in qualitative data collection at which new data no longer produce new themes.'],
    ],
    math: [
      [r`\text{RR}=\frac{a/(a+b)}{c/(c+d)},\qquad \text{OR}=\frac{ad}{bc}`, 'Risk ratio and odds ratio from a 2×2 table (rows exposed/unexposed, columns outcome yes/no).'],
      [r`\text{OR}\approx\text{RR}\ \text{when the outcome is rare}`, 'Why case–control odds ratios approximate risk ratios for rare diseases.'],
    ],
    example: {
      title: 'Which design for which question?',
      q: 'Choose a design: (a) Does living near a new airport affect children’s reading over the next five years? (b) Was a rare liver injury linked to a herbal supplement? (c) How do nurses cope emotionally with patient deaths?',
      a: '(a) A prospective cohort: measure reading in children near and far from the airport before it opens and yearly after, adjusting for school and family factors. (b) A case–control study: the outcome is rare, so start from cases and matched controls and compare supplement use (beware recall bias). (c) A qualitative interview study (perhaps phenomenological) with purposively sampled nurses from different wards, continuing until saturation.',
    },
    pitfall: ['Adjusting for every measured variable removes confounding.', 'Unmeasured or poorly measured confounders remain, and adjusting for mediators or colliders can add bias. Observational evidence is strengthened by consistency across designs, dose–response, plausible mechanism and natural experiments, not by adjustment alone.'],
    extension: ['Hill’s viewpoints', 'Hill (1965) listed considerations for judging whether an association is causal: strength, consistency, specificity, temporality, biological gradient (dose–response), plausibility, coherence, experiment and analogy. Only temporality is necessary; the rest weigh the case, they are not a checklist.'],
    checks: [
      { p: r`In a cohort, 20 of 200 exposed and 10 of 400 unexposed people develop the disease. What is the risk ratio?`, hint: 'Risks 0.1 and 0.025.', num: 4, tol: 0, why: '0.10/0.025 = 4.' },
      { p: r`What does this print?

${py`
cases_exposed, cases_unexposed = 60, 40
controls_exposed, controls_unexposed = 30, 70
print(round(cases_exposed * controls_unexposed / (cases_unexposed * controls_exposed), 1))
`}`, hint: 'OR = ad/bc.', num: 3.5, tol: 0, why: '(60 × 70)/(40 × 30) = 3.5: cases had 3.5 times the odds of exposure.' },
    ],
    qs: [
      nq('application', r`A case–control study finds 80 of 100 cases and 50 of 100 controls were exposed. What is the odds ratio?`, 4, 0, r`$(80\times50)/(20\times50)=4$.`, 'Odds ratio'),
      nq('application', `What does this print?

${py`
a, b, c, d = 300, 700, 100, 900
rr = (a / (a + b)) / (c / (c + d))
odds = (a * d) / (b * c)
print(round(odds - rr, 2))
`}`, 0.86, 0, 'With a common outcome (30% and 10%), the OR (3.86) overstates the RR (3.0) by 0.86. The rare-disease approximation fails.', 'When OR and RR diverge'),
      nq('application', r`A qualitative study codes each new interview. After interviews 1–10 it has 20 themes; interviews 11–13 add 1, 0 and 0 new themes. How many themes does the codebook hold after interview 13?`, 21, 0, '20 + 1 = 21; the flattening curve suggests approaching saturation.', 'Saturation'),
      mc('concept', 'Why is a case–control design efficient for rare diseases?', [
        ['It starts from people who already have the disease, so no huge cohort is needed to find cases', 'Correct.'],
        ['It gives the incidence of the disease directly', 'It cannot, because the case proportion is set by the researcher.'],
        ['It avoids confounding', 'It is vulnerable to confounding and recall bias.'],
        ['It requires no controls', 'Controls are essential.'],
      ], 'Sample on the outcome.', 'Case–control design', 1),
      mc('transfer', 'Countries with more chocolate consumption have more Nobel laureates per capita. What error would a causal conclusion about individuals commit?', [
        ['The ecological fallacy, plus likely confounding by national wealth', 'Correct: country-level associations need not hold for individuals.'],
        ['Recall bias', 'No one is asked to remember anything.'],
        ['Allocation concealment failure', 'No one was allocated.'],
        ['Saturation', 'A qualitative term, not relevant here.'],
      ], 'Group-level patterns do not transfer to individuals automatically.', 'Ecological fallacy'),
      mc('interpretation', 'A cross-sectional survey finds that people with depression exercise less. Why can’t it show that inactivity causes depression?', [
        ['It cannot show which came first, and depression may reduce exercise', 'Correct: temporality and reverse causation are unresolved.'],
        ['Surveys cannot measure depression', 'Validated scales can.'],
        ['The sample is always too small', 'Size is not the issue.'],
        ['Exercise cannot be measured by questionnaire', 'It can, imperfectly; the problem is time order.'],
      ], 'Cross-sectional data do not establish time order.', 'Cross-sectional designs', 3),
    ],
  },
  {
    id: 'rm-u5-5-3',
    title: 'Sampling and Power',
    core: r`The **population** is the set of units you want to draw conclusions about; the **sampling frame** is the list you can actually sample from; the **sample** is the units you study. Mismatches between them cause bias that no sample size can fix.

**Probability sampling** gives every unit a known, non-zero chance of selection, which justifies inference:
- **Simple random**: every subset of size n is equally likely.
- **Systematic**: every k-th unit from a list after a random start.
- **Stratified**: random samples within strata (year group, region), guaranteeing representation and often improving precision.
- **Cluster**: randomly select groups (schools), then study all or some units within them. Cheaper, but less precise (the design effect, topic 2.3).

**Non-probability sampling** (convenience, purposive, quota, snowball) is common, sometimes necessary (hidden populations reached by referral, Goodman, 1961), and normal in qualitative work, but generalisation then rests on argument, not on probability.

**Precision.** For a proportion p from a simple random sample of size n, the 95% **margin of error** is about $1.96\sqrt{p(1-p)/n}$. The worst case, p = 0.5, gives the familiar ±3 points for n ≈ 1,000.

**Power and sample size.** Before an experiment, choose the smallest effect worth detecting, then the n that gives adequate power (often 80% or 90%) at the chosen α. For comparing two means with standardised effect size $d$ (Cohen’s d), each group needs approximately

$$n=\frac{2\,(z_{1-\alpha/2}+z_{1-\beta})^2}{d^2}.$$

Cohen (1992) suggested d = 0.2, 0.5 and 0.8 as small, medium and large in the behavioural sciences, but the effect to plan for should come from what matters in context. statsmodels computes power with the exact t distribution:

${py`
import math
from scipy.stats import norm
from statsmodels.stats.power import TTestIndPower

d, alpha, power = 0.5, 0.05, 0.80
z_approx = 2 * (norm.ppf(1 - alpha / 2) + norm.ppf(power)) ** 2 / d**2
exact = TTestIndPower().solve_power(effect_size=d, alpha=alpha, power=power)
print(math.ceil(z_approx), math.ceil(exact))
# Output:
# 63 64
`}

**Why underpowered studies mislead.** A study with low power not only misses real effects; when it *does* reach significance, the estimate is likely to be exaggerated, because only the luckiest overestimates cross the threshold (Button et al., 2013). Halving the effect size you plan for quadruples the sample size you need.`,
    terms: [
      ['Sampling frame', 'The list or procedure from which the sample is actually drawn.'],
      ['Probability sample', 'A sample in which every unit has a known, non-zero chance of selection.'],
      ['Stratified sampling', 'Random sampling within predefined subgroups (strata).'],
      ['Margin of error', 'Half the width of a confidence interval for an estimate.'],
      ['Effect size', 'The magnitude of an effect, such as a mean difference in standard-deviation units (Cohen’s d).'],
      ['Power analysis', 'Calculation of the sample size needed to detect a specified effect with given α and power.'],
    ],
    math: [
      [r`\text{MoE}_{95}=1.96\sqrt{\frac{p(1-p)}{n}}`, 'Margin of error for a proportion from a simple random sample.'],
      [r`n_{\text{per group}}\approx\frac{2(z_{1-\alpha/2}+z_{1-\beta})^2}{d^2}`, 'Normal-approximation sample size for comparing two means with effect size d.'],
    ],
    example: {
      title: 'Planning a survey',
      q: 'A student council wants to estimate the proportion of 2,400 students who support a later school start, within ±5 percentage points with 95% confidence. How many should be sampled, and how?',
      a: 'Worst case p = 0.5: $n=1.96^2\times0.25/0.05^2=384$. (With a finite population correction for 2,400 students, about 331 suffice.) Draw a stratified random sample by year group from the school roll, proportional to year sizes, and follow up non-responders, since a 30% response from volunteers could be biased regardless of n.',
    },
    pitfall: ['A larger sample fixes a biased sampling method.', 'A huge convenience sample gives a very precise estimate of the wrong quantity. Bias comes from who is sampled and who responds; precision comes from n. Fix the method first.'],
    extension: ['Sequential designs', 'Instead of fixing n in advance, a sequential design checks the data at planned interim points with adjusted thresholds (alpha spending), stopping early for clear benefit, harm or futility, while keeping the overall false-positive rate at α.'],
    checks: [
      { p: r`What is the 95% margin of error (in percentage points, one decimal) for p = 0.5 and n = 400?`, hint: '1.96 × √(0.25/400).', num: 4.9, tol: 0.05, why: r`$1.96\times0.025=0.049$, i.e. ±4.9 points.` },
      { p: r`What does this print?

${py`
import math
from scipy.stats import norm
d = 0.8
n = 2 * (norm.ppf(0.975) + norm.ppf(0.8)) ** 2 / d**2
print(math.ceil(n))
`}`, hint: 'A large effect needs few participants.', num: 25, tol: 0, why: 'About 25 per group for d = 0.8 by the normal approximation (the exact t-based answer is 26).' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
from statsmodels.stats.power import TTestIndPower
print(math.ceil(TTestIndPower().solve_power(effect_size=0.2, alpha=0.05, power=0.8)))
`}`, 394, 0, 'A small effect (d = 0.2) needs about 394 per group: about 16 times as many as d = 0.8.', 'Power for small effects'),
      nq('application', r`To halve the margin of error of a survey, by what factor must the sample size grow?`, 4, 0, 'The margin of error scales as 1/√n, so halving it needs 4 times the sample.', 'Precision and n'),
      nq('application', `What does this print?

${py`
from statsmodels.stats.power import TTestIndPower
print(round(TTestIndPower().power(effect_size=0.5, nobs1=20, alpha=0.05), 2))
`}`, 0.34, 0, 'With 20 per group, the power to detect d = 0.5 is only about 0.34: two out of three such studies would miss a real medium effect.', 'Underpowered studies'),
      mc('concept', 'What does stratified sampling guarantee that simple random sampling does not?', [
        ['That each stratum is represented in a chosen proportion', 'Correct.'],
        ['That the sample is unbiased whatever the response rate', 'Non-response can bias any design.'],
        ['That no cluster effects occur', 'Stratification is not clustering.'],
        ['That the sample is larger', 'Size is chosen separately.'],
      ], 'Strata are sampled separately.', 'Stratified sampling', 1),
      mc('transfer', 'Researchers want to study people who inject drugs, for whom no list exists. Which sampling method is most practical?', [
        ['Snowball (respondent-driven) sampling through referrals', 'Correct: hidden populations are reached through their networks.'],
        ['Simple random sampling from the electoral roll', 'Most of the roll is outside the population, and the trait is not recorded.'],
        ['Systematic sampling of hospital patients', 'That reaches only those in hospital.'],
        ['Cluster sampling of universities', 'Irrelevant clusters.'],
      ], 'Hidden populations need network sampling.', 'Non-probability sampling'),
      mc('interpretation', 'A study with 15 participants per group finds a large significant effect (d = 1.1). Large later studies find d ≈ 0.3. What best explains the first result?', [
        ['An underpowered study that reached significance only because its estimate was inflated by chance', 'Correct: the “winner’s curse” of low power.'],
        ['The effect shrank over time', 'More likely, the first estimate was exaggerated.'],
        ['The later studies were badly done', 'Large studies are usually more precise.'],
        ['Small samples always overestimate', 'Not always; but significant small-sample results tend to.'],
      ], 'Low power inflates significant estimates.', 'Winner’s curse', 3),
    ],
  },
  {
    id: 'rm-u5-5-4',
    title: 'Validity and Reliability',
    core: r`**Reliability** is consistency: does the measurement give the same result under the same conditions? **Validity** is accuracy of inference: does the study, or the measure, support the conclusion drawn? A measure can be reliable but not valid (a scale that always reads 2 kg heavy); it cannot be valid without being reasonably reliable.

**Validity of a study** (after Campbell, 1957, and later work):
- **Internal validity**: is the observed effect really caused by the independent variable in this study? Threats: selection, history (other events), maturation, testing effects, instrumentation changes, **regression to the mean**, attrition.
- **External validity**: does the result generalise to other people, settings and times?
- **Construct validity**: do the operations (treatments and measures) represent the constructs named?
- **Statistical-conclusion validity**: are the statistical inferences sound (power, assumptions, multiple testing)?

**Validity of a measure**: content (covers the construct), criterion (agrees with a gold standard, now or later), convergent and discriminant (correlates with related measures, not with unrelated ones). Messick (1995) argued these are all aspects of one question: what does the evidence say about interpreting the scores this way?

**Reliability, measured.**
- **Test–retest**: correlation between repeated measurements.
- **Inter-rater**: agreement between raters. For categories, **Cohen’s kappa** corrects raw agreement for chance (Cohen, 1960): $\kappa=(p_o-p_e)/(1-p_e)$.
- **Internal consistency**: do items of a scale measure the same thing? **Cronbach’s alpha** (Cronbach, 1951).

${py`
import numpy as np

# Two raters classify 100 X-rays as normal (0) or abnormal (1)
table = np.array([[45, 5],      # rater A normal:   B normal, B abnormal
                  [10, 40]])    # rater A abnormal: B normal, B abnormal
n = table.sum()
p_o = np.trace(table) / n
p_e = (table.sum(1) @ table.sum(0)) / n**2
kappa = (p_o - p_e) / (1 - p_e)
print(round(p_o, 2), round(p_e, 3), round(kappa, 2))

# Cronbach's alpha for a 4-item scale answered by 6 people
items = np.array([[4, 5, 4, 5], [2, 3, 2, 2], [3, 3, 4, 3],
                  [5, 4, 5, 5], [1, 2, 1, 2], [3, 4, 3, 3]])
k = items.shape[1]
alpha = k / (k - 1) * (1 - items.var(0, ddof=1).sum() / items.sum(1).var(ddof=1))
print(round(alpha, 2))
# Output:
# 0.85 0.5 0.7
# 0.96
`}

Eighty-five per cent agreement sounds high, but half of it would happen by chance; kappa ≈ 0.7 is “substantial” on Landis and Koch’s (1977) widely used (and arbitrary) scale.

**Unreliability weakens correlations.** Measurement error attenuates an observed correlation: $r_{\text{obs}}=r_{\text{true}}\sqrt{r_{XX}r_{YY}}$. Two measures with reliability 0.7 cap an observed correlation at 0.7 even if the true one is 1.`,
    terms: [
      ['Reliability', 'The consistency of a measurement across repetitions, raters or items.'],
      ['Internal validity', 'The degree to which a study supports the causal conclusion that the independent variable produced the observed effect.'],
      ['External validity', 'The degree to which results generalise beyond the study’s participants, settings and times.'],
      ['Construct validity', 'The degree to which measures and manipulations represent the intended constructs.'],
      ['Cohen’s kappa', 'A chance-corrected measure of agreement between two raters on categories.'],
      ['Cronbach’s alpha', 'A measure of internal consistency of a multi-item scale.'],
    ],
    math: [
      [r`\kappa=\frac{p_o-p_e}{1-p_e}`, 'Kappa: observed agreement p_o corrected for chance agreement p_e.'],
      [r`\alpha=\frac{k}{k-1}\left(1-\frac{\sum_j s_j^2}{s_{\text{total}}^2}\right)`, 'Cronbach’s alpha for k items with variances s_j² and total-score variance s²_total.'],
    ],
    example: {
      title: 'Regression to the mean masquerading as an effect',
      q: 'A school gives extra tutoring to the 30 students with the lowest scores on a September test. In December their average score has risen by 8 points; the rest of the year rose by 2. Is tutoring effective?',
      a: 'Not necessarily. Students selected for extreme low scores partly had bad luck on that day; on any retest they would score closer to their true level, rising even without tutoring (regression to the mean). A fair test compares tutored students with similar low scorers randomly assigned to no tutoring (or to tutoring later).',
    },
    pitfall: ['A high Cronbach’s alpha shows the scale measures one construct.', 'Alpha rises with the number of items and with redundant items, and can be high for a scale measuring two correlated constructs. Dimensionality needs factor analysis; alpha estimates reliability only under strong assumptions.'],
    extension: ['Agreement versus correlation', 'Two methods can correlate perfectly yet disagree by a constant or a proportion. To compare methods of measurement, Bland and Altman (1986) plot differences against means and report limits of agreement, rather than a correlation coefficient.'],
    checks: [
      { p: r`Two raters agree on 70% of cases, and chance agreement is 0.5. What is kappa?`, hint: '(0.7 − 0.5)/(1 − 0.5).', num: 0.4, tol: 0.0001, why: '0.2/0.5 = 0.4: only “moderate” agreement.' },
      { p: r`What does this print?

${py`
import math
r_true, rel_x, rel_y = 0.6, 0.8, 0.5
print(round(r_true * math.sqrt(rel_x * rel_y), 2))
`}`, hint: 'Attenuation by √(reliability product).', num: 0.38, tol: 0, why: '0.6 × √0.4 = 0.38: unreliable measures make a real correlation of 0.6 look like 0.38.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
table = np.array([[20, 10], [10, 60]])
n = table.sum()
po = np.trace(table) / n
pe = (table.sum(1) @ table.sum(0)) / n**2
print(round((po - pe) / (1 - pe), 2))
`}`, 0.52, 0, 'Observed agreement 0.8; chance agreement 0.3² + 0.7² = 0.58; κ = 0.22/0.42 = 0.52.', 'Cohen’s kappa'),
      nq('application', r`An observed correlation is 0.30 between measures with reliabilities 0.81 and 0.64. What is the correlation corrected for attenuation? (Two decimals.)`, 0.42, 0.005, r`$0.30/\sqrt{0.81\times0.64}=0.30/0.72=0.417$.`, 'Correcting for attenuation'),
      nq('application', `What does this print?

${py`
import numpy as np
items = np.array([[3, 3, 3], [1, 1, 1], [5, 5, 5], [2, 2, 2]])
k = items.shape[1]
a = k / (k - 1) * (1 - items.var(0, ddof=1).sum() / items.sum(1).var(ddof=1))
print(round(a, 2))
`}`, 1.0, 0, 'Identical items give perfect internal consistency, α = 1.0 (and a redundant scale).', 'Cronbach’s alpha'),
      mc('concept', 'A bathroom scale always reads exactly 2 kg too heavy. Is it reliable, valid, both or neither?', [
        ['Reliable but not valid', 'Correct: consistent, but systematically wrong.'],
        ['Valid but not reliable', 'It is consistent, so it is reliable.'],
        ['Both', 'A constant bias makes readings inaccurate.'],
        ['Neither', 'Its consistency makes it reliable.'],
      ], 'Reliability is consistency; validity is accuracy.', 'Reliability versus validity', 1),
      mc('transfer', 'A memory study tests only psychology undergraduates in a quiet laboratory. Which kind of validity is most limited?', [
        ['External validity', 'Correct: results may not generalise to other people and settings.'],
        ['Internal validity', 'A well-controlled lab study can have strong internal validity.'],
        ['Statistical-conclusion validity', 'That depends on the analysis.'],
        ['Inter-rater reliability', 'Not relevant to generalisation.'],
      ], 'Narrow samples limit generalisation.', 'External validity'),
      mc('interpretation', 'Patients enrolled because of very high blood pressure show lower readings at follow-up, even on placebo. Which threat explains this?', [
        ['Regression to the mean', 'Correct: extreme first readings tend to be followed by less extreme ones.'],
        ['History', 'No outside event is implied.'],
        ['Attrition', 'Nothing says patients dropped out.'],
        ['Construct validity', 'The measure is fine; the selection is extreme.'],
      ], 'Selecting on extremes guarantees some apparent improvement.', 'Regression to the mean', 3),
    ],
  },

  /* ---------------- Unit 6: Data Collection ---------------- */
  {
    id: 'rm-u6-6-1',
    title: 'Measurement and Instruments',
    core: r`**Measurement** assigns numbers or categories to properties by a rule. The rule decides what you may do with the numbers.

**Levels of measurement** (Stevens, 1946):
- **Nominal**: categories without order (blood group). Count and compare frequencies.
- **Ordinal**: ordered categories with unequal or unknown gaps (pain rated none, mild, moderate, severe). Medians and ranks are meaningful.
- **Interval**: equal gaps, arbitrary zero (temperature in °C). Differences are meaningful; ratios are not (20 °C is not “twice as hot” as 10 °C).
- **Ratio**: equal gaps and a true zero (mass, reaction time, counts). Ratios are meaningful.

**Accuracy and precision.** *Accuracy* (trueness) is closeness to the true value; *precision* is closeness of repeated measurements to each other. Calibrate instruments against standards; record the instrument, its settings and its calibration date.

**Questionnaires and items.** Self-reports are shaped by the questions (Schwarz, 1999). Good items (Krosnick, 1999):
- ask one thing (avoid *double-barrelled* items: “Is the course interesting and useful?”);
- are neutral, not *leading* (“Don’t you agree that…?”);
- use simple, concrete words and a clear time frame (“in the past 7 days”);
- offer balanced, exhaustive response options, with “don’t know” where appropriate;
- vary direction or use item formats that limit *acquiescence* (the tendency to agree).

Use **validated instruments** where they exist rather than writing your own, and pilot any new or translated instrument.

**Comparing two instruments.** When a cheaper device is to replace a reference method, check *agreement*, not correlation (Bland and Altman, 1986). Compute the mean difference (bias) and the 95% limits of agreement, bias ± 1.96 SD of the differences:

${py`
import numpy as np

reference = np.array([118, 125, 132, 140, 151, 160, 122, 135, 145, 155])
new_device = np.array([121, 126, 136, 142, 156, 166, 124, 139, 147, 161])
diff = new_device - reference
bias = diff.mean()
sd = diff.std(ddof=1)
print(round(np.corrcoef(reference, new_device)[0, 1], 3))
print(round(bias, 1), round(bias - 1.96 * sd, 1), round(bias + 1.96 * sd, 1))
# Output:
# 0.997
# 3.5 0.0 7.0
`}

The correlation is almost perfect, yet the new device reads about 3.5 mmHg high on average, and individual readings can differ by up to 7. Whether that is acceptable is a clinical judgement, made before the data are seen.`,
    terms: [
      ['Level of measurement', 'Nominal, ordinal, interval or ratio: the properties of the numbers assigned.'],
      ['Accuracy', 'Closeness of a measurement to the true value.'],
      ['Precision', 'Closeness of repeated measurements to each other.'],
      ['Double-barrelled item', 'A survey question that asks about two things at once.'],
      ['Acquiescence bias', 'The tendency of respondents to agree with statements regardless of content.'],
      ['Limits of agreement', 'The range within which 95% of differences between two measurement methods are expected to lie.'],
    ],
    math: [
      [r`\text{LoA}=\bar d\pm1.96\,s_d`, 'Bland–Altman 95% limits of agreement from the differences d between methods.'],
      [r`T_K=T_{^\circ C}+273.15`, 'Converting an interval scale (°C) to a ratio scale (kelvin), where ratios become meaningful.'],
    ],
    example: {
      title: 'Repairing three survey items',
      q: 'Fix: (a) “How satisfied are you with the pay and hours of your job?” (b) “Most people agree that recycling is important. Do you recycle?” (c) “How often do you exercise? Rarely / Sometimes / Often.”',
      a: '(a) Split into two items, one about pay and one about hours. (b) Remove the leading preamble: “In the past 7 days, did you put any items in a recycling bin? Yes / No.” (c) Replace vague quantifiers with a time frame and counts: “In the past 7 days, on how many days did you do at least 30 minutes of exercise that made you breathe harder? 0–7.”',
    },
    pitfall: ['Ordinal scores such as Likert items can always be averaged like measurements.', 'The gaps between “agree” and “strongly agree” are not known to be equal. Summing several items into a scale score is common and often reasonable, but single ordinal items are better summarised with medians and proportions, and analyses should be checked for robustness.'],
    extension: ['Item response theory', 'Modern test theory models the probability of each response from the person’s latent trait and the item’s difficulty and discrimination. It shows which items are informative at which trait levels and allows adaptive tests that choose the next item for each person.'],
    checks: [
      { p: r`What is 30 °C on a ratio scale (kelvin), to two decimals?`, hint: 'Add 273.15.', num: 303.15, tol: 0.001, why: '30 + 273.15 = 303.15 K.' },
      { p: r`What does this print?

${py`
import numpy as np
d = np.array([2.0, -1.0, 3.0, 0.0, 1.0])
print(round(d.mean() + 1.96 * d.std(ddof=1), 2))
`}`, hint: 'Upper limit of agreement.', num: 4.1, tol: 0, why: 'Mean 1.0, SD 1.58, so the upper limit is 1 + 1.96 × 1.58 = 4.1.' },
    ],
    qs: [
      nq('application', r`Is 20 °C twice as hot as 10 °C? Compute the ratio of their absolute temperatures in kelvin (three decimals).`, 1.035, 0.0005, r`$293.15/283.15=1.035$: only 3.5% more, not double. Celsius is an interval scale.`, 'Interval versus ratio'),
      nq('application', `What does this print?

${py`
import numpy as np
a = np.array([10.0, 20.0, 30.0, 40.0])
b = 2 * a                                # perfectly correlated, never agrees
print(round(np.corrcoef(a, b)[0, 1], 2))
print((b - a).mean())
`}`, 25.0, 0, 'The correlation is 1.0 while the mean difference is 25: correlation measures association, not agreement. The second line, the mean difference, is the answer.', 'Agreement versus correlation'),
      nq('application', r`A Likert scale has 8 items scored 1–5. What is the highest possible total score?`, 40, 0, r`$8\times5=40$ (the range is 8 to 40).`, 'Scale scores'),
      mc('concept', 'Which variable is measured on a ratio scale?', [
        ['Reaction time in milliseconds', 'Correct: it has a true zero, so 400 ms is twice 200 ms.'],
        ['Temperature in degrees Celsius', 'Interval: zero is arbitrary.'],
        ['Class rank', 'Ordinal.'],
        ['Blood group', 'Nominal.'],
      ], 'Ratio scales have a true zero.', 'Levels of measurement', 1),
      mc('transfer', 'Which item best measures alcohol use?', [
        ['In the past 7 days, on how many days did you drink any alcohol? (0–7)', 'Correct: a clear time frame and a countable answer.'],
        ['Do you drink and smoke regularly?', 'Double-barrelled and vague.'],
        ['You don’t drink too much, do you?', 'Leading.'],
        ['How much do you drink? A little / A lot', 'Vague, unbalanced options with no time frame.'],
      ], 'Concrete, neutral, one question, clear time frame.', 'Writing items'),
      mc('interpretation', 'A new thermometer correlates r = 0.99 with a reference but reads 0.8 °C higher on average. What should be concluded?', [
        ['It tracks the reference closely but is biased; agreement must be judged from the limits of agreement', 'Correct.'],
        ['It agrees perfectly with the reference', 'High correlation does not mean agreement.'],
        ['It is useless', 'A constant bias can be corrected; it depends on the use.'],
        ['The reference is wrong', 'Nothing suggests that.'],
      ], 'Correlation is not agreement.', 'Method comparison', 3),
    ],
  },
  {
    id: 'rm-u6-6-2',
    title: 'Protocols and Lab Notebooks',
    core: r`A **protocol** is the written plan for how a study will be done: aims, design, participants or materials, procedures step by step, measures, sample size, analysis plan, ethics and data handling. For clinical trials, the SPIRIT statement lists what a protocol should contain. Writing the protocol *first* forces decisions while they can still be made without seeing the data, and it lets anyone check later whether the study followed its plan.

**Standard operating procedures (SOPs)** describe routine tasks (calibrating a pipette, running an assay, coding interview transcripts) so they are done the same way by everyone, every time.

**The lab notebook** is the primary record of what was actually done, when and by whom. Whether paper or electronic, good practice includes (after Schnell, 2015):
- Date every entry; write **as you work**, not from memory later.
- Record what you did, with enough detail to repeat it: reagent lot numbers, instrument settings, software versions, file names.
- Record what happened, including failures, surprises and deviations from the protocol, and why.
- Never erase or overwrite: strike through with a single line so the original stays readable, initial and date it. Electronic notebooks keep a version history for the same reason.
- Link to raw data files by stable names, and keep the raw data unchanged.

Regulators summarise these qualities as **ALCOA**: data should be **A**ttributable, **L**egible, **C**ontemporaneous, **O**riginal and **A**ccurate.

**Naming and integrity.** Use dates in ISO 8601 order (YYYY-MM-DD) so files sort chronologically, and avoid spaces and special characters. To show later that a raw data file has not changed, record its **checksum** (a cryptographic hash) when it is created:

${py`
import hashlib

files = ['2026-11-03_run2.csv', '2026-02-14_run1.csv', '2026-11-30_run3.csv']
print(sorted(files)[0])

raw = b'time,od600\n0,0.05\n30,0.11\n60,0.24\n'
digest = hashlib.sha256(raw).hexdigest()
tampered = hashlib.sha256(raw.replace(b'0.24', b'0.25')).hexdigest()
print(len(digest), digest == tampered)
# Output:
# 2026-02-14_run1.csv
# 64 False
`}

Changing a single digit changes the whole hash, so a recorded checksum detects any later alteration.

**Deviations are normal; hiding them is not.** If a protocol step changes, record the change, the reason and the date, and report it. Reviewers and readers judge a study partly by whether its deviations are visible.`,
    terms: [
      ['Protocol', 'The detailed written plan of a study, fixed before data collection.'],
      ['Standard operating procedure', 'A written, step-by-step instruction for a routine task, so it is done consistently.'],
      ['Lab notebook', 'The dated, contemporaneous primary record of what was done and observed.'],
      ['ALCOA', 'Attributable, Legible, Contemporaneous, Original, Accurate: qualities of trustworthy records.'],
      ['Protocol deviation', 'Any departure from the written protocol, which should be recorded and reported.'],
      ['Checksum', 'A short fingerprint computed from a file, used to detect any change to it.'],
    ],
    math: [
      [r`N_{\text{samples}}=\text{conditions}\times\text{replicates}\times\text{time points}`, 'Planning how many samples (and labels, tubes, rows) a protocol will produce.'],
      [r`2^{256}`, 'The number of possible SHA-256 hashes: accidental collisions are practically impossible.'],
    ],
    example: {
      title: 'A notebook entry worth having',
      q: 'Rewrite this entry so another person could repeat the work: “Did the growth curves again, looked better this time.”',
      a: '“2026-11-03. Growth curves, E. coli K-12, LB medium (lot 2231), 37 °C, shaking 200 rpm, plate reader settings saved as gc_37C.json. Three biological replicates × 4 conditions (0, 1, 2, 4 µg/mL antibiotic), OD600 read every 30 min for 12 h. Raw data: 2026-11-03_growth_run2.csv (SHA-256 recorded in data/checksums.txt). Change from protocol v1.2: pre-culture grown 16 h instead of 12 h because run 1 had a long lag; noted for the methods. Run 1 curves (2026-10-27) discarded from analysis because the plate lid was missing (condensation); kept in archive.”',
    },
    pitfall: ['A tidy notebook written up at the end of the week is better than messy notes made during the day.', 'Records written later are reconstructions, and memory edits details. Contemporaneous notes, even messy ones, are the evidence; tidy summaries can be added on top.'],
    extension: ['Electronic lab notebooks', 'Electronic notebooks add search, templates, links to data and instruments, time-stamped audit trails and electronic signatures. Many institutions provide one; whatever the tool, the principles of contemporaneous, attributable, unaltered records are the same.'],
    checks: [
      { p: r`A protocol has 4 conditions, 3 replicates and 6 time points. How many samples does one run produce?`, hint: 'Multiply.', num: 72, tol: 0, why: r`$4\times3\times6=72$ samples, each needing a unique label.` },
      { p: r`What does this print?

${py`
import hashlib
print(len(hashlib.sha256(b'').hexdigest()))
`}`, hint: 'SHA-256 gives 256 bits; each hex digit holds 4.', num: 64, tol: 0, why: '256/4 = 64 hexadecimal characters, whatever the input size.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
names = ['3-11-2026_a.csv', '14-2-2026_b.csv', '30-11-2026_c.csv']
print(sorted(names).index('14-2-2026_b.csv'))
`}`, 0, 0, 'Text sorting compares character by character, and “1” < “3”, so 14 February sorts first. The order happens to be right here, but 14 February would also sort before 2 January (“2-1-2026”). Dates written YYYY-MM-DD always sort chronologically.', 'File naming'),
      nq('application', r`A 96-well plate holds samples in duplicate, with 8 wells reserved for blanks and standards. How many different samples fit on one plate?`, 44, 0, r`$(96-8)/2=44$.`, 'Planning a layout'),
      nq('application', r`A study plans 5 conditions, 4 replicates and readings at 0, 15, 30, 60 and 120 minutes. How many readings is that?`, 100, 0, r`$5\times4\times5=100$.`, 'Sample counts'),
      mc('concept', 'Why should mistakes in a paper lab notebook be struck through rather than erased?', [
        ['So the original entry remains visible and the record shows what was changed', 'Correct: the record must be original and complete.'],
        ['Because erasers damage paper', 'The reason is the integrity of the record.'],
        ['So the notebook looks neater', 'Strike-throughs are not neater.'],
        ['Because mistakes are not allowed', 'Mistakes are normal; hiding them is the problem.'],
      ], 'Records must show their own history.', 'Notebook practice', 1),
      mc('transfer', 'Halfway through a study, the supplier of a key reagent changes, and results look different afterwards. What should the notebook contain?', [
        ['The date of the change, both lot numbers and the observation that results shifted', 'Correct: this allows the change to be analysed and reported.'],
        ['Nothing, since the protocol has not changed', 'The materials changed, which may matter.'],
        ['Only the new lot number', 'The comparison needs both.'],
        ['A note to redo all earlier work', 'Decisions come later; first record the facts.'],
      ], 'Record changes to materials and conditions.', 'Recording deviations'),
      mc('interpretation', 'A reviewer asks whether a raw data file was altered after collection. You recorded its SHA-256 checksum on the day it was created and it still matches. What does that show?', [
        ['The file is byte-for-byte unchanged since the checksum was recorded', 'Correct.'],
        ['The data are correct', 'Unchanged data can still be wrong.'],
        ['The analysis is correct', 'The checksum says nothing about the analysis.'],
        ['The file was never copied', 'Copies have the same checksum; copying is fine.'],
      ], 'Checksums show integrity, not correctness.', 'Data integrity', 3),
    ],
  },
  {
    id: 'rm-u6-6-3',
    title: 'Data Management Plans',
    core: r`A **data management plan (DMP)** says, before data collection, what data will be created and how they will be organised, documented, stored, protected, shared and preserved. Many funders require one; every project benefits (Michener, 2015).

**What a DMP covers.**
1. **Data description**: types, formats, approximate volume, how they are produced.
2. **Documentation and metadata**: README files, codebooks (variable names, units, codes for missing values), and community metadata standards.
3. **Storage and backup**: where working data live, who has access, how often backups are made.
4. **Ethics and legal issues**: consent for sharing, personal data, intellectual property.
5. **Sharing**: which data, when, where (a repository), under what licence.
6. **Preservation**: which data are kept long-term, for how long, in which formats.
7. **Responsibilities and costs**: who does what, and what storage or curation costs.

**FAIR data** (Wilkinson et al., 2016): data should be **Findable** (persistent identifier, rich metadata, indexed), **Accessible** (retrievable by a standard protocol, even if access is controlled), **Interoperable** (open formats, shared vocabularies) and **Reusable** (clear licence, provenance and documentation). FAIR does not mean open: sensitive data can be FAIR with controlled access.

**Formats.** Prefer open, non-proprietary formats for preservation: CSV or TSV for tables, plain text or Markdown for documents, TIFF or PNG for images. Keep raw data read-only and separate from processed data.

**Backup: the 3-2-1 rule.** Keep at least **3** copies, on **2** different kinds of storage, with **1** off site. Independent copies make loss very unlikely:

${py`
p_loss = 0.05          # chance that one copy is lost in a year (assumed independent)
for copies in (1, 2, 3):
    print(copies, round(p_loss ** copies, 6))
# Output:
# 1 0.05
# 2 0.0025
# 3 0.000125
`}

Copies are only independent if they do not share a failure: two folders on one laptop are one copy.

**Personal data.** Collect only what is needed (data minimisation). *Anonymised* data cannot be linked back to a person by any reasonable means; *pseudonymised* data replace identifiers with codes but a key exists, so they are still personal data under laws such as the EU GDPR. Rare combinations of ordinary variables (postcode, birth date, sex) can identify people, so check before sharing.

**Licences and repositories.** Deposit shareable data in a recognised repository (a discipline repository, or general ones such as Zenodo, Dryad or OSF) that issues a DOI. Choose a clear licence: CC0 or CC BY for data are common.`,
    terms: [
      ['Data management plan', 'A document describing how data will be handled during and after a project.'],
      ['Metadata', 'Data about data: who, what, when, where, how and units, enabling reuse.'],
      ['Codebook', 'A document listing each variable with its name, meaning, units, allowed values and missing-value codes.'],
      ['FAIR principles', 'Findable, Accessible, Interoperable, Reusable: guiding principles for research data.'],
      ['Pseudonymisation', 'Replacing direct identifiers with codes while keeping a separate key; still personal data.'],
      ['3-2-1 backup rule', 'Three copies, on two kinds of media, one off site.'],
    ],
    math: [
      [r`P(\text{all } k \text{ copies lost})=p^k`, 'For independent copies each lost with probability p.'],
      [r`V=n_{\text{files}}\times\bar s`, 'Storage needed: number of files times average file size.'],
    ],
    example: {
      title: 'A DMP in one paragraph',
      q: 'Write the core of a DMP for an interview study with 25 teachers (audio recordings and transcripts).',
      a: 'Data: 25 audio files (about 1 GB in all, WAV), transcripts (DOCX converted to TXT for preservation), consent forms. Documentation: a README describing collection and transcription conventions, and a participant table with pseudonyms. Storage: university encrypted drive with nightly backup and an encrypted external copy kept off site; access limited to the research team. Ethics: recordings are personal data; they are deleted after transcription is checked, and transcripts are de-identified (names, schools, places removed). Sharing: de-identified transcripts deposited in the national qualitative data archive under controlled access, as agreed in the consent form. Preservation: 10 years.',
    },
    pitfall: ['Removing names makes interview data anonymous.', 'Context can identify people: a job title, a school, a rare event. De-identification needs review of the whole text, and some data can only be shared under controlled access.'],
    extension: ['Persistent identifiers everywhere', 'Beyond DOIs for datasets, there are identifiers for people (ORCID), organisations (ROR), grants and instruments. Linking them in metadata lets credit and provenance be traced automatically from a paper to its data, software and funding.'],
    checks: [
      { p: r`Each of 3 independent backups has a 10% chance of being lost in a year. What is the chance all three are lost?`, hint: '0.1 cubed.', num: 0.001, tol: 0, why: r`$0.1^3=0.001$, one in a thousand.` },
      { p: r`What does this print?

${py`
n_images, mb_each, copies = 12_000, 25, 3
print(n_images * mb_each * copies / 1000)
`}`, hint: 'Total in GB, counting all copies.', num: 900.0, tol: 0, why: '12,000 × 25 MB = 300 GB per copy; three copies need 900 GB.' },
    ],
    qs: [
      nq('application', r`A study records 40 participants × 3 sessions × 2 hours of video at 2 GB per hour. How many GB is one copy of the raw video?`, 480, 0, r`$40\times3\times2\times2=480$ GB.`, 'Estimating volume'),
      nq('application', `What does this print?

${py`
p = 0.2
print(round(1 - p**2, 2))
`}`, 0.96, 0, 'With two independent copies each lost with probability 0.2, at least one survives with probability 0.96.', 'Redundant copies'),
      nq('application', r`A dataset has postcode (1,000 values), birth year (60 values) and sex (2 values) for 5,000 people. How many possible combinations of these three variables are there?`, 120000, 0, r`$1000\times60\times2=120{,}000$, far more than people, so most combinations are unique and could identify someone.`, 'Re-identification risk'),
      mc('concept', 'Which statement about FAIR data is true?', [
        ['FAIR data can have restricted access, as long as the conditions are clear', 'Correct: Accessible means retrievable under stated conditions, not necessarily open.'],
        ['FAIR data must always be openly downloadable', 'Sensitive data can be FAIR with controlled access.'],
        ['FAIR applies only to genomic data', 'It applies to any research data.'],
        ['FAIR means the data are correct', 'It is about findability and reuse, not correctness.'],
      ], 'FAIR is not the same as open.', 'FAIR principles', 1),
      mc('transfer', 'A student keeps all data on one laptop and a USB stick in the same bag. How many independent copies does the 3-2-1 rule count?', [
        ['Effectively one: both are lost together if the bag is lost', 'Correct: copies must not share a failure.'],
        ['Two', 'They share the same risk.'],
        ['Three', 'There are only two devices.'],
        ['Zero', 'There is at least one copy.'],
      ], 'Independent means not failing together.', 'Backups'),
      mc('interpretation', 'A shared dataset replaces names with participant codes, and the key is kept by the researcher. Under laws like the GDPR, what are these data?', [
        ['Pseudonymised, and still personal data', 'Correct: a key exists that can re-identify people.'],
        ['Anonymous, and free to share', 'Re-identification is possible with the key.'],
        ['Not data at all', 'They are data.'],
        ['Public domain', 'Legal status does not depend on coding alone.'],
      ], 'Pseudonymised data remain personal data.', 'Personal data', 3),
    ],
  },
];
