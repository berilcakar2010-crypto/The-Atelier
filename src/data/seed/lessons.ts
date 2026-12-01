import type { Lesson } from '../../domain/types';

/**
 * Seed lessons. Written for The Atelier (provenance "authored"): checked for
 * correctness, but not reviewed by an independent subject-matter expert.
 * Markdown supports **bold**, *italic*, `code`, "- " lists and $inline$ /
 * $$display$$ KaTeX.
 */
const r = String.raw;
const D = '2026-12-01T00:00:00.000Z';

const derivative: Lesson = {
  id: 'lesson-derivative',
  nodeId: 'calc-u2-derivative',
  title: 'The Derivative as a Limit of Secant Slopes',
  provenance: 'authored',
  updatedAt: D,
  references: [
    { id: 'ref-os-calc1-3.1', title: 'Calculus Volume 1, §3.1 Defining the Derivative', author: 'OpenStax', url: 'https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative' },
    { id: 'ref-ced-calc', title: 'AP Calculus AB and BC CED, Unit 2', author: 'College Board', url: 'https://apcentral.collegeboard.org/courses/ap-calculus-bc' },
  ],
  blocks: [
    { type: 'heading', text: 'The problem: change at an instant' },
    {
      type: 'text',
      md: r`A car's average speed over a trip is easy: distance divided by time. But the speedometer shows a speed *at one instant*, and at a single instant no time passes and no distance is covered. The ratio would be $\frac{0}{0}$, which is not a number.

Calculus resolves this by not looking at the instant itself. Instead it looks at average rates over shorter and shorter intervals that *contain* the instant, and asks what value those averages approach. That value, if it exists, is the instantaneous rate of change. You already have the tool for "the value approached": the limit.`,
    },
    { type: 'figure', figure: 'secant-tangent', caption: 'Plate I. Secant lines through (a, f(a)) and (a+h, f(a+h)) pivot towards the tangent line as h shrinks.' },
    {
      type: 'definition',
      term: 'Difference quotient',
      md: r`For a function $f$, a point $a$ and a nonzero number $h$, the difference quotient $\dfrac{f(a+h)-f(a)}{h}$ is the average rate of change of $f$ on the interval between $a$ and $a+h$. Geometrically it is the slope of the **secant line** through $(a, f(a))$ and $(a+h, f(a+h))$.`,
    },
    {
      type: 'definition',
      term: 'Derivative at a point',
      md: r`The derivative of $f$ at $a$ is
$$f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h},$$
provided this limit exists (as a finite number). If it exists, $f$ is **differentiable** at $a$, and the line through $(a,f(a))$ with slope $f'(a)$ is the **tangent line**. An equivalent form, writing $x=a+h$, is $f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$.`,
    },
    { type: 'heading', text: 'Computing a derivative from the definition' },
    {
      type: 'text',
      md: r`Direct substitution of $h=0$ always produces $\frac{0}{0}$ for a continuous function. The method is therefore: simplify the quotient algebraically *while $h\neq 0$* until the factor of $h$ in the denominator cancels, and only then let $h\to 0$.`,
    },
    {
      type: 'derivation',
      title: 'Derivative of f(x) = x² at x = a',
      steps: [
        { tex: r`\frac{f(a+h)-f(a)}{h}=\frac{(a+h)^2-a^2}{h}`, note: 'Substitute into the difference quotient.' },
        { tex: r`=\frac{a^2+2ah+h^2-a^2}{h}`, note: 'Expand (a+h)².' },
        { tex: r`=\frac{2ah+h^2}{h}=\frac{h(2a+h)}{h}=2a+h\quad(h\neq 0)`, note: 'Cancel h. This is legitimate because the limit never uses h = 0 itself.' },
        { tex: r`f'(a)=\lim_{h\to 0}(2a+h)=2a`, note: '2a + h is a polynomial in h, so its limit is found by substitution.' },
      ],
    },
    {
      type: 'text',
      md: r`Because the result holds at every $a$, we obtain a new function, the **derivative function** $f'(x)=2x$. Common notations for the same object are $f'(x)$, $y'$, $\dfrac{dy}{dx}$ and $\dfrac{d}{dx}f(x)$. Leibniz's $\frac{dy}{dx}$ is a reminder that the derivative is the limit of $\frac{\Delta y}{\Delta x}$.`,
    },
    {
      type: 'example',
      title: 'Worked example: a polynomial',
      md: r`Use the definition to find $f'(2)$ for $f(x)=3x^2-5x$.`,
      solution: r`$f(2)=12-10=2$ and $f(2+h)=3(4+4h+h^2)-10-5h=2+7h+3h^2$.
So $\dfrac{f(2+h)-f(2)}{h}=\dfrac{7h+3h^2}{h}=7+3h$ for $h\neq0$, and $f'(2)=\lim_{h\to0}(7+3h)=7$.
Check with the power rule you will meet in topic 2.5: $f'(x)=6x-5$, so $f'(2)=7$.`,
    },
    {
      type: 'example',
      title: 'Worked example: the tangent line',
      md: r`Find the equation of the tangent line to $y=x^2$ at $x=3$.`,
      solution: r`From the derivation, the slope is $f'(3)=2\cdot 3=6$. The point is $(3,9)$. Point–slope form: $y-9=6(x-3)$, i.e. $y=6x-9$.`,
    },
    { type: 'heading', text: 'Interpreting the derivative' },
    {
      type: 'text',
      md: r`The units of $f'(a)$ are (units of output) per (unit of input). If $s(t)$ is position in metres and $t$ is time in seconds, $s'(t)$ is velocity in metres per second. A positive derivative means the output is increasing at that input; its size says how fast.

Numerically, a difference quotient with small $h$ gives an **estimate** of the derivative. Using values on both sides (a symmetric quotient $\frac{f(a+h)-f(a-h)}{2h}$) usually gives a better estimate, which is why AP questions often ask for the slope between the two table values that bracket the point.`,
    },
    {
      type: 'misconception',
      claim: 'The derivative is the secant slope for a very small h.',
      md: r`Any fixed $h$, however small, gives an average rate and therefore an *approximation*. The derivative is the value those approximations approach, the limit, which is not itself any one of them.`,
    },
    {
      type: 'misconception',
      claim: 'If f is continuous at a, then f′(a) exists.',
      md: r`Continuity is necessary but not sufficient. For $f(x)=|x|$ at $0$, the difference quotient is $\frac{|h|}{h}$, which equals $-1$ for $h<0$ and $+1$ for $h>0$. The one-sided limits differ, so $f'(0)$ does not exist even though $f$ is continuous there (a "corner"). Topic 2.4 shows the converse does hold: differentiable implies continuous.`,
    },
    {
      type: 'advanced',
      title: 'University extension: the derivative as best linear approximation',
      md: r`An equivalent definition: $f$ is differentiable at $a$ with derivative $L$ exactly when
$$f(a+h)=f(a)+L\,h+\varepsilon(h)\,h\quad\text{with}\quad \varepsilon(h)\to 0 \text{ as } h\to 0.$$
In words, near $a$ the function equals a linear function plus an error that vanishes faster than $h$. This is the formulation that generalises to functions of several variables, where the derivative becomes a matrix (the Jacobian). See any multivariable analysis text, e.g. Spivak, *Calculus on Manifolds*, ch. 2.`,
    },
    {
      type: 'connection',
      md: 'Builds on limits (topic 1.2). The same "limit of approximations" idea defines the definite integral via Riemann sums (topic 6.2), and the Fundamental Theorem (6.4) shows that differentiation and integration undo each other.',
      nodeIds: ['calc-u1-limits', 'calc-u6-riemann'],
    },
  ],
  guided: [
    {
      id: 'g-der-numeric',
      title: 'From secants to the tangent, numerically',
      intro: r`Take $f(x)=x^2$ and the point $a=3$. You will watch the secant slope approach the derivative and then write the tangent line.`,
      steps: [
        {
          prompt: r`Compute the difference quotient $\frac{f(3+h)-f(3)}{h}$ for $h=0.1$.`,
          hint: r`$f(3.1)=9.61$ and $f(3)=9$.`,
          check: { kind: 'numeric', value: 6.1, tolerance: 0.001 },
          explanation: r`$(9.61-9)/0.1=6.1$.`,
        },
        {
          prompt: r`Now compute it for $h=0.01$.`,
          hint: r`$3.01^2=9.0601$.`,
          check: { kind: 'numeric', value: 6.01, tolerance: 0.0001 },
          explanation: r`$(9.0601-9)/0.01=6.01$. The pattern is $6+h$.`,
        },
        {
          prompt: r`Algebraically the quotient equals $6+h$ for $h\ne0$. What value does it approach as $h\to0$?`,
          hint: 'Substitute h = 0 into the simplified expression, not the original quotient.',
          check: { kind: 'numeric', value: 6, tolerance: 0.0001 },
          explanation: r`$\lim_{h\to0}(6+h)=6$, so $f'(3)=6$.`,
        },
        {
          prompt: r`The tangent line at $x=3$ has the form $y=6x+b$. Enter $b$.`,
          hint: 'The line passes through (3, 9).',
          check: { kind: 'numeric', value: -9, tolerance: 0.0001 },
          explanation: r`$9=6\cdot3+b$, so $b=-9$ and the tangent line is $y=6x-9$.`,
        },
      ],
    },
    {
      id: 'g-der-reciprocal',
      title: 'The definition for f(x) = 1/x',
      intro: r`Less guidance this time. Find $f'(2)$ for $f(x)=\frac1x$ from the definition.`,
      steps: [
        {
          prompt: r`Simplify $\dfrac{\frac{1}{2+h}-\frac12}{h}$ for $h\neq0$.`,
          hint: 'Combine the two fractions in the numerator over a common denominator first.',
          check: {
            kind: 'choice',
            correctId: 'a',
            options: [
              { id: 'a', text: r`$-\dfrac{1}{2(2+h)}$` },
              { id: 'b', text: r`$\dfrac{1}{2(2+h)}$` },
              { id: 'c', text: r`$-\dfrac{h}{2(2+h)}$` },
              { id: 'd', text: r`$-\dfrac14$` },
            ],
          },
          explanation: r`$\frac{1}{2+h}-\frac12=\frac{2-(2+h)}{2(2+h)}=\frac{-h}{2(2+h)}$; dividing by $h$ gives $-\frac{1}{2(2+h)}$. Option (c) forgets to divide by $h$; (d) is already the limit, not the simplified quotient.`,
        },
        {
          prompt: r`Now take the limit as $h\to0$. Enter $f'(2)$ as a decimal.`,
          hint: 'Substitute h = 0 into the simplified expression.',
          check: { kind: 'numeric', value: -0.25, tolerance: 0.0001 },
          explanation: r`$f'(2)=-\frac{1}{2\cdot2}=-\frac14$. The graph of $1/x$ is decreasing at $x=2$, consistent with a negative slope.`,
        },
      ],
    },
  ],
};

const riemann: Lesson = {
  id: 'lesson-riemann',
  nodeId: 'calc-u6-riemann',
  title: 'Approximating Accumulation with Riemann Sums',
  provenance: 'authored',
  updatedAt: D,
  references: [
    { id: 'ref-os-calc1-5.1', title: 'Calculus Volume 1, §5.1 Approximating Areas', author: 'OpenStax', url: 'https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas' },
    { id: 'ref-os-calc2-3.6', title: 'Calculus Volume 2, §3.6 Numerical Integration (error bounds)', author: 'OpenStax', url: 'https://openstax.org/books/calculus-volume-2/pages/3-6-numerical-integration' },
  ],
  blocks: [
    { type: 'heading', text: 'Why rectangles?' },
    {
      type: 'text',
      md: r`If water flows into a tank at a constant 5 litres per minute for 8 minutes, the total is $5\times8=40$ litres: rate × time, the area of a rectangle under a horizontal rate graph. When the rate *varies*, no single multiplication works. The idea of a Riemann sum is to cut the time interval into short pieces, pretend the rate is constant on each piece, and add up the resulting rectangles.`,
    },
    { type: 'figure', figure: 'riemann-plate', caption: 'Plate II. A left Riemann sum: each rectangle takes its height from the left end of its subinterval.' },
    {
      type: 'definition',
      term: 'Partition',
      md: r`Dividing $[a,b]$ into $n$ subintervals of equal width $\Delta x=\frac{b-a}{n}$ gives the points $x_i=a+i\,\Delta x$ for $i=0,1,\dots,n$, so $x_0=a$ and $x_n=b$. (Widths may also be unequal, as in tables of data.)`,
    },
    {
      type: 'definition',
      term: 'Left, right and midpoint sums',
      md: r`$$L_n=\sum_{i=0}^{n-1} f(x_i)\,\Delta x,\qquad R_n=\sum_{i=1}^{n} f(x_i)\,\Delta x,\qquad M_n=\sum_{i=1}^{n} f\!\left(\tfrac{x_{i-1}+x_i}{2}\right)\Delta x.$$
Each term is a rectangle: width $\Delta x$ times a height sampled from the subinterval.`,
    },
    {
      type: 'derivation',
      title: 'Why the trapezoidal sum is the average of L and R',
      steps: [
        { tex: r`\text{Trapezoid on }[x_{i-1},x_i]:\ \ \tfrac{f(x_{i-1})+f(x_i)}{2}\,\Delta x`, note: 'Area of a trapezoid: average of the parallel sides times the width.' },
        { tex: r`T_n=\sum_{i=1}^{n}\tfrac{f(x_{i-1})+f(x_i)}{2}\,\Delta x=\tfrac12\sum_{i=1}^{n}f(x_{i-1})\Delta x+\tfrac12\sum_{i=1}^{n}f(x_i)\Delta x`, note: 'Split the sum.' },
        { tex: r`T_n=\tfrac12(L_n+R_n)=\tfrac{\Delta x}{2}\big[f(x_0)+2f(x_1)+\dots+2f(x_{n-1})+f(x_n)\big]`, note: 'The first sum is L, the second is R. Interior points appear in both, hence the factor 2.' },
      ],
    },
    {
      type: 'example',
      title: 'Worked example: f(x) = x² on [0, 2] with n = 4',
      md: r`Compute $L_4$, $R_4$, $M_4$ and $T_4$, and compare with the exact value $\int_0^2 x^2\,dx=\frac83\approx2.667$ (which you will be able to verify after topic 6.7).`,
      solution: r`$\Delta x=0.5$; $x_i=0,0.5,1,1.5,2$ with $f(x_i)=0,0.25,1,2.25,4$.
- $L_4=0.5(0+0.25+1+2.25)=1.75$
- $R_4=0.5(0.25+1+2.25+4)=3.75$
- $T_4=\tfrac12(1.75+3.75)=2.75$
- Midpoints $0.25,0.75,1.25,1.75$ give $f=0.0625,0.5625,1.5625,3.0625$, so $M_4=0.5(5.25)=2.625$.

So $L_4<M_4<\frac83<T_4<R_4$.`,
    },
    { type: 'heading', text: 'Over- or under-estimate?' },
    {
      type: 'text',
      md: r`The direction of the error can often be decided without computing anything:
- If $f$ is **increasing** on $[a,b]$, each left rectangle sits below the curve, so $L_n$ underestimates and $R_n$ overestimates. (Reversed for decreasing $f$.)
- If $f$ is **concave up**, each trapezoid's top edge (a chord) lies above the curve, so $T_n$ overestimates; the midpoint rectangle has the same area as the tangent-line trapezoid at the midpoint, which lies below the curve, so $M_n$ underestimates. (Reversed for concave down.)

The example confirms both rules: $x^2$ is increasing and concave up on $[0,2]$.`,
    },
    {
      type: 'misconception',
      claim: 'A Riemann sum always gives an area.',
      md: r`Where $f(x)<0$, the product $f(x_i)\Delta x$ is negative. A Riemann sum approximates the **net (signed) accumulation**. For a velocity function it estimates displacement, not total distance.`,
    },
    {
      type: 'misconception',
      claim: 'The midpoint sum is the average of the left and right sums.',
      md: r`That average is the trapezoidal sum. The midpoint sum samples $f$ at the centre of each subinterval, which is generally a different number (2.625 versus 2.75 in the example).`,
    },
    {
      type: 'advanced',
      title: 'University extension: error bounds',
      md: r`If $|f'(x)|\le M_1$ on $[a,b]$, then $|L_n-I|\le\dfrac{M_1(b-a)^2}{2n}$ (likewise for $R_n$), so doubling $n$ roughly halves the error. If $|f''(x)|\le K$, then
$$|M_n-I|\le\frac{K(b-a)^3}{24n^2},\qquad |T_n-I|\le\frac{K(b-a)^3}{12n^2},$$
so doubling $n$ roughly quarters the error. Simpson's rule, $S_{2n}=\frac{2M_n+T_n}{3}$, cancels the leading error terms and is exact for cubics. Not assessed on the AP exam.`,
    },
    {
      type: 'connection',
      md: 'Letting n → ∞ turns the sum into the definite integral (topic 6.3). The Fundamental Theorem (6.4) connects this accumulation to antiderivatives, the inverse of the derivative (topic 2.2).',
      nodeIds: ['calc-u6-6-3', 'calc-u2-derivative'],
    },
  ],
  guided: [
    {
      id: 'g-rs-table',
      title: 'Riemann sums from a table with unequal widths',
      intro: r`Water flows into a tank at rate $r(t)$ litres per minute, measured at $t=0,2,5,9$ minutes: $r=3,7,8,4$. Estimate the total inflow from $t=0$ to $t=9$.`,
      steps: [
        {
          prompt: 'Compute the left Riemann sum using the three subintervals given by the table.',
          hint: 'Widths are 2, 3 and 4. Heights come from the left end of each: 3, 7, 8.',
          check: { kind: 'numeric', value: 59, tolerance: 0.001, unit: 'L' },
          explanation: r`$3\cdot2+7\cdot3+8\cdot4=6+21+32=59$ L.`,
        },
        {
          prompt: 'Compute the right Riemann sum.',
          hint: 'Heights come from the right end: 7, 8, 4.',
          check: { kind: 'numeric', value: 54, tolerance: 0.001, unit: 'L' },
          explanation: r`$7\cdot2+8\cdot3+4\cdot4=14+24+16=54$ L.`,
        },
        {
          prompt: 'Compute the trapezoidal sum.',
          hint: 'Average each pair of heights and multiply by that width, or average L and R.',
          check: { kind: 'numeric', value: 56.5, tolerance: 0.001, unit: 'L' },
          explanation: r`$\frac{3+7}{2}\cdot2+\frac{7+8}{2}\cdot3+\frac{8+4}{2}\cdot4=10+22.5+24=56.5$ L, which equals $\frac{59+54}{2}$.`,
        },
        {
          prompt: 'Can you conclude whether 56.5 L over- or under-estimates the true inflow?',
          hint: 'What would you need to know about r between the measurements?',
          check: {
            kind: 'choice',
            correctId: 'a',
            options: [
              { id: 'a', text: 'No: the table says nothing about the concavity of r between measurements.' },
              { id: 'b', text: 'Yes, an overestimate, because r rises then falls.' },
              { id: 'c', text: 'Yes, an underestimate, because trapezoids always underestimate.' },
            ],
          },
          explanation:
            'The trapezoid rule over- or under-estimates according to concavity, and a table of four values does not determine the concavity of r between the points. Any justified claim needs extra information, such as being told r is concave down.',
        },
      ],
    },
  ],
};

const enzyme: Lesson = {
  id: 'lesson-enzyme-catalysis',
  nodeId: 'bio-u3-enzyme-catalysis',
  title: 'How Enzymes Speed Up Reactions',
  provenance: 'authored',
  updatedAt: D,
  references: [
    { id: 'ref-os-bioap-6.5', title: 'Biology for AP Courses, §6.5 Enzymes', author: 'OpenStax', url: 'https://openstax.org/books/biology-ap-courses/pages/6-5-enzymes' },
    { id: 'ref-berg', title: 'Biochemistry, ch. 8 Enzymes: Basic Concepts and Kinetics', author: 'Berg, Tymoczko, Gatto, Stryer', note: 'University-level reference for Michaelis–Menten kinetics.' },
  ],
  blocks: [
    { type: 'heading', text: 'Favourable is not the same as fast' },
    {
      type: 'text',
      md: r`Many reactions in a cell release free energy ($\Delta G<0$) and so *can* proceed on their own, yet they happen extremely slowly. Sucrose in a sugar bowl does not spontaneously hydrolyse into glucose and fructose, although the reaction is exergonic. The reason is the **activation energy**: before reactant bonds can rearrange into product bonds, the molecules must pass through an unstable, high-energy arrangement called the **transition state**.`,
    },
    { type: 'figure', figure: 'energy-profile', caption: 'Plate III. Free energy along the reaction coordinate, without (dashed) and with (solid) an enzyme. ΔG is unchanged; only the barrier is lowered.' },
    {
      type: 'definition',
      term: 'Activation energy (Eₐ)',
      md: 'The free energy that reactants must acquire to reach the transition state. The fraction of molecules with enough energy at a given moment falls steeply as Eₐ rises, so a smaller barrier means many more successful reactions per second.',
    },
    {
      type: 'text',
      md: r`An **enzyme** is a biological catalyst, almost always a protein, that lowers the activation energy. It does so by binding substrates in its **active site** and stabilising the transition state: holding substrates in the correct orientation, straining bonds that must break, providing a local chemical environment (for example acidic or basic amino-acid side chains) and sometimes forming brief covalent bonds with the substrate.

Crucially, the enzyme does **not** change $\Delta G$ or the equilibrium position. It speeds the forward and reverse reactions by the same factor, so equilibrium is simply reached sooner. The enzyme is unchanged at the end and can act again.`,
    },
    { type: 'figure', figure: 'enzyme-active-site', caption: 'Plate IV. Substrate binding at the active site (induced fit). The shape and charge of the site complement the substrate.' },
    {
      type: 'definition',
      term: 'Active site and specificity',
      md: 'The active site is a pocket formed by the folding of the polypeptide (tertiary structure). Its shape and the charges of the side chains lining it complement a particular substrate, which explains specificity. Binding often causes a small change in shape that tightens the fit (induced fit).',
    },
    { type: 'heading', text: 'Rate versus substrate concentration' },
    {
      type: 'text',
      md: r`With a fixed amount of enzyme, measure the initial rate $v_0$ at several substrate concentrations $[S]$. At low $[S]$, most active sites are empty, and doubling $[S]$ roughly doubles the rate. At high $[S]$ nearly every active site is occupied at any moment: the enzyme is **saturated**, and the rate approaches a ceiling $V_{\max}$ set by how fast each enzyme can convert substrate and by how much enzyme there is. The curve is described by the Michaelis–Menten equation:`,
    },
    { type: 'math', tex: r`v_0=\frac{V_{\max}\,[S]}{K_m+[S]}`, caption: 'Michaelis–Menten equation' },
    {
      type: 'derivation',
      title: 'What K_m means, read from the equation',
      steps: [
        { tex: r`[S]=K_m\ \Rightarrow\ v_0=\frac{V_{\max}K_m}{K_m+K_m}=\frac{V_{\max}}{2}`, note: 'K_m is the substrate concentration that gives half the maximum rate.' },
        { tex: r`[S]\ll K_m\ \Rightarrow\ v_0\approx\frac{V_{\max}}{K_m}[S]`, note: 'At low substrate the rate is nearly proportional to [S].' },
        { tex: r`[S]\gg K_m\ \Rightarrow\ v_0\approx V_{\max}`, note: 'At high substrate the rate levels off: saturation.' },
      ],
    },
    {
      type: 'assumption',
      md: r`The Michaelis–Menten model assumes initial rates (negligible product, so no reverse reaction), substrate in large excess over enzyme, and a steady-state concentration of the enzyme–substrate complex. The Atelier's enzyme laboratory also multiplies $V_{\max}$ by idealised bell-shaped temperature and pH factors. Those factors illustrate the qualitative pattern and are **not** measured data for any particular enzyme.`,
    },
    { type: 'heading', text: 'Inhibitors and environment' },
    {
      type: 'text',
      md: r`A **competitive inhibitor** resembles the substrate and binds the active site, so substrate and inhibitor compete. Enough substrate out-competes the inhibitor: $V_{\max}$ is unchanged, but more substrate is needed to reach half of it, so the apparent $K_m$ rises: $K_m^{\text{app}}=K_m\left(1+\frac{[I]}{K_i}\right)$, where $K_i$ measures how tightly the inhibitor binds.

A **noncompetitive inhibitor** binds elsewhere (an allosteric site) and changes the enzyme's shape so it works less well. Adding substrate cannot overcome it: $V_{\max}$ falls while $K_m$ (in the idealised "pure" case) is unchanged.

**Temperature.** Raising temperature increases molecular motion and collision frequency, so the rate rises, until thermal motion breaks the hydrogen bonds and ionic interactions that hold the tertiary structure. The active site loses its shape (**denaturation**) and the rate falls sharply. **pH** changes the charges on amino-acid side chains; away from the optimum, ionic and hydrogen bonds are disrupted, both in the active site and in the overall fold.`,
    },
    {
      type: 'example',
      title: 'Worked example',
      md: r`An enzyme has $K_m=2$ mM and $V_{\max}=100\ \mu\text{mol/min}$. What is the initial rate at $[S]=6$ mM? What happens if a competitive inhibitor is added with $[I]=K_i$?`,
      solution: r`Without inhibitor: $v_0=\frac{100\cdot6}{2+6}=75\ \mu$mol/min.
With $[I]=K_i$: $K_m^{\text{app}}=2(1+1)=4$ mM, so $v_0=\frac{100\cdot6}{4+6}=60\ \mu$mol/min. Raising $[S]$ far above 4 mM would bring the rate back towards 100.`,
    },
    {
      type: 'misconception',
      claim: 'Enzymes make unfavourable reactions happen.',
      md: 'Enzymes change the rate, not the direction. An endergonic reaction proceeds only if it is coupled to an exergonic one, typically ATP hydrolysis (topic 3.4).',
    },
    {
      type: 'misconception',
      claim: 'Enzymes are used up in the reaction.',
      md: 'The enzyme is regenerated after each catalytic cycle. A single enzyme molecule can convert thousands of substrate molecules per second.',
    },
    {
      type: 'misconception',
      claim: 'Cold temperatures denature enzymes in the same way heat does.',
      md: 'Low temperature mainly slows enzymes by reducing molecular motion; activity usually returns on warming. Heat denaturation, by contrast, is often irreversible because the unfolded chains aggregate.',
    },
    {
      type: 'advanced',
      title: 'University extension: k_cat, specificity and linear plots',
      md: r`$V_{\max}=k_{\text{cat}}[E]_T$, where $k_{\text{cat}}$ (the turnover number) is the number of substrate molecules each active site converts per second at saturation. The ratio $k_{\text{cat}}/K_m$ measures catalytic efficiency at low substrate. Historically, $K_m$ and $V_{\max}$ were estimated from the Lineweaver–Burk plot, $\frac{1}{v_0}=\frac{K_m}{V_{\max}}\frac{1}{[S]}+\frac{1}{V_{\max}}$, but this distorts experimental error; modern analysis fits the hyperbola directly by nonlinear regression.`,
    },
    {
      type: 'connection',
      md: 'Enzyme shape comes from protein structure (topic 1.5). Energy coupling (topic 3.4) explains how endergonic steps proceed. Signal-transduction kinases (Unit 4) are enzymes regulated by the same principles.',
      nodeIds: ['bio-u1-1-5', 'bio-u3-3-4'],
    },
  ],
  guided: [
    {
      id: 'g-enz-curve',
      title: 'Reading a kinetics curve',
      intro: r`An enzyme has $V_{\max}=80$ (rate units) and $K_m=4$ mM.`,
      steps: [
        {
          prompt: 'What is the initial rate at [S] = 4 mM?',
          hint: 'What is special about [S] = K_m?',
          check: { kind: 'numeric', value: 40, tolerance: 0.01 },
          explanation: 'At [S] = K_m the rate is half of V_max: 40.',
        },
        {
          prompt: 'What is the initial rate at [S] = 12 mM?',
          hint: r`$v_0=\frac{V_{\max}[S]}{K_m+[S]}$`,
          check: { kind: 'numeric', value: 60, tolerance: 0.01 },
          explanation: r`$\frac{80\cdot12}{4+12}=60$. Tripling [S] did not triple the rate: the enzyme is approaching saturation.`,
        },
        {
          prompt: 'A competitive inhibitor is added with [I] = K_i. What is the rate at [S] = 12 mM now?',
          hint: r`$K_m^{\text{app}}=K_m(1+[I]/K_i)$.`,
          check: { kind: 'numeric', value: 48, tolerance: 0.01 },
          explanation: r`$K_m^{\text{app}}=8$ mM, so $v_0=\frac{80\cdot12}{8+12}=48$.`,
        },
        {
          prompt: 'How could the rate be brought back close to 80 with this inhibitor still present?',
          hint: 'What do substrate and inhibitor compete for?',
          check: {
            kind: 'choice',
            correctId: 'a',
            options: [
              { id: 'a', text: 'Greatly increase the substrate concentration.' },
              { id: 'b', text: 'Raise the temperature well above the optimum.' },
              { id: 'c', text: 'Lower the substrate concentration.' },
              { id: 'd', text: 'It is impossible; V_max has been lowered.' },
            ],
          },
          explanation:
            'A competitive inhibitor does not change V_max. At very high [S], substrate occupies almost all active sites and the rate approaches 80. Heating past the optimum would denature the enzyme.',
        },
      ],
    },
  ],
};

const clt: Lesson = {
  id: 'lesson-clt',
  nodeId: 'stats-u5-clt',
  title: 'The Central Limit Theorem',
  provenance: 'authored',
  updatedAt: D,
  references: [
    { id: 'ref-openintro-5', title: 'OpenIntro Statistics, ch. 5 Foundations for Inference', author: 'Diez, Çetinkaya-Rundel, Barr', url: 'https://www.openintro.org/book/os/' },
    { id: 'ref-casella', title: 'Statistical Inference, §5.5 Convergence Concepts', author: 'Casella & Berger', note: 'University-level statement and proof of the CLT.' },
  ],
  blocks: [
    { type: 'heading', text: 'Why is my sample not like yours?' },
    {
      type: 'text',
      md: r`Two people draw random samples of 25 students from the same school and compute the mean height. They get different answers, and neither equals the true school mean. This variation is not a mistake; it is a predictable property of random sampling. To reason about *how far* a sample mean is likely to be from the truth, we need the distribution of sample means.`,
    },
    {
      type: 'definition',
      term: 'Parameter and statistic',
      md: r`A **parameter** describes a population (for example the mean $\mu$ and standard deviation $\sigma$) and is usually unknown. A **statistic** is computed from a sample (for example $\bar x$) and varies from sample to sample.`,
    },
    {
      type: 'definition',
      term: 'Sampling distribution',
      md: r`The sampling distribution of $\bar x$ is the distribution of the values $\bar x$ takes over *all possible* random samples of size $n$ from the population. It is a distribution of a statistic, not of individual data values.`,
    },
    { type: 'figure', figure: 'sampling-plate', caption: 'Plate V. A skewed population (above) and the much narrower, near-symmetric distribution of sample means (below).' },
    {
      type: 'derivation',
      title: 'Mean and standard deviation of x̄',
      steps: [
        { tex: r`\bar x=\tfrac1n(X_1+X_2+\dots+X_n)`, note: 'Each Xᵢ is an independent draw with mean μ and variance σ².' },
        { tex: r`E[\bar x]=\tfrac1n\big(E[X_1]+\dots+E[X_n]\big)=\tfrac1n\cdot n\mu=\mu`, note: 'Expected value is linear. So x̄ is an unbiased estimator of μ.' },
        { tex: r`\operatorname{Var}(\bar x)=\tfrac1{n^2}\big(\operatorname{Var}X_1+\dots+\operatorname{Var}X_n\big)=\tfrac{1}{n^2}\cdot n\sigma^2=\tfrac{\sigma^2}{n}`, note: 'Constants come out squared; variances add because the draws are independent.' },
        { tex: r`\sigma_{\bar x}=\frac{\sigma}{\sqrt n}`, note: 'Take the square root. Note it is the variance, not the standard deviation, that is divided by n.' },
      ],
    },
    {
      type: 'text',
      md: r`These two facts hold for **any** population shape. The Central Limit Theorem adds information about the **shape**:`,
    },
    {
      type: 'math',
      tex: r`\text{For large } n:\qquad \bar x\ \dot\sim\ N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right)`,
      caption: 'Central Limit Theorem (informal statement, AP form)',
    },
    {
      type: 'text',
      md: r`- If the population is itself normal, $\bar x$ is exactly normal for every $n$.
- If not, the sampling distribution becomes closer to normal as $n$ increases. The common guideline $n\ge30$ is a rule of thumb, not a theorem: a strongly skewed or heavy-tailed population may need considerably more.`,
    },
    {
      type: 'assumption',
      md: r`Conditions used in AP Statistics: **Random** (a random sample or random assignment); **Independence**, checked with the 10% condition $n\le0.10N$ when sampling without replacement; **Normal/Large sample**, the population is approximately normal or $n$ is large enough for the CLT. The Atelier's sampling laboratory draws with replacement from idealised model populations, so independence holds exactly there.`,
    },
    {
      type: 'example',
      title: 'Worked example',
      md: r`Adult heights in a population have $\mu=170$ cm and $\sigma=10$ cm. For a random sample of $n=25$, find $P(\bar x>173)$.`,
      solution: r`$\sigma_{\bar x}=\frac{10}{\sqrt{25}}=2$ cm. Standardise: $z=\frac{173-170}{2}=1.5$. $P(Z>1.5)\approx0.0668$. A single person taller than 173 cm is common ($z=0.3$, probability about 0.38), but a sample *mean* that high is unusual, because averaging cancels much of the individual variation.`,
    },
    {
      type: 'misconception',
      claim: 'The CLT says that large samples look normal.',
      md: 'A large sample looks like the population, skew and all. It is the distribution of the sample mean, across many samples, that becomes approximately normal.',
    },
    {
      type: 'misconception',
      claim: 'Doubling the sample size halves the standard error.',
      md: r`The standard error is $\sigma/\sqrt n$. Doubling $n$ divides it by $\sqrt2\approx1.41$. To halve it you need four times the sample size.`,
    },
    {
      type: 'advanced',
      title: 'University extension: the formal theorem and its limits',
      md: r`Lindeberg–Lévy CLT: if $X_1,X_2,\dots$ are i.i.d. with mean $\mu$ and finite variance $\sigma^2>0$, then $\frac{\sqrt n(\bar x_n-\mu)}{\sigma}$ converges in distribution to $N(0,1)$. The finite-variance assumption matters: for the Cauchy distribution, which has no mean or variance, $\bar x_n$ has the same Cauchy distribution for every $n$ and never becomes normal. The Berry–Esseen theorem bounds the error of the normal approximation by a constant times $\frac{E|X-\mu|^3}{\sigma^3\sqrt n}$, which is why skewed populations converge more slowly.`,
    },
    {
      type: 'connection',
      md: 'Uses the normal model from topic 1.10. Every confidence interval and significance test in Units 6–7 relies on this sampling distribution (see topic 6.2).',
      nodeIds: ['stats-u1-normal', 'stats-u6-ci'],
    },
  ],
  guided: [
    {
      id: 'g-clt-exp',
      title: 'Normal approximation for a skewed population',
      intro: r`Waiting times at a help desk follow a strongly right-skewed (exponential) distribution with $\mu=4$ minutes and $\sigma=4$ minutes. A random sample of $n=64$ waits is taken.`,
      steps: [
        {
          prompt: r`What is the mean of the sampling distribution of $\bar x$?`,
          hint: 'x̄ is unbiased.',
          check: { kind: 'numeric', value: 4, tolerance: 0.001, unit: 'min' },
          explanation: r`$\mu_{\bar x}=\mu=4$ minutes.`,
        },
        {
          prompt: r`What is the standard deviation of $\bar x$?`,
          hint: r`$\sigma/\sqrt n$`,
          check: { kind: 'numeric', value: 0.5, tolerance: 0.001, unit: 'min' },
          explanation: r`$4/\sqrt{64}=4/8=0.5$ minutes.`,
        },
        {
          prompt: r`Use the normal approximation to estimate $P(\bar x>5)$. Give a decimal.`,
          hint: r`$z=(5-4)/0.5$, then use the standard normal table or the laboratory.`,
          check: { kind: 'numeric', value: 0.0228, tolerance: 0.002 },
          explanation: r`$z=2$, and $P(Z>2)\approx0.0228$.`,
        },
        {
          prompt: 'Why is the normal approximation reasonable even though waiting times are strongly skewed?',
          hint: 'Which distribution is being approximated as normal?',
          check: {
            kind: 'choice',
            correctId: 'a',
            options: [
              { id: 'a', text: 'Because n = 64 is large, so by the CLT the distribution of x̄ is approximately normal.' },
              { id: 'b', text: 'Because the 64 sampled waiting times will be approximately normal.' },
              { id: 'c', text: 'Because the population becomes normal when n is large.' },
              { id: 'd', text: 'Because x̄ is always exactly normal.' },
            ],
          },
          explanation:
            'The sample of 64 waits will still look right-skewed; only the sampling distribution of x̄ is approximately normal. With strong skew, checking with simulation (try the laboratory with an exponential population) is wise.',
        },
      ],
    },
  ],
};

const ci: Lesson = {
  id: 'lesson-ci',
  nodeId: 'stats-u6-ci',
  title: 'Confidence Intervals for a Proportion',
  provenance: 'authored',
  updatedAt: D,
  references: [
    { id: 'ref-openintro-6', title: 'OpenIntro Statistics, §6.1 Inference for a single proportion', author: 'Diez, Çetinkaya-Rundel, Barr', url: 'https://www.openintro.org/book/os/' },
    { id: 'ref-agresti', title: 'Approximate is better than "exact" for interval estimation of binomial proportions', author: 'Agresti & Coull, The American Statistician 52(2), 1998' },
  ],
  blocks: [
    { type: 'heading', text: 'From one sample to a range of plausible values' },
    {
      type: 'text',
      md: r`A sample proportion $\hat p$ is our best single guess (point estimate) for the population proportion $p$, but from Unit 5 we know $\hat p$ varies from sample to sample. A confidence interval reports the estimate together with a margin that reflects this sampling variability.`,
    },
    { type: 'math', tex: r`\hat p\ \pm\ z^*\sqrt{\frac{\hat p(1-\hat p)}{n}}`, caption: 'One-proportion z-interval' },
    {
      type: 'derivation',
      title: 'Where the formula comes from',
      steps: [
        { tex: r`\hat p\ \dot\sim\ N\!\left(p,\ \sqrt{\tfrac{p(1-p)}{n}}\right)`, note: 'Sampling distribution of p̂ when the large-counts condition holds (topic 5.5).' },
        { tex: r`P\!\left(|\hat p-p|\le 1.96\,\sigma_{\hat p}\right)\approx0.95`, note: 'About 95% of a normal distribution lies within 1.96 standard deviations of its mean.' },
        { tex: r`|\hat p-p|\le1.96\,\sigma_{\hat p}\iff p\in\big[\hat p-1.96\,\sigma_{\hat p},\ \hat p+1.96\,\sigma_{\hat p}\big]`, note: 'The distance is symmetric: if p̂ is within 1.96 SD of p, then p is within 1.96 SD of p̂.' },
        { tex: r`\sigma_{\hat p}\approx SE=\sqrt{\tfrac{\hat p(1-\hat p)}{n}}`, note: 'p is unknown, so estimate the standard deviation using p̂: the standard error.' },
      ],
    },
    {
      type: 'assumption',
      md: r`Conditions: **Random** sample; **10%**: $n\le0.10N$; **Large counts**: $n\hat p\ge10$ and $n(1-\hat p)\ge10$, so the normal approximation is reasonable.`,
    },
    {
      type: 'example',
      title: 'Worked example',
      md: r`In a random sample of 400 students, 248 say they sleep less than 8 hours on school nights. Construct and interpret a 95% confidence interval.`,
      solution: r`$\hat p=248/400=0.62$. Large counts: $248\ge10$, $152\ge10$. $SE=\sqrt{0.62\cdot0.38/400}\approx0.0243$. Margin $=1.96\times0.0243\approx0.0476$. Interval: $(0.572,\ 0.668)$.
Interpretation: *We are 95% confident that the interval from 0.572 to 0.668 captures the true proportion of all students at this school who sleep less than 8 hours on school nights.*`,
    },
    {
      type: 'text',
      md: r`**What "95% confident" means.** The confidence level describes the *method*: if we took many random samples and built an interval from each, about 95% of those intervals would capture $p$. Run the coverage experiment in the laboratory and watch roughly 1 in 20 intervals miss.`,
    },
    {
      type: 'misconception',
      claim: 'There is a 95% probability that p lies in this particular interval.',
      md: 'Once the interval is computed, p (fixed) is either in it or not. The 95% is the long-run success rate of the procedure, not a probability about one computed interval.',
    },
    {
      type: 'misconception',
      claim: 'A 99% interval is more precise than a 95% interval.',
      md: 'Higher confidence requires a larger z* and therefore a wider, less precise interval. Precision is improved by a larger sample.',
    },
    {
      type: 'advanced',
      title: 'University extension: better intervals for small samples',
      md: r`The interval above (the "Wald" interval) can have actual coverage well below the nominal level when $n$ is small or $p$ is near 0 or 1. The Wilson score interval, or its simple approximation "add two successes and two failures" (the plus-four interval), has coverage much closer to nominal (Agresti & Coull, 1998). Try a small $n$ with $p=0.05$ in the laboratory to see the Wald interval's coverage fall.`,
    },
    {
      type: 'connection',
      md: 'Built entirely on the sampling distribution of a statistic (Unit 5, topic 5.3). The same estimate ± critical value × standard error structure recurs for means (Unit 7) and slopes (Unit 9).',
      nodeIds: ['stats-u5-clt'],
    },
  ],
  guided: [
    {
      id: 'g-ci-build',
      title: 'Build an interval step by step',
      intro: 'A random sample of 250 voters finds 140 support a proposal. Build a 95% confidence interval.',
      steps: [
        {
          prompt: r`Compute $\hat p$.`,
          hint: 'Successes divided by sample size.',
          check: { kind: 'numeric', value: 0.56, tolerance: 0.0005 },
          explanation: '140/250 = 0.56.',
        },
        {
          prompt: 'Compute the standard error (4 decimal places).',
          hint: r`$\sqrt{\hat p(1-\hat p)/n}$`,
          check: { kind: 'numeric', value: 0.0314, tolerance: 0.0005 },
          explanation: r`$\sqrt{0.56\cdot0.44/250}=\sqrt{0.0009856}\approx0.0314$.`,
        },
        {
          prompt: 'Compute the margin of error using z* = 1.96.',
          hint: 'Multiply.',
          check: { kind: 'numeric', value: 0.0615, tolerance: 0.001 },
          explanation: r`$1.96\times0.0314\approx0.0615$.`,
        },
        {
          prompt: 'Does the interval give convincing evidence that a majority (more than 0.5) support the proposal?',
          hint: 'Find the lower endpoint.',
          check: {
            kind: 'choice',
            correctId: 'b',
            options: [
              { id: 'a', text: 'Yes, because p̂ = 0.56 is above 0.5.' },
              { id: 'b', text: 'No, because the interval (0.499, 0.622) includes 0.5 as a plausible value.' },
              { id: 'c', text: 'Yes, because most of the interval is above 0.5.' },
            ],
          },
          explanation:
            'The interval is about 0.4985 to 0.6215. Since 0.5 is inside it, 0.5 is a plausible value of p and we lack convincing evidence of a majority, even though p̂ itself is above 0.5.',
        },
      ],
    },
  ],
};

export const seedLessons: Lesson[] = [derivative, riemann, enzyme, clt, ci];
