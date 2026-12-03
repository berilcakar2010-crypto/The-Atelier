import type { BenchSpec } from '../types';
import { curve, dial } from './calcKit';
import { match, order, pick, sort } from './helpers';

const r = String.raw;

/** Counterexamples to “x² < 50” among 1, …, N. */
export const squareCounter = (N: number) => Math.max(0, N - 7);
/** 1 when n² + n + 41 is composite, else 0. */
export function eulerComposite(n: number): number {
  const v = n * n + n + 41;
  for (let d = 2; d * d <= v; d++) if (v % d === 0) return 1;
  return 0;
}
/** Students studying neither, when 30 students, 18 French, 15 Spanish and b both. */
export const neither = (b: number) => 30 - (18 + 15 - b);
/** Bell numbers: equivalence relations on an n-element set. */
export const BELL = [1, 1, 2, 5, 15, 52, 203, 877, 4140];
/** Injections from an m-element set into a 5-element set. */
export function injections5(m: number): number {
  let p = 1;
  for (let i = 0; i < m; i++) p *= 5 - i;
  return p;
}
/** Cantor pairing. */
export const pairing = (x: number, y: number) => ((x + y) * (x + y + 1)) / 2 + y;

/** Foundations of Mathematics benches, units 1–2. */
export const FM_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'fm-u1-1-1',
    title: 'The Truth-Table Bench',
    intro: 'Tables decide every question of propositional logic.',
    rounds: [
      dial({
        prompt: 'Slide the number of propositions until the truth table needs **32** rows.',
        label: 'propositions', range: [1, 8], step: 1, start: 2,
        value: (n) => 2 ** n, target: 32, tol: 2,
        readout: (n) => `rows = 2^${n} = ${2 ** n}`,
        reveal: (n) => `You chose ${n}. 2⁵ = 32, so five propositions.`,
        why: r`Each proposition doubles the rows: $2^n$.`,
      }),
      match('Match each statement with an equivalent one.', [
        [r`$p\Rightarrow q$`, r`$\neg p\vee q$`],
        [r`$\neg(p\wedge q)$`, r`$\neg p\vee\neg q$`],
        [r`$\neg(p\vee q)$`, r`$\neg p\wedge\neg q$`],
        [r`$\neg(p\Rightarrow q)$`, r`$p\wedge\neg q$`],
      ], 'Implication as a disjunction, De Morgan’s laws, and the negation of an implication.'),
      sort('Tautology, contradiction or neither?', ['Tautology', 'Contradiction', 'Depends on p, q'], [
        [r`$p\vee\neg p$`, 0],
        [r`$(p\wedge q)\Rightarrow p$`, 0],
        [r`$p\Rightarrow(p\vee q)$`, 0],
        [r`$p\wedge\neg p$`, 1],
        [r`$(p\Rightarrow q)\wedge p\wedge\neg q$`, 1],
        [r`$p\Rightarrow q$`, 2],
        [r`$p\wedge q$`, 2],
      ], 'A tautology is true in every row, a contradiction in none.'),
    ],
  },
  {
    id: 'fm-u1-1-2',
    title: 'The Quantifier Duel',
    intro: 'For all, there exists, and the order they come in.',
    rounds: [
      dial({
        prompt: r`Claim: “$\forall x\in\{1,\dots,N\},\ x^2<50$.” Slide $N$ until the claim has **exactly one** counterexample.`,
        label: 'N', range: [1, 12], step: 1, start: 3,
        value: squareCounter, target: 1, tol: 0.5,
        readout: (N) => `counterexamples: ${squareCounter(N)}`,
        reveal: (N) => `You chose N = ${N}. 7² = 49 < 50 but 8² = 64, so N = 8 has one counterexample.`,
        why: 'One counterexample is enough to make a universal statement false.',
      }),
      sort('True or false over the integers ℤ?', ['True', 'False'], [
        [r`$\forall x\,\exists y,\ x+y=0$`, 0],
        [r`$\forall x\,\exists y,\ y>x$`, 0],
        [r`$\forall x,\ x^2\ge0$`, 0],
        [r`$\exists y\,\forall x,\ x+y=0$`, 1],
        [r`$\exists x\,\forall y,\ x\le y$`, 1],
        [r`$\exists x,\ x^2=2$`, 1],
      ], 'Swapping ∀ and ∃ changes the meaning; ℤ has no least element and no √2.'),
      order(r`Negate “$\forall\varepsilon\,\exists\delta\,\forall x,\ (|x|<\delta\Rightarrow|f(x)|<\varepsilon)$” one step at a time.`, [
        r`$\neg\,\forall\varepsilon\,\exists\delta\,\forall x\,(\dots)$`,
        r`$\exists\varepsilon\,\neg\,\exists\delta\,\forall x\,(\dots)$`,
        r`$\exists\varepsilon\,\forall\delta\,\neg\,\forall x\,(\dots)$`,
        r`$\exists\varepsilon\,\forall\delta\,\exists x\,\neg(|x|<\delta\Rightarrow|f(x)|<\varepsilon)$`,
        r`$\exists\varepsilon\,\forall\delta\,\exists x,\ |x|<\delta\wedge|f(x)|\ge\varepsilon$`,
      ], 'The negation moves inward, flipping each quantifier, then negates the implication.'),
    ],
  },
  {
    id: 'fm-u1-1-3',
    title: 'The Proof Builder',
    intro: 'Assume the hypothesis, unpack definitions, reach the conclusion.',
    rounds: [
      order('Put the proof that odd squares are odd in order.', [
        r`Let $n$ be odd.`,
        r`Then $n=2k+1$ for some integer $k$.`,
        r`So $n^2=4k^2+4k+1=2(2k^2+2k)+1$.`,
        r`Since $2k^2+2k$ is an integer, $n^2$ is odd. $\blacksquare$`,
      ], 'Hypothesis, definition, algebra, conclusion in the words of the definition.'),
      dial({
        prompt: r`$n^2+n+41$ is prime for $n=0,1,2,\dots$ for a long time. Slide $n$ to a value where it is **not** prime.`,
        label: 'n', range: [0, 45], step: 1, start: 1,
        value: eulerComposite, target: 1, tol: 0.5,
        reveal: (n) => `n = ${n} gives ${n * n + n + 41}, which is ${eulerComposite(n) ? 'composite' : 'prime'}. The first failure is n = 40: 1681 = 41².`,
        why: 'Forty examples are not a proof. Only an argument covering every case is.',
      }),
      pick(r`Pick every correct start to a direct proof of “if $a\mid b$ then $a\mid bc$”.`, [
        [r`Assume $a\mid b$, so $b=ak$ for some integer $k$.`, true],
        [r`Suppose $b=ak$ where $k$ is an integer.`, true],
        [r`Assume $a\mid bc$.`, false],
        [r`Check $a=2$, $b=4$, $c=3$.`, false],
        [r`Assume $a\nmid b$.`, false],
      ], r`Then $bc=a(kc)$, so $a\mid bc$. Starting from the conclusion or from examples is not a direct proof.`),
    ],
  },
  {
    id: 'fm-u1-1-4',
    title: 'Indirect Routes',
    intro: 'Prove the contrapositive, or show the opposite is impossible.',
    rounds: [
      match(r`For the statement $p\Rightarrow q$, match each relative with its form.`, [
        ['Contrapositive', r`$\neg q\Rightarrow\neg p$`],
        ['Converse', r`$q\Rightarrow p$`],
        ['Inverse', r`$\neg p\Rightarrow\neg q$`],
        ['Negation', r`$p\wedge\neg q$`],
      ], 'Only the contrapositive is equivalent to the original.'),
      order(r`Put the proof that $\sqrt2$ is irrational in order.`, [
        r`Suppose $\sqrt2=p/q$ with $p,q$ integers and no common factor.`,
        r`Then $p^2=2q^2$, so $p^2$ is even, so $p$ is even: $p=2r$.`,
        r`Then $4r^2=2q^2$, so $q^2=2r^2$ and $q$ is even.`,
        r`Both $p$ and $q$ are even, contradicting “no common factor”. $\blacksquare$`,
      ], 'Assume the opposite and reach an impossibility.'),
      dial({
        prompt: 'A drawer holds socks of 3 colours. Slide the number you draw in the dark until a matching pair is **guaranteed**, with as few socks as possible.',
        label: 'socks drawn', range: [1, 10], step: 1, start: 1,
        value: (n) => n, target: 4, tol: 0.5,
        reveal: (n) => `You chose ${n}. With 3 socks you could get one of each colour; the 4th must repeat one. So 4.`,
        why: 'Pigeonhole: more objects than boxes forces a box with two.',
      }),
    ],
  },
  {
    id: 'fm-u1-1-5',
    title: 'The Domino Line',
    intro: 'Knock over the first domino, and make sure each knocks over the next.',
    rounds: [
      dial({
        prompt: r`Slide $n$ until $1+2+\dots+n=5050$.`,
        label: 'n', range: [10, 150], step: 1, start: 50,
        value: (n) => (n * (n + 1)) / 2, target: 5050, tol: 20,
        readout: (n) => `1 + … + ${n} = ${(n * (n + 1)) / 2}`,
        reveal: (n) => `You chose ${n}. n(n + 1)/2 = 5050 gives n = 100.`,
        plot: { x: [10, 150], y: [0, 11500], xLabel: 'n', yLabel: '1 + … + n', series: () => [curve((n) => (n * (n + 1)) / 2, 10, 150)], dots: (n) => [[n, (n * (n + 1)) / 2]], guides: [5050] },
        why: 'The formula n(n + 1)/2 is proved by induction for every n at once.',
      }),
      order(r`Order the induction proof of $1+\dots+n=\frac{n(n+1)}2$.`, [
        r`Base case: for $n=1$ both sides equal 1.`,
        r`Assume $1+\dots+k=\frac{k(k+1)}2$ for some $k\ge1$.`,
        r`Add $k+1$: the sum is $\frac{k(k+1)}2+(k+1)$.`,
        r`This equals $\frac{(k+1)(k+2)}2$, the formula for $k+1$.`,
        r`By induction the formula holds for all $n\ge1$. $\blacksquare$`,
      ], 'Base case, hypothesis, step, conclusion.'),
      pick('Pick every argument that proves P(n) for all n ≥ 1.', [
        ['P(1), and P(k) ⇒ P(k+1) for every k ≥ 1', true],
        ['P(1) and P(2), and P(k−1) ∧ P(k) ⇒ P(k+1) for every k ≥ 2', true],
        ['P(k) ⇒ P(k+1) for every k ≥ 1, with no base case', false],
        ['P(1), and P(k) ⇒ P(k+1) for every k ≥ 2', false],
        ['P(1), P(2), …, P(10) checked by computer', false],
      ], 'A gap anywhere (no base case, or a missing step from 1 to 2) breaks the chain.'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'fm-u2-2-1',
    title: 'The Venn Workshop',
    intro: 'Unions, intersections and counting without double counting.',
    rounds: [
      dial({
        prompt: 'Of 30 students, 18 study French and 15 study Spanish. Slide the number studying **both** until exactly 5 study neither.',
        label: 'both', range: [3, 15], step: 1, start: 3,
        value: neither, target: 5, tol: 0.5,
        readout: (b) => `neither = 30 − (18 + 15 − ${b}) = ${neither(b)}`,
        reveal: (b) => `You chose ${b}. 30 − (33 − b) = 5 gives b = 8.`,
        why: r`Inclusion–exclusion: $|F\cup S|=|F|+|S|-|F\cap S|$.`,
      }),
      sort(r`$A=\{1,2,3,4\}$, $B=\{3,4,5\}$. Where does each element belong?`, [r`$A\cap B$`, r`$A\setminus B$`, r`$B\setminus A$`], [
        ['3', 0],
        ['4', 0],
        ['1', 1],
        ['2', 1],
        ['5', 2],
      ], r`$A\cup B$ splits into these three disjoint parts.`),
      match('Match each set with its size.', [
        [r`$\mathcal P(\varnothing)$`, '1'],
        [r`$\mathcal P(\{1\})$`, '2'],
        [r`$\mathcal P(\{1,2,3\})$`, '8'],
        [r`$\{1,2\}\times\{a,b,c\}$`, '6'],
      ], r`$|\mathcal P(A)|=2^{|A|}$ and $|A\times B|=|A||B|$.`),
    ],
  },
  {
    id: 'fm-u2-2-2',
    title: 'The Equivalence Sorter',
    intro: 'Reflexive, symmetric, transitive: sameness in some respect.',
    rounds: [
      sort('Equivalence relation or not?', ['Equivalence relation', 'Not an equivalence relation'], [
        ['Congruence modulo 5 on ℤ', 0],
        ['“Has the same birthday as” on people', 0],
        [r`$a\sim b$ when $a-b$ is even`, 0],
        [r`$\le$ on ℝ`, 1],
        ['“Divides” on positive integers', 1],
        ['“Is a friend of” on people', 1],
      ], '≤ and “divides” are not symmetric; friendship is not transitive (and arguably not reflexive).'),
      dial({
        prompt: 'Each equivalence relation on a finite set is a partition. Slide the set size n until there are **52** equivalence relations.',
        label: 'n', range: [1, 8], step: 1, start: 2,
        value: (n) => BELL[n], target: 52, tol: 5,
        readout: (n) => `partitions of ${n} elements: ${BELL[n]}`,
        reveal: (n) => `You chose ${n}. The Bell numbers run 1, 2, 5, 15, 52, 203: n = 5.`,
        why: 'Equivalence relations and partitions correspond one to one; the Bell numbers count them.',
      }),
      match('Match each property with an example.', [
        ['Reflexive and transitive, not symmetric', r`$\le$ on ℝ`],
        ['Symmetric, not transitive', '“Is a friend of”'],
        ['An equivalence relation', 'Same remainder modulo 3'],
        ['Transitive, not reflexive', r`$<$ on ℝ`],
      ], 'Check the three properties one at a time.'),
    ],
  },
  {
    id: 'fm-u2-2-3',
    title: 'Arrow Diagrams',
    intro: 'One output per input; then ask about collisions and coverage.',
    rounds: [
      dial({
        prompt: r`$|B|=5$. Slide $|A|=m$ until there are exactly **60** injections $A\to B$.`,
        label: 'm', range: [0, 5], step: 1, start: 1,
        value: injections5, target: 60, tol: 5,
        readout: (m) => `injections = ${injections5(m)}`,
        reveal: (m) => `You chose ${m}. 5 · 4 · 3 = 60, so m = 3.`,
        why: r`An injection from an $m$-set into an $n$-set: $n(n-1)\cdots(n-m+1)$ choices.`,
      }),
      sort('Classify each function.', ['Injective only', 'Surjective only', 'Bijective', 'Neither'], [
        [r`$n\mapsto2n$ on ℤ`, 0],
        [r`$e^x:\mathbb R\to\mathbb R$`, 0],
        [r`$n\mapsto\lfloor n/2\rfloor$ on ℤ`, 1],
        [r`$\sin:\mathbb R\to[-1,1]$`, 1],
        [r`$x\mapsto x^3$ on ℝ`, 2],
        [r`$n\mapsto n+1$ on ℤ`, 2],
        [r`$x\mapsto x^2$ on ℝ`, 3],
      ], 'Injective: no collisions. Surjective: every codomain element is hit. The codomain matters.'),
      match('Match each bijection with its inverse.', [
        [r`$f(x)=3x+2$`, r`$f^{-1}(y)=(y-2)/3$`],
        [r`$f(x)=x^3$`, r`$f^{-1}(y)=\sqrt[3]y$`],
        [r`$f(x)=e^x$ onto $(0,\infty)$`, r`$f^{-1}(y)=\ln y$`],
        [r`$f(x)=2x$`, r`$f^{-1}(y)=y/2$`],
      ], 'The inverse undoes the function: solve y = f(x) for x.'),
    ],
  },
  {
    id: 'fm-u2-2-4',
    title: 'Hilbert’s Hotel',
    intro: 'Bijections compare infinite sets, with surprising results.',
    rounds: [
      dial({
        prompt: r`Cantor’s pairing $\pi(x,y)=\frac{(x+y)(x+y+1)}2+y$ lists $\mathbb N\times\mathbb N$. With $x=2$, slide $y$ until $\pi(2,y)=18$.`,
        label: 'y', range: [0, 8], step: 1, start: 0,
        value: (y) => pairing(2, y), target: 18, tol: 1,
        readout: (y) => `π(2, ${y}) = ${pairing(2, y)}`,
        reveal: (y) => `You chose ${y}. π(2, 3) = 5·6/2 + 3 = 18.`,
        why: 'Each pair gets its own natural number, diagonal by diagonal: ℕ × ℕ is countable.',
      }),
      sort('Countable or uncountable?', ['Countable', 'Uncountable'], [
        ['ℤ', 0],
        ['ℚ', 0],
        ['ℕ × ℕ', 0],
        ['Finite strings of letters', 0],
        ['ℝ', 1],
        ['The interval (0, 1)', 1],
        [r`$\mathcal P(\mathbb N)$`, 1],
        ['Infinite sequences of 0s and 1s', 1],
      ], 'Anything you can list is countable; Cantor’s diagonal argument defeats any list of reals.'),
      order('Order Cantor’s diagonal argument.', [
        'Suppose the numbers in (0, 1) are listed r₁, r₂, r₃, …',
        'Build d whose n-th digit differs from the n-th digit of rₙ (avoiding 0 and 9)',
        'Then d differs from every rₙ in at least one digit',
        'So d is missing from the list, a contradiction: (0, 1) is uncountable',
      ], 'The diagonal number escapes every proposed list.'),
    ],
  },
];
