import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Stochastic Processes Units 3–4: continuous-time Markov chains and martingales. */
export const spB: NoteSpec[] = [
  {
    id: 'sp-u3-3-1',
    title: 'Generators and Transition Matrices',
    core: r`A **continuous-time Markov chain** stays in each state for an exponential **holding time**, then jumps. It is described by its **generator** (rate matrix) $Q$:
- $q(i,j)\ge0$ for $j\neq i$ is the rate of jumping from $i$ to $j$;
- $q(i,i)=-\sum_{j\neq i}q(i,j)$, so every row sums to 0.

**How it moves.** In state $i$ the chain waits an exponential time with rate $q_i=-q(i,i)$ (mean $1/q_i$), then jumps to $j$ with probability $q(i,j)/q_i$: the **jump chain**. This is the competing-exponentials rule of Unit 2.

**Transition matrices.** $P(t)(i,j)=\Pr(X_t=j\mid X_0=i)$ satisfies the **Kolmogorov equations**
$$P'(t)=QP(t)=P(t)Q,\qquad P(0)=I,$$
so $P(t)=e^{tQ}$.

**Two states.** With rate $a$ from 0 to 1 and $b$ from 1 to 0,
$$P_{00}(t)=\frac b{a+b}+\frac a{a+b}e^{-(a+b)t}.$$
With $a=2$, $b=3$: the mean holding time in 0 is $\frac12$; $P_{00}(0.2)=0.6+0.4e^{-1}\approx0.747$; and $P_{00}(t)\to0.6$.

**Example jump.** From a state with rates 2 to state 1 and 6 to state 2, the chain leaves at rate 8 (so $q(i,i)=-8$) and goes to state 2 with probability $\frac68=0.75$.`,
    terms: [
      ['Generator Q', 'The matrix of jump rates; off-diagonal entries ≥ 0, rows sum to 0.'],
      ['Holding time', 'The exponential time spent in a state before jumping.'],
      ['Jump chain', 'The discrete chain of states visited, with probabilities q(i, j)/qᵢ.'],
      ['Kolmogorov equations', 'P′ = QP = PQ, with solution P(t) = e^(tQ).'],
    ],
    math: [
      [r`P(t)=e^{tQ}`, 'Transition matrices from the generator.'],
      [r`P_{00}(t)=\frac b{a+b}+\frac a{a+b}e^{-(a+b)t}`, 'The two-state chain.'],
    ],
    example: {
      title: 'A machine that breaks and is repaired',
      q: 'A machine fails at rate 2 per day and is repaired at rate 3 per day. It is working now. What is the chance it is working 0.2 days later?',
      a: r`$P_{00}(0.2)=0.6+0.4e^{-5\cdot0.2}=0.6+0.4e^{-1}\approx0.747$.`,
    },
    pitfall: ['“The rows of a generator sum to 1.”', 'They sum to 0: the diagonal is minus the total rate of leaving. It is P(t) whose rows sum to 1.'],
    extension: ['Chemical kinetics', 'Small numbers of molecules reacting in a cell are modelled as a continuous-time chain on molecule counts, and simulated by the Gillespie algorithm.'],
    checks: [
      { p: 'Rates are a = 2 (0 → 1) and b = 3 (1 → 0). What is the mean holding time in state 0?', hint: r`$1/a$.`, num: 0.5, tol: 0.001, why: '1/2.' },
      { p: r`With $a=2$, $b=3$, what is $P_{00}(0.2)$?`, hint: 'Use the two-state formula.', num: 0.7472, tol: 0.001, why: r`$0.6+0.4e^{-1}$.` },
    ],
    qs: [
      nq('application', 'With a = 2 and b = 3, what is the limit of P₀₀(t)?', 0.6, 0.001, r`$b/(a+b)$.`, 'Two-state chain'),
      nq('application', 'A state has rates 2 to state 1 and 6 to state 2. What is the probability its next jump is to state 2?', 0.75, 0.001, '6/8.', 'Jump chain'),
      nq('application', 'For that state, what is the diagonal entry of the generator?', -8, 0, '−(2 + 6).', 'Generators'),
      mc('concept', 'Why must holding times of a continuous-time Markov chain be exponential?', [
        ['The Markov property needs the remaining wait not to depend on time already spent: memorylessness', 'Correct.'],
        ['Because rates are constant by definition of a Poisson process', 'The argument is about memorylessness.'],
        ['For convenience only', 'It is forced by the Markov property.'],
        ['They need not be', 'Other holding times break the Markov property.'],
      ], 'Only the exponential is memoryless.', 'Holding times'),
      mc('transfer', 'A server is idle or busy; jobs arrive at rate 4 and finish at rate 6. Which matrix describes it?', [
        ['Q with rows (−4, 4) and (6, −6)', 'Correct.'],
        ['Q with rows (4, −4) and (−6, 6)', 'Off-diagonal rates are non-negative.'],
        ['P with rows (0.4, 0.6) and (0.6, 0.4)', 'That is a discrete-time matrix.'],
        ['Q with rows (−4, 6) and (4, −6)', 'Rows must sum to 0.'],
      ], 'Rates go off the diagonal; diagonals make rows sum to 0.', 'Generators'),
      mc('interpretation', 'P₀₀(t) = 0.6 + 0.4e^(−5t). What does the 5 control?', [
        ['How fast the chain forgets its start', 'Correct: the gap decays like e^(−(a+b)t).'],
        ['The long-run probability of 0', 'That is 0.6.'],
        ['The number of jumps', 'It is a rate, not a count.'],
        ['The period', 'Continuous-time chains have no period.'],
      ], 'The exponent is the relaxation rate.', 'Transition functions'),
    ],
  },
  {
    id: 'sp-u3-3-2',
    title: 'Birth–Death Chains and Queues',
    core: r`A **birth–death chain** on $\{0,1,2,\dots\}$ jumps only to neighbours: up from $n$ at rate $\lambda_n$, down at rate $\mu_n$. Queues and population models are of this kind.

**Stationary distribution.** Balancing the flow across each edge, $\pi(n)\lambda_n=\pi(n+1)\mu_{n+1}$, gives
$$\pi(n)=\pi(0)\prod_{k=1}^n\frac{\lambda_{k-1}}{\mu_k}.$$

**The M/M/1 queue.** Customers arrive as a Poisson process with rate $\lambda$; one server works at exponential rate $\mu$. With **utilisation** $\rho=\lambda/\mu<1$:
- $\pi(n)=(1-\rho)\rho^n$, geometric; $\Pr(\text{empty})=1-\rho$ and $\Pr(N\ge k)=\rho^k$;
- mean number in the system $L=\frac\rho{1-\rho}$, and in the queue $L_q=\frac{\rho^2}{1-\rho}$;
- **Little’s law** $L=\lambda W$ gives the mean time in the system $W=\frac1{\mu-\lambda}$.

**Example.** $\lambda=3$, $\mu=4$ per hour: $\rho=0.75$, empty 25% of the time, $L=3$, $L_q=2.25$, $W=1$ hour, $\Pr(N\ge3)=0.42$.

**Heavy traffic.** As $\rho\to1$, $L$ blows up: at $\rho=0.9$, $L=9$; at $0.99$, $L=99$. A server busy 90% of the time already has long queues.

**Other models.** $M/M/\infty$ (a server for everyone): $\pi$ is Poisson with mean $\lambda/\mu$. Linear birth and death rates model populations.`,
    terms: [
      ['Birth–death chain', 'A chain that moves only between neighbouring states.'],
      ['M/M/1 queue', 'Poisson arrivals, exponential service, one server.'],
      ['Utilisation ρ', 'λ/μ, the fraction of time the server is busy.'],
      ['Little’s law', 'L = λW: mean number = arrival rate × mean time in system.'],
    ],
    math: [
      [r`\pi(n)=(1-\rho)\rho^n`, 'M/M/1 stationary distribution.'],
      [r`L=\frac\rho{1-\rho},\qquad W=\frac1{\mu-\lambda}`, 'Mean number and mean time in system.'],
    ],
    example: {
      title: 'A coffee stand',
      q: 'Customers arrive at 3 an hour and one barista serves at rate 4 an hour. How long does a customer spend at the stand on average?',
      a: r`$\rho=0.75$, $L=0.75/0.25=3$, and $W=L/\lambda=1$ hour, or $1/(4-3)$.`,
    },
    pitfall: ['“A server busy 90% of the time has room to spare.”', 'Queue length grows like ρ/(1 − ρ): at 90% the mean number in the system is already 9.'],
    extension: ['Network design', 'Routers, call centres and hospital wards are sized with queueing formulas like these, because delays rise sharply near full utilisation.'],
    checks: [
      { p: 'An M/M/1 queue has λ = 3 and μ = 4. What fraction of the time is it empty?', hint: r`$1-\rho$.`, num: 0.25, tol: 0.001, why: '1 − 0.75.' },
      { p: 'What is the mean number in the system?', hint: r`$\rho/(1-\rho)$.`, num: 3, tol: 0.001, why: '0.75/0.25.' },
    ],
    qs: [
      nq('application', 'For λ = 3, μ = 4, what is the mean time in the system, in hours?', 1, 0.001, r`$1/(\mu-\lambda)$.`, 'Little’s law'),
      nq('application', 'For λ = 3, μ = 4, what is the mean number waiting in the queue?', 2.25, 0.001, r`$\rho^2/(1-\rho)$.`, 'M/M/1'),
      nq('application', 'For λ = 3, μ = 4, what is Pr(N ≥ 3)?', 0.4219, 0.0005, r`$0.75^3$.`, 'M/M/1'),
      mc('concept', 'Why does the M/M/1 queue need ρ < 1?', [
        ['Otherwise customers arrive at least as fast as they are served and the queue grows without bound', 'Correct.'],
        ['Because probabilities must be below 1', 'ρ is a ratio of rates.'],
        ['To make the service exponential', 'Unrelated.'],
        ['It does not', 'With ρ ≥ 1 there is no stationary distribution.'],
      ], 'The geometric series converges only for ρ < 1.', 'Stability'),
      mc('transfer', 'A clinic sees 10 patients an hour with one doctor serving at 12 an hour. What does queueing theory warn?', [
        ['Mean number present is 5, and waits are long despite spare capacity', 'Correct: ρ = 5/6.'],
        ['There will be no queue', 'There will be one.'],
        ['The queue will grow forever', 'ρ < 1, so it is stable.'],
        ['Each patient waits exactly 5 minutes', 'Waits are random.'],
      ], 'L = ρ/(1 − ρ) = 5.', 'Heavy traffic'),
      mc('interpretation', 'Little’s law gives W = 1 hour for the coffee stand. What does it mean?', [
        ['A customer spends an hour there on average, queueing and being served', 'Correct.'],
        ['Every customer spends exactly an hour', 'Times vary.'],
        ['Service takes an hour', 'Service averages 15 minutes.'],
        ['The stand is empty for an hour', 'It is empty 25% of the time.'],
      ], 'L = λW links averages.', 'Little’s law'),
    ],
  },
  {
    id: 'sp-u3-3-3',
    title: 'Stationary Distributions in Continuous Time',
    core: r`A distribution $\pi$ is **stationary** for a continuous-time chain if
$$\pi Q=0,\qquad\sum_i\pi(i)=1;$$
then $\pi P(t)=\pi$ for every $t$. The equations say that, at every state, the total probability flow out equals the flow in.

**Limit theorem.** For a finite irreducible chain (no periodicity issue arises in continuous time), $P(t)(i,j)\to\pi(j)$ for every $i$, and the long-run fraction of time in $j$ is $\pi(j)$.

**Relation to the jump chain.** If $\tilde\pi$ is stationary for the jump chain, then $\pi(i)\propto\tilde\pi(i)/q_i$: states where the chain lingers get more weight.

**Detailed balance** $\pi(i)q(i,j)=\pi(j)q(j,i)$ again implies stationarity and holds for birth–death chains.

**Example: machine repair.** Two machines each fail at rate 1; one repairer fixes at rate 2. With $n$ broken machines, failures occur at rate $2-n$ and repairs at rate 2 (if $n>0$):
- $\pi(1)=\pi(0)\cdot\frac22=\pi(0)$, $\pi(2)=\pi(1)\cdot\frac12$;
- normalising, $\pi=(0.4,0.4,0.2)$, and on average $0.4+2(0.2)=0.8$ machines are broken.

**Other examples.**
- The two-state chain with $a=2$, $b=3$: $\pi=(0.6,0.4)$.
- A symmetric generator (equal rates both ways) has the uniform distribution as stationary.
- $M/M/\infty$ with $\lambda=3$, $\mu=1$: Poisson(3), so the system is empty with probability $e^{-3}\approx0.05$.`,
    terms: [
      ['Stationary distribution', 'π with πQ = 0.'],
      ['Global balance', 'Flow out of each state equals flow in.'],
      ['Detailed balance', 'π(i)q(i, j) = π(j)q(j, i) for every pair.'],
      ['Embedded jump chain', 'The sequence of states visited, ignoring holding times.'],
    ],
    math: [
      [r`\pi Q=0`, 'Stationary equations.'],
      [r`\pi(i)\propto\frac{\tilde\pi(i)}{q_i}`, 'From the jump chain to the continuous chain.'],
    ],
    example: {
      title: 'Machine repair',
      q: 'Two machines fail at rate 1 each; one repairer works at rate 2. In the long run, what fraction of time are both working?',
      a: r`Balance gives $\pi(0)=\pi(1)=2\pi(2)$, so $\pi(0)=1/2.5=0.4$.`,
    },
    pitfall: ['“The stationary distribution of the jump chain is the long-run time fraction.”', 'It counts visits, not time. Weight each state by its mean holding time 1/qᵢ.'],
    extension: ['Reliability engineering', 'Availability of systems with spares and repair crews is computed from stationary distributions of such chains.'],
    checks: [
      { p: 'In the machine-repair model, what is π(0)?', hint: 'π(0) = π(1) = 2π(2).', num: 0.4, tol: 0.001, why: '1/2.5.' },
      { p: 'What is the mean number of broken machines?', hint: r`$\sum n\pi(n)$.`, num: 0.8, tol: 0.001, why: '0.4 + 2 · 0.2.' },
    ],
    qs: [
      nq('application', 'Two states with rates a = 2 (0 → 1) and b = 3 (1 → 0). What is π(1)?', 0.4, 0.001, r`$a/(a+b)$.`, 'Two-state chain'),
      nq('application', r`What is $\pi(1)$ for $Q$ with rows $(-1,1,0)$, $(1,-2,1)$, $(0,1,-1)$?`, 0.3333, 0.001, 'Q is symmetric, so π is uniform.', 'Stationary distributions'),
      nq('application', 'An M/M/∞ system has λ = 3 and μ = 1. What is the probability it is empty?', 0.0498, 0.0005, r`Poisson(3): $e^{-3}$.`, 'M/M/∞'),
      mc('concept', 'What does the equation (πQ)(j) = 0 say?', [
        ['Probability flow into j equals flow out of j', 'Correct.'],
        ['The chain never enters j', 'It does.'],
        ['π(j) = 0', 'Not in general.'],
        ['Rows of Q sum to zero', 'That is a property of Q, not π.'],
      ], 'Σᵢ π(i)q(i, j) = π(j)q_j.', 'Global balance'),
      mc('transfer', 'A help desk has 3 agents and calls are lost when all are busy. How would you find the fraction of lost calls?', [
        ['Build the birth–death chain on 0–3 busy agents and read π(3)', 'Correct: this is the Erlang loss model.'],
        ['Divide arrival rate by service rate', 'That is the offered load only.'],
        ['Assume a uniform distribution', 'Rates differ by state.'],
        ['Simulate one call', 'One call says little.'],
      ], 'Lost calls arrive when the chain is in state 3.', 'Birth–death chains'),
      mc('interpretation', 'π(2) = 0.2 in the machine-repair model. What does it mean?', [
        ['Both machines are down 20% of the time in the long run', 'Correct.'],
        ['A machine fails with probability 0.2', 'π describes the system state.'],
        ['Repairs take 0.2 days', 'They take 0.5 days on average.'],
        ['Two repairs happen per day', 'A rate, not π.'],
      ], 'Stationary probabilities are long-run time fractions.', 'Stationary distributions'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'sp-u4-4-1',
    title: 'Martingales: Definition and Examples',
    core: r`A **martingale** with respect to the information $\mathcal F_n$ available at time $n$ is a process $M_n$ with $\mathbb E|M_n|<\infty$ and
$$\mathbb E[M_{n+1}\mid\mathcal F_n]=M_n.$$
It models a **fair game**: given everything so far, the expected next value is the current one. Taking expectations, $\mathbb EM_n=\mathbb EM_0$ for every $n$. If “$=$” is replaced by “$\ge$” it is a **submartingale**, by “$\le$” a **supermartingale**.

**Examples.** Let $S_n=X_1+\dots+X_n$ with independent steps $\pm1$.
- Fair steps: $S_n$ is a martingale, and so is $S_n^2-n$, since $\mathbb E[S_{n+1}^2\mid\mathcal F_n]=S_n^2+1$. So $\mathbb ES_{10}^2=10$ from $S_0=0$.
- Steps up with probability $p\ne\frac12$: $S_n$ is not a martingale, but $(q/p)^{S_n}$ is, and so is $S_n-n(p-q)$.
- **Products.** If $Y_k$ are independent with mean 1, $M_n=Y_1\cdots Y_n$ is a martingale. A price that rises 20% or falls 20% with equal probability each day keeps expected value 100 from 100.
- **Pólya’s urn.** Start with 2 red and 3 blue balls; draw one, return it with another of the same colour. The fraction of red is a martingale: its expectation stays 0.4, and every draw is red with probability 0.4.
- **Doob martingale.** For any integrable $Z$, $M_n=\mathbb E[Z\mid\mathcal F_n]$ is a martingale: predictions sharpen as information arrives.`,
    terms: [
      ['Martingale', 'A process with E[M_(n+1) | F_n] = M_n.'],
      ['Filtration', 'The growing information F₀ ⊆ F₁ ⊆ …'],
      ['Submartingale', 'E[M_(n+1) | F_n] ≥ M_n: a favourable game.'],
      ['Pólya urn', 'An urn reinforced by each draw; the colour fraction is a martingale.'],
      ['Doob martingale', 'Successive conditional expectations of one random variable.'],
    ],
    math: [
      [r`\mathbb E[M_{n+1}\mid\mathcal F_n]=M_n`, 'Martingale property.'],
      [r`S_n^2-n,\qquad(q/p)^{S_n}`, 'Martingales from random walks.'],
    ],
    example: {
      title: 'A fair walk squared',
      q: r`A fair $\pm1$ walk starts at 0. Find $\mathbb ES_{10}^2$ using a martingale.`,
      a: r`$S_n^2-n$ is a martingale starting at 0, so $\mathbb E[S_{10}^2-10]=0$ and $\mathbb ES_{10}^2=10$.`,
    },
    pitfall: ['“A martingale has independent increments.”', 'Increments need only have conditional mean 0. In Pólya’s urn they depend strongly on the past.'],
    extension: ['Fair prices', 'In finance, discounted prices are martingales under a risk-neutral measure; option pricing rests on that fact.'],
    checks: [
      { p: r`A fair walk starts at 5. What is $\mathbb ES_{10}$?`, hint: 'Martingales keep their mean.', num: 5, tol: 0, why: r`$\mathbb ES_n=S_0$.` },
      { p: r`A fair walk starts at 0. What is $\mathbb ES_{10}^2$?`, hint: r`$S_n^2-n$.`, num: 10, tol: 0, why: 'Its expectation stays 0.' },
    ],
    qs: [
      nq('application', 'Pólya’s urn starts with 2 red and 3 blue. What is the expected fraction of red after 10 draws?', 0.4, 0.001, 'The fraction is a martingale.', 'Pólya urn'),
      nq('application', 'A price starts at 100 and each day is multiplied by 1.2 or 0.8 with equal probability. What is its expected value after 5 days?', 100, 0, 'A product of mean-one factors is a martingale.', 'Product martingales'),
      nq('application', 'In that urn, what is the probability that the second draw is red?', 0.4, 0.001, '0.4 · 3/6 + 0.6 · 2/6 = 0.4.', 'Pólya urn'),
      mc('concept', 'Why is S_n² − n a martingale for a fair ±1 walk?', [
        ['E[S_(n+1)² | F_n] = S_n² + 1, which the −n term cancels', 'Correct.'],
        ['Because S_n² is always positive', 'Positivity is irrelevant.'],
        ['Because S_n is a martingale, so any function is', 'Only special functions are.'],
        ['It is not a martingale', 'It is.'],
      ], 'E[(S + X)²] = S² + 2S·0 + 1.', 'Martingales from walks'),
      mc('transfer', 'A forecaster updates the probability of rain tomorrow as new data arrive today. If the forecasts are coherent, what are they?', [
        ['A Doob martingale: conditional expectations of the rain indicator', 'Correct.'],
        ['Independent guesses', 'They share information.'],
        ['Always increasing', 'They can move either way.'],
        ['A Poisson process', 'Unrelated.'],
      ], 'E[1_rain | F_n] is a martingale.', 'Doob martingale'),
      mc('interpretation', 'A gambler’s fortune is a supermartingale. What does that say?', [
        ['The game is unfavourable: expected fortune does not increase', 'Correct.'],
        ['The gambler always loses', 'Single outcomes vary.'],
        ['The fortune is constant', 'It fluctuates.'],
        ['The game is fair', 'That is a martingale.'],
      ], 'E[M_(n+1) | F_n] ≤ M_n.', 'Supermartingales'),
    ],
  },
  {
    id: 'sp-u4-4-2',
    title: 'Stopping Times and Optional Stopping',
    core: r`A **stopping time** $T$ is a random time whose occurrence can be decided from the information so far: the event $\{T=n\}$ depends only on $X_1,\dots,X_n$. “The first time the walk hits 5” is a stopping time; “the last time it visits 0 before step 20” is not, because it looks ahead.

**Optional stopping theorem.** If $M$ is a martingale and $T$ a stopping time, then $\mathbb EM_T=\mathbb EM_0$, provided for example that $T$ is bounded, or $\mathbb ET<\infty$ and the increments are bounded, or $M_{n\wedge T}$ is bounded.

**Gambler’s ruin by martingales.** A fair walk from $i$ stops at 0 or $N$.
- $S_n$: $i=\mathbb ES_T=N\Pr(\text{hit }N)$, so $\Pr(\text{hit }N)=i/N$.
- $S_n^2-n$: $\mathbb ES_T^2=\mathbb ET+i^2$ gives $\mathbb ET=i(N-i)$: 24 from 4 with $N=10$.
- From 0 with stops at $-3$ and $7$: hit 7 with probability $0.3$, after 21 steps on average.

**Wald’s identity.** If $X_k$ are i.i.d. with mean $m$ and $T$ is a stopping time with $\mathbb ET<\infty$,
$$\mathbb E\Big[\sum_{k=1}^TX_k\Big]=m\,\mathbb ET.$$
- A walk with up-probability 0.6 has drift 0.2; started at 0, it first reaches $+10$ after $10/0.2=50$ steps on average.
- Rolling a die until the first 6 takes 6 rolls on average, and the rolls then total $6\times3.5=21$ on average.

**The conditions matter.** For the fair walk from 0 stopped at the first visit to $+1$, $S_T=1$ always, yet $\mathbb ES_0=0$: optional stopping fails because $\mathbb ET=\infty$ and the walk is unbounded below. The doubling strategy fails for the same reason.`,
    terms: [
      ['Stopping time', 'A random time T with {T = n} decided by the first n observations.'],
      ['Optional stopping theorem', 'E M_T = E M₀ under conditions such as bounded T.'],
      ['Wald’s identity', 'E[ΣᵀXₖ] = E[X] · E[T].'],
      ['Stopped process', 'M_(n∧T): the martingale frozen at time T.'],
    ],
    math: [
      [r`\mathbb EM_T=\mathbb EM_0`, 'Optional stopping.'],
      [r`\mathbb E\textstyle\sum_{k\le T}X_k=\mathbb EX\cdot\mathbb ET`, 'Wald’s identity.'],
    ],
    example: {
      title: 'How long does a fair game last?',
      q: 'A fair ±1 walk starts at 4 and stops at 0 or 10. Find the expected duration.',
      a: r`$S_n^2-n$ gives $\mathbb ES_T^2-\mathbb ET=16$. $\mathbb ES_T^2=100\cdot0.4=40$, so $\mathbb ET=24$.`,
    },
    pitfall: ['“Stopping when I am ahead guarantees a profit in a fair game.”', 'Optional stopping says you cannot beat a fair game with a stopping rule unless you allow unbounded losses or time.'],
    extension: ['Sequential testing', 'Clinical trials that monitor results and stop early use stopping-time theory to keep their error rates honest.'],
    checks: [
      { p: 'A fair walk starts at 4 and stops at 0 or 10. What is the expected number of steps?', hint: r`$i(N-i)$.`, num: 24, tol: 0, why: '4 · 6.' },
      { p: 'A walk steps up with probability 0.6. Starting at 0, how many steps on average until it first reaches 10?', hint: 'Wald: drift × E T = 10.', num: 50, tol: 0.001, why: '10/0.2.' },
    ],
    qs: [
      nq('application', 'You roll a die until the first 6. What is the expected total of all the rolls?', 21, 0.001, 'Wald: 6 · 3.5.', 'Wald’s identity'),
      nq('application', 'A fair walk from 0 stops at −3 or 7. What is the probability of reaching 7?', 0.3, 0.001, 'Shift by 3: 3/10.', 'Optional stopping'),
      nq('application', 'For that walk, what is the expected number of steps?', 21, 0, '3 · 7.', 'Optional stopping'),
      mc('concept', 'Why is “the last visit to 0 before step 20” not a stopping time?', [
        ['Deciding it at time n needs the future steps up to 20', 'Correct.'],
        ['Because it may be 0', 'Stopping times can be 0.'],
        ['Because it is bounded', 'Bounded times can be stopping times.'],
        ['It is a stopping time', 'It looks ahead.'],
      ], 'Stopping times cannot peek into the future.', 'Stopping times'),
      mc('transfer', 'A gambler doubles the stake after each loss in a fair game until the first win. Why does this not beat the game?', [
        ['It needs unbounded capital; with any limit, the expected gain is 0', 'Correct: optional stopping.'],
        ['Because the game is unfair', 'It is fair.'],
        ['Because wins are rare', 'Wins come quickly; losses are huge.'],
        ['It does beat the game', 'Not with bounded resources.'],
      ], 'The conditions of optional stopping fail.', 'Optional stopping'),
      mc('interpretation', 'Wald’s identity gives E T = 50 for reaching +10. What does it mean?', [
        ['Averaged over many runs, the walk takes 50 steps to first reach 10', 'Correct.'],
        ['It always takes 50 steps', 'T is random.'],
        ['It reaches 10 with probability 0.5', 'It surely reaches 10, since it drifts up.'],
        ['It stays below 10 for 50 steps', 'Only on average.'],
      ], 'Expectation summarises many runs.', 'Wald’s identity'),
    ],
  },
  {
    id: 'sp-u4-4-3',
    title: 'Martingale Inequalities and Convergence',
    core: r`Martingales are controlled by their endpoints.

**Doob’s maximal inequality.** For a non-negative submartingale $M$ and $a>0$,
$$\Pr\Big(\max_{k\le n}M_k\ge a\Big)\le\frac{\mathbb EM_n}a.$$
- A non-negative martingale starting at 1 exceeds 4 at any time with probability at most $\frac14$.
- Applied to $S_k^2$ for a fair walk (**Kolmogorov’s inequality**): $\Pr(\max_{k\le n}|S_k|\ge a)\le n/a^2$. With $n=100$, $a=20$: at most 0.25.

**Martingale convergence theorem.** A martingale with $\sup_n\mathbb E|M_n|<\infty$ converges almost surely to a finite limit $M_\infty$. In particular every non-negative martingale converges.

**Pólya’s urn.** The red fraction is a martingale with values in $[0,1]$, so it converges. Starting with $r$ red and $b$ blue, the limit has the **Beta(r, b)** distribution:
- from 1 red and 1 blue the limit is uniform, so $\Pr(M_\infty>0.75)=0.25$;
- from 2 red and 1 blue, $\Pr(M_\infty>\frac12)=1-\frac14=0.75$.
The limit is random: early luck is locked in.

**What can go wrong.** $M_n=\prod Y_k$ with $Y_k$ equal to 0 or 2 with equal probability is a non-negative martingale with mean 1, yet $M_n\to0$ almost surely. The limit exists but $\mathbb EM_\infty=0\neq1$: convergence of expectations needs **uniform integrability**.`,
    terms: [
      ['Doob’s inequality', 'Pr(max M_k ≥ a) ≤ E M_n / a for non-negative submartingales.'],
      ['Kolmogorov’s inequality', 'Pr(max |S_k| ≥ a) ≤ Var S_n / a².'],
      ['Martingale convergence', 'L¹-bounded martingales converge almost surely.'],
      ['Uniform integrability', 'The condition under which E M_n → E M_∞.'],
    ],
    math: [
      [r`\Pr\Big(\max_{k\le n}M_k\ge a\Big)\le\frac{\mathbb EM_n}a`, 'Doob’s maximal inequality.'],
      [r`\text{Pólya}(r,b):\ M_\infty\sim\text{Beta}(r,b)`, 'The urn’s limit.'],
    ],
    example: {
      title: 'Where does Pólya’s urn settle?',
      q: 'An urn starts with 1 red and 1 blue ball. What is the probability that the long-run red fraction exceeds 0.75?',
      a: 'The limit is Beta(1, 1), uniform on [0, 1], so the probability is 0.25.',
    },
    pitfall: ['“A convergent martingale keeps its mean in the limit.”', 'Not without uniform integrability: the doubling product has mean 1 for every n but converges to 0.'],
    extension: ['Learning and reinforcement', 'Urn models describe how early choices become entrenched, from market shares to neural learning rules.'],
    checks: [
      { p: 'Bound Pr(max over k ≤ 100 of |S_k| ≥ 20) for a fair ±1 walk.', hint: r`$n/a^2$.`, num: 0.25, tol: 0.001, why: '100/400.' },
      { p: 'A non-negative martingale starts at 1. Bound the probability it ever reaches 4.', hint: 'Doob.', num: 0.25, tol: 0.001, why: '1/4.' },
    ],
    qs: [
      nq('application', 'Pólya’s urn starts with 1 red and 1 blue. What is Pr(limit fraction > 0.75)?', 0.25, 0.001, 'Uniform limit.', 'Pólya urn'),
      nq('application', 'Bound Pr(max over k ≤ 50 of |S_k| ≥ 10) for a fair ±1 walk.', 0.5, 0.001, '50/100.', 'Kolmogorov’s inequality'),
      nq('application', 'Pólya’s urn starts with 2 red and 1 blue. What is Pr(limit fraction > 0.5)?', 0.75, 0.001, r`Beta(2, 1): $1-0.5^2$.`, 'Pólya urn'),
      mc('concept', 'Why must every non-negative martingale converge?', [
        ['E|M_n| = E M_n = E M₀ is bounded, so the convergence theorem applies', 'Correct.'],
        ['Because it is increasing', 'It need not be monotone.'],
        ['Because it is bounded', 'It need not be bounded above.'],
        ['It need not converge', 'It does, almost surely.'],
      ], 'Non-negativity gives an L¹ bound.', 'Martingale convergence'),
      mc('transfer', 'Two firms with equal products gain customers in proportion to their current shares. What does Pólya’s urn predict?', [
        ['Shares settle at a random limit determined by early luck', 'Correct.'],
        ['Shares settle at exactly 50–50', 'The limit is random.'],
        ['One firm surely wins everything', 'The limit is Beta, not 0 or 1.'],
        ['Shares oscillate forever', 'They converge.'],
      ], 'The red fraction converges to a Beta limit.', 'Pólya urn'),
      mc('interpretation', 'Doob’s inequality gives Pr(max ≥ 4) ≤ 0.25 for a martingale from 1. What does it guarantee?', [
        ['At most a quarter of runs ever reach 4', 'Correct.'],
        ['Exactly a quarter reach 4', 'It is an upper bound.'],
        ['The martingale stays below 4', 'Some runs exceed it.'],
        ['The mean is 0.25', 'The mean stays 1.'],
      ], 'Maximal inequalities bound the whole path.', 'Doob’s inequality'),
    ],
  },
];
