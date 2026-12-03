import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Probability Theory Units 1–2: probability spaces and conditional probability. */
export const ptA: NoteSpec[] = [
  /* ---------------- Unit 1: Probability Spaces ---------------- */
  {
    id: 'pt-u1-1-1',
    title: 'Sample Spaces and Events',
    core: r`A **random experiment** is any process whose result is not known in advance: tossing a coin, measuring a lifetime, counting the emails that arrive in an hour. Its **sample space** $\Omega$ is the set of all possible outcomes. An **event** is a subset of $\Omega$: a statement about the outcome that is either true or false once the experiment is done.

Writing $\Omega$ down carefully is the first and most important step. For two tosses of a coin, $\Omega=\{HH,HT,TH,TT\}$; the event “exactly one head” is $\{HT,TH\}$. For the lifetime of a bulb, $\Omega=[0,\infty)$, and “lasts more than 1000 hours” is the interval $(1000,\infty)$.

Events combine with the operations of set theory:

- $A\cup B$ (“$A$ or $B$”) happens if at least one of them happens;
- $A\cap B$ (“$A$ and $B$”) happens if both happen;
- $A^c$ (“not $A$”) happens if $A$ does not.

Two events are **disjoint** (mutually exclusive) if $A\cap B=\varnothing$: they cannot happen together. **De Morgan’s laws**, $(A\cup B)^c=A^c\cap B^c$ and $(A\cap B)^c=A^c\cup B^c$, turn “not (A or B)” into “not A and not B”. A finite sample space with $n$ outcomes has $2^n$ events, because each outcome is either in or out.`,
    terms: [
      ['Sample space', r`The set $\Omega$ of all possible outcomes of an experiment.`],
      ['Event', r`A subset of the sample space. It “occurs” when the outcome lies in it.`],
      ['Disjoint events', r`Events with no outcome in common: $A\cap B=\varnothing$.`],
      ['Complement', r`$A^c=\Omega\setminus A$, the outcomes not in $A$.`],
    ],
    math: [[r`(A\cup B)^c=A^c\cap B^c,\qquad (A\cap B)^c=A^c\cup B^c`, 'De Morgan’s laws.']],
    example: {
      title: 'Three tosses',
      q: r`Toss a coin three times. Write the event “at least two heads”.`,
      a: r`$\Omega$ has $2^3=8$ outcomes. At least two heads: $\{HHT,HTH,THH,HHH\}$, four outcomes. Its complement, “at most one head”, is $\{TTT,TTH,THT,HTT\}$.`,
    },
    pitfall: ['“At least one head” and “exactly one head” describe the same event.', r`“At least one” also includes two and three heads. For three tosses, “at least one head” has 7 outcomes (all but $TTT$), “exactly one” has 3.`],
    extension: ['Why not every subset?', r`For uncountable sample spaces such as $[0,1]$, it is impossible to assign a probability to every subset consistently with length. Measure theory restricts events to a **σ-algebra** of “measurable” sets; in this course every set you can describe will be measurable.`],
    checks: [
      { p: r`Toss a coin twice. How many outcomes are in the sample space?`, hint: 'List them: HH, HT, …', num: 4, tol: 0, why: r`$\Omega=\{HH,HT,TH,TT\}$.` },
      { p: r`Roll one die. How many outcomes are in the complement of “the roll is even”?`, hint: 'Odd rolls.', num: 3, tol: 0, why: r`$\{1,3,5\}$.` },
    ],
    qs: [
      nq('application', r`Two distinguishable dice are rolled. How many outcomes does the sample space have?`, 36, 0, r`$6\times6=36$ ordered pairs.`, 'Sample spaces'),
      nq('application', r`Toss a coin three times. How many outcomes are in the event “at least one head”?`, 7, 0, r`All $8$ outcomes except $TTT$.`, 'Complements'),
      nq('application', r`A sample space has 4 outcomes. How many different events (subsets, including $\varnothing$ and $\Omega$) are there?`, 16, 0, r`Each outcome is in or out: $2^4=16$.`, 'Events as subsets'),
      mc('concept', r`Which statement is De Morgan’s law?`, [
        [r`$(A\cup B)^c=A^c\cap B^c$`, 'Correct: “not (A or B)” means “neither A nor B”.'],
        [r`$(A\cup B)^c=A^c\cup B^c$`, 'That would include outcomes in exactly one of A, B.'],
        [r`$A\cap B=A\cup B$`, 'Only if A = B.'],
        [r`$(A^c)^c=\varnothing$`, r`The complement of the complement is $A$ itself.`],
      ], 'Complementing swaps unions and intersections.', 'De Morgan’s laws', 1),
      mc('transfer', 'A factory tests each chip and records “pass” or “fail” for 10 chips in a row. What is a sensible sample space?', [
        ['All sequences of 10 symbols, each pass or fail (2¹⁰ outcomes)', 'Correct: it keeps which chip failed, so any question about the batch can be answered.'],
        ['The numbers 0 to 10 only', 'That records the count of failures but loses which chips failed; fine for some questions, not all.'],
        ['{pass, fail}', 'That describes one chip, not ten.'],
        ['The interval [0, 10]', 'Outcomes are discrete records, not a continuum.'],
      ], 'Choose a sample space detailed enough for every question you will ask.', 'Modelling experiments'),
      mc('interpretation', 'Events A (“it rains”) and B (“the match is cancelled”) satisfy A ∩ B = ∅ in a model. What does the model claim?', [
        ['That rain and cancellation never happen together', 'Correct: disjoint events cannot both occur.'],
        ['That rain causes cancellation', 'Disjointness says the opposite: they never co-occur.'],
        ['That the two events are independent', 'Disjoint events with positive probability are never independent.'],
        ['Nothing: ∅ is just notation', 'It is a precise claim about which outcomes are possible.'],
      ], 'Disjoint means mutually exclusive.', 'Disjoint events'),
    ],
  },
  {
    id: 'pt-u1-1-2',
    title: 'The Axioms of Probability',
    core: r`A **probability** assigns to each event $A$ a number $P(A)$ obeying three axioms (Kolmogorov, 1933):

1. $P(A)\ge 0$ for every event;
2. $P(\Omega)=1$;
3. for disjoint events $A_1,A_2,\dots$, $P(A_1\cup A_2\cup\dots)=P(A_1)+P(A_2)+\dots$

Everything else follows. Since $A$ and $A^c$ are disjoint and together make $\Omega$, $P(A^c)=1-P(A)$; in particular $P(\varnothing)=0$. If $A\subseteq B$ then $P(A)\le P(B)$. For two events that may overlap, the overlap would be counted twice, so

$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

This is the simplest case of **inclusion–exclusion**. For three events, add the singles, subtract the pairs and add back the triple.

The axioms say how probabilities must fit together, not what they mean. A probability can be read as a long-run frequency (the share of heads in many tosses) or as a degree of belief; both readings obey the same rules. Probabilities that break the rules lead to sure losses: someone could bet against you and win whatever happens.`,
    terms: [
      ['Axioms of probability', 'Non-negativity, total probability one, and additivity over disjoint events.'],
      ['Complement rule', r`$P(A^c)=1-P(A)$.`],
      ['Inclusion–exclusion', r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$, and its extensions to more events.`],
      ['Monotonicity', r`If $A\subseteq B$ then $P(A)\le P(B)$.`],
    ],
    math: [
      [r`P(A\cup B)=P(A)+P(B)-P(A\cap B)`, 'Two events.'],
      [r`P(A\cup B\cup C)=\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)`, 'Three events.'],
    ],
    example: {
      title: 'Languages',
      q: r`In a class, 60% study French, 50% study German and 30% study both. What share studies at least one?`,
      a: r`$P(F\cup G)=0.6+0.5-0.3=0.8$, so 80%. The 30% who study both were counted in both 60% and 50%, so they are subtracted once.`,
    },
    pitfall: [r`$P(A\cup B)=P(A)+P(B)$ always.`, r`Only for disjoint events. With overlap the sum can even exceed 1, which no probability can.`],
    extension: ['Bonferroni’s bound', r`Dropping the subtracted terms gives $P(A_1\cup\dots\cup A_n)\le\sum P(A_i)$. It is the basis of the Bonferroni correction for multiple statistical tests: if each of 20 tests has a 0.25% false-alarm chance, the chance of at least one false alarm is at most 5%.`],
    checks: [
      { p: r`If $P(A)=0.3$, what is $P(A^c)$?`, hint: 'Complement rule.', num: 0.7, tol: 1e-9, why: r`$1-0.3=0.7$.` },
      { p: r`$P(A)=0.5$, $P(B)=0.4$, $P(A\cap B)=0.2$. Find $P(A\cup B)$.`, hint: 'Add, then subtract the overlap.', num: 0.7, tol: 1e-9, why: r`$0.5+0.4-0.2=0.7$.` },
    ],
    qs: [
      nq('application', r`$P(A)=0.6$, $P(B)=0.5$, $P(A\cap B)=0.3$. Find $P(A\cup B)$.`, 0.8, 1e-9, r`$0.6+0.5-0.3=0.8$.`, 'Inclusion–exclusion'),
      nq('application', r`Events $A,B,C$ each have probability $0.3$, each pair overlaps with probability $0.1$, and all three with $0.05$. Find $P(A\cup B\cup C)$.`, 0.65, 1e-9, r`$0.9-0.3+0.05=0.65$.`, 'Inclusion–exclusion for three events'),
      nq('application', r`$P(A)=0.7$ and $P(B)=0.6$. What is the smallest possible value of $P(A\cap B)$?`, 0.3, 1e-9, r`$P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge 1.3-1=0.3$.`, 'Bounds from the axioms'),
      mc('concept', 'Which of these follows from the axioms?', [
        [r`If $A\subseteq B$ then $P(A)\le P(B)$`, r`Correct: $B$ is $A$ plus the disjoint set $B\setminus A$, which has non-negative probability.`],
        [r`$P(A\cap B)=P(A)P(B)$`, 'That is independence, an extra assumption.'],
        [r`$P(A)>0$ for every event`, r`$P(\varnothing)=0$, and other events can have probability 0 too.`],
        [r`$P(A\cup B)=P(A)+P(B)$`, 'Only for disjoint events.'],
      ], 'Monotonicity follows from additivity and non-negativity.', 'Consequences of the axioms', 1),
      mc('transfer', 'A forecaster says: rain 70%, snow 40%, rain or snow 90%. What do the axioms imply?', [
        ['Rain and snow together must have probability 0.2', 'Correct: 0.7 + 0.4 − 0.9 = 0.2.'],
        ['The forecast is impossible, since 70% + 40% > 100%', 'The events overlap, so the sum may exceed 1.'],
        ['Rain and snow are disjoint', 'Then the union would be 1.1, which is impossible.'],
        ['Nothing can be said about both together', 'Inclusion–exclusion pins it down.'],
      ], 'Three of the four numbers fix the fourth.', 'Coherent probabilities'),
      mc('interpretation', 'Someone assigns P(A) = 0.6 and P(Aᶜ) = 0.6. Why is this a problem in practice?', [
        ['A bookmaker could sell them bets on both A and Aᶜ and win whatever happens', 'Correct: incoherent probabilities allow a sure loss (a Dutch book).'],
        ['It is fine if A is unlikely', 'The two must sum to 1 whatever A is.'],
        ['Probabilities are subjective, so any numbers are allowed', 'Degrees of belief must still obey the axioms.'],
        ['Only frequencies need to sum to 1', 'Both readings obey the same rules.'],
      ], 'P(A) + P(Aᶜ) must equal 1.', 'Meaning of the axioms'),
    ],
  },
  {
    id: 'pt-u1-1-3',
    title: 'Counting and Equally Likely Outcomes',
    core: r`When all $|\Omega|$ outcomes are **equally likely**, $P(A)=|A|/|\Omega|$, and probability becomes counting. Three tools do most of the work.

- **Multiplication rule**: a task done in $k$ stages with $n_1,n_2,\dots,n_k$ choices at each stage can be done in $n_1n_2\cdots n_k$ ways.
- **Permutations**: the number of orderings of $n$ distinct objects is $n!$; the number of ordered selections of $k$ of them is $n!/(n-k)!$.
- **Combinations**: the number of unordered selections of $k$ from $n$ is $\binom{n}{k}=\dfrac{n!}{k!\,(n-k)!}$.

The key question is always: **does order matter?** Dealing a poker hand ignores order, so there are $\binom{52}{5}=2\,598\,960$ hands. Awarding gold, silver and bronze among 8 runners does not, so there are $8\cdot7\cdot6=336$ podiums.

Counting the complement is often easier. In the **birthday problem**, the chance that $n$ people (365 equally likely birthdays, no leap years) all have different birthdays is $\frac{365}{365}\cdot\frac{364}{365}\cdots\frac{365-n+1}{365}$; with 23 people it drops below one half, so a shared birthday has probability about $0.507$.`,
    terms: [
      ['Equally likely outcomes', r`A model in which every outcome has probability $1/|\Omega|$.`],
      ['Permutation', 'An ordered arrangement of objects.'],
      ['Combination', r`An unordered selection; there are $\binom nk$ ways to choose $k$ of $n$.`],
      ['Multiplication rule', 'The number of ways to do successive stages is the product of the choices at each stage.'],
    ],
    math: [[r`\binom{n}{k}=\frac{n!}{k!\,(n-k)!},\qquad P(\text{no shared birthday})=\prod_{i=0}^{n-1}\frac{365-i}{365}`, 'Combinations and the birthday problem.']],
    example: {
      title: 'A committee',
      q: r`A committee of 3 is chosen at random from 5 women and 4 men. What is the probability it has exactly 2 women?`,
      a: r`$|\Omega|=\binom93=84$. Favourable: $\binom52\binom41=10\cdot4=40$. So $P=40/84\approx0.476$.`,
    },
    pitfall: ['Two dice: the sums 2 to 12 are 11 equally likely outcomes.', r`The 36 ordered pairs are equally likely; the sums are not. A sum of 7 arises 6 ways, a sum of 2 only one way.`],
    extension: ['Stirling’s formula', r`For large $n$, $n!\approx\sqrt{2\pi n}\,(n/e)^n$. It shows that $\binom{2n}{n}\approx 4^n/\sqrt{\pi n}$, which reappears in random walks (Unit 8).`],
    checks: [
      { p: r`In how many orders can 5 different books stand on a shelf?`, hint: r`$5!$`, num: 120, tol: 0, why: r`$5\cdot4\cdot3\cdot2\cdot1=120$.` },
      { p: r`How many ways can you choose 2 toppings from 6?`, hint: r`$\binom62$`, num: 15, tol: 0, why: r`$6\cdot5/2=15$.` },
    ],
    qs: [
      nq('application', r`Two fair dice are rolled. What is the probability that the sum is 7? (Give a decimal.)`, 0.1667, 0.0005, r`6 of 36 ordered pairs: $1/6\approx0.1667$.`, 'Equally likely outcomes'),
      nq('application', r`How many different 5-card hands can be dealt from a 52-card deck?`, 2598960, 0, r`$\binom{52}{5}=2\,598\,960$.`, 'Combinations'),
      nq('application', r`With 23 people and 365 equally likely birthdays, what is the probability that at least two share a birthday? (4 decimal places)`, 0.5073, 0.0005, r`$1-\prod_{i=0}^{22}(365-i)/365\approx0.5073$.`, 'Birthday problem'),
      mc('concept', 'Choosing a president, a secretary and a treasurer from 10 club members: which count applies?', [
        [r`$10\cdot9\cdot8=720$, because the roles make order matter`, 'Correct: an ordered selection.'],
        [r`$\binom{10}{3}=120$`, 'That counts unordered groups of three, ignoring who holds which role.'],
        [r`$10^3$`, 'That allows one person to hold several roles.'],
        [r`$3!$`, 'That only orders the three chosen people.'],
      ], 'Distinct roles mean order matters.', 'Permutations versus combinations', 1),
      mc('transfer', 'A password has 4 digits (0–9, repeats allowed). An attacker tries codes at random without repeating a guess. Why is “1 in 10,000” the chance the first guess is right?', [
        ['There are 10⁴ equally likely codes and one is correct', 'Correct: multiplication rule, then equally likely outcomes.'],
        ['There are 10·9·8·7 codes', 'Repeats are allowed, so it is 10⁴.'],
        ['There are C(10, 4) codes', 'Order matters in a code.'],
        ['Because 4 digits give 4 chances', 'Each guess is one code out of 10⁴.'],
      ], 'Count the sample space with the multiplication rule.', 'Counting in practice'),
      mc('interpretation', 'With 23 people a shared birthday is more likely than not. Why does this surprise people?', [
        ['They think of matches with their own birthday, but there are 253 pairs that could match', 'Correct: C(23, 2) = 253 pairs.'],
        ['Because birthdays are not really uniform', 'Non-uniform birthdays make matches even more likely.'],
        ['Because the calculation ignores leap years', 'That changes the answer very little.'],
        ['Because 23 is close to 365/2', 'It is not; the pairs drive the result.'],
      ], 'Count pairs, not people.', 'Birthday problem'),
    ],
  },
  /* ---------------- Unit 2: Conditional Probability ---------------- */
  {
    id: 'pt-u2-2-1',
    title: 'Conditional Probability',
    core: r`Learning that $B$ happened shrinks the sample space to $B$. The **conditional probability** of $A$ given $B$ (with $P(B)>0$) is

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$

It is the share of $B$’s probability that also lies in $A$. With equally likely outcomes, it is simply $|A\cap B|/|B|$. For a fair die, $P(6\mid\text{even})=1/3$: of the three even faces, one is a 6.

Rearranged, the definition gives the **multiplication rule** $P(A\cap B)=P(B)\,P(A\mid B)$, which chains: $P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)$. Drawing two cards without replacement, $P(\text{both aces})=\frac4{52}\cdot\frac3{51}$.

For fixed $B$, $P(\cdot\mid B)$ is itself a probability: it obeys all three axioms. So every rule from Unit 1 holds conditionally, for example $P(A^c\mid B)=1-P(A\mid B)$.

Order matters: $P(A\mid B)$ and $P(B\mid A)$ are different numbers. The probability that a person who speaks Basque lives in Spain is high; the probability that a person living in Spain speaks Basque is low.`,
    terms: [
      ['Conditional probability', r`$P(A\mid B)=P(A\cap B)/P(B)$, the probability of $A$ once $B$ is known to have happened.`],
      ['Multiplication rule', r`$P(A\cap B)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A)$.`],
      ['Sampling without replacement', 'Drawing items so that each drawn item is removed, which changes the probabilities of later draws.'],
      ['Conditioning event', r`The event $B$ that is taken as known.`],
    ],
    math: [[r`P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B)`, 'Definition and chain rule.']],
    example: {
      title: 'Two children',
      q: r`A family has two children, each equally likely a boy or a girl, independently. Given that at least one is a girl, what is the probability both are girls?`,
      a: r`$\Omega=\{BB,BG,GB,GG\}$. “At least one girl” is $\{BG,GB,GG\}$, three outcomes; only $GG$ has two girls. So $P=1/3$, not $1/2$.`,
    },
    pitfall: [r`$P(A\mid B)=P(B\mid A)$.`, r`They share the numerator $P(A\cap B)$ but divide by different things. Confusing them is the **prosecutor’s fallacy**.`],
    extension: ['Conditioning on probability zero', r`For continuous variables we often condition on events like $X=2$ that have probability 0. The ratio definition fails, and conditional densities (Unit 5) take its place.`],
    checks: [
      { p: r`A fair die shows an even number. What is the probability it is a 6? (decimal)`, hint: 'Three even faces.', num: 0.3333, tol: 0.0005, why: r`$1/3$.` },
      { p: r`$P(A\cap B)=0.12$ and $P(B)=0.4$. Find $P(A\mid B)$.`, hint: 'Divide.', num: 0.3, tol: 1e-9, why: r`$0.12/0.4=0.3$.` },
    ],
    qs: [
      nq('application', r`Two cards are drawn without replacement from a 52-card deck. What is the probability both are aces? (4 significant figures)`, 0.004525, 0.000001, r`$\frac4{52}\cdot\frac3{51}=\frac{1}{221}\approx0.004525$.`, 'Multiplication rule'),
      nq('application', r`Two fair dice are rolled. Given that the first shows 3, what is the probability the sum is 8? (decimal)`, 0.1667, 0.0005, r`The second die must show 5: $1/6$.`, 'Conditional probability'),
      nq('application', r`Two children, each independently a boy or a girl with probability 1/2. Given at least one girl, what is the probability both are girls? (decimal)`, 0.3333, 0.0005, r`$\frac{1/4}{3/4}=1/3$.`, 'Conditioning on “at least one”'),
      mc('concept', r`For a fixed event $B$ with $P(B)>0$, the function $A\mapsto P(A\mid B)$ is…`, [
        ['a probability: it satisfies all three axioms', r`Correct: it is non-negative, gives $\Omega$ probability 1 and is additive.`],
        ['not a probability, because it can exceed 1', r`$P(A\cap B)\le P(B)$, so it never exceeds 1.`],
        ['equal to P(A) always', 'Only when A and B are independent.'],
        ['undefined unless A ⊆ B', 'It is defined for every A.'],
      ], 'Conditional probability is a probability in its own right.', 'Conditional probability', 1),
      mc('transfer', 'Of drivers in a city, 2% are drunk. Of drivers in fatal crashes, 30% are drunk. Which conditional probability is the 30%?', [
        ['P(drunk | fatal crash)', 'Correct: among crashes, the share with a drunk driver.'],
        ['P(fatal crash | drunk)', 'That is the risk a drunk driver faces, a different and much smaller number.'],
        ['P(drunk and fatal crash)', 'That is a joint probability, smaller still.'],
        ['P(drunk)', 'That is the 2%.'],
      ], 'Read “of X, y% are Y” as P(Y | X).', 'Reading conditional statements'),
      mc('interpretation', 'A lawyer says: “If the defendant were innocent, there is only a 1 in a million chance of this DNA match. So he is guilty with probability 999,999 in a million.” What is wrong?', [
        ['It swaps P(match | innocent) for P(innocent | match)', 'Correct: the prosecutor’s fallacy. The second depends on how many other people could match.'],
        ['Nothing: the numbers are complements', 'They are conditional on different events.'],
        ['DNA evidence is always certain', 'Matches carry error and coincidence rates.'],
        ['The probability should be 1 in 2', 'No such conclusion follows.'],
      ], 'P(A | B) ≠ P(B | A).', 'Prosecutor’s fallacy'),
    ],
  },
  {
    id: 'pt-u2-2-2',
    title: 'Independence',
    core: r`Events $A$ and $B$ are **independent** if knowing one does not change the probability of the other: $P(A\mid B)=P(A)$. Equivalently, and without needing $P(B)>0$,

$$P(A\cap B)=P(A)\,P(B).$$

Several events are **mutually independent** if the product rule holds for every subcollection: $P(A\cap B\cap C)=P(A)P(B)P(C)$ and every pair too. Pairwise independence is not enough.

Independence is usually a **modelling assumption** justified by physical separation: separate tosses of a coin, components that fail for unrelated reasons. It makes calculations easy. The chance of no six in four rolls of a die is $(5/6)^4\approx0.482$, so at least one six has probability about $0.518$.

Independence and disjointness are opposites. If $A$ and $B$ are disjoint and both have positive probability, then $P(A\cap B)=0\ne P(A)P(B)$: knowing that $A$ happened tells you for certain that $B$ did not.

Reliability engineers use the product rule constantly. Components in **series** all have to work: $P=p_1p_2\cdots p_n$. Components in **parallel** fail only if all fail: $P=1-(1-p_1)\cdots(1-p_n)$.`,
    terms: [
      ['Independent events', r`$P(A\cap B)=P(A)P(B)$.`],
      ['Mutual independence', 'The product rule holds for every subcollection of the events.'],
      ['Series system', 'Works only if every component works.'],
      ['Parallel system', 'Works if at least one component works.'],
    ],
    math: [[r`P(\text{series})=\prod p_i,\qquad P(\text{parallel})=1-\prod(1-p_i)`, 'Reliability of independent components.']],
    example: {
      title: 'De Méré’s bet',
      q: r`Is it a good bet that at least one six appears in four rolls of a die?`,
      a: r`$P(\text{no six})=(5/6)^4\approx0.4823$, so $P(\text{at least one six})\approx0.5177$: slightly better than even. This was one of the questions that led Pascal and Fermat to found probability theory in 1654.`,
    },
    pitfall: ['Disjoint events are independent, since they have nothing to do with each other.', r`Disjoint events with positive probabilities are strongly **dependent**: one excludes the other.`],
    extension: ['Pairwise but not mutual', r`Toss two fair coins. Let $A$ = first is heads, $B$ = second is heads, $C$ = they match. Each pair is independent, but $P(A\cap B\cap C)=1/4\ne1/8$.`],
    checks: [
      { p: r`$A$ and $B$ are independent with $P(A)=0.5$, $P(B)=0.4$. Find $P(A\cap B)$.`, hint: 'Multiply.', num: 0.2, tol: 1e-9, why: r`$0.5\times0.4=0.2$.` },
      { p: r`What is the probability of no six in four rolls of a fair die? (4 decimal places)`, hint: r`$(5/6)^4$`, num: 0.4823, tol: 0.0005, why: r`$625/1296\approx0.4823$.` },
    ],
    qs: [
      nq('application', r`What is the probability of at least one six in four rolls of a fair die? (4 decimal places)`, 0.5177, 0.0005, r`$1-(5/6)^4\approx0.5177$.`, 'Complement and independence'),
      nq('application', r`Three independent components, each working with probability 0.9, are connected in series. What is the probability the system works?`, 0.729, 1e-9, r`$0.9^3=0.729$.`, 'Series reliability'),
      nq('application', r`Two independent components, each working with probability 0.9, are connected in parallel. What is the probability the system works?`, 0.99, 1e-9, r`$1-0.1^2=0.99$.`, 'Parallel reliability'),
      mc('concept', r`$P(A)=0.3$, $P(B)=0.5$, and $A$, $B$ are disjoint. Are they independent?`, [
        [r`No: $P(A\cap B)=0\ne0.15$`, 'Correct.'],
        ['Yes, disjoint events never affect each other', 'Each excludes the other, which is the strongest dependence.'],
        ['Yes, because 0.3 + 0.5 < 1', 'The sum is irrelevant to independence.'],
        ['It cannot be decided', 'The product rule decides it.'],
      ], 'Check the product rule.', 'Independence versus disjointness', 1),
      mc('transfer', 'Two backup generators share the same fuel tank. Why might the parallel formula 1 − (1 − p)² overstate the reliability?', [
        ['A shared tank makes their failures dependent: both fail together if the fuel runs out', 'Correct: common-cause failures break independence.'],
        ['Parallel systems are always less reliable than series', 'They are more reliable when failures are independent.'],
        ['Because p is too small', 'The issue is dependence, not the size of p.'],
        ['It understates it', 'Positive dependence of failures lowers reliability.'],
      ], 'Independence is an assumption to justify.', 'Common-cause failure'),
      mc('interpretation', 'A coin lands heads 6 times in a row. A gambler bets on tails, “because it is due”. What does independence say?', [
        ['The next toss is still heads with probability 1/2', 'Correct: tosses do not remember. This is the gambler’s fallacy.'],
        ['Tails is now more likely', 'That is the gambler’s fallacy.'],
        ['Heads is now more likely', 'Only if the coin is biased, which is a different model.'],
        ['The probability is (1/2)⁷', 'That is the probability of the whole run of 7, decided before any toss.'],
      ], 'Independent trials have no memory.', 'Gambler’s fallacy'),
    ],
  },
  {
    id: 'pt-u2-2-3',
    title: 'The Law of Total Probability',
    core: r`A **partition** of $\Omega$ is a collection of disjoint events $B_1,\dots,B_n$ that together cover $\Omega$: exactly one of them happens. Splitting $A$ along the partition and using the multiplication rule gives the **law of total probability**:

$$P(A)=\sum_{i=1}^n P(A\mid B_i)\,P(B_i).$$

It is “divide into cases”. If 60% of a factory’s output comes from machine 1, with 2% defective, and 40% from machine 2, with 5% defective, then $P(\text{defective})=0.02\cdot0.6+0.05\cdot0.4=0.032$.

A **probability tree** draws the same calculation: the first level branches into the cases $B_i$, the second into $A$ or not, and each path’s probability is the product along it. Add the paths that end in $A$.

The law shows that $P(A)$ is a **weighted average** of the conditional probabilities $P(A\mid B_i)$, with weights $P(B_i)$. So it always lies between the smallest and the largest of them.`,
    terms: [
      ['Partition', r`Disjoint events $B_1,\dots,B_n$ whose union is $\Omega$.`],
      ['Law of total probability', r`$P(A)=\sum_i P(A\mid B_i)P(B_i)$.`],
      ['Probability tree', 'A diagram of sequential stages whose path probabilities are products of branch probabilities.'],
      ['Mixture', 'A random choice of case followed by a random outcome within the case.'],
    ],
    math: [[r`P(A)=P(A\mid B)P(B)+P(A\mid B^c)P(B^c)`, 'The two-case version.']],
    example: {
      title: 'Which coin?',
      q: r`A bag holds a fair coin and a two-headed coin. One is picked at random and tossed. What is the probability of heads?`,
      a: r`$P(H)=P(H\mid\text{fair})\tfrac12+P(H\mid\text{two-headed})\tfrac12=\tfrac12\cdot\tfrac12+1\cdot\tfrac12=0.75$.`,
    },
    pitfall: [r`$P(A)$ is the plain average of the $P(A\mid B_i)$.`, r`It is a **weighted** average, with weights $P(B_i)$. Only when the cases are equally likely is it the plain average.`],
    extension: ['Simpson’s paradox', r`Because the weights can differ between groups, a treatment can do better in every subgroup and worse overall. The 1973 Berkeley admissions data are the classic example: aggregated rates mixed departments with very different acceptance rates.`],
    checks: [
      { p: r`Machine 1 makes 60% of items, 2% defective; machine 2 makes 40%, 5% defective. Find $P(\text{defective})$.`, hint: 'Weighted average.', num: 0.032, tol: 1e-9, why: r`$0.012+0.020=0.032$.` },
      { p: r`A fair coin or a two-headed coin is picked with probability 1/2 each and tossed. Find $P(\text{heads})$.`, hint: 'Two cases.', num: 0.75, tol: 1e-9, why: r`$0.25+0.5=0.75$.` },
    ],
    qs: [
      nq('application', r`A screening test detects a condition in 90% of people who have it and gives a false positive in 5% of people who do not. 2% of people have the condition. What is $P(\text{positive})$?`, 0.067, 1e-9, r`$0.9\cdot0.02+0.05\cdot0.98=0.018+0.049=0.067$.`, 'Law of total probability'),
      nq('application', r`It rains with probability 0.3. A bus is late with probability 0.4 when it rains and 0.1 otherwise. What is the probability the bus is late?`, 0.19, 1e-9, r`$0.4\cdot0.3+0.1\cdot0.7=0.19$.`, 'Two cases'),
      nq('application', r`Urn 1 has 3 red and 2 blue balls; urn 2 has 1 red and 4 blue. An urn is chosen with probability 1/2 each and a ball drawn. Find $P(\text{red})$.`, 0.4, 1e-9, r`$\tfrac12\cdot\tfrac35+\tfrac12\cdot\tfrac15=0.4$.`, 'Mixtures'),
      mc('concept', r`If $P(A\mid B)=0.2$ and $P(A\mid B^c)=0.6$, which value is possible for $P(A)$?`, [
        ['0.5', 'Correct: P(A) is a weighted average of 0.2 and 0.6, so it lies between them.'],
        ['0.1', 'Below both conditional probabilities: impossible.'],
        ['0.7', 'Above both: impossible.'],
        ['0.8', 'That is their sum, not an average.'],
      ], 'P(A) lies between the smallest and largest P(A | Bᵢ).', 'Weighted averages', 1),
      mc('transfer', 'A hospital’s survival rate is higher than a rival’s for both mild and severe cases, yet lower overall. What explains it?', [
        ['It treats a much larger share of severe cases, so its overall average is weighted towards the harder group', 'Correct: Simpson’s paradox.'],
        ['The data must be wrong', 'The paradox is arithmetic, not error.'],
        ['Survival rates cannot be averaged', 'They can, with the right weights.'],
        ['The rival hospital cheats', 'No cheating is needed.'],
      ], 'Different weights can reverse comparisons.', 'Simpson’s paradox'),
      mc('interpretation', 'Why is a probability tree a faithful picture of the law of total probability?', [
        ['Each path probability is a product P(Bᵢ)P(A | Bᵢ), and the paths ending in A are disjoint, so they add', 'Correct.'],
        ['Because trees are always symmetric', 'Branch probabilities can be anything that sums to 1.'],
        ['Because every path is equally likely', 'Paths have different probabilities.'],
        ['Because the leaves are independent', 'They are disjoint, which is what lets them add.'],
      ], 'Multiply along, add across.', 'Probability trees'),
    ],
  },
  {
    id: 'pt-u2-2-4',
    title: 'Bayes’ Theorem',
    core: r`Bayes’ theorem turns $P(A\mid B)$ into $P(B\mid A)$. From the multiplication rule written both ways, $P(B\mid A)P(A)=P(A\mid B)P(B)$, so

$$P(B\mid A)=\frac{P(A\mid B)\,P(B)}{P(A)}=\frac{P(A\mid B)P(B)}{\sum_i P(A\mid B_i)P(B_i)},$$

with the law of total probability in the denominator.

Read it as **updating**: $P(B)$ is the **prior** (before seeing $A$), $P(A\mid B)$ the **likelihood** of the evidence under $B$, and $P(B\mid A)$ the **posterior**.

The classic surprise is the **base-rate effect**. A screening test with 90% sensitivity and a 5% false-positive rate, for a condition with prevalence 2%: of every 1000 people, 18 true cases test positive and 49 healthy people do too. So a positive result means the condition with probability only $18/67\approx0.27$. Rare conditions produce mostly false alarms, however good the test looks.

In **odds form**, posterior odds = prior odds × likelihood ratio: $\dfrac{P(B\mid A)}{P(B^c\mid A)}=\dfrac{P(B)}{P(B^c)}\cdot\dfrac{P(A\mid B)}{P(A\mid B^c)}$. Repeated independent evidence just multiplies more likelihood ratios in.`,
    terms: [
      ['Prior', 'The probability of a hypothesis before the evidence.'],
      ['Likelihood', r`$P(\text{evidence}\mid\text{hypothesis})$.`],
      ['Posterior', 'The probability of the hypothesis after the evidence.'],
      ['Base rate', 'The overall frequency of a condition in the population, the prior for a random individual.'],
    ],
    math: [[r`P(B\mid A)=\frac{P(A\mid B)P(B)}{P(A\mid B)P(B)+P(A\mid B^c)P(B^c)}`, 'Bayes’ theorem with two cases.']],
    example: {
      title: 'Natural frequencies',
      q: r`Prevalence 2%, sensitivity 90%, false-positive rate 5%. What fraction of positives are true cases?`,
      a: r`Imagine 1000 people: 20 have the condition and 18 of them test positive; 980 do not and 49 of them test positive. So $18/(18+49)\approx0.269$.`,
    },
    pitfall: ['A 90%-accurate test that comes back positive means a 90% chance of the condition.', r`That confuses $P(+\mid\text{condition})$ with $P(\text{condition}\mid+)$. The answer depends on the base rate.`],
    extension: ['Updating twice', r`If the person takes a second, independent test and it is also positive, the posterior from the first test becomes the new prior: odds $18/49$ times the likelihood ratio $0.9/0.05=18$ give odds $6.6$, a probability of about $0.87$.`],
    checks: [
      { p: r`Prevalence 2%, sensitivity 0.9, false-positive rate 0.05. Find $P(\text{condition}\mid +)$. (4 decimal places)`, hint: r`$0.018/0.067$`, num: 0.2687, tol: 0.0005, why: r`$0.018/0.067\approx0.2687$.` },
      { p: r`A fair or a two-headed coin (prior 1/2 each) shows heads. Find $P(\text{two-headed}\mid H)$. (decimal)`, hint: r`$0.5/0.75$`, num: 0.6667, tol: 0.0005, why: r`$\frac{1\cdot0.5}{0.75}=2/3$.` },
    ],
    qs: [
      nq('application', r`Machine 1 makes 60% of items (2% defective), machine 2 makes 40% (5% defective). An item is defective. What is the probability it came from machine 2?`, 0.625, 1e-9, r`$0.020/0.032=0.625$.`, 'Bayes’ theorem'),
      nq('application', r`It rains with probability 0.3; the bus is late with probability 0.4 in rain and 0.1 otherwise. The bus is late. What is the probability it rained? (4 decimal places)`, 0.6316, 0.0005, r`$0.12/0.19\approx0.6316$.`, 'Bayes’ theorem'),
      nq('application', r`Urn 1 (3 red, 2 blue) or urn 2 (1 red, 4 blue) is chosen with probability 1/2 and a red ball is drawn. What is the probability it came from urn 1?`, 0.75, 1e-9, r`$0.3/0.4=0.75$.`, 'Posterior probability'),
      mc('concept', 'In Bayes’ theorem, which quantity is the likelihood?', [
        ['P(evidence | hypothesis)', 'Correct.'],
        ['P(hypothesis | evidence)', 'That is the posterior.'],
        ['P(hypothesis)', 'That is the prior.'],
        ['P(evidence)', 'That is the normalising constant.'],
      ], 'Prior × likelihood ∝ posterior.', 'Bayes’ theorem', 1),
      mc('transfer', 'A spam filter sees the word “prize”. 40% of spam and 1% of real mail contain it; half of all mail is spam. What does Bayes give for P(spam | “prize”)?', [
        ['About 0.98', 'Correct: 0.2/(0.2 + 0.005) ≈ 0.976.'],
        ['0.40', 'That is P(“prize” | spam).'],
        ['0.50', 'That is the prior; the word is strong evidence.'],
        ['0.01', 'That is P(“prize” | real mail).'],
      ], 'Likelihood ratio 40 turns even odds into 40 to 1.', 'Naive Bayes filtering'),
      mc('interpretation', 'Why are most positives from a good test false when the condition is rare?', [
        ['The healthy group is so large that even a small false-positive rate produces more positives than the few true cases', 'Correct: the base-rate effect.'],
        ['The test must be badly designed', 'Even excellent tests behave this way at low prevalence.'],
        ['Because sensitivity is below 100%', 'Missing a few true cases does not create false positives.'],
        ['Because probabilities are subjective', 'The effect is about counts.'],
      ], 'Compare counts: true positives versus false positives.', 'Base rates'),
    ],
  },
];
