import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 3–4: Chinese and Islamic philosophy.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpB: NoteSpec[] = [
  /* ---------------- Unit 3: Chinese Philosophy ---------------- */
  {
    id: 'hp-u3-3-1',
    title: 'Confucius and Mencius',
    core: r`Confucius (traditionally 551–479 BCE) taught that a good society rests on cultivated persons who practise humaneness and ritual propriety. Mencius (c. 372–289 BCE) argued that human nature is good.

**Context.** Confucius lived as the Zhou order was breaking down into rival states. He taught students of many backgrounds and served briefly in government. His sayings were collected by students as the *Analects*. Mencius travelled between courts advising rulers to govern by benevolence.

**Central question.** How can people become good, and how should rulers govern?

**Key ideas.** *Ren* (humaneness) is care for others, starting from family; *li* (ritual propriety) gives that care its proper form; *xiao* (filial piety) is its root. The *junzi* (exemplary person) leads by moral example rather than punishment. The “rectification of names”: social roles must match their names. Mencius: everyone has four “sprouts” of virtue (compassion, shame, deference and the sense of right and wrong), which grow with cultivation. He proposed the “well-field” system, in which nine plots are arranged like the character 井, with eight family plots around a shared public plot.

**An argument.** Mencius’ child at the well: (1) anyone who suddenly sees a child about to fall into a well feels alarm and compassion; (2) this is not for reward, reputation or dislike of the cries; (3) so compassion is part of human nature; (4) so human nature has the sprouts of goodness.

**Primary texts.** *Analects*; *Mencius*; *Xunzi* (for the opposing view that human nature is bad).

**Objections and debates.** Xunzi (c. 310–237 BCE) argued that goodness is acquired through ritual and teachers, like straightening warped wood. Critics ask whether Confucian ethics is too hierarchical, especially for women.

**Connections.** Compare Aristotle’s virtue ethics and habituation; modern care ethics; Neo-Confucianism.`,
    terms: [
      ['Ren', 'Humaneness, benevolence: the central Confucian virtue.'],
      ['Li (ritual)', 'Ritual propriety: the forms of respectful conduct.'],
      ['Junzi', 'The exemplary or cultivated person.'],
      ['Xiao', 'Filial piety: respect and care for parents.'],
      ['Four sprouts', 'Mencius’ innate beginnings of virtue.'],
      ['Rectification of names', 'Making roles and conduct match their names.'],
    ],
    math: [[r`\text{share}=\frac{\text{public plots}}{\text{all plots}}`, 'The public share of the well-field.']],
    example: {
      title: 'Governing by example',
      q: 'Confucius said that if you lead people with punishments they will avoid them but feel no shame, while if you lead with virtue and ritual they will have shame and correct themselves. What is the claim?',
      a: 'Laws can control behaviour but cannot make people good; moral leadership shapes character. This is a claim about how virtue is learned, not a rejection of law altogether.',
    },
    pitfall: ['Confucianism is just obedience to authority.', 'Confucius and Mencius held that rulers must be virtuous, and Mencius allowed that a tyrant loses the Mandate of Heaven and may be removed.'],
    extension: ['Mencius against Xunzi', 'Set out both sides of the debate on human nature. Which observations does each side explain best?'],
    checks: [
      { p: r`Confucius’ traditional dates are 551–479 BCE. How many years did he live?`, hint: 'Subtract.', num: 72, tol: 0, why: '551 − 479 = 72 years.' },
      { p: r`How many years after Confucius’ death (479 BCE) was Mencius born (c. 372 BCE)?`, hint: 'Both BCE.', num: 107, tol: 0, why: '479 − 372 = 107 years.' },
    ],
    qs: [
      nq('application', r`Mencius is dated c. 372–289 BCE. How many years did he live?`, 83, 0, '372 − 289 = 83 years.', 'Chronology'),
      nq('application', r`Xunzi was born c. 310 BCE. How many years after Mencius (c. 372 BCE)?`, 62, 0, '372 − 310 = 62 years.', 'Chronology'),
      nq('application', r`In the well-field, 1 of 9 plots is public. What percentage is public (one decimal)?`, 11.1, 0.05, '1 / 9 ≈ 11.1%.', 'Well-field'),
      mc('concept', 'What do Mencius’ four sprouts show?', [
        ['That human nature contains beginnings of virtue that need cultivation', 'Correct.'],
        ['That people are fully good from birth', 'Sprouts must grow.'],
        ['That human nature is bad', 'That is Xunzi.'],
        ['That virtue comes only from law', 'The opposite.'],
      ], 'Innate but undeveloped goodness.', 'Human nature'),
      mc('transfer', 'A manager who wants an honest team models honesty herself instead of adding surveillance. Which Confucian idea is she applying?', [
        ['Leading by virtuous example rather than punishment', 'Correct.'],
        ['Rectification of names', 'Related to roles.'],
        ['Filial piety', 'About family.'],
        ['Legalist rewards', 'The opposite approach.'],
      ], 'Moral leadership.', 'Governance'),
      mc('interpretation', 'Critics say Confucian ethics is patriarchal. What is the most balanced response?', [
        ['Historical Confucianism did support hierarchy, but some argue its core virtues can be separated from those roles', 'Correct.'],
        ['There is nothing to the criticism', 'Historical practice supports it.'],
        ['Confucianism must be rejected entirely', 'Ignores the debate.'],
        ['Confucius never discussed roles', 'Roles are central.'],
      ], 'Weigh critique and reconstruction.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u3-3-2',
    title: 'Laozi and Zhuangzi',
    core: r`Daoism takes its name from the *dao*, the “way” of nature. The *Daodejing*, attributed to Laozi (probably sixth century BCE in tradition, though the text is likely later), and the *Zhuangzi* (Zhuang Zhou, fourth century BCE) teach spontaneity and the limits of fixed distinctions.

**Context.** Like Confucius, the Daoists responded to disorder, but they doubted that more rules and rituals would help.

**Central question.** How can one live in harmony with the way of things?

**Key ideas.** The dao that can be spoken is not the constant dao. Effortless action (*wu wei*): acting without forcing, like water that overcomes the hard by yielding. Emptiness is useful: thirty spokes share one hub, and it is the empty centre that makes the wheel work. Zhuangzi questions fixed perspectives: he dreamt he was a butterfly and asked whether he was a butterfly dreaming of being Zhuangzi. Cook Ding carves an ox by following its natural joints, so that his knife stays sharp for nineteen years.

**An argument.** Zhuangzi’s perspectivism: (1) people sleeping in damp places get ill, eels do not; (2) monkeys live happily in trees where people are afraid; (3) there is no neutral standard that ranks these preferences; (4) so our distinctions of right and wrong are relative to perspectives, and wisdom is the flexibility to move between them.

**Primary texts.** *Daodejing* (traditionally 81 short chapters, in two parts, *Dao* and *De*); *Zhuangzi* (inner chapters especially).

**Objections and debates.** Is Zhuangzi a sceptic, a relativist or a mystic? Is wu wei a political doctrine (rule lightly) or a personal skill?

**Connections.** Daoism shaped Chan (Zen) Buddhism and Chinese art. Compare Heraclitus on change and Heidegger’s “letting be”.`,
    terms: [
      ['Dao', 'The way: the pattern of nature and of right living.'],
      ['De', 'Virtue or potency that comes from following the dao.'],
      ['Wu wei', 'Effortless, non-forcing action.'],
      ['Ziran', 'Spontaneity, being “so of itself”.'],
      ['Perspectivism', 'The view that judgements depend on standpoint.'],
      ['Uselessness', 'Zhuangzi’s theme that what seems useless can preserve life.'],
    ],
    math: [[r`\theta = \frac{360^\circ}{n}`, 'The angle between n equally spaced spokes.']],
    example: {
      title: 'Cook Ding’s knife',
      q: 'A good cook changes his knife once a year, an ordinary cook once a month; Cook Ding’s has lasted 19 years. What does the story teach?',
      a: 'Skill that follows the natural structure of things wastes no effort and does no damage. The story models wu wei: mastery is not force but attunement.',
    },
    pitfall: ['Wu wei means doing nothing.', 'It means acting without forcing, in harmony with circumstances; Cook Ding is extremely active and skilled.'],
    extension: ['The butterfly dream', 'What exactly does the butterfly dream show? Compare it with Descartes’ dream argument.'],
    checks: [
      { p: r`The *Daodejing* is traditionally divided into a *Dao* part of 37 chapters and a *De* part of 44. How many chapters in all?`, hint: 'Add.', num: 81, tol: 0, why: '37 + 44 = 81.' },
      { p: r`An ordinary cook changes knives 12 times a year. How many knives would he use in the 19 years Cook Ding’s knife has lasted?`, hint: 'Multiply.', num: 228, tol: 0, why: '12 × 19 = 228 knives.' },
    ],
    qs: [
      nq('application', r`Thirty spokes share one hub. What is the angle between adjacent spokes (degrees)?`, 12, 0, '360 / 30 = 12°.', 'Emptiness'),
      nq('application', r`A good cook changes knives once a year. How many knives in 19 years?`, 19, 0, '1 × 19 = 19.', 'Cook Ding'),
      nq('application', r`A reader studies the 81 chapters evenly over 9 weeks. How many chapters a week?`, 9, 0, '81 / 9 = 9.', 'Reading'),
      mc('concept', 'What is wu wei?', [
        ['Acting without forcing, in harmony with the way of things', 'Correct.'],
        ['Total inactivity', 'A common misreading.'],
        ['Strict ritual practice', 'Confucian.'],
        ['Universal love', 'Mohist.'],
      ], 'Effortless action.', 'Wu wei'),
      mc('transfer', 'A judo teacher tells students to use the opponent’s force rather than resisting it. Which Daoist image fits?', [
        ['Water overcoming the hard by yielding', 'Correct.'],
        ['The butterfly dream', 'About perspective.'],
        ['Rectification of names', 'Confucian.'],
        ['The well-field', 'Mencian.'],
      ], 'Daoist ideas in practice.', 'Wu wei'),
      mc('interpretation', 'Scholars disagree whether Zhuangzi is a sceptic or a mystic. What evidence supports reading him as a sceptic?', [
        ['His arguments that no neutral standard ranks different creatures’ preferences', 'Correct.'],
        ['His praise of Confucius', 'Not typical.'],
        ['His legal code', 'He wrote none.'],
        ['His dates', 'Irrelevant.'],
      ], 'Read arguments to classify a thinker.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u3-3-3',
    title: 'Mohism and Legalism',
    core: r`Mohists and Legalists offered rival answers to the disorder of the Warring States. Mozi (c. 470–390 BCE) argued for impartial care judged by its benefits; Legalists such as Han Fei (died 233 BCE) argued for strict laws, rewards and punishments.

**Context.** Mohists formed disciplined communities skilled in defensive warfare and logic. Han Fei, a student of Xunzi, wrote for rulers; his ideas guided the Qin state, which unified China in 221 BCE.

**Central question.** What makes a policy right, and how should a state be ordered?

**Key ideas.** Mohism: judge doctrines by three standards: their basis (the sage-kings), their verification (what people see and hear) and their use (whether they benefit the people). Impartial care (*jian ai*): care for others’ families and states as for one’s own. Oppose offensive war, lavish funerals and music that waste resources. Legalism: human beings follow self-interest; the ruler should rely on clear, public law (*fa*), the “two handles” of reward and punishment, techniques of control (*shu*) and positional power (*shi*), not on virtue.

**An argument.** Mozi against offensive war: (1) stealing a peach is wrong because it harms others for one’s own benefit; (2) killing a person is worse, for the same reason, more so; (3) attacking a state harms far more people for the attacker’s benefit; (4) so it is the greatest wrong, though rulers call it glorious.

**Primary texts.** *Mozi*; *Han Feizi*.

**Objections and debates.** Confucians said impartial care ignores the special duties of family. Legalism was blamed for the harshness and quick fall of the Qin.

**Connections.** Mohism is an early consequentialism; compare Bentham and Mill. Legalism has been compared with Machiavelli and Hobbes.`,
    terms: [
      ['Jian ai', 'Impartial or inclusive care.'],
      ['Three standards', 'Mozi’s tests of a doctrine: basis, verification and use.'],
      ['Fa', 'Law or standard: public rules applied equally.'],
      ['Two handles', 'Reward and punishment as the ruler’s tools.'],
      ['Shu', 'Techniques by which a ruler controls officials.'],
      ['Consequentialism', 'The view that actions are right according to their outcomes.'],
    ],
    math: [[r`\text{net benefit}=\sum b_i - \sum c_j`, 'A Mohist test: add benefits, subtract harms.']],
    example: {
      title: 'Weighing a policy',
      q: 'A policy gives 1,000 people a benefit of 2 each and imposes a cost of 5 on 200 people. What is its net benefit?',
      a: '1,000 × 2 − 200 × 5 = 2,000 − 1,000 = 1,000. A Mohist would approve it, though a critic might ask who bears the costs, a question about fairness that adding totals does not answer.',
    },
    pitfall: ['Legalism means the rule of law in the modern sense.', 'Legalist law served the ruler’s power; it was not a limit on the ruler or a guarantee of rights.'],
    extension: ['Mozi and Mill', 'Compare Mozi’s impartial care with Mill’s utilitarianism. What would each say about special duties to family?'],
    checks: [
      { p: r`Mozi is dated c. 470–390 BCE. How many years did he live?`, hint: 'Subtract.', num: 80, tol: 0, why: '470 − 390 = 80 years.' },
      { p: r`Han Fei died in 233 BCE; the Qin unified China in 221 BCE. How many years later?`, hint: 'Both BCE.', num: 12, tol: 0, why: '233 − 221 = 12 years.' },
    ],
    qs: [
      nq('application', r`Xunzi, Han Fei’s teacher, is dated c. 310–237 BCE. How many years did he live?`, 73, 0, '310 − 237 = 73 years.', 'Chronology'),
      nq('application', r`A policy benefits 1,000 people by 2 each and costs 200 people 5 each. What is its net benefit?`, 1000, 0, '2,000 − 1,000 = 1,000.', 'Consequences'),
      nq('application', r`Mozi was born c. 470 BCE; Confucius died in 479 BCE. How many years after Confucius’ death was Mozi born?`, 9, 0, '479 − 470 = 9 years.', 'Chronology'),
      mc('concept', 'By what standard did Mozi judge a doctrine’s worth most of all?', [
        ['Whether it benefits the people', 'Correct: the standard of use.'],
        ['Whether it follows ancient ritual', 'Mohists criticised elaborate ritual.'],
        ['Whether the ruler likes it', 'Closer to Legalism.'],
        ['Whether it is beautiful', 'Not his standard.'],
      ], 'Early consequentialism.', 'Mohism'),
      mc('transfer', 'A government sets clear public rules with automatic fines and bonuses and does not rely on officials’ goodwill. Whose approach is this?', [
        ['Legalism', 'Correct.'],
        ['Confucianism', 'Relies on virtue.'],
        ['Daoism', 'Rule lightly.'],
        ['Mohism', 'Focuses on benefit, not control.'],
      ], 'Identify the school.', 'Legalism'),
      mc('interpretation', 'Confucians said Mohist impartial care would destroy families. What is the strongest form of this objection?', [
        ['Moral life includes special obligations to family that impartial calculation cannot capture', 'Correct.'],
        ['Mohists hated families', 'Unfair caricature.'],
        ['Impartiality is impossible to define', 'Not the main point.'],
        ['Families are irrelevant to ethics', 'The opposite of the objection.'],
      ], 'Partiality versus impartiality.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u3-3-4',
    title: 'Neo-Confucianism',
    core: r`Neo-Confucianism renewed Confucian thought from the eleventh century onward, answering Buddhist and Daoist metaphysics with a Confucian account of the cosmos and the mind.

**Context.** Song dynasty scholars such as Zhou Dunyi, Cheng Yi and Zhu Xi (1130–1200) built a synthesis. Zhu Xi selected the Four Books (*Analects*, *Mencius*, *Great Learning*, *Doctrine of the Mean*), which became the basis of the civil service examinations for centuries. Wang Yangming (1472–1529), a Ming official and general, challenged Zhu Xi.

**Central question.** How is moral knowledge gained, and how does it relate to action?

**Key ideas.** Everything has *li* (principle, pattern) and *qi* (vital stuff). Zhu Xi: the principle of all things is complete in each mind but obscured; one recovers it by the “investigation of things”, studying the classics and the world one item at a time. Wang Yangming: principle is not outside the mind; the mind’s innate knowing (*liangzhi*) already knows the good; knowing and acting are one, since to know filial piety truly is already to practise it.

**An argument.** Wang’s unity of knowing and acting: (1) someone who says they know filial piety but does not practise it does not really know it; (2) real knowing of a smell is already disliking it, as with a foul smell; (3) so real moral knowledge already includes the motivation to act; (4) so knowing and acting are one.

**Primary texts.** Zhu Xi’s commentaries and *Reflections on Things at Hand*; Wang Yangming’s *Instructions for Practical Living*.

**Objections and debates.** Zhu Xi’s followers called Wang’s view too close to Chan Buddhism. Wang, as a young man, tried to “investigate” bamboo for days and fell ill, an anecdote he used against Zhu Xi’s method.

**Connections.** Neo-Confucianism shaped Korea and Japan. Compare Socrates’ claim that no one does wrong knowingly, and debates on moral motivation.`,
    terms: [
      ['Li (principle)', 'The pattern or principle that makes each thing what it is.'],
      ['Qi', 'Vital stuff or energy that makes up things.'],
      ['Investigation of things', 'Zhu Xi’s method of studying things to grasp their principle.'],
      ['Liangzhi', 'Innate knowing of the good (Wang Yangming).'],
      ['Unity of knowing and acting', 'Wang’s claim that true knowledge includes action.'],
      ['Four Books', 'The texts selected by Zhu Xi as the core of Confucian learning.'],
    ],
    math: [[r`a + b - 1`, 'Years from a BCE to b CE.']],
    example: {
      title: 'Knowing and doing',
      q: 'A student knows that lying is wrong but lies anyway. What would Wang Yangming say?',
      a: 'The student does not truly know: their knowing is obscured by selfish desire. True knowing is like smelling a foul smell, where knowing and disliking are one act.',
    },
    pitfall: ['Neo-Confucianism is just Confucius repeated.', 'It added a full metaphysics of principle and vital stuff, partly in response to Buddhism.'],
    extension: ['Wang and Socrates', 'Compare Wang’s unity of knowing and acting with Socratic intellectualism. Do they explain weakness of will the same way?'],
    checks: [
      { p: r`Zhu Xi is dated 1130–1200. How many years did he live?`, hint: 'Subtract.', num: 70, tol: 0, why: '1200 − 1130 = 70 years.' },
      { p: r`Wang Yangming is dated 1472–1529. How many years did he live?`, hint: 'Subtract.', num: 57, tol: 0, why: '1529 − 1472 = 57 years.' },
    ],
    qs: [
      nq('application', r`How many years after Zhu Xi’s death (1200) was Wang Yangming born (1472)?`, 272, 0, '1472 − 1200 = 272 years.', 'Chronology'),
      nq('application', r`Students learned the Four Books and the Five Classics. How many texts is that?`, 9, 0, '4 + 5 = 9.', 'Curriculum'),
      nq('application', r`How many years from Mencius’ death (c. 289 BCE) to Zhu Xi’s birth (1130 CE)?`, 1418, 0, '289 + 1130 − 1 = 1,418 years.', 'Chronology'),
      mc('concept', 'Where, for Wang Yangming, is moral principle found?', [
        ['In the mind’s innate knowing', 'Correct.'],
        ['Only in external things studied one by one', 'Closer to Zhu Xi.'],
        ['In law codes', 'Legalist.'],
        ['Nowhere', 'Not his view.'],
      ], 'Mind and principle.', 'Wang Yangming'),
      mc('transfer', 'A teacher says that a student who can recite safety rules but ignores them has not really learned them. Whose view is this close to?', [
        ['Wang Yangming’s unity of knowing and acting', 'Correct.'],
        ['Zhu Xi’s investigation of things', 'About study.'],
        ['Han Fei’s two handles', 'About sanctions.'],
        ['Zhuangzi’s perspectivism', 'About standpoints.'],
      ], 'Knowledge and action.', 'Unity'),
      mc('interpretation', 'Why did Zhu Xi’s followers accuse Wang of being a crypto-Buddhist?', [
        ['Because his turn inward to the mind resembled Chan Buddhist emphasis on mind and sudden insight', 'Correct.'],
        ['Because he was a monk', 'He was an official.'],
        ['Because he rejected ethics', 'He was a moralist.'],
        ['Because he wrote in Sanskrit', 'He wrote in Chinese.'],
      ], 'Polemics in context.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 4: Islamic Philosophy ---------------- */
  {
    id: 'hp-u4-4-1',
    title: 'Al-Kindī and al-Fārābī',
    core: r`Al-Kindī (died 873) was called “the philosopher of the Arabs”; al-Fārābī (died 950) was called “the Second Teacher”, after Aristotle. Together they made Greek philosophy a living tradition in Arabic.

**Context.** Under the Abbasid caliphs, Greek works were translated into Arabic, often via Syriac, by scholars such as Ḥunayn ibn Isḥāq. The sources give slightly different birth years for both men (al-Kindī c. 801 or 805, al-Fārābī c. 870 or 873).

**Central question.** How can philosophy (*falsafa*), drawn from Greek sources, be reconciled with revealed religion?

**Key ideas.** Al-Kindī: truth should be welcomed from any source, even foreign peoples; the world was created and is finite in time, since an actual infinite is impossible; he also wrote on optics, music and cryptanalysis. Al-Fārābī: logic is a universal grammar of thought; the “virtuous city” is ruled by a philosopher-prophet who expresses truths both by demonstration and in images for the people; a hierarchy of intellects flows from the First Cause.

**An argument.** Al-Kindī’s finitude argument: (1) an actual infinite body or time cannot exist; (2) if the world had no beginning, an infinite time would already have passed; (3) so the world had a beginning; (4) so it was created.

**Primary texts.** Al-Kindī’s *On First Philosophy*; al-Fārābī’s *The Principles of the Opinions of the Inhabitants of the Virtuous City*, *Enumeration of the Sciences*.

**Objections and debates.** Theologians of *kalām* distrusted the philosophers’ reliance on Greek reason; later philosophers (Ibn Sīnā) rejected al-Kindī’s proof of a beginning.

**Connections.** Al-Fārābī’s political philosophy adapts Plato’s *Republic*. Compare later Latin debates about whether the world’s beginning can be proved.`,
    terms: [
      ['Falsafa', 'Philosophy in the Greek tradition, written in Arabic.'],
      ['Kalām', 'Islamic rational theology.'],
      ['Translation movement', 'The Abbasid-era translation of Greek works into Arabic.'],
      ['Virtuous city', 'Al-Fārābī’s ideal state, ordered towards happiness.'],
      ['Actual infinite', 'A completed infinite collection, which al-Kindī held impossible.'],
      ['First Cause', 'The ultimate source of all being.'],
    ],
    math: [[r`a + b - 1`, 'Years from a BCE to b CE.']],
    example: {
      title: 'Truth from any source',
      q: 'Al-Kindī wrote that we should not be ashamed to acknowledge truth from whatever source it comes, even distant peoples. Why was this controversial?',
      a: 'Greek philosophers were pagans; some scholars held that religious truth needed no foreign help. Al-Kindī argued that truth is one, so true philosophy cannot conflict with true religion.',
    },
    pitfall: ['Islamic philosophers merely preserved Greek texts for Europe.', 'They developed original arguments and systems, which later shaped Latin philosophy.'],
    extension: ['Can the world’s beginning be proved?', 'Compare al-Kindī’s argument with Kant’s first antinomy.'],
    checks: [
      { p: r`Al-Kindī died in 873 and al-Fārābī in 950. How many years apart?`, hint: 'Subtract.', num: 77, tol: 0, why: '950 − 873 = 77 years.' },
      { p: r`How many years after al-Fārābī’s death (950) was Ibn Sīnā born (980)?`, hint: 'Subtract.', num: 30, tol: 0, why: '980 − 950 = 30 years.' },
    ],
    qs: [
      nq('application', r`How many years from Aristotle’s death (c. 322 BCE) to al-Kindī’s death (873 CE)?`, 1194, 0, '322 + 873 − 1 = 1,194 years.', 'Chronology'),
      nq('application', r`How many years from al-Fārābī’s death (950) to Ibn Rushd’s death (1198)?`, 248, 0, '1198 − 950 = 248 years.', 'Chronology'),
      nq('application', r`How many years from Plato’s death (c. 347 BCE) to al-Fārābī’s death (950 CE)?`, 1296, 0, '347 + 950 − 1 = 1,296 years.', 'Chronology'),
      mc('concept', 'Why was al-Fārābī called “the Second Teacher”?', [
        ['Because he was regarded as the greatest teacher of logic and philosophy after Aristotle', 'Correct.'],
        ['Because he was al-Kindī’s student', 'Not the reason.'],
        ['Because he taught in a second school', 'Not the reason.'],
        ['Because he wrote two books', 'He wrote many.'],
      ], 'Titles and reputations.', 'Al-Fārābī'),
      mc('transfer', 'A scientist argues that a good idea should be accepted whatever the nationality of its discoverer. Whose principle is this?', [
        ['Al-Kindī’s', 'Correct.'],
        ['Han Fei’s', 'No.'],
        ['Mencius’', 'No.'],
        ['Epicurus’', 'No.'],
      ], 'Universality of truth.', 'Al-Kindī'),
      mc('interpretation', 'Al-Fārābī says the prophet expresses philosophical truths in images for the many. What does this imply?', [
        ['Religion and philosophy can express the same truth in different modes for different audiences', 'Correct.'],
        ['Religion is false', 'He did not claim this.'],
        ['Philosophy is useless', 'The opposite.'],
        ['Only images are true', 'Demonstration is the higher mode.'],
      ], 'Two modes of truth.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u4-4-2',
    title: 'Ibn Sīnā (Avicenna)',
    core: r`Ibn Sīnā (980–1037) was a physician and philosopher whose system dominated Islamic philosophy and deeply influenced Latin scholastics. His *Canon of Medicine* (completed around 1025) was a medical textbook for centuries.

**Context.** Born near Bukhara, he served Persian princes as physician and vizier. He wrote in Arabic and Persian, including the vast encyclopaedia *The Healing*.

**Central question.** What is the self, and why does anything exist at all?

**Key ideas.** Essence and existence are distinct: knowing what a triangle is does not tell you whether one exists. Every thing whose essence does not include existence is merely possible in itself, and needs a cause. The chain of causes must end in a Necessary Existent, whose essence is its existence: God. The “floating man”: a person created in mid-air, senses blocked, would still be aware of their own existence, so the self is not the body.

**An argument.** The floating man: (1) imagine a person created fully formed, floating in the air, unable to see or touch anything, even their own body; (2) they would still affirm their own existence; (3) what is affirmed is not identical with what is not affirmed; (4) so the self is distinct from the body.

**Primary texts.** *The Healing* (*al-Shifāʾ*); *The Book of Salvation*; *Pointers and Reminders*; *Canon of Medicine*.

**Objections and debates.** Step 3 has been challenged: not knowing that A is B does not show that A is not B. Al-Ghazālī attacked Ibn Sīnā’s view that the world is eternal and that God knows particulars only “in a universal way”.

**Connections.** Compare Descartes’ cogito six centuries later. Aquinas used the essence–existence distinction.`,
    terms: [
      ['Essence', 'What a thing is.'],
      ['Existence', 'That a thing is.'],
      ['Necessary Existent', 'A being whose essence includes its existence.'],
      ['Contingent (possible) being', 'A being that may or may not exist and so needs a cause.'],
      ['Floating man', 'Ibn Sīnā’s thought experiment on self-awareness without the senses.'],
      ['Emanation', 'The flowing of beings from the First Cause through a hierarchy of intellects.'],
    ],
    math: [[r`a + b - 1`, 'Years from a BCE to b CE.']],
    example: {
      title: 'Why contingent things need a cause',
      q: 'Why can’t an infinite chain of contingent causes explain itself?',
      a: 'Each member is possible in itself and needs something else; the whole chain is also contingent, so it too needs a cause outside it. Only a being necessary in itself can end the explanation.',
    },
    pitfall: ['The floating man proves the soul is immortal.', 'It argues that self-awareness does not depend on body-awareness; immortality needs further argument, which Ibn Sīnā gives separately.'],
    extension: ['Ibn Sīnā and Descartes', 'Set the floating man beside Descartes’ second meditation. Is the same logical step being taken?'],
    checks: [
      { p: r`Ibn Sīnā is dated 980–1037. How many years did he live?`, hint: 'Subtract.', num: 57, tol: 0, why: '1037 − 980 = 57 years.' },
      { p: r`He completed the *Canon* around 1025. How old was he?`, hint: '1025 − 980.', num: 45, tol: 0, why: '1025 − 980 = 45.' },
    ],
    qs: [
      nq('application', r`How many years after Ibn Sīnā’s birth (980) was al-Ghazālī born (1058)?`, 78, 0, '1058 − 980 = 78 years.', 'Chronology'),
      nq('application', r`The *Canon* (c. 1025) was still read when Vesalius published his anatomy in 1543. How many years later is that?`, 518, 0, '1543 − 1025 = 518 years.', 'Chronology'),
      nq('application', r`How many years from Aristotle’s birth (c. 384 BCE) to Ibn Sīnā’s birth (980 CE)?`, 1363, 0, '384 + 980 − 1 = 1,363 years.', 'Chronology'),
      mc('concept', 'What is distinctive about the Necessary Existent?', [
        ['Its essence includes its existence, so it cannot fail to exist and needs no cause', 'Correct.'],
        ['It is the largest thing in the universe', 'Not about size.'],
        ['It began the world in time', 'Ibn Sīnā held the world eternal.'],
        ['It is a contingent being', 'The opposite.'],
      ], 'Necessity versus contingency.', 'Metaphysics'),
      mc('transfer', 'A philosopher argues that you can be sure you exist while doubting you have a body, so you are not your body. Which earlier argument does this repeat?', [
        ['Ibn Sīnā’s floating man', 'Correct.'],
        ['Al-Ghazālī’s cotton and fire', 'About causation.'],
        ['Zeno’s dichotomy', 'About motion.'],
        ['Mencius’ child at the well', 'About compassion.'],
      ], 'Cross-period parallels.', 'Self'),
      mc('interpretation', 'Critics say: “I can be aware of myself without being aware of my body, so I am not my body” is invalid. Why?', [
        ['Being unaware that A is B does not show A is not B; the masked-man fallacy', 'Correct.'],
        ['Self-awareness is impossible', 'Too strong.'],
        ['Ibn Sīnā had no body', 'Irrelevant.'],
        ['The argument has no premises', 'It does.'],
      ], 'Spot the inferential gap.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u4-4-3',
    title: 'Al-Ghazālī',
    core: r`Al-Ghazālī (1058–1111) was a jurist and theologian who mastered philosophy in order to criticise it, then turned to Sufism after a spiritual crisis.

**Context.** He taught at the Niẓāmiyya college in Baghdad, then left his post, travelled and wrote his autobiography, *Deliverance from Error*.

**Central question.** Can philosophical reason prove what the philosophers claim about God and the world, and what is the source of certainty?

**Key ideas.** In *The Incoherence of the Philosophers* he argued that the philosophers failed by their own standards of demonstration, and condemned three of their views: that the world is eternal, that God does not know particulars, and that there is no bodily resurrection. On causation: we observe fire and the burning of cotton together, but never see that the fire produces the burning; God creates both, and could create one without the other. Certainty comes in the end from a light God casts into the heart.

**An argument.** Against an eternal world: (1) Jupiter circles in 12 years and Saturn in 30; (2) if the world had no beginning, each would have completed infinitely many circuits; (3) yet Jupiter’s circuits are 2.5 times Saturn’s; (4) one infinite cannot be 2.5 times another, nor can infinities be odd or even; (5) so the past is not infinite.

**Primary texts.** *The Incoherence of the Philosophers*; *Deliverance from Error*; *The Revival of the Religious Sciences*.

**Objections and debates.** Ibn Rushd replied in *The Incoherence of the Incoherence*. Did al-Ghazālī harm science in the Islamic world? Many historians reject this claim: philosophy and science continued after him.

**Connections.** His analysis of causation anticipates Hume’s; his crisis of doubt anticipates Descartes.`,
    terms: [
      ['Occasionalism', 'The view that God is the only true cause; created things are occasions for God’s acts.'],
      ['Incoherence', 'Al-Ghazālī’s charge that the philosophers’ arguments fail by their own standards.'],
      ['Sufism', 'Islamic mysticism.'],
      ['Demonstration', 'A proof from certain premises, the philosophers’ own standard.'],
      ['Necessary connection', 'A link that makes an effect follow necessarily from its cause.'],
      ['Taqlīd', 'Accepting views on authority, which al-Ghazālī questioned.'],
    ],
    math: [[r`\frac{n_J}{n_S} = \frac{30}{12} = 2.5`, 'In any period, Jupiter completes 2.5 circuits for each of Saturn’s.']],
    example: {
      title: 'Cotton and fire',
      q: 'Al-Ghazālī says we see the fire touch the cotton and the cotton burn, but never see the fire causing it. What follows?',
      a: 'Observation shows only regular succession, not necessary connection. Al-Ghazālī concludes that God creates the burning; Hume, much later, concludes that our idea of necessity comes from habit.',
    },
    pitfall: ['Al-Ghazālī rejected all philosophy and logic.', 'He accepted logic and much of philosophy, and attacked only certain metaphysical claims as unproven.'],
    extension: ['Al-Ghazālī and Hume', 'Compare their analyses of causation. What does each conclude, and why?'],
    checks: [
      { p: r`Al-Ghazālī is dated 1058–1111. How many years did he live?`, hint: 'Subtract.', num: 53, tol: 0, why: '1111 − 1058 = 53 years.' },
      { p: r`Jupiter circles in 12 years, Saturn in 30. In any period, how many times as many circuits does Jupiter complete?`, hint: '30 / 12.', num: 2.5, tol: 0, why: '30 / 12 = 2.5.' },
    ],
    qs: [
      nq('application', r`How many years after Ibn Sīnā’s death (1037) was al-Ghazālī born (1058)?`, 21, 0, '1058 − 1037 = 21 years.', 'Chronology'),
      nq('application', r`How many years after al-Ghazālī’s death (1111) was Ibn Rushd born (1126)?`, 15, 0, '1126 − 1111 = 15 years.', 'Chronology'),
      nq('application', r`In 360 years, how many circuits does Saturn (30-year period) complete?`, 12, 0, '360 / 30 = 12.', 'Infinity argument'),
      mc('concept', 'What did al-Ghazālī claim about cause and effect?', [
        ['We never observe a necessary connection; God creates both events', 'Correct.'],
        ['Fire necessarily burns cotton', 'The philosophers’ view.'],
        ['Nothing ever happens', 'Not his view.'],
        ['Causes come after their effects', 'No.'],
      ], 'Occasionalism.', 'Causation'),
      mc('transfer', 'A scientist says correlation does not reveal causal necessity, only regular succession. Which medieval thinker made a similar point?', [
        ['Al-Ghazālī', 'Correct.'],
        ['Al-Fārābī', 'Defended necessary causation.'],
        ['Mozi', 'Different concern.'],
        ['Anselm', 'Different concern.'],
      ], 'Causation across eras.', 'Causation'),
      mc('interpretation', 'Some claim al-Ghazālī caused the decline of science in Islam. What do historians mostly say?', [
        ['The claim is too simple: philosophy and science continued for centuries after him', 'Correct.'],
        ['It is well established', 'Most historians reject it.'],
        ['He banned all books', 'He did not.'],
        ['There was no science in Islam', 'False.'],
      ], 'Grand narratives need evidence.', 'Historiography', 3),
    ],
  },
  {
    id: 'hp-u4-4-4',
    title: 'Ibn Rushd (Averroes)',
    core: r`Ibn Rushd (1126–1198), a judge and physician in Córdoba, wrote the most influential commentaries on Aristotle and defended philosophy against al-Ghazālī.

**Context.** He served the Almohad rulers of al-Andalus and North Africa, who asked him to explain Aristotle. Late in life he fell from favour for a time. His commentaries, translated into Latin and Hebrew, earned him the title “the Commentator” in Europe.

**Central question.** Is philosophy permitted, even required, by religion, and how should apparent conflicts be resolved?

**Key ideas.** In the *Decisive Treatise* he argued, as a judge, that the Qur’an commands reflection on creation, so those able to do philosophy are obliged to. Truth does not contradict truth: if a demonstration conflicts with the literal sense of scripture, the scripture should be interpreted allegorically. People differ: some are persuaded by demonstration, some by dialectic, most by rhetoric. In psychology he held that the material intellect is one for all humans, which Latin readers found shocking.

**An argument.** From the *Decisive Treatise*: (1) the law commands the study of beings as signs of their maker; (2) this study is best done by demonstration; (3) demonstration requires logic and philosophy; (4) so the law commands philosophy for those capable of it.

**Primary texts.** *The Decisive Treatise*; *The Incoherence of the Incoherence*; the long commentaries on Aristotle.

**Objections and debates.** Latin “Averroists” were accused of a “double truth” (one in philosophy, one in faith), a view Ibn Rushd himself rejected. Aquinas wrote against the unity of the intellect.

**Connections.** Compare Aquinas on faith and reason, and Maimonides, his contemporary in Córdoba.`,
    terms: [
      ['Commentary', 'A detailed explanation of a text, line by line.'],
      ['Demonstration', 'Proof from certain premises.'],
      ['Allegorical interpretation', 'Reading a text non-literally when the literal sense conflicts with demonstrated truth.'],
      ['Averroism', 'Latin movement inspired by Ibn Rushd’s Aristotle.'],
      ['Unity of the intellect', 'The view that there is one material intellect shared by all humans.'],
      ['Double truth', 'The (disputed) claim that something can be true in philosophy and false in faith.'],
    ],
    math: [[r`a + b - 1`, 'Years from a BCE to b CE.']],
    example: {
      title: 'When scripture and proof seem to clash',
      q: 'What should a philosopher do, on Ibn Rushd’s view, if a demonstration contradicts the literal sense of a verse?',
      a: 'Interpret the verse allegorically, following the rules of Arabic language. Since truth cannot contradict truth, the clash shows that the literal reading is not the intended one, at least for those capable of demonstration.',
    },
    pitfall: ['Ibn Rushd taught the “double truth”.', 'He held that truth is one; the double-truth charge was made against Latin Averroists.'],
    extension: ['Three readers of Aristotle', 'Compare how Ibn Rushd, Maimonides and Aquinas each reconciled Aristotle with their faith.'],
    checks: [
      { p: r`Ibn Rushd is dated 1126–1198. How many years did he live?`, hint: 'Subtract.', num: 72, tol: 0, why: '1198 − 1126 = 72 years.' },
      { p: r`How many years from Aristotle’s death (c. 322 BCE) to Ibn Rushd’s birth (1126 CE)?`, hint: r`$a+b-1$.`, num: 1447, tol: 0, why: '322 + 1126 − 1 = 1,447 years.' },
    ],
    qs: [
      nq('application', r`How many years after al-Ghazālī’s death (1111) did Ibn Rushd die (1198)?`, 87, 0, '1198 − 1111 = 87 years.', 'Chronology'),
      nq('application', r`Aquinas, who argued against him, died in 1274. How many years after Ibn Rushd’s death (1198)?`, 76, 0, '1274 − 1198 = 76 years.', 'Chronology'),
      nq('application', r`How many years after Ibn Rushd’s birth (1126) was Ibn Khaldūn born (1332)?`, 206, 0, '1332 − 1126 = 206 years.', 'Chronology'),
      mc('concept', 'Why did Ibn Rushd argue that philosophy is obligatory for some?', [
        ['Because religious law commands reflection on creation, which is best done by demonstration', 'Correct.'],
        ['Because philosophy replaces religion', 'He did not hold this.'],
        ['Because rulers demanded it', 'Not his argument.'],
        ['Because Aristotle was a prophet', 'No.'],
      ], 'Faith and reason.', 'Decisive Treatise'),
      mc('transfer', 'A modern scientist says that where a sacred text seems to conflict with established science, the text should be read figuratively. Whose approach is this?', [
        ['Ibn Rushd’s', 'Correct.'],
        ['Al-Ghazālī’s occasionalism', 'Different issue.'],
        ['Han Fei’s', 'No.'],
        ['Zhuangzi’s', 'No.'],
      ], 'Interpretive strategies.', 'Interpretation'),
      mc('interpretation', 'Latin Averroists were accused of the “double truth”. What is the most accurate judgement?', [
        ['The charge was polemical and does not match Ibn Rushd’s own view that truth is one', 'Correct.'],
        ['Ibn Rushd clearly taught it', 'He did not.'],
        ['No one was ever accused', 'They were.'],
        ['It refers to logic only', 'Not so.'],
      ], 'Labels used by opponents.', 'Reception', 3),
    ],
  },
  {
    id: 'hp-u4-4-5',
    title: 'Ibn Khaldūn',
    core: r`Ibn Khaldūn (1332–1406), a North African statesman and historian, founded what he called a new science of human society in the *Muqaddimah* (“Introduction”), completed in a first draft in 1377.

**Context.** He served and fell out with many rulers in Tunis, Fez, Granada and Cairo, and met Timur outside Damascus. The *Muqaddimah* introduces his universal history.

**Central question.** Why do dynasties rise and fall, and how can history be written critically?

**Key ideas.** Historians must test reports against the nature of society: a report of an impossible army size is false whatever its chain of transmitters. *ʿAṣabiyya* (group solidarity) drives history: hardy desert groups with strong solidarity conquer settled cities; in luxury their solidarity weakens over about three generations, and they fall to a new group. He estimated a dynasty’s typical life at about three generations of forty years. He analysed taxation: moderate taxes yield more revenue than heavy ones, which discourage production.

**An argument.** The dynastic cycle: (1) conquest requires strong group solidarity; (2) the comforts of rule weaken solidarity in each generation; (3) the founder’s grandsons no longer share the hardship that created solidarity; (4) so dynasties decline after about three generations and are replaced.

**Primary texts.** The *Muqaddimah*; his autobiography.

**Objections and debates.** Is the cycle a law or a description of North African history? Was he a forerunner of sociology and economics, or is that label anachronistic?

**Connections.** Compared with Machiavelli, Vico and modern sociology; his tax argument resembles the later “Laffer curve”.`,
    terms: [
      ['ʿAṣabiyya', 'Group solidarity or social cohesion.'],
      ['Muqaddimah', 'The introduction to Ibn Khaldūn’s universal history.'],
      ['Dynastic cycle', 'The rise and fall of ruling groups over generations.'],
      ['ʿUmrān', 'Civilisation or social organisation, the object of his new science.'],
      ['Isnād', 'Chain of transmitters of a report.'],
      ['Critical history', 'Testing reports against what is possible in society.'],
    ],
    math: [[r`\text{dynasty} \approx 3 \times 40\ \text{years}`, 'Ibn Khaldūn’s rough estimate.']],
    example: {
      title: 'Testing a report',
      q: 'A chronicle says an ancient army had 600,000 soldiers. How would Ibn Khaldūn test it?',
      a: 'Ask whether the land could feed and move such an army, and whether its commanders could control it. If not, the report is false however respected its transmitters, because history must fit the nature of society.',
    },
    pitfall: ['Ibn Khaldūn was a modern sociologist.', 'He wrote within Islamic and Aristotelian frameworks; calling him a sociologist highlights parallels but can hide his own aims.'],
    extension: ['Taxes and revenue', 'Explain why Ibn Khaldūn thought lower tax rates could raise revenue, and compare with the modern Laffer curve.'],
    checks: [
      { p: r`Ibn Khaldūn is dated 1332–1406. How many years did he live?`, hint: 'Subtract.', num: 74, tol: 0, why: '1406 − 1332 = 74 years.' },
      { p: r`He estimated a dynasty lasts about three generations of 40 years. How many years is that?`, hint: 'Multiply.', num: 120, tol: 0, why: '3 × 40 = 120 years.' },
    ],
    qs: [
      nq('application', r`He completed the first draft of the *Muqaddimah* in 1377. How old was he?`, 45, 0, '1377 − 1332 = 45.', 'Chronology'),
      nq('application', r`How many years after Ibn Rushd’s death (1198) was Ibn Khaldūn born (1332)?`, 134, 0, '1332 − 1198 = 134 years.', 'Chronology'),
      nq('application', r`If a dynasty lasts 120 years, how many such dynasties fit in 600 years?`, 5, 0, '600 / 120 = 5.', 'Dynastic cycle'),
      mc('concept', 'What is ʿaṣabiyya?', [
        ['Group solidarity that enables a people to conquer and rule', 'Correct.'],
        ['A tax system', 'No.'],
        ['A chain of transmitters', 'That is isnād.'],
        ['Luxury', 'Luxury weakens it.'],
      ], 'Key concept.', 'Social theory'),
      mc('transfer', 'A business founded by determined founders becomes complacent under their wealthy grandchildren and is bought out. Which theory does this resemble?', [
        ['Ibn Khaldūn’s dynastic cycle', 'Correct.'],
        ['Al-Kindī’s finitude argument', 'No.'],
        ['Occasionalism', 'No.'],
        ['The well-field', 'No.'],
      ], 'Applying a cycle.', 'Cycle'),
      mc('interpretation', 'Ibn Khaldūn rejected some reports transmitted by respected authorities. What principle was he using?', [
        ['Reports must be consistent with what is possible in society, not only well transmitted', 'Correct: internal plausibility.'],
        ['All old reports are false', 'Too strong.'],
        ['Only eyewitnesses matter', 'Not his criterion.'],
        ['Authority decides truth', 'The opposite.'],
      ], 'Source criticism.', 'Method', 3),
    ],
  },
];
