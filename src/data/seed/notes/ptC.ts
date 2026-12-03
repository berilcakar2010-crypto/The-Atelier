import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** The joint table used throughout Units 5–6. */
const TABLE = r`$$\begin{array}{c|cc}&Y=0&Y=1\\\hline X=0&0.1&0.3\\X=1&0.2&0.4\end{array}$$`;

/** Probability Theory Units 5–6: joint distributions, expectation and variance. */
export const ptC: NoteSpec[] = [
  /* ---------------- Unit 5: Joint Distributions ---------------- */
  {
    id: 'pt-u5-5-1',
    title: 'Joint, Marginal and Conditional Distributions',
    core: r`Two random variables on the same experiment have a **joint distribution**. In the discrete case it is a table $p(x,y)=P(X=x,\,Y=y)$; in the continuous case a **joint density** $f(x,y)$ whose double integrals give probabilities: $P((X,Y)\in R)=\iint_R f\,dA$.

Summing (or integrating) out one variable gives a **marginal**:
$$p_X(x)=\sum_y p(x,y),\qquad f_X(x)=\int f(x,y)\,dy.$$
Marginals are the row and column totals of the table, written in its margins, hence the name.

Dividing by a marginal gives a **conditional** distribution:
$$p_{Y\mid X}(y\mid x)=\frac{p(x,y)}{p_X(x)},\qquad f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)}.$$
For the table
${TABLE}
the marginal of $X$ is $P(X=1)=0.6$, and $P(Y=1\mid X=1)=0.4/0.6=2/3$.

The joint distribution determines the marginals, but not the other way round: very different joint tables share the same margins. How two variables move **together** lives only in the joint distribution.`,
    terms: [
      ['Joint distribution', r`The distribution of the pair $(X,Y)$: a table $p(x,y)$ or a density $f(x,y)$.`],
      ['Marginal distribution', 'The distribution of one variable alone, found by summing or integrating out the other.'],
      ['Conditional distribution', r`The distribution of $Y$ once $X=x$ is known: joint divided by marginal.`],
      ['Joint density', r`A function $f(x,y)\ge0$ with $\iint f=1$.`],
    ],
    math: [[r`f_X(x)=\int_{-\infty}^{\infty}f(x,y)\,dy,\qquad f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)}`, 'Marginal and conditional densities.']],
    example: {
      title: 'A joint density',
      q: r`$f(x,y)=x+y$ on the unit square. Find $f_X$ and $P(X\le\tfrac12)$.`,
      a: r`$f_X(x)=\int_0^1(x+y)\,dy=x+\tfrac12$. Then $P(X\le\tfrac12)=\int_0^{1/2}(x+\tfrac12)\,dx=\tfrac18+\tfrac14=0.375$.`,
    },
    pitfall: ['Knowing both marginals determines the joint distribution.', 'Only under independence. The same margins fit many joint tables, with any degree of association.'],
    extension: ['Copulas', 'A copula is the part of a joint distribution left after removing the marginals: it describes the dependence alone. Copulas are used in finance and hydrology to join marginals that are fitted separately.'],
    checks: [
      { p: r`In the table above, find $P(X=1)$.`, hint: 'Add row X = 1.', num: 0.6, tol: 1e-9, why: r`$0.2+0.4$.` },
      { p: r`In the table above, find $P(Y=1\mid X=1)$. (4 decimal places)`, hint: 'Divide by the marginal.', num: 0.6667, tol: 0.0005, why: r`$0.4/0.6$.` },
    ],
    qs: [
      nq('application', r`$f(x,y)=x+y$ on $[0,1]^2$. Find $P(X\le0.5)$.`, 0.375, 1e-9, r`$\int_0^{0.5}(x+\tfrac12)\,dx=0.375$.`, 'Marginal densities'),
      nq('application', r`$(X,Y)$ is uniform on the triangle $0<y<x<1$ with density $c$. Find $c$.`, 2, 1e-9, r`The triangle has area $\tfrac12$, so $c=2$.`, 'Normalising a joint density'),
      nq('application', r`$X$ and $Y$ are independent and uniform on $[0,1]$. Find $P(X+Y\le1)$.`, 0.5, 1e-9, r`The area below the diagonal: $\tfrac12$.`, 'Probabilities as areas'),
      mc('concept', 'How is the marginal of X found from a joint table?', [
        ['Add the probabilities across each row of X', 'Correct: sum out Y.'],
        ['Read the diagonal', 'The diagonal is P(X = Y = k).'],
        ['Divide each entry by the total', 'The total is already 1.'],
        ['Multiply the row and column totals', 'That gives the joint only under independence.'],
      ], 'Marginals are row and column sums.', 'Marginals', 1),
      mc('transfer', 'A survey records age group and smoking status. Which number is a conditional probability?', [
        ['The share of 18–25-year-olds who smoke', 'Correct: P(smoker | age 18–25).'],
        ['The share of all respondents who are 18–25 and smoke', 'That is a joint probability.'],
        ['The share of all respondents who smoke', 'That is a marginal.'],
        ['The number of respondents', 'Not a probability.'],
      ], 'Conditional = joint / marginal.', 'Reading tables'),
      mc('interpretation', 'Two tables have identical row and column totals but different entries. What differs between them?', [
        ['How the two variables are associated', 'Correct: the dependence lives in the joint, not the margins.'],
        ['Nothing important', 'Association can differ completely.'],
        ['The marginal of X', 'They have the same margins.'],
        ['The sample size', 'Tables of probabilities have no sample size.'],
      ], 'Margins do not fix the joint.', 'Joint versus marginal'),
    ],
  },
  {
    id: 'pt-u5-5-2',
    title: 'Independence of Random Variables',
    core: r`$X$ and $Y$ are **independent** if every event about $X$ is independent of every event about $Y$. It is enough to check that the joint factorises:
$$p(x,y)=p_X(x)\,p_Y(y)\ \text{for all }x,y,\qquad\text{or}\qquad f(x,y)=f_X(x)\,f_Y(y).$$
Then conditionals equal marginals: knowing $X$ tells you nothing about $Y$.

For the table in the previous topic, $P(X=1)P(Y=1)=0.6\times0.7=0.42\ne0.4$, so $X$ and $Y$ are **not** independent. One failing cell is enough.

A quick test for densities: if $f(x,y)=g(x)h(y)$ **and** the support is a rectangle, the variables are independent. The density $2$ on the triangle $0<y<x<1$ is constant, but its support is not a rectangle, so $X$ and $Y$ are dependent: learning $X=0.1$ forces $Y<0.1$.

Independence makes joint calculations easy. For independent exponentials with rates $\lambda$ and $\mu$, $P(\min(X,Y)>t)=P(X>t)P(Y>t)=e^{-(\lambda+\mu)t}$: the minimum is exponential with rate $\lambda+\mu$. For independent variables, the maximum satisfies $P(\max\le t)=F_X(t)F_Y(t)$.`,
    terms: [
      ['Independent random variables', r`Joint PMF or density factorises into the marginals.`],
      ['Factorisation criterion', r`$f(x,y)=g(x)h(y)$ on a product (rectangular) support.`],
      ['i.i.d.', 'Independent and identically distributed: the standard model for repeated measurements.'],
      ['Minimum of exponentials', r`Exponential with the sum of the rates.`],
    ],
    math: [[r`P(\min(X,Y)>t)=P(X>t)P(Y>t),\qquad P(\max(X,Y)\le t)=F_X(t)F_Y(t)`, 'Extremes of independent variables.']],
    example: {
      title: 'Two light bulbs',
      q: r`Two bulbs have independent exponential lifetimes with mean 1 year each. What is the probability both are still working after 1 year?`,
      a: r`$P(\min>1)=e^{-1}e^{-1}=e^{-2}\approx0.1353$. The first failure comes at rate 2 per year.`,
    },
    pitfall: ['A constant joint density means independence.', 'Only on a rectangular support. On a triangle or disc, the support links the variables.'],
    extension: ['Functions of independent variables', r`If $X$ and $Y$ are independent, so are $g(X)$ and $h(Y)$ for any functions $g,h$. That is why squaring independent measurement errors keeps them independent.`],
    checks: [
      { p: r`In the table of 5.1, find $P(X=1)\,P(Y=1)$. (It is not $0.4$, so $X,Y$ are dependent.)`, hint: r`$0.6\times0.7$`, num: 0.42, tol: 1e-9, why: r`$0.42\ne0.4$.` },
      { p: r`$X,Y$ are independent and uniform on $[0,1]$. Find $P(X<0.5,\ Y<0.5)$.`, hint: 'Multiply.', num: 0.25, tol: 1e-9, why: r`$0.5\times0.5$.` },
    ],
    qs: [
      nq('application', r`$X,Y$ are independent Exponential(1). Find $P(\min(X,Y)>1)$. (4 decimal places)`, 0.1353, 0.0005, r`$e^{-2}$.`, 'Minimum of exponentials'),
      nq('application', r`$X,Y$ are independent and uniform on $[0,1]$. Find $P(\max(X,Y)\le0.8)$.`, 0.64, 1e-9, r`$0.8^2$.`, 'Maximum of independent variables'),
      nq('application', r`Two fair dice are rolled independently. Find the probability that both show at least 5. (4 decimal places)`, 0.1111, 0.0005, r`$(2/6)^2=1/9$.`, 'Product rule'),
      mc('concept', r`$f(x,y)=6xy^2$ on $[0,1]^2$. Are $X$ and $Y$ independent?`, [
        ['Yes: it factors as (2x)(3y²) on a rectangle', 'Correct.'],
        ['No: the density involves both x and y', 'A product of separate factors is fine.'],
        ['Only if x = y', 'Independence is a property of the whole distribution.'],
        ['It cannot be decided', 'The factorisation criterion decides it.'],
      ], 'Factorisation plus rectangular support.', 'Factorisation criterion', 1),
      mc('transfer', 'A server fails if either of two independent components fails; they last Exponential with means 4 and 12 years. What is the server’s failure rate?', [
        ['1/4 + 1/12 = 1/3 per year, so mean life 3 years', 'Correct: the minimum of exponentials.'],
        ['The average rate 1/8 per year', 'Rates add for the minimum.'],
        ['1/12 per year', 'The weaker component dominates, but both count.'],
        ['16 years', 'Means do not add for a series system.'],
      ], 'Series system = minimum of lifetimes.', 'Reliability'),
      mc('interpretation', '(X, Y) is uniform on the unit disc. Why are X and Y dependent, even though the density is constant?', [
        ['Knowing X near 1 forces Y near 0: the support is not a rectangle', 'Correct.'],
        ['Because the disc is round', 'Roundness matters only because it ties the ranges together.'],
        ['They are independent', 'The support makes them dependent.'],
        ['Because their means differ', 'Both have mean 0.'],
      ], 'Supports can create dependence.', 'Dependence through the support'),
    ],
  },
  {
    id: 'pt-u5-5-3',
    title: 'Covariance and Correlation',
    core: r`The **covariance** measures how two variables move together:
$$\operatorname{Cov}(X,Y)=E\big[(X-EX)(Y-EY)\big]=E[XY]-E[X]E[Y].$$
It is positive when large $X$ tends to come with large $Y$, and negative when large $X$ comes with small $Y$. $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$, and covariance is linear in each argument: $\operatorname{Cov}(aX+b,Y)=a\operatorname{Cov}(X,Y)$.

Covariance has awkward units (units of $X$ times units of $Y$). The **correlation** rescales it:
$$\rho(X,Y)=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},\qquad -1\le\rho\le1,$$
with $|\rho|=1$ exactly when $Y$ is a linear function of $X$.

Variances of sums need covariances: $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)$.

Independence implies $\operatorname{Cov}=0$, but **not conversely**. If $X$ is $-1,0,1$ with equal probability and $Y=X^2$, then $\operatorname{Cov}(X,Y)=E[X^3]-E[X]E[X^2]=0$, yet $Y$ is a function of $X$. Correlation detects only **linear** association.

For the table of 5.1, $E[X]=0.6$, $E[Y]=0.7$, $E[XY]=0.4$, so $\operatorname{Cov}=-0.02$: a slight negative association.`,
    terms: [
      ['Covariance', r`$E[XY]-E[X]E[Y]$.`],
      ['Correlation', r`Covariance divided by the product of standard deviations; between $-1$ and $1$.`],
      ['Uncorrelated', r`$\operatorname{Cov}(X,Y)=0$; weaker than independent.`],
      ['Variance of a sum', r`$\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)$.`],
    ],
    math: [[r`\rho=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},\qquad\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y+2\operatorname{Cov}(X,Y)`, 'Correlation and the variance of a sum.']],
    example: {
      title: 'Correlation from the table',
      q: r`For the table of 5.1, find $\rho(X,Y)$.`,
      a: r`$\operatorname{Var}X=0.6\cdot0.4=0.24$, $\operatorname{Var}Y=0.7\cdot0.3=0.21$. $\rho=-0.02/\sqrt{0.0504}\approx-0.089$: very weak.`,
    },
    pitfall: ['Zero correlation means the variables are unrelated.', r`It means no **linear** relation. $Y=X^2$ with symmetric $X$ is perfectly dependent and uncorrelated.`],
    extension: ['Diversification', r`For $n$ assets with equal variance $\sigma^2$ and pairwise correlation $\rho$, the variance of the average is $\sigma^2\left(\rho+\frac{1-\rho}{n}\right)$. Adding assets removes the independent part but never the shared part $\rho\sigma^2$.`],
    checks: [
      { p: r`For the table of 5.1, $E[XY]=0.4$, $E[X]=0.6$, $E[Y]=0.7$. Find $\operatorname{Cov}(X,Y)$.`, hint: r`$E[XY]-E[X]E[Y]$.`, num: -0.02, tol: 1e-9, why: r`$0.4-0.42$.` },
      { p: r`$\operatorname{Var}(X)=4$. Find $\operatorname{Cov}(X,X)$.`, hint: 'Covariance with itself.', num: 4, tol: 1e-9, why: 'It is the variance.' },
    ],
    qs: [
      nq('application', r`$\operatorname{Var}X=4$, $\operatorname{Var}Y=9$, $\operatorname{Cov}(X,Y)=2$. Find $\operatorname{Var}(X+Y)$.`, 17, 1e-9, r`$4+9+4$.`, 'Variance of a sum'),
      nq('application', r`$\operatorname{Cov}(X,Y)=3$, $\sigma_X=2$, $\sigma_Y=5$. Find $\rho$.`, 0.3, 1e-9, r`$3/10$.`, 'Correlation'),
      nq('application', r`$X$ is $-1,0,1$ with probability $1/3$ each. Find $\operatorname{Cov}(X,X^2)$.`, 0, 1e-9, r`$E[X^3]-E[X]E[X^2]=0-0=0$.`, 'Uncorrelated but dependent'),
      mc('concept', 'Which statement is true?', [
        ['Independent ⇒ uncorrelated, but uncorrelated does not imply independent', 'Correct.'],
        ['Uncorrelated ⇒ independent', 'Fails for Y = X².'],
        ['Correlation can be 1.5', 'It lies in [−1, 1].'],
        ['Covariance is unitless', 'Correlation is unitless; covariance is not.'],
      ], 'Correlation measures linear association only.', 'Correlation and independence', 1),
      mc('transfer', 'Two stocks have correlation 0.9. Why does holding both reduce risk only a little?', [
        ['Var(average) keeps the shared part ρσ², which is large when ρ is near 1', 'Correct.'],
        ['Because correlation is always harmful', 'Low correlation helps a lot.'],
        ['Because variances add', 'With covariance included, they do not simply add.'],
        ['It removes all risk', 'Only for ρ = −1 with equal weights.'],
      ], 'Diversification needs low correlation.', 'Diversification'),
      mc('interpretation', 'Ice-cream sales and drownings are positively correlated across months. What does that show?', [
        ['That they move together, possibly through a common cause such as hot weather', 'Correct: correlation is not causation.'],
        ['That ice cream causes drowning', 'Correlation alone cannot show causation.'],
        ['That drowning causes ice-cream sales', 'Same problem.'],
        ['Nothing at all', 'It shows association.'],
      ], 'Look for confounders.', 'Correlation and causation'),
    ],
  },
  /* ---------------- Unit 6: Expectation and Variance ---------------- */
  {
    id: 'pt-u6-6-1',
    title: 'Expectation and Its Linearity',
    core: r`The **expected value** of $X$ is its probability-weighted average:
$$E[X]=\sum_x x\,p(x)\qquad\text{or}\qquad E[X]=\int x f(x)\,dx.$$
It is the balance point of the distribution, and the long-run average of many independent repetitions (Unit 7). For a function, $E[g(X)]=\sum g(x)p(x)$: no need to find the distribution of $g(X)$ first.

**Linearity** is the most useful fact in probability:
$$E[aX+bY+c]=aE[X]+bE[Y]+c,$$
whether or not $X$ and $Y$ are independent. It turns hard expectations into easy ones by splitting a count into **indicators**. If $I_A$ is 1 when $A$ happens and 0 otherwise, $E[I_A]=P(A)$.

Example: shuffle 10 letters into 10 envelopes at random. Let $X$ count the letters in the right envelope. $X=I_1+\dots+I_{10}$, and each $P(\text{letter } i\text{ correct})=1/10$, so $E[X]=10\cdot\tfrac1{10}=1$, though the distribution of $X$ is complicated.

Expectation need not be a possible value (a die averages 3.5), and it can fail to exist: the Cauchy distribution has no mean. In general, $E[g(X)]\ne g(E[X])$ unless $g$ is linear.`,
    terms: [
      ['Expected value', r`$\sum x\,p(x)$ or $\int x f(x)\,dx$: the probability-weighted average.`],
      ['Linearity of expectation', r`$E[aX+bY]=aE[X]+bE[Y]$ for any $X,Y$.`],
      ['Indicator variable', r`$I_A=1$ if $A$ happens, 0 otherwise; $E[I_A]=P(A)$.`],
      ['LOTUS', r`$E[g(X)]=\sum g(x)p(x)$, the “law of the unconscious statistician”.`],
    ],
    math: [[r`E[X]=\sum_x x\,p(x),\qquad E\Big[\sum_i I_{A_i}\Big]=\sum_i P(A_i)`, 'Definition and the indicator method.']],
    example: {
      title: 'Shared birthdays',
      q: r`Among 30 people, what is the expected number of pairs that share a birthday (365 equally likely days)?`,
      a: r`There are $\binom{30}{2}=435$ pairs, each matching with probability $1/365$. By linearity, $E=435/365\approx1.19$.`,
    },
    pitfall: [r`$E[X^2]=(E[X])^2$.`, r`$E[X^2]-(E[X])^2$ is the variance, which is zero only for a constant. For a fair die $E[X^2]=91/6\approx15.17$ but $(E[X])^2=12.25$.`],
    extension: ['Jensen’s inequality', r`For convex $g$, $E[g(X)]\ge g(E[X])$. It explains why the average of squares exceeds the square of the average, and why a risk-averse investor values a gamble below its expected payoff.`],
    checks: [
      { p: r`Find the expected value of a fair die roll.`, hint: r`$(1+\dots+6)/6$`, num: 3.5, tol: 1e-9, why: r`$21/6$.` },
      { p: r`$E[X]=4$. Find $E[2X+3]$.`, hint: 'Linearity.', num: 11, tol: 1e-9, why: r`$2\cdot4+3$.` },
    ],
    qs: [
      nq('application', r`10 letters are put into 10 envelopes in a random order. What is the expected number of letters in the correct envelope?`, 1, 1e-9, r`Ten indicators, each with mean $1/10$.`, 'Indicators'),
      nq('application', r`Find the expected sum of 10 fair dice.`, 35, 1e-9, r`$10\times3.5$.`, 'Linearity'),
      nq('application', r`Among 30 people, what is the expected number of pairs sharing a birthday? (4 decimal places)`, 1.1918, 0.0005, r`$435/365$.`, 'Linearity over pairs'),
      mc('concept', 'Linearity of expectation E[X + Y] = E[X] + E[Y] requires…', [
        ['nothing beyond the expectations existing', 'Correct: independence is not needed.'],
        ['X and Y independent', 'That is needed for E[XY] = E[X]E[Y], not for sums.'],
        ['X and Y identically distributed', 'Not needed.'],
        ['X and Y discrete', 'It holds for all random variables.'],
      ], 'Linearity always holds.', 'Linearity', 1),
      mc('transfer', 'A cereal brand hides one of 5 toys, equally likely, in each box. Which approach finds the expected number of boxes to collect all 5?', [
        ['Split the wait into stages and add their geometric means: 5/5 + 5/4 + 5/3 + 5/2 + 5/1 ≈ 11.4', 'Correct: linearity over stages.'],
        ['Multiply 5 × 5', 'No justification.'],
        ['It is exactly 5', 'Duplicates make it longer.'],
        ['It cannot be found without the full distribution', 'Linearity avoids that.'],
      ], 'The coupon collector problem.', 'Coupon collector'),
      mc('interpretation', 'A game pays an expected 0.95 € per 1 € bet. What does this mean for a player?', [
        ['On average they lose 5 cents per euro over many bets', 'Correct: expectation is the long-run average.'],
        ['They lose 5 cents every bet', 'Single bets vary.'],
        ['They cannot win', 'They can win individual bets.'],
        ['Nothing, since each bet is random', 'Expectation predicts long-run averages.'],
      ], 'Expectation is a long-run average.', 'Meaning of expectation'),
    ],
  },
  {
    id: 'pt-u6-6-2',
    title: 'Variance',
    core: r`The **variance** measures spread around the mean:
$$\operatorname{Var}(X)=E\big[(X-\mu)^2\big]=E[X^2]-\mu^2,\qquad\mu=E[X].$$
The **standard deviation** $\sigma=\sqrt{\operatorname{Var}X}$ is in the units of $X$.

Shifting does not change spread and scaling multiplies it: $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$. For **independent** variables (or just uncorrelated ones) variances add:
$$\operatorname{Var}(X_1+\dots+X_n)=\operatorname{Var}X_1+\dots+\operatorname{Var}X_n.$$
So a Binomial$(n,p)$, a sum of $n$ Bernoullis each with variance $p(1-p)$, has variance $np(1-p)$.

The consequence for averages is fundamental. If $X_1,\dots,X_n$ are i.i.d. with variance $\sigma^2$, the mean $\bar X$ has variance $\sigma^2/n$ and standard deviation $\sigma/\sqrt n$. Averaging 100 measurements cuts the error tenfold, not a hundredfold.

Reference values: a fair die has variance $35/12$; Poisson$(\lambda)$ has variance $\lambda$; Exponential$(\lambda)$ has variance $1/\lambda^2$; Uniform$(a,b)$ has $(b-a)^2/12$.`,
    terms: [
      ['Variance', r`$E[(X-\mu)^2]=E[X^2]-\mu^2$.`],
      ['Standard deviation', 'The square root of the variance, in the units of X.'],
      ['Scaling rule', r`$\operatorname{Var}(aX+b)=a^2\operatorname{Var}X$.`],
      ['Standard error of the mean', r`$\sigma/\sqrt n$, the standard deviation of an average of $n$ i.i.d. values.`],
    ],
    math: [[r`\operatorname{Var}(aX+b)=a^2\operatorname{Var}X,\qquad\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}`, 'Scaling and averaging.']],
    example: {
      title: 'A fair die',
      q: r`Find the variance of a fair die roll.`,
      a: r`$E[X^2]=\tfrac{1+4+9+16+25+36}{6}=\tfrac{91}{6}$, so $\operatorname{Var}=\tfrac{91}{6}-\tfrac{49}{4}=\tfrac{35}{12}\approx2.917$.`,
    },
    pitfall: [r`$\operatorname{Var}(X-Y)=\operatorname{Var}X-\operatorname{Var}Y$.`, r`For independent $X,Y$ it is $\operatorname{Var}X+\operatorname{Var}Y$: subtracting a random quantity adds uncertainty.`],
    extension: ['Why squares?', r`Squared deviations make variances add for independent sums, which absolute deviations do not. That additivity is what makes $\sigma/\sqrt n$ and the central limit theorem work.`],
    checks: [
      { p: r`Find the variance of a fair die roll. (4 decimal places)`, hint: r`$91/6-12.25$`, num: 2.9167, tol: 0.0005, why: r`$35/12$.` },
      { p: r`$\operatorname{Var}(X)=2$. Find $\operatorname{Var}(3X)$.`, hint: 'Scale by the square.', num: 18, tol: 1e-9, why: r`$9\times2$.` },
    ],
    qs: [
      nq('application', r`Find the variance of Binomial$(20,0.3)$.`, 4.2, 1e-9, r`$20\cdot0.3\cdot0.7$.`, 'Binomial variance'),
      nq('application', r`Find the variance of the sum of 10 independent fair dice. (2 decimal places)`, 29.17, 0.005, r`$10\cdot35/12\approx29.17$.`, 'Variances add'),
      nq('application', r`Find the standard deviation of Poisson$(9)$.`, 3, 1e-9, r`$\sqrt9$.`, 'Poisson variance'),
      mc('concept', r`$X,Y$ are independent with variances 4 and 9. What is $\operatorname{Var}(X-Y)$?`, [
        ['13', 'Correct: variances add, even for a difference.'],
        ['−5', 'Variances cannot be negative.'],
        ['5', 'Subtraction does not subtract variances.'],
        ['√13', 'That is the standard deviation.'],
      ], 'Var(X − Y) = Var X + Var Y for independent X, Y.', 'Variance of a difference', 1),
      mc('transfer', 'A lab instrument has measurement SD 2 mg. How many repeated independent measurements are needed for the average to have SD 0.5 mg?', [
        ['16', 'Correct: 2/√n = 0.5 gives n = 16.'],
        ['4', 'That halves the SD only.'],
        ['8', 'SD falls like 1/√n.'],
        ['2', 'Far too few.'],
      ], 'SD of the mean = σ/√n.', 'Averaging'),
      mc('interpretation', 'Two investments have the same expected return; one has twice the standard deviation. What does that tell an investor?', [
        ['Its outcomes are more spread out: larger gains and larger losses are more likely', 'Correct.'],
        ['It returns twice as much', 'The means are equal.'],
        ['It is twice as likely to lose', 'SD measures spread, not a probability.'],
        ['Nothing', 'Spread is risk.'],
      ], 'Variance measures uncertainty.', 'Interpreting spread'),
    ],
  },
  {
    id: 'pt-u6-6-3',
    title: 'Moment-Generating Functions',
    core: r`The **moment-generating function** (MGF) of $X$ is
$$M_X(t)=E\big[e^{tX}\big],$$
defined for $t$ near 0 when the expectation is finite. Expanding $e^{tX}=1+tX+\tfrac{t^2X^2}{2}+\dots$ shows why it “generates” moments:
$$M_X(0)=1,\qquad M_X'(0)=E[X],\qquad M_X''(0)=E[X^2],\qquad M_X^{(k)}(0)=E[X^k].$$

Three facts make MGFs powerful.

1. **Uniqueness**: if two variables have the same MGF on an interval around 0, they have the same distribution.
2. **Sums**: for independent $X,Y$, $M_{X+Y}(t)=M_X(t)M_Y(t)$.
3. **Linear maps**: $M_{aX+b}(t)=e^{bt}M_X(at)$.

Some MGFs: Bernoulli$(p)$: $1-p+pe^t$; Poisson$(\lambda)$: $e^{\lambda(e^t-1)}$; Exponential$(\lambda)$: $\lambda/(\lambda-t)$ for $t<\lambda$; Normal$(\mu,\sigma^2)$: $e^{\mu t+\sigma^2t^2/2}$.

Combining them: Poisson$(2)$ + independent Poisson$(3)$ has MGF $e^{2(e^t-1)}e^{3(e^t-1)}=e^{5(e^t-1)}$, which is Poisson$(5)$. Sums of independent normals are normal, and binomials with the same $p$ add. MGFs also give the cleanest proof of the central limit theorem.`,
    terms: [
      ['Moment-generating function', r`$M_X(t)=E[e^{tX}]$.`],
      ['k-th moment', r`$E[X^k]=M_X^{(k)}(0)$.`],
      ['Uniqueness theorem', 'Equal MGFs near 0 mean equal distributions.'],
      ['Product rule for sums', r`$M_{X+Y}=M_XM_Y$ for independent $X,Y$.`],
    ],
    math: [[r`M_X^{(k)}(0)=E[X^k],\qquad M_{X+Y}(t)=M_X(t)\,M_Y(t)`, 'Moments and sums.']],
    example: {
      title: 'Exponential moments',
      q: r`$M(t)=\dfrac{1}{1-2t}$ for $t<\tfrac12$. Identify the distribution and find $E[X^2]$.`,
      a: r`It is Exponential with rate $\tfrac12$ (mean 2). $M'(t)=2(1-2t)^{-2}$, $M''(t)=8(1-2t)^{-3}$, so $E[X^2]=M''(0)=8$ and $\operatorname{Var}=8-4=4$.`,
    },
    pitfall: ['Every distribution has an MGF.', r`Heavy-tailed distributions (Cauchy, log-normal) have $E[e^{tX}]=\infty$ for every $t>0$. The **characteristic function** $E[e^{itX}]$ always exists and plays the same role.`],
    extension: ['Chernoff bounds', r`Markov’s inequality applied to $e^{tX}$ gives $P(X\ge a)\le e^{-ta}M_X(t)$ for every $t>0$. Optimising over $t$ gives exponentially small tail bounds, used throughout computer science.`],
    checks: [
      { p: r`What is $M_X(0)$ for any random variable?`, hint: r`$E[e^0]$.`, num: 1, tol: 1e-9, why: r`$E[1]=1$.` },
      { p: r`$M(t)=e^{2(e^t-1)}$. Find $E[X]=M'(0)$.`, hint: 'Chain rule.', num: 2, tol: 1e-9, why: r`$M'(t)=2e^tM(t)$, so $M'(0)=2$: Poisson(2).` },
    ],
    qs: [
      nq('application', r`$M(t)=1/(1-2t)$. Find $E[X^2]$.`, 8, 1e-9, r`$M''(0)=8$.`, 'Moments from an MGF'),
      nq('application', r`$X\sim N(1,4)$, so $M(t)=e^{t+2t^2}$. Find $M(1)$. (2 decimal places)`, 20.09, 0.005, r`$e^3\approx20.09$.`, 'Normal MGF'),
      nq('application', r`$X\sim$ Poisson(2) and $Y\sim$ Poisson(3) are independent. Find $P(X+Y=0)$. (4 decimal places)`, 0.0067, 0.0001, r`$X+Y\sim$ Poisson(5): $e^{-5}\approx0.0067$.`, 'Sums via MGFs'),
      mc('concept', 'Why do MGFs make sums of independent variables easy?', [
        ['The MGF of the sum is the product of the MGFs', 'Correct: e^{t(X+Y)} = e^{tX}e^{tY}, and independence splits the expectation.'],
        ['The MGF of the sum is the sum of the MGFs', 'It is the product.'],
        ['MGFs ignore dependence', 'The product rule needs independence.'],
        ['Because MGFs are linear', 'They are not.'],
      ], 'M_{X+Y} = M_X M_Y.', 'MGFs and sums', 1),
      mc('transfer', 'Insurance claims from two independent regions are Poisson with means 4 and 6 per week. What is the distribution of total claims?', [
        ['Poisson with mean 10', 'Correct: the MGFs multiply to e^{10(e^t − 1)}.'],
        ['Normal with mean 10', 'Approximately, for large means, but exactly Poisson.'],
        ['Poisson with mean 24', 'Means add, they do not multiply.'],
        ['Binomial', 'No fixed number of trials.'],
      ], 'Independent Poissons add.', 'Poisson sums'),
      mc('interpretation', 'Two variables have the same mean and variance. Do they have the same distribution?', [
        ['Not necessarily; equal MGFs (all moments, near 0) would be needed', 'Correct.'],
        ['Yes, always', 'Uniform and normal can share mean and variance.'],
        ['Yes, if both are continuous', 'Still not enough.'],
        ['Only if both means are 0', 'Not enough either.'],
      ], 'Two moments do not determine a distribution.', 'Uniqueness'),
    ],
  },
  {
    id: 'pt-u6-6-4',
    title: 'Conditional Expectation',
    core: r`The **conditional expectation** $E[Y\mid X=x]$ is the mean of the conditional distribution of $Y$ given $X=x$. For the table of 5.1, $E[Y\mid X=1]=P(Y=1\mid X=1)=2/3$ and $E[Y\mid X=0]=0.3/0.4=0.75$.

Viewed as a function of the random $X$, $E[Y\mid X]$ is itself a random variable: the best prediction of $Y$ from $X$ in the mean-squared sense. Two laws connect it back to $Y$.

**Law of total expectation** (tower property):
$$E[Y]=E\big[E[Y\mid X]\big].$$
Average the conditional means, weighted by how likely each $X$ is.

**Law of total variance**:
$$\operatorname{Var}(Y)=E\big[\operatorname{Var}(Y\mid X)\big]+\operatorname{Var}\big(E[Y\mid X]\big).$$
Total spread = average spread within groups + spread between group means.

A **random sum** shows both at work. Roll a die to get $N$, then toss $N$ fair coins; let $H$ count heads. Given $N$, $H$ is Binomial$(N,\tfrac12)$ with mean $N/2$ and variance $N/4$. So $E[H]=E[N]/2=1.75$ and $\operatorname{Var}(H)=E[N]/4+\operatorname{Var}(N)/4=0.875+0.729\approx1.604$.`,
    terms: [
      ['Conditional expectation', r`$E[Y\mid X=x]$, the mean of $Y$ given $X=x$.`],
      ['Law of total expectation', r`$E[Y]=E[E[Y\mid X]]$.`],
      ['Law of total variance', r`$\operatorname{Var}Y=E[\operatorname{Var}(Y\mid X)]+\operatorname{Var}(E[Y\mid X])$.`],
      ['Random sum', r`$S=X_1+\dots+X_N$ with a random number $N$ of terms; $E[S]=E[N]E[X]$ when $N$ is independent of the terms.`],
    ],
    math: [[r`E[Y]=E\big[E[Y\mid X]\big],\qquad \operatorname{Var}(Y)=E[\operatorname{Var}(Y\mid X)]+\operatorname{Var}(E[Y\mid X])`, 'The two laws.']],
    example: {
      title: 'Shoppers',
      q: r`The number of shoppers in a day is Poisson with mean 10, independent of what each spends; each spends 20 € on average. What is the expected takings?`,
      a: r`$E[S]=E[E[S\mid N]]=E[20N]=20\cdot10=200$ €.`,
    },
    pitfall: [r`$E[Y\mid X]$ is a number.`, r`$E[Y\mid X=x]$ is a number; $E[Y\mid X]$ is a random variable, a function of $X$.`],
    extension: ['Regression', r`$E[Y\mid X]$ is the **regression function**. Linear regression approximates it by a line; when $(X,Y)$ is bivariate normal, the true regression function is exactly linear.`],
    checks: [
      { p: r`For the table of 5.1, find $E[Y\mid X=1]$. (4 decimal places)`, hint: r`$P(Y=1\mid X=1)$.`, num: 0.6667, tol: 0.0005, why: r`$0.4/0.6$.` },
      { p: r`Roll a die to get $N$, then toss $N$ fair coins. Find the expected number of heads.`, hint: r`$E[N]/2$.`, num: 1.75, tol: 1e-9, why: r`$3.5/2$.` },
    ],
    qs: [
      nq('application', r`For the table of 5.1, find $E[Y\mid X=0]$.`, 0.75, 1e-9, r`$0.3/0.4$.`, 'Conditional expectation'),
      nq('application', r`Shoppers per day are Poisson with mean 10, independent of spending; each spends 20 € on average. Find the expected takings in €.`, 200, 1e-9, r`$20\cdot10$.`, 'Law of total expectation'),
      nq('application', r`Roll a die to get $N$, then toss $N$ fair coins. Find the variance of the number of heads. (4 decimal places)`, 1.6042, 0.0005, r`$E[N]/4+\operatorname{Var}(N)/4=0.875+0.7292$.`, 'Law of total variance'),
      mc('concept', r`What kind of object is $E[Y\mid X]$?`, [
        ['A random variable: a function of X', 'Correct.'],
        ['A fixed number', r`That is $E[Y\mid X=x]$ for a particular x.`],
        ['A probability', 'It is a mean.'],
        ['The joint distribution', 'It is a summary of it.'],
      ], 'Conditional expectation given a variable is random.', 'Conditional expectation', 1),
      mc('transfer', 'Exam scores vary within each school and the school averages also differ. How does the law of total variance split the spread of all scores?', [
        ['Average within-school variance plus the variance of school means', 'Correct: within plus between.'],
        ['Within-school variance only', 'That misses differences between schools.'],
        ['The product of the two', 'They add.'],
        ['The largest school’s variance', 'All schools count.'],
      ], 'Var = within + between.', 'Law of total variance'),
      mc('interpretation', 'E[height | age] rises steeply from age 2 to 16 and then is flat. What does this curve describe?', [
        ['The mean height at each age: the best prediction of height from age', 'Correct: the regression function.'],
        ['Every child’s height', 'Individuals vary around it.'],
        ['The variance of height', 'It describes the mean.'],
        ['The probability of being tall', 'It is an expectation.'],
      ], 'E[Y | X] is the regression function.', 'Regression'),
    ],
  },
];
