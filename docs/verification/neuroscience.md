# Neuroscience: verification report

Date: 2026-12-02. Scope: the 33 topics of the built-in Neuroscience course. That covers:
- the notes in `src/data/seed/notes/neuroA–neuroD.ts`;
- the lab games in `src/bench/specs/neuro1.ts` and `neuro2.ts`;
- the three experiments in `src/practicals/experiments/neuro.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/neuroscience_check.py` restates each problem from scratch. Where the notes use a closed formula, the script reaches the number by a different route whenever it can.

**Membrane potentials.**
- Equilibrium potentials come from balancing Boltzmann-weighted concentrations.
- The GHK potential comes from finding the voltage at which the total GHK current is zero, not from the closed voltage formula.

**Integrated equations.** The script solves these with `scipy.integrate.solve_ivp`:
- temporal summation of EPSPs;
- transmitter clearance;
- hormone half-lives;
- the build-up of sleep pressure;
- forgetting curves.

**Simulations and numerical solutions.**
- **Passive decay along an axon:** a finite-difference solution of the steady-state cable equation.
- **Receptor occupancy:** mass-action binding run to steady state.
- **Diffusion across the cleft:** a Monte Carlo random walk.
- **Drift–diffusion accuracy and mean decision time:** Monte Carlo simulation (5,000 trials), alongside the closed forms.

**Statistics, geometry and iterated rules.**
- Quantal release and blindsight statistics use the Poisson and binomial distributions in `scipy.stats`.
- d′ uses `scipy.stats.norm`. The JavaScript normal CDF used by the lab game was compared with SciPy on [−5, 5]: the largest error is below 2 × 10⁻⁷.
- Interaural time differences come from the path-length difference to a distant source.
- Visual angles come from exact arctangents.
- These rules were iterated step by step: the Rescorla–Wagner model, cerebellar LTD and VOR adaptation.
- Combinatorial odour codes were counted by enumeration.

**Lab-game targets** come from root finding on the same models.

The check covers:
- all numeric questions and guided-step answers;
- every worked example;
- the numeric claims in pitfalls and extensions;
- the targets and reveal texts of the lab games;
- the model functions behind the experiments;
- the sorting rounds whose answers are computable: ion flow directions, fibre-speed order and cochlear place by frequency.

**Result: 232 of 232 checks agree.** To rerun:

```
python3 docs/verification/neuroscience_check.py
```

It takes about 4 seconds and exits non-zero if any check disagrees.

The run caught two cases where the script itself was too tight. The course content did not change:
- The extension in 3.2 says that 1.2⁴ is "about 2.1"; the exact value is 2.07.
- The first Monte Carlo drift–diffusion run used a 1 ms step. That step overestimates decision time, because the path overshoots the bound between steps. The run now uses a 0.1 ms step.

The three experiments are tested in `src/tests/practicals3.test.ts`. A perfect run recovers:
- the GHK potential within its 0.5 mV scatter;
- the model conduction velocity;
- the illustrative two-point thresholds.

`src/tests/neuroscience.test.ts` checks the safety notice and the equilibrium potentials.

## 2. Sources for every topic

Each topic lists, as its references:

- **Purves et al., Neuroscience, 2nd ed.** (Sinauer 2001; free on the NCBI Bookshelf, NBK10799). The topic cites the chapter and the section titles exactly as the Bookshelf lists them. The table of contents was fetched on 2026-12-02. The Bookshelf notes that the book can be searched but not browsed.
- **OpenStax Biology 2e**, sections 35.1–35.5 and 36.1–36.5, where they apply. The OpenStax pages state CC BY-NC-SA 4.0 and ask that the books not be used to train language models without permission. **Only section titles are cited; no text from the book was used.** All wording in the course is original.
- **Original papers for the key experiments and claims**, 42 in all. Each DOI was checked against Crossref on 2026-12-02, and all 42 match their author, title, journal, volume, pages and year. They include:
  - membranes and channels: Hodgkin and Katz (1949), Hodgkin and Huxley (1952), Neher and Sakmann (1976), Doyle et al. (1998);
  - transmitter release: Fatt and Katz (1952), del Castillo and Katz (1954);
  - vision and critical periods: Hubel and Wiesel (1962), Wiesel and Hubel (1963), Hensch (2005);
  - smell: Buck and Axel (1991);
  - movement: Henneman (1957), Georgopoulos et al. (1986), Albin et al. (1989), Marr (1969);
  - development: Kennedy et al. (1994, netrins), Sperry (1963);
  - plasticity and learning: Bliss and Lømo (1973), Bi and Poo (1998), Morris et al. (1986), Kandel (2001);
  - hormones, sleep, emotion and reward: Zhang et al. (1994, leptin), Hattar et al. (2002), Lin et al. (1999), LeDoux (2000), Schultz et al. (1997);
  - memory and space: Scoville and Milner (1957), O’Keefe and Dostrovsky (1971), Hafting et al. (2005);
  - attention, decisions and language: Posner (1980), Moore and Armstrong (2003), Newsome et al. (1989), Salzman et al. (1990), Shadlen and Newsome (2001), Hickok and Poeppel (2007);
  - consciousness: Weiskrantz et al. (1974), Owen et al. (2006), Monti et al. (2010), Casarotto et al. (2016), Cogitate Consortium (2025);
  - cell counts: Azevedo et al. (2009), von Bartheld et al. (2016).

The subject also lists OpenStax *Anatomy and Physiology 2e* (chapters 12–16) and Kandel et al., *Principles of Neural Science* (6th ed.) as general references. They are not mapped to topics at section level (see §4).

## 3. Safety

Three topics discuss drugs, toxins or treatments: 3.4 Neurotransmitter Systems, 4.4 Somatosensation and Pain, and 5.3 Basal Ganglia. Each opens with a safety notice. The notice says the lesson is not medical advice, gives no instructions for obtaining, preparing or dosing anything, points to a doctor or pharmacist, and gives 112 and UZEM 114. A test checks this. Drug actions are described only at the level of mechanism (for example, "blocks reuptake"). Receptor occupancy is presented as a pharmacology concept, not a dosing rule.

## 4. What was not verified

- **No expert review.** The notes were written for The Atelier and checked by computation and against the cited sections. No neuroscientist or clinician has reviewed them.
- **Section-level mapping, not page-level.** Each topic cites the Purves sections it covers. The book cannot be browsed on the Bookshelf, so the section text was not compared line by line with the notes. Topics 7.4 Memory Systems, 8.1 Attention and 8.3 Decision Making cite whole chapters (31, 26 and 26), because their section titles were not fetched.
- **OpenStax Anatomy and Physiology 2e:** its section titles for chapters 12–16 did not appear in the fetched pages, so it is cited only at chapter level in the subject references.
- **Textbook numbers that vary by source.** Several numbers are typical textbook values and differ between sources and people:
  - ion concentrations;
  - the count of rods and cones;
  - transport speeds;
  - CSF production;
  - the share of corticospinal fibres that cross;
  - the free-running circadian period;
  - two-point thresholds;
  - the 0.31 PCI cut-off, which Casarotto et al. (2016) report as an empirical value.

  The script checks the arithmetic built on these values, not the values themselves.
- **Teaching models.** Some lab games use simple models, and each says so:
  - the vagal heart-rate formula;
  - the linear GPi rule;
  - VOR adaptation as a fixed fraction of the error;
  - on/off odour codes.

  The experiments use illustrative parameters, stated under each one: 1.8 m/s per °C for nerve conduction, the two-point thresholds, and an electrode offset of 5 mV. These are reasonable for teaching but are not measurements.
- **Open questions are presented as open.** These include:
  - the theories of consciousness;
  - how antidepressants work;
  - what LIP contributes to decisions;
  - whether LTP is the memory store.

  The notes do not take sides beyond what the cited evidence supports.
