import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * World History Units 1–2: the deep past and the first civilisations.
 * Every period is read through nine lenses. Every date used in a numeric
 * answer is listed and recomputed in docs/verification/world_history_check.py.
 */
export const whA: NoteSpec[] = [
  /* ---------------- Unit 1: Deep Past ---------------- */
  {
    id: 'wh-u1-1-1',
    title: 'Human Evolution and Prehistory',
    core: r`Writing is about 5,000 years old, but our species is about 300,000 years old and the human lineage several million. Almost all of the human story is therefore **prehistory**: known from bones, stones, genes and sediments rather than from texts.

**Regional context.** Human evolution happened in Africa. *Australopithecus afarensis*, the species of the famous skeleton “Lucy”, lived about 3.9–2.9 million years ago; it walked upright but had an ape-sized brain. *Homo erectus* appeared about 2 million years ago and was the first hominin to spread beyond Africa, into Asia. The oldest fossils assigned to *Homo sapiens*, from Jebel Irhoud in Morocco, are about 300,000 years old.

**Political systems.** There were no states. Foragers lived in bands of a few dozen people, linked to wider networks by marriage, exchange and shared territory. Decisions were usually made by discussion, and inequality was limited by the need to move and share.

**Economic structures.** Foraging (hunting, gathering, fishing) was the only economy for over 95% of human existence. Food sharing and reciprocity spread the risk of a bad hunt.

**Social organisation.** Long childhoods, cooperative care of children, and the division of tasks shaped families. Burials with goods, from at least 100,000 years ago in some regions, show care for the dead.

**Science and technology.** The oldest known stone tools are about 3.3 million years old, older than the genus *Homo*; later Acheulean hand axes were made to a planned shape. Control of fire, clothing and composite tools (a point hafted to a shaft) widened the environments people could live in.

**Culture and art.** Shell beads, ochre engraving and cave paintings show symbolic thinking. Painted caves in Europe, Indonesia and elsewhere date to tens of thousands of years ago.

**Primary sources.** Prehistory has no written sources, so its “sources” are material: fossils, tools, hearths, pollen, ancient DNA. Each is dated by methods such as radiocarbon (up to about 50,000 years) or argon–argon dating of volcanic layers (millions of years).

**Historical debates.** Did *Homo sapiens* arise in one region of Africa, or across a connected, pan-African population? How much did our ancestors interbreed with Neanderthals and Denisovans? (Ancient DNA shows that most people outside Africa carry a few per cent Neanderthal ancestry.)

**Multiple perspectives.** Many accounts of “progress” assume farming and cities were improvements. From the forager’s perspective, foraging often meant more varied diets and less work than early farming. Indigenous peoples’ own histories of their origins are another kind of knowledge, and archaeologists increasingly work with descendant communities.

**Thinking in deep time.** If all of the last 300,000 years were squeezed into one day, writing would appear about 24 minutes before midnight.`,
    terms: [
      ['Prehistory', 'The human past before written records.'],
      ['Hominin', 'Humans and their extinct relatives after the split from the chimpanzee lineage.'],
      ['Palaeolithic', 'The Old Stone Age, from the first stone tools to the end of the last ice age.'],
      ['Forager', 'A person who lives by hunting, gathering and fishing rather than farming.'],
      ['Radiocarbon dating', 'Dating organic remains from the decay of carbon-14 (half-life about 5,730 years).'],
      ['Ancient DNA', 'Genetic material recovered from old bones, used to trace ancestry and migration.'],
    ],
    math: [
      [r`t=\frac{t_{1/2}}{\ln 2}\ln\frac{N_0}{N}`, 'Radiocarbon age from the fraction of carbon-14 remaining (half-life 5,730 years).'],
      [r`\text{clock time}=\frac{\text{years ago}}{300\,000}\times 24\text{ h}`, 'Placing an event on a one-day clock of Homo sapiens’ existence.'],
    ],
    example: {
      title: 'A charcoal sample',
      q: 'Charcoal from a hearth keeps 25% of its original carbon-14. About how old is it, and what does that say about using radiocarbon for older sites?',
      a: 'Two half-lives have passed (100% → 50% → 25%), so the age is about 2 × 5,730 = 11,460 years. After about nine half-lives (some 50,000 years) too little carbon-14 is left to measure, so older sites need other methods, such as argon–argon dating of volcanic ash.',
    },
    pitfall: ['Human evolution was a ladder from apes to us.', 'It was a branching bush. Several hominin species lived at the same time, and Homo sapiens met and interbred with Neanderthals and Denisovans.'],
    extension: ['Genes as documents', 'Ancient DNA has rewritten prehistory since about 2010: it showed interbreeding with Neanderthals, revealed the Denisovans from a finger bone, and traced migrations that left few artefacts. Like any source, it has biases: DNA survives best in cold, dry places.'],
    checks: [
      { p: r`A bone keeps 12.5% of its original carbon-14. Using a half-life of 5,730 years, how many years old is it?`, hint: 'How many halvings take 100% to 12.5%?', num: 17190, tol: 0, why: 'Three half-lives: 3 × 5,730 = 17,190 years.' },
      { p: r`On a 24-hour clock of the last 300,000 years, how many minutes before midnight does an event of 5,000 years ago fall? (Nearest whole minute.)`, hint: '5,000 / 300,000 of 1,440 minutes.', num: 24, tol: 0, why: r`$5000/300000\times1440=24$ minutes.` },
    ],
    qs: [
      nq('application', r`How many years separate the appearance of *Homo erectus* (about 2 million years ago) from the earliest known *Homo sapiens* fossils (about 300,000 years ago)?`, 1700000, 0, '2,000,000 − 300,000 = 1,700,000 years.', 'Deep time'),
      nq('application', r`A sample keeps 50% of its carbon-14. With a half-life of 5,730 years, how old is it?`, 5730, 0, 'One half-life.', 'Radiocarbon dating'),
      nq('application', r`If foraging lasted for all but the last 12,000 of 300,000 years of *Homo sapiens*, what percentage of our species’ existence was spent only foraging?`, 96, 0, r`$(300000-12000)/300000=0.96$.`, 'Foraging societies'),
      mc('concept', 'Why do historians of the deep past rely on material evidence?', [
        ['Because there are no written records before about 5,000 years ago', 'Correct: prehistory is defined by the absence of writing.'],
        ['Because written records from that time are too hard to translate', 'There are no such records to translate.'],
        ['Because oral traditions are always wrong', 'Oral traditions are evidence, but they do not reach back hundreds of thousands of years.'],
        ['Because material evidence is never biased', 'Material evidence is biased too, for example towards what survives.'],
      ], 'Prehistory is studied through archaeology, fossils and genetics.', 'Sources for prehistory', 1),
      mc('transfer', 'Ancient DNA is recovered far more often from cold caves than from tropical sites. What follows for our picture of the past?', [
        ['Populations in warm regions are under-represented, so conclusions may be skewed', 'Correct: preservation bias shapes which histories can be told.'],
        ['Fewer people lived in the tropics', 'Preservation, not population, explains the difference.'],
        ['Tropical peoples did not migrate', 'Absence of DNA is not evidence of no migration.'],
        ['The bias does not matter because DNA is objective', 'Objective measurements can still come from a biased sample.'],
      ], 'Ask what kind of evidence survives, and where.', 'Preservation bias'),
      mc('interpretation', 'A textbook calls the shift from foraging to farming “progress”. Which response best reflects multiple perspectives?', [
        ['Farming supported more people, but early farmers often had poorer health and harder work than foragers', 'Correct: “progress” depends on whose welfare is measured.'],
        ['Farming was better in every way', 'Skeletal evidence often shows worse nutrition among early farmers.'],
        ['Foraging was better in every way', 'Farming supported far larger populations and new institutions.'],
        ['The question cannot be studied', 'Skeletons, diets and population sizes can be compared.'],
      ], 'Words like “progress” carry a viewpoint.', 'Perspectives on change', 3),
    ],
  },
  {
    id: 'wh-u1-1-2',
    title: 'Early Human Migration',
    core: r`From Africa, *Homo sapiens* spread to every continent except Antarctica. Most people living outside Africa today descend from a dispersal that began about 70,000–50,000 years ago, although earlier groups left too.

**Regional context.** Routes ran along coasts and through the Levant. People reached Australia by about 50,000 years ago (some estimates are older), which required crossing open sea. During the Last Glacial Maximum, which peaked about 26,500 years ago, sea levels were over 100 m lower, joining Siberia and Alaska as Beringia. People were in the Americas by about 15,000 years ago, and some evidence suggests earlier.

**Political systems.** Migrating groups were small bands, not organised expeditions. Spread happened by budding off: a group moves a few kilometres into new land each generation.

**Economic structures.** Migrants adapted foraging to new environments: shellfish on coasts, mammoth on the steppe, salmon in rivers. Trade in shells and stone over hundreds of kilometres shows networks between bands.

**Social organisation.** Survival in cold climates needed sewn clothing, shared food stores and wide alliances, so that a group in trouble could call on others.

**Science and technology.** Boats (for Australia), eyed needles (for fitted clothing), spear-throwers and later bows extended reach. Knowledge of seasons and animal movements was a science passed on orally.

**Culture and art.** Rock art in Australia, Indonesia and Europe, and figurines across Eurasia, show regional styles. Languages diversified as groups separated.

**Primary sources.** Evidence comes from dated sites, stone-tool styles, and genetics: mitochondrial DNA and Y-chromosome lineages, and whole ancient genomes, show which populations are related and roughly when they split.

**Historical debates.** When did people first reach the Americas, and by what route (an ice-free inland corridor, or along the Pacific coast)? Were there several dispersals out of Africa? Dates are revised as new sites are dated.

**Multiple perspectives.** Aboriginal Australians and Native Americans have histories that place their peoples in their lands from the beginning. Scientific and Indigenous accounts answer different questions, and collaboration has changed how human remains are studied and returned.

**How fast is slow?** Migration did not need to be fast to be far. A band moving 1 km a year covers 10,000 km in 10,000 years.`,
    terms: [
      ['Dispersal', 'The spread of a population into new areas, usually gradually over generations.'],
      ['Beringia', 'The land bridge between Siberia and Alaska exposed when sea levels were low.'],
      ['Last Glacial Maximum', 'The coldest part of the last ice age, peaking about 26,500 years ago.'],
      ['Mitochondrial DNA', 'DNA inherited through the mother, used to trace maternal lineages.'],
      ['Founder effect', 'Loss of genetic variety when a small group starts a new population.'],
      ['Wave of advance', 'Spread of a population as a front moving at a roughly steady speed.'],
    ],
    math: [[r`\text{time}=\frac{\text{distance}}{\text{speed}}`, 'A steady spread of a few kilometres per generation covers a continent in millennia.']],
    example: {
      title: 'Crossing a continent',
      q: 'People moved from Beringia to southern South America, about 15,000 km, in roughly 1,500 years. What average rate of spread is that, and is it plausible without long-distance journeys?',
      a: '15,000 km / 1,500 years = 10 km a year, about 250 km per 25-year generation. That needs each generation to settle new land a few days’ walk beyond the last: plausible for foragers following coasts and game, with no single long journey.',
    },
    pitfall: ['Early migrants knew they were heading for a new continent.', 'Nobody set out for “America” or “Australia”. Bands moved into the next valley or along the next stretch of coast; continents were filled over many generations.'],
    extension: ['Genes and languages', 'Genetic and linguistic family trees often match, because populations that separate develop both genetic and linguistic differences. Where they do not match, language shift (people adopting a new language) or mixing has happened.'],
    checks: [
      { p: r`A population spreads at 2 km a year. How many years does it take to cover 4,000 km?`, hint: 'Distance divided by speed.', num: 2000, tol: 0, why: '4,000 / 2 = 2,000 years.' },
      { p: r`People reached Australia by 50,000 years ago and the Americas by 15,000 years ago. How many years apart are these arrivals?`, hint: 'Subtract.', num: 35000, tol: 0, why: '50,000 − 15,000 = 35,000 years.' },
    ],
    qs: [
      nq('application', r`If sea level at the Last Glacial Maximum was 120 m lower than today and it rose to its present level over 12,000 years, what was the average rate of rise in mm per year?`, 10, 0, '120,000 mm / 12,000 years = 10 mm a year.', 'Changing coastlines', 'mm/yr'),
      nq('application', r`A generation is 25 years. How many generations separate us from people living 50,000 years ago?`, 2000, 0, '50,000 / 25 = 2,000 generations.', 'Generations'),
      nq('application', r`Settlers spread 15,000 km in 1,500 years. What was the average rate, in km per year?`, 10, 0, '15,000 / 1,500 = 10 km a year.', 'Rate of spread', 'km/yr'),
      mc('concept', 'Why could people walk from Asia to North America during the last ice age?', [
        ['Sea levels were lower, exposing land between Siberia and Alaska', 'Correct: water locked in ice sheets lowered the sea and exposed Beringia.'],
        ['The continents were joined together then', 'Continental drift is far too slow; the continents were in nearly their present positions.'],
        ['The Bering Strait was frozen solid all year', 'The route was dry land, not sea ice.'],
        ['People sailed large ships across', 'The route was largely overland, though coastal boats may also have been used.'],
      ], 'Ice ages lower sea levels.', 'Beringia', 1),
      mc('transfer', 'A new site in South America is firmly dated to 18,000 years ago. What does that do to the 15,000-year arrival estimate?', [
        ['It pushes the earliest arrival back and challenges routes that opened later', 'Correct: one well-dated earlier site sets a new minimum.'],
        ['Nothing, because one site cannot count', 'A single secure date is enough to set a minimum age.'],
        ['It proves people arrived exactly 18,000 years ago', 'It sets a minimum, not an exact date.'],
        ['It shows the dating method is wrong', 'Without evidence of error, the site revises the estimate.'],
      ], 'The oldest secure site sets the minimum date.', 'Dating arrivals'),
      mc('interpretation', 'Why might Indigenous communities object to genetic studies of ancestral remains?', [
        ['The remains are ancestors, and studies were often done without the community’s consent', 'Correct: consent and control over ancestors are central concerns.'],
        ['Because genetics is always wrong', 'The objection is ethical, not about accuracy.'],
        ['Because DNA cannot survive', 'DNA does survive in many remains.'],
        ['Because they have no interest in the past', 'Communities have their own deep interest in their histories.'],
      ], 'Research on human remains raises questions of consent and ownership.', 'Ethics of the past', 3),
    ],
  },
  {
    id: 'wh-u1-1-3',
    title: 'Neolithic Transformations',
    core: r`The **Neolithic** (“New Stone Age”) is the shift from foraging to farming and herding. It happened independently in several regions, beginning about 11,000 years ago (about 9000 BCE) in the Fertile Crescent of southwest Asia.

**Regional context.** At least several centres domesticated plants on their own: the Fertile Crescent (wheat, barley, lentils; sheep, goats), the Yangtze and Yellow river valleys of China (rice by about 7000 BCE or earlier; millet), Mesoamerica (maize, about 9,000 years ago from wild teosinte, with beans and squash), the Andes (potatoes, quinoa, llamas), New Guinea (taro, bananas), and parts of Africa (sorghum, yams) and eastern North America.

**Political systems.** Villages grew larger, and some people gained authority to organise storage, ritual or defence. Göbekli Tepe in Anatolia, with carved stone pillars built about 9500 BCE, shows that large communal monuments could come before full farming.

**Economic structures.** Domestication meant selecting plants and animals for useful traits (seeds that stay on the stalk, docile animals). Stored grain created surplus, and with it property, debt and inequality.

**Social organisation.** Sedentism (living in one place) allowed more children per woman, so populations grew. Households became the units of production and inheritance.

**Science and technology.** Grinding stones, pottery for storage and cooking, polished stone axes, and later irrigation and the plough. Farmers accumulated detailed knowledge of plants, seasons and animal breeding.

**Culture and art.** Çatalhöyük in Anatolia (founded about 7500 BCE; published date ranges differ) had houses entered through the roof, wall paintings and plastered skulls. Monuments and figurines suggest new rituals tied to land and ancestors.

**Primary sources.** Seeds and bones show domestication: domesticated wheat has a tough rachis (the grain does not shatter), and herded animals are often smaller and killed young. Starch on tools and isotopes in bones reveal diets.

**Historical debates.** Why farm at all? Explanations include climate change at the end of the ice age, population pressure, feasting and social competition, and long co-evolution of people and plants. The word “revolution” (V. Gordon Childe’s “Neolithic Revolution”) is debated, because the change took thousands of years.

**Multiple perspectives.** Farming spread partly by farmers moving in and partly by foragers adopting it. Many societies combined foraging, herding and cultivation for millennia, which is not “half-way” but a successful strategy of its own.`,
    terms: [
      ['Neolithic', 'The period when farming and herding began, with polished stone tools and pottery.'],
      ['Domestication', 'Change in plants or animals under human selection so they depend on people.'],
      ['Fertile Crescent', 'The arc from the Levant through southeast Anatolia to Mesopotamia where farming began in southwest Asia.'],
      ['Sedentism', 'Living in one place all year.'],
      ['Surplus', 'Food or goods beyond immediate needs, which can be stored, traded or taxed.'],
      ['Independent invention', 'The same development arising separately in different places.'],
    ],
    math: [[r`N_t=N_0(1+r)^t`, 'A small yearly growth rate r compounds over centuries.']],
    example: {
      title: 'Small growth, big villages',
      q: 'A farming village of 100 people grows 0.5% a year. About how many people would it have after 300 years, if nothing checked it?',
      a: r`$100\times1.005^{300}\approx 446$. Growth too slow to notice in one lifetime multiplies population more than fourfold in 300 years, which helps explain why farmers spread into foragers’ lands.`,
    },
    pitfall: ['Farming was invented once and spread from the Middle East.', 'Plant domestication happened independently in several regions, including China, Mesoamerica, the Andes, New Guinea and Africa.'],
    extension: ['Göbekli Tepe', 'Its pillars were raised by people who were still mainly hunters and gatherers. Some archaeologists argue that the need to feed builders and feasting crowds encouraged cultivation, reversing the old idea that monuments came only after farming.'],
    checks: [
      { p: r`Farming began in the Fertile Crescent about 9000 BCE. How many years before 2000 CE is that?`, hint: 'BCE to CE: add, then subtract 1 (there is no year 0).', num: 10999, tol: 0, why: '9,000 + 2,000 − 1 = 10,999 years.' },
      { p: r`A village of 200 people grows 1% a year for 70 years. About how many people does it have? (Nearest whole number.)`, hint: r`$200\times1.01^{70}$.`, num: 401, tol: 1, why: r`$200\times1.01^{70}\approx401$: it roughly doubles.` },
    ],
    qs: [
      nq('application', r`Maize was domesticated in Mexico about 7000 BCE. How many years before 2000 CE is that?`, 8999, 0, '7,000 + 2,000 − 1 = 8,999 years (there is no year 0).', 'BCE and CE'),
      nq('application', r`A population doubling every 140 years grows by how many times in 700 years?`, 32, 0, r`700/140 = 5 doublings: $2^5=32$.`, 'Doubling'),
      nq('application', r`Göbekli Tepe was begun about 9500 BCE and the first cities of the Uruk period appeared about 4000 BCE. How many years apart?`, 5500, 0, '9,500 − 4,000 = 5,500 years.', 'Chronology'),
      mc('concept', 'What marks a plant as domesticated rather than wild?', [
        ['Inherited traits selected by people, such as seeds that do not scatter', 'Correct: the tough rachis of domesticated wheat is a classic marker.'],
        ['Being grown near a village', 'Wild plants can grow near villages.'],
        ['Being eaten by people', 'People ate many wild plants.'],
        ['Being larger than any wild plant', 'Size can change, but the key is genetic change under selection.'],
      ], 'Domestication is genetic change under human selection.', 'Domestication', 1),
      mc('transfer', 'Seeds at a site show shattering (wild-type) wheat in lower layers and non-shattering wheat in upper layers. What does this suggest?', [
        ['Domestication happened gradually at or near the site', 'Correct: the change through the layers records selection over time.'],
        ['The site was abandoned', 'Abandonment would not change the seed type.'],
        ['Wild wheat was introduced later', 'The order is wild first, domesticated later.'],
        ['The seeds are contaminated', 'Without evidence of disturbance, the sequence is meaningful.'],
      ], 'Stratigraphy shows change through time.', 'Reading layers'),
      mc('interpretation', 'Why do some historians avoid the phrase “Neolithic Revolution”?', [
        ['Because the change took thousands of years and happened differently in different places', 'Correct: “revolution” suggests a sudden, single event.'],
        ['Because farming never really began', 'Farming clearly began.'],
        ['Because Childe invented the evidence', 'Childe coined the phrase; the evidence is archaeological.'],
        ['Because it was a political revolution', 'It was an economic and social change, not a political one.'],
      ], 'Labels carry assumptions about speed and uniformity.', 'Periodisation', 3),
    ],
  },
  {
    id: 'wh-u1-1-4',
    title: 'Early Agricultural Societies',
    core: r`Farming societies grew from villages into chiefdoms over thousands of years. They faced new problems, from disease to inequality, and solved them with new institutions.

**Regional context.** Farming spread from its centres: from the Fertile Crescent into Europe and South Asia, from China into Southeast Asia, and across sub-Saharan Africa with Bantu-speaking farmers from about 3,000 years ago. Pastoralism (mobile herding) developed in steppes and deserts alongside settled farming.

**Political systems.** Chiefdoms appeared: societies with hereditary leaders, ranked lineages and central places. Chiefs redistributed food, organised labour for monuments and led in war.

**Economic structures.** Land and herds became wealth that could be inherited. Specialists (potters, weavers, metalworkers) were fed by others’ surplus. Exchange networks carried obsidian, copper, shells and salt.

**Social organisation.** Inequality appears in graves (some with rich goods, most without) and in house sizes. Some scholars argue that patrilineal inheritance of land and herds reduced women’s status in many regions.

**Science and technology.** Irrigation, the ox-drawn plough (in Eurasia), the wheel, copper smelting and textile looms. Calendars tracked planting and flooding.

**Culture and art.** Megalithic monuments, painted pottery, and burial mounds. Many societies honoured ancestors whose graves marked claims to land.

**Primary sources.** Settlement patterns, grave goods, skeletons (showing diet, disease and violence) and plant and animal remains. Skeletons of early farmers often show shorter stature and more tooth decay and infection than late foragers, from starchy diets and crowding.

**Historical debates.** Did inequality follow automatically from farming, or did some farming societies stay egalitarian for centuries? Recent work stresses variety: some large settlements show little sign of rulers.

**Multiple perspectives.** Pastoral nomads are often described by settled writers as “barbarians”, yet they developed horse riding, dairying and long-distance links that shaped Eurasian history. Women’s work (processing grain, pottery, weaving) was central to the farming economy even where it is invisible in monuments.

**The farming trade-off.** Farming supports many more people per square kilometre than foraging, so even unhealthy farmers could outnumber and displace healthy foragers.`,
    terms: [
      ['Chiefdom', 'A ranked society with a hereditary leader, larger than a village but without a full state bureaucracy.'],
      ['Pastoralism', 'An economy based on herding animals, often with seasonal movement.'],
      ['Redistribution', 'Collection of goods by a central authority and their re-allocation.'],
      ['Megalith', 'A monument built of large stones.'],
      ['Grave goods', 'Objects buried with the dead, used as evidence of status.'],
      ['Population density', 'People per unit area, far higher for farmers than foragers.'],
    ],
    math: [[r`\text{density}=\frac{\text{people}}{\text{area}}`, 'Compare how many people a way of life supports per square kilometre.']],
    example: {
      title: 'Grave goods as evidence',
      q: 'In a cemetery of 200 graves, 10 contain copper and imported shells and the rest only pots. What can you infer, and what can you not?',
      a: 'Five per cent of burials received rare goods, which suggests ranked status. But graves show how people were buried, not necessarily how they lived; the goods may reflect the mourners’ status or a ritual role. Comparing skeletons (diet, injuries) and house sizes would test the inference.',
    },
    pitfall: ['Nomadic herders were less advanced than farmers.', 'Pastoralism was a specialised adaptation to grasslands and deserts, with its own technologies such as riding and dairying, and close ties to settled neighbours.'],
    extension: ['Bantu expansion', 'Languages of the Bantu family are spoken by hundreds of millions of people from Cameroon to South Africa. Linguistics, archaeology and genetics together show farmers and iron-workers spreading over about two millennia, mixing with local foragers.'],
    checks: [
      { p: r`Foragers support 0.1 people per km² and early farmers 10 people per km². How many times more people does farming support on the same land?`, hint: 'Divide.', num: 100, tol: 0, why: '10 / 0.1 = 100 times.' },
      { p: r`In a cemetery of 240 graves, 18 have imported goods. What percentage is that?`, hint: '18 / 240 × 100.', num: 7.5, tol: 0, why: '18 / 240 = 0.075 = 7.5%.' },
    ],
    qs: [
      nq('application', r`A valley of 50 km² holds foragers at 0.2 people per km². How many people is that?`, 10, 0, '50 × 0.2 = 10 people.', 'Population density'),
      nq('application', r`The same valley farmed at 20 people per km² holds how many people?`, 1000, 0, '50 × 20 = 1,000 people.', 'Population density'),
      nq('application', r`Bantu-speaking farmers spread about 4,000 km in about 2,000 years. What was the average rate in km per year?`, 2, 0, '4,000 / 2,000 = 2 km a year.', 'Spread of farming', 'km/yr'),
      mc('concept', 'Why does stored surplus encourage inequality?', [
        ['It can be accumulated, inherited and controlled by some people more than others', 'Correct: storable wealth can be concentrated.'],
        ['It makes everyone equally rich', 'Surplus can be distributed unequally.'],
        ['It ends the need for work', 'Surplus requires work to produce and store.'],
        ['It is always shared equally by custom', 'Some societies shared, but surplus makes accumulation possible.'],
      ], 'Storable, inheritable wealth makes lasting inequality possible.', 'Surplus and inequality', 1),
      mc('transfer', 'Skeletons from an early farming village show more tooth decay than those of earlier foragers nearby. What is the most likely reason?', [
        ['A diet richer in starchy grains', 'Correct: carbohydrates from cereals feed the bacteria that cause decay.'],
        ['Foragers brushed their teeth', 'There is no evidence for this.'],
        ['Farmers lived longer, so teeth wore out', 'Age matters, but diet is the main cause of the pattern.'],
        ['The skeletons were mislabelled', 'The pattern recurs across many sites.'],
      ], 'Diet shows in teeth.', 'Bioarchaeology'),
      mc('interpretation', 'A chronicle written by city-dwellers calls neighbouring herders “barbarians who know nothing”. How should a historian use it?', [
        ['As evidence of the writers’ attitudes, checked against archaeology of the herders themselves', 'Correct: the source reveals its authors’ viewpoint more than its subject.'],
        ['As an accurate description of the herders', 'Hostile outsiders’ accounts are not neutral.'],
        ['As worthless, and discard it', 'Biased sources still reveal perspectives and events.'],
        ['As proof that the herders had no culture', 'The bias of the source is the issue.'],
      ], 'Ask who wrote a source and why.', 'Reading sources', 3),
    ],
  },
  /* ---------------- Unit 2: First Civilisations ---------------- */
  {
    id: 'wh-u2-2-1',
    title: 'Mesopotamia',
    core: r`Mesopotamia (“between the rivers”), the land of the Tigris and Euphrates in modern Iraq, saw the first cities, the first writing and the first empires.

**Dates.** This course writes years before the Common Era as BCE and after it as CE (the same years as BC and AD). There is no year 0: 1 BCE is followed by 1 CE. So the number of years from a year *a* BCE to a year *b* CE is $a+b-1$, and between two BCE years it is the larger minus the smaller. Dates before about 1500 BCE are approximate, and Mesopotamian dates differ by decades between chronologies; this course uses the conventional (“middle”) one.

**Regional context.** In the Uruk period (about 4000–3100 BCE) southern Mesopotamia (Sumer) grew cities of tens of thousands of people. Irrigation from unpredictable rivers was essential and demanding.

**Political systems.** Sumer was a land of rival city-states (Uruk, Ur, Lagash), each with a patron god, a temple and later a king. Sargon of Akkad (about 2334 BCE) united them in the first known empire. Hammurabi of Babylon, who reigned about 1792–1750 BCE, issued a famous law code.

**Economic structures.** Temples and palaces ran large estates, stores and workshops and paid workers in barley rations. Trade brought timber, metals and stone, which the river plain lacked, from Anatolia, Iran and even the Indus valley.

**Social organisation.** Society was ranked: rulers and priests, free citizens, dependants and enslaved people. Hammurabi’s laws set different penalties by status (“an eye for an eye” applied between equals; a lesser fine for injuring a commoner).

**Science and technology.** Cuneiform writing (about 3200 BCE) began as accounting. Base-60 numbers (which survive in our 60 minutes and 360 degrees), the wheel, bronze, the potter’s wheel and astronomical records all developed here.

**Culture and art.** Ziggurats, cylinder seals, and literature such as the *Epic of Gilgamesh*, which asks about friendship and death and contains a flood story.

**Primary sources.** Hundreds of thousands of clay tablets survive, because fire bakes clay. Most are receipts, contracts and letters, so we know daily economic life unusually well.

**Historical debates.** Why did states arise here: irrigation management, trade, warfare, or religious authority? Was Hammurabi’s “code” enforced law or royal propaganda (judges’ records rarely cite it)?

**Multiple perspectives.** The tablets were written by scribes for elites. The voices of farmers, women and enslaved people appear mainly in lists and contracts, read against the grain.`,
    terms: [
      ['City-state', 'A city and its surrounding land ruled as an independent state.'],
      ['Cuneiform', 'Wedge-shaped writing pressed into clay, first used in Sumer about 3200 BCE.'],
      ['Ziggurat', 'A stepped temple platform of mud brick.'],
      ['Scribe', 'A trained writer and record-keeper.'],
      ['Empire', 'A state ruling over many peoples and territories, usually by conquest.'],
      ['Sexagesimal', 'Counting in base 60.'],
    ],
    math: [
      [r`\text{years from } a \text{ BCE to } b \text{ CE}=a+b-1`, 'There is no year 0.'],
      [r`\text{years between } a \text{ BCE and } c \text{ BCE}=a-c\ (a>c)`, 'Both before the Common Era.'],
    ],
    example: {
      title: 'Reading a law',
      q: 'One of Hammurabi’s laws makes a builder liable with his life if a house he built collapses and kills the owner. What does this tell us, and what does it not?',
      a: 'It shows that the king presented himself as protecting buyers, that building was a recognised trade, and that penalties could be severe. It does not show how often the law was applied: the code was displayed on a stone monument as a statement of royal justice, and court records rarely refer to it.',
    },
    pitfall: ['Writing was invented to record literature and religion.', 'The earliest cuneiform tablets are accounts: grain, livestock and labour. Literature came centuries later.'],
    extension: ['Base 60', 'Sixty has many divisors (2, 3, 4, 5, 6, 10, 12, 15, 20, 30), which made fractions easy. Babylonian astronomers used it, Greek astronomers inherited it, and we still divide hours and circles this way.'],
    checks: [
      { p: r`Sargon founded his empire about 2334 BCE and Hammurabi came to the throne about 1792 BCE. How many years apart?`, hint: 'Both are BCE.', num: 542, tol: 0, why: '2,334 − 1,792 = 542 years.' },
      { p: r`How many years from 1792 BCE to 2000 CE?`, hint: r`$a+b-1$.`, num: 3791, tol: 0, why: '1,792 + 2,000 − 1 = 3,791 years.' },
    ],
    qs: [
      nq('application', r`Cuneiform appeared about 3200 BCE. How many years before 1 CE is that, counting 1 BCE as one year before 1 CE?`, 3200, 0, 'From 3200 BCE to 1 CE: 3,200 + 1 − 1 = 3,200 years.', 'BCE and CE'),
      nq('application', r`In base 60, how many minutes are in 2.5 hours?`, 150, 0, '2.5 × 60 = 150.', 'Sexagesimal'),
      nq('application', r`A worker receives 2 sila of barley a day. How many sila in a 30-day month?`, 60, 0, '2 × 30 = 60 sila.', 'Ration economy'),
      mc('concept', 'Why did Mesopotamian cities trade over long distances?', [
        ['The river plain lacked timber, metal and stone', 'Correct: the alluvial plain had mud and grain but few other resources.'],
        ['They had too much timber', 'They lacked timber.'],
        ['Trade was required by religion', 'Need for resources drove trade.'],
        ['There was no farming', 'Irrigated farming produced the surplus that paid for trade.'],
      ], 'Geography shapes economies.', 'Trade and resources', 1),
      mc('transfer', 'Most surviving tablets are receipts and contracts. What does this mean for a historian studying religion?', [
        ['Religious beliefs must be inferred partly from temple accounts, offerings and a smaller body of hymns and myths', 'Correct: the record is skewed towards administration.'],
        ['There was no religion', 'Temples dominated cities.'],
        ['Receipts are useless for religion', 'Offering lists reveal ritual practice.'],
        ['Religion was entirely private', 'Temples were public institutions.'],
      ], 'The type of surviving source shapes what can be known.', 'Source survival'),
      mc('interpretation', 'Hammurabi’s laws punish injuries differently depending on the victim’s status. What does this show?', [
        ['Justice was hierarchical: law protected and punished people unequally by rank', 'Correct: status shaped legal outcomes.'],
        ['Everyone was equal before the law', 'Penalties varied by status.'],
        ['There were no enslaved people', 'Enslaved people appear in the laws.'],
        ['Laws were never written down', 'They were carved on stone.'],
      ], 'Laws reveal a society’s hierarchy.', 'Law and status', 3),
    ],
  },
  {
    id: 'wh-u2-2-2',
    title: 'Ancient Egypt',
    core: r`Egypt was a long, narrow oasis along the Nile, unified as one kingdom about 3100 BCE and lasting, with interruptions, for about 3,000 years.

**Regional context.** The Nile flooded every summer, leaving fertile silt. Deserts on either side protected the valley. Upper (southern) and Lower (northern, the Delta) Egypt were united under the first dynasty about 3100 BCE.

**Political systems.** The pharaoh was a god-king who maintained *maat* (cosmic order). Historians group dynasties into the Old Kingdom (pyramid age), Middle Kingdom and New Kingdom (about 1550–1070 BCE, the age of empire in Nubia and the Levant), separated by “intermediate periods” of division.

**Economic structures.** The state taxed harvests, measured by the height of the flood. Grain stores fed workers on royal projects. The Great Pyramid of Khufu (about 2560 BCE) was built by paid and rotated labour crews, not by enslaved masses.

**Social organisation.** Pharaoh, nobles and priests; scribes; craftspeople; farmers. Women could own property, make contracts and bring cases to court, more than in many ancient societies.

**Science and technology.** Hieroglyphic writing, papyrus, a 365-day civil calendar, surveying, medicine (surgical papyri) and monumental stone architecture.

**Culture and art.** Belief in an afterlife shaped tombs, mummification and the *Book of the Dead*. Art followed strict conventions for over two millennia.

**Primary sources.** Inscriptions, tomb paintings, papyri and administrative records. The Rosetta Stone (196 BCE), with the same decree in hieroglyphic, demotic and Greek, allowed Jean-François Champollion to decipher hieroglyphs in 1822.

**Historical debates.** How “African” was Egypt? Egypt was part of Africa and deeply connected to Nubia, while also tied to Southwest Asia; modern racial categories do not map onto ancient Egyptians. How much did climate (low floods) cause the collapses at the end of the Old Kingdom?

**Multiple perspectives.** The workers’ village at Deir el-Medina, home of tomb builders, left letters, laundry lists and the record of a strike over late rations (in the reign of Ramesses III), a view from below of a state usually seen through its kings.`,
    terms: [
      ['Pharaoh', 'The king of Egypt, regarded as divine.'],
      ['Maat', 'The Egyptian idea of order, truth and justice that the king upheld.'],
      ['Dynasty', 'A line of rulers from one family; Egyptian history is divided into about 30 dynasties.'],
      ['Hieroglyphs', 'Egyptian writing using pictorial signs for sounds and ideas.'],
      ['Papyrus', 'A writing material made from the papyrus reed.'],
      ['Nilometer', 'A structure for measuring the height of the Nile flood, used to set taxes.'],
    ],
    math: [[r`\text{age}=\text{now}-\text{date}`, 'With BCE dates: years before 2000 CE = a + 2000 − 1.']],
    example: {
      title: 'A strike in the Valley of the Kings',
      q: 'A papyrus records that tomb workers stopped work and protested because their grain rations were weeks late. What does this source show?',
      a: 'That royal projects depended on paid, provisioned workers who could organise and protest; that the state’s grain system could fail under strain; and that ordinary people’s grievances could be written down. One source cannot show how common strikes were.',
    },
    pitfall: ['The pyramids were built by slaves.', 'Excavated workers’ villages, cemeteries and ration records show organised, paid and rotated crews of Egyptian labourers, fed by the state.'],
    extension: ['Champollion and the Rosetta Stone', 'Champollion used the Greek text, royal names in cartouches and his knowledge of Coptic (the last stage of Egyptian) to show that hieroglyphs combined sound signs and meaning signs. Decipherment opened 3,000 years of Egyptian texts.'],
    checks: [
      { p: r`The Great Pyramid was completed about 2560 BCE and the Battle of Kadesh fought in 1274 BCE. How many years apart?`, hint: 'Both BCE.', num: 1286, tol: 0, why: '2,560 − 1,274 = 1,286 years.' },
      { p: r`Egypt was unified about 3100 BCE and the New Kingdom began about 1550 BCE. How many years apart?`, hint: 'Both BCE.', num: 1550, tol: 0, why: '3,100 − 1,550 = 1,550 years.' },
    ],
    qs: [
      nq('application', r`Egypt was unified about 3100 BCE and the Great Pyramid completed about 2560 BCE. How many years apart?`, 540, 0, '3,100 − 2,560 = 540 years.', 'Chronology'),
      nq('application', r`Egypt was unified about 3100 BCE and the Battle of Kadesh was in 1274 BCE. How many years apart?`, 1826, 0, '3,100 − 1,274 = 1,826 years.', 'Chronology'),
      nq('application', r`The civil calendar had 12 months of 30 days plus extra days. How many extra days make 365?`, 5, 0, '365 − 360 = 5 days.', 'Calendars'),
      mc('concept', 'Why was the Nile flood central to Egyptian government?', [
        ['It set the size of the harvest, and so the taxes and the grain the state could store', 'Correct: nilometers measured the flood to estimate taxes.'],
        ['It was used for transport only', 'Transport mattered, but the flood set the harvest.'],
        ['It caused constant destruction that the state could not manage', 'Floods were usually beneficial and predictable.'],
        ['It had no effect on the economy', 'Farming depended on it.'],
      ], 'Environment and state power were linked.', 'River civilisations', 1),
      mc('transfer', 'A series of very low floods is recorded at the end of a long dynasty. What is a reasonable hypothesis?', [
        ['Poor harvests weakened the state’s ability to feed workers and reward officials, contributing to division', 'Correct: climate stress can undermine a redistributive state.'],
        ['Low floods made Egypt richer', 'Low floods meant smaller harvests.'],
        ['Climate never affects politics', 'Climate can be one cause among several.'],
        ['The dynasty ended because of the Rosetta Stone', 'That is from a much later period.'],
      ], 'Environmental shocks can strain institutions.', 'Climate and collapse'),
      mc('interpretation', 'Royal inscriptions describe every battle as a victory for Pharaoh. How should a historian treat them?', [
        ['As propaganda to be compared with other evidence, such as the other side’s records', 'Correct: Kadesh, for example, ended without a clear Egyptian victory despite Ramesses II’s claims.'],
        ['As neutral reports', 'Royal monuments served the king’s image.'],
        ['As fiction with no value', 'They reveal ideology and some events.'],
        ['As proof that Egypt never lost', 'Egypt did suffer defeats and invasions.'],
      ], 'Monuments tell rulers’ stories.', 'Propaganda', 3),
    ],
  },
  {
    id: 'wh-u2-2-3',
    title: 'Indus Valley',
    core: r`The Indus (or Harappan) civilisation flourished in what is now Pakistan and northwest India. Its mature phase, about 2600–1900 BCE, covered a larger area than Egypt or Mesopotamia.

**Regional context.** Cities such as Harappa and Mohenjo-daro lay along the Indus and its tributaries, with others on the coast of Gujarat. Rivers, monsoon rains and fertile plains supported wheat, barley, cotton and cattle.

**Political systems.** Remarkably, no palaces, royal tombs or images of kings have been found. The uniform weights, brick sizes and planning suggest coordination, but whether by kings, priests, merchants or councils is unknown.

**Economic structures.** Standardised weights (in a binary-then-decimal series), seals and beads show a trading economy. Indus seals and carnelian beads found in Mesopotamia show sea trade with the Gulf.

**Social organisation.** Houses varied in size but rarely in extreme ways. Craft quarters produced beads, shell objects and pottery.

**Science and technology.** Grid-planned streets, baked brick, covered drains, wells in many houses, and the “Great Bath” at Mohenjo-daro show advanced engineering and concern for water and sanitation.

**Culture and art.** Seals carved with animals (often a “unicorn”) and short inscriptions; small figurines such as the bronze “dancing girl”.

**Primary sources.** Only archaeology: the Indus script survives in thousands of very short inscriptions and has not been deciphered, so we cannot read Harappans’ own words.

**Historical debates.** Why did the cities decline after about 1900 BCE? Proposed causes include shifting rivers, a weaker monsoon, and the decline of trade; the old idea of a violent “Aryan invasion” destroying the cities is not supported by the evidence. People did not vanish: settlement moved east and became more rural.

**Multiple perspectives.** Because no rulers’ monuments exist, the Indus is a test of our assumptions: a large civilisation may not need the kings and temples that we expect from Egypt and Mesopotamia.`,
    terms: [
      ['Harappan', 'Of the Indus civilisation, named after the site of Harappa.'],
      ['Undeciphered script', 'A writing system that scholars cannot yet read.'],
      ['Standard weights', 'Weights of fixed, related sizes used across a region for trade.'],
      ['Urban planning', 'Laying out a city according to a plan, such as a grid.'],
      ['Seal', 'A carved stamp used to mark ownership or authority on goods.'],
      ['De-urbanisation', 'A shift of population from cities to smaller settlements.'],
    ],
    math: [[r`w_k=w_0\cdot 2^k`, 'The smaller Indus weights double from one size to the next.']],
    example: {
      title: 'Weights as evidence',
      q: 'Weights from sites hundreds of kilometres apart follow the same ratios. What can be inferred?',
      a: 'A shared system of measurement, which implies trade networks and some authority or convention that kept standards consistent over a large area. It does not tell us who enforced it.',
    },
    pitfall: ['Aryan invaders destroyed the Indus cities.', 'There is no archaeological evidence of mass destruction. Decline was gradual and linked to environmental and economic change; later Indo-Aryan speakers arrived in a landscape already transformed.'],
    extension: ['Trying to decipher', 'The inscriptions are short (about five signs on average), there is no bilingual text like the Rosetta Stone, and the language is unknown, so decipherment claims remain unproven.'],
    checks: [
      { p: r`The mature Harappan cities arose about 2600 BCE, and by about 1700 BCE most were abandoned. How many years is that?`, hint: 'Both BCE.', num: 900, tol: 0, why: '2,600 − 1,700 = 900 years.' },
      { p: r`If the smallest weight is 0.871 g and each step doubles, how heavy is the fourth weight (three doublings)? (Three decimals.)`, hint: r`$0.871\times2^3$.`, num: 6.968, tol: 0.001, why: r`$0.871\times8=6.968$ g.` },
    ],
    qs: [
      nq('application', r`How many years before 2000 CE did the mature Harappan phase begin (2600 BCE)?`, 4599, 0, '2,600 + 2,000 − 1 = 4,599.', 'BCE and CE'),
      nq('application', r`A brick measures 7 × 14 × 28 cm. What is the ratio of its length to its thickness?`, 4, 0, '28 / 7 = 4 (the ratio 1 : 2 : 4).', 'Standard bricks'),
      nq('application', r`If Indus inscriptions average 5 signs and 4,000 inscriptions are known, about how many signs are there in all?`, 20000, 0, '4,000 × 5 = 20,000.', 'The Indus script'),
      mc('concept', 'Why is the Indus civilisation harder to interpret than Egypt?', [
        ['Its script cannot be read, so there are no texts in its own words', 'Correct: we depend entirely on material evidence.'],
        ['It left no archaeology', 'It left extensive archaeology.'],
        ['It was very small', 'It was the largest of the early civilisations by area.'],
        ['It had no cities', 'It had large planned cities.'],
      ], 'Undeciphered writing limits what we can know.', 'Sources', 1),
      mc('transfer', 'Indus seals are found in Mesopotamian sites. What does this show?', [
        ['Long-distance trade linked the two regions', 'Correct: objects travelled with merchants.'],
        ['The Indus conquered Mesopotamia', 'Trade goods do not imply conquest.'],
        ['Mesopotamians invented the Indus script', 'There is no evidence for this.'],
        ['The regions had no contact', 'The seals show contact.'],
      ], 'Objects move along trade routes.', 'Interregional trade'),
      mc('interpretation', 'No palaces or royal tombs have been found in Indus cities. Which conclusion is most careful?', [
        ['Power may have been organised differently from Egypt or Mesopotamia, but its form is uncertain', 'Correct: absence of palaces challenges assumptions without proving a specific system.'],
        ['There was no government at all', 'Planning and standards imply coordination.'],
        ['The palaces were all destroyed', 'There is no evidence of this.'],
        ['It proves the Indus was a democracy', 'The evidence cannot show that.'],
      ], 'Absence of evidence is weighed carefully.', 'Interpreting absence', 3),
    ],
  },
  {
    id: 'wh-u2-2-4',
    title: 'Early Chinese Civilizations',
    core: r`In the Yellow River valley, Neolithic villages gave rise to Bronze Age states. The Shang (about 1600–1046 BCE) left the earliest Chinese writing; the Zhou (1046–256 BCE) developed ideas of rule that lasted for millennia; the Qin unified China in 221 BCE.

**Regional context.** The Yellow River’s loess soils were fertile but its floods were deadly. To the south, the Yangtze region had its own rice-farming cultures, and sites such as Sanxingdui show that bronze civilisation in China had several centres.

**Political systems.** Shang kings ruled through kin and ritual, consulting ancestors by divination. The Zhou justified overthrowing the Shang by the **Mandate of Heaven**: Heaven grants rule to the virtuous and withdraws it from tyrants. Zhou kings gave land to relatives as vassals; as these grew independent, the Warring States period (475–221 BCE) followed, ended by Qin conquest.

**Economic structures.** Millet and later wheat and rice; silk; bronze workshops under royal control. Iron tools spread in the Warring States period, raising yields.

**Social organisation.** Lineages and ancestor worship structured society. Shang royal tombs contain human sacrifices; the Zhou elite valued ritual propriety.

**Science and technology.** Bronze casting in piece-moulds of great size and precision, a lunisolar calendar, and later iron casting, crossbows and large-scale water works.

**Culture and art.** Ritual bronze vessels with *taotie* masks; the *Book of Songs*; and in the late Zhou the philosophers of the “Hundred Schools” (Confucius, Laozi, Mozi; topic 3.5).

**Primary sources.** **Oracle bones**: ox shoulder blades and turtle shells inscribed with questions to ancestors (about harvests, war, childbirth), heated until they cracked. Over 100,000 fragments survive.

**Historical debates.** Was the Xia, the dynasty before the Shang in Chinese tradition, a real state? Some identify it with the Erlitou culture; no contemporary writing confirms it.

**Multiple perspectives.** The Mandate of Heaven is a theory written by winners to justify their victory; it also gave later subjects a language to judge and resist bad rulers.`,
    terms: [
      ['Oracle bones', 'Inscribed bones and shells used in Shang divination, the earliest Chinese writing.'],
      ['Mandate of Heaven', 'The Zhou idea that Heaven grants and withdraws the right to rule.'],
      ['Dynastic cycle', 'The pattern of rise, decline and replacement of dynasties described in Chinese historiography.'],
      ['Loess', 'Fine, wind-blown, fertile soil of the Yellow River region.'],
      ['Vassal', 'A subordinate lord granted land in return for loyalty.'],
      ['Warring States', 'The period 475–221 BCE of competing Chinese states.'],
    ],
    math: [[r`\text{duration}=a-b`, 'For dynasties dated BCE.']],
    example: {
      title: 'Asking the ancestors',
      q: 'An oracle bone asks whether the king’s consort’s childbirth will be fortunate, and records the answer and the outcome. What can a historian learn?',
      a: 'That royal women’s childbirth was a matter of state ritual, that kings sought ancestral guidance on personal and political matters, that scribes recorded outcomes (sometimes showing the prediction was right), and something of Shang language and names.',
    },
    pitfall: ['China has always been one unified state.', 'Early China had several cultural centres and long periods of division (the Warring States, and many later divisions). Unity was achieved and lost repeatedly.'],
    extension: ['The dynastic cycle', 'Later historians described dynasties as rising, losing virtue and falling. The model is useful but was also used to make the past teach moral lessons, so historians test it against evidence.'],
    checks: [
      { p: r`The Zhou ruled from 1046 to 256 BCE. How many years?`, hint: 'Both BCE.', num: 790, tol: 0, why: '1,046 − 256 = 790 years.' },
      { p: r`How many years passed between the fall of the Zhou (256 BCE) and Qin unification (221 BCE)?`, hint: 'Both BCE.', num: 35, tol: 0, why: '256 − 221 = 35 years.' },
    ],
    qs: [
      nq('application', r`The Shang lasted from about 1600 to 1046 BCE. How many years?`, 554, 0, '1,600 − 1,046 = 554 years.', 'Dynasties'),
      nq('application', r`How many years passed between the start of the Zhou dynasty (1046 BCE) and Qin unification (221 BCE)?`, 825, 0, '1,046 − 221 = 825 years.', 'Chronology'),
      nq('application', r`How many years from Qin unification (221 BCE) to 2000 CE?`, 2220, 0, '221 + 2,000 − 1 = 2,220 years.', 'BCE and CE'),
      mc('concept', 'What did the Mandate of Heaven allow?', [
        ['A dynasty’s overthrow to be justified if it had lost virtue', 'Correct: success in rebellion could be read as Heaven’s judgment.'],
        ['Kings to rule forever regardless of conduct', 'The mandate could be withdrawn.'],
        ['Priests to choose every king', 'It was not a priestly election.'],
        ['Rule by popular vote', 'It was not democratic.'],
      ], 'Legitimacy depended on virtuous rule.', 'Mandate of Heaven', 1),
      mc('transfer', 'Archaeologists find a rich Bronze Age culture in Sichuan with styles unlike the Shang. What does this suggest?', [
        ['Early Chinese civilisation had several centres, not one', 'Correct: Sanxingdui is the classic example.'],
        ['The Shang ruled Sichuan directly', 'Different styles suggest independent development.'],
        ['The finds must be forgeries', 'They are excavated and dated.'],
        ['Bronze came from Europe', 'Chinese piece-mould casting was distinctive.'],
      ], 'Archaeology can widen a story told from one centre.', 'Multiple centres'),
      mc('interpretation', 'The Mandate of Heaven was first stated by the Zhou, who had overthrown the Shang. How should we read it?', [
        ['As a justification by the winners that later became a standard for judging any ruler', 'Correct: both purposes matter.'],
        ['As neutral religious truth', 'It served the Zhou’s political needs.'],
        ['As a Shang idea', 'It is Zhou.'],
        ['As irrelevant to later history', 'It shaped Chinese political thought for millennia.'],
      ], 'Political ideas have authors and purposes.', 'Ideology', 3),
    ],
  },
  {
    id: 'wh-u2-2-5',
    title: 'Ancient Africa',
    core: r`Africa’s ancient history is far wider than Egypt. Nubia (Kush), the Nok culture of West Africa, Carthage, Aksum and the spread of iron and farming all shaped the continent.

**Regional context.** The Sahara was green and wet until about 5,000 years ago; its drying pushed people towards the Nile and the Sahel. South of Egypt, the kingdoms of Kush were centred at Kerma, then Napata and Meroë. In North Africa, Phoenicians founded Carthage (traditionally 814 BCE). In the Horn of Africa, Aksum rose in the first centuries CE.

**Political systems.** Kushite kings conquered Egypt in the mid-eighth century BCE and ruled it as its 25th Dynasty for about a century, until 656 BCE. Kush had powerful queens (*kandake*). Carthage was a merchant republic. Aksum was a monarchy controlling Red Sea trade.

**Economic structures.** Kush traded gold, ivory and ebony; Meroë smelted iron on a large scale. Carthage ran Mediterranean shipping. Aksum minted its own gold coins and linked the Roman world with India.

**Social organisation.** Across much of sub-Saharan Africa, societies were organised by lineages and age groups, often without centralised states, a form of order that is not “lack of order”.

**Science and technology.** Iron working spread widely in sub-Saharan Africa in the first millennium BCE, with distinctive furnaces. Meroë developed its own alphabetic script.

**Culture and art.** Nok terracotta heads (from roughly the first millennium BCE); Kushite pyramids (more numerous than Egypt’s, though smaller); Aksumite stelae.

**Primary sources.** Egyptian, Greek and Roman texts about Africa; Kushite and Aksumite inscriptions (King Ezana’s inscriptions record his conversion to Christianity in the 330s CE); archaeology; and oral traditions.

**Historical debates.** Did iron working in Africa develop independently? Many archaeologists argue it did, at least in some regions. How should oral traditions be used alongside archaeology?

**Multiple perspectives.** For long, Europeans described Africa as “without history”. That claim reflected their lack of knowledge and sources they valued, not African reality.`,
    terms: [
      ['Kush', 'The Nubian kingdom south of Egypt, centred at Kerma, Napata and Meroë.'],
      ['Kandake', 'A title of Kushite queens and queen mothers.'],
      ['Nok', 'A West African culture known for terracotta sculpture and early iron working.'],
      ['Aksum', 'A kingdom in the Horn of Africa that traded across the Red Sea and adopted Christianity.'],
      ['Stela', 'A carved upright stone monument.'],
      ['Oral tradition', 'History passed on by speech, often by trained specialists.'],
    ],
    math: [[r`\text{years from } a \text{ BCE to } b \text{ CE}=a+b-1`, 'Spanning the change of era.']],
    example: {
      title: 'Kushite pharaohs',
      q: 'A Kushite king, Piye, conquered Egypt and described himself as restoring proper worship. Why might he do this?',
      a: 'To present the conquest as the defence of Egyptian tradition, gaining the support of priests and subjects. Kush had long been shaped by Egyptian religion, so the claim could be sincere as well as political.',
    },
    pitfall: ['Ancient Africa’s only civilisation was Egypt.', 'Kush, Carthage, Aksum, Nok and many other societies had their own states, technologies and arts.'],
    extension: ['Meroitic script', 'The Meroitic script can be sounded out (it is alphabetic and was deciphered for sounds), but the language is only partly understood, so most texts remain hard to translate.'],
    checks: [
      { p: r`Kushite kings conquered Egypt about 760 BCE and lost control in 656 BCE. For how many years did they rule it?`, hint: 'Both BCE.', num: 104, tol: 0, why: '760 − 656 = 104 years: about a century.' },
      { p: r`Carthage was founded in 814 BCE and destroyed by Rome in 146 BCE. How long did it last?`, hint: 'Both BCE.', num: 668, tol: 0, why: '814 − 146 = 668 years.' },
    ],
    qs: [
      nq('application', r`How many years separate the founding of Carthage (814 BCE) and the rise of the kingdom of Aksum (about 100 CE)?`, 913, 0, '814 + 100 − 1 = 913 years.', 'BCE and CE'),
      nq('application', r`The Sahara began drying about 5,000 years ago. What year BCE is that, counting from 2000 CE? (Use 5,000 − 2,000 + 1.)`, 3001, 0, '5,000 years before 2000 CE is 3001 BCE (no year 0).', 'Converting dates'),
      nq('application', r`If Kush built about 200 pyramids and Egypt about 120, how many more did Kush build?`, 80, 0, '200 − 120 = 80.', 'Comparison'),
      mc('concept', 'Why did Aksum become wealthy?', [
        ['It controlled Red Sea trade linking the Roman world and India', 'Correct: its port of Adulis was a hub.'],
        ['It had the largest pyramids', 'Pyramids were Kushite and Egyptian.'],
        ['It conquered Rome', 'It traded with Rome.'],
        ['It had no trade', 'Trade was the basis of its wealth.'],
      ], 'Position on trade routes brings wealth.', 'Trade states', 1),
      mc('transfer', 'A society has no king but councils of elders, age grades and lineage heads. How should a historian describe it?', [
        ['As a decentralised political order with its own institutions', 'Correct: stateless does not mean disorganised.'],
        ['As lawless', 'Councils and customs maintained order.'],
        ['As uncivilised', 'This is a judgement, not a description.'],
        ['As a failed state', 'It was never meant to be a state.'],
      ], 'Order can exist without states.', 'Decentralised societies'),
      mc('interpretation', 'A nineteenth-century European writer claims Africa “has no history”. What is the best response?', [
        ['The claim reflected the writer’s ignorance and narrow idea of sources, not African reality', 'Correct: inscriptions, archaeology and oral traditions show deep histories.'],
        ['It is accurate for the time', 'It was false then too.'],
        ['It is true because few texts survive', 'History is known from many kinds of evidence.'],
        ['It is a matter of opinion', 'Evidence contradicts it.'],
      ], 'Judge claims about the past by evidence.', 'Eurocentrism', 3),
    ],
  },
];
