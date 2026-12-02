import type { Enrichment } from './kit';

const r = String.raw;

/** AP Statistics: Unit 4 (probability and random variables) and Unit 5 (sampling distributions). */
export const statsEnrichB: Record<string, Enrichment> = {
  'stats-u4-prob-4-1': {
    terms: [['Random process', 'A process whose individual outcomes are unpredictable but which shows a regular pattern over many repetitions.'], ['Probability', 'The long-run relative frequency of an outcome.'], ['Law of large numbers', 'As the number of trials grows, the relative frequency settles towards the true probability.']],
    ex: ['Short-run vs long-run', 'A fair coin is tossed 10 times and gives 7 heads. After 1000 tosses, what proportion of heads do you expect, and why?', 'About 0.5. The law of large numbers says the proportion converges to the true probability. Early runs of heads are not "corrected" by later tails; they are simply diluted by many more tosses.'],
    pf: ['After five reds in a row on a roulette wheel, black is "due".', 'Spins are independent: the wheel has no memory. The probability of black is the same on every spin (the gambler’s fallacy).'],
    x: ['Streaks are normal', 'In 100 fair coin tosses, the longest run of heads or tails is usually 6 or 7. People inventing "random" sequences avoid such streaks, which is how teachers can often spot fake coin-toss homework.'],
    steps: [
      ['A die is rolled 600 times. About how many sixes do you expect?', '600 × 1/6.', 100, 'Long-run frequency.'],
      ['After 4 heads in a row, P(heads on the next toss of a fair coin)?', 'Independent tosses.', 0.5, 'Still 0.5.'],
    ],
    qs: [
      { stem: 'A spinner landed on blue 312 times in 1200 spins. Estimate P(blue).', skill: 'application', num: 0.26, tol: 0.001, sol: '312/1200.', concept: 'Relative frequency' },
      { stem: 'A small hospital and a large hospital record births. Which is more likely to have a day on which more than 60% of babies are boys?', skill: 'transfer', opts: [['The small hospital: proportions vary more in small samples', 'Correct.'], ['The large hospital', 'Larger samples stay closer to 50%.'], ['Equally likely', 'Variability depends on size.'], ['Neither', 'It happens.']], sol: 'Law of large numbers: bigger samples are more stable.', concept: 'Law of large numbers' },
    ],
  },
  'stats-u4-prob-4-2': {
    terms: [['Simulation', 'Imitating a random process with random numbers to estimate probabilities.'], ['Trial', 'One repetition of the simulated process.'], ['Random digit table / generator', 'A source of equally likely digits used to model outcomes.']],
    ex: ['Designing a simulation', 'A basketball player makes 70% of free throws. Estimate P(she makes at least 4 of 5).', 'Let digits 0–6 = make, 7–9 = miss. One trial: read 5 digits, count makes. Repeat 200 trials; the proportion with 4 or 5 makes estimates the probability (true value about 0.53).'],
    pf: ['A simulation with 20 trials gives the exact probability.', 'Simulations estimate. More trials give estimates closer to the true value; with 20 trials the estimate may be off by 0.1 or more.'],
    x: ['Monte Carlo methods', 'Physicists, engineers and banks use millions of simulated trials to estimate probabilities too complex to calculate, from nuclear reactions to financial risk. The method was named after the Monte Carlo casino.'],
    steps: [
      ['To simulate an event with probability 0.3 using digits 0–9, how many digits should represent it?', '0.3 × 10.', 3, 'For example 0, 1, 2.'],
      ['In 250 simulated trials, 85 succeed. Estimated probability?', '85/250.', 0.34, 'An estimate.'],
    ],
    qs: [
      { stem: 'Using two-digit numbers 00–99, which assignment models an event with probability 0.15?', skill: 'application', opts: [['00–14 = event', 'Correct: 15 of 100.'], ['00–15 = event', 'That is 16 numbers.'], ['0–1 = event', 'Two-digit labels needed.'], ['15 = event', 'One of 100.']], sol: '15 equally likely labels out of 100.', concept: 'Designing a simulation' },
      { stem: 'Two students simulate the same game: one with 50 trials gets 0.42, the other with 5000 trials gets 0.37. Which estimate should you trust more?', skill: 'transfer', opts: [['0.37: more trials means less variability', 'Correct.'], ['0.42: it was first', 'No.'], ['Average them equally', 'They do not deserve equal weight.'], ['Neither', 'Simulations are useful.']], sol: 'Precision improves with the number of trials.', concept: 'Simulation precision' },
    ],
  },
  'stats-u4-prob-4-3': {
    terms: [['Sample space', 'The set of all possible outcomes.'], ['Event', 'A subset of outcomes.'], ['Equally likely outcomes', 'P(A) = (number of outcomes in A)/(total outcomes).'], ['Complement', 'P(not A) = 1 − P(A).']],
    ex: ['Two dice', 'Two fair dice are rolled. Find P(sum = 7) and P(sum ≥ 3).', 'There are 36 equally likely outcomes. Sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1), so 6/36 = 1/6. Sum ≥ 3: use the complement. Sum < 3 only for (1,1), so P = 1 − 1/36 = 35/36.'],
    pf: ['With two dice the sums 2 to 12 are equally likely.', 'Sums are not equally likely: 7 can happen 6 ways, 2 only 1 way. Only the 36 ordered pairs are equally likely.'],
    x: ['At least one', 'P(at least one six in 4 rolls) = 1 − (5/6)⁴ ≈ 0.518. This calculation, posed to Pascal by the gambler Chevalier de Méré in 1654, helped start probability theory.'],
    steps: [
      ['P(not rolling a 6) on one die?', '1 − 1/6.', 0.8333, 'Complement rule.'],
      ['Number of outcomes when tossing 3 coins?', '2 × 2 × 2.', 8, 'HHH … TTT.'],
    ],
    qs: [
      { stem: 'P(at least one head in 3 tosses of a fair coin)?', skill: 'application', num: 0.875, tol: 0.001, sol: '1 − (1/2)³ = 7/8.', concept: 'Complement rule' },
      { stem: 'A password is 4 digits. A thief tries 100 random passwords (without repeats). P(the thief succeeds)?', skill: 'transfer', num: 0.01, tol: 0.0001, sol: '100 of 10 000 equally likely codes.', concept: 'Equally likely outcomes' },
    ],
  },
  'stats-u4-prob-4-4': {
    terms: [['Mutually exclusive (disjoint)', 'Events that cannot happen together: P(A and B) = 0.'], ['Addition rule (disjoint)', 'P(A or B) = P(A) + P(B).'], ['General addition rule', 'P(A or B) = P(A) + P(B) − P(A and B).']],
    ex: ['Overlapping events', 'In a class, 60% take French, 40% take German, 15% take both. What is P(French or German)?', 'P = 0.60 + 0.40 − 0.15 = 0.85. The 15% who take both were counted twice, so subtract once. A Venn diagram makes this clear.'],
    pf: ['Mutually exclusive events are independent.', 'If A and B are disjoint and both possible, knowing A happened tells you B did not, so they are strongly dependent.'],
    x: ['Inclusion–exclusion', 'For three events: P(A∪B∪C) = P(A) + P(B) + P(C) − P(A∩B) − P(A∩C) − P(B∩C) + P(A∩B∩C). The pattern (add singles, subtract pairs, add triples) extends to any number of events.'],
    steps: [
      ['P(red card or a king) from a standard deck? (4 d.p.)', '26/52 + 4/52 − 2/52.', 0.5385, '28/52.'],
      ['Rolling a 2 and rolling a 5 on one die are…', 'Can both happen on one roll?', ['mutually exclusive', 'independent', 'complements'], 'They cannot occur together.'],
    ],
    qs: [
      { stem: 'P(A) = 0.5, P(B) = 0.3, P(A or B) = 0.65. Find P(A and B).', skill: 'application', num: 0.15, tol: 0.001, sol: '0.5 + 0.3 − 0.65.', concept: 'General addition rule' },
      { stem: 'A survey reports 70% of people own a car and 50% own a bike. Is it possible that P(car or bike) = 1.2?', skill: 'transfer', opts: [['No: probabilities cannot exceed 1, so at least 20% own both', 'Correct.'], ['Yes', 'Impossible.'], ['Only if they are disjoint', 'Then the sum would exceed 1, which is impossible.'], ['Yes, for large samples', 'No.']], sol: 'P(A and B) ≥ 0.7 + 0.5 − 1 = 0.2.', concept: 'Overlapping events' },
    ],
  },
  'stats-u4-prob-4-5': {
    terms: [['Conditional probability', 'P(A | B) = P(A and B)/P(B): the probability of A given B occurred.'], ['General multiplication rule', 'P(A and B) = P(A)·P(B | A).'], ['Tree diagram', 'Branches show stages; multiply along branches, add across end results.']],
    ex: ['A medical test', '1% of people have a disease. A test detects it 95% of the time and gives a false positive 5% of the time. If someone tests positive, what is P(disease)?', 'Per 10 000 people: 100 have it, 95 test positive. Of 9900 without it, 495 test positive. P(disease | positive) = 95/(95 + 495) ≈ 0.161. A positive result raises the probability from 1% to only about 16%.'],
    pf: ['P(A | B) = P(B | A).', 'Direction matters. P(positive | disease) = 0.95, but P(disease | positive) ≈ 0.16. Confusing them is called the prosecutor’s fallacy.'],
    x: ['Bayes’ rule', 'P(B | A) = P(A | B)·P(B)/P(A). It is how spam filters, medical diagnosis and search engines update probabilities as evidence arrives.'],
    steps: [
      ['Of 50 students, 20 play an instrument; 8 of those also sing. P(sings | plays)?', '8/20.', 0.4, 'Restrict to instrument players.'],
      ['P(A) = 0.6, P(B | A) = 0.3. P(A and B)?', 'Multiply.', 0.18, 'General multiplication rule.'],
    ],
    qs: [
      { stem: 'Two cards are drawn without replacement. P(both aces)? (4 d.p.)', skill: 'application', num: 0.0045, tol: 0.0002, sol: '(4/52)(3/51) ≈ 0.0045.', concept: 'Multiplication rule without replacement' },
      { stem: 'A lie detector flags 90% of liars and 10% of truth-tellers. If 5% of people tested lie, what proportion of flagged people are liars? (3 d.p.)', skill: 'transfer', num: 0.321, tol: 0.003, sol: '0.045/(0.045 + 0.095) ≈ 0.321.', concept: 'Conditional probability with a tree' },
    ],
  },
  'stats-u4-prob-4-6': {
    terms: [['Independent events', 'Knowing one occurred does not change the probability of the other: P(A | B) = P(A).'], ['Multiplication rule (independent)', 'P(A and B) = P(A)·P(B).'], ['Checking independence', 'Compare P(A | B) with P(A), or P(A and B) with P(A)P(B).']],
    ex: ['Checking with a table', 'Of 200 students, 120 like maths, 80 are in the science club, and 48 are both. Are "likes maths" and "science club" independent?', 'P(maths) = 0.6. P(maths | club) = 48/80 = 0.6. Equal, so independent. Equivalently P(both) = 0.24 = 0.6 × 0.4.'],
    pf: ['Events that seem unrelated are always independent.', 'Independence must be checked from probabilities or justified by the process (e.g. separate coin tosses). Real-world events often have hidden links.'],
    x: ['Independence assumptions in risk', 'In 2008, models assumed mortgage defaults in different regions were nearly independent. When house prices fell everywhere, defaults happened together, and the probability of many failing at once had been vastly underestimated.'],
    steps: [
      ['P(A) = 0.4, P(B) = 0.5, independent. P(A and B)?', 'Multiply.', 0.2, '0.4 × 0.5.'],
      ['P(A) = 0.3, P(A | B) = 0.5. Are A and B independent?', 'Compare.', ['No', 'Yes'], 'Knowing B changes the probability of A.'],
    ],
    qs: [
      { stem: 'A machine part fails with probability 0.02, independently each day. P(no failure in 30 days)? (3 d.p.)', skill: 'application', num: 0.545, tol: 0.002, sol: '0.98³⁰ ≈ 0.545.', concept: 'Independent events' },
      { stem: 'P(rain today) = 0.3 and P(rain tomorrow) = 0.3. A student says P(rain both days) = 0.09. When is this wrong?', skill: 'transfer', opts: [['When rain on consecutive days is not independent (weather persists)', 'Correct.'], ['Never', 'Independence is assumed.'], ['When P(rain) < 0.5', 'Irrelevant.'], ['Always: it should be 0.6', 'That is adding.']], sol: 'Multiplication needs independence.', concept: 'Independence in context' },
    ],
  },
  'stats-u4-rv-4-7': {
    terms: [['Random variable', 'A numerical outcome of a random process.'], ['Discrete random variable', 'Takes a countable set of values, each with a probability.'], ['Probability distribution', 'All possible values with their probabilities, summing to 1.'], ['Cumulative probability', 'P(X ≤ x).']],
    ex: ['Building a distribution', 'X = number of heads in 2 tosses of a fair coin. Give its distribution and P(X ≥ 1).', 'Outcomes HH, HT, TH, TT: P(X=0) = 0.25, P(X=1) = 0.5, P(X=2) = 0.25. P(X ≥ 1) = 0.75.'],
    pf: ['A probability distribution can have probabilities adding to more than 1 if outcomes overlap.', 'Values of a random variable are distinct outcomes; their probabilities must each be between 0 and 1 and sum to exactly 1.'],
    x: ['Continuous random variables', 'For a continuous variable (like time), P(X = exact value) = 0; probabilities are areas under a density curve over intervals. The Normal distribution is the most important example.'],
    steps: [
      ['P(X=0) = 0.2, P(X=1) = 0.5, P(X=2) = k. Find k.', 'Sum to 1.', 0.3, '1 − 0.7.'],
      ['Using that distribution, P(X ≤ 1)?', '0.2 + 0.5.', 0.7, 'Cumulative.'],
    ],
    qs: [
      { stem: 'X takes values 1, 2, 3, 4 with probabilities 0.1, 0.3, 0.4, 0.2. Find P(X > 2).', skill: 'application', num: 0.6, tol: 0.001, sol: '0.4 + 0.2.', concept: 'Discrete distributions' },
      { stem: 'Which is a continuous random variable?', skill: 'transfer', opts: [['The time a customer waits in a queue', 'Correct.'], ['The number of customers in the queue', 'Counted: discrete.'], ['The number of heads in 10 tosses', 'Discrete.'], ['A die roll', 'Discrete.']], sol: 'Measured on a continuum.', concept: 'Discrete vs continuous' },
    ],
  },
  'stats-u4-rv-4-8': {
    terms: [['Expected value', r`$\mu_X=\sum x_ip_i$: the long-run average of X.`], ['Variance', r`$\sigma_X^2=\sum(x_i-\mu_X)^2p_i$.`], ['Standard deviation', r`$\sigma_X=\sqrt{\sigma_X^2}$: typical distance of X from its mean.`]],
    ex: ['Is the game fair?', 'A game costs €2. Roll a die: a 6 wins €10, otherwise nothing. Find the expected net gain.', 'Net gain is €8 with probability 1/6 and −€2 with probability 5/6. E = 8(1/6) − 2(5/6) = (8 − 10)/6 = −€0.33. On average you lose 33 cents per game.'],
    pf: ['The expected value is the most likely outcome.', 'E(X) is a long-run average and may not be a possible value: the expected number on a die is 3.5.'],
    x: ['Insurance', 'Insurers charge more than the expected loss: if a 1-in-1000 event costs €50 000, the expected loss is €50, and premiums might be €70. Customers accept a negative expected value to reduce risk; insurers rely on the law of large numbers.'],
    steps: [
      ['X: 0, 1, 2 with probabilities 0.5, 0.3, 0.2. Find E(X).', '0 + 0.3 + 0.4.', 0.7, 'Weighted average.'],
      ['Same X: E(X²) = 0.3 + 0.8 = 1.1. Var(X) = E(X²) − μ²?', '1.1 − 0.49.', 0.61, 'SD ≈ 0.78.'],
    ],
    qs: [
      { stem: 'A raffle sells 500 tickets at €5; one prize of €1000. What is the expected net value of one ticket?', skill: 'application', num: -3, tol: 0, unit: '€', sol: '1000/500 − 5 = −3.', concept: 'Expected value' },
      { stem: 'Two investments both have expected return 5%. A has SD 1%, B has SD 12%. Which statement is correct?', skill: 'transfer', opts: [['B is much riskier: its returns vary far more', 'Correct.'], ['B will earn more', 'Same expected value.'], ['They are equivalent', 'Risk differs.'], ['A will lose money', 'No.']], sol: 'SD measures variability around the mean.', concept: 'Interpreting SD of a random variable' },
    ],
  },
  'stats-u4-rv-4-9': {
    terms: [['Linear transformation', r`$Y=a+bX$: $\mu_Y=a+b\mu_X$, $\sigma_Y=|b|\sigma_X$.`], ['Sum of random variables', r`$\mu_{X+Y}=\mu_X+\mu_Y$ always.`], ['Variance of a sum/difference', r`If independent: $\sigma^2_{X\pm Y}=\sigma_X^2+\sigma_Y^2$.`]],
    ex: ['Total time', 'Getting ready takes X with mean 20 min, SD 4; travel takes Y with mean 30, SD 3, independent. Find the mean and SD of total time.', r`Mean $20+30=50$ min. Variance $16+9=25$, so SD 5 min (not $4+3=7$).`],
    x: ['Why variances add for differences', r`$X-Y=X+(-Y)$, and $-Y$ has the same variance as $Y$. Subtracting an uncertain quantity adds uncertainty. That is why the SD of a difference of two measurements is larger than either one.`],
    steps: [
      [r`X has mean 10, SD 2. Y = 3X + 5. SD of Y?`, r`$|b|\sigma_X$.`, 6, 'Adding 5 does not change spread.'],
      [r`Independent X, Y with SDs 6 and 8. SD of X − Y?`, r`$\sqrt{36+64}$.`, 10, 'Variances add.'],
    ],
    qs: [
      { stem: 'Apple weights: mean 150 g, SD 10 g, independent. A bag holds 6 apples. SD of the total weight? (2 d.p.)', skill: 'application', num: 24.49, tol: 0.02, sol: '√(6 × 100) ≈ 24.49 g.', concept: 'Sum of independent variables' },
      { stem: 'A student says "6 apples total = 6X, so SD = 60 g". What is wrong?', skill: 'transfer', opts: [['6X means one apple weighed and multiplied; six different apples vary independently, so SD = √6·10', 'Correct.'], ['Nothing', 'Different apples do not all match.'], ['SD should be 10', 'Totals vary more.'], ['SD should be 6', 'No.']], sol: 'X₁ + … + X₆ differs from 6X.', concept: 'Sums vs multiples' },
    ],
  },
  'stats-u4-rv-4-10': {
    terms: [['Binomial setting (BINS)', 'Binary outcomes, Independent trials, fixed Number n, Same success probability p.'], ['Binomial probability', r`$P(X=k)=\binom nk p^k(1-p)^{n-k}$.`], ['Binomial coefficient', r`$\binom nk$ = number of ways to choose which k trials succeed.`]],
    ex: ['A multiple-choice guess', 'A quiz has 10 questions with 4 options each. Guessing randomly, find P(exactly 3 correct).', r`$X\sim B(10,0.25)$. $P(X=3)=\binom{10}3(0.25)^3(0.75)^7=120\cdot0.015625\cdot0.1335\approx0.250$.`],
    pf: ['Drawing 5 cards from a deck and counting hearts is binomial.', 'Without replacement the probability changes each draw, so trials are not independent. It is approximately binomial only if the sample is less than 10% of the population.'],
    x: ['The 10% condition', 'When sampling without replacement from a large population (e.g. polling 1000 of a million voters), the change in p between draws is negligible. If n ≤ 10% of the population, the binomial model is a good approximation.'],
    steps: [
      [r`$\binom52$=?`, 'Ways to choose 2 of 5.', 10, '5!/(2!3!).'],
      [r`$X\sim B(3,0.5)$. P(X = 2)?`, r`$3(0.5)^3$.`, 0.375, '3/8.'],
    ],
    qs: [
      { stem: r`20% of seeds fail to germinate. 8 seeds are planted. P(exactly 1 fails)? (3 d.p.)`, skill: 'application', num: 0.336, tol: 0.002, sol: r`$8(0.2)(0.8)^7\approx0.336$.`, concept: 'Binomial probability' },
      { stem: 'Which setting is binomial?', skill: 'transfer', opts: [['Rolling a die 12 times and counting sixes', 'Correct.'], ['Rolling a die until a six appears', 'No fixed n: geometric.'], ['Drawing 10 cards from a deck without replacement and counting aces', 'Not independent.'], ['Measuring heights of 10 people', 'Not binary.']], sol: 'Check BINS.', concept: 'Binomial conditions' },
    ],
  },
  'stats-u4-rv-4-11': {
    terms: [['Binomial mean', r`$\mu_X=np$.`], ['Binomial SD', r`$\sigma_X=\sqrt{np(1-p)}$.`], ['Shape', 'Skewed right for small p, left for large p, nearly symmetric when np and n(1 − p) are both at least 10.']],
    ex: ['Mean and SD in context', 'An airline knows 8% of booked passengers do not show. For a flight with 200 bookings, find the mean and SD of no-shows.', r`$\mu=200(0.08)=16$; $\sigma=\sqrt{200\cdot0.08\cdot0.92}\approx3.84$. Typically about 16 no-shows, give or take about 4.`],
    pf: [r`The SD of a binomial is $np(1-p)$.`, r`That is the variance. The SD is its square root.`],
    x: ['Normal approximation', r`When $np\ge10$ and $n(1-p)\ge10$, a binomial is approximately Normal with mean $np$ and SD $\sqrt{np(1-p)}$. This is why the Normal model works for sample proportions (Unit 5).`],
    steps: [
      [r`$X\sim B(50,0.3)$. Mean?`, 'np.', 15, '50 × 0.3.'],
      [r`SD of $B(50,0.3)$? (2 d.p.)`, r`$\sqrt{50\cdot0.3\cdot0.7}$.`, 3.24, r`$\sqrt{10.5}$.`],
    ],
    qs: [
      { stem: r`A fair coin is tossed 400 times. What is the SD of the number of heads?`, skill: 'application', num: 10, tol: 0, sol: r`$\sqrt{400\cdot0.25}=10$.`, concept: 'Binomial SD' },
      { stem: 'A company claims 90% of its light bulbs last 1000 hours. In a sample of 100, only 78 do. Is this surprising?', skill: 'transfer', opts: [['Yes: expected 90 with SD 3, so 78 is 4 SDs below', 'Correct.'], ['No: 78 is close to 90', 'Measured in SDs it is far.'], ['No: samples vary', 'Not this much.'], ['Cannot tell', 'Mean and SD answer it.']], sol: r`$\mu=90$, $\sigma=\sqrt{9}=3$.`, concept: 'Binomial parameters in context' },
    ],
  },
  'stats-u4-rv-4-12': {
    terms: [['Geometric setting', 'Repeat independent trials with the same p until the first success.'], ['Geometric probability', r`$P(X=k)=(1-p)^{k-1}p$.`], ['Geometric mean', r`$\mu_X=\frac1p$.`]],
    ex: ['Waiting for a six', 'Roll a die until a 6 appears. Find P(first 6 on the 4th roll) and the expected number of rolls.', r`$P(X=4)=(5/6)^3(1/6)\approx0.0965$. $E(X)=\frac1{1/6}=6$ rolls.`],
    pf: ['The most likely value of a geometric random variable is its mean.', r`The most likely value is always 1 (success on the first trial), because each extra failure multiplies by $1-p<1$. The distribution is strongly right-skewed.`],
    x: ['Memorylessness', 'If you have already failed 10 times, the expected number of further trials is still 1/p. The geometric distribution "forgets" the past, which is why "I am due a win" thinking fails.'],
    steps: [
      ['p = 0.2. Expected number of trials to first success?', '1/p.', 5, 'On average 5 trials.'],
      ['p = 0.2. P(first success on trial 2)?', '(0.8)(0.2).', 0.16, 'One failure then success.'],
    ],
    qs: [
      { stem: 'A cereal box contains a prize with probability 0.1. P(you need more than 5 boxes to get a prize)? (3 d.p.)', skill: 'application', num: 0.590, tol: 0.002, sol: 'First 5 all fail: 0.9⁵ ≈ 0.590.', concept: 'Geometric probability' },
      { stem: 'A call centre reaches a customer on 25% of calls. What is the expected number of calls to reach the first customer, and is it a typical value?', skill: 'transfer', opts: [['4 calls, but 1 call is the single most likely number', 'Correct.'], ['4 calls, which is the most likely', 'The mode is 1.'], ['25 calls', 'No.'], ['0.25 calls', 'Inverse.']], sol: 'Mean 1/p = 4; skewed right.', concept: 'Shape of the geometric distribution' },
    ],
  },
  'stats-u5-5-1': {
    terms: [['Parameter', 'A number describing a population (μ, p, σ), usually unknown.'], ['Statistic', 'A number computed from a sample (x̄, p̂, s), used to estimate a parameter.'], ['Sampling distribution', 'The distribution of a statistic over all possible samples of the same size.']],
    ex: ['Why samples differ', 'In a school where 40% of students are left-footed in football, three random samples of 25 give p̂ = 0.36, 0.48, 0.40. Explain.', 'Each sample includes different students by chance, so each p̂ differs from 0.40. This sampling variability is predictable: the sampling distribution of p̂ is centred at 0.40 with SD √(0.4·0.6/25) ≈ 0.098.'],
    pf: ['If a sample statistic differs from the parameter, the sample was badly chosen.', 'Even perfect random samples give statistics that differ from the parameter. Variability is expected; bias is the concern.'],
    x: ['Bootstrapping', 'When we have only one sample, we can resample from it with replacement thousands of times to approximate the sampling distribution. This "bootstrap" method underlies much of modern data science.'],
    steps: [
      ['"The mean height of all students at the school" is a…', 'Population or sample?', ['parameter', 'statistic', 'sample'], 'Describes the population.'],
      ['"The mean height of 40 sampled students" is a…', 'Population or sample?', ['statistic', 'parameter', 'population'], 'Computed from a sample.'],
    ],
    qs: [
      { stem: 'A population proportion is 0.5. For samples of size 100, what is the SD of p̂?', skill: 'application', num: 0.05, tol: 0.0001, sol: '√(0.25/100).', concept: 'Sampling variability' },
      { stem: 'Two pollsters each take a random sample of 1000 voters and get 52% and 49%. What is the best explanation?', skill: 'transfer', opts: [['Sampling variability: random samples naturally differ', 'Correct.'], ['One pollster is cheating', 'Not needed to explain a 3-point gap.'], ['The population changed', 'Not necessary.'], ['Random samples should agree exactly', 'They do not.']], sol: 'SD of p̂ ≈ 0.016, so differences of a few points are expected.', concept: 'Statistic vs parameter' },
    ],
  },
  'stats-u5-5-2': {
    terms: [['Standard Normal', 'N(0, 1), used with z-scores.'], ['Normal probability', 'Area under the Normal curve, found with technology or tables.'], ['Inverse Normal', 'Finding the value for a given percentile.']],
    ex: ['A percentile', 'Exam scores are N(68, 9). What score marks the top 10%?', 'The 90th percentile of N(0,1) is z ≈ 1.28. Score = 68 + 1.28 × 9 ≈ 79.5.'],
    pf: ['P(X ≤ 70) and P(X < 70) differ for a Normal variable.', 'For a continuous distribution, P(X = 70) = 0, so the two are equal.'],
    x: ['Differences of Normals', 'If X and Y are independent Normals, X − Y is also Normal with mean μ_X − μ_Y and variance σ_X² + σ_Y². This is how we find, for example, P(a randomly chosen woman is taller than a randomly chosen man).'],
    steps: [
      ['z for the 97.5th percentile? (2 d.p.)', 'Recall the value used for 95% intervals.', 1.96, 'z* = 1.96.'],
      ['N(50, 5): value at z = −1.2?', '50 − 6.', 44, 'μ + zσ.'],
    ],
    qs: [
      { stem: 'Heights are N(170, 8) cm. What proportion are between 162 and 178 cm? (use the empirical rule)', skill: 'application', num: 0.68, tol: 0.005, sol: 'Within 1 SD.', concept: 'Normal probabilities between two values' },
      { stem: 'Women’s heights N(165, 7), men’s N(178, 8), independent. Which distribution describes W − M?', skill: 'transfer', opts: [[r`N(−13, $\sqrt{113}$)`, 'Correct.'], ['N(−13, 15)', 'SDs do not add.'], ['N(−13, 1)', 'No.'], ['N(13, √113)', 'Sign of the mean.']], sol: r`Mean $165-178$, variance $49+64$.`, concept: 'Differences of normal variables' },
    ],
  },
  'stats-u5-5-4': {
    terms: [['Unbiased estimator', 'A statistic whose sampling distribution is centred at the parameter.'], ['Variability of an estimator', 'The spread of its sampling distribution; decreases with larger samples.'], ['Bias vs variability', 'Bias = systematic error (off-centre); variability = scatter.']],
    ex: ['Dartboard picture', 'Describe four estimators as dart patterns: (1) tight and on target, (2) tight but off target, (3) scattered around the target, (4) scattered and off target.', '(1) low bias, low variability: ideal. (2) biased, precise. (3) unbiased, high variability. (4) biased and variable. Increasing sample size tightens the pattern but does not move its centre.'],
    pf: ['An unbiased estimator always gives the right answer.', 'Unbiased means right on average over many samples. Any one sample can still be far off.'],
    x: ['Why s uses n − 1', r`The sample variance with $n-1$ in the denominator is unbiased for $\sigma^2$; dividing by $n$ would systematically underestimate. The sample range is biased: it tends to underestimate the population range.`],
    steps: [
      ['Which change reduces the variability of x̄?', 'Think about sample size.', ['increasing n', 'changing the parameter', 'using a biased method'], 'Larger samples, less spread.'],
      ['Is the sample maximum an unbiased estimator of the population maximum?', 'Can the sample max exceed the population max?', ['No: it tends to underestimate', 'Yes', 'Only for large n'], 'It is always ≤ the true max.'],
    ],
    qs: [
      { stem: 'An estimator’s sampling distribution has mean 52 when the parameter is 50. What is its bias?', skill: 'application', num: 2, tol: 0, sol: '52 − 50.', concept: 'Bias of an estimator' },
      { stem: 'Estimator A is unbiased with SD 10. Estimator B has bias 1 and SD 2. Which is usually better in practice?', skill: 'transfer', opts: [['B: its small bias is outweighed by much lower variability', 'Correct.'], ['A: unbiased always wins', 'Large variability is costly.'], ['They are equal', 'No.'], ['Neither can be used', 'Both can.']], sol: 'Total error depends on both bias and variability.', concept: 'Comparing estimators' },
    ],
  },
  'stats-u5-5-5': {
    terms: [['Mean of p̂', r`$\mu_{\hat p}=p$.`], ['SD of p̂', r`$\sigma_{\hat p}=\sqrt{\frac{p(1-p)}{n}}$ (10% condition).`], ['Large Counts condition', r`$np\ge10$ and $n(1-p)\ge10$ for an approximately Normal shape.`]],
    ex: ['Probability for a sample proportion', '35% of adults have a passport. In a random sample of 200, find P(p̂ > 0.40).', r`$\sigma_{\hat p}=\sqrt{0.35\cdot0.65/200}\approx0.0337$. Large counts: 70 and 130 ≥ 10. z = (0.40 − 0.35)/0.0337 ≈ 1.48, P ≈ 0.069.`],
    pf: ['To halve the SD of p̂, double the sample size.', r`SD depends on $\frac1{\sqrt n}$; halving it needs four times the sample size.`],
    x: ['Why polls use about 1000 people', r`With $n=1000$ and $p\approx0.5$, $\sigma_{\hat p}\approx0.016$, giving a margin of error near 3 points. Going to 4000 people only halves it to 1.5 points, at four times the cost.`],
    steps: [
      ['p = 0.2, n = 100. SD of p̂?', r`$\sqrt{0.16/100}$.`, 0.04, 'Also check np = 20 ≥ 10.'],
      ['p = 0.02, n = 100. Is the Large Counts condition met?', 'np = 2.', ['No', 'Yes'], 'np < 10: shape is skewed.'],
    ],
    qs: [
      { stem: 'p = 0.6, n = 150. SD of p̂? (4 d.p.)', skill: 'application', num: 0.04, tol: 0.0005, sol: '√(0.24/150) = 0.04.', concept: 'SD of a sample proportion' },
      { stem: 'A factory claims 5% of parts are defective. A sample of 400 has 36 defective (9%). Is this surprising if the claim is true?', skill: 'transfer', opts: [['Yes: SD ≈ 0.011, so 9% is about 3.7 SDs above 5%', 'Correct.'], ['No: 9% is close to 5%', 'Measured in SDs it is far.'], ['Cannot tell', 'The sampling distribution answers it.'], ['No: samples are always off', 'Not this much.']], sol: r`$\sqrt{0.05\cdot0.95/400}\approx0.0109$.`, concept: 'Sample proportions in context' },
    ],
  },
  'stats-u5-5-6': {
    terms: [['Mean of p̂₁ − p̂₂', r`$p_1-p_2$.`], ['SD of p̂₁ − p̂₂', r`$\sqrt{\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}}$ (independent samples).`], ['Conditions', 'Independent random samples; large counts in both groups.']],
    ex: ['Comparing two towns', 'In town A, 30% recycle; in town B, 25%. Samples of 200 from each. Find the mean and SD of p̂_A − p̂_B.', r`Mean 0.05. SD $=\sqrt{0.21/200+0.1875/200}=\sqrt{0.00199}\approx0.0446$.`],
    pf: [r`The SD of a difference is $\sigma_1-\sigma_2$.`, r`Variances add for differences of independent statistics: $\sqrt{\sigma_1^2+\sigma_2^2}$. The difference is more variable than either.`],
    x: ['A/B testing', 'Websites show version A to some users and B to others, then compare click-through proportions. The SD of the difference tells them whether an observed gap (say 2.1% vs 2.4%) is meaningful or just noise.'],
    steps: [
      ['SDs of two independent p̂’s are 0.03 and 0.04. SD of the difference?', r`$\sqrt{0.0009+0.0016}$.`, 0.05, 'Like a 3-4-5 triangle.'],
      ['p₁ = 0.5, p₂ = 0.4. Mean of p̂₁ − p̂₂?', 'Subtract.', 0.1, 'Unbiased.'],
    ],
    qs: [
      { stem: 'p₁ = 0.5, n₁ = 100; p₂ = 0.5, n₂ = 100. SD of p̂₁ − p̂₂? (4 d.p.)', skill: 'application', num: 0.0707, tol: 0.0005, sol: '√(0.0025 + 0.0025).', concept: 'SD of a difference in proportions' },
      { stem: 'A website’s two versions truly have the same click rate. Why might a test still show a 2-point gap?', skill: 'transfer', opts: [['Sampling variability in both groups adds up', 'Correct.'], ['The test is broken', 'No.'], ['Bias in random assignment', 'Random assignment is unbiased.'], ['It cannot happen', 'It can.']], sol: 'Differences of sample proportions vary around 0.', concept: 'Variability of a difference' },
    ],
  },
  'stats-u5-5-7': {
    terms: [['Mean of x̄', r`$\mu_{\bar x}=\mu$.`], ['SD of x̄', r`$\sigma_{\bar x}=\frac{\sigma}{\sqrt n}$.`], ['Central Limit Theorem', 'For large n (rule of thumb n ≥ 30), x̄ is approximately Normal whatever the population shape.']],
    ex: ['Lift capacity', 'Adult weights have mean 75 kg, SD 15 kg. A lift is safe for 16 people totalling 1300 kg (mean 81.25 kg). P(16 random adults exceed it)?', r`$\sigma_{\bar x}=15/4=3.75$. Assuming approximate Normality, z = (81.25 − 75)/3.75 ≈ 1.67, P ≈ 0.048.`],
    pf: ['The CLT says large samples make the population Normal.', 'The population keeps its shape. The CLT is about the sampling distribution of x̄, which becomes approximately Normal.'],
    x: ['When n ≥ 30 is not enough', 'For extremely skewed populations (e.g. incomes, insurance claims), x̄ can stay noticeably skewed even for n = 100. The rule of thumb works for moderate skew only.'],
    steps: [
      ['σ = 20, n = 25. SD of x̄?', '20/5.', 4, r`$\sigma/\sqrt n$.`],
      ['To halve the SD of x̄, multiply n by…', r`$\sqrt n$ in the denominator.`, 4, 'Four times the sample.'],
    ],
    qs: [
      { stem: 'μ = 100, σ = 15, n = 36. P(x̄ > 105)? (3 d.p.)', skill: 'application', num: 0.023, tol: 0.002, sol: 'SD 2.5, z = 2, P ≈ 0.023.', concept: 'Probability for a sample mean' },
      { stem: 'Individual waiting times are strongly right-skewed. Which is approximately Normal?', skill: 'transfer', opts: [['The mean waiting time of 50 randomly chosen customers', 'Correct: CLT.'], ['The waiting time of one customer', 'Skewed.'], ['The waiting times of 50 customers', 'Still skewed as a data set.'], ['Nothing', 'x̄ is.']], sol: 'CLT applies to the sample mean.', concept: 'Central Limit Theorem' },
    ],
  },
  'stats-u5-5-8': {
    terms: [['Mean of x̄₁ − x̄₂', r`$\mu_1-\mu_2$.`], ['SD of x̄₁ − x̄₂', r`$\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}$.`], ['Normality', 'Approximately Normal if both populations are Normal or both samples are large.']],
    ex: ['Comparing two classes', 'Class A scores: μ = 72, σ = 10; class B: μ = 68, σ = 12. Random samples of 25 and 36. Find P(x̄_A − x̄_B < 0).', r`Mean 4; SD $\sqrt{100/25+144/36}=\sqrt{8}\approx2.83$. z = (0 − 4)/2.83 ≈ −1.41, P ≈ 0.079.`],
    pf: ['Because μ₁ > μ₂, every sample will show x̄₁ > x̄₂.', 'Sampling variability means the order can flip in some samples, especially when the difference is small relative to the SD of x̄₁ − x̄₂.'],
    x: ['Paired data are different', 'If the same people are measured twice, the two means are not independent and this formula does not apply. Analyse the differences as a single sample instead (matched pairs).'],
    steps: [
      [r`$\sigma_1^2/n_1=9$, $\sigma_2^2/n_2=16$. SD of x̄₁ − x̄₂?`, r`$\sqrt{25}$.`, 5, 'Variances add.'],
      ['μ₁ = 50, μ₂ = 47. Mean of x̄₁ − x̄₂?', 'Subtract.', 3, 'Centre of the difference.'],
    ],
    qs: [
      { stem: 'σ₁ = 6, n₁ = 36; σ₂ = 8, n₂ = 64. SD of x̄₁ − x̄₂? (3 d.p.)', skill: 'application', num: 1.414, tol: 0.002, sol: '√(1 + 1).', concept: 'SD of a difference in means' },
      { stem: 'Two brands of battery have the same mean life. Small samples from each show a 5-hour difference. What should you consider first?', skill: 'transfer', opts: [['Whether 5 hours is large compared with the SD of the difference', 'Correct.'], ['That one brand is better', 'Could be chance.'], ['That the samples are biased', 'Not indicated.'], ['That means cannot be compared', 'They can.']], sol: 'Judge differences against sampling variability.', concept: 'Centre and spread of a difference' },
    ],
  },
};
