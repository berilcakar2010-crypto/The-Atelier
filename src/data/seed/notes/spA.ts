import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Stochastic Processes Units 1–2: discrete-time Markov chains and Poisson processes. */
export const spA: NoteSpec[] = [
  {
    id: 'sp-u1-1-1',
    title: 'Transition Matrices and n-Step Probabilities',
    core: r`A **Markov chain** on a countable state space $S$ is a sequence $X_0,X_1,\dots$ whose next state depends only on the present one:
$$\Pr(X_{n+1}=j\mid X_n=i,X_{n-1},\dots,X_0)=P(i,j).$$
The numbers $P(i,j)$ form the **transition matrix** $P$. Every entry is non-negative and every row sums to 1: such a matrix is **stochastic**.

**Several steps.** The **Chapman–Kolmogorov equations** say that the $n$-step probabilities are the entries of the matrix power:
$$\Pr(X_{m+n}=j\mid X_m=i)=P^n(i,j),\qquad P^{m+n}=P^mP^n.$$
If $X_0$ has distribution $\mu$ (a row vector), then $X_n$ has distribution $\mu P^n$.

**Example: weather.** Let state S be sunny and R rainy, with
$$P=\begin{pmatrix}0.7&0.3\\0.4&0.6\end{pmatrix}.$$
- Sunny today, rain the day after tomorrow: $P^2(S,R)=0.7\cdot0.3+0.3\cdot0.6=0.39$.
- Sunny the day after tomorrow: $P^2(S,S)=0.61$; the row still sums to 1.
- If today is sunny or rainy with probability $\frac12$ each, tomorrow is sunny with probability $0.5\cdot0.7+0.5\cdot0.4=0.55$.

**What the Markov property does not say.** It does not make the steps independent: tomorrow depends on today. It says only that, given today, the past adds nothing.`,
    terms: [
      ['Markov chain', 'A process whose next state depends on the past only through the present state.'],
      ['Transition matrix', 'The matrix of one-step probabilities P(i, j); rows sum to 1.'],
      ['Stochastic matrix', 'A square matrix with non-negative entries and row sums 1.'],
      ['Chapman–Kolmogorov', 'Pᵐ⁺ⁿ = PᵐPⁿ: the n-step probabilities are the entries of Pⁿ.'],
      ['Initial distribution', 'The distribution μ of X₀; X_n then has distribution μPⁿ.'],
    ],
    math: [
      [r`\Pr(X_n=j\mid X_0=i)=P^n(i,j)`, 'n-step transition probabilities.'],
      [r`\mu_n=\mu_0P^n`, 'The distribution after n steps.'],
    ],
    example: {
      title: 'Two days ahead',
      q: r`With the weather matrix above, today is sunny. What is the chance it is sunny in two days?`,
      a: r`Sum over tomorrow’s state: $0.7\cdot0.7+0.3\cdot0.4=0.49+0.12=0.61$.`,
    },
    pitfall: ['“The columns of a transition matrix sum to 1.”', 'Rows sum to 1, because row i is the distribution of the next state from i. Columns need not: here they sum to 1.1 and 0.9.'],
    extension: ['PageRank', 'A web surfer who follows random links is a Markov chain on web pages; ranking pages by its long-run visit frequencies was the idea behind PageRank.'],
    checks: [
      { p: 'With the weather matrix, today is sunny. What is the probability of rain in two days?', hint: r`$P^2(S,R)$.`, num: 0.39, tol: 0.001, why: r`$0.7\cdot0.3+0.3\cdot0.6=0.39$.` },
      { p: 'Today is sunny. What is the probability of sun in two days?', hint: 'Sum over tomorrow.', num: 0.61, tol: 0.001, why: r`$0.49+0.12=0.61$.` },
    ],
    qs: [
      nq('application', 'With the weather matrix, today is sunny. What is the probability of sun in three days?', 0.583, 0.001, r`$P^3(S,S)=0.61\cdot0.7+0.39\cdot0.4=0.583$.`, 'Matrix powers'),
      nq('application', 'Today is sunny or rainy with probability ½ each. What is the probability tomorrow is sunny?', 0.55, 0.001, r`$0.5\cdot0.7+0.5\cdot0.4=0.55$.`, 'Initial distribution'),
      nq('application', 'A row of a transition matrix reads 0.2, x, 0.5. What is x?', 0.3, 0.001, 'Rows sum to 1.', 'Stochastic matrices'),
      mc('concept', 'What does the Markov property say?', [
        ['Given the present state, the future is independent of the past', 'Correct.'],
        ['Successive states are independent', 'Tomorrow depends on today.'],
        ['Every state is equally likely', 'Nothing forces that.'],
        ['The chain returns to its start', 'That is recurrence, a separate question.'],
      ], 'Only the present matters for predicting the next step.', 'Markov property'),
      mc('transfer', 'A board game moves a token by the roll of a die from its current square. Why is the token’s position a Markov chain?', [
        ['The next square depends only on the current square and a fresh roll', 'Correct.'],
        ['Because the die is fair', 'A loaded die would still give a Markov chain.'],
        ['Because the board is finite', 'Infinite boards work too.'],
        ['It is not a Markov chain', 'It is: the past squares do not matter.'],
      ], 'A fresh, independent random input at each step gives the Markov property.', 'Markov property'),
      mc('interpretation', 'P²(S, R) = 0.39 for the weather chain. What does it mean?', [
        ['Starting sunny, it rains two days later with probability 0.39', 'Correct.'],
        ['It rains on both of the next two days with probability 0.39', 'That is 0.3 · 0.6 = 0.18.'],
        ['39% of days are rainy in the long run', 'That is a stationary probability (3/7).'],
        ['It rains on at least one of the next two days with probability 0.39', 'That is a different event.'],
      ], 'Pⁿ(i, j) is about the state at time n only.', 'n-step probabilities'),
    ],
  },
  {
    id: 'sp-u1-1-2',
    title: 'Recurrence, Transience and Periodicity',
    core: r`States are classified by how the chain returns to them.

**Communication.** $j$ is **accessible** from $i$ if $P^n(i,j)>0$ for some $n$; $i$ and $j$ **communicate** if each is accessible from the other. The chain is **irreducible** if all states communicate.

**Recurrence.** A state is **recurrent** if, starting there, the chain returns with probability 1, and **transient** otherwise. A recurrent state is visited infinitely often; a transient one only finitely often. Recurrence is a class property, and every state of a finite irreducible chain is recurrent.

**Random walks.** The simple symmetric random walk on $\mathbb Z$ returns with probability 1 (Pólya: also on $\mathbb Z^2$, but not on $\mathbb Z^3$). A walk on $\mathbb Z$ that steps up with probability $p\neq\frac12$ is transient: it drifts away. The probability of being back at 0 after $2n$ steps is $\binom{2n}{n}/4^n$; after 4 steps, $6/16=0.375$.

**Gambler’s ruin.** A gambler with $i$ wins or loses 1 each round with probabilities $p$ and $q=1-p$, until reaching 0 or $N$ (both **absorbing**). The chance of reaching $N$ is
$$\frac iN\ \text{if }p=\tfrac12,\qquad\frac{1-(q/p)^i}{1-(q/p)^N}\ \text{otherwise}.$$
In a fair game from 3 with $N=10$, it is 0.3, and the expected number of rounds is $i(N-i)=21$. The states $1,\dots,N-1$ are transient.

**Periodicity.** The **period** of $i$ is the greatest common divisor of the times $n$ with $P^n(i,i)>0$. A walk on a cycle of even length can return only at even times: period 2. A chain is **aperiodic** if every period is 1; a single self-loop makes an irreducible chain aperiodic.`,
    terms: [
      ['Communicating states', 'States that are each accessible from the other.'],
      ['Irreducible', 'Every state communicates with every other.'],
      ['Recurrent state', 'One the chain returns to with probability 1.'],
      ['Transient state', 'One the chain may never return to; it is visited finitely often.'],
      ['Period', 'The gcd of the possible return times.'],
    ],
    math: [
      [r`\Pr_i(\text{hit }N\text{ before }0)=\frac{1-(q/p)^i}{1-(q/p)^N}`, 'Gambler’s ruin, p ≠ ½ (i/N when p = ½).'],
      [r`\Pr(S_{2n}=0)=\binom{2n}n4^{-n}`, 'Return of the simple symmetric walk.'],
    ],
    example: {
      title: 'A favourable game',
      q: 'A gambler wins each round with probability 0.6, starts with 2 and stops at 0 or 5. How likely is reaching 5?',
      a: r`$q/p=2/3$: $\frac{1-(2/3)^2}{1-(2/3)^5}=\frac{5/9}{211/243}=\frac{135}{211}\approx0.640$.`,
    },
    pitfall: ['“A transient state is never revisited.”', 'It can be revisited, but only finitely many times, and with positive probability the chain never returns.'],
    extension: ['Lost in three dimensions', 'Pólya’s theorem is often put this way: a drunk man finds his way home, but a drunk bird may get lost forever.'],
    checks: [
      { p: 'A fair game starts at 3 and stops at 0 or 10. What is the probability of reaching 10?', hint: 'i/N.', num: 0.3, tol: 0.001, why: '3/10 = 0.3.' },
      { p: 'What is the period of the simple random walk on a cycle of 6 vertices?', hint: 'Each step changes the parity.', num: 2, tol: 0, why: 'Returns happen only at even times.' },
    ],
    qs: [
      nq('application', 'Win probability 0.6, start 2, stop at 0 or 5. What is the probability of reaching 5?', 0.6398, 0.001, r`$135/211\approx0.6398$.`, 'Gambler’s ruin'),
      nq('application', 'In a fair game from 3 with stops at 0 and 10, how many rounds are played on average?', 21, 0, r`$i(N-i)=3\cdot7$.`, 'Gambler’s ruin'),
      nq('application', 'What is the probability that the simple symmetric walk is at 0 after 4 steps?', 0.375, 0.001, r`$\binom42/16=6/16$.`, 'Random walk'),
      mc('concept', 'Why is every state of a finite irreducible chain recurrent?', [
        ['The chain spends infinite time in finitely many states, so some state recurs, and recurrence spreads through the class', 'Correct.'],
        ['Because finite chains are aperiodic', 'Periodicity is unrelated.'],
        ['Because the rows sum to 1', 'Infinite chains also have that.'],
        ['It is false for most finite chains', 'It is true for every finite irreducible chain.'],
      ], 'Not all states of a finite chain can be visited finitely often.', 'Recurrence'),
      mc('transfer', 'A molecule wanders a three-dimensional lattice at random. What does Pólya’s theorem predict?', [
        ['It may never return to its starting site', 'Correct: the walk on ℤ³ is transient.'],
        ['It surely returns', 'That holds in one and two dimensions.'],
        ['It returns after exactly 6 steps', 'Return times are random.'],
        ['It cannot move away', 'It drifts away with positive probability.'],
      ], 'Return probability in ℤ³ is about 0.34.', 'Recurrence'),
      mc('interpretation', 'A chain has period 2. What does that tell you?', [
        ['Returns to a state happen only at even times', 'Correct.'],
        ['The chain returns every 2 steps for sure', 'Period is about possible, not certain, return times.'],
        ['The chain has 2 states', 'Any number of states can have period 2.'],
        ['Pⁿ converges', 'With period 2, Pⁿ oscillates.'],
      ], 'The period is the gcd of possible return times.', 'Periodicity'),
    ],
  },
  {
    id: 'sp-u1-1-3',
    title: 'Stationary and Limiting Distributions',
    core: r`A distribution $\pi$ on the states is **stationary** if
$$\pi P=\pi,\qquad\sum_i\pi(i)=1:$$
a chain started from $\pi$ keeps distribution $\pi$ forever.

**Weather chain.** For $P=\begin{pmatrix}0.7&0.3\\0.4&0.6\end{pmatrix}$, balance the flow between the two states: $0.3\,\pi(S)=0.4\,\pi(R)$. So $\pi=(\frac47,\frac37)\approx(0.571,0.429)$.

**The ergodic theorem.** If the chain is finite (more generally, positive recurrent), irreducible and aperiodic, then
$$P^n(i,j)\to\pi(j)\quad\text{for every }i,$$
whatever the start. Even without aperiodicity, the long-run fraction of time in $j$ is $\pi(j)$, and the mean return time to $j$ is $1/\pi(j)$: for rain, $7/3\approx2.33$ days.

**Detailed balance.** If $\pi(i)P(i,j)=\pi(j)P(j,i)$ for all $i,j$, then $\pi$ is stationary, and the chain is **reversible**. Birth–death chains always satisfy it.
- Random walk on a connected graph (move to a uniform neighbour): $\pi(v)=\deg v/2|E|$. On a path of 4 vertices, each end has $1/6$.
- Ehrenfest urn with 4 balls (move a random ball to the other urn): $\pi(k)=\binom4k/16$; $\pi(2)=0.375$.

**Speed.** How fast $P^n$ approaches $\pi$ is set by the second-largest eigenvalue modulus. For the weather chain the eigenvalues are 1 and 0.3, so the distance shrinks by 0.3 a day.`,
    terms: [
      ['Stationary distribution', 'A distribution π with πP = π.'],
      ['Limiting distribution', 'The limit of Pⁿ(i, ·), when it exists and does not depend on i.'],
      ['Ergodic theorem', 'Irreducible, aperiodic, positive recurrent chains converge to π.'],
      ['Detailed balance', 'π(i)P(i, j) = π(j)P(j, i); it implies stationarity.'],
      ['Mean return time', 'Expected time to return to j, equal to 1/π(j).'],
    ],
    math: [
      [r`\pi P=\pi,\qquad\sum\pi(i)=1`, 'Stationary equations.'],
      [r`\mathbb E_j[\tau_j^+]=\frac1{\pi(j)}`, 'Mean return time.'],
    ],
    example: {
      title: 'A three-state chain',
      q: r`Find $\pi$ for $P=\begin{pmatrix}0.5&0.5&0\\0.25&0.5&0.25\\0&0.5&0.5\end{pmatrix}$.`,
      a: r`Detailed balance: $0.5\,\pi_1=0.25\,\pi_2$ and $0.25\,\pi_2=0.5\,\pi_3$. So $\pi=(0.25,0.5,0.25)$.`,
    },
    pitfall: ['“Every chain converges to its stationary distribution.”', 'A periodic chain oscillates: the walk on a 2-cycle alternates forever. Time averages still converge to π.'],
    extension: ['Markov chain Monte Carlo', 'To sample from a complicated π, statisticians design a chain with stationary distribution π and run it until it converges.'],
    checks: [
      { p: 'For the weather chain, what is the long-run probability of sun?', hint: r`$0.3\,\pi(S)=0.4\,\pi(R)$.`, num: 0.5714, tol: 0.001, why: '4/7.' },
      { p: 'How many days, on average, between rainy days?', hint: r`$1/\pi(R)$.`, num: 2.3333, tol: 0.002, why: '7/3.' },
    ],
    qs: [
      nq('application', 'For the three-state chain in the example, what is π₂?', 0.5, 0.001, 'Detailed balance gives (0.25, 0.5, 0.25).', 'Stationary distributions'),
      nq('application', 'A random walk moves on a path of 4 vertices. What is the stationary probability of one end?', 0.1667, 0.001, r`$\deg/2|E|=1/6$.`, 'Random walk on a graph'),
      nq('application', 'In the Ehrenfest chain with 4 balls, what is π(2)?', 0.375, 0.001, r`$\binom42/16$.`, 'Ehrenfest chain'),
      mc('concept', 'Why does detailed balance imply πP = π?', [
        ['Summing π(i)P(i, j) = π(j)P(j, i) over i gives (πP)(j) = π(j)', 'Correct.'],
        ['Because P is symmetric', 'P need not be symmetric.'],
        ['Because every chain is reversible', 'Many are not.'],
        ['It does not', 'It does; the converse fails.'],
      ], 'Row sums of P equal 1.', 'Detailed balance'),
      mc('transfer', 'A website’s visitors click from page to page. Which quantity estimates the share of time spent on each page in the long run?', [
        ['The stationary distribution of the click chain', 'Correct.'],
        ['The first row of P', 'That is one step from one page.'],
        ['The number of links on each page', 'Only for random walks on undirected graphs is π proportional to degree.'],
        ['The initial distribution', 'It is forgotten in the long run.'],
      ], 'Long-run frequencies are stationary probabilities.', 'Ergodic theorem'),
      mc('interpretation', 'For the weather chain, π(S) = 4/7. What does it mean?', [
        ['About 57% of days are sunny in the long run, whatever today is', 'Correct.'],
        ['Tomorrow is sunny with probability 4/7', 'That depends on today.'],
        ['Sunny spells last 4/7 of a day', 'Sunny spells last 1/0.3 days on average.'],
        ['The chain is periodic', 'It is aperiodic.'],
      ], 'π describes long-run behaviour.', 'Stationary distributions'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'sp-u2-2-1',
    title: 'Exponential Interarrivals and Poisson Counts',
    core: r`A **Poisson process** with rate $\lambda$ counts random arrivals: $N(t)$ is the number in $[0,t]$. Three equivalent descriptions:
1. **Interarrival times** $T_1,T_2,\dots$ are independent and exponential with rate $\lambda$ (mean $1/\lambda$).
2. **Counts.** $N(t)\sim\text{Poisson}(\lambda t)$, and counts in disjoint intervals are independent:
$$\Pr(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!}.$$
3. **Small intervals.** In a short interval of length $h$, one arrival has probability $\lambda h+o(h)$, two or more $o(h)$.

**Memorylessness.** The exponential distribution is the only continuous one with
$$\Pr(T>s+t\mid T>s)=\Pr(T>t).$$
However long you have waited, the remaining wait has the same distribution.

**Arrival times.** The $n$th arrival time $S_n=T_1+\dots+T_n$ has the **gamma distribution** with shape $n$ and rate $\lambda$, mean $n/\lambda$.

**Example.** Arrivals at rate 3 per hour:
- $\Pr(\text{none in an hour})=e^{-3}\approx0.0498$;
- $\Pr(N(2)=4)=e^{-6}6^4/4!\approx0.134$;
- the fifth arrival comes after $5/3\approx1.67$ hours on average.

**Uniform order.** Given $N(t)=n$, the arrival times are distributed like $n$ independent uniform points on $[0,t]$, sorted.`,
    terms: [
      ['Poisson process', 'A counting process with independent Poisson counts and exponential gaps.'],
      ['Rate λ', 'Expected arrivals per unit time.'],
      ['Memoryless', 'Pr(T > s + t | T > s) = Pr(T > t).'],
      ['Gamma distribution', 'The distribution of the nth arrival time.'],
      ['Independent increments', 'Counts in disjoint intervals are independent.'],
    ],
    math: [
      [r`\Pr(N(t)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!}`, 'Poisson counts.'],
      [r`\mathbb EN(t)=\operatorname{Var}N(t)=\lambda t`, 'Mean equals variance.'],
    ],
    example: {
      title: 'Waiting at a bus stop',
      q: 'Buses arrive as a Poisson process with rate 0.5 per minute. You have waited 1 minute. What is the chance of waiting more than 2 further minutes?',
      a: r`By memorylessness it is $\Pr(T>2)=e^{-0.5\cdot2}=e^{-1}\approx0.368$, the same as for someone just arriving.`,
    },
    pitfall: ['“A long wait means an arrival is due.”', 'Exponential waits are memoryless: the remaining wait is the same as at the start.'],
    extension: ['Radioactive decay', 'Clicks of a Geiger counter near a long-lived source form a Poisson process, the classic physical example.'],
    checks: [
      { p: 'Arrivals come at rate 3 per hour. What is the probability of none in an hour?', hint: r`$e^{-\lambda t}$.`, num: 0.0498, tol: 0.0005, why: r`$e^{-3}\approx0.0498$.` },
      { p: 'At rate 3 per hour, what is the mean time to the fifth arrival, in hours?', hint: r`$n/\lambda$.`, num: 1.6667, tol: 0.001, why: '5/3.' },
    ],
    qs: [
      nq('application', 'At rate 3 per hour, what is Pr(N(2) = 4)?', 0.1339, 0.0005, r`$e^{-6}6^4/24\approx0.1339$.`, 'Poisson counts'),
      nq('application', 'A waiting time is exponential with rate 0.5. What is Pr(T > 3 | T > 1)?', 0.3679, 0.0005, r`$e^{-0.5\cdot2}=e^{-1}$.`, 'Memorylessness'),
      nq('application', 'For a Poisson process with rate 2, what is Var N(4)?', 8, 0, r`$\lambda t=8$.`, 'Poisson counts'),
      mc('concept', 'Why are the counts in disjoint intervals of a Poisson process independent?', [
        ['Memorylessness: what happens after time s does not depend on the arrivals before it', 'Correct.'],
        ['Because the rate is small', 'Any rate works.'],
        ['Because counts are integers', 'That is irrelevant.'],
        ['They are not independent', 'Independent increments define the process.'],
      ], 'The exponential gaps restart at every time.', 'Independent increments'),
      mc('transfer', 'A call centre receives 120 calls an hour on average, independently. Which model fits the number in a minute?', [
        ['Poisson with mean 2', 'Correct: λt = 120/60.'],
        ['Binomial with n = 120 and p = 1/2', 'There is no fixed number of trials.'],
        ['Exactly 2 every minute', 'Counts vary.'],
        ['Exponential with mean 2', 'The exponential models the gaps, not the counts.'],
      ], 'Counts in a window are Poisson(λt).', 'Poisson counts'),
      mc('interpretation', 'Given exactly 3 arrivals in [0, 1], where are they?', [
        ['Like 3 independent uniform points on [0, 1], sorted', 'Correct.'],
        ['At 1/4, 1/2 and 3/4', 'They are random.'],
        ['Clustered near 0', 'There is no clustering.'],
        ['At exponential times from 0', 'Conditioning on N(1) = 3 changes that.'],
      ], 'Conditional on the count, arrivals are uniform.', 'Order statistics'),
    ],
  },
  {
    id: 'sp-u2-2-2',
    title: 'Thinning and Superposition',
    core: r`Poisson processes can be split and merged and stay Poisson.

**Thinning.** Keep each arrival of a rate-$\lambda$ process independently with probability $p$. The kept arrivals form a Poisson process with rate $p\lambda$, the discarded ones a Poisson process with rate $(1-p)\lambda$, and the two are **independent**.
- Example: 10 calls an hour, 30% urgent. Urgent calls arrive at rate 3; the chance of none in half an hour is $e^{-1.5}\approx0.223$.

**Superposition.** Independent Poisson processes with rates $\lambda_1,\lambda_2$ merge into one with rate $\lambda_1+\lambda_2$.
- Each arrival of the merged process comes from process 1 with probability $\frac{\lambda_1}{\lambda_1+\lambda_2}$, independently of the others.
- With rates 2 and 3 an hour, the next arrival is of type 1 with probability 0.4, and the wait has mean $60/5=12$ minutes.

**Competing exponentials.** If $T_1\sim\text{Exp}(\lambda_1)$ and $T_2\sim\text{Exp}(\lambda_2)$ are independent, then $\min(T_1,T_2)\sim\text{Exp}(\lambda_1+\lambda_2)$ and $\Pr(T_1<T_2)=\frac{\lambda_1}{\lambda_1+\lambda_2}$. This is why the superposition works, and it drives continuous-time Markov chains (Unit 3).

**Conditioning on the total.** Given $N(t)=n$ merged arrivals, the number of type 1 is $\text{Bin}(n,\frac{\lambda_1}{\lambda_1+\lambda_2})$: given 4 arrivals, all are of type 1 with probability $0.4^4=0.0256$.`,
    terms: [
      ['Thinning', 'Keeping each arrival independently with probability p.'],
      ['Superposition', 'Merging independent Poisson processes; rates add.'],
      ['Competing exponentials', 'min(T₁, T₂) is exponential with the summed rate.'],
      ['Marked Poisson process', 'A Poisson process whose arrivals carry independent random labels.'],
    ],
    math: [
      [r`\text{PP}(\lambda)\xrightarrow{\text{keep w.p. }p}\text{PP}(p\lambda)`, 'Thinning.'],
      [r`\Pr(T_1<T_2)=\frac{\lambda_1}{\lambda_1+\lambda_2}`, 'Competing exponentials.'],
    ],
    example: {
      title: 'Urgent calls',
      q: 'Calls arrive at 10 per hour and each is urgent with probability 0.3, independently. What is the chance of no urgent call in 30 minutes?',
      a: r`Urgent calls form a Poisson process with rate 3 per hour, so $e^{-3\cdot0.5}=e^{-1.5}\approx0.223$.`,
    },
    pitfall: ['“The urgent and routine calls are dependent, since they share the total.”', 'For a Poisson total, the thinned streams are independent; this is special to the Poisson process.'],
    extension: ['Traffic counts', 'Cars passing a sensor split by lane or vehicle type; if the total is Poisson, each class is Poisson and they can be modelled separately.'],
    checks: [
      { p: 'Calls arrive at 10 per hour and 30% are urgent. What is the rate of urgent calls per hour?', hint: r`$p\lambda$.`, num: 3, tol: 0, why: '0.3 · 10.' },
      { p: 'Independent processes have rates 2 and 3. What is the probability that the next arrival is from the first?', hint: r`$\lambda_1/(\lambda_1+\lambda_2)$.`, num: 0.4, tol: 0.001, why: '2/5.' },
    ],
    qs: [
      nq('application', 'Urgent calls arrive at rate 3 per hour. What is the probability of none in 30 minutes?', 0.2231, 0.0005, r`$e^{-1.5}$.`, 'Thinning'),
      nq('application', 'Processes with rates 2 and 3 per hour are merged. What is the mean wait for the next arrival, in minutes?', 12, 0, '60/5.', 'Superposition'),
      nq('application', 'Given 4 merged arrivals, what is the probability that all are from the rate-2 process (rates 2 and 3)?', 0.0256, 0.0002, r`$0.4^4$.`, 'Conditioning'),
      mc('concept', 'Why is the minimum of independent exponentials exponential with the summed rate?', [
        ['Pr(min > t) = e^(−λ₁t)e^(−λ₂t) = e^(−(λ₁+λ₂)t)', 'Correct.'],
        ['Because exponentials are symmetric', 'They are not.'],
        ['Because the mean of the minimum is the sum of means', 'It is 1/(λ₁ + λ₂).'],
        ['It is not exponential', 'It is.'],
      ], 'Survival functions multiply.', 'Competing exponentials'),
      mc('transfer', 'A shop gets customers at 20 an hour; 1 in 4 buys something. How are buyers modelled?', [
        ['A Poisson process with rate 5 per hour', 'Correct: thinning.'],
        ['A Poisson process with rate 20', 'Only a quarter buy.'],
        ['Exactly 5 an hour', 'Counts are random.'],
        ['A binomial process of 20 trials', 'Arrivals are not fixed in number.'],
      ], 'Thinning multiplies the rate.', 'Thinning'),
      mc('interpretation', 'Two independent Poisson streams merge. An arrival has just come from stream 1. What does that say about the next arrival?', [
        ['Nothing: it is again from stream 1 with probability λ₁/(λ₁ + λ₂)', 'Correct.'],
        ['It is more likely from stream 2', 'Types are independent.'],
        ['It must be from stream 2', 'No alternation is forced.'],
        ['It is sooner than usual', 'Memorylessness says otherwise.'],
      ], 'Labels are independent.', 'Superposition'),
    ],
  },
  {
    id: 'sp-u2-2-3',
    title: 'Compound and Non-homogeneous Poisson Processes',
    core: r`Two generalisations keep the Poisson structure.

**Non-homogeneous Poisson process.** The rate varies in time, $\lambda(t)$. Counts in disjoint intervals are still independent, and
$$N(b)-N(a)\sim\text{Poisson}\Big(\int_a^b\lambda(s)\,ds\Big).$$
The **mean function** is $\Lambda(t)=\int_0^t\lambda(s)\,ds$.
- With $\lambda(t)=2t$: $\Lambda(t)=t^2$, so $\mathbb EN(3)=9$, the count in $[1,2]$ has mean 3, and $\Pr(N(1)=0)=e^{-1}\approx0.368$.
- Time change: $N(\Lambda^{-1}(s))$ is a rate-1 Poisson process.

**Compound Poisson process.** Arrivals come at rate $\lambda$, and arrival $k$ brings a random amount $Y_k$, independent and identically distributed:
$$S(t)=\sum_{k=1}^{N(t)}Y_k.$$
By conditioning on $N(t)$:
$$\mathbb ES(t)=\lambda t\,\mathbb EY,\qquad\operatorname{Var}S(t)=\lambda t\,\mathbb E[Y^2].$$
- Insurance claims: rate 4 a year, exponential sizes with mean 500. Then $\mathbb ES(1)=2000$, $\mathbb E Y^2=2\cdot500^2$, $\operatorname{Var}S(1)=2\times10^6$ and the standard deviation is about 1414.

Note the variance uses $\mathbb E[Y^2]$, not $\operatorname{Var}Y$: randomness in the number of claims adds to the spread.`,
    terms: [
      ['Non-homogeneous Poisson process', 'A Poisson process with a time-varying rate λ(t).'],
      ['Mean function Λ(t)', '∫₀ᵗ λ(s) ds, the expected count by time t.'],
      ['Compound Poisson process', 'A sum of random amounts at Poisson arrival times.'],
      ['Wald-type identity', 'E S(t) = E N(t) · E Y.'],
    ],
    math: [
      [r`N(b)-N(a)\sim\text{Poisson}\Big(\int_a^b\lambda\Big)`, 'Non-homogeneous counts.'],
      [r`\operatorname{Var}S(t)=\lambda t\,\mathbb E[Y^2]`, 'Compound Poisson variance.'],
    ],
    example: {
      title: 'A busy morning',
      q: r`Customers arrive at rate $\lambda(t)=2t$ per hour, $t$ hours after opening. What is the expected number between hours 1 and 2?`,
      a: r`$\int_1^22t\,dt=4-1=3$.`,
    },
    pitfall: ['“Var S(t) = λt · Var Y.”', 'The count is random too; the law of total variance gives λt · E[Y²].'],
    extension: ['Ruin theory', 'Insurers model premiums coming in steadily and claims as a compound Poisson process, and ask how likely the reserve is ever to go negative.'],
    checks: [
      { p: 'With λ(t) = 2t, what is E N(3)?', hint: r`$\Lambda(3)$.`, num: 9, tol: 0, why: r`$3^2$.` },
      { p: 'With λ(t) = 2t, what is Pr(N(1) = 0)?', hint: r`$e^{-\Lambda(1)}$.`, num: 0.3679, tol: 0.0005, why: r`$e^{-1}$.` },
    ],
    qs: [
      nq('application', 'Claims arrive at 4 a year with mean size 500. What is the expected total in a year?', 2000, 0, '4 · 500.', 'Compound Poisson'),
      nq('application', 'Claim sizes are exponential with mean 500, at rate 4 a year. What is the standard deviation of the yearly total?', 1414.21, 0.5, r`$\sqrt{4\cdot2\cdot500^2}$.`, 'Compound Poisson'),
      nq('application', 'With λ(t) = 2t, what is the expected count in [1, 2]?', 3, 0, '4 − 1.', 'Non-homogeneous'),
      mc('concept', 'Why does Var S(t) use E[Y²] rather than Var Y?', [
        ['The number of terms is random; total variance adds Var(N)(EY)² = λt(EY)²', 'Correct.'],
        ['Because Y is exponential', 'It holds for any Y.'],
        ['Because the arrivals are uniform', 'Irrelevant.'],
        ['It should be Var Y', 'That would ignore the random count.'],
      ], 'Var S = E[N]Var Y + Var(N)(EY)².', 'Compound Poisson'),
      mc('transfer', 'Calls to a help line peak at noon. Which model suits the call count?', [
        ['A non-homogeneous Poisson process with a rate that peaks at noon', 'Correct.'],
        ['A Poisson process with constant rate', 'The rate varies.'],
        ['A compound Poisson process', 'There are no amounts attached.'],
        ['A deterministic schedule', 'Calls are random.'],
      ], 'Time-varying rates fit daily cycles.', 'Non-homogeneous'),
      mc('interpretation', 'E S(1) = 2000 for yearly claims. What does it mean?', [
        ['Averaged over many years like this one, claims total 2000', 'Correct.'],
        ['Claims total exactly 2000', 'The total is random, with sd about 1414.'],
        ['Each claim is 2000', 'Claims average 500.'],
        ['There are 2000 claims', 'There are 4 on average.'],
      ], 'Expectation is a long-run average.', 'Compound Poisson'),
    ],
  },
];
