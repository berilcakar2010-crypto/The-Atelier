import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * General Biology Units 1–4: the study of life, chemistry and molecules,
 * cells, and energy and metabolism.
 * Constants: R = 8.314 J/(mol K) = 0.008314 L MPa/(mol K),
 * N_A = 6.022 × 10²³ /mol, h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10⁸ m/s,
 * 1 eV = 1.602 × 10⁻¹⁹ J, F = 96 485 C/mol.
 */
export const gbioA: NoteSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'gbio-u1-1-1',
    title: 'Scientific Inquiry and Experimental Design',
    core: r`**Asking testable questions.** Science starts from an observation and a question. A **hypothesis** is a proposed explanation that makes a prediction that could turn out wrong. Experiments test predictions; a hypothesis that survives many tests may become part of a **theory**, a broad, well-supported explanation such as cell theory or evolution.

**Controlled experiments.** To test whether a factor matters, change only that factor (the **independent variable**) and measure the outcome (the **dependent variable**). A **control group** receives everything except the treatment, so any difference can be blamed on the treatment. Other conditions are held constant (**controlled variables**). If fertilised plants grow to a mean of 15.0 cm and controls to 12.0 cm, the treatment group grew 25 % more.

**Replication and variation.** Living things vary, so one plant proves little. Replicates let us estimate the spread. For data 4, 6, 5, 7 and 8 the mean is 6 and the sample standard deviation is
$$s=\sqrt{\frac{\sum(x-\bar x)^2}{n-1}}\approx1.58.$$
The **standard error** $s/\sqrt n\approx0.71$ measures how precisely the mean is known; it shrinks as $\sqrt n$ grows, so quadrupling the sample halves it.

**Testing a ratio: chi-square.** When a hypothesis predicts counts, compare observed $O$ with expected $E$:
$$\chi^2=\sum\frac{(O-E)^2}{E}.$$
For 90 and 110 when 100 and 100 are expected, $\chi^2=2.0$. With one degree of freedom (two categories), values above 3.84 would be surprising at the 5 % level if the hypothesis were true, so 2.0 gives no reason to reject it.

**Science as a process.** Results are shared, criticised and repeated. Peer review, replication by other laboratories and openness about data are what make scientific knowledge reliable.`,
    terms: [
      ['Hypothesis', 'A testable proposed explanation that makes a prediction which could fail.'],
      ['Control group', 'The group treated identically except for the factor being tested.'],
      ['Independent variable', 'The factor the experimenter changes.'],
      ['Standard error', 'The standard deviation divided by √n: the precision of a sample mean.'],
      ['Chi-square', 'Σ(O − E)²/E, a measure of how far observed counts are from expected ones.'],
    ],
    math: [
      [r`s=\sqrt{\frac{\sum(x-\bar x)^2}{n-1}},\qquad \mathrm{SE}=\frac{s}{\sqrt n}`, 'Sample standard deviation and standard error.'],
      [r`\chi^2=\sum\frac{(O-E)^2}{E}`, 'Chi-square statistic.'],
    ],
    example: {
      title: 'A 3 : 1 prediction',
      q: 'A cross predicts dominant and recessive phenotypes in a 3 : 1 ratio. Of 400 offspring, 290 are dominant and 110 recessive. Compute χ².',
      a: r`Expected 300 and 100. $\chi^2=10^2/300+10^2/100\approx1.33$, below 3.84, so the 3 : 1 hypothesis is not rejected.`,
    },
    pitfall: ['“A result that fits the hypothesis proves it.”', 'Data can support a hypothesis or reject it, but never prove it: another explanation might predict the same result.'],
    extension: ['Why n − 1?', 'The deviations from the sample mean always sum to zero, so only n − 1 of them are free. Dividing by n − 1 makes s² an unbiased estimate of the population variance.'],
    checks: [
      { p: 'Treated plants grow to a mean of 15.0 cm and controls to 12.0 cm. By what percentage did the treatment raise growth?', hint: '(15 − 12)/12.', num: 25, tol: 0.1, why: '3/12 = 25 %.' },
      { p: 'You count 90 and 110 when 100 and 100 are expected. What is χ²? One decimal.', hint: 'Σ(O − E)²/E.', num: 2, tol: 0.01, why: '100/100 + 100/100 = 2.0.' },
    ],
    qs: [
      nq('application', 'What is the sample standard deviation of 4, 6, 5, 7 and 8? Two decimals.', 1.58, 0.01, r`Squared deviations sum to 10; $\sqrt{10/4}\approx1.58$.`, 'Standard error'),
      nq('application', 'What is the standard error of the mean for those five values? Two decimals.', 0.71, 0.01, r`$1.581/\sqrt5\approx0.71$.`, 'Standard error'),
      nq('application', 'Of 400 offspring, 290 show the dominant and 110 the recessive phenotype. What is χ² against 3 : 1? Two decimals.', 1.33, 0.01, r`$100/300+100/100\approx1.33$.`, 'Chi-square'),
      mc('concept', 'Why does an experiment need a control group?', [
        ['So any difference can be attributed to the treatment', 'Correct.'],
        ['So that there are more data points', 'Replicates do that.'],
        ['To prove the hypothesis is true', 'Experiments cannot prove hypotheses.'],
        ['To change several variables at once', 'Only one factor should change.'],
      ], 'The control shares everything but the treatment.', 'Control group'),
      mc('transfer', 'A student tests a fertiliser on one treated and one untreated plant. What is the main weakness?', [
        ['No replication: one plant per group cannot separate the treatment from natural variation', 'Correct.'],
        ['There is no independent variable', 'Fertiliser is the independent variable.'],
        ['There is no control', 'The untreated plant is the control.'],
        ['The dependent variable cannot be measured', 'Growth can be measured.'],
      ], 'Replicates estimate the spread between individuals.', 'Control group'),
      mc('interpretation', 'A χ² value of 2.0 with one degree of freedom (critical value 3.84) means…', [
        ['The data are consistent with the expected ratio', 'Correct.'],
        ['The expected ratio is proven', 'Nothing is proven.'],
        ['The data reject the expected ratio', 'Only values above 3.84 would.'],
        ['The experiment must be repeated', 'Not necessarily.'],
      ], 'Small χ² means observed and expected counts are close.', 'Chi-square'),
    ],
  },
  {
    id: 'gbio-u1-1-2',
    title: 'Levels of Organisation and Scale',
    core: r`**Levels of organisation.** Life is organised in a hierarchy: atoms, molecules, organelles, cells, tissues, organs, organ systems, organisms, populations, communities, ecosystems and the biosphere. Each level has **emergent properties** that its parts lack: a single neuron does not think, and a single tree is not a forest.

**Themes of biology.** All living things are made of cells, use DNA as genetic material, take in energy, respond to their surroundings, keep internal conditions steady (homeostasis), grow, reproduce and evolve.

**Sizes.** Atoms are about 0.1 nm across, proteins a few nm, bacteria 1–5 μm, typical animal cells 10–30 μm. Units step by thousands: 1 mm = 1000 μm, 1 μm = 1000 nm. About 500 bacteria 2 μm long would fit across a millimetre.

**Magnification.** Magnification is image size divided by real size. A cell 15 μm across that appears 30 mm wide in a drawing is magnified $30\times10^{-3}/15\times10^{-6}=2000$ times.

**Surface area and volume.** As an object grows, its volume rises as the cube of its size and its surface only as the square:
$$\frac{A}{V}=\frac{6}{s}\ \text{(cube of side }s),\qquad \frac AV=\frac3r\ \text{(sphere of radius }r).$$
A 2 μm cube has 3 μm⁻¹, a 12 μm cube only 0.5 μm⁻¹. Exchange with the surroundings happens through the surface, but demand scales with the volume, so cells stay small, and larger organisms fold surfaces (gills, villi, leaves) or divide into many cells.

**Counting cells.** A sphere 10 μm across has volume $\pi d^3/6\approx524$ μm³. A 70 kg body built of cells averaging 2 ng would contain about $3.5\times10^{13}$ of them.`,
    terms: [
      ['Emergent property', 'A property of a level of organisation that its parts do not have on their own.'],
      ['Magnification', 'Image size divided by real size.'],
      ['Surface-area-to-volume ratio', 'Surface area divided by volume; it falls as size grows.'],
      ['Tissue', 'A group of similar cells working together.'],
      ['Biosphere', 'All of Earth’s ecosystems together.'],
    ],
    math: [
      [r`M=\frac{\text{image size}}{\text{real size}}`, 'Magnification.'],
      [r`\frac AV=\frac6s\ \text{(cube)},\qquad \frac AV=\frac3r\ \text{(sphere)}`, 'Surface-to-volume ratios.'],
    ],
    example: {
      title: 'Why cells are small',
      q: 'Compare the surface-to-volume ratios of cubes with sides 2 μm and 20 μm.',
      a: r`$6/2=3$ μm⁻¹ and $6/20=0.3$ μm⁻¹: the larger cube has ten times less surface per unit volume.`,
    },
    pitfall: ['“Large organisms have larger cells.”', 'Cell size is similar across small and large animals; large organisms have more cells, not bigger ones.'],
    extension: ['Emergence and reduction', 'Knowing every part does not by itself predict behaviour at higher levels. Biology studies each level with its own methods while linking them through mechanisms.'],
    checks: [
      { p: 'A 15 μm cell appears 30 mm wide in a drawing. What is the magnification?', hint: 'Convert both to the same unit.', num: 2000, tol: 1, why: '30 000 μm/15 μm = 2000.' },
      { p: 'What is the surface-to-volume ratio of a cube 2 μm on a side, in μm⁻¹?', hint: '6/s.', num: 3, tol: 0.001, why: '24 μm²/8 μm³ = 3 μm⁻¹.' },
    ],
    qs: [
      nq('application', 'How many 2 μm bacteria, end to end, span 1 mm?', 500, 0.5, r`$1000/2=500$.`, 'Magnification'),
      nq('application', 'What is the volume of a spherical cell 10 μm in diameter, in μm³? Nearest whole number.', 524, 1, r`$\pi\times10^3/6\approx524$.`, 'Surface-area-to-volume ratio'),
      nq('application', 'A 70 kg body is made of cells with mean mass 2 ng. How many cells is that, in units of 10¹³? One decimal.', 3.5, 0.05, r`$70/(2\times10^{-12})=3.5\times10^{13}$.`, 'Tissue'),
      mc('concept', 'Why are most cells microscopic?', [
        ['Volume grows faster than surface, so large cells cannot exchange materials fast enough', 'Correct.'],
        ['DNA cannot be copied in large cells', 'Not the limit.'],
        ['Large cells would be too heavy', 'Weight is not the constraint.'],
        ['Membranes cannot be made larger', 'Membranes can be extended.'],
      ], 'A/V falls as size grows.', 'Surface-area-to-volume ratio'),
      mc('transfer', 'Which structure works by increasing surface area relative to volume?', [
        ['The folded villi of the small intestine', 'Correct.'],
        ['The thick shell of a tortoise', 'That protects.'],
        ['A long bone', 'That supports.'],
        ['A fat store', 'That stores energy.'],
      ], 'Folds add surface without much volume.', 'Surface-area-to-volume ratio'),
      mc('interpretation', 'A heart cell beats in a dish but a heart pumps blood. What does this illustrate?', [
        ['Emergent properties at higher levels of organisation', 'Correct.'],
        ['That cells are not alive', 'They are.'],
        ['That organs are made of one cell type', 'Hearts contain several tissues.'],
        ['That homeostasis fails in dishes', 'Not the point.'],
      ], 'Pumping needs the organised tissue, not a lone cell.', 'Emergent property'),
    ],
  },
  /* ---------------- Unit 2 ---------------- */
  {
    id: 'gbio-u2-2-1',
    title: 'Atoms, Water and Carbon',
    core: r`**Atoms and isotopes.** An element’s atoms share a number of protons; **isotopes** differ in neutrons. Some isotopes are radioactive and decay with a fixed **half-life**. Carbon-14 has a half-life of 5730 years, so after $t$ years a fraction $(1/2)^{t/5730}$ remains: 12.5 % after three half-lives (17 190 years). Measuring the fraction left dates once-living material:
$$t=5730\,\frac{\ln(1/f)}{\ln2}.$$
Wood with 30 % of its original ¹⁴C is about 9950 years old.

**Bonds.** Covalent bonds share electrons; ionic bonds join oppositely charged ions; **hydrogen bonds** are weak attractions between a partly positive hydrogen and an electronegative atom such as oxygen.

**Water.** Water is polar, so its molecules hydrogen-bond to each other. This gives it a high **specific heat** (4.184 J per gram per °C: warming 1 kg by 10 °C takes 41.8 kJ), high heat of vaporisation, cohesion, and the ability to dissolve ions and polar molecules (**hydrophilic**) but not oils (**hydrophobic**). Ice is less dense than liquid water, so lakes freeze from the top. A gram of water holds $6.022\times10^{23}/18.0\approx3.3\times10^{22}$ molecules.

**pH.** Water splits slightly into H⁺ and OH⁻. Acidity is measured on a logarithmic scale:
$$\mathrm{pH}=-\log_{10}[\mathrm H^+].$$
A solution with $[\mathrm H^+]=3.2\times10^{-5}$ M has pH 4.49; each pH unit is a tenfold change. **Buffers** such as bicarbonate in blood soak up excess H⁺ or OH⁻ and keep pH steady.

**Carbon.** Carbon forms four covalent bonds, so it builds chains, rings and branches: the skeletons of all biological molecules. Functional groups (hydroxyl, carboxyl, amino, phosphate) give them their chemistry.`,
    terms: [
      ['Isotope', 'Atoms of the same element with different numbers of neutrons.'],
      ['Half-life', 'The time for half of a radioactive isotope to decay.'],
      ['Hydrogen bond', 'A weak attraction between a partly positive hydrogen and an electronegative atom.'],
      ['pH', 'Minus the base-10 logarithm of the hydrogen-ion concentration.'],
      ['Specific heat', 'The energy needed to warm one gram of a substance by one degree.'],
    ],
    math: [
      [r`f=\left(\tfrac12\right)^{t/t_{1/2}},\qquad t=t_{1/2}\frac{\ln(1/f)}{\ln2}`, 'Radioactive decay and dating.'],
      [r`\mathrm{pH}=-\log_{10}[\mathrm H^+]`, 'pH.'],
      [r`Q=mc\,\Delta T`, 'Heat to warm a mass m.'],
    ],
    example: {
      title: 'Dating a bone',
      q: 'A bone keeps 30 % of its original carbon-14. How old is it?',
      a: r`$t=5730\ln(1/0.3)/\ln2\approx9950$ years.`,
    },
    pitfall: ['“pH 4 is twice as acid as pH 8.”', 'The scale is logarithmic: pH 4 has 10 000 times the H⁺ concentration of pH 8.'],
    extension: ['Why ice floats', 'In ice every molecule forms four hydrogen bonds in an open lattice, which takes more room than the constantly breaking bonds of liquid water. Floating ice insulates the water beneath, so aquatic life survives winter.'],
    checks: [
      { p: 'What percentage of carbon-14 remains after 17 190 years (half-life 5730 years)? One decimal.', hint: 'Three half-lives.', num: 12.5, tol: 0.05, why: '(1/2)³ = 12.5 %.' },
      { p: 'What is the pH of a solution with [H⁺] = 3.2 × 10⁻⁵ M? Two decimals.', hint: '−log₁₀.', num: 4.49, tol: 0.01, why: '−log₁₀(3.2 × 10⁻⁵) ≈ 4.49.' },
    ],
    qs: [
      nq('application', 'How old is material with 30 % of its carbon-14 left, in years? Nearest 10.', 9950, 10, r`$5730\ln(1/0.3)/\ln2\approx9953$.`, 'Half-life'),
      nq('application', 'How much energy warms 1 kg of water by 10 °C, in kJ? Two decimals.', 41.84, 0.01, r`$1000\times4.184\times10=41\,840$ J.`, 'Specific heat'),
      nq('application', 'How many water molecules are in 1 g of water (18.015 g/mol), in units of 10²²? Two decimals.', 3.34, 0.01, r`$6.022\times10^{23}/18.015\approx3.34\times10^{22}$.`, 'Hydrogen bond'),
      mc('concept', 'Why does water have a high specific heat?', [
        ['Energy goes into breaking hydrogen bonds before molecules speed up', 'Correct.'],
        ['Water molecules are very heavy', 'They are light.'],
        ['Water is non-polar', 'It is polar.'],
        ['Covalent bonds in water break when heated', 'They do not.'],
      ], 'Hydrogen bonds absorb heat.', 'Specific heat'),
      mc('transfer', 'Coastal climates vary less in temperature than inland ones. Why?', [
        ['The sea’s high specific heat buffers temperature changes', 'Correct.'],
        ['Salt water is more acidic', 'Irrelevant.'],
        ['Ice forms on the coast', 'Not the reason.'],
        ['Coasts receive less sunlight', 'Not in general.'],
      ], 'Large water bodies store and release heat slowly.', 'Specific heat'),
      mc('interpretation', 'Solution A has pH 3 and B has pH 6. How do their H⁺ concentrations compare?', [
        ['A has 1000 times more H⁺', 'Correct.'],
        ['A has twice as much H⁺', 'The scale is logarithmic.'],
        ['B has 1000 times more H⁺', 'Higher pH means less H⁺.'],
        ['They are equal', 'They differ by three units.'],
      ], '10³ = 1000.', 'pH'),
    ],
  },
  {
    id: 'gbio-u2-2-2',
    title: 'Biological Macromolecules',
    core: r`**Polymers from monomers.** Carbohydrates, proteins and nucleic acids are **polymers** built from small **monomers** by **dehydration synthesis**: each new bond releases one water molecule. A chain of $n$ monomers releases $n-1$ waters; **hydrolysis** adds water to break the bonds again.

**Carbohydrates.** Monosaccharides such as glucose (C₆H₁₂O₆, 180.16 g/mol) link by **glycosidic bonds** into disaccharides and polysaccharides: starch and glycogen store energy, cellulose builds plant walls. A chain of 1000 glucose units weighs $1000\times180.16-999\times18.02\approx162$ kDa.

**Lipids.** Fats (triglycerides) join three fatty acids to glycerol by **ester bonds**. Saturated fatty acids have no double bonds and pack tightly; unsaturated ones have kinks. Phospholipids, with a polar head and two non-polar tails, form membranes; steroids such as cholesterol have four fused rings.

**Proteins.** Twenty amino acids join by **peptide bonds**. An average residue weighs about 110 Da, so a 300-residue protein is about 33 kDa. Structure has four levels: the sequence (primary), α-helices and β-sheets held by backbone hydrogen bonds (secondary), the overall fold (tertiary), and several chains together (quaternary). Shape determines function, and heat or extreme pH can **denature** a protein. With 20 choices at each position there are $20^3=8000$ possible tripeptides.

**Nucleic acids.** Nucleotides (sugar, phosphate, base) join by **phosphodiester bonds**. DNA is a double helix whose bases pair A–T and G–C, so in double-stranded DNA %A = %T and %G = %C (**Chargaff’s rules**): 30 % A means 20 % G. RNA is single-stranded and uses U instead of T.`,
    terms: [
      ['Dehydration synthesis', 'Joining monomers with the release of a water molecule per bond.'],
      ['Macromolecule', 'A large biological molecule, usually a polymer: carbohydrate, protein or nucleic acid (and lipids).'],
      ['Peptide bond', 'The bond joining amino acids in a protein.'],
      ['Chargaff’s rules', 'In double-stranded DNA, %A = %T and %G = %C.'],
      ['Denaturation', 'Loss of a protein’s shape, and so its function.'],
    ],
    math: [
      [r`M_{\text{polymer}}=nM_{\text{monomer}}-(n-1)M_{\mathrm{H_2O}}`, 'Mass of a polymer of n monomers.'],
      [r`\%A=\%T,\quad\%G=\%C,\quad\%A+\%G=50\%`, 'Chargaff’s rules.'],
    ],
    example: {
      title: 'Base composition',
      q: 'Double-stranded DNA is 30 % adenine. What are the other three percentages?',
      a: r`T = 30 %, and G = C = (100 − 60)/2 = 20 %.`,
    },
    pitfall: ['“Fats are not real macromolecules because they are bad.”', 'Lipids store energy, insulate and build every membrane. They are not polymers, but they are large and essential biological molecules.'],
    extension: ['Why proteins fold', 'Non-polar side chains hide from water in the core, while polar ones face outwards. The folded state is the lowest free energy, which is why the sequence alone determines the shape (Anfinsen’s experiment).'],
    checks: [
      { p: 'How many water molecules are released when 150 amino acids join into one polypeptide?', hint: 'One per bond.', num: 149, tol: 0, why: '150 − 1 = 149.' },
      { p: 'Double-stranded DNA is 30 % adenine. What percentage is guanine?', hint: 'A + G = 50 %.', num: 20, tol: 0, why: '50 − 30 = 20 %.' },
    ],
    qs: [
      nq('application', 'Estimate the mass of a 300-residue protein at 110 Da per residue, in kDa.', 33, 0.1, r`$300\times110=33\,000$ Da.`, 'Peptide bond'),
      nq('application', 'What is the mass of a chain of 1000 glucose units (180.16 g/mol, water 18.02 g/mol), in kDa? One decimal.', 162.2, 0.1, r`$180\,160-999\times18.02\approx162\,158$ Da.`, 'Dehydration synthesis'),
      nq('application', 'How many different tripeptides can be made from 20 amino acids?', 8000, 0, r`$20^3=8000$.`, 'Peptide bond'),
      mc('concept', 'What happens to water when monomers join into a polymer?', [
        ['One water molecule is released per bond', 'Correct.'],
        ['One water molecule is used per bond', 'That is hydrolysis.'],
        ['No water is involved', 'Water is released.'],
        ['Water becomes part of the backbone', 'It leaves.'],
      ], 'Dehydration synthesis removes H and OH.', 'Dehydration synthesis'),
      mc('transfer', 'Frying an egg turns the clear white opaque and solid. What has happened to its proteins?', [
        ['They have denatured: heat disrupted their folded shape', 'Correct.'],
        ['Their peptide bonds have broken into amino acids', 'The chains stay intact.'],
        ['They have turned into lipids', 'No.'],
        ['They have absorbed water', 'They have unfolded and clumped.'],
      ], 'Heat breaks the weak bonds that hold the fold.', 'Denaturation'),
      mc('interpretation', 'A sample is 30 % A and 30 % G. What does this suggest?', [
        ['It is not double-stranded DNA (or it is RNA)', 'Correct.'],
        ['It is double-stranded DNA', 'Then A + G would be 50 %.'],
        ['It has no thymine', 'Not necessarily.'],
        ['It is a protein', 'Proteins have no bases.'],
      ], 'Chargaff’s rules hold only for paired strands.', 'Chargaff’s rules'),
    ],
  },
  /* ---------------- Unit 3 ---------------- */
  {
    id: 'gbio-u3-3-1',
    title: 'Cell Size and Structure',
    core: r`**Seeing cells.** Light microscopes are limited by the wavelength of light. The smallest separation they resolve is about
$$d=\frac{\lambda}{2\,\mathrm{NA}},$$
where NA is the numerical aperture of the objective: about 196 nm for green light (550 nm) and an oil-immersion lens (NA 1.4). Organelles smaller than that need electron microscopes, whose electrons have far shorter wavelengths. Higher magnification also narrows the field of view: a 2 mm field at 40× becomes 0.2 mm at 400×.

**Cell theory.** All organisms are made of cells, the cell is the basic unit of life, and cells come from existing cells.

**Prokaryotes.** Bacteria and archaea are small (about 1–5 μm), with no nucleus: their DNA lies in a **nucleoid**. They have a plasma membrane, cytoplasm, ribosomes and usually a cell wall (peptidoglycan in bacteria).

**Eukaryotes.** Eukaryotic cells (10–100 μm) have a nucleus and membrane-bound **organelles**: the endoplasmic reticulum and Golgi apparatus make and ship proteins and lipids, mitochondria release energy from food, chloroplasts (in plants and algae) capture light, lysosomes and vacuoles digest and store, and a **cytoskeleton** of filaments gives shape and moves cargo. A 20 μm eukaryotic cell has 8000 times the volume of a 1 μm bacterium.

**Why compartments help.** Small molecules diffuse across a cell in a time of order $t\approx x^2/(2D)$: about 50 ms over 10 μm for $D=10^{-9}$ m²/s. That is fast over microns but slow over millimetres, so large cells rely on compartments, transport along the cytoskeleton and streaming. Mitochondria and chloroplasts have their own DNA and ribosomes, evidence that they descend from engulfed bacteria (**endosymbiosis**).`,
    terms: [
      ['Resolution', 'The smallest separation at which two points can be distinguished.'],
      ['Organelle', 'A membrane-bound compartment with a specific function in a eukaryotic cell.'],
      ['Nucleoid', 'The region of a prokaryotic cell that holds its DNA, without a membrane.'],
      ['Cytoskeleton', 'The network of protein filaments that shapes and moves a cell.'],
      ['Endosymbiosis', 'The origin of mitochondria and chloroplasts from bacteria living inside other cells.'],
    ],
    math: [
      [r`d=\frac{\lambda}{2\,\mathrm{NA}}`, 'Resolution limit of a light microscope.'],
      [r`t\approx\frac{x^2}{2D}`, 'Time to diffuse a distance x.'],
    ],
    example: {
      title: 'Can you see a ribosome?',
      q: 'A ribosome is about 25 nm across. Can a light microscope with NA 1.4 at 550 nm resolve it?',
      a: r`$d=550/2.8\approx196$ nm, far larger than 25 nm, so no: an electron microscope is needed.`,
    },
    pitfall: ['“More magnification always shows more detail.”', 'Beyond the resolution limit, magnifying more only enlarges the blur (empty magnification).'],
    extension: ['Beating the limit', 'Super-resolution methods switch fluorescent molecules on a few at a time and locate each one precisely, reaching tens of nanometres with visible light.'],
    checks: [
      { p: 'What is the resolution limit for 550 nm light with NA 1.4, in nm? Nearest whole number.', hint: 'λ/(2NA).', num: 196, tol: 1, why: '550/2.8 ≈ 196 nm.' },
      { p: 'What is the surface-to-volume ratio of a spherical cell of radius 5 μm, in μm⁻¹? One decimal.', hint: '3/r.', num: 0.6, tol: 0.001, why: '3/5 = 0.6.' },
    ],
    qs: [
      nq('application', 'A field of view is 2 mm wide at 40×. How wide is it at 400×, in mm? One decimal.', 0.2, 0.001, r`$2\times40/400=0.2$ mm.`, 'Resolution'),
      nq('application', 'How many times larger is the volume of a 20 μm cube than a 1 μm cube?', 8000, 0, r`$20^3=8000$.`, 'Organelle'),
      nq('application', 'How long does a small molecule take to diffuse 10 μm (D = 10⁻⁹ m²/s), in ms?', 50, 0.5, r`$(10^{-5})^2/(2\times10^{-9})=0.05$ s.`, 'Cytoskeleton'),
      mc('concept', 'What feature defines a eukaryotic cell?', [
        ['A membrane-bound nucleus', 'Correct.'],
        ['Ribosomes', 'All cells have them.'],
        ['A cell wall', 'Many eukaryotes lack one.'],
        ['DNA', 'All cells have DNA.'],
      ], 'Eukaryote means “true nucleus”.', 'Organelle'),
      mc('transfer', 'A cell has its own small circular DNA inside two membranes, and divides by splitting. Which organelle fits?', [
        ['A mitochondrion', 'Correct.'],
        ['The Golgi apparatus', 'It has no DNA.'],
        ['A lysosome', 'It has no DNA.'],
        ['A ribosome', 'It has no membrane.'],
      ], 'Bacterium-like features point to endosymbiosis.', 'Endosymbiosis'),
      mc('interpretation', 'An image at 2000× looks blurrier, not more detailed, than one at 1000×. Why?', [
        ['The resolution limit has been passed', 'Correct.'],
        ['The cells moved', 'Not the general reason.'],
        ['The lens is broken', 'Not necessarily.'],
        ['Higher magnification lowers resolution', 'Resolution is set by λ and NA.'],
      ], 'Magnification cannot create detail the optics cannot resolve.', 'Resolution'),
    ],
  },
  {
    id: 'gbio-u3-3-2',
    title: 'Membranes and Transport',
    core: r`**The fluid mosaic.** The plasma membrane is a phospholipid bilayer with proteins floating in it. Small non-polar molecules (O₂, CO₂) cross freely; ions and polar molecules need proteins.

**Passive transport.** **Diffusion** moves substances down their concentration gradient without energy. It is quick over short distances but slow over long ones: $t\approx x^2/(2D)$ gives 500 s to cross 1 mm with $D=10^{-9}$ m²/s. **Facilitated diffusion** uses channels or carriers but still runs downhill.

**Osmosis and water potential.** Water moves across a membrane towards lower **water potential** $\psi$. Solutes lower it by the **solute potential**
$$\psi_s=-iCRT,$$
with $i$ the number of particles per formula unit, $C$ the molar concentration and $R=0.008314$ L MPa/(mol K). A 0.1 M sucrose solution at 295 K has $\psi_s\approx-0.245$ MPa; 0.15 M NaCl ($i=2$) at 298 K has about −0.743 MPa. Cells placed in a **hypotonic** solution gain water, in a **hypertonic** one lose it, and in an **isotonic** one stay the same.

**Active transport.** Pumps use ATP to move substances against their gradients. The sodium–potassium pump moves 3 Na⁺ out and 2 K⁺ in per ATP, so 100 ATP move 500 ions and export a net 100 positive charges. The resulting gradients store energy: the potassium equilibrium potential,
$$E=\frac{RT}{zF}\ln\frac{[\text{out}]}{[\text{in}]},$$
is about −89 mV for 5 mM outside and 140 mM inside at 37 °C. **Secondary active transport** uses one gradient to drive another, as the sodium–glucose symporter does.

**Bulk transport.** Large particles enter by **endocytosis** (phagocytosis, pinocytosis, receptor-mediated uptake) and leave by **exocytosis**, as vesicles fuse with the membrane.`,
    terms: [
      ['Diffusion', 'Net movement of particles from higher to lower concentration.'],
      ['Water potential', 'The potential energy of water per volume; water moves to lower water potential.'],
      ['Active transport', 'Movement against a gradient, powered by ATP or another gradient.'],
      ['Osmosis', 'Diffusion of water across a selectively permeable membrane.'],
      ['Endocytosis', 'Uptake of material by folding the membrane into a vesicle.'],
    ],
    math: [
      [r`\psi_s=-iCRT`, 'Solute potential.'],
      [r`E=\frac{RT}{zF}\ln\frac{[\text{out}]}{[\text{in}]}`, 'Equilibrium (Nernst) potential.'],
      [r`t\approx\frac{x^2}{2D}`, 'Diffusion time.'],
    ],
    example: {
      title: 'Which way does water go?',
      q: 'A cell with ψ = −0.5 MPa sits in 0.1 M sucrose at 295 K. Does it gain or lose water?',
      a: r`The solution has $\psi\approx-0.245$ MPa, higher than the cell’s −0.5 MPa, so water flows into the cell.`,
    },
    pitfall: ['“Osmosis moves solute.”', 'Osmosis is the movement of water; solutes may be unable to cross at all.'],
    extension: ['Why NaCl counts double', 'Water potential depends on the number of dissolved particles. NaCl splits into Na⁺ and Cl⁻, so each mole gives two moles of particles, i = 2.'],
    checks: [
      { p: 'What is ψ_s of 0.1 M sucrose at 295 K, in MPa? Three decimals.', hint: '−iCRT with i = 1.', num: -0.245, tol: 0.001, why: '−0.1 × 0.008314 × 295 ≈ −0.245 MPa.' },
      { p: 'How many ions in total does the sodium–potassium pump move for 100 ATP?', hint: '3 Na⁺ + 2 K⁺ per ATP.', num: 500, tol: 0, why: '5 × 100 = 500.' },
    ],
    qs: [
      nq('application', 'What is ψ_s of 0.15 M NaCl at 298 K, in MPa? Three decimals.', -0.743, 0.001, r`$-2\times0.15\times0.008314\times298\approx-0.743$.`, 'Water potential'),
      nq('application', 'How long does a molecule take to diffuse 1 mm (D = 10⁻⁹ m²/s), in s?', 500, 1, r`$(10^{-3})^2/(2\times10^{-9})=500$ s.`, 'Diffusion'),
      nq('application', 'What is the K⁺ equilibrium potential for 5 mM outside and 140 mM inside at 37 °C, in mV? One decimal.', -89.1, 0.1, r`$(RT/F)\ln(5/140)\approx-89.1$ mV at 310.15 K.`, 'Active transport'),
      mc('concept', 'What distinguishes active from passive transport?', [
        ['Active transport moves substances against their gradient using energy', 'Correct.'],
        ['Active transport always uses channels', 'Pumps are carriers.'],
        ['Passive transport needs ATP', 'It does not.'],
        ['Only active transport uses proteins', 'Facilitated diffusion does too.'],
      ], 'Uphill needs energy.', 'Active transport'),
      mc('transfer', 'Lettuce leaves left in salty dressing go limp. Why?', [
        ['The dressing is hypertonic, so water leaves the cells by osmosis', 'Correct.'],
        ['Salt enters and bursts the cells', 'Water leaves.'],
        ['The cell walls dissolve', 'No.'],
        ['The leaves gain water', 'They lose it.'],
      ], 'Lower water potential outside draws water out.', 'Osmosis'),
      mc('interpretation', 'Blocking a cell’s ATP production slowly erases its Na⁺ and K⁺ gradients. What does this show?', [
        ['The gradients are maintained by ATP-driven pumps', 'Correct.'],
        ['The membrane is impermeable to ions', 'Leaks erase the gradients.'],
        ['Diffusion requires ATP', 'It does not.'],
        ['Na⁺ and K⁺ are made from ATP', 'No.'],
      ], 'Without pumping, leaks run the gradients down.', 'Active transport'),
    ],
  },
  /* ---------------- Unit 4 ---------------- */
  {
    id: 'gbio-u4-4-1',
    title: 'Energy, ATP and Enzymes',
    core: r`**Energy and the laws of thermodynamics.** Energy is conserved (first law), and every real process increases the total entropy (second law). Living things stay ordered by taking in energy and releasing heat and disorder to their surroundings.

**Free energy.** Whether a reaction can run on its own is set by the change in Gibbs free energy, $\Delta G$. **Exergonic** reactions ($\Delta G<0$) release energy; **endergonic** ones ($\Delta G>0$) need it. $\Delta G$ depends on concentrations:
$$\Delta G=\Delta G^{\circ\prime}+RT\ln Q.$$
ATP hydrolysis has $\Delta G^{\circ\prime}=-30.5$ kJ/mol; in a cell with 5 mM ATP, 0.5 mM ADP and 5 mM phosphate at 310 K, $\Delta G\approx-50$ kJ/mol. At equilibrium $\Delta G=0$, so $K=e^{-\Delta G^{\circ\prime}/RT}\approx1.4\times10^5$.

**ATP coupling.** Cells drive endergonic reactions by coupling them to ATP hydrolysis, often through a phosphorylated intermediate. ATP is regenerated by respiration and photosynthesis.

**Enzymes.** Enzymes are catalysts, usually proteins, that lower the **activation energy** without changing $\Delta G$. Substrate binds the **active site** (induced fit). The rate rises with substrate and saturates:
$$v=\frac{V_{\max}[S]}{K_m+[S]}.$$
At $[S]=K_m$ the rate is half the maximum; at $3K_m$ it is three quarters; reaching 90 % needs $9K_m$. Temperature speeds reactions (by a factor $Q_{10}$ per 10 °C, often about 2) until the enzyme denatures; each enzyme has an optimum pH.

**Regulation.** **Competitive inhibitors** compete for the active site (raising the apparent $K_m$); **non-competitive** ones bind elsewhere (lowering $V_{\max}$). **Allosteric** regulation and **feedback inhibition**, in which a pathway’s end product inhibits an early enzyme, keep metabolism balanced.`,
    terms: [
      ['Free energy', 'The energy available to do work; its change ΔG sets the direction of a reaction.'],
      ['ATP', 'Adenosine triphosphate, the cell’s energy currency.'],
      ['Enzyme', 'A biological catalyst that lowers activation energy.'],
      ['Michaelis constant', 'The substrate concentration at which an enzyme runs at half its maximum rate.'],
      ['Feedback inhibition', 'Inhibition of an early enzyme by a pathway’s end product.'],
    ],
    math: [
      [r`\Delta G=\Delta G^{\circ\prime}+RT\ln Q`, 'Free energy at given concentrations.'],
      [r`v=\frac{V_{\max}[S]}{K_m+[S]}`, 'Michaelis–Menten rate.'],
      [r`\frac{v_2}{v_1}=Q_{10}^{(T_2-T_1)/10}`, 'Temperature coefficient.'],
    ],
    example: {
      title: 'Half speed',
      q: 'An enzyme has K_m = 0.5 mM and V_max = 100 μmol/min. What is its rate at 2 mM substrate?',
      a: r`$v=100\times2/(0.5+2)=80$ μmol/min.`,
    },
    pitfall: ['“Enzymes make reactions more favourable.”', 'Enzymes change the rate, not ΔG or the equilibrium; they speed up the forward and reverse reactions alike.'],
    extension: ['Why ATP?', 'ATP’s phosphates repel each other and its products are stabilised by resonance and solvation, so hydrolysis releases a convenient, moderate amount of energy: enough to drive many reactions, not so much that it is wasted.'],
    checks: [
      { p: 'ΔG°′ = −30.5 kJ/mol for ATP hydrolysis. With [ATP] = 5 mM, [ADP] = 0.5 mM and [Pᵢ] = 5 mM at 310 K, what is ΔG, in kJ/mol? One decimal.', hint: 'Q = [ADP][Pᵢ]/[ATP] in molar.', num: -50.1, tol: 0.1, why: 'Q = 5 × 10⁻⁴; RT ln Q ≈ −19.6 kJ/mol.' },
      { p: 'An enzyme with V_max = 80 runs at [S] = 3K_m. What is its rate?', hint: 'V_max × 3/(1 + 3).', num: 60, tol: 0.01, why: '80 × 3/4 = 60.' },
    ],
    qs: [
      nq('application', 'K_m = 0.5 mM, V_max = 100. What is the rate at 2 mM substrate?', 80, 0.01, r`$100\times2/2.5=80$.`, 'Michaelis constant'),
      nq('application', 'A rate of 5 at 20 °C has Q₁₀ = 2. What is the rate at 35 °C? Two decimals.', 14.14, 0.01, r`$5\times2^{1.5}\approx14.14$.`, 'Enzyme'),
      nq('application', 'What equilibrium constant matches ΔG°′ = −30.5 kJ/mol at 310 K, in units of 10⁵? Two decimals.', 1.38, 0.01, r`$e^{30\,500/(8.314\times310)}\approx1.38\times10^5$.`, 'Free energy'),
      mc('concept', 'How does an enzyme speed up a reaction?', [
        ['By lowering the activation energy', 'Correct.'],
        ['By making ΔG more negative', 'ΔG is unchanged.'],
        ['By supplying ATP', 'Not generally.'],
        ['By raising the temperature', 'No.'],
      ], 'Catalysts lower the barrier, not the overall energy change.', 'Enzyme'),
      mc('transfer', 'Adding much more substrate overcomes an inhibitor. Which kind is it?', [
        ['Competitive', 'Correct.'],
        ['Non-competitive', 'Extra substrate cannot overcome it.'],
        ['Irreversible', 'Extra substrate would not help.'],
        ['An allosteric activator', 'That speeds the enzyme.'],
      ], 'Substrate outcompetes an inhibitor for the active site.', 'Enzyme'),
      mc('interpretation', 'A pathway’s end product binds its first enzyme and slows it. What is the effect?', [
        ['The product is made only as fast as it is used', 'Correct.'],
        ['The pathway runs faster and faster', 'It slows.'],
        ['The enzyme is destroyed', 'It is inhibited reversibly.'],
        ['ATP is consumed', 'Not the point.'],
      ], 'Feedback inhibition balances supply with demand.', 'Feedback inhibition'),
    ],
  },
  {
    id: 'gbio-u4-4-2',
    title: 'Cellular Respiration and Photosynthesis',
    core: r`**Cellular respiration.** Glucose is oxidised in stages:
1. **Glycolysis** in the cytosol splits glucose into two pyruvate, netting 2 ATP and 2 NADH.
2. **Pyruvate oxidation** in the mitochondrion makes acetyl-CoA and CO₂.
3. The **citric acid cycle** completes the oxidation to CO₂, loading NADH and FADH₂.
4. **Oxidative phosphorylation**: electrons flow down the electron transport chain to O₂, pumping protons; ATP synthase uses the proton gradient to make ATP.

About 30 ATP are made per glucose. Glucose releases 2870 kJ/mol when fully oxidised, and each ATP stores about 30.5 kJ/mol, so the efficiency is about $30\times30.5/2870\approx32\%$; the rest becomes heat.

**Without oxygen.** **Fermentation** regenerates NAD⁺ so glycolysis can continue, making lactate or ethanol and CO₂. It yields only 2 ATP per glucose, a fifteenth of aerobic respiration.

**Photosynthesis.** In chloroplasts, the **light-dependent reactions** use light absorbed by chlorophyll in two photosystems to split water (releasing O₂), pump protons and make ATP and NADPH. The **Calvin cycle** uses them to fix CO₂ into sugar, with the enzyme rubisco.

**Light energy.** A photon of wavelength λ carries $E=hc/\lambda$: 1.82 eV at 680 nm, or about 176 kJ per mole of photons. About 8 photons are needed per O₂ released, and each O₂ corresponds to a sixth of a glucose (478 kJ), so at best about 34 % of the absorbed red light is stored as sugar.`,
    terms: [
      ['Cellular respiration', 'The oxidation of food molecules to make ATP.'],
      ['Glycolysis', 'The splitting of glucose into two pyruvate in the cytosol.'],
      ['ATP synthase', 'The enzyme that uses a proton gradient to make ATP.'],
      ['Photosynthesis', 'The use of light energy to make sugar from CO₂ and water.'],
      ['Fermentation', 'Regeneration of NAD⁺ without oxygen, yielding 2 ATP per glucose.'],
    ],
    math: [
      [r`\text{efficiency}=\frac{n_{\rm ATP}\times30.5\ \text{kJ/mol}}{2870\ \text{kJ/mol}}`, 'Respiration efficiency.'],
      [r`E=\frac{hc}{\lambda}`, 'Photon energy.'],
    ],
    example: {
      title: 'Respiration versus fermentation',
      q: 'How many times more ATP does aerobic respiration (30) give per glucose than fermentation (2)?',
      a: r`$30/2=15$ times.`,
    },
    pitfall: ['“Plants photosynthesise instead of respiring.”', 'Plants do both: their mitochondria respire day and night, while photosynthesis runs only in light.'],
    extension: ['Why about 30 ATP, not 38?', 'Older counts assumed whole numbers of ATP per NADH. Measured proton stoichiometries give about 2.5 ATP per NADH and 1.5 per FADH₂, and transporting molecules into mitochondria costs some energy too.'],
    checks: [
      { p: 'If 30 ATP (30.5 kJ/mol each) are made from glucose (2870 kJ/mol), what is the efficiency, in %? One decimal.', hint: '30 × 30.5/2870.', num: 31.9, tol: 0.1, why: '915/2870 ≈ 31.9 %.' },
      { p: 'What is the energy of a 680 nm photon, in eV? Two decimals.', hint: 'hc/λ.', num: 1.82, tol: 0.01, why: '≈ 1.82 eV.' },
    ],
    qs: [
      nq('application', 'How many times more ATP per glucose does aerobic respiration (30) give than fermentation (2)?', 15, 0, r`$30/2=15$.`, 'Fermentation'),
      nq('application', 'What is the energy of one mole of 680 nm photons, in kJ? One decimal.', 175.9, 0.1, r`$hcN_A/\lambda\approx175.9$ kJ.`, 'Photosynthesis'),
      nq('application', 'If 8 such photons are used per O₂, and each O₂ stores 2870/6 kJ/mol, what fraction of the light energy is stored, in %? One decimal.', 34, 0.1, r`$478.3/(8\times175.9)\approx34.0\%$.`, 'Photosynthesis'),
      mc('concept', 'What directly powers ATP synthase?', [
        ['A proton gradient across the inner mitochondrial membrane', 'Correct.'],
        ['Glucose binding to it', 'No.'],
        ['Oxygen binding to it', 'O₂ accepts electrons at the end of the chain.'],
        ['NADH binding to it', 'NADH feeds the chain.'],
      ], 'The chain pumps protons; their flow back turns the synthase.', 'ATP synthase'),
      mc('transfer', 'Muscle working hard without enough oxygen keeps making some ATP. How?', [
        ['Glycolysis continues, with fermentation to lactate regenerating NAD⁺', 'Correct.'],
        ['The citric acid cycle runs without oxygen', 'It stalls without the chain.'],
        ['Photosynthesis in muscle', 'Muscles do not photosynthesise.'],
        ['ATP synthase runs in reverse', 'That would use ATP.'],
      ], 'Fermentation keeps glycolysis going.', 'Fermentation'),
      mc('interpretation', 'Isotope experiments show that the O₂ released by plants comes from water, not CO₂. What does this tell us?', [
        ['The light reactions split water', 'Correct.'],
        ['CO₂ is split in the Calvin cycle', 'CO₂ is fixed, not split to O₂.'],
        ['Plants do not use CO₂', 'They fix it.'],
        ['Respiration produces the O₂', 'Respiration uses O₂.'],
      ], 'Water is the electron source of photosystem II.', 'Photosynthesis'),
    ],
  },
];
