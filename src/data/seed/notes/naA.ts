import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Numerical Analysis Units 1–2: error and floating point, and root finding. */
export const naA: NoteSpec[] = [
  {
    id: 'na-u1-1-1',
    title: 'Floating-Point Arithmetic',
    core: r`A computer stores a real number in **floating point**: a sign, a significand with a fixed number of digits, and an exponent,
$$x=\pm(1.b_1b_2\dots b_{p-1})_2\times2^{e}.$$
The number $p$ of significant bits is the **precision**. IEEE double precision has $p=53$ and exponents from $-1022$ to $1023$; single precision has $p=24$.

**Machine epsilon.** The gap between 1 and the next larger float is $\varepsilon_{\text{mach}}=2^{1-p}$; in double precision $2^{-52}\approx2.22\times10^{-16}$. Rounding to nearest makes a relative error of at most the **unit round-off** $u=2^{-p}$:
$$\mathrm{fl}(x)=x(1+\delta),\qquad|\delta|\le u.$$
So double precision carries about $53\log_{10}2\approx15.95$ significant decimal digits.

**Spacing grows with size.** Between $2^e$ and $2^{e+1}$ the floats are evenly spaced, $2^{e+1-p}$ apart. Floats are dense near 0 and sparse far out: in $[8,16)$ double-precision numbers are $2^{-49}\approx1.78\times10^{-15}$ apart.

**Arithmetic.** Each operation is exact and then rounded: $\mathrm{fl}(a+b)=(a+b)(1+\delta)$. Addition stays commutative but is no longer associative, and $0.1$ has no finite binary expansion, so $0.1+0.2$ is not exactly $0.3$ in double precision.`,
    terms: [
      ['Floating-point number', 'A number stored as sign × significand × base^exponent with a fixed number of digits.'],
      ['Precision p', 'The number of significant digits (bits) in the significand; 53 in double precision.'],
      ['Machine epsilon', 'The gap between 1 and the next float, 2^(1−p).'],
      ['Unit round-off', 'The largest relative error of rounding to nearest, u = 2^(−p).'],
      ['Overflow and underflow', 'Results too large or too small in magnitude for the exponent range.'],
    ],
    math: [
      [r`\mathrm{fl}(x)=x(1+\delta),\ |\delta|\le2^{-p}`, 'The rounding model.'],
      [r`\varepsilon_{\text{mach}}=2^{1-p}`, 'Machine epsilon.'],
    ],
    example: {
      title: 'A toy number system',
      q: r`Numbers $1.b_1b_2\times2^e$ in binary with $e\in\{-1,0,1\}$. How many positive numbers are there, and what is the gap just above 1?`,
      a: r`Each exponent gives the four significands $1.00,1.01,1.10,1.11$, so there are $3\times4=12$ positive numbers. Above 1 the next is $1.01_2=1.25$, a gap of $2^{-2}$: machine epsilon with $p=3$.`,
    },
    pitfall: ['“Machine epsilon is the smallest positive float.”', 'It is the relative spacing near 1. The smallest positive double is about 4.9 × 10⁻³²⁴, far smaller.'],
    extension: ['Fused multiply–add', 'Modern hardware computes ab + c with a single rounding, which halves the error of dot products and makes some algorithms exact.'],
    checks: [
      { p: 'How many significands 1.b₁b₂ are there in the toy system with two fraction bits?', hint: 'Each bit is 0 or 1.', num: 4, tol: 0, why: '2² = 4 significands: 1.00, 1.01, 1.10, 1.11.' },
      { p: 'In double precision (p = 53), how far apart are neighbouring floats in [8, 16)? Give the gap × 10¹⁵.', hint: r`The gap is $2^{e+1-p}$ with $e=3$.`, num: 1.776, tol: 0.002, why: r`$2^{3+1-53}=2^{-49}\approx1.776\times10^{-15}$.` },
    ],
    qs: [
      nq('application', 'What is the unit round-off 2^(−p) of single precision (p = 24)? Give it × 10⁸.', 5.96, 0.01, r`$2^{-24}\approx5.96\times10^{-8}$.`, 'Unit round-off'),
      nq('application', 'Rounding 2/3 to three significant decimal digits gives 0.667. What is the relative error, × 10⁴?', 5, 0.01, r`$|0.667-2/3|/(2/3)=(1/3000)/(2/3)=0.0005$.`, 'Relative error'),
      nq('application', 'The toy system 1.b₁b₂ × 2^e has e ∈ {−1, 0, 1}. How many positive numbers does it contain?', 12, 0, 'Three exponents times four significands.', 'Floating-point sets'),
      mc('concept', 'Why is 0.1 + 0.2 not exactly 0.3 in double precision?', [
        ['0.1, 0.2 and 0.3 have no finite binary expansions, so each is rounded', 'Correct.'],
        ['The hardware adds incorrectly', 'The addition is correctly rounded; the inputs were already rounded.'],
        ['Double precision has only 7 digits', 'It has about 16.'],
        ['Addition of floats is not commutative', 'It is commutative; it is not associative.'],
      ], 'Rounding happens when the decimal constants are stored, before any arithmetic.', 'Representation error'),
      mc('transfer', 'A loop adds 0.1 to a counter ten million times. Why might the result differ from 1,000,000 by much more than one unit round-off?', [
        ['Each of the ten million additions is rounded, and the errors accumulate', 'Correct.'],
        ['Ten million exceeds the exponent range', 'It is far inside it.'],
        ['0.1 is stored exactly', 'It is not.'],
        ['Loops run in single precision', 'Nothing says so.'],
      ], 'Many rounded operations add up their errors; compensated (Kahan) summation reduces that.', 'Accumulated round-off'),
      mc('interpretation', 'A program prints 1 + 1e−17 == 1 as true. What does that show?', [
        ['1e−17 is below half of machine epsilon, so the sum rounds back to 1', 'Correct.'],
        ['1e−17 underflows to zero', 'It is a normal double; only the sum rounds.'],
        ['The comparison is wrong', 'It is correct for the rounded sum.'],
        ['Floats cannot store 1', '1 is exact.'],
      ], 'Near 1, floats are 2.2 × 10⁻¹⁶ apart, so smaller additions vanish.', 'Machine epsilon'),
    ],
  },
  {
    id: 'na-u1-1-2',
    title: 'Round-off and Truncation Error',
    core: r`Two kinds of error enter almost every computation.

**Truncation error** comes from replacing an infinite or exact process by a finite one: stopping a Taylor series, using a step $h>0$ instead of a limit. It exists even in exact arithmetic. For example
$$e^{0.1}\approx1+0.1+\tfrac{0.1^2}{2}=1.105,$$
whose truncation error is $e^{0.1}-1.105\approx1.709\times10^{-4}$; the next term $0.1^3/6\approx1.67\times10^{-4}$ predicts it well.

**Round-off error** comes from storing and computing with finite precision. It is tiny per operation, but it grows when nearly equal numbers are subtracted (**cancellation**).

**Measuring error.** For an approximation $\tilde x$ of $x$, the **absolute error** is $|\tilde x-x|$ and the **relative error** $|\tilde x-x|/|x|$. Approximating $\pi$ by $3.14$ has absolute error $1.593\times10^{-3}$.

**The trade-off.** The forward difference $\big(f(x+h)-f(x)\big)/h$ has truncation error about $\tfrac h2|f''|$, which falls with $h$, and round-off error about $\varepsilon/h$, which grows. Their sum
$$E(h)\approx\frac{Mh}{2}+\frac{\varepsilon}{h}$$
is smallest at $h^*=\sqrt{2\varepsilon/M}$, near $10^{-8}$ in double precision: making $h$ smaller beyond that makes the answer worse.`,
    terms: [
      ['Truncation error', 'Error from cutting off an infinite or limiting process; present even in exact arithmetic.'],
      ['Round-off error', 'Error from finite-precision storage and arithmetic.'],
      ['Absolute error', '|approximation − true value|.'],
      ['Relative error', 'Absolute error divided by |true value|.'],
      ['Cancellation', 'Loss of significant digits when subtracting nearly equal numbers.'],
    ],
    math: [
      [r`E(h)\approx\frac{Mh}{2}+\frac{\varepsilon}{h},\quad h^*=\sqrt{2\varepsilon/M}`, 'Total error of a forward difference.'],
      [r`\frac{|\tilde x-x|}{|x|}`, 'Relative error.'],
    ],
    example: {
      title: 'A difference quotient',
      q: r`Estimate $\frac{d}{dx}e^x$ at $0$ with $h=0.1$ by a forward difference. How large is the error?`,
      a: r`$(e^{0.1}-1)/0.1=1.05171$; the true value is 1, so the error is $0.0517$, close to $h/2=0.05$: almost all truncation.`,
    },
    pitfall: ['“The smaller h is, the better the difference quotient.”', 'Below about √ε the round-off term ε/h dominates, and the estimate gets worse as h shrinks.'],
    extension: ['Complex-step derivative', 'For real-analytic f, Im f(x + ih)/h has no subtraction, so h can be 10⁻²⁰⁰ and the derivative is correct to machine precision.'],
    checks: [
      { p: 'What is the truncation error e^0.1 − 1.105, × 10⁴?', hint: 'e^0.1 = 1.1051709…', num: 1.709, tol: 0.001, why: r`$1.1051709-1.105=1.709\times10^{-4}$.` },
      { p: 'What is the absolute error of 3.14 as an approximation of π, × 10³?', hint: 'π = 3.14159…', num: 1.593, tol: 0.001, why: r`$\pi-3.14=0.0015927$.` },
    ],
    qs: [
      nq('application', 'Estimate the derivative of e^x at 0 by (e^0.1 − 1)/0.1. What is the error (estimate − 1)?', 0.0517, 0.0001, r`$1.051709-1=0.0517$.`, 'Truncation error'),
      nq('application', 'With M = 1 and ε = 2⁻⁵², what step h* = √(2ε/M) minimises the forward-difference error? Give h* × 10⁸.', 2.107, 0.005, r`$\sqrt{2^{-51}}=2^{-25.5}\approx2.107\times10^{-8}$.`, 'Optimal step'),
      nq('application', 'What is the relative error of 1.105 as an approximation of e^0.1, × 10⁴?', 1.547, 0.002, r`$1.709\times10^{-4}/1.10517=1.547\times10^{-4}$.`, 'Relative error'),
      mc('concept', 'Which error would remain if the computer had infinite precision?', [
        ['Truncation error', 'Correct: it comes from the method, not the arithmetic.'],
        ['Round-off error', 'Infinite precision removes it.'],
        ['Both', 'Round-off would vanish.'],
        ['Neither', 'A finite method still truncates.'],
      ], 'Truncation is a property of the formula; round-off of the arithmetic.', 'Error sources'),
      mc('transfer', 'A physicist computes 1 − cos x for x = 10⁻⁸ and gets 0. What went wrong, and what is the fix?', [
        ['Cancellation: cos x rounds to 1; use 2 sin²(x/2) instead', 'Correct.'],
        ['Truncation: use more Taylor terms of cos', 'The library cos is accurate; the subtraction loses everything.'],
        ['Overflow', 'Nothing is large.'],
        ['The true value is 0', 'It is about 5 × 10⁻¹⁷.'],
      ], 'Rewrite to avoid subtracting nearly equal numbers.', 'Cancellation'),
      mc('interpretation', 'A plot of forward-difference error against h on log axes is V-shaped. What do the two arms show?', [
        ['The right arm is truncation (∝ h), the left arm round-off (∝ 1/h)', 'Correct.'],
        ['Both arms are truncation error', 'Truncation does not grow as h shrinks.'],
        ['The left arm is a bug', 'It is the expected round-off.'],
        ['The right arm is round-off', 'It is reversed.'],
      ], 'The minimum sits where the two error sources balance.', 'Error trade-off'),
    ],
  },
  {
    id: 'na-u1-1-3',
    title: 'Conditioning and Stability',
    core: r`Two questions decide whether a computed answer can be trusted: is the **problem** sensitive, and is the **algorithm** careful?

**Conditioning** is a property of the problem. The relative **condition number** of evaluating $f$ at $x$ is
$$\kappa(x)=\left|\frac{x\,f'(x)}{f(x)}\right|,$$
the factor by which a relative change in the input is magnified in the output. For example:
- $\sqrt x$: $\kappa=\tfrac12$ everywhere, well conditioned;
- $e^x$: $\kappa=|x|$;
- $x-1$: $\kappa=|x/(x-1)|$, which is $101$ at $x=1.01$ and grows without bound as $x\to1$.

For a linear system $Ax=b$ the condition number is $\kappa(A)=\|A\|\|A^{-1}\|$.

**Stability** is a property of the algorithm. An algorithm is **backward stable** if its answer is the exact answer for slightly perturbed data. Then the error is at most about $\kappa\cdot u$:
$$\text{relative error}\lesssim\kappa\times\text{relative perturbation}.$$
An ill-conditioned problem loses digits whatever the algorithm; an unstable algorithm loses digits even on a well-conditioned problem.

**Example.** The roots of $x^2-10^8x+1$ are well conditioned, but the formula $(b-\sqrt{b^2-4c})/2$ for the small root cancels. Computing the large root first and using $x_1x_2=c$ is stable.`,
    terms: [
      ['Condition number', 'The magnification of relative input error into relative output error, a property of the problem.'],
      ['Well-conditioned', 'Having a small condition number.'],
      ['Ill-conditioned', 'Having a large condition number: small data changes cause large answer changes.'],
      ['Backward stable', 'Giving the exact answer to a slightly perturbed problem.'],
      ['Unstable algorithm', 'One that amplifies round-off beyond what the conditioning explains.'],
    ],
    math: [
      [r`\kappa(x)=\left|\frac{xf'(x)}{f(x)}\right|`, 'Relative condition number of f at x.'],
      [r`\kappa(A)=\|A\|\,\|A^{-1}\|`, 'Condition number of a matrix.'],
    ],
    example: {
      title: 'Subtracting 1',
      q: r`Evaluate $f(x)=x-1$ at $x=1.01$. What is $\kappa$, and what does it mean?`,
      a: r`$\kappa=1.01/0.01=101$: a relative error of $10^{-16}$ in $x$ can become about $10^{-14}$ in the answer. Two digits are lost by the problem itself.`,
    },
    pitfall: ['“A bad answer means the algorithm is bad.”', 'If the problem is ill-conditioned, even a perfect algorithm loses digits; check κ before blaming the method.'],
    extension: ['Wilkinson’s polynomial', 'The roots of (x − 1)(x − 2)…(x − 20) move by several units when one coefficient changes by 2⁻²³: root finding from coefficients can be badly conditioned.'],
    checks: [
      { p: 'What is the condition number of f(x) = √x?', hint: r`$xf'/f$.`, num: 0.5, tol: 0.001, why: r`$x\cdot\frac{1}{2\sqrt x}/\sqrt x=\tfrac12$.` },
      { p: 'What is the condition number of f(x) = x − 1 at x = 1.01?', hint: r`$|x/(x-1)|$.`, num: 101, tol: 0.01, why: r`$1.01/0.01=101$.` },
    ],
    qs: [
      nq('application', 'What is the condition number of e^x at x = 3?', 3, 0.001, r`$\kappa=|x|=3$.`, 'Condition numbers'),
      nq('application', 'What is the condition number of ln x at x = 1.1?', 10.49, 0.01, r`$\kappa=1/|\ln x|=1/0.09531=10.49$.`, 'Condition numbers'),
      nq('application', 'What is the condition number of tan x at x = 1.5?', 21.26, 0.02, r`$\kappa=x\sec^2x/\tan x=2x/\sin2x=3/\sin3=21.26$.`, 'Condition numbers'),
      mc('concept', 'What is the difference between conditioning and stability?', [
        ['Conditioning belongs to the problem, stability to the algorithm', 'Correct.'],
        ['They are the same thing', 'They are separate questions.'],
        ['Conditioning belongs to the algorithm', 'It is reversed.'],
        ['Stability concerns only overflow', 'It concerns error growth in general.'],
      ], 'A stable algorithm on a well-conditioned problem gives an accurate answer.', 'Conditioning vs stability'),
      mc('transfer', 'Solving Ax = b with κ(A) ≈ 10¹⁰ in double precision by a backward-stable method. How many correct digits can you expect?', [
        ['About 6 (16 minus 10)', 'Correct.'],
        ['About 16', 'The conditioning costs about 10 digits.'],
        ['None', 'Some digits survive.'],
        ['About 10', 'That is the number lost.'],
      ], 'Relative error ≲ κ·u ≈ 10¹⁰ × 10⁻¹⁶ = 10⁻⁶.', 'Digits lost'),
      mc('interpretation', 'Two algorithms for the same well-conditioned problem give 1.0000 and 1.4. What does that suggest?', [
        ['The second algorithm is probably unstable', 'Correct.'],
        ['The problem is ill-conditioned', 'Well-conditioned problems do not allow such a spread from a stable method.'],
        ['Both are equally reliable', 'They cannot both be close.'],
        ['The first one must be wrong', 'The discrepancy points at the less careful method.'],
      ], 'On a well-conditioned problem a large error points to the algorithm.', 'Stability'),
    ],
  },
  {
    id: 'na-u1-1-4',
    title: 'Error Propagation',
    core: r`Measured data carry uncertainty, and formulas pass it on. To first order (a Taylor expansion), a small error $\delta x$ in $x$ gives
$$\delta f\approx|f'(x)|\,\delta x.$$
For several inputs, the worst-case bound adds the contributions:
$$\delta f\lesssim\sum_i\left|\frac{\partial f}{\partial x_i}\right|\delta x_i.$$

**Rules that follow.**
- Sums and differences: **absolute** errors add, $\delta(x\pm y)\le\delta x+\delta y$.
- Products and quotients: **relative** errors add, $\frac{\delta(xy)}{|xy|}\le\frac{\delta x}{|x|}+\frac{\delta y}{|y|}$.
- Powers: $\frac{\delta(x^n)}{|x^n|}\approx|n|\frac{\delta x}{|x|}$; a square root halves the relative error.

**Independent errors.** If the input errors are independent and random, they partly cancel, and the root-sum-square
$$\delta f\approx\sqrt{\textstyle\sum_i\big(\partial_if\,\delta x_i\big)^2}$$
is the usual estimate: relative errors of 3% and 4% in a product give about 5%, not 7%.

**Subtraction is dangerous.** If $a=1\pm0.001$ and $b=0.98\pm0.001$, then $a-b=0.02\pm0.002$: a 0.1% input error becomes a 10% output error. This is cancellation again, now with measurement error.`,
    terms: [
      ['Linear error propagation', 'Estimating the output error from derivatives: δf ≈ |f′|δx.'],
      ['Worst-case bound', 'Adding the absolute values of all error contributions.'],
      ['Root-sum-square', 'Combining independent errors by the square root of the sum of squares.'],
      ['Relative error', 'Error divided by the size of the quantity.'],
      ['Significant figures', 'The digits of a measurement that carry information.'],
    ],
    math: [
      [r`\delta f\approx\sum_i\left|\partial_if\right|\delta x_i`, 'Worst-case first-order error.'],
      [r`\frac{\delta(xy)}{|xy|}\approx\frac{\delta x}{|x|}+\frac{\delta y}{|y|}`, 'Relative errors add in products.'],
    ],
    example: {
      title: 'A cube',
      q: r`A side is measured as $x=2.0\pm0.01$. What is the uncertainty in the volume $x^3$?`,
      a: r`$\delta V\approx3x^2\delta x=3\cdot4\cdot0.01=0.12$, so $V=8.00\pm0.12$: a 0.5% length error gives a 1.5% volume error.`,
    },
    pitfall: ['“Relative errors add in a difference.”', 'In a difference the absolute errors add; dividing by a small difference can make the relative error enormous.'],
    extension: ['Monte Carlo propagation', 'When f is far from linear over the error range, simulate: sample the inputs from their error distributions and look at the spread of f.'],
    checks: [
      { p: 'x = 2.0 ± 0.01. What is the first-order uncertainty in x³?', hint: r`$3x^2\delta x$.`, num: 0.12, tol: 0.0001, why: r`$3\cdot4\cdot0.01=0.12$.` },
      { p: 'A rectangle measures 10 ± 0.1 by 5 ± 0.1. What is the worst-case relative error of its area?', hint: 'Relative errors add.', num: 0.03, tol: 0.0001, why: r`$0.1/10+0.1/5=0.01+0.02=0.03$.` },
    ],
    qs: [
      nq('application', 'a = 3.2 ± 0.05 and b = 1.1 ± 0.03. What is the worst-case uncertainty in a − b?', 0.08, 0.0001, 'Absolute errors add: 0.05 + 0.03.', 'Differences'),
      nq('application', 'Two independent relative errors of 3% and 4% enter a product. What is the root-sum-square relative error (as a decimal)?', 0.05, 0.0001, r`$\sqrt{0.03^2+0.04^2}=0.05$.`, 'Independent errors'),
      nq('application', 'x = π/3 is known to ±0.01. What is the first-order uncertainty in sin x?', 0.005, 0.0001, r`$|\cos(\pi/3)|\cdot0.01=0.005$.`, 'Linear propagation'),
      mc('concept', 'Why does the first-order rule δf ≈ |f′|δx work?', [
        ['For small δx, f is close to its tangent line', 'Correct.'],
        ['Because f is always linear', 'It need not be.'],
        ['Because errors are always random', 'The rule is deterministic.'],
        ['It is exact for every f', 'Only to first order.'],
      ], 'It is the first term of the Taylor expansion.', 'Linearisation'),
      mc('transfer', 'A speed is computed as distance/time with distance ±1% and time ±2%. What is the worst-case relative error of the speed?', [
        ['3%', 'Correct: relative errors add in a quotient.'],
        ['1%', 'Both errors contribute.'],
        ['2%', 'Both errors contribute.'],
        ['0.5%', 'Errors do not divide.'],
      ], 'Quotients behave like products for relative errors.', 'Quotients'),
      mc('interpretation', 'Two readings 1.000 ± 0.001 and 0.980 ± 0.001 are subtracted. What does the 10% relative error of the difference reveal?', [
        ['Subtracting close numbers amplifies relative error', 'Correct.'],
        ['The instruments are faulty', 'Each is accurate to 0.1%.'],
        ['The arithmetic is wrong', 'The arithmetic is exact.'],
        ['Relative errors always add in differences', 'Absolute errors add; the small result inflates the relative error.'],
      ], 'Absolute error 0.002 over a difference of 0.02 is 10%.', 'Cancellation'),
    ],
  },
  {
    id: 'na-u2-2-1',
    title: 'Bisection',
    core: r`If $f$ is continuous and $f(a)$, $f(b)$ have opposite signs, the intermediate value theorem guarantees a root in $[a,b]$. **Bisection** keeps such a **bracket** and halves it:
1. compute the midpoint $m=(a+b)/2$;
2. if $f(m)$ has the sign of $f(a)$, replace $a$ by $m$; otherwise replace $b$ by $m$;
3. stop when $b-a$ is below the tolerance.

**Example.** For $f(x)=x^2-2$ on $[1,2]$: $f(1.5)=0.25>0$, so the root is in $[1,1.5]$; $f(1.25)=-0.4375<0$, so it is in $[1.25,1.5]$; the next midpoint is $1.375$.

**Convergence.** After $n$ steps the bracket has length $(b-a)/2^n$, so reaching a tolerance $\tau$ takes
$$n=\left\lceil\log_2\frac{b-a}{\tau}\right\rceil$$
steps: 20 steps shrink a unit interval below $10^{-6}$. The error roughly halves each step, which is **linear convergence with rate ½**: about one decimal digit every 3.3 steps.

**Strengths and limits.** Bisection always converges once a bracket is found and needs only signs of $f$. It is slow, it cannot find a root where $f$ does not change sign (such as $x^2$ at 0), and it does not generalise to several variables.`,
    terms: [
      ['Bracket', 'An interval [a, b] with f(a) and f(b) of opposite signs.'],
      ['Intermediate value theorem', 'A continuous function that changes sign on an interval has a root there.'],
      ['Midpoint', 'm = (a + b)/2, the next evaluation point.'],
      ['Tolerance', 'The bracket length at which the iteration stops.'],
      ['Linear convergence', 'The error shrinks by a fixed factor each step; ½ for bisection.'],
    ],
    math: [
      [r`|x_n-x^*|\le\frac{b-a}{2^{n}}`, 'Error after n halvings (taking the midpoint of the final bracket halves it again).'],
      [r`n=\left\lceil\log_2\frac{b-a}{\tau}\right\rceil`, 'Steps needed for tolerance τ.'],
    ],
    example: {
      title: 'A cubic',
      q: r`Bisect $f(x)=x^3-x-2$ on $[1,2]$. What are the first three midpoints?`,
      a: r`$f(1)=-2$, $f(2)=4$. $f(1.5)=-0.125$, so keep $[1.5,2]$; $f(1.75)=1.609$, so keep $[1.5,1.75]$; the third midpoint is $1.625$.`,
    },
    pitfall: ['“Bisection finds every root in the interval.”', 'It finds one root of a sign change; an even number of roots inside may show no sign change at all.'],
    extension: ['Brent’s method', 'Library root finders such as Brent’s method keep a bisection bracket for safety but take faster secant or interpolation steps when they are reliable.'],
    checks: [
      { p: 'Bisect x² − 2 on [1, 2]. What is the third midpoint?', hint: 'Midpoints 1.5, then 1.25, then …', num: 1.375, tol: 0.0001, why: r`Brackets $[1,1.5]$ then $[1.25,1.5]$; midpoint $1.375$.` },
      { p: 'How many bisection steps shrink a bracket of length 1 below 10⁻⁶?', hint: r`$2^n\ge10^6$.`, num: 20, tol: 0, why: r`$2^{20}=1048576>10^6>2^{19}$.` },
    ],
    qs: [
      nq('application', 'Bisection starts on [0, 4]. What is the bracket length after 10 steps?', 0.00390625, 0.000001, r`$4/2^{10}=0.00390625$.`, 'Bracket length'),
      nq('application', 'How many steps take [0, 1] to a bracket no longer than 10⁻³?', 10, 0, r`$2^{-10}\approx0.000977\le10^{-3}<2^{-9}$.`, 'Step count'),
      nq('application', 'Bisect x³ − x − 2 on [1, 2]. What is the third midpoint?', 1.625, 0.0001, r`$f(1.5)<0$, $f(1.75)>0$, so the third midpoint is $1.625$.`, 'Bisection steps'),
      mc('concept', 'What guarantees that bisection converges?', [
        ['Continuity and a sign change, by the intermediate value theorem', 'Correct.'],
        ['A good starting guess', 'Bisection needs a bracket, not a guess.'],
        ['A non-zero derivative', 'Derivatives are not used.'],
        ['Convexity of f', 'Not needed.'],
      ], 'Each halving keeps a sign change, so a root stays inside.', 'Bracketing'),
      mc('transfer', 'A root finder must never fail, even on a badly behaved but continuous function, and speed matters little. Which method fits?', [
        ['Bisection', 'Correct: guaranteed once bracketed.'],
        ['Newton’s method from a fixed guess', 'Newton can diverge.'],
        ['The secant method', 'It can diverge too.'],
        ['Fixed-point iteration with any g', 'Convergence depends on g′.'],
      ], 'Reliability is bisection’s strength.', 'Choosing a method'),
      mc('interpretation', 'Bisection on f(x) = 1/x over [−1, 2] “converges” to 0. What happened?', [
        ['f changes sign across a pole, not a root; continuity fails', 'Correct.'],
        ['0 is a root of 1/x', '1/x is never 0.'],
        ['Round-off error', 'The logic, not the arithmetic, fails.'],
        ['The tolerance was too large', 'Any tolerance gives the same point.'],
      ], 'The theorem needs continuity on the bracket.', 'Hypotheses'),
    ],
  },
  {
    id: 'na-u2-2-2',
    title: 'Fixed-Point Iteration',
    core: r`Rewrite $f(x)=0$ as $x=g(x)$ and iterate
$$x_{k+1}=g(x_k).$$
If the iterates converge to $x^*$ and $g$ is continuous, then $x^*=g(x^*)$: a **fixed point**.

**When it converges.** Near $x^*$, the mean value theorem gives $x_{k+1}-x^*=g'(\xi_k)(x_k-x^*)$. So if $|g'(x^*)|<1$, the errors shrink by about $|g'(x^*)|$ per step (linear convergence); if $|g'(x^*)|>1$, the iteration moves away. The **contraction mapping theorem** makes this global: if $g$ maps $[a,b]$ into itself and $|g'|\le L<1$ there, the fixed point is unique and every start converges.

**Example.** $g(x)=\cos x$ has fixed point $x^*\approx0.739085$. From $x_0=1$: $x_1=\cos1=0.5403$, $x_2=\cos0.5403=0.8576$, and the iterates zigzag in because $g'(x^*)=-\sin x^*\approx-0.674$: negative slopes give oscillation, positive slopes a one-sided approach.

**Choice of g matters.** $x^2=2$ can be written $x=2/x$ (with $|g'(\sqrt2)|=1$, no convergence), $x=x-c(x^2-2)$ (converges for suitable $c$), or $x=\tfrac12(x+2/x)$, with $g'(\sqrt2)=0$ and very fast convergence: that is Newton’s method.`,
    terms: [
      ['Fixed point', 'A point x* with g(x*) = x*.'],
      ['Fixed-point iteration', 'x_{k+1} = g(x_k).'],
      ['Contraction', 'A map with |g(x) − g(y)| ≤ L|x − y| for some L < 1.'],
      ['Rate of convergence', 'The factor |g′(x*)| by which the error shrinks each step.'],
      ['Relaxation', 'Rewriting f(x) = 0 as x = x − c f(x) with a chosen constant c.'],
    ],
    math: [
      [r`x_{k+1}-x^*\approx g'(x^*)(x_k-x^*)`, 'Local error recursion.'],
      [r`|g'(x^*)|<1`, 'Condition for local convergence.'],
    ],
    example: {
      title: 'The golden ratio',
      q: r`Iterate $g(x)=1+1/x$. Where does it converge, and how fast?`,
      a: r`The fixed point solves $x^2=x+1$, so $x^*=\varphi=1.618$. Since $g'(\varphi)=-1/\varphi^2\approx-0.382$, each step multiplies the error by about $-0.382$.`,
    },
    pitfall: ['“Any rearrangement x = g(x) of the equation will do.”', 'Whether it converges depends on |g′| at the fixed point; some rearrangements diverge from every nearby start.'],
    extension: ['Banach’s theorem', 'The contraction mapping theorem holds in any complete metric space, and proves existence for ODEs (Picard iteration) and integral equations.'],
    checks: [
      { p: 'Iterate g(x) = cos x from x₀ = 1. What is x₂?', hint: r`$x_1=\cos1$.`, num: 0.8576, tol: 0.0001, why: r`$\cos(\cos1)=\cos0.5403=0.8576$.` },
      { p: 'What is the rate |g′(x*)| = sin x* for g = cos at x* ≈ 0.739085?', hint: r`$|-\sin x^*|$.`, num: 0.6736, tol: 0.0005, why: r`$\sin0.739085=0.6736$.` },
    ],
    qs: [
      nq('application', 'To what value does x_{k+1} = 1 + 1/x_k converge from x₀ = 1?', 1.618, 0.001, r`$x^2=x+1$, so $x^*=(1+\sqrt5)/2$.`, 'Fixed points'),
      nq('application', 'What is |g′(x*)| for g(x) = 1 + 1/x at its fixed point φ?', 0.382, 0.001, r`$1/\varphi^2=0.382$.`, 'Rate'),
      nq('application', 'For g(x) = x − 0.1(x² − 2), what is g′(√2)?', 0.7172, 0.0005, r`$1-0.2\sqrt2=0.7172$.`, 'Relaxation'),
      mc('concept', 'Why must |g′(x*)| be below 1 for local convergence?', [
        ['The error is multiplied by about g′(x*) each step', 'Correct.'],
        ['Otherwise g has no fixed point', 'It can have one and still repel.'],
        ['Because g must be decreasing', 'Increasing g works too.'],
        ['It is not needed', 'If |g′| > 1 the iterates move away.'],
      ], 'Local linearisation gives e_{k+1} ≈ g′(x*) e_k.', 'Convergence condition'),
      mc('transfer', 'An economist iterates price_{t+1} = g(price_t) and sees prices oscillate with growing swings. What can be said about g′ at the equilibrium?', [
        ['g′(p*) < −1', 'Correct: negative slope oscillates, |g′| > 1 grows.'],
        ['0 < g′(p*) < 1', 'That converges monotonically.'],
        ['−1 < g′(p*) < 0', 'That converges with damped oscillation.'],
        ['g′(p*) > 1', 'That diverges without oscillating.'],
      ], 'The sign of g′ sets oscillation; its size sets growth or decay.', 'Cobweb diagrams'),
      mc('interpretation', 'Errors of a fixed-point iteration fall 0.1, 0.05, 0.025, 0.0125. What is |g′(x*)|?', [
        ['About 0.5', 'Correct: each error is half the last.'],
        ['About 2', 'The errors shrink.'],
        ['0', 'Then convergence would be faster than linear.'],
        ['0.1', 'That is the first error.'],
      ], 'The ratio of successive errors estimates |g′(x*)|.', 'Reading rates'),
    ],
  },
  {
    id: 'na-u2-2-3',
    title: 'Newton’s Method',
    core: r`Replace $f$ by its tangent line at $x_k$ and solve that instead:
$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}.$$

**Example: square roots.** For $f(x)=x^2-2$ the step is $x_{k+1}=\tfrac12(x_k+2/x_k)$. From $x_0=1$:
$$1\to1.5\to1.41667\to1.4142157\to1.41421356\dots$$
The number of correct digits roughly doubles each step.

**Quadratic convergence.** If $f(x^*)=0$, $f'(x^*)\ne0$ and $f''$ is continuous, then near $x^*$
$$e_{k+1}\approx\frac{f''(x^*)}{2f'(x^*)}\,e_k^2.$$
Newton’s method is fixed-point iteration with $g(x)=x-f/f'$, and $g'(x^*)=0$.

**When it fails.**
- A zero derivative at an iterate stops it.
- From a poor start it can diverge or cycle: for $f(x)=x^3-2x+2$ from $x_0=0$ the iterates alternate $0,1,0,1,\dots$
- At a **double root** ($f'(x^*)=0$) it converges only linearly, with rate ½.

**Cost.** Each step needs $f$ and $f'$. When $f'$ is unavailable or expensive, the secant method replaces it by a difference quotient.`,
    terms: [
      ['Newton’s method', 'x_{k+1} = x_k − f(x_k)/f′(x_k): solve the tangent-line model.'],
      ['Quadratic convergence', 'e_{k+1} ≈ C e_k²: digits roughly double each step.'],
      ['Simple root', 'A root with f′(x*) ≠ 0.'],
      ['Multiple root', 'A root where f′ also vanishes; Newton slows to linear convergence there.'],
      ['Basin of attraction', 'The set of starting points from which the iteration converges to a given root.'],
    ],
    math: [
      [r`x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}`, 'The Newton step.'],
      [r`e_{k+1}\approx\frac{f''(x^*)}{2f'(x^*)}e_k^2`, 'Quadratic convergence near a simple root.'],
    ],
    example: {
      title: 'Newton’s own cubic',
      q: r`Apply one Newton step to $f(x)=x^3-2x-5$ from $x_0=2$.`,
      a: r`$f(2)=-1$, $f'(2)=3\cdot4-2=10$, so $x_1=2+0.1=2.1$. The root is $2.0945515$, already within $0.006$.`,
    },
    pitfall: ['“Newton’s method always converges because it is quadratically convergent.”', 'Quadratic convergence is local: it needs a start close enough to a simple root. From far away it may diverge or cycle.'],
    extension: ['Newton fractals', 'In the complex plane, colouring each start by the root Newton reaches gives fractal basin boundaries: for z³ − 1 every boundary point touches all three basins.'],
    checks: [
      { p: 'Newton for x² − 2 from x₀ = 1. What is x₂?', hint: 'x₁ = 1.5.', num: 1.41667, tol: 0.00001, why: r`$\tfrac12(1.5+2/1.5)=17/12=1.41667$.` },
      { p: 'One Newton step for x³ − 2x − 5 from x₀ = 2. What is x₁?', hint: 'f(2) = −1, f′(2) = 10.', num: 2.1, tol: 0.0001, why: r`$2-(-1)/10=2.1$.` },
    ],
    qs: [
      nq('application', 'One Newton step for x² − 10 from x₀ = 3. What is x₁?', 3.16667, 0.0001, r`$3-(9-10)/6=3.16667$.`, 'Newton steps'),
      nq('application', 'Newton for e^x − 2 from x₀ = 0. What is x₂?', 0.7358, 0.0001, r`$x_1=1$; $x_2=1-(e-2)/e=2/e=0.7358$.`, 'Newton steps'),
      nq('application', 'Newton for f(x) = 1/x − 3 gives x_{k+1} = x_k(2 − 3x_k). From x₀ = 0.3, what is x₁?', 0.33, 0.000001, r`$0.3(2-0.9)=0.33$.`, 'Division-free reciprocal'),
      mc('concept', 'Why does Newton’s method converge quadratically near a simple root?', [
        ['As a fixed-point iteration its g has g′(x*) = 0', 'Correct.'],
        ['Because f is replaced by a parabola', 'It uses a tangent line.'],
        ['Because it brackets the root', 'It does not bracket.'],
        ['It converges quadratically from any start', 'Only near the root.'],
      ], 'With g′(x*) = 0 the error is squared, not scaled.', 'Quadratic convergence'),
      mc('transfer', 'Hardware without a divide instruction needs 1/a. How can Newton help?', [
        ['Apply Newton to f(x) = 1/x − a, giving x_{k+1} = x_k(2 − a x_k), which uses only multiplication', 'Correct.'],
        ['Apply Newton to f(x) = ax − 1', 'Its step divides by a.'],
        ['Use bisection on x² − a', 'That finds √a.'],
        ['Newton cannot avoid division', 'This choice of f does.'],
      ], 'The choice of f decides what the iteration costs.', 'Reformulation'),
      mc('interpretation', 'Newton’s errors are 10⁻¹, 10⁻², 10⁻³, 10⁻⁴. What does this suggest?', [
        ['The root is probably multiple, so convergence is only linear', 'Correct.'],
        ['Convergence is quadratic', 'Quadratic would give 10⁻², 10⁻⁴, 10⁻⁸.'],
        ['The method diverges', 'The errors shrink.'],
        ['The derivative is coded correctly', 'A bug in f′ is another possible cause, but the pattern is linear.'],
      ], 'Linear convergence from Newton is a sign of a multiple root or a wrong derivative.', 'Diagnosing convergence'),
    ],
  },
  {
    id: 'na-u2-2-4',
    title: 'Secant Method',
    core: r`Newton’s method needs $f'$. The **secant method** replaces it by the slope through the last two iterates:
$$x_{k+1}=x_k-f(x_k)\,\frac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}.$$
Geometrically, $x_{k+1}$ is where the secant line through $(x_{k-1},f_{k-1})$ and $(x_k,f_k)$ crosses the axis.

**Example.** For $f(x)=x^2-2$ with $x_0=1$, $x_1=2$: $f_0=-1$, $f_1=2$, so
$$x_2=2-2\cdot\frac{1}{3}=1.3333,\qquad x_3=1.4,\qquad x_4\approx1.41463.$$

**Order of convergence.** Near a simple root, $e_{k+1}\approx C\,e_ke_{k-1}$, which gives order
$$p=\frac{1+\sqrt5}{2}\approx1.618,$$
the golden ratio: **superlinear** but slower than Newton per step.

**Per evaluation it can win.** Each secant step costs one new value of $f$, while each Newton step costs $f$ and $f'$. Counting two Newton evaluations as one step, Newton’s order per evaluation is $\sqrt2\approx1.414<1.618$.

**Caution.** Unlike bisection, the secant method does not keep a bracket and can diverge. **Regula falsi** keeps a bracket but can then become slow; hybrid methods such as Brent’s combine safety and speed.`,
    terms: [
      ['Secant method', 'Newton’s method with f′ replaced by the slope through the last two iterates.'],
      ['Superlinear convergence', 'e_{k+1}/e_k → 0; order between 1 and 2 here.'],
      ['Golden ratio', '(1 + √5)/2 ≈ 1.618, the secant method’s order.'],
      ['Regula falsi', 'A secant-type method that keeps a sign-changing bracket.'],
      ['Efficiency index', 'Order per function evaluation, p^(1/m) for m evaluations per step.'],
    ],
    math: [
      [r`x_{k+1}=x_k-f_k\frac{x_k-x_{k-1}}{f_k-f_{k-1}}`, 'The secant step.'],
      [r`p=\tfrac{1+\sqrt5}{2}`, 'Order of convergence.'],
    ],
    example: {
      title: 'Newton’s cubic again',
      q: r`Apply one secant step to $f(x)=x^3-2x-5$ with $x_0=2$, $x_1=3$.`,
      a: r`$f_0=-1$, $f_1=16$: $x_2=3-16\cdot\frac{1}{17}=2.0588$.`,
    },
    pitfall: ['“The secant method keeps the root between its two points.”', 'That is regula falsi. The secant method always uses the last two iterates, which need not bracket the root.'],
    extension: ['Inverse quadratic interpolation', 'Fitting x as a quadratic in f through three points gives order about 1.84; Brent’s method uses it.'],
    checks: [
      { p: 'Secant for x² − 2 with x₀ = 1, x₁ = 2. What is x₂?', hint: 'f₀ = −1, f₁ = 2.', num: 1.3333, tol: 0.0001, why: r`$2-2\cdot1/3=4/3$.` },
      { p: 'Continue: what is x₃?', hint: r`Use $x_1=2$ and $x_2=4/3$, with $f(4/3)=-2/9$.`, num: 1.4, tol: 0.0001, why: r`$\tfrac43-(-\tfrac29)\cdot\frac{-2/3}{-20/9}=\tfrac43+\tfrac1{15}=1.4$.` },
    ],
    qs: [
      nq('application', 'What is the order of convergence (1 + √5)/2 of the secant method, to three decimals?', 1.618, 0.001, 'The golden ratio.', 'Order'),
      nq('application', 'One secant step for x³ − 2x − 5 with x₀ = 2, x₁ = 3. What is x₂?', 2.0588, 0.0001, r`$3-16/17=2.0588$.`, 'Secant steps'),
      nq('application', 'Newton costs two evaluations per step with order 2. What is its order per evaluation, √2?', 1.414, 0.001, r`$2^{1/2}=1.414$.`, 'Efficiency'),
      mc('concept', 'What replaces the derivative in the secant method?', [
        ['The slope of the line through the last two iterates', 'Correct.'],
        ['A finite difference with a tiny fixed h', 'It reuses previous points, not a new tiny step.'],
        ['The second derivative', 'No second derivative is used.'],
        ['Nothing: it is bisection', 'Bisection uses only signs.'],
      ], 'It is a difference quotient built from history.', 'Secant idea'),
      mc('transfer', 'Each evaluation of f requires a one-hour simulation and f′ is unavailable. Which method suits best?', [
        ['The secant method, one evaluation per step and superlinear', 'Correct.'],
        ['Newton with f′ from a finite difference', 'That doubles the cost per step.'],
        ['Bisection', 'Safe but needs many more evaluations.'],
        ['Fixed-point iteration with arbitrary g', 'May not converge.'],
      ], 'Order per evaluation is what matters when evaluations dominate.', 'Choosing a method'),
      mc('interpretation', 'A secant run gives errors 10⁻², 10⁻³, 10⁻⁵, 10⁻⁸, 10⁻¹³. What do the exponents show?', [
        ['They grow like Fibonacci numbers, the signature of order 1.618', 'Correct: 2, 3, 5, 8, 13.'],
        ['Quadratic convergence', 'That would double the exponents.'],
        ['Linear convergence', 'The exponents would grow by a constant.'],
        ['Divergence', 'The errors shrink.'],
      ], 'e_{k+1} ≈ e_k e_{k−1} adds exponents, as in the Fibonacci recursion.', 'Superlinear convergence'),
    ],
  },
  {
    id: 'na-u2-2-5',
    title: 'Convergence Order',
    core: r`An iteration with errors $e_k=|x_k-x^*|$ has **order** $p$ and rate constant $C$ if
$$e_{k+1}\approx C\,e_k^{\,p}.$$
- $p=1$ (with $C<1$): **linear**, a fixed number of digits per step; bisection ($C=\tfrac12$), fixed-point iteration ($C=|g'(x^*)|$).
- $1<p<2$: **superlinear**; secant ($p\approx1.618$).
- $p=2$: **quadratic**, digits double; Newton at a simple root.
- $p=3$: cubic; Halley’s method.

**Estimating p from data.** From three consecutive errors,
$$p\approx\frac{\ln(e_{k+1}/e_k)}{\ln(e_k/e_{k-1})}.$$
Errors $10^{-2},10^{-4},10^{-8}$ give $p=\ln10^{-4}/\ln10^{-2}=2$.

**Counting iterations.** With linear rate $C$, reducing the error by a factor $10^{-d}$ takes $d/\log_{10}(1/C)$ steps: rate $\tfrac12$ needs 20 steps for 6 digits, rate $0.9$ needs 22 steps for each single digit. With quadratic convergence and $e_0=0.1$, $C=1$: $10^{-2},10^{-4},10^{-8}$ after three steps.

**Stopping.** In practice $x^*$ is unknown, so codes stop when $|x_{k+1}-x_k|$ or $|f(x_k)|$ is small. For fast methods the step size is a good error estimate; for slow linear ones it can understate the error by a factor $1/(1-C)$.`,
    terms: [
      ['Order of convergence', 'The exponent p in e_{k+1} ≈ C e_k^p.'],
      ['Rate constant', 'The factor C; for linear convergence it must be below 1.'],
      ['Linear convergence', 'p = 1: a fixed fraction of the error remains each step.'],
      ['Quadratic convergence', 'p = 2: correct digits roughly double each step.'],
      ['Stopping criterion', 'A test, such as |x_{k+1} − x_k| < tol, deciding when to stop.'],
    ],
    math: [
      [r`e_{k+1}\approx Ce_k^{\,p}`, 'Definition of order.'],
      [r`p\approx\frac{\ln(e_{k+1}/e_k)}{\ln(e_k/e_{k-1})}`, 'Estimating the order from three errors.'],
    ],
    example: {
      title: 'Digits per step',
      q: r`A linear method has $C=\tfrac12$ and starts with error 1. How many steps until the error is below $10^{-6}$?`,
      a: r`$(1/2)^k<10^{-6}$ needs $k>6/\log_{10}2=19.93$, so 20 steps.`,
    },
    pitfall: ['“A small step |x_{k+1} − x_k| always means a small error.”', 'For slow linear convergence the error can be much larger than the last step: with C = 0.99 it is about 100 times larger.'],
    extension: ['Aitken’s Δ² process', 'For a linearly convergent sequence, x − (Δx)²/Δ²x extrapolates from three terms and often turns linear convergence into much faster convergence.'],
    checks: [
      { p: 'Errors are 10⁻², 10⁻⁴, 10⁻⁸. What order p do they suggest?', hint: r`$\ln(10^{-4})/\ln(10^{-2})$.`, num: 2, tol: 0.001, why: 'Each error is the square of the last.' },
      { p: 'A linear method with C = ½ starts at error 1. How many steps until the error is below 10⁻⁶?', hint: r`$(1/2)^k<10^{-6}$.`, num: 20, tol: 0, why: r`$2^{20}>10^6>2^{19}$.` },
    ],
    qs: [
      nq('application', 'Errors 0.1, 0.01, 0.001 come from a linear method. What is its rate constant C?', 0.1, 0.0001, 'Each error is a tenth of the last.', 'Linear rate'),
      nq('application', 'A quadratic method has C = 1 and e₀ = 0.1. How many correct decimal digits after three steps (e₃ = 10^(−d))?', 8, 0, r`$10^{-1}\to10^{-2}\to10^{-4}\to10^{-8}$.`, 'Quadratic convergence'),
      nq('application', 'A linear method has rate 0.9. How many steps (rounded up) reduce the error by a factor of 10?', 22, 0, r`$\ln10/\ln(1/0.9)=21.85$, so 22.`, 'Step counts'),
      mc('concept', 'What does quadratic convergence mean in terms of digits?', [
        ['The number of correct digits roughly doubles each step', 'Correct.'],
        ['Two digits are gained each step', 'That is linear with C = 0.01.'],
        ['The error halves each step', 'That is linear with C = ½.'],
        ['The error is squared once', 'It is squared every step.'],
      ], 'e_{k+1} ≈ C e_k² doubles −log₁₀ e.', 'Orders'),
      mc('transfer', 'An engineer must choose between a method with order 1.618 at 1 evaluation per step and one with order 3 at 3 evaluations per step. Which is more efficient per evaluation?', [
        ['The first: 1.618 > 3^(1/3) ≈ 1.442', 'Correct.'],
        ['The second, since 3 > 1.618', 'Per evaluation it is 1.442.'],
        ['They are equal', 'They differ.'],
        ['It cannot be compared', 'The efficiency index p^(1/m) compares them.'],
      ], 'Compare p^(1/m), the order per evaluation.', 'Efficiency index'),
      mc('interpretation', 'The order estimate from three errors comes out as 0.6. What is the most likely explanation?', [
        ['The errors are near machine precision, so round-off dominates them', 'Correct.'],
        ['The method has order 0.6', 'Orders below 1 do not describe convergent iterations of this kind.'],
        ['The method is cubic', 'Then the estimate would be near 3.'],
        ['The formula needs four errors', 'Three suffice.'],
      ], 'Once errors reach about 10⁻¹⁵, they stop following the asymptotic law.', 'Estimating order'),
    ],
  },
];
