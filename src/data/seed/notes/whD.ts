import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/** Content note shown on topics about genocide and mass killing. */
export const WH_ATROCITY_NOTE = r`**Content note.** This topic discusses war, genocide and the mass killing of civilians, including the Holocaust. The numbers are estimates from records, censuses and survivor testimony; each one stands for individual people. Take breaks as you need. If you want to learn more, survivor testimonies and memorial museums present this history with care.`;

/**
 * World History Units 7–8: the world wars and the contemporary world.
 * Every date used in a numeric answer is listed and recomputed in
 * docs/verification/world_history_check.py.
 */
export const whD: NoteSpec[] = [
  /* ---------------- Unit 7: The World Wars ---------------- */
  {
    id: 'wh-u7-7-1',
    title: 'World War I',
    core: r`The First World War (1914–1918) began as a European conflict and became a global one, fought in Europe, the Middle East, Africa, Asia and on the oceans, by armies drawn from every inhabited continent.

**Regional context.** On 28 June 1914 a Bosnian Serb nationalist, Gavrilo Princip, assassinated Archduke Franz Ferdinand of Austria-Hungary in Sarajevo. Within weeks the alliance system drew in Russia, Germany, France and Britain; the Ottoman Empire, Japan, Italy and (in 1917) the United States joined later. Colonial troops from India, West Africa, North Africa, Australia, New Zealand and Canada fought, and East Africa saw a long campaign.

**Political systems.** Empires and nation-states mobilised entire societies. The war destroyed four empires: the Russian (revolution in 1917), the German, the Austro-Hungarian and the Ottoman. The Treaty of Versailles was signed on 28 June 1919, exactly five years after Sarajevo; the League of Nations was created, and former German and Ottoman territories became “mandates” under British and French rule.

**Economic structures.** “Total war” meant state control of industry, rationing and borrowing on a vast scale. Naval blockades caused hunger. War debts and reparations burdened the post-war economy.

**Social organisation.** Millions of women entered factories and offices; several countries extended the vote to women soon after. Millions of soldiers were killed, and the influenza pandemic of 1918–1919 killed even more people worldwide. The Armenian genocide was carried out by the Ottoman government during the war.

**Science and technology.** Machine guns, heavy artillery, barbed wire and trenches made defence stronger than attack on the Western Front; poison gas, tanks, submarines and aircraft were used on a new scale.

**Culture and art.** War poetry (Wilfred Owen), memoirs, memorials to the unknown soldier, and modernist art reacting against the slaughter.

**Primary sources.** Diplomatic telegrams of July 1914, soldiers’ letters and diaries, propaganda posters, government records, photographs and colonial soldiers’ testimonies, many only recently studied.

**Historical debates.** Who was responsible? The Versailles “war guilt” clause blamed Germany; Fritz Fischer later stressed German aims, while Christopher Clark described leaders across Europe as “sleepwalkers”. Was the peace settlement too harsh, or not enforced firmly enough?

**Multiple perspectives.** For colonised peoples, wartime promises of self-government (for example to India and to Arabs) went largely unkept, fuelling nationalism. The Armistice that ended fighting on 11 November 1918 brought no peace to Russia, the Middle East or parts of eastern Europe, where wars continued.`,
    terms: [
      ['Alliance system', 'The network of treaties that tied European powers into two blocs before 1914.'],
      ['Total war', 'A war in which states mobilise their whole economy and society.'],
      ['Trench warfare', 'Fighting from fortified lines of trenches, typical of the Western Front.'],
      ['Mandate', 'A territory administered by a League of Nations member on the League’s behalf.'],
      ['Self-determination', 'The right of a people to choose its own government.'],
      ['Armistice', 'An agreement to stop fighting.'],
    ],
    math: [[r`\text{days}=\text{date}_2-\text{date}_1`, 'Counting days between two dates (calendar arithmetic).']],
    example: {
      title: 'Five years to the day',
      q: 'Sarajevo was 28 June 1914; Versailles was signed 28 June 1919. Why might the date have been chosen, and what does it suggest?',
      a: 'The anniversary was symbolically chosen, and it shows the victors framing the treaty as an answer to the war’s outbreak. Dates in diplomacy are often deliberate messages, which a historian should notice.',
    },
    pitfall: ['World War I was only a European war.', 'It was fought in Africa, the Middle East, Asia and at sea, with soldiers and labourers from around the world, including about a million or more from India and many from China and Africa.'],
    extension: ['Colonial soldiers', 'Investigate the letters of Indian soldiers in France, which British censors copied and translated: what do they reveal, and what might the censorship have changed?'],
    checks: [
      { p: r`How many years passed from Sarajevo (1914) to the Treaty of Versailles (1919)?`, hint: 'Subtract.', num: 5, tol: 0, why: '1919 − 1914 = 5 years (to the day).' },
      { p: r`How many years did the fighting last, from 1914 to the Armistice of 1918?`, hint: 'Subtract.', num: 4, tol: 0, why: '1918 − 1914 = 4 years (about four years and four months).' },
    ],
    qs: [
      nq('application', r`How many days passed from 28 June 1914 to 11 November 1918?`, 1597, 0, 'Counting calendar days (1916 is a leap year): 1,597 days.', 'Chronology', 'days'),
      nq('application', r`How many years passed between the Berlin Conference (1884) and the Treaty of Versailles (1919)?`, 35, 0, '1919 − 1884 = 35 years.', 'Chronology'),
      nq('application', r`How many years separate the storming of the Bastille (1789) and the Russian Revolution (1917)?`, 128, 0, '1917 − 1789 = 128 years.', 'Chronology'),
      mc('concept', 'Why did a single assassination lead to a world war?', [
        ['Alliances, mobilisation plans and great-power rivalry turned a regional crisis into a general war', 'Correct: structure turned an event into a catastrophe.'],
        ['Every country was attacked on the same day', 'Entry came over weeks and years.'],
        ['The assassin led an army', 'He was a lone nationalist in a small group.'],
        ['There were no diplomats', 'Diplomacy failed, but existed.'],
      ], 'Distinguish triggers from underlying causes.', 'Causes'),
      mc('transfer', 'Two rival blocs each promise to defend their allies automatically. A small crisis involves one ally. What risk does the 1914 case illustrate?', [
        ['Escalation: commitments can drag great powers into a war none wanted at the start', 'Correct: chain-ganging.'],
        ['Guaranteed peace', 'Not guaranteed.'],
        ['The crisis will be ignored', 'Alliances make that less likely.'],
        ['Only the small states fight', 'Great powers are drawn in.'],
      ], 'Structures of commitment and escalation.', 'Alliances'),
      mc('interpretation', 'Article 231 of the Treaty of Versailles assigned responsibility to Germany. How should a historian treat it as evidence of the war’s causes?', [
        ['As the victors’ political judgement, to be weighed against diplomatic records from all sides', 'Correct: a treaty clause is not a neutral finding.'],
        ['As the final word on responsibility', 'It reflects the victors’ aims.'],
        ['As irrelevant', 'It shaped later politics.'],
        ['As proof that no one else was involved', 'Many governments made choices in July 1914.'],
      ], 'Sources have authors and purposes.', 'Sources', 3),
    ],
  },
  {
    id: 'wh-u7-7-2',
    title: 'World War II',
    safety: WH_ATROCITY_NOTE,
    core: r`The Second World War was the deadliest conflict in history. In East Asia it began with full-scale war between Japan and China from 7 July 1937; in Europe, with Germany’s invasion of Poland on 1 September 1939. It ended in 1945.

**Regional context.** The Great Depression that followed the 1929 crash helped fascist and militarist movements to power. Germany under Hitler, Italy under Mussolini and imperial Japan sought empires. Japan’s attack on Pearl Harbor on 7 December 1941 brought the United States into the war, which became global: Europe, North Africa, the Soviet Union, China, South-East Asia and the Pacific.

**Political systems.** Fascism and Nazism glorified the nation, the leader and war, and destroyed democracy. The Allies (above all the Soviet Union, the United States, Britain and China) combined very different systems against them. Occupation regimes, collaborators and resistance movements formed across Europe and Asia.

**Economic structures.** Total mobilisation again; the United States became the “arsenal of democracy”. Germany and Japan exploited occupied territories and used forced labour on a vast scale.

**Social organisation.** Civilians died in greater numbers than soldiers: through bombing, famine, massacres and genocide. In the Holocaust, Nazi Germany and its collaborators murdered about six million Jews, along with Roma, disabled people, Soviet prisoners of war, Poles and others. Japanese forces committed mass atrocities in China and elsewhere, including the Nanjing massacre.

**Science and technology.** Radar, jet aircraft, rockets, codebreaking and early computers, penicillin, and the atomic bomb: the United States dropped atomic bombs on Hiroshima on 6 August and Nagasaki on 9 August 1945.

**Culture and art.** Propaganda films and posters, diaries such as Anne Frank’s, and after the war, testimony and memorial art that shaped how the world remembers.

**Primary sources.** Government and military records, Nazi documents used at the Nuremberg trials, diaries, letters, photographs, and survivor testimonies collected in archives.

**Historical debates.** How far were ordinary people responsible? Why did the Holocaust happen (ideology, bureaucracy, war)? Was the atomic bombing necessary to end the war? Which battles were decisive, Stalingrad (from August 1942 to 2 February 1943) and the eastern front, or the Western Allies’ landings in Normandy on 6 June 1944?

**Multiple perspectives.** The Soviet Union suffered the largest military and civilian losses. China fought Japan the longest. Colonised soldiers from India and Africa fought for empires that denied them freedom. The United Nations, founded on 24 October 1945, and the Universal Declaration of Human Rights (1948) were responses to the war’s horrors.`,
    terms: [
      ['Fascism', 'A far-right ideology of authoritarian nationalism, a single party and the glorification of violence.'],
      ['Holocaust', 'The systematic, state-organised persecution and murder of about six million Jews by Nazi Germany and its collaborators.'],
      ['Genocide', 'Acts committed with intent to destroy, in whole or in part, a national, ethnic, racial or religious group.'],
      ['Appeasement', 'Making concessions to an aggressive power to avoid war.'],
      ['Blitzkrieg', 'Fast attacks combining tanks, aircraft and infantry.'],
      ['United Nations', 'The international organisation founded in 1945 to maintain peace and security.'],
    ],
    math: [[r`\text{duration}=\text{end}-\text{start}`, 'Different start dates give different durations.']],
    example: {
      title: 'When did the war begin?',
      q: 'European textbooks often start the war in 1939; Chinese ones often in 1937 (or even 1931). How many years does each count to 1945, and what does the choice reveal?',
      a: '1945 − 1939 = 6 years; 1945 − 1937 = 8 years. The start date reflects whose experience is central. A global history recognises that the war began in Asia before Europe.',
    },
    pitfall: ['World War II was mainly fought between the Western Allies and Germany.', 'Most German military losses were on the eastern front against the Soviet Union, and China fought Japan from 1937; the Pacific and Asian wars were vast.'],
    extension: ['Testimony as evidence', 'Explore how historians use survivor testimony alongside perpetrators’ documents to reconstruct the Holocaust, and why both are needed.'],
    checks: [
      { p: r`The atomic bombs fell on Hiroshima on 6 August and Nagasaki on 9 August 1945. How many days apart?`, hint: 'Subtract.', num: 3, tol: 0, why: '9 − 6 = 3 days.' },
      { p: r`Counting from Japan’s full-scale war in China (1937), how many years did the war in Asia last until 1945?`, hint: 'Subtract.', num: 8, tol: 0, why: '1945 − 1937 = 8 years.' },
    ],
    qs: [
      nq('application', r`How many days passed between the invasion of Poland (1 September 1939) and the Normandy landings (6 June 1944)?`, 1740, 0, 'Counting calendar days (1940 is a leap year): 1,740 days.', 'Chronology', 'days'),
      nq('application', r`How many years after the 1929 crash did war begin in Europe (1939)?`, 10, 0, '1939 − 1929 = 10 years.', 'Chronology'),
      nq('application', r`How many years passed between the Treaty of Versailles (1919) and the invasion of Poland (1939)?`, 20, 0, '1939 − 1919 = 20 years.', 'Chronology'),
      mc('concept', 'Why did the Great Depression help fascist and militarist movements gain power?', [
        ['Mass unemployment and the failure of existing governments made promises of order, jobs and national revival attractive', 'Correct: economic crisis undermined trust in democracy.'],
        ['Fascists caused the Depression', 'They exploited it.'],
        ['Depression ended democracy everywhere', 'Many democracies survived.'],
        ['It made war impossible', 'It did not.'],
      ], 'Economic crises have political effects.', 'Causes'),
      mc('transfer', 'After a catastrophe, states create an international body and a declaration of rights to prevent a repeat. Which post-1945 pair fits?', [
        ['The United Nations and the Universal Declaration of Human Rights', 'Correct.'],
        ['The League of Nations and the Treaty of Versailles', 'Those followed the First World War.'],
        ['NATO and the Warsaw Pact', 'Cold War military alliances.'],
        ['The Berlin Conference and the Congo Free State', 'Nineteenth-century imperialism.'],
      ], 'Institutions as responses to catastrophe.', 'Aftermath'),
      mc('interpretation', 'A person claims the Holocaust is “exaggerated”. Which response best reflects how historians establish it?', [
        ['It is documented by the perpetrators’ own records, physical evidence, census data, trials and thousands of independent testimonies that corroborate one another', 'Correct: multiple independent kinds of evidence agree.'],
        ['Historians simply believe it', 'It rests on evidence.'],
        ['It depends only on one source', 'The evidence is vast and varied.'],
        ['Numbers cannot be estimated', 'Demographic and documentary methods give robust estimates.'],
      ], 'Corroboration across independent sources.', 'Evidence', 3),
    ],
  },

  /* ---------------- Unit 8: The Contemporary World ---------------- */
  {
    id: 'wh-u8-8-1',
    title: 'Cold War',
    core: r`The Cold War (about 1947–1991) was a global rivalry between the United States and the Soviet Union and their allies. It was “cold” in Europe, where the superpowers never fought each other directly, but very hot in Asia, Africa and Latin America.

**Regional context.** Europe was divided by the “Iron Curtain”. The Truman Doctrine (March 1947) promised support to states resisting communism; the Marshall Plan rebuilt western Europe; NATO was formed in 1949; the Soviet Union answered with the Warsaw Pact. The Korean War (from 25 June 1950 to an armistice in 1953), the Vietnam wars (ending with the fall of Saigon on 30 April 1975), and conflicts in Angola, Afghanistan and Central America were fought in the Global South.

**Political systems.** Liberal democracies and capitalist economies against one-party communist states. Both superpowers backed dictatorships that served their interests. Many new states joined the Non-Aligned Movement to avoid choosing sides.

**Economic structures.** Planned economies in the Soviet bloc and China; market economies and the Bretton Woods institutions in the West. Military spending was huge. Western Europe and Japan grew fast; the Soviet economy slowed from the 1970s.

**Social organisation.** Fear of nuclear war shaped daily life; civil rights movements, student protests and dissidents challenged both systems. Migration, decolonisation and consumer culture changed societies.

**Science and technology.** Nuclear weapons and missiles, the space race (Sputnik, the Moon landings), computers and satellites, many with military origins.

**Culture and art.** Propaganda, spy fiction, rock music and jeans as symbols of freedom in the East, and dissident literature such as samizdat.

**Primary sources.** Government memoranda (such as Kennan’s “Long Telegram”), speeches, declassified archives from both sides, oral histories and newspapers.

**Historical debates.** Who started it, the Soviet Union (orthodox view) or the United States (revisionist), or both (post-revisionist)? Why did it end peacefully: economic failure, Gorbachev’s reforms, Western pressure or popular movements in eastern Europe?

**Multiple perspectives.** For Koreans, Vietnamese, Angolans and Afghans it was devastatingly hot. For many in the Global South, the important story was decolonisation, with the superpowers as interfering outsiders. The Soviet Union was formally dissolved on 26 December 1991.`,
    terms: [
      ['Containment', 'The US policy of preventing the spread of communism.'],
      ['Iron Curtain', 'The division of Europe between Soviet-dominated East and the West.'],
      ['Proxy war', 'A war in which great powers back opposing sides without fighting each other directly.'],
      ['Deterrence', 'Preventing attack by threatening unacceptable retaliation.'],
      ['Non-alignment', 'A policy of not joining either Cold War bloc.'],
      ['Détente', 'A period of eased tension between the superpowers, especially in the 1970s.'],
    ],
    math: [[r`\Delta t=t_2-t_1`, 'Duration of a period.']],
    example: {
      title: 'How long was the Cold War?',
      q: 'Taking the Truman Doctrine (1947) as the start and the dissolution of the Soviet Union (1991) as the end, how long was the Cold War, and why is any start date debatable?',
      a: '1991 − 1947 = 44 years. Others start in 1945 (Yalta, Potsdam) or even 1917; the choice depends on whether one stresses ideology, diplomacy or the division of Europe.',
    },
    pitfall: ['The Cold War involved no actual fighting.', 'Millions died in wars in Korea, Vietnam, Afghanistan, Angola and elsewhere, often fought with superpower support.'],
    extension: ['The view from the archives', 'Since 1991, Soviet, Chinese and eastern European archives have partly opened. How have they changed the debate about who started the Cold War?'],
    checks: [
      { p: r`How many years from the Truman Doctrine (1947) to the dissolution of the Soviet Union (1991)?`, hint: 'Subtract.', num: 44, tol: 0, why: '1991 − 1947 = 44 years.' },
      { p: r`The Korean War began in 1950 and ended in an armistice in 1953. How many years?`, hint: 'Subtract.', num: 3, tol: 0, why: '1953 − 1950 = 3 years.' },
    ],
    qs: [
      nq('application', r`How many years after the start of the Korean War (1950) did Saigon fall (1975)?`, 25, 0, '1975 − 1950 = 25 years.', 'Chronology'),
      nq('application', r`How many years after the end of the Second World War (1945) was NATO formed (1949)?`, 4, 0, '1949 − 1945 = 4 years.', 'Chronology'),
      nq('application', r`How many years did NATO exist before the Soviet Union dissolved (1949 to 1991)?`, 42, 0, '1991 − 1949 = 42 years.', 'Chronology'),
      mc('concept', 'Why did the United States and the Soviet Union avoid fighting each other directly?', [
        ['Nuclear deterrence made a direct war potentially catastrophic for both', 'Correct: mutual assured destruction.'],
        ['They were allies', 'They were rivals after 1945.'],
        ['They had no armies in Europe', 'Both had large forces there.'],
        ['The UN forbade it', 'The UN could not prevent it alone.'],
      ], 'Deterrence shaped the conflict’s form.', 'Deterrence'),
      mc('transfer', 'Two rival powers each arm opposite sides in a civil war in a third country. What is this called?', [
        ['A proxy war', 'Correct.'],
        ['Détente', 'Easing of tension.'],
        ['Containment', 'A broader policy.'],
        ['Non-alignment', 'A policy of staying out.'],
      ], 'Recognise Cold War patterns today.', 'Proxy wars'),
      mc('interpretation', 'A historian writing in 1955 blamed only Soviet expansion for the Cold War; one in 1970 blamed US economic expansion. What best explains the difference?', [
        ['Historians’ own context (early Cold War tension, then the Vietnam War) and the sources available shaped their interpretations', 'Correct: historiography has its own history.'],
        ['One of them invented evidence', 'Not implied.'],
        ['The past changed between 1955 and 1970', 'The past did not; interpretations did.'],
        ['There is no evidence about the Cold War', 'There is a great deal.'],
      ], 'Interpretations reflect their time.', 'Historiography', 3),
    ],
  },
  {
    id: 'wh-u8-8-2',
    title: 'Decolonization',
    core: r`Between 1945 and the 1970s most colonies in Asia, Africa, the Caribbean and the Pacific became independent states. The number of sovereign states roughly tripled, and the United Nations changed from a small club to a near-universal body.

**Regional context.** India and Pakistan became independent in August 1947, at the cost of a violent partition that displaced millions. Indonesia, Vietnam and Algeria won independence through war: Algeria’s war against France ended in March 1962, followed by independence that year. Across sub-Saharan Africa, Ghana and many other states became independent in the late 1950s and 1960s, mostly through negotiation, while Kenya, Angola, Mozambique, Zimbabwe and Namibia saw armed struggle. Apartheid in South Africa lasted until the early 1990s.

**Political systems.** Nationalist parties and leaders, such as Gandhi and Nehru, Sukarno, Nkrumah, Ho Chi Minh and Nasser, built mass movements. Some new states became democracies; many became one-party states or military regimes. The Bandung Conference of Asian and African states and the Non-Aligned Movement sought a path between the Cold War blocs.

**Economic structures.** New states inherited economies built to export raw materials. They tried import-substituting industrialisation, planning and nationalisation of resources; many fell into debt in the 1970s and 1980s.

**Social organisation.** Colonial borders drawn without regard to peoples left many states with diverse populations; partition and civil wars caused mass displacement. Education and cities expanded quickly.

**Science and technology.** Radio spread nationalist messages; the Green Revolution raised crop yields in parts of Asia; new universities trained local experts.

**Culture and art.** Writers such as Chinua Achebe, Ngũgĩ wa Thiong’o and Frantz Fanon reclaimed history and language; new national flags, anthems and museums told post-colonial stories.

**Primary sources.** Independence speeches, party newspapers, colonial office files (some deliberately destroyed, as Britain’s “migrated archives” case showed), oral histories and UN debates.

**Historical debates.** Did empires leave (“transfer of power”) or were they forced out? How far did decolonisation leave economic dependence (“neo-colonialism”) in place? Why did some transitions bring peace and others war?

**Multiple perspectives.** For the colonisers, decolonisation often looked like a planned handover; for the colonised, it was won by struggle. For minorities inside new states, independence could bring new forms of domination.`,
    terms: [
      ['Decolonisation', 'The process by which colonies became independent states.'],
      ['Partition', 'The division of a territory into separate states, as in India and Pakistan in 1947.'],
      ['Neo-colonialism', 'Continued economic or political control of former colonies by former powers.'],
      ['Non-Aligned Movement', 'States that refused to join either Cold War bloc.'],
      ['Apartheid', 'South Africa’s system of legal racial segregation and white minority rule (1948 to the early 1990s).'],
      ['Self-determination', 'The right of peoples to choose their own government.'],
    ],
    math: [[r`\text{rate}=\frac{\Delta\text{count}}{\Delta t}`, 'Average number of new states per year.']],
    example: {
      title: 'From partition to independence',
      q: 'The Berlin Conference set rules for claiming Africa in 1884; Algeria became independent in 1962. How long was that, and what does it show?',
      a: '1962 − 1884 = 78 years, within one long human lifetime. The colonial era in much of Africa was short compared with the continent’s history, but its borders and economic patterns have lasted.',
    },
    pitfall: ['Empires simply gave independence away when they were ready.', 'Independence was usually won through mass movements, strikes, negotiations and in many places war; imperial powers often resisted.'],
    extension: ['Colonial archives', 'Investigate how the discovery of hidden British colonial files in 2011 changed what historians know about the end of empire in Kenya.'],
    checks: [
      { p: r`How many years after Indian and Pakistani independence (1947) did Algeria become independent (1962)?`, hint: 'Subtract.', num: 15, tol: 0, why: '1962 − 1947 = 15 years.' },
      { p: r`How many years after the Indian rebellion of 1857 did India become independent (1947)?`, hint: 'Subtract.', num: 90, tol: 0, why: '1947 − 1857 = 90 years.' },
    ],
    qs: [
      nq('application', r`How many years passed between the Berlin Conference (1884) and Algerian independence (1962)?`, 78, 0, '1962 − 1884 = 78 years.', 'Chronology'),
      nq('application', r`How many years separate Haitian independence (1804) and Indian independence (1947)?`, 143, 0, '1947 − 1804 = 143 years.', 'Chronology'),
      nq('application', r`Suppose a region had 4 sovereign states in 1950 and 40 in 1970. How many new states per year on average?`, 1.8, 0, '(40 − 4) / 20 = 1.8 states a year.', 'Rates'),
      mc('concept', 'Why did the Second World War accelerate decolonisation?', [
        ['It weakened European powers, discredited claims of racial superiority and mobilised colonised peoples who demanded rights for their service', 'Correct: several forces at once.'],
        ['It ended all European interest in colonies', 'Some fought hard to keep them.'],
        ['The colonies were all occupied by Germany', 'Most were not.'],
        ['The United Nations ordered all colonies freed in 1945', 'It did not.'],
      ], 'Wars reshape empires.', 'Causes'),
      mc('transfer', 'A new state’s borders were drawn by outsiders and include several groups with histories of rivalry. Which risk does decolonisation history suggest?', [
        ['Internal conflict over power and identity, unless institutions share power', 'Correct: a common pattern.'],
        ['Automatic unity', 'Not automatic.'],
        ['Immediate prosperity', 'Not implied.'],
        ['No need for a government', 'Not realistic.'],
      ], 'Borders and conflict.', 'Borders'),
      mc('interpretation', 'British accounts long described Indian independence as a “transfer of power”; Indian accounts speak of a “freedom struggle”. What does the difference show?', [
        ['The same event is framed differently depending on whose agency is emphasised', 'Correct: language carries interpretation.'],
        ['One side is lying about the date', 'Both agree on the date.'],
        ['Independence did not happen', 'It did.'],
        ['There is no difference', 'The framing differs.'],
      ], 'Words assign agency.', 'Framing', 3),
    ],
  },
  {
    id: 'wh-u8-8-3',
    title: 'Contemporary Global History',
    core: r`Since the end of the Cold War, the world has been shaped by globalisation, the rise of Asia, new technologies, persistent inequality, migration and the environmental crisis.

**Regional context.** After the Soviet Union dissolved in December 1991, many post-communist states turned to markets and elections. China, after reforms from the late 1970s, joined the World Trade Organization on 11 December 2001 and became the “workshop of the world”. India, Brazil, Indonesia, Nigeria and others grew in weight. The European Union expanded; conflicts continued in the former Yugoslavia, Rwanda, the Middle East, Africa and Ukraine.

**Political systems.** A wave of democratisation in the 1990s (including the end of apartheid in South Africa), followed by democratic backsliding and the rise of populist and authoritarian governments in many places. International institutions and courts expanded but face challenges.

**Economic structures.** Global supply chains, container shipping and finance tied economies together. The 2008 financial crisis, which began in the US housing market, spread worldwide and led to the Great Recession. Global poverty fell sharply, mostly because of growth in Asia, while inequality within many countries rose.

**Social organisation.** World population reached 7 billion in 2011. Urbanisation, migration, ageing societies and the spread of mobile phones transformed daily life. Movements for women’s, LGBTQ+ and Indigenous rights grew globally.

**Science and technology.** The internet, smartphones, social media, genomics and artificial intelligence. Pandemics, from HIV/AIDS to COVID-19, showed both the power and the limits of global health cooperation.

**Culture and art.** Global popular culture flows in many directions: Bollywood, K-pop, Nollywood and anime alongside Hollywood.

**Primary sources.** Digital sources on an unprecedented scale: websites, social media, data sets and official statistics. Historians face the problems of abundance, deletion and authenticity.

**Historical debates.** Did the end of the Cold War mean the “end of history” (Fukuyama) or a “clash of civilisations” (Huntington)? Has globalisation reduced or increased inequality? Is the “Anthropocene”, an age in which humans shape the Earth system, a useful frame?

**Multiple perspectives.** A factory worker in Shenzhen, a farmer in Bangladesh facing floods, an unemployed worker in a former industrial town and a refugee crossing the Mediterranean see globalisation very differently.`,
    terms: [
      ['Globalisation', 'The growing integration of economies, cultures and societies across the world.'],
      ['Supply chain', 'The network of firms and places that produce and deliver a product.'],
      ['Populism', 'Politics that sets “the people” against “the elite”.'],
      ['Anthropocene', 'A proposed term for the period in which human activity dominates Earth’s systems.'],
      ['Financial contagion', 'The spread of a financial crisis from one market or country to others.'],
      ['Democratic backsliding', 'The gradual weakening of democratic institutions.'],
    ],
    math: [
      [r`P_t=P_0(1+g)^t`, 'Population or output growing at rate g.'],
      [r`t_{\text{double}}\approx\frac{70}{100g}`, 'Doubling time.'],
    ],
    example: {
      title: 'Projecting population',
      q: 'World population was 7 billion in 2011. If it grew 1% a year, what would it be 10 years later, and why are such projections uncertain?',
      a: r`$7\times1.01^{10}\approx 7.73$ billion. Real growth rates have been falling as birth rates drop, so simple constant-rate projections overstate the future; demographers model births, deaths and ages separately.`,
    },
    pitfall: ['Globalisation is new and began in the 1990s.', 'The world has had global connections for centuries (Silk Roads, Indian Ocean, Atlantic); what changed after 1990 was their speed, scale and the role of finance and digital technology.'],
    extension: ['History of the present', 'How should historians write about events whose consequences are not yet known? Choose one event since 2000 and list what sources a historian in 2100 might use.'],
    checks: [
      { p: r`How many years after the Soviet Union dissolved (1991) did China join the WTO (2001)?`, hint: 'Subtract.', num: 10, tol: 0, why: '2001 − 1991 = 10 years.' },
      { p: r`World population was 7 billion in 2011. At 1% growth a year, what would it be after 10 years, in billions (two decimals)?`, hint: r`$7\times1.01^{10}$.`, num: 7.73, tol: 0.01, why: r`$7\times1.01^{10}\approx 7.73$.` },
    ],
    qs: [
      nq('application', r`How many years after China joined the WTO (2001) did the global financial crisis break out (2008)?`, 7, 0, '2008 − 2001 = 7 years.', 'Chronology'),
      nq('application', r`If world population grows 1.1% a year, about how many years does it take to double (rule of 70, one decimal)?`, 63.6, 0.1, '70 / 1.1 ≈ 63.6 years.', 'Growth', 'years'),
      nq('application', r`How many years after the end of the Second World War (1945) did the Soviet Union dissolve (1991)?`, 46, 0, '1991 − 1945 = 46 years.', 'Chronology'),
      mc('concept', 'Why did a crisis in the US housing market in 2008 become a global recession?', [
        ['Banks worldwide held linked financial assets, and trade and credit links spread the shock', 'Correct: financial contagion through integration.'],
        ['Every country had the same housing market', 'They did not.'],
        ['The crisis began in all countries at once', 'It spread from the US.'],
        ['Trade stopped completely', 'It fell but did not stop.'],
      ], 'Integration spreads shocks.', 'Globalisation'),
      mc('transfer', 'A company’s products depend on parts made in ten countries. A port closes in one of them. What does contemporary history suggest will happen?', [
        ['Disruption spreads along the supply chain, delaying production elsewhere', 'Correct: as seen in pandemic-era shortages.'],
        ['Nothing changes', 'Chains are interdependent.'],
        ['Only that country is affected', 'Effects spread.'],
        ['Prices always fall', 'Shortages usually raise them.'],
      ], 'Interdependence and risk.', 'Supply chains'),
      mc('interpretation', 'Why is writing the history of the last thirty years especially difficult?', [
        ['Outcomes are not yet known, archives are often closed, and digital sources are vast, fragile and easily manipulated', 'Correct: hindsight and sources are limited.'],
        ['Nothing important has happened', 'Much has.'],
        ['There are no sources', 'There are too many, of uneven reliability.'],
        ['Historians are forbidden to study it', 'They are not.'],
      ], 'The history of the present has special problems.', 'Method', 3),
    ],
  },
];
