import type { NoteSpec } from './build';
import { mc } from './bioQ1';
import { book, sep } from './philKit';

/** Philosophy Units 6–7: reality, knowledge and mind; ethics, politics and aesthetics. */
export const philC: NoteSpec[] = [
  /* ---------------- Unit 6: Reality, Knowledge and Mind ---------------- */
  {
    id: 'phil-u6-6-1',
    title: 'Metaphysics: What Is Real?',
    core: `**Metaphysics** asks about the most basic structure of reality. Its central part, **ontology**, asks what kinds of things exist.

**What is reality made of?**
- **Materialism / physicalism**: only matter (or whatever physics describes) exists. Democritus, Hobbes, most scientists today.
- **Idealism**: reality is fundamentally mental. **Subjective** idealism (Berkeley: objects are ideas in minds); **absolute** idealism (Hegel: reality is Spirit); **transcendental** idealism (Kant: we know only appearances).
- **Dualism**: two basic kinds, mind and matter (Descartes).
- **Neutral monism**: one kind of stuff that is neither mental nor physical (Spinoza in a sense, Russell, William James).

**Realism and anti-realism.** **Realism** about X: X exists and is as it is independently of what we think. **Anti-realism**: X depends on minds, language or practices. You can be a realist about tables but not about moral values, or about electrons but not about numbers.

**Universals and particulars.** Two red apples share something: redness. Is redness a real thing (a **universal**) wholly present in both? **Platonic realism**: universals exist outside space and time. **Aristotelian realism**: only in things. **Nominalism**: only particular things exist; resemblance needs no extra entity (3.3). **Trope theory**: each apple has its own particular redness.

**Other questions of metaphysics**
- **Causation**: what makes one event cause another? (Hume’s regularity view vs powers and counterfactual views.)
- **Time**: is only the present real (**presentism**), or are past, present and future equally real (**eternalism**, the “block universe” suggested by relativity)?
- **Possibility**: what does “it could have been otherwise” mean? **Possible worlds** (Leibniz, David Lewis, Kripke).
- **Composition**: when do several things make up one thing? Is a pile of sand an object?
- **Why is there something rather than nothing?** (Leibniz; Heidegger called it the fundamental question.)`,
    terms: [
      ['Ontology', 'The study of being: what kinds of things exist.'],
      ['Physicalism', 'The view that everything that exists is physical, or depends on the physical.'],
      ['Idealism', 'The view that reality is fundamentally mental or mind-dependent.'],
      ['Realism (metaphysical)', 'The view that some kind of thing exists and has its nature independently of minds.'],
      ['Possible world', 'A complete way things could have been; used to analyse necessity and possibility.'],
    ],
    example: {
      title: 'Necessary and possible',
      q: 'Using possible worlds, explain the difference between “2 + 2 = 4” and “Ankara is Turkey’s capital”.',
      a: '“2 + 2 = 4” is true in **every** possible world: it is **necessary**. “Ankara is the capital” is true in the actual world but false in some possible worlds (Istanbul could have stayed the capital in 1923): it is **contingent**. “Square circles exist” is true in **no** possible world: it is **impossible**.',
    },
    pitfall: ['Metaphysics is about the supernatural or the occult.', 'In bookshops “metaphysics” may mean crystals and spirits, but in philosophy it is the rigorous study of being, time, causation and possibility. Aristotle’s book got the name simply because it came “after the *Physics*” (*meta ta physika*).'],
    checks: [
      {
        p: '“Every event is caused by a prior physical event, and nothing exists but the physical.” This is…',
        hint: 'Only matter.',
        choices: ['Physicalism', 'Idealism', 'Dualism', 'Nominalism'],
        correct: 0,
        why: 'Physicalism (materialism): reality is wholly physical.',
      },
    ],
    qs: [
      mc('concept', 'What does a nominalist say about the redness shared by two apples?', [
        ['There is no extra entity “redness”; there are just two red apples', 'Correct.'],
        ['Redness is a Form outside space and time', 'Platonic realism.'],
        ['Redness is the same universal wholly in both', 'Aristotelian realism.'],
        ['The apples are not really red', 'Nominalists accept the apples are red.'],
      ], 'Nominalism denies universals.', 'Universals', 1),
      mc('application', 'A physicist says relativity shows there is no universal “now”, so past, present and future are equally real. Which view of time is this?', [
        ['Eternalism (block universe)', 'Correct.'],
        ['Presentism', 'Presentism says only the present exists.'],
        ['Idealism', 'Not a view of time as such.'],
        ['Nominalism', 'About universals.'],
      ], 'Relativity of simultaneity is a main argument for eternalism.', 'Metaphysics of time'),
      mc('transfer', 'A mathematician thinks numbers exist; a moral philosopher thinks moral facts do not exist apart from human attitudes. Can one person hold both views?', [
        ['Yes: realism and anti-realism are assessed domain by domain', 'Correct.'],
        ['No: you must be a realist about everything or nothing', 'Positions are local.'],
        ['Only if they are a dualist', 'Unrelated.'],
        ['Only if numbers are physical', 'Realism about numbers is usually about abstract objects.'],
      ], 'Realism is always realism **about** some domain.', 'Local realism', 2),
      mc('interpretation', 'A ship’s parts are slowly replaced; meanwhile someone builds a second ship from the old parts. Which ship is the Ship of Theseus? Which branch of metaphysics is this puzzle about?', [
        ['Identity and persistence through time', 'Correct (see 6.3).'],
        ['Universals', 'This is about one object over time.'],
        ['Causation', 'Not the main issue.'],
        ['Possible worlds', 'Not the main issue.'],
      ], 'What makes a thing the same thing over time?', 'Persistence'),
    ],
    refs: [sep('Metaphysics'), sep('Properties'), sep('Time'), sep('Possible Worlds')],
  },
  {
    id: 'phil-u6-6-2',
    title: 'Free Will and Determinism',
    core: `**Determinism**: every event, including every human choice, is fixed by prior causes and the laws of nature. Given the exact state of the universe at one moment, only one future is possible (Laplace’s demon could predict it all).

**Free will** seems to need that we **could have done otherwise**, or that we are the **source** of our actions, so that we are **morally responsible** for them.

**The main positions**
| Position | Determinism true? | Free will? |
|---|---|---|
| **Hard determinism** | Yes | No (incompatible with determinism) |
| **Libertarianism** (metaphysical, not political) | No | Yes (incompatible with determinism) |
| **Compatibilism** (soft determinism) | Can be | Yes: compatible |

- **Hard determinists** (d’Holbach; some neuroscientists today): we are links in a causal chain. Blame and praise are confused, though punishment may still deter.
- **Libertarians** (Thomas Reid; Roderick Chisholm; Robert Kane): we have **agent causation**, or genuinely undetermined choices. Problem: if a choice is random, it is not under my control either: the **luck objection**.
- **Compatibilists** (Hobbes, Hume, Mill, Daniel Dennett): freedom means acting according to your **own** desires and reasoning without **external** constraint or coercion. A free act is caused, but caused by *you*. Hume: “liberty of spontaneity” versus “liberty of indifference”.

**Key arguments**
- **Consequence argument** (van Inwagen): if determinism is true, our acts follow from the laws and the distant past, which are not up to us; so our acts are not up to us.
- **Frankfurt cases** (1969): a hidden device would make Jones choose X if he were about to choose otherwise, but he chooses X on his own. He could not have done otherwise, yet seems responsible. So maybe responsibility doesn’t need alternative possibilities.
- **Libet experiments** (1983): brain activity (“readiness potential”) precedes the conscious decision to move. Their interpretation is much disputed.
- **Strawson’s reactive attitudes** (1962): resentment, gratitude and forgiveness are part of human life whatever metaphysics says.

Physics: quantum mechanics may be indeterministic, but randomness alone does not obviously give **control**.`,
    terms: [
      ['Determinism', 'The thesis that every event is necessitated by prior events and the laws of nature.'],
      ['Compatibilism', 'The view that free will and moral responsibility are compatible with determinism.'],
      ['Libertarianism (free will)', 'The view that free will exists and is incompatible with determinism, so determinism is false.'],
      ['Hard determinism', 'The view that determinism is true and therefore there is no free will.'],
      ['Principle of alternative possibilities', 'A person is morally responsible only if they could have done otherwise; challenged by Frankfurt cases.'],
    ],
    example: {
      title: 'Locked room',
      q: 'Locke described a man carried, asleep, into a room and locked in. He wakes, finds pleasant company and chooses to stay. Did he stay freely?',
      a: 'He stayed **voluntarily**, according to his own wishes, though he could not have left. A compatibilist says that is enough for a kind of freedom; an incompatibilist says it shows voluntary action is not the same as being able to do otherwise. The case prefigures Frankfurt’s.',
    },
    pitfall: ['Determinism means our choices don’t matter (fatalism).', 'Fatalism says the outcome will happen **whatever** you do. Determinism says the outcome happens **because of** what you do: your deliberation is one of the causes. Choosing to study still raises your grade.'],
    checks: [
      {
        p: 'Which position says free will exists AND determinism may be true?',
        hint: 'They are compatible.',
        choices: ['Compatibilism', 'Hard determinism', 'Libertarianism', 'Fatalism'],
        correct: 0,
        why: 'Compatibilists redefine freedom as acting from one’s own motives without coercion.',
      },
    ],
    qs: [
      mc('concept', 'Hard determinism and libertarianism agree on one thing. What?', [
        ['Free will is incompatible with determinism', 'Correct: both are incompatibilists.'],
        ['Determinism is true', 'Libertarians deny it.'],
        ['Free will exists', 'Hard determinists deny it.'],
        ['Moral responsibility is real', 'Hard determinists deny it.'],
      ], 'They disagree on which half to give up.', 'Positions on free will', 1),
      mc('application', 'For a compatibilist like Hume, which act is NOT free?', [
        ['Handing over your wallet at gunpoint', 'Correct: external coercion.'],
        ['Choosing tea because you prefer it', 'Acting on your own desire.'],
        ['Helping a friend because you care', 'Your own motive.'],
        ['Studying because you want to pass', 'Your own reasoning.'],
      ], 'Coercion and constraint remove compatibilist freedom; causation by your own desires does not.', 'Compatibilist freedom'),
      mc('transfer', 'A court is told a defendant’s brain tumour pressed on areas controlling impulse; once removed, the behaviour stopped. Why might even a compatibilist reduce responsibility here?', [
        ['The act came from a cause that bypassed the person’s own reasoning and values', 'Correct: compatibilists ask whether the action flowed from the agent’s own reasons-responsive capacities.'],
        ['Because every act is caused, so no one is responsible', 'That is hard determinism, which a compatibilist rejects.'],
        ['Because the defendant could have been a libertarian', 'Irrelevant.'],
        ['Because tumours are random', 'Randomness is not the issue.'],
      ], 'A real 2003 case (Burns & Swerdlow). Compatibilists separate “caused” from “caused in the wrong way”.', 'Responsibility and the brain', 2),
      mc('interpretation', 'In a Frankfurt case, Black would force Jones to vote for X if Jones were about to vote otherwise, but Jones votes X on his own. What is the case meant to show?', [
        ['That one can be morally responsible even without being able to do otherwise', 'Correct.'],
        ['That Black is responsible', 'Black never intervenes.'],
        ['That determinism is false', 'The case is neutral on determinism.'],
        ['That Jones is not free', 'The intuition is that Jones acts freely.'],
      ], 'Frankfurt, “Alternate Possibilities and Moral Responsibility” (1969).', 'Frankfurt cases'),
    ],
    refs: [sep('Free Will'), sep('Compatibilism'), sep('Causal Determinism'), sep('Incompatibilist (Nondeterministic) Theories of Free Will')],
  },
  {
    id: 'phil-u6-6-3',
    title: 'Personal Identity',
    core: `What makes you, now, the **same person** as the child in your old photos, though almost every cell and many of your beliefs have changed? This is **diachronic identity** (identity over time).

Distinguish **numerical identity** (one and the same thing) from **qualitative identity** (exactly alike). Identical twins are qualitatively similar but numerically two.

**The ship of Theseus** (Plutarch, then Hobbes): planks are replaced one by one; is it the same ship? And if the old planks are rebuilt into a ship, which is the original?

**Theories**
- **Soul theory**: you are the same person because you have the same immaterial soul (Descartes, many religions). Problem: how could we ever check?
- **Body / animalism**: you are the same human **organism** (Eric Olson). Problem: brain transplants.
- **Brain theory**: you go where your brain goes.
- **Psychological continuity**: you are the same person if connected by **memory**, character and intentions. **Locke**: a person extends “as far back as consciousness can be extended”. His **prince and cobbler**: if the prince’s consciousness entered the cobbler’s body, the person would be the prince.
- **Bundle / no-self**: Hume and the Buddha (8.5): there is no enduring self, only a stream.

**Puzzles for the memory theory**
- **Reid’s brave officer**: as a boy he was flogged; as a young officer he remembers the flogging; as an old general he remembers being an officer but not the flogging. By Locke, general = officer, officer = boy, but general ≠ boy. Identity is transitive, so the theory fails. (Fix: overlapping chains of memory: **continuity**, not direct memory.)
- **Circularity** (Butler): a real memory presupposes it was **me** who had the experience.
- **Fission**: if each half of your brain went into a new body and both had your memories, which is you? Both can’t be (they are two people); neither seems wrong.

**Derek Parfit** (1942–2017) concluded from fission that **identity is not what matters**: what matters is psychological continuity, which can come in degrees. This made him less concerned about his own death.`,
    figures: [['ship-theseus', 'Plate VII. The ship of Theseus: as planks are replaced, a second ship is built from the old ones. Which is the original?']],
    terms: [
      ['Numerical identity', 'Being one and the same thing.'],
      ['Qualitative identity', 'Being exactly alike in properties while possibly being two things.'],
      ['Psychological continuity', 'Overlapping chains of memory, belief, intention and character linking a person over time.'],
      ['Fission', 'A thought experiment in which one person divides into two, each psychologically continuous with the original.'],
    ],
    example: {
      title: 'The teleporter',
      q: 'A teleporter scans you on Earth, destroys your body, and builds an exact copy on Mars from new atoms. The Mars person has your memories and personality. Did you travel, or die?',
      a: 'The psychological continuity theory says you **travelled**: everything psychological continues. The body or animalist view says you **died** and a copy was made. If the machine fails to destroy the original, you would have two people, which pushes many toward Parfit: maybe identity is not what matters, continuity is.',
    },
    pitfall: ['Identical twins are “identical”, so personal identity is about being exactly alike.', 'Twins are **qualitatively** similar but **numerically** two. Personal identity asks about numerical identity: what makes one person the very same one over time.'],
    checks: [
      {
        p: 'Locke’s prince-and-cobbler case supports which theory?',
        hint: 'The person goes where the consciousness goes.',
        choices: ['Psychological continuity (memory)', 'Body theory', 'Soul theory', 'No-self theory'],
        correct: 0,
        why: 'Locke ties personal identity to consciousness and memory, not the body.',
      },
    ],
    qs: [
      mc('concept', 'What problem does Reid’s brave officer case raise for Locke?', [
        ['Memory-based identity breaks transitivity: general = officer, officer = boy, yet general ≠ boy', 'Correct.'],
        ['It shows the soul theory is true', 'It attacks Locke without proving the soul theory.'],
        ['It shows bodies change', 'Not the point.'],
        ['It shows officers are brave', 'Not the point.'],
      ], 'Fix: identity as overlapping chains of continuity.', 'Brave officer', 1),
      mc('application', 'After a stroke, a woman loses all memories of her life but keeps her body and her character. On a strict memory theory, is she the same person?', [
        ['No, since she lacks memory links to her past', 'Correct (on a strict Lockean view); continuity theories may count character too.'],
        ['Yes, on every theory', 'The strict memory theory says no.'],
        ['Yes, because memory is irrelevant on Locke’s view', 'Locke makes memory central.'],
        ['It depends on her soul', 'That is the soul theory.'],
      ], 'Amnesia cases test which psychological links matter.', 'Applying the memory theory'),
      mc('transfer', 'A company replaces every component of a computer server over five years while it keeps running the same service. Engineers call it “the same server”. Which puzzle does this echo, and what are they tracking?', [
        ['The ship of Theseus; they track continuity of function, not of material', 'Correct.'],
        ['The brave officer; they track memory', 'Servers are not persons, though the analogy is close.'],
        ['Gettier; they track justified belief', 'Unrelated.'],
        ['The trolley problem; they track harm', 'Unrelated.'],
      ], 'Identity criteria differ by kind: ships, servers and persons.', 'Persistence of objects', 2),
      mc('interpretation', 'Parfit concluded that in fission “identity is not what matters”. What does he think matters instead?', [
        ['Psychological connectedness and continuity, which can hold to the one-many degree', 'Correct.'],
        ['The soul', 'He rejected soul theory.'],
        ['The body', 'He rejected that too.'],
        ['Nothing at all', 'He thought continuity matters.'],
      ], 'Parfit, *Reasons and Persons* (1984).', 'Parfit'),
    ],
    refs: [sep('Personal Identity'), sep('Locke on Personal Identity'), book('Reasons and Persons', 'D. Parfit (Oxford University Press, 1984)')],
  },
  {
    id: 'phil-u6-6-4',
    title: 'What Is Knowledge?',
    core: `Epistemology distinguishes three kinds of knowing:
- **Propositional knowledge** (knowing **that**): “I know that Ankara is the capital.”
- **Ability knowledge** (knowing **how**): “I know how to swim.”
- **Acquaintance** (knowing **of** or **by** acquaintance): “I know Ayşe.”

Philosophers focus on knowing-that. Since Plato’s *Theaetetus*, the standard answer has been the **tripartite analysis**: S knows that p if and only if
1. **p is true** (you can’t know something false),
2. **S believes p**, and
3. **S is justified** in believing p (it is not a lucky guess).

Knowledge = **justified true belief (JTB)**.

**The Gettier problem.** In a three-page paper (1963), **Edmund Gettier** gave cases of justified true belief that are not knowledge:
- Smith has strong evidence that Jones will get the job and that Jones has ten coins in his pocket, and concludes: “the man who gets the job has ten coins in his pocket.” In fact **Smith** gets the job and, unknown to him, has ten coins. His belief is true and justified, but true **by luck**.
- **The stopped clock** (Russell): you look at a clock that stopped exactly 12 hours ago and read the correct time.
- **Fake barns** (Goldman): driving through a county full of barn façades, you look at the one real barn and believe “that’s a barn”.

**Responses**
- **No false lemmas**: add “not inferred from a false belief”. (Fails for fake barns.)
- **Reliabilism** (Goldman): knowledge is true belief produced by a **reliable process**.
- **Causal theory**: the fact must cause the belief in the right way.
- **Virtue epistemology** (Sosa, Zagzebski): true belief **because of** the knower’s cognitive competence.
- **Infallibilism**: justification must guarantee truth (but then we know very little).
- **Knowledge-first** (Williamson): knowledge cannot be analysed; it is basic.

**Internalism vs externalism**: must the justifying factors be accessible to the believer’s own reflection (internalism), or can they be external facts, like a process’s reliability (externalism)?`,
    figures: [['jtb-venn', 'Plate VIII. The tripartite analysis: knowledge as the overlap of truth, belief and justification. Gettier cases sit inside the overlap yet are not knowledge.']],
    terms: [
      ['Justified true belief', 'The classical analysis of knowledge: a true belief held with adequate justification.'],
      ['Gettier case', 'A case of justified true belief that is intuitively not knowledge, because the truth is a matter of luck.'],
      ['Reliabilism', 'The view that a belief is justified, or knowledge, if produced by a reliable belief-forming process.'],
      ['Internalism / externalism', 'Whether justification depends only on factors accessible to the subject’s reflection, or also on external facts.'],
    ],
    example: {
      title: 'The sheep in the field',
      q: 'You see what looks like a sheep in a field and believe “there is a sheep in the field”. It is a dog in a sheep costume, but a real sheep is behind a rock, out of sight. Is your belief true? Justified? Knowledge?',
      a: '**True** (there is a sheep). **Justified** (it looks exactly like one). Yet not **knowledge**: what made it true has nothing to do with what you saw. A Gettier case (Chisholm’s).',
    },
    pitfall: ['If I feel certain, I know.', 'Certainty is a psychological state. If the belief is false, it is not knowledge however certain you feel; and you can know without feeling certain.'],
    checks: [
      {
        p: 'In the stopped-clock case, which condition of the JTB analysis fails?',
        hint: 'Is the belief true? Do you believe it? Is it justified?',
        choices: ['None: it is a JTB that still isn’t knowledge', 'Truth', 'Belief', 'Justification'],
        correct: 0,
        why: 'That is exactly what makes it a Gettier case: all three conditions are met, yet it is luck.',
      },
    ],
    qs: [
      mc('concept', 'What did Gettier’s 1963 paper show?', [
        ['Justified true belief is not sufficient for knowledge', 'Correct.'],
        ['Knowledge does not require truth', 'Truth is still necessary.'],
        ['Knowledge is impossible', 'That is radical scepticism.'],
        ['Justification is unnecessary', 'He showed it isn’t enough, not that it isn’t needed.'],
      ], 'His cases satisfy all three conditions without knowledge.', 'Gettier problem', 1),
      mc('application', '“I know how to ride a bike” expresses which kind of knowledge?', [
        ['Ability (knowing-how)', 'Correct.'],
        ['Propositional (knowing-that)', 'It is a skill, not a fact.'],
        ['Acquaintance', 'That is knowing people or things directly.'],
        ['A priori knowledge', 'Bike riding is learned by doing.'],
      ], 'Gilbert Ryle (1949) argued knowing-how is not reducible to knowing-that.', 'Kinds of knowledge'),
      mc('transfer', 'A student guesses all answers on a multiple-choice test and scores 100%. A reliabilist says she lacked knowledge. Why?', [
        ['Guessing is not a reliable process, so the true beliefs were luck', 'Correct.'],
        ['Her answers were false', 'They were true.'],
        ['She did not believe her answers', 'She may have.'],
        ['Tests can never measure knowledge', 'Tests can; here the process was unreliable.'],
      ], 'Reliabilism ties knowledge to how the belief was formed.', 'Reliabilism', 2),
      mc('interpretation', 'In fake-barn county, the one real barn you see is a real barn. Why does adding “no false premises” not fix the case?', [
        ['You inferred nothing from a false belief; you just looked, yet it’s still luck', 'Correct.'],
        ['You did use a false premise', 'There is no inference.'],
        ['Your belief is false', 'It is true.'],
        ['You aren’t justified', 'Vision normally justifies.'],
      ], 'Environmental luck is a separate problem; reliabilists and virtue epistemologists handle it differently.', 'Fake barns'),
    ],
    refs: [sep('The Analysis of Knowledge'), sep('Epistemology'), sep('Reliabilist Epistemology')],
  },
  {
    id: 'phil-u6-6-5',
    title: 'Scepticism and the Sources of Knowledge',
    core: `**Sources of knowledge**: perception, memory, testimony (what others tell us), introspection, and reason (intuition and deduction). The old debate is **rationalism** vs **empiricism** (4.1–4.2):
- **Rationalists**: some substantive knowledge is **a priori** (by reason alone) and some concepts are innate.
- **Empiricists**: all concepts, and all knowledge of the world, come from experience; a priori knowledge is only of relations of ideas.

**Scepticism** challenges whether we have knowledge at all.
- **Local** scepticism doubts one area (other minds, the future, morality). **Global** scepticism doubts everything.
- The modern sceptical argument (**brain in a vat**, Putnam 1981; or the evil demon):
  1. If I know I have hands, I know I am not a handless brain in a vat.
  2. I cannot know I am not a brain in a vat (all my experience would be the same).
  3. So I do not know I have hands.

**Replies**
- **Descartes**: find an indubitable foundation (cogito) and rebuild, with God as guarantee (**foundationalism**).
- **G. E. Moore** (“Proof of an External World”, 1939): “Here is one hand, and here is another.” I am more certain I have hands than of any sceptical premise, so run the argument backwards: I know I have hands, so I know I am not a BIV.
- **Contextualism**: “know” has standards that shift with context; in daily life I know; in the philosophy room, standards rise.
- **Externalism / reliabilism**: if my perception is in fact reliable, I know, even if I cannot prove it from the inside.
- **Putnam’s semantic reply**: a brain in a vat could not even think the thought “I am a brain in a vat”, because its word “vat” would refer to images, not real vats.
- **Wittgenstein** (*On Certainty*): some propositions are “hinges” that make doubt possible and cannot themselves be sensibly doubted.

**Structure of justification**: **foundationalism** (basic beliefs support the rest) vs **coherentism** (beliefs justify one another in a web).`,
    terms: [
      ['Scepticism', 'The view that we lack knowledge (in some domain, or globally), or that we should suspend belief.'],
      ['Brain in a vat', 'A modern sceptical scenario: your brain is kept alive and fed computer-generated experience.'],
      ['Foundationalism', 'The view that justified beliefs rest on basic beliefs that need no further justification.'],
      ['Coherentism', 'The view that beliefs are justified by fitting coherently into a whole system of beliefs.'],
      ['Testimony', 'Knowledge gained from what others tell us; most of what we know depends on it.'],
    ],
    example: {
      title: 'Moore’s hands',
      q: 'The sceptic: “If you know you have hands, you know you’re not a BIV; you don’t know you’re not a BIV; so you don’t know you have hands.” How does Moore reply without disputing the logic?',
      a: 'The argument is valid, so either accept its conclusion or reject a premise. Moore says: “I know I have hands” is more certain than “I can’t know I’m not a BIV”. So: I know I have hands; if I know that, I know I’m not a BIV; therefore I know I’m not a BIV. **One person’s modus ponens is another’s modus tollens.**',
    },
    pitfall: ['Sceptics claim we are brains in vats.', 'The sceptic does not say the scenario is **true**, only that we cannot **rule it out**, and that this undermines our claim to know.'],
    checks: [
      {
        p: 'Which view holds that beliefs are justified by fitting into a mutually supporting web?',
        hint: 'Not a pyramid, a web.',
        choices: ['Coherentism', 'Foundationalism', 'Empiricism', 'Reliabilism'],
        correct: 0,
        why: 'Coherentism: justification is a matter of coherence within the whole.',
      },
    ],
    qs: [
      mc('concept', 'What is the difference between local and global scepticism?', [
        ['Local doubts knowledge in one area; global doubts all or nearly all knowledge', 'Correct.'],
        ['Local is ancient; global is modern', 'Both kinds exist in every period.'],
        ['Local is about other people; global about the world', 'Other minds is just one local case.'],
        ['There is no difference', 'The scope differs.'],
      ], 'Scope of the doubt.', 'Varieties of scepticism', 1),
      mc('application', 'You believe the Earth is about 4.5 billion years old because geologists say so. What source of knowledge is this?', [
        ['Testimony', 'Correct.'],
        ['Perception', 'You did not observe it.'],
        ['A priori reason', 'It is empirical.'],
        ['Memory', 'Memory stores it, but the source is testimony.'],
      ], 'Most of our knowledge depends on trusting others; epistemology asks when that trust is justified.', 'Testimony'),
      mc('transfer', 'A deepfake video shows a politician saying something she never said. How does this make an old epistemological problem new?', [
        ['Testimony and perception via video can no longer be trusted by default, so we need other checks on reliability', 'Correct: a practical, local scepticism about recordings.'],
        ['It proves global scepticism', 'It concerns one source, not all.'],
        ['It shows knowledge is impossible', 'Other sources and checks remain.'],
        ['It has nothing to do with knowledge', 'It is about the reliability of evidence.'],
      ], 'Reliabilism helps explain why: the process (video) has become less reliable.', 'Scepticism today', 2),
      mc('interpretation', 'Putnam argues that a brain in a vat could not truly think “I am a brain in a vat”. Why?', [
        ['Its words refer to what causes its experiences (simulated images), not to real brains and vats', 'Correct: semantic externalism.'],
        ['Brains in vats can’t think', 'They can think, in the scenario.'],
        ['Vats don’t exist', 'They do.'],
        ['God would not allow it', 'That is Descartes’ style of reply.'],
      ], 'Meaning depends on causal connection to the world (8.3).', 'Putnam’s reply'),
    ],
    refs: [sep('Skepticism'), sep('Foundationalist Theories of Epistemic Justification'), sep('Epistemological Problems of Testimony')],
  },
  {
    id: 'phil-u6-6-6',
    title: 'Philosophy of Mind',
    core: `**The mind–body problem**: how do mental states (thoughts, feelings, sensations) relate to physical states of the brain and body?

**Main theories**
- **Substance dualism** (Descartes): mind is a non-physical substance. Problem: **interaction** (how does the immaterial move matter? 4.1), and conflict with physics’ “causal closure”.
- **Property dualism**: one substance (the brain) but two kinds of properties, physical and mental; mental properties are not reducible.
- **Behaviourism** (Gilbert Ryle, *The Concept of Mind*, 1949): mental states are dispositions to behave. Ryle called Cartesian dualism “**the ghost in the machine**”, a **category mistake** (like asking to see “the university” after being shown all its colleges). Problem: someone can be in pain and hide it.
- **Identity theory** (Place, Smart, 1950s): mental states **are** brain states, as lightning is electrical discharge. Problem: **multiple realisability**: an octopus or an alien could feel pain with a different brain.
- **Functionalism** (Putnam, Fodor): a mental state is defined by its **causal role**: its inputs, outputs and relations to other states. Pain is whatever is caused by damage and causes avoidance and distress, in any hardware. The dominant view; supports the possibility of AI minds (8.4).
- **Eliminative materialism** (Churchlands): “folk psychology” (beliefs, desires) is a false theory that neuroscience will replace.

**Consciousness: the hard problem** (David Chalmers, 1995). Explaining brain functions (the “easy problems”) does not explain why there is **something it is like** to have experiences: **qualia**.
- **Nagel**, “What Is It Like to Be a Bat?” (1974): science can know everything about echolocation without knowing what it is like for the bat.
- **Jackson’s Mary** (1982): Mary knows every physical fact about colour but has lived in a black-and-white room. On seeing red for the first time, does she learn something? If yes, not all facts are physical.
- **Philosophical zombies**: a being physically identical to you with no experience at all; if conceivable, consciousness is not physical (Chalmers).

**Other minds**: how do I know anyone else has a mind? (Argument from analogy; inference to the best explanation.)`,
    figures: [['mind-body', 'Plate IX. Theories of mind: dualism (two substances), identity theory (one), functionalism (a role that different hardware can fill).']],
    terms: [
      ['Mind–body problem', 'The problem of how mental states relate to physical states.'],
      ['Functionalism', 'The view that mental states are defined by their causal roles, not their material composition.'],
      ['Multiple realisability', 'The idea that the same mental state can be realised by different physical systems.'],
      ['Qualia', 'The subjective, felt qualities of experience: the redness of red, the painfulness of pain.'],
      ['Hard problem of consciousness', 'Chalmers: why and how physical processes give rise to subjective experience at all.'],
    ],
    example: {
      title: 'Mary’s room',
      q: 'Mary, a brilliant neuroscientist, knows everything physical about colour vision but has only ever seen black, white and grey. She is shown a red rose. Does she learn anything new? What follows each way?',
      a: 'If **yes** (she learns what red looks like), then there are facts beyond the physical facts: an argument against physicalism. Physicalists reply she gains a new **ability** (to recognise, imagine red; Lewis, Nemirow) or a new way of knowing an old fact, not a new fact. Jackson himself later changed his mind.',
    },
    pitfall: ['Neuroscience has already solved the mind–body problem.', 'Neuroscience maps correlations between brain states and experiences in great detail, which every theory accepts. Which theory explains **why** they correlate (identity, emergence, dualism) is still disputed: the hard problem.'],
    checks: [
      {
        p: 'Ryle’s “ghost in the machine” mocks which view?',
        hint: 'A non-physical mind inside a body.',
        choices: ['Cartesian substance dualism', 'Functionalism', 'Identity theory', 'Behaviourism'],
        correct: 0,
        why: 'Ryle was a behaviourist critic of Descartes.',
      },
    ],
    qs: [
      mc('concept', 'According to functionalism, what makes a state a pain?', [
        ['Its causal role: caused by damage, causing avoidance and distress', 'Correct.'],
        ['Being a particular nerve fibre firing', 'That is type identity theory.'],
        ['Being a state of an immaterial soul', 'Dualism.'],
        ['Nothing; pain does not exist', 'Eliminativism (and even they rarely say this of pain).'],
      ], 'Role, not material.', 'Functionalism', 1),
      mc('application', 'An octopus seems to feel pain, but its nervous system is very different from ours. Which theory does this most challenge?', [
        ['Type identity theory', 'Correct: if pain = a specific human brain state, the octopus can’t have it.'],
        ['Functionalism', 'Functionalism welcomes this case.'],
        ['Property dualism', 'Not especially challenged.'],
        ['Eliminativism', 'Not the target here.'],
      ], 'Multiple realisability motivated the move from identity theory to functionalism.', 'Multiple realisability'),
      mc('transfer', 'A chatbot describes the “redness of a sunset” beautifully. Does this show it has qualia?', [
        ['No: describing experience is a functional/behavioural ability; whether there is something it is like for it is exactly the hard problem', 'Correct.'],
        ['Yes: description proves experience', 'Behaviour alone doesn’t settle it.'],
        ['Yes, because functionalism is proven', 'Functionalism is a theory, not a proof, and it faces the qualia objection.'],
        ['No, because computers have no hardware', 'They obviously have hardware.'],
      ], 'Behavioural evidence underdetermines inner experience (see 8.4).', 'Qualia and AI', 2),
      mc('interpretation', 'Nagel says we could know everything about bat neurophysiology and still not know what it is like to be a bat. What is his point?', [
        ['Subjective experience has a point of view that objective physical description leaves out', 'Correct.'],
        ['Bats do not have minds', 'He assumes they do.'],
        ['Neuroscience is useless', 'He is pointing to a limit, not dismissing it.'],
        ['Physicalism is proved', 'He challenges reductive physicalism.'],
      ], 'Nagel, “What Is It Like to Be a Bat?” (1974).', 'Nagel’s bat'),
    ],
    refs: [sep('Dualism'), sep('Functionalism'), sep('Qualia: The Knowledge Argument'), sep('Consciousness')],
  },
  {
    id: 'phil-u6-6-7',
    title: 'Philosophy of Religion',
    core: `Philosophy of religion examines religious claims with reason: does God exist, and what follows?

The traditional concept of God (**classical theism**): a being who is **omnipotent** (all-powerful), **omniscient** (all-knowing), **omnibenevolent** (wholly good), eternal and creator. Positions: **theism**, **atheism**, **agnosticism** (we cannot know), **deism** (a creator who does not intervene), **pantheism** (God is everything: Spinoza).

**Arguments for God’s existence**
- **Ontological** (a priori; Anselm, Descartes, 3.3): from the concept of a greatest/perfect being. **Kant’s objection**: “existence is not a predicate”; adding existence to a concept does not add a property.
- **Cosmological** (Aquinas’s first three Ways; **Kalam**, from al-Ghazali and William Lane Craig; Leibniz): everything that begins has a cause; the universe began; so it has a cause. Or: contingent things need a necessary being. Objections: why must the cause be God? Could there be an infinite regress? (Hume, Russell: the universe is “just there”.)
- **Teleological / design** (Aquinas’s Fifth Way; **William Paley**’s watch, 1802): a watch found on a heath implies a watchmaker; nature is more complex. Objections: **Hume’s** *Dialogues* (1779): weak analogy, why one designer?, imperfections; **Darwin** (1859): natural selection explains apparent design. Modern version: **fine-tuning** of physical constants.
- **Moral**: objective moral law requires a lawgiver (Kant postulated God for the highest good).
- **Religious experience** (James, Swinburne).
- **Pascal’s wager**: believing costs little if false and gains infinitely if true. Objections: many gods; belief cannot be chosen; God might not reward calculation.

**The problem of evil**
- **Logical** (Epicurus as reported; J. L. Mackie 1955): an omnipotent, omniscient, wholly good God and evil cannot coexist.
- **Evidential** (William Rowe 1979): a fawn burning slowly in a forest fire, unseen: such pointless suffering makes God unlikely.
- **Theodicies**: **free-will defence** (Augustine; Plantinga’s reply to Mackie, widely thought to defeat the *logical* problem); **soul-making** (Irenaeus, John Hick: a world with challenges builds virtue); evil as **privation** (Augustine); **sceptical theism** (we can’t expect to see God’s reasons).

**Faith and reason**: **fideism** (Kierkegaard: faith beyond reason), **evidentialism** (Clifford), **reformed epistemology** (Plantinga: belief in God can be “properly basic”).`,
    terms: [
      ['Theism / atheism / agnosticism', 'Belief that God exists / belief that God does not exist / the view that we do not or cannot know.'],
      ['Cosmological argument', 'An argument from the existence or beginning of the universe to a first cause or necessary being.'],
      ['Teleological argument', 'An argument from order or apparent design in nature to a designer.'],
      ['Problem of evil', 'The challenge that the existence of evil is incompatible with, or evidence against, an all-powerful, all-knowing, wholly good God.'],
      ['Theodicy', 'An attempt to justify God’s goodness given the existence of evil.'],
    ],
    example: {
      title: 'The logical problem in one line',
      q: 'State the logical problem of evil as an inconsistent set, and say which claim the free-will defence targets.',
      a: '(1) God is omnipotent. (2) God is wholly good. (3) Evil exists. (4) A good being eliminates evil as far as it can. (5) An omnipotent being has no limits. The free-will defence denies (4) in its simple form: a good God might allow evil because a world with **free** creatures who sometimes choose wrongly is better than one with puppets. It explains **moral** evil; **natural** evil (earthquakes) needs further argument.',
    },
    pitfall: ['If the arguments for God fail, atheism is proved.', 'An argument failing shows only that **its** conclusion isn’t established by it. Atheism needs its own arguments (such as the problem of evil), and theists can claim belief without argument (reformed epistemology).'],
    checks: [
      {
        p: 'Paley’s watch argument is which type?',
        hint: 'Complexity implies a maker.',
        choices: ['Teleological (design)', 'Ontological', 'Cosmological', 'Moral'],
        correct: 0,
        why: 'Argument from design, by analogy with artefacts.',
      },
    ],
    qs: [
      mc('concept', 'What was Kant’s main objection to the ontological argument?', [
        ['Existence is not a real predicate: it adds nothing to the concept of a thing', 'Correct.'],
        ['The universe might be infinite', 'That targets cosmological arguments.'],
        ['Evolution explains design', 'That targets design arguments.'],
        ['Evil exists', 'That is the problem of evil.'],
      ], '100 real thalers have the same concept as 100 imagined ones.', 'Ontological argument', 1),
      mc('application', 'The Kalam argument says: whatever begins to exist has a cause; the universe began to exist; so it has a cause. Which modern science is often cited for premise 2?', [
        ['Big Bang cosmology', 'Correct, though whether the Big Bang is an absolute beginning is debated.'],
        ['Evolutionary biology', 'That is cited against design.'],
        ['Quantum entanglement', 'Not the usual source.'],
        ['Plate tectonics', 'Unrelated.'],
      ], 'The Kalam has roots in medieval Islamic theology (kalām).', 'Cosmological argument'),
      mc('transfer', 'An engineer argues that a hospital with challenges and risks trains better doctors than a perfectly safe simulation. Which theodicy does this analogy support?', [
        ['Soul-making (Irenaeus, Hick)', 'Correct: a world with difficulty is needed to develop virtue.'],
        ['Privation theory', 'That says evil is a lack of good.'],
        ['Pascal’s wager', 'Not a theodicy.'],
        ['Ontological argument', 'Not a theodicy.'],
      ], 'Hick, *Evil and the God of Love* (1966).', 'Soul-making theodicy', 2),
      mc('interpretation', 'Rowe’s example of a fawn suffering alone in a forest fire is chosen because…', [
        ['It seems to serve no greater good and involves no free will, so standard theodicies don’t obviously cover it', 'Correct.'],
        ['Fawns are especially valuable', 'Not the point.'],
        ['It proves God does not exist with certainty', 'Rowe offers an evidential, probabilistic argument.'],
        ['It shows animals have free will', 'The point is the opposite.'],
      ], 'The evidential problem asks whether pointless suffering makes God improbable.', 'Evidential problem of evil'),
    ],
    refs: [sep('Philosophy of Religion'), sep('The Problem of Evil'), sep('Cosmological Argument'), sep('Teleological Arguments for God’s Existence')],
  },

  /* ---------------- Unit 7: Value ---------------- */
  {
    id: 'phil-u7-7-1',
    title: 'Consequentialism',
    core: `**Normative ethics** asks what makes actions right or wrong. The three great families are **consequentialism**, **deontology** (7.2) and **virtue ethics** (7.3).

**Consequentialism**: the rightness of an act depends **only on its consequences**. The best-known form is **utilitarianism** (5.2): maximise overall well-being, counting everyone equally.

**Choices within consequentialism**
- **What is good?** **Hedonism** (pleasure and absence of pain: Bentham, Mill); **preference satisfaction** (Peter Singer, R. M. Hare); **objective list** (knowledge, friendship, health…).
- **Act or rule?** **Act utilitarianism**: do the act with the best consequences in this situation. **Rule utilitarianism**: follow the rules whose general acceptance produces the best consequences (don’t lie, keep promises), even when breaking one would be better this time.
- **Maximising or satisficing?** Must you do the best, or only good enough?

**Strengths**: impartial; simple, one principle; takes welfare seriously; explains why lying and cruelty are usually wrong (they cause harm).

**Objections**
- **Justice and rights**: a sheriff could frame an innocent person to stop a deadly riot. The **transplant surgeon** could kill one patient to save five with his organs. Act utilitarianism seems to permit it.
- **Demandingness**: Singer’s **drowning child** (1972): you’d ruin your shoes to save a child in a pond; so you should give money to save distant children, until giving more would cost you something comparably important. Is morality that demanding?
- **Calculation**: we can’t predict or measure all consequences.
- **Integrity** (Bernard Williams): George, a chemist, is offered a job in chemical-weapons research; if he refuses, someone more zealous will take it. Utilitarianism says take it; Williams says this ignores that his projects and commitments are his own.
- **Separateness of persons** (Rawls): adding up welfare across people treats them as if one big person.

**The trolley problem** (Philippa Foot 1967; Judith Jarvis Thomson 1976, 1985): pull a lever to divert a runaway trolley from five onto one? Most say yes. Push a large man off a footbridge to stop it? Most say no, though the numbers are the same.`,
    figures: [['trolley', 'Plate X. The trolley problem: switch the points to save five at the cost of one, or push a man from the footbridge? Same numbers, different verdicts.']],
    terms: [
      ['Consequentialism', 'The view that the rightness of acts depends only on their consequences.'],
      ['Act utilitarianism', 'Each act is right if it maximises overall well-being in the situation.'],
      ['Rule utilitarianism', 'An act is right if it follows rules whose general acceptance maximises well-being.'],
      ['Demandingness objection', 'The objection that consequentialism asks too much, e.g. giving away nearly everything to help others.'],
    ],
    example: {
      title: 'The promise',
      q: 'You promised a dying friend to give her savings to her nephew. Nobody else knows. A children’s hospital would do much more good with the money. What do act and rule utilitarians say?',
      a: '**Act**: give to the hospital; nobody is hurt by the broken promise and more good results. **Rule**: keep the promise; a practice of keeping deathbed promises produces more good overall (people can trust them). Critics say rule utilitarianism either collapses into act utilitarianism (add exceptions) or becomes rule-worship.',
    },
    pitfall: ['Consequentialists think the end justifies any means.', 'Means **are** consequences too: lying, violence and broken trust have costs that count. The real claim is narrower: no act is wrong **regardless** of its consequences.'],
    checks: [
      {
        p: 'A doctor could kill one healthy patient and use the organs to save five. Most people think this is wrong. Which theory has the most trouble explaining why?',
        hint: 'Five lives versus one.',
        choices: ['Act utilitarianism', 'Kantian deontology', 'Virtue ethics', 'Rule utilitarianism'],
        correct: 0,
        why: 'Counting only consequences in the single case seems to favour the killing; the others have resources to forbid it.',
      },
    ],
    qs: [
      mc('concept', 'What do all consequentialist theories share?', [
        ['The rightness of an act depends only on its consequences', 'Correct.'],
        ['Pleasure is the only good', 'Only hedonistic versions.'],
        ['Some acts are wrong whatever their consequences', 'That denies consequentialism.'],
        ['Character matters more than action', 'Virtue ethics.'],
      ], 'Only outcomes matter morally.', 'Consequentialism', 1),
      mc('application', 'Singer argues that if you can prevent something very bad without sacrificing anything of comparable importance, you ought to. Which conclusion does he draw?', [
        ['People in rich countries should give much more to effective aid', 'Correct: “Famine, Affluence, and Morality” (1972).'],
        ['Charity is optional', 'He argues it is a duty.'],
        ['Only governments have duties to help', 'He addresses individuals.'],
        ['Distance makes no difference only to Kantians', 'He argues distance is morally irrelevant.'],
      ], 'The drowning child and the demandingness debate.', 'Singer'),
      mc('transfer', 'A city must choose between spending on a cancer drug that extends 100 lives by a year or a road-safety programme that saves 10 lives for 40 years each. A health economist uses “quality-adjusted life years” (QALYs) to compare. What kind of reasoning is this?', [
        ['Consequentialist: comparing outcomes by a common measure of well-being', 'Correct: QALYs are applied utilitarianism.'],
        ['Deontological: following duties', 'No duties are invoked.'],
        ['Virtue ethics: asking what a good person would do', 'Not this method.'],
        ['Divine command', 'No.'],
      ], 'Health economics and effective altruism are consequentialist tools; critics raise fairness concerns.', 'Applied consequentialism', 2),
      mc('interpretation', 'Bernard Williams says utilitarianism tells George to take the weapons job, ignoring his integrity. What is the objection?', [
        ['Utilitarianism treats an agent’s own deep commitments as just one more input, alienating him from his own life', 'Correct.'],
        ['George would be unhappy, so utility would fall', 'Williams’s point is not about George’s happiness.'],
        ['Weapons research is always forbidden', 'Not his claim.'],
        ['Utilitarianism is too hard to calculate', 'A different objection.'],
      ], 'Williams, “A Critique of Utilitarianism” (1973).', 'Integrity objection'),
    ],
    refs: [sep('Consequentialism'), sep('Rule Consequentialism'), sep('The Trolley Problem'), book('Practical Ethics, 3rd ed.', 'P. Singer (Cambridge University Press, 2011)')],
  },
  {
    id: 'phil-u7-7-2',
    title: 'Deontology: Kant’s Ethics',
    core: `**Deontology** (Greek *deon*, duty): some acts are **required** or **forbidden** in themselves, whatever their consequences. You may not kill one innocent to save five.

**Kant’s ethics** (*Groundwork*, 1785)
- The only thing good **without qualification** is a **good will**. Intelligence, courage, even happiness can be bad if the will is bad.
- An act has **moral worth** only if done **from duty**, not merely in accordance with it. A shopkeeper who gives honest change to protect his reputation acts rightly, but without moral worth.
- **Hypothetical imperatives**: “If you want X, do Y” (instrumental). **Categorical imperative**: “Do Y”, binding on every rational being regardless of desires.

**The categorical imperative** (three main formulations):
1. **Universal law**: “Act only according to that maxim whereby you can at the same time will that it should become a universal law.” Test: universalise your maxim. If everyone made false promises to get money, promising would collapse, so the maxim **contradicts itself** in conception: a **perfect duty** not to do it. If no one ever helped others, the world is conceivable but you could not **will** it (you will need help): an **imperfect duty** to help sometimes.
2. **Humanity**: “Act so that you treat humanity, whether in your own person or in that of another, always at the same time as an **end** and never merely as a **means**.” Using people is fine (a taxi driver); using them **merely** as means (deceiving, coercing) is not.
3. **Kingdom of ends**: act as a legislating member of a community of rational beings who respect each other’s autonomy.

**Autonomy**: morality comes from reason giving the law to itself, not from God, desire or society.

**Objections**
- **Rigidity**: Kant held you may not lie even to a murderer at the door asking where your friend is hiding (1797). Most find that absurd.
- **Conflicting duties**: what if two perfect duties clash?
- **Empty formalism** (Hegel): almost any maxim can pass if described cleverly.
- **Coldness**: acting from duty, not love, seems to miss what matters (Schiller’s joke).

**W. D. Ross** (1930): several **prima facie duties** (fidelity, non-maleficence, justice, beneficence…); in a conflict, judgement decides which is weightier. Other deontologists add **rights** (Nozick: side constraints) and **doing vs allowing**.`,
    terms: [
      ['Deontology', 'The view that some acts are morally required or forbidden in themselves, not just because of their consequences.'],
      ['Categorical imperative', 'Kant’s supreme moral principle: an unconditional command of reason.'],
      ['Maxim', 'The personal rule or principle on which one acts (“when I need money, I will make a false promise”).'],
      ['Treating as a mere means', 'Using a person in a way they could not rationally consent to, e.g. by deceit or coercion.'],
      ['Prima facie duty', 'Ross: a duty that holds unless outweighed by a stronger duty in the situation.'],
    ],
    example: {
      title: 'Testing a maxim',
      q: 'Your maxim: “When I want a free ride, I’ll skip paying the bus fare.” Apply the universal-law test.',
      a: 'Universalise: everyone skips the fare whenever they want a free ride. Then buses lose all their income and no buses run, so there are no rides to get free. The maxim **defeats itself** when universalised: you rely on others paying. It is wrong, a perfect duty not to do it. (Free-riding generally fails this test.)',
    },
    pitfall: ['Kant says never use people as means.', 'He says never **merely** as means. We use bakers and teachers as means all the time, rightly, as long as we respect them as ends: no deception, no coercion, consent possible.'],
    checks: [
      {
        p: 'A shopkeeper is honest only because honesty is good for business. Does his act have moral worth for Kant?',
        hint: 'In accordance with duty, or from duty?',
        choices: ['No: it accords with duty but is not done from duty', 'Yes: the act is right', 'Yes: the consequences are good', 'No: honesty is not a duty'],
        correct: 0,
        why: 'Right action, wrong motive: no moral worth.',
      },
    ],
    qs: [
      mc('concept', 'What is the difference between a hypothetical and a categorical imperative?', [
        ['A hypothetical one depends on a desire (“if you want X”); a categorical one binds regardless of desires', 'Correct.'],
        ['Hypothetical ones are moral; categorical ones are prudential', 'The reverse.'],
        ['Categorical imperatives depend on consequences', 'They do not.'],
        ['There is no difference', 'The distinction is central to Kant.'],
      ], 'Morality commands categorically.', 'Imperatives', 1),
      mc('application', 'A company secretly sells customer data while promising privacy. Which formulation most directly condemns this?', [
        ['Humanity: it treats customers merely as means, by deceiving them', 'Correct.'],
        ['The hedonic calculus', 'Bentham.'],
        ['The golden mean', 'Aristotle.'],
        ['The harm principle', 'Mill; relevant, but not Kant.'],
      ], 'Deception bypasses rational consent.', 'Formula of humanity'),
      mc('transfer', 'A self-driving car must be programmed: in an unavoidable crash, may it swerve to kill one pedestrian rather than five? A Kantian engineer worries about programming the car to **target** anyone. Which distinction is she relying on?', [
        ['Between killing (using someone as a means) and letting die or redirecting harm', 'Correct: deontologists often treat doing and allowing differently.'],
        ['Between higher and lower pleasures', 'Mill.'],
        ['Between analytic and synthetic', 'Unrelated.'],
        ['Between base and superstructure', 'Marx.'],
      ], 'The MIT Moral Machine experiment (2018) collected millions of verdicts on such cases.', 'Deontology and AI', 2),
      mc('interpretation', 'Kant said you may not lie even to a murderer asking where your friend is hiding. How might Ross’s theory handle this case differently?', [
        ['The prima facie duty not to lie is outweighed by the duty to prevent serious harm', 'Correct.'],
        ['Ross agrees with Kant completely', 'Ross allows duties to be outweighed.'],
        ['Ross would calculate total pleasure', 'He is not a utilitarian.'],
        ['Ross denies there is any duty not to lie', 'He keeps it, as prima facie.'],
      ], 'Pluralist deontology avoids Kant’s rigidity.', 'Ross'),
    ],
    refs: [sep('Kant’s Moral Philosophy'), sep('Deontological Ethics'), sep('William David Ross')],
  },
  {
    id: 'phil-u7-7-3',
    title: 'Virtue Ethics and the Ethics of Care',
    core: `**Virtue ethics** asks not “what should I do?” but “**what kind of person should I be?**” Right action is what a **virtuous person** would characteristically do in the circumstances.

**Roots**: Aristotle (2.4), the Stoics, and also **Confucius** (8.5). After centuries of dominance by utilitarianism and Kantianism, it was revived by **Elizabeth Anscombe** (“Modern Moral Philosophy”, 1958), **Philippa Foot** and **Alasdair MacIntyre** (*After Virtue*, 1981), and developed by **Rosalind Hursthouse** (*On Virtue Ethics*, 1999).

**Core ideas**
- **Virtues** are stable traits of character (honesty, courage, justice, temperance, generosity, compassion) that help a human being **flourish** (*eudaimonia*) and are good in themselves.
- Each virtue is a **mean** between vices, relative to the situation.
- **Practical wisdom** (*phronesis*) is needed to see what a situation demands; rules can’t capture it all.
- Virtues are learned by **habituation** and by **role models**.
- Emotions matter: the generous person gives **gladly**.

**Strengths**: explains moral motivation and the moral importance of emotion and character; flexible; fits moral education.

**Objections**
- **Action guidance**: “do what a virtuous person would do” doesn’t tell me what that is. Reply: the virtues give “v-rules” (be honest, don’t be cruel), plus wisdom.
- **Circularity**: right act = what the virtuous person does; virtuous person = one who does right acts.
- **Cultural relativity**: whose virtues? (MacIntyre: virtues are tied to traditions.)
- **Situationism** (Doris, Harman): psychology experiments (e.g. Darley and Batson’s Good Samaritan study, 1973: seminary students in a hurry ignored a man in need) suggest stable character traits are weaker than we think.

**The ethics of care**
- **Carol Gilligan**, *In a Different Voice* (1982): Kohlberg’s scale of moral development, built on studies of boys, rated a “justice” orientation higher than a “care” orientation that many girls showed.
- **Nel Noddings** (1984), **Virginia Held**: morality starts from **relationships** and **dependency** (parent–child, nurse–patient), not from abstract, impartial principles between equal strangers. Caring, attentiveness and responsiveness are central moral achievements.
- A critique of “impartiality” in both utilitarianism and Kant: sometimes favouring those close to us is right.`,
    terms: [
      ['Virtue ethics', 'An ethical approach centred on character and flourishing rather than rules or consequences.'],
      ['Phronesis (practical wisdom)', 'The ability to perceive what a situation requires and to act well.'],
      ['Ethics of care', 'An approach that places relationships, dependency and caring responsiveness at the centre of morality.'],
      ['Situationism', 'The claim from social psychology that behaviour depends more on situations than on stable character traits.'],
    ],
    example: {
      title: 'Visiting a friend in hospital',
      q: 'Michael Stocker’s example (1976): Smith visits you in hospital. When you thank him, he says he came only because it was his duty (or because it maximised utility). What has gone wrong?',
      a: 'The act is right, but the **motive** is wrong for friendship: you want him to come because he cares about **you**. Theories that focus only on duty or outcomes seem to leave out this. Virtue and care ethics put motives, emotions and relationships at the centre.',
    },
    pitfall: ['Virtue ethics has no answer to dilemmas.', 'It does not give a formula, but neither do real dilemmas have formula answers. It says practical wisdom weighs the virtues in play; and it can say a dilemma leaves a remainder, such as regret, that a good person rightly feels.'],
    checks: [
      {
        p: 'Which question is central to virtue ethics?',
        hint: 'Character, not rules.',
        choices: ['What kind of person should I be?', 'Which act has the best consequences?', 'Can my maxim be universalised?', 'What does the law say?'],
        correct: 0,
        why: 'Virtue ethics focuses on character and flourishing.',
      },
    ],
    qs: [
      mc('concept', 'According to virtue ethics, what makes an action right?', [
        ['It is what a virtuous person would characteristically do in the circumstances', 'Correct (Hursthouse’s formulation).'],
        ['It maximises happiness', 'Consequentialism.'],
        ['It follows a universalisable maxim', 'Kant.'],
        ['God commands it', 'Divine command theory.'],
      ], 'Right action is defined via the virtuous agent.', 'Virtue ethics', 1),
      mc('application', 'Gilligan criticised Kohlberg’s theory of moral development because…', [
        ['It ranked an impartial justice orientation above a relational care orientation, partly because it was based on boys', 'Correct.'],
        ['It was utilitarian', 'It was Kantian-inspired.'],
        ['It ignored rules', 'It was rule-centred.'],
        ['It studied only adults', 'It studied children and adolescents.'],
      ], 'The “different voice” of care.', 'Ethics of care'),
      mc('transfer', 'Medical schools now train “professionalism”: honesty, compassion, humility, through mentoring and role models, not just rule books. Which ethical approach does this reflect?', [
        ['Virtue ethics', 'Correct: character formed by habit and exemplars.'],
        ['Act utilitarianism', 'Not focused on character.'],
        ['Divine command', 'No.'],
        ['Emotivism', 'A metaethical view, not a training method.'],
      ], 'Virtue ethics is influential in medical and business ethics.', 'Applied virtue ethics', 2),
      mc('interpretation', 'In Darley and Batson’s study, seminary students in a hurry often passed a man slumped in a doorway, even when about to talk on the Good Samaritan. What does a situationist infer, and how might a virtue ethicist reply?', [
        ['That character traits are less stable than thought; reply: genuine virtue is rare, which is why moral education matters', 'Correct.'],
        ['That virtue ethics is proven', 'The study is a challenge to it.'],
        ['That being in a hurry is a virtue', 'No.'],
        ['That students should not study theology', 'Irrelevant.'],
      ], 'The situationist challenge and the “rarity” reply.', 'Situationism'),
    ],
    refs: [sep('Virtue Ethics'), sep('Feminist Ethics'), book('On Virtue Ethics', 'R. Hursthouse (Oxford University Press, 1999)')],
  },
  {
    id: 'phil-u7-7-4',
    title: 'Metaethics',
    core: `**Normative ethics** asks *which* acts are right. **Metaethics** asks what moral claims **are**: Are there moral facts? What does “good” mean? How could we know moral truths?

**Cognitivism vs non-cognitivism**: do moral statements express **beliefs** that can be true or false (cognitivism), or something else, like attitudes (non-cognitivism)?

**Cognitivist views**
- **Moral realism**: there are objective moral facts, true regardless of what anyone thinks. **Naturalist** realism: moral facts are natural facts (e.g. about well-being). **Non-naturalist** realism (G. E. Moore, *Principia Ethica* 1903): “good” is a simple, non-natural property known by **intuition**. Moore’s **open question argument**: for any natural property N, “this is N, but is it good?” remains an open question, so good ≠ N (the **naturalistic fallacy**).
- **Error theory** (J. L. Mackie, 1977): moral claims try to state objective facts, but there are none, so they are all **false**. His **argument from queerness**: objective values would be very strange entities that somehow motivate by themselves.
- **Relativism**: moral truths are relative to a culture (or individual). Supported by moral **disagreement** across cultures. Problems: then reformers (abolitionists) were wrong by their culture’s standards; we cannot criticise other cultures’ practices (even genocide); “tolerance” becomes just a local value.

**Non-cognitivist views**
- **Emotivism** (A. J. Ayer 1936, C. L. Stevenson): “stealing is wrong” expresses disapproval: “stealing, boo!” Not true or false. Ethics as attitude.
- **Prescriptivism** (R. M. Hare): moral judgements are universalisable **prescriptions** (commands).
- **Expressivism** (Simon Blackburn, Allan Gibbard): sophisticated heirs. The **Frege–Geach problem**: in “if lying is wrong, then getting your brother to lie is wrong”, “lying is wrong” is not expressing disapproval, so what does it mean?

**Other questions**
- **Hume’s is–ought gap** (4.2): no “ought” from “is” alone.
- **Euthyphro dilemma** (2.2) against **divine command theory**.
- **Moral motivation**: does judging something right necessarily motivate you (**internalism**)?`,
    terms: [
      ['Metaethics', 'The study of the nature, meaning and status of moral claims.'],
      ['Moral realism', 'The view that there are objective moral facts.'],
      ['Moral relativism', 'The view that moral truth is relative to cultures or individuals.'],
      ['Emotivism', 'The view that moral statements express emotions or attitudes rather than facts.'],
      ['Error theory', 'Mackie’s view that moral claims aim at objective truth but are all false, because there are no objective values.'],
    ],
    example: {
      title: 'Is cultural relativism self-undermining?',
      q: 'A relativist says, “Since cultures disagree about morality, we should tolerate all cultures’ practices.” What is wrong with this reasoning?',
      a: 'Two problems. (1) **Disagreement does not prove there is no truth**: cultures once disagreed about the shape of the Earth. (2) “We **should** tolerate all cultures” is a **universal** moral claim, which relativism itself says doesn’t exist; a culture that values intolerance would be right by its own standards.',
    },
    pitfall: ['Descriptive relativism proves moral relativism.', 'That cultures **do** disagree (descriptive) is a fact of anthropology. Whether there is **no fact** about who is right (metaethical) is a further philosophical claim. Many disagreements also come from different factual beliefs, not different values.'],
    checks: [
      {
        p: 'Ayer said “Stealing money is wrong” has no truth value and expresses disapproval. This is…',
        hint: '“Boo stealing!”',
        choices: ['Emotivism', 'Moral realism', 'Error theory', 'Divine command theory'],
        correct: 0,
        why: 'Ayer’s emotivism, *Language, Truth and Logic* ch. 6.',
      },
    ],
    qs: [
      mc('concept', 'What is the difference between normative ethics and metaethics?', [
        ['Normative ethics asks what is right; metaethics asks what “right” means and whether moral facts exist', 'Correct.'],
        ['Normative ethics is ancient; metaethics modern', 'Both have long histories.'],
        ['Metaethics is about applied cases', 'That is applied ethics.'],
        ['There is no difference', 'They are distinct levels.'],
      ], 'First-order vs second-order questions.', 'Levels of ethics', 1),
      mc('application', 'Mackie’s “argument from queerness” says objective values would be…', [
        ['Utterly unlike anything else in the universe, and known by some special faculty', 'Correct.'],
        ['Physical properties like mass', 'He says they would not be.'],
        ['Expressions of emotion', 'That is emotivism.'],
        ['Relative to cultures', 'That is relativism.'],
      ], 'Metaphysically and epistemologically odd, so better to deny them.', 'Error theory'),
      mc('transfer', 'Abolitionists in the 1800s said slavery was wrong though their own society accepted it. What problem does this pose for cultural relativism?', [
        ['By relativism’s standard the abolitionists were simply mistaken, which seems absurd; moral progress becomes impossible', 'Correct: the reformer’s dilemma.'],
        ['None: relativism supports reformers', 'It makes social standards the measure.'],
        ['It proves emotivism', 'No.'],
        ['It shows slavery was right then', 'This is the conclusion relativism seems to force, which is the problem.'],
      ], 'The idea of moral progress assumes standards beyond current culture.', 'Relativism and reform', 2),
      mc('interpretation', 'Moore asks: “Pleasure is what we desire, but is pleasure good?” He says the question is still meaningful. What does he conclude?', [
        ['“Good” cannot be defined as any natural property: the naturalistic fallacy', 'Correct.'],
        ['Pleasure is bad', 'Not his claim.'],
        ['Moral words are meaningless', 'He thought “good” has meaning, just indefinable.'],
        ['Good is whatever we desire', 'This is what he denies.'],
      ], 'The open question argument (1903).', 'Open question argument'),
    ],
    refs: [sep('Metaethics'), sep('Moral Realism'), sep('Moral Relativism'), sep('Moral Cognitivism vs. Non-Cognitivism')],
  },
  {
    id: 'phil-u7-7-5',
    title: 'Applied Ethics',
    core: `**Applied ethics** uses moral theories and arguments on concrete issues. Its method: clarify the facts, identify the principles at stake, test them against cases, and weigh objections.

**Bioethics** (the **four principles** of Beauchamp and Childress, 1979): **autonomy** (respect patients’ choices: informed consent), **beneficence** (do good), **non-maleficence** (“first, do no harm”), **justice** (fair distribution). Issues: euthanasia (voluntary/non-voluntary, active/passive), abortion (Judith Jarvis Thomson’s **violinist** argument, 1971: even if the foetus is a person, does that give it a right to use another’s body?), organ allocation, genetic enhancement, end-of-life care.

**Animal ethics**: **Peter Singer**, *Animal Liberation* (1975): **speciesism** (favouring one’s own species without a morally relevant reason) is like racism; equal consideration of **interests**, especially the interest in not suffering. **Tom Regan** (1983): animals are “subjects-of-a-life” with **rights**. Applications: factory farming, experiments.

**Environmental ethics**: does nature have value beyond human use? **Anthropocentrism** vs **biocentrism** (Paul Taylor) vs **ecocentrism** (Aldo Leopold’s **land ethic**, 1949: “a thing is right when it tends to preserve the integrity, stability and beauty of the biotic community”). Climate change: duties to **future generations** and the **tragedy of the commons** (Garrett Hardin 1968).

**Global justice and poverty**: Singer’s drowning child (7.1); Thomas Pogge on institutional harms.

**Technology ethics**: privacy and surveillance, algorithmic bias, autonomous weapons, AI responsibility (8.4).

**Useful distinctions**
- **Doing vs allowing** (killing vs letting die).
- **Intending vs foreseeing** (double effect, 3.3).
- **Acts vs omissions**.
- **Moral status**: who counts? (Persons, sentient beings, living things, ecosystems?)`,
    terms: [
      ['Applied ethics', 'The application of moral theory and reasoning to specific practical issues.'],
      ['Informed consent', 'Agreement given by a competent person who understands the relevant information, freely.'],
      ['Speciesism', 'Singer: giving less moral weight to the interests of beings merely because of their species.'],
      ['Moral status', 'The property of being owed moral consideration for one’s own sake.'],
      ['Land ethic', 'Leopold: an ethic extending moral concern to soils, waters, plants and animals: the land as a community.'],
    ],
    example: {
      title: 'Thomson’s violinist',
      q: 'You wake up connected to a famous violinist with a kidney disease; music lovers kidnapped you so your kidneys can filter his blood for nine months. If you unplug, he dies. Must you stay connected? What is the analogy for?',
      a: 'Most people say staying would be generous, but you are **not obligated**; unplugging is not unjust killing. Thomson argues that **even if** the foetus is a person with a right to life, that right does not include a right to use another person’s body. The argument concedes personhood for the sake of argument and still reaches a conclusion; critics note disanalogies (consent, the parental relationship, killing vs not aiding).',
    },
    pitfall: ['Applied ethics is just personal opinion about hot-button issues.', 'Good applied ethics separates facts from values, makes premises explicit, tests them with analogies and counterexamples, and engages the best opposing arguments. People can and do change their minds through it.'],
    checks: [
      {
        p: '“First, do no harm” corresponds to which bioethical principle?',
        hint: 'Maleficence = doing harm.',
        choices: ['Non-maleficence', 'Beneficence', 'Autonomy', 'Justice'],
        correct: 0,
        why: 'Non-maleficence: avoid causing harm.',
      },
    ],
    qs: [
      mc('concept', 'What does Singer mean by “speciesism”?', [
        ['Giving less weight to similar interests (e.g. in avoiding pain) because of species alone', 'Correct.'],
        ['Believing species evolve', 'That is biology.'],
        ['Valuing endangered species more', 'Not his meaning.'],
        ['Refusing to eat meat', 'That may follow, but is not the definition.'],
      ], 'Analogous to racism and sexism: an irrelevant characteristic used to discount interests.', 'Speciesism', 1),
      mc('application', 'A patient refuses a life-saving blood transfusion for religious reasons, fully understanding the risk. Which principle most supports respecting the refusal?', [
        ['Autonomy', 'Correct: informed choice by a competent adult.'],
        ['Beneficence', 'Beneficence pulls toward treating.'],
        ['Justice', 'Not the main issue.'],
        ['Non-maleficence', 'Ambiguous here; autonomy is decisive.'],
      ], 'In most legal systems a competent adult may refuse treatment.', 'Autonomy'),
      mc('transfer', 'A fishing village shares a lake; each family gains by catching more, but if all do, the fish vanish. Which concept describes this, and what kind of solution does it suggest?', [
        ['The tragedy of the commons; collective rules or agreements that limit each family’s catch', 'Correct.'],
        ['Speciesism; stop fishing', 'Not the structure of the problem.'],
        ['Double effect; intend only good', 'Not relevant.'],
        ['The open question argument', 'Metaethics.'],
      ], 'Hardin (1968); Elinor Ostrom showed communities can manage commons well with local rules (Nobel 2009).', 'Tragedy of the commons', 2),
      mc('interpretation', 'Some argue that withdrawing life support (letting die) can be acceptable while active euthanasia (killing) is not. A critic, James Rachels (1975), compares Smith who drowns his cousin with Jones who watches his cousin drown. What is Rachels arguing?', [
        ['The bare difference between killing and letting die is not morally significant in itself', 'Correct.'],
        ['Letting die is always worse', 'He argues they are equally bad in those cases.'],
        ['Both Smith and Jones are innocent', 'Both are guilty.'],
        ['Euthanasia should be banned', 'He used it to support active euthanasia in some cases.'],
      ], 'Rachels, “Active and Passive Euthanasia” (1975).', 'Doing vs allowing'),
    ],
    refs: [sep('Moral Status of Animals'), sep('Environmental Ethics'), sep('Doing vs. Allowing Harm'), book('Principles of Biomedical Ethics, 8th ed.', 'T. L. Beauchamp & J. F. Childress (Oxford University Press, 2019)')],
  },
  {
    id: 'phil-u7-7-6',
    title: 'Political Philosophy: Justice and Liberty',
    core: `Political philosophy asks: what justifies the **state**, what is a **just** society, and what is **freedom**?

**Two concepts of liberty** (Isaiah Berlin, 1958)
- **Negative liberty**: freedom **from** interference by others (Hobbes, Locke, Mill).
- **Positive liberty**: freedom **to** be self-governing, to realise one’s true self (Rousseau, Hegel, Marx). Berlin warned it can be twisted to justify coercion “for your own good”.

**John Rawls** (1921–2002), *A Theory of Justice* (1971). Harvard philosopher; served in the Pacific in the Second World War. Revived political philosophy.
- **The original position**: imagine choosing principles of justice behind a **veil of ignorance**, not knowing your sex, class, talents, race or conception of the good. Fair conditions produce fair principles: “justice as fairness”.
- He argued you would choose: (1) **equal basic liberties** for all; (2) social and economic inequalities only if (a) attached to positions open to all under **fair equality of opportunity**, and (b) to the greatest benefit of the **least advantaged** (the **difference principle**).
- Natural talents are “morally arbitrary”: no one deserves them.

**Robert Nozick** (1938–2002), *Anarchy, State, and Utopia* (1974). **Libertarianism** (political).
- **Entitlement theory**: a distribution is just if it arose from just **acquisition** and just **transfer** (and rectification of past injustice), whatever pattern results.
- **Wilt Chamberlain argument**: start with any “just” pattern; a million fans each freely pay 25 cents to watch Wilt play; he becomes rich. Who can object? “**Liberty upsets patterns.**”
- Taxation of earnings “is on a par with forced labour”. Only a **minimal state** (protection, contracts) is justified.

**Other positions**
- **Communitarianism** (Michael Sandel, MacIntyre, Charles Taylor): Rawls’s “unencumbered self” ignores how community, tradition and shared goods shape who we are.
- **Marxism** (5.1): rights and markets mask class domination.
- **Feminist political philosophy** (Susan Moller Okin, Carole Pateman): justice must reach the **family**; the “sexual contract” behind the social contract.
- **Capabilities approach** (Amartya Sen, Martha Nussbaum): justice is about what people are **able to do and be** (health, education, participation), not only resources.
- **Democracy**: deliberative (Habermas), and the old worry from Plato and Mill about the **tyranny of the majority**.`,
    figures: [['veil-of-ignorance', 'Plate XI. Rawls’s veil of ignorance: choosers behind the veil do not know which life in the society below will be theirs.']],
    terms: [
      ['Negative / positive liberty', 'Freedom from interference / freedom to govern oneself or realise one’s potential (Berlin).'],
      ['Veil of ignorance', 'Rawls’s device: choosing principles of justice without knowing one’s own place in society.'],
      ['Difference principle', 'Rawls: inequalities are just only if they benefit the least advantaged.'],
      ['Entitlement theory', 'Nozick: holdings are just if justly acquired and justly transferred.'],
      ['Capabilities approach', 'Sen and Nussbaum: assess justice by the real freedoms people have to achieve valuable functionings.'],
    ],
    example: {
      title: 'Choosing a society behind the veil',
      q: 'Behind the veil, you choose between Society A (incomes 10, 10, 10) and Society B (incomes 50, 20, 8). Which does Rawls’s reasoning favour, and which a utilitarian?',
      a: 'The **utilitarian** counts totals: B (78) beats A (30). Rawls argues that under such uncertainty, with so much at stake, you would use **maximin** (maximise the minimum): A’s worst-off get 10, B’s only 8, so choose **A**. If Society C were (40, 25, 12), Rawls would prefer C to A: the inequality helps the worst-off. Critics say maximin is too risk-averse.',
    },
    pitfall: ['Rawls wanted everyone to have exactly equal income.', 'The difference principle **permits** inequalities, as long as they improve the position of the worst-off (e.g. higher pay for doctors that results in better healthcare for all). It rejects inequality that does not.'],
    checks: [
      {
        p: 'Nozick’s Wilt Chamberlain argument is meant to show that…',
        hint: 'Free transfers from a just start.',
        choices: ['Free exchanges will upset any patterned distribution, so maintaining patterns requires interfering with liberty', 'Basketball players are overpaid', 'The difference principle is correct', 'The veil of ignorance is fair'],
        correct: 0,
        why: '“Liberty upsets patterns.”',
      },
    ],
    qs: [
      mc('concept', 'What is the point of Rawls’s veil of ignorance?', [
        ['To make the choice of principles impartial by removing knowledge of one’s own position', 'Correct.'],
        ['To hide information from citizens', 'It is a thought experiment about choice.'],
        ['To show that people are ignorant', 'Not the point.'],
        ['To prove the minimal state', 'That is Nozick.'],
      ], 'Fair procedure → fair principles.', 'Original position', 1),
      mc('application', 'A government passes laws to stop people being prevented from speaking, travelling or worshipping. Which concept of liberty is it protecting?', [
        ['Negative liberty', 'Correct: freedom from interference.'],
        ['Positive liberty', 'That concerns self-mastery and capacity.'],
        ['The general will', 'Rousseau.'],
        ['The difference principle', 'Rawls on inequality.'],
      ], 'Berlin’s distinction.', 'Negative liberty'),
      mc('transfer', 'Two people have the same income, but one uses a wheelchair in a city with no ramps. A capabilities theorist says they are not equally well off. Why?', [
        ['What matters is what people can actually do and be, and the same resources yield different capabilities', 'Correct.'],
        ['Because income is irrelevant', 'Income matters, just not only income.'],
        ['Because the market decides', 'Not the argument.'],
        ['Because of the veil of ignorance', 'Different theory.'],
      ], 'Sen’s critique of resource-based measures.', 'Capabilities', 2),
      mc('interpretation', 'Sandel says Rawls imagines an “unencumbered self”, choosing without loyalties or community. What is the communitarian objection?', [
        ['Our identities and moral reasons are partly constituted by our communities, so abstracting from them distorts justice', 'Correct.'],
        ['Rawls is too communitarian', 'The reverse.'],
        ['Communities should have no role in politics', 'The reverse.'],
        ['The veil should hide even more', 'Not the objection.'],
      ], 'Sandel, *Liberalism and the Limits of Justice* (1982).', 'Communitarianism'),
    ],
    refs: [sep('John Rawls'), sep('Robert Nozick’s Political Philosophy'), sep('Positive and Negative Liberty'), sep('The Capability Approach')],
  },
  {
    id: 'phil-u7-7-7',
    title: 'Aesthetics: Art and Beauty',
    core: `**Aesthetics** (Greek *aisthesis*, perception; the term was coined by Alexander Baumgarten in 1735) is the philosophy of **beauty**, **taste** and **art**.

**What is art? Theories**
- **Mimesis (imitation)**: art imitates reality. **Plato** distrusted it: a painted bed copies a real bed, which copies the Form, so art is “three removes from truth”, and poetry stirs the passions; he would banish poets from the ideal city. **Aristotle** (*Poetics*) defended it: imitation is natural and teaches; tragedy produces **catharsis**, a purging of pity and fear.
- **Expression**: art expresses emotion (Tolstoy, *What Is Art?* 1897: art “infects” the audience with the artist’s feeling; R. G. Collingwood).
- **Formalism**: what matters is **significant form**: lines, colours, structure (Clive Bell, 1914). Explains abstract art.
- **Institutional theory** (George Dickie, 1974; Arthur Danto’s “**artworld**”, 1964): something is art if it is presented as a candidate for appreciation within the institutions of the artworld. Prompted by **Duchamp’s *Fountain*** (a urinal, 1917) and **Warhol’s *Brillo Boxes*** (1964), which look just like ordinary objects.
- **Anti-essentialism** (Morris Weitz, 1956): “art” is an open, family-resemblance concept (5.6).

**Beauty and taste**
- **Objectivist**: beauty is in the object: proportion, harmony, unity (Pythagoreans, Plato, medieval thinkers).
- **Subjectivist**: “beauty is no quality in things themselves; it exists merely in the mind which contemplates them” (**Hume**, “Of the Standard of Taste”, 1757). Yet Hume finds a standard: the joint verdict of **true judges** with “strong sense, united to delicate sentiment, improved by practice, perfected by comparison, and cleared of all prejudice”.
- **Kant** (*Critique of Judgement*, 1790): a judgement of beauty is **disinterested** (not about wanting or using the object), based on feeling, yet claims **universal** agreement: we speak as if beauty were a property. Beauty is “purposiveness without a purpose”: the free play of imagination and understanding.
- **The sublime** (Burke 1757, Kant): a pleasurable awe at what is vast or overwhelming (storms, mountains, the starry sky) that exceeds our ability to take it in.

**Other questions**: Can immoral art be good art? Do forgeries have less value than originals? Is fiction able to give knowledge? Why do we enjoy tragedy and horror (the **paradox of tragedy**)?`,
    terms: [
      ['Aesthetics', 'The philosophy of beauty, taste and art.'],
      ['Mimesis', 'Imitation or representation; for Plato and Aristotle, the basic activity of art.'],
      ['Catharsis', 'Aristotle: the purging or clarification of pity and fear through tragedy.'],
      ['Disinterestedness', 'Kant: judging beauty without regard to desire for, or use of, the object.'],
      ['The sublime', 'An experience of awe at what is overwhelmingly great or powerful, mixing fear and pleasure.'],
    ],
    example: {
      title: 'Is a urinal art?',
      q: 'In 1917 Duchamp submitted an ordinary porcelain urinal, signed “R. Mutt”, to an exhibition as *Fountain*. Which theories can count it as art, and which struggle?',
      a: '**Mimesis** struggles (it imitates nothing). **Formalism** struggles (its form is that of any urinal). **Expression** is unclear. The **institutional theory** handles it: it was presented as art within the artworld, and Danto argued the difference between *Fountain* and a urinal is not visible but lies in theory and history. In 2004 a poll of 500 art experts called it the most influential artwork of the twentieth century.',
    },
    pitfall: ['“Beauty is in the eye of the beholder” ends the discussion.', 'Hume and Kant both accept beauty involves feeling, yet both explain why we still argue about taste and why some judgements are better: expertise, freedom from prejudice, and the claim to universal agreement built into calling something beautiful.'],
    checks: [
      {
        p: 'Which theory says something is art if the artworld presents it as a candidate for appreciation?',
        hint: 'Dickie and Danto.',
        choices: ['Institutional theory', 'Mimesis', 'Formalism', 'Expression theory'],
        correct: 0,
        why: 'Institutional theory, prompted by readymades like *Fountain*.',
      },
    ],
    qs: [
      mc('concept', 'Why did Plato distrust art?', [
        ['It copies appearances, which copy the Forms, so it is “three removes from truth”, and it inflames the passions', 'Correct.'],
        ['It is too expensive', 'No.'],
        ['It expresses emotion too weakly', 'He worried it was too powerful.'],
        ['It is purely formal', 'He saw it as imitation.'],
      ], '*Republic* X.', 'Plato on art', 1),
      mc('application', 'Watching a tragedy, an audience feels pity and fear and leaves strangely relieved. Which concept from Aristotle describes this?', [
        ['Catharsis', 'Correct.'],
        ['Mimesis', 'Imitation is the medium; catharsis is the effect.'],
        ['Sublime', 'Burke and Kant.'],
        ['Disinterestedness', 'Kant.'],
      ], '*Poetics*.', 'Catharsis'),
      mc('transfer', 'An AI image generator produces a striking picture no human designed. Which theory would most easily accept it as art, and which would most question it?', [
        ['Formalism accepts it (form is what counts); expression theory questions it (whose emotion is expressed?)', 'Correct.'],
        ['Expression theory accepts; formalism questions', 'Reversed.'],
        ['All theories accept it equally', 'They diverge exactly here.'],
        ['Mimesis rejects all pictures', 'Mimesis is about pictures.'],
      ], 'Debates over AI art replay old disputes over what makes something art.', 'Art theories applied', 2),
      mc('interpretation', 'Standing before a vast storm at sea, Kant says we feel small yet also aware of a power of reason that no nature can overwhelm. What experience is he describing?', [
        ['The sublime', 'Correct.'],
        ['The beautiful', 'Beauty is harmonious, not overwhelming.'],
        ['Catharsis', 'Aristotle, tragedy.'],
        ['Mimesis', 'Imitation.'],
      ], 'Kant’s “dynamically sublime”.', 'The sublime'),
    ],
    refs: [sep('The Concept of the Aesthetic'), sep('The Definition of Art'), sep('Kant’s Aesthetics and Teleology'), sep('Hume’s Aesthetics')],
  },
];
