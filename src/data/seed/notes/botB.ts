import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Shown on every pharmacognosy, pharmacology and toxicology lesson. */
export const BOT_SAFETY = r`**For learning only, not medical advice.** This lesson covers identification, chemistry, how compounds act, symptoms, history and safety. It gives no instructions for preparing, extracting or dosing any plant. Never eat, brew, smoke or apply a wild or garden plant, or change a medicine, on the strength of this lesson: ask a doctor or pharmacist. If someone may have been poisoned, call **112** or a poison centre straight away (in Türkiye the National Poison Information Centre, UZEM, answers on **114**).`;

/** Botanics Units 4–5: diversity and taxonomy, pharmacognosy. */
export const botB: NoteSpec[] = [
  /* ---------------- Unit 4: Diversity, Reproduction and Taxonomy ---------------- */
  {
    id: 'bot-u4-4-1',
    title: 'Classification and Botanical Names',
    core: r`Common names are local and ambiguous: "hemlock" means a deadly herb in Europe and a harmless tree in North America; "marigold" names at least two unrelated plants. Science needs one name per species, recognised everywhere.

**The binomial.** Since Linnaeus's *Species Plantarum* (1753), every plant species has a two-part Latin name: **genus** + **specific epithet**, e.g. *Digitalis purpurea*. Rules:
- Italicise the whole name (underline when handwritten).
- Capitalise the genus; the epithet is always lower case.
- After first use the genus may be shortened: *D. purpurea*.
- An **author citation** may follow: *Digitalis purpurea* L. (L. = Linnaeus).
- "spp." means several species of a genus; "sp." one unnamed species; "var." and "subsp." mark ranks below species.
- Cultivars are written in single quotes, not italics: *Mentha* × *piperita* 'Black Mitcham'. The × marks a hybrid.

Naming is governed by the **International Code of Nomenclature for algae, fungi, and plants** (ICN). If a species was given two names, the earliest validly published one has **priority**.

**Ranks**, largest to smallest: kingdom → division (phylum) → class → **order** (ending *-ales*) → **family** (ending *-aceae*) → **genus** → **species**. Eight families keep traditional alternative names that you will still meet in older pharmacognosy books: Compositae = Asteraceae, Labiatae = Lamiaceae, Umbelliferae = Apiaceae, Cruciferae = Brassicaceae, Leguminosae = Fabaceae, Gramineae = Poaceae, Palmae = Arecaceae, Guttiferae = Clusiaceae.

Modern classification (the **Angiosperm Phylogeny Group**, APG IV, 2016) groups families by DNA-based evolutionary relationships. That moved some genera: foxglove, once in the figwort family (Scrophulariaceae), is now in the plantain family, **Plantaginaceae**.

Why it matters in pharmacy: a herbal drug's monograph names the species and plant part exactly, because related species can differ enormously in active or toxic content.`,
    figures: [['land-plant-tree', 'Plate XII. The land plants: bryophytes, lycophytes and ferns, gymnosperms and angiosperms, with the innovations that separate them.']],
    terms: [
      ['Binomial', 'The two-part scientific name of a species: genus + specific epithet.'],
      ['Family', 'The rank above genus; plant family names end in -aceae.'],
      ['Priority', 'The rule that the earliest validly published name of a taxon is the correct one.'],
    ],
    example: {
      title: 'Correct the label',
      q: 'A jar is labelled "Matricaria Chamomilla, compositae". Rewrite it correctly.',
      a: '*Matricaria chamomilla* (epithet lower case, whole name in italics), family **Asteraceae** (or the accepted alternative Compositae, capitalised and not italic). Many pharmacopoeias now use the synonym *Matricaria recutita*: checking synonyms is part of identification.',
    },
    pitfall: ['The species name is the second word.', 'The **species name** is both words together (*Atropa belladonna*). The second word alone is the **specific epithet** and means nothing on its own: *officinalis* appears in dozens of species.'],
    qs: [
      mc('concept', 'Which is written correctly?', [
        ['Atropa belladonna, in italics', 'Correct: capital genus, lower-case epithet, italic.'],
        ['Atropa Belladonna', 'The epithet is never capitalised.'],
        ['atropa belladonna', 'The genus is always capitalised.'],
        ['ATROPA belladonna', 'Not a convention.'],
      ], 'Genus capitalised, epithet lower case, whole name italic.', 'Writing binomials', 1),
      mc('application', 'Which ending tells you a name is a plant family?', [
        ['-aceae, as in Solanaceae', 'Correct.'],
        ['-ales, as in Solanales', 'That ending marks an order.'],
        ['-ensis, as in sinensis', 'That is a specific epithet meaning "from a place".'],
        ['-oideae, as in Asteroideae', 'That ending marks a subfamily.'],
      ], 'Family names end in -aceae.', 'Ranks and endings'),
      mc('transfer', 'Two herbal products are both sold as "marigold". One contains *Calendula officinalis*, the other *Tagetes erecta*. Why would a pharmacist insist on the Latin name?', [
        ['They are different plants, from different genera, with different chemistry; only the binomial identifies which', 'Correct: common names are ambiguous.'],
        ['Latin names are required only for poisonous plants', 'Binomials are used for all species.'],
        ['Both names describe the same species', 'Calendula and Tagetes are distinct genera.'],
        ['The Latin name shows the dose', 'Names do not encode dose.'],
      ], 'Identity is the first quality question for any herbal drug.', 'Why binomials matter', 2),
      mc('interpretation', 'An older textbook places *Digitalis* in Scrophulariaceae; a new one places it in Plantaginaceae. What best explains the difference?', [
        ['DNA-based phylogeny (APG) reclassified the genus; the plant is the same', 'Correct.'],
        ['One book is wrong about which plant foxglove is', 'Both refer to the same genus.'],
        ['Digitalis changed its chemistry', 'Classification changed, not the plant.'],
        ['Families are decided by flower colour', 'Families reflect evolutionary relationships.'],
      ], 'Classification is a hypothesis of relationships and is revised as evidence accumulates.', 'Classification changes'),
    ],
  },
  {
    id: 'bot-u4-4-2',
    title: 'Mosses, Ferns and Their Allies',
    core: r`Plants moved onto land about 470 million years ago. The groups alive today record the steps.

**Bryophytes** (mosses, liverworts, hornworts)
- No true vascular tissue, so they stay small and grow in damp places.
- The green, leafy plant is the **gametophyte** (haploid, n). The **sporophyte** (diploid, 2n) is a stalk and capsule that stays attached to it and depends on it.
- Sperm must **swim** through water to reach the egg.
- *Sphagnum* (peat moss) holds many times its weight in water and was used as wound dressing in the First World War.

**Seedless vascular plants**: **lycophytes** (clubmosses) and **ferns** (including horsetails, *Equisetum*)
- **Xylem and phloem** allow true roots, stems and leaves, and much greater height (the coal forests of the Carboniferous).
- The **sporophyte** is now the large, dominant plant; the gametophyte is a tiny independent heart-shaped **prothallus**.
- Spores form in **sporangia**, in ferns usually clustered as **sori** on the underside of fronds.
- Sperm still swim, so ferns need water for fertilisation.

Pharmacognosy notes: male fern (*Dryopteris filix-mas*) rhizome was once used against tapeworms but is toxic and obsolete; **bracken** (*Pteridium aquilinum*) contains the carcinogen **ptaquiloside** and a thiaminase that poisons livestock; clubmoss *Huperzia serrata* is the source of **huperzine A**, an acetylcholinesterase inhibitor studied for memory.`,
    figures: [['life-cycle', 'Plate XIII. Alternation of generations: the balance shifts from a dominant gametophyte (moss) to a dominant sporophyte (fern, flowering plant).']],
    terms: [
      ['Gametophyte', 'The haploid (n) generation that makes gametes by mitosis.'],
      ['Sporophyte', 'The diploid (2n) generation that makes spores by meiosis.'],
      ['Sorus (pl. sori)', 'A cluster of sporangia on a fern frond.'],
    ],
    pitfall: ['A fern’s spores are its seeds.', 'Spores are single cells with no embryo and no food store. A seed contains a multicellular embryo, food and a coat. Ferns have no seeds.'],
    qs: [
      mc('concept', 'In a moss, which generation is the green leafy plant you usually see?', [
        ['The haploid gametophyte', 'Correct.'],
        ['The diploid sporophyte', 'The moss sporophyte is the stalk and capsule.'],
        ['The triploid endosperm', 'Mosses have no endosperm.'],
        ['The seed', 'Mosses have no seeds.'],
      ], 'Bryophytes are the only land plants with a dominant gametophyte.', 'Bryophyte life cycle', 1),
      mc('application', 'Why are both mosses and ferns most common in damp habitats?', [
        ['Their sperm must swim through water to reach the egg', 'Correct: fertilisation needs a film of water.'],
        ['They cannot photosynthesise in dry air', 'Photosynthesis is not the limiting issue.'],
        ['Their spores dissolve in dry air', 'Spores are dispersed through dry air.'],
        ['They have no chlorophyll', 'Both are green.'],
      ], 'Swimming sperm tie seedless plants to water for reproduction.', 'Water and reproduction'),
      mc('transfer', 'Fossil plants from 400 million years ago are found with xylem cells. Which change could xylem allow that bryophytes lack?', [
        ['Growing tall, because water can be transported and the body supported', 'Correct: lignified vascular tissue allows height.'],
        ['Making seeds', 'Seeds came later, in seed plants.'],
        ['Making flowers', 'Flowers came much later.'],
        ['Fertilisation without water', 'Pollen, not xylem, freed fertilisation from water.'],
      ], 'Vascular tissue was the key innovation for size.', 'Vascular tissue as an innovation', 2),
      mc('interpretation', 'Cattle grazing a pasture heavily invaded by bracken develop bleeding disorders and tumours over months. What best explains this?', [
        ['Bracken contains toxic compounds (including the carcinogen ptaquiloside) that act over long exposure', 'Correct: bracken poisoning in livestock is well documented.'],
        ['Bracken has no nutrients', 'Lack of nutrients would cause poor condition, not tumours.'],
        ['The cattle were eating spores only', 'Fronds are eaten, not just spores.'],
        ['Ferns are always safe for animals', 'Several ferns are toxic.'],
      ], 'Chronic exposure to plant toxins can cause delayed effects.', 'Toxicity of ferns'),
    ],
  },
  {
    id: 'bot-u4-4-3',
    title: 'Seed Plants: Gymnosperms',
    core: r`**Seeds** and **pollen** freed plants from water for reproduction.
- **Pollen** carries the male gametophyte through the air, so sperm no longer swim to the egg.
- The **seed** packages an embryo with food and a protective coat; it can wait out bad conditions (dormancy).

**Gymnosperms** ("naked seeds") bear seeds exposed on the scales of **cones**, not enclosed in a fruit. Most are wind-pollinated. Four living groups:
- **Conifers** (pine, spruce, yew, juniper, cypress): needle or scale leaves, resin ducts; dominant in cold forests.
- **Cycads**: palm-like, very toxic seeds (cycasin).
- ***Ginkgo biloba***: a single living species, fan-shaped leaves; separate male and female trees.
- **Gnetophytes**, including ***Ephedra***, source of the alkaloid **ephedrine**.

Medicinal and toxic gymnosperms:
- **Yew** (*Taxus*): almost every part contains toxic **taxine** alkaloids, which can stop the heart; the red fleshy **aril** around the seed is the only part without them, but the seed inside is toxic. Yew is also the source of the anticancer drug **paclitaxel**.
- **Juniper** berries (really fleshy cone scales) flavour gin.
- **Turpentine** and **colophony** come from pine resin.
- Standardised **Ginkgo** leaf extracts are sold for memory and circulation; evidence is mixed.`,
    figures: [['land-plant-tree', 'Plate XII: seeds and pollen mark the gymnosperm branch; flowers and fruit the angiosperms.']],
    terms: [
      ['Gymnosperm', 'A seed plant whose seeds are not enclosed in an ovary (fruit).'],
      ['Pollen grain', 'A tiny male gametophyte that delivers sperm without needing water.'],
      ['Aril', 'A fleshy outgrowth around a seed, such as the red cup of yew.'],
    ],
    pitfall: ['Juniper berries and yew “berries” are fruits.', 'Gymnosperms make **no fruits**. Juniper "berries" are fleshy cones; a yew "berry" is an aril around a naked seed.'],
    qs: [
      mc('concept', 'What feature defines gymnosperms?', [
        ['Seeds not enclosed in an ovary', 'Correct: “naked seeds”.'],
        ['No vascular tissue', 'Gymnosperms have xylem and phloem.'],
        ['Swimming sperm only', 'Most use pollen tubes.'],
        ['Flowers with petals', 'That is angiosperms.'],
      ], 'Gymnosperm = naked seed on a cone scale.', 'Gymnosperms', 1),
      mc('application', 'A child eats the red flesh around a yew seed but spits out the seed. Why do poison centres still treat yew exposures seriously?', [
        ['The seed and almost all other parts contain cardiotoxic taxine alkaloids, and seeds may have been chewed', 'Correct: only the aril flesh lacks taxines.'],
        ['The red flesh is the most toxic part', 'The aril is the one part without taxines.'],
        ['Yew is only toxic to livestock', 'It is toxic to people too.'],
        ['Yew is toxic only in winter', 'It is toxic all year.'],
      ], 'Know which part of a plant is toxic; when unsure, seek advice.', 'Toxic gymnosperms'),
      mc('transfer', 'Why could seed plants colonise dry inland areas that ferns could not?', [
        ['Pollen carries sperm without water and seeds survive drought', 'Correct.'],
        ['Seed plants do not need water at all', 'All plants need water.'],
        ['Ferns cannot photosynthesise inland', 'Light is not the issue.'],
        ['Seeds are lighter than spores', 'Spores are much lighter.'],
      ], 'Pollen and seeds removed the need for external water in reproduction.', 'Seeds and pollen as innovations', 2),
      mc('interpretation', 'A tree has fan-shaped leaves with forked veins; some trees produce smelly fleshy seeds, others only pollen cones. What is it?', [
        ['Ginkgo biloba, a dioecious gymnosperm', 'Correct.'],
        ['A palm', 'Palms are monocot angiosperms with fruits.'],
        ['A fern', 'Ferns make no seeds or pollen.'],
        ['An oak', 'Oaks are angiosperms with acorns (fruits).'],
      ], 'Distinctive leaves and separate seed and pollen trees identify Ginkgo.', 'Identifying gymnosperms'),
    ],
  },
  {
    id: 'bot-u4-4-4',
    title: 'Flowering Plants and Major Families',
    core: r`**Angiosperms** (about 300,000 species) have **flowers** and **seeds enclosed in an ovary**, which becomes the fruit. They split into a few early groups (water lilies, magnoliids such as nutmeg and black pepper) and two big clades:

| | **Monocots** | **Eudicots** |
|---|---|---|
| Cotyledons | One | Two |
| Leaf veins | Parallel | Net-like |
| Flower parts | In threes | In fours or fives |
| Stem bundles | Scattered | In a ring |
| Roots | Fibrous | Taproot common |
| Pollen | One aperture | Three apertures |

**Families a pharmacognosist meets most:**
- **Solanaceae** (nightshades): deadly nightshade, *Datura*, henbane, mandrake, tobacco, but also potato, tomato, pepper. Tropane alkaloids, nicotine.
- **Apiaceae** (Umbelliferae): flowers in **umbels**, hollow ribbed stems, aromatic fruits: fennel, anise, coriander, cumin, carrot, but also poison **hemlock** and **water hemlock**.
- **Lamiaceae** (Labiatae): **square stems**, opposite leaves, two-lipped flowers, essential-oil glands: mint, thyme, sage, rosemary, lavender.
- **Asteraceae** (Compositae): many tiny flowers in a **head** that looks like one flower: chamomile, *Echinacea*, arnica, *Artemisia*, dandelion.
- **Fabaceae** (Leguminosae): pea-like flowers, **legume** pods, nitrogen-fixing nodules: liquorice, senna, and the toxic rosary pea (*Abrus precatorius*).
- **Papaveraceae**: opium poppy (morphine, codeine), greater celandine.
- **Ranunculaceae**: buttercup, monkshood (*Aconitum*), hellebore. Often toxic.
- **Apocynaceae**: milky latex: oleander, Madagascar periwinkle (vincristine), *Strophanthus*.
- **Rubiaceae**: coffee, cinchona (quinine), ipecacuanha.`,
    figures: [['land-plant-tree', 'Plate XII: angiosperms branch into monocots and eudicots.']],
    terms: [
      ['Angiosperm', 'A flowering plant whose seeds are enclosed in an ovary.'],
      ['Umbel', 'An inflorescence in which flower stalks spread from one point like umbrella ribs (Apiaceae).'],
      ['Capitulum (head)', 'A dense head of many small flowers that looks like a single flower (Asteraceae).'],
    ],
    pitfall: ['A daisy is one flower.', 'A daisy head is a **capitulum** of hundreds of tiny flowers: the white "petals" are ray florets and the yellow centre is many disc florets.'],
    extension: ['Family resemblance in chemistry', 'Related plants often make related compounds because they share biosynthetic genes. This is why the Solanaceae are full of tropane alkaloids and the Lamiaceae of monoterpene oils, and why a new species in a toxic family deserves caution.'],
    qs: [
      mc('concept', 'A plant has a square stem, opposite leaves and a strong minty smell when crushed. Which family is most likely?', [
        ['Lamiaceae', 'Correct.'],
        ['Apiaceae', 'Apiaceae have umbels and usually hollow, ribbed round stems.'],
        ['Solanaceae', 'Solanaceae have round stems and alternate leaves.'],
        ['Poaceae', 'Grasses have hollow round stems and parallel-veined leaves.'],
      ], 'Square stem + opposite leaves + aromatic = mint family.', 'Recognising families', 1),
      mc('application', 'A seedling has one cotyledon, parallel-veined leaves and flower parts in threes. What is it?', [
        ['A monocot', 'Correct.'],
        ['A eudicot', 'Eudicots have two cotyledons and net veins.'],
        ['A gymnosperm', 'Gymnosperms have no flowers.'],
        ['A fern', 'Ferns have no seeds or flowers.'],
      ], 'Three monocot characters agree.', 'Monocots vs eudicots'),
      mc('transfer', 'A forager finds an unfamiliar plant with flowers in umbels and a hollow stem and thinks it is a wild carrot relative. Why is this dangerous reasoning?', [
        ['The Apiaceae include some of the deadliest plants (poison hemlock, water hemlock) as well as food plants', 'Correct: family resemblance does not mean edibility.'],
        ['Umbels only occur on poisonous plants', 'Many edible plants have umbels.'],
        ['Hollow stems are always edible', 'Hollow stems say nothing about safety.'],
        ['Wild carrot does not belong to Apiaceae', 'It does.'],
      ], 'Families mix food plants and deadly ones; only certain species-level identification is safe.', 'Family and safety', 2),
      mc('interpretation', 'Three unrelated-looking plants from one family all test positive for tropane alkaloids. Which family is it most likely to be?', [
        ['Solanaceae', 'Correct: belladonna, Datura and henbane all make tropane alkaloids.'],
        ['Lamiaceae', 'Lamiaceae are known for essential oils.'],
        ['Poaceae', 'Grasses are not known for tropane alkaloids.'],
        ['Rosaceae', 'Rosaceae are known for cyanogenic glycosides in seeds.'],
      ], 'Chemotaxonomy: compound classes cluster in families.', 'Chemotaxonomy'),
    ],
  },
  {
    id: 'bot-u4-4-5',
    title: 'Life Cycles and Pollination',
    core: r`All land plants alternate between two multicellular generations: **alternation of generations**.

$$\text{sporophyte } (2n) \xrightarrow{\text{meiosis}} \text{spores } (n) \to \text{gametophyte } (n) \xrightarrow{\text{mitosis}} \text{gametes } (n) \xrightarrow{\text{fertilisation}} \text{zygote } (2n)$$

Across evolution the gametophyte shrinks: dominant in mosses, small but free-living in ferns, and in seed plants reduced to a few cells hidden inside the flower: the **pollen grain** (male) and the **embryo sac** inside the ovule (female, usually 7 cells and 8 nuclei).

**Double fertilisation** is unique to flowering plants. A pollen grain lands on the stigma and grows a **pollen tube** down the style to an ovule. It delivers **two sperm**:
- one fuses with the **egg** → **zygote** (2n) → embryo;
- the other fuses with the **two polar nuclei** → **endosperm** (3n), the food store.

**Pollination** moves pollen to the stigma. **Self-pollination** is reliable; **cross-pollination** increases genetic variation, and many plants enforce it (self-incompatibility, separate sexes, stamens and stigma maturing at different times). Pollinators are matched to flowers: bees (blue/yellow, UV guides, scent), butterflies (landing platform), moths (pale, night-scented), birds (red, tubular, lots of nectar), bats, and wind (no petals, lots of light pollen, feathery stigmas).

Some plants poison their nectar: **grayanotoxins** in *Rhododendron ponticum* nectar end up in the honey of Turkey's eastern Black Sea region (*deli bal*, "mad honey"), which you will meet again in Unit 7.`,
    figures: [
      ['life-cycle', 'Plate XIII: the angiosperm life cycle with double fertilisation.'],
      ['flower-section', 'Plate VIII: the pollen tube grows from stigma to ovule.'],
    ],
    terms: [
      ['Alternation of generations', 'A life cycle that alternates between a haploid gametophyte and a diploid sporophyte.'],
      ['Double fertilisation', 'Two sperm fuse: one with the egg (zygote) and one with two polar nuclei (triploid endosperm).'],
      ['Self-incompatibility', 'A genetic system that rejects pollen from the same plant, enforcing cross-pollination.'],
    ],
    pitfall: ['Pollination and fertilisation are the same thing.', '**Pollination** is pollen arriving on the stigma. **Fertilisation** happens later, when sperm from the pollen tube fuse with the egg and polar nuclei.'],
    qs: [
      mc('concept', 'In double fertilisation, what does the second sperm fuse with?', [
        ['The two polar nuclei, forming triploid endosperm', 'Correct.'],
        ['A second egg, forming twins', 'There is only one egg in an embryo sac.'],
        ['The pollen tube', 'The pollen tube delivers the sperm.'],
        ['The stigma', 'Fusion happens inside the ovule.'],
      ], 'Sperm 1 + egg → zygote; sperm 2 + 2 polar nuclei → endosperm.', 'Double fertilisation', 1),
      nq('application', 'A plant has diploid number 2n = 14. How many chromosomes are in each cell of its endosperm?', 21, 0, 'Endosperm is triploid: 3n = 3 × 7 = 21.', 'Ploidy of endosperm'),
      mc('transfer', 'A red, tubular, scentless flower makes lots of dilute nectar. Which pollinator does it most likely attract?', [
        ['Birds such as sunbirds or hummingbirds', 'Correct: birds see red well, have little sense of smell and need much nectar.'],
        ['Bees', 'Bees see red poorly and favour scented flowers.'],
        ['Wind', 'Wind-pollinated flowers do not invest in colour or nectar.'],
        ['Moths', 'Moth flowers are pale and night-scented.'],
      ], 'Floral traits match pollinator senses and needs.', 'Pollination syndromes', 2),
      mc('interpretation', 'In a cross between two plants, the endosperm shows some traits of the pollen parent. What does this tell you?', [
        ['A sperm from the pollen contributed to the endosperm (double fertilisation)', 'Correct: this “xenia” effect is visible in maize kernels.'],
        ['The endosperm comes only from the mother', 'Then pollen-parent traits could not appear.'],
        ['The embryo and endosperm are the same tissue', 'They come from separate fusions.'],
        ['Pollen contains endosperm', 'Pollen delivers sperm, not endosperm.'],
      ], 'Endosperm has genes from both parents because one sperm fuses with the polar nuclei.', 'Evidence for double fertilisation'),
    ],
  },
  {
    id: 'bot-u4-4-6',
    title: 'Identifying Plants',
    core: r`Correct identification is the first safety step for anyone handling medicinal or wild plants.

**A dichotomous key** offers a series of paired, mutually exclusive statements (**couplets**). Choose one at each step until you reach a name:

> 1a. Leaves opposite ........ go to 2
> 1b. Leaves alternate ....... go to 3
> 2a. Stem square, aromatic .. Lamiaceae
> 2b. Stem round ............. ...

**Characters to use:** habit (tree, shrub, herb, climber); leaf arrangement, shape, margin and venation; stem (square, hollow, hairy, spotted); flower symmetry, number of parts, ovary position; inflorescence type; fruit type; smell; latex.

**Good practice:**
- Use several independent characters; one feature is never enough.
- Look at the whole plant, including flowers or fruit if possible: many toxic look-alikes are separable only by these.
- Compare with a **herbarium specimen** (a pressed, labelled, permanent reference) or a reliable flora.
- Record where and when you found the plant.
- Apps and photos are useful starting points, but their mistakes are common enough that they must never be the basis for eating or using a plant.

**In the pharmacy laboratory**, identity of a dried drug is confirmed by macroscopy, microscopy, chemical tests and chromatography (Unit 5.7). Reference specimens (**vouchers**) are kept so results can be checked later.`,
    figures: [['lookalikes', 'Plate XIV. Characters that separate look-alikes: leaf shape, venation, smell, stem markings and flowers.']],
    terms: [
      ['Dichotomous key', 'An identification tool of paired, contrasting statements.'],
      ['Herbarium specimen', 'A pressed, dried and labelled plant kept as a permanent reference.'],
      ['Voucher specimen', 'A specimen kept to document exactly which plant material was used in a study or product.'],
    ],
    pitfall: ['If an app says a plant is edible, it is safe to eat.', 'Identification apps are often wrong, especially with leaves only or with look-alikes. They are a starting point for learning, never for eating.'],
    qs: [
      mc('concept', 'What is the defining feature of a dichotomous key?', [
        ['Each step offers two contrasting choices', 'Correct.'],
        ['It lists plants alphabetically', 'That is an index.'],
        ['It uses only flower colour', 'Good keys use many characters.'],
        ['It needs DNA sequencing', 'Keys use observable characters.'],
      ], 'Di-chotomous = cut in two.', 'Keys', 1),
      mc('application', 'Using the key: 1a leaves opposite → 2; 1b leaves alternate → 3; 2a stem square, aromatic → Lamiaceae; 2b stem round → Caprifoliaceae; 3a flowers in umbels → Apiaceae; 3b flowers solitary, bell-shaped → Solanaceae. A plant has alternate leaves and solitary bell-shaped flowers. Where does it key out?', [
        ['Solanaceae', 'Correct: 1b → 3 → 3b.'],
        ['Apiaceae', 'That needs umbels.'],
        ['Lamiaceae', 'That needs opposite leaves.'],
        ['Caprifoliaceae', 'That needs opposite leaves.'],
      ], 'Follow the couplets in order.', 'Using a key'),
      mc('transfer', 'A team studies the chemistry of a wild medicinal plant. Why should they deposit a voucher specimen in a herbarium?', [
        ['So anyone can later check which species was really used', 'Correct: misidentification is a common source of irreproducible results.'],
        ['Because vouchers increase the yield of compounds', 'Vouchers are for documentation.'],
        ['To keep the plant alive', 'Vouchers are dried.'],
        ['It is only required for poisonous plants', 'Good practice for all plant studies.'],
      ], 'Documentation makes identification verifiable.', 'Voucher specimens', 2),
      mc('interpretation', 'Two leaf photos look identical, but one plant has a purple-spotted hairless stem and an unpleasant mousy smell. Which conclusion is sound?', [
        ['The extra characters point to poison hemlock; leaves alone were not enough to tell them apart', 'Correct: stem spots and smell are classic hemlock characters.'],
        ['They are the same plant', 'Different stems and smell show they differ.'],
        ['Smell is never useful', 'Smell is a useful supporting character (but not alone).'],
        ['Stem colour depends only on weather', 'Purple spotting is a species character here.'],
      ], 'Use several independent characters.', 'Multiple characters in identification'),
    ],
  },

  /* ---------------- Unit 5: Pharmacognosy ---------------- */
  {
    id: 'bot-u5-5-1',
    title: 'What Is Pharmacognosy?',
    safety: BOT_SAFETY,
    core: r`**Pharmacognosy** (Greek *pharmakon*, drug, and *gnosis*, knowledge) is the study of medicines of natural origin, mostly from plants but also from fungi, animals and microbes. The word was coined in the early 1800s, but the practice is ancient:
- **Dioscorides**' *De Materia Medica* (1st century CE) described about 600 plants and was used for 1,500 years.
- **Ibn Sina** (Avicenna)'s *Canon of Medicine* (1025) systematised drugs for the Islamic world and Europe.
- In **1804–05 Friedrich Sertürner** isolated **morphine** from opium, the first pure active compound from a plant. Chemistry could now ask *which molecule* in a plant does the work.

**Key terms**
- A **crude drug** is the dried, unprocessed plant part used medicinally: leaf (*folium*), root (*radix*), bark (*cortex*), flower (*flos*), fruit (*fructus*), seed (*semen*), herb (*herba*, all above-ground parts), or an exudate (resin, latex, gum).
- **Active constituents** cause the effect; **marker compounds** are used to check identity or content even if their role is not proven.
- A **monograph** (in the European, US or Turkish Pharmacopoeia) defines what a drug must be: species, part, appearance, tests and minimum content.

**Today pharmacognosy covers:** identifying and quality-controlling herbal drugs; finding new drugs from nature (many cancer and infection drugs are natural products or derived from them); and the scientific study of herbal medicines (phytotherapy).

**Factors that change a plant's content:** genetics (chemotypes), geography and climate, season and time of harvest, plant part, drying and storage. Two lots of the "same" herb can differ several-fold.`,
    terms: [
      ['Crude drug', 'A dried, unprocessed natural material used as a medicine, e.g. senna leaf, cinchona bark.'],
      ['Active constituent', 'The compound(s) responsible for a drug’s effect.'],
      ['Chemotype', 'A chemically distinct population within one species, e.g. thyme plants rich in thymol versus linalool.'],
    ],
    pitfall: ['A herb always contains the same amount of active compound.', 'Content varies with genetics, place, season, plant part, drying and storage. That is why medicines are standardised and tested.'],
    qs: [
      mc('concept', 'What is a crude drug?', [
        ['A dried, unprocessed plant (or other natural) material used medicinally', 'Correct.'],
        ['An illegal drug', 'The term is technical, not legal.'],
        ['A synthetic copy of a plant compound', 'Synthetic compounds are not crude drugs.'],
        ['A pure isolated alkaloid', 'An isolated compound is no longer crude.'],
      ], 'Crude = whole natural material, not purified.', 'Crude drugs', 1),
      mc('application', 'A monograph is titled “Sennae folium”. Which plant part is it?', [
        ['The leaf', 'Correct: folium = leaf.'],
        ['The root', 'Root would be radix.'],
        ['The fruit', 'Fruit would be fructus.'],
        ['The bark', 'Bark would be cortex.'],
      ], 'Latin part names are standard in pharmacopoeias.', 'Pharmacopoeia names'),
      mc('transfer', 'Two batches of chamomile from different farms give very different results in a test. Which explanation is most likely?', [
        ['Natural variation: genetics, growing conditions, harvest time and storage change the content', 'Correct.'],
        ['One batch must be synthetic', 'Nothing suggests that.'],
        ['Chamomile has no active constituents', 'It has several (e.g. bisabolol, flavonoids).'],
        ['The test only works on one farm’s plants', 'The test is not farm-specific.'],
      ], 'Variability is the central problem pharmacognosy controls.', 'Variability of natural drugs', 2),
      mc('interpretation', 'Why was Sertürner’s isolation of morphine a turning point?', [
        ['For the first time a single pure molecule could be shown to cause a plant drug’s effect and be dosed exactly', 'Correct: it began the age of isolated natural products.'],
        ['It proved opium had no effect', 'It explained opium’s effect.'],
        ['It was the first synthetic drug', 'Morphine was isolated, not synthesised.'],
        ['It ended the use of plants in medicine', 'Plant-derived drugs remain important.'],
      ], 'Isolation linked effect to molecule and allowed precise dosing.', 'History of pharmacognosy'),
    ],
  },
  {
    id: 'bot-u5-5-2',
    title: 'Where Plant Compounds Come From',
    safety: BOT_SAFETY,
    core: r`Every secondary metabolite is built from a few building blocks made in primary metabolism. Knowing the pathway tells you a lot about a compound's structure and the plants likely to contain it.

| Pathway | Starts from | Gives |
|---|---|---|
| **Shikimate** | Sugar-phosphate intermediates (from glycolysis and the pentose phosphate pathway) | Aromatic amino acids (Phe, Tyr, Trp) → **phenylpropanoids**, lignin, coumarins, **lignans**, part of **flavonoids**, tannins |
| **Acetate–malonate** (polyketide) | Acetyl-CoA | Fatty acids; **polyketides** such as the **anthraquinones** of senna and aloe; part of flavonoids |
| **Mevalonate** (cytosol) and **MEP** (plastids) | Acetyl-CoA / pyruvate + glyceraldehyde phosphate | C₅ **isoprene** units (IPP, DMAPP) → **terpenoids** and **steroids**, including the steroid core of cardiac glycosides |
| **Amino acids** | Ornithine, lysine, tyrosine, tryptophan, etc. | Most **alkaloids** |

**Mixed origins** are common: flavonoids join a shikimate-derived C₆–C₃ unit to three acetate–malonate units; the indole alkaloid vinblastine joins tryptophan to a terpenoid.

**Examples tracing back to an amino acid:**
- Ornithine → tropane alkaloids (atropine) and nicotine.
- Tyrosine → isoquinoline alkaloids (morphine, berberine).
- Tryptophan → indole alkaloids (vincristine, strychnine, reserpine) and quinine.

Biosynthesis also explains **where** compounds are made: monoterpenes in glandular trichomes, many alkaloids in roots then moved to leaves (nicotine is made in tobacco roots), and why grafting a tobacco shoot onto a tomato root gives nicotine-free tobacco leaves.`,
    figures: [['pathways-plate', 'Plate XI. From sugar to secondary metabolites: shikimate, acetate–malonate, mevalonate/MEP and amino-acid routes.']],
    terms: [
      ['Isoprene unit', 'The C₅ building block (IPP/DMAPP) from which all terpenoids are assembled.'],
      ['Shikimate pathway', 'The route to aromatic amino acids and phenolic compounds; absent in animals (so it is a herbicide target: glyphosate blocks it).'],
      ['Polyketide', 'A compound built from repeated acetate (malonate) units, e.g. anthraquinones.'],
    ],
    pitfall: ['Every nitrogen-containing plant compound is an alkaloid made from an amino acid.', 'Some alkaloids are **pseudoalkaloids** whose skeleton comes from terpenoids (aconitine, solanine) or purines (caffeine), with nitrogen added later.'],
    qs: [
      mc('concept', 'From which building block are all terpenoids assembled?', [
        ['The C₅ isoprene unit (IPP/DMAPP)', 'Correct.'],
        ['Amino acids', 'Amino acids give alkaloids.'],
        ['Shikimic acid', 'Shikimate gives aromatic compounds.'],
        ['Glucose units joined by glycosidic bonds', 'That describes polysaccharides.'],
      ], 'Terpenoids are multiples of C₅.', 'Isoprene rule', 1),
      mc('application', 'Morphine and berberine are isoquinoline alkaloids. Which amino acid do they derive from?', [
        ['Tyrosine', 'Correct.'],
        ['Tryptophan', 'Tryptophan gives indole alkaloids.'],
        ['Ornithine', 'Ornithine gives tropane alkaloids and nicotine.'],
        ['Glycine', 'Not the precursor of isoquinolines.'],
      ], 'Tyrosine → isoquinoline alkaloids.', 'Alkaloid precursors'),
      mc('transfer', 'Tobacco shoots grafted onto tomato roots grow leaves with almost no nicotine. What does this show?', [
        ['Nicotine is made in the roots and transported to the leaves', 'Correct.'],
        ['Tomato destroys nicotine in the soil', 'The soil is not involved.'],
        ['Nicotine is made in the leaves from light', 'Then grafting would not matter.'],
        ['Grafting kills the leaves', 'The leaves grew.'],
      ], 'Site of synthesis and site of storage can differ.', 'Where compounds are made', 2),
      mc('interpretation', 'A compound has 15 carbons arranged as three isoprene units. How is it classified?', [
        ['A sesquiterpene', 'Correct: C₁₅ = 3 × C₅.'],
        ['A monoterpene', 'Monoterpenes are C₁₀.'],
        ['A diterpene', 'Diterpenes are C₂₀.'],
        ['A triterpene', 'Triterpenes are C₃₀.'],
      ], 'Count C₅ units: mono = 2, sesqui = 3, di = 4, tri = 6, tetra = 8.', 'Classifying terpenoids'),
    ],
  },
  {
    id: 'bot-u5-5-3',
    title: 'Alkaloids',
    safety: BOT_SAFETY,
    core: r`**Alkaloids** are nitrogen-containing compounds, usually with the nitrogen in a ring, usually **basic** (alkali-like, hence the name), mostly derived from amino acids, and often strongly active on the animal nervous system. They usually taste **bitter**, a warning to herbivores.

| Class (ring) | Precursor | Examples (plant) | Main action |
|---|---|---|---|
| **Tropane** | Ornithine | atropine, hyoscyamine, scopolamine (belladonna, *Datura*); cocaine (coca) | Block muscarinic ACh receptors (cocaine: blocks monoamine reuptake) |
| **Pyridine/piperidine** | Ornithine, lysine, acetate | nicotine (tobacco), coniine (poison hemlock) | Act on nicotinic ACh receptors |
| **Isoquinoline** | Tyrosine | morphine, codeine (opium poppy); berberine; tubocurarine | Opioid receptors; muscle relaxation (curare) |
| **Indole** | Tryptophan | vincristine (periwinkle); strychnine (*Strychnos*); reserpine (*Rauvolfia*); ergot alkaloids (a fungus) | Tubulin binding; glycine-receptor block; amine depletion |
| **Quinoline** | Tryptophan | quinine (cinchona) | Antimalarial |
| **Purine** (pseudoalkaloid) | Purine nucleotides | caffeine, theobromine (coffee, tea, cocoa) | Adenosine-receptor block |
| **Steroidal / terpenoid** (pseudoalkaloid) | Terpenoids | solanine (green potato); aconitine (monkshood) | Membrane damage; sodium-channel opening |
| **Protoalkaloid** (N not in ring) | Phe/Tyr | ephedrine (*Ephedra*), mescaline, colchicine | Adrenergic; tubulin (colchicine) |

**Being bases, alkaloids form salts with acids**, which is why medicines contain them as hydrochlorides or sulfates (e.g. morphine sulfate, quinine sulfate). In plants they usually occur as salts of plant acids, dissolved in the vacuole.

**Detection in the laboratory:** general alkaloid reagents such as **Dragendorff's** (orange precipitate) and **Mayer's** (cream precipitate) give a quick positive test; TLC and HPLC identify which alkaloid.`,
    figures: [['poppy-capsule', 'Plate XV. The opium poppy capsule. Its milky latex, held in laticifers, contains morphine, codeine, thebaine and papaverine.']],
    terms: [
      ['Alkaloid', 'A basic, nitrogen-containing (usually heterocyclic) natural compound, typically from an amino acid and pharmacologically active.'],
      ['Pseudoalkaloid', 'An alkaloid whose carbon skeleton does not come from an amino acid (e.g. caffeine, aconitine).'],
      ['Tropane alkaloids', 'Alkaloids with a bicyclic tropane ring, such as atropine and scopolamine; typical of the Solanaceae.'],
    ],
    pitfall: ['Alkaloids are always poisons.', 'Dose and context decide. Caffeine, quinine, morphine, codeine, atropine and vincristine are all alkaloids used safely in medicine or food at the right dose; the same molecules are toxic in excess.'],
    qs: [
      mc('concept', 'Which property is shared by almost all alkaloids?', [
        ['They contain nitrogen, usually in a ring, and are usually basic', 'Correct.'],
        ['They are sugars', 'Sugars are part of glycosides, not alkaloids.'],
        ['They are made only by animals', 'They are typical plant compounds.'],
        ['They are all colourless volatile oils', 'Essential oils are mostly terpenoids.'],
      ], 'Nitrogen + basicity are the core of the definition.', 'Alkaloids defined', 1),
      mc('application', 'Atropine, hyoscyamine and scopolamine occur together in which family, and share which ring?', [
        ['Solanaceae; tropane', 'Correct.'],
        ['Papaveraceae; isoquinoline', 'That family makes morphine-type alkaloids.'],
        ['Rubiaceae; quinoline', 'That is quinine.'],
        ['Apiaceae; piperidine', 'That is coniine.'],
      ], 'Tropane alkaloids are characteristic of the nightshade family.', 'Tropane alkaloids'),
      mc('transfer', 'Why do medicines contain alkaloids as salts such as “morphine sulfate” rather than the free base?', [
        ['Salts of basic alkaloids are more water-soluble and stable, making them easier to formulate', 'Correct.'],
        ['The salt is a different, safer molecule', 'The active part is the same alkaloid.'],
        ['Sulfate is the active ingredient', 'Sulfate is a counter-ion.'],
        ['Free bases are illegal', 'This is chemistry, not law.'],
      ], 'Acid–base chemistry of alkaloids governs their formulation.', 'Alkaloid salts', 2),
      mc('interpretation', 'A leaf powder gives an orange precipitate with Dragendorff’s reagent. What may you conclude?', [
        ['Alkaloids are probably present; further tests (TLC/HPLC) are needed to say which', 'Correct: it is a general, not specific, test.'],
        ['The plant contains atropine', 'The reagent does not identify a specific alkaloid.'],
        ['The plant is not toxic', 'Alkaloids suggest the opposite caution.'],
        ['The plant contains tannins', 'Dragendorff’s is an alkaloid reagent (though false positives occur).'],
      ], 'Class reagents screen; chromatography identifies.', 'Detecting alkaloids'),
    ],
  },
  {
    id: 'bot-u5-5-4',
    title: 'Glycosides',
    safety: BOT_SAFETY,
    core: r`A **glycoside** is a sugar (the **glycone**) joined by a glycosidic bond to a non-sugar part (the **aglycone** or **genin**). The sugar usually makes the molecule more water-soluble and easier to store in the vacuole; the aglycone usually carries the activity. Acid or a specific enzyme splits them (**hydrolysis**). Glycosides are classified by their aglycone:

| Class | Aglycone | Examples | Effect |
|---|---|---|---|
| **Cardiac glycosides** | Steroid with a lactone ring | digitoxin (*Digitalis purpurea*), digoxin (*D. lanata*), oleandrin (oleander), convallatoxin (lily of the valley), ouabain (*Strophanthus*) | Inhibit the heart's Na⁺/K⁺-ATPase → stronger contraction; toxic in small excess |
| **Anthraquinone glycosides** | Anthraquinone (polyketide) | sennosides (senna), aloin (aloe latex), cascara | Stimulant laxatives, activated by gut bacteria |
| **Saponins** | Triterpene or steroid | glycyrrhizin (liquorice), ginsenosides, horse chestnut | Foam in water; detergent-like; can haemolyse red cells |
| **Cyanogenic glycosides** | Nitrile (from an amino acid) | amygdalin (bitter almond, apricot kernels), linamarin (cassava) | Release hydrogen cyanide when crushed tissue meets the enzyme |
| **Glucosinolates** | Sulfur-containing | sinigrin (black mustard) | Release pungent isothiocyanates ("mustard oil") |
| **Phenolic and flavonoid glycosides** | Phenols, flavonoids | salicin (willow), rutin | Anti-inflammatory (via salicylic acid); vascular |

**Tests used in the laboratory:** Keller–Kiliani (deoxy sugars of cardiac glycosides), Borntraeger's (red colour with anthraquinones), foam and haemolysis tests (saponins), and picrate paper (turns red-brown with released HCN).

**Why sugar matters in the body:** sennosides pass the small intestine intact because of their sugars and are activated only by bacteria in the colon, which is why senna acts in the large bowel, usually after 8–12 hours.`,
    figures: [['foxglove', 'Plate XVI. Foxglove, Digitalis purpurea: the source of digitoxin and the subject of Withering’s 1785 study of the heart.']],
    terms: [
      ['Aglycone (genin)', 'The non-sugar part of a glycoside; usually the active part.'],
      ['Cardiac glycoside', 'A steroid glycoside with a lactone ring that inhibits Na⁺/K⁺-ATPase in heart muscle.'],
      ['Saponin', 'A glycoside with a triterpene or steroid aglycone that forms a soapy foam in water.'],
    ],
    pitfall: ['The sugar part of a glycoside is irrelevant.', 'The sugar controls solubility, storage, absorption and where in the body the compound is activated (as with senna).'],
    qs: [
      mc('concept', 'In a glycoside, what is the aglycone?', [
        ['The non-sugar part, usually responsible for activity', 'Correct.'],
        ['The sugar part', 'That is the glycone.'],
        ['The enzyme that splits it', 'Enzymes are separate proteins.'],
        ['The glycosidic bond', 'The bond joins the two parts.'],
      ], 'Glycone (sugar) + aglycone (genin).', 'Glycoside structure', 1),
      mc('application', 'Shaking a powdered root in water gives a stable foam that persists for 15 minutes. Which class is most likely present?', [
        ['Saponins', 'Correct: the foam test is a classic screen.'],
        ['Cardiac glycosides', 'These do not foam notably.'],
        ['Alkaloids', 'Alkaloids do not foam like soap.'],
        ['Anthraquinones', 'Anthraquinones give colour tests, not foam.'],
      ], 'Saponins are natural detergents.', 'Saponins'),
      mc('transfer', 'Senna taken in the evening usually acts the next morning. Which explanation fits the chemistry?', [
        ['Sennoside glycosides pass the small intestine unchanged and are activated by colonic bacteria to the active aglycone', 'Correct.'],
        ['Senna must first be absorbed into the blood and travel to the brain', 'Its laxative action is local in the colon.'],
        ['The sugar makes it act faster', 'The sugar delays activation until the colon.'],
        ['Senna acts by drawing water from the stomach', 'The site is the colon.'],
      ], 'Glycosylation shapes where a drug acts.', 'Anthraquinone glycosides', 2),
      mc('interpretation', 'Picrate paper hung over moistened crushed seeds in a closed tube turns red-brown, but not over boiled seeds. What does this show?', [
        ['The seeds contain a cyanogenic glycoside and an enzyme that boiling destroyed', 'Correct: no active enzyme, no HCN release.'],
        ['Boiling destroyed the glycoside', 'Boiling mainly inactivates the enzyme; the glycoside can survive.'],
        ['The seeds contain cardiac glycosides', 'Picrate detects HCN.'],
        ['The paper reacts to water', 'Both tubes had moisture.'],
      ], 'Cyanogenesis needs both substrate and enzyme.', 'Detecting cyanogenic glycosides'),
    ],
  },
  {
    id: 'bot-u5-5-5',
    title: 'Phenolics, Flavonoids and Tannins',
    safety: BOT_SAFETY,
    core: r`**Phenolic compounds** carry one or more hydroxyl groups on an aromatic ring. They are the largest group of plant secondary metabolites and come mainly from the shikimate pathway.

- **Simple phenols and phenolic acids**: salicylic acid, caffeic acid, rosmarinic acid (rosemary, lemon balm).
- **Coumarins**: sweet smell of new-mown hay. **Furanocoumarins** (in giant hogweed, rue, bergamot and grapefruit) are **phototoxic**: on skin plus sunlight they cause burns and blisters (phytophotodermatitis); in grapefruit juice they inhibit the gut enzyme CYP3A4 (Unit 6.3).
- **Lignans**: podophyllotoxin from mayapple, the starting point for the anticancer drug **etoposide**.
- **Flavonoids**: a C₆–C₃–C₆ skeleton; yellow flavonols (quercetin, rutin), red–blue **anthocyanins** (berries, red cabbage, pH-sensitive), isoflavones (soy). They screen UV, colour flowers and act as antioxidants in the test tube (how much of this happens in the body is uncertain).
- **Tannins**: large polyphenols that **bind and precipitate proteins**. This gives the **astringent** dry feel of strong tea or unripe persimmon and is the basis of leather tanning.
  - **Hydrolysable tannins**: gallic or ellagic acid esters of sugar (oak galls); split by acid.
  - **Condensed tannins** (proanthocyanidins): flavan-3-ol polymers (tea, grape seed, witch hazel); do not hydrolyse easily.

Astringent tannin drugs (oak bark, witch hazel, tormentil) were traditionally used on skin and mucous membranes and for diarrhoea, because precipitated proteins form a protective layer. Tannins also reduce the absorption of iron and of some medicines taken at the same time.

**Test:** iron(III) chloride gives a blue-black (hydrolysable) or green-black (condensed) colour with tannins; a gelatin solution is precipitated by true tannins.`,
    terms: [
      ['Phenolic compound', 'A compound with a hydroxyl group on an aromatic ring.'],
      ['Astringent', 'Causing tissues to tighten and feel dry, by precipitating surface proteins (tannins).'],
      ['Phototoxic', 'Harmful to skin only in combination with light (UV), as with furanocoumarins.'],
    ],
    pitfall: ['Antioxidant activity in a test tube means a health benefit in people.', 'Many flavonoids are poorly absorbed and quickly metabolised. Test-tube antioxidant activity does not show an effect in the body; that needs clinical studies.'],
    qs: [
      mc('concept', 'Why do tannins feel astringent in the mouth?', [
        ['They bind and precipitate salivary proteins', 'Correct.'],
        ['They are strongly acidic', 'Astringency is not sourness.'],
        ['They are volatile and evaporate', 'Tannins are not volatile.'],
        ['They numb sodium channels', 'That is a local-anaesthetic effect.'],
      ], 'Protein precipitation is the defining tannin property.', 'Tannins', 1),
      mc('application', 'After clearing giant hogweed on a sunny day, a gardener develops blisters in streaks on bare arms a day later. What is the most likely cause?', [
        ['Furanocoumarins in the sap made the skin phototoxic in sunlight', 'Correct: phytophotodermatitis.'],
        ['An allergic reaction to pollen', 'The pattern follows sap contact plus light.'],
        ['Tannins tanning the skin', 'Tannins do not cause blisters this way.'],
        ['Cyanide from the stems', 'Hogweed is not cyanogenic.'],
      ], 'Sap + UV light = phototoxic burn. Cover skin; wash sap off promptly; keep skin out of the sun; seek medical advice.', 'Furanocoumarins'),
      mc('transfer', 'Red cabbage juice turns pink in vinegar and green in baking-soda solution. Which compounds are responsible?', [
        ['Anthocyanins, whose structure and colour change with pH', 'Correct.'],
        ['Chlorophylls', 'Chlorophyll does not shift pink to green with pH like this.'],
        ['Tannins', 'Tannins are not the pH-indicator pigments.'],
        ['Alkaloids', 'Alkaloids are mostly colourless.'],
      ], 'Anthocyanins are natural pH indicators.', 'Flavonoids as pigments', 2),
      mc('interpretation', 'A study finds that people drinking strong tea with meals absorb less dietary iron. Which explanation fits plant chemistry?', [
        ['Tannins bind iron and proteins in the gut, reducing absorption', 'Correct.'],
        ['Caffeine destroys iron', 'Caffeine does not destroy iron.'],
        ['Tea contains no iron', 'The question is absorption of food iron.'],
        ['Anthocyanins block iron channels', 'Tannins are the main culprits.'],
      ], 'Tannins chelate metal ions and complex proteins.', 'Tannins and absorption'),
    ],
  },
  {
    id: 'bot-u5-5-6',
    title: 'Terpenoids and Essential Oils',
    safety: BOT_SAFETY,
    core: r`**Terpenoids** are built from C₅ isoprene units and are the largest family of natural products (over 80,000 known).

| Class | Carbons | Examples |
|---|---|---|
| Monoterpenes | C₁₀ | menthol (peppermint), thymol (thyme), limonene (citrus), linalool (lavender), 1,8-cineole (eucalyptus) |
| Sesquiterpenes | C₁₅ | **artemisinin** (sweet wormwood), bisabolol and chamazulene (chamomile), the bitter lactones of arnica |
| Diterpenes | C₂₀ | **paclitaxel** (yew), forskolin, aconitine skeleton, grayanotoxins (rhododendron) |
| Triterpenes | C₃₀ | saponins (liquorice), sterols; steroid aglycones of cardiac glycosides come from this branch |
| Tetraterpenes | C₄₀ | carotenoids: β-carotene, lycopene |

**Essential oils** are volatile mixtures, mostly of mono- and sesquiterpenes (plus some phenylpropanoids such as eugenol in clove and anethole in anise). They are stored in special structures, which are useful identification characters:
- **glandular trichomes** (Lamiaceae: mint, thyme, sage),
- **oil ducts** (vittae) in the fruits of Apiaceae (fennel, anise, caraway),
- **secretory cavities** in citrus peel and eucalyptus leaves,
- **oil cells** (cinnamon, ginger).

Pharmacopoeias obtain them by steam distillation or, for citrus peel, by cold expression, and identify them by GC and refractive index.

**Concentrated essential oils are not harmless.** Small amounts of some oils (camphor, eucalyptus, wintergreen = methyl salicylate, pennyroyal) have caused serious poisoning when swallowed, especially by young children; some irritate skin or cause allergy; thujone (in wormwood and some sage chemotypes) is a convulsant at high doses.`,
    terms: [
      ['Essential oil', 'A volatile, aromatic mixture of compounds (mostly terpenoids) obtained from a plant.'],
      ['Monoterpene', 'A C₁₀ terpenoid (two isoprene units), often volatile and fragrant.'],
      ['Secretory structure', 'A specialised cell, cavity, duct or hair where a plant stores oils or resins.'],
    ],
    pitfall: ['Essential oils are safe because they are natural.', 'They are highly concentrated. Several oils are toxic if swallowed in small amounts, especially by children, and many irritate skin.'],
    qs: [
      mc('concept', 'How many isoprene units make up a monoterpene such as menthol?', [
        ['Two (C₁₀)', 'Correct.'],
        ['One (C₅)', 'A single unit is a hemiterpene.'],
        ['Three (C₁₅)', 'That is a sesquiterpene.'],
        ['Four (C₂₀)', 'That is a diterpene.'],
      ], 'Mono = 2 × C₅.', 'Terpenoid classes', 1),
      mc('application', 'A powdered fruit shows, in cross-section, several oil ducts (vittae) between the ribs. Which family is it probably from?', [
        ['Apiaceae', 'Correct: e.g. fennel, anise, caraway.'],
        ['Lamiaceae', 'Lamiaceae store oil in glandular trichomes on leaves.'],
        ['Solanaceae', 'Not known for oil ducts in fruits.'],
        ['Fabaceae', 'Legume fruits are pods without vittae.'],
      ], 'Secretory structures are family characters.', 'Where essential oils are stored'),
      mc('transfer', 'Why is it dangerous to keep oil of wintergreen (methyl salicylate) where small children can reach it?', [
        ['A small amount contains a large dose of salicylate, which can cause serious poisoning', 'Correct.'],
        ['It is only dangerous on the skin', 'Swallowing is the main danger.'],
        ['It is a sugar and causes tooth decay', 'It is an ester, not a sugar.'],
        ['It has no active compounds', 'Methyl salicylate is very active.'],
      ], 'Concentration turns a pleasant flavour into a poison.', 'Toxicity of essential oils', 2),
      mc('interpretation', 'Two thyme plants of the same species smell different; GC shows one is rich in thymol, the other in linalool. How is this described?', [
        ['They are different chemotypes', 'Correct.'],
        ['They must be different species', 'Chemotypes exist within one species.'],
        ['One is contaminated', 'Natural chemical variation explains it.'],
        ['GC cannot distinguish monoterpenes', 'GC is the standard method for oils.'],
      ], 'Chemotypes matter for quality and activity.', 'Chemotypes'),
    ],
  },
  {
    id: 'bot-u5-5-7',
    title: 'Quality Control of Herbal Drugs',
    safety: BOT_SAFETY,
    core: r`A herbal medicine is only as good as the plant material in it. A pharmacopoeia monograph tests three things.

**1. Identity: is it the right plant and part?**
- **Macroscopy**: size, shape, colour, surface, fracture, smell, taste (taste is no longer used for toxic drugs).
- **Microscopy** of the powder: diagnostic elements such as **trichome types**, **calcium oxalate crystals** (prisms, clusters, raphides, sand), **starch grains**, **stomatal type** (anomocytic, anisocytic, diacytic, paracytic), fibres, vessels, pollen.
- **Chemical fingerprint**: **thin-layer chromatography (TLC)** against a reference; HPLC; GC for oils.
- **DNA barcoding** (short standard regions such as *rbcL*, *matK*, ITS2) identifies species even in powders.

**2. Purity: is anything else there?** Foreign matter; **loss on drying**; **total ash** and **acid-insoluble ash** (soil, sand); heavy metals; pesticide residues; aflatoxins from mould; microbial counts.

**3. Strength (assay): is there enough of the active?** Measure the content of active or marker compounds (e.g. minimum % of sennosides in senna leaf). **Standardised extracts** are adjusted to a defined content.

**Adulteration and substitution** cause real harm:
- In the 1990s a Belgian slimming preparation contained ***Aristolochia*** in place of *Stephania* (the two share a Chinese name, *fang ji*). **Aristolochic acid** caused kidney failure and later urothelial cancers in more than 100 patients.
- **Chinese star anise** (*Illicium verum*, a spice) has been mixed with **Japanese star anise** (*I. anisatum*), which contains the convulsant **anisatin**; infants given contaminated teas have had seizures.
- Products have been found adulterated with **undeclared synthetic drugs** (e.g. slimming or "natural" sexual-enhancement products containing prescription medicines).`,
    figures: [['stomata', 'Plate VII: stomatal types (the arrangement of subsidiary cells) help identify a powdered leaf.']],
    terms: [
      ['Adulteration', 'Deliberate or accidental substitution or contamination of a drug with inferior, wrong or harmful material.'],
      ['TLC fingerprint', 'The pattern of spots a plant extract gives on a thin-layer plate, compared with a reference to confirm identity.'],
      ['Acid-insoluble ash', 'The residue after burning and treating with acid; mostly silica, a measure of soil or sand contamination.'],
    ],
    math: [[r`\text{total ash (\%)} = \dfrac{m_{\text{ash}}}{m_{\text{sample}}} \times 100`, 'Ash value']],
    pitfall: ['If it looks like the right herb, it is the right herb.', 'Many substitutes look almost identical when dried and cut. Identity needs microscopy, chromatography or DNA, not appearance alone.'],
    checks: [
      {
        p: 'A 2.00 g sample of dried leaf leaves 0.24 g of ash after burning. What is the total ash, in %?',
        hint: 'Ash mass ÷ sample mass × 100.',
        num: 12,
        tol: 0.01,
        why: '0.24 ÷ 2.00 × 100 = 12%.',
      },
    ],
    qs: [
      mc('concept', 'What does a high acid-insoluble ash value usually indicate?', [
        ['Contamination with soil or sand (silica)', 'Correct.'],
        ['A high content of alkaloids', 'Ash measures inorganic residue.'],
        ['The drug is very fresh', 'Freshness is judged by loss on drying and appearance.'],
        ['The wrong species', 'Ash does not identify species.'],
      ], 'Silica survives burning and acid.', 'Purity tests', 1),
      nq('application', 'A 5.00 g sample of root powder leaves 0.35 g of total ash. The monograph limit is 6.0%. Calculate the total ash in %.', 7, 0.01, '0.35 ÷ 5.00 × 100 = 7.0%, above the 6.0% limit, so the batch fails.', 'Calculating ash values', '%'),
      mc('transfer', 'A powdered herb is supposed to be peppermint leaf. Which combination would give the strongest evidence of identity?', [
        ['Microscopy showing Lamiaceae glandular trichomes and diacytic stomata, plus a TLC fingerprint matching reference peppermint', 'Correct: independent methods agree.'],
        ['A minty smell only', 'Several plants smell minty; smell alone is weak evidence.'],
        ['Green colour', 'Many leaf powders are green.'],
        ['The supplier’s label', 'Labels can be wrong; that is why testing exists.'],
      ], 'Use several independent identity tests.', 'Identity testing', 2),
      mc('interpretation', 'Several patients using one slimming product develop kidney failure. Analysis finds aristolochic acid, though the label lists *Stephania*. What happened?', [
        ['Substitution of an Aristolochia species for Stephania, whose shared common name caused confusion', 'Correct: the documented 1990s Belgian case.'],
        ['Stephania naturally contains aristolochic acid', 'Stephania tetrandra does not; Aristolochia does.'],
        ['The kidney damage was a coincidence', 'The cluster and analysis point to the substitute.'],
        ['Aristolochic acid forms during storage', 'It is a plant constituent, not a storage product.'],
      ], 'Identity failures can be fatal; correct botanical names and testing prevent them.', 'Adulteration'),
    ],
  },
];
