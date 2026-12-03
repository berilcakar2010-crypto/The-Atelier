import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Content note shown on topics about enslavement and mass violence. */
export const WH_SLAVERY_NOTE = r`**Content note.** This topic discusses enslavement, forced migration and violence against millions of people. The figures are estimates built from surviving shipping records; behind each number are individual lives. Take breaks as you need, and read the sources with care.`;

/**
 * World History Units 5–6: early modern transformations, and revolutions
 * and empires. Every date used in a numeric answer is listed and
 * recomputed in docs/verification/world_history_check.py.
 */
export const whC: NoteSpec[] = [
  /* ---------------- Unit 5: Early Modern Transformations ---------------- */
  {
    id: 'wh-u5-5-1',
    title: 'Renaissance',
    core: r`The Renaissance (“rebirth”) was a movement in art, scholarship and education that began in the city-states of Italy in the fourteenth and fifteenth centuries and spread across Europe. It is best understood as one of several cultural flowerings that drew on a shared Mediterranean and Islamic inheritance.

**Regional context.** Italian cities such as Florence, Venice and Milan were rich from banking, cloth and Mediterranean trade with the Ottoman and Mamluk worlds. After the Ottoman conquest of Constantinople in 1453, Greek scholars and manuscripts moved west, adding to texts already transmitted through Arabic translations.

**Political systems.** Republics and princely states competed for prestige; ruling families such as the Medici in Florence used art and learning as political display. The papacy was both a spiritual power and an Italian state.

**Economic structures.** Double-entry bookkeeping, bills of exchange and family banks moved money across Europe. Patronage, the commissioning of works by the wealthy, paid for much of the art.

**Social organisation.** Society recovered slowly from the Black Death (1347–1350), which had killed about a third of Europe’s people and raised the bargaining power of surviving workers. Artists rose from craftsmen in workshops to celebrated individuals, but nearly all were men; women such as Christine de Pizan and later the painter Sofonisba Anguissola worked against the odds.

**Science and technology.** Linear perspective gave painting a geometric basis. Printing with movable metal type, developed by Johannes Gutenberg at Mainz around 1439, made books far cheaper and helped ideas spread. Anatomy advanced through dissection; Vesalius published *On the Fabric of the Human Body* in 1543.

**Culture and art.** Humanism, the study of classical grammar, rhetoric, history and moral philosophy, shaped schools and politics. Painters and sculptors such as Leonardo, Michelangelo and Raphael, and northern artists such as Dürer and van Eyck, built a new visual language.

**Primary sources.** Letters, contracts for paintings, account books, printed books and the works of art themselves. A painting’s contract can tell us who paid, how much, and which colours were demanded.

**Historical debates.** Was there a sharp break with the “Middle Ages”, as nineteenth-century writers such as Jacob Burckhardt argued, or a gradual change with many medieval roots? Many historians now speak of several “renaissances”, including the twelfth-century European one and the Timurid and Ottoman courts’ own cultural flowerings.

**Multiple perspectives.** For most peasants, little changed. Renaissance Europe borrowed from the Islamic world (optics, astronomy, paper and numerals) and traded with Africa and Asia; the movement looks different from Istanbul, Cairo or Samarkand than from Florence.`,
    terms: [
      ['Humanism', 'An educational and scholarly movement centred on classical languages, literature, history and ethics.'],
      ['Patronage', 'Support of artists and scholars by wealthy individuals or institutions.'],
      ['Linear perspective', 'A geometric method of showing depth on a flat surface, with lines meeting at a vanishing point.'],
      ['Movable type', 'Individual letters that can be arranged, inked, printed and reused.'],
      ['Vernacular', 'The everyday spoken language of a region, as opposed to Latin.'],
      ['City-state', 'An independent city that governs its surrounding territory.'],
    ],
    math: [[r`\text{elapsed years}=\text{later year}-\text{earlier year}\ (\text{both CE})`, 'Counting years between two CE dates.']],
    example: {
      title: 'Counting the change in book cost',
      q: 'Suppose a scribe copies 3 pages a day and an early press prints 3,000 page-impressions a day. By what factor has output risen, and what does this imply for ideas?',
      a: '3,000 / 3 = 1,000. Even if the real figures varied, the order of magnitude matters: texts could now exist in hundreds of identical copies, so errors could be corrected, arguments compared and ideas spread faster than authorities could control.',
    },
    pitfall: ['The Renaissance happened everywhere in Europe at once and changed everyone’s life.', 'It began among urban elites in Italy, spread unevenly over two centuries and barely touched most rural people.'],
    extension: ['Many renaissances', 'Compare the Italian Renaissance with the Timurid court at Herat or the Ottoman court in Istanbul: each combined patronage, scholarship and new forms of art.'],
    checks: [
      { p: r`How many years passed between the Ottoman conquest of Constantinople (1453) and the publication of Vesalius’ anatomy (1543)?`, hint: 'Both CE: subtract.', num: 90, tol: 0, why: '1543 − 1453 = 90 years.' },
      { p: r`How many years passed between Gutenberg’s press (taking 1439) and the fall of Constantinople (1453)?`, hint: 'Subtract.', num: 14, tol: 0, why: '1453 − 1439 = 14 years.' },
    ],
    qs: [
      nq('application', r`How many years separate Gutenberg’s press (taking 1439) from Vesalius’ anatomy (1543)?`, 104, 0, '1543 − 1439 = 104 years.', 'Chronology'),
      nq('application', r`The Black Death in Europe ended around 1350. How many years later did Constantinople fall (1453)?`, 103, 0, '1453 − 1350 = 103 years.', 'Chronology'),
      nq('application', r`Suppose a scribe copies 3 pages a day and a press prints 3,000 page-impressions a day. By what factor has daily output risen?`, 1000, 0, '3,000 / 3 = 1,000.', 'Printing'),
      mc('concept', 'Why did the Renaissance begin in the cities of northern and central Italy?', [
        ['They were wealthy from trade and banking, competed for prestige and had access to classical and Byzantine texts', 'Correct: money, rivalry and texts came together there.'],
        ['Italy had no contact with other regions', 'Italy was a hub of Mediterranean trade.'],
        ['The Black Death did not reach Italy', 'It struck Italy severely.'],
        ['Printing was invented in Florence', 'Gutenberg worked in Mainz.'],
      ], 'Cultural movements need wealth, institutions and networks.', 'Causes'),
      mc('transfer', 'A new technology makes copying texts a thousand times cheaper. Which effect is most likely?', [
        ['More people can read and compare the same text, and it becomes harder to suppress ideas', 'Correct: as with printing and later the internet.'],
        ['Reading becomes rarer', 'Cheaper texts encourage reading.'],
        ['Authorities gain total control of ideas', 'Control becomes harder.'],
        ['Handwriting disappears at once', 'Old and new methods coexisted for centuries.'],
      ], 'Communication technology changes who can take part in debate.', 'Printing', 1),
      mc('interpretation', 'A textbook calls the Renaissance “the birth of the modern world”. What is the strongest critique?', [
        ['It overstates the break with the medieval past and ignores the Islamic and Byzantine contributions and other renaissances', 'Correct: continuity and connection are both underplayed.'],
        ['The Renaissance never happened', 'It is a real, documented movement.'],
        ['The Renaissance was entirely religious', 'It was not.'],
        ['Modern historians agree with it completely', 'Many dispute the framing.'],
      ], 'Labels for periods carry arguments.', 'Periodisation', 3),
    ],
  },
  {
    id: 'wh-u5-5-2',
    title: 'Scientific Revolution',
    core: r`The Scientific Revolution is the name historians give to the changes in astronomy, physics, anatomy and method in Europe between about 1543 and 1700. It built on Greek, Islamic and medieval European work, and its new methods later spread worldwide.

**Regional context.** It centred on Italy, England, France, the Netherlands and the German lands, linked by letters, journals and travel. It drew on observations and mathematics from Islamic astronomy (for example the Maragha and Samarkand observatories), and on knowledge gathered through overseas trade and empire.

**Political systems.** Rulers founded academies and observatories for prestige and for practical aims such as navigation. Churches and states both supported and restricted inquiry: Galileo’s trial is the best-known case of conflict.

**Economic structures.** Navigation, mining, gunnery and trade created demand for better instruments, maps and mathematics. Printing allowed results to be shared and checked.

**Social organisation.** Practitioners included university professors, court scholars, craftsmen who built instruments and a few women such as Maria Cunitz and Margaret Cavendish. Learned societies and correspondence networks (a “republic of letters”) set new norms of sharing and testing claims.

**Science and technology.** In 1543 Copernicus published *On the Revolutions of the Heavenly Spheres*, placing the Sun at the centre. Kepler found that planets move in ellipses and that the square of a planet’s period is proportional to the cube of its distance from the Sun. Telescopes and microscopes revealed new worlds. Newton’s *Principia* (1687) united motion on Earth and in the heavens with universal gravitation.

**Culture and art.** Experiment and measurement gained authority over ancient texts. Bacon promoted organised experiment; Descartes stressed mathematical reasoning and doubt.

**Primary sources.** Books, letters, notebooks, instruments and illustrations. Reading them shows how much the new science still mixed with astrology, alchemy and theology; Newton also wrote extensively on alchemy and scripture.

**Historical debates.** Was it a “revolution” at all, or a long evolution? Was it uniquely European? Historians now stress its debts to Islamic and other traditions, the role of artisans, and how science was tied to empire and commerce.

**Multiple perspectives.** Knowledge of plants, medicines and geography often came from Indigenous, African and Asian informants whose names were rarely recorded. Ottoman, Mughal and Chinese scholars engaged with the new astronomy selectively, judging it by their own needs.`,
    terms: [
      ['Heliocentrism', 'The model in which the planets, including Earth, orbit the Sun.'],
      ['Empiricism', 'The view that knowledge comes from observation and experiment.'],
      ['Kepler’s third law', 'The square of a planet’s orbital period is proportional to the cube of its average distance from the Sun.'],
      ['Universal gravitation', 'Newton’s law that every mass attracts every other mass.'],
      ['Republic of letters', 'The international network of scholars who exchanged letters and publications.'],
      ['Paradigm', 'A framework of assumptions and methods shared by a scientific community.'],
    ],
    math: [[r`T^2=a^3\quad(T\ \text{in years},\ a\ \text{in AU})`, 'Kepler’s third law in units of Earth’s year and distance.']],
    example: {
      title: 'Kepler’s law in action',
      q: 'A planet is 4 AU from the Sun. How long is its year?',
      a: r`$T^2 = 4^3 = 64$, so $T = 8$ years. Kepler found the rule by fitting Tycho Brahe’s observations; Newton later showed it follows from gravitation.`,
    },
    pitfall: ['The Scientific Revolution was a clean victory of reason over religion.', 'Most leading figures were religious, many studied alchemy or astrology, and conflicts with churches were real but not constant.'],
    extension: ['Islamic astronomy and Copernicus', 'Some mathematical devices in Copernicus’ models resemble ones used earlier by astronomers at the Maragha observatory; how they travelled is still debated.'],
    checks: [
      { p: r`How many years passed between Copernicus’ book (1543) and Newton’s *Principia* (1687)?`, hint: 'Subtract.', num: 144, tol: 0, why: '1687 − 1543 = 144 years.' },
      { p: r`Using $T^2=a^3$, how many years does a planet 9 AU from the Sun take to orbit?`, hint: r`$9^3=729$.`, num: 27, tol: 0, why: r`$T=\sqrt{729}=27$ years.` },
    ],
    qs: [
      nq('application', r`How many years separate Gutenberg’s press (taking 1439) from Newton’s *Principia* (1687)?`, 248, 0, '1687 − 1439 = 248 years.', 'Chronology'),
      nq('application', r`Mars takes 1.88 years to orbit the Sun. Using $T^2=a^3$, how far is it from the Sun in AU (two decimals)?`, 1.52, 0.01, r`$a = T^{2/3} = 1.88^{2/3} \approx 1.52$ AU.`, 'Kepler', 'AU'),
      nq('application', r`A planet is 16 AU from the Sun. What is its period in years?`, 64, 0, r`$T=\sqrt{16^3}=\sqrt{4096}=64$ years.`, 'Kepler', 'years'),
      mc('concept', 'What made Newton’s *Principia* so important?', [
        ['It explained the motions of falling bodies and planets with the same laws', 'Correct: one physics for Earth and heavens.'],
        ['It first proposed that Earth orbits the Sun', 'That was Copernicus (and earlier Aristarchus).'],
        ['It invented the telescope', 'Telescopes predated it.'],
        ['It ended all religious belief among scientists', 'Newton himself was deeply religious.'],
      ], 'Unification of explanations.', 'Newton'),
      mc('transfer', 'Today a new medicine is accepted only after controlled trials, not because a famous doctor recommends it. Which Scientific Revolution idea does this reflect?', [
        ['Claims are tested by systematic observation and experiment rather than accepted on authority', 'Correct: the empirical method.'],
        ['Ancient authorities are always right', 'The opposite.'],
        ['Only mathematics can produce knowledge', 'Experiment matters too.'],
        ['Knowledge should be kept secret', 'Sharing results was a key norm.'],
      ], 'Methods outlast particular findings.', 'Method'),
      mc('interpretation', 'A historian argues that “the Scientific Revolution was a European achievement alone”. Which evidence most weakens the claim?', [
        ['Copernicus and others used Greek and Islamic astronomy, and naturalists depended on non-European informants', 'Correct: the movement drew on wider networks.'],
        ['Newton was English', 'That does not address debts to others.'],
        ['Telescopes were made in the Netherlands', 'Again only European.'],
        ['Printing helped spread results', 'Irrelevant to the claim.'],
      ], 'Look for evidence of connection.', 'Global science', 3),
    ],
  },
  {
    id: 'wh-u5-5-3',
    title: 'Early Modern Empires',
    core: r`Between about 1450 and 1750 a handful of large land-based empires ruled most of Asia and much of Europe and Africa. They were often richer and more populous than the maritime empires of western Europe.

**Regional context.** The Ottoman Empire (which took Constantinople in 1453) stretched from Hungary to Iraq and Algeria. The Safavid dynasty took power in Iran in 1501; the Mughal Empire was founded in north India in 1526. In East Asia the Ming (1368–1644) and Qing (1644–1912) ruled China, and the Tokugawa shogunate (1603–1868) unified Japan.

**Political systems.** Historians once called the Ottomans, Safavids and Mughals “gunpowder empires” because artillery helped them conquer, but their survival depended on administration: tax surveys, salaried officials, and the co-option of local elites. Ottoman sultans recruited soldiers and officials through the *devshirme*; Mughal emperors ranked nobles in the *mansabdari* system; Qing emperors kept Manchu banners alongside Chinese bureaucrats chosen by examination.

**Economic structures.** Land taxes funded armies and courts. Long-distance trade in silk, cotton textiles, spices, tea and porcelain flourished. Silver from the Americas flowed into China, which required taxes to be paid in silver.

**Social organisation.** Empires ruled many religions and languages. The Ottomans let non-Muslim communities manage their own affairs; the Mughal emperor Akbar promoted religious debate and tolerance; the Safavids made Twelver Shi‘ism the state religion. Tokugawa Japan fixed a hierarchy of samurai, peasants, artisans and merchants.

**Science and technology.** Large observatories, gunpowder weapons, irrigation, shipbuilding and printing (in China and Japan, mostly woodblock). Mughal and Ottoman architects built domes and gardens of great sophistication.

**Culture and art.** The Taj Mahal, Isfahan’s royal square, the Süleymaniye mosque, Persian and Mughal miniature painting, Kabuki and ukiyo-e in Japan, and the novels of Ming China.

**Primary sources.** Court chronicles, tax registers, imperial edicts, travellers’ accounts and memoirs such as Babur’s autobiography.

**Historical debates.** Were these empires “in decline” after 1700, as older European accounts said? Many historians now see adaptation and decentralisation rather than decay, and stress that Asia’s economies stayed large until about 1800.

**Multiple perspectives.** To peasants, empire meant taxes and occasional protection; to religious minorities, it could mean protection or persecution depending on the ruler; to Europeans, these empires were rich trading partners, rivals and models.`,
    terms: [
      ['Gunpowder empire', 'A historians’ label for empires (Ottoman, Safavid, Mughal) whose expansion used firearms and artillery.'],
      ['Devshirme', 'The Ottoman levy of Christian boys trained as soldiers (janissaries) and officials.'],
      ['Mansabdari', 'The Mughal system of ranking officials by the troops they maintained.'],
      ['Shogunate', 'Military government in Japan led by the shogun.'],
      ['Millet', 'An Ottoman term for a self-governing religious community.'],
      ['Silver flows', 'The movement of American and Japanese silver into China and South Asia.'],
    ],
    math: [[r`\text{duration}=\text{end}-\text{start}`, 'Length of a dynasty in years.']],
    example: {
      title: 'Comparing durations',
      q: 'The Ming ruled 1368–1644 and the Qing 1644–1912. Which lasted longer, and by how much?',
      a: 'Ming: 1644 − 1368 = 276 years. Qing: 1912 − 1644 = 268 years. The Ming lasted 8 years longer, but both were among the longest dynasties in Chinese history.',
    },
    pitfall: ['Asian empires were stagnant while Europe advanced.', 'Until about 1800 China and India had the world’s largest economies, and these empires innovated in administration, trade and the arts.'],
    extension: ['The silver cycle', 'Trace one piece of silver from the mines at Potosí to Manila on the Spanish galleons and on to China, where it paid taxes.'],
    checks: [
      { p: r`How many years after the Safavids took power in Iran (1501) was the Mughal Empire founded (1526)?`, hint: 'Subtract.', num: 25, tol: 0, why: '1526 − 1501 = 25 years.' },
      { p: r`The Tokugawa shogunate lasted from 1603 to 1868. For how many years?`, hint: 'Subtract.', num: 265, tol: 0, why: '1868 − 1603 = 265 years.' },
    ],
    qs: [
      nq('application', r`The Ming dynasty ruled from 1368 to 1644. How many years?`, 276, 0, '1644 − 1368 = 276 years.', 'Chronology'),
      nq('application', r`The Qing dynasty ruled from 1644 to 1912. How many years?`, 268, 0, '1912 − 1644 = 268 years.', 'Chronology'),
      nq('application', r`How many years passed between the Ottoman conquest of Constantinople (1453) and the founding of the Mughal Empire (1526)?`, 73, 0, '1526 − 1453 = 73 years.', 'Chronology'),
      mc('concept', 'What kept large early modern empires together for centuries?', [
        ['Effective tax systems and the co-option of local elites and religious communities', 'Correct: administration, not guns alone.'],
        ['Guns alone', 'Conquest needs administration to last.'],
        ['A single shared language', 'They were multilingual.'],
        ['Forced conversion of all subjects', 'Most tolerated diversity to some degree.'],
      ], 'Empires rest on revenue and consent of elites.', 'Imperial rule'),
      mc('transfer', 'A modern state governs many religious groups by letting each run its own family law. Which early modern practice does this resemble?', [
        ['The Ottoman millet system', 'Correct: communal self-administration.'],
        ['The Tokugawa class hierarchy', 'About status, not religion.'],
        ['The Mughal mansabdari ranks', 'About officials.'],
        ['Chinese civil-service examinations', 'About recruitment.'],
      ], 'Legal pluralism has a long history.', 'Comparative institutions'),
      mc('interpretation', 'An older textbook calls the eighteenth-century Ottoman and Mughal empires “decadent”. What is the best historian’s response?', [
        ['The label reflects European imperial assumptions; many changes were adaptation and decentralisation rather than decay', 'Correct: the framing is contested.'],
        ['The label is a neutral fact', 'It is a judgement.'],
        ['Both empires ended in 1700', 'Neither did.'],
        ['They had no contact with Europe', 'They traded and fought with Europeans.'],
      ], 'Words like “decline” need evidence and a standpoint.', 'Decline debate', 3),
    ],
  },
  {
    id: 'wh-u5-5-4',
    title: 'Colonialism',
    safety: WH_SLAVERY_NOTE,
    core: r`From the late fifteenth century, Portuguese, Spanish and later Dutch, English and French ships linked the Atlantic, Indian and Pacific oceans. Conquest, colonisation and the Atlantic slave trade transformed four continents.

**Regional context.** Columbus reached the Caribbean in 1492; the Treaty of Tordesillas (1494) divided the non-European world between Spain and Portugal on paper; Vasco da Gama’s first voyage (1497–1499) reached India by sea. In the Americas, powerful states such as the Mexica (whose capital Tenochtitlan was founded in 1325) and the Inca were conquered by small Spanish forces allied with many Indigenous peoples and aided by epidemics.

**Political systems.** Spain ruled through viceroyalties and the Council of the Indies; Portugal built fortified trading posts in Africa and Asia; chartered companies such as the Dutch and English East India Companies combined trade, war and government.

**Economic structures.** The Columbian Exchange moved crops, animals and diseases between hemispheres: maize, potatoes and cassava to Afro-Eurasia; horses, cattle, wheat and sugar cane to the Americas. Silver from Potosí and Zacatecas financed global trade. Plantations producing sugar, tobacco and later cotton depended on enslaved Africans.

**Social organisation.** Indigenous populations collapsed from smallpox, measles, war and forced labour. Colonial societies were built on hierarchies of race and birth. The transatlantic slave trade carried about 12.5 million Africans from Africa between the sixteenth and nineteenth centuries; about 10.7 million survived the Middle Passage to arrive in the Americas.

**Science and technology.** Ocean-going ships, the magnetic compass, better maps and navigational instruments; Indigenous knowledge of plants, medicine and the land was taken up, often without credit.

**Culture and art.** New mixed cultures formed: Afro-Caribbean religions, Creole languages, baroque churches built by Indigenous craftsmen, and music that combined African, European and Indigenous traditions.

**Primary sources.** Conquistadors’ letters, Indigenous codices and accounts (such as those collected after the conquest of Mexico), ship registers and records of enslaved people, petitions, and testimonies such as Olaudah Equiano’s autobiography (1789).

**Historical debates.** How much did disease rather than conquest cause the population collapse? How central were slavery and colonies to Europe’s later wealth (the debate around Eric Williams)? Should we speak of “discovery”, “encounter” or “invasion”?

**Multiple perspectives.** For Europeans the voyages meant wealth and new knowledge; for Indigenous Americans, catastrophe and also resistance and adaptation; for Africans, the trade meant the loss of millions of people, while some African states profited and others were destroyed by it.`,
    terms: [
      ['Columbian Exchange', 'The transfer of plants, animals, people and diseases between the Eastern and Western Hemispheres after 1492.'],
      ['Middle Passage', 'The forced voyage of enslaved Africans across the Atlantic.'],
      ['Encomienda', 'A Spanish grant of the right to Indigenous labour and tribute.'],
      ['Chartered company', 'A private company granted a state monopoly and powers of war and government.'],
      ['Plantation', 'A large farm producing a cash crop with forced or cheap labour.'],
      ['Creolisation', 'The formation of new cultures and languages from mixed origins.'],
    ],
    math: [[r`\text{loss share}=\frac{\text{embarked}-\text{disembarked}}{\text{embarked}}`, 'Share of enslaved people who died during the crossing, as recorded.']],
    example: {
      title: 'Reading slave-trade estimates',
      q: 'Database estimates give 12,521,339 people embarked and 10,702,652 disembarked. How many died at sea, and what share was that?',
      a: '12,521,339 − 10,702,652 = 1,818,687 people, about 14.5% of those embarked. These counts come from surviving ship records and statistical estimation; they leave out deaths during capture, marches to the coast and the first years in the Americas, so the true human cost was higher.',
    },
    pitfall: ['European conquest of the Americas was rapid because of European superiority alone.', 'Epidemics, Indigenous allies and divisions among Indigenous states were decisive; resistance continued for centuries.'],
    extension: ['Counting the uncountable', 'The Trans-Atlantic Slave Trade Database rebuilds voyages from port, insurance and naval records. Consider what such records can and cannot tell us about individual lives.'],
    checks: [
      { p: r`Taking the estimates 12,521,339 embarked and 10,702,652 disembarked, how many millions of people died during the crossing (one decimal)?`, hint: 'Subtract, then divide by one million.', num: 1.8, tol: 0.05, why: '12,521,339 − 10,702,652 = 1,818,687 ≈ 1.8 million.' },
      { p: r`How many years after Columbus’ first voyage (1492) was the Treaty of Tordesillas signed (1494)?`, hint: 'Subtract.', num: 2, tol: 0, why: '1494 − 1492 = 2 years.' },
    ],
    qs: [
      nq('application', r`With 12,521,339 embarked and 10,702,652 disembarked, what percentage of those embarked died at sea (one decimal)?`, 14.5, 0.1, '1,818,687 / 12,521,339 ≈ 0.145, so about 14.5%.', 'Slave trade', '%'),
      nq('application', r`Tenochtitlan was founded in 1325. How many years later did Columbus reach the Caribbean (1492)?`, 167, 0, '1492 − 1325 = 167 years.', 'Chronology'),
      nq('application', r`How many years after Columbus’ first voyage (1492) did Vasco da Gama’s first voyage set out (1497)?`, 5, 0, '1497 − 1492 = 5 years.', 'Chronology'),
      mc('concept', 'What was the single largest cause of Indigenous population collapse in the Americas after 1492?', [
        ['Epidemic diseases such as smallpox, to which Indigenous people had no prior exposure, worsened by war and forced labour', 'Correct: disease combined with violence.'],
        ['Emigration to Europe', 'Very few went to Europe.'],
        ['Famine caused by European crops', 'Not the main cause.'],
        ['Volcanic eruptions', 'Not relevant.'],
      ], 'Biological and political causes interact.', 'Population collapse'),
      mc('transfer', 'A crop from one continent becomes a staple on another and supports population growth there. Which example fits the Columbian Exchange?', [
        ['Maize and cassava spreading in Africa, or potatoes in Europe', 'Correct: American crops fed Afro-Eurasia.'],
        ['Rice spreading in China', 'Rice was native to Asia.'],
        ['Wheat in the Fertile Crescent', 'Native there.'],
        ['Tea in China', 'Native there.'],
      ], 'Recognise exchanges between hemispheres.', 'Columbian Exchange'),
      mc('interpretation', 'A conquistador’s letter claims a small Spanish force defeated an empire by courage alone. How should a historian read it?', [
        ['As a self-serving account written to win royal favour, to be corroborated with Indigenous sources and evidence of allies and disease', 'Correct: consider author, purpose and audience.'],
        ['As a complete and neutral record', 'It has a clear purpose.'],
        ['As fiction to be ignored', 'It is valuable evidence when read critically.'],
        ['As proof that disease played no role', 'Silence is not evidence of absence.'],
      ], 'Source criticism: author, purpose, audience.', 'Sources', 3),
    ],
  },
  {
    id: 'wh-u5-5-5',
    title: 'Enlightenment',
    core: r`The Enlightenment was an eighteenth-century movement of writers and thinkers who argued that reason, evidence and debate should guide politics, religion and society. Its ideas fed revolutions, and its limits fed criticism that continues today.

**Regional context.** Its centres were Paris, Edinburgh, London, Amsterdam, Berlin and Philadelphia, but readers and critics were found from Naples to Russia and the Americas. Coffee houses, salons, academies and the printing trade carried its ideas.

**Political systems.** John Locke’s *Two Treatises of Government* (1689) argued that government rests on the consent of the governed and must protect life, liberty and property. Montesquieu’s *The Spirit of the Laws* (1748) praised the separation of powers. Rousseau’s *The Social Contract* (1762) located sovereignty in the “general will” of the people. Some monarchs (“enlightened absolutists”) such as Frederick II of Prussia and Catherine II of Russia adopted reforms without giving up power.

**Economic structures.** Adam Smith and the French physiocrats criticised mercantilism and argued for freer trade. The expanding consumer economy of coffee, sugar, tea and printed goods, much of it built on slavery and colonies, paid for the cafés and books.

**Social organisation.** Salons, often hosted by women, brought nobles, writers and scientists together. Mary Wollstonecraft’s *A Vindication of the Rights of Woman* (1792) argued that women’s apparent inferiority came from denied education.

**Science and technology.** Newton’s *Principia* (1687) inspired the hope that society, too, followed knowable laws. Diderot and d’Alembert’s *Encyclopédie* (1751–1772) set out the sciences and crafts in many volumes.

**Culture and art.** Satire (Voltaire), the novel, and new ideas of religious toleration; Kant’s essay *What Is Enlightenment?* answered: “Dare to know.”

**Primary sources.** Treatises, pamphlets, letters, encyclopedia articles, salon records and newspapers. Many texts were censored, published anonymously or abroad.

**Historical debates.** Was there one Enlightenment or many (radical, moderate, Scottish, Catholic)? Did its universal language of rights include enslaved and colonised people, or was it used to justify racial hierarchies? Both are documented: some thinkers condemned slavery while others theorised race.

**Multiple perspectives.** Enslaved revolutionaries in Haiti used the language of rights against their masters. Thinkers outside Europe, from Ottoman reformers to Confucian scholars, debated reason and reform in their own traditions. Women and the poor pressed claims that most philosophers had not intended.`,
    terms: [
      ['Social contract', 'The idea that legitimate government rests on an agreement among the governed.'],
      ['Separation of powers', 'Dividing legislative, executive and judicial power to prevent tyranny.'],
      ['Natural rights', 'Rights held by all people by nature, not granted by rulers.'],
      ['Enlightened absolutism', 'Rule by monarchs who kept absolute power while adopting reforms.'],
      ['Salon', 'A regular gathering in a private home for conversation on ideas.'],
      ['Toleration', 'Allowing beliefs and worship one disagrees with.'],
    ],
    math: [[r`\Delta t=t_2-t_1`, 'Time between two publications.']],
    example: {
      title: 'Ideas and their afterlives',
      q: 'Locke’s *Two Treatises* appeared in 1689 and the storming of the Bastille came in 1789. How far apart are they, and what does this tell us about ideas and events?',
      a: '1789 − 1689 = 100 years. Ideas do not cause revolutions directly; they become available as tools when economic and political crises give people reasons to use them.',
    },
    pitfall: ['Enlightenment thinkers all agreed and all supported democracy.', 'They disagreed sharply; many favoured reforming monarchy, and few extended rights to women, the poor or enslaved people.'],
    extension: ['Rights beyond Europe', 'Compare the 1789 Declaration of the Rights of Man with the demands of the Haitian revolutionaries a few years later.'],
    checks: [
      { p: r`How many years passed between Locke’s *Two Treatises* (1689) and Rousseau’s *Social Contract* (1762)?`, hint: 'Subtract.', num: 73, tol: 0, why: '1762 − 1689 = 73 years.' },
      { p: r`The *Encyclopédie* was published from 1751 to 1772. Over how many years?`, hint: 'Subtract.', num: 21, tol: 0, why: '1772 − 1751 = 21 years.' },
    ],
    qs: [
      nq('application', r`How many years separate Rousseau’s *Social Contract* (1762) and Wollstonecraft’s *Vindication* (1792)?`, 30, 0, '1792 − 1762 = 30 years.', 'Chronology'),
      nq('application', r`How many years separate Locke’s *Two Treatises* (1689) and Montesquieu’s *Spirit of the Laws* (1748)?`, 59, 0, '1748 − 1689 = 59 years.', 'Chronology'),
      nq('application', r`How many years after *The Social Contract* (1762) was the Bastille stormed (1789)?`, 27, 0, '1789 − 1762 = 27 years.', 'Chronology'),
      mc('concept', 'What was Montesquieu’s main political idea?', [
        ['Dividing power among legislature, executive and judiciary protects liberty', 'Correct: separation of powers.'],
        ['Rule by the general will', 'That is Rousseau.'],
        ['Government by consent to protect property', 'That is Locke.'],
        ['Women deserve equal education', 'That is Wollstonecraft.'],
      ], 'Match thinkers to arguments.', 'Political theory'),
      mc('transfer', 'A constitution lets courts strike down laws passed by parliament. Which Enlightenment idea underlies this?', [
        ['Separation of powers and checks and balances', 'Correct: each branch limits the others.'],
        ['Divine right of kings', 'The opposite.'],
        ['Mercantilism', 'An economic theory.'],
        ['Enlightened absolutism', 'Concentrates power.'],
      ], 'Ideas become institutions.', 'Institutions'),
      mc('interpretation', 'A critic says “the Enlightenment’s talk of universal rights was hypocritical, since many of its thinkers accepted slavery.” What is the most balanced judgement?', [
        ['The contradiction was real, but the same universal language was later used by enslaved people and women to claim rights', 'Correct: both the limits and the uses are documented.'],
        ['The criticism is false: no Enlightenment writer accepted slavery', 'Some did.'],
        ['The Enlightenment had no influence on rights', 'It clearly did.'],
        ['Hypocrisy makes the ideas worthless', 'Ideas can outrun their authors.'],
      ], 'Hold limits and legacies together.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 6: Revolutions and Empires ---------------- */
  {
    id: 'wh-u6-6-1',
    title: 'Industrial Revolution',
    core: r`The Industrial Revolution was the shift, beginning in Britain in the late eighteenth century, from hand production to machines powered by water, then coal and steam. For the first time in history, output per person began to grow steadily, year after year.

**Regional context.** Britain had accessible coal, a large textile trade, colonial markets and raw cotton grown by enslaved people in the Americas. Industrialisation spread to Belgium, France, the German states and the United States, then to Japan and Russia late in the century. India’s hand-made cotton industry, once the world’s largest exporter of cloth, was undercut by British machine-made textiles and colonial policy.

**Political systems.** States protected property and patents, built canals and railways, and fought for markets. Workers’ demands for votes, unions and laws on child labour and hours slowly reshaped politics.

**Economic structures.** The factory system concentrated workers and machines. Railways, beginning with lines such as the Stockton and Darlington (1825), cut transport costs. Capital was raised through banks and joint-stock companies. Growth was slow by modern standards, about 1–2% a year, but compounding made it transformative.

**Social organisation.** People moved from villages to fast-growing industrial towns with crowded housing and disease. Women and children worked in mills and mines. A new working class and middle class formed, with new ideologies: liberalism, socialism and Marxism.

**Science and technology.** Spinning and weaving machines, improved steam engines, iron and later steel production, the telegraph and chemistry. Many early inventors were craftsmen rather than scientists.

**Culture and art.** Novels by Dickens and Gaskell, Romantic poetry critical of the machine, photography, and new leisure such as seaside holidays and football.

**Primary sources.** Parliamentary inquiries, factory inspectors’ reports, workers’ testimonies, census data, wage and price series, and company records.

**Historical debates.** Why Britain? High wages and cheap coal (Robert Allen), colonial resources and access to the New World (Kenneth Pomeranz’s “Great Divergence”), or institutions and culture (Joel Mokyr)? Did living standards for workers fall before they rose?

**Multiple perspectives.** For enslaved people on cotton plantations, industrial demand meant more forced labour. For Indian weavers, it meant ruin. For factory children, long hours and danger; for their grandchildren, often higher wages and longer lives.`,
    terms: [
      ['Factory system', 'Production in large buildings where workers tend powered machines under supervision.'],
      ['Steam engine', 'A machine that turns heat from burning fuel into mechanical work.'],
      ['Compound growth', 'Growth in which each year’s increase is a percentage of the previous year’s total.'],
      ['Great Divergence', 'The widening gap in wealth between western Europe and other regions after about 1800.'],
      ['Proletariat', 'In Marxist terms, the class who sell their labour for wages.'],
      ['Urbanisation', 'The growth of the share of people living in towns and cities.'],
    ],
    math: [
      [r`X_t=X_0(1+g)^t`, 'Compound growth over t years at rate g.'],
      [r`t_{\text{double}}\approx\frac{70}{100g}`, 'The rule of 70 for the doubling time.'],
    ],
    example: {
      title: 'Why 1–2% a year is a revolution',
      q: 'If output per person grows 1% a year for 70 years, by what factor does it rise? What if growth were 0.1% a year?',
      a: r`$1.01^{70}\approx 2.01$, so output per person roughly doubles in a lifetime. At 0.1% a year, $1.001^{70}\approx 1.07$, barely noticeable. Sustained modest growth, compounded, separates the industrial world from all earlier societies.`,
    },
    pitfall: ['The Industrial Revolution was a sudden event around 1800.', 'It was a long, uneven process over more than a century, and growth in its first decades was modest.'],
    extension: ['The Great Divergence debate', 'Compare the Yangzi delta and England around 1750: both were commercial and productive, so what made the difference?'],
    checks: [
      { p: r`Using the rule of 70, how many years does it take an economy growing 2% a year to double?`, hint: '70 / 2.', num: 35, tol: 0, why: '70 / 2 = 35 years.' },
      { p: r`A population grows 1.5% a year for 100 years. By what factor does it grow (two decimals)?`, hint: r`Compute $1.015^{100}$.`, num: 4.43, tol: 0.01, why: r`$1.015^{100}\approx 4.43$.` },
    ],
    qs: [
      nq('application', r`How many years passed between the opening of the Stockton and Darlington Railway (1825) and the opening of the Suez Canal (1869)?`, 44, 0, '1869 − 1825 = 44 years.', 'Chronology'),
      nq('application', r`Suppose spinning a batch of cotton took 50,000 operator-hours by hand and 300 by machine. By what factor did productivity rise (one decimal)?`, 166.7, 0.1, '50,000 / 300 ≈ 166.7.', 'Productivity'),
      nq('application', r`Output per person grows 1% a year for 70 years. By what factor does it rise (two decimals)?`, 2.01, 0.01, r`$1.01^{70}\approx 2.01$.`, 'Growth'),
      mc('concept', 'Why did steam power matter so much more than water power in the long run?', [
        ['Factories could be built anywhere coal could reach, including in cities and ports, and power could keep growing', 'Correct: steam freed industry from rivers.'],
        ['Steam was cheaper than water from the start', 'Water was often cheaper at first.'],
        ['Water mills did not exist before 1800', 'They were ancient.'],
        ['Steam engines needed no fuel', 'They burned coal.'],
      ], 'Energy sources shape where and how industry grows.', 'Energy'),
      mc('transfer', 'A country’s economy grows 3% a year, another’s 1%. Over 50 years, what happens?', [
        ['The first becomes about 2.7 times larger relative to the second, because small differences compound', 'Correct: $(1.03/1.01)^{50}\approx 2.7$.'],
        ['They stay about the same', 'Compounding magnifies the gap.'],
        ['The second catches up automatically', 'Not without faster growth.'],
        ['The difference is 2% after 50 years', 'Rates compound, not add.'],
      ], 'Compound growth explains divergence.', 'Growth'),
      mc('interpretation', 'A parliamentary report of the 1830s describes terrible conditions for child workers. A mill owner’s pamphlet says children were well treated. How should a historian proceed?', [
        ['Consider each author’s purpose, compare with wage, health and census data and with workers’ own testimony', 'Correct: corroborate sources with different biases.'],
        ['Trust the mill owner, who knew the mills', 'He had an interest.'],
        ['Trust the report entirely', 'Reformers also selected evidence.'],
        ['Ignore both', 'Both are useful evidence.'],
      ], 'Corroboration across perspectives.', 'Sources', 3),
    ],
  },
  {
    id: 'wh-u6-6-2',
    title: 'Modern Political Revolutions',
    core: r`Between 1775 and 1825 a wave of revolutions in the Atlantic world overthrew monarchies and colonial rule and claimed that sovereignty belonged to the people. The revolutions in British North America, France, Haiti and Spanish and Portuguese America were linked by ideas, trade, war and people.

**Regional context.** The thirteen colonies declared independence on 4 July 1776. In France the storming of the Bastille on 14 July 1789 marked the start of revolution. In Saint-Domingue (Haiti), the richest sugar colony in the world, enslaved people rose in 1791; Haiti declared independence on 1 January 1804. Napoleon’s invasion of Spain weakened Spanish rule in America; Mexico won independence in 1821 and Brazil declared independence on 7 September 1822.

**Political systems.** Revolutionaries wrote constitutions, declarations of rights and republics. France moved from constitutional monarchy to republic, Terror, Directory and Napoleon, who crowned himself emperor in 1804 and was finally defeated at Waterloo on 18 June 1815.

**Economic structures.** War debts and taxation triggered crises in Britain’s colonies and in France. Haiti’s revolution destroyed the plantation economy that had produced much of the world’s sugar and coffee.

**Social organisation.** Revolutions abolished aristocratic privileges in France and slavery in Haiti; elsewhere, slavery continued, women were excluded from citizenship (despite claims such as Olympe de Gouges’ *Declaration of the Rights of Woman*, 1791), and creole elites kept power over Indigenous and mixed-race majorities.

**Science and technology.** The metric system came out of revolutionary France; mass conscription and new military organisation changed warfare.

**Culture and art.** Revolutionary festivals, newspapers, songs and symbols (the Marseillaise, the tricolour), and neoclassical painting. Nationalism grew from the idea of a sovereign people.

**Primary sources.** The Declaration of Independence, the Declaration of the Rights of Man and of the Citizen (1789), the Haitian Declaration of Independence, letters of Toussaint Louverture and Simón Bolívar, cahiers de doléances (lists of grievances) and newspapers.

**Historical debates.** Were these revolutions driven by ideas, by class conflict or by state bankruptcy? Was the Haitian Revolution, long ignored in Western narratives, the most radical of all, since it abolished slavery and colonial rule together?

**Multiple perspectives.** For enslaved Haitians, revolution meant freedom; for French planters, ruin; for Indigenous peoples in the United States and Latin America, independence often meant more land loss. The 1848 revolutions across Europe showed the ideas still spreading a generation later.`,
    terms: [
      ['Popular sovereignty', 'The principle that political authority comes from the people.'],
      ['Republic', 'A state without a monarch, governed by elected representatives.'],
      ['Ancien régime', 'The social and political order of France before 1789.'],
      ['Creole', 'In Spanish America, a person of European descent born in the colonies.'],
      ['Nationalism', 'The belief that a nation should have its own state.'],
      ['Atlantic Revolutions', 'The linked revolutions around the Atlantic between about 1775 and 1825.'],
    ],
    math: [[r`\Delta t=t_2-t_1`, 'Time between revolutionary events.']],
    example: {
      title: 'A chain of revolutions',
      q: 'Order these events and give the gaps: Bastille (1789), US independence declared (1776), Haiti independent (1804), Mexico independent (1821).',
      a: '1776 → 1789 (13 years) → 1804 (15 years) → 1821 (17 years). Each revolution was shaped by the last: French officers fought in America, Haitians used French revolutionary language, and Napoleon’s wars opened the door to Latin American independence.',
    },
    pitfall: ['The American and French revolutions were the only important ones.', 'The Haitian and Latin American revolutions were equally significant, and Haiti’s was the first to end slavery and colonial rule together.'],
    extension: ['Silencing the past', 'Michel-Rolph Trouillot argued that the Haitian Revolution was “unthinkable” to contemporaries and was long left out of histories. Why might that be?'],
    checks: [
      { p: r`The Haitian Revolution began in 1791 and Haiti declared independence in 1804. How many years?`, hint: 'Subtract.', num: 13, tol: 0, why: '1804 − 1791 = 13 years.' },
      { p: r`Napoleon crowned himself emperor in 1804 and was defeated at Waterloo in 1815. How many years?`, hint: 'Subtract.', num: 11, tol: 0, why: '1815 − 1804 = 11 years.' },
    ],
    qs: [
      nq('application', r`How many years passed between the US Declaration of Independence (1776) and Mexico’s independence (1821)?`, 45, 0, '1821 − 1776 = 45 years.', 'Chronology'),
      nq('application', r`How many years passed between the storming of the Bastille (1789) and the European revolutions of 1848?`, 59, 0, '1848 − 1789 = 59 years.', 'Chronology'),
      nq('application', r`How many years after the US declared independence (1776) did Haiti declare independence (1804)?`, 28, 0, '1804 − 1776 = 28 years.', 'Chronology'),
      mc('concept', 'What made the Haitian Revolution distinctive among the Atlantic revolutions?', [
        ['Enslaved people overthrew slavery and colonial rule together and founded an independent state', 'Correct: a social and national revolution at once.'],
        ['It restored a monarchy', 'It created an independent state.'],
        ['It was the first to declare independence in the Americas', 'The United States was first.'],
        ['It was led by European aristocrats', 'It was led by formerly enslaved people.'],
      ], 'Compare revolutions by who gained freedom.', 'Haiti'),
      mc('transfer', 'A government faces bankruptcy, raises taxes on people who have no say in politics, and they demand representation. Which revolution does this pattern most resemble at its start?', [
        ['The French Revolution (and the American one, with its “no taxation without representation”)', 'Correct: fiscal crisis plus exclusion from power.'],
        ['The Haitian Revolution', 'Began as a slave uprising.'],
        ['The Industrial Revolution', 'Not a political revolution.'],
        ['The Meiji Restoration', 'A different pattern.'],
      ], 'Fiscal crises can open political ones.', 'Causes'),
      mc('interpretation', 'Why might the Haitian Revolution have been left out of many nineteenth- and twentieth-century Western textbooks?', [
        ['Because it challenged beliefs about race and slavery held by the societies writing those textbooks', 'Correct: silences reflect power.'],
        ['Because there are no sources', 'Many sources exist.'],
        ['Because it was unimportant', 'It shook the Atlantic world.'],
        ['Because it happened outside the Atlantic', 'It was in the Caribbean.'],
      ], 'Whose history gets told is itself historical.', 'Silences', 3),
    ],
  },
  {
    id: 'wh-u6-6-3',
    title: 'Imperialism',
    core: r`In the nineteenth century, industrial powers built empires on a new scale. Steamships, railways, telegraphs, quinine and machine guns let Britain, France, Germany, Belgium, Italy, Russia, the United States and Japan conquer or dominate most of Africa and much of Asia.

**Regional context.** In India, after the rebellion of 1857, the British Crown took over rule from the East India Company. China was forced open by the First Opium War (1839–1842) and later conflicts. In Africa, European powers met at the Berlin Conference (1884–1885) to set rules for claiming territory, and within a generation almost the whole continent was partitioned. Japan, after the Meiji Restoration of 1868, industrialised rapidly and became an imperial power itself.

**Political systems.** Direct rule (European officials governing), indirect rule (through local chiefs and princes), settler colonies (Algeria, South Africa, Kenya) and informal empire through treaties and debt (China, the Ottoman Empire, Egypt).

**Economic structures.** Colonies supplied raw materials (cotton, rubber, palm oil, minerals) and bought manufactured goods. The Suez Canal (1869) cut the sea route from Europe to Asia. Forced labour, such as in King Leopold II’s Congo Free State, caused mass death.

**Social organisation.** Racial hierarchies were written into law. Missionaries founded schools and churches; Western-educated elites later led nationalist movements. Famines in India and China were worsened by colonial policies and markets.

**Science and technology.** Steamships and telegraphs linked empires; quinine reduced European deaths from malaria; the machine gun gave small forces overwhelming firepower. “Scientific racism” claimed to rank peoples.

**Culture and art.** Imperial exhibitions, adventure novels, and “Orientalist” painting shaped how Europeans saw others. Colonised writers and artists answered back.

**Primary sources.** Treaties, maps, colonial reports, missionary letters, photographs, petitions, oral histories and newspapers in many languages.

**Historical debates.** Was imperialism driven by economics (markets, investment: Hobson, Lenin), by strategic rivalry, by nationalism and prestige, or by men “on the spot”? Did empire make Europe rich, or cost more than it earned?

**Multiple perspectives.** Resistance was everywhere: Ethiopia defeated Italy at Adwa in 1896 and kept its independence; the Maji Maji and Herero revolts were crushed with great violence. Some local elites collaborated for advantage. For colonised peoples, empire meant loss of land and sovereignty, but also new ideas they turned against their rulers.`,
    terms: [
      ['New Imperialism', 'The rapid expansion of European, American and Japanese empires from about 1870 to 1914.'],
      ['Indirect rule', 'Colonial government through existing local rulers.'],
      ['Scramble for Africa', 'The partition of Africa among European powers in the late nineteenth century.'],
      ['Unequal treaty', 'A treaty imposed by force that gives one side special rights.'],
      ['Settler colonialism', 'Colonialism in which settlers take land and aim to stay permanently.'],
      ['Social Darwinism', 'The misuse of evolutionary ideas to justify domination of some peoples by others.'],
    ],
    math: [[r`\Delta t=t_2-t_1`, 'Time between events.']],
    example: {
      title: 'How fast was the Scramble?',
      q: 'The Berlin Conference opened in 1884; Ethiopia defeated Italy at Adwa in 1896. What does the gap show?',
      a: '1896 − 1884 = 12 years. Within a dozen years most of Africa had been claimed, but Adwa showed that a well-organised African state with modern weapons could defeat a European army and keep its independence.',
    },
    pitfall: ['Africans and Asians passively accepted colonial rule.', 'Resistance was constant, from wars and revolts to strikes, religious movements and everyday non-cooperation; some states, such as Ethiopia, kept their independence.'],
    extension: ['Japan as empire', 'Japan, threatened by Western powers, industrialised after 1868 and then built its own empire in Taiwan and Korea. Compare its methods and justifications with Europe’s.'],
    checks: [
      { p: r`How many years after the Indian rebellion of 1857 did the Berlin Conference open (1884)?`, hint: 'Subtract.', num: 27, tol: 0, why: '1884 − 1857 = 27 years.' },
      { p: r`The First Opium War lasted from 1839 to 1842. How many years?`, hint: 'Subtract.', num: 3, tol: 0, why: '1842 − 1839 = 3 years.' },
    ],
    qs: [
      nq('application', r`How many years passed between the Berlin Conference (1884) and the Battle of Adwa (1896)?`, 12, 0, '1896 − 1884 = 12 years.', 'Chronology'),
      nq('application', r`How many years passed between the start of the First Opium War (1839) and the opening of the Suez Canal (1869)?`, 30, 0, '1869 − 1839 = 30 years.', 'Chronology'),
      nq('application', r`Suppose a map shows a European power controlling 10% of a region in one year and 90% thirty years later. By how many percentage points did control grow per year on average?`, 2.67, 0.01, '(90 − 10) / 30 ≈ 2.67 percentage points a year.', 'Rates'),
      mc('concept', 'Which technologies most enabled the rapid conquest of Africa after 1870?', [
        ['Steamships, quinine against malaria, and the machine gun', 'Correct: mobility, survival and firepower.'],
        ['The printing press', 'Much older and not decisive.'],
        ['Aircraft', 'Came later.'],
        ['The compass', 'Far older.'],
      ], 'Technology and empire.', 'Tools of empire'),
      mc('transfer', 'A powerful state controls another country’s trade and finances through loans and treaties without formally annexing it. What is this called?', [
        ['Informal empire', 'Correct: domination without formal rule.'],
        ['Settler colonialism', 'Involves settlement.'],
        ['Direct rule', 'Formal administration.'],
        ['Mercantilism', 'An economic doctrine.'],
      ], 'Empire takes many forms.', 'Forms of empire'),
      mc('interpretation', 'Lenin argued imperialism was driven by capitalists seeking investment outlets. Which evidence would most challenge this?', [
        ['Much European capital went to other industrial countries and the Americas rather than to new African colonies', 'Correct: investment patterns did not match the conquests.'],
        ['European states fought wars in Africa', 'Consistent with many theories.'],
        ['Colonies exported raw materials', 'Consistent with economic motives.'],
        ['Missionaries went to Africa', 'Neither confirms nor refutes.'],
      ], 'Test theories against data.', 'Theories of imperialism', 3),
    ],
  },
];
