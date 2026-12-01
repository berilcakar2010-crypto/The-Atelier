import type { BenchSpec } from '../types';
import { curve, fmt, match, order, pick, sort, tune } from './helpers';

/** One bench per AP Biology topic. */
export const BIO_BENCHES: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'bio-u1-1-1',
    title: 'Water Bench',
    intro: 'Explain water\'s odd behaviour from one idea: polar molecules that hydrogen-bond.',
    rounds: [
      match('Match each property of water to the observation it explains.', [
        ['Cohesion', 'Water columns hold together in xylem'],
        ['Adhesion', 'Water climbs a narrow glass tube'],
        ['High specific heat', 'Coastal climates stay mild'],
        ['High heat of vaporisation', 'Sweating cools the body'],
        ['Ice is less dense than liquid water', 'Lakes freeze from the top down'],
      ], 'Every one of these comes from hydrogen bonds between polar water molecules: making or breaking them absorbs energy, and they hold molecules to each other and to charged surfaces.'),
      sort('Which substances dissolve readily in water?', ['Hydrophilic', 'Hydrophobic'], [
        ['Table salt (NaCl)', 0], ['Glucose', 0], ['Olive oil', 1], ['Amino acid with a charged R group', 0], ['Wax', 1], ['Fatty acid tail', 1],
      ], 'Polar and charged substances are surrounded by water\'s partial charges; non-polar hydrocarbons are not, so they cluster together.'),
      pick('Which bonds are hydrogen bonds?', [
        ['Between O of one water molecule and H of another', true], ['Between O and H inside one water molecule', false], ['Between base pairs A–T in DNA', true], ['Between Na⁺ and Cl⁻ in a crystal', false],
      ], 'Inside a water molecule O–H is a polar covalent bond. Hydrogen bonds are the weaker attractions between a partially positive H and a partially negative O or N on another molecule (or another part of a large molecule).'),
    ],
  },
  {
    id: 'bio-u1-1-2',
    title: 'Elements of Life Bench',
    intro: 'Track carbon, nitrogen and phosphorus into the molecules that need them.',
    rounds: [
      sort('Which element must a cell take in to build each molecule? (Pick the element that is distinctive.)', ['Nitrogen', 'Phosphorus', 'Neither (C, H, O only)'], [
        ['Amino acids', 0], ['Phospholipids', 1], ['ATP', 1], ['Glucose', 2], ['Fatty acids', 2], ['DNA bases', 0],
      ], 'Proteins and nucleic acids need N; nucleic acids, ATP and phospholipids need P; carbohydrates and fatty acids are built from C, H and O.'),
      order('Order the levels of organisation from smallest to largest.', ['Atom', 'Molecule', 'Macromolecule', 'Organelle', 'Cell'], 'Atoms bond into molecules, which polymerise into macromolecules that make up organelles inside cells.'),
      pick('Why is carbon the backbone of biological molecules?', [
        ['It forms four covalent bonds', true], ['It can form long chains and rings', true], ['It is the most abundant element in the universe', false], ['It is a metal', false],
      ], 'Four bonding sites let carbon build chains, branches and rings: the variety of shapes life needs.'),
    ],
  },
  {
    id: 'bio-u1-1-3',
    title: 'Build and Break Bench',
    intro: 'Join monomers by removing water, split polymers by adding it back.',
    rounds: [
      match('Match each polymer to its monomer.', [
        ['Protein', 'Amino acid'], ['Starch', 'Glucose'], ['DNA', 'Nucleotide'], ['Triglyceride', 'Glycerol + 3 fatty acids'],
      ], 'Each macromolecule class has its own building block; lipids are not true polymers but are still built by dehydration.'),
      sort('Is water released or used?', ['Dehydration synthesis (water released)', 'Hydrolysis (water used)'], [
        ['Making a peptide bond', 0], ['Digesting starch to glucose', 1], ['Building DNA from nucleotides', 0], ['Breaking down a triglyceride', 1], ['Forming a glycosidic bond', 0],
      ], 'Bonds between monomers form by removing –OH and –H as water; hydrolysis reverses this by adding water across the bond.'),
      tune({
        prompt: 'A protein is built from $n$ amino acids in one chain. Set $n$ so that exactly **149** water molecules are released.',
        control: { label: 'Amino acids in the chain', min: 2, max: 300, step: 1, start: 20 },
        value: (n) => n - 1,
        target: 149,
        tolerance: 0.5,
        readout: (n) => `Peptide bonds: ${n - 1}`,
        reveal: (n) => `With ${n} amino acids there are ${n - 1} peptide bonds, so ${n - 1} water molecules were released. You need 150.`,
        why: 'A chain of n monomers has n − 1 bonds, and each bond releases one water molecule.',
      }),
    ],
  },
  {
    id: 'bio-u1-1-4',
    title: 'Macromolecule Properties Bench',
    intro: 'Sort molecules by the properties that come from their monomers.',
    rounds: [
      sort('Classify each molecule.', ['Carbohydrate', 'Lipid', 'Protein', 'Nucleic acid'], [
        ['Cellulose', 0], ['Glycogen', 0], ['Phospholipid', 1], ['Cholesterol', 1], ['Hemoglobin', 2], ['Enzyme', 2], ['mRNA', 3], ['DNA', 3],
      ], 'Carbohydrates store energy and build walls; lipids form membranes and signals; proteins do most cellular work; nucleic acids store and transmit information.'),
      pick('Which molecules have directionality (two different ends)?', [
        ['DNA strand (5′ and 3′ ends)', true], ['Polypeptide (N- and C-terminus)', true], ['Water', false], ['Triglyceride', false],
      ], 'Nucleic acids and proteins are built by adding monomers to one end, so the two ends differ.'),
      match('Match the feature to its effect.', [
        ['Saturated fatty acid', 'Straight tails, solid at room temperature'], ['Unsaturated fatty acid', 'Kinked tails, liquid at room temperature'], ['Phospholipid', 'Polar head, non-polar tails: forms bilayers'],
      ], 'Double bonds put kinks in fatty acid tails, so they pack loosely; amphipathic phospholipids self-assemble into bilayers in water.'),
    ],
  },
  {
    id: 'bio-u1-1-5',
    title: 'Protein Folding Bench',
    intro: 'Fold a protein level by level and see what breaks when one amino acid changes.',
    rounds: [
      order('Order the levels of protein structure.', ['Primary: amino acid sequence', 'Secondary: α-helices and β-sheets (backbone H-bonds)', 'Tertiary: 3-D fold from R-group interactions', 'Quaternary: several polypeptides together'], 'Each level depends on the one before: the sequence determines which backbone patterns and R-group interactions are possible.'),
      match('Match the interaction to the level that depends on it.', [
        ['Peptide bonds', 'Primary'], ['H-bonds between backbone C=O and N–H', 'Secondary'], ['Disulfide bridges between R groups', 'Tertiary'], ['Subunits held together', 'Quaternary'],
      ], 'Secondary structure uses only the backbone; tertiary structure uses side chains.'),
      sort('Which R groups would you expect inside a soluble protein, and which on the surface?', ['Buried inside', 'On the surface'], [
        ['Leucine (non-polar)', 0], ['Lysine (charged)', 1], ['Valine (non-polar)', 0], ['Serine (polar)', 1], ['Phenylalanine (non-polar)', 0], ['Glutamate (charged)', 1],
      ], 'Hydrophobic side chains are pushed away from water into the core; polar and charged ones face the water.'),
    ],
  },
  {
    id: 'bio-u1-1-6',
    title: 'Nucleotide Bench',
    intro: 'Pair bases and tell DNA from RNA.',
    rounds: [
      sort('DNA or RNA?', ['DNA only', 'RNA only', 'Both'], [
        ['Deoxyribose sugar', 0], ['Uracil', 2 - 1], ['Thymine', 0], ['Phosphate group', 2], ['Usually double-stranded', 0], ['Ribose sugar', 1], ['Adenine', 2],
      ], 'DNA: deoxyribose, thymine, double helix. RNA: ribose, uracil, usually single-stranded. Both use A, G, C and phosphate.'),
      tune({
        prompt: 'A DNA sample is 22% adenine. Slide to the percentage of **guanine**.',
        control: { label: 'Guanine', min: 0, max: 50, step: 1, start: 10, unit: '%' },
        value: (g) => g,
        target: 28,
        tolerance: 0.5,
        reveal: (g) => `You chose ${g}%. A = T = 22%, so G + C = 56% and G = 28%.`,
        why: 'Chargaff\'s rule: A pairs with T and G with C, so %A = %T and %G = %C.',
      }),
      pick('Which statements about antiparallel strands are true?', [
        ['One strand runs 5′→3′, the other 3′→5′', true], ['Nucleotides are added only to the 3′ end', true], ['Both strands run 5′→3′ in the same direction', false], ['Bases are joined by covalent bonds across the strands', false],
      ], 'The strands run in opposite directions and are held by hydrogen bonds between bases.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'bio-u2-2-1',
    title: 'Organelle Bench',
    intro: 'Match each organelle to its job and decide who has it.',
    rounds: [
      match('Match organelle and function.', [
        ['Ribosome', 'Makes proteins'], ['Rough ER', 'Folds proteins for export'], ['Golgi apparatus', 'Modifies and packages proteins'], ['Lysosome', 'Digests with hydrolytic enzymes'], ['Mitochondrion', 'Cellular respiration'], ['Chloroplast', 'Photosynthesis'],
      ], 'Proteins for export follow ribosome → rough ER → Golgi → vesicle; energy organelles convert energy forms.'),
      sort('Where is it found?', ['Prokaryotes and eukaryotes', 'Eukaryotes only'], [
        ['Ribosomes', 0], ['Plasma membrane', 0], ['Nucleus', 1], ['Mitochondria', 1], ['DNA', 0], ['Endoplasmic reticulum', 1],
      ], 'All cells have a membrane, DNA and ribosomes. Membrane-bound organelles are eukaryotic.'),
      order('Order the path of an exported protein.', ['Ribosome on rough ER', 'Lumen of rough ER', 'Transport vesicle', 'Golgi apparatus', 'Secretory vesicle', 'Plasma membrane (exocytosis)'], 'This is the endomembrane system working as an assembly line.'),
    ],
  },
  {
    id: 'bio-u2-2-2',
    title: 'Structure–Function Bench',
    intro: 'Predict which cells are rich in which organelles.',
    rounds: [
      match('Which cell feature matches the job?', [
        ['Muscle cell', 'Many mitochondria'], ['Pancreatic cell secreting enzymes', 'Extensive rough ER and Golgi'], ['White blood cell', 'Many lysosomes'], ['Leaf palisade cell', 'Many chloroplasts'],
      ], 'Cells invest in the organelles their job needs: energy, secretion, digestion or photosynthesis.'),
      pick('Which features increase surface area for a process?', [
        ['Cristae folding the inner mitochondrial membrane', true], ['Thylakoid stacks in chloroplasts', true], ['Microvilli on intestinal cells', true], ['A single smooth outer membrane', false],
      ], 'Folding membranes increases the area for membrane-bound enzymes and transporters.'),
      sort('Plant or animal cell?', ['Plant cell', 'Animal cell', 'Both'], [
        ['Cell wall', 0], ['Central vacuole', 0], ['Centrioles', 1], ['Mitochondria', 2], ['Chloroplasts', 0], ['Golgi apparatus', 2],
      ], 'Plants add a cell wall, chloroplasts and a large vacuole; both have mitochondria.'),
    ],
  },
  {
    id: 'bio-u2-2-3',
    title: 'Cell Size Bench',
    intro: 'Grow a cube-shaped cell and watch its surface area fall behind its volume.',
    rounds: [
      tune({
        prompt: 'Resize the cube until its **surface-area-to-volume ratio is 1.5 µm⁻¹**.',
        control: { label: 'Side length', min: 1, max: 12, step: 0.5, start: 2, unit: 'µm' },
        value: (s) => 6 / s,
        target: 1.5,
        tolerance: 0.05,
        readout: (s) => `SA = ${fmt(6 * s * s)} µm², V = ${fmt(s ** 3)} µm³`,
        reveal: (s) => `SA:V = 6/s = ${fmt(6 / s, 3)} µm⁻¹ for s = ${s} µm. The target needs s = 4 µm.`,
        plot: { x: [1, 12], y: [0, 6.5], xLabel: 'side (µm)', yLabel: 'SA : V (µm⁻¹)', series: () => [curve((s) => 6 / s, 1, 12)], dots: (s) => [[s, 6 / s]], guides: [1.5] },
        why: 'For a cube SA = 6s² and V = s³, so SA:V = 6/s falls as the cell grows.',
      }),
      sort('Does the change help a cell exchange materials?', ['Helps exchange', 'Hurts exchange'], [
        ['Becoming larger', 1], ['Folding the membrane (microvilli)', 0], ['Becoming flatter', 0], ['Becoming more spherical and bigger', 1], ['Dividing into two', 0],
      ], 'Exchange depends on surface area relative to volume: small, flat or folded cells exchange faster.'),
      pick('Why are cells small?', [
        ['Diffusion is slow over long distances', true], ['Volume grows faster than surface area', true], ['Small cells contain more DNA', false], ['Membranes cannot be more than 10 µm wide', false],
      ], 'As a cell grows, its demand (volume) outpaces its supply route (surface).'),
    ],
  },
  {
    id: 'bio-u2-2-4',
    title: 'Membrane Model Bench',
    intro: 'Assemble the fluid mosaic and place each part.',
    rounds: [
      match('Match membrane component and role.', [
        ['Phospholipids', 'Bilayer, barrier to polar molecules'], ['Cholesterol', 'Buffers fluidity with temperature'], ['Integral proteins', 'Channels and carriers'], ['Glycoproteins', 'Cell recognition'],
      ], 'The membrane is a mosaic of proteins drifting in a fluid lipid bilayer.'),
      sort('Where does each part sit?', ['Faces water', 'Inside the bilayer'], [
        ['Phosphate heads', 0], ['Fatty acid tails', 1], ['Carbohydrate chains', 0], ['Non-polar section of a channel protein', 1], ['Polar section of a channel protein', 0],
      ], 'Hydrophilic parts face cytosol or extracellular fluid; hydrophobic parts are buried.'),
      pick('What makes a membrane more fluid?', [
        ['More unsaturated fatty acids', true], ['Higher temperature', true], ['More saturated fatty acids', false], ['Lower temperature', false],
      ], 'Kinked tails and more heat both reduce packing between phospholipids.'),
    ],
  },
  {
    id: 'bio-u2-2-5',
    title: 'Permeability Bench',
    intro: 'Decide what slips through the bilayer unaided.',
    rounds: [
      sort('Can it cross a pure phospholipid bilayer easily?', ['Crosses easily', 'Needs a protein'], [
        ['O₂', 0], ['CO₂', 0], ['Glucose', 1], ['Na⁺', 1], ['Steroid hormone', 0], ['Water (in bulk)', 1], ['Amino acid', 1],
      ], 'Small non-polar molecules dissolve through the hydrophobic core; ions and large polar molecules need channels or carriers. Water trickles through slowly but moves fast via aquaporins.'),
      order('Rank from most to least permeable through a bare bilayer.', ['O₂', 'Ethanol (small, slightly polar)', 'Glucose', 'K⁺'], 'Permeability falls with size and especially with charge.'),
      pick('What does selective permeability allow a cell to do?', [
        ['Keep internal concentrations different from outside', true], ['Control what enters and leaves', true], ['Stop all water movement', false], ['Make every molecule cross at the same rate', false],
      ], 'Selective permeability is how a cell maintains its internal environment.'),
    ],
  },
  {
    id: 'bio-u2-2-6',
    title: 'Transport Bench',
    intro: 'Sort transport into passive and active, then watch diffusion level out.',
    rounds: [
      sort('Passive or active?', ['Passive (no ATP)', 'Active (energy used)'], [
        ['Simple diffusion of O₂', 0], ['Na⁺/K⁺ pump', 1], ['Osmosis', 0], ['Facilitated diffusion of glucose', 0], ['Endocytosis', 1], ['Proton pump', 1],
      ], 'Passive transport moves down a gradient; active transport moves against it or moves bulk material and needs energy.'),
      tune({
        prompt: 'Two compartments start at 10 mM and 2 mM. Run diffusion until the **difference is under 1 mM**: set the time.',
        control: { label: 'Time', min: 0, max: 60, step: 1, start: 0, unit: 's' },
        value: (t) => (8 * Math.exp(-t / 10) < 1 ? 1 : 0),
        target: 1,
        tolerance: 0.01,
        readout: (t) => `Left ${fmt(6 + 4 * Math.exp(-t / 10))} mM · right ${fmt(6 - 4 * Math.exp(-t / 10))} mM`,
        reveal: (t) => `At ${t} s the difference is ${fmt(8 * Math.exp(-t / 10))} mM. It drops below 1 mM after about 21 s.`,
        plot: { x: [0, 60], y: [0, 11], xLabel: 'time (s)', yLabel: 'concentration (mM)', series: () => [curve((t) => 6 + 4 * Math.exp(-t / 10), 0, 60), curve((t) => 6 - 4 * Math.exp(-t / 10), 0, 60)], dots: (t) => [[t, 6 + 4 * Math.exp(-t / 10)], [t, 6 - 4 * Math.exp(-t / 10)]] },
        why: 'Net diffusion is proportional to the concentration difference, so it slows as the gradient shrinks and approaches equilibrium (≈6 mM each side).',
      }),
      pick('At equilibrium…', [
        ['Molecules still move in both directions', true], ['There is no net movement', true], ['All movement stops', false], ['Concentration is higher on one side', false],
      ], 'Equilibrium is dynamic: equal flow both ways.'),
    ],
  },
  {
    id: 'bio-u2-2-7',
    title: 'Channels and Carriers Bench',
    intro: 'Watch a carrier protein saturate.',
    rounds: [
      tune({
        prompt: 'Glucose enters by facilitated diffusion through carriers ($V_{max}$ = 100, $K_m$ = 2 mM). Find the outside concentration where uptake reaches **90** units.',
        control: { label: '[glucose] outside', min: 0, max: 40, step: 0.5, start: 2, unit: 'mM' },
        value: (c) => (100 * c) / (2 + c),
        target: 90,
        tolerance: 1.5,
        reveal: (c) => `Rate = ${fmt((100 * c) / (2 + c), 1)} at ${c} mM. 90 needs 18 mM: carriers are almost saturated.`,
        plot: { x: [0, 40], y: [0, 105], xLabel: '[glucose] (mM)', yLabel: 'uptake rate', series: () => [curve((c) => (100 * c) / (2 + c), 0, 40), curve((c) => 2 * c, 0, 40)], dots: (c) => [[c, (100 * c) / (2 + c)]], guides: [90] },
        why: 'Carrier-mediated transport levels off when every carrier is busy; simple diffusion (dashed) keeps rising in proportion to concentration.',
      }),
      match('Match the protein to how it works.', [
        ['Aquaporin', 'Channel for water'], ['Gated ion channel', 'Opens in response to a signal'], ['GLUT carrier', 'Changes shape to move glucose'],
      ], 'Channels form pores; carriers bind and change shape.'),
      pick('Facilitated diffusion…', [
        ['Moves molecules down their gradient', true], ['Uses membrane proteins', true], ['Uses ATP directly', false], ['Can move ions against their gradient', false],
      ], 'It is passive: the protein only provides a path.'),
    ],
  },
  {
    id: 'bio-u2-2-8',
    title: 'Tonicity Bench',
    intro: 'Drop cells into solutions and predict what happens.',
    rounds: [
      sort('Animal cell (red blood cell) in each solution:', ['Swells / bursts', 'No net change', 'Shrinks'], [
        ['Distilled water', 0], ['0.9% saline (isotonic)', 1], ['Sea water', 2], ['Solution with fewer solutes than the cell', 0], ['Concentrated sugar solution', 2],
      ], 'Water moves toward the side with more solute (lower water potential).'),
      tune({
        prompt: 'Find the sucrose molarity that is **isotonic** with potato cells ($\\psi_{cell}$ = −7.35 bar, 22 °C). $\\psi_s = -iCRT$ with $i$ = 1, $R$ = 0.0831.',
        control: { label: 'Sucrose', min: 0, max: 0.8, step: 0.01, start: 0.1, unit: 'M' },
        value: (c) => -c * 0.0831 * 295,
        target: -7.35,
        tolerance: 0.3,
        readout: (c) => `ψs = ${fmt(-c * 0.0831 * 295)} bar`,
        reveal: (c) => `At ${c} M, ψs = ${fmt(-c * 0.0831 * 295)} bar. Isotonic is about 0.30 M.`,
        why: 'No net water movement occurs when the solution\'s water potential equals the cell\'s.',
      }),
      pick('A plant cell in pure water…', [
        ['Becomes turgid', true], ['Is protected from bursting by its cell wall', true], ['Plasmolyses', false], ['Loses water', false],
      ], 'Water enters until wall pressure balances solute potential.'),
    ],
  },
  {
    id: 'bio-u2-2-9',
    title: 'Mechanisms of Transport Bench',
    intro: 'Choose how each cargo crosses the membrane.',
    rounds: [
      match('Match cargo and mechanism.', [
        ['A bacterium eaten by a macrophage', 'Phagocytosis'], ['LDL particles bound to receptors', 'Receptor-mediated endocytosis'], ['Insulin leaving a pancreatic cell', 'Exocytosis'], ['Na⁺ out, K⁺ in', 'Na⁺/K⁺-ATPase'], ['Glucose in with Na⁺', 'Cotransport'],
      ], 'Bulk transport uses vesicles; pumps and cotransporters move ions and small molecules.'),
      order('Order the Na⁺/K⁺ pump cycle.', ['3 Na⁺ bind inside', 'ATP phosphorylates the pump', 'Pump changes shape; Na⁺ released outside', '2 K⁺ bind outside', 'Phosphate leaves; pump returns; K⁺ released inside'], 'Phosphorylation and dephosphorylation switch the pump between its two shapes.'),
      pick('Cotransport of glucose with Na⁺ is powered by…', [
        ['The Na⁺ gradient made by the Na⁺/K⁺ pump', true], ['ATP used indirectly', true], ['Glucose diffusing down its gradient', false], ['Osmosis', false],
      ], 'Secondary active transport spends a gradient that ATP built.'),
    ],
  },
  {
    id: 'bio-u2-2-10',
    title: 'Compartments Bench',
    intro: 'See why membranes inside cells make chemistry efficient.',
    rounds: [
      pick('Benefits of compartmentalisation:', [
        ['Incompatible reactions can run at once', true], ['Enzymes and substrates are concentrated', true], ['Membranes provide surfaces for enzyme chains', true], ['The cell no longer needs a plasma membrane', false],
      ], 'Lysosomal enzymes at pH 5 would wreck the cytosol; separate rooms let each process have its own conditions.'),
      match('Match compartment and condition.', [
        ['Lysosome', 'Acidic pH ≈ 5'], ['Mitochondrial intermembrane space', 'High H⁺ concentration'], ['Thylakoid lumen', 'H⁺ pumped in by light reactions'], ['Nucleus', 'DNA kept apart from ribosomes'],
      ], 'Gradients across inner membranes are how mitochondria and chloroplasts make ATP.'),
      sort('Prokaryote or eukaryote strategy?', ['Prokaryote', 'Eukaryote'], [
        ['Reactions on the plasma membrane', 0], ['Internal membrane-bound organelles', 1], ['Nucleoid region with no membrane', 0], ['Nuclear envelope', 1],
      ], 'Prokaryotes use their plasma membrane for processes eukaryotes place inside organelles.'),
    ],
  },
  {
    id: 'bio-u2-2-11',
    title: 'Endosymbiosis Bench',
    intro: 'Collect the evidence that mitochondria and chloroplasts were once bacteria.',
    rounds: [
      pick('Which observations support endosymbiosis?', [
        ['Mitochondria have their own circular DNA', true], ['They have bacteria-like 70S ribosomes', true], ['They divide by binary fission', true], ['They have a double membrane', true], ['They make proteins for the whole cell', false],
      ], 'Each feature matches free-living bacteria; the inner membrane is the bacterium\'s own.'),
      order('Order the endosymbiotic events.', ['A host cell engulfs an aerobic bacterium', 'The bacterium survives inside a vesicle', 'Host and symbiont come to depend on each other', 'The symbiont becomes a mitochondrion', 'Some cells later engulf a photosynthetic bacterium (chloroplast)'], 'Mitochondria came first: all eukaryotes have them, only some have chloroplasts.'),
      sort('Which compartment origin?', ['Endosymbiosis', 'Infolding of the plasma membrane'], [
        ['Mitochondrion', 0], ['Chloroplast', 0], ['Endoplasmic reticulum', 1], ['Nuclear envelope', 1],
      ], 'The endomembrane system likely arose from membrane infolding; energy organelles came from engulfed bacteria.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'bio-u3-3-1',
    title: 'Active Site Bench',
    intro: 'Fit substrates to enzymes and see what shape does.',
    rounds: [
      pick('Which describe the active site?', [
        ['Its shape and charge complement the substrate', true], ['It is formed by the enzyme\'s tertiary structure', true], ['It changes shape slightly when the substrate binds (induced fit)', true], ['It is used up in the reaction', false],
      ], 'Enzymes are reusable; the active site\'s fit comes from how the chain folds.'),
      match('Match the term.', [
        ['Substrate', 'Reactant the enzyme acts on'], ['Cofactor', 'Inorganic helper such as Mg²⁺'], ['Coenzyme', 'Organic helper such as NAD⁺'], ['Induced fit', 'Active site moulds around substrate'],
      ], 'Many enzymes need non-protein helpers to work.'),
      sort('Will the enzyme likely act on it?', ['Fits the active site', 'Does not fit'], [
        ['Sucrose for sucrase', 0], ['Lactose for sucrase', 1], ['Starch for amylase', 0], ['Protein for amylase', 1],
      ], 'Enzymes are specific because each active site fits few substrates.'),
    ],
  },
  {
    id: 'bio-u3-enzyme-catalysis',
    title: 'Catalysis Bench',
    intro: 'Lower the activation energy and see how fast a reaction can go.',
    rounds: [
      tune({
        prompt: 'At 37 °C the rate goes as $e^{-E_a/RT}$. How far must the enzyme lower $E_a$ (kJ/mol) to speed the reaction up **1000-fold**?',
        control: { label: 'Reduction in Eₐ', min: 0, max: 40, step: 0.5, start: 5, unit: 'kJ/mol' },
        value: (d) => Math.log10(Math.exp((d * 1000) / (8.314 * 310))),
        target: 3,
        tolerance: 0.15,
        readout: (d) => `Speed-up ×${fmt(Math.exp((d * 1000) / (8.314 * 310)), 0)}`,
        reveal: (d) => `Lowering Eₐ by ${d} kJ/mol speeds it up about ${fmt(Math.exp((d * 1000) / (8.314 * 310)), 0)}×. 1000× needs ≈17.8 kJ/mol.`,
        why: 'Because rate depends exponentially on Eₐ, a modest drop gives an enormous speed-up. ΔG of the reaction is unchanged.',
      }),
      pick('An enzyme…', [
        ['Lowers activation energy', true], ['Is unchanged at the end of the reaction', true], ['Changes ΔG of the reaction', false], ['Makes an endergonic reaction spontaneous', false],
      ], 'Catalysts change the path, not the start and end energies.'),
      sort('Effect on initial rate when substrate is plentiful:', ['Increases rate', 'Decreases rate'], [
        ['More enzyme', 0], ['Competitive inhibitor', 1], ['Temperature well above optimum', 1], ['Temperature rises from 20 °C to 35 °C', 0], ['pH far from optimum', 1],
      ], 'At saturating substrate, rate depends on the number of working active sites.'),
    ],
  },
  {
    id: 'bio-u3-3-3',
    title: 'Enzyme Conditions Bench',
    intro: 'Find the optimum, then break the enzyme.',
    rounds: [
      tune({
        prompt: 'Find the temperature that gives this enzyme its **maximum rate**.',
        control: { label: 'Temperature', min: 0, max: 70, step: 1, start: 15, unit: '°C' },
        value: (t) => t,
        target: 37,
        tolerance: 2,
        reveal: (t) => `You chose ${t} °C. The model peaks at 37 °C.`,
        plot: { x: [0, 70], y: [0, 1.05], xLabel: 'temperature (°C)', yLabel: 'relative rate', series: (t) => [curve((x) => Math.exp(-((x - 37) ** 2) / (2 * 9 ** 2)) / (1 + Math.exp((x - 50) / 2.5)) / 0.995, 0, t)], dots: (t) => [[t, Math.exp(-((t - 37) ** 2) / (2 * 9 ** 2)) / (1 + Math.exp((t - 50) / 2.5)) / 0.995]] },
        why: 'Rate rises with collisions until heat disrupts the bonds holding the active site; above ~50 °C the enzyme denatures.',
      }),
      sort('Competitive or non-competitive inhibitor?', ['Competitive', 'Non-competitive'], [
        ['Binds the active site', 0], ['Binds an allosteric site', 1], ['Overcome by adding more substrate', 0], ['Lowers Vmax', 1], ['Raises apparent Km', 0],
      ], 'Competitive inhibitors compete for the site; non-competitive ones change its shape from elsewhere.'),
      pick('Denaturation…', [
        ['Changes the enzyme\'s 3-D shape', true], ['Is often irreversible', true], ['Breaks peptide bonds', false], ['Is caused only by heat', false],
      ], 'Heat, pH and salts disrupt H-bonds and ionic bonds, not the primary sequence.'),
    ],
  },
  {
    id: 'bio-u3-3-4',
    title: 'Energy Coupling Bench',
    intro: 'Pay for uphill reactions with ATP.',
    rounds: [
      sort('Exergonic or endergonic?', ['Exergonic (releases energy)', 'Endergonic (needs energy)'], [
        ['ATP → ADP + Pᵢ', 0], ['Building a protein', 1], ['Cellular respiration', 0], ['Photosynthesis', 1], ['Pumping ions against a gradient', 1],
      ], 'Breaking ATP\'s terminal phosphate releases energy that endergonic processes can use.'),
      tune({
        prompt: 'A reaction has ΔG = +18 kJ/mol. Each ATP hydrolysis gives −30.5 kJ/mol. Choose the **fewest ATP** that make the coupled reaction spontaneous.',
        control: { label: 'ATP molecules', min: 0, max: 4, step: 1, start: 0 },
        value: (n) => n,
        target: 1,
        tolerance: 0.4,
        readout: (n) => `Coupled ΔG = ${fmt(18 - 30.5 * n, 1)} kJ/mol`,
        reveal: (n) => `With ${n} ATP, ΔG = ${fmt(18 - 30.5 * n, 1)} kJ/mol. One ATP is enough (−12.5 kJ/mol).`,
        why: 'Coupled reactions add their ΔG values; a negative total means the combined process runs.',
      }),
      pick('Why can\'t a cell just use heat to drive reactions?', [
        ['Heat would denature proteins', true], ['Heat spreads out and cannot be directed', true], ['Heat is not a form of energy', false], ['Cells cannot make heat', false],
      ], 'Cells use coupled, enzyme-controlled reactions instead.'),
    ],
  },
  {
    id: 'bio-u3-3-5',
    title: 'Photosynthesis Bench',
    intro: 'Follow light into sugar and find the limiting factor.',
    rounds: [
      order('Order the light reactions.', ['Light excites chlorophyll in photosystem II', 'Water is split; O₂ released', 'Electrons pass along the transport chain', 'H⁺ is pumped into the thylakoid', 'Photosystem I re-excites electrons', 'NADP⁺ is reduced to NADPH; ATP synthase makes ATP'], 'Electron flow from water to NADP⁺ builds the proton gradient that powers ATP synthase.'),
      tune({
        prompt: 'At low CO₂, raise light intensity. Find the **lowest intensity** where light stops being the limiting factor (rate reaches 95% of its plateau).',
        control: { label: 'Light intensity', min: 0, max: 1000, step: 10, start: 100, unit: 'µmol m⁻² s⁻¹' },
        value: (l) => l,
        target: 450,
        tolerance: 40,
        reveal: (l) => `Rate here is ${fmt(100 * (1 - Math.exp(-l / 150)), 0)}% of the CO₂-limited maximum. It reaches 95% at about 450.`,
        plot: { x: [0, 1000], y: [0, 105], xLabel: 'light intensity', yLabel: 'rate (% of plateau)', series: () => [curve((l) => 100 * (1 - Math.exp(-l / 150)), 0, 1000)], dots: (l) => [[l, 100 * (1 - Math.exp(-l / 150))]], guides: [95] },
        why: 'Once the curve levels off, adding light no longer helps: CO₂ (or temperature) has become limiting.',
      }),
      sort('Light reactions or Calvin cycle?', ['Light reactions (thylakoid)', 'Calvin cycle (stroma)'], [
        ['O₂ produced', 0], ['CO₂ fixed by rubisco', 1], ['ATP and NADPH made', 0], ['ATP and NADPH used', 1], ['G3P made', 1],
      ], 'The light reactions make ATP and NADPH; the Calvin cycle spends them to fix carbon.'),
    ],
  },
  {
    id: 'bio-u3-3-6',
    title: 'Respiration Bench',
    intro: 'Run glucose through the stages and count the ATP.',
    rounds: [
      match('Match stage and location.', [
        ['Glycolysis', 'Cytosol'], ['Pyruvate oxidation', 'Mitochondrial matrix'], ['Krebs cycle', 'Mitochondrial matrix (cycle)'], ['Electron transport chain', 'Inner mitochondrial membrane'],
      ], 'Only glycolysis happens outside the mitochondrion.'),
      order('Order the path of electrons from glucose.', ['Glucose', 'NADH and FADH₂', 'Electron transport chain', 'O₂ (final acceptor)', 'H₂O'], 'Oxidising glucose loads electrons onto carriers; the chain passes them to oxygen.'),
      pick('If O₂ runs out…', [
        ['The electron transport chain stops', true], ['Cells switch to fermentation to regenerate NAD⁺', true], ['Glycolysis can continue', true], ['The Krebs cycle speeds up', false],
      ], 'Without O₂ to accept electrons, NADH piles up; fermentation recycles NAD⁺ so glycolysis can keep making 2 ATP.'),
    ],
  },
  {
    id: 'bio-u3-3-7',
    title: 'Fitness and Metabolism Bench',
    intro: 'Link variation in metabolic molecules to survival.',
    rounds: [
      match('Match the variation to its advantage.', [
        ['Several types of chlorophyll and carotenoids', 'Capture a wider range of light'], ['Antifreeze proteins in fish', 'Survive near 0 °C'], ['Different hemoglobins in fetus and adult', 'Fetus takes O₂ from mother'], ['C4 / CAM photosynthesis', 'Less water loss in hot, dry climates'],
      ], 'Molecular variation lets populations cope with different environments.'),
      sort('Does the trait increase fitness here?', ['Increases fitness', 'Decreases fitness'], [
        ['Thicker fur in an Arctic fox', 0], ['Dark moth on light bark', 1], ['Lactase persistence in a dairy-farming population', 0], ['High metabolic rate when food is scarce', 1],
      ], 'Fitness is relative to the environment.'),
      pick('Fitness in biology means…', [
        ['Reproductive success relative to others', true], ['Passing on more alleles', true], ['Physical strength', false], ['Living longest', false],
      ], 'An organism that survives but does not reproduce has zero fitness.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'bio-u4-4-1',
    title: 'Cell Signalling Bench',
    intro: 'Sort signals by distance.',
    rounds: [
      sort('Signal type:', ['Direct contact / gap junction', 'Paracrine (local)', 'Endocrine (hormone)', 'Synaptic'], [
        ['Plasmodesmata between plant cells', 0], ['Growth factor to nearby cells', 1], ['Insulin in the blood', 2], ['Neurotransmitter across a synapse', 3], ['Antigen presentation to a T cell', 0], ['Thyroid hormone', 2],
      ], 'Signals differ in how far they travel and how many cells they reach.'),
      order('Order the three stages of signalling.', ['Reception: ligand binds receptor', 'Transduction: relay inside the cell', 'Response: cell activity changes'], 'Every pathway follows reception, transduction, response.'),
      pick('Quorum sensing in bacteria…', [
        ['Lets bacteria sense population density', true], ['Coordinates behaviour such as bioluminescence', true], ['Requires a nervous system', false], ['Uses hormones in blood', false],
      ], 'Bacteria release and detect signalling molecules.'),
    ],
  },
  {
    id: 'bio-u4-4-2',
    title: 'Receptor Bench',
    intro: 'Decide where each signal\'s receptor must be.',
    rounds: [
      sort('Where is the receptor?', ['On the plasma membrane', 'Inside the cell'], [
        ['Insulin (protein)', 0], ['Testosterone (steroid)', 1], ['Epinephrine', 0], ['Estrogen', 1], ['Nitric oxide (small gas)', 1], ['Glucagon', 0],
      ], 'Hydrophilic ligands cannot cross the membrane, so they bind surface receptors; lipid-soluble ones diffuse in.'),
      match('Match the receptor type.', [
        ['G protein-coupled receptor', 'Activates a G protein when bound'], ['Receptor tyrosine kinase', 'Pairs up and phosphorylates itself'], ['Ligand-gated ion channel', 'Opens a pore when bound'],
      ], 'Three common membrane receptor families.'),
      pick('Only target cells respond to a hormone because…', [
        ['Only they have the matching receptor', true], ['The hormone reaches only them', false], ['Other cells destroy the hormone', false],
      ], 'Hormones travel everywhere; receptors decide who listens.'),
    ],
  },
  {
    id: 'bio-u4-4-3',
    title: 'Signal Cascade Bench',
    intro: 'Amplify a signal through a cascade.',
    rounds: [
      order('Order the epinephrine pathway in a liver cell.', ['Epinephrine binds a GPCR', 'G protein activates adenylyl cyclase', 'cAMP is made from ATP', 'cAMP activates protein kinase A', 'A phosphorylation cascade activates glycogen phosphorylase', 'Glycogen is broken down to glucose'], 'Second messengers and kinase cascades relay and amplify the signal.'),
      tune({
        prompt: 'Each step activates the same number of molecules downstream. With **4 steps**, how many per step give **10 000** final molecules from one hormone?',
        control: { label: 'Molecules activated per step', min: 1, max: 20, step: 1, start: 3 },
        value: (k) => k ** 4,
        target: 10000,
        tolerance: 300,
        readout: (k) => `Final molecules: ${k ** 4}`,
        reveal: (k) => `${k}⁴ = ${k ** 4}. Ten per step gives 10⁴.`,
        why: 'Amplification multiplies at each step, which is why a few hormone molecules trigger a big response.',
      }),
      pick('Why use a cascade instead of one step?', [
        ['Amplification', true], ['Many points for regulation', true], ['Signals can branch to several responses', true], ['It is faster than one step', false],
      ], 'Cascades trade a little time for amplification and control.'),
    ],
  },
  {
    id: 'bio-u4-4-4',
    title: 'Broken Pathway Bench',
    intro: 'Predict what happens when a pathway part fails.',
    rounds: [
      sort('Effect of each change on the response:', ['Response stuck ON', 'Response stuck OFF'], [
        ['Ras protein that cannot hydrolyse GTP', 0], ['Receptor that cannot bind ligand', 1], ['Drug that blocks phosphodiesterase (cAMP stays)', 0], ['Kinase with a mutated active site', 1], ['Cholera toxin keeps G protein active', 0],
      ], 'Switches that cannot turn off keep signalling; missing parts stop it.'),
      pick('Which can cause cancer?', [
        ['A growth-factor receptor active without ligand', true], ['Loss of a protein that stops the cell cycle', true], ['Extra apoptosis signals', false], ['A receptor that cannot be activated', false],
      ], 'Overactive accelerators or missing brakes lead to uncontrolled division.'),
      match('Match the toxin or drug to its target.', [
        ['Cholera toxin', 'G protein locked in active state'], ['Beta blocker', 'Blocks adrenaline receptors'], ['Caffeine', 'Slows cAMP breakdown'],
      ], 'Many drugs act on signalling pathways.'),
    ],
  },
  {
    id: 'bio-u4-4-5',
    title: 'Feedback Bench',
    intro: 'Keep blood glucose steady with insulin and glucagon.',
    rounds: [
      sort('Negative or positive feedback?', ['Negative (restores set point)', 'Positive (amplifies change)'], [
        ['Blood glucose regulation', 0], ['Oxytocin during childbirth', 1], ['Body temperature control', 0], ['Fruit ripening with ethylene', 1], ['Blood clotting', 1],
      ], 'Negative feedback is stabilising; positive feedback drives a process to completion.'),
      order('After a meal, order the response.', ['Blood glucose rises', 'β-cells in the pancreas release insulin', 'Cells take up glucose; liver stores glycogen', 'Blood glucose falls back toward the set point', 'Insulin release slows'], 'The response removes the stimulus: classic negative feedback.'),
      tune({
        prompt: 'Set the insulin response strength so glucose returns within **10 mg/dL of the 90 mg/dL set point** after 60 minutes, starting from 160.',
        control: { label: 'Response strength k', min: 0, max: 0.1, step: 0.002, start: 0.005, unit: 'per min' },
        value: (k) => (70 * Math.exp(-k * 60) <= 10 ? 1 : 0),
        target: 1,
        tolerance: 0.01,
        reveal: (k) => `After 60 min glucose is ${fmt(90 + 70 * Math.exp(-k * 60), 0)} mg/dL. You need k ≥ 0.033.`,
        plot: { x: [0, 120], y: [80, 170], xLabel: 'minutes', yLabel: 'glucose (mg/dL)', series: (k) => [curve((t) => 90 + 70 * Math.exp(-k * t), 0, 120)], dots: (k) => [[60, 90 + 70 * Math.exp(-k * 60)]], guides: [100] },
        why: 'A stronger negative-feedback response returns the variable to its set point faster.',
      }),
    ],
  },
  {
    id: 'bio-u4-4-6',
    title: 'Cell Cycle Bench',
    intro: 'Put mitosis in order and track the DNA.',
    rounds: [
      order('Order the phases.', ['G₁', 'S (DNA replication)', 'G₂', 'Prophase', 'Metaphase', 'Anaphase', 'Telophase and cytokinesis'], 'Interphase (G₁, S, G₂) prepares the cell; mitosis divides the nucleus.'),
      match('Match the phase to what you would see.', [
        ['Prophase', 'Chromosomes condense; spindle forms'], ['Metaphase', 'Chromosomes line up in the middle'], ['Anaphase', 'Sister chromatids pulled apart'], ['Telophase', 'Nuclear envelopes re-form'],
      ], 'Each phase has a recognisable picture under the microscope.'),
      tune({
        prompt: 'A cell has 4 pg of DNA in G₁. Slide to the DNA content at the **end of S phase**.',
        control: { label: 'DNA', min: 0, max: 16, step: 1, start: 4, unit: 'pg' },
        value: (d) => d,
        target: 8,
        tolerance: 0.4,
        reveal: (d) => `You chose ${d} pg. Replication doubles DNA to 8 pg (chromosome number stays the same).`,
        why: 'S phase copies every chromosome into two sister chromatids.',
      }),
    ],
  },
  {
    id: 'bio-u4-4-7',
    title: 'Checkpoint Bench',
    intro: 'Decide whether the cell may pass each checkpoint.',
    rounds: [
      sort('Should the cell proceed?', ['Proceed', 'Arrest'], [
        ['G₁: DNA damaged, p53 active', 1], ['G₂: DNA fully replicated, no damage', 0], ['M: a chromosome not attached to the spindle', 1], ['G₁: growth factor present, cell large enough', 0],
      ], 'Checkpoints stop the cycle until conditions are right.'),
      match('Match the regulator to its role.', [
        ['Cyclin', 'Rises and falls through the cycle'], ['CDK', 'Kinase active only with cyclin'], ['p53', 'Halts cycle when DNA is damaged'], ['MPF', 'Cyclin–CDK that triggers mitosis'],
      ], 'Cyclins and CDKs drive the cycle; tumour suppressors put on the brakes.'),
      pick('Which changes could lead to cancer?', [
        ['Mutated p53 that cannot stop the cycle', true], ['Cyclin made all the time', true], ['Cells entering G₀ permanently', false], ['Working apoptosis', false],
      ], 'Cancer is division without control.'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'bio-u5-5-1',
    title: 'Meiosis Bench',
    intro: 'Separate homologues, then chromatids.',
    rounds: [
      order('Order the events.', ['DNA replication', 'Homologues pair and cross over (prophase I)', 'Pairs line up (metaphase I)', 'Homologues separate (anaphase I)', 'Sister chromatids separate (anaphase II)', 'Four haploid cells'], 'Meiosis I separates homologues; meiosis II separates sisters.'),
      sort('Mitosis, meiosis or both?', ['Mitosis only', 'Meiosis only', 'Both'], [
        ['Crossing over', 1], ['Daughter cells genetically identical', 0], ['Spindle fibres', 2], ['Halves chromosome number', 1], ['Sister chromatids separate', 2],
      ], 'Sister chromatids separate in mitosis and in meiosis II.'),
      tune({
        prompt: 'A dog cell has 2n = 78. Slide to the number of chromosomes in a **sperm cell**.',
        control: { label: 'Chromosomes', min: 0, max: 80, step: 1, start: 78 },
        value: (n) => n,
        target: 39,
        tolerance: 0.4,
        reveal: (n) => `You chose ${n}. Gametes are haploid: n = 39.`,
        why: 'Meiosis halves the chromosome number so fertilisation restores 2n.',
      }),
    ],
  },
  {
    id: 'bio-u5-5-2',
    title: 'Genetic Diversity Bench',
    intro: 'Count the combinations meiosis can make.',
    rounds: [
      tune({
        prompt: 'How many homologous pairs ($n$) give more than **one million** combinations by independent assortment alone?',
        control: { label: 'Pairs n', min: 1, max: 30, step: 1, start: 5 },
        value: (n) => (2 ** n > 1e6 ? 20 : n),
        target: 20,
        tolerance: 0.4,
        readout: (n) => `2^${n} = ${(2 ** n).toLocaleString()}`,
        reveal: (n) => `2^${n} = ${(2 ** n).toLocaleString()}. The first n over one million is 20 (1 048 576).`,
        why: 'Each pair lines up independently, so combinations double with every pair.',
      }),
      match('Match the source of variation to when it happens.', [
        ['Crossing over', 'Prophase I'], ['Independent assortment', 'Metaphase I'], ['Random fertilisation', 'When gametes fuse'],
      ], 'Three independent shuffles produce almost unlimited variety.'),
      pick('Nondisjunction can produce…', [
        ['A gamete with an extra chromosome', true], ['Trisomy 21 after fertilisation', true], ['A gamete missing a chromosome', true], ['A new allele', false],
      ], 'It changes chromosome number, not the DNA sequence.'),
    ],
  },
  {
    id: 'bio-u5-5-3',
    title: 'Punnett Square Bench',
    intro: 'Cross plants and predict ratios.',
    rounds: [
      sort('Aa × Aa: classify each offspring genotype.', ['Dominant phenotype', 'Recessive phenotype'], [
        ['AA', 0], ['Aa', 0], ['aA', 0], ['aa', 1],
      ], 'Three of four combinations show the dominant trait: a 3 : 1 ratio.'),
      tune({
        prompt: 'AaBb × AaBb (independent genes). Slide to the **fraction** of offspring with both recessive traits.',
        control: { label: 'Fraction', min: 0, max: 0.5, step: 1 / 64, start: 0.25 },
        value: (f) => f,
        target: 1 / 16,
        tolerance: 0.01,
        readout: (f) => `${fmt(f * 16, 2)} / 16`,
        reveal: (f) => `You chose ${fmt(f * 16, 2)}/16. (1/4)(1/4) = 1/16.`,
        why: 'For independent genes, multiply the probabilities: the 9 : 3 : 3 : 1 ratio.',
      }),
      match('Match the cross to the expected ratio.', [
        ['Aa × aa', '1 : 1'], ['Aa × Aa', '3 : 1'], ['AA × aa', 'All dominant'], ['AaBb × AaBb', '9 : 3 : 3 : 1'],
      ], 'Ratios come from listing each parent\'s gametes.'),
    ],
  },
  {
    id: 'bio-u5-5-4',
    title: 'Beyond Mendel Bench',
    intro: 'Spot the inheritance pattern from the results.',
    rounds: [
      match('Match the result to the pattern.', [
        ['Red × white gives pink', 'Incomplete dominance'], ['AB blood type shows both antigens', 'Codominance'], ['Colour-blind sons of a carrier mother', 'X-linked recessive'], ['Offspring all match the mother', 'Mitochondrial inheritance'], ['Height shows a bell curve', 'Polygenic'],
      ], 'Deviations from 3 : 1 reveal different mechanisms.'),
      tune({
        prompt: 'A carrier mother (XᴮXᵇ) and an unaffected father (XᴮY). Slide to the probability that a **son** is colour-blind.',
        control: { label: 'Probability', min: 0, max: 1, step: 0.05, start: 0.25 },
        value: (p) => p,
        target: 0.5,
        tolerance: 0.03,
        reveal: (p) => `You chose ${p}. Sons get their X from mother: ½ chance it is Xᵇ.`,
        why: 'Conditioning on "son" removes the father\'s X from consideration.',
      }),
      pick('Genes close together on a chromosome…', [
        ['Tend to be inherited together', true], ['Recombine less often', true], ['Assort independently', false], ['Always show 9 : 3 : 3 : 1', false],
      ], 'Recombination frequency grows with distance; linked genes break Mendel\'s second law.'),
    ],
  },
  {
    id: 'bio-u5-5-5',
    title: 'Nature and Nurture Bench',
    intro: 'Separate genotype from environment.',
    rounds: [
      sort('Mainly genetic or environmental?', ['Genotype difference', 'Environmental effect'], [
        ['Hydrangea colour changes with soil pH', 1], ['Blood type', 0], ['Siamese cat\'s dark ears and paws', 1], ['Sex of some turtles from egg temperature', 1], ['Huntington\'s disease', 0],
      ], 'The same genotype can show different phenotypes in different environments.'),
      pick('Phenylketonuria (PKU) symptoms can be prevented because…', [
        ['A low-phenylalanine diet changes the phenotype', true], ['The genotype is changed by diet', false], ['PKU is not genetic', false],
      ], 'Environment (diet) alters how the genotype is expressed.'),
      match('Match the term.', [
        ['Phenotypic plasticity', 'One genotype, several phenotypes'], ['Norm of reaction', 'Range of phenotypes across environments'], ['Genotype', 'The alleles an organism carries'],
      ], 'Phenotype = genotype × environment.'),
    ],
  },
  {
    id: 'bio-u5-5-6',
    title: 'Chromosomal Inheritance Bench',
    intro: 'Read pedigrees and karyotypes.',
    rounds: [
      match('Match the pedigree clue to the mode.', [
        ['Affected children from two unaffected parents', 'Recessive'], ['Every affected child has an affected parent', 'Dominant'], ['Mostly males affected; through carrier mothers', 'X-linked recessive'],
      ], 'Look for skipped generations and sex bias.'),
      sort('Karyotype result:', ['Normal', 'Aneuploid'], [
        ['46, XX', 0], ['47, XXY', 1], ['45, X', 1], ['46, XY', 0], ['47, +21', 1],
      ], 'Aneuploidy is an extra or missing chromosome, usually from nondisjunction.'),
      pick('Why are X-linked recessive disorders more common in males?', [
        ['Males have one X, so one recessive allele shows', true], ['Males are hemizygous for X genes', true], ['The Y chromosome carries the allele', false], ['Females cannot inherit them', false],
      ], 'Females need two copies; males need one.'),
    ],
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'bio-u6-6-1',
    title: 'DNA and RNA Bench',
    intro: 'Build the complementary strand.',
    rounds: [
      match('Match each base on the template to its partner in new DNA.', [
        ['A', 'T'], ['T', 'A'], ['G', 'C'], ['C', 'G'],
      ], 'Purines pair with pyrimidines: A–T (2 H-bonds), G–C (3 H-bonds).'),
      pick('Which genetic material is found in prokaryotes?', [
        ['A circular chromosome', true], ['Plasmids', true], ['Linear chromosomes in a nucleus', false], ['Histone-wrapped chromatin', false],
      ], 'Prokaryotes have a nucleoid with circular DNA plus small plasmids.'),
      tune({
        prompt: 'A 200 bp DNA fragment has 60 G–C pairs. Slide to the **total number of hydrogen bonds** between its strands.',
        control: { label: 'H-bonds', min: 400, max: 600, step: 10, start: 400 },
        value: (h) => h,
        target: 460,
        tolerance: 5,
        reveal: (h) => `You chose ${h}. 60 × 3 + 140 × 2 = 460.`,
        why: 'G–C pairs have three H-bonds and A–T two, so GC-rich DNA is harder to separate.',
      }),
    ],
  },
  {
    id: 'bio-u6-6-2',
    title: 'Replication Bench',
    intro: 'Run the replication fork.',
    rounds: [
      order('Order the enzymes at a replication fork.', ['Helicase unwinds the helix', 'Primase lays an RNA primer', 'DNA polymerase III extends 5′→3′', 'DNA polymerase I replaces primers', 'Ligase seals Okazaki fragments'], 'Each enzyme handles one job in turn.'),
      sort('Leading or lagging strand?', ['Leading strand', 'Lagging strand'], [
        ['Made continuously', 0], ['Made in Okazaki fragments', 1], ['Needs many primers', 1], ['Synthesised toward the fork', 0], ['Needs ligase to join pieces', 1],
      ], 'Polymerase only adds to the 3′ end, so one strand is made backwards in pieces.'),
      pick('Semiconservative replication means…', [
        ['Each new double helix has one old and one new strand', true], ['Meselson and Stahl showed it with ¹⁵N', true], ['One helix is entirely old', false], ['Strands are mixed in patches', false],
      ], 'After one round in ¹⁴N, all DNA had intermediate density.'),
    ],
  },
  {
    id: 'bio-u6-6-3',
    title: 'Transcription Bench',
    intro: 'Transcribe and edit an mRNA.',
    rounds: [
      match('Template DNA 3′-TAC GGA-5′. Match each template base to the mRNA base.', [
        ['T', 'A'], ['A', 'U'], ['C', 'G'], ['G', 'C'],
      ], 'RNA uses uracil in place of thymine.'),
      order('Order eukaryotic mRNA processing.', ['Transcription by RNA polymerase II', '5′ cap added', 'Introns spliced out', 'Poly-A tail added to 3′ end', 'mRNA exported from nucleus'], 'Processing protects mRNA and removes non-coding introns.'),
      pick('Alternative splicing…', [
        ['Lets one gene make several proteins', true], ['Changes which exons are kept', true], ['Changes the DNA sequence', false], ['Happens in prokaryotes', false],
      ], 'Different exon combinations give different proteins from one gene.'),
    ],
  },
  {
    id: 'bio-u6-6-4',
    title: 'Translation Bench',
    intro: 'Read codons and build a polypeptide.',
    rounds: [
      order('Order translation.', ['Small subunit binds mRNA', 'Initiator tRNA (Met) pairs with AUG', 'Large subunit joins', 'tRNAs bring amino acids to the A site', 'Peptide bond forms; ribosome moves one codon', 'Stop codon reached; release factor frees the chain'], 'Initiation, elongation, termination.'),
      tune({
        prompt: 'An mRNA coding region (start codon to the stop codon, inclusive) is 450 nucleotides long. Slide to the number of **amino acids** in the protein.',
        control: { label: 'Amino acids', min: 100, max: 160, step: 1, start: 150 },
        value: (n) => n,
        target: 149,
        tolerance: 0.4,
        reveal: (n) => `You chose ${n}. 450/3 = 150 codons, but the stop codon adds no amino acid: 149.`,
        why: 'Three bases per codon; stop codons are read by release factors, not tRNAs.',
      }),
      match('Match codon to meaning.', [
        ['AUG', 'Start (Met)'], ['UAA', 'Stop'], ['UUU', 'Phe'], ['GGC', 'Gly'],
      ], 'The code is nearly universal, evidence of common ancestry.'),
    ],
  },
  {
    id: 'bio-u6-6-5',
    title: 'Gene Regulation Bench',
    intro: 'Switch the lac and trp operons on and off.',
    rounds: [
      sort('Is the lac operon transcribed?', ['ON (high)', 'OFF'], [
        ['Lactose present, glucose absent', 0], ['Lactose absent', 1], ['Lactose present, glucose present (low)', 1], ['Repressor mutated so it cannot bind DNA', 0],
      ], 'Lactose removes the repressor; low glucose (high cAMP–CAP) boosts transcription.'),
      sort('Is the trp operon transcribed?', ['ON', 'OFF'], [
        ['Tryptophan scarce', 0], ['Tryptophan abundant', 1], ['Repressor that cannot bind tryptophan', 0], ['Tryptophan added to the growth medium', 1],
      ], 'Tryptophan is a corepressor: the product turns off its own synthesis.'),
      match('Match the eukaryotic mechanism.', [
        ['Histone acetylation', 'Opens chromatin; more transcription'], ['DNA methylation', 'Silences genes'], ['Enhancer + activators', 'Boost transcription from a distance'], ['miRNA', 'Blocks or degrades mRNA'],
      ], 'Eukaryotes regulate at many levels.'),
    ],
  },
  {
    id: 'bio-u6-6-6',
    title: 'Cell Specialisation Bench',
    intro: 'Same genome, different cells.',
    rounds: [
      pick('Why do a neuron and a liver cell in one person differ?', [
        ['They express different genes', true], ['They have different transcription factors', true], ['They have different DNA sequences', false], ['One lost most of its genes', false],
      ], 'Differentiation is about which genes are on, not which genes are present.'),
      order('Order the events that make a muscle cell.', ['A signal reaches an unspecialised cell', 'Transcription factor genes switch on', 'Muscle-specific genes are transcribed', 'Muscle proteins (actin, myosin) accumulate', 'The cell takes on muscle structure'], 'Signals trigger transcription-factor cascades that lock in a fate.'),
      sort('Housekeeping or tissue-specific gene?', ['Every cell', 'Specific tissues'], [
        ['Glycolysis enzymes', 0], ['Hemoglobin', 1], ['Ribosomal proteins', 0], ['Insulin', 1], ['Keratin', 1],
      ], 'Housekeeping genes are always on; specialised genes depend on cell type.'),
    ],
  },
  {
    id: 'bio-u6-6-7',
    title: 'Mutation Bench',
    intro: 'Mutate a sentence and see the damage.',
    rounds: [
      match('THE FAT CAT ATE THE RAT. Match each mutation to its type.', [
        ['THE FAT CAT ATE THE RAT → THE FAT HAT ATE THE RAT', 'Missense (substitution)'], ['→ THE FAT CAT', 'Nonsense (early stop)'], ['→ THE FAC ATA TET HER AT', 'Frameshift (deletion)'], ['→ THE FAT CAT ATE THE RAT (CAT→CAC, same meaning)', 'Silent'],
      ], 'Frameshifts scramble every codon downstream, so they are usually worst.'),
      sort('Usually more or less harmful?', ['Often severe', 'Often mild or none'], [
        ['Frameshift near the start', 0], ['Silent substitution', 1], ['Nonsense near the start', 0], ['Missense to a similar amino acid', 1], ['Deletion of three bases', 1],
      ], 'Deleting a full codon removes one amino acid but keeps the frame.'),
      pick('Mutations are the source of…', [
        ['New alleles', true], ['Variation for natural selection', true], ['Changes made because the organism needs them', false], ['Only harmful effects', false],
      ], 'Mutations are random with respect to need.'),
    ],
  },
  {
    id: 'bio-u6-6-8',
    title: 'Biotechnology Bench',
    intro: 'Copy, cut and sort DNA.',
    rounds: [
      order('Order one PCR cycle.', ['Denature at 95 °C (strands separate)', 'Anneal at ~55 °C (primers bind)', 'Extend at 72 °C (Taq polymerase)'], 'Each cycle doubles the target DNA.'),
      tune({
        prompt: 'Starting from one DNA molecule, how many PCR **cycles** give over a million copies?',
        control: { label: 'Cycles', min: 1, max: 40, step: 1, start: 10 },
        value: (c) => (2 ** c >= 1e6 ? 20 : c),
        target: 20,
        tolerance: 0.4,
        readout: (c) => `Copies: ${(2 ** c).toLocaleString()}`,
        reveal: (c) => `2^${c} = ${(2 ** c).toLocaleString()}. Twenty cycles give 1 048 576.`,
        why: 'Doubling each cycle gives exponential growth.',
      }),
      match('Match the tool to its use.', [
        ['Restriction enzyme', 'Cuts DNA at a specific sequence'], ['Gel electrophoresis', 'Separates fragments by size'], ['Plasmid vector', 'Carries a gene into bacteria'], ['Sequencing', 'Reads the base order'],
      ], 'Combined, these tools make recombinant DNA and DNA fingerprints.'),
    ],
  },

  /* ---------------- Unit 7 ---------------- */
  {
    id: 'bio-u7-7-1',
    title: 'Selection Basics Bench',
    intro: 'Assemble Darwin\'s argument.',
    rounds: [
      order('Order the logic of natural selection.', ['Individuals vary', 'Some variation is heritable', 'More offspring are born than survive', 'Some variants survive and reproduce more', 'Those alleles become more common'], 'Variation + inheritance + differential reproduction = evolution.'),
      pick('Natural selection acts on…', [
        ['Phenotypes', true], ['Existing heritable variation', true], ['Individuals\' wishes to adapt', false], ['Acquired traits such as muscles from exercise', false],
      ], 'Selection cannot create variation on demand.'),
      sort('Does this population evolve?', ['Evolution', 'Not evolution'], [
        ['Allele frequencies change over generations', 0], ['One giraffe stretches its neck', 1], ['Bacteria become resistant over time', 0], ['A tree grows taller in one season', 1],
      ], 'Evolution is change in a population\'s allele frequencies.'),
    ],
  },
  {
    id: 'bio-u7-7-2',
    title: 'Selection in Action Bench',
    intro: 'Watch a resistant allele spread.',
    rounds: [
      tune({
        prompt: 'A resistance allele starts at 1%. Each generation of antibiotic use, resistant cells have relative fitness $1+s$. Find $s$ so the allele passes **50% in 20 generations**.',
        control: { label: 'Selection advantage s', min: 0, max: 0.6, step: 0.01, start: 0.1 },
        value: (s) => {
          let p = 0.01;
          for (let g = 0; g < 20; g++) p = (p * (1 + s)) / (1 + s * p);
          return p >= 0.5 ? 1 : 0;
        },
        target: 1,
        tolerance: 0.01,
        reveal: (s) => {
          let p = 0.01;
          for (let g = 0; g < 20; g++) p = (p * (1 + s)) / (1 + s * p);
          return `With s = ${s}, the allele reaches ${fmt(p * 100, 0)}% after 20 generations. You need s ≥ 0.26.`;
        },
        plot: {
          x: [0, 40],
          y: [0, 1],
          xLabel: 'generation',
          yLabel: 'resistant allele frequency',
          series: (s) => {
            const pts: [number, number][] = [];
            let p = 0.01;
            for (let g = 0; g <= 40; g++) {
              pts.push([g, p]);
              p = (p * (1 + s)) / (1 + s * p);
            }
            return [pts];
          },
          guides: [0.5],
        },
        why: 'Stronger selection spreads an advantageous allele faster: the S-shaped rise of directional selection.',
      }),
      match('Match the pattern of selection.', [
        ['Average birth weight favoured', 'Stabilising'], ['Larger beaks favoured in a drought', 'Directional'], ['Small and large seeds, not medium', 'Disruptive'],
      ], 'Selection can shift, narrow or split a trait distribution.'),
      pick('Which are examples of natural selection?', [
        ['Peppered moths darkening in sooty forests', true], ['Drug resistance in HIV', true], ['Dog breeds', false], ['A founder population by chance', false],
      ], 'Dog breeds are artificial selection; founder effects are drift.'),
    ],
  },
  {
    id: 'bio-u7-7-3',
    title: 'Artificial Selection Bench',
    intro: 'Breed for a trait.',
    rounds: [
      match('Match crop to the wild-mustard part breeders enlarged.', [
        ['Cabbage', 'Terminal bud'], ['Broccoli', 'Flowers and stems'], ['Kale', 'Leaves'], ['Kohlrabi', 'Stem'],
      ], 'All come from one species, Brassica oleracea, by artificial selection.'),
      sort('Natural or artificial selection?', ['Natural', 'Artificial'], [
        ['Seedless bananas', 1], ['Antibiotic resistance', 0], ['High-milk dairy cows', 1], ['Camouflaged insects', 0], ['Pesticide-resistant weeds', 0],
      ], 'In artificial selection humans choose who breeds; in pesticide resistance humans change the environment but do not choose.'),
      pick('A risk of strong artificial selection is…', [
        ['Loss of genetic diversity', true], ['More vulnerability to disease', true], ['Faster mutation rates', false], ['New species every generation', false],
      ], 'Narrowing the gene pool reduces a population\'s ability to adapt.'),
    ],
  },
  {
    id: 'bio-u7-7-4',
    title: 'Drift and Flow Bench',
    intro: 'Tell chance from selection.',
    rounds: [
      match('Match the mechanism.', [
        ['A storm kills individuals at random', 'Bottleneck (drift)'], ['A few settlers start an island population', 'Founder effect (drift)'], ['Pollen blown in from another population', 'Gene flow'], ['Better camouflage survives', 'Natural selection'],
      ], 'Drift is random; selection is not.'),
      tune({
        prompt: 'Genetic drift is strongest in small populations. The typical random change per generation is $\\sqrt{p(1-p)/2N}$. With $p$ = 0.5, find the population size $N$ where it is **5%**.',
        control: { label: 'Population size N', min: 10, max: 1000, step: 10, start: 500 },
        value: (n) => Math.sqrt(0.25 / (2 * n)),
        target: 0.05,
        tolerance: 0.004,
        readout: (n) => `Typical change ≈ ${fmt(100 * Math.sqrt(0.25 / (2 * n)), 1)}%`,
        reveal: (n) => `For N = ${n}, drift ≈ ${fmt(100 * Math.sqrt(0.25 / (2 * n)), 1)}% per generation. 5% needs N = 50.`,
        why: 'Sampling error shrinks with population size, so drift matters most in small populations.',
      }),
      pick('Which change allele frequencies?', [
        ['Mutation', true], ['Gene flow', true], ['Genetic drift', true], ['Random mating in a large, isolated population with no selection', false],
      ], 'These are the forces that break Hardy–Weinberg equilibrium.'),
    ],
  },
  {
    id: 'bio-u7-7-5',
    title: 'Hardy–Weinberg Bench',
    intro: 'Use p² + 2pq + q² = 1.',
    rounds: [
      tune({
        prompt: '16% of a population show the recessive phenotype. Slide $p$ (dominant allele frequency) to the right value.',
        control: { label: 'p', min: 0, max: 1, step: 0.01, start: 0.5 },
        value: (p) => p,
        target: 0.6,
        tolerance: 0.015,
        readout: (p) => `q = ${fmt(1 - p)}, q² = ${fmt((1 - p) ** 2, 3)}`,
        reveal: (p) => `q² = 0.16 gives q = 0.4, so p = 0.6. You chose ${p}.`,
        plot: { x: [0, 1], y: [0, 1], xLabel: 'p', yLabel: 'genotype frequency', series: () => [curve((p) => (1 - p) ** 2, 0, 1), curve((p) => 2 * p * (1 - p), 0, 1)], dots: (p) => [[p, (1 - p) ** 2]], guides: [0.16] },
        why: 'Start from the recessive phenotype: it is the only class whose genotype you know (aa = q²).',
      }),
      pick('Hardy–Weinberg equilibrium requires…', [
        ['A large population', true], ['Random mating', true], ['No mutation, migration or selection', true], ['Dominant alleles to increase', false],
      ], 'Any violation means the population is evolving.'),
      tune({
        prompt: 'With $p$ = 0.7, slide to the expected **heterozygote** frequency.',
        control: { label: '2pq', min: 0, max: 0.6, step: 0.01, start: 0.2 },
        value: (h) => h,
        target: 0.42,
        tolerance: 0.01,
        reveal: (h) => `2 × 0.7 × 0.3 = 0.42. You chose ${h}.`,
        why: 'Heterozygotes can arise two ways (Aa or aA), hence 2pq.',
      }),
    ],
  },
  {
    id: 'bio-u7-7-6',
    title: 'Evidence Bench',
    intro: 'Sort the evidence for evolution.',
    rounds: [
      match('Match evidence and type.', [
        ['Same bones in a whale flipper and a human arm', 'Homologous structures'], ['Wings of bats and insects', 'Analogous structures'], ['Human tailbone', 'Vestigial structure'], ['Gill slits in vertebrate embryos', 'Embryology'], ['Similar cytochrome c sequences', 'Molecular evidence'],
      ], 'Homology shows common ancestry; analogy shows convergent evolution.'),
      order('Order these rock layers\' fossils from oldest to youngest.', ['Prokaryote fossils', 'Simple multicellular life', 'First fish', 'First land plants and amphibians', 'Dinosaurs', 'Mammals diversify'], 'Deeper layers are older (law of superposition), and radiometric dating gives absolute ages.'),
      tune({
        prompt: 'A fossil has 25% of its original ¹⁴C left (half-life 5730 years). Slide to its age.',
        control: { label: 'Age', min: 0, max: 30000, step: 100, start: 5000, unit: 'years' },
        value: (a) => a,
        target: 11460,
        tolerance: 300,
        reveal: (a) => `Two half-lives: 2 × 5730 = 11 460 years. You chose ${a}.`,
        why: 'Each half-life halves the remaining isotope: 100% → 50% → 25%.',
      }),
    ],
  },
  {
    id: 'bio-u7-7-7',
    title: 'Common Ancestry Bench',
    intro: 'Find the traits all life shares.',
    rounds: [
      pick('Which features are shared by ALL living organisms?', [
        ['DNA as genetic material', true], ['Nearly universal genetic code', true], ['Ribosomes', true], ['Plasma membrane', true], ['Nucleus', false], ['Mitochondria', false],
      ], 'Universal features point to a single common ancestor.'),
      sort('Shared by all eukaryotes, or not?', ['All eukaryotes', 'Not all eukaryotes'], [
        ['Membrane-bound nucleus', 0], ['Linear chromosomes', 0], ['Chloroplasts', 1], ['Introns in genes', 0], ['Cell wall', 1],
      ], 'Eukaryotes share traits inherited from their common ancestor.'),
      pick('Why is the near-universal genetic code strong evidence of common ancestry?', [
        ['The codon assignments are arbitrary, so sharing them suggests inheritance', true], ['It could not have evolved more than once', false], ['It is chemically required', false],
      ], 'There is no chemical reason UUU must mean Phe; shared arbitrary choices are inherited.'),
    ],
  },
  {
    id: 'bio-u7-7-8',
    title: 'Ongoing Evolution Bench',
    intro: 'See evolution happening now.',
    rounds: [
      match('Match the case.', [
        ['HIV resistance to drugs', 'Fast mutation and selection in a virus'], ['MRSA', 'Antibiotic-resistant bacteria'], ['Darwin\'s finches after droughts', 'Beak size shifts in a few generations'], ['Pesticide-resistant insects', 'Selection by chemical use'],
      ], 'Short generation times let evolution be observed directly.'),
      order('Order how antibiotic resistance spreads.', ['A random mutation gives resistance', 'Antibiotic kills susceptible bacteria', 'Resistant bacteria survive and divide', 'The population becomes mostly resistant'], 'The antibiotic does not cause the mutation; it selects for it.'),
      pick('Why does stopping antibiotics early help resistance?', [
        ['Partially resistant bacteria survive', true], ['Survivors reproduce', true], ['Antibiotics create mutations', false], ['Bacteria learn to resist', false],
      ], 'Incomplete courses leave the toughest survivors.'),
    ],
  },
  {
    id: 'bio-u7-7-9',
    title: 'Phylogeny Bench',
    intro: 'Build a tree from shared characters.',
    rounds: [
      order('Order the groups by when they branch off (earliest first), using the traits: backbone, jaws, lungs, amniotic egg, hair.', ['Lancelet (no backbone)', 'Lamprey (backbone, no jaws)', 'Shark (jaws)', 'Frog (lungs)', 'Lizard (amniotic egg)', 'Mouse (hair)'], 'Each new shared derived character defines a branch point.'),
      sort('Shared derived character for mammals, or ancestral?', ['Derived (defines mammals)', 'Ancestral (shared more widely)'], [
        ['Hair', 0], ['Mammary glands', 0], ['Backbone', 1], ['Four limbs', 1], ['Amniotic egg', 1],
      ], 'Only derived characters unique to a group define it.'),
      pick('On a tree, the closest relatives are…', [
        ['Those with the most recent common ancestor', true], ['Those drawn next to each other at the tips', false], ['Those with the most similar names', false],
      ], 'Read relatedness from branch points, not tip order.'),
    ],
  },
  {
    id: 'bio-u7-7-10',
    title: 'Speciation Bench',
    intro: 'Separate populations until they become species.',
    rounds: [
      sort('Pre- or postzygotic barrier?', ['Prezygotic', 'Postzygotic'], [
        ['Different mating seasons', 0], ['Different courtship songs', 0], ['Mule is sterile', 1], ['Sperm cannot fertilise egg', 0], ['Hybrid embryos die early', 1],
      ], 'Prezygotic barriers stop fertilisation; postzygotic ones act after.'),
      match('Match the mode of speciation.', [
        ['A river splits a population', 'Allopatric'], ['Polyploidy in plants', 'Sympatric'], ['Apple flies vs hawthorn flies in one area', 'Sympatric (habitat)'],
      ], 'Allopatric needs geographic separation; sympatric does not.'),
      pick('Punctuated equilibrium suggests…', [
        ['Long periods of little change', true], ['Short bursts of rapid change', true], ['Constant slow change only', false], ['No speciation', false],
      ], 'Gradualism and punctuated equilibrium describe different tempos.'),
    ],
  },
  {
    id: 'bio-u7-extinction',
    title: 'Extinction Bench',
    intro: 'See how extinctions open the way for new life.',
    rounds: [
      sort('Background extinction or mass extinction?', ['Background (steady)', 'Mass (sudden, global)'], [
        ['End-Cretaceous loss of non-avian dinosaurs', 1], ['A single island bird lost to a predator', 0], ['End-Permian loss of ~90% of marine species', 1], ['Occasional loss of a species as habitats shift', 0],
      ], 'Mass extinctions remove a large fraction of species in a short geological time.'),
      order('Order what typically follows a mass extinction.', ['A catastrophe sharply reduces diversity', 'Ecological niches are left empty', 'Surviving lineages diversify (adaptive radiation)', 'Diversity recovers over millions of years'], 'Mammals radiated after the dinosaurs disappeared.'),
      tune({
        prompt: 'Speciation rate is 0.20 and extinction rate is $e$ (per lineage per million years). Find $e$ that makes diversity **fall by 10% per million years**.',
        control: { label: 'Extinction rate e', min: 0, max: 0.6, step: 0.01, start: 0.1 },
        value: (e) => 0.2 - e,
        target: -0.1,
        tolerance: 0.01,
        readout: (e) => `Net diversification: ${fmt(0.2 - e)} per My`,
        reveal: (e) => `Net = 0.20 − ${e} = ${fmt(0.2 - e)}. A 10% fall needs e = 0.30.`,
        why: 'Diversity changes at the speciation rate minus the extinction rate.',
      }),
      pick('Which human activities raise extinction rates?', [
        ['Habitat destruction', true], ['Introducing invasive species', true], ['Overharvesting', true], ['Setting up protected areas', false],
      ], 'Current extinction rates are far above background levels.'),
    ],
  },
  {
    id: 'bio-u7-7-11',
    title: 'Population Variation Bench',
    intro: 'Variation is a population\'s insurance.',
    rounds: [
      pick('Why do populations with more genetic variation survive change better?', [
        ['Some individuals may already have helpful alleles', true], ['Selection has more to act on', true], ['They mutate faster', false], ['They never face disease', false],
      ], 'Without variation, a new disease or climate can wipe out everyone.'),
      match('Match the case.', [
        ['Cavendish bananas and Panama disease', 'Clones all susceptible'], ['Irish potato famine', 'Low diversity crop wiped out'], ['Sickle-cell allele in malaria areas', 'Heterozygote advantage keeps variation'],
      ], 'Low diversity is risky; balancing selection maintains variation.'),
      sort('Increases or decreases variation?', ['Increases', 'Decreases'], [
        ['Mutation', 0], ['Gene flow from another population', 0], ['Bottleneck', 1], ['Sexual reproduction with crossing over', 0], ['Inbreeding', 1],
      ], 'New alleles and new combinations increase variation; small populations lose it.'),
    ],
  },
  {
    id: 'bio-u7-7-12',
    title: 'Origins of Life Bench',
    intro: 'Order the steps from chemistry to cells.',
    rounds: [
      order('Order the proposed steps.', ['Inorganic molecules on early Earth', 'Abiotic synthesis of monomers (Miller–Urey)', 'Polymers form on clay or hot surfaces', 'Self-replicating RNA', 'Protocells enclose RNA in membranes', 'Cells with DNA and proteins'], 'Each step has experimental support; RNA could both store information and catalyse reactions.'),
      pick('Evidence for an RNA world:', [
        ['Ribozymes catalyse reactions', true], ['The ribosome\'s catalytic core is RNA', true], ['RNA can store information', true], ['DNA can catalyse most reactions', false],
      ], 'RNA can be both gene and enzyme.'),
      tune({
        prompt: 'Earth is about 4.6 billion years old; the oldest fossil evidence of life is about 3.5 billion years old. Slide to how long Earth existed **before** that evidence.',
        control: { label: 'Time', min: 0, max: 3, step: 0.1, start: 0.5, unit: 'billion years' },
        value: (t) => t,
        target: 1.1,
        tolerance: 0.05,
        reveal: (t) => `4.6 − 3.5 = 1.1 billion years. You chose ${t}.`,
        why: 'Life appeared relatively soon after Earth cooled enough for liquid water.',
      }),
    ],
  },

  /* ---------------- Unit 8 ---------------- */
  {
    id: 'bio-u8-8-1',
    title: 'Behaviour Bench',
    intro: 'Sort responses to the environment.',
    rounds: [
      match('Match the behaviour.', [
        ['Moth flies toward light', 'Phototaxis'], ['Woodlice move faster in dry areas', 'Kinesis'], ['Bees dance to show food', 'Communication'], ['Plant bends toward light', 'Phototropism'], ['Birds migrate as days shorten', 'Photoperiodism'],
      ], 'Taxis has a direction; kinesis changes speed or turning at random.'),
      sort('Innate or learned?', ['Innate', 'Learned'], [
        ['Spider spins a web', 0], ['Dog salivates at a bell', 1], ['Goslings follow the first moving object (imprinting)', 1], ['Reflex withdrawal from heat', 0], ['Chimp uses a stick to fish termites', 1],
      ], 'Imprinting is a learned behaviour limited to a critical period.'),
      pick('Behaviours that help survival and reproduction…', [
        ['Can be favoured by natural selection', true], ['Have a genetic component', true], ['Are always learned', false], ['Never change', false],
      ], 'Behaviour evolves like any trait.'),
    ],
  },
  {
    id: 'bio-u8-8-2',
    title: 'Energy Pyramid Bench',
    intro: 'Pass energy up the food chain and watch most of it vanish.',
    rounds: [
      tune({
        prompt: 'Producers capture 10 000 kJ. With 10% transfer per level, set the **trophic level** that receives 10 kJ.',
        control: { label: 'Trophic level', min: 1, max: 6, step: 1, start: 2 },
        value: (l) => 10000 * 0.1 ** (l - 1),
        target: 10,
        tolerance: 1,
        readout: (l) => `Energy at level ${l}: ${fmt(10000 * 0.1 ** (l - 1), 3)} kJ`,
        reveal: (l) => `Level ${l} gets ${fmt(10000 * 0.1 ** (l - 1), 3)} kJ. 10 kJ reaches level 4 (tertiary consumers).`,
        why: 'About 90% is lost as heat and waste at each step, which limits food chains to a few levels.',
      }),
      order('Order the food chain.', ['Sun', 'Grass (producer)', 'Grasshopper (primary consumer)', 'Frog (secondary consumer)', 'Snake (tertiary consumer)'], 'Energy enters as light and flows one way.'),
      sort('Where does the carbon go?', ['Into the atmosphere', 'Out of the atmosphere'], [
        ['Respiration', 0], ['Photosynthesis', 1], ['Burning fossil fuels', 0], ['Decomposition', 0], ['Forests growing', 1],
      ], 'Matter cycles; energy does not.'),
    ],
  },
  {
    id: 'bio-u8-8-3',
    title: 'Population Growth Bench',
    intro: 'Grow a population exponentially, then add a limit.',
    rounds: [
      tune({
        prompt: 'Logistic growth with $r$ = 0.5 and $K$ = 1000, starting at 10. Set the time when the population first reaches **half the carrying capacity**.',
        control: { label: 'Time', min: 0, max: 25, step: 0.1, start: 3, unit: 'years' },
        value: (t) => 1000 / (1 + 99 * Math.exp(-0.5 * t)),
        target: 500,
        tolerance: 40,
        readout: (t) => `N = ${fmt(1000 / (1 + 99 * Math.exp(-0.5 * t)), 0)}`,
        reveal: (t) => `At t = ${t}, N = ${fmt(1000 / (1 + 99 * Math.exp(-0.5 * t)), 0)}. N = K/2 at t = ln(99)/0.5 ≈ 9.2 years.`,
        plot: { x: [0, 25], y: [0, 1100], xLabel: 'years', yLabel: 'population N', series: () => [curve((t) => 1000 / (1 + 99 * Math.exp(-0.5 * t)), 0, 25), curve((t) => 10 * Math.exp(0.5 * t), 0, 10)], dots: (t) => [[t, 1000 / (1 + 99 * Math.exp(-0.5 * t))]], guides: [500] },
        why: 'Growth is fastest at K/2; the dashed curve shows unlimited exponential growth for comparison.',
      }),
      sort('r-selected or K-selected?', ['r-selected', 'K-selected'], [
        ['Many small offspring', 0], ['Much parental care', 1], ['Short life span', 0], ['Stable populations near K', 1], ['Elephants', 1], ['Dandelions', 0],
      ], 'Strategies trade offspring number against investment per offspring.'),
      match('Match the formula.', [
        ['dN/dt = rN', 'Exponential growth'], ['dN/dt = rN(K − N)/K', 'Logistic growth'], ['K', 'Carrying capacity'],
      ], 'The (K − N)/K term slows growth as resources run out.'),
    ],
  },
  {
    id: 'bio-u8-8-4',
    title: 'Density Bench',
    intro: 'Decide which factors depend on how crowded a population is.',
    rounds: [
      sort('Density-dependent or density-independent?', ['Density-dependent', 'Density-independent'], [
        ['Disease spreads faster in crowds', 0], ['A flood', 1], ['Competition for food', 0], ['A frost', 1], ['Predation increases with prey density', 0], ['Wildfire', 1],
      ], 'Density-dependent factors grow stronger as the population grows.'),
      pick('Density-dependent factors…', [
        ['Can regulate a population near K', true], ['Act as negative feedback', true], ['Affect a population the same at any size', false], ['Are always weather', false],
      ], 'They push growth down when crowded and allow it when sparse.'),
      tune({
        prompt: 'Per-capita growth rate falls linearly: $r(N) = 0.5(1 - N/K)$ with $K$ = 800. At what $N$ is the per-capita rate **0.1**?',
        control: { label: 'Population N', min: 0, max: 800, step: 10, start: 100 },
        value: (n) => 0.5 * (1 - n / 800),
        target: 0.1,
        tolerance: 0.01,
        readout: (n) => `r(N) = ${fmt(0.5 * (1 - n / 800), 3)}`,
        reveal: (n) => `r = ${fmt(0.5 * (1 - n / 800), 3)} at N = ${n}. It is 0.1 at N = 640.`,
        why: 'As density rises, each individual reproduces less.',
      }),
    ],
  },
  {
    id: 'bio-u8-8-5',
    title: 'Community Bench',
    intro: 'Name the relationship.',
    rounds: [
      match('Match the interaction to its effect (+, −, 0).', [
        ['Mutualism', '+ / +'], ['Commensalism', '+ / 0'], ['Parasitism', '+ / −, host usually survives'], ['Competition', '− / −'], ['Predation', '+ / −, prey is killed'],
      ], 'Interactions are classified by the effect on each species.'),
      sort('Which interaction?', ['Mutualism', 'Parasitism', 'Commensalism'], [
        ['Bees and flowers', 0], ['Tapeworm in an intestine', 1], ['Barnacles on a whale', 2], ['Mycorrhizal fungi and roots', 0], ['Tick on a dog', 1],
      ], 'Ask who benefits and who is harmed.'),
      pick('Removing a keystone species…', [
        ['Can change the whole community', true], ['Has an effect far larger than its biomass', true], ['Has little effect because it is rare', false], ['Always increases diversity', false],
      ], 'Sea otters keep urchins down; without them, kelp forests collapse.'),
    ],
  },
  {
    id: 'bio-u8-8-6',
    title: 'Biodiversity Bench',
    intro: 'Measure diversity and see why it makes ecosystems resilient.',
    rounds: [
      tune({
        prompt: 'Simpson\'s index $D = 1 - \\sum (n/N)^2$. Two species share 100 individuals: species A has $x$, B has $100 - x$. Set $x$ for the **highest diversity**.',
        control: { label: 'Individuals of species A', min: 0, max: 100, step: 1, start: 90 },
        value: (x) => 1 - (x / 100) ** 2 - ((100 - x) / 100) ** 2,
        target: 0.5,
        tolerance: 0.01,
        readout: (x) => `D = ${fmt(1 - (x / 100) ** 2 - ((100 - x) / 100) ** 2, 3)}`,
        reveal: (x) => `D = ${fmt(1 - (x / 100) ** 2 - ((100 - x) / 100) ** 2, 3)}. Even numbers (50/50) give the maximum, 0.5.`,
        plot: { x: [0, 100], y: [0, 0.55], xLabel: 'individuals of A', yLabel: 'Simpson D', series: () => [curve((x) => 1 - (x / 100) ** 2 - ((100 - x) / 100) ** 2, 0, 100)], dots: (x) => [[x, 1 - (x / 100) ** 2 - ((100 - x) / 100) ** 2]] },
        why: 'Diversity counts both richness and evenness.',
      }),
      pick('Why are diverse ecosystems more resilient?', [
        ['Several species can fill the same role', true], ['Some species tolerate the disturbance', true], ['They never face disturbance', false], ['They have fewer food webs', false],
      ], 'Redundancy protects ecosystem function.'),
      sort('Increases or reduces biodiversity?', ['Increases', 'Reduces'], [
        ['Habitat fragmentation', 1], ['Wildlife corridors', 0], ['Monoculture farming', 1], ['Restoring wetlands', 0], ['Invasive species', 1],
      ], 'Connecting and restoring habitat protects diversity.'),
    ],
  },
  {
    id: 'bio-u8-8-7',
    title: 'Disruption Bench',
    intro: 'Trace how a disruption spreads through an ecosystem.',
    rounds: [
      order('Order the steps of eutrophication.', ['Fertiliser runoff adds nitrates and phosphates', 'Algae bloom', 'Algae die', 'Decomposers multiply and use up O₂', 'Fish suffocate (dead zone)'], 'Nutrient pollution ends in oxygen depletion.'),
      match('Match the disruption.', [
        ['Cane toads in Australia', 'Invasive species'], ['Rising CO₂', 'Climate change and ocean acidification'], ['DDT in eagles', 'Biomagnification'], ['El Niño', 'Natural climate disruption'],
      ], 'Disruptions can be natural or human-caused.'),
      tune({
        prompt: 'A pesticide is concentrated **10×** at each trophic level. Water holds 0.002 ppm. Set the level at which concentration first exceeds **1 ppm**.',
        control: { label: 'Trophic level above water', min: 1, max: 6, step: 1, start: 1 },
        value: (l) => (0.002 * 10 ** l > 1 && 0.002 * 10 ** (l - 1) <= 1 ? 1 : 0),
        target: 1,
        tolerance: 0.01,
        readout: (l) => `Concentration: ${fmt(0.002 * 10 ** l, 3)} ppm`,
        reveal: (l) => `Level ${l}: ${fmt(0.002 * 10 ** l, 3)} ppm. It first passes 1 ppm at level 3 (2 ppm).`,
        why: 'Persistent fat-soluble toxins build up because predators eat many contaminated prey.',
      }),
    ],
  },
];
