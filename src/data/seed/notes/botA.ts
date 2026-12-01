import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Botanics Units 1–3: cells and tissues, organs, physiology. */
export const botA: NoteSpec[] = [
  /* ---------------- Unit 1: Plant Cells and Tissues ---------------- */
  {
    id: 'bot-u1-1-1',
    title: 'The Plant Cell',
    core: r`A plant cell has everything an animal cell has (nucleus, mitochondria, ribosomes, endoplasmic reticulum, Golgi) plus three features that shape the whole of botany:

- **Cell wall.** Outside the plasma membrane. The **primary wall** is mostly **cellulose** microfibrils in a matrix of hemicellulose and pectin; it is thin and can stretch while the cell grows. Many cells later lay down a **secondary wall** inside it, stiffened with **lignin** (wood, fibres). Neighbouring cells are glued by the pectin-rich **middle lamella** and connected through **plasmodesmata**, channels that link their cytoplasm.
- **Central vacuole.** Can fill 80–90% of a mature cell. Its membrane, the **tonoplast**, pumps in ions and sugars; water follows by osmosis and the vacuole pushes the cytoplasm against the wall. This **turgor pressure** keeps soft tissues firm. The vacuole also stores pigments (anthocyanins), waste and many of the defensive compounds this course will meet later: alkaloids, glycosides, tannins.
- **Plastids.** **Chloroplasts** photosynthesise; **chromoplasts** hold carotenoid pigments in fruit and petals; **amyloplasts** (leucoplasts) store starch, as in potato tubers. All develop from proplastids and all have their own DNA.

Plants lack centrioles and usually lack lysosomes (the vacuole does that job).`,
    figures: [['plant-cell', 'Plate I. A leaf mesophyll cell. The wall and the large central vacuole set plant cells apart; plasmodesmata cross the wall to the next cell.']],
    terms: [
      ['Turgor pressure', 'Pressure of the cell contents against the wall, produced when water enters the vacuole by osmosis. A wilting plant has lost turgor.'],
      ['Plasmodesma (pl. plasmodesmata)', 'A channel through the cell wall that links the cytoplasm of neighbouring cells, so small molecules and signals pass directly.'],
      ['Lignin', 'A rigid, waterproof polymer of phenolic units deposited in secondary walls; it makes wood hard.'],
    ],
    example: {
      title: 'Starch grains under the microscope',
      q: 'A thin slice of potato is stained with iodine solution. Small blue-black oval bodies appear inside the cells. What are they and which plastid made them?',
      a: 'They are starch grains, stained blue-black by iodine. They are made and stored in **amyloplasts**, colourless plastids specialised for storage. The shape of starch grains differs between species, which is one way pharmacognosists identify powdered drugs.',
    },
    pitfall: ['The cell wall controls what enters the cell.', 'The wall is fully permeable to water and small solutes. The **plasma membrane** inside it is selectively permeable and decides what enters. The wall resists bursting and gives shape.'],
    checks: [
      {
        p: 'A lettuce leaf left in pure water becomes crisp. Which structure is mainly responsible?',
        hint: 'Water enters by osmosis. Where does it collect, and what stops the cell from bursting?',
        choices: ['The central vacuole swelling against the cell wall', 'The chloroplasts absorbing water', 'The nucleus enlarging', 'Lignin dissolving'],
        correct: 0,
        why: 'Water moves into the vacuole, raising turgor pressure; the wall resists, so the cell becomes firm.',
      },
    ],
    qs: [
      mc('concept', 'Which structure is found in plant cells but not in animal cells?', [
        ['Cellulose cell wall', 'Correct: animal cells have no wall.'],
        ['Mitochondria', 'Plants respire too; their cells have mitochondria.'],
        ['Golgi apparatus', 'Both kingdoms have a Golgi; in plants it also makes wall polysaccharides.'],
        ['Plasma membrane', 'Every cell has a plasma membrane.'],
      ], 'Wall, central vacuole and plastids are the three distinctive plant features.', 'Distinctive structures of plant cells', 1),
      mc('application', 'Red beetroot cells keep their red pigment inside. Where is the pigment stored?', [
        ['In the central vacuole', 'Correct: betalain pigments are dissolved in the cell sap of the vacuole.'],
        ['In the chloroplasts', 'Chloroplast pigments are green chlorophylls and carotenoids, not red betalains.'],
        ['In the cell wall', 'The wall is a polysaccharide scaffold, not a pigment store.'],
        ['In the nucleus', 'The nucleus holds DNA, not pigments.'],
      ], 'Water-soluble pigments and many defensive compounds are stored in the vacuole, separated from the cytoplasm by the tonoplast.', 'The vacuole as a store'),
      mc('transfer', 'When beetroot is heated, the water around it turns red. Which explanation fits best?', [
        ['Heat damaged the tonoplast and plasma membrane, so pigment leaked out', 'Correct: membranes are lipid bilayers with proteins; heat disrupts them. The wall is already permeable.'],
        ['Heat dissolved the cellulose wall', 'Cellulose does not dissolve in hot water, and the wall was never the barrier.'],
        ['Heat made chloroplasts release red pigment', 'Beet colour is in the vacuole, not chloroplasts.'],
        ['Pigment is made only when cells are heated', 'The pigment was already there; it just could not cross intact membranes.'],
      ], 'Membranes, not the wall, keep vacuole contents inside. This is the basis of the classic beetroot membrane-permeability experiment.', 'Membranes are the selective barrier', 2),
      mc('interpretation', 'Iodine stains grains blue-black in potato tuber cells but finds none in onion bulb cells. What can you conclude?', [
        ['Potato stores carbohydrate as starch in amyloplasts; onion stores it in another form (mostly sugars and fructans)', 'Correct: iodine detects starch only.'],
        ['Onion cells have no plastids at all', 'Onion cells have plastids; they just do not store much starch.'],
        ['Onion cells do not store any carbohydrate', 'Onions are sweet: they store soluble sugars and fructans.'],
        ['Iodine damages onion cells', 'The test failed to find starch, not to stain the cells.'],
      ], 'A negative starch test shows the storage carbohydrate is something other than starch, not that there is none.', 'Interpreting a starch test'),
    ],
  },
  {
    id: 'bot-u1-1-2',
    title: 'Meristems and Growth',
    core: r`Animals grow everywhere at once and stop; plants grow from a few zones of dividing cells called **meristems**, and keep growing all their lives (**indeterminate growth**).

- **Apical meristems** sit at the tips of shoots and roots. Their divisions make the plant longer: **primary growth**. Behind the tip, new cells elongate (mostly by taking up water into the vacuole) and then differentiate into the primary tissues.
- **Lateral meristems** run along the length of stems and roots and make them thicker: **secondary growth**, found in woody eudicots and gymnosperms.
  - The **vascular cambium** makes secondary xylem (wood) inwards and secondary phloem outwards.
  - The **cork cambium** makes cork (bark) on the outside.
- **Intercalary meristems** at the base of grass leaves let a lawn regrow after mowing: the growing zone is below the cut.

The shoot apex also makes **leaf primordia** at regular angles; the pattern (spiral, opposite, whorled) is the plant's **phyllotaxis**, controlled largely by where auxin accumulates.`,
    figures: [['plant-habit', 'Plate II. The plant body: apical meristems at shoot and root tips lengthen it; lateral meristems along the stem thicken it.']],
    terms: [
      ['Meristem', 'A region of undifferentiated cells that keep dividing and supply new cells to the plant.'],
      ['Primary growth', 'Growth in length from apical meristems.'],
      ['Secondary growth', 'Growth in girth from the vascular cambium and cork cambium.'],
    ],
    example: {
      title: 'The nail in the tree',
      q: 'A nail is hammered into a tree trunk 1.5 m above the ground. Ten years later the tree is 6 m taller. How high is the nail?',
      a: 'Still about **1.5 m**. A trunk grows taller only at its apical meristems at the top. Below the tip it only gets thicker, so the nail stays at the same height (and may be swallowed by new wood).',
    },
    pitfall: ['Plants grow by cell division along the whole stem.', 'Division happens in meristems. Most of the visible increase in length just behind the root or shoot tip is cell **elongation**, driven by water entering the vacuole while the wall loosens.'],
    checks: [
      {
        p: 'Why can grass recover after mowing but a young tree cut off near the top cannot regrow its leading shoot from that point?',
        hint: 'Where are the meristems?',
        choices: ['Grass has intercalary meristems at the base of the leaf; the tree lost its apical meristem', 'Grass has no meristems', 'Trees have no lateral meristems', 'Grass photosynthesises faster'],
        correct: 0,
        why: 'The grass growth zone is below the blade, so it survives the cut. Removing a shoot apex removes that meristem (a side bud may later take over).',
      },
    ],
    qs: [
      mc('concept', 'Which meristem produces wood?', [
        ['Vascular cambium', 'Correct: wood is secondary xylem made inwards by the vascular cambium.'],
        ['Cork cambium', 'Cork cambium makes cork (outer bark).'],
        ['Root apical meristem', 'Apical meristems make primary tissues and lengthen the root.'],
        ['Intercalary meristem', 'Intercalary meristems lengthen grass leaves and stems.'],
      ], 'Secondary xylem from the vascular cambium accumulates as wood.', 'Lateral meristems', 1),
      mc('application', 'A gardener pinches off the tips of a basil plant. What happens to the cells that were dividing there?', [
        ['They are removed; growth of that shoot in length stops until side buds grow out', 'Correct: the apical meristem is gone. Side buds, released from apical dominance, form new branches.'],
        ['They move down the stem to a new tip', 'Meristem cells do not migrate.'],
        ['The whole stem starts to divide instead', 'Mature stem cells do not resume division just because the tip is removed.'],
        ['Secondary growth begins at the cut', 'Basil is herbaceous; pinching does not start a cambium.'],
      ], 'Pinching removes the apical meristem, so lateral buds grow out and the plant becomes bushier.', 'Apical meristems and branching'),
      mc('transfer', 'Palms (monocots) can grow very tall but their trunks barely thicken after the first years. Which explanation fits?', [
        ['Monocots lack a vascular cambium, so they have no true secondary growth', 'Correct: palms build girth early by widening at the apex, then grow mostly in height.'],
        ['Palms have no apical meristem', 'Palms have a single, vital apical meristem; if it dies the palm dies.'],
        ['Palm wood is made by cork cambium', 'Cork cambium makes bark, not the trunk interior.'],
        ['Palms grow only during the first year', 'Palms keep growing taller for many years.'],
      ], 'Without a vascular cambium there is no ring of new wood each year.', 'Secondary growth needs a vascular cambium', 2),
      mc('interpretation', 'A root tip is marked with ink dots 1 mm apart. After 24 h the dots near the tip are 3 mm apart, but dots 10 mm from the tip are still 1 mm apart. What does this show?', [
        ['Lengthening happens in a zone just behind the tip, not along the whole root', 'Correct: this is the zone of elongation.'],
        ['The root grows equally along its whole length', 'Then all spacings would increase.'],
        ['Cells 10 mm back are dividing fastest', 'Their spacing did not change, so they are not growing.'],
        ['The ink stopped growth near the tip', 'The tip region grew the most.'],
      ], 'Classic marking experiment: growth is localised just behind the apex.', 'Localised growth in roots'),
    ],
  },
  {
    id: 'bot-u1-1-3',
    title: 'Tissue Systems',
    core: r`Every plant organ is built from the same three **tissue systems**:

| System | Job | Main cell types |
|---|---|---|
| **Dermal** | Protection, gas exchange, water loss control | Epidermis (with cuticle, **guard cells**, **trichomes**); periderm (cork) in woody parts |
| **Ground** | Photosynthesis, storage, support | **Parenchyma** (living, thin-walled, versatile); **collenchyma** (living, unevenly thickened walls, flexible support in young stems and leaf stalks, the "strings" of celery); **sclerenchyma** (thick lignified walls, often dead: **fibres** and **sclereids**, the grit in a pear) |
| **Vascular** | Transport | **Xylem**: water and minerals, in dead hollow **tracheids** and **vessel elements**. **Phloem**: sugars, in living **sieve-tube elements** with **companion cells** |

Xylem conducting cells are dead at maturity: their lignified walls are the pipe. Phloem sieve tubes are alive but have lost their nucleus; their companion cells keep them running.

**Trichomes** matter in pharmacognosy. **Glandular trichomes** on mint, sage, thyme and cannabis leaves make and store essential oils and resins. Their shape is a classic microscopic character for identifying a powdered herb.`,
    figures: [['tissue-systems', 'Plate III. The three tissue systems in a young stem, and the main cell types seen in section.']],
    terms: [
      ['Parenchyma', 'Living, thin-walled cells that photosynthesise, store food and can divide again to heal wounds.'],
      ['Sclerenchyma', 'Cells with thick lignified secondary walls, often dead at maturity, that give rigid support (fibres, sclereids).'],
      ['Trichome', 'An outgrowth of the epidermis (a hair); glandular trichomes secrete oils, resins or irritants.'],
    ],
    pitfall: ['All plant cells that do a job are alive.', 'Xylem vessels, tracheids and most fibres do their job **dead**. Their empty, lignified walls are the useful part.'],
    extension: ['Linen, hemp and jute', 'Textile fibres are sclerenchyma fibres from the phloem (bast) of flax, hemp and jute stems. Cotton is different: each cotton fibre is a single epidermal hair on the seed.'],
    checks: [
      {
        p: 'Which cells carry water up a stem?',
        hint: 'They are dead and lignified.',
        choices: ['Xylem vessel elements and tracheids', 'Sieve-tube elements', 'Companion cells', 'Collenchyma cells'],
        correct: 0,
        why: 'Water moves through the hollow, dead cells of the xylem.',
      },
    ],
    qs: [
      mc('concept', 'Which tissue system includes guard cells and trichomes?', [
        ['Dermal', 'Correct: both develop from the epidermis.'],
        ['Ground', 'Ground tissue fills the inside of organs.'],
        ['Vascular', 'Vascular tissue is xylem and phloem.'],
        ['Meristematic only', 'Guard cells and trichomes are mature, differentiated epidermal cells.'],
      ], 'The epidermis and its specialised cells form the dermal system.', 'Dermal tissue', 1),
      mc('application', 'The gritty texture of pear flesh comes from small groups of cells with very thick, lignified walls. What are they?', [
        ['Sclereids (sclerenchyma)', 'Correct: “stone cells” are sclereids.'],
        ['Collenchyma', 'Collenchyma walls are thickened but not lignified, and are flexible.'],
        ['Parenchyma', 'Parenchyma is thin-walled and soft.'],
        ['Sieve-tube elements', 'These are phloem conducting cells, not gritty.'],
      ], 'Sclereids are short sclerenchyma cells; in pears they cluster as grit.', 'Sclerenchyma'),
      mc('transfer', 'A powdered herb sold as peppermint is examined under the microscope. Which feature would best support that it is a mint-family leaf?', [
        ['Glandular trichomes with a head of several secretory cells holding oil', 'Correct: Lamiaceae leaves carry characteristic multicellular glandular hairs that store essential oil.'],
        ['Xylem vessels', 'Almost every flowering plant has xylem vessels; not diagnostic.'],
        ['Starch grains', 'Many plants contain starch; not specific to mint.'],
        ['Cell walls made of cellulose', 'All plant walls contain cellulose.'],
      ], 'Identification relies on distinctive features; generic tissues do not distinguish species.', 'Microscopic characters in identification', 2),
      mc('interpretation', 'A stem section stained with phloroglucinol–HCl (which turns lignin red) shows red only in a ring of bundles and a few cells under the epidermis. Which conclusion is justified?', [
        ['Lignified cells (xylem and fibres) are confined to those regions', 'Correct: the stain marks lignin, found in xylem and sclerenchyma.'],
        ['The red cells are carrying sugar', 'Sugar-carrying phloem is not lignified.'],
        ['The unstained cells are dead', 'Most unstained cells are living parenchyma.'],
        ['There is no xylem in the stem', 'The red bundles are where the xylem is.'],
      ], 'Lignin stains locate xylem and fibres.', 'Reading a stained section'),
    ],
  },

  /* ---------------- Unit 2: Plant Organs ---------------- */
  {
    id: 'bot-u2-2-1',
    title: 'Roots',
    core: r`Roots anchor the plant, absorb water and minerals, and often store food (carrot, beet) or drugs (liquorice, ginseng, ipecacuanha).

**From the tip back:** a protective **root cap** (which also senses gravity) covers the apical meristem; behind it lie the **zone of elongation** and the **zone of maturation**, where **root hairs** grow out of epidermal cells and multiply the absorbing surface enormously.

**In cross-section (young eudicot root):** epidermis → wide **cortex** of parenchyma (storage) → **endodermis** → **pericycle** (where lateral roots start) → central **vascular cylinder** with xylem in a star (often four arms) and phloem between the arms. Monocot roots have a ring of xylem around a central **pith**.

**The endodermis is the gatekeeper.** Its radial walls carry the **Casparian strip**, a band impregnated with **suberin** and lignin that water cannot pass. Water can move through the cortex either through walls and spaces (**apoplast**) or through cytoplasm via plasmodesmata (**symplast**), but at the endodermis everything must cross a plasma membrane. So the plant decides which minerals reach the xylem.

Two partnerships help: **mycorrhizal fungi** (on around 80% of land plants) extend the root's reach for phosphate; **rhizobia** in legume root nodules fix nitrogen.`,
    figures: [['root-section', 'Plate IV. Root tip zones (left) and a young eudicot root in cross-section (right). The Casparian strip forces water through the endodermal cells.']],
    terms: [
      ['Casparian strip', 'A waterproof band of suberin in the radial walls of endodermal cells that blocks the apoplast route into the vascular cylinder.'],
      ['Apoplast / symplast', 'Apoplast: the continuum of walls and spaces outside membranes. Symplast: the continuum of cytoplasm linked by plasmodesmata.'],
      ['Taproot / fibrous root', 'A taproot has one main root (most eudicots, e.g. carrot). A fibrous system has many similar roots (most monocots, e.g. grasses).'],
    ],
    pitfall: ['Root hairs are tiny roots.', 'A root hair is an extension of a **single epidermal cell**. Lateral roots are whole organs that start in the pericycle and push out through the cortex.'],
    checks: [
      {
        p: 'Where do lateral roots originate?',
        hint: 'They start deep inside and push out.',
        choices: ['Pericycle', 'Epidermis', 'Root cap', 'Cortex surface'],
        correct: 0,
        why: 'Lateral roots arise from the pericycle, just inside the endodermis, and grow out through the cortex.',
      },
    ],
    qs: [
      mc('concept', 'What is the function of the Casparian strip?', [
        ['It forces water and minerals to pass through endodermal cell membranes before reaching the xylem', 'Correct: it blocks the apoplast route.'],
        ['It pumps water up the root', 'It is a barrier in the wall, not a pump.'],
        ['It produces new root hairs', 'Root hairs come from epidermal cells.'],
        ['It stores starch', 'Storage is mainly in the cortex.'],
      ], 'Suberin in the radial walls makes them impermeable, so solutes must be taken up selectively by the endodermal protoplasts.', 'The endodermis as a selective barrier', 1),
      mc('application', 'Seedlings are transplanted roughly and lose most of their root hairs. What is the most immediate problem?', [
        ['Water uptake falls sharply, so the plant wilts', 'Correct: root hairs provide most of the absorbing surface.'],
        ['The plant can no longer anchor itself', 'Anchorage is by the main roots, not hairs.'],
        ['Photosynthesis in the roots stops', 'Roots do not photosynthesise.'],
        ['The Casparian strip disappears', 'The endodermis is deeper and unaffected.'],
      ], 'Root hairs greatly increase surface area for absorption.', 'Root hairs and surface area'),
      mc('transfer', 'A toxic metal ion moves freely through soil water and cell walls. Some plants still keep it out of their shoots. Which structure most likely explains this?', [
        ['The endodermis, where entry to the xylem requires crossing a selective membrane', 'Correct: the Casparian strip lets the plant exclude solutes it does not transport.'],
        ['The root cap', 'The root cap protects the tip and senses gravity.'],
        ['The cuticle', 'Roots have little cuticle; it is a shoot feature.'],
        ['Xylem vessels', 'Once in the xylem, solutes travel upward freely.'],
      ], 'Selective transport proteins in endodermal membranes decide what reaches the stele.', 'Selective uptake', 2),
      mc('interpretation', 'A root cross-section shows a central star of xylem with phloem between its arms and no pith. Which plant group is it most likely from?', [
        ['A eudicot', 'Correct: young eudicot roots have a central xylem star and no pith.'],
        ['A monocot', 'Monocot roots usually have a ring of xylem and phloem around a central pith.'],
        ['A moss', 'Mosses have no true roots or xylem.'],
        ['A fern gametophyte', 'Gametophytes have rhizoids, not vascular roots.'],
      ], 'Arrangement of vascular tissue in the root is diagnostic between eudicots and monocots.', 'Reading root anatomy'),
    ],
  },
  {
    id: 'bot-u2-2-2',
    title: 'Stems and Wood',
    core: r`A stem holds leaves up to the light, carries water and sugars between roots and leaves, and may store food or water (potato tuber, ginger rhizome, cactus).

**Primary structure.** In **eudicots** the vascular bundles form a **ring**, with phloem outside and xylem inside, separating a central **pith** from the **cortex**. In **monocots** the bundles are **scattered** through ground tissue. Each bundle in a monocot is often enclosed in a sheath of fibres.

**Secondary growth (woody eudicots and gymnosperms).** The vascular cambium forms a cylinder between xylem and phloem.
- Inwards it adds **secondary xylem** = **wood**. In temperate climates, large cells made in spring (early wood) and smaller thick-walled cells made in summer (late wood) give one visible **annual ring** per year.
- Outwards it adds **secondary phloem**, which is crushed as the stem expands.
- The **cork cambium** makes **cork**. Everything outside the vascular cambium (secondary phloem + cork cambium + cork) is **bark**.
- Older central wood (**heartwood**) is dead, darkened with resins and tannins, and no longer conducts water. The outer, living, conducting **sapwood** does.

Bark and wood are important crude drugs: cinchona bark (quinine), willow bark (salicin), cinnamon bark, and the Pacific yew bark from which paclitaxel was first isolated.`,
    figures: [['stem-sections', 'Plate V. Eudicot stem (ring of bundles), monocot stem (scattered bundles), and a woody stem with annual rings.']],
    terms: [
      ['Annual ring', 'One year’s growth of secondary xylem, visible as a band of early wood followed by late wood.'],
      ['Bark', 'All tissues outside the vascular cambium: secondary phloem, cork cambium and cork.'],
      ['Heartwood / sapwood', 'Heartwood: central, non-conducting, often dark wood. Sapwood: outer, conducting wood.'],
    ],
    example: {
      title: 'Ring-barking',
      q: 'Deer strip a complete ring of bark from a young tree. The leaves stay green for weeks, then the tree dies. Explain the delay.',
      a: 'Removing bark removes the **phloem**, so sugars from the leaves can no longer reach the roots. The **xylem** (wood) is intact, so water still reaches the leaves and they stay green. The roots slowly starve, stop taking up water, and the whole tree dies.',
    },
    pitfall: ['Heartwood carries the most water because it is oldest and largest.', 'Heartwood is dead and usually plugged with resins and tannins. Water moves in the outer sapwood. Hollow trees can live for centuries.'],
    qs: [
      mc('concept', 'How are vascular bundles arranged in a young eudicot stem?', [
        ['In a ring around a central pith', 'Correct.'],
        ['Scattered through the ground tissue', 'That describes monocot stems.'],
        ['As a single central star', 'That describes a young eudicot root.'],
        ['Only in the epidermis', 'Vascular tissue is never in the epidermis.'],
      ], 'Ring of bundles = eudicot stem; scattered bundles = monocot stem.', 'Stem anatomy', 1),
      nq('application', 'A tree stump shows 34 annual rings, made of alternating early and late wood. The tree was felled in winter 2025. In what year did its first growing season most likely occur?', 1992, 0, 'One ring per growing season: 34 rings, the last formed in 2025, so the first in 2025 − 33 = 1992.', 'Annual rings count years of secondary growth'),
      mc('transfer', 'Cinchona bark is harvested for quinine. If bark were taken in a complete ring around the trunk, what would happen to the tree and why?', [
        ['It would die, because the phloem that feeds the roots would be cut', 'Correct: girdling kills trees. Sustainable harvest takes strips, or coppices the trees.'],
        ['Nothing, because bark is dead tissue', 'The inner bark contains living phloem.'],
        ['It would wilt immediately because water transport stops', 'Water moves in the xylem (wood), which is intact.'],
        ['It would grow faster because energy is saved', 'Losing phloem starves the roots.'],
      ], 'Bark includes the phloem; removing it all around the trunk starves the roots.', 'Bark contains phloem', 2),
      mc('interpretation', 'Two stumps from the same species and region: one has wide rings, the other narrow rings for the same decades. What is the best inference?', [
        ['The tree with narrow rings grew under poorer conditions (shade, drought or crowding)', 'Correct: ring width reflects growing conditions each year.'],
        ['The tree with narrow rings is younger', 'Age is the number of rings, not their width.'],
        ['Narrow rings mean the tree was a monocot', 'Monocots have no annual rings.'],
        ['Wide rings mean the wood was heartwood', 'Heartwood status is about age and function, not ring width.'],
      ], 'Dendrochronology uses ring width as a record of past growing conditions.', 'Reading tree rings'),
    ],
  },
  {
    id: 'bot-u2-2-3',
    title: 'Leaves',
    core: r`A leaf is a solar panel that must let CO₂ in without losing too much water. Its anatomy is a compromise between the two.

From top to bottom, a typical eudicot leaf blade:
1. **Cuticle**, a waxy layer that limits water loss.
2. **Upper epidermis**, transparent, usually without chloroplasts.
3. **Palisade mesophyll**: tall, tightly packed cells full of chloroplasts. Most photosynthesis happens here.
4. **Spongy mesophyll**: loosely arranged cells with large air spaces through which CO₂ diffuses.
5. **Veins** (vascular bundles): xylem towards the upper side, phloem below, often with a **bundle sheath**.
6. **Lower epidermis** with most of the **stomata**, each a pore between two **guard cells**.

**Stomata open** when guard cells take up K⁺ ions, water follows, and their unevenly thickened walls make them bow apart. They **close** when K⁺ leaves, for example in darkness or drought, when the hormone **abscisic acid (ABA)** triggers closure.

**Leaf forms** are used in identification: simple vs compound (pinnate, palmate), arrangement (alternate, opposite, whorled), venation (net in eudicots, parallel in monocots), and margins. Leaves can also be modified: cactus spines, pea tendrils, the traps of carnivorous plants.`,
    figures: [
      ['leaf-section', 'Plate VI. Leaf cross-section: cuticle, epidermis, palisade and spongy mesophyll, a vein, and a stoma in the lower epidermis.'],
      ['stomata', 'Plate VII. Guard cells. Turgid (K⁺ and water in) the pore opens; flaccid it closes.'],
    ],
    terms: [
      ['Mesophyll', 'The photosynthetic ground tissue of the leaf: palisade and spongy layers.'],
      ['Stoma (pl. stomata)', 'A pore in the epidermis, bordered by two guard cells, through which CO₂ enters and water vapour leaves.'],
      ['Compound leaf', 'A leaf whose blade is divided into separate leaflets on one stalk (petiole). A bud sits at the base of the whole leaf, not of each leaflet.'],
    ],
    pitfall: ['Each leaflet of a compound leaf is a separate leaf.', 'Look for the **axillary bud**: it sits where the whole leaf joins the stem, never at the base of a leaflet.'],
    extension: ['Sun and shade leaves', 'Leaves grown in bright light are thicker, with more layers of palisade cells and more stomata; shade leaves are thin and broad. The same plant makes both.'],
    checks: [
      {
        p: 'Why are most stomata on the lower surface of many leaves?',
        hint: 'Which surface is hotter and in direct sun?',
        choices: ['The lower surface is cooler and shaded, so less water is lost through open pores', 'CO₂ only exists below leaves', 'The upper surface has no epidermis', 'Light damages stomata'],
        correct: 0,
        why: 'Pores on the shaded side lose less water by evaporation while still admitting CO₂.',
      },
    ],
    qs: [
      mc('concept', 'Which layer carries out most photosynthesis in a eudicot leaf?', [
        ['Palisade mesophyll', 'Correct: densely packed with chloroplasts near the light.'],
        ['Upper epidermis', 'Usually transparent and without chloroplasts (except guard cells).'],
        ['Cuticle', 'The cuticle is a waxy non-living layer.'],
        ['Xylem', 'Xylem carries water.'],
      ], 'Palisade cells are positioned and packed for light capture.', 'Leaf anatomy', 1),
      mc('application', 'A plant is short of water. Which change happens in its guard cells?', [
        ['ABA triggers K⁺ to leave, water follows, guard cells go flaccid and stomata close', 'Correct.'],
        ['K⁺ enters the guard cells so they swell and open', 'That opens stomata; drought closes them.'],
        ['The cuticle dissolves', 'The cuticle does not respond like this.'],
        ['Guard cells divide to plug the pore', 'Closure is by turgor change, not division.'],
      ], 'Stomatal closure is controlled by ion and water movement out of guard cells.', 'Stomatal control'),
      mc('transfer', 'Water lilies float with their upper leaf surface in air and their lower surface on the water. Where would you expect most stomata?', [
        ['On the upper surface', 'Correct: the lower surface touches water and cannot exchange gases with air.'],
        ['On the lower surface, as in most plants', 'The lower surface is underwater here.'],
        ['Evenly on both surfaces', 'There is no point in stomata against water.'],
        ['None at all', 'The leaf still needs CO₂ from the air.'],
      ], 'Stomata are placed where gas exchange with air is possible.', 'Adaptation of leaf anatomy', 2),
      nq('interpretation', 'A nail-varnish impression of a leaf shows 36 stomata in a field of view of 0.15 mm². What is the stomatal density in stomata per mm²?', 240, 0.5, '36 ÷ 0.15 = 240 stomata per mm².', 'Stomatal density', 'per mm²'),
    ],
  },
  {
    id: 'bot-u2-2-4',
    title: 'Flowers',
    core: r`A flower is a short shoot with modified leaves arranged in four whorls, from outside in:

1. **Sepals** (together the **calyx**): usually green, protect the bud.
2. **Petals** (the **corolla**): often coloured or scented to attract pollinators.
3. **Stamens** (the **androecium**), the male parts: a **filament** carrying an **anther**, where pollen forms.
4. **Carpels** (the **gynoecium**), the female parts: **stigma** (catches pollen), **style**, and **ovary** containing **ovules**. One or several fused carpels form a **pistil**.

A flower with all four whorls is **complete**; one with both stamens and carpels is **perfect** (bisexual). Some species have separate male and female flowers on one plant (**monoecious**, e.g. maize) or on different plants (**dioecious**, e.g. holly, willow).

**Ovary position** is a key identification character: **superior** (ovary above the attachment of the other parts, e.g. tulip) or **inferior** (other parts attached above the ovary, e.g. apple, sunflower).

Flower structure is the basis of plant classification because it changes less with environment than leaves do. Botanists summarise it in a **floral formula**, for example K5 C5 A∞ G(5) for a flower with 5 sepals, 5 petals, many stamens and 5 fused carpels.`,
    figures: [['flower-section', 'Plate VIII. Longitudinal section of a perfect flower: sepal, petal, stamen (filament and anther), carpel (stigma, style, ovary with ovules).']],
    terms: [
      ['Perfect flower', 'Has both stamens and carpels.'],
      ['Monoecious / dioecious', 'Separate male and female flowers on the same plant / on different plants.'],
      ['Floral formula', 'A shorthand counting each whorl: K (calyx), C (corolla), A (androecium), G (gynoecium); brackets mean fused parts.'],
    ],
    pitfall: ['Every flower has petals.', 'Many wind-pollinated flowers (grasses, oak, willow catkins) have tiny or no petals; they do not need to attract animals.'],
    checks: [
      {
        p: 'Which part receives pollen?',
        hint: 'It is at the top of the carpel.',
        choices: ['Stigma', 'Anther', 'Ovary', 'Sepal'],
        correct: 0,
        why: 'Pollen lands on the sticky stigma and grows a tube down the style to the ovule.',
      },
    ],
    qs: [
      mc('concept', 'Which list is in order from the outside of the flower to the centre?', [
        ['Sepals, petals, stamens, carpels', 'Correct.'],
        ['Petals, sepals, carpels, stamens', 'Sepals are outermost and carpels innermost.'],
        ['Stamens, petals, sepals, carpels', 'Stamens are inside the petals.'],
        ['Carpels, stamens, petals, sepals', 'This is inside-out.'],
      ], 'The four whorls are always in this order.', 'Floral whorls', 1),
      mc('application', 'Holly berries appear only on some trees, and only if a male tree grows nearby. What does this tell you?', [
        ['Holly is dioecious: female trees make fruit, male trees supply pollen', 'Correct.'],
        ['Holly is monoecious', 'Then every tree could fruit on its own.'],
        ['Holly has perfect flowers', 'Then a single tree could produce berries.'],
        ['Holly reproduces only asexually', 'Berries contain seeds from sexual reproduction.'],
      ], 'Separate male and female plants = dioecious.', 'Sex distribution in plants'),
      mc('transfer', 'A flower is small, green, has no scent, very long feathery stigmas and anthers hanging outside the flower on long filaments. How is it most likely pollinated?', [
        ['By wind', 'Correct: exposed anthers release pollen into air; feathery stigmas catch it. No need for colour or scent.'],
        ['By bees', 'Bee flowers are usually colourful and scented with nectar.'],
        ['By hummingbirds', 'Bird flowers are usually red, tubular and nectar-rich.'],
        ['By bats', 'Bat flowers are large, pale and night-scented.'],
      ], 'Floral structure matches the pollinator: these are classic wind-pollination traits.', 'Pollination syndromes', 2),
      mc('interpretation', 'A floral formula reads K5 C(5) A5 G(2), superior ovary. Which statement is correct?', [
        ['The petals are fused, and the ovary is made of two fused carpels above the other parts', 'Correct: brackets mean fusion; superior means above.'],
        ['There are two separate ovaries below the petals', 'G(2) is two fused carpels; superior means above.'],
        ['The sepals are fused and the petals free', 'K5 has no brackets (free); C(5) is fused.'],
        ['The flower has no stamens', 'A5 means five stamens.'],
      ], 'Floral formulas compress the key structural facts used in classification. (This one fits the nightshade family, Solanaceae.)', 'Reading a floral formula'),
    ],
  },
  {
    id: 'bot-u2-2-5',
    title: 'Fruits and Seeds',
    core: r`After **fertilisation**, each **ovule** becomes a **seed** and the **ovary** becomes the **fruit**.

**The seed** contains an **embryo** (radicle = embryonic root, plumule/epicotyl = embryonic shoot, and one or two **cotyledons** = seed leaves), a food store (**endosperm**, or food moved into the cotyledons as in beans), and a protective **seed coat** (testa).

**Germination** begins when a dry seed **imbibes** water: enzymes activate, gibberellin signals the release of amylase, starch is broken down to sugars, and the radicle emerges first. Many seeds stay **dormant** until conditions are right (cold, light, fire, passage through a gut).

**Fruits** are classified by how the ovary wall (**pericarp**) develops:
- **Fleshy**: **berry** (whole pericarp fleshy: tomato, grape, belladonna); **drupe** (stony inner layer: cherry, olive, almond); **pome** (flesh from the receptacle around the core: apple).
- **Dry dehiscent** (split open): **capsule** (poppy, foxglove, Datura); **legume** (pea pod); **follicle**.
- **Dry indehiscent**: **achene** (sunflower), **nut**, **grain/caryopsis** (wheat), **samara** (winged: maple).

Fruits are the plant's **dispersal** device: fleshy fruits are eaten by animals, burrs hitch rides, wings catch the wind. Many fruits and seeds also concentrate defensive compounds, which is why several are poisonous (apricot kernels, castor beans, yew seeds inside the edible-looking aril).`,
    figures: [['seed-fruit', 'Plate IX. A bean seed opened to show embryo and cotyledons, and four fruit types: berry, drupe, capsule, legume.']],
    terms: [
      ['Pericarp', 'The fruit wall, developed from the ovary wall.'],
      ['Endosperm', 'Food-storing tissue in the seed formed after double fertilisation.'],
      ['Dehiscent', 'Splitting open at maturity to release seeds.'],
    ],
    pitfall: ['Strawberries are berries and tomatoes are vegetables.', 'Botanically a tomato is a **berry** (a fruit). A strawberry is an accessory fruit: the red flesh is swollen receptacle, and each “seed” on the outside is an achene.'],
    qs: [
      mc('concept', 'What does the ovary become after fertilisation?', [
        ['The fruit', 'Correct.'],
        ['The seed', 'Ovules become seeds.'],
        ['The embryo', 'The embryo forms from the fertilised egg inside the ovule.'],
        ['The pollen tube', 'The pollen tube grows from a pollen grain.'],
      ], 'Ovary → fruit; ovule → seed.', 'Fruit development', 1),
      mc('application', 'An olive has a thin skin, oily flesh and a hard stone around one seed. What type of fruit is it?', [
        ['Drupe', 'Correct: stony endocarp.'],
        ['Berry', 'A berry has no stony layer.'],
        ['Capsule', 'A capsule is dry and splits open.'],
        ['Legume', 'A legume is a dry pod opening along two seams.'],
      ], 'Drupes have a three-layered pericarp with a stony inner layer.', 'Fruit types'),
      mc('transfer', 'Some seeds germinate only after passing through a bird’s gut. What is the most likely advantage?', [
        ['Seeds are dispersed away from the parent and the seed coat is softened', 'Correct: animals move seeds to new sites; digestion scarifies the coat.'],
        ['The bird adds nitrogen to the embryo', 'The embryo does not take up the bird’s nitrogen; droppings may fertilise the soil, but that is a side effect.'],
        ['Birds remove the endosperm', 'Removing food stores would harm the seedling.'],
        ['The seeds photosynthesise in the gut', 'There is no light in a gut.'],
      ], 'Dormancy mechanisms tie germination to the right place and time.', 'Seed dormancy and dispersal', 2),
      mc('interpretation', 'Bean seeds are soaked: dry mass of the cotyledons falls over 6 days while dry mass of the growing shoot and root rises. Which explanation fits?', [
        ['Stored food in the cotyledons is broken down and moved to the growing seedling', 'Correct: the cotyledons are the food store in beans.'],
        ['The cotyledons are photosynthesising', 'Their mass is falling, not rising.'],
        ['Water is being lost from the cotyledons', 'Dry mass excludes water.'],
        ['The seedling is absorbing food from the soil', 'Seedlings take minerals from soil, not organic food.'],
      ], 'Reserves are mobilised from the storage organ to the growing axis.', 'Mobilising seed reserves'),
    ],
  },

  /* ---------------- Unit 3: Plant Physiology ---------------- */
  {
    id: 'bot-u3-3-1',
    title: 'Photosynthesis in the Leaf',
    core: r`$$6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \xrightarrow{\text{light}} \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}$$

The **light-dependent reactions** in the thylakoids split water, release O₂ and make ATP and NADPH. The **Calvin cycle** in the stroma uses them to fix CO₂ with the enzyme **rubisco**.

Rubisco has a flaw: it also grabs O₂. When stomata close on a hot, dry day, CO₂ inside the leaf falls, O₂ rises, and **photorespiration** wastes fixed carbon. Plants have evolved three solutions:

| Type | First CO₂ fixation | How it beats photorespiration | Examples |
|---|---|---|---|
| **C3** | Rubisco directly (3-carbon product) | It doesn't; best in cool, moist conditions | wheat, rice, most trees |
| **C4** | PEP carboxylase in mesophyll → 4-carbon acid | Pumps CO₂ into **bundle-sheath** cells where rubisco works (“Kranz” anatomy): separation in **space** | maize, sugar cane |
| **CAM** | PEP carboxylase **at night**, stored as malic acid in the vacuole | Stomata open at night, closed by day; CO₂ released to rubisco by day: separation in **time** | cacti, pineapple, *Aloe*, *Kalanchoe* |

**Limiting factors.** The rate is set by whichever is in shortest supply: light intensity, CO₂ concentration or temperature (through enzyme rates).

**Leaf pigments.** Chlorophyll a and b absorb red and blue light and reflect green; **carotenoids** (orange carotenes, yellow xanthophylls) widen the range and protect against excess light. You can separate them by **chromatography**: try the Leaf Pigment Chromatography practical.`,
    figures: [['leaf-section', 'Plate VI again: in a C4 leaf the bundle sheath around each vein is enlarged and full of chloroplasts.']],
    terms: [
      ['Rubisco', 'The enzyme that fixes CO₂ in the Calvin cycle; it also reacts with O₂, causing photorespiration.'],
      ['Photorespiration', 'A wasteful pathway that starts when rubisco fixes O₂ instead of CO₂; worse when hot and stomata are closed.'],
      ['Limiting factor', 'The factor in shortest supply that sets the rate of a process.'],
    ],
    math: [[r`R_f = \dfrac{\text{distance moved by pigment}}{\text{distance moved by solvent front}}`, 'Retention factor in chromatography']],
    pitfall: ['CAM plants do not photosynthesise during the day.', 'CAM plants **fix CO₂ at night** but run the Calvin cycle (and light reactions) **by day**, using the CO₂ released from stored malic acid.'],
    checks: [
      {
        p: 'In a chromatogram the solvent front moved 8.0 cm and chlorophyll a moved 4.8 cm. What is its Rf?',
        hint: 'Divide pigment distance by solvent distance.',
        num: 0.6,
        tol: 0.01,
        why: '4.8 ÷ 8.0 = 0.60.',
      },
    ],
    qs: [
      mc('concept', 'How do C4 plants reduce photorespiration?', [
        ['They concentrate CO₂ around rubisco in bundle-sheath cells', 'Correct: PEP carboxylase captures CO₂ in mesophyll cells and shuttles it inward.'],
        ['They open stomata only at night', 'That is the CAM strategy.'],
        ['They have no rubisco', 'C4 plants still use rubisco in the Calvin cycle.'],
        ['They photosynthesise only in cool weather', 'C4 plants do best in hot, bright conditions.'],
      ], 'C4 separates initial fixation and the Calvin cycle in space.', 'C4 photosynthesis', 1),
      mc('application', 'The pH of cactus cell sap is measured at dawn and at dusk. What would you expect?', [
        ['More acidic at dawn, because malic acid accumulates in the vacuole overnight', 'Correct: CAM plants store CO₂ as malic acid at night.'],
        ['More acidic at dusk', 'Malic acid is used up during the day.'],
        ['The same at both times', 'CAM creates a daily acid rhythm.'],
        ['Alkaline at dawn', 'Stored acid lowers pH.'],
      ], 'The nightly build-up of malic acid is the signature of CAM.', 'CAM photosynthesis'),
      nq('application', 'On a chromatogram, the solvent front is 9.0 cm from the origin and the orange β-carotene spot is 8.4 cm from the origin. Calculate the Rf, to two decimal places.', 0.93, 0.01, 'Rf = 8.4 ÷ 9.0 = 0.933 ≈ 0.93. Carotene is the least polar pigment, so it moves almost with a non-polar solvent.', 'Rf values in chromatography'),
      mc('transfer', 'A greenhouse grower raises CO₂ but sees no increase in growth on a dim winter day. What is the best explanation?', [
        ['Light, not CO₂, was the limiting factor', 'Correct: adding a non-limiting factor does not raise the rate.'],
        ['CO₂ is not used in photosynthesis', 'CO₂ is the carbon source.'],
        ['Extra CO₂ always poisons plants', 'Moderate enrichment is a standard greenhouse practice.'],
        ['Plants cannot take up CO₂ in winter', 'They can, through open stomata.'],
      ], 'Rate is set by the factor in shortest supply.', 'Limiting factors', 2),
    ],
  },
  {
    id: 'bot-u3-3-2',
    title: 'Water Transport and Transpiration',
    core: r`A tall tree lifts hundreds of litres of water a day without a pump. The **cohesion–tension** model explains how:

1. **Transpiration**: water evaporates from mesophyll cell walls into leaf air spaces and diffuses out through stomata.
2. Evaporation pulls water menisci into the cell walls, creating **tension** (negative pressure) in the leaf.
3. Because water molecules hydrogen-bond to each other (**cohesion**) and to xylem walls (**adhesion**), the tension pulls an unbroken column up the xylem from the roots.
4. Water enters roots from soil by osmosis, down the gradient of **water potential** (ψ).

Water always moves from **higher** to **lower** water potential: soil (≈ −0.3 MPa) → root → stem → leaf (≈ −1 MPa) → air (can be −95 MPa).

$$\psi = \psi_s + \psi_p$$

**Transpiration rate rises** with light (stomata open), temperature, wind and low humidity, and falls when stomata close. It can be measured with a **potometer** (strictly, a potometer measures water **uptake**, most of which is transpired).

**Xeromorphic adaptations** cut water loss: thick cuticle, sunken stomata, hairs that trap humid air, rolled leaves (marram grass), reduced leaves (cactus spines).`,
    figures: [['transport-plate', 'Plate X. Water rises in the xylem by cohesion–tension (left); sugars move in the phloem from source to sink by pressure flow (right).']],
    terms: [
      ['Water potential (ψ)', 'The tendency of water to move; pure water at atmospheric pressure is 0, and solutes or tension make it negative.'],
      ['Transpiration', 'Loss of water vapour from the plant, mainly through stomata.'],
      ['Cohesion–tension', 'The model in which evaporation creates tension that pulls a cohesive water column up the xylem.'],
    ],
    pitfall: ['Root pressure pushes water to the top of tall trees.', 'Root pressure is small (it causes guttation droplets on grass at dawn). The main force is the **pull** from transpiration at the top.'],
    checks: [
      {
        p: 'A potometer bubble moves 30 mm in 5 minutes along a tube. What is the rate of movement in mm per minute?',
        hint: 'Distance over time.',
        num: 6,
        tol: 0.01,
        why: '30 ÷ 5 = 6 mm/min.',
      },
    ],
    qs: [
      mc('concept', 'What provides most of the force that lifts water to the top of a tall tree?', [
        ['Tension created by evaporation from leaves, transmitted down a cohesive water column', 'Correct.'],
        ['Root pressure', 'Root pressure is too weak for tall trees.'],
        ['Active pumping by xylem cells', 'Xylem conducting cells are dead.'],
        ['Capillary action alone', 'Capillarity lifts water only a short distance.'],
      ], 'Cohesion–tension: the pull is from the top.', 'Cohesion–tension model', 1),
      mc('application', 'Which conditions would give the fastest transpiration?', [
        ['Bright, warm, dry and windy', 'Correct: stomata open, evaporation fast, humid air swept away.'],
        ['Dark, cool, humid and still', 'All of these slow transpiration.'],
        ['Bright, cool and humid', 'Humidity reduces the gradient.'],
        ['Dark, warm and windy', 'In the dark most stomata close.'],
      ], 'Light opens stomata; heat, wind and dry air steepen the water vapour gradient.', 'Factors affecting transpiration'),
      nq('application', 'In a potometer the capillary tube has a cross-sectional area of 0.8 mm². The bubble moves 45 mm in 10 minutes. What is the rate of water uptake in mm³ per minute?', 3.6, 0.01, 'Volume = 0.8 × 45 = 36 mm³ in 10 min, so 3.6 mm³/min.', 'Potometer calculations', 'mm³/min'),
      mc('transfer', 'Cut flowers wilt quickly if their stems are cut in air and then put in water, but last longer if cut under water. Why?', [
        ['Cutting in air lets air bubbles enter the xylem and break the water column', 'Correct: an air embolism stops cohesion–tension.'],
        ['Water under the surface contains more nutrients', 'Nutrients are not the issue.'],
        ['Air makes the phloem leak sugar', 'Wilting is a water-supply problem in the xylem.'],
        ['Cutting under water stops photosynthesis', 'Photosynthesis is not the reason.'],
      ], 'Xylem transport depends on an unbroken column; air embolism (cavitation) breaks it.', 'Cavitation and embolism', 2),
    ],
  },
  {
    id: 'bot-u3-3-3',
    title: 'Phloem Transport',
    core: r`Sugars made in leaves must reach roots, fruits, seeds and growing tips. They travel as **sucrose** in the **phloem**, moving from **sources** (where sugar is made or released: mature leaves, a storage root in spring) to **sinks** (where it is used or stored: roots, fruits, young leaves, tubers). This movement is **translocation**.

**Pressure-flow (Münch) hypothesis:**
1. At the source, sucrose is actively **loaded** into sieve tubes (often using a proton gradient set up by companion cells).
2. Water follows by osmosis from the nearby xylem, so **pressure rises** at the source end.
3. At the sink, sucrose is **unloaded** and used or stored; water leaves, so pressure falls.
4. Sap flows in bulk from high to low pressure, from source to sink.

So xylem flow is driven by **tension** (negative pressure) and is one-way (up); phloem flow is driven by **positive pressure** and goes wherever sinks are, up or down.

**Evidence:** aphids feeding on phloem: if an aphid is cut away from its mouthparts, sap keeps oozing from the stylet under pressure, and its sugar content can be measured. Radioactive ¹⁴CO₂ given to one leaf shows labelled sugar moving to the nearest sinks.

Phloem also carries signals (hormones, RNA) and many plant drugs. In opium poppy the latex is in separate **laticifers**, not the phloem.`,
    figures: [['transport-plate', 'Plate X: phloem loading at the source raises pressure; unloading at the sink lowers it.']],
    terms: [
      ['Source / sink', 'Source: an organ that exports sugar. Sink: an organ that imports it. A potato tuber is a sink in summer and a source when it sprouts.'],
      ['Translocation', 'Long-distance transport of sugars and other solutes in the phloem.'],
    ],
    pitfall: ['Phloem only carries sugar downward.', 'Phloem moves sap **from source to sink in any direction**: up to young leaves and fruits, down to roots.'],
    qs: [
      mc('concept', 'In the pressure-flow model, what causes pressure to rise in sieve tubes at a source?', [
        ['Sucrose loading lowers water potential, so water enters by osmosis', 'Correct.'],
        ['Transpiration pulls water in', 'Transpiration drives xylem, not phloem, flow.'],
        ['Companion cells contract', 'There is no contraction.'],
        ['Sugar is converted to starch', 'Converting to starch would lower solute concentration, not raise pressure.'],
      ], 'Active loading → osmotic water entry → high turgor at source.', 'Pressure-flow mechanism', 1),
      mc('application', 'In spring, before leaves open, a maple tree’s sap is rich in sugar moving up the trunk. What is acting as the source?', [
        ['Stored starch in the roots and trunk, converted to sugar', 'Correct: storage tissues become sources when they export sugar.'],
        ['The leaves', 'There are no leaves yet.'],
        ['The soil', 'Plants do not take up sugar from soil.'],
        ['The flowers', 'Flowers are sinks.'],
      ], 'Whether an organ is source or sink depends on season and development.', 'Sources and sinks'),
      mc('transfer', 'A fruit grower removes half the young fruits from a branch. The remaining fruits grow larger. Explain using sources and sinks.', [
        ['The same leaves (sources) now supply fewer sinks, so each fruit gets more sugar', 'Correct: fruit thinning redirects assimilates.'],
        ['The removed fruits release growth hormones into the others', 'Removed fruits are gone; they do not feed the others.'],
        ['The tree makes more leaves at once', 'Leaf number does not change immediately.'],
        ['Phloem flow reverses', 'Flow still goes from leaves to fruits.'],
      ], 'Sink competition: fewer sinks share the same supply.', 'Competition between sinks', 2),
      mc('interpretation', 'Radioactive ¹⁴CO₂ is fed to one mature leaf halfway up a stem. After an hour, label appears in the shoot tip above and the roots below, but not in mature leaves above it. What does this show?', [
        ['Sugar moves both up and down from a source to sinks, but not into other sources', 'Correct: mature leaves are exporters, not importers.'],
        ['Phloem only moves sugar up', 'Label also reached the roots.'],
        ['Xylem carried the label', 'Xylem moves up only and does not carry newly fixed sugar.'],
        ['All parts of the plant are sinks', 'Mature leaves did not import.'],
      ], 'Tracer experiments support source-to-sink transport.', 'Evidence for translocation'),
    ],
  },
  {
    id: 'bot-u3-3-4',
    title: 'Mineral Nutrition and Soil',
    core: r`Besides C, H and O from air and water, plants need **mineral nutrients** from the soil.

| Nutrient | Role | Deficiency sign |
|---|---|---|
| **Nitrogen (N)** | Amino acids, nucleotides, chlorophyll | Yellowing of **older** leaves first (N is mobile and moved to young leaves) |
| **Phosphorus (P)** | ATP, DNA, phospholipids | Stunting, dark or purplish leaves |
| **Potassium (K)** | Osmotic balance, stomatal opening, enzyme activation | Scorched leaf edges on older leaves |
| **Magnesium (Mg)** | Centre of the chlorophyll molecule | Yellowing between veins on older leaves |
| **Iron (Fe)** | Electron transport, needed to make chlorophyll | Yellowing between veins of **young** leaves (Fe is immobile) |
| **Calcium (Ca)** | Cell wall (middle lamella), signalling | Dying growing tips, blossom-end rot in tomato |

N, P and K are **macronutrients** (needed in large amounts) along with Ca, Mg and S; Fe, Mn, Zn, Cu, B, Mo, Cl and Ni are **micronutrients**.

**Mobility rule:** if a nutrient can be moved in the phloem (N, P, K, Mg), deficiency shows first in **old** leaves. If it cannot (Fe, Ca, B), it shows first in **young** leaves.

**Getting nitrogen:** plants cannot use N₂ gas. They take up nitrate (NO₃⁻) and ammonium (NH₄⁺). Legumes host **rhizobia** in root nodules that fix N₂ to ammonia, in exchange for sugar. Soil pH controls availability: iron is locked up in alkaline soils.`,
    terms: [
      ['Macronutrient / micronutrient', 'Required in relatively large / tiny amounts. Both are essential.'],
      ['Chlorosis', 'Yellowing of leaves from too little chlorophyll.'],
      ['Nitrogen fixation', 'Conversion of N₂ gas to ammonia by certain bacteria, e.g. rhizobia in legume nodules.'],
    ],
    pitfall: ['A yellow leaf always means too little nitrogen.', 'Look at **where** the yellowing is. Old leaves → mobile nutrients (N, Mg). Young leaves → immobile ones (Fe, S). Between the veins → Mg or Fe.'],
    qs: [
      mc('concept', 'Magnesium deficiency causes yellow leaves because magnesium is', [
        ['at the centre of the chlorophyll molecule', 'Correct.'],
        ['part of the cell wall', 'That is calcium.'],
        ['part of every amino acid', 'That is nitrogen.'],
        ['needed for stomata only', 'Potassium is the stomatal ion.'],
      ], 'No Mg, no chlorophyll.', 'Roles of nutrients', 1),
      mc('application', 'A plant’s youngest leaves are pale yellow between green veins, while older leaves are normal. The soil is chalky and alkaline. Which deficiency is most likely?', [
        ['Iron', 'Correct: Fe is immobile (young leaves first) and poorly available in alkaline soil.'],
        ['Nitrogen', 'N deficiency shows on older leaves first.'],
        ['Magnesium', 'Mg is mobile: older leaves first.'],
        ['Potassium', 'K deficiency scorches old leaf margins.'],
      ], 'Interveinal chlorosis on young leaves + alkaline soil = classic iron (lime-induced) chlorosis.', 'Diagnosing deficiencies'),
      mc('transfer', 'Farmers rotate wheat with clover or beans. Why does the wheat grow better afterwards?', [
        ['Legume root nodules fix nitrogen, leaving more nitrogen in the soil', 'Correct.'],
        ['Legumes add phosphorus from the air', 'There is no phosphorus in the air to fix.'],
        ['Clover kills all soil bacteria', 'It feeds rhizobia rather than killing bacteria.'],
        ['Beans make the soil more alkaline, so iron becomes available', 'Alkaline soils make iron less available.'],
      ], 'Symbiotic nitrogen fixation enriches soil N.', 'Nitrogen fixation', 2),
      mc('interpretation', 'Seedlings are grown in solutions each missing one nutrient. Those without N and those without Mg both yellow, but only the −Mg plants have green veins with yellow between them. What does this support?', [
        ['Both nutrients are needed for chlorophyll, but their deficiencies can be told apart by pattern', 'Correct.'],
        ['N and Mg do the same job', 'They have different roles (amino acids vs chlorophyll centre).'],
        ['Mg is a micronutrient', 'Mg is a macronutrient.'],
        ['The experiment failed', 'Different patterns are informative.'],
      ], 'Solution-culture experiments identify each nutrient’s role and symptoms.', 'Nutrient deficiency experiments'),
    ],
  },
  {
    id: 'bot-u3-3-5',
    title: 'Plant Hormones',
    core: r`Plants coordinate growth with a small set of chemical signals. Each has many effects depending on concentration, tissue and the other hormones present.

| Hormone | Main effects | Use |
|---|---|---|
| **Auxin** (IAA) | Cell elongation; **apical dominance**; tropisms; root initiation on cuttings | Rooting powder; synthetic auxins (2,4-D) as selective weedkillers |
| **Gibberellins** | Stem elongation; **seed germination** (trigger amylase in cereal grains); fruit growth | Larger seedless grapes; malting barley |
| **Cytokinins** | **Cell division**; delay leaf ageing; release side buds | Tissue culture (with auxin) |
| **Abscisic acid** (ABA) | **Stomatal closure** in drought; seed dormancy | (stress signal) |
| **Ethylene** (a gas) | **Fruit ripening**; leaf fall; response to wounding | Ripening bananas in storage |

**Apical dominance**: auxin flowing down from the shoot tip suppresses side buds; cut the tip and buds grow out (cytokinin from roots promotes them).

**Tissue culture** depends on the auxin : cytokinin ratio: high auxin → roots; high cytokinin → shoots; balanced → undifferentiated callus. Medicinal plants are propagated this way, and plant cell cultures are used to make some drugs (paclitaxel is now produced in yew cell culture).

Other signals include **jasmonates** (defence against herbivores), **salicylic acid** (defence against pathogens, chemically related to aspirin) and **brassinosteroids**.`,
    terms: [
      ['Apical dominance', 'Suppression of side-bud growth by the shoot tip, mainly through auxin.'],
      ['Ethylene', 'A gaseous hormone that triggers ripening and leaf abscission; it spreads between fruits.'],
      ['Abscisic acid (ABA)', 'A stress hormone that closes stomata and maintains seed dormancy.'],
    ],
    pitfall: ['Each hormone has one job.', 'Effects depend on concentration and on the other hormones. Auxin, for example, promotes stem elongation at low concentration but inhibits root elongation at the same level.'],
    qs: [
      mc('concept', 'Which hormone closes stomata during drought?', [
        ['Abscisic acid', 'Correct.'],
        ['Gibberellin', 'Gibberellins promote growth and germination.'],
        ['Cytokinin', 'Cytokinins promote division.'],
        ['Ethylene', 'Ethylene mainly ripens fruit and drives leaf fall.'],
      ], 'ABA is the plant’s drought signal.', 'Plant hormones', 1),
      mc('application', 'Unripe bananas ripen faster when stored in a closed bag with a ripe apple. Why?', [
        ['The apple releases ethylene gas, which triggers ripening', 'Correct.'],
        ['The apple absorbs oxygen', 'Ripening is triggered by ethylene, not oxygen loss.'],
        ['The apple releases auxin', 'Auxin is not a gas and does not move between fruits.'],
        ['The bag raises CO₂, which ripens fruit', 'High CO₂ actually slows ripening.'],
      ], 'Ethylene is volatile and self-amplifying in ripening fruit.', 'Ethylene and ripening'),
      mc('transfer', 'A lab wants to grow many identical plants of a rare medicinal species from small pieces of leaf. Which approach fits?', [
        ['Tissue culture: callus on a medium, then adjust the auxin : cytokinin ratio to form shoots and roots', 'Correct: micropropagation.'],
        ['Spray the leaves with ethylene', 'Ethylene ripens fruit and causes leaf fall.'],
        ['Treat the leaves with ABA', 'ABA promotes dormancy, not regeneration.'],
        ['Plant the leaf pieces in soil only', 'Most species will not regenerate from leaf pieces without hormones.'],
      ], 'Hormone ratios steer cultured cells into roots or shoots.', 'Hormones in tissue culture', 2),
      mc('interpretation', 'Decapitated pea shoots grow side buds. If auxin paste is put on the cut tip, side buds stay dormant. What does this show?', [
        ['Auxin from the tip is responsible for suppressing side buds', 'Correct: replacing the tip’s auxin restores apical dominance.'],
        ['Side buds need auxin to grow', 'Auxin stopped them growing.'],
        ['Cutting kills the side buds', 'Without paste they grew.'],
        ['The paste blocks water flow', 'A control with plain paste would test that; auxin is the active difference.'],
      ], 'Classic apical-dominance experiment (with a plain-paste control).', 'Apical dominance experiment'),
    ],
  },
  {
    id: 'bot-u3-3-6',
    title: 'Tropisms and Photoperiodism',
    core: r`Plants cannot walk, so they respond by growing.

**Tropisms** are growth responses towards or away from a directional stimulus.
- **Phototropism**: shoots bend toward light. Blue light is sensed by **phototropins**; auxin moves to the shaded side; cells there elongate more, so the shoot bends toward the light.
- **Gravitropism**: roots grow down, shoots up. Dense starch-filled **statoliths** settle in root-cap cells, auxin redistributes to the lower side, and in roots high auxin **inhibits** elongation, so the root curves down.
- **Thigmotropism**: tendrils coil around supports when touched.

**Photoperiodism** is response to **day length** (really, the length of uninterrupted **night**). Plants sense it with **phytochrome**, which switches between a red-absorbing form (Pr) and a far-red-absorbing, active form (Pfr).
- **Short-day plants** (long-night: chrysanthemum, poinsettia) flower when nights are longer than a critical length.
- **Long-day plants** (short-night: spinach, many cereals) flower when nights are shorter.
- **Day-neutral** plants (tomato) ignore day length.

A brief flash of red light in the middle of a long night "breaks" it, so a short-day plant will not flower. This proves the plant measures night.

**Phytochrome** also tells seeds whether they are in the open (red-rich light) or under leaves (far-red-rich light), and **circadian clocks** make leaves open and close on a daily rhythm.`,
    terms: [
      ['Tropism', 'A directional growth response to a stimulus (positive = towards, negative = away).'],
      ['Phytochrome', 'A pigment that switches between Pr and Pfr forms, letting plants sense red : far-red light and night length.'],
      ['Critical night length', 'The length of darkness that decides whether a photoperiodic plant flowers.'],
    ],
    pitfall: ['Short-day plants measure the length of the day.', 'Experiments show they measure the **night**. Interrupting the night with light stops a short-day plant flowering; interrupting the day with darkness does not.'],
    qs: [
      mc('concept', 'Why does a shoot bend towards a window?', [
        ['Auxin moves to the shaded side and makes those cells elongate more', 'Correct.'],
        ['Cells on the lit side die', 'No cells die.'],
        ['Cells on the lit side divide faster', 'Bending is from differential elongation, not division.'],
        ['Phytochrome pulls the shoot', 'Phytochrome is not a motor; phototropism uses phototropins and auxin.'],
      ], 'Unequal auxin → unequal elongation → bending.', 'Phototropism', 1),
      mc('application', 'Poinsettias (short-day plants) are grown for Christmas. A grower keeps a light on for a few minutes in the middle of each night. What happens?', [
        ['They do not flower, because the long night is broken', 'Correct.'],
        ['They flower earlier', 'Breaking the night prevents flowering in short-day plants.'],
        ['Nothing, because total darkness is the same', 'Uninterrupted night length is what counts.'],
        ['They become long-day plants', 'Their response type is genetic.'],
      ], 'Night-break experiments prevent flowering in short-day plants.', 'Photoperiodism'),
      mc('transfer', 'On a space station without gravity, which root response would you expect to be lost?', [
        ['Gravitropism; roots would grow in random directions or follow light or water', 'Correct: statoliths do not settle without gravity.'],
        ['Phototropism of shoots', 'Light responses still work.'],
        ['Thigmotropism of tendrils', 'Touch still works.'],
        ['All growth', 'Cells still divide and elongate.'],
      ], 'Gravity sensing needs statoliths to sediment.', 'Gravitropism', 2),
      mc('interpretation', 'Seeds of a species germinate after a flash of red light but not if red is immediately followed by far-red. If red, far-red, red are given in sequence, they germinate. What does this show?', [
        ['The last light given decides: phytochrome is switched by red to its active form and back by far-red', 'Correct: classic Pr/Pfr photoreversibility.'],
        ['Total light energy decides germination', 'The sequence matters, not total energy.'],
        ['Far-red light is needed for germination', 'Far-red alone or last prevents it.'],
        ['The seeds respond to gravity', 'Light treatments are the only variable.'],
      ], 'Photoreversibility is the hallmark of phytochrome.', 'Phytochrome'),
    ],
  },
  {
    id: 'bot-u3-3-7',
    title: 'Plant Defences',
    core: r`A plant cannot run from a caterpillar, a fungus or a grazing goat, so it defends itself in place.

**Physical defences:** thorns (modified branches), spines (modified leaves), prickles (epidermal outgrowths, as on roses), thick bark, waxy cuticles, **trichomes** (the stinging hairs of nettle snap off like glass needles and inject histamine, acetylcholine and serotonin), and **raphides** (needle crystals of calcium oxalate, as in *Dieffenbachia* and Arum).

**Chemical defences: secondary metabolites.** Primary metabolites (sugars, amino acids) are needed by every cell. **Secondary metabolites** are not needed for basic survival but help a plant deal with its environment: deter herbivores, kill microbes, attract pollinators, screen UV. They are the source of almost every plant drug and plant poison:
- **Alkaloids** (nicotine, caffeine, atropine, morphine): bitter, act on animal nerves.
- **Glycosides** (cardiac glycosides of foxglove, cyanogenic glycosides of bitter almond).
- **Phenolics** (tannins that bind proteins and make leaves astringent).
- **Terpenoids** (essential oils of mint, resin of pines, the bitter principles).

Many defences are **induced**: chewing triggers **jasmonate** signalling, more toxins are made, and some plants release volatiles that summon the caterpillar's predators. Infection triggers **salicylic acid** signalling and resistance spreads through the plant.

Plants also avoid poisoning themselves: toxins are stored in the vacuole or in special cells, or kept as inactive glycosides that become toxic only when tissue is crushed and an enzyme meets the substrate (the **"mustard oil bomb"** of cabbage and the cyanide release of bitter almond).`,
    figures: [['pathways-plate', 'Plate XI. Primary metabolism feeds the three main routes to secondary metabolites: shikimate, acetate (polyketide and mevalonate) and amino-acid-derived alkaloids.']],
    terms: [
      ['Secondary metabolite', 'A compound not needed for basic growth but important for interactions with the environment, often defensive.'],
      ['Induced defence', 'A defence switched on or increased after attack.'],
      ['Raphides', 'Needle-shaped crystals of calcium oxalate in plant cells that pierce the mouth and throat when chewed.'],
    ],
    pitfall: ['Plants make toxins in order to harm people.', 'Plant toxins evolved mainly against insects, grazing mammals and microbes. People are affected because our nerves, hearts and enzymes are similar to those of the animals they evolved against.'],
    qs: [
      mc('concept', 'What is a secondary metabolite?', [
        ['A compound not needed for basic growth but used for defence, attraction or protection', 'Correct.'],
        ['A metabolite made only at night', 'Timing is not the definition.'],
        ['A breakdown product of photosynthesis', 'Many come from primary metabolism, but that is not what defines them.'],
        ['Any compound made in the second year of growth', 'Not a timing definition.'],
      ], 'Secondary = ecological role, not essential housekeeping.', 'Secondary metabolites', 1),
      mc('application', 'Why does a crushed bitter almond smell of marzipan and release a toxic gas, while the intact seed does not?', [
        ['Crushing mixes a cyanogenic glycoside with the enzyme that breaks it down, releasing hydrogen cyanide and benzaldehyde', 'Correct: substrate and enzyme are kept apart in intact cells.'],
        ['Air oxidises the seed coat to cyanide', 'The reaction is enzymatic hydrolysis, not oxidation of the coat.'],
        ['The seed only makes the toxin when it is dead', 'The precursor is always there; it is activated on damage.'],
        ['Bacteria on the surface produce cyanide', 'The plant’s own enzymes do it.'],
      ], 'Two-component defence: harmless until tissue is damaged.', 'Activated chemical defences'),
      mc('transfer', 'Tomato plants attacked by caterpillars make more protease inhibitors, even in leaves that were not chewed. Which explanation fits?', [
        ['A wound signal (jasmonate pathway) travels through the plant and induces defence genes', 'Correct: systemic induced defence.'],
        ['Caterpillars carry the inhibitors from leaf to leaf', 'The plant makes them.'],
        ['Every tomato leaf always contains maximum inhibitors', 'Levels rose after attack: induced, not constitutive.'],
        ['The plant is reacting to light', 'The trigger is wounding.'],
      ], 'Induced, systemic defence saves resources until attack.', 'Induced defences', 2),
      mc('interpretation', 'In a field trial, caterpillars grew more slowly on plants with dense glandular trichomes than on a hairless mutant of the same species. What is the best conclusion?', [
        ['The trichomes (and what they secrete) reduce caterpillar performance', 'Correct: the mutant is a well-matched control.'],
        ['Hairless plants are always toxic', 'The hairless plants were the better food.'],
        ['Caterpillars prefer hairy plants', 'Growth, not preference, was measured.'],
        ['Trichomes increase photosynthesis', 'Nothing about photosynthesis was measured.'],
      ], 'Comparing a mutant that lacks one trait isolates its effect.', 'Testing a defence'),
    ],
  },
];
