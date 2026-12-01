import type { NoteSpec } from './build';
import { mc } from './bioQ1';
import { book, sep } from './philKit';

/** Philosophy Units 8–9: logic, science, language, AI and world traditions; the reference room. */
export const philD: NoteSpec[] = [
  /* ---------------- Unit 8 ---------------- */
  {
    id: 'phil-u8-8-1',
    title: 'Formal Logic',
    core: `**Propositional logic** studies how the truth of compound sentences depends on the truth of their parts. Letters stand for simple sentences (P = “it is raining”); **connectives** build compounds:

| Connective | Symbol | Read | True when… |
|---|---|---|---|
| Negation | ¬P | not P | P is false |
| Conjunction | P ∧ Q | P and Q | both are true |
| Disjunction | P ∨ Q | P or Q | at least one is true (inclusive) |
| Conditional | P → Q | if P then Q | except when P is true and Q false |
| Biconditional | P ↔ Q | P if and only if Q | both have the same value |

A **truth table** lists every combination of truth values. For the conditional:

| P | Q | P → Q |
|---|---|---|
| T | T | T |
| T | F | **F** |
| F | T | T |
| F | F | T |

(A conditional with a false antecedent counts as true: “if pigs fly, I’m the Queen” is not false in this logic.)

**Validity by truth table**: an argument form is valid if there is **no row** where all premises are true and the conclusion false. With n letters there are 2ⁿ rows.

**Valid forms**: **modus ponens** (P → Q, P ⊢ Q); **modus tollens** (P → Q, ¬Q ⊢ ¬P); **hypothetical syllogism** (P → Q, Q → R ⊢ P → R); **disjunctive syllogism** (P ∨ Q, ¬P ⊢ Q).
**Invalid forms**: **affirming the consequent** (P → Q, Q ⊢ P); **denying the antecedent** (P → Q, ¬P ⊢ ¬Q).

**Key laws**: **De Morgan**: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q, and ¬(P ∨ Q) ≡ ¬P ∧ ¬Q. **Contraposition**: P → Q ≡ ¬Q → ¬P. **Non-contradiction**: ¬(P ∧ ¬P). **Excluded middle**: P ∨ ¬P.

**Tautology**: true in every row (P ∨ ¬P). **Contradiction**: false in every row. **Contingent**: some of each.

**Predicate logic** (Frege, 5.6) adds **quantifiers**: ∀x (for all x) and ∃x (there exists an x). “All humans are mortal”: ∀x (Hx → Mx). “Some cat is black”: ∃x (Cx ∧ Bx). Note: ¬∀x Fx ≡ ∃x ¬Fx.

Beyond: **modal logic** (necessity □, possibility ◇), and **Gödel’s incompleteness theorems** (1931): any consistent formal system strong enough for arithmetic contains true statements it cannot prove. Logic is the foundation of computing: Boolean circuits are truth tables in hardware.`,
    terms: [
      ['Truth table', 'A table listing the truth value of a compound sentence for every combination of truth values of its parts.'],
      ['Modus ponens', 'The valid form: if P then Q; P; therefore Q.'],
      ['Modus tollens', 'The valid form: if P then Q; not Q; therefore not P.'],
      ['Tautology', 'A sentence true under every assignment of truth values (a logical truth).'],
      ['Quantifier', 'In predicate logic, “for all” (∀) or “there exists” (∃).'],
    ],
    example: {
      title: 'Wason’s four cards',
      q: 'Four cards show **A**, **K**, **4**, **7**. Each has a letter on one side and a number on the other. Rule: “If a card has a vowel on one side, it has an even number on the other.” Which cards must you turn to test the rule?',
      a: '**A** (modus ponens: a vowel must have an even number behind) and **7** (modus tollens: if a vowel were behind an odd number, the rule fails). Not K (the rule says nothing about consonants) and not 4 (even numbers may have anything: turning it would be affirming the consequent). In Wason’s 1966 experiments fewer than 10% of people chose correctly.',
    },
    pitfall: ['“If P then Q” means the same as “if Q then P”.', 'That is the **converse**, and it does not follow. “If it’s a dog, it’s a mammal” is true; “if it’s a mammal, it’s a dog” is false. The equivalent form is the **contrapositive**: “if it’s not a mammal, it’s not a dog”.'],
    checks: [
      {
        p: 'How many rows does a truth table with 3 sentence letters need?',
        hint: 'Each letter doubles the rows.',
        num: 8,
        tol: 0,
        why: '2³ = 8 combinations of truth values.',
      },
    ],
    qs: [
      mc('concept', 'When is the conditional P → Q false?', [
        ['Only when P is true and Q is false', 'Correct.'],
        ['Whenever P is false', 'Then it is true.'],
        ['Whenever Q is true', 'Then it is true.'],
        ['When both are false', 'Then it is true.'],
      ], 'The material conditional fails only in the T–F row.', 'The conditional', 1),
      mc('application', '“If the alarm is set, the light is red. The light is not red.” What follows validly?', [
        ['The alarm is not set (modus tollens)', 'Correct.'],
        ['The alarm is set', 'That contradicts the premises.'],
        ['The light is broken', 'Not implied.'],
        ['Nothing follows', 'Modus tollens applies.'],
      ], 'P → Q, ¬Q ⊢ ¬P.', 'Modus tollens'),
      mc('transfer', 'A programmer writes: if not (loggedIn and isAdmin) then deny. Using De Morgan’s law, which condition is equivalent?', [
        ['if (not loggedIn) or (not isAdmin) then deny', 'Correct: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.'],
        ['if (not loggedIn) and (not isAdmin) then deny', 'That only denies users who are neither, letting logged-in non-admins through.'],
        ['if loggedIn or isAdmin then deny', 'That denies the wrong people.'],
        ['if loggedIn and not isAdmin then deny', 'That misses logged-out users.'],
      ], 'Bugs from wrong negations are among the commonest in software.', 'De Morgan in code', 2),
      mc('interpretation', 'In the Wason task, most people turn A and 4. What does this suggest?', [
        ['People tend to seek confirming cases and neglect modus tollens', 'Correct: confirmation bias in reasoning.'],
        ['The rule is ambiguous', 'It is clear.'],
        ['Logic does not apply to cards', 'It does.'],
        ['Most people reason perfectly', 'The results show the opposite.'],
      ], 'Interestingly, people do much better when the same logic is about social rules (“if drinking beer, must be over 18”).', 'Logic and psychology'),
    ],
    refs: [sep('Classical Logic'), sep('Propositional Logic'), book('forall x: Calgary. An Introduction to Formal Logic', 'P. D. Magnus & T. Button et al. (open textbook, forallx.openlogicproject.org)')],
  },
  {
    id: 'phil-u8-8-2',
    title: 'Philosophy of Science',
    core: `What makes science **science**, and how much can it prove?

**Induction and its problem.** Francis Bacon (1620) championed building general laws from many careful observations. **Hume** (4.2) showed no observations logically guarantee the next case. More observations make a law more **probable** (Bayesian confirmation), not certain.

**Karl Popper** (1902–1994). Born in Vienna; taught in New Zealand during the war; then at the London School of Economics. *The Logic of Scientific Discovery* (1934/1959), *The Open Society and Its Enemies* (1945).
- **Falsificationism**: science does not prove theories true; it tests them by trying to **refute** them. No number of white swans proves “all swans are white”; one black swan refutes it (modus tollens, 8.1).
- **Demarcation**: a theory is scientific if it is **falsifiable**: it forbids some possible observations. Einstein’s relativity risked refutation (light bending, tested in 1919); Popper argued astrology, Freud’s psychoanalysis and some Marxism could explain anything, so tested nothing.
- Science progresses by **conjectures and refutations**: bold guesses, severe tests.

**Thomas Kuhn** (1922–1996). Physicist turned historian; *The Structure of Scientific Revolutions* (1962), one of the most cited books of the century.
- **Normal science**: puzzle-solving within a **paradigm**: a shared framework of theory, methods and exemplary problems (e.g. Newtonian mechanics).
- **Anomalies** accumulate; **crisis**; **revolution**: a **paradigm shift** (Ptolemy → Copernicus; phlogiston → Lavoisier’s oxygen; Newton → Einstein).
- Rival paradigms are partly **incommensurable**: they use terms differently and cannot be judged by a neutral standard. Scientists don’t abandon a theory at the first refutation, contrary to Popper.

**Imre Lakatos**: research programmes with a protected “hard core” and a revisable “protective belt”; programmes are **progressive** or **degenerating**. **Paul Feyerabend**, *Against Method* (1975): “anything goes”.

**Other debates**
- **Scientific realism** (our best theories are approximately true about unobservables like electrons; otherwise science’s success would be a “miracle”, Putnam) vs **anti-realism** / **instrumentalism** (theories are tools for prediction; Bas van Fraassen’s constructive empiricism). The **pessimistic meta-induction**: past successful theories (ether, phlogiston) were false.
- **Underdetermination** (Duhem–Quine): evidence never forces one theory; a failed test can be blamed on an auxiliary assumption.
- **Explanation**, **laws of nature**, **values in science**.`,
    terms: [
      ['Falsifiability', 'Popper: a theory is scientific if some possible observation could show it false.'],
      ['Paradigm', 'Kuhn: the shared framework of theory, methods and exemplars within which normal science works.'],
      ['Paradigm shift', 'A scientific revolution in which one paradigm replaces another.'],
      ['Scientific realism', 'The view that mature scientific theories are approximately true descriptions of an independent world, including unobservables.'],
      ['Underdetermination', 'The thesis that evidence alone does not determine which theory to accept.'],
    ],
    example: {
      title: 'Neptune and Vulcan',
      q: 'In 1846, Uranus’s orbit disagreed with Newton’s theory. Astronomers predicted an unseen planet, and Neptune was found. Mercury’s orbit also disagreed; they predicted a planet “Vulcan”, which was never found, and Einstein’s relativity eventually explained Mercury. What does this show about falsification?',
      a: 'A failed prediction does not tell you **which** assumption is wrong: the theory, or an auxiliary assumption (“there are no other planets”). In one case blaming the auxiliary was right (Neptune); in the other the core theory had to go (Mercury). This is the **Duhem–Quine** problem, and it supports Kuhn and Lakatos against naïve falsificationism.',
    },
    pitfall: ['Science proves theories true.', 'Empirical evidence can strongly **confirm** a theory and can **refute** one, but never proves a universal law with deductive certainty. That is why good scientists speak of evidence and confidence, and why theories remain open to revision.'],
    checks: [
      {
        p: 'Which theory, by Popper’s standard, is unscientific?',
        hint: 'Which one forbids nothing?',
        choices: ['“Whatever happens to you this week will be for the best.”', '“All copper conducts electricity.”', '“The Moon will be full on a given date.”', '“Light bends near the Sun.”'],
        correct: 0,
        why: 'It is compatible with every possible outcome, so it cannot be tested.',
      },
    ],
    qs: [
      mc('concept', 'What is Popper’s criterion of demarcation?', [
        ['Falsifiability: a scientific theory must rule out some possible observations', 'Correct.'],
        ['Verifiability by experience', 'That is logical positivism (5.6).'],
        ['Acceptance by most scientists', 'Not Popper’s criterion.'],
        ['Use of mathematics', 'Not the criterion.'],
      ], 'Bold, risky predictions mark science.', 'Falsifiability', 1),
      mc('application', 'The shift from the Earth-centred to the Sun-centred model of the solar system is, for Kuhn, a…', [
        ['Paradigm shift', 'Correct.'],
        ['Piece of normal science', 'It overturned the framework.'],
        ['Falsification by one observation', 'Kuhn denies revolutions are that simple.'],
        ['Ad hoc hypothesis', 'No.'],
      ], 'The Copernican Revolution is Kuhn’s own first case study.', 'Kuhn'),
      mc('transfer', 'A clinical trial finds a drug lowers blood pressure (p < 0.01). A Popperian and a Bayesian describe this differently. Which pair fits?', [
        ['Popperian: the hypothesis survived a severe test; Bayesian: the probability that it works has increased', 'Correct.'],
        ['Both say it is now proved', 'Neither says proof.'],
        ['Popperian: the theory is verified; Bayesian: nothing changed', 'Popper rejects verification; Bayes updates.'],
        ['Both say the trial is unscientific', 'It is a model test.'],
      ], 'Corroboration vs confirmation; compare hypothesis tests in Statistics Unit 6.', 'Confirmation and testing', 2),
      mc('interpretation', 'The pessimistic meta-induction points out that many once-successful theories (caloric, ether) turned out false. Against what view is it aimed?', [
        ['Scientific realism', 'Correct: if past successful theories were false, why trust current ones as true?'],
        ['Falsificationism', 'Popper would agree theories are fallible.'],
        ['Instrumentalism', 'Instrumentalists are untroubled.'],
        ['Empiricism', 'Not directly.'],
      ], 'Laudan (1981); realists reply that the structure of old theories is often retained.', 'Realism debate'),
    ],
    refs: [sep('Karl Popper'), sep('Thomas Kuhn'), sep('Scientific Realism'), sep('Underdetermination of Scientific Theory')],
  },
  {
    id: 'phil-u8-8-3',
    title: 'Philosophy of Language',
    core: `How do words and sentences **mean** anything, and how do they connect to the world?

**Sense and reference** (Frege, 1892). “The Morning Star” and “the Evening Star” both **refer** to Venus, but differ in **sense** (mode of presentation). That is why “the Morning Star is the Evening Star” was an astronomical discovery, while “the Morning Star is the Morning Star” is trivial.

**Descriptions and names**
- **Descriptivism** (Frege, Russell): a name means a description: “Aristotle” = “the teacher of Alexander the Great”.
- **Kripke**, *Naming and Necessity* (1970, published 1980): names are **rigid designators**, picking out the same object in every possible world. If it turned out someone else taught Alexander, “Aristotle” would still name Aristotle. Reference is fixed by an initial “baptism” and a **causal chain** of use passed from speaker to speaker.
- **Putnam’s Twin Earth** (1975): on Twin Earth, a liquid exactly like water is XYZ, not H₂O. Twins in identical mental states mean different things by “water”: “**meanings just ain’t in the head**” (**semantic externalism**).

**Meaning and use**
- Late **Wittgenstein**: meaning is **use** in language-games (5.6).
- **J. L. Austin**, *How to Do Things with Words* (1955 lectures): **speech acts**. Some utterances **do** things: “I promise”, “I name this ship…”, “I do” (at a wedding): **performatives**. Every utterance has a **locutionary** act (what is said), an **illocutionary** act (what is done in saying it: warning, promising) and a **perlocutionary** act (its effect: frightening, persuading).
- **Paul Grice** (1975): **implicature**: what is meant beyond what is said. A reference letter that says only “Mr X has excellent handwriting and attended regularly” implies he is a poor candidate. Conversations follow the **cooperative principle** and its maxims: quantity, quality, relation, manner.

**Other questions**
- **Truth**: correspondence (truth = fit with facts), coherence, pragmatist (5.7), deflationary (“‘snow is white’ is true iff snow is white”: **Tarski**).
- **Linguistic relativity** (Sapir–Whorf): does language shape thought?
- **Vagueness**: the **sorites** paradox: one grain is not a heap; adding a grain never makes a non-heap a heap; so no number of grains makes a heap.`,
    terms: [
      ['Sense and reference', 'Frege: the reference of an expression is what it picks out; its sense is the way it presents that object.'],
      ['Rigid designator', 'Kripke: a term that refers to the same object in every possible world in which it exists.'],
      ['Semantic externalism', 'The view that the meaning of some words depends on factors outside the speaker’s head (the environment, the community).'],
      ['Speech act', 'An utterance considered as an action: promising, asserting, ordering, apologising.'],
      ['Implicature', 'Grice: what a speaker communicates beyond the literal content of what is said.'],
    ],
    example: {
      title: 'Is there coffee?',
      q: 'A asks, “Is there any coffee left?” B answers, “There’s a café round the corner.” B said nothing about coffee in the kitchen. What did B communicate, and how?',
      a: 'B implicated that **there is no coffee left** (and suggested getting some at the café). A infers this by assuming B is being **cooperative**, in particular **relevant** (Grice’s maxim of relation): the café would only be relevant if there is none at home.',
    },
    pitfall: ['A word’s meaning is just the object it names.', 'Frege showed two expressions can name the same object yet differ in meaning (Morning/Evening Star), and many meaningful words name no object at all (“unicorn”, “and”, “if”).'],
    checks: [
      {
        p: 'Saying “I now pronounce you married” in the right circumstances marries the couple. Austin calls this…',
        hint: 'Saying is doing.',
        choices: ['A performative', 'A tautology', 'An implicature', 'A rigid designator'],
        correct: 0,
        why: 'Performative utterances perform the action they describe.',
      },
    ],
    qs: [
      mc('concept', 'Why is “The Morning Star is the Evening Star” informative, according to Frege?', [
        ['The two names have the same reference but different senses', 'Correct.'],
        ['They refer to different objects', 'Both refer to Venus.'],
        ['It is a tautology', 'Then it would be trivial.'],
        ['Names have no meaning', 'Frege gives them sense.'],
      ], 'Sense explains cognitive value.', 'Sense and reference', 1),
      mc('application', 'A teacher asks “Have you finished your essay?” and a student says “I’ve started it.” What does the student implicate?', [
        ['That the essay is not finished', 'Correct: quantity maxim, she would have said “yes” if she could.'],
        ['That the essay is finished', 'The reverse.'],
        ['Nothing beyond the literal words', 'There is a clear implicature.'],
        ['That she refuses to answer', 'She cooperates.'],
      ], 'Scalar implicature: saying less implies the stronger claim is false.', 'Grice'),
      mc('transfer', 'A chatbot trained only on text uses the word “water” fluently but has never interacted with water. According to semantic externalism, what is unclear?', [
        ['Whether its word “water” refers to H₂O, since reference depends on causal connection to the world', 'Correct: the “grounding” problem.'],
        ['Whether it can spell “water”', 'It can.'],
        ['Whether water exists', 'It does.'],
        ['Nothing: meaning is in the text', 'That is exactly what externalists deny.'],
      ], 'Compare the Chinese room (8.4).', 'Grounding and reference', 2),
      mc('interpretation', 'Kripke: if scholars discovered Aristotle never taught Alexander, “Aristotle” would still refer to Aristotle. What does this show?', [
        ['Names are not equivalent to the descriptions people associate with them', 'Correct.'],
        ['Aristotle did not exist', 'The case concerns a false belief about him.'],
        ['Names are meaningless', 'They refer rigidly.'],
        ['History is unknowable', 'Not the point.'],
      ], 'Against descriptivism; reference via causal chains.', 'Kripke on names'),
    ],
    refs: [sep('Gottlob Frege'), sep('Names'), sep('Speech Acts'), sep('Implicature'), book('Naming and Necessity', 'S. Kripke (Harvard University Press, 1980)')],
  },
  {
    id: 'phil-u8-8-4',
    title: 'Minds, Machines and AI',
    core: `Can a machine **think**? This question joins philosophy of mind (6.6), language (8.3) and ethics.

**Alan Turing** (1912–1954). British mathematician; defined computation (the **Turing machine**, 1936); led codebreaking of the Enigma cipher at Bletchley Park in the Second World War; prosecuted in 1952 for homosexuality; died in 1954 (ruled suicide); posthumously pardoned in 2013.
- “Computing Machinery and Intelligence” (1950) replaces “can machines think?” with the **imitation game** (the **Turing test**): if a judge conversing by text cannot reliably tell the machine from a human, we should credit it with thinking.
- He answered objections: the theological, “heads in the sand”, mathematical (Gödel), consciousness, “Lady Lovelace’s” (machines only do what they are told).

**John Searle’s Chinese room** (1980). Searle, who knows no Chinese, sits in a room with a rulebook for manipulating Chinese symbols. Questions slide in; he follows the rules and slides out perfect answers. Outsiders think the room understands Chinese; he understands nothing. So **running a program (syntax) is not sufficient for understanding (semantics)**. Against “**strong AI**” (a properly programmed computer literally has a mind); compatible with “**weak AI**” (computers as useful tools and models).
- **Systems reply**: the person doesn’t understand, but the whole system (person + rules + room) does. Searle: memorise the rules; still no understanding.
- **Robot reply**: give it sensors and a body to ground its symbols.
- **Other-minds reply**: we judge humans by behaviour too.

**Today’s questions**
- Large language models pass many versions of the Turing test. Do they **understand**, or are they, as critics say, “stochastic parrots” (Bender et al. 2021)? Functionalists (6.6) are more open; Searle’s followers sceptical.
- **Machine consciousness and moral status**: if an AI could suffer, would it deserve moral consideration? How could we tell?
- **Responsibility gaps**: who is responsible when an autonomous system causes harm?
- **Alignment**: how to make powerful AI systems act according to human values, and whose values?
- **Bias and fairness**: algorithms trained on past data can reproduce injustice.`,
    terms: [
      ['Turing test', 'A test of machine intelligence: whether a judge can tell a machine from a human by conversation alone.'],
      ['Chinese room', 'Searle’s thought experiment arguing that symbol manipulation is not sufficient for understanding.'],
      ['Strong AI / weak AI', 'The claim that a suitably programmed computer literally has a mind / the claim that computers are useful tools for studying minds.'],
      ['Syntax and semantics', 'The formal structure of symbols / their meaning.'],
    ],
    example: {
      title: 'The systems reply',
      q: 'Defend the Chinese room’s understanding with the systems reply, then give Searle’s answer.',
      a: '**Systems reply**: no single neuron in your brain understands English either; understanding belongs to the system as a whole, and here the system is man + rulebook + room. **Searle**: let the man memorise the rulebook and do it all in his head; now he **is** the whole system, and he still doesn’t know what any symbol means. Defenders reply that the memorised system could be a second mind running on his brain.',
    },
    pitfall: ['Passing the Turing test proves a machine is conscious.', 'Turing proposed it as a reasonable test for **thinking** (intelligent behaviour), deliberately setting aside consciousness. Whether behaviour suffices for understanding or experience is the very question Searle and the hard problem (6.6) raise.'],
    checks: [
      {
        p: 'Searle’s Chinese room argues that…',
        hint: 'Syntax vs semantics.',
        choices: ['Running a program is not sufficient for understanding', 'Computers cannot follow rules', 'Chinese is untranslatable', 'Humans are computers'],
        correct: 0,
        why: 'Formal symbol manipulation does not by itself produce meaning.',
      },
    ],
    qs: [
      mc('concept', 'What did Turing propose to replace the question “Can machines think?”', [
        ['Whether a machine can win the imitation game, being indistinguishable from a human in conversation', 'Correct.'],
        ['Whether a machine can feel pain', 'He set consciousness aside.'],
        ['Whether a machine is made of neurons', 'Material doesn’t matter for him.'],
        ['Whether a machine can solve every mathematical problem', 'He knew no machine can (cf. Gödel, his own halting problem).'],
      ], 'Turing (1950).', 'Turing test', 1),
      mc('application', 'Which reply to the Chinese room says understanding belongs to the whole room, not the man?', [
        ['The systems reply', 'Correct.'],
        ['The robot reply', 'That adds sensors and a body.'],
        ['The other-minds reply', 'That questions how we know anyone understands.'],
        ['The Lovelace objection', 'That is from Turing’s paper.'],
      ], 'The most discussed reply.', 'Replies to Searle'),
      mc('transfer', 'A self-driving car causes a fatal accident. The manufacturer blames the user; the user blames the software; the software learned from data. Which philosophical problem is this?', [
        ['A responsibility gap', 'Correct: responsibility seems diffused across agents and a learning system.'],
        ['The Gettier problem', 'Knowledge, not responsibility.'],
        ['The sorites paradox', 'Vagueness.'],
        ['The is–ought gap', 'Different problem.'],
      ], 'Matthias (2004) coined the term for learning automata.', 'AI ethics', 2),
      mc('interpretation', 'A functionalist and a follower of Searle meet an AI that passes every conversational test. How do they likely differ?', [
        ['The functionalist is open to saying it has mental states if it has the right functional organisation; the Searlean denies programs alone can understand', 'Correct.'],
        ['Both say it understands', 'Searleans deny it.'],
        ['Both deny it, for the same reason', 'Functionalism has no in-principle objection.'],
        ['The functionalist denies it because it lacks neurons', 'Functionalism is neutral on material.'],
      ], 'The AI debate is the mind–body debate applied to machines.', 'Mind and AI'),
    ],
    refs: [sep('The Turing Test'), sep('The Chinese Room Argument'), sep('Ethics of Artificial Intelligence and Robotics')],
  },
  {
    id: 'phil-u8-8-5',
    title: 'Chinese and Indian Philosophy',
    core: `Philosophy arose independently in several places in the **Axial Age** (c. 800–200 BCE, Karl Jaspers’s term): Greece, China and India.

**Chinese philosophy**
- **Confucius** (Kongzi, 551–479 BCE, state of Lu). Minor official and teacher, who travelled seeking a ruler to employ his ideas; his sayings were collected by students in the **Analects**. Core ideas: **ren** (humaneness, benevolence), **li** (ritual propriety, proper conduct), **xiao** (filial piety), the **junzi** (exemplary person). Government by **virtue** and example, not punishment. The **rectification of names**: a ruler must truly act as a ruler, a father as a father. A version of the golden rule: “Do not impose on others what you do not wish for yourself.” Close to virtue ethics (7.3).
- **Mencius** (c. 372–289 BCE): human nature is **good**; we have “sprouts” of virtue (anyone seeing a child about to fall into a well feels alarm). **Xunzi** (c. 310–235 BCE): human nature is bad; virtue is cultivated by ritual and education.
- **Laozi** (traditionally 6th century BCE; historicity debated) and the **Daodejing**: the **Dao** (Way) is the nameless source of all things: “The Dao that can be told is not the eternal Dao.” **Wu wei**: effortless, non-forcing action, like water, soft yet wearing away stone. **Yin and yang**: complementary opposites.
- **Zhuangzi** (c. 369–286 BCE): playful scepticism and spontaneity. The **butterfly dream**: “Was I Zhuangzi dreaming I was a butterfly, or a butterfly dreaming I am Zhuangzi?”
- **Mozi** (c. 470–391 BCE): **impartial care** for all; judge practices by their benefits: an early consequentialism. **Legalists** (Han Feizi): strict laws and punishments.

**Indian philosophy**
- Shared concepts: **karma** (actions shape future conditions), **saṃsāra** (cycle of rebirth), **mokṣa** (liberation), **dharma** (duty, order, teaching).
- **The Upanishads** (c. 800–200 BCE) and **Vedānta**: **Brahman** (ultimate reality) and **Ātman** (the self) are one: “**Tat tvam asi**” (“that you are”). **Śaṅkara** (8th century CE), **Advaita** (non-dual) Vedānta: the world of plurality is **māyā**.
- **The Bhagavad Gītā**: Arjuna is told to do his duty without attachment to its fruits.
- **The Buddha** (Siddhārtha Gautama, c. 5th century BCE, born in Lumbinī, now Nepal). A prince who left his palace after seeing old age, sickness and death; attained awakening under the Bodhi tree. The **Four Noble Truths**: (1) life involves **dukkha** (suffering, unsatisfactoriness); (2) its cause is **craving**; (3) it can cease (**nirvāṇa**); (4) the way is the **Noble Eightfold Path**. **Anattā** (no-self): there is no permanent self, only changing aggregates (compare Hume, 4.2). **Anicca**: impermanence. The **Middle Way** between indulgence and asceticism. **Nāgārjuna** (c. 150–250 CE): **śūnyatā**, emptiness: nothing has independent, intrinsic existence.
- **Nyāya**: a rigorous school of **logic** and epistemology (valid means of knowledge: perception, inference, comparison, testimony). **Cārvāka**: materialist and sceptical about rebirth. **Jainism** (Mahāvīra): **ahiṃsā** (non-violence) and **anekāntavāda**, many-sidedness: the parable of the blind men and the elephant.`,
    terms: [
      ['Ren', 'Confucian humaneness or benevolence, the highest virtue.'],
      ['Li', 'Confucian ritual propriety: the norms of proper conduct that shape character.'],
      ['Dao', 'The Way: in Daoism, the nameless source and pattern of all things.'],
      ['Wu wei', 'Daoist effortless or non-forcing action, in harmony with the Dao.'],
      ['Anattā', 'The Buddhist teaching that there is no permanent, unchanging self.'],
      ['Karma', 'In Indian philosophies, the principle that intentional actions shape future experience and rebirth.'],
    ],
    example: {
      title: 'The chariot',
      q: 'In the *Questions of King Milinda*, the monk Nāgasena asks the king: is the chariot the axle? the wheels? the frame? the reins? The king says no to each. Where then is the chariot? What is the lesson?',
      a: '“Chariot” is a convenient **name** for parts arranged in a certain way; there is no extra chariot-thing over and above them. In the same way, “Nāgasena” names a changing set of physical and mental aggregates, not a permanent self: **anattā**. Compare Hume’s bundle theory (4.2) and Parfit (6.3).',
    },
    pitfall: ['Eastern philosophy is religion and mysticism, not philosophy.', 'These traditions include rigorous logic (Nyāya, Mohist canons), epistemology, metaphysics and ethics argued with reasons, alongside religious practice, just as medieval European philosophy did. The label “philosophy” fits them as well as it fits Augustine.'],
    checks: [
      {
        p: 'Which school teaches wu wei, effortless action in harmony with the Way?',
        hint: '*Daodejing*.',
        choices: ['Daoism', 'Confucianism', 'Mohism', 'Nyāya'],
        correct: 0,
        why: 'Laozi and Zhuangzi.',
      },
    ],
    qs: [
      mc('concept', 'What is the Buddhist doctrine of anattā?', [
        ['There is no permanent, unchanging self; a person is a stream of changing aggregates', 'Correct.'],
        ['The self is identical with Brahman', 'That is Advaita Vedānta.'],
        ['The self is the body', 'Buddhism denies identifying the self with any aggregate.'],
        ['The self is the soul created by God', 'Not Buddhist.'],
      ], 'No-self; compare Hume’s bundle theory.', 'Anattā', 1),
      mc('application', 'Mencius says anyone who suddenly sees a child about to fall into a well feels alarm and compassion. What is he arguing?', [
        ['Human nature has innate sprouts of goodness', 'Correct.'],
        ['Human nature is bad', 'That is Xunzi.'],
        ['Rituals create all goodness', 'Closer to Xunzi.'],
        ['Children should avoid wells', 'Not the philosophical point.'],
      ], 'The “four sprouts” of virtue.', 'Mencius'),
      mc('transfer', 'A manager leads by example and by fostering respectful habits rather than by strict rules and penalties. Which Chinese philosopher would approve, and which would object?', [
        ['Confucius approves (rule by virtue and li); Han Feizi the Legalist objects (rule by law and punishment)', 'Correct.'],
        ['Han Feizi approves; Confucius objects', 'Reversed.'],
        ['Both object', 'Confucius approves.'],
        ['Zhuangzi demands strict rules', 'He was the least rule-minded.'],
      ], 'Analects 2.3: “Lead them with virtue… and they will have a sense of shame and correct themselves.”', 'Confucian governance', 2),
      mc('interpretation', 'In the Jain parable, blind men each touch one part of an elephant and disagree about what it is. What doctrine does it illustrate?', [
        ['Anekāntavāda: reality is many-sided and each view grasps part of the truth', 'Correct.'],
        ['Global scepticism: nothing can be known', 'Each grasps part; not nothing.'],
        ['Advaita: the elephant is an illusion', 'Different school.'],
        ['Legalism', 'No.'],
      ], 'A basis for Jain intellectual tolerance.', 'Jain many-sidedness'),
    ],
    refs: [sep('Confucius'), sep('Laozi'), sep('Mencius'), sep('Buddha'), sep('Śaṅkara'), book('History of Philosophy without any gaps: Classical Indian Philosophy', 'P. Adamson & J. Ganeri (Oxford University Press, 2020)')],
  },

  /* ---------------- Unit 9: The Reference Room ---------------- */
  {
    id: 'phil-u9-9-1',
    title: 'A Philosophical Lexicon',
    core: `A reference list of core philosophical terms, alphabetical. Each entry gives the definition and where in the course it is explained.

| Term | Definition | See |
|---|---|---|
| **A priori / a posteriori** | Known independently of experience / known through experience | 4.3 |
| **Abduction** | Inference to the best explanation | 1.2 |
| **Absurd, the** | The clash between our need for meaning and the silent universe (Camus) | 5.4 |
| **Ad hominem** | Attacking the person instead of the argument | 1.3 |
| **Aesthetics** | Philosophy of beauty, taste and art | 7.7 |
| **Agnosticism** | The view that we do not or cannot know whether God exists | 6.7 |
| **Alienation** | Estrangement of workers from their labour and humanity (Marx) | 5.1 |
| **Analytic / synthetic** | True by meaning / informative about the world | 4.3 |
| **Argument** | Premises offered as reasons for a conclusion | 1.2 |
| **Arche** | First principle or basic stuff (Presocratics) | 2.1 |
| **Ataraxia** | Tranquillity of mind (Epicureans, Sceptics) | 2.5 |
| **Authenticity** | Living in acknowledgement of one’s freedom and responsibility | 5.4 |
| **Axiology** | Theory of value (ethics and aesthetics) | 1.1 |
| **Bad faith** | Self-deception that denies one’s own freedom (Sartre) | 5.4 |
| **Categorical imperative** | Kant’s unconditional moral law | 7.2 |
| **Cogito** | “I think, therefore I am” (Descartes) | 4.1 |
| **Compatibilism** | Free will is compatible with determinism | 6.2 |
| **Consequentialism** | Rightness depends only on consequences | 7.1 |
| **Deconstruction** | Derrida’s reading that unsettles a text’s ranked oppositions | 5.8 |
| **Deontology** | Some acts are required or forbidden in themselves | 7.2 |
| **Determinism** | Every event is necessitated by prior causes and laws | 6.2 |
| **Dialectic** | Development through contradiction to a higher unity (Hegel, Marx) | 5.1 |
| **Dualism** | Mind and body are two different kinds of thing | 6.6 |
| **Empiricism** | All knowledge or concepts come from experience | 4.2 |
| **Epistemology** | Theory of knowledge | 6.4 |
| **Ethics** | Study of right action and the good life | 7.1 |
| **Eudaimonia** | Flourishing, living well (Aristotle) | 2.4 |
| **Existentialism** | Philosophy of existence, freedom and self-creation | 5.4 |
| **Fallacy** | A tempting but faulty pattern of reasoning | 1.3 |
| **Falsifiability** | A theory’s capacity to be shown false by observation (Popper) | 8.2 |
| **Form (Platonic)** | Perfect, eternal pattern of which things are copies | 2.3 |
| **Functionalism** | Mental states are defined by their causal roles | 6.6 |
| **Hedonism** | Pleasure is the only intrinsic good | 2.5, 5.2 |
| **Idealism** | Reality is fundamentally mental | 6.1 |
| **Induction** | Reasoning from observed cases to probable generalisations | 1.2, 8.2 |
| **Intentionality** | The “aboutness” of mental states | 5.5 |
| **Logos** | Rational order of the cosmos; reason; word | 2.1 |
| **Materialism / physicalism** | Everything that exists is physical | 6.1 |
| **Metaethics** | Study of the nature of moral claims | 7.4 |
| **Metaphysics** | Study of the basic nature of reality | 6.1 |
| **Monism** | Reality is ultimately one thing or kind | 2.1, 4.1 |
| **Nihilism** | The view or condition that nothing has value or meaning | 5.3 |
| **Nominalism** | Only particulars exist; universals are names | 3.3 |
| **Ontology** | Study of what exists | 6.1 |
| **Phenomenology** | Description of the structures of experience | 5.5 |
| **Pragmatism** | Ideas are judged by their practical consequences | 5.7 |
| **Qualia** | The felt qualities of experience | 6.6 |
| **Rationalism** | Reason is the chief source of knowledge | 4.1 |
| **Relativism** | Truth or rightness is relative to culture or person | 2.2, 7.4 |
| **Scepticism** | Doubt about whether knowledge is possible | 2.5, 6.5 |
| **Social contract** | Agreement grounding political authority | 4.4 |
| **Solipsism** | The view that only one’s own mind is sure to exist | 6.5 |
| **Sound** | Valid with all premises true | 1.2 |
| **Teleology** | Explanation by purposes or ends | 2.4 |
| **Theodicy** | Justification of God’s goodness despite evil | 6.7 |
| **Universal** | A property or relation that many things can share | 6.1 |
| **Utilitarianism** | Maximise overall happiness or well-being | 5.2, 7.1 |
| **Valid** | Conclusion cannot be false if premises are true | 1.2 |
| **Virtue** | A stable excellence of character | 7.3 |

**Latin and Greek phrases**: *a fortiori* (with stronger reason); *ad infinitum* (endlessly, as in an infinite regress); *ceteris paribus* (other things equal); *ex nihilo nihil fit* (nothing comes from nothing); *reductio ad absurdum* (refuting a claim by deriving an absurdity from it); *sui generis* (one of a kind); *prima facie* (at first sight, unless overridden); *tabula rasa* (blank slate).`,
    terms: [
      ['Reductio ad absurdum', 'Refuting a claim by showing that it leads to a contradiction or absurd consequence.'],
      ['Infinite regress', 'A series in which each step requires a previous one without end, often used to show a theory fails (e.g. the Third Man).'],
      ['Solipsism', 'The view that only one’s own mind is certain to exist.'],
      ['Ceteris paribus', '“Other things being equal”: a qualification on a general claim.'],
    ],
    example: {
      title: 'A reductio',
      q: 'Show by reductio ad absurdum that “all statements are false” cannot be true.',
      a: 'Suppose “all statements are false” is true. It is itself a statement, so it is false. Contradiction: assuming it true leads to its being false. So it is not true. (The same move refutes “nothing is true” and the self-refuting verification principle, 5.6.)',
    },
    pitfall: ['Philosophical terms mean what they mean in everyday speech.', 'Many differ sharply: **valid** (not “reasonable” but “truth-preserving”), **begging the question** (not “raising” it), **idealism** (not optimism but a theory of reality), **cynic** (originally a school), **epicure**, **stoic**. Check the technical sense.'],
    checks: [
      {
        p: '“Ceteris paribus” means…',
        hint: 'A qualification used in economics too.',
        choices: ['Other things being equal', 'From nothing, nothing comes', 'At first sight', 'One of a kind'],
        correct: 0,
        why: 'Ceteris paribus: holding everything else constant.',
      },
    ],
    qs: [
      mc('concept', 'Which term names the study of what exists?', [
        ['Ontology', 'Correct.'],
        ['Epistemology', 'Knowledge.'],
        ['Axiology', 'Value.'],
        ['Teleology', 'Purposes.'],
      ], 'Ontology, part of metaphysics.', 'Lexicon: branches', 1),
      mc('application', 'A politician says, “This bill begs the question of how we’ll fund it.” In the strict philosophical sense, what does “begging the question” mean?', [
        ['Assuming the conclusion in the premises', 'Correct.'],
        ['Raising a further question', 'That is the everyday misuse.'],
        ['Avoiding a question', 'That is evasion.'],
        ['Asking a rhetorical question', 'No.'],
      ], 'Latin *petitio principii*.', 'Lexicon: technical senses'),
      mc('transfer', 'A friend says “I’m being totally stoic about the exam” and later “I’m a bit of a cynic about politics.” How do these everyday senses relate to the original schools?', [
        ['Both narrow the originals: Stoics sought rational virtue, not just enduring without complaint; Cynics rejected convention to live by nature, not merely distrust motives', 'Correct.'],
        ['They mean exactly the same as the originals', 'They have drifted.'],
        ['They are unrelated', 'There is a family link.'],
        ['Stoics were pessimists', 'Stoics were not pessimists.'],
      ], 'Words carry history; recovering it sharpens thinking (2.5).', 'Lexicon: history of words', 2),
      mc('interpretation', 'Aristotle objected to Plato that if large things share in Largeness, and Largeness is large, another Form is needed, and so on. Which term names this kind of objection?', [
        ['Infinite regress', 'Correct: the Third Man argument.'],
        ['Equivocation', 'No shift of meaning.'],
        ['Reductio by contradiction', 'Close, but the specific form is a regress.'],
        ['Ad hominem', 'No.'],
      ], 'A vicious regress suggests the theory explains nothing.', 'Lexicon: argument forms'),
    ],
    refs: [book('The Oxford Dictionary of Philosophy, 3rd ed.', 'S. Blackburn (Oxford University Press, 2016)'), sep('Reductio ad absurdum'), sep('Infinite Regress Arguments')],
  },
  {
    id: 'phil-u9-9-2',
    title: 'Timeline of Philosophers',
    core: `A chronological gallery of the philosophers in this course, with a one-line life and a key idea. Dates are approximate for ancient figures (BCE dates count down).

| Philosopher | Dates | Life in one line | Key idea | Unit |
|---|---|---|---|---|
| **Thales** | c. 624–546 BCE | Merchant-sage of Miletus | Everything is water | 2.1 |
| **Laozi** | 6th c. BCE (traditional) | Legendary archivist of Zhou | The Dao; wu wei | 8.5 |
| **Pythagoras** | c. 570–495 BCE | Founded a brotherhood in Croton | All is number | 2.1 |
| **Buddha** | c. 5th c. BCE | Prince who renounced his palace | Four Noble Truths; no-self | 8.5 |
| **Confucius** | 551–479 BCE | Teacher and minor official of Lu | Ren and li | 8.5 |
| **Heraclitus** | c. 535–475 BCE | Aristocrat of Ephesus | Everything flows; logos | 2.1 |
| **Parmenides** | c. 515–450 BCE | Lawgiver of Elea | Change is illusion | 2.1 |
| **Protagoras** | c. 490–420 BCE | Travelling Sophist | Man is the measure | 2.2 |
| **Socrates** | 469–399 BCE | Stonemason’s son, executed by Athens | Know that you don’t know | 2.2 |
| **Democritus** | c. 460–370 BCE | “The laughing philosopher” of Abdera | Atoms and void | 2.1 |
| **Plato** | c. 427–347 BCE | Founded the Academy | Theory of Forms | 2.3 |
| **Diogenes** | c. 412–323 BCE | Cynic from Sinop who lived in a jar | Live by nature | 2.5 |
| **Aristotle** | 384–322 BCE | Tutor of Alexander; founded the Lyceum | Four causes; virtue as mean | 2.4 |
| **Epicurus** | 341–270 BCE | Founded the Garden | Pleasure as tranquillity | 2.5 |
| **Zeno of Citium** | c. 334–262 BCE | Merchant shipwrecked into philosophy | Stoicism | 2.5 |
| **Epictetus** | c. 50–135 | Freed slave from Hierapolis | Dichotomy of control | 2.5 |
| **Marcus Aurelius** | 121–180 | Roman emperor | *Meditations* | 2.5 |
| **Nāgārjuna** | c. 150–250 | Buddhist monk-philosopher | Emptiness | 8.5 |
| **Augustine** | 354–430 | Bishop of Hippo | Evil as privation | 3.1 |
| **Boethius** | c. 477–524 | Roman senator executed for treason | God’s eternity | 3.1 |
| **al-Farabi** | c. 870–950 | “The Second Teacher” | The virtuous city | 3.2 |
| **Ibn Sina** | 980–1037 | Physician of Bukhara | Essence vs existence | 3.2 |
| **Anselm** | 1033–1109 | Archbishop of Canterbury | Ontological argument | 3.3 |
| **al-Ghazali** | 1058–1111 | Baghdad professor turned Sufi | Critique of causation | 3.2 |
| **Ibn Rushd** | 1126–1198 | Judge of Córdoba, “the Commentator” | Truth cannot contradict truth | 3.2 |
| **Aquinas** | 1225–1274 | Dominican friar | Five Ways; natural law | 3.3 |
| **Ockham** | c. 1287–1347 | Franciscan in exile | Ockham’s razor | 3.3 |
| **Machiavelli** | 1469–1527 | Florentine diplomat | Political realism | 3.4 |
| **Montaigne** | 1533–1592 | Mayor of Bordeaux | Que sais-je? | 3.4 |
| **Hobbes** | 1588–1679 | Royalist exile in Paris | Leviathan | 4.4 |
| **Descartes** | 1596–1650 | Soldier-mathematician | Cogito ergo sum | 4.1 |
| **Spinoza** | 1632–1677 | Lens grinder of Amsterdam | God or Nature | 4.1 |
| **Locke** | 1632–1704 | Physician and political exile | Tabula rasa; natural rights | 4.2, 4.4 |
| **Leibniz** | 1646–1716 | Co-inventor of calculus | Monads; best possible world | 4.1 |
| **Berkeley** | 1685–1753 | Irish bishop | To be is to be perceived | 4.2 |
| **Hume** | 1711–1776 | Scottish historian | Problem of induction | 4.2 |
| **Rousseau** | 1712–1778 | Self-taught Genevan | General will | 4.4 |
| **Kant** | 1724–1804 | Never left Königsberg | Synthetic a priori; categorical imperative | 4.3, 7.2 |
| **Bentham** | 1748–1832 | Reformer, now an “auto-icon” | Greatest happiness | 5.2 |
| **Hegel** | 1770–1831 | Berlin’s star professor | Dialectic; Spirit | 5.1 |
| **Schopenhauer** | 1788–1860 | Frankfurt pessimist | World as Will | 5.3 |
| **Mill** | 1806–1873 | Prodigy and MP | Harm principle | 5.2 |
| **Kierkegaard** | 1813–1855 | Copenhagen pseudonymous author | Leap of faith | 5.3 |
| **Marx** | 1818–1883 | Exile in London | Historical materialism | 5.1 |
| **Peirce** | 1839–1914 | Logician, died poor | Pragmatic maxim | 5.7 |
| **James** | 1842–1910 | Harvard psychologist | Truth as what works | 5.7 |
| **Nietzsche** | 1844–1900 | Philologist at Basel | God is dead; will to power | 5.3 |
| **Frege** | 1848–1925 | Jena mathematician | Sense and reference | 5.6, 8.3 |
| **Husserl** | 1859–1938 | Mathematician turned phenomenologist | Intentionality | 5.5 |
| **Dewey** | 1859–1952 | Educational reformer | Learning by doing | 5.7 |
| **Russell** | 1872–1970 | Logician and activist | Theory of descriptions | 5.6 |
| **Wittgenstein** | 1889–1951 | Gave away a fortune | Meaning is use | 5.6 |
| **Heidegger** | 1889–1976 | Freiburg professor | Being-in-the-world | 5.5 |
| **Popper** | 1902–1994 | Viennese exile at the LSE | Falsifiability | 8.2 |
| **Sartre** | 1905–1980 | Refused the Nobel Prize | Existence precedes essence | 5.4 |
| **Beauvoir** | 1908–1986 | Novelist and feminist | One becomes a woman | 5.4 |
| **Turing** | 1912–1954 | Codebreaker | Imitation game | 8.4 |
| **Camus** | 1913–1960 | Algerian-born journalist | The absurd; revolt | 5.4 |
| **Rawls** | 1921–2002 | Harvard philosopher | Veil of ignorance | 7.6 |
| **Kuhn** | 1922–1996 | Physicist-historian | Paradigm shifts | 8.2 |
| **Foucault** | 1926–1984 | Historian of institutions | Power/knowledge | 5.8 |
| **Derrida** | 1930–2004 | Born in Algiers | Deconstruction | 5.8 |
| **Nozick** | 1938–2002 | Harvard libertarian | Entitlement theory | 7.6 |
| **Singer** | b. 1946 | Australian ethicist | Speciesism; effective giving | 7.1, 7.5 |

**Reading the timeline**: philosophy began in parallel in Greece, India and China around 500 BCE; flowed through Rome, the Islamic world and medieval Europe; exploded with the scientific revolution in the 1600s; and split in the twentieth century into **analytic** and **Continental** styles. Turkey’s own lands are full of it: Thales and Anaximander in Miletus, Heraclitus in Ephesus, Diogenes in Sinop, Epictetus in Hierapolis, Aristotle at Assos.`,
    figures: [['philosophers-timeline', 'Plate XII. A timeline of philosophy: the ancient Greek, Indian and Chinese beginnings, the medieval and Islamic centuries, the early modern revolution and the modern split.']],
    terms: [
      ['Axial Age', 'Karl Jaspers’s name for c. 800–200 BCE, when philosophy and major religions arose independently in several civilisations.'],
      ['Analytic vs Continental', 'The twentieth-century division between the logic- and language-centred philosophy of the English-speaking world and the phenomenological, existential and critical philosophy of continental Europe.'],
      ['Early modern', 'Philosophy of roughly 1600–1800, from Descartes to Kant.'],
    ],
    example: {
      title: 'Who could have met whom?',
      q: 'Could Aristotle have met Socrates? Could Hume have met Kant? Could Sartre have met Wittgenstein?',
      a: '**Aristotle and Socrates**: no; Socrates died in 399 BCE, Aristotle was born in 384 BCE (he learned from Plato). **Hume and Kant**: their lives overlapped (Kant was 52 when Hume died), but they never met; Kant read Hume in German translation. **Sartre and Wittgenstein**: both alive until 1951, but there is no record of a meeting; their traditions barely spoke to each other.',
    },
    pitfall: ['Philosophy is a list of great men.', 'The canon is narrower than the history: women philosophers (Hypatia of Alexandria, Hildegard of Bingen, Elisabeth of Bohemia, Mary Wollstonecraft, Harriet Taylor Mill, Beauvoir, Anscombe, Arendt, Murdoch, Foot) and non-European traditions were long left out. Recovering them is active research.'],
    checks: [
      {
        p: 'Which of these lived earliest?',
        hint: 'Arrange: Kant, Aquinas, Plato, Descartes.',
        choices: ['Plato', 'Aquinas', 'Descartes', 'Kant'],
        correct: 0,
        why: 'Plato (4th c. BCE) → Aquinas (13th c.) → Descartes (17th) → Kant (18th).',
      },
    ],
    qs: [
      mc('concept', 'Which philosopher was Aristotle’s teacher?', [
        ['Plato', 'Correct: Aristotle studied at the Academy for twenty years.'],
        ['Socrates', 'Socrates taught Plato; he died before Aristotle was born.'],
        ['Thales', 'Centuries earlier.'],
        ['Epicurus', 'Younger than Aristotle.'],
      ], 'Socrates → Plato → Aristotle → (Alexander the Great).', 'Timeline: the great chain', 1),
      mc('application', 'Put in order: Hume, Descartes, Hegel, Locke.', [
        ['Descartes, Locke, Hume, Hegel', 'Correct (1596, 1632, 1711, 1770).'],
        ['Locke, Descartes, Hegel, Hume', 'Descartes was born before Locke; Hume before Hegel.'],
        ['Descartes, Hume, Locke, Hegel', 'Locke was born before Hume.'],
        ['Hume, Locke, Descartes, Hegel', 'Reversed early order.'],
      ], 'Rationalism (Descartes) → empiricism (Locke, Hume) → idealism (Hegel).', 'Timeline: early modern'),
      mc('transfer', 'A trip along Turkey’s Aegean coast visits Miletus, Ephesus and Hierapolis. Which philosophers belong to each?', [
        ['Miletus: Thales, Anaximander, Anaximenes; Ephesus: Heraclitus; Hierapolis: Epictetus', 'Correct.'],
        ['Miletus: Plato; Ephesus: Aristotle; Hierapolis: Socrates', 'All three were Athenians or northern Greek.'],
        ['Miletus: Epicurus; Ephesus: Diogenes; Hierapolis: Zeno', 'Diogenes was from Sinop on the Black Sea.'],
        ['None: no philosophers came from Anatolia', 'Ionia was the cradle of Greek philosophy.'],
      ], 'Ionian philosophy began on this coast.', 'Timeline: places', 2),
      mc('interpretation', 'The timeline shows philosophy appearing in Greece, India and China around the same centuries with little contact. What does this suggest?', [
        ['That philosophical questioning arises independently when societies develop writing, cities and leisure for reflection', 'Correct: one explanation of the Axial Age.'],
        ['That Greek philosophers taught Confucius', 'There is no evidence of contact.'],
        ['That philosophy began only in Greece', 'The timeline shows otherwise.'],
        ['That all three traditions said the same things', 'They differ greatly.'],
      ], 'The causes of the Axial Age are debated by historians.', 'Timeline: comparative'),
    ],
    refs: [book('A New History of Western Philosophy', 'A. Kenny (Oxford University Press, 2010)'), book('Philosophy in the Islamic World', 'P. Adamson (Oxford University Press, 2016)'), sep('Women in the History of Philosophy')],
  },
];
