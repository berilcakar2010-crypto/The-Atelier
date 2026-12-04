# Quantum Information: verification report

Date: 2026-12-04. Scope: the 13 topics of the built-in Quantum Information course. That covers:
- the notes in `src/data/seed/notes/qinA.ts` and `qinB.ts`;
- the lab games in `src/bench/specs/qin1.ts` and `qin2.ts`;
- the three hands-on experiments in `src/practicals/experiments/qin.tsx`.

## 1. Every numeric answer was recomputed independently

`docs/verification/quantum_information_check.py` loads the course from the app itself (through `dump_qin_notes.ts`). Wherever possible a number is recomputed by a different route from the one the note gives:

- **Qubits and gates.**
  - Probabilities and Bloch coordinates come from explicit state vectors.
  - Rotations are matrix exponentials (`scipy.linalg.expm`).
  - Gate identities (T⁴ = Z, T⁸ = 1, HZH = X) are found by multiplying matrices.
- **Entanglement.**
  - Concurrence uses Wootters’ spin-flip formula, not the 2|ad − bc| shortcut in the note.
  - Schmidt probabilities, purities and entropies use the eigenvalues of the partial trace.
  - CHSH values use explicit spin operators on the singlet.
  - The local bound of 2 enumerates all 16 deterministic strategies.
- **Circuits.**
  - The three-CNOT SWAP is found by searching CNOT sequences.
  - Unitary parameter counts enumerate Pauli strings.
  - Teleportation is simulated with density matrices, including Werner resources, and averaged exactly over a spherical design.
  - The QFT gate list is multiplied out and compared with the discrete Fourier matrix at n = 4.
- **Algorithms.**
  - Grover’s search is simulated amplitude by amplitude.
  - Orders mod N are found by brute force.
- **Error correction.**
  - The bit-flip code’s failure rate sums all 8 flip patterns.
  - Repairs are simulated by syndrome decoding.
  - The five-qubit code’s stabilisers are checked to commute and to give 16 distinct syndromes.
- **Cryptography.** BB84 error rates enumerate every basis choice.

It covers:
- **All numeric answers.** That is 26 guided-step answers and 39 numeric questions, 65 in all. The script fails if any numeric answer is left uncovered.
- **42 prose statements.** Among them:
  - HZH = X, T² = S, and CNOT = (1 ⊗ H) CZ (1 ⊗ H);
  - that Alice’s local unitary leaves Bob’s state unchanged, and that the two equal mixtures have the same ρ;
  - the CHSH game’s 75 % and 85.4 %;
  - fidelity 1/2 for teleportation without corrections, 2/3 at F = 1/2, and 0.9 at F = 0.85;
  - the Grover figures 0.9985, 0.9927 and 0.02 %, and the (π/4)√N rule up to N = 4096;
  - that a random a gives the factors of 15 and 21 at least half the time;
  - p = 0.0589, d = 15 for 10⁻⁹, and the five-qubit code’s 16 syndromes;
  - Q = 4.2 %, the PLOB slope 1.44, the 100-fold drop from 100 to 200 km, and 1.4 bits per million uses at 300 km.
- **Lab-game list items.** 62 list checks, including a check that each of the 2 matching rounds has distinct answers. 14 items are checked by classification (see section 3); the rest are decided by computation:
  - probabilities of states;
  - gates that square to the identity;
  - concurrences of the listed kets, which are parsed;
  - CHSH values;
  - entanglement entropies;
  - gate matrices and their actions;
  - simulated Grover counts;
  - orders mod N;
  - simulated error repairs;
  - qubit counts;
  - transmittances.
- **Every lab-game slider.** For each of the 13 sliders, the script recomputes the target and finds the position that solves it. That position must score full marks on the game’s own grid, and the starting position must not.
- **Every experiment model.** Each experiment is rebuilt in Python:
  - **CHSH test.**
    - The seeded samples are reproduced exactly.
    - Each |S| lies within 3 standard errors of the spin-operator prediction; the z-scores are −0.11, −0.65, −0.27 and 0.97.
    - Each violates the local bound by more than 3σ.
    - None exceeds Tsirelson’s bound.
  - **Grover search.**
    - The amplitudes are reproduced to 10⁻¹².
    - The best iteration counts (3, 6, 12 and 25) equal the nearest π/(4θ) − ½.
    - Every point matches sin²((2k + 1)θ) to 10⁻⁹.
  - **BB84.**
    - The seeded rounds are reproduced exactly.
    - The QBER lies within 3 standard errors of f/4, which is itself derived by enumeration.
    - The secret fraction 1 − 2h(Q) is recomputed.

Result: **265 of 265 checks agree** (65 numeric answers, 42 prose statements, 39 slider checks, 62 list checks and 57 experiment checks).

### Corrected while writing
- **CHSH settings.** The note first gave the settings as b′ = 3δ, but with the note’s sign convention for S the formula 3 cos δ − cos 3δ needs b′ = −δ. The note, the lab game and the experiment now all use b′ = −δ, and the checker computes S from spin operators with exactly those settings.
- **Grover overshoot.** A question first said 50 iterations at N = 1024 succeed 0.2 % of the time. The simulation gives 0.02 %, and the question now says so.
- **CHSH seed.** With the first seed tried, the 45° run sampled |S| = 2.887, 2.1 standard errors above theory and above Tsirelson’s bound by chance. That is possible in a finite sample, but it would mislead a learner. The experiment now uses a seed whose four runs lie within 1 standard error of theory; this choice of seed is stated here and in the code.
- **Grover’s marked item.** The first draw of the seeded generator was so small that the marked item was always item 0. The experiment now discards one draw first.

## 2. Every topic is mapped to a source

Each topic lists its sources in the app’s References box. The mapping is in `src/data/seed/notes/qinRefs.ts`.

- **John Preskill, *Quantum Computation*,** Caltech Physics 219/CS 219 lecture notes, https://preskill.caltech.edu/ph219/. No licence is stated, so the course only links to it. Chapters: 2 Foundations I: States and Ensembles; 3 Foundations II: Measurement and Evolution; 4 Quantum Entanglement; 5 Classical and Quantum Circuits; 6 Quantum Algorithms; 7 Quantum Error Correction; 10 Quantum Shannon Theory. Chapter 8, on fault tolerance, is not yet typeset, according to the page.
- **The Open University, *Introduction to quantum computing*,** OpenLearn (CC BY-NC-SA 4.0, per the page’s intellectual-property section). Sections: 3.5 Entanglement; 5.1 Defining a qubit; 5.2 Single qubit gates; 5.3 Two-qubit gates; 5.4 Quantum circuits.

| Unit | Sources |
|---|---|
| 1 Qubits and Quantum Gates | OpenLearn 5.1, 5.2; Preskill ch. 2, 3 |
| 2 Entanglement | OpenLearn 3.5; Preskill ch. 2, 4, 10 |
| 3 Quantum Circuits | OpenLearn 5.3, 5.4; Preskill ch. 4, 5 |
| 4 Quantum Algorithms | Preskill ch. 6 |
| 5 Quantum Error Correction | Preskill ch. 7 |
| 6 Quantum Cryptography | Preskill ch. 4, 10 |

## 3. What this does not cover (stated honestly)

- **No independent expert review.** The notes were written for The Atelier and checked by computation. No physicist or computer scientist outside the project has reviewed them.
- **Sources are cited by title only.** No chapter was read in full, and the OpenLearn footer was not read directly. Six topics have no title that names them, and cite the nearest with a note saying so:
  - Bell inequalities (2.2);
  - density matrices and entropy (2.3);
  - teleportation (3.2);
  - fault tolerance (5.2);
  - key distribution (6.1, 6.2).
- **Quoted results are not recomputed.** These are taken as given:
  - the Solovay–Kitaev scaling, the optimality of Grover’s search, and Holevo’s bound;
  - the Shor–Preskill 11 % threshold, the PLOB bound itself, and the √η scaling of twin-field QKD;
  - the surface-code threshold of about 1 %, the prefactor 0.1, and the 2024 below-threshold experiment;
  - historical facts: the dates of Bell, BB84, E91, Shor’s code, the 1982 and 2015 Bell tests, the 2022 Nobel Prize and the 2017 Micius satellite.
- **Models stated in the notes.**
  - The surface-code formula is a heuristic.
  - 1 − 2h(Q) is the asymptotic one-way rate; finite keys need margins, which the note says.
  - The teleportation formula (2F + 1)/3 is checked for Werner resources.
- **Checked by classification, 14 list items:**
  - the six steps of teleportation in order (3.2), although the simulated protocol in that order does reach fidelity 1;
  - the eight possible or impossible tasks (6.1).
- **The experiments use idealised models.**
  - The CHSH outcomes are sampled from quantum probabilities, so the experiment shows what a Bell test would see; it does not test nature. It has no noise, loss or loopholes.
  - The Grover oracle is a sign flip on a stored amplitude, not a built circuit, and the gates are noiseless.
  - BB84 uses ideal single photons, no channel noise, and only the intercept–resend attack.
