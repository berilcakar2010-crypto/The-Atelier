import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Complex Analysis Units 3–4: integration, series and singularities. */
export const caB: NoteSpec[] = [
  {
    id: 'ca-u3-3-1',
    title: 'Contour Integrals',
    core: r`For a piecewise smooth path $\gamma:[a,b]\to\mathbb C$ and continuous $f$,
$$\int_\gamma f(z)\,dz=\int_a^bf(\gamma(t))\,\gamma'(t)\,dt.$$
The value does not depend on how the path is parametrised (with the same direction), and reversing the direction changes the sign.

**The basic example.** On the circle $\gamma(t)=re^{it}$, $0\le t\le2\pi$, with $dz=ire^{it}dt$:
$$\oint_{|z|=r}z^n\,dz=\int_0^{2\pi}r^ne^{int}\,ire^{it}\,dt=\begin{cases}2\pi i,&n=-1,\\0,&n\ne-1.\end{cases}$$
Everything about residues later comes from this.

**Antiderivatives.** If $F'=f$ on an open set containing $\gamma$, then $\int_\gamma f=F(\gamma(b))-F(\gamma(a))$, and the integral over a closed path is $0$. So $\int_0^{1+i}z\,dz=\frac{(1+i)^2}2=i$ along any path. Since $\oint dz/z=2\pi i\ne0$, $\frac1z$ has no antiderivative on $\mathbb C\setminus\{0\}$.

**ML inequality.** $\left|\int_\gamma f\right|\le M\cdot L$ where $L$ is the length of $\gamma$ and $M=\max_\gamma|f|$. On $|z|=2$, $\left|\oint z^{-2}dz\right|\le\frac14\cdot4\pi=\pi$ (the true value is $0$).

Non-holomorphic integrands depend on the path: $\oint_{|z|=r}\bar z\,dz=2\pi ir^2$.`,
    terms: [
      ['Contour integral', r`$\int_a^bf(\gamma(t))\gamma'(t)\,dt$.`],
      ['Closed path', 'A path that ends where it starts.'],
      ['Antiderivative', r`$F$ with $F'=f$.`],
      ['ML inequality', r`$|\int_\gamma f|\le\max|f|\cdot\text{length}$.`],
    ],
    math: [
      [r`\oint_{|z|=r}z^n\,dz=2\pi i\ \text{if }n=-1,\ 0\ \text{otherwise}`, 'The basic integral.'],
      [r`\Big|\int_\gamma f\Big|\le M L`, 'ML inequality.'],
    ],
    example: {
      title: 'Integrating z̄',
      q: r`Compute $\oint_{|z|=1}\bar z\,dz$.`,
      a: r`On the circle $\bar z=e^{-it}$ and $dz=ie^{it}dt$, so the integral is $\int_0^{2\pi}i\,dt=2\pi i$. (On $|z|=1$, $\bar z=1/z$.)`,
    },
    pitfall: [r`“The integral of $1/z$ round a circle is 0 because $\ln z$ is its antiderivative.”`, r`$\ln z$ is not single-valued round the circle: it increases by $2\pi i$, which is exactly the integral.`],
    extension: ['Work and flux', r`For a flow with complex velocity $\bar f$, $\oint f\,dz$ packages circulation (real part) and flux (imaginary part) into one number; aerodynamic lift is proportional to the circulation.`],
    checks: [
      { p: r`What is $\operatorname{Im}\oint_{|z|=1}\frac{dz}z$? (three decimals)`, hint: r`$2\pi i$.`, num: 6.283, tol: 0.001, why: r`$2\pi\approx6.2832$.` },
      { p: r`What is the length of the circle $|z|=3$? (two decimals)`, hint: r`$2\pi r$.`, num: 18.85, tol: 0.01, why: r`$6\pi\approx18.850$.` },
    ],
    qs: [
      nq('application', r`What is $\operatorname{Im}\int_0^{1+i}z\,dz$?`, 1, 0, r`$\frac{(1+i)^2}2=i$.`, 'Antiderivatives'),
      nq('application', r`What is $\operatorname{Im}\oint_{|z|=1}\bar z\,dz$? (three decimals)`, 6.283, 0.001, r`$2\pi i$.`, 'Direct computation'),
      nq('application', r`What bound does the ML inequality give for $\left|\oint_{|z|=2}z^{-2}dz\right|$? (three decimals)`, 3.142, 0.001, r`$M=\frac14$, $L=4\pi$, so $\pi$.`, 'ML inequality'),
      mc('concept', r`Why is $\oint_\gamma z^2\,dz=0$ for every closed path?`, [
        [r`$z^2$ has the antiderivative $z^3/3$ on all of $\mathbb C$`, 'Correct.'],
        [r`Because $z^2$ is small`, 'Size is irrelevant.'],
        ['Because the path is a circle', 'Any closed path works.'],
        ['It is not always 0', 'It is.'],
      ], 'Closed integrals of functions with antiderivatives vanish.', 'Antiderivatives'),
      mc('transfer', 'An engineer needs a quick upper bound for an integral round a circle of radius 5 where the integrand is at most 0.01 in size. What does ML give?', [
        ['At most 0.01 × 10π ≈ 0.314', 'Correct.'],
        ['Exactly 0.314', 'Only a bound.'],
        ['At most 0.05', 'The length is 10π.'],
        ['Nothing', 'ML gives a bound.'],
      ], 'Max times length.', 'ML inequality'),
      mc('interpretation', r`$\oint_{|z|=1}f\,dz\ne0$ for some continuous $f$. What follows?`, [
        ['f has no antiderivative on any open set containing the circle', 'Correct.'],
        ['f is discontinuous', 'f is continuous.'],
        ['f is zero somewhere', 'Unrelated.'],
        ['The integral was miscomputed', 'Not necessarily.'],
      ], 'Non-zero loop integrals rule out antiderivatives.', 'Antiderivatives'),
    ],
  },
  {
    id: 'ca-u3-3-2',
    title: 'Cauchy’s Theorem',
    core: r`**Cauchy’s theorem.** If $f$ is holomorphic on a simply connected open set $D$ (no holes) and $\gamma$ is a closed path in $D$, then
$$\oint_\gamma f(z)\,dz=0.$$
One proof uses Green’s theorem and the Cauchy–Riemann equations (when $f'$ is continuous); Goursat’s proof subdivides triangles and needs no extra hypothesis.

Consequences:
- holomorphic functions on simply connected sets have antiderivatives, so integrals depend only on endpoints;
- **deformation of contours**: if one closed path can be continuously deformed into another without crossing a singularity, the integrals are equal. So $\oint\frac{dz}{z-a}=2\pi i$ for every simple closed path going once anticlockwise round $a$, whatever its shape;
- the integral round a path enclosing several singularities splits into small circles round each.

Examples:
- $\oint_{|z|=1}e^z\,dz=0$, $\oint_{|z|=1}\frac{dz}{z-5}=0$ (the singularity is outside);
- $\oint_{|z|=1}\frac{dz}{z^2}=0$ although $\frac1{z^2}$ is singular at 0 inside, because it has antiderivative $-\frac1z$;
- $\oint_{|z|=3}\frac{dz}z=2\pi i$ by deformation to the unit circle.

The **winding number** $n(\gamma,a)=\frac1{2\pi i}\oint_\gamma\frac{dz}{z-a}$ counts how many times $\gamma$ goes round $a$.`,
    terms: [
      ['Simply connected', 'Every closed path can be shrunk to a point inside the set.'],
      ['Cauchy’s theorem', 'Integrals of holomorphic functions round closed paths vanish on simply connected sets.'],
      ['Deformation of contours', 'Paths that deform into each other avoiding singularities give equal integrals.'],
      ['Winding number', r`$\frac1{2\pi i}\oint\frac{dz}{z-a}$.`],
    ],
    math: [
      [r`\oint_\gamma f\,dz=0`, 'Cauchy’s theorem.'],
      [r`n(\gamma,a)=\frac1{2\pi i}\oint_\gamma\frac{dz}{z-a}`, 'Winding number.'],
    ],
    example: {
      title: 'A square round 0',
      q: r`Compute $\oint\frac{dz}z$ round the square with corners $\pm1\pm i$, anticlockwise.`,
      a: r`The square deforms to the unit circle without crossing 0, so the integral is $2\pi i$.`,
    },
    pitfall: [r`“$\frac1z$ is holomorphic on the annulus $1<|z|<2$, so its integral round $|z|=1.5$ is 0.”`, r`The annulus is not simply connected; the circle goes round the hole and the integral is $2\pi i$.`],
    extension: ['Path independence in physics', 'A force field with zero circulation round every loop is conservative, so work depends only on the endpoints. Cauchy’s theorem is the complex version, and holes in the domain play the role of wires carrying current.'],
    checks: [
      { p: r`What is $\oint_{|z|=1}z^2\,dz$?`, hint: 'Entire integrand.', num: 0, tol: 0, why: 'Cauchy’s theorem.' },
      { p: r`What is $\oint_{|z|=1}e^z\,dz$?`, hint: 'Entire integrand.', num: 0, tol: 0, why: 'Cauchy’s theorem.' },
    ],
    qs: [
      nq('application', r`What is $\oint_{|z|=2}\frac{dz}{z-5}$?`, 0, 0, 'The singularity at 5 lies outside.', 'Cauchy’s theorem'),
      nq('application', r`What is $\oint_{|z|=1}\frac{dz}{z^2}$?`, 0, 0, r`Antiderivative $-1/z$.`, 'Antiderivatives'),
      nq('application', r`What is $\operatorname{Im}\oint_{|z|=3}\frac{dz}z$? (three decimals)`, 6.283, 0.001, r`Deform to the unit circle: $2\pi i$.`, 'Deformation'),
      mc('concept', 'What hypothesis of Cauchy’s theorem fails for 1/z on the annulus 1 < |z| < 2?', [
        ['The domain is not simply connected', 'Correct.'],
        ['1/z is not holomorphic on the annulus', 'It is.'],
        ['The path is not closed', 'A circle is closed.'],
        ['Nothing fails', 'The integral is 2πi, not 0.'],
      ], 'Holes matter.', 'Simply connected'),
      mc('transfer', 'A computation needs ∮ f dz round an awkward closed curve that encloses one singularity of f. What is the most efficient approach?', [
        ['Deform the curve to a small circle round the singularity and integrate there', 'Correct.'],
        ['Parametrise the awkward curve directly', 'Possible but slow.'],
        ['Assume the integral is 0', 'A singularity is enclosed.'],
        ['Use the ML bound', 'That only bounds it.'],
      ], 'Deformation of contours.', 'Deformation'),
      mc('interpretation', r`A closed path $\gamma$ gives $\frac1{2\pi i}\oint_\gamma\frac{dz}{z-a}=2$. What does it mean?`, [
        ['γ winds twice anticlockwise round a', 'Correct.'],
        ['γ passes through a twice', 'Then the integral is undefined.'],
        ['a is outside γ', 'Then the answer is 0.'],
        ['γ has length 2', 'Unrelated.'],
      ], 'Winding number.', 'Winding number'),
    ],
  },
  {
    id: 'ca-u3-3-3',
    title: 'Cauchy’s Integral Formula',
    core: r`**Cauchy’s integral formula.** If $f$ is holomorphic inside and on a simple closed path $\gamma$ (anticlockwise) and $a$ is inside, then
$$f(a)=\frac1{2\pi i}\oint_\gamma\frac{f(z)}{z-a}\,dz,\qquad f^{(n)}(a)=\frac{n!}{2\pi i}\oint_\gamma\frac{f(z)}{(z-a)^{n+1}}\,dz.$$
The values on the boundary determine the values inside, and holomorphic functions are infinitely differentiable.

Examples on $|z|=2$: $\oint\frac{e^z}z\,dz=2\pi i\,e^0=2\pi i$, and $\oint\frac{e^z}{z-1}\,dz=2\pi i\,e\approx17.08i$. On $|z|=1$, $\oint\frac{\sin z}{z^3}dz=\frac{2\pi i}{2!}\sin''(0)=0$.

Consequences:
- **Cauchy’s estimate**: if $|f|\le M$ on $|z-a|=R$, then $|f^{(n)}(a)|\le\frac{n!M}{R^n}$;
- **Liouville’s theorem**: a bounded entire function is constant (let $R\to\infty$ in the estimate for $f'$);
- **fundamental theorem of algebra**: a non-constant polynomial $p$ has a root, otherwise $1/p$ would be bounded and entire;
- **maximum modulus principle**: a non-constant holomorphic function has no interior maximum of $|f|$; on the closed unit disc, $|e^z|$ is largest at $z=1$, with value $e$.`,
    terms: [
      ['Cauchy’s integral formula', 'Values inside from an integral round the boundary.'],
      ['Cauchy’s estimate', r`$|f^{(n)}(a)|\le n!M/R^n$.`],
      ['Liouville’s theorem', 'Bounded entire functions are constant.'],
      ['Maximum modulus principle', '|f| has no interior maximum unless f is constant.'],
    ],
    math: [
      [r`f(a)=\frac1{2\pi i}\oint_\gamma\frac{f(z)}{z-a}\,dz`, 'Cauchy’s integral formula.'],
      [r`|f^{(n)}(a)|\le\frac{n!\,M}{R^n}`, 'Cauchy’s estimate.'],
    ],
    example: {
      title: 'An integral by the formula',
      q: r`Compute $\oint_{|z|=2}\frac{z^2}{z-1}\,dz$.`,
      a: r`$f(z)=z^2$ is entire and $1$ is inside, so the integral is $2\pi i\cdot f(1)=2\pi i$.`,
    },
    pitfall: [r`“$\sin z$ is bounded, so Liouville makes it constant.”`, r`$\sin z$ is bounded only on the real line; on $\mathbb C$ it is unbounded, since $|\sin(iy)|=\sinh|y|$.`],
    extension: ['Numerical differentiation', 'Software can compute high derivatives of holomorphic functions accurately by evaluating the integral formula with the trapezoid rule on a circle, avoiding the cancellation that ruins finite differences.'],
    checks: [
      { p: r`What is $\operatorname{Im}\oint_{|z|=2}\frac{e^z}z\,dz$? (three decimals)`, hint: r`$2\pi i\,e^0$.`, num: 6.283, tol: 0.001, why: r`$2\pi$.` },
      { p: r`What is $\operatorname{Im}\oint_{|z|=2}\frac{e^z}{z-1}\,dz$? (two decimals)`, hint: r`$2\pi i\,e^1$.`, num: 17.08, tol: 0.01, why: r`$2\pi e\approx17.079$.` },
    ],
    qs: [
      nq('application', r`What is $\oint_{|z|=1}\frac{\sin z}{z^3}\,dz$?`, 0, 0, r`$\frac{2\pi i}{2!}\sin''(0)=0$.`, 'Derivative formula'),
      nq('application', r`$|f|\le10$ on $|z|=2$. What upper bound does Cauchy’s estimate give for $|f''(0)|$?`, 5, 0, r`$\frac{2!\cdot10}{2^2}=5$.`, 'Cauchy’s estimate'),
      nq('application', r`What is the maximum of $|e^z|$ on the closed unit disc? (three decimals)`, 2.718, 0.001, r`$|e^z|=e^x$, largest at $z=1$ on the boundary.`, 'Maximum modulus'),
      mc('concept', 'What does Liouville’s theorem say?', [
        ['A bounded function holomorphic on all of ℂ is constant', 'Correct.'],
        ['Every holomorphic function is bounded', 'False.'],
        ['Bounded functions are holomorphic', 'False.'],
        ['Entire functions have no zeros', 'False.'],
      ], 'Bounded entire means constant.', 'Liouville'),
      mc('transfer', 'Why does every non-constant polynomial with complex coefficients have a complex root?', [
        ['Otherwise 1/p would be a bounded entire function, hence constant by Liouville', 'Correct.'],
        ['By the intermediate value theorem', 'That works only for real odd-degree polynomials.'],
        ['By the quadratic formula', 'Only for degree 2.'],
        ['It is an axiom', 'It is a theorem.'],
      ], 'Fundamental theorem of algebra via Liouville.', 'Fundamental theorem of algebra'),
      mc('interpretation', 'A holomorphic f on the closed unit disc has |f| = 3 everywhere on the boundary circle and |f(0)| = 5. What follows?', [
        ['This is impossible by the maximum modulus principle', 'Correct.'],
        ['f is constant 5', 'A constant would have |f| = 5 on the boundary too.'],
        ['f has a pole at 0', 'f is holomorphic.'],
        ['Nothing', 'The principle rules it out.'],
      ], 'Maximum on the boundary.', 'Maximum modulus'),
    ],
  },
  {
    id: 'ca-u4-4-1',
    title: 'Taylor and Laurent Series',
    core: r`**Taylor’s theorem (complex).** If $f$ is holomorphic on the disc $|z-a|<R$, then
$$f(z)=\sum_{n\ge0}c_n(z-a)^n,\qquad c_n=\frac{f^{(n)}(a)}{n!}=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}dw,$$
on the whole disc. The **radius of convergence is the distance to the nearest singularity**. This explains real puzzles: $\frac1{1+x^2}$ is smooth on $\mathbb R$, yet its series at $0$ has radius 1, because of the singularities at $\pm i$. At $x=c$ the radius is $\sqrt{c^2+1}$.

**Laurent series.** On an annulus $r<|z-a|<R$ where $f$ is holomorphic,
$$f(z)=\sum_{n=-\infty}^{\infty}c_n(z-a)^n,$$
with a **principal part** of negative powers. The same function can have different Laurent series on different annuli. For $\frac1{z(1-z)}$:
- on $0<|z|<1$: $\frac1z\sum_{n\ge0}z^n=\frac1z+1+z+z^2+\cdots$;
- on $|z|>1$: $-\frac1{z^2}\sum_{n\ge0}z^{-n}=-\frac1{z^2}-\frac1{z^3}-\cdots$.

Standard series: $e^z=\sum\frac{z^n}{n!}$ ($R=\infty$), $\sin z=z-\frac{z^3}6+\cdots$, $\frac1{1-z}=\sum z^n$ ($R=1$), and $e^{1/z}=\sum_{n\ge0}\frac{z^{-n}}{n!}$ on $|z|>0$, whose coefficient of $z^{-1}$ is $1$.`,
    terms: [
      ['Taylor series', r`$\sum c_n(z-a)^n$ with $c_n=f^{(n)}(a)/n!$.`],
      ['Laurent series', 'A series with negative powers, valid on an annulus.'],
      ['Principal part', 'The negative-power terms of a Laurent series.'],
      ['Radius of convergence', 'Distance from the centre to the nearest singularity.'],
    ],
    math: [
      [r`c_n=\frac1{2\pi i}\oint\frac{f(w)}{(w-a)^{n+1}}\,dw`, 'Coefficients from Cauchy’s formula (valid for Laurent too).'],
      [r`\frac1{1+x^2}=\sum(-1)^nx^{2n},\ |x|<1`, 'Radius 1 because of ±i.'],
    ],
    example: {
      title: 'Radius from singularities',
      q: r`What is the radius of the Taylor series of $\frac1{z-3}$ at $z=1$?`,
      a: r`The only singularity is $3$, at distance $2$ from $1$, so the radius is $2$.`,
    },
    pitfall: [r`“A function smooth on all of $\mathbb R$ has a Taylor series converging on all of $\mathbb R$.”`, r`$\frac1{1+x^2}$ is smooth on $\mathbb R$, but complex singularities at $\pm i$ limit its series at 0 to $|x|<1$.`],
    extension: ['Numerical analysis', 'The distance to the nearest complex singularity governs how fast polynomial approximations of a real function converge, so numerical analysts look in the complex plane to explain real-line behaviour.'],
    checks: [
      { p: r`What is the radius of convergence of the Taylor series of $\frac1{1+z^2}$ at 0?`, hint: r`Singularities at $\pm i$.`, num: 1, tol: 0, why: r`$|{\pm i}|=1$.` },
      { p: r`What is the coefficient of $z^{-1}$ in the Laurent series of $e^{1/z}$?`, hint: r`$\sum z^{-n}/n!$.`, num: 1, tol: 0, why: r`$n=1$: $1/1!$.` },
    ],
    qs: [
      nq('application', r`What is the radius of the Taylor series of $\frac1{z-3}$ at $z=1$?`, 2, 0, 'Distance to 3.', 'Radius'),
      nq('application', r`What is the coefficient of $z^3$ in the Maclaurin series of $\sin z$? (four decimals)`, -0.1667, 0.0001, r`$-\frac1{3!}$.`, 'Taylor coefficients'),
      nq('application', r`On $0<|z|<1$, what is the coefficient of $z^2$ in the Laurent series of $\frac1{z(1-z)}$?`, 1, 0, r`$\frac1z+1+z+z^2+\cdots$.`, 'Laurent series'),
      mc('concept', 'What determines the radius of convergence of the Taylor series of a holomorphic function at a?', [
        ['The distance from a to the nearest singularity', 'Correct.'],
        ['The size of the function', 'No.'],
        ['The real-line behaviour only', 'Complex singularities count.'],
        ['It is always infinite', 'Only for entire functions.'],
      ], 'Nearest singularity.', 'Radius'),
      mc('transfer', r`A student is puzzled that the series of $\frac1{1+x^2}$ at 0 diverges at $x=1.5$ though the function is perfectly smooth there. What is the explanation?`, [
        [r`The complex singularities $\pm i$ are at distance 1 from 0`, 'Correct.'],
        ['The function has a real singularity at 1', 'It does not.'],
        ['Rounding error', 'The divergence is exact.'],
        ['Taylor series never converge beyond 1', 'eˣ converges everywhere.'],
      ], 'Complex singularities control real series.', 'Radius'),
      mc('interpretation', r`$\frac1{z(1-z)}$ has one Laurent series on $0<|z|<1$ and another on $|z|>1$. Is that a contradiction?`, [
        ['No: Laurent series are unique on each annulus, and these are different annuli', 'Correct.'],
        ['Yes: Laurent series are unique', 'Unique per annulus.'],
        ['Yes: one must be wrong', 'Both are right on their annuli.'],
        ['Only the first is valid', 'Both are valid.'],
      ], 'One series per annulus.', 'Laurent series'),
    ],
  },
  {
    id: 'ca-u4-4-2',
    title: 'Classification of Singularities',
    core: r`An **isolated singularity** $a$ of $f$ is a point where $f$ is holomorphic on a punctured disc $0<|z-a|<r$ but not at $a$. Its type is read from the Laurent series there:

- **removable**: no negative powers. $f$ is bounded near $a$ and extends holomorphically; e.g. $\frac{\sin z}z\to1$ and $\frac{e^z-1}z\to1$ at $0$. (Riemann’s theorem: bounded near $a$ implies removable.)
- **pole of order $m$**: finitely many negative powers, the lowest being $(z-a)^{-m}$. Then $|f|\to\infty$, and $(z-a)^mf$ is holomorphic and non-zero at $a$. If $f=\frac gh$ with $g(a)\ne0$ and $h$ having a zero of order $m$ at $a$, then $f$ has a pole of order $m$. E.g. $\frac1{z^2(z-1)}$ has a pole of order 2 at 0; $\frac1{\sin^2z}$ also has order 2 at 0; $\frac1{z^4+1}$ has four simple poles.
- **essential**: infinitely many negative powers, e.g. $e^{1/z}$ and $\sin\frac1z$ at 0. **Casorati–Weierstrass**: near an essential singularity $f$ comes arbitrarily close to every complex value (Picard: it takes every value, with at most one exception, infinitely often).

**Zeros.** A zero of order $m$ has $f(a)=\dots=f^{(m-1)}(a)=0\ne f^{(m)}(a)$; e.g. $1-\cos z=\frac{z^2}2-\cdots$ has a zero of order 2 at 0. Zeros of a non-zero holomorphic function are isolated.`,
    terms: [
      ['Isolated singularity', 'A point where f is holomorphic nearby but not at the point.'],
      ['Removable singularity', 'No negative powers; f extends holomorphically.'],
      ['Pole of order m', r`Lowest power $(z-a)^{-m}$.`],
      ['Essential singularity', 'Infinitely many negative powers.'],
      ['Order of a zero', 'The first non-vanishing derivative.'],
    ],
    math: [
      [r`f=\sum_{n\ge-m}c_n(z-a)^n,\ c_{-m}\ne0`, 'Pole of order m.'],
      [r`\lim_{z\to a}(z-a)^mf(z)\ne0,\infty`, 'Test for a pole of order m.'],
    ],
    example: {
      title: 'Classifying at 0',
      q: r`Classify the singularity of $\frac{1-\cos z}{z^5}$ at 0.`,
      a: r`$1-\cos z=\frac{z^2}2-\frac{z^4}{24}+\cdots$, so the function is $\frac1{2z^3}-\frac1{24z}+\cdots$: a pole of order $5-2=3$.`,
    },
    pitfall: [r`“$\frac{\sin z}z$ has a pole at 0 because the denominator vanishes.”`, r`The numerator vanishes too; the quotient tends to 1, so the singularity is removable.`],
    extension: ['Resonance', 'The response of a damped oscillator to a driving frequency is a rational function whose poles lie in the complex frequency plane; the closer a pole is to the real axis, the sharper the resonance peak.'],
    checks: [
      { p: r`What is the order of the pole of $\frac1{z^2(z-1)}$ at 0?`, hint: r`Factor $z^2$.`, num: 2, tol: 0, why: r`$\frac1{z-1}$ is holomorphic and non-zero at 0.` },
      { p: r`What value removes the singularity of $\frac{\sin z}z$ at 0?`, hint: 'The limit.', num: 1, tol: 0, why: r`$\frac{\sin z}z=1-\frac{z^2}6+\cdots$.` },
    ],
    qs: [
      nq('application', r`What is the order of the zero of $1-\cos z$ at 0?`, 2, 0, r`$\frac{z^2}2-\cdots$.`, 'Zeros'),
      nq('application', r`How many poles does $\frac1{z^4+1}$ have?`, 4, 0, r`The four fourth roots of $-1$, each simple.`, 'Poles'),
      nq('application', r`What is the order of the pole of $\frac1{\sin^2z}$ at 0?`, 2, 0, r`$\sin^2z$ has a zero of order 2.`, 'Poles'),
      mc('concept', 'How is an essential singularity recognised from the Laurent series?', [
        ['Infinitely many negative powers have non-zero coefficients', 'Correct.'],
        ['No negative powers', 'That is removable.'],
        ['Finitely many negative powers', 'That is a pole.'],
        ['The constant term is zero', 'Irrelevant.'],
      ], 'Infinite principal part.', 'Essential singularity'),
      mc('transfer', 'A transfer function in control engineering is 1/((s + 1)(s + 2)²). What are its singularities?', [
        ['A simple pole at −1 and a pole of order 2 at −2', 'Correct.'],
        ['Two simple poles', 'The squared factor gives order 2.'],
        ['Essential singularities', 'Rational functions have only poles.'],
        ['Removable singularities', 'The numerator does not vanish there.'],
      ], 'Order from the factor’s multiplicity.', 'Poles'),
      mc('interpretation', r`Near 0, $e^{1/z}$ takes every non-zero complex value infinitely often. Which theorem describes this?`, [
        ['Picard’s theorem for essential singularities', 'Correct (with Casorati–Weierstrass as the weaker version).'],
        ['Liouville’s theorem', 'That concerns bounded entire functions.'],
        ['Riemann’s removable singularity theorem', 'The singularity is not removable.'],
        ['The maximum modulus principle', 'Unrelated.'],
      ], 'Wild behaviour at essential singularities.', 'Essential singularity'),
    ],
  },
];
