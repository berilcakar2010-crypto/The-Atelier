import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 5–6: Medieval and early modern philosophy.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpC: NoteSpec[] = [
  /* ---------------- Unit 5: Medieval Philosophy ---------------- */
  {
    id: 'hp-u5-5-1',
    title: 'Augustine',
    core: r`Augustine of Hippo (354–430) joined Platonist philosophy to Christian faith. His questions about time, evil, will and the inner life shaped Western thought for a thousand years.

**Context.** Born in Roman North Africa, Augustine taught rhetoric, followed the Manichaeans, read the Neoplatonists and converted to Christianity in Milan. He became bishop of Hippo and died as the Vandals besieged the city, decades before the Western empire ended in 476.

**Central question.** How can a good God allow evil, and how can a restless human being find truth and rest?

**Key ideas.** Evil is not a substance but a privation, a lack of the good that should be there. Moral evil comes from the free will turning away from the higher good to lower goods. Truth is found by turning inward: the mind finds unchanging truths (of number, for example) that it did not make, and so is led to God (illumination). Time exists only in the mind as the present of past things (memory), the present of present things (attention) and the present of future things (expectation). Against the sceptics: “if I am mistaken, I exist” (*si fallor, sum*).

**An argument.** The privation theodicy: (1) everything God made is good; (2) evil is not a thing God made but the absence of a good a thing should have; (3) such absences arise when free creatures turn from the higher good; (4) so God is not the author of evil.

**Primary texts.** *Confessions* (Book XI on time); *On Free Choice of the Will*; *City of God*.

**Objections and debates.** Is natural suffering (disease, earthquakes) explained by privation? Does divine foreknowledge leave room for free will? The Pelagian controversy asked whether people can be good without grace.

**Connections.** *Si fallor, sum* anticipates Descartes’ cogito. Compare Plotinus (unit 1.5) on evil and Husserl on inner time.`,
    terms: [
      ['Privation', 'Evil as the absence of a good that ought to be present.'],
      ['Theodicy', 'A defence of God’s goodness given the existence of evil.'],
      ['Illumination', 'Augustine’s view that God makes unchanging truths visible to the mind.'],
      ['Free will', 'The power of choice whose misuse explains moral evil.'],
      ['Si fallor, sum', '“If I am mistaken, I exist”: a reply to scepticism.'],
      ['Two cities', 'The earthly city (love of self) and the city of God (love of God).'],
    ],
    math: [[r`\text{age at death} = \text{death year} - \text{birth year}`, 'Lifespan for CE dates.']],
    example: {
      title: 'What is time?',
      q: 'Augustine wrote that if no one asks him what time is, he knows; if he tries to explain it, he does not. How does he resolve the puzzle?',
      a: 'The past no longer exists and the future does not yet exist, so time cannot be a thing out there. Time is a stretching of the mind: memory, attention and expectation, all present to the soul.',
    },
    pitfall: ['Augustine thought evil is an illusion.', 'Evil is real as a lack or corruption; it is just not a substance with its own being.'],
    extension: ['Augustine and Descartes', 'Compare “if I am mistaken, I exist” with “I think, therefore I am”. What different jobs do they do in each author?'],
    checks: [
      { p: r`Augustine lived 354–430. How many years did he live?`, hint: 'Subtract.', num: 76, tol: 0, why: '430 − 354 = 76 years.' },
      { p: r`Boethius was born in 480. How many years after Augustine’s death (430)?`, hint: 'Subtract.', num: 50, tol: 0, why: '480 − 430 = 50 years.' },
    ],
    qs: [
      nq('application', r`Plato died in 347 BCE and Augustine was born in 354 CE. How many years apart (no year 0)?`, 700, 0, '347 + 354 − 1 = 700 years.', 'Chronology'),
      nq('application', r`Augustine names three “presents” (of past, present and future things). How many different pairs can be formed from three items?`, 3, 0, 'C(3,2) = 3.', 'Time'),
      nq('application', r`The Western Roman Empire ended in 476. How many years after Augustine’s death (430)?`, 46, 0, '476 − 430 = 46 years.', 'Chronology'),
      mc('concept', 'What is the privation theory of evil?', [
        ['Evil is the absence of a good that should be there, not a substance', 'Correct.'],
        ['Evil is an independent power equal to good', 'That is the Manichaean view he rejected.'],
        ['Evil does not exist in any sense', 'It is real as a lack.'],
        ['Evil is created by God for a purpose', 'He denies God makes evil.'],
      ], 'Evil as lack.', 'Evil'),
      mc('transfer', 'Blindness is a lack of sight in an animal that should see. A stone is not “blind”. Which idea does this illustrate?', [
        ['Privation: a missing good that belongs to a thing’s nature', 'Correct.'],
        ['Illumination', 'About knowledge.'],
        ['The two cities', 'About love and society.'],
        ['Predestination', 'About grace.'],
      ], 'Privation versus mere absence.', 'Evil'),
      mc('interpretation', 'A critic says the privation theory cannot explain an earthquake that kills thousands. What is the most balanced assessment?', [
        ['The theory addresses what evil is; whether it justifies natural suffering is a separate and still debated question', 'Correct.'],
        ['The objection refutes Augustine completely', 'He has further replies (the fall, order of the whole).'],
        ['Earthquakes are not evil in any sense', 'Too quick.'],
        ['Augustine never considered natural evil', 'He did.'],
      ], 'Separate metaphysics from justification.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u5-5-2',
    title: 'Boethius',
    core: r`Boethius (c. 480–524) was a Roman statesman who translated and commented on Aristotle’s logic and, while awaiting execution, wrote *The Consolation of Philosophy*. He passed Greek logic to the Latin Middle Ages.

**Context.** Boethius served the Ostrogothic king Theodoric in Italy after the Western empire had ended. He planned to translate all of Plato and Aristotle into Latin; he completed parts of Aristotle’s logic. Accused of treason, he was imprisoned and executed.

**Central question.** Can a person who has lost everything still be happy, and how can God’s foreknowledge be squared with human freedom?

**Key ideas.** In the *Consolation*, Lady Philosophy shows that fortune’s gifts (wealth, office, fame) are unstable: Fortune turns a wheel, and whoever rides it must expect to fall. True happiness is the highest good, which is God, and cannot be taken away. God is eternal, not everlasting: God possesses all of life at once, in a timeless present, so God’s “foreknowledge” is really seeing, which does not force what it sees. In logic he set out the problem of universals raised by Porphyry: do genera and species exist in reality or only in thought?

**An argument.** Foreknowledge and freedom: (1) knowing something does not cause it (seeing a man walk does not make him walk); (2) God knows all times in one eternal present; (3) so God’s knowledge of our choices is like seeing them, not causing them; (4) so our choices can be free.

**Primary texts.** *The Consolation of Philosophy*; commentaries on Porphyry’s *Isagoge* and Aristotle’s *Categories*.

**Objections and debates.** Does timeless eternity make sense? If God’s knowledge is infallible, can I do otherwise than God knows? Is the *Consolation* Christian, given that it never mentions Christ?

**Connections.** The problem of universals leads to Ockham (5.5). Compare Stoic consolation (1.5) and modern debates on foreknowledge.`,
    terms: [
      ['Wheel of Fortune', 'Image of the instability of worldly goods.'],
      ['Eternity', 'Possessing all of life at once, outside time.'],
      ['Sempiternity', 'Lasting through all time, as opposed to timeless eternity.'],
      ['Universal', 'What many things share, such as a genus or species.'],
      ['Predicables', 'Porphyry’s five: genus, species, difference, property, accident.'],
      ['Highest good', 'The complete good that makes happiness secure.'],
    ],
    math: [[r`P(\text{stay up } n \text{ turns}) = p^n`, 'Independent turns of the wheel.']],
    example: {
      title: 'Seeing is not causing',
      q: 'You watch a friend from a window decide to cross the road. Did your seeing it make her cross?',
      a: 'No. Knowledge of an event does not make it happen. Boethius argues that God’s eternal knowledge is like this seeing, so it does not remove freedom.',
    },
    pitfall: ['Boethius says God knows the future by predicting it.', 'For Boethius nothing is future to God; God sees all times in one present.'],
    extension: ['Fortune and happiness', 'Make a list of goods that fortune can take away and goods it cannot. Which does Boethius think matters?'],
    checks: [
      { p: r`Boethius lived c. 480–524. How many years did he live?`, hint: 'Subtract.', num: 44, tol: 0, why: '524 − 480 = 44 years.' },
      { p: r`How many years after the end of the Western empire (476) was Boethius born (480)?`, hint: 'Subtract.', num: 4, tol: 0, why: '480 − 476 = 4 years.' },
    ],
    qs: [
      nq('application', r`Suppose each turn of Fortune’s wheel keeps you at the top with probability 1/2, independently. What is the probability of staying at the top for 5 turns (decimal)?`, 0.03125, 0.0001, '(1/2)⁵ = 1/32 = 0.03125.', 'Fortune'),
      nq('application', r`Anselm was born in 1034. How many years after Boethius’ death (524)?`, 510, 0, '1034 − 524 = 510 years.', 'Chronology'),
      nq('application', r`Porphyry lists five predicables. Genus and species are two. How many others are there?`, 3, 0, '5 − 2 = 3 (difference, property, accident).', 'Logic'),
      mc('concept', 'How does Boethius reconcile foreknowledge with freedom?', [
        ['God sees all times in one eternal present, and seeing does not cause', 'Correct.'],
        ['God does not know the future', 'He keeps omniscience.'],
        ['Humans are not free', 'He defends freedom.'],
        ['God chooses for us', 'That would remove freedom.'],
      ], 'Eternal seeing.', 'Freedom'),
      mc('transfer', 'A lottery winner loses everything in a year. Which of Boethius’ ideas best describes the lesson?', [
        ['Goods given by fortune are unstable and cannot secure happiness', 'Correct.'],
        ['Universals exist only in thought', 'Logic.'],
        ['God is eternal', 'Not the point.'],
        ['Evil is a privation', 'Augustine’s theme.'],
      ], 'Fortune’s wheel.', 'Happiness'),
      mc('interpretation', 'The Consolation never mentions Christ. What is the most reasonable reading?', [
        ['Boethius chose to argue by reason alone; this does not by itself show he had abandoned Christianity', 'Correct.'],
        ['He was secretly a pagan', 'He wrote Christian theological tracts.'],
        ['The book is not philosophy', 'It is philosophy throughout.'],
        ['The omission is a copying error', 'No evidence.'],
      ], 'Method, not apostasy.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u5-5-3',
    title: 'Anselm',
    core: r`Anselm of Canterbury (1034–1109) described his project as “faith seeking understanding”. He is best known for the ontological argument for God’s existence.

**Context.** Born in Aosta, Anselm became a monk at Bec in Normandy and later archbishop of Canterbury. He wrote for monks who wanted reasons for what they already believed.

**Central question.** Can reason alone show that God exists?

**Key ideas.** God is “that than which nothing greater can be conceived”. Something can exist in the understanding only, or in the understanding and in reality. Existing in reality is greater than existing only in the understanding. In the *Cur Deus Homo* he gave a satisfaction theory of the atonement. Truth is “rightness perceivable by the mind alone”.

**An argument.** The ontological argument: (1) God is that than which nothing greater can be conceived; (2) even the fool who denies God understands this phrase, so God exists in the understanding; (3) if God existed only in the understanding, we could conceive something greater, the same being existing in reality; (4) that is a contradiction; (5) so God exists in reality as well.

**Primary texts.** *Proslogion*; *Monologion*; Gaunilo’s reply *On Behalf of the Fool* and Anselm’s answer.

**Objections and debates.** Gaunilo: by the same reasoning, the greatest conceivable island must exist. Anselm replied that the argument works only for a being whose greatness has no limit. Aquinas rejected the argument because we do not know God’s essence. Kant later objected that existence is not a real predicate.

**Connections.** Descartes and Leibniz revived the argument; Kant criticised it (7.3); modal versions use possible worlds.`,
    terms: [
      ['Ontological argument', 'An argument for God from the concept of God alone.'],
      ['A priori', 'Known independently of experience.'],
      ['Faith seeking understanding', 'Anselm’s motto for theology as reasoning within faith.'],
      ['Gaunilo’s island', 'A parody suggesting the argument proves too much.'],
      ['Reductio ad absurdum', 'Proving a claim by showing its denial leads to contradiction.'],
      ['Satisfaction', 'Anselm’s theory that Christ’s death repays an infinite debt of honour.'],
    ],
    math: [[r`\neg P \Rightarrow \bot \;\;\vdash\;\; P`, 'Reductio: if not-P leads to contradiction, P.']],
    example: {
      title: 'The structure of a reductio',
      q: 'Why is Anselm’s argument a reductio ad absurdum?',
      a: 'He assumes the opposite of his conclusion (God exists only in the understanding), derives a contradiction (something greater than the greatest conceivable), and concludes the opposite assumption is false.',
    },
    pitfall: ['Anselm argues from the design of the world.', 'His argument uses no premise about the world; it starts from a concept.'],
    extension: ['Is existence a predicate?', 'Does adding “exists” to the description of a thing make it greater? Compare Kant’s hundred thalers.'],
    checks: [
      { p: r`Anselm lived 1034–1109. How many years did he live?`, hint: 'Subtract.', num: 75, tol: 0, why: '1109 − 1034 = 75 years.' },
      { p: r`Aquinas died in 1274. How many years after Anselm’s death (1109)?`, hint: 'Subtract.', num: 165, tol: 0, why: '1274 − 1109 = 165 years.' },
    ],
    qs: [
      nq('application', r`Augustine died in 430. How many years before Anselm’s birth (1034)?`, 604, 0, '1034 − 430 = 604 years.', 'Chronology'),
      nq('application', r`A being may or may not exist in the understanding, and may or may not exist in reality. How many combinations are there?`, 4, 0, '2 × 2 = 4.', 'Logic'),
      nq('application', r`Al-Ghazālī died in 1111. How many years after Anselm (1109)?`, 2, 0, '1111 − 1109 = 2 years.', 'Chronology'),
      mc('concept', 'What is the key premise that makes Anselm’s argument work?', [
        ['Existing in reality is greater than existing only in the understanding', 'Correct.'],
        ['Everything has a cause', 'Cosmological.'],
        ['The world shows design', 'Teleological.'],
        ['Most people believe in God', 'Not used.'],
      ], 'Existence adds greatness.', 'Ontological argument'),
      mc('transfer', 'Someone argues: “The perfect pizza must exist, since existing makes it more perfect.” Whose objection does this echo?', [
        ['Gaunilo’s lost island', 'Correct.'],
        ['Aquinas’ Five Ways', 'Those are positive arguments.'],
        ['Kant’s antinomies', 'Different topic.'],
        ['Ockham’s razor', 'About parsimony.'],
      ], 'Parody shows the form proves too much.', 'Objections'),
      mc('interpretation', 'Anselm replied that Gaunilo’s island is not comparable. How can that reply be assessed?', [
        ['It works only if “greatest conceivable” applies to God but not to limited kinds like islands, which is debated', 'Correct.'],
        ['It ends the debate in Anselm’s favour', 'Critics still dispute it.'],
        ['It concedes that the argument fails', 'He maintains it.'],
        ['It is irrelevant to the argument', 'It is central.'],
      ], 'Weigh the disanalogy.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u5-5-4',
    title: 'Aquinas',
    core: r`Thomas Aquinas (died 1274) built a synthesis of Aristotle and Christian theology, holding that faith and reason cannot truly conflict because both come from God.

**Context.** Aristotle’s works and the commentaries of Ibn Sīnā and Ibn Rushd reached Latin universities in the twelfth and thirteenth centuries. Aquinas, a Dominican friar teaching at Paris and in Italy, used them while rejecting views he judged against faith.

**Central question.** What can reason know about God, the world and the good life, and where must it be completed by revelation?

**Key ideas.** The Five Ways argue to God from motion, efficient causation, contingency, degrees of perfection and the order of nature. Essence and existence are distinct in every creature, but identical in God. Natural law: rational creatures share in the eternal law by grasping basic goods (life, family, knowledge, society), so the first precept is “do good and avoid evil”. There are four kinds of law: eternal, natural, human and divine. Virtue ethics after Aristotle, with added theological virtues (faith, hope, charity). The principle of double effect: an act with a good and a bad effect may be permitted if the bad effect is not intended and is proportionate.

**An argument.** The argument from contingency (Third Way): (1) some things can exist or not exist; (2) if everything were like that, at some time nothing would have existed; (3) then nothing would exist now; (4) but things exist; (5) so there is a necessary being.

**Primary texts.** *Summa Theologiae*; *Summa contra Gentiles*; *On Being and Essence*.

**Objections and debates.** Does step (2) of the Third Way follow? Can an infinite regress of causes be ruled out? Some modern natural law theorists reject the inference from human nature to moral rules.

**Connections.** Aristotle (1.4); Ibn Rushd (4.4); modern natural law and just war theory; bioethics (12.4).`,
    terms: [
      ['Five Ways', 'Aquinas’ five arguments for God’s existence.'],
      ['Natural law', 'The moral law knowable by reason from human nature.'],
      ['Essence and existence', 'What a thing is, and that it is.'],
      ['Double effect', 'Rule for acts with foreseen good and bad effects.'],
      ['Analogy', 'Speaking of God by likeness, neither literally nor equivocally.'],
      ['Contingent being', 'A being that could fail to exist.'],
    ],
    math: [[r`\text{share} = \frac{k}{n}`, 'A fraction of a set of arguments or cases.']],
    example: {
      title: 'Double effect',
      q: 'A doctor gives a dying patient pain relief, foreseeing that it may shorten life. How does double effect apply?',
      a: 'The act (relieving pain) is good; the intention is relief, not death; the bad effect is not the means to the good; and relief from severe pain is proportionate. On those conditions many apply double effect to permit it. Its use in such cases is still debated.',
    },
    pitfall: ['Aquinas thought reason could prove every Christian doctrine.', 'He held that some truths (the Trinity, for example) are known only by revelation.'],
    extension: ['The Third Way', 'Is the step from “each thing can fail to exist” to “at some time nothing existed” valid? Explain.'],
    checks: [
      { p: r`Ibn Rushd died in 1198. How many years later did Aquinas die (1274)?`, hint: 'Subtract.', num: 76, tol: 0, why: '1274 − 1198 = 76 years.' },
      { p: r`Aristotle died in 322 BCE. How many years before Aquinas’ death (1274 CE)?`, hint: 'No year 0.', num: 1595, tol: 0, why: '322 + 1274 − 1 = 1595 years.' },
    ],
    qs: [
      nq('application', r`Three of the Five Ways (motion, causation, contingency) argue from change or dependence. What fraction is that (decimal)?`, 0.6, 0.001, '3 / 5 = 0.6.', 'Five Ways'),
      nq('application', r`Ibn Sīnā died in 1037. How many years before Aquinas’ death (1274)?`, 237, 0, '1274 − 1037 = 237 years.', 'Chronology'),
      nq('application', r`Suppose an action saves 5 people and foreseeably harms 1. What is the ratio of saved to harmed?`, 5, 0, '5 / 1 = 5.', 'Double effect'),
      mc('concept', 'According to Aquinas, what is natural law?', [
        ['Rational creatures’ share in the eternal law, grasped through basic human goods', 'Correct.'],
        ['The laws of physics', 'Different sense of “law”.'],
        ['Whatever a ruler commands', 'That is human law, and only if just.'],
        ['Revealed scripture', 'That is divine law.'],
      ], 'Reason grasping goods.', 'Natural law'),
      mc('transfer', 'A soldier bombs a munitions factory, foreseeing but not intending civilian deaths nearby. Which principle is usually invoked?', [
        ['Double effect', 'Correct.'],
        ['Ockham’s razor', 'Parsimony.'],
        ['The ontological argument', 'About God.'],
        ['The privation theory', 'About evil’s nature.'],
      ], 'Intended versus foreseen.', 'Ethics'),
      mc('interpretation', 'Critics say the line between “intended” and “merely foreseen” is too easy to manipulate. What is a fair response?', [
        ['The distinction matters morally for many, but the proportionality condition is meant to stop abuse; how well it works is debated', 'Correct.'],
        ['The distinction is meaningless', 'Many accept it.'],
        ['The principle has no conditions', 'It has several.'],
        ['Aquinas rejected double effect', 'It derives from his work.'],
      ], 'Defend and qualify.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u5-5-5',
    title: 'Ockham and nominalism',
    core: r`William of Ockham (c. 1288–1348) was a Franciscan logician who argued that only individual things exist; universals are signs in the mind and language. He is remembered for the principle of parsimony called Ockham’s razor.

**Context.** Ockham studied at Oxford, was summoned to the papal court at Avignon, quarrelled with Pope John XXII about Franciscan poverty and spent his last years in Munich. He died around the time the Black Death reached Europe.

**Central question.** What exists, and what do general words like “human” or “white” refer to?

**Key ideas.** Nominalism: everything that exists outside the mind is individual. A universal is a concept, a natural sign that stands for many individuals. The razor: do not posit entities without necessity. Divine omnipotence: God could do anything that involves no contradiction, so the order of nature is contingent. Supposition theory explains how terms stand for things in sentences.

**An argument.** Against real universals: (1) if a universal “humanity” existed wholly in Socrates and wholly in Plato, the same thing would be in two places at once; (2) if it existed partly in each, it would not be one universal; (3) both options fail; (4) so there are no real universals outside the mind.

**Primary texts.** *Summa Logicae*; *Ordinatio* (commentary on the *Sentences*); political works on papal power.

**Objections and debates.** Realists reply that without real natures we cannot explain why concepts apply truly to many things. Did nominalism prepare the way for modern science, or for scepticism?

**Connections.** Boethius’ problem of universals (5.2); British empiricism (6.3); modern debates on parsimony in science.`,
    terms: [
      ['Nominalism', 'The view that only individuals exist; universals are names or concepts.'],
      ['Realism (universals)', 'The view that universals exist outside the mind.'],
      ['Ockham’s razor', 'Do not multiply entities beyond necessity.'],
      ['Natural sign', 'A mental concept that signifies naturally, not by convention.'],
      ['Supposition', 'The way a term stands for things in a sentence.'],
      ['Contingency', 'Being otherwise possible; the world need not be as it is.'],
    ],
    math: [[r`\text{saving} = n_A - n_B`, 'Entities saved by the simpler theory.']],
    example: {
      title: 'Using the razor',
      q: 'Two theories explain the same observations. One posits invisible spirits as well as known causes; the other posits only the known causes. What does the razor recommend?',
      a: 'Prefer the theory with fewer entities, unless the extra entities are needed to explain something. The razor is a rule of method, not a proof that the spirits do not exist.',
    },
    pitfall: ['Ockham’s razor says the simplest theory is always true.', 'It is a rule for choosing among theories that explain equally well; simplicity is not truth.'],
    extension: ['Razor in science', 'Find a case from science where adding an entity (a new particle or planet) turned out to be necessary.'],
    checks: [
      { p: r`Ockham lived c. 1288–1348. How many years did he live?`, hint: 'Subtract.', num: 60, tol: 0, why: '1348 − 1288 = 60 years.' },
      { p: r`Theory A posits 5 kinds of entity; theory B explains the same data with 3. How many kinds does the razor save?`, hint: 'Subtract.', num: 2, tol: 0, why: '5 − 3 = 2.' },
    ],
    qs: [
      nq('application', r`Aquinas died in 1274. How many years later was Ockham born (1288)?`, 14, 0, '1288 − 1274 = 14 years.', 'Chronology'),
      nq('application', r`A realist counts 10 red apples plus one universal “redness”. How many entities is that?`, 11, 0, '10 + 1 = 11; the nominalist counts 10.', 'Universals'),
      nq('application', r`The Black Death in Europe ended in 1350. How many years after Ockham’s death (1348)?`, 2, 0, '1350 − 1348 = 2 years.', 'Chronology'),
      mc('concept', 'What is nominalism?', [
        ['The view that only individuals exist and universals are mental signs', 'Correct.'],
        ['The view that universals are more real than individuals', 'That is Platonic realism.'],
        ['The view that names are arbitrary sounds with no meaning', 'Ockham gives a theory of meaning.'],
        ['The view that God does not exist', 'Ockham was a friar.'],
      ], 'Individuals only.', 'Universals'),
      mc('transfer', 'A doctor rules out a rare syndrome because a common infection explains all symptoms. Which principle is at work?', [
        ['Ockham’s razor (parsimony)', 'Correct.'],
        ['Double effect', 'Ethics.'],
        ['Privation', 'Augustine.'],
        ['Illumination', 'Augustine’s theory of knowledge.'],
      ], 'Prefer the simpler sufficient explanation.', 'Method'),
      mc('interpretation', 'Some historians say nominalism helped modern science; others say it fed scepticism. What is the balanced view?', [
        ['Both influences are argued for; nominalism stressed individual things and contingency, which could support either outcome', 'Correct.'],
        ['Nominalism had no influence', 'It was widely taught.'],
        ['It caused the Scientific Revolution alone', 'Too strong.'],
        ['It was purely a religious doctrine', 'It is a logical and metaphysical view.'],
      ], 'Contested influence.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 6: Early Modern Philosophy ---------------- */
  {
    id: 'hp-u6-6-1',
    title: 'Descartes',
    core: r`René Descartes (1596–1650) tried to rebuild knowledge on foundations that could not be doubted. He also invented the coordinate method that joins algebra and geometry.

**Context.** The new sciences of Galileo and others challenged Aristotelian learning, and religious wars divided Europe. Descartes, educated by Jesuits, served as a soldier, then lived mostly in the Netherlands, and died in Stockholm.

**Central question.** What can be known with certainty, and how do mind and body relate?

**Key ideas.** Method of doubt: reject anything that can be doubted, using the senses’ errors, the dream argument and the hypothesis of an evil deceiver. The cogito: “I think, therefore I am” survives all doubt. Clear and distinct perception is a criterion of truth, secured by a non-deceiving God. Dualism: mind is a thinking, non-extended substance; body is extended, non-thinking substance. Analytic geometry: points as pairs of numbers, curves as equations.

**An argument.** The cogito: (1) I can doubt everything about the world; (2) but doubting is a kind of thinking; (3) whatever thinks must exist while it thinks; (4) so I exist whenever I think.

**Primary texts.** *Discourse on Method*; *Meditations on First Philosophy*; *Principles of Philosophy*; correspondence with Elisabeth of Bohemia.

**Objections and debates.** Elisabeth of Bohemia asked how an unextended mind can move a body. The “Cartesian circle”: Descartes proves God from clear and distinct ideas, then uses God to guarantee them. Does the cogito show a substantial self, or only that thinking is occurring?

**Connections.** Augustine’s *si fallor, sum* (5.1); rationalism (6.4); philosophy of mind (12.1).`,
    terms: [
      ['Method of doubt', 'Rejecting whatever can be doubted to find certainty.'],
      ['Cogito', '“I think, therefore I am.”'],
      ['Substance dualism', 'Mind and body are distinct kinds of substance.'],
      ['Evil deceiver', 'A hypothesis that a powerful being deceives us about everything.'],
      ['Clear and distinct', 'Descartes’ mark of perceptions that cannot be false.'],
      ['Cartesian coordinates', 'Locating points by ordered pairs of numbers.'],
    ],
    math: [[r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`, 'Distance between two points in Cartesian coordinates.']],
    example: {
      title: 'The dream argument',
      q: 'Why can Descartes not rule out that he is dreaming right now?',
      a: 'There are no sure signs that distinguish waking from dreaming experience. So any belief based on present sensation could be false, and he sets those beliefs aside until they can be secured.',
    },
    pitfall: ['Descartes was a sceptic.', 'He used doubt as a method to defeat scepticism and reach certainty.'],
    extension: ['Elisabeth’s challenge', 'Write Elisabeth’s objection in three premises. How might a dualist reply?'],
    checks: [
      { p: r`Descartes lived 1596–1650. How many years did he live?`, hint: 'Subtract.', num: 54, tol: 0, why: '1650 − 1596 = 54 years.' },
      { p: r`What is the distance between the points (1, 2) and (4, 6)?`, hint: 'Use the distance formula.', num: 5, tol: 0, why: '√(3² + 4²) = √25 = 5.' },
    ],
    qs: [
      nq('application', r`Ockham died in 1348. How many years before Descartes’ birth (1596)?`, 248, 0, '1596 − 1348 = 248 years.', 'Chronology'),
      nq('application', r`What is the slope of the line through (0, 1) and (2, 5)?`, 2, 0, '(5 − 1) / (2 − 0) = 2.', 'Coordinates'),
      nq('application', r`Suppose each of three independent sense reports is reliable with probability 0.9. What is the probability all three are reliable?`, 0.729, 0.001, '0.9³ = 0.729.', 'Doubt'),
      mc('concept', 'Why does the cogito survive the evil deceiver hypothesis?', [
        ['Even being deceived requires that I think, and so that I exist', 'Correct.'],
        ['Because God guarantees it', 'God comes later.'],
        ['Because the senses confirm it', 'Senses are doubted.'],
        ['Because it is a law of physics', 'Not physical.'],
      ], 'Self-verifying.', 'Cogito'),
      mc('transfer', 'A brain-in-a-vat film asks whether your whole world could be simulated. Which Cartesian device is this?', [
        ['The evil deceiver (radical sceptical hypothesis)', 'Correct.'],
        ['Analytic geometry', 'Maths.'],
        ['The wax argument', 'About knowing bodies.'],
        ['The ontological argument', 'About God.'],
      ], 'Global sceptical scenario.', 'Scepticism'),
      mc('interpretation', 'Elisabeth of Bohemia asked how an unextended mind moves a body. What is the best assessment?', [
        ['It identifies a real difficulty for substance dualism that later thinkers still discuss', 'Correct.'],
        ['It was answered decisively by Descartes', 'His replies were unsatisfying even to him.'],
        ['It misunderstands dualism', 'It targets its core.'],
        ['It is a theological objection only', 'It is metaphysical.'],
      ], 'The interaction problem.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u6-6-2',
    title: 'Spinoza and Leibniz',
    core: r`Baruch Spinoza (1632–1677) and Gottfried Wilhelm Leibniz (1646–1716) built rationalist systems that answered Descartes’ dualism in opposite ways: one substance, or infinitely many.

**Context.** Spinoza, from Amsterdam’s Portuguese-Jewish community, was expelled from it and earned money grinding lenses. Leibniz was a diplomat, librarian and mathematician who co-invented the calculus and corresponded with scholars across Europe. They met once, in 1676.

**Central question.** What is the ultimate structure of reality, and what place do freedom and evil have in it?

**Key ideas.** Spinoza: there is only one substance, God or Nature (*Deus sive Natura*); mind and body are two attributes of the same thing; everything follows necessarily; freedom is understanding necessity; emotions are mastered by understanding their causes. Leibniz: reality consists of simple, mind-like substances (monads) without windows, coordinated by a pre-established harmony; the principle of sufficient reason (nothing is without a reason) and the identity of indiscernibles; this is the best of all possible worlds. He also devised binary arithmetic.

**An argument.** Leibniz on the best world: (1) God is omniscient, omnipotent and perfectly good; (2) such a being would choose the best of the possible worlds; (3) God created this world; (4) so this is the best possible world, even if parts of it contain evil.

**Primary texts.** Spinoza, *Ethics* (set out in geometrical order); *Theological-Political Treatise*. Leibniz, *Monadology*; *Discourse on Metaphysics*; *Theodicy*.

**Objections and debates.** Is Spinoza a pantheist or an atheist? Does his necessitarianism leave room for ethics? Voltaire mocked Leibniz’s optimism after the Lisbon earthquake. Do monads really explain interaction?

**Connections.** Descartes (6.1); the calculus and logic; Kant (7.3) and German idealism (unit 8).`,
    terms: [
      ['Substance monism', 'There is only one substance (Spinoza).'],
      ['Deus sive Natura', '“God or Nature”: Spinoza’s identification.'],
      ['Monad', 'Leibniz’s simple, mind-like substance.'],
      ['Pre-established harmony', 'God’s coordination of monads without interaction.'],
      ['Sufficient reason', 'Nothing happens without a reason why it is so and not otherwise.'],
      ['Identity of indiscernibles', 'No two things share all properties.'],
    ],
    math: [[r`1101_2 = 1\cdot 2^3+1\cdot 2^2+0\cdot 2+1 = 13`, 'Leibniz’s binary notation.']],
    example: {
      title: 'Geometrical order',
      q: 'Why did Spinoza write the Ethics like Euclid, with definitions, axioms and propositions?',
      a: 'He thought reality is a necessary system, so true philosophy should show how each truth follows from first principles, as in geometry. The form expresses the content.',
    },
    pitfall: ['Spinoza believed in a personal God who answers prayers.', 'His God is Nature itself, without purposes or emotions.'],
    extension: ['Best possible world?', 'State one objection to Leibniz’s optimism and his likely reply.'],
    checks: [
      { p: r`Spinoza lived 1632–1677. How many years did he live?`, hint: 'Subtract.', num: 45, tol: 0, why: '1677 − 1632 = 45 years.' },
      { p: r`Write 13 in Leibniz’s binary notation (enter the digits as a number).`, hint: '8 + 4 + 1.', num: 1101, tol: 0, why: '13 = 8 + 4 + 1 = 1101₂.' },
    ],
    qs: [
      nq('application', r`Leibniz lived 1646–1716. How many years did he live?`, 70, 0, '1716 − 1646 = 70 years.', 'Chronology'),
      nq('application', r`What number is 1011 in binary?`, 11, 0, '8 + 0 + 2 + 1 = 11.', 'Binary'),
      nq('application', r`How many years older was Spinoza (born 1632) than Leibniz (born 1646)?`, 14, 0, '1646 − 1632 = 14 years.', 'Chronology'),
      mc('concept', 'How does Spinoza answer Descartes’ mind–body problem?', [
        ['Mind and body are two attributes of one substance, so no interaction is needed', 'Correct.'],
        ['The mind moves the body through the pineal gland', 'That is Descartes.'],
        ['Only bodies exist', 'He keeps thought as an attribute.'],
        ['Monads coordinate them', 'That is Leibniz.'],
      ], 'Dual-aspect monism.', 'Mind and body'),
      mc('transfer', 'An investigator refuses to accept that a fire “just happened” without a cause. Which principle is she using?', [
        ['The principle of sufficient reason', 'Correct.'],
        ['Identity of indiscernibles', 'About sameness.'],
        ['Ockham’s razor', 'About parsimony.'],
        ['The cogito', 'About self-knowledge.'],
      ], 'Everything has a reason.', 'Principles'),
      mc('interpretation', 'Voltaire’s Candide mocks the idea that this is the best possible world. How strong is the satire as an objection?', [
        ['It challenges the plausibility of optimism, but Leibniz’s claim concerns the whole, so satire alone does not refute it', 'Correct.'],
        ['It refutes Leibniz logically', 'Satire is not proof.'],
        ['It misrepresents nothing', 'It simplifies Leibniz.'],
        ['It is irrelevant to philosophy', 'It sparked real debate.'],
      ], 'Rhetoric versus argument.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u6-6-3',
    title: 'Locke, Berkeley and Hume',
    core: r`The British empiricists John Locke (1632–1704), George Berkeley (1685–1753) and David Hume (1711–1776) held that all ideas come from experience, and followed that thought to increasingly radical conclusions.

**Context.** Locke wrote amid England’s political crises and the new science of Boyle and Newton. Berkeley was an Irish Anglican bishop worried about materialism and atheism. Hume, a Scot of the Enlightenment, wrote philosophy, history and essays.

**Central question.** What can we know if all our ideas come from experience?

**Key ideas.** Locke: the mind begins as a blank slate; simple ideas come from sensation and reflection; primary qualities (shape, motion) resemble things, secondary qualities (colour, taste) do not; personal identity consists in continuity of consciousness. Berkeley: to be is to be perceived (*esse est percipi*); there is no mind-independent matter; God perceives things continuously. Hume: impressions and ideas; the problem of induction (no non-circular reason to expect the future to resemble the past); causation is constant conjunction plus habit; the self is a bundle of perceptions; “is” does not entail “ought”.

**An argument.** Hume’s problem of induction: (1) inferences from observed to unobserved cases assume nature is uniform; (2) that assumption is not known a priori, since its denial is not contradictory; (3) nor by experience without circularity; (4) so inductive inference has no rational justification, though custom makes us rely on it.

**Primary texts.** Locke, *An Essay Concerning Human Understanding*; *Two Treatises of Government*. Berkeley, *Principles of Human Knowledge*; *Three Dialogues*. Hume, *A Treatise of Human Nature*; *An Enquiry Concerning Human Understanding*.

**Objections and debates.** Does Berkeley’s idealism collapse into solipsism? Can induction be justified probabilistically? Reid defended common sense against Hume.

**Connections.** Rationalism versus empiricism (6.4); Kant’s answer to Hume (7.3); logical positivism (11.3).`,
    terms: [
      ['Tabula rasa', 'The mind as a blank slate before experience.'],
      ['Primary and secondary qualities', 'Qualities in objects versus powers to cause sensations.'],
      ['Esse est percipi', '“To be is to be perceived” (Berkeley).'],
      ['Problem of induction', 'Hume’s doubt about inference from past to future.'],
      ['Constant conjunction', 'Regular succession: Hume’s analysis of cause.'],
      ['Bundle theory', 'The self as a collection of perceptions.'],
    ],
    math: [[r`P(\text{next success}) = \frac{s+1}{n+2}`, 'Laplace’s rule of succession, a later probabilistic reply.']],
    example: {
      title: 'Billiard balls',
      q: 'One billiard ball strikes another and the second moves. What, according to Hume, do we actually observe?',
      a: 'We see one event followed by another, repeatedly. We never observe a necessary connection; the sense of necessity comes from the habit of expecting the second event after the first.',
    },
    pitfall: ['Hume says we should stop using induction.', 'He says we cannot justify it by reason, but nature makes us rely on it anyway.'],
    extension: ['The sun will rise', 'Is it reasonable to expect the sun to rise tomorrow? Give Hume’s answer and one reply.'],
    checks: [
      { p: r`Locke lived 1632–1704. How many years did he live?`, hint: 'Subtract.', num: 72, tol: 0, why: '1704 − 1632 = 72 years.' },
      { p: r`Hume lived 1711–1776. How many years did he live?`, hint: 'Subtract.', num: 65, tol: 0, why: '1776 − 1711 = 65 years.' },
    ],
    qs: [
      nq('application', r`Berkeley lived 1685–1753. How many years did he live?`, 68, 0, '1753 − 1685 = 68 years.', 'Chronology'),
      nq('application', r`Laplace’s rule of succession: after 10 successes in 10 trials, the probability of a success next time is (s+1)/(n+2). Give it to three decimals.`, 0.917, 0.001, '11 / 12 ≈ 0.917.', 'Induction'),
      nq('application', r`Locke’s Two Treatises appeared in 1689. How old was Locke (born 1632) that year?`, 57, 0, '1689 − 1632 = 57.', 'Chronology'),
      mc('concept', 'What is Hume’s problem of induction?', [
        ['We cannot justify, without circularity, the assumption that the future will resemble the past', 'Correct.'],
        ['Induction always gives false results', 'It often works.'],
        ['Deduction is unreliable', 'Not his claim.'],
        ['We have no experiences', 'Experience is his starting point.'],
      ], 'Justification, not reliability.', 'Induction'),
      mc('transfer', 'A tree falls in an empty forest. Who would say it still exists because God perceives it?', [
        ['Berkeley', 'Correct.'],
        ['Locke', 'Accepts material substance.'],
        ['Hume', 'Sceptical about God and substance.'],
        ['Descartes', 'A dualist.'],
      ], 'Esse est percipi.', 'Idealism'),
      mc('interpretation', 'Is Hume a sceptic who destroys knowledge or a naturalist who explains belief?', [
        ['He is read both ways: sceptical about rational justification, naturalist about how belief arises', 'Correct.'],
        ['Purely a sceptic', 'Ignores his science of human nature.'],
        ['Purely a naturalist', 'Ignores his doubts.'],
        ['Neither; he was a rationalist', 'He was an empiricist.'],
      ], 'Two readings.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u6-6-4',
    title: 'Rationalism versus empiricism',
    core: r`Early modern philosophers debated whether knowledge comes mainly from reason or from experience. The labels “rationalist” (Descartes, Spinoza, Leibniz) and “empiricist” (Locke, Berkeley, Hume) are later simplifications, but they mark a real dispute.

**Context.** The new science combined mathematics with experiment. Philosophers asked which part supplied certainty.

**Central question.** Are there innate ideas or truths known a priori that tell us about the world?

**Key ideas.** Rationalists: some ideas are innate (God, self, number); reason can grasp necessary truths about reality; the senses are confused. Empiricists: there are no innate ideas; every idea traces to experience; a priori knowledge concerns only relations of ideas (Hume’s fork: relations of ideas versus matters of fact). Leibniz’s reply to Locke: the mind is like veined marble whose grain predisposes it to certain shapes. Molyneux’s problem: would a person born blind, given sight, recognise by sight a cube they knew by touch?

**An argument.** Hume’s fork: (1) all meaningful claims are either relations of ideas (known a priori, necessary) or matters of fact (known by experience, contingent); (2) a claim that is neither, such as much metaphysics, has no content; (3) so “commit it to the flames”.

**Primary texts.** Descartes, *Meditations*; Locke, *Essay*, Book I; Leibniz, *New Essays on Human Understanding*; Hume, *Enquiry*.

**Objections and debates.** Is Hume’s fork itself a relation of ideas or a matter of fact? Modern learning theory blends innate structures with experience, as probability updates mix prior expectations with evidence.

**Connections.** Kant’s synthesis (7.3); logical positivism (11.3); Quine on the analytic–synthetic distinction (11.4); cognitive science (12.1).`,
    terms: [
      ['Rationalism', 'Reason is a main source of substantive knowledge.'],
      ['Empiricism', 'Experience is the source of all ideas and knowledge of fact.'],
      ['Innate ideas', 'Ideas present in the mind before experience.'],
      ['A priori / a posteriori', 'Known independently of / through experience.'],
      ['Hume’s fork', 'Relations of ideas versus matters of fact.'],
      ['Molyneux’s problem', 'Whether sight alone would recognise shapes known by touch.'],
    ],
    math: [[r`P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E\mid H)P(H)+P(E\mid\neg H)P(\neg H)}`, 'Bayes’ rule: a modern model of prior expectation plus evidence.']],
    example: {
      title: 'Molyneux’s problem',
      q: 'Locke answered no: a newly sighted person would not recognise the cube by sight. What does this answer assume?',
      a: 'That the link between visual and tactile ideas is learned by experience, not innate. Studies of people whose sight was restored suggest that immediate recognition is poor but improves quickly, which does not settle the debate cleanly.',
    },
    pitfall: ['Rationalists ignored experience and empiricists ignored reason.', 'Both camps used both; they disagreed about which grounds substantive knowledge.'],
    extension: ['Veined marble', 'Explain Leibniz’s marble image. Does it concede anything to Locke?'],
    checks: [
      { p: r`Prior P(H) = 0.5; P(E|H) = 0.8; P(E|not H) = 0.2. What is P(H|E)?`, hint: 'Bayes’ rule.', num: 0.8, tol: 0.001, why: '0.4 / (0.4 + 0.1) = 0.8.' },
      { p: r`Kant was born in 1724. How many years after Descartes’ death (1650)?`, hint: 'Subtract.', num: 74, tol: 0, why: '1724 − 1650 = 74 years.' },
    ],
    qs: [
      nq('application', r`Prior P(H) = 0.2; P(E|H) = 0.9; P(E|not H) = 0.3. What is P(H|E) (three decimals)?`, 0.429, 0.001, '0.18 / (0.18 + 0.24) = 0.18 / 0.42 ≈ 0.429.', 'Bayes'),
      nq('application', r`Hume was born in 1711 and Leibniz died in 1716. How many years overlap?`, 5, 0, '1716 − 1711 = 5 years.', 'Chronology'),
      nq('application', r`Prior P(H) = 0.8; P(E|H) = 0.8; P(E|not H) = 0.2. What is P(H|E) (three decimals)?`, 0.941, 0.001, '0.64 / (0.64 + 0.04) = 0.64 / 0.68 ≈ 0.941.', 'Bayes'),
      mc('concept', 'What is Hume’s fork?', [
        ['The division of knowledge into relations of ideas and matters of fact', 'Correct.'],
        ['A dilemma about free will', 'Different.'],
        ['The claim that all ideas are innate', 'Opposite.'],
        ['A theory of causation by necessity', 'He denies observed necessity.'],
      ], 'Two kinds of knowledge.', 'Empiricism'),
      mc('transfer', 'A linguist argues that children learn grammar too fast from too little data for it to be wholly learned. Which side is this closer to?', [
        ['Rationalism (innate structure)', 'Correct.'],
        ['Empiricism (blank slate)', 'Opposite.'],
        ['Nominalism', 'About universals.'],
        ['Idealism', 'About matter.'],
      ], 'Poverty of the stimulus.', 'Innateness'),
      mc('interpretation', 'Is the rationalist–empiricist split an accurate picture of early modern philosophy?', [
        ['It is a useful later simplification that hides overlaps and differences within each group', 'Correct.'],
        ['It is exactly how they described themselves', 'The labels are later.'],
        ['It is wholly false', 'It marks real disputes.'],
        ['Only Kant used the labels', 'Historians still use them.'],
      ], 'Useful but simplified.', 'Historiography', 3),
    ],
  },
];
