import type { Enrichment } from './kit';

const r = String.raw;

/** AP Calculus BC: Unit 10 (infinite sequences and series). */
export const calcEnrichE: Record<string, Enrichment> = {
  'calc-u10-10-1': {
    terms: [['Sequence', r`An ordered list $a_1,a_2,a_3,\dots$.`], ['Series', r`The sum $\sum a_n$ of the terms of a sequence.`], ['Partial sum', r`$S_n=a_1+\dots+a_n$.`], ['Convergent series', r`$\lim_{n\to\infty}S_n$ exists and is finite.`]],
    ex: ['A telescoping series', r`Find $\sum_{n=1}^\infty\frac{1}{n(n+1)}$.`, r`$\frac1{n(n+1)}=\frac1n-\frac1{n+1}$. So $S_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots=1-\frac1{n+1}\to1$. The series converges to 1.`],
    pf: [r`If the terms $a_n\to0$, the series $\sum a_n$ converges.`, r`That is necessary but not sufficient. $\sum\frac1n$ has terms going to 0 but diverges. Sequence convergence and series convergence are different questions.`],
    x: ["Zeno's paradox resolved", r`To cross a room you first cover half, then a quarter, then an eighth… $\frac12+\frac14+\frac18+\dots$ has partial sums $1-\frac1{2^n}\to1$. Infinitely many steps can add to a finite total, which is exactly what a convergent series means.`],
    steps: [
      [r`For $\sum\frac{1}{n(n+1)}$, what is $S_4$?`, r`$1-\frac15$.`, 0.8, 'Telescoping.'],
      [r`The sequence $a_n=\frac{n}{n+1}$ converges to 1. Does $\sum a_n$ converge?`, 'Terms do not shrink to 0.', ['No', 'Yes, to 1', 'Yes, to 0'], 'Adding terms near 1 forever grows without bound.'],
    ],
    qs: [
      { stem: r`The partial sums of a series are $S_n=\frac{3n}{n+2}$. What is the sum of the series?`, skill: 'application', num: 3, tol: 0, sol: r`$\lim S_n=3$.`, concept: 'Series as limits of partial sums' },
      { stem: 'A ball is dropped from 10 m and each bounce reaches 60% of the previous height. Why is the total distance travelled finite?', skill: 'transfer', opts: [['The distances form a geometric series with ratio 0.6 < 1', 'Correct.'], ['The ball eventually stops', 'True physically, but the model has infinitely many bounces.'], ['Each bounce is shorter', 'Shrinking terms alone are not enough.'], ['It is infinite', 'The series converges.']], sol: r`$10+2\sum_{n\ge1}10(0.6)^n=10+2\cdot15=40$ m.`, concept: 'Convergent series in context' },
    ],
  },
  'calc-u10-10-2': {
    terms: [['Geometric series', r`$\sum_{n=0}^\infty ar^n$.`], ['Common ratio', r`$r$: each term is $r$ times the previous.`], ['Sum formula', r`$\frac{a}{1-r}$ if $|r|<1$; diverges if $|r|\ge1$.`]],
    ex: ['A repeating decimal', r`Write $0.\overline{27}$ as a fraction.`, r`$0.272727\ldots=\frac{27}{100}+\frac{27}{100^2}+\dots$, geometric with $a=\frac{27}{100}$, $r=\frac1{100}$. Sum $\frac{27/100}{99/100}=\frac{27}{99}=\frac3{11}$.`],
    pf: [r`$\sum_{n=1}^\infty\left(\frac23\right)^n=\frac{1}{1-2/3}=3$.`, r`The first term is $\frac23$, not 1. Sum $=\frac{2/3}{1/3}=2$. Always use the actual first term for $a$.`],
    x: ['Drug dosing', r`A patient takes 100 mg daily and 30% remains from each earlier dose. Just after the $n$th dose the amount is $100(1+0.3+0.3^2+\dots)$, which approaches $\frac{100}{0.7}\approx143$ mg: the steady-state level doctors plan for.`],
    steps: [
      [r`$\sum_{n=0}^\infty5\left(\frac14\right)^n=$?`, r`$\frac{5}{1-1/4}$.`, 6.6667, r`$\frac{20}3$.`],
      [r`Does $\sum\left(-\frac32\right)^n$ converge?`, r`$|r|=1.5$.`, ['No', 'Yes', 'Only for even $n$'], r`$|r|\ge1$: diverges.`],
    ],
    qs: [
      { stem: r`Find $\sum_{n=2}^\infty\frac{3}{4^n}$.`, skill: 'application', num: 0.25, tol: 0.0001, sol: r`First term $\frac3{16}$, $r=\frac14$: $\frac{3/16}{3/4}=\frac14$.`, concept: 'Geometric series' },
      { stem: r`For which $x$ does $\sum_{n=0}^\infty(2x-1)^n$ converge?`, skill: 'transfer', opts: [[r`$0<x<1$`, 'Correct: $|2x-1|<1$.'], [r`$-1<x<1$`, 'Solve $|2x-1|<1$.'], [r`$x<\frac12$`, 'Both sides matter.'], ['All $x$', 'Needs $|r|<1$.']], sol: r`$-1<2x-1<1\iff0<x<1$.`, concept: 'Geometric series with a variable' },
    ],
  },
  'calc-u10-10-3': {
    terms: [['nth term test', r`If $\lim a_n\ne0$ (or does not exist), $\sum a_n$ diverges.`], ['Inconclusive', r`If $\lim a_n=0$, the test says nothing.`], ['Divergence test', 'Another name for the nth term test.']],
    ex: ['Using the test correctly', r`Test (a) $\sum\frac{n^2}{3n^2+1}$, (b) $\sum\frac1{\sqrt n}$.`, r`(a) $a_n\to\frac13\ne0$: diverges. (b) $a_n\to0$: the test is inconclusive; another test (p-series, $p=\frac12$) shows divergence.`],
    x: ['Why the test works', r`If $\sum a_n=S$, then $a_n=S_n-S_{n-1}\to S-S=0$. So any convergent series must have terms going to 0. The test is the contrapositive of that fact.`],
    steps: [
      [r`$\lim_{n\to\infty}\frac{2n+1}{5n}$=?`, 'Leading coefficients.', 0.4, r`$\ne0$, so the series diverges.`],
      [r`$\sum\frac{1}{n^2}$: the nth term test…`, r`$a_n\to0$.`, ['is inconclusive', 'shows divergence', 'shows convergence'], 'It can never prove convergence.'],
    ],
    qs: [
      { stem: r`Which series diverges by the nth term test?`, skill: 'application', opts: [[r`$\sum\cos\frac1n$`, 'Correct: terms → 1.'], [r`$\sum\frac1n$`, 'Terms → 0; inconclusive.'], [r`$\sum\frac{1}{2^n}$`, 'Converges.'], [r`$\sum\sin\frac1{n^2}$`, 'Terms → 0.']], sol: r`$\cos\frac1n\to1\ne0$.`, concept: 'nth term test' },
      { stem: r`A student says: "$\frac{1}{\ln n}\to0$, so $\sum_{n\ge2}\frac1{\ln n}$ converges by the nth term test." What is the error?`, skill: 'transfer', opts: [['The test can only show divergence; here it is inconclusive (the series actually diverges)', 'Correct.'], ['The limit is not 0', 'It is 0.'], ['$\\ln n$ is negative', 'Not for $n\\ge2$.'], ['Nothing', 'The conclusion is wrong.']], sol: r`Compare with $\sum\frac1n$: $\frac1{\ln n}>\frac1n$, so it diverges.`, concept: 'Limits of the nth term test' },
    ],
  },
  'calc-u10-10-4': {
    terms: [['Integral test', r`If $f$ is positive, continuous and decreasing with $f(n)=a_n$, then $\sum a_n$ and $\int_1^\infty f$ both converge or both diverge.`], ['Hypotheses', 'Positive, continuous, decreasing (eventually).'], ['Remainder bound', r`$R_N\le\int_N^\infty f(x)\,dx$.`]],
    ex: ['Applying the integral test', r`Does $\sum_{n=2}^\infty\frac{1}{n\ln n}$ converge?`, r`$f(x)=\frac1{x\ln x}$ is positive, continuous, decreasing for $x\ge2$. $\int_2^\infty\frac{dx}{x\ln x}=\lim[\ln(\ln x)]_2^b=\infty$. So the series diverges.`],
    pf: [r`If the integral converges to 5, the series also sums to 5.`, r`The test only says both converge. The sum and the integral are generally different: $\sum\frac1{n^2}=\frac{\pi^2}6\approx1.645$, but $\int_1^\infty\frac{dx}{x^2}=1$.`],
    x: ['Picturing the comparison', r`Draw rectangles of width 1 and height $a_n$. They sit above the curve on one side and below it on the other, so $\int_1^\infty f\le\sum_{n\ge1}a_n\le a_1+\int_1^\infty f$. The series and the integral are trapped together.`],
    steps: [
      [r`For $\sum\frac{1}{n^3}$, evaluate $\int_1^\infty\frac{dx}{x^3}$.`, r`$\left[-\frac1{2x^2}\right]_1^\infty$.`, 0.5, 'Converges, so the series converges.'],
      [r`Which hypothesis fails for $f(x)=\frac{\sin^2x}{x^2}$?`, 'Is it decreasing?', ['It is not decreasing', 'It is not positive', 'It is not continuous for $x\\ge1$'], 'The integral test needs a decreasing function.'],
    ],
    qs: [
      { stem: r`Using the integral test remainder, bound the error when $\sum_{n=1}^{10}\frac1{n^2}$ is used to estimate $\sum_{n=1}^\infty\frac1{n^2}$.`, skill: 'application', num: 0.1, tol: 0.0001, sol: r`$R_{10}\le\int_{10}^\infty\frac{dx}{x^2}=\frac1{10}$.`, concept: 'Integral test remainder' },
      { stem: r`Does $\sum_{n=1}^\infty ne^{-n^2}$ converge?`, skill: 'transfer', opts: [['Yes: $\\int_1^\\infty xe^{-x^2}dx=\\frac1{2e}$ is finite', 'Correct.'], ['No: $n$ grows', 'The exponential dominates.'], ['No: the nth term test', 'Terms go to 0.'], ['Cannot be tested', 'The integral test works.']], sol: 'Substitution evaluates the integral.', concept: 'Integral test' },
    ],
  },
  'calc-u10-10-5': {
    terms: [['p-series', r`$\sum\frac{1}{n^p}$: converges iff $p>1$.`], ['Harmonic series', r`$\sum\frac1n$ ($p=1$): diverges.`], ['Benchmark', 'p-series are standard comparisons for other series.']],
    ex: ['Classifying p-series', r`Decide: (a) $\sum\frac{1}{n\sqrt n}$, (b) $\sum\frac{1}{\sqrt[3]{n^2}}$, (c) $\sum n^{-1.001}$.`, r`(a) $p=\frac32>1$: converges. (b) $p=\frac23\le1$: diverges. (c) $p=1.001>1$: converges, though very slowly.`],
    pf: [r`The harmonic series converges because its terms become tiny.`, r`Group terms: $\frac13+\frac14>\frac12$, $\frac15+\dots+\frac18>\frac12$, and so on. Infinitely many groups each exceed $\frac12$, so the sum is infinite.`],
    x: ['How slowly the harmonic series grows', r`$\sum_{n=1}^N\frac1n\approx\ln N+0.577$. To reach 100 you need about $10^{43}$ terms. Divergence does not mean fast growth; it means no finite bound.`],
    steps: [
      [r`What is $p$ in $\sum\frac{1}{n^{0.9}}$?`, 'Read the exponent.', 0.9, 'p ≤ 1: diverges.'],
      [r`Does $\sum\frac{5}{n^4}$ converge?`, r`Constant multiple of a p-series.`, ['Yes', 'No'], r`$p=4>1$.`],
    ],
    qs: [
      { stem: r`For which value of $k$ is $\sum\frac{1}{n^{2k-3}}$ on the boundary between convergence and divergence?`, skill: 'application', num: 2, tol: 0, sol: r`$2k-3=1\Rightarrow k=2$; converges for $k>2$.`, concept: 'p-series boundary' },
      { stem: 'Stacking identical books off a table edge, the $n$th book can overhang by $\\frac1{2n}$ of a book length. Can the top book reach arbitrarily far beyond the edge?', skill: 'transfer', opts: [['Yes: the total overhang $\\frac12\\sum\\frac1n$ diverges', 'Correct.'], ['No: the overhangs shrink to zero', 'Shrinking terms can still diverge.'], ['No: the overhang is at most 1 book', 'The harmonic series is unbounded.'], ['Only with infinitely heavy books', 'Mass is not the issue.']], sol: 'Half the harmonic series is unbounded (though growth is very slow).', concept: 'Harmonic series in context' },
    ],
  },
  'calc-u10-10-6': {
    terms: [['Direct comparison test', r`If $0\le a_n\le b_n$: $\sum b_n$ converges ⇒ $\sum a_n$ converges; $\sum a_n$ diverges ⇒ $\sum b_n$ diverges.`], ['Limit comparison test', r`If $\lim\frac{a_n}{b_n}=c$ with $0<c<\infty$, both series behave the same.`], ['Dominant terms', 'Keep the fastest-growing parts to choose a comparison series.']],
    ex: ['Limit comparison', r`Does $\sum\frac{2n+3}{n^3-n+5}$ converge?`, r`Dominant terms: $\frac{2n}{n^3}=\frac2{n^2}$. Compare with $b_n=\frac1{n^2}$: $\frac{a_n}{b_n}=\frac{2n^3+3n^2}{n^3-n+5}\to2$. Since $\sum\frac1{n^2}$ converges, so does the series.`],
    pf: [r`If $a_n\le b_n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.`, r`Being smaller than a divergent series proves nothing: $\frac1{n^2}<\frac1n$, yet $\sum\frac1{n^2}$ converges. Smaller than convergent, or bigger than divergent, are the useful directions.`],
    x: ['When direct comparison is awkward', r`$\sum\frac1{n^2-1}$ (from $n=2$) is slightly bigger than $\sum\frac1{n^2}$, so direct comparison with $\frac1{n^2}$ points the wrong way. Limit comparison avoids the inequality fuss: the ratio → 1, so it converges.`],
    steps: [
      [r`For $\sum\frac{1}{n^2+7}$, a good comparison series is…`, 'Keep dominant terms.', [r`$\sum\frac1{n^2}$`, r`$\sum\frac1n$`, r`$\sum\frac17$`], r`$\frac1{n^2+7}<\frac1{n^2}$.`],
      [r`$\lim\frac{a_n}{b_n}$ for $a_n=\frac{3n^2}{n^4+1}$, $b_n=\frac1{n^2}$?`, 'Divide.', 3, r`Positive and finite, so they behave alike.`],
    ],
    qs: [
      { stem: r`Which comparison shows $\sum\frac{1}{\sqrt n-0.5}$ diverges?`, skill: 'application', opts: [[r`$\frac1{\sqrt n-0.5}>\frac1{\sqrt n}$, and $\sum\frac1{\sqrt n}$ diverges`, 'Correct.'], [r`$\frac1{\sqrt n-0.5}<\frac1{n^2}$`, 'False inequality.'], [r`$\frac1{\sqrt n-0.5}>\frac1{n^2}$`, 'Bigger than convergent proves nothing.'], ['The nth term test', 'Terms → 0.']], sol: 'Bigger than a divergent p-series.', concept: 'Direct comparison' },
      { stem: r`Does $\sum\sin\frac1n$ converge?`, skill: 'transfer', opts: [['No: limit comparison with $\\sum\\frac1n$ gives ratio 1', 'Correct.'], ['Yes: sine is bounded', 'Boundedness is not enough.'], ['Yes: terms → 0', 'Not sufficient.'], ['No: nth term test', 'Terms → 0.']], sol: r`$\frac{\sin(1/n)}{1/n}\to1$.`, concept: 'Limit comparison' },
    ],
  },
  'calc-u10-10-7': {
    terms: [['Alternating series', r`$\sum(-1)^{n}b_n$ with $b_n>0$.`], ['Alternating series test', r`Converges if $b_n$ is decreasing and $b_n\to0$.`], ['Alternating harmonic series', r`$1-\frac12+\frac13-\dots=\ln2$.`]],
    ex: ['Checking both conditions', r`Does $\sum_{n=1}^\infty\frac{(-1)^{n+1}n}{n^2+1}$ converge?`, r`$b_n=\frac{n}{n^2+1}\to0$. Decreasing? $f(x)=\frac x{x^2+1}$ has $f'=\frac{1-x^2}{(x^2+1)^2}<0$ for $x>1$. Both conditions hold, so the series converges.`],
    pf: ['Any series with alternating signs converges.', r`The terms must also shrink to 0 (and decrease). $\sum(-1)^n\frac{n}{n+1}$ alternates but its terms approach $\pm1$: it diverges by the nth term test.`],
    x: ['Partial sums zig-zag', r`For an alternating series, partial sums jump above and below the sum, each jump smaller than the last. That is why the error after $n$ terms is at most the next term (10.10), a bound we get almost for free.`],
    steps: [
      [r`For $\sum\frac{(-1)^n}{\ln n}$ ($n\ge2$), is $b_n$ decreasing to 0?`, r`$\ln n$ increases without bound.`, ['Yes, so it converges', 'No'], 'Both conditions hold.'],
      [r`$S_4$ for $1-\frac12+\frac13-\frac14$? (3 d.p.)`, 'Add.', 0.583, r`$\frac{7}{12}$; the full sum is $\ln2\approx0.693$.`],
    ],
    qs: [
      { stem: r`Which series converges by the alternating series test?`, skill: 'application', opts: [[r`$\sum\frac{(-1)^n}{\sqrt n}$`, 'Correct.'], [r`$\sum(-1)^n\frac{2n}{n+3}$`, 'Terms do not → 0.'], [r`$\sum(-1)^n$`, 'Terms do not → 0.'], [r`$\sum(-1)^nn$`, 'Grows.']], sol: r`$\frac1{\sqrt n}$ decreases to 0.`, concept: 'Alternating series test' },
      { stem: r`A series alternates in sign, its terms go to 0, but are not decreasing. What can you conclude from the alternating series test?`, skill: 'transfer', opts: [['Nothing: the test does not apply', 'Correct.'], ['It converges', 'Not guaranteed.'], ['It diverges', 'Not guaranteed either.'], ['It converges absolutely', 'No.']], sol: 'A failed hypothesis means the test is silent.', concept: 'Hypotheses of the AST' },
    ],
  },
  'calc-u10-10-8': {
    terms: [['Ratio test', r`$L=\lim\left|\frac{a_{n+1}}{a_n}\right|$: $L<1$ converges absolutely, $L>1$ diverges, $L=1$ inconclusive.`], ['Factorials', r`$\frac{(n+1)!}{n!}=n+1$.`], ['Best use', 'Series with factorials or exponentials.']],
    ex: ['A factorial series', r`Test $\sum\frac{3^n}{n!}$.`, r`$\frac{a_{n+1}}{a_n}=\frac{3^{n+1}}{(n+1)!}\cdot\frac{n!}{3^n}=\frac3{n+1}\to0<1$: converges (to $e^3-1$ from $n=1$).`],
    pf: [r`If the ratio test gives $L=1$, the series diverges.`, r`$L=1$ is inconclusive. Both $\sum\frac1n$ (diverges) and $\sum\frac1{n^2}$ (converges) give $L=1$. Use another test.`],
    x: ['Why ratios work', r`If $\left|\frac{a_{n+1}}{a_n}\right|\to L<1$, then eventually the terms shrink at least as fast as a geometric series with ratio between $L$ and 1. The ratio test is a comparison with a geometric series in disguise.`],
    steps: [
      [r`Ratio for $a_n=\frac{n}{2^n}$: $\lim\frac{n+1}{2n}=$?`, 'Simplify.', 0.5, 'L < 1: converges.'],
      [r`Ratio test on $\sum\frac{n!}{10^n}$ gives…`, r`$\frac{n+1}{10}\to\infty$.`, ['divergence', 'convergence', 'inconclusive'], 'L > 1.'],
    ],
    qs: [
      { stem: r`Find $L$ for $\sum\frac{(n+1)5^n}{7^n}$.`, skill: 'application', num: 0.7143, tol: 0.001, sol: r`$\frac{n+2}{n+1}\cdot\frac57\to\frac57\approx0.714$.`, concept: 'Ratio test' },
      { stem: r`Why is the ratio test a poor choice for $\sum\frac{1}{n^3+1}$?`, skill: 'transfer', opts: [['It gives $L=1$, which is inconclusive; use comparison', 'Correct.'], ['It gives $L>1$', 'It gives 1.'], ['It needs factorials', 'It can be applied, just not decisively.'], ['It proves divergence', 'No.']], sol: 'Rational terms always give $L=1$.', concept: 'Choosing a test' },
    ],
  },
  'calc-u10-10-9': {
    terms: [['Absolute convergence', r`$\sum|a_n|$ converges.`], ['Conditional convergence', r`$\sum a_n$ converges but $\sum|a_n|$ diverges.`], ['Absolute ⇒ convergent', 'If $\\sum|a_n|$ converges, so does $\\sum a_n$.']],
    ex: ['Classifying', r`Classify $\sum\frac{(-1)^n}{n}$ and $\sum\frac{(-1)^n}{n^2}$.`, r`$\sum\frac1n$ diverges but the alternating version converges: conditional. $\sum\frac1{n^2}$ converges: absolute.`],
    pf: [r`A conditionally convergent series has a fixed sum no matter how you reorder it.`, r`Riemann showed that a conditionally convergent series can be rearranged to sum to any number you like, or to diverge. Only absolutely convergent series are safe to rearrange.`],
    x: ['Rearranging the alternating harmonic series', r`Take two positive terms then one negative: $1+\frac13-\frac12+\frac15+\frac17-\frac14+\dots$. This rearrangement sums to $\frac32\ln2$, not $\ln2$, using exactly the same terms.`],
    steps: [
      [r`$\sum\frac{(-1)^n}{\sqrt n}$ is…`, r`Check $\sum\frac1{\sqrt n}$.`, ['conditionally convergent', 'absolutely convergent', 'divergent'], r`$p=\frac12$ diverges; AST converges.`],
      [r`$\sum\frac{\cos n}{n^2}$: compare $\left|\frac{\cos n}{n^2}\right|\le\frac1{n^2}$. It is…`, 'Absolute value test.', ['absolutely convergent', 'conditionally convergent', 'divergent'], 'Bounded by a convergent p-series.'],
    ],
    qs: [
      { stem: r`Which series is conditionally convergent?`, skill: 'application', opts: [[r`$\sum\frac{(-1)^n}{\ln(n+1)}$`, 'Correct.'], [r`$\sum\frac{(-1)^n}{n^3}$`, 'Absolute.'], [r`$\sum\frac{(-1)^n n}{n+1}$`, 'Diverges.'], [r`$\sum\frac{(-1)^n}{2^n}$`, 'Absolute.']], sol: r`$\sum\frac1{\ln(n+1)}$ diverges, AST converges.`, concept: 'Absolute vs conditional convergence' },
      { stem: r`A computer adds the terms of $\sum\frac{(-1)^n}{n}$ in a different order and gets 1.04 instead of $\ln2\approx0.693$. Is this a bug?`, skill: 'transfer', opts: [['Not necessarily: rearranging a conditionally convergent series can change its sum', 'Correct.'], ['Yes: sums never depend on order', 'True only for absolute convergence.'], ['Yes: the series diverges', 'It converges.'], ['No: $\\ln2=1.04$', 'No.']], sol: 'Riemann rearrangement theorem.', concept: 'Rearranging series' },
    ],
  },
  'calc-u10-10-10': {
    terms: [['Alternating series error bound', r`$|S-S_n|\le b_{n+1}$.`], ['Sign of the error', 'The true sum lies between consecutive partial sums.'], ['Required terms', r`Choose $n$ with $b_{n+1}<$ tolerance.`]],
    ex: ['How many terms?', r`How many terms of $\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^2}$ guarantee error less than 0.01?`, r`Need $\frac1{(n+1)^2}<0.01\Rightarrow n+1>10\Rightarrow n\ge10$. Ten terms suffice.`],
    pf: [r`The error after $n$ terms is exactly $b_{n+1}$.`, r`$b_{n+1}$ is an upper bound. The actual error is smaller, usually roughly half of it.`],
    x: ['Over or under?', r`If the last term included was positive, $S_n$ overshoots and is an overestimate; if negative, an underestimate. Combined with the bound, you know the true sum lies in $[S_n-b_{n+1},S_n]$ or $[S_n,S_n+b_{n+1}]$.`],
    steps: [
      [r`Bound the error using 4 terms of $\sum\frac{(-1)^{n+1}}{n}$.`, r`$b_5$.`, 0.2, r`$\frac15$.`],
      [r`$S_4$ of that series ends with $-\frac14$. Is $S_4$ an over- or underestimate?`, 'Last term negative.', ['underestimate', 'overestimate'], 'The next term would add.'],
    ],
    qs: [
      { stem: r`Estimate $\sum_{n=0}^\infty\frac{(-1)^n}{n!}$ with $n=0..4$. What is the error bound?`, skill: 'application', num: 0.00833, tol: 0.0001, sol: r`Next term $\frac1{5!}=\frac1{120}\approx0.00833$.`, concept: 'Alternating series error bound' },
      { stem: r`$\sin(0.5)\approx0.5-\frac{0.5^3}{6}$. Using the alternating bound, the error is at most…`, skill: 'transfer', opts: [[r`$\frac{0.5^5}{120}\approx0.00026$`, 'Correct.'], [r`$\frac{0.5^3}{6}$`, 'That is the last term used.'], ['0.5', 'Far too large.'], ['0', 'There is some error.']], sol: 'The next term of the Maclaurin series bounds the error.', concept: 'Error bound for Taylor series' },
    ],
  },
  'calc-u10-10-11': {
    terms: [['Taylor polynomial', r`$P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$.`], ['Maclaurin polynomial', 'A Taylor polynomial centred at $a=0$.'], ['Matching derivatives', r`$P_n$ has the same value and first $n$ derivatives as $f$ at $a$.`]],
    ex: ['Building a polynomial', r`Find $P_3(x)$ for $f(x)=\ln x$ at $a=1$.`, r`$f(1)=0$, $f'=\frac1x\to1$, $f''=-\frac1{x^2}\to-1$, $f'''=\frac2{x^3}\to2$. $P_3=(x-1)-\frac{(x-1)^2}2+\frac{(x-1)^3}3$.`],
    pf: [r`The coefficient of $(x-a)^k$ is $f^{(k)}(a)$.`, r`You must divide by $k!$: the coefficient is $\frac{f^{(k)}(a)}{k!}$. Forgetting the factorial is the most common Taylor error.`],
    x: ['Calculators use polynomials', r`When your calculator returns $\sin(0.3)$, it is effectively evaluating a polynomial (or a closely related approximation). Taylor polynomials turn transcendental functions into arithmetic that chips can do.`],
    steps: [
      [r`For $e^x$ at 0, what is the coefficient of $x^3$? (4 d.p.)`, r`$\frac1{3!}$.`, 0.1667, r`$\frac16$.`],
      [r`Use $P_2(x)=1+x+\frac{x^2}2$ to estimate $e^{0.2}$.`, 'Substitute.', 1.22, r`$1+0.2+0.02$ (true 1.2214).`],
    ],
    qs: [
      { stem: r`$f(2)=3$, $f'(2)=-1$, $f''(2)=4$. Use $P_2$ centred at 2 to estimate $f(2.1)$.`, skill: 'application', num: 2.92, tol: 0.001, sol: r`$3-0.1+\frac42(0.01)=2.92$.`, concept: 'Taylor polynomials from values' },
      { stem: r`The 3rd-degree Taylor polynomial of $f$ about 0 is $2-x+5x^3$. What is $f'''(0)$?`, skill: 'transfer', num: 30, tol: 0, sol: r`$\frac{f'''(0)}{3!}=5\Rightarrow f'''(0)=30$.`, concept: 'Reading derivatives from coefficients' },
    ],
  },
  'calc-u10-10-12': {
    terms: [['Lagrange error bound', r`$|f(x)-P_n(x)|\le\frac{M}{(n+1)!}|x-a|^{n+1}$.`], ['$M$', r`A bound on $|f^{(n+1)}|$ between $a$ and $x$.`], ['Remainder', r`$R_n(x)=f(x)-P_n(x)$.`]],
    ex: ['Bounding an estimate of e', r`Use $P_3$ for $e^x$ at 0 to estimate $e^{0.5}$ and bound the error.`, r`$P_3(0.5)=1+0.5+0.125+0.0208=1.6458$. $f^{(4)}=e^x\le e^{0.5}<2$ on $[0,0.5]$, so $M=2$: error $\le\frac{2}{24}(0.5)^4\approx0.0052$. (True error 0.0029.)`],
    pf: [r`$M$ is the value of $f^{(n+1)}$ at the centre $a$.`, r`$M$ must bound $|f^{(n+1)}|$ on the whole interval between $a$ and $x$. Using the value at $a$ alone can underestimate the error.`],
    x: ['Why sine and cosine are easy', r`All derivatives of $\sin$ and $\cos$ are bounded by 1, so $M=1$ always works and the error is at most $\frac{|x|^{n+1}}{(n+1)!}$. Since factorials beat powers, the Taylor series of sine converges for every $x$.`],
    steps: [
      [r`For $\sin x$ with $P_3$ at 0, what $M$ works for $f^{(4)}$?`, 'Derivatives of sine are bounded by…', 1, r`$|\sin x|\le1$.`],
      [r`Bound the error of $P_3$ for $\sin(0.2)$ as a decimal.`, r`$\frac{1}{24}(0.2)^4$.`, 0.0000667, r`$\approx6.7\times10^{-5}$.`],
    ],
    qs: [
      { stem: r`$|f^{(5)}(x)|\le12$ on $[0,1]$. Bound the error of $P_4$ (centred at 0) at $x=1$.`, skill: 'application', num: 0.1, tol: 0.0001, sol: r`$\frac{12}{5!}\cdot1^5=0.1$.`, concept: 'Lagrange error bound' },
      { stem: r`To guarantee $|e^1-P_n(1)|<0.001$ using $M=3$, what is the smallest $n$?`, skill: 'transfer', num: 6, tol: 0, sol: r`Need $\frac{3}{(n+1)!}<0.001$, i.e. $(n+1)!>3000$: $7!=5040$, so $n=6$.`, concept: 'Choosing the degree' },
    ],
  },
  'calc-u10-10-13': {
    terms: [['Power series', r`$\sum c_n(x-a)^n$.`], ['Radius of convergence $R$', r`Converges for $|x-a|<R$, diverges for $|x-a|>R$.`], ['Interval of convergence', 'The radius plus a check of each endpoint.']],
    ex: ['Full interval with endpoints', r`Find the interval of convergence of $\sum\frac{(x-2)^n}{n3^n}$.`, r`Ratio: $\frac{|x-2|}{3}\cdot\frac{n}{n+1}\to\frac{|x-2|}3<1\Rightarrow|x-2|<3$, so $-1<x<5$. At $x=5$: $\sum\frac1n$ diverges. At $x=-1$: $\sum\frac{(-1)^n}n$ converges. Interval $[-1,5)$.`],
    pf: ['The ratio test decides convergence at the endpoints.', r`At the endpoints the ratio test gives $L=1$, which is inconclusive. Each endpoint must be tested separately with another test.`],
    x: ['What limits the radius?', r`$\frac1{1+x^2}=\sum(-1)^nx^{2n}$ has radius 1, even though the function is smooth on all of $\mathbb R$. The reason is in the complex plane: it blows up at $x=\pm i$, at distance 1 from 0.`],
    steps: [
      [r`Radius of $\sum\frac{x^n}{4^n}$?`, r`Geometric: $\left|\frac x4\right|<1$.`, 4, r`$R=4$.`],
      [r`Radius of $\sum\frac{x^n}{n!}$?`, r`Ratio $\frac{|x|}{n+1}\to0$.`, [r`$\infty$`, '1', '0'], 'Converges for all $x$.'],
    ],
    qs: [
      { stem: r`Find the radius of convergence of $\sum\frac{n(2x+1)^n}{5^n}$.`, skill: 'application', num: 2.5, tol: 0, sol: r`$\frac{|2x+1|}5<1\Rightarrow|x+\frac12|<\frac52$.`, concept: 'Radius of convergence' },
      { stem: r`A power series centred at 3 converges at $x=7$ and diverges at $x=-2$. What can you say about its radius $R$?`, skill: 'transfer', opts: [[r`$4\le R\le5$`, 'Correct.'], [r`$R=4$`, 'Could be larger.'], [r`$R=5$`, 'Could be smaller.'], [r`$R\ge5$`, 'Diverges at distance 5.']], sol: r`Converges at distance 4, diverges at distance 5.`, concept: 'Reasoning about the radius' },
    ],
  },
  'calc-u10-10-14': {
    terms: [['Taylor series', r`$\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(x-a)^n$.`], ['Key Maclaurin series', r`$e^x=\sum\frac{x^n}{n!}$, $\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$, $\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$, $\frac1{1-x}=\sum x^n$.`], ['Substitution', r`Replace $x$ by an expression in a known series, e.g. $e^{-x^2}$.`]],
    ex: ['Building from known series', r`Find the Maclaurin series of $x^2\cos(3x)$ up to $x^6$.`, r`$\cos u=1-\frac{u^2}2+\frac{u^4}{24}-\dots$ with $u=3x$: $1-\frac{9x^2}2+\frac{81x^4}{24}-\dots$. Multiply by $x^2$: $x^2-\frac92x^4+\frac{27}8x^6-\dots$.`],
    pf: [r`To get the series of $e^{x^2}$, you must compute derivatives of $e^{x^2}$.`, r`Substitute $x^2$ into $e^u=\sum\frac{u^n}{n!}$: $e^{x^2}=\sum\frac{x^{2n}}{n!}$. Manipulating known series is far faster.`],
    x: ["Euler's formula", r`Putting $ix$ into the series for $e^x$ and grouping real and imaginary parts gives $e^{ix}=\cos x+i\sin x$. At $x=\pi$: $e^{i\pi}+1=0$, linking five fundamental constants.`],
    steps: [
      [r`Coefficient of $x^3$ in the Maclaurin series of $\sin x$? (4 d.p.)`, r`$-\frac1{3!}$.`, -0.1667, r`$-\frac16$.`],
      [r`Series of $\frac1{1+x}$ is obtained from $\frac1{1-u}$ with $u=$`, 'Match the forms.', [r`$-x$`, r`$x$`, r`$x^2$`], r`$1-x+x^2-\dots$.`],
    ],
    qs: [
      { stem: r`Use the Maclaurin series of $e^x$ to find $\lim_{x\to0}\frac{e^x-1-x}{x^2}$.`, skill: 'application', num: 0.5, tol: 0.0001, sol: r`$\frac{x^2/2+x^3/6+\dots}{x^2}\to\frac12$.`, concept: 'Series for limits' },
      { stem: r`What is the coefficient of $x^5$ in the Maclaurin series of $x^2e^{x}$?`, skill: 'transfer', num: 0.1667, tol: 0.001, sol: r`Need $x^3$ in $e^x$: $\frac1{6}$.`, concept: 'Manipulating series' },
    ],
  },
  'calc-u10-10-15': {
    terms: [['Term-by-term differentiation', r`$\frac{d}{dx}\sum c_nx^n=\sum nc_nx^{n-1}$, same radius.`], ['Term-by-term integration', r`$\int\sum c_nx^n\,dx=C+\sum\frac{c_n}{n+1}x^{n+1}$.`], ['Geometric source', r`$\frac1{1-x}=\sum x^n$ for $|x|<1$, the seed for many series.`]],
    ex: ['Series for arctan', r`Find a power series for $\arctan x$.`, r`$\frac1{1+x^2}=\sum(-1)^nx^{2n}$ for $|x|<1$. Integrate: $\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$ (constant 0 since $\arctan0=0$). At $x=1$: $\frac\pi4=1-\frac13+\frac15-\dots$.`],
    pf: ['Differentiating or integrating a power series changes its radius of convergence.', r`The radius stays the same. Only the behaviour at the endpoints can change: $\sum\frac{x^n}{n}$ converges at $x=-1$ but its derivative $\sum x^{n-1}$ does not.`],
    x: ['Integrals with no elementary antiderivative', r`$\int_0^1e^{-x^2}dx$ has no elementary antiderivative, but $e^{-x^2}=\sum\frac{(-1)^nx^{2n}}{n!}$ integrates term by term: $1-\frac13+\frac1{10}-\frac1{42}+\dots\approx0.7468$. Series make the impossible integral routine.`],
    steps: [
      [r`From $\frac1{1-x}=\sum x^n$, differentiate. What is the coefficient of $x^2$ in the series for $\frac1{(1-x)^2}$?`, r`$\sum nx^{n-1}$.`, 3, r`$1+2x+3x^2+\dots$.`],
      [r`Integrate $\frac{1}{1+x}=\sum(-1)^nx^n$ to get the series for…`, 'Antiderivative of $\\frac1{1+x}$.', [r`$\ln(1+x)$`, r`$\arctan x$`, r`$e^{-x}$`], r`$x-\frac{x^2}2+\frac{x^3}3-\dots$.`],
    ],
    qs: [
      { stem: r`Use the first three nonzero terms of the series for $\arctan x$ to estimate $\arctan(0.5)$ (4 d.p.).`, skill: 'application', num: 0.4646, tol: 0.0005, sol: r`$0.5-\frac{0.125}3+\frac{0.03125}5=0.5-0.04167+0.00625=0.4646$.`, concept: 'Using series to approximate' },
      { stem: r`What is the sum of $\sum_{n=1}^\infty\frac{n}{2^n}$? (Hint: $\sum nx^{n-1}=\frac1{(1-x)^2}$.)`, skill: 'transfer', num: 2, tol: 0, sol: r`$\sum nx^n=\frac{x}{(1-x)^2}$; at $x=\frac12$: $\frac{1/2}{1/4}=2$.`, concept: 'Summing series by differentiation' },
    ],
  },
};
