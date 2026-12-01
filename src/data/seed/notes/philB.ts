import type { NoteSpec } from './build';
import { mc } from './bioQ1';
import { sep } from './philKit';

/** Philosophy Units 4–5: early modern philosophy and the nineteenth- and twentieth-century movements. */
export const philB: NoteSpec[] = [
  /* ---------------- Unit 4: Early Modern Philosophy ---------------- */
  {
    id: 'phil-u4-4-1',
    title: 'Descartes and the Rationalists',
    core: `**Rationalism** holds that reason, not sense experience, is the main source of knowledge, and that some ideas are **innate**.

**René Descartes** (1596–1650). Born in La Haye, France; educated by Jesuits at La Flèche; law degree; served as a gentleman soldier. On 10 November 1619, in a stove-heated room in Germany, he had dreams that set his mission: to rebuild all knowledge on certain foundations. Lived mostly in the Netherlands; invented coordinate (“Cartesian”) geometry; died in Stockholm after being summoned to tutor Queen Christina at 5 a.m. in winter. Works: *Discourse on Method* (1637), *Meditations on First Philosophy* (1641).

**The method of doubt** (*Meditations* I). Doubt everything that can possibly be doubted:
1. The senses sometimes deceive, so don’t trust them fully.
2. **The dream argument**: I cannot be sure I am not dreaming right now.
3. **The evil demon**: a powerful deceiver could make even “2 + 3 = 5” seem true when it is false.

**The cogito** (*Meditations* II). Even if I am deceived, I must exist to be deceived: “**I think, therefore I am**” (*cogito, ergo sum*). This is the first certainty. I am essentially a **thinking thing**.

**From self to world.** Descartes argues God exists (a perfect being could not be the product of my imperfect mind; and an ontological argument), and a perfect God is no deceiver, so **clear and distinct** perceptions are true and the physical world exists.

**Substance dualism.** Mind is thinking, unextended substance; body is extended, unthinking substance. They interact (he suggested, in the pineal gland). How two such different things interact is the **mind–body problem** (6.6).

**Baruch Spinoza** (1632–1677, Amsterdam). Expelled from the Jewish community at 23; ground lenses for a living; refused a professorship to stay free. *Ethics*, written “in geometrical order” with axioms and proofs. Only **one substance** exists: **God or Nature** (*Deus sive Natura*); mind and body are two aspects (attributes) of it. Everything is determined; freedom is understanding necessity.

**Gottfried Wilhelm Leibniz** (1646–1716, Leipzig/Hanover). Diplomat, librarian, co-inventor of calculus with Newton, inventor of a calculating machine and binary arithmetic. Reality consists of infinitely many **monads**, simple mind-like substances, coordinated by a **pre-established harmony**. This is “**the best of all possible worlds**” (mocked in Voltaire’s *Candide*). **Principle of sufficient reason**: nothing is without a reason why it is so and not otherwise.`,
    terms: [
      ['Rationalism', 'The view that reason is the chief source of knowledge, and that some knowledge or ideas are innate (Descartes, Spinoza, Leibniz).'],
      ['Cogito', '“I think, therefore I am”: Descartes’ first certainty, which survives even the evil-demon doubt.'],
      ['Substance dualism', 'The view that mind and body are two different kinds of substance.'],
      ['Clear and distinct ideas', 'For Descartes, ideas so evidently grasped by reason that they cannot be doubted; guaranteed true by God.'],
      ['Principle of sufficient reason', 'Leibniz: nothing happens or exists without a reason sufficient to explain it.'],
    ],
    example: {
      title: 'The wax argument',
      q: 'A piece of beeswax has a smell, colour, shape and makes a sound when tapped. Put it by the fire: every sensed quality changes, yet it is the same wax. What does Descartes conclude?',
      a: 'We do not know the wax through the senses, since every sensory quality changed. We grasp it by the **intellect** as something extended, flexible and changeable. Even physical things are known by reason, and the mind is known more clearly than the body.',
    },
    pitfall: ['Descartes doubted everything because he was a sceptic.', 'Doubt was his **method**, not his conclusion. He used the most radical doubt to find something that survives it, then rebuilt knowledge on that foundation (foundationalism).'],
    checks: [
      {
        p: 'Why does the cogito survive the evil demon?',
        hint: 'What must exist for deception to happen?',
        choices: ['Being deceived requires someone who is deceived, so I must exist', 'The demon cannot deceive about mathematics', 'The senses confirm I exist', 'God guarantees it'],
        correct: 0,
        why: 'Any thinking, even mistaken thinking, proves a thinker. God enters only later.',
      },
    ],
    qs: [
      mc('concept', 'What is the purpose of Descartes’ evil-demon hypothesis?', [
        ['To doubt even mathematics, so that whatever survives is absolutely certain', 'Correct.'],
        ['To prove the demon exists', 'It is a possibility, not a claim.'],
        ['To show the senses are always wrong', 'It shows they could be wrong.'],
        ['To prove God is a deceiver', 'He concludes God is no deceiver.'],
      ], 'The most radical possible doubt, used as a filter.', 'Method of doubt', 1),
      mc('application', 'Spinoza wrote *Deus sive Natura*, “God or Nature”. What did he mean?', [
        ['There is one substance, which can be called God or Nature; everything is part of it', 'Correct: substance monism (often read as pantheism).'],
        ['God created Nature and stands outside it', 'Spinoza rejected a transcendent creator.'],
        ['Nature is an illusion; only God exists', 'Nature is God, not an illusion.'],
        ['God and Nature are two substances', 'Spinoza held there is only one.'],
      ], 'Monism: mind and matter are attributes of one infinite substance.', 'Spinoza'),
      mc('transfer', 'A film shows a character living in a computer simulation indistinguishable from reality. Which argument of Descartes does it update?', [
        ['The evil demon (and dream) argument', 'Correct: a simulator plays the role of the deceiver.'],
        ['The wax argument', 'That is about how we know bodies.'],
        ['The ontological argument', 'That is about God’s existence.'],
        ['The principle of sufficient reason', 'That is Leibniz.'],
      ], 'The “brain in a vat” and simulation scenarios are modern evil demons (see 6.5).', 'Radical scepticism', 2),
      mc('interpretation', 'Princess Elisabeth of Bohemia asked Descartes in 1643 how an unextended mind could move an extended body. What problem was she raising?', [
        ['The interaction problem for substance dualism', 'Correct: if mind has no extension, how can it push matter?'],
        ['The problem of evil', 'That concerns God and suffering.'],
        ['The problem of induction', 'That is Hume’s.'],
        ['The problem of universals', 'That is medieval.'],
      ], 'Her letters are among the sharpest early critiques of dualism.', 'Mind–body interaction'),
    ],
    refs: [sep('René Descartes'), sep('Descartes’ Epistemology'), sep('Baruch Spinoza'), sep('Gottfried Wilhelm Leibniz')],
  },
  {
    id: 'phil-u4-4-2',
    title: 'The Empiricists: Locke, Berkeley, Hume',
    core: `**Empiricism** holds that all knowledge (or all ideas) comes from **experience**. There are no innate ideas.

**John Locke** (1632–1704). English physician and secretary to the Earl of Shaftesbury; fled to Holland in 1683 and returned after the Glorious Revolution. *An Essay Concerning Human Understanding* (1689).
- The mind at birth is a **tabula rasa**, a blank slate. All ideas come from **sensation** or **reflection**.
- **Primary qualities** (shape, size, motion, number) are really in objects; **secondary qualities** (colour, taste, sound) are powers in objects to produce ideas in us.
- Personal identity is continuity of **memory** and consciousness (6.3). His political work is in 4.4.

**George Berkeley** (1685–1753). Irish; Anglican Bishop of Cloyne; tried to found a college in Bermuda. *Principles of Human Knowledge* (1710).
- **Immaterialism** (subjective idealism): there is no matter; objects are collections of ideas. “**Esse est percipi**”: to be is to be perceived.
- Locke’s argument that secondary qualities are mind-dependent works for primary qualities too.
- Things continue to exist unperceived because **God** always perceives them.

**David Hume** (1711–1776). Scottish; wrote *A Treatise of Human Nature* at 26, which “fell dead-born from the press”; later famous as a historian; friend of Adam Smith; denied a professorship because of his religious scepticism.
- **Impressions** (vivid perceptions) and **ideas** (faint copies). Every idea must trace back to an impression: “from what impression is that idea derived?”
- **Hume’s fork**: all knowledge is either **relations of ideas** (maths, true by definition) or **matters of fact** (known by experience). “Commit it to the flames” anything that is neither.
- **Causation**: we never observe a necessary connection, only **constant conjunction**: B always follows A. The idea of necessity comes from the **habit** of expecting B.
- **The problem of induction**: inferring the future from the past assumes nature is uniform, which can be supported only by past experience, a circle.
- **The self** is “a bundle of perceptions”; looking inward, he never catches a self, only particular perceptions.
- **Is–ought gap**: you cannot derive an “ought” from an “is” alone (7.4). “Reason is, and ought only to be, the slave of the passions.”`,
    terms: [
      ['Empiricism', 'The view that all knowledge or all concepts derive from sense experience (Locke, Berkeley, Hume).'],
      ['Tabula rasa', 'Locke’s “blank slate”: the mind has no innate ideas at birth.'],
      ['Primary and secondary qualities', 'Properties really in objects (shape, motion) versus powers to cause sensations in us (colour, taste).'],
      ['Esse est percipi', 'Berkeley: to be is to be perceived (or to perceive).'],
      ['Problem of induction', 'Hume’s challenge: no non-circular justification exists for expecting the future to resemble the past.'],
    ],
    example: {
      title: 'The billiard balls',
      q: 'One billiard ball hits another, which moves. Hume says we never see the cause “making” the effect happen. What do we see, and where does our idea of necessary connection come from?',
      a: 'We see only that the first ball moves, touches the second, and the second moves: **contiguity, priority and constant conjunction**. After many cases our mind forms a **habit** of expecting the second to move, and we project this feeling of expectation onto the world as “necessity”.',
    },
    pitfall: ['Hume said we should stop believing in cause and effect.', 'Hume said our belief in causation is not founded on reason, but that nature makes us form it and we cannot live without it. His scepticism is about **justification**, not about everyday practice; custom “is the great guide of human life”.'],
    checks: [
      {
        p: 'Which of these is a primary quality for Locke?',
        hint: 'A quality really in the object, measurable.',
        choices: ['Shape', 'Colour', 'Taste', 'Smell'],
        correct: 0,
        why: 'Shape, size, motion, number and solidity are primary.',
      },
    ],
    qs: [
      mc('concept', 'What did Locke mean by calling the mind a tabula rasa?', [
        ['At birth it contains no ideas; all come from experience', 'Correct.'],
        ['The mind is immaterial', 'That is a separate question.'],
        ['The mind cannot know anything', 'Experience fills it.'],
        ['Ideas are innate but forgotten', 'That is Plato’s recollection.'],
      ], 'Empiricism’s founding image.', 'Locke', 1),
      mc('application', 'Asked whether a tree falling in an empty forest still exists, Berkeley would say…', [
        ['Yes, because God perceives it', 'Correct.'],
        ['No, nothing exists unperceived', 'Berkeley avoids this by appeal to God.'],
        ['Yes, because matter exists independently', 'He denied matter.'],
        ['We cannot know', 'He was confident, given God.'],
      ], 'Immaterialism plus a constantly perceiving God.', 'Berkeley'),
      mc('transfer', 'A turkey is fed at 9 a.m. every day for 1,000 days and concludes it will always be fed at 9. On Christmas Eve it is killed. Which problem does this (Russell’s) story illustrate?', [
        ['Hume’s problem of induction', 'Correct: past regularity does not guarantee the future.'],
        ['Descartes’ dream argument', 'The turkey is not doubting its perceptions.'],
        ['Berkeley’s immaterialism', 'Unrelated.'],
        ['The is–ought gap', 'No moral conclusion is drawn.'],
      ], 'Inductive confidence can grow even as the conclusion is about to fail.', 'Problem of induction', 2),
      mc('interpretation', 'Hume looks inward and finds “some particular perception or other, of heat or cold, light or shade, love or hatred”, never a self. What does he conclude?', [
        ['The self is a bundle of perceptions, not a simple enduring substance', 'Correct: the bundle theory.'],
        ['The self is a thinking substance', 'That is Descartes.'],
        ['The self is the body', 'Hume does not identify the self with the body.'],
        ['He has no mind', 'He has perceptions; he denies a further owner.'],
      ], 'An empiricist test: no impression of a self, so no idea of a simple self.', 'Bundle theory of the self'),
    ],
    refs: [sep('John Locke'), sep('George Berkeley'), sep('David Hume'), sep('The Problem of Induction')],
  },
  {
    id: 'phil-u4-4-3',
    title: 'Kant',
    core: `**Immanuel Kant** (1724–1804). Lived his whole life in Königsberg, East Prussia (now Kaliningrad, Russia); son of a harness maker; professor of logic and metaphysics. So regular that neighbours were said to set their clocks by his afternoon walk. Hume, he said, woke him from his “**dogmatic slumber**”. Works: *Critique of Pure Reason* (1781), *Groundwork of the Metaphysics of Morals* (1785), *Critique of Practical Reason* (1788), *Critique of Judgement* (1790), *Perpetual Peace* (1795).

**Two distinctions**
- **A priori** (known independently of experience) versus **a posteriori** (known through experience).
- **Analytic** (true by meaning: “all bachelors are unmarried”) versus **synthetic** (adds information: “all bodies have weight”).

Rationalists and Hume agreed a priori knowledge is analytic. Kant’s question: **how are synthetic a priori judgements possible?** He thought maths (“7 + 5 = 12”), geometry and the principle that every event has a cause are synthetic a priori.

**The Copernican revolution.** Instead of assuming our knowledge must conform to objects, suppose **objects must conform to our knowledge**. The mind is not a blank slate; it actively structures experience:
- **Space and time** are forms of our **intuition** (sensibility): the shape every experience must take.
- The **categories** (12 pure concepts, e.g. **causality**, substance, unity) are forms of the **understanding**.
“Thoughts without content are empty, intuitions without concepts are blind.”

**Phenomena and noumena.** We know things as they **appear** to us (phenomena), never as they are **in themselves** (noumena, the *Ding an sich*). This answers Hume: causation is not found in things in themselves, but it is necessary for every possible **experience**. It also limits metaphysics: God, freedom and the soul lie beyond possible experience, so pure reason can neither prove nor disprove them.

Kant’s ethics (the **categorical imperative**) is in 7.2; his aesthetics (beauty and the sublime) in 7.7. He is the hinge between early modern and modern philosophy: idealism, phenomenology and analytic philosophy all start from him.`,
    figures: [['kant-grid', 'Plate V. Kant’s grid: analytic/synthetic against a priori/a posteriori. The disputed box, synthetic a priori, is where Kant placed mathematics and causality.']],
    terms: [
      ['A priori / a posteriori', 'Known independently of experience / known through experience.'],
      ['Analytic / synthetic', 'True by the meaning of its terms / informative about the world beyond the meaning of its terms.'],
      ['Synthetic a priori', 'Judgements that are informative yet known independently of experience: for Kant, maths and the general principles of science.'],
      ['Transcendental idealism', 'Kant’s view that space, time and the categories are forms the mind imposes, so we know only appearances.'],
      ['Noumenon', 'The thing as it is in itself, independent of how it appears to us; unknowable.'],
    ],
    example: {
      title: 'Coloured glasses',
      q: 'A common analogy for Kant: imagine everyone was born wearing glasses with blue lenses. What could they know a priori, and what could they never know?',
      a: 'They could know a priori that **everything they ever see will be blue-tinged**: it is a condition of their seeing, not a fact learned from objects. They could never know what colour things are **in themselves**. For Kant, space, time and causality are like the lenses, though, unlike glasses, they cannot be taken off.',
    },
    pitfall: ['Kant said the world is an illusion in our heads.', 'Phenomena are not illusions: they are real, objective and the same for all humans, and science studies them. Kant denies only that we can know things **as they are apart from** our forms of experience.'],
    checks: [
      {
        p: '“All triangles have three sides” is…',
        hint: 'Is it true by meaning? Do you need experience?',
        choices: ['Analytic a priori', 'Synthetic a posteriori', 'Synthetic a priori', 'Analytic a posteriori'],
        correct: 0,
        why: '“Three sides” is part of the meaning of “triangle”, and you know it without looking.',
      },
    ],
    qs: [
      mc('concept', 'What did Kant mean by his “Copernican revolution” in philosophy?', [
        ['Objects must conform to the structure of our mind, rather than our mind passively copying objects', 'Correct.'],
        ['The Earth goes round the Sun', 'That is Copernicus’ astronomy; Kant used it as an analogy.'],
        ['Knowledge comes only from experience', 'That is empiricism; Kant mixes both.'],
        ['God is the source of all ideas', 'Not Kant’s claim.'],
      ], 'The mind supplies space, time and the categories.', 'Kant’s revolution', 1),
      mc('application', '“Water boils at 100 °C at sea level” is…', [
        ['Synthetic a posteriori', 'Correct: informative and learned by experiment.'],
        ['Analytic a priori', 'It is not true by meaning.'],
        ['Synthetic a priori', 'It requires observation.'],
        ['Analytic a posteriori', 'Kant held this box is empty.'],
      ], 'Empirical science deals in synthetic a posteriori claims.', 'Classifying judgements'),
      mc('transfer', 'A cognitive scientist says the brain imposes 3-D structure and object-permanence on raw sensory signals, so we never perceive the world “raw”. Which philosopher anticipated the general idea?', [
        ['Kant', 'Correct: the mind actively structures experience.'],
        ['Locke', 'Locke’s mind is a receptive blank slate.'],
        ['Berkeley', 'Berkeley denies matter, not mental structuring.'],
        ['Democritus', 'Democritus talked about atoms, not cognitive forms.'],
      ], 'Kant is often called a precursor of cognitive science; but he meant necessary forms of any experience, not contingent brain wiring.', 'Kant and cognition', 2),
      mc('interpretation', 'Kant says reason produces contradictions (antinomies) when it asks if the world had a beginning in time: both “yes” and “no” can be argued. What does he conclude?', [
        ['Reason oversteps its limits when it applies the categories beyond possible experience', 'Correct.'],
        ['The world had a beginning', 'He shows neither side can be proved.'],
        ['Logic is broken', 'The fault is misuse, not logic.'],
        ['Only faith can know anything', 'He makes room for faith on these questions, but not for all knowledge.'],
      ], '“I had to deny knowledge in order to make room for faith.”', 'The limits of reason'),
    ],
    refs: [sep('Immanuel Kant'), sep('Kant’s Transcendental Idealism'), sep('The Analytic/Synthetic Distinction')],
  },
  {
    id: 'phil-u4-4-4',
    title: 'The Social Contract: Hobbes, Locke, Rousseau',
    core: `Why should anyone obey the state? **Social contract** theorists answer: because rational people would **agree** to it, to escape the **state of nature** (life without government).

**Thomas Hobbes** (1588–1679). Born prematurely in Malmesbury, England, when his mother heard the Spanish Armada was coming: “fear and I were born twins.” Tutor to the Cavendish family; met Galileo; fled to Paris during the English Civil War. **Leviathan** (1651).
- People are roughly **equal**, self-interested and fearful. Without a common power, there is a “**war of all against all**”, and life is “solitary, poor, nasty, brutish, and short”.
- Reason tells people to seek peace: they agree to give up their natural liberty to a **sovereign** with absolute power.
- Rebellion is almost never justified, since it returns us to the state of nature. The only exception: the sovereign threatens your life.

**John Locke** (1632–1704). *Second Treatise of Government* (1689).
- The state of nature is governed by **natural law**: everyone has rights to **life, liberty and property** (estate). Property comes from **mixing your labour** with nature.
- The problem is not war but lack of an impartial judge. People consent to government to **protect their rights**.
- Government is **limited**; if it violates rights, the people may **resist** and replace it. A source for the American Declaration of Independence (1776).

**Jean-Jacques Rousseau** (1712–1778). Born in Geneva; son of a watchmaker; self-taught; famous for his *Discourse on the Origin of Inequality* (1755), *The Social Contract* and *Emile* (1762). His books were burned in Geneva and Paris.
- Natural humans were free, solitary and compassionate (“the noble savage” is not his phrase); **private property** and society brought inequality and dependence: “The first man who, having fenced in a plot of land, said ‘This is mine’… was the true founder of civil society.”
- “**Man is born free, and everywhere he is in chains.**” The legitimate contract: each gives himself to the whole and obeys the **general will**, the common good that citizens will as citizens. Obeying it, we obey ourselves.
- Sovereignty belongs to the people and cannot be represented. Inspiration for the French Revolution.`,
    terms: [
      ['State of nature', 'The hypothetical condition of humans without government, used to justify the state.'],
      ['Social contract', 'The (actual or hypothetical) agreement by which individuals form a political society and accept its authority.'],
      ['Leviathan', 'Hobbes’s name for the absolute sovereign that ends the war of all against all.'],
      ['Natural rights', 'Rights humans have by nature, before government: for Locke, life, liberty and property.'],
      ['General will', 'For Rousseau, the collective will aimed at the common good, as opposed to the sum of private interests (the “will of all”).'],
    ],
    example: {
      title: 'Locking your door',
      q: 'Hobbes answered critics who thought his picture of human nature too dark: “Does a man not lock his doors when he goes to sleep?” What was his point?',
      a: 'Even under a government, people show by their actions that they distrust their neighbours. Imagine how much worse it would be with **no** law and no police at all. Our everyday behaviour is evidence for his view of the state of nature.',
    },
    pitfall: ['Contract theorists believed a real meeting once signed the social contract.', 'For most of them, the contract is **hypothetical**: a test of legitimacy (would rational people agree to this?), not a historical event. Locke did appeal to tacit consent, e.g. by living in a country and using its roads.'],
    checks: [
      {
        p: 'Who said life in the state of nature would be “solitary, poor, nasty, brutish, and short”?',
        hint: 'Author of *Leviathan*.',
        choices: ['Hobbes', 'Locke', 'Rousseau', 'Machiavelli'],
        correct: 0,
        why: 'Hobbes, *Leviathan* chapter 13.',
      },
    ],
    qs: [
      mc('concept', 'Why, for Locke, may the people overthrow a government?', [
        ['Government exists to protect natural rights; when it violates them, it loses its authority', 'Correct.'],
        ['Whenever the majority dislikes it', 'He required a long train of abuses, not passing dislike.'],
        ['Never: rebellion returns us to war', 'That is Hobbes.'],
        ['Only if God commands it', 'He grounded it in natural rights and consent.'],
      ], 'Limited government and the right of resistance.', 'Locke’s politics', 1),
      mc('application', 'Rousseau says a citizen who is made to obey the general will is “forced to be free”. What does he mean?', [
        ['Obeying the common good that one wills as a citizen is true (moral) freedom, not slavery to private impulse', 'Correct.'],
        ['Freedom means doing whatever you want', 'That is natural liberty, which is given up.'],
        ['The state owns all citizens', 'He holds sovereignty belongs to the people.'],
        ['Freedom is an illusion', 'He prizes freedom.'],
      ], 'A famous and controversial claim; critics like Isaiah Berlin saw danger in it.', 'General will'),
      mc('transfer', 'Online, a game server with no moderators descends into cheating and harassment; players vote to appoint moderators with power to ban. Which theory does this most resemble?', [
        ['Hobbes: people give power to an authority to escape a war of all against all', 'Correct.'],
        ['Machiavelli’s fortuna', 'Unrelated.'],
        ['Rousseau’s noble savage', 'Rousseau thought natural humans peaceful.'],
        ['Plato’s philosopher-kings', 'The moderators are chosen by consent, not knowledge of the Good.'],
      ], 'A small-scale social contract; whether moderators should be absolute (Hobbes) or limited (Locke) is the next question.', 'Social contract', 2),
      mc('interpretation', 'Hobbes’s state of nature is war; Locke’s has natural law; Rousseau’s is peaceful. What does this difference mainly determine?', [
        ['How much power the resulting state should have', 'Correct: worse nature, stronger state (Hobbes absolute; Locke limited; Rousseau popular sovereignty).'],
        ['Whether the theories are empirical', 'All three are largely hypothetical.'],
        ['Which philosopher was older', 'Irrelevant.'],
        ['Whether God exists', 'Not the main issue.'],
      ], 'The premise about human nature drives the political conclusion.', 'Comparing contract theories'),
    ],
    refs: [sep('Thomas Hobbes'), sep('Locke’s Political Philosophy'), sep('Jean Jacques Rousseau'), sep('Contractarianism')],
  },

  /* ---------------- Unit 5: Movements ---------------- */
  {
    id: 'phil-u5-5-1',
    title: 'Hegel and Marx',
    core: `**German idealism** followed Kant: Fichte, Schelling and above all Hegel argued that reality itself is rational and mind-like.

**Georg Wilhelm Friedrich Hegel** (1770–1831). Born in Stuttgart; roommate at Tübingen seminary with the poet Hölderlin and with Schelling; finished *Phenomenology of Spirit* in Jena as Napoleon’s army took the city (he called Napoleon “the world-soul on horseback”); later professor in Berlin, the most famous philosopher in Germany. Died in a cholera epidemic.
- **Absolute idealism**: reality is the self-development of **Spirit** (*Geist*), reason coming to know itself through nature, history and culture.
- **Dialectic**: a concept, pushed to its limits, turns into its opposite; the contradiction is resolved (**aufgehoben**, “sublated”: cancelled, preserved and raised) in a richer concept. (The labels “thesis–antithesis–synthesis” are Fichte’s, not Hegel’s, but describe the rhythm.)
- **History** is “the progress of the consciousness of freedom”: in the East one was free, in Greece and Rome some, in the modern world all.
- **Master–slave dialectic**: self-consciousness needs recognition from another; the master depends on the slave, while the slave, through work, comes to a truer self-consciousness.
- “The owl of Minerva spreads its wings only with the falling of dusk”: philosophy understands an age only when it is ending.

**Karl Marx** (1818–1883). Born in Trier; studied in Berlin among the “Young Hegelians”; journalist; expelled from Germany, France and Belgium; lived in poverty in London, supported by his collaborator **Friedrich Engels**. *The Communist Manifesto* (1848, with Engels), *Capital* (vol. 1, 1867). Buried in Highgate Cemetery.
- **Historical materialism**: Hegel “stood on his head”. History is driven not by ideas but by **material** conditions: the **forces** and **relations of production**. The economic **base** shapes the **superstructure** (law, politics, religion, ideas).
- “The history of all hitherto existing society is the history of **class struggle**.” Feudal lords vs serfs; **bourgeoisie** (owners of capital) vs **proletariat** (wage workers).
- **Alienation**: under capitalism workers are estranged from the product, the process, their own human nature and each other.
- **Surplus value**: workers produce more value than their wages; the difference is profit, hence exploitation.
- **Ideology**: “the ruling ideas of each age have ever been the ideas of its ruling class.”
- “Philosophers have only interpreted the world; the point is to **change** it” (*Theses on Feuerbach*).`,
    figures: [['dialectic-triad', 'Plate VI. The dialectical movement: a position and its opposite are taken up into a richer whole, which becomes a new starting point.']],
    terms: [
      ['Dialectic', 'For Hegel, the movement of thought and reality through contradiction to a higher unity; for Marx, the same pattern in material and social conditions.'],
      ['Aufhebung (sublation)', 'Hegel’s term for overcoming a contradiction while preserving what was true in both sides.'],
      ['Historical materialism', 'Marx’s theory that economic production and class relations drive historical change.'],
      ['Alienation', 'Marx: the estrangement of workers from their labour, its products, their human essence and one another.'],
      ['Ideology', 'A set of ideas that presents the interests of a ruling class as natural or universal.'],
    ],
    example: {
      title: 'Being, nothing, becoming',
      q: 'Hegel’s *Logic* begins: pure “being”, with no qualities at all, turns out to be indistinguishable from “nothing”. How is this resolved?',
      a: 'The truth of being and nothing is **becoming**: the passing of one into the other (as in coming-to-be and ceasing-to-be). Becoming keeps both, so the contradiction is “sublated” in a richer concept. This is the dialectic’s first step.',
    },
    pitfall: ['Marx designed the Soviet Union.', 'Marx wrote very little about how a communist society should be organised and died 34 years before the Russian Revolution. Later states drew on his ideas in very different ways, and whether they followed or betrayed him is debated.'],
    checks: [
      {
        p: 'For Marx, what mainly drives historical change?',
        hint: 'He “turned Hegel on his head”.',
        choices: ['Material, economic conditions and class struggle', 'The self-development of Spirit', 'Great individuals', 'Divine providence'],
        correct: 0,
        why: 'Historical materialism: the economic base shapes ideas, not the reverse.',
      },
    ],
    qs: [
      mc('concept', 'In Marx’s theory, what is the “superstructure”?', [
        ['Law, politics, religion and ideas, shaped by the economic base', 'Correct.'],
        ['The factories and machines', 'Those are forces of production (part of the base).'],
        ['The working class', 'A class, not the superstructure.'],
        ['Hegel’s Absolute Spirit', 'Marx rejected that as the driver.'],
      ], 'Base (production) → superstructure (institutions and ideas).', 'Base and superstructure', 1),
      mc('application', 'A factory worker attaches the same bolt all day, never sees the finished car, and cannot afford one. Which concept fits?', [
        ['Alienation', 'Correct: estranged from product, process and own creativity.'],
        ['Sublation', 'That is Hegel’s logic.'],
        ['General will', 'That is Rousseau.'],
        ['Categorical imperative', 'That is Kant’s ethics.'],
      ], 'Marx’s 1844 Manuscripts list four dimensions of alienation.', 'Alienation'),
      mc('transfer', 'A sociologist argues that adverts make luxury consumption seem like a natural human need, which benefits companies. Which Marxist concept is she using?', [
        ['Ideology', 'Correct: ideas that present particular interests as natural.'],
        ['Surplus value', 'That is about labour and profit.'],
        ['Dialectic of being and nothing', 'Hegel’s logic.'],
        ['Tabula rasa', 'Locke’s empiricism.'],
      ], 'Ideology critique became central to the Frankfurt School (5.8).', 'Ideology', 2),
      mc('interpretation', 'In Hegel’s master–slave dialectic, the slave, not the master, reaches a truer self-consciousness. Why?', [
        ['Through work, the slave shapes the world and sees himself in it, while the master only consumes and depends on the slave', 'Correct.'],
        ['The slave overthrows the master by force', 'The point is about consciousness and recognition.'],
        ['The master was always secretly a slave', 'The reversal is developmental.'],
        ['Hegel defended slavery', 'He argued history moves toward freedom for all.'],
      ], 'Recognition and labour: an idea Marx took up in his theory of work.', 'Master and slave'),
    ],
    refs: [sep('Georg Wilhelm Friedrich Hegel'), sep('Hegel’s Dialectics'), sep('Karl Marx'), sep('Alienation')],
  },
  {
    id: 'phil-u5-5-2',
    title: 'Utilitarianism: Bentham and Mill',
    core: `**Utilitarianism** says the right action is the one that produces the **greatest happiness for the greatest number**. It is the best-known form of **consequentialism** (7.1).

**Jeremy Bentham** (1748–1832). London lawyer’s son who entered Oxford at 12, but found the law irrational and spent his life on legal and social reform: votes for women, decriminalising homosexuality, animal welfare, prison reform (the **Panopticon**). His preserved body (“auto-icon”) sits in a cabinet at University College London.
- “Nature has placed mankind under the governance of two sovereign masters, **pain** and **pleasure**.”
- **Principle of utility**: approve actions by their tendency to increase or decrease happiness, everyone counting equally: “each to count for one, and none for more than one”.
- **Hedonic (felicific) calculus**: measure pleasures by intensity, duration, certainty, nearness, fecundity, purity and extent.
- Quantity is what matters: “pushpin [a children’s game] is as good as poetry”, if it gives equal pleasure.
- Natural rights are “nonsense upon stilts”.
- On animals: “The question is not, Can they reason? nor, Can they talk? but, **Can they suffer?**”

**John Stuart Mill** (1806–1873). Educated intensely by his father James Mill (Greek at 3, Latin at 8); suffered a breakdown at 20 and recovered through poetry; worked at the East India Company; Member of Parliament, where he proposed votes for women. Married the philosopher **Harriet Taylor**, with whom he developed *On Liberty* (1859). *Utilitarianism* (1861), *The Subjection of Women* (1869).
- **Higher and lower pleasures**: intellectual and moral pleasures are **qualitatively** better than bodily ones. “It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied.” The test: competent judges who know both prefer the higher.
- **The harm principle** (*On Liberty*): the only reason to restrict someone’s liberty against their will is **to prevent harm to others**. Over himself, “the individual is sovereign”.
- Free speech: even false opinions should be heard, since truth gains from being challenged.

**Act vs rule utilitarianism**: judge each act by its consequences, or follow the rules whose general acceptance maximises happiness (see 7.1).`,
    terms: [
      ['Principle of utility', 'Actions are right in proportion as they tend to promote happiness, and wrong as they tend to produce the reverse.'],
      ['Hedonic calculus', 'Bentham’s method of measuring pleasures and pains by intensity, duration and other dimensions.'],
      ['Higher pleasures', 'For Mill, pleasures of the intellect, feeling and imagination, which are better in kind than bodily pleasures.'],
      ['Harm principle', 'Mill: society may restrict an individual’s liberty only to prevent harm to others.'],
    ],
    example: {
      title: 'Two evenings',
      q: 'Bentham and Mill each judge two evenings: three hours of a mindless phone game (intense, easy pleasure) or reading a demanding novel (quieter, deeper pleasure). How do they differ?',
      a: '**Bentham** counts only quantity: if the game gives more intense and longer pleasure, it wins (“pushpin is as good as poetry”). **Mill** asks what someone who has fully experienced both would prefer, and holds that the higher pleasure of the novel can outweigh a larger quantity of the lower.',
    },
    pitfall: ['Utilitarianism means doing what makes me happy.', 'It is radically **impartial**: your own happiness counts for exactly as much as any stranger’s, no more. It can demand great sacrifice.'],
    checks: [
      {
        p: 'Who distinguished higher from lower pleasures?',
        hint: '“Better Socrates dissatisfied than a fool satisfied.”',
        choices: ['Mill', 'Bentham', 'Kant', 'Epicurus'],
        correct: 0,
        why: 'Mill, *Utilitarianism* ch. 2.',
      },
    ],
    qs: [
      mc('concept', 'What is the harm principle?', [
        ['The only justification for restricting someone’s liberty is to prevent harm to others', 'Correct.'],
        ['Never do any harm to anyone', 'It is about state and social coercion, not a ban on all harm.'],
        ['Maximise happiness whatever the cost', 'That is the principle of utility.'],
        ['Harm to oneself justifies restriction', 'Mill explicitly rejected paternalism of this kind.'],
      ], 'Mill, *On Liberty* (1859).', 'Harm principle', 1),
      mc('application', 'Bentham asked of animals, “Can they suffer?” What follows for a utilitarian?', [
        ['Animal suffering counts in the moral calculation', 'Correct: Peter Singer built on this in *Animal Liberation* (1975).'],
        ['Animals have no moral status because they cannot reason', 'Bentham said reasoning is the wrong test.'],
        ['Only human pleasures count', 'Utility counts all sentient beings.'],
        ['Animals have natural rights', 'Bentham rejected natural rights as “nonsense upon stilts”.'],
      ], 'Sentience, not intelligence, is the criterion.', 'Utilitarianism and animals'),
      mc('transfer', 'A government considers banning extreme sports because participants sometimes get hurt. What would Mill say?', [
        ['The risk falls mainly on consenting adults themselves, so it should not be banned (warnings are fine)', 'Correct: self-regarding conduct.'],
        ['Ban it: any harm justifies restriction', 'Mill distinguishes harm to self from harm to others.'],
        ['Ban it if a majority dislikes it', 'He warned against the “tyranny of the majority”.'],
        ['Follow tradition', 'Mill distrusted unexamined custom.'],
      ], 'The harm principle protects self-regarding choices, even risky ones.', 'Applying the harm principle', 2),
      mc('interpretation', 'Mill says the test of which pleasure is higher is the preference of those who have experienced both. What objection might a critic raise?', [
        ['Competent judges may themselves be biased (e.g. educated elites preferring their own tastes)', 'Correct: a common charge of elitism.'],
        ['Nobody has experienced both', 'Many have.'],
        ['Pleasures cannot be compared at all', 'Mill and Bentham both compare them; the issue is how.'],
        ['The test makes Mill a Kantian', 'It remains a utilitarian test.'],
      ], 'Also debated: does ranking qualities of pleasure smuggle in a non-hedonistic value?', 'Higher pleasures'),
    ],
    refs: [sep('Jeremy Bentham'), sep('John Stuart Mill'), sep('The History of Utilitarianism')],
  },
  {
    id: 'phil-u5-5-3',
    title: 'Schopenhauer, Kierkegaard and Nietzsche',
    core: `Three nineteenth-century rebels against Hegel’s system, who put **will**, **the individual** and **life** at the centre. They are forerunners of existentialism.

**Arthur Schopenhauer** (1788–1860). Son of a Danzig merchant; lectured in Berlin at the same hour as Hegel to make students choose (almost none came); lived alone in Frankfurt with his poodles. *The World as Will and Representation* (1818).
- Kant’s thing-in-itself is **Will**: a blind, striving force behind all nature, felt within us as desire.
- Life is suffering: we swing between the pain of unsatisfied desire and the boredom of satisfaction. **Pessimism**.
- Relief comes through **art** (above all music, a direct copy of the Will), **compassion**, and ascetic denial of the will. Influenced by Hindu and Buddhist texts.

**Søren Kierkegaard** (1813–1855, Copenhagen). Broke off his engagement to Regine Olsen; wrote under many pseudonyms; attacked the Danish state church. Often called the **father of existentialism**. *Either/Or* (1843), *Fear and Trembling* (1843), *The Sickness unto Death* (1849).
- “**Subjectivity is truth**”: what matters is not objective doctrine but how an individual lives it.
- Three **stages** of life: **aesthetic** (pleasure, avoiding commitment), **ethical** (duty, universal rules), **religious** (personal relation to God).
- The **leap of faith**: Abraham, told to sacrifice Isaac, goes beyond ethics (the “teleological suspension of the ethical”); faith is not proved by reason.
- **Anxiety** is “the dizziness of freedom”.

**Friedrich Nietzsche** (1844–1900). Son of a Lutheran pastor in Röcken, Prussia; professor of classical philology at Basel at 24; resigned through ill health; wandered Switzerland and Italy; collapsed into madness in Turin in 1889. His sister later edited his work for German nationalists, distorting it (he despised antisemitism). *The Birth of Tragedy*, *Thus Spoke Zarathustra*, *Beyond Good and Evil*, *On the Genealogy of Morality*.
- “**God is dead**”: belief in God has collapsed in modern Europe, and the values built on it will fall too: the threat of **nihilism**.
- **Master and slave morality**: “good/bad” of the strong became “good/evil” of the weak, through **ressentiment**. Christian morality is slave morality.
- **Will to power**: the basic drive of life is to grow, overcome and create.
- **Übermensch** (overman): one who creates new values. **Eternal recurrence**: could you will to live your life again, infinitely? **Amor fati**: love your fate.
- **Perspectivism**: “there are no facts, only interpretations.”`,
    terms: [
      ['Pessimism', 'Schopenhauer’s view that existence is essentially suffering, driven by a blind will.'],
      ['Leap of faith', 'Kierkegaard: commitment to God that cannot be justified by reason, made by the individual in passion.'],
      ['Nihilism', 'The belief, or condition, that life has no meaning or value; Nietzsche diagnosed it as the danger after the “death of God”.'],
      ['Will to power', 'Nietzsche’s term for the basic drive of living things to grow, overcome and express their strength.'],
      ['Eternal recurrence', 'Nietzsche’s thought experiment: would you accept living your life again, identically, forever?'],
    ],
    example: {
      title: 'The heaviest weight',
      q: 'In *The Gay Science* §341 a demon tells you that you must live this life again and again, every pain and joy, in the same order. Would you curse him or bless him? How is this a test?',
      a: 'It is a test of **affirmation**: whether you can say yes to your life as it is, without hoping for another world or a different past. For Nietzsche, the ideal is to “crave nothing more fervently” than this recurrence: **amor fati**.',
    },
    pitfall: ['Nietzsche was a Nazi philosopher.', 'Nazi propagandists used a version of his work edited by his antisemitic sister. Nietzsche himself mocked German nationalism, broke with Wagner partly over antisemitism, and wrote “I will have all antisemites shot” in a late letter.'],
    checks: [
      {
        p: 'Which philosopher described three stages of existence: aesthetic, ethical, religious?',
        hint: 'A Danish writer of pseudonymous books.',
        choices: ['Kierkegaard', 'Nietzsche', 'Schopenhauer', 'Hegel'],
        correct: 0,
        why: 'Kierkegaard, in *Either/Or* and *Stages on Life’s Way*.',
      },
    ],
    qs: [
      mc('concept', 'What did Nietzsche mean by “God is dead”?', [
        ['Belief in God has lost its power in modern culture, and with it the foundation of traditional values', 'Correct.'],
        ['God literally died', 'It is a cultural diagnosis.'],
        ['Atheism has been proved by science', 'He is describing a cultural event, not a proof.'],
        ['Christians killed God', 'The madman says “we have killed him”: all of us, by modern life.'],
      ], '*The Gay Science* §125: the event is too great for people to grasp yet.', '“God is dead”', 1),
      mc('application', 'Schopenhauer said music is special among the arts. Why?', [
        ['It does not copy appearances but expresses the Will itself', 'Correct.'],
        ['It is the most pleasurable', 'His point is metaphysical.'],
        ['It is the most rational', 'He linked it to will, not reason.'],
        ['It teaches moral rules', 'It offers release, not rules.'],
      ], 'Art, especially music, briefly frees us from the striving of the will.', 'Schopenhauer on art'),
      mc('transfer', 'A student must choose between a safe career her family wants and a risky vocation she feels called to; no argument settles it. Which thinker most directly addresses this?', [
        ['Kierkegaard: the individual must choose and commit without objective certainty', 'Correct: subjectivity, anxiety, the leap.'],
        ['Bentham: calculate the pleasures', 'Possible, but Kierkegaard addresses the existential weight of the choice.'],
        ['Plato: ask a philosopher-king', 'No.'],
        ['Hegel: wait for history', 'No.'],
      ], 'Kierkegaard’s “either/or”: life choices define the self.', 'Existential choice', 2),
      mc('interpretation', 'In the *Genealogy*, Nietzsche says “good versus evil” began when the weak, resenting the strong, called the strong “evil”. What is his method?', [
        ['Genealogy: explaining where values came from to question their authority', 'Correct.'],
        ['Deduction from axioms', 'That is Spinoza’s style.'],
        ['The hedonic calculus', 'Bentham.'],
        ['Phenomenological description', 'That is Husserl’s method.'],
      ], 'Tracing the history of a value can unsettle its claim to be eternal; Foucault later adopted the method (5.8).', 'Genealogy'),
    ],
    refs: [sep('Arthur Schopenhauer'), sep('Søren Kierkegaard'), sep('Friedrich Nietzsche')],
  },
  {
    id: 'phil-u5-5-4',
    title: 'Existentialism: Sartre, Beauvoir, Camus',
    core: `**Existentialism** is a twentieth-century movement, centred in Paris after the Second World War, about **human existence**: freedom, choice, responsibility, anxiety, authenticity and meaning in a world without given purpose.

**Jean-Paul Sartre** (1905–1980, Paris). Teacher, prisoner of war in 1940, resistance writer, novelist (*Nausea*), playwright (*No Exit*: “hell is other people”). Refused the Nobel Prize in Literature in 1964. *Being and Nothingness* (1943), *Existentialism Is a Humanism* (1946).
- “**Existence precedes essence**”: a paper-knife is designed for a purpose before it exists; humans are not. We first exist, then define ourselves by our choices.
- We are “**condemned to be free**”: even not choosing is a choice. We are totally **responsible**.
- **Bad faith** (*mauvaise foi*): denying our freedom by pretending we are fixed things. His example: a waiter who acts the role too perfectly, as if he were just a waiter.
- **Anguish**: in choosing for myself, I choose an image of what humans should be.
- Humans are **being-for-itself** (conscious, free) versus things, **being-in-itself**.

**Simone de Beauvoir** (1908–1986, Paris). Passed the agrégation second only to Sartre (her lifelong partner); novelist (*The Mandarins*, Prix Goncourt 1954). *The Ethics of Ambiguity* (1947), **The Second Sex** (1949), a founding text of modern feminism.
- “**One is not born, but rather becomes, a woman.**” Femininity is a social construction, not a biological destiny.
- Woman has been made the **Other**: man is the Subject, the norm; woman is defined relative to him.
- Freedom is ethical only if it wills the freedom of others too.

**Albert Camus** (1913–1960). Born in poverty in French Algeria; goalkeeper; resistance editor of *Combat*; Nobel Prize 1957; died in a car crash. Rejected the “existentialist” label. *The Stranger* (1942), *The Myth of Sisyphus* (1942), *The Plague* (1947), *The Rebel* (1951).
- **The absurd**: the clash between our demand for meaning and the silent, indifferent universe.
- Three responses: physical suicide, “philosophical suicide” (a leap to faith or a system), or **revolt**: living fully, lucidly, without appeal.
- Sisyphus, condemned to roll a rock uphill forever: “**One must imagine Sisyphus happy.**”

Others: **Karl Jaspers**, **Gabriel Marcel** (Christian existentialism), **Maurice Merleau-Ponty** (the lived body).`,
    terms: [
      ['Existence precedes essence', 'Sartre: humans have no pre-given nature; they create their essence through their choices.'],
      ['Bad faith', 'Self-deception in which one denies one’s freedom, treating oneself as a fixed object or as determined by role or circumstance.'],
      ['Authenticity', 'Living in full acknowledgement of one’s freedom and responsibility.'],
      ['The absurd', 'Camus: the confrontation between the human need for meaning and the unreasonable silence of the world.'],
      ['The Other', 'Beauvoir: the position of one defined in relation to a dominant subject (woman relative to man).'],
    ],
    example: {
      title: 'Sartre’s student',
      q: 'During the war, a student asks Sartre whether to join the Free French or stay with his mother, who lives only for him. Neither Christian nor Kantian ethics settles it. What does Sartre answer?',
      a: '“You are free, therefore choose, that is to say, invent.” No moral system can decide for him; even asking a particular adviser is already a choice. The point is not that anything goes, but that he alone is responsible for the choice and through it defines who he is.',
    },
    pitfall: ['Existentialism says life is meaningless, so nothing matters.', 'Existentialists say life has no **given** meaning, so **we** must create it, and we are fully responsible for doing so. Camus explicitly argued against despair and suicide.'],
    checks: [
      {
        p: '“One is not born, but rather becomes, a woman” is from…',
        hint: 'A founding text of modern feminism (1949).',
        choices: ['Beauvoir, *The Second Sex*', 'Sartre, *Being and Nothingness*', 'Camus, *The Myth of Sisyphus*', 'Mill, *The Subjection of Women*'],
        correct: 0,
        why: 'Beauvoir, *The Second Sex*, Volume II.',
      },
    ],
    qs: [
      mc('concept', 'What does “existence precedes essence” mean?', [
        ['Humans exist first and then make themselves what they are through choices', 'Correct.'],
        ['Objects exist before their designs', 'Sartre says the reverse for artefacts.'],
        ['Essences are more real than existing things', 'That is Platonism.'],
        ['God gives each person an essence at birth', 'Sartre’s atheism denies this.'],
      ], 'No human nature fixed in advance.', 'Sartre', 1),
      mc('application', 'Someone says, “I can’t help being lazy, it’s just who I am.” In Sartre’s terms this is…', [
        ['Bad faith', 'Correct: treating a pattern of choices as a fixed nature.'],
        ['Authenticity', 'Authenticity owns one’s freedom.'],
        ['The absurd', 'That concerns the world’s silence.'],
        ['Revolt', 'That is Camus.'],
      ], 'Bad faith hides freedom behind a fixed label.', 'Bad faith'),
      mc('transfer', 'A nurse in a long epidemic keeps working without belief that it will end or has any higher meaning, simply because people need help. Which work by Camus portrays such a figure?', [
        ['*The Plague*, with Dr Rieux', 'Correct: solidarity and decency without metaphysical consolation.'],
        ['*The Second Sex*', 'That is Beauvoir.'],
        ['*Nausea*', 'That is Sartre’s novel.'],
        ['*Thus Spoke Zarathustra*', 'Nietzsche.'],
      ], 'Revolt can be collective: acting against suffering is meaningful without cosmic meaning.', 'Camus and revolt', 2),
      mc('interpretation', 'Why must we “imagine Sisyphus happy”?', [
        ['Because by lucidly accepting and owning his task, he is superior to his fate', 'Correct.'],
        ['Because the gods released him', 'They did not.'],
        ['Because the rock finally stays at the top', 'It never does.'],
        ['Because he forgets what he is doing', 'Camus stresses lucidity, not forgetting.'],
      ], '“The struggle itself toward the heights is enough to fill a man’s heart.”', 'The absurd hero'),
    ],
    refs: [sep('Existentialism'), sep('Jean-Paul Sartre'), sep('Simone de Beauvoir'), sep('Albert Camus')],
  },
  {
    id: 'phil-u5-5-5',
    title: 'Phenomenology: Husserl and Heidegger',
    core: `**Phenomenology** is the study of the structures of **experience** as it is lived, from the first-person point of view. Its slogan: “**To the things themselves!**”

**Edmund Husserl** (1859–1938). Born in Prossnitz, Moravia; first a mathematician; professor at Göttingen and Freiburg; as a Jew, barred from the university under the Nazis in 1933. *Logical Investigations* (1900–01), *Ideas* (1913).
- **Intentionality** (from his teacher Franz Brentano): consciousness is always consciousness **of** something. To fear is to fear something; to see is to see something.
- **Epoché** or **bracketing**: suspend the “natural attitude” (the assumption that the world exists independently) to describe exactly how things are given in experience.
- **Eidetic variation**: imagine variations of an experience to find its essential features.
- The **lifeworld** (*Lebenswelt*): the world of everyday experience that science presupposes.

**Martin Heidegger** (1889–1976). Born in Meßkirch, Baden; Husserl’s assistant and successor at Freiburg. **Being and Time** (1927). As rector of Freiburg in 1933–34 he joined the Nazi party, a disgrace his notebooks (published 2014) made worse; his philosophy remains hugely influential but his conduct is a lasting moral problem.
- The **question of Being**: what does it mean *to be*? Philosophy has forgotten it.
- **Dasein** (“being-there”): the human way of being, the being for whom its own being is an issue.
- **Being-in-the-world**: we are not minds facing objects; we are always already involved. A hammer is first **ready-to-hand** (used without thinking), only **present-at-hand** (an object to inspect) when it breaks.
- **Thrownness**: we find ourselves in a world we did not choose. **Das Man** (“the they”): we live as “one” lives, inauthentically.
- **Being-towards-death**: facing our own death individualises us and makes **authentic** existence possible.

Influenced existentialism (Sartre), hermeneutics (**Gadamer**), deconstruction (Derrida) and embodied cognitive science (**Merleau-Ponty**).`,
    terms: [
      ['Phenomenology', 'The descriptive study of the structures of conscious experience as experienced from the first-person point of view.'],
      ['Intentionality', 'The “aboutness” of consciousness: every mental act is directed at an object.'],
      ['Bracketing (epoché)', 'Husserl: suspending belief in the external world to focus on how things appear.'],
      ['Dasein', 'Heidegger’s term for human existence, the being that asks what being means.'],
      ['Ready-to-hand', 'Heidegger: the way tools show up in skilled use, before we reflect on them as objects.'],
    ],
    example: {
      title: 'The broken hammer',
      q: 'You hammer a nail without noticing the hammer at all. Then the head flies off. What changes, according to Heidegger?',
      a: 'In use, the hammer was **ready-to-hand**: transparent, part of a web of tasks (nail, board, shelf, home). When it breaks it becomes **present-at-hand**: an object with properties to inspect. Heidegger argues the practical mode is more basic, so the theoretical “subject looking at objects” view of Descartes gets things backwards.',
    },
    pitfall: ['Phenomenology is introspective psychology.', 'Husserl insisted it studies the **essential structures** of any experience (what it is to perceive, remember, imagine), not facts about one person’s mind. It is a priori description, not an empirical survey.'],
    checks: [
      {
        p: '“All consciousness is consciousness of something.” This is the thesis of…',
        hint: 'Brentano’s term, central to Husserl.',
        choices: ['Intentionality', 'Bracketing', 'Thrownness', 'The absurd'],
        correct: 0,
        why: 'Intentionality: the directedness of mental acts.',
      },
    ],
    qs: [
      mc('concept', 'What is the aim of Husserl’s “bracketing”?', [
        ['To suspend assumptions about the external world and describe experience as it is given', 'Correct.'],
        ['To prove the external world does not exist', 'He suspends judgement, he does not deny.'],
        ['To measure brain activity', 'Phenomenology is not neuroscience.'],
        ['To analyse the logic of language', 'That is analytic philosophy.'],
      ], 'The phenomenological reduction.', 'Bracketing', 1),
      mc('application', 'A pianist plays a piece without thinking about her fingers, but when a key sticks she suddenly notices it. Which distinction does this illustrate?', [
        ['Ready-to-hand vs present-at-hand', 'Correct.'],
        ['Analytic vs synthetic', 'That is about judgements.'],
        ['Phenomena vs noumena', 'That is Kant.'],
        ['Base vs superstructure', 'That is Marx.'],
      ], 'Skilled coping first; detached observation when something breaks down.', 'Heidegger on tools'),
      mc('transfer', 'A robotics researcher argues that robots fail at everyday tasks because they model the world as objects with properties, while humans cope skilfully without explicit models. Which philosopher’s ideas fit, and who made this critique of AI?', [
        ['Heidegger; Hubert Dreyfus in *What Computers Can’t Do* (1972)', 'Correct.'],
        ['Descartes; Alan Turing', 'Descartes’ subject–object model is what is criticised; Turing was an AI optimist.'],
        ['Hume; Bertrand Russell', 'Not this critique.'],
        ['Plato; Aristotle', 'No.'],
      ], 'Dreyfus used Heidegger and Merleau-Ponty against classical AI.', 'Phenomenology and AI', 2),
      mc('interpretation', 'Heidegger says that facing one’s own death makes authentic existence possible. Why?', [
        ['Death is the one possibility no one can take over for me, so facing it pulls me out of living as “one” lives', 'Correct.'],
        ['Because life is meaningless', 'He is not making Camus’ point.'],
        ['Because heaven rewards the authentic', 'Not a religious claim.'],
        ['Because fear makes people obedient', 'Opposite: it frees from conformity.'],
      ], 'Being-towards-death individualises Dasein.', 'Being-towards-death'),
    ],
    refs: [sep('Phenomenology'), sep('Edmund Husserl'), sep('Martin Heidegger')],
  },
  {
    id: 'phil-u5-5-6',
    title: 'Analytic Philosophy: Frege, Russell, Wittgenstein',
    core: `**Analytic philosophy**, dominant in English-speaking universities since about 1900, treats many philosophical problems as problems of **logic and language**, and prizes clarity and rigorous argument. This is the “**linguistic turn**”.

**Gottlob Frege** (1848–1925). Mathematics professor at Jena, barely known in his lifetime. Invented modern **predicate logic** (*Begriffsschrift*, 1879), with quantifiers (“for all”, “there exists”), the biggest advance since Aristotle. Tried to derive arithmetic from logic (**logicism**). Distinguished **sense** and **reference** (8.3).

**Bertrand Russell** (1872–1970). Grandson of a British prime minister; Cambridge logician; jailed in 1918 for pacifism and again in 1961, aged 89, for nuclear-disarmament protest; Nobel Prize in Literature 1950.
- **Russell’s paradox** (1901): the set of all sets that do not contain themselves both does and does not contain itself. It wrecked Frege’s system.
- *Principia Mathematica* (1910–13, with A. N. Whitehead): logicism with a theory of types.
- **Theory of descriptions** (“On Denoting”, 1905): “The present King of France is bald” means “there is exactly one present King of France, and he is bald”, which is simply false, not meaningless. Grammar can mislead about logical form.
- *A History of Western Philosophy* (1945).

**Ludwig Wittgenstein** (1889–1951). Born into one of the richest families of Vienna; studied engineering, then logic with Russell; wrote the *Tractatus* in the trenches of the First World War; gave away his fortune; taught primary school in rural Austria; returned to Cambridge as professor. Two philosophies:
- **Early** (*Tractatus Logico-Philosophicus*, 1921): language **pictures** facts; a proposition is meaningful if it shares logical form with a possible state of affairs. Ethics, aesthetics and the meaning of life cannot be said, only shown. “**Whereof one cannot speak, thereof one must be silent.**”
- **Late** (*Philosophical Investigations*, 1953): the meaning of a word is its **use** in a **language-game**, part of a “form of life”. Concepts like “game” have no common essence, only **family resemblances**. The **private language argument**: a language only one person could understand is impossible. Philosophy should cure confusions: “to show the fly the way out of the fly-bottle”.

**Logical positivism** (the **Vienna Circle**: Schlick, Carnap, Neurath; in English, **A. J. Ayer**, *Language, Truth and Logic*, 1936): the **verification principle**: a statement is meaningful only if it is analytic or empirically verifiable. Metaphysics, ethics and theology are literally **meaningless**. Problem: the principle itself is neither analytic nor verifiable.

Later analytic figures: **Quine** (against the analytic/synthetic distinction), **Kripke**, **Rawls**, **Lewis**, **Anscombe**.`,
    terms: [
      ['Linguistic turn', 'The twentieth-century shift to treating philosophical problems as problems about language and logic.'],
      ['Predicate logic', 'Frege’s logic of quantifiers (“all”, “some”) and predicates, the basis of modern formal logic.'],
      ['Theory of descriptions', 'Russell’s analysis of “the F” as “there is exactly one F, and it…”.'],
      ['Language-game', 'Late Wittgenstein: a practice of using words in a context, in which they get their meaning.'],
      ['Verification principle', 'Logical positivism: a non-analytic statement is meaningful only if it can be verified by experience.'],
    ],
    example: {
      title: 'What is a game?',
      q: 'Wittgenstein asks what all games have in common. Try: winning? competition? rules? fun?',
      a: 'Patience (solitaire) has no competitor; ring-a-ring-a-roses has no winner; some games are not fun; Calvinball has no fixed rules. There is no single common feature, only overlapping similarities, like the resemblances in a family: **family resemblance**. This challenges the Socratic hunt for definitions (1.4).',
    },
    pitfall: ['Analytic philosophy is only about words, not reality.', 'Analysing language is a method to make claims about reality precise. Analytic philosophers work on minds, ethics, causation, free will and science as much as anyone; they just insist on clear formulation first.'],
    checks: [
      {
        p: 'According to the later Wittgenstein, the meaning of a word is…',
        hint: 'Look at how it is used.',
        choices: ['Its use in the language', 'The object it pictures', 'The idea in the speaker’s mind', 'Its dictionary definition'],
        correct: 0,
        why: '*Philosophical Investigations* §43: “the meaning of a word is its use in the language.”',
      },
    ],
    qs: [
      mc('concept', 'What did the verification principle claim?', [
        ['A statement is meaningful only if it is analytic or empirically verifiable', 'Correct.'],
        ['Every statement can be verified', 'It denied this, calling unverifiable ones meaningless.'],
        ['Truth is what works', 'That is pragmatism.'],
        ['Meaning is use', 'Late Wittgenstein.'],
      ], 'Logical positivism: metaphysics is nonsense.', 'Verificationism', 1),
      mc('application', 'Russell analyses “The present King of France is bald”. Since France has no king, the sentence is…', [
        ['False, because it claims there exists exactly one present King of France', 'Correct.'],
        ['Meaningless', 'Russell’s point is that it is meaningful.'],
        ['True', 'There is no such king to be bald.'],
        ['Neither true nor false (Russell’s view)', 'That was Strawson’s later reply, not Russell’s.'],
      ], 'Descriptions hide an existence claim.', 'Theory of descriptions'),
      mc('transfer', 'Apply the verification principle to the verification principle itself. What happens?', [
        ['It is neither analytic nor empirically verifiable, so by its own standard it is meaningless', 'Correct: self-refutation.'],
        ['It is verified by experience', 'No observation could verify it.'],
        ['It is true by definition', 'It is not a definitional truth.'],
        ['Nothing: principles are exempt', 'That is special pleading.'],
      ], 'Self-refutation was a central reason logical positivism collapsed.', 'Self-refutation', 2),
      mc('interpretation', 'Russell’s paradox concerns the set of all sets that are not members of themselves. Why did it matter so much?', [
        ['It showed Frege’s basic law of logic led to contradiction, so the foundations of mathematics needed rebuilding', 'Correct.'],
        ['It proved mathematics is useless', 'It led to set theory with careful axioms.'],
        ['It was a joke', 'It was devastating for logicism.'],
        ['It proved God exists', 'Unrelated.'],
      ], 'Frege received Russell’s letter as his second volume was in press.', 'Russell’s paradox'),
    ],
    refs: [sep('Analytic Philosophy'), sep('Gottlob Frege'), sep('Bertrand Russell'), sep('Ludwig Wittgenstein'), sep('Logical Empiricism')],
  },
  {
    id: 'phil-u5-5-7',
    title: 'Pragmatism: Peirce, James, Dewey',
    core: `**Pragmatism** is the first major American philosophy (from about 1870). It judges ideas by their **practical consequences**: what difference would it make if this were true?

**Charles Sanders Peirce** (1839–1914, Cambridge, Massachusetts). Scientist at the US Coast Survey, logician and founder of semiotics; lost his job and died in poverty, his work largely unpublished.
- **The pragmatic maxim** (1878): our idea of an object is our idea of its conceivable practical effects. “Hard” means it will not be scratched by many other substances.
- Inquiry starts from **doubt** and aims at settled **belief**. The scientific method is the best way to fix belief, since it is self-correcting.
- **Fallibilism**: any belief might be wrong. Truth is the opinion inquirers would agree on in the long run. Coined **abduction** (1.2).

**William James** (1842–1910). Trained in medicine; taught at Harvard; founded American psychology (*The Principles of Psychology*, 1890); brother of novelist Henry James. *Pragmatism* (1907), *The Varieties of Religious Experience* (1902).
- A true belief is one that “works”: that leads us successfully through experience; “truth **happens** to an idea”.
- **The will to believe**: when a choice is live, forced and momentous, and evidence cannot settle it, we may believe on passionate grounds (e.g. religious faith).
- **Stream of consciousness**: thought flows, it is not a chain of separate ideas.

**John Dewey** (1859–1952, Vermont/Chicago/Columbia). Educational reformer; founded the Laboratory School in Chicago. *Democracy and Education* (1916). He visited Turkey in 1924 at the invitation of the new Republic and wrote a report on its school system.
- **Instrumentalism**: ideas are tools for solving problems.
- **Learning by doing**: education should be active, experimental and democratic.
- Democracy is not just a voting system but “a mode of associated living”.

Later pragmatists: **Richard Rorty** and **Hilary Putnam**.`,
    terms: [
      ['Pragmatic maxim', 'Peirce: the meaning of a concept lies in its conceivable practical consequences.'],
      ['Fallibilism', 'The view that any of our beliefs could turn out to be mistaken.'],
      ['Pragmatist theory of truth', 'Roughly, truth is what works in inquiry or what inquiry would ultimately agree on.'],
      ['Instrumentalism', 'Dewey: ideas and theories are tools for dealing with problems, judged by how well they work.'],
    ],
    example: {
      title: 'James and the squirrel',
      q: 'A squirrel clings to a tree trunk; a man walks round the tree, but the squirrel keeps moving round the trunk to stay opposite him. Does the man go round the squirrel? James’s friends argued for ages. How did he settle it?',
      a: 'It depends on what “go round” means in practice. If it means pass north, east, south and west of it, yes; if it means front, side, back and other side, no. Once the practical meaning is fixed, the dispute vanishes. That is the pragmatic method: disputes with no practical difference are merely verbal.',
    },
    pitfall: ['Pragmatism says whatever is useful to believe is true.', 'Peirce rejected that reading (he renamed his view “pragmaticism” to distance it). “Works” means works in the long run of inquiry and experience, not convenient or comforting.'],
    checks: [
      {
        p: '“Learning by doing” is associated with…',
        hint: 'An educational reformer who visited Turkey in 1924.',
        choices: ['Dewey', 'Peirce', 'James', 'Russell'],
        correct: 0,
        why: 'Dewey’s progressive education.',
      },
    ],
    qs: [
      mc('concept', 'According to the pragmatic maxim, what is the meaning of a concept?', [
        ['The conceivable practical effects of the object we conceive', 'Correct.'],
        ['Its dictionary definition', 'Peirce wanted something more operational.'],
        ['The Form it participates in', 'Plato.'],
        ['The feeling it gives us', 'Not Peirce’s view.'],
      ], 'Peirce, “How to Make Our Ideas Clear” (1878).', 'Pragmatic maxim', 1),
      mc('application', 'Two people argue whether a theory of dark matter is “true”. A pragmatist asks first…', [
        ['What different predictions or observations would follow if it were true', 'Correct.'],
        ['Who proposed it', 'Ad hominem.'],
        ['Whether it is beautiful', 'Aesthetic but not pragmatic.'],
        ['Whether it is a priori', 'Not the pragmatist’s first question.'],
      ], 'Cash out claims in experiential differences.', 'Pragmatic method'),
      mc('transfer', 'A school replaces lectures with student-run gardens where children measure growth, keep logs and fix problems. Whose philosophy is this?', [
        ['Dewey’s', 'Correct: experiential, problem-based learning.'],
        ['Plato’s', 'Plato’s education is a climb to the Forms.'],
        ['Hobbes’s', 'No.'],
        ['Nietzsche’s', 'No.'],
      ], 'Education as active inquiry and democratic community.', 'Dewey and education', 2),
      mc('interpretation', 'James argues that in a “live, forced and momentous” choice that evidence cannot settle, it can be rational to believe on passional grounds. Which philosopher was he answering, who said “it is wrong always, everywhere, and for anyone, to believe anything upon insufficient evidence”?', [
        ['W. K. Clifford', 'Correct: “The Ethics of Belief” (1877).'],
        ['David Hume', 'Hume is relevant but the quotation is Clifford’s.'],
        ['Kierkegaard', 'Kierkegaard would agree more with James.'],
        ['Descartes', 'Not the quotation.'],
      ], 'Clifford vs James is the classic debate on the ethics of belief.', 'The will to believe'),
    ],
    refs: [sep('Pragmatism'), sep('Charles Sanders Peirce'), sep('William James'), sep('John Dewey')],
  },
  {
    id: 'phil-u5-5-8',
    title: 'Critical Theory, Structuralism and Postmodernism',
    core: `Twentieth-century **Continental** philosophy (mainly French and German) turned to society, culture, power and language.

**Critical theory: the Frankfurt School** (Institute for Social Research, Frankfurt, founded 1923; in exile in New York during Nazism).
- **Max Horkheimer** and **Theodor Adorno**, *Dialectic of Enlightenment* (1944): enlightenment reason, meant to free us, became **instrumental reason** (calculating means, never questioning ends), leading to domination. The **culture industry** mass-produces entertainment that pacifies.
- **Herbert Marcuse**, *One-Dimensional Man* (1964): consumer society absorbs dissent.
- **Jürgen Habermas** (b. 1929): defends reason as **communicative**: legitimacy comes from free, equal, rational discussion in the **public sphere** (the “ideal speech situation”).
- Aim: theory that **criticises** society in order to emancipate, not merely describes it.

**Structuralism** (1950s–60s): meaning comes from **systems of differences**, not from things.
- **Ferdinand de Saussure** (linguist): a **sign** = signifier (sound) + signified (concept); their link is **arbitrary**, and a word means by contrast with others (“cat” is not “bat”, not “cap”).
- **Claude Lévi-Strauss** applied this to myths and kinship.

**Post-structuralism and postmodernism**
- **Michel Foucault** (1926–1984, Poitiers/Paris): studied madness, prisons and sexuality historically. **Power/knowledge**: knowledge is produced within relations of power, and power works not just by repression but by **discipline** and normalisation. *Discipline and Punish* (1975) uses Bentham’s Panopticon as a model of modern society.
- **Jacques Derrida** (1930–2004, born in Algiers): **deconstruction** reads a text to show how its key oppositions (speech/writing, presence/absence, nature/culture) rank one term over another and undermine themselves. **Différance**: meaning is always deferred.
- **Jean-François Lyotard**, *The Postmodern Condition* (1979): postmodernism is “**incredulity towards metanarratives**”: grand stories of progress, emancipation or history (Hegel’s, Marx’s) have lost credibility.
- **Jean Baudrillard**: **simulacra**, copies without originals; the media world becomes “hyperreal”.

Critics (Habermas, analytic philosophers, the 1996 Sokal hoax) charge postmodernism with obscurity and relativism; defenders say it exposes hidden assumptions and power.`,
    terms: [
      ['Critical theory', 'Frankfurt School social philosophy aimed at criticising and transforming society, not just describing it.'],
      ['Instrumental reason', 'Reason used only to find efficient means to given ends, without questioning the ends.'],
      ['Power/knowledge', 'Foucault: power and knowledge produce each other; institutions shape what counts as true.'],
      ['Deconstruction', 'Derrida’s method of reading that exposes the unstable hierarchies of opposed terms in a text.'],
      ['Metanarrative', 'A grand, all-explaining story (progress, emancipation, history’s goal); Lyotard defined postmodernism as distrust of them.'],
    ],
    example: {
      title: 'The Panopticon',
      q: 'Bentham designed a prison with a central tower from which a guard could see every cell, while prisoners could never tell if they were watched. Why did Foucault see this as a model of modern society?',
      a: 'Because prisoners who might always be watched start to **watch themselves**: power becomes internalised and needs no chains. Foucault saw the same mechanism in schools, factories, hospitals and armies: timetables, exams, records and surveillance that produce “docile bodies”. (Think also of social media and CCTV.)',
    },
    pitfall: ['Postmodernism says nothing is true.', 'Most of these thinkers question **how** truths are produced and who benefits, and distrust single grand narratives. Foucault, for instance, did meticulous historical research; claiming “nothing is true” would undercut their own critiques.'],
    checks: [
      {
        p: '“Incredulity towards metanarratives” defines postmodernism according to…',
        hint: '*The Postmodern Condition*, 1979.',
        choices: ['Lyotard', 'Foucault', 'Derrida', 'Habermas'],
        correct: 0,
        why: 'Jean-François Lyotard.',
      },
    ],
    qs: [
      mc('concept', 'What did Saussure mean by saying the sign is arbitrary?', [
        ['There is no natural link between a word’s sound and its concept', 'Correct: “tree”, “arbre”, “ağaç” all work.'],
        ['Words can mean anything a speaker wants', 'Meaning is fixed by the shared system.'],
        ['Language is random noise', 'Language is a structured system.'],
        ['Words picture facts', 'That is the early Wittgenstein.'],
      ], 'Meaning comes from differences within a system.', 'Structuralism', 1),
      mc('application', 'Adorno criticises pop music as standardised products that make listeners passive. Which concept is this?', [
        ['The culture industry', 'Correct.'],
        ['The general will', 'Rousseau.'],
        ['Différance', 'Derrida.'],
        ['The ideal speech situation', 'Habermas.'],
      ], '*Dialectic of Enlightenment* (1944).', 'Culture industry'),
      mc('transfer', 'A fitness app gives you scores, streaks and rankings, and you begin to regulate your sleep and eating to please it. Which thinker’s analysis fits best?', [
        ['Foucault: disciplinary power that works through self-monitoring and norms', 'Correct.'],
        ['Hobbes: absolute sovereign power', 'There is no sovereign forcing you.'],
        ['Saussure: arbitrary signs', 'Not about power.'],
        ['Peirce: fallibilism', 'Unrelated.'],
      ], 'Modern power normalises through measurement and self-surveillance.', 'Foucault today', 2),
      mc('interpretation', 'Habermas, though a Frankfurt School heir, criticised Foucault and Derrida. On what ground, mainly?', [
        ['That by treating reason as mere power they undercut the rational grounds for their own critique', 'Correct: a performative contradiction.'],
        ['That they were too optimistic about reason', 'Habermas is the optimist here.'],
        ['That they ignored language', 'They focus heavily on language.'],
        ['That they defended capitalism', 'Not the issue.'],
      ], 'Habermas, *The Philosophical Discourse of Modernity* (1985).', 'Debates in critical theory'),
    ],
    refs: [sep('Critical Theory'), sep('Michel Foucault'), sep('Jacques Derrida'), sep('Postmodernism'), sep('Jürgen Habermas')],
  },
];
