import type { Enrichment } from './kit';

/** AP Biology Units 1–4: completing each lesson. */
export const bioEnrichA: Record<string, Enrichment> = {
  'bio-u1-1-1': {
    ex: ['Why coastal cities have mild climates', 'Seawater near a city absorbs a lot of solar energy in summer but warms only a few degrees. Explain this using hydrogen bonding, and predict what happens in winter.', 'Much of the absorbed energy goes into breaking hydrogen bonds rather than speeding up molecules, so the temperature rises slowly (high specific heat). In winter the water cools slowly, and as hydrogen bonds re-form they release that energy, warming the air. The sea buffers the climate in both seasons.'],
    x: ['Why ice floats', 'In liquid water hydrogen bonds constantly break and re-form. As water freezes, each molecule locks into four hydrogen bonds in an open hexagonal lattice that holds molecules further apart than in the liquid, so ice is about 9% less dense. Floating ice insulates the water below, so lakes freeze from the top down and aquatic life survives winter.'],
    steps: [
      ['Which atom in a water molecule carries a partial negative charge?', 'Which atom is more electronegative?', ['Oxygen', 'Hydrogen', 'Neither: water is non-polar'], 'Oxygen pulls the shared electrons towards itself, so it is δ⁻ and each hydrogen is δ⁺.'],
      ['A hydrogen bond in water forms between…', 'Think of opposite partial charges on neighbouring molecules.', ['the δ⁺ H of one molecule and the δ⁻ O of another', 'the H and O inside one molecule', 'two oxygen atoms sharing electrons'], 'Hydrogen bonds are attractions between molecules, not the covalent bonds inside one.'],
      ['Water rises in a narrow glass tube above the level of the dish. Which two properties combine to cause this?', 'One is water sticking to glass, the other water sticking to water.', ['Adhesion and cohesion', 'High specific heat and density', 'Evaporative cooling and polarity of glass'], 'Adhesion pulls water up the glass; cohesion drags the column of water along behind it: capillary action.'],
    ],
    qs: [
      { stem: 'Sweating cools the body mainly because…', skill: 'application', opts: [['evaporating water absorbs a lot of energy to break hydrogen bonds', 'Correct: water’s high heat of vaporisation.'], ['sweat has a low specific heat', 'Water has a high specific heat.'], ['salt in sweat absorbs heat', 'The solutes play no cooling role.'], ['sweat conducts heat away by adhesion', 'Adhesion is not a cooling mechanism.']], sol: 'Molecules that evaporate carry away the energy needed to break their hydrogen bonds, leaving the remaining liquid (and skin) cooler.', concept: 'Heat of vaporisation and evaporative cooling' },
      { stem: 'A hypothetical liquid is non-polar but has the same molecular mass as water. Compared with water, you would expect it to…', skill: 'transfer', opts: [['boil at a lower temperature and show weaker cohesion', 'Correct: no hydrogen bonds to overcome.'], ['have a higher specific heat', 'Without hydrogen bonds, less energy is soaked up.'], ['dissolve salts more readily', 'Ions dissolve in polar solvents.'], ['have identical properties, since mass is the same', 'Polarity, not mass, explains water’s properties.']], sol: 'Water’s unusual properties come from hydrogen bonding between polar molecules. A non-polar liquid of similar mass has only weak dispersion forces: lower boiling point, weaker cohesion, poor solvent for ions.', concept: 'Polarity explains water’s properties' },
    ],
  },
  'bio-u1-1-2': {
    pf: ['Proteins contain phosphorus, so radioactive ³²P labels proteins.', 'Phosphorus is in nucleic acids, ATP and phospholipids, not in the basic structure of proteins. Sulfur (in cysteine and methionine) labels proteins. That is exactly how Hershey and Chase told DNA from protein: ³²P labelled DNA, ³⁵S labelled the protein coat.'],
    x: ['Nutrient cycles connect cells to ecosystems', 'The nitrogen in your proteins was fixed from N₂ by bacteria, taken up by a plant as nitrate or ammonium, and passed up the food chain. Phosphorus comes from weathered rock. Because both are often scarce, they limit growth: adding fertiliser rich in N and P to a lake causes algal blooms (eutrophication).'],
    steps: [
      ['Which element is found in nucleic acids and ATP but not in carbohydrates?', 'Think of the phosphate group.', ['Phosphorus', 'Carbon', 'Oxygen'], 'Phosphate groups (PO₄³⁻) form DNA’s backbone and ATP’s energy-rich tail.'],
      ['A culture is given ³⁵S. Which molecules become labelled?', 'Which amino acids contain sulfur?', ['Proteins (cysteine and methionine)', 'DNA', 'Starch'], 'Only some amino acids contain sulfur, so ³⁵S labels proteins.'],
    ],
    qs: [
      { stem: 'A plant grown in nitrogen-free soil would first show reduced synthesis of…', skill: 'application', opts: [['proteins and nucleic acids', 'Correct: both contain nitrogen.'], ['starch and cellulose', 'These contain only C, H and O.'], ['triglycerides', 'Fats contain no nitrogen.'], ['water', 'Water contains no nitrogen.']], sol: 'Nitrogen is in amino groups of amino acids and in the nitrogenous bases of nucleotides.', concept: 'Nitrogen in proteins and nucleic acids' },
      { stem: 'Hershey and Chase labelled viruses with ³²P or ³⁵S, let them infect bacteria, and found ³²P inside the cells. What does this show?', skill: 'transfer', opts: [['DNA, not protein, entered the bacteria and carries the genes', 'Correct: ³²P labels DNA.'], ['Protein carries the genetic information', '³⁵S (protein) stayed outside.'], ['Both entered equally', 'The labels separated.'], ['Phosphorus is found in viral protein coats', 'Phosphorus marks nucleic acids, not protein.']], sol: 'Because phosphorus is in DNA but not protein, and sulfur is in protein but not DNA, the labels distinguish the two. The DNA label entered the cells.', concept: 'Elemental composition distinguishes macromolecules' },
    ],
  },
  'bio-u1-1-3': {
    pf: ['Hydrolysis and dehydration synthesis use different bonds, so a polymer cannot be rebuilt from its monomers.', 'They are reverse reactions of the same bond. Dehydration synthesis removes a water to form the bond; hydrolysis adds the water back to break it. Digestion hydrolyses your food’s polymers, and your cells rebuild their own polymers from the same monomers by dehydration synthesis.'],
    x: ['Polymers carry information in their order', 'Starch is a repeat of one monomer and carries no information. Proteins and nucleic acids are built from several kinds of monomer, and the order (sequence) carries information: a gene’s base sequence specifies a protein’s amino-acid sequence, which determines its shape.'],
    steps: [
      ['How many water molecules are released when 10 glucose molecules join into a straight chain?', 'Each new bond releases one water; count the bonds.', 9, 'A chain of n monomers has n − 1 bonds, so 9 waters are released.'],
      ['Which reaction breaks a peptide bond during digestion?', 'Water is added across the bond.', ['Hydrolysis', 'Dehydration synthesis', 'Phosphorylation'], 'Hydrolysis adds water to split the bond, releasing amino acids.'],
    ],
    qs: [
      { stem: 'A polypeptide of 150 amino acids is completely hydrolysed. How many water molecules are used?', skill: 'application', num: 149, tol: 0, sol: '150 amino acids are joined by 149 peptide bonds; hydrolysing each uses one water.', concept: 'Counting bonds in polymers' },
      { stem: 'Lactose-intolerant people lack lactase. Undigested lactose reaches the colon, where bacteria ferment it. Which statement is correct?', skill: 'transfer', opts: [['Lactase catalyses hydrolysis of lactose into glucose and galactose', 'Correct.'], ['Lactase joins glucose and galactose by dehydration', 'That would build lactose, not digest it.'], ['Lactose is absorbed whole in the small intestine', 'Disaccharides must be hydrolysed before absorption.'], ['Lactose is a polysaccharide', 'It is a disaccharide.']], sol: 'Digestion is hydrolysis. Without lactase the disaccharide cannot be split into absorbable monosaccharides.', concept: 'Hydrolysis in digestion' },
    ],
  },
  'bio-u1-1-4': {
    ex: ['Reading a food label', 'Butter is solid at room temperature; olive oil is liquid. Explain the difference in terms of fatty-acid structure.', 'Butter is rich in saturated fatty acids: straight chains with no C=C double bonds that pack tightly, so more intermolecular attraction and a higher melting point. Olive oil is mostly unsaturated: cis double bonds put kinks in the chains, which cannot pack closely, so it melts at a lower temperature.'],
    x: ['Same monomer, different polymer', 'Starch (α-1,4 linkages) coils into a helix that enzymes such as amylase can hydrolyse. Cellulose (β-1,4) has every other glucose flipped, forming straight chains that hydrogen-bond side by side into tough fibres. Most animals cannot digest cellulose; cows and termites rely on gut microbes that make cellulase.'],
    steps: [
      ['Which property makes phospholipids form bilayers in water?', 'One end loves water, the other avoids it.', ['They are amphipathic: hydrophilic head, hydrophobic tails', 'They are fully hydrophobic', 'They are polymers of glucose'], 'Heads face the water on both sides; tails hide in the middle.'],
      ['Which polysaccharide do animals use to store glucose?', 'Liver and muscle store it.', ['Glycogen', 'Cellulose', 'Chitin'], 'Glycogen is highly branched and quickly mobilised.'],
    ],
    qs: [
      { stem: 'Which amino acid R group would most likely be found in the interior of a protein that is dissolved in the cytosol?', skill: 'application', opts: [['A non-polar R group such as that of leucine', 'Correct: hydrophobic groups cluster away from water.'], ['A charged R group such as that of lysine', 'Charged groups face the water.'], ['A polar R group such as that of serine', 'Polar groups usually face the water.'], ['Any R group: location is random', 'Folding is driven by R-group chemistry.']], sol: 'In water, proteins fold so non-polar R groups are buried and polar or charged groups are on the surface.', concept: 'R groups determine folding' },
      { stem: 'Arctic fish have membranes rich in unsaturated fatty acids. The best explanation is that this…', skill: 'transfer', opts: [['keeps their membranes fluid at low temperature', 'Correct: kinks prevent tight packing.'], ['makes their membranes more rigid', 'Unsaturated tails increase fluidity.'], ['stores more energy per gram', 'Storage is not the issue here.'], ['makes the membranes impermeable to water', 'Membrane fluidity is the point.']], sol: 'Kinked unsaturated tails cannot pack tightly, so membranes stay fluid instead of gelling in the cold.', concept: 'Fatty-acid saturation and fluidity' },
    ],
  },
  'bio-u1-1-5': {
    ex: ['Sickle-cell haemoglobin', 'In sickle-cell haemoglobin one glutamate (charged, hydrophilic) is replaced by valine (non-polar). Explain how this single change causes red blood cells to deform.', 'The new non-polar valine sits on the protein’s surface and sticks to a hydrophobic patch on a neighbouring haemoglobin. When oxygen is low, the molecules link into long fibres that distort the cell into a sickle shape. One change in primary structure changes the interactions between molecules (quaternary-level behaviour) and so the function.'],
    x: ['Chaperones and misfolding', 'Many proteins fold with help from chaperone proteins. Misfolded proteins can clump into aggregates: prions, and the amyloid plaques of Alzheimer’s disease, are examples where shape, not sequence, causes disease.'],
    steps: [
      ['Which bonds hold secondary structure (α-helix, β-sheet) together?', 'They form between backbone atoms, not R groups.', ['Hydrogen bonds between backbone C=O and N–H', 'Peptide bonds between R groups', 'Disulfide bridges only'], 'Secondary structure is backbone hydrogen bonding; R-group interactions give tertiary structure.'],
      ['Boiling an egg white denatures its proteins. Which level of structure is NOT broken?', 'Which bonds are strong covalent bonds?', ['Primary structure (peptide bonds)', 'Secondary structure', 'Tertiary structure'], 'Heat disrupts weak interactions; the amino-acid sequence remains.'],
    ],
    qs: [
      { stem: 'A mutation replaces a cysteine with alanine. The protein loses its function only at high temperature. The most likely reason is the loss of…', skill: 'application', opts: [['a disulfide bridge that stabilised the tertiary structure', 'Correct: covalent bridges add stability.'], ['a peptide bond in the backbone', 'Substitution keeps the backbone intact.'], ['an α-helix hydrogen bond between R groups', 'Helix hydrogen bonds are backbone bonds.'], ['the protein’s quaternary structure', 'Nothing suggests multiple subunits.']], sol: 'Cysteine R groups form covalent S–S bridges. Without one, the fold is less stable and unfolds more easily when heated.', concept: 'Disulfide bridges stabilise tertiary structure' },
      { stem: 'Two proteins have 30% identical sequences but almost identical 3-D shapes and the same function. What does this suggest?', skill: 'transfer', opts: [['Shape determines function, and different sequences can fold into similar shapes', 'Correct.'], ['Sequence has no effect on shape', 'Sequence determines shape, but more than one sequence can give a similar fold.'], ['They must be the same protein', 'Different sequences mean different proteins.'], ['Function depends only on primary structure', 'Function depends on the 3-D shape.']], sol: 'Function follows from shape. Many substitutions (e.g. one non-polar residue for another) preserve the fold, so related proteins can share shape and function with quite different sequences.', concept: 'Structure determines function' },
    ],
  },
  'bio-u1-1-6': {
    pf: ['The two strands of DNA are identical copies of each other.', 'They are complementary, not identical: where one strand has A the other has T, and where one has G the other has C. They also run in opposite directions (antiparallel). Each strand can therefore serve as a template for rebuilding the other.'],
    x: ['Why RNA came first?', 'RNA’s 2′–OH makes it more reactive and less stable than DNA, but it can both store information and catalyse reactions (ribozymes, such as the rRNA in ribosomes that forms peptide bonds). This dual role supports the RNA-world hypothesis for the origin of life (see 7.12).'],
    steps: [
      ['A DNA sample is 22% thymine. What percentage is guanine?', 'T = A, and the rest is G + C split equally.', 28, 'A = 22%, so A + T = 44%; G + C = 56%, so G = 28%.'],
      ['The template strand reads 5′-ATGC-3′. Write the complementary strand 5′→3′.', 'Pair the bases, then reverse the direction.', ['5′-GCAT-3′', '5′-TACG-3′', '5′-ATGC-3′'], 'The complement is 3′-TACG-5′, which read 5′→3′ is GCAT.'],
    ],
    qs: [
      { stem: 'DNA from a bacterium that lives in hot springs has a high proportion of G–C pairs. The best explanation is that G–C pairs…', skill: 'application', opts: [['have three hydrogen bonds, making the double helix more heat-stable', 'Correct.'], ['are purines, which are heavier', 'Each pair is one purine plus one pyrimidine.'], ['are found only in thermophiles', 'All DNA contains G–C pairs.'], ['have covalent bonds between the strands', 'Strands are held by hydrogen bonds.']], sol: 'More hydrogen bonds per pair means more energy is needed to separate the strands.', concept: 'G–C pairs and DNA stability' },
      { stem: 'A virus’s genome contains A = 30%, U = 20%, G = 25%, C = 25%. What can you conclude?', skill: 'transfer', opts: [['It is single-stranded RNA', 'Correct: U means RNA, and A ≠ U means no base pairing across the whole genome.'], ['It is double-stranded DNA', 'DNA has T, not U.'], ['It is double-stranded RNA', 'Double-stranded RNA would have A = U.'], ['It is single-stranded DNA', 'U indicates RNA.']], sol: 'Uracil means RNA. In a double-stranded molecule A would equal U and G would equal C, so this genome is single-stranded.', concept: 'Base composition and strandedness' },
    ],
  },
  'bio-u2-2-1': {
    ex: ['Following a secreted protein', 'Trace the path of insulin from its gene to outside a pancreatic cell.', 'Gene transcribed in the nucleus → mRNA leaves through a nuclear pore → translated by ribosomes on the rough ER, polypeptide threaded into the ER lumen and folded → vesicle to the Golgi, which modifies and packages it → secretory vesicle fuses with the plasma membrane (exocytosis) and releases insulin.'],
    pf: ['Only plant cells have mitochondria; plants use chloroplasts instead.', 'Plant cells have both. Chloroplasts make sugar by photosynthesis; mitochondria break sugar down in respiration to make ATP, day and night.'],
    x: ['Cell fractionation', 'Biologists separate organelles by breaking cells and spinning the mixture in a centrifuge at increasing speeds. Heavy nuclei pellet first, then mitochondria and chloroplasts, then small membrane fragments and ribosomes. Studying each fraction linked organelles to their functions.'],
    steps: [
      ['Which organelle sorts and packages proteins into vesicles?', 'It is a stack of flattened sacs.', ['Golgi complex', 'Smooth ER', 'Lysosome'], 'The Golgi modifies, sorts and ships proteins.'],
      ['A cell makes large amounts of steroid hormone. Which organelle would be most extensive?', 'Steroids are lipids.', ['Smooth ER', 'Rough ER', 'Lysosomes'], 'Smooth ER synthesises lipids, including steroids.'],
    ],
    qs: [
      { stem: 'Liver cells detoxify drugs and alcohol. Which organelle would you expect them to have in abundance?', skill: 'application', opts: [['Smooth endoplasmic reticulum', 'Correct.'], ['Chloroplasts', 'Animal cells lack chloroplasts.'], ['Central vacuole', 'A plant feature.'], ['Cell wall', 'Animal cells lack walls.']], sol: 'Smooth ER enzymes detoxify drugs and poisons; heavy drinkers’ liver cells have more smooth ER.', concept: 'Organelle abundance reflects function' },
      { stem: 'A drug blocks vesicle transport from the ER to the Golgi. Which process would be affected first?', skill: 'transfer', opts: [['Secretion of digestive enzymes by pancreatic cells', 'Correct: secreted proteins travel ER → Golgi → membrane.'], ['Glycolysis in the cytosol', 'Glycolysis uses cytosolic enzymes.'], ['Photosynthesis', 'Not part of the endomembrane route.'], ['Synthesis of cytosolic proteins on free ribosomes', 'Those never enter the ER.']], sol: 'Proteins for secretion are made on rough ER and must pass through the Golgi before exocytosis.', concept: 'The endomembrane system' },
    ],
  },
  'bio-u2-2-2': {
    ex: ['Matching structure to function', 'Heart muscle cells have more mitochondria with more densely packed cristae than skin cells. Explain why.', 'Heart muscle contracts continuously and needs a lot of ATP. More mitochondria, and more cristae per mitochondrion, give more inner membrane area for the electron transport chain and ATP synthase, so more ATP can be made by oxidative phosphorylation.'],
    pf: ['Lysosomes are dangerous because their enzymes work everywhere in the cell.', 'Lysosomal enzymes work best at about pH 5, the acidic pH inside the lysosome. If a lysosome leaks, the enzymes are much less active at the neutral pH of the cytosol. Compartmentalisation and pH together protect the cell.'],
    x: ['Turgor and wilting', 'A watered plant’s central vacuole pushes the cytoplasm against the cell wall, making cells turgid and stems rigid. When water is lost, vacuoles shrink, turgor pressure falls and leaves wilt, even though the cell walls are unchanged.'],
    steps: [
      ['Where does the Calvin cycle occur?', 'It is the fluid around the thylakoids.', ['Stroma', 'Thylakoid lumen', 'Cristae'], 'Calvin cycle enzymes are in the stroma.'],
      ['Why does folding the inner mitochondrial membrane increase ATP production?', 'Think about where the ATP-making proteins sit.', ['More membrane area holds more electron transport chains and ATP synthases', 'Folds store ATP', 'Folds keep oxygen out'], 'Surface area limits how many membrane proteins fit.'],
    ],
    qs: [
      { stem: 'Which comparison best illustrates that membrane folding increases surface area for a function?', skill: 'application', opts: [['Cristae in mitochondria and stacked thylakoids in chloroplasts', 'Correct.'], ['Ribosomes and centrioles', 'Neither is a folded membrane.'], ['Cell wall and cytoskeleton', 'Not membranes.'], ['Nucleolus and chromatin', 'Not membranes.']], sol: 'Both cristae and thylakoid stacks pack large membrane areas into a small volume for energy-transducing reactions.', concept: 'Membrane folding and surface area' },
      { stem: 'A genetic disease leaves lysosomes unable to break down a certain lipid, which builds up in cells. This illustrates that…', skill: 'transfer', opts: [['lysosomes digest macromolecules, and losing one enzyme causes accumulation', 'Correct: a lysosomal storage disease such as Tay–Sachs.'], ['lysosomes make lipids', 'Smooth ER makes lipids.'], ['lipids are stored in lysosomes on purpose', 'The build-up is a failure, not storage.'], ['the Golgi digests lipids', 'Digestion is lysosomal.']], sol: 'Each hydrolytic enzyme in lysosomes handles particular substrates. Missing one means its substrate accumulates (lysosomal storage diseases).', concept: 'Lysosome function' },
    ],
  },
  'bio-u2-2-3': {
    terms: [['Surface-area-to-volume ratio', 'Surface area divided by volume. It falls as an object grows, because volume grows with the cube of length and area only with the square.'], ['Microvilli', 'Finger-like projections of the plasma membrane (e.g. in the gut) that increase surface area for absorption.']],
    ex: ['Comparing two cells', 'Cell A is a cube of side 1 µm; cell B is a cube of side 4 µm. Compare their SA:V ratios.', 'A: SA = 6, V = 1, ratio 6 µm⁻¹. B: SA = 96, V = 64, ratio 1.5 µm⁻¹. B has four times the side but only a quarter of the ratio, so each unit of its volume has a quarter as much membrane to supply it.'],
    pf: ['A bigger cell has more surface area, so it exchanges materials better.', 'It has more surface in total, but much more volume to supply. What matters is surface per unit volume, which falls as cells grow.'],
    x: ['Elephants’ ears and Arctic foxes', 'The same rule applies to whole animals and heat. Large animals have low SA:V and retain heat well; small animals lose heat fast and must eat more per gram of body mass. Elephants dissipate heat through their large, thin ears; Arctic foxes have small ears and compact bodies to conserve it (Allen’s rule).'],
    steps: [
      ['A cube has side 3 cm. What is its SA:V ratio (cm⁻¹)?', 'SA/V = 6/s for a cube.', 2, '6/3 = 2 cm⁻¹.'],
      ['If you double the side of a cube, the SA:V ratio…', 'SA/V = 6/s.', ['halves', 'doubles', 'stays the same'], 'Ratio is inversely proportional to side.'],
    ],
    qs: [
      { stem: 'A spherical cell has radius 10 µm. What is its SA:V ratio in µm⁻¹?', skill: 'application', num: 0.3, tol: 0.001, sol: 'For a sphere, SA/V = 3/r = 3/10 = 0.3 µm⁻¹.', concept: 'SA:V of a sphere' },
      { stem: 'Root hair cells have long thin extensions. A student says this is because roots need to anchor the plant. What is the better explanation?', skill: 'transfer', opts: [['The extension greatly increases surface area for water and mineral uptake', 'Correct.'], ['It increases the cell’s volume for storage', 'The extension adds surface far more than volume.'], ['It reduces the SA:V ratio to save water', 'It increases SA:V.'], ['It helps photosynthesis', 'Roots are underground.']], sol: 'A long, thin projection adds a lot of surface with little volume, raising the absorbing area.', concept: 'Surface area adaptations' },
    ],
  },
  'bio-u2-2-4': {
    ex: ['Predicting fluidity', 'Membrane A has phospholipids with saturated tails and little cholesterol; membrane B has unsaturated tails. At 10 °C, which is more fluid, and what would cholesterol do to A?', 'B is more fluid: kinks from double bonds prevent tight packing. A tends to gel in the cold; adding cholesterol would wedge between its tails and prevent them from packing tightly, keeping it more fluid. (At high temperature cholesterol does the opposite and restrains movement.)'],
    pf: ['Membrane proteins are fixed in place like tiles in a floor.', 'Many proteins drift laterally in the fluid bilayer. Frye and Edidin fused a mouse cell with a human cell and found their membrane proteins mixed within about an hour. Some proteins are anchored by the cytoskeleton, but the membrane is fluid.'],
    x: ['Why transmembrane proteins have hydrophobic middles', 'The stretch of a transmembrane protein that crosses the bilayer is usually an α-helix of about 20 non-polar amino acids, matching the 3–4 nm hydrophobic core. Hydropathy plots of a protein’s sequence can predict these membrane-spanning segments.'],
    steps: [
      ['Which part of a phospholipid faces the cytosol and the extracellular fluid?', 'Which part is hydrophilic?', ['The phosphate heads', 'The fatty-acid tails', 'The glycerol only'], 'Hydrophilic heads face water on both sides.'],
      ['What role do glycoproteins on the outer surface usually play?', 'Think of blood groups and immune recognition.', ['Cell recognition', 'ATP synthesis', 'Making the membrane rigid'], 'Carbohydrate chains act as identification tags.'],
    ],
    qs: [
      { stem: 'Bacteria grown at 15 °C instead of 37 °C change the composition of their membranes. The most likely change is…', skill: 'application', opts: [['a higher proportion of unsaturated fatty acids', 'Correct: keeps the membrane fluid in the cold.'], ['a higher proportion of saturated fatty acids', 'That would make the membrane more rigid.'], ['removing all membrane proteins', 'Proteins are essential.'], ['adding cellulose to the membrane', 'Cellulose is a wall component.']], sol: 'Unsaturated tails pack less tightly and keep membranes fluid at low temperature (homeoviscous adaptation).', concept: 'Regulating membrane fluidity' },
      { stem: 'An integral membrane protein has three hydrophobic stretches of about 20 amino acids. How many times does it most likely cross the bilayer?', skill: 'transfer', opts: [['Three', 'Correct: each hydrophobic helix spans the core once.'], ['Once', 'Each hydrophobic stretch is a crossing.'], ['None: it is peripheral', 'Hydrophobic stretches suggest it is integral.'], ['Six', 'One helix crosses once.']], sol: 'Each hydrophobic α-helix of ~20 residues matches the thickness of the hydrophobic core and crosses it once.', concept: 'Transmembrane proteins are amphipathic' },
    ],
  },
  'bio-u2-2-5': {
    ex: ['Ranking permeability', 'Rank O₂, glucose, Na⁺ and ethanol by how easily they cross a pure phospholipid bilayer.', 'O₂ (small, non-polar) > ethanol (small, slightly polar, fairly lipid-soluble) > glucose (large, polar) > Na⁺ (charged, surrounded by a shell of water). Ions are the slowest of all.'],
    x: ['Ion channels and drugs', 'Because ions need channels, channels are drug targets. Local anaesthetics such as lidocaine block voltage-gated Na⁺ channels in nerve cells, stopping pain signals. Some toxins (tetrodotoxin from pufferfish) block the same channels, which is why they are deadly.'],
    steps: [
      ['Which crosses a bilayer most easily?', 'Small and non-polar is fastest.', ['CO₂', 'K⁺', 'Glucose'], 'CO₂ is small and non-polar.'],
      ['Why can’t ions cross the bilayer directly?', 'Consider charge and the hydrophobic core.', ['Their charge and water shell make them insoluble in the hydrophobic core', 'They are too heavy', 'The heads are positively charged'], 'Charged particles cannot pass the non-polar interior.'],
    ],
    qs: [
      { stem: 'A cell is placed in a solution of a small non-polar drug. How will the drug most likely enter?', skill: 'application', opts: [['Simple diffusion through the bilayer', 'Correct.'], ['Only through aquaporins', 'Aquaporins are for water.'], ['By active transport only', 'No energy needed down a gradient.'], ['It cannot enter', 'Small non-polar molecules cross easily.']], sol: 'Small non-polar molecules dissolve in the lipid core and diffuse across.', concept: 'Permeability depends on size and polarity' },
      { stem: 'Frog eggs barely swell in pond water, but they swell and burst when injected with mRNA for aquaporin. What does this show?', skill: 'transfer', opts: [['Aquaporins greatly increase water permeability', 'Correct.'], ['Water cannot cross membranes at all without aquaporins', 'Some water crosses slowly, but much less.'], ['The mRNA was hypertonic', 'The protein made, not the mRNA, matters.'], ['Pond water is hypertonic', 'Pond water is hypotonic.']], sol: 'This is Peter Agre’s classic experiment: the eggs made aquaporin, water rushed in by osmosis, and they burst.', concept: 'Aquaporins' },
    ],
  },
  'bio-u2-2-6': {
    ex: ['Classifying transport', 'Classify: (a) O₂ entering a red blood cell; (b) a white blood cell engulfing a bacterium; (c) a root cell taking up nitrate from soil where nitrate is scarcer than inside the cell.', '(a) Simple diffusion, down its gradient. (b) Phagocytosis, a form of endocytosis that needs energy. (c) Active transport: moving against the gradient requires energy and a carrier.'],
    pf: ['Diffusion stops when molecules stop moving at equilibrium.', 'Molecules keep moving randomly. At equilibrium there is no net movement: equal numbers cross in each direction.'],
    x: ['The Na⁺/K⁺ pump’s cost', 'The Na⁺/K⁺ pump uses about a fifth of a resting human’s ATP, and up to two-thirds in nerve cells. Its 3 Na⁺ out for 2 K⁺ in also makes the inside more negative, contributing to the resting membrane potential.'],
    steps: [
      ['Which process requires ATP?', 'Against the gradient means energy.', ['Moving K⁺ into a cell where it is already more concentrated', 'Osmosis', 'O₂ diffusing into a cell'], 'Moving against a gradient needs energy.'],
      ['How many Na⁺ ions does one cycle of the Na⁺/K⁺ pump move out of the cell?', 'The ratio is 3:2.', 3, 'Three Na⁺ out, two K⁺ in, per ATP.'],
    ],
    qs: [
      { stem: 'When cells are treated with a poison that stops ATP production, which process stops first?', skill: 'application', opts: [['Uptake of ions against their concentration gradient', 'Correct.'], ['Diffusion of CO₂ out of the cell', 'Passive.'], ['Osmosis', 'Passive.'], ['Facilitated diffusion of glucose down its gradient', 'Passive.']], sol: 'Only active transport and bulk transport depend directly on ATP.', concept: 'Active transport requires energy' },
      { stem: 'Nerve cells release neurotransmitter from vesicles at their tips. Which statement is correct?', skill: 'transfer', opts: [['This is exocytosis, and it requires energy', 'Correct.'], ['This is facilitated diffusion', 'Vesicles fusing is bulk transport.'], ['This is endocytosis', 'Endocytosis brings material in.'], ['It needs no energy because it moves down a gradient', 'Exocytosis needs energy.']], sol: 'Vesicles fuse with the plasma membrane and spill their contents out: exocytosis, an energy-requiring process.', concept: 'Bulk transport' },
    ],
  },
  'bio-u2-2-7': {
    ex: ['Reading a transport graph', 'Uptake rate of a molecule is measured at increasing outside concentrations. Curve X rises in a straight line; curve Y rises then flattens. Which shows facilitated diffusion?', 'Y. Carrier proteins are limited in number; once all are busy, adding more substrate cannot speed transport (saturation). Simple diffusion (X) has no such limit, so the rate stays proportional to the gradient.'],
    pf: ['Facilitated diffusion uses carrier proteins, so it must use energy.', 'Using a protein does not mean using energy. Facilitated diffusion moves substances down their gradient, so it is passive. Only pumps that move substances against a gradient use ATP.'],
    x: ['Gated channels make nerve impulses', 'A nerve impulse is a wave of voltage-gated channels opening: Na⁺ channels open first and Na⁺ rushes in, then K⁺ channels open and K⁺ flows out. Both movements are facilitated diffusion down electrochemical gradients that the Na⁺/K⁺ pump created earlier.'],
    steps: [
      ['Why does the rate of facilitated diffusion level off at high concentrations?', 'Count the carriers.', ['All carrier proteins are occupied (saturated)', 'ATP runs out', 'The membrane becomes less fluid'], 'A finite number of transporters sets a maximum rate.'],
      ['A ligand-gated channel opens when…', 'Think about the name.', ['a signalling molecule binds to it', 'the membrane voltage changes', 'ATP is hydrolysed'], 'Ligand-gated: opened by binding a molecule. Voltage-gated: opened by a voltage change.'],
    ],
    qs: [
      { stem: 'Glucose uptake into red blood cells stops increasing above 10 mM glucose, even though no ATP is used. The best explanation is that…', skill: 'application', opts: [['GLUT transporters are saturated', 'Correct.'], ['glucose diffuses directly through the bilayer', 'That would not saturate.'], ['the uptake is active transport', 'No ATP is used.'], ['the cell has burst', 'No evidence.']], sol: 'Facilitated diffusion via a limited number of GLUT carriers shows saturation kinetics.', concept: 'Carrier-mediated transport saturates' },
      { stem: 'Cystic fibrosis results from a faulty chloride channel (CFTR). Mucus in the lungs becomes thick. Which explanation fits?', skill: 'transfer', opts: [['Less Cl⁻ moves out, so less water follows by osmosis into the mucus', 'Correct.'], ['More water leaves the mucus through aquaporins', 'The channel affects Cl⁻.'], ['The Na⁺/K⁺ pump stops', 'Not the primary defect.'], ['Mucus proteins are denatured', 'Not the mechanism.']], sol: 'Water follows solutes. If chloride cannot leave the cells, the airway surface has fewer solutes, water is not drawn out, and the mucus stays dehydrated and thick.', concept: 'Channels and water movement' },
    ],
  },
  'bio-u2-2-8': {
    terms: [['Water potential (ψ)', 'The potential energy of water per unit volume; water moves from higher to lower ψ.'], ['Turgid / plasmolysed', 'A plant cell swollen against its wall / a plant cell whose membrane has pulled away from the wall after losing water.'], ['Contractile vacuole', 'An organelle in freshwater protists that pumps out excess water.']],
    x: ['Pressure potential in living plants', 'In a turgid cell, the wall pushes back on the expanding contents, giving a positive ψP. At equilibrium in pure water, ψ = ψS + ψP = 0, so ψP exactly balances the negative solute potential. In the xylem, water is under tension, so ψP is negative.'],
    steps: [
      ['Calculate ψS of a 0.2 M sucrose solution at 22 °C (295 K). R = 0.0831. Answer in bars.', 'ψS = −iCRT, with i = 1 for sucrose.', -4.9, '−(1)(0.2)(0.0831)(295) ≈ −4.9 bar.'],
      ['A cell with ψ = −6 bar is placed in a solution with ψ = −3 bar. Which way does water move?', 'Water moves to lower (more negative) ψ.', ['Into the cell', 'Out of the cell', 'No net movement'], '−6 is lower than −3, so water moves into the cell.'],
    ],
    qs: [
      { stem: 'What is the solute potential of 0.1 M NaCl at 27 °C (300 K)? Use i = 2, R = 0.0831. (bar, 2 d.p.)', skill: 'application', num: -4.99, tol: 0.02, unit: 'bar', sol: 'ψS = −(2)(0.1)(0.0831)(300) = −4.99 bar.', concept: 'Solute potential with ionisation' },
      { stem: 'Spreading salt on a road kills roadside plants even when the soil is wet. Why?', skill: 'transfer', opts: [['Salt lowers the soil water potential below that of root cells, so water leaves the roots', 'Correct.'], ['Salt blocks light', 'Not the mechanism.'], ['Salt increases soil water potential', 'Solutes decrease ψ.'], ['Salt makes roots turgid', 'Roots lose water.']], sol: 'Water moves from the roots (higher ψ) into the salty soil (lower ψ), causing plasmolysis and wilting despite moist soil.', concept: 'Water potential in plants' },
    ],
  },
  'bio-u2-2-9': {
    ex: ['Which is cotransport?', 'In a cell, glucose uptake stops when either (a) ATP production is blocked or (b) Na⁺ is removed from the outside solution. What kind of transport is this?', 'Secondary active (co)transport. (b) shows glucose movement depends on Na⁺ moving down its gradient; (a) shows that gradient depends on ATP, used by the Na⁺/K⁺ pump. ATP powers glucose uptake indirectly.'],
    pf: ['A cotransporter uses ATP directly.', 'A cotransporter does not hydrolyse ATP. It is powered by the gradient of one ion (e.g. Na⁺ or H⁺), which a separate ATP-driven pump maintains. That is why it is called secondary active transport.'],
    x: ['Oral rehydration therapy', 'Diarrhoeal diseases kill by dehydration. Drinking water with both salt and glucose works better than water alone, because the sodium–glucose cotransporter takes up both together, and water follows the solutes by osmosis. This simple treatment has saved millions of lives.'],
    steps: [
      ['In the sodium–glucose cotransporter, which substance moves down its own gradient?', 'Na⁺ concentration is low inside.', ['Na⁺', 'Glucose', 'Both move against their gradients'], 'Na⁺ flows in down its gradient, carrying glucose in against its gradient.'],
      ['Which protein ultimately supplies the energy for the cotransporter?', 'Something has to keep Na⁺ low inside.', ['The Na⁺/K⁺ pump', 'Aquaporin', 'A ligand-gated channel'], 'The pump uses ATP to keep the Na⁺ gradient.'],
    ],
    qs: [
      { stem: 'Ouabain inhibits the Na⁺/K⁺ pump. What happens to glucose absorption by intestinal cells over time?', skill: 'application', opts: [['It decreases, because the Na⁺ gradient runs down', 'Correct.'], ['It increases', 'Less gradient means less cotransport.'], ['It is unchanged, as the cotransporter needs no ATP', 'It needs the gradient made with ATP.'], ['It switches to simple diffusion', 'Glucose cannot diffuse through the bilayer well.']], sol: 'Without the pump, Na⁺ accumulates inside, the gradient collapses, and the cotransporter can no longer drive glucose in against its gradient.', concept: 'Cotransport depends on a pump-made gradient' },
      { stem: 'Plant phloem cells load sucrose using H⁺ pumps and an H⁺–sucrose cotransporter. Adding a chemical that makes membranes leaky to H⁺ would most likely…', skill: 'transfer', opts: [['reduce sucrose loading', 'Correct: no H⁺ gradient.'], ['increase sucrose loading', 'The gradient is lost.'], ['have no effect', 'The gradient is the power source.'], ['make sucrose leave by exocytosis', 'Not related.']], sol: 'The proton gradient powers the cotransporter. A leaky membrane dissipates it.', concept: 'Secondary active transport in plants' },
    ],
  },
  'bio-u2-2-10': {
    terms: [['Compartmentalisation', 'Division of a cell into membrane-bounded regions with distinct conditions and functions.'], ['Endomembrane system', 'Nuclear envelope, ER, Golgi, lysosomes, vesicles and plasma membrane, linked by vesicle traffic.']],
    ex: ['Why compartments?', 'Explain why a cell keeps its hydrolytic enzymes in lysosomes rather than in the cytosol.', 'Hydrolytic enzymes break down macromolecules. In the cytosol they would digest the cell’s own proteins and nucleic acids. Inside lysosomes they are kept separate, at their own acidic optimum, so digestion and synthesis can run at the same time in different compartments.'],
    pf: ['Prokaryotes cannot do respiration because they have no mitochondria.', 'Many prokaryotes respire aerobically. Their electron transport chains sit in the plasma membrane, which plays the role of the inner mitochondrial membrane.'],
    x: ['Membraneless compartments', 'Not all compartments have membranes. The nucleolus and stress granules are liquid-like droplets that concentrate particular proteins and RNAs, a phase-separation idea that has become a major research area.'],
    steps: [
      ['Which compartment has the lowest pH?', 'Hydrolytic enzymes there work at about pH 5.', ['Lysosome', 'Cytosol', 'Nucleus'], 'Lysosomes are acidic.'],
      ['Where is the electron transport chain in a bacterium?', 'No mitochondria.', ['Plasma membrane', 'Nucleus', 'Cell wall'], 'Prokaryotes use their plasma membrane.'],
    ],
    qs: [
      { stem: 'Which is an advantage of compartmentalisation?', skill: 'application', opts: [['Enzymes and substrates can be concentrated in a small space', 'Correct.'], ['It removes the need for membranes', 'Compartments are made of membranes.'], ['It makes cells larger', 'Not an advantage in itself.'], ['It prevents all diffusion', 'Diffusion continues within compartments.']], sol: 'Compartments concentrate reactants, separate incompatible reactions and add membrane area.', concept: 'Benefits of compartmentalisation' },
      { stem: 'Peroxisomes produce hydrogen peroxide but also contain catalase. Why is this an advantage?', skill: 'transfer', opts: [['The toxic peroxide is broken down in the same compartment where it is made', 'Correct.'], ['Catalase makes the peroxide', 'Catalase destroys it.'], ['It lets peroxide spread through the cell', 'The point is to contain it.'], ['Peroxide is needed in the nucleus', 'Not relevant.']], sol: 'Producing and destroying H₂O₂ in one compartment protects the rest of the cell from oxidative damage.', concept: 'Compartments keep harmful reactions apart' },
    ],
  },
  'bio-u2-2-11': {
    terms: [['Endosymbiosis', 'One organism living inside the cells of another; here, the origin of mitochondria and chloroplasts.'], ['α-proteobacteria / cyanobacteria', 'The bacterial groups most closely related to mitochondria / chloroplasts.']],
    ex: ['Weighing the evidence', 'Mitochondria are sensitive to some antibiotics (e.g. chloramphenicol) that block bacterial ribosomes but not eukaryotic cytosolic ribosomes. How does this support endosymbiosis?', 'It shows mitochondrial ribosomes resemble bacterial ribosomes rather than the cell’s own cytosolic ones, as expected if mitochondria descend from bacteria. Some antibiotic side effects come from exactly this.'],
    pf: ['Mitochondria are still independent bacteria living in our cells.', 'Most of their original genes moved to the host nucleus long ago. Mitochondria cannot live outside the cell; they import most of their proteins from the cytosol. They are organelles derived from bacteria.'],
    x: ['Secondary endosymbiosis', 'Some algae (e.g. those causing malaria’s relatives, apicomplexans, and brown algae) have chloroplasts with three or four membranes. They engulfed a eukaryotic alga that already had a chloroplast: endosymbiosis happened more than once.'],
    steps: [
      ['Which feature of chloroplasts supports endosymbiosis?', 'Think bacteria-like.', ['Circular DNA', 'A nucleus of their own', 'Cellulose walls'], 'Bacteria have circular DNA, as do chloroplasts and mitochondria.'],
      ['Which bacterial group are chloroplasts most closely related to?', 'Photosynthetic bacteria.', ['Cyanobacteria', 'α-proteobacteria', 'Archaea'], 'Chloroplast genes match cyanobacteria.'],
    ],
    qs: [
      { stem: 'Why does a double membrane around mitochondria support the endosymbiotic theory?', skill: 'application', opts: [['The inner membrane came from the engulfed bacterium and the outer from the host’s engulfing membrane', 'Correct.'], ['All organelles have double membranes', 'Most have one.'], ['It shows mitochondria were made by the Golgi', 'No.'], ['Bacteria have no membranes', 'Bacteria have a plasma membrane.']], sol: 'Engulfment by phagocytosis would wrap the bacterium (with its own membrane) in a host-derived membrane.', concept: 'Evidence for endosymbiosis' },
      { stem: 'A new single-celled eukaryote is found with no mitochondria but with mitochondrial genes in its nucleus. What is the most likely explanation?', skill: 'transfer', opts: [['Its ancestors had mitochondria and later lost them', 'Correct.'], ['It is a prokaryote', 'It has a nucleus.'], ['It evolved before endosymbiosis', 'Then it would lack mitochondrial genes.'], ['Mitochondrial genes arose independently in its nucleus', 'Very unlikely.']], sol: 'Genes transferred from mitochondria to the nucleus can remain after the organelle is reduced or lost (as in some gut parasites).', concept: 'Gene transfer to the nucleus' },
    ],
  },
  'bio-u3-3-1': {
    ex: ['Specificity in practice', 'Sucrase hydrolyses sucrose but not lactose, though both are disaccharides of similar size. Explain.', 'The active site’s shape and the arrangement of its R groups are complementary to sucrose. Lactose has a different arrangement of atoms (glucose + galactose with a β-1,4 linkage), so it does not fit or make the right contacts with the catalytic groups.'],
    pf: ['Enzymes are used up in the reactions they catalyse.', 'An enzyme is unchanged at the end of each reaction and can catalyse it thousands of times. Some enzymes turn over a million substrate molecules per second.'],
    x: ['Cofactors and coenzymes', 'Many enzymes need a non-protein helper: metal ions (Zn²⁺, Mg²⁺, Fe²⁺) or organic coenzymes, many made from vitamins (NAD⁺ from niacin, FAD from riboflavin). That is one reason vitamins are essential in tiny amounts.'],
    steps: [
      ['What does the induced-fit model say happens when the substrate binds?', 'Think of a glove adjusting to a hand.', ['The active site changes shape slightly to fit more tightly', 'The enzyme is permanently changed', 'The substrate changes the enzyme’s sequence'], 'Binding induces a small conformational change.'],
      ['A mutation changes an amino acid far from the active site, yet activity drops. How?', 'Folding links distant parts.', ['It changes the folding and so the active site’s shape', 'It removes the substrate', 'It cannot affect activity'], 'Tertiary structure links distant residues.'],
    ],
    qs: [
      { stem: 'An enzyme’s active site contains a positively charged R group that binds the substrate. Which substrate is it most likely to bind?', skill: 'application', opts: [['A substrate with a negatively charged group', 'Correct: opposite charges attract.'], ['A substrate with a positive charge at that point', 'Like charges repel.'], ['Any substrate of the right size', 'Chemistry matters, not just size.'], ['Only non-polar substrates', 'A charged site binds charged groups.']], sol: 'Specificity comes from complementary shape and chemistry (charge, polarity).', concept: 'Active site chemistry' },
      { stem: 'Penicillin binds irreversibly to the active site of a bacterial enzyme that builds cell walls. Which best explains why it kills bacteria but not human cells?', skill: 'transfer', opts: [['Human cells lack that enzyme and do not have peptidoglycan walls', 'Correct.'], ['Penicillin denatures all enzymes', 'It is specific.'], ['Humans have a different genetic code', 'The code is universal.'], ['Bacterial enzymes are not proteins', 'They are.']], sol: 'Drugs that target enzymes absent in humans are selectively toxic.', concept: 'Enzyme specificity and drugs' },
    ],
  },
  'bio-u3-enzyme-catalysis': {
    qs: [
      { stem: 'An enzyme lowers the activation energy of a reaction from 80 kJ/mol to 50 kJ/mol. How does ΔG of the reaction change?', skill: 'application', opts: [['It does not change', 'Correct: enzymes change the path, not the start and end points.'], ['It decreases by 30 kJ/mol', 'That is the change in Eₐ.'], ['It becomes positive', 'Catalysts don’t change ΔG.'], ['It increases by 30 kJ/mol', 'No.']], sol: 'ΔG depends only on reactants and products; catalysts lower Eₐ and speed up reaching equilibrium.', concept: 'Catalysts do not change ΔG' },
      { stem: 'Adding much more substrate restores the rate of an inhibited enzyme to its normal Vmax. What type of inhibitor is present?', skill: 'transfer', opts: [['Competitive', 'Correct.'], ['Noncompetitive', 'Noncompetitive inhibition lowers Vmax whatever [S] is.'], ['Irreversible', 'Substrate cannot outcompete it.'], ['Allosteric activator', 'An activator would raise the rate.']], sol: 'A competitive inhibitor competes for the active site; enough substrate outcompetes it (Vmax unchanged, apparent Km raised).', concept: 'Identifying competitive inhibition' },
    ],
  },
  'bio-u3-3-3': {
    ex: ['Designing the experiment', 'You want to test how pH affects amylase. State the independent, dependent and two controlled variables, and a control.', 'Independent: pH (buffers at 4, 5, 6, 7, 8). Dependent: rate of starch breakdown (e.g. time until iodine no longer turns blue-black). Controlled: temperature, starch and enzyme concentrations, volumes. Control: a tube with boiled (denatured) amylase, to show the starch does not break down without active enzyme.'],
    x: ['Feedback via allosteric sites', 'Many pathways are regulated by the end product binding an allosteric site on the first enzyme. When the product is plentiful, it switches its own production off; when it is used up, the enzyme reactivates. Isoleucine inhibiting threonine deaminase is the textbook case.'],
    steps: [
      ['Pepsin works in the stomach. Its optimum pH is closest to…', 'The stomach is very acidic.', ['2', '7', '10'], 'Pepsin peaks near pH 2.'],
      ['Above its optimum temperature an enzyme’s rate falls because…', 'Think shape.', ['the active site changes shape (denaturation)', 'molecules move too slowly', 'substrate is used up'], 'Heat breaks bonds holding the tertiary structure.'],
    ],
    qs: [
      { stem: 'An enzyme from a hot-spring bacterium has an optimum of 75 °C. At 37 °C its activity is low. Why?', skill: 'application', opts: [['At 37 °C there are fewer collisions with enough energy; the enzyme is not denatured', 'Correct.'], ['It is denatured at 37 °C', 'Cooling does not denature.'], ['Its active site does not exist at 37 °C', 'The structure is intact.'], ['Bacteria do not have enzymes', 'They do.']], sol: 'Below the optimum, activity is limited by molecular motion; the enzyme is intact and recovers when warmed.', concept: 'Temperature dependence' },
      { stem: 'A noncompetitive inhibitor is added. Which change to the rate-versus-[S] graph do you expect?', skill: 'transfer', opts: [['Lower maximum rate that extra substrate cannot restore', 'Correct.'], ['Same maximum rate reached at higher [S]', 'That is competitive inhibition.'], ['Higher maximum rate', 'Inhibitors reduce rate.'], ['No change', 'It inhibits.']], sol: 'Binding elsewhere changes the active site’s shape, effectively removing enzyme molecules; Vmax falls.', concept: 'Noncompetitive inhibition' },
    ],
  },
  'bio-u3-3-4': {
    ex: ['Coupling in action', 'Glutamine synthesis (glutamate + NH₃ → glutamine) has ΔG = +14 kJ/mol. ATP hydrolysis has ΔG = −30.5 kJ/mol. What is the overall ΔG when they are coupled, and will the coupled reaction proceed?', 'ΔG(total) = +14 − 30.5 = −16.5 kJ/mol. Negative, so the coupled process is exergonic and proceeds. In the cell, ATP phosphorylates glutamate to make a reactive intermediate, which then reacts with ammonia.'],
    pf: ['Living things break the second law of thermodynamics because they become more ordered.', 'Organisms stay ordered by releasing heat and simple waste (CO₂, H₂O) to their surroundings, increasing the entropy of the universe overall. The second law holds; life is an open system using a constant energy flow.'],
    x: ['ATP turnover', 'You contain only about 50 g of ATP at any moment, yet you hydrolyse and regenerate roughly your own body mass of ATP each day. ATP is an energy carrier recycled continuously, not a store.'],
    steps: [
      ['Is a reaction with ΔG = −20 kJ/mol exergonic or endergonic?', 'Negative ΔG releases free energy.', ['Exergonic', 'Endergonic'], 'ΔG < 0 means exergonic.'],
      ['Couple a reaction with ΔG = +18 kJ/mol to ATP hydrolysis (−30.5 kJ/mol). What is the overall ΔG?', 'Add them.', -12.5, '+18 − 30.5 = −12.5 kJ/mol.'],
    ],
    qs: [
      { stem: 'Some energy is lost as heat at every step of a food chain. This is a consequence of…', skill: 'application', opts: [['the second law of thermodynamics', 'Correct.'], ['the first law', 'The first law says energy is conserved.'], ['enzyme specificity', 'Not related.'], ['ATP being unstable', 'Not the reason.']], sol: 'Every energy transformation increases entropy, and some energy is dissipated as heat.', concept: 'Thermodynamics and ecology' },
      { stem: 'An enzyme in a pathway A → B → C → D is inhibited by D. If D is suddenly used up quickly by the cell, what happens?', skill: 'transfer', opts: [['Inhibition is relieved and the pathway speeds up', 'Correct: feedback inhibition.'], ['The pathway stops', 'Less D means less inhibition.'], ['A builds up', 'A is consumed faster.'], ['Nothing changes', 'D regulates the pathway.']], sol: 'In feedback inhibition, low product levels release the first enzyme, matching production to demand.', concept: 'Feedback inhibition' },
    ],
  },
  'bio-u3-3-5': {
    ex: ['Tracing an oxygen atom', 'A plant is given water labelled with ¹⁸O. Where does the label appear first?', 'In the O₂ released. Photolysis splits water in photosystem II, and its oxygen atoms form O₂. The oxygen in sugar comes from CO₂. (Ruben and Kamen showed this with isotopes in 1941.)'],
    x: ['C₄ and CAM plants', 'Rubisco also reacts with O₂ (photorespiration), wasting energy, especially when stomata close in hot, dry weather. C₄ plants (maize) fix CO₂ first into a 4-carbon acid in mesophyll cells and release it around rubisco in bundle-sheath cells. CAM plants (cacti) open stomata at night, store CO₂ as acids, and run the Calvin cycle by day.'],
    steps: [
      ['What are the two products of the light reactions that the Calvin cycle uses?', 'One is the energy currency, the other a reduced electron carrier.', ['ATP and NADPH', 'O₂ and glucose', 'CO₂ and water'], 'ATP and NADPH power and reduce the Calvin cycle.'],
      ['Which enzyme fixes CO₂ in the Calvin cycle?', 'The most abundant protein on Earth.', ['Rubisco', 'ATP synthase', 'Catalase'], 'Rubisco attaches CO₂ to RuBP.'],
      ['If a plant is moved into darkness, what happens first to the Calvin cycle?', 'What runs out?', ['It slows as ATP and NADPH run out', 'It speeds up', 'It starts producing O₂'], 'Without light reactions, ATP and NADPH are no longer regenerated.'],
    ],
    qs: [
      { stem: 'A herbicide blocks electron flow from photosystem II. Which effect would appear first?', skill: 'application', opts: [['O₂ release stops and NADPH production falls', 'Correct.'], ['CO₂ fixation increases', 'The Calvin cycle would slow.'], ['More ATP is made', 'Electron flow drives ATP synthesis.'], ['Glucose production increases', 'No.']], sol: 'Blocking the chain stops photolysis-driven O₂ release, the proton gradient and NADP⁺ reduction.', concept: 'Light reactions' },
      { stem: 'Deep-water red algae have pigments that absorb blue-green light. What does this suggest?', skill: 'transfer', opts: [['Accessory pigments let them capture the wavelengths that reach their depth', 'Correct.'], ['They do not photosynthesise', 'They do.'], ['Red light penetrates deepest in water', 'Red is absorbed near the surface.'], ['Pigments are not linked to light absorption', 'They are.']], sol: 'Water absorbs red light quickly; blue-green penetrates deeper. Pigments matched to the available light increase fitness.', concept: 'Pigments and absorption spectra' },
    ],
  },
  'bio-u3-3-6': {
    ex: ['Counting the yield', 'Roughly how much ATP comes from one glucose, and where?', 'Glycolysis: net 2 ATP. Krebs cycle: 2 ATP (one per turn, two turns). Oxidative phosphorylation: about 26–28 ATP from the NADH and FADH₂. Total about 30–32 ATP. Most ATP comes from chemiosmosis, which needs O₂.'],
    pf: ['Plants do photosynthesis instead of respiration.', 'Plants do both. Photosynthesis makes sugar in chloroplasts; respiration breaks it down in mitochondria to make ATP, day and night. At night a plant gives out CO₂.'],
    x: ['Cyanide and uncouplers', 'Cyanide blocks the last complex of the electron transport chain, so O₂ cannot accept electrons and ATP production collapses. Uncouplers such as DNP let H⁺ leak back across the membrane: electrons still flow and O₂ is used, but the energy is lost as heat instead of making ATP.'],
    steps: [
      ['Where does glycolysis take place?', 'It needs no organelle.', ['Cytosol', 'Mitochondrial matrix', 'Inner mitochondrial membrane'], 'Glycolysis happens in the cytosol.'],
      ['What is the final electron acceptor of the electron transport chain?', 'It forms water.', ['O₂', 'NAD⁺', 'CO₂'], 'O₂ accepts electrons and H⁺ to make water.'],
      ['What is the main purpose of fermentation?', 'Glycolysis needs a supply of something.', ['To regenerate NAD⁺ so glycolysis can continue', 'To make lots of ATP', 'To produce O₂'], 'Fermentation recycles NADH back to NAD⁺.'],
    ],
    qs: [
      { stem: 'Yeast cells are moved from aerobic to anaerobic conditions. To make the same amount of ATP, their glucose consumption must…', skill: 'application', opts: [['rise sharply, because fermentation yields only 2 ATP per glucose', 'Correct.'], ['fall', 'Less ATP per glucose.'], ['stay the same', 'Yield drops ~15-fold.'], ['stop', 'Glycolysis continues.']], sol: 'Without O₂, only glycolysis makes ATP (2 per glucose vs ~30), so much more glucose is used (the Pasteur effect).', concept: 'Aerobic vs anaerobic yield' },
      { stem: 'Brown fat contains a protein that lets H⁺ flow back into the matrix without passing through ATP synthase. What is the effect?', skill: 'transfer', opts: [['More heat is released and less ATP is made', 'Correct: thermogenesis.'], ['ATP production increases', 'ATP synthase is bypassed.'], ['Electron transport stops', 'It continues, faster.'], ['O₂ consumption stops', 'It continues.']], sol: 'Uncoupling protein dissipates the proton gradient as heat, warming hibernating animals and newborns.', concept: 'Chemiosmosis and uncoupling' },
    ],
  },
  'bio-u3-3-7': {
    ex: ['Variation that matters', 'Two populations of the same fish species live in a warm and a cold lake. Their membranes differ in fatty-acid composition. Predict the difference and explain its effect on fitness.', 'The cold-lake fish have more unsaturated fatty acids, keeping their membranes fluid in the cold; warm-lake fish have more saturated ones, stopping their membranes becoming too fluid. Each composition helps membrane proteins work properly in its environment, so survival and reproduction are higher.'],
    pf: ['Fitness means being physically strong or fast.', 'Biological fitness is reproductive success: how many surviving, fertile offspring an organism leaves relative to others. A small, slow organism that reproduces well is fit.'],
    x: ['Molecular diversity as insurance', 'In a varied population, some individuals carry versions of enzymes that work better under new conditions. When the environment changes, they survive and reproduce more, and the population adapts. Low diversity (as in monoculture crops) leaves a population vulnerable.'],
    steps: [
      ['Fitness is best measured by…', 'Think of offspring.', ['reproductive success relative to others', 'body size', 'lifespan'], 'Fitness = contribution of offspring to the next generation.'],
      ['Why does variation in a population increase its chance of surviving environmental change?', 'Some individuals may already cope.', ['Some individuals may have traits suited to the new conditions', 'Variation makes everyone stronger', 'It guarantees no deaths'], 'Selection can only act on variation that exists.'],
    ],
    qs: [
      { stem: 'Plants with a form of rubisco less prone to photorespiration grow better in hot, dry habitats. This is an example of…', skill: 'application', opts: [['molecular variation affecting fitness in a particular environment', 'Correct.'], ['acquired characteristics', 'Lamarckian.'], ['genetic drift', 'Not random.'], ['no relation to evolution', 'It is.']], sol: 'Variation in proteins changes performance, and so fitness, depending on conditions.', concept: 'Molecular variation and fitness' },
      { stem: 'A population of identical clones and a genetically diverse population of the same plant face a new disease. Which outcome is most likely?', skill: 'transfer', opts: [['Some of the diverse population survive; the clones may all die', 'Correct.'], ['The clones survive better because they are uniform', 'Uniformity means shared vulnerability.'], ['Both are equally affected', 'Diversity matters.'], ['Neither is affected', 'No basis.']], sol: 'Variation increases the chance that some individuals resist (the Irish potato famine is the cautionary tale).', concept: 'Variation and population survival' },
    ],
  },
  'bio-u4-4-1': {
    ex: ['Classifying signals', 'Classify: (a) insulin from the pancreas acting on muscle; (b) a neurotransmitter crossing a synapse; (c) a growth factor acting on neighbouring cells; (d) ions passing through a gap junction.', '(a) Endocrine (long-distance, via blood). (b) Synaptic (a special short-distance signal). (c) Paracrine (local). (d) Direct contact through junctions.'],
    pf: ['Hormones affect every cell they reach.', 'Only target cells with the matching receptor respond. Insulin reaches every tissue in the blood, but only cells with insulin receptors respond.'],
    x: ['Quorum sensing as a drug target', 'Pathogens such as Pseudomonas use quorum sensing to switch on virulence genes and form biofilms only when numerous. Blocking their signal molecules (quorum quenching) could disarm bacteria without killing them, which may slow the evolution of resistance.'],
    steps: [
      ['A hormone travels in the blood to distant target cells. This is…', 'Long distance.', ['Endocrine signalling', 'Paracrine signalling', 'Direct contact'], 'Endocrine signals use the circulation.'],
      ['Why do only some cells respond to a hormone?', 'Think receptor.', ['Only they have the specific receptor', 'Only they are reached by blood', 'Only they make ATP'], 'Response requires the matching receptor.'],
    ],
    qs: [
      { stem: 'Plant cells pass small molecules directly through channels in their walls. These channels are…', skill: 'application', opts: [['plasmodesmata', 'Correct.'], ['gap junctions', 'Animal cells.'], ['desmosomes', 'Animal anchoring junctions.'], ['aquaporins', 'Water channels in membranes.']], sol: 'Plasmodesmata connect the cytoplasm of neighbouring plant cells.', concept: 'Direct contact signalling' },
      { stem: 'A marine bacterium glows only when its population is dense. A mutant that cannot make the signal molecule is mixed with normal bacteria at high density. The mutant will most likely…', skill: 'transfer', opts: [['glow, because it still detects the signal made by its neighbours', 'Correct.'], ['never glow', 'It still has the receptor.'], ['glow even when alone', 'It cannot make the signal.'], ['kill the normal bacteria', 'No basis.']], sol: 'Quorum sensing depends on the concentration of signal in the medium, which the neighbours supply.', concept: 'Quorum sensing' },
    ],
  },
  'bio-u4-4-2': {
    ex: ['Why amplification matters', 'One adrenaline molecule activates a receptor that activates ~100 G proteins; each activates an enzyme making ~1000 cAMP; downstream, each kinase activates many more. Roughly how many glucose molecules might one hormone release?', 'Multiplying through the cascade gives millions of glucose molecules released from glycogen. Each step in a cascade is a chance to amplify, which is why tiny hormone concentrations have large effects.'],
    pf: ['The signal molecule enters the cell and directly causes the response.', 'Most signals (all hydrophilic ones) never enter. They change the shape of the receptor, and the information is relayed inside by second messengers and protein kinases. Only small non-polar signals such as steroids enter the cell.'],
    x: ['Testosterone’s route', 'Steroid hormones diffuse through the membrane and bind an intracellular receptor. The hormone–receptor complex moves into the nucleus and acts as a transcription factor, switching specific genes on. Responses are slower but longer-lasting than those using second messengers.'],
    steps: [
      ['Put the stages in order.', 'The signal is received before it is relayed.', ['Reception → transduction → response', 'Transduction → reception → response', 'Response → reception → transduction'], 'Receive, relay, respond.'],
      ['Where is the receptor for a steroid hormone?', 'Steroids are lipid-soluble.', ['Inside the cell', 'In the cell wall', 'Only on the outer membrane surface'], 'Steroids cross the membrane and bind intracellular receptors.'],
    ],
    qs: [
      { stem: 'Which molecule is a second messenger?', skill: 'application', opts: [['Cyclic AMP', 'Correct.'], ['Adrenaline', 'The first messenger (the ligand).'], ['Insulin receptor', 'A receptor.'], ['DNA', 'Not a messenger.']], sol: 'cAMP is made inside the cell in response to the first messenger and relays the signal.', concept: 'Second messengers' },
      { stem: 'Cholera toxin keeps a G protein permanently active. What is the most likely result in intestinal cells?', skill: 'transfer', opts: [['Continuous cAMP production and an exaggerated response (here, loss of salt and water)', 'Correct.'], ['No response to any signal', 'The pathway is stuck on, not off.'], ['The receptor is destroyed', 'Not the mechanism.'], ['Cells take up more water', 'They lose water.']], sol: 'A G protein stuck "on" keeps adenylyl cyclase making cAMP, which opens chloride channels; water follows the salt into the gut, causing severe diarrhoea.', concept: 'Signal transduction gone wrong' },
    ],
  },
  'bio-u4-4-3': {
    ex: ['Reading a pathway', 'Ligand → receptor tyrosine kinase → Ras → kinase cascade → transcription factor → cell division. Predict the effect of a mutation that keeps Ras permanently active.', 'The cascade is activated even without the ligand, so the transcription factor stays on and the cell keeps dividing. Permanently active Ras is found in about a quarter of human cancers.'],
    pf: ['Each step of a signal pathway always makes the signal bigger.', 'Steps can amplify, but they also integrate, branch, and switch off. Phosphatases remove phosphates and enzymes like phosphodiesterase destroy cAMP, so the response ends when the signal stops.'],
    x: ['One signal, many responses', 'The same ligand can trigger different responses in different cells because they have different receptors or relay proteins. Adrenaline makes liver cells break down glycogen, heart muscle beat faster, and gut blood vessels constrict.'],
    steps: [
      ['A protein kinase…', 'The name gives it away.', ['adds phosphate groups to other proteins', 'removes phosphate groups', 'makes cAMP'], 'Kinases phosphorylate; phosphatases dephosphorylate.'],
      ['What switches off a cAMP signal?', 'An enzyme breaks cAMP down.', ['Phosphodiesterase converting cAMP to AMP', 'More ligand', 'ATP synthase'], 'Phosphodiesterase ends the signal.'],
    ],
    qs: [
      { stem: 'Caffeine inhibits phosphodiesterase. What effect does this have on a cAMP signal?', skill: 'application', opts: [['It prolongs the signal', 'Correct: cAMP is broken down more slowly.'], ['It blocks the receptor', 'Not the mechanism.'], ['It stops cAMP being made', 'Production is unaffected.'], ['No effect', 'It changes cAMP levels.']], sol: 'Inhibiting the enzyme that destroys cAMP keeps cAMP high and the response going longer.', concept: 'Terminating signals' },
      { stem: 'The same signal causes contraction in one tissue and relaxation in another. The best explanation is that…', skill: 'transfer', opts: [['the cells express different receptors or relay proteins', 'Correct.'], ['the signal changes shape in different tissues', 'Ligands are the same.'], ['one tissue is dead', 'No.'], ['signals act randomly', 'Responses are specific.']], sol: 'The response depends on the cell’s own receptors and pathways, not just the signal.', concept: 'Specificity of response' },
    ],
  },
  'bio-u4-4-4': {
    terms: [['Constitutively active', 'Always switched on, even without the signal (e.g. a mutated receptor or Ras).'], ['Oncogene', 'A mutated version of a gene that promotes cell division, contributing to cancer.']],
    ex: ['Predicting mutations', 'In a pathway ligand → receptor → G protein → enzyme → second messenger → response, predict the effect of (a) a receptor that cannot bind the ligand, (b) a G protein stuck in its active form.', '(a) No response, even with plenty of ligand. (b) A response even without ligand, and it does not stop. A loss-of-function mutation blocks signalling; a gain-of-function mutation keeps it on.'],
    pf: ['Blocking a receptor always stops a disease caused by too much signalling.', 'Only if the fault is upstream of or at the receptor. If a protein downstream (e.g. Ras) is stuck on, blocking the receptor has no effect; the drug must target the faulty step or something after it.'],
    x: ['Targeted cancer drugs', 'Imatinib (Gleevec) blocks the overactive kinase produced by the BCR–ABL fusion gene in chronic myeloid leukaemia. Knowing exactly which step of a pathway is broken lets drugs be designed to block it.'],
    steps: [
      ['A drug blocks the receptor’s ligand-binding site. What happens to the response?', 'No binding, no reception.', ['It decreases or stops', 'It increases', 'It is unchanged'], 'Without reception, transduction cannot begin.'],
      ['A mutation keeps a relay protein permanently active. The response is…', 'It no longer needs the signal.', ['always on, even without ligand', 'always off', 'normal'], 'Gain-of-function mutations keep pathways on.'],
    ],
    qs: [
      { stem: 'A cell has a mutated receptor that cannot be phosphorylated. Adding more ligand will…', skill: 'application', opts: [['not restore the response', 'Correct: the defect is in transduction at the receptor.'], ['restore the response', 'The receptor still cannot signal.'], ['cause an exaggerated response', 'No.'], ['make the cell divide uncontrollably', 'No signal is passed on.']], sol: 'If the receptor cannot pass on the signal, extra ligand cannot help.', concept: 'Loss-of-function mutations in pathways' },
      { stem: 'A cancer cell divides without growth factor. Its growth-factor receptor is normal. Where is the defect most likely?', skill: 'transfer', opts: [['A downstream relay protein or transcription factor that is stuck on', 'Correct.'], ['The growth factor itself', 'The factor is absent.'], ['The receptor', 'Stated to be normal.'], ['The cell membrane', 'Not specific.']], sol: 'If the receptor is fine and no ligand is present, the pathway must be activated further down.', concept: 'Locating pathway defects' },
    ],
  },
  'bio-u4-4-5': {
    ex: ['Blood glucose', 'After a meal blood glucose rises. Describe the negative feedback loop that returns it to normal.', 'Pancreatic β cells detect high glucose and release insulin. Liver and muscle cells take up glucose and store it as glycogen; blood glucose falls. As it falls, insulin release falls. If glucose drops too low, α cells release glucagon, which triggers glycogen breakdown. The response opposes the change.'],
    pf: ['Positive feedback is good and negative feedback is bad.', '"Positive" and "negative" describe direction, not value. Negative feedback opposes a change and keeps conditions stable (homeostasis). Positive feedback amplifies a change and drives a process to completion, as in childbirth or blood clotting.'],
    x: ['When feedback fails: diabetes', 'In type 1 diabetes the immune system destroys β cells, so no insulin is made. In type 2, cells stop responding properly to insulin (insulin resistance). Either way the negative feedback loop fails and blood glucose stays high.'],
    steps: [
      ['Body temperature rises and sweating starts, lowering it. This is…', 'The response opposes the change.', ['Negative feedback', 'Positive feedback'], 'Opposing the change is negative feedback.'],
      ['During childbirth, contractions release oxytocin, which causes stronger contractions. This is…', 'The response amplifies the change.', ['Positive feedback', 'Negative feedback'], 'Amplification is positive feedback.'],
    ],
    qs: [
      { stem: 'Which is an example of positive feedback?', skill: 'application', opts: [['Platelets releasing chemicals that attract more platelets to a wound', 'Correct.'], ['Insulin lowering blood glucose', 'Negative.'], ['Shivering when cold', 'Negative.'], ['Thirst after dehydration', 'Negative.']], sol: 'Each platelet that arrives recruits more, rapidly building the clot.', concept: 'Positive feedback' },
      { stem: 'A person has a tumour that secretes insulin regardless of blood glucose. What would you expect?', skill: 'transfer', opts: [['Low blood glucose, because the feedback loop no longer controls insulin', 'Correct.'], ['High blood glucose', 'Insulin lowers glucose.'], ['Normal glucose, because glucagon is released', 'Glucagon cannot fully compensate.'], ['No change', 'Insulin acts.']], sol: 'Insulin release no longer responds to glucose, so it keeps lowering glucose (hypoglycaemia).', concept: 'Disrupted negative feedback' },
    ],
  },
  'bio-u4-4-6': {
    ex: ['Reading a DNA-content graph', 'A cell has 2 units of DNA in G₁. How much does it have in G₂, and in each daughter cell after mitosis?', 'Replication in S phase doubles DNA, so G₂ has 4 units. Mitosis divides it equally: each daughter has 2 units, the same as the parent in G₁.'],
    pf: ['Interphase is a resting phase.', 'Interphase is the busiest part of the cycle: the cell grows (G₁), replicates its DNA (S) and prepares for division (G₂). Most of a cell’s life is spent in interphase.'],
    x: ['Cytokinesis differs in plants', 'Animal cells divide by a cleavage furrow, as a ring of actin and myosin pinches the cell. Plant cells, with rigid walls, build a cell plate from Golgi vesicles in the middle of the cell, which grows outwards into a new wall.'],
    steps: [
      ['In which phase does DNA replicate?', 'The S stands for synthesis.', ['S phase', 'G₁', 'Mitosis'], 'DNA is copied in S phase.'],
      ['In which stage do chromosomes line up at the middle of the cell?', 'M for middle.', ['Metaphase', 'Anaphase', 'Prophase'], 'Chromosomes align at the metaphase plate.'],
      ['A cell with 16 chromosomes divides by mitosis. How many chromosomes does each daughter cell have?', 'Mitosis keeps the number.', 16, 'Daughter cells are genetically identical to the parent.'],
    ],
    qs: [
      { stem: 'A drug stops spindle fibres forming. In which stage will cells accumulate?', skill: 'application', opts: [['Metaphase (they cannot align or separate chromosomes)', 'Correct.'], ['S phase', 'Replication is unaffected.'], ['G₁', 'Cells pass through.'], ['Telophase', 'They never get there.']], sol: 'Without a spindle, chromosomes cannot be aligned and pulled apart, so cells arrest in mitosis (colchicine, taxol-type drugs).', concept: 'Spindle function' },
      { stem: 'In a root-tip squash, 20 of 200 cells are in mitosis, and the whole cell cycle takes 20 hours. Roughly how long does mitosis last?', skill: 'transfer', num: 2, tol: 0.1, unit: 'hours', sol: 'The fraction of cells in a stage estimates the fraction of time spent in it: 20/200 × 20 h = 2 h.', concept: 'Mitotic index and stage duration' },
    ],
  },
  'bio-u4-4-7': {
    ex: ['Checkpoints in action', 'UV light damages a cell’s DNA during G₁. What should happen, and which protein is key?', 'The G₁ checkpoint should stop the cycle. p53 detects the damage and switches on genes that halt the cycle (via p21, which blocks cyclin–CDK complexes) while repair happens. If the damage is too severe, p53 triggers apoptosis.'],
    pf: ['Cyclin-dependent kinases are only present when the cell divides.', 'CDK levels stay fairly constant. What rises and falls is cyclin. A CDK is active only when bound to its cyclin, so cyclin levels set the timing of each phase.'],
    x: ['Cancer: accelerator and brakes', 'Proto-oncogenes (such as those for growth factors and Ras) act like the accelerator; tumour-suppressor genes (p53, Rb) act like the brakes. Cancer usually needs several mutations: stuck accelerators plus failed brakes.'],
    steps: [
      ['What activates a CDK?', 'Its partner protein rises and falls.', ['Binding to its cyclin', 'Being hydrolysed', 'Being exported from the nucleus'], 'Cyclin binding activates CDK.'],
      ['Which protein halts the cycle when DNA is damaged?', 'The "guardian of the genome".', ['p53', 'MPF', 'Actin'], 'p53 stops the cycle or triggers apoptosis.'],
    ],
    qs: [
      { stem: 'A mutation inactivates both copies of the p53 gene. What is the likely consequence?', skill: 'application', opts: [['Cells with damaged DNA continue dividing', 'Correct.'], ['Cells stop dividing entirely', 'p53 is a brake.'], ['DNA replication stops', 'Not directly.'], ['Cyclin is never made', 'Unrelated.']], sol: 'Without p53, the checkpoint fails, mutations accumulate and cancer risk rises.', concept: 'Tumour suppressors' },
      { stem: 'Cytoplasm from an M-phase cell is injected into a G₂ cell, which immediately enters mitosis. What does this suggest?', skill: 'transfer', opts: [['A cytoplasmic factor (MPF: cyclin–CDK) triggers mitosis', 'Correct.'], ['DNA from the M cell entered', 'Cytoplasm, not DNA.'], ['G₂ cells cannot divide', 'It did divide.'], ['The cycle has no control', 'It shows a control signal.']], sol: 'Classic frog-egg experiments revealed maturation-promoting factor, a cyclin–CDK complex.', concept: 'Cyclin–CDK control' },
    ],
  },
};
