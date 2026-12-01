/**
 * Extra Biology questions, units 1–4: two more per topic, so every topic has
 * at least four independent questions and at least one transfer or
 * interpretation item. Options list the correct answer first.
 */
import type { Skill } from '../../../domain/types';
import type { QSpec } from './build';

type O = [string, string];
export const mc = (skill: Skill, stem: string, opts: O[], sol: string, concept: string, d: 1 | 2 | 3 = 2): QSpec => ({ skill, stem, opts, sol, concept, d });
export const nq = (skill: Skill, stem: string, num: number, tol: number, sol: string, concept: string, unit?: string): QSpec => ({ skill, stem, num, tol, sol, concept, unit, d: 2 });

export const bioQ1: Record<string, QSpec[]> = {
  'bio-u1-1-1': [
    mc('transfer', 'Insects called water striders can stand on a pond. If a drop of detergent is added near one, it sinks. Which explanation fits best?', [
      ['Detergent disrupts hydrogen bonding at the surface, lowering surface tension', 'Correct: surface tension comes from cohesion between water molecules at the surface; detergent molecules wedge between them.'],
      ['Detergent makes the water denser', 'Denser water would make floating easier, not harder.'],
      ['Detergent raises the specific heat of the water', 'Specific heat is about temperature change, not about holding up a load at the surface.'],
      ['Detergent makes the insect’s legs polar, so they dissolve', 'Legs do not dissolve; the insect sinks because the surface film weakens.'],
    ], 'The surface film is held by cohesive hydrogen bonds. Soap molecules interrupt those bonds, so the film can no longer support the insect.', 'Cohesion and surface tension'),
    mc('application', 'Water rises up a thin glass tube higher than in a wide one. Which pair of properties explains this?', [
      ['Adhesion to the glass and cohesion between water molecules', 'Correct: water clings to the polar glass and pulls neighbouring molecules up with it.'],
      ['High specific heat and high heat of vaporisation', 'These are thermal properties, not capillary action.'],
      ['Ice floating and density', 'Density differences do not lift water up a tube.'],
      ['Non-polarity of water and glass', 'Water is polar; that is why it adheres to glass.'],
    ], 'Capillary action: adhesion pulls water up the walls, cohesion drags the column along. A narrow tube has more wall per volume of water.', 'Adhesion and cohesion'),
  ],
  'bio-u1-1-2': [
    mc('interpretation', 'Farmers add nitrogen fertiliser and crop yield rises sharply; adding more phosphorus has little effect. What can you infer?', [
      ['Nitrogen was the limiting element for building proteins and nucleic acids', 'Correct: growth was limited by the element in shortest supply, and here that was nitrogen.'],
      ['Plants do not need phosphorus', 'Plants need phosphorus for DNA, ATP and phospholipids; it simply was not limiting here.'],
      ['Nitrogen is used to build carbohydrates', 'Carbohydrates contain only C, H and O.'],
      ['Phosphorus is toxic to plants', 'Nothing in the data shows harm, only no extra benefit.'],
    ], 'Growth is set by the scarcest required element. Nitrogen goes into amino acids and nitrogenous bases, so adding it relieved the limit.', 'Limiting nutrients: N and P in macromolecules'),
    mc('application', 'In which molecule would radioactive ³²P be incorporated?', [
      ['ATP', 'Correct: ATP has three phosphate groups.'],
      ['Glucose', 'Glucose has no phosphorus.'],
      ['A saturated fatty acid', 'Fatty acids are made of C, H and O only.'],
      ['Cellulose', 'Cellulose is a glucose polymer: C, H and O only.'],
    ], 'Phosphorus appears in nucleotides (DNA, RNA, ATP) and phospholipids.', 'Where phosphorus is found'),
  ],
  'bio-u1-1-3': [
    mc('transfer', 'People who lack the enzyme lactase get symptoms after drinking milk. What reaction can they not carry out?', [
      ['Hydrolysis of lactose into glucose and galactose', 'Correct: lactase adds water to break the glycosidic bond.'],
      ['Dehydration synthesis of lactose', 'That would build lactose, not digest it.'],
      ['Hydrolysis of proteins into amino acids', 'That is done by proteases, not lactase.'],
      ['Joining glucose into starch', 'That is a synthesis reaction unrelated to milk sugar.'],
    ], 'Digestion is hydrolysis. Without lactase, the disaccharide passes undigested to gut bacteria, which ferment it.', 'Hydrolysis breaks polymers', 2),
    mc('concept', 'Which monomer–polymer pair is correct?', [
      ['Nucleotide → nucleic acid', 'Correct.'],
      ['Amino acid → polysaccharide', 'Amino acids build proteins.'],
      ['Fatty acid → protein', 'Fatty acids are parts of lipids, which are not true polymers.'],
      ['Monosaccharide → DNA', 'Monosaccharides build carbohydrates.'],
    ], 'Proteins from amino acids, nucleic acids from nucleotides, polysaccharides from monosaccharides.', 'Monomers and polymers', 1),
  ],
  'bio-u1-1-4': [
    mc('application', 'Starch and cellulose are both made of glucose, yet humans digest only starch. Why?', [
      ['The glucose units are linked by different bonds (α vs β), and our enzymes fit only α links', 'Correct: enzyme specificity depends on bond geometry.'],
      ['Cellulose contains nitrogen', 'Cellulose contains only C, H and O.'],
      ['Starch is a protein', 'Starch is a polysaccharide.'],
      ['Cellulose is made of fructose', 'Cellulose is made of β-glucose.'],
    ], 'β-1,4 links make straight chains that hydrogen-bond into fibres. Our amylase recognises only α links.', 'Linkage determines properties of polymers'),
    mc('concept', 'Why do the R groups of amino acids matter so much to protein properties?', [
      ['They differ in size, charge and polarity, which decides how the chain folds and interacts', 'Correct: the backbone is the same in every amino acid; only R groups vary.'],
      ['They form the peptide bonds', 'Peptide bonds link backbone amino and carboxyl groups.'],
      ['They are identical in all amino acids', 'They are what makes the 20 amino acids different.'],
      ['They store the genetic code', 'Genetic information is in nucleic acids.'],
    ], 'Side chains are what differ, so their chemistry decides folding and function.', 'R groups determine protein properties', 1),
  ],
  'bio-u1-1-5': [
    mc('transfer', 'Cooking an egg turns the clear albumin white and solid, and cooling does not reverse it. What has happened?', [
      ['Heat disrupted the weak bonds holding the proteins’ 3-D shapes, and they tangled together (denaturation)', 'Correct: secondary and tertiary structure are lost; the primary sequence is intact.'],
      ['Heat broke peptide bonds, releasing free amino acids', 'Peptide bonds survive normal cooking; the sequence is unchanged.'],
      ['Heat turned the protein into fat', 'Proteins are not converted to lipids by heating.'],
      ['Heat added new amino acids to the chain', 'No synthesis happens during cooking.'],
    ], 'Function and appearance follow shape. Heat breaks hydrogen bonds and other weak interactions; unfolded chains aggregate.', 'Denaturation changes shape, not sequence'),
    mc('concept', 'Which structural level of a protein is determined directly by the gene?', [
      ['Primary structure: the amino-acid sequence', 'Correct: the codons specify the order of amino acids.'],
      ['Secondary structure only', 'Secondary structure follows from the sequence but is not coded directly.'],
      ['Quaternary structure only', 'Quaternary structure depends on several chains folding first.'],
      ['The number of disulfide bridges, independent of sequence', 'Disulfide bridges depend on where cysteines are in the sequence.'],
    ], 'DNA codes for sequence; all higher levels emerge from it.', 'Primary structure is coded', 1),
  ],
  'bio-u1-1-6': [
    mc('concept', 'Which feature distinguishes RNA from DNA?', [
      ['Ribose sugar and uracil instead of thymine', 'Correct.'],
      ['RNA has phosphate groups; DNA does not', 'Both have a sugar–phosphate backbone.'],
      ['RNA is always double-stranded', 'RNA is usually single-stranded.'],
      ['RNA contains amino acids', 'Neither nucleic acid contains amino acids.'],
    ], 'RNA: ribose, uracil, usually single-stranded. DNA: deoxyribose, thymine, double helix.', 'RNA vs DNA', 1),
    nq('application', 'A double-stranded DNA sample is 30% adenine. What percentage is guanine?', 20, 0, 'A = T = 30%, so A + T = 60%. G + C = 40%, and G = C = 20%.', "Chargaff's rules from base pairing", '%'),
  ],
  'bio-u2-2-1': [
    mc('transfer', 'A cell type makes huge amounts of steroid hormone. Which organelle would you expect to be especially large in it?', [
      ['Smooth endoplasmic reticulum', 'Correct: smooth ER synthesises lipids, including steroids.'],
      ['Rough endoplasmic reticulum', 'Rough ER makes proteins for secretion or membranes, not steroids.'],
      ['Lysosomes', 'Lysosomes digest material; they do not build lipids.'],
      ['Nucleolus', 'The nucleolus makes ribosomal RNA.'],
    ], 'Structure matches function: steroid-secreting cells (adrenal, gonads) are packed with smooth ER.', 'Organelle abundance reflects cell function'),
    mc('concept', 'What do ribosomes do, and where are they found?', [
      ['Make proteins; free in the cytosol or attached to rough ER, in all cells', 'Correct.'],
      ['Make lipids; only in the nucleus', 'Lipid synthesis is in smooth ER; ribosomes are outside the nucleus.'],
      ['Store DNA; only in eukaryotes', 'Ribosomes do not store DNA, and prokaryotes have them.'],
      ['Digest old organelles; only in animal cells', 'That describes lysosomes.'],
    ], 'Ribosomes (rRNA + protein) translate mRNA in every living cell.', 'Ribosome structure and function', 1),
  ],
  'bio-u2-2-2': [
    mc('application', 'Why is the inner mitochondrial membrane folded into cristae?', [
      ['It increases surface area for the electron transport chain and ATP synthase', 'Correct: more membrane means more ATP-making machinery.'],
      ['It stores DNA', 'Mitochondrial DNA is in the matrix.'],
      ['It keeps water out', 'Folding does not change permeability to water.'],
      ['It holds the Calvin cycle enzymes', 'The Calvin cycle is in chloroplast stroma.'],
    ], 'Membrane-bound processes scale with membrane area, so folding increases capacity.', 'Folded membranes increase surface area'),
    mc('concept', 'What is the main role of the central vacuole in a plant cell?', [
      ['Storing water and solutes, keeping the cell turgid', 'Correct: turgor pressure supports non-woody plants.'],
      ['Carrying out photosynthesis', 'That happens in chloroplasts.'],
      ['Synthesising proteins', 'That is the job of ribosomes.'],
      ['Making ATP by respiration', 'Mitochondria do this.'],
    ], 'The vacuole pushes the cytoplasm against the wall, giving turgor.', 'Vacuole function', 1),
  ],
  'bio-u2-2-3': [
    mc('interpretation', 'Cube A has side 1 cm and cube B has side 4 cm, both soaked in dye for 10 minutes. Which statement about the cut cubes is correct?', [
      ['A smaller fraction of B’s volume is dyed, because its SA:V is lower', 'Correct: SA:V for A is 6, for B is 1.5.'],
      ['Both are dyed to the same fraction', 'Dye penetrates the same depth, which is a much smaller fraction of a big cube.'],
      ['A larger fraction of B is dyed because it has more surface', 'B has more total surface, but far more volume.'],
      ['Neither absorbs dye because diffusion needs a membrane', 'Diffusion happens in agar without membranes.'],
    ], 'SA:V = 6/side. Volume grows faster than surface, so exchange per unit volume drops as size grows.', 'Surface-area-to-volume ratio limits cell size'),
    mc('transfer', 'Elephants have huge, thin ears full of blood vessels. Using surface-area-to-volume ideas, why?', [
      ['A large animal has a low SA:V and needs extra surface to lose heat', 'Correct: the ears add surface without adding much volume.'],
      ['Big ears help it hear predators', 'That may be true but does not use SA:V reasoning.'],
      ['Ears store fat for the dry season', 'Thin ears are not fat stores.'],
      ['Large animals have a high SA:V and gain heat too quickly', 'Large animals have a low SA:V.'],
    ], 'Heat is produced by volume but lost through surface. Big bodies need structures that add surface.', 'SA:V and heat exchange'),
  ],
  'bio-u2-2-4': [
    mc('interpretation', 'In an experiment, fluorescent markers on human and mouse membrane proteins mix evenly over a fused cell within 40 minutes at 37 °C but not at 15 °C. What does this show?', [
      ['Membrane proteins drift laterally in a fluid bilayer, and fluidity drops when cold', 'Correct: this is the classic evidence for the fluid mosaic model.'],
      ['Proteins are fixed in place by the cell wall', 'Animal cells have no cell wall, and the proteins did move.'],
      ['Proteins are made new at 37 °C', 'Mixing happened too fast for new synthesis and used the existing labels.'],
      ['Cold temperature destroys all membrane proteins', 'The labels were still present; they only moved more slowly.'],
    ], 'Lateral diffusion shows the bilayer is fluid; cooling makes it more viscous.', 'Fluid mosaic model'),
    mc('concept', 'What does cholesterol do in an animal cell membrane?', [
      ['Buffers fluidity: it stops the membrane getting too fluid when warm or too rigid when cold', 'Correct.'],
      ['Pumps ions across the membrane', 'Pumps are proteins.'],
      ['Acts as a receptor for hormones', 'Receptors are mostly proteins or glycoproteins.'],
      ['Makes the membrane permeable to ions', 'Cholesterol makes the membrane less permeable.'],
    ], 'Its rigid rings restrain phospholipid motion when warm and prevent tight packing when cold.', 'Cholesterol as a fluidity buffer', 1),
  ],
  'bio-u2-2-5': [
    mc('interpretation', 'A substance crosses an artificial phospholipid bilayer (no proteins) as fast as it crosses a real cell membrane. What is the best conclusion?', [
      ['It is small and non-polar, so it diffuses straight through the lipid', 'Correct: it needs no protein help.'],
      ['It is an ion', 'Ions barely cross pure bilayers.'],
      ['It is transported by a pump', 'There are no pumps in the artificial bilayer.'],
      ['It is a large polar molecule', 'Large polar molecules need channels or carriers.'],
    ], 'Pure bilayers are permeable mainly to small, non-polar molecules. Same rate means no protein is involved.', 'Selective permeability of the bilayer'),
    mc('concept', 'Why does water cross membranes faster than expected for a polar molecule?', [
      ['Aquaporin channel proteins let water through', 'Correct.'],
      ['Water is non-polar', 'Water is strongly polar.'],
      ['Water is pumped by ATP', 'Water moves passively by osmosis.'],
      ['Phospholipid tails are polar', 'The tails are hydrophobic.'],
    ], 'A little water slips through the bilayer, but most moves through aquaporins.', 'Aquaporins', 1),
  ],
  'bio-u2-2-6': [
    mc('transfer', 'A nerve cell is cooled so its metabolism slows. Over time, Na⁺ inside slowly rises. Why?', [
      ['The Na⁺/K⁺ pump slows, but Na⁺ keeps leaking in down its gradient', 'Correct: active transport needs ATP; passive leakage does not.'],
      ['Cold opens all sodium channels', 'Cold slows processes; it does not open channels.'],
      ['Na⁺ diffuses against its gradient', 'Diffusion always goes down a gradient.'],
      ['Cold makes the membrane fully permeable', 'The membrane becomes less fluid, not fully permeable.'],
    ], 'Gradients are maintained by ATP-driven pumps balancing constant leaks. Less ATP, the gradient runs down.', 'Active vs passive transport'),
    mc('concept', 'Which process moves material out of a cell in vesicles?', [
      ['Exocytosis', 'Correct.'],
      ['Endocytosis', 'Endocytosis brings material in.'],
      ['Osmosis', 'Osmosis moves water, not vesicles.'],
      ['Facilitated diffusion', 'This uses channels or carriers, not vesicles.'],
    ], 'Vesicles fuse with the plasma membrane and release their contents.', 'Bulk transport', 1),
  ],
  'bio-u2-2-7': [
    mc('application', 'Neurons open voltage-gated K⁺ channels. Which way do K⁺ ions move, and what powers them?', [
      ['Out of the cell, powered by their concentration gradient', 'Correct: K⁺ is concentrated inside, so it flows out passively.'],
      ['Into the cell, powered by ATP', 'Channels do not use ATP.'],
      ['Out of the cell, powered by ATP', 'Channels are passive.'],
      ['Into the cell against the gradient', 'Channels only allow movement down gradients.'],
    ], 'Channels open a path; the gradient decides the direction.', 'Channels are passive'),
    mc('concept', 'How does a carrier protein differ from a channel protein?', [
      ['A carrier binds its solute and changes shape; a channel forms an open pore', 'Correct: this is why carriers can saturate more easily.'],
      ['Carriers always use ATP', 'Facilitated-diffusion carriers like GLUT do not.'],
      ['Channels move solutes against gradients', 'Channels are passive.'],
      ['Carriers are found only in the nucleus', 'They are found in membranes throughout the cell.'],
    ], 'Carriers cycle through shapes; channels let many ions through per second.', 'Carrier vs channel', 1),
  ],
  'bio-u2-2-8': [
    mc('concept', 'A freshwater protist pumps water out with a contractile vacuole. Why does it need to?', [
      ['Its cytoplasm is hypertonic to the pond water, so water keeps entering by osmosis', 'Correct.'],
      ['Pond water is hypertonic to it', 'Then water would leave, not enter.'],
      ['It needs to expel salt', 'The vacuole expels mostly water.'],
      ['It has a cell wall that pushes water out', 'Many protists lack walls; the vacuole does the work.'],
    ], 'Water moves to the more concentrated side. Without bailing, the cell would burst.', 'Osmoregulation in freshwater'),
    nq('application', 'A 0.2 M NaCl solution at 22 °C (295 K). Using ψs = −iCRT with R = 0.00831 L·MPa/(mol·K) and i = 2, what is ψs? (2 decimal places, MPa)', -0.98, 0.02, 'ψs = −(2)(0.2)(0.00831)(295) ≈ −0.98 MPa.', 'Solute potential', 'MPa'),
  ],
  'bio-u2-2-9': [
    mc('interpretation', 'A cell takes up an amino acid even when the amino acid is already more concentrated inside. Uptake stops when a drug blocks ATP synthesis. What kind of transport is this?', [
      ['Active transport', 'Correct: movement against a gradient that depends on ATP.'],
      ['Simple diffusion', 'Diffusion runs down gradients and needs no ATP.'],
      ['Facilitated diffusion', 'Facilitated diffusion is passive.'],
      ['Osmosis', 'Osmosis moves water.'],
    ], 'Against the gradient plus energy dependence means active (primary or secondary) transport.', 'Identifying active transport from data'),
    mc('transfer', 'Proton pumps in a plant root cell pump H⁺ out. How does this help the root take up nitrate (NO₃⁻)?', [
      ['The H⁺ gradient drives an H⁺/NO₃⁻ cotransporter, bringing nitrate in with H⁺', 'Correct: secondary active transport.'],
      ['H⁺ ions neutralise nitrate outside', 'Neutralising does not move it in.'],
      ['The pump moves nitrate directly', 'The pump moves H⁺ only.'],
      ['Nitrate diffuses in freely through the lipid bilayer', 'Charged ions cannot cross the bilayer freely.'],
    ], 'Primary pumps build a gradient; cotransporters spend it to move other solutes uphill.', 'Secondary active transport'),
  ],
  'bio-u2-2-10': [
    mc('transfer', 'A toxin makes lysosome membranes leaky. Why is this dangerous to the cell?', [
      ['Hydrolytic enzymes leak into the cytosol and can digest cell components', 'Correct: compartments keep destructive enzymes apart.'],
      ['The cell loses all its DNA', 'Lysosomes do not hold DNA.'],
      ['Protein synthesis increases out of control', 'Leaking lysosomes do not boost translation.'],
      ['The cell cannot do glycolysis', 'Glycolysis is in the cytosol and does not need lysosomes.'],
    ], 'Compartmentalisation separates incompatible reactions. Even at pH 7.2, a large leak causes damage.', 'Compartments separate reactions'),
    mc('concept', 'What is one advantage of membrane-bound compartments in eukaryotic cells?', [
      ['They allow different conditions (pH, enzymes) for different reactions at the same time', 'Correct.'],
      ['They make the cell smaller', 'Eukaryotic cells are usually larger.'],
      ['They remove the need for a plasma membrane', 'All cells need a plasma membrane.'],
      ['They stop all diffusion inside the cell', 'Diffusion still happens within compartments.'],
    ], 'Compartments increase efficiency by concentrating reactants and keeping conditions specialised.', 'Benefits of compartmentalisation', 1),
  ],
  'bio-u2-2-11': [
    mc('application', 'Antibiotics that block bacterial ribosomes can have side effects on human mitochondria. Why?', [
      ['Mitochondrial ribosomes resemble bacterial ribosomes, reflecting their bacterial ancestry', 'Correct.'],
      ['Mitochondria are made of bacterial cell walls', 'Mitochondria have no cell wall.'],
      ['Human cytosolic ribosomes are identical to bacterial ones', 'They differ; that is why the drugs are mostly selective.'],
      ['Mitochondria contain the cell’s nucleus', 'The nucleus is separate.'],
    ], 'Endosymbiosis: mitochondria descend from bacteria, so they kept prokaryote-like ribosomes.', 'Evidence for endosymbiosis'),
    mc('concept', 'According to endosymbiotic theory, where did chloroplasts come from?', [
      ['A photosynthetic cyanobacterium engulfed by an early eukaryote', 'Correct.'],
      ['Infolding of the plasma membrane', 'That explains the ER and nuclear envelope.'],
      ['A virus that carried photosynthesis genes', 'There is no evidence for this.'],
      ['Mitochondria that changed shape', 'Chloroplasts and mitochondria have separate origins.'],
    ], 'Chloroplasts have their own circular DNA, 70S ribosomes and a double membrane, like cyanobacteria.', 'Origin of chloroplasts', 1),
  ],
  'bio-u3-3-1': [
    mc('application', 'A drug has a shape very similar to an enzyme’s substrate. How is it most likely to act?', [
      ['As a competitive inhibitor, binding the active site', 'Correct: similar shape lets it occupy the active site.'],
      ['As a coenzyme that speeds the reaction', 'Coenzymes help catalysis; they are not substrate look-alikes.'],
      ['By breaking the enzyme’s peptide bonds', 'Inhibitors usually do not destroy the enzyme.'],
      ['By raising the activation energy of all reactions', 'It affects only the enzyme it binds.'],
    ], 'Shape complementarity: a mimic competes for the same site.', 'Active site shape and specificity'),
    mc('concept', 'Which describes the induced-fit model?', [
      ['The active site changes shape slightly as the substrate binds, fitting more tightly', 'Correct.'],
      ['The substrate changes into the enzyme', 'Enzymes are not consumed or converted.'],
      ['Any substrate can bind any enzyme', 'Enzymes are specific.'],
      ['The enzyme is permanently changed after one reaction', 'Enzymes are reused.'],
    ], 'Binding strains bonds in the substrate and helps reach the transition state.', 'Induced fit', 1),
  ],
  'bio-u3-3-4': [
    mc('interpretation', 'A reaction has ΔG = +14 kJ/mol. It is coupled to ATP hydrolysis (ΔG = −30.5 kJ/mol). What is the overall ΔG, and will it proceed?', [
      ['−16.5 kJ/mol; yes, the coupled reaction is spontaneous', 'Correct: the negative total drives it.'],
      ['+44.5 kJ/mol; no', 'The signs must be added, not the magnitudes.'],
      ['+14 kJ/mol; no, ATP does not change ΔG', 'Coupling adds the free-energy changes.'],
      ['−30.5 kJ/mol; yes', 'The +14 must be included.'],
    ], 'ΔG values of coupled reactions add: 14 + (−30.5) = −16.5 kJ/mol.', 'Energy coupling'),
    mc('concept', 'Why must organisms take in energy continuously?', [
      ['Every energy transfer loses some energy as heat, so order can only be kept with constant input', 'Correct: the second law of thermodynamics.'],
      ['Energy is destroyed in reactions', 'Energy is conserved; it becomes less usable.'],
      ['ATP is stored for years', 'ATP is used and regenerated within seconds.'],
      ['Cells create energy from nothing', 'Energy cannot be created.'],
    ], 'Life is a local decrease in entropy paid for by energy flow.', 'Thermodynamics of life', 1),
  ],
  'bio-u3-3-5': [
    mc('application', 'A plant is kept in light but with no CO₂. Which product would build up first?', [
      ['ATP and NADPH from the light reactions', 'Correct: without CO₂, the Calvin cycle stops using them.'],
      ['Glucose', 'Glucose needs CO₂ fixation.'],
      ['G3P', 'G3P is made only when CO₂ is fixed.'],
      ['CO₂', 'There is no CO₂ to build up.'],
    ], 'The light reactions keep making ATP and NADPH until NADP⁺ runs out; the cycle that spends them is stalled.', 'Link between light reactions and Calvin cycle'),
    mc('concept', 'Where does the O₂ released in photosynthesis come from?', [
      ['Splitting water at photosystem II', 'Correct.'],
      ['Splitting CO₂ in the Calvin cycle', 'Isotope experiments show the oxygen comes from water.'],
      ['Breaking down glucose', 'That is respiration.'],
      ['ATP synthase', 'ATP synthase makes ATP.'],
    ], 'Photolysis of water replaces electrons lost by PSII and releases O₂.', 'Photolysis', 1),
  ],
  'bio-u3-3-6': [
    mc('transfer', 'A poison makes the inner mitochondrial membrane permeable to H⁺. What happens to O₂ use and ATP production?', [
      ['O₂ use continues or rises, but ATP production falls, and energy is lost as heat', 'Correct: the chain still runs, but the gradient leaks away.'],
      ['Both O₂ use and ATP production stop', 'Electron transport is not blocked, only uncoupled.'],
      ['ATP production rises', 'ATP synthase needs the H⁺ gradient.'],
      ['Glycolysis stops immediately', 'Glycolysis may speed up to compensate.'],
    ], 'Uncouplers separate electron transport from ATP synthesis. The danger is overheating and energy failure.', 'Chemiosmosis and uncoupling'),
    mc('interpretation', 'Yeast in a sealed flask make CO₂ fast at first, then the rate drops though sugar remains. Ethanol is detected. What best explains this?', [
      ['Oxygen ran out, so yeast switched to fermentation, which yields far less ATP per glucose', 'Correct.'],
      ['Yeast stopped needing energy', 'Living cells always need ATP.'],
      ['Ethanol is made only in aerobic respiration', 'Ethanol is a fermentation product.'],
      ['The yeast started photosynthesising', 'Yeast are fungi and cannot photosynthesise.'],
    ], 'Without O₂, the ETC stops; NAD⁺ is regenerated by fermentation, giving only 2 ATP per glucose.', 'Aerobic vs anaerobic metabolism'),
  ],
  'bio-u3-3-7': [
    mc('interpretation', 'Hummingbirds have far more mitochondria per muscle cell than chickens. What is the most likely link to fitness?', [
      ['Hovering flight needs fast ATP supply; more mitochondria support this', 'Correct: molecular variation matching lifestyle.'],
      ['Chickens do not respire', 'All animals respire.'],
      ['More mitochondria make birds heavier, which helps flying', 'Extra mass does not help flight.'],
      ['Mitochondria store oxygen', 'Myoglobin stores oxygen; mitochondria use it.'],
    ], 'Cellular energy machinery is tuned by selection to an organism’s energy needs.', 'Variation in energy metabolism and fitness'),
    mc('transfer', 'Some plants in hot, dry places use C₄ or CAM photosynthesis instead of only C₃. How does this affect fitness there?', [
      ['They lose less water and avoid photorespiration, so they grow better in heat and drought', 'Correct.'],
      ['They make more oxygen, poisoning competitors', 'This is not how they gain an advantage.'],
      ['They do not need light', 'All three types need light.'],
      ['They store more DNA', 'DNA content is unrelated.'],
    ], 'Different molecular strategies suit different environments, increasing survival and reproduction there.', 'Metabolic variation and environment'),
  ],
  'bio-u4-4-1': [
    mc('application', 'Neurotransmitter released by a neuron travels across a tiny gap to the next cell. What type of signalling is this?', [
      ['Synaptic signalling, a form of local signalling', 'Correct.'],
      ['Endocrine signalling', 'Endocrine signals travel in the blood over long distances.'],
      ['Direct contact through gap junctions', 'Gap junctions pass ions directly, without a released signal.'],
      ['Autocrine signalling', 'Autocrine signals act on the cell that released them.'],
    ], 'Neurotransmitters diffuse only across the synaptic cleft.', 'Types of cell signalling', 1),
    mc('transfer', 'Some cancer cells release growth factors that bind receptors on themselves, driving their own division. What type of signalling is this?', [
      ['Autocrine signalling', 'Correct: the signal acts on the cell that made it.'],
      ['Endocrine signalling', 'No blood transport is involved.'],
      ['Paracrine signalling', 'Paracrine signals act on nearby, different cells.'],
      ['Contact-dependent signalling', 'Here the signal is secreted, not displayed on the surface.'],
    ], 'Self-stimulation removes the need for external growth signals, a common cancer trick.', 'Autocrine signalling'),
  ],
  'bio-u4-4-2': [
    mc('concept', 'What are the three stages of cell signalling, in order?', [
      ['Reception, transduction, response', 'Correct.'],
      ['Response, reception, transduction', 'The signal must be received first.'],
      ['Transduction, response, reception', 'Reception comes first.'],
      ['Transcription, translation, response', 'These are gene-expression steps.'],
    ], 'A receptor binds the ligand, a relay converts it, and the cell responds.', 'Stages of signalling', 1),
    mc('application', 'A water-soluble hormone cannot enter a cell. How does it still change the cell’s behaviour?', [
      ['It binds a surface receptor that starts an internal relay', 'Correct.'],
      ['It diffuses through the bilayer', 'Polar hormones cannot cross the bilayer.'],
      ['It is engulfed and then binds DNA directly', 'Most act from outside via membrane receptors.'],
      ['It has no effect unless injected into the cell', 'Signal transduction lets it act from outside.'],
    ], 'Membrane receptors pass the message inside through second messengers or kinases.', 'Membrane receptors'),
  ],
  'bio-u4-4-3': [
    mc('interpretation', 'Cholera toxin locks a G protein in its active (GTP-bound) state. Which outcome do you expect?', [
      ['cAMP stays high, so the downstream response continues without the signal', 'Correct: intestinal cells keep pumping ions and water out.'],
      ['cAMP drops to zero', 'Active G proteins stimulate adenylyl cyclase.'],
      ['The receptor is destroyed', 'The toxin acts on the G protein.'],
      ['No change, because G proteins are not part of the pathway', 'G proteins link GPCRs to adenylyl cyclase.'],
    ], 'A pathway that cannot be switched off keeps responding; here, severe diarrhoea.', 'Turning signalling off matters'),
    mc('concept', 'What does a protein kinase do in a signalling cascade?', [
      ['Adds phosphate groups to proteins, changing their activity', 'Correct.'],
      ['Removes phosphate groups', 'That is a phosphatase.'],
      ['Makes cAMP', 'Adenylyl cyclase does that.'],
      ['Copies DNA', 'That is DNA polymerase.'],
    ], 'Phosphorylation switches the next protein on or off, relaying the signal.', 'Phosphorylation cascades', 1),
  ],
  'bio-u4-4-4': [
    mc('transfer', 'A person has a mutation that removes the insulin receptor’s ability to bind insulin. Insulin levels are high. What is their blood glucose like?', [
      ['High, because cells cannot respond to the insulin present', 'Correct: the signal exists but is not received.'],
      ['Low, because insulin is high', 'Insulin can only act through its receptor.'],
      ['Normal, because the liver compensates fully', 'Without receptors, the liver also cannot respond.'],
      ['Zero', 'Blood glucose cannot be zero in a living person.'],
    ], 'A change in reception breaks the pathway as surely as missing signal does.', 'Pathway defects and disease'),
    mc('interpretation', 'Two cell lines differ only in one protein of a pathway. Line A responds to a growth factor; line B divides even without it. Which change in B is most likely?', [
      ['A pathway protein that is stuck "on"', 'Correct: constitutive activation mimics constant signal.'],
      ['A missing receptor', 'A missing receptor would stop the response, not cause it without signal.'],
      ['More growth factor in the dish', 'B divides even with none.'],
      ['A broken kinase that cannot be activated', 'That would block division.'],
    ], 'Gain-of-function mutations in relay proteins cause signal-independent responses.', 'Mutations in signalling pathways'),
  ],
  'bio-u4-4-5': [
    mc('interpretation', 'During childbirth, oxytocin causes contractions, which push the baby and trigger more oxytocin. What kind of loop is this, and how does it end?', [
      ['Positive feedback; it ends when the baby is born and the stimulus stops', 'Correct.'],
      ['Negative feedback; it ends when oxytocin is too low', 'The response amplifies, not reduces, the stimulus.'],
      ['Positive feedback; it never ends', 'Removing the stimulus ends it.'],
      ['Negative feedback; it keeps contractions constant', 'Contractions intensify over time.'],
    ], 'Positive feedback amplifies until an outside event stops it.', 'Positive feedback'),
    mc('application', 'Body temperature rises during exercise. Which response is part of negative feedback?', [
      ['Sweating and widening skin blood vessels to lose heat', 'Correct: the response opposes the change.'],
      ['Shivering', 'Shivering produces heat.'],
      ['Narrowing skin blood vessels', 'That conserves heat.'],
      ['Raising metabolic rate', 'That adds heat.'],
    ], 'Negative feedback returns a variable to its set point.', 'Thermoregulation as negative feedback', 1),
  ],
  'bio-u4-4-6': [
    mc('interpretation', 'In a root-tip slide, 80 of 100 cells are in interphase. If the cycle takes 20 hours, roughly how long is interphase?', [
      ['16 hours', 'Correct: 80% of 20 h.'],
      ['4 hours', 'That is the time for mitosis (20%).'],
      ['8 hours', 'Check the proportion: 80 of 100.'],
      ['20 hours', 'Some time is spent in mitosis.'],
    ], 'Fraction of cells in a phase ≈ fraction of time spent in it.', 'Estimating phase length from counts'),
    mc('concept', 'What happens in the S phase?', [
      ['DNA is replicated', 'Correct.'],
      ['The cell divides its cytoplasm', 'That is cytokinesis.'],
      ['Chromosomes line up at the middle', 'That is metaphase.'],
      ['The nuclear envelope breaks down', 'That happens in prophase.'],
    ], 'S = synthesis of DNA, producing sister chromatids.', 'Phases of the cell cycle', 1),
  ],
  'bio-u4-4-7': [
    mc('concept', 'What does the spindle (M) checkpoint check?', [
      ['That every chromosome is attached to spindle fibres before anaphase', 'Correct.'],
      ['That DNA has been replicated', 'That is checked at G₂.'],
      ['That the cell is big enough to enter S phase', 'That is the G₁ checkpoint.'],
      ['That the nucleus has dissolved', 'This is not a checkpoint criterion.'],
    ], 'It prevents unequal separation of chromosomes.', 'Cell-cycle checkpoints', 1),
    mc('transfer', 'Normal cells in a dish stop dividing when they touch each other; cancer cells pile up. What property have the cancer cells lost?', [
      ['Density-dependent inhibition (contact inhibition)', 'Correct.'],
      ['The ability to replicate DNA', 'They replicate DNA very actively.'],
      ['Their nucleus', 'Cancer cells still have nuclei.'],
      ['The ability to make ATP', 'They still make ATP.'],
    ], 'Cancer cells ignore external stop signals and checkpoint controls.', 'Loss of cell-cycle control in cancer'),
  ],
};
