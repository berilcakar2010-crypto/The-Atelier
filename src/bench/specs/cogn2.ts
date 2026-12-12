import type { BenchSpec } from '../types';
import { dial } from './calcKit';
import { match, order, sort } from './helpers';
import { normalQuantile } from '../../lib/stats';

const r = String.raw;

/** The hundredth harmonic number, exact. */
const H100 = 5.187377517639621;
const EULER = 0.5772156649015329;
/** The Nth harmonic number by its asymptotic expansion, accurate to better than 1e-10 for N ≥ 1000. */
const harmonic = (n: number) => Math.log(n) + EULER + 1 / (2 * n) - 1 / (12 * n * n);
/** Sum of the two normal deviates for a two-tailed alpha of 0.05 and 80 % power. */
const ZSUM = 2.801585218112969;

/** Percentage of tokens taken by the hundred most frequent words of an N-word Zipfian vocabulary. */
export const zipfTopHundred = (n: number) => (H100 / harmonic(n)) * 100;
/** Surprisal in bits of a word of probability p. */
export const surprisalBits = (p: number) => -Math.log2(p);
/** Cowan’s capacity estimate for eight items at a false alarm rate of 0.15, as a function of the hit rate. */
export const cowanK = (h: number) => 8 * (h - 0.15);
/** Error rate in per cent of an unbiased diffusion at drift 0.3 and unit noise, as a function of boundary separation. */
export const diffusionError = (a: number) => 100 / (1 + Math.exp(0.3 * a));
/** Participants per group needed to detect a standardised effect d at 80 % power and a two-tailed alpha of 0.05. */
export const perGroupN = (d: number) => (2 * ZSUM * ZSUM) / (d * d);
/** Standard error of a standardised mean difference of 0.3 with n participants per group. */
export const seOfD = (n: number) => Math.sqrt(2 / n + 0.09 / (2 * (2 * n - 2)));
/** Two-alternative forced-choice sensitivity from a proportion correct. */
export const dPrime2afc = (p: number) => Math.SQRT2 * normalQuantile(p);
/** Multiple of the half-maximal concentration giving a fractional effect e, for a Hill exponent of 4. */
export const hillMultiple = (e: number) => Math.pow(e / (1 - e), 0.25);

export const COGN_BENCHES_2: BenchSpec[] = [
  /* ---------------- Unit 5 ---------------- */
  {
    id: 'cogn-u5-5-1',
    title: 'Half of Everything Written Is a Hundred Words',
    intro: 'Zipf’s law is the reason frequency estimates are excellent for common words and hopeless for rare ones.',
    rounds: [
      dial({
        prompt: r`Slide the vocabulary size of a Zipfian language until the hundred most frequent words account for **45.5 %** of all tokens.`,
        label: 'vocabulary size (words)', range: [1000, 200000], step: 100, start: 1000,
        value: zipfTopHundred, target: 45.5152735, tol: 0.3,
        readout: (x) => `with ${x.toFixed(0)} word types, the top hundred take ${zipfTopHundred(x).toFixed(2)} % of tokens`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 50 000 — about the vocabulary of an educated adult.`,
        why: 'Under Zipf’s law the share of the top k words is H_k/H_N, and because the harmonic numbers grow like the logarithm, that share falls extremely slowly with vocabulary size: going from 1000 to 200 000 word types moves the top hundred’s share only from 69 % to 43 %. The practical consequence is the one that matters for designing experiments. The thousand most frequent words account for about two thirds of running text, so corpus estimates for them are based on enormous counts and are precise; the millionth-ranked word appears about once in a million tokens, so even a very large corpus gives a count in single digits and a frequency estimate with an enormous relative error. Since the behavioural frequency effect is logarithmic, almost all of the measurable variance lies among exactly the words whose frequencies are worst estimated, which is a structural source of measurement error in every reading study.',
      }),
      match('Match each reading phenomenon to the property of the word that predicts it.', [
        ['Faster naming of “table” than “tureen”', 'Corpus frequency'],
        ['Slower naming of “pint” than “mint” at low frequency', 'Spelling-to-sound regularity'],
        ['Faster recognition of “doctor” after “nurse”', 'Semantic relatedness in context'],
        ['Slower reading of a word that is grammatical but unexpected', 'Contextual probability'],
        ['Regularisation errors in acquired surface dyslexia', 'Reliance on the spelling-to-sound mapping'],
        ['Difficulty with non-words in acquired deep dyslexia', 'Loss of the direct orthographic route'],
      ], 'The six rows are the empirical core of the reading literature and each one is a different manipulation, which is why the triangle model has to account for all of them at once rather than one at a time. Two rows deserve care. The regularity row specifies low frequency deliberately, because the effect is near zero for common irregular words and that interaction is the central evidence against a rule-based account. And the last two rows are the model’s strongest claim: lesioning the semantic route and lesioning the direct route produce the two acquired dyslexia profiles respectively, without the model having been built to produce either, which is a genuine unprogrammed success. The standing caveat is that no single lesion in the model reproduces any single patient in full.'),
    ],
  },
  {
    id: 'cogn-u5-5-2',
    title: 'The Price of an Unexpected Word',
    intro: 'Reading time rises linearly with bits of surprisal, which is a claim about architecture and not only about prediction.',
    rounds: [
      dial({
        prompt: r`Slide the contextual probability of a word until its surprisal reaches **5.64 bits**, the value at which it costs about 14 ms more than an even-odds word.`,
        label: 'contextual probability', range: [0.001, 0.5], step: 0.001, start: 0.25,
        value: surprisalBits, target: 5.6438562, tol: 0.03,
        readout: (x) => `p = ${x.toFixed(3)} carries ${surprisalBits(x).toFixed(3)} bits of surprisal`,
        reveal: (x) => `You chose p = ${x.toFixed(3)}. The answer is 0.020 — a word the context makes unlikely but not impossible.`,
        why: 'Surprisal is the negative log probability, so the cost of a word depends on its probability only through the logarithm: the step from p = 0.5 to p = 0.25 is one bit, and so is the step from 0.002 to 0.001. The empirical finding is that reading time is linear in bits rather than in probability, across at least three orders of magnitude, and the linearity is what makes it a claim about mechanism — it says the cost is set by how much probability mass had to be reallocated, which is what an incremental system updating a distribution would pay. The limit of the account is instructive. A model whose perplexity is far better than human predictive accuracy does not explain more reading-time variance than a worse one, which means human prediction is bounded somewhere below what a large model achieves, and the divergence is concentrated at garden-path constructions where humans commit to an analysis and the model does not.',
      }),
      order('Put these in order of the processing cost a reader pays, from least to most.', [
        'A highly predictable word in a strongly constraining context',
        'A plausible but unpredicted continuation',
        'A word that is grammatical but semantically odd',
        'A temporary structural ambiguity resolved as the reader expected',
        'A temporary structural ambiguity resolved against the reader’s commitment',
        'A doubly centre-embedded relative clause',
      ], 'The ordering spans roughly two orders of magnitude, from a few milliseconds of surprisal cost at the top to the near-total comprehension failure of double centre-embedding at the bottom, and the span is the reason no single mechanism accounts for the list. The first three are graded surprisal effects and scale with probability. The fourth and fifth differ in one thing only — whether the disambiguation matched the commitment — and the difference between them is hundreds of milliseconds, which is the evidence that the parser commits rather than maintaining alternatives. The last is a memory limit rather than a prediction effect at all: the reader must hold two incomplete dependencies while opening a third, and the failure is not graded but close to categorical, which is why it is the strongest surviving argument for explicitly structured representations against a purely distributional account.'),
    ],
  },
  /* ---------------- Unit 6 ---------------- */
  {
    id: 'cogn-u6-6-1',
    title: 'Four, Not Seven',
    intro: 'Correcting a capacity estimate for guessing moves it from the familiar seven to something near four.',
    rounds: [
      dial({
        prompt: r`A change-detection task uses eight items and has a false alarm rate of 0.15. Slide the hit rate until Cowan’s capacity estimate reaches **5.6 items**.`,
        label: 'hit rate', range: [0.2, 1], step: 0.001, start: 0.5,
        value: cowanK, target: 5.6, tol: 0.05,
        readout: (x) => `a hit rate of ${x.toFixed(3)} gives k = ${cowanK(x).toFixed(2)} items`,
        reveal: (x) => `You chose ${x.toFixed(3)}. The answer is 0.850 — a good but not exceptional performance.`,
        why: 'Cowan’s formula is N(H − F), and the subtraction is the guessing correction: a participant who says "changed" on a fixed proportion of trials regardless of the display earns hits and false alarms in equal measure and is credited with no capacity at all. Dropping the correction and reading the hit rate alone would credit this observer with 6.8 items. Two features of the estimate matter in practice. It assumes an all-or-none slot model, in which the probed item is either in memory or not, and if memory is instead a continuous resource shared among items the formula underestimates capacity at large set sizes and overestimates it at small ones. And it is a capacity measure, not a duration measure: the same participant can hold four items for a long delay or register more briefly, which is why span tasks that permit rehearsal give seven and change-detection gives four, and why the two numbers were never measuring the same thing.',
      }),
      sort('Sort these as limits on maintenance, or limits on updating.', ['A limit on maintenance', 'A limit on updating'], [
        ['Only about four items can be held simultaneously', 0],
        ['A maintained item decays when a similar item intervenes', 0],
        ['Representations survive a filled delay better when rehearsed', 0],
        ['3-back is far harder than holding three items', 1],
        ['Slowing the presentation rate helps n-back and not change detection', 1],
        ['Too much dopamine makes maintenance too stable to update', 1],
      ], 'The division is the whole content of the gating account. The first list is about how much can be held and how it degrades, and the second is about the operation of replacing one thing with another, and the two dissociate sharply: participants who hold three items comfortably in change detection perform poorly at 3-back, and a manipulation that relieves time pressure helps the second task and not the first. The last row is the sharpest version, because it is a prediction rather than an observation reinterpreted: if dopamine stabilises prefrontal maintenance then raising it past the optimum should impair performance on tasks that require updating while leaving or improving performance on tasks that only require holding, which is the inverted-U pattern and is why the same dose helps low-baseline participants and harms high-baseline ones.'),
    ],
  },
  {
    id: 'cogn-u6-6-2',
    title: 'Where to Put the Boundary',
    intro: 'Speed and accuracy are not traded by a strategy sitting on top of a decision. They are one parameter of it.',
    rounds: [
      dial({
        prompt: r`An unbiased diffusion has a drift rate of 0.3 and unit noise. Slide the boundary separation until the predicted error rate falls to **38.23 %**.`,
        label: 'boundary separation', range: [0.2, 5], step: 0.01, start: 0.5,
        value: diffusionError, target: 38.2252125, tol: 0.3,
        readout: (x) => `a boundary of ${x.toFixed(2)} gives an error rate of ${diffusionError(x).toFixed(2)} %`,
        reveal: (x) => `You chose ${x.toFixed(2)}. The answer is 1.60 — and the same change sets the mean decision time at 0.628 s.`,
        why: 'The error rate of an unbiased two-boundary diffusion is 1/(1 + e^k) with k = va/s², and the mean decision time is (a/2v)·tanh(k/2), so moving the boundary moves both at once and in opposite directions: at a = 0.8 the error rate is 44.0 % and the decision takes 0.159 s, and at a = 2.4 it is 32.7 % and 1.381 s. That is the speed–accuracy trade-off, and expressing it as a parameter rather than a strategy has a sharp methodological consequence. A condition difference in reaction time alone is uninterpretable, because a lower drift rate makes responses slower and less accurate while a lower boundary makes them faster and less accurate and a shorter non-decision time makes them faster with accuracy unchanged. Checking whether speed and accuracy moved in the same or in opposite directions already distinguishes the first case from the second, and fitting the full distributions separates all three.',
      }),
      match('Match each observed change to the diffusion parameter most likely responsible.', [
        ['Slower and more accurate', 'A wider boundary'],
        ['Faster and less accurate', 'A narrower boundary'],
        ['Faster and more accurate', 'A higher drift rate'],
        ['Slower and less accurate', 'A lower drift rate'],
        ['Slower with accuracy unchanged', 'A longer non-decision time'],
        ['More errors at short reaction times only', 'A starting point biased toward one response'],
      ], 'The first five rows are the complete diagnostic table for a two-choice task and they are worth memorising, because between them they cover every pattern of means a study can report and they assign each to a different parameter. The sixth row is the one that requires distributions rather than means: a biased starting point produces fast errors specifically, because the accumulator begins nearer one boundary and can reach it before much evidence has arrived, and no pattern of means reveals it. This is the general reason diffusion fitting earns its keep. A great many published effects of ageing, time pressure, reward, fatigue and instruction fall in the first two rows, which is to say they are policy differences rather than processing differences, and the distinction matters because only a drift change is a deficit in the evidence itself.'),
    ],
  },
  /* ---------------- Unit 7 ---------------- */
  {
    id: 'cogn-u7-7-1',
    title: 'What an Effect of This Size Costs',
    intro: 'Most affective neuroscience studies are powered for effects several times larger than the ones they chase.',
    rounds: [
      dial({
        prompt: r`Slide the standardised effect size until the participants required per group for 80 % power reaches **128**, the cost of a modest but realistic effect.`,
        label: 'standardised effect size', range: [0.1, 1.5], step: 0.01, start: 0.8,
        value: perGroupN, target: 128.1449753, tol: 1,
        readout: (x) => `detecting d = ${x.toFixed(2)} needs ${perGroupN(x).toFixed(1)} participants per group`,
        reveal: (x) => `You chose d = ${x.toFixed(2)}. The answer is 0.35 — a typical effect in this literature.`,
        why: 'The required sample scales as the inverse square of the effect size, which is why the cost of studying small effects rises so steeply: halving the effect of interest quadruples the sample. At d = 0.8 the requirement is 25 per group and at d = 0.35 it is 129, while at d = 0.2 it is 393. Published affective neuroscience studies commonly use twenty to thirty participants per group, which is adequate for d = 0.8 and badly inadequate for anything below 0.5, and the consequence is not merely that real effects are missed. The published estimates are inflated too, because significance at twenty per group requires an estimate of about 0.64 whatever the truth is, so every published effect from such a design reports at least that much. Planning a replication from a published point estimate therefore reproduces the original’s insufficiency, which is why the honest design powers for the smallest effect of theoretical interest instead.',
      }),
      sort('Sort these as measures that track arousal, or measures that track valence.', ['Tracks arousal', 'Tracks valence'], [
        ['Skin conductance response amplitude', 0],
        ['Pupil dilation to an emotional image', 0],
        ['Heart rate acceleration', 0],
        ['Corrugator supercilii activity', 1],
        ['Zygomaticus major activity', 1],
        ['Self-reported pleasantness of an image', 1],
      ], 'The sorting is what turns the circumplex from a factor-analytic description into a mechanistic claim, because two physiologically independent measurement families align with the two statistically independent dimensions. The consequence is practical and frequently ignored: skin conductance cannot distinguish delight from terror, so a study reporting an autonomic response to an emotional manipulation has measured arousal and has said nothing about valence, and a study reporting corrugator activity has measured valence and has said nothing about intensity. Pupil dilation is the entry most often misread, because it is widely used as an index of emotional response when it is in fact an index of arousal that responds to cognitive effort and to surprise just as readily, which makes it uninterpretable without a control for task difficulty.'),
    ],
  },
  {
    id: 'cogn-u7-7-2',
    title: 'Why the Published Effect Is Too Big',
    intro: 'Significance at twenty per group requires an estimate of about 0.64, whatever the truth happens to be.',
    rounds: [
      dial({
        prompt: r`For a true effect of 0.3, slide the participants per group until the standard error of the estimated effect size reaches **0.318**.`,
        label: 'participants per group', range: [5, 500], step: 1, start: 100,
        value: seOfD, target: 0.3180947, tol: 0.004,
        readout: (x) => `${x.toFixed(0)} per group gives a standard error of ${seOfD(x).toFixed(4)} on d`,
        reveal: (x) => `You chose ${x.toFixed(0)}. The answer is 20 — a sample size this literature used for decades.`,
        why: 'The standard error of a standardised mean difference is dominated by sqrt(2/n), so at twenty per group it is 0.318 and an estimate must reach about 1.96 × 0.318 = 0.623 to be significant. That single number explains the winner’s curse completely: a study of this size cannot publish an estimate below 0.62, so if the truth is 0.3 every significant result it produces overstates the effect by at least a factor of two, and the inflation is a selection effect rather than an error in any individual calculation. Two consequences follow. A published point estimate from an underpowered literature is not a usable input to a power calculation, and the empirical fact that replication effect sizes average about half the originals is exactly what this arithmetic predicts. The remedy is to power for the smallest effect of theoretical interest, which for d = 0.3 means 176 per group at 80 % power.',
      }),
      order('Put these steps in the order in which low power inflates and then collapses a literature.', [
        'A small study is run with twenty participants per group',
        'Only estimates above about 0.62 reach significance and are submitted',
        'The published effect size is large and the confidence interval is wide',
        'Subsequent small studies are powered using the inflated published estimate',
        'A high-powered direct replication estimates the effect at about half the original',
        'A meta-analysis adjusted for small-study bias puts it near zero',
      ], 'Each step follows from the one before by arithmetic rather than by anyone behaving badly, which is what makes the sequence worth laying out. The selection at step two is the only mechanism required, and it operates even if every researcher analyses their data correctly and reports everything they run. Step four is where the damage compounds, because planning from an inflated estimate reproduces the original insufficiency and generates another round of inflated published effects. The sequence also shows where it can be broken: at step one by powering for the smallest interesting effect, at step two by preregistration and by publishing nulls, at step four by using the smallest effect of interest rather than the published estimate, and at step six by using estimators that correct for small-study bias rather than counting significant results.'),
    ],
  },
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'cogn-u8-8-1',
    title: 'Proving That Nothing Was Seen',
    intro: 'An awareness check is the most important measurement in an unconscious-processing study and usually the least powered.',
    rounds: [
      dial({
        prompt: r`Slide the proportion correct on a two-alternative forced choice until the implied sensitivity reaches **0.071**, the value from a 52 % awareness check.`,
        label: 'proportion correct', range: [0.5, 0.9], step: 0.001, start: 0.7,
        value: dPrime2afc, target: 0.0709279, tol: 0.004,
        readout: (x) => `${(x * 100).toFixed(1)} % correct implies d′ = ${dPrime2afc(x).toFixed(4)}`,
        reveal: (x) => `You chose ${(x * 100).toFixed(1)} %. The answer is 52.0 % — near chance, but on 100 trials the interval admits d′ = 0.41.`,
        why: 'A two-alternative forced choice converts to sensitivity as d′ = sqrt(2)·z(p), so 52 % correct gives 0.071 and 61.1 % gives 0.400. The point of the conversion is that it makes the question answerable: an unconscious stimulus is one at which d′ is zero, and establishing that requires an interval on d′, not a non-significant p value. On 100 trials the Wilson interval for 52 correct runs from 0.423 to 0.615, which corresponds to d′ from −0.27 to +0.41, and a d′ of 0.4 supports discrimination on three trials in five. Ruling out a d′ of 0.1 at 80 % power takes about 1570 trials, and ruling out 0.3 takes about 175. The asymmetry in most published designs — several hundred trials on the effect of interest and a hundred on the awareness check — is the single commonest flaw in this literature, and it is a design choice rather than an inherent limitation.',
      }),
      match('Match each design to the confound it is intended to remove.', [
        ['No-report paradigm using optokinetic nystagmus', 'Decision and response processes in the seen–unseen contrast'],
        ['Forced-choice awareness check', 'Criterion dependence of a subjective report'],
        ['Equivalence test against a smallest sensitivity of interest', 'Treating a non-significant check as evidence of absence'],
        ['Awareness check interleaved with the main task', 'Threshold drift across the session'],
        ['Matched physical stimulation on seen and unseen trials', 'Differences in the input rather than in awareness'],
        ['Perturbational complexity rather than spectral power', 'High synchrony being mistaken for high consciousness'],
      ], 'Each row is a confound that a published literature actually suffered from, and together they amount to the methodological content of the area. The first is the most consequential, because removing the report removed much of the frontal activity previously attributed to consciousness while leaving posterior activity largely intact, which is a genuine empirical narrowing of the candidate correlates rather than a technical refinement. The fourth is the most often neglected: a threshold measured in a separate block at the start of a session overestimates how invisible a stimulus was later, because adaptation, practice and attentional state all shift it. The last row is the one that rules out a whole class of theories, since slow-wave sleep and deep anaesthesia both have more synchronous activity than waking and both are unconscious.'),
    ],
  },
  {
    id: 'cogn-u8-8-2',
    title: 'Twice the Dose for Ninety-Five Per Cent',
    intro: 'A steep dose–response is why anaesthetic transitions are abrupt rather than graded.',
    rounds: [
      dial({
        prompt: r`With a Hill exponent of 4, slide the fractional effect until the concentration required reaches **2.088** times the half-maximal value.`,
        label: 'fractional effect', range: [0.5, 0.99], step: 0.001, start: 0.6,
        value: hillMultiple, target: 2.0877976, tol: 0.02,
        readout: (x) => `${(x * 100).toFixed(1)} % effect needs ${hillMultiple(x).toFixed(3)} times the half-maximal concentration`,
        reveal: (x) => `You chose ${(x * 100).toFixed(1)} %. The answer is 95.0 % — reached at only twice the half-maximal dose.`,
        why: 'A Hill function with exponent n needs a concentration ratio of (E/(1−E))^(1/n) to reach a fractional effect E, so the steepness of the curve is set entirely by n. At n = 4 the whole range from 5 % to 95 % effect is spanned by a concentration ratio of 2.088/0.479 = 4.36, which is to say a factor of about four in dose takes a patient from barely affected to almost fully affected. At n = 1 the same range would need a factor of 361. The steepness is what makes anaesthetic transitions abrupt, and it is the pharmacological parallel of the all-or-none ignition that masking experiments show behaviourally, which is one of the reasons the two literatures speak to each other. It also explains the clinical requirement for titration: the margin between a dose that leaves a patient aware and one that is well past adequate is narrow in concentration terms even though it is wide in effect terms.',
      }),
      sort('Sort these states by whether reportable experience is typically present or absent.', ['Experience typically reported', 'Experience typically absent'], [
        ['Quiet waking with eyes closed', 0],
        ['REM sleep', 0],
        ['Dominance of one percept in binocular rivalry', 0],
        ['Early-night slow-wave sleep', 1],
        ['Propofol anaesthesia at surgical depth', 1],
        ['A generalised tonic–clonic seizure', 1],
      ], 'The sorting makes the central point of the unit concrete, because the three states in the second list all have more synchronous and often higher-amplitude cortical activity than the three in the first. That rules out any account in which consciousness tracks the amount or the coordination of activity, and it points instead to differentiation: the perturbational response in waking and in REM is complex and propagates, and in slow-wave sleep, deep anaesthesia and seizure it is stereotyped and local. Two entries carry caveats worth stating. Serial awakening studies find experience reported from non-REM sleep far more often than the textbook account allows, so the fourth entry is a tendency rather than a rule and the better predictor is a local decrease in low-frequency power in posterior cortex. And a report is a memory of an experience, so every entry in this list is strictly a statement about reportability.'),
    ],
  },
];
