import type { BenchSpec } from '../types';
import { curve, match, order, pick, sort, tune } from './helpers';

/** One bench per Botanics topic, Units 1–4 (cells and tissues, organs, physiology, diversity). */
export const BOT_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'bot-u1-1-1',
    title: 'Plant Cell Bench',
    intro: 'Take a plant cell apart and put each structure to work.',
    rounds: [
      sort('Which cells have each structure?', ['Plant cells only', 'Both plant and animal cells'], [
        ['Cellulose cell wall', 0], ['Large central vacuole', 0], ['Chloroplast', 0], ['Plasmodesmata', 0], ['Mitochondrion', 1], ['Nucleus', 1], ['Golgi apparatus', 1], ['Plasma membrane', 1],
      ], 'Wall, central vacuole, plastids and plasmodesmata are the plant extras. Everything else is shared.'),
      match('Match each structure to its job.', [
        ['Central vacuole', 'Stores pigments and defensive compounds; gives turgor'],
        ['Chloroplast', 'Photosynthesis'],
        ['Amyloplast', 'Stores starch'],
        ['Plasmodesma', 'Links the cytoplasm of neighbouring cells'],
        ['Lignified secondary wall', 'Rigid support and waterproofing'],
      ], 'Structure follows function: storage, energy capture, communication and support each have their own compartment.'),
      pick('Which statements about turgor are correct?', [
        ['Water enters the vacuole by osmosis', true], ['The wall resists the pressure so the cell does not burst', true], ['The wall decides which solutes enter the cell', false], ['A wilting plant has lost turgor', true], ['Turgor comes from active pumping of water', false],
      ], 'Water always moves by osmosis, never pumped directly. The membrane is selective; the wall resists pressure.'),
    ],
  },
  {
    id: 'bot-u1-1-2',
    title: 'Meristem Bench',
    intro: 'Decide where the plant is growing, and in which direction.',
    rounds: [
      sort('Which kind of growth does each meristem produce?', ['Longer (primary)', 'Thicker (secondary)'], [
        ['Shoot apical meristem', 0], ['Root apical meristem', 0], ['Intercalary meristem of grass', 0], ['Vascular cambium', 1], ['Cork cambium', 1],
      ], 'Apical and intercalary meristems lengthen; the two cambia add girth.'),
      order('Order what happens to a cell as the root tip grows past it.', ['Divides in the apical meristem', 'Elongates as water enters the vacuole', 'Differentiates into a tissue', 'Takes on its mature job (e.g. a root hair)'], 'Division, elongation and differentiation happen in zones, one behind the other.'),
      tune({
        prompt: 'A shoot tip adds **0.4 m** of new stem each year, starting from a height of **1.4 m**. Set the number of years so the tip reaches **5.0 m**.',
        control: { label: 'Years of growth', min: 0, max: 20, step: 1, start: 2 },
        value: (y) => 1.4 + 0.4 * y,
        target: 5,
        tolerance: 0.2,
        readout: (y) => `Height of the shoot tip: ${(1.4 + 0.4 * y).toFixed(1)} m`,
        reveal: (y) => `After ${y} year${y === 1 ? '' : 's'} the tip is at ${(1.4 + 0.4 * y).toFixed(1)} m: it needs 9 years. A nail hammered in at 1.4 m, though, stays at 1.4 m: the trunk below the tip only gets thicker.`,
        why: 'Height is added at the apical meristem alone. The stem below it does not stretch, which is why a mark on a trunk never rises.',
      }),
    ],
  },
  {
    id: 'bot-u1-1-3',
    title: 'Tissue Bench',
    intro: 'Sort the cells of a stem section into the three tissue systems.',
    rounds: [
      sort('Which tissue system does each cell belong to?', ['Dermal', 'Ground', 'Vascular'], [
        ['Epidermis', 0], ['Guard cell', 0], ['Glandular trichome', 0], ['Parenchyma', 1], ['Collenchyma', 1], ['Sclerenchyma fibre', 1], ['Xylem vessel element', 2], ['Sieve-tube element', 2], ['Companion cell', 2],
      ], 'Dermal protects, ground fills and supports, vascular transports.'),
      match('Match each cell type to the clue you would use in a section.', [
        ['Parenchyma', 'Thin walls, living, often full of starch'],
        ['Collenchyma', 'Unevenly thickened walls, flexible, in celery strings'],
        ['Sclerenchyma', 'Very thick lignified walls, usually dead'],
        ['Xylem vessel', 'Wide, dead, open-ended pipe'],
        ['Sieve tube', 'Living, no nucleus, sieve plate at each end'],
      ], 'Wall thickness, lignin and whether the cell is alive separate the cell types under the microscope.'),
      pick('Which plant cells do their job while dead?', [
        ['Xylem vessel elements', true], ['Tracheids', true], ['Sclerenchyma fibres', true], ['Sieve-tube elements', false], ['Guard cells', false],
      ], 'Transport in xylem and support by fibres need only the lignified wall, so the cytoplasm goes. Phloem and guard cells must stay alive.'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'bot-u2-2-1',
    title: 'Root Bench',
    intro: 'Work inwards from the root hair to the xylem, past the gatekeeper.',
    rounds: [
      order('Order the layers water crosses from soil to xylem.', ['Root hair / epidermis', 'Cortex', 'Endodermis (Casparian strip)', 'Pericycle', 'Xylem'], 'The endodermis sits just outside the vascular cylinder, so every solute entering the xylem is screened there.'),
      sort('Which route can water take at each point?', ['Can go through walls (apoplast)', 'Must cross a membrane'], [
        ['Across the cortex', 0], ['Through the cortex air spaces', 0], ['At the Casparian strip', 1], ['Into an endodermal cell', 1],
      ], 'Suberin in the radial endodermal walls blocks the apoplast, so the plant chooses what enters the xylem.'),
      pick('Which belong to the root?', [
        ['Root hairs are extensions of single epidermal cells', true], ['Lateral roots begin in the pericycle', true], ['The root cap senses gravity', true], ['Root hairs are small lateral roots', false], ['Roots photosynthesise', false],
      ], 'Hairs are cell extensions; lateral roots are organs from the pericycle.'),
    ],
  },
  {
    id: 'bot-u2-2-2',
    title: 'Wood and Bark Bench',
    intro: 'Read a trunk from the pith outwards, and count the years.',
    rounds: [
      order('Order the tissues of a woody stem from the centre outwards.', ['Pith', 'Heartwood', 'Sapwood', 'Vascular cambium', 'Secondary phloem', 'Cork'], 'Wood is added inwards and bark outwards, so the oldest wood is central and the newest just inside the cambium.'),
      sort('Is each part wood or bark?', ['Wood (inside the cambium)', 'Bark (outside the cambium)'], [
        ['Secondary xylem', 0], ['Heartwood', 0], ['Sapwood', 0], ['Secondary phloem', 1], ['Cork cambium', 1], ['Cork', 1],
      ], 'The vascular cambium is the dividing line: everything outside it is bark.'),
      tune({
        prompt: 'A trunk adds one ring a year. Set the number of years so that a stump shows **34** rings.',
        control: { label: 'Years of growth', min: 1, max: 80, step: 1, start: 8 },
        value: (y) => y,
        target: 34,
        tolerance: 0.5,
        readout: (y) => `Rings on the stump: ${y}`,
        reveal: (y) => `${y} growing seasons give ${y} rings. Ring width records how good each year was for growth.`,
        why: 'One ring of early wood plus late wood is laid down per growing season, so rings count years and their width records conditions.',
      }),
    ],
  },
  {
    id: 'bot-u2-2-3',
    title: 'Leaf Bench',
    intro: 'Build a leaf from the cuticle down and set the stomata to work.',
    rounds: [
      order('Order the layers of a leaf from the top surface down.', ['Cuticle', 'Upper epidermis', 'Palisade mesophyll', 'Spongy mesophyll', 'Lower epidermis with stomata'], 'Photosynthesis is packed near the light; air spaces and pores are kept on the shaded side.'),
      match('Match each leaf feature to what it does.', [
        ['Cuticle', 'Limits water loss'],
        ['Palisade mesophyll', 'Most photosynthesis'],
        ['Spongy mesophyll', 'Air spaces for CO₂ diffusion'],
        ['Guard cells', 'Open and close the pore'],
        ['Vein', 'Brings water, takes sugar away'],
      ], 'Each layer solves one part of the leaf’s problem: capture light, admit CO₂, keep water.'),
      tune({
        prompt: 'A nail-varnish impression covers **0.15 mm²**. Set the number of stomata you count so the density comes to **240 per mm²**.',
        control: { label: 'Stomata counted in the field of view', min: 0, max: 80, step: 1, start: 10 },
        value: (n) => n / 0.15,
        target: 240,
        tolerance: 4,
        readout: (n) => `Density: ${(n / 0.15).toFixed(0)} per mm²`,
        reveal: (n) => `${n} stomata in 0.15 mm² is ${(n / 0.15).toFixed(0)} per mm². You need 36 stomata.`,
        why: 'Density = count ÷ area. Sun leaves have more stomata per mm² than shade leaves of the same plant.',
      }),
    ],
  },
  {
    id: 'bot-u2-2-4',
    title: 'Flower Bench',
    intro: 'Dissect a flower whorl by whorl and read its formula.',
    rounds: [
      order('Order the floral whorls from the outside in.', ['Sepals (calyx)', 'Petals (corolla)', 'Stamens (androecium)', 'Carpels (gynoecium)'], 'The order never changes, which is why a flower can be dissected the same way every time.'),
      match('Match each part to its job.', [
        ['Sepal', 'Protects the bud'],
        ['Petal', 'Attracts pollinators'],
        ['Anther', 'Makes pollen'],
        ['Stigma', 'Receives pollen'],
        ['Ovary', 'Contains ovules; becomes the fruit'],
      ], 'Protect, attract, deliver, receive, develop: one job per part.'),
      sort('What does each flower condition mean?', ['Both sexes in one flower', 'Separate male and female flowers'], [
        ['Perfect (bisexual) flower', 0], ['Tulip flower with stamens and carpels', 0], ['Monoecious plant such as maize', 1], ['Dioecious plant such as holly', 1],
      ], 'Perfect flowers carry both; monoecious and dioecious species separate the sexes into different flowers or plants.'),
    ],
  },
  {
    id: 'bot-u2-2-5',
    title: 'Fruit and Seed Bench',
    intro: 'Follow a flower into fruit, then germinate the seed.',
    rounds: [
      match('Match each flower part to what it becomes.', [
        ['Ovule', 'Seed'],
        ['Ovary', 'Fruit'],
        ['Fertilised egg', 'Embryo'],
        ['Ovary wall', 'Pericarp'],
      ], 'Fruit and seed are the flower’s own parts, grown on after fertilisation.'),
      sort('Classify each fruit.', ['Berry', 'Drupe', 'Dry and splitting', 'Dry and not splitting'], [
        ['Tomato', 0], ['Grape', 0], ['Cherry', 1], ['Olive', 1], ['Poppy capsule', 2], ['Pea pod', 2], ['Sunflower achene', 3], ['Wheat grain', 3],
      ], 'Fruit type follows the pericarp: all fleshy (berry), stony inner layer (drupe), dry and dehiscent, or dry and indehiscent.'),
      order('Order the events of germination.', ['The dry seed imbibes water', 'Gibberellin triggers amylase', 'Starch is broken down to sugars', 'The radicle emerges', 'The shoot reaches the light'], 'Water first, then enzymes, then the food store is mobilised, then the root, then the shoot.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'bot-u3-3-1',
    title: 'Photosynthesis Bench',
    intro: 'Choose a photosynthetic strategy for the weather, then run a chromatogram.',
    rounds: [
      sort('Which strategy does each plant use?', ['C3', 'C4', 'CAM'], [
        ['Wheat', 0], ['Rice', 0], ['Maize', 1], ['Sugar cane', 1], ['Cactus', 2], ['Pineapple', 2],
      ], 'C4 separates CO₂ capture from the Calvin cycle in space; CAM separates them in time; C3 does neither and does best when it is cool and moist.'),
      match('Match each strategy or term to its key feature.', [
        ['C4 photosynthesis', 'PEP carboxylase in mesophyll, rubisco in the bundle sheath'],
        ['CAM photosynthesis', 'Stomata open at night; malic acid stored in the vacuole'],
        ['Photorespiration', 'Rubisco fixes O₂ instead of CO₂ and wastes carbon'],
        ['Limiting factor', 'The factor in shortest supply sets the rate'],
      ], 'Each adaptation is a different answer to the same flaw in rubisco.'),
      tune({
        prompt: 'In a chromatogram the solvent front moved **9.0 cm**. Set how far a pigment spot moved so that its $R_f$ is **0.60**.',
        control: { label: 'Distance moved by the pigment (cm)', min: 0, max: 9, step: 0.1, start: 1.5, unit: 'cm' },
        value: (d) => d / 9,
        target: 0.6,
        tolerance: 0.02,
        readout: (d) => `R_f = ${(d / 9).toFixed(2)}`,
        reveal: (d) => `${d.toFixed(1)} ÷ 9.0 = ${(d / 9).toFixed(2)}. An Rf of 0.60 needs a spot 5.4 cm from the origin.`,
        why: 'Rf = pigment distance ÷ solvent distance. Less polar pigments such as carotene travel furthest in a non-polar solvent, so they have high Rf.',
      }),
    ],
  },
  {
    id: 'bot-u3-3-2',
    title: 'Transpiration Bench',
    intro: 'Pull water up a tree, then measure uptake with a potometer.',
    rounds: [
      order('Order the steps of cohesion–tension, starting at the leaf.', ['Water evaporates from mesophyll walls', 'Water vapour leaves through the stomata', 'Tension develops in the leaf water', 'The cohesive column is pulled up the xylem', 'Water enters the root from the soil'], 'The pull starts at the top. Evaporation creates tension, and cohesion passes it down an unbroken column.'),
      sort('Does each condition speed transpiration up or slow it down?', ['Faster', 'Slower'], [
        ['Bright light', 0], ['Wind', 0], ['Dry air', 0], ['High humidity', 1], ['Darkness', 1], ['Stomatal closure in drought', 1],
      ], 'Anything that opens stomata or steepens the water-vapour gradient speeds transpiration.'),
      tune({
        prompt: 'A potometer tube has a cross-section of **0.8 mm²**. Set the distance the bubble moves in 10 minutes so the uptake rate is **3.6 mm³ per minute**.',
        control: { label: 'Bubble movement in 10 min (mm)', min: 0, max: 120, step: 1, start: 10, unit: 'mm' },
        value: (d) => (d * 0.8) / 10,
        target: 3.6,
        tolerance: 0.1,
        readout: (d) => `Rate: ${((d * 0.8) / 10).toFixed(2)} mm³/min`,
        reveal: (d) => `${d} mm × 0.8 mm² = ${(d * 0.8).toFixed(1)} mm³ in 10 min, so ${((d * 0.8) / 10).toFixed(2)} mm³/min. You need 45 mm.`,
        why: 'Volume = length × cross-sectional area, and rate = volume ÷ time. A potometer measures uptake, most of which is transpired.',
        plot: {
          x: [0, 120],
          y: [0, 10],
          xLabel: 'bubble movement (mm)',
          yLabel: 'rate (mm³/min)',
          series: () => [curve((d) => (d * 0.8) / 10, 0, 120, 40)],
          dots: (d) => [[d, (d * 0.8) / 10]],
          guides: [3.6],
        },
      }),
    ],
  },
  {
    id: 'bot-u3-3-3',
    title: 'Phloem Bench',
    intro: 'Load sugar at a source, unload it at a sink, and let the pressure do the work.',
    rounds: [
      order('Order the steps of pressure flow.', ['Sucrose is actively loaded into the sieve tube at the source', 'Water follows by osmosis, raising the pressure', 'Sap flows in bulk towards the low-pressure end', 'Sucrose is unloaded at the sink', 'Water leaves and the pressure falls'], 'Loading builds pressure, unloading releases it, and the sap flows down the pressure gradient.'),
      sort('In midsummer, is each organ a source or a sink?', ['Source', 'Sink'], [
        ['Mature sunlit leaf', 0], ['Growing fruit', 1], ['Root tip', 1], ['Young expanding leaf', 1], ['Potato tuber being filled', 1], ['Second mature leaf', 0],
      ], 'A source exports sugar; a sink imports it. The same organ can swap roles with the season.'),
      pick('Which statements about the two transport tissues are correct?', [
        ['Xylem flow is driven by tension (negative pressure)', true], ['Phloem flow is driven by positive pressure', true], ['Phloem can carry sap upwards or downwards', true], ['Xylem conducting cells are alive', false], ['Phloem only carries sugar downwards', false],
      ], 'Xylem: dead cells, one way, pulled. Phloem: living cells, either way, pushed.'),
    ],
  },
  {
    id: 'bot-u3-3-4',
    title: 'Mineral Nutrition Bench',
    intro: 'Diagnose a sick plant from where the yellowing is.',
    rounds: [
      match('Match each nutrient to its role.', [
        ['Nitrogen', 'Amino acids, nucleotides, chlorophyll'],
        ['Phosphorus', 'ATP, DNA, phospholipids'],
        ['Potassium', 'Osmotic balance and stomatal opening'],
        ['Magnesium', 'The centre of the chlorophyll molecule'],
        ['Calcium', 'Cell walls and signalling'],
      ], 'Deficiency symptoms follow directly from these roles.'),
      sort('Where does deficiency show first?', ['Older leaves (mobile in phloem)', 'Younger leaves (immobile)'], [
        ['Nitrogen', 0], ['Magnesium', 0], ['Potassium', 0], ['Iron', 1], ['Calcium', 1], ['Boron', 1],
      ], 'If the plant can move a nutrient to its growing tips, the old leaves suffer first. If it cannot, the new leaves do.'),
      pick('Which are true about nitrogen supply?', [
        ['Plants cannot use N₂ gas directly', true], ['Legumes host rhizobia that fix nitrogen in root nodules', true], ['Plants take up nitrate and ammonium', true], ['Plants fix nitrogen in their own chloroplasts', false], ['Nitrogen is a micronutrient', false],
      ], 'Nitrogen is a macronutrient, taken up as ions; only bacteria fix N₂.'),
    ],
  },
  {
    id: 'bot-u3-3-5',
    title: 'Hormone Bench',
    intro: 'Dose a plant with five hormones and watch what each one does.',
    rounds: [
      match('Match each hormone to its best-known effect.', [
        ['Auxin', 'Cell elongation and apical dominance'],
        ['Gibberellin', 'Stem elongation and seed germination'],
        ['Cytokinin', 'Cell division and release of side buds'],
        ['Abscisic acid', 'Stomatal closure in drought'],
        ['Ethylene', 'Fruit ripening and leaf fall'],
      ], 'Five signals cover most of what a plant does to coordinate growth.'),
      sort('Which hormone ratio in tissue culture gives which result?', ['More auxin', 'More cytokinin'], [
        ['Roots form', 0], ['Rooting powder for cuttings', 0], ['Shoots form', 1], ['Side buds grow out', 1],
      ], 'The auxin : cytokinin ratio decides whether cultured cells become roots or shoots.'),
      pick('Which observations are explained by apical dominance?', [
        ['Pinching the tip of a basil plant makes it bushier', true], ['Auxin paste on a cut stem keeps side buds dormant', true], ['A tall unpruned shoot has few side branches', true], ['Mowing a lawn kills the grass', false], ['Removing the tip stops all growth forever', false],
      ], 'Auxin from the tip suppresses side buds; remove the tip and they are released.'),
    ],
  },
  {
    id: 'bot-u3-3-6',
    title: 'Tropism Bench',
    intro: 'Bend a shoot, turn a root and break a night.',
    rounds: [
      match('Match each response to its stimulus and mechanism.', [
        ['Phototropism', 'Light: auxin moves to the shaded side'],
        ['Gravitropism', 'Gravity: statoliths settle, auxin redistributes'],
        ['Thigmotropism', 'Touch: tendrils coil around a support'],
        ['Photoperiodism', 'Night length, measured by phytochrome'],
      ], 'Each response has its own sensor, but auxin carries out most of the bending.'),
      sort('Which way does each organ grow?', ['Towards the stimulus', 'Away from the stimulus'], [
        ['Shoot, with respect to light', 0], ['Root, with respect to gravity', 0], ['Shoot, with respect to gravity', 1], ['Root, with respect to light', 1],
      ], 'Shoots are positively phototropic and negatively gravitropic; roots are the reverse.'),
      pick('Which results support the idea that plants measure the length of the night?', [
        ['A flash of light in the middle of a long night stops a short-day plant flowering', true], ['A short-day plant flowers when nights are long', true], ['A brief dark period in the middle of the day has little effect', true], ['Short-day plants flower when days are long', false], ['Day-neutral plants ignore photoperiod', true],
      ], 'Night-break experiments are the classic evidence that uninterrupted darkness is what counts.'),
    ],
  },
  {
    id: 'bot-u3-3-7',
    title: 'Plant Defence Bench',
    intro: 'Arm a plant against insects, fungi and grazers, and keep it from poisoning itself.',
    rounds: [
      sort('Is each defence physical or chemical?', ['Physical', 'Chemical'], [
        ['Thorns', 0], ['Thick waxy cuticle', 0], ['Calcium oxalate raphides', 0], ['Bitter alkaloids', 1], ['Tannins that bind proteins', 1], ['Essential oils in trichomes', 1],
      ], 'Physical defences stop the attacker’s mouthparts; chemical defences make the plant unpleasant or toxic.'),
      match('Match each compound class to its defensive job.', [
        ['Alkaloids', 'Bitter; act on animal nerves'],
        ['Cardiac glycosides', 'Attack the heart’s ion pump'],
        ['Tannins', 'Bind proteins; astringent'],
        ['Terpenoid oils', 'Repel insects and inhibit microbes'],
      ], 'Classes of secondary metabolite map onto different kinds of attacker.'),
      order('Order the two-component defence of a cyanogenic seed, from intact to dangerous.', ['Glycoside stored in the vacuole, enzyme kept separate', 'Tissue is crushed by chewing', 'Enzyme meets the glycoside', 'Hydrogen cyanide is released'], 'Keeping substrate and enzyme apart lets a plant hold a poison safely until it is attacked.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'bot-u4-4-1',
    title: 'Naming Bench',
    intro: 'Write the names properly, then place the ranks.',
    rounds: [
      sort('Is each name written correctly?', ['Correct', 'Incorrect'], [
        ['Atropa belladonna', 0], ['Digitalis purpurea L.', 0], ['Mentha × piperita', 0], ['Atropa Belladonna', 1], ['atropa belladonna', 1], ['ATROPA BELLADONNA', 1],
      ], 'Genus capitalised, epithet lower case, the whole binomial italic; an author abbreviation may follow.'),
      order('Order the ranks from the largest to the smallest.', ['Kingdom', 'Division', 'Class', 'Order', 'Family', 'Genus', 'Species'], 'Orders end in -ales and families in -aceae, which is a quick way to tell the two apart.'),
      match('Match each traditional family name to its modern equivalent.', [
        ['Compositae', 'Asteraceae'],
        ['Labiatae', 'Lamiaceae'],
        ['Umbelliferae', 'Apiaceae'],
        ['Leguminosae', 'Fabaceae'],
        ['Gramineae', 'Poaceae'],
      ], 'Older pharmacognosy books use the left-hand names, so both are worth knowing.'),
    ],
  },
  {
    id: 'bot-u4-4-2',
    title: 'Moss and Fern Bench',
    intro: 'Decide which generation you are looking at, and what it needs.',
    rounds: [
      sort('Which generation is the large, conspicuous plant?', ['Gametophyte is dominant', 'Sporophyte is dominant'], [
        ['Moss', 0], ['Liverwort', 0], ['Fern', 1], ['Clubmoss', 1], ['Pine', 1], ['Rose', 1],
      ], 'Bryophytes are the only land plants whose visible body is the haploid gametophyte.'),
      order('Order the fern life cycle, starting from the frond.', ['Sporophyte frond with sori', 'Meiosis in sporangia makes spores', 'Spore grows into a small prothallus', 'Sperm swims to the egg in a film of water', 'Zygote grows into a new frond'], 'Even in a tall fern, fertilisation still happens on a tiny gametophyte and still needs water.'),
      pick('Which are true of seedless plants?', [
        ['Mosses have no true xylem or phloem', true], ['Fern sperm must swim through water', true], ['Ferns produce spores, not seeds', true], ['Fern spores contain an embryo and food store', false], ['Mosses grow very tall because of lignified tissue', false],
      ], 'A spore is one cell; a seed is an embryo with food and a coat.'),
    ],
  },
  {
    id: 'bot-u4-4-3',
    title: 'Gymnosperm Bench',
    intro: 'Meet the cone bearers and the two inventions that got plants off the water.',
    rounds: [
      sort('Which group does each plant belong to?', ['Conifer', 'Cycad', 'Ginkgo', 'Gnetophyte'], [
        ['Pine', 0], ['Yew', 0], ['Juniper', 0], ['Sago palm (Cycas)', 1], ['Ginkgo biloba', 2], ['Ephedra', 3],
      ], 'Four living gymnosperm groups; conifers are much the largest.'),
      match('Match each gymnosperm to what it gives us.', [
        ['Pacific yew', 'Paclitaxel, an anticancer drug'],
        ['Ephedra', 'Ephedrine'],
        ['Pine', 'Turpentine and colophony from resin'],
        ['Ginkgo', 'Standardised leaf extracts'],
      ], 'Gymnosperms supply resins, alkaloids and one of the most important anticancer drugs.'),
      pick('Which statements about seeds and pollen are correct?', [
        ['Pollen carries sperm through the air, so no water is needed', true], ['A seed holds an embryo, a food store and a coat', true], ['Gymnosperm seeds sit exposed on cone scales', true], ['Gymnosperms enclose their seeds in a fruit', false], ['Juniper “berries” are true fruits', false],
      ], 'Fruits are an angiosperm invention; gymnosperm seeds are naked.'),
    ],
  },
  {
    id: 'bot-u4-4-4',
    title: 'Family Bench',
    intro: 'Key out the families a pharmacognosist meets most.',
    rounds: [
      sort('Monocot or eudicot?', ['Monocot', 'Eudicot'], [
        ['One cotyledon', 0], ['Parallel leaf veins', 0], ['Flower parts in threes', 0], ['Scattered stem bundles', 0], ['Two cotyledons', 1], ['Net leaf veins', 1], ['Flower parts in fives', 1], ['Ring of stem bundles', 1],
      ], 'Four characters usually agree, which makes the split easy to call.'),
      match('Match each family to a character you can see or smell.', [
        ['Lamiaceae', 'Square stem, opposite leaves, aromatic'],
        ['Apiaceae', 'Flowers in umbels, aromatic fruits'],
        ['Asteraceae', 'Many tiny flowers in one head'],
        ['Fabaceae', 'Pea-like flowers and a pod'],
        ['Solanaceae', 'Five fused petals, berry or capsule'],
      ], 'Family characters are the fastest route into an identification.'),
      pick('Which plants belong to the Solanaceae?', [
        ['Deadly nightshade', true], ['Datura', true], ['Tobacco', true], ['Potato', true], ['Peppermint', false], ['Poison hemlock', false],
      ], 'The nightshade family mixes staple foods with some of the most toxic plants, which is why family alone never tells you a plant is safe.'),
    ],
  },
  {
    id: 'bot-u4-4-5',
    title: 'Pollination Bench',
    intro: 'Match each flower to its pollinator, then run double fertilisation.',
    rounds: [
      match('Match each flower design to its pollinator.', [
        ['Small, green, no scent, feathery stigmas', 'Wind'],
        ['Blue and yellow, scented, nectar guides', 'Bees'],
        ['Red, tubular, lots of dilute nectar, scentless', 'Birds'],
        ['Pale, large, strongly scented at night', 'Moths'],
      ], 'Floral traits track the senses and needs of the pollinator.'),
      order('Order the steps from pollination to seed.', ['Pollen lands on the stigma', 'A pollen tube grows down the style', 'Two sperm are delivered to the ovule', 'One sperm fuses with the egg; the other with two polar nuclei', 'Embryo and triploid endosperm develop'], 'Pollination is the arrival of pollen; fertilisation comes later, inside the ovule.'),
      sort('How many chromosome sets does each tissue have?', ['Haploid (n)', 'Diploid (2n)', 'Triploid (3n)'], [
        ['Pollen grain', 0], ['Egg cell', 0], ['Zygote', 1], ['Embryo', 1], ['Endosperm', 2],
      ], 'Double fertilisation is why the food store is triploid while the embryo is diploid.'),
    ],
  },
  {
    id: 'bot-u4-4-6',
    title: 'Identification Bench',
    intro: 'Run a key, then judge how strong your evidence is.',
    rounds: [
      order('Order the steps of a careful identification.', ['Collect the whole plant, with flowers or fruit if possible', 'Note habit, stem, leaves, flowers and smell', 'Work through a dichotomous key', 'Compare with a herbarium specimen or reliable flora', 'Record the find, and keep a voucher if it matters'], 'Several characters and a reference comparison, in that order; a photo alone is the weakest evidence.'),
      sort('How strong is each piece of evidence for an identification?', ['Strong', 'Weak on its own'], [
        ['Flower structure plus fruit type plus a key', 0], ['Comparison with a herbarium specimen', 0], ['A matching microscopic character and TLC fingerprint', 0], ['A phone app’s guess from one leaf photo', 1], ['It smelled right', 1], ['It grew next to a plant I know', 1],
      ], 'Single characters and app guesses are starting points. Identification needs several independent lines of evidence.'),
      pick('Which characters are useful in a key?', [
        ['Leaf arrangement (alternate, opposite, whorled)', true], ['Whether the stem is square or round', true], ['Ovary position (superior or inferior)', true], ['Fruit type', true], ['How tall the plant looked to me', false],
      ], 'Good key characters are discrete and repeatable, not impressions.'),
    ],
  },
];
