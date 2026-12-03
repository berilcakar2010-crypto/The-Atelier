import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * World History Units 3–4: classical worlds and medieval worlds.
 * Every date used in a numeric answer is listed and recomputed in
 * docs/verification/world_history_check.py.
 */
export const whB: NoteSpec[] = [
  /* ---------------- Unit 3: Classical Worlds ---------------- */
  {
    id: 'wh-u3-3-1',
    title: 'Ancient Greece',
    core: r`Ancient Greece was not one country but hundreds of independent city-states (*poleis*) around the Aegean and, through colonies, across the Mediterranean and Black Sea.

**Regional context.** Mountains and sea divided Greece into small plains, which encouraged independent cities and seafaring. Greek colonies stretched from southern France to Crimea. The great neighbouring power was Persia.

**Political systems.** City-states tried many constitutions: monarchy, oligarchy, tyranny and democracy. In Athens, Cleisthenes’ reforms of 508/507 BCE created a democracy in which adult male citizens voted directly in the Assembly and many offices were filled by lot. Sparta was ruled by two kings, elders and elected ephors, supported by a large unfree population (helots).

**Economic structures.** Olive oil, wine and pottery were exported; grain was imported (Athens depended on Black Sea wheat). Silver from Athens’ mines at Laurion paid for its navy. Coinage spread from Lydia.

**Social organisation.** Citizens were a minority. Women could not vote; enslaved people, perhaps a third of Athens’ population, did much of the labour; resident foreigners (metics) paid taxes but could not vote.

**Science and technology.** Natural philosophers sought natural explanations; Euclid’s geometry, Hippocratic medicine, and later Archimedes and Eratosthenes (who estimated Earth’s circumference) built on Egyptian and Babylonian knowledge.

**Culture and art.** Drama (tragedy and comedy) at public festivals, the Olympic Games, temples such as the Parthenon, and history-writing by Herodotus and Thucydides. Philosophers from Socrates (tried and executed in 399 BCE) to Plato and Aristotle.

**Primary sources.** Histories, speeches, plays, inscriptions of laws and decrees, vase paintings and archaeology. Most texts were written by elite men in Athens, so Athens dominates our picture.

**Historical debates.** Was Athenian democracy “real” democracy, given its exclusions? Did the Greek victories over Persia at Marathon (490 BCE) and Salamis (480 BCE) “save the West”, or is that a later myth? How far was Athens’ democracy funded by its empire over other Greeks?

**Multiple perspectives.** Persians, whose empire was far larger, saw the Greek wars as frontier troubles. Athens’ allies paid tribute and resented it, which helped cause the Peloponnesian War (431–404 BCE). Alexander the Great (reigned 336–323 BCE) spread Greek culture to Egypt and Central Asia, creating the Hellenistic world in which Greek and local traditions mixed.`,
    terms: [
      ['Polis', 'A Greek city-state: a city and its territory with its own government.'],
      ['Direct democracy', 'Citizens vote on laws themselves rather than through representatives.'],
      ['Sortition', 'Choosing officials by lot.'],
      ['Helot', 'An unfree agricultural worker in Sparta.'],
      ['Metic', 'A resident foreigner in Athens.'],
      ['Hellenistic', 'The period after Alexander, when Greek culture mixed with Near Eastern and Egyptian cultures.'],
    ],
    math: [[r`\text{share}=\frac{\text{citizens}}{\text{population}}`, 'How inclusive a “democracy” was.']],
    example: {
      title: 'Who was the demos?',
      q: 'Suppose Athens had about 300,000 residents and 30,000 adult male citizens. What share could vote, and how should we describe the democracy?',
      a: 'About 10%. Athens was radically democratic for its citizens (direct votes, offices by lot, pay for jury service), but most residents (women, enslaved people, metics) were excluded. Both statements are true and both matter.',
    },
    pitfall: ['Greece was a single nation with one government.', 'Greece was a world of rival city-states that united only occasionally, for example against Persia, and was later conquered by Macedon and Rome.'],
    extension: ['Eratosthenes’ Earth', 'Eratosthenes compared the Sun’s angle at noon in two Egyptian cities and the distance between them to estimate Earth’s circumference, a classic example of geometry applied to the world.'],
    checks: [
      { p: r`How many years passed between the Battle of Marathon (490 BCE) and the end of the Peloponnesian War (404 BCE)?`, hint: 'Both BCE.', num: 86, tol: 0, why: '490 − 404 = 86 years.' },
      { p: r`Athens had 30,000 citizens among 300,000 residents. What percentage could vote?`, hint: 'Divide and multiply by 100.', num: 10, tol: 0, why: '30,000 / 300,000 = 10%.' },
    ],
    qs: [
      nq('application', r`The Peloponnesian War lasted from 431 to 404 BCE. How many years?`, 27, 0, '431 − 404 = 27 years.', 'Chronology'),
      nq('application', r`How many years passed between Cleisthenes’ reforms (taking 508 BCE) and the trial of Socrates (399 BCE)?`, 109, 0, '508 − 399 = 109 years.', 'Chronology'),
      nq('application', r`Alexander reigned from 336 to 323 BCE. For how many years?`, 13, 0, '336 − 323 = 13 years.', 'Chronology'),
      mc('concept', 'Why did Greece develop as many independent city-states?', [
        ['Mountains and sea divided the land into separate plains, each supporting a community', 'Correct: geography encouraged political fragmentation.'],
        ['Persia forbade unification', 'Persia did not set Greek constitutions.'],
        ['There was only one city', 'There were hundreds.'],
        ['The Greeks spoke unrelated languages', 'They shared a language, with dialects.'],
      ], 'Geography shapes political units.', 'City-states', 1),
      mc('transfer', 'A city fills most offices by lottery among citizens. What problem is this designed to solve?', [
        ['It stops wealthy or powerful families from monopolising office', 'Correct: Athenians saw elections as favouring the rich and famous.'],
        ['It ensures only experts govern', 'Lot ignores expertise.'],
        ['It lets women hold office', 'Only citizens, all men, were eligible.'],
        ['It removes the need for an Assembly', 'The Assembly still made laws.'],
      ], 'Institutions reflect what a society fears.', 'Sortition'),
      mc('interpretation', 'A modern speech says Marathon “saved Western civilisation”. What is the best historian’s response?', [
        ['It is a later interpretation that treats “the West” as already existing and overlooks Persian perspectives', 'Correct: the idea projects later identities onto the past.'],
        ['It is a simple fact', 'It is an interpretation.'],
        ['Marathon never happened', 'It did happen.'],
        ['Persia was trying to destroy all culture', 'Persia ruled many cultures tolerantly by ancient standards.'],
      ], 'Interpretations reflect the interpreter’s time.', 'Historical myths', 3),
    ],
  },
  {
    id: 'wh-u3-3-2',
    title: 'Roman Civilization',
    core: r`Rome grew from a city in central Italy (traditionally founded in 753 BCE) to an empire around the whole Mediterranean, and in the east it lasted until 1453 CE.

**Regional context.** Rome’s position on the Tiber, at the centre of Italy and of the Mediterranean, helped it dominate. Its rivals included Carthage, the Hellenistic kingdoms and Parthian and Sasanian Persia.

**Political systems.** The Republic (traditionally from 509 BCE) was ruled by elected magistrates, the Senate and popular assemblies, balancing aristocrats and the people. Expansion and civil wars ended it: Julius Caesar was assassinated in 44 BCE, and Augustus became the first emperor in 27 BCE. The Western Empire ended when its last emperor was deposed in 476 CE; the Eastern (Byzantine) Empire continued until 1453.

**Economic structures.** Conquest brought land, tribute and enslaved people. Grain from Egypt and North Africa fed the city of Rome. Roads, a common coinage and peace (the *pax Romana*) encouraged trade.

**Social organisation.** Patricians and plebeians, patrons and clients, citizens and non-citizens, free and enslaved. Citizenship spread gradually and was extended to almost all free men of the empire in 212 CE.

**Science and technology.** Concrete, arches and domes, aqueducts, roads and engineering on a vast scale; Galen’s medicine; Ptolemy’s astronomy and geography (in Roman Egypt).

**Culture and art.** Latin literature (Virgil, Cicero), law, portrait sculpture, and public entertainments. Christianity spread through the empire, was legalised by Constantine in 313 CE and became the state religion by the end of the fourth century.

**Primary sources.** Historians (Livy, Tacitus), letters, inscriptions, coins, papyri from Egypt, and the archaeology of cities such as Pompeii.

**Historical debates.** Did Rome “fall”, or was it “transformed” into new kingdoms? Historians argue about causes: invasions, economic and fiscal crisis, disease, political instability, climate.

**Multiple perspectives.** Conquered peoples experienced Rome as violence and taxation as well as roads and citizenship. The revolt led by Boudica in Britain and the Jewish revolts show resistance; many provincials also became proud Romans.

**The Punic Wars.** Rome fought Carthage in three wars, losing a huge army at Cannae (216 BCE) against Hannibal, and destroying Carthage in 146 BCE at the end of the Third Punic War (149–146 BCE).`,
    terms: [
      ['Republic', 'A state ruled by elected officials rather than a king.'],
      ['Senate', 'Rome’s council of former magistrates, powerful under the Republic.'],
      ['Principate', 'The early empire, in which the emperor presented himself as “first citizen”.'],
      ['Pax Romana', 'The long period of relative peace in the empire’s first two centuries.'],
      ['Citizenship', 'Legal membership of the Roman state with rights such as appeal and voting.'],
      ['Byzantine Empire', 'The eastern Roman Empire, centred on Constantinople, until 1453.'],
    ],
    math: [[r`\text{years from } a \text{ BCE to } b \text{ CE}=a+b-1`, 'Spanning the change of era.']],
    example: {
      title: 'When did Rome fall?',
      q: 'Name three different dates someone might give for “the fall of Rome”, and what each implies.',
      a: '476 CE (last western emperor deposed): the end of imperial rule in the West. 1453 CE (Constantinople taken by the Ottomans): the end of the Roman state itself, which continued in the East. Or no date at all: a gradual transformation of the western provinces into successor kingdoms. Each date reflects a different idea of what “Rome” was.',
    },
    pitfall: ['The Roman Empire ended in 476.', 'Only the Western Empire’s emperors ended in 476. The Eastern Roman (Byzantine) Empire lasted almost another thousand years, to 1453.'],
    extension: ['Concrete', 'Roman concrete made with volcanic ash could set under water and has lasted two thousand years in harbours. Its chemistry is still studied by engineers.'],
    checks: [
      { p: r`How many years from the traditional founding of the Republic (509 BCE) to Augustus becoming emperor (27 BCE)?`, hint: 'Both BCE.', num: 482, tol: 0, why: '509 − 27 = 482 years.' },
      { p: r`How many years from the deposition of the last western emperor (476 CE) to the fall of Constantinople (1453 CE)?`, hint: 'Both CE.', num: 977, tol: 0, why: '1,453 − 476 = 977 years.' },
    ],
    qs: [
      nq('application', r`How many years from Augustus becoming emperor (27 BCE) to the Edict of Milan (313 CE)?`, 339, 0, '27 + 313 − 1 = 339 years.', 'BCE and CE'),
      nq('application', r`How many years from the traditional founding of Rome (753 BCE) to 476 CE?`, 1228, 0, '753 + 476 − 1 = 1,228 years.', 'BCE and CE'),
      nq('application', r`How many years passed between the Battle of Cannae (216 BCE) and the destruction of Carthage (146 BCE)?`, 70, 0, '216 − 146 = 70 years.', 'Punic Wars'),
      mc('concept', 'Why did the Roman Republic become an empire under one ruler?', [
        ['Conquest created armies loyal to generals and rivalries the old institutions could not contain, leading to civil wars', 'Correct: Caesar and Augustus emerged from this.'],
        ['The people voted for a king', 'There was no such vote.'],
        ['Carthage imposed an emperor', 'Carthage had been destroyed.'],
        ['The Senate was abolished in 509 BCE', 'The Senate existed throughout.'],
      ], 'Expansion strained republican institutions.', 'Republic to empire', 1),
      mc('transfer', 'A province rebels after a new tax. Which Roman response fits the pattern of the early empire?', [
        ['Military suppression, followed by efforts to bind local elites to Rome with citizenship and office', 'Correct: Rome combined force with incorporation.'],
        ['Immediate withdrawal from the province', 'Rome rarely withdrew.'],
        ['Abolishing all taxes everywhere', 'Taxes funded the army.'],
        ['Making the province a separate republic', 'Rome did not create independent republics.'],
      ], 'Empires use both force and co-option.', 'Imperial rule'),
      mc('interpretation', 'Historians debate whether Rome “fell” or was “transformed”. What is at stake?', [
        ['Whether the period after 476 is seen as catastrophe and decline or as continuity and new creation', 'Correct: the words frame how we judge the early medieval world.'],
        ['Whether Rome existed', 'It existed.'],
        ['Only the exact date', 'The debate is about meaning, not just dates.'],
        ['Nothing; the words mean the same', 'They imply different judgments.'],
      ], 'Words like “fall” carry interpretations.', 'Decline debates', 3),
    ],
  },
  {
    id: 'wh-u3-3-3',
    title: 'Ancient Americas',
    core: r`The Americas developed civilisations entirely independently of Afro-Eurasia: their own crops, cities, writing, calendars and states.

**Regional context.** In the Andes, Caral in the Supe valley of Peru had monumental platforms from the early third millennium BCE (radiocarbon dates of about 2600–2000 BCE), among the oldest cities in the Americas. In Mesoamerica (southern Mexico and Central America), the Olmec developed by about 1200 BCE on the Gulf Coast. The Chavín culture of the Andes emerged about 1000 BCE.

**Political systems.** Olmec centres such as San Lorenzo and La Venta had rulers commemorated in colossal stone heads. Maya city-states of the Classic period (about 250–900 CE) were ruled by divine kings (*k’uhul ajaw*) who fought, allied and married with each other. Teotihuacan in central Mexico was a vast city whose government is still debated.

**Economic structures.** Maize, beans and squash; in the Andes, potatoes, quinoa and llamas. Without draft animals or wheeled vehicles, goods moved by human carriers and canoes. Markets and tribute moved cacao, obsidian, jade and textiles.

**Social organisation.** Rulers, nobles, priests, artisans and farmers. Andean societies were organised by kin groups (*ayllu*) with reciprocal labour obligations.

**Science and technology.** Maya mathematics used a base-20 system with a symbol for zero. The Maya calendar combined a 260-day ritual count and a 365-day year, and the Long Count recorded dates from a mythical starting point. Andean engineers built terraces and irrigation; Andean societies recorded information on knotted cords (*khipu*).

**Culture and art.** Stepped pyramids, ball courts, painted murals, carved stelae, and Maya books (codices), almost all destroyed by Spanish clergy.

**Primary sources.** Maya hieroglyphic inscriptions, largely deciphered since the 1970s–1980s, now let us read kings’ names, wars and dynastic histories. Archaeology and later colonial-era accounts add much more.

**Historical debates.** Why were many southern lowland Maya cities abandoned around 800–900 CE? Proposed causes include drought, warfare, overpopulation and the loss of faith in kings. Maya people did not disappear: millions of Maya speakers live today.

**Multiple perspectives.** Spanish sources described these societies through the eyes of conquerors and missionaries. Indigenous texts written after the conquest, such as the *Popol Vuh*, preserve Maya viewpoints.`,
    terms: [
      ['Mesoamerica', 'The cultural region of southern Mexico and Central America.'],
      ['Olmec', 'An early Mesoamerican civilisation on the Gulf Coast, from about 1200 BCE.'],
      ['Classic Maya', 'The period of Maya city-states with dated monuments, about 250–900 CE.'],
      ['Long Count', 'The Maya calendar that counts days from a fixed mythical starting date.'],
      ['Vigesimal', 'Counting in base 20.'],
      ['Khipu', 'Andean knotted cords used to record numbers and possibly narratives.'],
    ],
    math: [[r`n=d_2\cdot 20^2+d_1\cdot 20+d_0`, 'A three-place base-20 number (the Long Count uses 18 × 20 for its third place).']],
    example: {
      title: 'Reading a Maya number',
      q: 'A pure base-20 number has digits 2, 0, 5 (from highest to lowest place). What is its value?',
      a: r`$2\times400+0\times20+5=805$. The middle place needs a zero to show it is empty, which is why a zero symbol mattered.`,
    },
    pitfall: ['The Maya disappeared mysteriously.', 'Many lowland cities were abandoned, but Maya kingdoms continued in Yucatán and the highlands, and Maya languages are spoken by millions of people today.'],
    extension: ['Deciphering Maya glyphs', 'Yuri Knorozov showed in the 1950s that Maya writing used syllable signs; later epigraphers read whole dynastic histories, turning “prehistoric” Maya cities into historical ones.'],
    checks: [
      { p: r`What is the base-20 number with digits 1, 3, 10 (highest place first)?`, hint: r`$1\times400+3\times20+10$.`, num: 470, tol: 0, why: '400 + 60 + 10 = 470.' },
      { p: r`The Classic Maya period lasted from about 250 to 900 CE. How many years?`, hint: 'Both CE.', num: 650, tol: 0, why: '900 − 250 = 650 years.' },
    ],
    qs: [
      nq('application', r`How many years from the start of the Olmec (about 1200 BCE) to the start of the Classic Maya (about 250 CE)?`, 1449, 0, '1,200 + 250 − 1 = 1,449 years.', 'BCE and CE'),
      nq('application', r`What is the least common multiple of the Maya 260-day and 365-day counts (the “Calendar Round”, in days)?`, 18980, 0, r`$\text{lcm}(260,365)=18980$ days, about 52 years.`, 'Maya calendar'),
      nq('application', r`Caral has dates of about 2627 to 1977 BCE. Over how many years?`, 650, 0, '2,627 − 1,977 = 650 years.', 'Chronology'),
      mc('concept', 'Why is the Americas’ development of farming and cities important for world history?', [
        ['It shows that these developments arose independently, not only by diffusion from one centre', 'Correct: it is a natural test of independent invention.'],
        ['It shows that Americans copied Egypt', 'There was no contact.'],
        ['It proves that farming is easy', 'It was the result of millennia of work.'],
        ['It shows that cities need wheels', 'American cities grew without wheeled transport.'],
      ], 'Independent invention.', 'Comparison', 1),
      mc('transfer', 'A society has no draft animals and no wheeled carts. How would its trade likely be organised?', [
        ['By human porters and canoes, favouring high-value, light goods over long distances', 'Correct: Mesoamerican trade moved cacao, obsidian, feathers and jade.'],
        ['It would have no trade', 'Trade flourished.'],
        ['By horses', 'There were no horses before 1492.'],
        ['Only by sea in large ships', 'Canoes and porters were the main means.'],
      ], 'Transport technology shapes trade.', 'Trade constraints'),
      mc('interpretation', 'Spanish missionaries burned most Maya books. How does this shape our knowledge?', [
        ['We rely more on stone inscriptions, archaeology and colonial-era texts, which reflect particular viewpoints', 'Correct: the surviving record is partial and skewed.'],
        ['It makes no difference', 'Most Maya books are lost.'],
        ['It means the Maya had no writing', 'Inscriptions and four codices survive.'],
        ['Colonial texts are neutral', 'They reflect colonial purposes.'],
      ], 'Destruction of sources shapes histories.', 'Source loss', 3),
    ],
  },
  {
    id: 'wh-u3-3-4',
    title: 'Classical Indian Civilizations',
    core: r`South Asia saw two great classical empires, the Maurya and the Gupta, and a religious and intellectual creativity that spread across Asia.

**Regional context.** The Ganges plain was the heartland. Monsoon rains fed rice farming; the Himalayas and seas bounded the subcontinent, while passes in the northwest linked it to Persia and Central Asia (Alexander reached the Indus in 326 BCE).

**Political systems.** Chandragupta Maurya overthrew the Nanda dynasty of Magadha in 321 BCE and founded the Maurya Empire, which covered most of the subcontinent. His grandson Ashoka fought the bloody Kalinga War (261 BCE), then promoted *dhamma* (righteous conduct), tolerance and non-violence in edicts carved on rocks and pillars; he died in 232 BCE. After centuries of regional kingdoms, the Gupta dynasty, from about 320 CE, ruled much of the north.

**Economic structures.** Taxes on land, state control of some industries (described in the *Arthashastra*), and trade by land and sea in cotton textiles, spices, gems and steel with Rome, Southeast Asia and China.

**Social organisation.** The *varna* ideal (priests, warriors, traders, labourers) and the many *jati* (birth groups) organised society; Buddhist and Jain communities challenged its religious basis. Women’s status varied by region and period.

**Science and technology.** Indian mathematicians developed the decimal place-value system with a zero, later transmitted through the Islamic world to Europe (“Arabic numerals”). Astronomy, medicine (Ayurveda) and metallurgy (the iron pillar at Delhi) were advanced.

**Culture and art.** Buddhist stupas and rock-cut monasteries (Ajanta), Sanskrit literature (Kalidasa), the epics *Mahabharata* and *Ramayana* reaching their classical forms, and the Hindu temple.

**Primary sources.** Ashoka’s edicts (in Prakrit, in Brahmi script and others); Greek accounts such as Megasthenes; Chinese Buddhist pilgrims’ accounts (Faxian); Sanskrit texts; coins and inscriptions.

**Historical debates.** Was the Gupta period a “golden age”? The term was popular with nationalist historians; others note that it describes elite culture and that trade, cities and Buddhism declined in parts of the period.

**Multiple perspectives.** Ashoka’s edicts are a king’s voice, describing his remorse for Kalinga. The Kalingans’ own view is unrecorded; the edict itself says that 100,000 were killed and 150,000 deported.`,
    terms: [
      ['Maurya Empire', 'The first empire to unite most of the Indian subcontinent, founded 321 BCE.'],
      ['Dhamma', 'Ashoka’s policy of moral conduct, tolerance and welfare.'],
      ['Gupta Empire', 'A north Indian empire from about 320 CE, associated with classical Sanskrit culture.'],
      ['Varna', 'The four-fold ideal social order of Brahmanical texts.'],
      ['Jati', 'Hereditary occupational and social groups.'],
      ['Place value', 'A number system in which a digit’s value depends on its position.'],
    ],
    math: [[r`n=\sum_k d_k\,10^k`, 'Decimal place value with zero, developed in India.']],
    example: {
      title: 'A king’s remorse',
      q: 'Ashoka’s 13th rock edict records his regret for the suffering of the Kalinga war. How should a historian use it?',
      a: 'As evidence of Ashoka’s ideology and how he wished to be seen: a ruler presenting a moral conversion. It is unusual for a king to publicise regret. But it is still royal propaganda: it does not tell us how far policies changed in practice or how Kalingans experienced his rule.',
    },
    pitfall: ['“Arabic numerals” were invented by Arabs.', 'The decimal place-value system with zero was developed in India; scholars in the Islamic world, such as al-Khwarizmi, transmitted and extended it.'],
    extension: ['The Arthashastra', 'This Sanskrit manual of statecraft, traditionally linked to Chandragupta’s adviser Kautilya, discusses taxation, spies and diplomacy. Its date and authorship are debated; much of it may be later than the Mauryas.'],
    checks: [
      { p: r`How many years from the founding of the Maurya Empire (321 BCE) to the Kalinga War (261 BCE)?`, hint: 'Both BCE.', num: 60, tol: 0, why: '321 − 261 = 60 years.' },
      { p: r`How many years from Ashoka’s death (232 BCE) to the start of the Gupta Empire (about 320 CE)?`, hint: r`$a+b-1$.`, num: 551, tol: 0, why: '232 + 320 − 1 = 551 years.' },
    ],
    qs: [
      nq('application', r`How many years passed between the Kalinga War (261 BCE) and Ashoka’s death (232 BCE)?`, 29, 0, '261 − 232 = 29 years.', 'Chronology'),
      nq('application', r`Suppose an inscription about a war lists 100,000 killed and 150,000 deported. How many people does it count in all, and why might a historian treat such round numbers with care?`, 250000, 0, '100,000 + 150,000 = 250,000.', 'Reading a source'),
      nq('application', r`In decimal place value, what is the value of the digit 7 in 4,705?`, 700, 0, '7 is in the hundreds place.', 'Place value'),
      mc('concept', 'What was distinctive about Ashoka’s edicts?', [
        ['A ruler publicly expressing remorse for war and promoting moral conduct and tolerance', 'Correct: the content is unusual among royal inscriptions.'],
        ['They listed only military victories', 'They emphasise dhamma.'],
        ['They were written in Chinese', 'They used Indian languages and scripts.'],
        ['They banned Buddhism', 'Ashoka supported Buddhism.'],
      ], 'Primary sources reveal ideology.', 'Ashoka', 1),
      mc('transfer', 'Roman coins are found in large numbers in southern India. What does this suggest?', [
        ['Rome bought Indian goods such as pepper and textiles and paid in coin', 'Correct: Roman writers complained of the drain of gold eastwards.'],
        ['Rome ruled southern India', 'There was no Roman rule.'],
        ['Indians minted Roman coins', 'They are Roman issues.'],
        ['There was no trade', 'The coins show trade.'],
      ], 'Coins track trade balances.', 'Indian Ocean trade'),
      mc('interpretation', 'Why might the label “golden age” for the Gupta period be questioned?', [
        ['It reflects elite culture and later nationalist hopes more than the experience of everyone in the period', 'Correct: labels can idealise.'],
        ['Nothing notable was created under the Guptas', 'Much was created.'],
        ['The Guptas never existed', 'They did.'],
        ['Golden ages are always accurate', 'Such labels are interpretations.'],
      ], 'Question flattering labels.', 'Periodisation', 3),
    ],
  },
  {
    id: 'wh-u3-3-5',
    title: 'Major Religious and Philosophical Traditions',
    core: r`Between about 800 and 200 BCE thinkers across Eurasia asked new questions about ethics, the self and the cosmos. Later, Christianity and Islam spread across continents. These traditions still shape billions of lives.

**Regional context.** In China, Confucius (551–479 BCE), Laozi (traditionally) and Mozi; in India, the Upanishads, the Buddha and Mahavira (founder of Jainism as we know it); in Persia, Zoroastrianism; in Greece, the philosophers; in the Levant, the Hebrew prophets. Christianity arose in Roman Judea in the first century CE, and Islam in Arabia in the seventh.

**Political systems.** Rulers adopted and shaped religions: Ashoka and Buddhism, Constantine and Christianity (legalised 313 CE), the Han and Confucianism, the caliphs and Islam. Religions also gave subjects standards to criticise rulers.

**Economic structures.** Trade routes carried religions: Buddhism along the Silk Roads to China, Islam across the Sahara and the Indian Ocean. Monasteries became landowners and centres of production and learning.

**Social organisation.** Monastic communities, priesthoods, congregations and the *ummah* (the Muslim community) created bonds beyond kinship. Some movements questioned hierarchy (the Buddha accepted members of any varna into the order).

**Science and technology.** Religious calendars encouraged astronomy; monasteries and mosques preserved and produced learning.

**Culture and art.** Scriptures, temples, churches, mosques, icons, calligraphy and sacred music.

**Primary sources.** Scriptures (often written down long after the founders’ lifetimes), commentaries, inscriptions and archaeology. Historians distinguish what believers hold about origins from what can be shown historically, without judging belief.

**Historical debates.** Karl Jaspers called 800–200 BCE the “Axial Age”. Critics ask whether it was really one connected change or several separate ones grouped together after the fact. The dates of the Buddha and Zoroaster are debated.

**Multiple perspectives.** Each tradition tells its own story of its origins. A world history course describes beliefs and their historical effects respectfully, and notes that traditions are internally diverse (Sunni and Shi’a, Theravada and Mahayana, Catholic, Orthodox and Protestant).

**The Hijra.** In 622 CE Muhammad and his followers migrated from Mecca to Medina. This event begins the Islamic (Hijri) calendar, a lunar calendar of 354 or 355 days a year.`,
    terms: [
      ['Axial Age', 'Jaspers’ name for the period about 800–200 BCE when several major traditions emerged.'],
      ['Monasticism', 'A religious life in communities withdrawn from ordinary society.'],
      ['Ummah', 'The worldwide community of Muslims.'],
      ['Hijra', 'Muhammad’s migration from Mecca to Medina in 622 CE, the start of the Islamic calendar.'],
      ['Syncretism', 'The blending of beliefs and practices from different traditions.'],
      ['Ren', 'Confucian humaneness or benevolence.'],
    ],
    math: [[r`\text{lunar year}\approx 354\text{ days}`, 'The Hijri calendar is about 11 days shorter than the solar year, so its months move through the seasons.']],
    example: {
      title: 'Religions on the move',
      q: 'Buddhism began in India but became a minority religion there, while flourishing in East and Southeast Asia. What historical processes explain this?',
      a: 'Monks and merchants carried it along the Silk Roads and sea routes; rulers in China, Korea, Japan and Southeast Asia adopted it. In India, it lost royal patronage, Hindu devotional movements absorbed many of its followers, and monasteries were destroyed in invasions. Movement and patronage, not inherent qualities, explain the shift.',
    },
    pitfall: ['Religions are unchanging systems fixed at their founding.', 'Every tradition developed over centuries, splitting, adapting and borrowing as it spread into new societies.'],
    extension: ['Calendars', 'Because 33 lunar years are close to 32 solar years, the Hijri calendar gains about one year on the solar calendar every 32–33 years.'],
    checks: [
      { p: r`Confucius lived from 551 to 479 BCE. How old was he when he died?`, hint: 'Subtract.', num: 72, tol: 0, why: '551 − 479 = 72 years.' },
      { p: r`About how many days shorter is a 354-day lunar year than a 365-day solar year?`, hint: 'Subtract.', num: 11, tol: 0, why: '365 − 354 = 11 days.' },
    ],
    qs: [
      nq('application', r`How many years from the death of Confucius (479 BCE) to the Hijra (622 CE)?`, 1100, 0, '479 + 622 − 1 = 1,100 years.', 'BCE and CE'),
      nq('application', r`How many years from the legalisation of Christianity (313 CE) to the Hijra (622 CE)?`, 309, 0, '622 − 313 = 309 years.', 'Chronology'),
      nq('application', r`The Axial Age is dated 800–200 BCE. How many years is that?`, 600, 0, '800 − 200 = 600 years.', 'Periodisation'),
      mc('concept', 'Why did the Silk Roads matter for religion?', [
        ['Merchants and monks carried beliefs, texts and art along them', 'Correct: Buddhism reached China this way.'],
        ['They were built to spread religion', 'They grew from trade.'],
        ['They prevented religious contact', 'They encouraged it.'],
        ['Only goods travelled, not ideas', 'Ideas travelled with people.'],
      ], 'Trade routes are routes of ideas.', 'Diffusion', 1),
      mc('transfer', 'A ruler adopts a religion and builds temples for it across his realm. What political purpose might this serve?', [
        ['It unites diverse subjects and gives the ruler sacred legitimacy', 'Correct: religion and rule often reinforced each other.'],
        ['It has no political effect', 'Patronage has political effects.'],
        ['It always weakens the ruler', 'It often strengthened rulers.'],
        ['It ends all other religions immediately', 'Other religions often continued.'],
      ], 'Rulers and religions shaped each other.', 'Religion and power'),
      mc('interpretation', 'Critics question the “Axial Age”. What is their main point?', [
        ['Grouping different traditions under one label may impose a pattern that the evidence does not show', 'Correct: the label is an interpretation.'],
        ['None of these thinkers existed', 'Most clearly did.'],
        ['All the traditions were identical', 'They differed greatly.'],
        ['The dates are certain', 'Several are debated.'],
      ], 'Big patterns are hypotheses to test.', 'Historiography', 3),
    ],
  },
  /* ---------------- Unit 4: Medieval Worlds ---------------- */
  {
    id: 'wh-u4-4-1',
    title: 'Medieval Africa',
    core: r`Between about 500 and 1500, Africa had powerful kingdoms, wealthy trading cities and a deep connection to the rest of the world, especially through Islam and trade in gold.

**Regional context.** In West Africa, empires rose in the Sahel between the desert and the forest: Ghana (forming between the second and eighth centuries and conquered in the thirteenth), then Mali, then Songhai. On the east coast, Swahili city-states (Kilwa, Mombasa) traded across the Indian Ocean. In the south, Great Zimbabwe (a kingdom from the thirteenth century) built massive stone enclosures. In the Horn, Christian Ethiopia built rock-hewn churches at Lalibela.

**Political systems.** West African rulers controlled trade and gold, collected tribute from subject peoples and built armies with horses. Mali’s rulers (*mansa*) converted to Islam while respecting local traditions. The Swahili cities were independent, ruled by merchant elites.

**Economic structures.** Gold from West Africa crossed the Sahara by camel caravan to North Africa and Europe; salt, cloth and horses went south. Swahili ports exported gold, ivory and enslaved people and imported Chinese porcelain and Indian cloth.

**Social organisation.** Kinship, caste-like occupational groups (blacksmiths, griots), and slavery existed. Women of royal families could hold great influence.

**Science and technology.** Timbuktu became a centre of Islamic scholarship with libraries of manuscripts on law, astronomy and medicine. Iron working, stone architecture and mud-brick mosques (Djenné) show sophisticated building.

**Culture and art.** Ife and Benin bronzes and brasses (Benin from later centuries), Swahili language and poetry, and the epic of Sundiata recited by griots.

**Primary sources.** Arabic geographers and travellers (al-Bakri, Ibn Battuta), Timbuktu manuscripts, archaeology, and oral traditions kept by griots.

**Historical debates.** How reliable are oral epics as sources for events centuries earlier? How did African states shape, not just supply, the trans-Saharan and Indian Ocean economies?

**Multiple perspectives.** Arabic travellers judged African customs by their own religious standards. The Sundiata epic gives a Mande view of Mali’s founding. Archaeology at Great Zimbabwe disproved colonial claims that Africans could not have built it.`,
    terms: [
      ['Sahel', 'The semi-arid belt south of the Sahara.'],
      ['Trans-Saharan trade', 'Caravan trade across the Sahara linking West and North Africa.'],
      ['Mansa', 'The title of the rulers of Mali.'],
      ['Griot', 'A West African oral historian, poet and musician.'],
      ['Swahili coast', 'East African coastal city-states with a mixed African and Arab culture and the Swahili language.'],
      ['Great Zimbabwe', 'A southern African stone city and kingdom.'],
    ],
    math: [[r`\text{time}=\frac{\text{distance}}{\text{speed}}`, 'Caravan crossings took weeks.']],
    example: {
      title: 'Disproving a myth',
      q: 'Colonial writers in the 1890s claimed Great Zimbabwe must have been built by outsiders. How was this disproved?',
      a: 'Excavations from 1905 onwards (and later radiocarbon dating) showed that the buildings and objects belonged to the local Shona-speaking culture and dated to medieval times. The myth served colonial claims that Africans had no history of states.',
    },
    pitfall: ['Africa was isolated from the medieval world.', 'West African gold was a major source of gold for the Mediterranean world, and Swahili cities traded with Arabia, India and China.'],
    extension: ['Timbuktu manuscripts', 'Hundreds of thousands of manuscripts survive in family libraries around Timbuktu, covering law, theology, astronomy and medicine, written in Arabic and in African languages in Arabic script.'],
    checks: [
      { p: r`A caravan crosses 1,500 km of desert at 30 km a day. How many days does it take?`, hint: 'Distance divided by speed.', num: 50, tol: 0, why: '1,500 / 30 = 50 days.' },
      { p: r`A camel carries 150 kg. How many camels carry 30 tonnes (30,000 kg) of salt?`, hint: 'Divide.', num: 200, tol: 0, why: '30,000 / 150 = 200 camels.' },
    ],
    qs: [
      nq('application', r`Gold trades for its weight in salt × 2 at a market. How many kg of salt buy 5 kg of gold?`, 10, 0, '5 × 2 = 10 kg.', 'Exchange rates'),
      nq('application', r`A caravan of 1,000 camels carries 150 kg each. How many tonnes of goods?`, 150, 0, '1,000 × 150 = 150,000 kg = 150 tonnes.', 'Caravan trade', 't'),
      nq('application', r`A dhow sails 3,000 km from the Swahili coast to India at 150 km a day. How many days?`, 20, 0, '3,000 / 150 = 20 days.', 'Indian Ocean trade', 'days'),
      mc('concept', 'Why did West African empires grow wealthy?', [
        ['They controlled the trade in gold and salt across the Sahara', 'Correct: control of trade routes and gold fields brought revenue.'],
        ['They had no trade', 'Trade was central.'],
        ['They were funded by Europe', 'Europeans arrived on the coast only from the 1400s.'],
        ['They mined silver', 'Gold was the key export.'],
      ], 'Control of trade brought wealth.', 'Sahelian empires', 1),
      mc('transfer', 'A griot’s epic and an Arabic traveller’s account disagree about a king. How should a historian proceed?', [
        ['Compare both with each other and with archaeology, considering each source’s purpose', 'Correct: corroboration across different kinds of source.'],
        ['Always trust the written text', 'Written texts also have biases.'],
        ['Always trust the oral epic', 'Oral traditions also change over time.'],
        ['Ignore both', 'Both are valuable.'],
      ], 'Corroborate sources of different kinds.', 'Oral and written sources'),
      mc('interpretation', 'Why did colonial writers deny that Africans built Great Zimbabwe?', [
        ['To support the claim that Africans had no history of states, which justified colonial rule', 'Correct: the denial served colonial ideology.'],
        ['Because the evidence showed outsiders built it', 'The evidence showed local builders.'],
        ['Because no one lived there', 'It was a large settlement.'],
        ['Because it was too small to matter', 'It was a major site.'],
      ], 'Interpretations can serve political purposes.', 'Colonial myths', 3),
    ],
  },
  {
    id: 'wh-u4-4-2',
    title: 'Medieval Asia',
    core: r`From the seventh to the fifteenth century, East, South and Southeast Asia were home to the world’s largest cities, most productive economies and many of its key technologies.

**Regional context.** China was reunified under the Sui and then the Tang (618–907), followed after division by the Song (960–1279). Japan, Korea and Vietnam adapted Chinese models in their own ways. In Southeast Asia, Srivijaya controlled sea trade and the Khmer Empire built Angkor. In India, regional kingdoms such as the Cholas flourished, and Turkic sultans established power in Delhi from the thirteenth century.

**Political systems.** China was ruled by emperors with a bureaucracy recruited increasingly by examinations on Confucian classics, especially under the Song. Japan’s Heian court (794–1185) gave way to rule by warrior families (shoguns). The Cholas projected naval power to Southeast Asia.

**Economic structures.** Song China had a commercial revolution: paper money, rice from fast-ripening Champa strains, iron production on an industrial scale, canals and cities of over a million people.

**Social organisation.** In China, scholar-officials (*shi*) became the elite; footbinding spread among elite women from the Song period. In Japan, samurai warriors formed a hereditary class.

**Science and technology.** Woodblock printing (the *Diamond Sutra*, 868 CE, is the oldest dated printed book), movable type (eleventh century), gunpowder, the magnetic compass for navigation, and porcelain.

**Culture and art.** Tang poetry (Li Bai, Du Fu), Song landscape painting, *The Tale of Genji* by Murasaki Shikibu (Heian Japan), Angkor Wat, and Chola bronzes.

**Primary sources.** Official histories, examination essays, poems, travellers’ accounts, temple inscriptions and the Dunhuang cave library (sealed about 1000 CE).

**Historical debates.** Why did Song China’s technological and commercial dynamism not lead to an industrial revolution? (This connects to the “Great Divergence”, topic 6.1.)

**Multiple perspectives.** Japanese, Korean and Vietnamese elites adapted Chinese writing and Buddhism without accepting Chinese rule. Women’s writing in Heian Japan (in kana script) became the core of classical Japanese literature.`,
    terms: [
      ['Civil service examination', 'Tests on classical texts used to select Chinese officials.'],
      ['Scholar-official', 'A member of China’s educated governing elite.'],
      ['Paper money', 'Printed currency, first used on a large scale in Song China.'],
      ['Shogun', 'A Japanese military ruler who governed in the emperor’s name.'],
      ['Srivijaya', 'A maritime empire based on Sumatra that controlled the Straits of Malacca.'],
      ['Woodblock printing', 'Printing from carved wooden blocks, used in China from the Tang.'],
    ],
    math: [[r`\text{duration}=b-a`, 'For CE dates.']],
    example: {
      title: 'Printing before Gutenberg',
      q: 'The Diamond Sutra (868 CE) was printed about 570 years before Gutenberg’s press (about 1439). Why did printing transform Europe more visibly than China?',
      a: 'Chinese has thousands of characters, which made movable type less practical than woodblocks; woodblock printing nonetheless made Chinese books widespread. Europe’s alphabet of a few dozen letters suited movable type. Both regions had print revolutions, in different forms.',
    },
    pitfall: ['Medieval Asia was stagnant while Europe advanced.', 'In much of the medieval period, Chinese cities, technologies and economies were larger and more advanced than Europe’s.'],
    extension: ['Champa rice', 'Fast-ripening rice from Champa (in Vietnam), promoted by the Song state, allowed two harvests a year in parts of southern China, supporting population growth.'],
    checks: [
      { p: r`How many years did the Tang dynasty last (618–907)?`, hint: 'Subtract.', num: 289, tol: 0, why: '907 − 618 = 289 years.' },
      { p: r`How many years passed between the Diamond Sutra (868) and Gutenberg’s press (about 1439)?`, hint: 'Subtract.', num: 571, tol: 0, why: '1,439 − 868 = 571 years.' },
    ],
    qs: [
      nq('application', r`How many years did the Song dynasty last (960–1279)?`, 319, 0, '1,279 − 960 = 319 years.', 'Dynasties'),
      nq('application', r`How long was Japan’s Heian period (794–1185)?`, 391, 0, '1,185 − 794 = 391 years.', 'Periodisation'),
      nq('application', r`If two rice harvests a year each yield 2 tonnes per hectare, how many tonnes does 50 hectares yield in a year?`, 200, 0, '50 × 2 × 2 = 200 tonnes.', 'Agricultural change', 't'),
      mc('concept', 'What made the Song economy distinctive?', [
        ['Commercialisation: paper money, large cities, iron production and new rice strains', 'Correct: historians speak of a Song commercial revolution.'],
        ['A return to barter', 'Money use expanded.'],
        ['Rule by samurai', 'That was Japan.'],
        ['No towns', 'Song cities were among the world’s largest.'],
      ], 'Commercial revolution.', 'Song economy', 1),
      mc('transfer', 'A state recruits officials by examinations open (in principle) to many men. What effect might this have?', [
        ['Officials owe position to learning and the state rather than to birth alone, binding elites to the throne', 'Correct: examinations created an educated elite loyal to the system.'],
        ['It ends inequality', 'Wealthy families still had advantages in education.'],
        ['It weakens the emperor', 'It strengthened central rule.'],
        ['It removes Confucianism', 'Exams were based on Confucian texts.'],
      ], 'Recruitment shapes elites.', 'Bureaucracy'),
      mc('interpretation', 'Why did Heian women write much of classical Japanese literature?', [
        ['Men wrote formal texts in Chinese, while women wrote in the Japanese kana script, which suited fiction and diaries', 'Correct: script and gender roles shaped genres.'],
        ['Men could not read', 'Elite men were highly literate.'],
        ['Literature was forbidden to men', 'It was not.'],
        ['Women wrote in Chinese', 'They mainly wrote in kana.'],
      ], 'Social roles shape who writes what.', 'Gender and literature', 3),
    ],
  },
  {
    id: 'wh-u4-4-3',
    title: 'Medieval Europe',
    core: r`After Roman rule ended in the West, Europe was rebuilt around Christian kingdoms, the Church and local lords. By 1300 it had growing towns, universities and states, before the shocks of the fourteenth century.

**Regional context.** Western and central Europe was on the edge of the medieval world; Byzantium and the Islamic caliphates were richer. Vikings, Magyars and Muslim forces raided and settled. Islamic al-Andalus in Iberia was a meeting place of cultures.

**Political systems.** Charlemagne was crowned emperor in 800. Power was fragmented among kings, nobles, bishops and towns; lords held land in return for military service (often called “feudalism”, a term historians now use cautiously). Kings slowly built states; in England, Magna Carta (1215) limited royal power over barons.

**Economic structures.** Manors worked by peasants, many of them serfs bound to the land. From about 1000, population, trade fairs and towns grew; Italian city-states dominated Mediterranean trade.

**Social organisation.** “Those who pray, those who fight and those who work”: clergy, nobles and peasants. Guilds organised urban crafts. Jews were tolerated but often persecuted and expelled.

**Science and technology.** The heavy plough, water and wind mills, Gothic architecture; universities (Bologna, Paris, Oxford) studied Aristotle, often via Arabic translations.

**Culture and art.** Romanesque and Gothic cathedrals, illuminated manuscripts, troubadour poetry, Dante.

**Primary sources.** Charters, chronicles, church records, manorial accounts, letters, and archaeology of villages.

**The crusades and the fourteenth century.** Pope Urban II called the First Crusade in 1095; crusaders took Jerusalem in 1099. The Black Death (1347–1350) killed about a third of Europeans. The Hundred Years’ War (1337–1453) reshaped England and France.

**Historical debates.** Were the “Dark Ages” dark? Was feudalism a system at all? Did the Black Death raise peasants’ wages and weaken serfdom in the West?

**Multiple perspectives.** Muslim chroniclers saw the crusades as invasions by “Franks”; Jewish communities in the Rhineland were massacred by crusaders in 1096. Women such as Hildegard of Bingen and Christine de Pizan wrote influential works.`,
    terms: [
      ['Feudalism', 'A loose term for land held in return for military service and loyalty; used cautiously by historians.'],
      ['Manor', 'An estate worked by peasants under a lord.'],
      ['Serf', 'A peasant legally bound to the land and the lord.'],
      ['Crusade', 'A war sanctioned by the papacy, promising spiritual rewards.'],
      ['Guild', 'An association of craftsmen or merchants in a town.'],
      ['Black Death', 'The plague pandemic that struck Europe from 1347.'],
    ],
    math: [[r`\text{deaths}=\text{population}\times\text{mortality}`, 'Estimating losses from a death rate.']],
    example: {
      title: 'After the plague',
      q: 'If a third of workers died but the land remained, what would you predict for wages, and what evidence would test it?',
      a: 'Labour became scarce, so wages should rise and lords should struggle to keep serfs. Wage records, laws trying to freeze wages (such as England’s Statute of Labourers, 1351) and revolts (the English Peasants’ Revolt of 1381) are evidence that this pressure existed.',
    },
    pitfall: ['The Middle Ages were a time when nothing changed.', 'Medieval Europe saw population growth, new towns, universities, technologies and states, as well as crises.'],
    extension: ['Why “feudalism” is contested', 'Historians such as Susan Reynolds argued that “feudalism” was a later construct that lumps together very different arrangements. Many now describe specific relationships instead.'],
    checks: [
      { p: r`A town of 24,000 loses a third of its people to plague. How many die?`, hint: 'Divide by 3.', num: 8000, tol: 0, why: '24,000 / 3 = 8,000.' },
      { p: r`How many years did the Hundred Years’ War actually last (1337–1453)?`, hint: 'Subtract.', num: 116, tol: 0, why: '1,453 − 1,337 = 116 years.' },
    ],
    qs: [
      nq('application', r`How many years passed between Charlemagne’s coronation (800) and Magna Carta (1215)?`, 415, 0, '1,215 − 800 = 415 years.', 'Chronology'),
      nq('application', r`How many years passed between the call for the First Crusade (1095) and the capture of Jerusalem (1099)?`, 4, 0, '1,099 − 1,095 = 4 years.', 'Crusades'),
      nq('application', r`If Europe had 75 million people and the Black Death killed a third, how many million died?`, 25, 0, '75 / 3 = 25 million.', 'Black Death', 'million'),
      mc('concept', 'Why might wages have risen after the Black Death?', [
        ['The labour force shrank sharply while land and work remained', 'Correct: scarcity raised the price of labour.'],
        ['Lords became more generous', 'Lords tried to hold wages down.'],
        ['Population grew', 'It fell.'],
        ['Money was abolished', 'It was not.'],
      ], 'Supply and demand for labour.', 'Economic effects of plague', 1),
      mc('transfer', 'A king needs money for war and must ask his nobles to agree to taxes. What political institution might grow from this?', [
        ['An assembly (parliament) that consents to taxation', 'Correct: English and other parliaments grew this way.'],
        ['An absolute monarchy with no consent', 'The need for consent limits the king.'],
        ['A democracy of all adults', 'Medieval assemblies were for elites.'],
        ['No change', 'Fiscal need often changed institutions.'],
      ], 'Taxation and representation.', 'State-building'),
      mc('interpretation', 'Why do many historians avoid the term “Dark Ages”?', [
        ['It reflects later prejudice and the loss of some sources, not a lack of culture or change', 'Correct: the period had its own achievements.'],
        ['Because there was literally less light', 'It is a metaphor.'],
        ['Because nothing is known about the period', 'Much is known.'],
        ['Because it was a golden age for everyone', 'It had both achievements and hardships.'],
      ], 'Period labels carry judgments.', 'Periodisation', 3),
    ],
  },
  {
    id: 'wh-u4-4-4',
    title: 'Islamic Golden Age',
    core: r`From the eighth to the thirteenth century, the Islamic world from Spain to Central Asia was a centre of learning, trade and urban culture.

**Regional context.** After Muhammad’s death (632), Arab armies conquered lands from Iberia to Central Asia within a century. The Abbasid dynasty took the caliphate in 750 and moved the capital to Baghdad. Cordoba in al-Andalus and Cairo under the Fatimids were rival centres.

**Political systems.** The caliph was the successor to the Prophet as leader of the community. Real power fragmented among regional dynasties (and later Turkic sultans), while the caliph kept religious prestige. Courts of *qadis* applied Islamic law (*sharia*), developed by scholars.

**Economic structures.** A huge free-trade zone linked the Indian Ocean and the Mediterranean. Paper (learned from China, with a mill in Baghdad by the late eighth century), banking instruments such as the *sakk* (cheque), and new crops (sugar, citrus, cotton) spread.

**Social organisation.** Muslims, Christians, Jews and Zoroastrians lived under Islamic rule; non-Muslims as *dhimmi* paid a special tax and had protected but unequal status. Scholars (*ulama*) were a key elite. Slavery existed, and some enslaved soldiers (mamluks) later became rulers.

**Science and technology.** At Baghdad’s House of Wisdom, Greek, Persian and Indian texts were translated and extended. Al-Khwarizmi wrote on algebra (the word comes from his *al-jabr*) and Indian numerals; Ibn al-Haytham studied optics experimentally; Ibn Sina (Avicenna) wrote the *Canon of Medicine* (about 1025), used in Europe for centuries; observatories improved astronomical tables.

**Culture and art.** Mosques, geometric and calligraphic decoration, Persian poetry (Rumi, Omar Khayyam), and *The Thousand and One Nights*.

**Primary sources.** Chronicles (al-Tabari), legal texts, scientific works, travel accounts, and Cairo Geniza documents (letters of Jewish merchants).

**Historical debates.** Did Islamic science decline after the Mongol sack of Baghdad (1258), as older accounts claim? Recent work shows strong science continuing in later centuries, for example at the Maragha and Samarkand observatories.

**Multiple perspectives.** European “Renaissance” narratives often describe Islamic scholars only as preservers of Greek knowledge. They were also original contributors in mathematics, medicine and optics.`,
    terms: [
      ['Caliphate', 'The state led by the caliph, successor of the Prophet as leader of the Muslim community.'],
      ['Abbasids', 'The dynasty that held the caliphate from 750, ruling from Baghdad.'],
      ['House of Wisdom', 'A Baghdad centre of translation and learning.'],
      ['Ulama', 'Muslim religious scholars.'],
      ['Dhimmi', 'Protected non-Muslim subjects under Islamic rule.'],
      ['Algebra', 'From al-jabr, a method of solving equations described by al-Khwarizmi.'],
    ],
    math: [[r`x^2+10x=39\Rightarrow x=3`, 'Al-Khwarizmi’s famous example, solved by completing the square.']],
    example: {
      title: 'Completing the square',
      q: r`Solve $x^2+10x=39$ as al-Khwarizmi did, by completing the square.`,
      a: r`Add $25$ (the square of half of 10) to both sides: $x^2+10x+25=64$, so $(x+5)^2=64$, $x+5=8$ and $x=3$. Al-Khwarizmi explained this with a geometric diagram and accepted only the positive root.`,
    },
    pitfall: ['Islamic scholars only preserved Greek learning for Europe.', 'They translated and also made original advances, in algebra, optics, medicine, astronomy and more.'],
    extension: ['Paper', 'Papermaking reached the Islamic world from China in the eighth century. Cheap paper made books, bureaucracy and scholarship far more affordable than parchment.'],
    checks: [
      { p: r`Solve $x^2+6x=16$ for the positive root.`, hint: 'Add 9 to both sides.', num: 2, tol: 0, why: r`$(x+3)^2=25$, so $x=2$.` },
      { p: r`How many years did the Abbasid caliphate in Baghdad last, from 750 to the Mongol sack in 1258?`, hint: 'Subtract.', num: 508, tol: 0, why: '1,258 − 750 = 508 years.' },
    ],
    qs: [
      nq('application', r`How many years after the Hijra (622) did the Abbasids come to power (750)?`, 128, 0, '750 − 622 = 128 years.', 'Chronology'),
      nq('application', r`Ibn Sina’s Canon was written about 1025. How many years before 1543 (Vesalius’s anatomy) was that?`, 518, 0, '1,543 − 1,025 = 518 years.', 'Transmission of knowledge'),
      nq('application', r`Solve $x^2+4x=21$ for the positive root.`, 3, 0, r`$(x+2)^2=25$, $x=3$.`, 'Algebra'),
      mc('concept', 'Why did translation flourish under the Abbasids?', [
        ['Patrons valued Greek, Persian and Indian knowledge for medicine, astronomy and administration, and paper made books cheaper', 'Correct: practical and intellectual motives combined.'],
        ['The caliphs banned Arabic', 'Arabic was the language of learning.'],
        ['There were no earlier texts', 'There were many.'],
        ['Only religious texts were translated', 'Scientific and philosophical texts were central.'],
      ], 'Patronage, practical needs and technology.', 'Translation movement', 1),
      mc('transfer', 'A merchant in Baghdad pays a supplier in Cairo with a written order on a banker. What does this show?', [
        ['Credit instruments let trade work across great distances without carrying coin', 'Correct: the sakk is an ancestor of the cheque.'],
        ['There was no money', 'Coins were common.'],
        ['Trade was forbidden', 'Trade flourished.'],
        ['Banking began in Europe', 'Such instruments were older in the Islamic world.'],
      ], 'Financial technology.', 'Commerce'),
      mc('interpretation', 'Older histories said Islamic science declined after 1258. What has recent research shown?', [
        ['Important science continued for centuries afterwards, so the decline story was exaggerated', 'Correct: Maragha and Samarkand are examples.'],
        ['All science stopped in 1258', 'It did not.'],
        ['There was never Islamic science', 'There was a great deal.'],
        ['The Mongols destroyed all books everywhere', 'Many centres were untouched.'],
      ], 'Narratives of decline are tested.', 'Historiography', 3),
    ],
  },
  {
    id: 'wh-u4-4-5',
    title: 'Mongol Empire',
    core: r`In the thirteenth century the Mongols created the largest contiguous land empire in history, stretching from Korea to Hungary.

**Regional context.** The Mongols were pastoral nomads of the eastern steppe, skilled horse archers. Temüjin united the tribes and was proclaimed Genghis Khan (“universal ruler”) in 1206; he died in 1227.

**Political systems.** The empire was ruled by Genghis Khan’s descendants and divided into four khanates: the Yuan in China (Kublai Khan ruled all of China from 1279), the Ilkhanate in Persia, the Chagatai Khanate in Central Asia and the Golden Horde in Russia. Mongols ruled through local administrators and were tolerant of religions, valuing loyalty and skill.

**Economic structures.** The Mongols promoted trade, protected merchants and ran a relay postal system (the *yam*) across Eurasia. The resulting security is called the *Pax Mongolica*.

**Social organisation.** A military organisation in units of 10, 100, 1,000 and 10,000 cut across tribal loyalties. Mongol women managed herds and camps and some, such as Sorghaghtani Beki, wielded great political influence.

**Science and technology.** The Mongols moved engineers, artisans and astronomers between regions: Chinese siege engineers served in Persia, and Persian astronomers in China.

**Culture and art.** Persian miniature painting absorbed Chinese influence under the Ilkhans; Rashid al-Din’s *Compendium of Chronicles* was a world history.

**Primary sources.** *The Secret History of the Mongols* (a Mongol account), Persian and Chinese histories, Russian chronicles, and European travellers (William of Rubruck, Marco Polo).

**Historical debates.** How should the conquests’ huge destruction (cities such as Baghdad, sacked in 1258) be weighed against the connections the empire created? Did the Mongol networks help spread the Black Death?

**Multiple perspectives.** To the people of conquered cities the Mongols were catastrophe; to merchants and some religious minorities they brought opportunity. Mongol sources present Genghis Khan as a law-giver. The Mamluks of Egypt defeated the Mongols at Ain Jalut in 1260, ending their advance westwards.`,
    terms: [
      ['Khan', 'A Mongol ruler; Great Khan for the supreme ruler.'],
      ['Khanate', 'A realm ruled by a khan; the empire split into four.'],
      ['Pax Mongolica', 'The relative security of Eurasian trade under Mongol rule.'],
      ['Yam', 'The Mongol relay system of post stations.'],
      ['Steppe', 'The grasslands of Central Eurasia.'],
      ['Decimal army', 'Units of 10, 100, 1,000 and 10,000 soldiers.'],
    ],
    math: [[r`\text{distance per day}=\text{stations}\times\text{spacing}`, 'Relay riders changed horses at stations.']],
    example: {
      title: 'Speed of the yam',
      q: 'Post stations were roughly 40 km apart. A relay of riders covers 8 stations a day. How far does a message travel in a day, and why did this matter?',
      a: '8 × 40 = 320 km a day. Fast communication let the khans control distant provinces and protected the trade that the empire encouraged.',
    },
    pitfall: ['The Mongols only destroyed.', 'They destroyed on a huge scale, and they also built an administration, protected trade and moved people and knowledge across Eurasia.'],
    extension: ['Plague and empire', 'Plague reached the Black Sea in the 1340s along routes that the Mongol world had kept busy. Historians debate how far Mongol networks, rather than other trade, carried it.'],
    checks: [
      { p: r`How many years passed between Genghis Khan’s proclamation (1206) and the sack of Baghdad (1258)?`, hint: 'Subtract.', num: 52, tol: 0, why: '1,258 − 1,206 = 52 years.' },
      { p: r`A tumen is 10,000 soldiers. How many units of 100 does it contain?`, hint: 'Divide.', num: 100, tol: 0, why: '10,000 / 100 = 100.' },
    ],
    qs: [
      nq('application', r`How many years did Genghis Khan rule as khan (1206–1227)?`, 21, 0, '1,227 − 1,206 = 21 years.', 'Chronology'),
      nq('application', r`Kublai ruled all of China from 1279, and the Yuan fell in 1368. How long did Yuan rule over all of China last?`, 89, 0, '1,368 − 1,279 = 89 years.', 'Yuan dynasty'),
      nq('application', r`Messages travel 320 km a day. How many days to cross 4,800 km?`, 15, 0, '4,800 / 320 = 15 days.', 'Communication'),
      mc('concept', 'What was the Pax Mongolica?', [
        ['A period of relatively safe trade and travel across Mongol-ruled Eurasia', 'Correct.'],
        ['A peace treaty with Europe', 'It was not a treaty.'],
        ['The Mongols’ religion', 'The Mongols were religiously tolerant; this was not a religion.'],
        ['A period without any war', 'Wars continued.'],
      ], 'Imperial security and trade.', 'Pax Mongolica', 1),
      mc('transfer', 'A conqueror organises his army into decimal units led by appointed commanders rather than tribal chiefs. Why?', [
        ['To break old tribal loyalties and bind soldiers to the ruler', 'Correct: Genghis Khan did exactly this.'],
        ['To make the army smaller', 'It was about loyalty, not size.'],
        ['Because tribes did not exist', 'They did.'],
        ['To allow soldiers to choose leaders', 'Commanders were appointed.'],
      ], 'Military organisation and state-building.', 'Organisation'),
      mc('interpretation', 'A Persian chronicle describes a Mongol massacre in vivid detail; a Mongol source praises the same campaign. How should a historian proceed?', [
        ['Read each for its author’s viewpoint and look for corroborating evidence such as archaeology and other accounts', 'Correct: perspective shapes every account.'],
        ['Accept the Mongol source as official', 'Official sources are not neutral.'],
        ['Accept the Persian source because it is more detailed', 'Detail is not accuracy.'],
        ['Conclude nothing happened', 'Both point to a real campaign.'],
      ], 'Perspective and corroboration.', 'Sources', 3),
    ],
  },
  {
    id: 'wh-u4-4-6',
    title: 'Global Trade Networks',
    core: r`Before 1500, three great networks linked Afro-Eurasia: the Silk Roads by land, the Indian Ocean by sea, and the trans-Saharan routes. They carried goods, people, religions, technologies and diseases.

**Regional context.** The Silk Roads ran from China through Central Asia to Persia and the Mediterranean. The Indian Ocean network linked East Africa, Arabia, India, Southeast Asia and China, using the monsoon winds. Trans-Saharan routes linked West Africa and the Mediterranean. In the Americas, separate networks moved goods from the Andes to Mesoamerica.

**Political systems.** Empires protected routes (Tang, Abbasid, Mongol), but much trade was managed by merchant communities and port cities such as Malacca, Calicut and Kilwa, whose rulers taxed it.

**Economic structures.** Luxury goods (silk, spices, porcelain, gold) were the most famous, but bulk goods (rice, timber, cotton cloth, horses) mattered too. Monsoon winds blow from the southwest in summer and the northeast in winter, setting the rhythm of sailing.

**Social organisation.** Diaspora communities of merchants (Gujarati, Arab, Jewish, Chinese) lived in foreign ports, intermarried and built trust through kinship and religion.

**Science and technology.** The compass, lateen sails, the dhow and Chinese junks, astronomical navigation, and credit instruments.

**Culture and art.** Buddhism, Islam and Christianity spread along trade routes; port cities mixed languages, foods and arts (Swahili, Malay).

**Primary sources.** Travel accounts by Ibn Battuta and Marco Polo, merchants’ letters (the Cairo Geniza), Chinese records of Zheng He’s voyages (1405–1433), and shipwrecks with their cargoes.

**The Black Death.** Plague travelled along these routes from Central Asia to the Black Sea, the Mediterranean and beyond in the 1340s, killing about a third of Europe’s people (1347–1350) and many in the Middle East and North Africa.

**Historical debates.** Was there a “world system” before European dominance (Janet Abu-Lughod argued for a thirteenth-century one)? Why did Ming China stop Zheng He’s voyages?

**Multiple perspectives.** Europeans arriving in the Indian Ocean in 1497–1498 entered an old, rich system, not an empty sea. African and Asian traders often set the terms of trade.`,
    terms: [
      ['Silk Roads', 'Overland and connected routes linking China with Central Asia, Persia and the Mediterranean.'],
      ['Monsoon', 'Seasonal reversing winds that set sailing seasons in the Indian Ocean.'],
      ['Diaspora', 'A community living away from its homeland.'],
      ['Entrepôt', 'A port where goods are traded and re-exported.'],
      ['Dhow', 'A sailing vessel of the Indian Ocean, often with lateen sails.'],
      ['Zheng He', 'Ming admiral whose fleets sailed to Southeast Asia, India, Arabia and East Africa, 1405–1433.'],
    ],
    math: [[r`\text{voyage days}=\frac{\text{distance}}{\text{speed}}`, 'Sailing times with the monsoon.']],
    example: {
      title: 'Waiting for the wind',
      q: 'A merchant sails from Gujarat to Aden with the northeast monsoon in winter. Why might he stay months in Aden?',
      a: 'He must wait for the winds to reverse (the southwest monsoon in summer) before sailing home. Long stays explain why merchants formed communities in foreign ports, married locally and built networks of trust.',
    },
    pitfall: ['Global trade began when Europeans reached Asia and the Americas.', 'Afro-Eurasian networks were centuries old; Europeans joined and then tried to control them.'],
    extension: ['Zheng He’s fleets', 'Chinese records describe fleets of large ships carrying tens of thousands of men. The exact size of the largest ships is debated; the voyages were stopped for reasons including cost and court politics.'],
    checks: [
      { p: r`Zheng He’s voyages ran from 1405 to 1433. Over how many years?`, hint: 'Subtract.', num: 28, tol: 0, why: '1,433 − 1,405 = 28 years.' },
      { p: r`A ship sails 2,400 km at 120 km a day. How many days?`, hint: 'Divide.', num: 20, tol: 0, why: '2,400 / 120 = 20 days.' },
    ],
    qs: [
      nq('application', r`Suppose pepper costs 1 unit at Calicut and 25 units in Venice. By what factor did its price multiply on the way?`, 25, 0, '25 / 1 = 25 times.', 'Price differences'),
      nq('application', r`A merchant waits 5 months for the monsoon each way and sails 1 month each way. How many months does a round trip take?`, 12, 0, '(5 + 1) × 2 = 12 months.', 'Monsoon rhythm'),
      nq('application', r`How many years passed between the last of Zheng He’s voyages (1433) and the fall of Constantinople (1453)?`, 20, 0, '1,453 − 1,433 = 20 years.', 'Chronology'),
      mc('concept', 'Why did monsoon winds shape Indian Ocean trade?', [
        ['They reverse seasonally, so ships sailed one way in one season and back in the other', 'Correct: the timetable of trade followed the winds.'],
        ['They blow the same way all year', 'They reverse.'],
        ['They made sailing impossible', 'They made it predictable.'],
        ['They only affected the Mediterranean', 'They are Indian Ocean winds.'],
      ], 'Environment sets the rhythm of trade.', 'Monsoons', 1),
      mc('transfer', 'A port city charges low taxes, protects foreign merchants and allows many religions. What is it likely to become?', [
        ['A thriving entrepôt attracting merchants from many regions', 'Correct: Malacca followed this model.'],
        ['An isolated fortress', 'Openness attracts trade.'],
        ['A farming village', 'Trade policy makes it a hub.'],
        ['A place merchants avoid', 'They would come.'],
      ], 'Policy shapes trade hubs.', 'Port cities'),
      mc('interpretation', 'Why is it misleading to say that Vasco da Gama “discovered” the sea route to India?', [
        ['The route and its trade were long known to African, Arab and Asian sailors; a local pilot helped guide him', 'Correct: “discovery” is a European viewpoint.'],
        ['He never reached India', 'He did.'],
        ['India did not trade by sea', 'It traded extensively.'],
        ['The route was discovered by the Mongols', 'Sailors of the Indian Ocean had used it for centuries.'],
      ], 'Whose discovery?', 'Perspective', 3),
    ],
  },
];
