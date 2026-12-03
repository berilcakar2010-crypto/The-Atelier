import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Foundations of Mathematics Unit 4: algebra and functions review. */
export const fmD: NoteSpec[] = [
  {
    id: 'fm-u4-4-1',
    title: 'Polynomials and Rational Functions',
    core: r`A **polynomial** of degree $n$ is $p(x)=a_nx^n+\dots+a_1x+a_0$ with $a_n\ne0$. Its **roots** (zeros) are the solutions of $p(x)=0$.

- **Division:** for any polynomial $d(x)\ne0$ there are unique $q(x)$ and $r(x)$ with $p=dq+r$ and $\deg r<\deg d$, found by long or synthetic division.
- **Remainder theorem:** the remainder on dividing by $x-c$ is $p(c)$. **Factor theorem:** $x-c$ divides $p(x)$ exactly when $p(c)=0$.
- A degree-$n$ polynomial has at most $n$ real roots, and exactly $n$ complex roots with multiplicity.
- **Vieta:** for $x^2+bx+c$ with roots $r_1,r_2$, $r_1+r_2=-b$ and $r_1r_2=c$.
- **Rational root theorem:** a rational root $p/q$ in lowest terms of a polynomial with integer coefficients has $p\mid a_0$ and $q\mid a_n$.

A **rational function** is a quotient $f(x)=p(x)/q(x)$. After cancelling common factors, zeros of $q$ give **vertical asymptotes** (or holes where a factor cancels). As $x\to\pm\infty$: if $\deg p<\deg q$ the **horizontal asymptote** is $y=0$; if the degrees are equal it is the ratio of leading coefficients; if $\deg p=\deg q+1$ there is a slant asymptote, found by division.`,
    terms: [
      ['Degree', 'The highest power with a non-zero coefficient.'],
      ['Remainder theorem', r`$p(x)$ divided by $x-c$ leaves remainder $p(c)$.`],
      ['Vertical asymptote', r`A line $x=c$ where $|f(x)|\to\infty$.`],
      ['Horizontal asymptote', r`A line $y=L$ approached as $x\to\pm\infty$.`],
    ],
    math: [[r`p(x)=(x-c)\,q(x)+p(c),\qquad x^2-(r_1+r_2)x+r_1r_2=(x-r_1)(x-r_2)`, 'The remainder theorem and Vieta’s formulas.']],
    example: {
      title: 'Factoring a cubic',
      q: r`Factor $p(x)=x^3-6x^2+11x-6$.`,
      a: r`Try divisors of 6: $p(1)=1-6+11-6=0$, so $x-1$ is a factor. Dividing gives $x^2-5x+6=(x-2)(x-3)$. So $p(x)=(x-1)(x-2)(x-3)$.`,
    },
    pitfall: [r`$\dfrac{x^2-4}{x-2}$ has a vertical asymptote at $x=2$.`, r`The factor cancels: the function equals $x+2$ except at $x=2$, where it has a **hole**, not an asymptote.`],
    extension: ['No formula for degree five', 'There are formulas with radicals for the roots of polynomials up to degree 4, but Abel and Galois showed that none exists in general from degree 5 on. Numerical methods find such roots instead.'],
    checks: [
      { p: r`Find the remainder when $x^3-2x+5$ is divided by $x-2$.`, hint: r`Evaluate at $x=2$.`, num: 9, tol: 0, why: r`$8-4+5=9$.` },
      { p: r`What is the sum of the roots of $x^2-5x+6$?`, hint: 'Vieta.', num: 5, tol: 0, why: r`The roots are 2 and 3; $-b=5$.` },
    ],
    qs: [
      nq('application', r`How many real roots does $x^3-x$ have?`, 3, 0, r`$x(x-1)(x+1)$: $-1,0,1$.`, 'Roots'),
      nq('application', r`Find the horizontal asymptote $y=L$ of $\dfrac{3x^2+1}{x^2-4}$. What is $L$?`, 3, 0, 'Equal degrees: the ratio of leading coefficients, 3/1.', 'Horizontal asymptotes'),
      nq('application', r`How many vertical asymptotes does $\dfrac{3x^2+1}{x^2-4}$ have?`, 2, 0, r`$x^2-4=0$ at $x=\pm2$, and the numerator is not zero there.`, 'Vertical asymptotes'),
      mc('concept', r`$p(3)=0$ for a polynomial $p$. What follows?`, [
        [r`$x-3$ is a factor of $p(x)$`, 'Correct: the factor theorem.'],
        [r`$x+3$ is a factor of $p(x)$`, 'The sign is wrong.'],
        [r`$p$ has degree 3`, 'The degree is unrelated.'],
        [r`3 is the only root`, 'There may be others.'],
      ], 'Roots and linear factors correspond.', 'Factor theorem', 1),
      mc('transfer', 'The cost per item of a batch is C(n) = (500 + 2n)/n. What happens for very large batches?', [
        ['The cost per item approaches 2, the horizontal asymptote', 'Correct: the fixed cost 500 is spread thin.'],
        ['It approaches 500', 'That is the fixed cost, divided away.'],
        ['It grows without bound', 'Numerator and denominator have the same degree.'],
        ['It approaches 0', 'Each item still costs 2.'],
      ], 'Asymptotes describe long-run behaviour.', 'Rational functions'),
      mc('interpretation', 'A graphing calculator shows (x² − 4)/(x − 2) as a straight line with no break. Why?', [
        ['It equals x + 2 except at x = 2, where there is a single missing point the screen cannot show', 'Correct: a removable discontinuity (hole).'],
        ['The function is a polynomial', 'It is undefined at x = 2.'],
        ['The calculator is wrong about the asymptote', 'There is no asymptote.'],
        ['The function is undefined everywhere', 'Only at one point.'],
      ], 'Cancel common factors before looking for asymptotes.', 'Holes and asymptotes'),
    ],
  },
  {
    id: 'fm-u4-4-2',
    title: 'Exponentials and Logarithms',
    core: r`An **exponential function** $f(x)=b^x$ with base $b>0$, $b\ne1$, grows (if $b>1$) or decays (if $0<b<1$) by the same factor over every interval of the same length. The rules: $b^{x+y}=b^xb^y$, $(b^x)^y=b^{xy}$, $b^{-x}=1/b^x$, $b^0=1$.

The **logarithm** is its inverse: $\log_b y=x$ means $b^x=y$, defined for $y>0$. The rules mirror the exponent rules:

$$\log_b(xy)=\log_bx+\log_by,\qquad \log_b(x^k)=k\log_bx,\qquad \log_bx=\frac{\ln x}{\ln b}.$$

The **natural** base $e\approx2.71828$ is the limit of $(1+\frac1n)^n$, the result of compounding continuously; $\ln=\log_e$. Growth at continuous rate $k$ is $A(t)=A_0e^{kt}$.

- **Doubling time** $T_2=\ln2/k$; **half-life** $T_{1/2}=\ln2/|k|$ for decay. After $n$ half-lives a fraction $2^{-n}$ remains.
- To **solve** $b^x=c$, take logarithms: $x=\log_bc$.
- The number of decimal digits of a positive integer $N$ is $\lfloor\log_{10}N\rfloor+1$.

Logarithmic scales (decibels, pH, the Richter scale) turn multiplication into addition, so a factor of 10 becomes a step of 1.`,
    terms: [
      ['Exponential function', r`$b^x$: grows or decays by a constant factor per unit step.`],
      ['Logarithm', r`$\log_by$ is the power to which $b$ must be raised to give $y$.`],
      ['Natural logarithm', r`$\ln x=\log_ex$.`],
      ['Half-life', 'The time for a decaying quantity to halve.'],
    ],
    math: [[r`A(t)=A_0e^{kt},\qquad T_2=\frac{\ln2}{k},\qquad \log_bx=\frac{\ln x}{\ln b}`, 'Continuous growth, doubling time and change of base.']],
    example: {
      title: 'Solving for an exponent',
      q: r`An investment grows at 5% per year, compounded continuously. How long until it doubles?`,
      a: r`$e^{0.05t}=2$, so $0.05t=\ln2$ and $t=\ln2/0.05\approx13.86$ years. The “rule of 70” ($70/5=14$) is this formula with $\ln2\approx0.69$.`,
    },
    pitfall: [r`$\log(x+y)=\log x+\log y$.`, r`The product rule is $\log(xy)=\log x+\log y$. There is no simple rule for $\log(x+y)$: $\log_{10}(10+10)\approx1.30$, not 2.`],
    extension: ['Exponential versus polynomial', r`Any exponential $b^x$ with $b>1$ eventually overtakes any polynomial: $2^n>n^{100}$ for large enough $n$. This is why algorithms that take $2^n$ steps are hopeless for large inputs.`],
    checks: [
      { p: r`Compute $\log_2 1024$.`, hint: r`$2^{10}$.`, num: 10, tol: 0, why: r`$2^{10}=1024$.` },
      { p: r`Solve $3^x=81$.`, hint: r`$81=3^4$.`, num: 4, tol: 0, why: r`$x=4$.` },
    ],
    qs: [
      nq('application', 'An amount grows continuously at 5% per year. Find its doubling time in years. (3 decimal places)', 13.863, 0.0005, r`$\ln2/0.05\approx13.863$.`, 'Doubling time'),
      nq('application', r`How many decimal digits does $2^{100}$ have?`, 31, 0, r`$100\log_{10}2\approx30.10$, so $\lfloor30.10\rfloor+1=31$.`, 'Logarithms and digits'),
      nq('application', 'A substance has a half-life of 5,730 years. What fraction remains after 11,460 years?', 0.25, 1e-9, r`Two half-lives: $(1/2)^2=0.25$.`, 'Half-life'),
      mc('concept', r`Why is $\log_b0$ undefined?`, [
        [r`No power of a positive base equals 0`, r`Correct: $b^x>0$ for every real $x$.`],
        [r`Because $\log_b1=0$`, 'True but not the reason.'],
        ['Because 0 is not an integer', '0 is an integer.'],
        [r`It equals $-\infty$, which is a number`, r`$-\infty$ is not a real number; the limit as $x\to0^+$ is $-\infty$.`],
      ], 'The logarithm is the inverse of a function whose values are all positive.', 'Domain of the logarithm', 1),
      mc('transfer', 'Sound level in decibels is 10 log₁₀(I/I₀). How much louder in decibels is a sound with 100 times the intensity?', [
        ['20 dB', 'Correct: 10 · log₁₀ 100 = 20.'],
        ['100 dB', 'That confuses the factor with the decibel change.'],
        ['2 dB', 'Forgot the factor 10.'],
        ['1,000 dB', 'Not logarithmic.'],
      ], 'Logarithmic scales turn factors into steps.', 'Logarithmic scales'),
      mc('interpretation', 'A plot of a quantity on a logarithmic y-axis against time is a straight line. What does that mean?', [
        ['The quantity grows (or decays) exponentially', 'Correct: log A = log A₀ + kt is linear in t.'],
        ['It grows linearly', 'A linear quantity looks curved on a log axis.'],
        ['It is constant', 'Only if the line is flat.'],
        ['It follows a power law', 'A power law is a straight line on log–log axes.'],
      ], 'Straight on semi-log axes means exponential.', 'Exponential models'),
    ],
  },
  {
    id: 'fm-u4-4-3',
    title: 'Trigonometric Functions',
    core: r`Angles in mathematics are measured in **radians**: an angle of $\theta$ radians cuts an arc of length $\theta$ on the unit circle. A full turn is $2\pi$, so $180^\circ=\pi$ and $1^\circ=\pi/180$.

On the **unit circle**, the point at angle $\theta$ from the positive $x$-axis is $(\cos\theta,\sin\theta)$. This defines sine and cosine for every real $\theta$, extends the right-triangle ratios (“opposite over hypotenuse”), and gives $\tan\theta=\sin\theta/\cos\theta$.

Key facts:

- **Pythagorean identity** $\sin^2\theta+\cos^2\theta=1$.
- Exact values: $\sin\frac\pi6=\frac12$, $\sin\frac\pi4=\frac{\sqrt2}2$, $\sin\frac\pi3=\frac{\sqrt3}2$, and the reverse for cosine.
- Signs by quadrant, and symmetries: $\sin(-\theta)=-\sin\theta$, $\cos(-\theta)=\cos\theta$, $\sin(\pi-\theta)=\sin\theta$.
- **Addition formulas** $\sin(a+b)=\sin a\cos b+\cos a\sin b$, $\cos(a+b)=\cos a\cos b-\sin a\sin b$, giving $\sin2\theta=2\sin\theta\cos\theta$.
- **Period:** sine and cosine repeat every $2\pi$; $A\sin(\omega x+\varphi)$ has amplitude $|A|$ and period $2\pi/\omega$.

Radians are not a convention for its own sake: only in radians is $\frac{d}{dx}\sin x=\cos x$ and $\sin x\approx x$ for small $x$.`,
    terms: [
      ['Radian', 'The angle that cuts an arc equal to the radius.'],
      ['Unit circle', r`$(\cos\theta,\sin\theta)$ is the point at angle $\theta$.`],
      ['Period', 'The length after which a function repeats.'],
      ['Amplitude', r`Half the distance between the maximum and minimum: $|A|$ for $A\sin x$.`],
    ],
    math: [[r`\sin^2\theta+\cos^2\theta=1,\qquad \sin(a+b)=\sin a\cos b+\cos a\sin b,\qquad T=\frac{2\pi}{\omega}`, 'The Pythagorean identity, the addition formula and the period of sin(ωx).']],
    example: {
      title: 'An exact value from an addition formula',
      q: r`Find $\sin75^\circ$ exactly.`,
      a: r`$\sin(45^\circ+30^\circ)=\frac{\sqrt2}2\cdot\frac{\sqrt3}2+\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt6+\sqrt2}4\approx0.9659$.`,
    },
    pitfall: [r`$\sin(a+b)=\sin a+\sin b$.`, r`Sine is not linear: $\sin(\frac\pi2+\frac\pi2)=\sin\pi=0$, but $\sin\frac\pi2+\sin\frac\pi2=2$. Use the addition formula.`],
    extension: ['Fourier’s idea', 'Almost any periodic signal (a musical note, a heartbeat trace, an alternating current) is a sum of sines and cosines of different frequencies. This is the basis of audio compression and spectral analysis.'],
    checks: [
      { p: r`Find $\sin(\pi/6)$.`, hint: r`$30^\circ$.`, num: 0.5, tol: 1e-9, why: r`$\sin30^\circ=\frac12$.` },
      { p: r`Convert $135^\circ$ to radians. (4 decimal places)`, hint: r`Multiply by $\pi/180$.`, num: 2.3562, tol: 0.0005, why: r`$135\pi/180=3\pi/4\approx2.3562$.` },
    ],
    qs: [
      nq('application', r`Find $\cos(2\pi/3)$.`, -0.5, 1e-9, r`$120^\circ$ is in the second quadrant: $-\cos60^\circ=-\frac12$.`, 'Unit circle'),
      nq('application', r`Find the period of $\sin(3x)$. (4 decimal places)`, 2.0944, 0.0005, r`$2\pi/3\approx2.0944$.`, 'Period'),
      nq('application', r`Evaluate $\sin^2(1.2)+\cos^2(1.2)$.`, 1, 1e-9, 'The Pythagorean identity holds for every angle.', 'Pythagorean identity'),
      mc('concept', 'Why is sin x ≈ x for small x only when x is in radians?', [
        ['In radians, the arc length on the unit circle equals the angle, and for small angles the arc and the height are nearly equal', 'Correct.'],
        ['Because degrees are not real numbers', 'They are; the scale differs.'],
        ['It is true in degrees too', 'sin 1° ≈ 0.01745, not 1.'],
        ['Because sine is linear', 'It is not.'],
      ], 'Radians make the calculus of trigonometric functions clean.', 'Radians', 1),
      mc('transfer', 'A tide rises and falls with a period of about 12.4 hours. Modelled as A sin(ωt), what is ω (per hour)?', [
        ['2π/12.4 ≈ 0.507', 'Correct: period = 2π/ω.'],
        ['12.4', 'That is the period itself.'],
        ['12.4/2π ≈ 1.97', 'Inverted.'],
        ['1/12.4 ≈ 0.081', 'That is the frequency in cycles per hour, not the angular frequency.'],
      ], 'Angular frequency ω = 2π/period.', 'Period'),
      mc('interpretation', 'A sound wave is 3 sin(440 · 2πt). What do 3 and 440 describe?', [
        ['Amplitude 3 and frequency 440 cycles per second', 'Correct: the period is 1/440 s.'],
        ['Frequency 3 and amplitude 440', 'Swapped.'],
        ['Period 3 and amplitude 440', 'The period is 1/440 s.'],
        ['Phase 3 and period 440', 'There is no phase shift.'],
      ], 'Read amplitude and frequency from the formula.', 'Amplitude and frequency'),
    ],
  },
  {
    id: 'fm-u4-4-4',
    title: 'Sequences and Series Notation',
    core: r`A **sequence** is a list $a_1,a_2,a_3,\dots$, given by a formula ($a_n=n^2$) or a **recurrence** ($a_{n+1}=2a_n$, $a_1=3$). **Sigma notation** writes sums compactly:

$$\sum_{k=1}^n a_k=a_1+a_2+\dots+a_n.$$

The index is a dummy variable ($\sum_{k=1}^5k=\sum_{j=1}^5j$); sums are linear, $\sum(ca_k+b_k)=c\sum a_k+\sum b_k$; and shifting the index changes the limits.

Two families have closed forms:

- **arithmetic**: $a_n=a_1+(n-1)d$, with sum $\frac{n}{2}(a_1+a_n)$ (pair the first and last terms, as Gauss did);
- **geometric**: $a_n=ar^{n-1}$, with sum $a\frac{1-r^n}{1-r}$ for $r\ne1$.

For $|r|<1$, $r^n\to0$, so the infinite geometric series converges: $\sum_{k=0}^\infty ar^k=\frac a{1-r}$. Useful standard sums: $\sum_{k=1}^n k=\frac{n(n+1)}2$, $\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}6$, $\sum_{k=1}^n(2k-1)=n^2$; each is proved by induction (Topic 1.5).`,
    terms: [
      ['Sequence', 'An ordered list of numbers indexed by n.'],
      ['Recurrence', 'A rule giving each term from earlier ones.'],
      ['Arithmetic sequence', 'Constant difference between terms.'],
      ['Geometric series', r`$\sum ar^k$; converges to $a/(1-r)$ when $|r|<1$.`],
    ],
    math: [[r`\sum_{k=0}^{n-1}ar^k=a\,\frac{1-r^n}{1-r},\qquad \sum_{k=0}^\infty ar^k=\frac a{1-r}\ (|r|<1)`, 'Finite and infinite geometric sums.']],
    example: {
      title: 'A repeating decimal as a geometric series',
      q: r`Write $0.\overline{3}$ as a series and sum it.`,
      a: r`$0.333\ldots=\sum_{k=1}^\infty3\cdot10^{-k}=\frac{3/10}{1-1/10}=\frac13$. Every repeating decimal is a geometric series (Topic 3.2).`,
    },
    pitfall: [r`$\sum_{k=1}^n(a_kb_k)=\Big(\sum_{k=1}^n a_k\Big)\Big(\sum_{k=1}^n b_k\Big)$.`, r`Sums split over addition, not multiplication: $\sum_{k=1}^2k\cdot k=5$, but $(1+2)(1+2)=9$.`],
    extension: ['Zeno and convergence', r`Zeno argued a runner never finishes because they must first cover half the distance, then a quarter, and so on. The series $\frac12+\frac14+\frac18+\dots=1$ shows infinitely many steps can add up to a finite total.`],
    checks: [
      { p: r`Compute $\sum_{k=1}^{5}k^2$.`, hint: r`$1+4+9+16+25$.`, num: 55, tol: 0, why: r`$55$, or $\frac{5\cdot6\cdot11}6$.` },
      { p: r`The arithmetic sequence $3,7,11,\dots$: find its 7th term.`, hint: r`$a_n=a_1+(n-1)d$.`, num: 27, tol: 0, why: r`$3+6\cdot4=27$.` },
    ],
    qs: [
      nq('application', r`Compute $\sum_{k=0}^{9}3\cdot2^k$.`, 3069, 0, r`$3(2^{10}-1)=3\cdot1023=3069$.`, 'Geometric sums'),
      nq('application', r`Compute $\sum_{k=0}^{\infty}(1/3)^k$.`, 1.5, 1e-9, r`$\frac1{1-1/3}=\frac32$.`, 'Infinite geometric series'),
      nq('application', r`Compute $\sum_{k=1}^{12}(2k-1)$.`, 144, 0, r`The sum of the first 12 odd numbers is $12^2=144$.`, 'Standard sums'),
      mc('concept', r`Which equals $\sum_{k=1}^{n}k$?`, [
        [r`$\sum_{j=0}^{n-1}(j+1)$`, 'Correct: shifting the index by one.'],
        [r`$\sum_{k=0}^{n}(k+1)$`, r`That has one extra term, $n+1$.`],
        [r`$\big(\sum_{k=1}^n1\big)^2$`, r`That is $n^2$.`],
        [r`$n\sum_{k=1}^nk$`, 'That multiplies the sum by n.'],
      ], 'Shift the index and the limits together.', 'Sigma notation', 1),
      mc('transfer', 'A ball dropped from 2 m bounces back to half its height each time. What total distance does it travel?', [
        ['6 m', 'Correct: 2 + 2(1 + 0.5 + 0.25 + …) = 2 + 2 · 2 = 6.'],
        ['4 m', 'That forgets the trips up or down.'],
        ['Infinite', 'The geometric series converges.'],
        ['3 m', 'Too small.'],
      ], 'Infinitely many bounces, finite distance.', 'Geometric series'),
      mc('interpretation', 'A loan balance follows b(n+1) = 1.01 b(n) − 200. What kind of description is this?', [
        ['A recurrence: each month’s balance from the previous one', 'Correct: it can be solved with a geometric sum.'],
        ['An arithmetic sequence', 'The factor 1.01 makes it not arithmetic.'],
        ['A closed formula', 'It refers to the previous term.'],
        ['An infinite series', 'It is a sequence of balances.'],
      ], 'Recurrences describe step-by-step processes.', 'Recurrences'),
    ],
  },
];
