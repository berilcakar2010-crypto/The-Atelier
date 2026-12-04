import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Modeling Units 5–6: stochastic and agent-based models, and fitting, validation and sensitivity. */
export const modC: NoteSpec[] = [
  {
    id: 'mod-u5-5-1',
    title: 'Random Walks and Monte Carlo',
    core: r`A **simple symmetric random walk** starts at 0 and moves $+1$ or $-1$ with probability $\tfrac12$ each step. After $n$ steps the position $S_n$ has
$$\mathbb E[S_n]=0,\qquad \operatorname{Var}(S_n)=n,\qquad \sqrt{\mathbb E[S_n^2]}=\sqrt n.$$
So the typical distance grows like $\sqrt n$, not $n$: 10 after 100 steps. This $\sqrt n$ law is the signature of **diffusion**, from molecules in a gas to the spread of a rumour.

**Exact probabilities.** After 2 steps the walk is at $-2$, 0 or 2 with probabilities $\tfrac14,\tfrac12,\tfrac14$. After an odd number of steps it cannot be at 0.

**Monte Carlo.** When a quantity is an expectation, estimate it by averaging random samples. Throw $N$ random points into the unit square; the fraction landing in the quarter disc $x^2+y^2\le1$ estimates its area $\pi/4\approx0.785$. The estimate’s **standard error** is
$$\sqrt{p(1-p)/N},$$
about $0.0041$ for $N=10\,000$. Error falls like $1/\sqrt N$ in any dimension, which is why Monte Carlo wins for high-dimensional integrals.

**Modelling with random walks.** Biased walks model drift (a step $+1$ with probability $p>\tfrac12$ drifts at speed $2p-1$); walks with absorbing barriers model ruin and extinction; walks in two or three dimensions model foraging and diffusion.`,
    terms: [
      ['Random walk', 'A sequence of positions built from independent random steps.'],
      ['Diffusion', 'Spreading whose typical distance grows like the square root of time.'],
      ['Monte Carlo method', 'Estimating a quantity by averaging random samples.'],
      ['Standard error', 'The typical error of an average of N samples, σ/√N.'],
      ['Absorbing barrier', 'A state that, once reached, is never left.'],
    ],
    math: [
      [r`\operatorname{Var}(S_n)=n,\qquad \text{RMS}=\sqrt n`, 'Spread of a symmetric walk.'],
      [r`\text{SE}=\sqrt{p(1-p)/N}`, 'Standard error of a Monte Carlo proportion.'],
    ],
    example: {
      title: 'Two steps',
      q: r`What is the chance that a symmetric walk is back at 0 after 2 steps?`,
      a: r`The paths $+-$ and $-+$ return, out of 4 equally likely paths: $\tfrac12$.`,
    },
    pitfall: ['“After 100 steps the walker is about 100 steps away.”', 'Steps in opposite directions cancel; the typical distance is √100 = 10.'],
    extension: ['Recurrence', 'A symmetric walk returns to its start with probability 1 in one and two dimensions but not in three (Pólya’s theorem).'],
    checks: [
      { p: 'What is the root-mean-square distance of a symmetric walk after 100 steps?', hint: r`$\sqrt n$.`, num: 10, tol: 0, why: '√100 = 10.' },
      { p: 'What is the probability of being at 0 after 2 steps?', hint: 'Count the paths.', num: 0.5, tol: 0, why: '2 of 4 paths.' },
    ],
    qs: [
      nq('application', 'What is the variance of a symmetric walk’s position after 50 steps?', 50, 0, r`$\operatorname{Var}=n$.`, 'Variance of a walk'),
      nq('application', 'What fraction of random points in the unit square fall inside the quarter disc, on average? Three decimals.', 0.785, 0.001, r`$\pi/4\approx0.7854$.`, 'Monte Carlo'),
      nq('application', 'What is the standard error of that fraction with N = 10 000 points? Give it × 1000, two decimals.', 4.11, 0.01, r`$\sqrt{0.7854\cdot0.2146/10^4}\approx0.00411$.`, 'Standard error'),
      mc('concept', 'Why does a random walk’s distance grow like √n rather than n?', [
        ['Independent steps add their variances, not their sizes, and many cancel', 'Correct.'],
        ['Steps get shorter over time', 'They are all ±1.'],
        ['The walk is biased towards 0', 'It is symmetric.'],
        ['Because it returns to 0', 'Returns happen, but the variance argument is the reason.'],
      ], 'Var(S_n) = n, so the RMS is √n.', 'Diffusive scaling'),
      mc('transfer', 'A Monte Carlo estimate has standard error 0.01 with 10 000 samples. How many samples give about 0.001?', [
        ['About 1 000 000', 'Correct: error ∝ 1/√N.'],
        ['About 100 000', 'That gives about 0.003.'],
        ['About 20 000', 'Far too few.'],
        ['About 10 000 000 000', 'Far too many.'],
      ], 'Ten times the accuracy needs a hundred times the samples.', 'Monte Carlo cost'),
      mc('interpretation', 'Simulated walks of 400 steps end on average 20 steps from the start in the RMS sense. What does that support?', [
        ['The √n law, since √400 = 20', 'Correct.'],
        ['A biased walk', 'A bias would add drift of order n.'],
        ['A broken random number generator', 'It is the expected value.'],
        ['Ballistic motion', 'That would give 400.'],
      ], 'RMS distance √n is the diffusive signature.', 'Checking simulations'),
    ],
  },
  {
    id: 'mod-u5-5-2',
    title: 'Stochastic Population Models',
    core: r`Deterministic models follow averages. When numbers are small, chance can wipe a population out even though its average grows.

**Linear birth–death process.** Each individual gives birth at rate $\lambda$ and dies at rate $\mu$. The mean obeys the deterministic model $m'=(\lambda-\mu)m$, so $m(t)=m_0e^{(\lambda-\mu)t}$; with $\lambda-\mu=1$ and one founder, $m(2)=e^2\approx7.39$. But the **probability of eventual extinction** starting from one individual is
$$q=\min\Big(1,\frac\mu\lambda\Big),$$
0.5 for $\lambda=2$, $\mu=1$. Lineages die out independently, so from $n$ founders extinction has probability $q^n$: $0.125$ for three.

**Branching processes.** In a **Galton–Watson** process each individual leaves a random number of offspring. If each leaves 2 with probability $p$ and none with probability $1-p$, the mean is $2p$ and the extinction probability is the smallest root of $s=(1-p)+ps^2$: $(1-p)/p$ when $p>\tfrac12$. For $p=0.6$ the mean is 1.2 but extinction still has probability $\tfrac23$.

**Lessons.**
- When the mean offspring number is at most 1, extinction is certain, even if a deterministic model with mean exactly 1 predicts a constant population.
- When it exceeds 1, the population either dies out early or grows roughly as the deterministic model predicts.
- Small founding populations, such as a reintroduced species, face a large risk that averages hide.

**Simulation.** The **Gillespie algorithm** simulates such processes exactly: wait an exponential time with rate $(\lambda+\mu)n$, then choose a birth with probability $\lambda/(\lambda+\mu)$, otherwise a death.`,
    terms: [
      ['Birth–death process', 'A random population changing by single births and deaths.'],
      ['Extinction probability', 'The chance that the population eventually reaches zero.'],
      ['Galton–Watson process', 'A branching process in which each individual has a random number of offspring.'],
      ['Mean offspring number', 'The average number of offspring per individual; extinction is certain when it is at most 1.'],
      ['Gillespie algorithm', 'An exact simulation method for continuous-time random events.'],
    ],
    math: [
      [r`q=\min(1,\mu/\lambda),\qquad P(\text{extinct}\mid n)=q^n`, 'Extinction in the linear birth–death process.'],
      [r`s=\sum_kp_ks^k`, 'Extinction probability as the smallest fixed point of the offspring generating function.'],
    ],
    example: {
      title: 'A small reintroduction',
      q: r`Birth rate 2, death rate 1, three founders. What is the chance the population dies out?`,
      a: r`Each lineage dies out with probability $1/2$, independently: $(1/2)^3=0.125$.`,
    },
    pitfall: ['“If the average grows, the population survives.”', 'With λ = 2 and μ = 1 the mean grows exponentially, yet a single founder’s line dies out half the time.'],
    extension: ['Demographic and environmental noise', 'Chance in individual births and deaths matters at small sizes; random good and bad years affect populations of every size.'],
    checks: [
      { p: 'With birth rate 2 and death rate 1, what is the extinction probability from one individual?', hint: r`$\mu/\lambda$.`, num: 0.5, tol: 0, why: '1/2.' },
      { p: 'And from three individuals?', hint: 'Lineages are independent.', num: 0.125, tol: 0, why: '0.5³.' },
    ],
    qs: [
      nq('application', 'Each individual has 2 offspring with probability 0.6 and none otherwise. What is the extinction probability from one individual? Three decimals.', 0.667, 0.001, r`Smallest root of $s=0.4+0.6s^2$: $0.4/0.6$.`, 'Branching processes'),
      nq('application', 'What is the mean offspring number in that process?', 1.2, 0, r`$2\times0.6$.`, 'Mean offspring'),
      nq('application', 'With λ − μ = 1 and one founder, what is the expected population at t = 2? Three decimals.', 7.389, 0.001, r`$e^2$.`, 'Mean growth'),
      mc('concept', 'Why can a population with a growing mean still go extinct with high probability?', [
        ['The mean averages over lineages that die out early and a few that grow large', 'Correct.'],
        ['Because the mean is computed wrongly', 'It is correct.'],
        ['Because deaths exceed births on average', 'Births exceed deaths here.'],
        ['Extinction is impossible when the mean grows', 'It is not.'],
      ], 'Averages hide the early, decisive randomness.', 'Stochastic vs deterministic'),
      mc('transfer', 'A conservation team can release 2 animals or 6. With λ = 1.5, μ = 1, how do the extinction risks compare?', [
        ['(2/3)² ≈ 0.44 against (2/3)⁶ ≈ 0.088', 'Correct.'],
        ['Both are 2/3', 'More founders give independent chances.'],
        ['Both are zero because λ > μ', 'Extinction is still possible.'],
        ['The larger release is riskier', 'It is safer.'],
      ], 'Extinction probability falls geometrically with the number of founders.', 'Founder numbers'),
      mc('interpretation', 'In 1000 simulations with λ = μ, every population eventually died out, though the mean stayed constant. What does that show?', [
        ['At the critical value extinction is certain, though slow', 'Correct.'],
        ['The simulations are wrong', 'This is the theory.'],
        ['The mean must have fallen', 'The mean stays constant.'],
        ['The deterministic model is exact', 'It misses certain extinction.'],
      ], 'Mean 1 still gives extinction with probability 1.', 'Critical branching'),
    ],
  },
  {
    id: 'mod-u5-5-3',
    title: 'Cellular Automata and Agent-Based Models',
    core: r`Some systems are best modelled by many simple units following **local rules**.

**Elementary cellular automata.** A row of cells, each 0 or 1, updates all at once; each cell’s new state depends on itself and its two neighbours. There are $2^3=8$ neighbourhood patterns, so $2^8=256$ possible rules, numbered by Wolfram’s scheme. **Rule 90** sets a cell to the XOR of its two neighbours. Started from one live cell, it draws a Sierpiński triangle: after $n$ steps there are $2^{s(n)}$ live cells, where $s(n)$ is the number of 1s in the binary form of $n$ (4 after 3 steps, 8 after 7). **Rule 30** looks random and has been used to generate random numbers.

**Game of Life.** On a square grid, each cell sees its 8 neighbours (the **Moore neighbourhood**). A live cell survives with 2 or 3 live neighbours and dies otherwise; a dead cell becomes live with exactly 3. From these rules come still lifes, oscillators such as the period-2 **blinker**, and gliders that travel.

**Agent-based models (ABMs).** Agents with their own state and rules interact in space or on networks. In **Schelling’s segregation model** agents move if fewer than a threshold fraction of neighbours are like them; even mild preferences (about a third) produce strongly segregated patterns. ABMs show **emergence**: global patterns no single agent intends.

**Strengths and cautions.** ABMs capture heterogeneity and local interaction that equations average away, but they have many parameters, results need many runs, and they are harder to analyse; mean-field equations are a useful check.`,
    terms: [
      ['Cellular automaton', 'A grid of cells updated in parallel by a local rule.'],
      ['Elementary cellular automaton', 'A one-dimensional automaton with two states and nearest-neighbour rules; 256 exist.'],
      ['Moore neighbourhood', 'The 8 cells surrounding a cell on a square grid.'],
      ['Agent-based model', 'A model of individual agents with rules and interactions.'],
      ['Emergence', 'Global patterns arising from local interactions.'],
    ],
    math: [
      [r`2^{2^3}=256`, 'Number of elementary rules.'],
      [r`\#\text{live}(n)=2^{s(n)}`, 'Rule 90 from one live cell; s(n) counts the binary 1s of n.'],
    ],
    example: {
      title: 'Rule 90 by hand',
      q: r`Start with one live cell. How many live cells are there after 1, 2 and 3 steps?`,
      a: r`Step 1: the two neighbours (2). Step 2: the centre cells cancel, leaving the two outer cells (2). Step 3: four cells (4), matching $2^{s(n)}$ with $s=1,1,2$.`,
    },
    pitfall: ['“Complex patterns need complex rules.”', 'The Game of Life and Rule 30 produce rich behaviour from rules that fit in one sentence.'],
    extension: ['Computational universality', 'Rule 110 and the Game of Life can simulate any computer, so some questions about their long-run behaviour are undecidable.'],
    checks: [
      { p: 'How many elementary cellular automaton rules are there?', hint: r`Each of the $2^3$ patterns maps to 0 or 1.`, num: 256, tol: 0, why: '2⁸ = 256.' },
      { p: 'How many cells are in the Moore neighbourhood of a cell (not counting the cell itself)?', hint: 'The surrounding 3 × 3 block minus the centre.', num: 8, tol: 0, why: '9 − 1 = 8.' },
    ],
    qs: [
      nq('application', 'Rule 90 starts from one live cell. How many live cells are there after 3 steps?', 4, 0, r`$2^{s(3)}=2^2=4$.`, 'Rule 90'),
      nq('application', 'What is the period of a Game of Life blinker?', 2, 0, 'It alternates between horizontal and vertical.', 'Oscillators'),
      nq('application', 'How many neighbourhood patterns does an elementary cellular automaton rule specify?', 8, 0, r`$2^3$.`, 'Rule tables'),
      mc('concept', 'What is meant by emergence in an agent-based model?', [
        ['Large-scale patterns arise from local rules that do not mention them', 'Correct.'],
        ['Agents follow a global plan', 'There is none.'],
        ['The model has random numbers', 'Randomness is not required.'],
        ['Results are written into the rules', 'They are not.'],
      ], 'Segregation in Schelling’s model is the classic example.', 'Emergence'),
      mc('transfer', 'A town planner wants to study how traffic jams form from drivers braking. Which approach fits best?', [
        ['An agent-based or cellular-automaton model of individual cars', 'Correct: jams emerge from local braking.'],
        ['A single exponential growth equation', 'It ignores interactions.'],
        ['A Fermi estimate only', 'Too coarse for mechanism.'],
        ['Dimensional analysis alone', 'It cannot capture the dynamics.'],
      ], 'Local interactions call for individual-based models.', 'Choosing a model type'),
      mc('interpretation', 'In Schelling’s model, agents happy with a third of like neighbours end up in highly segregated clusters. What does that show?', [
        ['Mild individual preferences can produce strong collective segregation', 'Correct.'],
        ['Agents want complete segregation', 'Their threshold is a third.'],
        ['The model is broken', 'This is its known result.'],
        ['Segregation needs central planning', 'It emerges without it.'],
      ], 'Macro patterns can be far stronger than micro motives.', 'Interpreting ABMs'),
    ],
  },
  {
    id: 'mod-u6-6-1',
    title: 'Least-Squares Fitting',
    core: r`To estimate parameters, choose them to make the model’s predictions close to the data. **Least squares** minimises the sum of squared residuals
$$\text{SSE}=\sum_i\big(y_i-\hat y_i\big)^2.$$

**A straight line.** For $\hat y=a+bx$ the minimiser is
$$b=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad a=\bar y-b\bar x.$$
For the data $(1,2),(2,3),(3,5),(4,6)$: $\bar x=2.5$, $\bar y=4$, $S_{xy}=7$, $S_{xx}=5$, so $b=1.4$ and $a=0.5$. The fitted values $1.9,3.3,4.7,6.1$ leave residuals $0.1,-0.3,0.3,-0.1$, which sum to 0, and $\text{SSE}=0.2$. The line passes through $(\bar x,\bar y)$, and predicts $7.5$ at $x=5$.

**Goodness of fit.** $R^2=1-\text{SSE}/S_{yy}$ is the fraction of variation explained: here $S_{yy}=10$ and $R^2=0.98$.

**Linearising.** Exponential models $y=Ae^{kx}$ become linear in $\ln y=\ln A+kx$; power laws $y=Ax^p$ become linear in $\log y$ against $\log x$. Note that least squares on the transformed data weights errors differently.

**Nonlinear models.** When the parameters enter nonlinearly (a logistic curve, an SIR model) the SSE is minimised numerically, by Gauss–Newton or general optimisers, starting from a sensible guess.

**Check the residuals.** Plot them: random scatter supports the model; curvature, trends or funnel shapes point to a missing term or the wrong error model.`,
    terms: [
      ['Residual', 'An observed value minus the model’s prediction.'],
      ['Least squares', 'Choosing parameters to minimise the sum of squared residuals.'],
      ['Coefficient of determination', 'R² = 1 − SSE/S_yy, the fraction of variation explained.'],
      ['Linearisation', 'Transforming a model so its parameters can be fitted by a straight line.'],
      ['Residual plot', 'Residuals against fitted values or inputs, used to diagnose the model.'],
    ],
    math: [
      [r`b=\frac{S_{xy}}{S_{xx}},\qquad a=\bar y-b\bar x`, 'Least-squares line.'],
      [r`R^2=1-\frac{\text{SSE}}{S_{yy}}`, 'Coefficient of determination.'],
    ],
    example: {
      title: 'Fitting four points',
      q: r`Fit a line to $(1,2),(2,3),(3,5),(4,6)$.`,
      a: r`$b=7/5=1.4$, $a=4-1.4\cdot2.5=0.5$; $\hat y=0.5+1.4x$ with $\text{SSE}=0.2$.`,
    },
    pitfall: ['“A high R² proves the model is right.”', 'A curved relationship can give R² near 1 for a straight line; the residual plot reveals the curvature.'],
    extension: ['Weighted and robust fitting', 'When some data are noisier, weight residuals by 1/σᵢ²; when outliers occur, minimise absolute residuals or use robust losses.'],
    checks: [
      { p: 'What is the least-squares slope for (1, 2), (2, 3), (3, 5), (4, 6)?', hint: r`$S_{xy}/S_{xx}$.`, num: 1.4, tol: 0, why: '7/5.' },
      { p: 'What is the intercept?', hint: r`$\bar y-b\bar x$.`, num: 0.5, tol: 0, why: '4 − 3.5.' },
    ],
    qs: [
      nq('application', 'What is the SSE of that line? Three decimals.', 0.2, 0.001, r`$0.01+0.09+0.09+0.01$.`, 'Residuals'),
      nq('application', 'What is R²? Two decimals.', 0.98, 0, r`$1-0.2/10$.`, 'Goodness of fit'),
      nq('application', 'What does the line predict at x = 5?', 7.5, 0, r`$0.5+7$.`, 'Prediction'),
      mc('concept', 'Why are squared residuals minimised rather than plain residuals?', [
        ['Plain residuals can cancel to zero for a bad line; squares cannot', 'Correct.'],
        ['Squares are easier to type', 'Not a reason.'],
        ['Squares ignore large errors', 'They emphasise them.'],
        ['Because residuals are always positive', 'They have both signs.'],
      ], 'Squaring makes every miss count and gives a smooth minimisation problem.', 'Least squares'),
      mc('transfer', 'Data look like y = Ae^(kx). How can k be estimated with a straight-line fit?', [
        ['Fit ln y against x; the slope estimates k', 'Correct.'],
        ['Fit y against ln x', 'That suits a logarithmic law.'],
        ['Fit ln y against ln x', 'That suits a power law.'],
        ['It cannot be done', 'Linearisation works.'],
      ], 'Take logs to turn products into sums.', 'Linearisation'),
      mc('interpretation', 'Residuals from a straight-line fit form a U shape against x. What should you do?', [
        ['Add curvature, for example a quadratic term', 'Correct.'],
        ['Nothing, R² is high', 'The pattern shows a missing term.'],
        ['Remove the data at both ends', 'That hides the problem.'],
        ['Fit a line through the origin', 'That does not address curvature.'],
      ], 'Systematic residual patterns signal model error.', 'Residual diagnostics'),
    ],
  },
  {
    id: 'mod-u6-6-2',
    title: 'Validation and Model Selection',
    core: r`A model with more parameters always fits its own data at least as well, so fit alone cannot choose between models. **Validation** asks how well a model predicts data it has not seen.

**Overfitting.** A polynomial of degree 5 passes exactly through any 6 points, but between them it may swing wildly and predict badly. Symptoms: low error on the training data, high error on new data. **Underfitting** shows high error on both.

**Hold-out and cross-validation.** Split the data, fit on one part and measure error on the other. In **$k$-fold cross-validation** the data are cut into $k$ parts; each part is held out once (100 points in 5 folds gives test sets of 20) and the errors are averaged.

**Information criteria.** For least-squares fits with Gaussian errors, Akaike’s criterion is
$$\text{AIC}=n\ln\!\Big(\frac{\text{SSE}}{n}\Big)+2k,$$
with $k$ fitted parameters; lower is better. With $n=20$: a 2-parameter model with SSE 40 has $\text{AIC}=20\ln2+4\approx17.86$; a 3-parameter model with SSE 36 has $20\ln1.8+6\approx17.76$, slightly better, by 0.11. The 3-parameter model wins only if its SSE is below $40e^{-0.1}\approx36.19$. The penalty $2k$ stops parameters being added for free. BIC uses $k\ln n$ instead, penalising more.

**Beyond numbers.** A model must also be **plausible** (mechanisms make sense), **robust** (conclusions survive reasonable changes) and fit for purpose. A model that predicts well but for the wrong reason can fail when conditions change.`,
    terms: [
      ['Validation', 'Testing predictions on data not used for fitting.'],
      ['Overfitting', 'Fitting noise as if it were signal, so that new data are predicted badly.'],
      ['Cross-validation', 'Rotating which part of the data is held out and averaging the errors.'],
      ['AIC', 'n ln(SSE/n) + 2k for least-squares models; lower is better.'],
      ['Parsimony', 'Preferring the simpler of two models that explain the data equally well.'],
    ],
    math: [
      [r`\text{AIC}=n\ln(\text{SSE}/n)+2k`, 'Akaike information criterion for least squares.'],
      [r`\text{BIC}=n\ln(\text{SSE}/n)+k\ln n`, 'Bayesian information criterion.'],
    ],
    example: {
      title: 'Is the extra parameter worth it?',
      q: r`$n=20$. Model A: SSE 40, 2 parameters. Model B: SSE 36, 3 parameters. Which has the lower AIC?`,
      a: r`$\text{AIC}_A=20\ln2+4\approx17.86$ and $\text{AIC}_B=20\ln1.8+6\approx17.76$: B, narrowly.`,
    },
    pitfall: ['“The model with the smallest training error is best.”', 'Adding parameters always lowers training error; only held-out error or a penalised criterion compares fairly.'],
    extension: ['Bias–variance trade-off', 'Expected prediction error splits into bias (from too simple a model), variance (from too flexible a model) and irreducible noise.'],
    checks: [
      { p: 'What is the AIC of a 2-parameter model with SSE 40 and n = 20? Two decimals.', hint: r`$20\ln2+4$.`, num: 17.86, tol: 0.01, why: '13.86 + 4.' },
      { p: 'What is the AIC of a 3-parameter model with SSE 36 and n = 20? Two decimals.', hint: r`$20\ln1.8+6$.`, num: 17.76, tol: 0.01, why: '11.76 + 6.' },
    ],
    qs: [
      nq('application', 'By how much is the second model’s AIC lower? Two decimals.', 0.11, 0.005, r`$17.863-17.756\approx0.107$.`, 'Comparing AIC'),
      nq('application', 'In 5-fold cross-validation of 100 data points, how many points are in each test set?', 20, 0, '100/5.', 'Cross-validation'),
      nq('application', 'What polynomial degree is needed to pass exactly through 6 points with distinct x?', 5, 0, 'n points need degree n − 1.', 'Overfitting'),
      mc('concept', 'Why does AIC add 2k to the fit term?', [
        ['To penalise extra parameters, which always improve the fit to the same data', 'Correct.'],
        ['To make AIC positive', 'It can be negative.'],
        ['Because each parameter doubles the error', 'Not so.'],
        ['To reward complex models', 'It penalises them.'],
      ], 'The penalty estimates the optimism of the training fit.', 'Information criteria'),
      mc('transfer', 'A growth model fits 2010–2020 data perfectly but badly predicts 2021–2023. What is the most likely problem?', [
        ['Overfitting, or a mechanism that changed', 'Correct.'],
        ['Underfitting', 'The fit was perfect.'],
        ['Too little training error', 'That is a symptom, not a fix.'],
        ['The data are wrong', 'Possible, but not the first suspect.'],
      ], 'Out-of-sample failure reveals overfitting or broken assumptions.', 'Out-of-sample testing'),
      mc('interpretation', 'Training error falls steadily with model complexity, while validation error falls and then rises. Where should you stop?', [
        ['At the minimum of the validation error', 'Correct.'],
        ['At the most complex model', 'Its validation error is high.'],
        ['At the simplest model', 'It underfits.'],
        ['Where training error is zero', 'That is overfitting.'],
      ], 'Validation error estimates performance on new data.', 'Model selection'),
    ],
  },
  {
    id: 'mod-u6-6-3',
    title: 'Sensitivity Analysis',
    core: r`**Sensitivity analysis** asks how much a model’s output changes when its inputs or parameters change. It shows which parameters must be known precisely and which hardly matter.

**Relative sensitivity.** For an output $y$ and parameter $p$,
$$S_p=\frac{\partial y}{\partial p}\cdot\frac{p}{y},$$
the percentage change in $y$ per percentage change in $p$ (for small changes). For a power law $y=Ap^n$, $S_p=n$ everywhere.

**Examples.**
- Pendulum $T=2\pi\sqrt{L/g}$: $S_L=\tfrac12$, $S_g=-\tfrac12$. A 10 % longer string lengthens the period by about 5 % (exactly $\sqrt{1.1}-1\approx4.88\%$).
- Maximum sustainable yield $rK/4$: $S_r=S_K=1$.
- SIR: $R_0=\beta/\gamma$ has $S_\beta=1$, $S_\gamma=-1$.
- $y=e^{0.5p}$: $S_p=0.5p$, which is 2 at $p=4$: sensitivity can vary across the parameter space.
- $y=3p^2$ at $p=2$: $dy/dp=12$, $S_p=12\cdot2/12=2$.

**Local and global.** Derivatives give *local* sensitivity at one parameter set, one parameter at a time. **Global** methods vary all parameters over their plausible ranges at once (by sampling) and attribute the output’s variance to each, capturing interactions and nonlinearity.

**Using the results.** Parameters with large $|S|$ deserve better measurement; conclusions that flip within plausible ranges must be reported with that caveat. Sensitivity near a threshold, such as $R_0$ near 1 or a harvest near the MSY, is typically large, so decisions there need extra care.`,
    terms: [
      ['Sensitivity analysis', 'Measuring how outputs respond to changes in inputs or parameters.'],
      ['Relative sensitivity', 'S_p = (∂y/∂p)(p/y), the elasticity of y with respect to p.'],
      ['Local sensitivity', 'Sensitivity by derivatives at one parameter set.'],
      ['Global sensitivity', 'Sensitivity over the whole plausible parameter range, including interactions.'],
      ['Robust conclusion', 'A conclusion that holds across plausible parameter values.'],
    ],
    math: [
      [r`S_p=\frac{\partial y}{\partial p}\frac{p}{y}`, 'Relative sensitivity (elasticity).'],
      [r`y=Ap^n\ \Rightarrow\ S_p=n`, 'Power laws have constant relative sensitivity.'],
    ],
    example: {
      title: 'A longer pendulum',
      q: r`A pendulum’s length rises by 10 %. By how much does its period change?`,
      a: r`$S_L=\tfrac12$ predicts about 5 %; exactly $\sqrt{1.1}-1\approx4.88\%$.`,
    },
    pitfall: ['“A parameter with a large derivative is the most important.”', 'Derivatives depend on units; relative sensitivities, or the spread of the output over plausible ranges, compare parameters fairly.'],
    extension: ['Variance-based (Sobol) indices', 'They split the output variance into parts due to each parameter and to their interactions, estimated by Monte Carlo sampling.'],
    checks: [
      { p: 'What is the relative sensitivity of T = 2π√(L/g) to L?', hint: 'T is proportional to L^(1/2).', num: 0.5, tol: 0, why: 'The exponent of L.' },
      { p: 'L rises by 10 %. By what percentage does T rise exactly? Two decimals.', hint: r`$\sqrt{1.1}-1$.`, num: 4.88, tol: 0.01, why: '1.0488 − 1.' },
    ],
    qs: [
      nq('application', 'What is the relative sensitivity of R₀ = β/γ to γ?', -1, 0, r`$R_0\propto\gamma^{-1}$.`, 'Relative sensitivity'),
      nq('application', 'For y = 3p², what is dy/dp at p = 2?', 12, 0, r`$6p=12$.`, 'Derivatives'),
      nq('application', 'For y = e^(0.5p), what is the relative sensitivity at p = 4?', 2, 0, r`$S_p=0.5p=2$.`, 'Varying sensitivity'),
      mc('concept', 'Why use relative rather than absolute sensitivity to compare parameters?', [
        ['It is dimensionless, so parameters with different units can be compared', 'Correct.'],
        ['It is always smaller', 'Not necessarily.'],
        ['It needs no derivative', 'It uses one.'],
        ['It is global by definition', 'It is local.'],
      ], 'Percentage per percentage removes units.', 'Elasticities'),
      mc('transfer', 'A model’s prediction depends on 10 uncertain parameters that may interact. Which analysis fits best?', [
        ['A global analysis that samples all parameters together', 'Correct.'],
        ['One derivative at the best-fit values', 'That misses interactions and nonlinearity.'],
        ['Changing one parameter by 1 % only', 'Too narrow.'],
        ['None: fit the model better', 'Fitting does not reveal sensitivity.'],
      ], 'Interactions call for global methods.', 'Global sensitivity'),
      mc('interpretation', 'A recommendation reverses when an uncertain parameter moves within its plausible range. How should it be reported?', [
        ['As not robust, with the parameter named as the key uncertainty', 'Correct.'],
        ['As certain, using the best estimate', 'That hides the risk.'],
        ['Not at all', 'The result is still informative.'],
        ['By choosing the range that supports the recommendation', 'That is biased.'],
      ], 'Sensitivity analysis is about honest uncertainty.', 'Communicating robustness'),
    ],
  },
];
