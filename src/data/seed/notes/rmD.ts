import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Research Methodology Units 7–8: data analysis; interpretation.
 * Every code block and numeric answer is executed or recomputed by
 * docs/verification/research_methodology_check.py.
 */
export const rmD: NoteSpec[] = [
  /* ---------------- Unit 7: Data Analysis ---------------- */
  {
    id: 'rm-u7-7-1',
    title: 'Choosing an Analysis',
    core: r`The analysis follows from three things decided earlier: the **question** (describe, compare, relate, predict), the **design** (independent groups, paired or repeated measures, clusters) and the **variables** (their types and roles). Write it into the protocol before collecting data.

**A first map for common cases.**

| Question | Outcome | Groups / predictor | Typical analysis |
|---|---|---|---|
| Describe | numerical | – | mean (SD) or median (IQR), with a CI |
| Describe | categorical | – | proportions, with CIs |
| Compare 2 independent groups | numerical | categorical | two-sample t-test (or Mann–Whitney) |
| Compare 2 paired measurements | numerical | before/after, matched | paired t-test (or Wilcoxon signed-rank) |
| Compare ≥ 3 groups | numerical | categorical | one-way ANOVA (or Kruskal–Wallis) |
| Association | categorical | categorical | chi-squared test (Fisher’s exact for small counts) |
| Relationship | numerical | numerical | correlation; linear regression |
| Predict a yes/no outcome | binary | any | logistic regression |
| Counts or rates | count | any | Poisson or negative-binomial regression |

Regression models unify most of the table: a t-test is a regression on one binary predictor, ANOVA a regression on categorical predictors. Regression also adjusts for covariates and handles several predictors.

**The design must be respected.** The same numbers analysed as independent and as paired can give very different answers, because pairing removes the variation between individuals:

${py`
import numpy as np
from scipy import stats

before = np.array([142, 155, 131, 168, 150, 139, 161, 147])
after = before - np.array([4, 6, 3, 5, 7, 2, 5, 4])     # each person drops a little
print(round(stats.ttest_ind(before, after).pvalue, 2))   # wrong: treats them as two groups
print(round(stats.ttest_rel(before, after).pvalue, 5))   # right: uses the pairing
# Output:
# 0.45
# 0.0001
`}

**Assumptions.** Every method assumes something: independence (the most important, and the one only design can guarantee), roughly normal residuals for small-sample t-tests, equal variances for classical ANOVA (Welch’s versions relax this), linearity for regression, expected counts ≥ 5 for chi-squared. Check assumptions with plots, not only with tests, and prefer methods that are robust to likely violations.

**Plan, then explore.** The planned (confirmatory) analysis answers the research question. Further analyses are welcome but must be labelled exploratory.`,
    terms: [
      ['Paired design', 'A design in which measurements come in linked pairs (same person, matched units).'],
      ['Parametric test', 'A test that assumes a distributional form, such as normal errors.'],
      ['Non-parametric test', 'A test based on ranks or signs that makes weaker distributional assumptions.'],
      ['Covariate', 'A variable included in an analysis to adjust for its relationship with the outcome.'],
      ['Statistical analysis plan', 'A pre-specified description of the analyses that will answer the research question.'],
      ['Independence assumption', 'The assumption that observations do not influence each other, guaranteed only by design.'],
    ],
    math: [
      [r`t=\frac{\bar d}{s_d/\sqrt{n}}`, 'Paired t statistic on within-pair differences d.'],
      [r`\chi^2=\sum\frac{(O-E)^2}{E},\qquad E=\frac{\text{row total}\times\text{column total}}{N}`, 'Chi-squared statistic for a contingency table.'],
    ],
    example: {
      title: 'Matching analyses to questions',
      q: 'Choose an analysis: (a) Is smoking status (smoker / non-smoker) associated with having asthma (yes / no) in 800 adults? (b) Does reaction time differ between 3 caffeine doses given to different people? (c) Do 30 students score differently on a test before and after a course?',
      a: '(a) Two categorical variables: chi-squared test of independence on the 2 × 2 table, reporting the odds ratio with its CI. (b) Numerical outcome, three independent groups: one-way ANOVA (Welch’s if variances differ), with planned comparisons, or a regression on dose. (c) Paired numerical measurements: paired t-test on the differences (or Wilcoxon signed-rank if the differences are very skewed), reporting the mean change and its CI.',
    },
    pitfall: ['If a parametric test is not significant, try a non-parametric one, and report whichever gives p < 0.05.', 'Choosing the test after seeing results is a form of p-hacking. Decide the test from the design and the data type in advance, and report any sensitivity analysis as such.'],
    extension: ['Mixed-effects models', 'Repeated measures and clustered data (pupils in classes, trials within participants) are now usually analysed with mixed-effects (multilevel) models, which include random effects for each cluster. They handle unbalanced data and missing time points better than repeated-measures ANOVA.'],
    checks: [
      { p: r`In a 2 × 2 table with N = 200, a row total is 80 and a column total is 50. What is the expected count in that cell?`, hint: '80 × 50 / 200.', num: 20, tol: 0, why: r`$E=80\times50/200=20$.` },
      { p: r`What does this print?

${py`
import numpy as np
from scipy import stats
table = np.array([[30, 20], [20, 30]])
chi2, p, dof, expected = stats.chi2_contingency(table, correction=False)
print(round(chi2, 1))
`}`, hint: 'Each expected count is 25.', num: 4.0, tol: 0, why: 'Every cell differs from 25 by 5, so χ² = 4 × 25/25 = 4.0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
diffs = np.array([3, 5, 2, 6, 4])
print(round(diffs.mean() / (diffs.std(ddof=1) / np.sqrt(len(diffs))), 2))
`}`, 5.66, 0, 'Mean difference 4, SD 1.58, SE 0.71, so t ≈ 5.66: a consistent change is a large paired t.', 'Paired t statistic'),
      nq('application', r`A one-way ANOVA compares 4 groups of 10. What are the between-groups and within-groups degrees of freedom? Give the within-groups value.`, 36, 0, r`Between: $k-1=3$; within: $N-k=40-4=36$.`, 'Degrees of freedom'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy import stats
x = np.array([1, 2, 3, 4, 5])
y = np.array([2.1, 3.9, 6.2, 7.8, 10.1])
print(round(stats.linregress(x, y).slope, 2))
`}`, 1.99, 0, 'The least-squares slope is 1.99: y rises by about 2 for each unit of x.', 'Regression'),
      mc('concept', 'Why can the same data give p = 0.45 in an independent-samples test and p < 0.001 in a paired test?', [
        ['Pairing removes the large variation between individuals, leaving the small consistent change', 'Correct.'],
        ['The paired test is always more significant', 'Only when pairs are positively correlated.'],
        ['The independent test uses fewer data', 'Both use all the numbers.'],
        ['One of the tests is wrong for all data', 'Each is right for its own design.'],
      ], 'Analyse the design you ran.', 'Paired versus independent', 1),
      mc('transfer', 'A study records whether each of 500 patients was readmitted (yes/no) and their age, sex and treatment. Which analysis fits?', [
        ['Logistic regression of readmission on treatment, adjusting for age and sex', 'Correct: binary outcome, several predictors.'],
        ['A paired t-test', 'Nothing is paired, and the outcome is binary.'],
        ['Pearson correlation of readmission and treatment', 'Neither variable is continuous.'],
        ['One-way ANOVA of age by readmission', 'That reverses outcome and predictor.'],
      ], 'Binary outcome: logistic regression.', 'Choosing a model'),
      mc('interpretation', 'Pupils from 12 schools were analysed with a t-test as if all 1,200 were independent. What is the main problem?', [
        ['The independence assumption is violated, so standard errors are too small', 'Correct: clustering must be modelled (topic 2.3).'],
        ['The sample is too large for a t-test', 'Large samples are fine.'],
        ['t-tests cannot be used with schools', 'They can, at the right level.'],
        ['Normality fails with 1,200 pupils', 'With large n, normality matters little; independence matters a lot.'],
      ], 'Independence is the assumption that design controls.', 'Assumptions', 3),
    ],
  },
  {
    id: 'rm-u7-7-2',
    title: 'Statistical Inference in Research',
    core: r`Statistical inference quantifies how far a result from a sample can be trusted as a statement about the population. In research reports, three quantities matter most.

**1. The estimate and its uncertainty.** Report the effect (a difference in means, an odds ratio, a regression slope) with a **confidence interval**. A 95% CI is produced by a procedure that captures the true value in 95% of repeated studies; its width shows the precision. Estimation with CIs is more informative than a bare significance verdict (Cumming, 2014).

**2. The effect size.** Standardised effects such as Cohen’s $d=(\bar x_1-\bar x_2)/s_{\text{pooled}}$ allow comparison across studies and power planning (Lakens, 2013), but raw effects in meaningful units (mmHg, marks, days) are often easier to judge.

**3. The p-value, correctly read.** The p-value is the probability, *if the null hypothesis and all model assumptions were true*, of a result at least as extreme as the one observed. It is **not** the probability that the null hypothesis is true, nor the probability the result is due to chance, nor a measure of the size or importance of an effect (Wasserstein and Lazar, 2016; Greenland et al., 2016). p = 0.049 and p = 0.051 are practically the same evidence.

**Multiple comparisons.** Each test at α = 0.05 has a 5% false-positive chance; many tests make some false positives almost certain. Remedies:
- **Bonferroni**: test each of m hypotheses at α/m (controls the chance of *any* false positive; conservative).
- **Holm**: a step-down version, uniformly more powerful than Bonferroni.
- **Benjamini–Hochberg**: controls the **false discovery rate**, the expected share of false positives among the discoveries (Benjamini and Hochberg, 1995): sort the p-values, find the largest k with $p_{(k)}\le k\alpha/m$, and reject the k smallest.

${py`
import numpy as np
from statsmodels.stats.multitest import multipletests

p = np.array([0.001, 0.008, 0.012, 0.030, 0.041, 0.20, 0.45, 0.70])
for method in ('bonferroni', 'holm', 'fdr_bh'):
    reject = multipletests(p, alpha=0.05, method=method)[0]
    print(method, int(reject.sum()))
print(int((p < 0.05).sum()))
# Output:
# bonferroni 1
# holm 1
# fdr_bh 3
# 5
`}

**Researcher degrees of freedom.** Choosing among outcomes, covariates, exclusion rules or stopping points *after* seeing the data can make almost anything significant (Simmons et al., 2011). Even without deliberate fishing, analyses that would have been done differently had the data differed (“the garden of forking paths”, Gelman and Loken, 2014) invalidate nominal p-values. Preregistration (topic 10.3) is the main defence.`,
    terms: [
      ['Confidence interval', 'An interval from a procedure that captures the true parameter in a stated share (e.g. 95%) of repeated samples.'],
      ['p-value', 'The probability, under the null hypothesis and the model, of data at least as extreme as observed.'],
      ['Cohen’s d', 'A standardised mean difference: the difference in means divided by the pooled standard deviation.'],
      ['Family-wise error rate', 'The probability of at least one false positive among a set of tests.'],
      ['False discovery rate', 'The expected proportion of false positives among rejected hypotheses.'],
      ['p-hacking', 'Trying analyses until a significant result appears, and reporting it as if planned.'],
    ],
    math: [
      [r`\bar x\pm t_{0.975,\,n-1}\,\frac{s}{\sqrt n}`, '95% confidence interval for a mean.'],
      [r`p_{(k)}\le\frac{k}{m}\,q`, 'Benjamini–Hochberg: reject the k smallest p-values for the largest k meeting this, at FDR level q.'],
    ],
    example: {
      title: 'Writing a result well',
      q: 'Improve: “The intervention was significant (p < 0.05).”',
      a: '“Participants in the intervention group scored on average 4.2 points higher on the 40-point test than controls (95% CI 1.1 to 7.3; d = 0.45; p = 0.008).” This gives the direction, size in meaningful units, precision, a standardised effect and the exact p-value, so readers can judge importance as well as compatibility with chance.',
    },
    pitfall: ['p = 0.03 means there is a 3% chance the null hypothesis is true.', 'The p-value is computed assuming the null is true; it cannot be the probability that the null is true. That probability depends also on the prior plausibility of the hypothesis and the power of the study (topic 1.3).'],
    extension: ['Bayesian estimation', 'Bayesian analysis combines a prior distribution with the likelihood of the data to give a posterior distribution for the effect, from which one can state, for example, the probability that the effect exceeds a clinically important size. Bayes factors compare how well two hypotheses predict the data.'],
    checks: [
      { p: r`With 20 independent tests and Bonferroni correction at family-wise α = 0.05, what threshold does each test use?`, hint: 'α/m.', num: 0.0025, tol: 0, why: '0.05/20 = 0.0025.' },
      { p: r`What does this print?

${py`
import numpy as np
x = np.array([12.0, 15.0, 11.0, 14.0, 13.0])
y = np.array([10.0, 11.0, 9.0, 12.0, 8.0])
sp = np.sqrt((x.var(ddof=1) + y.var(ddof=1)) / 2)
print(round((x.mean() - y.mean()) / sp, 2))
`}`, hint: 'Equal group sizes: pooled SD is the root mean of the variances.', num: 1.9, tol: 0, why: 'Difference 3, pooled SD 1.58, so d ≈ 1.9, a very large standardised effect.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from scipy import stats
x = np.array([5.1, 4.8, 5.6, 5.0, 5.3, 4.9, 5.4, 5.2])
half = stats.t.ppf(0.975, len(x) - 1) * x.std(ddof=1) / np.sqrt(len(x))
print(round(half, 2))
`}`, 0.22, 0, 'The half-width of the 95% CI is t(0.975, 7) × s/√n ≈ 2.36 × 0.26/2.83 ≈ 0.22.', 'Confidence interval'),
      nq('application', `What does this print?

${py`
import numpy as np
from statsmodels.stats.multitest import multipletests
p = np.array([0.01, 0.02, 0.03, 0.04, 0.05])
print(int(multipletests(p, alpha=0.05, method='fdr_bh')[0].sum()))
`}`, 5, 0, 'The largest p (0.05) meets 5/5 × 0.05, so Benjamini–Hochberg rejects all five; Bonferroni (threshold 0.01) would reject only one.', 'False discovery rate'),
      nq('application', r`A study runs 14 independent tests of true null hypotheses at α = 0.05. What is the probability (two decimals) of at least one false positive?`, 0.51, 0.005, r`$1-0.95^{14}=0.512$: more likely than not.`, 'Family-wise error'),
      mc('concept', 'Which statement about a p-value of 0.03 is correct?', [
        ['If there were no effect and the model held, data this extreme would occur about 3% of the time', 'Correct.'],
        ['There is a 3% chance the null hypothesis is true', 'A common misreading.'],
        ['There is a 97% chance the effect is real', 'Also a misreading.'],
        ['The effect is large', 'p-values do not measure size.'],
      ], 'p is computed assuming the null.', 'Reading p-values', 1),
      mc('transfer', 'A genomics study tests 10,000 genes for differential expression. Which correction is most appropriate if the goal is a list of candidates for follow-up?', [
        ['Control the false discovery rate (Benjamini–Hochberg)', 'Correct: it accepts some false positives in exchange for power, with their expected share controlled.'],
        ['No correction', 'About 500 false positives would be expected by chance.'],
        ['Bonferroni at 0.05/10,000', 'Valid but so strict that many real effects would be missed.'],
        ['Test only the genes that look different in a plot', 'Selecting by eye then testing is p-hacking.'],
      ], 'FDR suits screening many hypotheses.', 'Multiple testing'),
      mc('interpretation', 'Study A reports p = 0.04; study B of the same effect reports p = 0.06. What should be concluded?', [
        ['The two studies give very similar evidence; the difference between them is not itself significant', 'Correct: the 0.05 line is arbitrary.'],
        ['Study A found an effect and study B found none', 'That treats a continuous measure as a verdict.'],
        ['The studies contradict each other', 'Their estimates may be almost identical.'],
        ['Study B is flawed', 'Nothing suggests that.'],
      ], 'Compare estimates and intervals, not verdicts.', 'Significance thresholds', 3),
    ],
  },
  {
    id: 'rm-u7-7-3',
    title: 'Qualitative Analysis',
    core: r`Qualitative analysis turns large amounts of text, talk or observation into a structured, defensible account of patterns of meaning. It is systematic, not impressionistic.

**Thematic analysis** (Braun and Clarke, 2006) proceeds in six phases, moving back and forth:
1. **Familiarise** yourself with the data: transcribe, read and re-read, note initial ideas.
2. **Generate initial codes**: label features of the data relevant to the question, across the whole dataset.
3. **Search for themes**: collate codes into candidate themes, patterns of shared meaning.
4. **Review themes**: check them against the coded extracts and the whole dataset; split, merge or discard.
5. **Define and name themes**: say what each theme is about and what it is not.
6. **Produce the report**: a coherent account with vivid extracts that support each claim.

**Coding.** *Inductive* coding builds codes from the data; *deductive* coding applies codes from theory or earlier work. A **codebook** defines each code with inclusion and exclusion rules and an example. **Memos** record the analyst’s thinking as it develops, which makes the analysis traceable.

**Related approaches.** *Qualitative content analysis* (Hsieh and Shannon, 2005) systematically categorises text and may count categories; *grounded theory* uses constant comparison to build theory; *interpretative phenomenological analysis* examines how individuals make sense of experience; *framework analysis* charts data into a matrix of cases by themes.

**Rigour.** Qualitative quality is judged by criteria such as credibility, transferability, dependability and confirmability, or by Tracy’s (2010) “big-tent” criteria (worthy topic, rich rigour, sincerity, credibility, resonance, significant contribution, ethics, meaningful coherence). Practices that support it: an audit trail; **reflexivity** (stating how the researcher’s position may shape the analysis); negative-case analysis; member checking; and, in some traditions, double coding with discussion of disagreements. Agreement between coders can be quantified, though whether it should be depends on the approach:

${py`
from collections import Counter

# Codes assigned to 12 interview segments by two coders
coder_a = ['cost', 'time', 'cost', 'trust', 'time', 'cost', 'trust', 'time', 'cost', 'time', 'trust', 'cost']
coder_b = ['cost', 'time', 'trust', 'trust', 'time', 'cost', 'trust', 'cost', 'cost', 'time', 'trust', 'cost']
n = len(coder_a)
p_o = sum(a == b for a, b in zip(coder_a, coder_b)) / n
ca, cb = Counter(coder_a), Counter(coder_b)
p_e = sum(ca[c] * cb[c] for c in ca) / n**2
print(Counter(coder_a).most_common(1)[0], round(p_o, 2), round((p_o - p_e) / (1 - p_e), 2))
# Output:
# ('cost', 5) 0.83 0.75
`}

Counting how often a code occurs can help describe the data, but a theme’s importance is not just its frequency: one participant’s account of a rare but serious event can matter more than a common complaint.`,
    terms: [
      ['Code', 'A short label attached to a segment of data that captures a feature relevant to the question.'],
      ['Theme', 'A pattern of shared meaning across the data, organised around a central idea.'],
      ['Codebook', 'A list of codes with definitions, inclusion and exclusion rules, and examples.'],
      ['Memo', 'A note written during analysis recording ideas, decisions and questions.'],
      ['Reflexivity', 'Critical reflection on how the researcher’s background and position shape the research.'],
      ['Audit trail', 'A record of decisions and steps that lets others follow how conclusions were reached.'],
    ],
    math: [
      [r`\kappa=\frac{p_o-p_e}{1-p_e}`, 'Inter-coder agreement corrected for chance (as in topic 5.4).'],
      [r`\text{coverage}=\frac{\text{participants mentioning a theme}}{\text{all participants}}`, 'A descriptive share, useful but not a measure of a theme’s importance.'],
    ],
    example: {
      title: 'From quotations to a theme',
      q: 'Three nurses say: “I cry in the car before I go home.” “You learn to switch off, otherwise you’d break.” “We have a coffee after a death; it’s the only time we talk about it.” Suggest codes and a theme.',
      a: 'Codes: private release of emotion; emotional detachment as protection; informal peer debriefing. Candidate theme: “Managing grief out of sight”: nurses handle the emotional cost of deaths privately or informally, because there is no formal space for it. The theme interprets across codes and points to an implication (structured debriefing), and the report would illustrate it with extracts and note any nurses who described it differently.',
    },
    pitfall: ['Themes “emerge” from the data on their own.', 'Themes are built by the analyst through active, interpretive work. Saying they “emerged” hides the decisions made; reflexive, transparent analysis states how they were developed.'],
    extension: ['Computer-assisted analysis', 'Software such as NVivo, ATLAS.ti or the open-source Taguette and QualCoder stores transcripts, codes and memos, and retrieves all segments with a code. It organises the work; it does not do the interpretation.'],
    checks: [
      { p: r`Two coders agree on 40 of 50 segments, and chance agreement is 0.4. What is kappa?`, hint: 'p_o = 0.8.', num: 0.67, tol: 0.005, why: r`$(0.8-0.4)/(1-0.4)=0.667$.` },
      { p: r`What does this print?

${py`
mentions = {'P1': ['cost', 'time'], 'P2': ['time'], 'P3': ['cost', 'trust'], 'P4': ['time', 'trust'], 'P5': ['time']}
print(sum('time' in codes for codes in mentions.values()) / len(mentions))
`}`, hint: 'How many participants mention “time”?', num: 0.8, tol: 0, why: '4 of 5 participants (0.8) mention time.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
segments = ['cost', 'time', 'cost', 'trust', 'cost', 'time', 'other', 'cost']
print(segments.count('cost') / len(segments))
`}`, 0.5, 0, '4 of 8 coded segments (0.5) are coded “cost”.', 'Code frequencies'),
      nq('application', r`A study plans 18 interviews of 45 minutes each. Transcription takes about 4 hours per hour of audio. How many hours of transcription is that?`, 54, 0, r`$18\times0.75=13.5$ hours of audio, $\times4=54$ hours.`, 'Planning analysis time'),
      nq('application', r`Two coders agree on 90% of segments, and chance agreement is 0.6. What is kappa?`, 0.75, 0.0001, r`$(0.9-0.6)/0.4=0.75$.`, 'Inter-coder agreement'),
      mc('concept', 'What distinguishes a theme from a code?', [
        ['A theme is a broader pattern of meaning that organises several codes around a central idea', 'Correct.'],
        ['A theme is any code mentioned by more than half the participants', 'Frequency alone does not make a theme.'],
        ['Codes come from theory and themes from data', 'Both can be inductive or deductive.'],
        ['There is no difference', 'Codes label data; themes interpret across them.'],
      ], 'Codes label; themes interpret.', 'Codes and themes', 1),
      mc('transfer', 'An analyst who is herself a former teacher is interviewing teachers about burnout. What practice best addresses how this may shape the analysis?', [
        ['Keep a reflexive journal and state her position and its possible influence in the report', 'Correct: reflexivity makes the influence visible.'],
        ['Hide her background from readers', 'That reduces transparency.'],
        ['Refuse to analyse the data', 'Insider knowledge can also be a strength.'],
        ['Count codes instead of interpreting them', 'Counting does not remove interpretation.'],
      ], 'Make the researcher visible.', 'Reflexivity'),
      mc('interpretation', 'A report says “most participants” felt supported but quotes only two people. What is missing for a reader to judge the claim?', [
        ['Evidence of how widespread the view was, and of contrary or negative cases', 'Correct: claims should be traceable to the data.'],
        ['A p-value', 'Not appropriate for this kind of claim.'],
        ['A larger sample size', 'The issue is transparency about the existing data.'],
        ['Nothing; two quotations are enough', 'They illustrate but do not show prevalence.'],
      ], 'Show how claims rest on the data.', 'Quality in qualitative reports', 3),
    ],
  },
  {
    id: 'rm-u7-7-4',
    title: 'Visualising Results',
    core: r`A figure should let a reader see the data and the answer to the question, honestly and quickly.

**Show the data.** Bar charts of means hide the distribution: very different datasets (skewed, bimodal, with outliers or few points) produce the same bars (Weissgerber et al., 2015). For small samples, plot every point (dot or strip plots), adding a summary on top; for larger ones, use box plots, violin plots or histograms. Show pairing with lines joining each unit’s measurements.

**Know your error bars.** They can mean three different things, and the legend must say which:
- **SD**: spread of the data. Does not shrink with n.
- **SE** = SD/√n: precision of the mean. Shrinks with n; often too small to judge anything by eye.
- **95% CI** ≈ mean ± $t\times$SE: an interval estimate. Usually the most useful for inference.

${py`
import numpy as np
from scipy import stats

x = np.array([4.1, 5.3, 3.8, 6.2, 5.0, 4.6, 5.8, 4.4, 5.1, 4.9])
sd = x.std(ddof=1)
se = sd / np.sqrt(len(x))
ci_half = stats.t.ppf(0.975, len(x) - 1) * se
print(round(sd, 2), round(se, 2), round(ci_half, 2))
# Output:
# 0.74 0.23 0.53
`}

The same data give bars of 0.74, 0.23 or 0.53 depending on the choice. Never compare SE bars by eye to judge significance.

**Perception.** People judge position along a common scale most accurately, then length, then angle and area, and colour saturation least (Cleveland and McGill, 1984). Hence: prefer dot and bar positions to pie charts; align panels that should be compared; start bar charts at zero (because bar length encodes value), while dot and line charts need not.

**Clarity.** Label axes with quantity and unit; keep text readable at final size; remove chart junk; use colour sparingly and accessibly, avoiding red–green contrasts and rainbow colour maps, which distort data (Crameri et al., 2020). Make each figure understandable from its legend alone (topic 9.2). Rougier et al. (2014) give ten simple rules for better figures.

**Integrity.** Do not truncate axes to exaggerate differences, stretch aspect ratios to steepen trends, or show only favourable subsets. Image data (blots, micrographs) must not be selectively edited; adjustments must apply to the whole image and be declared.`,
    terms: [
      ['Standard deviation (SD)', 'A measure of the spread of individual observations.'],
      ['Standard error (SE)', 'The standard deviation of an estimate across repeated samples; for a mean, SD/√n.'],
      ['Error bar', 'A line showing variability or uncertainty around a plotted value; must be defined in the legend.'],
      ['Dot plot', 'A plot showing each observation as a point, often with a summary statistic.'],
      ['Chart junk', 'Visual elements that do not convey data, such as 3-D effects and heavy grids.'],
      ['Perceptual accuracy', 'How precisely readers can decode values from a visual encoding.'],
    ],
    math: [
      [r`\text{SE}=\frac{\text{SD}}{\sqrt n}`, 'Standard error of a mean.'],
      [r`\text{CI}_{95}\approx\bar x\pm t_{0.975,n-1}\,\text{SE}`, 'Confidence interval for a mean.'],
    ],
    example: {
      title: 'Redesigning a bar chart',
      q: 'A paper shows two bars (control 5.0, treated 6.0) with SE bars, n = 6 per group, y-axis from 4.5 to 6.5. What would you change?',
      a: 'Plot the 12 individual points as dots for each group with the means and 95% CIs on top; with n = 6, readers should see every value. If bars are kept, start the axis at zero, because the truncated axis makes a 20% difference look like a fourfold one. State in the legend what the error bars show and the sample size per group.',
    },
    pitfall: ['If SE bars do not overlap, the difference is significant; if they overlap, it is not.', 'Overlap of SE bars, or of CIs, is not a reliable test. Non-overlapping 95% CIs imply p < 0.05, but overlapping ones can still go with p < 0.05. Show the CI of the difference, or test it.'],
    extension: ['Estimation plots', 'An estimation (Gardner–Altman) plot shows all data points for two groups and, on a second axis, the mean difference with its bootstrap confidence interval. It puts the effect size, not the p-value, at the centre of the figure.'],
    checks: [
      { p: r`A sample has SD 12 and n = 36. What is the SE of the mean?`, hint: 'SD/√n.', num: 2, tol: 0, why: '12/6 = 2.' },
      { p: r`What does this print?

${py`
import numpy as np
sd = 10.0
for n in (25, 100):
    se = sd / np.sqrt(n)
print(se)
`}`, hint: 'The last value of se.', num: 1.0, tol: 0, why: 'For n = 100, SE = 10/10 = 1.0. Quadrupling n halves the SE while the SD stays 10.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from scipy import stats
print(round(stats.t.ppf(0.975, 4), 2))
`}`, 2.78, 0, 'With n = 5 (4 df), the 95% CI uses t = 2.78, not 1.96: small samples need wider intervals.', 'The t multiplier'),
      nq('application', r`A bar chart axis starts at 90. Bars show 95 and 100. How many times longer is the second bar than the first, as drawn?`, 2, 0, r`Drawn lengths are 5 and 10, a ratio of 2, though the values differ by about 5%.`, 'Truncated axes'),
      nq('application', r`A mean is 50 with SE 2 and n = 100. What is the SD?`, 20, 0, r`SD $=\text{SE}\times\sqrt n=2\times10=20$.`, 'SD from SE'),
      mc('concept', 'Which error bar shows the spread of individual observations?', [
        ['Standard deviation', 'Correct.'],
        ['Standard error', 'SE shows the precision of the mean.'],
        ['95% confidence interval', 'A CI is about the estimate.'],
        ['Range of the means', 'Not a standard error bar.'],
      ], 'SD for spread; SE or CI for the estimate.', 'Error bars', 1),
      mc('transfer', 'You measured blood pressure before and after treatment in 12 people. Which figure shows the data best?', [
        ['Each person’s two values as points joined by a line, with the mean change and its CI', 'Correct: it shows pairing, individual responses and the effect.'],
        ['Two bars of the means with SE bars', 'Hides the pairing and the individual changes.'],
        ['A pie chart of the means', 'Pie charts do not show this kind of data.'],
        ['A 3-D bar chart', 'Adds distortion without information.'],
      ], 'Show the design in the figure.', 'Paired data plots'),
      mc('interpretation', 'Two groups’ means with SE error bars overlap slightly. What can you conclude about significance?', [
        ['Nothing reliable from the overlap; look at the CI of the difference or the test', 'Correct.'],
        ['The difference is not significant', 'Overlapping SE bars can go with p < 0.05 or not.'],
        ['The difference is significant', 'Not necessarily.'],
        ['The data are wrong', 'Overlap says nothing about errors.'],
      ], 'Do not test by eyeballing error bars.', 'Reading error bars', 3),
    ],
  },

  /* ---------------- Unit 8: Interpretation ---------------- */
  {
    id: 'rm-u8-8-1',
    title: 'Results versus Discussion',
    core: r`A research report keeps **what was found** apart from **what it means**.

**Results** report findings, in the order of the research questions, without interpretation:
- participant flow and characteristics (how many were approached, eligible, included, lost);
- the planned analyses first, with estimates, CIs and exact p-values;
- secondary and exploratory analyses, labelled as such;
- all outcomes that were planned, including null ones.
Results use the past tense and neutral language: “Mean scores were 4.2 points higher (95% CI 1.1 to 7.3)”, not “the intervention dramatically improved learning”.

**Discussion** interprets:
1. **Main finding** in one or two sentences, answering the research question.
2. **Comparison** with previous studies: agreement, disagreement and possible reasons.
3. **Explanations and mechanisms**, offered as possibilities, not established facts.
4. **Strengths and limitations** (topic 8.2).
5. **Implications** for practice, policy or theory, proportionate to the evidence.
6. **Future research**: specific next questions, not just “more research is needed”.

**Spin** is reporting that makes results look more favourable than they are: emphasising a significant secondary outcome when the primary was null, describing a non-significant trend as “approaching significance”, or recommending practice changes from an observational association. It is common in abstracts and press releases; read results, not just conclusions.

**Recovering numbers from a report.** Readers often need the SE or p-value that a paper did not give. For a ratio measure the CI is symmetric on the log scale; for a difference, on the original scale. From a 95% CI, $\text{SE}\approx(\text{upper}-\text{lower})/(2\times1.96)$, $z=\text{estimate}/\text{SE}$ and $p=2(1-\Phi(|z|))$ (Altman and Bland, 2011):

${py`
import math
from scipy.stats import norm

# Reported: odds ratio 1.80, 95% CI 1.20 to 2.70
log_or = math.log(1.80)
se = (math.log(2.70) - math.log(1.20)) / (2 * 1.96)
z = log_or / se
print(round(se, 3), round(z, 2), round(2 * norm.sf(abs(z)), 4))
# Output:
# 0.207 2.84 0.0045
`}`,
    terms: [
      ['Results section', 'The part of a report that presents findings without interpretation.'],
      ['Discussion section', 'The part of a report that interprets findings, compares them with other work and states implications and limitations.'],
      ['Spin', 'Reporting that distorts the interpretation of results to make them seem more favourable.'],
      ['Participant flow', 'The numbers of units approached, enrolled, allocated, followed up and analysed.'],
      ['Exploratory analysis', 'Analysis not specified in advance, which generates rather than tests hypotheses.'],
      ['Implication', 'What the findings mean for practice, policy or theory, given their strength.'],
    ],
    math: [
      [r`\text{SE}\approx\frac{U-L}{2\times1.96}`, 'Standard error from a 95% CI (on the scale where it is symmetric).'],
      [r`p=2\,\big(1-\Phi(|\hat\theta/\text{SE}|)\big)`, 'Two-sided p-value from an estimate and its SE (normal approximation).'],
    ],
    example: {
      title: 'Separating result from interpretation',
      q: 'Rewrite as a results sentence and a discussion sentence: “Our innovative app hugely reduced anxiety (p = 0.04), proving digital therapy works.”',
      a: 'Results: “At 8 weeks, mean anxiety scores were 2.1 points lower in the app group than in the waiting-list group (95% CI 0.1 to 4.1; p = 0.04).” Discussion: “The app produced a small reduction in anxiety compared with no treatment; the confidence interval includes effects too small to matter clinically, and the comparison with a waiting list cannot separate the app’s content from attention and expectation. A trial against an active control is needed.”',
    },
    pitfall: ['A non-significant primary outcome means the study failed, so lead with the significant secondary outcome.', 'The primary outcome answers the research question, whatever its result. Leading with secondary outcomes is spin; a well-estimated null result is a valid and useful finding.'],
    extension: ['Structured discussions', 'Some journals ask for a structured discussion (statement of principal findings, strengths and weaknesses, comparison with other studies, meaning, unanswered questions). The structure discourages overstated conclusions and ensures limitations are discussed.'],
    checks: [
      { p: r`A reported mean difference is 6.0 with 95% CI 2.0 to 10.0. What is the approximate SE? (Two decimals.)`, hint: 'Width ÷ 3.92.', num: 2.04, tol: 0.005, why: '8/3.92 = 2.04.' },
      { p: r`What does this print?

${py`
from scipy.stats import norm
est, se = 6.0, 2.04
print(round(2 * norm.sf(est / se), 4))
`}`, hint: 'z is about 2.94.', num: 0.0033, tol: 0, why: 'z = 2.94, so p ≈ 0.003.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
lo, hi = 0.50, 0.98
print(round(math.exp((math.log(lo) + math.log(hi)) / 2), 2))
`}`, 0.7, 0, 'A ratio CI is symmetric on the log scale, so the point estimate is the geometric mean of the limits: √(0.5 × 0.98) = 0.70.', 'Ratio estimates'),
      nq('application', r`A trial reports a risk difference of −0.05 with SE 0.02. What is z (one decimal, as a positive number)?`, 2.5, 0, r`$0.05/0.02=2.5$, so p ≈ 0.012.`, 'z from estimate and SE'),
      nq('application', r`Of 400 people approached, 300 were eligible, 240 consented and 210 completed. What percentage of those who consented completed?`, 87.5, 0.05, r`$210/240=0.875$, i.e. 87.5%.`, 'Participant flow'),
      mc('concept', 'Which sentence belongs in a Results section?', [
        ['The mean reaction time was 34 ms shorter in the caffeine condition (95% CI 12 to 56 ms).', 'Correct: a finding, with no interpretation.'],
        ['Caffeine probably speeds reactions by increasing arousal.', 'An explanation: Discussion.'],
        ['These findings suggest coffee before exams.', 'An implication: Discussion.'],
        ['Previous studies found similar effects.', 'Comparison with literature: Discussion.'],
      ], 'Results report; Discussion interprets.', 'Results versus discussion', 1),
      mc('transfer', 'An abstract says a drug “showed a trend towards benefit (p = 0.09)” and recommends wider use. What is this?', [
        ['Spin: an inconclusive result presented as supporting a recommendation', 'Correct.'],
        ['Appropriate caution', 'A recommendation is not cautious.'],
        ['A correct reading of p = 0.09', 'p = 0.09 does not show benefit.'],
        ['A Type I error', 'No null was rejected.'],
      ], 'Recommendations must match the evidence.', 'Spin'),
      mc('interpretation', 'A study’s discussion explains the finding by a mechanism it did not measure. How should the reader treat it?', [
        ['As a plausible hypothesis for future testing, not a result', 'Correct.'],
        ['As established by the study', 'The mechanism was not measured.'],
        ['As evidence of misconduct', 'Speculation is normal if labelled.'],
        ['As irrelevant', 'Proposed mechanisms guide future work.'],
      ], 'Explanations in a discussion are hypotheses.', 'Interpretation', 3),
    ],
  },
  {
    id: 'rm-u8-8-2',
    title: 'Limitations',
    core: r`Every study has limitations. A good limitations section is **specific** (what exactly), **directional** (would it make the effect look larger or smaller?) and, where possible, **quantified** (by how much?). “The sample was small” helps no one; “with 40 participants the study could detect only large effects; the CI (−1 to 9 points) includes both no effect and an effect twice our estimate” does.

**Kinds of bias to consider** (Sackett, 1979, catalogued dozens):
- **Selection bias**: who entered or stayed in the study differs from the target population or between groups (volunteers, loss to follow-up).
- **Information (measurement) bias**: errors in measuring exposure or outcome, especially if they differ between groups (recall bias, unblinded assessment).
- **Confounding**: a third variable explains the association.
- **Reporting bias**: selective reporting of outcomes or analyses.

**Random error versus bias.** Random error shrinks with sample size and is shown by the CI; bias does not shrink with sample size and is not in the CI. Limitations sections should address both, but bias is usually the more important.

**Sensitivity analyses** test whether conclusions survive different reasonable choices: other exclusion rules, other handling of missing data, other model specifications. A bounding analysis asks what results would be under extreme assumptions about the missing data.

**How strong would a confounder have to be?** The **E-value** (VanderWeele and Ding, 2017) is the minimum strength of association, on the risk-ratio scale, that an unmeasured confounder would need with both exposure and outcome to explain away an observed risk ratio RR: $E=\text{RR}+\sqrt{\text{RR}(\text{RR}-1)}$.

${py`
import math

def e_value(rr):
    rr = max(rr, 1 / rr)          # use the ratio above 1
    return rr + math.sqrt(rr * (rr - 1))

for rr in (1.3, 2.0, 4.0):
    print(rr, round(e_value(rr), 2))
# Output:
# 1.3 1.92
# 2.0 3.41
# 4.0 7.46
`}

An observed RR of 1.3 could be explained away by a moderate confounder (associated with RR ≈ 1.9 with both exposure and outcome); an RR of 4 would need a very strong one. The E-value does not say such a confounder exists, only how strong it would have to be.

**Limitations and strengths together.** State what the design does well (randomisation, blinded assessment, pre-registration, a validated measure) and what it cannot do. Then say what this means for the conclusions.`,
    terms: [
      ['Limitation', 'A feature of a study that restricts the validity or generalisability of its conclusions.'],
      ['Selection bias', 'Distortion from how participants are selected into, or retained in, a study.'],
      ['Information bias', 'Distortion from errors in measuring exposures or outcomes.'],
      ['Recall bias', 'Differential accuracy of remembered exposures between groups, e.g. cases and controls.'],
      ['Sensitivity analysis', 'Repeating an analysis under different reasonable assumptions to test robustness.'],
      ['E-value', 'The minimum strength of association an unmeasured confounder would need to explain away an observed effect.'],
    ],
    math: [
      [r`E=\text{RR}+\sqrt{\text{RR}\,(\text{RR}-1)}`, 'E-value for an observed risk ratio RR > 1.'],
      [r`\hat p_{\text{worst}}=\frac{x}{n},\qquad \hat p_{\text{best}}=\frac{x+m}{n}`, 'Bounds for a proportion when m of n outcomes are missing and x are observed successes.'],
    ],
    example: {
      title: 'Writing one good limitation',
      q: 'A case–control study of mobile-phone use and brain tumours relied on patients’ memory of their phone use. Write the limitation properly.',
      a: '“Phone use was self-reported after diagnosis. Patients with tumours may recall or report their past use differently from controls, for example over-reporting use on the side of the tumour (recall bias). This would bias the odds ratio away from 1, so the modest association we observed (OR 1.2, 95% CI 0.9 to 1.6) may overstate any true effect. Records of phone use from network operators would avoid this problem.”',
    },
    pitfall: ['The more limitations you list, the more honest the paper.', 'A long, generic list hides the few limitations that matter. Pick the ones that could change the conclusion, explain their direction and size, and say how future work could address them.'],
    extension: ['Quantitative bias analysis', 'Instead of describing biases in words, quantitative bias analysis models them: it assumes plausible values for sensitivity and specificity of measurement, or for the strength of an unmeasured confounder, and recomputes the effect, often across a distribution of assumptions.'],
    checks: [
      { p: r`What is the E-value for an observed risk ratio of 3? (Two decimals.)`, hint: '3 + √(3 × 2).', num: 5.45, tol: 0.005, why: r`$3+\sqrt6=5.45$.` },
      { p: r`What does this print?

${py`
import math
rr = 1 / 0.5                      # a protective RR of 0.5, inverted
print(round(rr + math.sqrt(rr * (rr - 1)), 2))
`}`, hint: 'Invert protective risk ratios first.', num: 3.41, tol: 0, why: 'For RR = 0.5, use 2: E = 2 + √2 = 3.41.' },
    ],
    qs: [
      nq('application', r`In a study of 100 people, 60 improved, 30 did not and 10 were lost. What is the best-case proportion improved (all lost counted as improved)?`, 0.7, 0, r`$(60+10)/100=0.7$; the worst case is $60/100=0.6$.`, 'Bounding missing data'),
      nq('application', `What does this print?

${py`
import math
rr = 1.5
print(round(rr + math.sqrt(rr * (rr - 1)), 2))
`}`, 2.37, 0, 'E = 1.5 + √0.75 = 2.37: a confounder associated with both exposure and outcome by a risk ratio of 2.37 could explain the result away.', 'E-value'),
      nq('application', r`A survey of 1,000 had a 30% response rate, and 70% of responders favour a policy. If every non-responder opposed it, what share of the sample would favour it?`, 0.21, 0.0001, r`$0.3\times0.7=0.21$: the bounds are 0.21 to 0.91, showing how much non-response can matter.`, 'Non-response bounds'),
      mc('concept', 'Why does a larger sample not fix selection bias?', [
        ['Bias is a systematic error that is repeated with every additional participant', 'Correct: n reduces random error, not bias.'],
        ['Larger samples always remove bias', 'They do not.'],
        ['Selection bias only exists in small samples', 'It exists at any size.'],
        ['Confidence intervals widen with n', 'They narrow.'],
      ], 'More of the wrong sample is still the wrong sample.', 'Bias versus random error', 1),
      mc('transfer', 'In a trial, 30% of the treatment group but 5% of the control group dropped out, mostly due to side effects. What limitation should be discussed?', [
        ['Differential attrition, which may bias the comparison; report an analysis of all randomised participants and sensitivity analyses', 'Correct.'],
        ['The sample was too large', 'Not the issue.'],
        ['Recall bias', 'Nothing involves memory.'],
        ['The control group was too small', 'The issue is who left.'],
      ], 'Unequal drop-out threatens internal validity.', 'Attrition'),
      mc('interpretation', 'An observational study reports RR = 1.2 with an E-value of 1.69. What is the best reading?', [
        ['A fairly modest unmeasured confounder could explain the association, so causal claims should be cautious', 'Correct.'],
        ['The association is certainly causal', 'The E-value shows it is fragile.'],
        ['A confounder of strength 1.69 has been found', 'The E-value is hypothetical.'],
        ['The study has no limitations', 'Every study has some.'],
      ], 'Small effects are easy to explain away.', 'Interpreting E-values', 3),
    ],
  },
  {
    id: 'rm-u8-8-3',
    title: 'Drawing Conclusions',
    core: r`A conclusion should say exactly as much as the evidence supports, and no more.

**Match the claim to the design.**
- From a randomised experiment: “X *caused* a change in Y, in these conditions.”
- From an observational study: “X *was associated with* Y; this may reflect a causal effect, confounding or reverse causation.” Causal language (“affects”, “leads to”, “reduces”) needs causal design or explicit causal reasoning.
- From a qualitative study: “Participants *described*…”; insights may transfer to similar settings, as argued from context.

**Match the claim to the population.** Results generalise to the population sampled, and further only with argument. A drug trial in men aged 40–65 says little directly about women over 80.

**Statistical versus practical significance.** With a large enough sample, tiny effects become significant; with a small sample, important effects may not. Judge effects against a **minimal important difference** decided in advance:

${py`
import numpy as np
from scipy import stats

rng = np.random.default_rng(4)
n = 200_000
a = rng.normal(100.0, 15, n)
b = rng.normal(100.3, 15, n)       # a 0.3-point difference on an IQ-like scale
res = stats.ttest_ind(b, a)
print(round(b.mean() - a.mean(), 2), res.pvalue < 0.001)
# Output:
# 0.2 True
`}

The difference is highly significant and practically negligible.

**Absence of evidence.** A non-significant result is not evidence of no effect unless the CI rules out effects that would matter (topic 4.1).

**Single studies and the body of evidence.** One study rarely settles a question. Conclusions gain strength through replication, consistency across methods (triangulation), dose–response and plausible mechanisms (Hill, 1965), and the absence of a better explanation. State how the new result changes, or does not change, what was known.

**A checklist for conclusions.** Does the conclusion answer the research question? Is it limited to the population and conditions studied? Is causal language justified by the design? Are effect sizes and uncertainty reflected (“small”, “uncertain”)? Are alternative explanations acknowledged? Would the authors accept the same conclusion if the result had gone the other way?`,
    terms: [
      ['Conclusion', 'The answer to the research question that the evidence supports, with its scope.'],
      ['Generalisability', 'The extent to which findings apply beyond the studied sample and setting.'],
      ['Minimal important difference', 'The smallest change in an outcome that people would consider meaningful.'],
      ['Practical significance', 'Whether an effect is large enough to matter, regardless of its p-value.'],
      ['Triangulation', 'Combining different methods or data sources with different biases to address one question.'],
      ['Reverse causation', 'When the presumed outcome actually causes the presumed exposure.'],
    ],
    math: [
      [r`z=\frac{\Delta}{\sigma\sqrt{2/n}}`, 'For a fixed true difference Δ, z grows with √n: any non-zero effect becomes significant with enough data.'],
      [r`n\approx\frac{2(z_{1-\alpha/2}+z_{1-\beta})^2\sigma^2}{\Delta^2}`, 'Sample size per group to detect a difference Δ.'],
    ],
    example: {
      title: 'Overreaching conclusions',
      q: 'A survey of 2,000 adults finds that those who eat breakfast daily have lower BMI (difference 0.8 kg/m², 95% CI 0.4 to 1.2). The conclusion reads: “Eating breakfast causes weight loss; everyone should eat breakfast.” Rewrite it.',
      a: '“Adults who reported eating breakfast daily had a slightly lower BMI on average. Because the data are cross-sectional and observational, this association may reflect other differences between breakfast eaters and others (for example, overall diet, activity or health), or reverse causation, and does not show that eating breakfast causes weight loss. Randomised trials of breakfast and weight would be needed before recommending it for weight control.”',
    },
    pitfall: ['A significant result with a large sample is important.', 'Significance in a huge sample says only that the effect is probably not exactly zero. Whether it matters depends on its size relative to what is meaningful in context.'],
    extension: ['Target trial emulation', 'Observational analyses can be designed to mimic the randomised trial one would like to run (the “target trial”), with explicit eligibility, time zero, treatment strategies and outcomes. This makes causal assumptions explicit and avoids common design errors such as immortal-time bias.'],
    checks: [
      { p: r`A study finds a mean difference of 1.5 points (95% CI 0.5 to 2.5). The minimal important difference is 5 points. Is the effect practically important? Answer 1 for yes or 0 for no.`, hint: 'Compare the whole CI with 5.', num: 0, tol: 0, why: 'The whole CI lies below 5, so the effect is real but too small to matter.' },
      { p: r`What does this print?

${py`
import math
from scipy.stats import norm
delta, sigma = 2.0, 10.0
n = 2 * (norm.ppf(0.975) + norm.ppf(0.9)) ** 2 * sigma**2 / delta**2
print(math.ceil(n))
`}`, hint: '90% power, a difference of a fifth of an SD.', num: 526, tol: 0, why: 'About 526 per group are needed to detect 2 points (d = 0.2) with 90% power.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
from scipy.stats import norm
delta, sigma, n = 0.3, 15.0, 200_000
print(round(delta / (sigma * math.sqrt(2 / n)), 1))
`}`, 6.3, 0, 'z = 0.3/(15 × √(1e-5)) ≈ 4.5: a negligible difference is “highly significant” with 200,000 per group.', 'Significance and sample size'),
      nq('application', r`To detect a difference of 5 points (SD 20) with 80% power at α = 0.05, about how many per group are needed? Use n = 2(1.96 + 0.84)²σ²/Δ² and round up.`, 251, 0, r`$2\times2.8^2\times400/25=250.9$, so 251 per group.`, 'Planning for an important difference'),
      nq('application', r`A treatment’s 95% CI for the difference is −1 to 6 points; the minimal important difference is 4. Give the width of the CI.`, 7, 0, 'The CI is 7 points wide and includes both no effect and important effects: inconclusive.', 'Inconclusive results'),
      mc('concept', 'Which conclusion fits a cohort study finding that people who walk more have fewer heart attacks?', [
        ['More walking was associated with fewer heart attacks; confounding by overall health and lifestyle may contribute', 'Correct: associational language with caveats.'],
        ['Walking prevents heart attacks', 'Causal language from an observational design.'],
        ['Heart attacks cause people to walk less', 'Possible in part, but not what the data show.'],
        ['Walking has no effect', 'The data show an association.'],
      ], 'Match language to design.', 'Causal language', 1),
      mc('transfer', 'A trial in university students finds a memory app improves recall. A newspaper says it will help older adults with memory problems. What is the main problem?', [
        ['Generalising beyond the studied population', 'Correct: older adults with memory problems were not studied.'],
        ['The trial lacked randomisation', 'Nothing suggests that.'],
        ['The effect was not significant', 'It was.'],
        ['Memory cannot be measured', 'It can.'],
      ], 'Conclusions apply to the population studied.', 'Generalisability'),
      mc('interpretation', 'Three different designs (a trial, a cohort and a natural experiment) all find that a policy reduced smoking. Why is this stronger than three trials?', [
        ['The designs have different weaknesses, so a shared bias is unlikely to explain all three', 'Correct: triangulation.'],
        ['Observational studies are better than trials', 'Not in general.'],
        ['More studies always mean more certainty', 'Three studies with the same bias would agree for the wrong reason.'],
        ['It is not stronger', 'Agreement across different methods adds confidence.'],
      ], 'Triangulate with methods that fail differently.', 'Triangulation', 3),
    ],
  },
];
