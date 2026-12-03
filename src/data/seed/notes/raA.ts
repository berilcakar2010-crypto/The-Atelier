import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Real Analysis Unit 1: the real number system. */
export const raA: NoteSpec[] = [
  {
    id: 'ra-u1-1-1',
    title: 'Ordered Fields',
    core: r`A **field** is a set with addition and multiplication obeying the familiar rules: both are associative and commutative, multiplication distributes over addition, there are identities $0\ne1$, and every element has an additive inverse and every non-zero element a multiplicative inverse. Examples: $\mathbb Q$, $\mathbb R$, $\mathbb C$, and the integers modulo a prime, $\mathbb Z_p$.

An **ordered field** also has a relation $<$ such that for all $x,y,z$:
1. exactly one of $x<y$, $x=y$, $y<x$ holds (**trichotomy**);
2. $x<y$ and $y<z$ imply $x<z$;
3. $x<y$ implies $x+z<y+z$;
4. $0<x$ and $0<y$ imply $0<xy$.

Everything about inequalities follows from these. For example $x^2\ge0$ for every $x$, so $1=1^2>0$, and if $0<x<y$ then $1/y<1/x$.

Some fields cannot be ordered:
- in $\mathbb C$, $i^2=-1$ would have to be $\ge0$;
- in $\mathbb Z_p$, adding $1$ to itself $p$ times gives $0$, but in an ordered field $1+1+\dots+1>0$.

Useful inequalities proved from the axioms:
- **AM–GM**: $x+\frac1x\ge2$ for $x>0$, since $x+\frac1x-2=\frac{(x-1)^2}{x}\ge0$;
- **Bernoulli**: $(1+x)^n\ge1+nx$ for $x\ge-1$ and integers $n\ge1$.

$\mathbb Q$ and $\mathbb R$ are both ordered fields. What separates them is completeness (topic 1.2).`,
    terms: [
      ['Field', 'A set with addition and multiplication satisfying the usual algebraic rules, with inverses.'],
      ['Ordered field', 'A field with an order compatible with addition and multiplication.'],
      ['Trichotomy', r`Exactly one of $x<y$, $x=y$, $x>y$ holds.`],
      ['Bernoulli’s inequality', r`$(1+x)^n\ge1+nx$ for $x\ge-1$.`],
    ],
    math: [
      [r`x<y\Rightarrow x+z<y+z;\qquad 0<x,\,0<y\Rightarrow0<xy`, 'The order axioms that link order to the operations.'],
      [r`x+\frac1x-2=\frac{(x-1)^2}{x}\ge0\quad(x>0)`, 'A one-line proof of AM–GM for x and 1/x.'],
    ],
    example: {
      title: 'Why 1 > 0',
      q: r`Prove from the axioms that $1>0$ in any ordered field.`,
      a: r`By trichotomy, $1\ne0$ means $1>0$ or $1<0$. If $1<0$, adding $-1$ gives $0<-1$, and then $0<(-1)(-1)=1$, contradicting $1<0$. So $1>0$.`,
    },
    pitfall: [r`“Every field can be ordered somehow.”`, r`$\mathbb C$ and $\mathbb Z_p$ cannot: squares must be non-negative, and sums of $1$ must stay positive.`],
    extension: ['Floating-point numbers', 'Computer floating-point numbers are not a field: addition is not associative, since (10¹⁶ + 1) − 10¹⁶ gives 0 in double precision while 10¹⁶ − 10¹⁶ + 1 gives 1. Numerical analysis studies the damage.'],
    checks: [
      { p: r`In $\mathbb Z_5$, what is $1+1+1+1+1$?`, hint: 'Work modulo 5.', num: 0, tol: 0, why: r`$5\equiv0$: a sum of positive ones cannot be 0 in an ordered field.` },
      { p: r`The set of $x$ with $|2x-3|<5$ is an interval. How long is it?`, hint: r`Solve $-5<2x-3<5$.`, num: 5, tol: 0, why: r`$-1<x<4$.` },
    ],
    qs: [
      nq('application', r`In $\mathbb Z_5$, what is the multiplicative inverse of $2$ (an element of $\{0,1,2,3,4\}$)?`, 3, 0, r`$2\cdot3=6\equiv1$.`, 'Fields'),
      nq('application', r`What is the smallest value of $x+\frac1x$ for $x>0$?`, 2, 0, r`$x+\frac1x-2=(x-1)^2/x\ge0$, with equality at $x=1$.`, 'AM–GM'),
      nq('application', r`Bernoulli’s inequality gives a lower bound $1+nx$ for $(1.1)^{10}$. What is it?`, 2, 0, r`$1+10\cdot0.1=2$ (the true value is about 2.594).`, 'Bernoulli’s inequality'),
      mc('concept', 'Why can the complex numbers not be made into an ordered field?', [
        [r`In an ordered field every square is $\ge0$, but $i^2=-1<0$`, 'Correct.'],
        ['Because they are two-dimensional', 'Dimension is not the obstruction; the axioms are.'],
        ['Because they are not a field', 'They are a field.'],
        [r`Because $|z|$ is not defined`, 'The modulus is defined; it is not an ordering.'],
      ], 'Squares are non-negative in an ordered field.', 'Ordered fields'),
      mc('transfer', 'A spreadsheet adds a long column of money amounts in two different orders and gets slightly different totals. Which field axiom does floating-point arithmetic break?', [
        ['Associativity of addition', 'Correct: rounding makes (a + b) + c differ from a + (b + c).'],
        ['Commutativity of addition', 'a + b = b + a does hold in floating point.'],
        ['Existence of 0', 'Zero exists.'],
        ['Trichotomy', 'Comparisons of non-NaN numbers obey trichotomy.'],
      ], 'Rounding breaks associativity.', 'Fields in computation'),
      mc('interpretation', r`$\mathbb Q$ satisfies every axiom of an ordered field. What does that tell you about using these axioms alone to build calculus?`, [
        [r`They are not enough: $\mathbb Q$ has gaps (no $\sqrt2$), so a further axiom, completeness, is needed`, 'Correct.'],
        ['They are enough: ℚ is just as good as ℝ', 'In ℚ, x² = 2 has no solution and the intermediate value theorem fails.'],
        ['ℚ is not really an ordered field', 'It is.'],
        ['Calculus needs no axioms', 'Rigorous calculus does.'],
      ], 'Order alone does not fill the gaps.', 'Why completeness'),
    ],
  },
  {
    id: 'ra-u1-1-2',
    title: 'The Completeness Axiom',
    core: r`A set $A\subseteq\mathbb R$ is **bounded above** if some $b$ satisfies $a\le b$ for all $a\in A$; such $b$ is an **upper bound**. The **supremum** $\sup A$ is the least upper bound.

**Completeness axiom (least upper bound property).** Every non-empty subset of $\mathbb R$ that is bounded above has a supremum in $\mathbb R$.

This is what $\mathbb Q$ lacks. The set $\{x\in\mathbb Q:x^2<2\}$ is bounded above by 2, but its least upper bound would be $\sqrt2$, which is irrational: no rational is the least upper bound. In $\mathbb R$ the same set has supremum $\sqrt2$, and this is how one proves that $\sqrt2$ exists.

Equivalent forms, each a theorem once completeness is assumed:
- **nested intervals**: if $[a_1,b_1]\supseteq[a_2,b_2]\supseteq\dots$ then $\bigcap_n[a_n,b_n]\ne\varnothing$, and it is a single point if $b_n-a_n\to0$;
- **monotone convergence**: bounded monotone sequences converge (topic 2.2);
- **bisection**: halving an interval that brackets a root $n$ times leaves width $(b-a)/2^n$, and completeness guarantees the limit point exists.

Completeness and the ordered-field axioms together characterise $\mathbb R$: any two complete ordered fields are the same up to relabelling.`,
    terms: [
      ['Upper bound', r`A number $b$ with $a\le b$ for every $a\in A$.`],
      ['Supremum', 'The least upper bound of a set.'],
      ['Completeness axiom', 'Every non-empty set bounded above has a supremum.'],
      ['Nested interval property', 'A decreasing chain of closed bounded intervals has non-empty intersection.'],
    ],
    math: [
      [r`\sup A=s\iff\big(a\le s\ \forall a\in A\big)\ \text{and}\ \big(b<s\Rightarrow\exists a\in A,\ a>b\big)`, 'The two halves of the definition of supremum.'],
      [r`b_n-a_n=\frac{b-a}{2^n}`, 'Width after n bisections.'],
    ],
    example: {
      title: 'Building √2',
      q: r`Why does $s=\sup\{x\in\mathbb R:x^2<2\}$ satisfy $s^2=2$?`,
      a: r`If $s^2<2$, a slightly larger number still has square below 2, so $s$ is not an upper bound. If $s^2>2$, a slightly smaller number is still an upper bound, so $s$ is not the least. Hence $s^2=2$.`,
    },
    pitfall: [r`“The supremum of a set is its largest element.”`, r`Only if the set has a largest element. $\sup(0,1)=1$, but $1\notin(0,1)$.`],
    extension: ['Dedekind cuts', 'One way to construct ℝ from ℚ: a real number is a “cut”, a set of rationals closed downwards with no largest element. √2 is the cut {q : q < 0 or q² < 2}. Completeness then becomes a theorem.'],
    checks: [
      { p: r`What is $\sup\{x\in\mathbb Q:x^2<2\}$ in $\mathbb R$? (three decimals)`, hint: 'The square root of 2.', num: 1.414, tol: 0.001, why: r`$\sqrt2\approx1.414$, which is not rational.` },
      { p: r`Bisecting $[1,2]$ to locate $\sqrt2$, how many halvings make the interval narrower than 0.001?`, hint: r`$2^{-n}<0.001$.`, num: 10, tol: 0, why: r`$2^{-10}\approx0.00098$, while $2^{-9}\approx0.00195$.` },
    ],
    qs: [
      nq('application', r`What is $\sup\{1-\frac1n:n\ge1\}$?`, 1, 0, 'Every term is below 1, and terms get arbitrarily close to 1.', 'Suprema of sequences'),
      nq('application', r`What is $\inf\{\frac1n+(-1)^n:n\ge1\}$?`, -1, 0, r`Odd terms $\frac1n-1$ decrease to $-1$ without reaching it; even terms are positive.`, 'Infima not attained'),
      nq('application', r`How many points lie in $\bigcap_{n\ge1}[0,\frac1n]$?`, 1, 0, r`Only $0$.`, 'Nested intervals'),
      mc('concept', r`Which property does $\mathbb R$ have that $\mathbb Q$ lacks?`, [
        ['Every non-empty set bounded above has a least upper bound', 'Correct: the completeness axiom.'],
        ['Every element has an additive inverse', 'Both have that.'],
        ['It is ordered', 'Both are ordered.'],
        ['It is infinite', 'Both are infinite.'],
      ], 'Completeness separates ℝ from ℚ.', 'Completeness axiom'),
      mc('transfer', 'A root-finding program halves an interval [a, b] where f changes sign, again and again. Which property of ℝ guarantees the shrinking intervals close in on an actual number?', [
        ['Completeness, in the form of the nested interval property', 'Correct.'],
        ['The Archimedean property', 'That only says the widths go to 0.'],
        ['Commutativity of multiplication', 'Irrelevant.'],
        ['Trichotomy', 'Trichotomy does not produce limit points.'],
      ], 'Nested intervals meet in a point.', 'Bisection'),
      mc('interpretation', r`In $\mathbb Q$, the bisection for $x^2=2$ produces intervals with rational endpoints that shrink forever. What does that show?`, [
        ['The intervals have no common rational point: ℚ fails the nested interval property', 'Correct.'],
        ['√2 is rational', 'It is not.'],
        ['Bisection does not work', 'It works in ℝ.'],
        ['The intervals do not shrink', 'They halve each time.'],
      ], 'Gaps in ℚ show up as empty intersections.', 'Incompleteness of ℚ'),
    ],
  },
  {
    id: 'ra-u1-1-3',
    title: 'Supremum and Infimum',
    core: r`For a non-empty set $A\subseteq\mathbb R$:
- $\sup A$ is the least upper bound, $\inf A$ the greatest lower bound;
- they may or may not belong to $A$: $\sup[0,1]=1\in[0,1]$, but $\sup[0,1)=1\notin[0,1)$; when they belong to $A$ they are the maximum and minimum;
- by convention $\sup A=+\infty$ when $A$ is not bounded above.

**Approximation property.** $s=\sup A$ if and only if $s$ is an upper bound and for every $\varepsilon>0$ some $a\in A$ has $a>s-\varepsilon$. This is the form used in proofs.

Rules:
- $\sup(A+B)=\sup A+\sup B$, where $A+B=\{a+b\}$;
- $\sup(cA)=c\sup A$ for $c>0$, and $\sup(-A)=-\inf A$;
- if $A\subseteq B$ then $\sup A\le\sup B$.

For functions, $\sup_{x\in D}f(x)$ is the supremum of the set of values. It need not be attained: $\sup_{x\in(0,1)}x=1$. Infima of functions are how minimum values are found: $\inf_x(x^2-4x)=\inf_x\big((x-2)^2-4\big)=-4$.`,
    terms: [
      ['Infimum', 'The greatest lower bound of a set.'],
      ['Maximum', 'A supremum that belongs to the set.'],
      ['Approximation property', r`For every $\varepsilon>0$ some element exceeds $\sup A-\varepsilon$.`],
      ['Bounded set', 'A set bounded both above and below.'],
    ],
    math: [
      [r`\sup(A+B)=\sup A+\sup B`, 'Suprema add.'],
      [r`\sup(-A)=-\inf A`, 'Reflecting a set swaps sup and inf.'],
    ],
    example: {
      title: 'A set defined by an inequality',
      q: r`Find $\sup\{x:x^2<5\}$ and $\inf$ of the same set.`,
      a: r`The set is the open interval $(-\sqrt5,\sqrt5)$, so the supremum is $\sqrt5\approx2.236$ and the infimum $-\sqrt5$; neither is attained.`,
    },
    pitfall: [r`“$\sup(AB)=\sup A\cdot\sup B$ for products.”`, r`It fails with negative numbers: for $A=B=\{-2,1\}$, $\sup(AB)=4$, but $\sup A\cdot\sup B=1$.`],
    extension: ['Supremum norms', r`In analysis of functions, $\|f\|_\infty=\sup_x|f(x)|$ measures the size of a function. Uniform convergence (topic 6.2) is convergence in this norm.`],
    checks: [
      { p: r`What is $\sup(0,1)$?`, hint: 'Not attained.', num: 1, tol: 0, why: 'Every number below 1 is exceeded by some element.' },
      { p: r`What is $\sup\{x:x^2<5\}$? (three decimals)`, hint: r`$\sqrt5$.`, num: 2.236, tol: 0.001, why: r`$\sqrt5\approx2.236$.` },
    ],
    qs: [
      nq('application', r`What is $\inf\{x^2-4x:x\in\mathbb R\}$?`, -4, 0, r`$(x-2)^2-4\ge-4$, with equality at $x=2$.`, 'Infima of functions'),
      nq('application', r`What is $\sup\{2-\frac1n:n\ge1\}$?`, 2, 0, 'Not attained.', 'Suprema of sequences'),
      nq('application', r`With $A=[0,1)$ and $B=\{2,3\}$, what is $\sup(A+B)$?`, 4, 0, r`$\sup A+\sup B=1+3$.`, 'Suprema of sums'),
      mc('concept', r`What is the approximation property of $s=\sup A$?`, [
        [r`For every $\varepsilon>0$ some $a\in A$ satisfies $a>s-\varepsilon$`, 'Correct.'],
        [r`$s\in A$`, 'The supremum need not belong to A.'],
        [r`Every $a\in A$ is within $\varepsilon$ of $s$`, 'Only some element needs to be.'],
        [r`$s$ is the average of $A$`, 'Unrelated.'],
      ], 'Nothing smaller than s is an upper bound.', 'Approximation property'),
      mc('transfer', 'An engineer reports the “maximum” stress a beam reaches as a load approaches, but never reaches, a limit. Which concept describes this value correctly?', [
        ['A supremum that is not attained', 'Correct: the stresses come arbitrarily close but never reach it.'],
        ['A maximum', 'A maximum is attained.'],
        ['An infimum', 'That is a lower bound.'],
        ['A limit inferior', 'That concerns sequences’ lowest limit points.'],
      ], 'Sup is the right notion when the bound is not reached.', 'Supremum vs maximum'),
      mc('interpretation', r`A set $A$ has $\sup A=\inf A$. What is $A$?`, [
        ['A set with exactly one element', 'Correct: every element lies between inf and sup.'],
        ['The empty set', 'Sup and inf are not defined for it (or are ±∞ by convention).'],
        ['An interval', 'Intervals of positive length have sup > inf.'],
        ['Impossible', 'One-point sets do it.'],
      ], 'inf A ≤ a ≤ sup A for every a.', 'Reading sup and inf'),
    ],
  },
  {
    id: 'ra-u1-1-4',
    title: 'The Archimedean Property',
    core: r`**Archimedean property.** For every real $x$ there is a natural number $n>x$. Equivalently, for every $\varepsilon>0$ there is $n$ with $\frac1n<\varepsilon$.

*Proof from completeness.* If $\mathbb N$ were bounded above, let $s=\sup\mathbb N$. Then $s-1$ is not an upper bound, so some $n>s-1$; but then $n+1>s$, a contradiction.

Consequences:
- **Density of $\mathbb Q$.** Between any two reals $x<y$ lies a rational. Choose $q$ with $\frac1q<y-x$; then some multiple $\frac pq$ lands in $(x,y)$. For example, $\frac{17}{12}\approx1.4167$ lies between 1.41 and 1.42, and no smaller denominator works.
- **Integer parts.** Every real $x$ lies in exactly one interval $[n,n+1)$; $n=\lfloor x\rfloor$.
- **Decimal expansions.** Every real number has a decimal expansion; rationals are exactly those whose expansions eventually repeat. $\frac17=0.\overline{142857}$ repeats with period 6.
- The irrationals are dense too: $x<y$ contains $q\sqrt2$ for some rational $q$.

Ordered fields without the Archimedean property exist (for instance, fields containing “infinitesimals”), but they are not complete.`,
    terms: [
      ['Archimedean property', r`$\mathbb N$ is not bounded above in $\mathbb R$.`],
      ['Dense subset', 'A set meeting every open interval.'],
      ['Integer part', r`$\lfloor x\rfloor$, the integer $n$ with $n\le x<n+1$.`],
      ['Repeating decimal', 'A decimal expansion that eventually repeats a block of digits.'],
    ],
    math: [
      [r`\forall\varepsilon>0\ \exists n\in\mathbb N:\ \tfrac1n<\varepsilon`, 'The Archimedean property in ε form.'],
      [r`x<y\ \Rightarrow\ \exists\,\tfrac pq\in\mathbb Q:\ x<\tfrac pq<y`, 'Density of the rationals.'],
    ],
    example: {
      title: 'Finding n',
      q: r`What is the smallest $n$ with $\frac1n<0.003$?`,
      a: r`$\frac1{333}\approx0.003003$ is too big; $\frac1{334}\approx0.002994$ works. So $n=334$.`,
    },
    pitfall: [r`“The Archimedean property follows from the field axioms.”`, r`It does not: there are ordered fields with infinitely large elements. In $\mathbb R$ it follows from completeness.`],
    extension: ['Non-standard analysis', 'Abraham Robinson built an ordered field containing ℝ together with infinitesimals, numbers smaller than every 1/n. It is not Archimedean, and it gives a rigorous version of Leibniz’s infinitely small quantities.'],
    checks: [
      { p: r`What is the smallest $n$ with $\frac1n<0.003$?`, hint: r`$1/0.003\approx333.3$.`, num: 334, tol: 0, why: r`$\frac1{334}<0.003<\frac1{333}$.` },
      { p: r`What is the smallest $n$ with $0.01n>7.5$?`, hint: 'Divide.', num: 751, tol: 0, why: r`$0.01\cdot750=7.5$ is not greater.` },
    ],
    qs: [
      nq('application', 'What is the smallest positive denominator q for which some fraction p/q lies strictly between 1.41 and 1.42?', 12, 0, r`$\frac{17}{12}\approx1.4167$; checking $q=1,\dots,11$ finds no integer $p$ with $1.41q<p<1.42q$.`, 'Density of ℚ'),
      nq('application', r`What is $\lfloor\sqrt{50}\rfloor$?`, 7, 0, r`$49\le50<64$.`, 'Integer parts'),
      nq('application', r`How many digits repeat in the decimal expansion of $\frac17$?`, 6, 0, r`$0.\overline{142857}$.`, 'Repeating decimals'),
      mc('concept', 'What does the Archimedean property say?', [
        ['The natural numbers are not bounded above, so 1/n can be made smaller than any positive number', 'Correct.'],
        ['Every bounded set has a supremum', 'That is completeness.'],
        ['Every real number is rational', 'False.'],
        ['There are no infinitesimals in ℚ only', 'It is a statement about ℝ (and ℚ).'],
      ], 'No real number is above every integer.', 'Archimedean property'),
      mc('transfer', 'A tile designer wants a fraction with a small denominator between 1.41 and 1.42 to set a ratio. Which fact guarantees one exists?', [
        ['The density of the rationals, which follows from the Archimedean property', 'Correct.'],
        ['Completeness alone, without Archimedes', 'Completeness implies Archimedes, which is the step used.'],
        ['The irrationality of √2', 'Not needed.'],
        ['Trichotomy', 'Not enough.'],
      ], 'Rationals are dense.', 'Density of ℚ'),
      mc('interpretation', 'A field contains a positive element ε with ε < 1/n for every natural number n. What follows?', [
        ['The field is not Archimedean, so it cannot be ℝ', 'Correct.'],
        ['ε = 0', 'ε is positive by assumption.'],
        ['The field is ℂ', 'ℂ is not ordered.'],
        ['The field is complete', 'A complete ordered field is Archimedean.'],
      ], 'Infinitesimals rule out ℝ.', 'Non-Archimedean fields'),
    ],
  },
];
