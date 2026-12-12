import type { CourseSpec } from '../build';

/**
 * Cognitive Neuroscience: the neural bases of perception, attention,
 * memory, language, executive function, emotion, social cognition and
 * consciousness, with the methods that are used to study them.
 *
 * Eight units follow the catalog's own list, with two topics each.
 *
 * Three open sources, cited by numbered section or by chapter and named
 * section: O'Reilly, Munakata, Frank, Hazy and contributors,
 * “Computational Cognitive Neuroscience” (5th edition, CC BY 4.0);
 * Hove and Martinez, “Biological Psychology” on LibreTexts
 * (CC BY-NC-SA 4.0); and OpenStax “Psychology 2e” (CC BY-NC-SA 4.0).
 * The most restrictive declaration, CC BY-NC-SA 4.0, governs the
 * combination. Wording, examples and questions are original. Every
 * numeric answer is recomputed independently by
 * docs/verification/cognitive_neuroscience_check.py.
 * Verification: docs/verification/cognitive-neuroscience.md.
 */
const T = (unit: string, titles: string[], minutes = 65) => titles.map((t, i) => ({ t: `${unit}.${i + 1}|${t}`, minutes }));

export const cognitiveNeuroscience: CourseSpec = {
  subject: {
    id: 'cogn',
    name: 'Cognitive Neuroscience',
    shortName: 'Cognitive Neuro',
    description: 'Cognitive neuroscience taken as a measurement problem rather than a gallery of coloured brains: methods whose resolutions differ by three orders of magnitude in time and two in space, so that a 50 000-voxel whole-brain map carries a Bonferroni threshold of 10⁻⁶ and an uncorrected one produces activation in a dead fish; a perception built from receptors whose densities and tuning widths are measurable, and a ventral stream whose invariance is a specific computational claim that can be tested; an attention measurable in the tens of milliseconds a spatial cue buys and in the search slope that distinguishes a serial from a parallel process; a memory whose sensitivity separates from its criterion, so that a hit rate alone cannot say how much was remembered; a language in which word frequency follows Zipf’s law over five orders of magnitude and a reading model’s errors can be compared with a patient’s; an executive function in which the gating of working memory is a dopaminergic mechanism and a decision is a drift-diffusion process whose speed and accuracy trade off along a measurable curve; an emotion and a social cognition with effect sizes that replicate and effect sizes that do not; and a consciousness approached through the one thing that can actually be measured, which is the difference between a stimulus that is reported and a matched one that is not.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Compare what lesions, electrophysiology, EEG, MEG, fMRI and stimulation each measure, and at what temporal and spatial resolution.',
      'Account for the haemodynamic response, design efficiency and the multiple-comparisons problem in a whole-brain analysis.',
      'Relate receptor sampling, cortical magnification and orientation tuning to what early visual cortex computes.',
      'Account for invariant object recognition in the ventral stream as a computational claim with testable consequences.',
      'Quantify spatial attention from cueing effects, and distinguish serial from parallel search by its set-size slope.',
      'Separate memory sensitivity from decision criterion using signal detection theory, and account for pattern separation in the hippocampus.',
      'Relate word frequency, spelling-to-sound regularity and co-occurrence semantics to reading performance and to acquired dyslexia.',
      'Account for working memory as gated active maintenance, and for choice as a drift-diffusion process with a speed–accuracy trade-off.',
      'Evaluate claims about emotion and social cognition against their effect sizes and their replication record.',
      'State what is and is not measured by the standard experimental approaches to consciousness.',
    ],
    scope: 'Eight units for a graduate cognitive neuroscience course, following the catalog’s units, with two topics each. Every topic carries numbers: the resolutions and sampling rates of the methods, a haemodynamic peak and a design efficiency, a corrected significance threshold, cone densities and cortical magnification factors, an orientation tuning width, a cueing effect in milliseconds and a search slope in milliseconds per item, a d′ and a criterion, a sparseness and a pattern-separation ratio, a Zipf exponent and a frequency effect in milliseconds, an n-back load effect, a drift rate and a boundary separation, a discounting constant, and effect sizes for the social findings. Where a number is a convention or a contested estimate rather than a measurement — the canonical haemodynamic response, the “seven plus or minus two” capacity, the localisation of a cognitive function to a region, the reported effect sizes of priming and ego depletion — the course says so and shows what the better estimate is. This is an educational course about mechanism and measurement; the clinical material is taught as mechanism with numbers and is not advice for any individual.',
    priorKnowledge: 'Introductory neuroscience, statistics to the level of regression and hypothesis testing, and enough linear algebra to read a linear model.',
    targetProficiency: 'A one-semester graduate cognitive neuroscience course, quantitative and method-critical throughout.',
    weeklyHours: 9,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-neuro', courseId: 'cognitive-neuroscience', levels: ['advanced-undergraduate', 'graduate'] },
    references: [
      { id: 'cogn-ref-ccn', title: 'Computational Cognitive Neuroscience, 5th Edition', author: 'Randall C. O’Reilly, Yuko Munakata, Michael J. Frank, Thomas E. Hazy and contributors (Creative Commons Attribution 4.0)', url: 'https://book.compcogneuro.org/', note: 'Cited by chapter number and named section, because the book numbers its chapters but not its sections. Chapter and section titles were read verbatim from the book’s own source files on 2026-12-12. The repository states “Licensed under CC-BY-4.0” and, in the same passage, “All rights reserved”; the explicit licence grant is the one followed and the conflict is recorded in the verification report.' },
      { id: 'cogn-ref-bp', title: 'Biological Psychology (Hove and Martinez)', author: 'Michael Hove and Steven A. Martinez, on LibreTexts (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://socialsci.libretexts.org/Bookshelves/Psychology/Biological_Psychology/Biological_Psychology_(Hove_and_Martinez)', note: 'Cited by numbered section. Section titles were read verbatim from the book’s chapter pages on 2026-12-12.' },
      { id: 'cogn-ref-psy', title: 'Psychology 2e', author: 'Rose M. Spielman (content lead), William J. Jenkins and Marilyn D. Lovett, OpenStax (Creative Commons Attribution-NonCommercial-ShareAlike 4.0)', url: 'https://openstax.org/books/psychology-2e/pages/preface', note: 'Cited by numbered section. Section titles were read verbatim from each chapter’s own outline page on 2026-12-12.' },
    ],
  },
  courseId: 'cogn-c',
  courseTitle: 'Cognitive Neuroscience',
  courseSummary: 'Eight units from what a voxel actually measures to what an experiment on consciousness can actually show, with every number recomputed.',
  units: [
    {
      id: 'cogn-u1', code: '1', title: 'Methods: fMRI, EEG, MEG, Lesions',
      summary: 'What each instrument measures, how fast, how finely, and what it cannot say.',
      rationale: 'Every claim in the rest of the course is a claim about a measurement, and the measurement’s resolution and its statistics decide what the claim can mean.',
      objectives: ['Compare lesions, electrophysiology and stimulation as routes to causal inference about function.', 'Account for the haemodynamic response, design efficiency and the multiple-comparisons problem.'],
      terms: ['double dissociation', 'temporal resolution', 'haemodynamic response function', 'design efficiency', 'family-wise error rate'],
      topics: T('1', ['Lesions, Stimulation and Causal Inference about the Brain', 'What EEG, MEG and fMRI Actually Measure']),
    },
    {
      id: 'cogn-u2', code: '2', title: 'Perception', prereqs: ['cogn-u1'],
      summary: 'From photoreceptor sampling to a representation that survives a change of view.',
      rationale: 'Vision is the one cognitive system whose first several stages are known in enough quantitative detail to check a model against them.',
      objectives: ['Relate receptor sampling, cortical magnification and orientation tuning to what V1 computes.', 'Account for invariant object recognition in the ventral stream as a testable computational claim.'],
      terms: ['cortical magnification', 'orientation tuning', 'receptive field', 'invariant recognition', 'ventral stream'],
      topics: T('2', ['Receptor Sampling, Cortical Magnification and Oriented Edges', 'Invariant Object Recognition and the Ventral Stream']),
    },
    {
      id: 'cogn-u3', code: '3', title: 'Attention', prereqs: ['cogn-u2'],
      summary: 'Selection measured in milliseconds, and what neglect shows about its machinery.',
      rationale: 'Attention is where cognitive psychology’s reaction-time measures and the lesion literature meet most directly, and both produce numbers.',
      objectives: ['Quantify spatial attention from cueing effects and account for hemispatial neglect.', 'Distinguish serial from parallel search by its set-size slope, and quantify the cost of divided attention.'],
      terms: ['spatial cueing', 'hemispatial neglect', 'set-size slope', 'attentional blink', 'dual-task cost'],
      topics: T('3', ['Spatial Attention, Neglect and the Dorsal Stream', 'Selection, Search and the Cost of Dividing Attention']),
    },
    {
      id: 'cogn-u4', code: '4', title: 'Memory', prereqs: ['cogn-u1'],
      summary: 'Sensitivity and criterion, pattern separation, and why forgetting is a power law.',
      rationale: 'Memory is the clearest case in the course where separating a measurement from a decision rule changes the conclusion.',
      objectives: ['Separate memory sensitivity from decision criterion with signal detection theory.', 'Account for pattern separation and completion in the hippocampus and for complementary learning systems.'],
      terms: ['signal detection theory', 'sensitivity', 'response criterion', 'pattern separation', 'complementary learning systems'],
      topics: T('4', ['Episodic Memory, the Hippocampus and Pattern Separation', 'Sensitivity, Criterion and the Shape of Forgetting']),
    },
    {
      id: 'cogn-u5', code: '5', title: 'Language', prereqs: ['cogn-u2'],
      summary: 'Words, their statistics, and what a model of reading gets wrong in the same way patients do.',
      rationale: 'Reading is the one language process with a quantitative model whose lesioned behaviour can be compared with an acquired disorder.',
      objectives: ['Relate word frequency, regularity and co-occurrence statistics to reading and naming performance.', 'Account for the mapping from a sentence to a meaning, and for what current models still cannot do.'],
      terms: ['Zipf’s law', 'frequency effect', 'regularity effect', 'distributional semantics', 'sentence gestalt'],
      topics: T('5', ['Words: Frequency, Regularity and Distributional Semantics', 'Sentences: Syntax, Semantics and What Models Still Miss']),
    },
    {
      id: 'cogn-u6', code: '6', title: 'Executive Function and Decision Making', prereqs: ['cogn-u4'],
      summary: 'Holding something in mind, deciding when to update it, and deciding what to do.',
      rationale: 'Working memory gating and evidence accumulation are the two executive mechanisms with explicit models and measurable parameters.',
      objectives: ['Account for working memory as gated active maintenance in prefrontal cortex and basal ganglia.', 'Model choice as evidence accumulation with a speed–accuracy trade-off, and quantify temporal discounting.'],
      terms: ['active maintenance', 'gating', 'drift-diffusion model', 'speed–accuracy trade-off', 'temporal discounting'],
      topics: T('6', ['Working Memory as Gated Active Maintenance', 'Evidence Accumulation, Value and Choice']),
    },
    {
      id: 'cogn-u7', code: '7', title: 'Emotion and Social Cognition', prereqs: ['cogn-u1'],
      summary: 'Two fields with real effects, and a replication record worth knowing.',
      rationale: 'These are the areas where effect size and replicability do most of the work of telling a finding from a story, so the course treats them that way.',
      objectives: ['Account for emotion as appraisal plus arousal, and for the brain structures implicated in it.', 'Evaluate the classic social-cognition findings against their effect sizes and their replication record.'],
      terms: ['appraisal', 'arousal', 'amygdala', 'effect size', 'replication'],
      topics: T('7', ['Emotion: Appraisal, Arousal and the Affective Brain', 'Social Cognition: Effect Sizes and What Replicated']),
    },
    {
      id: 'cogn-u8', code: '8', title: 'Consciousness', prereqs: ['cogn-u3', 'cogn-u7'],
      summary: 'The one contrast that can be measured, and what it does and does not settle.',
      rationale: 'A course that ends here should be clear about which questions its methods can reach, and this unit is where that is stated explicitly.',
      objectives: ['State what the report-versus-no-report contrast measures and what confounds it.', 'Account for sleep, anaesthesia and bistable perception as natural experiments on awareness.'],
      terms: ['neural correlate of consciousness', 'no-report paradigm', 'perceptual bistability', 'sleep architecture', 'anaesthetic depth'],
      topics: T('8', ['What an Experiment on Consciousness Can Measure', 'Sleep, Anaesthesia and Bistability as Natural Experiments']),
    },
  ],
};
