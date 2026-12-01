import type { BenchSpec } from '../types';
import { curve, match, order, pick, sort, tune } from './helpers';

/**
 * One bench per Philosophy topic, Units 1–5 (toolkit, ancient, medieval and
 * Islamic, early modern, modern movements). Philosophy benches are argument
 * workshops: map arguments, catch fallacies, match philosophers to views,
 * sort ideas into schools, run thought experiments and put history in order.
 */
export const PHIL_BENCHES_1: BenchSpec[] = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'phil-u1-1-1',
    title: 'Branches of Philosophy Bench',
    intro: 'File each question in the right branch of the tree of philosophy.',
    rounds: [
      sort('Which branch does each question belong to?', ['Metaphysics', 'Epistemology', 'Ethics', 'Logic'], [
        ['Do we have free will?', 0], ['Is time real?', 0], ['Can I know the outside world exists?', 1], ['Is memory a source of knowledge?', 1], ['Is lying ever right?', 2], ['Do we owe anything to future generations?', 2], ['When does a conclusion follow from premises?', 3], ['Is “if P then Q” the same as “if Q then P”?', 3],
      ], 'Metaphysics asks what is; epistemology how we know; ethics how to act; logic what follows from what.'),
      match('Match each branch to its central question.', [
        ['Aesthetics', 'What are beauty and art?'],
        ['Political philosophy', 'What makes a state legitimate?'],
        ['Philosophy of mind', 'Is the mind the brain?'],
        ['Philosophy of science', 'What makes a theory scientific?'],
        ['Philosophy of religion', 'Does God exist?'],
      ], 'Each branch is “philosophy of” something: it asks the most general questions about that domain.'),
      pick('Which questions can experiments alone NOT settle, so stay in philosophy?', [
        ['What makes an action morally right?', true], ['Is knowledge the same as justified true belief?', true], ['How fast does sound travel in air?', false], ['Is the mind identical to the brain?', true], ['How many moons does Jupiter have?', false],
      ], 'Empirical questions left philosophy as sciences formed; conceptual and normative questions remain.'),
    ],
  },
  {
    id: 'phil-u1-1-2',
    title: 'Argument Workshop',
    intro: 'Build an argument from its parts, then test arguments for validity and soundness.',
    rounds: [
      order('Put this argument in standard form, premises first.', ['P1. If a being can suffer, its suffering matters morally.', 'P2. Pigs can suffer.', 'C. So the suffering of pigs matters morally.'], 'Standard form lists the premises, then the conclusion marked “so” or “therefore”. This one is modus ponens.'),
      sort('Valid or invalid?', ['Valid', 'Invalid'], [
        ['If P then Q; P; so Q', 0], ['If P then Q; not Q; so not P', 0], ['All A are B; all B are C; so all A are C', 0], ['If P then Q; Q; so P', 1], ['All cats are mammals; all dogs are mammals; so all cats are dogs', 1], ['If P then Q; not P; so not Q', 1],
      ], 'A form is valid if no case makes the premises true and the conclusion false. The three invalid ones each have a counterexample.'),
      sort('Classify each argument.', ['Sound', 'Valid but unsound', 'Invalid'], [
        ['All humans are mortal; Socrates is human; so Socrates is mortal', 0], ['All fish can fly; Nemo is a fish; so Nemo can fly', 1], ['If Ankara is in Turkey, it is in Asia; Ankara is in Turkey; so it is in Asia', 0], ['All birds are penguins; a sparrow is a bird; so a sparrow is a penguin', 1], ['If it rained, the street is wet; the street is wet; so it rained', 2],
      ], 'Sound = valid + true premises. A valid argument with a false premise is unsound; an invalid one is neither.'),
    ],
  },
  {
    id: 'phil-u1-1-3',
    title: 'Fallacy Hunt',
    intro: 'Catch the fallacy in each piece of everyday reasoning.',
    rounds: [
      match('Match each argument to its fallacy.', [
        ['“You can’t trust her climate data, she drives a car.”', 'Ad hominem / tu quoque'],
        ['“Either you support this law or you hate children.”', 'False dilemma'],
        ['“Millions use this remedy, so it must work.”', 'Appeal to popularity'],
        ['“I wore my lucky socks and we won, so the socks work.”', 'Post hoc'],
        ['“If we allow phones at lunch, soon there will be no lessons at all.”', 'Slippery slope'],
        ['“The Bible is true because it says so.”', 'Begging the question'],
      ], 'Name the pattern, then say why it fails here: irrelevant attack, hidden options, popularity is not evidence, sequence is not cause, unsupported chain, circularity.'),
      pick('Which arguments are NOT fallacious?', [
        ['“Most climate scientists agree warming is human-caused, so it is probably true.”', true], ['“My grandfather smoked and lived to 95, so smoking is safe.”', false], ['“If this bridge fails the load test, it is unsafe; it failed; so it is unsafe.”', true], ['“He’s rich, so his views on tax must be selfish.”', false], ['“This drug beat placebo in three large randomised trials, so it probably works.”', true],
      ], 'Expert consensus within a field and well-designed evidence are good reasons. A single anecdote and an attack on motive are not.'),
      sort('Formal or informal fallacy?', ['Formal (bad form)', 'Informal (bad content)'], [
        ['Affirming the consequent', 0], ['Denying the antecedent', 0], ['Straw man', 1], ['Equivocation', 1], ['Red herring', 1], ['Hasty generalisation', 1],
      ], 'Formal fallacies are invalid forms whatever the content; informal ones go wrong in relevance, evidence or meaning.'),
    ],
  },
  {
    id: 'phil-u1-1-4',
    title: 'Thought-Experiment Lab',
    intro: 'Run famous thought experiments and test definitions with counterexamples.',
    rounds: [
      match('Match each thought experiment to the question it tests.', [
        ['Ring of Gyges', 'Would we be just if we could not be caught?'],
        ['Evil demon', 'Could all my experience be a deception?'],
        ['Ship of Theseus', 'What makes a thing the same over time?'],
        ['Trolley problem', 'Does only the number of lives matter?'],
        ['Mary’s room', 'Are all facts physical facts?'],
        ['Chinese room', 'Is running a program enough for understanding?'],
      ], 'Each case isolates one variable, so our verdict about it tests a theory.'),
      sort('Is the first condition necessary, sufficient, both or neither for the second?', ['Necessary only', 'Sufficient only', 'Both', 'Neither'], [
        ['Oxygen → fire', 0], ['Being a citizen → voting in national elections', 0], ['Being a square → being a rectangle', 1], ['Scoring 100% → passing the test', 1], ['Being a triangle → having three sides (in a plane figure of straight sides)', 2], ['Wearing glasses → being a philosopher', 3],
      ], 'Necessary: you cannot have the second without it. Sufficient: it guarantees the second.'),
      pick('Proposed definition: “Knowledge is true belief.” Which cases are counterexamples?', [
        ['A lucky guess that happens to be right', true], ['Believing a horse will win because you like its name, and it wins', true], ['Knowing 2 + 2 = 4 by calculating it', false], ['Seeing rain and believing it is raining', false],
      ], 'True beliefs reached by luck fit the definition but are not knowledge, so true belief is not sufficient. (Unit 6.4 goes further.)'),
    ],
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'phil-u2-2-1',
    title: 'Presocratic Bench',
    intro: 'Match the first philosophers to their first principles, and race Achilles against the tortoise.',
    rounds: [
      match('Match each Presocratic to their answer.', [
        ['Thales', 'Water'],
        ['Anaximander', 'The boundless (apeiron)'],
        ['Anaximenes', 'Air, condensed and rarefied'],
        ['Heraclitus', 'Flux ordered by logos; fire'],
        ['Pythagoras', 'Number'],
        ['Democritus', 'Atoms and void'],
      ], 'Each proposed a natural first principle, and each was an argument against the one before.'),
      sort('Change or permanence?', ['Reality is change', 'Change is illusion or surface'], [
        ['“You cannot step into the same river twice”', 0], ['“What is, is; what is not, is not”', 1], ['Zeno’s Achilles paradox', 1], ['Fire as the symbol of the cosmos', 0], ['Atoms that never change, rearranged', 1],
      ], 'Heraclitus against Parmenides and Zeno; atomism keeps unchanging atoms but lets their arrangements change.'),
      tune({
        prompt: 'Achilles gives the tortoise a **100 m** start and runs 10× faster. Each stage, he reaches where the tortoise was, and the gap shrinks to a tenth. Set the number of stages until the gap is **0.01 m**.',
        control: { label: 'Stages', min: 0, max: 8, step: 1, start: 1 },
        value: (n) => 100 * 0.1 ** n,
        target: 0.01,
        tolerance: 0.004,
        readout: (n) => `Gap after ${n} stage${n === 1 ? '' : 's'}: ${(100 * 0.1 ** n).toPrecision(2)} m`,
        reveal: (n) => `After ${n} stages the gap is ${(100 * 0.1 ** n).toPrecision(2)} m; it takes 4 stages to reach 0.01 m. The total distance Achilles runs, 100 + 10 + 1 + … = 111.1 m, is finite.`,
        why: 'Zeno thought infinitely many stages could never be completed. A geometric series with ratio 1/10 sums to a finite limit (Calculus BC Unit 10), so Achilles catches the tortoise after 111.1 m.',
        plot: {
          x: [0, 8],
          y: [0, 100],
          xLabel: 'stage',
          yLabel: 'gap (m)',
          series: () => [curve((x) => 100 * 0.1 ** x, 0, 8)],
          dots: (n) => [[n, 100 * 0.1 ** n]],
        },
      }),
    ],
  },
  {
    id: 'phil-u2-2-2',
    title: 'Socratic Dialogue Bench',
    intro: 'Run an elenchus, and tell Socrates from the Sophists.',
    rounds: [
      order('Order the steps of a Socratic cross-examination.', ['Ask “What is courage?”', 'The speaker offers a definition: “standing firm in battle”', 'Socrates finds a case that fits the concept but not the definition: a wise retreat', 'The speaker admits a contradiction', 'They try a better definition'], 'The elenchus refutes by drawing out a contradiction in the speaker’s own beliefs, then starts again.'),
      sort('Socrates or the Sophists?', ['Socrates', 'Sophists'], [
        ['Took no fees', 0], ['Taught rhetoric for success', 1], ['“Man is the measure of all things”', 1], ['“The unexamined life is not worth living”', 0], ['Laws are mere convention (nomos)', 1], ['Virtue is knowledge', 0],
      ], 'The Sophists taught persuasion and often relativism; Socrates sought a truth about virtue and charged nothing.'),
      pick('Which claims did Socrates hold?', [
        ['No one does wrong willingly', true], ['It is better to suffer injustice than to do it', true], ['Truth is relative to each person', false], ['His wisdom was knowing that he did not know', true], ['He should flee Athens to save his life', false],
      ], 'Socratic intellectualism and his refusal to escape in the *Crito*.'),
    ],
  },
  {
    id: 'phil-u2-2-3',
    title: 'The Cave Bench',
    intro: 'Climb out of Plato’s cave, stage by stage.',
    rounds: [
      order('Order the prisoner’s journey.', ['Chained, watching shadows on the wall', 'Turned round, sees the fire and the objects casting shadows', 'Dragged up the steep path into the light', 'Sees reflections, then real things outside', 'Looks at the Sun itself', 'Returns to the cave to free the others'], 'The ascent is education: from images to things, to the Forms, to the Good, and back to serve the city.'),
      match('Match each part of the allegory to what it stands for.', [
        ['Shadows', 'The world as known by the senses'],
        ['Objects outside', 'The Forms'],
        ['The Sun', 'The Form of the Good'],
        ['The climb', 'Education in philosophy'],
        ['The return', 'The philosopher’s duty to rule'],
      ], 'Republic VII; the Sun analogy and divided line (Republic VI) explain the same levels.'),
      sort('Plato’s two worlds: where does each belong?', ['World of Forms (known by reason)', 'Sensible world (perceived by senses)'], [
        ['Justice itself', 0], ['A just law in Athens', 1], ['The perfect circle', 0], ['A drawn circle', 1], ['Beauty itself', 0], ['A beautiful vase', 1],
      ], 'Particular things participate imperfectly in eternal Forms.'),
    ],
  },
  {
    id: 'phil-u2-2-4',
    title: 'Aristotle’s Workshop',
    intro: 'Give the four causes, find the mean between vices, and test syllogisms.',
    rounds: [
      match('A bronze statue of Athena: match each cause.', [
        ['Material cause', 'Bronze'],
        ['Formal cause', 'The shape of Athena'],
        ['Efficient cause', 'The sculptor'],
        ['Final cause', 'To honour the goddess'],
      ], 'Four answers to “why?”: what from, what shape, what made it, what for.'),
      match('Find the virtue (the mean) between each pair of vices.', [
        ['Cowardice … rashness', 'Courage'],
        ['Stinginess … wastefulness', 'Generosity'],
        ['Self-deprecation … boastfulness', 'Truthfulness about oneself'],
        ['Boorishness … buffoonery', 'Wit'],
        ['Insensibility … self-indulgence', 'Temperance'],
      ], 'Nicomachean Ethics II–IV: each virtue is a mean relative to us, found by practical wisdom.'),
      sort('Valid syllogism or not?', ['Valid', 'Invalid'], [
        ['All A are B; all B are C; so all A are C', 0], ['No A are B; all C are A; so no C are B', 0], ['All A are B; some C are A; so some C are B', 0], ['All A are B; all C are B; so all A are C', 1], ['Some A are B; some B are C; so some A are C', 1],
      ], 'The middle term must link the extremes; if it never covers the whole class (undistributed middle), nothing follows.'),
    ],
  },
  {
    id: 'phil-u2-2-5',
    title: 'Hellenistic Schools Bench',
    intro: 'Sort sayings and remedies into Stoic, Epicurean and Sceptic.',
    rounds: [
      sort('Which school?', ['Stoic', 'Epicurean', 'Sceptic'], [
        ['“Some things are up to us, others are not.”', 0], ['Virtue is the only good', 0], ['“Death is nothing to us.”', 1], ['Simple pleasures, friends and the Garden', 1], ['For every argument, an equal opposite one', 2], ['Suspend judgement (epoché)', 2], ['Live according to nature, that is, reason', 0], ['The gods exist but do not interfere', 1],
      ], 'All three aimed at a tranquil life, by virtue (Stoics), by modest pleasure (Epicureans) or by suspending judgement (Sceptics).'),
      sort('Dichotomy of control: up to you or not?', ['Up to me', 'Not up to me'], [
        ['My judgement of an insult', 0], ['Whether I keep my promise', 0], ['The weather on exam day', 1], ['What others think of me', 1], ['How hard I practise', 0], ['Whether my train is late', 1],
      ], 'Epictetus: put your effort only into what is yours to govern.'),
      match('Match the philosopher to the life.', [
        ['Epictetus', 'Former slave from Hierapolis'],
        ['Marcus Aurelius', 'Emperor who wrote the *Meditations*'],
        ['Seneca', 'Adviser to Nero'],
        ['Epicurus', 'Founder of the Garden'],
        ['Diogenes', 'Cynic from Sinop who lived in a jar'],
        ['Pyrrho', 'Sceptic of Elis'],
      ], 'Stoicism attracted both a slave and an emperor.'),
    ],
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'phil-u3-3-1',
    title: 'Augustine and Boethius Bench',
    intro: 'Sort ideas between the bishop and the senator, and follow Augustine’s life.',
    rounds: [
      sort('Augustine or Boethius?', ['Augustine', 'Boethius'], [
        ['*Confessions*', 0], ['*The Consolation of Philosophy*', 1], ['Evil is a privation of good', 0], ['God sees all times in one eternal present', 1], ['“If I am mistaken, I exist”', 0], ['Translated Aristotle’s logic into Latin', 1], ['*The City of God*', 0],
      ], 'Two founders of medieval thought: Augustine on evil, will and time; Boethius on fortune, eternity and logic.'),
      order('Order Augustine’s life.', ['Born in Thagaste, North Africa', 'Studies rhetoric in Carthage', 'Nine years a Manichaean', 'Teaches rhetoric in Milan; reads the Neoplatonists', 'Converts in a garden in 386', 'Bishop of Hippo'], 'His *Confessions* tell this journey as a search for truth.'),
      pick('Which answers does Boethius give to “If God knows what I will do, am I free?”', [
        ['God is outside time, so God does not foreknow but sees', true], ['Seeing an act does not cause it', true], ['God does not know the future', false], ['We are not free', false],
      ], 'Eternity, not prediction: knowledge does not cause what is known.'),
    ],
  },
  {
    id: 'phil-u3-3-2',
    title: 'House of Wisdom Bench',
    intro: 'Match the philosophers of the Islamic world to their works and ideas.',
    rounds: [
      match('Match the philosopher to the idea.', [
        ['al-Kindi', 'The philosopher of the Arabs; philosophy and revelation agree'],
        ['al-Farabi', 'The Second Teacher; *The Virtuous City*'],
        ['Ibn Sina', 'Essence and existence; the Flying Man'],
        ['al-Ghazali', 'Fire does not necessarily burn cotton'],
        ['Ibn Rushd', 'The Commentator; truth does not contradict truth'],
        ['Ibn Khaldun', 'Asabiyya and the rise and fall of dynasties'],
      ], 'From Baghdad to Córdoba to Tunis: original philosophy, not just preservation.'),
      order('Put them in order of birth.', ['al-Kindi', 'al-Farabi', 'Ibn Sina', 'al-Ghazali', 'Ibn Rushd', 'Ibn Khaldun'], 'c. 801, 870, 980, 1058, 1126, 1332.'),
      pick('Which claims follow from Avicenna’s Flying Man?', [
        ['A person could be aware of existing without awareness of a body', true], ['The self is not identical to the body', true], ['The body does not exist', false], ['Knowledge comes only from the senses', false],
      ], 'The argument isolates self-awareness from sensation, like Descartes’ cogito six centuries later.'),
    ],
  },
  {
    id: 'phil-u3-3-3',
    title: 'Scholastic Disputation Bench',
    intro: 'Sort the arguments for God, settle the problem of universals and use the razor.',
    rounds: [
      sort('What type of argument for God is each?', ['Ontological', 'Cosmological', 'Teleological'], [
        ['That than which nothing greater can be conceived must exist', 0], ['Everything moved is moved by another; there must be a first mover', 1], ['Contingent beings need a necessary being', 1], ['Things without minds act toward ends, like an arrow aimed', 2], ['A being that exists in reality is greater than one only in the mind', 0],
      ], 'Ontological from the concept; cosmological from existence and causation; teleological from order and purpose.'),
      match('Who holds which view of universals?', [
        ['Platonic realism', 'Universals exist apart from things'],
        ['Moderate realism (Aquinas)', 'Universals exist in things and in the mind'],
        ['Nominalism (Ockham)', 'Only individuals exist; universals are names or concepts'],
      ], 'The great medieval debate, still alive in metaphysics (6.1).'),
      pick('Ockham’s razor: which explanation should you prefer, all else equal?', [
        ['A loose wire explains the flickering lights', true], ['A ghost who flickers lights and leaves no other trace', false], ['Two invisible ghosts taking turns', false], ['A power surge recorded by the meter', true],
      ], 'Prefer explanations that posit no more entities than the evidence requires; both natural explanations qualify.'),
    ],
  },
  {
    id: 'phil-u3-3-4',
    title: 'Renaissance Bench',
    intro: 'Read Machiavelli and Montaigne, and tell them apart.',
    rounds: [
      sort('Machiavelli or Montaigne?', ['Machiavelli', 'Montaigne'], [
        ['*The Prince*', 0], ['*Essays*', 1], ['“Safer to be feared than loved”', 0], ['“Que sais-je?”', 1], ['Virtù against fortuna', 0], ['“Of Cannibals”', 1],
      ], 'The realist of power and the sceptic of the self.'),
      pick('According to Machiavelli, a prince should…', [
        ['Learn how to be “not good” when necessity requires', true], ['Avoid being hated, above all by not seizing property', true], ['Rely on fortune', false], ['Always keep his word whatever the cost', false], ['Keep good arms', true],
      ], 'Fear without hatred, virtù against fortuna, and good arms with good laws.'),
      match('Match the humanist to the work.', [
        ['Petrarch', 'Hunted lost Latin manuscripts'],
        ['Pico della Mirandola', '*Oration on the Dignity of Man*'],
        ['Erasmus', '*In Praise of Folly*'],
        ['Machiavelli', '*Discourses on Livy*'],
      ], 'Humanism: classical learning, human dignity, eloquence.'),
    ],
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'phil-u4-4-1',
    title: 'Method of Doubt Bench',
    intro: 'Follow Descartes through the doubt to the cogito, and sort the rationalists.',
    rounds: [
      order('Order the steps of the *Meditations*.', ['The senses sometimes deceive', 'I might be dreaming', 'An evil demon might deceive me even about mathematics', 'Yet I must exist to be deceived: cogito', 'A perfect God exists and is no deceiver', 'So clear and distinct perceptions, and the world, can be trusted'], 'Doubt is the method; the cogito the foundation; God the guarantee for rebuilding.'),
      pick('Which survive the evil-demon doubt?', [
        ['That I exist while I think', true], ['That I am thinking', true], ['That I have a body', false], ['That 2 + 3 = 5', false], ['That the sky is blue', false],
      ], 'Only the existence of the doubting mind and its thoughts are beyond the demon’s reach.'),
      match('Match the rationalist to the doctrine.', [
        ['Descartes', 'Mind and body are two substances'],
        ['Spinoza', 'Only one substance: God or Nature'],
        ['Leibniz', 'Monads in pre-established harmony'],
      ], 'Three answers to how many substances there are: two, one, infinitely many.'),
    ],
  },
  {
    id: 'phil-u4-4-2',
    title: 'Empiricist Bench',
    intro: 'Sort qualities, trace ideas back to impressions, and meet Hume’s turkey.',
    rounds: [
      sort('Locke: primary or secondary quality?', ['Primary (in the object)', 'Secondary (power to cause a sensation)'], [
        ['Shape', 0], ['Size', 0], ['Motion', 0], ['Number', 0], ['Colour', 1], ['Taste', 1], ['Warmth', 1], ['Smell', 1],
      ], 'Primary qualities resemble our ideas of them; secondary ones do not.'),
      match('Match the empiricist to the claim.', [
        ['Locke', 'The mind begins as a blank slate'],
        ['Berkeley', 'To be is to be perceived'],
        ['Hume', 'Causation is constant conjunction plus habit'],
      ], 'Empiricism radicalised step by step: from no innate ideas, to no matter, to no knowable necessity.'),
      tune({
        prompt: 'Hume’s problem: a turkey is fed every morning. Using “Laplace’s rule” (probability of feeding tomorrow = (n + 1) / (n + 2) after n fed days), set the days so the turkey is **99% confident**.',
        control: { label: 'Days fed so far', min: 0, max: 200, step: 1, start: 5 },
        value: (n) => (n + 1) / (n + 2),
        target: 0.99,
        tolerance: 0.0006,
        readout: (n) => `Turkey’s confidence: ${(((n + 1) / (n + 2)) * 100).toFixed(2)}%`,
        reveal: (n) => `After ${n} days the confidence is ${(((n + 1) / (n + 2)) * 100).toFixed(2)}%; 98 days gives 99.00%. On day 99 it is Christmas Eve.`,
        why: 'Induction can raise confidence steadily, but no amount of past evidence guarantees the future. Hume’s point is about justification: the inference assumes nature is uniform.',
        plot: {
          x: [0, 200],
          y: [0.5, 1],
          xLabel: 'days fed',
          yLabel: 'confidence',
          series: () => [curve((n) => (n + 1) / (n + 2), 0, 200)],
          dots: (n) => [[n, (n + 1) / (n + 2)]],
          guides: [0.99],
        },
      }),
    ],
  },
  {
    id: 'phil-u4-4-3',
    title: 'Kant’s Grid',
    intro: 'Place judgements in Kant’s grid and sort the forms the mind supplies.',
    rounds: [
      sort('Where does each judgement go?', ['Analytic a priori', 'Synthetic a posteriori', 'Synthetic a priori (Kant)'], [
        ['All bachelors are unmarried', 0], ['A triangle has three angles', 0], ['Water boils at 100 °C at sea level', 1], ['Some swans are black', 1], ['7 + 5 = 12', 2], ['Every event has a cause', 2],
      ], 'Analytic: true by meaning. Synthetic a posteriori: learned from experience. Kant’s new box, synthetic a priori: informative yet necessary, because the mind supplies it.'),
      sort('Supplied by the mind (form) or given by the world (content)?', ['Form the mind supplies', 'Content given in sensation'], [
        ['Space', 0], ['Time', 0], ['Causality (a category)', 0], ['Substance (a category)', 0], ['This particular red', 1], ['The sound of rain now', 1],
      ], '“Thoughts without content are empty, intuitions without concepts are blind.”'),
      pick('Which can we know, according to Kant?', [
        ['Things as they appear to us (phenomena)', true], ['That every experienced event has a cause', true], ['Things as they are in themselves', false], ['By pure reason, that God exists', false], ['By pure reason, that the world had a beginning', false],
      ], 'Knowledge is limited to possible experience; reason overreaching produces antinomies.'),
    ],
  },
  {
    id: 'phil-u4-4-4',
    title: 'Social Contract Bench',
    intro: 'Compare three states of nature and three contracts.',
    rounds: [
      sort('Hobbes, Locke or Rousseau?', ['Hobbes', 'Locke', 'Rousseau'], [
        ['War of all against all', 0], ['An absolute sovereign', 0], ['Natural rights to life, liberty and property', 1], ['The people may resist a tyrant', 1], ['The general will', 2], ['“Man is born free, and everywhere he is in chains”', 2], ['Property came with fencing land and caused inequality', 2],
      ], 'Darker the state of nature, stronger the state: Hobbes absolute, Locke limited, Rousseau popular sovereignty.'),
      order('Order the steps of Hobbes’s argument.', ['People are roughly equal and want the same scarce goods', 'Without a common power there is fear and war', 'Life is solitary, poor, nasty, brutish and short', 'Reason seeks peace', 'All transfer their right of self-government to a sovereign'], '*Leviathan* chapters 13–17.'),
      pick('Which documents or events drew on Locke and Rousseau?', [
        ['The American Declaration of Independence (1776)', true], ['The French Declaration of the Rights of Man (1789)', true], ['Magna Carta (1215)', false], ['The Code of Hammurabi', false],
      ], 'Locke shaped “life, liberty and the pursuit of happiness”; Rousseau shaped popular sovereignty in France. Magna Carta and Hammurabi long predate them.'),
    ],
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'phil-u5-5-1',
    title: 'Dialectic Bench',
    intro: 'Run Hegel’s dialectic and take apart Marx’s model of society.',
    rounds: [
      order('Order the first moves of Hegel’s *Logic*.', ['Pure being, with no qualities', 'Turns out to be indistinguishable from nothing', 'Their truth is becoming', 'Becoming settles into determinate being'], 'Each concept, pushed to its limit, passes into its opposite and is “sublated” in a richer one.'),
      sort('Base or superstructure?', ['Economic base', 'Superstructure'], [
        ['Factories and machines', 0], ['Wage labour', 0], ['Ownership of capital', 0], ['Law courts', 1], ['Religion', 1], ['Political parties', 1], ['Philosophy', 1],
      ], 'Historical materialism: the forces and relations of production shape institutions and ideas.'),
      match('Match the concept to its thinker and meaning.', [
        ['Aufhebung', 'Hegel: cancel, preserve and raise up'],
        ['Owl of Minerva', 'Hegel: philosophy understands an age at its dusk'],
        ['Alienation', 'Marx: workers estranged from their labour'],
        ['Surplus value', 'Marx: value produced beyond wages'],
        ['Ideology', 'Marx: ruling-class ideas presented as natural'],
      ], 'Marx kept Hegel’s dialectical method and replaced Spirit with material conditions.'),
    ],
  },
  {
    id: 'phil-u5-5-2',
    title: 'Hedonic Calculus Bench',
    intro: 'Weigh pleasures like Bentham, rank them like Mill, and apply the harm principle.',
    rounds: [
      tune({
        prompt: 'Bentham’s calculus, simplified: value = intensity × hours × people. A concert gives intensity **6** for **2 h** to **50 people** (600). How many hours of a quieter garden party (intensity **3**, **40 people**) match it?',
        control: { label: 'Garden party hours', min: 0, max: 10, step: 0.5, start: 2 },
        value: (h) => 3 * h * 40,
        target: 600,
        tolerance: 20,
        readout: (h) => `Garden party: 3 × ${h} h × 40 = ${3 * h * 40}  |  Concert: 600`,
        reveal: (h) => `${h} h gives ${3 * h * 40}; it takes 5 h to equal the concert’s 600. Bentham would call them equally good; Mill would ask which pleasure is higher in kind.`,
        why: 'Bentham counts only quantity (intensity, duration, extent…). Mill adds quality: competent judges may prefer a smaller amount of a higher pleasure.',
      }),
      sort('Higher or lower pleasure, for Mill?', ['Higher', 'Lower'], [
        ['Understanding a proof', 0], ['Moral satisfaction at helping someone', 0], ['Enjoying a poem', 0], ['Eating a doughnut', 1], ['A warm bath', 1], ['Scrolling a feed', 1],
      ], 'Mill: pleasures of intellect, feeling, imagination and moral sentiment are higher in kind.'),
      sort('Does the harm principle allow the state to stop it?', ['May restrict', 'May not restrict (self-regarding)'], [
        ['Drunk driving', 0], ['Selling fake medicine', 0], ['Inciting a mob outside a house', 0], ['Climbing a dangerous mountain alone', 1], ['Holding an unpopular religious belief', 1], ['Eating unhealthily', 1],
      ], 'Only harm to others justifies coercion; over himself, “the individual is sovereign”.'),
    ],
  },
  {
    id: 'phil-u5-5-3',
    title: 'Will, Faith and Power Bench',
    intro: 'Tell Schopenhauer, Kierkegaard and Nietzsche apart, and climb Kierkegaard’s stages.',
    rounds: [
      sort('Who said or held it?', ['Schopenhauer', 'Kierkegaard', 'Nietzsche'], [
        ['The world is Will and representation', 0], ['Music copies the Will itself', 0], ['Subjectivity is truth', 1], ['The leap of faith', 1], ['Anxiety is the dizziness of freedom', 1], ['God is dead', 2], ['Will to power', 2], ['Eternal recurrence', 2],
      ], 'Pessimism of the Will; faith of the individual; affirmation of life.'),
      order('Order Kierkegaard’s stages of existence.', ['Aesthetic: pleasure, variety, avoiding commitment', 'Ethical: duty, universal rules, commitment', 'Religious: the individual’s relation to God, beyond the ethical'], '*Either/Or* and *Stages on Life’s Way*.'),
      match('Match Nietzsche’s term to its meaning.', [
        ['Übermensch', 'One who creates new values'],
        ['Ressentiment', 'Resentment of the weak that inverts values'],
        ['Amor fati', 'Love of one’s fate'],
        ['Perspectivism', 'No facts, only interpretations'],
        ['Nihilism', 'The collapse of highest values'],
      ], 'Nietzsche’s response to the death of God.'),
    ],
  },
  {
    id: 'phil-u5-5-4',
    title: 'Existentialist Café',
    intro: 'Spot bad faith, match the existentialists to their lines, and face the absurd.',
    rounds: [
      sort('Bad faith or authenticity?', ['Bad faith', 'Authentic'], [
        ['“I had no choice, my boss told me to.”', 0], ['“I’m just a shy person, I can’t change.”', 0], ['A waiter overplaying the role of waiter', 0], ['“I chose this, and I take responsibility.”', 1], ['“Nobody forced me; I’ll own the mistake.”', 1],
      ], 'Bad faith denies freedom by hiding behind roles, nature or circumstance.'),
      match('Match the line to its author.', [
        ['“Existence precedes essence.”', 'Sartre'],
        ['“Hell is other people.”', 'Sartre (*No Exit*)'],
        ['“One is not born, but rather becomes, a woman.”', 'Beauvoir'],
        ['“One must imagine Sisyphus happy.”', 'Camus'],
        ['“Condemned to be free.”', 'Sartre (Being and Nothingness)'],
      ], 'Paris, 1940s: freedom, responsibility, the Other, the absurd.'),
      sort('Camus: which responses to the absurd does he accept?', ['Rejects', 'Accepts'], [
        ['Physical suicide', 0], ['A leap to faith that cancels the absurd', 0], ['Revolt: living fully and lucidly', 1], ['Solidarity against suffering (*The Plague*)', 1],
      ], 'Revolt, freedom and passion, without appeal.'),
    ],
  },
  {
    id: 'phil-u5-5-5',
    title: 'Phenomenology Bench',
    intro: 'Describe experience the way Husserl and Heidegger did.',
    rounds: [
      sort('Ready-to-hand or present-at-hand?', ['Ready-to-hand (in use)', 'Present-at-hand (as an object)'], [
        ['A pen you write with, unnoticed', 0], ['A keyboard while typing fluently', 0], ['A hammer whose head just flew off', 1], ['A bike part you examine in a shop', 1], ['Glasses you are wearing', 0], ['Glasses you are inspecting for scratches', 1],
      ], 'Things show up first in use; they become objects with properties when use breaks down or we stop to look.'),
      match('Match the term to its meaning.', [
        ['Intentionality', 'Consciousness is always of something'],
        ['Epoché', 'Bracketing belief in the world'],
        ['Dasein', 'The being for whom being is an issue'],
        ['Thrownness', 'Finding oneself in a world not chosen'],
        ['Das Man', 'Living as “one” lives'],
      ], 'Husserl’s method; Heidegger’s analysis of existence.'),
      order('Husserl’s method, in order.', ['Notice an experience (seeing a tree)', 'Bracket the question whether the tree exists', 'Describe exactly how the tree is given (sides, horizon, meaning)', 'Vary it in imagination to find what is essential'], 'From the natural attitude to essential description.'),
    ],
  },
  {
    id: 'phil-u5-5-6',
    title: 'Analysis Bench',
    intro: 'Analyse sentences like Russell, play language-games like Wittgenstein, and test the verification principle.',
    rounds: [
      sort('Logical positivism: meaningful or meaningless?', ['Meaningful (analytic or verifiable)', 'Meaningless'], [
        ['All triangles have three sides', 0], ['Water expands when it freezes', 0], ['There are mountains on the far side of the Moon', 0], ['The Absolute is beyond time', 1], ['Stealing is wrong', 1], ['God loves us', 1],
      ], 'Ayer: only analytic or empirically verifiable claims have literal meaning; ethics and metaphysics fall out. The principle itself fails its own test.'),
      sort('Early or late Wittgenstein?', ['*Tractatus* (early)', '*Investigations* (late)'], [
        ['Propositions picture facts', 0], ['Whereof one cannot speak, thereof one must be silent', 0], ['Meaning is use', 1], ['Family resemblance', 1], ['Language-games', 1], ['The world is the totality of facts', 0],
      ], 'From a single logical structure of language to the many uses of words in forms of life.'),
      order('Russell’s analysis of “The King of France is bald”: order the parts.', ['There is at least one King of France', 'There is at most one King of France', 'Whoever is King of France is bald'], 'Since the first conjunct is false, the whole sentence is false, not meaningless.'),
    ],
  },
  {
    id: 'phil-u5-5-7',
    title: 'Pragmatist Bench',
    intro: 'Cash out ideas in practical consequences.',
    rounds: [
      match('Match each concept to its practical meaning (Peirce’s maxim).', [
        ['Hard', 'Will not be scratched by many other substances'],
        ['Heavy', 'Will fall if unsupported'],
        ['Fragile', 'Will break if dropped'],
        ['Soluble', 'Will dissolve if put in water'],
      ], 'The meaning of a concept lies in what would happen if we acted on things.'),
      match('Match the pragmatist to the idea.', [
        ['Peirce', 'Truth is what inquiry would agree on in the long run'],
        ['James', 'The will to believe'],
        ['Dewey', 'Learning by doing'],
        ['Rorty', 'Truth as what our peers let us get away with saying'],
      ], 'From scientific inquiry to education and democracy.'),
      pick('Which disputes are “merely verbal” by James’s test (no practical difference)?', [
        ['Whether the man goes “round” the squirrel', true], ['Whether a bridge will hold 40 tonnes', false], ['Whether a tree falling unheard “makes a sound”, once the physics is agreed', true], ['Whether a vaccine reduces infections', false],
      ], 'If both sides predict the same experiences, the dispute is about words.'),
    ],
  },
  {
    id: 'phil-u5-5-8',
    title: 'Critical Theory Bench',
    intro: 'Sort the thinkers of power, language and culture.',
    rounds: [
      match('Match thinker to concept.', [
        ['Adorno and Horkheimer', 'Culture industry'],
        ['Habermas', 'Communicative reason and the public sphere'],
        ['Saussure', 'The arbitrary sign'],
        ['Foucault', 'Power/knowledge and discipline'],
        ['Derrida', 'Deconstruction'],
        ['Lyotard', 'Incredulity towards metanarratives'],
      ], 'Frankfurt School, structuralism, post-structuralism and postmodernism.'),
      order('Order the Panopticon’s effect on a prisoner, as Foucault describes it.', ['The guard can see every cell from the tower', 'The prisoner cannot see whether he is watched', 'He must assume he is always watched', 'He begins to watch and correct himself', 'Power works without chains'], 'Discipline and Punish (1975): modern power becomes internal.'),
      sort('Frankfurt School or French post-structuralism?', ['Frankfurt School', 'French post-structuralism'], [
        ['Adorno', 0], ['Marcuse', 0], ['Habermas', 0], ['Foucault', 1], ['Derrida', 1], ['Baudrillard', 1],
      ], 'German critical theory sought emancipation through reason; French post-structuralism questioned reason’s own claims.'),
    ],
  },
];
