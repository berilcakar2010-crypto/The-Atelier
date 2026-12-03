import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Discrete Mathematics Unit 5: discrete probability. */
export const dmC: NoteSpec[] = [
  {
    id: 'dm-u5-5-1',
    title: 'Sample Spaces',
    core: r`A **sample space** $\Omega$ lists all outcomes of an experiment; an **event** is a subset. When the outcomes are **equally likely**,
$$P(A)=\frac{|A|}{|\Omega|},$$
so probability becomes counting. Three coin tosses have $2^3=8$ outcomes; two dice have 36, of which 6 give a sum of 7, so $P=\frac16$.

**Rules.** $P(\bar A)=1-P(A)$; $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (inclusion–exclusion). Events are **independent** if $P(A\cap B)=P(A)P(B)$.

**Complements** are often easier. The chance of at least one six in 4 rolls is $1-(5/6)^4\approx0.518$. The **birthday problem**: with 23 people and 365 equally likely birthdays, the chance that all differ is $\frac{365\cdot364\cdots343}{365^{23}}\approx0.493$, so a shared birthday has probability about $0.507$.

**Poker hands.** Of the $\binom{52}5$ hands, $13\cdot\binom43\cdot12\cdot\binom42=3744$ are full houses, a probability of about $0.00144$.`,
    terms: [
      ['Sample space', 'The set of all outcomes.'],
      ['Event', 'A set of outcomes.'],
      ['Equally likely outcomes', 'Each outcome has probability 1/|Ω|.'],
      ['Complement', 'The event that A does not happen.'],
      ['Independent events', 'P(A ∩ B) = P(A)P(B).'],
    ],
    math: [
      [r`P(A)=\frac{|A|}{|\Omega|}`, 'Equally likely outcomes.'],
      [r`P(\text{all birthdays differ})=\prod_{k=0}^{n-1}\frac{365-k}{365}`, 'Birthday problem.'],
    ],
    example: {
      title: 'At least one six',
      q: 'What is the chance of at least one six in 4 rolls of a die?',
      a: r`The complement is “no six in 4 rolls”, with probability $(5/6)^4\approx0.482$. So the answer is $1-0.482\approx0.518$, just better than even: the bet that made the Chevalier de Méré money.`,
    },
    pitfall: ['“With 23 people, a shared birthday is unlikely because 23 is much less than 365.”', 'What matters is the number of pairs, C(23, 2) = 253, each a chance of a match. The probability is about 0.507.'],
    extension: ['Hash collisions again', 'The birthday problem says collisions among n random hash values out of N become likely around n ≈ √N, which is why hash outputs need twice as many bits as a naive count suggests.'],
    checks: [
      { p: 'How many outcomes do 3 coin tosses have?', hint: '2 per toss.', num: 8, tol: 0, why: r`$2^3=8$.` },
      { p: 'What is the probability that two dice sum to 7?', hint: '6 of 36 outcomes.', num: 1 / 6, tol: 0.001, why: '(1, 6), (2, 5), …, (6, 1).' },
    ],
    qs: [
      nq('application', 'What is the probability of at least one six in 4 rolls of a die?', 0.5177469135802469, 0.001, r`$1-(5/6)^4$.`, 'Complements'),
      nq('application', 'With 23 people and 365 equally likely birthdays, what is the probability that two share a birthday?', 0.5072972343239854, 0.001, r`$1-\prod_{k=0}^{22}\frac{365-k}{365}$.`, 'Birthday problem'),
      nq('application', 'What is the probability that a 5-card hand is a full house?', 0.0014405762304921968, 0.00001, r`$3744/2598960$.`, 'Counting outcomes'),
      mc('concept', 'When is P(A) = |A|/|Ω| valid?', [
        ['When all outcomes in Ω are equally likely', 'Correct.'],
        ['Always', 'Not for a loaded die.'],
        ['When A is small', 'Size is irrelevant.'],
        ['When the events are independent', 'Independence is a different notion.'],
      ], 'Counting gives probability only for equally likely outcomes.', 'Sample spaces'),
      mc('transfer', 'A security analyst says a 64-bit hash gives collisions after about how many random inputs?', [
        ['About 2³², the square root of 2⁶⁴', 'Correct: the birthday bound.'],
        ['About 2⁶⁴', 'That is the number of values, not the collision point.'],
        ['About 64', 'Far too few.'],
        ['Never', 'Collisions are certain eventually.'],
      ], 'Collisions appear around the square root of the number of values.', 'Birthday problem'),
      mc('interpretation', 'Why is P(at least one six in 4 rolls) not 4 × 1/6?', [
        ['The events “six on roll i” overlap, so adding them counts some outcomes twice', 'Correct.'],
        ['Because the rolls are dependent', 'They are independent.'],
        ['Because 4/6 is too large', 'True, but not the reason.'],
        ['It is 4/6', 'It is about 0.518.'],
      ], 'Use the complement or inclusion–exclusion.', 'Complements'),
    ],
  },
  {
    id: 'dm-u5-5-2',
    title: 'Expectation',
    core: r`A **random variable** assigns a number to each outcome. Its **expectation** is the probability-weighted average
$$E[X]=\sum_xx\,P(X=x).$$
A fair die has $E=3.5$.

**Linearity.** $E[X+Y]=E[X]+E[Y]$ and $E[cX]=cE[X]$, **always**, with no independence needed. (By contrast $E[XY]=E[X]E[Y]$ needs independence, and $E[1/X]\ne1/E[X]$ in general.)

**Indicator variables.** For an event $A$, $\mathbf 1_A$ is 1 if $A$ happens and 0 otherwise, with $E[\mathbf 1_A]=P(A)$. Writing a count as a sum of indicators makes expectations easy:
- heads in 10 fair tosses: $10\cdot\frac12=5$;
- fixed points of a random permutation of $n$: $n\cdot\frac1n=1$, for every $n$.

**Waiting times.** The number of trials until the first success with probability $p$ has expectation $1/p$: 6 rolls to see a six. The **coupon collector** needs $n\big(1+\frac12+\dots+\frac1n\big)=nH_n$ draws on average to see all $n$ coupons: $14.7$ for $n=6$.`,
    terms: [
      ['Random variable', 'A number attached to each outcome.'],
      ['Expectation', 'The probability-weighted average E[X].'],
      ['Linearity of expectation', 'E[X + Y] = E[X] + E[Y], always.'],
      ['Indicator variable', '1 if an event happens, 0 if not.'],
      ['Harmonic number', 'Hₙ = 1 + 1/2 + ⋯ + 1/n.'],
    ],
    math: [
      [r`E[X]=\sum_xx\,P(X=x),\qquad E\Big[\sum_iX_i\Big]=\sum_iE[X_i]`, 'Expectation and linearity.'],
      [r`E[\text{draws to collect }n]=nH_n=n\sum_{k=1}^n\frac1k`, 'Coupon collector.'],
    ],
    example: {
      title: 'Hats returned at random',
      q: 'Ten people check hats and get them back at random. How many expect their own hat back?',
      a: r`Let $X_i$ indicate that person $i$ gets their hat: $E[X_i]=\frac1{10}$. By linearity $E[X]=10\cdot\frac1{10}=1$, though the $X_i$ are dependent.`,
    },
    pitfall: ['“Linearity of expectation needs independent variables.”', 'It never does. Independence is needed for E[XY] = E[X]E[Y] and for adding variances, not for adding expectations.'],
    extension: ['Expected running time', 'Randomised quicksort makes about 2n ln n comparisons on average: each pair of items is compared with a probability that indicators and linearity add up.'],
    checks: [
      { p: 'What is the expected value of one roll of a fair die?', hint: '(1 + ⋯ + 6)/6.', num: 3.5, tol: 0, why: '21/6 = 3.5.' },
      { p: 'What is the expected number of heads in 10 fair tosses?', hint: 'Indicators.', num: 5, tol: 0, why: r`$10\cdot\frac12$.` },
    ],
    qs: [
      nq('application', 'What is the expected number of fixed points of a random permutation of 10 objects?', 1, 0, r`$10\cdot\frac1{10}=1$.`, 'Indicators'),
      nq('application', 'On average, how many rolls of a die does it take to see all six faces?', 14.7, 0.01, r`$6H_6=6\cdot2.45=14.7$.`, 'Coupon collector'),
      nq('application', 'On average, how many rolls of a die does it take to see the first six?', 6, 0, r`$1/p=6$.`, 'Waiting times'),
      mc('concept', 'Which statement about expectation always holds?', [
        ['E[X + Y] = E[X] + E[Y]', 'Correct: linearity needs no independence.'],
        ['E[XY] = E[X]E[Y]', 'That needs independence.'],
        ['E[1/X] = 1/E[X]', 'False in general.'],
        ['E[X²] = E[X]²', 'They differ by the variance.'],
      ], 'Linearity is unconditional.', 'Linearity'),
      mc('transfer', 'A cereal brand hides one of 10 toys in each box at random. About how many boxes does a collector expect to buy to get all 10?', [
        ['About 29, which is 10 H₁₀', 'Correct.'],
        ['10', 'The last toys take long to find.'],
        ['100', 'Too many.'],
        ['55', 'That is 1 + ⋯ + 10.'],
      ], 'The coupon collector needs n Hₙ draws.', 'Coupon collector'),
      mc('interpretation', 'Why is the expected number of fixed points of a random permutation 1 for every n?', [
        ['Each of the n positions is fixed with probability 1/n, and expectations add', 'Correct.'],
        ['Because exactly one point is always fixed', 'Derangements have none.'],
        ['Because the fixed points are independent', 'They are not.'],
        ['It is only true for large n', 'It is exact for every n.'],
      ], 'Indicators and linearity give exact answers.', 'Indicators'),
    ],
  },
  {
    id: 'dm-u5-5-3',
    title: 'The Probabilistic Method',
    core: r`The **probabilistic method** proves that an object with some property exists by choosing an object at random and showing the property has positive probability. Two forms:
- if $P(\text{bad})<1$, some object is good;
- a random variable takes a value at least its expectation, so if $E[X]\ge k$, some outcome has $X\ge k$.

**Ramsey numbers.** Colour the edges of $K_n$ red or blue at random. A given set of $k$ vertices is monochromatic with probability $2^{1-\binom k2}$, so the expected number of monochromatic $K_k$ is $\binom nk2^{1-\binom k2}$. If this is less than 1, some colouring has none, so $R(k,k)>n$. For $k=4$: $\binom64\cdot2^{-5}<1$ but $\binom74\cdot2^{-5}>1$, giving $R(4,4)>6$ (the true value is 18). Erdős used this to show $R(k,k)>2^{k/2}$.

**Large cuts.** Put each vertex on a random side; each edge crosses with probability $\frac12$, so the expected cut has $|E|/2$ edges and some cut has at least that many.

**Satisfiability.** A random assignment satisfies a 3-variable clause with probability $\frac78$, so any set of $m$ such clauses has an assignment satisfying at least $\frac78m$ of them.`,
    terms: [
      ['Probabilistic method', 'Proving existence by showing a random object works with positive probability.'],
      ['Ramsey number', 'R(k, k): the least n such that every 2-colouring of Kₙ has a monochromatic Kₖ.'],
      ['Cut', 'The edges between the two sides of a split of the vertices.'],
      ['First-moment method', 'Using E[X] < 1 to show X = 0 is possible.'],
    ],
    math: [
      [r`E[\#\text{monochromatic }K_k]=\binom nk2^{1-\binom k2}`, 'Random colourings of Kₙ.'],
      [r`E[X]\ge k\ \Rightarrow\ P(X\ge k)>0`, 'Some outcome is at least the average.'],
    ],
    example: {
      title: 'Monochromatic triangles',
      q: r`Colour the 15 edges of $K_6$ red or blue at random. What is the expected number of monochromatic triangles?`,
      a: r`Each of the $\binom63=20$ triangles is monochromatic with probability $2\cdot2^{-3}=\frac14$, so the expectation is 5. (Every colouring of $K_6$ in fact has at least 2.)`,
    },
    pitfall: ['“The probabilistic method gives a probabilistic answer.”', 'Its conclusions are certain: if a random object works with positive probability, a working object exists. What it does not give is a way to find it.'],
    extension: ['Error-correcting codes', 'Shannon proved that good codes exist by showing that a randomly chosen code works well on average; explicit codes coming close to his limit took decades more.'],
    checks: [
      { p: r`What is the expected number of monochromatic triangles in a random 2-colouring of $K_6$?`, hint: '20 triangles, each with probability 1/4.', num: 5, tol: 0, why: r`$20/4=5$.` },
      { p: 'A graph has 12 edges. Put each vertex on a random side. What is the expected number of edges across?', hint: 'Each crosses with probability 1/2.', num: 6, tol: 0, why: r`$12/2=6$.` },
    ],
    qs: [
      nq('application', r`What is the largest $n$ with $\binom n4\,2^{1-6}<1$, which gives $R(4,4)>n$?`, 6, 0, r`$\binom64=15<32$ but $\binom74=35>32$.`, 'Ramsey bounds'),
      nq('application', 'Eight clauses each have 3 different variables. What is the expected number satisfied by a random assignment?', 7, 0, r`$8\cdot\frac78=7$.`, 'Satisfiability'),
      nq('application', r`What is the expected number of monochromatic $K_4$ in a random 2-colouring of $K_{10}$?`, 6.5625, 0, r`$\binom{10}4\cdot2^{-5}=210/32$.`, 'Random colourings'),
      mc('concept', 'If a random 2-colouring of Kₙ has fewer than 1 monochromatic Kₖ on average, what follows?', [
        ['Some colouring has none, so R(k, k) > n', 'Correct.'],
        ['Every colouring has none', 'Only some.'],
        ['A random colouring has none with probability 1', 'Only with positive probability.'],
        ['Nothing', 'The expectation bound gives existence.'],
      ], 'E[X] < 1 forces P(X = 0) > 0.', 'First-moment method'),
      mc('transfer', 'A scheduler wants to split tasks between two machines so that many conflicting pairs are separated. What does a random split guarantee?', [
        ['A split separating at least half the conflicting pairs exists', 'Correct: the expected cut is |E|/2.'],
        ['A split separating all pairs', 'Not always possible.'],
        ['That a random split is optimal', 'It is only good on average.'],
        ['Nothing', 'It guarantees half.'],
      ], 'Large cuts exist by averaging.', 'Large cuts'),
      mc('interpretation', 'What does the probabilistic method not give you?', [
        ['An explicit construction of the object', 'Correct.'],
        ['A proof that the object exists', 'That is exactly what it gives.'],
        ['A certain conclusion', 'Its conclusion is certain.'],
        ['A use for expectations', 'It relies on them.'],
      ], 'Existence without construction, like the pigeonhole principle.', 'Existence'),
    ],
  },
];
