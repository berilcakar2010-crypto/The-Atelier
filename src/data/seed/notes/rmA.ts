import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Research Methodology Units 1–2: what research is; research questions.
 * Every code block and numeric answer is executed or recomputed by
 * docs/verification/research_methodology_check.py.
 */
export const rmA: NoteSpec[] = [
  /* ---------------- Unit 1: What Research Is ---------------- */
  {
    id: 'rm-u1-1-1',
    title: 'Kinds of Research',
    core: r`**Research** is a systematic investigation designed to produce knowledge that others can check. Two words matter: *systematic* (planned, recorded, repeatable) and *checkable* (the methods and evidence are open to scrutiny). An opinion piece is not research; a well-documented survey of 40 people can be.

Studies are classified along several independent axes.

**By aim.**
- **Descriptive** research says what is the case: how common, how large, how it varies. *What fraction of first-year students sleep less than 7 hours?*
- **Correlational (relational)** research asks whether variables go together. *Do students who sleep less have lower grades?*
- **Experimental (causal)** research changes one thing on purpose and watches what follows. *Does a sleep-hygiene workshop increase sleep?*
- **Exploratory** research maps a new area to generate questions and hypotheses, often qualitatively.

**By the kind of data.**
- **Quantitative**: numbers, counts and measurements, analysed statistically.
- **Qualitative**: words, images and observations, analysed for meaning and patterns (interviews, fieldwork, documents).
- **Mixed methods**: both, combined on purpose, for example a survey followed by interviews that explain its surprises.

**By purpose.** *Basic* research seeks understanding for its own sake; *applied* research addresses a practical problem. The line is blurry: basic work on bacterial immune systems led to CRISPR gene editing.

**By source and timing.** *Primary* research collects new data; *secondary* research reanalyses existing data or literature. *Cross-sectional* studies measure once; *longitudinal* studies follow the same units over time.

**Why the kind matters.** Only an experiment (or a design that imitates one) supports a causal claim directly. A correlation between two variables can arise because one causes the other, because the other causes the one, or because a third variable drives both. The simulation below makes a correlation out of nothing but a shared cause:

${py`
import numpy as np

rng = np.random.default_rng(1)
temperature = rng.normal(22, 5, 365)                    # daily temperature (deg C)
ice_cream = 20 + 3 * temperature + rng.normal(0, 8, 365)  # sales depend on temperature
swimmers = 5 + 2 * temperature + rng.normal(0, 8, 365)    # so does swimming
r_raw = np.corrcoef(ice_cream, swimmers)[0, 1]

# Remove what temperature explains from each, then correlate what is left
res_ice = ice_cream - np.polyval(np.polyfit(temperature, ice_cream, 1), temperature)
res_swim = swimmers - np.polyval(np.polyfit(temperature, swimmers, 1), temperature)
r_partial = np.corrcoef(res_ice, res_swim)[0, 1]
print(round(r_raw, 2), round(r_partial, 2))
# Output:
# 0.63 0.03
`}

Ice-cream sales and swimming are strongly correlated, yet once temperature is accounted for the association all but disappears. Neither causes the other.`,
    terms: [
      ['Descriptive research', 'Research that measures what is the case: frequencies, sizes, distributions.'],
      ['Correlational research', 'Research that measures whether variables are associated, without manipulating them.'],
      ['Experimental research', 'Research in which the investigator manipulates a variable and compares outcomes, ideally with random assignment.'],
      ['Qualitative research', 'Research that collects and interprets non-numerical data such as interviews and observations.'],
      ['Mixed methods', 'A design that deliberately combines quantitative and qualitative data.'],
      ['Longitudinal study', 'A study that measures the same units repeatedly over time.'],
    ],
    math: [
      [r`r_{XY}=\frac{\sum_i (x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum_i (x_i-\bar x)^2\sum_i (y_i-\bar y)^2}}`, 'Pearson correlation: the strength of a linear association, from −1 to 1.'],
      [r`r_{XY\cdot Z}=\frac{r_{XY}-r_{XZ}\,r_{YZ}}{\sqrt{(1-r_{XZ}^2)(1-r_{YZ}^2)}}`, 'Partial correlation: the association of X and Y after removing the linear effect of Z.'],
    ],
    example: {
      title: 'Classifying three studies',
      q: '(a) A city counts cyclists at 20 junctions every hour for a year. (b) Researchers compare asthma rates in children living near and far from main roads. (c) Volunteers are randomly assigned to a standing desk or a normal desk, and their back pain is measured after 3 months. Classify each.',
      a: '(a) Descriptive, quantitative, longitudinal (repeated counts). (b) Correlational (observational): exposure to traffic is not assigned, so families near roads may differ in income, housing and smoking. (c) Experimental: the desk is assigned at random, so differences in back pain can be attributed to the desk, within chance.',
    },
    pitfall: ['Qualitative research is just research without numbers, so it is less rigorous.', 'Qualitative research answers different questions (how, why, what it is like) and has its own standards of rigour: systematic sampling, transparent coding, reflexivity and checks on interpretation. A badly run survey is no more rigorous than a well-run interview study.'],
    extension: ['Natural experiments', 'Sometimes nature or policy assigns a treatment almost at random: a lottery for school places, a law that starts on a birthday cut-off, a border that splits a town. Such natural experiments let observational data support causal claims, provided the assignment really is unrelated to the outcome.'],
    checks: [
      { p: r`A study records how many hours of screen time 500 teenagers report and their sleep duration, at one point in time. Code the design: 1 = descriptive only, 2 = correlational, 3 = experimental. Which number fits best?`, hint: 'Is anything manipulated? Are two variables related?', num: 2, tol: 0, why: 'Two measured variables are related, and nothing is assigned: a cross-sectional correlational study.' },
      { p: r`What does this print?

${py`
import numpy as np
rng = np.random.default_rng(5)
z = rng.normal(size=10_000)
x = z + rng.normal(size=10_000)
y = z + rng.normal(size=10_000)
print(round(np.corrcoef(x, y)[0, 1], 1))
`}`, hint: 'x and y share the component z, with equal variance from noise.', num: 0.5, tol: 0, why: 'Var(x) = Var(y) = 2 and Cov(x, y) = Var(z) = 1, so r = 1/2: a correlation of 0.5 produced entirely by the shared cause z.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(2)
z = rng.normal(size=20_000)
x = 2 * z + rng.normal(size=20_000)
y = 2 * z + rng.normal(size=20_000)
print(round(np.corrcoef(x, y)[0, 1], 1))
`}`, 0.8, 0, 'Cov(x, y) = 4 Var(z) = 4 and Var(x) = Var(y) = 5, so r = 0.8. A stronger shared cause gives a stronger spurious correlation.', 'Correlation from a common cause'),
      nq('application', r`Correlations: X with Y 0.5, X with Z 0.5, Y with Z 0.5. What is the partial correlation of X and Y controlling for Z? (Give two decimals.)`, 0.33, 0.005, r`$(0.5-0.25)/\sqrt{0.75\cdot0.75}=0.25/0.75=0.33$. Part of the association between X and Y runs through Z.`, 'Partial correlation'),
      nq('application', r`A mixed-methods study surveys 400 people and then interviews a subsample. The interviews will cover 5% of survey respondents. How many interviews are planned?`, 20, 0, '5% of 400 is 20.', 'Mixed methods'),
      mc('concept', 'Why can a well-run experiment support a causal claim that a correlational study cannot?', [
        ['Random assignment makes the groups alike, on average, in everything except the treatment', 'Correct: confounders are balanced by chance, so a difference in outcome can be attributed to the treatment.'],
        ['Experiments always have larger samples', 'Many experiments are small; sample size is not what supports causation.'],
        ['Experiments measure variables more precisely', 'Precision helps, but a precise correlation is still a correlation.'],
        ['Experiments are done in laboratories', 'Field experiments are experiments too; the laboratory is not the point.'],
      ], 'Manipulation plus randomisation breaks the link between the treatment and other causes.', 'Experimental research', 1),
      mc('transfer', 'A public-health team wants to know why many parents in one district delay vaccinating their children. Which design fits the question best at first?', [
        ['Qualitative interviews with parents, possibly followed by a survey', 'Correct: “why” questions about reasons and beliefs suit qualitative methods; a survey can then measure how common each reason is.'],
        ['A randomised trial of vaccination', 'The question is about reasons, not about the effect of a treatment.'],
        ['A count of vaccination rates only', 'That describes the delay but cannot say why it happens.'],
        ['A laboratory experiment on immune responses', 'The question is about parents’ decisions, not immunology.'],
      ], 'Match the design to the kind of question.', 'Choosing a kind of research'),
      mc('interpretation', 'A study finds that people who drink more coffee live longer. What is the most defensible conclusion?', [
        ['Coffee drinking is associated with longer life; other factors may explain the link', 'Correct: an observational association, with possible confounding by health, income or habits.'],
        ['Coffee makes people live longer', 'A causal claim needs an experiment or careful causal design.'],
        ['Long life makes people drink more coffee', 'Possible in principle, but the data do not show the direction either.'],
        ['The study is worthless', 'An association is useful evidence; it just is not proof of causation.'],
      ], 'State associations as associations.', 'Correlation and causation', 3),
    ],
  },
  {
    id: 'rm-u1-1-2',
    title: 'The Research Cycle',
    core: r`Research is a cycle rather than a line. Each finished study raises new questions.

1. **Question.** Start from a problem, an observation or a gap in the literature, and narrow it to a researchable question (Unit 2).
2. **Literature.** Find out what is already known, so the study adds something and avoids known mistakes (Unit 3).
3. **Hypothesis or aim.** State what you expect and what result would contradict it (Unit 4).
4. **Design.** Choose the design, sample, measures and analysis plan, *before* collecting data (Unit 5).
5. **Ethics and registration.** Get approval where people, animals or personal data are involved; preregister the plan if the study is confirmatory (Unit 10).
6. **Data collection.** Follow a written protocol and record everything (Unit 6).
7. **Analysis.** Carry out the planned analysis, and label anything else as exploratory (Unit 7).
8. **Interpretation.** Decide what the results mean, and what they do not (Unit 8).
9. **Communication.** Write, present and share data and code (Unit 9).
10. **New questions.** Results, surprises and limitations feed the next cycle.

**Where studies fail.** Chalmers and Glasziou (2009) argued that most research investment is wasted through avoidable losses at several stages: questions that do not matter to users of research, designs that ignore what is already known, studies that are never published, and reports too incomplete to use. The losses multiply. If each of several stages independently passes on only part of the work, little is usable at the end:

${py`
stages = {'well-designed': 0.5, 'published': 0.5, 'reported usably': 0.6}
usable = 1.0
for stage, kept in stages.items():
    usable *= kept
    print(f'{stage:16} cumulative {usable:.2f}')
print(f'wasted: {1 - usable:.0%}')
# Output:
# well-designed    cumulative 0.50
# published        cumulative 0.25
# reported usably  cumulative 0.15
# wasted: 85%
`}

The fractions here are illustrative round numbers in the spirit of that argument; the point is that losses at each step compound.

**Iteration inside the cycle.** Real projects loop back: a pilot study exposes a confusing questionnaire item, so the design is revised; an unexpected result sends you back to the literature. What must *not* loop back silently is the analysis: changing hypotheses after seeing the results and presenting them as if they had been planned (HARKing, Kerr, 1998) turns exploration into false confirmation.

**Planning tools.** A Gantt chart lays out stages against time, with dependencies (you cannot analyse before collecting). The *critical path* is the longest chain of dependent tasks; any delay on it delays the whole project.`,
    terms: [
      ['Research cycle', 'The repeating sequence from question, literature and design through data, analysis and communication to new questions.'],
      ['Pilot study', 'A small trial run of procedures, used to find problems before the main study.'],
      ['Protocol', 'The written, detailed plan of how a study will be carried out.'],
      ['HARKing', 'Hypothesising after the results are known and presenting it as if planned in advance.'],
      ['Research waste', 'Investment in research that produces nothing usable, through avoidable failures at any stage.'],
      ['Critical path', 'The longest chain of dependent tasks in a project plan; it sets the shortest possible duration.'],
    ],
    math: [
      [r`P_{\text{usable}}=\prod_{k=1}^{K} p_k`, 'If stage k independently passes on a fraction p_k of studies, the usable fraction is the product.'],
      [r`T_{\min}=\max_{\text{paths}}\ \sum_{\text{tasks on path}} t_i`, 'The shortest possible project duration is the length of the critical path.'],
    ],
    example: {
      title: 'A pilot saves the main study',
      q: 'A student plans to survey 300 nurses about workload with a 60-item questionnaire. In a pilot with 10 nurses, the median completion time is 28 minutes and 4 of 10 stop before the end. What should change, and where in the cycle does this happen?',
      a: 'The pilot belongs to the design stage. A 40% drop-out with a 28-minute instrument predicts poor data. Shorten the questionnaire (keep items that answer the research question, drop the rest), check confusing items with the pilot respondents, and pilot again. Without the pilot, the problem would have been found only after the main data were spoiled.',
    },
    pitfall: ['The research cycle is a strict sequence; going back a step means the project failed.', 'Iteration is normal in design: pilots, literature and feasibility checks should change the plan. The exception is the analysis of confirmatory hypotheses, which should be fixed before the data are seen.'],
    extension: ['Registered reports', 'In a registered report the journal reviews the question and methods before data are collected, and commits to publishing the results whatever they are. This removes the incentive to change the analysis after seeing the data, and the bias against null results.'],
    checks: [
      { p: r`A project has tasks A (ethics approval, 6 weeks), B (build questionnaire, 3 weeks), C (pilot, 2 weeks, needs A and B) and D (main survey, 8 weeks, needs C). What is the shortest possible total duration in weeks?`, hint: 'C cannot start until both A and B are done.', num: 16, tol: 0, why: 'A and B run in parallel; C starts after the longer one (6 weeks), so 6 + 2 + 8 = 16 weeks. A, C, D is the critical path.' },
      { p: r`What does this print?

${py`
kept = [0.8, 0.7, 0.5]
usable = 1.0
for k in kept:
    usable *= k
print(round(usable, 2))
`}`, hint: 'Multiply the fractions.', num: 0.28, tol: 0, why: '0.8 × 0.7 × 0.5 = 0.28: losses that look moderate at each stage leave little more than a quarter.' },
    ],
    qs: [
      nq('application', r`Four stages of a research programme each independently keep 60% of studies. What fraction remains usable at the end? (Two decimals.)`, 0.13, 0.005, r`$0.6^4=0.1296\approx0.13$.`, 'Compounding losses'),
      nq('application', `What does this print?

${py`
durations = {'A': 4, 'B': 2, 'C': 3, 'D': 5}
needs = {'A': [], 'B': [], 'C': ['A'], 'D': ['B', 'C']}
finish = {}
for task in ['A', 'B', 'C', 'D']:
    start = max([finish[t] for t in needs[task]], default=0)
    finish[task] = start + durations[task]
print(finish['D'])
`}`, 12, 0, 'C finishes at 4 + 3 = 7, B at 2, so D starts at 7 and ends at 12. The critical path is A → C → D.', 'Critical path'),
      nq('application', r`A thesis must be submitted in 40 weeks. Writing takes 10 weeks and analysis 6 weeks, and both must follow data collection. Data collection cannot start before ethics approval, which takes 8 weeks. How many weeks at most can data collection take?`, 16, 0, '40 − 8 − 6 − 10 = 16 weeks, if everything is sequential.', 'Planning backwards'),
      mc('concept', 'Why should the analysis plan be fixed before the data are seen in a confirmatory study?', [
        ['So that choices about the analysis cannot be steered by the results', 'Correct: decisions made after seeing data can manufacture significant results.'],
        ['Because software needs the plan in advance', 'Software does not care; the reason is statistical honesty.'],
        ['Because exploratory analysis is not allowed', 'Exploration is valuable, provided it is labelled as exploratory.'],
        ['So that the study finishes sooner', 'Planning may save time, but that is not the reason.'],
      ], 'Fixing the plan protects against results-driven choices.', 'Confirmatory analysis', 1),
      mc('transfer', 'Halfway through data collection, a researcher notices the main questionnaire item is being misread by many respondents. What is the best course of action?', [
        ['Document the problem, decide on a fix, report it openly and consider the data before and after separately', 'Correct: transparency about the change protects the interpretation.'],
        ['Quietly reword the item and pool all responses', 'Pooling data from two different items hides a change that could affect results.'],
        ['Delete all responses so far without mention', 'Discarding data silently is a questionable practice.'],
        ['Keep the item unchanged to stay faithful to the protocol', 'A known flaw should be fixed and reported, not ignored.'],
      ], 'Deviations from a protocol are allowed if they are documented and reported.', 'Protocol deviations'),
      mc('interpretation', 'A lab publishes only its experiments that “worked”. Over years, what does the published record look like?', [
        ['It overstates effects and hides what did not work, so others waste effort repeating failures', 'Correct: selective publication biases the literature and wastes research.'],
        ['It is accurate, because failed experiments carry no information', 'Null results are informative and prevent repeated waste.'],
        ['It is more reliable, because only good experiments appear', '“Worked” often means “significant”, which includes false positives.'],
        ['It makes no difference to other researchers', 'Others build on the published record, so its gaps mislead them.'],
      ], 'Publication bias is a loss at the communication stage.', 'Research waste', 3),
    ],
  },
  {
    id: 'rm-u1-1-3',
    title: 'Paradigms and Evidence',
    core: r`A **paradigm** is a set of assumptions about what exists (*ontology*), how we can know it (*epistemology*) and what methods are therefore appropriate. Researchers rarely state their paradigm, but it shapes their choices.

- **Positivism / post-positivism.** There is a reality independent of observers; it can be measured, imperfectly, and theories are tested against data. Post-positivism accepts that all observation is fallible and theory-laden, and aims at claims that survive testing. Typical methods: experiments, surveys, statistics.
- **Interpretivism / constructivism.** Social reality is made of meanings people give to it; the task is to understand those meanings from the inside. Typical methods: interviews, ethnography, close reading.
- **Pragmatism.** Choose whatever methods answer the question; judge ideas by their consequences. Often the stance behind mixed methods.
- **Critical approaches.** Research should expose and change power relations; the researcher’s position is part of the analysis.

**Falsifiability.** Popper argued that a scientific claim must forbid something: it must be possible to describe an observation that would show it false. “All swans are white” is falsifiable by one black swan; “everything happens for a reason” is not. Strong tests are those a false theory would probably fail. Kuhn added that science normally works *inside* a paradigm, and that paradigms change when anomalies pile up.

**Evidence comes in grades.** For questions about the effects of interventions, a common *hierarchy of evidence* runs: systematic reviews of randomised trials; randomised controlled trials; cohort studies; case–control studies; case series and reports; expert opinion. The GRADE approach (Guyatt et al., 2008) refines this: evidence starts high for trials and low for observational studies, then moves down for risk of bias, inconsistency, indirectness, imprecision or publication bias, and up for large effects or dose–response. The hierarchy applies to *causal* questions; for “what is it like to live with this illness?” a qualitative study is the right evidence.

**How much should one significant result move us?** Ioannidis (2005) computed the probability that a “positive” finding is true. If R is the prior odds that a tested relationship is real, the power is 1 − β and the significance level α, then

$$\text{PPV}=\frac{(1-\beta)R}{(1-\beta)R+\alpha}.$$

${py`
def ppv(prior_odds, power, alpha=0.05):
    return power * prior_odds / (power * prior_odds + alpha)

for label, odds, power in [('confirmatory, well powered', 1.0, 0.8),
                           ('exploratory, well powered', 0.1, 0.8),
                           ('exploratory, underpowered', 0.1, 0.2)]:
    print(f'{label:28} PPV = {ppv(odds, power):.2f}')
# Output:
# confirmatory, well powered   PPV = 0.94
# exploratory, well powered    PPV = 0.62
# exploratory, underpowered    PPV = 0.29
`}

In a field that tests many long-shot ideas with small samples, most significant findings are false even if no one cheats.`,
    terms: [
      ['Paradigm', 'A shared set of assumptions about reality, knowledge and appropriate methods.'],
      ['Epistemology', 'The theory of knowledge: how we can know what we claim to know.'],
      ['Falsifiability', 'The property of a claim that some possible observation would show it false.'],
      ['Hierarchy of evidence', 'A ranking of study designs by how well they protect causal conclusions against bias.'],
      ['GRADE', 'A system for rating the certainty of a body of evidence, adjusting for bias, inconsistency, indirectness, imprecision and publication bias.'],
      ['Positive predictive value (of a finding)', 'The probability that a statistically significant finding reflects a true effect.'],
    ],
    math: [
      [r`\text{PPV}=\frac{(1-\beta)R}{(1-\beta)R+\alpha}`, 'Probability that a significant result is true, for prior odds R, power 1 − β and level α (Ioannidis, 2005).'],
      [r`\text{odds}=\frac{p}{1-p},\qquad p=\frac{\text{odds}}{1+\text{odds}}`, 'Converting between a probability and odds.'],
    ],
    example: {
      title: 'Grading two bodies of evidence',
      q: 'Question 1: does a drug lower blood pressure? Evidence: 6 large randomised trials with consistent results. Question 2: does living near power lines cause childhood leukaemia? Evidence: case–control studies with small, inconsistent associations. Using GRADE’s logic, where does each start, and where might it end?',
      a: 'Q1 starts high (randomised trials). With consistency, precision and low risk of bias it can stay high. Q2 starts low (observational). Inconsistency and imprecision move it down to very low; there is no large effect or dose–response to move it up. Low certainty does not mean “no effect”; it means we cannot tell.',
    },
    pitfall: ['A randomised trial always beats an observational study.', 'A biased or tiny trial can be weaker than a large, careful cohort study. And for questions about rare harms, long-term effects or experiences, trials may be impossible or the wrong tool. The hierarchy is a starting point, not a verdict.'],
    extension: ['Strong inference', 'Platt (1964) argued that fast-moving fields share a habit: they devise alternative hypotheses, design a crucial experiment that will exclude some of them, carry it out cleanly, and repeat. The method echoes Chamberlin’s advice (1890) to hold multiple working hypotheses rather than fall in love with one.'],
    checks: [
      { p: r`A field tests hypotheses with prior odds 0.25, power 0.8 and α = 0.05. What is the PPV of a significant result? (Two decimals.)`, hint: 'Numerator 0.8 × 0.25.', num: 0.8, tol: 0.005, why: r`$0.2/(0.2+0.05)=0.8$: one significant result in five is false.` },
      { p: r`What does this print?

${py`
def ppv(odds, power, alpha=0.05):
    return power * odds / (power * odds + alpha)
print(round(ppv(0.05, 0.5), 2))
`}`, hint: 'Numerator 0.025.', num: 0.33, tol: 0, why: '0.025 / (0.025 + 0.05) = 1/3: two thirds of significant findings in such a field would be false.' },
    ],
    qs: [
      nq('application', r`A hypothesis has a 20% prior probability of being true. What are its prior odds? (Two decimals.)`, 0.25, 0.005, r`$0.2/0.8=0.25$.`, 'Odds and probabilities'),
      nq('application', `What does this print?

${py`
def ppv(odds, power, alpha):
    return power * odds / (power * odds + alpha)
print(round(ppv(0.1, 0.8, 0.005), 2))
`}`, 0.94, 0, 'With α = 0.005 the false-positive term shrinks tenfold: 0.08 / (0.08 + 0.005) = 0.94. A stricter threshold raises the PPV of exploratory findings.', 'Significance threshold'),
      nq('application', r`With prior odds 1 and α = 0.05, what power (as a decimal, two places) makes the PPV equal to 0.9?`, 0.45, 0.005, r`$p/(p+0.05)=0.9\Rightarrow p=0.45$.`, 'Power and PPV'),
      mc('concept', 'Which statement is falsifiable?', [
        ['Adding fertiliser X increases tomato yield by at least 10% under these conditions', 'Correct: a well-run trial could show a smaller or no increase.'],
        ['Plants grow when the time is right for them', 'No observation could contradict it.'],
        ['Some plants may respond to fertiliser in some ways', 'It forbids nothing, so it cannot fail.'],
        ['Fertiliser has its effects for reasons we may never know', 'This is untestable.'],
      ], 'A falsifiable claim rules out some possible observations.', 'Falsifiability', 1),
      mc('transfer', 'A researcher wants to understand how refugees experience applying for asylum. Which paradigm and method fit best?', [
        ['Interpretivist, with in-depth interviews', 'Correct: the question is about meanings and experiences.'],
        ['Positivist, with a randomised experiment', 'Nothing can or should be randomised here, and the aim is understanding experience.'],
        ['Positivist, with a large closed-question survey only', 'Closed questions fix the categories in advance and miss how people describe their experience.'],
        ['No paradigm is needed', 'Every study rests on assumptions; it is better to know them.'],
      ], 'Match the paradigm to the question.', 'Paradigms'),
      mc('interpretation', 'Many small studies in a field report surprising significant effects, but large replications rarely confirm them. What does the PPV formula suggest?', [
        ['Low prior odds and low power make many published positives false', 'Correct: this is exactly Ioannidis’s argument.'],
        ['The replications must be flawed', 'Large replications are usually more reliable, not less.'],
        ['The effects disappeared over time', 'A “decline effect” is usually selection and low power, not a real change.'],
        ['Significance testing cannot be used at all', 'It can, with adequate power and plausible hypotheses.'],
      ], 'Small, exploratory, significant: treat with caution.', 'Why most findings can be false', 3),
    ],
  },

  /* ---------------- Unit 2: Research Questions ---------------- */
  {
    id: 'rm-u2-2-1',
    title: 'From Topic to Question',
    core: r`A **topic** is an area of interest (“social media and teenagers”). A **research question** is a single, specific question that a study can answer (“Among 13–15-year-olds in state schools in one city, is daily time on social media associated with self-reported sleep duration?”). Getting from one to the other is the first real piece of research work.

**Narrowing a topic.** Ask, in turn:
1. **Who?** Which population, and which units (people, schools, cells, countries)?
2. **What?** Which concepts, and which variables will represent them?
3. **Where and when?** Which setting and period?
4. **What kind of answer?** A description (how much?), a relation (is X associated with Y?) or a cause (does X change Y?).

**Kinds of question.**
- *Descriptive*: What proportion of…? How has … changed since 2010?
- *Comparative*: Do A and B differ in…?
- *Relational*: Is X associated with Y?
- *Causal*: Does X cause a change in Y?
- *Exploratory or interpretive*: How do … experience …? What happens when …?

Each kind demands a different design and implies a different conclusion. A causal question answered with a correlational design gives an answer to a different question.

**Signs of a good question.** It is *clear* (two readers would design the same study), *focused* (one main question, perhaps with sub-questions), *answerable* with data you can actually get, *relevant* (someone cares about the answer) and *not already answered* (Unit 3). It uses neutral language: “Is X associated with Y?” rather than “How harmful is X?”, which assumes the answer.

**Feasibility arithmetic.** A question must fit the time and resources. If you can recruit $r$ participants a week and need $n$, data collection takes about $n/r$ weeks, before drop-out:

${py`
import math
needed, per_week, weeks_available = 150, 12, 10
weeks = math.ceil(needed / per_week)
print(weeks, 'weeks needed;', 'feasible' if weeks <= weeks_available else 'not feasible')
# Output:
# 13 weeks needed; not feasible
`}

When a question is not feasible, narrow the population, simplify the measures, or change the design, rather than run an underpowered study.`,
    terms: [
      ['Research topic', 'A broad area of interest, not yet a question.'],
      ['Research question', 'A clear, focused question that a study is designed to answer.'],
      ['Sub-question', 'A narrower question whose answer contributes to the main question.'],
      ['Unit of analysis', 'The entity about which data are analysed and conclusions drawn (person, class, school, country).'],
      ['Feasibility', 'Whether a study can be completed with the time, money, access and skills available.'],
      ['Leading question', 'A question worded so that it presupposes or invites a particular answer.'],
    ],
    math: [
      [r`T\approx\left\lceil \frac{n}{r}\right\rceil`, 'Weeks of recruitment needed for n participants at r per week.'],
      [r`n_{\text{recruit}}=\left\lceil\frac{n_{\text{final}}}{1-d}\right\rceil`, 'Recruitment target that leaves n_final after a drop-out fraction d.'],
    ],
    example: {
      title: 'Narrowing “plastics in the ocean”',
      q: 'A biology student is interested in plastics in the ocean and has one summer, access to three beaches and a microscope. Turn the topic into a researchable question.',
      a: '“How does the number of microplastic particles per kilogram of dry sand differ between the high-tide line and the dune foot at three beaches on the north coast in July?” Who/what: sand samples; variables: particle count per kg, position on the beach, beach; where/when: three named beaches, July; kind: comparative. It is answerable with the equipment and time available, and the result is useful to local monitoring.',
    },
    pitfall: ['The broader the question, the more important the study.', 'A broad question (“What causes obesity?”) cannot be answered by one study, so the study answers nothing well. A narrow question answered convincingly contributes more than a broad one answered vaguely.'],
    extension: ['Questions that change', 'In qualitative and exploratory research the question is often refined during data collection as the researcher learns what matters to participants. This is legitimate if it is documented: the final report should show how and why the question changed.'],
    checks: [
      { p: r`You need 90 completed participants and expect 25% to drop out. How many should you recruit?`, hint: 'Divide by 0.75.', num: 120, tol: 0, why: r`$90/0.75=120$.` },
      { p: r`What does this print?

${py`
import math
print(math.ceil(200 / 15))
`}`, hint: 'Round up.', num: 14, tol: 0, why: '200/15 = 13.3, so 14 weeks of recruitment.' },
    ],
    qs: [
      nq('application', r`A clinic sees 6 eligible patients a week and about half agree to take part. How many weeks are needed to recruit 72 participants?`, 24, 0, r`3 a week, so $72/3=24$ weeks.`, 'Feasibility'),
      nq('application', `What does this print?

${py`
import math
final, dropout = 64, 0.2
print(math.ceil(final / (1 - dropout)))
`}`, 80, 0, '64 / 0.8 = 80 recruits leave 64 after 20% drop-out.', 'Allowing for drop-out'),
      nq('application', r`A question compares 3 age groups × 2 school types, and you want at least 25 students in every combination. What is the minimum total sample?`, 150, 0, r`$3\times2\times25=150$.`, 'Cells in a design'),
      mc('concept', 'Which is a research question rather than a topic?', [
        ['Do Year 9 students who read for pleasure at least weekly score higher on a vocabulary test than those who do not?', 'Correct: it names the population, variables and comparison.'],
        ['Reading and vocabulary', 'This is a topic.'],
        ['The importance of reading', 'This is a theme, and it assumes the answer.'],
        ['Everything about how children learn words', 'Too broad to answer.'],
      ], 'A question names who, what and the kind of answer.', 'Topic versus question', 1),
      mc('transfer', 'Which rewording removes a built-in assumption from “How much does screen time damage teenagers’ sleep?”', [
        ['Is daily screen time associated with sleep duration among teenagers?', 'Correct: neutral wording leaves the answer open.'],
        ['Why is screen time so bad for sleep?', 'This assumes harm even more strongly.'],
        ['How can we stop teenagers using screens?', 'This is a different (applied) question that assumes the problem.'],
        ['Is screen time damaging?', 'Still vague and loaded.'],
      ], 'Ask, do not assume.', 'Neutral wording'),
      mc('interpretation', 'A study asks a causal question (“Does homework improve grades?”) but uses a one-off survey of students’ homework hours and grades. What has happened?', [
        ['The design answers a relational question, not the causal one asked', 'Correct: the survey shows association; motivated students may both do more homework and get better grades.'],
        ['The study answers the causal question if the sample is large', 'Size does not remove confounding.'],
        ['Nothing is wrong; surveys are fine for causal questions', 'Without manipulation or a causal design, confounding remains.'],
        ['The question should be dropped', 'It can be kept and answered with a better design, or reworded to match the design.'],
      ], 'Make the question and the design match.', 'Question and design', 3),
    ],
  },
  {
    id: 'rm-u2-2-2',
    title: 'Making Questions Answerable',
    core: r`A question is **answerable** when it is clear what data would answer it and those data can be obtained.

**PICO** structures questions about interventions (originally in clinical research):
- **P**opulation (or problem): who?
- **I**ntervention (or exposure): what is done or experienced?
- **C**omparison: compared with what?
- **O**utcome: measured how, and when?

Variants add **T**ime (PICOT) or **S**tudy design (PICOS). For qualitative questions, SPIDER (Sample, Phenomenon of Interest, Design, Evaluation, Research type) is sometimes used instead.

*Example.* “In adults with type 2 diabetes (P), does a 12-week walking programme (I), compared with usual care (C), reduce HbA1c at 3 months (O)?”

**FINER criteria** (from clinical research design) check whether a question is worth pursuing: **F**easible, **I**nteresting, **N**ovel, **E**thical, **R**elevant.

**Operational answerability.** Each term must turn into something measurable (Unit 4): “improves wellbeing” must become a named scale, scored in a stated way, at a stated time. If you cannot say what result would answer the question “no”, the question is not yet answerable.

**Feasibility in numbers.** Recruitment passes through filters: of those screened, only some are eligible; of those eligible, only some consent; of those enrolled, some drop out. The number you must *screen* is the final target divided by the product of these fractions:

${py`
import math
final_n = 128
eligible, consent, retained = 0.40, 0.50, 0.80
screen = math.ceil(final_n / (eligible * consent * retained))
print(screen)
# Output:
# 800
`}

Eight hundred people screened for 128 analysed is typical. A question that needs more than the setting can provide must change.

**Scope creep.** Adding “and also…” sub-questions is tempting. Each new outcome needs measurement, analysis and power, and many outcomes invite selective reporting. Name one **primary outcome** in advance; others are secondary.`,
    terms: [
      ['PICO', 'Population, Intervention, Comparison, Outcome: a template for questions about interventions.'],
      ['FINER criteria', 'Feasible, Interesting, Novel, Ethical, Relevant: a checklist for a good research question.'],
      ['Primary outcome', 'The single outcome named in advance as the main test of the research question.'],
      ['Secondary outcome', 'Additional outcomes, reported but treated as supportive or exploratory.'],
      ['Eligibility criteria', 'Inclusion and exclusion rules that define who may take part.'],
      ['Scope creep', 'The gradual addition of aims and outcomes beyond what the study can support.'],
    ],
    math: [
      [r`n_{\text{screen}}=\left\lceil\frac{n_{\text{final}}}{p_{\text{eligible}}\,p_{\text{consent}}\,p_{\text{retained}}}\right\rceil`, 'People to screen to end with n_final, given the fractions passing each filter.'],
      [r`P(\text{at least one false positive})=1-(1-\alpha)^m`, 'Testing m independent outcomes at level α each: why many outcomes invite false findings.'],
    ],
    example: {
      title: 'From vague to PICO',
      q: 'Rewrite “Is mindfulness good for students?” as a PICO question that a one-semester study could answer.',
      a: 'P: first-year undergraduates at one university who report moderate stress; I: an 8-week, weekly mindfulness course; C: a waiting-list control (course offered after the study); O: score on a validated perceived-stress scale at the end of week 8 (primary), and sleep quality (secondary). Every term is now concrete, there is a comparison, and the primary outcome is fixed.',
    },
    pitfall: ['A question with many outcomes is more informative.', 'Each extra outcome is another chance for a false positive and a temptation to report only the ones that “worked”. Fix one primary outcome and label the rest.'],
    extension: ['Core outcome sets', 'In many clinical areas, researchers and patients have agreed on core outcome sets: the minimum outcomes every trial in that area should measure and report. Using them makes studies comparable and easier to combine in reviews.'],
    checks: [
      { p: r`Of people screened, 50% are eligible, 60% of those consent, and 90% of participants complete. How many must you screen to finish with 54?`, hint: 'Divide 54 by 0.5 × 0.6 × 0.9.', num: 200, tol: 0, why: r`$0.5\times0.6\times0.9=0.27$ and $54/0.27=200$.` },
      { p: r`What does this print?

${py`
print(round(1 - 0.95 ** 10, 2))
`}`, hint: 'Probability of at least one false positive in 10 tests.', num: 0.4, tol: 0, why: 'With 10 outcomes and no true effects, there is a 40% chance that at least one is significant at 0.05.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import math
print(math.ceil(100 / (0.25 * 0.8 * 0.85)))
`}`, 589, 0, 'The product of the fractions is 0.17, and 100 / 0.17 = 588.2, rounded up to 589 people to screen.', 'Recruitment filters'),
      nq('application', r`A trial has 5 outcomes, each tested at α = 0.05, and no true effects. What is the probability (two decimals) that at least one is significant?`, 0.23, 0.005, r`$1-0.95^5=0.226$.`, 'Many outcomes'),
      nq('application', r`To keep the family-wise false-positive rate at 0.05 across 5 outcomes with a Bonferroni correction, what level should each test use?`, 0.01, 0, '0.05 / 5 = 0.01.', 'Bonferroni'),
      mc('concept', 'In the question “In older adults with knee arthritis, does physiotherapy compared with painkillers alone reduce pain at 6 weeks?”, what is the C?', [
        ['Painkillers alone', 'Correct: the comparison condition.'],
        ['Older adults with knee arthritis', 'That is the population.'],
        ['Physiotherapy', 'That is the intervention.'],
        ['Pain at 6 weeks', 'That is the outcome.'],
      ], 'C is what the intervention is compared with.', 'PICO', 1),
      mc('transfer', 'A student proposes to interview 200 chief executives of global companies for a one-term project. Which FINER criterion fails most clearly?', [
        ['Feasible', 'Correct: access to 200 chief executives in one term is unrealistic.'],
        ['Novel', 'It may well be novel.'],
        ['Ethical', 'Interviewing consenting adults is usually ethical.'],
        ['Relevant', 'It may be relevant; it just cannot be done.'],
      ], 'Check access, time and money first.', 'FINER'),
      mc('interpretation', 'A trial reports a significant effect on one of 12 outcomes, and the paper’s abstract mentions only that one. What should a reader suspect?', [
        ['The finding may be a false positive selected from many tests', 'Correct: with 12 outcomes, one significant result is likely by chance alone.'],
        ['The intervention clearly works', 'One significant result among 12 is weak evidence.'],
        ['The other outcomes were not measured', 'They were measured; they were not reported prominently.'],
        ['The p-value is too large to matter', 'The issue is selection, not the size of the p-value.'],
      ], 'Check whether the reported outcome was the planned primary outcome.', 'Selective outcome reporting', 3),
    ],
  },
  {
    id: 'rm-u2-2-3',
    title: 'Investigative Questions in Statistics',
    core: r`In statistics education, an **investigative question** is the question that drives a data investigation. Wild and Pfannkuch (1999) described statistical enquiry as a cycle, **PPDAC**: Problem → Plan → Data → Analysis → Conclusion. The *problem* stage turns a context into a question that data can answer.

**Three common kinds.**
- **Summary questions** describe one variable in one group: “What is the typical commute time of students at our school?”
- **Comparison questions** compare a variable across groups: “Do students who cycle have shorter commutes than those who take the bus?”
- **Relationship questions** link two numerical variables: “Is there a relationship between distance from school and commute time?”

**A good investigative question** names the variable(s), the population or group(s) of interest, and the intent (summary, comparison, relationship). It concerns the *population*, not just the sample: we ask about all students at the school, and use a sample to answer.

**Variables and their types.** The question decides the variables, and their types decide the analysis (Unit 7):
- *categorical* (nominal or ordinal): mode of transport, year group;
- *numerical* (discrete or continuous): number of siblings, commute time.

**The unit of analysis.** Be clear what one row of your data is. If a teaching method is assigned to whole classes, the class, not the student, is the unit that received the treatment. Students in the same class resemble each other, so 600 students in 24 classes carry less information than 600 independent students. The **design effect** measures the loss:

$$\text{DEFF}=1+(m-1)\,\rho,\qquad n_{\text{eff}}=\frac{n}{\text{DEFF}},$$

where m is the cluster size and ρ the intraclass correlation.

${py`
n_students, class_size, icc = 600, 25, 0.10
deff = 1 + (class_size - 1) * icc
print(round(deff, 2), round(n_students / deff))
# Output:
# 3.4 176
`}

Six hundred clustered students are worth fewer than two hundred independent ones. Analysing them as independent exaggerates precision and produces false positives.`,
    terms: [
      ['Investigative question', 'The question, about a population and named variables, that a statistical investigation sets out to answer.'],
      ['PPDAC cycle', 'Problem, Plan, Data, Analysis, Conclusion: a model of statistical enquiry.'],
      ['Categorical variable', 'A variable whose values are categories (nominal or ordinal).'],
      ['Numerical variable', 'A variable whose values are numbers with meaningful arithmetic (discrete or continuous).'],
      ['Intraclass correlation (ICC)', 'The share of variance due to differences between clusters; how alike members of the same cluster are.'],
      ['Design effect', 'The factor by which clustering inflates the variance of an estimate relative to simple random sampling.'],
    ],
    math: [
      [r`\text{DEFF}=1+(m-1)\rho`, 'Design effect for clusters of size m with intraclass correlation ρ.'],
      [r`n_{\text{eff}}=\frac{n}{\text{DEFF}}`, 'Effective sample size: the number of independent observations carrying the same information.'],
    ],
    example: {
      title: 'Sharpening an investigative question',
      q: 'A class writes: “Do people like sport?” Improve it into a comparison question with named variables and a population.',
      a: '“Do Year 10 students at our school who belong to a sports club report more minutes of physical activity per week than Year 10 students who do not?” Population: Year 10 students at the school; grouping variable: club membership (categorical); response: weekly minutes of activity (numerical); intent: comparison. It can be answered with a sample and a plan to collect the two variables.',
    },
    pitfall: ['A question about “the students in our sample” is the investigative question.', 'The interest is almost always the population the sample represents. A question restricted to the sample can be answered by looking at the data, with no statistics needed, and says nothing beyond it.'],
    extension: ['Multilevel models', 'When data are clustered (students in classes in schools; repeated measures within people), multilevel (mixed-effects) models estimate effects at each level and handle the dependence directly, instead of only correcting the sample size.'],
    checks: [
      { p: r`Clusters of 11 people with ICC 0.05: what is the design effect?`, hint: '1 + (m − 1)ρ.', num: 1.5, tol: 0, why: r`$1+10\times0.05=1.5$.` },
      { p: r`What does this print?

${py`
n, m, icc = 1000, 50, 0.02
print(round(n / (1 + (m - 1) * icc)))
`}`, hint: 'Compute the design effect first.', num: 505, tol: 0, why: 'DEFF = 1 + 49 × 0.02 = 1.98, so 1000 clustered observations are worth about 505 independent ones.' },
    ],
    qs: [
      nq('application', r`A survey samples 40 villages with 20 households each. The ICC for the outcome is 0.15. What is the effective sample size (nearest whole number)?`, 208, 1, r`There are $40\times20=800$ households. DEFF $=1+19\times0.15=3.85$, so $n_{\text{eff}}=800/3.85\approx208$.`, 'Design effect'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
class_effect = rng.normal(0, 1, 30).repeat(20)        # 30 classes of 20
scores = class_effect + rng.normal(0, 3, 600)
between = np.var(class_effect)
print(round(between / np.var(scores), 2))
`}`, 0.07, 0.01, 'The true ICC is 1/(1 + 9) = 0.1 (between-class variance 1, within-class 9). With only 30 class effects drawn, this sample happens to give 0.07: an ICC estimated from few clusters is itself uncertain.', 'Intraclass correlation'),
      nq('application', r`How many people per cluster make the design effect equal to 3 when ρ = 0.1?`, 21, 0, r`$1+(m-1)0.1=3\Rightarrow m=21$.`, 'Cluster size'),
      mc('concept', 'Which is a relationship investigative question?', [
        ['Is there a relationship between hours of part-time work and exam marks for Year 12 students at our school?', 'Correct: two numerical variables, one population.'],
        ['What is the typical exam mark of Year 12 students?', 'That is a summary question.'],
        ['Do girls and boys differ in exam marks?', 'That is a comparison question.'],
        ['What marks did the students in my sample get?', 'That is about the sample only.'],
      ], 'Relationship questions link two numerical variables.', 'Kinds of investigative question', 1),
      mc('transfer', 'A new reading scheme is given to 10 schools and compared with 10 others, with 2,000 pupils in all. What is the unit that received the treatment?', [
        ['The school', 'Correct: schools, not pupils, were assigned; the analysis must respect that.'],
        ['The pupil', 'Pupils did not choose or receive the scheme individually.'],
        ['The reading test', 'That is the outcome measure.'],
        ['The teacher', 'Teachers are inside schools; assignment was by school.'],
      ], 'The unit of assignment sets the unit of analysis.', 'Unit of analysis'),
      mc('interpretation', 'A cluster-randomised study analysed 2,000 pupils as if independent and found p = 0.01. What is the likely effect of correcting for clustering?', [
        ['The p-value will grow, possibly above 0.05, because the effective sample is smaller', 'Correct: ignoring clustering understates standard errors.'],
        ['The p-value will shrink', 'Clustering reduces information, so uncertainty increases.'],
        ['Nothing will change', 'With a non-zero ICC, the standard errors change.'],
        ['The effect estimate will reverse direction', 'The estimate is usually similar; its precision is what changes.'],
      ], 'Clustering inflates the variance.', 'Clustered data', 3),
    ],
  },
];
