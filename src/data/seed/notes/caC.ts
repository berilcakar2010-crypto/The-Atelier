import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Complex Analysis Unit 5: residue calculus. */
export const caC: NoteSpec[] = [
  {
    id: 'ca-u5-5-1',
    title: 'Residue Theorem',
    core: r`The **residue** of $f$ at an isolated singularity $a$ is the coefficient $c_{-1}$ of $(z-a)^{-1}$ in its Laurent series. It is the only term that survives integration round a small circle, since $\oint(z-a)^n\,dz=0$ for $n\ne-1$.

**Residue theorem.** If $f$ is holomorphic inside and on a simple closed path $\gamma$ (anticlockwise) except at finitely many singularities $a_1,\dots,a_k$ inside, then
$$\oint_\gamma f(z)\,dz=2\pi i\sum_{j}\operatorname{Res}(f,a_j).$$

**Computing residues:**
- simple pole: $\operatorname{Res}(f,a)=\lim_{z\to a}(z-a)f(z)$; for $f=\frac gh$ with $h(a)=0\ne h'(a)$, $\operatorname{Res}=\frac{g(a)}{h'(a)}$. So $\operatorname{Res}\big(\frac1{z^2+1},i\big)=\frac1{2i}=-\frac i2$ and $\operatorname{Res}(\cot z,0)=\frac{\cos0}{\cos0}=1$;
- pole of order $m$: $\operatorname{Res}=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\big[(z-a)^mf(z)\big]$; e.g. $\operatorname{Res}\big(\frac{e^z}{z^3},0\big)=\frac{e^0}{2!}=\frac12$;
- essential singularity: read $c_{-1}$ from the series; $\operatorname{Res}(e^{1/z},0)=1$.

Example: $\frac1{z(z-2)}$ has residues $-\frac12$ at 0 and $\frac12$ at 2. Round $|z|=1$ the integral is $-\pi i$; round $|z|=3$ the residues cancel and the integral is 0.`,
    terms: [
      ['Residue', r`The coefficient $c_{-1}$ of the Laurent series.`],
      ['Residue theorem', r`$\oint f=2\pi i\sum\operatorname{Res}$.`],
      ['Simple pole formula', r`$\operatorname{Res}=g(a)/h'(a)$.`],
    ],
    math: [
      [r`\oint_\gamma f\,dz=2\pi i\sum_j\operatorname{Res}(f,a_j)`, 'The residue theorem.'],
      [r`\operatorname{Res}(f,a)=\frac1{(m-1)!}\lim_{z\to a}\frac{d^{m-1}}{dz^{m-1}}\big[(z-a)^mf(z)\big]`, 'Residue at a pole of order m.'],
    ],
    example: {
      title: 'Two poles',
      q: r`Compute $\oint_{|z|=3}\frac{z}{(z-1)(z-2)}\,dz$.`,
      a: r`Residues: at 1, $\frac1{1-2}=-1$; at 2, $\frac2{2-1}=2$. The integral is $2\pi i(-1+2)=2\pi i$.`,
    },
    pitfall: [r`“The residue at a pole of order 2 is $\lim(z-a)^2f(z)$.”`, r`That is $c_{-2}$. The residue needs one derivative: $\lim\frac d{dz}[(z-a)^2f]$.`],
    extension: ['Inverse Laplace transforms', 'Engineers recover a time signal from its Laplace transform by a contour integral; closing the contour to the left turns it into a sum of residues at the poles, one decaying or growing exponential per pole.'],
    checks: [
      { p: r`What is $\operatorname{Res}\big(\frac1{z(z-2)},0\big)$?`, hint: r`$\frac1{z-2}$ at 0.`, num: -0.5, tol: 0, why: r`$\frac1{0-2}$.` },
      { p: r`What is $\operatorname{Res}\big(\frac{e^z}{z^3},0\big)$?`, hint: r`Coefficient of $z^2$ in $e^z$.`, num: 0.5, tol: 0, why: r`$\frac1{2!}$.` },
    ],
    qs: [
      nq('application', r`What is $\oint_{|z|=3}\frac{dz}{z(z-2)}$?`, 0, 0, r`Residues $-\frac12$ and $\frac12$ cancel.`, 'Residue theorem'),
      nq('application', r`What is $\operatorname{Res}(\cot z,0)$?`, 1, 0, r`$\frac{\cos0}{\sin'(0)}=1$.`, 'Simple poles'),
      nq('application', r`What is $\operatorname{Im}\operatorname{Res}\big(\frac1{z^2+1},i\big)$?`, -0.5, 0, r`$\frac1{2i}=-\frac i2$.`, 'Simple poles'),
      mc('concept', 'Why does only the coefficient c₋₁ contribute to a contour integral round a singularity?', [
        ['Every other power (z − a)ⁿ has an antiderivative on the punctured disc, so its loop integral is 0', 'Correct.'],
        ['The other coefficients are zero', 'They need not be.'],
        ['The others cancel in pairs', 'Each integrates to 0 separately.'],
        ['By the maximum principle', 'Unrelated.'],
      ], 'Only 1/(z − a) has no antiderivative.', 'Residues'),
      mc('transfer', 'A signal’s Laplace transform has simple poles at s = −1 and s = −3. What does the signal look like for t > 0?', [
        ['A combination of e^(−t) and e^(−3t), one term per pole', 'Correct.'],
        ['A sine wave', 'That needs imaginary poles.'],
        ['A constant', 'No pole at 0.'],
        ['e^t and e^(3t)', 'Signs are wrong.'],
      ], 'Each pole contributes an exponential.', 'Residues in applications'),
      mc('interpretation', 'A closed contour encloses three poles whose residues sum to 0. What is the integral?', [
        ['0, even though the integrand has singularities inside', 'Correct.'],
        ['2πi', 'The sum of residues is 0.'],
        ['Undefined', 'It is defined.'],
        ['6πi', 'No.'],
      ], '2πi times the sum.', 'Residue theorem'),
    ],
  },
  {
    id: 'ca-u5-5-2',
    title: 'Evaluating Real Integrals',
    core: r`Residues evaluate many real integrals that have no elementary antiderivative.

**Rational functions over $\mathbb R$.** If $R=\frac PQ$ with $\deg Q\ge\deg P+2$ and no real poles, close $[-\rho,\rho]$ with a semicircle in the upper half-plane. The arc integral is at most $\pi\rho\cdot\max|R|\to0$ by ML, so
$$\int_{-\infty}^{\infty}R(x)\,dx=2\pi i\sum_{\operatorname{Im}a>0}\operatorname{Res}(R,a).$$
For $\frac1{x^2+1}$: one pole $i$ with residue $\frac1{2i}$, so the integral is $\pi$. For $\frac1{x^2+4}$ it is $\frac\pi2$; for $\frac1{x^4+1}$ it is $\frac\pi{\sqrt2}$.

**Fourier-type integrals.** For $\int R(x)\cos x\,dx$ use $e^{iz}$, which is bounded by 1 in the upper half-plane (Jordan’s lemma controls the arc). $\int_{-\infty}^\infty\frac{\cos x}{x^2+1}dx=\operatorname{Re}\Big(2\pi i\operatorname{Res}\big(\frac{e^{iz}}{z^2+1},i\big)\Big)=\frac\pi e$.

**Trigonometric integrals over a period.** Put $z=e^{i\theta}$, $\cos\theta=\frac{z+z^{-1}}2$, $d\theta=\frac{dz}{iz}$, turning $\int_0^{2\pi}$ into a contour integral round $|z|=1$:
$$\int_0^{2\pi}\frac{d\theta}{2+\cos\theta}=\frac{2\pi}{\sqrt3}\approx3.628.$$`,
    terms: [
      ['Semicircular contour', 'An interval closed by a half-circle in the upper half-plane.'],
      ['Jordan’s lemma', r`Bounds arc integrals of $e^{iz}g(z)$ in the upper half-plane.`],
      ['Substitution z = e^{iθ}', 'Turns integrals over a period into contour integrals.'],
    ],
    math: [
      [r`\int_{-\infty}^\infty R(x)\,dx=2\pi i\sum_{\operatorname{Im}a>0}\operatorname{Res}(R,a)`, 'Rational integrands.'],
      [r`\int_0^{2\pi}\frac{d\theta}{a+\cos\theta}=\frac{2\pi}{\sqrt{a^2-1}}\ (a>1)`, 'A trigonometric integral.'],
    ],
    example: {
      title: 'The Lorentzian',
      q: r`Compute $\int_{-\infty}^{\infty}\frac{dx}{x^2+a^2}$ for $a>0$.`,
      a: r`The pole $ia$ has residue $\frac1{2ia}$, so the integral is $2\pi i\cdot\frac1{2ia}=\frac\pi a$. (It agrees with $\frac1a[\arctan\frac xa]_{-\infty}^\infty$.)`,
    },
    pitfall: [r`“Use $\cos z$ for $\int\frac{\cos x}{x^2+1}dx$.”`, r`$\cos z$ grows like $e^{|y|}/2$ off the real axis, so the arc does not vanish; use $e^{iz}$ and take the real part.`],
    extension: ['Spectral lines', r`The Lorentzian $\frac1{x^2+a^2}$ is the shape of spectral lines and resonances; its area $\pi/a$, found by residues, links the peak height to the line width.`],
    checks: [
      { p: r`What is $\int_{-\infty}^\infty\frac{dx}{x^2+1}$? (three decimals)`, hint: r`Residue at $i$.`, num: 3.142, tol: 0.001, why: r`$\pi$.` },
      { p: r`What is $\int_{-\infty}^\infty\frac{dx}{x^2+4}$? (three decimals)`, hint: r`Pole at $2i$.`, num: 1.571, tol: 0.001, why: r`$\pi/2$.` },
    ],
    qs: [
      nq('application', r`What is $\int_0^{2\pi}\frac{d\theta}{2+\cos\theta}$? (three decimals)`, 3.628, 0.001, r`$\frac{2\pi}{\sqrt3}$.`, 'Trigonometric integrals'),
      nq('application', r`What is $\int_{-\infty}^\infty\frac{\cos x}{x^2+1}\,dx$? (three decimals)`, 1.156, 0.001, r`$\pi/e$.`, 'Fourier-type integrals'),
      nq('application', r`What is $\int_{-\infty}^\infty\frac{dx}{x^4+1}$? (three decimals)`, 2.221, 0.001, r`$\pi/\sqrt2$.`, 'Rational integrands'),
      mc('concept', 'Why does the semicircle contribute nothing in the limit for 1/(x² + 1)?', [
        ['On the arc |f| ≤ 1/(ρ² − 1) and its length is πρ, so the product tends to 0', 'Correct: the ML bound.'],
        ['Because the arc is far away', 'Distance alone is not enough.'],
        ['Because the integrand is even', 'Unrelated.'],
        ['By Cauchy’s theorem', 'The contour encloses a pole.'],
      ], 'ML on the arc.', 'Contour closing'),
      mc('transfer', 'A physicist needs the area under a resonance curve 1/((ω − ω₀)² + γ²). What is it?', [
        ['π/γ, by the residue at ω₀ + iγ', 'Correct.'],
        ['2π/γ', 'Off by 2.'],
        ['π γ', 'Inverted.'],
        ['It diverges', 'The curve decays like 1/ω².'],
      ], 'Lorentzian area.', 'Applications'),
      mc('interpretation', r`For $\int\frac{dx}{x^2+1}$, a student closes the contour in the lower half-plane instead. What happens?`, [
        ['The same answer π, using the pole −i and remembering the clockwise orientation', 'Correct.'],
        ['The answer becomes −π', 'Orientation compensates.'],
        ['It fails because there are no poles below', '−i is below.'],
        ['The answer is 0', 'No.'],
      ], 'Either half-plane works with care.', 'Contour closing'),
    ],
  },
  {
    id: 'ca-u5-5-3',
    title: 'Argument Principle',
    core: r`**Argument principle.** If $f$ is meromorphic inside and on a simple closed path $\gamma$, with no zeros or poles on $\gamma$, then
$$\frac1{2\pi i}\oint_\gamma\frac{f'(z)}{f(z)}\,dz=Z-P,$$
the number of zeros minus the number of poles inside, counted with multiplicity. The left side is also the **winding number of the image curve $f(\gamma)$ round 0**: how many times the argument of $f$ turns as $z$ goes once round $\gamma$. For $f=z^2$ on the unit circle the image winds twice.

The proof: near a zero of order $m$, $\frac{f'}f=\frac m{z-a}+(\text{holomorphic})$, and near a pole of order $m$ the coefficient is $-m$; then apply the residue theorem.

**Rouché’s theorem.** If $|g|<|f|$ on $\gamma$, then $f$ and $f+g$ have the same number of zeros inside $\gamma$ (“a dog on a short leash goes round the post as often as its owner”). For $p(z)=z^5+15z+1$:
- on $|z|=2$: $|z^5|=32>|15z+1|$ (at most 31), so all 5 zeros satisfy $|z|<2$;
- on $|z|=1$: $|15z|=15>|z^5+1|$ (at most 2), so exactly 1 zero satisfies $|z|<1$.

The argument principle underlies the **Nyquist stability criterion** in control engineering, which counts unstable poles of a closed loop by how often a plotted curve winds round $-1$.`,
    terms: [
      ['Meromorphic', 'Holomorphic except for poles.'],
      ['Argument principle', r`$\frac1{2\pi i}\oint\frac{f'}f=Z-P$.`],
      ['Rouché’s theorem', 'A smaller perturbation on the boundary does not change the number of zeros inside.'],
      ['Nyquist criterion', 'Stability from the winding of a frequency-response curve.'],
    ],
    math: [
      [r`\frac1{2\pi i}\oint_\gamma\frac{f'}f\,dz=Z-P`, 'Argument principle.'],
      [r`|g|<|f|\text{ on }\gamma\ \Rightarrow\ Z(f+g)=Z(f)`, 'Rouché.'],
    ],
    example: {
      title: 'Counting zeros of z³ − 1',
      q: r`How many zeros does $z^3-1$ have in $|z|<2$?`,
      a: r`On $|z|=2$, $|z^3|=8>1$, so by Rouché it has as many as $z^3$: three (the cube roots of unity, all of modulus 1).`,
    },
    pitfall: [r`“$\frac1{2\pi i}\oint\frac{f'}f$ counts zeros.”`, r`It counts zeros minus poles. For $\frac{(z-0.5)^2}{z+0.2}$ on the unit circle it gives $2-1=1$.`],
    extension: ['Stability of feedback systems', 'Engineers plot a loop’s frequency response and count how many times it encircles −1. By the argument principle, that count tells whether the closed-loop system has poles in the right half-plane, which would make it unstable.'],
    checks: [
      { p: r`How many zeros does $z^3-1$ have in $|z|<2$?`, hint: 'Rouché with z³.', num: 3, tol: 0, why: 'All three cube roots of unity.' },
      { p: r`How many times does the image of the unit circle under $z^2$ wind round 0?`, hint: 'Arguments double.', num: 2, tol: 0, why: r`$e^{it}\mapsto e^{2it}$.` },
    ],
    qs: [
      nq('application', r`How many zeros does $z^5+15z+1$ have in $|z|<2$?`, 5, 0, r`$32>31$ on $|z|=2$.`, 'Rouché'),
      nq('application', r`How many zeros does $z^5+15z+1$ have in $|z|<1$?`, 1, 0, r`$15>2$ on $|z|=1$.`, 'Rouché'),
      nq('application', r`What is $\frac1{2\pi i}\oint_{|z|=1}\frac{f'}f\,dz$ for $f=\frac{(z-0.5)^2}{z+0.2}$?`, 1, 0, r`$Z-P=2-1$.`, 'Argument principle'),
      mc('concept', 'What does the argument principle count?', [
        ['Zeros minus poles inside the contour, with multiplicity', 'Correct.'],
        ['Zeros only', 'Poles subtract.'],
        ['Zeros on the contour', 'They must avoid the contour.'],
        ['The modulus of f', 'It counts turns of the argument.'],
      ], 'Z − P.', 'Argument principle'),
      mc('transfer', 'A control engineer’s Nyquist plot winds once round −1 clockwise for a loop with no open-loop unstable poles. What does this suggest?', [
        ['The closed loop has an unstable pole', 'Correct: an encirclement means a zero of 1 + L in the right half-plane.'],
        ['The system is stable', 'Stability would need zero encirclements here.'],
        ['The plot is wrong', 'Not necessarily.'],
        ['Nothing', 'The count is informative.'],
      ], 'Encirclements count unstable poles.', 'Nyquist'),
      mc('interpretation', r`On $|z|=1$, $|g|<|f|$, and $f$ has 2 zeros inside. How many zeros does $f+g$ have inside?`, [
        ['2', 'Correct: Rouché.'],
        ['0', 'No.'],
        ['It depends on g', 'Rouché says it does not.'],
        ['4', 'No.'],
      ], 'Small perturbations keep the count.', 'Rouché'),
    ],
  },
];
