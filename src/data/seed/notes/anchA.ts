import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Analytical Chemistry Unit 1: measurement, statistics and calibration. */
export const anchA: NoteSpec[] = [
  {
    id: 'anch-u1-1-1',
    title: 'Error, Precision and the Propagation of Uncertainty',
    core: r`**Precision and accuracy are different questions, and only one of them can be answered from the data alone.** Repeat a measurement five times and the spread tells you its **precision**. Nothing in those five numbers tells you whether they are centred on the truth: that is **accuracy**, and it can only be established against something external — a certified standard, a second method, a recovery experiment.

**Indeterminate error is random and shrinks; determinate error is systematic and does not.** Weigh the same object five times on a good balance and you get 0.1562, 0.1565, 0.1570, 0.1563 and 0.1560 g. The mean is 0.15640 g and the sample standard deviation

$$s = \sqrt{\frac{\sum(x_i-\bar{x})^2}{n-1}}$$

is 0.381 mg, a relative standard deviation of 0.243 %. Average more weighings and that spread falls as $1/\sqrt{n}$. But if the balance reads 0.5 mg high, every one of those numbers is 0.5 mg high and averaging a thousand of them will not help. **The $n-1$ is not a convention**: one measurement gives an estimate of the mean and no information at all about the spread, and $n-1$ is the number of independent deviations left.

**Uncertainty propagates differently through sums and through products.** For a sum or difference, absolute uncertainties add in quadrature:

$$u_{A\pm B} = \sqrt{u_A^2+u_B^2}$$

so a mass by difference from two weighings each uncertain by 0.12 mg is uncertain by $\sqrt{2}\times0.12 = 0.170$ mg — worse than either weighing, and worse than people expect. For a product or quotient, *relative* uncertainties add in quadrature:

$$\frac{u_{A\times B}}{A\times B} = \sqrt{\left(\frac{u_A}{A}\right)^2+\left(\frac{u_B}{B}\right)^2}$$

so a concentration from an amount good to 0.20 % and a volume good to 0.15 % is good to 0.25 %. Quadrature has a consequence worth internalising: **the largest term dominates**. Improving the 0.15 % to 0.05 % moves the total from 0.25 % to 0.21 %, which is usually not worth the effort.

**A confidence interval is a statement about a procedure, not about a number.** For the five weighings, the 95 % interval is $\bar{x} \pm ts/\sqrt{n} = 0.15640 \pm 0.00047$ g with $t = 2.776$ for four degrees of freedom. What that means is that intervals computed this way contain the true mean 95 % of the time. It does not mean there is a 95 % probability that the truth lies in this particular interval, and it says nothing whatever about the balance reading 0.5 mg high.`,
    terms: [
      ['Determinate error', 'A systematic error that shifts every measurement in the same direction, so that averaging does not reduce it.'],
      ['Indeterminate error', 'A random error that varies from measurement to measurement, so that the mean of n measurements is more precise by a factor of √n.'],
      ['Relative standard deviation', 'The standard deviation divided by the mean, which lets precision be compared across magnitudes.'],
      ['Propagation of uncertainty', 'The rules by which the uncertainties of inputs combine into the uncertainty of a computed result: in quadrature, absolutely for sums and relatively for products.'],
      ['Confidence interval', 'An interval computed by a procedure that captures the true mean a stated fraction of the time.'],
    ],
    math: [
      [r`u_{A\pm B} = \sqrt{u_A^2+u_B^2},\qquad \frac{u_{A\times B}}{A\times B} = \sqrt{\left(\frac{u_A}{A}\right)^2+\left(\frac{u_B}{B}\right)^2}`, 'Propagation through sums and through products.'],
      [r`\bar{x} \pm \frac{ts}{\sqrt{n}}`, 'A confidence interval for a mean from n replicates.'],
    ],
    example: {
      title: 'Where the uncertainty actually comes from',
      q: 'A molarity is computed from a mass (0.20 % relative) and a volume (0.15 % relative). A colleague proposes buying a better volumetric flask, good to 0.05 %. How much does that buy?',
      a: r`Now: $\sqrt{0.20^2+0.15^2} = 0.25$ %. After: $\sqrt{0.20^2+0.05^2} = 0.206$ %. The total improves by about a fifth of its value while the flask cost rises considerably. Quadrature means the biggest term dominates, so the mass is where the effort belongs.`,
    },
    pitfall: ['“A mass by difference is more accurate, because the balance’s zero error cancels.”', 'The zero error does cancel, which is why the technique exists — but the random error does not. Two weighings each uncertain by 0.12 mg give a difference uncertain by 0.17 mg, half again as much as one weighing. Weighing by difference trades a systematic error you cannot see for a random error you can compute, which is usually the right trade, but it is a trade and not a free improvement.'],
    extension: ['Why averaging cannot fix a biased instrument, and what can', 'Random error falls as 1/√n because independent deviations partly cancel; a bias has no independent deviations to cancel. So the only routes to accuracy are external. A certified reference material measures the bias directly, against a value established by another laboratory with another method. A recovery experiment — spike a known amount into the real sample and see what fraction comes back — measures the bias in the presence of the matrix, which is where most bias in real analysis comes from. A second, chemically unrelated method measures the bias by disagreement: if atomic absorption and ion chromatography agree on a water sample, it is unlikely that both are wrong in the same direction. Each of these costs real work, and all of them are routinely skipped in favour of quoting a standard deviation, which is why published analytical results disagree more often than their stated precisions allow.'],
    checks: [
      { p: 'Five weighings give 0.1562, 0.1565, 0.1570, 0.1563 and 0.1560 g. What is the sample standard deviation, in mg?', hint: 'Divide the sum of squared deviations by n − 1.', num: 0.38079, tol: 0.004, why: 'The mean is 0.15640 g and the deviations are −2, +1, +6, −1 and −4 × 10⁻⁴ g, giving s = 0.381 mg.' },
      { p: 'What is the relative standard deviation of those five weighings, in per cent?', hint: 's divided by the mean.', num: 0.24347, tol: 0.003, why: '0.38079 mg / 156.40 mg = 0.243 %, which is respectable for a four-place balance at this mass.' },
    ],
    qs: [
      nq('application', 'A mass is obtained by difference from two weighings, each uncertain by 0.12 mg. What is the uncertainty of the mass, in mg?', 0.16971, 0.004, r`$\sqrt{0.12^2+0.12^2} = 0.12\sqrt{2} = 0.170$ mg, worse than either weighing.`, 'Propagation of uncertainty'),
      nq('application', 'A concentration is computed from an amount known to 0.20 % and a volume known to 0.15 %. What is its relative uncertainty, in per cent?', 0.25, 0.003, r`Relative uncertainties add in quadrature for a quotient: $\sqrt{0.20^2+0.15^2} = 0.25$ %.`, 'Propagation of uncertainty'),
      nq('application', 'For those five weighings, what is the half-width of the 95 % confidence interval, in mg? Use t = 2.776.', 0.47274, 0.01, r`$ts/\sqrt{n} = 2.776\times0.38079/\sqrt5 = 0.473$ mg.`, 'Confidence interval'),
      mc('concept', 'Why does the sample standard deviation divide by n − 1 rather than n?', [
        ['Because one of the n deviations is fixed once the mean is computed from the same data', 'Correct — only n − 1 of the deviations are independent.'],
        ['Because dividing by n would give a number that is too large', 'It gives one that is too small, which is the opposite error.'],
        ['Because the first measurement is used to establish the scale', 'Every measurement contributes equally.'],
        ['Because n − 1 makes the units work out correctly', 'The units are unaffected.'],
      ], 'How many deviations can be chosen freely once the mean is known?', 'Relative standard deviation'),
      mc('transfer', 'Two laboratories report the same sample as 4.12 ± 0.02 and 4.31 ± 0.02 mg/L. What is the most likely explanation?', [
        ['At least one of them has a systematic error that its stated precision does not cover', 'Correct — the gap is ten standard deviations, far beyond random variation.'],
        ['One of them was unlucky, since a ten-sigma result happens occasionally', 'The probability is of order 10⁻²³ per measurement.'],
        ['The sample is inhomogeneous, which explains any disagreement', 'Possible, but that would be a systematic error of sampling, which is the same answer.'],
        ['The uncertainties should have been added, giving 0.04, which covers the gap', 'It would not; the gap is 0.19 mg/L.'],
      ], 'Compare the disagreement with the quoted precisions.', 'Determinate error'),
      mc('interpretation', 'A report says “the result is 12.4 ± 0.3 mg/L (95 % confidence)”. What does the interval license you to say?', [
        ['That a procedure like this one captures the true value in 95 % of applications', 'Correct — the confidence level describes the procedure.'],
        ['That there is a 95 % probability the true value lies between 12.1 and 12.7', 'This is the common misreading; the true value is not a random variable here.'],
        ['That 95 % of individual measurements fell in that range', 'That would be a prediction interval for single values, which is wider.'],
        ['That the method is accurate to 2.4 % relative', 'The interval bounds precision, not accuracy.'],
      ], 'What is random in the confidence statement: the interval or the truth?', 'Confidence interval'),
    ],
  },
  {
    id: 'anch-u1-1-2',
    title: 'Distributions and Significance Tests',
    core: r`**Analytical data are treated as normal because of the central limit theorem, not because anyone checked.** A single measurement is the sum of many small independent contributions — temperature drift, reading error, pipette delivery — and the sum of many small independent contributions tends to a normal distribution whatever the individual ones look like. That is the justification, and it is a good one for means and a weaker one for single values. For a normal distribution, 68.3 % of results lie within one standard deviation, 95.4 % within two and 99.7 % within three; a result 2.00 standard deviations above the mean has 2.275 % of the distribution above it.

**A significance test asks one question: is this difference larger than the scatter?** Compare a measured mean with a known value using

$$t = \frac{|\bar{x}-\mu|\sqrt{n}}{s}$$

A standard reference material certified at 100.0 measured six times gives 99.1 with $s = 0.5$, so $t = 0.9\times\sqrt{6}/0.5 = 4.41$ against a critical value of 2.571 at 95 % confidence and five degrees of freedom. The difference is significant, which means it is unlikely to be the scatter — and says nothing about where it came from.

**Comparing two means needs a pooled standard deviation, and comparing two variances needs F.** For two sets of five with means 23.42 and 23.65 and standard deviations 0.14 and 0.18,

$$s_{\text{pool}} = \sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}} = 0.1612$$

and $t = 0.23/(0.1612\sqrt{2/5}) = 2.26$ against a critical 2.306 — not significant at 95 %, by a small margin. Before pooling you should check that the two variances are comparable, which is what the **F-test** does: $F = s_1^2/s_2^2$ with the larger on top, here $(0.18/0.14)^2 = 1.65$, comfortably below the critical 9.60.

**Failing to reject is not evidence of agreement.** The two-sample test above failed by a margin that four more replicates would probably have erased. A significance test has two ways of being wrong: calling a difference real when it is not (a **type I error**, whose rate you choose as the confidence level) and missing a real difference (a **type II error**, whose rate you almost never compute). With five replicates each and this scatter, a real difference of 0.23 is missed about half the time. Reaching a target interval width needs $n = (ts/E)^2$ replicates, which for $s = 0.5$ and a target of $\pm0.2$ at 95 % is 24 — and the arithmetic is worth doing *before* the experiment, where it can change the design.`,
    terms: [
      ['Normal distribution', 'The limiting distribution of a sum of many small independent errors, which is why it is assumed for analytical data.'],
      ['t-test', 'A test comparing a mean against a known value, or two means against each other, in units of the standard error.'],
      ['F-test', 'A test comparing two variances, used to decide whether a pooled standard deviation is justified.'],
      ['Type I error', 'Declaring a difference real when it is not: its rate is the significance level you chose.'],
      ['Type II error', 'Missing a difference that is real: its rate depends on the effect size and the number of replicates, and is usually left uncomputed.'],
    ],
    math: [
      [r`t = \frac{|\bar{x}-\mu|\sqrt{n}}{s}`, 'Comparing a mean with a known value.'],
      [r`s_{\text{pool}} = \sqrt{\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}}`, 'The pooled standard deviation behind a two-sample t-test.'],
    ],
    example: {
      title: 'A significant result that explains nothing',
      q: 'A reference material certified at 100.0 is measured six times: the mean is 99.1 with s = 0.5. What does the t-test establish?',
      a: r`$t = 0.9\sqrt{6}/0.5 = 4.41 > 2.571$, so the shortfall is larger than the scatter accounts for and the method has a determinate error of about 0.9 % here. The test identifies nothing about the cause — incomplete digestion, a matrix effect, a calibration standard prepared wrong and a certified value that is itself in error all give the same t.`,
    },
    pitfall: ['“The t-test was not significant, so the two methods agree.”', 'A non-significant result means the data are consistent with no difference; they are also consistent with a difference up to roughly the width of the confidence interval. In the two-sample case above, the interval on the difference runs to about 0.47, so differences up to twice the one measured are not excluded. To claim agreement you need an interval narrow enough that everything inside it is too small to matter, which is a stronger and more expensive statement than failing a test.'],
    extension: ['Why the number of replicates should be chosen before the experiment', 'The required number follows from the target interval width: n = (ts/E)² for a half-width E. With s = 0.5 and E = 0.2 at 95 % confidence that is 24, and with E = 0.1 it is 96, because the requirement goes as the inverse square of the width. Running six replicates and then asking whether the result is good enough inverts the logic, and it is how under-powered comparisons get published. The same calculation, read the other way, is the honest answer to “can we just do it in triplicate?”: with three replicates the interval half-width is about 2.48 s (t = 4.303 for two degrees of freedom, divided by √3), so triplicate work can only detect differences larger than about two and a half standard deviations. That is sometimes plenty and often not, and the only way to know is to decide in advance how large a difference would matter.'],
    checks: [
      { p: 'For a normally distributed measurement, what percentage of results falls more than 2.00 standard deviations above the mean?', hint: 'One tail of the standard normal.', num: 2.275, tol: 0.03, why: 'The upper tail beyond z = 2 holds 2.275 % of the distribution, which is why a single two-sigma result is unremarkable in a large data set.' },
      { p: 'A reference material certified at 100.0 is measured six times, giving a mean of 99.1 with s = 0.5. What is t?', hint: 'The difference divided by the standard error of the mean.', num: 4.4091, tol: 0.02, why: '0.9 × √6 / 0.5 = 4.41, against a critical value of 2.571, so the shortfall is significant.' },
    ],
    qs: [
      nq('application', 'Two methods have standard deviations of 0.42 and 0.21 on equal numbers of replicates. What is F?', 4.0, 0.03, r`$F = (0.42/0.21)^2 = 4.00$, the ratio of variances with the larger on top.`, 'F-test'),
      nq('application', 'Two sets of five replicates give means 23.42 and 23.65 with standard deviations 0.14 and 0.18. What is t?', 2.2553, 0.01, r`$s_{\text{pool}} = 0.1612$ and $t = 0.23/(0.1612\sqrt{2/5}) = 2.26$, just below the critical 2.306.`, 't-test'),
      nq('application', 'How many replicates are needed for a 95 % interval half-width of 0.2 when s = 0.5? Use z = 1.96 in place of t.', 24.01, 0.05, r`$n = (1.96\times0.5/0.2)^2 = 24.0$, so 25 replicates in practice.`, 'Type II error'),
      mc('concept', 'Why are analytical measurements usually treated as normally distributed?', [
        ['Because each measurement sums many small independent error contributions', 'Correct — this is the central limit theorem doing the work.'],
        ['Because the normal distribution is the only one with a usable standard deviation', 'Many distributions have one.'],
        ['Because instruments are built to produce normal errors', 'They are not designed around any distribution.'],
        ['Because it has been verified for each instrument by replicate measurement', 'It is almost never checked, which is part of the point.'],
      ], 'What is a single measurement the sum of?', 'Normal distribution'),
      mc('transfer', 'An F-test on two data sets gives F = 14 against a critical value of 9.6. What follows for the t-test you were about to run?', [
        ['A pooled standard deviation is not justified, so an unequal-variance t-test is needed', 'Correct — pooling assumes the variances are the same.'],
        ['The two means cannot be compared at all', 'They can, with the appropriate test.'],
        ['The means differ significantly, since the variances do', 'Different variances say nothing about the means.'],
        ['The data are not normally distributed', 'The F-test compares variances, not shapes.'],
      ], 'What assumption does pooling make?', 'F-test'),
      mc('interpretation', 'A paper reports “no significant difference between the new and reference methods (p = 0.09, n = 4)”. How should that be read?', [
        ['As weak evidence either way, because four replicates can only detect large differences', 'Correct — the test had little power, so a null result establishes little.'],
        ['As evidence that the two methods are equivalent', 'Failing to reject is not evidence of equivalence.'],
        ['As a significant difference, since p is close to 0.05', 'A p-value near the threshold is still not below it, and the power is the real issue.'],
        ['As invalid, since significance tests require at least ten replicates', 'There is no such requirement.'],
      ], 'What could four replicates have detected?', 'Type II error'),
    ],
  },
  {
    id: 'anch-u1-1-3',
    title: 'Calibration, Standard Additions and Detection Limits',
    core: r`**A calibration curve converts an instrument's signal into an amount, and the fit is part of the measurement.** Measure six standards at 0, 2, 4, 6, 8 and 10 mg/L and get absorbances 0.020, 0.210, 0.420, 0.600, 0.810 and 1.000. Least squares minimises the sum of squared residuals in the signal, giving

$$b = \frac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sum(x_i-\bar{x})^2} = 0.09829\ \text{L mg}^{-1},\qquad a = \bar{y}-b\bar{x} = 0.01857$$

with a standard deviation of the regression $s_r = \sqrt{\mathrm{SSE}/(n-2)} = 0.00697$. The slope is the **sensitivity**: how much signal one unit of analyte buys. A sample reading 0.655 is then $(0.655-0.01857)/0.09829 = 6.48$ mg/L.

**The correlation coefficient is almost useless as a check on linearity.** This fit has $r^2 = 0.9997$, which looks excellent, and a curved data set can easily give $r^2 > 0.999$ as well. What detects curvature is a residual plot: if the residuals run negative, positive, negative across the range, the model is wrong however good $r^2$ looks. The residuals here alternate in sign with no trend, which is what random scatter should do.

**A standard addition is for when the matrix changes the sensitivity.** If the sample's sea water, blood or soil suppresses or enhances the signal, a calibration curve in pure water has the wrong slope and no amount of fitting fixes it. Instead spike the sample itself: a sample reading 0.402 that reads 0.890 after a 5.00 mg/L addition contains

$$c = \frac{S_{\text{samp}}\,\Delta c}{S_{\text{spiked}}-S_{\text{samp}}} = \frac{0.402\times5.00}{0.488} = 4.12\ \text{mg/L}$$

The method costs precision — it extrapolates rather than interpolates, so the uncertainty is larger — and it buys freedom from one specific, common and invisible systematic error.

**A detection limit is a statement about the blank, not about the analyte.** The usual convention takes the smallest distinguishable signal as three blank standard deviations above the blank mean, so

$$\mathrm{LOD} = \frac{3s_{\text{blank}}}{b} = \frac{3\times0.00697}{0.09829} = 0.213\ \text{mg/L}$$

Three sigma gives roughly 7 % false positives and 50 % false negatives *at the limit itself*, which is why a limit of quantitation at ten sigma exists and why "not detected" is not the same as "absent". **A non-detection is only meaningful if the detection limit is quoted with it.**`,
    terms: [
      ['Sensitivity', 'The slope of the calibration curve: the signal produced per unit of analyte.'],
      ['Standard addition', 'Calibration by spiking the sample itself, which carries the matrix into the calibration and so corrects a matrix effect.'],
      ['Matrix effect', 'A change in sensitivity caused by everything in the sample other than the analyte.'],
      ['Detection limit', 'The smallest amount whose signal is distinguishable from the blank, conventionally three blank standard deviations above it.'],
      ['Residual plot', 'A plot of the deviations from the fit against the independent variable, which detects curvature that the correlation coefficient hides.'],
    ],
    math: [
      [r`b = \frac{\sum(x_i-\bar{x})(y_i-\bar{y})}{\sum(x_i-\bar{x})^2},\qquad s_r = \sqrt{\frac{\mathrm{SSE}}{n-2}}`, 'The least-squares slope and the standard deviation of the regression.'],
      [r`c = \frac{S_{\text{samp}}\,\Delta c}{S_{\text{spiked}}-S_{\text{samp}}}`, 'A single-point standard addition with negligible dilution.'],
    ],
    example: {
      title: 'When a calibration curve is the wrong tool',
      q: 'A sodium determination in sea water calibrated against aqueous standards reads 25 % low on a certified sample. What should be done?',
      a: r`The matrix is suppressing the signal, so a calibration curve prepared in water has the wrong slope. Either match the matrix in the standards — prepare them in synthetic sea water — or abandon the curve and use a standard addition on the sample itself. Both carry the matrix into the calibration; neither can be replaced by fitting the curve better.`,
    },
    pitfall: ['“r² = 0.999, so the calibration is linear and the fit is good.”', 'The correlation coefficient measures how much of the variance the straight line explains, and over a wide concentration range even a visibly curved data set explains almost all of it. A calibration curve bending over at the top end — exactly what a spectrophotometer does as stray light takes over — can give r² = 0.9995 while reading 8 % low at the top standard. The residual plot shows it immediately: the residuals form an arch. Quote r² if a journal insists, but look at the residuals.'],
    extension: ['What a detection limit at three sigma actually promises', 'Defining the critical signal as three blank standard deviations above the blank mean fixes the false-positive rate at about 0.13 % if the blank is normal and its standard deviation is known exactly — in practice nearer 7 %, because s is estimated from a handful of blanks. But the false-negative rate at the limit is about 50 % by construction: a sample whose true signal sits exactly at the critical value will fall below it half the time. That is why a limit of quantitation is set at ten sigma, where the relative standard deviation of the result is about 10 % and a number can reasonably be reported. It is also why "below the detection limit" in a regulatory report is not a measurement of zero: it is a statement that the analyte, if present, is below a stated amount, and the amount has to be stated for the sentence to mean anything. A laboratory that lowers its detection limit by taking fewer blanks has not improved its method.'],
    checks: [
      { p: 'Standards at 0, 2, 4, 6, 8 and 10 mg/L give absorbances 0.020, 0.210, 0.420, 0.600, 0.810 and 1.000. What is the least-squares slope, in L/mg?', hint: 'Σ(x−x̄)(y−ȳ) divided by Σ(x−x̄)².', num: 0.098286, tol: 0.0006, why: '6.88/70 = 0.09829 L/mg, the sensitivity of the method.' },
      { p: 'For that fit, what is the standard deviation of the regression?', hint: '√(SSE/(n−2)), with four degrees of freedom.', num: 0.0069693, tol: 0.0002, why: 'The residuals are ±0.0014, ∓0.0051 and ±0.0083, giving SSE = 1.943 × 10⁻⁴ and sᵣ = 0.00697.' },
    ],
    qs: [
      nq('application', 'A sample gives an absorbance of 0.655 on that calibration. What is its concentration, in mg/L?', 6.4753, 0.02, r`$(0.655-0.01857)/0.09829 = 6.48$ mg/L, comfortably inside the calibrated range.`, 'Sensitivity'),
      nq('application', 'Taking the blank standard deviation as sᵣ, what is the detection limit of that method, in mg/L?', 0.21273, 0.003, r`$3\times0.006969/0.098286 = 0.213$ mg/L.`, 'Detection limit'),
      nq('application', 'A sample reads 0.402, and 0.890 after a 5.00 mg/L addition with no appreciable dilution. What is its concentration, in mg/L?', 4.1189, 0.02, r`$0.402\times5.00/(0.890-0.402) = 4.12$ mg/L.`, 'Standard addition'),
      mc('concept', 'Why does a standard addition correct a matrix effect when a calibration curve cannot?', [
        ['Because the calibration is performed in the sample itself, so the matrix is present in every point', 'Correct — the matrix enters the slope.'],
        ['Because it uses more standards, so the fit is better', 'It usually uses fewer.'],
        ['Because extrapolation is more accurate than interpolation', 'It is less precise; that is the cost.'],
        ['Because adding analyte dilutes the interfering substances', 'The dilution is deliberately kept negligible.'],
      ], 'Where is the matrix during each calibration?', 'Matrix effect'),
      mc('transfer', 'A calibration’s residuals run −, −, +, +, + , − across six standards. What does that indicate?', [
        ['Curvature that a straight-line fit is not capturing', 'Correct — a trend in the residuals means the model is wrong.'],
        ['Random scatter, which is what residuals should look like', 'Random scatter does not run in blocks of the same sign.'],
        ['A single outlier among the standards', 'An outlier gives one large residual, not a pattern.'],
        ['That the slope has been computed incorrectly', 'The slope is whatever least squares gives; the model is the problem.'],
      ], 'What distinguishes a pattern from scatter?', 'Residual plot'),
      mc('interpretation', 'A water report lists a pesticide as “not detected”. What has been established?', [
        ['Nothing, unless the detection limit is quoted alongside', 'Correct — a non-detection is a bound, and the bound must be stated.'],
        ['That the pesticide is absent from the sample', 'Absence cannot be measured, only bounded.'],
        ['That the concentration is below the limit of quantitation', 'That is a different and higher limit, and neither is given.'],
        ['That the concentration is zero within experimental error', '“Within experimental error” is exactly the number that is missing.'],
      ], 'What number does the sentence need to mean anything?', 'Detection limit'),
    ],
  },
];
