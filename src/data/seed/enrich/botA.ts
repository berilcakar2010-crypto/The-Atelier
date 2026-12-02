import type { Enrichment } from './kit';

/** Botany: Units 1–4 (cells and tissues, organs, physiology, diversity and identification). */
export const botEnrichA: Record<string, Enrichment> = {
  'bot-u1-1-1': {
    x: ['Why plants rely on turgor', 'A non-woody plant is a hydrostatic skeleton: millions of vacuoles push against walls that resist stretching, like an inflated tyre. When water is lost faster than it is replaced, turgor drops and the plant wilts. The same pressure drives cell growth, because loosened walls stretch only while turgor pushes on them.'],
    steps: [
      ['A cell is placed in concentrated salt solution. Water moves…', 'Which side has the lower water potential?', ['Out of the vacuole, so the protoplast shrinks from the wall', 'Into the vacuole', 'Nowhere, because the wall blocks water'], 'This is plasmolysis.'],
      ['Which stain colours starch grains blue-black?', 'A common lab reagent.', ['Iodine (Lugol’s solution)', 'Methylene blue', 'Sudan III'], 'Iodine forms a coloured complex with amylose.'],
    ],
    qs: [
      { stem: 'A mature cell’s central vacuole fills 85% of a cell volume of 20 000 µm³. Vacuole volume in µm³?', skill: 'application', num: 17000, tol: 1, sol: '0.85 × 20 000 = 17 000 µm³.', concept: 'Central vacuole' },
      { stem: 'Fungal cell walls are made of chitin, not cellulose. A drug that blocks cellulose synthesis would most likely…', skill: 'transfer', opts: [['Harm plant cell wall formation but not fungal walls', 'Correct.'], ['Harm both equally', 'Different polymers.'], ['Harm animal cells most', 'Animal cells have no wall.'], ['Have no effect on any cell', 'Plants need cellulose.']], sol: 'A drug targets a specific pathway; organisms without it are unaffected.', concept: 'Distinctive structures of plant cells' },
    ],
  },
  'bot-u1-1-2': {
    x: ['Meristems and immortality', 'Because meristems keep a pool of undifferentiated cells for life, some plants live for thousands of years (bristlecone pines, clonal aspen stands). Gardeners use this: a cutting with a node contains meristems able to rebuild a whole plant.'],
    steps: [
      ['A nail is hammered into a tree trunk 1 m above the ground. Twenty years later it is…', 'Where does a trunk get longer?', ['Still 1 m up, because trunks grow taller only at the tip', 'Higher, because the trunk stretches', 'Lower'], 'Primary growth happens at apical meristems only.'],
      ['Which meristem lets grass regrow after mowing?', 'Its position is at the leaf base.', ['Intercalary meristem', 'Apical meristem', 'Cork cambium'], 'It sits below the cut.'],
    ],
    qs: [
      { stem: 'A root tip grows 1.5 mm per hour. How many millimetres does it grow in a day?', skill: 'application', num: 36, tol: 0.1, sol: '1.5 × 24 = 36 mm.', concept: 'Primary growth' },
      { stem: 'A gardener pinches out the shoot tip of a basil plant. What happens and why?', skill: 'transfer', opts: [['Side shoots grow because the apical source of auxin is removed', 'Correct: apical dominance is released.'], ['The plant stops growing', 'Lateral buds take over.'], ['The roots grow longer instead', 'Not the main effect.'], ['Nothing changes', 'Branching increases.']], sol: 'Removing the apical meristem releases lateral buds.', concept: 'Apical meristems and branching' },
    ],
  },
  'bot-u1-1-3': {
    ex: ['Identifying tissues in celery', 'A thin slice of celery leaf stalk is stained and viewed. Name the tissue in (a) the "strings", (b) the bulk of the white flesh, (c) the bundles that turn red when the stalk stands in red ink.', '(a) Collenchyma: living cells with unevenly thickened walls giving flexible support. (b) Parenchyma: thin-walled storage cells. (c) Xylem in the vascular bundles carries the dye upwards in the transpiration stream.'],
    steps: [
      ['Which conducting cells are dead at maturity?', 'Their walls form the pipe.', ['Xylem vessel elements and tracheids', 'Sieve-tube elements', 'Companion cells'], 'Xylem.'],
      ['Gritty cells in pear flesh are…', 'Thick lignified walls.', ['Sclereids (sclerenchyma)', 'Parenchyma', 'Guard cells'], 'Stone cells.'],
    ],
    qs: [
      { stem: 'A section has 12 vascular bundles in a ring. In a eudicot, how many phloem groups would you normally see?', skill: 'application', num: 12, tol: 0.01, sol: 'Each bundle has its own phloem on the outer side.', concept: 'Vascular tissue' },
      { stem: 'A powdered leaf sample shows many lignified fibres and few stomata. What is most likely?', skill: 'transfer', opts: [['It includes much stem material, not just leaf', 'Correct: fibres point to stems; leaf powder is rich in stomata.'], ['It is pure leaf', 'Leaves show many stomata.'], ['It is a root hair sample', 'No.'], ['Lignin proves it is a seed', 'No.']], sol: 'Microscopic characters reveal which organs are in a powder.', concept: 'Microscopic characters in identification' },
    ],
  },
  'bot-u2-2-1': {
    ex: ['Following water into a root', 'Trace a water molecule from soil to xylem in a young eudicot root, naming the barrier.', 'Soil → root hair → cortex (through cell walls or from cell to cell) → endodermis, where the Casparian strip blocks the wall route, so water must cross a plasma membrane → pericycle → xylem. The membrane crossing lets the root choose which ions enter.'],
    x: ['Mycorrhizae extend the root', 'Most plants partner with fungi whose threads (hyphae) reach far beyond root hairs. The fungus supplies phosphate and water; the plant pays in sugar. Up to a fifth of a plant’s carbon can go to its fungal partners.'],
    steps: [
      ['Lateral roots start in the…', 'Just inside the endodermis.', ['Pericycle', 'Epidermis', 'Root cap'], 'They grow out through the cortex.'],
      ['Which part of a root senses gravity?', 'Statoliths.', ['Root cap', 'Zone of maturation', 'Pericycle'], 'Starch-filled cells in the cap.'],
    ],
    qs: [
      { stem: 'A root hair zone has 400 hairs per mm² over 50 mm². How many hairs?', skill: 'application', num: 20000, tol: 1, sol: '400 × 50 = 20 000.', concept: 'Root hairs and surface area' },
      { stem: 'Transplanted seedlings often wilt for a few days. The best explanation?', skill: 'transfer', opts: [['Fine root hairs are torn off, so water uptake falls', 'Correct.'], ['The Casparian strip dissolves', 'No.'], ['Leaves stop transpiring', 'Then they would not wilt.'], ['Too much water enters', 'The opposite.']], sol: 'Most absorption happens through root hairs.', concept: 'Root hairs and surface area' },
    ],
  },
  'bot-u2-2-2': {
    x: ['Dendrochronology', 'Ring widths vary with each year’s weather, so trees in one region share a pattern. Matching patterns from living trees, old beams and buried wood builds year-by-year chronologies reaching back over 10 000 years, used to date buildings and calibrate radiocarbon dates.'],
    steps: [
      ['A stem cross-section has scattered vascular bundles. It is probably a…', 'Ring or scattered?', ['Monocot', 'Eudicot', 'Gymnosperm'], 'Scattered bundles mark monocots.'],
      ['A trunk shows 37 annual rings. Age at that height (years)?', 'One ring per year.', 37, '37 years.'],
    ],
    qs: [
      { stem: 'A tree’s radius grew from 12 cm to 18 cm over 15 rings. Mean ring width in mm?', skill: 'application', num: 4, tol: 0.01, sol: '60 mm / 15 = 4 mm.', concept: 'Reading tree rings' },
      { stem: 'Why does removing a full ring of bark ("girdling") kill a tree, often slowly?', skill: 'transfer', opts: [['The phloem is cut, so roots starve of sugar', 'Correct: xylem still carries water for a while.'], ['The xylem is cut immediately', 'Wood is inside the bark.'], ['Bark makes the sugar', 'Leaves do.'], ['It lets in too much air', 'No.']], sol: 'Bark contains phloem; roots die when their sugar supply stops.', concept: 'Bark contains phloem' },
    ],
  },
  'bot-u2-2-3': {
    ex: ['Reading a leaf section', 'A leaf section shows a thick cuticle, stomata sunk in pits and rolled edges. Explain these features.', 'They are xerophytic adaptations. The thick cuticle cuts water loss through the epidermis. Sunken stomata and a rolled leaf trap humid air, lowering the water potential gradient and slowing transpiration. Marram grass and oleander show these features.'],
    steps: [
      ['Where does most photosynthesis happen in a leaf?', 'Tall, packed cells.', ['Palisade mesophyll', 'Spongy mesophyll', 'Upper epidermis'], 'Most chloroplasts.'],
      ['Guard cells open the pore when they…', 'Ions then water.', ['Take up K⁺ and water', 'Lose K⁺', 'Lose water'], 'Turgid guard cells bow apart.'],
    ],
    qs: [
      { stem: 'A field of view of 0.2 mm² shows 50 stomata. Stomatal density per mm²?', skill: 'application', num: 250, tol: 0.5, sol: '50 / 0.2 = 250 per mm².', concept: 'Stomatal density' },
      { stem: 'Fossil leaves from a period of high atmospheric CO₂ have fewer stomata. Why might this be?', skill: 'transfer', opts: [['Plants needed fewer pores to take in enough CO₂, and so lost less water', 'Correct.'], ['High CO₂ destroys stomata', 'No.'], ['Leaves were larger', 'Density is per area.'], ['There was more rain', 'Not the link.']], sol: 'Stomatal density responds to CO₂ and is used to estimate past CO₂ levels.', concept: 'Stomatal density' },
    ],
  },
  'bot-u2-2-4': {
    ex: ['Reading a flower', 'A flower has 5 sepals, 5 petals, many stamens and a superior ovary of 5 fused carpels. Describe it.', 'It is complete and perfect (both sexes), with parts in fives, so a eudicot. The ovary sits above the attachment of the other whorls. Floral formula: K5 C5 A∞ G(5) with a line under G for superior.'],
    x: ['Flowers as modified leaves: the ABC model', 'Three classes of genes (A, B, C) decide the identity of each whorl: A alone gives sepals, A + B petals, B + C stamens, C alone carpels. Mutants with a gene missing turn one whorl into another, as in double flowers where stamens become petals.'],
    steps: [
      ['Which whorl produces pollen?', 'Filament and anther.', ['Stamens', 'Carpels', 'Sepals'], 'The androecium.'],
      ['Holly bears male and female flowers on separate plants. It is…', 'Two houses.', ['Dioecious', 'Monoecious', 'Perfect'], 'Dioecious.'],
    ],
    qs: [
      { stem: 'A flower has 3 sepals, 3 petals, 6 stamens and 3 fused carpels. How many floral parts in total (counting each carpel)?', skill: 'application', num: 15, tol: 0.01, sol: '3 + 3 + 6 + 3 = 15.', concept: 'Floral whorls' },
      { stem: 'A flower is tubular, red, unscented, with lots of dilute nectar. Its most likely pollinator?', skill: 'transfer', opts: [['Birds', 'Correct: birds see red and have little sense of smell.'], ['Bats', 'Bat flowers are pale and night-scented.'], ['Bees', 'Bees see red poorly.'], ['Wind', 'Wind flowers lack petals and nectar.']], sol: 'Pollination syndromes link flower traits to pollinators.', concept: 'Pollination syndromes' },
    ],
  },
  'bot-u2-2-5': {
    ex: ['Classifying fruits', 'Classify: tomato, cherry, apple, pea pod.', 'Tomato: berry (whole pericarp fleshy). Cherry: drupe (stony inner layer). Apple: pome (flesh from the receptacle around the core). Pea pod: legume, a dry fruit that splits along two seams.'],
    x: ['Seed banks', 'Dry, cold storage keeps many seeds alive for decades or centuries. The Svalbard Global Seed Vault holds over a million samples. Some seeds ("recalcitrant", such as avocado and oak) die when dried and must be kept alive as plants or frozen tissue.'],
    steps: [
      ['After fertilisation, the ovary becomes the…', 'Ovule → seed.', ['Fruit', 'Seed', 'Endosperm'], 'Ovary → fruit.'],
      ['The first structure to emerge when a seed germinates?', 'Embryonic root.', ['Radicle', 'Plumule', 'Cotyledon'], 'The radicle anchors the seedling.'],
    ],
    qs: [
      { stem: '200 seeds are sown and 168 germinate. Germination percentage?', skill: 'application', num: 84, tol: 0.1, sol: '168/200 = 84%.', concept: 'Germination' },
      { stem: 'Seeds of a fire-adapted shrub stay dormant for years. What triggers germination most plausibly?', skill: 'transfer', opts: [['Heat or smoke chemicals after a fire', 'Correct.'], ['Cool, shaded soil', 'That favours waiting.'], ['Being eaten', 'Some, but not fire-adapted shrubs.'], ['Darkness', 'No.']], sol: 'Dormancy ties germination to conditions that favour seedlings, such as cleared ground after fire.', concept: 'Seed dormancy and dispersal' },
    ],
  },
  'bot-u3-3-1': {
    ex: ['Why maize beats wheat in heat', 'On a hot, dry day both crops partly close their stomata. Explain why maize keeps fixing carbon well while wheat slows.', 'Wheat is C3: with low CO₂ inside the leaf, rubisco binds O₂ and photorespiration wastes carbon. Maize is C4: PEP carboxylase, which ignores O₂, captures CO₂ in mesophyll cells and pumps it into bundle-sheath cells, keeping CO₂ high around rubisco.'],
    x: ['The cost of C4', 'Concentrating CO₂ costs extra ATP (about 2 per CO₂). In cool, moist conditions photorespiration is low, so the extra cost is not worth it and C3 plants often do better. That is why C4 grasses dominate tropical savannas but not cool meadows.'],
    steps: [
      ['Which enzyme fixes CO₂ in the Calvin cycle?', 'It can also grab O₂.', ['Rubisco', 'PEP carboxylase', 'ATP synthase'], 'Rubisco.'],
      ['A pigment travels 3.6 cm while the solvent travels 6.0 cm. Rf?', 'Distance pigment / distance solvent.', 0.6, '3.6/6.0 = 0.6.'],
    ],
    qs: [
      { stem: 'For each glucose, how many CO₂ molecules are fixed?', skill: 'application', num: 6, tol: 0.01, sol: '6 CO₂ make one C₆H₁₂O₆.', concept: 'Photosynthesis equation' },
      { stem: 'Raising CO₂ in a greenhouse doubles the rate of photosynthesis of tomatoes on a bright day, but not on a dull day. Why?', skill: 'transfer', opts: [['On the dull day light, not CO₂, is the limiting factor', 'Correct.'], ['CO₂ only works in sunlight', 'It is the limit that differs.'], ['Tomatoes are C4', 'They are C3.'], ['Temperature is always limiting', 'No evidence.']], sol: 'Only the factor in shortest supply limits the rate.', concept: 'Limiting factors' },
    ],
  },
  'bot-u3-3-2': {
    ex: ['Using water potential', 'Soil ψ = −0.3 MPa, root ψ = −0.6 MPa, leaf ψ = −1.2 MPa, air ψ = −50 MPa. Which way does water move, and what happens if the soil dries to −1.5 MPa?', 'Water moves from higher (less negative) to lower ψ: soil → root → leaf → air. If soil falls to −1.5 MPa, it is lower than the root, so water stops entering and may even leave the root; the plant wilts unless it lowers its own ψ.'],
    x: ['Cavitation', 'Under very high tension, air bubbles can snap a water column (embolism). Narrow vessels and pits between vessels limit the damage, and some plants refill embolised vessels at night using root pressure.'],
    steps: [
      ['ψ_s = −0.8 MPa, ψ_p = +0.3 MPa. ψ?', 'Add them.', -0.5, '−0.8 + 0.3 = −0.5 MPa.'],
      ['Which change increases transpiration?', 'Steeper gradient.', ['Wind', 'High humidity', 'Darkness'], 'Wind removes humid air near the leaf.'],
    ],
    qs: [
      { stem: 'In a potometer the bubble moves 30 mm in 5 min in a tube of cross-section 0.8 mm². Water uptake in mm³ per min?', skill: 'application', num: 4.8, tol: 0.05, sol: 'Volume = 30 × 0.8 = 24 mm³ in 5 min → 4.8 mm³/min.', concept: 'Potometer calculations' },
      { stem: 'Why does a potometer measure water uptake rather than exactly the water transpired?', skill: 'transfer', opts: [['Some water taken up is used in photosynthesis or kept in cells', 'Correct.'], ['It measures CO₂', 'No.'], ['Transpiration happens only at night', 'No.'], ['Water uptake is always larger than loss by a fixed 50%', 'No fixed ratio.']], sol: 'Uptake ≈ loss, but not exactly.', concept: 'Potometer calculations' },
    ],
  },
  'bot-u3-3-3': {
    ex: ['Source or sink?', 'Classify in spring and in autumn: a potato tuber, a mature leaf, a young leaf.', 'Spring: tuber is a source (stored starch feeds new shoots); young leaf is a sink; mature leaf is a source. Autumn: tuber is a sink (filling with starch); mature leaf is a source. Roles depend on the season and stage of development.'],
    x: ['Aphids as tools', 'Aphids feed by inserting a stylet into one sieve tube. Cutting the aphid away leaves the stylet as a tiny tap through which phloem sap flows out under pressure, which is strong evidence for pressure flow and lets scientists sample pure sap.'],
    steps: [
      ['At the source, sucrose is loaded and water follows. Pressure in the sieve tube…', 'Osmosis.', ['Rises', 'Falls', 'Stays the same'], 'Water entry raises pressure.'],
      ['Which can move in both directions in a plant?', 'Up or down.', ['Phloem sap', 'Xylem sap in the transpiration stream', 'Neither'], 'Phloem goes from source to sink.'],
    ],
    qs: [
      { stem: 'A dye moves 0.9 m along a stem’s phloem in 1.5 hours. Speed in m per hour?', skill: 'application', num: 0.6, tol: 0.005, sol: '0.9 / 1.5 = 0.6 m/h.', concept: 'Evidence for translocation' },
      { stem: 'Fruit growers remove some young fruits from an apple tree. Why are the remaining fruits larger?', skill: 'transfer', opts: [['Fewer sinks compete for the same sugar supply', 'Correct.'], ['Removing fruits makes leaves larger', 'Not the main reason.'], ['Fruits make their own sugar', 'Mostly imported.'], ['The xylem flow doubles', 'No.']], sol: 'Sinks compete for phloem sugar.', concept: 'Competition between sinks' },
    ],
  },
  'bot-u3-3-4': {
    ex: ['Diagnosing a deficiency', 'A tomato plant’s youngest leaves turn yellow between the veins while older leaves stay green. Which nutrient is most likely lacking?', 'Iron. Yellowing between the veins points to iron or magnesium. Because it appears first in young leaves, the nutrient must be immobile in the plant, which fits iron. Magnesium is mobile, so it shows first in older leaves.'],
    x: ['Nitrogen fixation', 'Legumes host Rhizobium bacteria in root nodules. The bacterial enzyme nitrogenase turns N₂ into ammonia; leghaemoglobin (which makes nodules pink) keeps oxygen low enough for the enzyme to work. Crop rotations with legumes add nitrogen to the soil.'],
    steps: [
      ['Which element sits at the centre of chlorophyll?', 'Also used in Epsom salts.', ['Magnesium', 'Iron', 'Nitrogen'], 'Mg.'],
      ['Older leaves yellow first. The missing nutrient is…', 'Mobile or immobile?', ['Mobile, such as N or Mg', 'Immobile, such as Fe or Ca'], 'The plant moves mobile nutrients to young leaves.'],
    ],
    qs: [
      { stem: 'A fertiliser bag is labelled 20-10-10 (percentage N-P-K). How many kg of nitrogen in 25 kg?', skill: 'application', num: 5, tol: 0.01, sol: '20% × 25 kg = 5 kg.', concept: 'Roles of nutrients' },
      { stem: 'In a hydroponic experiment, how would you show that calcium is essential?', skill: 'transfer', opts: [['Grow plants in a complete solution and one lacking only Ca, then compare', 'Correct: one variable changes.'], ['Add extra Ca to soil', 'Soil has many variables.'], ['Remove all nutrients', 'Too many variables.'], ['Measure Ca in leaves only', 'Does not show it is essential.']], sol: 'Control everything except the nutrient tested.', concept: 'Nutrient deficiency experiments' },
    ],
  },
  'bot-u3-3-5': {
    ex: ['Choosing a hormone', 'Which hormone would you use to (a) root a cutting, (b) ripen green bananas, (c) germinate barley for malting?', '(a) Auxin promotes root initiation. (b) Ethylene triggers ripening. (c) Gibberellin triggers amylase release in the grain, breaking starch into sugars.'],
    x: ['Hormones act in balance', 'In tissue culture, a high auxin to cytokinin ratio gives roots, a low ratio gives shoots, and a balance gives an undifferentiated callus. Many plant responses depend on such ratios, not on one hormone alone.'],
    steps: [
      ['Which hormone closes stomata in drought?', 'A stress signal.', ['Abscisic acid', 'Gibberellin', 'Cytokinin'], 'ABA.'],
      ['Which hormone is a gas?', 'Ripening.', ['Ethylene', 'Auxin', 'Abscisic acid'], 'Ethylene.'],
    ],
    qs: [
      { stem: 'In a tissue culture medium, auxin is 2.0 mg/L and cytokinin 0.5 mg/L. Auxin:cytokinin ratio?', skill: 'application', num: 4, tol: 0.01, sol: '2.0 / 0.5 = 4.', concept: 'Hormones in tissue culture' },
      { stem: 'One rotting apple in a bag makes the others ripen faster. Why?', skill: 'transfer', opts: [['It releases ethylene, which triggers ripening in neighbouring fruit', 'Correct.'], ['Mould spreads', 'Not ripening.'], ['It absorbs oxygen', 'No.'], ['Auxin diffuses through air', 'Auxin is not a gas.']], sol: 'Ethylene spreads as a gas.', concept: 'Ethylene and ripening' },
    ],
  },
  'bot-u3-3-6': {
    ex: ['Interrupting the night', 'A short-day plant flowers with 14 h of darkness. If the night is broken by a brief flash of red light, it does not flower. If the red flash is followed by far-red, it flowers. Explain.', 'Red light converts phytochrome to the active Pfr form, which signals "short night" and blocks flowering in a short-day plant. Far-red converts Pfr back to Pr, cancelling the red flash. The last flash decides the outcome.'],
    x: ['Florigen', 'Leaves sense day length, but flowers form at the shoot tip. The signal, long called "florigen", is now known to be the FT protein, which travels through the phloem from leaves to the apex.'],
    steps: [
      ['Shoots bend toward light because auxin moves to the…', 'Which side grows more?', ['Shaded side', 'Lit side', 'Root'], 'Cells on the shaded side elongate more.'],
      ['Short-day plants really measure the length of…', 'Phytochrome.', ['The uninterrupted night', 'The day', 'The temperature'], 'The night.'],
    ],
    qs: [
      { stem: 'A short-day plant needs at least 13 h of darkness. What is the longest day length (in hours, in a 24 h cycle) that still lets it flower?', skill: 'application', num: 11, tol: 0.01, sol: '24 − 13 = 11 h.', concept: 'Photoperiodism' },
      { stem: 'Growers keep chrysanthemums (short-day plants) from flowering in autumn. What is the simplest method?', skill: 'transfer', opts: [['Turn on lights briefly in the middle of the night', 'Correct: a night break blocks flowering.'], ['Give extra fertiliser', 'Not photoperiod.'], ['Keep them in total darkness', 'That gives long nights.'], ['Water less', 'No.']], sol: 'A night break turns a long night into two short ones.', concept: 'Phytochrome' },
    ],
  },
  'bot-u3-3-7': {
    ex: ['Constitutive or induced?', 'A tomato leaf is chewed by a caterpillar. Within hours, untouched leaves on the same plant make more proteinase inhibitors. What kind of defence is this?', 'An induced defence: it is switched on by attack and spreads through a signal (jasmonate). Constitutive defences, such as thorns or a waxy cuticle, are always present.'],
    x: ['Specialists turn defences around', 'Some insects tolerate a plant’s toxins and even store them. Monarch caterpillars store cardiac glycosides from milkweed, making the butterflies distasteful to birds. A defence that works against generalists can attract specialists.'],
    steps: [
      ['Prickles on a rose stem are outgrowths of the…', 'Not branches or leaves.', ['Epidermis', 'Xylem', 'Leaf'], 'Prickles are epidermal.'],
      ['Compounds not needed for basic growth but used in defence are…', 'Not sugars and amino acids.', ['Secondary metabolites', 'Primary metabolites', 'Enzymes'], 'Secondary metabolites.'],
    ],
    qs: [
      { stem: 'In a choice test, slugs eat 45 of 60 discs from a mutant without a defence compound and 12 of 60 from the normal plant. Percentage eaten from the normal plant?', skill: 'application', num: 20, tol: 0.1, sol: '12/60 = 20%.', concept: 'Testing a defence' },
      { stem: 'Why do plants often store toxins as inactive glycosides that become toxic only when the tissue is crushed?', skill: 'transfer', opts: [['It protects the plant’s own cells until an attacker damages them', 'Correct.'], ['Glycosides are cheaper to grow', 'Not the reason.'], ['To attract pollinators', 'No.'], ['Because toxins are made in the roots', 'No.']], sol: 'Activated ("two-component") defences keep toxin and enzyme apart until damage.', concept: 'Activated chemical defences' },
    ],
  },
  'bot-u4-4-1': {
    x: ['The type specimen', 'Every species name is tied to one preserved specimen, its type, usually in a herbarium. If botanists later disagree about which plants belong to a species, the name stays with whichever group contains the type.'],
    steps: [
      ['Which is written correctly?', 'Genus capitalised, epithet lower case, italics.', ['Atropa belladonna (in italics)', 'atropa Belladonna', 'Atropa Belladonna'], 'Genus capital, epithet lower case.'],
      ['The family ending for plants is…', 'Rosaceae, Solanaceae.', ['-aceae', '-ales', '-idae'], 'Families end in -aceae.'],
    ],
    qs: [
      { stem: 'A genus has 4 species, each with 3 named varieties. How many varieties in the genus?', skill: 'application', num: 12, tol: 0.01, sol: '4 × 3 = 12.', concept: 'Ranks and endings' },
      { stem: 'A herbal product label says only "marigold". Why is this a safety problem?', skill: 'transfer', opts: [['The common name covers unrelated plants with different chemistry', 'Correct: Calendula and Tagetes are both called marigold.'], ['Marigold is always poisonous', 'No.'], ['Labels never use names', 'No.'], ['There is no problem', 'Ambiguity is the problem.']], sol: 'Only the binomial pins down one species.', concept: 'Why binomials matter' },
    ],
  },
  'bot-u4-4-2': {
    ex: ['Generation check', 'You hold a fern frond with brown dots on its underside. Which generation is it, and what are the dots?', 'The leafy fern is the sporophyte (2n). The dots are sori, clusters of sporangia where meiosis makes haploid spores. A spore grows into a tiny heart-shaped gametophyte (prothallus) on damp soil.'],
    x: ['Coal forests', 'Around 300 million years ago, giant lycophytes and horsetails formed swamp forests. Their buried remains became most of today’s coal. Their living relatives are small, but the group once dominated land.'],
    steps: [
      ['In mosses, the dominant green plant is the…', 'Haploid.', ['Gametophyte', 'Sporophyte', 'Spore'], 'The leafy moss is n.'],
      ['Why do mosses and ferns need water to reproduce?', 'Sperm.', ['Sperm must swim to the egg', 'Spores need water to form', 'Roots need it'], 'Swimming sperm.'],
    ],
    qs: [
      { stem: 'A fern sporophyte cell has 2n = 58 chromosomes. How many in a spore?', skill: 'application', num: 29, tol: 0.01, sol: 'Spores are haploid: 29.', concept: 'Bryophyte and fern life cycles' },
      { stem: 'Why are mosses small while ferns can be tree-sized?', skill: 'transfer', opts: [['Ferns have lignified vascular tissue for support and transport', 'Correct.'], ['Mosses lack chlorophyll', 'They have it.'], ['Ferns have seeds', 'They do not.'], ['Mosses live only in water', 'No.']], sol: 'Vascular tissue was the key innovation for height.', concept: 'Vascular tissue as an innovation' },
    ],
  },
  'bot-u4-4-3': {
    ex: ['Spotting a yew', 'A conifer has flat, dark green needles in two rows and a red fleshy cup around each seed, but no cones. What is it, and why is it important to recognise?', 'Yew (Taxus). The red aril is the only part that is not highly toxic, but the seed inside and the leaves contain taxine alkaloids that affect the heart. It is also the source of the anticancer drug paclitaxel (Taxol).'],
    x: ['Ginkgo: a living fossil', 'Ginkgo biloba is the only survivor of a group that flourished with the dinosaurs. It still has swimming sperm inside its pollen tubes, a link between fern-like and seed-plant reproduction.'],
    steps: [
      ['"Gymnosperm" means…', 'Greek.', ['Naked seed', 'Hidden seed', 'Flowering plant'], 'Seeds on cone scales, not in an ovary.'],
      ['How are most gymnosperms pollinated?', 'Lots of light pollen.', ['By wind', 'By bees', 'By birds'], 'Wind.'],
    ],
    qs: [
      { stem: 'A pine needle cell has 24 chromosomes (2n). How many in a pollen grain’s cells?', skill: 'application', num: 12, tol: 0.01, sol: 'The male gametophyte is haploid: 12.', concept: 'Seeds and pollen as innovations' },
      { stem: 'Why could seed plants colonise dry inland areas that ferns could not?', skill: 'transfer', opts: [['Pollen and seeds removed the need for water for fertilisation and protected the embryo', 'Correct.'], ['They grew faster', 'Not the key point.'], ['They had no stomata', 'They do.'], ['They lacked roots', 'No.']], sol: 'Pollen and seeds freed reproduction from water.', concept: 'Seeds and pollen as innovations' },
    ],
  },
  'bot-u4-4-4': {
    ex: ['Family from features', 'A plant has a square stem, opposite leaves, a strong smell when rubbed and two-lipped flowers. Which family?', 'Lamiaceae (the mint family), which includes mint, sage, thyme and lavender. Their aromatic oils are stored in glandular hairs on leaves and stems.'],
    steps: [
      ['A leaf with parallel veins most likely belongs to a…', 'Monocot or eudicot?', ['Monocot', 'Eudicot'], 'Parallel veins.'],
      ['Flower parts in fives suggest a…', 'Threes vs fours/fives.', ['Eudicot', 'Monocot'], 'Eudicot.'],
    ],
    qs: [
      { stem: 'A monocot flower has parts in threes. How many tepals in a flower with two whorls of three?', skill: 'application', num: 6, tol: 0.01, sol: '2 × 3 = 6 tepals.', concept: 'Monocots vs eudicots' },
      { stem: 'A new plant in Apiaceae (carrot family) is found. What should a forager assume until proven otherwise?', skill: 'transfer', opts: [['It may be dangerously toxic, since the family includes hemlock and water hemlock', 'Correct.'], ['It is edible like carrot', 'Family does not guarantee safety.'], ['It has no chemistry', 'No.'], ['It must be a monocot', 'Apiaceae are eudicots.']], sol: 'Related plants share chemistry, which can be dangerous.', concept: 'Family and safety' },
    ],
  },
  'bot-u4-4-5': {
    ex: ['Counting ploidy', 'A maize plant has 2n = 20. Give the chromosome number in the egg, the zygote and the endosperm.', 'Egg: n = 10. Zygote (egg + sperm): 2n = 20. Endosperm (two polar nuclei + one sperm): 3n = 30.'],
    x: ['Why triploid endosperm?', 'One idea is that the extra maternal genome gives the mother more control over how much food each seed receives. Whatever the reason, endosperm feeds much of humanity: rice, wheat and maize grains are mostly endosperm.'],
    steps: [
      ['How many sperm take part in double fertilisation?', 'One for the egg, one for the polar nuclei.', 2, 'Two.'],
      ['Endosperm is usually…', 'Two polar nuclei + one sperm.', ['Triploid (3n)', 'Diploid (2n)', 'Haploid (n)'], '3n.'],
    ],
    qs: [
      { stem: 'A plant has 2n = 14. Chromosome number of its endosperm?', skill: 'application', num: 21, tol: 0.01, sol: '3n = 21.', concept: 'Ploidy of endosperm' },
      { stem: 'A white-kernelled maize plant is pollinated by a yellow-kernelled plant, and the kernels are yellow at once. What does this show?', skill: 'transfer', opts: [['The pollen’s genes reach the endosperm, evidence of double fertilisation', 'Correct: this is xenia.'], ['Kernel colour comes only from the mother', 'Then they would be white.'], ['Pollen makes the fruit wall', 'No.'], ['Nothing about fertilisation', 'It does.']], sol: 'The second sperm fertilises the endosperm.', concept: 'Evidence for double fertilisation' },
    ],
  },
  'bot-u4-4-6': {
    ex: ['Using a key', 'Using the key 1a leaves opposite → 2; 2a stem square, aromatic → Lamiaceae; 2b stem round → other. Identify a plant with opposite leaves and a square, minty stem.', 'Couplet 1: leaves opposite → go to 2. Couplet 2: stem square and aromatic → Lamiaceae. Always check the result against a full description or a voucher, since one wrong choice leads to the wrong name.'],
    x: ['DNA barcoding', 'Short standard DNA regions (rbcL, matK, ITS) can identify plants from fragments or powders, where keys fail. It is used to detect adulterated herbal products, but needs reference sequences from correctly identified vouchers.'],
    steps: [
      ['Each step of a dichotomous key offers…', 'Couplets.', ['Two mutually exclusive choices', 'A list of all families', 'A photograph'], 'Paired statements.'],
      ['A key with 8 end points needs at least how many couplets?', 'Each couplet splits one group into two.', 7, 'n − 1 = 7.'],
    ],
    qs: [
      { stem: 'A balanced key halves the possibilities at each couplet. How many couplets to reach one of 32 species?', skill: 'application', num: 5, tol: 0.01, sol: '2⁵ = 32, so 5.', concept: 'Keys' },
      { stem: 'Why should identification rely on several characters, not one?', skill: 'transfer', opts: [['One character can vary or be shared by unrelated look-alikes', 'Correct.'], ['Keys require exactly one', 'No.'], ['More characters are faster', 'Not the reason.'], ['Flowers are always enough', 'Often absent.']], sol: 'Several independent characters reduce the risk of misidentification.', concept: 'Multiple characters in identification' },
    ],
  },
};
