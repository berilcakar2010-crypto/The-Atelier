import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Synthetic Biology Units 1–2: genetic parts and standards, and the
 * circuits built from them.
 */
export const synbA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'synb-u1-1-1',
    title: 'Parts, Devices and Assembly Standards',
    core: r`**The claim that started the field.** If biological functions could be packaged as interchangeable components with defined interfaces, then building a new behaviour would mean choosing components rather than rediscovering a mechanism. A **standard part** is a sequence with one job — a promoter, a ribosome binding site, a coding sequence, a terminator — and a defined way of joining it to the next. A **registry** of them is a catalogue, and its value is combinatorial: 20 promoters, 10 ribosome binding sites, 30 coding sequences and 5 terminators make $20\times10\times30\times5 = 30\,000$ distinct four-part devices without anyone designing a single new sequence.

**Standards are about the junction, not the part.** The original BioBrick standard put a fixed prefix and suffix on every part so that any two could be cut and ligated in either order, with the product carrying the same prefix and suffix again — idempotent assembly. The price is a **scar**: eight base pairs left between every pair of parts. Four joins in a five-part device is 32 base pairs of sequence nobody chose, and in a protein fusion a scar is also three codons nobody chose, which is why BioBrick assembly was never good for fusions.

**What replaced it.** Gibson assembly joins fragments through designed overlaps of around 40 base pairs, in one isothermal reaction, leaving no scar; six fragments assembled into a circle need six junctions, one more than a linear assembly of the same parts. Golden Gate uses a type IIS enzyme such as BsaI that cuts outside its own recognition site, leaving a four-nucleotide overhang chosen by the designer: $4^4 = 256$ possible overhangs, and a set of them chosen to be mutually non-complementary lets a dozen fragments go together in one pot in the right order. Both methods moved the standard from the sequence to the design rule.

**And what made both cheap.** Synthesis. At around 7 US cents per base pair a 3 kb construct costs about 210 dollars, so for many projects it is now cheaper to order a sequence than to assemble it from parts — which has quietly made the registry less important than the design software.

**The cycle.** What survives of the original programme is the **design-build-test-learn** loop: specify, construct, measure, and feed the measurement back. The loop matters because parts are not as independent as the metaphor promises — context changes them, and only measurement finds out how much.`,
    terms: [
      ['Standard part', 'A sequence with one defined function and a defined way of joining to others.'],
      ['Registry', 'A catalogue of characterised parts, whose value is the number of devices they combine into.'],
      ['Assembly standard', 'The agreed rule for joining parts, such as BioBrick, Gibson or Golden Gate.'],
      ['Scar', 'Sequence left at a junction by the assembly method rather than chosen by the designer.'],
      ['Design-build-test-learn', 'The engineering loop that feeds measurement back into the next design.'],
    ],
    math: [
      [r`N_{\text{devices}}=\prod_i n_i`, 'Devices from a registry with n_i choices at each position.'],
      [r`N_{\text{scar bp}}=(p-1)\times s`, 'Scar sequence in a p-part assembly with s base pairs per junction.'],
    ],
    example: {
      title: 'What a small registry is worth',
      q: 'A registry holds 20 promoters, 10 ribosome binding sites, 30 coding sequences and 5 terminators. How many four-part devices?',
      a: r`$20\times10\times30\times5 = 30\,000$, none of which anyone had to design.`,
    },
    pitfall: ['“A standard part behaves the same wherever it is used.”', 'It does not. A ribosome binding site’s strength depends on the sequence downstream of it, and a promoter’s on plasmid copy number and on the host’s state. That is why the loop ends in measurement rather than in a datasheet.'],
    extension: ['Why idempotence was the clever part of BioBricks', 'An assembly standard whose product carries the same interface as its inputs can be applied again without end, so a two-part device is itself a part. That is what made hierarchical assembly possible, and it is the reason the scar was tolerated for as long as it was.'],
    checks: [
      { p: 'A registry has 20 promoters, 10 ribosome binding sites, 30 coding sequences and 5 terminators. How many distinct four-part devices?', hint: 'Multiply the choices.', num: 30000, tol: 10, why: '20 × 10 × 30 × 5 = 30 000.' },
      { p: 'BioBrick assembly leaves an 8 bp scar at every junction. How many base pairs of scar are in a five-part device?', hint: 'Four junctions, not five.', num: 32, tol: 0.5, why: '(5 − 1) × 8 = 32 bp.' },
    ],
    qs: [
      nq('application', 'Six fragments are assembled into a circular plasmid by Gibson assembly. How many junctions are there?', 6, 0.5, r`A circle of $p$ fragments has $p$ junctions, one more than the $p-1$ of a linear assembly.`, 'Assembly standard'),
      nq('application', 'A 3 kb construct is ordered at 7 US cents per base pair. What does it cost, in dollars?', 210, 1, r`$3000\times0.07 = 210$ dollars.`, 'Standard part'),
      nq('application', 'Golden Gate assembly leaves four-nucleotide overhangs. How many distinct overhangs are possible?', 256, 0.5, r`$4^4 = 256$, from which a mutually non-complementary set is chosen.`, 'Assembly standard'),
      mc('concept', 'What does an assembly standard actually standardise?', [
        ['The junction between parts, so that any two can be joined by the same procedure', 'Correct — the parts themselves stay as varied as their functions.'],
        ['The function each part performs', 'Functions are what parts differ in.'],
        ['The length of every part', 'Lengths vary freely.'],
        ['The host organism the parts work in', 'Hosts are chosen separately, and parts often fail to transfer between them.'],
      ], 'A standard is an interface agreement, nothing more.', 'Assembly standard'),
      mc('transfer', 'You need to fuse a fluorescent protein directly onto the C-terminus of an enzyme. Which assembly method is the wrong choice, and why?', [
        ['BioBrick, because its 8 bp scar inserts extra codons between the two proteins', 'Correct — a scar in a fusion is translated.'],
        ['Gibson, because its overlaps are too long', 'Overlaps are designed into the primers and leave nothing behind.'],
        ['Golden Gate, because type IIS enzymes cut randomly', 'They cut at a fixed distance outside a fixed recognition site.'],
        ['Direct synthesis, because it cannot encode fusions', 'Synthesis can encode anything.'],
      ], 'Where the junction is translated, a scar is not cosmetic.', 'Scar'),
      mc('interpretation', 'Cheap synthesis has made registries less central than their founders expected. What is the best reading of that?', [
        ['The bottleneck moved from building a sequence to knowing which sequence to build', 'Correct — design and measurement, not assembly, are now the limit.'],
        ['Standard parts turned out not to work at all', 'They work; they are just no longer the scarce resource.'],
        ['Assembly standards are no longer used anywhere', 'Golden Gate and Gibson are both in daily use.'],
        ['Synthesis has made characterisation unnecessary', 'It makes characterisation more necessary, since more untested sequences get built.'],
      ], 'When building gets cheap, the cost moves to deciding.', 'Registry'),
    ],
  },
  {
    id: 'synb-u1-1-2',
    title: 'Promoters, Ribosome Binding Sites and Expression Strength',
    core: r`**Expression is a steady state, not a setting.** A gene's output is the balance of four rates: transcription, mRNA decay, translation, and the loss of protein. Solve each level in turn. For mRNA, $dm/dt = k_{\text{tx}} - \gamma_m m$, so at **steady state** $m = k_{\text{tx}}/\gamma_m$. With transcription at 0.5 mRNA per second and an mRNA half-life of 2.5 minutes, $\gamma_m = \ln 2/150 = 4.62\times10^{-3}\ \text{s}^{-1}$ and $m = 108$ copies. For protein, $p = k_{\text{tl}}m/\gamma_p$ in the same way.

**Most proteins are not degraded; they are diluted.** A stable protein in a growing cell is lost almost entirely by **dilution by growth**, at rate $\ln 2$ over the doubling time: a 30-minute doubling gives $\gamma_p = 1.386\ \text{h}^{-1}$, an effective half-life of 30 minutes whatever the protease does. At 0.05 proteins per mRNA per second this puts the steady state at about 14 000 copies — which in a 1 fL cell is 23.3 μM, a perfectly ordinary intracellular concentration and a useful sanity check on any design.

**What the two parts actually set.** **Promoter strength** sets $k_{\text{tx}}$, and the **ribosome binding site** sets $k_{\text{tl}}$. They are in series, so the product is what matters: a strong promoter with a weak ribosome binding site gives the same protein level as the reverse, but a very different mRNA burden on the cell. Promoter libraries are reported in **relative promoter units**, the output of a promoter divided by that of a reference measured in the same cells on the same day, which removes the instrument and much of the context. A good library spans 0.01 to 10 RPU — three orders of magnitude.

**Why the number on the datasheet is not the number you get.** Ribosome binding site strength depends on the secondary structure formed between it and the first codons of the gene it precedes, so the same sequence in front of a different gene is a different part. Promoters depend on plasmid copy number, on supercoiling and on how hard the host is already working. Calculators that fold the mRNA and predict initiation do better than a lookup table, but the honest answer is still that a design is characterised, not read off.`,
    terms: [
      ['Promoter strength', 'The transcription rate a promoter sets, often reported against a reference.'],
      ['Ribosome binding site', 'The sequence that sets the translation initiation rate of the message behind it.'],
      ['Steady state', 'The level at which production and loss balance, equal to the rate ratio.'],
      ['Dilution by growth', 'Loss of a stable protein by the cell doubling, at ln 2 over the doubling time.'],
      ['Relative promoter unit', 'A promoter’s output divided by a reference promoter’s, measured in the same cells.'],
    ],
    math: [
      [r`m_{\text{ss}}=\frac{k_{\text{tx}}}{\gamma_m},\qquad p_{\text{ss}}=\frac{k_{\text{tl}}\,m_{\text{ss}}}{\gamma_p}`, 'Steady-state mRNA and protein from the four rates.'],
      [r`\gamma=\frac{\ln 2}{t_{1/2}}`, 'First-order rate constant from a half-life or a doubling time.'],
    ],
    example: {
      title: 'From rates to copies',
      q: 'Transcription at 0.5 mRNA/s with an mRNA half-life of 2.5 min. How many mRNA at steady state?',
      a: r`$\gamma_m=\ln2/150\ \text{s}=4.62\times10^{-3}\ \text{s}^{-1}$, so $m=0.5/4.62\times10^{-3}=108$ copies.`,
    },
    pitfall: ['“A stronger promoter always gives more protein.”', 'Only until something else is limiting. Ribosomes, charged tRNAs and the protein’s own folding capacity are shared, so past a point a stronger promoter buys mRNA, a slower growth rate and inclusion bodies rather than yield.'],
    extension: ['Why relative units were worth the trouble', 'Absolute fluorescence depends on the instrument, the gain, the medium and the density at which the culture was read, so two laboratories reporting the same promoter disagreed by orders of magnitude. Dividing by a reference measured in the same run cancels almost all of that, and it is the closest the field has come to a calibrated measurement.'],
    checks: [
      { p: 'Transcription runs at 0.5 mRNA/s and the mRNA half-life is 2.5 min. How many mRNA copies at steady state? One decimal.', hint: 'k over γ, with γ = ln2/half-life.', num: 108.2, tol: 0.2, why: 'γ = ln2/150 s; 0.5/γ = 108.2 copies.' },
      { p: 'A stable protein in a cell doubling every 30 min. What is its effective loss rate constant, in h⁻¹? Three decimals.', hint: 'ln 2 over the doubling time in hours.', num: 1.386, tol: 0.005, why: 'ln2/0.5 h = 1.386 h⁻¹.' },
    ],
    qs: [
      nq('application', 'Transcription 0.5 mRNA/s, mRNA half-life 2.5 min, 0.05 proteins per mRNA per second, protein half-life 30 min. How many protein copies at steady state?', 14049, 2, r`$m=0.5/(\ln2/150)=108.2$; $p=0.05\times108.2/(\ln2/1800)=14\,049$ copies.`, 'Steady state'),
      nq('application', 'A promoter library spans 0.01 to 10 relative promoter units. How many orders of magnitude is that?', 3, 0.05, r`$\log_{10}(10/0.01)=3$.`, 'Relative promoter unit'),
      nq('application', 'A protein sits at 14 049 copies in a cell of volume 1 fL. What is its concentration, in μM? Two decimals.', 23.33, 0.05, r`$14\,049/(6.022\times10^{23}\times10^{-15}\,\text{L}) = 2.33\times10^{-5}\ \text{M} = 23.33\ \mu\text{M}$.`, 'Steady state'),
      mc('concept', 'Why does a stable protein in a growing cell still have a finite half-life?', [
        ['Every division halves the concentration, so growth dilutes it at ln 2 over the doubling time', 'Correct, and for most proteins this dominates over degradation.'],
        ['All proteins are degraded at the same rate', 'Degradation rates vary enormously; dilution does not.'],
        ['mRNA decay sets the protein half-life', 'mRNA decay sets the mRNA level, not the protein’s loss rate.'],
        ['Proteins denature spontaneously on that timescale', 'Most do not, on a timescale of minutes.'],
      ], 'In a growing cell, dilution is the floor on every loss rate.', 'Dilution by growth'),
      mc('transfer', 'Two designs give the same protein level: a strong promoter with a weak ribosome binding site, and a weak promoter with a strong one. What differs?', [
        ['The mRNA burden: the first makes far more message for the same protein', 'Correct, and that costs nucleotides, polymerase and often growth rate.'],
        ['Nothing — the product of the two rates is all that matters', 'It is all that matters for the protein level, not for the cost.'],
        ['The protein’s half-life', 'Neither part affects how the protein is lost.'],
        ['The plasmid copy number', 'That is set by the origin, not by these parts.'],
      ], 'The same output can be bought at very different prices.', 'Promoter strength'),
      mc('interpretation', 'A characterised ribosome binding site gives a quite different expression level in front of a new gene. What has happened?', [
        ['The site and the first codons of the new gene fold together, changing how accessible the initiation region is', 'Correct — the part is defined by its context as much as by its sequence.'],
        ['The ribosome binding site has mutated', 'No mutation is needed for this effect.'],
        ['The promoter must have failed', 'The message is being made; it is initiation that changed.'],
        ['Relative promoter units are meaningless', 'They address instrument variation, which is a different problem.'],
      ], 'Composability is an assumption, and mRNA folding is where it most often fails.', 'Ribosome binding site'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'synb-u2-2-1',
    title: 'Repression, Hill Functions and the Toggle Switch',
    core: r`**The one equation most circuits are built from.** A repressor bound at an operator blocks transcription, and if $n$ molecules must act together the fraction of maximal expression left is the **Hill function**

$$f(R)=\frac{1}{1+(R/K)^{n}},$$

with $K$ the repressor concentration that halves expression and $n$ the **cooperativity**. At $R=2K$ with $n=2$, expression is $1/(1+4)=20\,\%$ of maximum. The exponent is what makes the response sharp: with $n=2$ it takes a threefold excess over $K$ to reach 10 % of maximum, with $n=3$ only 2.08-fold.

**Two repressors facing each other.** Put two genes each repressing the other and, in dimensionless form,

$$\frac{du}{dt}=\frac{\alpha}{1+v^{n}}-u,\qquad \frac{dv}{dt}=\frac{\alpha}{1+u^{n}}-v.$$

This is the **toggle switch**. There is always a symmetric steady state with $u=v$, but it is not always stable. With $n=2$, the symmetric point satisfies $u(1+u^{2})=\alpha$, and the slope of the nullcline there exceeds one — so the point goes unstable and two asymmetric states appear — exactly when $\alpha>2$. Above that the circuit is in a state of **bistability**: a high-$u$, low-$v$ state and its mirror, each stable to small perturbations, with the unstable symmetric point sitting on the **separatrix** between their basins. At $\alpha=30$ that unstable point is at $u=v=3$, since $3^{3}+3=30$.

**Why cooperativity is not optional.** Set $n=1$ and no choice of $\alpha$ gives bistability: the condition $u>1$ at the symmetric point cannot be met, and the circuit simply settles somewhere in the middle. A switch needs a nonlinearity sharper than first order, and in a real design that comes from dimerisation, from multiple operator sites, or from both.

**What the model does not say.** The dimensionless $\alpha$ hides the fact that the two arms are never really symmetric; in practice one state is deeper than the other and the switch drifts. And the separatrix is a mathematical line in a system with noise, so a circuit sitting near it flips on its own. A switch is specified not only by being bistable but by how long it stays where it was put.`,
    terms: [
      ['Hill function', 'The fraction of maximal expression left at a given repressor level, with exponent n.'],
      ['Cooperativity', 'The Hill exponent, set by how many molecules must act together.'],
      ['Toggle switch', 'Two repressors each blocking the other, the simplest circuit with memory.'],
      ['Bistability', 'Two stable steady states for the same parameters, so the circuit remembers.'],
      ['Separatrix', 'The boundary between the basins of the two stable states.'],
    ],
    math: [
      [r`f(R)=\frac{1}{1+(R/K)^{n}}`, 'Repression as a Hill function.'],
      [r`\frac{du}{dt}=\frac{\alpha}{1+v^{n}}-u,\qquad \frac{dv}{dt}=\frac{\alpha}{1+u^{n}}-v`, 'The symmetric toggle switch.'],
    ],
    example: {
      title: 'When does the switch switch?',
      q: 'For the symmetric toggle with n = 2, above what α is the circuit bistable?',
      a: r`The symmetric point obeys $u(1+u^2)=\alpha$ and goes unstable when $u>1$, so $\alpha>1\times(1+1)=2$.`,
    },
    pitfall: ['“Any mutual repression gives a switch.”', 'Not with n = 1. Without cooperativity the symmetric state stays stable at every α, and the circuit settles between the two levels instead of choosing one.'],
    extension: ['Why the Hill exponent is rarely the number of binding sites', 'Fitting a measured response to a Hill function returns an effective exponent that folds together dimerisation, multiple operators, DNA looping and any nonlinearity in the reporter. Treating it as a count of molecules is a common misreading; treating it as a measure of steepness is safe.'],
    checks: [
      { p: 'A repressor with K = 40 nM and Hill coefficient 2, present at 80 nM. What percentage of maximal expression remains?', hint: '1/(1+(R/K)^n).', num: 20, tol: 0.2, why: '1/(1 + 2²) = 0.2, so 20 %.' },
      { p: 'For the symmetric toggle du/dt = α/(1+v²) − u, above what value of α is the circuit bistable? Two decimals.', hint: 'The symmetric point obeys u(1+u²) = α and destabilises at u = 1.', num: 2, tol: 0.01, why: 'u = 1 gives α = 1 × (1 + 1) = 2.' },
    ],
    qs: [
      nq('application', 'A Hill coefficient of 4 and a repressor at 1.5 times K. What percentage of maximal expression remains? Two decimals.', 16.49, 0.02, r`$1/(1+1.5^4)=1/6.0625=0.1649$, so 16.49 %.`, 'Hill function'),
      nq('application', 'With a Hill coefficient of 3, at what multiple of K does expression fall to 10 % of maximum? Four decimals.', 2.0801, 0.001, r`$1/(1+x^3)=0.1$ gives $x^3=9$ and $x=9^{1/3}=2.0801$.`, 'Cooperativity'),
      nq('application', 'In the symmetric toggle with n = 2 and α = 30, where is the unstable symmetric point? Two decimals.', 3, 0.01, r`$u(1+u^2)=30$ gives $u^3+u=30$, and $u=3$ since $27+3=30$.`, 'Separatrix'),
      mc('concept', 'What does bistability give a circuit that a graded response does not?', [
        ['Memory: the state persists after the input that set it has gone', 'Correct — that is what makes it a switch rather than an amplifier.'],
        ['A faster response to its input', 'Switching can in fact be slower, since the system must cross a separatrix.'],
        ['Immunity to noise', 'Noise can flip a switch; bistability only makes flipping rare.'],
        ['A larger dynamic range', 'Dynamic range is set by the promoters, not by the number of stable states.'],
      ], 'Two stable states for one set of parameters is exactly what memory means.', 'Bistability'),
      mc('transfer', 'A toggle switch built with monomeric repressors fails to latch, settling at an intermediate level. What is the most likely fix?', [
        ['Raise the effective Hill exponent, for example by using a dimerising repressor or adding operator sites', 'Correct — with n = 1 no α gives bistability.'],
        ['Raise the promoter strength until α is large enough', 'With n = 1 the symmetric state is stable at every α.'],
        ['Lower the plasmid copy number', 'That changes α, which is not the obstacle here.'],
        ['Add a stronger terminator', 'Read-through is a different failure.'],
      ], 'The exponent, not the amplitude, is what the switch is missing.', 'Toggle switch'),
      mc('interpretation', 'A bistable switch is observed to flip spontaneously in a few per cent of cells per generation. What does that say?', [
        ['The separatrix is close enough to one state that fluctuations carry cells across it', 'Correct — bistability is about basins, and noise explores them.'],
        ['The circuit is not really bistable', 'It is; a bistable system with noise still has a finite escape rate.'],
        ['The repressors must have mutated in those cells', 'Mutation at a few per cent per generation would be extraordinary.'],
        ['The measurement is wrong', 'Spontaneous flipping is a well-documented property of such circuits.'],
      ], 'A switch is specified by its retention time, not only by having two states.', 'Separatrix'),
    ],
  },
  {
    id: 'synb-u2-2-2',
    title: 'Oscillators, Delay and Period',
    core: r`**Negative feedback alone does not oscillate.** A gene that represses itself settles, quickly and quietly, to a steady state. To get a **repressilator** — a ring of three repressors, each blocking the next — you need two things: enough cooperativity, and enough **delay** around the loop. The delay is what lets the system overshoot, because by the time a repressor has risen, the signal that should have stopped it was sent several minutes ago.

**Where the period comes from.** Each step of the loop costs transcription, translation and folding. Call that 8 minutes per repressor; with three repressors the signal takes 24 minutes to go once round, and a ring oscillator's **period** is roughly twice the loop delay, so about 48 minutes. That is a crude estimate and it is usually within a factor of two of a measured period, which is as much as any analytic formula gives here. The condition for oscillation in general is that the delay exceed roughly a quarter of the period: for a 90-minute period that is 22.5 minutes.

**Degradation sets the clock as much as the delay does.** A repressor that is not removed cannot fall, so the protein half-life divides the period: a 60-minute period with a 10-minute half-life gives six half-lives per cycle, which is enough for a repressor to fall by a factor of 64. Shorten the half-life, by tagging the protein for degradation, and the oscillator runs faster and with a cleaner amplitude. That is why every working synthetic oscillator uses degradation tags.

**Amplitude is the fragile part.** A circuit that is only marginally oscillatory damps: an amplitude falling 20 % per cycle is below a tenth of its starting value after 11 cycles, which in a culture looks like the oscillation dying out, when in fact each cell is still oscillating and they have simply drifted out of step. Two cells at 48 and 50 minutes are back in phase only after 1200 minutes, so a population average goes flat long before any individual does. **Entrainment** — coupling the cells, usually by a diffusible signal — is what turns individual oscillators into a visible population rhythm, and it is the single change that made synthetic oscillators look convincing on a microscope.`,
    terms: [
      ['Repressilator', 'A ring of three repressors, each blocking the next, which oscillates.'],
      ['Delay', 'The time for a signal to travel once around the loop, through transcription, translation and folding.'],
      ['Period', 'The time for one complete cycle, roughly twice the loop delay in a ring oscillator.'],
      ['Negative feedback', 'A loop in which a product reduces its own production; stabilising without delay, oscillatory with it.'],
      ['Entrainment', 'Coupling separate oscillators, usually by a diffusible signal, so that they share a phase.'],
    ],
    math: [
      [r`T\approx 2\times N\,\tau_{\text{step}}`, 'Period of a ring of N repressors with per-step delay τ.'],
      [r`T_{\text{beat}}=\left(\frac{1}{T_1}-\frac{1}{T_2}\right)^{-1}`, 'Time for two oscillators of different period to return to phase.'],
    ],
    example: {
      title: 'A period from first principles',
      q: 'Three repressors, 8 minutes per step. What period does the ring give?',
      a: r`The loop delay is $3\times8=24$ min and the period is about twice that, so 48 min.`,
    },
    pitfall: ['“The population signal flattened, so the oscillation stopped.”', 'More often the cells have drifted out of phase. Two cells differing by 2 minutes in a 48-minute period take 1200 minutes to realign, so an unsynchronised population averages to a flat line while every cell in it is still oscillating.'],
    extension: ['Why degradation tags made oscillators work', 'An untagged protein falls only by dilution, so the slowest part of the cycle is set by the doubling time and the amplitude is small. Adding a degradation tag decouples the clock from growth, sharpens the fall and widens the parameter range over which the circuit oscillates at all — it is the cheapest change with the largest effect.'],
    checks: [
      { p: 'A repressilator of three repressors with 8 min per step. What period does it give, in min?', hint: 'Twice the loop delay.', num: 48, tol: 0.5, why: '2 × 3 × 8 = 48 min.' },
      { p: 'A circuit oscillates with a 60 min period and its repressor has a 10 min half-life. How many half-lives fit in one period?', hint: 'Divide.', num: 6, tol: 0.05, why: '60/10 = 6.' },
    ],
    qs: [
      nq('application', 'Oscillation needs the loop delay to exceed about a quarter of the period. For a 90 min period, what minimum delay, in min?', 22.5, 0.1, r`$90/4=22.5$ min.`, 'Delay'),
      nq('application', 'An oscillation loses 20 % of its amplitude each cycle. After how many whole cycles is it below a tenth of its initial amplitude?', 11, 0.5, r`$0.8^{k}<0.1$ gives $k>\ln0.1/\ln0.8=10.32$, so 11 cycles.`, 'Period'),
      nq('application', 'Two cells oscillate with periods of 48 and 50 min. After how long are they back in phase, in min?', 1200, 1, r`$(1/48-1/50)^{-1}=1200$ min.`, 'Entrainment'),
      mc('concept', 'Why does negative feedback need a delay before it can oscillate?', [
        ['Without delay the correction arrives in time to stop the overshoot, so the system just settles', 'Correct — the delay is what makes the correction late enough to overcorrect.'],
        ['Delay increases the amplitude of the response', 'It changes the phase, which is the relevant effect.'],
        ['Delay is needed to make the repressors cooperative', 'Cooperativity comes from binding, not from timing.'],
        ['It does not; any negative feedback oscillates', 'Simple autorepression is the standard example of one that does not.'],
      ], 'Oscillation is negative feedback arriving late.', 'Negative feedback'),
      mc('transfer', 'An oscillator runs but with a very small amplitude. Which change is most likely to help?', [
        ['Add a degradation tag so the repressors fall faster between peaks', 'Correct — amplitude depends on how far the repressor can fall within a cycle.'],
        ['Add a fourth repressor to the ring', 'That lengthens the period without deepening the trough.'],
        ['Use a weaker promoter throughout', 'That lowers the peak as well as the trough.'],
        ['Increase the plasmid copy number', 'More copies average over more molecules, if anything flattening it.'],
      ], 'Amplitude is set by the fall, and the fall is set by removal.', 'Period'),
      mc('interpretation', 'A synthetic oscillator looks convincing in single cells but flat in a plate reader. What is the best explanation?', [
        ['The cells are oscillating out of phase, so the population average washes out', 'Correct, and coupling them is the usual fix.'],
        ['The plate reader is not sensitive enough', 'Sensitivity does not produce a flat line from a synchronised oscillation.'],
        ['The oscillation is an imaging artefact', 'A single-cell oscillation with a stable period is not an artefact of imaging.'],
        ['The cells in the plate have lost the plasmid', 'Plasmid loss would lower the mean, not flatten a rhythm.'],
      ], 'Averaging over phases is the commonest way a real rhythm disappears.', 'Entrainment'),
    ],
  },
  {
    id: 'synb-u2-2-3',
    title: 'Noise, Bursting and Logic Gates',
    core: r`**Expression is not smooth.** A promoter spends most of its time off and occasionally switches on, and while it is on several messages are made in quick succession; each message is then translated several times before it decays. The result is that protein arrives in a **transcriptional burst** rather than in a steady trickle. If bursts arrive at random times and each delivers a geometrically distributed number of proteins with mean $b$, the steady-state distribution has

$$\langle p\rangle = a\,b,\qquad \frac{\sigma^{2}}{\langle p\rangle}=1+b,$$

where $a$ is the number of bursts per protein lifetime. Five bursts of mean size 20 give a mean of 100 copies — and a **Fano factor** of 21, twenty-one times the Poisson value of one. The coefficient of variation is then $\sqrt{21\times100}/100 = 45.8\,\%$, which is enormous for something a design is supposed to control.

**Two kinds of noise, and they are separable.** **Intrinsic noise** is the randomness of the chemistry at one gene: two identical reporters in the same cell disagree because of it. **Extrinsic noise** is variation in the cell itself — ribosome number, polymerase, cell cycle stage, plasmid copy number — and it moves both reporters together. Putting two differently coloured copies of the same construct in one cell and reading the scatter along and across the diagonal separates the two experimentally, which is why that experiment became the standard.

**Logic from repressors.** A **logic gate** in a cell is usually a promoter with two operators. Both repressors must be absent for transcription: that is a NOR gate, and NOR alone is functionally complete, so in principle any Boolean function can be built from it. There are $2^{2^{2}}=16$ distinct Boolean functions of two inputs, and a few repressors arranged as NOR gates cover all of them. The practical limit is not logic but orthogonality: each gate needs a repressor that binds its own operator and nothing else, and the number of well-characterised orthogonal repressors is in the tens, not the thousands.

**Why noise is the real constraint on layered logic.** A gate's output must be unambiguously high or low to be read by the next gate, and with a coefficient of variation near 50 % the distributions overlap. Layering gates therefore requires either a steep transfer function at each stage, which restores the separation, or enough molecules that the relative fluctuation is small — and a repressor at 10 copies in a 1 fL cell is only 16.6 nM, so there are rarely enough.`,
    terms: [
      ['Transcriptional burst', 'A group of messages made while a promoter is briefly on, giving protein in pulses.'],
      ['Fano factor', 'Variance divided by mean; one for Poisson, 1 + b for bursts of mean size b.'],
      ['Intrinsic noise', 'Randomness in the chemistry at one gene, which two identical reporters do not share.'],
      ['Extrinsic noise', 'Cell-to-cell variation in shared machinery, which moves all genes together.'],
      ['Logic gate', 'A promoter whose output is a Boolean function of its repressor inputs, usually a NOR.'],
    ],
    math: [
      [r`\langle p\rangle = a\,b,\qquad \frac{\sigma^{2}}{\langle p\rangle}=1+b`, 'Mean and Fano factor for a bursting protein.'],
      [r`\mathrm{CV}=\frac{\sigma}{\langle p\rangle}=\sqrt{\frac{1+b}{\langle p\rangle}}`, 'Coefficient of variation from the Fano factor and the mean.'],
    ],
    example: {
      title: 'What bursting costs',
      q: 'Five bursts per protein lifetime, each of mean size 20. What is the mean, and the Fano factor?',
      a: r`Mean $=5\times20=100$ copies; Fano $=1+20=21$, so the variance is 2100 and the CV is 45.8 %.`,
    },
    pitfall: ['“Noise can be removed by making more protein.”', 'Raising the mean lowers the coefficient of variation only as the square root, and it does nothing to the Fano factor, which is set by the burst size. Reducing burst size — a weaker promoter read more often, rather than a strong one read rarely — is what actually lowers relative noise at a fixed mean.'],
    extension: ['Why the two-colour experiment settled an old argument', 'Before it, any cell-to-cell variation could be attributed either to the chemistry or to differences between cells, and no measurement separated them. Two identical promoters driving different fluorophores in the same cell do: variation along the diagonal is extrinsic, variation across it is intrinsic, and the decomposition needs no model of either.'],
    checks: [
      { p: 'A protein is made in five bursts per lifetime, each of mean size 20. What is the mean copy number?', hint: 'Bursts times burst size.', num: 100, tol: 0.5, why: '5 × 20 = 100 copies.' },
      { p: 'For bursts of mean size 20, what is the Fano factor — the variance divided by the mean?', hint: '1 + b.', num: 21, tol: 0.05, why: '1 + 20 = 21.' },
    ],
    qs: [
      nq('application', 'A protein has a mean of 100 copies and a Fano factor of 21. What is its coefficient of variation, as a percentage? Two decimals.', 45.83, 0.05, r`$\sigma=\sqrt{21\times100}=45.83$, so CV $=45.83\,\%$.`, 'Fano factor'),
      nq('application', 'How many distinct Boolean functions are there of two inputs?', 16, 0.5, r`$2^{2^{2}}=16$.`, 'Logic gate'),
      nq('application', 'A repressor is present at 10 copies in a cell of volume 1 fL. What is its concentration, in nM? Two decimals.', 16.61, 0.02, r`$10/(6.022\times10^{23}\times10^{-15}\,\text{L})=1.661\times10^{-8}\ \text{M}=16.61$ nM.`, 'Transcriptional burst'),
      mc('concept', 'What does a Fano factor well above one tell you?', [
        ['Protein arrives in bursts rather than one molecule at a time', 'Correct — the excess over one is the mean burst size.'],
        ['The measurement is noisy', 'Instrument noise would have to be modelled separately; this is a property of the distribution.'],
        ['The protein is unstable', 'Instability changes the mean and the timescale, not the burstiness.'],
        ['The promoter is strong', 'A strong promoter read continuously gives a Fano factor near one.'],
      ], 'Fano minus one is the burst size, which is a mechanism, not a measurement error.', 'Fano factor'),
      mc('transfer', 'Two identical reporters in different colours are placed in the same cells. Most of the scatter lies along the diagonal. What does that mean?', [
        ['The variation is extrinsic: it comes from differences between cells, not from the chemistry at each gene', 'Correct — extrinsic noise moves both reporters together.'],
        ['The variation is intrinsic', 'Intrinsic noise would scatter the points across the diagonal.'],
        ['One reporter is brighter than the other', 'That shifts the diagonal; it does not create scatter along it.'],
        ['The two constructs have different promoters', 'They are identical by construction.'],
      ], 'Along the diagonal means shared, and shared means extrinsic.', 'Extrinsic noise'),
      mc('interpretation', 'Why is the number of layers in a genetic logic circuit limited in practice?', [
        ['Noise widens each stage’s output until high and low overlap, and orthogonal repressors are few', 'Correct — both the signal and the parts run out.'],
        ['NOR gates cannot express every Boolean function', 'NOR alone is functionally complete.'],
        ['There are too few Boolean functions of two inputs', 'There are sixteen, which is plenty.'],
        ['Transcription is too fast for layered logic', 'Layering is limited by signal quality, not by speed.'],
      ], 'Logic is free; clean signals and orthogonal parts are not.', 'Logic gate'),
    ],
  },
];
