import type { CourseSpec } from '../build';

/**
 * Computational Neuroscience: twenty modules from membrane biophysics to
 * networks, learning, data analysis and research methods. Each module has two
 * topics at the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows Gerstner et al., Neuronal Dynamics (CUP 2014; free online),
 * the Neuromatch Academy Computational Neuroscience course (CC BY 4.0) and the
 * original papers cited per topic; wording is original. Verification:
 * docs/verification/computational_neuroscience.md.
 */
export const computationalNeuroscience: CourseSpec = {
  subject: {
    id: 'cns',
    name: 'Computational Neuroscience',
    shortName: 'Comp. Neuroscience',
    description: 'Mathematical and computational models of neurons, synapses, networks, learning and neural data, each with its assumptions stated and its limits tested.',
    level: 'Graduate',
    category: 'Life sciences',
    objectives: [
      'Build neuron models from the passive membrane through Hodgkin–Huxley to reduced integrate-and-fire models.',
      'Model synaptic transmission, short-term dynamics and long-term plasticity.',
      'Quantify neural codes with tuning curves, decoding, Fisher information and information theory.',
      'Analyse network models with linear algebra and dynamical systems.',
      'Describe neural variability with stochastic models.',
      'Relate reinforcement learning and Bayesian inference to brain function.',
      'Analyse neural data with spike sorting, PSTHs, spectra, PCA and GLMs.',
      'Simulate, fit, compare and report models reproducibly.',
    ],
    scope: 'Twenty modules of two topics each: foundations; cellular neurophysiology; membrane biophysics; Hodgkin–Huxley; integrate-and-fire models; synaptic transmission; short-term plasticity; the Tsodyks–Markram model; long-term plasticity; neural coding; population coding; network models; dynamical systems; stochastic models; models of learning; network neuroscience; neurodegeneration models; data analysis; simulation; research methods.',
    priorKnowledge: 'Introductory neuroscience, single-variable calculus, basic linear algebra and probability; some programming helps.',
    targetProficiency: 'A full graduate introduction to computational neuroscience, preparing for research projects or advanced courses.',
    weeklyHours: 6,
    emblem: 'lattice',
    provenance: 'scope-reference',
    catalog: { facultyId: 'life', departmentId: 'life-neuro', courseId: 'computational-neuroscience', levels: ['advanced-undergraduate', 'graduate', 'research'] },
    references: [
      { id: 'cns-ref-nd', title: 'Neuronal Dynamics: From Single Neurons to Networks and Models of Cognition', author: 'W. Gerstner, W. M. Kistler, R. Naud and L. Paninski (Cambridge University Press, 2014; free online edition)', url: 'https://neuronaldynamics.epfl.ch/online/index.html', note: 'Core text for units 1–14 and 18; cited by chapter and section title only.' },
      { id: 'cns-ref-nma', title: 'Neuromatch Academy: Computational Neuroscience', author: 'Neuromatch Academy (CC BY 4.0)', url: 'https://compneuro.neuromatch.io/tutorials/intro.html', note: 'Tutorials on models, fitting, GLMs, dimensionality reduction, signal processing, dynamics, Bayesian decisions and reinforcement learning.' },
      { id: 'cns-ref-dayan', title: 'Theoretical Neuroscience: Computational and Mathematical Modeling of Neural Systems', author: 'P. Dayan and L. F. Abbott (MIT Press, 2001)' },
    ],
  },
  courseId: 'cns-c',
  courseTitle: 'Computational Neuroscience',
  courseSummary: 'Twenty modules from membranes to models of learning, data and methods.',
  units: [
    {
      id: 'cns-u1', code: '1', title: "Foundations of Computational Neuroscience",
      summary: "Neurons as computing elements, levels of description, and the mathematical toolkit.",
      rationale: "Every model in the course rests on these ideas.",
      objectives: ["Describe a neuron as a threshold computing element and its limits.", "Distinguish Marr’s three levels of description.", "Explain what a model is and is not.", "Use exponentials, Euler steps and eigenvalues."],
      terms: ["McCulloch–Pitts unit", "Marr’s levels", "descriptive model", "mechanistic model", "normative model", "time constant"],
      topics: [
        { t: "1.1|Neurons as Computing Elements and Levels of Description", minutes: 55 },
        { t: "1.2|What a Model Is, and the Mathematical Toolkit", minutes: 60 },
      ],
    },
    {
      id: 'cns-u2', code: '2', title: "Cellular Neurophysiology",
      summary: "The membrane as an RC circuit and the cable theory of dendrites.",
      rationale: "Every neuron model starts from the passive membrane.",
      prereqs: ['cns-u1'],
      objectives: ["Compute time constants and input resistance.", "Predict passive responses to current steps.", "Compute length constants and attenuation.", "Apply Rall’s 3/2 rule."],
      terms: ["membrane capacitance", "input resistance", "length constant", "cable equation", "compartmental model"],
      topics: [
        { t: "2.1|Membrane as an RC Circuit", minutes: 55 },
        { t: "2.2|Cable Theory and Dendrites", minutes: 60 },
      ],
    },
    {
      id: 'cns-u3', code: '3', title: "Membrane Biophysics",
      summary: "Equilibrium potentials, the GHK equation and channel gating.",
      rationale: "Ion gradients and gates are the parts that conductance-based models assemble.",
      prereqs: ['cns-u2'],
      objectives: ["Compute Nernst potentials.", "Compute resting potentials with the GHK equation.", "Describe gating with Boltzmann curves and rate constants.", "Write a conductance-based membrane equation."],
      terms: ["Nernst potential", "GHK equation", "driving force", "Boltzmann curve", "gating variable"],
      topics: [
        { t: "3.1|Nernst and GHK Equations", minutes: 55 },
        { t: "3.2|Channel Gating and Conductance-Based Models", minutes: 60 },
      ],
    },
    {
      id: 'cns-u4', code: '4', title: "Hodgkin–Huxley Model",
      summary: "The four HH equations, their gating variables, numerical simulation and limits.",
      rationale: "HH is the template for every biophysical neuron model.",
      prereqs: ['cns-u3'],
      objectives: ["State the HH equations and explain each gate.", "Explain the action potential from the gates.", "Simulate HH stably and check convergence.", "List the assumptions and limits of HH."],
      terms: ["voltage clamp", "activation", "inactivation", "refractory period", "exponential Euler", "Q10"],
      topics: [
        { t: "4.1|HH Equations and Gating Variables", minutes: 65 },
        { t: "4.2|Simulating HH: Numerics, Assumptions and Limits", minutes: 60 },
      ],
    },
    {
      id: 'cns-u5', code: '5', title: "Integrate-and-Fire Models",
      summary: "Leaky, exponential, adaptive and Izhikevich models and their f–I curves.",
      rationale: "Reduced models make large networks and fitting possible.",
      prereqs: ['cns-u4'],
      objectives: ["Derive the LIF f–I curve.", "Compute rheobase for LIF, EIF and Izhikevich models.", "Explain adaptation in AdEx.", "Judge when a reduced model is enough."],
      terms: ["LIF", "rheobase", "f–I curve", "EIF", "AdEx", "Izhikevich model"],
      topics: [
        { t: "5.1|LIF and the f–I Curve", minutes: 55 },
        { t: "5.2|Exponential, Adaptive and Izhikevich Models", minutes: 60 },
      ],
    },
    {
      id: 'cns-u6', code: '6', title: "Synaptic Transmission",
      summary: "Quantal release, synaptic conductances, excitation, inhibition and receptor kinetics.",
      rationale: "Synapses are where neurons interact, and their model shapes network dynamics.",
      prereqs: ['cns-u5'],
      objectives: ["Apply the binomial model of release.", "Model synaptic conductances.", "Explain shunting inhibition.", "Model receptor kinetics and NMDA block."],
      terms: ["quantal release", "alpha function", "reversal potential", "shunting inhibition", "Mg²⁺ block"],
      topics: [
        { t: "6.1|Synaptic Conductance Models", minutes: 55 },
        { t: "6.2|Excitation, Inhibition and Receptor Kinetics", minutes: 55 },
      ],
    },
    {
      id: 'cns-u7', code: '7', title: "Short-Term Synaptic Plasticity",
      summary: "Facilitation, depression and the resource-depletion model.",
      rationale: "Synaptic strength changes on every spike and transforms spike trains.",
      prereqs: ['cns-u6'],
      objectives: ["Explain facilitation and depression mechanisms.", "Compute paired-pulse ratios.", "Compute steady-state depression in a train.", "Evaluate the evidence for depletion."],
      terms: ["paired-pulse ratio", "residual calcium", "vesicle depletion", "gain control"],
      topics: [
        { t: "7.1|Facilitation and Depression", minutes: 50 },
        { t: "7.2|Resource Depletion and the Evidence", minutes: 55 },
      ],
    },
    {
      id: 'cns-u8', code: '8', title: "Tsodyks–Markram Model",
      summary: "The TM equations, synapses as filters, and parameter fitting.",
      rationale: "The TM model is the standard compact description of dynamic synapses.",
      prereqs: ['cns-u7'],
      objectives: ["Iterate the TM equations.", "Distinguish facilitating and depressing regimes.", "Explain synaptic filtering.", "Fit TM parameters and check identifiability."],
      terms: ["utilisation u", "resources x", "τD", "τF", "identifiability"],
      topics: [
        { t: "8.1|The TM Equations", minutes: 55 },
        { t: "8.2|Synapses as Filters and Fitting", minutes: 55 },
      ],
    },
    {
      id: 'cns-u9', code: '9', title: "Long-Term Synaptic Plasticity",
      summary: "Hebbian, Oja, BCM, STDP and homeostatic plasticity.",
      rationale: "Learning rules link synaptic change to memory and development.",
      prereqs: ['cns-u8'],
      objectives: ["Explain Hebbian learning and its instability.", "Show that Oja’s rule extracts a principal component.", "Compute STDP weight changes.", "Explain homeostatic scaling."],
      terms: ["Hebbian learning", "Oja’s rule", "BCM", "STDP", "synaptic scaling"],
      topics: [
        { t: "9.1|Hebbian Learning and Oja’s Rule", minutes: 55 },
        { t: "9.2|STDP and Homeostatic Plasticity", minutes: 55 },
      ],
    },
    {
      id: 'cns-u10', code: '10', title: "Neural Coding",
      summary: "Rate codes, tuning curves, the spike-triggered average and information theory.",
      rationale: "Coding asks what spikes say about the world.",
      prereqs: ['cns-u9'],
      objectives: ["Distinguish kinds of rate.", "Use tuning curves.", "Compute and interpret an STA.", "Compute entropy and mutual information."],
      terms: ["tuning curve", "PSTH", "spike-triggered average", "entropy", "mutual information"],
      topics: [
        { t: "10.1|Rate Codes, Tuning Curves and the STA", minutes: 55 },
        { t: "10.2|Information Theory for Spikes", minutes: 60 },
      ],
    },
    {
      id: 'cns-u11', code: '11', title: "Population Coding",
      summary: "Population vectors, decoding, Fisher information and noise correlations.",
      rationale: "Stimuli are encoded by many neurons at once.",
      prereqs: ['cns-u10'],
      objectives: ["Compute a population vector.", "Decode with maximum likelihood.", "Compute Fisher information.", "Explain information-limiting correlations."],
      terms: ["population vector", "maximum likelihood", "Fisher information", "noise correlation"],
      topics: [
        { t: "11.1|Population Vectors and Decoding", minutes: 55 },
        { t: "11.2|Fisher Information and Noise Correlations", minutes: 60 },
      ],
    },
    {
      id: 'cns-u12', code: '12', title: "Neural Network Models",
      summary: "Firing-rate models, recurrent networks, attractors and Hopfield networks.",
      rationale: "Networks, not single cells, produce most brain functions.",
      prereqs: ['cns-u11'],
      objectives: ["Write and analyse rate models.", "Explain recurrent amplification.", "Store and recall patterns in a Hopfield network.", "Explain continuous attractors."],
      terms: ["rate model", "Wilson–Cowan", "attractor", "Hopfield network", "line attractor"],
      topics: [
        { t: "12.1|Firing-Rate and Recurrent Networks", minutes: 55 },
        { t: "12.2|Attractors and Hopfield Networks", minutes: 60 },
      ],
    },
    {
      id: 'cns-u13', code: '13', title: "Dynamical Systems in Neuroscience",
      summary: "Phase planes, bifurcations, FitzHugh–Nagumo, oscillations and synchrony.",
      rationale: "Dynamical systems explain excitability and rhythms.",
      prereqs: ['cns-u12'],
      objectives: ["Draw nullclines and find fixed points.", "Classify stability with the Jacobian.", "Distinguish type I and type II onset.", "Analyse phase locking."],
      terms: ["nullcline", "Jacobian", "Hopf bifurcation", "limit cycle", "phase locking"],
      topics: [
        { t: "13.1|Phase Plane, Bifurcations and FitzHugh–Nagumo", minutes: 65 },
        { t: "13.2|Oscillations and Synchrony", minutes: 55 },
      ],
    },
    {
      id: 'cns-u14', code: '14', title: "Stochastic Neural Models",
      summary: "Poisson spiking, variability measures, channel noise and diffusion approximations.",
      rationale: "Neurons are noisy; models must say how.",
      prereqs: ['cns-u13'],
      objectives: ["Use Poisson spike statistics.", "Compute CV and Fano factor.", "Estimate channel noise.", "Apply the diffusion approximation."],
      terms: ["Poisson process", "CV", "Fano factor", "channel noise", "Ornstein–Uhlenbeck process"],
      topics: [
        { t: "14.1|Poisson Spiking and Fano Factor", minutes: 55 },
        { t: "14.2|Channel Noise and Diffusion Approximations", minutes: 60 },
      ],
    },
    {
      id: 'cns-u15', code: '15', title: "Computational Models of Learning",
      summary: "Reinforcement learning, dopamine, the Bayesian brain and predictive coding.",
      rationale: "Normative models explain why the brain learns as it does.",
      prereqs: ['cns-u14'],
      objectives: ["Compute TD errors.", "Relate dopamine to prediction errors.", "Combine cues optimally.", "Explain predictive coding."],
      terms: ["TD error", "discount factor", "softmax", "prior", "predictive coding"],
      topics: [
        { t: "15.1|TD Learning and Dopamine", minutes: 55 },
        { t: "15.2|Bayesian Brain and Predictive Coding", minutes: 60 },
      ],
    },
    {
      id: 'cns-u16', code: '16', title: "Network Neuroscience",
      summary: "Graph measures, small worlds, connectomes and structure–function relations.",
      rationale: "Brain wiring has a characteristic architecture.",
      prereqs: ['cns-u15'],
      objectives: ["Compute degree, clustering and path length.", "Explain small-world networks.", "Describe connectomes at several scales.", "Relate structure to function with the Laplacian."],
      terms: ["clustering coefficient", "path length", "small world", "connectome", "graph Laplacian"],
      topics: [
        { t: "16.1|Graph Theory of Brain Networks", minutes: 55 },
        { t: "16.2|Connectomics and Structure–Function", minutes: 55 },
      ],
    },
    {
      id: 'cns-u17', code: '17', title: "Computational Neurodegeneration",
      summary: "Models of protein aggregation, spreading, network degeneration, and their limits.",
      rationale: "Models make disease hypotheses testable, if used carefully.",
      prereqs: ['cns-u16'],
      objectives: ["Model templated growth.", "Model spread on networks.", "Analyse network vulnerability.", "State the limits of disease models."],
      terms: ["logistic growth", "network diffusion", "global efficiency", "identifiability"],
      topics: [
        { t: "17.1|Protein Aggregation and Spreading Models", minutes: 55 },
        { t: "17.2|Network Degeneration and Limits of Disease Models", minutes: 55 },
      ],
    },
    {
      id: 'cns-u18', code: '18', title: "Neural Data Analysis",
      summary: "Spike sorting, PSTHs, spectral analysis, dimensionality reduction and GLMs.",
      rationale: "Analysis turns recordings into evidence.",
      prereqs: ['cns-u17'],
      objectives: ["Detect spikes with robust thresholds.", "Build PSTHs.", "Apply sampling and spectral rules.", "Use PCA and GLMs."],
      terms: ["spike sorting", "Nyquist frequency", "PCA", "GLM"],
      topics: [
        { t: "18.1|Spike Sorting, PSTHs and Spectral Analysis", minutes: 60 },
        { t: "18.2|Dimensionality Reduction and GLMs", minutes: 60 },
      ],
    },
    {
      id: 'cns-u19', code: '19', title: "Neural Simulation",
      summary: "Numerical integration, simulators and reproducible workflows.",
      rationale: "Simulation results are only as good as their numerics and records.",
      prereqs: ['cns-u18'],
      objectives: ["Compare Euler, RK2 and RK4.", "Recognise stiffness.", "Choose a simulator.", "Follow reproducibility rules."],
      terms: ["order of accuracy", "stiffness", "implicit method", "random seed"],
      topics: [
        { t: "19.1|Numerical Integration of Neuron Models", minutes: 55 },
        { t: "19.2|Simulators and Reproducible Workflows", minutes: 50 },
      ],
    },
    {
      id: 'cns-u20', code: '20', title: "Computational Research Methods",
      summary: "Model fitting, comparison, study design and reporting.",
      rationale: "Methods decide whether a model teaches us anything.",
      prereqs: ['cns-u19'],
      objectives: ["Fit by least squares and maximum likelihood.", "Compare models with AIC, BIC and cross-validation.", "Run parameter and model recovery.", "Report a modelling study reproducibly."],
      terms: ["maximum likelihood", "AIC", "BIC", "cross-validation", "model recovery"],
      topics: [
        { t: "20.1|Model Fitting and Comparison", minutes: 60 },
        { t: "20.2|Designing and Reporting a Modelling Study", minutes: 55 },
      ],
    },
  ],
};
