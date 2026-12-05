import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * Microbiology Units 1–4: the prokaryotic cell and microscopy, growth and
 * its control, metabolism and yields, and microbial genetics.
 */
export const microA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'micro-u1-1-1',
    title: 'The Prokaryotic Cell',
    core: r`**Small, and that is the point.** A **prokaryote** has no nucleus and no membrane-bound organelles. Its DNA sits in a **nucleoid**, and it is typically a micrometre across against twenty for a eukaryotic cell. Size is not a detail: for a sphere the **surface-to-volume ratio** is $6/d$, so a 1 μm coccus has $6\ \mu\text{m}^{-1}$ against $0.3$ for a 20 μm cell, twenty times more membrane per unit of cytoplasm. That is why a prokaryote can take up nutrients fast enough to divide in twenty minutes and a eukaryote cannot.

**A wall that holds the pressure.** The cell wall is **peptidoglycan**, a mesh of sugar chains cross-linked by short peptides, and it resists a turgor pressure of several atmospheres. It is thick in Gram-positive cells and thin, with an outer membrane over it, in Gram-negative ones. The wall is not a thin skin: a 25 nm layer on a 1 μm cell is $1-(475/500)^3\approx14.3\,\%$ of the cell's volume.

**Packing the genome.** A 4.6 Mbp chromosome is $4.6\times10^6\times0.34\ \text{nm}=1.56$ mm of DNA in a cell 1 μm long: a thousand-fold compaction, achieved by supercoiling rather than by histones.

**Dormancy.** Some Gram-positive genera form an **endospore**, a dehydrated, mineralised structure that survives boiling, desiccation and years of starvation, and germinates when conditions return. Endospores are the reason sterilisation is defined against them rather than against vegetative cells.`,
    terms: [
      ['Prokaryote', 'A cell with no nucleus and no membrane-bound organelles.'],
      ['Peptidoglycan', 'The cross-linked sugar-peptide mesh that makes a bacterial cell wall.'],
      ['Surface-to-volume ratio', 'Membrane area per unit of cytoplasm, 6/d for a sphere.'],
      ['Nucleoid', 'The region holding the supercoiled prokaryotic chromosome.'],
      ['Endospore', 'A dormant, highly resistant structure formed by some Gram-positive bacteria.'],
    ],
    math: [
      [r`\frac{S}{V}=\frac{6}{d}`, 'Surface-to-volume ratio of a sphere of diameter d.'],
      [r`V=\pi r^{2}h`, 'Volume of a rod-shaped cell, as a cylinder.'],
    ],
    example: {
      title: 'Twenty times the membrane',
      q: 'Compare the surface-to-volume ratio of a 1 μm coccus with a 20 μm cell.',
      a: r`$6/1$ against $6/20$: a ratio of 20.`,
    },
    pitfall: ['“Prokaryotes are small because they are primitive.”', 'They are small because a high surface-to-volume ratio is what lets diffusion supply a fast-dividing cell.'],
    extension: ['Why there is an upper size limit', 'A few giant bacteria exist, and every one of them solves the diffusion problem another way, by filling most of its volume with a vacuole or by carrying thousands of genome copies.'],
    checks: [
      { p: 'What is the surface-to-volume ratio of a 1 μm spherical cell, in μm⁻¹?', hint: '6/d.', num: 6, tol: 0.05, why: '6/1 = 6 μm⁻¹.' },
      { p: 'A rod 2 μm long and 0.5 μm across. What is its volume as a cylinder, in μm³? Two decimals.', hint: 'π r² h.', num: 0.39, tol: 0.01, why: 'π(0.25)²(2) = 0.393 μm³.' },
    ],
    qs: [
      nq('application', 'A 4.6 Mbp chromosome at 0.34 nm per base pair. How long is the DNA, in mm? Two decimals.', 1.56, 0.01, r`$4.6\times10^6\times0.34\ \text{nm}=1.56$ mm.`, 'Nucleoid'),
      nq('application', 'By what factor does the surface-to-volume ratio of a 1 μm cell exceed that of a 20 μm cell?', 20, 0.1, r`$(6/1)/(6/20)=20$.`, 'Surface-to-volume ratio'),
      nq('application', 'A 25 nm wall on a cell 1 μm across. What percentage of the cell volume is wall? Two decimals.', 14.26, 0.05, r`$1-(475/500)^3=0.1426$.`, 'Peptidoglycan'),
      mc('concept', 'Why does a high surface-to-volume ratio allow faster growth?', [
        ['More membrane per unit of cytoplasm means faster nutrient uptake for the volume that must be supplied', 'Correct.'],
        ['Small cells have smaller genomes', 'Genome size is a separate matter.'],
        ['Small cells need no ATP', 'They need a great deal.'],
        ['Diffusion is faster in small cells', 'Diffusion has the same coefficient; the distance is shorter.'],
      ], 'Supply scales with area and demand with volume.', 'Surface-to-volume ratio'),
      mc('transfer', 'An enzyme strips the peptidoglycan from a bacterium in a dilute solution. What happens?', [
        ['The cell swells and bursts, because nothing resists its turgor pressure', 'Correct.'],
        ['Nothing; the membrane is strong enough', 'The membrane cannot hold several atmospheres.'],
        ['The cell divides immediately', 'Division needs wall synthesis.'],
        ['The nucleoid is released intact', 'Not as the first consequence.'],
      ], 'The wall is what holds the pressure.', 'Peptidoglycan'),
      mc('interpretation', 'Why is sterilisation defined against endospores rather than vegetative cells?', [
        ['They are the most resistant form present, so killing them implies the rest are dead', 'Correct.'],
        ['They are the most common form', 'They are not.'],
        ['They grow fastest', 'They do not grow at all until they germinate.'],
        ['They are the only form that causes disease', 'Most disease is caused by vegetative cells.'],
      ], 'A standard is set against the hardest case.', 'Endospore'),
    ],
  },
  {
    id: 'micro-u1-1-2',
    title: 'Microscopy and Staining',
    core: r`**What sets the limit.** A light microscope cannot resolve two points closer than about $d=\lambda/2\,\text{NA}$. At $\lambda=500$ nm and a **numerical aperture** of 1.25 that is 200 nm, which is why a 1 μm bacterium is visible as a shape and its ribosomes are not. **Magnification** does not help past that point: a 100× objective with a 10× ocular gives 1000×, so a 2 μm cell appears 2 mm across, but no detail below 200 nm appears however much the image is enlarged.

**Numerical aperture.** $\text{NA}=n\sin\theta$, where $n$ is the refractive index of the medium between specimen and lens. In air $n=1$ and NA cannot pass 1; immersion oil at $n=1.515$ with a half-angle of 67° gives $1.515\sin 67^{\circ}=1.39$. That is the whole reason for oil immersion.

**Why stains are needed.** Bacteria are nearly transparent, so contrast must be added. A simple stain shows shape and arrangement. A **differential stain** distinguishes cell types: the **Gram stain** separates thick-walled Gram-positive cells, which keep the crystal violet–iodine complex through the alcohol wash and look purple, from Gram-negative cells, whose thin wall lets it out and which take the pink counterstain. Endospore, acid-fast and capsule stains each exploit another structure.

**The trade-off.** Staining usually kills and often distorts. Phase contrast and dark-field give contrast without it, and electron microscopy, with electrons at a far shorter wavelength, gets below a nanometre at the cost of a vacuum and a dead specimen.`,
    terms: [
      ['Resolution', 'The smallest separation at which two points are seen as two, about λ/2NA.'],
      ['Numerical aperture', 'n sin θ for the objective, which sets how much of the diffracted light is collected.'],
      ['Magnification', 'The factor by which the image is enlarged, the product of objective and ocular.'],
      ['Gram stain', 'A differential stain separating thick-walled from thin-walled bacteria.'],
      ['Differential stain', 'A stain that distinguishes cell types rather than merely adding contrast.'],
    ],
    math: [
      [r`d=\frac{\lambda}{2\,\mathrm{NA}}`, 'Abbe’s resolution limit.'],
      [r`\mathrm{NA}=n\sin\theta`, 'Numerical aperture from the medium and the half-angle.'],
    ],
    example: {
      title: 'Two hundred nanometres',
      q: 'What can a microscope resolve at λ = 500 nm and NA = 1.25?',
      a: r`$500/(2\times1.25)=200$ nm.`,
    },
    pitfall: ['“A higher magnification shows more detail.”', 'Past the resolution limit it shows the same detail larger: empty magnification.'],
    extension: ['Beating the limit with fluorescence', 'Super-resolution methods localise single fluorophores one at a time, which gets below the diffraction limit without changing the wavelength.'],
    checks: [
      { p: 'What is the resolution at λ = 500 nm and NA = 1.25, in nm?', hint: 'λ/2NA.', num: 200, tol: 0.5, why: '500/2.5 = 200 nm.' },
      { p: 'A 100× objective with a 10× ocular. What is the total magnification?', hint: 'Multiply.', num: 1000, tol: 0.5, why: '100 × 10 = 1000×.' },
    ],
    qs: [
      nq('application', 'What numerical aperture is needed to resolve 150 nm at λ = 450 nm? Two decimals.', 1.5, 0.01, r`$\mathrm{NA}=450/(2\times150)=1.5$.`, 'Numerical aperture'),
      nq('application', 'Immersion oil has n = 1.515 and the half-angle is 67°. What is the numerical aperture? Two decimals.', 1.39, 0.01, r`$1.515\sin 67^{\circ}=1.395$.`, 'Numerical aperture'),
      nq('application', 'How large does a 2 μm cell appear at 1000×, in mm?', 2, 0.05, r`$2\ \mu\text{m}\times1000=2$ mm.`, 'Magnification'),
      mc('concept', 'Why does immersion oil improve resolution?', [
        ['It raises the refractive index, so the objective collects light at a wider angle', 'Correct.'],
        ['It magnifies the image', 'Magnification is unchanged.'],
        ['It stains the specimen', 'It adds no contrast.'],
        ['It shortens the wavelength of the light source', 'The wavelength in the oil shortens, but the gain is in NA.'],
      ], 'NA = n sin θ, and oil raises n.', 'Numerical aperture'),
      mc('transfer', 'A Gram stain of a mixed sample leaves one population purple and one pink. What distinguishes them?', [
        ['A thick peptidoglycan wall that retains the crystal violet through the alcohol wash', 'Correct.'],
        ['The presence of a nucleus', 'Neither has one.'],
        ['Cell size', 'The stain does not report size.'],
        ['Motility', 'Unrelated to the stain.'],
      ], 'The alcohol step is what the wall thickness decides.', 'Gram stain'),
      mc('interpretation', 'A 1500× image of bacteria shows nothing more than the 1000× image. Why?', [
        ['Beyond the resolution limit, further magnification is empty', 'Correct.'],
        ['The lens is faulty', 'This is the expected behaviour.'],
        ['The stain has faded', 'That would lower contrast, not detail.'],
        ['The specimen is too thick', 'Possible, but the limit explains it directly.'],
      ], 'Resolution, not magnification, sets what can be seen.', 'Resolution'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'micro-u2-2-1',
    title: 'The Growth Curve and Generation Time',
    core: r`**Four phases.** Inoculate a fresh medium and the culture passes through a **lag phase**, in which nothing divides while enzymes are made, an exponential phase, a stationary phase as a nutrient runs out or a product accumulates, and a death phase. Only the exponential phase is simple, and it is the one everything is measured in.

**Counting generations.** In exponential growth $N=N_0 2^{n}$, so the number of generations between $10^3$ and $10^9$ cells is $\log_2 10^6=19.93$. Over ten hours that is a **generation time** of $600/19.93=30.1$ minutes. The equivalent continuous form uses the **specific growth rate** $\mu=\ln 2/g$, which at $g=30$ min is $1.39\ \text{h}^{-1}$.

**Counting cells.** A viable count is made by spreading a dilution on a plate and counting **colony-forming units**. From 0.1 mL of a $10^{-6}$ dilution giving 150 colonies, the titre is $150/0.1\times10^{6}=1.5\times10^{9}$ CFU/mL. The method counts only what grows on that medium under those conditions, which for most environmental samples is a small minority of the cells present.

**Why it matters.** With a 20-minute generation time, 500 cells become $500\times2^{12}\approx2.05$ million in four hours. Exponential growth is why a small contamination becomes a large one overnight, and why the lag phase is worth as much attention as the growth rate.`,
    terms: [
      ['Generation time', 'The time for a population to double in exponential growth.'],
      ['Growth curve', 'The lag, exponential, stationary and death phases of a batch culture.'],
      ['Colony-forming unit', 'One cell or clump that grows into a colony, the unit of a viable count.'],
      ['Specific growth rate', 'μ = ln2/g, the continuous form of the doubling rate.'],
      ['Lag phase', 'The period after inoculation in which cells adapt without dividing.'],
    ],
    math: [
      [r`N=N_0 2^{t/g}`, 'Exponential growth with generation time g.'],
      [r`\mu=\frac{\ln 2}{g}`, 'Specific growth rate from the generation time.'],
    ],
    example: {
      title: 'Half an hour',
      q: 'A culture goes from 10³ to 10⁹ in ten hours. What is the generation time?',
      a: r`$\log_2 10^6=19.93$ generations, so $600/19.93=30.1$ min.`,
    },
    pitfall: ['“A viable count measures how many cells are there.”', 'It measures how many grow on that medium; most environmental cells do not.'],
    extension: ['Why the lag phase has a length', 'It is the time to build the enzymes the new medium needs, so it shortens to nothing when the inoculum comes from the same medium in exponential phase.'],
    checks: [
      { p: 'A culture grows from 10³ to 10⁹ cells. How many generations is that? Two decimals.', hint: 'log₂ of the ratio.', num: 19.93, tol: 0.05, why: 'log₂10⁶ = 19.93.' },
      { p: 'If that took 10 hours, what is the generation time, in minutes? One decimal.', hint: 'Divide the minutes by the generations.', num: 30.1, tol: 0.1, why: '600/19.93 = 30.1 min.' },
    ],
    qs: [
      nq('application', 'What is the specific growth rate for a 30-minute generation time, per hour? Two decimals.', 1.39, 0.01, r`$\mu=\ln2/0.5=1.386\ \text{h}^{-1}$.`, 'Specific growth rate'),
      nq('application', '0.1 mL of a 10⁻⁶ dilution gives 150 colonies. What is the titre, in units of 10⁹ CFU/mL? Two decimals.', 1.5, 0.01, r`$150/0.1\times10^{6}=1.5\times10^{9}$.`, 'Colony-forming unit'),
      nq('application', 'Starting from 500 cells with a 20-minute generation time, how many cells after 4 hours, in millions? Two decimals.', 2.05, 0.01, r`$500\times2^{12}=2.048$ million.`, 'Generation time'),
      mc('concept', 'Why does a culture leave exponential phase?', [
        ['A nutrient runs out or a waste product accumulates', 'Correct.'],
        ['The cells forget how to divide', 'Not a mechanism.'],
        ['The generation time is fixed and expires', 'It is set by conditions, which change.'],
        ['Mutation stops growth', 'Far too slow to explain it.'],
      ], 'Stationary phase is a resource statement, not a clock.', 'Growth curve'),
      mc('transfer', 'An inoculum taken from a stationary-phase culture into fresh medium shows a long lag. Transferring from exponential phase in the same medium shows none. Why?', [
        ['The exponential cells already have the enzymes the medium needs', 'Correct.'],
        ['Stationary cells are dead', 'They grow after the lag.'],
        ['The fresh medium is toxic', 'Then neither would grow.'],
        ['Lag depends only on inoculum size', 'Size changes when the culture is visible, not whether there is a lag.'],
      ], 'Lag is the cost of adapting the enzyme set.', 'Lag phase'),
      mc('interpretation', 'A water sample gives 200 CFU/mL on plate count but 10⁵ cells/mL by microscopy. What is the likely explanation?', [
        ['Most cells are viable but not culturable on that medium', 'Correct.'],
        ['The microscope count is wrong by a factor of 500', 'Unlikely as the first explanation.'],
        ['The plate was contaminated', 'That would raise the count.'],
        ['The cells are all dead', 'Then the microscope count would still be high, but so would a stain test.'],
      ], 'A viable count is medium-dependent.', 'Colony-forming unit'),
    ],
  },
  {
    id: 'micro-u2-2-2',
    title: 'Controlling Microbial Growth',
    core: r`**Killing is exponential too.** Under a constant lethal treatment a fixed fraction dies per unit time, so survivors fall logarithmically. The **decimal reduction time** $D$ is the time for a tenfold fall. At 121 °C in an **autoclave** a typical $D$ for spores is 1.5 min, so reducing $10^6$ spores to one takes $6D=9$ minutes, and 7.5 minutes leaves $10^{-5}$ of them.

**There is no finite sterilisation time.** Because the curve is exponential it never reaches zero, so **sterilisation** is defined probabilistically: a sterility assurance level of $10^{-6}$ means that fewer than one item in a million carries a survivor. Going from $10^8$ organisms to a $10^{-6}$ chance of one survivor is $\log_{10}(10^{8}/10^{-6})=14$ decimal reductions.

**Temperature dependence.** The **z-value** is the temperature rise that cuts $D$ tenfold. With $z=10$ °C and $D_{121}=1.5$ min, $D_{131}=0.15$ min. That is the arithmetic behind the choice of 121 °C: ten degrees buys a factor of ten in time.

**Chemicals are weaker.** **Disinfection** reduces the microbial load on a surface but need not kill spores. A disinfectant with $D=20$ s leaves $10^{-45/20}=0.56\,\%$ after 45 seconds, which is useful but is not sterilisation. The use-dilution and disc-diffusion tests exist to compare agents on the same footing, because a claim of "kills 99.9 %" says nothing without a time and an organism.`,
    terms: [
      ['Decimal reduction time', 'The time D for a tenfold fall in survivors under a treatment.'],
      ['Sterilisation', 'Reducing the chance of any survivor to an agreed level, usually 10⁻⁶.'],
      ['Disinfection', 'Reducing the microbial load on a surface, without necessarily killing spores.'],
      ['z-value', 'The temperature rise that cuts the decimal reduction time tenfold.'],
      ['Autoclave', 'A pressurised steam steriliser, usually run at 121 °C.'],
    ],
    math: [
      [r`\frac{N}{N_0}=10^{-t/D}`, 'Survivors after time t at decimal reduction time D.'],
      [r`D_{T_2}=D_{T_1}10^{-(T_2-T_1)/z}`, 'How D changes with temperature.'],
    ],
    example: {
      title: 'Nine minutes',
      q: 'D = 1.5 min. How long to take 10⁶ spores to one?',
      a: r`Six decimal reductions: $6\times1.5=9$ minutes.`,
    },
    pitfall: ['“Long enough and everything is dead.”', 'The curve is exponential, so sterility is a probability, not a time at which the count reaches zero.'],
    extension: ['Why the curve is sometimes not straight', 'Clumped cells and heterogeneous resistance produce a shoulder or a tail, which is why validation uses the measured curve rather than a single D.'],
    checks: [
      { p: 'With D = 1.5 min, how many minutes reduce 10⁶ spores to one?', hint: 'Six decimal reductions.', num: 9, tol: 0.05, why: '6 × 1.5 = 9 min.' },
      { p: 'After 7.5 min at D = 1.5 min the surviving fraction is 10⁻ⁿ. What is n?', hint: 'Divide by D.', num: 5, tol: 0.05, why: '7.5/1.5 = 5.' },
    ],
    qs: [
      nq('application', 'A disinfectant has D = 20 s. What percentage survives 45 s? Three decimals.', 0.562, 0.005, r`$10^{-45/20}=0.00562$.`, 'Disinfection'),
      nq('application', 'With z = 10 °C and D₁₂₁ = 1.5 min, what is D at 131 °C, in minutes? Two decimals.', 0.15, 0.01, r`$1.5\times10^{-1}=0.15$ min.`, 'z-value'),
      nq('application', 'How many decimal reductions take 10⁸ organisms to a 10⁻⁶ chance of one survivor?', 14, 0.05, r`$\log_{10}(10^{8}/10^{-6})=14$.`, 'Sterilisation'),
      mc('concept', 'Why is sterility defined as a probability?', [
        ['Killing follows an exponential curve, which approaches but never reaches zero', 'Correct.'],
        ['Because counting is imprecise', 'The definition would still be a time if the curve ended.'],
        ['Because spores cannot be killed', 'They can; it takes longer.'],
        ['Because autoclaves vary', 'Variation is handled separately.'],
      ], 'An exponential decay has no finite end point.', 'Sterilisation'),
      mc('transfer', 'A process validated at 121 °C is moved to 131 °C with the same z-value. What time gives the same assurance?', [
        ['A tenth of the original time', 'Correct.'],
        ['The same time', 'That would over-treat tenfold.'],
        ['Ten times the time', 'The wrong direction.'],
        ['Half the time', 'z = 10 °C means a factor of ten.'],
      ], 'Each z degrees changes D tenfold.', 'z-value'),
      mc('interpretation', 'A product claims to kill 99.9 % of bacteria. What is missing?', [
        ['The organism and the contact time, without which the claim cannot be compared', 'Correct.'],
        ['Nothing; 99.9 % is a complete statement', 'It is three decimal reductions of an unspecified population in an unspecified time.'],
        ['The price', 'Not a microbiological matter.'],
        ['The colour of the solution', 'Irrelevant.'],
      ], 'A kill claim is meaningless without a time and a target.', 'Disinfection'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'micro-u3-3-1',
    title: 'Respiration and Fermentation',
    core: r`**Two ways to make ATP.** In **aerobic respiration** glucose is oxidised completely to CO₂ and the electrons are passed down a chain to oxygen, the strongest **electron acceptor** available; a prokaryote without the transport costs of a mitochondrion can net about 38 ATP per glucose. In **fermentation** there is no external acceptor: an organic intermediate is reduced instead, and the only ATP is from **substrate-level phosphorylation**, 2 per glucose in the lactic and alcoholic routes. The **ATP yield** differs nineteenfold.

**Anaerobic respiration sits between them.** Nitrate, sulfate, fumarate and CO₂ all work as acceptors, each with a lower reduction potential than oxygen and so a smaller yield: nitrate respiration returns about 26 ATP per glucose, $26/38=68\,\%$ of the aerobic figure. The order in which a sediment uses its acceptors, oxygen then nitrate then sulfate then CO₂, is this ranking made visible as layers.

**Why ferment at all.** Fermentation is wasteful per glucose but fast and needs no chain, so when sugar is plentiful and the acceptor is not, a fermenting cell can out-grow a respiring one. A cell needing $10^{10}$ ATP per division must respire $10^{10}/38=2.6\times10^{8}$ glucose molecules, or ferment nineteen times as many.

**What the products tell you.** Because each fermentation leaves a different end product, lactate, ethanol, mixed acids, butanediol, the product identifies the organism. Most of the classical biochemical tests in a diagnostic laboratory are fermentation assays read by a pH indicator.`,
    terms: [
      ['Aerobic respiration', 'Complete oxidation with oxygen as the terminal electron acceptor.'],
      ['Fermentation', 'ATP generation with an organic intermediate as the electron acceptor.'],
      ['Electron acceptor', 'The molecule reduced at the end of an electron transport chain.'],
      ['ATP yield', 'The ATP returned per molecule of substrate consumed.'],
      ['Substrate-level phosphorylation', 'Making ATP by transferring a phosphate from a substrate, without a chain.'],
    ],
    math: [
      [r`\text{ATP}=n_{\text{glucose}}\times Y`, 'ATP from the substrate consumed and the yield.'],
      [r`\frac{Y_{\text{aerobic}}}{Y_{\text{ferm}}}=\frac{38}{2}`, 'The nineteenfold gap.'],
    ],
    example: {
      title: 'Nineteen to one',
      q: 'How much more ATP does aerobic respiration return per glucose than lactic fermentation?',
      a: r`$38/2=19$ times.`,
    },
    pitfall: ['“Fermentation is anaerobic respiration.”', 'Anaerobic respiration uses an external acceptor and a chain; fermentation uses neither.'],
    extension: ['Why 38 and not 38 exactly', 'The yield depends on the H⁺/ATP stoichiometry of the ATP synthase and on what else the proton motive force is spent on, so published figures range from about 30 to 38.'],
    checks: [
      { p: 'How many ATP does lactic acid fermentation net per glucose?', hint: 'Substrate-level only.', num: 2, tol: 0.05, why: 'Two, both from glycolysis.' },
      { p: 'How many times more ATP does aerobic respiration return per glucose than fermentation?', hint: 'Divide 38 by 2.', num: 19, tol: 0.05, why: '38/2 = 19.' },
    ],
    qs: [
      nq('application', 'A culture ferments 10 mmol of glucose. How many mmol of ATP does it make?', 20, 0.05, r`$10\times2=20$ mmol.`, 'Fermentation'),
      nq('application', 'Nitrate respiration returns 26 ATP per glucose. What percentage of the aerobic yield is that? Two decimals.', 68.42, 0.05, r`$26/38=0.6842$.`, 'Electron acceptor'),
      nq('application', 'A cell needs 10¹⁰ ATP per division. How many glucose molecules by aerobic respiration, in units of 10⁸? Two decimals.', 2.63, 0.01, r`$10^{10}/38=2.63\times10^{8}$.`, 'ATP yield'),
      mc('concept', 'Why does fermentation yield so little ATP?', [
        ['The carbon is only partly oxidised, so most of its energy stays in the end product', 'Correct.'],
        ['Glycolysis does not run', 'It does, and supplies the two ATP.'],
        ['Fermenting cells are smaller', 'Size is irrelevant.'],
        ['There is no glucose uptake', 'There is.'],
      ], 'Lactate and ethanol still hold most of glucose’s energy.', 'Fermentation'),
      mc('transfer', 'A sediment shows oxygen used at the top, then nitrate, then sulfate with depth. What explains the order?', [
        ['Each acceptor returns less energy than the one above it, so the better one is used first', 'Correct.'],
        ['Each diffuses at a different rate', 'Diffusion does not set the order.'],
        ['Different organisms settle at different depths by weight', 'Not the mechanism.'],
        ['The temperature changes with depth', 'Not enough to order them.'],
      ], 'The order is a ranking by reduction potential.', 'Electron acceptor'),
      mc('interpretation', 'A fast-growing cell with plenty of glucose ferments even though oxygen is available. What does that imply?', [
        ['Rate can matter more than yield when substrate is not limiting', 'Correct.'],
        ['The cell cannot respire', 'It can; it is choosing not to.'],
        ['Oxygen is toxic to it', 'Then it would not tolerate the culture.'],
        ['Fermentation yields more ATP per glucose', 'It yields nineteen times less.'],
      ], 'ATP per unit time, not ATP per glucose, is what growth needs.', 'ATP yield'),
    ],
  },
  {
    id: 'micro-u3-3-2',
    title: 'Energy Yields and Growth',
    core: r`**From ATP to biomass.** The **growth yield** per mole of ATP, $Y_{\text{ATP}}$, is remarkably constant at about 10.5 g of dry cells per mole across many organisms, because the cost of building a gram of cell is mostly the cost of polymerising it. At 38 ATP per glucose that is $38\times10.5=399$ g of cells per mole of glucose respired, against $2\times10.5=21$ g per mole fermented. Yeast making ethanol produces little biomass for exactly this reason.

**Continuous culture.** In a **chemostat** fresh medium flows in and culture flows out at the same rate, so the **dilution rate** $D$ fixes the specific growth rate: at steady state $\mu=D$. A dilution rate of 0.3 h⁻¹ therefore sets a generation time of $\ln 2/0.3=2.31$ h, or 138.6 minutes. Push $D$ past the organism's maximum growth rate and the culture washes out.

**Steady-state biomass.** With a **yield coefficient** $Y_{X/S}$ of 0.5 g cells per g glucose, a feed of 10 g/L leaving 0.1 g/L unused supports $0.5\times(10-0.1)=4.95$ g/L of cells. Measuring the residual substrate is how the yield is obtained without weighing anything that was not grown.

**Maintenance.** Cells spend ATP even when not growing, on ion gradients and protein turnover. At a **maintenance energy** of 1 mmol ATP per gram per hour, 2 g of cells growing at 0.3 h⁻¹ with $Y_{\text{ATP}}=10.5$ spend 57.1 mmol/h on growth and 2 on maintenance, so maintenance is $3.4\,\%$ of the budget. At low growth rates that share rises until, at $\mu=0$, all of it is maintenance and none of the substrate becomes cells.`,
    terms: [
      ['Growth yield', 'Dry cell mass produced per mole of ATP or per gram of substrate.'],
      ['Chemostat', 'A continuous culture in which medium inflow equals culture outflow.'],
      ['Dilution rate', 'The flow rate divided by the vessel volume, which equals μ at steady state.'],
      ['Yield coefficient', 'Grams of cells formed per gram of substrate consumed.'],
      ['Maintenance energy', 'The ATP a cell spends without growing.'],
    ],
    math: [
      [r`\mu=D`, 'At steady state in a chemostat.'],
      [r`X=Y_{X/S}(S_{\text{in}}-S)`, 'Steady-state biomass from the substrate consumed.'],
    ],
    example: {
      title: 'Four hundred grams',
      q: 'How much biomass per mole of glucose respired, at Y_ATP = 10.5 g/mol?',
      a: r`$38\times10.5=399$ g.`,
    },
    pitfall: ['“A faster-growing culture is a more efficient one.”', 'Yield and rate are separate: fermentation is faster per unit time and nineteen times less efficient per glucose.'],
    extension: ['Why Y_ATP is nearly constant', 'Most of the ATP in a growing cell goes on peptide-bond formation, and the cost per gram of protein is the same whatever the organism.'],
    checks: [
      { p: 'At Y_ATP = 10.5 g per mole and 38 ATP per glucose, how many grams of cells per mole of glucose?', hint: 'Multiply.', num: 399, tol: 1, why: '38 × 10.5 = 399 g.' },
      { p: 'And per mole of glucose fermented, at 2 ATP?', hint: 'Multiply.', num: 21, tol: 0.5, why: '2 × 10.5 = 21 g.' },
    ],
    qs: [
      nq('application', 'A chemostat runs at a dilution rate of 0.3 per hour. What is the generation time, in minutes? One decimal.', 138.6, 0.2, r`$\ln2/0.3=2.31$ h $=138.6$ min.`, 'Dilution rate'),
      nq('application', 'Maintenance is 1 mmol ATP per g per hour. For 2 g of cells at μ = 0.3 /h and Y_ATP = 10.5 g/mol, what percentage of the ATP goes to maintenance? Two decimals.', 3.38, 0.02, r`Growth $0.3\times2/10.5=57.1$ mmol/h; $2/59.1=0.0338$.`, 'Maintenance energy'),
      nq('application', 'A feed of 10 g/L glucose leaves 0.1 g/L unused at a yield of 0.5 g cells per g glucose. What is the steady-state biomass, in g/L? Two decimals.', 4.95, 0.01, r`$0.5(10-0.1)=4.95$ g/L.`, 'Yield coefficient'),
      mc('concept', 'Why does the dilution rate set the growth rate in a chemostat?', [
        ['At steady state cells must be made exactly as fast as they are washed out', 'Correct.'],
        ['The medium composition fixes it', 'It sets the maximum, not the steady value.'],
        ['The temperature fixes it', 'Temperature changes the maximum.'],
        ['The inoculum size fixes it', 'It is forgotten at steady state.'],
      ], 'Steady state means production equals removal.', 'Chemostat'),
      mc('transfer', 'A chemostat is run at a dilution rate above the organism’s maximum growth rate. What happens?', [
        ['The culture washes out', 'Correct.'],
        ['The cells grow faster to keep up', 'They cannot exceed their maximum.'],
        ['The yield rises', 'There is no culture left to have a yield.'],
        ['It settles at a higher biomass', 'The opposite.'],
      ], 'Removal then always exceeds production.', 'Dilution rate'),
      mc('interpretation', 'At very low growth rates the yield coefficient falls. Why?', [
        ['Maintenance takes a larger share of the substrate, leaving less for biomass', 'Correct.'],
        ['The cells become less efficient at polymerising', 'The cost per gram is unchanged.'],
        ['The substrate decays', 'Not the mechanism.'],
        ['The yield coefficient is a constant and cannot fall', 'It is only constant when maintenance is negligible.'],
      ], 'Maintenance is a fixed cost per cell per hour.', 'Maintenance energy'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'micro-u4-4-1',
    title: 'Mutation and Selection',
    core: r`**Rare, and therefore countable.** A **spontaneous mutation** at a given gene arises at about $10^{-8}$ per cell division. In a culture of $10^{9}$ divisions that is an expected 10 mutants; in $10^{7}$ it is 0.1, so by the Poisson law $e^{-0.1}=90.5\,\%$ of such cultures contain none at all. The **mutant frequency** in a grown culture is not the **mutation rate**: it depends on when in the culture's history the mutation happened.

**Per base and per genome.** A per-base rate of $2\times10^{-10}$ over a 4.6 Mbp genome gives $0.92\times10^{-3}$ mutations per genome per division: about one cell in a thousand carries a new mutation somewhere. That figure is close to constant across bacteria, viruses with DNA genomes and eukaryotes, which is one of the stranger regularities in biology.

**How many cells to find a mutant.** To be 95 % sure of at least one mutant at a rate of $2.5\times10^{-9}$, the expected number must reach $-\ln 0.05=3.00$, so $3.00/2.5\times10^{-9}=1.20\times10^{9}$ cells are needed. This is the arithmetic behind every selection experiment: the inoculum has to be large enough for the mutant to exist before selection can find it.

**Mutation comes first.** The **fluctuation test** of Luria and Delbrück settled this: if mutations arose in response to selection, parallel cultures would give similar numbers of mutants; if they arise beforehand at random, the counts vary wildly, because an early mutation produces a large clone. The variance is far larger than the mean, which is what they observed. **Selection** reveals mutants; it does not create them.`,
    terms: [
      ['Mutation rate', 'The chance of a new mutation per gene per cell division.'],
      ['Spontaneous mutation', 'A mutation arising from replication error or damage, not from a chosen mutagen.'],
      ['Mutant frequency', 'The share of mutants in a grown culture, which depends on when they arose.'],
      ['Fluctuation test', 'The parallel-culture experiment showing mutation precedes selection.'],
      ['Selection', 'A condition under which only certain genotypes grow.'],
    ],
    math: [
      [r`P(0)=e^{-\mu N}`, 'Poisson chance of no mutant in N divisions.'],
      [r`N=\frac{-\ln(1-P)}{\mu}`, 'Divisions needed for a probability P of at least one.'],
    ],
    example: {
      title: 'Ten mutants',
      q: 'A culture of 10⁹ divisions at a rate of 10⁻⁸. How many mutants are expected?',
      a: r`$10^{9}\times10^{-8}=10$.`,
    },
    pitfall: ['“Bacteria mutate because of the antibiotic.”', 'The mutants were already there; the antibiotic only removed everything else.'],
    extension: ['Why the variance is the signal', 'A mutation in generation one gives a huge clone and in the last generation gives one cell, so the distribution of clone sizes is heavy-tailed and the variance far exceeds the mean.'],
    checks: [
      { p: 'A mutation rate of 10⁻⁸ per division in a culture of 10⁹ divisions. How many mutants are expected?', hint: 'Multiply.', num: 10, tol: 0.05, why: '10⁹ × 10⁻⁸ = 10.' },
      { p: 'With 10⁷ divisions at the same rate, what percentage of cultures have no mutant? Two decimals.', hint: 'Poisson, λ = 0.1.', num: 90.48, tol: 0.05, why: 'e^(−0.1) = 0.9048.' },
    ],
    qs: [
      nq('application', 'How many cells are needed for a 95 % chance of at least one mutant at 2.5 × 10⁻⁹ per division, in units of 10⁹? Two decimals.', 1.2, 0.01, r`$-\ln(0.05)/2.5\times10^{-9}=1.20\times10^{9}$.`, 'Mutation rate'),
      nq('application', 'At 10⁻⁹ per division with an inoculum of 5 × 10⁸, what is the chance of at least one resistant cell, in %? Two decimals.', 39.35, 0.05, r`$1-e^{-0.5}=0.3935$.`, 'Selection'),
      nq('application', 'A per-base rate of 2 × 10⁻¹⁰ over a 4.6 Mbp genome. How many mutations per genome per division, in units of 10⁻³? Two decimals.', 0.92, 0.01, r`$4.6\times10^{6}\times2\times10^{-10}=9.2\times10^{-4}$.`, 'Spontaneous mutation'),
      mc('concept', 'Why is the mutant frequency in a grown culture not the mutation rate?', [
        ['A mutation arising early produces a large clone, so the frequency depends on timing', 'Correct.'],
        ['Mutants grow faster', 'They usually do not.'],
        ['The rate is per hour, not per division', 'It is per division in both cases.'],
        ['Frequencies cannot be measured', 'They can, easily.'],
      ], 'Clone size depends on when the mutation happened.', 'Mutant frequency'),
      mc('transfer', 'Parallel cultures give mutant counts of 0, 0, 1, 2, 0, 107, 1. What does the spread show?', [
        ['Mutations arose during growth, before selection, so an early one made a huge clone', 'Correct.'],
        ['The plating was careless', 'The pattern is the expected one.'],
        ['The mutation rate differs between cultures', 'They are identical cultures.'],
        ['Selection induced the mutations', 'That would give similar counts.'],
      ], 'Jackpot cultures are the signature of pre-existing mutation.', 'Fluctuation test'),
      mc('interpretation', 'A selection experiment with an inoculum of 10⁶ finds no mutant at a rate of 10⁻⁸. What should be concluded?', [
        ['The inoculum was too small: the expected number was 0.01', 'Correct.'],
        ['The mutation is impossible', 'Nothing was tested at that scale.'],
        ['The rate must be lower than 10⁻⁸', 'The result is entirely consistent with 10⁻⁸.'],
        ['Selection failed', 'Selection had nothing to find.'],
      ], 'The experiment must be large enough for the mutant to exist.', 'Mutation rate'),
    ],
  },
  {
    id: 'micro-u4-4-2',
    title: 'Horizontal Gene Transfer',
    core: r`**Three routes.** Prokaryotes have no sex, yet they acquire genes from one another constantly. In **transformation** a competent cell takes up naked DNA from its surroundings. In **transduction** a bacteriophage packages host DNA by mistake and injects it into the next cell. In **conjugation** a **plasmid** encodes a pilus and copies itself into a recipient through it. Together they are called **horizontal gene transfer**, and they move resistance, virulence and metabolic genes across species boundaries that vertical inheritance never crosses.

**How much DNA.** A 90 kb plasmid in a 4600 kb genome is only $90/4600=1.96\,\%$ extra DNA, yet it can carry a dozen resistance genes. A transducing phage that packages 100 kb at random from the same genome has a $100/4600=2.17\,\%$ chance of carrying any particular gene, which is why transduction maps genes by how often two of them travel together.

**Counting transfers.** Transformation efficiency is quoted per cell: at $10^{-6}$, an experiment with $2\times10^{8}$ competent cells yields 200 transformants. Conjugation is quoted per donor per hour: $10^{6}$ donors at $10^{-3}$ give 1000 transconjugants in an hour.

**Why resistance spreads so fast.** A conjugative resistance plasmid does not wait for its host to divide. If it triples its carriage each hour, a population starting at 1 % is at $1\times3^{4}=81\,\%$ after four hours. Vertical inheritance of a chromosomal mutation cannot do that, which is why plasmid-borne resistance is the harder problem.`,
    terms: [
      ['Horizontal gene transfer', 'Movement of genes between cells other than from parent to offspring.'],
      ['Transformation', 'Uptake of naked DNA from the environment by a competent cell.'],
      ['Transduction', 'Transfer of host DNA from cell to cell inside a bacteriophage particle.'],
      ['Conjugation', 'Transfer of a plasmid through a pilus from donor to recipient.'],
      ['Plasmid', 'A small replicating DNA circle separate from the chromosome.'],
    ],
    math: [
      [r`n=\epsilon N`, 'Transformants from the efficiency and the number of competent cells.'],
      [r`f_t=f_0 k^{t}`, 'Carriage after t hours at a multiplication factor k.'],
    ],
    example: {
      title: 'Two hundred transformants',
      q: '2 × 10⁸ competent cells at an efficiency of 10⁻⁶. How many transformants?',
      a: r`$2\times10^{8}\times10^{-6}=200$.`,
    },
    pitfall: ['“Bacteria only inherit genes from their parent cell.”', 'Transformation, transduction and conjugation all move genes sideways, across species.'],
    extension: ['Why phylogenies from different genes disagree', 'Horizontal transfer means different genes in one genome can have different histories, which is why bacterial trees are built from genes that transfer rarely.'],
    checks: [
      { p: 'A 90 kb plasmid in a 4600 kb genome. What percentage extra DNA is that? Two decimals.', hint: 'Divide.', num: 1.96, tol: 0.01, why: '90/4600 = 1.96 %.' },
      { p: '10⁶ donors transfer at 10⁻³ per donor per hour. How many transconjugants in an hour?', hint: 'Multiply.', num: 1000, tol: 5, why: '10⁶ × 10⁻³ = 1000.' },
    ],
    qs: [
      nq('application', 'A phage packages 100 kb at random from a 4600 kb genome. What is the chance a given gene is carried, in %? Two decimals.', 2.17, 0.01, r`$100/4600=0.0217$.`, 'Transduction'),
      nq('application', 'At a transformation efficiency of 10⁻⁶ with 2 × 10⁸ competent cells, how many transformants?', 200, 1, r`$2\times10^{8}\times10^{-6}=200$.`, 'Transformation'),
      nq('application', 'A resistance plasmid is in 1 % of a population and triples its carriage each hour. What percentage carries it after 4 hours?', 81, 0.5, r`$1\times3^{4}=81\,\%$.`, 'Plasmid'),
      mc('concept', 'Why does horizontal transfer matter more for bacteria than for animals?', [
        ['It moves whole functional genes between species, which vertical inheritance never does', 'Correct.'],
        ['Bacteria mutate faster', 'A separate mechanism.'],
        ['Bacteria have larger genomes', 'They have smaller ones.'],
        ['Animals have no plasmids', 'True, but the point is the crossing of species boundaries.'],
      ], 'It is inheritance across a boundary, not within a lineage.', 'Horizontal gene transfer'),
      mc('transfer', 'Two genes are co-transduced in 80 % of transduction events. What does that indicate?', [
        ['They lie close together, well within the DNA a phage head holds', 'Correct.'],
        ['They are on different replicons', 'Then they would almost never travel together.'],
        ['They are identical', 'Co-transduction says nothing about sequence.'],
        ['They are both essential', 'Essentiality is unrelated.'],
      ], 'Co-transduction frequency is a map distance.', 'Transduction'),
      mc('interpretation', 'Plasmid-borne resistance spreads faster through a population than a chromosomal resistance mutation. Why?', [
        ['The plasmid copies itself into neighbours without waiting for cell division', 'Correct.'],
        ['Plasmid genes work better', 'The mechanism of resistance may be identical.'],
        ['Chromosomal mutations are always lethal', 'They are not.'],
        ['Plasmids mutate faster', 'Not the reason for the spread.'],
      ], 'Horizontal spread is not limited by the generation time.', 'Conjugation'),
    ],
  },
];
