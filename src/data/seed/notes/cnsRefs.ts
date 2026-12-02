import type { Reference } from '../../../domain/types';
import type { NoteSpec } from './build';

/**
 * Section-level sources for every Computational Neuroscience topic.
 * - W. Gerstner, W. M. Kistler, R. Naud and L. Paninski, Neuronal Dynamics
 *   (Cambridge University Press, 2014; free online edition). © Cambridge
 *   University Press: only chapter and section titles are cited, as listed in
 *   the online table of contents (fetched 2026-12-02; chapters 1–13).
 * - Neuromatch Academy Computational Neuroscience (CC BY 4.0): day and
 *   tutorial titles from the course site navigation.
 * - Original papers, each DOI checked on Crossref on 2026-12-02.
 * Full report: docs/verification/computational_neuroscience.md.
 */

const ND_URL = 'https://neuronaldynamics.epfl.ch/online/index.html';
const NMA_URL = 'https://compneuro.neuromatch.io/tutorials/intro.html';

const P = (id: string, title: string, author: string, doi: string): Reference => ({ id: `ref-cns-${id}`, title, author, url: `https://doi.org/${doi}` });

const MCP = P('mcculloch-pitts-1943', 'A logical calculus of the ideas immanent in nervous activity', 'W. S. McCulloch and W. Pitts, Bull. Math. Biophys. 5, 115–133 (1943)', '10.1007/BF02478259');
const RALL = P('rall-1959', 'Branching dendritic trees and motoneuron membrane resistivity', 'W. Rall, Exp. Neurol. 1, 491–527 (1959)', '10.1016/0014-4886(59)90046-9');
const HH52 = P('hodgkin-huxley-1952', 'A quantitative description of membrane current and its application to conduction and excitation in nerve', 'A. L. Hodgkin and A. F. Huxley, J. Physiol. 117, 500–544 (1952)', '10.1113/jphysiol.1952.sp004764');
const NEHER = P('neher-sakmann-1976', 'Single-channel currents recorded from membrane of denervated frog muscle fibres', 'E. Neher and B. Sakmann, Nature 260, 799–802 (1976)', '10.1038/260799a0');
const LAPICQUE = P('brunel-2007', 'Lapicque’s 1907 paper: from frogs to integrate-and-fire', 'N. Brunel and M. C. W. van Rossum, Biol. Cybern. 97, 337–339 (2007)', '10.1007/s00422-007-0190-0');
const IZH = P('izhikevich-2003', 'Simple model of spiking neurons', 'E. M. Izhikevich, IEEE Trans. Neural Netw. 14, 1569–1572 (2003)', '10.1109/TNN.2003.820440');
const ADEX = P('brette-gerstner-2005', 'Adaptive exponential integrate-and-fire model as an effective description of neuronal activity', 'R. Brette and W. Gerstner, J. Neurophysiol. 94, 3637–3642 (2005)', '10.1152/jn.00686.2005');
const EIF = P('fourcaud-trocme-2003', 'How spike generation mechanisms determine the neuronal response to fluctuating inputs', 'N. Fourcaud-Trocmé, D. Hansel, C. van Vreeswijk and N. Brunel, J. Neurosci. 23, 11628–11640 (2003)', '10.1523/JNEUROSCI.23-37-11628.2003');
const DESTEXHE = P('destexhe-1994', 'An efficient method for computing synaptic conductances based on a kinetic model of receptor binding', 'A. Destexhe, Z. F. Mainen and T. J. Sejnowski, Neural Comput. 6, 14–18 (1994)', '10.1162/neco.1994.6.1.14');
const TM97 = P('tsodyks-markram-1997', 'The neural code between neocortical pyramidal neurons depends on neurotransmitter release probability', 'M. V. Tsodyks and H. Markram, PNAS 94, 719–723 (1997)', '10.1073/pnas.94.2.719');
const MWT98 = P('markram-1998', 'Differential signaling via the same axon of neocortical pyramidal neurons', 'H. Markram, Y. Wang and M. Tsodyks, PNAS 95, 5323–5328 (1998)', '10.1073/pnas.95.9.5323');
const ABBOTT = P('abbott-1997', 'Synaptic depression and cortical gain control', 'L. F. Abbott, J. A. Varela, K. Sen and S. B. Nelson, Science 275, 221–224 (1997)', '10.1126/science.275.5297.221');
const ZUCKER = P('zucker-regehr-2002', 'Short-term synaptic plasticity', 'R. S. Zucker and W. G. Regehr, Annu. Rev. Physiol. 64, 355–405 (2002)', '10.1146/annurev.physiol.64.092501.114547');
const OJA = P('oja-1982', 'Simplified neuron model as a principal component analyzer', 'E. Oja, J. Math. Biol. 15, 267–273 (1982)', '10.1007/BF00275687');
const BCM = P('bcm-1982', 'Theory for the development of neuron selectivity: orientation specificity and binocular interaction in visual cortex', 'E. L. Bienenstock, L. N. Cooper and P. W. Munro, J. Neurosci. 2, 32–48 (1982)', '10.1523/JNEUROSCI.02-01-00032.1982');
const BIPOO = P('bi-poo-1998', 'Synaptic modifications in cultured hippocampal neurons: dependence on spike timing, synaptic strength, and postsynaptic cell type', 'G. Bi and M. Poo, J. Neurosci. 18, 10464–10472 (1998)', '10.1523/JNEUROSCI.18-24-10464.1998');
const SONG = P('song-2000', 'Competitive Hebbian learning through spike-timing-dependent synaptic plasticity', 'S. Song, K. D. Miller and L. F. Abbott, Nat. Neurosci. 3, 919–926 (2000)', '10.1038/78829');
const TURRIGIANO = P('turrigiano-1998', 'Activity-dependent scaling of quantal amplitude in neocortical neurons', 'G. G. Turrigiano et al., Nature 391, 892–896 (1998)', '10.1038/36103');
const SHANNON = P('shannon-1948', 'A mathematical theory of communication', 'C. E. Shannon, Bell Syst. Tech. J. 27, 379–423 (1948)', '10.1002/j.1538-7305.1948.tb01338.x');
const GEORGOPOULOS = P('georgopoulos-1986', 'Neuronal population coding of movement direction', 'A. P. Georgopoulos, A. B. Schwartz and R. E. Kettner, Science 233, 1416–1419 (1986)', '10.1126/science.3749885');
const SEUNG = P('seung-sompolinsky-1993', 'Simple models for reading neuronal population codes', 'H. S. Seung and H. Sompolinsky, PNAS 90, 10749–10753 (1993)', '10.1073/pnas.90.22.10749');
const MORENO = P('moreno-bote-2014', 'Information-limiting correlations', 'R. Moreno-Bote et al., Nat. Neurosci. 17, 1410–1417 (2014)', '10.1038/nn.3807');
const WC = P('wilson-cowan-1972', 'Excitatory and inhibitory interactions in localized populations of model neurons', 'H. R. Wilson and J. D. Cowan, Biophys. J. 12, 1–24 (1972)', '10.1016/S0006-3495(72)86068-5');
const HOPFIELD = P('hopfield-1982', 'Neural networks and physical systems with emergent collective computational abilities', 'J. J. Hopfield, PNAS 79, 2554–2558 (1982)', '10.1073/pnas.79.8.2554');
const AMIT = P('amit-1985', 'Storing infinite numbers of patterns in a spin-glass model of neural networks', 'D. J. Amit, H. Gutfreund and H. Sompolinsky, Phys. Rev. Lett. 55, 1530–1533 (1985)', '10.1103/PhysRevLett.55.1530');
const FITZHUGH = P('fitzhugh-1961', 'Impulses and physiological states in theoretical models of nerve membrane', 'R. FitzHugh, Biophys. J. 1, 445–466 (1961)', '10.1016/S0006-3495(61)86902-6');
const NAGUMO = P('nagumo-1962', 'An active pulse transmission line simulating nerve axon', 'J. Nagumo, S. Arimoto and S. Yoshizawa, Proc. IRE 50, 2061–2070 (1962)', '10.1109/JRPROC.1962.288235');
const STROGATZ = P('strogatz-2000', 'From Kuramoto to Crawford: exploring the onset of synchronization in populations of coupled oscillators', 'S. H. Strogatz, Physica D 143, 1–20 (2000)', '10.1016/S0167-2789(00)00094-4');
const SOFTKY = P('softky-koch-1993', 'The highly irregular firing of cortical cells is inconsistent with temporal integration of random EPSPs', 'W. R. Softky and C. Koch, J. Neurosci. 13, 334–350 (1993)', '10.1523/JNEUROSCI.13-01-00334.1993');
const WHITE00 = P('white-2000', 'Channel noise in neurons', 'J. A. White, J. T. Rubinstein and A. R. Kay, Trends Neurosci. 23, 131–137 (2000)', '10.1016/S0166-2236(99)01521-0');
const SUTTON = P('sutton-1988', 'Learning to predict by the methods of temporal differences', 'R. S. Sutton, Mach. Learn. 3, 9–44 (1988)', '10.1007/BF00115009');
const SCHULTZ = P('schultz-1997', 'A neural substrate of prediction and reward', 'W. Schultz, P. Dayan and P. R. Montague, Science 275, 1593–1599 (1997)', '10.1126/science.275.5306.1593');
const ERNST = P('ernst-banks-2002', 'Humans integrate visual and haptic information in a statistically optimal fashion', 'M. O. Ernst and M. S. Banks, Nature 415, 429–433 (2002)', '10.1038/415429a');
const RAO = P('rao-ballard-1999', 'Predictive coding in the visual cortex: a functional interpretation of some extra-classical receptive-field effects', 'R. P. N. Rao and D. H. Ballard, Nat. Neurosci. 2, 79–87 (1999)', '10.1038/4580');
const WATTS = P('watts-strogatz-1998', 'Collective dynamics of ‘small-world’ networks', 'D. J. Watts and S. H. Strogatz, Nature 393, 440–442 (1998)', '10.1038/30918');
const BULLMORE = P('bullmore-sporns-2009', 'Complex brain networks: graph theoretical analysis of structural and functional systems', 'E. Bullmore and O. Sporns, Nat. Rev. Neurosci. 10, 186–198 (2009)', '10.1038/nrn2575');
const WHITE86 = P('white-1986', 'The structure of the nervous system of the nematode Caenorhabditis elegans', 'J. G. White, E. Southgate, J. N. Thomson and S. Brenner, Phil. Trans. R. Soc. B 314, 1–340 (1986)', '10.1098/rstb.1986.0056');
const FLYWIRE = P('dorkenwald-2024', 'Neuronal wiring diagram of an adult brain', 'S. Dorkenwald et al., Nature 634, 124–138 (2024)', '10.1038/s41586-024-07558-y');
const RAJ = P('raj-2012', 'A network diffusion model of disease progression in dementia', 'A. Raj, A. Kuceyeski and M. Weiner, Neuron 73, 1204–1215 (2012)', '10.1016/j.neuron.2011.12.040');
const QUIROGA = P('quiroga-2004', 'Unsupervised spike detection and sorting with wavelets and superparamagnetic clustering', 'R. Q. Quiroga, Z. Nadasdy and Y. Ben-Shaul, Neural Comput. 16, 1661–1687 (2004)', '10.1162/089976604774201631');
const PILLOW = P('pillow-2008', 'Spatio-temporal correlations and visual signalling in a complete neuronal population', 'J. W. Pillow et al., Nature 454, 995–999 (2008)', '10.1038/nature07140');
const CUNNINGHAM = P('cunningham-yu-2014', 'Dimensionality reduction for large-scale neural recordings', 'J. P. Cunningham and B. M. Yu, Nat. Neurosci. 17, 1500–1509 (2014)', '10.1038/nn.3776');
const HINES = P('hines-carnevale-1997', 'The NEURON simulation environment', 'M. L. Hines and N. T. Carnevale, Neural Comput. 9, 1179–1209 (1997)', '10.1162/neco.1997.9.6.1179');
const BRIAN = P('stimberg-2019', 'Brian 2, an intuitive and efficient neural simulator', 'M. Stimberg, R. Brette and D. F. M. Goodman, eLife 8, e47314 (2019)', '10.7554/eLife.47314');
const NEST = P('gewaltig-2007', 'NEST (NEural Simulation Tool)', 'M.-O. Gewaltig and M. Diesmann, Scholarpedia 2, 1430 (2007)', '10.4249/scholarpedia.1430');
const WILSONCOLLINS = P('wilson-collins-2019', 'Ten simple rules for the computational modeling of behavioral data', 'R. C. Wilson and A. G. E. Collins, eLife 8, e49547 (2019)', '10.7554/eLife.49547');
const SANDVE = P('sandve-2013', 'Ten simple rules for reproducible computational research', 'G. K. Sandve, A. Nekrutenko, J. Taylor and E. Hovig, PLoS Comput. Biol. 9, e1003285 (2013)', '10.1371/journal.pcbi.1003285');

/** [Neuronal Dynamics sections, Neuromatch day: tutorials, papers]. */
type Row = [string[], string[], Reference[]];

const MAP: Record<string, Row> = {
  'cns-u1-1-1': [['1.1 Elements of Neuronal Systems', '1.5 What Can We Expect from Integrate-And-Fire Models?'], ['Model Types (W1D1): Tutorial 1 “What” models; Tutorial 2 “How” models; Tutorial 3 “Why” models'], [MCP]],
  'cns-u1-1-2': [['1.3.5 Linear Differential Equation vs. Linear Filter', '4.3 Phase plane analysis'], ['Modeling Practice (W2D1): Tutorial 1 Framing the Question', 'Calculus (W0D4): Tutorial 2 Differential Equations; Tutorial 3 Numerical Methods', 'Linear Algebra (W0D3): Tutorial 2 Matrices'], [WILSONCOLLINS]],
  'cns-u2-2-1': [['1.3.1 Integration of Inputs', '1.3.2 Pulse Input'], ['Python Workshop 1 (W0D1): LIF Neuron Part I'], [HH52]],
  'cns-u2-2-2': [['3.2 Spatial Structure: The Dendritic Tree', '3.2.1 Derivation of the Cable Equation', '3.4 Compartmental Models'], [], [RALL]],
  'cns-u3-3-1': [['2.1 Equilibrium potential', '2.1.1 Nernst potential', '2.1.2 Reversal Potential'], [], [HH52]],
  'cns-u3-3-2': [['2.2.2 Stochastic Channel Opening', '2.3 The Zoo of Ion Channels', '2.3.1 Framework for biophysical neuron models'], [], [NEHER]],
  'cns-u4-4-1': [['2.2 Hodgkin-Huxley Model', '2.2.1 Definition of the model', '2.2.3 Dynamics'], [], [HH52]],
  'cns-u4-4-2': [['2.2.3 Dynamics', '2.3.4 Subthreshold Effects', '4.4 Type I and Type II neuron models'], ['Calculus (W0D4): Tutorial 3 Numerical Methods'], [HH52]],
  'cns-u5-5-1': [['1.3 Integrate-And-Fire Models', '1.3.3 The Threshold for Spike Firing', '1.4 Limitations of the Leaky Integrate-and-Fire Model'], ['Biological Neuron Models (W2D4): Tutorial 1 The Leaky Integrate-and-Fire (LIF) Neuron Model', 'Python Workshop 2 (W0D2): LIF Neuron Part II'], [LAPICQUE]],
  'cns-u5-5-2': [['5.2 Exponential Integrate-and-Fire Model', '5.3 Quadratic Integrate and Fire', '6.1 Adaptive Exponential Integrate-and-Fire', '6.2 Firing Patterns'], [], [EIF, ADEX, IZH]],
  'cns-u6-6-1': [['3.1 Synapses', '3.1.2 Excitatory Synapses'], ['Biological Neuron Models (W2D4): Tutorial 3 Synaptic transmission - Models of static and dynamic synapses'], [DESTEXHE]],
  'cns-u6-6-2': [['3.1.1 Inhibitory Synapses', '1.4.2 Shunting Inhibition and Reversal Potential', '8.2.2 Balanced excitation and inhibition'], [], [DESTEXHE]],
  'cns-u7-7-1': [['3.1.3 Rapid synaptic dynamics'], ['Biological Neuron Models (W2D4): Tutorial 3 Synaptic transmission - Models of static and dynamic synapses'], [ZUCKER, MWT98]],
  'cns-u7-7-2': [['3.1.3 Rapid synaptic dynamics'], [], [ZUCKER, ABBOTT]],
  'cns-u8-8-1': [['3.1.3 Rapid synaptic dynamics'], ['Biological Neuron Models (W2D4): Tutorial 3 Synaptic transmission - Models of static and dynamic synapses'], [TM97, MWT98]],
  'cns-u8-8-2': [['3.1.3 Rapid synaptic dynamics', '10.1 Parameter optimization in linear and nonlinear models'], [], [TM97, ABBOTT]],
  'cns-u9-9-1': [[], ['Dimensionality Reduction (W1D4): Tutorial 2 Principal Component Analysis'], [OJA, BCM]],
  'cns-u9-9-2': [[], ['Biological Neuron Models (W2D4): Bonus Tutorial Spike-timing dependent plasticity (STDP)'], [BIPOO, SONG, TURRIGIANO]],
  'cns-u10-10-1': [['7.2 Mean Firing Rate', '7.6 The Problem of Neural Coding', '11.2.1 Receptive fields and Linear-Nonlinear Poisson Model'], ['Generalized Linear Models (W1D3): Tutorial 1 GLMs for Encoding'], [GEORGOPOULOS]],
  'cns-u10-10-2': [['7.6.2 Candidate temporal codes'], [], [SHANNON]],
  'cns-u11-11-1': [['11.3 Decoding', '11.3.1 Maximum a posteriori decoding', '11.3.3 Decoding in vision and neuroprosthetics'], ['Bayesian Decisions (W3D2): Tutorial 1 Bayes with a binary hidden state'], [GEORGOPOULOS, SEUNG]],
  'cns-u11-11-2': [['11.3.2 Assessing decoding uncertainty', '12.1 Columnar organization'], [], [SEUNG, MORENO]],
  'cns-u12-12-1': [['12.2 Identical Neurons: A Mathematical Abstraction', '12.4 From Microscopic to Macroscopic'], ['Dynamical Systems (W2D5): Tutorial 1 Neural Rate Models; Tutorial 2 Wilson-Cowan Model', 'Linear Systems (W2D3): Tutorial 1 Linear dynamical systems'], [WC]],
  'cns-u12-12-2': [['12.3 Connectivity Schemes'], [], [HOPFIELD, AMIT]],
  'cns-u13-13-1': [['4.2 Reduction to two dimensions', '4.3 Phase plane analysis', '4.4 Type I and Type II neuron models', '4.5 Threshold and excitability'], ['Dynamical Systems (W2D5): Tutorial 1 Neural Rate Models'], [FITZHUGH, NAGUMO]],
  'cns-u13-13-2': [['13.4.2 Synchrony, oscillations, and irregularity'], ['Dynamical Systems (W2D5): Tutorial 2 Wilson-Cowan Model'], [STROGATZ, WC]],
  'cns-u14-14-1': [['7.1 Spike train variability', '7.2.1 Rate as a Spike Count and Fano Factor', '7.3 Interval distribution and coefficient of variation', '7.5 Renewal statistics'], ['Biological Neuron Models (W2D4): Tutorial 2 Effects of Input Correlation'], [SOFTKY]],
  'cns-u14-14-2': [['2.2.2 Stochastic Channel Opening', '8.1 Noise input', '8.2 Stochastic spike arrival', '8.4 Diffusion limit and Fokker-Planck equation'], ['Linear Systems (W2D3): Tutorial 3 Combining determinism and stochasticity'], [WHITE00]],
  'cns-u15-15-1': [[], ['Reinforcement Learning (W3D4): Tutorial 1 Learning to Predict; Tutorial 2 Learning to Act: Multi-Armed Bandits; Tutorial 3 Learning to Act: Q-Learning; Tutorial 4 Model-Based Reinforcement Learning'], [SUTTON, SCHULTZ]],
  'cns-u15-15-2': [[], ['Bayesian Decisions (W3D2): Tutorial 2 Bayesian inference and decisions with continuous hidden state', 'Hidden Dynamics (W3D3): Tutorial 1 Sequential Probability Ratio Test'], [ERNST, RAO]],
  'cns-u16-16-1': [['12.3 Connectivity Schemes'], [], [WATTS, BULLMORE]],
  'cns-u16-16-2': [['12.3.6 Distance dependent connectivity'], ['Network Causality (W3D5): Tutorial 1 Interventions; Tutorial 2 Correlations'], [WHITE86, FLYWIRE, BULLMORE]],
  'cns-u17-17-1': [[], [], [RAJ]],
  'cns-u17-17-2': [[], [], [RAJ, BULLMORE]],
  'cns-u18-18-1': [['7.2.2 Rate as a Spike Density and the Peri-Stimulus-Time Histogram'], ['Signal Processing (W2D2): Tutorial 1 Sampling; Tutorial 2 Fourier Analysis; Tutorial 4 Time-Frequency Methods'], [QUIROGA]],
  'cns-u18-18-2': [['10.1.2 Generalized Linear Models', '10.2 Statistical Formulation of Encoding Models', '11.2.2 Multiple Neurons'], ['Generalized Linear Models (W1D3): Tutorial 1 GLMs for Encoding; Tutorial 2 Classifiers and regularizers', 'Dimensionality Reduction (W1D4): Tutorial 2 Principal Component Analysis; Tutorial 4 Nonlinear Dimensionality Reduction'], [PILLOW, CUNNINGHAM]],
  'cns-u19-19-1': [['3.4 Compartmental Models'], ['Calculus (W0D4): Tutorial 3 Numerical Methods'], [HINES]],
  'cns-u19-19-2': [[], [], [HINES, BRIAN, NEST, SANDVE]],
  'cns-u20-20-1': [['10.2.1 Parameter estimation', '10.3 Evaluating Goodness-of-fit'], ['Model Fitting (W1D2): Tutorial 1 Linear regression with MSE; Tutorial 2 Linear regression with MLE; Tutorial 3 Confidence intervals and bootstrapping; Tutorial 5 Model Selection: Bias-variance trade-off; Tutorial 6 Model Selection: Cross-validation'], [WILSONCOLLINS]],
  'cns-u20-20-2': [[], ['Modeling Practice (W2D1): Tutorial 1 Framing the Question'], [WILSONCOLLINS, SANDVE]],
};

export function cnsTopicRefs(id: string): Reference[] {
  const row = MAP[id];
  if (!row) throw new Error(`No sources for ${id}`);
  const [nd, nma, papers] = row;
  const refs: Reference[] = [];
  if (nd.length)
    refs.push({
      id: `ref-cns-nd-${id}`,
      title: `Neuronal Dynamics: ${nd.join('; ')}`,
      author: 'W. Gerstner, W. M. Kistler, R. Naud and L. Paninski (Cambridge University Press, 2014; free online edition)',
      url: ND_URL,
    });
  if (nma.length)
    refs.push({
      id: `ref-cns-nma-${id}`,
      title: `Neuromatch Academy Computational Neuroscience: ${nma.join('; ')}`,
      author: 'Neuromatch Academy (CC BY 4.0)',
      url: NMA_URL,
    });
  return [...refs, ...papers];
}

/** Attaches the section-level sources to each spec. */
export const withCnsRefs = (specs: NoteSpec[]): NoteSpec[] => specs.map((s) => ({ ...s, refs: s.refs ?? cnsTopicRefs(s.id) }));
