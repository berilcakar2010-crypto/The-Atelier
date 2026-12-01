import type { NoteSpec } from './build';
import { mc } from './bioQ1';
import { book, iep, sep } from './philKit';

/** Philosophy Units 1–3: the toolkit, ancient philosophy, medieval, Islamic and Renaissance philosophy. */
export const philA: NoteSpec[] = [
  /* ---------------- Unit 1: The Philosopher’s Toolkit ---------------- */
  {
    id: 'phil-u1-1-1',
    title: 'What Is Philosophy? The Branches',
    core: `**Philosophy** (Greek *philosophia*, “love of wisdom”) is the attempt to answer the most general questions about reality, knowledge, value, reason and meaning **by argument**. It does not settle questions by experiment (that is science) or by authority (that is dogma), but by giving reasons that anyone can inspect and criticise.

Many sciences began as branches of philosophy: physics was “natural philosophy” until the 1800s, and psychology split off only around 1880. What stays in philosophy are questions that experiments alone cannot answer: *What is knowledge? What makes an action right? Is the mind the brain?*

**The main branches**

| Branch | Central question | Example problem |
|---|---|---|
| **Metaphysics** | What exists, and what is it like? | Do we have free will? |
| **Epistemology** | What is knowledge and how do we get it? | Can I know the outside world exists? |
| **Logic** | What makes reasoning good? | When does a conclusion follow? |
| **Ethics** | How should we live and act? | Is lying ever right? |
| **Political philosophy** | What makes a state legitimate and a society just? | Why obey the law? |
| **Aesthetics** | What are beauty and art? | Is beauty in the eye of the beholder? |
| **Philosophy of mind** | What is the mind? | Could a computer think? |
| **Philosophy of religion** | Does God exist? What follows if so? | The problem of evil |
| **Philosophy of science** | How does science work and what does it show? | What makes a theory scientific? |
| **Philosophy of language** | How do words mean? | How does a name pick out a person? |

Metaphysics, epistemology and logic are sometimes called **theoretical** philosophy; ethics, politics and aesthetics are **practical** philosophy or **value theory** (axiology).`,
    figures: [['branches-tree', 'Plate I. The tree of philosophy: logic at the root, metaphysics and epistemology in the trunk, the value branches above. After Descartes’s image of philosophy as a tree (1647).']],
    terms: [
      ['Philosophy', 'The rational, argument-based study of the most general questions about reality, knowledge, value, mind and language.'],
      ['Metaphysics', 'The branch that asks what exists and what its basic nature is (being, time, causation, mind, freedom). Its core, the study of being as such, is called ontology.'],
      ['Epistemology', 'Theory of knowledge: what knowledge is, how it differs from belief, and how far it reaches.'],
      ['Axiology', 'The study of value, covering ethics and aesthetics.'],
    ],
    example: {
      title: 'Which branch is it?',
      q: 'A friend says: “You can’t know that the Sun will rise tomorrow; you’ve only seen it rise in the past.” Which branch of philosophy does this belong to, and which famous philosopher made the point?',
      a: 'It is **epistemology**: a question about whether past experience justifies a belief about the future. It is the **problem of induction**, made famous by **David Hume** (1739). See Unit 4.2 and 8.2.',
    },
    pitfall: ['Philosophy is just opinion: everyone’s view is equally good.', 'Philosophers disagree, but views are not equal: an argument can be invalid, a premise can be false, a definition can be shown to fit counterexamples. Progress is often in showing which views **fail**.'],
    checks: [
      {
        p: '“Is it wrong to eat animals?” belongs mainly to which branch?',
        hint: 'Is it about what exists, what we know, or how we should act?',
        choices: ['Ethics', 'Epistemology', 'Logic', 'Metaphysics'],
        correct: 0,
        why: 'Questions about right and wrong action are ethical (here, applied ethics).',
      },
    ],
    qs: [
      mc('concept', 'Which branch of philosophy studies the nature and limits of knowledge?', [
        ['Epistemology', 'Correct: from Greek *episteme*, knowledge.'],
        ['Ontology', 'Ontology is the study of being, part of metaphysics.'],
        ['Aesthetics', 'Aesthetics studies beauty and art.'],
        ['Ethics', 'Ethics studies right action and the good life.'],
      ], 'Epistemology = theory of knowledge.', 'The branches of philosophy', 1),
      mc('application', '“Does the number 7 exist, or only things that are seven in number?” Which branch is this?', [
        ['Metaphysics', 'Correct: it asks what kinds of things exist (abstract objects).'],
        ['Ethics', 'Nothing about right and wrong is asked.'],
        ['Political philosophy', 'Nothing about the state is asked.'],
        ['Aesthetics', 'Nothing about beauty or art is asked.'],
      ], 'Questions about what kinds of things exist are ontological, part of metaphysics.', 'Classifying questions'),
      mc('transfer', 'A neuroscientist finds the brain area active when people feel pain. A philosopher says the question “Is pain identical to that brain activity?” is still open. Why?', [
        ['Finding a correlation does not settle whether the two are identical or merely linked', 'Correct: correlation is compatible with identity theory, dualism and other views. That is a question for philosophy of mind.'],
        ['Philosophers reject neuroscience', 'Philosophers of mind use neuroscience constantly.'],
        ['Pain cannot be studied scientifically', 'It can; the question is what the findings mean.'],
        ['The experiment must have been faulty', 'The finding can be perfect and the question still open.'],
      ], 'Data tell us which brain states go with which experiences; whether they are the same thing is a conceptual and metaphysical question.', 'Philosophy versus science', 2),
      mc('interpretation', 'Physics was once called “natural philosophy”. What does that history suggest about how philosophy and science relate?', [
        ['Sciences often grow out of philosophy once their questions can be settled by observation and experiment', 'Correct: physics, psychology, logic-based computing all began as philosophy.'],
        ['Philosophy is a failed science', 'Philosophy keeps the questions experiments alone cannot answer.'],
        ['Science and philosophy never interact', 'The history shows the opposite.'],
        ['Philosophy is older, so it is always right', 'Age does not decide truth.'],
      ], 'Philosophy has been called the “mother of the sciences”: questions leave it when methods to settle them appear.', 'Philosophy and the sciences'),
    ],
    refs: [iep('Philosophy'), book('Philosophy: The Basics, 5th ed.', 'N. Warburton (Routledge, 2013)')],
  },
  {
    id: 'phil-u1-1-2',
    title: 'Arguments: Validity and Soundness',
    core: `In philosophy an **argument** is not a quarrel. It is a set of statements, the **premises**, offered as reasons for another statement, the **conclusion**. Writing it in **standard form** makes it easy to judge:

> P1. All humans are mortal.
> P2. Socrates is a human.
> C. Therefore, Socrates is mortal.

Two separate questions decide whether an argument is good:

1. **Does the conclusion follow?** A **deductive** argument is **valid** when it is *impossible* for all the premises to be true and the conclusion false. Validity is about **form**, not truth: “All fish can fly; Nemo is a fish; so Nemo can fly” is valid with a false premise.
2. **Are the premises true?** A valid argument with all premises true is **sound**. A sound argument’s conclusion must be true.

**Inductive** arguments aim only to make the conclusion **probable** (“every swan I have seen is white, so the next will be”). They are judged **strong** or **weak**, and **cogent** if strong with true premises. Science leans on induction; mathematics on deduction. A third kind, **abduction** or inference to the best explanation, picks the hypothesis that best explains the evidence (how a detective reasons).

**How to criticise an argument:** show a premise is false, or show the conclusion does not follow (find a **counterexample**: a case where the premises are true and the conclusion false).`,
    figures: [['argument-map', 'Plate II. An argument map: premises (boxes) join to support the conclusion; an objection (burgundy) attacks one premise.']],
    terms: [
      ['Valid', 'A deductive argument is valid when the conclusion cannot be false if all the premises are true.'],
      ['Sound', 'Valid and with all premises actually true.'],
      ['Inductive argument', 'An argument whose premises make the conclusion probable but not certain.'],
      ['Counterexample', 'A case in which the premises are true but the conclusion false, which shows an argument form is invalid.'],
    ],
    example: {
      title: 'Valid but unsound',
      q: 'P1: If it is raining, the street is wet. P2: It is raining. C: The street is wet. Suppose it is actually sunny. Is the argument valid? Sound?',
      a: 'It is **valid** (the form *modus ponens*: if P then Q; P; so Q). It is **unsound** because P2 is false. Validity never depends on the weather; soundness does.',
    },
    pitfall: ['A valid argument has a true conclusion.', 'Only a **sound** argument guarantees a true conclusion. A valid argument with a false premise can have a false conclusion, and an invalid argument can happen to have a true one.'],
    extension: ['The principle of charity', 'Before attacking an argument, reconstruct it in its **strongest** reasonable form, adding missing premises the author obviously assumes. Defeating a weak version is the straw-man fallacy (1.3).'],
    checks: [
      {
        p: '“If Ada is in Paris, she is in France. Ada is in France. So Ada is in Paris.” Is this valid?',
        hint: 'Can the premises be true while the conclusion is false? Think of Lyon.',
        choices: ['No: Ada could be in Lyon', 'Yes: it is modus ponens', 'Yes, if Ada really is in Paris', 'Only if both premises are false'],
        correct: 0,
        why: 'This is the invalid form “affirming the consequent”. A counterexample: Ada in Lyon makes both premises true and the conclusion false.',
      },
    ],
    qs: [
      mc('concept', 'An argument is sound when…', [
        ['it is valid and all its premises are true', 'Correct.'],
        ['its conclusion is true', 'An unsound argument can have a true conclusion by luck.'],
        ['it is persuasive', 'Persuasion is psychology; soundness is logic plus truth.'],
        ['its premises are true, whatever the form', 'True premises with an invalid form do not make it sound.'],
      ], 'Sound = valid + true premises, which guarantees a true conclusion.', 'Validity and soundness', 1),
      mc('application', '“All cats are mammals. All dogs are mammals. So all cats are dogs.” What is wrong?', [
        ['It is invalid: true premises lead to a false conclusion', 'Correct: the shared middle term “mammals” does not connect cats to dogs.'],
        ['A premise is false', 'Both premises are true.'],
        ['It is valid but unsound', 'It is not valid; true premises and false conclusion prove that.'],
        ['Nothing: it is sound', 'The conclusion is false, so it cannot be sound.'],
      ], 'If the premises are true and the conclusion false, the form is invalid. (Logicians call this the undistributed middle.)', 'Testing for validity'),
      mc('transfer', 'A doctor sees fever, rash and a recent tick bite, and concludes Lyme disease is the most likely cause. What kind of reasoning is this?', [
        ['Abduction: inference to the best explanation', 'Correct: the hypothesis is chosen because it explains all the evidence best.'],
        ['Deduction: the conclusion is guaranteed', 'Other causes are still possible.'],
        ['A fallacy, because it is not certain', 'Non-deductive reasoning is not a fallacy; it is how diagnosis and science work.'],
        ['Circular reasoning', 'The conclusion is not assumed in the premises.'],
      ], 'Diagnosis, detective work and much of science reason to the best available explanation, which can be revised.', 'Kinds of reasoning', 2),
      mc('interpretation', 'Someone shows that your argument’s form also yields “All fish can fly; Nemo is a fish; so Nemo can fly”. Has your argument been refuted?', [
        ['No: that argument is valid too; it only shows your premises must be checked', 'Correct: a parallel argument with a false premise does not show the form is invalid.'],
        ['Yes: the form produced a false conclusion', 'It produced it from a false premise, which a valid form allows.'],
        ['Yes: all arguments about fish are unsound', 'Irrelevant to form.'],
        ['No, because your conclusion is true', 'A true conclusion does not make an argument good either.'],
      ], 'To refute a form by parallel argument you need true premises and a false conclusion.', 'Counterexamples to forms'),
    ],
    refs: [iep('Deductive and Inductive Arguments'), iep('Validity and Soundness'), sep('Abduction')],
  },
  {
    id: 'phil-u1-1-3',
    title: 'Fallacies',
    core: `A **fallacy** is a mistake in reasoning that can make a bad argument look good. **Formal** fallacies are invalid argument forms; **informal** fallacies go wrong in content, relevance or assumptions.

**Formal fallacies**
- **Affirming the consequent:** If P then Q; Q; so P. (“If it rained, the grass is wet; the grass is wet; so it rained.” Sprinklers exist.)
- **Denying the antecedent:** If P then Q; not P; so not Q.

**Fallacies of relevance**
- **Ad hominem:** attacking the person instead of the argument.
- **Straw man:** refuting a distorted, weaker version of the view.
- **Appeal to authority** (when the authority is not an expert on the point, or experts disagree).
- **Appeal to popularity** (*ad populum*): “everyone believes it.”
- **Tu quoque:** “you do it too,” as if that made the claim false.
- **Red herring:** changing the subject.

**Fallacies of assumption and evidence**
- **Begging the question** (circular reasoning): the conclusion is hidden in a premise.
- **False dilemma:** only two options are offered when there are more.
- **Hasty generalisation:** a broad claim from too few cases.
- **Post hoc ergo propter hoc:** B followed A, so A caused B.
- **Slippery slope:** one step will lead to a disaster, with no reason given for each link.
- **Equivocation:** a word shifts meaning mid-argument.

Naming a fallacy is not enough to win; you must show **why** the reasoning fails in this case. Not every appeal to an expert or every chain of consequences is fallacious.`,
    terms: [
      ['Fallacy', 'A pattern of reasoning that seems persuasive but does not support its conclusion.'],
      ['Ad hominem', 'Rejecting a claim by attacking the person who makes it rather than the reasons given.'],
      ['Begging the question', 'Assuming the conclusion, in some form, in the premises (circularity). Not the same as “raising the question”.'],
      ['Equivocation', 'Using a word in two senses in one argument.'],
    ],
    example: {
      title: 'Spot the equivocation',
      q: '“A feather is light. What is light cannot be dark. So a feather cannot be dark.” What went wrong?',
      a: '“Light” means *not heavy* in the first premise and *bright* in the second. The argument only looks valid because one word hides two meanings: **equivocation**.',
    },
    pitfall: ['Any argument from an expert is the fallacy of appeal to authority.', 'Relying on a genuine expert speaking within their field, where experts largely agree, is reasonable inductive evidence. The fallacy is appealing to a non-expert, or treating authority as proof when experts disagree.'],
    checks: [
      {
        p: '“The new mayor is a terrible cook, so her transport plan must be bad.” Which fallacy?',
        hint: 'Is the reason about the plan or about the person?',
        choices: ['Ad hominem', 'Straw man', 'False dilemma', 'Post hoc'],
        correct: 0,
        why: 'Her cooking is irrelevant to the plan: an attack on the person, not the argument.',
      },
    ],
    qs: [
      mc('concept', '“God exists because the Bible says so, and the Bible is true because it is God’s word.” Which fallacy is this?', [
        ['Begging the question (circular reasoning)', 'Correct: the conclusion (God exists) is assumed to support the premise.'],
        ['Ad hominem', 'No one is attacked.'],
        ['Slippery slope', 'No chain of consequences is claimed.'],
        ['Hasty generalisation', 'No generalisation from cases is made.'],
      ], 'Circular arguments assume what they set out to prove.', 'Circular reasoning', 1),
      mc('application', '“Either we ban all cars from the city or we accept choking pollution forever.” What is the problem?', [
        ['False dilemma: other options exist (cleaner cars, congestion charges)', 'Correct.'],
        ['Equivocation', 'No word changes meaning.'],
        ['Tu quoque', 'No one is accused of hypocrisy.'],
        ['Appeal to authority', 'No authority is invoked.'],
      ], 'Presenting two options as the only ones hides the alternatives.', 'False dilemma'),
      mc('transfer', 'After a town installed 5G masts, flu cases rose that winter. A post says the masts caused the flu. Which fallacy best fits, and what would test the claim?', [
        ['Post hoc; compare flu rates in similar towns with and without masts over the same winter', 'Correct: flu rises every winter; a comparison group controls for the season.'],
        ['Straw man; ask the post’s author what they meant', 'Nobody’s view is being distorted.'],
        ['Ad hominem; check who wrote the post', 'The source does not decide whether the causal claim is true.'],
        ['No fallacy; the timing proves causation', 'Timing alone never proves causation.'],
      ], 'That B followed A does not show A caused B. A control group, as in Statistics Unit 3, separates cause from coincidence.', 'Post hoc and causal reasoning', 2),
      mc('interpretation', 'In a debate, A says “We should reduce plastic packaging.” B replies “A wants to ban all plastic, even in hospitals, which would kill patients.” What has B done?', [
        ['Attacked a straw man: a more extreme view A did not hold', 'Correct.'],
        ['Given a valid counterexample', 'The counterexample targets a view A did not state.'],
        ['Committed tu quoque', 'B did not accuse A of hypocrisy.'],
        ['Used a sound slippery-slope argument', 'B misrepresented the claim rather than tracing its consequences.'],
      ], 'Refuting a distorted version of a view leaves the real view untouched.', 'Straw man'),
    ],
    refs: [iep('Fallacies'), sep('Informal Logic')],
  },
  {
    id: 'phil-u1-1-4',
    title: 'Thought Experiments and Definitions',
    core: `A **thought experiment** is an imagined scenario used to test a theory or a concept. Philosophers cannot put free will or knowledge in a test tube, but they can describe a case and ask: *what would we say here?* If a theory gives the wrong verdict, the theory is in trouble.

Famous thought experiments you will meet in this course:
- **The Ring of Gyges** (Plato, *Republic*): would you stay just if you could become invisible? (Ethics)
- **The evil demon** (Descartes): could all your experience be a deception? (Epistemology)
- **The ship of Theseus**: if every plank is replaced, is it the same ship? (Metaphysics, identity)
- **The trolley problem** (Foot 1967, Thomson 1976): divert a runaway trolley to kill one instead of five? (Ethics)
- **Mary’s room** (Jackson 1982): does a colour scientist who has never seen red learn something new? (Mind)
- **The Chinese room** (Searle 1980): does a rule-following program understand? (Mind, AI)
- **Gettier cases** (1963): justified true belief that is not knowledge. (Epistemology)

**Definitions.** Socrates’ question was always “What *is* X?”. A good **analysis** gives **necessary and sufficient conditions**: X is necessary for Y if you cannot have Y without X; X is sufficient for Y if X guarantees Y. “Being a bachelor” is sufficient for “being unmarried”, and “being unmarried” is necessary for “being a bachelor”. A proposed definition is refuted by a **counterexample**: something that fits the definition but not the concept, or the reverse.`,
    terms: [
      ['Thought experiment', 'An imagined scenario used to test a theory or reveal what our concepts commit us to.'],
      ['Necessary condition', 'A condition without which something cannot be the case: oxygen is necessary for fire.'],
      ['Sufficient condition', 'A condition that guarantees something: being a square is sufficient for being a rectangle.'],
      ['Intuition', 'In philosophy, a considered judgement about a case (“that is not knowledge”), used as evidence for or against a theory.'],
    ],
    example: {
      title: 'Testing a definition',
      q: 'Someone defines “chair” as “a piece of furniture with four legs that you sit on”. Give a counterexample in each direction.',
      a: 'Too narrow: a three-legged stool-chair or a beanbag chair is a chair without four legs (four legs is not **necessary**). Too broad: a four-legged bench is furniture you sit on but is not a chair (the conditions are not **sufficient**).',
    },
    pitfall: ['Thought experiments are useless because the cases never really happen.', 'The point is the concept, not the case. If a theory of knowledge says a lucky guess is knowledge, it is wrong whether or not the case is common, just as a physics law must hold in idealised conditions.'],
    checks: [
      {
        p: 'Being over 18 is required to vote in Turkey, but not every adult can vote (e.g. non-citizens). So being over 18 is…',
        hint: 'Can you vote without it? Does it guarantee voting?',
        choices: ['Necessary but not sufficient', 'Sufficient but not necessary', 'Both necessary and sufficient', 'Neither'],
        correct: 0,
        why: 'You need it (necessary), but it alone does not guarantee the right (not sufficient).',
      },
    ],
    qs: [
      mc('concept', 'What does a counterexample to a proposed definition show?', [
        ['That the conditions are not necessary, or not sufficient, for the concept', 'Correct.'],
        ['That the concept does not exist', 'Only the definition fails.'],
        ['That the definer argued in bad faith', 'Counterexamples target ideas, not people.'],
        ['That no definition is possible', 'It shows only that this one fails.'],
      ], 'A case that fits the definition but not the concept (or the reverse) refutes the definition.', 'Counterexamples and definitions', 1),
      mc('application', 'Plato’s Ring of Gyges asks whether you would stay just if you could become invisible. Which claim is it designed to test?', [
        ['That people are just only because they fear being caught', 'Correct: remove the risk of punishment and see what remains.'],
        ['That invisibility is physically possible', 'The scenario is imagined; physics is irrelevant.'],
        ['That knowledge is justified true belief', 'That is the Gettier problem.'],
        ['That the mind is the brain', 'That is philosophy of mind.'],
      ], 'Thought experiments isolate one variable: here, the fear of consequences.', 'Using thought experiments'),
      mc('transfer', 'An engineer models a bridge with weightless beams and perfectly rigid joints, though no real bridge has them. How is this like a philosopher’s thought experiment?', [
        ['Both idealise a situation to isolate the factor being tested', 'Correct: idealisation is a tool in both science and philosophy.'],
        ['Both are useless until built', 'Idealised models give real insight before anything is built.'],
        ['Both prove their conclusions with certainty', 'Both can be challenged if the idealisation leaves out something that matters.'],
        ['Neither has anything to do with reality', 'Both aim to reveal something about real cases.'],
      ], 'Galileo’s falling-bodies argument and Einstein’s light-beam chase were thought experiments too.', 'Idealisation', 2),
      mc('interpretation', 'Most people say diverting the trolley to kill one instead of five is allowed, but pushing a man off a bridge to stop it is not. What does this pair of reactions suggest?', [
        ['That something besides the number of deaths matters to our moral judgements', 'Correct: the outcomes are the same (one dies, five live), yet verdicts differ.'],
        ['That people cannot count', 'Both cases have the same numbers; the difference is deliberate.'],
        ['That trolley problems are fallacies', 'They are tools for isolating morally relevant features.'],
        ['That consequences never matter', 'Most people do think saving five matters, in the first case.'],
      ], 'Contrasting cases that differ in one feature (using a person as a means, physical contact) reveal what our concepts track.', 'Reading intuitions'),
    ],
    refs: [sep('Thought Experiments'), sep('Necessary and Sufficient Conditions')],
  },

  /* ---------------- Unit 2: Ancient Philosophy ---------------- */
  {
    id: 'phil-u2-2-1',
    title: 'The Presocratics',
    core: `The first Greek philosophers, living on the coasts of Ionia (now western Turkey) and in southern Italy from about 600 BCE, are called **Presocratics**. They broke with myth by looking for natural explanations, and asked: what is the **arche**, the basic stuff or principle, of everything? Mostly only fragments of their works survive, quoted by later writers.

**Lives and views**
- **Thales of Miletus** (c. 624–546 BCE, Miletus, near today’s Söke, Aydın). Often called the first philosopher. Said the arche is **water**. Reportedly predicted a solar eclipse (585 BCE).
- **Anaximander** (c. 610–546 BCE, Miletus). The arche is the **apeiron**, “the boundless”, an indefinite stuff from which opposites (hot/cold, wet/dry) separate.
- **Anaximenes** (c. 586–526 BCE, Miletus). The arche is **air**, which becomes fire when thinned and water, then earth, when condensed: a mechanism, not just a substance.
- **Pythagoras** (c. 570–495 BCE, Samos, then Croton in Italy). Founded a religious community; taught the transmigration of souls and that **number** is the key to reality (musical ratios).
- **Heraclitus** (c. 535–475 BCE, Ephesus, near Selçuk). Everything is in **flux**: “you cannot step into the same river twice”. Change is governed by a rational order, the **logos**; fire is its symbol.
- **Parmenides** (c. 515–450 BCE, Elea, Italy). Argued that change is impossible: what is not cannot be, so nothing comes from nothing; reality is one, unchanging and eternal. The senses deceive. His pupil **Zeno** defended him with paradoxes (Achilles and the tortoise).
- **Empedocles** (c. 494–434 BCE, Sicily). Four **elements** (earth, water, air, fire) mixed and separated by **Love** and **Strife**.
- **Democritus** (c. 460–370 BCE, Abdera) and his teacher **Leucippus**. Everything is **atoms** (*atomos*, “uncuttable”) moving in the **void**. Colours and tastes exist only “by convention”.

The great debate is **Heraclitus versus Parmenides**: is reality change, or is change an illusion? Atomism is a compromise: atoms never change, but their arrangements do.`,
    terms: [
      ['Arche', 'The first principle or basic stuff from which everything comes (Greek “beginning, origin”).'],
      ['Logos', 'For Heraclitus, the rational principle that orders the constant change of the world; later also “reason” or “word”.'],
      ['Monism', 'The view that reality is ultimately one thing or one kind of thing (Parmenides).'],
      ['Atomism', 'The view that everything consists of indivisible particles moving in empty space (Leucippus, Democritus).'],
    ],
    example: {
      title: 'Why water?',
      q: 'Aristotle guessed why Thales chose water. What reasons could Thales have had, and what makes this philosophy rather than myth?',
      a: 'Water is needed by all life, seeds are moist, and water appears as solid, liquid and vapour, so it could plausibly turn into everything. It is philosophy because it explains nature by **nature**, with reasons that can be argued with, not by the will of gods. Anaximander did argue with it: if everything were water, how could fire exist?',
    },
    pitfall: ['Democritus discovered the atoms of modern chemistry.', 'His atoms were an argument, not an observation: matter cannot be divided forever. Modern atoms are divisible (protons, neutrons, electrons) and were found by experiment in the 1800s–1900s. The word and the idea of tiny building blocks are what survive.'],
    checks: [
      {
        p: 'Which Presocratic said that change is an illusion?',
        hint: 'He argued from “what is not cannot be”.',
        choices: ['Parmenides', 'Heraclitus', 'Thales', 'Democritus'],
        correct: 0,
        why: 'Parmenides: reality is one and unchanging. Heraclitus held the opposite.',
      },
    ],
    qs: [
      mc('concept', 'What question did the Presocratics share?', [
        ['What is the basic stuff or principle (arche) of everything?', 'Correct.'],
        ['How should a city be governed?', 'That became central only with Plato and Aristotle.'],
        ['Does God exist?', 'They discussed the divine, but their unifying question was the arche.'],
        ['What is a valid argument?', 'Logic was systematised later by Aristotle.'],
      ], 'They sought natural first principles in place of mythological explanation.', 'The Presocratic project', 1),
      mc('application', '“No man ever steps in the same river twice, for it is not the same river and he is not the same man.” Who said this, and what view does it express?', [
        ['Heraclitus: everything is in constant flux', 'Correct.'],
        ['Parmenides: change is impossible', 'Parmenides denied change.'],
        ['Democritus: everything is atoms', 'Atomism is about what things are made of.'],
        ['Pythagoras: everything is number', 'Pythagoras stressed number and harmony.'],
      ], 'Heraclitus: flux, ordered by the logos.', 'Heraclitus'),
      mc('transfer', 'A modern physicist says, “Everything is made of a few kinds of elementary particles obeying a few laws.” Which Presocratic idea does this most resemble, and how does it differ?', [
        ['Atomism; but today the particles are found by experiment and are not “uncuttable” atoms', 'Correct.'],
        ['Thales’ water; both claim one stuff', 'Physics has many particle types, not one substance.'],
        ['Parmenides; both deny change', 'Physics describes change constantly.'],
        ['Heraclitus; both deny any stable order', 'Heraclitus had the logos; physics has laws.'],
      ], 'The atomists’ explanatory strategy (simple parts, laws of motion) survives; their method (pure argument) was replaced by experiment.', 'From atomism to physics', 2),
      mc('interpretation', 'Zeno argued that swift Achilles can never overtake a tortoise with a head start, because he must first reach where the tortoise was, by which time it has moved on, forever. What was Zeno trying to show?', [
        ['That motion, as the senses show it, leads to contradiction, supporting Parmenides', 'Correct: the paradoxes defend his teacher’s claim that change is illusion.'],
        ['That tortoises are faster than people', 'Zeno knew Achilles wins in practice.'],
        ['That infinity is meaningless', 'The paradox uses infinite division; calculus later showed the infinite sum is finite.'],
        ['That atoms exist', 'Zeno was not an atomist.'],
      ], 'The resolution came with limits and convergent series (Calculus BC Unit 10): infinitely many steps can take finite time.', 'Zeno’s paradoxes'),
    ],
    refs: [sep('Presocratic Philosophy'), sep('Heraclitus'), sep('Parmenides'), sep('Ancient Atomism')],
  },
  {
    id: 'phil-u2-2-2',
    title: 'Socrates and the Sophists',
    core: `In fifth-century BCE Athens, democracy rewarded people who could speak persuasively in the Assembly and the law courts. Travelling teachers called **Sophists** charged fees to teach rhetoric and success.

**The Sophists**
- **Protagoras** (c. 490–420 BCE, Abdera): “**Man is the measure of all things**”: truth is relative to the perceiver. An early relativist.
- **Gorgias** (c. 483–375 BCE, Sicily): master of rhetoric; argued, perhaps as a showpiece, that nothing exists, and if it did it could not be known or communicated.
- Many Sophists contrasted **nature** (*physis*) with **convention** (*nomos*): laws and morals are human conventions.

**Socrates** (469–399 BCE, Athens). Son of a stonemason and a midwife; fought as a hoplite; wrote nothing. We know him through **Plato**, **Xenophon** and Aristophanes’ comic play *Clouds*. He questioned citizens in the marketplace about courage, piety and justice, and showed their definitions failed. In 399 BCE he was tried for **impiety and corrupting the youth**, refused to flee, and was executed by drinking hemlock.

**His key ideas**
- The **Socratic method** (*elenchus*): ask for a definition, draw out consequences, find a contradiction, revise. The aim is truth, not victory.
- **Socratic ignorance**: the Delphic oracle said no one was wiser than Socrates; he concluded his wisdom was knowing that he did not know.
- “**The unexamined life is not worth living**” (*Apology* 38a).
- **Virtue is knowledge**: no one does wrong willingly; wrongdoing comes from ignorance of the good. Hence weakness of will (*akrasia*) is impossible.
- It is better to **suffer** injustice than to **do** it, because doing it harms your soul.

Unlike the Sophists, Socrates took no fees and believed there is a truth about justice to be found.`,
    terms: [
      ['Elenchus', 'Socratic cross-examination: testing someone’s claim by drawing out contradictions in what they believe.'],
      ['Socratic irony', 'Socrates’ pose of ignorance while questioning others, which exposes their pretended knowledge.'],
      ['Relativism', 'The view that truth or rightness depends on the person or culture (Protagoras).'],
      ['Akrasia', 'Weakness of will: knowingly acting against one’s best judgement. Socrates denied it was possible.'],
    ],
    example: {
      title: 'Euthyphro’s dilemma',
      q: 'In Plato’s *Euthyphro*, Socrates asks: is something pious because the gods love it, or do the gods love it because it is pious? Why is either answer a problem for Euthyphro?',
      a: 'If pious **because** the gods love it, piety is arbitrary: the gods could love cruelty. If the gods love it **because** it is pious, piety has a nature independent of the gods, and Euthyphro has not said what it is. The dilemma is still used against divine-command ethics (7.4).',
    },
    pitfall: ['Socrates claimed to know nothing at all.', 'He claimed not to know the answers to big ethical questions (what is justice?), while holding some firm convictions, e.g. that doing injustice is worse than suffering it. His “ignorance” is awareness of the limits of his knowledge.'],
    checks: [
      {
        p: 'Who said “Man is the measure of all things”?',
        hint: 'A Sophist, an early relativist.',
        choices: ['Protagoras', 'Socrates', 'Gorgias', 'Plato'],
        correct: 0,
        why: 'Protagoras: truth is relative to the person who perceives.',
      },
    ],
    qs: [
      mc('concept', 'Why did Socrates believe no one does wrong willingly?', [
        ['Because virtue is knowledge, so wrongdoing comes from ignorance of what is truly good', 'Correct.'],
        ['Because people have no free will', 'He was not a determinist.'],
        ['Because the gods force people to act', 'His view was about knowledge, not divine control.'],
        ['Because laws are mere conventions', 'That is a Sophist theme.'],
      ], 'Socratic intellectualism: anyone who really knew the good would do it.', 'Virtue is knowledge', 1),
      mc('application', 'A teacher asks “What is courage?”, a student says “standing firm in battle”, and the teacher asks whether a strategic retreat can be courageous. What method is this?', [
        ['The Socratic method: testing a definition with a counterexample', 'Correct: this is from Plato’s *Laches*.'],
        ['Sophistic rhetoric', 'Rhetoric aims to persuade, not to test.'],
        ['Inductive generalisation', 'No conclusion is drawn from many cases.'],
        ['Ad hominem', 'The student is not attacked.'],
      ], 'Elenchus: definition → counterexample → revision.', 'Socratic method'),
      mc('transfer', 'A student on a forum says, “Your moral view is true for you, mine is true for me, so there’s nothing to argue about.” Which ancient debate does this repeat?', [
        ['Protagoras’ relativism against Socrates’ search for a truth about justice', 'Correct.'],
        ['Heraclitus against Parmenides', 'That is about change, not truth.'],
        ['Plato against Aristotle on Forms', 'That is about universals.'],
        ['Epicurus against the Stoics', 'That is about how to live.'],
      ], 'Socrates’ reply: if every view is true for its holder, “relativism is false” is true for the non-relativist, and nobody could ever be mistaken or learn.', 'Relativism', 2),
      mc('interpretation', 'Socrates could have escaped from prison but stayed, saying he had agreed to live by Athens’ laws. What does this suggest about his ethics?', [
        ['He held that doing wrong (breaking an agreement) is worse than suffering wrong (unjust death)', 'Correct: this is the argument of Plato’s *Crito*.'],
        ['He wanted to die', 'His reason was principle, not despair.'],
        ['He thought the verdict was just', 'He thought it unjust, but escaping would itself be unjust.'],
        ['He was a relativist about law', 'He took his commitment as binding.'],
      ], 'The *Crito* is an early social-contract argument for obeying the law (compare 4.4).', 'Socrates on law'),
    ],
    refs: [sep('Socrates'), sep('The Sophists'), iep('Protagoras')],
  },
  {
    id: 'phil-u2-2-3',
    title: 'Plato',
    core: `**Plato** (c. 427–347 BCE, Athens). From an aristocratic family; Socrates’ most famous student. After Socrates’ execution he travelled (Egypt, Italy, Sicily, where he tried and failed to make the tyrant of Syracuse a philosopher-king). Around 387 BCE he founded the **Academy**, the first school of higher learning in Europe, which lasted (in some form) until 529 CE. He wrote about 35 **dialogues**, almost all with Socrates as the main speaker: *Apology*, *Euthyphro*, *Meno*, *Phaedo*, *Symposium*, *Republic*, *Theaetetus*, *Timaeus*.

**The theory of Forms.** Beyond the changing physical world is a world of perfect, eternal, unchanging **Forms** (or Ideas): Beauty itself, Justice itself, the Circle itself. Particular things are beautiful or circular only by **participating** in the Forms, imperfectly. The highest is the **Form of the Good**, which makes the others knowable, as the Sun makes things visible.

**The Allegory of the Cave** (*Republic* VII). Prisoners chained since birth see only shadows of objects on a wall and take them for reality. One prisoner is freed, climbs out, is dazzled by the Sun, and finally sees real things. He returns to free the others, who ridicule him. The cave is the world of the senses; the outside is the world of Forms; the Sun is the Good; the climb is education.

**Knowledge as recollection** (*Meno*). Socrates leads a slave boy to a geometry result by questions alone, so the knowledge was already in him: the soul knew the Forms before birth and **recollects** them.

**The tripartite soul and the just city** (*Republic*). The soul has **reason**, **spirit** and **appetite**; the city has rulers, guardians and producers. **Justice** is each part doing its own job, with reason ruling. The ideal city is ruled by **philosopher-kings**, who know the Good.

Plato is a **rationalist** (knowledge comes from reason, not the senses) and a **realist about universals** (the Forms exist independently). Whitehead said the European tradition is “a series of footnotes to Plato”.`,
    figures: [['cave-allegory', 'Plate III. The Allegory of the Cave: chained prisoners watch shadows cast by a fire; outside, the Sun stands for the Form of the Good.']],
    terms: [
      ['Form (Idea)', 'For Plato, a perfect, eternal, non-physical pattern (Beauty itself, Justice itself) that particular things imitate or participate in.'],
      ['Recollection (anamnesis)', 'Plato’s theory that learning is remembering what the soul knew of the Forms before birth.'],
      ['Philosopher-king', 'The ruler of Plato’s ideal city, fit to rule because he or she knows the Good.'],
      ['Dualism (Platonic)', 'The division between the sensible world of change and the intelligible world of Forms; also between soul and body.'],
    ],
    example: {
      title: 'No perfect circle',
      q: 'No circle you draw is perfectly round, yet geometry proves exact truths about circles. How does Plato use this?',
      a: 'Geometry is about something no senses ever show: the perfect circle. So there must be an object of knowledge beyond the physical world (the **Form** of the Circle), known by **reason**. Drawn circles only approximate it. This is one of the strongest motivations for the theory of Forms.',
    },
    pitfall: ['Platonic “Ideas” are thoughts in someone’s mind.', 'Plato’s Forms are mind-independent and more real than physical things; they would exist even if no one thought of them. “Idea” translates Greek *idea*, “look, form”, not a mental idea.'],
    extension: ['The Third Man', 'In *Parmenides*, Plato criticises his own theory: if large things are large by sharing in the Form of Largeness, and the Form is itself large, we need another Form to explain what they share, and so on forever. Aristotle pressed the same “Third Man” regress.'],
    checks: [
      {
        p: 'In the Allegory of the Cave, what do the shadows on the wall stand for?',
        hint: 'What the prisoners mistake for reality.',
        choices: ['The world as known by the senses', 'The Forms', 'The Form of the Good', 'The philosopher-kings'],
        correct: 0,
        why: 'Shadows are the appearances of the sensible world; the real things outside are the Forms.',
      },
    ],
    qs: [
      mc('concept', 'According to Plato, what makes a particular thing beautiful?', [
        ['Its participation in the Form of Beauty', 'Correct.'],
        ['The opinion of whoever looks at it', 'That is the relativism Plato rejected.'],
        ['Its arrangement of atoms', 'That is Democritus’ view of nature.'],
        ['Its function, as Aristotle would say', 'Function is Aristotle’s key concept.'],
      ], 'Particulars have properties by sharing, imperfectly, in the Forms.', 'Theory of Forms', 1),
      mc('application', 'In the *Meno*, an untaught slave boy reaches a geometry result by answering questions. What does Plato conclude?', [
        ['The knowledge was already in his soul and was recollected', 'Correct: anamnesis.'],
        ['Socrates secretly taught him', 'Plato presents only questions.'],
        ['The boy learned it by observing squares', 'The point is that the senses were not the source.'],
        ['Geometry is a convention', 'Plato took geometry as a paradigm of objective knowledge.'],
      ], 'Recollection: the soul knew the Forms before birth.', 'Recollection'),
      mc('transfer', 'A modern mathematician says, “I didn’t invent the prime numbers; I discovered facts about them that were true before anyone thought of them.” This is a version of…', [
        ['Mathematical Platonism', 'Correct: mathematical objects exist independently of minds.'],
        ['Empiricism', 'Empiricists ground knowledge in experience.'],
        ['Relativism', 'The claim is that the facts hold for everyone.'],
        ['Nominalism', 'Nominalists deny abstract objects exist.'],
      ], 'Platonism remains a live view in the philosophy of mathematics.', 'Platonism today', 2),
      mc('interpretation', 'When the freed prisoner returns to the cave, the others mock him and would kill him if they could. What does Plato likely have in mind?', [
        ['The trial and execution of Socrates', 'Correct: the philosopher who tried to free Athens from illusion was killed by it.'],
        ['A war between Athens and Sparta', 'The allegory concerns education, not war.'],
        ['The failure of atomism', 'Unrelated.'],
        ['That philosophers should stay out of politics', 'Plato says they must return and rule, however unwelcome.'],
      ], 'The allegory is also political: the philosopher has a duty to return.', 'Reading the Cave'),
    ],
    refs: [sep('Plato'), sep('Plato’s Middle Period Metaphysics and Epistemology'), book('Republic', 'Plato, trans. G. M. A. Grube, rev. C. D. C. Reeve (Hackett, 1992)')],
  },
  {
    id: 'phil-u2-2-4',
    title: 'Aristotle',
    core: `**Aristotle** (384–322 BCE). Born in Stagira, northern Greece, son of a court doctor of Macedon. Studied at Plato’s Academy for twenty years; then spent two years on the island of Lesbos and nearby Assos (in today’s Çanakkale province) doing biology; tutored the young **Alexander the Great**; in 335 BCE founded his own school in Athens, the **Lyceum** (his followers were called *Peripatetics*, “walkers”). He wrote on almost everything: logic, physics, biology, metaphysics, ethics, politics, rhetoric and poetics. Medieval writers called him simply “**the Philosopher**”.

**Against Plato’s Forms.** Forms do not exist apart from things. Every substance is a union of **matter** and **form** (*hylomorphism*): a bronze statue is bronze (matter) shaped (form). Universals exist **in** particulars. Knowledge starts from the senses.

**The four causes.** To explain anything, give four “becauses”, for a statue:
1. **Material** cause: what it is made of (bronze).
2. **Formal** cause: its shape or essence (the design).
3. **Efficient** cause: what made it (the sculptor).
4. **Final** cause: what it is for (to honour a god). Nature, too, acts for ends (**teleology**): teeth are for chewing.

**Logic.** Aristotle invented formal logic: the **syllogism** (“All A are B; all B are C; so all A are C”), and the square of opposition relating “all”, “no”, “some” and “some … not”. His logic ruled for 2,000 years.

**Ethics** (*Nicomachean Ethics*). The highest good is **eudaimonia** (flourishing, living well). A thing’s good is its **function**; the human function is activity of the soul according to **reason**. Virtue is a **mean** between two vices (courage between cowardice and rashness), acquired by **habit**, guided by **practical wisdom** (*phronesis*).

**Politics.** “Man is by nature a political animal”: we flourish only in a community (*polis*).`,
    figures: [['square-of-opposition', 'Plate IV. Aristotle’s square of opposition: the four forms of categorical statement and how their truth values are linked.']],
    terms: [
      ['Hylomorphism', 'Aristotle’s view that every physical substance is a compound of matter and form.'],
      ['Four causes', 'Material, formal, efficient and final: the four kinds of answer to “why?”.'],
      ['Syllogism', 'A deductive argument with two premises and a conclusion, each relating two categories.'],
      ['Eudaimonia', 'Flourishing or living well: activity in accordance with virtue over a complete life.'],
      ['Golden mean', 'Aristotle’s view that each virtue lies between a vice of excess and a vice of deficiency.'],
    ],
    example: {
      title: 'Four causes of an acorn',
      q: 'Give the four causes of an oak tree growing from an acorn.',
      a: 'Material: wood, leaves, sap (and the acorn’s tissue). Formal: the essence or structure of an oak. Efficient: the parent oak that produced the acorn (and the growth processes). Final: the mature, flourishing oak the acorn grows towards. Aristotle uses the acorn to show that nature has ends built in.',
    },
    pitfall: ['Aristotle’s “final cause” means nature has conscious goals.', 'Final causes do not need minds: an acorn does not intend to become an oak. They describe what a process naturally tends towards. Modern biology replaced many of them with natural selection, but “function” talk (the heart is *for* pumping) survives.'],
    checks: [
      {
        p: 'Courage is a mean between which two vices?',
        hint: 'Too little fear and too much fear.',
        choices: ['Cowardice and rashness', 'Pride and humility', 'Greed and generosity', 'Anger and patience'],
        correct: 0,
        why: 'Too much fear is cowardice; too little is rashness (recklessness).',
      },
    ],
    qs: [
      mc('concept', 'How does Aristotle’s view of universals differ from Plato’s?', [
        ['Universals exist only in particular things, not in a separate world of Forms', 'Correct.'],
        ['Aristotle denies universals exist in any way', 'That would be nominalism; Aristotle keeps universals in things.'],
        ['Aristotle thinks Forms are more real than things', 'That is Plato.'],
        ['There is no difference', 'The disagreement is central.'],
      ], 'Moderate realism: form is real but immanent in matter.', 'Aristotle against Plato', 1),
      mc('application', 'What is the final cause of a knife?', [
        ['Cutting', 'Correct: what it is for.'],
        ['Steel', 'That is the material cause.'],
        ['The blacksmith', 'That is the efficient cause.'],
        ['Its shape: a sharp blade and a handle', 'That is the formal cause.'],
      ], 'Final cause = purpose; for artefacts it is plain, and for Aristotle nature has them too.', 'The four causes'),
      mc('transfer', 'A student says: “I’ll become generous by reading about generosity.” What would Aristotle reply?', [
        ['Virtue comes from habit: you become generous by repeatedly doing generous acts', 'Correct: “we become just by doing just acts” (*NE* II.1).'],
        ['Reading is enough because virtue is knowledge', 'That is closer to Socrates.'],
        ['Generosity is innate, so nothing can be done', 'Aristotle says virtues are acquired.'],
        ['Generosity is a vice of excess', 'Generosity is the mean between stinginess and wastefulness.'],
      ], 'Virtues of character are like skills: built by practice.', 'Habituation', 2),
      mc('interpretation', '“All Greeks are mortal. Some philosophers are Greeks. So some philosophers are mortal.” In Aristotle’s logic, what is this?', [
        ['A valid syllogism', 'Correct: the middle term “Greeks” links the other two.'],
        ['An invalid syllogism', 'It is a valid form (Darii).'],
        ['An inductive argument', 'The conclusion follows necessarily.'],
        ['An equivocation', 'No term changes meaning.'],
      ], 'Aristotle classified which combinations of all/some/no premises yield valid conclusions.', 'Syllogistic logic'),
    ],
    refs: [sep('Aristotle'), sep('Aristotle’s Ethics'), sep('Aristotle’s Logic')],
  },
  {
    id: 'phil-u2-2-5',
    title: 'Hellenistic Schools: Stoics, Epicureans, Sceptics',
    core: `After Alexander’s death (323 BCE) the city-states lost power, and philosophy turned to a practical question: **how can an individual live a good, calm life in an uncertain world?** Three schools answered.

**Stoicism** (Stoa = the painted porch in Athens where it was taught)
- Founded by **Zeno of Citium** (c. 334–262 BCE, Cyprus) around 300 BCE. Later Roman Stoics: **Seneca** (c. 4 BCE–65 CE), adviser to Nero; **Epictetus** (c. 50–135 CE), a former slave from Hierapolis (Pamukkale, Denizli); **Marcus Aurelius** (121–180 CE), emperor, author of the *Meditations*.
- The universe is rational, governed by the **logos** (fate/providence). Live **according to nature**, i.e. reason.
- Virtue is the **only** good; health, wealth and reputation are “indifferents”.
- **The dichotomy of control** (Epictetus): some things are up to us (our judgements, choices), others are not (body, property, other people). Suffering comes from wanting what is not up to us.
- Goal: **apatheia**, freedom from destructive passions (not lack of feeling).

**Epicureanism**
- **Epicurus** (341–270 BCE, Samos) taught in a community called **the Garden**, open to women and slaves. Roman poet **Lucretius** (c. 99–55 BCE) set out the system in *On the Nature of Things*.
- **Hedonism**: pleasure is the good, but the best pleasure is **ataraxia** (tranquillity) and **aponia** (absence of pain). Simple food, friendship and philosophy, not luxury.
- Physics: Democritean **atoms**; the gods exist but do not interfere.
- “**Death is nothing to us**”: when we exist, death is not; when death is, we are not.

**Scepticism**
- **Pyrrho of Elis** (c. 360–270 BCE) and later **Sextus Empiricus** (c. 200 CE). For every argument an equally strong opposite exists, so **suspend judgement** (*epoché*), which brings tranquillity. The Academy itself turned sceptical under Arcesilaus and Carneades.

Also notable: the **Cynics** (Diogenes of Sinope, c. 412–323 BCE, from Sinop on the Black Sea), who lived “like dogs”, mocking convention to show how little we need.`,
    terms: [
      ['Apatheia', 'Stoic freedom from destructive emotions, achieved by correct judgement.'],
      ['Ataraxia', 'Tranquillity, freedom from mental disturbance: the Epicurean (and Sceptic) goal.'],
      ['Dichotomy of control', 'Epictetus’ division of things into what is up to us (our judgements) and what is not.'],
      ['Epoché', 'Sceptical suspension of judgement.'],
    ],
    example: {
      title: 'The missed train',
      q: 'You miss a train because of a delay. How would a Stoic and an Epicurean each advise you?',
      a: 'The **Stoic**: the delay was not up to you; only your judgement of it is. It is not bad in itself, so don’t add the judgement “this is terrible”; do the next right thing. The **Epicurean**: avoid needless distress; take the calmest available pleasure (a coffee with a friend while waiting), since anxiety will not get you there faster.',
    },
    pitfall: ['Epicureans were pleasure-seeking party lovers.', 'The modern “epicure” (gourmet) misleads. Epicurus lived on bread, water and a little cheese, and taught that wanting luxuries causes pain. The highest pleasure is calm.'],
    checks: [
      {
        p: '“Some things are within our power, while others are not.” Which philosopher and school?',
        hint: 'A former slave from Hierapolis.',
        choices: ['Epictetus, Stoicism', 'Epicurus, Epicureanism', 'Pyrrho, Scepticism', 'Diogenes, Cynicism'],
        correct: 0,
        why: 'Opening line of Epictetus’ *Enchiridion*.',
      },
    ],
    qs: [
      mc('concept', 'What did Epicurus mean by pleasure as the highest good?', [
        ['Tranquillity of mind and absence of bodily pain, gained by simple living', 'Correct.'],
        ['As many intense pleasures as possible', 'He warned that chasing intense pleasures brings pain.'],
        ['Virtue, which is the only good', 'That is Stoicism.'],
        ['Suspending judgement', 'That is Scepticism.'],
      ], 'Ataraxia + aponia: a quiet hedonism.', 'Epicurean hedonism', 1),
      mc('application', 'Epicurus argued death is nothing to us. Which reason did he give?', [
        ['Where death is, we are not; with no experience, nothing bad can happen to us', 'Correct.'],
        ['The soul goes to a better place', 'Epicureans held the soul is atoms that scatter at death.'],
        ['Death is decided by fate, so we must accept it', 'Closer to Stoic acceptance.'],
        ['We can never know if death is bad, so suspend judgement', 'That is a Sceptic move.'],
      ], 'Bad = painful experience; death ends experience.', 'Epicurus on death'),
      mc('transfer', 'Cognitive behavioural therapy (CBT) teaches that “it is not events that upset us but our judgements about them”. Which school is this closest to?', [
        ['Stoicism (Epictetus)', 'Correct: Aaron Beck and Albert Ellis, founders of cognitive therapy, cited Epictetus.'],
        ['Epicureanism', 'Epicureans focus on pleasure and simple living.'],
        ['Cynicism', 'Cynics attacked convention.'],
        ['Platonism', 'Plato was not focused on judgements of events.'],
      ], 'Enchiridion 5: “Men are disturbed not by things, but by the views they take of things.”', 'Stoicism today', 2),
      mc('interpretation', 'A Pyrrhonist says, “Honey seems sweet to me, but I do not affirm it is sweet in itself.” What is the sceptic doing?', [
        ['Reporting an appearance while suspending judgement on the reality', 'Correct.'],
        ['Contradicting himself', 'Appearance claims and reality claims are distinct.'],
        ['Saying honey is not sweet', 'He denies nothing; he withholds judgement.'],
        ['Following Plato’s theory of Forms', 'Plato affirms a hidden reality; the sceptic suspends judgement about it.'],
      ], 'Sceptics live by appearances, not beliefs about hidden natures.', 'Pyrrhonian scepticism'),
    ],
    refs: [sep('Stoicism'), sep('Epicurus'), sep('Ancient Skepticism'), sep('Epictetus')],
  },

  /* ---------------- Unit 3: Medieval, Islamic and Renaissance ---------------- */
  {
    id: 'phil-u3-3-1',
    title: 'Augustine and Boethius',
    core: `As the Roman Empire became Christian, philosophers asked how faith relates to Greek reason. The answer for most of the Middle Ages: **faith seeking understanding** (*fides quaerens intellectum*).

**Augustine of Hippo** (354–430 CE). Born in Thagaste (today Souk Ahras, Algeria) to a Christian mother (Monica) and a pagan father. Studied rhetoric in Carthage; was a Manichaean for nine years; taught in Rome and Milan; converted to Christianity in 386 after reading Neoplatonist books and hearing a child sing “take up and read”. Bishop of Hippo from 395. Works: *Confessions* (the first great autobiography), *The City of God*, *On Free Choice of the Will*.
- **Evil is privation**: evil is not a substance but a lack of good, as blindness is a lack of sight. God created only good things.
- **Free will**: moral evil comes from the misuse of free will, not from God.
- **Time**: “What then is time? If no one asks me, I know; if I wish to explain it, I do not know.” Past and future exist only in the mind as memory and expectation.
- **Si fallor, sum**: “if I am mistaken, I exist”, an answer to the sceptics twelve centuries before Descartes.
- **Two cities**: the earthly city (love of self) and the City of God (love of God).
- **Illumination**: we know eternal truths because God illuminates the mind (a Christian version of Plato’s Sun).

**Boethius** (c. 477–524 CE). Roman senator who served the Ostrogoth king Theodoric; translated Aristotle’s logic into Latin, which kept it alive in the West. Accused of treason, he wrote **The Consolation of Philosophy** in prison before his execution: Lady Philosophy visits him and teaches that true happiness is in God, not fortune’s wheel.
- **Foreknowledge and freedom**: if God knows what I will do, am I free? Boethius: God is **eternal**, outside time, and sees all times in one present, as you see someone walking without making them walk.
- Gave the classic definition of a **person**: “an individual substance of a rational nature”.`,
    terms: [
      ['Privation theory of evil', 'Augustine’s view that evil is not a thing but an absence or corruption of good.'],
      ['Faith seeking understanding', 'The medieval programme of using reason to understand what is believed by faith (Anselm’s phrase, Augustine’s idea).'],
      ['Divine foreknowledge', 'God’s knowledge of future events; seems to threaten free will.'],
      ['Eternity (Boethian)', '“The complete and simultaneous possession of endless life”: existing outside time, not for an endless time.'],
    ],
    example: {
      title: 'Does God’s knowledge make me do it?',
      q: 'If God knew yesterday that you would eat soup today, could you have chosen bread? Give Boethius’ answer.',
      a: 'God did not know it “yesterday”: God is outside time and sees your choice as present. Seeing a choice does not cause it, just as your seeing a man walk does not make him walk. So your choice stays free.',
    },
    pitfall: ['Medieval philosophy was just theology.', 'Medieval thinkers did logic, semantics, metaphysics and natural philosophy of great sophistication. They took faith as a starting point, but argued by reason and debated fiercely.'],
    checks: [
      {
        p: 'Augustine says blindness is not a thing but the lack of sight. What view of evil is this?',
        hint: 'Evil as an absence.',
        choices: ['Privation theory', 'Dualism', 'Relativism', 'Atomism'],
        correct: 0,
        why: 'Evil is a privation of good, so God did not create evil as a substance.',
      },
    ],
    qs: [
      mc('concept', 'Where, according to Augustine, does moral evil come from?', [
        ['The misuse of free will by created beings', 'Correct.'],
        ['An evil god equal to the good God', 'That is Manichaean dualism, which Augustine rejected.'],
        ['Matter, which is evil in itself', 'Augustine held all creation is good.'],
        ['Fate', 'He stressed responsibility, not fate.'],
      ], 'Free-will defence: God allows free creatures, who can turn away from the good.', 'Augustine on evil', 1),
      mc('application', 'Boethius wrote *The Consolation of Philosophy*. In what circumstances?', [
        ['In prison, awaiting execution for alleged treason', 'Correct.'],
        ['As bishop of Hippo', 'That was Augustine.'],
        ['As a monk in a desert', 'He was a Roman senator and official.'],
        ['As teacher at the Academy', 'The Academy was in Athens and he was Roman.'],
      ], 'The book shows philosophy consoling a man who lost everything.', 'Boethius'),
      mc('transfer', 'A friend says: “If an AI can predict perfectly what I’ll buy tomorrow, my choice isn’t free.” How might a Boethian reply?', [
        ['Knowing or predicting what someone will do does not by itself cause the action', 'Correct: knowledge follows the event, it does not produce it.'],
        ['The AI must be wrong', 'The reply does not depend on the prediction failing.'],
        ['Free will is an illusion anyway', 'Boethius defends freedom.'],
        ['Only God can predict, so the AI is impossible', 'Boethius’ point concerns knowledge and causation, not who knows.'],
      ], 'The worry is whether prediction requires determinism; Boethius separates knowing from causing (see 6.2).', 'Foreknowledge and freedom', 2),
      mc('interpretation', 'Augustine wrote “if I am mistaken, I exist”. Why is this notable for the history of philosophy?', [
        ['It anticipates Descartes’ “I think, therefore I am” as an answer to scepticism', 'Correct.'],
        ['It proves God exists', 'It proves only the existence of the doubter.'],
        ['It shows Augustine was a sceptic', 'He was arguing against the sceptics.'],
        ['It introduced the problem of evil', 'Unrelated.'],
      ], 'Even being deceived requires someone to be deceived.', 'Augustine and the cogito'),
    ],
    refs: [sep('Saint Augustine'), sep('Anicius Manlius Severinus Boethius'), sep('The Concept of Evil')],
  },
  {
    id: 'phil-u3-3-2',
    title: 'Philosophy in the Islamic World',
    core: `From the 8th century, Greek works were translated into Arabic, many at the **House of Wisdom** in Baghdad. Philosophers writing in Arabic (*falsafa*) developed Aristotle and Neoplatonism, and their works, translated into Latin in the 12th century, reshaped European thought.

**Lives and views**
- **al-Kindi** (c. 801–873, Kufa/Baghdad). “The philosopher of the Arabs.” Argued philosophy and revelation agree; argued the world had a beginning in time.
- **al-Farabi** (c. 870–950, born in Fārāb in Central Asia, worked in Baghdad and Damascus). Called “**the Second Teacher**” (after Aristotle). Logic, music theory, and *The Virtuous City*, a Platonic political philosophy with a philosopher-prophet ruler.
- **Ibn Sina / Avicenna** (980–1037, born near Bukhara). Physician and philosopher; his *Canon of Medicine* was a standard textbook in Europe for 500 years. Key ideas:
  - **Essence and existence** are distinct: knowing what a triangle is does not tell you whether one exists.
  - **Proof of the Truthful**: contingent things need a cause; the chain must end in a **Necessary Existent** whose essence is to exist (God).
  - **The Flying Man**: a man created in mid-air, blindfolded, limbs apart, touching nothing, would still know he exists, so the self is not the body.
- **al-Ghazali** (1058–1111, Tus, Persia). Taught at the Nizamiyya in Baghdad; left after a spiritual crisis and turned to Sufism. *The Incoherence of the Philosophers* attacked Avicenna on the eternity of the world and on **causation**: we see fire followed by burning cotton, never a necessary connection; God is the real cause (**occasionalism**). Compare Hume, 700 years later.
- **Ibn Rushd / Averroes** (1126–1198, Córdoba, Spain). Judge and physician; wrote commentaries on Aristotle so careful that Latin scholars called him “**the Commentator**”. Replied to Ghazali with *The Incoherence of the Incoherence*, and argued in *The Decisive Treatise* that the Qur’an commands philosophical study: truth does not contradict truth.
- **Ibn Khaldun** (1332–1406, Tunis). *Muqaddimah*: a theory of history and society built on **asabiyya** (group solidarity), often called a founding work of sociology.
- In the Jewish tradition, **Maimonides** (1138–1204, Córdoba/Cairo), *Guide for the Perplexed*, reconciled Aristotle with the Torah.`,
    terms: [
      ['Falsafa', 'Philosophy in the Greek tradition practised in the Islamic world.'],
      ['Essence and existence', 'Avicenna’s distinction between what a thing is and that it is.'],
      ['Necessary Existent', 'Avicenna’s term for a being whose existence follows from its essence: God.'],
      ['Occasionalism', 'The view that created things have no real causal power; God causes each effect on the “occasion” of the apparent cause (al-Ghazali).'],
    ],
    example: {
      title: 'The Flying Man',
      q: 'Avicenna imagines a man created fully formed in empty air, unable to see or touch anything, even his own body. What does he conclude, and which later argument does it resemble?',
      a: 'The man would still be aware that he exists, while unaware of having a body, so the self (soul) is something other than the body. It resembles **Descartes’ cogito** and his argument for mind–body dualism (4.1, 6.6).',
    },
    pitfall: ['Islamic philosophers only preserved Greek texts until Europe was ready for them.', 'They transformed them. Avicenna’s essence–existence distinction, Ghazali’s critique of causation and Averroes’ commentaries were original contributions that Latin philosophers argued with for centuries.'],
    checks: [
      {
        p: 'Who was called “the Commentator” in Latin Europe?',
        hint: 'A judge from Córdoba.',
        choices: ['Ibn Rushd (Averroes)', 'Ibn Sina (Avicenna)', 'al-Ghazali', 'al-Kindi'],
        correct: 0,
        why: 'Averroes’ commentaries on Aristotle were the standard guides.',
      },
    ],
    qs: [
      mc('concept', 'What did al-Ghazali argue about fire burning cotton?', [
        ['We observe only that burning follows contact, never a necessary connection; God is the real cause', 'Correct: occasionalism.'],
        ['Fire burns cotton by its essence, necessarily', 'That is the philosophers’ view he attacked.'],
        ['Cotton does not really burn', 'He did not deny the observation.'],
        ['Fire and cotton are made of atoms', 'Not his argument.'],
      ], 'A sceptical analysis of causation, anticipating Hume.', 'Ghazali on causation', 1),
      mc('application', 'Why was al-Farabi called “the Second Teacher”?', [
        ['He was considered the greatest teacher of philosophy after Aristotle', 'Correct.'],
        ['He taught Avicenna directly', 'Avicenna learned from his works, not in person.'],
        ['He was the second caliph', 'He was a philosopher, not a ruler.'],
        ['He wrote the second Arabic dictionary', 'Unrelated.'],
      ], 'Aristotle was “the First Teacher”.', 'al-Farabi'),
      mc('transfer', 'Avicenna said you can know what a unicorn is without knowing whether any exist. Which modern idea does his distinction support?', [
        ['That existence is not part of the definition of a thing', 'Correct: Kant later argued “existence is not a predicate”.'],
        ['That unicorns exist', 'The point is the opposite.'],
        ['That definitions are arbitrary', 'Definitions capture essences.'],
        ['That knowledge comes only from experience', 'Avicenna was not a strict empiricist.'],
      ], 'Essence (what) vs existence (that): used in the cosmological argument and against the ontological argument (6.7).', 'Essence and existence', 2),
      mc('interpretation', 'In *The Decisive Treatise*, Ibn Rushd argued that if philosophy seems to contradict scripture, the scripture should be read allegorically. What principle underlies this?', [
        ['Truth does not contradict truth', 'Correct.'],
        ['Philosophy is always false', 'He defended philosophy.'],
        ['Scripture should be ignored', 'He held scripture true, properly interpreted.'],
        ['Only the uneducated should read scripture', 'He addressed different levels of interpretation, not exclusion.'],
      ], 'Demonstrated truth and revealed truth must agree; apparent conflict calls for interpretation.', 'Faith and reason in Averroes'),
    ],
    refs: [sep('Ibn Sina [Avicenna]'), sep('al-Ghazali'), sep('Ibn Rushd [Averroes]'), sep('al-Farabi'), book('Philosophy in the Islamic World', 'P. Adamson (Oxford University Press, 2016)')],
  },
  {
    id: 'phil-u3-3-3',
    title: 'Aquinas, Scholasticism and Ockham',
    core: `**Scholasticism** is the method of the medieval universities (Paris, Oxford, Bologna, from c. 1200): pose a question, list objections, cite authorities, give an answer, reply to each objection. It prized precise distinctions and logic.

**Anselm of Canterbury** (1033–1109, born in Aosta, Italy; Archbishop of Canterbury). Gave the **ontological argument** (*Proslogion*): God is “that than which nothing greater can be conceived”; a being that exists in reality is greater than one that exists only in the mind; so God exists in reality. The monk **Gaunilo** replied with a perfect island.

**Thomas Aquinas** (1225–1274). Born at Roccasecca, near Naples, to a noble family that locked him up for a year to stop him joining the Dominicans. Studied under Albert the Great; taught in Paris. His *Summa Theologiae* tried to join Aristotle (via Averroes) and Christianity. Canonised 1323.
- **Faith and reason**: they cannot conflict. Some truths (God exists) can be known by reason; others (the Trinity) only by revelation.
- **The Five Ways**: five arguments that God exists, from (1) motion, (2) efficient causes, (3) contingency, (4) degrees of perfection, (5) design (order in nature). The first three are **cosmological arguments**.
- **Natural law**: moral law is part of the rational order of nature; its first precept is “good is to be done and evil avoided”.
- **Double effect**: an act with a good and a bad effect may be allowed if the bad effect is not intended (used in 7.5).

**The problem of universals.** Are “humanity” or “redness” real things? **Realists** (after Plato) said yes; **moderate realists** (Aquinas, after Aristotle) said they exist in things and in the mind; **nominalists** said only individual things exist and universals are names or concepts.

**William of Ockham** (c. 1287–1347, Ockham, Surrey). Franciscan; summoned to the papal court at Avignon for heresy; fled to the Emperor in Munich. A **nominalist**. **Ockham’s razor**: “entities should not be multiplied beyond necessity”: prefer the simpler explanation. Also **Duns Scotus** (c. 1266–1308), the “Subtle Doctor”, with *haecceity*, “this-ness”.`,
    terms: [
      ['Scholasticism', 'The method and philosophy of the medieval universities: disputation, logical distinction and reconciling authorities.'],
      ['Ontological argument', 'An argument that God exists from the concept of God alone (Anselm, later Descartes).'],
      ['Cosmological argument', 'An argument from the existence of the world, change or causation to a first cause or necessary being.'],
      ['Nominalism', 'The view that only particular things exist; universals are just names or concepts.'],
      ['Ockham’s razor', 'The principle of parsimony: do not assume more entities than are needed to explain something.'],
    ],
    example: {
      title: 'Using the razor',
      q: 'Lights flicker in an old house. Hypothesis A: a loose wire. Hypothesis B: a ghost who flickers lights and leaves no other trace. Both explain the flicker. What does Ockham’s razor say?',
      a: 'Prefer A: it explains the evidence without adding a new kind of entity. The razor does not prove B false; it says that, with equal explanatory power, the simpler theory is the better bet.',
    },
    pitfall: ['Ockham’s razor says the simplest explanation is always true.', 'It is a rule for choosing between theories that explain the evidence **equally well**. If a more complex theory explains more, it can win (relativity is more complex than Newton, and better).'],
    checks: [
      {
        p: 'Which of Aquinas’s Five Ways argues from order and purpose in nature?',
        hint: 'Arrows fly to a target because an archer aims them.',
        choices: ['The fifth way (design)', 'The first way (motion)', 'The third way (contingency)', 'The fourth way (degrees)'],
        correct: 0,
        why: 'The fifth way: things without minds act for ends, so something intelligent directs them.',
      },
    ],
    qs: [
      mc('concept', 'What did nominalists say about universals such as “redness”?', [
        ['Only individual red things exist; “redness” is a name or concept', 'Correct.'],
        ['Redness exists in a separate world of Forms', 'That is Platonic realism.'],
        ['Redness exists in red things and in the mind', 'That is moderate realism (Aquinas).'],
        ['Nothing is really red', 'Nominalists do not deny that things are red.'],
      ], 'Nominalism: universals are not things.', 'Problem of universals', 1),
      mc('application', 'Gaunilo said that by Anselm’s reasoning a perfect island must exist. What kind of objection is this?', [
        ['A parallel argument: same form, absurd conclusion', 'Correct: if the form proves the island, the form is flawed.'],
        ['An ad hominem against Anselm', 'It targets the argument.'],
        ['An empirical disproof of God', 'It is purely logical.'],
        ['A straw man', 'It copies the argument faithfully.'],
      ], 'Refuting by logical analogy. Anselm replied that the argument works only for a necessarily greatest being.', 'Ontological argument'),
      mc('transfer', 'Two models predict a disease outbreak equally well. One uses 3 variables, the other 40. A data scientist picks the first. Which medieval principle is she using?', [
        ['Ockham’s razor (parsimony)', 'Correct: overfitting with many parameters is the modern danger the razor guards against.'],
        ['The principle of double effect', 'That is about intended vs foreseen effects.'],
        ['Natural law', 'That is a theory of morality.'],
        ['Faith seeking understanding', 'Unrelated.'],
      ], 'In statistics, simpler models generalise better when fit is equal.', 'Parsimony', 2),
      mc('interpretation', 'A doctor gives a dying patient enough painkiller to relieve agony, foreseeing it may shorten life but not intending that. Which principle would Aquinas use to judge this?', [
        ['Double effect: the bad effect is foreseen, not intended, and proportionate to the good', 'Correct.'],
        ['Ockham’s razor', 'That is about explanations.'],
        ['The ontological argument', 'That is about God.'],
        ['The Five Ways', 'Those prove God’s existence.'],
      ], 'Double effect separates what you aim at from side effects you accept.', 'Double effect'),
    ],
    refs: [sep('Thomas Aquinas'), sep('William of Ockham'), sep('Ontological Arguments'), sep('The Medieval Problem of Universals')],
  },
  {
    id: 'phil-u3-3-4',
    title: 'Renaissance Humanism: Machiavelli and Montaigne',
    core: `The **Renaissance** (c. 1350–1600) revived the study of Greek and Latin classics. **Humanism** put human beings, their dignity and their abilities, at the centre, and favoured eloquence, history and ethics over scholastic logic.

- **Petrarch** (1304–1374): the “father of humanism”, who hunted for lost Latin manuscripts.
- **Pico della Mirandola** (1463–1494): *Oration on the Dignity of Man*: humans have no fixed place in the order of things and can shape themselves.
- **Erasmus** (c. 1466–1536, Rotterdam): Christian humanist; *In Praise of Folly* satirised the Church’s corruption.

**Niccolò Machiavelli** (1469–1527, Florence). Diplomat for the Florentine republic; after the Medici returned he was tortured and exiled to his farm, where he wrote **The Prince** (1513) and the *Discourses on Livy*.
- Politics should study how people **actually** behave, not how they ought to.
- A ruler must be ready to be “**not good**” when necessary: “it is much safer to be feared than loved, if one cannot be both.”
- **Virtù** (skill, boldness) against **fortuna** (chance). Success is judged by results: keeping the state.
- In the *Discourses* he praises republics: his own preference was liberty, not tyranny.
“Machiavellian” now means cunning and unscrupulous, which oversimplifies him; he founded **political realism**.

**Michel de Montaigne** (1533–1592, near Bordeaux). Magistrate and mayor of Bordeaux; retired to his tower library at 38 and invented the **essay** (*essai*, “attempt”). In the *Essays* he studies himself as an example of humanity.
- Motto: “**Que sais-je?**” (What do I know?), a revival of Pyrrhonian scepticism.
- “Of Cannibals”: Europeans call others barbarous while committing worse cruelties: an early cultural relativism and critique of colonial arrogance.
- To philosophise is to learn how to die; tolerance and modesty about one’s own certainty.`,
    terms: [
      ['Humanism', 'The Renaissance movement that revived classical learning and stressed human dignity, ability and worldly life.'],
      ['Political realism', 'The view that politics should be studied and practised as it is, with power and interests central, rather than by ideal moral rules.'],
      ['Virtù and fortuna', 'For Machiavelli, the ruler’s energy and skill (virtù) against the uncontrollable force of chance (fortuna).'],
      ['Essay', 'Montaigne’s literary form: a personal, exploratory “attempt” at a question.'],
    ],
    example: {
      title: 'Feared or loved?',
      q: 'Machiavelli says it is safer to be feared than loved, but that a prince must avoid being **hated**. Why the distinction?',
      a: 'Love depends on the subjects’ goodwill, which they withdraw when it suits them; fear depends on the prince, who controls punishment. But hatred, provoked above all by seizing people’s property and women, makes subjects conspire. So: fear yes, hatred never.',
    },
    pitfall: ['Machiavelli said “the end justifies the means”.', 'That phrase is not in his works. He does judge actions by their results for the state, and says a prince is judged by outcomes, which is close, but his books are an analysis of power, and he praised republican liberty.'],
    checks: [
      {
        p: '“Que sais-je?” (What do I know?) was the motto of…',
        hint: 'The inventor of the essay.',
        choices: ['Montaigne', 'Machiavelli', 'Erasmus', 'Petrarch'],
        correct: 0,
        why: 'Montaigne’s sceptical motto, engraved on a medal he had struck.',
      },
    ],
    qs: [
      mc('concept', 'What was new about Machiavelli’s approach to politics?', [
        ['He described how rulers actually gain and keep power, separating politics from traditional morality', 'Correct.'],
        ['He defended the divine right of kings', 'He grounded politics in power and skill, not divine right.'],
        ['He designed an ideal state ruled by philosophers', 'That is Plato.'],
        ['He argued for pacifism', 'He thought good arms essential.'],
      ], 'Political realism: the “effectual truth of the matter”.', 'Machiavelli', 1),
      mc('application', 'In “Of Cannibals”, Montaigne compares Brazilian cannibalism with European torture of the living. What point does he make?', [
        ['Each people calls barbarous whatever is not its own custom, and Europeans may be the worse', 'Correct.'],
        ['Cannibalism is morally right', 'He finds both practices barbaric, but criticises European self-righteousness.'],
        ['Europe should colonise Brazil', 'He criticised conquest.'],
        ['Customs never differ', 'His point depends on differences.'],
      ], 'Early cultural relativism and self-critique.', 'Montaigne'),
      mc('transfer', 'A campaign adviser says: “Voters say they want honesty, but candidates who admit mistakes lose. Study what works, not what should work.” Whose method is this?', [
        ['Machiavelli’s political realism', 'Correct.'],
        ['Plato’s idealism', 'Plato starts from the ideal.'],
        ['Kant’s deontology', 'Kant judges by duty, not results.'],
        ['Montaigne’s scepticism', 'Montaigne doubts certainty; the adviser is confidently strategic.'],
      ], 'Realism looks at effective outcomes; whether that is right is a further ethical question.', 'Political realism', 2),
      mc('interpretation', 'Pico della Mirandola imagines God telling Adam he has no fixed nature and can become beast or angel by his choices. What humanist idea does this express?', [
        ['Human dignity lies in freedom to shape oneself', 'Correct.'],
        ['Humans are fixed by their place in the great chain of being', 'Pico says the opposite.'],
        ['Humans are wholly determined by the stars', 'He attacked astrology elsewhere.'],
        ['Humans are naturally evil', 'His tone is a celebration.'],
      ], 'A theme that returns in Sartre’s “existence precedes essence” (5.4).', 'Humanism and freedom'),
    ],
    refs: [sep('Niccolò Machiavelli'), sep('Michel de Montaigne'), sep('Giovanni Pico della Mirandola')],
  },
];
