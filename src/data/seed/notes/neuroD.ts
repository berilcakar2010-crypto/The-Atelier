import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Neuroscience Units 7 and 8: brain and behaviour; cognitive neuroscience. */
export const neuroD: NoteSpec[] = [
  /* ---------------- Unit 7: Brain and Behaviour ---------------- */
  {
    id: 'neuro-u7-7-1',
    title: 'Neuroendocrine Control',
    core: r`The **hypothalamus** keeps the body’s internal state within limits (**homeostasis**) using three outputs: hormones, the autonomic nervous system and behaviour (drives such as hunger and thirst).

**Posterior pituitary.** Large neurons in the **paraventricular** and **supraoptic** nuclei send axons down the pituitary stalk and release **vasopressin** (antidiuretic hormone: water retention) and **oxytocin** (milk ejection, uterine contraction, social bonding) straight into the blood.

**Anterior pituitary.** Small hypothalamic neurons release **releasing and inhibiting hormones** into a local portal blood system that carries them to the anterior pituitary:
- CRH → ACTH → cortisol (the **HPA axis**, the stress response).
- TRH → TSH → thyroid hormones.
- GnRH (released in pulses) → LH and FSH → sex hormones.
- GHRH and somatostatin → growth hormone.
- Dopamine inhibits prolactin.
Each axis is held steady by **negative feedback**: for example, cortisol inhibits CRH and ACTH release.

**Sensing the body.** Some hypothalamic regions sit where the blood–brain barrier is weak, so they sample the blood directly: osmoreceptors detect a rise in blood osmolality of a percent or two and trigger thirst and vasopressin. Temperature-sensitive neurons in the preoptic area drive heat loss or heat production. In the **arcuate nucleus**, **leptin** from fat excites appetite-suppressing POMC neurons and inhibits appetite-promoting AgRP/NPY neurons.

**Hormones act back on the brain.** Steroid receptors in many regions let hormones shape behaviour, mood and plasticity. Chronic stress with high cortisol affects the hippocampus and prefrontal cortex.`,
    terms: [
      ['HPA axis', 'Hypothalamus–pituitary–adrenal axis: CRH → ACTH → cortisol.'],
      ['Portal system', 'Blood vessels carrying hypothalamic hormones directly to the anterior pituitary.'],
      ['Negative feedback', 'A hormone’s output inhibiting its own release upstream.'],
      ['Leptin', 'A hormone from fat cells that signals energy stores to the hypothalamus.'],
    ],
    math: [[r`C(t)=C_0\left(\tfrac12\right)^{t/t_{1/2}}`, 'First-order hormone clearance.']],
    example: {
      title: 'Clearing a hormone',
      q: 'A hormone has a half-life of 70 min. What fraction remains after 140 min if secretion stops?',
      a: r`Two half-lives: $(1/2)^2=0.25$.`,
    },
    pitfall: ['The pituitary is the “master gland” that runs the hormone system on its own.', 'The pituitary follows orders from the hypothalamus and is restrained by feedback from its target glands.'],
    extension: ['Why pulses?', 'GnRH works only when released in pulses about every hour or two. Continuous exposure desensitises its receptors and shuts the reproductive axis down, a fact exploited clinically. Timing, not only amount, carries the signal.'],
    checks: [
      { p: 'Half-life 30 min. Fraction left after 90 min?', hint: 'Three half-lives.', num: 0.125, tol: 0, why: r`$(1/2)^3=0.125$.` },
      { p: 'Plasma osmolality 285 mOsm/kg rises 1%. By how many mOsm/kg?', hint: '1% of 285.', num: 2.85, tol: 0.01, why: '2.85 mOsm/kg.' },
    ],
    qs: [
      nq('application', 'GnRH pulses occur every 90 min. How many pulses per day?', 16, 0, r`$24\times60/90=16$.`, 'Pulsatile secretion'),
      nq('application', 'Half-life 70 min. Fraction remaining after 140 min?', 0.25, 0, r`$(1/2)^{2}=0.25$.`, 'Hormone clearance'),
      nq('application', 'Cortisol rises from 10 to 25 μg/dL under stress. Percentage increase?', 150, 0, r`$15/10=150\%$.`, 'Stress response'),
      mc('concept', 'Which hormones does the posterior pituitary release?', [
        ['Vasopressin and oxytocin, made by hypothalamic neurons', 'Correct.'],
        ['ACTH and TSH', 'Anterior pituitary.'],
        ['Cortisol', 'Adrenal cortex.'],
        ['Leptin', 'Fat cells.'],
      ], 'The posterior pituitary is neural tissue.', 'Pituitary'),
      mc('transfer', 'A person takes a steroid that acts like cortisol for months. What happens to their own ACTH?', [
        ['It falls, because of negative feedback', 'Correct; this is why such treatments are stopped gradually under medical supervision.'],
        ['It rises sharply', 'Feedback suppresses it.'],
        ['It is unaffected', 'Feedback acts on it.'],
        ['It turns into cortisol', 'No.'],
      ], 'Feedback suppresses the axis.', 'HPA axis'),
      mc('interpretation', 'Mice lacking leptin eat a great deal and become obese; giving leptin reverses this. Most obese humans have high leptin. What does this suggest?', [
        ['Most human obesity involves reduced sensitivity to leptin rather than lack of it', 'Correct.'],
        ['Leptin causes obesity', 'Leptin restrains eating.'],
        ['Mice and humans have no leptin system', 'Both do.'],
        ['Leptin treatment cures most human obesity', 'It does not in leptin-resistant people.'],
      ], 'Levels vs sensitivity.', 'Energy balance', 3),
    ],
  },
  {
    id: 'neuro-u7-7-2',
    title: 'Sleep and Rhythms',
    core: r`**Circadian clock.** The **suprachiasmatic nucleus (SCN)** of the hypothalamus is the master clock. Its cells run a molecular loop: CLOCK and BMAL1 switch on the **Per** and **Cry** genes; PER and CRY proteins build up, return to the nucleus and switch off CLOCK–BMAL1; as they degrade, the cycle restarts, taking about a day. In constant darkness humans **free-run** with a period a little over 24 h (about 24.2 h). Light reset the clock daily through **intrinsically photosensitive retinal ganglion cells** containing **melanopsin**, via the retinohypothalamic tract. The SCN drives the pineal gland’s night-time **melatonin**.

**Sleep stages** (EEG):
- **N1–N2**: light sleep; N2 has spindles and K-complexes.
- **N3**: deep, **slow-wave sleep** with large 0.5–4 Hz delta waves.
- **REM**: an awake-like, fast EEG, rapid eye movements, vivid dreams and **muscle atonia**.
A cycle lasts about 90 min; slow-wave sleep dominates early in the night and REM later.

**Regulation: the two-process model.**
- **Process S** (homeostatic): sleep pressure builds during wakefulness, partly through adenosine, and discharges during sleep.
- **Process C** (circadian): the SCN signal promotes wakefulness by day.
Sleep comes when S is high and C is low.

**Switching.** Arousal systems (noradrenaline, serotonin, histamine, acetylcholine, orexin) and the sleep-promoting **ventrolateral preoptic nucleus** inhibit each other, making a **flip-flop switch** with quick transitions. **Orexin (hypocretin)** stabilises the switch; its loss causes **narcolepsy**.

**Why sleep?** Proposals include memory consolidation, synaptic renormalisation and clearing metabolites. Sleep deprivation impairs attention and learning.`,
    terms: [
      ['Suprachiasmatic nucleus', 'The hypothalamic master circadian clock.'],
      ['Free-running period', 'The period of a clock without time cues.'],
      ['REM sleep', 'Sleep with rapid eye movements, an active EEG and muscle atonia.'],
      ['Process S', 'Homeostatic sleep pressure that builds during waking.'],
    ],
    math: [
      [r`S(t)=1-(1-S_0)e^{-t/\tau_r}`, 'Rise of sleep pressure during waking.'],
      [r`\text{drift per day}=T_{\text{free}}-24\ \text{h}`, 'Free-running drift.'],
    ],
    example: {
      title: 'Living in a cave',
      q: 'A person free-runs with a 24.2 h period. After 30 days without time cues, how far has their clock drifted from local time?',
      a: r`$0.2\times30=6$ h later.`,
    },
    pitfall: ['During REM sleep the brain is resting.', 'REM brain activity resembles waking; the body is paralysed by active inhibition of motor neurons.'],
    extension: ['Jet lag and shift work', 'The SCN shifts only about an hour per day, so after crossing many time zones it is out of step with local light for days. Different body clocks re-entrain at different speeds, which adds to the discomfort.'],
    checks: [
      { p: '8 h of sleep, 90 min cycles. Number of cycles?', hint: '480/90.', num: 5.33, tol: 0.01, why: r`$480/90=5.33$.` },
      { p: 'Free-running period 24.5 h. Drift after 10 days (h)?', hint: '0.5 × 10.', num: 5, tol: 0, why: '5 h.' },
    ],
    qs: [
      nq('application', 'Sleep pressure S starts at 0.2 and rises as 1 − (1 − S₀)e^{−t/18 h}. Value after 16 h awake?', 0.671, 0.003, r`$1-0.8e^{-16/18}=1-0.8\times0.411\approx0.671$.`, 'Two-process model'),
      nq('application', 'Free-running period 24.2 h. Drift after 30 days (h)?', 6, 0.01, r`$0.2\times30=6$ h.`, 'Circadian drift'),
      nq('application', 'If the clock shifts by 1 h per day, how many days to adjust to a 7 h time difference?', 7, 0, r`$7/1=7$ days.`, 'Jet lag'),
      mc('concept', 'Which cells tell the SCN about light?', [
        ['Melanopsin-containing retinal ganglion cells', 'Correct.'],
        ['Rods alone via the LGN', 'The SCN route is separate.'],
        ['Olfactory neurons', 'No.'],
        ['Pineal cells', 'They respond to the SCN.'],
      ], 'Intrinsically photosensitive RGCs.', 'Circadian entrainment'),
      mc('transfer', 'Caffeine blocks adenosine receptors. Under the two-process model, how does it promote wakefulness?', [
        ['It masks the signal of accumulated sleep pressure', 'Correct.'],
        ['It shifts the SCN by 12 h', 'No.'],
        ['It removes adenosine from the body', 'It blocks receptors only.'],
        ['It increases melatonin', 'Not the mechanism.'],
      ], 'Adenosine is part of Process S.', 'Sleep regulation'),
      mc('interpretation', 'Dogs with a mutated orexin receptor suddenly collapse into REM-like paralysis when excited. What does this suggest?', [
        ['Orexin stabilises wake states; without it, REM features intrude into waking', 'Correct: a model of narcolepsy with cataplexy.'],
        ['Orexin causes sleep', 'Its loss causes unstable waking.'],
        ['The dogs have heart disease', 'The episodes are neurological.'],
        ['REM sleep does not involve atonia', 'Atonia is exactly what intrudes.'],
      ], 'Orexin and the flip-flop switch.', 'Narcolepsy', 3),
    ],
  },
  {
    id: 'neuro-u7-7-3',
    title: 'Emotion',
    core: r`An **emotion** combines bodily changes (heart rate, hormones), behaviour (freezing, approach), and feeling. Classic debates asked which comes first: **James–Lange** held that feelings follow from bodily changes; **Cannon–Bard** that the brain produces both in parallel. Modern views blend them: bodily signals shape feelings, and the brain also appraises the situation.

**The hypothalamus and brainstem** organise the autonomic and behavioural parts. Stimulating parts of the hypothalamus in cats produces “sham rage” even when cortex is removed.

**The amygdala** is central to **fear** and to judging the significance of stimuli.
- In **fear conditioning**, a tone (CS) paired with a shock (US) comes to trigger freezing. The association forms in the **lateral nucleus**; the **central nucleus** sends output to the hypothalamus (autonomic, hormonal responses) and periaqueductal grey (freezing).
- Sensory information reaches the amygdala both by a fast thalamic route and by a slower cortical route.
- Patient S.M., with bilateral amygdala damage, does not show normal fear and has trouble recognising fear in faces.
- **Extinction** (the tone without shock) is new learning, involving ventromedial prefrontal cortex, rather than erasure; the fear can return.

**Reward.** Dopamine neurons in the **ventral tegmental area** project to the **nucleus accumbens** and prefrontal cortex. Schultz found that they signal a **reward prediction error**:
$$\delta=r-V,$$
firing more for unexpected reward, not at all changing for fully predicted reward, and dipping when expected reward fails to arrive. In the **Rescorla–Wagner** model, value is updated as $V\leftarrow V+\alpha\delta$.`,
    terms: [
      ['Amygdala', 'A temporal-lobe nucleus group central to fear learning and emotional significance.'],
      ['Fear conditioning', 'Learning that a neutral cue predicts an aversive event.'],
      ['Extinction', 'Reduction of a conditioned response through new learning when the cue no longer predicts the outcome.'],
      ['Reward prediction error', 'The difference between received and expected reward.'],
    ],
    math: [
      [r`\delta=r-V`, 'Prediction error.'],
      [r`V_{n+1}=V_n+\alpha(r-V_n)`, 'Rescorla–Wagner update.'],
    ],
    example: {
      title: 'Learning a reward',
      q: 'A cue starts with value 0. Each trial gives reward 1, and α = 0.2. What is V after three trials?',
      a: r`$V_n=1-(1-\alpha)^n$, so $V_3=1-0.8^3=0.488$. The prediction error on trial 4 is $1-0.488=0.512$.`,
    },
    pitfall: ['The amygdala is the brain’s “fear centre”, and fear lives only there.', 'The amygdala is one hub in wider circuits; it also processes positive value and salience, and conscious feelings of fear involve cortex.'],
    extension: ['Why extinction relapses', 'Extinguished fear can return with time (spontaneous recovery), in a new context (renewal) or after stress. Because extinction is a new, context-dependent memory competing with the old one, exposure therapies try to make it robust across contexts.'],
    checks: [
      { p: 'Expected value 0.5, reward 1. Prediction error?', hint: r`$r-V$.`, num: 0.5, tol: 0, why: '0.5.' },
      { p: 'V = 0.8, reward omitted (r = 0). Prediction error?', hint: r`$r-V$.`, num: -0.8, tol: 0, why: 'Negative: a dip in dopamine firing.' },
    ],
    qs: [
      nq('application', 'Rescorla–Wagner: V₀ = 0, α = 0.2, reward 1 each trial. V after 3 trials?', 0.488, 0.001, r`$1-0.8^3=0.488$.`, 'Rescorla–Wagner'),
      nq('application', 'V = 0.6, α = 0.5, reward 0. New V?', 0.3, 0, r`$0.6+0.5(0-0.6)=0.3$.`, 'Value update'),
      nq('application', 'A rat freezes 70% of the time to a tone after conditioning and 20% after extinction. By how many percentage points did freezing fall?', 50, 0, r`$70-20=50$.`, 'Extinction'),
      mc('concept', 'Which amygdala nucleus sends fear output to the hypothalamus and periaqueductal grey?', [
        ['Central nucleus', 'Correct.'],
        ['Lateral nucleus', 'It forms the association.'],
        ['Suprachiasmatic nucleus', 'Circadian clock.'],
        ['Red nucleus', 'Motor.'],
      ], 'Lateral = input/association; central = output.', 'Fear circuit'),
      mc('transfer', 'A monkey’s dopamine neurons fire to a juice reward on day 1, but after learning they fire to the light that predicts juice and not to the juice. Then juice is withheld after the light. What happens?', [
        ['Firing dips below baseline when the juice should have arrived', 'Correct: a negative prediction error.'],
        ['Firing rises at the expected time', 'That would be a positive error.'],
        ['No change at all', 'Omission is signalled.'],
        ['They fire only to the juice again', 'Not without relearning.'],
      ], 'Dopamine tracks prediction errors.', 'Reward prediction error'),
      mc('interpretation', 'After extinction, a rat’s fear to a tone returns when it is tested in the original conditioning box but not in the extinction box. What does this show?', [
        ['Extinction is context-dependent new learning; the original memory persists', 'Correct: renewal.'],
        ['Extinction erased the memory', 'Then fear could not return.'],
        ['The rat forgot the extinction box', 'It still shows low fear there.'],
        ['The amygdala is not involved', 'Not shown by this.'],
      ], 'Renewal shows that extinction suppresses rather than erases.', 'Extinction', 3),
    ],
  },
  {
    id: 'neuro-u7-7-4',
    title: 'Memory Systems',
    core: r`**Patient H.M.** In 1953 surgeons removed much of both **medial temporal lobes** (including most of the hippocampus) to treat his epilepsy. Brenda Milner found that:
- He could no longer form new long-term memories of facts and events (**anterograde amnesia**).
- He kept older memories, with some loss for the years just before surgery (graded **retrograde amnesia**).
- His short-term **working memory** was normal.
- He improved at **mirror drawing** over days without remembering having practised.
Memory is therefore not one thing.

**The systems.**
- **Declarative (explicit)**: facts (**semantic**) and personal events (**episodic**); depends on the **hippocampus and medial temporal lobe** to form and initially store.
- **Nondeclarative (implicit)**: **procedural skills and habits** (striatum, cerebellum), **priming** (neocortex), **classical conditioning** (cerebellum for motor responses, amygdala for emotional ones).
- **Working memory**: holding and manipulating information for seconds; supported by persistent activity in **prefrontal** and parietal cortex. Capacity is limited, often estimated at about four chunks.

**Consolidation.** New memories are fragile. **Synaptic consolidation** (hours) needs protein synthesis; **systems consolidation** (weeks to years) gradually makes memories less dependent on the hippocampus. During sleep, hippocampal cells **replay** recent sequences, which may support this transfer.

**Space.** Hippocampal **place cells** fire in specific locations (O’Keefe); entorhinal **grid cells** fire on a triangular lattice that tiles space (the Mosers), forming a coordinate system for episodic and spatial memory.

**Forgetting.** Ebbinghaus measured how retention falls with time; an exponential model $R=e^{-t/S}$ captures it roughly, with stability $S$ increasing after each spaced review.`,
    terms: [
      ['Declarative memory', 'Memory for facts and events that can be consciously recalled.'],
      ['Anterograde amnesia', 'Inability to form new memories after an injury.'],
      ['Systems consolidation', 'The gradual reorganisation that makes memories less hippocampus-dependent.'],
      ['Place cell', 'A hippocampal neuron that fires when an animal is in a particular location.'],
    ],
    math: [[r`R(t)=e^{-t/S}`, 'A simple forgetting curve with stability S.']],
    example: {
      title: 'Spaced review',
      q: 'With stability S = 2 days, what fraction is retained after 1 day? If review raises S to 6 days, what is retained 1 day after review?',
      a: r`$e^{-0.5}\approx0.61$; after review $e^{-1/6}\approx0.85$. Spaced reviews slow forgetting.`,
    },
    pitfall: ['Memories are stored in the hippocampus permanently, like files.', 'The hippocampus is crucial for forming and initially binding declarative memories; long-term storage is distributed across cortex, and recalled memories are reconstructed and can change.'],
    extension: ['Engrams', 'In mice, neurons active during learning can be tagged genetically. Reactivating them with light can bring back the learned behaviour, and silencing them can block recall. These “engram” experiments link memories to specific cell ensembles.'],
    checks: [
      { p: 'S = 2 days. Retention after 1 day?', hint: r`$e^{-0.5}$.`, num: 0.607, tol: 0.003, why: '0.607.' },
      { p: 'S = 6 days. Retention after 1 day?', hint: r`$e^{-1/6}$.`, num: 0.846, tol: 0.003, why: '0.846.' },
    ],
    qs: [
      nq('application', 'Forgetting curve R = e^{−t/S}, S = 4 days. Retention after 4 days?', 0.368, 0.003, r`$e^{-1}\approx0.368$.`, 'Forgetting'),
      nq('application', 'Grid-cell modules grow in spacing by about 1.42 each step. If the smallest spacing is 0.40 m, what is the next (m)?', 0.568, 0.005, r`$0.40\times1.42=0.568$ m.`, 'Grid cells'),
      nq('application', 'A rat explores a 1 m track; a place cell fires over a 0.25 m field. What fraction of the track is that?', 0.25, 0, r`$0.25/1=0.25$.`, 'Place cells'),
      mc('concept', 'Which ability did H.M. keep after surgery?', [
        ['Learning a new motor skill such as mirror drawing', 'Correct.'],
        ['Forming new memories of daily events', 'Lost.'],
        ['Recognising people he met after surgery', 'Lost.'],
        ['Learning new vocabulary easily', 'Severely impaired.'],
      ], 'Procedural learning spared.', 'Amnesia'),
      mc('transfer', 'A patient with hippocampal damage gets faster at a puzzle each day but denies having seen it before. Which systems are involved?', [
        ['Intact procedural memory; impaired declarative memory', 'Correct.'],
        ['Impaired procedural; intact declarative', 'Reversed.'],
        ['Both intact', 'They cannot recall the sessions.'],
        ['Only working memory', 'Learning spans days.'],
      ], 'Skills and recollection dissociate.', 'Memory systems'),
      mc('interpretation', 'Damage to the hippocampus spares memories from decades ago but impairs those from the last few years. What does this graded pattern suggest?', [
        ['Memories become less hippocampus-dependent as they consolidate', 'Correct: systems consolidation.'],
        ['Old memories were never stored', 'They are spared.'],
        ['Recent memories are stored in the cerebellum', 'Not supported.'],
        ['The patient is pretending', 'The pattern is reliable across patients.'],
      ], 'Temporally graded retrograde amnesia.', 'Consolidation', 3),
    ],
  },

  /* ---------------- Unit 8: Cognitive Neuroscience ---------------- */
  {
    id: 'neuro-u8-8-1',
    title: 'Attention',
    core: r`The brain receives far more information than it can process in depth. **Selective attention** prioritises some of it.

**Behaviour.** In **Posner cueing**, a cue that correctly predicts a target’s location speeds responses (a **benefit**) and a misleading cue slows them (a **cost**), even without eye movements (**covert** attention). Attention can be drawn **exogenously** (by a sudden flash) or directed **endogenously** (by goals). Without attention, people can miss large changes (**change blindness**) or unexpected objects (**inattentional blindness**).

**Effects on neurons.** When a monkey attends to a stimulus inside a neuron’s receptive field, firing in visual areas such as V4 typically increases by tens of percent, as if contrast had increased (**gain**), and trial-to-trial noise correlations decrease. When two stimuli share a receptive field, the response is pulled toward the attended one: **biased competition** (Desimone and Duncan).

**Sources of control.** A **dorsal frontoparietal network**, including the **frontal eye fields (FEF)** and **lateral intraparietal area (LIP)**, sends top-down signals. Weak electrical stimulation of FEF, too small to move the eyes, enhances responses in V4 and improves detection at the matching location, showing that the network is causal. A more ventral, right-lateralised network reorients attention to unexpected events.

**Neglect.** Damage to the right parietal lobe often causes **hemispatial neglect**: patients ignore the left side of space, eat from only one side of the plate and copy only half of a drawing, even though they can see. This shows that attention, not sensation, is lost.

**Measuring sensitivity.** Signal detection theory separates sensitivity $d'=z(H)-z(FA)$ from response bias, which matters when asking whether attention changes perception or only decisions.`,
    terms: [
      ['Covert attention', 'Attending to a location without moving the eyes.'],
      ['Biased competition', 'The idea that stimuli compete for representation and attention biases the competition.'],
      ['Hemispatial neglect', 'Failure to attend to one side of space after brain damage, usually the left after right parietal damage.'],
      [r`$d'$`, 'Sensitivity in signal detection theory.'],
    ],
    math: [[r`d'=z(H)-z(FA)`, 'Sensitivity from hit and false-alarm rates.']],
    example: {
      title: 'Cueing costs and benefits',
      q: 'Neutral cues give 270 ms responses, valid cues 250 ms and invalid cues 300 ms. Find the benefit and cost.',
      a: r`Benefit $=270-250=20$ ms; cost $=300-270=30$ ms. The validity effect is 50 ms.`,
    },
    pitfall: ['Attention is a single spotlight in one place.', 'Attention can be directed to locations, features (all red things) and objects, and it acts at many levels of processing.'],
    extension: ['Attention and awareness', 'Attention and consciousness are related but separable: we can be influenced by unattended stimuli, and attention can be drawn to stimuli we never become aware of. This matters for theories of consciousness (8.4).'],
    checks: [
      { p: 'A V4 neuron fires 40 spikes/s; attention multiplies by 1.25. New rate?', hint: 'Multiply.', num: 50, tol: 0, why: '50 spikes/s.' },
      { p: 'Valid RT 250 ms, invalid 290 ms. Validity effect (ms)?', hint: 'Subtract.', num: 40, tol: 0, why: '40 ms.' },
    ],
    qs: [
      nq('application', 'Hit rate 0.84 and false-alarm rate 0.16. Compute d′.', 1.99, 0.02, r`$z(0.84)\approx0.994$; $d'=0.994-(-0.994)\approx1.99$.`, 'Signal detection'),
      nq('application', 'Hit rate 0.90, false-alarm rate 0.30. d′?', 1.81, 0.02, r`$1.282-(-0.524)\approx1.81$.`, 'Signal detection'),
      nq('application', 'Neutral 270 ms, valid 250 ms, invalid 300 ms. Total validity effect (invalid − valid, ms)?', 50, 0, r`$300-250=50$ ms.`, 'Posner cueing'),
      mc('concept', 'What happens to a V4 neuron’s response when attention is directed into its receptive field?', [
        ['It typically increases, like a boost in effective contrast', 'Correct.'],
        ['It always stops firing', 'No.'],
        ['Its preferred orientation reverses', 'Tuning is largely preserved.'],
        ['Nothing; attention acts only on the eyes', 'Covert attention changes neural responses.'],
      ], 'Attentional gain.', 'Neural effects of attention'),
      mc('transfer', 'A patient with a right parietal stroke shaves only the right side of his face. What best explains this?', [
        ['Left hemispatial neglect', 'Correct.'],
        ['Blindness in the left eye', 'Neglect is not a sensory loss.'],
        ['Paralysis of the right hand', 'He uses it.'],
        ['Loss of smell', 'Unrelated.'],
      ], 'Right parietal damage → neglect of the left.', 'Neglect'),
      mc('interpretation', 'Subthreshold FEF stimulation improves detection at one location in a monkey, without eye movements. What does this show?', [
        ['FEF activity causally directs covert attention', 'Correct.'],
        ['FEF only moves the eyes', 'No eye movements occurred.'],
        ['Detection is unrelated to attention', 'Detection improved.'],
        ['FEF stimulation causes blindness', 'The opposite.'],
      ], 'Intervention shows causality.', 'Attentional control', 3),
    ],
  },
  {
    id: 'neuro-u8-8-2',
    title: 'Language',
    core: r`**Classic aphasias.**
- **Broca’s aphasia** (left inferior frontal gyrus and surroundings): halting, effortful, telegraphic speech; comprehension of simple sentences relatively spared; trouble with complex grammar.
- **Wernicke’s aphasia** (left posterior superior temporal gyrus): fluent but meaningless speech with wrong or invented words; poor comprehension; often little awareness of the problem.
- **Conduction aphasia**: fluent speech and good comprehension, but poor **repetition**; classically attributed to damage around the **arcuate fasciculus** that links the two regions.

**Lateralisation.** About 95% of right-handers and about 70% of left-handers have language mainly in the **left** hemisphere, established by the **Wada test** (anaesthetising one hemisphere) and later by imaging. The right hemisphere contributes **prosody** (emotional tone), metaphor and discourse.

**Split-brain studies** (Sperry, Gazzaniga): after cutting the corpus callosum to treat epilepsy, a word shown only to the right hemisphere (left visual field) could not be named aloud, though the left hand could pick the matching object.

**Sign language.** Deaf signers with left-hemisphere damage develop aphasias in sign, with Broca-like and Wernicke-like patterns, while visuospatial skills can be spared. So the left-hemisphere system serves language itself, not hearing or speech movements.

**Modern view.** Language uses distributed networks. A widely used **dual-stream model** proposes a **ventral stream** (temporal lobe) mapping sound to meaning and a **dorsal stream** (temporal–parietal–frontal) mapping sound to articulation. Lesion–symptom mapping shows that the classic regions are important but that symptoms depend on networks and white matter.`,
    terms: [
      ['Aphasia', 'Loss or impairment of language after brain damage.'],
      ['Broca’s area', 'Left inferior frontal gyrus (areas 44–45), associated with speech production and grammar.'],
      ['Wernicke’s area', 'Left posterior superior temporal gyrus, associated with comprehension.'],
      ['Wada test', 'Injecting an anaesthetic into one carotid artery to test which hemisphere supports language.'],
    ],
    math: [[r`LI=\frac{L-R}{L+R}`, 'Laterality index from left and right activation.']],
    example: {
      title: 'Who is left-dominant?',
      q: 'In 1000 people, 900 are right-handed and 100 left-handed. With 95% and 70% left-dominance, how many are left-dominant overall?',
      a: r`$0.95\times900+0.70\times100=855+70=925$, so 92.5%.`,
    },
    pitfall: ['Left-handers have language in the right hemisphere.', 'Most left-handers (about 70%) are still left-dominant; the rest have right or bilateral representation.'],
    extension: ['Why repetition?', 'Repetition requires mapping heard sounds onto articulation without necessarily accessing meaning. The dorsal stream does this mapping, which is why conduction aphasia, involving that route, impairs repetition while leaving comprehension and spontaneous speech relatively intact.'],
    checks: [
      { p: 'Left activation 120 voxels, right 40. Laterality index?', hint: r`$(L-R)/(L+R)$.`, num: 0.5, tol: 0, why: '0.5.' },
      { p: 'Left 50, right 50. LI?', hint: 'Balanced.', num: 0, tol: 0, why: '0.' },
    ],
    qs: [
      nq('application', '900 right-handers (95% left-dominant) and 100 left-handers (70%). Percentage left-dominant overall?', 92.5, 0.1, r`$925/1000=92.5\%$.`, 'Lateralisation'),
      nq('application', 'Left 90, right 30 active voxels. LI?', 0.5, 0, r`$60/120=0.5$.`, 'Laterality index'),
      nq('application', 'A patient repeats 6 of 20 sentences correctly. Percentage correct?', 30, 0, r`$6/20=30\%$.`, 'Aphasia testing'),
      mc('concept', 'Which aphasia has fluent, meaningless speech and poor comprehension?', [
        ['Wernicke’s aphasia', 'Correct.'],
        ['Broca’s aphasia', 'Non-fluent.'],
        ['Conduction aphasia', 'Comprehension is good.'],
        ['None; such speech means deafness', 'Hearing can be normal.'],
      ], 'Posterior damage → fluent aphasia.', 'Aphasia types'),
      mc('transfer', 'A split-brain patient sees the word “key” in the left visual field only. What can they do?', [
        ['Pick out a key with the left hand but not say the word', 'Correct.'],
        ['Say “key” but not pick it out', 'The word reached the right hemisphere.'],
        ['Neither', 'The right hemisphere can guide the left hand.'],
        ['Both easily', 'Without the callosum, the left hemisphere does not know.'],
      ], 'Left visual field → right hemisphere → left hand.', 'Split brain'),
      mc('interpretation', 'Deaf signers with left-hemisphere strokes develop sign-language aphasia, while right-hemisphere strokes impair spatial skills but not signing grammar. What does this show?', [
        ['Left-hemisphere language areas serve language in any modality', 'Correct.'],
        ['Sign language is a visuospatial skill only', 'Its grammar uses language areas.'],
        ['Language is right-lateralised in the deaf', 'The opposite.'],
        ['Strokes do not affect sign language', 'They do.'],
      ], 'Language, not speech, is lateralised.', 'Sign language', 3),
    ],
  },
  {
    id: 'neuro-u8-8-3',
    title: 'Decision Making',
    core: r`**Perceptual decisions.** Monkeys watch a patch of **randomly moving dots** in which a fraction (the **coherence**) move together, and report the direction with an eye movement.
- Neurons in **MT** respond to motion direction; their firing gives momentary **evidence**. Microstimulating MT biases choices toward the stimulated neurons’ preferred direction (Newsome and colleagues).
- Neurons in **LIP**, linked to the eye movement, **ramp up** over time, faster for stronger motion, and the choice is made when activity reaches a fixed level (Shadlen and colleagues).

**The drift–diffusion model** describes this. Evidence $x$ starts at 0 and drifts at rate $v$ (set by signal strength) with noise of size $s$; a decision is made when it hits $+a$ or $-a$. For this symmetric case:
$$P(\text{correct})=\frac{1}{1+e^{-2va/s^2}},\qquad \bar t_{\text{decision}}=\frac{a}{v}\tanh\!\left(\frac{va}{s^2}\right).$$
Raising the bound $a$ makes choices slower but more accurate: the **speed–accuracy trade-off**. The model fits both choices and reaction-time distributions.

**Value-based decisions.** Choosing between goods (juices, gambles) engages **orbitofrontal** and **ventromedial prefrontal** cortex, where neurons encode subjective value on a common scale. People weigh losses more than equal gains (**loss aversion**) and discount delayed rewards. Dopamine prediction errors (7.3) update these values.

**Normative benchmarks.** Expected value, $EV=\sum_ip_ix_i$, gives a baseline; departures from it are interesting data about the brain’s value system, not simply errors.`,
    terms: [
      ['Coherence', 'The percentage of dots moving in the signal direction.'],
      ['Drift rate', 'The average speed of evidence accumulation, set by stimulus strength.'],
      ['Decision bound', 'The level of accumulated evidence at which a choice is made.'],
      ['Speed–accuracy trade-off', 'Being faster by lowering the bound costs accuracy, and vice versa.'],
    ],
    math: [
      [r`P=\frac1{1+e^{-2va/s^2}}`, 'Accuracy in the symmetric drift–diffusion model.'],
      [r`\bar t=\frac av\tanh\frac{va}{s^2}`, 'Mean decision time.'],
    ],
    example: {
      title: 'Speed versus accuracy',
      q: 'With s = 1 and v = 1, compare a = 1 and a = 2.',
      a: r`$a=1$: $P=1/(1+e^{-2})=0.881$, $\bar t=\tanh1=0.76$. $a=2$: $P=1/(1+e^{-4})=0.982$, $\bar t=2\tanh2=1.93$. Higher bound, more accurate but slower.`,
    },
    pitfall: ['LIP activity is the decision itself, so silencing LIP must abolish choices.', 'LIP reflects accumulation, but inactivating it has had smaller effects than expected in some studies, suggesting the computation is distributed across several areas.'],
    extension: ['Optimal stopping', 'The drift–diffusion model is the continuous version of the sequential probability ratio test, which reaches a given accuracy with the fewest samples on average. The brain appears to approximate an optimal statistical procedure.'],
    checks: [
      { p: 'v = 1, a = 1, s = 1. P(correct)?', hint: r`$1/(1+e^{-2})$.`, num: 0.881, tol: 0.002, why: '0.881.' },
      { p: 'v = 1, a = 1, s = 1. Mean decision time?', hint: r`$\tanh1$.`, num: 0.762, tol: 0.002, why: '0.762.' },
    ],
    qs: [
      nq('application', 'Drift–diffusion with v = 0.5, a = 2, s = 1. P(correct)?', 0.881, 0.002, r`$2va/s^2=2$, so $1/(1+e^{-2})=0.881$.`, 'Drift–diffusion'),
      nq('application', 'v = 1, a = 2, s = 1. Mean decision time?', 1.928, 0.005, r`$2\tanh2\approx1.928$.`, 'Decision time'),
      nq('application', 'A gamble pays 100 with probability 0.3, otherwise 0. Expected value?', 30, 0, r`$0.3\times100=30$.`, 'Expected value'),
      mc('concept', 'In the drift–diffusion model, what does a stronger stimulus change?', [
        ['The drift rate', 'Correct.'],
        ['The bound', 'Set by strategy.'],
        ['The noise only', 'Noise is usually held fixed.'],
        ['Nothing', 'Stronger signals speed accumulation.'],
      ], 'Signal strength → drift.', 'Drift–diffusion'),
      mc('transfer', 'Participants told “respond as fast as possible” become faster and less accurate. In the model, what changed?', [
        ['They lowered their decision bound', 'Correct.'],
        ['The drift rate increased', 'That would make them both faster and more accurate.'],
        ['Noise vanished', 'No.'],
        ['The stimulus changed', 'It did not.'],
      ], 'Instructions move the bound.', 'Speed–accuracy'),
      mc('interpretation', 'Microstimulating MT neurons that prefer rightward motion makes monkeys choose “right” more often on ambiguous trials. What does this show?', [
        ['MT activity is used as evidence for the decision', 'Correct.'],
        ['MT is not involved in motion perception', 'The stimulation biases motion choices.'],
        ['The monkeys learned to prefer right', 'Effects track stimulation trials.'],
        ['Decisions are made in the retina', 'MT is cortical.'],
      ], 'Causal link between sensory neurons and choice.', 'Perceptual decisions', 3),
    ],
  },
  {
    id: 'neuro-u8-8-4',
    title: 'Consciousness',
    core: r`**Two senses of the word.**
- **Level** (or state): being awake and aware at all, as opposed to coma or deep anaesthesia. It depends on brainstem arousal systems, the thalamus and widespread cortex.
- **Content**: what you are conscious of at a given moment.

**Neural correlates of consciousness (NCC)** are the minimal neural events jointly sufficient for a specific conscious experience (Crick and Koch). Experiments hold the stimulus fixed while experience changes, for example:
- **Binocular rivalry**: different images to the two eyes alternate in awareness.
- **Masking** and **threshold** stimuli: the same faint stimulus is seen on some trials and not others.
- **Blindsight**: after V1 damage, patients deny seeing in part of the field yet point to or discriminate stimuli there above chance.

**Theories.**
- **Global neuronal workspace** (Dehaene, Changeux): content becomes conscious when it “ignites” a sustained, widespread prefrontal–parietal network that broadcasts it.
- **Integrated information theory** (Tononi): consciousness corresponds to a system’s integrated information Φ; it emphasises a posterior cortical “hot zone”.
- **Higher-order theories**: a state is conscious when represented by another (often prefrontal) state.
- **Recurrent processing**: feedback within sensory cortex suffices for experience.
A large **adversarial collaboration** (the Cogitate Consortium, 2025) tested predictions of the workspace and integrated-information theories and found results that challenged key claims of both; the debate continues.

**Measuring level.** The **perturbational complexity index (PCI)** zaps cortex with TMS and measures how complex the EEG response is. Values above an empirical cut-off (about 0.31) occurred in conscious states and below it in deep sleep and anaesthesia, and PCI has helped detect awareness in unresponsive patients. In fMRI studies, some patients diagnosed as vegetative could follow commands by imagining tennis or walking through their house.`,
    terms: [
      ['Neural correlate of consciousness', 'The minimal neural activity jointly sufficient for a specific experience.'],
      ['Blindsight', 'Above-chance responses to stimuli in a blind field after V1 damage, without reported awareness.'],
      ['Global workspace', 'A theory in which conscious content is globally broadcast by a frontoparietal network.'],
      ['Integrated information (Φ)', 'A measure in IIT of how much a system’s whole exceeds its parts in causal structure.'],
    ],
    math: [[r`z=\frac{k-np}{\sqrt{np(1-p)}}`, 'How far a blindsight score is from chance.']],
    example: {
      title: 'Is blindsight above chance?',
      q: 'A patient who says they see nothing is correct on 70 of 100 two-choice trials. How many standard deviations above chance?',
      a: r`Chance $np=50$; SD $=\sqrt{100\times0.25}=5$; $z=(70-50)/5=4$. Very unlikely by guessing.`,
    },
    pitfall: ['Finding activity that correlates with awareness explains consciousness.', 'Correlates must be separated from prerequisites (like attention) and consequences (like reporting). Even a perfect correlate leaves open why that activity is experienced, the so-called hard problem.'],
    extension: ['Report-free paradigms', 'Asking people to report what they saw adds report-related brain activity. Newer studies infer awareness from eye movements or pupil responses without reports, to separate the NCC from the act of reporting.'],
    checks: [
      { p: '2-choice task, 100 trials. Standard deviation of correct count under guessing?', hint: r`$\sqrt{np(1-p)}$.`, num: 5, tol: 0, why: r`$\sqrt{25}=5$.` },
      { p: '64 of 100 correct. z-score vs chance?', hint: r`$(64-50)/5$.`, num: 2.8, tol: 0, why: '2.8.' },
    ],
    qs: [
      nq('application', 'Blindsight: 70 of 100 correct on a 2-choice task. z-score vs chance?', 4, 0, r`$(70-50)/5=4$.`, 'Blindsight statistics'),
      nq('application', 'In one study, 5 of 54 patients with disorders of consciousness showed command-following on fMRI. Percentage?', 9.26, 0.05, r`$5/54\approx9.26\%$.`, 'Covert awareness'),
      nq('application', 'PCI cut-off 0.31. A patient scores 0.44. By how much does the score exceed the cut-off?', 0.13, 0.001, r`$0.44-0.31=0.13$.`, 'PCI'),
      mc('concept', 'Which phenomenon keeps the stimulus constant while conscious content changes?', [
        ['Binocular rivalry', 'Correct.'],
        ['Turning on a brighter light', 'The stimulus changes.'],
        ['Closing the eyes', 'The input changes.'],
        ['Reflex withdrawal', 'Not about awareness.'],
      ], 'Rivalry dissociates stimulus from experience.', 'NCC methods'),
      mc('transfer', 'An unresponsive patient activates motor-planning areas when asked to imagine tennis and spatial areas when asked to imagine walking home, reliably and on command. What does this suggest?', [
        ['Possible covert awareness despite no outward responses', 'Correct.'],
        ['The patient is certainly in a coma', 'Command-following argues otherwise.'],
        ['fMRI cannot detect anything in such patients', 'It did here.'],
        ['The patient is pretending to be unresponsive', 'There is no reason to think so.'],
      ], 'Command-following without movement.', 'Disorders of consciousness'),
      mc('interpretation', 'A theory predicts sustained prefrontal activity whenever a stimulus is consciously seen, but a carefully controlled study finds that sustained prefrontal content is weak or absent while experience persists. What follows?', [
        ['The evidence counts against that prediction; the theory must revise or explain it', 'Correct: this is how adversarial tests work.'],
        ['The theory is proven', 'A failed prediction cannot prove it.'],
        ['Consciousness cannot be studied', 'The study did study it.'],
        ['Every other theory is proven', 'Other theories face their own tests.'],
      ], 'Theories are tested by their predictions.', 'Testing theories', 3),
    ],
  },
];
