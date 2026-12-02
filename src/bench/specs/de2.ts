import type { BenchSpec } from '../types';
import { curve, dial, fmt } from './calcKit';
import { match, order, pick, sort } from './helpers';
import { graph } from './deKit';

const r = String.raw;
const { exp, sin, sqrt, abs, sinh, PI } = Math;

/** Square wave (±1) and its partial sums with N odd harmonics. */
const sq = (x: number) => (x > 0 && x < PI ? 1 : x < 0 && x > -PI ? -1 : 0);
const sqSum = (N: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k < N; k++) s += sin((2 * k + 1) * x) / (2 * k + 1);
  return (4 / PI) * s;
};
const S10 = sqSum(10);
/** Largest value of the 10-harmonic partial sum on the slider grid (step 0.005 on [0, 0.6]). */
const GIBBS_PEAK = Math.max(...Array.from({ length: 121 }, (_, i) => S10(i * 0.005)));

/** Cosine-series partial sum of |x| on (−π, π) using harmonics up to N. */
const absSum = (N: number) => (x: number) => {
  let s = PI / 2;
  for (let n = 1; n <= N; n += 2) s -= (4 / (PI * n * n)) * Math.cos(n * x);
  return s;
};

const P2 = (x: number) => (3 * x * x - 1) / 2;
const stringFreq = (T: number) => sqrt(T / 0.005) / 1.3;

/** Differential Equations benches, units 5–7. */
export const DE_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'de-u5-5-1',
    title: 'Transform Meter',
    intro: 'Watch the Laplace integral weigh a function by e^(−st), and read the transform table.',
    rounds: [
      dial({
        prompt: r`$\mathcal L\{te^{-t}\}(s)=\int_0^\infty e^{-st}\,te^{-t}\,dt=\dfrac{1}{(s+1)^2}$. The plot shows the integrand. Change $s$ until the area under it is $0.25$.`,
        label: 's', range: [0, 4], step: 0.05, start: 3,
        value: (s) => 1 / (s + 1) ** 2, target: 0.25, tol: 0.02,
        readout: (s) => `F(s) = ${fmt(1 / (s + 1) ** 2, 4)}`,
        reveal: (s) => `You chose s = ${fmt(s, 2)}. 1/(s + 1)² = 1/4 at s = 1.`,
        plot: { x: [0, 8], y: [0, 0.4], xLabel: 't', yLabel: 'e^(−st) · t e^(−t)', series: (s) => [curve((t) => t * exp(-(s + 1) * t), 0, 8, 200)] },
        why: r`Larger $s$ makes $e^{-st}$ cut the integrand off sooner, so $F(s)$ falls. The shift rule gives the formula at once: $\mathcal L\{t\}=1/s^2$, then replace $s$ by $s+1$.`,
      }),
      match('Match each function to its Laplace transform.', [
        [r`$1$`, r`$\dfrac1s$`],
        [r`$t^3$`, r`$\dfrac{6}{s^4}$`],
        [r`$e^{-2t}$`, r`$\dfrac{1}{s+2}$`],
        [r`$\sin3t$`, r`$\dfrac{3}{s^2+9}$`],
        [r`$\cos3t$`, r`$\dfrac{s}{s^2+9}$`],
      ], 'Learn the short table; linearity and shifts do the rest.'),
      pick('Pick every function that has a Laplace transform.', [
        [r`$t^{10}$`, true],
        [r`$e^{5t}\cos t$`, true],
        [r`$e^{t^2}$`, false],
        ['A square wave', true],
        [r`$e^{e^t}$`, false],
      ], 'The integral converges for large s whenever f is piecewise continuous and of exponential order.'),
    ],
  },
  {
    id: 'de-u5-5-2',
    title: 'Cover-Up',
    intro: 'Find a partial-fraction coefficient by fitting the inverse transform to a measured value.',
    rounds: [
      dial({
        prompt: r`$\dfrac{s+5}{(s+1)(s+2)}=\dfrac{A}{s+1}-\dfrac{3}{s+2}$, so $f(t)=Ae^{-t}-3e^{-2t}$. The true $f$ (dashed) has $f(1)\approx1.0655$. Adjust $A$.`,
        label: 'A', range: [0, 6], step: 0.05, start: 1,
        value: (a) => a * exp(-1) - 3 * exp(-2), target: 4 * exp(-1) - 3 * exp(-2), tol: 0.03,
        readout: (a) => `f(1) = ${fmt(a * exp(-1) - 3 * exp(-2), 4)}`,
        reveal: (a) => `You chose A = ${fmt(a, 2)}. Cover up (s + 1) and set s = −1: A = (−1 + 5)/(−1 + 2) = 4.`,
        plot: { x: [0, 5], y: [-3, 3.5], xLabel: 't', yLabel: 'f', series: (a) => [curve((t) => a * exp(-t) - 3 * exp(-2 * t), 0, 5), curve((t) => 4 * exp(-t) - 3 * exp(-2 * t), 0, 5)], dots: (a) => [[1, a * exp(-1) - 3 * exp(-2)]] },
        why: r`Multiplying by $(s+1)$ and setting $s=-1$ removes every other term: that is the cover-up rule. Each simple pole $a$ contributes $Ae^{at}$.`,
      }),
      sort('What does each pole (or pair) of F(s) contribute to f(t)?', ['Decay', 'Growth', 'Decaying oscillation', 'Steady oscillation'], [
        [r`$s=-3$`, 0],
        [r`$s=2$`, 1],
        [r`$s=-1\pm2i$`, 2],
        [r`$s=\pm4i$`, 3],
        [r`$s=-0.5$`, 0],
        [r`$s=0.1$`, 1],
      ], 'Real part: growth or decay. Imaginary part: oscillation.'),
      order(r`Put the steps for inverting $F=\dfrac{P(s)}{Q(s)}$ in order.`, [
        'Make sure the degree of P is below that of Q',
        'Factor Q into linear and irreducible quadratic factors',
        'Write the partial-fraction form with unknown constants',
        'Find the constants (cover-up, or matching coefficients)',
        'Invert each term from the table, completing the square where needed',
      ], 'Factor first, then split, then use the table.'),
    ],
  },
  {
    id: 'de-u5-5-3',
    title: 'Final Value',
    intro: 'Use the final value theorem to set the long-run output of a system solved by Laplace.',
    rounds: [
      dial({
        prompt: r`An output has $Y(s)=\dfrac{K}{s(s+2)}$, so $y(t)=\tfrac K2\left(1-e^{-2t}\right)$. Choose $K$ so that the output settles at $1.5$.`,
        label: 'K', range: [0, 5], step: 0.05, start: 1,
        value: (k) => k / 2, target: 1.5, tol: 0.05,
        readout: (k) => `lim sY(s) = K/2 = ${fmt(k / 2, 3)}`,
        reveal: (k) => `You chose K = ${fmt(k, 2)}. The final value K/2 equals 1.5 at K = 3.`,
        plot: { x: [0, 4], y: [0, 2.6], xLabel: 't', yLabel: 'y', series: (k) => [curve((t) => (k / 2) * (1 - exp(-2 * t)), 0, 4)], guides: [1.5] },
        why: r`$sY=\dfrac{K}{s+2}$ has its only pole at $-2$, so the final value theorem applies: $y(\infty)=\lim_{s\to0}sY(s)=K/2$.`,
      }),
      order('Put the steps for solving an initial-value problem by Laplace in order.', [
        'Transform both sides, using sY − y(0) and s²Y − sy(0) − y′(0)',
        'Solve the algebraic equation for Y(s)',
        'Split Y(s) into partial fractions',
        'Invert term by term',
        'Check the answer against the initial conditions',
      ], 'Derivatives become multiplication by s, with the initial values built in.'),
      match('Match each transform to its formula.', [
        [r`$\mathcal L\{y'\}$`, r`$sY-y(0)$`],
        [r`$\mathcal L\{y''\}$`, r`$s^2Y-sy(0)-y'(0)$`],
        [r`$\mathcal L\{e^{at}y\}$`, r`$Y(s-a)$`],
        [r`$\mathcal L\{ty\}$`, r`$-Y'(s)$`],
      ], 'All follow from the definition by integration by parts or substitution.'),
    ],
  },
  {
    id: 'de-u5-5-4',
    title: 'Switch-On Time',
    intro: 'Delay a step input and see the response shift in time.',
    rounds: [
      dial({
        prompt: r`$y'+y=u(t-a)$, $y(0)=0$ has $y=u(t-a)\big(1-e^{-(t-a)}\big)$. Choose the switch-on time $a$ so that $y(3)=0.8647$.`,
        label: 'a', range: [0, 3], step: 0.05, start: 2.5,
        value: (a) => (a < 3 ? 1 - exp(-(3 - a)) : 0), target: 1 - exp(-2), tol: 0.02,
        readout: (a) => `y(3) = ${fmt(a < 3 ? 1 - exp(-(3 - a)) : 0, 4)}`,
        reveal: (a) => `You chose a = ${fmt(a, 2)}. 1 − e^(−(3 − a)) = 1 − e^(−2) at a = 1.`,
        plot: { x: [0, 6], y: [0, 1.1], xLabel: 't', yLabel: 'y', series: (a) => [curve((t) => (t < a ? 0 : 1 - exp(-(t - a))), 0, 6, 240)], dots: (a) => [[3, a < 3 ? 1 - exp(-(3 - a)) : 0]], guides: [1] },
        why: r`$\mathcal L\{u(t-a)\}=e^{-as}/s$. The factor $e^{-as}$ delays the whole response by $a$: nothing happens before the switch.`,
      }),
      match('Match each input to its formula.', [
        ['Switched on at t = 2 and left on', r`$u(t-2)$`],
        ['On from t = 1 to t = 3', r`$u(t-1)-u(t-3)$`],
        ['A sharp kick at t = 4', r`$\delta(t-4)$`],
        ['A ramp starting at t = 1', r`$u(t-1)(t-1)$`],
      ], 'Steps switch, differences of steps make pulses, deltas are kicks.'),
      pick('Pick every true statement about the Dirac delta.', [
        [r`$\int\delta(t-a)f(t)\,dt=f(a)$`, true],
        [r`$\mathcal L\{\delta(t-a)\}=e^{-as}$`, true],
        ['An impulse I on a mass m changes its velocity by I/m', true],
        ['δ(t) is an ordinary function with δ(0) = 1', false],
        ['An impulse changes the position instantly', false],
      ], 'The delta is defined by what it does inside integrals; a kick changes velocity, not position.'),
    ],
  },
  {
    id: 'de-u5-5-5',
    title: 'Convolution Window',
    intro: 'Slide the end of a convolution integral and watch the accumulated area grow.',
    rounds: [
      dial({
        prompt: r`$(t*t)(T)=\int_0^T\tau\,(T-\tau)\,d\tau$. The plot shows the integrand. Move $T$ until the area is $4.5$.`,
        label: 'T', range: [0, 4], step: 0.05, start: 1,
        value: (T) => T ** 3 / 6, target: 4.5, tol: 0.1,
        readout: (T) => `area = T³/6 = ${fmt(T ** 3 / 6, 3)}`,
        reveal: (T) => `You chose T = ${fmt(T, 2)}. T³/6 = 4.5 at T = 3.`,
        plot: { x: [0, 4], y: [0, 4.2], xLabel: 'τ', yLabel: 'τ (T − τ)', series: (T) => [curve((tau) => (tau <= T ? tau * (T - tau) : 0), 0, 4, 200)] },
        why: r`$\mathcal L\{t\}\cdot\mathcal L\{t\}=\dfrac1{s^4}=\mathcal L\{t^3/6\}$. The convolution theorem turns this integral into a product of transforms.`,
      }),
      match('Match each inverse transform to a convolution.', [
        [r`$\dfrac1s\cdot\dfrac1{s+1}$`, r`$1*e^{-t}=1-e^{-t}$`],
        [r`$\dfrac1{s^2}\cdot\dfrac1{s^2+1}$`, r`$t*\sin t=t-\sin t$`],
        [r`$\dfrac1s\cdot\dfrac1s$`, r`$1*1=t$`],
        [r`$\dfrac{1}{s^2+1}\cdot\dfrac1s$`, r`$\sin t*1=1-\cos t$`],
      ], 'A product of transforms is the transform of a convolution.'),
      pick('Pick every true statement.', [
        ['f * g = g * f', true],
        ['The response from rest is the impulse response convolved with the input', true],
        [r`$\mathcal L^{-1}\{FG\}=fg$`, false],
        ['If all poles of H(s) lie in the left half-plane, bounded inputs give bounded outputs', true],
        ['1 * f = f for every f', false],
      ], 'Convolution, not multiplication, matches products of transforms.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'de-u6-6-1',
    title: 'Fit the First Harmonic',
    intro: 'Find the multiple of sin x that best fits a square wave: it is the first Fourier coefficient.',
    rounds: [
      dial({
        prompt: r`Fit $b\sin x$ to the square wave ($-1$ on $(-\pi,0)$, $1$ on $(0,\pi)$). The mean-square error is $1-\tfrac{4b}{\pi}+\tfrac{b^2}{2}$. Adjust $b$ to make it as small as possible.`,
        label: 'b', range: [0, 2], step: 0.01, start: 0.5,
        value: (b) => b, target: 4 / PI, tol: 0.05,
        readout: (b) => `mean-square error = ${fmt(1 - (4 * b) / PI + (b * b) / 2, 4)}`,
        reveal: (b) => `You chose b = ${fmt(b, 2)}. The minimum is at b = 4/π ≈ 1.273, the Fourier coefficient b₁, with error 1 − 8/π² ≈ 0.189.`,
        plot: { x: [-PI, PI], y: [-1.6, 1.6], xLabel: 'x', yLabel: 'y', series: (b) => [curve((x) => b * sin(x), -PI, PI), graph(sq, -PI, PI, 400)] },
        why: r`The best multiple of $\sin x$ is the projection $\frac{\langle f,\sin x\rangle}{\langle\sin x,\sin x\rangle}=\frac{4}{\pi}$. Fourier coefficients are exactly these best-fit amounts.`,
      }),
      sort('Is the function even, odd or neither on (−π, π)?', ['Even', 'Odd', 'Neither'], [
        [r`$x^2$`, 0],
        [r`$x^3$`, 1],
        [r`$|x|$`, 0],
        [r`$\sin2x$`, 1],
        [r`$e^x$`, 2],
        [r`$x+\cos x$`, 2],
      ], 'Even functions have only cosines, odd ones only sines.'),
      match('Match each function to a feature of its Fourier series.', [
        ['Square wave', 'Only odd harmonics, coefficients ∼ 1/n'],
        ['|x| (a triangle wave)', 'Cosines only, coefficients ∼ 1/n²'],
        ['x on (−π, π) (a sawtooth)', 'All sine harmonics, coefficients ∼ 1/n'],
        ['3 + cos 2x', 'Finitely many terms'],
      ], 'Jumps give 1/n decay, corners 1/n².'),
    ],
  },
  {
    id: 'de-u6-6-2',
    title: 'Gibbs Peak',
    intro: 'Hunt for the overshoot of a Fourier partial sum next to a jump.',
    rounds: [
      dial({
        prompt: r`The partial sum $S_{10}$ of the square wave uses 10 odd harmonics. Move $x$ to the top of its first overshoot just right of the jump at $0$.`,
        label: 'x', range: [0, 0.6], step: 0.005, start: 0.4,
        value: S10, target: GIBBS_PEAK, tol: 0.01,
        readout: (x) => `S₁₀(x) = ${fmt(S10(x), 4)}`,
        reveal: (x) => `You chose x = ${fmt(x, 3)}. The peak is near x = π/20 ≈ 0.157, at about ${fmt(GIBBS_PEAK, 3)}: an overshoot of about 9% of the jump.`,
        plot: { x: [-PI, PI], y: [-1.4, 1.4], xLabel: 'x', yLabel: 'y', series: () => [curve(S10, -PI, PI, 600), graph(sq, -PI, PI, 400)], dots: (x) => [[x, S10(x)]], guides: [1] },
        why: r`Near a jump the partial sums overshoot by about $0.09$ times the jump, whatever the number of terms; more terms only move the peak closer to the jump (to about $\pi/(2N)$).`,
      }),
      sort(r`What does the Fourier series of the square wave give at each point?`, ['1', '−1', '0 (the midpoint)'], [
        [r`$x=\pi/2$`, 0],
        [r`$x=-\pi/2$`, 1],
        [r`$x=0$`, 2],
        [r`$x=\pi$`, 2],
        [r`$x=2$`, 0],
      ], 'Continuity points give f(x); jumps give the average of the two sides.'),
      pick('Pick every true statement.', [
        ['The Gibbs overshoot does not shrink in height as terms are added', true],
        ['A Fourier series can always be integrated term by term', true],
        ['Parseval’s identity gives Σ 1/n² = π²/6', true],
        ['At a jump the series gives the left-hand value', false],
        ['Term-by-term differentiation is always allowed', false],
      ], 'Integration is safe; differentiation needs a continuous periodic extension.'),
    ],
  },
  {
    id: 'de-u6-6-3',
    title: 'Cosine Series Race',
    intro: 'Add terms of a cosine series and see how fast it closes in when the extension has no jumps.',
    rounds: [
      dial({
        prompt: r`The cosine series of $f=x$ on $(0,\pi)$ is the series of $|x|$: $\tfrac\pi2-\tfrac4\pi\sum_{n\text{ odd}}\tfrac{\cos nx}{n^2}$. Add harmonics up to $N$ until the partial sum at $x=0$ is within $0.0125$ of $f(0)=0$.`,
        label: 'N', range: [1, 60], step: 1, start: 1,
        value: (N) => absSum(N)(0), target: 0, tol: 0.05,
        readout: (N) => `S_N(0) = ${fmt(absSum(N)(0), 4)}`,
        reveal: (N) => `You used harmonics up to ${N}. The error falls like 1/N here; N = 60 gives about 0.011.`,
        plot: { x: [-PI, PI], y: [-0.2, 3.4], xLabel: 'x', yLabel: 'y', series: (N) => [curve(absSum(N), -PI, PI, 600), curve(abs, -PI, PI)], dots: (N) => [[0, absSum(N)(0)]] },
        why: r`The even extension of $x$ is the continuous triangle wave $|x|$, so its coefficients fall like $1/n^2$. The corner at $0$ is the slowest point to converge.`,
      }),
      match('Match each rod to the series for its temperature.', [
        ['Both ends held at 0°', 'Sine series (odd extension)'],
        ['Both ends insulated', 'Cosine series (even extension)'],
        ['A ring of wire (periodic)', 'Full Fourier series'],
      ], 'Sines vanish at the ends; cosines have zero slope there.'),
      pick(r`Pick every true statement for $f$ given on $(0,L)$.`, [
        ['The sine and cosine series both equal f on (0, L) away from jumps', true],
        [r`Sine-series coefficients are $b_n=\frac2L\int_0^Lf\sin\frac{n\pi x}L\,dx$`, true],
        ['The odd extension of f(x) = x has jumps at ±L', true],
        ['The two series agree outside (0, L)', false],
        ['An even function has only sine terms', false],
      ], 'Extensions differ outside (0, L); even functions have cosines only.'),
    ],
  },
  {
    id: 'de-u6-6-4',
    title: 'Legendre Fit',
    intro: 'Fit |x| on [−1, 1] with Legendre polynomials and find the best coefficient.',
    rounds: [
      dial({
        prompt: r`Approximate $|x|$ on $[-1,1]$ by $\tfrac12P_0+c\,P_2(x)$ with $P_2=\tfrac12(3x^2-1)$. The squared error is $\tfrac16-\tfrac c2+\tfrac25c^2$. Choose $c$ to minimise it.`,
        label: 'c', range: [0, 1.2], step: 0.005, start: 0.2,
        value: (c) => c, target: 0.625, tol: 0.03,
        readout: (c) => `squared error = ${fmt(1 / 6 - c / 2 + 0.4 * c * c, 5)}`,
        reveal: (c) => `You chose c = ${fmt(c, 3)}. The best value is ⟨|x|, P₂⟩/⟨P₂, P₂⟩ = (1/4)/(2/5) = 5/8.`,
        plot: { x: [-1, 1], y: [-0.2, 1.1], xLabel: 'x', yLabel: 'y', series: (c) => [curve((x) => 0.5 + c * P2(x), -1, 1), curve(abs, -1, 1)] },
        why: r`With an orthogonal family the best coefficient is a projection, and adding $P_2$ does not change the $P_0$ coefficient $\tfrac12$ (the average of $|x|$).`,
      }),
      sort('Are the two functions orthogonal on [−1, 1] (weight 1)?', ['Orthogonal', 'Not orthogonal'], [
        [r`$1$ and $x$`, 0],
        [r`$x$ and $x^2$`, 0],
        [r`$1$ and $x^2$`, 1],
        [r`$P_1$ and $P_2$`, 0],
        [r`$x$ and $x^3$`, 1],
        [r`$1$ and $P_2$`, 0],
      ], 'Odd times even integrates to zero; Legendre polynomials are mutually orthogonal.'),
      pick('Pick every true statement.', [
        ['Eigenfunctions of a Sturm–Liouville problem with different eigenvalues are orthogonal', true],
        ['Truncating an orthogonal expansion gives the best mean-square fit with those functions', true],
        ['Adding a new orthogonal term changes the earlier coefficients', false],
        ['Bessel functions describe the radial shape of drum modes', true],
        ['Orthogonality depends only on the functions, not on the interval', false],
      ], 'Orthogonality is an integral condition on a given interval with a given weight.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'de-u7-7-1',
    title: 'Discriminant Dial',
    intro: 'Change one coefficient of a PDE and watch its type change.',
    rounds: [
      dial({
        prompt: r`$u_{xx}+2u_{xy}+k\,u_{yy}=0$ has discriminant $B^2-4AC=4-4k$. Set $k$ so the equation is parabolic.`,
        label: 'k', range: [-1, 3], step: 0.05, start: 2.5,
        value: (k) => 4 - 4 * k, target: 0, tol: 0.2,
        readout: (k) => `B² − 4AC = ${fmt(4 - 4 * k, 2)} → ${4 - 4 * k > 0.001 ? 'hyperbolic' : 4 - 4 * k < -0.001 ? 'elliptic' : 'parabolic'}`,
        reveal: (k) => `You chose k = ${fmt(k, 2)}. Parabolic needs 4 − 4k = 0, so k = 1.`,
        plot: { x: [-1, 3], y: [-9, 9], xLabel: 'k', yLabel: 'B² − 4AC', series: () => [curve((k) => 4 - 4 * k, -1, 3)], dots: (k) => [[k, 4 - 4 * k]], guides: [0] },
        why: r`Positive: hyperbolic (waves). Zero: parabolic (diffusion). Negative: elliptic (steady states). The names copy the conic sections $Ax^2+Bxy+Cy^2=1$.`,
      }),
      sort('Classify each equation.', ['Elliptic', 'Parabolic', 'Hyperbolic'], [
        [r`$u_{xx}+u_{yy}=0$`, 0],
        [r`$u_t=3u_{xx}$`, 1],
        [r`$u_{tt}=4u_{xx}$`, 2],
        [r`$u_{xx}+u_{xy}+u_{yy}=0$`, 0],
        [r`$u_{xx}+4u_{xy}+3u_{yy}=0$`, 2],
        [r`$u_{xx}+2u_{xy}+u_{yy}=0$`, 1],
      ], 'Compute B² − 4AC for each.'),
      match('Match each PDE to what it describes.', [
        [r`$u_t=k\,u_{xx}$`, 'Heat flow and diffusion'],
        [r`$u_{tt}=c^2u_{xx}$`, 'Vibrating strings and sound'],
        [r`$u_{xx}+u_{yy}=0$`, 'Steady temperatures and electrostatic potentials'],
      ], 'Three equations, three kinds of physics.'),
    ],
  },
  {
    id: 'de-u7-7-2',
    title: 'Shooting for an Eigenvalue',
    intro: 'Aim a solution from one end so that it lands on zero at the other: only special λ work.',
    rounds: [
      dial({
        prompt: r`Solve $X''+\lambda X=0$ with $X(0)=0$, $X'(0)=1$, giving $X=\dfrac{\sin\sqrt\lambda\,x}{\sqrt\lambda}$. Adjust $\lambda$ until $X(\pi)=0$, so the boundary condition at $x=\pi$ also holds.`,
        label: 'λ', range: [0.2, 3], step: 0.01, start: 0.5,
        value: (l) => sin(sqrt(l) * PI) / sqrt(l), target: 0, tol: 0.05,
        readout: (l) => `X(π) = ${fmt(sin(sqrt(l) * PI) / sqrt(l), 4)}`,
        reveal: (l) => `You chose λ = ${fmt(l, 2)}. The first eigenvalue is λ₁ = 1, with eigenfunction sin x; the next is 4.`,
        plot: { x: [0, PI], y: [-1.2, 2], xLabel: 'x', yLabel: 'X', series: (l) => [curve((x) => sin(sqrt(l) * x) / sqrt(l), 0, PI)], dots: (l) => [[PI, sin(sqrt(l) * PI) / sqrt(l)]], guides: [0] },
        why: r`Most $\lambda$ miss: the solution does not return to zero at $\pi$. Only $\lambda=n^2$ (on $[0,\pi]$) hit, which is why separation of variables produces a discrete set of modes.`,
      }),
      order(r`Put the steps of separation of variables for $u_t=ku_{xx}$, $u(0,t)=u(L,t)=0$ in order.`, [
        r`Substitute $u=X(x)T(t)$`,
        r`Set $\frac{T'}{kT}=\frac{X''}{X}=-\lambda$`,
        r`Solve the boundary-value problem for $X$ and find the eigenvalues $\lambda_n$`,
        r`Solve for $T_n=e^{-k\lambda_nt}$`,
        r`Superpose and fit the initial data with a Fourier series`,
      ], 'Boundary conditions pick the eigenvalues; the initial condition picks the coefficients.'),
      pick('Pick every true statement.', [
        [r`With $X(0)=X(L)=0$, the eigenvalues are $(n\pi/L)^2$`, true],
        ['Insulated ends give cosine eigenfunctions and the eigenvalue 0', true],
        ['Separation needs homogeneous boundary conditions', true],
        [r`Negative $\lambda$ gives nonzero solutions with $X(0)=X(L)=0$`, false],
        ['Separation works for any PDE on any domain', false],
      ], 'Linear, homogeneous, simple domain: then separation works.'),
    ],
  },
  {
    id: 'de-u7-7-3',
    title: 'Cooling Rod',
    intro: 'Let a rod cool and watch its high modes vanish first.',
    rounds: [
      dial({
        prompt: r`$u_t=u_{xx}$ on $(0,\pi)$, ends at $0$, $u=e^{-t}\sin x+0.5e^{-9t}\sin3x$. Move $t$ until the centre temperature $u(\pi/2,t)$ is $0.5$.`,
        label: 't', range: [0, 2], step: 0.005, start: 0.1,
        value: (t) => exp(-t) - 0.5 * exp(-9 * t), target: 0.5, tol: 0.02,
        readout: (t) => `u(π/2, t) = ${fmt(exp(-t) - 0.5 * exp(-9 * t), 4)}`,
        reveal: (t) => `You chose t = ${fmt(t, 3)}. The centre reaches 0.5 at t ≈ 0.69; by then the sin 3x mode has almost vanished.`,
        plot: { x: [0, PI], y: [-0.2, 1.6], xLabel: 'x', yLabel: 'u', series: (t) => [curve((x) => exp(-t) * sin(x) + 0.5 * exp(-9 * t) * sin(3 * x), 0, PI), curve((x) => sin(x) + 0.5 * sin(3 * x), 0, PI)], dots: (t) => [[PI / 2, exp(-t) - 0.5 * exp(-9 * t)]] },
        why: r`Mode $n$ decays like $e^{-n^2t}$, so the $\sin3x$ wiggle fades nine times faster than the main hump. Diffusion smooths.`,
      }),
      sort('Where does the temperature of the rod end up?', ['0 everywhere', 'The average of the initial temperature', 'A straight line between the end temperatures'], [
        ['Both ends held at 0°', 0],
        ['Both ends insulated', 1],
        ['Ends held at 10° and 50°', 2],
        ['One end at 0°, the other at 100°', 2],
        ['Insulated ring of wire', 1],
      ], 'Long-run behaviour is the steady state allowed by the boundary conditions.'),
      pick('Pick every true statement about the heat equation.', [
        ['High-frequency modes decay fastest', true],
        ['Diffusion times scale like the square of the length', true],
        ['Running it backwards in time is ill-posed', true],
        ['A sharp corner in the initial profile persists for a long time', false],
        ['Heat equation modes oscillate in time', false],
      ], 'Decay rates grow like n²: smoothing, L² scaling and ill-posed reversal all follow.'),
    ],
  },
  {
    id: 'de-u7-7-4',
    title: 'Tune the String',
    intro: 'Set the tension of a string to hit a note, then read off its harmonics.',
    rounds: [
      dial({
        prompt: r`A string $0.65$ m long with density $0.005$ kg/m has fundamental $f_1=\dfrac{c}{2L}$, $c=\sqrt{T/\mu}$. Set the tension $T$ to sound $110$ Hz.`,
        label: 'T', unit: ' N', range: [20, 200], step: 0.5, start: 50,
        value: stringFreq, target: 110, tol: 1.5,
        readout: (T) => `c = ${fmt(sqrt(T / 0.005), 1)} m/s, f₁ = ${fmt(stringFreq(T), 2)} Hz`,
        reveal: (T) => `You chose T = ${fmt(T, 1)} N. Exactly T = μ(2Lf)² = 0.005 × 143² ≈ 102.2 N.`,
        plot: { x: [20, 200], y: [40, 170], xLabel: 'T (N)', yLabel: 'f₁ (Hz)', series: () => [curve(stringFreq, 20, 200)], dots: (T) => [[T, stringFreq(T)]], guides: [110] },
        why: r`Pitch grows like $\sqrt{T}$: quadrupling the tension doubles the frequency. The harmonics are at $2f_1, 3f_1,\dots$`,
      }),
      match('A string has fundamental 110 Hz. Match each mode to its frequency.', [
        ['n = 1', '110 Hz'],
        ['n = 2', '220 Hz'],
        ['n = 3', '330 Hz'],
        ['n = 4', '440 Hz'],
      ], r`Mode $n$ vibrates at $nc/(2L)=n f_1$.`),
      pick('Pick every true statement about the wave equation.', [
        ['Without damping, each mode oscillates forever', true],
        ['An initial bump splits into two half-size bumps moving at speed c', true],
        ['Halving the length of a string raises it an octave', true],
        ['Waves smooth out sharp corners like heat does', false],
        ['Only the initial position is needed', false],
      ], 'Waves keep their shape and need both initial position and velocity.'),
    ],
  },
  {
    id: 'de-u7-7-5',
    title: 'Steady Plate',
    intro: 'Explore the steady temperature in a square plate heated along one edge.',
    rounds: [
      dial({
        prompt: r`On $0<x,y<\pi$ with $u=\sin x$ on the top edge and $0$ elsewhere, $u=\dfrac{\sinh y}{\sinh\pi}\sin x$. Move up the centre line $x=\pi/2$ to the height where $u=0.5$.`,
        label: 'y', range: [0, PI], step: 0.01, start: 1,
        value: (y) => sinh(y) / sinh(PI), target: 0.5, tol: 0.02,
        readout: (y) => `u(π/2, y) = ${fmt(sinh(y) / sinh(PI), 4)}`,
        reveal: (y) => `You chose y = ${fmt(y, 2)}. sinh y = 0.5 sinh π at y ≈ 2.454: most of the plate is much cooler than the heated edge.`,
        plot: { x: [0, PI], y: [0, 1.05], xLabel: 'y', yLabel: 'u(π/2, y)', series: () => [curve((y) => sinh(y) / sinh(PI), 0, PI)], dots: (y) => [[y, sinh(y) / sinh(PI)]], guides: [0.5] },
        why: r`Separation gives $Y''=Y$ with $Y(0)=0$, so $Y\propto\sinh y$. The temperature rises steeply only near the heated edge, and the maximum is on the boundary, as the maximum principle demands.`,
      }),
      sort('Is the function harmonic (u_xx + u_yy = 0)?', ['Harmonic', 'Not harmonic'], [
        [r`$x^2-y^2$`, 0],
        [r`$x^2+y^2$`, 1],
        [r`$e^x\sin y$`, 0],
        [r`$xy$`, 0],
        [r`$x^3-3xy^2$`, 0],
        [r`$\sin x\sin y$`, 1],
      ], r`Compute $u_{xx}+u_{yy}$; $\sin x\sin y$ gives $-2\sin x\sin y$.`),
      pick('Pick every true statement about harmonic functions.', [
        ['The value at the centre of a disk equals the average over its boundary circle', true],
        ['A nonconstant harmonic function has no maximum inside the domain', true],
        ['Boundary values determine the solution uniquely', true],
        ['Laplace’s equation needs an initial condition in time', false],
        ['A harmonic function can have a hot spot inside a plate with no sources', false],
      ], 'Mean value property, maximum principle and uniqueness go together.'),
    ],
  },
];
