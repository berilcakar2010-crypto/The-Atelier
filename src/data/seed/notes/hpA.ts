import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 1–2: Greek and Indian philosophy.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpA: NoteSpec[] = [
  /* ---------------- Unit 1: Ancient Greek Philosophy ---------------- */
  {
    id: 'hp-u1-1-1',
    title: 'The Presocratics',
    core: r`The Presocratics were the first Greek thinkers to explain the world by reasons that anyone could inspect and dispute, rather than by stories about gods. They lived in Ionia, southern Italy and Sicily in the sixth and fifth centuries BCE.

**Context.** Greek trading cities such as Miletus and Ephesus were in contact with Egyptian and Babylonian astronomy and mathematics. Thales of Miletus (c. 624–546 BCE) is traditionally the first philosopher. Almost all their writings are lost; we know them through fragments quoted by later authors.

**Central question.** What is everything ultimately made of, and how can one thing become another?

**Key ideas.** Thales proposed water as the basic stuff (*archē*); Anaximander an unlimited stuff (*apeiron*); Anaximenes air. Pythagoras (c. 580–500 BCE) and his followers held that number is the key to reality. Heraclitus (c. 535–475 BCE) stressed constant change governed by a rational order (*logos*). Parmenides (c. 515–450 BCE) argued that change is impossible, because what is not cannot be. Zeno of Elea (c. 490–430 BCE) defended him with paradoxes of motion. Democritus (c. 450–370 BCE) answered with atoms moving in the void.

**An argument.** Zeno’s dichotomy: (1) to cross a track you must first cross half of it; (2) then half of what remains, and so on without end; (3) you cannot complete infinitely many tasks in a finite time; (4) so you cannot cross the track. The modern reply rejects premise 3: the times form a convergent series, $\tfrac12+\tfrac14+\tfrac18+\dots=1$.

**Primary texts.** Fragments collected by Diels and Kranz; Aristotle’s *Physics* and *Metaphysics*, which report and criticise his predecessors.

**Objections and debates.** Did the Presocratics really break with myth, or did they rework it? How far can we trust Aristotle, who described them as steps towards his own theory?

**Connections.** Atomism had parallels in Indian Vaiśeṣika philosophy. Parmenides’ argument shaped Plato’s Forms, and Zeno’s paradoxes were answered fully only with the mathematics of limits.`,
    terms: [
      ['Archē', 'The first principle or basic stuff from which things come.'],
      ['Logos', 'For Heraclitus, the rational order behind constant change.'],
      ['Atomism', 'The view that everything consists of indivisible particles moving in empty space.'],
      ['Fragment', 'A quotation or report of a lost text preserved in a later author.'],
      ['Paradox', 'An argument from plausible premises to an apparently absurd conclusion.'],
      ['Convergent series', 'An infinite sum whose partial sums approach a finite limit.'],
    ],
    math: [[r`\sum_{k=1}^{n}2^{-k}=1-2^{-n}`, 'The distance covered after n of Zeno’s halvings.']],
    example: {
      title: 'Achilles and the tortoise',
      q: 'Achilles runs at 10 m/s and gives a tortoise, moving at 1 m/s, a 90 m head start. When does he catch it?',
      a: 'The gap of 90 m closes at 10 − 1 = 9 m/s, so in 10 s, after Achilles has run 100 m. Zeno’s argument divides this finite time into infinitely many shrinking stages, but their sum is still 10 s.',
    },
    pitfall: ['The Presocratics were primitive scientists who simply got things wrong.', 'Their questions about change, unity and explanation were philosophical, and arguments such as Parmenides’ are still discussed on their own terms.'],
    extension: ['Atoms East and West', 'Compare Democritus’ atoms with the atoms (paramāṇu) of the Vaiśeṣika school: what problem does each theory solve?'],
    checks: [
      { p: r`After 10 of Zeno’s halvings, the fraction of the track still to run is $1/x$. What is x?`, hint: r`$2^{10}$.`, num: 1024, tol: 0, why: r`$2^{10}=1024$, so $1/1024$ remains.` },
      { p: r`Achilles runs at 10 m/s, the tortoise at 1 m/s with a 90 m head start. After how many seconds does Achilles catch up?`, hint: 'Divide the gap by the difference in speeds.', num: 10, tol: 0, why: '90 / (10 − 1) = 10 s.' },
    ],
    qs: [
      nq('application', r`Thales is dated c. 624–546 BCE. How many years did he live on these dates?`, 78, 0, '624 − 546 = 78 years.', 'Chronology'),
      nq('application', r`Parmenides was born c. 515 BCE and his defender Zeno c. 490 BCE. How many years younger was Zeno?`, 25, 0, '515 − 490 = 25 years.', 'Chronology'),
      nq('application', r`In the race above, how many metres has Achilles run when he catches the tortoise?`, 100, 0, '10 m/s × 10 s = 100 m.', 'Zeno'),
      mc('concept', 'What made the Presocratics philosophers rather than myth-tellers?', [
        ['They offered general explanations that could be argued over and criticised', 'Correct: explanation by reasons open to debate.'],
        ['They denied that gods existed', 'Most did not.'],
        ['They ran experiments in laboratories', 'They did not.'],
        ['They all agreed on one basic stuff', 'They disagreed sharply.'],
      ], 'Philosophy begins with argument.', 'Origins'),
      mc('transfer', 'A computer scientist shows that an infinite loop of halving steps can finish in finite time if each step takes half as long. Which ancient puzzle is being answered?', [
        ['Zeno’s dichotomy', 'Correct: convergent time series.'],
        ['Heraclitus’ river', 'About change and identity.'],
        ['Thales’ water', 'About the basic stuff.'],
        ['Pythagoras’ theorem', 'About right triangles.'],
      ], 'Ancient paradoxes still frame modern questions.', 'Zeno'),
      mc('interpretation', 'Most Presocratic “fragments” come from Aristotle and later writers. What follows for interpretation?', [
        ['We must allow for the reporters’ own aims, since they may have reshaped the views they quoted', 'Correct: our sources have agendas.'],
        ['The fragments are the complete works', 'They are scraps.'],
        ['Aristotle had no views of his own', 'He had strong views.'],
        ['The fragments cannot be used at all', 'They are valuable when read critically.'],
      ], 'Read sources through their transmitters.', 'Sources', 3),
    ],
  },
  {
    id: 'hp-u1-1-2',
    title: 'Socrates and the Sophists',
    core: r`In fifth-century Athens, paid teachers called Sophists taught rhetoric and success, while Socrates (c. 470–399 BCE) questioned everyone about how to live, and was executed for it.

**Context.** Athenian democracy rewarded persuasive speech in the Assembly and the courts. Sophists such as Protagoras (c. 481–420 BCE) and Gorgias travelled and taught for fees. Socrates wrote nothing; we know him mainly from Plato and Xenophon, and from Aristophanes’ comic portrait.

**Central question.** What is virtue, and can it be taught?

**Key ideas.** Protagoras: “a human being is the measure of all things”, read as a form of relativism. Socrates’ method, the *elenchus*, asks for a definition (“What is courage?”), then shows that the speaker’s other beliefs contradict it. He claimed to know only that he did not know, held that no one does wrong willingly, and that the unexamined life is not worth living.

**An argument.** A typical elenchus: (1) the speaker asserts that courage is endurance; (2) the speaker agrees that courage is always fine; (3) the speaker agrees that foolish endurance is not fine; (4) so some endurance is not courage, and the definition fails. The form is a reductio: assume a claim and derive a contradiction with things the speaker also accepts.

**Primary texts.** Plato’s early dialogues (*Euthyphro*, *Apology*, *Crito*, *Laches*, *Protagoras*, *Gorgias*); Aristophanes’ *Clouds*.

**Objections and debates.** The “Socratic problem”: how much of Plato’s Socrates is the historical man? Did the Sophists deserve their bad reputation, which comes mostly from Plato?

**Connections.** Socratic questioning lives on in education and law. Compare Confucius, who also taught by conversation and claimed only to transmit, not invent.`,
    terms: [
      ['Elenchus', 'Socrates’ method of testing a definition by drawing out contradictions with the speaker’s other beliefs.'],
      ['Sophist', 'A paid teacher of rhetoric and practical wisdom in fifth-century Greece.'],
      ['Relativism', 'The view that truth or value depends on a person or culture.'],
      ['Reductio ad absurdum', 'Refuting a claim by showing that it leads to a contradiction.'],
      ['Socratic ignorance', 'Awareness that one does not know what one thought one knew.'],
      ['Intellectualism', 'The Socratic view that knowing the good is enough to do it.'],
    ],
    math: [[r`\text{rows}=2^{n}`, 'A truth table for n independent claims has 2ⁿ rows.']],
    example: {
      title: 'Euthyphro’s dilemma',
      q: 'Euthyphro says the pious is what the gods love. Socrates asks: is it pious because the gods love it, or do they love it because it is pious? Why is this a dilemma?',
      a: 'If the first, piety is arbitrary (whatever the gods happen to love). If the second, piety has a standard independent of the gods, so “loved by the gods” does not define it. Either way the definition fails.',
    },
    pitfall: ['Socrates was a Sophist, since he also taught young men.', 'He took no fees, claimed no expertise and sought definitions rather than winning arguments, which is how Plato distinguishes him.'],
    extension: ['The Socratic problem', 'Compare the Socrates of Aristophanes’ *Clouds* with the Socrates of Plato’s *Apology*. What explains the difference?'],
    checks: [
      { p: r`Socrates is dated c. 470–399 BCE. How old was he when he was executed, on these dates?`, hint: 'Both BCE: subtract.', num: 71, tol: 0, why: '470 − 399 = 71 years.' },
      { p: r`To test three claims together, how many rows does a truth table need?`, hint: r`$2^3$.`, num: 8, tol: 0, why: r`$2^3=8$ rows.` },
    ],
    qs: [
      nq('application', r`Protagoras is dated c. 481–420 BCE. How many years did he live?`, 61, 0, '481 − 420 = 61 years.', 'Chronology'),
      nq('application', r`Socrates was born c. 470 BCE and Plato c. 427 BCE. How many years older was Socrates?`, 43, 0, '470 − 427 = 43 years.', 'Chronology'),
      nq('application', r`A speaker holds 4 beliefs. How many pairs of beliefs must Socrates compare to check each pair for consistency?`, 6, 0, r`$\binom42=6$ pairs.`, 'Elenchus'),
      mc('concept', 'What is the aim of the Socratic elenchus?', [
        ['To expose inconsistencies in a person’s beliefs so they can seek better ones', 'Correct: testing for consistency.'],
        ['To win a debate for a fee', 'That is the Sophists’ reputation.'],
        ['To prove that nothing can be known', 'Socrates still sought knowledge.'],
        ['To memorise definitions', 'Definitions are tested, not memorised.'],
      ], 'Questioning as a method.', 'Method'),
      mc('transfer', 'A lawyer cross-examines a witness, getting them to agree to statements that contradict their earlier testimony. What method is this?', [
        ['A form of elenchus: reductio by the speaker’s own commitments', 'Correct.'],
        ['Induction', 'Generalising from cases.'],
        ['Appeal to authority', 'Not relevant.'],
        ['Dialectic in Hegel’s sense', 'A different idea.'],
      ], 'Ancient methods in modern practice.', 'Elenchus'),
      mc('interpretation', 'Almost all we know of the Sophists comes from Plato. What should a careful reader conclude?', [
        ['Plato was a hostile witness, so his picture may be unfair and needs other evidence', 'Correct: consider the source’s bias.'],
        ['The Sophists must have been dishonest', 'That repeats Plato’s view.'],
        ['Plato is a neutral historian', 'He was a philosopher with a case.'],
        ['The Sophists did not exist', 'They did.'],
      ], 'Opponents’ reports need caution.', 'Sources', 3),
    ],
  },
  {
    id: 'hp-u1-1-3',
    title: 'Plato',
    core: r`Plato (c. 427–347 BCE), Socrates’ student, wrote dialogues that range over knowledge, reality, the soul, love and justice, and founded the Academy in Athens.

**Context.** Plato grew up during the Peloponnesian War and saw Athens execute Socrates. His dialogues use Socrates as the main speaker, so his own views must be inferred.

**Central question.** What can we know, and what must the world be like for knowledge to be possible?

**Key ideas.** The theory of Forms: beyond changing sensible things are unchanging, perfect Forms (the Beautiful, the Just, the Equal) that things “participate in”. Knowledge is of Forms; of the sensible world we have only opinion. The soul has three parts (reason, spirit, appetite); justice in the soul and in the city is each part doing its own work. The Allegory of the Cave pictures education as turning from shadows to the Sun, the Form of the Good. In the Divided Line, a line is cut into unequal parts and each part again in the same ratio, ranking images, things, mathematical objects and Forms.

**An argument.** From the *Phaedo*, the argument from recollection: (1) we judge sensible things as unequal or imperfectly equal; (2) to do so we must already know the Equal itself; (3) the senses never show us the Equal itself; (4) so we knew it before birth, and learning is recollection.

**Primary texts.** *Meno*, *Phaedo*, *Republic*, *Symposium*, *Theaetetus*, *Parmenides*, *Timaeus*.

**Objections and debates.** Aristotle’s “third man” argument (raised by Plato himself in the *Parmenides*): if large things share a Form of Largeness, then the Form and the things share a further Form, and so on without end. Is the ideal city of the *Republic* a blueprint or a model of the soul?

**Connections.** Neoplatonism shaped Islamic, Jewish and Christian thought. Compare the Advaita idea that the changing world is less real than brahman.`,
    terms: [
      ['Form', 'For Plato, an unchanging, perfect reality that sensible things imitate or participate in.'],
      ['Recollection', 'The view that learning is remembering what the soul knew before birth.'],
      ['Tripartite soul', 'Reason, spirit and appetite as the three parts of the soul.'],
      ['Allegory of the Cave', 'Plato’s image of prisoners who mistake shadows for reality.'],
      ['Philosopher-ruler', 'In the Republic, a ruler educated to know the Good.'],
      ['Third man argument', 'An objection that Forms lead to an infinite regress.'],
    ],
    math: [[r`AC:CB = AD:DC = CE:EB \Rightarrow DC = CE`, 'In the Divided Line the two middle segments are always equal.']],
    example: {
      title: 'Cutting the Divided Line',
      q: 'Cut an 18 cm line in the ratio 2 : 1, then cut each part in the same ratio. What are the four segments?',
      a: 'First cut: 12 and 6 cm. Then 12 → 8 and 4; 6 → 4 and 2. The segments are 8, 4, 4 and 2 cm: the two middle ones are equal, a feature Plato’s readers have long puzzled over.',
    },
    pitfall: ['Plato’s Forms are ideas in our minds.', 'For Plato the Forms exist independently of any mind; they are what minds come to know.'],
    extension: ['Five perfect solids', 'The *Timaeus* builds the elements from the five regular solids. Show from Euler’s formula V − E + F = 2 that a solid with 20 vertices and 30 edges has 12 faces.'],
    checks: [
      { p: r`An 18 cm line is cut in the ratio 2 : 1 and each part again in 2 : 1. How long is each of the two middle segments (cm)?`, hint: 'First 12 and 6, then cut each.', num: 4, tol: 0, why: '12 → 8 + 4 and 6 → 4 + 2, so the middle segments are 4 cm each.' },
      { p: r`How many regular (Platonic) solids are there?`, hint: 'Tetrahedron, cube, octahedron, …', num: 5, tol: 0, why: 'Tetrahedron, cube, octahedron, dodecahedron and icosahedron: 5.' },
    ],
    qs: [
      nq('application', r`Plato is dated c. 427–347 BCE. How many years did he live?`, 80, 0, '427 − 347 = 80 years.', 'Chronology'),
      nq('application', r`Plato was born c. 427 BCE and Aristotle c. 384 BCE. How many years older was Plato?`, 43, 0, '427 − 384 = 43 years.', 'Chronology'),
      nq('application', r`A regular solid has 20 vertices and 30 edges. Using V − E + F = 2, how many faces does it have?`, 12, 0, '2 − 20 + 30 = 12 faces (the dodecahedron).', 'Timaeus'),
      mc('concept', 'Why did Plato think knowledge must be of Forms rather than sensible things?', [
        ['Knowledge must be stable and certain, and sensible things are always changing and imperfect', 'Correct.'],
        ['Sensible things do not exist', 'They exist but are less real.'],
        ['Forms are easy to see', 'They are grasped by reason, not sight.'],
        ['He distrusted mathematics', 'He prized mathematics.'],
      ], 'Knowledge needs stable objects.', 'Forms'),
      mc('transfer', 'A mathematician says the perfect circle she proves theorems about is never drawn exactly on paper. Which Platonic idea fits?', [
        ['Mathematical objects are known by reason and only imitated by sensible copies', 'Correct.'],
        ['Recollection of past lives', 'Related but not the point.'],
        ['The tripartite soul', 'About motivation.'],
        ['The philosopher-ruler', 'About politics.'],
      ], 'Platonism in mathematics.', 'Forms'),
      mc('interpretation', 'Plato himself raised the “third man” objection in the *Parmenides*. What is the best reading?', [
        ['Plato tested his own theory critically, so the dialogues are inquiries, not dogmatic manuals', 'Correct: self-criticism is part of the method.'],
        ['Plato forgot his own theory', 'Unlikely.'],
        ['The objection proves he never held the theory', 'It shows he examined it.'],
        ['The dialogue is by Aristotle', 'It is by Plato.'],
      ], 'Read dialogues as inquiries.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u1-1-4',
    title: 'Aristotle',
    core: r`Aristotle (c. 384–322 BCE) studied in Plato’s Academy for twenty years, tutored Alexander, and founded his own school, the Lyceum. He wrote on logic, nature, biology, the soul, ethics, politics and poetry.

**Context.** Unlike Plato, Aristotle collected observations: he dissected animals and compiled the constitutions of 158 Greek cities (only Athens’ survives). Our texts are mostly his lecture notes.

**Central question.** How can we explain why things are as they are, and what is the best life for a human being?

**Key ideas.** Substance: individual things (this horse) are primary; forms exist in things, not apart. The four causes: material, formal, efficient and final (purpose). Potentiality and actuality explain change. In logic, the syllogism: from two premises with a shared middle term, a conclusion follows necessarily. In ethics, the human good (*eudaimonia*) is activity of the soul in accordance with virtue over a complete life; each virtue of character is a mean between excess and deficiency, “relative to us”.

**An argument.** The function argument: (1) the good of anything with a function lies in performing it well; (2) the human function is activity of the soul in accordance with reason; (3) so the human good is rational activity performed well, that is, in accordance with virtue.

**Primary texts.** *Categories*, *Prior Analytics*, *Physics*, *Metaphysics*, *De Anima*, *Nicomachean Ethics*, *Politics*, *Poetics*.

**Objections and debates.** Does the function argument assume what it should prove? Aristotle defended slavery as natural and held women to be inferior; can his ethics be separated from these views?

**Connections.** Called “the First Teacher” by al-Fārābī; his works came back to Latin Europe largely through Arabic translations and Ibn Rushd’s commentaries. Aquinas built on him.`,
    terms: [
      ['Syllogism', 'An argument in which a conclusion follows necessarily from two premises sharing a middle term.'],
      ['Four causes', 'Material, formal, efficient and final explanations of a thing.'],
      ['Eudaimonia', 'Flourishing; the human good as a life of virtuous activity.'],
      ['Doctrine of the mean', 'Each virtue lies between a vice of excess and a vice of deficiency.'],
      ['Substance', 'For Aristotle, primarily the individual thing that exists in its own right.'],
      ['Potentiality and actuality', 'What a thing can become, and what it is when fully realised.'],
    ],
    math: [[r`\text{forms} = 4\ \text{figures}\times 4^3\ \text{moods}`, 'Counting the possible categorical syllogisms.']],
    example: {
      title: 'The mean relative to us',
      q: 'Aristotle says that if 10 pounds of food is too much and 2 too little for an athlete, the trainer will not necessarily prescribe 6. Why not?',
      a: 'The arithmetic mean (6) is “the mean of the thing”; the virtuous mean is relative to the person and situation. A wrestler such as Milo may need more, a beginner less. Virtue is finding the right amount for this case, not splitting the difference.',
    },
    pitfall: ['The doctrine of the mean says always be moderate.', 'The mean is relative to us and to circumstances; sometimes great anger or great generosity is exactly right.'],
    extension: ['Counting syllogisms', 'Each premise and the conclusion can be one of four types (A, E, I, O), and there are four figures. Which of the 256 forms are valid, and how did medieval logicians name them (Barbara, Celarent…)?'],
    checks: [
      { p: r`There are 4 figures, and each of the three propositions in a syllogism can be one of 4 types. How many syllogistic forms are there?`, hint: r`$4\times4^3$.`, num: 256, tol: 0, why: r`$4\times64=256$.` },
      { p: r`Aristotle is dated c. 384–322 BCE. How many years did he live?`, hint: 'Subtract.', num: 62, tol: 0, why: '384 − 322 = 62 years.' },
    ],
    qs: [
      nq('application', r`How many mood combinations (types of the two premises and the conclusion) are there in each figure?`, 64, 0, r`$4^3=64$.`, 'Syllogistic'),
      nq('application', r`Plato died c. 347 BCE and Aristotle c. 322 BCE. How many years apart?`, 25, 0, '347 − 322 = 25 years.', 'Chronology'),
      nq('application', r`In Aristotle’s example, 10 pounds of food is too much and 2 too little. What is the arithmetic mean that he says a trainer will not automatically choose?`, 6, 0, '(10 + 2) / 2 = 6.', 'The mean'),
      mc('concept', 'What is a final cause?', [
        ['The purpose or end for the sake of which something exists or happens', 'Correct.'],
        ['The last event in a chain', 'Not Aristotle’s meaning.'],
        ['The matter a thing is made of', 'Material cause.'],
        ['The agent that produces change', 'Efficient cause.'],
      ], 'Four kinds of explanation.', 'Causes'),
      mc('transfer', 'A biologist asks what the heart is for. Which Aristotelian cause is she asking about?', [
        ['The final cause (function)', 'Correct.'],
        ['The material cause', 'What it is made of.'],
        ['The efficient cause', 'What produced it.'],
        ['The formal cause', 'Its structure or definition.'],
      ], 'Teleological explanation in biology.', 'Causes'),
      mc('interpretation', 'Aristotle defended “natural slavery”. How should a modern reader handle this?', [
        ['Criticise the view and examine whether it depends on his core ethics or can be rejected without it', 'Correct: separate and assess.'],
        ['Ignore all of Aristotle', 'Discards much of value.'],
        ['Accept it because Aristotle said it', 'Appeal to authority.'],
        ['Pretend he never wrote it', 'Dishonest to the text.'],
      ], 'Engage critically with a canonical author.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u1-1-5',
    title: 'Hellenistic schools',
    core: r`After Alexander, philosophy in the Greek-speaking world turned to how to live with tranquillity in an uncertain world. Three schools dominated: Epicureans, Stoics and Sceptics.

**Context.** Alexander’s empire broke into kingdoms; citizens of small cities became subjects of large states. Schools in Athens attracted students from across the Mediterranean, and later Rome.

**Central question.** How can a person achieve peace of mind (*ataraxia*)?

**Key ideas.** Epicurus (c. 341–270 BCE): pleasure is the good, but the highest pleasure is the absence of pain and fear; death is nothing to us, because when we exist death is not, and when death is, we do not exist. Stoics, founded by Zeno of Citium (c. 333–264 BCE): virtue is the only good; live in agreement with nature, which is rational; distinguish what is up to us (our judgements) from what is not. Pyrrho (c. 360–270 BCE) and the Sceptics: for every argument an equal argument can be set against it, so suspend judgement (*epochē*) and tranquillity follows.

**An argument.** Epicurus on death: (1) something is bad for you only if you can experience it; (2) after death you experience nothing; (3) so death is not bad for you; (4) so fearing death is irrational.

**Primary texts.** Epicurus’ *Letter to Menoeceus*; Lucretius, *On the Nature of Things*; Epictetus’ *Handbook*; Marcus Aurelius’ *Meditations*; Sextus Empiricus, *Outlines of Pyrrhonism*.

**Objections and debates.** Can death harm you by depriving you of good things you would have had? Is Stoic indifference to external goods humane? Can a Sceptic live without beliefs?

**Connections.** Stoicism shaped Christian ethics and modern cognitive behavioural therapy. Pyrrho travelled with Alexander to India; scholars debate whether Buddhist ideas influenced him.`,
    terms: [
      ['Ataraxia', 'Freedom from mental disturbance.'],
      ['Epicureanism', 'The school holding that pleasure, understood as absence of pain, is the good.'],
      ['Stoicism', 'The school holding that virtue is the only good and that we should live according to nature.'],
      ['Epochē', 'Suspension of judgement.'],
      ['Dichotomy of control', 'The Stoic division between what is up to us and what is not.'],
      ['Deprivation account', 'The view that death harms by depriving us of future goods.'],
    ],
    math: [[r`\text{net} = \sum p_i\,v_i`, 'An Epicurean weighing of pleasures and pains, each weighted by its probability.']],
    example: {
      title: 'The Epicurean calculation',
      q: 'A feast gives pleasure +6 tonight but certain indigestion −10 tomorrow; a simple meal gives +2 with no pain. Which does an Epicurean choose?',
      a: 'Feast: 6 − 10 = −4. Simple meal: +2. The simple meal is better by 6. Epicureanism recommends simple pleasures because their consequences are painless, not because pleasure is bad.',
    },
    pitfall: ['Epicureans were pleasure-seeking hedonists in the modern sense.', 'Epicurus advised simple food, friendship and philosophy, because unnecessary desires bring pain.'],
    extension: ['Stoicism today', 'Compare the Stoic dichotomy of control with the reframing techniques of cognitive behavioural therapy.'],
    checks: [
      { p: r`Epicurus is dated c. 341–270 BCE. How many years did he live?`, hint: 'Subtract.', num: 71, tol: 0, why: '341 − 270 = 71 years.' },
      { p: r`A feast gives +6 then −10; a simple meal gives +2. By how much is the simple meal better?`, hint: 'Compare net values.', num: 6, tol: 0, why: '2 − (6 − 10) = 6.' },
    ],
    qs: [
      nq('application', r`Zeno of Citium is dated c. 333–264 BCE. How many years did he live?`, 69, 0, '333 − 264 = 69 years.', 'Chronology'),
      nq('application', r`Pyrrho is dated c. 360–270 BCE. How many years did he live?`, 90, 0, '360 − 270 = 90 years.', 'Chronology'),
      nq('application', r`A banquet gives pleasure +8 for certain and pain −12 with probability 0.5. What is its expected net value?`, 2, 0, '8 − 0.5 × 12 = 2.', 'Epicurean choice'),
      mc('concept', 'Why did Epicurus say death is nothing to us?', [
        ['Because when we exist death is absent, and when death is present we no longer exist to experience it', 'Correct.'],
        ['Because the soul is immortal', 'Epicureans held the soul dissolves.'],
        ['Because the gods reward the good', 'Epicurean gods do not intervene.'],
        ['Because life is worthless', 'He valued life’s pleasures.'],
      ], 'The experience requirement.', 'Death'),
      mc('transfer', 'Stuck in traffic, you tell yourself the delay is not up to you but your reaction is. Which school are you using?', [
        ['Stoicism', 'Correct: the dichotomy of control.'],
        ['Epicureanism', 'Different strategy.'],
        ['Scepticism', 'Suspends belief.'],
        ['Platonism', 'Not a technique for this.'],
      ], 'Philosophy as a way of life.', 'Stoicism'),
      mc('interpretation', 'Critics say death can harm us by taking away future goods. How does this affect Epicurus’ argument?', [
        ['It rejects premise 1: something can be bad for you without being experienced', 'Correct: the deprivation account.'],
        ['It shows Epicurus believed in an afterlife', 'He did not.'],
        ['It supports Epicurus', 'It opposes him.'],
        ['It is irrelevant', 'It targets a premise directly.'],
      ], 'Find which premise an objection attacks.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 2: Indian Philosophy ---------------- */
  {
    id: 'hp-u2-2-1',
    title: 'Vedas and Upanishads',
    core: r`The Vedas are the oldest texts of the Indian tradition: hymns, ritual manuals and, at their end, the Upanishads, which turn from ritual to questions about the self and ultimate reality.

**Context.** The Vedic hymns were composed in Sanskrit and transmitted orally with remarkable precision for centuries. The early Upanishads (such as the *Bṛhadāraṇyaka* and *Chāndogya*) are dialogues between teachers and students, kings and sages, including women such as Gārgī and Maitreyī.

**Central question.** What is the self (*ātman*), what is ultimate reality (*brahman*), and how are they related?

**Key ideas.** Brahman is the ground of all that exists. The self is not the body, the senses or even the mind, but the witness of all experience. In the *Chāndogya*, Uddālaka teaches his son Śvetaketu “you are that” (*tat tvam asi*): the self is brahman. Yājñavalkya describes the self only negatively: “not this, not this” (*neti neti*). Rebirth (*saṃsāra*) is driven by action (*karma*); liberation (*mokṣa*) comes through knowledge. The Māṇḍūkya analyses consciousness into waking, dreaming, deep sleep and a fourth state.

**An argument.** Uddālaka’s salt analogy: (1) salt dissolved in water cannot be seen, yet every sip tastes salty; (2) so something can pervade a whole without being perceived as a separate thing; (3) brahman pervades the world in this way; (4) so the unseen self can be the reality of everything.

**Primary texts.** The *Ṛgveda*; the *Bṛhadāraṇyaka*, *Chāndogya*, *Kaṭha* and *Māṇḍūkya* Upanishads.

**Objections and debates.** Do the Upanishads teach that self and brahman are identical (Advaita), different but inseparable, or different? Buddhists denied that there is any permanent self at all.

**Connections.** Every later school of Vedānta is an interpretation of the Upanishads. Compare Plato’s claim that the soul is akin to the eternal Forms.`,
    terms: [
      ['Ātman', 'The self, understood as the inner witness of experience.'],
      ['Brahman', 'Ultimate reality, the ground of everything.'],
      ['Saṃsāra', 'The cycle of birth, death and rebirth.'],
      ['Karma', 'Action and its consequences, which shape rebirth.'],
      ['Mokṣa', 'Liberation from the cycle of rebirth.'],
      ['Neti neti', '“Not this, not this”: describing the self by denying every finite description.'],
    ],
    math: [[r`a + b - 1`, 'Years from a BCE to b CE (there is no year 0).']],
    example: {
      title: 'Who is the self?',
      q: 'A student says: “I am my body.” How would Yājñavalkya’s method respond?',
      a: 'The body is something I observe; the observer cannot be one of its objects. Repeat for senses, thoughts and feelings: each is “not this”. What remains is the witness itself, which cannot be described as an object.',
    },
    pitfall: ['The Upanishads are a single system with one doctrine.', 'They are a collection of dialogues with different voices, which later schools interpreted in very different ways.'],
    extension: ['Women in the Upanishads', 'Read the dialogue in which Gārgī questions Yājñavalkya. What does it show about debate in this tradition?'],
    checks: [
      { p: r`Taking the four traditional stages of life as equal parts of a 100-year life, how many years is each stage?`, hint: '100 / 4.', num: 25, tol: 0, why: '100 / 4 = 25 years.' },
      { p: r`Mahāvīra died c. 527 BCE and Śaṅkara, the great commentator on the Upanishads, was born c. 788 CE. How many years apart?`, hint: r`$a+b-1$.`, num: 1314, tol: 0, why: '527 + 788 − 1 = 1,314 years.' },
    ],
    qs: [
      nq('application', r`Śaṅkara is dated c. 788–820. How many years did he live on these dates?`, 32, 0, '820 − 788 = 32 years.', 'Chronology'),
      nq('application', r`If a 96-year life is divided equally among four stages, how long is each?`, 24, 0, '96 / 4 = 24 years.', 'Stages of life'),
      nq('application', r`How many years from the death of Mahāvīra (c. 527 BCE) to the death of Śaṅkara (c. 820 CE)?`, 1346, 0, '527 + 820 − 1 = 1,346 years.', 'Chronology'),
      mc('concept', 'What does “tat tvam asi” claim?', [
        ['That the individual self is, at bottom, ultimate reality', 'Correct: ātman is brahman.'],
        ['That the self is the body', 'The opposite.'],
        ['That there is no self', 'That is the Buddhist view.'],
        ['That gods must be worshipped', 'Not its point.'],
      ], 'Self and reality.', 'Ātman'),
      mc('transfer', 'A philosopher argues that the subject of experience can never appear as an object of experience. Which Upanishadic idea is close?', [
        ['The self as witness, described by “neti neti”', 'Correct.'],
        ['Karma', 'About action.'],
        ['Vedic ritual', 'About sacrifice.'],
        ['Saṃsāra', 'About rebirth.'],
      ], 'Recognise the witness-self argument.', 'Self'),
      mc('interpretation', 'Śaṅkara, Rāmānuja and Madhva all claimed to explain the Upanishads faithfully, but disagree. What does this show?', [
        ['The texts allow several readings, and each school brings its own principles of interpretation', 'Correct.'],
        ['Only one of them could read Sanskrit', 'All were great scholars.'],
        ['The Upanishads have no meaning', 'They are rich, not empty.'],
        ['The disagreement is about dates', 'It is about doctrine.'],
      ], 'Commentary traditions.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u2-2-2',
    title: 'Buddhist philosophy',
    core: r`Buddhist philosophy begins with the Buddha’s teaching on suffering and its end, and developed into rigorous traditions of metaphysics, logic and theory of knowledge across Asia.

**Context.** The Buddha taught in north India in the fifth century BCE (his dates are debated). Debates among monastic schools produced the Abhidharma analyses, the Madhyamaka of Nāgārjuna (c. 150–250) and the Yogācāra of Asaṅga and Vasubandhu; Dignāga and Dharmakīrti built a Buddhist logic.

**Central question.** What causes suffering, and is there a self that suffers?

**Key ideas.** The Four Noble Truths: suffering, its origin in craving, its cessation, and the path (the Eightfold Path of wisdom, ethics and concentration). No-self (*anātman*): a person is a stream of five aggregates (form, feeling, perception, formations, consciousness), with no permanent owner. Impermanence and dependent origination: everything arises in dependence on conditions, traditionally in a chain of twelve links. Nāgārjuna: all things are empty (*śūnya*) of intrinsic nature; he used the tetralemma (*catuṣkoṭi*) to test every position: P, not-P, both, neither.

**An argument.** The chariot (from the *Questions of King Milinda*): (1) a chariot is not its wheels, axle or body taken singly; (2) nor something apart from them; (3) yet “chariot” is a useful name for the assembled parts; (4) likewise “Nāgasena” names a stream of aggregates, not a further self.

**Primary texts.** The Pāli discourses; *Questions of King Milinda*; Nāgārjuna’s *Mūlamadhyamakakārikā*; Vasubandhu’s *Twenty Verses*.

**Objections and debates.** If there is no self, who is reborn and who is responsible? Is emptiness a form of nihilism? Nāgārjuna answered with two truths: conventional and ultimate.

**Connections.** Compare Hume’s “bundle” theory of the self and modern work on personal identity. Buddhist logic debated with Nyāya for a millennium.`,
    terms: [
      ['Anātman', 'No-self: there is no permanent, independent self behind experience.'],
      ['Dependent origination', 'Everything arises in dependence on conditions.'],
      ['Śūnyatā', 'Emptiness: lacking intrinsic, independent existence.'],
      ['Catuṣkoṭi', 'The four-cornered analysis: P, not-P, both, neither.'],
      ['Two truths', 'Conventional truth and ultimate truth.'],
      ['Skandhas', 'The five aggregates that make up a person.'],
    ],
    math: [[r`\text{links} - 1 = \text{conditioning relations}`, 'A chain of n links has n − 1 links between them.']],
    example: {
      title: 'Who is reborn?',
      q: 'If there is no self, what continues from one life to the next?',
      a: 'A causal stream: each moment conditions the next, like a flame passed from one candle to another. The later flame is neither identical to nor wholly different from the earlier one.',
    },
    pitfall: ['“No-self” means that persons do not exist at all.', 'Persons exist conventionally, as streams of aggregates; what is denied is a permanent, independent self.'],
    extension: ['Bundles East and West', 'Compare the chariot argument with Hume’s claim that the self is “a bundle of perceptions”. Where do they differ?'],
    checks: [
      { p: r`Dependent origination is traditionally a chain of 12 links, each conditioning the next. How many conditioning steps join them?`, hint: 'Links minus one.', num: 11, tol: 0, why: '12 − 1 = 11 steps.' },
      { p: r`Mahāvīra died c. 527 BCE; Nāgārjuna was born c. 150 CE. How many years apart?`, hint: r`$a+b-1$.`, num: 676, tol: 0, why: '527 + 150 − 1 = 676 years.' },
    ],
    qs: [
      nq('application', r`The tetralemma tests a claim P in four ways: P, not-P, both, neither. How many combinations of true/false are there for the pair (P, not-P)?`, 4, 0, r`$2^2=4$, matching the four corners.`, 'Tetralemma'),
      nq('application', r`The Eightfold Path has 8 factors: 2 of wisdom and 3 of concentration. How many are ethical factors?`, 3, 0, '8 − 2 − 3 = 3.', 'The path'),
      nq('application', r`Nāgārjuna is dated c. 150–250. How many years does this span?`, 100, 0, '250 − 150 = 100 years (a rounded range, not a lifespan).', 'Chronology'),
      mc('concept', 'What does Nāgārjuna mean by calling things empty?', [
        ['They lack independent, intrinsic existence, because they arise dependently', 'Correct.'],
        ['They do not exist at all', 'That is nihilism, which he rejects.'],
        ['They are made of empty space', 'A misreading.'],
        ['They are illusions created by gods', 'Not his view.'],
      ], 'Emptiness as dependence.', 'Madhyamaka'),
      mc('transfer', 'A neuroscientist finds no single “self centre” in the brain, only many interacting processes. Which Buddhist idea is she echoing?', [
        ['No-self: the person as a stream of processes', 'Correct.'],
        ['The Four Noble Truths', 'About suffering.'],
        ['Karma', 'About action.'],
        ['The two truths', 'Related but not the point.'],
      ], 'Ancient and modern views of the self.', 'Self'),
      mc('interpretation', 'Critics called Madhyamaka nihilist. How did Nāgārjuna reply?', [
        ['With the two truths: conventionally things exist and function; ultimately they lack intrinsic nature', 'Correct.'],
        ['By admitting nothing exists', 'He rejected that.'],
        ['By positing an eternal self', 'Contrary to Buddhism.'],
        ['By abandoning argument', 'He argued tightly.'],
      ], 'Replies by distinction.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u2-2-3',
    title: 'Jain philosophy',
    core: r`Jainism, renewed by Mahāvīra (599–527 BCE on traditional dates), teaches non-violence and a theory of knowledge in which every claim is true only from a standpoint.

**Context.** Mahāvīra was a contemporary of the Buddha; both rejected Vedic ritual authority. Jain monks and nuns practise strict non-violence (*ahiṃsā*), and Jain scholars wrote major works of logic, such as those of Umāsvāti and Siddhasena.

**Central question.** How can limited knowers speak truly about a complex reality?

**Key ideas.** Reality is many-sided (*anekāntavāda*). Our claims grasp aspects from particular standpoints (*naya*). Every statement should be qualified by *syāt*, “in some respect”. The sevenfold predication (*saptabhaṅgī*) combines three basic values (is, is not, is inexpressible) in every non-empty combination, giving seven qualified statements. Souls (*jīva*) are many and real; karma is a fine matter that clings to them; liberation comes through right faith, knowledge and conduct.

**An argument.** The blind men and the elephant: (1) each man touches one part and declares the elephant a rope, a pillar or a fan; (2) each is right about his part; (3) each is wrong to deny the others; (4) so a complete account must combine standpoints, and dogmatic claims are partial truths taken for the whole.

**Primary texts.** Umāsvāti’s *Tattvārtha Sūtra*; the *Ācārāṅga Sūtra*; Siddhasena’s *Sanmati Tarka*.

**Objections and debates.** Śaṅkara and others objected that saying something both is and is not is contradictory. Jains reply that the respects differ, so there is no contradiction. Is anekāntavāda itself held absolutely?

**Connections.** Jain non-violence influenced Gandhi. Compare perspectivism in Nietzsche and modern “pluralist” views of truth.`,
    terms: [
      ['Anekāntavāda', 'The doctrine that reality is many-sided.'],
      ['Syādvāda', 'Qualifying every claim with “in some respect”.'],
      ['Saptabhaṅgī', 'The sevenfold predication.'],
      ['Naya', 'A standpoint or partial viewpoint.'],
      ['Ahiṃsā', 'Non-violence towards all living beings.'],
      ['Jīva', 'The soul, in Jainism a real, individual entity.'],
    ],
    math: [[r`2^{3}-1=7`, 'Non-empty combinations of three basic values give seven predications.']],
    example: {
      title: 'Is the pot?',
      q: 'How can a Jain say the pot “in some respect is” and “in some respect is not”?',
      a: 'It is, as a pot made of this clay, here and now; it is not, as a cloth, or as a pot in another place or time. The respects differ, so there is no contradiction.',
    },
    pitfall: ['Anekāntavāda means anything goes.', 'Each statement is true only from a specified standpoint, and standpoints can be wrong; it is a discipline, not a licence.'],
    extension: ['Seven from three', 'List the seven predications that come from combining “is”, “is not” and “inexpressible”.'],
    checks: [
      { p: r`How many non-empty combinations can be formed from the three basic values (is, is not, inexpressible)?`, hint: r`$2^3-1$.`, num: 7, tol: 0, why: r`$2^3-1=7$: the sevenfold predication.` },
      { p: r`Mahāvīra’s traditional dates are 599–527 BCE. How many years did he live?`, hint: 'Subtract.', num: 72, tol: 0, why: '599 − 527 = 72 years.' },
    ],
    qs: [
      nq('application', r`If there were four basic values instead of three, how many non-empty combinations would there be?`, 15, 0, r`$2^4-1=15$.`, 'Sevenfold predication'),
      nq('application', r`Mahāvīra was born in 599 BCE and Confucius in 551 BCE. How many years older was Mahāvīra?`, 48, 0, '599 − 551 = 48 years.', 'Chronology'),
      nq('application', r`Jain logicians list seven standpoints (naya). How many pairs of standpoints can be compared?`, 21, 0, r`$\binom72=21$.`, 'Standpoints'),
      mc('concept', 'Why do Jains qualify claims with “syāt”?', [
        ['Because every claim captures reality only from a particular standpoint', 'Correct.'],
        ['Because nothing can be known', 'They hold knowledge is possible.'],
        ['Because grammar requires it', 'A philosophical, not grammatical, reason.'],
        ['Because the gods forbid certainty', 'Not their view.'],
      ], 'Standpoint epistemology.', 'Syādvāda'),
      mc('transfer', 'Two scientists disagree: one describes light as waves, the other as particles, and each is right in some experiments. Which Jain idea fits?', [
        ['Anekāntavāda: a many-sided reality grasped from standpoints', 'Correct.'],
        ['Ahiṃsā', 'About non-violence.'],
        ['Karma as matter', 'Not relevant.'],
        ['Liberation', 'Not relevant.'],
      ], 'Many-sidedness in science.', 'Anekāntavāda'),
      mc('interpretation', 'A critic says that “x is and is not” breaks the law of non-contradiction. What is the best Jain reply?', [
        ['The law forbids contradiction in the same respect; Jain claims are made in different respects', 'Correct.'],
        ['The law of non-contradiction is false', 'Jains do not say this.'],
        ['Logic does not apply to reality', 'Jains wrote logic treatises.'],
        ['The critic is not a Jain', 'Not an argument.'],
      ], 'Respects remove apparent contradictions.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u2-2-4',
    title: 'Nyāya and Vaiśeṣika',
    core: r`Nyāya (“method, logic”) and Vaiśeṣika (“distinctions”) are allied Brahmanical schools: Nyāya developed a theory of knowledge and inference, Vaiśeṣika a theory of the categories and atoms of reality.

**Context.** The *Nyāya Sūtra* is attributed to Akṣapāda Gautama and the *Vaiśeṣika Sūtra* to Kaṇāda (both around the turn of the era; their dates are uncertain). The schools debated Buddhists for centuries and later merged; Gaṅgeśa’s New Nyāya (fourteenth century) built a technical logical language.

**Central question.** What are the reliable sources of knowledge, and what kinds of things exist?

**Key ideas.** Nyāya accepts four means of knowledge (*pramāṇa*): perception, inference, comparison and testimony. Inference rests on pervasion (*vyāpti*): wherever there is smoke there is fire. A public inference has five members: thesis, reason, example, application and conclusion. Vaiśeṣika lists categories of reality (substance, quality, motion, universal, particularity, inherence, and later absence). Material things are built from eternal atoms: two atoms form a dyad, three dyads a triad, the smallest visible unit.

**An argument.** The five-membered inference: (1) the hill has fire (thesis); (2) because it has smoke (reason); (3) wherever there is smoke there is fire, as in a kitchen (example); (4) the hill has smoke pervaded by fire (application); (5) so the hill has fire (conclusion).

**Primary texts.** The *Nyāya Sūtra* with Vātsyāyana’s commentary; the *Vaiśeṣika Sūtra*; Praśastapāda’s *Padārthadharmasaṃgraha*; Gaṅgeśa’s *Tattvacintāmaṇi*.

**Objections and debates.** Buddhist and Cārvāka critics asked how we can know that pervasion holds in unobserved cases, an early form of the problem of induction. Nyāya argued from God as the author of the world.

**Connections.** Compare Aristotle’s syllogism (three members) and Hume’s problem of induction.`,
    terms: [
      ['Pramāṇa', 'A reliable source or means of knowledge.'],
      ['Vyāpti', 'Pervasion: the invariable relation between reason and what is inferred.'],
      ['Anumāna', 'Inference.'],
      ['Padārtha', 'A category of reality in Vaiśeṣika.'],
      ['Paramāṇu', 'An eternal, indivisible atom.'],
      ['Hetvābhāsa', 'A fallacious reason that only seems to support a conclusion.'],
    ],
    math: [[r`P(\text{next}) = \frac{s+1}{n+2}`, 'Laplace’s rule of succession: after s successes in n observations.']],
    example: {
      title: 'Smoke and fire',
      q: 'Why does the Nyāya inference include an example (the kitchen)?',
      a: 'The example shows that the pervasion is grounded in experience, not assumed. It invites the listener to check a familiar case, which is why Nyāya inference is a public argument, not just private reasoning.',
    },
    pitfall: ['The five-membered inference is just a long-winded syllogism.', 'It is designed for public debate: it states the thesis, grounds the general rule in an example and applies it explicitly.'],
    extension: ['An Indian problem of induction', 'How did Nyāya answer critics who said that pervasion can never be established from finitely many observations?'],
    checks: [
      { p: r`The Nyāya inference has 5 members and Aristotle’s syllogism has 3 (two premises and a conclusion). How many more members does the Nyāya form have?`, hint: 'Subtract.', num: 2, tol: 0, why: '5 − 3 = 2 (the example and the application).' },
      { p: r`Smoke has come with fire in 99 of 99 observed cases. By Laplace’s rule of succession, what is the probability that the next case of smoke has fire (three decimals)?`, hint: r`$(99+1)/(99+2)$.`, num: 0.99, tol: 0.001, why: '100 / 101 ≈ 0.990.' },
    ],
    qs: [
      nq('application', r`In Vaiśeṣika, a dyad is 2 atoms and a triad is 3 dyads. How many atoms are in a triad?`, 6, 0, '3 × 2 = 6 atoms.', 'Atomism'),
      nq('application', r`By the rule of succession, after 9 successes in 9 trials, what is the probability of success next time (three decimals)?`, 0.909, 0.001, '10 / 11 ≈ 0.909.', 'Induction'),
      nq('application', r`A debater states three separate theses, each as a five-membered inference. How many statements does she make?`, 15, 0, '3 × 5 = 15.', 'Inference'),
      mc('concept', 'What role does pervasion (vyāpti) play in Nyāya inference?', [
        ['It is the general rule linking the reason to what is inferred, which makes the inference valid', 'Correct.'],
        ['It is a kind of perception', 'It is a relation known through observation.'],
        ['It is testimony from scripture', 'A different pramāṇa.'],
        ['It is the conclusion', 'It supports the conclusion.'],
      ], 'Inference needs a general rule.', 'Inference'),
      mc('transfer', 'A doctor infers infection from fever, citing many past cases where fever came with infection. Which Nyāya element is “many past cases”?', [
        ['The example grounding the pervasion', 'Correct.'],
        ['The thesis', 'That is “this patient has an infection”.'],
        ['Comparison', 'A different pramāṇa.'],
        ['A fallacious reason', 'Not unless the rule fails.'],
      ], 'Recognise inference structure.', 'Inference'),
      mc('interpretation', 'Cārvāka critics said pervasion can never be proved. What modern problem does this anticipate?', [
        ['Hume’s problem of induction', 'Correct.'],
        ['The mind–body problem', 'Different.'],
        ['The problem of evil', 'Different.'],
        ['Russell’s paradox', 'Different.'],
      ], 'Cross-tradition parallels.', 'Induction', 3),
    ],
  },
  {
    id: 'hp-u2-2-5',
    title: 'Vedānta',
    core: r`Vedānta (“end of the Veda”) interprets the Upanishads, the *Bhagavad Gītā* and the *Brahma Sūtra*. Its three great schools disagree about how the self, the world and brahman are related.

**Context.** Śaṅkara (c. 788–820), Rāmānuja (c. 1017–1137 on traditional dates) and Madhva (1238–1317) each wrote commentaries on the same texts and founded lasting traditions.

**Central question.** Is the individual self identical with brahman, part of it, or distinct from it?

**Key ideas.** Advaita (non-dualism, Śaṅkara): brahman alone is real; the world of many things is appearance (*māyā*), like a rope mistaken for a snake; liberation is knowing that the self is brahman. Viśiṣṭādvaita (qualified non-dualism, Rāmānuja): selves and world are real and form the body of God, who is personal; liberation comes through devotion (*bhakti*) and grace. Dvaita (dualism, Madhva): God, selves and matter are eternally distinct; selves depend on God.

**An argument.** Śaṅkara’s rope and snake: (1) in dim light we see a snake where there is a rope; (2) the snake is not simply nothing, since it causes fear, nor fully real, since it vanishes on inspection; (3) the world of many things has the same status in relation to brahman; (4) so knowledge, not action, removes the error and brings liberation.

**Primary texts.** Śaṅkara’s *Brahmasūtrabhāṣya* and *Upadeśasāhasrī*; Rāmānuja’s *Śrībhāṣya*; Madhva’s commentaries.

**Objections and debates.** Rāmānuja asked whose ignorance creates māyā: if brahman’s, brahman is imperfect; if the selves’, they must already be distinct. Advaitins reply that ignorance is indescribable.

**Connections.** Compare Spinoza’s one substance, Neoplatonism, and Hegel’s absolute. Modern Hindu thinkers such as Vivekananda presented Advaita to the West.`,
    terms: [
      ['Advaita', 'Non-dualism: only brahman is ultimately real.'],
      ['Māyā', 'Appearance or illusion: the world as it seems apart from brahman.'],
      ['Viśiṣṭādvaita', 'Qualified non-dualism: selves and world are real as the body of God.'],
      ['Dvaita', 'Dualism: God, selves and matter are eternally distinct.'],
      ['Bhakti', 'Loving devotion to God.'],
      ['Adhyāsa', 'Superimposition: mistaking one thing for another, as a snake for a rope.'],
    ],
    math: [[r`\Delta t = t_2 - t_1`, 'Time between two dates in the same era.']],
    example: {
      title: 'Three readings of one sentence',
      q: 'How do the three schools read “you are that”?',
      a: 'Advaita: you are identical with brahman. Viśiṣṭādvaita: you are part of brahman, as a body belongs to its soul. Dvaita: you belong to and depend on brahman, but are never identical with it.',
    },
    pitfall: ['Advaita says the world is a hallucination that does not exist at all.', 'The world is real at the level of everyday experience; it is not ultimately real, as the snake seen in the rope is neither nothing nor real.'],
    extension: ['Spinoza and Śaṅkara', 'Compare Spinoza’s one substance with brahman. Where do the two systems agree and differ?'],
    checks: [
      { p: r`Śaṅkara is dated c. 788–820. How many years did he live on these dates?`, hint: 'Subtract.', num: 32, tol: 0, why: '820 − 788 = 32 years.' },
      { p: r`How many years after Śaṅkara’s death (820) was Rāmānuja born (1017)?`, hint: 'Subtract.', num: 197, tol: 0, why: '1017 − 820 = 197 years.' },
    ],
    qs: [
      nq('application', r`Rāmānuja’s traditional dates are 1017–1137. How long a life do they give?`, 120, 0, '1137 − 1017 = 120 years (a traditional figure).', 'Chronology'),
      nq('application', r`How many years after Rāmānuja’s death (1137) was Madhva born (1238)?`, 101, 0, '1238 − 1137 = 101 years.', 'Chronology'),
      nq('application', r`Madhva is dated 1238–1317. How many years did he live?`, 79, 0, '1317 − 1238 = 79 years.', 'Chronology'),
      mc('concept', 'What is māyā in Advaita Vedānta?', [
        ['The appearance of a world of many separate things, which is not ultimately real', 'Correct.'],
        ['A goddess', 'Not in this philosophical sense.'],
        ['Absolute nothingness', 'Māyā is neither real nor nothing.'],
        ['Karma', 'Different concept.'],
      ], 'Levels of reality.', 'Advaita'),
      mc('transfer', 'A philosopher says the self relates to God as a body to its soul: real, but dependent. Which school is this?', [
        ['Viśiṣṭādvaita (Rāmānuja)', 'Correct.'],
        ['Advaita', 'Denies ultimate difference.'],
        ['Dvaita', 'Stresses eternal distinction.'],
        ['Buddhism', 'Denies a permanent self.'],
      ], 'Identify the school.', 'Vedānta'),
      mc('interpretation', 'Rāmānuja asked who is ignorant, if only brahman is real. Why is this a strong objection?', [
        ['Ignorance needs a subject; if brahman, it is imperfect; if selves, they are already distinct', 'Correct: a dilemma.'],
        ['It shows Śaṅkara misread Sanskrit', 'Not the point.'],
        ['It denies the Upanishads', 'Both accept them.'],
        ['It is about dates', 'It is about doctrine.'],
      ], 'Dilemmas against monism.', 'Debate', 3),
    ],
  },
];
