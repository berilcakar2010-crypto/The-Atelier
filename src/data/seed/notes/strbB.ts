import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Structural Biology Units 4–5: cryo-electron microscopy, and structure
 * prediction with its confidence measures.
 */
export const strbB: NoteSpec[] = [
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'strb-u4-4-1',
    title: 'Electron Imaging, Contrast and the CTF',
    core: r`**Why electrons.** Electrons scatter from matter about $10^4$ times more strongly than X-rays, so a single molecule gives a usable signal where a single molecule gives none to X-rays. The **electron wavelength** is also tiny: at an accelerating voltage $V$,

$$\lambda = \frac{12.2639}{\sqrt{V\left(1+0.97845\times10^{-6}V\right)}}\ \text{Å},$$

which at 300 kV is 0.01969 Å, or 1.969 pm — 78 times shorter than copper Kα. Resolution is therefore never limited by the wavelength; it is limited by the lenses, by the specimen, and above all by damage.

**The dose budget.** The same strong interaction that gives contrast destroys the specimen. High-resolution information survives only the first few electrons per square ångström: of a 40 e⁻/Å² total exposure, roughly the first 4, that is 10 %, carries information beyond about 4 Å. Dose fractionation is the response — record the exposure as 40 frames of 1 e⁻/Å² each, align them against beam-induced motion, and weight the early frames for high frequencies and the later ones for low.

**Contrast and defocus.** An unstained protein in vitreous ice is nearly transparent: it changes the phase of the electron wave rather than its amplitude, and a perfectly focused image of a pure phase object has no contrast at all. Deliberate **defocus** converts phase into amplitude. The price is the **contrast transfer function**, which oscillates with spatial frequency and passes through zero, so information at those frequencies is lost from that image. Ignoring spherical aberration, the first zero sits at a resolution $d=\sqrt{\lambda\,\Delta f}$: at 300 kV and 1 μm underfocus that is $\sqrt{0.0197\times10^4}=14.04$ Å.

**Which is why images are collected at several defocus values.** More defocus gives more low-frequency contrast — easier particle picking — but moves the first zero to lower resolution and packs the oscillations closer. Collecting across a range of defocus fills in every frequency somewhere in the data set, and the CTF is estimated and corrected for each micrograph before anything is averaged.`,
    terms: [
      ['Transmission electron microscope', 'An instrument that images a thin specimen with a transmitted electron beam.'],
      ['Electron wavelength', 'The de Broglie wavelength of the beam, about 1.97 pm at 300 kV.'],
      ['Defocus', 'Deliberate departure from focus, used to turn phase contrast into amplitude contrast.'],
      ['Contrast transfer function', 'The oscillating transfer of contrast with spatial frequency, with zeros that lose information.'],
      ['Radiation damage', 'Destruction of the specimen by the beam, which limits the usable dose.'],
    ],
    math: [
      [r`\lambda = \frac{12.2639}{\sqrt{V\left(1+0.97845\times10^{-6}V\right)}}\ \text{Å}`, 'Relativistic electron wavelength at accelerating voltage V in volts.'],
      [r`d_{\text{first zero}}=\sqrt{\lambda\,\Delta f}`, 'First CTF zero, neglecting spherical aberration.'],
    ],
    example: {
      title: 'Fourteen ångströms',
      q: 'Where is the first CTF zero at 300 kV and 1 μm underfocus?',
      a: r`$\sqrt{0.0197\times10^4}=14.04$ Å. Everything at exactly that spacing is missing from the image.`,
    },
    pitfall: ['“More defocus gives a better image.”', 'It gives more low-frequency contrast, which makes particles visible, and it costs high-frequency fidelity. Which is better depends on what you are about to do with the image.'],
    extension: ['Why the phase plate was worth the trouble', 'A phase plate shifts the unscattered beam by a quarter wave, producing contrast at focus and removing the need to defocus at all. The gain is contrast at low frequency without CTF zeros; the cost is a component that charges, contaminates and drifts.'],
    checks: [
      { p: 'The electron wavelength at 300 kV is 0.0197 Å. By what factor is that shorter than copper Kα at 1.54 Å? Nearest whole number.', hint: 'A ratio of wavelengths.', num: 78, tol: 1, why: '1.54/0.0197 = 78.2.' },
      { p: 'A total dose of 40 e⁻/Å² is recorded as 40 frames. What is the dose per frame, in e⁻/Å²?', hint: 'Divide.', num: 1, tol: 0.05, why: '40/40 = 1.' },
    ],
    qs: [
      nq('application', 'At 300 kV and 1 μm underfocus with λ = 0.0197 Å, where is the first CTF zero, in Å? Two decimals.', 14.04, 0.02, r`$\sqrt{0.0197\times10^4}=14.036$ Å.`, 'Contrast transfer function'),
      nq('application', 'Compute the relativistic electron wavelength at 300 kV, in picometres. Three decimals.', 1.969, 0.005, r`$12.2639/\sqrt{300000\times1.293535}=0.019687$ Å.`, 'Electron wavelength'),
      nq('application', 'High-resolution information survives about the first 4 e⁻/Å² of a 40 e⁻/Å² exposure. What percentage is that?', 10, 0.2, r`$4/40=10\,\%$.`, 'Radiation damage'),
      mc('concept', 'Why can a single molecule be imaged with electrons but not with X-rays?', [
        ['Electrons scatter about ten thousand times more strongly, so one copy gives a usable signal', 'Correct.'],
        ['Electrons have a longer wavelength', 'They have a far shorter one.'],
        ['X-rays cannot be focused at all', 'They can be, imperfectly; the issue is scattering cross-section.'],
        ['Electrons do no damage', 'They do a great deal, which is the central constraint.'],
      ], 'Cross-section, not wavelength, is why.', 'Transmission electron microscope'),
      mc('transfer', 'A data set is collected entirely at 2.5 μm defocus. What is the consequence?', [
        ['Particles are easy to see but the first CTF zero falls at low resolution and the oscillations are closely spaced', 'Correct, which is why a range of defocus is used.'],
        ['The resolution improves', 'The transfer at high frequency gets worse.'],
        ['The dose can be raised', 'Defocus does not change the damage budget.'],
        ['Nothing, since the CTF is corrected anyway', 'Correction cannot restore frequencies at a zero.'],
      ], 'A zero is lost information, not a distortion.', 'Defocus'),
      mc('interpretation', 'Why is the exposure recorded as many frames rather than one image?', [
        ['Beam-induced motion can be corrected between frames, and early frames can be weighted for high resolution before damage accumulates', 'Correct.'],
        ['To use less total dose', 'The total is the same.'],
        ['Because the detector cannot record a long exposure', 'Modern detectors can; fractionation is a choice.'],
        ['To improve the wavelength', 'Wavelength is set by the voltage.'],
      ], 'Fractionation buys both alignment and a damage weighting.', 'Radiation damage'),
    ],
  },
  {
    id: 'strb-u4-4-2',
    title: 'Single-Particle Averaging and Resolution',
    core: r`**Averaging is the whole method.** A single cryo-EM image of a protein is almost pure noise: the dose that would give a clean picture would destroy the specimen first. **Single-particle analysis** gets round this by imaging many copies, each frozen in its own random orientation, assigning an orientation to each, and averaging. Noise that is independent between images adds as $\sqrt{N}$ while signal adds as $N$, so the **signal-to-noise ratio** rises as $\sqrt{N}$: ten thousand particles raise it a hundredfold, and taking a single image at SNR 0.05 to an SNR of 10 needs $(10/0.05)^2 = 40\,000$ particles.

**Diminishing returns.** Beyond that, resolution improves roughly as $N^{-1/4}$, because the signal that needs averaging up is itself weaker at higher frequency. Going from 4.0 Å to 2.8 Å therefore costs a factor of $(4.0/2.8)^4 = 4.16$ in particle number — and that is the optimistic case, in which nothing else limits you. In practice heterogeneity, orientation bias and beam-induced motion usually bite first, which is why a data set that stalls at 3.5 Å rarely improves by simply collecting twice as much.

**Measuring the resolution.** There is no diffraction limit to quote, so resolution is measured from the data by splitting the particles into two halves, reconstructing each independently, and computing the **Fourier shell correlation** between the two maps shell by shell. Where the correlation falls to 0.143 is reported as the **map resolution**: a crossing at $1/d = 0.3$ Å⁻¹ is 3.33 Å. The threshold is a convention, chosen so that the corresponding full map has an expected correlation of about 0.5 with the true structure, and quoting a different one changes the number: the same curve crossing 0.5 at 0.22 Å⁻¹ would be reported as 4.55 Å, 0.97 Å worse.

**One number for a map is a simplification.** A rigid core and a flexible periphery resolve differently, and **local resolution** maps are now standard. A deposited "3.3 Å" structure may have a 2.8 Å core and a 6 Å domain at the edge, and reading side chains in the latter is a mistake the global figure invites.`,
    terms: [
      ['Single-particle analysis', 'Reconstruction from many images of individual molecules in random orientations.'],
      ['Signal-to-noise ratio', 'Signal amplitude relative to noise; it rises as √N on averaging.'],
      ['Fourier shell correlation', 'Correlation between two independently reconstructed half-maps, shell by shell.'],
      ['Map resolution', 'The spacing at which the Fourier shell correlation falls to 0.143.'],
      ['Local resolution', 'Resolution estimated region by region rather than for the whole map.'],
    ],
    math: [
      [r`\mathrm{SNR}_N=\sqrt{N}\,\mathrm{SNR}_1`, 'Averaging N independent images.'],
      [r`d\propto N^{-1/4}\ \Rightarrow\ \frac{N_2}{N_1}=\left(\frac{d_1}{d_2}\right)^{4}`, 'Particle number for a resolution improvement.'],
    ],
    example: {
      title: 'Forty thousand particles',
      q: 'How many particles take an image of SNR 0.05 to an SNR of 10?',
      a: r`$(10/0.05)^2 = 40\,000$.`,
    },
    pitfall: ['“The reported resolution applies to the whole map.”', 'It is a global average. A local resolution map almost always shows a range of two to three ångströms across one structure.'],
    extension: ['Why half-maps and not a single map', 'Correlating a map with itself, or with a model built into it, measures how well the noise was fitted. Splitting the particles before reconstruction means the two maps share only what the specimen put there, which is the only way the correlation measures signal.'],
    checks: [
      { p: 'Averaging raises the signal-to-noise ratio as √N. How many particles raise it a hundredfold?', hint: 'Square the factor.', num: 10000, tol: 10, why: '100² = 10 000.' },
      { p: 'A Fourier shell correlation crosses 0.143 at 1/d = 0.3 Å⁻¹. What resolution, in Å? Two decimals.', hint: 'Take the reciprocal.', num: 3.33, tol: 0.01, why: '1/0.3 = 3.333 Å.' },
    ],
    qs: [
      nq('application', 'A single image has an SNR of 0.05. How many particles give an SNR of 10?', 40000, 50, r`$(10/0.05)^2=40\,000$.`, 'Signal-to-noise ratio'),
      nq('application', 'Resolution goes as N^(−1/4). By what factor must the particle number rise to go from 4.0 Å to 2.8 Å? Two decimals.', 4.16, 0.02, r`$(4.0/2.8)^4=4.165$.`, 'Map resolution'),
      nq('application', 'A curve crosses 0.143 at 1/d = 0.28 Å⁻¹ and 0.5 at 0.22 Å⁻¹. What is the difference between the two reported resolutions, in Å? Two decimals.', 0.97, 0.01, r`$1/0.22-1/0.28=0.974$ Å.`, 'Fourier shell correlation'),
      mc('concept', 'How does single-particle analysis get a three-dimensional structure out of two-dimensional images?', [
        ['Each particle is frozen in a random orientation, so assigning orientations and combining many views fills three-dimensional space', 'Correct.'],
        ['The specimen is tilted through a series of angles', 'That is tomography, a different method.'],
        ['The microscope focuses at successive depths', 'Electron images are projections, not optical sections.'],
        ['Only one orientation is needed', 'One projection cannot give three dimensions.'],
      ], 'Random orientation is the resource, not the obstacle.', 'Single-particle analysis'),
      mc('transfer', 'A reconstruction reports 3.3 Å overall, but one domain shows no side-chain density. What is the likely explanation?', [
        ['That domain has worse local resolution, probably from flexibility or partial occupancy', 'Correct.'],
        ['The whole map is wrong', 'The core resolves well.'],
        ['The side chains are absent from the protein', 'Unlikely, and the sequence would say so.'],
        ['The CTF was not corrected', 'That would affect the whole map.'],
      ], 'One number hides a distribution.', 'Local resolution'),
      mc('interpretation', 'Why is the Fourier shell correlation computed between two half-maps rather than against the final map?', [
        ['Only maps reconstructed from independent particles share nothing but real signal, so the correlation is not inflated by fitted noise', 'Correct.'],
        ['It is faster to compute', 'Speed is not the reason.'],
        ['The final map has no Fourier transform', 'It does.'],
        ['Because 0.143 only applies to half-maps', 'The threshold follows from the half-map convention, not the other way round.'],
      ], 'Independence is what makes a correlation meaningful.', 'Fourier shell correlation'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'strb-u5-5-1',
    title: 'Homology Modelling and Coevolution',
    core: r`**Structure is conserved further than sequence.** Two proteins that share a common ancestor keep their fold long after their sequences have diverged beyond recognition, which is what makes **homology modelling** possible: find a solved structure of a relative, align the sequences, and copy the backbone. The accuracy of the result is governed almost entirely by **sequence identity**. A useful empirical rule is

$$\mathrm{RMSD}\approx 0.4\,e^{\,1.87(1-f)}\ \text{Å},$$

with $f$ the fraction of identical residues: at 40 % identity that is 1.23 Å, at 30 % about 1.48 Å, and below 30 % it rises steeply — not because the fold changes, but because the alignment itself starts to be wrong, and a misaligned region is modelled confidently and incorrectly. Thirty per cent is the usual threshold, and 72 identical residues in a 240-residue alignment is exactly that.

**When there is no template.** Before 2018 that was usually the end of it. What changed is **coevolution**: if two residues are in contact, a mutation at one is tolerated only when compensated at the other, so across a large family of homologous sequences the two positions covary. Statistically separating direct couplings from chains of indirect ones turns a **multiple sequence alignment** into a predicted **contact map**, and a contact map plus a force field is enough to fold a chain.

**Depth is the currency.** The covariance has to be measured, and the number of effective sequences needed scales with the length: roughly $5L$, so 1250 for a 250-residue protein. In a 200-residue protein there are $\sum_{k\ge 6}(200-k) = 18\,915$ residue pairs separated by six or more in sequence, and only a small fraction of them are in contact; distinguishing those from noise is what the alignment depth pays for. Families with few known members remain the hard case, which is the honest limit of the whole approach.`,
    terms: [
      ['Homology modelling', 'Building a model by copying the backbone of a solved relative.'],
      ['Sequence identity', 'The fraction of aligned positions holding the same residue.'],
      ['Multiple sequence alignment', 'An alignment of many homologous sequences, from which covariance is measured.'],
      ['Coevolution', 'Correlated substitution at pairs of positions, which implies spatial contact.'],
      ['Contact map', 'A matrix marking which residue pairs are close in space.'],
    ],
    math: [
      [r`\mathrm{RMSD}\approx 0.4\,e^{\,1.87(1-f)}\ \text{Å}`, 'Model accuracy against the fraction of identical residues.'],
      [r`N_{\text{pairs}}=\sum_{k\ge s}(L-k)`, 'Residue pairs separated by at least s in sequence.'],
    ],
    example: {
      title: 'Forty per cent identity',
      q: 'What backbone RMSD does the empirical rule predict at 40 % identity?',
      a: r`$0.4e^{1.87\times0.6}=1.23$ Å.`,
    },
    pitfall: ['“Below 30 % identity the fold is different.”', 'The fold is usually the same. What fails is the alignment, and a model built on a wrong alignment is wrong in a way that looks perfectly plausible.'],
    extension: ['Why indirect couplings had to be removed first', 'If A contacts B and B contacts C, then A and C covary without touching. Raw correlation is therefore dominated by such chains, and it was the switch to a global statistical model — solving for direct couplings given all the rest — that made contact prediction accurate enough to fold with.'],
    checks: [
      { p: 'An alignment of 240 residues holds 72 identical positions. What is the sequence identity, as a percentage?', hint: 'A ratio.', num: 30, tol: 0.2, why: '72/240 = 30 %.' },
      { p: 'At 40 % identity, what RMSD does 0.4·exp(1.87(1 − f)) predict, in Å? Two decimals.', hint: 'f is the fraction, not the percentage.', num: 1.23, tol: 0.01, why: '0.4 × exp(1.122) = 1.228 Å.' },
    ],
    qs: [
      nq('application', 'A 240-residue alignment at 25 % identity. How many identical residues?', 60, 0.5, r`$0.25\times240=60$.`, 'Sequence identity'),
      nq('application', 'In a 200-residue protein, how many residue pairs are separated by at least 6 positions in sequence?', 18915, 2, r`$\sum_{k=6}^{199}(200-k)=194\times195/2=18\,915$.`, 'Contact map'),
      nq('application', 'Coevolution needs roughly 5L effective sequences. How many for a 250-residue protein?', 1250, 1, r`$5\times250=1250$.`, 'Multiple sequence alignment'),
      mc('concept', 'Why does covariation between two positions suggest they are in contact?', [
        ['A destabilising mutation at one is tolerated only when a compensating change occurs at the other, which requires them to interact', 'Correct.'],
        ['Because neighbouring residues mutate at the same rate', 'Rate is not the signal; correlation is.'],
        ['Because contacting residues are always identical', 'They are often chemically complementary rather than identical.'],
        ['Because alignments place contacts next to each other', 'Contacts are usually far apart in sequence.'],
      ], 'Compensation is the mechanism behind the statistic.', 'Coevolution'),
      mc('transfer', 'Two proteins share 22 % identity over 300 residues. What is the main risk in modelling one on the other?', [
        ['The alignment itself is likely to be wrong in places, and those regions will be modelled confidently and incorrectly', 'Correct.'],
        ['The folds are certainly different', 'They are probably the same.'],
        ['The model will be obviously bad', 'That is the problem: it will look fine.'],
        ['There is no risk below 30 %', 'That is where the risk begins.'],
      ], 'Alignment error, not fold divergence, is the failure mode.', 'Homology modelling'),
      mc('interpretation', 'Why are orphan protein families still hard to predict?', [
        ['Coevolution needs a deep alignment, and a family with few known members supplies too few effective sequences to measure covariance', 'Correct.'],
        ['Their folds obey different physics', 'The physics is the same.'],
        ['They are always disordered', 'Some are; most are not.'],
        ['Their sequences are too long', 'Length is a separate matter.'],
      ], 'The method is statistical, so it needs statistics.', 'Multiple sequence alignment'),
    ],
  },
  {
    id: 'strb-u5-5-2',
    title: 'Deep Learning Prediction and Model Confidence',
    core: r`**A prediction is a hypothesis.** A **predicted structure** from a deep network is not a measurement. It is the model's best reconstruction of what an evolutionary record and a learned prior imply, and the useful question is never "is it right?" but "which parts of it are right, and for what purpose?" The confidence measures exist to answer exactly that, and a model used without them is being misused.

**Per-residue confidence.** **pLDDT** is the network's own estimate, for each residue, of how well that residue's local environment would match an experimental structure, on a scale to 100. Above 90 is high; 70 to 90 is a reasonable backbone with less certain side chains; 50 to 70 is low; below 50 usually means the region is not a folded domain at all, and a long run of very low pLDDT is a good predictor of intrinsic disorder rather than a failure. In a 400-residue model with 60 residues below 50, 15 % of residues are very low confidence, and those 60 averaging 38 pull the mean down: the remaining 340 average $(82\times400-60\times38)/340 = 89.76$.

**Pairwise confidence.** pLDDT says nothing about whether two confident domains are placed correctly with respect to each other. The **PAE** matrix does: entry $(i,j)$ is the expected error in the position of residue $j$ when the model is aligned on residue $i$. For 400 residues that is 160 000 entries, and the block structure of the plot is what tells you which parts move together. Two crisp low-error blocks with high error between them means two well-predicted domains of unknown relative orientation — a very common and very easily missed result.

**What confidence does not cover.** **Model confidence** is an estimate of agreement with an experimental structure of that sequence, not of biological correctness. A protein that adopts two states will be predicted in one of them, usually confidently. Ligands, ions, post-translational modifications and partners are generally absent. Assemblies, conformational change and anything the training set did not contain remain the weak cases, which is why **experimental validation** has not become optional: comparing a model with a later crystal structure and finding 340 of 400 Cα atoms within 2 Å — 85 % — is a good result and still leaves 60 residues unaccounted for.`,
    terms: [
      ['Predicted structure', 'A model inferred from sequence rather than measured.'],
      ['pLDDT', 'A per-residue confidence score to 100, estimating local agreement with an experimental structure.'],
      ['PAE', 'The predicted aligned error matrix: expected error in residue j when aligned on residue i.'],
      ['Model confidence', 'The estimated agreement with an experimental structure, not with biological reality.'],
      ['Experimental validation', 'Testing a predicted model against measurement.'],
    ],
    math: [
      [r`\bar{x}_{\text{rest}}=\frac{N\bar{x}-n\bar{x}_{\text{low}}}{N-n}`, 'Mean of the remaining residues after removing a low-confidence group.'],
      [r`\text{entries}=L^{2}`, 'Size of the pairwise error matrix for a chain of length L.'],
    ],
    example: {
      title: 'What the mean hides',
      q: 'A 400-residue model has a mean pLDDT of 82, with 60 residues averaging 38. What do the rest average?',
      a: r`$(32800-2280)/340 = 89.76$: the model is far better than its mean suggests, in the part that is folded.`,
    },
    pitfall: ['“High pLDDT everywhere means the model is right.”', 'It means each residue sits in a well-predicted local environment. Two high-pLDDT domains can still be placed wrongly with respect to each other, which only the PAE shows.'],
    extension: ['Why a very low pLDDT region is informative', 'The network is confident about its uncertainty: long stretches below 50 correlate well with intrinsic disorder measured experimentally. A region predicted badly is often a region that has no single structure to predict.'],
    checks: [
      { p: 'A 400-residue model has 60 residues with pLDDT below 50. What percentage is that?', hint: 'A ratio.', num: 15, tol: 0.2, why: '60/400 = 15 %.' },
      { p: 'A PAE matrix for a 400-residue chain. How many entries, in thousands?', hint: 'It is square.', num: 160, tol: 1, why: '400² = 160 000.' },
    ],
    qs: [
      nq('application', 'Of 400 residues, 250 have pLDDT above 90. What percentage? One decimal.', 62.5, 0.1, r`$250/400=62.5\,\%$.`, 'pLDDT'),
      nq('application', 'The mean pLDDT is 82 over 400 residues; 60 of them average 38. What do the remaining 340 average? Two decimals.', 89.76, 0.02, r`$(32800-2280)/340=89.765$.`, 'Model confidence'),
      nq('application', 'A model is compared with a crystal structure and 340 of 400 Cα atoms superpose within 2 Å. What percentage is that?', 85, 0.2, r`$340/400=85\,\%$.`, 'Experimental validation'),
      mc('concept', 'What is the right way to treat a predicted structure?', [
        ['As a hypothesis to be read together with its confidence measures and tested', 'Correct.'],
        ['As equivalent to a 2 Å crystal structure', 'It is an inference, not a measurement.'],
        ['As useless without an experiment', 'Confident regions are highly useful.'],
        ['As a measurement with error bars of zero', 'The confidence measures exist precisely because the error is not zero.'],
      ], 'Inference with a stated uncertainty.', 'Predicted structure'),
      mc('transfer', 'A model shows two domains each at pLDDT 95, with high PAE between them. What does that mean?', [
        ['Both domains are well predicted, but their relative orientation is not', 'Correct.'],
        ['The whole model is unreliable', 'Each domain is reliable on its own.'],
        ['The domains do not interact', 'High PAE is about predictive confidence, not interaction.'],
        ['pLDDT must be wrong', 'pLDDT is local and says nothing about relative placement.'],
      ], 'Local confidence and global placement are different questions.', 'PAE'),
      mc('interpretation', 'A transporter alternates between two conformations. What will a confident prediction give?', [
        ['One of the two states, usually with high confidence, and no indication that the other exists', 'Correct.'],
        ['Both states, as an ensemble', 'A single model is returned.'],
        ['A low-confidence average of the two', 'Confidence is typically high for whichever state is predicted.'],
        ['Nothing, since the protein has no single structure', 'A model is always returned.'],
      ], 'A single answer to a question with two answers.', 'Experimental validation'),
    ],
  },
];
