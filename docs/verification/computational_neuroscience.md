# Computational Neuroscience: verification report

Date: 2026-12-02. Scope: the 40 topics (20 units × 2) of the built-in Computational Neuroscience course. That covers:
- the notes in `src/data/seed/notes/cnsA–cnsE.ts`;
- the per-topic references in `src/data/seed/notes/cnsRefs.ts`;
- the lab games in `src/bench/specs/cns1.ts` and `cns2.ts`;
- the three experiments in `src/practicals/experiments/cns.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/computational_neuroscience_check.py` restates each problem from scratch in Python (NumPy and SciPy). Where the notes use a closed formula, the script reaches the number by a different route whenever it can.

**Integrated models.** The script integrates these with `scipy.integrate.solve_ivp` instead of using the closed forms:
- RC membrane charging and the LIF interspike interval (time to threshold, then the f–I curve with a refractory period);
- the Hodgkin–Huxley gating variables and their steady states;
- synaptic conductance traces (single and dual exponential, time to peak);
- Tsodyks–Markram depression and facilitation over spike trains, step by step;
- firing-rate networks to their fixed points;
- the FitzHugh–Nagumo resting point (by `brentq`) and trajectories;
- spreading of pathology on a small graph (network diffusion).

**Root finding and numerical solutions.**
- The GHK potential is found as the voltage where the total GHK current is zero, not from the closed voltage formula.
- Passive decay along a cable comes from a finite-difference solution of the steady-state cable equation.
- Every lab-game target comes from root finding on the same model the game uses.

**Simulations.** Monte Carlo runs check the statistical claims:
- Poisson spike counts and the Fano factor, including the effect of a refractory dead time;
- an Ornstein–Uhlenbeck membrane and shot noise for the diffusion approximation;
- Oja's rule converging to the first principal component;
- the variance of the Fisher score for population decoding;
- a TD(0) learner on a chain of states, compared with γ-discounted values;
- maximum-likelihood recovery of a Poisson GLM weight.

**Numerics.** RK4, Heun and backward Euler steps are recomputed, and the RK4 error ratio for halving the step is measured (16.1 at h = 0.02 vs 0.01, against the asymptotic 16).

**Statistics and model comparison.** Likelihood-ratio p-values, AIC, AICc and BIC use `scipy.stats` and explicit formulas. Information-theory answers (entropy, mutual information) are recomputed from the distributions.

**Completeness check.** The script parses every `num:` answer in the guided steps and every `nq(...)` answer in the questions of `cnsA–cnsE.ts`. It fails if any answer is not covered by a check, or if it does not find exactly 40 topics.

**Result: 278 of 278 checks agree; 40 topics parsed; 0 note answers uncovered.** To rerun:

```
python3 docs/verification/computational_neuroscience_check.py
```

It exits non-zero if any check disagrees.

The first run caught two problems in the script, not in the course:
- `np.trapz` was removed in NumPy 2; the script now uses `np.trapezoid` when available.
- The RK4 error ratio at h = 0.1 vs 0.05 is 16.7, not yet at the asymptotic 16. The check now uses smaller steps.

While writing the course, the checks also caught three content errors, which were fixed before this report:
- The order round in the 17.2 lab game ranked lesions wrongly. It now reads: node 4 removed (1.0) > intact (0.833) > node 3 removed (0.333).
- The paired-pulse experiment's "incomplete recovery" factor gave 98% instead of the intended 94%. It is now 1 − 0.75·e^(−2000/800).
- The FlyWire figures were vague. They now quote the paper's abstract: 139,255 neurons and about 5 × 10⁷ chemical synapses.

The three experiments are tested in `src/tests/practicals3.test.ts`. A perfect run recovers the LIF f–I curve (77 Hz at 3 nA with a 2 ms refractory period), the Tsodyks–Markram paired-pulse ratio (0.552 at 50 ms), and the threshold with the fewest detection errors. `src/tests/compneuro.test.ts` checks the topic count, the safety notice on 17.1 and 17.2, a DOI reference on every topic, and key model numbers.

## 2. Sources for every topic

Each topic lists, as its references:

- **Gerstner, Kistler, Naud and Paninski, *Neuronal Dynamics*** (Cambridge University Press, 2014; free online edition at neuronaldynamics.epfl.ch). The book is © Cambridge University Press, so **only chapter and section titles are cited; no text was used.** The table of contents for chapters 1–13 was fetched on 2026-12-02, and topics in units 1–14 cite those sections by number and title.
- **Neuromatch Academy: Computational Neuroscience** (CC BY 4.0). Topics cite the day and tutorial titles that cover them (model types, model fitting, GLMs, dimensionality reduction, linear systems, Bayesian decisions, reinforcement learning, network causality).
- **Original papers, 47 in all.** Each paper is cited by DOI. 42 DOIs were checked against Crossref on 2026-12-02 and match their author, title, journal, volume, pages and year; White et al. (2000) was matched by a bibliographic query because the direct lookup failed. The rest are classic papers already checked for the Neuroscience course (Hodgkin and Huxley 1952, Neher and Sakmann 1976, Georgopoulos et al. 1986, Bi and Poo 1998, Schultz et al. 1997). They include:
  - foundations: McCulloch and Pitts (1943), Rall (1959), Brunel and van Rossum (2007, Lapicque), Shannon (1948);
  - neuron models: Izhikevich (2003), Brette and Gerstner (2005), Fourcaud-Trocmé et al. (2003), Destexhe et al. (1994);
  - short-term plasticity: Tsodyks and Markram (1997), Markram et al. (1998), Abbott et al. (1997), Zucker and Regehr (2002);
  - long-term plasticity: Oja (1982), Bienenstock, Cooper and Munro (1982), Song et al. (2000), Turrigiano et al. (1998);
  - coding: Seung and Sompolinsky (1993), Moreno-Bote et al. (2014), Softky and Koch (1993), White et al. (2000);
  - networks and dynamics: Wilson and Cowan (1972), Hopfield (1982), Amit et al. (1985), FitzHugh (1961), Nagumo et al. (1962), Strogatz (2000);
  - learning and inference: Sutton (1988), Ernst and Banks (2002), Rao and Ballard (1999);
  - network neuroscience: Watts and Strogatz (1998), Bullmore and Sporns (2009), White et al. (1986, *C. elegans*), Dorkenwald et al. (2024, FlyWire), Raj et al. (2012);
  - data analysis: Quiroga et al. (2004), Pillow et al. (2008), Cunningham and Yu (2014);
  - simulation and methods: Hines and Carnevale (1997), Stimberg et al. (2019), Gewaltig and Diesmann (2007), Wilson and Collins (2019), Sandve et al. (2013).

The figures for *C. elegans* (302 neurons) and FlyWire (139,255 neurons, about 5 × 10⁷ synapses) were checked against the Crossref abstracts. Dayan and Abbott, *Theoretical Neuroscience*, is listed as a general reference for the subject and is not mapped to topics at section level.

## 3. Safety

Unit 17 (Computational Neurodegeneration) discusses Alzheimer's, Parkinson's and other diseases. Topics 17.1 and 17.2 open with a safety notice: the lesson is not medical advice, models in it cannot diagnose or predict anyone's illness, and readers should see a doctor; it gives 112 and UZEM 114. A test checks that the notice comes first. The disease models are presented as research tools with stated limits, not as clinical predictions.

## 4. What was not verified

- **No expert review.** The notes were written for The Atelier and checked by computation and against the cited sections. No computational neuroscientist has reviewed them.
- **Neuronal Dynamics chapters 14–20 were not fetched.** Topics that would map there (units 15–17 and 19–20) cite Neuromatch tutorials and original papers instead. Section-level mapping was not compared line by line with the book's text.
- **Illustrative parameters.** Many problems use round teaching values (membrane time constants, conductances, Tsodyks–Markram U, τD and τF, network sizes, noise levels). The script checks the arithmetic and the models, not whether the values match a particular cell or recording.
- **Model conventions differ between sources.** The Tsodyks–Markram model has several published update orders (whether facilitation is applied before or after release). The course uses one convention throughout and says so; other texts may give slightly different numbers for the same parameters. HH rate functions use the modern sign convention (rest near −65 mV), not the 1952 one.
- **Disease models are simplified.** The aggregation and network-diffusion models in unit 17 are teaching versions of published models. Their rates and graphs are illustrative, and the notes say that such models are not validated for individual prediction.
- **Experiments use simulated data.** The three Laboratory experiments generate their readings from the stated models with seeded noise. They are not recordings, and each lists its assumptions under "About this experiment".
- **Open questions are presented as open,** including whether the brain is Bayesian, what dopamine signals beyond reward prediction error, and how much connectomes constrain function.
