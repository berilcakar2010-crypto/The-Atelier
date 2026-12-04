import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Mathematical Modeling Units 1–2: the modelling cycle, and dimensional analysis and scaling. */
export const modA: NoteSpec[] = [
  {
    id: 'mod-u1-1-1',
    title: 'The Modelling Cycle',
    core: r`A **mathematical model** is a simplified description of a real system in mathematical terms, built to answer a question. Building one is a cycle, not a straight line:
1. **Question**: what do we want to know, how precisely, and why?
2. **Assumptions**: decide what to keep and what to ignore, and name the variables and parameters.
3. **Formulation**: write equations linking them.
4. **Solution**: solve exactly, approximately or by simulation.
5. **Interpretation**: translate the answer back into the real setting.
6. **Validation**: compare predictions with data. If they disagree, revise the assumptions and go round again.

**Example: a falling stone.** Assume no air resistance and constant gravity $g=9.8\ \text{m/s}^2$. Then $h=\tfrac12gt^2$, so the fall time from height $h$ is
$$t=\sqrt{2h/g}.$$
From 20 m this predicts $t\approx2.02$ s. If a stopwatch says 2.1 s, the relative error is $(2.1-2.02)/2.1\approx3.8\%$: perhaps reaction time, perhaps air resistance. Validation decides whether the model is good enough *for the question*.

**What models tell us.** $t\propto\sqrt h$: doubling the height multiplies the fall time by $\sqrt2\approx1.414$, a prediction we can test without knowing $g$.

**Parameters and fitting.** Parameters ($g$ here) are fixed within one use of the model. A model with many free parameters, such as $y=a+bx+cx^2$ with three, can fit almost anything, which is why validation on fresh data matters.

**“All models are wrong, but some are useful.”** A model is judged by whether it answers its question well enough, not by whether it includes everything.`,
    terms: [
      ['Mathematical model', 'A simplified mathematical description of a system, built for a purpose.'],
      ['Assumption', 'A simplifying choice about what to include or ignore.'],
      ['Parameter', 'A quantity held fixed within one use of the model.'],
      ['Validation', 'Comparing a model’s predictions with independent data.'],
      ['Modelling cycle', 'The loop of assumptions, formulation, solution, interpretation and validation.'],
    ],
    math: [
      [r`t=\sqrt{2h/g}`, 'Fall time without air resistance.'],
      [r`\text{relative error}=\frac{|\text{predicted}-\text{observed}|}{|\text{observed}|}`, 'Measuring a model’s miss.'],
    ],
    example: {
      title: 'Checking the stone',
      q: r`The model predicts 2.02 s for a 20 m fall and a stopwatch reads 2.1 s. What is the relative error?`,
      a: r`$(2.1-2.02)/2.1\approx0.038$, about 3.8 %.`,
    },
    pitfall: ['“A model that fits the data it was built from is validated.”', 'Fitting the same data only shows the parameters were tuned; validation needs data the model has not seen.'],
    extension: ['Purpose-built models', 'The same system may need different models for different questions: a stone’s flight needs drag for a long fall but not for a short one.'],
    checks: [
      { p: 'How long does a stone take to fall 20 m with g = 9.8 m/s² and no air resistance? Two decimals.', hint: r`$t=\sqrt{2h/g}$.`, num: 2.02, tol: 0.01, why: '√(40/9.8) ≈ 2.020 s.' },
      { p: 'A stopwatch reads 2.1 s. What is the relative error of the prediction 2.02 s, in per cent? Two decimals.', hint: 'Divide the difference by the observed value.', num: 3.81, tol: 0.05, why: '0.08/2.1 ≈ 0.0381.' },
    ],
    qs: [
      nq('application', 'A model predicts 120 and the observation is 100. What is the relative error, in per cent?', 20, 0, r`$20/100=20\%$.`, 'Relative error'),
      nq('application', 'If the drop height is doubled, by what factor does t = √(2h/g) change? Three decimals.', 1.414, 0.001, r`$\sqrt2$.`, 'Scaling predictions'),
      nq('application', 'How many free parameters does the model y = a + bx + cx² have?', 3, 0, 'a, b and c.', 'Parameters'),
      mc('concept', 'Why is the modelling process described as a cycle?', [
        ['Validation can send the modeller back to revise the assumptions', 'Correct.'],
        ['Every model is solved by iteration', 'Many are solved exactly.'],
        ['Models must be rebuilt every year', 'Nothing forces that.'],
        ['The equations are periodic', 'The process, not the solution, is cyclic.'],
      ], 'Disagreement with data feeds back into the assumptions.', 'The modelling cycle'),
      mc('transfer', 'A falling-stone model works for 20 m but badly for 2000 m. What is the best revision?', [
        ['Add air resistance, which matters at high speeds', 'Correct.'],
        ['Change g', 'g is well known.'],
        ['Discard the model for all heights', 'It still works for short falls.'],
        ['Add more data from 20 m', 'The problem is at large heights.'],
      ], 'Revise the assumption that fails in the new regime.', 'Revising assumptions'),
      mc('interpretation', 'The residuals of a model grow steadily with the input. What does that suggest?', [
        ['A systematic effect the model leaves out', 'Correct.'],
        ['The model is validated', 'A pattern in residuals is a warning.'],
        ['Pure measurement noise', 'Noise has no trend.'],
        ['Too few parameters can never cause that', 'Missing terms cause exactly that.'],
      ], 'Random scatter is fine; a trend means missing structure.', 'Residual patterns'),
    ],
  },
  {
    id: 'mod-u1-1-2',
    title: 'Estimation and Units',
    core: r`Before building a detailed model, estimate. A **Fermi estimate** breaks a question into factors that can each be guessed within a factor of a few; the errors partly cancel, so the product is usually right to within a factor of ten.

**Example.** How many heartbeats in an 80-year life, at 70 beats per minute?
$$70\times60\times24\times365.25\times80\approx2.9\times10^9.$$

**Orders of magnitude.** Write a number as $a\times10^k$; $\log_{10}$ of it says its order. A year has about $3.16\times10^7$ seconds ($\log_{10}\approx7.5$); a day has 86,400 s.

**Units are part of the answer.** Every equation must balance in units, and conversions are multiplications by 1:
$$72\ \tfrac{\text{km}}{\text{h}}\times\frac{1000\ \text{m}}{1\ \text{km}}\times\frac{1\ \text{h}}{3600\ \text{s}}=20\ \tfrac{\text{m}}{\text{s}}.$$
A tank $2\ \text{m}\times1\ \text{m}\times0.5\ \text{m}$ holds $1\ \text{m}^3=1000$ litres.

**Sanity checks.** Compare an estimate with something known; check that the answer moves the right way when an input changes; check the units. These catch most modelling errors before any equation is solved.`,
    terms: [
      ['Fermi estimate', 'An estimate built from rough factors whose errors partly cancel.'],
      ['Order of magnitude', 'The power of ten of a quantity.'],
      ['Unit conversion', 'Multiplying by a ratio equal to 1, such as 1000 m / 1 km.'],
      ['Sanity check', 'A quick test that an answer is plausible.'],
      ['Significant figures', 'The digits of an estimate that carry information.'],
    ],
    math: [
      [r`x=a\times10^{k},\ 1\le a<10`, 'Scientific notation.'],
      [r`1\ \tfrac{\text{km}}{\text{h}}=\tfrac{1}{3.6}\ \tfrac{\text{m}}{\text{s}}`, 'A common conversion.'],
    ],
    example: {
      title: 'Seconds in a year',
      q: r`About how many seconds are in a year, and what is its order of magnitude?`,
      a: r`$365.25\times86400\approx3.16\times10^7$, so $\log_{10}\approx7.5$; “about $\pi\times10^7$” is a handy memory aid.`,
    },
    pitfall: ['“An estimate is useless unless it is precise.”', 'Knowing a quantity to within a factor of three often settles whether a detailed model is worth building.'],
    extension: ['Dimensional estimates', 'Combining the right physical constants by their units often gives a correct order of magnitude before any model is solved; the next topic makes this systematic.'],
    checks: [
      { p: 'How many seconds are in a day?', hint: '24 × 60 × 60.', num: 86400, tol: 0, why: '24 · 3600 = 86 400.' },
      { p: 'Convert 72 km/h to m/s.', hint: 'Divide by 3.6.', num: 20, tol: 0, why: '72/3.6 = 20.' },
    ],
    qs: [
      nq('application', 'About how many heartbeats are in 80 years at 70 per minute (365.25-day years)? Give billions, one decimal.', 2.9, 0.1, r`$70\cdot60\cdot24\cdot365.25\cdot80\approx2.95\times10^9$.`, 'Fermi estimates'),
      nq('application', 'How many litres does a 2 m × 1 m × 0.5 m tank hold?', 1000, 0, r`$1\ \text{m}^3=1000$ L.`, 'Unit conversion'),
      nq('application', 'What is log₁₀ of the number of seconds in a 365.25-day year? Two decimals.', 7.5, 0.02, r`$\log_{10}31\,557\,600\approx7.499$.`, 'Orders of magnitude'),
      mc('concept', 'Why do Fermi estimates often land within a factor of ten?', [
        ['Over- and under-estimates of the separate factors tend to cancel', 'Correct.'],
        ['Each factor is known exactly', 'They are rough guesses.'],
        ['Multiplication reduces error', 'Relative errors add, but with random signs they partly cancel.'],
        ['Only round numbers are used', 'Rounding is incidental.'],
      ], 'Independent errors in a product partly offset each other.', 'Fermi estimates'),
      mc('transfer', 'A student’s model gives a car’s stopping distance in square metres. What should they conclude?', [
        ['An equation is dimensionally wrong somewhere', 'Correct.'],
        ['The car is unusually large', 'Units do not depend on size.'],
        ['The answer is fine if the number is reasonable', 'Wrong units mean a wrong formula.'],
        ['Convert square metres to metres', 'They cannot be converted.'],
      ], 'Units are a free check on every formula.', 'Unit checks'),
      mc('interpretation', 'An estimate says a city needs 10⁹ piano tuners. What does that most likely show?', [
        ['A factor was off by many orders of magnitude; recheck each step', 'Correct.'],
        ['The city is very musical', 'More tuners than people is implausible.'],
        ['Fermi estimates never work', 'They work when each factor is sensible.'],
        ['The answer must be exact', 'It is clearly wrong, not exact.'],
      ], 'Comparison with a known quantity (the population) exposes the error.', 'Sanity checks'),
    ],
  },
  {
    id: 'mod-u2-2-1',
    title: 'Dimensional Analysis',
    core: r`Every physical quantity has **dimensions** built from mass $M$, length $L$ and time $T$: speed is $LT^{-1}$, force $MLT^{-2}$, density $ML^{-3}$. A valid equation is **dimensionally homogeneous**: every term has the same dimensions.

**Finding a law.** Suppose a pendulum’s period $T_p$ depends on its length $L$, the gravitational acceleration $g$ ($LT^{-2}$) and the bob’s mass $m$. Try $T_p=C\,L^ag^bm^c$:
$$T:\ 1=-2b,\qquad L:\ 0=a+b,\qquad M:\ 0=c.$$
So $b=-\tfrac12$, $a=\tfrac12$, $c=0$:
$$T_p=C\sqrt{L/g}.$$
Dimensions alone show that the mass does not matter and that quadrupling $L$ doubles the period. They cannot give $C$ (it is $2\pi$ for small swings).

**Buckingham π theorem.** If a law involves $n$ quantities built from $k$ independent dimensions, it can be rewritten in terms of $n-k$ **dimensionless groups**. For the pendulum: $n=4$ ($T_p,L,g,m$), $k=3$, one group $\Pi=T_p^2g/L$, which must be a constant.

**Drag on a sphere.** The force $F$ depends on fluid density $\rho$, speed $v$, diameter $d$ and viscosity $\mu$: $n=5$, $k=3$, two groups, $F/(\rho v^2d^2)$ and the **Reynolds number** $Re=\rho vd/\mu$. For water ($\rho=1000$, $\mu=0.001$) flowing at 0.1 m/s past a 1 cm sphere, $Re=1000$. So $F=\rho v^2d^2\,\phi(Re)$ for some function $\phi$ that experiments must supply.`,
    terms: [
      ['Dimension', 'The combination of mass, length and time a quantity is built from.'],
      ['Dimensional homogeneity', 'Every term of a valid equation has the same dimensions.'],
      ['Dimensionless group', 'A product of powers of quantities with no dimensions.'],
      ['Buckingham π theorem', 'n quantities in k dimensions give n − k independent dimensionless groups.'],
      ['Reynolds number', 'ρvd/μ, the ratio of inertial to viscous effects in a flow.'],
    ],
    math: [
      [r`T_p=C\sqrt{L/g}`, 'The pendulum law from dimensions alone.'],
      [r`\#\text{groups}=n-k`, 'Buckingham π theorem.'],
    ],
    example: {
      title: 'Waves on deep water',
      q: r`The speed $c$ of deep-water waves depends on $g$ and wavelength $\lambda$. Find the form of the law.`,
      a: r`$c=Cg^a\lambda^b$: $L$: $1=a+b$; $T$: $-1=-2a$. So $a=b=\tfrac12$ and $c=C\sqrt{g\lambda}$.`,
    },
    pitfall: ['“Dimensional analysis gives the whole formula.”', 'It fixes the powers but not the dimensionless constant or the unknown function of the remaining groups.'],
    extension: ['Model experiments', 'Engineers test small ship and aircraft models at the same dimensionless numbers (Reynolds, Froude) as the full-size design, so that the results scale.'],
    checks: [
      { p: 'A pendulum law involves T_p, L, g and m, built from M, L and T. How many dimensionless groups are there?', hint: 'n − k.', num: 1, tol: 0, why: '4 − 3 = 1.' },
      { p: 'If L is multiplied by 4, by what factor does T_p = C√(L/g) change?', hint: 'Take the square root.', num: 2, tol: 0, why: '√4 = 2.' },
    ],
    qs: [
      nq('application', 'In T_p ∝ L^a g^b, what is the exponent a?', 0.5, 0, r`From $0=a+b$ and $1=-2b$: $a=\tfrac12$.`, 'Finding exponents'),
      nq('application', 'Drag F depends on ρ, v, d and μ, built from M, L and T. How many dimensionless groups are there?', 2, 0, r`$5-3=2$.`, 'Buckingham π'),
      nq('application', 'What is the Reynolds number ρvd/μ for ρ = 1000, v = 0.1, d = 0.01 and μ = 0.001 (SI units)?', 1000, 0, r`$1000\cdot0.1\cdot0.01/0.001=1000$.`, 'Reynolds number'),
      mc('concept', 'Why must a valid physical equation be dimensionally homogeneous?', [
        ['Adding quantities of different kinds, such as metres and seconds, has no meaning', 'Correct.'],
        ['Because constants are dimensionless', 'Many constants have dimensions.'],
        ['To make the numbers small', 'Units do not change that.'],
        ['Only in SI units', 'It holds in any unit system.'],
      ], 'Changing units would otherwise change the truth of the equation.', 'Homogeneity'),
      mc('transfer', 'The speed of deep-water waves depends only on g and the wavelength λ. Which form must it take?', [
        ['c = C√(gλ)', 'Correct.'],
        ['c = C gλ', 'That has dimensions L²T⁻².'],
        ['c = C g/λ', 'That has dimensions T⁻².'],
        ['c = C λ/g', 'That has dimensions T².'],
      ], 'Match L and T powers.', 'Deriving laws'),
      mc('interpretation', 'Dimensional analysis gives T_p = C√(L/g). What does it not tell you?', [
        ['The value of the constant C', 'Correct: experiment or theory gives 2π.'],
        ['That mass does not matter', 'It does tell you that.'],
        ['How T_p scales with L', 'It does: as √L.'],
        ['How T_p scales with g', 'It does: as 1/√g.'],
      ], 'Dimensionless constants are invisible to dimensions.', 'Limits of the method'),
    ],
  },
  {
    id: 'mod-u2-2-2',
    title: 'Scaling and Nondimensionalisation',
    core: r`**Nondimensionalising** a model means measuring each variable in a natural unit (a **scale**) taken from the problem. This removes units and often removes parameters, showing which combinations really matter.

**Logistic growth.** $\dfrac{dN}{dt}=rN\left(1-\dfrac NK\right)$ has parameters $r$ (1/time) and $K$ (individuals). Set $u=N/K$ and $\tau=rt$:
$$\frac{du}{d\tau}=u(1-u).$$
No parameters remain: every logistic curve is the same curve, stretched. With $K=1000$, $N=250$ means $u=0.25$; with $r=0.5$ per day, $\tau=2$ means $t=4$ days.

**Choosing scales.** Use the quantities the problem provides:
- a projectile thrown up at $v_0$: time scale $v_0/g$ (about 2.04 s for 20 m/s), length scale $v_0^2/g$;
- a mass on a spring, $m\ddot x+kx=0$: time scale $\sqrt{m/k}$ (2 s for $m=4$, $k=1$), length scale the initial displacement.

**Small parameters.** When scaling leaves a parameter $\varepsilon$ that is small (say a damping ratio of 0.01), the model can often be simplified by setting $\varepsilon=0$ first and correcting afterwards. That is the start of **perturbation methods**.

**Why bother.** Fewer parameters means fewer cases to explore, fair comparisons between systems, and a clear view of which effects dominate.`,
    terms: [
      ['Scale', 'A natural unit for a variable, built from the problem’s parameters.'],
      ['Nondimensionalisation', 'Rewriting a model in dimensionless variables.'],
      ['Dimensionless parameter', 'A combination of parameters with no units that remains after scaling.'],
      ['Time scale', 'A characteristic time such as 1/r or √(m/k).'],
      ['Small parameter', 'A dimensionless parameter much less than 1 that allows approximation.'],
    ],
    math: [
      [r`u=N/K,\ \tau=rt\ \Rightarrow\ \frac{du}{d\tau}=u(1-u)`, 'The scaled logistic equation.'],
      [r`t_c=\sqrt{m/k}`, 'Time scale of a mass on a spring.'],
    ],
    example: {
      title: 'A projectile’s natural units',
      q: r`A ball is thrown straight up at 20 m/s. What are the natural time and length scales?`,
      a: r`$v_0/g=20/9.8\approx2.04$ s and $v_0^2/g\approx40.8$ m. In these units the ball peaks at time $1$ and height $\tfrac12$.`,
    },
    pitfall: ['“Nondimensionalising changes the model.”', 'It only changes the units of measurement; the solutions are the same, re-labelled.'],
    extension: ['Boundary layers', 'When a small parameter multiplies the highest derivative, the solution can change rapidly in a thin region; matched asymptotic expansions handle this.'],
    checks: [
      { p: 'With r = 0.5 per day, what time t corresponds to scaled time τ = rt = 2? In days.', hint: r`$t=\tau/r$.`, num: 4, tol: 0, why: '2/0.5 = 4 days.' },
      { p: 'With K = 1000, what is the scaled population u = N/K for N = 250?', hint: 'Divide.', num: 0.25, tol: 0, why: '250/1000.' },
    ],
    qs: [
      nq('application', 'How many parameters remain in the scaled logistic equation du/dτ = u(1 − u)?', 0, 0, 'Both r and K are absorbed into the scales.', 'Removing parameters'),
      nq('application', 'What is the time scale v₀/g for a ball thrown up at 20 m/s with g = 9.8 m/s²? Two decimals, in seconds.', 2.04, 0.01, r`$20/9.8\approx2.041$.`, 'Choosing scales'),
      nq('application', 'What is the time scale √(m/k) of a spring with m = 4 and k = 1?', 2, 0, r`$\sqrt4=2$.`, 'Time scales'),
      mc('concept', 'Why does nondimensionalising the logistic equation leave no parameters?', [
        ['r sets the time unit and K the population unit, so nothing else remains', 'Correct.'],
        ['Because r and K are always 1', 'They are measured in those units, not equal to 1.'],
        ['Because logistic growth is linear', 'It is nonlinear.'],
        ['Because the solution is constant', 'It is a sigmoid curve.'],
      ], 'Each parameter is used up as a scale.', 'Scaling'),
      mc('transfer', 'A damped spring scales to x″ + 2ζx′ + x = 0 with ζ = 0.01. What does that suggest?', [
        ['Damping is weak; start from the undamped oscillator and correct for small ζ', 'Correct.'],
        ['The spring does not oscillate', 'Weak damping still oscillates.'],
        ['Damping dominates', 'ζ is small.'],
        ['The model needs more parameters', 'It has one that matters.'],
      ], 'Small dimensionless parameters signal simplifications.', 'Small parameters'),
      mc('interpretation', 'Two populations have different r and K but the same N(0)/K. What does scaling say about their growth curves?', [
        ['They are the same curve in the scaled variables u and τ', 'Correct.'],
        ['They cannot be compared', 'Scaling makes them comparable.'],
        ['The one with larger K grows faster in every sense', 'In scaled time they are identical.'],
        ['They reach the same N', 'They reach their own K.'],
      ], 'One scaled curve describes every logistic population.', 'Universality'),
    ],
  },
];
