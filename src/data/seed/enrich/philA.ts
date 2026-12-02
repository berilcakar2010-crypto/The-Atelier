import type { Enrichment } from './kit';

/** Philosophy: Units 1–4 (tools, ancient, medieval and Renaissance, early modern). */
export const philEnrichA: Record<string, Enrichment> = {
  'phil-u1-1-1': {
    x: ['Philosophy as the mother of sciences', 'Physics was "natural philosophy" until the 1800s, and psychology split off from philosophy only around 1900. A question often leaves philosophy once we find an agreed method for answering it. What remains are questions where the method itself is in dispute.'],
    steps: [['"Is it ever right to lie?" belongs to which branch?', 'Right and wrong.', ['Ethics', 'Epistemology', 'Logic'], 'Ethics.']],
    qs: [
      { stem: '"How can I know that other people have minds?" belongs mainly to…', skill: 'application', opts: [['Epistemology (and philosophy of mind)', 'Correct: it is about knowledge.'], ['Aesthetics', 'Beauty and art.'], ['Political philosophy', 'Society and the state.'], ['Logic', 'Valid inference.']], sol: 'Questions about how we know are epistemological.', concept: 'Classifying questions' },
      { stem: 'A neuroscientist says: "Brain scans have settled whether free will exists." What would a philosopher most likely reply?', skill: 'transfer', opts: [['The scans give data, but what counts as "free" is a conceptual question the scans cannot answer alone', 'Correct.'], ['Science has nothing to do with philosophy', 'Too strong.'], ['Scans prove free will exists', 'Overclaim.'], ['Philosophy ends when science starts', 'They interact.']], sol: 'Empirical findings and conceptual analysis work together.', concept: 'Philosophy and the sciences' },
    ],
  },
  'phil-u1-1-2': {
    steps: [['All fish swim. Dolphins swim. So dolphins are fish. Valid?', 'Could the premises be true and the conclusion false?', ['Invalid', 'Valid'], 'Undistributed middle: many things swim without being fish.']],
    qs: [
      { stem: 'All metals conduct electricity. Copper is a metal. So copper conducts electricity. This argument is…', skill: 'application', opts: [['Valid and sound', 'Correct: valid form, true premises.'], ['Valid but unsound', 'The premises are true.'], ['Invalid', 'The form is valid.'], ['Inductive', 'It is deductive.']], sol: 'Sound = valid + true premises.', concept: 'Validity and soundness' },
      { stem: 'A friend argues: "If it rained, the street is wet. The street is wet. So it rained." How do you best show the flaw?', skill: 'transfer', opts: [['Give a case with true premises and false conclusion: a street cleaner wet the street', 'Correct: a counterexample.'], ['Say the conclusion is false', 'It might be true.'], ['Say rain is unpredictable', 'Irrelevant.'], ['Call it a straw man', 'Wrong fallacy.']], sol: 'A counterexample shows a form is invalid.', concept: 'Counterexamples to forms' },
    ],
  },
  'phil-u1-1-3': {
    x: ['Fallacies and charity', 'Labelling a fallacy is easy; understanding an argument is harder. The principle of charity says to reconstruct an argument in its strongest form before criticising it. Many apparent fallacies hide a reasonable point (an appeal to expert authority can be good evidence).'],
    steps: [['"Either you support this law or you hate children." Which fallacy?', 'Only two options offered.', ['False dilemma', 'Ad hominem', 'Slippery slope'], 'Other options exist.']],
    qs: [
      { stem: '"You can’t trust her argument on taxes; she failed maths at school." Which fallacy?', skill: 'application', opts: [['Ad hominem', 'Correct: attacks the person, not the argument.'], ['Straw man', 'Misrepresents an argument.'], ['Begging the question', 'Circular.'], ['Post hoc', 'Causation.']], sol: 'An argument stands or falls on its own merits.', concept: 'Ad hominem' },
      { stem: '"My grades rose after I bought a lucky pen, so the pen works." What is the best critical response?', skill: 'transfer', opts: [['Order in time is not causation; other changes may explain it, so compare with a control', 'Correct.'], ['Pens cannot affect anything', 'Not the logical point.'], ['It is a straw man', 'No.'], ['Accept it: the data are clear', 'One case.']], sol: 'Post hoc ergo propter hoc.', concept: 'Post hoc and causal reasoning' },
    ],
  },
  'phil-u1-1-4': {
    x: ['Are intuitions evidence?', 'Thought experiments rely on our reactions to imagined cases. Experimental philosophers have found that some intuitions vary with culture, wording or order of presentation. Philosophers debate whether this undermines the method or just means intuitions must be tested and weighed like other evidence.'],
    steps: [['Definition: "A bird is an animal that flies." Best counterexample?', 'An animal that is a bird but does not fly.', ['A penguin', 'A bat', 'A robin'], 'Penguins are birds that do not fly.']],
    qs: [
      { stem: 'Definition: "A chair is something you sit on." Which is a counterexample showing it is too broad?', skill: 'application', opts: [['A rock you sit on in a park', 'Correct: you sit on it, but it is not a chair.'], ['A broken chair', 'That shows "too narrow".'], ['A sofa', 'Arguably a seat.'], ['A table', 'You do not sit on it.']], sol: 'A case that fits the definition but not the concept shows it is too broad.', concept: 'Counterexamples and definitions' },
      { stem: 'A thought experiment imagines a perfect copy of you made on Mars. What is it designed to test?', skill: 'transfer', opts: [['What makes a person the same person over time', 'Correct: personal identity.'], ['Whether Mars travel is possible', 'Irrelevant to the point.'], ['Whether copying is legal', 'No.'], ['Physics of teleporters', 'Idealised away.']], sol: 'Thought experiments isolate one variable in a concept.', concept: 'Using thought experiments' },
    ],
  },
  'phil-u2-2-1': {
    x: ['From myth to explanation', 'The Presocratics are remembered less for their answers (water, air, number, atoms) than for their method: explaining nature by natural causes and arguing for their views. Their debates about change and permanence still shape physics and metaphysics.'],
    steps: [['"You cannot step into the same river twice." Who said it?', 'Everything flows.', ['Heraclitus', 'Parmenides', 'Thales'], 'Heraclitus.']],
    qs: [
      { stem: 'Which Presocratic held that everything is made of tiny indivisible particles moving in the void?', skill: 'application', opts: [['Democritus', 'Correct: atomism.'], ['Thales', 'Water.'], ['Parmenides', 'Change is illusion.'], ['Pythagoras', 'Number.']], sol: 'Leucippus and Democritus founded atomism.', concept: 'From atomism to physics' },
      { stem: 'Zeno argues a runner can never finish a race because she must first cross half the distance, then half the rest, forever. What modern idea resolves the puzzle?', skill: 'transfer', opts: [['An infinite series can have a finite sum (1/2 + 1/4 + … = 1)', 'Correct.'], ['Runners are faster than Zeno thought', 'Misses the point.'], ['Space is not real', 'Too extreme.'], ['There is no resolution', 'Mathematics offers one.']], sol: 'Convergent series show infinitely many steps can take finite time.', concept: 'Zeno’s paradoxes' },
    ],
  },
  'phil-u2-2-2': {
    x: ['Socratic ignorance', 'The Delphic oracle called Socrates the wisest man. He concluded that his wisdom lay only in knowing that he did not know. This "Socratic ignorance" is a starting point for inquiry, not a refusal to seek truth.'],
    steps: [['Protagoras said "Man is the measure of all things." This expresses…', 'Truth relative to the person.', ['Relativism', 'Platonism', 'Stoicism'], 'Relativism.']],
    qs: [
      { stem: 'Socrates asks a general "What is courage?", then shows each answer fails. This method is called…', skill: 'application', opts: [['The elenchus (Socratic questioning)', 'Correct.'], ['The dialectic of Hegel', 'Later.'], ['Empiricism', 'No.'], ['Rhetoric', 'The Sophists’ art.']], sol: 'Elenchus tests definitions by counterexample.', concept: 'Socratic method' },
      { stem: 'Socrates held that no one does wrong knowingly. Which everyday case most challenges this?', skill: 'transfer', opts: [['Someone who knows smoking harms them but smokes anyway', 'Correct: weakness of will (akrasia).'], ['A child who does not know the rule', 'That supports Socrates.'], ['A scientist making an error', 'Not moral.'], ['A judge applying the law', 'No.']], sol: 'Akrasia suggests knowledge is not always enough.', concept: 'Virtue is knowledge' },
    ],
  },
  'phil-u2-2-3': {
    steps: [['In the Cave, the shadows on the wall stand for…', 'What prisoners take as real.', ['Appearances, opinions based on the senses', 'The Forms', 'The Sun'], 'The lowest level of understanding.']],
    qs: [
      { stem: 'For Plato, a perfect circle that no drawing exactly matches exists as…', skill: 'application', opts: [['A Form, known by reason', 'Correct.'], ['A physical object', 'No drawing is perfect.'], ['An idea in one person’s head', 'Forms are mind-independent.'], ['Nothing at all', 'Plato says it is most real.']], sol: 'Forms are perfect, unchanging and grasped by the intellect.', concept: 'Theory of Forms' },
      { stem: 'A mathematician says "numbers are discovered, not invented." Which view is closest to this?', skill: 'transfer', opts: [['Platonism', 'Correct: abstract objects exist independently.'], ['Empiricism', 'Knowledge from senses.'], ['Nominalism', 'Denies abstract objects.'], ['Scepticism', 'Doubts knowledge.']], sol: 'Mathematical Platonism echoes Plato’s Forms.', concept: 'Platonism today' },
    ],
  },
  'phil-u2-2-4': {
    x: ['The golden mean is not mediocrity', 'For Aristotle, virtue lies between excess and deficiency, but the mean is "relative to us" and the situation: sometimes great anger is right. Finding the mean needs practical wisdom (phronesis), not arithmetic.'],
    steps: [['For a statue, the sculptor is which of Aristotle’s causes?', 'Who or what made it.', ['Efficient cause', 'Material cause', 'Final cause'], 'The maker.']],
    qs: [
      { stem: 'Courage is a mean between…', skill: 'application', opts: [['Cowardice and rashness', 'Correct.'], ['Fear and anger', 'No.'], ['Pride and humility', 'Different virtue.'], ['Wealth and poverty', 'No.']], sol: 'Deficiency: cowardice; excess: rashness.', concept: 'Habituation' },
      { stem: 'Aristotle says we become just by doing just acts. What would he advise a student who wants to become more patient?', skill: 'transfer', opts: [['Practise patient actions repeatedly until they become habit', 'Correct.'], ['Read a definition of patience', 'Knowing is not enough.'], ['Wait to be born patient', 'Virtue is acquired.'], ['Avoid all frustrating situations', 'No practice then.']], sol: 'Virtue is formed by habituation.', concept: 'Habituation' },
    ],
  },
  'phil-u2-2-5': {
    x: ['Modern echoes', 'Cognitive behavioural therapy draws openly on Stoic ideas: we are disturbed not by events but by our judgements about them. Epicurus’ advice that simple pleasures and friendship bring lasting happiness resembles findings in happiness research.'],
    steps: [['"Death is nothing to us" is the view of…', 'When we are, death is not.', ['Epicurus', 'Zeno of Citium', 'Pyrrho'], 'Epicurus.']],
    qs: [
      { stem: 'The Stoic "dichotomy of control" says we should focus on…', skill: 'application', opts: [['Our own judgements and actions, not external events', 'Correct.'], ['Gaining as much pleasure as possible', 'Epicurean caricature.'], ['Suspending all beliefs', 'Sceptic.'], ['Controlling other people', 'Outside our control.']], sol: 'Epictetus: some things are up to us, others are not.', concept: 'Stoicism today' },
      { stem: 'A student fails an exam despite studying hard. What would a Stoic advise?', skill: 'transfer', opts: [['Accept the result you cannot change and focus on how you prepare and respond next time', 'Correct.'], ['Party to forget it', 'Epicureans would not either.'], ['Doubt that the exam happened', 'Not Stoic.'], ['Blame the teacher', 'Externalising.']], sol: 'Effort and judgement are up to us; outcomes are not.', concept: 'Stoicism today' },
    ],
  },
  'phil-u3-3-1': {
    x: ['Evil as privation', 'Augustine argued evil is not a thing God created but a lack (privation) of good, as blindness is a lack of sight. This lets a wholly good creator coexist with evil, which comes from the misuse of free will.'],
    steps: [['Boethius wrote The Consolation of Philosophy while…', 'Awaiting execution.', ['In prison', 'A bishop in Hippo', 'Teaching in Paris'], 'In prison.']],
    qs: [
      { stem: 'Augustine’s "Si fallor, sum" (if I am mistaken, I exist) anticipates which later philosopher?', skill: 'application', opts: [['Descartes', 'Correct: the cogito.'], ['Hume', 'No.'], ['Marx', 'No.'], ['Aristotle', 'Earlier.']], sol: 'Even doubting proves the doubter exists.', concept: 'Augustine and the cogito' },
      { stem: 'Boethius said God sees all of time at once, like someone on a hill seeing a whole road. How does this help with foreknowledge and free will?', skill: 'transfer', opts: [['God knows our choices without causing them, because God is outside time', 'Correct.'], ['It shows we have no free will', 'Opposite aim.'], ['God does not know the future', 'Boethius says God does.'], ['Time is an illusion for humans too', 'Not his claim.']], sol: 'Eternal knowledge is not prior knowledge that fixes events.', concept: 'Foreknowledge and freedom' },
    ],
  },
  'phil-u3-3-2': {
    x: ['A route to Europe', 'Latin Europe recovered most of Aristotle through Arabic translations and the commentaries of Avicenna and Averroes, translated in Toledo and Sicily in the 1100s–1200s. Aquinas called Averroes simply "the Commentator".'],
    steps: [['Who argued that fire does not necessarily cause cotton to burn; God does?', 'The Incoherence of the Philosophers.', ['al-Ghazali', 'Avicenna', 'al-Farabi'], 'al-Ghazali, anticipating Hume.']],
    qs: [
      { stem: 'Avicenna’s "floating man" imagines a person with no sensations who still knows they exist. What does it aim to show?', skill: 'application', opts: [['Self-awareness does not depend on the body or senses', 'Correct.'], ['The body is all there is', 'Opposite.'], ['Floating is possible', 'No.'], ['Knowledge comes only from senses', 'Opposite.']], sol: 'An early argument for the soul’s distinctness.', concept: 'Essence and existence' },
      { stem: 'Averroes held that philosophy and scripture cannot truly conflict. If they seem to, what did he advise?', skill: 'transfer', opts: [['Interpret the scripture allegorically where demonstration proves otherwise', 'Correct.'], ['Abandon philosophy', 'No.'], ['Abandon scripture', 'No.'], ['Accept both contradictions', 'He rejected that.']], sol: 'Truth does not contradict truth.', concept: 'Faith and reason in Averroes' },
    ],
  },
  'phil-u3-3-3': {
    x: ['The razor in science', 'Ockham’s razor (do not multiply entities beyond necessity) is a guide, not a proof. Scientists use simplicity to choose between theories that fit the data equally, but the simpler theory can still be wrong.'],
    steps: [['A doctor gives morphine to relieve pain, foreseeing it may shorten life. Which principle is used to defend this?', 'Intended vs foreseen.', ['Double effect', 'Utility', 'Categorical imperative'], 'Doctrine of double effect.']],
    qs: [
      { stem: 'Ockham held that universals like "redness" are only names, not real things. This view is…', skill: 'application', opts: [['Nominalism', 'Correct.'], ['Realism', 'Opposite.'], ['Idealism', 'No.'], ['Dualism', 'No.']], sol: 'Nomen = name.', concept: 'Problem of universals' },
      { stem: 'Two theories explain a disease equally well; one needs an extra invisible agent. What does Ockham’s razor recommend?', skill: 'transfer', opts: [['Prefer the theory without the extra agent, unless evidence requires it', 'Correct.'], ['Prefer the more complex one', 'No.'], ['Reject both', 'No.'], ['It proves the agent does not exist', 'A guide, not a proof.']], sol: 'Parsimony favours fewer assumptions.', concept: 'Parsimony' },
    ],
  },
  'phil-u3-3-4': {
    x: ['The essay as a form', 'Montaigne invented the essay (essai, "attempt"): a personal, exploratory test of an idea. His motto "Que sais-je?" (What do I know?) shows humanist scepticism turned on oneself.'],
    steps: [['"It is better to be feared than loved, if you cannot be both." Who?', 'The Prince.', ['Machiavelli', 'Montaigne', 'Erasmus'], 'Machiavelli.']],
    qs: [
      { stem: 'Machiavelli’s "virtù" in a ruler means…', skill: 'application', opts: [['The skill and flexibility to keep power and respond to fortune', 'Correct.'], ['Christian moral goodness', 'Not his meaning.'], ['Wealth', 'No.'], ['Humility', 'No.']], sol: 'Virtù is political effectiveness.', concept: 'Machiavelli' },
      { stem: 'A leader breaks a promise to prevent a war. Which thinker would most readily approve?', skill: 'transfer', opts: [['Machiavelli', 'Correct: political realism.'], ['Kant', 'Never lie.'], ['Montaigne', 'Unlikely.'], ['Augustine', 'No.']], sol: 'Realism judges by results for the state.', concept: 'Political realism' },
    ],
  },
  'phil-u4-4-1': {
    x: ['Leibniz: the best of all possible worlds', 'Leibniz argued God chose the best possible world, so evil must be part of the best overall arrangement. Voltaire mocked the idea in Candide after the 1755 Lisbon earthquake. The debate still shapes discussions of the problem of evil.'],
    steps: [['Descartes’ certain first truth is…', 'Even doubting proves it.', ['I think, therefore I am', 'God exists', 'The world exists'], 'Cogito ergo sum.']],
    qs: [
      { stem: 'Spinoza held that God and Nature are one substance. This view is…', skill: 'application', opts: [['Pantheism (substance monism)', 'Correct.'], ['Dualism', 'Descartes.'], ['Atheism in name', 'Spinoza used "God".'], ['Empiricism', 'No.']], sol: 'Deus sive Natura.', concept: 'Spinoza' },
      { stem: 'Princess Elisabeth asked Descartes how an unextended mind can move an extended body. Why is this a problem for dualism?', skill: 'transfer', opts: [['Causation seems to need contact or a shared property, which mind and body lack', 'Correct.'], ['Bodies cannot move', 'No.'], ['Minds do not exist', 'Not her point.'], ['It is not a problem', 'Descartes struggled.']], sol: 'The interaction problem.', concept: 'Mind–body interaction' },
    ],
  },
  'phil-u4-4-2': {
    x: ['Hume’s fork', 'Hume split meaningful claims into "relations of ideas" (true by definition, like maths) and "matters of fact" (known by experience). Books with neither, he said, should be "committed to the flames". The fork later inspired the logical positivists.'],
    steps: [['"To be is to be perceived." Who?', 'Immaterialism.', ['Berkeley', 'Locke', 'Hume'], 'Berkeley.']],
    qs: [
      { stem: 'Locke called the mind at birth a "tabula rasa", meaning…', skill: 'application', opts: [['A blank slate: ideas come from experience', 'Correct.'], ['Full of innate ideas', 'Rationalist.'], ['Identical in all people forever', 'No.'], ['Unable to learn', 'No.']], sol: 'Empiricism.', concept: 'Locke' },
      { stem: 'The sun has risen every day so far. Hume asks how we know it will rise tomorrow. What is his point?', skill: 'transfer', opts: [['Inferences from past to future rest on custom, not on a logical proof', 'Correct.'], ['The sun may not rise', 'Not his point.'], ['Astronomy is false', 'No.'], ['We know it by pure reason', 'Opposite.']], sol: 'The problem of induction.', concept: 'Problem of induction' },
    ],
  },
  'phil-u4-4-3': {
    x: ['Copernican turn', 'Kant compared his idea to Copernicus: instead of our knowledge conforming to objects, objects (as we experience them) conform to our forms of intuition (space and time) and categories (such as cause). We can know phenomena, but not things in themselves.'],
    steps: [['"7 + 5 = 12" was, for Kant, a…', 'Not true by definition, yet known without experience.', ['Synthetic a priori judgement', 'Analytic judgement', 'Synthetic a posteriori judgement'], 'Kant’s famous example.']],
    qs: [
      { stem: '"All bachelors are unmarried" is…', skill: 'application', opts: [['Analytic a priori', 'Correct: true by meaning.'], ['Synthetic a posteriori', 'No experience needed.'], ['Synthetic a priori', 'It is analytic.'], ['False', 'No.']], sol: 'The predicate is contained in the subject.', concept: 'Classifying judgements' },
      { stem: 'A cognitive scientist says the brain structures experience before we are aware of it. Which philosopher anticipated this most?', skill: 'transfer', opts: [['Kant', 'Correct: the mind shapes experience.'], ['Locke', 'Blank slate.'], ['Berkeley', 'Only perceptions.'], ['Hobbes', 'No.']], sol: 'Kant: concepts without intuitions are empty; intuitions without concepts are blind.', concept: 'Kant and cognition' },
    ],
  },
  'phil-u4-4-4': {
    x: ['The contract as a test', 'Few think a real historical contract was signed. Modern contract theorists such as Rawls and Scanlon use the idea as a test: rules are just if free and equal people could reasonably agree to them.'],
    steps: [['Life in the state of nature is "solitary, poor, nasty, brutish and short." Who?', 'Leviathan.', ['Hobbes', 'Locke', 'Rousseau'], 'Hobbes.']],
    qs: [
      { stem: 'Locke held that government exists mainly to protect…', skill: 'application', opts: [['Natural rights to life, liberty and property', 'Correct.'], ['The sovereign’s absolute power', 'Hobbes.'], ['The general will', 'Rousseau.'], ['The church', 'No.']], sol: 'If it fails, people may resist.', concept: 'Locke’s politics' },
      { stem: 'A government ignores citizens’ rights and seizes property. Which theorist most clearly supports a right to revolution?', skill: 'transfer', opts: [['Locke', 'Correct.'], ['Hobbes', 'Almost never.'], ['Machiavelli', 'Not a rights theorist.'], ['Plato', 'No.']], sol: 'Locke: power is a trust that can be forfeited.', concept: 'Comparing contract theories' },
    ],
  },
};
