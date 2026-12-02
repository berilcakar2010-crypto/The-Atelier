import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Safety notice for the disease-model topics. */
export const CNS_SAFETY = r`**Safety notice.** This lesson is about mathematical models of brain disease for learning. It is **not medical advice** and cannot diagnose, predict or treat anyone’s illness. Model parameters here are illustrative, not clinical values. If you are worried about memory, movement or other symptoms in yourself or someone else, talk to a doctor. In an emergency in Türkiye call **112**; for poisoning, UZEM **114**.`;

/**
 * Computational Neuroscience Units 17–20: disease models, neural data
 * analysis, simulation and research methods.
 */
export const cnsE: NoteSpec[] = [
  /* ---------------- Unit 17: Computational Neurodegeneration ---------------- */
  {
    id: 'cns-u17-17-1',
    title: 'Protein Aggregation and Spreading Models',
    safety: CNS_SAFETY,
    core: r`Alzheimer’s and Parkinson’s diseases are marked by misfolded proteins (amyloid-β and tau; α-synuclein) that clump into aggregates. Post-mortem studies show that tau and α-synuclein pathology tends to appear in a characteristic sequence of regions, which suggested that it spreads along connections. Models make this idea testable.

**Templated growth.** A misfolded protein can make normal copies misfold (templating). If $c$ is the fraction of protein misfolded in a region and misfolding needs contact between normal and misfolded protein, the simplest model is logistic:
$$\frac{dc}{dt}=r\,c(1-c).$$
Early on growth is exponential (doubling time $\ln2/r$); later it saturates. From $c_0=0.01$ it takes $\ln99/r$ to reach half; with $r=0.5$ per year (illustrative), 9.2 years. Real aggregation kinetics add **nucleation** (slow first seeds), **elongation** and **fragmentation** (breaking fibrils makes new seeds), which together give a long lag and then rapid growth.

**Spreading on the connectome.** Raj, Kuceyeski and Weiner (2012) modelled spread as **diffusion on the brain network**:
$$\frac{d\mathbf x}{dt}=-\beta L\mathbf x,\qquad\mathbf x(t)=e^{-\beta Lt}\mathbf x_0,$$
with $L$ the graph Laplacian of the structural connectome (Unit 16). Over time the pattern is dominated by the Laplacian’s slow eigenvectors, which they reported resembled the atrophy patterns of different dementias. Later models combine local logistic growth with network spread (reaction–diffusion on graphs).

**What such models can do.** Predict the *order* in which regions are affected, compare seeding sites, and test whether connectivity explains a pattern better than, say, regional gene expression or distance.

**What they cannot do.** They do not diagnose individuals, and agreement of a pattern with a model does not prove spreading: regions that are connected also share vulnerability. This is the subject of Unit 17.2.`,
    terms: [
      ['Templated misfolding', 'A misfolded protein causing normal copies of the protein to misfold.'],
      ['Logistic growth', 'Growth proportional to both the amount present and the room left: rc(1 − c).'],
      ['Network diffusion model', 'Spread of pathology along structural connections, governed by the graph Laplacian.'],
      ['Nucleation', 'The slow formation of the first aggregate seeds.'],
    ],
    math: [
      [r`\dot c=rc(1-c),\ \ t_{1/2}=\frac{1}{r}\ln\frac{1-c_0}{c_0}`, 'Logistic growth and time to half from c₀.'],
      [r`\dot{\mathbf x}=-\beta L\mathbf x`, 'Network diffusion of pathology.'],
    ],
    example: {
      title: 'Lag then rise',
      q: 'Logistic misfolding with r = 0.5 per year from c₀ = 0.01. When is half the protein misfolded, and what fraction after 5 years?',
      a: r`$t=\ln99/0.5=9.19$ years. After 5 years $c=1/(1+99e^{-2.5})=0.110$: only 11%, though most of the rise comes soon after. Long quiet periods followed by fast change are typical of such models.`,
    },
    pitfall: ['If a model of spread matches the pattern of pathology, spreading along connections is proven.', 'Connected regions often share genes, cell types and blood supply, so they may be vulnerable for the same reason. A model fit is evidence, not proof; competing models (selective vulnerability) must be compared on the same data.'],
    extension: ['Doubling time', r`Early logistic growth doubles every $\ln2/r$; with r = 0.5 per year, 1.39 years. A doubling time inferred from imaging over a few years says little about where a curve will saturate, which is one reason long-range predictions are uncertain.`],
    checks: [
      { p: 'Logistic growth with r = 0.5/yr: time from 1% to 99% (years)?', hint: 'Symmetric about the midpoint.', num: 18.38, tol: 0.03, why: r`$2\ln99/0.5=18.38$ years.` },
      { p: 'Early doubling time with r = 0.5/yr (years)?', hint: r`$\ln2/r$.`, num: 1.386, tol: 0.003, why: r`$0.693/0.5=1.386$.` },
    ],
    qs: [
      nq('application', 'Time from 1% to 50% with r = 0.5/yr (years)?', 9.19, 0.02, r`$\ln99/0.5=9.19$.`, 'Logistic growth'),
      nq('application', 'Fraction misfolded after 5 years from 1% with r = 0.5/yr?', 0.110, 0.002, r`$1/(1+99e^{-2.5})=0.110$.`, 'Logistic growth'),
      nq('application', 'Two regions joined by one edge, β = 0.1/yr: rate at which their difference decays (per year)?', 0.2, 0, r`Laplacian eigenvalue 2, so $2\beta=0.2$.`, 'Network diffusion'),
      mc('concept', 'Why does a network diffusion model favour well-connected regions as early sites of spread?', [
        ['Pathology moves along edges, so regions with many or strong connections receive it sooner', 'Correct.'],
        ['Hubs produce more protein', 'Not assumed by the model.'],
        ['Diffusion ignores connections', 'It is defined by them.'],
        ['Because hubs are larger', 'Size is not in the model.'],
      ], 'Spread follows the Laplacian.', 'Network spread'),
      mc('transfer', 'Two models fit an atrophy pattern equally: diffusion from a seed, and regional gene expression of vulnerability. What would help separate them?', [
        ['Longitudinal data on the order of involvement, and individual differences in connectivity', 'Correct.'],
        ['A better fit of the same snapshot', 'Equal fits cannot decide.'],
        ['Choosing the simpler-sounding model', 'Not evidence.'],
        ['Nothing can', 'Different predictions exist.'],
      ], 'Discriminating predictions decide between models.', 'Model comparison'),
      mc('interpretation', 'A spreading model predicts a patient’s future atrophy map from one scan. What is the responsible use?', [
        ['As a research hypothesis about group patterns, not a clinical prediction for that person', 'Correct.'],
        ['To tell the patient their prognosis', 'Not validated for individuals.'],
        ['To choose treatment', 'Not a clinical tool.'],
        ['To prove the disease is prion-like', 'A fit is not proof.'],
      ], 'Models of disease are not diagnostic tools.', 'Responsible use', 3),
    ],
  },
  {
    id: 'cns-u17-17-2',
    title: 'Network Degeneration and Limits of Disease Models',
    safety: CNS_SAFETY,
    core: r`**Network degeneration.** As neurons and connections are lost, network measures change. Models remove nodes or weaken edges and track:
- **Global efficiency** $E=\frac1{N(N-1)}\sum_{i\ne j}1/d_{ij}$ (unconnected pairs count 0): how easily information moves.
- **Fragmentation**: the size of the largest connected component.

Random loss is usually tolerated well; **targeted** loss of hubs fragments networks quickly. Neurodegeneration often affects hub-rich regions (in Alzheimer’s disease, parts of the default-mode network), which may explain why moderate damage can have large effects on cognition. Hubs are also metabolically busy, one proposed reason they are vulnerable.

**Compensation and thresholds.** Brains compensate: surviving neurons sprout, receptors up-regulate, other regions take over. Symptoms often appear only after substantial loss. A simple model with exponential loss at rate $k$ and a symptom threshold at fraction $\theta$ lost gives onset at $t=\ln\frac1{1-\theta}/k$; with $k=2\%$/yr (illustrative) and $\theta=30\%$, about 18 years of silent loss. This is a teaching model; real thresholds vary between people and diseases and are debated.

**Models of Alzheimer’s and Parkinson’s disease.** Examples include: amyloid–tau interaction models; network spread models (Unit 17.1); basal-ganglia circuit models of Parkinson’s disease in which dopamine loss changes the balance of direct and indirect pathways and promotes beta-band oscillations; and models of deep brain stimulation effects on those oscillations.

**Limits of disease models.**
- **Identifiability**: many parameters, few and noisy data; several parameter sets fit.
- **Heterogeneity**: patients differ; group-average models may describe no individual.
- **Missing biology**: inflammation, vascular factors, genetics, co-pathologies.
- **Validation**: predictions need testing on independent, longitudinal data, ideally prospectively.
- **Ethics**: models must not be presented as diagnoses or prognoses for individuals without clinical validation.

Good disease models make clear, falsifiable predictions and state what would refute them.`,
    terms: [
      ['Global efficiency', 'Mean inverse shortest path length; high when information moves easily across the network.'],
      ['Targeted attack', 'Removal of the most connected nodes first.'],
      ['Compensation', 'Changes in surviving tissue that maintain function despite damage.'],
      ['Identifiability', 'Whether the data determine a model’s parameters uniquely.'],
    ],
    math: [
      [r`E=\frac1{N(N-1)}\sum_{i\ne j}\frac1{d_{ij}}`, 'Global efficiency.'],
      [r`t_\text{onset}=\frac1k\ln\frac1{1-\theta}`, 'Onset time in a toy loss-plus-threshold model.'],
    ],
    example: {
      title: 'Removing a hub',
      q: 'Network edges 1–2, 1–3, 2–3, 3–4. Find the global efficiency, then after removing node 1 and, separately, node 3.',
      a: r`Intact: distances 1,1,1,1,2,2, so $E=(4+0.5+0.5)/6=0.833$. Without node 1 (edges 2–3, 3–4): $E=(1+1+0.5)/3=0.833$, unchanged. Without node 3 (only 1–2 left): $E=(1+0+0)/3=0.333$. Losing the hub breaks the network.`,
    },
    pitfall: ['A model that fits a patient group predicts each patient’s course.', 'Group fits average over large individual differences. Without validation on individuals, a model says little about any one person.'],
    extension: ['Half-life of a cell population', r`With exponential loss at 2% per year, half the cells are gone after $\ln2/0.02=34.7$ years. Changing the rate to 3% shortens this to 23 years: small changes in rate have large effects over decades, which is why measuring rates is hard and important.`],
    checks: [
      { p: 'Global efficiency of the 4-node network after removing node 3?', hint: 'Only one pair stays connected.', num: 0.333, tol: 0.002, why: r`$1/3$.` },
      { p: 'Exponential loss at 2%/yr: time to lose 50% (years)?', hint: r`$\ln2/k$.`, num: 34.7, tol: 0.1, why: r`$0.693/0.02=34.7$.` },
    ],
    qs: [
      nq('application', 'Toy model: k = 2%/yr, symptoms at 30% loss. Onset time (years)?', 17.8, 0.1, r`$\ln(1/0.7)/0.02=17.8$.`, 'Threshold models'),
      nq('application', 'Global efficiency of the intact 4-node network?', 0.833, 0.002, 'From the worked example.', 'Efficiency'),
      nq('application', 'A model has 12 parameters fitted to 8 data points. How many more parameters than data points?', 4, 0, r`$12-8=4$: badly under-determined.`, 'Identifiability'),
      mc('concept', 'Why are networks more vulnerable to targeted than to random node loss?', [
        ['Hubs carry many shortest paths; removing them disconnects or lengthens many routes', 'Correct.'],
        ['Random loss removes more nodes', 'Same number removed.'],
        ['Peripheral nodes are more important', 'Usually not.'],
        ['Targeted loss is faster', 'Speed is not the reason.'],
      ], 'Heterogeneous degree makes hubs critical.', 'Vulnerability'),
      mc('transfer', 'A basal-ganglia model of Parkinson’s disease predicts stronger beta oscillations after dopamine loss. What test would challenge it?', [
        ['Recordings showing no beta change, or symptoms unchanged when beta is suppressed', 'Correct: falsifiable predictions.'],
        ['Fitting the same data better', 'Not a test.'],
        ['Adding parameters', 'Weakens tests.'],
        ['Nothing could', 'It makes testable claims.'],
      ], 'Models must risk being wrong.', 'Falsifiability'),
      mc('interpretation', 'A disease model fits the average of 50 patients well but no single patient. What is the right conclusion?', [
        ['It captures a group trend but may not describe the mechanism in individuals', 'Correct.'],
        ['It is the true mechanism for all', 'Not shown.'],
        ['Individuals are measured wrongly', 'Variability is real.'],
        ['It should be used clinically', 'Not validated.'],
      ], 'Beware the average patient.', 'Heterogeneity', 3),
    ],
  },

  /* ---------------- Unit 18: Neural Data Analysis ---------------- */
  {
    id: 'cns-u18-18-1',
    title: 'Spike Sorting, PSTHs and Spectral Analysis',
    core: r`**Spike sorting** turns a raw extracellular voltage into spike times of individual neurons.
1. **Filter** the signal (for example 300–3000 Hz) to remove slow LFP.
2. **Detect** spikes when the signal crosses a threshold. Quiroga, Nadasdy and Ben-Shaul (2004) set it from a robust noise estimate: $\theta=4\sigma_n$ with $\sigma_n=\text{median}(|x|)/0.6745$, which is not inflated by the spikes themselves.
3. **Extract features** of each waveform (principal components, wavelet coefficients).
4. **Cluster** waveforms so each cluster is one putative neuron.
5. **Check quality**: refractory-period violations (ISIs < 2 ms), cluster separation.

Sorting is never perfect; units are “putative single units” and errors (merging two cells, splitting one) affect every later analysis.

**The PSTH.** Align spikes to a stimulus on many trials, count them in time bins, and divide by (trials × bin width) to get rate:
$$\text{PSTH}(t)=\frac{n(t)}{K\,\Delta t}.$$
30 spikes in a 5 ms bin across 40 trials is 150 Hz. Smaller bins show detail but are noisier; smoothing with a kernel is common.

**Spectral analysis of LFP and EEG.** The Fourier transform decomposes a signal into frequencies. Key rules (Neuromatch W2D2):
- **Sampling** at $f_s$ resolves frequencies up to the **Nyquist** limit $f_s/2$; higher frequencies **alias**.
- A window of length $T$ gives **frequency resolution** $1/T$.
- The **power spectrum** shows power per frequency; LFP and EEG spectra fall roughly as $1/f^\alpha$, with bumps for rhythms (alpha near 10 Hz).
- **Tapers** (Hann, multitaper) reduce leakage; **time–frequency** methods (spectrograms, wavelets) show how power changes over time.`,
    terms: [
      ['Spike sorting', 'Detecting spikes in extracellular recordings and assigning them to individual neurons.'],
      ['PSTH', 'Trial-averaged spike rate as a function of time from an event.'],
      ['Nyquist frequency', 'Half the sampling rate; the highest frequency that can be represented.'],
      ['Frequency resolution', 'The spacing between resolvable frequencies, 1/T for a window of length T.'],
    ],
    math: [
      [r`\theta=4\,\frac{\text{median}|x|}{0.6745}`, 'Robust detection threshold.'],
      [r`\text{PSTH}=\frac{n}{K\Delta t}`, 'Rate from counts over K trials in bins of Δt.'],
      [r`f_\text{Nyq}=f_s/2,\quad\Delta f=1/T`, 'Sampling limits.'],
    ],
    example: {
      title: 'Setting a detection threshold',
      q: 'A filtered recording has median |x| = 20 μV. What threshold does the robust rule give?',
      a: r`$\sigma_n=20/0.6745=29.65$ μV; $\theta=4\times29.65=118.6$ μV. Using the ordinary standard deviation would be inflated by large spikes and set the threshold too high.`,
    },
    pitfall: ['Each cluster from spike sorting is a single neuron.', 'Clusters are putative units: two neurons with similar waveforms can merge, and one bursting neuron whose spikes shrink can split. Check refractory violations and cluster quality before claiming single units.'],
    extension: ['Why 0.6745?', 'For Gaussian noise the median of |x| is 0.6745σ, so dividing by 0.6745 recovers σ. The median ignores the rare large values that spikes add, which the standard deviation does not.'],
    checks: [
      { p: '30 spikes in one 5 ms bin across 40 trials. PSTH rate (Hz)?', hint: r`$n/(K\Delta t)$.`, num: 150, tol: 0, why: r`$30/(40\times0.005)=150$ Hz.` },
      { p: 'Frequency resolution of a 2 s window (Hz)?', hint: r`$1/T$.`, num: 0.5, tol: 0, why: '0.5 Hz.' },
    ],
    qs: [
      nq('application', 'EEG sampled at 250 Hz: Nyquist frequency (Hz)?', 125, 0, r`$250/2=125$ Hz.`, 'Sampling'),
      nq('application', 'Threshold for median |x| = 15 μV (μV)?', 88.96, 0.05, r`$4\times15/0.6745=88.96$ μV.`, 'Spike detection'),
      nq('application', 'A unit has 3 ISIs shorter than 2 ms among 1500. What percentage violates the refractory period?', 0.2, 0, r`$3/1500=0.2\%$.`, 'Sorting quality'),
      mc('concept', 'Why is the median-based noise estimate preferred for spike thresholds?', [
        ['It is not inflated by the large values the spikes themselves add', 'Correct.'],
        ['It is always smaller', 'Not the reason.'],
        ['It is faster to compute', 'Not the reason.'],
        ['It removes LFP', 'Filtering does that.'],
      ], 'Robust statistics resist outliers.', 'Detection'),
      mc('transfer', 'A 60 Hz component appears at 40 Hz in a signal sampled at 100 Hz. What happened?', [
        ['Aliasing: 60 Hz is above the 50 Hz Nyquist limit and folds to 100 − 60 = 40 Hz', 'Correct.'],
        ['The brain produced 40 Hz gamma', 'It is an artefact.'],
        ['Filtering shifted it', 'Filters do not shift frequency.'],
        ['Spectral leakage', 'Leakage spreads, not shifts.'],
      ], 'Sample above twice the highest frequency, or filter first.', 'Aliasing'),
      mc('interpretation', 'A PSTH shows a sharp peak at 20 ms, but with only 3 trials. What is the main caution?', [
        ['With so few trials the peak may be noise; more trials or a statistical test are needed', 'Correct.'],
        ['PSTHs cannot have peaks', 'They can.'],
        ['The bin must be 1 s', 'Not necessarily.'],
        ['It proves a 20 ms latency', 'Not with 3 trials.'],
      ], 'Trial counts set reliability.', 'PSTH', 3),
    ],
  },
  {
    id: 'cns-u18-18-2',
    title: 'Dimensionality Reduction and GLMs',
    core: r`Modern recordings capture hundreds to thousands of neurons. Two families of methods make sense of them.

**Dimensionality reduction** (Cunningham and Yu, 2014; Neuromatch W1D4).
- **PCA** finds orthogonal directions of greatest variance: the eigenvectors of the covariance matrix, ordered by eigenvalue. The fraction of variance explained by the first $k$ components is $\sum_{i\le k}\lambda_i/\sum_i\lambda_i$. With eigenvalues 6, 3 and 1, PC1 explains 60%, PC1–2 90%.
- **Factor analysis** separates shared variance from each neuron’s private noise.
- **GPFA** adds smoothness over time for single-trial trajectories.
- **Nonlinear methods** (t-SNE, UMAP, autoencoders) can reveal curved structure but distort distances; use them for visualisation with care.

Population activity often lies near a **low-dimensional manifold**: tens of dimensions for hundreds of neurons, reflecting shared inputs and recurrent dynamics.

**Generalised linear models (GLMs)** (Neuromatch W1D3; *Neuronal Dynamics* §10.1). Model a neuron’s spike count in each bin as Poisson with rate
$$\lambda_t=\exp\big(\beta_0+\mathbf k\cdot\mathbf s_t+\mathbf h\cdot\mathbf y_\text{hist}+\textstyle\sum_j\mathbf c_j\cdot\mathbf y^{(j)}_\text{hist}\big),$$
with a stimulus filter $\mathbf k$, a spike-history filter $\mathbf h$ (refractoriness, bursting) and coupling filters $\mathbf c_j$ from other neurons. The Poisson log-likelihood $\sum_t[y_t\log\lambda_t-\lambda_t]$ is concave in the parameters, so fitting has a single optimum. Pillow and colleagues (2008) fitted coupled GLMs to a complete population of primate retinal ganglion cells and showed that coupling improved prediction and decoding.

**Regularisation.** With many parameters, add a penalty (L2 ridge, L1 lasso) and choose its strength by cross-validation.

**Interpretation.** Coupling filters capture statistical dependence, not necessarily direct synapses: common input from unrecorded cells can produce the same effect.`,
    terms: [
      ['Principal component analysis', 'Projection onto orthogonal directions of maximal variance.'],
      ['Explained variance', 'The fraction of total variance captured by chosen components.'],
      ['Generalised linear model', 'A model whose rate is a fixed nonlinear function of a linear combination of covariates.'],
      ['Spike-history filter', 'A GLM term in which a neuron’s own recent spikes change its current rate.'],
    ],
    math: [
      [r`\text{EV}_k=\frac{\sum_{i\le k}\lambda_i}{\sum_i\lambda_i}`, 'Variance explained by k components.'],
      [r`\lambda_t=\exp(\beta_0+\mathbf k\cdot\mathbf s_t+\mathbf h\cdot\mathbf y_\text{hist})`, 'Poisson GLM rate.'],
      [r`\log L=\sum_t[y_t\log\lambda_t-\lambda_t-\log y_t!]`, 'Poisson log-likelihood.'],
    ],
    example: {
      title: 'A GLM prediction',
      q: 'A GLM has $\\beta_0=\\ln10$ and a stimulus weight 0.5. Predict the rate for stimulus value 2.',
      a: r`$\lambda=\exp(\ln10+0.5\times2)=10e^1=27.18$ Hz. Each unit of stimulus multiplies the rate by $e^{0.5}=1.65$: effects are multiplicative.`,
    },
    pitfall: ['If PCA finds three components explain 90% of variance, the brain uses a three-dimensional code.', 'PCA describes variance in the data recorded under the conditions tested. Simple tasks give low-dimensional data; richer tasks reveal more dimensions. Low dimensionality may reflect the experiment as much as the brain.'],
    extension: ['Concavity matters', 'With the exponential link and Poisson noise, the GLM log-likelihood is concave, so gradient methods always find the global optimum. That makes GLMs reliable to fit at scale, an important practical reason for their popularity.'],
    checks: [
      { p: 'Eigenvalues 6, 3, 1. Variance explained by PC1?', hint: 'Divide by the total.', num: 0.6, tol: 0, why: r`$6/10=0.6$.` },
      { p: 'Poisson log-likelihood of observing 3 spikes when λ = 2 (natural log)?', hint: r`$3\ln2-2-\ln6$.`, num: -1.712, tol: 0.002, why: r`$2.079-2-1.792=-1.712$.` },
    ],
    qs: [
      nq('application', 'Variance explained by PC1–PC2 for eigenvalues 6, 3, 1?', 0.9, 0, r`$9/10=0.9$.`, 'PCA'),
      nq('application', 'GLM rate with β₀ = ln 10, weight 0.5, stimulus 2 (Hz)?', 27.18, 0.02, 'From the example.', 'GLM'),
      nq('application', 'By what factor does that GLM’s rate change per unit of stimulus?', 1.649, 0.002, r`$e^{0.5}=1.649$.`, 'GLM'),
      mc('concept', 'Why does a GLM include a spike-history filter?', [
        ['To capture refractoriness, bursting and adaptation, which depend on the neuron’s own recent spikes', 'Correct.'],
        ['To model the stimulus', 'That is the stimulus filter.'],
        ['To remove noise', 'Not its role.'],
        ['To reduce dimensionality', 'Not its role.'],
      ], 'History terms make Poisson models realistic.', 'GLM'),
      mc('transfer', 'A coupling filter from neuron A to B is strongly positive. What can you claim?', [
        ['A’s spikes predict B’s; a direct synapse is one possibility, common input another', 'Correct.'],
        ['A synapses onto B', 'Not established.'],
        ['B inhibits A', 'Not implied.'],
        ['The filter is meaningless', 'It captures dependence.'],
      ], 'Statistical coupling is not anatomy.', 'Interpretation'),
      mc('interpretation', 'Neural data from a two-choice task is 3-dimensional; from a rich naturalistic task, 20-dimensional. What does this suggest?', [
        ['Measured dimensionality depends on task complexity', 'Correct.'],
        ['The brain changes size', 'No.'],
        ['PCA is broken', 'It works.'],
        ['One dataset is fake', 'Not implied.'],
      ], 'Dimensionality reflects the experiment too.', 'Dimensionality', 3),
    ],
  },

  /* ---------------- Unit 19: Neural Simulation ---------------- */
  {
    id: 'cns-u19-19-1',
    title: 'Numerical Integration of Neuron Models',
    core: r`Neuron models are differential equations; simulation means approximating their solutions step by step (Neuromatch W0D4 “Numerical methods”).

**Explicit methods.** For $\dot y=f(y)$ with step $h$:
- **Forward Euler**: $y_{n+1}=y_n+hf(y_n)$. First order: global error ∝ $h$.
- **Heun / RK2**: average the slope at the start and at an Euler-predicted end. Second order: error ∝ $h^2$.
- **RK4**: four slope evaluations per step. Fourth order: halving $h$ cuts the error about 16-fold.

On $\dot y=-y$ with $y_0=1$ and $h=0.5$ the exact value is 0.6065; Euler gives 0.5, Heun 0.625, RK4 0.6068.

**Stability and stiffness.** Explicit methods are stable on $\dot y=-y/\tau$ only for $h<2\tau$ (Euler). If the fastest time constant is tiny (Na⁺ activation) while you care about slow dynamics, explicit steps must still be tiny: the problem is **stiff**. **Implicit** methods evaluate the slope at the new point; backward Euler $y_{n+1}=y_n/(1+h/\tau)$ is stable for any step. NEURON uses implicit (backward Euler or Crank–Nicolson) integration for its cable equations.

**Events and resets.** Integrate-and-fire models have discontinuities: when $V$ crosses θ between steps, the exact crossing time is lost. Errors in spike times of up to one step result; interpolation or exact integration for linear models fixes this.

**Exact integration.** Linear subthreshold dynamics can be stepped exactly with a matrix exponential, $\mathbf y_{n+1}=e^{Ah}\mathbf y_n+\dots$, as NEST does for many models.

**Checking.** Always confirm that results do not change when $h$ is halved, and test the code on a case with a known answer.`,
    terms: [
      ['Order of a method', 'How fast the global error shrinks with step size: error ∝ h^p for a p-th order method.'],
      ['Runge–Kutta methods', 'Explicit methods that combine several slope evaluations per step for higher order.'],
      ['Stiff system', 'A system with widely separated time scales that forces explicit methods to take tiny steps.'],
      ['Implicit method', 'A method using the slope at the new time point; stable for stiff problems.'],
    ],
    math: [
      [r`y_{n+1}=y_n+\tfrac h6(k_1+2k_2+2k_3+k_4)`, 'Classical RK4.'],
      [r`y_{n+1}=\frac{y_n}{1+h/\tau}`, 'Backward Euler on a linear decay.'],
      [r`\text{error}\propto h^p`, 'Global error of a p-th order method.'],
    ],
    example: {
      title: 'Three methods, one step',
      q: 'Take one step h = 0.5 on $\\dot y=-y$, $y_0=1$, with Euler, Heun and RK4.',
      a: r`Euler: $1-0.5=0.5$. Heun: predictor 0.5, average slope $(-1-0.5)/2=-0.75$, so $0.625$. RK4: $k_1=-1$, $k_2=-0.75$, $k_3=-0.8125$, $k_4=-0.59375$; $y=1+\tfrac{0.5}{6}(-4.71875)=0.6068$. Exact 0.6065.`,
    },
    pitfall: ['A higher-order method is always better.', 'Higher order helps for smooth problems. With resets, thresholds or stiffness, a simple method with event handling or an implicit method can be more accurate and faster.'],
    extension: ['Error budget', 'In large network simulations the dominant error is often not the integrator but the spike-time discretisation at grid points, which can change network synchrony. Exact or interpolated spike times are worth more than higher-order integration.'],
    checks: [
      { p: 'RK4 is fourth order. Halving h reduces the global error by about what factor?', hint: r`$2^4$.`, num: 16, tol: 0, why: '16.' },
      { p: 'Backward Euler on $\\dot y=-y$, $y_0=1$, h = 0.5. y₁?', hint: r`$y_0/(1+h)$.`, num: 0.667, tol: 0.002, why: r`$1/1.5=0.667$.` },
    ],
    qs: [
      nq('application', 'Heun’s method on the example step gives?', 0.625, 0, 'From the worked example.', 'RK2'),
      nq('application', 'RK4 on the example step gives (4 decimals)?', 0.6068, 0.0002, 'From the worked example.', 'RK4'),
      nq('application', 'Forward Euler on a decay with τ = 1 ms: largest stable step (ms)?', 2, 0, r`$h<2\tau$.`, 'Stability'),
      mc('concept', 'Why is backward Euler stable for any step on a decaying system?', [
        ['Its update divides by (1 + h/τ), which is always below 1 in magnitude', 'Correct.'],
        ['It uses smaller steps internally', 'It does not.'],
        ['It ignores the derivative', 'It uses the derivative at the new point.'],
        ['It is fourth order', 'It is first order.'],
      ], 'Implicit methods damp errors.', 'Implicit methods'),
      mc('transfer', 'Simulating HH with forward Euler, you find you need h = 0.001 ms for stability. What is a better strategy?', [
        ['Use exponential Euler for the gates or an implicit or adaptive method', 'Correct.'],
        ['Use h = 1 ms and ignore the instability', 'Results would be wrong.'],
        ['Remove the Na⁺ channel', 'That changes the model.'],
        ['Simulate fewer milliseconds', 'Does not fix stability.'],
      ], 'Match the method to stiffness.', 'Choosing integrators'),
      mc('interpretation', 'Two LIF network simulations with h = 0.1 ms and h = 0.01 ms show different synchrony. What is the likely cause?', [
        ['Spike times locked to the grid at the larger step change network interactions', 'Correct.'],
        ['The model is chaotic so nothing can be trusted', 'Statistics can still converge.'],
        ['h = 0.01 ms is unstable', 'Smaller steps are more stable.'],
        ['The neurons differ', 'Same model.'],
      ], 'Discretisation of spikes can matter more than integration order.', 'Spike-time errors', 3),
    ],
  },
  {
    id: 'cns-u19-19-2',
    title: 'Simulators and Reproducible Workflows',
    core: r`**Simulators.** Writing every model from scratch is slow and error-prone. Three widely used open-source simulators:
- **NEURON** (Hines and Carnevale, 1997): detailed multicompartment neurons with cable equations, channel mechanisms written in NMODL, and networks. Best for morphology and biophysics.
- **Brian 2** (Stimberg, Brette and Goodman, 2019): models written as equations in Python, compiled to fast code. Best for flexibility and teaching.
- **NEST** (Gewaltig and Diesmann, 2007): large networks of point neurons, parallel across many computers. Best for scale.

Choose by question: dendrites and channels → NEURON; new model equations → Brian; millions of point neurons → NEST.

**Costs.** Memory and time scale with neurons, synapses and steps. 10⁵ neurons with 10⁴ synapses each and 8 bytes per synapse need about 8 GB just for weights. One second at 0.1 ms steps is 10 000 steps.

**Reproducibility.** A simulation result should be regenerable by others, and by you a year later. Sandve and colleagues (2013) give ten rules, including:
- record how every result was produced;
- avoid manual data manipulation steps;
- archive exact versions of all external programs;
- version-control all custom scripts;
- record all intermediate results where possible;
- note the underlying **random seeds**;
- store the raw data behind plots;
- provide public access to scripts, runs and results.

**In practice.** Use version control (git), pin package versions (a lock file or container), set and record seeds, write scripts that regenerate each figure from raw output, and test the code on cases with known answers (for example, an LIF with constant input against the analytic f–I curve). Model description standards (NeuroML, PyNN) let one model run on several simulators; agreement between simulators is a strong check.`,
    terms: [
      ['NEURON', 'A simulator for detailed multicompartment neurons and networks.'],
      ['Brian 2', 'A Python simulator that takes model equations as text.'],
      ['NEST', 'A simulator for very large networks of point neurons.'],
      ['Random seed', 'The number that initialises a pseudo-random generator, making a stochastic run repeatable.'],
    ],
    math: [
      [r`\text{memory}\approx N\times K\times b`, 'Weight memory: neurons × synapses each × bytes per synapse.'],
      [r`n_\text{steps}=T/h`, 'Steps for duration T and step h.'],
    ],
    example: {
      title: 'Sizing a simulation',
      q: '100 000 neurons each with 10 000 synapses, 8 bytes per synapse, simulated for 10 s at 0.1 ms steps. Memory for weights and number of steps?',
      a: r`$10^5\times10^4\times8=8\times10^9$ bytes, 8 GB. Steps: $10/10^{-4}=10^5$. If the run takes 100 s of wall-clock time, it is 10 times slower than real time.`,
    },
    pitfall: ['Setting a random seed makes results trustworthy.', 'A seed makes one run repeatable. A result should hold across many seeds; a finding that appears for one seed only is noise. Report variability across seeds.'],
    extension: ['Cross-simulator checks', 'Running the same NeuroML or PyNN model in two simulators and getting the same statistics catches bugs in either and in the model description. Disagreement is informative: it often reveals numerical or event-handling differences.'],
    checks: [
      { p: 'Weight memory for 10⁵ neurons × 10⁴ synapses × 8 bytes (GB)?', hint: 'Multiply.', num: 8, tol: 0, why: r`$8\times10^9$ bytes.` },
      { p: 'Steps to simulate 1 s at 0.1 ms?', hint: r`$T/h$.`, num: 10000, tol: 0, why: r`$1/10^{-4}=10\,000$.` },
    ],
    qs: [
      nq('application', 'A run of 10 s model time takes 100 s on the computer. How many times slower than real time?', 10, 0, r`$100/10=10$.`, 'Performance'),
      nq('application', 'Same network with 4 bytes per synapse: weight memory (GB)?', 4, 0, r`$10^9\times4$ bytes.`, 'Memory'),
      nq('application', 'Steps to simulate 10 s at 0.025 ms?', 400000, 0, r`$10/2.5\times10^{-5}=4\times10^5$.`, 'Steps'),
      mc('concept', 'Which simulator best suits a detailed model of a pyramidal neuron’s dendritic tree with many channel types?', [
        ['NEURON', 'Correct.'],
        ['NEST', 'Designed for point-neuron networks.'],
        ['A spreadsheet', 'Not practical.'],
        ['None; it cannot be simulated', 'It can.'],
      ], 'Match tool to question.', 'Simulators'),
      mc('transfer', 'A colleague cannot reproduce your figure; you edited the data by hand in a spreadsheet. Which rule did you break?', [
        ['Avoid manual data manipulation steps; script every step', 'Correct (Sandve et al., 2013).'],
        ['Use a faster computer', 'Not a reproducibility rule.'],
        ['Use more neurons', 'Irrelevant.'],
        ['Use a different simulator', 'Not the issue.'],
      ], 'Script everything.', 'Reproducibility'),
      mc('interpretation', 'A network shows oscillations with seed 1 but not with seeds 2–10. What should you report?', [
        ['That oscillations are not robust across seeds, with the statistics over all seeds', 'Correct.'],
        ['Only seed 1, the interesting run', 'Selective reporting.'],
        ['That the model oscillates', 'Not supported.'],
        ['Nothing; seeds do not matter', 'They do.'],
      ], 'Results must hold across realisations.', 'Robustness', 3),
    ],
  },

  /* ---------------- Unit 20: Computational Research Methods ---------------- */
  {
    id: 'cns-u20-20-1',
    title: 'Model Fitting and Comparison',
    core: r`**Fitting** finds parameters that make a model match data (Neuromatch W1D2).
- **Least squares** minimises the summed squared error; it is maximum likelihood under Gaussian noise.
- **Maximum likelihood (ML)** maximises $\log L(\theta)=\sum\log P(\text{data}_i\mid\theta)$; for spikes use Poisson or point-process likelihoods.
- **Uncertainty**: bootstrapping (refit on resampled data) gives confidence intervals without strong assumptions.

**Comparing models.** A model with more parameters always fits at least as well, so fit alone cannot choose. Common tools:
- **AIC** $=2k-2\log L$. Lower is better. Estimates out-of-sample prediction error.
- **BIC** $=k\ln n-2\log L$. Penalises parameters more as data grow; approximates the evidence for a model.
- **Likelihood-ratio test** for nested models: $2\Delta\log L$ follows $\chi^2$ with degrees of freedom equal to the extra parameters.
- **Cross-validation**: fit on part of the data, evaluate on the rest; repeat over folds. Direct and assumption-light.

**A worked comparison.** With $n=100$ observations, model A ($k=2$, $\log L=-120$) and model B ($k=5$, $\log L=-116$):
- AIC: A 244, B 242: AIC prefers B.
- BIC: A 249.2, B 255.0: BIC prefers A.
- LR test: $2\times4=8$ on 3 df, $p=0.046$.

The criteria can disagree; report several, and prefer cross-validated prediction when possible.

**Reading modelling papers.** Ask: What question? Which data constrain which parameters? What alternatives were compared, and how? Were predictions tested on new data? What would have refuted the model?`,
    terms: [
      ['Maximum likelihood', 'Choosing parameters that make the observed data most probable under the model.'],
      ['AIC', 'Akaike information criterion: 2k − 2 log L.'],
      ['BIC', 'Bayesian information criterion: k ln n − 2 log L.'],
      ['Cross-validation', 'Estimating predictive performance by evaluating on data not used for fitting.'],
    ],
    math: [
      [r`\text{AIC}=2k-2\log L`, 'Akaike.'],
      [r`\text{BIC}=k\ln n-2\log L`, 'Bayesian information criterion.'],
      [r`2(\log L_1-\log L_0)\sim\chi^2_{k_1-k_0}`, 'Likelihood-ratio test for nested models.'],
    ],
    example: {
      title: 'Do the criteria agree?',
      q: 'n = 100. Model A: k = 2, log L = −120. Model B: k = 5, log L = −116. Compare with AIC and BIC.',
      a: r`AIC: A $=4+240=244$, B $=10+232=242$; B wins by 2. BIC: A $=2\ln100+240=249.2$, B $=5\ln100+232=255.0$; A wins by 5.8. BIC penalises B’s three extra parameters more heavily.`,
    },
    pitfall: ['The model with the lowest AIC is the true model.', 'AIC estimates which model will predict new data best among those compared. The true process may be none of them; AIC ranks candidates, it does not certify truth.'],
    extension: ['Small samples', r`With few data, AIC under-penalises. The corrected AICc $=\text{AIC}+\frac{2k(k+1)}{n-k-1}$ adds a term; for model B with n = 100 it is 242.64.`],
    checks: [
      { p: 'Likelihood-ratio statistic 8 with 3 df. p-value?', hint: 'Use a χ² table or software.', num: 0.046, tol: 0.001, why: r`$P(\chi^2_3>8)=0.046$.` },
      { p: 'BIC of model B (k 5, log L −116, n 100)?', hint: r`$k\ln n-2\log L$.`, num: 255.03, tol: 0.02, why: r`$5\times4.605+232=255.03$.` },
    ],
    qs: [
      nq('application', 'AIC of model A (k 2, log L −120)?', 244, 0, r`$4+240$.`, 'AIC'),
      nq('application', 'Likelihood-ratio statistic 4 with 3 df. p-value?', 0.2615, 0.001, r`$P(\chi^2_3>4)=0.2615$.`, 'LR test'),
      nq('application', 'AICc of model B (k 5, n 100, AIC 242)?', 242.64, 0.01, r`$242+60/94=242.64$.`, 'AICc'),
      mc('concept', 'Why can’t goodness of fit alone choose between models?', [
        ['More parameters always fit at least as well, including fitting noise', 'Correct.'],
        ['Fit is always perfect', 'It is not.'],
        ['Fit ignores data', 'It uses data.'],
        ['Fit penalises parameters', 'It does not.'],
      ], 'Penalise complexity or test out of sample.', 'Model comparison'),
      mc('transfer', 'AIC prefers model B, BIC prefers model A. What is a sensible next step?', [
        ['Use cross-validation or new data to compare their predictions directly', 'Correct.'],
        ['Report only the criterion that supports your hypothesis', 'Selective reporting.'],
        ['Average AIC and BIC', 'Meaningless.'],
        ['Abandon both models', 'Premature.'],
      ], 'Disagreement calls for direct predictive tests.', 'Model comparison'),
      mc('interpretation', 'A complex model wins by AIC but its parameters have huge confidence intervals. What does this suggest?', [
        ['It predicts slightly better, but its parameters are not well determined, so mechanistic claims are weak', 'Correct.'],
        ['The parameters are precisely known', 'Opposite.'],
        ['AIC is invalid', 'Not necessarily.'],
        ['The simpler model is proven wrong', 'Not proven.'],
      ], 'Prediction and parameter interpretation are different goals.', 'Identifiability', 3),
    ],
  },
  {
    id: 'cns-u20-20-2',
    title: 'Designing and Reporting a Modelling Study',
    core: r`Wilson and Collins (2019) give ten simple rules for computational modelling of behavioural data; with Neuromatch’s “Modeling practice” steps they make a practical recipe.

**Before modelling.**
1. **Frame a precise question.** “How do mice learn the value of two levers?” is answerable; “how does learning work?” is not.
2. **Design the experiment for the model.** The task must make the candidate models predict different behaviour; otherwise no data can separate them.
3. **Choose candidate models**, including simple baselines (random choice, win-stay/lose-shift) that a sophisticated model must beat.

**Check the models before the data.**
4. **Simulate** each model on the task: does it behave sensibly?
5. **Parameter recovery**: simulate data with known parameters, fit, and check that the fitted values match. If they do not, the parameters cannot be interpreted.
6. **Model recovery**: simulate from each model, fit all models, and check that the generating model wins. A confusion matrix summarises this. If model A’s data are often best fit by B, the comparison cannot be trusted.

**Fit and validate.**
7. Fit to real data (multiple starting points to avoid local optima).
8. Compare models (Unit 20.1).
9. **Validate** the winner by simulating it with fitted parameters: does it reproduce the qualitative patterns in the data, not just the likelihood?
10. Analyse the parameters (and their relation to brain measures) only after these checks.

**Report.** State all models tried, including failures; share code and data (open data and reproducibility, Unit 19); give parameter uncertainties; list assumptions and what the model cannot explain.

**Computational cost.** Grid searches grow fast: 3 parameters at 20 values each is 8000 simulations; at 0.5 s each, about 67 minutes. Recovery studies multiply this by the number of simulated datasets, so plan compute early.`,
    terms: [
      ['Parameter recovery', 'Fitting simulated data with known parameters to check that fitting returns them.'],
      ['Model recovery', 'Checking that data simulated from a model are best fit by that same model.'],
      ['Confusion matrix', 'A table of which model wins when each model generated the data.'],
      ['Posterior predictive check', 'Simulating the fitted model to see whether it reproduces key features of the data.'],
    ],
    math: [
      [r`n_\text{sims}=\prod_im_i`, 'Grid size: values per parameter multiplied together.'],
      [r`P(\text{correct recovery})=\frac{\text{diagonal}}{\text{row total}}`, 'Recovery rate from a confusion matrix row.'],
    ],
    example: {
      title: 'Planning a recovery study',
      q: 'A model has 3 parameters; you grid each at 20 values, and each simulation takes 0.5 s. How long is one grid search? Model recovery uses 100 datasets from each of 2 models, fit by both: how many fits?',
      a: r`$20^3=8000$ simulations, $8000\times0.5=4000$ s ≈ 66.7 minutes per grid search. Recovery: $2\times100\times2=400$ fits, about 444 hours if each is a full grid search; so use gradient-based fitting or a coarser grid.`,
    },
    pitfall: ['If a model fits well, its fitted parameters can be compared between groups.', 'Only if parameter recovery succeeded. Parameters that trade off against each other can differ between groups for reasons that have nothing to do with the groups.'],
    extension: ['Why include baselines?', 'A reinforcement-learning model that fits better than random choice is unimpressive; one that beats win-stay/lose-shift and a perseveration model shows the extra structure is needed. Baselines make claims meaningful.'],
    checks: [
      { p: '3 parameters at 20 values each. Grid size?', hint: r`$20^3$.`, num: 8000, tol: 0, why: '8000.' },
      { p: 'At 0.5 s per simulation, how many minutes for that grid?', hint: 'Convert seconds to minutes.', num: 66.7, tol: 0.1, why: r`$4000/60=66.7$.` },
    ],
    qs: [
      nq('application', 'Model A generated 100 datasets; A won 85 and B 15. Recovery rate for A?', 0.85, 0, r`$85/100$.`, 'Model recovery'),
      nq('application', 'Number of fits for model recovery with 3 models, 50 datasets each, each fit by all models?', 450, 0, r`$3\times50\times3=450$.`, 'Model recovery'),
      nq('application', '4 parameters at 10 values each: grid size?', 10000, 0, r`$10^4$.`, 'Planning'),
      mc('concept', 'What does parameter recovery test?', [
        ['Whether fitting returns the parameters that generated the data, so they can be interpreted', 'Correct.'],
        ['Whether the model is true', 'Not tested.'],
        ['Whether the experiment was run correctly', 'Not this.'],
        ['Whether participants paid attention', 'Not this.'],
      ], 'Recovery comes before interpretation.', 'Parameter recovery'),
      mc('transfer', 'Model recovery shows data from model A are best fit by model B 40% of the time. What should you do?', [
        ['Change the task or models so they make more distinct predictions before collecting data', 'Correct.'],
        ['Proceed and trust whatever wins', 'The comparison is unreliable.'],
        ['Drop model A because it is weak', 'It is not weak; the design is.'],
        ['Report only the 60%', 'Selective.'],
      ], 'Design experiments to separate models.', 'Experimental design'),
      mc('interpretation', 'A study reports one model, no alternatives, no recovery checks, and strong group differences in a parameter. How confident should you be?', [
        ['Cautious: without alternatives and recovery, the parameter difference may not mean what is claimed', 'Correct.'],
        ['Very confident; the model fits', 'Fit is not validation.'],
        ['The study is fraudulent', 'Too strong.'],
        ['Models can never be trusted', 'With checks they can.'],
      ], 'Good practice is what earns trust.', 'Evaluating studies', 3),
    ],
  },
];
