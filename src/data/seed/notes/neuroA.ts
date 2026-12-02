import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Neuroscience Units 1 and 2: foundations and neuronal signalling.
 * Body temperature 37 °C gives RT/F = 26.73 mV (61.5 mV per tenfold ratio for
 * a monovalent ion). Textbook mammalian concentrations (mM, out/in):
 * K⁺ 5/140, Na⁺ 145/12, Cl⁻ 110/10, Ca²⁺ 2/0.0001.
 */
export const neuroA: NoteSpec[] = [
  /* ---------------- Unit 1: Foundations ---------------- */
  {
    id: 'neuro-u1-1-1',
    title: 'History and Methods of Neuroscience',
    core: r`Neuroscience asks how the nervous system produces behaviour and experience. Its history is a series of new methods, each showing something the last could not.

**Landmarks.**
- **Galvani (1790s)** showed that frog nerves and muscles respond to electricity; **Helmholtz (1850)** timed the nerve impulse and found it slow, tens of metres per second, so it is not instantaneous like a current in a wire.
- **Golgi’s silver stain** blackened a few whole cells at random. **Ramón y Cajal** used it to argue that the brain is built from separate cells, the **neuron doctrine**, against Golgi’s idea of a continuous net. The electron microscope later confirmed the gap at the synapse.
- **Broca (1861)** and **Wernicke (1874)** tied language deficits to damage in specific places, founding **localisation of function**.
- **Hodgkin and Huxley (1952)** explained the action potential with ion currents; **Katz** showed that transmitter is released in packets.

**Methods today, and what each can show.**
- **Electrophysiology**: microelectrodes record single cells with sub-millisecond timing; **patch clamp** records one ion channel.
- **EEG and MEG** record the summed activity of millions of cortical neurons through the skull: millisecond timing, centimetre-scale location.
- **fMRI** measures the blood-oxygen (BOLD) signal: millimetre location, but the blood response lags activity by several seconds.
- **Lesions** (in patients or animals) test whether a region is **necessary**; **stimulation** (TMS, optogenetics) tests whether activity is **sufficient** or causal.
- **Optogenetics** puts light-gated channels in genetically chosen cells, so a flash turns that cell type on or off.

No method sees everything. A recording shows correlation; only an intervention shows that a region is needed.`,
    terms: [
      ['Neuron doctrine', 'The nervous system is made of discrete cells that touch at synapses rather than fusing into a net.'],
      ['Localisation of function', 'The idea that particular functions depend on particular brain regions.'],
      ['BOLD signal', 'The blood-oxygen-level-dependent signal measured by fMRI; an indirect, delayed index of neural activity.'],
      ['Optogenetics', 'Using genetically targeted light-sensitive channels to switch chosen neurons on or off.'],
    ],
    math: [[r`v=\frac{d}{t}`, 'Conduction velocity from a distance and a delay, as Helmholtz measured it.']],
    example: {
      title: 'Helmholtz’s frog nerve',
      q: 'Stimulating a frog nerve at two points 5.4 cm apart changed the muscle’s response time by 2.0 ms. What conduction velocity does that give?',
      a: r`$v=0.054\ \text{m}/0.0020\ \text{s}=27$ m/s, far slower than electricity in a wire.`,
    },
    pitfall: ['An fMRI study showing that a region “lights up” proves that the region is needed for the task.', 'Imaging shows activity that goes with the task. To show a region is needed you must disrupt it (a lesion, TMS or optogenetic silencing) and see the task fail.'],
    extension: ['Choosing a method', 'Methods trade resolution in space against resolution in time and against invasiveness. A single-unit electrode sees one cell at microsecond timing; fMRI sees the whole brain at the scale of seconds and millimetres. Good studies often combine two, for example fMRI to find a region and TMS to test it.'],
    checks: [
      { p: 'A nerve impulse covers 0.30 m in 10 ms. Speed (m/s)?', hint: r`$v=d/t$.`, num: 30, tol: 0.5, why: r`$0.30/0.010=30$ m/s.` },
      { p: 'To record a 40 Hz brain rhythm without aliasing, what is the lowest sampling rate (Hz)?', hint: 'Nyquist: more than twice the frequency.', num: 80, tol: 0, why: r`$2\times40=80$ Hz; in practice you sample well above it.` },
    ],
    qs: [
      nq('application', 'The adult brain uses about 20 W and has about 86 billion neurons. Roughly how much power is that per neuron, in picowatts?', 233, 5, r`$20/(8.6\times10^{10})\approx2.3\times10^{-10}$ W $=233$ pW (glia share this budget, so it is an upper bound).`, 'Energy budget'),
      nq('application', 'A brain of 1.4 kg sits in a 70 kg body. What percentage of body mass is that?', 2.0, 0.05, r`$1.4/70=0.02=2.0\%$, yet it uses about 20% of resting energy.`, 'Energy budget'),
      nq('application', 'The BOLD response peaks about 5 s after a brief burst of activity. If neurons fired at t = 12 s, when would the BOLD peak appear (s)?', 17, 0.5, r`$12+5=17$ s. The lag is why fMRI cannot resolve events tens of milliseconds apart.`, 'fMRI timing'),
      mc('concept', 'Which method best tests whether a brain region is necessary for a behaviour?', [
        ['Temporarily silencing the region and checking whether the behaviour fails', 'Correct: an intervention tests necessity.'],
        ['Recording more neurons in the region during the behaviour', 'Recording shows correlation only.'],
        ['Measuring the region’s BOLD signal at higher field strength', 'Better imaging is still correlational.'],
        ['Counting the neurons in the region', 'Anatomy alone does not show function.'],
      ], 'Necessity needs a loss-of-function test.', 'Correlation and causation'),
      mc('transfer', 'A researcher wants to know whether a word is recognised within 200 ms of appearing. Which method suits best?', [
        ['EEG or MEG, which resolve milliseconds', 'Correct.'],
        ['fMRI, which resolves millimetres', 'Its blood signal is seconds slow.'],
        ['A lesion study', 'Lesions do not time a process.'],
        ['Post-mortem staining', 'Gives no timing at all.'],
      ], 'Match the method’s temporal resolution to the question.', 'Choosing methods'),
      mc('interpretation', 'Patients with damage to one area cannot name tools but can name animals; other patients show the reverse. What does this double dissociation suggest?', [
        ['The two abilities depend at least partly on different neural systems', 'Correct.'],
        ['The two abilities rely on exactly the same circuit', 'Then the same damage would impair both.'],
        ['Naming is not a brain function', 'The deficits follow brain damage.'],
        ['One patient group is simply less careful', 'A double dissociation rules out a single difficulty scale.'],
      ], 'A double dissociation is strong evidence for separable systems.', 'Lesion logic', 3),
    ],
  },
  {
    id: 'neuro-u1-1-2',
    title: 'Organisation of the Nervous System',
    core: r`The nervous system has two parts:
- The **central nervous system (CNS)**: the brain and spinal cord, protected by bone, meninges and cerebrospinal fluid.
- The **peripheral nervous system (PNS)**: nerves and ganglia outside them. It carries **afferent** (sensory) signals in and **efferent** (motor) signals out.

The PNS divides by target:
- **Somatic**: skeletal muscle and the senses of skin, muscle and joints; mostly voluntary.
- **Autonomic (visceral motor)**: heart, smooth muscle and glands. It has a **sympathetic** division (“fight or flight”; thoracolumbar outflow) and a **parasympathetic** division (“rest and digest”; craniosacral outflow, much of it in the vagus nerve), plus the **enteric** nervous system of the gut.

**Nerves.** There are **12 pairs of cranial nerves** and **31 pairs of spinal nerves**: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral and 1 coccygeal. Each spinal nerve joins a **dorsal root** (sensory; cell bodies in the dorsal root ganglion) and a **ventral root** (motor).

**Circuits.** Information flows through **neural circuits**: afferent neurons, **interneurons** that process locally, and efferent neurons. The simplest example is the knee-jerk reflex. Circuits combine into **systems** (sensory, motor, associational) that share a job.

**Grey and white matter.** Grey matter is rich in cell bodies and synapses (the cortex, nuclei, the inner butterfly of the spinal cord). White matter is myelinated axons in **tracts**.`,
    terms: [
      ['Afferent / efferent', 'Carrying signals toward / away from the CNS.'],
      ['Autonomic nervous system', 'The visceral motor system: sympathetic, parasympathetic and enteric divisions.'],
      ['Ganglion', 'A cluster of neuron cell bodies outside the CNS.'],
      ['Tract', 'A bundle of axons within the CNS (a nerve is the PNS equivalent).'],
    ],
    math: [[r`2\times(8+12+5+5+1)=62`, 'Spinal nerves: 31 pairs.']],
    example: {
      title: 'Where is the damage?',
      q: 'A patient loses all sensation in one strip of skin but keeps full strength in the muscles there. Is the damage more likely in a dorsal or ventral root?',
      a: 'The dorsal root: it carries the sensory fibres. The ventral root carries the motor fibres, which are spared.',
    },
    pitfall: ['The sympathetic and parasympathetic divisions are simple opposites everywhere.', 'Many organs get both and they often oppose each other (heart rate), but some get only one (most blood vessels are sympathetic only) and in some functions they cooperate (sexual function).'],
    extension: ['The enteric nervous system', 'The gut wall holds roughly as many neurons as the spinal cord. It can run peristalsis on its own, which is why it is sometimes called a third division of the autonomic system.'],
    checks: [
      { p: 'How many individual cranial nerves (both sides) are there?', hint: '12 pairs.', num: 24, tol: 0, why: r`$12\times2=24$.` },
      { p: 'How many pairs of lumbar spinal nerves?', hint: '8 C, 12 T, 5 L, 5 S, 1 Co.', num: 5, tol: 0, why: 'Five lumbar pairs.' },
    ],
    qs: [
      nq('concept', 'How many spinal nerves are there in total (counting each side)?', 62, 0, r`31 pairs: $2\times31=62$.`, 'Spinal nerves'),
      nq('application', 'A reflex arc has a sensory path of 0.5 m and a motor path of 0.5 m, both conducting at 50 m/s, plus 1 ms of central delay. What is the total reflex time (ms)?', 21, 0.5, r`$1.0\ \text{m}/50\ \text{m/s}=20$ ms, plus 1 ms $=21$ ms.`, 'Reflex timing'),
      nq('application', 'Of the 31 spinal nerve pairs, what fraction are thoracic? Give a decimal.', 0.387, 0.005, r`$12/31\approx0.387$.`, 'Spinal nerves'),
      mc('concept', 'Which division of the nervous system mainly speeds the heart and widens the pupils in an emergency?', [
        ['The sympathetic division', 'Correct.'],
        ['The parasympathetic division', 'It slows the heart and narrows the pupils.'],
        ['The somatic motor system', 'It controls skeletal muscle.'],
        ['The enteric nervous system', 'It controls the gut.'],
      ], 'Sympathetic activation prepares for action.', 'Autonomic divisions'),
      mc('transfer', 'A drug blocks muscarinic receptors at parasympathetic targets. What would you expect at the heart?', [
        ['A faster heart rate, because vagal slowing is removed', 'Correct.'],
        ['A slower heart rate', 'That would follow from stronger parasympathetic action.'],
        ['No change, since the heart has no autonomic input', 'It has both divisions.'],
        ['Paralysis of skeletal muscle', 'Skeletal muscle uses nicotinic receptors.'],
      ], 'At rest the vagus slows the heart; blocking it speeds the heart.', 'Autonomic control'),
      mc('interpretation', 'After cutting the vagus nerves, an animal’s resting heart rate rises from 70 to 100 beats per minute. What does this show?', [
        ['At rest, parasympathetic input holds the heart below its intrinsic rate', 'Correct.'],
        ['The heart needs the vagus to beat at all', 'It beats faster without it.'],
        ['The sympathetic system was cut', 'The vagus is parasympathetic.'],
        ['The heart is under somatic control', 'Heart muscle is autonomic.'],
      ], 'Removing a brake reveals how hard it was pressing.', 'Autonomic tone', 3),
    ],
  },
  {
    id: 'neuro-u1-1-3',
    title: 'Neurons and Glia',
    core: r`**Neurons** are specialised for fast signalling. A typical neuron has:
- **Dendrites**: branches that receive most synaptic input.
- A **cell body (soma)** with the nucleus and most protein synthesis.
- An **axon** that starts at the **axon initial segment**, where action potentials begin, and ends in **terminals** that release transmitter.

Neurons are classed by shape (**multipolar**, **bipolar**, **pseudounipolar** like sensory neurons), by role (sensory, motor, interneuron) and by transmitter (glutamatergic, GABAergic and so on).

Proteins are made in the soma and carried down the axon by **axonal transport** along microtubules: **fast** transport (vesicles and organelles, about 200 to 400 mm per day, driven by kinesin outward and dynein inward) and **slow** transport (cytoskeleton and soluble proteins, about 0.2 to 8 mm per day).

**Glia** are about as numerous as neurons in the human brain. They:
- **Astrocytes**: take up transmitter and K⁺, supply metabolites, help form the blood–brain barrier and regulate synapses.
- **Oligodendrocytes** (CNS) and **Schwann cells** (PNS): wrap axons in **myelin**. One oligodendrocyte myelinates segments of many axons; one Schwann cell myelinates one segment of one axon.
- **Microglia**: the brain’s immune cells; they also prune synapses during development.
- **Ependymal cells** line the ventricles; radial glia guide migrating neurons in development.`,
    terms: [
      ['Axon initial segment', 'The stretch of axon near the soma with a high density of Na⁺ channels, where action potentials start.'],
      ['Axonal transport', 'Movement of materials along axonal microtubules by motor proteins.'],
      ['Astrocyte', 'Star-shaped glia that regulate the chemical environment and synapses.'],
      ['Myelin', 'Layers of glial membrane wrapped around an axon, which insulate it and speed conduction.'],
    ],
    math: [[r`t=\frac{L}{v_{\text{transport}}}`, 'Time for material to travel an axon of length L.']],
    example: {
      title: 'Feeding a long axon',
      q: 'A motor neuron’s axon runs 1.0 m from the spinal cord to the foot. How long does fast transport at 400 mm/day take, and slow transport at 1 mm/day?',
      a: r`Fast: $1000/400=2.5$ days. Slow: $1000/1=1000$ days, nearly three years. That is why axon repair after injury is so slow.`,
    },
    pitfall: ['Glia outnumber neurons ten to one.', 'Careful cell counts in humans give a ratio close to one to one overall, varying by region. The “ten to one” figure was never well supported.'],
    extension: ['The tripartite synapse', 'Astrocyte processes wrap many synapses. They clear glutamate, respond to it with calcium signals and release substances that can change transmission, so many researchers treat the synapse as three-part: presynaptic, postsynaptic and glial.'],
    checks: [
      { p: 'Fast transport at 300 mm/day: how many days to cover 0.6 m?', hint: r`$t=L/v$.`, num: 2, tol: 0.01, why: r`$600/300=2$ days.` },
      { p: 'One Schwann cell myelinates how many internodes?', hint: 'Compare with oligodendrocytes.', num: 1, tol: 0, why: 'One segment of one axon.' },
    ],
    qs: [
      nq('application', 'Slow axonal transport moves at 2 mm per day. How many days does it take to cover a 0.5 m sciatic axon?', 250, 1, r`$500/2=250$ days.`, 'Axonal transport'),
      nq('application', 'A regenerating axon grows about 1 mm per day. An injury is 30 cm from a muscle. About how many days until reinnervation?', 300, 1, r`$300\ \text{mm}/1\ \text{mm/day}=300$ days.`, 'Regeneration'),
      nq('application', 'If the human brain has about 86 billion neurons and a similar number of glia, roughly how many cells is that in total (in billions)?', 172, 5, r`$86+86\approx172$ billion; the ratio is close to one to one.`, 'Cell numbers'),
      mc('concept', 'Which glial cell myelinates axons in the spinal cord?', [
        ['Oligodendrocyte', 'Correct: CNS myelin.'],
        ['Schwann cell', 'That is the PNS.'],
        ['Microglia', 'Immune cells.'],
        ['Astrocyte', 'Not a myelinating cell.'],
      ], 'Spinal cord is CNS.', 'Glia'),
      mc('transfer', 'In multiple sclerosis the immune system attacks CNS myelin, while Guillain–Barré syndrome attacks peripheral myelin. Which cell type is the target in each?', [
        ['Oligodendrocyte myelin in MS; Schwann cell myelin in Guillain–Barré', 'Correct.'],
        ['Schwann cells in MS; oligodendrocytes in Guillain–Barré', 'Reversed.'],
        ['Astrocytes in both', 'Astrocytes do not make myelin.'],
        ['Neuronal cell bodies in both', 'The primary target is myelin.'],
      ], 'Match the myelinating cell to the division.', 'Demyelinating disease'),
      mc('interpretation', 'A toxin that blocks microtubule assembly makes axon terminals run short of synaptic vesicle proteins within days. What best explains this?', [
        ['Fast axonal transport along microtubules is needed to supply the terminals', 'Correct.'],
        ['Terminals make all their own proteins', 'Most proteins are made in the soma.'],
        ['The toxin blocks the action potential', 'The effect is on supply, not signalling.'],
        ['Microtubules are only in dendrites', 'Axons are full of them.'],
      ], 'Terminals depend on delivery from the soma.', 'Axonal transport', 3),
    ],
  },
  {
    id: 'neuro-u1-1-4',
    title: 'Neuroanatomy Overview',
    core: r`**Directions.** In the brain, **rostral** (anterior) means toward the nose and **caudal** (posterior) toward the back; **dorsal** (superior) is up and **ventral** (inferior) down. Sections are **coronal**, **sagittal** or **horizontal (axial)**.

**Major subdivisions**, from bottom to top:
- **Spinal cord**: grey matter with dorsal (sensory) and ventral (motor) horns, surrounded by ascending and descending white-matter tracts.
- **Brainstem**: **medulla** (breathing, heart rate), **pons** and **midbrain**. It holds most cranial nerve nuclei and passes all traffic between cord and brain.
- **Cerebellum**: coordinates movement and motor learning.
- **Diencephalon**: the **thalamus**, the relay to cortex for almost every sense, and the **hypothalamus**, which controls hormones and drives.
- **Cerebral hemispheres**: the **cortex**, plus deep structures (basal ganglia, hippocampus, amygdala).

**The cortex** is a folded sheet 2 to 4 mm thick. The **central sulcus** separates the **frontal lobe** (motor, planning) from the **parietal lobe** (touch, space); the **lateral (Sylvian) fissure** borders the **temporal lobe** (hearing, memory, objects); the **occipital lobe** at the back is visual. Most neocortex has six layers. **Brodmann** numbered areas by their cell layers: area 4 is primary motor cortex, area 17 primary visual cortex, areas 44–45 Broca’s area.

**Support.** Four **ventricles** hold cerebrospinal fluid (CSF), made by the choroid plexus at about 500 mL per day; the total volume is about 150 mL, so it turns over several times a day. Three **meninges** (dura, arachnoid, pia) wrap the CNS. The brain receives about 15% of cardiac output.`,
    terms: [
      ['Thalamus', 'The relay and gating station between subcortical structures and cortex.'],
      ['Hypothalamus', 'A small region below the thalamus that controls the pituitary, autonomic output and drives.'],
      ['Central sulcus', 'The groove separating frontal from parietal lobes; motor cortex lies in front of it, touch cortex behind.'],
      ['Ventricles', 'Fluid-filled cavities in the brain containing cerebrospinal fluid.'],
    ],
    math: [[r`\text{turnover}=\frac{\text{production per day}}{\text{volume}}`, 'How many times CSF is replaced each day.']],
    example: {
      title: 'Locating a stroke',
      q: 'A patient suddenly cannot move the right hand and has trouble producing speech, but understands well. Which hemisphere and lobe are most likely involved?',
      a: 'Left frontal lobe: the hand area of left primary motor cortex (movement crosses over) and nearby Broca’s area for speech production.',
    },
    pitfall: ['The left brain controls the left side of the body.', 'Most motor and sensory pathways cross the midline, so the left hemisphere controls and feels the right side.'],
    extension: ['Why fold the cortex?', 'Folding fits a sheet of about 0.2 m² into the skull and keeps connected areas close. Species with larger brains generally have more folding, though the relation is not exact.'],
    checks: [
      { p: 'CSF: 150 mL volume, 450 mL produced per day. Turnovers per day?', hint: 'Divide production by volume.', num: 3, tol: 0.01, why: r`$450/150=3$.` },
      { p: 'Brodmann area number of primary visual cortex?', hint: 'Occipital lobe.', num: 17, tol: 0, why: 'Area 17 (V1, striate cortex).' },
    ],
    qs: [
      nq('application', 'Cardiac output is 5.0 L/min and the brain receives 15% of it. What is cerebral blood flow (mL/min)?', 750, 5, r`$0.15\times5000=750$ mL/min.`, 'Blood supply'),
      nq('application', 'CSF is produced at 500 mL/day with a total volume of 150 mL. How many hours on average does one volume last?', 7.2, 0.1, r`Turnover $=500/150=3.33$ per day, so $24/3.33=7.2$ h.`, 'CSF'),
      nq('application', 'Cortex is about 2.5 mm thick with about 0.19 m² of surface (both hemispheres). Estimate its volume in cm³.', 475, 10, r`$0.19\ \text{m}^2=1900\ \text{cm}^2$; $1900\times0.25\ \text{cm}=475$ cm³.`, 'Cortical sheet'),
      mc('concept', 'Which structure relays almost every sensory signal to the cortex?', [
        ['Thalamus', 'Correct (smell is the main exception).'],
        ['Hypothalamus', 'Controls hormones and drives.'],
        ['Cerebellum', 'Coordinates movement.'],
        ['Medulla', 'Controls breathing and heart rate.'],
      ], 'The thalamus is the gateway to cortex.', 'Brain regions'),
      mc('transfer', 'A tumour presses on the occipital lobe on one side. Which symptom is most likely?', [
        ['Loss of part of the visual field', 'Correct: occipital cortex is visual.'],
        ['Loss of hearing in both ears', 'Hearing is temporal and represented on both sides.'],
        ['Weakness of the leg', 'Motor cortex is frontal.'],
        ['Inability to swallow', 'A brainstem function.'],
      ], 'Map the lobe to its main function.', 'Lobes'),
      mc('interpretation', 'Damage to the medulla is often fatal, while a similar-sized cortical lesion may cause only a specific deficit. Why?', [
        ['The medulla holds the circuits for breathing and heart rate, and all cord–brain traffic passes through it', 'Correct.'],
        ['The cortex has no function', 'It has many specific ones.'],
        ['The medulla is larger', 'It is small.'],
        ['Cortical neurons regenerate quickly', 'They largely do not.'],
      ], 'Vital functions are concentrated in the brainstem.', 'Brainstem', 3),
    ],
  },

  /* ---------------- Unit 2: Neuronal Signalling ---------------- */
  {
    id: 'neuro-u2-2-1',
    title: 'Resting Membrane Potential',
    core: r`Inside a neuron at rest the voltage is about **−65 mV** relative to outside. Two things make it:
1. **Concentration gradients**, kept up by the **Na⁺/K⁺ pump**, which uses ATP to move 3 Na⁺ out and 2 K⁺ in. Inside there is much more K⁺; outside, more Na⁺ and Cl⁻.
2. **Selective permeability**: at rest the membrane is far more permeable to K⁺ than to Na⁺.

**Equilibrium for one ion.** K⁺ leaks out down its gradient, leaving negative charge behind. The growing voltage pulls K⁺ back. When the two balance, the ion is at equilibrium. The **Nernst equation** gives that voltage:
$$E_X=\frac{RT}{zF}\ln\frac{[X]_{\text{out}}}{[X]_{\text{in}}}.$$
At 37 °C, $RT/F=26.7$ mV, or $61.5\log_{10}$ for $z=1$. With typical values (mM): $E_K\approx-89$ mV, $E_{Na}\approx+67$ mV, $E_{Cl}\approx-64$ mV, $E_{Ca}\approx+132$ mV.

**More than one ion.** The **Goldman–Hodgkin–Katz (GHK)** equation weights each ion by its permeability:
$$V_m=\frac{RT}{F}\ln\frac{P_K[K]_o+P_{Na}[Na]_o+P_{Cl}[Cl]_i}{P_K[K]_i+P_{Na}[Na]_i+P_{Cl}[Cl]_o}.$$
With $P_K:P_{Na}:P_{Cl}=1:0.05:0.45$ it gives about −65 mV: close to $E_K$ but pulled up by the small Na⁺ leak.

Very few ions actually cross to set the potential; bulk concentrations hardly change. The pump’s direct contribution is only a few millivolts; its real job is keeping the gradients.`,
    terms: [
      ['Equilibrium (Nernst) potential', 'The voltage at which an ion’s electrical and chemical driving forces balance.'],
      ['Na⁺/K⁺ ATPase', 'The pump that moves 3 Na⁺ out and 2 K⁺ in per ATP.'],
      ['Permeability', 'How easily an ion crosses the membrane, set mainly by open channels.'],
      ['Driving force', r`$V_m-E_X$: how far the membrane is from an ion’s equilibrium.`],
    ],
    math: [
      [r`E_X=\frac{RT}{zF}\ln\frac{[X]_o}{[X]_i}`, 'Nernst equation.'],
      [r`V_m=\frac{RT}{F}\ln\frac{\sum P_c[C]_o+\sum P_a[A]_i}{\sum P_c[C]_i+\sum P_a[A]_o}`, 'GHK voltage equation (cations c, anions a).'],
    ],
    example: {
      title: 'Raising extracellular K⁺',
      q: 'Extracellular K⁺ rises from 5 to 20 mM (internal 140 mM). What happens to E_K at 37 °C?',
      a: r`$E_K=26.7\ln(20/140)\approx-52$ mV, up from −89 mV. The cell depolarises, which is why high blood K⁺ is dangerous for the heart.`,
    },
    pitfall: ['The resting potential exists because the pump moves more positive charge out than in.', 'The pump’s 3:2 ratio adds only a few millivolts. The resting potential comes mostly from K⁺ leaking down the gradient the pump built.'],
    extension: ['How few ions?', r`Charging 1 cm² of membrane ($C=1\ \mu\text{F/cm}^2$) by 65 mV takes $6.5\times10^{-8}$ C, about $4\times10^{11}$ ions: a tiny fraction of the K⁺ inside a cell. Concentrations stay essentially unchanged.`],
    checks: [
      { p: 'K⁺ is 10 times more concentrated inside than outside (z = 1, 37 °C). E_K in mV?', hint: r`$61.5\log_{10}(1/10)$.`, num: -61.5, tol: 0.3, why: r`$61.5\times(-1)=-61.5$ mV.` },
      { p: 'Vm = −70 mV and E_Na = +60 mV. Driving force Vm − E_Na (mV)?', hint: 'Subtract.', num: -130, tol: 0, why: r`$-70-60=-130$ mV: strongly inward for Na⁺.` },
    ],
    qs: [
      nq('application', 'With [Na⁺]out = 145 mM and [Na⁺]in = 12 mM, what is E_Na at 37 °C (mV)?', 66.6, 0.5, r`$26.73\ln(145/12)=26.73\times2.492\approx66.6$ mV.`, 'Nernst equation'),
      nq('application', 'With [Ca²⁺]out = 2 mM and [Ca²⁺]in = 0.1 μM, what is E_Ca at 37 °C (mV)?', 132.3, 1, r`$z=2$: $(26.73/2)\ln(2/0.0001)=13.36\times9.90\approx132$ mV.`, 'Nernst equation'),
      nq('application', 'Use GHK with P_K : P_Na : P_Cl = 1 : 0.05 : 0.45, K⁺ 5/140, Na⁺ 145/12, Cl⁻ 110/10 (out/in, mM) at 37 °C. Vm in mV?', -64.9, 0.5, r`Numerator $5+7.25+4.5=16.75$; denominator $140+0.6+49.5=190.1$; $26.73\ln(0.0881)\approx-64.9$ mV.`, 'GHK equation'),
      mc('concept', 'Why is the resting potential close to E_K rather than E_Na?', [
        ['At rest the membrane is much more permeable to K⁺', 'Correct.'],
        ['There is no Na⁺ outside the cell', 'There is plenty.'],
        ['The pump moves only K⁺', 'It moves both.'],
        ['K⁺ carries a larger charge', 'Both are +1.'],
      ], 'The most permeant ion dominates GHK.', 'Resting potential'),
      mc('transfer', 'Ouabain blocks the Na⁺/K⁺ pump. What happens to the resting potential over the next minutes to hours?', [
        ['It falls slowly toward zero as the gradients run down', 'Correct: a few mV drop at once, then slow decay.'],
        ['It instantly becomes zero', 'The gradients persist for a while.'],
        ['It becomes more negative', 'Losing the gradients depolarises.'],
        ['Nothing changes', 'The gradients depend on the pump.'],
      ], 'The pump maintains the gradients; leaks dissipate them.', 'Na⁺/K⁺ pump'),
      mc('interpretation', 'Plotting Vm against log[K⁺]out gives a slope of 61 mV per tenfold change at high K⁺, but a smaller slope at low K⁺. What explains the bend?', [
        ['At low K⁺ the small Na⁺ permeability matters more, pulling Vm away from E_K', 'Correct: GHK, not Nernst.'],
        ['The Nernst equation fails at low concentrations', 'It holds; the membrane is not purely K⁺-permeable.'],
        ['Temperature changes', 'It is held constant.'],
        ['Cl⁻ stops moving', 'Not the main reason.'],
      ], 'Hodgkin and Katz used exactly this curve to estimate the permeability ratio.', 'GHK equation', 3),
    ],
  },
  {
    id: 'neuro-u2-2-2',
    title: 'Action Potentials',
    core: r`An **action potential** is a brief, all-or-none reversal of the membrane potential that travels along the axon.

**The sequence.**
1. A depolarisation reaching **threshold** (about −55 mV) opens voltage-gated **Na⁺ channels**.
2. Na⁺ rushes in, depolarising further and opening more Na⁺ channels: **positive feedback**. Vm overshoots toward $E_{Na}$, peaking near +40 mV.
3. Within a millisecond the Na⁺ channels **inactivate**, and slower voltage-gated **K⁺ channels** open.
4. K⁺ flows out, **repolarising** the membrane and briefly **hyperpolarising** it toward $E_K$ (the undershoot).

**Hodgkin and Huxley (1952)** used the **voltage clamp** on the squid giant axon to measure the currents separately. Their model writes the current as conductances times driving forces:
$$C\frac{dV}{dt}=-g_{Na}(V-E_{Na})-g_K(V-E_K)-g_L(V-E_L)+I,$$
with $g_{Na}=\bar g_{Na}m^3h$ and $g_K=\bar g_Kn^4$. The gates $m$, $h$, $n$ relax toward voltage-dependent values.

**Refractory periods.** During the **absolute** refractory period (Na⁺ channels inactivated) no second spike is possible; during the **relative** period a stronger stimulus is needed. This caps the firing rate and makes spikes travel one way.

**Coding.** Every spike is about the same size, so stimulus strength is coded by **firing rate** and timing, not by spike height.`,
    terms: [
      ['Threshold', 'The voltage at which inward Na⁺ current outruns outward currents and a spike becomes inevitable.'],
      ['Inactivation', 'Closing of Na⁺ channels during maintained depolarisation, by a gate separate from activation.'],
      ['Voltage clamp', 'A circuit that holds Vm fixed and measures the current needed to do so.'],
      ['Refractory period', 'The time after a spike when another is impossible (absolute) or harder (relative).'],
    ],
    math: [
      [r`C\frac{dV}{dt}=-\sum_X g_X(V-E_X)+I`, 'Current balance in the Hodgkin–Huxley model.'],
      [r`f_{\max}\approx\frac{1}{t_{\text{refractory}}}`, 'Upper limit on firing rate.'],
    ],
    example: {
      title: 'How many Na⁺ ions per spike?',
      q: 'Membrane capacitance is 1 μF/cm². A spike changes Vm by 100 mV. How many Na⁺ ions per μm² must enter (at least)?',
      a: r`$Q=CV=10^{-6}\times0.1=10^{-7}$ C/cm². Divided by $1.602\times10^{-19}$ C: $6.2\times10^{11}$ ions/cm² $=6200$ ions per μm². Tiny compared with the Na⁺ already inside.`,
    },
    pitfall: ['A stronger stimulus makes a bigger action potential.', 'Spikes are all-or-none. A stronger stimulus makes spikes come sooner and more often.'],
    extension: ['Tetrodotoxin', 'Tetrodotoxin (from pufferfish) blocks voltage-gated Na⁺ channels, and tetraethylammonium blocks K⁺ channels. Hodgkin and Huxley’s current separation was later confirmed by applying these blockers, each removing one current.'],
    checks: [
      { p: 'Absolute refractory period 2 ms. Maximum firing rate (Hz)?', hint: r`$1/t$.`, num: 500, tol: 0, why: r`$1/0.002=500$ Hz.` },
      { p: 'At the peak Vm = +40 mV, E_Na = +60 mV. Driving force V − E_Na (mV)?', hint: 'Subtract.', num: -20, tol: 0, why: 'Still inward, but small: one reason the peak stops short of E_Na.' },
    ],
    qs: [
      nq('application', 'Membrane capacitance 1 μF/cm², spike amplitude 100 mV. Minimum Na⁺ ions per μm² that must enter?', 6242, 60, r`$Q=10^{-7}$ C/cm² $\div1.602\times10^{-19}=6.24\times10^{11}$ per cm² $=6240$ per μm².`, 'Charge per spike'),
      nq('application', r`A neuron has $\bar g_{K}=36$ mS/cm² and $n=0.5$. What is $g_K=\bar g_K n^4$ (mS/cm²)?`, 2.25, 0.01, r`$36\times0.5^4=36/16=2.25$ mS/cm².`, 'Hodgkin–Huxley gating'),
      nq('application', 'A Na⁺ conductance of 10 mS/cm² at Vm = −40 mV with E_Na = +60 mV. Current density (mA/cm²; inward negative)?', -1, 0.01, r`$I=g(V-E)=10\ \text{mS}\times(-100\ \text{mV})=-1$ mA/cm².`, 'Ohmic currents'),
      mc('concept', 'What ends the rising phase of the action potential?', [
        ['Na⁺ channel inactivation together with K⁺ channel opening', 'Correct.'],
        ['Running out of Na⁺ outside the cell', 'Concentrations barely change.'],
        ['The Na⁺/K⁺ pump speeding up', 'Too slow to shape a spike.'],
        ['Cl⁻ rushing in', 'Not the main mechanism.'],
      ], 'Inactivation and delayed K⁺ current repolarise.', 'Action potential'),
      mc('transfer', 'A scorpion toxin slows Na⁺ channel inactivation. How will the action potential change?', [
        ['It will be prolonged, with slower repolarisation', 'Correct.'],
        ['It will be abolished', 'Activation still works.'],
        ['It will be shorter', 'Less inactivation means longer depolarisation.'],
        ['It will be unchanged', 'Inactivation shapes the spike.'],
      ], 'Inactivation is one of the two brakes.', 'Channel toxins'),
      mc('interpretation', 'Under voltage clamp at 0 mV, the current is briefly inward then steadily outward. Adding tetrodotoxin removes the inward part only. What does this show?', [
        ['The early inward current is carried by Na⁺ channels; the later outward current by K⁺', 'Correct.'],
        ['Both currents use the same channel', 'TTX removes only one.'],
        ['The outward current is Na⁺', 'It persists without Na⁺ channels.'],
        ['Tetrodotoxin blocks K⁺ channels', 'It blocks Na⁺ channels.'],
      ], 'Pharmacological separation of currents.', 'Voltage clamp', 3),
    ],
  },
  {
    id: 'neuro-u2-2-3',
    title: 'Ion Channels',
    core: r`**Ion channels** are membrane proteins with a water-filled pore. They differ in what opens them:
- **Voltage-gated**: Na⁺, K⁺, Ca²⁺ and HCN channels, opened by changes in Vm.
- **Ligand-gated**: opened by a transmitter outside (AMPA, GABA_A) or a messenger inside (cGMP in photoreceptors).
- **Mechanically gated**: stretch or force (hair cells, touch receptors); **thermally gated** (TRP channels for heat and cold).

**Structure.** Voltage-gated K⁺ channels are four subunits around a central pore; Na⁺ and Ca²⁺ channels are one long protein with four similar domains. Each subunit or domain has six transmembrane segments; **S4** carries positive charges and moves with voltage, the **voltage sensor**. The pore loop forms the **selectivity filter**: in K⁺ channels, carbonyl oxygens are spaced to replace the water shell of K⁺ but not the smaller Na⁺, so K⁺ passes about 10,000 times more easily.

**Single channels.** The **patch clamp** (Neher and Sakmann) records currents of a few picoamperes as one channel flickers open and closed. Each opening is all-or-none; the macroscopic current is
$$I=N\,P_o\,i,\qquad i=\gamma\,(V-E),$$
where $N$ is the number of channels, $P_o$ the open probability and $\gamma$ the single-channel conductance. For voltage-gated channels $P_o$ follows a **Boltzmann** curve:
$$P_o=\frac{1}{1+e^{(V_{1/2}-V)/k}}.$$

**Channelopathies.** Mutations in channel genes cause diseases such as some epilepsies, periodic paralyses and cardiac long-QT syndromes.`,
    terms: [
      ['Selectivity filter', 'The narrowest part of the pore, which chooses which ion passes.'],
      ['Voltage sensor', 'The charged S4 segment that moves in the field and opens the gate.'],
      ['Single-channel conductance', r`$\gamma$, typically 5 to 100 pS.`],
      ['Open probability', r`$P_o$, the fraction of time a channel is open.`],
    ],
    math: [
      [r`i=\gamma(V-E)`, 'Single-channel current.'],
      [r`P_o=\frac{1}{1+e^{(V_{1/2}-V)/k}}`, 'Boltzmann activation curve.'],
    ],
    example: {
      title: 'One channel’s current',
      q: 'A Na⁺ channel of 20 pS is open at −20 mV with E_Na = +60 mV. What current flows?',
      a: r`$i=20\times10^{-12}\times(-0.080)=-1.6\times10^{-12}$ A $=-1.6$ pA, inward.`,
    },
    pitfall: ['A channel opens partway when the voltage is partway to threshold.', 'Each channel is either open or closed. Graded macroscopic currents come from changing the fraction of time channels spend open.'],
    extension: ['Why K⁺ but not Na⁺?', 'Na⁺ is smaller, so one might expect it to slip through any K⁺ pore. But Na⁺ holds its water shell more tightly, and the filter’s oxygens are too far apart to replace that shell for Na⁺. Shedding water costs Na⁺ more energy than it gains, so it stays out.'],
    checks: [
      { p: 'γ = 10 pS, V − E = −50 mV. Single-channel current (pA)?', hint: r`$i=\gamma(V-E)$.`, num: -0.5, tol: 0.01, why: r`$10\times10^{-12}\times(-0.05)=-0.5$ pA.` },
      { p: 'At V = V½, what is P_o?', hint: 'Exponent is zero.', num: 0.5, tol: 0, why: r`$1/(1+1)=0.5$.` },
    ],
    qs: [
      nq('application', 'Boltzmann activation with V½ = −40 mV and k = 6 mV. P_o at −30 mV?', 0.841, 0.005, r`$1/(1+e^{-10/6})=1/(1+0.189)\approx0.841$.`, 'Boltzmann curve'),
      nq('application', '1000 channels, P_o = 0.3, single-channel current −1.6 pA. Macroscopic current (pA)?', -480, 2, r`$I=NP_oi=1000\times0.3\times(-1.6)=-480$ pA.`, 'Macroscopic current'),
      nq('application', 'A single K⁺ channel carries +2 pA at Vm = 0 mV with E_K = −90 mV. Its conductance (pS)?', 22.2, 0.2, r`$\gamma=i/(V-E)=2\ \text{pA}/90\ \text{mV}\approx22.2$ pS.`, 'Single-channel conductance'),
      mc('concept', 'Which part of a voltage-gated channel senses voltage?', [
        ['The positively charged S4 segment', 'Correct.'],
        ['The selectivity filter', 'It chooses ions.'],
        ['The extracellular sugar chains', 'Not the sensor.'],
        ['The inactivation ball alone', 'It closes the pore after opening.'],
      ], 'Charges in S4 move with the field.', 'Channel structure'),
      mc('transfer', 'A mutation shifts a Na⁺ channel’s V½ for activation 10 mV more negative. What would you predict for neuronal excitability?', [
        ['Increased: channels open at smaller depolarisations', 'Correct; such mutations can cause seizures or pain syndromes.'],
        ['Decreased: channels open less', 'A negative shift means opening earlier.'],
        ['No change', 'Activation range sets threshold.'],
        ['The channel would conduct K⁺', 'Selectivity is unchanged.'],
      ], 'Shifting the activation curve changes threshold.', 'Channelopathies'),
      mc('interpretation', 'A patch recording shows a channel flicking between 0 and −2 pA, never in between. When depolarisation increases, the openings become more frequent. What do these data show?', [
        ['Single channels are all-or-none; voltage changes their open probability', 'Correct.'],
        ['Voltage increases the single-channel conductance', 'The open-level current stays the same.'],
        ['The channel is ligand-gated', 'It responds to voltage here.'],
        ['There are many channels in the patch', 'Only two levels appear.'],
      ], 'Gating changes P_o, not i.', 'Patch clamp', 3),
    ],
  },
  {
    id: 'neuro-u2-2-4',
    title: 'Propagation and Myelination',
    core: r`**Passive spread.** Current injected into an axon leaks out through the membrane as it flows along, so the voltage decays with distance:
$$V(x)=V_0\,e^{-x/\lambda},\qquad \lambda=\sqrt{\frac{r_m}{r_i}}=\sqrt{\frac{d\,R_m}{4R_i}},$$
where $r_m$ and $r_i$ are membrane and internal resistance per unit length. The **length constant** $\lambda$ is often under a millimetre, so passive spread alone cannot carry a signal far. In time, voltage changes with the **time constant** $\tau=R_mC_m$.

**Active propagation.** An action potential depolarises the next patch of axon past threshold, which fires its own spike. Refractoriness behind the spike keeps it moving forward.

**Speed.** Two ways to go faster:
- **Wider axons**: lower internal resistance. For unmyelinated axons, speed grows roughly as $\sqrt d$. The squid’s 0.5 mm giant axon conducts at about 20 m/s.
- **Myelin**: it raises membrane resistance and lowers capacitance, so current travels farther and charges less membrane. Spikes are regenerated only at the **nodes of Ranvier**, where Na⁺ channels cluster: **saltatory conduction**. Speed then grows roughly in proportion to diameter, about 6 m/s per μm of outer diameter.

**Fibre types** range from about 0.5 to 2 m/s (thin unmyelinated C fibres, slow pain and warmth) to about 80 to 120 m/s (thick myelinated Aα fibres, muscle sense and motor axons).

**Demyelination** (multiple sclerosis) slows or blocks conduction because current leaks away before reaching the next node.`,
    terms: [
      ['Length constant', r`$\lambda$: the distance over which a passive voltage falls to $1/e$ (37%).`],
      ['Time constant', r`$\tau=R_mC_m$: how quickly the membrane charges.`],
      ['Node of Ranvier', 'A gap in the myelin where voltage-gated Na⁺ channels are concentrated.'],
      ['Saltatory conduction', 'Spikes that seem to jump from node to node along a myelinated axon.'],
    ],
    math: [
      [r`V(x)=V_0e^{-x/\lambda}`, 'Passive decay along a cable.'],
      [r`v_{\text{unmyel}}\propto\sqrt d,\qquad v_{\text{myel}}\approx6\ \tfrac{\text{m/s}}{\mu\text{m}}\times d`, 'Scaling of conduction velocity.'],
    ],
    example: {
      title: 'How far does a passive signal go?',
      q: 'An axon has λ = 1 mm. What fraction of a 10 mV depolarisation remains 2 mm away?',
      a: r`$e^{-2}=0.135$, so about 1.35 mV: too small to reach threshold. That is why axons need active spikes.`,
    },
    pitfall: ['Myelin makes the action potential itself bigger.', 'Spike amplitude is similar. Myelin helps by letting the depolarising current spread farther and faster so the next node reaches threshold sooner.'],
    extension: ['The squid’s strategy and ours', r`To go twice as fast without myelin, an axon must be four times wider (16 times the area). A human nerve with myelinated 10 μm fibres achieves 60 m/s in far less space than squid-style giant axons would need.`],
    checks: [
      { p: 'At x = λ, what fraction of the voltage remains?', hint: r`$e^{-1}$.`, num: 0.368, tol: 0.002, why: r`$e^{-1}\approx0.368$.` },
      { p: 'Myelinated fibre, 10 μm diameter, 6 m/s per μm. Speed (m/s)?', hint: 'Multiply.', num: 60, tol: 0, why: r`$6\times10=60$ m/s.` },
    ],
    qs: [
      nq('application', 'A myelinated axon conducts at 60 m/s. How long does a signal take to travel 1.0 m (ms)?', 16.7, 0.1, r`$1/60=0.0167$ s $=16.7$ ms.`, 'Conduction time'),
      nq('application', 'An unmyelinated axon conducts at 2 m/s. If its diameter is quadrupled, what speed do you expect (m/s)?', 4, 0.05, r`$v\propto\sqrt d$: $\sqrt4=2$, so $4$ m/s.`, 'Diameter scaling'),
      nq('application', r`$R_m=20{,}000\ \Omega\,\text{cm}^2$ and $C_m=1\ \mu\text{F/cm}^2$. Membrane time constant (ms)?`, 20, 0.1, r`$\tau=R_mC_m=2\times10^4\times10^{-6}=0.02$ s $=20$ ms.`, 'Time constant'),
      mc('concept', 'Why are voltage-gated Na⁺ channels concentrated at nodes of Ranvier?', [
        ['Spikes are regenerated only at nodes; myelin covers the rest', 'Correct.'],
        ['To keep K⁺ out of the axon', 'Not their role.'],
        ['Because myelin makes Na⁺ channels', 'Glia shape the clustering but do not make them.'],
        ['They are evenly spread; nodes just look different', 'They are strongly clustered.'],
      ], 'Saltatory conduction needs channels at the nodes.', 'Myelination'),
      mc('transfer', 'A patient with demyelinating disease feels worse in a hot bath. Why might warmth make conduction fail?', [
        ['Heat speeds Na⁺ channel inactivation, shrinking the current that must cross the damaged stretch', 'Correct: a recognised effect (Uhthoff’s phenomenon).'],
        ['Heat dissolves myelin instantly', 'It does not.'],
        ['Heat raises E_K', 'Not the mechanism.'],
        ['Heat blocks the pump completely', 'Not in a bath.'],
      ], 'Demyelinated axons have little safety margin.', 'Demyelination'),
      mc('interpretation', 'A nerve conduction test shows normal response size but a much slower velocity in one nerve. What is most likely?', [
        ['Demyelination of the nerve, with axons still intact', 'Correct.'],
        ['Loss of most axons with normal myelin', 'That reduces the response size.'],
        ['Muscle disease only', 'Nerve velocity would be normal.'],
        ['Too much myelin', 'Not a recognised cause.'],
      ], 'Slowing points to myelin; small amplitude points to axon loss.', 'Nerve conduction studies', 3),
    ],
  },
];
