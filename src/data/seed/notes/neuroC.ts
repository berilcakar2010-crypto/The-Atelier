import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { NEURO_SAFETY } from './neuroB';

const r = String.raw;

/** Neuroscience Units 5 and 6: motor systems; development and plasticity. */
export const neuroC: NoteSpec[] = [
  /* ---------------- Unit 5: Motor Systems ---------------- */
  {
    id: 'neuro-u5-5-1',
    title: 'Spinal Circuits and Reflexes',
    core: r`**Motor units.** A **lower motor neuron** in the ventral horn and all the muscle fibres it supplies form a **motor unit**. Its **innervation ratio** varies: a few fibres per neuron in eye muscles (fine control), up to a couple of thousand in leg muscles (power).

**Grading force.** The nervous system grades force in two ways:
- **Recruitment**: adding more motor units. By **Henneman’s size principle**, small motor neurons (slow, fatigue-resistant units) are recruited first and large ones (fast, powerful, fatigable units) last.
- **Rate coding**: firing faster, so twitches summate toward a fused **tetanus**.

**The stretch reflex.** Muscle **spindles** lie parallel to the muscle fibres. Stretch excites their **group Ia afferents**, which synapse **directly** (monosynaptically) on α motor neurons of the same muscle, so the muscle contracts and resists the stretch: the knee jerk. Ia afferents also excite interneurons that inhibit the antagonist: **reciprocal inhibition**. **γ motor neurons** adjust spindle tension so spindles stay sensitive as the muscle shortens.

**Golgi tendon organs** in tendons sense **force** through **Ib afferents** and inhibit the same muscle, helping regulate tension.

**Polysynaptic reflexes.** Stepping on a tack triggers the **flexion reflex** in that leg and **crossed extension** in the other, so you do not fall.

**Central pattern generators.** Spinal circuits can produce rhythmic alternating output for walking even without input from the brain or senses, as shown in spinal cats on a treadmill.

**Lower motor neuron damage** causes weakness, loss of reflexes, low tone, wasting and fasciculations.`,
    terms: [
      ['Motor unit', 'One α motor neuron and all the muscle fibres it innervates.'],
      ['Size principle', 'Motor neurons are recruited in order from small to large.'],
      ['Muscle spindle', 'A stretch receptor parallel to muscle fibres, signalling length and its rate of change.'],
      ['Reciprocal inhibition', 'Inhibition of the antagonist muscle when the agonist is activated.'],
    ],
    math: [[r`t_{\text{reflex}}=\frac{L_{\text{aff}}}{v_{\text{aff}}}+t_{\text{syn}}+\frac{L_{\text{eff}}}{v_{\text{eff}}}`, 'Reflex latency.']],
    example: {
      title: 'Knee-jerk latency',
      q: 'Afferent and efferent paths are each 1.0 m at 60 m/s, and there is one synapse with 1 ms of delay. Latency?',
      a: r`$2\times(1/60)=33.3$ ms plus 1 ms, about 34 ms. The single synapse makes the reflex fast.`,
    },
    pitfall: ['Reflexes are fixed and cannot be changed by the brain.', 'Descending pathways constantly tune reflex gain. Reflexes vary with task, attention and posture, and can even be trained.'],
    extension: ['The Jendrassik manoeuvre', 'Clenching the hands while the knee is tapped makes the knee jerk bigger. It is thought to work partly through descending effects on spinal excitability, which is why clinicians use it when reflexes seem absent.'],
    checks: [
      { p: '1,000,000 muscle fibres and 500 motor units. Mean innervation ratio?', hint: 'Divide.', num: 2000, tol: 0, why: '2000 fibres per neuron.' },
      { p: 'How many synapses in the knee-jerk pathway to the agonist muscle?', hint: 'Mono-.', num: 1, tol: 0, why: 'One: Ia afferent onto α motor neuron.' },
    ],
    qs: [
      nq('application', 'Paths of 1.0 m each way at 60 m/s, one 1 ms synapse. Reflex latency (ms)?', 34.3, 0.2, r`$33.3+1=34.3$ ms.`, 'Reflex latency'),
      nq('application', 'An eye muscle has 30,000 fibres in 3000 motor units. Innervation ratio?', 10, 0, r`$30{,}000/3000=10$.`, 'Motor units'),
      nq('application', 'A unit twitches for 100 ms. Above what firing rate do twitches start to overlap (Hz)?', 10, 0, r`Interval below 100 ms means rate above 10 Hz.`, 'Rate coding'),
      mc('concept', 'Which afferent drives the monosynaptic stretch reflex?', [
        ['Group Ia from muscle spindles', 'Correct.'],
        ['Group Ib from Golgi tendon organs', 'These sense force and inhibit.'],
        ['C fibres from nociceptors', 'Pain.'],
        ['γ motor neurons', 'These are efferent.'],
      ], 'Ia → α motor neuron.', 'Stretch reflex'),
      mc('transfer', 'During a gentle grip only small motor units fire; a hard grip adds large ones. What principle does this show?', [
        ['The size principle of recruitment', 'Correct.'],
        ['Reciprocal inhibition', 'That involves antagonists.'],
        ['Crossed extension', 'That is a leg reflex.'],
        ['Labelled lines', 'A sensory principle.'],
      ], 'Small first, big last.', 'Recruitment'),
      mc('interpretation', 'A patient has weak, wasted muscles with twitching under the skin and absent reflexes. Where is the damage most likely?', [
        ['Lower motor neurons or their axons', 'Correct.'],
        ['Motor cortex', 'Upper motor neuron damage gives spasticity and brisk reflexes.'],
        ['Cerebellum', 'Causes incoordination, not wasting.'],
        ['Basal ganglia', 'Causes movement disorders, not wasting.'],
      ], 'Weakness + wasting + fasciculations + hyporeflexia = LMN.', 'Motor neuron lesions', 3),
    ],
  },
  {
    id: 'neuro-u5-5-2',
    title: 'Motor Cortex',
    core: r`**Primary motor cortex (M1)** lies in the precentral gyrus (Brodmann area 4). Stimulating it moves body parts in a **somatotopic** map: legs medially, then trunk, arm, hand and face laterally, with large areas for the hand and mouth.

**Corticospinal tract.** Large pyramidal cells in layer 5 (including Betz cells) send axons through the internal capsule and brainstem. Most fibres (about 85–90%) **cross** at the **pyramidal decussation** in the medulla and run in the **lateral corticospinal tract**, mainly to distal limb muscles. The uncrossed remainder controls trunk and proximal muscles. Some fibres contact motor neurons directly, which enables fine finger control in primates.

**What M1 codes.** Single M1 neurons are broadly tuned to movement direction. Georgopoulos found **cosine tuning**:
$$f(\theta)=b+k\cos(\theta-\theta_{\text{pref}}).$$
No single neuron specifies a direction, but the **population vector**, the sum of each neuron’s preferred direction weighted by its change in rate, points close to the actual movement. Brain–computer interfaces use this idea to drive cursors and robotic arms from recorded activity.

**Planning areas.** **Premotor cortex** and the **supplementary motor area** prepare and sequence movements; activity there starts before movement begins. **Mirror neurons** in premotor cortex fire both when a monkey acts and when it watches the same action.

**Upper motor neuron syndrome.** Damage to motor cortex or its tract (for example, a stroke in the internal capsule) causes weakness, **spasticity**, brisk reflexes and the **Babinski sign** (big toe up on stroking the sole) on the opposite side.`,
    terms: [
      ['Corticospinal tract', 'The pathway from motor cortex to the spinal cord; mostly crossed.'],
      ['Cosine tuning', 'Firing rate varying with the cosine of the angle between movement and preferred direction.'],
      ['Population vector', 'The weighted sum of preferred directions across a population of neurons.'],
      ['Babinski sign', 'Upward big toe on stroking the sole; a sign of upper motor neuron damage in adults.'],
    ],
    math: [
      [r`f(\theta)=b+k\cos(\theta-\theta_{\text{pref}})`, 'Cosine tuning.'],
      [r`\vec P=\sum_i(f_i-b_i)\,\hat u_i`, 'Population vector.'],
    ],
    example: {
      title: 'A two-neuron population vector',
      q: 'Neuron A prefers 0° and rises 3 spikes/s above baseline; neuron B prefers 90° and rises 1 spike/s. Which direction does the population vector point?',
      a: r`$\vec P=(3,1)$, so the angle is $\arctan(1/3)\approx18.4°$.`,
    },
    pitfall: ['Each M1 neuron controls one muscle.', 'M1 neurons influence groups of muscles and are broadly tuned; movements emerge from the activity of populations.'],
    extension: ['Brain–computer interfaces', 'Arrays of microelectrodes in M1 of people with paralysis have been used to move cursors, type and control robotic arms. Decoders learn the mapping from population activity to intended movement and are recalibrated as signals drift.'],
    checks: [
      { p: 'b = 20, k = 15 spikes/s, θ_pref = 0°, movement at 60°. Rate?', hint: r`$\cos60°=0.5$.`, num: 27.5, tol: 0.01, why: r`$20+7.5=27.5$.` },
      { p: 'Same neuron, movement at 180°. Rate?', hint: r`$\cos180°=-1$.`, num: 5, tol: 0, why: r`$20-15=5$.` },
    ],
    qs: [
      nq('application', 'Population vector components (3, 1) from neurons preferring 0° and 90°. Direction (degrees)?', 18.43, 0.1, r`$\arctan(1/3)=18.43°$.`, 'Population vector'),
      nq('application', 'Cosine-tuned neuron: b = 30, k = 20, θ_pref = 45°, movement at 135°. Rate (spikes/s)?', 30, 0.01, r`$\cos90°=0$, so 30.`, 'Cosine tuning'),
      nq('application', 'If 88% of a million corticospinal fibres cross at the decussation, how many stay uncrossed?', 120000, 0, r`$0.12\times10^6=120{,}000$.`, 'Corticospinal tract'),
      mc('concept', 'Where do most corticospinal fibres cross the midline?', [
        ['At the pyramidal decussation in the medulla', 'Correct.'],
        ['In the spinal cord at every segment', 'Only a minority cross there.'],
        ['At the optic chiasm', 'That is visual.'],
        ['They do not cross', 'Most do.'],
      ], 'Hence the left cortex controls the right body.', 'Motor pathways'),
      mc('transfer', 'A stroke in the right internal capsule causes which pattern?', [
        ['Left-sided weakness with spasticity and brisk reflexes', 'Correct: an upper motor neuron lesion.'],
        ['Right-sided wasting and fasciculations', 'Lower motor neuron signs on the wrong side.'],
        ['Loss of smell', 'Unrelated.'],
        ['Tremor only on intention', 'Cerebellar.'],
      ], 'Crossed, upper motor neuron signs.', 'Upper motor neuron syndrome'),
      mc('interpretation', 'A decoder trained on M1 activity predicts reach direction well from 100 neurons but poorly from any one neuron. Why?', [
        ['Single neurons are broadly tuned and noisy; the population average is precise', 'Correct.'],
        ['Single neurons do not respond to movement', 'They do, broadly.'],
        ['Only one neuron in M1 codes direction', 'Coding is distributed.'],
        ['Decoders work only with exactly 100 neurons', 'Accuracy grows gradually with count.'],
      ], 'Population coding averages out noise.', 'Population coding', 3),
    ],
  },
  {
    id: 'neuro-u5-5-3',
    title: 'Basal Ganglia',
    safety: NEURO_SAFETY,
    core: r`The **basal ganglia** are deep nuclei that help select which movements (and thoughts) to perform and suppress the rest. Main parts:
- **Striatum** (caudate and putamen): the input, receiving from cortex and from dopamine neurons.
- **Globus pallidus**, external (GPe) and internal (GPi), and **substantia nigra pars reticulata (SNr)**: GPi and SNr are the output.
- **Subthalamic nucleus (STN)**.
- **Substantia nigra pars compacta (SNc)**: dopamine neurons projecting to the striatum.

The outputs (GPi/SNr) fire **tonically** and **inhibit** the thalamus, holding movements in check.

**Direct pathway**: cortex → striatum (D1-receptor neurons) ⊣ GPi/SNr ⊣ thalamus → cortex. Striatal activity inhibits the inhibitor, so it **releases** the thalamus: “go”.

**Indirect pathway**: striatum (D2 neurons) ⊣ GPe ⊣ STN → GPi/SNr ⊣ thalamus. Three inhibitory links make the net effect on the thalamus inhibitory: “no-go”.

**Dopamine** excites D1 neurons and inhibits D2 neurons, so it strengthens “go” and weakens “no-go”: both favour movement. Dopamine neurons also signal **reward prediction errors**, linking the basal ganglia to learning which actions pay off.

**Disorders.**
- **Parkinson’s disease**: loss of SNc dopamine neurons; symptoms (slowness, rigidity, resting tremor) appear after most nigral dopamine is lost. Treatments restore dopamine signalling or use deep brain stimulation of STN or GPi.
- **Huntington’s disease**: early loss of indirect-pathway striatal neurons, so “no-go” fails and unwanted movements (chorea) appear.`,
    terms: [
      ['Striatum', 'Caudate and putamen; the main input nucleus of the basal ganglia.'],
      ['Direct pathway', 'Striatum to GPi/SNr; disinhibits the thalamus and facilitates movement.'],
      ['Indirect pathway', 'Striatum to GPe to STN to GPi/SNr; increases inhibition of the thalamus.'],
      ['Disinhibition', 'Excitation produced by inhibiting an inhibitory neuron.'],
    ],
    math: [[r`\text{net sign}=(-1)^{\#\text{inhibitory links}}`, 'Sign of a chain of connections.']],
    example: {
      title: 'Signing the pathways',
      q: 'Count the inhibitory links from striatum to thalamus in each pathway and find the net effect of striatal activity on the thalamus.',
      a: r`Direct: striatum⊣GPi⊣thalamus, two links, $(-1)^2=+1$: excites. Indirect: striatum⊣GPe⊣STN→GPi⊣thalamus, three inhibitory links, $(-1)^3=-1$: inhibits.`,
    },
    pitfall: ['The basal ganglia send commands directly to the spinal cord.', 'They act mainly through the thalamus back onto cortex (and on brainstem centres); they modulate which cortical plans go ahead.'],
    extension: ['Deep brain stimulation', 'High-frequency stimulation through electrodes in STN or GPi can reduce Parkinsonian symptoms. How it works is still debated: it may override abnormal rhythmic activity rather than simply silence the target.'],
    checks: [
      { p: 'How many inhibitory links in the indirect pathway from striatum to thalamus?', hint: 'Striatum⊣GPe⊣STN→GPi⊣thalamus.', num: 3, tol: 0, why: 'Three.' },
      { p: 'GPi fires at 70 Hz; direct-pathway activity cuts it by 40%. New rate (Hz)?', hint: '0.6 × 70.', num: 42, tol: 0, why: '42 Hz: the thalamus is released.' },
    ],
    qs: [
      nq('application', 'A region starts with 400,000 dopamine neurons; symptoms appear after 60% are lost. How many remain then?', 160000, 0, r`$0.4\times400{,}000=160{,}000$.`, 'Parkinson’s disease'),
      nq('application', 'Net sign of a chain with 4 inhibitory links and 1 excitatory link (+1 or −1)?', 1, 0, r`$(-1)^4=+1$.`, 'Circuit logic'),
      nq('application', 'STN overactivity raises GPi firing from 70 to 91 Hz. Percentage increase?', 30, 0.1, r`$21/70=30\%$.`, 'Indirect pathway'),
      mc('concept', 'How does dopamine affect the two striatal pathways?', [
        ['Excites the direct (D1) and inhibits the indirect (D2) pathway', 'Correct: both favour movement.'],
        ['Inhibits both', 'Then dopamine loss would increase movement.'],
        ['Excites both equally', 'D2 is inhibitory.'],
        ['Acts only on the thalamus', 'It acts in the striatum.'],
      ], 'Dopamine pushes toward “go”.', 'Dopamine'),
      mc('transfer', 'In Huntington’s disease early loss is in indirect-pathway neurons. Which symptom follows?', [
        ['Unwanted, flowing movements (chorea)', 'Correct: the “no-go” brake fails.'],
        ['Slowness and rigidity', 'That is Parkinsonian.'],
        ['Loss of touch', 'Sensory.'],
        ['Blindness', 'Unrelated.'],
      ], 'Lose the brake, gain extra movement.', 'Huntington’s disease'),
      mc('interpretation', 'In Parkinson’s disease, GPi neurons fire faster than normal. How does this fit the model?', [
        ['Without dopamine, direct-pathway “go” weakens and indirect “no-go” strengthens, both raising GPi output and suppressing movement', 'Correct.'],
        ['It contradicts the model', 'It is predicted by it.'],
        ['GPi is excitatory to the thalamus', 'It is inhibitory.'],
        ['Dopamine excites GPi directly', 'Its main action is in striatum.'],
      ], 'Too much output inhibition → too little movement.', 'Basal ganglia model', 3),
    ],
  },
  {
    id: 'neuro-u5-5-4',
    title: 'Cerebellum',
    core: r`The **cerebellum** holds most of the brain’s neurons, about 80% of them, mostly tiny **granule cells**, yet it is about 10% of brain volume. It coordinates movement, tunes timing and learns from errors.

**Circuit.**
- **Mossy fibres** (from spinal cord, brainstem and, via pontine nuclei, cortex) excite granule cells.
- Granule cell axons rise and split into **parallel fibres**, each passing through many **Purkinje cells**. A Purkinje cell receives about 200,000 parallel-fibre synapses.
- **Climbing fibres** from the **inferior olive**: each Purkinje cell gets just **one**, which wraps its dendrite and fires a powerful **complex spike**.
- **Purkinje cells** are the only output of cerebellar cortex. They are **inhibitory** (GABA) and project to the **deep cerebellar nuclei**, which send the cerebellum’s output to thalamus and brainstem.

**Learning.** The Marr–Albus–Ito theory: climbing fibres signal **errors**, and when a climbing fibre fires together with parallel fibres, those parallel-fibre synapses weaken (**long-term depression**). Over trials, the cerebellum learns to issue corrected commands. Adapting the **vestibulo-ocular reflex** to magnifying spectacles and eyeblink conditioning both depend on this circuitry.

**Lesions** affect the **same side** of the body (its pathways cross twice). Signs: **ataxia** (unsteady gait), **dysmetria** (over- or undershooting), **intention tremor** (worse near the target), **dysdiadochokinesia** (clumsy rapid alternating movements) and slurred speech. Strength is normal.`,
    terms: [
      ['Purkinje cell', 'The inhibitory output neuron of cerebellar cortex.'],
      ['Climbing fibre', 'An input from the inferior olive; one per Purkinje cell; carries error-related signals.'],
      ['Parallel fibre', 'A granule-cell axon running along the folium and contacting many Purkinje cells.'],
      ['Ataxia', 'Lack of coordination of voluntary movement.'],
    ],
    math: [
      [r`\text{gain}=\frac{\text{eye velocity}}{\text{head velocity}}`, 'VOR gain.'],
      [r`w_{n+1}=w_n(1-\eta)`, 'A simple model of depression with each paired climbing-fibre error.'],
    ],
    example: {
      title: 'Adapting the VOR',
      q: 'The head turns at 40°/s and the eyes counter-rotate at 38°/s. What is the VOR gain? After a week with ×2 magnifying spectacles, what gain is needed?',
      a: r`Gain $=38/40=0.95$. With ×2 magnification the image moves twice as far, so the gain must approach 2; the cerebellum gradually learns it.`,
    },
    pitfall: ['Cerebellar damage paralyses the opposite side.', 'Cerebellar damage leaves strength intact and impairs coordination on the same side.'],
    extension: ['Beyond movement', 'The cerebellum connects with prefrontal and parietal cortex, and lesions can impair planning, language and emotion regulation. Many researchers think it applies the same predictive, error-correcting computation to non-motor tasks.'],
    checks: [
      { p: 'Head 50°/s, eyes 45°/s. VOR gain?', hint: 'Divide.', num: 0.9, tol: 0, why: r`$45/50=0.9$.` },
      { p: 'How many climbing fibres does one Purkinje cell receive?', hint: 'Unusual.', num: 1, tol: 0, why: 'Exactly one.' },
    ],
    qs: [
      nq('application', 'About 69 billion of the brain’s 86 billion neurons are in the cerebellum. What fraction is that?', 0.802, 0.005, r`$69/86\approx0.80$.`, 'Cerebellar cell count'),
      nq('application', 'A synapse weakens by 10% each time a climbing fibre fires with it. Weight after 3 pairings (start 1.0)?', 0.729, 0.001, r`$0.9^3=0.729$.`, 'Cerebellar LTD'),
      nq('application', 'A Purkinje cell has 200,000 parallel-fibre synapses and 1 climbing fibre. What is the ratio?', 200000, 0, r`$200{,}000:1$.`, 'Cerebellar inputs'),
      mc('concept', 'What do Purkinje cells release onto the deep cerebellar nuclei?', [
        ['GABA, so they inhibit', 'Correct.'],
        ['Glutamate', 'Granule cells use glutamate.'],
        ['Dopamine', 'Not in the cerebellum’s main circuit.'],
        ['Acetylcholine', 'No.'],
      ], 'The cortex’s only output is inhibitory.', 'Cerebellar circuit'),
      mc('transfer', 'A patient overshoots when touching their nose and their hand shakes more near the target, on the right side only. Where is the lesion?', [
        ['Right cerebellar hemisphere', 'Correct: cerebellar signs are on the same side.'],
        ['Left cerebellar hemisphere', 'Wrong side.'],
        ['Left motor cortex', 'Would cause weakness and spasticity.'],
        ['Right basal ganglia', 'Not the classic pattern.'],
      ], 'Dysmetria and intention tremor, ipsilateral.', 'Cerebellar signs'),
      mc('interpretation', 'Blocking climbing-fibre input prevents VOR adaptation but leaves the basic reflex intact. What does this show?', [
        ['Climbing fibres carry the teaching signal needed for learning, not for performing the reflex', 'Correct.'],
        ['Climbing fibres drive the reflex itself', 'The reflex remains.'],
        ['The VOR does not involve the cerebellum', 'Its adaptation does.'],
        ['Learning happens only in the retina', 'Not supported.'],
      ], 'Error signal versus execution.', 'Motor learning', 3),
    ],
  },

  /* ---------------- Unit 6: Development and Plasticity ---------------- */
  {
    id: 'neuro-u6-6-1',
    title: 'Neural Development',
    core: r`**Induction.** During gastrulation, the dorsal ectoderm becomes the **neural plate**. In vertebrates, ectoderm becomes epidermis when it receives **BMP** signals; the organiser (and later the notochord) secretes BMP blockers such as **noggin** and **chordin**, so the ectoderm above it becomes neural: the “**default model**” of neural induction.

**Neurulation.** The neural plate folds into the **neural tube** (in humans, closure is complete about four weeks after conception). Failure to close causes **neural tube defects**: anencephaly at the head end, spina bifida at the tail end. Adequate folic acid before and in early pregnancy greatly lowers the risk. **Neural crest** cells leave the folds to form the peripheral nervous system and more.

**Patterning.**
- **Dorsal–ventral**: **Sonic hedgehog** from the notochord and floor plate makes ventral cell types (motor neurons); BMPs from the roof plate make dorsal ones (sensory interneurons).
- **Rostral–caudal**: the tube swells into three vesicles (forebrain, midbrain, hindbrain), then five; **Hox** genes pattern the hindbrain and spinal cord.

**Neurogenesis.** Progenitors in the **ventricular zone** divide **symmetrically** (making more progenitors) and then **asymmetrically** (making a neuron plus a progenitor). Human cortex makes most of its neurons in about the middle three months of gestation.

**Migration.** Cortical neurons climb **radial glia** to reach the cortical plate. They settle **inside-out**: early-born neurons form deep layers, later-born neurons pass them to form upper layers. Migration defects cause lissencephaly (“smooth brain”) and some epilepsies. Many interneurons instead migrate tangentially from the ventral forebrain.`,
    terms: [
      ['Neural induction', 'Signals that make ectoderm become neural tissue.'],
      ['Neural tube', 'The embryonic tube that becomes the brain and spinal cord.'],
      ['Sonic hedgehog', 'A secreted signal that patterns the ventral neural tube.'],
      ['Radial glia', 'Progenitor cells whose long fibres guide migrating neurons.'],
    ],
    math: [[r`N=2^n`, 'Cells after n rounds of symmetric division from one progenitor.']],
    example: {
      title: 'How fast are neurons made?',
      q: 'If 86 billion neurons were made over about 100 days, what is the average rate per minute?',
      a: r`$86\times10^9/(100\times1440)\approx6\times10^5$ per minute. Spread over all nine months it is about $2\times10^5$ per minute; either way, enormous.`,
    },
    pitfall: ['Neurons are born where they end up.', 'Most cortical neurons are born near the ventricles and migrate, some over long distances.'],
    extension: ['Organoids', 'Stem cells can be grown into “brain organoids” that form layered tissue with progenitor zones. They let researchers study human-specific development and disorders, though they lack blood vessels and real inputs, so they are models, not brains.'],
    checks: [
      { p: 'Symmetric divisions: how many rounds take 1 progenitor to 1024 cells?', hint: r`$2^n$.`, num: 10, tol: 0, why: r`$2^{10}=1024$.` },
      { p: 'Inside-out: are the earliest-born cortical neurons in deep (1) or superficial (2) layers? Answer 1 or 2.', hint: 'Later ones pass them.', num: 1, tol: 0, why: 'Deep layers.' },
    ],
    qs: [
      nq('application', 'Starting from one progenitor, about how many rounds of symmetric division give 10⁹ cells?', 29.9, 0.1, r`$\log_2(10^9)\approx29.9$.`, 'Neurogenesis'),
      nq('application', '86 billion neurons over 100 days. Average rate per minute (thousands)?', 597, 5, r`$86\times10^9/144{,}000\approx597{,}000$ per minute.`, 'Neurogenesis rate'),
      nq('application', 'A progenitor pool of 1000 cells switches to purely asymmetric divisions for 5 rounds. How many neurons are produced?', 5000, 0, r`Each round each progenitor makes one neuron and one progenitor: $1000\times5$.`, 'Asymmetric division'),
      mc('concept', 'In the default model, what makes ectoderm neural?', [
        ['Blocking BMP signalling', 'Correct.'],
        ['Adding BMP', 'BMP makes epidermis.'],
        ['Sonic hedgehog alone', 'It patterns ventral neural tube, later.'],
        ['Action potentials', 'Too early.'],
      ], 'Noggin and chordin block BMP.', 'Neural induction'),
      mc('transfer', 'A mutation disables Sonic hedgehog signalling in the spinal cord. Which cells are most affected?', [
        ['Ventral cells such as motor neurons', 'Correct.'],
        ['Dorsal sensory interneurons', 'Patterned by BMP.'],
        ['Neural crest only', 'Not mainly.'],
        ['None; Shh is not used', 'It is a key ventral signal.'],
      ], 'Shh → ventral identity.', 'Patterning'),
      mc('interpretation', 'Labelling cells born on one embryonic day finds them all in layer 6; a later day labels layer 2/3. What does this show?', [
        ['Cortex is built inside-out, with birth date predicting layer', 'Correct.'],
        ['Cortex is built outside-in', 'The opposite.'],
        ['Neurons choose layers at random', 'The pattern is systematic.'],
        ['Layer 6 neurons are glia', 'They are neurons.'],
      ], 'Birth-dating experiments revealed inside-out layering.', 'Cortical migration', 3),
    ],
  },
  {
    id: 'neuro-u6-6-2',
    title: 'Axon Guidance',
    core: r`A young axon is led by its **growth cone**, a hand-shaped tip with **filopodia** and **lamellipodia** built from actin. Receptors on the growth cone sense cues and steer it by adding actin on one side and removing it on the other.

**Four kinds of cue.**
- **Contact attraction**: adhesion molecules on cells and matrix (cadherins, laminin) that axons like to grow on.
- **Contact repulsion**: **ephrins** and some semaphorins that make growth cones collapse.
- **Diffusible attraction**: **netrin**, from the spinal floor plate, attracts commissural axons through the **DCC** receptor.
- **Diffusible repulsion**: **Slit** acting on **Robo** receptors, and secreted semaphorins.

One cue can do both jobs: netrin repels axons that express UNC5 receptors.

**Crossing the midline.** Commissural axons are drawn to the floor plate by netrin. Before crossing they keep Robo low; after crossing they raise Robo, so Slit now repels them and they never cross back.

**Topographic maps.** Sperry’s **chemoaffinity** idea: retinal axons find their place in the tectum by molecular labels. Graded **Eph receptors** in retina and graded **ephrins** in the tectum map each retinal position to a matching tectal position. Activity then sharpens the map.

**Trophic support.** Target tissues release limited amounts of **neurotrophins** such as **nerve growth factor (NGF)** (Levi-Montalcini and Cohen). Neurons compete for it; those that lose die by **apoptosis**. In many populations about half the neurons made are lost this way, matching neuron numbers to target size.`,
    terms: [
      ['Growth cone', 'The motile tip of a growing axon that senses and responds to guidance cues.'],
      ['Netrin', 'A diffusible cue that attracts (via DCC) or repels (via UNC5) growth cones.'],
      ['Ephrin', 'A membrane-bound cue, often repulsive, that helps set topographic maps.'],
      ['Neurotrophin', 'A target-derived protein (such as NGF) that keeps neurons alive and shapes their growth.'],
    ],
    math: [[r`\frac{\Delta C}{C}\approx\frac{w}{L}`, 'Fractional concentration difference across a growth cone of width w in an exponential gradient of length scale L.']],
    example: {
      title: 'Sensing a gradient',
      q: 'A growth cone 10 μm across sits in an exponential gradient with length scale 500 μm. What fractional difference does it sense across its width?',
      a: r`$1-e^{-10/500}\approx w/L=2\%$. Growth cones can respond to differences of a few percent.`,
    },
    pitfall: ['Each axon has its own specific guidance molecule.', 'A small number of cue families, used in different combinations, at different concentrations and with receptor switching, guide billions of axons.'],
    extension: ['Regeneration in the CNS', 'Adult CNS axons regrow poorly, partly because myelin and scar tissue contain growth-inhibiting molecules and adult neurons switch off growth programmes. PNS axons regrow better, helped by Schwann cells.'],
    checks: [
      { p: 'Growth cone 20 μm, gradient length 1000 μm. Fractional difference (%)?', hint: r`$w/L$.`, num: 2, tol: 0.05, why: r`$20/1000=2\%$.` },
      { p: '20,000 motor neurons are born; half die. How many survive?', hint: 'Half.', num: 10000, tol: 0, why: '10,000.' },
    ],
    qs: [
      nq('application', 'Exponential gradient, length scale 500 μm, growth cone 10 μm. Exact fractional difference 1 − e^{−w/L} (as a percentage)?', 1.98, 0.02, r`$1-e^{-0.02}=0.0198=1.98\%$.`, 'Gradient sensing'),
      nq('application', 'An axon grows 1 mm per day toward a target 25 mm away. Days to arrive?', 25, 0, r`$25/1=25$ days.`, 'Axon growth'),
      nq('application', 'A ganglion produces 30,000 neurons and the target supports 12,000. What percentage die?', 60, 0, r`$18{,}000/30{,}000=60\%$.`, 'Neurotrophic competition'),
      mc('concept', 'Why don’t commissural axons cross back after crossing the midline?', [
        ['They raise Robo, so Slit at the midline repels them', 'Correct.'],
        ['They lose all receptors', 'They switch receptors.'],
        ['Netrin attracts them more strongly afterwards', 'Their netrin response falls.'],
        ['The midline closes', 'It does not.'],
      ], 'Receptor switching after crossing.', 'Midline crossing'),
      mc('transfer', 'Adding extra target tissue to a chick embryo’s limb bud leads to more surviving sensory and motor neurons. Why?', [
        ['More target means more trophic factor, so more neurons survive', 'Correct.'],
        ['The extra tissue makes new neurons', 'Survival, not production, changes.'],
        ['Axons grow faster in bigger limbs', 'Speed is not the issue.'],
        ['Fewer neurons are born', 'The opposite outcome.'],
      ], 'Neurotrophic hypothesis.', 'Neurotrophins'),
      mc('interpretation', 'Rotating a frog’s eye 180° after cutting the optic nerve makes it strike in the wrong direction for food after regeneration. What does this support?', [
        ['Axons return to their original targets using fixed molecular labels', 'Correct: Sperry’s chemoaffinity.'],
        ['Axons connect at random and learn', 'Then behaviour would correct itself.'],
        ['The optic nerve did not regrow', 'The frog responds to visual stimuli.'],
        ['The brain rotated too', 'It did not.'],
      ], 'Hard-wired targeting by labels.', 'Topographic maps', 3),
    ],
  },
  {
    id: 'neuro-u6-6-3',
    title: 'Critical Periods',
    core: r`A **critical period** is a window in development when experience has an unusually strong and lasting effect on circuits.

**Ocular dominance.** In V1, layer 4 inputs from the two eyes are segregated into **ocular dominance columns**, and most upper-layer cells respond to both eyes. Hubel and Wiesel closed one eye of kittens:
- During the critical period (in cats roughly from the fourth week to about three months), even a few days of closure shifted most cells to respond only to the open eye, and the columns of the open eye widened. The closed eye became functionally blind, despite a normal retina.
- The same closure in adults had little effect.
- Closing **both** eyes caused much less shift than closing one, showing that the eyes **compete**: what matters is the **difference** in activity.

**Mechanism.** Hebbian competition: inputs that fire together with the postsynaptic cell are strengthened; out-of-step inputs weaken. The window opens when inhibitory (parvalbumin-expressing GABA) circuits mature and closes as brakes appear, such as perineuronal nets and myelin-associated molecules. Removing some brakes in adult animals can partly reopen plasticity.

**In humans.** **Amblyopia** (“lazy eye”) arises when one eye gives a blurred or misaligned image in childhood (strabismus, unequal focus, cataract). It is treated by correcting the eye and patching or blurring the good eye, which works best when done early. Congenital cataracts must be removed early for good vision.

**Other systems.** Songbirds learn their song in a sensitive period; humans learn the sounds of a language most easily in infancy and childhood.`,
    terms: [
      ['Critical period', 'A developmental window in which experience has strong, lasting effects on circuitry.'],
      ['Ocular dominance', 'The relative strength of input from each eye to a cortical cell.'],
      ['Monocular deprivation', 'Closing or blurring one eye to test effects on visual development.'],
      ['Amblyopia', 'Reduced vision in an eye without a structural cause, due to abnormal early visual experience.'],
    ],
    math: [[r`\text{ODI}=\frac{R_c-R_i}{R_c+R_i}`, 'Ocular dominance index: +1 contralateral only, −1 ipsilateral only, 0 balanced.']],
    example: {
      title: 'Measuring dominance',
      q: 'A V1 cell fires 30 spikes to the contralateral eye and 10 to the ipsilateral eye. Ocular dominance index?',
      a: r`$(30-10)/(30+10)=0.5$: mainly but not fully contralateral.`,
    },
    pitfall: ['Critical periods close completely, so adults cannot change.', 'Plasticity declines but does not vanish: adult learning, recovery after injury and some amblyopia training show residual plasticity.'],
    extension: ['Reverse suture', 'If the closed eye is reopened and the other closed while still in the critical period, dominance swings back. After the period ends, the shift is mostly permanent. This timing dependence is the defining feature of a critical period.'],
    checks: [
      { p: 'R_c = 20, R_i = 20. ODI?', hint: 'Balanced.', num: 0, tol: 0, why: '0.' },
      { p: 'R_c = 0, R_i = 15. ODI?', hint: 'Only ipsilateral.', num: -1, tol: 0, why: '−1.' },
    ],
    qs: [
      nq('application', 'A cell gives 36 spikes to the contralateral eye and 12 to the ipsilateral. ODI?', 0.5, 0, r`$(36-12)/48=0.5$.`, 'Ocular dominance'),
      nq('application', 'Before deprivation 20% of cells respond only to the left eye; after left-eye closure 2% do. By what factor did that group shrink?', 10, 0, r`$20/2=10$.`, 'Monocular deprivation'),
      nq('application', 'A critical period runs from week 4 to week 12. How many weeks long is it?', 8, 0, r`$12-4=8$ weeks.`, 'Timing'),
      mc('concept', 'Why does closing both eyes shift dominance less than closing one?', [
        ['The eyes compete; balanced loss leaves no winner', 'Correct.'],
        ['Visual cortex needs no input', 'It needs input to mature normally.'],
        ['Both eyes still see through the lids equally well', 'Not the reason.'],
        ['Binocular closure enhances vision', 'It does not.'],
      ], 'Competition depends on activity differences.', 'Competition'),
      mc('transfer', 'A 3-year-old has a strongly turned eye. Why do doctors act early?', [
        ['Treatment such as patching works best during the sensitive period', 'Correct.'],
        ['The eye muscles stop growing at 3', 'Not the reason.'],
        ['Adults cannot see with either eye', 'False.'],
        ['Early treatment changes the retina’s genes', 'The issue is cortical.'],
      ], 'The cortex is most plastic early.', 'Amblyopia'),
      mc('interpretation', 'Brief monocular deprivation in an adult rat shifts dominance only after a drug that reduces inhibition. What does this suggest?', [
        ['Mature inhibition helps close the critical period, and reducing it can partly reopen plasticity', 'Correct.'],
        ['Inhibition is irrelevant to plasticity', 'The result shows otherwise.'],
        ['Adult cortex has no synapses', 'It has many.'],
        ['The drug makes new eyes', 'No.'],
      ], 'Brakes on plasticity can be released.', 'Critical-period mechanisms', 3),
    ],
  },
  {
    id: 'neuro-u6-6-4',
    title: 'Synaptic Plasticity and Learning',
    core: r`**Short-term plasticity** lasts milliseconds to minutes:
- **Facilitation**: residual Ca²⁺ in the terminal makes a second spike release more (paired-pulse ratio above 1).
- **Depression**: vesicle depletion makes it release less.

**Long-term plasticity in a simple animal.** Kandel studied the gill-withdrawal reflex of *Aplysia*. **Sensitisation** works through serotonin, cAMP and PKA, which increase transmitter release; short-term memory changes existing proteins, while long-term memory needs **CREB**-driven gene expression and new synapses.

**LTP.** Bliss and Lømo (1973) found that a brief high-frequency burst to hippocampal inputs strengthens the synapses for hours or longer. At CA1 synapses LTP is:
- **Input-specific**: only the stimulated synapses change.
- **Associative**: a weak input is strengthened if active together with a strong one.
- Dependent on the **NMDA receptor**, a **coincidence detector**: glutamate binding plus enough depolarisation to expel Mg²⁺. Ca²⁺ then enters and activates **CaMKII**, which adds AMPA receptors to the synapse. Late LTP requires new proteins.

**LTD.** Low-frequency stimulation gives a modest, prolonged Ca²⁺ rise that activates phosphatases and removes AMPA receptors.

**Timing.** In **spike-timing-dependent plasticity (STDP)** a presynaptic spike shortly **before** a postsynaptic spike strengthens the synapse; the reverse order weakens it, with effects fading over tens of milliseconds:
$$\Delta w=A_+e^{-\Delta t/\tau_+}\ (\Delta t>0),\qquad \Delta w=-A_-e^{\Delta t/\tau_-}\ (\Delta t<0).$$
This realises Hebb’s rule: cells that fire together, wire together.

**Links to learning.** Blocking NMDA receptors in the hippocampus impairs rats in the Morris water maze, a spatial memory task; learning in amygdala fear circuits is accompanied by LTP-like changes. These support, but do not prove, that LTP-like plasticity stores memories.`,
    terms: [
      ['Long-term potentiation (LTP)', 'A lasting increase in synaptic strength after patterned activity.'],
      ['NMDA receptor', 'A glutamate receptor blocked by Mg²⁺ at rest that admits Ca²⁺ when depolarised.'],
      ['STDP', 'Plasticity whose sign depends on the order and timing of pre- and postsynaptic spikes.'],
      ['Paired-pulse ratio', 'The size of a second response divided by the first.'],
    ],
    math: [[r`\Delta w=A_+e^{-\Delta t/\tau_+}`, 'STDP for pre-before-post timing.']],
    example: {
      title: 'STDP window',
      q: r`$A_+=1\%$, $\tau_+=20$ ms. A presynaptic spike leads the postsynaptic spike by 10 ms. Change in weight?`,
      a: r`$1\%\times e^{-0.5}\approx0.61\%$ increase. At 40 ms it would be only $0.14\%$.`,
    },
    pitfall: ['LTP is the same thing as memory.', 'LTP is a cellular mechanism that is a strong candidate for storing some memories; memory also involves systems-level processes, many synapse types and other forms of plasticity.'],
    extension: ['Silent synapses', 'Some young synapses have only NMDA receptors. At rest Mg²⁺ blocks them, so they transmit nothing; after LTP adds AMPA receptors, they “wake up”. This is one way LTP can increase synaptic strength.'],
    checks: [
      { p: 'Second EPSP 2.8 mV, first 2.0 mV. Paired-pulse ratio?', hint: 'Divide.', num: 1.4, tol: 0, why: 'Facilitation, 1.4.' },
      { p: 'AMPA receptors go from 20 to 30 at a synapse. Factor by which the EPSP grows (if proportional)?', hint: 'Ratio.', num: 1.5, tol: 0, why: '1.5.' },
    ],
    qs: [
      nq('application', 'A_+ = 1%, τ = 20 ms, pre leads post by 10 ms. Weight change (%)?', 0.607, 0.005, r`$e^{-0.5}=0.607$.`, 'STDP'),
      nq('application', 'A_− = 1.05%, τ = 20 ms, post leads pre by 20 ms. Weight change (%)?', -0.386, 0.005, r`$-1.05e^{-1}\approx-0.386\%$.`, 'STDP'),
      nq('application', 'EPSP slope rises from 1.2 to 1.8 mV/ms after tetanus. Percentage potentiation?', 50, 0.1, r`$0.6/1.2=50\%$.`, 'LTP'),
      mc('concept', 'Why is the NMDA receptor called a coincidence detector?', [
        ['It needs both glutamate and postsynaptic depolarisation to pass current', 'Correct.'],
        ['It opens whenever glutamate binds', 'Mg²⁺ blocks it at rest.'],
        ['It detects two transmitters at once', 'It needs glutamate (and glycine) plus voltage.'],
        ['It only opens at night', 'No.'],
      ], 'Ligand plus voltage.', 'NMDA receptor'),
      mc('transfer', 'A drug blocks NMDA receptors in the hippocampus during training in a water maze. What do you expect?', [
        ['Poorer learning of the platform’s location', 'Correct.'],
        ['Better learning', 'The opposite.'],
        ['Rats cannot swim', 'Motor function is largely spared.'],
        ['No effect on any learning', 'Spatial learning is affected.'],
      ], 'NMDA-dependent plasticity supports spatial learning.', 'Learning'),
      mc('interpretation', 'Strong stimulation of pathway S alone potentiates S. Weak stimulation of W alone does nothing. Weak W paired with strong S potentiates both, but unpaired pathway U does not change. Which properties are shown?', [
        ['Associativity and input specificity', 'Correct.'],
        ['Only short-term facilitation', 'The change lasts.'],
        ['Global strengthening of all synapses', 'U does not change.'],
        ['LTD', 'All changes are increases.'],
      ], 'Classic CA1 LTP properties.', 'LTP properties', 3),
    ],
  },
];
