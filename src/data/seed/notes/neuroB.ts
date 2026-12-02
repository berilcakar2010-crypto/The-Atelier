import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Shown first on every Neuroscience topic that discusses drugs, toxins or treatments. */
export const NEURO_SAFETY = r`**For learning only, not medical advice.** This lesson explains how drugs, toxins and treatments act on the nervous system. It gives no instructions for obtaining, preparing or dosing any substance. Never start, stop or change a medicine on the strength of this lesson: ask a doctor or pharmacist. If someone may have been poisoned or has taken too much of something, call **112** straight away (in Türkiye the National Poison Information Centre, UZEM, answers on **114**).`;

/**
 * Neuroscience Units 3 and 4: synaptic transmission and sensory systems.
 */
export const neuroB: NoteSpec[] = [
  /* ---------------- Unit 3: Synaptic Transmission ---------------- */
  {
    id: 'neuro-u3-3-1',
    title: 'Chemical and Electrical Synapses',
    core: r`A **synapse** is where one neuron passes a signal to another cell. There are two kinds.

**Electrical synapses** are **gap junctions**: channels made of **connexins** that join the cytoplasm of two cells, about 3.5 nm apart.
- Current flows directly, so there is almost no delay, and usually in both directions.
- They synchronise groups of cells, for example in the brainstem nuclei that pace breathing and among inhibitory interneurons in cortex.
- The signal shrinks across the junction: the **coupling coefficient** $V_2/V_1$ is usually well below 1.

**Chemical synapses** have a **synaptic cleft** of about 20 to 40 nm.
1. An action potential reaches the terminal and opens voltage-gated **Ca²⁺ channels**.
2. Ca²⁺ triggers **vesicles** to fuse with the membrane and release transmitter.
3. Transmitter diffuses across the cleft (under a microsecond for 20 nm) and binds **receptors** on the postsynaptic cell.
4. The response ends when transmitter is broken down (acetylcholinesterase), taken up by transporters, or diffuses away.

The whole sequence takes about 0.5 to 1 ms, the **synaptic delay**, mostly in step 2.

**Why chemical?** It allows **amplification** (one vesicle opens thousands of channels), **sign inversion** (excitation or inhibition from the same presynaptic spike, depending on the receptor), **modulation** and **plasticity**. Most synapses in the mammalian brain are chemical.`,
    terms: [
      ['Gap junction', 'A cluster of connexin channels directly joining two cells.'],
      ['Synaptic cleft', 'The 20–40 nm gap between pre- and postsynaptic membranes at a chemical synapse.'],
      ['Synaptic delay', 'The time from presynaptic spike to postsynaptic response, about 0.5–1 ms at chemical synapses.'],
      ['Coupling coefficient', r`$V_2/V_1$ across an electrical synapse.`],
    ],
    math: [[r`t\approx\frac{x^2}{2D}`, 'Diffusion time across a distance x.']],
    example: {
      title: 'Crossing the cleft',
      q: r`Glutamate diffuses with $D\approx4\times10^{-10}$ m²/s. How long does it take to cross a 20 nm cleft?`,
      a: r`$t=x^2/2D=(2\times10^{-8})^2/(8\times10^{-10})=5\times10^{-7}$ s $=0.5$ μs. Diffusion is not what makes synapses slow; vesicle fusion is.`,
    },
    pitfall: ['Electrical synapses are rare evolutionary leftovers.', 'They are common wherever speed and synchrony matter, including the mammalian retina, inferior olive and cortical interneuron networks.'],
    extension: ['Mixed synapses', 'Some contacts are both: a chemical synapse beside gap junctions on the same terminal, as on goldfish Mauthner cells, which drive a fast escape reflex. The electrical part gives speed; the chemical part gives strength and plasticity.'],
    checks: [
      { p: 'Coupling coefficient 0.1; presynaptic cell depolarised by 20 mV. Postsynaptic change (mV)?', hint: r`$V_2=kV_1$.`, num: 2, tol: 0, why: r`$0.1\times20=2$ mV.` },
      { p: 'Cleft 40 nm, D = 4 × 10⁻¹⁰ m²/s. Diffusion time (μs)?', hint: r`$x^2/2D$.`, num: 2, tol: 0.01, why: r`$(4\times10^{-8})^2/(8\times10^{-10})=2\times10^{-6}$ s.` },
    ],
    qs: [
      nq('application', 'A neuron receives 10,000 synapses. If 1% are active at once, each giving 0.2 mV, what depolarisation results if they sum linearly (mV)?', 20, 0.1, r`$100\times0.2=20$ mV; in reality dendrites sum sublinearly.`, 'Summation'),
      nq('application', 'A monosynaptic reflex has 0.8 ms of synaptic delay. A disynaptic path through one interneuron adds one more synapse. Total synaptic delay (ms)?', 1.6, 0.01, r`$2\times0.8=1.6$ ms.`, 'Synaptic delay'),
      nq('application', 'Two cells coupled by gap junctions with coefficient 0.25. Cell 1 depolarises by 12 mV. Change in cell 2 (mV)?', 3, 0.01, r`$0.25\times12=3$ mV.`, 'Electrical coupling'),
      mc('concept', 'Which step accounts for most of the delay at a chemical synapse?', [
        ['Ca²⁺ entry and vesicle fusion', 'Correct.'],
        ['Diffusion across the cleft', 'Under a microsecond.'],
        ['The postsynaptic action potential', 'Comes after the synaptic step.'],
        ['Axonal conduction', 'Not part of the synapse.'],
      ], 'Release machinery sets the delay.', 'Synaptic delay'),
      mc('transfer', 'An escape reflex must be as fast as possible but needs no flexibility. Which synapse type would evolution favour?', [
        ['Electrical synapses', 'Correct: almost no delay.'],
        ['Slow metabotropic synapses', 'Far too slow.'],
        ['Peptide-releasing synapses', 'Slow and diffuse.'],
        ['No synapses at all', 'Signals must pass between cells.'],
      ], 'Speed favours gap junctions.', 'Synapse types'),
      mc('interpretation', 'Injecting a hyperpolarising current into cell B makes cell A hyperpolarise too, and vice versa, with no delay. What connects them?', [
        ['A bidirectional electrical synapse', 'Correct.'],
        ['A chemical synapse from A to B', 'It would be one-way and delayed.'],
        ['An inhibitory interneuron', 'Would add delay.'],
        ['Nothing; it is recording noise', 'Consistent, delay-free, two-way effects point to coupling.'],
      ], 'Two-way, delay-free spread is the signature of gap junctions.', 'Electrical synapses', 3),
    ],
  },
  {
    id: 'neuro-u3-3-2',
    title: 'Neurotransmitter Release',
    core: r`**Quanta.** At the frog neuromuscular junction, Fatt and Katz saw small spontaneous **miniature end-plate potentials (mEPPs)** of about 0.4 mV. Evoked end-plate potentials came in whole multiples of this size. Each **quantum** is one vesicle’s worth of transmitter, a few thousand acetylcholine molecules.

**Quantal analysis.** With $n$ release sites each releasing with probability $p$, the number released is binomial with mean **quantal content** $m=np$. When $p$ is small, it is close to **Poisson**:
$$P(k)=\frac{e^{-m}m^k}{k!},\qquad P(0)=e^{-m}.$$
So counting **failures** gives $m=\ln(N_{\text{trials}}/N_{\text{failures}})$. Independently, $m=\overline{\text{EPP}}/\overline{\text{mEPP}}$. Agreement of the two estimates was the key evidence for quantal release.

**Calcium.** Release needs extracellular Ca²⁺ entering through voltage-gated channels near **active zones**. Release grows roughly as the **fourth power** of Ca²⁺ at low concentrations, because several Ca²⁺ ions must bind the sensor.

**Machinery.**
- **SNARE proteins** (synaptobrevin on the vesicle; syntaxin and SNAP-25 on the membrane) zip together and pull the membranes into fusion.
- **Synaptotagmin** is the Ca²⁺ sensor that triggers the final step.
- After fusion, vesicle membrane is retrieved by **endocytosis** (clathrin-mediated, or faster routes) and refilled.

**Clostridial toxins** (botulinum and tetanus) are proteases that cut SNARE proteins, blocking release.`,
    terms: [
      ['Quantum', 'The postsynaptic response to one vesicle of transmitter.'],
      ['Quantal content', r`$m$: the mean number of vesicles released per spike.`],
      ['Active zone', 'The specialised patch of presynaptic membrane where vesicles dock and fuse.'],
      ['SNARE complex', 'Proteins from vesicle and plasma membrane that zip together to drive fusion.'],
    ],
    math: [
      [r`P(0)=e^{-m}\ \Rightarrow\ m=\ln\frac{N}{N_0}`, 'Method of failures.'],
      [r`m=\frac{\overline{\text{EPP}}}{\overline{\text{mEPP}}}`, 'Direct method.'],
    ],
    example: {
      title: 'Counting failures',
      q: 'In low Ca²⁺, 100 stimuli give 37 failures. Estimate the quantal content.',
      a: r`$m=\ln(100/37)\approx0.99$: about one vesicle per spike on average.`,
    },
    pitfall: ['Each spike releases the same fixed number of vesicles.', 'Release is probabilistic. The same spike may release none, one or several vesicles; only the average is stable.'],
    extension: ['Why the fourth power matters', r`If release goes as $[\text{Ca}]^4$, a 20% rise in Ca²⁺ entry raises release by $1.2^4\approx2.1$ times. Small changes in presynaptic Ca²⁺ channels are therefore a powerful lever for modulation.`],
    checks: [
      { p: 'Mean EPP 2.0 mV, mean mEPP 0.4 mV. Quantal content?', hint: 'Divide.', num: 5, tol: 0, why: r`$2.0/0.4=5$.` },
      { p: 'Release ∝ [Ca]⁴. Doubling Ca²⁺ multiplies release by?', hint: r`$2^4$.`, num: 16, tol: 0, why: '16 times.' },
    ],
    qs: [
      nq('application', 'Out of 200 trials, 50 give failures. Estimate the quantal content m.', 1.386, 0.01, r`$m=\ln(200/50)=\ln4\approx1.386$.`, 'Method of failures'),
      nq('application', 'With m = 2 (Poisson), what is the probability that a spike releases exactly one vesicle?', 0.271, 0.003, r`$P(1)=me^{-m}=2e^{-2}\approx0.271$.`, 'Poisson release'),
      nq('application', 'A synapse has n = 10 sites with p = 0.3. What is the mean quantal content?', 3, 0, r`$m=np=3$.`, 'Binomial model'),
      mc('concept', 'Which protein is the main Ca²⁺ sensor for fast release?', [
        ['Synaptotagmin', 'Correct.'],
        ['Syntaxin', 'A SNARE on the plasma membrane.'],
        ['Clathrin', 'Used in endocytosis.'],
        ['Acetylcholinesterase', 'Breaks down ACh.'],
      ], 'Synaptotagmin binds Ca²⁺ and triggers fusion.', 'Release machinery'),
      mc('transfer', 'Botulinum toxin cleaves a SNARE protein at motor nerve terminals. What symptom follows?', [
        ['Flaccid weakness, because acetylcholine is not released', 'Correct.'],
        ['Spastic rigidity of all muscles', 'That is tetanus toxin acting on inhibitory interneurons.'],
        ['Faster muscle contractions', 'Release is blocked.'],
        ['Loss of sensation only', 'Motor terminals are the target.'],
      ], 'No fusion, no transmitter, no contraction.', 'Clostridial toxins'),
      mc('interpretation', 'Lowering Ca²⁺ shrinks the average EPP, but the mEPP size stays the same. What does this show?', [
        ['Ca²⁺ changes the number of vesicles released, not the size of each quantum', 'Correct.'],
        ['Ca²⁺ changes the amount of transmitter per vesicle', 'Then mEPPs would shrink.'],
        ['Postsynaptic receptors need Ca²⁺', 'mEPPs show the receptors work.'],
        ['Release is not quantal', 'The data fit quantal release.'],
      ], 'Ca²⁺ acts presynaptically on release probability.', 'Quantal analysis', 3),
    ],
  },
  {
    id: 'neuro-u3-3-3',
    title: 'Receptors and Postsynaptic Potentials',
    core: r`**Two receptor families.**
- **Ionotropic** receptors are ligand-gated channels: binding opens the pore within a millisecond. Examples: nicotinic ACh, AMPA, NMDA and kainate glutamate receptors, GABA_A and glycine receptors, 5-HT3.
- **Metabotropic** receptors are G-protein-coupled. Binding activates a G-protein, which acts on channels directly or through **second messengers** (cAMP, IP₃, Ca²⁺, DAG). Effects are slower (tens of ms to minutes), last longer and can change gene expression. Examples: muscarinic ACh, mGluRs, GABA_B, dopamine and most serotonin receptors.

**Excitation or inhibition** depends on the receptor’s **reversal potential** $E_{rev}$, not on the transmitter. The synaptic current is
$$I_{syn}=g_{syn}(V-E_{rev}).$$
- If $E_{rev}$ is above threshold (AMPA: about 0 mV, a mixed cation channel), the receptor gives an **EPSP**.
- If $E_{rev}$ is below threshold (GABA_A and glycine, Cl⁻ channels near −65 to −70 mV), it gives an **IPSP**, or simply clamps Vm near rest: **shunting inhibition**.

**Integration.** A neuron sums thousands of inputs:
- **Spatial summation**: inputs at different synapses add.
- **Temporal summation**: inputs that arrive within about a time constant ($\tau$) add before decaying.
Whether the axon initial segment reaches threshold decides whether the neuron fires.

**The NMDA receptor** needs both glutamate and depolarisation, because Mg²⁺ blocks its pore at rest. It passes Ca²⁺, which makes it central to plasticity (Unit 6).`,
    terms: [
      ['Ionotropic receptor', 'A receptor that is itself an ion channel.'],
      ['Metabotropic receptor', 'A G-protein-coupled receptor acting through signalling cascades.'],
      ['Reversal potential', 'The voltage at which a synaptic current changes direction.'],
      ['Shunting inhibition', 'Inhibition by opening a conductance near rest, which divides away excitatory current.'],
    ],
    math: [
      [r`I_{syn}=g_{syn}(V-E_{rev})`, 'Synaptic current.'],
      [r`V(t)=V_1e^{-t/\tau}+V_2`, 'Temporal summation of a second EPSP arriving at time t.'],
    ],
    example: {
      title: 'Temporal summation',
      q: 'Each EPSP peaks at 5 mV and decays with τ = 20 ms. A second EPSP arrives 10 ms after the first. What is the combined peak (approximately)?',
      a: r`The first has decayed to $5e^{-0.5}\approx3.0$ mV, so the sum is about $8.0$ mV.`,
    },
    pitfall: ['GABA is always inhibitory.', 'Its effect depends on the Cl⁻ gradient. In immature neurons, internal Cl⁻ is high, E_Cl sits above rest, and GABA_A depolarises.'],
    extension: ['Dendrites compute', 'Distant synapses lose more signal on the way to the soma. Dendrites also have voltage-gated channels and NMDA receptors that can produce local spikes, so a single neuron can perform nonlinear operations on clusters of inputs.'],
    checks: [
      { p: 'g = 1 nS, V = −65 mV, E_rev = 0 mV. Synaptic current (pA)?', hint: r`$I=g(V-E)$.`, num: -65, tol: 0, why: 'Inward 65 pA.' },
      { p: 'A GABA_A synapse with E_rev = −65 mV opens at Vm = −65 mV. Current (pA)?', hint: 'Driving force?', num: 0, tol: 0, why: 'Zero: pure shunting, no voltage change at rest.' },
    ],
    qs: [
      nq('application', 'An AMPA conductance of 2 nS opens with Vm = −70 mV and E_rev = 0 mV. Current (pA, inward negative)?', -140, 0.5, r`$2\times(-70)=-140$ pA.`, 'Synaptic current'),
      nq('application', 'EPSPs of 4 mV with τ = 15 ms. Second EPSP 15 ms after the first. Combined peak (mV)?', 5.47, 0.05, r`$4+4e^{-1}=4+1.47=5.47$ mV.`, 'Temporal summation'),
      nq('application', 'A cell with E_Cl = −80 mV and Vm = −60 mV gets a 1 nS GABA_A conductance. Current (pA)?', 20, 0.1, r`$1\times(-60-(-80))=+20$ pA, outward: Cl⁻ enters and hyperpolarises.`, 'IPSP'),
      mc('concept', 'What decides whether a synapse is excitatory?', [
        ['Whether its reversal potential lies above the firing threshold', 'Correct.'],
        ['The size of the presynaptic neuron', 'Irrelevant.'],
        ['Whether the transmitter is an amino acid', 'Glutamate and GABA are both amino acids.'],
        ['How far the synapse is from the soma', 'Affects size, not sign.'],
      ], 'Sign comes from E_rev relative to threshold.', 'EPSP and IPSP'),
      mc('transfer', 'Benzodiazepines increase the effect of GABA at GABA_A receptors. What effect on neuronal firing would you predict?', [
        ['Reduced firing, from stronger inhibition', 'Correct.'],
        ['Increased firing', 'The opposite.'],
        ['No effect without dopamine', 'Unrelated.'],
        ['Blocked action potential conduction in axons', 'They act at synapses.'],
      ], 'Enhancing inhibition lowers excitability.', 'GABA receptors'),
      mc('interpretation', 'In a voltage-clamp experiment the synaptic current reverses at about 0 mV. Which receptor type fits?', [
        ['A non-selective cation channel such as AMPA', 'Correct.'],
        ['A Cl⁻ channel such as glycine receptor', 'Would reverse near E_Cl.'],
        ['A K⁺-selective channel', 'Would reverse near −90 mV.'],
        ['A Ca²⁺-only channel', 'Would reverse far above +100 mV.'],
      ], 'The reversal potential identifies the ions.', 'Reversal potential', 3),
    ],
  },
  {
    id: 'neuro-u3-3-4',
    title: 'Neurotransmitter Systems',
    safety: NEURO_SAFETY,
    core: r`**Classical small-molecule transmitters** are made in the terminal and packed into small clear vesicles.
- **Glutamate**: the main fast excitatory transmitter of the brain.
- **GABA** (brain) and **glycine** (spinal cord, brainstem): the main fast inhibitory transmitters.
- **Acetylcholine (ACh)**: neuromuscular junction, autonomic ganglia, parasympathetic targets, and diffuse projections from the basal forebrain that support attention. Acetylcholinesterase in the cleft ends its action.

**Monoamines** come from small clusters of neurons in the brainstem and midbrain that project widely and act mostly through metabotropic receptors:
- **Dopamine**: substantia nigra (movement) and ventral tegmental area (reward, motivation).
- **Noradrenaline**: locus coeruleus (arousal, vigilance).
- **Serotonin**: raphe nuclei (mood, sleep, appetite).
- **Histamine**: tuberomammillary nucleus of the hypothalamus (wakefulness).
Their action ends mainly by **reuptake** through transporters (DAT, NET, SERT).

**Neuropeptides** (endorphins, substance P, oxytocin, orexin) are made in the soma, travel in large dense-core vesicles, are released with high-frequency firing and act slowly. **Unconventional** messengers include **endocannabinoids**, made on demand by the postsynaptic cell and acting backwards on the terminal, and **nitric oxide**, a gas.

**How drugs act (concepts only).** Drugs act at every step of this list: synthesis, vesicle storage, release, receptors (as **agonists** or **antagonists**), reuptake and breakdown. For example, many antidepressants block serotonin reuptake, cocaine blocks dopamine reuptake, and benzodiazepines enhance GABA_A receptors. **Receptor occupancy** follows $\theta=[L]/([L]+K_d)$: half the receptors are bound when the ligand concentration equals $K_d$.`,
    terms: [
      ['Neuromodulator', 'A transmitter that changes how other synapses and neurons respond, usually through metabotropic receptors.'],
      ['Reuptake', 'Removal of transmitter from the cleft by presynaptic or glial transporters.'],
      ['Agonist / antagonist', 'A molecule that activates / blocks a receptor.'],
      [r`$K_d$`, 'The concentration at which half the receptors are occupied.'],
    ],
    math: [[r`\theta=\frac{[L]}{[L]+K_d}`, 'Fractional receptor occupancy.']],
    example: {
      title: 'Slowing clearance',
      q: 'Serotonin in a region is cleared with time constant 1 s. A reuptake blocker lengthens it to 3 s. After 2 s, how many times more serotonin remains than without the blocker?',
      a: r`Without: $e^{-2}=0.135$. With: $e^{-2/3}=0.513$. Ratio about 3.8 times.`,
    },
    pitfall: ['Each transmitter has one effect, such as “dopamine is pleasure”.', 'Every transmitter acts on several receptor subtypes with different effects, in many circuits. Dopamine is involved in movement, learning from prediction errors, motivation and hormone control.'],
    extension: ['Why mood drugs take weeks', 'Reuptake blockers raise synaptic serotonin within hours, yet clinical effects usually take weeks. The delay suggests that the benefit comes from slower adaptations, such as receptor changes and plasticity, rather than the immediate rise. This is still being researched.'],
    checks: [
      { p: 'Ligand concentration equals K_d. Fractional occupancy?', hint: r`$\theta=L/(L+K_d)$.`, num: 0.5, tol: 0, why: '1/2.' },
      { p: 'For 90% occupancy, ligand concentration is how many times K_d?', hint: r`$\theta=0.9$.`, num: 9, tol: 0, why: r`$9/(9+1)=0.9$.` },
    ],
    qs: [
      nq('application', 'Ligand at 3 × K_d. Fractional receptor occupancy?', 0.75, 0, r`$3/(3+1)=0.75$.`, 'Occupancy'),
      nq('application', 'Clearance time constant 1 s normally, 3 s with a blocker. After 2 s, ratio of transmitter remaining (blocker / no blocker)?', 3.79, 0.03, r`$e^{-2/3}/e^{-2}=e^{4/3}\approx3.79$.`, 'Reuptake'),
      nq('application', 'A transporter follows Michaelis–Menten kinetics with Km = 1 μM. At 1 μM substrate, what fraction of Vmax is reached?', 0.5, 0, r`$v/V_{\max}=S/(K_m+S)=0.5$.`, 'Transport kinetics'),
      mc('concept', 'Which transmitter does the locus coeruleus mainly release?', [
        ['Noradrenaline', 'Correct.'],
        ['Serotonin', 'Raphe nuclei.'],
        ['Dopamine', 'Substantia nigra and VTA.'],
        ['Acetylcholine', 'Basal forebrain and brainstem.'],
      ], 'Locus coeruleus → noradrenaline → arousal.', 'Monoamine systems'),
      mc('transfer', 'Nerve agents block acetylcholinesterase. What happens at the neuromuscular junction?', [
        ['ACh builds up, causing twitching then paralysis as receptors desensitise', 'Correct: this is why such agents are so dangerous.'],
        ['ACh is never released', 'Release is normal.'],
        ['Muscles relax immediately and permanently', 'First there is over-activation.'],
        ['Only the brain is affected', 'Peripheral synapses are affected strongly.'],
      ], 'Blocking breakdown prolongs and then disrupts signalling.', 'Acetylcholine'),
      mc('interpretation', 'Endocannabinoid release by a postsynaptic cell reduces transmitter release from its input for a few seconds. Which description fits?', [
        ['A retrograde signal acting on presynaptic receptors', 'Correct.'],
        ['A classical forward synapse', 'The direction is reversed.'],
        ['An electrical synapse', 'A chemical messenger is involved.'],
        ['Reuptake of glutamate', 'Different mechanism.'],
      ], 'Endocannabinoids travel backwards.', 'Retrograde signalling', 3),
    ],
  },

  /* ---------------- Unit 4: Sensory Systems ---------------- */
  {
    id: 'neuro-u4-4-1',
    title: 'Sensory Transduction',
    core: r`Every sense begins with **transduction**: a receptor cell turns a stimulus (light, pressure, chemicals, temperature) into a change in membrane potential, the **receptor potential**. It is graded: bigger stimuli give bigger potentials. It then sets the firing rate of the sensory neuron, either directly or through a synapse.

**Coding.**
- **Modality** (what kind of stimulus) is coded by **labelled lines**: which receptors and pathways are active.
- **Location** by the **receptive field**: the region of the sensory surface that changes a neuron’s firing.
- **Intensity** by firing rate and by how many receptors are recruited.
- **Timing** by when spikes occur.

**Adaptation.** Under a steady stimulus, **slowly adapting** receptors keep firing (good for pressure and position); **rapidly adapting** ones fire only at changes (good for vibration and motion).

**Psychophysics** links stimulus to perception:
- **Weber’s law**: the just-noticeable difference is a constant fraction of the stimulus, $\Delta I/I=k$.
- **Fechner’s law** follows from it: sensation grows as $S=c\log(I/I_0)$.
- **Stevens’ power law**, $S=cI^a$, fits magnitude estimates better; $a<1$ for brightness and loudness (compression), $a>1$ for electric shock.

Compression lets a sense cover an enormous range: hearing and vision each span more than a millionfold range of intensity.`,
    terms: [
      ['Receptor potential', 'The graded voltage change produced by a stimulus in a receptor cell.'],
      ['Receptive field', 'The region of sensory space in which a stimulus changes a neuron’s activity.'],
      ['Labelled line', 'The principle that the pathway activated, not the stimulus, sets the perceived modality.'],
      ['Weber fraction', r`$\Delta I/I$, the relative change needed to notice a difference.`],
    ],
    math: [
      [r`\frac{\Delta I}{I}=k`, 'Weber’s law.'],
      [r`S=cI^{a}`, 'Stevens’ power law.'],
    ],
    example: {
      title: 'Lifting weights',
      q: 'The Weber fraction for weight is about 0.02. What is the smallest noticeable increase from 50 g? From 500 g?',
      a: r`$0.02\times50=1$ g and $0.02\times500=10$ g. The absolute difference grows with the base.`,
    },
    pitfall: ['Pressing on a closed eye produces light because pressure is a kind of light.', 'It activates the visual pathway mechanically; because the pathway is a labelled line for vision, the brain reports light.'],
    extension: ['Compression and noise', 'If firing rate grew linearly with intensity, a neuron firing at most a few hundred spikes per second could not distinguish a millionfold range. Logarithmic or power-law compression, together with adaptation that shifts the operating range, solves this.'],
    checks: [
      { p: 'Weber fraction 0.1; base 200 units. JND?', hint: r`$kI$.`, num: 20, tol: 0, why: r`$0.1\times200=20$.` },
      { p: 'Stevens exponent 0.5. Intensity × 4 multiplies sensation by?', hint: r`$4^{0.5}$.`, num: 2, tol: 0, why: r`$\sqrt4=2$.` },
    ],
    qs: [
      nq('application', 'Brightness follows S ∝ I^0.33. If intensity doubles, by what factor does perceived brightness grow?', 1.257, 0.005, r`$2^{0.33}\approx1.26$.`, 'Stevens’ law'),
      nq('application', 'Weber fraction for pitch is about 0.003. At 1000 Hz, what is the smallest noticeable change (Hz)?', 3, 0.01, r`$0.003\times1000=3$ Hz.`, 'Weber’s law'),
      nq('application', 'Fechner’s law with c = 10 and I₀ = 1: sensation for I = 1000 (log base 10)?', 30, 0, r`$10\log_{10}1000=30$.`, 'Fechner’s law'),
      mc('concept', 'Which receptor property best suits detecting vibration?', [
        ['Rapid adaptation', 'Correct: it responds to change.'],
        ['Slow adaptation', 'Better for steady pressure.'],
        ['A very large receptive field only', 'Does not by itself code change.'],
        ['No receptor potential', 'Then there is no signal.'],
      ], 'Change detectors adapt fast.', 'Adaptation'),
      mc('transfer', 'You stop noticing your watch on your wrist after a few minutes. What is the main reason?', [
        ['Rapidly adapting touch receptors stop firing to the steady pressure', 'Correct (with attention playing a part).'],
        ['The watch becomes lighter', 'It does not.'],
        ['Skin receptors die', 'They recover when the watch moves.'],
        ['The motor cortex inhibits touch', 'Not the main mechanism.'],
      ], 'Adaptation removes constant stimuli.', 'Adaptation'),
      mc('interpretation', 'In a magnitude-estimation experiment, doubling a stimulus doubled the rated sensation each time. What exponent does Stevens’ law give?', [
        ['About 1', 'Correct: a linear relation.'],
        ['About 0.33', 'Then doubling would give 1.26.'],
        ['About 3.5', 'Then doubling would give about 11.'],
        ['0', 'Then sensation would not change.'],
      ], r`$2^a=2\Rightarrow a=1$.`, 'Psychophysics', 3),
    ],
  },
  {
    id: 'neuro-u4-4-2',
    title: 'Vision',
    core: r`**Optics.** The cornea and lens focus an inverted image on the **retina**; the relaxed eye has about 60 dioptres of power. 1° of visual angle covers about 0.29 mm of retina.

**Photoreceptors.** About 90 million **rods** (very sensitive, night vision, no colour) and about 4.5 million **cones** (daylight, colour, packed in the **fovea**). Three cone types peak at short, medium and long wavelengths; colour comes from comparing them.

**Phototransduction** runs backwards from what one might expect. In the dark, cGMP holds cation channels open and the cell is depolarised, releasing glutamate. Light isomerises retinal in **rhodopsin**, which activates the G-protein **transducin**, which activates phosphodiesterase, which breaks down cGMP. Channels close and the cell **hyperpolarises**. One photon can close hundreds of channels.

**Retinal circuits.** Bipolar cells come in **ON** and **OFF** types. Horizontal cells create **centre–surround** receptive fields, so retinal **ganglion cells** report local contrast rather than absolute light. Ganglion-cell axons form the optic nerve.

**Pathway.** At the **optic chiasm**, fibres from the nasal half of each retina cross, so each hemisphere sees the opposite visual field. The **lateral geniculate nucleus (LGN)** of the thalamus relays to **primary visual cortex (V1)**, where Hubel and Wiesel found **orientation-selective** cells arranged in columns, and ocular dominance columns.

**Beyond V1.** A **ventral stream** to the temporal lobe identifies objects (“what”); a **dorsal stream** to the parietal lobe handles location and action (“where/how”). Area MT is specialised for motion.`,
    terms: [
      ['Fovea', 'The central pit of the retina packed with cones, giving the sharpest vision.'],
      ['Phototransduction', 'The cascade by which light closes cGMP-gated channels in photoreceptors.'],
      ['Centre–surround', 'A receptive field whose centre and surround have opposite effects.'],
      ['Optic chiasm', 'Where nasal retinal fibres cross to the other side.'],
    ],
    math: [
      [r`\theta\approx\frac{h}{d}\ \text{(radians)}`, 'Visual angle of an object of size h at distance d.'],
      [r`P=\frac1f`, 'Lens power in dioptres for focal length in metres.'],
    ],
    example: {
      title: 'A thumb at arm’s length',
      q: 'A thumb 2 cm wide is held 70 cm away. What visual angle does it cover, and how much retina?',
      a: r`$0.02/0.7=0.0286$ rad $\approx1.6°$, about $1.6\times0.29\approx0.47$ mm of retina, roughly the size of the fovea.`,
    },
    pitfall: ['Photoreceptors fire action potentials when light hits them.', 'They have graded potentials and hyperpolarise to light. The first spikes in the retina are in ganglion cells.'],
    extension: ['Visual field defects', 'Because of the crossing at the chiasm, damage to one optic nerve blinds one eye, a pituitary tumour pressing on the chiasm removes both outer (temporal) half-fields, and damage behind the chiasm removes the same half of the field in both eyes.'],
    checks: [
      { p: 'An eye of 60 dioptres. Focal length (mm)?', hint: r`$f=1/P$.`, num: 16.7, tol: 0.1, why: r`$1/60\ \text{m}=16.7$ mm.` },
      { p: 'An object 1 cm high at 57.3 cm subtends how many degrees?', hint: r`$h/d$ rad.`, num: 1, tol: 0.01, why: r`$0.01/0.573=0.01745$ rad $=1°$.` },
    ],
    qs: [
      nq('application', 'A 2 cm thumb at 70 cm. Visual angle (degrees)?', 1.64, 0.02, r`$\arctan$ or small-angle: $0.02/0.7=0.0286$ rad $=1.64°$.`, 'Visual angle'),
      nq('application', 'At 0.29 mm of retina per degree, how much retina does a 5° object cover (mm)?', 1.45, 0.01, r`$5\times0.29=1.45$ mm.`, 'Retinal image'),
      nq('application', 'About 90 million rods and 4.5 million cones. How many rods per cone overall?', 20, 0.1, r`$90/4.5=20$.`, 'Photoreceptors'),
      mc('concept', 'What happens to a rod when light strikes it?', [
        ['cGMP falls, channels close and the rod hyperpolarises', 'Correct.'],
        ['It fires an action potential', 'Photoreceptors do not spike.'],
        ['It depolarises and releases more glutamate', 'The opposite.'],
        ['Na⁺ channels open', 'They close.'],
      ], 'Light reduces the dark current.', 'Phototransduction'),
      mc('transfer', 'A pituitary tumour presses on the middle of the optic chiasm. Which field defect is expected?', [
        ['Loss of both outer (temporal) half-fields', 'Correct: bitemporal hemianopia.'],
        ['Blindness in one eye', 'That is an optic nerve lesion.'],
        ['Loss of the same half-field in both eyes', 'That is behind the chiasm.'],
        ['No visual defect', 'Crossing fibres are compressed.'],
      ], 'Crossing fibres carry the temporal fields.', 'Visual pathways'),
      mc('interpretation', 'A patient can describe an object’s shape but cannot reach for it accurately; another can reach accurately but cannot name what they grasp. What does this suggest?', [
        ['Separate dorsal (action) and ventral (recognition) visual streams', 'Correct.'],
        ['Both patients have damage to V1 only', 'V1 damage causes blindness in part of the field.'],
        ['Vision is processed in one stream', 'The double dissociation argues otherwise.'],
        ['The problems are motor only', 'Recognition is also affected in one.'],
      ], 'A double dissociation supports two streams.', 'Visual streams', 3),
    ],
  },
  {
    id: 'neuro-u4-4-3',
    title: 'Audition and the Vestibular System',
    core: r`**Sound** is a pressure wave. Its level in decibels is $L=20\log_{10}(p/p_0)$ with $p_0=20\ \mu$Pa. Humans hear about 20 Hz to 20 kHz.

**The ear.**
- The **outer ear** funnels sound to the eardrum.
- The **middle ear** bones (malleus, incus, stapes) match the low impedance of air to the high impedance of the fluid-filled cochlea. The large eardrum driving the small oval window, plus lever action, gives a pressure gain of roughly 20 times (about 25 dB).
- In the **cochlea**, the **basilar membrane** is stiff and narrow at the base and floppy and wide at the apex. Each frequency peaks at one place: high at the base, low at the apex. This **tonotopy** is kept all the way to auditory cortex.

**Hair cells.** Bending the **stereocilia** toward the tallest tilts **tip links** that pull open mechanically gated channels; K⁺ from the high-K⁺ endolymph flows in and depolarises the cell. **Inner hair cells** send almost all information to the brain; **outer hair cells** change length with voltage (prestin) and amplify the membrane’s motion.

**Localisation.** For low frequencies the brainstem’s **medial superior olive** compares **interaural time differences** (at most about 0.6 to 0.7 ms). For high frequencies the **lateral superior olive** compares **interaural level differences** from the head’s sound shadow.

**The vestibular system** uses hair cells too. **Three semicircular canals** sense **angular acceleration** of the head; two **otolith organs** (utricle, saccule) sense **linear acceleration and tilt**. The **vestibulo-ocular reflex** moves the eyes opposite to head rotation, keeping images stable.`,
    terms: [
      ['Tonotopy', 'Orderly mapping of sound frequency along the cochlea and auditory pathway.'],
      ['Tip link', 'A filament between stereocilia that opens the transduction channel when stretched.'],
      ['Interaural time difference', 'The difference in arrival time of a sound at the two ears.'],
      ['Vestibulo-ocular reflex', 'Eye movement that cancels head rotation to stabilise gaze.'],
    ],
    math: [
      [r`L=20\log_{10}\frac{p}{p_0}`, 'Sound pressure level in dB.'],
      [r`\Delta t=\frac{d\sin\theta}{c}`, 'Interaural time difference for ear separation d.'],
    ],
    example: {
      title: 'A sound to one side',
      q: 'Ears 0.2 m apart, sound speed 343 m/s, source 30° to the right. Interaural time difference?',
      a: r`$\Delta t=0.2\times0.5/343\approx0.29$ ms. Neurons in the medial superior olive detect differences of tens of microseconds.`,
    },
    pitfall: ['Decibels add: two 60 dB sources make 120 dB.', r`Intensities add. Two equal incoherent sources double the intensity, adding $10\log_{10}2\approx3$ dB: 63 dB.`],
    extension: ['Why loud noise deafens', 'Intense sound damages stereocilia and hair cells, starting with the outer hair cells. Mammalian hair cells do not regenerate, so the loss is permanent; high frequencies (near the cochlear base) usually go first.'],
    checks: [
      { p: 'Pressure 100 times p₀. Level (dB)?', hint: r`$20\log_{10}100$.`, num: 40, tol: 0, why: '40 dB.' },
      { p: 'Two equal incoherent 60 dB sources together (dB)?', hint: r`Add $10\log_{10}2$.`, num: 63, tol: 0.05, why: r`$60+3.01=63$ dB.` },
    ],
    qs: [
      nq('application', 'Ears 0.2 m apart, c = 343 m/s, source at 30°. ITD (ms)?', 0.292, 0.005, r`$0.2\times\sin30°/343=0.292$ ms.`, 'Localisation'),
      nq('application', 'Middle-ear area ratio 17 and lever ratio 1.3. Pressure gain in dB?', 26.9, 0.2, r`$20\log_{10}(17\times1.3)=20\log_{10}22.1\approx26.9$ dB.`, 'Impedance matching'),
      nq('application', 'How many octaves span 20 Hz to 20 kHz?', 9.97, 0.02, r`$\log_2(1000)\approx9.97$.`, 'Hearing range'),
      mc('concept', 'Where on the basilar membrane do high frequencies produce their peak?', [
        ['Near the base, by the oval window', 'Correct.'],
        ['Near the apex', 'Low frequencies.'],
        ['Evenly along its length', 'Tonotopy says otherwise.'],
        ['In the semicircular canals', 'Those are vestibular.'],
      ], 'Stiff base → high frequencies.', 'Tonotopy'),
      mc('transfer', 'Spinning in a chair then stopping makes the room seem to spin the other way. Which organ explains this?', [
        ['The semicircular canals, whose fluid keeps moving when you stop', 'Correct.'],
        ['The cochlea', 'It is for hearing.'],
        ['The otolith organs only', 'They sense linear acceleration and tilt.'],
        ['The retina', 'Vision is the victim, not the cause.'],
      ], 'Canals sense rotation.', 'Vestibular system'),
      mc('interpretation', 'A listener localises a 300 Hz tone well but a 6 kHz tone poorly when level cues are removed. What does this show?', [
        ['Time differences are used mainly at low frequencies', 'Correct.'],
        ['Level differences dominate at low frequencies', 'Low frequencies bend around the head.'],
        ['High tones cannot be heard', 'They can.'],
        ['Localisation does not use the brainstem', 'It does.'],
      ], 'Duplex theory: ITD low, ILD high.', 'Sound localisation', 3),
    ],
  },
  {
    id: 'neuro-u4-4-4',
    title: 'Somatosensation and Pain',
    safety: NEURO_SAFETY,
    core: r`**Touch.** Four kinds of mechanoreceptor in glabrous skin:
- **Merkel** (slowly adapting, small fields): shape and texture.
- **Meissner** (rapidly adapting, small fields): flutter, slip.
- **Pacinian** (rapidly adapting, large fields): high-frequency vibration.
- **Ruffini** (slowly adapting, large fields): skin stretch.
**Two-point discrimination** is about 2 to 3 mm on the fingertip but several centimetres on the back, because fingertips have dense receptors with small fields and a large cortical area. **Proprioception** comes from muscle spindles, tendon organs and joint receptors.

**Pathways.** Touch and proprioception ascend in the **dorsal columns** on the same side, synapse in the medulla, cross, and reach the thalamus (VPL) and **primary somatosensory cortex** (postcentral gyrus), which holds a distorted body map, the **homunculus**.

**Pain.** **Nociceptors** are free nerve endings for damaging heat, pressure or chemicals. Thin myelinated **Aδ fibres** carry sharp **first pain**; unmyelinated **C fibres** carry slow, burning **second pain**. They synapse in the dorsal horn, and the signal **crosses at once** and ascends in the **spinothalamic tract**. This is why half-cord damage (Brown-Séquard) removes touch on the same side but pain on the opposite side below the lesion.

**Modulation.**
- **Sensitisation**: injury makes nociceptors and dorsal-horn neurons more responsive (hyperalgesia).
- **Gate control**: touch input (Aβ) can reduce pain transmission in the dorsal horn, one reason rubbing a bump helps.
- **Descending control** from the periaqueductal grey and brainstem releases endogenous opioids and monoamines in the dorsal horn. Placebo analgesia uses this system.
- **Referred pain**: visceral and skin afferents share dorsal-horn neurons, so heart pain can be felt in the left arm.`,
    terms: [
      ['Nociceptor', 'A receptor that responds to potentially damaging stimuli.'],
      ['Dorsal column–medial lemniscus', 'The pathway for fine touch and proprioception; crosses in the medulla.'],
      ['Spinothalamic tract', 'The pathway for pain and temperature; crosses in the spinal cord.'],
      ['Gate control', 'Modulation of pain transmission in the dorsal horn by other inputs.'],
    ],
    math: [[r`\Delta t=\frac{L}{v_C}-\frac{L}{v_{A\delta}}`, 'Gap between first and second pain.']],
    example: {
      title: 'First and second pain',
      q: 'A toe is stubbed 1 m from the spinal cord. Aδ fibres conduct at 20 m/s and C fibres at 1 m/s. When does each signal arrive?',
      a: r`Aδ: $1/20=50$ ms. C: $1/1=1000$ ms. The two kinds of pain are felt nearly a second apart.`,
    },
    pitfall: ['Pain intensity is a direct readout of tissue damage.', 'Pain is constructed: the same injury can hurt more or less depending on attention, expectation, mood and descending control, and pain can persist after healing.'],
    extension: ['Chronic pain', 'In some chronic pain states, the dorsal horn and brain stay sensitised long after injury, so ordinary touch can hurt (allodynia). Treating it often targets the central changes rather than the original tissue.'],
    checks: [
      { p: 'C fibre at 1.5 m/s over 0.9 m. Arrival (ms)?', hint: r`$L/v$.`, num: 600, tol: 1, why: r`$0.9/1.5=0.6$ s.` },
      { p: 'Aδ at 15 m/s over 0.9 m. Arrival (ms)?', hint: r`$L/v$.`, num: 60, tol: 0.5, why: r`$0.9/15=0.06$ s.` },
    ],
    qs: [
      nq('application', '1 m path; Aδ 20 m/s; C 1 m/s. How much later does second pain arrive (ms)?', 950, 2, r`$1000-50=950$ ms.`, 'First and second pain'),
      nq('application', 'Two-point threshold is 2.5 mm on the fingertip and 40 mm on the back. How many times finer is the fingertip?', 16, 0.1, r`$40/2.5=16$.`, 'Tactile acuity'),
      nq('application', 'A Pacinian afferent conducts at 60 m/s from a finger 0.8 m from the cord. Conduction time (ms)?', 13.3, 0.1, r`$0.8/60=13.3$ ms.`, 'Conduction'),
      mc('concept', 'Which receptor best detects high-frequency vibration?', [
        ['Pacinian corpuscle', 'Correct.'],
        ['Merkel disc', 'Steady pressure and edges.'],
        ['Ruffini ending', 'Skin stretch.'],
        ['Free nerve ending', 'Pain and temperature.'],
      ], 'Rapidly adapting, large field, layered capsule.', 'Mechanoreceptors'),
      mc('transfer', 'A stab wound cuts the left half of the spinal cord at a thoracic level. What is lost below the lesion?', [
        ['Touch and position sense on the left; pain and temperature on the right', 'Correct: Brown-Séquard pattern.'],
        ['All sensation on the left', 'Pain fibres have already crossed.'],
        ['Pain on the left; touch on the right', 'Reversed.'],
        ['Nothing, because pathways are bilateral', 'They are lateralised.'],
      ], 'The two pathways cross at different levels.', 'Somatosensory pathways'),
      mc('interpretation', 'In a trial, a placebo reduces pain, and an opioid antagonist given with the placebo removes much of that relief. What does this suggest?', [
        ['Part of placebo analgesia works through endogenous opioids', 'Correct.'],
        ['Placebo analgesia is entirely imagined', 'The antagonist effect shows a physiological mechanism.'],
        ['The antagonist causes pain on its own in all cases', 'Not what the design tests.'],
        ['Opioids play no role in pain', 'Contradicted.'],
      ], 'Blocking the effect implicates the system.', 'Pain modulation', 3),
    ],
  },
  {
    id: 'neuro-u4-4-5',
    title: 'Chemical Senses',
    core: r`**Taste** detects chemicals in the mouth. Taste receptor cells sit in **taste buds** and are replaced every week or two. Five well-established qualities:
- **Sweet** (T1R2 + T1R3) and **umami** (T1R1 + T1R3, for glutamate): G-protein-coupled receptors.
- **Bitter**: a family of about 25 T2R receptors, a warning of possible toxins.
- **Salty**: Na⁺ entering through ENaC channels.
- **Sour**: protons entering through the OTOP1 channel.
Each receptor cell mostly carries one quality, and taste signals travel through cranial nerves VII, IX and X to the nucleus of the solitary tract, thalamus and **insular cortex**.

**Smell** detects airborne molecules. **Olfactory receptor neurons** in the nasal epithelium each express **one** odorant receptor gene from a large family (about 400 functional genes in humans, about 1000 in mice; Buck and Axel). Binding activates a G-protein (Golf), cAMP opens cation channels, and the cell depolarises.

**Combinatorial code.** All neurons with the same receptor send axons to the same one or two **glomeruli** in the olfactory bulb. Each odorant activates several receptor types and each receptor responds to several odorants, so an odour is a **pattern** across glomeruli. With hundreds of receptors the number of possible patterns is enormous.

Smell is unusual: the bulb projects to **piriform cortex** and the amygdala without first passing through the thalamus, which may be part of why smells evoke emotion and memory so strongly. Much of what we call flavour is smell from the back of the mouth.`,
    terms: [
      ['Taste bud', 'A cluster of taste receptor cells in the tongue’s epithelium.'],
      ['Olfactory receptor neuron', 'A sensory neuron in the nose expressing one odorant receptor type.'],
      ['Glomerulus', 'A knot of neuropil in the olfactory bulb where axons of one receptor type converge.'],
      ['Combinatorial coding', 'Representing a stimulus by the pattern of activity across many receptor types.'],
    ],
    math: [[r`\text{patterns}=2^N-1`, 'Distinct on/off patterns across N receptor types (excluding all off).']],
    example: {
      title: 'Counting codes',
      q: 'Suppose each of 10 receptor types is simply on or off. How many distinct non-empty patterns exist?',
      a: r`$2^{10}-1=1023$. With 400 types the number is astronomically larger, so combinatorial coding can distinguish far more odours than there are receptors.`,
    },
    pitfall: ['Different parts of the tongue taste different qualities (the “tongue map”).', 'All qualities are detected across all regions that have taste buds; the classic map came from a mistranslation and overinterpretation of old data.'],
    extension: ['Losing smell', 'Smell loss is an early sign in several conditions, including Parkinson’s disease, and was a common symptom of COVID-19, where support cells of the olfactory epithelium were affected. Because flavour depends on smell, people with anosmia often report that food tastes bland.'],
    checks: [
      { p: '3 receptor types, on/off. Distinct non-empty patterns?', hint: r`$2^N-1$.`, num: 7, tol: 0, why: r`$2^3-1=7$.` },
      { p: '5 million olfactory neurons, 400 receptor types, equal shares. Neurons per type?', hint: 'Divide.', num: 12500, tol: 0, why: r`$5\times10^6/400=12{,}500$.` },
    ],
    qs: [
      nq('application', 'If each of 8 receptor types is on or off, how many distinct non-empty patterns are possible?', 255, 0, r`$2^8-1=255$.`, 'Combinatorial code'),
      nq('application', 'Mice have about 1000 receptor genes and two glomeruli per receptor. About how many glomeruli in total?', 2000, 0, r`$1000\times2=2000$ (about 1800 measured; some receptors map to more or fewer).`, 'Olfactory bulb'),
      nq('application', 'Taste cells turn over every 10 days. How many generations in a year (365 days)?', 36.5, 0.1, r`$365/10=36.5$.`, 'Turnover'),
      mc('concept', 'How is salty taste mainly transduced?', [
        ['Na⁺ entering through ENaC channels', 'Correct.'],
        ['A T2R G-protein-coupled receptor', 'Bitter.'],
        ['Protons through OTOP1', 'Sour.'],
        ['T1R1 + T1R3', 'Umami.'],
      ], 'Ion-channel tastes: salty and sour.', 'Taste transduction'),
      mc('transfer', 'When you have a blocked nose, food tastes bland. Why?', [
        ['Much of flavour is smell reaching the nose from the back of the mouth', 'Correct.'],
        ['Taste buds stop working during colds', 'Taste qualities remain.'],
        ['Mucus blocks the tongue', 'The tongue is not blocked.'],
        ['Flavour is only temperature', 'No.'],
      ], 'Retronasal smell drives flavour.', 'Flavour'),
      mc('interpretation', 'Knocking out one odorant receptor gene in mice abolishes the response of one glomerulus and makes mice slightly worse at one odour but not blind to it. What does this show?', [
        ['Each odour activates several receptors, so losing one reduces but does not remove the pattern', 'Correct.'],
        ['Each odour uses exactly one receptor', 'Then the odour would vanish.'],
        ['Glomeruli do not depend on receptors', 'One glomerulus went silent.'],
        ['Smell is processed only in the thalamus', 'Not supported.'],
      ], 'Combinatorial coding is robust.', 'Olfactory coding', 3),
    ],
  },
];
