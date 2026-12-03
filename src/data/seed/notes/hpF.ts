import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';

const r = String.raw;

/**
 * History of Philosophy Units 11–12: Analytic and contemporary philosophy.
 * Every date and number in a numeric answer is listed and recomputed in
 * docs/verification/history_of_philosophy_check.py.
 */
export const hpF: NoteSpec[] = [
  /* ---------------- Unit 11: Analytic Philosophy ---------------- */
  {
    id: 'hp-u11-11-1',
    title: 'Frege and Russell',
    core: r`Gottlob Frege (1848–1925) and Bertrand Russell (1872–1970) created modern logic and used it to analyse language and the foundations of mathematics. Analytic philosophy grew from their work.

**Context.** Frege, a mathematician at Jena, wanted to show that arithmetic is a branch of logic, and invented a new notation for quantifiers. Russell, at Cambridge, pursued the same goal and, with Whitehead, wrote *Principia Mathematica*. He was also a public campaigner for peace.

**Central question.** What is the logical form of our thoughts and sentences, and can mathematics be derived from logic?

**Key ideas.** Quantifiers (“for all”, “there exists”) and variables let logic express generality precisely. Sense and reference: “the morning star” and “the evening star” refer to the same planet but have different senses, which is why “the morning star is the evening star” is informative. Logicism: numbers can be defined from logical notions. Russell’s paradox: the set of all sets that are not members of themselves is a member of itself if and only if it is not, which wrecked Frege’s system. Russell’s theory of descriptions analyses “the present King of France is bald” as an existence claim plus a predication, so it is false, not meaningless.

**An argument.** Russell’s paradox: (1) suppose every condition defines a set; (2) take R = the set of sets not members of themselves; (3) if R is in R, it fails the condition, so it is not in R; (4) if R is not in R, it meets the condition, so it is in R; (5) contradiction, so (1) is false.

**Primary texts.** Frege, *Begriffsschrift*; *The Foundations of Arithmetic*; “On Sense and Reference”. Russell, “On Denoting”; *Principia Mathematica* (with Whitehead); *The Problems of Philosophy*.

**Objections and debates.** Did set theory or type theory rescue logicism? Strawson argued that Russell’s analysis of descriptions misses how speakers presuppose existence. Gödel’s incompleteness results limited the logicist programme.

**Connections.** Aristotle’s logic (1.4); Husserl against psychologism (10.1); Wittgenstein (11.2); the validity-table experiment.`,
    terms: [
      ['Quantifier', '“For all” (∀) or “there exists” (∃).'],
      ['Sense and reference', 'The mode of presentation versus the object referred to.'],
      ['Logicism', 'The programme of deriving mathematics from logic.'],
      ['Russell’s paradox', 'The contradiction of the set of all sets not members of themselves.'],
      ['Theory of descriptions', 'Analysing “the F” as an existence and uniqueness claim.'],
      ['Logical form', 'The structure that determines what follows from a sentence.'],
    ],
    math: [[r`R = \{x : x \notin x\} \;\Rightarrow\; R\in R \iff R\notin R`, 'Russell’s paradox.']],
    example: {
      title: 'The King of France',
      q: 'Is “The present King of France is bald” true, false or meaningless?',
      a: 'Russell: it says there is exactly one present King of France and he is bald. Since there is none, it is false. Its denial, “there is exactly one and he is not bald”, is also false, which is no contradiction.',
    },
    pitfall: ['Frege’s project succeeded.', 'Russell’s paradox showed his basic law was inconsistent; later systems saved parts of the idea with new assumptions.'],
    extension: ['Hesperus and Phosphorus', 'Why is “Hesperus is Phosphorus” informative but “Hesperus is Hesperus” not?'],
    checks: [
      { p: r`Frege lived 1848–1925. How many years did he live?`, hint: 'Subtract.', num: 77, tol: 0, why: '1925 − 1848 = 77 years.' },
      { p: r`Russell lived 1872–1970. How many years did he live?`, hint: 'Subtract.', num: 98, tol: 0, why: '1970 − 1872 = 98 years.' },
    ],
    qs: [
      nq('application', r`A truth table for 3 atomic sentences has how many rows?`, 8, 0, '2³ = 8.', 'Logic'),
      nq('application', r`How many years did Russell (died 1970) outlive Frege (died 1925)?`, 45, 0, '1970 − 1925 = 45 years.', 'Chronology'),
      nq('application', r`How many years older was Frege (born 1848) than Russell (born 1872)?`, 24, 0, '1872 − 1848 = 24 years.', 'Chronology'),
      mc('concept', 'Why is “the morning star is the evening star” informative?', [
        ['The two expressions have the same reference but different senses', 'Correct.'],
        ['They refer to different objects', 'Both refer to Venus.'],
        ['It is a logical truth', 'It was an astronomical discovery.'],
        ['It is meaningless', 'It is true and meaningful.'],
      ], 'Sense versus reference.', 'Meaning'),
      mc('transfer', 'A barber shaves all and only those who do not shave themselves. Who shaves the barber? Which result does this puzzle mirror?', [
        ['Russell’s paradox', 'Correct.'],
        ['Zeno’s paradoxes', 'About motion.'],
        ['The prisoner’s dilemma', 'Game theory.'],
        ['The liar paradox only', 'Related, but the set version is Russell’s.'],
      ], 'Self-reference.', 'Paradox'),
      mc('interpretation', 'Did Russell’s paradox destroy logicism?', [
        ['It destroyed Frege’s system, but logicism survived in modified forms whose status is still debated', 'Correct.'],
        ['It had no effect', 'Frege acknowledged the damage.'],
        ['It proved mathematics inconsistent', 'Only that system.'],
        ['It proved logicism true', 'The opposite.'],
      ], 'Damage and repair.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u11-11-2',
    title: 'Wittgenstein',
    core: r`Ludwig Wittgenstein (1889–1951) wrote two very different philosophies. The early *Tractatus* pictured language as mirroring the logical form of facts; the later *Philosophical Investigations* saw meaning in use within forms of life.

**Context.** Born into a wealthy Viennese family, Wittgenstein studied with Russell at Cambridge, wrote the *Tractatus* during the First World War, gave away his fortune, taught in rural schools and returned to Cambridge in 1929.

**Central question.** How does language connect to the world, and how do philosophical problems arise from misunderstanding it?

**Key ideas.** Early: the world is the totality of facts; a proposition is a picture of a possible fact; complex propositions are truth functions of elementary ones (truth tables); logical truths are tautologies that say nothing; what can be shown cannot be said; “whereof one cannot speak, thereof one must be silent.” Later: meaning is use; language games are woven into forms of life; family resemblance replaces strict definitions (games share no single feature); rule-following cannot be grounded in private interpretation; the private language argument; philosophy is therapy that dissolves confusions.

**An argument.** The private language argument (simplified): (1) a word gets meaning from a rule for its correct use; (2) a rule needs a standard of correctness independent of what merely seems right to me; (3) a purely private sensation word would have no such standard; (4) so there cannot be a language whose words refer only to private sensations knowable by one person.

**Primary texts.** *Tractatus Logico-Philosophicus*; *Philosophical Investigations*; *On Certainty*.

**Objections and debates.** How sharp is the break between early and later work? Does the rule-following argument lead to scepticism about meaning (Kripke’s reading)? Is philosophy really only therapy?

**Connections.** Frege and Russell (11.1); logical positivism (11.3); ordinary-language philosophy (11.4); the validity-table experiment.`,
    terms: [
      ['Picture theory', 'Propositions picture possible facts.'],
      ['Truth function', 'A compound whose truth depends only on its parts’ truth values.'],
      ['Tautology', 'A proposition true under every assignment.'],
      ['Language game', 'An activity in which words are used.'],
      ['Family resemblance', 'Overlapping similarities without one shared essence.'],
      ['Private language', 'A language only one person could understand.'],
    ],
    math: [[r`\#\text{truth functions of } n \text{ atoms} = 2^{2^n}`, 'Each of the 2ⁿ rows can be T or F.']],
    example: {
      title: 'What is a game?',
      q: 'Try to define “game” so that it covers chess, football, patience and ring-a-ring-a-roses. What happens?',
      a: 'Every proposed feature (competition, winning, skill, rules) fails for some game. Instead we find criss-crossing similarities, like family resemblances. The concept works without a sharp definition.',
    },
    pitfall: ['The later Wittgenstein said language is arbitrary.', 'Use is governed by shared practices and rules embedded in forms of life, which are not arbitrary.'],
    extension: ['Beetle in a box', 'Explain the “beetle in a box” passage. What does it show about words for sensations?'],
    checks: [
      { p: r`Wittgenstein lived 1889–1951. How many years did he live?`, hint: 'Subtract.', num: 62, tol: 0, why: '1951 − 1889 = 62 years.' },
      { p: r`How many different truth functions of two atomic sentences are there?`, hint: '2 to the power (2²).', num: 16, tol: 0, why: 'The table has 4 rows, each T or F: 2⁴ = 16.' },
    ],
    qs: [
      nq('application', r`How many rows has a truth table for 4 atomic sentences?`, 16, 0, '2⁴ = 16.', 'Logic'),
      nq('application', r`How many years younger was Wittgenstein (born 1889) than Russell (born 1872)?`, 17, 0, '1889 − 1872 = 17 years.', 'Chronology'),
      nq('application', r`How many years did Russell (died 1970) outlive Wittgenstein (died 1951)?`, 19, 0, '1970 − 1951 = 19 years.', 'Chronology'),
      mc('concept', 'What does the later Wittgenstein mean by “meaning is use”?', [
        ['A word’s meaning is its role in the practices where it is used', 'Correct.'],
        ['A word means the object it pictures', 'That is closer to the early view.'],
        ['Words mean whatever the speaker intends privately', 'He argues against this.'],
        ['Only scientific words have meaning', 'Logical positivism.'],
      ], 'Use in practice.', 'Meaning'),
      mc('transfer', 'Doctors find no single symptom shared by every case of a syndrome, only overlapping clusters. Which idea fits?', [
        ['Family resemblance', 'Correct.'],
        ['Picture theory', 'Early view.'],
        ['Tautology', 'Logic.'],
        ['Private language', 'Different argument.'],
      ], 'Overlapping similarities.', 'Concepts'),
      mc('interpretation', 'Is there one Wittgenstein or two?', [
        ['Scholars debate it: the later work rejects much of the Tractatus, yet some continuities remain, such as philosophy as clarification', 'Correct.'],
        ['There is no difference', 'He criticised his early work.'],
        ['The early work is not his', 'It is.'],
        ['He changed only his style', 'He changed doctrines too.'],
      ], 'Continuity and break.', 'Interpretation', 3),
    ],
  },
  {
    id: 'hp-u11-11-3',
    title: 'Logical positivism',
    core: r`The logical positivists of the Vienna Circle, including Rudolf Carnap (1891–1970), and their English advocate A. J. Ayer (1910–1989), held that only statements verifiable by experience or true by logic are meaningful, and that much traditional metaphysics is nonsense.

**Context.** The Vienna Circle met in the 1920s and 1930s, inspired by Einstein’s physics, the new logic and the *Tractatus*. Many members were Jewish or socialist and emigrated under Nazism, carrying the movement to Britain and the United States.

**Central question.** What makes a statement meaningful, and how can philosophy be made as rigorous as science?

**Key ideas.** The verification principle: a non-analytic statement is meaningful only if experience could verify (or confirm) it. Analytic truths are true by meaning and logic; synthetic truths are known by experience; there is no synthetic a priori (against Kant). Metaphysical and theological claims are cognitively meaningless. Emotivism: “stealing is wrong” expresses disapproval rather than stating a fact. Unity of science: all sciences can be expressed in one language. Confirmation theory: evidence makes hypotheses more probable without proving them.

**An argument.** Carnap against metaphysics: (1) a sentence has meaning only if we can say what observations would count for or against it; (2) Heidegger’s “the nothing itself nothings” has no such conditions; (3) so it is meaningless, though it may express a feeling about life.

**Primary texts.** Carnap, *The Logical Structure of the World*; “The Elimination of Metaphysics through Logical Analysis of Language”. Ayer, *Language, Truth and Logic*.

**Objections and debates.** Is the verification principle itself verifiable? Universal laws cannot be conclusively verified; Popper proposed falsifiability instead. Quine attacked the analytic–synthetic distinction (11.4).

**Connections.** Hume’s fork (6.4); Wittgenstein (11.2); Heidegger (10.2); Quine (11.4); philosophy of science.`,
    terms: [
      ['Verification principle', 'Meaningful non-analytic statements must be empirically verifiable.'],
      ['Analytic / synthetic', 'True by meaning / true because of the world.'],
      ['Emotivism', 'Moral statements express attitudes.'],
      ['Vienna Circle', 'The group of scientists and philosophers behind logical positivism.'],
      ['Confirmation', 'Evidence raising a hypothesis’s probability.'],
      ['Falsifiability', 'Popper’s criterion: a theory must be open to refutation.'],
    ],
    math: [[r`P(\text{next}) = \frac{s+1}{n+2}`, 'Rule of succession: one model of confirmation.']],
    example: {
      title: 'Testing a statement',
      q: 'Classify: “Water boils at 100 °C at sea level”, “All bachelors are unmarried”, “The Absolute is beyond time”.',
      a: 'The first is synthetic and verifiable; the second is analytic; the third, by positivist standards, is neither, and so is cognitively meaningless.',
    },
    pitfall: ['Positivists thought ethics is unimportant.', 'Ayer said moral sentences express attitudes, not facts; many positivists were deeply engaged in social causes.'],
    extension: ['Self-refutation?', 'Apply the verification principle to itself. What can a positivist reply?'],
    checks: [
      { p: r`Carnap lived 1891–1970. How many years did he live?`, hint: 'Subtract.', num: 79, tol: 0, why: '1970 − 1891 = 79 years.' },
      { p: r`Ayer lived 1910–1989. How many years did he live?`, hint: 'Subtract.', num: 79, tol: 0, why: '1989 − 1910 = 79 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Ayer (born 1910) than Carnap (born 1891)?`, 19, 0, '1910 − 1891 = 19 years.', 'Chronology'),
      nq('application', r`Rule of succession: after 99 successes in 99 trials, what is the probability of success next time (three decimals)?`, 0.99, 0.001, '100 / 101 ≈ 0.990.', 'Confirmation'),
      nq('application', r`How many years younger was Carnap (born 1891) than Wittgenstein (born 1889)?`, 2, 0, '1891 − 1889 = 2 years.', 'Chronology'),
      mc('concept', 'What does the verification principle claim?', [
        ['A non-analytic statement is meaningful only if experience could verify or confirm it', 'Correct.'],
        ['Every statement is true', 'No.'],
        ['Only logic is meaningful', 'Empirical claims count too.'],
        ['Metaphysics is the highest science', 'The opposite.'],
      ], 'Meaning by verification.', 'Positivism'),
      mc('transfer', 'A scientist says a theory that fits every possible outcome tells us nothing. Whose criterion is this closest to?', [
        ['Popper’s falsifiability', 'Correct.'],
        ['Kant’s synthetic a priori', 'Different.'],
        ['Hegel’s dialectic', 'Different.'],
        ['Heidegger’s being', 'Different.'],
      ], 'Risky predictions.', 'Science'),
      mc('interpretation', 'Is the verification principle self-refuting?', [
        ['It seems neither analytic nor verifiable; defenders recast it as a proposal for using language, which critics find unconvincing', 'Correct.'],
        ['It is plainly verifiable', 'Hard to see how.'],
        ['The question is meaningless', 'It is a real objection.'],
        ['Ayer never discussed it', 'He did.'],
      ], 'A famous difficulty.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u11-11-4',
    title: 'Quine and ordinary-language philosophy',
    core: r`After logical positivism, two currents reshaped analytic philosophy. W. V. O. Quine (1908–2000) made philosophy continuous with science and rejected the analytic–synthetic distinction. At Oxford, J. L. Austin (1911–1960) and Gilbert Ryle (1900–1976) studied how ordinary language actually works.

**Context.** Quine taught at Harvard for decades and debated Carnap, whom he admired. At post-war Oxford, philosophers met to analyse fine distinctions in everyday speech, influenced by the later Wittgenstein.

**Central question.** Is there a sharp line between truths of meaning and truths of fact, and what can careful attention to ordinary language reveal?

**Key ideas.** Quine, “Two Dogmas of Empiricism”: the analytic–synthetic distinction cannot be drawn non-circularly; our beliefs face experience as a whole web (confirmation holism), and any belief, even logic, could in principle be revised; naturalised epistemology; indeterminacy of translation (“gavagai”). Austin: speech acts; some utterances are performatives that do things (“I promise”, “I do”), not true-or-false statements; locutionary, illocutionary and perlocutionary acts. Ryle: the “category mistake” of treating the mind as a ghost in the machine.

**An argument.** Quine’s holism: (1) a prediction follows only from a theory together with auxiliary assumptions; (2) when the prediction fails, logic tells us only that something in the whole set is false; (3) so no statement is tested alone; (4) so no statement is immune to revision, and none is confirmed in isolation.

**Primary texts.** Quine, “Two Dogmas of Empiricism”; *Word and Object*. Austin, *How to Do Things with Words*; *Sense and Sensibilia*. Ryle, *The Concept of Mind*.

**Objections and debates.** Grice and Strawson defended the analytic–synthetic distinction. Critics thought ordinary-language philosophy trivial; defenders saw it as a check on philosophical jargon.

**Connections.** Logical positivism (11.3); Wittgenstein (11.2); philosophy of mind (12.1); speech-act theory in linguistics and feminist philosophy.`,
    terms: [
      ['Analytic–synthetic distinction', 'The contested line between truths of meaning and of fact.'],
      ['Confirmation holism', 'Theories face experience as a whole.'],
      ['Web of belief', 'Quine’s image of interconnected beliefs.'],
      ['Indeterminacy of translation', 'Evidence cannot fix a unique translation.'],
      ['Performative', 'An utterance that performs an act.'],
      ['Category mistake', 'Assigning a concept to the wrong logical type.'],
    ],
    math: [[r`\text{span} = \text{later year} - \text{earlier year}`, 'Years between two events.']],
    example: {
      title: 'The university',
      q: 'A visitor is shown colleges, libraries and labs, then asks, “But where is the university?” What is wrong?',
      a: 'Ryle calls it a category mistake: the university is not another building but the way these are organised. He argues that treating the mind as a separate “ghost” inside the body makes the same mistake.',
    },
    pitfall: ['Quine said logic is false.', 'He said even logic is in principle revisable, since no belief is immune; he did not think we should revise it lightly.'],
    extension: ['Gavagai', 'A linguist hears “gavagai” whenever a rabbit runs past. Why can’t she be sure it means “rabbit”?'],
    checks: [
      { p: r`Quine lived 1908–2000. How many years did he live?`, hint: 'Subtract.', num: 92, tol: 0, why: '2000 − 1908 = 92 years.' },
      { p: r`Austin lived 1911–1960. How many years did he live?`, hint: 'Subtract.', num: 49, tol: 0, why: '1960 − 1911 = 49 years.' },
    ],
    qs: [
      nq('application', r`How many years younger was Quine (born 1908) than Carnap (born 1891)?`, 17, 0, '1908 − 1891 = 17 years.', 'Chronology'),
      nq('application', r`How many years did Quine (died 2000) outlive Ayer (died 1989)?`, 11, 0, '2000 − 1989 = 11 years.', 'Chronology'),
      nq('application', r`How many years older was Ayer (born 1910) than Austin (born 1911)?`, 1, 0, '1911 − 1910 = 1 year.', 'Chronology'),
      mc('concept', 'What does confirmation holism claim?', [
        ['Hypotheses are tested together with other beliefs, not one at a time', 'Correct.'],
        ['Each sentence has its own observations', 'That is what Quine denies.'],
        ['Only analytic truths are certain', 'He rejects the line.'],
        ['Science is holy', 'No.'],
      ], 'Testing as a whole.', 'Quine'),
      mc('transfer', 'At a wedding, saying “I do” makes you married. What kind of utterance is this?', [
        ['A performative', 'Correct.'],
        ['A category mistake', 'Ryle.'],
        ['A tautology', 'Logic.'],
        ['An analytic truth', 'It is an act.'],
      ], 'Doing things with words.', 'Speech acts'),
      mc('interpretation', 'Was ordinary-language philosophy merely trivial word-play?', [
        ['Critics thought so, but its attention to use influenced linguistics, speech-act theory and later philosophy', 'Correct.'],
        ['Yes, it had no influence', 'It influenced several fields.'],
        ['It solved all philosophical problems', 'Too strong.'],
        ['It was a branch of logical positivism', 'It differed sharply.'],
      ], 'Contested but influential.', 'Debate', 3),
    ],
  },

  /* ---------------- Unit 12: Contemporary Philosophy ---------------- */
  {
    id: 'hp-u12-12-1',
    title: 'Philosophy of mind and cognitive science',
    core: r`Contemporary philosophy of mind asks how minds fit into a physical world, and works alongside psychology, neuroscience, linguistics and computer science in cognitive science.

**Context.** Ryle’s attack on the “ghost in the machine” (1949), the rise of computing and the brain sciences after the Second World War moved the mind–body problem from Descartes’ terms to new ones.

**Central question.** What is the mind, and can it be explained physically or computationally?

**Key ideas.** Behaviourism: mental terms describe dispositions to behave. Identity theory: mental states are brain states. Functionalism: mental states are defined by their causal roles, so they could be realised in different materials (multiple realisability). The computational theory of mind: thinking is symbol manipulation. Searle’s Chinese room: following rules for symbols does not by itself produce understanding. The “hard problem” (Chalmers): why is there subjective experience at all? Jackson’s Mary: a colour scientist who has never seen red learns something new on seeing it. Embodied and enactive cognition draw on Merleau-Ponty (10.3).

**An argument.** Searle’s Chinese room: (1) a person who knows no Chinese follows a rulebook to answer Chinese questions perfectly; (2) the person does not understand Chinese; (3) a computer running a program does only what the person does; (4) so running a program is not sufficient for understanding.

**Primary texts.** Ryle, *The Concept of Mind*; Putnam, “The Nature of Mental States”; Searle, “Minds, Brains, and Programs”; Nagel, “What Is It Like to Be a Bat?”; Jackson, “Epiphenomenal Qualia”; Chalmers, *The Conscious Mind*.

**Objections and debates.** The “systems reply”: the room as a whole understands. Physicalists reply to Mary that she gains a new ability or way of knowing, not a new fact. Debates continue about whether large AI systems understand, with the Chinese room often invoked.

**Connections.** Descartes (6.1); Ryle (11.4); Merleau-Ponty (10.3); Husserl (10.1); Buddhist no-self (2.2).`,
    terms: [
      ['Functionalism', 'Mental states are defined by causal roles.'],
      ['Multiple realisability', 'The same mental state can be realised in different physical systems.'],
      ['Identity theory', 'Mental states are identical with brain states.'],
      ['Qualia', 'The felt qualities of experience.'],
      ['Hard problem', 'Why physical processes give rise to experience.'],
      ['Chinese room', 'Searle’s argument that syntax is not sufficient for semantics.'],
    ],
    math: [[r`\#\text{states} = 2^n`, 'Joint states of n binary units.']],
    example: {
      title: 'Mary’s room',
      q: 'Mary knows every physical fact about colour vision but has lived in a black-and-white room. She sees a red tomato. Does she learn something?',
      a: 'Jackson argued yes: she learns what seeing red is like, so not all facts are physical. Physicalists answer that she gains a new ability or a new way of knowing an old fact.',
    },
    pitfall: ['Functionalism says minds are computers made of silicon.', 'It says mental states are defined by roles; brains, and perhaps other systems, could realise them.'],
    extension: ['Does AI understand?', 'Apply the Chinese room and the systems reply to a modern language model. Which do you find stronger?'],
    checks: [
      { p: r`How many joint states can 10 binary (on/off) units be in?`, hint: '2 to the 10th.', num: 1024, tol: 0, why: '2¹⁰ = 1024.' },
      { p: r`Ryle lived 1900–1976. How many years did he live?`, hint: 'Subtract.', num: 76, tol: 0, why: '1976 − 1900 = 76 years.' },
    ],
    qs: [
      nq('application', r`Descartes died in 1650 and Ryle in 1976. How many years apart?`, 326, 0, '1976 − 1650 = 326 years.', 'Chronology'),
      nq('application', r`Suppose a model network has 1000 neurons, each with 1000 connections. How many connections in all?`, 1000000, 0, '1000 × 1000 = 1,000,000.', 'Networks'),
      nq('application', r`Suppose 1% of people have a trait, a test detects it 90% of the time and gives a false positive 9% of the time. What is P(trait | positive) (three decimals)?`, 0.092, 0.001, '0.009 / (0.009 + 0.0891) ≈ 0.092.', 'Reasoning'),
      mc('concept', 'What does the Chinese room argument aim to show?', [
        ['That manipulating symbols by rules is not sufficient for understanding', 'Correct.'],
        ['That computers cannot do anything useful', 'Not the claim.'],
        ['That Chinese is hard to learn', 'Not the point.'],
        ['That minds are brain states', 'Searle is not arguing that here.'],
      ], 'Syntax is not semantics.', 'AI'),
      mc('transfer', 'Pain could be realised by C-fibres in humans and different structures in octopuses. Which idea supports this?', [
        ['Multiple realisability', 'Correct.'],
        ['Identity theory', 'Identity theory struggles with it.'],
        ['Behaviourism', 'Different.'],
        ['Dualism', 'Different.'],
      ], 'One role, many realisers.', 'Functionalism'),
      mc('interpretation', 'Do large AI language models refute the Chinese room?', [
        ['No consensus: their abilities revive the debate, but whether they understand depends on contested views of meaning and consciousness', 'Correct.'],
        ['Yes, decisively', 'Too strong.'],
        ['They are irrelevant to the argument', 'They are a natural test case.'],
        ['Searle predicted they could not exist', 'He made no such prediction.'],
      ], 'An open question.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u12-12-2',
    title: 'Feminist philosophy',
    core: r`Feminist philosophy examines how gender shapes knowledge, ethics, politics and the self, and uses philosophical tools to understand and challenge injustice. It builds on Wollstonecraft (7.4) and Beauvoir (9.3).

**Context.** Second-wave feminism of the 1960s and 1970s entered universities; later work engaged with race, class, sexuality and disability, and with philosophy’s own exclusions of women.

**Central question.** How does gender, alongside other social positions, affect what we know, what we value and how society is ordered?

**Key ideas.** The sex/gender distinction and its critique (Judith Butler: gender as performative). Care ethics (Carol Gilligan, Nel Noddings): morality grounded in relationships and responsiveness, not only abstract rules. Standpoint epistemology: marginalised positions can reveal features of society that dominant positions hide. Intersectionality (Kimberlé Crenshaw): forms of oppression interact and cannot simply be added. Epistemic injustice (Miranda Fricker): testimonial injustice (being disbelieved because of prejudice) and hermeneutical injustice (lacking concepts to make sense of one’s experience). Feminist critiques of social contract theory (Pateman) and of philosophy’s canon.

**An argument.** Hermeneutical injustice: (1) understanding an experience requires shared concepts; (2) groups excluded from shaping shared concepts may lack them for their own experiences; (3) before the concept “sexual harassment” spread, victims struggled to name what was happening; (4) so exclusion from meaning-making is itself a wrong.

**Primary texts.** Beauvoir, *The Second Sex*; Gilligan, *In a Different Voice*; Butler, *Gender Trouble*; Fricker, *Epistemic Injustice*; Crenshaw, “Mapping the Margins”.

**Objections and debates.** Does care ethics reinforce stereotypes about women? Does standpoint theory imply relativism? Debates between feminist philosophers about sex, gender and identity remain active.

**Connections.** Wollstonecraft (7.4); Beauvoir (9.3); Merleau-Ponty (10.3); social contract (7.1); Africana philosophy (12.3).`,
    terms: [
      ['Care ethics', 'Ethics centred on relationships and responsiveness.'],
      ['Standpoint epistemology', 'Social position shapes what one can know.'],
      ['Intersectionality', 'The interaction of multiple forms of oppression.'],
      ['Testimonial injustice', 'Being given less credibility because of prejudice.'],
      ['Hermeneutical injustice', 'Lacking shared concepts to understand one’s experience.'],
      ['Performativity', 'Gender as constituted by repeated acts.'],
    ],
    math: [[r`\text{share} = \frac{\text{part}}{\text{whole}}\times 100\%`, 'A percentage of a group.']],
    example: {
      title: 'Credibility',
      q: 'A woman reports a fault in a machine; the manager ignores her but acts when a male colleague repeats it. What does Fricker call this?',
      a: 'Testimonial injustice: she was given less credibility because of prejudice. It wrongs her as a knower and also loses the organisation useful knowledge.',
    },
    pitfall: ['Feminist philosophy is only about women.', 'It studies gender as it affects everyone and uses general philosophical tools; many of its concepts apply widely.'],
    extension: ['A new concept', 'Find a recently coined term that named an experience people had struggled to describe. How does it illustrate hermeneutical injustice?'],
    checks: [
      { p: r`Wollstonecraft’s Vindication appeared in 1792 and Beauvoir was born in 1908. How many years apart?`, hint: 'Subtract.', num: 116, tol: 0, why: '1908 − 1792 = 116 years.' },
      { p: r`Suppose a panel of 20 speakers includes 5 women. What percentage are women?`, hint: 'Part / whole.', num: 25, tol: 0, why: '5 / 20 = 25%.' },
    ],
    qs: [
      nq('application', r`How many years after Wollstonecraft’s birth (1759) was Beauvoir born (1908)?`, 149, 0, '1908 − 1759 = 149 years.', 'Chronology'),
      nq('application', r`Suppose women earn 82 for every 100 earned by men. What is the gap as a percentage?`, 18, 0, '100 − 82 = 18%.', 'Data'),
      nq('application', r`Wollstonecraft died in 1797 and Beauvoir in 1986. How many years apart?`, 189, 0, '1986 − 1797 = 189 years.', 'Chronology'),
      mc('concept', 'What is intersectionality?', [
        ['The idea that forms of oppression interact and cannot simply be added', 'Correct.'],
        ['A traffic rule', 'Not this sense.'],
        ['The view that only gender matters', 'The opposite.'],
        ['A method of logic', 'Social theory.'],
      ], 'Interacting oppressions.', 'Theory'),
      mc('transfer', 'A patient’s reports of pain are discounted because of her ethnicity and sex. Which concept fits best?', [
        ['Testimonial injustice', 'Correct.'],
        ['Hermeneutical injustice', 'She has the concepts; she is disbelieved.'],
        ['Care ethics', 'A positive theory.'],
        ['Performativity', 'About gender identity.'],
      ], 'Credibility deficit.', 'Epistemic injustice'),
      mc('interpretation', 'Critics say care ethics risks reinforcing the idea that caring is women’s work. What is a balanced response?', [
        ['The risk is real, but care theorists argue care is a human value that should be shared and valued publicly', 'Correct.'],
        ['The criticism is baseless', 'Feminists themselves raised it.'],
        ['Care ethics should be abandoned', 'Too quick.'],
        ['Care is only private', 'Theorists extend it to politics.'],
      ], 'Risk and reply.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u12-12-3',
    title: 'Africana and decolonial philosophy',
    core: r`Africana philosophy covers philosophy from Africa and the African diaspora; decolonial philosophy examines how colonialism shaped knowledge, identity and institutions. Both widen the canon and question its assumptions.

**Context.** Philosophy in Africa has long roots, including the seventeenth-century Ethiopian rationalist Zera Yacob. Twentieth-century work grew out of anti-colonial struggles and the experience of slavery and racism in the Americas, from W. E. B. Du Bois to Frantz Fanon (1925–1961), a psychiatrist from Martinique who joined the Algerian independence struggle.

**Central question.** How have colonialism and racism shaped persons, societies and knowledge, and what would genuine freedom require?

**Key ideas.** Double consciousness (Du Bois): seeing oneself through the eyes of a contemptuous world. Fanon: colonialism produces both the colonised psyche and the coloniser’s; racial identity is imposed by the white gaze; liberation requires new humanism, not imitation of Europe. *Ubuntu*: a person is a person through other persons, a relational idea of personhood discussed by African philosophers. The debate over “ethnophilosophy” (Hountondji): is collective worldview philosophy, or must philosophy be critical and individual? Decolonising the mind (Ngũgĩ wa Thiong’o, Kwasi Wiredu): reconsidering concepts inherited in colonial languages. Coloniality of power (Aníbal Quijano).

**An argument.** Wiredu’s conceptual decolonisation: (1) philosophical problems are often posed in the concepts of a particular language; (2) African philosophers trained in colonial languages may inherit those problems uncritically; (3) testing a problem by translating it into an African language can show whether it is universal or an artefact of a language; (4) so careful translation is a tool of philosophical criticism.

**Primary texts.** Du Bois, *The Souls of Black Folk*; Fanon, *Black Skin, White Masks* and *The Wretched of the Earth*; Wiredu, *Cultural Universals and Particulars*; Hountondji, *African Philosophy: Myth and Reality*.

**Objections and debates.** Ethnophilosophy versus professional philosophy; Fanon on violence in decolonisation; how to teach a non-Eurocentric history of philosophy without romanticising.

**Connections.** Hegel’s master–slave (8.2); Sartre (9.3); Camus and Algeria (9.4); feminist philosophy (12.2); this course’s Indian, Chinese and Islamic units.`,
    terms: [
      ['Double consciousness', 'Seeing oneself through others’ contempt (Du Bois).'],
      ['Ubuntu', 'Personhood as constituted through relations with others.'],
      ['Ethnophilosophy', 'Treating a people’s collective worldview as its philosophy.'],
      ['Conceptual decolonisation', 'Critically re-examining concepts inherited through colonial languages.'],
      ['Coloniality', 'Lasting patterns of power formed under colonialism.'],
      ['New humanism', 'Fanon’s aim of a universal human beyond colonial categories.'],
    ],
    math: [[r`\text{span} = \text{later year} - \text{earlier year}`, 'Years between two events.']],
    example: {
      title: 'Ubuntu in practice',
      q: 'A community decides that a theft should be answered by restoring relationships rather than only punishing. Which idea could ground this?',
      a: 'Ubuntu: since persons are constituted through relationships, justice aims at repairing community. It shaped arguments for restorative justice, for example in South Africa’s Truth and Reconciliation Commission.',
    },
    pitfall: ['African philosophy is only oral tradition.', 'It includes written traditions (Ethiopian texts, Timbuktu manuscripts) and a large modern academic literature.'],
    extension: ['Double consciousness today', 'Describe a modern example of double consciousness. How might Fanon analyse it?'],
    checks: [
      { p: r`Fanon lived 1925–1961. How many years did he live?`, hint: 'Subtract.', num: 36, tol: 0, why: '1961 − 1925 = 36 years.' },
      { p: r`Algeria became independent in 1962. How many years after Fanon’s death (1961)?`, hint: 'Subtract.', num: 1, tol: 0, why: '1962 − 1961 = 1 year.' },
    ],
    qs: [
      nq('application', r`The storming of the Bastille was in 1789 and Haiti declared independence in 1804. How many years apart?`, 15, 0, '1804 − 1789 = 15 years.', 'Chronology'),
      nq('application', r`The Berlin Conference was in 1884. How many years before Algerian independence (1962)?`, 78, 0, '1962 − 1884 = 78 years.', 'Chronology'),
      nq('application', r`Hegel died in 1831. How many years before Fanon was born (1925)?`, 94, 0, '1925 − 1831 = 94 years.', 'Chronology'),
      mc('concept', 'What does Du Bois mean by double consciousness?', [
        ['Measuring oneself through the eyes of a world that looks on with contempt', 'Correct.'],
        ['Having two personalities', 'Not a clinical idea.'],
        ['Being bilingual', 'Different.'],
        ['Knowing two philosophies', 'Different.'],
      ], 'A divided self-perception.', 'Identity'),
      mc('transfer', 'A philosopher translates “mind” into Akan and finds the mind–body problem looks different. Whose method is this?', [
        ['Wiredu’s conceptual decolonisation', 'Correct.'],
        ['Hegel’s dialectic', 'Different.'],
        ['Ockham’s razor', 'Different.'],
        ['Husserl’s epoché', 'Different.'],
      ], 'Testing concepts across languages.', 'Method'),
      mc('interpretation', 'Hountondji criticised ethnophilosophy. What is a balanced view of this debate?', [
        ['He feared collective worldviews were being passed off as uncritical philosophy; others reply that traditions contain real arguments that can be critically developed', 'Correct.'],
        ['He denied Africa has philosophy', 'He argued for critical African philosophy.'],
        ['The debate is settled', 'It continues.'],
        ['Only Europeans took part', 'It was led by African philosophers.'],
      ], 'Critical versus collective.', 'Debate', 3),
    ],
  },
  {
    id: 'hp-u12-12-4',
    title: 'Applied ethics',
    core: r`Applied ethics brings moral theory to concrete questions in medicine, the environment, technology, business and global poverty. Peter Singer (born 1946) made the field widely known.

**Context.** From the 1970s, debates about abortion, animals, famine relief and new medical technologies brought philosophers into public life; hospital ethics committees and research ethics boards followed.

**Central question.** What should we do in specific, often urgent, moral situations, and how do theories help?

**Key ideas.** Three main theories: consequentialism (do what produces the best outcomes), deontology (respect duties and rights, as in Kant) and virtue ethics (act as a good person would, as in Aristotle). Singer’s drowning child: if you can save a child at small cost you must; distance does not change the duty, so we should give to effective famine relief. Animal ethics: speciesism, the unequal weighting of interests by species. Bioethics principles: autonomy, beneficence, non-maleficence and justice. Health economics measures benefit in quality-adjusted life years (QALYs): years of life weighted by quality from 0 to 1. Trolley problems test the difference between killing and letting die and the doctrine of double effect. Rawls’ veil of ignorance: choose principles without knowing your place in society.

**An argument.** Singer: (1) suffering and death from lack of food and medicine are very bad; (2) if we can prevent something very bad without sacrificing anything of comparable moral importance, we ought to; (3) we can prevent some such suffering by giving to aid; (4) so we ought to give.

**Primary texts.** Singer, “Famine, Affluence, and Morality” and *Animal Liberation*; Thomson, “A Defense of Abortion”; Foot, “The Problem of Abortion and the Doctrine of the Double Effect”; Beauchamp and Childress, *Principles of Biomedical Ethics*; Rawls, *A Theory of Justice*.

**Objections and debates.** Is Singer’s principle too demanding? Do QALYs discriminate against disabled or older people? Are trolley intuitions reliable guides?

**Connections.** Aquinas’ double effect (5.4); Kant (7.3); Aristotle (1.4); social contract (7.1); feminist care ethics (12.2).`,
    terms: [
      ['Consequentialism', 'Rightness depends on outcomes.'],
      ['Deontology', 'Rightness depends on duties and rights.'],
      ['Speciesism', 'Giving interests less weight because of species alone.'],
      ['QALY', 'A year of life weighted by its quality (0 to 1).'],
      ['Veil of ignorance', 'Choosing principles without knowing one’s place.'],
      ['Principlism', 'Bioethics based on autonomy, beneficence, non-maleficence and justice.'],
    ],
    math: [[r`\text{QALYs} = \text{years} \times \text{quality weight};\quad \text{cost per QALY} = \frac{\text{cost}}{\text{QALYs}}`, 'Health-economic measures.']],
    example: {
      title: 'The trolley',
      q: 'A runaway trolley will kill five people unless you pull a lever to divert it onto a track where it will kill one. Most say you may pull it. Most say you may not push a large man off a bridge to stop it. Why the difference?',
      a: 'Proposed explanations include double effect (the one’s death is foreseen in the lever case but used as a means in the bridge case) and the difference between redirecting a threat and using a person. Philosophers still dispute which explanation is right.',
    },
    pitfall: ['Applied ethics just applies one correct theory.', 'Cases often test theories as much as theories decide cases; philosophers move between them (reflective equilibrium).'],
    extension: ['Demandingness', 'How much of your income does Singer’s argument require you to give? Is there a principled limit?'],
    checks: [
      { p: r`Suppose a treatment gives 10 extra years at quality weight 0.8. How many QALYs is that?`, hint: 'Multiply.', num: 8, tol: 0, why: '10 × 0.8 = 8 QALYs.' },
      { p: r`Suppose that treatment costs 40,000. What is the cost per QALY?`, hint: 'Divide.', num: 5000, tol: 0, why: '40,000 / 8 = 5,000 per QALY.' },
    ],
    qs: [
      nq('application', r`Suppose another treatment gives 5 extra years at quality 0.6. How many QALYs?`, 3, 0, '5 × 0.6 = 3.', 'QALY'),
      nq('application', r`Suppose that treatment costs 30,000. What is the cost per QALY?`, 10000, 0, '30,000 / 3 = 10,000.', 'QALY'),
      nq('application', r`Suppose option A gives 3 people 4 units of benefit each and option B gives 5 people 2 each. By how many units does A’s total exceed B’s?`, 2, 0, '12 − 10 = 2.', 'Consequentialism'),
      mc('concept', 'What is Singer’s main claim in the drowning child argument?', [
        ['If we can prevent something very bad at small cost, distance does not cancel the duty to do so', 'Correct.'],
        ['We should help only people near us', 'The opposite.'],
        ['Charity is optional and praiseworthy', 'He argues it is a duty.'],
        ['Children matter more than adults', 'Not the point.'],
      ], 'Duty to aid.', 'Global ethics'),
      mc('transfer', 'A government designs a health system as if it did not know whether its citizens would be rich or poor, healthy or ill. Which idea is this?', [
        ['Rawls’ veil of ignorance', 'Correct.'],
        ['Speciesism', 'Animals.'],
        ['Double effect', 'Intention.'],
        ['QALY maximisation', 'A different method.'],
      ], 'Impartial choice.', 'Justice'),
      mc('interpretation', 'Disability advocates criticise QALYs. What is the most balanced assessment?', [
        ['QALYs help compare treatments, but quality weights can undervalue disabled lives, so many systems add equity safeguards', 'Correct.'],
        ['QALYs are perfectly neutral', 'The critique has force.'],
        ['QALYs should never be used', 'They are widely used.'],
        ['The criticism is about cost only', 'It is about fairness.'],
      ], 'Useful but contested.', 'Debate', 3),
    ],
  },
];
